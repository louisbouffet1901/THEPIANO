// Version à plat (générée automatiquement).
const VERSION = 'piano-38d070d67f46';
const BUILT = '2026-12-01';
const ASSETS = ["./","LICENSE-inter.txt","LICENSE-literata.txt","LICENSE-noto-music.txt","abcjs-LICENSE.md","abcjs-basic-min.js","abcjs-basic-min.js.LICENSE","activity.js","analysis-client.js","analysis-engine.js","analysis-panel.js","analysis-worker.js","app.css","app.js","audio.js","backup.js","charts.js","content-analyses.js","content-excerpts.js","content-index.js","content-lireformes.js","content-mastery-facts.js","content-melodies.js","content-meta.js","content-op55-full.js","content-piecemap.js","content-pieces.js","content-tips.js","countin.js","data-ref-clair-de-lune.js","data-ref-op15-1.js","data-sight-1.js","data-sight-2.js","data-sight-3.js","data-sight-4.js","data-sight-5.js","data-sight-feat.js","data-sight-sources.js","db.js","diagrams.js","earfind-engine.js","favicon.svg","icon-192.png","icon-512.png","icon.svg","icons.js","impro-check.js","index.html","inter-latin-wght-normal.woff2","latency.js","lazy.js","literata-latin-wght-italic.woff2","literata-latin-wght-normal.woff2","local-scores.js","manifest.webmanifest","maskable-512.png","metronome.js","midi.js","music-symbols.woff2","musicxml.js","n1-impro.js","n1-interpretation.js","n1-lecture.js","n1-technique.js","n1-theorie.js","n2-impro.js","n2-interpretation.js","n2-lecture.js","n2-technique.js","n2-theorie.js","pace.js","pedal-marks.js","piano-A0.mp3","piano-A1.mp3","piano-A2.mp3","piano-A3.mp3","piano-A4.mp3","piano-A5.mp3","piano-A6.mp3","piano-A7.mp3","piano-C1.mp3","piano-C2.mp3","piano-C3.mp3","piano-C4.mp3","piano-C5.mp3","piano-C6.mp3","piano-C7.mp3","piano-C8.mp3","piano-Ds1.mp3","piano-Ds2.mp3","piano-Ds3.mp3","piano-Ds4.mp3","piano-Ds5.mp3","piano-Ds6.mp3","piano-Ds7.mp3","piano-Fs1.mp3","piano-Fs2.mp3","piano-Fs3.mp3","piano-Fs4.mp3","piano-Fs5.mp3","piano-Fs6.mp3","piano-Fs7.mp3","piano-f-A2.ogg","piano-f-A3.ogg","piano-f-A4.ogg","piano-f-A5.ogg","piano-f-A6.ogg","piano-f-C2.ogg","piano-f-C3.ogg","piano-f-C4.ogg","piano-f-C5.ogg","piano-f-C6.ogg","piano-f-Ds2.ogg","piano-f-Ds3.ogg","piano-f-Ds4.ogg","piano-f-Ds5.ogg","piano-f-Ds6.ogg","piano-f-Fs2.ogg","piano-f-Fs3.ogg","piano-f-Fs4.ogg","piano-f-Fs5.ogg","piano-f-Fs6.ogg","piano-mf-A0.ogg","piano-mf-A1.ogg","piano-mf-A2.ogg","piano-mf-A3.ogg","piano-mf-A4.ogg","piano-mf-A5.ogg","piano-mf-A6.ogg","piano-mf-A7.ogg","piano-mf-C1.ogg","piano-mf-C2.ogg","piano-mf-C3.ogg","piano-mf-C4.ogg","piano-mf-C5.ogg","piano-mf-C6.ogg","piano-mf-C7.ogg","piano-mf-C8.ogg","piano-mf-Ds1.ogg","piano-mf-Ds2.ogg","piano-mf-Ds3.ogg","piano-mf-Ds4.ogg","piano-mf-Ds5.ogg","piano-mf-Ds6.ogg","piano-mf-Ds7.ogg","piano-mf-Fs1.ogg","piano-mf-Fs2.ogg","piano-mf-Fs3.ogg","piano-mf-Fs4.ogg","piano-mf-Fs5.ogg","piano-mf-Fs6.ogg","piano-mf-Fs7.ogg","piano-p-A2.ogg","piano-p-A3.ogg","piano-p-A4.ogg","piano-p-A5.ogg","piano-p-A6.ogg","piano-p-C2.ogg","piano-p-C3.ogg","piano-p-C4.ogg","piano-p-C5.ogg","piano-p-C6.ogg","piano-p-Ds2.ogg","piano-p-Ds3.ogg","piano-p-Ds4.ogg","piano-p-Ds5.ogg","piano-p-Ds6.ogg","piano-p-Fs2.ogg","piano-p-Fs3.ogg","piano-p-Fs4.ogg","piano-p-Fs5.ogg","piano-p-Fs6.ogg","piecemap.js","pitch.js","quinze.js","readpath.js","score-widget.js","score.js","session.js","steps.js","store.js","theory.js","toast.js","tool-analyzer.js","tool-auclavier.js","tool-away.js","tool-cards.js","tool-chain.js","tool-compose.js","tool-defis.js","tool-ear.js","tool-earfind.js","tool-earplay.js","tool-echelle.js","tool-exercises.js","tool-glance.js","tool-improfree.js","tool-improv.js","tool-lesson.js","tool-mastery.js","tool-metronome-ui.js","tool-notespeed.js","tool-paliers.js","tool-photo.js","tool-quinze.js","tool-readdrill.js","tool-readpath.js","tool-reflexes.js","tool-rhythm.js","tool-sight.js","tool-warmup.js","updates.js","util.js","version.js","voice.js","widgets.js"];
// Un cache par site : deux copies de l'appli sur la même adresse (github.io) ne s'effacent plus.
const PREFIX = 'piano:' + new URL(self.registration.scope).pathname + ':';
const CACHE = PREFIX + VERSION;
const LEGACY = /^piano-[0-9a-f]{12}$/; // caches de la V2 (sans préfixe)

self.addEventListener('install', e => {
  // Pas d'activation automatique : l'appli propose « Recharger » quand la nouvelle version est prête.
  // cache: 'reload' : les fichiers viennent du serveur, jamais du cache HTTP du navigateur (qui peut garder
  // quelques minutes l'ancienne version : on mélangerait deux versions).
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS.map(u => new Request(u, { cache: 'reload' })))));
});
self.addEventListener('message', e => {
  const d = e.data || {};
  if (d.type === 'skip-waiting') self.skipWaiting();
  else if (d.type === 'version' && e.source) e.source.postMessage({ type: 'version', version: VERSION, built: BUILT });
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => (k.startsWith(PREFIX) && k !== CACHE) || LEGACY.test(k)).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(req, { ignoreSearch: true })).then(hit => hit || fetch(req).then(res => {
    if (res.ok && new URL(req.url).pathname.startsWith(new URL(self.registration.scope).pathname)) {
      const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy));
    }
    return res;
  }).catch(() => (req.mode === 'navigate' ? caches.open(CACHE).then(c => c.match('./')) : Response.error()))));
});
