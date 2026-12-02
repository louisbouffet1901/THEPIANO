// V11.4 — Index des fiches d'interprétation (titres), pour les liens depuis les pièces sans charger les fiches. Généré
// par outils/interp_v11.mjs avec content-interpretation.js. Ne pas modifier à la main.
export const INTERP_INDEX = [
 {
  "id": "n1-i1",
  "level": "n1",
  "title": "La phrase : départ, sommet, arrivée",
  "short": "La phrase",
  "summary": "Une phrase musicale se construit comme une phrase parlée : elle part, va quelque part, et conclut."
 },
 {
  "id": "n1-i2",
  "level": "n1",
  "title": "Chanter au piano : le bel canto chopinien",
  "short": "Chanter au piano",
  "summary": "Le piano ne tient pas les notes : il faut écouter chaque son jusqu’au bout et en tenir compte."
 },
 {
  "id": "n1-i3",
  "level": "n1",
  "title": "Le rubato : la main gauche garde le temps",
  "short": "Le rubato",
  "summary": "Le rubato « vole » du temps pour le rendre : une main droite libre sur une main gauche qui ne bronche pas."
 },
 {
  "id": "n1-i5",
  "level": "n1",
  "title": "Écouter les grands interprètes",
  "short": "Écouter les grands interprètes",
  "summary": "L’écoute comparée, un outil de travail : mesurer, comparer, choisir."
 },
 {
  "id": "n2-i1",
  "level": "n2",
  "title": "Le contraste : deux mondes dans une pièce",
  "short": "Le contraste",
  "summary": "Quand tout change d’une section à l’autre : construire deux caractères opposés, et les relier."
 },
 {
  "id": "n2-i2",
  "level": "n2",
  "title": "L’harmonie guide l’expression",
  "short": "L’harmonie guide l’expression",
  "summary": "Les bonnes nuances ne se décident pas au hasard : la plupart se lisent dans l’harmonie."
 },
 {
  "id": "n2-i3",
  "level": "n2",
  "title": "Les ornements chopiniens",
  "short": "Les ornements",
  "summary": "Des vocalises écrites : les jouer comme une voix qui chante, sur le temps et sans raideur."
 },
 {
  "id": "n2-i5",
  "level": "n2",
  "title": "Debussy : le son avant la note",
  "short": "Debussy : le son",
  "summary": "Après Chopin, une autre façon de faire sonner le piano : couleur, résonance, nuances extrêmes."
 }
];
export const interpById = id => INTERP_INDEX.find(f => f.id === id) || null;
