// V11.3 — La technique en fiches courtes : la liste (deux groupes) et la page d'une fiche. Une fiche : ce qui compte,
// une écoute ou un schéma, un ou deux exercices (consigne courte, partition, vérification au piano), un conseil,
// « Réussi quand… », et les passages de tes pièces où le geste sert. Contenu : content-technique.js (généré).
import { h, esc } from './util.js';
import { store } from './store.js';
import { ICONS } from './icons.js';
import { makeW, mountWidgets } from './widgets.js';
import { frenchSpacing } from './steps.js';
import FICHES from './content-technique.js';
import { PIECES } from './content-pieces.js';

export { FICHES };
export const ficheById = id => FICHES.find(f => f.id === id) || null;
export const GROUPS = [['n1', 'Les bases'], ['n2', 'Pour aller plus loin']];

/** Les passages de tes pièces qui renvoient à une fiche. */
export const passagesFor = id => PIECES.flatMap(p => p.passages.filter(x => (x.tech || []).includes(id)).map(x => ({ p, x })));

/** Une ligne d'état pour l'accueil. */
export function techLine() {
  const done = FICHES.filter(f => store.isDone(f.id)).length;
  return done ? `${done} fiche${done > 1 ? 's' : ''} sur ${FICHES.length} faite${done > 1 ? 's' : ''}` : `${FICHES.length} fiches courtes : le geste, l’exercice, la vérification au piano`;
}

/* ------------------------------------------------------------------ */
/* Liste                                                               */
/* ------------------------------------------------------------------ */
export function mountTechList(el) {
  for (const [lv, label] of GROUPS) {
    el.append(h('div', { class: 'section-title' }, h('h2', {}, label)));
    const ul = h('ul', { class: 'lesson-list tech-list' });
    FICHES.filter(f => f.level === lv).forEach((f, i) => {
      const done = store.isDone(f.id);
      ul.append(h('li', { class: done ? 'done' : '' }, h('a', { href: `#/technique/${f.id}` },
        h('span', { class: 'num' }, done ? '✓' : String(i + 1)),
        h('span', { class: 't' }, h('b', {}, f.title), ' ', h('span', {}, f.summary)))));
    });
    el.append(ul);
  }
  return () => {};
}

/* ------------------------------------------------------------------ */
/* Une fiche                                                           */
/* ------------------------------------------------------------------ */
export function mountTechFiche(el, id) {
  const f = ficheById(id);
  if (!f) return () => {};
  el.append(h('div', { class: 'card essentials', html: `<div class="ess-col"><div class="ess-title">${ICONS.star}Ce qui compte</div><ul>${f.key.map(x => `<li>${x}</li>`).join('')}</ul></div>` }));
  const body = h('div', { class: 'prose tech-body' });
  el.append(body);
  const { W, cfgs } = makeW();
  let html = '';
  if (f.demo) {
    html += `<h2>${f.demo.kind === 'diagram' ? 'Le geste' : 'Écoute'}</h2>`;
    html += f.demo.kind === 'diagram' ? W.diagram(f.demo.name, f.demo.opts, f.demo.caption) : W.score(f.demo.cfg);
  }
  f.ex.forEach((e, i) => {
    html += `<h2>${f.ex.length > 1 ? `Exercice ${i + 1} : ` : 'Exercice : '}${esc(e.title)}</h2>`;
    if (e.steps) html += `<ol class="tech-steps">${e.steps.map(s => `<li>${s}</li>`).join('')}</ol>`;
    if (e.html) html += e.html;
    if (e.score) html += W.score(e.score);
    if (e.check) html += W.analyzer(e.check);
    if (e.checklist) html += W.checklist(e.checklist);
  });
  if (f.tip) html += (f.tip.kind === 'warn' ? W.warn : W.tip)(f.tip.title, f.tip.html);
  if (f.more) html += `<details class="more"><summary>${esc(f.more.title)}</summary><div class="more-body">${f.more.html}</div></details>`;
  html += `<p class="tech-goal"><b>Réussi quand</b> ${f.goal}</p>`;
  body.innerHTML = html;
  const used = passagesFor(f.id);
  if (used.length) {
    el.append(h('div', { class: 'tech-pieces' }, h('b', {}, 'Dans tes pièces : '),
      used.flatMap(({ p, x }, i) => [i ? ' · ' : '', h('a', { href: `#/piece/${p.id}/${x.id}` }, `${p.short}${x.from != null ? `, m. ${x.from}-${x.to}` : ''} (${x.title.charAt(0).toLowerCase()}${x.title.slice(1)})`)])));
  }
  const foot = h('div', { class: 'lesson-foot' });
  const known = h('button', { class: 'btn ghost sm', type: 'button' });
  const paint = () => { known.textContent = store.isDone(f.id) ? '✓ Fiche faite (décocher)' : 'Fiche faite'; };
  known.addEventListener('click', () => { store.setDone(f.id, !store.isDone(f.id)); paint(); });
  paint();
  foot.append(known, h('a', { class: 'small', href: '#/technique' }, 'Toutes les fiches'));
  el.append(foot);
  const idx = FICHES.indexOf(f);
  const prev = FICHES[idx - 1], next = FICHES[idx + 1];
  const nav = h('div', { class: 'lesson-nav' });
  if (prev) nav.append(h('a', { href: `#/technique/${prev.id}` }, h('small', {}, '← Précédente'), prev.short));
  if (next) nav.append(h('a', { class: 'next', href: `#/technique/${next.id}` }, h('small', {}, 'Suivante →'), next.short));
  el.append(nav);
  const unmount = mountWidgets(body, cfgs);
  frenchSpacing(el);
  return unmount;
}
