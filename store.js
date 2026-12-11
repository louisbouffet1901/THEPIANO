// Sauvegarde locale de la progression et des réglages (localStorage, avec repli en mémoire).
// Les prises jouées et les résultats d'analyse, plus volumineux, sont dans IndexedDB (db.js).
// V8 : au premier lancement d'une nouvelle version, une copie de la progression telle qu'elle était est gardée à part
// (`parcours-piano-v1:avant-maj`) ; Réglages permet d'y revenir.
import { APP_VERSION } from './version.js';

const KEY = 'parcours-piano-v1';
/** Version du format des données : chaque changement de format a sa migration (MIGRATIONS). */
export const DATA_VERSION = 3;

const DEFAULTS = () => ({
  version: DATA_VERSION,
  done: {},            // id de leçon -> date ISO
  plan: {},            // 'n1:s3:3' -> true
  validation: {},      // 'n1:c4' -> 0..3
  checks: {},          // listes à cocher dans les leçons
  stats: { sight: [], ear: [], analyzer: [] },
  settings: {
    midiInput: 'auto',
    midiOutput: '',
    demoOutput: 'sampler', // 'sampler' | 'midi'
    volume: 0.85,
    metroVolume: 0.7,
    room: 0.5,           // résonance de la salle (réverbération du piano échantillonné), 0 à 1 (V8.3)
    latency: 0,          // ms, ancienne compensation unique (V2) — remplacée par latencyBy
    latencyBy: { midi: 0, touch: 0, key: 0 }, // ms, compensation par entrée : piano, écran, clavier
    split: 60,           // séparation main gauche / main droite (MIDI)
    labels: 'fr',        // noms des touches sur le clavier : 'fr' | 'none'
    echoVirtual: true,   // son pour le clavier à l'écran
    voice: 'grave',      // tessiture pour les exercices de chant : 'grave' | 'aigue'
    voiceRange: null,    // tessiture mesurée [grave, aigu] en MIDI (outil « Trouver ma voix »)
    voiceMode: 'measured', // 'measured' : tessiture mesurée si elle existe ; 'preset' : voix grave / aiguë
    pedalMarks: true,    // V8.6 à V11.1 : pédale dessinée sous les partitions (n'est plus lu)
    pedalDrawn: false,   // V11.2 : pédale de l'écoute dessinée sous les partitions (bouton « Pédale »), cachée par défaut
  },
  pieces: {},          // options par pièce (ex. { byHeart: true })
  sight: {},           // lecture à vue : niveau choisi, progression par niveau (cible, extraits lus, essais), tempo
  mastery: {},         // « En cours de maîtrise » (V6.1) : leçons cochées (lessons.<id>.on), questions manquées, derniers résultats
  rhythm: {},          // progression de l'onglet Rythme
  improv: {},          // improvisation (V5) : paliers réussis (p), résumé par leçon (lessons)
  backup: { exportedAt: null, remindAfter: 0 }, // rappel de sauvegarde
  lastRoute: '#/',
});

/* Migrations : MIGRATIONS[n] transforme des données de version n − 1 en version n. */
const MIGRATIONS = {
  2: s => {
    const lat = Number(s.settings?.latency) || 0;
    s.settings = s.settings || {};
    // la V2 ne calibrait qu'avec le piano : on reprend la valeur pour le piano, et pour l'écran en attendant une calibration
    s.settings.latencyBy = { midi: lat, touch: lat, key: 0, ...(s.settings.latencyBy || {}) };
    return s;
  },
  // V12.2 : le parcours d'improvisation est refait (le Canon de Pachelbel, puis la mineur, la valse, l'arpège) : ses
  // étapes (mg1 à mg10) repartent de zéro, exercices réussis et étapes cochées compris
  3: s => {
    const isPath = k => /^mg\d+$/.test(k);
    if (s.done) for (const k of Object.keys(s.done)) if (isPath(k)) delete s.done[k];
    if (s.improv?.p) for (const k of Object.keys(s.improv.p)) if (isPath(k.split(':')[0])) delete s.improv.p[k];
    if (s.improv?.lessons) for (const k of Object.keys(s.improv.lessons)) if (isPath(k)) delete s.improv.lessons[k];
    return s;
  },
};

function migrate(s) {
  let v = Number(s.version) || 1;
  while (v < DATA_VERSION) {
    v += 1;
    if (MIGRATIONS[v]) s = MIGRATIONS[v](s);
    s.version = v;
  }
  return s;
}

