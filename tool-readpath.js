// « Lire par formes » (V10) : les pages du parcours de lecture. La carte en tête de la page Lecture à vue, la page du
// parcours (#/lire), la page d'une étape (#/lire/etape/<id>), la séance d'un bouton (#/lire/seance) et le bilan de
// trois minutes (#/lire/bilan). L'état est dans readpath.js ; les exercices dans tool-glance.js et tool-photo.js ; les
// techniques dans content-lireformes.js, rendues comme les chapitres de théorie (steps.js).
import { h, esc, fmtPct } from './util.js';
import { midi } from './midi.js';
import { ensureAbcjs } from './lazy.js';
import { renderSteps, frenchSpacing } from './steps.js';
import { lineChart } from './charts.js';
import { lessonById } from './content-index.js';
import {
  STAGES, AXES, stageById, isBuilt, currentStage, stageStatus, markTechRead, placeStage, sessionPlan, sessionMark,
  sessionDone, STEP_LABEL, bilanInfo, saveBilan, recordRun, dailyMetrics, readState, THR, SPAN_GOAL, INT_CONF, CHORD_CONF,
  bilanTmp, setBilanTmp, clearBilanTmp, BILAN_EVERY,
} from './readpath.js';
import { TECHNIQUES } from './content-lireformes.js';

const AXIS_CLS = { int: 'ax-int', chord: 'ax-chord', eyes: 'ax-eyes' };
const lc = s => s.charAt(0).toLowerCase() + s.slice(1);
const fmtMs = ms => (ms == null ? '—' : `${ms} ms`);
const fmtSpan = n => (n == null ? '—' : `${String(n).replace('.', ',')} notes`);
const started = () => { const s = readState(); return !!((s.runs || []).length || (s.bilans || []).length || Object.keys(s.st || {}).length); };

/** Ce qu'il reste à faire pour une étape, en une ligne. */
function statusLine(S) {
  if (!isBuilt(S)) return `arrive avec la version ${S.built}`;
  const st = stageStatus(S.id);
  if (st.done) return st.placed ? '✓ validée d’office' : '✓ validée';
  if (!st.started) return 'à faire';
  return st.parts.map(p => (p.kind === 'days' ? `${p.have} jour${p.have > 1 ? 's' : ''} sur ${p.need}` : `${p.have} sur ${p.need}`)).join(' · ');
}

/* ------------------------------------------------------------------ */
/* Montage des exercices, de la technique et de l'extrait               */
/* ------------------------------------------------------------------ */
/** Monte l'exercice d'une étape ; renvoie une fonction d'arrêt (le module se charge à la demande). */
function mountExercise(host, S, extra = {}) {
  let un = null, gone = false;
  host.append(h('p', { class: 'w-loading' }, 'Chargement…'));
  const go = async () => {
    await ensureAbcjs();
    if (gone) return;
    host.innerHTML = '';
    if (S.ex.kind === 'glance') { const m = await import('./tool-glance.js'); if (!gone) un = m.mountGlance(host, { what: S.ex.what, conf: S.ex.conf, stage: S.id, ...extra }); }
    else if (S.ex.kind === 'photo') { const m = await import('./tool-photo.js'); if (!gone) un = m.mountPhoto(host, { stage: S.id, ...extra }); }
    else if (S.ex.kind === 'chain' || S.ex.kind === 'leaps') { const m = await import('./tool-chain.js'); if (!gone) un = m.mountTempoDrill(host, { level: S.ex.level, stage: S.id, ...extra }); }
    frenchSpacing(host);
  };
  go().catch(e => { host.innerHTML = ''; host.append(h('div', { class: 'callout warn' }, h('div', { class: 'c-title' }, 'Affichage impossible'), h('p', {}, e.message))); });
  return () => { gone = true; try { un?.(); } catch (e) { /* */ } };
}
/** La technique d'une étape, en étapes repliables (comme un chapitre de théorie). */
function mountTechnique(host, S) {
  const T = TECHNIQUES[S.tech];
  if (!T) return () => {};
  const body = h('div', { class: 'prose lf-tech' });
  host.append(body);
  const un = renderSteps(body, { id: T.id, body: T.body });
  frenchSpacing(body);
  return un;
}
/** Un extrait choisi pour l'étape ; sa première lecture compte pour les critères (« Regard en avant » à l'étape 7). */
function mountExcerpt(host, S, onResult) {
  let un = null, gone = false;
  if (S.excerpt.q) host.append(h('div', { class: 'callout exo lf-q' }, h('div', { class: 'c-title' }, 'Avant de jouer'), h('p', { class: 'small mb-0' }, S.excerpt.q)));
  const w = h('div');
  host.append(w);
  ensureAbcjs().then(() => import('./tool-sight.js')).then(m => {
    if (gone) return;
    un = m.mountSight(w, {
      title: 'L’extrait', levels: S.excerpt.levels, level: S.excerpt.level, lookahead: !!S.excerpt.lookahead, feature: S.excerpt.feature || null,
      onResult: r => {
        const { validated } = recordRun({ kind: 'excerpt', mask: !!r.mask, accuracy: r.accuracy, first: r.first, level: r.level }, { stage: S.id });
        onResult?.(r, validated);
      },
    });
    frenchSpacing(w);
  }).catch(e => { w.textContent = e.message; });
  return () => { gone = true; try { un?.(); } catch (e) { /* */ } };
}
const lessonLinks = S => (S.lessons || []).map(id => lessonById(id)).filter(Boolean)
  .map(l => h('a', { href: `#/lecon/${l.id}` }, l.title));

