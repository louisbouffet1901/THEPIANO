"""V12.1 : lecture à vue — réglages (difficulté, temps d'affichage, clé, tempo) et erreur montrée, au MIDI simulé.
V12.2 : une seule tonalité par série (réglage « Tonalité », do d'office) ; « Un extrait » : sans altération d'office.
Usage : PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers python3 outils/tests/t_lecture.py [url de base]"""
import sys, os, time
from playwright.sync_api import sync_playwright

BASE = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:8765/'
bad = 0
def fail(*a):
    global bad
    bad += 1
    print('✗', *a)
def ok(*a): print('✓', *a)

PLAY = """([notes, gap]) => { let t = performance.now(); for (const m of notes) { window.__midi.raw([0x90, m, 80], t); window.__midi.raw([0x80, m, 0], t + 120); t += gap; } }"""

def tab(pg, label):
    pg.locator('.tabs button, [role=tab]', has_text=label).first.click(); pg.wait_for_timeout(900)
def pick(pg, row_label, value):
    row = pg.locator('.lr-row', has=pg.locator('.lr-lab', has_text=row_label)).first
    row.locator('button', has_text=value).first.click(); pg.wait_for_timeout(150)
def wait_phase(pg, obj, ph, timeout=15000):
    pg.wait_for_function(f"(p) => window.{obj} && p.includes(window.{obj}.phase)", arg=ph if isinstance(ph, list) else [ph], timeout=timeout)

