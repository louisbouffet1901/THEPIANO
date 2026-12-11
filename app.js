// Point d'entrée (V11 « L'essentiel », V12 pour l'improvisation) : navigation, accueil, pages, barre du haut.
// Domaines : Tes pièces, Technique, Lecture à vue, Tes 15 minutes, Improvisation (V12 : le parcours « une main gauche à la
// fois » en dix étapes, les leçons « Plus tard », l'accompagnateur libre), Théorie (douze fiches). Le reste de la V10.2 (pièces, technique, interprétation, oreille, séance,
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
import { isPhone, deviceMode, setDeviceMode, CAN_MIDI, IS_IOS, isStandalone } from './device.js';
import * as Sync from './sync.js';

const main = $('#main');
const sidebar = $('#sidebar');
let cleanup = null;

/* ================================================================== */
/* Icônes de navigation                                                */
/* ================================================================== */
const NI = {
  home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  piece: '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
  technique: '<path d="M7 20v-6l-3-3 4-7h3l1 4 4-2 3 3-6 5v6"/>',
  lecture: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  quinze: '<circle cx="12" cy="13.5" r="7.5"/><path d="M12 13.5V9.5M12 13.5l3 2M10 2.5h4M18.5 6.5l1.5-1.5"/>',
  impro: '<path d="M12 3v12"/><path d="M12 15a3 3 0 1 1-3-3"/><path d="M15 6c2 1 3 3 3 5"/>',
  theorie: '<path d="M4 6h16M4 10h16M4 14h16M4 18h16"/><circle cx="10" cy="14" r="2"/>',
  rythme: '<path d="M9 3h6l4 18H5L9 3z"/><path d="M12 16l5-9"/><path d="M8 14h8"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
};
const ico = name => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${NI[name] || ''}</svg>`;

/* ================================================================== */
/* Routeur                                                             */
/* ================================================================== */
const go = hash => () => { location.replace(hash); };
const routes = [
  [/^#?\/?$/, pageHome],
  [/^#\/pieces$/, pagePieces],
  [/^#\/piece\/([\w-]+)(?:\/([\w-]+))?$/, pagePiece],
  [/^#\/interpretation\/([\w-]+)$/, pageInterpFiche],
  [/^#\/oreille$/, pageOreille],
  [/^#\/outils\/oreille(\/.*)?$/, go('#/oreille')],
  [/^#\/interpretation$/, go('#/pieces#interpreter')],
  [/^#\/pieces#interpreter$/, pagePieces],
  [/^#\/technique$/, pageTechnique],
  [/^#\/technique\/([\w-]+)$/, pageTechFiche],
  [/^#\/lecture$/, pageLecture],
  [/^#\/rythme$/, pageRythme],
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
  [/^#\/lecon\/([\w-]+)$/, id => { location.replace(/-im/.test(id) ? `#/impro/${id}` : /-th/.test(id) ? `#/theorie/${id}` : /^n\d-t\d+$/.test(id) ? `#/technique/${id}` : { 'n1-i4': '#/piece/op55-1', 'n2-i4': '#/piece/op15-1' }[id] || (/^n\d-i\d+$/.test(id) ? `#/interpretation/${id}` : '#/')); }],
];

/** Jeton de navigation : une page asynchrone vérifie qu'elle est toujours affichée avant d'écrire. */
let navToken = 0;
const stillHere = tok => tok === navToken;
const showError = e => { console.error(e); main.innerHTML = `<div class="page"><h1>Erreur</h1><p>${esc(e.message || String(e))}</p></div>`; };

