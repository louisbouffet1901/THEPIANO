# Parcours piano

Application web installable (PWA) pour travailler le piano sur tablette, avec un piano numérique relié en MIDI (Kawai ES110 en Bluetooth MIDI ; un piano avec prise USB TO HOST se branche aussi par câble USB-C ↔ USB-B).

## V11 « L’essentiel » (décembre 2026 ; 11.1 : exercices de lecture, lexique de l’improvisation ; 11.2 : tes pièces, comme avec un prof ; 11.3 : la technique en fiches ; 11.4 : l’interprétation en fiches ; 11.5 : l’oreille musicale)

Une appli allégée : six entrées, rien d’imposé à l’accueil, peu de texte avant de jouer.

- **Tes pièces** (`#/pieces`, `#/piece/<pièce>`, `#/piece/<pièce>/<passage>`, V11.2) : six pièces (`content-pieces.js`, `tool-pieces.js`). Pour chacune : « Ce qui compte » en trois points, puis les passages difficiles, repliés : pourquoi c’est difficile, l’extrait à écouter (mains séparées, tempo, boucle), la méthode pas à pas, l’objectif. Sur les extraits, des repères numérotés (pièges et méthode, son, pédale aux endroits clés) et quelques doigtés proposés, insérés dans l’ABC par `annotate.js` ; toucher un numéro ouvre le repère. La partition complète de l’op. 55 n° 1 (`#/piece/op55-1/partition`, `content-op55-full.js`) porte les mêmes repères et doigtés. La valse B. 150, la Romance S. 169 et Prokofiev, sans partition dans l’appli : des conseils à suivre sur la partition papier. Pas de suivi, d’analyse, de filage ni d’import. La pédale dessinée sous les partitions est cachée par défaut (bouton « Pédale »). **Interpréter** (V11.4, `#/interpretation/<fiche>`, liste sur la page des pièces) : 8 fiches courtes (`content-interpretation.js`, généré depuis les leçons d’interprétation de la V10.2 sans les deux analyses de nocturnes ; `tool-interp.js`, page commune `fiche-page.js`) : la phrase, chanter au piano, le rubato, écouter les grands interprètes, le contraste, l’harmonie, les ornements, Debussy. Chaque passage difficile renvoie aux fiches de technique et d’interprétation utiles (`tech`, `interp`), et chaque fiche aux passages. **L’oreille musicale** (V11.5, `#/oreille`, `content-oreille.js`, `tool-oreille.js`) : dix comparaisons ; le même passage joué de deux façons (équilibre, phrasé, reprise du son, rubato, pédale, dosage des voix, harmonie, pianissimo), versions A et B tirées au sort : laquelle est la plus musicale ? Puis « À toi, au piano » : enregistrer, mesurer ce qui compte pour cette comparaison (mélodie au-dessus de la main gauche, écart de nuance, sommet, main gauche régulière, décalage de la main droite, pédale après la basse, pianissimo), et se réécouter juste après le modèle. Les deux versions viennent des écoutes comparées des fiches.
- **Technique** (`#/technique`, `#/technique/<fiche>`, V11.3) : 13 fiches courtes (`content-technique.js`, généré depuis les leçons de technique de la V10.2 ; `content-tech-index.js` ; `tool-technique.js`). Chaque fiche : « Ce qui compte » en trois points, une écoute comparée ou un schéma du geste, un ou deux exercices (consigne courte, partition, vérification au piano par l’analyseur `tool-analyzer.js` : legato, équilibre, voix supérieure, pédale, régularité, nuances), un conseil, « Réussi quand… », et les passages de tes pièces où le geste sert. Depuis un passage difficile, « Technique » mène aux fiches utiles. « Fiche faite » se coche.
- **Lecture à vue** (`#/lecture`) : cinq onglets, chacun avec « Ce qui compte » en trois lignes, et une fiche repliée « Conseils et méthode » (avant, pendant, après). **Un extrait** (`tool-sight.js`) : 1 641 extraits du répertoire en cinq niveaux, préparation de 30 s, jeu en rythme vérifié au piano ; filtre « avec des sauts » ou « avec des accords » (`data-sight-feat.js`, niveaux 1 à 4). **Coup d’œil** (`tool-glance.js`) : intervalles, accords ou à deux mains, affichés un instant puis cachés ; le temps d’affichage s’ajuste à ta réussite (environ 85 %). **Chaînes** (`tool-chain.js`, dans une position ou en mouvement), **Sauts** (main gauche puis main droite) et **Lire en avance** (`tool-photo.js`, une mesure vue deux secondes puis jouée de mémoire) : les exercices du parcours « Lire par formes » de la V10, sans étapes ni critères (`noPath`).
- **Tes 15 minutes** (`#/quinze`, `quinze.js`, `tool-quinze.js`) : trois blocs de 5 minutes sur le matériel d’un cycle de 18 jours. A. rythme à deux mains (`tool-rhythm.js`) ; B. réflexes de théorie, accords dans la tonalité, puis un extrait de même armure (`tool-reflexes.js`) ; C. l’échelle de coordination, improvisation à deux mains (`tool-echelle.js`).
- **Improvisation** (`#/impro`, `#/impro/<leçon>`) : 19 leçons courtes (`content-impro.js`) : l’essentiel en trois points, un modèle à écouter, puis trois exercices au plus, vérifiés au piano et validés quand ils sont réussis deux jours différents (`tool-paliers.js`, `tool-improv.js`, `impro-check.js`). Accompagnateur libre en bas de la page. Les mots des leçons (squelette, notes en or, broderie, appoggiature…) sont expliqués une fois, dans « Les mots de l’improvisation » ; chaque leçon montre ceux qu’elle emploie.
- **Théorie** (`#/theorie`, `#/theorie/<fiche>`) : douze fiches (`content-fiches.js`, `tool-fiches.js`) : armures, gammes mineures, intervalles, accords, renversements, fonctions, cadences, notes étrangères, septièmes, dominantes secondaires, marches, modulation. Chaque fiche : l’essentiel, puis six questions corrigées ; « Un peu de tout » les mêle.
- **Réglages** : piano (MIDI), son, progression (export, import, copie d’avant mise à jour), version.

