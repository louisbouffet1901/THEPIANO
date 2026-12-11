// « Lire par formes » (V10) : le parcours de lecture, à part, sur la page Lecture à vue. Cahier des charges :
// claude/cdc-lecture.md. Louis lit lentement les intervalles et les sauts, les accords, et garde mal les yeux sur la
// partition. Principe : lire des formes (un intervalle, un accord, une formule) plutôt que des notes, en temps limité
// (lecture contrôlée, Mishra 2014), en jouant la réponse d'un geste, avec le son, puis sur une vraie partition.
// Ce module garde l'état (étapes, critères, séance du jour, bilans) ; il ne touche pas au DOM. L'interface est dans
// tool-readpath.js, les exercices dans tool-glance.js (coup d'œil) et tool-photo.js (photo).
import { store } from './store.js';
import { isPhone } from './device.js';
import { dayKey } from './activity.js';

export const ST = 'lireformes';

/* ------------------------------------------------------------------ */
/* Les réglages des exercices                                           */
/* ------------------------------------------------------------------ */
/** Coup d'œil, étape 1 : de la seconde à l'octave, deux clés, l'une après l'autre et ensemble. */
export const INT_CONF = { clef: 'both', sizes: '2-8', mode: 'both', acc: false };
/** Coup d'œil, étape 2 : accords de trois sons (fondamental et renversements), main droite et gauche, V7 compris. */
export const CHORD_CONF = { hand: 'both', inv: 'all', sev: true, acc: false };
export const confKey = c => Object.keys(c).sort().map(k => `${k}=${c[k]}`).join(',');
export const INT_KEY = confKey(INT_CONF);
export const CHORD_KEY = confKey(CHORD_CONF);
/** Seuils de départ (cahier des charges, § 3.4), à recaler après le premier bilan. */
export const THR = { intervals: 600, chords: 800, deuxmains: 1000 };
/** Photo : l'empan visé (notes retenues d'un regard de deux secondes). */
export const SPAN_GOAL = 7;
/** Nombre minimal de réponses pour qu'une minute de coup d'œil compte. */
export const MIN_ITEMS = 15;

