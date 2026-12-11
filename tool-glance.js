// Coup d'œil (V10, parcours « Lire par formes », exercice E1) : un intervalle ou un accord s'affiche un instant, puis un
// cache le recouvre ; on le joue d'un geste (ou, sans piano, on répond par un bouton). Le temps d'affichage s'adapte :
// il raccourcit quand on réussit et s'allonge après une erreur, pour se stabiliser là où l'on réussit environ 85 %
// des formes. Ce temps est « ton coup d'œil ». Après une erreur, la forme revient avec la bonne réponse et le conseil
// de technique qui correspond à l'erreur (septième jouée comme une octave, renversement lu comme un état fondamental…).
// V12.1 : la difficulté (niveaux 1 à 4, clé ou main) et le temps d'affichage se règlent (« Auto » garde l'escalier) ;
// après une erreur, la minute s'arrête : ce que tu as joué est écrit sous la forme (juste en vert, faux en rouge) et
// montré sur un clavier ; on continue en rejouant la forme juste, ou d'un toucher.
// Recherche : lecture contrôlée (Mishra 2014) ; reconnaissance brève des accords (Waters, Townsend et Underwood 1998) ;
// octaves vues comme des formes, septièmes jouées comme des octaves (Aiba et Sakaguchi 2018).
import { h, esc, fmtPct, clamp } from './util.js';
import { midi } from './midi.js';
import { audio } from './audio.js';
import { keyboard } from './diagrams.js';
import { lineChart } from './charts.js';
import { logActivity, logAway } from './activity.js';
import { genInterval, genChord, itemAbc, midiOf, nameOf } from './tool-readdrill.js';
import { confKey, recordRun, startExposure, saveExposure, EXP_START, answerMode, setAnswerMode, dailyMetrics, stageById, stageStatus, MIN_ITEMS, THR, catStats, saveCatStats } from './readpath.js';
import { segSetting, keySetting, seriesKey, KEY_NAMES, secTxt, staffAbc, voiceBody, renderAbcInto, compareKeyboard, screenKeyboard, phoneFocus, OK, BAD } from './lect-ui.js';
import { isPhone } from './device.js';

const DURATION = 60; // secondes
const dur = () => (typeof window !== 'undefined' && window.__glanceDuration) || DURATION; // réduite pour les tests
export const EXP_MIN = 200, EXP_MAX = 3000;
const READY_MS = 450; // repère de fixation avant la forme
const TIMEOUT_MS = 5000; // réponse attendue au plus 5 s après le cache
// fenêtre d'une réponse jouée : les notes d'un même geste (accord, intervalle ensemble) ; deux notes l'une après l'autre
const WINDOW = { chord: 650, harm: 480, mel: 2200 };

/* ------------------------------------------------------------------ */
/* Le temps d'affichage : un escalier qui vise 85 % de réussite          */
/* ------------------------------------------------------------------ */
// Départ rapide (−15 % par réussite) jusqu'à la première erreur ; ensuite −5 % par réussite et +34 % par erreur :
// l'équilibre est atteint quand 0,85 × ln(0,95) + 0,15 × ln(1,34) ≈ 0, soit environ 85 % de réponses justes.
export const STEP = { fast: 0.85, down: 0.95, up: 1.34 };
export function nextExposure(T, ok, phase) {
  const f = ok ? (phase === 'fast' ? STEP.fast : STEP.down) : STEP.up;
  return clamp(T * f, EXP_MIN, EXP_MAX);
}
/**
 * Le coup d'œil d'une minute : moyenne géométrique des temps d'affichage aux changements de sens (une réussite après
 * une erreur, ou l'inverse), estimateur classique des escaliers ; à moins de deux changements, les temps qui suivent la
 * première erreur. Sur des joueurs simulés (une minute, environ 20 réponses), l'écart au point de 85 % reste sous 3 %.
 */
export function thresholdOf(items) {
  const revs = [];
  for (let i = 1; i < items.length; i++) if (items[i].ok !== items[i - 1].ok) revs.push(items[i].exp);
  let pool;
  if (revs.length >= 2) pool = revs;
  else {
    const firstErr = items.findIndex(x => !x.ok);
    const after = firstErr >= 0 ? items.slice(firstErr + 1) : [];
    pool = (after.length >= 6 ? after : items.slice(-6)).map(x => x.exp);
  }
  const xs = pool.filter(x => x > 0);
  if (!xs.length) return null;
  return Math.round(Math.exp(xs.reduce((a, x) => a + Math.log(x), 0) / xs.length));
}

/* ------------------------------------------------------------------ */
/* Catégories et tirage                                                 */
/* ------------------------------------------------------------------ */
const IV_NAMES = { 2: 'seconde', 3: 'tierce', 4: 'quarte', 5: 'quinte', 6: 'sixte', 7: 'septième', 8: 'octave' };
const IV_PLURAL = { 2: 'secondes', 3: 'tierces', 4: 'quartes', 5: 'quintes', 6: 'sixtes', 7: 'septièmes', 8: 'octaves' };
const TYPE_ONE = { M: 'majeur', m: 'mineur', d: 'diminué', 7: 'septième de dominante' };
const TYPE_PL = { M: 'majeurs', m: 'mineurs', d: 'diminués', 7: 'septièmes de dominante' };
const INV_NAMES = ['état fondamental', '1er renversement', '2e renversement', '3e renversement'];
const LETTERS = ['do', 'ré', 'mi', 'fa', 'sol', 'la', 'si'];

export function categories(what, conf) {
  if (what === 'deuxmains') return (conf.types || ['spread', 'spread6', 'alberti', 'valse', 'arpege']).map(type => ({ type }));
  if (what === 'intervals') {
    const sizes = conf.sizes === '2-8' ? [2, 3, 4, 5, 6, 7, 8] : [2, 3, 4, 5];
    const modes = conf.mode === 'both' ? [false, true] : [conf.mode === 'harm'];
    return sizes.flatMap(size => modes.map(harm => ({ size, harm })));
  }
  const invs = conf.inv === 'all' ? [0, 1, 2] : [0];
  const out = ['M', 'm'].flatMap(type => invs.map(inv => ({ type, inv })));
  out.push({ type: 'd', inv: 0 });
  if (conf.sev) for (const inv of (conf.inv === 'all' ? [0, 1, 2, 3] : [0])) out.push({ type: '7', inv });
  return out;
}
const catKey = (what, c) => (what === 'deuxmains' ? `d-${c.type}` : what === 'intervals' ? `i${c.size}${c.harm ? 'h' : 'm'}` : `c${c.type}${c.inv}`);
const TWO_LABEL = { spread: 'accords à deux portées', spread6: 'accords à deux portées, la tierce à la basse', alberti: 'basses d’Alberti', valse: 'valses', arpege: 'arpèges' };
export function catLabel(key) {
  if (key.startsWith('d-')) return TWO_LABEL[key.slice(2)] || key;
  let m = key.match(/^i(\d)([hm])$/);
  if (m) return `${IV_PLURAL[m[1]]} ${m[2] === 'h' ? 'ensemble' : 'l’une après l’autre'}`;
  m = key.match(/^c([Mmd7])(\d)$/);
  return m ? `${TYPE_PL[m[1]]}, ${INV_NAMES[+m[2]]}` : key;
}
/** Tirage pondéré : les catégories ratées reviennent plus souvent ; pas trop souvent deux fois la même. */
function chooseCat(cats, stats, lastKey, what, rnd = Math.random) {
  const w = cats.map(c => {
    const k = catKey(what, c);
    const s = stats[k];
    const base = k === lastKey && cats.length > 2 ? 0.35 : 1;
    return base * (!s || !s.n ? 1.4 : 1 + 3 * (s.err / s.n));
  });
  let r = rnd() * w.reduce((a, b) => a + b, 0);
  for (let i = 0; i < cats.length; i++) { r -= w[i]; if (r <= 0) return cats[i]; }
  return cats[cats.length - 1];
}
export function genItem(what, conf, cat, rnd = Math.random) {
  if (what === 'deuxmains') { const t = genTwoHands(cat, rnd, conf.key); return t && { ...t, key: catKey(what, cat) }; }
  const it = what === 'intervals' ? genInterval(conf, cat, rnd) : genChord(conf, cat, rnd);
  if (!it) return null;
  return { ...it, key: catKey(what, cat), midis: it.notes.map(midiOf).sort((a, b) => a - b) };
}

