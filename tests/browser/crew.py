"""After npm run build. Loopback only, ephemeral synthetic accounts."""
import hashlib
import json
import os
import secrets
import subprocess
import time
from playwright.sync_api import sync_playwright, expect

base = "http://127.0.0.1:3681"
tokens = [secrets.token_urlsafe(32) for _ in range(2)]
members = [
    dict(id="sample", role="Client", name="Membre test", project="Projet A", note="Note A"),
    dict(id="tom-founder", role="Professionnel", dashboard="tom", name="Test", project="Projet B", note="Note B")
]
for account, token in zip(members,tokens):
    account["digest"] = hashlib.sha256(token.encode()).hexdigest()

server = subprocess.Popen(["node","node_modules/next/dist/bin/next","start","-p","3681","-H","127.0.0.1"],
    env=dict(PATH=os.environ["PATH"], LTC_SESSION_KEY=secrets.token_urlsafe(40), LTC_MEMBERS=json.dumps(members)))
try:
    time.sleep(2)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path="/usr/bin/chromium")
        for width in (360,390,768,1440):
            p = browser.new_page(viewport=dict(width=width,height=900),has_touch=True,reduced_motion="reduce")
            p.set_default_timeout(12000)
            def visit():
                p.goto(base+"/espace",wait_until="domcontentloaded")
                expect(p.locator('meta[name=robots]').first).to_have_attribute("content","noindex, nofollow")
                p.locator(".radio-dock__trigger").wait_for()
                assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
            def denied():
                assert p.request.get(base+"/espace/administration").status == 404
            visit()
            denied()
            p.get_by_role("link",name="Équipage").tap()
            crew=p.locator("#equipage")
            expect(crew.get_by_role("link",name="Passer à ma musique →")).to_be_visible()
            crew.get_by_role("button",name="SeaKlone").press("Space")
            visit()
            expect(crew.locator("[aria-pressed=true]")).to_contain_text("SeaKlone")
            crew.get_by_role("button",name="Toute la maison").tap()
            expect(crew.locator("a")).to_have_attribute("href","/ecosysteme")
            crew.get_by_role("button",name="Retirer mon badge").tap()
            expect(crew.locator("[aria-pressed=true]")).to_have_count(0)
            p.evaluate("localStorage.setItem('ltc.crew.v1','tom-founder')")
            visit()
            expect(crew.locator("[aria-pressed=true]")).to_have_count(0)
            for i in range(2):
                p.locator("input[name=invitation]").fill(tokens[i])
                p.get_by_role("button",name="Ouvrir mon espace").click()
                expect(p.locator("main")).to_contain_text(members[i]["note"])
                expect(p.locator("main")).not_to_contain_text(members[1-i]["note"])
                assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
                crew.get_by_role("button",name="Tom à la Prod").tap()
                admin=p.locator('main a[href="/espace/administration"]')
                expect(admin).to_have_count(i)
                if i:
                    admin.click()
                    expect(p.locator("h1")).to_have_text("Control room.")
                    visit()
                else:
                    denied()
                p.get_by_role("button",name="Se déconnecter").click()
                p.locator("input[name=invitation]").wait_for()
                denied()
            print(width,"crew and session isolation OK",flush=True)
            p.close()
finally:
    server.terminate()
    server.wait()