/* ------------------------------------------------------------------ */
/* Les étapes                                                           */
/* ------------------------------------------------------------------ */
// axis : int (intervalles et sauts), chord (accords), eyes (yeux sur la partition) — les trois blocages de Louis.
// crit : les parties du critère. kind 'days' : réussie deux jours différents ; kind 'count' : un nombre de réussites.
// built : version où l'étape arrive (les autres sont annoncées, pas encore jouables).
export const STAGES = [
  {
    n: 1, id: 'intervalles', axis: 'int', built: '10.0', title: 'La forme des intervalles', tech: 't1',
    goal: 'Lire un intervalle d’un coup d’œil, à sa forme, et le jouer d’un geste.',
    ex: { kind: 'glance', what: 'intervals', conf: INT_CONF },
    crit: [{ kind: 'days', need: 2, text: `coup d’œil de ${THR.intervals} ms ou moins, au piano`,
      test: r => r.kind === 'glance' && r.what === 'intervals' && r.key === INT_KEY && r.input === 'midi' && r.n >= MIN_ITEMS && r.thr <= THR.intervals }],
    excerpt: { levels: ['2'], level: '2', feature: 'sauts', q: 'Où sont les plus grands intervalles ? Repère-les, puis lis-les comme des formes.' },
    lessons: ['n1-l2'],
  },
  {
    n: 2, id: 'accords', axis: 'chord', built: '10.0', title: 'La forme des accords', tech: 't5',
    goal: 'Reconnaître un accord et son renversement à sa forme, et le poser d’un geste.',
    ex: { kind: 'glance', what: 'chords', conf: CHORD_CONF },
    crit: [{ kind: 'days', need: 2, text: `coup d’œil de ${THR.chords} ms ou moins, au piano`,
      test: r => r.kind === 'glance' && r.what === 'chords' && r.key === CHORD_KEY && r.input === 'midi' && r.n >= MIN_ITEMS && r.thr <= THR.chords }],
    excerpt: { levels: ['3'], level: '3', feature: 'accords', q: 'Repère les accords. Un trou dans la pile ? La fondamentale est juste au-dessus.' },
    lessons: ['n1-l4'],
  },
  {
    n: 3, id: 'clavier', axis: 'eyes', built: '10.1', title: 'Le clavier sous les doigts', tech: 't9',
    goal: 'Jouer ce qui tient dans la main sans regarder le clavier : les repères tactiles, la forme de la main.',
    ex: { kind: 'chain', level: 3 },
    crit: [{ kind: 'days', need: 2, text: '6 chaînes sur 8 au tempo 60, au piano, en regardant le clavier deux fois au plus',
      test: r => r.kind === 'chain' && r.level === 3 && r.input === 'midi' && r.n >= 8 && r.good >= 6 && r.looks != null && r.looks <= 1 }],
    excerpt: { levels: ['1rh', '1lh'], level: '1rh', q: 'Une main, les yeux sur la partition : la main reste en position ; tu entends les fausses notes, inutile de regarder.' },
    lessons: ['n1-l1'],
  },
  {
    n: 4, id: 'mouvement', axis: 'int', built: '10.1', title: 'Lire le mouvement', tech: 't3',
    goal: 'Lire une mélodie par sa direction et ses intervalles, en ancrant le nom de temps en temps.',
    ex: { kind: 'chain', level: 4 },
    crit: [{ kind: 'days', need: 2, text: '6 chaînes sur 8 au tempo 66, au piano',
      test: r => r.kind === 'chain' && r.level === 4 && r.input === 'midi' && r.n >= 8 && r.good >= 6 }],
    excerpt: { levels: ['2'], level: '2', feature: 'sauts', q: 'Lis le dessin de chaque main : où monte-t-elle, où saute-t-elle, où change-t-elle de position ?' },
    lessons: ['n1-l2'],
  },
  {
    n: 5, id: 'sauts', axis: 'int', built: '10.1', title: 'Les sauts', tech: 't4',
    goal: 'Mesurer, préparer et viser un saut sans regarder : main gauche d’abord, basse puis accord.',
    ex: { kind: 'leaps', level: 5 },
    crit: [{ kind: 'days', need: 2, text: '85 % d’arrivées justes et à l’heure au tempo 66, au piano, en regardant le clavier deux fois au plus',
      test: r => r.kind === 'leaps' && r.input === 'midi' && r.n >= 6 && r.landAcc >= 0.85 && r.looks != null && r.looks <= 1 }],
    excerpt: { levels: ['3', '4'], level: '3', feature: 'sauts', q: 'Repère les sauts avant de jouer, surtout à la main gauche ; pendant le jeu, pars tôt et vise au toucher.' },
    lessons: ['n2-l4'],
  },
  {
    n: 6, id: 'tonalite', axis: 'chord', built: '10.2', title: 'L’accord dans la tonalité', tech: 't6',
    goal: 'Lire les accords par leur degré, et ne relire que ce qui bouge d’un accord au suivant.',
    ex: { kind: 'chain', level: 6 },
    crit: [{ kind: 'days', need: 2, text: '6 enchaînements au tempo 60, 90 % d’accords justes, au piano',
      test: r => r.kind === 'prog' && r.input === 'midi' && r.n >= 6 && r.chordAcc >= 0.9 }],
    excerpt: { levels: ['3'], level: '3', feature: 'accords', q: 'Lis l’armure, puis la basse de chaque accord : quel degré ? D’un accord au suivant, qu’est-ce qui bouge ?' },
    lessons: ['n1-l4'],
  },
  {
    n: 7, id: 'avance', axis: 'eyes', built: '10.0', title: 'Lire en avance', tech: 't10',
    goal: 'Prendre une mesure d’un regard, et garder les yeux devant les mains.',
    ex: { kind: 'photo' },
    crit: [
      { kind: 'days', need: 2, text: `empan de ${SPAN_GOAL} notes ou plus en deux secondes, au piano`,
        test: r => r.kind === 'photo' && r.input === 'midi' && r.trials >= 4 && r.span >= SPAN_GOAL },
      { kind: 'count', need: 3, text: '3 extraits réussis (80 % ou plus) avec « Regard en avant »',
        test: r => r.kind === 'excerpt' && r.mask && r.first !== false && r.accuracy >= 0.8 }, // première lecture seulement
    ],
    excerpt: { levels: ['2', '3'], level: '2', lookahead: true, q: 'Regard en avant est coché : la mesure que tu joues s’efface. Lis toujours la suivante.' },
    lessons: ['n2-l4'],
  },
  {
    n: 8, id: 'deuxmains', axis: 'chord', built: '10.2', title: 'À deux mains, les formules', tech: 't8',
    goal: 'Lire la basse puis la forme de la main droite ; lire une formule comme un accord étalé.',
    ex: { kind: 'glance', what: 'deuxmains', conf: {} },
    crit: [
      { kind: 'days', need: 2, text: `coup d’œil de ${THR.deuxmains} ms ou moins, au piano`,
        test: r => r.kind === 'glance' && r.what === 'deuxmains' && r.input === 'midi' && r.n >= MIN_ITEMS && r.thr <= THR.deuxmains },
      { kind: 'count', need: 3, text: '3 extraits à accords réussis (80 % ou plus, première lecture)',
        test: r => r.kind === 'excerpt' && r.stage === 'deuxmains' && r.first !== false && r.accuracy >= 0.8 },
    ],
    excerpt: { levels: ['3', '4'], level: '3', feature: 'accords', q: 'Lis de bas en haut : la basse, puis la forme de la main droite. Une formule de main gauche ? Cherche l’accord qu’elle étale.' },
    lessons: ['n1-l4', 'n2-l1'],
  },
];
export const AXES = { int: 'Intervalles et sauts', chord: 'Accords', eyes: 'Yeux sur la partition' };
export const stageById = id => STAGES.find(s => s.id === id) || null;
/** Une étape est jouable si elle a un exercice (les autres arrivent avec la version annoncée). */
export const isBuilt = s => !!(s && s.ex);
export const builtStages = () => STAGES.filter(isBuilt);