/* ------------------------------------------------------------------ */
/* Carte en tête de la page Lecture à vue                               */
/* ------------------------------------------------------------------ */
export function mountPathCard(el) {
  const cur = currentStage();
  const b = bilanInfo();
  const card = h('div', { class: 'card lf-card' });
  const top = h('div', { class: 'card-top' }, h('span', { class: 'eyebrow' }, 'Lire par formes'), h('span', { class: 'small muted' }, 'intervalles · accords · yeux sur la partition'));
  const btns = h('div', { class: 'btn-row' });
  if (!started()) {
    card.append(top, h('h3', {}, 'Lire plus vite : des formes, pas des notes'),
      h('p', { class: 'small' }, 'Un parcours de huit étapes, à faire quand tu veux : une technique, un exercice avec un critère, puis un extrait. On commence par un bilan de trois minutes : ton coup d’œil sur les intervalles et les accords, et ton empan.'));
    btns.append(h('a', { class: 'btn primary', href: '#/lire/bilan' }, 'Le bilan (3 minutes)'), h('a', { class: 'btn', href: '#/lire' }, 'Le parcours'));
  } else {
    const plan = readState().sess;
    const doneToday = plan && plan.day === new Date().toISOString().slice(0, 10) && sessionDone(plan);
    card.append(top, h('h3', {}, cur ? `Étape ${cur.n} sur 8 : ${lc(cur.title)}` : 'Étapes jouables validées : entretien'),
      h('p', { class: 'small' }, cur ? `${statusLine(cur)}. ${cur.goal}` : 'La séance fait tourner les étapes déjà validées ; la suite du parcours arrive avec les prochaines versions.'));
    btns.append(h('a', { class: 'btn primary', href: '#/lire/seance' }, doneToday ? 'Séance faite ✓ · refaire' : 'Continuer (≈ 10 min)'), h('a', { class: 'btn', href: '#/lire' }, 'Le parcours'));
    if (b.due) btns.append(h('a', { class: 'btn ghost', href: '#/lire/bilan' }, b.count ? 'Bilan conseillé' : 'Le bilan (3 min)'));
  }
  card.append(btns);
  el.append(card);
  frenchSpacing(card);
  return () => {};
}

