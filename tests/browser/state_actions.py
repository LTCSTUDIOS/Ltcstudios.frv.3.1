from playwright.sync_api import sync_playwright,expect
import sys
origin=sys.argv[1]
before='--before' in sys.argv
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium')
 for w in ((390,) if before else (390,360,1440)):
  p=b.new_page(viewport={'width':w,'height':844},has_touch=w<900,reduced_motion='reduce')
  def hit(x):
   x.evaluate('e=>e.scrollIntoView({block:"center",behavior:"instant"})')
   if w<900:x.tap()
   else:x.focus();x.press("Enter")
  def snap(x,name):
   x.evaluate('e=>e.scrollIntoView({block:"center",behavior:"instant"})')
   p.wait_for_timeout(250)
   p.screenshot(path='/tmp/'+('avant' if before else 'apres')+name+str(w)+'.jpg')
  p.goto(origin+'/',wait_until='domcontentloaded')
  hit(p.locator('.action-row a[href="/reserver"]').first)
  f=p.locator('#calendrier')
  nxt=f.get_by_label("Mois suivant")
  hit(nxt)
  hit(f.locator('button[aria-pressed=false]:enabled').nth(5))
  time=f.get_by_label('Début · heure de Paris')
  time.select_option(index=2)
  value=time.input_value()
  f.locator('[name=note]').fill('Test local')
  hit(f.locator('button[aria-pressed=true]'))
  print(w,'same day',value,time.input_value())
  if not before:assert value==time.input_value()
  time.select_option(index=2)
  hit(nxt)
  picker=p.locator('.site-language select')
  if not before:
   for lang,label in [('en','Show selected day'),('es','Ver el día elegido'),('fr','Revoir le jour choisi')]:
    picker.select_option(lang)
    expect(f.get_by_text(label,exact=True)).to_be_visible()
   hit(f.get_by_text('Revoir le jour choisi'))
  else:
   hit(f.get_by_label("Mois précédent"))
  print(w,'month return',time.input_value())
  snap(time,'jour')
  if not before:
   assert time.input_value()==value
   assert f.locator('[name=note]').input_value()=='Test local'
  p.goto(origin+'/',wait_until='domcontentloaded')
  hit(p.locator('.house-action-grid a[href="/radio"]'))
  track=p.locator('.radio-track-grid>div>button:first-child').first
  hit(track)
  audio=p.locator('#ltc-radio-player audio')
  expect(audio).to_have_js_property('paused',False)
  if not before:
   for lang,label in [('en','Playing'),('es','En reproducción'),('fr','En lecture')]:
    picker.select_option(lang)
    expect(track).to_contain_text(label)
    expect(audio).to_have_js_property('paused',False)
   assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
  snap(track,'radio')
  hit(track)
  p.wait_for_timeout(250)
  print(w,'paused after second tap',audio.evaluate('e=>e.paused'))
  if not before:
   expect(audio).to_have_js_property('paused',True)
   expect(track).to_contain_text("Reprendre")
   position=audio.evaluate("e=>e.currentTime")
   hit(track)
   assert audio.evaluate("e=>e.currentTime")>=position
   expect(audio).to_have_js_property('paused',False)
  p.close()
