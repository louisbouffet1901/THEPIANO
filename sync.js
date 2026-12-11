// V13 : la progression commune entre appareils (l'iPhone et la tablette), dans un gist secret du compte GitHub de
// Louis. Une clé d'accès (jeton GitHub limité aux gists) collée une fois par appareil, gardée sur l'appareil, hors de la
// progression (ni exportée ni partagée). L'appli n'a pas de serveur : chaque appareil lit le fichier, fusionne
// (store.mergeRemote : au chemin près, la donnée la plus récente ; les journaux réunis), puis le réécrit.
// Quand : à l'ouverture, au retour sur l'appli, une vingtaine de secondes après un changement, en quittant l'appli, et
// sur demande (Réglages). Sans réseau, rien ne se perd : la synchro suivante rattrape.
import { store, mergeRemote, syncPayload, LOCAL_ONLY } from './store.js';
import { isPhone } from './device.js';

const KEY = 'parcours-piano-v1:sync';
export const FILE = 'parcours-piano-progression.json';
const API = 'https://api.github.com';
/** La page de GitHub qui prépare la clé : droit « gist » seulement, nom déjà écrit. */
export const TOKEN_URL = 'https://github.com/settings/tokens/new?scopes=gist&description=Parcours%20piano';
const DELAY = 20000; // après un changement : on attend un peu, pour grouper

let cfg = read();
let busy = false, again = false, timer = null, merging = false, started = false, dirty = false;
const subs = new Set();

function read() { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }
function save() { try { localStorage.setItem(KEY, JSON.stringify(cfg)); } catch (e) { /* */ } }
function emit(ev = null) { subs.forEach(fn => { try { fn(state(), ev); } catch (e) { /* */ } }); }

/** L'état de la synchro, pour l'affichage : on, login, last (date), error, busy, device (le dernier appareil à écrire). */
export function state() {
  return { on: !!(cfg.token && cfg.gistId), login: cfg.login || null, last: cfg.last || null, error: cfg.error || null, busy, from: cfg.from || null };
}
export function onSync(fn) { subs.add(fn); return () => subs.delete(fn); }
const deviceName = () => (isPhone() ? 'téléphone' : 'tablette');

