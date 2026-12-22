"""Read only the text written by the kits in a fresh, isolated browser context."""
import sys
from playwright.sync_api import sync_playwright, expect

origin = sys.argv[1].rstrip("/")
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path="/usr/bin/chromium")
    for width in (360,390,1440):
        p = browser.new_page(viewport={"width":width,"height":820},has_touch=width<900,
                             reduced_motion="reduce",permissions=["clipboard-read","clipboard-write"])
        p.goto(origin+"/",wait_until="domcontentloaded")
        def activate(link):
            link.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
            if width < 900:
                link.tap()
            else:
                link.focus()
                link.press("Enter")
        activate(p.locator('.action-row a[href="/services"]').first)
        section=p.locator('section[aria-labelledby="kits-pro"]')
        cards=section.locator("article")
        expect(cards).to_have_count(3)
        for lang,label in [("en","Copy kit"),("es","Copiar ficha"),("fr","Copier la fiche")]:
            p.locator(".site-language select").select_option(lang)
            expect(cards.first.locator("button")).to_have_text(label)
            assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
            for i,name in enumerate(["SeaKlone","Tom à la Prod","WOLFIBEAT"]):
                card=cards.nth(i)
                btn=card.locator("button")
                assert btn.bounding_box()["height"]>=44
                activate(btn)
                expect(card.locator("[role=status]")).not_to_be_empty()
                text=p.evaluate("navigator.clipboard.readText()")
                assert text.startswith(name) and "ltc.studios.label@gmail.com" in text
                assert card.locator("p").inner_text() in text
                for link in card.locator("a").all():
                    assert "https://www.ltcstudios.fr"+link.get_attribute("href") in text
        p.evaluate("Object.defineProperty(navigator,'clipboard',{value:undefined})")
        activate(cards.first.locator("button"))
        area=cards.first.locator("textarea")
        area.focus()
        assert area.evaluate("e=>e.selectionStart===0 && e.selectionEnd===e.value.length && e.value.includes('SeaKlone-FR-EN.pdf')")
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
        print(width,"3 kits × FR/EN/ES + manual copy OK",flush=True)
        p.close()
