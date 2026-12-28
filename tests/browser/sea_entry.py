"""Anonymous landing, no booking submission. Pass the site origin and optionally a screenshot directory."""
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

origin=sys.argv[1].rstrip("/")
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path='/usr/bin/chromium')
    for width,height in [(360,740),(390,844),(1440,844)]:
        mobile=width<900
        p=b.new_page(viewport={"width":width,"height":height},has_touch=mobile,
                     reduced_motion="no-preference" if width==390 else "reduce")
        errors=[]
        p.on("pageerror",lambda e:errors.append(str(e)))
        p.goto(origin+"/artistes/seaklone",wait_until="domcontentloaded")
        entry=p.locator("[data-sea-entry]")
        play=entry.locator("button")
        stage=entry.locator("a")
        audio=p.locator("#ltc-radio-player audio")
        picker=p.locator(".site-language select")
        entry.wait_for()
        p.wait_for_timeout(2500)
        expect(audio).to_have_js_property("paused",True)
        def visible(x):
            return x.evaluate("""e=>{const r=e.getBoundingClientRect();return r.height>=44 && r.top>0 &&
              r.bottom<=innerHeight && e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))}""")
        def hit(x):
            if mobile:
                x.tap()
            else:
                x.focus()
                x.press("Enter")
        if len(sys.argv)>2:
            p.screenshot(path=Path(sys.argv[2])/f"sea-{width}.jpg")
        for lang,listen,book in [("en","Listen","Propose a date"),("es","Escuchar","Proponer una fecha"),("fr","Écouter","Proposer une date")]:
            picker.select_option(lang)
            expect(play).to_contain_text(listen+" TOI")
            expect(stage).to_contain_text(book)
            assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
            assert visible(play) and visible(stage), (width,lang,entry.bounding_box())
        print(width,"entry",entry.bounding_box(),flush=True)
        hit(play)
        p.wait_for_function("()=>document.querySelector('#ltc-radio-player audio')?.currentTime>.25")
        assert audio.evaluate("a=>a.currentSrc.includes('seaklone-toi-map-v2')")
        expect(play).to_contain_text("Mettre en pause")
        expect(p.locator('#maquettes button[aria-label="Mettre en pause TOI"]')).to_have_count(1)
        p.evaluate("""()=>{window.song=document.querySelector('#ltc-radio-player audio');window.stops=[];
          for(const k of ['pause','emptied','error']) song.addEventListener(k,()=>stops.push(k))}""")
        assert visible(stage)
        if not mobile:
            p.keyboard.press("Tab")
            expect(stage).to_be_focused()
        hit(stage)
        p.wait_for_url(origin+"/artistes/seaklone/booking#scene")
        expect(p.locator("#scene [name=artist]")).to_have_value("SeaKlone")
        p.wait_for_timeout(1200)
        # Measure before focus or Playwright's automatic scroll can move the field.
        artist=p.locator("#scene select[name=artist]")
        clearance=artist.evaluate("""field=>{
          const a=field.getBoundingClientRect()
          const dock=[...document.querySelectorAll('.radio-dock .pocket-strip,#radio-dock-panel')]
            .map(node=>node.getBoundingClientRect()).find(r=>r.height && r.width)
          if (!dock) throw Error("POCKET closed")
          return Math.max(dock.left-a.right,dock.top-a.bottom,a.left-dock.right,a.top-dock.bottom)
        }""")
        print(width,"artist to POCKET gap",clearance,flush=True)
        if len(sys.argv)>2:
            p.screenshot(path=Path(sys.argv[2])/f"scene-{width}.jpg")
        assert clearance>=0 and visible(artist)
        formation=p.locator("#scene select[name=formation]")
        assert visible(formation)
        if mobile:
            artist.tap()
            p.keyboard.press("Escape")
        else:
            artist.focus()
            p.keyboard.press("Tab")
            expect(p.locator("#scene [name=formation]")).to_be_focused()
        assert p.evaluate("song===document.querySelector('#ltc-radio-player audio')&&!song.paused&&!stops.length")
        print(width,"booking + same audio",audio.evaluate("a=>a.currentTime"),flush=True)
        assert not errors,errors
        p.close()
