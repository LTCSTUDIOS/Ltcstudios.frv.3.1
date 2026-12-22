"""Public kits. No email opened. Only --availability runs the read-only slot check."""
import sys
from urllib.parse import unquote
from playwright.sync_api import sync_playwright, expect

origin = sys.argv[1].rstrip("/")
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path="/usr/bin/chromium")
    for width in (390, 1440, 320, 360, 768):
        p = browser.new_page(viewport={"width":width,"height":844}, has_touch=width<900,
                             reduced_motion="reduce" if width in (390,1440) else "no-preference")
        p.set_default_timeout(12000)
        p.goto(origin+"/", wait_until="domcontentloaded")
        def follow(link):
            if width < 900:
                link.tap()
            else:
                link.focus()
                link.press("Enter")
        follow(p.locator('.action-row a[href="/services"]').first)
        cards = p.locator('section[aria-labelledby="kits-pro"]')
        expect(cards.locator("article")).to_have_count(3)
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
        for img in cards.locator("img").all():
            img.scroll_into_view_if_needed()
            assert img.evaluate("async i=>{await i.decode();return i.naturalWidth>0}")
        assert cards.locator("a").evaluate_all("aa=>aa.every(a=>a.offsetHeight>=44)")
        print(width, "kits OK", flush=True)
        if width in (390,1440):
            pdf = p.request.get(origin+cards.locator('a[href$=".pdf"]').get_attribute("href"))
            assert pdf.ok and pdf.body().startswith(b"%PDF")
            for target in ("scene","brief","mixage","mastering","productions","store","calendrier"):
                follow(cards.locator('a[href$="'+target+'"]'))
                print(width,target,flush=True)
                if target=="store":
                    p.locator('a[href="https://wolfibeat.beatstars.com"]').wait_for()
                else:
                    f=p.locator("#"+target)
                    f.wait_for()
                    def fill(name,value):
                        f.locator('[name="'+name+'"]').fill(value)
                    if target=="scene":
                        expect(f.locator("[name=artist]")).to_have_value("SeaKlone")
                        fill("place","Test sans envoi")
                        fill("contact","test@example.invalid")
                    elif target=="brief":
                        assert "Licence" in f.locator("option:checked").first.inner_text()
                        fill("project","Test sans envoi")
                    elif target in ("mixage","mastering"):
                        fill("artist","Test")
                        fill("email","test@example.invalid")
                        fill("title","Test")
                        if target=="mixage":
                            fill("tracks","5")
                        else:
                            f.locator("[name=origin]").select_option(index=2)
                            fill("link","https://example.invalid/")
                            f.locator('[type=checkbox]').check()
                    elif target=="calendrier":
                        if "--availability" not in sys.argv or width!=390:
                            break
                        p.get_by_label("Mois suivant").click()
                        f.locator("button[aria-pressed=false]:enabled").nth(5).click()
                        p.get_by_label("Début · heure de Paris").select_option(index=2)
                        fill("artist","Test")
                        fill("email","test@example.invalid")
                        f.get_by_text("Relire ma demande").click()
                        expect(f.locator("h3").filter(has_text="Demande à envoyer")).to_be_visible()
                        print(f.locator('div[aria-live=polite] p').all_inner_texts()[:2])
                    if target not in ("productions","calendrier"):
                        follow(f.locator("form button").last)
                        url=unquote(f.locator('a[href^="mailto:"][href*="?"]').first.get_attribute("href"))
                        assert {"scene":"SeaKlone","brief":"WOLFIBEAT"}.get(target,"Test") in url
                p.go_back(wait_until="domcontentloaded")
                cards.wait_for()
        p.close()