/* ------------------------------------------------------------------ */
/* Étape 8 : accords à deux portées et formules de main gauche          */
/* ------------------------------------------------------------------ */
// degrés diatoniques (do4 = 28) ; tonalités do, sol, fa, ré, si♭ majeur
const TK = {
  C: { l: 0, abc: 'C', name: 'do majeur', alt: [0, 0, 0, 0, 0, 0, 0] },
  G: { l: 4, abc: 'G', name: 'sol majeur', alt: [0, 0, 0, 1, 0, 0, 0] },
  F: { l: 3, abc: 'F', name: 'fa majeur', alt: [0, 0, 0, 0, 0, 0, -1] },
  D: { l: 1, abc: 'D', name: 'ré majeur', alt: [1, 0, 0, 1, 0, 0, 0] },
  Bb: { l: 6, abc: 'Bb', name: 'si♭ majeur', alt: [0, 0, -1, 0, 0, 0, -1] },
};
const ST7 = [0, 2, 4, 5, 7, 9, 11];
const tLet = d => ((d % 7) + 7) % 7;
const tMidi = (d, K) => (Math.floor(d / 7) + 1) * 12 + ST7[tLet(d)] + K.alt[tLet(d)];
const tAbc = d => { const o = Math.floor(d / 7), L = 'CDEFGAB'[tLet(d)]; return o >= 5 ? L.toLowerCase() + "'".repeat(o - 5) : L + ','.repeat(Math.max(0, 4 - o)); };
const tName = (d, K) => `${LETTERS[tLet(d)]}${K.alt[tLet(d)] === 1 ? '♯' : K.alt[tLet(d)] === -1 ? '♭' : ''}`;
const DEG2 = [['I', 0], ['IV', 3], ['V', 4], ['vi', 5], ['ii', 1]];
const QUALITY = { I: 'majeur', IV: 'majeur', V: 'majeur', vi: 'mineur', ii: 'mineur' };
/** Un accord à deux portées (basse et forme de la main droite) ou une mesure de formule de main gauche. */
export function genTwoHands(cat, rnd = Math.random, key = null) {
  // V12.2 : la tonalité de la série (réglage « Tonalité ») ; sans elle, do, sol ou fa au hasard (comme avant)
  const kk = TK[key] ? key : ['C', 'G', 'F'][Math.floor(rnd() * 3)];
  const K = TK[kk];
  const fl = K.alt.includes(-1);
  const [deg, off] = DEG2[Math.floor(rnd() * DEG2.length)];
  const r = K.l + off; // fondamentale (lettre, sans octave)
  const rootName = tName(r, K);
  const chordName = `${rootName} ${QUALITY[deg]} (${deg} en ${K.name})`;
  const triad = d0 => [d0, d0 + 2, d0 + 4];
  if (cat.type === 'spread' || cat.type === 'spread6') {
    // main droite : accord serré entre mi4 et sol5, renversement au hasard ; basse : fondamentale (ou tierce) mi2 – ré3
    let rh = null;
    for (let k = 0; k < 20 && !rh; k++) {
      const inv = Math.floor(rnd() * 3);
      const base = triad(28 + tLet(r));
      let ns = base.map((d, i) => (i < inv ? d + 7 : d)).sort((a, b) => a - b);
      while (ns[0] < 30) ns = ns.map(d => d + 7);
      while (ns[2] > 39) ns = ns.map(d => d - 7);
      if (ns[0] >= 30 && ns[2] <= 39) rh = ns;
    }
    const bassL = tLet(r + (cat.type === 'spread6' ? 2 : 0));
    let bass = 14 + bassL; // octave 2
    if (bass < 16) bass += 7; // pas sous mi2
    const midis = [tMidi(bass, K), ...rh.map(d => tMidi(d, K))];
    const abc = `X:1\nL:1/4\nK:${K.abc}\n%%score {RH | LH}\nV:RH clef=treble\nV:LH clef=bass\n[V:RH] [${rh.map(tAbc).join('')}]4 |]\n[V:LH] ${tAbc(bass)}4 |]`;
    return { kind: 'twohands', type: cat.type, judge: 'exact', flats: fl, keyAbc: K.abc, alt: K.alt, midis: midis.slice().sort((a, b) => a - b), abc, root: { l: tLet(r), a: K.alt[tLet(r)] }, bassL,
      text: `${chordName}${cat.type === 'spread6' ? ', la tierce à la basse' : ''}`, render: { staffwidth: 170, scale: 1.7 } };
  }
  // formules : main gauche, accord à l'octave 3 (do3 = 21)
  const r3 = 21 + tLet(r) - (tLet(r) > 4 ? 7 : 0); // fondamentale entre la2 et sol3
  let notes, abc;
  if (cat.type === 'alberti') {
    const [a, b, c] = triad(r3);
    notes = [a, c, b, c, a, c, b, c];
    abc = `X:1\nM:4/4\nL:1/8\nK:${K.abc} clef=bass\n${tAbc(a)}${tAbc(c)} ${tAbc(b)}${tAbc(c)} ${tAbc(a)}${tAbc(c)} ${tAbc(b)}${tAbc(c)} |]`;
  } else if (cat.type === 'valse') {
    const b0 = r3 - 7;
    const ch = [r3 + 2, r3 + 4];
    notes = [b0, ...ch, ...ch];
    abc = `X:1\nM:3/4\nL:1/4\nK:${K.abc} clef=bass\n${tAbc(b0)} [${ch.map(tAbc).join('')}] [${ch.map(tAbc).join('')}] |]`;
  } else {
    const b0 = r3 - 7;
    const seq = [b0, b0 + 4, b0 + 7, b0 + 9, b0 + 11, b0 + 9, b0 + 7, b0 + 4];
    notes = seq;
    abc = `X:1\nM:4/4\nL:1/8\nK:${K.abc} clef=bass\n${seq.slice(0, 4).map(tAbc).join('')} ${seq.slice(4).map(tAbc).join('')} |]`;
  }
  const midis = notes.map(d => tMidi(d, K));
  const pcs = [...new Set(midis.map(m => ((m % 12) + 12) % 12))].sort((x, y) => x - y);
  const FN = { alberti: 'basse d’Alberti', valse: 'valse', arpege: 'arpège' };
  return { kind: 'twohands', type: cat.type, judge: 'pcs', flats: fl, keyAbc: K.abc, alt: K.alt, midis, pcs, abc, root: { l: tLet(r), a: K.alt[tLet(r)] }, seq: midis,
    text: `${FN[cat.type]} sur l’accord de ${chordName}`, render: { staffwidth: 260, scale: 1.5 } };
}

