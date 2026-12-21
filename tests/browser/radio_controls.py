"""Public radio smoke test with touch, keyboard and a read-only volume simulation."""
import sys
from playwright.sync_api import sync_playwright, expect

origin = sys.argv[1].rstrip("/")


def swipe(page, x, y, dx, dy):
    session = page.context.new_cdp_session(page)
    for n in range(6):
        points = [{"x": x + dx*n/4, "y": y + dy*n/4}] if n < 5 else []
        session.send("Input.dispatchTouchEvent", {
            "type": "touchStart" if not n else "touchEnd" if not points else "touchMove",
            "touchPoints": points,
        })
        page.wait_for_timeout(42)
    session.detach()
    page.wait_for_timeout(250)


def radio(browser, width, height):
    touch = width < 600
    page = browser.new_page(viewport=dict(width=width, height=height),
                            has_touch=touch, is_mobile=touch, reduced_motion="reduce")
    page.set_default_timeout(18000)

    def visit(path):
        assert page.goto(origin+path, wait_until="domcontentloaded").ok
        page.locator(".radio-dock__trigger").wait_for()
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")

    visit("/radio")
    volume = page.get_by_label("Volume POCKET", exact=True)
    expect(volume).to_be_enabled()
    volume.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
    page.wait_for_timeout(400)
    rail = volume.locator("..").locator("span:has(> i)").last.bounding_box()
    x, y = rail["x"] + rail["width"]/2, rail["y"]
    assert volume.bounding_box()["height"] >= 44
    if touch:
        before = page.evaluate("scrollY")
        swipe(page, x, y, 1, -110)
        assert page.evaluate("scrollY") > before + 40
        expect(volume).to_have_value("100")
        volume.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
        page.wait_for_timeout(450)
        rail = volume.locator("..").locator("span:has(> i)").last.bounding_box()
        x, y = rail["x"] + rail["width"]/2, rail["y"] + rail["height"]/2
        page.touchscreen.tap(x, y)
    else:
        page.mouse.click(x, y+2)
    page.wait_for_function("e=>e.value!=='100'",arg=volume.element_handle())
    assert 48 <= int(volume.input_value()) <= 52, volume.input_value()
    if touch:
        swipe(page, x, y, rail["width"]*.3, 0)
        assert 78 <= int(volume.input_value()) <= 82
        dial = volume.locator("..").locator("span:has(> i)").first.bounding_box()
        swipe(page, dial["x"]+22, dial["y"]+22, -18, 1)
        assert 60 <= int(volume.input_value()) <= 64
    volume.press("Home")
    volume.press("ArrowRight")
    expect(volume).to_have_attribute("aria-valuetext", "1 %")
    assert page.evaluate("document.querySelector('#ltc-radio-player audio').volume === .01")
    console = page.locator(".pocket-device")
    repeat = console.get_by_label("Répéter ce titre")
    shuffle = console.get_by_label("Lecture aléatoire")
    repeat.press("Space")
    shuffle.press("Enter")
    expect(repeat).to_have_attribute("aria-pressed", "true")
    expect(shuffle).to_have_attribute("aria-pressed", "true")
    assert page.evaluate("document.querySelector('#ltc-radio-player audio').loop")
    player = page.locator("#ltc-radio-player")
    first = player.get_attribute("data-track")
    console.get_by_label("Titre suivant").click()
    expect(player).not_to_have_attribute("data-track", first)
    console.get_by_label("Titre précédent").click()
    expect(player).to_have_attribute("data-track", first)
    page.locator(".radio-dock__trigger").click()
    if touch:
        page.get_by_label("Commandes détaillées").tap()
    dock = page.locator("#radio-dock-panel")
    expect(dock.get_by_label("Lecture aléatoire")).to_have_attribute("aria-pressed", "true")
    dock.get_by_label("Volume radio").press("ArrowRight")
    expect(volume).to_have_value("2")
    dock.get_by_label("Répéter ce titre").click()
    expect(repeat).to_have_attribute("aria-pressed", "false")
    page.keyboard.press("Escape")
    visit("/artistes/skylen")
    expect(page.locator(".site-header")).to_have_attribute("data-universe", "skylen")
    expect(page.locator("#ltc-radio-player .compact-play svg")).to_be_visible()
    page.locator(".radio-dock__trigger").click()
    if touch:
        page.get_by_label("Commandes détaillées").tap()
    expect(dock.get_by_label("Lecture aléatoire")).to_have_attribute("aria-pressed", "true")
    expect(dock.get_by_label("Volume radio")).to_have_value("2")
    page.keyboard.press("Escape")
    visit("/artistes/seaklone")
    expect(page.get_by_label("Volume de l’autoradio")).to_have_value("2")
    visit("/ingenieurs-son/tom-a-la-prod")
    page.locator(".studio-bank > summary").press("Enter")
    expect(page.get_by_label("Gain studio")).to_have_value("2")
    expect(volume).to_have_value("2")
    volume.press("End")
    expect(page.get_by_label("Gain studio")).to_have_value("100")
    page.evaluate("""() => {
        const a = document.querySelector('#ltc-radio-player audio');
        Object.defineProperty(a,'volume',{get:()=>1,set:()=>{}});
    }""")
    volume.press("Home")
    expect(page.get_by_text("utilisez les boutons de votre appareil").first).to_be_visible()
    print(width, "OK", flush=True)
    page.close()


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path="/usr/bin/chromium")
    for size in [(320, 700), (360, 740), (390, 844), (768, 1024), (1440, 900)]:
        radio(browser, *size)
    browser.close()
