// Chaînes et sauts (V10.1, parcours « Lire par formes », exercices E2 et E3). Une courte mélodie (deux mesures) se lit
// par intervalles, au clic, sans regarder le clavier ; seul le nom de la première note est donné. Ou bien une main
// saute : la main gauche de la basse à l'accord (basse et accord, valse), la droite d'une octave ou d'une dixième.
// Le décompte de chaque élément (quatre temps) est le temps de lecture : on lit avant de jouer. À la fin de la série,
// une question d'un toucher : combien de fois as-tu regardé le clavier ? (l'appli ne voit pas tes yeux ; chez les
// pianistes, le nombre de regards est ce qui distingue le plus les bons lecteurs : Cara 2023).
// Sauter sans regarder est plus lié à l'expérience des sauts qu'au niveau général de lecture (Lehmann et Ericsson
// 1996) : les sauts s'entraînent pour eux-mêmes.
// V12.1 : le tempo se règle ; après une erreur, on ne passe plus à la suite : les notes fausses sont en rouge sur la
// partition, ce que tu as joué est écrit dessous, et l'on choisit de rejouer ou de passer à la suivante.
import { h, esc, fmtPct, noteNameFr } from './util.js';
import { midi } from './midi.js';
import { audio } from './audio.js';
import { keyboard } from './diagrams.js';
import { lineChart } from './charts.js';
import { Score, TempoReader } from './score.js';
import { logActivity, logAway } from './activity.js';
import { recordRun, stageById, stageStatus, dailyMetrics } from './readpath.js';
import { segSetting, keySetting, seriesKey, KEY_NAMES, staffAbc, renderAbcInto, screenKeyboard, phoneFocus, OK, BAD } from './lect-ui.js';

/* ------------------------------------------------------------------ */
/* Tonalités et notes (degrés diatoniques : do4 = 28, comme ailleurs)   */
/* ------------------------------------------------------------------ */
const STEP_ST = [0, 2, 4, 5, 7, 9, 11];
const L_ABC = 'CDEFGAB';
const NAMES = ['do', 'ré', 'mi', 'fa', 'sol', 'la', 'si'];
// alt : altération de chaque lettre dans la tonalité (do … si)
export const KEYS = {
  C: { l: 0, a: 0, abc: 'C', name: 'do majeur', alt: [0, 0, 0, 0, 0, 0, 0] },
  G: { l: 4, a: 0, abc: 'G', name: 'sol majeur', alt: [0, 0, 0, 1, 0, 0, 0] },
  F: { l: 3, a: 0, abc: 'F', name: 'fa majeur', alt: [0, 0, 0, 0, 0, 0, -1] },
  D: { l: 1, a: 0, abc: 'D', name: 'ré majeur', alt: [1, 0, 0, 1, 0, 0, 0] },
  Bb: { l: 6, a: -1, abc: 'Bb', name: 'si♭ majeur', alt: [0, 0, -1, 0, 0, 0, -1] },
  A: { l: 5, a: 0, abc: 'A', name: 'la majeur', alt: [1, 0, 0, 1, 1, 0, 0] },
  Eb: { l: 2, a: -1, abc: 'Eb', name: 'mi♭ majeur', alt: [0, 0, -1, 0, 0, -1, -1] },
};
const letter = d => ((d % 7) + 7) % 7;
const octOf = d => Math.floor(d / 7);
export const midiIn = (d, K) => (octOf(d) + 1) * 12 + STEP_ST[letter(d)] + K.alt[letter(d)];
const abcOf = d => (octOf(d) >= 5 ? L_ABC[letter(d)].toLowerCase() + "'".repeat(octOf(d) - 5) : L_ABC[letter(d)] + ','.repeat(Math.max(0, 4 - octOf(d))));
/** Nom français, octave comprise (do central = do3), avec l'altération de la tonalité. */
export const nameIn = (d, K) => `${NAMES[letter(d)]}${K.alt[letter(d)] === 1 ? '♯' : K.alt[letter(d)] === -1 ? '♭' : ''}${octOf(d) - 1}`;
const pick = (arr, rnd) => arr[Math.floor(rnd() * arr.length)];
const pickW = (pairs, rnd) => { let r = rnd() * pairs.reduce((a, p) => a + p[1], 0); for (const p of pairs) { r -= p[1]; if (r <= 0) return p[0]; } return pairs[pairs.length - 1][0]; };

/* ------------------------------------------------------------------ */
/* Chaînes                                                              */
/* ------------------------------------------------------------------ */
/**
 * Étape 3 : dans une position de cinq doigts, sur la tonique (do, sol, fa, ré majeur) ; secondes et tierces surtout.
 * Main droite (clé de sol) ou gauche (clé de fa, une octave plus bas). Huit noires, fin sur la tonique quand c'est
 * possible.
 */