/* ------------------------------------------------------------------ */
/* Ce qui t'a trompé : l'erreur, et le conseil de technique              */
/* ------------------------------------------------------------------ */
export const HINTS = {
  'sept-oct': 'Septième, pas octave : les deux notes sont de même nature (deux lignes, ou deux interlignes). L’octave relie une ligne et un interligne.',
  'oct-sept': 'Octave, pas septième : une ligne et un interligne (nature différente). La main s’ouvre de 1 à 5.',
  parite: 'Même nature (ligne et ligne, interligne et interligne) : tierce, quinte ou septième. Nature différente : seconde, quarte, sixte ou octave.',
  taille: 'Compte les lignes sautées : tierce, lignes voisines ; quinte, une ligne sautée ; septième, deux. Un intervalle pair, c’est l’impair d’en dessous plus un cran.',
  octave: 'La bonne forme, à la mauvaise octave : lis d’abord la note d’appui (repères : do central, sol3 en clé de sol, fa2 en clé de fa).',
  appui: 'La note d’appui était fausse : lis d’abord la note du bas, puis la forme.',
  sens: 'Lis le sens : la seconde note monte-t-elle ou descend-elle ?',
  alter: 'Pas d’altération ici : la forme se joue sur les touches blanches.',
  qualite: 'La bonne taille, mais pas la bonne touche : vérifie l’altération.',
  renv: 'Il y a un trou dans la pile (une quarte) : c’est un renversement. La fondamentale est la note juste au-dessus du trou.',
  fond: 'Trois notes de même nature, voisines : état fondamental. La note du bas est la fondamentale.',
  sept: 'Deux notes collées (une seconde) : accord de septième renversé. La fondamentale est la note du haut des deux.',
  disposition: 'Les bonnes notes, pas la bonne disposition : joue ce qui est écrit, du bas vers le haut.',
  incomplet: 'Pose toutes les notes d’un seul geste, sans les chercher une à une.',
  note: 'Une note de l’accord était fausse : lis la note du bas, puis la forme (trois notes empilées, ou un trou), sans relire chaque note.',
  basse: 'Lis d’abord la basse, sur la portée du bas ; puis la forme de la main droite.',
  basse6: 'La basse est ici la tierce : la fondamentale se lit dans la forme de la main droite (la note du bas si les trois sont empilées, sinon juste au-dessus du trou).',
  formule: 'Regroupe les notes de la mesure : elles forment un accord. Empile-les en tierces ; la note du bas de la pile est la fondamentale. Joue cet accord plaqué.',
  tard: 'Trop tard : réponds dès que la forme est cachée, même si tu doutes. Le doute fait partie de l’exercice.',
};
const HINT_SHORT = {
  'sept-oct': 'septième jouée comme une octave', 'oct-sept': 'octave jouée comme une septième', parite: 'intervalle pair et impair confondus',
  taille: 'taille d’intervalle', octave: 'bonne forme, mauvaise octave', appui: 'note d’appui fausse', sens: 'sens de l’intervalle',
  alter: 'touche noire en trop', qualite: 'altération', renv: 'renversement lu comme un état fondamental', fond: 'état fondamental mal lu',
  sept: 'septième renversée', note: 'une note de l’accord', basse: 'basse mal lue', basse6: 'tierce à la basse', formule: 'accord de la formule', disposition: 'disposition de l’accord', incomplet: 'accord incomplet', tard: 'réponse trop tardive',
};
/** Taille approchée d'un écart en demi-tons (sans l'orthographe des notes jouées). */
export function sizeOfSemis(d) {
  const a = Math.abs(d);
  if (a === 0) return 1;
  if (a <= 2) return 2;
  if (a <= 4) return 3;
  if (a === 5) return 4;
  if (a === 6) return 4.5;
  if (a === 7) return 5;
  if (a <= 9) return 6;
  if (a <= 11) return 7;
  if (a === 12) return 8;
  return 9;
}
const isBlackKey = m => [1, 3, 6, 8, 10].includes(((m % 12) + 12) % 12);
/** Classe une réponse jouée fausse (notes jouées, dans l'ordre). */
export function diagnosePlayed(it, played, conf = {}) {
  const P = [...new Set(played)].sort((a, b) => a - b);
  const E = it.midis;
  if (!played.length) return 'tard';
  if (it.kind === 'twohands') {
    if (it.judge === 'pcs') return 'formule';
    if (P.length < E.length) return 'incomplet';
    const pcOf = m => ((m % 12) + 12) % 12;
    if (pcOf(P[0]) !== pcOf(E[0])) return it.type === 'spread6' ? 'basse6' : 'basse';
    return 'note';
  }
  if (it.kind === 'intervals') {
    if (P.length < 2) return 'incomplet';
    const [e0, e1] = E, d = e1 - e0;
    const [p0, p1] = [P[0], P[P.length - 1]], pd = p1 - p0;
    if (pd === d && (p0 - e0) % 12 === 0 && p0 !== e0) return 'octave';
    if (!it.harm) {
      const first = midiOf(it.order[0]), second = midiOf(it.order[1]);
      if (played[0] === first && played[1] != null && played[1] - first === -(second - first)) return 'sens';
    }
    if (p0 !== e0 && p1 !== e1) return 'appui';
    const ps = sizeOfSemis(pd);
    if (it.size === 7 && ps === 8) return 'sept-oct';
    if (it.size === 8 && ps === 7) return 'oct-sept';
    if (ps === it.size) return !conf.acc && P.some(isBlackKey) ? 'alter' : 'qualite';
    if (Number.isInteger(ps) && ps % 2 !== it.size % 2) return 'parite';
    return 'taille';
  }
  // accords
  if (P.length < E.length) return 'incomplet';
  const pcs = a => [...new Set(a.map(m => ((m % 12) + 12) % 12))].sort((x, y) => x - y).join(',');
  const rootPc = ((midiOf({ ...it.root, oct: 4 }) % 12) + 12) % 12;
  if (pcs(P) === pcs(E)) {
    const shift = P[0] - E[0];
    if (shift % 12 === 0 && P.length === E.length && P.every((m, i) => m - E[i] === shift)) return 'octave';
    if (it.inv > 0 && ((P[0] % 12) + 12) % 12 === rootPc) return 'renv';
    if (it.inv === 0 && ((P[0] % 12) + 12) % 12 !== rootPc) return 'fond';
    return 'disposition';
  }
  // la lecture classique d'un renversement : des tierces empilées sur la note du bas, comme un état fondamental
  const dia = n => n.oct * 7 + n.l;
  const fromDia = d => ({ l: ((d % 7) + 7) % 7, oct: Math.floor(d / 7), a: 0 });
  const b = it.notes[0];
  const stack = [0, 2, 4, ...(it.type === '7' ? [6] : [])].map(k => (k ? midiOf(fromDia(dia(b) + k)) : midiOf(b)));
  if (it.inv > 0 && pcs(P) === pcs(stack)) return it.type === '7' ? 'sept' : 'renv';
  const missing = E.filter(m => !P.includes(m)), extra = P.filter(m => !E.includes(m));
  if (missing.length === 1 && extra.length === 1) return !conf.acc && isBlackKey(extra[0]) && !isBlackKey(missing[0]) ? 'alter' : 'note';
  if (it.type === '7' && it.inv > 0) return 'sept';
  return it.inv > 0 ? 'renv' : 'fond';
}
/** Classe une réponse fausse donnée par un bouton (taille de l'intervalle, ou lettre de la fondamentale). */
export function diagnoseButton(it, value) {
  if (it.kind === 'twohands') return it.judge === 'pcs' ? 'formule' : it.type === 'spread6' && value === it.bassL ? 'basse6' : 'basse';
  if (it.kind === 'intervals') {
    if (it.size === 7 && value === 8) return 'sept-oct';
    if (it.size === 8 && value === 7) return 'oct-sept';
    if (value % 2 !== it.size % 2) return 'parite';
    return 'taille';
  }
  if (it.type === '7' && it.inv > 0) return 'sept';
  const bassLetter = it.notes[0].l;
  if (it.inv > 0 && value === bassLetter) return 'renv';
  return it.inv > 0 ? 'renv' : 'fond';
}
/** La bonne réponse, en mots. */
export function answerText(it) {
  if (it.kind === 'twohands') return it.text;
  const notes = it.order.map(nameOf).join(' – ');
  if (it.kind === 'intervals') return `${notes} : une ${IV_NAMES[it.size]}${it.harm ? '' : midiOf(it.order[1]) > midiOf(it.order[0]) ? ' montante' : ' descendante'}`;
  const root = `${LETTERS[it.root.l]}${it.root.a === 1 ? '♯' : it.root.a === -1 ? '♭' : ''}`;
  return `${notes} : ${root}${it.type === '7' ? '7' : ' ' + TYPE_ONE[it.type]}, ${INV_NAMES[it.inv]}`;
}

