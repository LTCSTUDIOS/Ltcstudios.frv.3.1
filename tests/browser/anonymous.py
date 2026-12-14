import os,subprocess,time,secrets,json,hashlib
from urllib.parse import urlparse,parse_qs
from playwright.sync_api import sync_playwright
keys=[secrets.token_urlsafe(32) for i in range(2)]
members=[dict(id=v,name=v,role="Artiste",project="Test",note="note-"+v,digest=hashlib.sha256(keys[i].encode()).hexdigest(),dashboard=v,updates={'Agenda':'agenda-'+v}) for i,v in enumerate(['tom','sky'])]
proc=subprocess.Popen(['node','node_modules/next/dist/bin/next','start','-p','3435','-H','127.0.0.1'],env={**os.environ,'LTC_SESSION_KEY':secrets.token_hex(32),'LTC_MEMBERS':json.dumps(members)})
try:
 time.sleep(2)
 with sync_playwright() as pw:
  b=pw.chromium.launch(executable_path='/usr/bin/chromium')
  p=b.new_page(reduced_motion='reduce')
  p.set_default_timeout(8000)
  base='http://127.0.0.1:3435'
  p.on('pageerror',lambda e: print('ERROR',e))
  def go(path):
   assert p.goto(base+path).status==200,path
   p.wait_for_timeout(300)
  for width in [390,768,1440,320]:
   p.set_viewport_size(dict(width=width,height=920))
   go('/reserver' if width in [320,1440] else '/ingenieurs-son/tom-a-la-prod/reserver')
   c=p.locator('#calendrier')
   day=lambda n:c.locator('button[aria-label*=" '+str(n)+' décembre 2026"]')
   assert day(18).is_disabled()
   day(19).click()
   assert not c.locator('option[value="14:52"]').count()
   c.get_by_label('Début').select_option('14:00')
   c.get_by_label('Durée').fill('3')
   c.locator('[name=artist]').fill('Test')
   c.locator('[name=email]').fill('test@example.invalid')
   c.get_by_text('Relire ma demande').click()
   href=c.locator('a[href^="https://calendar"]').get_attribute('href')
   params=parse_qs(urlparse(href).query)
   assert params['dates']==['20261219T130000Z/20261219T160000Z'] and '120' in params['details'][0] and params['add']==['ltc.studios.label@gmail.com']
   c.get_by_label('Lieu').select_option('madrid')
   assert not c.locator('a[href^="mailto"]').count()
   assert day(19).is_disabled()
   day(17).click()
   c.get_by_label('Début').select_option('14:00')
   c.get_by_text('Relire ma demande').click()
   body=parse_qs(urlparse(c.locator('a[href^="mailto"]').get_attribute('href')).query)['body'][0]
   assert 'Madrid' in body and 'Sur devis' in body and '120' not in body
   if width in [390,1440]:p.screenshot(path=f'/tmp/rec-{width}.png')
   for k in ['mixage','mastering']:
    f=p.locator('#'+k+' form')
    for name,value in [('artist','test'),('email','test@example.invalid'),('title','test'),('link','https://example.invalid/test')]: f.locator('[name='+name+']').fill(value)
    if k=='mixage':f.locator('[name=tracks]').fill('10')
    else:
     f.locator('select').select_option(index=2)
     f.locator('[type=checkbox]').check()
    f.locator('button').click()
    assert ('100 €' if k=='mixage' else '40 €') in parse_qs(urlparse(f.locator('a').get_attribute('href')).query)['body'][0]
   print('REC MIX MASTER',width)
   go('/radio')
   for i in range(6):
    p.locator('.pocket-stations button').nth(i).click()
    assert p.locator('.wheel-play').is_disabled()
   for path,key in [('artistes/skylen','skylen'),('beatmakers/wolfibeat','wolfibeat'),('ingenieurs-son/tom-a-la-prod','studio'),('artistes/rdlo','rdlo'),('artistes/seaklone','seaklone')]:
    p.locator(f'footer nav[aria-label^="Artistes"] a[href="/{path}"]').click()
    p.wait_for_selector(f'header[data-universe="{key}"]')
    p.evaluate('window.scrollTo({top:document.body.scrollHeight,behavior:"instant"})')
    shell=p.locator('.controller-shell')
    shell.locator('summary').wait_for()
    assert shell.count()==1 and shell.get_attribute('data-controller')==key
    shell.locator('summary').click()
    shell.locator('a[href$="/radio"]').last.click()
    p.wait_for_selector(f'.pocket-radio[data-station="{key}"]')
    if p.evaluate('document.documentElement.scrollWidth>innerWidth'): print('overflow',width,key)
   go('/artistes/seaklone/sorties')
   imgs=p.locator('main img')
   assert imgs.count()==3
   for img in imgs.all():
    img.scroll_into_view_if_needed()
    img.evaluate('e=>e.decode()')
   print('navigation + images',width)
  go('/espace')
  p.locator('input[name=invitation]').fill('wrong')
  p.locator('main button').click()
  p.locator('main [role=alert]').wait_for()
  for i,key in enumerate(keys):
   p.locator('input[name=invitation]').fill(key)
   p.locator('main button').click()
   p.get_by_text('agenda-'+members[i]['id']).wait_for()
   go('/espace?id='+members[1-i]['id'])
   assert 'agenda-'+members[i]['id'] in p.content() and 'note-'+members[1-i]['id'] not in p.content()
   cookie=p.context.cookies()[0]
   assert cookie['httpOnly'] and cookie['secure'] and cookie['path']=='/espace'
   p.get_by_text('Se déconnecter').click()
   p.locator('input[name=invitation]').wait_for()
   assert not p.context.cookies()
  print('sessions OK')
finally:proc.terminate()