/* ------------------------------------------------------------------ */
/* État                                                                 */
/* ------------------------------------------------------------------ */
// lireformes = { v, st: { [étape]: { days: { [i]: [jours] }, count: { [i]: n }, done, placed, last, tech } },
//   exp: { intervals, chords } (temps d'affichage de départ, ms), span (photo), runs: [...], bilans: [...],
//   sess: { day, stage, steps, done }, input }
const read = () => store.get(ST) || {};
const save = patch => store.set(ST, { v: 1, ...read(), ...patch });
export const readState = read;
const stOf = id => (read().st || {})[id] || {};
const setSt = (id, patch) => { const s = read(); save({ st: { ...(s.st || {}), [id]: { ...(s.st || {})[id], ...patch } } }); };

/** Où en est une étape : chaque partie du critère, ce qui est fait, ce qui reste. */
export function stageStatus(id) {
  const S = stageById(id);
  const x = stOf(id);
  const parts = (S?.crit || []).map((c, i) => {
    const have = c.kind === 'days' ? ((x.days || {})[i] || []).length : ((x.count || {})[i] || 0);
    return { text: c.text, kind: c.kind, have: Math.min(have, c.need), need: c.need, ok: have >= c.need };
  });
  return { done: !!x.done, placed: !!x.placed, last: x.last || null, tech: x.tech || null, parts, started: !!x.last || !!x.tech };
}
/** L'étape en cours : la première étape jouable qui n'est pas validée (null quand toutes le sont). */
export function currentStage() {
  return builtStages().find(s => !stOf(s.id).done) || null;
}
/** Étape à réviser : une étape jouable déjà travaillée (sauf `except`), celle qui l'a été il y a le plus longtemps. */
export function reviewStage(except = null) {
  const c = builtStages().filter(s => s.id !== except && (stOf(s.id).last || stOf(s.id).done));
  if (!c.length) return null;
  return c.sort((a, b) => (stOf(a.id).last || 0) - (stOf(b.id).last || 0))[0];
}
export const markTechRead = id => setSt(id, { tech: Date.now() });

/**
 * Enregistre un résultat (minute de coup d'œil, de photo, extrait) et fait avancer les critères qu'il remplit.
 * `stage` : l'étape où il a été fait (sa date de dernier travail avance). Un même résultat peut servir plusieurs
 * étapes (le bilan sert les étapes 1, 2 et 7). Renvoie les étapes validées par ce résultat.
 */
