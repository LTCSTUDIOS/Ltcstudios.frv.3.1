"""Public links only. Simulate the browser clock, never submit a request."""
import sys
from playwright.sync_api import sync_playwright,expect

base=sys.argv[1].rstrip('/')
share=input() if '--preview' in sys.argv else None
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path='/usr/bin/chromium')
    for w in [360,390,1440]:
        p=browser.new_page(viewport=dict(width=w,height=850),has_touch=w<600,
                           ignore_https_errors=True,reduced_motion='reduce',timezone_id='UTC')
        if share:p.goto(share,wait_until='domcontentloaded')
        p.clock.set_fixed_time("2027-03-08T22:59:59Z")
        p.goto(base+'/services',wait_until='domcontentloaded')
        link=p.locator('a[href="/reserver#calendrier"]')
        card=link.locator('xpath=ancestor::article')
        picker=p.locator('.site-language select')
        for lang,label,date in [('en','View calendar','March 9, 2027'),('es','Consultar el calendario','9 de marzo de 2027'),('fr','Consulter le calendrier','9 mars 2027')]:
            picker.select_option(lang)
            expect(link).to_have_text(label)
            expect(card).to_contain_text(date)
            assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
        if w==360:card.screenshot(path='/tmp/after65.png')
        link.press('Enter') if w==1440 else link.tap()
        expect(p.locator('#calendrier h2')).to_contain_text('9 mars 2027',timeout=16000)
        assert not p.locator('#calendrier input').count()
        p.goto(base+'/ingenieurs-son/tom-a-la-prod',wait_until='domcontentloaded')
        p.locator('#brief select[name=service]').select_option(label='Prise de son')
        links=p.locator('main a').filter(has_text='Consulter le calendrier')
        expect(links).to_have_count(3)
        assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
        p.clock.set_fixed_time("2027-03-08T23:00:00Z")
        p.evaluate("window.dispatchEvent(new Event('focus'))")
        expect(links).to_have_count(0)
        expect(p.locator('#brief a[href$="#calendrier"]')).to_contain_text('demander une session REC')
        p.goto(base+'/services',wait_until='domcontentloaded')
        expect(link).to_have_text('Demander une session')
        expect(card).not_to_contain_text('9 mars 2027')
        print(w,'OK',flush=True)
        p.close()
