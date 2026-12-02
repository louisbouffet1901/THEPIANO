// V11.2 « Tes pièces, comme avec un prof » : la liste des pièces ; la page d'une pièce (ce qui compte, les passages
// difficiles avec leur méthode pas à pas, le plan, des versions à écouter) ; la partition complète annotée de l'op. 55.
// Pas de suivi, d'analyse, de filage ni d'import (V10.2) : des conseils, des repères et des doigtés sur la partition.
import { h, esc } from './util.js';
import { ICONS } from './icons.js';
import { ensureAbcjs } from './lazy.js';
import { frenchSpacing } from './steps.js';
import { PIECES, pieceById } from './content-pieces.js';
import { annotateAbc, styleMarks } from './annotate.js';
import { techById } from './content-tech-index.js';
import { INTERP_INDEX, interpById } from './content-interp-index.js';
import { store } from './store.js';
import { QUESTIONS } from './content-oreille.js';

export { PIECES, pieceById };

const bars = (a, b) => (a == null ? '' : a === b ? `m. ${a}` : `m. ${a}-${b}`);
const scoreOf = p => p.passages.filter(x => x.ex).length;

/** Une ligne d'état pour l'accueil. */
export const piecesLine = () => `${PIECES.length} pièces · ce qui compte, les passages difficiles, la méthode`;

/* ------------------------------------------------------------------ */
/* Liste des pièces                                                    */
/* ------------------------------------------------------------------ */
export function mountPieceList(el) {
  el.append(h('div', { class: 'section-title' }, h('h2', {}, 'Les pièces')));
  const ul = h('ul', { class: 'lesson-list piece-list' });
  PIECES.forEach((p, i) => {
    const n = scoreOf(p);
    ul.append(h('li', {}, h('a', { href: `#/piece/${p.id}` },
      h('span', { class: 'num' }, String(i + 1)),
      h('span', { class: 't' }, h('b', {}, p.title), ' ', h('span', {}, `${p.composer} · ${p.passages.length} passages${n ? `, ${n} sur la partition` : ', conseils pour ta partition'}`)))));
  });
  el.append(ul);
  // V11.4 : l'interprétation, en huit fiches courtes reliées aux passages
  el.append(h('div', { class: 'section-title', id: 'interpreter' }, h('h2', {}, 'Interpréter')),
    h('p', { class: 'small pas-lead' }, 'Ce qui fait de la musique avec tes notes : la phrase, le chant, le rubato, le contraste, l’harmonie, les ornements.'));
  const ul2 = h('ul', { class: 'lesson-list interp-list' });
  INTERP_INDEX.forEach((f, i) => {
    const done = store.isDone(f.id);
    ul2.append(h('li', { class: done ? 'done' : '' }, h('a', { href: `#/interpretation/${f.id}` },
      h('span', { class: 'num' }, done ? '✓' : String(i + 1)),
      h('span', { class: 't' }, h('b', {}, f.title), ' ', h('span', {}, f.summary)))));
  });
  el.append(ul2);
  // V11.5 : l'oreille musicale
  const r = store.get('oreille.res') || {};
  const okN = QUESTIONS.filter(q => r[q.id] && r[q.id].ok).length;
  el.append(h('div', { class: 'section-title', id: 'oreille' }, h('h2', {}, 'L’oreille musicale')),
    h('a', { class: 'card piece-full or-entry', href: '#/oreille' },
      h('span', { class: 'pf-ico', html: '<svg viewBox="0 0 24 24"><path d="M8 10a4 4 0 1 1 8 0c0 3-3 4-3 7a3 3 0 0 1-5 2"/><path d="M11 10a1 1 0 1 1 2 0"/></svg>' }),
      h('span', {}, h('b', {}, 'Laquelle est la plus musicale ?'),
        h('small', {}, `Le même passage joué de deux façons : choisis, puis imite la bonne au piano. ${okN ? `${okN} comparaison${okN > 1 ? 's' : ''} réussie${okN > 1 ? 's' : ''} sur ${QUESTIONS.length}.` : `${QUESTIONS.length} comparaisons, tirées de tes pièces.`}`))));
  if (location.hash.endsWith('#interpreter')) requestAnimationFrame(() => document.getElementById('interpreter')?.scrollIntoView({ block: 'start' }));
  return () => {};
}

