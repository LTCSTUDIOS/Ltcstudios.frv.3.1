"""Exercise real menu links, never submit an email or call a private endpoint."""
import sys
from urllib.parse import unquote
from playwright.sync_api import sync_playwright, expect

origin = sys.argv[1].rstrip("/")
label = "LTC Studios Label"
address = "ltc.studios.label@gmail.com"
targets = [
    ("/",label,"/contact"),
    ("/artistes/skylen","SKYLEN.","#clips"),
    ("/artistes/seaklone","SeaKlone","#brief"),
    ("/beatmakers/wolfibeat","WOLFIBEAT","#brief"),
    ("/ingenieurs-son/tom-a-la-prod","Tom à la Prod","#brief"),
    ("/artistes/rdlo",label,"/contact"),
]


def scenario(browser, width, height, lang, verb):
    mobile = width < 600
    page = browser.new_page(viewport=dict(width=width,height=height),is_mobile=mobile,
                            has_touch=mobile,reduced_motion="reduce")
    page.set_default_timeout(18000)

    def activate(control):
        if mobile:
            control.tap()
        else:
            control.press("Enter")

    for path, name, dest in targets:
        assert page.goto(origin+path,wait_until="domcontentloaded").ok
        page.locator(".radio-dock__trigger").wait_for(state="attached")
        page.locator(".site-language select").select_option(lang)
        expect(page.locator("html")).to_have_attribute("lang",lang)
        if name=="SeaKlone":
            start=page.locator('#maquettes button[aria-label$="TOI"]').last
            start.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
            activate(start)
            page.wait_for_function("()=>document.querySelector('#ltc-radio-player audio')?.currentTime>.3")
            page.evaluate("""()=>{window.pocket=document.querySelector('#ltc-radio-player audio');
              window.pauses=0;pocket.addEventListener('pause',()=>pauses++)}""")
        menu=page.locator(".hub-remote-dock" if not mobile and path=="/" else ".mobile-nav")
        activate(menu.locator("summary"))
        trigger=menu.get_by_role("button", name=verb+" "+name, exact=True)
        activate(trigger)
        dialog=page.get_by_role("dialog")
        expect(dialog).to_be_visible()
        expect(dialog).to_contain_text(address)
        assert dialog.evaluate("d=>d.scrollWidth<=d.clientWidth+1")
        if path=="/":
            expect(dialog.locator("a")).to_have_count(5)
            expect(dialog.locator("img[alt='']")).to_have_count(0)
            page.keyboard.press("Escape")
            expect(trigger).to_be_focused()
            activate(trigger)
        link=dialog.locator("a").filter(has_text=name)
        url=dest if dest.startswith("/") else path+dest
        expect(link).to_have_attribute("href",url)
        activate(link)
        page.wait_for_url(origin+url)
        expect(dialog).to_have_count(0)
        if dest=="/contact":
            expect(page.locator(".direct-contact a").first).to_have_attribute("href","mailto:"+address)
            expect(page.locator("main > div").first).to_have_attribute("lang",lang)
        elif dest=="#clips":
            expect(page.locator("#clips-title")).to_be_in_viewport()
            assert "SKYLEN." in unquote(page.locator("#clips a").first.get_attribute("href"))
        else:
            expect(page.locator("#brief-title")).to_be_in_viewport()
            page.locator("#brief textarea").fill("Test local sans envoi")
            page.locator("#brief button[type=submit]").press("Enter")
            draft=unquote(page.locator('#brief a[href*="?subject="]').get_attribute("href"))
            assert draft.startswith("mailto:"+address) and name in draft
            if name=="SeaKlone":
                assert page.evaluate("pocket===document.querySelector('#ltc-radio-player audio') && !pocket.paused && !pauses")
        print(width,lang,path,url,"OK",flush=True)
    page.close()


with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path="/usr/bin/chromium")
    for size in [(360,740,"fr","Écrire à"),(390,844,"es","Escribir a"),(1440,900,"en","Write to")]:
        scenario(browser,*size)
    browser.close()
