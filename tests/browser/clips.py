"""Read-only checks for both public entry points. Never open the mail client."""
import sys
from urllib.parse import urlsplit, parse_qs
from playwright.sync_api import sync_playwright, expect

origin = sys.argv[1].rstrip("/")
artist = "/artistes/skylen"
offers = [
    ("Performance", "250 €", ["1 lieu", "2 h de captation", "Montage et étalonnage", "HD ou 4K selon la captation"]),
    ("Standard", "450 €", ["Concept", "2 lieux et 4 h de tournage", "Montage et étalonnage", "1 extrait vertical"]),
    ("Signature", "Dès 750 €", ["moodboard et préparation", "une journée de captation", "Montage créatif et étalonnage", "3 extraits verticaux"]),
]


def check(browser, width, height):
    mobile = width < 600
    page = browser.new_page(viewport=dict(width=width, height=height),
                            has_touch=mobile, is_mobile=mobile, reduced_motion="reduce")
    page.set_default_timeout(18000)

    def visit(path):
        assert page.goto(origin+path, wait_until="domcontentloaded").ok
        page.locator(".radio-dock__trigger").wait_for()

    def follow(selector, path):
        link = page.locator(selector)
        link.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
        if mobile:
            link.tap()
        else:
            link.press("Enter")
        page.wait_for_url(origin+path)
        expect(page.locator("main")).to_be_visible()
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")

    visit("/services")
    follow('main a[href="/clips"]', "/clips")
    expect(page.locator("main article h2")).to_have_text(["SKYLEN."])
    follow('main a[href="/artistes/skylen#clips"]', artist+"#clips")
    title = page.locator("#clips-title")
    expect(title).to_be_in_viewport()
    packages = page.locator("#clips article")
    expect(packages).to_have_count(3)
    for card, (name, price, features) in zip(packages.all(), offers):
        expect(card.locator("h3")).to_have_text(name)
        expect(card.locator("strong")).to_have_text(price)
        for feature in features:
            expect(card).to_contain_text(feature)
        link = card.get_by_role("link")
        mail = urlsplit(link.get_attribute("href"))
        assert mail.scheme == "mailto" and mail.path == "ltc.studios.label@gmail.com"
        query = parse_qs(mail.query)
        assert query["subject"] == ["Devis clip — SKYLEN. — " + name]
        assert "SKYLEN." in query["body"][0] and name in query["body"][0]
        link.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
        link.click(trial=True)
    visit(artist)
    follow('#sky-video-club a[href="#clips"]', artist+"#clips")
    expect(title).to_be_in_viewport()
    expect(page.locator('#sky-video-club a[href="/artistes/skylen/dvd"]')).to_be_visible()
    print(width, "services, hub, video club, packages and quote links OK", flush=True)
    page.close()


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path="/usr/bin/chromium")
    for size in [(360, 740), (390, 844), (1440, 900)]:
        check(browser, *size)
    browser.close()
