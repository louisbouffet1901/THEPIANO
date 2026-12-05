// Photo (V10, parcours « Lire par formes », exercice E5) : une mesure s'affiche deux secondes, puis se cache ; on la
// joue de mémoire. Les mesures sont faites de formes (gamme, arpège, broderie, saut, marche) : les retenir en formes,
// c'est ce que font les bons lecteurs, qui logent plus de notes dans la seconde d'avance de leurs yeux (Furneaux et
// Land 1999 : environ 4 notes chez les professionnels, 2 chez les amateurs). Après une réussite, une note de plus ;
// après un échec, une de moins. Le niveau où l'on oscille est « ton empan ».
// V12.1 : la longueur (Auto ou fixe), le temps d'affichage (1 à 5 s) et la clé se règlent ; après une erreur, la minute
// s'arrête : la mesure revient, la note manquée en rouge, et ce que tu as joué est écrit dessous ; on continue en
// rejouant la mesure juste, ou d'un toucher.
import { h, esc, fmtPct, noteNameFr } from './util.js';
import { midi } from './midi.js';
import { audio } from './audio.js';
import { keyboard } from './diagrams.js';
import { lineChart } from './charts.js';
import { logActivity, logAway } from './activity.js';
import { recordRun, startSpan, saveSpan, SPAN_START, dailyMetrics, stageById, stageStatus, SPAN_GOAL } from './readpath.js';
import { segSetting, secTxt, staffAbc, renderAbcInto, colorHeads, OK, BAD } from './lect-ui.js';

const DURATION = 60;
const dur = () => (typeof window !== 'undefined' && window.__photoDuration) || DURATION;
export const SHOW_MS = 2000; // le regard : deux secondes
const READY_MS = 500;
export const SPAN_MIN = 3, SPAN_MAX = 14;
const LAST_NOTE_MS = 3500; // fin de la réponse : 3,5 s sans nouvelle note
const NO_NOTE_MS = 6000;

/* ------------------------------------------------------------------ */
/* Les mesures : des formes enchaînées                                  */
/* ------------------------------------------------------------------ */
// Positions sur la portée en degrés (do4 = 28, comme dans tool-readdrill.js) ; do majeur, sans altération.
const STEP_ST = [0, 2, 4, 5, 7, 9, 11];
const L_ABC = 'CDEFGAB';
const NAMES = ['do', 'ré', 'mi', 'fa', 'sol', 'la', 'si'];
export const midiOfDia = d => (Math.floor(d / 7) + 1) * 12 + STEP_ST[((d % 7) + 7) % 7];
const nameOfDia = d => `${NAMES[((d % 7) + 7) % 7]}${Math.floor(d / 7) - 1}`;
function abcOfDia(d) {
  const oct = Math.floor(d / 7), L = L_ABC[((d % 7) + 7) % 7];
  return oct >= 5 ? L.toLowerCase() + "'".repeat(oct - 5) : L + ','.repeat(4 - oct);
}
// tessitures : clé de sol, ré4 – la5 (une ligne supplémentaire au plus) ; clé de fa, mi2 – do4
export const RANGE = { treble: [29, 40], bass: [16, 28] };
const CHUNKS = [
  { type: 'gamme', w: 3 }, { type: 'arpege', w: 3 }, { type: 'broderie', w: 1.5 }, { type: 'saut', w: 1.2 }, { type: 'repete', w: 0.7 }, { type: 'marche', w: 1.6 },
];
const pickW = (arr, rnd) => { let r = rnd() * arr.reduce((a, x) => a + x.w, 0); for (const x of arr) { r -= x.w; if (r <= 0) return x; } return arr[arr.length - 1]; };