class SyncError extends Error { constructor(msg, code) { super(msg); this.code = code; } }
async function gh(path, { method = 'GET', body = null, token = cfg.token } = {}) {
  let res;
  try {
    res = await fetch(API + path, {
      method, cache: 'no-store',
      headers: { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', ...(body ? { 'Content-Type': 'application/json' } : {}) },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch (e) { throw new SyncError('Pas de connexion à GitHub : la synchronisation reprendra plus tard.', 'offline'); }
  if (res.status === 401) throw new SyncError('GitHub refuse la clé (expirée ou supprimée). Colle une nouvelle clé.', 401);
  if (res.status === 403) {
    const scopes = res.headers.get('x-oauth-scopes');
    throw new SyncError(scopes != null && !/\bgist\b/.test(scopes) ? 'Cette clé n’a pas le droit « gist » : crée-la avec le lien ci-dessous.' : 'GitHub refuse pour l’instant (trop de demandes ?) : réessaie dans un moment.', 403);
  }
  if (res.status === 404) throw new SyncError('Introuvable sur GitHub.', 404);
  if (!res.ok) throw new SyncError(`GitHub répond une erreur (${res.status}).`, res.status);
  return res.status === 204 ? null : res.json();
}
/** Le gist de l'appli sur ce compte (celui qui contient FILE), ou null. */
async function findGist(token) {
  for (let page = 1; page <= 10; page++) {
    const list = await gh(`/gists?per_page=100&page=${page}`, { token });
    const g = (list || []).find(x => x.files && x.files[FILE]);
    if (g) return g;
    if (!list || list.length < 100) break;
  }
  return null;
}
const body = () => ({ files: { [FILE]: { content: JSON.stringify(syncPayload(deviceName())) } } });

/** Relier cet appareil : vérifie la clé, retrouve le fichier commun (ou le crée), puis synchronise. */
export async function connect(token) {
  const tk = String(token || '').trim();
  if (!/^(gh[pousr]_|github_pat_)[A-Za-z0-9_]{20,}$/.test(tk)) throw new SyncError('Ce n’est pas une clé GitHub (elle commence par « ghp_ » ou « github_pat_ »).', 'format');
  const user = await gh('/user', { token: tk });
  let gist = await findGist(tk);
  if (!gist) gist = await gh('/gists', { method: 'POST', token: tk, body: { description: 'Parcours piano : ta progression, partagée entre tes appareils (fichier écrit par l’appli)', public: false, ...body() } });
  cfg = { token: tk, gistId: gist.id, login: user.login, last: null, error: null };
  save();
  emit();
  return syncNow();
}
/** Délier cet appareil (le fichier reste sur GitHub ; la progression reste ici). */
export function disconnect() { cfg = {}; save(); clearTimeout(timer); emit(); }

/**
 * Lire, fusionner, réécrire. Renvoie 'changed' (la progression d'ici a changé), 'same', 'newer' (l'autre appareil a une
 * version plus récente de l'appli), ou null (pas relié, ou erreur : voir state().error).
 */
export async function syncNow() {
  if (!cfg.token || !cfg.gistId) return null;
  if (busy) { again = true; return null; }
  busy = true; clearTimeout(timer); emit();
  let result = null;
  try {
    let g;
    try { g = await gh(`/gists/${cfg.gistId}`); }
    catch (e) {
      if (e.code !== 404) throw e;
      // fichier effacé sur GitHub : on en refait un, avec la progression d'ici
      const found = await findGist(cfg.token);
      g = found || await gh('/gists', { method: 'POST', body: { description: 'Parcours piano : ta progression, partagée entre tes appareils (fichier écrit par l’appli)', public: false, ...body() } });
      cfg.gistId = g.id;
    }
    const f = g.files && g.files[FILE];
    let remote = null;
    if (f) {
      let text = f.content;
      if (f.truncated && f.raw_url) { const r = await fetch(f.raw_url, { cache: 'no-store' }); text = await r.text(); }
      try { remote = JSON.parse(text); } catch (e) { remote = null; }
    }
    merging = true;
    result = remote ? mergeRemote(remote) : 'same';
    merging = false;
    if (result === 'newer') throw new SyncError('Ton autre appareil a une version plus récente de l’appli : mets à jour celle-ci (Réglages → Version), puis synchronise.', 'newer');
    const mine = syncPayload(deviceName());
    if (!remote || JSON.stringify(stripDates(remote)) !== JSON.stringify(stripDates(mine))) {
      await gh(`/gists/${cfg.gistId}`, { method: 'PATCH', body: { files: { [FILE]: { content: JSON.stringify(mine) } } } });
      cfg.from = mine.device;
    } else cfg.from = remote.device || cfg.from;
    cfg.last = Date.now(); cfg.error = null; dirty = false;
  } catch (e) {
    merging = false;
    cfg.error = e.message || String(e);
    result = e.code === 'newer' ? 'newer' : null;
  } finally {
    busy = false; save();
    emit(result === 'changed' ? 'changed' : null);
    if (again) { again = false; schedule(1500); }
  }
  return result;
}
const stripDates = p => ({ v: p.v, data: p.data, t: p.t });
function schedule(ms = DELAY) { if (!cfg.token) return; clearTimeout(timer); timer = setTimeout(() => syncNow(), ms); }

/** À l'ouverture de l'appli : synchro, puis après chaque changement, au retour et en quittant. */
export function startSync() {
  if (started) return;
  started = true;
  store.subscribe((path, x) => {
    if (merging || !cfg.token || x === 'sync') return;
    const top = String(path || '').split('.')[0];
    if (top === '*' || !LOCAL_ONLY.has(top)) { dirty = true; schedule(); }
  });
  document.addEventListener('visibilitychange', () => {
    if (!cfg.token) return;
    if (document.visibilityState === 'hidden') { if (dirty) syncNow(); } else schedule(800);
  });
  window.addEventListener('online', () => schedule(800));
  if (cfg.token) schedule(600);
}