/*
 * V13 : la progression commune entre appareils (sync.js). Chaque écriture est datée, au chemin près, jusqu'à trois
 * niveaux (state._t : 'improv.p.mg1:mg' → date) : on compare à une copie (shadow) pour ne dater que ce qui a changé, et
 * ce qui a été effacé ; une clé que cet appareil n'a jamais vue n'est pas touchée. Ce qui est propre à l'appareil ne se
 * partage pas : les réglages (piano, son, décalages), l'interface, la dernière page, les nouveautés vues, le rappel de
 * sauvegarde.
 */
export const LOCAL_ONLY = new Set(['settings', 'ui', 'backup', 'lastRoute', 'seenVersion', 'appVersion', 'version', '_t']);
const DEPTH = 3;
const isObj = v => v != null && typeof v === 'object' && !Array.isArray(v);
const clone = v => (v === undefined ? undefined : JSON.parse(JSON.stringify(v)));
const getIn = (o, path) => path.split('.').reduce((x, k) => (x == null ? undefined : x[k]), o);
function setIn(o, path, v) {
  const ks = path.split('.');
  for (let i = 0; i < ks.length - 1; i++) { if (!isObj(o[ks[i]])) o[ks[i]] = {}; o = o[ks[i]]; }
  if (v === undefined) delete o[ks[ks.length - 1]]; else o[ks[ks.length - 1]] = v;
}
const tOf = st => (isObj(st._t) ? st._t : (st._t = {}));
function stampPath(st, path, now) {
  const t = tOf(st), pre = path + '.';
  for (const k of Object.keys(t)) if (k.startsWith(pre)) delete t[k];
  t[path] = now;
}
/** Date ce qui diffère entre a (avant) et b (après), au chemin `path`, jusqu'à DEPTH niveaux. */
function diffStamp(st, a, b, path, now) {
  const depth = path.split('.').length;
  if (depth < DEPTH && isObj(a) && isObj(b)) {
    for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) diffStamp(st, a[k], b[k], `${path}.${k}`, now);
    return;
  }
  if (depth < DEPTH && a === undefined && isObj(b) && Object.keys(b).length) {
    for (const k of Object.keys(b)) diffStamp(st, undefined, b[k], `${path}.${k}`, now);
    return;
  }
  if (JSON.stringify(a) !== JSON.stringify(b)) stampPath(st, path, now);
}
let shadow = {};
function resetShadow(st) { shadow = {}; for (const k of Object.keys(st)) if (!LOCAL_ONLY.has(k)) shadow[k] = clone(st[k]); }
/** Une écriture du store, datée (au plus trois niveaux : au-delà, l'enregistrement entier). */
function stampWrite(st, path, now = Date.now()) {
  if (LOCAL_ONLY.has(path.split('.')[0])) return;
  const ks = path.split('.');
  const p = ks.length > DEPTH ? ks.slice(0, DEPTH).join('.') : path;
  if (ks.length >= DEPTH) stampPath(st, p, now);
  else diffStamp(st, getIn(shadow, p), getIn(st, p), p, now);
  setIn(shadow, p, clone(getIn(st, p)));
}
function stampAllIn(st, now = Date.now()) { st._t = {}; for (const k of Object.keys(st)) if (!LOCAL_ONLY.has(k)) st._t[k] = now; }
function topJson(st) { const o = {}; for (const k of Object.keys(st || {})) if (!LOCAL_ONLY.has(k)) { try { o[k] = JSON.stringify(st[k]); } catch (e) { /* */ } } return o; }

/* Copie d'avant la mise à jour : la progression brute, telle que l'ancienne version l'a laissée. (Déclarée avant le
   chargement des données, qui s'en sert.) */
const SNAP = KEY + ':avant-maj';
let mem = null;
let snapNeeded = false;
let state = load();
const subs = new Set();

