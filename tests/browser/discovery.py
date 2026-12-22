"""Anonymous journey. Use --before on 00afe9e and --comparison for the same radio slot."""
import argparse
import json
import os
from time import monotonic
from datetime import datetime, timezone
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("origin")
parser.add_argument("--before", action="store_true")
parser.add_argument("--comparison", action="store_true")
parser.add_argument("--screens", type=Path)
args = parser.parse_args()
origin = args.origin.rstrip("/")
if args.screens:
    args.screens.mkdir(parents=True, exist_ok=True)


def scenario(browser, width, height, keyboard, reduced):
    page = browser.new_page(viewport=dict(width=width, height=height), is_mobile=True,
                            has_touch=True, reduced_motion="reduce" if reduced else "no-preference")
    page.set_default_timeout(20000)
    if args.comparison:
        # Only fix Date.now for a reproducible rotation. The media clock still runs.
        page.clock.set_fixed_time(datetime(2026, 12, 22, 1, 30, tzinfo=timezone.utc))
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    steps, tabs = [], []

    def capture(step):
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        if args.screens and not keyboard and reduced:
            page.screenshot(path=args.screens / f"{width}-{step}.png")

    def activate(target, name, reverse=False):
        expect(target).to_be_visible()
        count = 0
        if keyboard:
            while not target.evaluate("e => e === document.activeElement"):
                assert count < 18, (name, steps)
                page.keyboard.press("Shift+Tab" if reverse else "Tab")
                count += 1
            assert target.evaluate("e => e.matches(':focus-visible') && getComputedStyle(e).outlineStyle !== 'none'")
        box = target.bounding_box()
        x, y = box["x"] + box["width"]/2, box["y"] + box["height"]/2
        assert target.evaluate("e => {const r=e.getBoundingClientRect();return e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))}"), (name, box)
        if keyboard:
            page.keyboard.press("Enter")
        else:
            assert page.evaluate("scrollY") == 0, name
            page.touchscreen.tap(x, y)
        steps.append(name)
        tabs.append(-count if reverse else count)

    def wait_for_audio(condition):
        # Keep the live site's script policy in force (no eval-based polling).
        deadline = monotonic() + 20
        while not page.evaluate(condition):
            assert monotonic() < deadline, "Audio clock did not advance"
            page.wait_for_timeout(60)

    def verify_audio():
        wait_for_audio("() => window.original?.currentTime > window.last + .35")
        return page.evaluate("""() => {
          const a=window.original;
          if (a !== document.querySelector('#ltc-radio-player audio') ||
              a.currentSrc !== window.src || a.paused || a.muted || !a.volume ||
              document.querySelectorAll('audio').length !== 1 || window.stops.length)
            throw Error('Playback changed: ' + window.stops);
          return window.last = a.currentTime;
        }""")

    assert page.goto(origin+"/", wait_until="domcontentloaded").ok
    page.locator(".radio-dock__trigger").wait_for()
    page.evaluate("document.fonts.ready")
    play = page.locator("#ltc-radio-player .compact-play")
    player = page.locator("#ltc-radio-player")
    track = player.get_attribute("data-track")
    title = player.locator("audio").get_attribute("aria-label")
    if args.comparison:
        assert title == "SCANDAL"
    if not args.before:
        expect(play.locator(".home-play-track")).to_be_visible()
        expect(play).to_contain_text(title)
        if reduced:
            assert play.evaluate("e=>!e.getAnimations({subtree:true}).some(a=>a.playState==='running')")
    size = [round(play.bounding_box()[dim]) for dim in ("width", "height")]
    assert args.before or min(size) >= 44
    capture("home")
    activate(play, "play")
    wait_for_audio("document.querySelector('#ltc-radio-player audio').currentTime > .3")
    start = page.evaluate("""() => {
      const a = window.original = document.querySelector('#ltc-radio-player audio');
      window.stops=[]; window.src=a.currentSrc;
      for (const k of ['pause','emptied','error','stalled','waiting','seeking'])
        a.addEventListener(k,()=>window.stops.push(k));
      return window.last=a.currentTime;
    }""")
    capture("play")
    activate(page.locator('.home-hero a[href="/reserver"]'), "reserve")
    page.wait_for_url(origin+"/reserver")
    expect(page.locator("#calendrier")).to_be_attached()
    booked = verify_audio()
    capture("booking")

    if args.before:
        menu = page.locator(".mobile-nav")
        activate(menu.locator("summary"), "remote", reverse=True)
        capture("remote")
        activate(menu.locator("button[aria-haspopup=dialog]"), "directory")
        links = page.get_by_role("dialog")
        capture("directory")
    else:
        links = page.get_by_role("navigation", name="Contacter un artiste")
        expect(links).to_contain_text(title)
    if track in ("scandal", "watch", "cheating"):
        path, heading = "/beatmakers/wolfibeat#brief", "#brief-title"
    elif track in ("no-way", "timeless"):
        path, heading = "/artistes/seaklone#brief", "#brief-title"
    elif args.before:
        path, heading = "/artistes/skylen#clips", "#clips-title"
    else:
        path, heading = "/artistes/skylen/booking#scene", "#live-title"
    contact = links.locator(f'a[href="{path}"]')
    assert args.before or contact.bounding_box()["height"] >= 44
    activate(contact, "artist")
    page.wait_for_url(origin+path)
    expect(page.locator(heading)).to_be_in_viewport(timeout=15000)
    if heading == "#live-title":
        expect(page.locator('#scene [name="artist"]')).to_have_value("Skylen")
    if heading == "#brief-title":
        expect(page.locator('#brief a[href^="mailto:"]').first).to_be_in_viewport()
        expect(page.locator('#brief textarea')).to_be_editable()
    end = verify_audio()
    capture("artist")
    if keyboard and not args.before and heading == "#brief-title":
        page.keyboard.press("Tab")
        assert page.evaluate("document.activeElement.closest('#brief') !== null")
    assert not errors, errors
    assert len(steps) == (5 if args.before else 3)
    print(json.dumps(dict(width=width, keyboard=keyboard, reduced=reduced, title=title,
                          target=path, size=size, actions=steps, tabs=tabs,
                          seconds=[round(n, 2) for n in (start, booked, end)],
                          interruptions=page.evaluate("window.stops"))), flush=True)
    page.close()


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM", "/usr/bin/chromium"))
    for size in [(360, 740), (390, 844)]:
        for keyboard in (False, True):
            for reduced in (True, False):
                scenario(browser, *size, keyboard, reduced)
    browser.close()
