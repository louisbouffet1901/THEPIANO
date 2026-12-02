// V11.3 — La technique en fiches courtes : la liste (deux groupes) et la page d'une fiche (fiche-page.js, commun avec
// l'interprétation). Contenu : content-technique.js (généré).
import FICHES from './content-technique.js';
import { mountFiche, ficheList, passagesFor } from './fiche-page.js';

export { FICHES };
export const ficheById = id => FICHES.find(f => f.id === id) || null;
export const GROUPS = [['n1', 'Les bases'], ['n2', 'Pour aller plus loin']];
export const techPassages = id => passagesFor('tech', id);

export function mountTechList(el) {
  ficheList(el, FICHES, GROUPS, '#/technique/', 'tech-list');
  return () => {};
}

export function mountTechFiche(el, id) {
  const f = ficheById(id);
  if (!f) return () => {};
  return mountFiche(el, f, { all: FICHES, base: '#/technique/', listHref: '#/technique', listLabel: 'Toutes les fiches', linkKey: 'tech' });
}
