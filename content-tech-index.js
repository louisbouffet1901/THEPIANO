// V11.3 — Index des fiches de technique (titres), pour les liens depuis les pièces sans charger les fiches. Généré par
// outils/tech_v11.mjs avec content-technique.js. Ne pas modifier à la main.
export const TECH_INDEX = [
 {
  "id": "n1-t1",
  "level": "n1",
  "title": "Méthode de travail : la boucle et les trois S",
  "short": "Méthode de travail",
  "summary": "Ce qui compte, ce n’est pas le temps passé, c’est ce qui change pendant la séance."
 },
 {
  "id": "n1-t2",
  "level": "n1",
  "title": "Posture et poids du bras",
  "short": "Posture et poids du bras",
  "summary": "Un réglage du banc, une main naturelle, et un son qui vient du poids plutôt que de la force."
 },
 {
  "id": "n1-t3",
  "level": "n1",
  "title": "Le legato chanté",
  "short": "Le legato chanté",
  "summary": "Lier les notes avec les doigts, sans compter sur la pédale : la condition d’une mélodie qui chante."
 },
 {
  "id": "n1-t4",
  "level": "n1",
  "title": "Faire chanter la mélodie : les plans sonores",
  "short": "Les plans sonores",
  "summary": "Le piano comme un petit orchestre : un soliste, une basse et un accompagnement discret."
 },
 {
  "id": "n1-t5",
  "level": "n1",
  "title": "La pédale syncopée",
  "short": "La pédale syncopée",
  "summary": "Changer la pédale juste après l’accord : des harmonies liées, jamais mélangées."
 },
 {
  "id": "n1-t6",
  "level": "n1",
  "title": "Gammes et arpèges du niveau 1",
  "short": "Gammes et arpèges (1)",
  "summary": "Dix gammes, leurs arpèges, des doigtés sûrs et une régularité mesurée."
 },
 {
  "id": "n2-t1",
  "level": "n2",
  "title": "Méthode pour les passages rapides",
  "short": "Passages rapides",
  "summary": "La vitesse ne s’obtient pas en jouant vite plus souvent, mais en organisant le trait en groupes."
 },
 {
  "id": "n2-t2",
  "level": "n2",
  "title": "La rotation de l’avant-bras",
  "short": "La rotation",
  "summary": "Le geste de base de tous les motifs qui alternent deux côtés de la main : trémolos, basses d’Alberti, doubles notes alternées."
 },
 {
  "id": "n2-t3",
  "level": "n2",
  "title": "La polyphonie de la main gauche",
  "short": "La polyphonie de la main gauche",
  "summary": "Une main, trois voix : faire entendre chacune à sa juste place, toutes liées."
 },
 {
  "id": "n2-t4",
  "level": "n2",
  "title": "Le pianissimo et la palette des nuances",
  "short": "Le pianissimo et les nuances",
  "summary": "Une nuance est une vitesse de touche. Le pianissimo se contrôle, il ne s’espère pas."
 },
 {
  "id": "n2-t5",
  "level": "n2",
  "title": "Octaves et accords",
  "short": "Octaves et accords",
  "summary": "Une main en forme d’octave, un poignet souple, des accords préparés avant d’être joués."
 },
 {
  "id": "n2-t6",
  "level": "n2",
  "title": "Gammes et arpèges du niveau 2",
  "short": "Gammes et arpèges (2)",
  "summary": "Les tonalités jusqu’à quatre altérations, la gamme chromatique, les arpèges de septième."
 },
 {
  "id": "n2-t7",
  "level": "n2",
  "title": "Poignet souple : arpèges larges et basses de valse",
  "short": "Poignet souple",
  "summary": "Ouvrir et refermer la main sur plusieurs octaves sans crispation, et faire rebondir la main gauche d’une valse : le poignet comme charnière."
 }
];
export const techById = id => TECH_INDEX.find(f => f.id === id) || null;
