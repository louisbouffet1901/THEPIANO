"""V13 : la version téléphone (iPhone émulé : sans l'API MIDI, écran de 390 px, puis à l'horizontale) : accueil et
navigation limités à la lecture, au rythme et à la théorie ; pages du piano renvoyées à l'accueil ; clavier à l'écran à
la taille du téléphone (plage qui suit la chaîne, deux claviers pour deux portées, plus grand à l'horizontale) ; une
chaîne jouée juste au clavier de l'écran ; réflexes de théorie ; rythme tapé sur l'écran ; réglages sans le MIDI.
Usage : PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers python3 outils/tests/t_phone.py [url]"""
import sys
from playwright.sync_api import sync_playwright

BASE = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:8765/'
UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1'
bad = 0
def ok(*a): print('✓', *a)
def fail(*a):
    global bad
    bad += 1
    print('✗', *a)
def check(cond, *a): (ok if cond else fail)(*a)

with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context(viewport={'width': 390, 'height': 760}, user_agent=UA, has_touch=True, is_mobile=True, device_scale_factor=2, service_workers='block')
    ctx.add_init_script("delete Navigator.prototype.requestMIDIAccess;")
    pg = ctx.new_page()
    errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(BASE + '#/'); pg.wait_for_timeout(1500)
    tabs = pg.locator('#tabbar .tab').all_inner_texts()
    check(tabs == ['Accueil', 'Lecture', 'Rythme', 'Théorie'], 'barre du bas :', tabs)
    check(not pg.locator('#midiPill').is_visible() and not pg.locator('#metroPill').is_visible(), 'pas de pastille piano ni métronome')
    tiles = [t.split('\n')[0] for t in pg.locator('.home-tiles .dom-tile').all_inner_texts()]
    check(tiles == ['Lecture à vue', 'Rythme', 'Théorie'], 'accueil :', tiles)
    gone = []
    for hsh in ['#/impro', '#/impro/mg1', '#/pieces', '#/piece/op55-1', '#/quinze', '#/technique', '#/oreille', '#/outils/clavier', '#/outils/metronome']:
        pg.goto(BASE + hsh); pg.wait_for_timeout(400)
        if pg.evaluate('location.hash') not in ('#/', ''): gone.append(hsh)
    check(not gone, 'pages du piano renvoyées à l’accueil', gone)

    # lecture : onglets, chaîne au clavier de l'écran
    pg.goto(BASE + '#/lecture'); pg.wait_for_timeout(1200)
    lt = [t.split('\n')[0] for t in pg.locator('.v11-tabs .wu-step').all_inner_texts()]
    check(lt == ['Coup d’œil', 'Chaînes', 'Sauts', 'Lire en avance', 'Un extrait'], 'lecture, onglets :', lt)
    pg.locator('.v11-tabs .wu-step', has_text='Chaînes').click(); pg.wait_for_timeout(1200)
    pg.locator('.chaindrill button', has_text='Commencer').click()
    pg.wait_for_function("window.__tempoReader && window.__tempoReader.active && window.__tempoReader.zeroPerf > 0", timeout=15000)
    kw = pg.evaluate("(() => { const s = document.querySelector('.chaindrill .quiz-kbd svg'); const r = s.getBoundingClientRect(); return [r.width / s.querySelectorAll('.wk').length, r.height]; })()")
    notes = pg.evaluate("window.__chain.item.midis.flat()")
    rng = [int(x) for x in pg.evaluate("document.querySelector('.chaindrill .quiz-kbd').dataset.range").split('-')]
    check(kw[0] >= 36 and kw[1] >= 110 and rng[0] <= min(notes) and rng[1] >= max(notes), 'chaîne : touches de %d px, hauteur %d px, plage %s pour %s–%s' % (kw[0], kw[1], rng, min(notes), max(notes)))
    # jouer la chaîne en touchant les touches, au temps (q0 + i × spq)
    tr = pg.evaluate("({ z: window.__tempoReader.zeroPerf, spq: window.__tempoReader.spqMs, q0: window.__tempoReader.q0, exp: window.__tempoReader.expected.map(e => e.t) })")
    for i, m in enumerate(notes):
        at = tr['z'] + (tr['exp'][i] - tr['q0']) * tr['spq']
        wait = at - pg.evaluate('performance.now()') - 30
        if wait > 0: pg.wait_for_timeout(wait)
        box = pg.locator(f'.chaindrill .quiz-kbd [data-m="{m}"]').bounding_box()
        pg.touchscreen.tap(box['x'] + box['width'] / 2, box['y'] + box['height'] * 0.85)
    pg.wait_for_timeout(2200)
    cnt = pg.locator('.chaindrill .ns-count').inner_text()
    check('1 réussie' in cnt or '1 sur' in cnt and 'réussie' in cnt and not cnt.endswith('0 réussie'), 'chaîne jouée au clavier de l’écran :', cnt.replace('\n', ' '))
    pg.locator('.chaindrill button', has_text='Arrêter').click(); pg.wait_for_timeout(300)

    # coup d'œil à deux mains : deux claviers
    pg.locator('.v11-tabs .wu-step', has_text='Coup d’œil').click(); pg.wait_for_timeout(1000)
    pg.locator('.gl-pick button', has_text='deux mains').click(); pg.wait_for_timeout(500)
    rep = pg.locator('.glance .gl-mode .seg button.on, .glance .seg button.on').all_inner_texts()
    pg.locator('.glance button', has_text='Commencer').click(); pg.wait_for_timeout(1200)
    check(pg.locator('.glance .quiz-kbd svg').count() == 2, 'deux mains : deux claviers', pg.evaluate("document.querySelector('.glance .quiz-kbd').dataset.range"))
    pg.locator('.glance button', has_text='Arrêter').click(); pg.wait_for_timeout(300)
    check(any('Clavier' in r for r in rep), 'réponse au clavier de l’écran d’office', rep)

    # extrait : niveaux à une main, clavier affiché d'office sur les notes de l'extrait
    pg.locator('.v11-tabs .wu-step', has_text='Un extrait').click(); pg.wait_for_timeout(2500)
    lv = pg.locator('.sight select.sight-level').first.locator('option').all_inner_texts()
    check(len(lv) == 2 and pg.locator('.sight .vkbd .quiz-kbd').count() == 1, 'extrait : niveaux', lv, '· clavier', pg.evaluate("document.querySelector('.sight .vkbd .quiz-kbd')?.dataset.range"))

    # théorie : les réflexes
    pg.goto(BASE + '#/theorie'); pg.wait_for_timeout(1500)
    check(pg.locator('.theo-drills .gl-pick button').count() == 2 and pg.locator('.theo-drills .lr-lab', has_text='Tonalité').count() == 1, 'théorie : réflexes et accords, tonalité')
    pg.locator('.theo-drills button', has_text='Commencer').click(); pg.wait_for_timeout(1500)
    check(pg.locator('.reflexes .ns-stage').is_visible(), 'réflexes lancés :', (pg.locator('.reflexes .rf-prompt').inner_text() or pg.locator('.reflexes .ns-staff').inner_text())[:60] or '(armure à reconnaître)')
    pg.locator('.reflexes button', has_text='Arrêter').click(); pg.wait_for_timeout(300)

    # rythme : la page, une zone à taper
    pg.goto(BASE + '#/rythme'); pg.wait_for_timeout(2500)
    pads = pg.locator('.tap-pad:visible').all_inner_texts()
    calib = pg.locator('.calib .btn').evaluate_all("els => els.map(e => e.textContent)")
    check(pads == ['Tape ici'] and calib == ['Calibrer l’écran'], 'rythme : zone', pads, '· calibration', calib)

    # réglages : pas de MIDI ; version de l'appli
    pg.goto(BASE + '#/reglages'); pg.wait_for_timeout(1000)
    cards = pg.locator('.card h3').all_inner_texts()
    check('Piano (MIDI)' not in cards and cards[:2] == ['Progression commune', 'Cet appareil'], 'réglages :', cards)

    # à l'horizontale : touches plus grandes, pas de barre du bas
    pg.set_viewport_size({'width': 844, 'height': 390}); pg.goto(BASE + '#/lecture'); pg.wait_for_timeout(1200)
    pg.locator('.v11-tabs .wu-step', has_text='Chaînes').click(); pg.wait_for_timeout(1000)
    pg.locator('.chaindrill button', has_text='Commencer').click(); pg.wait_for_timeout(1500)
    kw2 = pg.evaluate("(() => { const s = document.querySelector('.chaindrill .quiz-kbd svg'); const r = s.getBoundingClientRect(); return [r.width / s.querySelectorAll('.wk').length, r.height, s.querySelectorAll('.wk').length]; })()")
    check(kw2[0] >= 40 and kw2[2] >= 14 and not pg.locator('#tabbar').is_visible(), 'à l’horizontale : %d touches de %d px, hauteur %d px, barre du bas cachée' % (kw2[2], kw2[0], kw2[1]))
    if errs: fail('erreurs JS :', errs[:3])
    b.close()
print('Tout est bon.' if not bad else f'{bad} problème(s)')