/** Une mesure de n notes faite de formes ; `chunks` les décrit (pour le conseil après un échec). */
export function genPhoto(n, rnd = Math.random, { clef = 'treble' } = {}) {
  const [lo, hi] = RANGE[clef];
  for (let tries = 0; tries < 50; tries++) {
    const notes = [];
    const chunks = [];
    let d = lo + 2 + Math.floor(rnd() * (hi - lo - 3));
    let ok = true;
    let prev = null;
    while (notes.length < n && ok) {
      const left = n - notes.length;
      // une forme entière ou rien : à une ou deux notes de la fin, une note seule, un pas, un saut ou une note répétée
      const pool = left === 1 ? [{ type: 'note', w: 1 }] : left === 2 ? [{ type: 'saut', w: 1.2 }, { type: 'repete', w: 0.6 }, { type: 'pas', w: 1 }]
        : CHUNKS.filter(x => x.type !== 'marche' || (prev && prev.len <= left && prev.len >= 3 && prev.type !== 'marche'));
      const c = pickW(pool, rnd);
      let seq = [];
      const dir = rnd() < 0.5 ? 1 : -1;
      // départ de la forme : la note d'avant, un degré ou une tierce plus loin (pas pour la première)
      const start = notes.length ? d + (c.type === 'repete' ? 0 : [1, -1, 2, -2][Math.floor(rnd() * 4)]) : d;
      if (c.type === 'gamme') { const k = Math.min(left, 3 + Math.floor(rnd() * 3)); for (let i = 0; i < k; i++) seq.push(start + dir * i); }
      else if (c.type === 'arpege') { const k = Math.min(left, rnd() < 0.3 ? 4 : 3); for (let i = 0; i < k; i++) seq.push(start + dir * 2 * i); }
      else if (c.type === 'broderie') { seq = [start, start + dir, start].slice(0, Math.min(left, 3)); }
      else if (c.type === 'saut') { const s = 3 + Math.floor(rnd() * 3); seq = [start, start + dir * s].slice(0, Math.min(left, 2)); }
      else if (c.type === 'repete') { seq = [start, start].slice(0, Math.min(left, 2)); }
      else if (c.type === 'pas') { seq = [start, start + dir]; }
      else if (c.type === 'note') { seq = [start]; }
      else if (c.type === 'marche') {
        // une marche reprend le dessin de la forme d'avant, un ou deux degrés plus haut ou plus bas
        const shift = [1, -1, 2, -2][Math.floor(rnd() * 4)];
        seq = prev.seq.map(x => x + shift).slice(0, Math.min(left, prev.seq.length));
      }
      if (!seq.length || seq.some(x => x < lo || x > hi)) {
        // hors tessiture : on tente la direction opposée une fois, sinon on recommence
        if (c.type === 'marche') { ok = false; break; }
        const flipped = seq.map(x => start - (x - start));
        if (flipped.length && flipped.every(x => x >= lo && x <= hi)) seq = flipped; else { ok = false; break; }
      }
      // pas de note répétée par accident entre deux formes (sauf la forme « répétée »)
      if (notes.length && c.type !== 'repete' && seq[0] === notes[notes.length - 1]) { ok = false; break; }
      chunks.push({ type: c.type, from: notes.length, len: seq.length, dir: seq.length > 1 ? Math.sign(seq[seq.length - 1] - seq[0]) : 0 });
      notes.push(...seq);
      prev = { type: c.type, seq, len: seq.length };
      d = notes[notes.length - 1];
    }
    if (!ok || notes.length !== n) continue;
    if (Math.max(...notes) - Math.min(...notes) > 11) continue; // une mesure qui tient dans un regard : moins de deux octaves
    return { notes, chunks, clef, midis: notes.map(midiOfDia), abc: photoAbc(notes, clef) };
  }
  // repli : une gamme
  const notes = Array.from({ length: n }, (_, i) => RANGE[clef][0] + 2 + (i % 8));
  return { notes, chunks: [{ type: 'gamme', from: 0, len: n, dir: 1 }], clef, midis: notes.map(midiOfDia), abc: photoAbc(notes, clef) };
}
/** La partition : noires jusqu'à 4 notes, croches au-delà (une mesure de 4/4, deux au-delà de 8). */
export function photoAbc(notes, clef = 'treble') {
  const n = notes.length;
  let body;
  if (n <= 4) {
    body = notes.map(abcOfDia).join(' ') + ' z'.repeat(4 - n) + ' |]';
    return `X:1\nM:4/4\nL:1/4\nK:C clef=${clef}\n${body}`;
  }
  const bars = n <= 8 ? 1 : 2;
  const slots = bars * 8;
  const items = notes.map(abcOfDia).concat(Array(slots - n).fill('z'));
  const out = [];
  for (let b = 0; b < bars; b++) {
    const beats = [];
    for (let k = 0; k < 4; k++) beats.push(items.slice(b * 8 + k * 2, b * 8 + k * 2 + 2).join(''));
    out.push(beats.join(' '));
  }
  return `X:1\nM:4/4\nL:1/8\nK:C clef=${clef}\n${out.join(' | ')} |]`;
}
const CHUNK_TXT = {
  gamme: c => `une gamme ${c.dir > 0 ? 'montante' : 'descendante'} de ${c.len} notes`,
  arpege: c => `un arpège ${c.dir > 0 ? 'montant' : 'descendant'}`,
  broderie: () => 'une broderie (la note, sa voisine, la note)',
  saut: () => 'un saut',
  repete: () => 'une note répétée',
  marche: () => 'le même dessin, un cran plus loin (une marche)',
  pas: () => 'deux notes voisines',
  note: () => 'une dernière note',
};
/** La mesure décrite en formes : c'est ainsi qu'elle se retient. */
export const describeChunks = chunks => chunks.map(c => CHUNK_TXT[c.type](c)).join(', puis ');

