"""Run after next build with a fresh local academy_disposable database."""
import concurrent.futures, hashlib, hmac, json, os, secrets, subprocess, time
from http.server import BaseHTTPRequestHandler, HTTPServer
from threading import Thread
from urllib.parse import parse_qs, urlparse
from urllib.request import Request, urlopen
from urllib.error import HTTPError
from playwright.sync_api import sync_playwright

base = "http://127.0.0.1:3661"
path = base + "/academy/pdf-test"
secret = "whsec_" + secrets.token_hex(32)
os.environ.update(ACADEMY_TEST_ORIGIN=base, ACADEMY_PDF_TEST="enabled",
    ACADEMY_TEST_STRIPE_KEY="sk_test_" + secrets.token_hex(20),
    ACADEMY_TEST_WEBHOOK_SECRET=secret, ACADEMY_TEST_RESEND_KEY=secrets.token_hex(20))
sessions, inbox, attempts = {}, {}, []
lose_ack = os.getenv("LOSE_ACK") == "1"


class Providers(BaseHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def send(self, data, status=200):
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.end_headers()
        self.wfile.write(json.dumps(data).encode())

    def do_POST(self):
        raw = self.rfile.read(int(self.headers["Content-Length"]))
        if self.path == "/emails":
            message = json.loads(raw)
            assert message["to"] == ["delivered@resend.dev"]
            key = self.headers["Idempotency-Key"]
            assert key.startswith("academy-test/")
            attempts.append(key)
            assert inbox.setdefault(key, message) == message
            # First acceptance loses its acknowledgement. Retry must use the same key.
            return self.send({"id": "test"}, 503 if lose_ack and len(attempts)==1 else 200)
        assert self.path == "/v1/checkout/sessions"
        form = parse_qs(raw.decode())
        assert form["line_items[0][price_data][unit_amount]"] == ["3000"]
        sku = form["line_items[0][price_data][product_data][metadata][sku]"][0]
        sid = "cs_test_" + secrets.token_hex(10)
        sessions[sid] = dict(id=sid, object="checkout.session", livemode=False,
            client_reference_id=form["client_reference_id"][0], mode=form["mode"][0],
            metadata={"product":form["metadata[product]"][0]}, currency="eur",
            success=form["success_url"][0], cancel=form["cancel_url"][0],
            payment_intent="pi_"+secrets.token_hex(12), payment_status="unpaid",
            status="open", amount_total=3000, line_items={"has_more":False,"data":[
                dict(quantity=1, currency="eur", amount_total=3000,
                     price={"unit_amount":3000,"product":{"metadata":{"sku":sku}}})]})
        self.send({"id":sid,"livemode":False,"url":"https://checkout.stripe.com/"+sid})

    def do_GET(self):
        assert parse_qs(urlparse(self.path).query)["expand[]"] == ["line_items.data.price.product"]
        self.send(sessions[urlparse(self.path).path.split("/")[-1]])


def webhook(sid, event="evt_test", key=secret):
    raw = json.dumps(dict(id=event,livemode=False,type="checkout.session.completed",
        data={"object":{"id":sid,"payment_status":"paid"}})).encode()
    stamp = str(int(time.time()))
    sig = hmac.new(key.encode(), stamp.encode()+b"."+raw, hashlib.sha256).hexdigest()
    req = Request(path+"/webhook", data=raw, headers={"Stripe-Signature":f"t={stamp},v1={sig}"})
    try:
        return urlopen(req, timeout=15).status
    except HTTPError as e:
        return e.code


subprocess.run(["node","tests/academy/db.mjs","init"],check=True)
mock=HTTPServer(("127.0.0.1",3662),Providers)
Thread(target=mock.serve_forever,daemon=True).start()
server=subprocess.Popen(["node","--import","./tests/academy/mock.mjs",
    "node_modules/next/dist/bin/next","start","-H","127.0.0.1","-p","3661"])
try:
    time.sleep(2)
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path="/usr/bin/chromium")
        page=browser.new_page(viewport={"width":390,"height":844},is_mobile=True,has_touch=True)
        page.set_default_timeout(7000)
        page.route("https://checkout.stripe.com/**",lambda r:r.fulfill(
            content_type="text/html", body="<h1>Checkout simulé</h1>"))
        for cancel in [True,False]:
            page.goto(path)
            assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
            page.get_by_text("Tester l’achat",exact=False).tap()
            page.wait_for_url("https://checkout.stripe.com/**")
            sid=page.url.split("/")[-1]
            session=sessions[sid]
            link=session["success"].replace("/confirmation?","/download?")
            page.goto(session["success"])
            page.get_by_text("En attente",exact=False).wait_for()
            assert page.request.get(link).status==404
            if cancel:
                page.goto(session["cancel"])
                page.get_by_text("Paiement interrompu",exact=False).wait_for()
                session["status"]="expired"
                assert webhook(sid,"evt_cancel")==400
                assert page.request.get(link).status==404 and not inbox
                print("cancelled and forged success denied")
                continue
            session.update(payment_status="paid",status="complete")
            assert webhook(sid,key="invalid")==400
            assert not inbox and page.request.get(link).status==404
            assert webhook(sid)==(503 if lose_ack else 204)
            with concurrent.futures.ThreadPoolExecutor(4) as pool:
                assert list(pool.map(lambda _:webhook(sid), range(4)))==[204]*4
            assert webhook(sid,"evt_second")==204
            assert len(inbox)==1 and len(attempts)==1+int(lose_ack)
            assert browser.new_context().request.get(link).status==404
            with page.expect_download() as downloaded:
                page.get_by_text("Télécharger le PDF",exact=False).tap()
            data=downloaded.value.path().read_bytes()
            assert data.startswith(b"%PDF-") and data.endswith(b"%%EOF\n")
            assert b"EXEMPLAIRE" in subprocess.check_output(["pdftotext","-","-"],input=data)
            subprocess.run(["node","tests/academy/db.mjs","expire"],check=True)
            assert webhook(sid)==204 and len(inbox)==1 and len(attempts)==1+int(lose_ack)
            assert page.request.get(link).status==404
            print("390x844 OK, one sale, one notification, private PDF decoded, expiry enforced. Attempts",len(attempts))
finally:
    server.terminate()
    server.wait()
    mock.shutdown()
