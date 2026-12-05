// V12 « Une main gauche à la fois » : le parcours d'improvisation (content-parcours.js). Ici : les exercices complétés
// (grille, formule, tempo et vérifications communes), l'état des étapes, et la partition du modèle de chaque étape,
// écrite d'après la grille et la formule (la même main gauche que celle que l'appli attend : lhPlan de tool-improv.js).
import { store } from './store.js';
import STAGES, { GROUPS } from './content-parcours.js';

export { STAGES, GROUPS };
export const stageById = id => STAGES.find(s => s.id === id) || null;

/** Les vérifications de ta main gauche seule (premier exercice de chaque étape). */
function lhAloneChecks(f) {
  if (f === 'basse') return [{ k: 'lhGrid', formula: f, min: 0.85 }, { k: 'bass', min: 0.75 }];
  if (f === 'plaque') return [{ k: 'lhGrid', formula: f, min: 0.85 }, { k: 'lhChord', min: 0.75 }];
  return [{ k: 'lhGrid', formula: f, min: 0.85 }, { k: 'bass', min: 0.75 }, { k: 'lhChord', min: 0.75 }];
}
/**
 * Les exercices d'une étape, prêts pour tool-paliers.js : même grille, même formule, même tempo partout ; ta main gauche
 * est toujours vérifiée (attaques en place, sans suivre la droite), un peu moins sévèrement quand la droite joue.
 */
export function stageSteps(stage) {
  return stage.steps.map(s => {
    const base = { id: s.id, title: s.title, what: s.what, why: s.why, ex: s.ex || null, preset: stage.preset, mode: 'libre', loops: 1, lh: 'moi', formula: stage.formula, bpm: stage.bpm };
    if (s.kind === 'mg') return { ...base, guide: 'melody', checks: lhAloneChecks(stage.formula) };
    return { ...base, checks: [{ k: 'lhGrid', formula: stage.formula, min: 0.8 }, ...(s.checks || [])] };
  });
}

/* ------------------------------------------------------------------ */
/* État                                                                 */
/* ------------------------------------------------------------------ */
// Même règle que tool-paliers.js (palierStatus) : un exercice est validé quand il est réussi deux jours différents, la
// dernière prise comprise ; « Exercice suivant » s'ouvre dès la première réussite.
const recOf = (stageId, stepId) => (store.get('improv.p') || {})[`${stageId}:${stepId}`] || null;
const mastered = r => !!r && !!r.last?.ok && (r.okDays || []).length >= 2;
/** Où en est une étape : exercices validés, réussis au moins une fois, commencés. */
export function stageProgress(stage) {
  let ok = 0, once = 0, tried = 0;
  for (const s of stage.steps) {
    const r = recOf(stage.id, s.id);
    if (r) tried++;
    if (r?.okDays?.length) once++;
    if (mastered(r)) ok++;
  }
  return { total: stage.steps.length, mastered: ok, once, tried, done: store.isDone(stage.id) };
}
/** L'étape en cours : la première qui n'est pas faite (null quand toutes le sont). */
export const currentStage = () => STAGES.find(s => !store.isDone(s.id)) || null;
/** Une ligne d'état : « 2/4 réussis · 2 à refaire un autre jour pour les valider »… */
export function progressText(stage) {
  const p = stageProgress(stage);
  if (p.done) return 'faite';
  if (!p.tried) return '';
  const left = p.once - p.mastered; // réussis une fois, pas encore un autre jour
  return `${p.once}/${p.total} réussis` + (left > 0 ? ` · ${left} à refaire un autre jour pour ${left > 1 ? 'les' : 'le'} valider` : '');
}