function snapshot(raw, parsed) {
  const meta = { from: parsed.appVersion || parsed.seenVersion || null, to: APP_VERSION, at: Date.now() };
  try { localStorage.setItem(SNAP, JSON.stringify({ ...meta, raw })); }
  catch (e) { // stockage plein : dans IndexedDB
    import('./db.js').then(m => m.db.setKV('avant-maj', { ...meta, raw })).catch(() => {});
  }
}
/** La copie d'avant la dernière mise à jour : { from, to, at } (sans le contenu), ou null. */
export async function snapshotInfo() {
  let s = null;
  try { s = JSON.parse(localStorage.getItem(SNAP) || 'null'); } catch (e) { s = null; }
  if (!s) { try { s = await (await import('./db.js')).db.getKV('avant-maj'); } catch (e) { s = null; } }
  return s && s.raw ? { from: s.from, to: s.to, at: s.at, raw: s.raw } : null;
}
/** Revenir à la copie : la progression d'avant la mise à jour remplace l'actuelle (rechargement ensuite). */
export async function restoreSnapshot() {
  const s = await snapshotInfo();
  if (!s) return false;
  clearTimeout(saveTimer);
  localStorage.setItem(KEY, s.raw);
  localStorage.setItem(KEY + ':tout-dater', '1'); // V13 : la copie rétablie l'emporte sur la progression commune
  return true;
}

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed0 = JSON.parse(raw);
      if (parsed0.appVersion !== APP_VERSION) { snapshot(raw, parsed0); snapNeeded = true; }
      // V13 : ce qu'une migration change est daté (les autres appareils le reprennent) : on compare avant et après
      const migrating = (Number(parsed0.version) || 1) < DATA_VERSION;
      const before = migrating ? clone(parsed0) : null;
      const parsed = migrate(parsed0);
      const st = merge(DEFAULTS(), parsed);
      st.appVersion = APP_VERSION;
      if (migrating) {
        const now = Date.now();
        for (const k of Object.keys(before)) if (!LOCAL_ONLY.has(k) && isObj(before[k])) diffStamp(st, before[k], parsed[k], k, now);
      }
      // V13 : retour à la copie d'avant mise à jour : cette progression l'emporte sur celle des autres appareils
      if (localStorage.getItem(KEY + ':tout-dater')) { localStorage.removeItem(KEY + ':tout-dater'); stampAllIn(st); snapNeeded = true; }
      resetShadow(st);
      return st;
    }
  } catch (e) { /* stockage indisponible */ }
  if (mem) return mem;
  const st = { ...DEFAULTS(), appVersion: APP_VERSION };
  resetShadow(st);
  return st;
}

function merge(base, extra) {
  for (const k of Object.keys(extra || {})) {
    if (base[k] && typeof base[k] === 'object' && !Array.isArray(base[k]) && typeof extra[k] === 'object' && !Array.isArray(extra[k])) {
      base[k] = merge(base[k], extra[k]);
    } else {
      base[k] = extra[k];
    }
  }
  return base;
}

let saveTimer = null;
function persist() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    try { localStorage.setItem(KEY, JSON.stringify(state)); }
    catch (e) { mem = state; }
  }, 250);
}

// la version notée dans les données dès le premier lancement (la copie est faite une seule fois par version)
if (snapNeeded) persist();

export const store = {
  get state() { return state; },
  get(path) {
    return path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), state);
  },
  set(path, value) {
    const keys = path.split('.');
    let o = state;
    for (let i = 0; i < keys.length - 1; i++) {
      if (o[keys[i]] == null || typeof o[keys[i]] !== 'object') o[keys[i]] = {};
      o = o[keys[i]];
    }
    o[keys[keys.length - 1]] = value;
    stampWrite(state, path);
    persist();
    subs.forEach(fn => fn(path, value));
  },
  push(path, item, max = 200) {
    const arr = this.get(path) || [];
    arr.push(item);
    while (arr.length > max) arr.shift();
    this.set(path, arr);
  },
  subscribe(fn) { subs.add(fn); return () => subs.delete(fn); },
  isDone(id) { return !!state.done[id]; },
  setDone(id, v = true) {
    if (v) state.done[id] = new Date().toISOString();
    else delete state.done[id];
    stampWrite(state, 'done.' + id);
    persist();
    subs.forEach(fn => fn('done', id));
  },
  exportJSON() { return JSON.stringify(state, null, 2); },
  importJSON(text) {
    const parsed = typeof text === 'string' ? JSON.parse(text) : text;
    if (!parsed || typeof parsed !== 'object' || !parsed.done) throw new Error('Fichier non reconnu');
    state = merge(DEFAULTS(), migrate(parsed));
    state.appVersion = APP_VERSION;
    stampAllIn(state); // V13 : la progression importée l'emporte sur celle des autres appareils
    resetShadow(state);
    persist();
    subs.forEach(fn => fn('*'));
  },
  reset() {
    state = { ...DEFAULTS(), appVersion: APP_VERSION };
    resetShadow(state);
    persist();
    subs.forEach(fn => fn('*'));
  },
};