/* ------------------------------------------------------------------ */
/* Bulle d'un repère touché sur la partition                           */
/* ------------------------------------------------------------------ */
function popper(host) {
  let pop = null;
  const close = () => { pop?.remove(); pop = null; };
  const show = (pin, num, html) => {
    close();
    const hr = host.getBoundingClientRect(), pr = pin.getBoundingClientRect();
    pop = h('div', { class: 'rep-pop', role: 'note' },
      h('button', { class: 'rep-x', type: 'button', 'aria-label': 'Fermer' }, '×'),
      h('div', { html: `<span class="rep-n">${num}</span>${html}` }));
    host.append(pop);
    const w = Math.min(340, hr.width - 16);
    const left = Math.max(8, Math.min(hr.width - w - 8, pr.left - hr.left + pr.width / 2 - w / 2));
    Object.assign(pop.style, { width: `${w}px`, left: `${left}px`, top: `${pr.bottom - hr.top + 6}px` });
    pop.querySelector('.rep-x').addEventListener('click', e => { e.stopPropagation(); close(); });
    frenchSpacing(pop);
  };
  host.addEventListener('click', e => { if (pop && !pop.contains(e.target)) close(); });
  return { show, close };
}

/* ------------------------------------------------------------------ */
/* Un extrait annoté (repères et doigtés), avec l'écoute               */
/* ------------------------------------------------------------------ */
async function loadScoreTools() {
  const [X, sw] = await Promise.all([import('./content-excerpts.js'), import('./score-widget.js'), ensureAbcjs()]);
  return { X, sw };
}

function mountAnnotated(host, sw, abc0, cfg, ann, onPick) {
  const r = annotateAbc(abc0, ann);
  const dispose = sw.mountScore(host, { ...cfg, abc: r.abc, practice: false, analysis: false });
  styleMarks(host, onPick);
  return { dispose, marks: r.marks };
}

function repList(marks, { withBar = false, link = null } = {}) {
  const ol = h('ol', { class: 'rep-list' });
  for (const m of marks) {
    ol.append(h('li', { 'data-num': String(m.num) },
      h('span', { class: 'rep-n', 'aria-hidden': 'true' }, String(m.num)),
      h('span', {}, withBar ? h('b', {}, `m. ${m.bar} · `) : null, h('span', { html: m.text }), link ? link(m) : null)));
  }
  return ol;
}
/** « Technique : … · … » sous un passage : les fiches utiles, par leur titre court. */
const linkLine = (label, ids, byId, base) => {
  const list = (ids || []).map(byId).filter(Boolean);
  return list.length ? h('p', { class: 'small pas-tech' }, h('b', {}, `${label} : `), list.flatMap((t, i) => [i ? ' · ' : '', h('a', { href: `${base}${t.id}` }, t.short)])) : null;
};
const flash = li => { if (!li) return; li.classList.remove('flash'); void li.offsetWidth; li.classList.add('flash'); };