/* ------------------------------------------------------------------ */
/* Page du parcours                                                     */
/* ------------------------------------------------------------------ */
export function mountPathPage(el) {
  const cur = currentStage();
  const b = bilanInfo();
  const wrap = h('div', { class: 'lf-page' });
  el.append(wrap);
  // la séance
  const s1 = h('div', { class: 'card lf-sess' });
  if (!started()) {
    s1.append(h('h3', {}, 'Par où commencer'), h('p', { class: 'small' }, 'Fais d’abord le bilan : trois minutes au piano. Il mesure ton coup d’œil (intervalles, accords) et ton empan, et valide d’office les étapes que tu maîtrises déjà. Ensuite, un seul bouton : la séance du jour, environ dix minutes.'),
      h('div', { class: 'btn-row' }, h('a', { class: 'btn primary', href: '#/lire/bilan' }, 'Le bilan (3 minutes)'), h('a', { class: 'btn', href: '#/lire/seance' }, 'Commencer sans bilan')));
  } else {
    const plan = sessionPlan();
    const done = sessionDone(plan);
    const S = stageById(plan.stage);
    s1.append(h('div', { class: 'card-top' }, h('span', { class: 'eyebrow' }, 'Ta séance'), h('span', { class: 'small muted' }, '≈ 10 minutes, quand tu veux')),
      h('h3', {}, plan.maintenance ? `Entretien : ${lc(S.title)}` : `Étape ${S.n} : ${lc(S.title)}`),
      h('ol', { class: 'small lf-plan' }, ...plan.steps.map(x => h('li', { class: plan.done[x.id] ? 'done' : '' }, `${STEP_LABEL[x.id]}${x.id === 'rev' ? ` : ${lc(stageById(x.stage).title)}` : ''}`, plan.done[x.id] ? h('span', { class: 'muted' }, ` · ${plan.done[x.id]}`) : null))),
      h('div', { class: 'btn-row' }, h('a', { class: 'btn primary', href: '#/lire/seance' }, done ? 'Séance faite ✓ · refaire un exercice' : Object.keys(plan.done).length ? 'Reprendre la séance' : 'Commencer la séance')));
  }
  // le bilan
  const s2 = h('div', { class: 'card lf-bilan' });
  s2.append(h('div', { class: 'card-top' }, h('span', { class: 'eyebrow' }, 'Bilan'), h('span', { class: 'small muted' }, b.count ? `${b.count} fait${b.count > 1 ? 's' : ''}` : 'trois minutes')));
  if (b.last) {
    const cmp = (cur0, prev0, lowerBetter, f) => (prev0 == null || cur0 == null ? '' : cur0 === prev0 ? ' (comme la dernière fois)' : ` (avant : ${f(prev0)})`);
    s2.append(h('ul', { class: 'small lf-nums' },
      h('li', {}, 'Coup d’œil, intervalles : ', h('b', {}, fmtMs(b.last.int?.thr)), cmp(b.last.int?.thr, b.prev?.int?.thr, true, fmtMs)),
      h('li', {}, 'Coup d’œil, accords : ', h('b', {}, fmtMs(b.last.chord?.thr)), cmp(b.last.chord?.thr, b.prev?.chord?.thr, true, fmtMs)),
      h('li', {}, 'Empan : ', h('b', {}, fmtSpan(b.last.photo?.span)), cmp(b.last.photo?.span, b.prev?.photo?.span, false, fmtSpan))),
      h('p', { class: 'small muted' }, b.due ? 'Un nouveau bilan est conseillé : il montre ce qui a bougé.' : `Prochain bilan conseillé après ${BILAN_EVERY} jours de lecture dans le parcours (${b.since} pour l’instant).`));
  } else s2.append(h('p', { class: 'small' }, 'Pas encore de bilan.'));
  s2.append(h('div', { class: 'btn-row' }, h('a', { class: 'btn' + (b.due ? ' primary' : ''), href: '#/lire/bilan' }, b.count ? 'Refaire le bilan' : 'Faire le bilan')));
  wrap.append(h('div', { class: 'grid cols-2 lf-top' }, s1, s2));
  // les étapes
  wrap.append(h('div', { class: 'section-title mt-3' }, h('h2', {}, 'Les huit étapes'), h('span', { class: 'small' }, 'l’ordre est conseillé, pas imposé')));
  const list = h('ol', { class: 'lf-stages' });
  for (const S of STAGES) {
    const st = isBuilt(S) ? stageStatus(S.id) : null;
    const inner = [h('span', { class: 'lf-n' + (st?.done ? ' done' : '') }, st?.done ? '✓' : String(S.n)),
      h('span', { class: 'lf-main' }, h('b', {}, S.title), h('small', {}, S.goal)),
      h('span', { class: 'lf-side' }, h('span', { class: `lf-ax ${AXIS_CLS[S.axis]}` }, AXES[S.axis]), h('small', { class: cur && cur.id === S.id ? 'lf-cur' : '' }, cur && cur.id === S.id ? `en cours · ${statusLine(S)}` : statusLine(S)))];
    list.append(h('li', { class: isBuilt(S) ? '' : 'soon' }, isBuilt(S) ? h('a', { href: `#/lire/etape/${S.id}` }, ...inner) : h('div', {}, ...inner)));
  }
  wrap.append(list);
  // les chiffres
  const days = dailyMetrics(60);
  const series = [['intervals', 'Coup d’œil, intervalles (ms ; plus bas = plus rapide)', THR.intervals], ['chords', 'Coup d’œil, accords (ms)', THR.chords], ['span', 'Empan (notes retenues d’un regard)', null],
    ['leaps', 'Sauts : arrivées justes (%)', 'pct'], ['chain4', 'Chaînes réussies, lire le mouvement (%)', 'pct'], ['prog', 'Enchaînements : accords justes (%)', 'pct'],
    ['deuxmains', 'Coup d’œil, deux mains et formules (ms)', THR.deuxmains]];
  const fmtOf = (k, v) => (k === 'span' ? fmtSpan(v) : k === 'leaps' || k === 'prog' || k.startsWith('chain') ? `${Math.round(v * 100)} %` : fmtMs(v));
  const charts = series.map(([k, title, thr]) => {
    const pts = days.filter(d => d[k] != null);
    if (pts.length < 2) return null;
    const pct = thr === 'pct';
    return lineChart({ values: pts.map(d => (pct ? Math.round(d[k] * 100) : d[k])), tips: pts.map(d => `${d.day.split('-').reverse().join('/')} : ${fmtOf(k, d[k])}`), title, yMin: 0, yMax: pct ? 100 : null,
      band: pct ? [85, 100] : thr ? [0, thr] : [SPAN_GOAL, Math.max(SPAN_GOAL + 1, ...pts.map(d => d[k]))] });
  }).filter(Boolean);
  // les regards au clavier, tels que tu les déclares après les chaînes et les sauts
  const looks = (readState().runs || []).filter(r => r.looks != null).slice(-10);
  const looksLine = looks.length >= 2 ? h('p', { class: 'small' }, 'Regards au clavier, sur tes ', String(looks.length), ' dernières séries : ',
    h('b', {}, `jamais ${looks.filter(r => r.looks === 0).length}`), `, une ou deux fois ${looks.filter(r => r.looks === 1).length}, plus souvent ${looks.filter(r => r.looks === 2).length}.`) : null;
  if (charts.length || looksLine) wrap.append(h('div', { class: 'section-title mt-3' }, h('h2', {}, 'Tes chiffres')), ...charts, ...(looksLine ? [looksLine] : []));
  // pourquoi
  wrap.append(h('details', { class: 'more mt-3' }, h('summary', {}, h('span', { class: 'more-tag' }, 'Pour aller plus loin'), ' Pourquoi lire par formes'),
    h('div', { class: 'more-body', html: `
<p>Les bons lecteurs fixent moins de notes, moins longtemps, et prennent plus d’information à chaque regard (Goolsby, 1994 ; Waters et al., 1997). Chez les pianistes, reconnaître un accord présenté brièvement est ce qui est le plus lié à la lecture à vue (Waters, Townsend et Underwood, 1998). Les yeux ont environ une seconde d’avance chez tous ; les professionnels y logent environ quatre notes, les amateurs deux (Furneaux et Land, 1999).</p>
<p>Les entraînements à la lecture à vue ont des effets modestes (Mishra, 2014, 92 études). Ceux qui marchent contrôlent le temps de présentation de la partition (c’est le coup d’œil), font entendre ce qu’on lit (le son après chaque réponse) et font beaucoup lire (l’extrait de chaque séance). Les exercices d’intervalles seuls, sans ces éléments, n’en font pas partie.</p>
<p>Regarder le clavier : chez 22 pianistes, moins ils le regardaient, meilleur était leur jeu (Cara, 2023) ; sauter loin sans regarder dépend surtout de l’habitude des sauts (Lehmann et Ericsson, 1996). Le but n’est pas de ne jamais regarder, mais de regarder moins, brièvement, avant un déplacement.</p>
<p class="small muted">Le cahier des charges complet, avec les sources, est dans le projet (cdc-lecture).</p>` })));
  frenchSpacing(wrap);
  return () => {};
}