/* ------------------------------------------------------------------ */
/* V13 : fusion avec la progression d'un autre appareil (sync.js)       */
/* ------------------------------------------------------------------ */
const isLog = a => a.every(x => isObj(x) && typeof x.at === 'number');
/** La date d'un chemin : la plus récente de ses écritures et de celles de ses parents (qui l'ont remplacé). */
function stampOf(t, path) {
  let best = 0, p = path;
  while (p) { if (t[p] > best) best = t[p]; const i = p.lastIndexOf('.'); p = i < 0 ? '' : p.slice(0, i); }
  return best;
}
/**
 * Fusionne deux valeurs au chemin `path` : objets clé par clé ; journaux (tableaux d'entrées datées `at`) réunis ;
 * sinon la plus récente (dates tl, tr) ; à égalité, `preferR`. Une clé présente d'un seul côté reste, sauf si l'autre
 * côté a écrit ce chemin plus tard (effacée là-bas).
 */
function mergeVal(L, R, path, tl, tr, preferR) {
  if (isObj(L) && isObj(R)) {
    const out = {};
    for (const k of new Set([...Object.keys(L), ...Object.keys(R)])) {
      if (!path && LOCAL_ONLY.has(k)) { if (k in L) out[k] = L[k]; continue; }
      const p = path ? path + '.' + k : k;
      const inL = Object.prototype.hasOwnProperty.call(L, k), inR = Object.prototype.hasOwnProperty.call(R, k);
      if (inL && inR) out[k] = mergeVal(L[k], R[k], p, tl, tr, preferR);
      else if (inL) { if (!(stampOf(tr, p) > stampOf(tl, p))) out[k] = L[k]; }
      else if (!(stampOf(tl, p) > stampOf(tr, p))) out[k] = R[k];
    }
    return out;
  }
  if (Array.isArray(L) && Array.isArray(R) && (L.length || R.length) && isLog(L) && isLog(R)) {
    const seen = new Set(), all = [];
    for (const x of [...L, ...R]) { const k = JSON.stringify(x); if (!seen.has(k)) { seen.add(k); all.push(x); } }
    all.sort((a, b) => a.at - b.at);
    return all.slice(-Math.max(200, L.length, R.length));
  }
  if (JSON.stringify(L) === JSON.stringify(R)) return L;
  const sl = stampOf(tl, path), sr = stampOf(tr, path);
  return sr > sl ? R : sl > sr ? L : preferR ? R : L;
}
/** Ce qui part vers les autres appareils : la progression, sans ce qui est propre à celui-ci, et ses dates. */
export function syncPayload(device = null) {
  const data = {};
  for (const k of Object.keys(state)) if (!LOCAL_ONLY.has(k)) data[k] = state[k];
  return { app: 'parcours-piano', v: DATA_VERSION, savedAt: Date.now(), device, data, t: state._t || {} };
}
/**
 * La progression d'un autre appareil, fusionnée dans celle-ci. Renvoie 'changed' (la progression a changé ici),
 * 'same', ou 'newer' (données d'une version plus récente de l'appli : rien n'est fusionné).
 */
export function mergeRemote(payload) {
  if (!payload || !isObj(payload.data)) return 'same';
  const v = Number(payload.v) || 1;
  if (v > DATA_VERSION) return 'newer';
  let data = JSON.parse(JSON.stringify(payload.data));
  if (v < DATA_VERSION) { try { data = migrate({ settings: {}, ...data, version: v }); } catch (e) { return 'same'; } delete data.settings; }
  const tl = state._t || {}, tr = isObj(payload.t) ? payload.t : {};
  const localLast = Object.values(tl).reduce((m, x) => Math.max(m, Number(x) || 0), 0);
  const merged = mergeVal(state, data, '', tl, tr, (Number(payload.savedAt) || 0) > localLast);
  const t = { ...tl };
  for (const [k, x] of Object.entries(tr)) if (!(t[k] >= x)) t[k] = x;
  merged._t = t;
  const before = JSON.stringify(topJson(state)), after = JSON.stringify(topJson(merged));
  state = merged;
  resetShadow(state);
  persist();
  if (before === after) return 'same';
  subs.forEach(fn => fn('*', 'sync'));
  return 'changed';
}