/* ------------------------------------------------------------------ */
/* Page d'une pièce                                                    */
/* ------------------------------------------------------------------ */
export function mountPiece(el, id, openId = null) {
  const p = pieceById(id);
  if (!p) return () => {};
  const cleanups = [];
  let alive = true;
  el.append(h('div', { class: 'card essentials piece-key', html: `<div class="ess-col"><div class="ess-title">${ICONS.star}Ce qui compte</div><ul>${p.key.map(x => `<li>${x}</li>`).join('')}</ul></div>` }));
  if (p.noScore) el.append(h('p', { class: 'small muted piece-noscore' }, p.noScore));
  if (p.full) {
    el.append(h('a', { class: 'card piece-full', href: `#/piece/${p.id}/partition` },
      h('span', { class: 'pf-ico', html: ICONS.score || '' }),
      h('span', {}, h('b', {}, 'La partition complète, annotée'), h('small', {}, 'Les mêmes repères et doigtés, à leur place dans la pièce'))));
  }

  el.append(h('div', { class: 'section-title' }, h('h2', {}, 'Les passages difficiles')),
    h('p', { class: 'small pas-lead' }, 'Un passage par séance : suis la méthode jusqu’à l’objectif. Touche un numéro sur la partition pour lire le repère.'));
  const list = h('div', { class: 'pas-list' });
  el.append(list);
  let tools = null;
  const getTools = () => (tools ||= loadScoreTools());
  for (const pas of p.passages) {
    const d = h('details', { class: 'card more pas', id: `pas-${pas.id}` },
      h('summary', {}, h('span', { class: 'pas-bars' }, bars(pas.from, pas.to)), h('span', { class: 'pas-title' }, pas.title)));
    const body = h('div', { class: 'more-body' });
    d.append(body);
    body.append(h('p', { class: 'pas-why' }, pas.why));
    const scoreHost = pas.ex ? h('div', { class: 'w pas-score' }) : null;
    if (scoreHost) body.append(scoreHost);
    else if (!p.noScore) body.append(h('p', { class: 'small muted' }, 'Pas d’extrait dans l’appli pour ce passage : suis la méthode sur ta partition.'));
    const repHost = h('div');
    body.append(h('h3', { class: 'pas-h' }, 'Comment le travailler'),
      h('ol', { class: 'pas-steps' }, pas.method.map(t => h('li', { html: t }))),
      repHost,
      pas.fingers && pas.fingers.length ? h('p', { class: 'small muted pas-fing' }, 'Doigtés proposés sur la partition : compare-les avec ton édition et garde ceux qui tombent bien sous ta main.') : null,
      h('p', { class: 'pas-goal' }, h('b', {}, 'Objectif : '), pas.goal),
      linkLine('Technique', pas.tech, techById, '#/technique/'),
      linkLine('Interprétation', pas.interp, interpById, '#/interpretation/'));
    list.append(d);
    let mounted = false;
    const mount = async () => {
      if (mounted || !scoreHost) return;
      mounted = true;
      scoreHost.append(h('p', { class: 'w-loading', role: 'status' }, 'Chargement de la partition…'));
      try {
        const { X, sw } = await getTools();
        if (!alive) return;
        scoreHost.innerHTML = '';
        const [set, k] = pas.ex.split('.');
        const abc0 = X[set] && X[set][k];
        if (!abc0) throw new Error('extrait introuvable');
        const ped = X.PEDALS.get(abc0) || {};
        const pop = popper(scoreHost);
        let marks = [];
        const r = mountAnnotated(scoreHost, sw, abc0, { bpm: pas.bpm || 60, pedal: ped.pedal, pedalUp: ped.pedalUp, pedalEnd: ped.pedalEnd, pedalHalf: ped.pedalHalf },
          { marks: pas.marks || [], fingers: pas.fingers || [] },
          (num, pin) => { const m = marks.find(x => x.num === num); if (m) pop.show(pin, num, m.text); flash(repHost.querySelector(`li[data-num="${num}"]`)); });
        marks = r.marks;
        if (typeof r.dispose === 'function') cleanups.push(r.dispose);
        if (marks.length) repHost.append(h('h3', { class: 'pas-h' }, 'Repères sur la partition'), repList(marks));
        frenchSpacing(repHost);
      } catch (e) {
        scoreHost.innerHTML = '';
        scoreHost.append(h('p', { class: 'small' }, 'Partition indisponible : ' + (e.message || e)));
      }
    };
    d.addEventListener('toggle', () => { if (d.open) mount(); });
    if (openId === pas.id) {
      d.open = true;
      mount();
      requestAnimationFrame(() => d.scrollIntoView({ block: 'start' }));
    }
  }

  const plan = h('details', { class: 'more piece-plan' }, h('summary', {}, 'Le plan de la pièce'));
  const tb = h('table', { class: 'plan-table' });
  for (const [a, b, name, what] of p.plan) {
    tb.append(h('tr', {}, a != null ? h('td', { class: 'nw' }, bars(a, b)) : null, h('td', { colspan: a != null ? null : '2' }, h('b', {}, name), what ? ` : ${what}` : '')));
  }
  plan.append(h('div', { class: 'more-body' }, tb));
  el.append(plan);
  if (p.listen && p.listen.length) {
    el.append(h('p', { class: 'small listen-row' }, h('b', {}, 'Écouter : '),
      p.listen.flatMap((l, i) => [i ? ' · ' : '', h('a', { href: l.url, target: '_blank', rel: 'noopener' }, l.label)]), ' (YouTube). Écoute une version avant de travailler un passage : tu sauras où tu vas. ',
      h('a', { href: '#/interpretation/n1-i5' }, 'Comment écouter')));
  }
  return () => { alive = false; cleanups.forEach(f => { try { f(); } catch (e) { /* */ } }); };
}