/* ------------------------------------------------------------------ */
/* Page d'une étape                                                     */
/* ------------------------------------------------------------------ */
export function mountStagePage(el, id) {
  const S = stageById(id);
  if (!S || !isBuilt(S)) { el.append(h('p', {}, 'Cette étape n’est pas encore disponible.'), h('a', { href: '#/lire' }, 'Retour au parcours')); return () => {}; }
  const offs = [];
  const st = stageStatus(S.id);
  const head = h('div', { class: 'lf-stage-head' });
  const renderHead = () => {
    const x = stageStatus(S.id);
    head.innerHTML = '';
    head.append(h('p', { class: 'small' }, h('span', { class: `lf-ax ${AXIS_CLS[S.axis]}` }, AXES[S.axis]), ' ', `Étape ${S.n} sur 8. Pour la valider :`),
      h('ul', { class: 'small lf-crit' }, ...x.parts.map(p => h('li', { class: p.ok ? 'ok' : '' }, `${p.ok ? '✓ ' : ''}${p.text} : `, h('b', {}, p.kind === 'days' ? `${p.have} jour${p.have > 1 ? 's' : ''} sur ${p.need}` : `${p.have} sur ${p.need}`)))));
    const b = h('button', { class: 'btn sm ghost', type: 'button' }, x.done && x.placed ? 'Annuler « déjà acquise »' : 'Déjà acquise');
    b.addEventListener('click', () => { placeStage(S.id, { undo: x.done && x.placed }); renderHead(); });
    if (!x.done || x.placed) head.append(h('div', { class: 'btn-row' }, b));
    if (x.done) head.prepend(h('div', { class: 'callout key' }, h('div', { class: 'c-title' }, x.placed ? 'Étape validée d’office' : 'Étape validée'), h('p', { class: 'small mb-0' }, 'Tu peux continuer à t’y entraîner : elle revient en révision dans les séances.')));
  };
  renderHead();
  el.append(head);
  // la technique (repliée une fois lue)
  const techHost = h('div');
  const techSec = h('div', { class: 'mt-2' }, h('div', { class: 'section-title' }, h('h2', {}, 'La technique')), techHost);
  el.append(techSec);
  if (st.tech) {
    const det = h('details', { class: 'more' }, h('summary', {}, h('span', { class: 'more-tag' }, 'Relire'), ` ${TECHNIQUES[S.tech].title}`));
    const body = h('div', { class: 'more-body' });
    det.append(body);
    techHost.append(det);
    let mounted = false;
    det.addEventListener('toggle', () => { if (det.open && !mounted) { mounted = true; offs.push(mountTechnique(body, S)); } });
  } else {
    offs.push(mountTechnique(techHost, S));
    const read = h('button', { class: 'btn', type: 'button' }, 'J’ai lu la technique');
    read.addEventListener('click', () => { markTechRead(S.id); read.replaceWith(h('span', { class: 'small muted' }, '✓ Lue. Elle sera repliée la prochaine fois.')); });
    techHost.append(h('div', { class: 'btn-row mt-2' }, read));
  }
  // l'exercice
  const exHost = h('div');
  el.append(h('div', { class: 'section-title mt-3' }, h('h2', {}, 'L’exercice')), exHost);
  offs.push(mountExercise(exHost, S, { onFinish: () => renderHead() }));
  // l'extrait
  const xHost = h('div');
  el.append(h('div', { class: 'section-title mt-3' }, h('h2', {}, 'Un extrait pour l’appliquer')), xHost);
  offs.push(mountExcerpt(xHost, S, () => renderHead()));
  const links = lessonLinks(S);
  if (links.length) el.append(h('p', { class: 'small mt-3' }, 'Dans les leçons de lecture : ', ...links.flatMap((a, i) => (i ? [' · ', a] : [a]))));
  el.append(h('p', { class: 'small' }, h('a', { href: '#/lire' }, '← Le parcours')));
  frenchSpacing(el);
  return () => offs.forEach(f => { try { f(); } catch (e) { /* */ } });
}