export function genPositionChain(rnd = Math.random, { hand = null, key: k = null } = {}) {
  const hd = hand || (rnd() < 0.55 ? 'rh' : 'lh');
  const key = KEYS[k] ? k : pick(['C', 'G', 'F', 'D'], rnd);
  const K = KEYS[key];
  // tonique : do4 … si♭4 à droite ; do3 … sol3 à gauche (la, si♭ : une octave plus bas, pour rester sur la portée)
  const t = hd === 'rh' ? 28 + K.l : (K.l >= 5 ? 14 : 21) + K.l;
  const degs = [pick([0, 2, 4], rnd)];
  for (let i = 1; i < 8; i++) {
    const cur = degs[i - 1];
    let next;
    for (let k = 0; k < 20; k++) {
      const step = pickW([[1, 6], [2, 3], [3, 0.6], [4, 0.4]], rnd) * (rnd() < 0.5 ? 1 : -1);
      next = cur + step;
      if (next >= 0 && next <= 4 && next !== cur) break;
    }
    if (next == null || next < 0 || next > 4) next = cur > 2 ? cur - 1 : cur + 1;
    degs.push(next);
  }
  if (Math.abs(degs[6]) <= 2) degs[7] = 0; // fin sur la tonique
  if (degs[7] === degs[6]) degs[7] = degs[6] > 0 ? degs[6] - 1 : 1;
  const notes = degs.map(x => t + x);
  const clef = hd === 'rh' ? 'treble' : 'bass';
  return chainItem(notes, K, key, clef, {
    hand: hd, level: 3,
    hint: `${hd === 'rh' ? 'Main droite' : 'Main gauche'}, position de ${NAMES[K.l]}${K.a === -1 ? '♭' : ''} : ${hd === 'rh' ? 'pouce' : '5e doigt'} sur ${nameIn(t, K)}, ${hd === 'rh' ? '5e doigt' : 'pouce'} sur ${nameIn(t + 4, K)}.`,
  });
}
// tessitures de l'étape 4 : clé de sol ré4 – la5, clé de fa mi2 – do4 (une ligne supplémentaire au plus)
const RANGE = { treble: [29, 40], bass: [16, 28] };
/**
 * Étape 4 : intervalles jusqu'à l'octave, changements de position, deux clés, armure jusqu'à deux altérations.
 * Pas de triton ; après un saut, de préférence un degré en sens inverse.
 */
export function genMovementChain(rnd = Math.random, { clef = null, key: k = null } = {}) {
  const cl = clef || (rnd() < 0.55 ? 'treble' : 'bass');
  const key = KEYS[k] ? k : pick(['C', 'G', 'F', 'D', 'Bb'], rnd);
  const K = KEYS[key];
  const [lo, hi] = RANGE[cl];
  for (let tries = 0; tries < 80; tries++) {
    const notes = [lo + 3 + Math.floor(rnd() * (hi - lo - 5))];
    let lastLeap = 0;
    let ok = true;
    for (let i = 1; i < 8 && ok; i++) {
      let placed = false;
      for (let k = 0; k < 30 && !placed; k++) {
        const size = pickW([[1, 42], [2, 25], [3, 12], [4, 9], [5, 6], [7, 6]], rnd);
        let dir = rnd() < 0.5 ? 1 : -1;
        if (Math.abs(lastLeap) >= 3 && rnd() < 0.7) dir = -Math.sign(lastLeap);
        const d = notes[i - 1] + dir * size;
        if (d < lo || d > hi) continue;
        const semis = Math.abs(midiIn(d, K) - midiIn(notes[i - 1], K));
        if (semis === 6) continue; // pas de triton
        notes.push(d);
        lastLeap = dir * size;
        placed = true;
      }
      if (!placed) ok = false;
    }
    if (!ok || notes.length !== 8) continue;
    const span = Math.max(...notes) - Math.min(...notes);
    const maxStep = Math.max(...notes.slice(1).map((d, i) => Math.abs(d - notes[i])));
    if (span < 5 || maxStep < 3) continue; // au moins un changement de position et une quarte
    return chainItem(notes, K, key, cl, { hand: cl === 'treble' ? 'rh' : 'lh', level: 4, hint: `${cl === 'treble' ? 'Main droite, clé de sol' : 'Main gauche, clé de fa'}, ${K.name}.` });
  }
  return genPositionChain(rnd, { hand: cl === 'treble' ? 'rh' : 'lh', key });
}
function chainItem(notes, K, key, clef, extra) {
  const ab = notes.map(abcOf);
  const first = nameIn(notes[0], K);
  const abc = `X:1\nM:4/4\nL:1/4\nK:${K.abc} clef=${clef}\n"^${first}"${ab.slice(0, 4).join(' ')} | ${ab.slice(4).join(' ')} |]`;
  return { kind: 'chain', notes, key, clef, midis: notes.map(d => midiIn(d, K)), abc, first, landings: null, ...extra };
}

