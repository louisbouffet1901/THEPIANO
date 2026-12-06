"""V12 : prises simulées au MIDI (octets bruts) sur le parcours d'improvisation, puis le bloc C des 15 minutes.
V12.2 : le Canon de Pachelbel (étapes 1 à 4) ; l'appli complète la main gauche (accords sous la basse, basse sous les accords).
Usage : PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers python3 outils/tests/t_impro.py [url de base]"""
import sys, os
from playwright.sync_api import sync_playwright

BASE = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:8765/'
bad = 0
def fail(*a):
    global bad
    bad += 1
    print('✗', *a)

INJECT = """(args) => {
  const fr = document.querySelector('.palier.open .improv');
  const I = fr.__improv; const tl = I.timeline, plan = I.plan; const perf0 = I.perf0, beatMs = I.beatMs;
  const ev = [];
  const add = (m, b, d) => { ev.push([perf0 + b * beatMs, 0x90, m, 80]); ev.push([perf0 + (b + d) * beatMs - 5, 0x80, m, 0]); };
  const f = args.formula;
  tl.forEach((ch, i) => {
    const B = plan[i].bass, C = plan[i].chord, at0 = ch.at;
    if (f === 'basse') add(B, at0, ch.beats * 0.95);
    else if (f === 'plaque') C.forEach(m => add(m, at0, ch.beats * 0.95));
    else if (f === 'basse-puis') { add(B, at0, 1.9); C.forEach(m => add(m, at0 + 2, 1.9)); }
    else if (f === 'valse') { add(B, at0, 0.9); for (let b = 1; b < ch.beats; b++) C.forEach(m => add(m, at0 + b, 0.7)); }
    else if (f === 'arpege') { const seq = [B, ...C.slice(0, 3)]; for (let k = 0; k < ch.beats * 2; k++) add(seq[k % 4], at0 + k / 2, 0.45); }
    else for (let b = 0; b < ch.beats; b++) { if (b % 2 === 0) add(B, at0 + b, 0.9); else C.forEach(m => add(m, at0 + b, 0.8)); }
  });
  // la main droite : des notes de l'accord, dans le rythme demandé (rhythm : nombre d'attaques par temps ; 0 = une par mesure)
  if (args.rhythm != null) {
    const CH = { M: [0, 4, 7], m: [0, 3, 7] };
    let prev = 72;
    tl.forEach(ch => {
      const pcs = CH[ch.q].map(x => (ch.root + x) % 12);
      const near = () => { let best = null; for (let m = 62; m <= 79; m++) if (pcs.includes(m % 12) && m !== prev && (best == null || Math.abs(m - prev) < Math.abs(best - prev))) best = m; prev = best; return best; };
      const per = args.rhythm, n = per ? ch.beats * per : 1, d = per ? 1 / per : ch.beats;
      for (let k = 0; k < n; k++) {
        const b = ch.at + k * d, m = near();
        add(m, b, d * 0.9);
        // main gauche entraînée : une attaque de plus avec la droite, hors de sa formule
        if (args.captured && Math.abs(k * d - Math.round(k * d)) > 0.01) add(plan[0].chord[0], b + 0.01, 0.3);
      }
    });
  }
  for (const [m, b, d] of args.rh || []) add(m, b, d);
  ev.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  for (const [t, c, m, v] of ev) window.__midi.raw([c, m, v], t);
  return ev.length;
}"""