/* ------------------------------------------------------------------ */
/* La séance d'un bouton                                                */
/* ------------------------------------------------------------------ */
const summaryOf = res => (!res ? 'fait' : res.kind === 'glance' ? `coup d’œil ${fmtMs(res.thr)}, ${fmtPct(res.acc)}` : res.kind === 'photo' ? `empan ${fmtSpan(res.span)}`
  : res.kind === 'chain' ? `${res.good} chaîne${res.good > 1 ? 's' : ''} sur ${res.n}` : res.kind === 'leaps' ? `arrivées ${fmtPct(res.landAcc ?? 0)}`
    : res.kind === 'prog' ? `accords ${fmtPct(res.chordAcc ?? 0)}`
    : res.kind === 'excerpt' ? `${fmtPct(res.accuracy)} de notes justes` : 'fait');
export function mountSession(el) {
  let plan = sessionPlan();
  const frame = h('div', { class: 'w-frame warmup lf-session' });
  const headSub = h('span', { class: 'w-sub' });
  const S0 = stageById(plan.stage);
  frame.append(h('div', { class: 'w-head' }, h('span', { class: 'w-title' }, plan.maintenance ? `Entretien · ${S0.title}` : `Étape ${S0.n} · ${S0.title}`), headSub));
  const steps = h('div', { class: 'wu-steps', role: 'tablist', 'aria-label': 'Les temps de la séance' });
  const why = h('p', { class: 'small wu-why' });
  const host = h('div', { class: 'wu-host' });
  const after = h('div', { class: 'wu-after' });
  frame.append(h('div', { class: 'w-body' }, steps, why, host, after));
  el.append(frame);
  let cleanup = null, current = null, gen = 0;
  const stepOf = id => plan.steps.find(x => x.id === id);
  const WHY = {
    tech: x => `La technique de l’étape ${stageById(x.stage).n} : deux minutes, avec des exemples à jouer. Elle sera repliée ensuite.`,
    ex: x => `${stageById(x.stage).title} : ${lc(stageById(x.stage).goal)}`,
    rev: x => `Révision : ${lc(stageById(x.stage).title)}. Alterner les exercices fait mieux retenir que les enchaîner.`,
    extrait: () => 'Le transfert : la technique sur une vraie partition. Prépare-toi, puis joue sans t’arrêter.',
  };
  const renderSteps = () => {
    steps.innerHTML = '';
    plan.steps.forEach((x, i) => {
      const done = plan.done[x.id];
      const b = h('button', { type: 'button', role: 'tab', class: 'wu-step' + (x.id === current ? ' on' : '') + (done ? ' done' : ''), 'aria-selected': String(x.id === current) },
        h('span', { class: 'wu-n' }, done ? '✓' : String(i + 1)), h('span', {}, h('b', {}, STEP_LABEL[x.id]), h('small', {}, done || (x.id === 'tech' ? '2 min' : x.id === 'extrait' ? '3 à 4 min' : '1 min'))));
      b.addEventListener('click', () => open(x.id));
      steps.append(b);
    });
    const n = plan.steps.filter(x => plan.done[x.id]).length;
    headSub.textContent = sessionDone(plan) ? 'faite aujourd’hui' : `${n} sur ${plan.steps.length}`;
  };
  const renderAfter = (validated = []) => {
    after.innerHTML = '';
    if (validated.length) after.append(h('div', { class: 'callout key' }, h('div', { class: 'c-title' }, `Étape validée : ${validated.map(v => lc(stageById(v).title)).join(', ')}`), h('p', { class: 'small mb-0' }, 'La prochaine séance passera à l’étape suivante.')));
    const i = plan.steps.findIndex(x => x.id === current);
    const nx = plan.steps.slice(i + 1).concat(plan.steps.slice(0, i)).find(x => !plan.done[x.id]);
    if (plan.done[current] && nx) {
      const go = h('button', { class: 'btn primary', type: 'button' }, `Suivant : ${STEP_LABEL[nx.id]}`);
      go.addEventListener('click', () => open(nx.id));
      const again = current === 'ex' || current === 'rev' ? h('button', { class: 'btn', type: 'button' }, 'Encore une minute') : null;
      again?.addEventListener('click', () => open(current));
      after.append(h('div', { class: 'btn-row' }, go, again));
    } else if (sessionDone(plan)) {
      after.append(h('div', { class: 'callout key wu-fin' }, h('div', { class: 'c-title' }, 'Séance faite'),
        h('p', { class: 'small' }, plan.steps.map(x => `${STEP_LABEL[x.id]} : ${plan.done[x.id]}`).join(' · ') + '.'),
        h('div', { class: 'btn-row' }, h('a', { class: 'btn primary', href: '#/lire' }, 'Le parcours'), h('a', { class: 'btn', href: '#/outils/lecture' }, 'Lecture à vue'))));
    }
    frenchSpacing(after);
  };
  async function open(id) {
    const my = ++gen;
    current = id;
    try { cleanup?.(); } catch (e) { /* */ }
    cleanup = null;
    host.innerHTML = '';
    const x = stepOf(id);
    const S = stageById(x.stage);
    why.textContent = WHY[id](x);
    renderSteps(); renderAfter();
    if (id === 'tech') {
      const un = mountTechnique(host, S);
      const done = h('button', { class: 'btn primary', type: 'button' }, 'J’ai lu : à l’exercice');
      done.addEventListener('click', () => { markTechRead(S.id); plan = sessionMark('tech', 'lue') || plan; renderSteps(); renderAfter(); const nx = plan.steps.find(y => !plan.done[y.id]); if (nx) open(nx.id); });
      host.append(h('div', { class: 'btn-row mt-2' }, done));
      cleanup = un;
      return;
    }
    if (id === 'extrait') {
      cleanup = mountExcerpt(host, S, (r, validated) => { if (my !== gen) return; plan = sessionMark('extrait', summaryOf({ kind: 'excerpt', accuracy: r.accuracy })) || plan; renderSteps(); renderAfter(validated); });
      return;
    }
    cleanup = mountExercise(host, S, { bare: true, onFinish: (res, { validated }) => { if (my !== gen) return; plan = sessionMark(id, summaryOf(res)) || plan; renderSteps(); renderAfter(validated); } });
  }
  const first = plan.steps.find(x => !plan.done[x.id]);
  if (first) open(first.id); else { current = plan.steps[plan.steps.length - 1].id; renderSteps(); renderAfter(); }
  return () => { gen++; try { cleanup?.(); } catch (e) { /* */ } };
}

