"""V13 : la progression commune, entre une tablette (version piano) et un iPhone (version téléphone), sur une API GitHub
simulée (un seul gist, partagé par les deux appareils) : relier avec une clé, fusion dans les deux sens, effacement
transmis, journaux réunis, réglages propres à chaque appareil, erreurs de clé.
Usage : PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers python3 outils/tests/t_sync.py [url]"""
import sys, json, re, time
from playwright.sync_api import sync_playwright

BASE = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:8765/'
FILE = 'parcours-piano-progression.json'
TOKEN = 'ghp_' + 'A1b2C3d4E5f6G7h8I9j0K1l2M3n4O5p6Q7r8'
bad = 0
def ok(*a): print('✓', *a)
def fail(*a):
    global bad
    bad += 1
    print('✗', *a)

GISTS = {}          # id -> { 'files': { name: { 'content': str } }, 'description', 'public' }
CALLS = []
CORS = {'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'Authorization, Content-Type, X-GitHub-Api-Version', 'Access-Control-Allow-Methods': 'GET, POST, PATCH, OPTIONS'}

def api(route):
    req = route.request
    url, method = req.url, req.method
    path = re.sub(r'^https://api\.github\.com', '', url).split('?')[0]
    CALLS.append((method, path))
    if method == 'OPTIONS':
        return route.fulfill(status=204, headers=CORS)
    auth = req.headers.get('authorization', '')
    if auth != 'Bearer ' + TOKEN:
        return route.fulfill(status=401, headers=CORS, content_type='application/json', body='{"message":"Bad credentials"}')
    def js(obj, status=200):
        return route.fulfill(status=status, headers={**CORS, 'x-oauth-scopes': 'gist'}, content_type='application/json', body=json.dumps(obj))
    if path == '/user':
        return js({'login': 'louis-test'})
    if path == '/gists' and method == 'GET':
        return js([{'id': gid, 'files': {n: {'filename': n} for n in g['files']}} for gid, g in GISTS.items()])
    if path == '/gists' and method == 'POST':
        body = json.loads(req.post_data)
        gid = 'g%d' % (len(GISTS) + 1)
        GISTS[gid] = {'files': {n: {'content': f['content']} for n, f in body['files'].items()}, 'public': body.get('public')}
        return js({'id': gid, 'files': GISTS[gid]['files']}, 201)
    m = re.match(r'^/gists/(\w+)$', path)
    if m:
        gid = m.group(1)
        if gid not in GISTS:
            return js({'message': 'Not Found'}, 404)
        if method == 'GET':
            return js({'id': gid, 'files': {n: {'filename': n, 'content': f['content'], 'truncated': False} for n, f in GISTS[gid]['files'].items()}})
        if method == 'PATCH':
            body = json.loads(req.post_data)
            for n, f in body['files'].items(): GISTS[gid]['files'][n] = {'content': f['content']}
            return js({'id': gid})
    return js({'message': 'unexpected ' + path}, 500)

def gist_data():
    g = next(iter(GISTS.values()), None)
    return json.loads(g['files'][FILE]['content']) if g else None

UA_IOS = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1'
EV = lambda pg, js: pg.evaluate(js)
STORE = "(f) => import('./store.js').then(m => f(m.store))"

def connect(pg, token=TOKEN, expect_ok=True, label=''):
    pg.goto(BASE + '#/reglages'); pg.wait_for_timeout(900)
    pg.locator('#partage input').fill(token)
    pg.locator('#partage button', has_text='Relier cet appareil').click()
    if expect_ok:
        pg.wait_for_function("document.querySelector('#partage') && /Reliée au compte/.test(document.querySelector('#partage').innerText)", timeout=10000)
        ok(label, 'relié :', [l for l in pg.locator('#partage').inner_text().split('\n') if 'Reliée' in l][0][:70])
    else:
        pg.wait_for_timeout(1200)
        return pg.locator('#partage').inner_text()

def sync_now(pg):
    pg.goto(BASE + '#/reglages'); pg.wait_for_timeout(700)
    pg.locator('#partage button', has_text='Synchroniser maintenant').click()
    pg.wait_for_function("!/Synchronisation…/.test(document.querySelector('#partage').innerText)", timeout=10000)
    pg.wait_for_timeout(300)

with sync_playwright() as p:
    b = p.chromium.launch()
    tab = b.new_context(viewport={'width': 1100, 'height': 900}, service_workers='block')
    tel = b.new_context(viewport={'width': 390, 'height': 760}, user_agent=UA_IOS, has_touch=True, is_mobile=True, service_workers='block')
    tel.add_init_script("delete Navigator.prototype.requestMIDIAccess;")
    for c in (tab, tel): c.route('https://api.github.com/**', api)
    A, B = tab.new_page(), tel.new_page()
    errs = []
    for pg in (A, B): pg.on('pageerror', lambda e: errs.append(str(e)))
    A.goto(BASE + '#/'); B.goto(BASE + '#/'); A.wait_for_timeout(1200); B.wait_for_timeout(1200)

    # 1. la tablette : une progression d'avant, puis relier
    A.evaluate("""() => import('./store.js').then(m => {
      m.store.setDone('n1-th-armures', true);
      m.store.set('improv.p', { 'mg1:mg': { n: 2, okDays: ['Thu Dec 10 2026'], keys: [], last: { at: 1, ok: true, sc: 1 } } });
      m.store.push('stats.sight', { id: 'corpus:1rh', at: 1000, accuracy: 0.8 });
      m.store.set('settings.volume', 0.3);
    })""")
    A.wait_for_timeout(400)
    connect(A, label='tablette')
    d = gist_data()
    if not d or 'n1-th-armures' not in d['data'].get('done', {}) or 'settings' in d['data']: fail('gist créé par la tablette', d and list(d['data']))
    else: ok('gist créé (secret : %s), sans les réglages ; appareil : %s' % (not next(iter(GISTS.values()))['public'], d.get('device')))

    # 2. le téléphone : sa propre progression, puis relier : il reçoit celle de la tablette, et la sienne part
    B.evaluate("""() => import('./store.js').then(m => {
      m.store.setDone('n1-th-intervalles', true);
      m.store.set('rhythm', { level: 3, validated: { 1: '2026-12-11', 2: '2026-12-11' } });
      m.store.push('stats.sight', { id: 'corpus:1lh', at: 2000, accuracy: 0.9 });
    })""")
    B.wait_for_timeout(400)
    connect(B, label='téléphone')
    st = B.evaluate("() => import('./store.js').then(m => ({ done: Object.keys(m.store.get('done')), p: Object.keys(m.store.get('improv.p') || {}), sight: (m.store.get('stats.sight') || []).map(x => x.id), vol: m.store.get('settings.volume') }))")
    (ok if {'n1-th-armures', 'n1-th-intervalles'} <= set(st['done']) and 'mg1:mg' in st['p'] and {'corpus:1rh', 'corpus:1lh'} <= set(st['sight']) and st['vol'] != 0.3 else fail)('téléphone après la fusion :', st)
    d = gist_data()
    (ok if 'n1-th-intervalles' in d['data']['done'] and d['data'].get('rhythm', {}).get('level') == 3 and d.get('device') == 'téléphone' else fail)('gist : la progression du téléphone est partie', d.get('device'), list(d['data']['done']))

    # 3. la tablette se synchronise : elle reçoit le rythme et la fiche du téléphone ; ses réglages restent les siens
    sync_now(A)
    st = A.evaluate("() => import('./store.js').then(m => ({ done: Object.keys(m.store.get('done')), rl: (m.store.get('rhythm') || {}).level, vol: m.store.get('settings.volume') }))")
    (ok if 'n1-th-intervalles' in st['done'] and st['rl'] == 3 and st['vol'] == 0.3 else fail)('tablette après la synchro :', st)

    # 4. un effacement passe d'un appareil à l'autre ; des journaux écrits des deux côtés sont réunis
    B.evaluate("() => import('./store.js').then(m => { m.store.setDone('n1-th-armures', false); m.store.push('stats.sight', { id: 'corpus:1lh', at: 3000, accuracy: 0.7 }); })")
    A.evaluate("() => import('./store.js').then(m => m.store.push('stats.sight', { id: 'corpus:1rh', at: 3500, accuracy: 0.75 }))")
    B.wait_for_timeout(300)
    sync_now(B); sync_now(A); sync_now(B)
    sa = A.evaluate("() => import('./store.js').then(m => ({ done: Object.keys(m.store.get('done')), at: (m.store.get('stats.sight') || []).map(x => x.at) }))")
    sb = B.evaluate("() => import('./store.js').then(m => ({ done: Object.keys(m.store.get('done')), at: (m.store.get('stats.sight') || []).map(x => x.at) }))")
    (ok if 'n1-th-armures' not in sa['done'] and 'n1-th-intervalles' in sa['done'] else fail)('effacement transmis à la tablette :', sa['done'])
    (ok if sa['at'] == [1000, 2000, 3000, 3500] and sb['at'] == sa['at'] else fail)('journaux réunis des deux côtés :', sa['at'], sb['at'])

    # 5. la même donnée changée des deux côtés : la plus récente l'emporte
    A.evaluate("() => import('./store.js').then(m => m.store.set('sight.level', '1rh'))")
    A.wait_for_timeout(50)
    B.evaluate("() => import('./store.js').then(m => m.store.set('sight.level', '1lh'))")
    sync_now(A); sync_now(B); sync_now(A)
    la = A.evaluate("() => import('./store.js').then(m => m.store.get('sight.level'))"); lb = B.evaluate("() => import('./store.js').then(m => m.store.get('sight.level'))")
    (ok if la == lb == '1lh' else fail)('conflit : la plus récente (téléphone) l’emporte :', la, lb)

    # 6. synchro seule après un exercice (sans bouton) : moins d'une demi-minute
    n0 = len([c for c in CALLS if c[0] == 'PATCH'])
    B.goto(BASE + '#/'); B.wait_for_timeout(500)
    B.evaluate("() => import('./store.js').then(m => m.store.setDone('n1-th-cadences', true))")
    B.wait_for_function("() => true"); t0 = time.time()
    while time.time() - t0 < 30 and len([c for c in CALLS if c[0] == 'PATCH']) == n0: B.wait_for_timeout(500)
    (ok if len([c for c in CALLS if c[0] == 'PATCH']) > n0 and 'n1-th-cadences' in gist_data()['data']['done'] else fail)('synchro automatique après un changement : %.0f s' % (time.time() - t0))
    line = B.locator('.sync-card').inner_text().replace('\n', ' ')
    (ok if 'à jour' in line else fail)('accueil du téléphone :', line)

    # 7. clés refusées : mauvais format, puis clé inconnue de GitHub
    C = b.new_context(viewport={'width': 1000, 'height': 800}, service_workers='block'); C.route('https://api.github.com/**', api)
    pc = C.new_page(); pc.goto(BASE + '#/'); pc.wait_for_timeout(800)
    t1 = connect(pc, 'abc', expect_ok=False)
    (ok if 'pas une clé GitHub' in t1 else fail)('format refusé :', [l for l in t1.split('\n') if 'pas une clé' in l][:1])
    t2 = connect(pc, 'ghp_' + 'Z' * 36, expect_ok=False)
    (ok if 'refuse la clé' in t2 else fail)('clé inconnue :', [l for l in t2.split('\n') if 'refuse' in l][:1])
    if errs: fail('erreurs JS :', errs[:3])
    b.close()
print('Tout est bon.' if not bad else f'{bad} problème(s)')