/* ------------------------------------------------------------------ */
/* Sauts                                                                */
/* ------------------------------------------------------------------ */
// accords : degrés de la tonalité (0 = I) ; V7 sans sa quinte (fondamentale, tierce, septième)
const CHORD_DEG = { I: [0, 2, 4], IV: [3, 5, 7], V7: [4, 6, 10], V: [4, 6, 8] };
const PROGS = [['I', 'V7', 'I', 'I'], ['I', 'IV', 'V7', 'I'], ['I', 'IV', 'I', 'V7'], ['I', 'V7', 'V7', 'I']];
/** Accord serré de la main gauche entre mi3 et mi4 (23 à 30), le plus près du précédent. */
function lhChord(name, t, prev) {
  const base = CHORD_DEG[name].map(x => t + x);
  const cands = [];
  for (let inv = 0; inv < 3; inv++) {
    let ns = base.map((d, i) => (i < inv ? d + 7 : d)).sort((a, b) => a - b);
    for (let s = -2; s <= 2; s++) {
      const x = ns.map(d => d + 7 * s);
      if (x[0] >= 23 && x[x.length - 1] <= 31) cands.push(x);
    }
  }
  if (!cands.length) return base;
  const dist = x => (prev ? x.reduce((a, d, i) => a + Math.abs(d - (prev[i] ?? prev[prev.length - 1])), 0) : Math.abs(x[0] - 25));
  return cands.sort((a, b) => dist(a) - dist(b))[0];
}
/**
 * Étape 5. Main gauche : « basse et accord » (4/4 : basse, accord, basse, accord) ou valse (3/4 : basse, accord,
 * accord) ; basse entre do2 et si2, accord entre mi3 et mi4 : des sauts de la sixte à la douzième. Main droite : une
 * note grave, puis la sixte, l'octave ou la dixième au-dessus. `landings` : les instants (en noires) des arrivées.
 */
export function genLeaps(rnd = Math.random, { hand = null, style = null, key: k = null } = {}) {
  const hd = hand || (rnd() < 0.65 ? 'lh' : 'rh');
  const key = KEYS[k] ? k : pick(['C', 'G', 'F'], rnd);
  const K = KEYS[key];
  if (hd === 'lh') {
    const st = style || (rnd() < 0.5 ? 'basse-accord' : 'valse');
    const prog = pick(PROGS, rnd);
    const t3 = 3 * 7 + K.l; // tonique à l'octave 3 (base des accords)
    const events = []; // { t, ds: [degrés] }
    let prev = null, t = 0;
    const bass = name => { const r = CHORD_DEG[name][0] + K.l; return 2 * 7 + ((r % 7) + 7) % 7; }; // do2 … si2
    const harmonies = st === 'valse' ? [prog[0], prog[1]] : prog; // valse : deux mesures ; basse et accord : quatre demi-mesures
    for (const name of harmonies) {
      const ch = lhChord(name, t3, prev);
      prev = ch;
      if (st === 'valse') { events.push({ t, ds: [bass(name)] }, { t: t + 1, ds: ch }, { t: t + 2, ds: ch }); t += 3; }
      else { events.push({ t, ds: [bass(name)] }, { t: t + 1, ds: ch }); t += 2; }
    }
    const tok = e => (e.ds.length > 1 ? `[${e.ds.map(abcOf).join('')}]` : abcOf(e.ds[0]));
    const toks = events.map(tok);
    const perBar = st === 'valse' ? 3 : 4;
    const bars = [];
    for (let i = 0; i < toks.length; i += perBar) bars.push(toks.slice(i, i + perBar).join(' '));
    const first = nameIn(events[0].ds[0], K);
    const abc = `X:1\nM:${st === 'valse' ? '3/4' : '4/4'}\nL:1/4\nK:${K.abc} clef=bass\n"^${first}"${bars.join(' | ')} |]`;
    // arrivées : chaque événement qui suit un saut (la 2e frappe d'un même accord, en valse, n'en est pas une)
    const landings = events.filter((e, i) => i > 0 && !(st === 'valse' && e.t % 3 === 2)).map(e => e.t);
    return { kind: 'leaps', hand: 'lh', style: st, key, clef: 'bass', events, abc, first, landings,
      midis: events.flatMap(e => e.ds.map(d => midiIn(d, K))),
      hint: `Main gauche, ${st === 'valse' ? 'valse' : 'basse et accord'}, ${K.name} : la basse, puis l’accord, sans regarder.` };
  }
  // main droite : quatre paires « note grave, puis le saut » (sixte, octave, dixième), en noires
  const events = [];
  let low = 28 + Math.floor(rnd() * 4); // do4 … fa4
  for (let i = 0; i < 4; i++) {
    const L = pickW([[5, 1], [7, 1.4], [9, 1]], rnd);
    events.push({ t: 2 * i, ds: [low] }, { t: 2 * i + 1, ds: [low + L] });
    let nl = low + pick([-2, -1, 1, 2], rnd);
    if (nl < 27 || nl > 32) nl = low - Math.sign(nl - low);
    low = nl;
  }
  const toks = events.map(e => abcOf(e.ds[0]));
  const first = nameIn(events[0].ds[0], K);
  const abc = `X:1\nM:4/4\nL:1/4\nK:${K.abc} clef=treble\n"^${first}"${toks.slice(0, 4).join(' ')} | ${toks.slice(4).join(' ')} |]`;
  return { kind: 'leaps', hand: 'rh', style: 'sauts', key, clef: 'treble', events, abc, first, landings: events.slice(1).map(e => e.t),
    midis: events.map(e => midiIn(e.ds[0], K)), hint: `Main droite, ${K.name} : la note, puis le saut (sixte, octave ou dixième).` };
}