/* ------------------------------------------------------------------ */
/* Le bilan (trois minutes)                                             */
/* ------------------------------------------------------------------ */
const BILAN_STEPS = [
  { id: 'int', label: 'Intervalles', sub: '1 min', why: 'Coup d’œil sur les intervalles : de la seconde à l’octave, dans les deux clés.' },
  { id: 'chord', label: 'Accords', sub: '1 min', why: 'Coup d’œil sur les accords : état fondamental, renversements, septième de dominante.' },
  { id: 'photo', label: 'Photo', sub: '1 min', why: 'Photo : une mesure vue deux secondes, jouée de mémoire. Elle mesure ton empan.' },
];
export function mountBilan(el) {
  let tmp = bilanTmp();
  const intro = h('p', { class: 'small' }, midi.status === 'ready'
    ? 'Trois minutes, au piano. Le bilan mesure ton coup d’œil (le temps d’affichage auquel tu réussis environ 85 % des formes) et ton empan. Une étape dont tu atteins déjà le critère est validée d’office.'
    : 'Le piano n’est pas branché : tu peux faire le bilan avec les boutons et le clavier à l’écran, mais seul un bilan au piano valide des étapes d’office.');
  const frame = h('div', { class: 'w-frame warmup lf-bilan-run' });
  const steps = h('div', { class: 'wu-steps', role: 'tablist', 'aria-label': 'Les trois minutes du bilan' });
  const why = h('p', { class: 'small wu-why' });
  const host = h('div', { class: 'wu-host' });
  const after = h('div', { class: 'wu-after' });
  frame.append(h('div', { class: 'w-head' }, h('span', { class: 'w-title' }, 'Bilan · 3 minutes'), h('span', { class: 'w-sub' }, 'intervalles, accords, photo')), h('div', { class: 'w-body' }, steps, why, host, after));
  el.append(intro, frame);
  let cleanup = null, current = null, gen = 0;
  const renderSteps = () => {
    steps.innerHTML = '';
    BILAN_STEPS.forEach((x, i) => {
      const r = tmp[x.id];
      const b = h('button', { type: 'button', role: 'tab', class: 'wu-step' + (x.id === current ? ' on' : '') + (r ? ' done' : ''), 'aria-selected': String(x.id === current) },
        h('span', { class: 'wu-n' }, r ? '✓' : String(i + 1)), h('span', {}, h('b', {}, x.label), h('small', {}, r ? (x.id === 'photo' ? fmtSpan(r.span) : fmtMs(r.thr)) : x.sub)));
      b.addEventListener('click', () => open(x.id));
      steps.append(b);
    });
  };
  const finish = () => {
    const prev = bilanInfo().last;
    // les trois minutes comptent aussi pour les critères des étapes (jours de réussite) et pour les courbes
    for (const k of ['int', 'chord', 'photo']) if (tmp[k]) recordRun(tmp[k], { stage: null });
    const placed = saveBilan({ int: tmp.int, chord: tmp.chord, photo: tmp.photo });
    const res = { ...tmp };
    clearBilanTmp();
    tmp = bilanTmp();
    after.innerHTML = '';
    const row = (label, v, p, f) => h('tr', {}, h('td', {}, label), h('td', {}, h('b', {}, f(v))), h('td', { class: 'muted' }, p == null ? '—' : f(p)));
    after.append(h('div', { class: 'callout key wu-fin' }, h('div', { class: 'c-title' }, 'Bilan enregistré'),
      h('table', { class: 'lf-table small' }, h('thead', {}, h('tr', {}, h('th', {}, ''), h('th', {}, 'Aujourd’hui'), h('th', {}, 'Bilan précédent'))),
        h('tbody', {}, row('Coup d’œil, intervalles', res.int?.thr, prev?.int?.thr, fmtMs), row('Coup d’œil, accords', res.chord?.thr, prev?.chord?.thr, fmtMs), row('Empan', res.photo?.span, prev?.photo?.span, fmtSpan))),
      h('p', { class: 'small' }, placed.length ? `Validées d’office : ${placed.map(id => `étape ${stageById(id).n} (${lc(stageById(id).title)})`).join(', ')}.` : 'Aucune étape validée d’office : le parcours commence à l’étape 1.',
        ` Repères de départ : ${THR.intervals} ms pour les intervalles, ${THR.chords} ms pour les accords, ${SPAN_GOAL} notes d’empan.`),
      h('div', { class: 'btn-row' }, h('a', { class: 'btn primary', href: '#/lire/seance' }, 'La séance du jour'), h('a', { class: 'btn', href: '#/lire' }, 'Le parcours'))));
    try { cleanup?.(); } catch (e) { /* */ }
    cleanup = null;
    host.innerHTML = '';
    current = null;
    renderSteps();
    frenchSpacing(after);
  };
  async function open(id) {
    const my = ++gen;
    current = id;
    try { cleanup?.(); } catch (e) { /* */ }
    cleanup = null;
    host.innerHTML = '';
    after.innerHTML = '';
    why.textContent = BILAN_STEPS.find(x => x.id === id).why;
    renderSteps();
    await ensureAbcjs();
    if (my !== gen) return;
    const onFinish = res => {
      if (my !== gen) return;
      tmp = { ...bilanTmp(), [id]: res };
      setBilanTmp(tmp);
      renderSteps();
      const nx = BILAN_STEPS.find(x => !tmp[x.id]);
      if (nx) {
        const go = h('button', { class: 'btn primary', type: 'button' }, `Suivant : ${nx.label} (1 min)`);
        go.addEventListener('click', () => open(nx.id));
        after.append(h('div', { class: 'btn-row' }, go));
      } else finish();
    };
    if (id === 'photo') { const m = await import('./tool-photo.js'); if (my === gen) cleanup = m.mountPhoto(host, { bare: true, record: false, fixedStart: true, onFinish }); }
    else { const m = await import('./tool-glance.js'); if (my === gen) cleanup = m.mountGlance(host, { bare: true, record: false, fixedStart: true, what: id === 'int' ? 'intervals' : 'chords', conf: id === 'int' ? INT_CONF : CHORD_CONF, onFinish }); }
    frenchSpacing(host);
  }
  const first = BILAN_STEPS.find(x => !tmp[x.id]);
  open(first ? first.id : 'int');
  return () => { gen++; try { cleanup?.(); } catch (e) { /* */ } };
}