with sync_playwright() as p:
    b = p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required'], **({'proxy': {'server': os.environ['PW_PROXY']}} if os.environ.get('PW_PROXY') else {}))
    ctx = b.new_context(viewport={'width': 1000, 'height': 1000}, service_workers='block')
    pg = ctx.new_page()
    errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(BASE + '#/lecture'); pg.wait_for_timeout(800)
    pg.evaluate("window.__midi.status('ready')")

    # ---------- Coup d'œil : accords, niveau 1, main gauche, affichage 1 s ----------
    tab(pg, 'Coup d’œil')
    pg.locator('.gl-pick button', has_text='Accords').click(); pg.wait_for_timeout(600)
    rows = pg.locator('.glance .lr-lab').all_inner_texts()
    if rows != ['Difficulté', 'Main', 'Affichage']: fail('réglages du coup d’œil', rows)
    pick(pg, 'Difficulté', '1'); pick(pg, 'Main', 'Gauche'); pick(pg, 'Affichage', '1 s')
    info = pg.locator('.glance .ns-info').inner_text()
    if 'état fondamental' not in info or '1 s' not in info: fail('texte des réglages', info)
    pg.locator('.glance button', has_text='Commencer').click()
    wait_phase(pg, '__glance', 'show'); t1 = time.time()
    wait_phase(pg, '__glance', 'masked'); dt = (time.time() - t1) * 1000
    conf = pg.evaluate('window.__glance.conf')
    (ok if 800 <= dt <= 1400 else fail)(f'affichage fixe : {dt:.0f} ms (1 s demandé)')
    (ok if conf.get('hand') == 'lh' and conf.get('inv') == '0' and not conf.get('sev') else fail)('configuration du niveau 1, main gauche', conf)
    mids = pg.evaluate('window.__glance.midis()')
    if not all(m < 62 for m in mids): fail('accord hors de la clé de fa', mids)
    # une erreur : chaque note un demi-ton trop haut
    pg.evaluate(PLAY, [[m + 1 for m in mids], 10])
    wait_phase(pg, '__glance', 'review', 4000)
    rev = pg.locator('.glance .lr-review')
    vis = rev.is_visible(); has_staff = rev.locator('.lr-played svg').count(); has_kbd = rev.locator('.lr-kbd svg').count()
    txt = pg.locator('.glance .ns-fb').inner_text()
    reds = pg.evaluate("[...document.querySelectorAll('.glance .lr-played .abcjs-notehead')].filter(p => (p.getAttribute('fill') || '').toLowerCase() === '#b0291f').length")
    (ok if vis and has_staff and has_kbd and 'Tu as joué' in txt and reds == len(mids) else fail)(f'erreur montrée : portée {has_staff}, clavier {has_kbd}, têtes rouges {reds}/{len(mids)} · « {txt[:70]}… »')
    w1 = pg.evaluate("document.querySelector('.glance .ns-time > i').style.width"); pg.wait_for_timeout(1500)
    w2 = pg.evaluate("document.querySelector('.glance .ns-time > i').style.width")
    (ok if w1 == w2 else fail)(f'minute en pause pendant l’erreur ({w1} → {w2})')
    pg.wait_for_timeout(2500)
    (ok if pg.evaluate('window.__glance.phase') == 'review' else fail)('pas de passage automatique à la suite')
    # un nouvel essai faux : la portée montre ce nouvel essai
    pg.evaluate(PLAY, [[m - 1 for m in mids], 10]); pg.wait_for_timeout(900)
    cap = pg.locator('.glance .lr-cap').inner_text()
    (ok if 'nouvel essai' in cap and pg.evaluate('window.__glance.phase') == 'review' else fail)('nouvel essai faux montré :', cap)
    # rejouer la forme juste : on continue
    pg.evaluate(PLAY, [mids, 10])
    wait_phase(pg, '__glance', ['ready', 'show', 'masked'], 4000)
    ok('forme rejouée juste : la minute reprend')
    pg.locator('.glance button', has_text='Arrêter').click(); pg.wait_for_timeout(500)
    # « Libre » : la forme reste affichée
    pick(pg, 'Affichage', 'Libre')
    pg.locator('.glance button', has_text='Commencer').click()
    wait_phase(pg, '__glance', 'show'); pg.wait_for_timeout(3000)
    (ok if pg.evaluate('window.__glance.phase') == 'show' else fail)('« Libre » : la forme reste affichée après 3 s')
    pg.evaluate(PLAY, [pg.evaluate('window.__glance.midis()'), 10]); pg.wait_for_timeout(1300)
    (ok if pg.evaluate('window.__glance.phase') in ('ready', 'show') else fail)('« Libre » : réponse juste, forme suivante')
    pg.locator('.glance button', has_text='Arrêter').click(); pg.wait_for_timeout(400)
    # les intervalles : quatre niveaux et la clé
    pg.locator('.gl-pick button', has_text='Intervalles').click(); pg.wait_for_timeout(500)
    rows = pg.locator('.glance .lr-lab').all_inner_texts(); n4 = pg.locator('.lr-row', has=pg.locator('.lr-lab', has_text='Difficulté')).first.locator('button').count()
    (ok if rows == ['Difficulté', 'Clé', 'Affichage'] and n4 == 4 else fail)('intervalles : réglages', rows, n4)
    pg.locator('.gl-pick button', has_text='deux mains').click(); pg.wait_for_timeout(500)
    rows = pg.locator('.glance .lr-lab').all_inner_texts(); n3 = pg.locator('.lr-row', has=pg.locator('.lr-lab', has_text='Difficulté')).first.locator('button').count()
    (ok if rows == ['Difficulté', 'Tonalité', 'Affichage'] and n3 == 3 else fail)('deux mains : réglages', rows, n3)
    # V12.2 : une seule tonalité pour la minute (ré choisi : toutes les formes en ré)
    pick(pg, 'Tonalité', 'Ré'); pick(pg, 'Affichage', 'Libre')
    info = pg.locator('.glance .ns-info').inner_text()
    pg.locator('.glance button', has_text='Commencer').click()
    keys = []
    for i in range(4):
        wait_phase(pg, '__glance', 'show')
        keys.append(pg.evaluate('window.__glance.cur.keyAbc'))
        pg.evaluate(PLAY, [pg.evaluate('window.__glance.midis()'), 10]); pg.wait_for_timeout(1300)
        if pg.evaluate('window.__glance.phase') == 'review': pg.locator('.glance button', has_text='Continuer').click(); pg.wait_for_timeout(300)
    (ok if set(keys) == {'D'} and 'ré majeur' in info else fail)('deux mains en ré : armures', keys, '·', info[-60:])
    pg.locator('.glance button', has_text='Arrêter').click(); pg.wait_for_timeout(400)
    pick(pg, 'Tonalité', 'Do')

    # ---------- Lire en avance : 4 notes, 3 s, clé de fa ----------
    tab(pg, 'Lire en avance')
    pick(pg, 'Longueur', '4'); pick(pg, 'Affichage', '3 s'); pick(pg, 'Clé', 'Fa')
    pg.locator('.photo button', has_text='Commencer').click()
    wait_phase(pg, '__photo', 'show'); t1 = time.time()
    wait_phase(pg, '__photo', 'play', 8000); dt = (time.time() - t1) * 1000
    mids = pg.evaluate('window.__photo.midis()')
    (ok if 2800 <= dt <= 3500 else fail)(f'lire en avance : affichage {dt:.0f} ms (3 s demandé)')
    (ok if len(mids) == 4 and max(mids) <= 60 else fail)('lire en avance : 4 notes en clé de fa', mids)
    # deux notes justes, puis une fausse
    pg.evaluate(PLAY, [mids[:2] + [mids[2] + 2], 150])
    wait_phase(pg, '__photo', 'review', 4000)
    txt = pg.locator('.photo .ns-fb').inner_text()
    reds_w = pg.evaluate("[...document.querySelectorAll('.photo .gl-staff .abcjs-notehead')].filter(p => (p.getAttribute('fill') || '').toLowerCase() === '#b0291f').length")
    greens_w = pg.evaluate("[...document.querySelectorAll('.photo .gl-staff .abcjs-notehead')].filter(p => (p.getAttribute('fill') || '').toLowerCase() === '#2e7a4c').length")
    staff = pg.locator('.photo .lr-played svg').count()
    (ok if '2 notes justes' in txt and reds_w == 1 and greens_w == 2 and staff else fail)(f'lire en avance, erreur montrée : écrit {greens_w} vertes / {reds_w} rouge, joué {staff} portée · « {txt[:60]}… »')
    pg.wait_for_timeout(3500)
    (ok if pg.evaluate('window.__photo.phase') == 'review' else fail)('lire en avance : pas de passage automatique')
    pg.evaluate(PLAY, [mids, 150])
    wait_phase(pg, '__photo', ['ready', 'show'], 4000)
    ok('lire en avance : mesure rejouée juste, la minute reprend')
    pg.locator('.photo button', has_text='Arrêter').click(); pg.wait_for_timeout(400)

    # ---------- Chaînes : tempo, erreur, Rejouer, Suivante ----------
    tab(pg, 'Chaînes')
    rows = pg.locator('.chaindrill .lr-lab').all_inner_texts()
    (ok if rows == ['Tonalité', 'Tempo'] else fail)('chaînes : réglages', rows)
    pick(pg, 'Tempo', '76')
    pick(pg, 'Tonalité', 'Sol')
    pg.locator('.chaindrill button', has_text='Commencer').click()
    pg.wait_for_function("window.__tempoReader && window.__tempoReader.active && window.__tempoReader.zeroPerf > 0", timeout=8000)
    def chain_play(wrong_at=None):
        pg.evaluate("""([w]) => { const R = window.__tempoReader; const ex = R.expected;
          ex.forEach((e, i) => { const t = R.zeroPerf + (e.t - R.q0) * R.spqMs; const m = i === w ? e.pitch + 1 : e.pitch; window.__midi.raw([0x90, m, 80], t); window.__midi.raw([0x80, m, 0], t + R.spqMs * 0.8); }); }""", [wrong_at])
    spq = pg.evaluate('window.__tempoReader.spqMs')
    (ok if abs(spq - 60000 / 76) < 2 else fail)(f'chaînes : tempo {60000 / spq:.0f} (76 demandé)')
    chain_play(wrong_at=2)
    pg.wait_for_selector('.chaindrill .lr-review:not([hidden])', timeout=20000)
    wtxt = pg.locator('.chaindrill .lr-wrong').inner_text() if pg.locator('.chaindrill .lr-wrong').count() else ''
    staff = pg.locator('.chaindrill .lr-played svg').count()
    (ok if '3e' in wtxt and staff else fail)(f'chaînes, erreur montrée : « {wtxt} », portée {staff}')
    idx0 = pg.evaluate('window.__chain.idx'); pg.wait_for_timeout(3500)
    (ok if pg.locator('.chaindrill .lr-review').is_visible() and pg.evaluate('window.__chain.idx') == idx0 else fail)('chaînes : pas de passage automatique')
    pg.locator('.chaindrill button', has_text='Rejouer').click()
    pg.wait_for_function("window.__tempoReader && window.__tempoReader.active && window.__tempoReader.zeroPerf > performance.now() - 20000", timeout=8000)
    pg.wait_for_timeout(200)
    chain_play()
    pg.wait_for_function("document.querySelector('.chaindrill .ns-fb').textContent.includes('cette fois')", timeout=20000)
    ok('chaînes : rejouée juste')
    pg.wait_for_function("document.querySelector('.chaindrill .lr-review').hidden && window.__tempoReader && window.__tempoReader.active", timeout=8000)
    ok('chaînes : la suivante démarre')
    k2 = pg.evaluate('window.__chain.item.key')
    (ok if k2 == 'G' and pg.evaluate('window.__chain.idx') >= 1 else fail)(f'chaînes : la série reste en sol (élément {pg.evaluate("window.__chain.idx") + 1} : {k2})')
    pg.locator('.chaindrill button', has_text='Arrêter').click(); pg.wait_for_timeout(400)

    # ---------- Un extrait : sans altération d'office ----------
    tab(pg, 'Un extrait')
    pg.wait_for_selector('.sight .sight-acc', timeout=8000); pg.wait_for_timeout(800)
    acc = pg.locator('.sight .sight-acc').input_value()
    abc = pg.evaluate("document.querySelector('.sight .sight-score svg') ? 1 : 0")
    hdr = pg.evaluate("""async () => { const m = await import('./tool-sight.js'); const lv = await m.loadLevel(document.querySelector('.sight .sight-level').value); return lv.length; }""")
    info = pg.locator('.sight .sight-info').inner_text()
    (ok if acc == 'none' and abc else fail)(f'extrait : « {acc} » d’office, {info[:60]} (niveau entier : {hdr})')
    pg.locator('.sight .sight-acc').select_option('all'); pg.wait_for_timeout(900)
    info2 = pg.locator('.sight .sight-info').inner_text()
    (ok if info2 != info else fail)(f'extrait, toutes les armures : {info2[:60]}')
    pg.locator('.sight .sight-acc').select_option('none'); pg.wait_for_timeout(500)
    if errs: fail('erreurs JS :', errs[:3])
    b.close()
