"""Public catalogue, no external playback and no login."""
import sys
from playwright.sync_api import sync_playwright, expect

origin=sys.argv[1].rstrip("/")
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path="/usr/bin/chromium")
    for w in (320,360,390,768,1440):
        mobile=w<900
        page=browser.new_page(viewport={"width":w,"height":844},has_touch=mobile,
                              reduced_motion="reduce" if w in (320,390,1440) else "no-preference")
        errors=[]
        page.on("pageerror",lambda error:errors.append(str(error)))
        page.goto(origin+"/",wait_until="domcontentloaded")
        page.locator(".radio-dock__trigger").wait_for()
        page.locator("#ltc-radio-player .compact-play").press("Enter")
        page.wait_for_function("()=>document.querySelector('#ltc-radio-player audio')?.currentTime>.3")
        page.evaluate("""()=>{
          window.original=document.querySelector('#ltc-radio-player audio');
          window.pauses=0;
          original.addEventListener('pause',()=>pauses++);
        }""")
        if w<600:
            page.locator(".mobile-nav summary").tap()
            link=page.locator('.mobile-nav a[href="/projets"]')
            expect(link).to_contain_text("Catalogue")
            link.tap()
        else:
            page.locator('main a[href="/projets"]').last.click()
        page.wait_for_url(origin+"/projets")
        title=page.locator('main [aria-live] h2')
        expect(title).to_have_text("VIDE")
        expect(page.locator("main [data-side] img")).to_have_count(3)
        page.wait_for_function("()=>[...document.querySelectorAll('[data-side] img')].every(i=>i.naturalWidth>0)")
        right=page.get_by_role("button",name="Disque suivant")
        if mobile:
            box=page.locator('[data-side="0"]').bounding_box()
            x,y=box["x"]+box["width"]*.65,box["y"]+box["height"]/2
            touch=page.context.new_cdp_session(page)
            for i in range(5):
                touch.send("Input.dispatchTouchEvent",dict(type="touchStart" if i==0 else "touchMove",
                    touchPoints=[dict(x=x-i*18,y=y)]))
            touch.send("Input.dispatchTouchEvent",dict(type="touchEnd",touchPoints=[]))
        else:
            right.press("ArrowRight")
        expect(title).to_have_text("FAUX DÉPART")
        expect(page.locator('main a[href$="SKFauxDepart"]')).to_be_visible()
        page.wait_for_timeout(420)
        side=page.locator('[data-side="1"]').bounding_box()
        page.mouse.click(side['x']+side['width']*.84,side['y']+side['height']/2)
        expect(title).to_have_text("RÉSIDENTS")
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
        right.press("Enter")
        expect(title).to_have_text("VIDE")
        expect(page.locator('#univers a')).to_have_count(5)
        page.locator('main a[href="/artistes/seaklone"]').first.click()
        page.wait_for_url(origin+'/artistes/seaklone')
        assert page.evaluate("original===document.querySelector('#ltc-radio-player audio') && !original.paused && !pauses")
        assert not errors, errors
        print(w,"catalogue OK",flush=True)
        page.close()