/* ------------------------------------------------------------------ */
/* La partition du modèle                                               */
/* ------------------------------------------------------------------ */
const LET = ['C', '^C', 'D', '^D', 'E', 'F', '^F', 'G', '^G', 'A', '^A', 'B'];
/** Une hauteur MIDI en ABC (do3 = 60 = C) ; dièses seulement (do majeur, la mineur). */
export function abcPitch(m) {
  const o = Math.floor(m / 12) - 1, s = LET[((m % 12) + 12) % 12];
  const acc = s.length > 1 ? s[0] : '', L = s[s.length - 1];
  return o >= 5 ? acc + L.toLowerCase() + '\''.repeat(o - 5) : acc + L + ','.repeat(4 - o);
}
// L:1/8 : une noire vaut 2
const len = beats => { const e = Math.round(beats * 2); return e === 1 ? '' : String(e); };
const evt = (notes, beats) => (notes.length > 1 ? `[${notes.map(abcPitch).join('')}]` : abcPitch(notes[0])) + len(beats);
/** Une main droite écrite « 64 65 67:2 | … » : les notes de chaque mesure, { m, d } (d en temps). */
export function parseBars(str) {
  return str.split('|').map(bar => bar.trim().split(/\s+/).filter(Boolean).map(tok => { const [m, d] = tok.split(':'); return { m: +m, d: d ? +d : 1 }; }));
}
/** Les attaques de ta main gauche dans un accord de `beats` temps, d'après la formule : [[notes], durée]. */
export function lhEvents(formula, lh, beats, meter, basseHalf) {
  const B = [lh.line ?? lh.bass], C = lh.chord;
  switch (formula) {
    case 'basse': return [[B, beats]];
    case 'plaque': return [[C, beats]];
    case 'basse-puis': { const half = basseHalf(beats); return half < beats ? [[[lh.bass], half], [C, beats - half]] : [[[lh.bass], beats]]; }
    case 'valse': return [[[lh.bass], 1], ...Array.from({ length: beats - 1 }, () => [C, 1])];
    case 'arpege': {
      const c = C.slice(0, 3);
      const seq = meter % 3 === 0 ? [lh.bass, ...c, ...c.slice(0, -1).reverse()] : [lh.bass, ...c];
      return Array.from({ length: beats * 2 }, (_, k) => [[seq[k % seq.length]], 0.5]);
    }
    default: return Array.from({ length: beats }, (_, b) => [b % 2 ? C : [lh.bass], 1]); // basse et accord
  }
}
/**
 * Le modèle d'une étape en ABC : la main droite écrite (stage.model.rh), la main gauche d'après la grille et la formule
 * (plan de lhPlan), le chiffrage de chaque mesure au-dessus. Deux lignes de quatre mesures.
 * tools : { IMPROV_PRESETS, buildTimeline, lhPlan, basseHalf } (tool-improv.js).
 */
export function stageAbc(stage, tools, rhStr = stage.model.rh) {
  const P = tools.IMPROV_PRESETS[stage.preset];
  const tl = tools.buildTimeline(P);
  const plan = tools.lhPlan(tl);
  const meter = P.meter;
  const rhBars = parseBars(rhStr);
  const rh = [], lh = [];
  tl.forEach((ch, i) => {
    const notes = rhBars[i] || [];
    let first = true, buf = [];
    const parts = [];
    for (const n of notes) {
      const tok = (first ? `"^${ch.label}"` : '') + evt([n.m], n.d);
      first = false;
      // deux croches d'un même temps se suivent sans espace (ligature)
      if (n.d === 0.5) { buf.push(tok); if (buf.length === 2) { parts.push(buf.join('')); buf = []; } } else { if (buf.length) { parts.push(buf.join('')); buf = []; } parts.push(tok); }
    }
    if (buf.length) parts.push(buf.join(''));
    rh.push(parts.join(' ') || `z${len(ch.beats)}`);
    const ev = lhEvents(stage.formula, plan[i], ch.beats, meter, tools.basseHalf);
    if (ev.every(([, d]) => d === 0.5)) {
      // arpège : quatre croches liées par groupe
      const g = [];
      for (let k = 0; k < ev.length; k += 4) g.push(ev.slice(k, k + 4).map(([ns, d]) => evt(ns, d)).join(''));
      lh.push(g.join(' '));
    } else lh.push(ev.map(([ns, d]) => evt(ns, d)).join(' '));
  });
  const key = P.mode === 'min' ? `${['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'][P.tonic]}m` : ['C', 'Db', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'][P.tonic];
  const lines = [];
  for (let k = 0; k < tl.length; k += 4) {
    const end = k + 4 >= tl.length ? ' |]' : ' |';
    lines.push(`[V:RH] ${rh.slice(k, k + 4).join(' | ')}${end}`, `[V:LH] ${lh.slice(k, k + 4).join(' | ')}${end}`);
  }
  return `X:1\nM:${meter}/4\nL:1/8\nK:${key}\n%%score {RH | LH}\nV:RH clef=treble\nV:LH clef=bass\n${lines.join('\n')}\n`;
}
