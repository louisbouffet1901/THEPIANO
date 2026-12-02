// V11.4 — L'interprétation en fiches courtes (huit), dans « Tes pièces » : la page d'une fiche (fiche-page.js, commun avec
// la technique). La liste est sur la page des pièces. Contenu : content-interpretation.js (généré).
import FICHES from './content-interpretation.js';
import { mountFiche } from './fiche-page.js';

export { FICHES };
export const ficheById = id => FICHES.find(f => f.id === id) || null;
export const GROUPS = [['n1', 'Les bases'], ['n2', 'Pour aller plus loin']];

export function mountInterpFiche(el, id) {
  const f = ficheById(id);
  if (!f) return () => {};
  return mountFiche(el, f, { all: FICHES, base: '#/interpretation/', listHref: '#/pieces#interpreter', listLabel: 'Toutes les fiches d’interprétation', linkKey: 'interp' });
}
