"""V12 : passage de la version en ligne (11.5) à la 12.0 avec le service worker : bandeau « Recharger », données
gardées, copie d'avant mise à jour, puis hors connexion. V12.2 : le parcours d'improvisation (mg1 à mg10) repart de zéro.
Usage : PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers python3 outils/tests/t_upgrade.py <dossier servi> <ancien> <nouveau> [url]
(le dossier servi reçoit d'abord l'ancienne version, puis la nouvelle)"""
import sys, subprocess, json, time, os
from playwright.sync_api import sync_playwright

SITE, OLD, NEW = sys.argv[1:4]
BASE = sys.argv[4] if len(sys.argv) > 4 else 'http://127.0.0.1:8766/'
bad = 0
def fail(*a):
    global bad
    bad += 1
    print('✗', *a)
def put(src):
    # le dossier servi devient une copie de src (sans .git ni outils/)
    import os, shutil
    for f in os.listdir(SITE):
        q = os.path.join(SITE, f)
        shutil.rmtree(q) if os.path.isdir(q) else os.remove(q)
    for f in os.listdir(src):
        if f in ('.git', 'outils'): continue
        q = os.path.join(src, f)
        shutil.copytree(q, os.path.join(SITE, f)) if os.path.isdir(q) else shutil.copy2(q, os.path.join(SITE, f))

put(OLD)
with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context(viewport={'width': 1000, 'height': 900})
    pg = ctx.new_page()
    errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(BASE + '#/'); pg.wait_for_timeout(1500)
    pg.wait_for_function("navigator.serviceWorker.ready.then(() => true)")
    pg.reload(); pg.wait_for_timeout(1500)
    v0 = pg.evaluate("import('./version.js').then(m => m.APP_VERSION)")
    ctl = pg.evaluate("!!navigator.serviceWorker.controller")
    print('avant :', v0, '· service worker :', ctl)
    # de la progression dans l'ancienne version : une leçon du niveau 2 (gardée), une du niveau 1 (remplacée), les 15 minutes
    pg.evaluate("""import('./store.js').then(m => {
      m.store.set('improv.p', { 'n2-im-cadences:soprano-do': { n: 2, okDays: ['Mon Nov 30 2026', 'Tue Dec 01 2026'], keys: [], last: { at: 1, ok: true, sc: 1 } },
                                'n1-im-lancer:motif': { n: 1, okDays: ['Tue Dec 01 2026'], keys: [], last: { at: 1, ok: true, sc: 1 } },
                                'mg1:mg': { n: 1, okDays: ['Sat Dec 05 2026'], keys: [], last: { at: 1, ok: true, sc: 1 } } });
      m.store.setDone('n2-im-octave', true);
      m.store.setDone('mg1', true); m.store.setDone('mg2', true);
      m.store.set('quinze.cycle', { n: 2, days: ['2026-12-01'], started: 1 });
    })""")
    pg.wait_for_timeout(300)
    # la nouvelle version en ligne
    put(NEW)
    pg.evaluate("navigator.serviceWorker.getRegistration().then(r => r.update())")
    pg.wait_for_selector('.update-banner', timeout=60000)
    print('bandeau :', pg.locator('.update-banner').inner_text().replace('\n', ' '))
    pg.locator('.update-banner button', has_text='Recharger').click()
    pg.wait_for_timeout(4500)
    v1 = pg.evaluate("import('./version.js').then(m => m.APP_VERSION)")
    print('après :', v1)
    import re as _re
    want = _re.search(r"APP_VERSION = '([^']+)'", open(os.path.join(NEW, 'version.js'), encoding='utf-8').read()).group(1)
    if v1 != want: fail('version après mise à jour', v1, 'au lieu de', want)
    data = pg.evaluate("import('./store.js').then(m => ({ p: m.store.get('improv.p'), octave: m.store.isDone('n2-im-octave'), cycle: m.store.get('quinze.cycle'), mg1: m.store.isDone('mg1'), mg2: m.store.isDone('mg2') }))")
    if 'n2-im-cadences:soprano-do' not in (data['p'] or {}) or not data['octave'] or (data['cycle'] or {}).get('n') != 2: fail('données perdues', data)
    # V12.2 : le parcours refait repart de l'étape 1 (données version 3) ; depuis la 12.2, il est gardé
    old_v = _re.search(r"APP_VERSION = '([^']+)'", open(os.path.join(OLD, 'version.js'), encoding='utf-8').read()).group(1)
    reset_expected = tuple(int(x) for x in old_v.split('.')) < (12, 2)
    was_reset = 'mg1:mg' not in (data['p'] or {}) and not data['mg1'] and not data['mg2']
    if reset_expected != was_reset: fail('parcours d’improvisation', 'remis à zéro' if was_reset else 'gardé', 'en passant de', old_v, data)
    else: print('parcours d’improvisation', 'remis à zéro' if was_reset else 'gardé', '; le reste est gardé')
    snap = pg.evaluate("localStorage.getItem('parcours-piano-v1:avant-maj')")
    if not snap: fail('pas de copie d’avant mise à jour')
    else: print('copie d’avant mise à jour :', json.loads(snap).get('from'), '→', json.loads(snap).get('to'))
    pg.goto(BASE + '#/impro'); pg.wait_for_timeout(1200)
    later = pg.locator('.lesson-list.later li.done').count()
    print('Plus tard, leçons faites :', later)
    if later != 1: fail('la leçon « règle de l’octave » n’est plus cochée')
    # hors connexion : les pages du parcours s'ouvrent depuis le cache
    ctx.set_offline(True)
    for path in ['#/impro', '#/impro/mg1', '#/impro/mg10', '#/quinze']:
        pg.goto(BASE + path); pg.wait_for_timeout(1500)
        ok = pg.locator('h1').count() and pg.locator('h1').first.inner_text() != 'Erreur'
        svg = pg.locator('.w-score svg').count() if '/mg' in path else 1
        print('hors connexion', path, ':', pg.locator('h1').first.inner_text() if ok else '—', '· partition' if svg else '· pas de partition')
        if not ok or not svg: fail('hors connexion', path)
    if errs: fail('erreurs JS :', errs[:3])
    b.close()
print('Tout est bon.' if not bad else f'{bad} problème(s)')