def take(pg, step_title, formula, rhythm=None, captured=False, rh=None, bpm=160, expect=True, label=''):
    item = pg.locator('.palier', has=pg.locator('.es-title', has_text=step_title)).first
    if 'open' not in (item.get_attribute('class') or ''):
        item.locator('.es-head').click(); pg.wait_for_timeout(400)
    fr = '.palier.open .improv'
    pg.wait_for_selector(fr)
    pg.evaluate("""([sel, bpm]) => { const r = document.querySelector(sel + ' input[type=range]'); r.value = String(bpm); r.dispatchEvent(new Event('input')); }""", [fr, bpm])
    pg.locator('.palier.open .play-btn').click()
    pg.wait_for_function("() => { const I = document.querySelector('.palier.open .improv').__improv; return I.playing && I.perf0 > 0; }")
    pg.evaluate(INJECT, {'formula': formula, 'rhythm': rhythm, 'captured': captured, 'rh': rh or []})
    pg.wait_for_selector('.palier.open .improv-res .ir-head', timeout=60000)
    head = pg.locator('.palier.open .improv-res .ir-head').inner_text()
    lines = pg.locator('.palier.open .improv-res li').all_inner_texts()
    ok = head.startswith('✓')
    print(f"{'✓' if ok == expect else '✗'} {label or step_title} ({formula}, {bpm}) : {head} | {' / '.join(l for l in lines if l.startswith('→'))[:160]}")
    if ok != expect: fail(label or step_title, lines)
    return lines

MODEL1 = '72 76 79:2 | 79 74 71:2 | 69 72 76:2 | 76 71 67:2 | 65 69 72:2 | 72 67 64:2 | 65 69 72 77 | 79:2 74 71'
MODEL4 = '77:2 76:2 | 76:2 74:2 | 74:2 72:2 | 72:2 71:2 | 74:2 72:2 | 69:2 67:2 | 79:2 77:2 | 76:2 74:2'

def mel(s):
    out, t = [], 0
    for bar in s.split('|'):
        for tok in bar.split():
            m, _, d = tok.partition(':'); d = float(d) if d else 1.0
            out.append([int(m), t, d * 0.95]); t += d
    return out