/* ------------------------------------------------------------------ */
/* Enchaînements (étape 6)                                              */
/* ------------------------------------------------------------------ */
// degrés : I, ii, IV, V7 (fondamentale, tierce, septième : trois sons, comme au clavier), vi
export const PROG_DEG = { I: [0, 2, 4], ii: [1, 3, 5], IV: [3, 5, 7], V7: [4, 6, 10], vi: [5, 7, 9] };
const PROGS6 = [['I', 'IV', 'V7', 'I'], ['I', 'vi', 'IV', 'V7'], ['I', 'ii', 'V7', 'I'], ['I', 'vi', 'ii', 'V7'], ['I', 'IV', 'ii', 'V7'], ['vi', 'IV', 'V7', 'I'], ['I', 'V7', 'vi', 'IV']];
/** Position serrée de la main droite entre mi4 et sol5 (30 à 39), au plus près de l'accord précédent. */
function rhVoicing(name, t, prev) {
  const base = PROG_DEG[name].map(x => t + x);
  const cands = [];
  for (let inv = 0; inv < 3; inv++) {
    const ns = base.map((d, i) => (i < inv ? d + 7 : d)).sort((a, b) => a - b);
    for (let sh = -3; sh <= 3; sh++) {
      const x = ns.map(d => d + 7 * sh);
      if (x[x.length - 1] - x[0] <= 6 && x[0] >= 30 && x[x.length - 1] <= 39) cands.push(x);
    }
  }
  if (!cands.length) return base;
  if (!prev) return cands.sort((a, b) => Math.abs(a[0] - 31) - Math.abs(b[0] - 31))[0];
  const cost = x => x.reduce((a, d, i) => a + Math.abs(d - prev[i]), 0) - 0.5 * x.filter(d => prev.includes(d)).length;
  return cands.sort((a, b) => cost(a) - cost(b))[0];
}
/** Quatre accords d'une tonalité (jusqu'à trois altérations), un par temps ; `moves` : ce qui bouge d'un accord au suivant. */
export function genProgression(rnd = Math.random, { key = null } = {}) {
  const k = key || pick(['C', 'G', 'F', 'D', 'Bb', 'A', 'Eb'], rnd);
  const K = KEYS[k];
  const prog = pick(PROGS6, rnd);
  const t = 4 * 7 + K.l; // tonique à l'octave 4
  const chords = [];
  let prev = null;
  for (const name of prog) { const v = rhVoicing(name, t > 33 ? t - 7 : t, prev); chords.push(v); prev = v; }
  const toks = chords.map(c => `[${c.map(abcOf).join('')}]`);
  const abc = `X:1\nM:4/4\nL:1/4\nK:${K.abc}\n${toks.join(' ')} |]`;
  const moves = chords.slice(1).map((c, i) => {
    const p = chords[i];
    const keep = c.filter(d => p.includes(d)).map(d => nameIn(d, K).replace(/\d+$/, ''));
    const moved = p.filter(d => !c.includes(d)).map(d => nameIn(d, K).replace(/\d+$/, ''));
    const to = c.filter(d => !p.includes(d)).map(d => nameIn(d, K).replace(/\d+$/, ''));
    return { keep, moved, to };
  });
  return { kind: 'prog', key: k, prog, chords, abc, clef: 'treble', landings: [0, 1, 2, 3], moves,
    midis: chords.flatMap(c => c.map(d => midiIn(d, K))),
    hint: `${K.name} : un accord par temps, main droite. Lis la basse de chaque accord et ce qui bouge.` };
}
/** Ce qui bouge, en mots : « I → IV : do reste ; mi → fa, sol → la ». */
export function movesText(it) {
  return it.moves.map((m, i) => `${it.prog[i]} → ${it.prog[i + 1]} : ${m.keep.length ? `${m.keep.join(', ')} reste${m.keep.length > 1 ? 'nt' : ''}` : 'rien ne reste'}${m.moved.length ? ` ; ${m.moved.map((x, j) => `${x} → ${m.to[j] ?? '?'}`).join(', ')}` : ''}`).join(' · ');
}