**Retiré en V11** (dans l’historique du dépôt, branche `sauvegarde-v10.2`) : la carte des pièces, leur suivi, l’analyse des prises, le filage et l’import de partitions (les pièces reviennent en 11.2, sous forme de conseils), la technique (revenue en 11.3, en fiches courtes), l’interprétation (revenue en 11.4, en fiches courtes), l’oreille (remplacée en 11.5 par l’oreille musicale), la séance et le temps de piano, Loin du piano, le parcours « Lire par formes » (sauf le coup d’œil), les cartes et défis de théorie, la composition, le carnet de formules, les chapitres complets de théorie et les exercices retirés des leçons d’improvisation. La progression enregistrée n’est pas effacée : la V10.2 la retrouverait.

`content-impro.js` et `content-fiches.js` sont générés à partir des leçons de la V10.2 (`n1-impro.js`, `n2-impro.js`, `n1-theorie.js`, `n2-theorie.js`) : mêmes identifiants de leçons, d’exercices et de questions, la progression est reprise.

La progression est enregistrée localement dans le navigateur (Réglages → Exporter ma progression). Avant chaque mise à jour, l’appli en garde une copie, qu’on peut rétablir depuis les Réglages.

## Installer sur la tablette

1. Ouvrir l’adresse du site dans Chrome.
2. Menu ⋮ → « Ajouter à l’écran d’accueil » (ou « Installer l’application »).
3. Relier le piano (Kawai ES110 : appairer d’abord le piano en Bluetooth MIDI, par exemple avec l’appli « MIDI BLE Connect »), puis toucher « Connecter le piano » et autoriser l’accès MIDI.

Une fois installée, l’application fonctionne hors connexion.

## Structure

Version « à plat » : tous les fichiers sont à la racine du dépôt, pour pouvoir être déposés en une fois par le site de GitHub.

- `index.html`, `app.css`, `app.js` et les autres modules `.js` : l’application.
- `content-*.js`, `data-*.js` : le contenu (leçons, fiches, extraits de lecture).
- `piano-p|mf|f-*.ogg` : échantillons de piano (Opus) ; `piano-*.mp3` : ancienne série, en repli. Polices `.woff2`, `abcjs-basic-min.js` : rendu.
- `sw.js`, `version.js` : cache hors connexion et numéro de version (empreinte des fichiers).

## Crédits et licences

- Extraits de lecture à vue : éditions LilyPond du Mutopia Project (domaine public, CC BY, CC BY-SA ; liste dans Réglages).
- Extraits de Chopin d’après les éditions LilyPond de Knute Snortum (CC BY-SA 4.0).
- Partition complète du Nocturne op. 55 n° 1 : premières éditions de 1844, encodées par l’Institut Fryderyk Chopin (chopinscores.org, CC BY 4.0), corrigées d’après l’autographe (édition de K. Snortum, CC BY-SA 4.0) et l’Édition nationale.
- Échantillons : Salamander Grand Piano V3, Alexander Holm (CC BY 3.0) — trois couches de nuance (p, mf, f), accord retouché (Markus Fiedler), Opus mono 56 kbit/s ; l’ancienne série MP3 sert de repli.
- Rendu des partitions : abcjs (licence MIT). Polices Inter, Literata et Noto Music (SIL Open Font License).