export function recordRun(run, { stage = null, now = Date.now() } = {}) {
  const s = read();
  const day = dayKey(now);
  const r = { ...run, at: now, stage };
  const runs = [...(s.runs || []), r].slice(-300);
  const st = { ...(s.st || {}) };
  const validated = [];
  for (const S of builtStages()) {
    let x = { ...(st[S.id] || {}) };
    let touched = S.id === stage;
    (S.crit || []).forEach((c, i) => {
      if (!c.test(r)) return;
      touched = true;
      if (c.kind === 'days') {
        const d = ((x.days || {})[i] || []).filter(k => k !== day).concat(day).slice(-10);
        x = { ...x, days: { ...(x.days || {}), [i]: d } };
      } else x = { ...x, count: { ...(x.count || {}), [i]: ((x.count || {})[i] || 0) + 1 } };
    });
    if (touched) x.last = now;
    if (!x.done && (S.crit || []).length && S.crit.every((c, i) => (c.kind === 'days' ? ((x.days || {})[i] || []).length : ((x.count || {})[i] || 0)) >= c.need)) {
      x.done = now;
      validated.push(S.id);
    }
    st[S.id] = x;
  }
  save({ runs, st });
  return { validated };
}
/** Valider une étape d'office (bilan, ou « Déjà acquise ») ; `undo` la rouvre. */
export function placeStage(id, { undo = false } = {}) {
  setSt(id, undo ? { done: null, placed: false } : { done: Date.now(), placed: true });
}

/* ------------------------------------------------------------------ */
/* Temps d'affichage et empan gardés d'une fois sur l'autre             */
/* ------------------------------------------------------------------ */
export const EXP_START = 1500;
export const startExposure = what => {
  const e = (read().exp || {})[what];
  // on repart un peu au-dessus du dernier seuil : les premières réponses du jour sont rarement les meilleures
  return Number.isFinite(e) ? Math.min(EXP_START, Math.max(250, Math.round(e * 1.15))) : EXP_START;
};
export const saveExposure = (what, ms) => save({ exp: { ...(read().exp || {}), [what]: Math.round(ms) } });
/** Catégories ratées (coup d'œil) : gardées d'une minute à l'autre, les essais récents comptent le plus. */
export function catStats(what) {
  const o = ((read().cat || {})[what]) || {};
  const out = {};
  for (const [k, v] of Object.entries(o)) out[k] = { n: v.n, err: v.err };
  return out;
}
export function saveCatStats(what, stats) {
  const o = {};
  for (const [k, v] of Object.entries(stats || {})) o[k] = v.n > 40 ? { n: v.n / 2, err: v.err / 2 } : { n: v.n, err: v.err };
  save({ cat: { ...(read().cat || {}), [what]: o } });
}
export const SPAN_START = 4;
export const startSpan = () => { const n = read().span; return Number.isFinite(n) ? Math.max(3, Math.min(14, Math.round(n))) : SPAN_START; };
export const saveSpan = n => save({ span: n });
/** Mode de réponse retenu quand le piano n'est pas branché : 'buttons' ou 'screen'. */
// V13 : au téléphone, le clavier à l'écran d'office (trouver les touches, comme au piano)
export const answerMode = () => read().input || (isPhone() ? 'screen' : 'buttons');
export const setAnswerMode = m => save({ input: m });

/* ------------------------------------------------------------------ */
/* Séance du jour (un bouton, environ dix minutes)                      */
/* ------------------------------------------------------------------ */
export const STEP_LABEL = { tech: 'La technique', ex: 'L’exercice', rev: 'Révision', extrait: 'Un extrait' };
/**
 * La séance du jour : la technique de l'étape (la première fois), son exercice, la révision d'une étape déjà
 * travaillée, puis un extrait choisi pour l'étape. Figée pour la journée ; `force` la refait (étape validée…).
 */
export function sessionPlan(now = Date.now(), { force = false } = {}) {
  const s = read();
  const day = dayKey(now);
  if (!force && s.sess && s.sess.day === day && stageById(s.sess.stage)) return s.sess;
  const cur = currentStage();
  const stage = cur || reviewStage() || builtStages()[0]; // tout validé : entretien, l'étape la moins récente
  const steps = [];
  if (cur && !stOf(stage.id).tech) steps.push({ id: 'tech', stage: stage.id });
  steps.push({ id: 'ex', stage: stage.id });
  const rev = reviewStage(stage.id);
  if (rev) steps.push({ id: 'rev', stage: rev.id });
  if (stage.excerpt) steps.push({ id: 'extrait', stage: stage.id });
  const plan = { day, stage: stage.id, steps, done: {}, maintenance: !cur };
  save({ sess: plan });
  return plan;
}
export function sessionMark(stepId, summary) {
  const s = read();
  if (!s.sess) return null;
  const sess = { ...s.sess, done: { ...(s.sess.done || {}), [stepId]: summary || 'fait' } };
  save({ sess });
  return sess;
}
export const sessionDone = plan => plan.steps.every(x => plan.done[x.id]);

