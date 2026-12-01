// V11 « L'essentiel » : la théorie en douze fiches (content-fiches.js, tirées des chapitres de la V10.2).
// Chaque fiche : l'essentiel en quelques lignes, puis une série de six questions corrigées (environ deux minutes) ;
// « Un peu de tout » mêle les douze. La série reprend celle de l'ancien tool-mastery.js (V6.1), avec les mêmes données :
// mastery.lessons.<id> = { last: { at, ok, n }, miss: [ids] } (les questions manquées reviennent d'abord), mastery.mix.
import { h, esc, shuffle } from './util.js';
import { store } from './store.js';
import { ensureAbcjs } from './lazy.js';
import { FICHES } from './content-fiches.js';

const SERIES = 6;      // éléments d'une série sur une fiche
const MIX = 8;         // « Un peu de tout »
const MAX_QUIZ = 2;    // séries de trois exercices par série (plus longues qu'une question)
const QUIZ_COUNT = 3;

export const GROUPS = [
  { title: 'Les bases', ids: ['n1-th-armures', 'n1-th-mineur', 'n1-th-intervalles', 'n1-th-accords', 'n1-th-renv', 'n1-th-fonctions', 'n1-th-cadences', 'n1-th-etrangeres'] },
  { title: 'Pour aller plus loin', ids: ['n2-th1', 'n2-th2', 'n2-th4', 'n2-th3'] },
];
export const ficheById = id => FICHES.find(f => f.id === id) || null;

/* Tableaux : ce qui s'apprend le mieux d'un coup d'œil. */
const SIG_ROWS = (sign, alts, maj, min) => alts.map((a, i) => `<tr><td>${i + 1} ${sign}</td><td>${a}</td><td>${maj[i]}</td><td>${min[i]}</td></tr>`).join('');
const TABLES = {
  'n1-th-armures': `<div class="fiche-t">Les armures en un tableau</div>
<div class="fiche-tables">
<table class="fiche-table"><thead><tr><th>Armure</th><th>Dernier</th><th>Majeur</th><th>Mineur</th></tr></thead><tbody>
<tr><td>0</td><td>—</td><td>do</td><td>la</td></tr>
${SIG_ROWS('♯', ['fa♯', 'do♯', 'sol♯', 'ré♯', 'la♯', 'mi♯', 'si♯'], ['sol', 'ré', 'la', 'mi', 'si', 'fa♯', 'do♯'], ['mi', 'si', 'fa♯', 'do♯', 'sol♯', 'ré♯', 'la♯'])}
</tbody></table>
<table class="fiche-table"><thead><tr><th>Armure</th><th>Dernier</th><th>Majeur</th><th>Mineur</th></tr></thead><tbody>
${SIG_ROWS('♭', ['si♭', 'mi♭', 'la♭', 'ré♭', 'sol♭', 'do♭', 'fa♭'], ['fa', 'si♭', 'mi♭', 'la♭', 'ré♭', 'sol♭', 'do♭'], ['ré', 'sol', 'do', 'fa', 'si♭', 'mi♭', 'la♭'])}
</tbody></table>
</div>
<p class="small muted">Chaque ligne ajoute une altération au bout de l’ordre ; le mineur est la relative, trois demi-tons sous le majeur.</p>`,
  'n1-th-mineur': `<div class="fiche-t">Les trois formes, sur deux toniques</div>
<table class="fiche-table wide"><thead><tr><th>Forme</th><th>La mineur</th><th>Fa mineur</th></tr></thead><tbody>
<tr><td>Naturelle</td><td>la si do ré mi fa sol</td><td>fa sol la♭ si♭ do ré♭ mi♭</td></tr>
<tr><td>Harmonique</td><td>la si do ré mi fa <b>sol♯</b></td><td>fa sol la♭ si♭ do ré♭ <b>mi♮</b></td></tr>
<tr><td>Mélodique, en montant</td><td>la si do ré mi <b>fa♯ sol♯</b></td><td>fa sol la♭ si♭ do <b>ré♮ mi♮</b></td></tr>
</tbody></table>
<p class="small muted">En descendant, la mélodique reprend la forme naturelle.</p>`,
};