with sync_playwright() as p:
    # en ligne : PW_PROXY=http://127.0.0.1:<port du proxy> (voir ~/.ccr/README.md)
    b = p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required'], **({'proxy': {'server': os.environ['PW_PROXY']}} if os.environ.get('PW_PROXY') else {}))
    ctx = b.new_context(viewport={'width': 1100, 'height': 900}, service_workers='block')
    pg = ctx.new_page()
    errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(BASE + '#/'); pg.wait_for_timeout(500)
    pg.evaluate("window.__midi.status('ready')")
    # Étape 4 : main gauche seule, puis croches (juste, puis entraînée), puis le soupir sur le modèle
    pg.goto(BASE + '#/impro/mg4'); pg.wait_for_timeout(1200)
    take(pg, 'Ta main gauche seule', 'basse-accord', label='mg4 main gauche seule')
    st = pg.locator('.palier', has=pg.locator('.es-title', has_text='Ta main gauche seule')).first.locator('.es-stat').inner_text()
    if 'refaire' not in st: fail('statut après une réussite :', st)
    if not pg.locator('.palier.open .es-next button').count(): fail('pas de bouton « Exercice suivant »')
    take(pg, 'Des croches', 'basse-accord', rhythm=2, label='mg4 croches, main gauche juste')
    lines = take(pg, 'Des croches', 'basse-accord', rhythm=2, captured=True, expect=False, label='mg4 croches, main gauche entraînée')
    if not any('suivi la droite' in l for l in lines): fail('message « suivi la droite » absent', lines)
    take(pg, 'Le soupir', 'basse-accord', rh=mel(MODEL4), label='mg4 soupir (modèle)')
    # l'exemple à écouter
    item = pg.locator('.palier', has=pg.locator('.es-title', has_text='Une note par temps')).first
    item.locator('.es-head').click(); pg.wait_for_timeout(400)
    exb = pg.locator('.palier.open button', has_text='Écouter un exemple')
    if not exb.count(): fail('pas de bouton « Écouter un exemple »')
    else:
        exb.click(); pg.wait_for_timeout(800)
        stt = pg.locator('.palier.open .score-status').inner_text()
        if 'exemple' not in stt: fail('exemple : statut', stt)
        pg.wait_for_timeout(5000)
    # Étape 1 : la basse du Canon (l'appli joue les accords dessous), deux blanches, puis la marche (le modèle, et une fausse)
    pg.goto(BASE + '#/impro/mg1'); pg.wait_for_timeout(1200)
    take(pg, 'Ta main gauche seule', 'basse', label='mg1 basse seule')
    notes = pg.evaluate("document.querySelector('.palier.open .improv').__improv.appNotes")
    st_txt = pg.locator('.palier.open .score-status').inner_text()
    print('mg1, l’appli a joué :', len(notes), 'notes ; accords (47 à 59) :', len([m for m in notes if 47 <= m <= 59]), '|', st_txt[:120])
    if len([m for m in notes if 47 <= m <= 59]) < 12: fail('mg1 : l’appli ne joue pas les accords sous la basse', notes[:20])
    take(pg, 'Deux blanches', 'basse', rh=mel('76:2 72:2 | 74:2 71:2 | 72:2 69:2 | 71:2 67:2 | 69:2 65:2 | 67:2 64:2 | 69:2 65:2 | 71:2 74:2'), label='mg1 deux blanches')
    take(pg, 'La marche', 'basse', rh=mel(MODEL1), label='mg1 marche (modèle)')
    take(pg, 'La marche', 'basse', rh=mel('72 76 79:2 | 79 74 71:2 | 72 76 79:2 | 79 74 71:2 | 72 76 79:2 | 79 74 71:2 | 65 69 72 77 | 79:2 74 71'), expect=False, label='mg1 marche (motif rejoué au même endroit)')
    # Étape 2 : les accords ; l'appli joue la basse dessous
    pg.goto(BASE + '#/impro/mg2'); pg.wait_for_timeout(1200)
    take(pg, 'Ta main gauche seule', 'plaque', label='mg2 accords plaqués')
    notes = pg.evaluate("document.querySelector('.palier.open .improv').__improv.appNotes")
    print('mg2, basses jouées par l’appli :', [m for m in notes if m < 47][:8])
    if len([m for m in notes if m < 47]) < 6: fail('mg2 : l’appli ne joue pas la basse sous les accords', notes[:20])
    # Étape 3 : basse puis accord ; étape 7 : valse ; étape 9 : arpège (main gauche seule)
    pg.goto(BASE + '#/impro/mg3'); pg.wait_for_timeout(1200)
    take(pg, 'Ta main gauche seule', 'basse-puis', label='mg3 basse puis accord')
    take(pg, 'Une ronde à droite', 'basse-puis', rhythm=0, label='mg3 ronde')
    pg.goto(BASE + '#/impro/mg7'); pg.wait_for_timeout(1200)
    take(pg, 'Ta main gauche seule', 'valse', bpm=200, label='mg7 valse')
    pg.goto(BASE + '#/impro/mg9'); pg.wait_for_timeout(1200)
    take(pg, 'Ta main gauche seule', 'arpege', bpm=120, label='mg9 arpège')
    take(pg, 'Ta main gauche seule', 'basse-accord', bpm=120, expect=False, label='mg9 arpège joué en basse et accord')
    # la page Impro et l'accueil reflètent la progression
    pg.goto(BASE + '#/impro'); pg.wait_for_timeout(700)
    print('Où tu en es :', pg.locator('.impro-top').inner_text().replace('\n', ' | '))
    # le bloc C des 15 minutes : l'étape en cours (étape 1)
    pg.goto(BASE + '#/quinze'); pg.wait_for_timeout(1000)
    pg.locator('.wu-step', has_text='Improvisation').click(); pg.wait_for_timeout(1500)
    todo = pg.locator('.qz-todo').inner_text()
    n = pg.locator('.qz-host .palier').count()
    print('Bloc C :', todo, '|', n, 'exercices')
    if 'Étape 1 sur 10' not in todo or n != 4: fail('bloc C', todo, n)
    take(pg, 'La marche', 'basse', rh=mel(MODEL1), label='bloc C : mg1 marche')
    res = pg.evaluate("JSON.parse(localStorage.getItem(Object.keys(localStorage).find(k => /state|piano/.test(k)) || 'null'))")
    if errs: fail('erreurs JS :', errs[:3])
    ctx.close(); b.close()
print('Tout est bon.' if not bad else f'{bad} problème(s)')
