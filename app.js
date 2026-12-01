// Point d'entrée (V11 « L'essentiel ») : navigation, accueil, pages, barre du haut.
// Quatre domaines : Lecture à vue (extraits, coup d'œil), Tes 15 minutes, Improvisation (leçons de trois exercices au plus,
// accompagnateur libre), Théorie (douze fiches). Le reste de la V10.2 (pièces, technique, interprétation, oreille, séance,
// temps de piano, Loin du piano, parcours « Lire par formes », cartes, défis, composition…) est retiré ; il reste dans
// l'historique du dépôt (branche sauvegarde-v10.2). Les données de progression ne sont pas touchées.
import { h, esc, $, noteNameFr, INFORMANCE } from './util.js';
import { store } from './store.js';
import { midi } from './midi.js';
import { audio } from './audio.js';
import { sharedMetronome } from './metronome.js';
import { makeW, mountWidgets, ICONS } from './widgets.js';
import { frenchSpacing } from './steps.js';
import { keyboard } from './diagrams.js';
import { toast } from './toast.js';
import { ensureAbcjs, mountLazy } from './lazy.js';
import { initUpdates, checkForUpdate, applyUpdate, hasUpdate, version } from './updates.js';
import { exportProgress, importProgress, resetAll, needsBackupReminder, postponeReminder, lastBackupLabel, requestPersistence } from './backup.js';
import { snapshotInfo, restoreSnapshot } from './store.js';

const main = $('#main');
const sidebar = $('#sidebar');
let cleanup = null;

/* ================================================================== */
/* Icônes de navigation                                                */
/* ================================================================== */
const NI = {
  home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  lecture: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  quinze: '<circle cx="12" cy="13.5" r="7.5"/><path d="M12 13.5V9.5M12 13.5l3 2M10 2.5h4M18.5 6.5l1.5-1.5"/>',
  impro: '<path d="M12 3v12"/><path d="M12 15a3 3 0 1 1-3-3"/><path d="M15 6c2 1 3 3 3 5"/>',
  theorie: '<path d="M4 6h16M4 10h16M4 14h16M4 18h16"/><circle cx="10" cy="14" r="2"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
};
const ico = name => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${NI[name] || ''}</svg>`;

/* ================================================================== */
/* Routeur                                                             */
/* ================================================================== */
const go = hash => () => { location.replace(hash); };
const routes = [
  [/^#?\/?$/, pageHome],
  [/^#\/lecture$/, pageLecture],
  [/^#\/quinze$/, () => toolPage('Tes 15 minutes', 'Trois blocs de cinq minutes, quand tu veux : rythme à deux mains, accords, improvisation à deux mains.', () => import('./tool-quinze.js').then(m => el => m.mountQuinze(el)))],
  [/^#\/impro$/, pageImpro],
  [/^#\/impro\/([\w-]+)$/, pageImproLesson],
  [/^#\/theorie(?:\/([\w-]+))?$/, pageTheorie],
  [/^#\/reglages$/, pageSettings],
  [/^#\/outils\/clavier$/, pageKeyboardTest],
  [/^#\/outils\/metronome$/, () => toolPage('Métronome', 'Mesures muettes, accélération progressive, tempo tapé.', () => import('./tool-metronome-ui.js').then(m => el => m.mountMetronome(el, { title: false })), 'reglages')],
  // anciennes adresses (V10.2 et avant) : vers la page qui les remplace, sinon l'accueil
  [/^#\/(outils\/lecture|lire)(\/.*)?$/, go('#/lecture')],
  [/^#\/outils\/rythme$/, go('#/quinze')],
  [/^#\/outils\/(impro|composition)$/, go('#/impro')],
  [/^#\/(outils\/theorie|maitrise|theorie\/(cartes|defis)(\/.*)?)$/, go('#/theorie')],
  [/^#\/lecon\/([\w-]+)$/, id => { location.replace(/-im/.test(id) ? `#/impro/${id}` : /-th/.test(id) ? `#/theorie/${id}` : '#/'); }],
];

/** Jeton de navigation : une page asynchrone vérifie qu'elle est toujours affichée avant d'écrire. */
let navToken = 0;
const stillHere = tok => tok === navToken;
const showError = e => { console.error(e); main.innerHTML = `<div class="page"><h1>Erreur</h1><p>${esc(e.message || String(e))}</p></div>`; };

function router() {
  const hash = location.hash || '#/';
  cleanup?.();
  cleanup = null;
  const tok = ++navToken;
  for (const [re, fn] of routes) {
    const m = hash.match(re);
    if (m) {
      main.innerHTML = '';
      try {
        const res = fn(...m.slice(1));
        if (res && typeof res.then === 'function') {
          // page asynchrone : le nettoyage arrive quand la page est prête
          let inner = null, gone = false;
          cleanup = () => { gone = true; try { inner?.(); } catch (e) { /* */ } };
          res.then(c => { if (gone || !stillHere(tok)) { try { c?.(); } catch (e) { /* */ } } else { inner = c || null; frenchSpacing(main); } })
            .catch(e => { if (stillHere(tok)) showError(e); });
        } else cleanup = res || null;
      } catch (e) { showError(e); }
      renderNav(hash);
      frenchSpacing(main);
      closeNav();
      window.scrollTo(0, 0);
      main.focus({ preventScroll: true });
      if (!hash.startsWith('#/reglages')) store.set('lastRoute', hash);
      return;
    }
  }
  location.replace('#/');
}

