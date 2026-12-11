// V13 : l'appli en deux versions, selon l'appareil. Sur iPhone, aucun navigateur ne relie un piano en MIDI (Safari et
// WebKit n'ont pas l'API Web MIDI) : l'appli s'y met d'elle-même en version téléphone (lecture au clavier de l'écran,
// rythme, théorie). Sur la tablette Android (Chrome), la version piano, complète. Le choix se force dans Réglages ; il
// est propre à l'appareil (gardé hors de la progression, qui, elle, se partage : sync.js).

const KEY = 'parcours-piano-v1:appareil';

/** Le navigateur sait-il relier un piano en MIDI ? */
export const CAN_MIDI = typeof navigator !== 'undefined' && typeof navigator.requestMIDIAccess === 'function';
/** iPhone, iPad (y compris l'iPad qui se dit Mac) : pour l'aide à l'installation. */
export const IS_IOS = typeof navigator !== 'undefined'
  && (/iPad|iPhone|iPod/.test(navigator.userAgent || '') || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1));

/** 'auto' | 'tel' | 'piano' */
export function deviceMode() {
  try { const v = localStorage.getItem(KEY); return v === 'tel' || v === 'piano' ? v : 'auto'; } catch (e) { return 'auto'; }
}
export function setDeviceMode(v) {
  try { if (v === 'tel' || v === 'piano') localStorage.setItem(KEY, v); else localStorage.removeItem(KEY); } catch (e) { /* */ }
}
/** La version téléphone (sans piano) ? */
export function isPhone() {
  const m = deviceMode();
  return m === 'tel' || (m === 'auto' && !CAN_MIDI);
}
/** L'appli tourne-t-elle installée (écran d'accueil), et pas dans un onglet du navigateur ? */
export function isStandalone() {
  try { return !!(navigator.standalone || matchMedia('(display-mode: standalone)').matches); } catch (e) { return false; }
}