/** L'empan d'une minute : moyenne des longueurs après le premier changement de sens (sinon la meilleure réussie). */
export function spanOf(trials) {
  if (!trials.length) return null;
  let first = -1;
  for (let i = 1; i < trials.length; i++) if (trials[i].ok !== trials[i - 1].ok) { first = i; break; }
  const pool = first >= 0 ? trials.slice(first) : [];
  const best = Math.max(0, ...trials.filter(t => t.ok).map(t => t.n));
  if (pool.length >= 3) return Math.round(pool.reduce((a, t) => a + t.n, 0) / pool.length * 10) / 10;
  return best || Math.max(SPAN_MIN, trials[0].n - 1);
}

/* ------------------------------------------------------------------ */
/* Le widget                                                            */
/* ------------------------------------------------------------------ */
/* V12.1 : les réglages (longueur, temps d'affichage, clé) */
export const LEN_OPTS = [{ v: 'auto', l: 'Auto', t: 'Une note de plus après une réussite, une de moins après une erreur' }, { v: 3, l: '3' }, { v: 4, l: '4' }, { v: 5, l: '5' }, { v: 6, l: '6' }, { v: 8, l: '8' }];
export const SHOW_OPTS = [{ v: 1000, l: '1 s' }, { v: 2000, l: '2 s' }, { v: 3000, l: '3 s' }, { v: 5000, l: '5 s' }];
/** Durées écrites des notes d'une mesure (en temps) : noires jusqu'à 4 notes, croches au-delà (voir photoAbc). */
const notesDur = n => (n <= 4 ? 1 : 0.5);
/**
 * V12.1 : l'erreur sur la mesure. colors : les notes écrites (justes jusqu'à l'erreur en vert, la note manquée en rouge) ;
 * played : ce que tu as joué, écrit avec les mêmes valeurs (juste en vert, faux en rouge).
 */
export function photoErrorView(it, played) {
  const good = (() => { let g = 0; while (g < played.length && g < it.midis.length && played[g] === it.midis[g]) g++; return g; })();
  const colors = it.midis.map((m, i) => (i < good ? OK : i === good ? BAD : null));
  const d = notesDur(it.midis.length);
  const seq = played.slice(0, it.midis.length + 2);
  const abc = seq.length ? staffAbc(seq.map(m => ({ ms: [m], d })), { clef: it.clef }) : null;
  return { good, colors, abc, playedColors: seq.map((m, i) => (m === it.midis[i] ? OK : BAD)) };
}