/* ================================================================== */
/* Navigation : quatre domaines, et les réglages                       */
/* ================================================================== */
const HUBS = {
  home: { href: '#/', label: 'Accueil', icon: 'home', tab: 'Accueil' },
  lecture: { href: '#/lecture', label: 'Lecture à vue', icon: 'lecture', tab: 'Lecture' },
  quinze: { href: '#/quinze', label: 'Tes 15 minutes', icon: 'quinze', tab: '15 min' },
  impro: { href: '#/impro', label: 'Improvisation', icon: 'impro', tab: 'Impro' },
  theorie: { href: '#/theorie', label: 'Théorie', icon: 'theorie', tab: 'Théorie' },
  reglages: { href: '#/reglages', label: 'Réglages', icon: 'gear' },
};
function hubOf(hash) {
  const h0 = hash || '#/';
  if (/^#?\/?$/.test(h0)) return 'home';
  const rules = [[/^#\/lecture/, 'lecture'], [/^#\/quinze/, 'quinze'], [/^#\/impro/, 'impro'], [/^#\/theorie/, 'theorie'], [/^#\/(reglages|outils\/)/, 'reglages']];
  for (const [re, k] of rules) if (re.test(h0)) return k;
  return null;
}
function renderNav(hash) {
  const cur = hubOf(hash);
  const link = k => {
    const x = HUBS[k];
    return `<a class="nav-link${cur === k ? ' active' : ''}" href="${x.href}"${cur === k ? ' aria-current="page"' : ''}>${ico(x.icon)}<span>${esc(x.label)}</span></a>`;
  };
  sidebar.innerHTML = `<div class="nav-section">${['home', 'lecture', 'quinze', 'impro', 'theorie'].map(link).join('')}</div><div class="nav-section">${link('reglages')}</div>`;
  // barre du bas (téléphone, tablette en hauteur) : les cinq pages ; les réglages sont dans le menu (en haut à gauche)
  const tabbar = $('#tabbar');
  if (tabbar) tabbar.innerHTML = ['home', 'lecture', 'quinze', 'impro', 'theorie'].map(k => `<a class="tab${cur === k ? ' on' : ''}" href="${HUBS[k].href}"${cur === k ? ' aria-current="page"' : ''}>${ico(HUBS[k].icon)}<span>${HUBS[k].tab}</span></a>`).join('');
}

const app = $('#app');
const navToggle = $('#navToggle');
const scrim = $('#scrim');
function closeNav() { app.classList.remove('nav-open'); navToggle.setAttribute('aria-expanded', 'false'); scrim.hidden = true; }
navToggle.addEventListener('click', () => {
  const open = !app.classList.contains('nav-open');
  app.classList.toggle('nav-open', open);
  navToggle.setAttribute('aria-expanded', String(open));
  scrim.hidden = !open;
});
scrim.addEventListener('click', closeNav);

/* ================================================================== */
/* Barre du haut : MIDI et métronome rapide                            */
/* ================================================================== */
const midiPill = $('#midiPill'), midiLabel = $('#midiLabel');
function renderMidi(status, name) {
  midiPill.classList.remove('ready', 'waiting', 'error');
  const map = {
    off: ['Connecter le piano', ''],
    waiting: ['Connexion…', 'waiting'],
    ready: [name ? shortName(name) : 'Piano connecté', 'ready'],
    nodevice: ['Aucun piano détecté', 'waiting'],
    denied: ['Accès MIDI refusé', 'error'],
    unsupported: ['MIDI indisponible', 'error'],
  };
  const [label, cls] = map[status] || map.off;
  midiLabel.textContent = label;
  if (cls) midiPill.classList.add(cls);
}
const shortName = n => n.length > 22 ? n.slice(0, 20) + '…' : n;
midi.on('status', renderMidi);
midi.on('link', kind => {
  if (kind === 'lost') toast('Piano déconnecté. Vérifie la liaison (Bluetooth : MIDI BLE Connect), puis touche « Connecter le piano ».', 'err', 6000);
  else if (kind === 'back') toast('Piano reconnecté', 'ok');
  else if (kind === 'silent') toast('Le piano ne répond plus : la liaison semble interrompue.', 'err', 5000);
});
midiPill.addEventListener('click', async () => {
  audio.unlock();
  if (midi.status === 'ready') { location.hash = '#/outils/clavier'; return; }
  if (!midi.supported) { toast('Ce navigateur ne gère pas le MIDI. Utilise Chrome sur Android.', 'err', 4200); return; }
  const ok = await midi.init();
  if (ok) toast(`Piano connecté : ${midi.deviceName}`, 'ok');
  else if (midi.status === 'nodevice') toast('Aucun appareil MIDI : vérifie la connexion (câble ou Bluetooth) et que le piano est allumé.', 'err', 4200);
  else if (midi.status === 'denied') toast('Accès MIDI refusé par le navigateur. Dans Chrome : ⋮ → Paramètres → Paramètres des sites → appareils MIDI : autorise les demandes, puis retouche « Connecter le piano ».', 'err', 8000);
  else if (midi.status === 'unsupported') toast(`Le navigateur n’a pas pu ouvrir le MIDI (${midi.lastError || 'erreur inconnue'}). Utilise Chrome à jour.`, 'err', 8000);
});

const metroPill = $('#metroPill'), metroLabel = $('#metroPillLabel');
let pop = null;
metroPill.addEventListener('click', (e) => {
  e.stopPropagation();
  if (pop) { pop.remove(); pop = null; return; }
  pop = h('div', { class: 'card', style: { position: 'fixed', top: '60px', right: '14px', zIndex: 40, width: '260px', padding: '14px' } });
  const bpm = h('div', { style: { fontSize: '34px', fontWeight: 700, textAlign: 'center' } });
  const goBtn = h('button', { class: 'btn primary', type: 'button', style: { flex: 1 } });
  const minus = h('button', { class: 'btn', type: 'button' }, '−'), plus = h('button', { class: 'btn', type: 'button' }, '+');
  const more = h('a', { href: '#/outils/metronome', class: 'small', style: { display: 'block', textAlign: 'center', marginTop: '10px' } }, 'Toutes les options');
  const upd = () => { bpm.textContent = `♩ = ${sharedMetronome.bpm}`; goBtn.textContent = sharedMetronome.running ? 'Arrêter' : 'Démarrer'; };
  goBtn.addEventListener('click', () => { sharedMetronome.toggle(); setTimeout(upd, 50); });
  minus.addEventListener('click', () => { sharedMetronome.setBpm(sharedMetronome.bpm - 2); upd(); });
  plus.addEventListener('click', () => { sharedMetronome.setBpm(sharedMetronome.bpm + 2); upd(); });
  more.addEventListener('click', () => { pop?.remove(); pop = null; });
  pop.append(bpm, h('div', { class: 'btn-row', style: { marginTop: '10px' } }, minus, goBtn, plus), more);
  document.body.append(pop);
  upd();
});
document.addEventListener('click', e => { if (pop && !pop.contains(e.target) && e.target !== metroPill) { pop.remove(); pop = null; } });
sharedMetronome.on(type => {
  if (type === 'start' || type === 'stop' || type === 'bpm') {
    metroPill.classList.toggle('on', sharedMetronome.running);
    metroLabel.textContent = sharedMetronome.running ? `♩ = ${sharedMetronome.bpm}` : 'Métronome';
  }
});

/* ================================================================== */
/* Aides                                                               */
/* ================================================================== */
function crumbs(items) {
  return `<nav class="crumbs" aria-label="Fil d’Ariane">${items.map((it, i) => (it.href ? `<a href="${it.href}">${esc(it.label)}</a>` : `<span>${esc(it.label)}</span>`) + (i < items.length - 1 ? '<span aria-hidden="true">›</span>' : '')).join('')}</nav>`;
}
/** En-tête d'une page de domaine : icône, titre, une phrase. */
function hubHead(k, lead) {
  const x = HUBS[k];
  return `<div class="page-head hub-head"><div class="hub-title"><span class="hub-ico" data-hub="${k}">${ico(x.icon)}</span><h1>${esc(x.label)}</h1></div>${lead ? `<p class="lead">${lead}</p>` : ''}</div>`;
}
/** Une page d'outil ; `parent` : la page dont elle fait partie (fil d'Ariane). */
function toolPage(title, lead, load, parent = null) {
  const page = h('div', { class: 'page' });
  page.innerHTML = crumbs([{ label: 'Accueil', href: '#/' }, parent ? { label: HUBS[parent].label, href: HUBS[parent].href } : null, { label: title }].filter(Boolean)) + `<div class="page-head"><h1>${esc(title)}</h1><p class="lead">${esc(lead)}</p></div>`;
  const host = h('div', { class: 'w' });
  page.append(host);
  main.append(page);
  return mountLazy(host, load);
}
/** Deux à trois onglets (même allure que les blocs des 15 minutes) ; le choix est retenu. */
function tabs(key, list, onPick) {
  const bar = h('div', { class: 'wu-steps v11-tabs', role: 'tablist' });
  let cur = list.some(t => t.id === store.get(key)) ? store.get(key) : list[0].id;
  const render = () => bar.replaceChildren(...list.map(t => {
    const b = h('button', { type: 'button', role: 'tab', class: 'wu-step' + (t.id === cur ? ' on' : ''), 'aria-selected': String(t.id === cur) }, h('span', {}, h('b', {}, t.label), t.sub ? h('small', {}, t.sub) : null));
    b.addEventListener('click', () => { if (t.id === cur) return; cur = t.id; store.set(key, cur); render(); onPick(cur); });
    return b;
  }));
  render();
  return { bar, current: () => cur };
}

/* ================================================================== */
/* Accueil                                                             */
/* ================================================================== */
const NEWS = '<p class="mb-0"><b>Une appli plus légère.</b> Quatre entrées : Lecture à vue, Tes 15 minutes, Improvisation, Théorie. Les leçons d’improvisation ont trois exercices au plus, la théorie tient en douze fiches, et l’accueil ne propose plus de séance. Le reste (pièces, technique, oreille, séance…) est retiré ; ta progression est gardée, et la version précédente peut revenir à tout moment.</p>';
function pageHome() {
  const page = h('div', { class: 'page' });
  const day = new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
  page.innerHTML = `<div class="page-head home-head"><p class="home-date">${esc(day.charAt(0).toUpperCase() + day.slice(1))}</p><h1>Bonjour Louis</h1><p class="lead">Que veux-tu travailler ?</p></div>`;
  main.append(page);
  const offs = [];
  // nouveautés de la version 11, une fois
  if (store.get('seenVersion') !== version.app && version.app.startsWith('11')) {
    const ok = h('button', { class: 'btn sm', type: 'button' }, 'Compris');
    const box = h('div', { class: 'callout tip news' }, h('div', { class: 'c-title', html: `${ICONS.bulb}Nouveau dans la version ${esc(version.app)}` }), h('div', { html: NEWS }), ok);
    ok.addEventListener('click', () => { store.set('seenVersion', version.app); box.remove(); });
    page.append(box);
  }
  if (needsBackupReminder()) {
    const later = h('button', { class: 'btn ghost sm', type: 'button' }, 'Plus tard');
    const exp = h('button', { class: 'btn sm', type: 'button' }, 'Exporter maintenant');
    const box = h('div', { class: 'callout tip' }, h('div', { class: 'c-title', html: ICONS.bulb + 'Sauvegarde ta progression' }),
      h('p', {}, `Dernière sauvegarde : ${lastBackupLabel()}. Un fichier d’export te protège si les données de Chrome sont effacées.`), h('div', { class: 'btn-row' }, exp, later));
    exp.addEventListener('click', async () => { await exportProgress(); box.remove(); toast('Fichier de sauvegarde téléchargé', 'ok'); });
    later.addEventListener('click', () => { postponeReminder(7); box.remove(); });
    page.append(box);
  }
  // les quatre entrées : une ligne d'état chacune, rien d'imposé
  const tiles = h('div', { class: 'dom-grid home-tiles' });
  page.append(tiles);
  const tile = (k, sub) => {
    const s = h('small', {}, sub);
    tiles.append(h('a', { class: 'dom-tile', href: HUBS[k].href, 'data-hub': k }, h('span', { class: 'hub-ico', 'data-hub': k, html: ico(HUBS[k].icon) }), h('span', { class: 'dom-main' }, h('b', {}, HUBS[k].label), s)));
    return s;
  };
  const lv = String(store.get('sight.level') || '');
  tile('lecture', `De vrais extraits, et le coup d’œil${lv ? ` · extraits ${{ '1rh': 'niveau 1, main droite', '1lh': 'niveau 1, main gauche' }[lv] || 'niveau ' + lv}` : ''}`);
  const sQ = tile('quinze', 'Rythme à deux mains, accords, improvisation à deux mains');
  const sI = tile('impro', 'Une idée par leçon, trois exercices au plus');
  const sT = tile('theorie', 'L’essentiel en douze fiches');
  import('./quinze.js').then(Q => { const p = Q.plan(); sQ.textContent = `Cycle ${p.c.n} · ${p.cyc.title.toLowerCase()}${p.allDone ? ' · fait aujourd’hui' : p.total > 0 ? ' · commencé aujourd’hui' : ''}`; }).catch(() => {});
  import('./content-index.js').then(({ IMPRO_LESSONS }) => {
    const cur = IMPRO_LESSONS.find(l => !store.isDone(l.id));
    const sum = cur ? (store.get('improv.lessons') || {})[cur.id] : null;
    sI.textContent = cur ? `En cours : ${cur.title}${sum && sum.total === cur.steps.length ? ` (${sum.mastered}/${sum.total})` : ''}` : 'Toutes les leçons sont faites : joue librement';
  }).catch(() => {});
  import('./tool-fiches.js').then(m => { sT.textContent = m.fichesLine(); }).catch(() => {});
  if (midi.status !== 'ready') {
    page.insertAdjacentHTML('beforeend', `<details class="more mt-3 midi-help"><summary>Brancher le piano</summary><div class="more-body">
      <ol><li>Relie le piano à la tablette. <b>Kawai ES110</b> : en Bluetooth MIDI (connecte d’abord le piano avec l’appli gratuite « MIDI BLE Connect »), ou avec une interface USB-MIDI branchée sur la prise ronde <b>MIDI OUT</b>.</li>
      <li>Ouvre l’appli dans <b>Chrome</b>, puis touche <b>Connecter le piano</b> en haut à droite et accepte l’accès MIDI.</li>
      <li>Vérifie dans <a href="#/outils/clavier">Test du clavier</a> : les touches jouées s’allument.</li></ol></div></details>`);
  }
  return () => offs.forEach(f => { try { f(); } catch (e) { /* */ } });
}

/* ================================================================== */
/* Lecture à vue : les extraits, le coup d'œil                         */
/* ================================================================== */
const GLANCE = [
  { id: 'intervals', label: 'Intervalles' },
  { id: 'chords', label: 'Accords' },
  { id: 'deuxmains', label: 'À deux mains' },
];
function pageLecture() {
  const page = h('div', { class: 'page' });
  page.innerHTML = crumbs([{ label: 'Accueil', href: '#/' }, { label: 'Lecture à vue' }]) +
    hubHead('lecture', 'De vrais extraits du répertoire, à lire en rythme ; et une minute de coup d’œil sur les intervalles et les accords.');
  const host = h('div', { class: 'w lect-host' });
  let un = null, gen = 0;
  const mount = async which => {
    const my = ++gen;
    try { un?.(); } catch (e) { /* */ }
    un = null;
    host.replaceChildren(h('p', { class: 'w-loading' }, 'Chargement…'));
    try {
      if (which === 'extrait') {
        const [m] = await Promise.all([import('./tool-sight.js'), ensureAbcjs()]);
        if (my !== gen) return;
        host.replaceChildren();
        un = m.mountSight(host, { title: 'Un extrait nouveau', featurePick: true });
      } else {
        const [m] = await Promise.all([import('./tool-glance.js'), ensureAbcjs()]);
        if (my !== gen) return;
        host.replaceChildren();
        const what = GLANCE.some(g => g.id === store.get('ui.glanceWhat')) ? store.get('ui.glanceWhat') : 'chords';
        const seg = h('div', { class: 'seg gl-what', role: 'group', 'aria-label': 'Ce que tu lis' });
        const inner = h('div');
        let un2 = null;
        const put = w => {
          seg.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.w === w));
          try { un2?.(); } catch (e) { /* */ }
          inner.replaceChildren();
          un2 = m.mountGlance(inner, { what: w, noPath: true });
          frenchSpacing(inner);
        };
        for (const g of GLANCE) {
          const b = h('button', { type: 'button', 'data-w': g.id }, g.label);
          b.addEventListener('click', () => { store.set('ui.glanceWhat', g.id); put(g.id); });
          seg.append(b);
        }
        host.append(h('div', { class: 'gl-pick' }, seg), inner);
        put(what);
        un = () => { try { un2?.(); } catch (e) { /* */ } };
      }
      frenchSpacing(host);
    } catch (e) { if (my === gen) showError(e); }
  };
  const t = tabs('ui.lectTab', [{ id: 'extrait', label: 'Un extrait', sub: 'lire en rythme' }, { id: 'coup', label: 'Coup d’œil', sub: '1 minute' }], mount);
  page.append(t.bar, host);
  main.append(page);
  mount(t.current());
  return () => { gen++; try { un?.(); } catch (e) { /* */ } };
}

/* ================================================================== */
/* Improvisation : les leçons, l'accompagnateur libre                  */
/* ================================================================== */
const improStatus = l => {
  if (store.isDone(l.id)) return { done: true, text: 'faite' };
  const sum = (store.get('improv.lessons') || {})[l.id];
  return sum && sum.total === l.steps.length && sum.mastered ? { done: false, text: `${sum.mastered}/${sum.total}` } : { done: false, text: '' };
};
async function pageImpro() {
  const tok = navToken;
  const { IMPRO_LESSONS } = await import('./content-index.js');
  if (!stillHere(tok)) return null;
  const page = h('div', { class: 'page' });
  page.innerHTML = crumbs([{ label: 'Accueil', href: '#/' }, { label: 'Improvisation' }]) +
    hubHead('impro', 'Une idée par leçon, trois exercices au plus, vérifiés au piano. Ou joue librement sur l’accompagnateur.');
  const cur = IMPRO_LESSONS.find(l => !store.isDone(l.id));
  if (cur) {
    const st = improStatus(cur);
    page.append(h('div', { class: 'card impro-top' },
      h('div', { class: 'card-top' }, h('span', { class: 'eyebrow' }, 'Où tu en es'), h('span', { class: 'small' }, `Niveau ${cur.level.slice(1)}`)),
      h('h3', {}, cur.title),
      h('p', { class: 'small' }, st.text ? `${st.text} exercices validés.` : cur.summary),
      h('a', { class: 'btn primary sm', href: `#/impro/${cur.id}` }, st.text ? 'Continuer' : 'Commencer')));
  }
  for (const lv of ['n1', 'n2']) {
    const ls = IMPRO_LESSONS.filter(l => l.level === lv);
    page.append(h('div', { class: 'section-title mt-3' }, h('h2', {}, `Niveau ${lv.slice(1)}`)));
    const ul = h('ul', { class: 'lesson-list' });
    ls.forEach((l, i) => {
      const st = improStatus(l);
      ul.append(h('li', { class: st.done ? 'done' : '' }, h('a', { href: `#/impro/${l.id}` },
        h('span', { class: 'num' }, st.done ? '✓' : String(i + 1)),
        h('span', { class: 't' }, h('b', {}, l.title), ' ', h('span', {}, l.summary || '')),
        h('span', { class: 'dur' }, st.done ? '' : st.text))));
    });
    page.append(ul);
  }
  const free = h('details', { class: 'card more impro-free mt-3' }, h('summary', {}, 'Jouer librement sur l’accompagnateur'));
  const freeHost = h('div', { class: 'w' });
  free.append(freeHost);
  page.append(free);
  main.append(page);
  let un = null;
  free.addEventListener('toggle', () => {
    if (!free.open || un) return;
    un = mountLazy(freeHost, () => Promise.all([import('./tool-improv.js'), ensureAbcjs()]).then(([m]) => el => m.mountImprov(el, {})));
  });
  return () => { try { un?.(); } catch (e) { /* */ } };
}

async function pageImproLesson(id) {
  const tok = navToken;
  const { IMPRO_LESSONS, lessonById } = await import('./content-index.js');
  if (!stillHere(tok)) return null;
  const l = lessonById(id);
  if (!l) { location.replace('#/impro'); return null; }
  const idx = IMPRO_LESSONS.indexOf(l);
  const prev = IMPRO_LESSONS[idx - 1], next = IMPRO_LESSONS[idx + 1];
  const k = IMPRO_LESSONS.filter(x => x.level === l.level).indexOf(l) + 1;
  const page = h('div', { class: 'page' });
  page.innerHTML = crumbs([{ label: 'Accueil', href: '#/' }, { label: 'Improvisation', href: '#/impro' }, { label: `Niveau ${l.level.slice(1)} · leçon ${k}` }]) +
    `<div class="page-head"><h1>${esc(l.title)}</h1>${l.summary ? `<p class="lead">${esc(l.summary)}</p>` : ''}</div>`;
  if (l.essentials.length) page.append(h('div', { class: 'card essentials', html: `<div class="ess-col"><div class="ess-title">${ICONS.star}L’essentiel</div><ul>${l.essentials.map(x => `<li>${x}</li>`).join('')}</ul></div>` }));
  const body = h('div', { class: 'prose mt-2' });
  page.append(body);
  const { W, cfgs } = makeW();
  body.innerHTML = (l.model ? `<h2>Le modèle</h2>${W.score(l.model)}` : '') + `<h2>Les exercices</h2>${W.paliers({ lesson: l.id, steps: l.steps })}`;
  const foot = h('div', { class: 'lesson-foot' });
  const known = h('button', { class: 'btn ghost sm', type: 'button' });
  const paint = () => { known.textContent = store.isDone(l.id) ? '✓ Leçon faite (décocher)' : 'Je la connais déjà'; };
  known.addEventListener('click', () => { store.setDone(l.id, !store.isDone(l.id)); paint(); });
  paint();
  foot.append(known, h('a', { class: 'small', href: '#/impro' }, 'Toutes les leçons'));
  page.append(foot);
  const nav = h('div', { class: 'lesson-nav' });
  if (prev) nav.append(h('a', { href: `#/impro/${prev.id}` }, h('small', {}, '← Précédente'), prev.title));
  if (next) nav.append(h('a', { class: 'next', href: `#/impro/${next.id}` }, h('small', {}, 'Suivante →'), next.title));
  page.append(nav);
  main.append(page);
  const unmount = mountWidgets(body, cfgs);
  frenchSpacing(page);
  return unmount;
}

/* ================================================================== */
/* Théorie : douze fiches                                              */
/* ================================================================== */
function pageTheorie(id = null) {
  const page = h('div', { class: 'page' });
  page.innerHTML = crumbs([{ label: 'Accueil', href: '#/' }, { label: 'Théorie' }]) +
    hubHead('theorie', 'L’essentiel en douze fiches. Lis une fiche, puis vérifie en deux minutes.');
  const host = h('div', { class: 'w' });
  page.append(host);
  main.append(page);
  return mountLazy(host, () => import('./tool-fiches.js').then(m => el => m.mountFiches(el, { open: id })));
}

/* ================================================================== */
/* Réglages et test du clavier                                         */
/* ================================================================== */
function pageKeyboardTest() {
  const page = h('div', { class: 'page' });
  page.innerHTML = crumbs([{ label: 'Accueil', href: '#/' }, { label: 'Réglages', href: '#/reglages' }, { label: 'Test du clavier' }]) +
    `<div class="page-head"><h1>Test du clavier</h1><p class="lead">Vérifie la connexion : chaque touche jouée doit s’allumer, avec sa force (vélocité) ; la pédale aussi.</p></div>`;
  const frame = h('div', { class: 'w-frame' });
  const body = h('div', { class: 'w-body' });
  const kb = keyboard({ from: 21, to: 108, names: 'c', height: 120 });
  const info = h('div', { class: 'an-grid mt-2' });
  const last = h('div', { class: 'stat' }, h('div', { class: 'l' }, 'Dernière note'), h('div', { class: 'v' }, '—'));
  const vel = h('div', { class: 'stat' }, h('div', { class: 'l' }, 'Vélocité'), h('div', { class: 'v' }, '—'));
  const ped = h('div', { class: 'stat' }, h('div', { class: 'l' }, 'Pédale'), h('div', { class: 'v' }, midi.pedalDown ? 'enfoncée' : 'relevée'));
  const dev = h('div', { class: 'stat' }, h('div', { class: 'l' }, 'Appareil'), h('div', { class: 'v', style: { fontSize: '15px' } }, midi.status === 'ready' ? midi.deviceName : 'non connecté'));
  info.append(last, vel, ped, dev);
  body.append(kb, info);
  frame.append(body);
  page.append(frame);
  if (midi.status !== 'ready') {
    const b = h('button', { class: 'btn primary mt-2', type: 'button' }, 'Connecter le piano');
    b.addEventListener('click', () => midiPill.click());
    page.append(b);
  }
  main.append(page);
  const offs = [
    midi.on('noteon', e => { kb.press(e.note, true); last.lastChild.textContent = noteNameFr(e.note); vel.lastChild.textContent = String(e.velocity); }),
    midi.on('noteoff', e => kb.press(e.note, false)),
    midi.on('pedal', e => { ped.lastChild.textContent = e.down ? 'enfoncée' : 'relevée'; }),
    midi.on('status', (s, n) => { dev.lastChild.textContent = s === 'ready' ? n : 'non connecté'; }),
  ];
  return () => offs.forEach(f => f());
}

function pageSettings() {
  const s = store.get('settings');
  const offs = [];
  const page = h('div', { class: 'page' });
  page.innerHTML = crumbs([{ label: 'Accueil', href: '#/' }, { label: 'Réglages' }]) + `<div class="page-head"><h1>Réglages</h1></div>`;
  const card = (title, ...kids) => h('div', { class: 'card', style: { marginBottom: '14px' } }, h('h3', {}, title), ...kids);

  // MIDI
  const inSel = h('select', {}, h('option', { value: 'auto' }, 'Automatique (tous)'), ...midi.inputs.map(i => h('option', { value: i.id, selected: s.midiInput === i.id }, i.name)));
  inSel.addEventListener('change', () => { store.set('settings.midiInput', inSel.value); midi.rebind(); });
  const outSel = h('select', {}, h('option', { value: '' }, 'Premier disponible'), ...midi.outputs.map(o => h('option', { value: o.id, selected: s.midiOutput === o.id }, o.name)));
  outSel.addEventListener('change', () => { store.set('settings.midiOutput', outSel.value); midi.rebind(); });
  const demoSel = h('select', {}, h('option', { value: 'sampler', selected: s.demoOutput !== 'midi' }, 'La tablette (piano échantillonné)'), h('option', { value: 'midi', selected: s.demoOutput === 'midi' }, 'Le piano lui-même (via MIDI)'));
  demoSel.addEventListener('change', () => store.set('settings.demoOutput', demoSel.value));
  const split = h('input', { type: 'number', min: 36, max: 84, value: s.split });
  split.addEventListener('change', () => store.set('settings.split', +split.value));
  const conn = h('p', { class: 'small' });
  // Diagnostic de connexion : compteurs et journal (utile si des notes se perdent ou restent bloquées)
  const diagStats = h('div', { class: 'diag-stats' });
  const diagLog = h('ol', { class: 'diag-log' });
  const renderDiag = () => {
    conn.textContent = midi.status === 'ready' ? `Connecté : ${midi.deviceName}` : 'Non connecté — touche « Connecter le piano » en haut.';
    const c = midi.counters;
    const stat = (v, l) => h('div', { class: 'stat' }, h('div', { class: 'l' }, l), h('div', { class: 'v' }, String(v)));
    diagStats.replaceChildren(stat(c.notes, 'Notes reçues'), stat(c.repairedOffs, 'Relâchements réparés'), stat(c.stuckReleased, 'Notes débloquées'), stat(c.disconnects + c.sensingLost, 'Coupures'));
    const lines = midi.log.slice(-8).reverse();
    diagLog.replaceChildren(...(lines.length ? lines.map(l => h('li', {}, h('time', {}, new Date(l.t).toLocaleTimeString('fr-FR')), ' ', l.text))
      : [h('li', { class: 'muted' }, 'Rien à signaler depuis l’ouverture de l’appli.')]));
  };
  renderDiag();
  const tick = setInterval(renderDiag, 2000);
  offs.push(() => clearInterval(tick), midi.on('status', renderDiag));
  const unstick = h('button', { class: 'btn sm', type: 'button' }, 'Débloquer les notes');
  unstick.addEventListener('click', () => { midi.releaseAll(); renderDiag(); toast('Notes et pédale relâchées', 'ok'); });
  const diag = h('details', { class: 'mt-2' }, h('summary', {}, 'Diagnostic de la connexion'),
    h('p', { class: 'small' }, 'Si une note reste bloquée ou si des notes semblent se perdre en Bluetooth, regarde ici ce que l’appli a reçu et réparé. ',
      midi.sensing ? 'Le piano envoie un signal de présence : une coupure est détectée en une seconde.' : 'Signal de présence du piano : non reçu (normal sur certains pianos ; la coupure est alors détectée à la reconnexion).'),
    diagStats, diagLog,
    h('div', { class: 'btn-row' }, unstick, h('a', { class: 'btn sm', href: '#/outils/clavier' }, 'Test du clavier')));
  page.append(card('Piano (MIDI)', conn,
    h('div', { class: 'grid cols-2' },
      h('label', { class: 'field' }, 'Entrée MIDI', inSel),
      h('label', { class: 'field' }, 'Sortie MIDI', outSel),
      h('label', { class: 'field' }, 'Les démonstrations sont jouées par', demoSel),
      h('label', { class: 'field' }, 'Séparation main gauche / main droite (n° MIDI, 60 = do3)', split)),
    diag));

  // Son
  const vol = h('input', { type: 'range', min: 0, max: 1, step: 0.01, value: s.volume });
  vol.addEventListener('input', () => store.set('settings.volume', +vol.value));
  const mvol = h('input', { type: 'range', min: 0, max: 1, step: 0.01, value: s.metroVolume });
  mvol.addEventListener('input', () => store.set('settings.metroVolume', +mvol.value));
  const room = h('input', { type: 'range', min: 0, max: 1, step: 0.01, value: s.room ?? 0.5, 'aria-label': 'Résonance de la salle' });
  room.addEventListener('input', () => store.set('settings.room', +room.value));
  const echo = h('input', { type: 'checkbox' }); echo.checked = s.echoVirtual !== false;
  echo.addEventListener('change', () => store.set('settings.echoVirtual', echo.checked));
  const calibHost = h('div');
  const sync = h('details', { class: 'mt-2' }, h('summary', {}, 'Synchronisation avec les clics'),
    h('p', { class: 'small' }, 'Entre le clic entendu et la note reçue, il y a un petit décalage (Bluetooth, écran, haut-parleurs). Mesure-le une fois pour chaque façon de jouer : le rythme et le mode « en rythme » en tiennent compte.'),
    calibHost);
  let calibMounted = false;
  sync.addEventListener('toggle', () => {
    if (!sync.open || calibMounted) return;
    calibMounted = true;
    offs.push(mountLazy(calibHost, () => import('./tool-rhythm.js').then(m => el => {
      const a = m.mountCalibration(el);
      const b = m.mountClickTest(el);
      return () => { a?.(); b?.(); };
    })));
  });
  page.append(card('Son',
    h('label', { class: 'range vol' }, h('span', {}, 'Volume du piano'), vol),
    h('label', { class: 'range vol' }, h('span', {}, 'Volume du métronome'), mvol),
    h('label', { class: 'range vol' }, h('span', {}, 'Résonance de la salle'), room),
    h('p', { class: 'small muted' }, 'Le piano des démonstrations sonne dans une petite salle : à gauche, sec (comme un piano numérique au casque) ; à droite, une salle de concert.'),
    h('label', { class: 'check mt-1' }, echo, 'Faire sonner le clavier à l’écran'),
    sync));

  // Progression
  const exp = h('button', { class: 'btn', type: 'button' }, 'Exporter ma progression');
  const backupInfo = h('p', { class: 'small mt-1 mb-0' }, `Dernière sauvegarde : ${lastBackupLabel()}.`);
  exp.addEventListener('click', async () => {
    try { await exportProgress(); backupInfo.textContent = `Dernière sauvegarde : ${lastBackupLabel()}.`; toast('Fichier de sauvegarde téléchargé', 'ok'); }
    catch (e) { toast('Export impossible : ' + e.message, 'err', 5000); }
  });
  const imp = h('input', { type: 'file', accept: 'application/json', hidden: true });
  const impBtn = h('button', { class: 'btn', type: 'button' }, 'Importer');
  impBtn.addEventListener('click', () => imp.click());
  imp.addEventListener('change', async () => {
    try { await importProgress(await imp.files[0].text()); toast('Progression importée', 'ok'); router(); }
    catch (e) { toast('Fichier non reconnu', 'err'); }
  });
  const reset = h('button', { class: 'btn ghost', type: 'button' }, 'Tout effacer');
  reset.addEventListener('click', async () => { if (confirm('Effacer toute la progression, les réglages, les prises et les partitions importées ?')) { await resetAll(); router(); } });
  // la copie gardée avant la dernière mise à jour
  const snapBox = h('div', { class: 'snap-box' });
  snapshotInfo().then(sn => {
    if (!sn || !page.isConnected) return;
    const when = new Date(sn.at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' });
    const back = h('button', { class: 'btn sm ghost', type: 'button' }, 'Revenir à cette copie');
    back.addEventListener('click', async () => {
      if (!confirm(`Remplacer ta progression actuelle par la copie du ${when} (avant la version ${sn.to}) ? Ce que tu as fait depuis sera perdu ; exporte-le d’abord si tu veux le garder.`)) return;
      if (await restoreSnapshot()) { toast('Copie rétablie : rechargement…', 'ok'); setTimeout(() => location.reload(), 600); }
    });
    snapBox.append(h('p', { class: 'small mt-2 mb-1' }, `Avant chaque mise à jour, l’appli garde une copie de ta progression. Dernière copie : le ${when}${sn.from ? `, en version ${sn.from}` : ''}, avant la version ${sn.to}.`), h('div', { class: 'btn-row' }, back));
  }).catch(() => {});
  page.append(card('Progression', h('p', { class: 'small' }, 'Ta progression est enregistrée sur cette tablette, dans le navigateur. Exporte-la de temps en temps : vider les données de Chrome l’effacerait.'), h('div', { class: 'btn-row' }, exp, impBtn, imp, reset), backupInfo, snapBox));

  // Version et mises à jour
  const verInfo = h('p', { class: 'small mt-0' }, `Version ${version.app} · ${version.build} · construite le ${new Date(version.built + 'T12:00:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}`);
  const verStatus = h('span', { class: 'small' });
  const verBtn = h('button', { class: 'btn sm', type: 'button' }, hasUpdate() ? 'Installer la nouvelle version' : 'Rechercher une mise à jour');
  verBtn.addEventListener('click', async () => {
    if (hasUpdate()) { applyUpdate(); verStatus.textContent = 'Redémarrage…'; return; }
    verStatus.textContent = 'Recherche…';
    const r = await checkForUpdate();
    verStatus.textContent = { available: 'Nouvelle version prête.', uptodate: 'L’appli est à jour.', installing: 'Téléchargement de la nouvelle version…', offline: 'Pas de connexion : réessaie plus tard.', unsupported: 'Mises à jour automatiques indisponibles ici.' }[r] || '';
    if (r === 'available') verBtn.textContent = 'Installer la nouvelle version';
  });
  page.append(card('Version', verInfo, h('div', { class: 'row' }, verBtn, verStatus),
    h('p', { class: 'small muted mt-1 mb-0' }, 'La version complète précédente (10.2 : pièces, technique, oreille, séance…) est gardée dans l’historique du site ; elle peut revenir sur demande.')));

  page.append(card('Sources et licences', h('div', {
    class: 'small', html: `<p>Piano : <b>Salamander Grand Piano V3</b> d’Alexander Holm (CC BY 3.0), trois couches de nuance, accord retouché par Markus Fiedler, d’après la version SFZ de sfzinstruments. Partitions : <b>abcjs</b> (MIT). Polices : <b>Inter</b>, <b>Literata</b> et <b>Noto Music</b> pour les signes ♩ ♭ ♯ ♮ (SIL OFL).</p>
    <p>Extraits de Chopin transcrits d’après les éditions LilyPond de <b>Knute Snortum</b> (op. 15 et op. 55, CC BY-SA 4.0) et vérifiés sur l’édition Breitkopf &amp; Härtel ; partagés sous la même licence.</p>
    <p>Liens « Informance » : <a href="${INFORMANCE}" target="_blank" rel="noopener">Practising the Piano Online Academy</a> (abonnement).</p>`,
  }), sightSources()));
  main.append(page);
  return () => offs.forEach(f => { try { f(); } catch (e) { /* */ } });
}

/** Sources des extraits de lecture à vue (attribution des éditions Mutopia), chargées à l'ouverture. */
function sightSources() {
  const list = h('div', { class: 'small src-list' });
  const det = h('details', { class: 'small' }, h('summary', {}, 'Lecture à vue : les sources des extraits'),
    h('p', {}, 'Les extraits de lecture à vue viennent des éditions LilyPond du Mutopia Project (mutopiaproject.org), dans le domaine public ou sous licence Creative Commons (CC BY, CC BY-SA). Ils ont été convertis et vérifiés note à note par l’appli ; certains sont allégés (accords réduits à la mélodie et à la basse) ou transposés d’une octave, ce qui est indiqué sous l’extrait. Les extraits tirés d’éditions CC BY-SA sont partagés sous la même licence.'), list);
  det.addEventListener('toggle', async () => {
    if (!det.open || list.childElementCount) return;
    const src = (await import('./data-sight-sources.js')).default;
    const ul = h('ul', {});
    for (const s of src.slice().sort((a, b) => (a.c + a.t).localeCompare(b.c + b.t, 'fr'))) {
      ul.append(h('li', {}, `${s.c} · ${s.t}${s.o && !s.t.includes(s.o) ? ' (' + s.o + ')' : ''}${s.pt ? ' · partie ' + s.pt : ''} — `,
        h('a', { href: `https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=${s.id}`, target: '_blank', rel: 'noopener' }, `Mutopia n° ${s.id}`),
        `${s.mt ? ', gravure : ' + s.mt : ''}${s.l ? ', ' + s.l : ''}.`));
    }
    list.append(ul);
  });
  return det;
}

/* ================================================================== */
/* Démarrage                                                           */
/* ================================================================== */
window.addEventListener('hashchange', router);
// Appli mise en arrière-plan (écran éteint, autre appli) : on arrête proprement la lecture en cours.
document.addEventListener('visibilitychange', () => { if (document.hidden) audio.stopCurrent(); });
function boot() {
  renderMidi(midi.status, midi.deviceName);
  midi.autoInit();
  const last = store.get('lastRoute');
  if (!location.hash && last && last !== '#/') location.hash = last;
  else router();
}
boot();
initUpdates();
requestPersistence();

export { frenchSpacing };
