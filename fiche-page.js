// V11.4 — Page d'une fiche courte (technique en 11.3, interprétation en 11.4) : ce qui compte, une écoute ou un schéma,
// un ou deux exercices (consigne, partition, vérification au piano, métronome, liste à cocher), un conseil, un
// complément replié, « Réussi quand… », les passages des pièces où la fiche sert, « Fiche faite », précédente / suivante.
import { h, esc } from './util.js';
import { store } from './store.js';
import { ICONS } from './icons.js';
import { makeW, mountWidgets } from './widgets.js';
import { frenchSpacing } from './steps.js';
import { PIECES } from './content-pieces.js';

/** Les passages des pièces qui renvoient à une fiche (champ `tech` ou `interp` des passages). */
export const passagesFor = (key, id) => PIECES.flatMap(p => p.passages.filter(x => (x[key] || []).includes(id)).map(x => ({ p, x })));

/** Liste des fiches d'un ensemble, par groupe (niveau), avec l'état « faite ». */
export function ficheList(el, all, groups, base, cls) {
  for (const [lv, label] of groups) {
    const list = all.filter(f => f.level === lv);
    if (!list.length) continue;
    el.append(h('div', { class: 'section-title' }, h('h2', {}, label)));
    const ul = h('ul', { class: `lesson-list ${cls}` });
    list.forEach((f, i) => {
      const done = store.isDone(f.id);
      ul.append(h('li', { class: done ? 'done' : '' }, h('a', { href: `${base}${f.id}` },
        h('span', { class: 'num' }, done ? '✓' : String(i + 1)),
        h('span', { class: 't' }, h('b', {}, f.title), ' ', h('span', {}, f.summary)))));
    });
    el.append(ul);
  }
}

/** La page d'une fiche. opts : { all, base ('#/technique/'), listHref, listLabel, linkKey ('tech' | 'interp') }. */
export function mountFiche(el, f, { all, base, listHref, listLabel, linkKey }) {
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
    if (e.metro) html += W.metronome(e.metro);
    if (e.check) html += W.analyzer(e.check);
    if (e.checklist) html += W.checklist(e.checklist);
  });
  if (f.tip) html += (f.tip.kind === 'warn' ? W.warn : W.tip)(f.tip.title, f.tip.html);
  if (f.more) html += `<details class="more"><summary>${esc(f.more.title)}</summary><div class="more-body">${f.more.html}</div></details>`;
  html += `<p class="tech-goal"><b>Réussi quand</b> ${f.goal}</p>`;
  body.innerHTML = html;
  const used = passagesFor(linkKey, f.id);
  if (used.length) {
    el.append(h('div', { class: 'tech-pieces' }, h('b', {}, 'Dans tes pièces : '),
      used.flatMap(({ p, x }, i) => [i ? ' · ' : '', h('a', { href: `#/piece/${p.id}/${x.id}` }, `${p.short}${x.from != null ? `, m. ${x.from}-${x.to}` : ''} (${x.title.charAt(0).toLowerCase()}${x.title.slice(1)})`)])));
  }
  const foot = h('div', { class: 'lesson-foot' });
  const known = h('button', { class: 'btn ghost sm', type: 'button' });
  const paint = () => { known.textContent = store.isDone(f.id) ? '✓ Fiche faite (décocher)' : 'Fiche faite'; };
  known.addEventListener('click', () => { store.setDone(f.id, !store.isDone(f.id)); paint(); });
  paint();
  foot.append(known, h('a', { class: 'small', href: listHref }, listLabel));
  el.append(foot);
  const idx = all.indexOf(f);
  const prev = all[idx - 1], next = all[idx + 1];
  const nav = h('div', { class: 'lesson-nav' });
  if (prev) nav.append(h('a', { href: `${base}${prev.id}` }, h('small', {}, '← Précédente'), prev.short));
  if (next) nav.append(h('a', { class: 'next', href: `${base}${next.id}` }, h('small', {}, 'Suivante →'), next.short));
  el.append(nav);
  const unmount = mountWidgets(body, cfgs);
  frenchSpacing(el);
  return unmount;
}
