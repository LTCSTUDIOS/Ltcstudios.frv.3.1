"""Reach the live request through SeaKlone, tab through controls without submitting."""
from playwright.sync_api import sync_playwright, expect
import sys
origin=sys.argv[1].rstrip('/')
prefix="before63" if "--before" in sys.argv else "after63"
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium')
 for w,h in [(360,740),(390,844),(1440,844)]:
  p=b.new_page(viewport={'width':w,'height':h},has_touch=w<900,reduced_motion='no-preference' if w==390 else 'reduce')
  p.goto(origin+'/artistes/seaklone',wait_until='domcontentloaded')
  p.wait_for_timeout(2500)
  def hit(selector):
   x=p.locator('[data-sea-entry] '+selector)
   if w<900:x.tap()
   else:x.press('Enter')
  hit('button')
  p.wait_for_function("()=>document.querySelector('#ltc-radio-player audio')?.currentTime>.2")
  p.evaluate("""()=>{window.song=document.querySelector('#ltc-radio-player audio');window.stops=[];
   for(const k of ['pause','emptied','error']) song.addEventListener(k,()=>stops.push(k))}""")
  hit('a')
  p.wait_for_url(origin+'/artistes/seaklone/booking#scene')
  p.wait_for_timeout(1600)
  p.locator('#scene [name=artist]').focus()
  seen={}
  for _ in range(15):
   p.keyboard.press("Tab")
   p.wait_for_timeout(300)
   name,top,center,overlap=p.evaluate("""()=>{
     const e=document.activeElement,r=e.getBoundingClientRect()
     const panels=[...document.querySelectorAll('.pocket-strip,.universe-controller summary,#radio-dock-panel')].map(n=>n.getBoundingClientRect())
     const cover=panels.some(d=>d.width&&d.height&&r.bottom>d.top&&r.top<d.bottom&&r.right>d.left&&r.left<d.right)
     return [e.name||e.tagName,Math.round(r.top),e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)),cover]
   }""")
   if name in seen:continue
   seen[name]=(top,center,overlap)
   if name in ['format','place','contact','BUTTON']:p.screenshot(path=f"/tmp/{prefix}-{w}-{name}.jpg")
   if name=='BUTTON':break
  print(w,seen,flush=True)
  assert p.evaluate("song===document.querySelector('#ltc-radio-player audio')&&!song.paused&&!stops.length")
  if prefix!='before63':assert len(seen)==7 and all(x[1] and not x[2] for x in seen.values())
  p.close()