/* ------------------------------------------------------------------ */
/* Partition complète annotée (op. 55)                                 */
/* ------------------------------------------------------------------ */
export async function mountFullScore(el, id) {
  const p = pieceById(id);
  if (!p || !p.full) return () => {};
  const loading = h('p', { class: 'w-loading', role: 'status' }, 'Chargement de la partition…');
  el.append(loading);
  let mod, sw;
  try {
    [mod, sw] = await Promise.all([import('./content-op55-full.js'), import('./score-widget.js'), ensureAbcjs()]);
  } catch (e) {
    loading.replaceWith(h('div', { class: 'callout warn' }, h('div', { class: 'c-title' }, 'Partition indisponible'), h('p', {}, e.message || String(e))));
    return () => {};
  }
  loading.remove();
  const F = mod.OP55_FULL;
  // tous les repères et doigtés des passages, à leur place (voix RH1 et LH1 de la partition complète)
  const marks = p.passages.flatMap(x => (x.marks || []).map(m => ({ ...m, pas: x.id, title: x.title })));
  const fingers = p.passages.flatMap(x => x.fingers || []);
  const host = h('div', { class: 'w fs-score' });
  const chips = h('div', { class: 'btn-row fs-chips', role: 'group', 'aria-label': 'Sections de la pièce' });
  const setChip = r => chips.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.r === (r ? `${r[0]}-${r[1]}` : 'all')));
  const go = r => { host.dispatchEvent(new CustomEvent('score-range', { detail: { range: r, scroll: true } })); setChip(r); };
  const chip = (label, r) => {
    const b = h('button', { class: 'btn sm', type: 'button', 'data-r': r ? `${r[0]}-${r[1]}` : 'all' }, label);
    b.addEventListener('click', () => go(r));
    chips.append(b);
  };
  chip('Toute la pièce', null);
  for (const [a, b, name] of p.plan) chip(`${name.split(',')[0]} · ${a}-${b}`, [a, b]);
  const repHost = h('div', { class: 'fs-reps' });
  el.append(h('p', { class: 'small mb-1' }, 'Choisis une section : seules ses mesures sont jouées. Touche un numéro sur la partition pour lire le repère.'), chips, host, repHost);
  const pop = popper(host);
  let found = [];
  const r = mountAnnotated(host, sw, F.abc, {
    title: p.title, sub: '101 mesures · Andante ♩ = 60, Più mosso plus vite', bpm: 60, follow: true,
    pedal: F.pedal, pedalUp: F.pedalUp, pedalEnd: F.pedalEnd, pedalHalf: F.pedalHalf, tempoMap: F.tempoMap,
  }, { marks, fingers, voiceMap: { RH: 'RH1', LH: 'LH1' } }, (num, pin) => {
    const m = found.find(x => x.num === num);
    if (m) pop.show(pin, num, `<b>m. ${m.bar} · ${esc(m.title)}.</b> ${m.text} <a href="#/piece/${p.id}/${m.pas}">Le passage →</a>`);
  });
  found = r.marks;
  setChip(null);
  repHost.append(h('details', { class: 'more' }, h('summary', {}, `Les repères de la partition (${found.length})`),
    h('div', { class: 'more-body' }, repList(found, { withBar: true, link: m => h('a', { class: 'rep-go', href: `#/piece/${p.id}/${m.pas}` }, ' Le passage →') }))));
  const pedal = h('details', { class: 'more' }, h('summary', {}, 'La pédale'),
    h('div', { class: 'more-body' },
      h('p', {}, 'L’écoute suit la pédale de Chopin (première édition de Leipzig) ; le bouton « Pédale », sous la partition, la dessine. Le geste de base : la pédale se prend juste après la basse, jamais avant, pour que deux harmonies ne se mélangent pas.'),
      h('ul', {}, (mod.OP55_PEDAL_GUIDE || []).map(g => h('li', {}, h('b', {}, `${g.title} (m. ${g.from}-${g.to}). `), g.text)))));
  const notes = h('details', { class: 'more' }, h('summary', {}, 'À savoir sur cette partition'), h('div', { class: 'more-body' }, h('ul', {}, (mod.OP55_FULL_NOTES || []).map(t => h('li', {}, t)))));
  el.append(pedal, notes,
    h('p', { class: 'small muted' }, 'Sources : premières éditions de 1844 (Breitkopf & Härtel, Leipzig ; M. Schlesinger, Paris), encodées par l’Institut Fryderyk Chopin (chopinscores.org, CC BY 4.0) ; corrections d’après l’autographe (édition de K. Snortum, CC BY-SA 4.0) et l’Édition nationale.'));
  frenchSpacing(el);
  return () => { try { if (typeof r.dispose === 'function') r.dispose(); } catch (e) { /* */ } };
}

