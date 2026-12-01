// Rendu des leçons en étapes et typographie française (V10 : sortis d'app.js pour servir aussi aux techniques du
// parcours de lecture, tool-readpath.js). Le code est celui de la V6 (renderSteps) et de la V8 (frenchSpacing).
import { h, esc } from './util.js';
import { store } from './store.js';
import { makeW, mountWidgets } from './widgets.js';

/** Typographie française : espace fine insécable avant ? ! ; : et à l'intérieur des guillemets. */
export function frenchSpacing(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: n => (n.parentElement && n.parentElement.closest('svg, script, style, code')) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT,
  });
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  for (const n of nodes) {
    const t = n.nodeValue;
    const r = t.replace(/ ([?!;:»])/g, '\u202F$1').replace(/« /g, '«\u202F').replace(/(op\.|n°|m\.) (\d)/g, '$1\u00A0$2').replace(/(\d) n°/g, '$1\u00A0n°').replace(/(♩\.?|♪) = (\d)/g, '$1\u00A0=\u00A0$2');
    if (r !== t) n.nodeValue = r;
  }
  // V8 : dans les tableaux des leçons, seules les cellules courtes restent sur une ligne (une cellule longue en une seule
  // ligne faisait déborder la page, V7.7)
  for (const td of root.querySelectorAll ? root.querySelectorAll('.prose table td') : []) if (td.textContent.trim().length <= 24) td.classList.add('nw');
}
/**
 * Leçon en étapes (V6, leçons avec steps: true) : chaque titre h2 ouvre une étape repliable, une seule ouverte à la
 * fois. Une étape est cochée quand ses exercices sont faits (ou, sans exercice, quand on passe à la suivante).
 * Les widgets d'une étape fermée ne sont montés qu'à son ouverture. Ce qui précède le premier h2 reste visible.
 */
