// V11 « L'essentiel » : l'index se réduit aux leçons d'improvisation (content-impro.js, trois exercices au plus).
// Les niveaux, les pièces et les leçons des autres domaines sont retirés ; ils restent dans l'historique du dépôt
// (branche sauvegarde-v10.2). Chargé seulement par les pages d'improvisation et par tool-paliers.js.
import IMPRO from './content-impro.js';

export const IMPRO_LESSONS = IMPRO;
/** Une leçon d'improvisation, ou null. */
export const lessonById = id => IMPRO.find(l => l.id === id) || null;
/** Les leçons d'un niveau ('n1', 'n2'), dans l'ordre. */
export const lessonsOf = level => IMPRO.filter(l => l.level === level);
