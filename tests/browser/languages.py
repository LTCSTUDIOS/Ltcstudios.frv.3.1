"""Public paths only. No sign-in, form submission or external playback."""
import sys
from urllib.parse import unquote
from playwright.sync_api import sync_playwright, expect

origin = sys.argv[1].rstrip("/")
routes = ["/", "/artistes/skylen", "/artistes/seaklone", "/beatmakers/wolfibeat",
          "/ingenieurs-son/tom-a-la-prod", "/artistes/rdlo"]


def scenario(browser, width, height):
    mobile = width < 600
    page = browser.new_page(viewport=dict(width=width, height=height),
                            has_touch=mobile, is_mobile=mobile, reduced_motion="reduce")
    page.set_default_timeout(16000)
    picker = page.locator(".site-language select")

    def visit(path, lang):
        assert page.goto(origin+path,wait_until="domcontentloaded").ok
        page.locator(".radio-dock__trigger").wait_for(state="attached")
        expect(picker).to_have_value(lang)
        expect(page.locator("html")).to_have_attribute("lang",lang)
        box = picker.bounding_box()
        assert box["width"] >= 44 and box["height"] >= 44, (path,box)
        assert picker.evaluate("""e=>{const b=e.getBoundingClientRect();
          return e===document.elementFromPoint(b.x+b.width/2,b.y+b.height/2)
            && e.closest('header').scrollWidth<=innerWidth+1}"""), (path,box)

    def switch(lang):
        url = page.url
        picker.select_option(lang)
        expect(page.locator("html")).to_have_attribute("lang",lang)
        assert page.url == url

    def follow(selector, path):
        link = page.locator(selector).first
        link.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
        link.tap() if mobile else link.click()
        page.wait_for_url(origin+path)

    visit("/?via=test#contenu","fr")
    picker.focus()
    picker.press("ArrowDown")
    expect(picker).to_have_value("en")
    expect(page.locator("html")).to_have_attribute("lang","en")
    expect(page.locator(".home-hero h1")).to_contain_text("Create")
    switch("es")
    expect(page.locator(".home-hero h1")).to_contain_text("Crear")
    visit("/services","es")
    follow('main a[href="/clips"]',"/clips")
    expect(page.locator("h1")).to_have_text("Videoclips.")
    follow('main a[href="/artistes/skylen#clips"]',routes[1]+"#clips")
    for lang, price, subject in [("es","Desde 750 €","Presupuesto de videoclip"),
                                 ("en","From 750 €","Music video quote"),("fr","Dès 750 €","Devis clip")]:
        switch(lang)
        expect(page.locator("#clips article strong")).to_have_text(["250 €","450 €",price])
        assert subject in unquote(page.locator("#clips article a").first.get_attribute("href"))
        expect(page.locator(f'#bio div[lang="{lang}"] p').first).to_be_attached()
    switch("es")
    for path in routes[3:]:
        visit(path,"es")
    visit(routes[2]+"?demo=1#maquettes","es")
    play=page.get_by_label("Escuchar TOI",exact=True)
    play.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
    play.tap() if mobile else play.press("Enter")
    page.wait_for_function("()=>document.querySelector('#ltc-radio-player audio')?.currentTime>.25")
    page.evaluate("""()=>{window.audioRef=document.querySelector('#ltc-radio-player audio');
        window.stops=[]; for (const k of ['pause','emptied','error']) audioRef.addEventListener(k,()=>stops.push(k))}""")
    for lang in ["fr","en","es"]:
        switch(lang)
    follow('a[href="/"]:visible',"/")
    follow('.home-hero a[href="/reserver"]',"/reserver")
    expect(page.locator("h1")).to_have_text("Elige un servicio.")
    expect(page.get_by_label("Mes siguiente")).to_be_attached()
    assert page.evaluate("""audioRef===document.querySelector('#ltc-radio-player audio')
      && !audioRef.paused && !stops.length && audioRef.currentSrc.includes("seaklone-toi")""")
    print(width,"languages, navigation, offers, audio and calendar OK",flush=True)
    page.close()


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path="/usr/bin/chromium")
    for size in [(360,740),(390,844),(1440,900)]:
        scenario(browser,*size)
    browser.close()