/* ------------------------------------------------------------------ */
/* Aides                                                               */
/* ------------------------------------------------------------------ */
const rec = id => store.get(`mastery.lessons.${id}`) || {};
const pad = n => String(n).padStart(2, '0');
const isoDay = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
function fmtDay(at) {
  const d = new Date(at), iso = isoDay(d);
  if (iso === isoDay()) return 'aujourd’hui';
  const y = new Date(); y.setDate(y.getDate() - 1);
  if (iso === isoDay(y)) return 'hier';
  return 'le ' + d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' });
}
const lastLabel = last => (last ? `${last.ok}/${last.n}, ${fmtDay(last.at)}` : 'pas encore d’exercice');

/** Typographie française (espaces fines), sans dépendre de app.js. */
function typo(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  for (const n of nodes) {
    if (n.parentElement && n.parentElement.closest('svg, script, style')) continue;
    const t = n.nodeValue;
    const r = t.replace(/ ([?!;:»])/g, ' $1').replace(/« /g, '« ').replace(/(op\.|n°|m\.|mes\.) (\d)/g, '$1 $2');
    if (r !== t) n.nodeValue = r;
  }
}

/** Tirage d'une série : d'abord les questions manquées la dernière fois (la moitié au plus), puis au hasard ; deux séries d'exercices au plus, de genres différents. */
export function pickItems(pool, n, miss = new Set()) {
  const out = [];
  const kinds = new Set();
  const take = it => {
    if (out.includes(it)) return;
    if (it.type === 'quiz') { if (kinds.size >= MAX_QUIZ || kinds.has(it.cfg.kind)) return; kinds.add(it.cfg.kind); }
    out.push(it);
  };
  for (const it of shuffle(pool.filter(x => miss.has(x.id)))) { if (out.length >= Math.ceil(n / 2)) break; take(it); }
  for (const it of shuffle(pool)) { if (out.length >= n) break; take(it); }
  return shuffle(out);
}

function ficheEl(d) {
  const wrap = h('div', { class: 'fiche' });
  const grid = h('div', { class: 'fiche-grid' });
  if (d.notions.length) {
    for (const n of d.notions) grid.append(h('div', { class: 'fiche-n' }, h('div', { class: 'fiche-t' }, n.title), h('div', { class: 'fiche-x', html: n.text })));
  } else {
    const ess = d.core.length ? d.core.join('') : d.essentials.length ? `<ul>${d.essentials.map(x => `<li>${x}</li>`).join('')}</ul>` : '';
    if (ess) grid.append(h('div', { class: 'fiche-n wide' }, h('div', { class: 'fiche-t' }, 'L’essentiel'), h('div', { class: 'fiche-x', html: ess })));
    if (d.traps.length) grid.append(h('div', { class: 'fiche-n wide trap' }, h('div', { class: 'fiche-t' }, 'Les pièges'), h('div', { class: 'fiche-x', html: d.traps.join('') })));
  }
  wrap.append(grid);
  if (TABLES[d.id]) wrap.append(h('div', { class: 'fiche-extra', html: TABLES[d.id] }));
  return wrap;
}

function askBlock(q, onAnswer) {
  const fb = h('div', { class: 'quiz-feedback' });
  const opts = h('div', { class: 'quiz-answers mastery-answers' });
  for (const o of q.options) {
    const b = h('button', { class: 'btn', type: 'button' }, o);
    b.addEventListener('click', () => {
      if (opts.dataset.done) return;
      opts.dataset.done = '1';
      const ok = o === q.answer;
      b.classList.add(ok ? 'right' : 'wrong');
      if (!ok) [...opts.children].find(x => x.textContent === q.answer)?.classList.add('right');
      fb.className = 'quiz-feedback ' + (ok ? 'ok' : 'bad');
      fb.textContent = (ok ? 'Juste. ' : `Réponse : ${q.answer}. `) + (q.why || '');
      typo(fb);
      onAnswer(ok);
    });
    opts.append(b);
  }
  return h('div', { class: 'mastery-q' }, h('div', { class: 'quiz-q' }, q.text), opts, fb);
}

/** Enregistre une série : questions manquées par fiche (elles reviendront d'abord), dernier résultat. */
function record(ctx, results, ok, n) {
  const at = Date.now();
  const by = new Map();
  for (const r of results) if (r.it.lesson) { if (!by.has(r.it.lesson)) by.set(r.it.lesson, []); by.get(r.it.lesson).push(r); }
  for (const [id, rs] of by) {
    const cur = rec(id);
    const miss = new Set(cur.miss || []);
    for (const r of rs) { if (r.ok >= r.total) miss.delete(r.it.id); else miss.add(r.it.id); }
    const next = { ...cur, miss: [...miss].slice(-30) };
    if (ctx.kind === 'lesson') next.last = { at, ok, n };
    store.set(`mastery.lessons.${id}`, next);
  }
  if (ctx.kind === 'mix') store.set('mastery.mix', { last: { at, ok, n } });
}