/* ------------------------------------------------------------------ */
/* Le widget : une série au clic                                        */
/* ------------------------------------------------------------------ */
const CONF = {
  3: { kind: 'chain', n: 8, bpm: 60, gen: (rnd, i, key) => genPositionChain(rnd, { key }), title: 'Chaînes dans la main', sub: 'huit petites mélodies, au clic, sans regarder le clavier' },
  4: { kind: 'chain', n: 8, bpm: 66, gen: (rnd, i, key) => genMovementChain(rnd, { key }), title: 'Chaînes : lire le mouvement', sub: 'huit mélodies lues par intervalles, au clic' },
  5: { kind: 'leaps', n: 6, bpm: 66, gen: (rnd, i, key) => genLeaps(rnd, { hand: i < 4 ? 'lh' : 'rh', key }), title: 'Sauts', sub: 'main gauche, puis main droite, au clic, sans regarder' },
  6: { kind: 'prog', n: 6, bpm: 60, gen: (rnd, i, key) => genProgression(rnd, { key }), title: 'Enchaînements', sub: 'quatre accords d’une tonalité, un par temps, au clic' },
};
export const LOOKS = ['Jamais', 'Une ou deux fois', 'Plus souvent'];
export const BPM_OPTS = [40, 50, 60, 66, 76, 88];

/**
 * V12.1 : ce que tu as joué, temps par temps, sous la partition. Chaque note jouée va au temps écrit le plus proche (à
 * un demi-temps près) ; écrite avec l'armure de l'exercice, juste en vert, fausse en rouge. wrong : les temps faux.
 */
export function chainPlayedView(it, res) {
  const K = KEYS[it.key] || KEYS.C;
  const byT = new Map();
  for (const r of res.items || []) {
    const k = Math.round(r.t * 4) / 4;
    const e = byT.get(k) || { t: k, want: [], dur: r.dur || 1, got: [] };
    e.want.push(r.pitch);
    byT.set(k, e);
  }
  const ev = [...byT.values()].sort((a, b) => a.t - b.t);
  for (const p of res.played || []) {
    let best = null, bd = Infinity;
    for (const e of ev) { const d = Math.abs(p.q - e.t); if (d < bd) { bd = d; best = e; } }
    if (best && bd <= 0.5) best.got.push(p.pitch);
  }
  const meter = it.style === 'valse' ? 3 : 4;
  const flats = K.alt.includes(-1);
  const abc = staffAbc(ev.map(e => ({ ms: e.got, d: e.dur })), { clef: it.clef, meter, keyAbc: K.abc, alt: K.alt, flats });
  const colors = ev.filter(e => e.got.length).map(e => [...new Set(e.got)].sort((a, b) => a - b).map(m => (e.want.includes(m) ? OK : BAD)));
  const same = (a, b) => a.length === b.length && a.every(x => b.includes(x));
  const wrong = ev.map((e, i) => ({ i, want: [...new Set(e.want)].sort((a, b) => a - b), got: [...new Set(e.got)].sort((a, b) => a - b) })).filter(x => !same(x.got, x.want));
  return { abc, colors, wrong, n: ev.length, flats };
}
/** Les erreurs en mots : « 3e : fa3 au lieu de mi3 ; 7e : oubliée (sol3) ». */
export function wrongText(v, { max = 3 } = {}) {
  const nm = ms => ms.map(m => noteNameFr(m, { flats: v.flats })).join('-');
  const ord = i => `${i + 1}${i ? 'e' : 're'}`;
  const parts = v.wrong.slice(0, max).map(w => `${ord(w.i)} : ${w.got.length ? `${nm(w.got)} au lieu de ${nm(w.want)}` : `oubliée (${nm(w.want)})`}`);
  return parts.join(' ; ') + (v.wrong.length > max ? ` ; et ${v.wrong.length - max} autre${v.wrong.length - max > 1 ? 's' : ''}` : '');
}

/**
 * opts : { level: 3 | 4 | 5, stage, bare, title, record, onFinish(res, { validated }) }
 * Résultat : { kind: 'chain' | 'leaps', level, input, n, good, acc, landAcc, looks, bpm }
 */
