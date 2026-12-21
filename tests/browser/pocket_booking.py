"""Read-only smoke test. Pass the preview or production origin as argument."""
import sys
from playwright.sync_api import sync_playwright, expect

origin = sys.argv[1].rstrip("/")
rack = "--rack" in sys.argv

def scenario(browser, width, height):
    mobile = width < 600
    page = browser.new_page(viewport=dict(width=width, height=height),
                            has_touch=mobile, reduced_motion="reduce")
    page.set_default_timeout(12000)
    path = "/ingenieurs-son/tom-a-la-prod" if rack else "/artistes/seaklone"
    response = page.goto(origin + path, wait_until="domcontentloaded")
    assert response.ok, (response.status, page.url)
    page.locator(".radio-dock__trigger").wait_for()
    play = page.locator('article[aria-labelledby=toi-study] button[aria-label^="Écouter"]' if rack else '[aria-label="Écouter TOI"]').first
    if rack:
        expect(page.locator("#toi-study")).to_have_count(1)
        expect(page.locator("#mise-a-plat #toi-study")).to_have_count(1)
        expect(page.locator(".studio-bank")).not_to_have_attribute("open", "")
        expect(page.locator("#methode-studio input[type=range]")).to_have_count(0)
    play.tap() if mobile else play.press("Enter")
    page.wait_for_function("""() => {
      const a = document.querySelector('#ltc-radio-player audio');
      return a?.currentSrc.includes('seaklone-toi-map-v2.mp3') && a.currentTime > .2
    }""")
    if rack:
        panel = page.locator('article[aria-labelledby=toi-study]')
        expect(panel.locator('[data-on=true]')).to_have_text("Lecture")
        seek = panel.get_by_label("Position dans TOI")
        expect(seek).to_be_enabled()
        seek.press("ArrowRight")
        page.wait_for_function("document.querySelector('#ltc-radio-player audio').currentTime >= 1")
        assert "linear-gradient" in seek.evaluate("e=>getComputedStyle(e).backgroundImage")
        gain = panel.get_by_label("Volume POCKET")
        gain.press("Home")
        gain.press("ArrowRight")
        page.wait_for_function("document.querySelector('#ltc-radio-player audio').volume === .01")
        gain.press("End")
        for summary in panel.locator("summary").all():
            summary.press("Enter")
            expect(summary.locator("..")).to_have_attribute("open", "")
            summary.press("Enter")
        assert page.locator("audio").count() == 1
    dock = page.locator(".radio-dock")
    if mobile:
        more = dock.get_by_role("button", name="Commandes détaillées")
        more.tap()
        expect(page.locator("#radio-dock-panel")).to_be_visible()
        more.press("Enter")
        expect(page.locator("#radio-dock-panel")).to_be_hidden()
    dock.get_by_role("button", name="Pause", exact=True).press("Space")
    dock.get_by_role("button", name="Lecture", exact=True).press("Enter")
    page.evaluate("""() => {
      window.player = document.querySelector('#ltc-radio-player audio');
      window.breaks = [];
      for (const key of ['pause','emptied','error','stalled'])
        player.addEventListener(key, () => breaks.push(key));
    }""")
    def visit(url):
        before = page.evaluate("player.currentTime")
        link = page.locator(f'a[href="{url}"]:visible').first
        link.tap() if mobile else link.click()
        page.wait_for_url(origin + url)
        page.wait_for_function("t => window.player?.currentTime > t + .35", arg=before)
        assert page.evaluate("""player === document.querySelector('#ltc-radio-player audio')
            && !player.paused && !breaks.length && document.documentElement.scrollWidth <= innerWidth""")
        print(width, url, page.evaluate("player.currentTime"), flush=True)
    if not rack:
        visit("/artistes/seaklone/sorties")
    visit("/")
    visit("/reserver")
    calendar = page.locator("#calendrier")
    expect(calendar.get_by_label("Mois suivant")).to_be_visible()
    assert calendar.locator("button").count() >= 30
    visit("/espace")
    expect(page.get_by_text("Accès sur invitation", exact=True)).to_be_visible()
    page.keyboard.press("Escape")
    expect(dock.locator(".radio-dock__trigger")).to_be_focused()
    page.close()

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path="/usr/bin/chromium")
    for size in [(320, 700), (360, 740), (390, 844), (768, 1024), (1440, 900)]:
        scenario(browser, *size)
    browser.close()