/** Ligne de l'accueil : la dernière série faite. */
export function fichesLine() {
  let best = null;
  for (const f of FICHES) { const l = rec(f.id).last; if (l && (!best || l.at > best.l.at)) best = { f, l }; }
  const mix = (store.get('mastery.mix') || {}).last;
  if (mix && (!best || mix.at > best.l.at)) return `${FICHES.length} fiches · dernière série : un peu de tout, ${lastLabel(mix)}`;
  return best ? `${FICHES.length} fiches · dernière série : ${best.f.title.split(' :')[0].toLowerCase()}, ${lastLabel(best.l)}` : `${FICHES.length} fiches : l’essentiel, puis deux minutes d’exercices`;
}

/* ------------------------------------------------------------------ */
/* La page                                                             */
/* ------------------------------------------------------------------ */
export function mountFiches(el, opts = {}) {
  const box = h('div', { class: 'mastery fiches' });
  el.append(box);
  let alive = true, cleanup = null;

  function list(focus = null) {
    cleanup?.(); cleanup = null;
    const open = focus || store.get('ui.ficheOpen');
    const go = h('button', { class: 'btn primary', type: 'button' }, 'Un peu de tout');
    go.addEventListener('click', () => startMix());
    const mix = (store.get('mastery.mix') || {}).last;
    const parts = [h('div', { class: 'card mastery-mix' },
      h('div', { class: 'mm-text' }, h('h3', {}, `${MIX} questions sur les ${FICHES.length} fiches`),
        h('p', { class: 'small' }, `Les questions manquées reviennent d’abord. Environ 3 minutes${mix ? ` · dernière fois : ${lastLabel(mix)}` : ''}.`)), go)];
    const cards = [];
    for (const g of GROUPS) {
      parts.push(h('div', { class: 'section-title' }, h('h2', {}, g.title)));
      for (const id of g.ids) { const d = ficheById(id); if (d) { const c = ficheCard(d, d.id === open); cards.push(c); parts.push(c); } }
    }
    box.replaceChildren(...parts);
    typo(box);
    if (focus) cards.find(c => c.dataset.fiche === focus)?.scrollIntoView({ block: 'start' });
  }

  /** Une fiche, repliée ; une seule ouverte à la fois. */
  function ficheCard(d, open) {
    const det = h('details', { class: 'card mlesson', dataset: { fiche: d.id } });
    const last = rec(d.id).last;
    det.append(h('summary', {}, h('span', { class: 'ml-title' }, d.title), last ? h('span', { class: 'ml-meta small muted' }, `dernière série : ${lastLabel(last)}`) : null));
    const body = h('div', { class: 'ml-body' });
    det.append(body);
    const fill = () => {
      if (body.childElementCount) return;
      const go = h('button', { class: 'btn primary', type: 'button', disabled: !d.items.length }, 'S’exercer');
      go.addEventListener('click', () => startLesson(d.id));
      body.append(ficheEl(d), h('div', { class: 'btn-row mt-2' }, go,
        h('span', { class: 'small muted' }, d.items.length ? `${Math.min(SERIES, d.items.length)} questions, environ 2 minutes` : 'Pas d’exercice pour cette fiche.')));
      typo(body);
    };
    det.addEventListener('toggle', () => {
      if (!det.open) { if (store.get('ui.ficheOpen') === d.id) store.set('ui.ficheOpen', null); return; }
      fill();
      store.set('ui.ficheOpen', d.id);
      det.parentElement?.querySelectorAll('details.mlesson[open]').forEach(o => { if (o !== det) o.open = false; });
    });
    if (open) { det.open = true; fill(); }
    return det;
  }

  function startLesson(id) {
    const d = ficheById(id);
    if (!alive || !d || !d.items.length) return;
    run(d.title, pickItems(d.items, SERIES, new Set(rec(id).miss || [])), { kind: 'lesson', lesson: id });
  }
  function startMix() {
    const miss = new Set(FICHES.flatMap(f => rec(f.id).miss || []));
    const pool = FICHES.flatMap(f => f.items.map(it => ({ ...it, lessonTitle: f.title })));
    run('Un peu de tout', pickItems(pool, MIX, miss), { kind: 'mix' });
  }

  /** Une série : une question (ou une petite série) à la fois, corrigée tout de suite. */
  function run(title, items, ctx) {
    cleanup?.(); cleanup = null;
    let i = 0;
    const results = [];
    const head = h('div', { class: 'w-head' });
    const body = h('div', { class: 'w-body' });
    const foot = h('div', { class: 'w-foot' });
    box.replaceChildren(h('div', { class: 'w-frame mastery-run' }, head, body, foot));
    box.scrollIntoView({ block: 'start' });
    const stop = h('button', { class: 'btn ghost sm', type: 'button' }, 'Arrêter');
    stop.addEventListener('click', () => (results.length ? end() : list(ctx.lesson)));
    const step = () => {
      cleanup?.(); cleanup = null;
      if (!alive) return;
      if (i >= items.length) { end(); return; }
      const it = items[i];
      const where = ctx.kind === 'mix' ? it.lessonTitle : it.src;
      head.replaceChildren(h('span', { class: 'w-title' }, title), h('span', { class: 'w-sub' }, `${i + 1} / ${items.length}${where ? ' · ' + where : ''}`), stop);
      body.replaceChildren();
      const nextBtn = h('button', { class: 'btn primary', type: 'button', disabled: true }, i + 1 < items.length ? 'Suivante' : 'Voir le résultat');
      nextBtn.addEventListener('click', () => { i++; step(); });
      foot.replaceChildren(nextBtn);
      const finish = (ok, total) => { results.push({ it, ok, total }); nextBtn.disabled = false; };
      mountItem(body, it, finish);
      typo(head);
      typo(body);
    };
    const end = () => {
      cleanup?.(); cleanup = null;
      const ok = results.reduce((a, r) => a + r.ok, 0), n = results.reduce((a, r) => a + r.total, 0);
      record(ctx, results, ok, n);
      const missed = results.filter(r => r.ok < r.total);
      const again = h('button', { class: 'btn primary', type: 'button' }, 'Une autre série');
      again.addEventListener('click', () => (ctx.kind === 'lesson' ? startLesson(ctx.lesson) : startMix()));
      const back = h('button', { class: 'btn', type: 'button' }, ctx.kind === 'lesson' ? 'Revoir la fiche' : 'Les fiches');
      back.addEventListener('click', () => list(ctx.lesson || null));
      const pct = n ? ok / n : 0;
      const card = h('div', { class: 'card mastery-end' },
        h('div', { class: 'eyebrow' }, title),
        h('h2', {}, `${ok} sur ${n}`),
        h('p', {}, pct >= 0.999 ? 'Tout juste.' : pct >= 0.8 ? 'Presque : ce que tu as manqué reviendra en tête de la prochaine série.' : ctx.kind === 'lesson' ? 'Relis la fiche, puis refais une série : ce que tu as manqué reviendra en premier.' : 'Ce que tu as manqué reviendra en premier la prochaine fois.'));
      if (missed.length) {
        const ul = h('ul', { class: 'mastery-missed' });
        for (const r of missed) {
          const it = r.it;
          if (it.type === 'fact') ul.append(h('li', { html: `<b>${esc(it.q)}</b> → ${esc(it.answer)}.${it.why ? ` <span class="muted">${esc(it.why)}</span>` : ''}` }));
          else ul.append(h('li', {}, `Série « ${it.cfg.title || 'exercices'} » : ${r.ok}/${r.total}`));
        }
        card.append(h('div', { class: 'callout warn mt-1' }, h('div', { class: 'c-title' }, 'À revoir'), ul));
      }
      card.append(h('div', { class: 'btn-row mt-2' }, again, back));
      box.replaceChildren(card);
      typo(card);
    };
    if (!items.length) { list(ctx.lesson || null); return; }
    step();
  }

  function mountItem(body, it, finish) {
    if (it.type === 'fact') {
      body.append(askBlock({ text: it.q, options: shuffle(it.options), answer: it.answer, why: it.why }, ok => finish(ok ? 1 : 0, 1)));
      return;
    }
    const host = h('div');
    body.append(host);
    ensureAbcjs().then(() => import('./tool-ear.js')).then(m => {
      if (!alive || !host.isConnected) return;
      const un = m.mountQuiz(host, { ...it.cfg, count: QUIZ_COUNT, autostart: true, stat: null, onFinish: r => finish(r.ok, r.total) });
      cleanup = typeof un === 'function' ? un : null;
    });
  }

  list(opts.open && ficheById(opts.open) ? opts.open : null);
  return () => { alive = false; cleanup?.(); };
}
