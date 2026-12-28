import subprocess,time,sys
from playwright.sync_api import sync_playwright
base=sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:3654'
# TRANSFUSION-3.0: at most five, disjoint adjacent windows. 27055fa moved
# fourteen archives to LAB. Keep editorial expectations independent of register.
ltc={'Timeless','NO WAY','SCANDAL','WATCH','CHEATING',"SALOMON'S PARADOX",'EGO DEATH','BIG BO$$','Tangos de un duende andante'}
lab={'On the Road','AFIDA','ALÉAS','D00R','Essencia','GTM','Jeu Lassant','L0G1QU3','MIST4K3','MY TRUTH','Polies Moi','REALIDAD','V1B3','DMB'}
size=min(5,len(ltc)//2)
server=None
if len(sys.argv)==1:
 server=subprocess.Popen(['node','node_modules/next/dist/bin/next','start','-p','3654','-H','127.0.0.1'])
 time.sleep(2)
try:
 with sync_playwright() as pw:
  b=pw.chromium.launch(executable_path='/usr/bin/chromium')
  p=b.new_page(reduced_motion="reduce")
  p.set_default_timeout(16000)
  p.on("pageerror",lambda e: print("ERROR",str(e)[:110]))
  def go(path):
   r=p.goto(base+path)
   assert r.status==200 and p.url.startswith(base+path),path
   p.wait_for_timeout(1400)
  p.add_init_script("Date.now=()=>1797292800000")
  for width in [390,1440,768]:
   p.set_viewport_size(dict(width=width,height=890))
   go('/radio')
   buttons=p.locator('.radio-track-grid > div')
   def titles():
    return buttons.locator('strong').all_text_contents()
   initial=titles()
   assert len(initial)==len(set(initial))==size and set(initial)<=ltc,initial
   assert p.locator('.pocket-stations button').filter(has_text='LABORATORY').is_enabled()
   p.get_by_text('Voir tout le catalogue',exact=False).click()
   assert buttons.count()==len(ltc) and set(titles())==ltc,titles()
   for name in ['CRIMES','Sabes','WALKIN IN THE VALLEY']:
    assert buttons.filter(has_text=name).count()==0
   assert not buttons.filter(has_text='TOI — MAP').count()
   p.evaluate('localStorage.setItem("ltc:radio:favorites:v1",JSON.stringify(["watch","no-way","crimes","sabes"]))')
   go('/radio')
   p.locator('.pocket-frequency select').select_option('favorites')
   p.wait_for_timeout(600);assert p.evaluate('document.querySelector(".pocket-radio").dataset.station==="favorites"')
   assert buttons.count()==2 and 'WATCH' in buttons.first.inner_text().upper()
   p.locator('.pocket-frequency select').select_option('ltc')
   p.wait_for_timeout(600);assert p.evaluate('document.querySelector(".pocket-radio").dataset.station==="ltc"')
   old=titles()
   assert old==initial
   buttons.last.locator('button').first.click()
   p.wait_for_timeout(600);assert p.evaluate('document.querySelector("#ltc-radio-player audio").currentTime>0')
   p.evaluate("window.src=document.querySelector('#ltc-radio-player audio').currentSrc; Date.now=()=>1797303600000;window.dispatchEvent(new Event('focus'))")
   p.wait_for_timeout(450)
   new=buttons.locator('strong').all_text_contents()
   assert len(new)==len(set(new))==size and set(new)<=ltc and not set(old)&set(new),(old,new)
   assert p.locator('.pocket-radio time').count()==1
   assert p.locator('#ltc-radio-player audio').evaluate("a=>a.currentSrc===window.src && !a.paused && a.currentTime>0.3")
   p.locator('#ltc-radio-player audio').evaluate('a=>a.currentTime=a.duration-0.18')
   p.wait_for_timeout(1100)
   assert buttons.first.locator('button').first.get_attribute('aria-current')=='true'
   print(width,old,new)
   p.evaluate('window.started=document.querySelector("#ltc-radio-player audio")')
   p.locator('a.lab-channel').click()
   p.wait_for_url('**/radio/laboratory')
   assert p.evaluate('window.started===document.querySelector("#ltc-radio-player audio")&&!window.started.paused')
   archives=p.get_by_role('main').get_by_role('button').all_text_contents()
   names=[s.removeprefix('Écouter ').split(' · ')[0] for s in archives if s.startswith('Écouter ')]
   assert len(names)==len(lab) and set(names)==lab and lab.isdisjoint(ltc),names
   print(width,'rotation, catalogue, favoris, continuité, LAB OK')
  for path in ['/reserver','/espace','/artistes/skylen']:
   go(path)
   print(path,'200')
finally:
 if server: server.terminate()