export function mountTempoDrill(el, opts = {}) {
  const level = [3, 4, 5, 6].includes(opts.level) ? opts.level : 3;
  const C = CONF[level];
  const S = opts.stage ? stageById(opts.stage) : null;
  const frame = h('div', { class: 'w-frame notespeed chaindrill' + (opts.bare ? ' ns-bare' : '') });
  const body = h('div', { class: 'w-body' });
  if (!opts.bare) frame.append(h('div', { class: 'w-head' }, h('span', { class: 'w-title' }, opts.title || C.title), h('span', { class: 'w-sub' }, C.sub)));
  frame.append(body);
  el.append(frame);

  const info = h('p', { class: 'small ns-info' });
  const startBtn = h('button', { class: 'btn primary', type: 'button' }, `Commencer (${C.n} ${C.kind === 'chain' ? 'chaînes' : C.kind === 'prog' ? 'enchaînements' : 'séries'}, ≈ 2 min)`);
  // V12.1 : le tempo au choix (la difficulté se règle aussi par le type de chaîne, au-dessus)
  const setBpm = segSetting({ label: 'Tempo', key: `ui.lect.chain${level}.bpm`, def: C.bpm, options: BPM_OPTS.map(v => ({ v, l: `♩ = ${v}` })), onChange: () => renderIdle() });
  // V12.2 : une seule tonalité pour toute la série (do majeur d'office)
  const setKey = keySetting(() => renderIdle());
  const idle = h('div', { class: 'ns-idle' }, h('div', { class: 'lr-settings' }, setKey.el, setBpm.el), info, h('div', { class: 'btn-row' }, startBtn));
  let bpm = setBpm.get(), sKey = 'C';
  const renderIdle = () => {
    const st = S ? stageStatus(S.id) : null;
    const b = setBpm.get();
    const what = C.kind === 'chain'
      ? `Seul le nom de la première note est écrit. Pendant le décompte, lis la mélodie (le sens, la taille des intervalles) ; puis joue-la au clic (♩ = ${b}), sans t’arrêter, <b>les yeux sur la partition</b>.`
      : C.kind === 'prog'
        ? `Pendant le décompte, lis l’armure, puis le premier accord en entier ; pour les suivants, ne lis que ce qui bouge. Un accord par temps (♩ = ${b}), sans t’arrêter. Après chaque enchaînement, ses degrés et ce qui a bougé s’affichent.`
        : `Pendant le décompte, repère les sauts ; puis joue au clic (♩ = ${b}). Mesure le saut, pars tôt, vise au toucher, <b>les yeux sur la partition</b>.`;
    const kv = setKey.get();
    const keyTxt = kv === 'serie' ? ' Une tonalité tirée au début de la série, la même jusqu’à la fin.' : ` Toute la série en ${KEY_NAMES[kv] || 'do majeur'}.`;
    info.innerHTML = what + keyTxt + ' Après une erreur, l’appli s’arrête et te montre ce que tu as joué.' + (S && st && !st.done ? ` Critère de l’étape : ${esc(S.crit[0].text)} (${st.parts[0].have} jour${st.parts[0].have > 1 ? 's' : ''} sur ${st.parts[0].need}).` : '')
      + (midi.status !== 'ready' ? (opts.noPath ? ' Piano non branché : un clavier s’affiche à l’écran.' : ' Piano non branché : un clavier s’affiche à l’écran ; l’étape se valide au piano.') : '');
  };

  const counter = h('div', { class: 'ns-count' });
  const stopBtn = h('button', { class: 'btn ghost sm', type: 'button' }, 'Arrêter');
  const hint = h('p', { class: 'small cd-hint' });
  const scoreHost = h('div', { class: 'cd-score' });
  const status = h('div', { class: 'small muted cd-status', role: 'status' });
  const fb = h('div', { class: 'ns-fb' });
  // V12.1 : l'erreur montrée (ce que tu as joué, sous la partition) ; rejouer ou passer à la suivante
  const revPlayed = h('div', { class: 'lr-played' });
  const retryBtn = h('button', { class: 'btn sm', type: 'button' }, 'Rejouer');
  const nextBtn = h('button', { class: 'btn primary sm', type: 'button' }, 'Suivante');
  const revBox = h('div', { class: 'lr-review', hidden: true }, revPlayed, h('div', { class: 'btn-row lr-actions' }, retryBtn, nextBtn));
  const inputHost = h('div', { class: 'ns-input' });
  const stage = h('div', { class: 'ns-stage', hidden: true }, h('div', { class: 'ns-top' }, counter, stopBtn), hint, scoreHost, status, fb, revBox, inputHost);
  const ask = h('div', { class: 'cd-ask', hidden: true });
  const results = h('div', { class: 'ns-results', hidden: true });
  body.append(idle, stage, ask, results);

  let running = false, reader = null, score = null, items = [], timers = [], t0 = 0, mode = 'midi', idx = 0, curIt = null;
  const later = (fn, ms) => { const t = setTimeout(fn, ms); timers.push(t); return t; };
  const showCounter = () => {
    const good = items.filter(x => x.good).length;
    counter.innerHTML = `${Math.min(idx + 1, C.n)} sur ${C.n} · <b>${good}</b> réussie${good > 1 ? 's' : ''}`;
  };
  const nextItem = async () => {
    if (!running) return;
    if (idx >= C.n) { askLooks(); return; }
    const it = C.gen(Math.random, idx, sKey);
    curIt = it;
    if (kbd && it.midis?.length) { const ns = it.midis.flat(); kbd.fit(Math.min(...ns), Math.max(...ns)); }
    scoreHost.innerHTML = '';
    hint.textContent = it.hint;
    score = new Score(scoreHost, it.abc, { staffwidth: 420 });
    fb.textContent = ''; fb.className = 'ns-fb';
    revBox.hidden = true;
    showCounter();
    await play(it, res => done(res, it));
  };
  /** Une lecture au clic de l'élément affiché (la première, ou « Rejouer »). */
  const play = async (it, onDone) => {
    const sc = score;
    reader = new TempoReader(sc, {
      qpm: bpm * sc.beatQ,
      onCount: pos => { status.textContent = pos ? `Lis pendant le décompte : ${pos.waiting ? '…' : pos.inBar}` : 'Joue, sans t’arrêter.'; },
      onDone,
    });
    await reader.start();
    if (!running) reader?.stop();
  };
  /** Réussi ? Chaîne : aucune note manquée, au plus une en trop ; sauts et enchaînements : toutes les arrivées. */
  const evalItem = (it, res) => {
    let land = null;
    if (it.landings) {
      const by = new Map();
      for (const r of res.items) { const k = Math.round(r.t * 4) / 4; const o = by.get(k) || { all: true }; if (r.status === 'miss') o.all = false; by.set(k, o); }
      const hits = it.landings.filter(t => by.get(t)?.all).length;
      land = { hits, total: it.landings.length };
    }
    const good = it.kind === 'chain' ? res.miss === 0 && res.extra <= 1 : land.hits === land.total && res.extra <= 2;
    return { good, land };
  };
  /** Après une erreur : ce que tu as joué, écrit sous la partition ; on rejoue ou on passe (rien n'avance tout seul). */
  const showReview = (it, res) => {
    const v = chainPlayedView(it, res);
    revPlayed.innerHTML = '';
    if (res.played?.length) {
      revPlayed.append(h('div', { class: 'lr-cap small' }, 'Tu as joué'));
      const host = h('div', { class: 'lr-staff' });
      revPlayed.append(host);
      renderAbcInto(host, v.abc, { staffwidth: 420, scale: 1, colors: v.colors });
    }
    if (v.wrong.length) revPlayed.append(h('p', { class: 'small lr-wrong' }, wrongText(v)));
    status.textContent = '';
    nextBtn.textContent = idx >= C.n ? 'Terminer' : 'Suivante';
    revBox.hidden = false;
  };
  const retry = async () => {
    if (!running || !curIt) return;
    revBox.hidden = true;
    fb.textContent = ''; fb.className = 'ns-fb';
    await play(curIt, res => {
      reader = null;
      if (!running) return;
      const { good, land } = evalItem(curIt, res);
      fb.className = 'ns-fb ' + (good ? 'ok' : 'bad');
      if (good) { fb.textContent = '✓ Juste, cette fois.'; later(nextItem, 1300); return; }
      fb.textContent = curIt.kind === 'chain' ? `Encore ${res.miss} note${res.miss > 1 ? 's' : ''} manquée${res.miss > 1 ? 's' : ''} (en rouge).` : `Encore ${land.total - land.hits} arrivée${land.total - land.hits > 1 ? 's' : ''} manquée${land.total - land.hits > 1 ? 's' : ''} (en rouge).`;
      showReview(curIt, res);
    });
  };
  const done = (res, it) => {
    reader = null;
    if (!running) return;
    const { good, land } = evalItem(it, res);
    items.push({ good, total: res.total, okN: res.ok + res.late, miss: res.miss, extra: res.extra, land });
    fb.className = 'ns-fb ' + (good ? 'ok' : 'bad');
    if (it.kind === 'prog') {
      // les degrés et ce qui bouge, après coup : la lecture de la prochaine fois
      fb.innerHTML = `${good ? '✓ ' : `${land.total - land.hits} accord${land.total - land.hits > 1 ? 's' : ''} manqué${land.total - land.hits > 1 ? 's' : ''} (en rouge). `}<b>${esc(it.prog.join(' – '))}</b><br><span class="gl-hint">${esc(movesText(it))}</span>`;
    } else fb.textContent = good ? '✓' : it.kind === 'chain'
      ? `${res.miss} note${res.miss > 1 ? 's' : ''} manquée${res.miss > 1 ? 's' : ''}${res.extra ? ` · ${res.extra} en trop` : ''} (en rouge)`
      : `${land.total - land.hits} arrivée${land.total - land.hits > 1 ? 's' : ''} manquée${land.total - land.hits > 1 ? 's' : ''} sur ${land.total} (en rouge)`;
    idx++;
    showCounter();
    if (good) later(nextItem, it.kind === 'prog' ? 2600 : 1100);
    else showReview(it, res);
  };
  const askLooks = () => {
    running = false;
    stage.hidden = true;
    ask.innerHTML = '';
    const btns = h('div', { class: 'btn-row' });
    LOOKS.forEach((l, i) => { const b = h('button', { class: 'btn', type: 'button' }, l); b.addEventListener('click', () => finish(i)); btns.append(b); });
    ask.append(h('p', {}, h('b', {}, 'Dernière question : combien de fois as-tu regardé le clavier ?')), btns,
      h('p', { class: 'small muted' }, 'L’appli ne voit pas tes yeux. Réponds franchement : c’est ce qui doit baisser.'));
    ask.hidden = false;
  };
  let kbd = null;
  const buildInput = () => {
    inputHost.innerHTML = ''; kbd = null;
    if (mode === 'midi') return;
    kbd = screenKeyboard({ lo: 36, hi: 84, height: 90 }); // V13 : au téléphone, la plage suit chaque chaîne
    inputHost.append(kbd);
  };
  const start = async () => {
    if (running) return;
    try { await audio.ensure(); } catch (e) { /* */ }
    mode = midi.status === 'ready' ? 'midi' : 'screen';
    bpm = setBpm.get();
    sKey = seriesKey(setKey.get());
    items = []; idx = 0;
    running = true;
    t0 = performance.now();
    idle.hidden = true; results.hidden = true; ask.hidden = true; stage.hidden = false;
    buildInput();
    phoneFocus(stage);
    nextItem();
  };
  const stop = () => {
    running = false;
    reader?.stop(); reader = null;
    timers.forEach(clearTimeout); timers = [];
    revBox.hidden = true;
  };
  const finish = looks => {
    const elapsed = (performance.now() - t0) / 1000;
    stop();
    ask.hidden = true; stage.hidden = true; idle.hidden = false;
    if (!items.length) { renderIdle(); return; }
    const good = items.filter(x => x.good).length;
    const total = items.reduce((a, x) => a + x.total, 0), okN = items.reduce((a, x) => a + x.okN, 0);
    const lands = items.filter(x => x.land);
    const landAcc = lands.length ? lands.reduce((a, x) => a + x.land.hits, 0) / Math.max(1, lands.reduce((a, x) => a + x.land.total, 0)) : null;
    const res = { kind: C.kind, level, input: mode, n: items.length, good, acc: total ? okN / total : 0, landAcc, looks: looks ?? null, bpm, dur: Math.round(elapsed) };
    if (C.kind === 'prog') res.chordAcc = landAcc;
    const min = Math.max(1, Math.round(elapsed / 60));
    if (mode === 'midi') logActivity('lecture', min); else logAway('lecture', min);
    const { validated } = opts.record === false ? { validated: [] } : recordRun(res, { stage: opts.stage || null });
    results.innerHTML = '';
    results.append(h('h4', { class: 'an-sub' }, 'Résultat'), h('div', { class: 'an-grid' },
      h('div', { class: 'stat' }, h('div', { class: 'l' }, C.kind === 'chain' ? 'Chaînes réussies' : C.kind === 'prog' ? 'Enchaînements sans faute' : 'Séries sans faute'), h('div', { class: 'v' }, `${good} sur ${items.length}`)),
      h('div', { class: 'stat' }, h('div', { class: 'l' }, C.kind === 'chain' ? 'Notes justes, à l’heure' : C.kind === 'prog' ? 'Accords justes, à l’heure' : 'Arrivées justes, à l’heure'), h('div', { class: 'v' }, fmtPct(C.kind === 'chain' ? res.acc : res.landAcc ?? 0))),
      h('div', { class: 'stat' }, h('div', { class: 'l' }, 'Regards au clavier'), h('div', { class: 'v' }, looks == null ? '—' : LOOKS[looks]))));
    const lines = [];
    if (S?.crit) {
      const c = S.crit[0];
      lines.push(res.input !== 'midi' ? 'Sans piano, ça entraîne la lecture ; le critère se compte au piano.' : c.test(res) ? `Critère de l’étape atteint aujourd’hui (${esc(c.text)}).` : `Critère de l’étape : ${esc(c.text)}.`);
    }
    if (looks === 2) lines.push('Beaucoup de regards : ralentis plutôt que de regarder. Pendant le décompte, repère ce qui demande un déplacement ; un seul coup d’œil, avant, sur la note d’arrivée.');
    if (validated.length && !opts.noPath) lines.push(`<b>Étape validée : ${validated.map(id => esc(stageById(id).title.toLowerCase())).join(', ')}.</b>`);
    results.append(h('p', { class: 'small', html: lines.join(' ') }));
    const key = C.kind === 'chain' ? `chain${level}` : C.kind === 'prog' ? 'prog' : 'leaps';
    const days = dailyMetrics(30).filter(d => d[key] != null);
    if (days.length >= 2) results.append(lineChart({ values: days.map(d => Math.round(d[key] * 100)), tips: days.map(d => `${d.day.split('-').reverse().join('/')} : ${Math.round(d[key] * 100)} %`), title: C.kind === 'chain' ? 'Chaînes réussies, jour par jour (%)' : C.kind === 'prog' ? 'Accords justes, jour par jour (%)' : 'Arrivées justes, jour par jour (%)', yMin: 0, yMax: 100 }));
    results.hidden = false;
    renderIdle();
    opts.onFinish?.(res, { validated });
  };
  startBtn.addEventListener('click', start);
  stopBtn.addEventListener('click', () => { if (items.length) askLooks(); else { stop(); stage.hidden = true; idle.hidden = false; } });
  retryBtn.addEventListener('click', retry);
  nextBtn.addEventListener('click', () => { revBox.hidden = true; nextItem(); });
  renderIdle();
  const offStatus = midi.on('status', () => { if (!running) renderIdle(); });
  window.__chain = { get running() { return running; }, get idx() { return idx; }, get reader() { return reader; }, get score() { return score; }, get item() { return curIt; } };
  return () => { stop(); offStatus(); };
}