/** opts : { stage, bare, title, record, fixedStart, onFinish(res, { validated }) } */
export function mountPhoto(el, opts = {}) {
  const S = opts.noPath ? null : opts.stage ? stageById(opts.stage) : stageById('avance');
  const frame = h('div', { class: 'w-frame notespeed photo' + (opts.bare ? ' ns-bare' : '') });
  const body = h('div', { class: 'w-body' });
  const sub = h('span', { class: 'w-sub' }, 'une mesure vue un instant, puis jouée de mémoire');
  if (!opts.bare) frame.append(h('div', { class: 'w-head' }, h('span', { class: 'w-title' }, opts.title || 'Photo'), sub));
  frame.append(body);
  el.append(frame);

  // V12.1 : longueur, temps d'affichage et clé au choix
  const setLen = segSetting({ label: 'Longueur', key: 'ui.lect.photo.len', def: 'auto', options: LEN_OPTS, onChange: () => renderIdle() });
  const setShow = segSetting({ label: 'Affichage', key: 'ui.lect.photo.show', def: SHOW_MS, options: SHOW_OPTS, onChange: () => renderIdle() });
  const setClef = segSetting({ label: 'Clé', key: 'ui.lect.photo.clef', def: 'treble', options: [{ v: 'treble', l: 'Sol' }, { v: 'bass', l: 'Fa' }], onChange: () => renderIdle() });
  const info = h('p', { class: 'small ns-info' });
  const startBtn = h('button', { class: 'btn primary', type: 'button' }, 'Commencer (1 minute)');
  const idle = h('div', { class: 'ns-idle' }, h('div', { class: 'lr-settings' }, setLen.el, setShow.el, setClef.el), info, h('div', { class: 'btn-row' }, startBtn));
  const renderIdle = () => {
    const len = setLen.get(), n0 = len === 'auto' ? (opts.fixedStart ? SPAN_START : startSpan()) : len;
    const st = S ? stageStatus(S.id) : null;
    sub.textContent = `une mesure vue ${secTxt(setShow.get())}, puis jouée de mémoire`;
    info.innerHTML = `Regarde la mesure pendant qu’elle est là (<b>${secTxt(setShow.get())}</b>), en formes (une gamme, un arpège, une marche…), puis joue-la de mémoire, sans te presser. `
      + (len === 'auto' ? `Première mesure : <b>${n0} notes</b> ; une de plus après une réussite, une de moins après une erreur.` : `Chaque mesure : <b>${n0} notes</b>.`)
      + ' Après une erreur, l’appli s’arrête et te montre ce que tu as joué.'
      + (st && !st.done ? ` Critère de l’étape : ${esc(S.crit[0].text)} (${st.parts[0].have} jour${st.parts[0].have > 1 ? 's' : ''} sur ${st.parts[0].need}).` : '')
      + (midi.status !== 'ready' ? (opts.noPath ? ' Piano non branché : un clavier s’affiche à l’écran.' : ' Piano non branché : un clavier s’affiche à l’écran ; l’étape se valide au piano.') : '');
  };

  const timeBar = h('div', { class: 'progress ns-time' }, h('i'));
  const counter = h('div', { class: 'ns-count' });
  const lenTxt = h('div', { class: 'gl-exp small muted' });
  const stopBtn = h('button', { class: 'btn ghost sm', type: 'button' }, 'Arrêter');
  const staffHost = h('div', { class: 'gl-staff' });
  const cache = h('div', { class: 'gl-cache ready', 'aria-hidden': 'true' });
  const box = h('div', { class: 'ns-staff gl-box photo-box', 'aria-live': 'polite' }, staffHost, cache);
  const fb = h('div', { class: 'ns-fb' });
  // V12.1 : l'erreur montrée ; on continue en rejouant la mesure juste (elle reste affichée), ou d'un toucher
  const revPlayed = h('div', { class: 'lr-played' });
  const revNote = h('p', { class: 'small muted lr-note' });
  const listenBtn = h('button', { class: 'btn sm', type: 'button' }, 'Écouter la mesure');
  const contBtn = h('button', { class: 'btn primary sm', type: 'button' }, 'Continuer');
  const revBox = h('div', { class: 'lr-review', hidden: true }, revPlayed, revNote, h('div', { class: 'btn-row lr-actions' }, listenBtn, contBtn));
  const inputHost = h('div', { class: 'ns-input' });
  const stage = h('div', { class: 'ns-stage', hidden: true }, h('div', { class: 'ns-top' }, counter, h('div', { class: 'gl-topr' }, lenTxt, stopBtn)), timeBar, box, fb, revBox, inputHost);
  const results = h('div', { class: 'ns-results', hidden: true });
  body.append(idle, stage, results);

  let running = false, cur = null, phase = 'idle', n = SPAN_START, t0 = 0, raf = 0, timers = [], offMidi = null, played = [], lastNoteT = 0, endTimer = 0, trials = [], mode = 'midi';
  let lenMode = 'auto', showMs = SHOW_MS, clef = 'treble', pauseAt = 0, rAttempt = [], rTimer = 0;
  const later = (fn, ms) => { const t = setTimeout(fn, ms); timers.push(t); return t; };
  const draw = (it, colors = null) => {
    staffHost.innerHTML = '';
    const div = h('div');
    staffHost.append(div);
    try {
      window.ABCJS.renderAbc(div, it.abc, { staffwidth: it.notes.length <= 8 ? 300 : 520, scale: 1.5, paddingtop: 0, paddingbottom: 0, paddingleft: 0, paddingright: 0, add_classes: true });
      if (colors) colorHeads(div, colors);
    } catch (e) { div.textContent = it.notes.map(nameOfDia).join(' '); }
  };
  const playIt = it => {
    if (!audio.ready) return;
    const t = audio.now() + 0.05;
    it.midis.forEach((m, i) => { const v = audio.noteOn(m, 64, t + i * 0.24); audio.noteOff(v, t + i * 0.24 + 0.22); });
  };
  const next = () => {
    if (!running) return;
    cur = genPhoto(n, Math.random, { clef });
    played = []; clearTimeout(endTimer);
    fb.textContent = ''; fb.className = 'ns-fb';
    revBox.hidden = true;
    draw(cur);
    lenTxt.textContent = `${n} notes · ${secTxt(showMs)}`;
    phase = 'ready';
    cache.className = 'gl-cache ready'; cache.hidden = false;
    later(() => requestAnimationFrame(() => {
      if (!running) return;
      cache.hidden = true; phase = 'show';
      later(() => requestAnimationFrame(() => {
        if (!running) return;
        cache.className = 'gl-cache masked'; cache.hidden = false; phase = 'play';
        fb.className = 'ns-fb'; fb.textContent = 'À toi, de mémoire.';
        endTimer = later(() => judge(), NO_NOTE_MS);
      }), showMs - 8);
    }), READY_MS);
  };
  const judge = () => {
    if (!running || !cur || phase !== 'play') return;
    phase = 'fb';
    clearTimeout(endTimer);
    const it = cur;
    let good = 0;
    while (good < played.length && good < it.midis.length && played[good] === it.midis[good]) good++;
    const ok = played.length === it.midis.length && good === it.midis.length;
    trials.push({ n, ok, good });
    const okN = trials.filter(t => t.ok).length;
    counter.innerHTML = `<b>${okN}</b> réussie${okN > 1 ? 's' : ''} · ${trials.length - okN} manquée${trials.length - okN > 1 ? 's' : ''}`;
    cache.hidden = true;
    if (ok) {
      fb.className = 'ns-fb ok'; fb.textContent = `✓ ${n} notes`;
      if (lenMode === 'auto') n = Math.min(SPAN_MAX, n + 1);
      later(next, 900);
    } else {
      if (lenMode === 'auto') n = Math.max(SPAN_MIN, n - 1);
      review(it, played.slice());
    }
  };
  /* ---------- V12.1 : montrer l'erreur ---------- */
  const showPlayed = (it, notes, label) => {
    const v = photoErrorView(it, notes);
    draw(it, v.colors);
    revPlayed.innerHTML = '';
    if (v.abc) {
      revPlayed.append(h('div', { class: 'lr-cap small' }, label));
      const host = h('div', { class: 'lr-staff' });
      revPlayed.append(host);
      renderAbcInto(host, v.abc, { staffwidth: it.notes.length <= 8 ? 300 : 520, scale: 1.25, colors: v.playedColors });
    }
    return v;
  };
  const review = (it, notes) => {
    phase = 'review'; pauseAt = performance.now();
    rAttempt = []; clearTimeout(rTimer);
    const v = showPlayed(it, notes, 'Tu as joué');
    const g = v.good, N = it.midis.length;
    fb.className = 'ns-fb bad gl-why';
    fb.innerHTML = (!notes.length ? 'Aucune note jouée.'
      : g < notes.length ? `${g} note${g > 1 ? 's' : ''} juste${g > 1 ? 's' : ''} sur ${N}, puis <b>${esc(noteFr(notes[g]))}</b> au lieu de <b>${esc(noteFr(it.midis[g]))}</b> (en rouge).`
        : `${g} note${g > 1 ? 's' : ''} juste${g > 1 ? 's' : ''} sur ${N}, puis plus rien : il en manquait ${N - g}.`)
      + `<br><span class="gl-hint">Lis-la en formes : ${esc(describeChunks(it.chunks))}.</span>`;
    revNote.textContent = mode === 'midi' || mode === 'screen' ? 'La minute est en pause. Rejoue la mesure juste (elle reste affichée) pour continuer, ou touche « Continuer ».' : 'La minute est en pause.';
    revBox.hidden = false;
    playIt(it);
  };
  const resume = () => {
    if (!running || phase !== 'review') return;
    clearTimeout(rTimer); rAttempt = [];
    t0 += performance.now() - pauseAt; // la pause ne compte pas dans la minute
    revBox.hidden = true;
    if (dur() - (performance.now() - t0) / 1000 <= 0) { finish(true); return; }
    next();
  };
  const reviewNote = m => {
    const it = cur;
    clearTimeout(rTimer);
    rAttempt.push(m);
    const i = rAttempt.length - 1;
    if (rAttempt[i] !== it.midis[i]) { showPlayed(it, rAttempt, 'Ton nouvel essai'); rAttempt = []; return; }
    if (rAttempt.length === it.midis.length) {
      fb.className = 'ns-fb ok'; fb.textContent = '✓ C’est ça.';
      draw(it, it.midis.map(() => OK));
      phase = 'review-ok';
      later(() => { phase = 'review'; resume(); }, 600);
      return;
    }
    // une pause de plus de 3,5 s : l'essai repart du début
    rTimer = later(() => { rAttempt = []; }, LAST_NOTE_MS);
  };
  const onNote = m => {
    if (!running || !cur) return;
    if (phase === 'review') { reviewNote(m); return; }
    if (phase === 'show') { fb.className = 'ns-fb'; fb.textContent = 'Attends que la mesure se cache : regarde, puis joue.'; return; }
    if (phase !== 'play') return;
    played.push(m);
    lastNoteT = performance.now();
    clearTimeout(endTimer);
    const i = played.length - 1;
    if (played[i] !== cur.midis[i] || played.length >= cur.midis.length) { judge(); return; }
    endTimer = later(() => judge(), LAST_NOTE_MS);
  };
  const buildInput = () => {
    inputHost.innerHTML = '';
    if (mode === 'midi') return;
    const [lo, hi] = clef === 'bass' ? [36, 62] : [60, 84];
    inputHost.append(h('div', { class: 'quiz-kbd' }, keyboard({ from: lo, to: hi, interactive: true, names: 'c', height: 96, onDown: (m, v) => midi.virtualOn(m, v), onUp: m => midi.virtualOff(m) })));
  };
  const start = async () => {
    if (running) return;
    try { await audio.ensure(); } catch (e) { /* */ }
    mode = midi.status === 'ready' ? 'midi' : 'screen';
    lenMode = setLen.get(); showMs = setShow.get(); clef = setClef.get();
    n = lenMode === 'auto' ? (opts.fixedStart ? SPAN_START : startSpan()) : lenMode;
    trials = [];
    running = true;
    idle.hidden = true; results.hidden = true; stage.hidden = false; revBox.hidden = true;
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
      counter.innerHTML = '<b>0</b> réussie · 0 manquée';
      next();
      const frameFn = () => {
        if (!running) return;
        const now = phase === 'review' || phase === 'review-ok' ? pauseAt : performance.now();
        const left = Math.max(0, dur() - (now - t0) / 1000);
        timeBar.firstChild.style.width = `${left / dur() * 100}%`;
        timeBar.classList.toggle('low', left < 10);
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
    const elapsed = Math.min(dur() + 10, ((phase === 'review' ? pauseAt : performance.now()) - t0) / 1000);
    stop();
    stage.hidden = true; idle.hidden = false;
    if (trials.length < 2 || elapsed < Math.min(20, dur())) { results.hidden = true; renderIdle(); return; }
    // l'empan ne se mesure qu'en longueur « Auto » ; il ne compte dans la courbe que dans les conditions de référence
    // (deux secondes, clé de sol), pour rester comparable d'un jour à l'autre
    const auto = lenMode === 'auto';
    const span = auto ? spanOf(trials) : null;
    const ref = auto && showMs === SHOW_MS && clef === 'treble';
    const best = Math.max(0, ...trials.filter(t => t.ok).map(t => t.n));
    const res = { kind: 'photo', input: mode, trials: trials.length, ok: trials.filter(t => t.ok).length, span: ref ? span : null, best, dur: Math.round(elapsed), show: showMs, clef, len: lenMode };
    if (ref) saveSpan(n);
    const min = Math.max(1, Math.round(elapsed / 60));
    if (mode === 'midi') logActivity('lecture', min); else logAway('lecture', min);
    const { validated } = opts.record === false ? { validated: [] } : recordRun(res, { stage: opts.stage || null });
    results.innerHTML = '';
    results.append(h('h4', { class: 'an-sub' }, complete ? 'Résultat' : 'Résultat (minute interrompue)'), h('div', { class: 'an-grid' },
      auto ? h('div', { class: 'stat' }, h('div', { class: 'l' }, 'Ton empan'), h('div', { class: 'v' }, span != null ? `${String(span).replace('.', ',')} notes` : '—'))
        : h('div', { class: 'stat' }, h('div', { class: 'l' }, 'Longueur'), h('div', { class: 'v' }, `${lenMode} notes`)),
      h('div', { class: 'stat' }, h('div', { class: 'l' }, 'Plus longue réussie'), h('div', { class: 'v' }, best ? `${best} notes` : '—')),
      h('div', { class: 'stat' }, h('div', { class: 'l' }, 'Réussies'), h('div', { class: 'v' }, `${res.ok} sur ${res.trials}`))));
    const lines = [];
    if (auto) lines.push(`Ton empan, c’est la longueur de mesure que tu retiens une fois sur deux, d’un regard de ${secTxt(showMs)}.`
      + (ref ? ' Chez les professionnels, les yeux ont environ 4 notes d’avance sur les mains, chez les amateurs 2 : ce que tu retiens d’un regard, c’est ce que tu peux lire en avance.'
        : ' Il ne compte dans ta courbe qu’avec 2 secondes et la clé de sol, pour rester comparable d’un jour à l’autre.'));
    else lines.push(res.ok / res.trials >= 0.8 ? 'Presque tout juste : ajoute des notes, ou raccourcis l’affichage.' : res.ok / res.trials < 0.5 ? 'Beaucoup d’erreurs : moins de notes, ou un affichage plus long.' : 'En « Auto », la longueur s’adapte à tes réussites et mesure ton empan.');
    if (S?.crit) lines.push(res.input === 'midi' ? (S.crit[0].test(res) ? `Critère de l’étape atteint aujourd’hui (${esc(S.crit[0].text)}).` : `Critère de l’étape : ${esc(S.crit[0].text)}.`) : 'Sans piano, ça entraîne l’œil ; le critère se compte au piano.');
    if (validated.length && !opts.noPath) lines.push(`<b>Étape validée : ${validated.map(id => esc(stageById(id).title.toLowerCase())).join(', ')}.</b>`);
    results.append(h('p', { class: 'small', html: lines.join(' ') }));
    const days = dailyMetrics(30).filter(d => d.span != null);
    if (days.length >= 2) results.append(lineChart({ values: days.map(d => d.span), tips: days.map(d => `${d.day.split('-').reverse().join('/')} : ${d.span} notes`), title: 'Ton empan, jour par jour (notes ; 2 s, clé de sol)', yMin: 0, band: [SPAN_GOAL, Math.max(SPAN_GOAL + 1, ...days.map(d => d.span))] }));
    results.hidden = false;
    renderIdle();
    opts.onFinish?.(res, { validated });
  };
  startBtn.addEventListener('click', start);
  stopBtn.addEventListener('click', () => finish(false));
  listenBtn.addEventListener('click', () => { if (cur) playIt(cur); });
  contBtn.addEventListener('click', () => resume());
  renderIdle();
  const offStatus = midi.on('status', () => { if (!running) renderIdle(); });
  window.__photo = { get cur() { return cur; }, get phase() { return phase; }, get n() { return n; }, get showMs() { return showMs; }, midis: () => (cur ? cur.midis.slice() : []) };
  return () => { stop(); offStatus(); };
}
const noteFr = m => noteNameFr(m);