export function renderSteps(container, l) {
  const { W, cfgs } = makeW();
  container.innerHTML = l.body(W);
  container._core = W._core.slice();
  container._notions = W._notions.slice();
  const heads = [...container.children].filter(x => x.tagName === 'H2');
  if (!heads.length) { const un = mountWidgets(container, cfgs); frenchSpacing(container); return un; }
  const key = `lessonSteps.${l.id}`;
  const saved = store.get(key) || {};
  const doneSet = new Set(saved.done || []);
  const save = patch => store.set(key, { ...(store.get(key) || {}), ...patch });
  const cleanups = [];
  // exercices qui cochent l'étape : « À toi », construction, partition ; les séries d'entraînement restent facultatives
  const counts = x => /\bw-(check|build|spot|clavier)\b/.test(x.className) || (/\bw-quiz\b/.test(x.className) && /^À toi/.test(((cfgs.get(x.dataset.wid || x.dataset.widLazy) || {}).cfg || {}).title || ''));
  const steps = heads.map((hd, i) => {
    const nodes = [];
    let n = hd.nextElementSibling;
    while (n && n.tagName !== 'H2') { nodes.push(n); n = n.nextElementSibling; }
    const det = h('details', { class: 'step' });
    const tick = h('span', { class: 'step-tick', title: 'Étape faite', hidden: !doneSet.has(i) }, '✓');
    const sum = h('summary', {}, h('span', { class: 'step-num' }, `Étape ${i + 1}`), h('span', { class: 'step-title', html: hd.innerHTML }), tick);
    const body = h('div', { class: 'step-body' });
    hd.replaceWith(det);
    det.append(sum, body);
    nodes.forEach(x => body.append(x));
    // V7.6 (pages allégées) : au plus deux exercices visibles, les suivants repliés à leur place ; tableaux repliés
    const ex = [...body.querySelectorAll('[data-wid]')].filter(counts);
    ex.slice(2).forEach(x => { const d = h('details', { class: 'encore' }, h('summary', {}, 'Encore un exercice')); x.replaceWith(d); d.append(x); });
    body.querySelectorAll(':scope > table').forEach(t => { const d = h('details', { class: 'tbl-fold' }, h('summary', {}, 'Le tableau récapitulatif')); t.replaceWith(d); d.append(t); });
    const exos = Math.min(2, ex.length);
    body.querySelectorAll('[data-wid]').forEach(x => { x.dataset.widLazy = x.dataset.wid; delete x.dataset.wid; });
    return { det, body, tick, title: hd.textContent.trim(), exos, got: new Set(), mounted: false };
  });
  const markDone = i => {
    if (doneSet.has(i)) return;
    doneSet.add(i);
    steps[i].tick.hidden = false;
    save({ done: [...doneSet] });
  };
  const mount = st => {
    if (st.mounted) return;
    st.mounted = true;
    st.body.querySelectorAll('[data-wid-lazy]').forEach(x => { x.dataset.wid = x.dataset.widLazy; delete x.dataset.widLazy; });
    cleanups.push(mountWidgets(st.body, cfgs));
    frenchSpacing(st.body);
  };
  let all = false;
  steps.forEach((st, i) => {
    st.det.addEventListener('toggle', () => {
      if (!st.det.open) return;
      mount(st);
      save({ open: i });
      if (!all) steps.forEach((o, j) => { if (j !== i && o.det.open) o.det.open = false; });
    });
    // exercices de l'étape : coche quand tous ont été faits une fois
    st.body.addEventListener('exo-done', e => {
      const w = e.target.closest('[data-wid]');
      if (w && !counts(w)) return;
      if (w && w.closest('details.encore')) return; // les exercices « Encore » sont en plus
      st.got.add(w ? w.dataset.wid : String(st.got.size));
      if (st.got.size >= st.exos) markDone(i);
    });
    const foot = h('div', { class: 'step-foot' });
    if (i < steps.length - 1) {
      const nx = steps[i + 1];
      const b = h('button', { class: 'btn primary step-next', type: 'button', html: `Étape suivante : <span class="step-next-t">${esc(nx.title)}</span> →` });
      b.addEventListener('click', () => {
        if (!st.exos) markDone(i);
        nx.det.open = true;
        requestAnimationFrame(() => nx.det.scrollIntoView({ behavior: 'smooth', block: 'start' }));
      });
      foot.append(b);
      if (st.exos) foot.append(h('span', { class: 'small muted' }, 'L’étape se coche quand ses exercices sont faits.'));
    } else {
      foot.append(h('span', { class: 'small muted' }, 'Dernière étape. Quand tout est fait, marque la leçon comme terminée, en bas de la page.'));
      if (!st.exos) st.det.addEventListener('toggle', () => { if (st.det.open) markDone(i); });
    }
    st.body.append(foot);
  });
  // en tête : nombre d'étapes, tout ouvrir
  const allBtn = h('button', { class: 'btn sm ghost', type: 'button' }, 'Tout ouvrir');
  allBtn.addEventListener('click', () => {
    all = !all;
    allBtn.textContent = all ? 'Une étape à la fois' : 'Tout ouvrir';
    if (all) steps.forEach(st => { st.det.open = true; });
    else steps.forEach((st, j) => { st.det.open = j === (store.get(key)?.open ?? 0); });
  });
  const intro = h('div', { class: 'steps-head' }, h('span', { class: 'small' }, `${steps.length} étapes, une à la fois : une idée, un exemple, un exercice.`), allBtn);
  steps[0].det.before(intro);
  // d'abord ce qui est hors des étapes (les étapes fermées gardent leurs widgets en attente), puis l'étape ouverte
  cleanups.push(mountWidgets(container, cfgs));
  frenchSpacing(container);
  const openIdx = Number.isInteger(saved.open) && saved.open < steps.length ? saved.open : 0;
  steps[openIdx].det.open = true;
  mount(steps[openIdx]);
  return () => cleanups.forEach(fn => { try { fn(); } catch (e) { /* */ } });
}