/* ------------------------------------------------------------------ */
/* Le widget                                                            */
/* ------------------------------------------------------------------ */
const TITLES = { intervals: 'Coup d’œil · intervalles', chords: 'Coup d’œil · accords', deuxmains: 'Coup d’œil · deux mains et formules' };
const SUBS = { intervals: 'la forme s’affiche un instant, puis se cache : joue-la', chords: 'l’accord s’affiche un instant, puis se cache : pose-le d’un geste',
  deuxmains: 'un accord à deux portées ou une mesure de main gauche : joue l’accord' };

/* V12.1 : la difficulté en niveaux (chacun ajoute une chose au précédent), et le temps d'affichage au choix. */
export const GLANCE_LEVELS = {
  intervals: [
    { d: 'De la seconde à la quinte, l’une après l’autre.', conf: { sizes: '2-5', mode: 'mel', acc: false } },
    { d: 'De la seconde à la quinte, l’une après l’autre ou ensemble.', conf: { sizes: '2-5', mode: 'both', acc: false } },
    { d: 'Jusqu’à l’octave, l’une après l’autre ou ensemble.', conf: { sizes: '2-8', mode: 'both', acc: false } },
    { d: 'Jusqu’à l’octave, avec des dièses et des bémols.', conf: { sizes: '2-8', mode: 'both', acc: true } },
  ],
  chords: [
    { d: 'Accords majeurs, mineurs et diminués, à l’état fondamental.', conf: { inv: '0', sev: false, acc: false } },
    { d: 'Les mêmes, avec leurs renversements.', conf: { inv: 'all', sev: false, acc: false } },
    { d: 'Avec la septième de dominante et ses renversements.', conf: { inv: 'all', sev: true, acc: false } },
    { d: 'Avec des dièses et des bémols.', conf: { inv: 'all', sev: true, acc: true } },
  ],
  deuxmains: [
    { d: 'Accords à deux portées : la basse, puis la forme de la main droite.', conf: { types: ['spread'] } },
    { d: 'Accords à deux portées, aussi avec la tierce à la basse.', conf: { types: ['spread', 'spread6'] } },
    { d: 'Accords à deux portées et formules de main gauche (Alberti, valse, arpège) : de la formule, joue l’accord.', conf: { types: ['spread', 'spread6', 'alberti', 'valse', 'arpege'] } },
  ],
};
export const SHOW_OPTS = [
  { v: 'auto', l: 'Auto', t: 'Le temps s’adapte : plus court quand tu réussis, plus long après une erreur' },
  { v: 500, l: '0,5 s' }, { v: 1000, l: '1 s' }, { v: 1500, l: '1,5 s' }, { v: 2000, l: '2 s' }, { v: 3000, l: '3 s' },
  { v: 'free', l: 'Libre', t: 'La forme reste affichée jusqu’à ta réponse' },
];
/** La configuration d'après les réglages : le niveau (1 à 4), et la clé (intervalles) ou la main (accords). */
export function confFor(what, level, clef = 'both') {
  const Ls = GLANCE_LEVELS[what];
  const L = Ls[Math.max(0, Math.min(Ls.length - 1, (level || Ls.length) - 1))].conf;
  if (what === 'intervals') return { clef, ...L };
  if (what === 'chords') return { hand: clef, ...L };
  return { ...L };
}
/** Une forme jouée est-elle juste ? (toutes ses notes, à la bonne octave ; les formules : l'accord, dans n'importe quelle position) */
export function matches(it, notes) {
  const P = [...new Set(notes)].sort((a, b) => a - b);
  const pcsOf = a => [...new Set(a.map(x => ((x % 12) + 12) % 12))].sort((x, y) => x - y).join(',');
  return it.judge === 'pcs' ? pcsOf(notes) === it.pcs.join(',') : P.length === it.midis.length && P.every((m, i) => m === it.midis[i]);
}
/**
 * V12.1 : ce que tu as joué, écrit sous la forme attendue (notes justes en vert, fausses en rouge). Renvoie { abc,
 * colors, colorsLow } pour renderAbcInto (lect-ui.js), ou null.
 */
export function playedView(it, played) {
  if (!played.length) return null;
  const flats = !!(it.flats || (it.notes || []).some(n => n.a === -1));
  const E = new Set(it.midis), Epc = new Set(it.midis.map(m => ((m % 12) + 12) % 12));
  const col = m => ((it.judge === 'pcs' ? Epc.has(((m % 12) + 12) % 12) : E.has(m)) ? OK : BAD);
  const P = [...new Set(played)].sort((a, b) => a - b);
  const key = { keyAbc: it.keyAbc || 'C', alt: it.alt || [0, 0, 0, 0, 0, 0, 0], flats, showMeter: false };
  if (it.kind === 'twohands' && it.judge === 'exact') {
    const rh = P.filter(m => m >= 60), lh = P.filter(m => m < 60);
    const abc = `X:1\nM:none\nL:1/8\nK:${key.keyAbc}\n%%score {RH | LH}\nV:RH clef=treble\nV:LH clef=bass\n`
      + `[V:RH] ${voiceBody([{ ms: rh, d: 4 }], { alt: key.alt, flats })}\n[V:LH] ${voiceBody([{ ms: lh, d: 4 }], { alt: key.alt, flats })}`;
    return { abc, colors: rh.length ? [rh.map(col)] : [], colorsLow: lh.length ? [lh.map(col)] : [] };
  }
  const clef = it.clef || (P[0] < 60 ? 'bass' : 'treble');
  if (it.kind === 'intervals' && !it.harm) {
    // l'une après l'autre : dans l'ordre joué ; juste si c'est la note écrite à cette place
    const seq = played.slice(0, 4);
    const want = it.order.map(midiOf);
    const durs = [[4], [2, 2], [2, 1, 1], [1, 1, 1, 1]][seq.length - 1];
    return { abc: staffAbc(seq.map((m, i) => ({ ms: [m], d: durs[i] })), { clef, ...key }), colors: seq.map((m, i) => (m === want[i] ? OK : BAD)) };
  }
  return { abc: staffAbc([{ ms: P, d: 4 }], { clef, ...key }), colors: [P.map(col)] };
}