// V13 : la version téléphone se limite à ce qui s'y travaille : lecture, rythme, théorie (et les réglages)
const PHONE_OK = /^#?\/?$|^#\/(lecture|rythme|theorie|reglages)(\/|$)/;
function router() {
  const hash = location.hash || '#/';
  if (isPhone() && !PHONE_OK.test(hash)) { location.replace('#/'); return; }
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
  pieces: { href: '#/pieces', label: 'Tes pièces', icon: 'piece', tab: 'Pièces' },
  technique: { href: '#/technique', label: 'Technique', icon: 'technique', tab: 'Technique' },
  lecture: { href: '#/lecture', label: 'Lecture à vue', icon: 'lecture', tab: 'Lecture' },
  quinze: { href: '#/quinze', label: 'Tes 15 minutes', icon: 'quinze', tab: '15 min' },
  impro: { href: '#/impro', label: 'Improvisation', icon: 'impro', tab: 'Impro' },
  theorie: { href: '#/theorie', label: 'Théorie', icon: 'theorie', tab: 'Théorie' },
  rythme: { href: '#/rythme', label: 'Rythme', icon: 'rythme', tab: 'Rythme' },
  reglages: { href: '#/reglages', label: 'Réglages', icon: 'gear' },
};
function hubOf(hash) {
  const h0 = hash || '#/';
  if (/^#?\/?$/.test(h0)) return 'home';
  const rules = [[/^#\/(piece|interpretation|oreille)/, 'pieces'], [/^#\/technique/, 'technique'], [/^#\/lecture/, 'lecture'], [/^#\/rythme/, 'rythme'], [/^#\/quinze/, 'quinze'], [/^#\/impro/, 'impro'], [/^#\/theorie/, 'theorie'], [/^#\/(reglages|outils\/)/, 'reglages']];
  for (const [re, k] of rules) if (re.test(h0)) return k;
  return null;
}
function renderNav(hash) {
  const cur = hubOf(hash);
  const link = k => {
    const x = HUBS[k];
    return `<a class="nav-link${cur === k ? ' active' : ''}" href="${x.href}"${cur === k ? ' aria-current="page"' : ''}>${ico(x.icon)}<span>${esc(x.label)}</span></a>`;
  };
  // V13 : au téléphone, quatre entrées : accueil, lecture, rythme, théorie
  const order = isPhone() ? ['home', 'lecture', 'rythme', 'theorie'] : ['home', 'pieces', 'technique', 'lecture', 'quinze', 'impro', 'theorie'];
  sidebar.innerHTML = `<div class="nav-section">${order.map(link).join('')}</div><div class="nav-section">${link('reglages')}</div>`;
  // barre du bas (téléphone, tablette en hauteur) : les sept pages ; les réglages sont dans le menu (en haut à gauche)
  const tabbar = $('#tabbar');
  if (tabbar) tabbar.innerHTML = order.map(k => `<a class="tab${cur === k ? ' on' : ''}" href="${HUBS[k].href}"${cur === k ? ' aria-current="page"' : ''}>${ico(HUBS[k].icon)}<span>${HUBS[k].tab}</span></a>`).join('');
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
/** Nouveautés, par version ; l'accueil montre celles que tu n'as pas encore vues (trois au plus). */
// V13 : au téléphone, seulement ce qui le concerne
const NEWS_PHONE = {
  '13.0': '<b>La version téléphone.</b> Sans piano : la lecture au clavier de l’écran (des touches à la taille du téléphone, plus grandes quand tu le tournes), le rythme tapé sur l’écran, et la théorie (une minute de réflexes, les accords de la tonalité, les douze fiches). Pour retrouver ta progression de la tablette : Réglages → Progression commune.',
};
const NEWS = {
  '13.0': '<b>L’appli en deux.</b> Sur ton iPhone, l’appli se met d’elle-même en version téléphone : la lecture au clavier de l’écran, le rythme et la théorie, rien d’autre. Sur la tablette, rien ne change. <b>Progression commune :</b> dans Réglages, relie tes deux appareils à ton compte GitHub (une clé à coller une fois sur chacun) ; ce que tu fais sur l’un se retrouve sur l’autre.',
  '11.0': '<b>Une appli plus légère.</b> Quatre entrées : Lecture à vue, Tes 15 minutes, Improvisation, Théorie. Les leçons d’improvisation ont trois exercices au plus, la théorie tient en douze fiches, et l’accueil ne propose plus de séance. Le reste est retiré ; ta progression est gardée.',
  '11.1': '<b>Lecture à vue :</b> trois exercices de « Lire par formes » reviennent (chaînes, sauts, lire en avance), chacun avec « Ce qui compte », et une fiche courte « Conseils et méthode ». <b>Improvisation :</b> les mots des leçons sont expliqués, et une consigne « Avant de commencer » remplace les échauffements retirés.',
  '11.2': '<b>Tes pièces reviennent</b>, comme avec un prof : pour chaque pièce, ce qui compte, puis les passages difficiles et comment les travailler pas à pas, avec des repères et des doigtés sur la partition. Le Nocturne op. 55 a sa partition complète, annotée.',
  '11.3': '<b>La technique revient</b>, en 13 fiches courtes : ce qui compte, le geste à écouter ou à voir, un ou deux exercices vérifiés au piano, et les passages de tes pièces où il sert. Depuis un passage difficile, « Technique » mène à la fiche utile.',
  '11.4': '<b>L’interprétation revient</b>, en 8 fiches courtes dans « Tes pièces » : la phrase, chanter au piano, le rubato, écouter les grands interprètes, le contraste, l’harmonie, les ornements, Debussy. Chaque passage difficile renvoie aux fiches utiles.',
  '11.5': '<b>L’oreille musicale</b>, dans « Tes pièces » : le même passage joué de deux façons (équilibre, phrasé, rubato, pédale, pianissimo). Laquelle est la plus musicale ? Puis imite-la au piano : l’appli mesure ce qui compte, et tu te réécoutes juste après le modèle.',
  '12.2': '<b>Improvisation : le Canon de Pachelbel.</b> Le premier bloc est refait : ta main gauche apprend la basse, puis les accords du Canon, et l’appli complète ce qui manque (les accords sous ta basse, la basse sous tes accords). Viennent ensuite la mineur et la romance, la valse, l’arpège. Le parcours repart de l’étape 1. <b>Lecture :</b> une seule tonalité par série (do majeur d’office, ou celle que tu choisis), et des extraits sans altération d’office.',
  '12.1': '<b>Lecture à vue :</b> règle la difficulté et le temps d’affichage du coup d’œil (Auto, ou 0,5 à 3 s, ou libre), la longueur, l’affichage et la clé de « Lire en avance », le tempo des chaînes et des sauts. Après une erreur, l’exercice s’arrête et te montre ce que tu as joué (en rouge sous la forme écrite, et sur un clavier) : rejoue juste pour continuer.',
  '12.0': '<b>L’improvisation, une main gauche à la fois.</b> Dix étapes, en do majeur puis en la mineur. Pendant une étape, ta main gauche ne change pas : elle commence seule, l’appli joue la mélodie, puis ta main droite s’ajoute, une difficulté à la fois. Le bloc C des 15 minutes suit ton étape. Les leçons du niveau 2 sont rangées dans « Plus tard ».',
};
const vnum = v => String(v || '0').split('.').reduce((a, x, i) => a + (+x || 0) / Math.pow(100, i), 0);
/** Les nouveautés des versions pas encore vues, une fois (au téléphone : celles qui le concernent). */
function appendNews(page) {
  const seen = vnum(store.get('seenVersion'));
  const src = isPhone() ? NEWS_PHONE : NEWS;
  const fresh = Object.keys(src).filter(v => vnum(v) > seen && vnum(v) <= vnum(version.app)).slice(-3);
  if (!fresh.length) return;
  const ok = h('button', { class: 'btn sm', type: 'button' }, 'Compris');
  const box = h('div', { class: 'callout tip news' }, h('div', { class: 'c-title', html: `${ICONS.bulb}${fresh.length > 1 ? 'Nouveautés' : `Nouveau dans la version ${esc(fresh[0])}`}` }),
    h('div', { html: fresh.map(v => `<p class="mb-1">${fresh.length > 1 ? `<b>${esc(v)}.</b> ` : ''}${src[v]}</p>`).join('') }), ok);
  ok.addEventListener('click', () => { store.set('seenVersion', version.app); box.remove(); });
  page.append(box);
}
/** V13 : la progression commune, en une ligne (accueil, réglages). */
function syncLine() {
  const st = Sync.state();
  if (!st.on) return 'Pas encore partagée avec ton autre appareil.';
  if (st.busy) return 'Synchronisation…';
  if (st.error) return st.error;
  if (!st.last) return 'Reliée : première synchronisation en cours.';
  const d = new Date(st.last), today = new Date().toDateString() === d.toDateString();
  return `Partagée avec ton autre appareil · à jour ${today ? 'à ' + d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }) : 'le ' + d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })}.`;
}

/* V13 : l'accueil du téléphone : ce qui s'y travaille, rien d'autre */
function pagePhoneHome() {
  const page = h('div', { class: 'page' });
  const day = new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
  page.innerHTML = `<div class="page-head home-head"><p class="home-date">${esc(day.charAt(0).toUpperCase() + day.slice(1))}</p><h1>Bonjour Louis</h1><p class="lead">Sans piano : la lecture, le rythme, la théorie.</p></div>`;
  main.append(page);
  appendNews(page);
  if (IS_IOS && !isStandalone()) {
    page.append(h('div', { class: 'callout tip' }, h('div', { class: 'c-title', html: ICONS.bulb + 'Installe l’appli sur ton iPhone' }),
      h('p', { class: 'mb-0' }, 'Dans Safari, touche le bouton Partager (le carré avec une flèche), puis « Sur l’écran d’accueil ». Elle s’ouvrira en plein écran, et gardera ta progression.')));
  }
  const tiles = h('div', { class: 'dom-grid home-tiles' });
  page.append(tiles);
  const tile = (k, sub) => {
    const sm = h('small', {}, sub);
    tiles.append(h('a', { class: 'dom-tile', href: HUBS[k].href, 'data-hub': k }, h('span', { class: 'hub-ico', 'data-hub': k, html: ico(HUBS[k].icon) }), h('span', { class: 'dom-main' }, h('b', {}, HUBS[k].label), sm)));
    return sm;
  };
  tile('lecture', 'Au clavier de l’écran : coup d’œil, chaînes, sauts, lire en avance, extraits à une main');
  const rl = (store.get('rhythm') || {}).level || 1;
  tile('rythme', `Lire un rythme, le taper sur l’écran · niveau ${rl}`);
  tile('theorie', 'Une minute de réflexes, les accords de la tonalité, douze fiches');
  // la progression commune
  const line = h('p', { class: 'small mb-0' }, syncLine());
  const card = h('a', { class: 'card sync-card', href: '#/reglages' }, h('b', {}, 'Ta progression'), line);
  page.append(card);
  return Sync.onSync(() => { line.textContent = syncLine(); });
}

/* V13 : le rythme, lu puis tapé (sur l'écran au téléphone) */
function pageRythme() {
  const page = h('div', { class: 'page' });
  page.innerHTML = crumbs([{ label: 'Accueil', href: '#/' }, { label: 'Rythme' }]) +
    hubHead('rythme', isPhone() ? 'Lire un rythme, puis le taper sur l’écran, en rythme avec les clics : niveau par niveau, des noires aux doubles croches et aux triolets.' : 'Lire un rythme, puis le taper (sur le piano, l’écran ou la barre d’espace) : niveau par niveau.');
  const host = h('div', { class: 'w' });
  page.append(host);
  main.append(page);
  return mountLazy(host, () => import('./tool-rhythm.js').then(m => el => m.mountRhythmPage(el, { phone: isPhone() })));
}

function pageHome() {
  if (isPhone()) return pagePhoneHome();
  const page = h('div', { class: 'page' });
  const day = new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
  page.innerHTML = `<div class="page-head home-head"><p class="home-date">${esc(day.charAt(0).toUpperCase() + day.slice(1))}</p><h1>Bonjour Louis</h1><p class="lead">Que veux-tu travailler ?</p></div>`;
  main.append(page);
  const offs = [];
  appendNews(page);
  if (needsBackupReminder() && !Sync.state().on) {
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
  tile('pieces', 'Ce qui compte, les passages difficiles, la méthode pas à pas · interpréter · l’oreille musicale');
  const sTe = tile('technique', '13 fiches courtes : le geste, l’exercice, la vérification au piano');
  const lv = String(store.get('sight.level') || '');
  tile('lecture', `De vrais extraits, et le coup d’œil${lv ? ` · extraits ${{ '1rh': 'niveau 1, main droite', '1lh': 'niveau 1, main gauche' }[lv] || 'niveau ' + lv}` : ''}`);
  const sQ = tile('quinze', 'Rythme à deux mains, accords, improvisation à deux mains');
  const sI = tile('impro', 'Une main gauche à la fois, en dix étapes');
  const sT = tile('theorie', 'L’essentiel en douze fiches');
  import('./quinze.js').then(Q => { const p = Q.plan(); sQ.textContent = `Cycle ${p.c.n} · ${p.cyc.title.toLowerCase()}${p.allDone ? ' · fait aujourd’hui' : p.total > 0 ? ' · commencé aujourd’hui' : ''}`; }).catch(() => {});
  import('./parcours.js').then(Pc => {
    const cur = Pc.currentStage();
    const p = cur ? Pc.stageProgress(cur) : null;
    sI.textContent = cur ? `Étape ${cur.n} sur ${Pc.STAGES.length} : ${cur.title.charAt(0).toLowerCase() + cur.title.slice(1)}${p.once ? ` (${p.once}/${p.total} réussis)` : ''}` : 'Les dix étapes sont faites · plus tard : le langage classique';
  }).catch(() => {});
  import('./tool-fiches.js').then(m => { sT.textContent = m.fichesLine(); }).catch(() => {});
  import('./content-tech-index.js').then(({ TECH_INDEX }) => {
    const done = TECH_INDEX.filter(f => store.isDone(f.id)).length;
    if (done) sTe.textContent = `${done} fiche${done > 1 ? 's' : ''} sur ${TECH_INDEX.length} faite${done > 1 ? 's' : ''} · le geste, l’exercice, la vérification au piano`;
  }).catch(() => {});
  if (midi.status !== 'ready') {
    page.insertAdjacentHTML('beforeend', `<details class="more mt-3 midi-help"><summary>Brancher le piano</summary><div class="more-body">
      <ol><li>Relie le piano à la tablette. <b>Kawai ES110</b> : en Bluetooth MIDI (connecte d’abord le piano avec l’appli gratuite « MIDI BLE Connect »), ou avec une interface USB-MIDI branchée sur la prise ronde <b>MIDI OUT</b>.</li>
      <li>Ouvre l’appli dans <b>Chrome</b>, puis touche <b>Connecter le piano</b> en haut à droite et accepte l’accès MIDI.</li>
      <li>Vérifie dans <a href="#/outils/clavier">Test du clavier</a> : les touches jouées s’allument.</li></ol></div></details>`);
  }
  return () => offs.forEach(f => { try { f(); } catch (e) { /* */ } });
}

/* ================================================================== */
/* Tes pièces, comme avec un prof (V11.2)                              */
/* ================================================================== */
async function pagePieces() {
  const tok = navToken;
  const m = await import('./tool-pieces.js');
  if (!stillHere(tok)) return null;
  const page = h('div', { class: 'page' });
  page.innerHTML = crumbs([{ label: 'Accueil', href: '#/' }, { label: 'Tes pièces' }]) +
    hubHead('pieces', 'Pour chaque pièce : ce qui compte, puis les passages difficiles et comment les travailler, pas à pas. Et l’interprétation en fiches courtes, et l’oreille musicale.');
  const host = h('div');
  page.append(host);
  main.append(page);
  return m.mountPieceList(host);
}

async function pagePiece(id, sub = null) {
  const tok = navToken;
  const m = await import('./tool-pieces.js');
  if (!stillHere(tok)) return null;
  const p = m.pieceById(id);
  if (!p) { location.replace('#/pieces'); return null; }
  const page = h('div', { class: 'page' });
  const host = h('div', { class: 'piece-page' });
  if (sub === 'partition') {
    if (!p.full) { location.replace(`#/piece/${id}`); return null; }
    page.classList.add('fs-page');
    page.innerHTML = crumbs([{ label: 'Accueil', href: '#/' }, { label: 'Tes pièces', href: '#/pieces' }, { label: p.title, href: `#/piece/${id}` }, { label: 'Partition complète' }]) +
      `<div class="page-head"><h1>Partition complète, annotée</h1><p class="lead">${esc(p.title)} · ${esc(p.meta)}</p></div>`;
    page.append(host);
    main.append(page);
    const un = await m.mountFullScore(host, id);
    if (!stillHere(tok)) { un(); return null; }
    return un;
  }
  page.innerHTML = crumbs([{ label: 'Accueil', href: '#/' }, { label: 'Tes pièces', href: '#/pieces' }, { label: p.title }]) +
    `<div class="page-head"><h1>${esc(p.title)}</h1><p class="lead">${esc(p.composer)} · ${esc(p.meta)}</p></div>`;
  page.append(host);
  main.append(page);
  return m.mountPiece(host, id, sub);
}

/* ================================================================== */
/* Technique en fiches courtes (V11.3)                                 */
/* ================================================================== */
async function pageTechnique() {
  const tok = navToken;
  const m = await import('./tool-technique.js');
  if (!stillHere(tok)) return null;
  const page = h('div', { class: 'page' });
  page.innerHTML = crumbs([{ label: 'Accueil', href: '#/' }, { label: 'Technique' }]) +
    hubHead('technique', 'Un geste par fiche : ce qui compte, une écoute, un ou deux exercices vérifiés au piano.');
  const host = h('div');
  page.append(host);
  main.append(page);
  return m.mountTechList(host);
}

async function pageTechFiche(id) {
  const tok = navToken;
  const m = await import('./tool-technique.js');
  if (!stillHere(tok)) return null;
  const f = m.ficheById(id);
  if (!f) { location.replace('#/technique'); return null; }
  const page = h('div', { class: 'page' });
  page.innerHTML = crumbs([{ label: 'Accueil', href: '#/' }, { label: 'Technique', href: '#/technique' }, { label: m.GROUPS.find(g => g[0] === f.level)[1] }]) +
    `<div class="page-head"><h1>${esc(f.title)}</h1><p class="lead">${esc(f.summary)}</p></div>`;
  const host = h('div', { class: 'tech-page' });
  page.append(host);
  main.append(page);
  return m.mountTechFiche(host, id);
}

/* L'interprétation en fiches courtes (V11.4), dans « Tes pièces » */
async function pageInterpFiche(id) {
  const tok = navToken;
  const m = await import('./tool-interp.js');
  if (!stillHere(tok)) return null;
  const f = m.ficheById(id);
  if (!f) { location.replace('#/pieces'); return null; }
  const page = h('div', { class: 'page' });
  page.innerHTML = crumbs([{ label: 'Accueil', href: '#/' }, { label: 'Tes pièces', href: '#/pieces' }, { label: 'Interpréter', href: '#/pieces#interpreter' }]) +
    `<div class="page-head"><h1>${esc(f.title)}</h1><p class="lead">${esc(f.summary)}</p></div>`;
  const host = h('div', { class: 'tech-page interp-page' });
  page.append(host);
  main.append(page);
  return m.mountInterpFiche(host, id);
}

/* L'oreille musicale (V11.5), dans « Tes pièces » */
async function pageOreille() {
  const tok = navToken;
  const m = await import('./tool-oreille.js');
  if (!stillHere(tok)) return null;
  const page = h('div', { class: 'page' });
  page.innerHTML = crumbs([{ label: 'Accueil', href: '#/' }, { label: 'Tes pièces', href: '#/pieces' }, { label: 'L’oreille musicale' }]) +
    `<div class="page-head"><h1>L’oreille musicale</h1><p class="lead">Le même passage, joué de deux façons. Laquelle chante, respire, garde le temps ? Choisis, puis imite la bonne au piano et réécoute-toi juste après le modèle.</p></div>`;
  const host = h('div', { class: 'or-page' });
  page.append(host);
  main.append(page);
  return m.mountOreille(host);
}

/* ================================================================== */
/* Lecture à vue : les extraits, le coup d'œil, les exercices de « Lire par formes » (V11.1) */
/* ================================================================== */
const GLANCE = [
  { id: 'intervals', label: 'Intervalles' },
  { id: 'chords', label: 'Accords' },
  { id: 'deuxmains', label: 'À deux mains' },
];
const CHAIN_LEVELS = [
  { id: 3, label: 'Dans une position' },
  { id: 4, label: 'En mouvement' },
];
// V13 : au téléphone, le coup d'œil d'abord ; les extraits à une main seulement (au clavier de l'écran)
const LECT_TABS_PHONE = [
  { id: 'coup', label: 'Coup d’œil', sub: '1 minute' },
  { id: 'chaines', label: 'Chaînes', sub: '2 minutes' },
  { id: 'sauts', label: 'Sauts', sub: '2 minutes' },
  { id: 'avance', label: 'Lire en avance', sub: '1 minute' },
  { id: 'extrait', label: 'Un extrait', sub: 'à une main' },
];
const LECT_TABS = [
  { id: 'extrait', label: 'Un extrait', sub: 'lire en rythme' },
  { id: 'coup', label: 'Coup d’œil', sub: '1 minute' },
  { id: 'chaines', label: 'Chaînes', sub: '2 minutes' },
  { id: 'sauts', label: 'Sauts', sub: '2 minutes' },
  { id: 'avance', label: 'Lire en avance', sub: '1 minute' },
];
/** Ce qui compte, exercice par exercice : trois lignes, d'après les techniques de « Lire par formes » (V10). */
const LECT_KEY = {
  extrait: ['<b>Ne t’arrête jamais</b> : la pulsation d’abord, quitte à lâcher des notes.', '<b>Lis en formes</b> (gamme, arpège, accord), pas note à note.', '<b>Les yeux sur la partition</b> ; regarde devant pendant les notes longues et les silences.'],
  coup: ['<b>Lis la forme, pas les noms</b> : tierce, quinte et septième ont leurs deux notes sur des lignes, ou toutes deux dans des interlignes.', '<b>Un accord</b> : trois notes empilées, c’est l’état fondamental ; un trou dans la pile, c’est un renversement, et la fondamentale est juste au-dessus du trou.', '<b>La main prend la forme d’un coup</b>, sans chercher note à note.'],
  chaines: ['<b>Seul le premier nom compte</b> : ensuite, lis le chemin (monte ou descend, et de combien).', '<b>Vérifie le nom aux ancrages seulement</b> : début de mesure, arrivée d’un saut.', '<b>Dans une position</b>, chaque note est déjà sous un doigt : une seconde, le doigt voisin ; une tierce, on en saute un.'],
  sauts: ['<b>Mesure l’écart</b> : l’octave, c’est la main ouverte ; la dixième, une octave et une tierce.', '<b>Pars tôt</b> : la main se déplace pendant la note d’avant et vise la note d’arrivée.', '<b>Vise au toucher</b> (les groupes de touches noires) et ne regarde pas pour vérifier : l’oreille sait.'],
  avance: ['<b>Photographie en formes</b> : « gamme jusqu’à sol, arpège de do ». Deux mots retiennent huit notes.', '<b>Ton empan</b>, c’est la longueur que tu retiens une fois sur deux : il grandit quand tu lis en formes.', '<b>En jouant</b>, lis la suite pendant les notes longues et les silences ; en fin de ligne, les yeux partent avant les mains.'],
};
const LECT_METHOD = `<p><b>Avant (30 secondes).</b> La tonalité : l’armure, la première et la dernière basse. La mesure et la plus petite valeur. Repère les formes (gammes, arpèges, accords, sauts) et ce qui se répète. Choisis un tempo où tu ne t’arrêteras pas.</p>
<p><b>Pendant.</b> Ne t’arrête jamais, ne reviens pas en arrière : une fausse note est passée, la suivante compte. Lis en formes et en avance. Les yeux restent sur la partition ; un coup d’œil au clavier seulement avant un déplacement.</p>
<p><b>Après.</b> Rejoue une fois en visant l’endroit qui t’a arrêté, puis passe à un autre extrait : lire beaucoup de musique facile fait plus progresser que relire la même.</p>
<p><b>Les exercices</b> travaillent chacun une partie de ce geste : le coup d’œil (reconnaître une forme), les chaînes (suivre un chemin), les sauts (déplacer la main sans regarder), lire en avance (retenir une mesure d’un regard).</p>`;
function keyBox(id) {
  const k = LECT_KEY[id];
  return k ? h('div', { class: 'card lect-key' }, h('div', { class: 'eyebrow' }, 'Ce qui compte'), h('ul', {}, ...k.map(x => h('li', { html: x })))) : null;
}
/** Un choix en boutons (comme le coup d'œil), retenu dans le store. */
function segPick(key, list, def, onPick) {
  const seg = h('div', { class: 'seg gl-what', role: 'group' });
  const cur = list.some(o => String(o.id) === String(store.get(key))) ? store.get(key) : def;
  const paint = v => seg.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.v === String(v)));
  for (const o of list) {
    const b = h('button', { type: 'button', 'data-v': String(o.id) }, o.label);
    b.addEventListener('click', () => { store.set(key, o.id); paint(o.id); onPick(o.id); });
    seg.append(b);
  }
  paint(cur);
  return { el: h('div', { class: 'gl-pick' }, seg), cur };
}
function pageLecture() {
  const page = h('div', { class: 'page' });
  const phone = isPhone();
  page.innerHTML = crumbs([{ label: 'Accueil', href: '#/' }, { label: 'Lecture à vue' }]) +
    hubHead('lecture', phone ? 'Au clavier de l’écran, comme au piano : tu lis, puis tu trouves les touches. Le coup d’œil, les chaînes, les sauts, lire en avance, et de vrais extraits à une main. Tourne le téléphone pour de plus grandes touches.'
      : 'De vrais extraits à lire en rythme, et quatre exercices courts : le coup d’œil, les chaînes, les sauts, lire en avance.');
  page.append(h('details', { class: 'card more lect-method' }, h('summary', {}, 'Conseils et méthode'), h('div', { class: 'more-body', html: LECT_METHOD })));
  const host = h('div', { class: 'w lect-host' });
  let un = null, gen = 0;
  const swap = fn => { try { un?.(); } catch (e) { /* */ } un = fn; };
  const mount = async which => {
    const my = ++gen;
    swap(null);
    host.replaceChildren(h('p', { class: 'w-loading' }, 'Chargement…'));
    try {
      const need = which === 'extrait' ? import('./tool-sight.js') : which === 'coup' ? import('./tool-glance.js') : which === 'avance' ? import('./tool-photo.js') : import('./tool-chain.js');
      const [m] = await Promise.all([need, ensureAbcjs()]);
      if (my !== gen) return;
      host.replaceChildren();
      const key = keyBox(which);
      if (key) host.append(key);
      const inner = h('div');
      if (which === 'extrait') {
        host.append(inner);
        swap(m.mountSight(inner, phone ? { title: 'Un extrait, à une main', featurePick: true, levels: ['1rh', '1lh'] } : { title: 'Un extrait nouveau', featurePick: true }));
      } else if (which === 'coup' || which === 'chaines') {
        let un2 = null;
        const put = v => {
          try { un2?.(); } catch (e) { /* */ }
          inner.replaceChildren();
          un2 = which === 'coup' ? m.mountGlance(inner, { what: v, noPath: true }) : m.mountTempoDrill(inner, { level: +v, noPath: true });
          frenchSpacing(inner);
        };
        const pick = which === 'coup' ? segPick('ui.glanceWhat', GLANCE, 'chords', put) : segPick('ui.chainLevel', CHAIN_LEVELS, 3, put);
        host.append(pick.el, inner);
        put(pick.cur);
        swap(() => { try { un2?.(); } catch (e) { /* */ } });
      } else if (which === 'sauts') {
        host.append(inner);
        swap(m.mountTempoDrill(inner, { level: 5, noPath: true }));
      } else {
        host.append(inner);
        swap(m.mountPhoto(inner, { noPath: true, title: 'Lire en avance' }));
      }
      frenchSpacing(host);
    } catch (e) { if (my === gen) showError(e); }
  };
  const t = tabs('ui.lectTab', phone ? LECT_TABS_PHONE : LECT_TABS, mount);
  page.append(t.bar, host);
  main.append(page);
  mount(t.current());
  return () => { gen++; swap(null); };
}

/* ================================================================== */
/* Improvisation : les leçons, l'accompagnateur libre                  */
/* ================================================================== */
/** V11.1 : les mots des leçons, expliqués une fois (la version courte des leçons ne les définit plus). */
const IMPRO_WORDS = [
  { t: 'Squelette', d: 'la ligne des notes importantes, une par mesure ou par accord, que tu habilles ensuite.', re: /squelette/i },
  { t: 'Notes en or', d: 'les notes du squelette : écrites sous chaque accord de la grille, allumées en or sur le clavier (la suivante en or pâle).', re: /\ben or\b/i },
  { t: 'Soprano', d: 'la voix la plus aiguë, celle qu’on entend comme la mélodie.', re: /soprano/i },
  { t: 'Note de passage', d: 'relie deux notes de l’accord par la gamme (mi – ré – do).', re: /de passage|un passage/i },
  { t: 'Broderie', d: 'on quitte une note pour sa voisine et on y revient (do – si – do) ; chromatique quand la voisine est à un demi-ton.', re: /broderie/i },
  { t: 'Appoggiature, soupir', d: 'une note étrangère à l’accord, sur le temps, qui retombe d’un degré sur une note de l’accord. Le « soupir » de la romance en est une.', re: /appoggiature|soupir/i },
  { t: 'Retard', d: 'une note de l’accord précédent, tenue pendant le changement d’accord, qui descend ensuite d’un degré.', re: /\bretards?\b/i },
  { t: 'Fioriture', d: 'une guirlande de notes rapides autour d’une note longue, comme chez Chopin.', re: /fioriture/i },
  { t: 'Ostinato', d: 'un petit motif répété sans changer, souvent à la main gauche.', re: /ostinato/i },
  { t: 'Formules de main gauche', d: 'la basse seule ; les accords plaqués ; basse puis accord (deux blanches) ; basse et accord (basse, accord, basse, accord) ; valse (basse, accord, accord) ; arpège (l’accord égrené) ; Alberti (bas, haut, milieu, haut).', re: /basse et accord|basse puis accord|plaqués|valse|arpège|alberti|vague/i },
  { t: 'Motif', d: 'une petite idée rythmique (trois ou quatre notes) qu’on répète, déplace ou varie : c’est elle qu’on reconnaît.', re: /\bmotif/i },
  { t: 'Sensible', d: 'la note juste sous la tonique, qui tire vers elle : si en do majeur, sol♯ en la mineur.', re: /sensible/i },
  { t: 'Marche (Monte, Fonte)', d: 'un modèle répété plus haut ou plus bas : d’un degré (Monte, Fonte), ou d’une tierce, comme la grille du Canon (do – sol, puis la – mi, puis fa – do).', re: /\bMonte\b|\bFonte\b|\b[Ll]a marche\b|marche en|reprises/ },
  { t: 'Schémas (Romanesca, Prinner, Do-Ré-Mi)', d: 'des enchaînements de basse et de soprano que les compositeurs du XVIIIe siècle savaient par cœur : la Romanesca ouvre, le Prinner répond.', re: /Romanesca|Prinner|Do-Ré-Mi|Meyer|Quiescenza/ },
  { t: 'Règle de l’octave', d: 'un accord type pour chaque degré de la gamme à la basse : avec elle, on harmonise n’importe quelle basse.', re: /règle de l’octave/i },
  { t: 'Période', d: 'une phrase qui pose une question (elle finit en suspens), puis une phrase qui répond (elle conclut sur la tonique).', re: /période/i },
];
const wordsList = list => `<dl class="impro-words">${list.map(w => `<dt>${esc(w.t)}</dt><dd>${esc(w.d)}</dd>`).join('')}</dl>`;
const improStatus = l => {
  if (store.isDone(l.id)) return { done: true, text: 'faite' };
  const sum = (store.get('improv.lessons') || {})[l.id];
  return sum && sum.total === l.steps.length && sum.mastered ? { done: false, text: `${sum.mastered}/${sum.total}` } : { done: false, text: '' };
};
/** V12 : « Nouveau : … » ou « Le point de départ : … », le début en gras. */
const changeLine = t => { const k = t.indexOf(' : '); return k > 0 ? h('p', { class: 'stage-change' }, h('b', {}, t.slice(0, k + 2)), ' ' + t.slice(k + 3)) : h('p', { class: 'stage-change' }, t); };
const RULES = ['Pendant une étape, ta main gauche ne change pas : même tonalité, mêmes accords, même formule.',
  'Elle commence seule, pendant que l’appli joue la mélodie (et, aux étapes 1 et 2, ce qui manque à ta main gauche) ; puis la droite s’ajoute, une difficulté à la fois.',
  'D’une étape à l’autre, une seule chose change : la formule, la grille, ou la tonalité.'];

/* V12 « Une main gauche à la fois » : le parcours en dix étapes (parcours.js), puis « Plus tard » (les leçons du niveau 2),
   puis l'accompagnateur libre. */
async function pageImpro() {
  const tok = navToken;
  const [Pc, { LATER }] = await Promise.all([import('./parcours.js'), import('./content-index.js')]);
  if (!stillHere(tok)) return null;
  const { STAGES, GROUPS } = Pc;
  const page = h('div', { class: 'page' });
  page.innerHTML = crumbs([{ label: 'Accueil', href: '#/' }, { label: 'Improvisation' }]) +
    hubHead('impro', 'Une main gauche à la fois : dix étapes, du Canon de Pachelbel à la romance, vérifiées au piano.');
  const cur = Pc.currentStage();
  if (cur) {
    const p = Pc.stageProgress(cur), txt = Pc.progressText(cur);
    page.append(h('div', { class: 'card impro-top' },
      h('div', { class: 'card-top' }, h('span', { class: 'eyebrow' }, 'Où tu en es'), h('span', { class: 'small' }, `Étape ${cur.n} sur ${STAGES.length}`)),
      h('h3', {}, cur.title),
      h('p', { class: 'small' }, cur.sub + (txt ? ` · ${txt}` : '')),
      h('a', { class: 'btn primary sm', href: `#/impro/${cur.id}` }, p.tried ? 'Continuer' : 'Commencer')));
  } else {
    page.append(h('div', { class: 'card impro-top' }, h('span', { class: 'eyebrow' }, 'Où tu en es'), h('h3', {}, 'Les dix étapes sont faites'),
      h('p', { class: 'small mb-0' }, 'Rejoue-les dans l’accompagnateur libre, ou passe aux leçons de « Plus tard ».')));
  }
  page.append(h('div', { class: 'card essentials mt-2', html: `<div class="ess-col"><div class="ess-title">${ICONS.star}La règle du parcours</div><ul>${RULES.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` }));
  for (const g of GROUPS) {
    page.append(h('div', { class: 'section-title mt-3' }, h('h2', {}, g.title)));
    const ul = h('ul', { class: 'lesson-list' });
    STAGES.filter(s => s.group === g.id).forEach(s => {
      const p = Pc.stageProgress(s);
      ul.append(h('li', { class: p.done ? 'done' : '' }, h('a', { href: `#/impro/${s.id}` },
        h('span', { class: 'num' }, p.done ? '✓' : String(s.n)),
        h('span', { class: 't' }, h('b', {}, s.title), ' ', h('span', {}, `${s.sub} · ${s.idea}`)),
        h('span', { class: 'dur' }, p.done ? '' : p.once ? `${p.once}/${p.total}` : ''))));
    });
    page.append(ul);
  }
  page.append(h('details', { class: 'card more impro-lex mt-3' }, h('summary', {}, 'Les mots de l’improvisation'), h('div', { class: 'more-body', html: wordsList(IMPRO_WORDS) })));
  // V12 : les leçons du niveau 2, hors du parcours (choix de Louis : « les garder à part »)
  page.append(h('div', { class: 'section-title mt-3' }, h('h2', {}, 'Plus tard : le langage classique')),
    h('p', { class: 'small muted' }, 'Hors du parcours, pour quand les dix étapes seront acquises : dans ces leçons, l’harmonie et la tonalité changent d’une leçon à l’autre.'));
  const ul = h('ul', { class: 'lesson-list later' });
  LATER.forEach((l, i) => {
    const st = improStatus(l);
    ul.append(h('li', { class: st.done ? 'done' : '' }, h('a', { href: `#/impro/${l.id}` },
      h('span', { class: 'num' }, st.done ? '✓' : String(i + 1)),
      h('span', { class: 't' }, h('b', {}, l.title), ' ', h('span', {}, l.summary || '')),
      h('span', { class: 'dur' }, st.done ? '' : st.text))));
  });
  page.append(ul);
  const free = h('details', { class: 'card more impro-free mt-3' }, h('summary', {}, 'Jouer librement sur l’accompagnateur'));
  const freeHost = h('div', { class: 'w' });
  free.append(freeHost);
  page.append(free);
  main.append(page);
  frenchSpacing(page);
  let un = null;
  free.addEventListener('toggle', () => {
    if (!free.open || un) return;
    un = mountLazy(freeHost, () => Promise.all([import('./tool-improv.js'), ensureAbcjs()]).then(([m]) => el => m.mountImprov(el, {})));
  });
  return () => { try { un?.(); } catch (e) { /* */ } };
}

/** V12 : une étape du parcours (ta main gauche, ce qui change, le modèle, les exercices), ou une leçon de « Plus tard ». */
async function pageImproLesson(id) {
  const tok = navToken;
  const [Pc, { LATER }] = await Promise.all([import('./parcours.js'), import('./content-index.js')]);
  if (!stillHere(tok)) return null;
  const stage = Pc.stageById(id);
  if (stage) return pageImproStage(stage, Pc, tok);
  const l = LATER.find(x => x.id === id);
  // les leçons du niveau 1 sont remplacées par le parcours
  if (!l) { location.replace('#/impro'); return null; }
  const idx = LATER.indexOf(l);
  const prev = LATER[idx - 1], next = LATER[idx + 1];
  const page = h('div', { class: 'page' });
  page.innerHTML = crumbs([{ label: 'Accueil', href: '#/' }, { label: 'Improvisation', href: '#/impro' }, { label: `Plus tard · leçon ${idx + 1}` }]) +
    `<div class="page-head"><h1>${esc(l.title)}</h1>${l.summary ? `<p class="lead">${esc(l.summary)}</p>` : ''}</div>`;
  if (l.essentials.length) page.append(h('div', { class: 'card essentials', html: `<div class="ess-col"><div class="ess-title">${ICONS.star}L’essentiel</div><ul>${l.essentials.map(x => `<li>${x}</li>`).join('')}</ul></div>` }));
  const txt = [l.title, l.summary, ...l.essentials, ...l.steps.flatMap(st => [st.title, st.what, st.before, st.tip])].join(' ').replace(/<[^>]+>/g, ' ');
  const used = IMPRO_WORDS.filter(w => w.re.test(txt));
  if (used.length) page.append(h('details', { class: 'more impro-lex mt-1' }, h('summary', {}, `Les mots de cette leçon (${used.length})`), h('div', { class: 'more-body', html: wordsList(used) })));
  const body = h('div', { class: 'prose mt-2' });
  page.append(body);
  const { W, cfgs } = makeW();
  body.innerHTML = (l.model ? `<h2>Le modèle</h2>${W.score(l.model)}` : '') + `<h2>Les exercices</h2>${W.paliers({ lesson: l.id, steps: l.steps })}`;
  const foot = h('div', { class: 'lesson-foot' });
  const known = h('button', { class: 'btn ghost sm', type: 'button' });
  const paint = () => { known.textContent = store.isDone(l.id) ? '✓ Leçon faite (décocher)' : 'Je la connais déjà'; };
  known.addEventListener('click', () => { store.setDone(l.id, !store.isDone(l.id)); paint(); });
  paint();
  foot.append(known, h('a', { class: 'small', href: '#/impro' }, 'Toute l’improvisation'));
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

async function pageImproStage(st, Pc, tok) {
  const T = await import('./tool-improv.js');
  if (!stillHere(tok)) return null;
  const { STAGES } = Pc;
  const idx = STAGES.indexOf(st);
  const prev = STAGES[idx - 1], next = STAGES[idx + 1];
  const page = h('div', { class: 'page' });
  page.innerHTML = crumbs([{ label: 'Accueil', href: '#/' }, { label: 'Improvisation', href: '#/impro' }, { label: `Étape ${st.n} sur ${STAGES.length}` }]) +
    `<div class="page-head"><h1>${esc(st.title)}</h1><p class="lead">${esc(st.sub)}</p></div>`;
  page.append(h('div', { class: 'card stage-lh' },
    h('div', { class: 'eyebrow' }, 'Ta main gauche, pendant toute l’étape'),
    h('p', { class: 'stage-lh-what' }, st.lh),
    changeLine(st.change)));
  const steps = Pc.stageSteps(st);
  const txt = [st.title, st.idea, st.lh, st.model.caption, ...steps.flatMap(s => [s.title, s.what])].join(' ');
  const used = IMPRO_WORDS.filter(w => w.re.test(txt));
  if (used.length) page.append(h('details', { class: 'more impro-lex mt-1' }, h('summary', {}, `Les mots de cette étape (${used.length})`), h('div', { class: 'more-body', html: wordsList(used) })));
  const body = h('div', { class: 'prose mt-2' });
  page.append(body);
  const { W, cfgs } = makeW();
  const abc = Pc.stageAbc(st, { IMPROV_PRESETS: T.IMPROV_PRESETS, buildTimeline: T.buildTimeline, lhPlan: T.lhPlan, basseHalf: T.basseHalf });
  body.innerHTML = `<h2>Le modèle</h2>${W.score({ abc, title: `Le modèle : ${st.idea}`, sub: 'MG : ta main gauche seule', bpm: st.bpm, practice: false, caption: st.model.caption })}`
    + `<h2>Les exercices</h2>${W.paliers({ lesson: st.id, steps })}`;
  const foot = h('div', { class: 'lesson-foot' });
  const known = h('button', { class: 'btn ghost sm', type: 'button' });
  const paint = () => { known.textContent = store.isDone(st.id) ? '✓ Étape faite (décocher)' : 'Je la connais déjà'; };
  known.addEventListener('click', () => { store.setDone(st.id, !store.isDone(st.id)); paint(); });
  paint();
  foot.append(known, h('a', { class: 'small', href: '#/impro' }, 'Toutes les étapes'));
  page.append(foot);
  const nav = h('div', { class: 'lesson-nav' });
  if (prev) nav.append(h('a', { href: `#/impro/${prev.id}` }, h('small', {}, '← Étape précédente'), prev.title));
  if (next) nav.append(h('a', { class: 'next', href: `#/impro/${next.id}` }, h('small', {}, 'Étape suivante →'), next.title));
  page.append(nav);
  main.append(page);
  const unmount = mountWidgets(body, cfgs);
  frenchSpacing(page);
  return unmount;
}

/* ================================================================== */
/* Théorie : douze fiches                                              */
/* ================================================================== */
const THEO_DRILLS = [{ id: 'reflexes', label: 'Réflexes' }, { id: 'accords', label: 'Accords de la tonalité' }];
const KEY_TONIC = { C: 'do', G: 'sol', F: 'fa', D: 'ré', Bb: 'si♭' };
function pageTheorie(id = null) {
  const page = h('div', { class: 'page' });
  const phone = isPhone();
  page.innerHTML = crumbs([{ label: 'Accueil', href: '#/' }, { label: 'Théorie' }]) +
    hubHead('theorie', phone ? 'Pour qu’elle reste : une minute de réflexes (armures, degrés, cadences), les accords de la tonalité à lire et à trouver au clavier, et les douze fiches.' : 'L’essentiel en douze fiches. Lis une fiche, puis vérifie en deux minutes.');
  const offs = [];
  if (phone && !id) {
    // V13 : se tester plutôt que relire (Karpicke, Butler et Roediger 2009) : les réflexes de « Tes 15 minutes », au téléphone
    const drill = h('div', { class: 'w theo-drills' });
    const inner = h('div');
    let un2 = null, which = THEO_DRILLS.some(d => d.id === store.get('ui.theoDrill')) ? store.get('ui.theoDrill') : 'reflexes';
    const put = async () => {
      try { un2?.(); } catch (e) { /* */ }
      un2 = null;
      inner.replaceChildren(h('p', { class: 'w-loading' }, 'Chargement…'));
      const [m, L] = await Promise.all([import('./tool-reflexes.js'), import('./lect-ui.js'), ensureAbcjs()]);
      if (!page.isConnected) return;
      inner.replaceChildren();
      const k = L.seriesKey(keySet.get());
      un2 = m.mountReflexes(inner, { mode: which, key: { tonic: KEY_TONIC[k] || 'do', mode: 'maj' }, cycleN: 1, maxAcc: 4 });
      frenchSpacing(inner);
    };
    const pick = segPick('ui.theoDrill', THEO_DRILLS, which, v => { which = v; put(); });
    let keySet = null;
    import('./lect-ui.js').then(L => {
      keySet = L.keySetting(() => put());
      drill.append(pick.el, h('div', { class: 'lr-settings' }, keySet.el), inner);
      put();
    });
    page.append(drill, h('h2', { class: 'section-title mt-3' }, 'Les fiches'));
    offs.push(() => { try { un2?.(); } catch (e) { /* */ } });
  }
  const host = h('div', { class: 'w' });
  page.append(host);
  main.append(page);
  offs.push(mountLazy(host, () => import('./tool-fiches.js').then(m => el => m.mountFiches(el, { open: id }))));
  return () => offs.forEach(f => { try { f?.(); } catch (e) { /* */ } });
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
  // V13 : la progression commune (en premier : c'est ce qu'on vient régler une fois par appareil)
  page.append(syncCard(offs));
  // V13 : la version de l'appli sur cet appareil
  const modeSeg = h('div', { class: 'seg', role: 'group', 'aria-label': 'Version de l’appli' });
  const autoTxt = CAN_MIDI ? 'Automatique (ici : la version piano)' : 'Automatique (ici : la version téléphone)';
  for (const [v, l] of [['auto', autoTxt], ['tel', 'Téléphone'], ['piano', 'Piano']]) {
    const b = h('button', { type: 'button', class: deviceMode() === v ? 'on' : '' }, l);
    b.addEventListener('click', () => { if (deviceMode() === v) return; setDeviceMode(v); location.hash = '#/'; location.reload(); });
    modeSeg.append(b);
  }
  page.append(card('Cet appareil', modeSeg,
    h('p', { class: 'small mt-1 mb-0' }, 'Version téléphone : seulement ce qui se travaille sans piano (la lecture au clavier de l’écran, le rythme, la théorie). Version piano : toute l’appli, avec le piano relié en MIDI. Sur iPhone, aucun navigateur ne relie un piano en MIDI : la version téléphone s’y met d’elle-même.')));
  if (!isPhone()) page.append(card('Piano (MIDI)', conn,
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
  reset.addEventListener('click', async () => {
    const on = Sync.state().on;
    if (!confirm('Effacer toute la progression, les réglages, les prises et les partitions importées ?' + (on ? ' Cet appareil sera aussi délié de la progression commune ; la copie sur GitHub et ton autre appareil ne changent pas.' : ''))) return;
    if (on) Sync.disconnect();
    await resetAll(); router();
  });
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
  page.append(card('Sauvegarde', h('p', { class: 'small' }, `Ta progression est enregistrée sur ${isPhone() ? 'ce téléphone' : 'cette tablette'}, dans le navigateur. Exporte-la de temps en temps${Sync.state().on ? ' (la progression commune en garde aussi une copie sur GitHub)' : ' : vider les données du navigateur l’effacerait'}.`), h('div', { class: 'btn-row' }, exp, impBtn, imp, reset), backupInfo, snapBox));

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
    isPhone() ? null : h('p', { class: 'small muted mt-1 mb-0' }, 'La version complète précédente (10.2 : pièces, technique, oreille, séance…) est gardée dans l’historique du site ; elle peut revenir sur demande.')));

  page.append(card('Sources et licences', h('div', {
    class: 'small', html: `<p>Piano : <b>Salamander Grand Piano V3</b> d’Alexander Holm (CC BY 3.0), trois couches de nuance, accord retouché par Markus Fiedler, d’après la version SFZ de sfzinstruments. Partitions : <b>abcjs</b> (MIT). Polices : <b>Inter</b>, <b>Literata</b> et <b>Noto Music</b> pour les signes ♩ ♭ ♯ ♮ (SIL OFL).</p>
    <p>Extraits de Chopin transcrits d’après les éditions LilyPond de <b>Knute Snortum</b> (op. 15 et op. 55, CC BY-SA 4.0) et vérifiés sur l’édition Breitkopf &amp; Härtel ; partagés sous la même licence.</p>
    <p>Liens « Informance » : <a href="${INFORMANCE}" target="_blank" rel="noopener">Practising the Piano Online Academy</a> (abonnement).</p>`,
  }), sightSources()));
  main.append(page);
  return () => offs.forEach(f => { try { f(); } catch (e) { /* */ } });
}

/**
 * V13 : la progression commune. Pas relié : comment faire (une clé GitHub à coller, une fois par appareil). Relié :
 * l'état, « Synchroniser maintenant », « Délier cet appareil ».
 */
function syncCard(offs) {
  const box = h('div', { class: 'card sync-set', id: 'partage', style: { marginBottom: '14px' } });
  const render = () => {
    const st = Sync.state();
    box.replaceChildren(h('h3', {}, 'Progression commune'));
    if (!st.on) {
      const inp = h('input', { type: 'password', autocomplete: 'off', spellcheck: 'false', placeholder: 'ghp_…', 'aria-label': 'Clé d’accès GitHub' });
      const go = h('button', { class: 'btn primary', type: 'button' }, 'Relier cet appareil');
      const msg = h('p', { class: 'small mb-0' });
      go.addEventListener('click', async () => {
        go.disabled = true; msg.textContent = 'Vérification de la clé…';
        try {
          const r = await Sync.connect(inp.value);
          toast(r === 'changed' ? 'Relié : ta progression de l’autre appareil est arrivée' : 'Relié : ta progression est partagée', 'ok');
          render();
        } catch (e) { msg.textContent = e.message || String(e); go.disabled = false; }
      });
      box.append(
        IS_IOS && !isStandalone() ? h('p', { class: 'small callout tip' }, 'Sur iPhone, installe d’abord l’appli sur l’écran d’accueil (Partager → « Sur l’écran d’accueil »), puis relie-la depuis l’appli installée : Safari et l’appli installée ne partagent pas leurs données.') : null,
        h('p', { class: 'small' }, 'La même progression sur ton iPhone et ta tablette. Elle passe par un fichier secret de ton compte GitHub (un gist : il n’apparaît pas sur ton profil). Il faut une clé d’accès, une fois par appareil :'),
        h('ol', { class: 'small sync-steps' },
          h('li', {}, h('a', { href: Sync.TOKEN_URL, target: '_blank', rel: 'noopener' }, 'Ouvre GitHub'), ' (connecté à ton compte) : la clé est déjà préparée, avec le seul droit « gist ». Choisis une expiration (« No expiration », ou un an), puis « Generate token ».'),
          h('li', {}, 'Copie la clé (elle commence par « ghp_ ») et colle-la ici :')),
        h('div', { class: 'sync-row' }, inp, go), msg,
        h('p', { class: 'small muted mt-1 mb-0' }, 'Sur l’autre appareil, refais la même chose (une autre clé, ou la même) : les deux retrouvent le même fichier. La clé reste sur l’appareil ; les réglages propres à chacun (piano, son, affichage) ne sont pas partagés.'));
      return;
    }
    const now = h('button', { class: 'btn sm', type: 'button' }, 'Synchroniser maintenant');
    now.addEventListener('click', async () => { now.disabled = true; const r = await Sync.syncNow(); now.disabled = false; if (r === 'changed') toast('Progression mise à jour depuis ton autre appareil', 'ok'); render(); });
    const off = h('button', { class: 'btn sm ghost', type: 'button' }, 'Délier cet appareil');
    off.addEventListener('click', () => { if (confirm('Délier cet appareil ? Ta progression reste ici et sur GitHub ; elle ne sera plus partagée avec ton autre appareil.')) { Sync.disconnect(); render(); } });
    box.append(h('p', { class: 'small' }, `Reliée au compte GitHub ${st.login ? '« ' + st.login + ' »' : ''}.`),
      h('p', { class: 'small' + (st.error ? ' sync-err' : '') }, syncLine()),
      h('div', { class: 'btn-row' }, now, off),
      h('p', { class: 'small muted mt-1 mb-0' }, 'Elle se synchronise seule : à l’ouverture, quand tu reviens sur l’appli, une vingtaine de secondes après un exercice, et quand tu la quittes.'));
  };
  render();
  offs.push(Sync.onSync(() => { if (box.isConnected && !box.querySelector('input:focus')) render(); }));
  return box;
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
  app.classList.toggle('phone', isPhone());
  renderMidi(midi.status, midi.deviceName);
  if (!isPhone()) midi.autoInit();
  // V13 : la progression commune ; au retour d'une synchro qui a changé quelque chose, l'accueil et les réglages se redessinent
  Sync.startSync();
  Sync.onSync((st, ev) => {
    if (ev !== 'changed') return;
    const hsh = location.hash || '#/';
    if (/^#?\/?$|^#\/(reglages|theorie)$/.test(hsh)) router();
    else toast('Progression mise à jour depuis ton autre appareil', 'ok');
  });
  const last = store.get('lastRoute');
  if (!location.hash && last && last !== '#/') location.hash = last;
  else router();
}
boot();
initUpdates();
requestPersistence();

export { frenchSpacing };
