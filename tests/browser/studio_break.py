"""Read-only. Run on a paused server, or --march on loopback dated 9 March 2027."""
import sys
from playwright.sync_api import sync_playwright, expect

base=sys.argv[1].rstrip('/')
march='--march' in sys.argv
share=input() if '--preview' in sys.argv else None
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path='/usr/bin/chromium')
    for width in (360,390,1440):
        page=browser.new_page(viewport=dict(width=width,height=844),has_touch=width<600,
                              reduced_motion='reduce',ignore_https_errors=True)
        if share: page.goto(share,wait_until='domcontentloaded')
        page.goto(base+('/ingenieurs-son/tom-a-la-prod/reserver' if width==390 else '/reserver'))
        calendar=page.locator('#calendrier')
        days=calendar.locator('button[aria-pressed]')
        if march:
            page.locator(".radio-dock__trigger").wait_for()
            def check(first,last):
                expect(days).to_have_count(last)
                assert days.evaluate_all('a=>a.filter(b=>!b.disabled).map(b=>+b.innerText)')==list(range(first,last+1))
            check(9,31)
            for first,last in [(1,30),(32,31),(1,30)]:
                calendar.get_by_label('Mois suivant').press('Enter')
                check(first,last)
            days.first.click()
            expect(calendar.locator('[name=artist]')).to_be_visible()
        else:
            for lang,message in [('fr','Réouverture prévue le 9 mars 2027'),('en','Scheduled to reopen on March 9, 2027'),('es','Reapertura prevista para el 9 de marzo de 2027')]:
                page.locator('.site-language select').select_option(lang)
                expect(calendar.locator('h2')).to_have_text(message,timeout=12000)
                assert days.count()>=28 and not calendar.locator('[aria-pressed]:enabled,input,textarea,select,button[type=submit]').count()
                assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
            assert page.locator('#mixage form,#mastering form').count()==2
        print(width,'March to June' if march else 'pause FR EN ES','OK',flush=True)
        page.close()