/* ------------------------------------------------------------------ */
/* Bilan (trois minutes) et chiffres                                    */
/* ------------------------------------------------------------------ */
/** Le bilan en cours (résultats des minutes déjà faites aujourd'hui), gardé si l'on quitte la page. */
export function bilanTmp(now = Date.now()) {
  const t = read().btmp;
  return t && t.day === dayKey(now) ? t : { day: dayKey(now) };
}
export const setBilanTmp = t => save({ btmp: t });
export const clearBilanTmp = () => save({ btmp: null });
export const BILAN_EVERY = 18; // jours de lecture dans le parcours, environ trois semaines
/** Le bilan est-il dû ? Jamais fait, ou 18 jours de travail dans le parcours depuis le dernier. */
export function bilanInfo() {
  const s = read();
  const bilans = s.bilans || [];
  const last = bilans[bilans.length - 1] || null;
  const prev = bilans[bilans.length - 2] || null;
  const since = last ? new Set((s.runs || []).filter(r => r.at > last.at).map(r => dayKey(r.at))).size : 0;
  return { last, prev, count: bilans.length, since, due: !last || since >= BILAN_EVERY };
}
/**
 * Enregistre un bilan { int, chord, photo } (chacun : le résultat de sa minute, ou null). Place le parcours : une
 * étape dont le critère principal est atteint au bilan (au piano) est validée d'office. Renvoie les étapes placées.
 */
export function saveBilan(b, now = Date.now()) {
  const s = read();
  const bilans = [...(s.bilans || []), { at: now, int: b.int || null, chord: b.chord || null, photo: b.photo || null }].slice(-30);
  save({ bilans });
  const placed = [];
  const pairs = [['intervalles', b.int], ['accords', b.chord], ['avance', b.photo]];
  for (const [id, r] of pairs) {
    const S = stageById(id);
    if (!r || !S || stOf(id).done) continue;
    // l'étape 7 demande aussi des extraits : le bilan ne valide que sa partie « photo »
    if (S.crit.length === 1 && S.crit[0].test(r)) { placeStage(id); placed.push(id); }
  }
  return placed;
}
/** Courbes des chiffres, jour par jour : meilleur coup d'œil (intervalles, accords) et meilleur empan. */
export function dailyMetrics(days = 60, now = Date.now()) {
  const since = now - days * 864e5;
  const by = new Map();
  for (const r of read().runs || []) {
    if (r.at < since) continue;
    const k = dayKey(r.at);
    const o = by.get(k) || { day: k, intervals: null, chords: null, deuxmains: null, span: null, chain3: null, chain4: null, leaps: null, prog: null, looks: null };
    if (r.kind === 'glance' && Number.isFinite(r.thr) && r.n >= 8) o[r.what] = o[r.what] == null ? r.thr : Math.min(o[r.what], r.thr);
    if (r.kind === 'photo' && Number.isFinite(r.span)) o.span = o.span == null ? r.span : Math.max(o.span, r.span);
    if (r.kind === 'chain' && r.n) { const kk = `chain${r.level}`; o[kk] = Math.max(o[kk] ?? 0, r.good / r.n); }
    if (r.kind === 'leaps' && Number.isFinite(r.landAcc)) o.leaps = Math.max(o.leaps ?? 0, r.landAcc);
    if (r.kind === 'prog' && Number.isFinite(r.chordAcc)) o.prog = Math.max(o.prog ?? 0, r.chordAcc);
    if (r.looks != null) o.looks = o.looks == null ? r.looks : Math.min(o.looks, r.looks);
    by.set(k, o);
  }
  return [...by.values()].sort((a, b) => (a.day < b.day ? -1 : 1));
}
/** Une ligne pour l'accueil et la page Lecture à vue. */
export function pathLine() {
  const s = read();
  if (!s.runs?.length && !s.bilans?.length && !Object.keys(s.st || {}).length) return null;
  const cur = currentStage();
  return cur ? `Lire par formes : étape ${cur.n}, ${cur.title.charAt(0).toLowerCase()}${cur.title.slice(1)}` : 'Lire par formes : étapes jouables validées, entretien';
}