print('Tout est bon.' if not bad else f'{bad} problème(s)')

# ---------- Sans piano : réponse par boutons, erreur montrée, « Continuer » ----------
with sync_playwright() as p:
    b = p.chromium.launch(**({'proxy': {'server': os.environ['PW_PROXY']}} if os.environ.get('PW_PROXY') else {}))
    pg = b.new_page(viewport={'width': 1000, 'height': 1000})
    pg.goto(BASE + '#/lecture'); pg.wait_for_timeout(800)
    pg.locator('[role=tab]', has_text='Coup d’œil').first.click(); pg.wait_for_timeout(800)
    pg.locator('.gl-pick button', has_text='Intervalles').click(); pg.wait_for_timeout(500)
    pg.locator('.glance .gl-mode button', has_text='Boutons').click(); pg.wait_for_timeout(200)
    pg.locator('.glance button', has_text='Commencer').click()
    pg.wait_for_function("window.__glance && ['show','masked'].includes(window.__glance.phase)", timeout=15000)
    size = pg.evaluate('window.__glance.cur.size')
    wrong = 3 if size != 3 else 4
    pg.locator('.glance .gl-btns button').nth(wrong - 2).click()
    pg.wait_for_function("window.__glance.phase === 'review'", timeout=4000)
    txt = pg.locator('.glance .ns-fb').inner_text()
    kb = pg.locator('.glance .lr-kbd svg').count(); staff = pg.locator('.glance .lr-played svg').count()
    (ok if 'Tu as répondu' in txt and kb == 1 and staff == 0 else fail)(f'boutons : erreur montrée (clavier {kb}, portée {staff}) · « {txt[:60]}… »')
    pg.locator('.glance button', has_text='Continuer').click()
    pg.wait_for_function("['ready','show','masked'].includes(window.__glance.phase)", timeout=4000)
    ok('boutons : « Continuer » passe à la forme suivante')
    b.close()
print('Tout est bon (boutons).' if not bad else f'{bad} problème(s)')
