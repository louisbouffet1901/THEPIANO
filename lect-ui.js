// Lecture à vue (V12.1) : ce que les exercices partagent.
// - Les réglages, en boutons retenus d'une fois sur l'autre : difficulté, temps d'affichage, clé, tempo.
// - Montrer une erreur : ce que tu as joué, écrit sur une portée sous la forme attendue (notes justes en vert, fausses
//   en rouge), et, pour les formes d'un geste (intervalles, accords), le clavier : touches attendues et touches jouées.
// Demande de Louis (5 décembre 2026) : pouvoir régler la difficulté et le temps d'affichage ; après une erreur, la
// montrer au lieu de passer tout de suite à la suite.
import { h, noteNameFr } from './util.js';
import { store } from './store.js';
import { keyboard } from './diagrams.js';
import { midi } from './midi.js';
import { isPhone } from './device.js';

/* ------------------------------------------------------------------ */
/* Réglages                                                             */
/* ------------------------------------------------------------------ */
/**
 * Un réglage en boutons, retenu dans le store. options : [{ v, l, t? (bulle) }] ; def : valeur par défaut.
 * Renvoie { el, get() }.
 */
export function segSetting({ label, key, options, def, onChange }) {
  const seg = h('div', { class: 'seg lr-seg', role: 'group', 'aria-label': label });
  const get = () => { const v = store.get(key); return options.some(o => o.v === v) ? v : def; };
  const paint = () => [...seg.children].forEach((b, i) => { const on = options[i].v === get(); b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
  options.forEach(o => {
    const b = h('button', { type: 'button', ...(o.t ? { title: o.t } : {}) }, o.l);
    b.addEventListener('click', () => { store.set(key, o.v); paint(); onChange?.(o.v); });
    seg.append(b);
  });
  paint();
  return { el: h('div', { class: 'lr-row' }, h('span', { class: 'lr-lab' }, label), seg), get };
}
/** Un temps en secondes, à la française : 0,5 s, 1 s, 1,5 s. */
export const secTxt = ms => `${String(Math.round(ms / 100) / 10).replace('.', ',')} s`;

/*
 * V12.2 : la tonalité de travail. Avant, chaque chaîne, chaque saut, chaque accord à deux mains tirait sa tonalité :
 * l'armure changeait à chaque élément (demande de Louis, 6 décembre 2026 : « les altérations qui changent tout le
 * temps »). Désormais une seule tonalité pour toute la série : do majeur d'office, ou celle qu'on choisit ; « Varier »
 * en tire une au début de la série, et la garde jusqu'à la fin. Le réglage est commun aux exercices de lecture.
 */
export const KEY_OPTS = [
  { v: 'C', l: 'Do', t: 'Do majeur : ni dièse ni bémol' },
  { v: 'G', l: 'Sol', t: 'Sol majeur : un dièse (fa♯)' },
  { v: 'F', l: 'Fa', t: 'Fa majeur : un bémol (si♭)' },
  { v: 'D', l: 'Ré', t: 'Ré majeur : deux dièses (fa♯, do♯)' },
  { v: 'Bb', l: 'Si♭', t: 'Si♭ majeur : deux bémols (si♭, mi♭)' },
  { v: 'serie', l: 'Varier', t: 'Une tonalité tirée au début de chaque série, la même jusqu’à la fin' },
];
export const KEY_NAMES = { C: 'do majeur', G: 'sol majeur', F: 'fa majeur', D: 'ré majeur', Bb: 'si♭ majeur' };
/** Le réglage « Tonalité » (commun aux exercices de lecture). */
export const keySetting = onChange => segSetting({ label: 'Tonalité', key: 'ui.lect.key', def: 'C', options: KEY_OPTS, onChange });
/** La tonalité d'une série : celle du réglage, ou (« Varier ») une tirée au hasard, autre que la précédente si possible. */
export function seriesKey(v, rnd = Math.random) {
  if (v !== 'serie') return KEY_NAMES[v] ? v : 'C';
  const last = store.get('ui.lect.lastKey');
  const pool = Object.keys(KEY_NAMES).filter(k => k !== last);
  const k = pool[Math.floor(rnd() * pool.length)];
  store.set('ui.lect.lastKey', k);
  return k;
}

/* ------------------------------------------------------------------ */
/* Écrire ce que tu as joué (ABC)                                       */
/* ------------------------------------------------------------------ */
const ST = [0, 2, 4, 5, 7, 9, 11];
const L_ABC = 'CDEFGAB';
const letterTok = (l, o) => (o >= 5 ? L_ABC[l].toLowerCase() + '\''.repeat(o - 5) : L_ABC[l] + ','.repeat(Math.max(0, 4 - o)));
const lenTok = beats => { const e = Math.round(beats * 2); return e === 1 ? '' : String(e); }; // L:1/8
/**
 * Une hauteur MIDI écrite dans une mesure : la lettre dont l'altération en vigueur (armure, ou altération déjà écrite
 * dans la mesure) donne la note sans signe, sinon avec le signe le plus simple. acc : altérations écrites dans la
 * mesure (clé « lettre+octave »), mis à jour.
 */
function spellIn(m, acc, alt, flats) {
  let best = null;
  for (let l = 0; l < 7; l++) {
    for (let o = Math.floor(m / 12) - 2; o <= Math.floor(m / 12); o++) {
      const a = m - ((o + 1) * 12 + ST[l]);
      if (a < -1 || a > 1) continue;
      const k = `${l}${o}`;
      const cur = acc.has(k) ? acc.get(k) : alt[l];
      const sign = cur !== a;
      // sans signe d'abord ; sinon la note naturelle, puis l'altération de la tonalité, puis dièse ou bémol selon le contexte
      const cost = (sign ? 10 : 0) + (a === 0 ? 0 : a === alt[l] ? 1 : (flats ? (a === -1 ? 2 : 3) : (a === 1 ? 2 : 3)));
      if (!best || cost < best.cost) best = { l, o, a, k, sign, cost };
    }
  }
  acc.set(best.k, best.a);
  return (best.sign ? (best.a === 1 ? '^' : best.a === -1 ? '_' : '=') : '') + letterTok(best.l, best.o);
}
/**
 * Le corps d'une voix : events [{ ms: [hauteurs MIDI] (vide : un silence), d: durée en temps }], découpé en mesures de
 * `meter` temps. key : { alt: [altérations de do … si] } ; flats : orthographe bémol des notes étrangères.
 */
export function voiceBody(events, { meter = 4, alt = [0, 0, 0, 0, 0, 0, 0], flats = false } = {}) {
  let acc = new Map(), beat = 0;
  const out = [];
  for (const e of events) {
    const ms = [...new Set(e.ms)].sort((a, b) => a - b);
    const toks = ms.map(m => spellIn(m, acc, alt, flats));
    out.push((toks.length > 1 ? `[${toks.join('')}]` : toks.length ? toks[0] : 'z') + lenTok(e.d));
    beat += e.d;
    if (beat >= meter - 1e-6) { out.push('|'); beat = 0; acc = new Map(); }
  }
  if (out[out.length - 1] === '|') out.pop();
  return `${out.join(' ')} |]`;
}
/** Une portée d'une voix : en-tête et corps. keyAbc : l'armure (« C », « G », « Bb »…) ; showMeter : false, sans chiffrage. */
export function staffAbc(events, { clef = 'treble', meter = 4, keyAbc = 'C', alt, flats, showMeter = true } = {}) {
  return `X:1\nM:${showMeter ? `${meter}/4` : 'none'}\nL:1/8\nK:${keyAbc} clef=${clef}\n${voiceBody(events, { meter, alt, flats })}`;
}

/* ------------------------------------------------------------------ */
/* Couleurs sur la partition                                            */
/* ------------------------------------------------------------------ */
export const OK = '#2e7a4c', BAD = '#b0291f';
/**
 * Colore les têtes de notes d'une portée rendue par abcjs. colors : une entrée par note ou accord (silences exclus),
 * dans l'ordre ; chaque entrée est une couleur, ou un tableau (une couleur par note de l'accord, du grave à l'aigu).
 * voice : 0 (la portée du haut) ou 1 (celle du bas).
 */
export function colorHeads(root, colors, voice = null) {
  const els = [...root.querySelectorAll('.abcjs-note')].filter(el => voice == null || el.classList.contains(`abcjs-v${voice}`));
  els.forEach((el, i) => {
    const c = colors[i];
    if (!c) return;
    // têtes du grave à l'aigu : la plus basse à l'écran d'abord
    const heads = [...el.querySelectorAll('.abcjs-notehead')].map(p => ({ p, y: p.getBBox ? p.getBBox().y : 0 })).sort((a, b) => b.y - a.y);
    heads.forEach(({ p }, k) => { const col = Array.isArray(c) ? c[Math.min(k, c.length - 1)] : c; if (col) { p.setAttribute('fill', col); p.style.fill = col; } });
  });
}
/** Rend une ABC dans host (abcjs déjà chargé), et colore. Renvoie l'élément rendu. */
export function renderAbcInto(host, abc, { staffwidth = 300, scale = 1.3, colors = null, colorsLow = null } = {}) {
  host.innerHTML = '';
  const div = h('div');
  host.append(div);
  try {
    window.ABCJS.renderAbc(div, abc, { staffwidth, scale, paddingtop: 0, paddingbottom: 0, paddingleft: 0, paddingright: 0, add_classes: true });
    if (colors) colorHeads(div, colors, colorsLow ? 0 : null);
    if (colorsLow) colorHeads(div, colorsLow, 1);
  } catch (e) { div.textContent = '(partition indisponible)'; }
  return div;
}

/* ------------------------------------------------------------------ */
/* Le clavier : touches attendues et touches jouées                     */
/* ------------------------------------------------------------------ */
const GREEN = { w: '#b9dcc5', b: '#3f8a5c' }, RED = { w: '#f3c2bd', b: '#b0291f' };
const black = m => [1, 3, 6, 8, 10].includes(((m % 12) + 12) % 12);
/**
 * expected, played : hauteurs MIDI. pcs : la forme se juge aux classes de hauteur (les formules : l'accord dans n'importe
 * quelle position) ; une note jouée est alors juste si sa classe est dans l'accord.
 */
export function compareKeyboard(expected, played, { flats = false, pcs = false } = {}) {
  const all = [...expected, ...played];
  let lo = Math.min(...all) - 4, hi = Math.max(...all) + 4;
  while (black(lo)) lo--;
  while (black(hi)) hi++;
  if (hi - lo < 24) { const pad = Math.ceil((24 - (hi - lo)) / 2); lo -= pad; hi += pad; while (black(lo)) lo--; while (black(hi)) hi++; }
  const E = new Set(expected), Epc = new Set(expected.map(m => ((m % 12) + 12) % 12));
  const okOf = m => (pcs ? Epc.has(((m % 12) + 12) % 12) : E.has(m));
  const marks = new Map();
  for (const m of expected) marks.set(m, { m, color: black(m) ? GREEN.b : GREEN.w, label: noteNameFr(m, { octave: false, flats }) });
  for (const m of new Set(played)) {
    const ok = okOf(m);
    const base = marks.get(m) || { m, color: ok ? (black(m) ? GREEN.b : GREEN.w) : (black(m) ? RED.b : RED.w), label: noteNameFr(m, { octave: false, flats }) };
    marks.set(m, { ...base, dot: ok ? OK : BAD });
  }
  const kb = keyboard({ from: lo, to: hi, height: 86, names: 'none', marks: [...marks.values()] });
  return h('div', { class: 'lr-kbd' }, kb,
    h('div', { class: 'form-legend small' },
      h('span', {}, h('i', { class: 'lg-dot', style: { background: GREEN.w, boxShadow: `inset 0 0 0 1px ${OK}` } }), pcs ? 'notes de l’accord' : 'à jouer'),
      h('span', {}, h('i', { class: 'lg-dot', style: { background: OK } }), 'joué, juste'),
      h('span', {}, h('i', { class: 'lg-dot', style: { background: BAD } }), 'joué, faux')));
}
/** Un nom de note avec son octave (do central = do3), en dièses ou en bémols. */
export const noteFr = (m, flats = false) => noteNameFr(m, { flats });

/*
 * V13 : le clavier à l'écran, à la taille du téléphone. Au piano (tablette), la plage demandée, comme avant. Sur le
 * téléphone, la plage suit les notes de l'exercice (fit) : les notes utiles, plus une touche de chaque côté, complétées
 * autour jusqu'à des touches d'environ 44 px (8 ou 9 touches blanches en hauteur, une vingtaine en largeur) ; des
 * touches hautes ; reconstruit quand l'écran tourne. Notes sur deux portées très écartées (plus de deux octaves) : deux
 * claviers l'un sur l'autre (clé de sol en haut, clé de fa en bas). Touches de moins de 30 px : « Tourne le téléphone ».
 * Multi-touche (accords) : diagrams.js.
 */
const blackPc = p => p === 1 || p === 3 || p === 6 || p === 8 || p === 10;
const pcOf = m => ((m % 12) + 12) % 12;
const whitesIn = (a, b) => { let n = 0; for (let m = a; m <= b; m++) if (!blackPc(pcOf(m))) n++; return n; };
/** La plage visible d'un clavier de téléphone large de `width` px, pour les notes lo…hi. */
export function phoneRange(lo, hi, width = 360) {
  let a = Math.max(21, Math.min(lo, hi) - 1), b = Math.min(108, Math.max(lo, hi) + 1);
  while (blackPc(pcOf(a)) && a > 21) a--;
  while (blackPc(pcOf(b)) && b < 108) b++;
  const target = Math.max(8, Math.floor(width / 44));
  let side = 0;
  while (whitesIn(a, b) < target && (a > 21 || b < 108)) {
    if (side++ % 2 === 0 && a > 21) { a--; while (blackPc(pcOf(a)) && a > 21) a--; } else if (b < 108) { b++; while (blackPc(pcOf(b)) && b < 108) b++; }
  }
  return [a, b];
}
export function screenKeyboard({ lo = 48, hi = 72, height = 96 } = {}) {
  const wrap = h('div', { class: 'quiz-kbd' });
  const opts = (from, to) => ({ from, to, interactive: true, names: 'c', onDown: (m, v) => midi.virtualOn(m, v), onUp: m => midi.virtualOff(m) });
  let need = [lo, hi];
  const phone = isPhone();
  const release = () => wrap.querySelectorAll('.press').forEach(k => midi.virtualOff(+k.dataset.m));
  const one = (l, hgh, w, share) => {
    const [a, b] = phoneRange(l, hgh, w);
    const keyPx = w / whitesIn(a, b);
    const px = Math.max(share < 1 ? 84 : 110, Math.min(window.innerHeight * 0.4 * share, 190 * share, keyPx * 4.4)); // hauteur à l'écran
    return { svg: keyboard({ ...opts(a, b), height: Math.round(px * 24 / keyPx) }), keyPx, range: `${a}-${b}` };
  };
  const build = () => {
    release();
    if (!phone) { wrap.replaceChildren(keyboard({ ...opts(need[0], need[1]), height })); return; }
    const w = Math.max(240, Math.min(wrap.clientWidth || (window.innerWidth - 28), 1100));
    const [l, hgh] = need;
    const parts = hgh - l > 26 && l < 60 && hgh >= 60
      ? [one(Math.max(60, l), hgh, w, 0.62), one(l, Math.min(59, hgh), w, 0.62)] // deux claviers : clé de sol en haut
      : [one(l, hgh, w, 1)];
    wrap.replaceChildren(...parts.map(p => p.svg));
    wrap.dataset.range = parts.map(p => p.range).join(' ');
    wrap.classList.toggle('two', parts.length > 1);
    if (Math.min(...parts.map(p => p.keyPx)) < 30) wrap.append(h('p', { class: 'small muted kbd-rotate' }, 'Tourne le téléphone : les touches seront plus grandes.'));
  };
  if (phone) wrap.classList.add('phone-kbd');
  build();
  /** Les notes de l'exercice suivant (téléphone : la plage visible les suit). */
  wrap.fit = (l, hgh) => { if (!phone || (l === need[0] && hgh === need[1])) return; need = [l, hgh]; build(); };
  if (phone) {
    let t = null;
    const onResize = () => { clearTimeout(t); t = setTimeout(() => { if (wrap.isConnected) build(); else window.removeEventListener('resize', onResize); }, 150); };
    window.addEventListener('resize', onResize);
    requestAnimationFrame(() => { if (wrap.isConnected && wrap.clientWidth) build(); }); // la vraie largeur, une fois en place
  }
  return wrap;
}

/** V13 : au téléphone, l'exercice qui commence vient en haut de l'écran (partition et clavier ensemble). */
export function phoneFocus(el) {
  if (!isPhone() || !el) return;
  requestAnimationFrame(() => { try { el.scrollIntoView({ block: 'start', behavior: 'smooth' }); } catch (e) { /* */ } });
}
