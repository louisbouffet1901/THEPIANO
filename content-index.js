// V12 : l'index de l'improvisation. Les étapes du parcours « une main gauche à la fois » (content-parcours.js, état et
// exercices dans parcours.js) et, à part, les leçons « Plus tard » (content-impro.js : les leçons du niveau 2 de la V11).
// Les leçons du niveau 1 sont remplacées par le parcours ; elles restent dans l'historique du dépôt (branche
// sauvegarde-v11.5). Chargé par les pages d'improvisation et par tool-paliers.js.
import IMPRO from './content-impro.js';
import STAGES from './content-parcours.js';

/** Les leçons « Plus tard », dans l'ordre. */
export const LATER = IMPRO;
/** Une étape du parcours ou une leçon « Plus tard » (pour leur titre), ou null. */
export const lessonById = id => STAGES.find(s => s.id === id) || IMPRO.find(l => l.id === id) || null;
