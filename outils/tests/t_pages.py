"""V12 : les pages s'ouvrent sans erreur (deux largeurs), le parcours d'improvisation est complet.
Usage : PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers python3 outils/tests/t_pages.py [url de base]"""
import sys, json, os
from playwright.sync_api import sync_playwright

BASE = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:8765/'
PAGES = ['#/', '#/impro'] + [f'#/impro/mg{i}' for i in range(1, 11)] + [
    '#/impro/n2-im-cadences', '#/impro/n2-im3', '#/quinze', '#/pieces', '#/technique', '#/lecture', '#/theorie', '#/reglages', '#/oreille']
bad = 0
def fail(*a):
    global bad
    bad += 1
    print('✗', *a)

with sync_playwright() as p:
    # en ligne : PW_PROXY=http://127.0.0.1:<port du proxy> (voir ~/.ccr/README.md)
    b = p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required'], **({'proxy': {'server': os.environ['PW_PROXY']}} if os.environ.get('PW_PROXY') else {}))
    for w, hgt in [(1152, 900), (390, 844)]:
        ctx = b.new_context(viewport={'width': w, 'height': hgt}, service_workers='block')
        pg = ctx.new_page()
        errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
        for path in PAGES:
            errs.clear()
            pg.goto(BASE + path)
            pg.wait_for_timeout(900 if 'impro/mg' in path else 500)
            h1 = pg.locator('h1').first.inner_text() if pg.locator('h1').count() else ''
            over = pg.evaluate('document.documentElement.scrollWidth > window.innerWidth + 2')
            if errs: fail(w, path, 'erreurs :', errs[:3])
            if over: fail(w, path, 'déborde en largeur')
            if 'Erreur' == h1: fail(w, path, 'page d’erreur')
            if path.startswith('#/impro/mg'):
                n = pg.locator('.palier').count()
                svg = pg.locator('.w-score svg').count()
                card = pg.locator('.stage-lh').count()
                hands = pg.locator('.w-score .seg button', has_text='MG').count()
                if not (n >= 3 and svg >= 1 and card == 1 and hands >= 1): fail(w, path, f'exercices {n}, partition {svg}, carte {card}, bouton MG {hands}')
            print(f'{w} {path:24} {h1[:40]}')
        # redirection d'une ancienne leçon du niveau 1
        pg.goto(BASE + '#/impro/n1-im-lancer'); pg.wait_for_timeout(600)
        if not pg.url.endswith('#/impro'): fail(w, 'n1-im-lancer : pas redirigée', pg.url)
        # la page Impro : dix étapes, neuf leçons « Plus tard »
        pg.goto(BASE + '#/impro'); pg.wait_for_timeout(600)
        st = pg.locator('.lesson-list:not(.later) li').count(); later = pg.locator('.lesson-list.later li').count()
        if (st, later) != (10, 9): fail(w, f'#/impro : {st} étapes, {later} leçons plus tard')
        ctx.close()
    b.close()
print('Tout est bon.' if not bad else f'{bad} problème(s)')