/**
 * opts : { what: 'intervals' | 'chords' | 'deuxmains', conf (sinon : les réglages), stage (id de l'étape), bare, title,
 * record (false : le résultat n'est pas enregistré, le bilan s'en charge), fixedStart (départ à 1,5 s : le bilan),
 * onFinish(res, { validated }) }
 */
export function mountGlance(el, opts = {}) {
  const what = ['chords', 'deuxmains'].includes(opts.what) ? opts.what : 'intervals';
  const S = opts.stage ? stageById(opts.stage) : null;
  const frame = h('div', { class: 'w-frame notespeed glance' + (what === 'deuxmains' ? ' gl-two' : '') + (opts.bare ? ' ns-bare' : '') });
  const body = h('div', { class: 'w-body' });
  if (!opts.bare) frame.append(h('div', { class: 'w-head' }, h('span', { class: 'w-title' }, opts.title || TITLES[what]), h('span', { class: 'w-sub' }, SUBS[what])));
  frame.append(body);
  el.append(frame);

  /* ---------- les réglages (V12.1) : difficulté, clé ou main, temps d'affichage ---------- */
  const SK = `ui.lect.glance.${what}`;
  const setLevel = opts.conf ? null : segSetting({ label: 'Difficulté', key: `${SK}.level`, def: 3,
    options: GLANCE_LEVELS[what].map((x, i) => ({ v: i + 1, l: String(i + 1), t: x.d })), onChange: () => renderIdle() });
  const setClef = opts.conf || what === 'deuxmains' ? null : segSetting({ label: what === 'intervals' ? 'Clé' : 'Main', key: `${SK}.clef`, def: 'both',
    options: what === 'intervals' ? [{ v: 'treble', l: 'Sol' }, { v: 'bass', l: 'Fa' }, { v: 'both', l: 'Les deux' }] : [{ v: 'rh', l: 'Droite' }, { v: 'lh', l: 'Gauche' }, { v: 'both', l: 'Les deux' }],
    onChange: () => renderIdle() });
  const setShow = segSetting({ label: 'Affichage', key: `${SK}.show`, def: 'auto', options: SHOW_OPTS, onChange: () => renderIdle() });
  // V12.2 : à deux mains, une seule tonalité pour la minute (do majeur d'office)
  const setKey = !opts.conf && what === 'deuxmains' ? keySetting(() => renderIdle()) : null;
  const confNow = (k = null) => opts.conf || { ...confFor(what, setLevel.get(), setClef ? setClef.get() : 'both'), ...(setKey ? { key: k || (setKey.get() === 'serie' ? null : setKey.get()) } : {}) };
  let conf = confNow();

  /* ---------- avant de commencer ---------- */
  const info = h('p', { class: 'small ns-info' });
  const modeBox = h('div', { class: 'gl-mode' });
  const startBtn = h('button', { class: 'btn primary', type: 'button' }, 'Commencer (1 minute)');
  const settings = h('div', { class: 'lr-settings' }, ...[setLevel?.el, setClef?.el, setKey?.el, setShow.el].filter(Boolean));
  const idle = h('div', { class: 'ns-idle' }, settings, info, modeBox, h('div', { class: 'btn-row' }, startBtn));
  const input = () => (midi.status === 'ready' ? 'midi' : answerMode());
  const showTxt = v => (v === 'auto' ? `Premier affichage : <b>${secTxt(opts.fixedStart ? EXP_START : startExposure(what))}</b> ; il raccourcit quand tu réussis, s’allonge après une erreur.`
    : v === 'free' ? 'La forme reste affichée jusqu’à ta réponse : prends le temps de la lire en forme.'
      : `Chaque forme reste affichée <b>${secTxt(v)}</b>.`);
  const renderIdle = () => {
    conf = confNow();
    const crit = S && S.crit && S.crit[0];
    const st = S ? stageStatus(S.id) : null;
    const lv = setLevel ? GLANCE_LEVELS[what][setLevel.get() - 1].d : what === 'intervals' ? 'De la seconde à l’octave, l’une après l’autre ou ensemble.' : 'Accords de trois sons et septième de dominante.';
    const where = what === 'intervals' ? { treble: ' En clé de sol.', bass: ' En clé de fa.', both: ' Dans les deux clés.' }[conf.clef] || ''
      : what === 'chords' ? { rh: ' À la main droite (clé de sol).', lh: ' À la main gauche (clé de fa).', both: ' À une main ou à l’autre.' }[conf.hand] || ''
        : setKey ? (setKey.get() === 'serie' ? ' Une tonalité tirée au début, la même toute la minute.' : ` Toute la minute en ${KEY_NAMES[setKey.get()] || 'do majeur'}.`) : '';
    info.innerHTML = `${esc(lv)}${where} ${showTxt(setShow.get())} Après une erreur, l’appli s’arrête et te montre ce que tu as joué.`
      + (crit && st && !st.done ? ` Critère de l’étape : ${esc(crit.text)} (${st.parts[0].have} jour${st.parts[0].have > 1 ? 's' : ''} sur ${st.parts[0].need}).` : '');
    modeBox.innerHTML = '';
    if (midi.status === 'ready') { modeBox.append(h('p', { class: 'small muted' }, 'Piano branché : joue chaque forme, toutes ses notes, à la bonne octave.')); return; }
    const seg = h('div', { class: 'seg', role: 'group', 'aria-label': 'Façon de répondre' });
    const phone = isPhone();
    const choices = [['buttons', what === 'intervals' ? 'Boutons (la taille)' : 'Boutons (la fondamentale)'], ['screen', 'Clavier à l’écran']];
    for (const [v, l] of phone ? choices.reverse() : choices) {
      const b = h('button', { type: 'button', class: input() === v ? 'on' : '' }, l);
      b.addEventListener('click', () => { setAnswerMode(v); renderIdle(); });
      seg.append(b);
    }
    // V13 : au téléphone, le clavier d'abord : trouver les touches entraîne la lecture comme au piano
    modeBox.append(h('label', { class: 'field inline' }, phone ? 'Réponse' : 'Sans piano', seg),
      h('p', { class: 'small muted' }, phone ? 'Au clavier, tu trouves les touches à la bonne octave, comme au piano ; aux boutons, tu nommes seulement.' : opts.noPath ? 'Sans piano, ça entraîne l’œil ; au piano, la main apprend la forme en même temps.' : 'Sans piano, ça entraîne l’œil ; l’étape se valide au piano.'));
  };

  /* ---------- pendant la minute ---------- */
  const timeBar = h('div', { class: 'progress ns-time' }, h('i'));
  const counter = h('div', { class: 'ns-count' });
  const expo = h('div', { class: 'gl-exp small muted' });
  const stopBtn = h('button', { class: 'btn ghost sm', type: 'button' }, 'Arrêter');
  const staffHost = h('div', { class: 'gl-staff' });
  const cache = h('div', { class: 'gl-cache ready', 'aria-hidden': 'true' });
  const box = h('div', { class: 'ns-staff gl-box', 'aria-live': 'polite' }, staffHost, cache);
  const fb = h('div', { class: 'ns-fb' });
  // V12.1 : l'erreur montrée (ce que tu as joué, le clavier) ; on continue en rejouant la forme juste, ou d'un toucher
  const revPlayed = h('div', { class: 'lr-played' });
  const revKbd = h('div');
  const revNote = h('p', { class: 'small muted lr-note' });
  const listenBtn = h('button', { class: 'btn sm', type: 'button' }, 'Écouter la forme');
  const contBtn = h('button', { class: 'btn primary sm', type: 'button' }, 'Continuer');
  const revBox = h('div', { class: 'lr-review', hidden: true }, revPlayed, revKbd, revNote, h('div', { class: 'btn-row lr-actions' }, listenBtn, contBtn));
  const inputHost = h('div', { class: 'ns-input' });
  const stage = h('div', { class: 'ns-stage', hidden: true }, h('div', { class: 'ns-top' }, counter, h('div', { class: 'gl-topr' }, expo, stopBtn)), timeBar, box, fb, revBox, inputHost);
  const results = h('div', { class: 'ns-results', hidden: true });
  body.append(idle, stage, results);

  let running = false, cur = null, phase = 'idle', T = EXP_START, sPhase = 'fast', t0 = 0, raf = 0, timers = [], offMidi = null;
  let shownAt = 0, maskedAt = 0, attempt = null, attemptTimer = 0, deadline = 0, session = null, stats = {}, mode = 'buttons', curT = 0;
  let show = 'auto', pauseAt = 0, rAttempt = null, rTimer = 0;
  const later = (fn, ms) => { const t = setTimeout(fn, ms); timers.push(t); return t; };

  const draw = it => {
    staffHost.innerHTML = '';
    const div = h('div');
    staffHost.append(div);
    const ro = it.render || { staffwidth: 170, scale: 2 };
    try { window.ABCJS.renderAbc(div, it.abc || itemAbc(it), { staffwidth: ro.staffwidth, scale: ro.scale, paddingtop: 0, paddingbottom: 0, paddingleft: 0, paddingright: 0, add_classes: true }); }
    catch (e) { div.textContent = it.text || it.order.map(nameOf).join(' – '); }
  };
  const playShape = it => {
    if (!audio.ready) return;
    const t = audio.now() + 0.03;
    if (it.seq) { it.seq.forEach((m, i) => { const v = audio.noteOn(m, 60, t + i * 0.2); audio.noteOff(v, t + i * 0.2 + 0.19); }); return; }
    if (it.harm || it.kind === 'twohands') it.midis.forEach(m => { const v = audio.noteOn(m, 62, t); audio.noteOff(v, t + 0.9); });
    else it.order.map(midiOf).forEach((m, i) => { const v = audio.noteOn(m, 64, t + i * 0.38); audio.noteOff(v, t + i * 0.38 + 0.36); });
  };
  const expoText = () => (show === 'auto' ? `affichage : ${Math.round(T)} ms` : show === 'free' ? 'affichage libre' : `affichage fixe : ${secTxt(T)}`);
  const next = () => {
    if (!running) return;
    let it = null;
    const cats = categories(what, conf);
    for (let k = 0; k < 8 && !it; k++) it = genItem(what, conf, chooseCat(cats, stats, cur && cur.key, what));
    if (!it) { finish(false); return; }
    cur = it; curT = T; attempt = null; clearTimeout(attemptTimer); clearTimeout(deadline);
    fb.textContent = ''; fb.className = 'ns-fb';
    revBox.hidden = true;
    draw(it);
    phase = 'ready';
    cache.className = 'gl-cache ready'; cache.hidden = false;
    expo.textContent = expoText();
    later(() => requestAnimationFrame(() => {
      if (!running || cur !== it) return;
      cache.hidden = true; phase = 'show'; shownAt = performance.now(); maskedAt = 0;
      if (show === 'free') return; // libre : la forme reste jusqu'à la réponse
      later(() => requestAnimationFrame(() => {
        if (!running || cur !== it || phase !== 'show') return;
        cache.className = 'gl-cache masked'; cache.hidden = false; phase = 'masked'; maskedAt = performance.now();
        deadline = later(() => { if (running && cur === it && (phase === 'masked' || phase === 'show')) judge(false, 'tard', []); }, TIMEOUT_MS);
      }), Math.max(0, T - 8));
    }), READY_MS);
  };
  /** Une réponse : juste (l'élément suivant arrive) ou fausse (l'erreur est montrée, la minute s'arrête). */
  const judge = (ok, why = null, played = [], answered = null) => {
    if (!running || !cur || phase === 'fb' || phase === 'review') return;
    if (phase === 'show' && show !== 'free') { cache.className = 'gl-cache masked'; cache.hidden = false; maskedAt = performance.now(); }
    const it = cur;
    phase = 'fb';
    clearTimeout(attemptTimer); clearTimeout(deadline);
    const shown = Math.round((maskedAt || performance.now()) - shownAt);
    const rt = Math.round(performance.now() - shownAt);
    session.items.push({ key: it.key, ok, exp: Math.round(curT), shown, rt, why });
    const s = stats[it.key] || { n: 0, err: 0 };
    stats[it.key] = { n: s.n + 1, err: s.err + (ok ? 0 : 1) };
    if (!ok && why) session.why[why] = (session.why[why] || 0) + 1;
    // le temps d'affichage ne s'adapte qu'en « Auto » ; ailleurs, il reste celui que tu as choisi
    if (show === 'auto') { T = nextExposure(T, ok, sPhase); if (!ok) sPhase = 'track'; }
    const nOk = session.items.filter(x => x.ok).length;
    counter.innerHTML = `<b>${nOk}</b> juste${nOk > 1 ? 's' : ''} · ${session.items.length - nOk} erreur${session.items.length - nOk > 1 ? 's' : ''}`;
    if (ok) {
      fb.textContent = '✓'; fb.className = 'ns-fb ok';
      if (mode !== 'midi') playShape(it);
      later(next, mode === 'midi' ? 380 : 650);
    } else review(it, why, played, answered);
  };
  /* ---------- V12.1 : montrer l'erreur ---------- */
  const flatsOf = it => !!(it.flats || (it.notes || []).some(n => n.a === -1));
  const btnText = (it, v) => (it.kind === 'intervals' ? `une ${IV_NAMES[v]}` : `la fondamentale ${LETTERS[v]}`);
  const showPlayed = (it, played) => {
    const pv = playedView(it, played);
    revPlayed.innerHTML = '';
    if (pv) {
      revPlayed.append(h('div', { class: 'lr-cap small' }, played === cur?.lastTry ? 'Ton nouvel essai' : 'Tu as joué'));
      const host = h('div', { class: 'lr-staff' });
      revPlayed.append(host);
      renderAbcInto(host, pv.abc, { staffwidth: it.kind === 'twohands' ? 150 : 120, scale: 1.45, colors: pv.colors, colorsLow: pv.colorsLow });
    }
    revKbd.replaceChildren(compareKeyboard(it.midis, mode === 'buttons' ? [] : played, { flats: flatsOf(it), pcs: it.judge === 'pcs' }));
  };
  const review = (it, why, played, answered) => {
    phase = 'review'; pauseAt = performance.now();
    rAttempt = null; clearTimeout(rTimer);
    cache.hidden = true; // la forme revient
    const names = played.map(m => noteFr(m, flatsOf(it))).join(', ');
    fb.className = 'ns-fb bad gl-why';
    fb.innerHTML = `C’était <b>${esc(answerText(it))}</b>.`
      + (answered != null ? ` Tu as répondu ${esc(btnText(it, answered))}.` : played.length ? ` Tu as joué ${esc(names)}.` : ' Pas de réponse à temps.')
      + (HINTS[why] ? `<br><span class="gl-hint">${esc(HINTS[why])}</span>` : '');
    showPlayed(it, played);
    revNote.textContent = mode === 'buttons' ? 'La minute est en pause. Regarde la forme, puis continue.'
      : 'La minute est en pause. Rejoue la forme juste pour continuer, ou touche « Continuer ».';
    revBox.hidden = false;
    playShape(it);
  };
  const resume = () => {
    if (!running || phase !== 'review') return;
    clearTimeout(rTimer); rAttempt = null;
    t0 += performance.now() - pauseAt; // la pause ne compte pas dans la minute
    revBox.hidden = true;
    if (dur() - (performance.now() - t0) / 1000 <= 0) { finish(true); return; }
    next();
  };
  const reviewNote = m => {
    if (mode === 'buttons' || !cur) return;
    if (!rAttempt) {
      rAttempt = [];
      const win = cur.kind === 'chords' || cur.kind === 'twohands' ? WINDOW.chord : cur.harm ? WINDOW.harm : WINDOW.mel;
      rTimer = later(settleReview, win);
    }
    rAttempt.push(m);
    if (cur.judge === 'pcs' ? new Set(rAttempt.map(x => ((x % 12) + 12) % 12)).size >= cur.pcs.length : new Set(rAttempt).size >= cur.midis.length) settleReview();
  };
  const settleReview = () => {
    clearTimeout(rTimer);
    const notes = rAttempt || [];
    rAttempt = null;
    if (!running || phase !== 'review' || !notes.length) return;
    if (matches(cur, notes)) {
      fb.className = 'ns-fb ok'; fb.textContent = '✓ C’est ça.';
      phase = 'review-ok';
      later(() => { phase = 'review'; resume(); }, 450);
      return;
    }
    cur.lastTry = notes;
    showPlayed(cur, notes);
  };
  const onNote = m => {
    if (!running || !cur || mode === 'buttons') return;
    if (phase === 'review') { reviewNote(m); return; }
    if (phase !== 'show' && phase !== 'masked') return;
    if (!attempt) {
      attempt = { notes: [], t: performance.now() };
      const win = cur.kind === 'chords' || cur.kind === 'twohands' ? WINDOW.chord : cur.harm ? WINDOW.harm : WINDOW.mel;
      attemptTimer = later(() => settle(), win);
    }
    attempt.notes.push(m);
    if (cur.judge === 'pcs' ? new Set(attempt.notes.map(x => ((x % 12) + 12) % 12)).size >= cur.pcs.length : new Set(attempt.notes).size >= cur.midis.length) settle();
  };
  const settle = () => {
    if (!cur || !attempt || phase === 'fb' || phase === 'review') return;
    const ok = matches(cur, attempt.notes);
    judge(ok, ok ? null : diagnosePlayed(cur, attempt.notes, conf), attempt.notes);
  };
  const onButton = v => {
    if (!running || !cur || (phase !== 'show' && phase !== 'masked')) return;
    const ok = cur.kind === 'intervals' ? v === cur.size : v === cur.root.l;
    judge(ok, ok ? null : diagnoseButton(cur, v), [], ok ? null : v);
  };
  const buildInput = () => {
    inputHost.innerHTML = '';
    if (mode === 'midi') return;
    if (mode === 'buttons') {
      const grid = h('div', { class: 'ns-names gl-btns' });
      const vals = what === 'intervals' ? [2, 3, 4, 5, 6, 7, 8] : [0, 1, 2, 3, 4, 5, 6];
      const lab = v => (what === 'intervals' ? { 2: '2de', 3: '3ce', 4: '4te', 5: '5te', 6: '6te', 7: '7e', 8: '8ve' }[v] : LETTERS[v]);
      for (const v of vals) {
        const b = h('button', { class: 'btn', type: 'button', 'aria-label': what === 'intervals' ? IV_NAMES[v] : `fondamentale ${LETTERS[v]}` }, lab(v));
        b.addEventListener('click', () => onButton(v));
        grid.append(b);
      }
      inputHost.append(h('p', { class: 'small muted gl-ask' }, what === 'intervals' ? 'Quelle taille ?' : 'Quelle fondamentale ?'), grid);
      return;
    }
    const lh = conf.clef === 'bass' || conf.hand === 'lh', both = conf.clef === 'both' || conf.hand === 'both' || what === 'deuxmains';
    // V13 : au téléphone, juste le registre des formes (do3–la4 en clé de sol, mi1–do3 en clé de fa ; deux claviers pour les deux portées)
    const [lo, hi] = isPhone() ? (what === 'deuxmains' ? [36, 81] : lh ? [40, 60] : both ? [40, 81] : [60, 81]) : lh ? [40, 62] : both ? [40, 84] : [59, 84];
    inputHost.append(screenKeyboard({ lo, hi, height: 96 }));
  };
  const start = async () => {
    if (running) return;
    try { await audio.ensure(); } catch (e) { /* le son n'est pas indispensable */ }
    mode = input();
    conf = confNow(setKey ? seriesKey(setKey.get()) : null);
    show = setShow.get();
    T = show === 'auto' ? (opts.fixedStart ? EXP_START : startExposure(what)) : show === 'free' ? 0 : show;
    sPhase = 'fast';
    session = { items: [], why: {}, mode, T0: T, show };
    stats = catStats(what);
    running = true;
    idle.hidden = true; results.hidden = true; stage.hidden = false; revBox.hidden = true;
    phoneFocus(stage);
    buildInput();
    counter.textContent = 'Prêt…';
    offMidi = midi.on('noteon', ev => onNote(ev.note));
    let k = 3;
    staffHost.innerHTML = `<div class="ns-go">${k}</div>`;
    cache.hidden = true;
    const tick = () => {
      k--;
      if (!running) return;
      if (k > 0) { staffHost.innerHTML = `<div class="ns-go">${k}</div>`; later(tick, 700); return; }
      t0 = performance.now();
      counter.innerHTML = '<b>0</b> juste · 0 erreur';
      next();
      const frameFn = () => {
        if (!running) return;
        // pendant qu'une erreur est montrée, la minute est en pause
        const now = phase === 'review' || phase === 'review-ok' ? pauseAt : performance.now();
        const left = Math.max(0, dur() - (now - t0) / 1000);
        timeBar.firstChild.style.width = `${left / dur() * 100}%`;
        timeBar.classList.toggle('low', left < 10);
        // la minute finit quand elle est écoulée et que la forme en cours a reçu sa réponse
        if (left <= 0 && phase === 'fb') { finish(true); return; }
        raf = requestAnimationFrame(frameFn);
      };
      raf = requestAnimationFrame(frameFn);
    };
    later(tick, 700);
  };
  const stop = () => {
    running = false;
    cancelAnimationFrame(raf);
    timers.forEach(clearTimeout); timers = [];
    offMidi?.(); offMidi = null;
    cur = null; phase = 'idle';
    revBox.hidden = true;
  };
  const finish = complete => {
    const elapsed = Math.min(dur() + 6, ((phase === 'review' ? pauseAt : performance.now()) - t0) / 1000);
    stop();
    stage.hidden = true; idle.hidden = false;
    if (!session || elapsed < Math.min(20, dur()) || session.items.length < 4) { results.hidden = true; renderIdle(); return; }
    const items = session.items;
    const ok = items.filter(x => x.ok).length;
    // « ton coup d'œil » ne se mesure qu'en « Auto » (l'escalier) ; un temps choisi n'en dit rien
    const thr = session.show === 'auto' ? thresholdOf(items) : null;
    const res = {
      kind: 'glance', what, key: confKey(conf), input: session.mode, n: items.length, ok, acc: ok / items.length, thr, show: session.show,
      npm: Math.round(ok * 60 / Math.max(20, elapsed)), dur: Math.round(elapsed), why: session.why,
    };
    if (thr) saveExposure(what, thr);
    saveCatStats(what, stats);
    const min = Math.max(1, Math.round(elapsed / 60));
    if (session.mode === 'midi') logActivity('lecture', min); else logAway('lecture', min);
    const { validated } = opts.record === false ? { validated: [] } : recordRun(res, { stage: opts.stage || null });
    showResults(res, validated, complete);
    opts.onFinish?.(res, { validated });
  };
  const showResults = (res, validated, complete) => {
    results.innerHTML = '';
    const auto = res.show === 'auto';
    results.append(h('h4', { class: 'an-sub' }, complete ? 'Résultat' : 'Résultat (minute interrompue)'), h('div', { class: 'an-grid' },
      auto ? h('div', { class: 'stat' }, h('div', { class: 'l' }, 'Ton coup d’œil'), h('div', { class: 'v' }, res.thr ? `${res.thr} ms` : '—'))
        : h('div', { class: 'stat' }, h('div', { class: 'l' }, 'Affichage'), h('div', { class: 'v' }, res.show === 'free' ? 'libre' : secTxt(res.show))),
      h('div', { class: 'stat' }, h('div', { class: 'l' }, 'Justesse'), h('div', { class: 'v' }, fmtPct(res.acc))),
      h('div', { class: 'stat' }, h('div', { class: 'l' }, 'Justes par minute'), h('div', { class: 'v' }, String(res.npm)))));
    // V11 (opts.noPath) : plus de parcours, donc ni critère ni étape ; la zone visée reste sur la courbe
    const S2 = opts.noPath ? null : S || (what === 'intervals' ? stageById('intervalles') : what === 'chords' ? stageById('accords') : stageById('deuxmains'));
    const goal = S2 && S2.crit ? S2.crit[0] : null;
    const lines = [];
    if (auto) {
      lines.push(`Ton coup d’œil, c’est le temps d’affichage auquel tu réussis environ 85 % des formes${res.n < MIN_ITEMS ? (opts.noPath ? ` (estimation fragile : ${res.n} réponses)` : ` (estimation fragile : ${res.n} réponses ; il en faut ${MIN_ITEMS} pour qu’une minute compte)`) : ''}.`);
      if (opts.noPath) lines.push(`Repère : ${THR[what]} ms ou moins, au piano.`);
    } else lines.push(res.acc >= 0.9 ? 'Presque tout juste : raccourcis l’affichage, ou monte d’un niveau.' : res.acc < 0.7 ? 'Beaucoup d’erreurs : allonge l’affichage, ou descends d’un niveau.' : 'En « Auto », le temps s’adapte à tes réussites et mesure ton coup d’œil.');
    if (goal) {
      const reached = goal.test({ ...res, at: Date.now() });
      lines.push(reached ? `Critère de l’étape atteint aujourd’hui (${esc(goal.text)}).`
        : res.input !== 'midi' ? 'Sans piano, la minute entraîne l’œil ; le critère de l’étape se compte au piano.'
          : `Critère de l’étape : ${esc(goal.text)}.`);
    }
    if (validated.length && !opts.noPath) lines.push(`<b>Étape validée : ${validated.map(id => esc(stageById(id).title.toLowerCase())).join(', ')}.</b>`);
    results.append(h('p', { class: 'small', html: lines.join(' ') }));
    const why = Object.entries(res.why || {}).sort((a, b) => b[1] - a[1]).slice(0, 2);
    if (why.length) {
      results.append(h('div', { class: 'gl-learn' }, h('p', { class: 'small mb-0' }, h('b', {}, 'Ce qui t’a trompé')),
        h('ul', { class: 'small' }, ...why.map(([k, n]) => h('li', {}, h('b', {}, `${HINT_SHORT[k] || k} (${n} fois)`), ' : ', HINTS[k] || '')))));
    }
    const slow = Object.entries(statsSummary(session.items)).filter(([, o]) => o.err).sort((a, b) => b[1].err - a[1].err).slice(0, 3);
    if (slow.length) results.append(h('p', { class: 'small muted' }, 'Ratées : ', h('b', {}, slow.map(([k]) => catLabel(k)).join(' ; ')), ' : elles reviendront plus souvent.'));
    const days = dailyMetrics(30).filter(d => d[what] != null);
    if (days.length >= 2) {
      results.append(lineChart({ values: days.map(d => d[what]), tips: days.map(d => `${d.day.split('-').reverse().join('/')} : ${d[what]} ms`), title: 'Ton coup d’œil, jour par jour (ms, plus bas = plus rapide ; en « Auto »)', yMin: 0, band: goal || opts.noPath ? [0, THR[what]] : null }));
    }
    results.hidden = false;
    renderIdle();
  };
  startBtn.addEventListener('click', start);
  stopBtn.addEventListener('click', () => finish(false));
  listenBtn.addEventListener('click', () => { if (cur) playShape(cur); });
  contBtn.addEventListener('click', () => resume());
  renderIdle();
  const offStatus = midi.on('status', () => { if (!running) renderIdle(); });
  // accès de test (automatisation)
  window.__glance = { get cur() { return cur; }, get phase() { return phase; }, get T() { return T; }, get running() { return running; }, get conf() { return conf; }, get show() { return show; }, midis: () => (cur ? cur.midis.slice() : []) };
  return () => { stop(); offStatus(); };
}
function statsSummary(items) {
  const o = {};
  for (const x of items) { const s = o[x.key] || { n: 0, err: 0 }; s.n++; if (!x.ok) s.err++; o[x.key] = s; }
  return o;
}
const NOTE_SHARP = ['do', 'do♯', 'ré', 'ré♯', 'mi', 'fa', 'fa♯', 'sol', 'sol♯', 'la', 'la♯', 'si'];
const NOTE_FLAT = ['do', 'ré♭', 'ré', 'mi♭', 'mi', 'fa', 'sol♭', 'sol', 'la♭', 'la', 'si♭', 'si'];
const noteFr = (m, flats) => `${(flats ? NOTE_FLAT : NOTE_SHARP)[((m % 12) + 12) % 12]}${Math.floor(m / 12) - 2}`;
