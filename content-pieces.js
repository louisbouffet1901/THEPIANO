// V11.2 « Tes pièces, comme avec un prof » : pour chaque pièce, ce qui compte, le plan, et les passages difficiles avec
// leur méthode pas à pas. Sur les extraits (content-excerpts.js), des repères numérotés (pièges et méthode, son, pédale)
// et quelques doigtés proposés, insérés par annotate.js : `marks` (bar, voix, rang de la note dans la mesure, texte) et
// `fingers` (doigts des notes successives à partir de ce rang). Les textes reprennent les cartes de pièce de la V10.2
// (content-piecemap.js), vérifiées alors sur les partitions ; les doigtés sont des propositions (à comparer avec l'édition).
// Retiré par rapport à la V10.2 : états des sections, objectif de date, filage, analyse des prises, import de partitions.
// V11.3 : `tech` = fiches de technique utiles au passage ; V11.4 : `interp` = fiches d'interprétation (liens dans le passage ;
// chaque fiche renvoie aux passages).

// versions à écouter : une recherche YouTube (les vidéos changent, la recherche reste)
const yt = (label, q) => ({ label, url: `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}` });

export const PIECES = [
  {
    id: 'op55-1',
    short: 'Nocturne op. 55',
    title: 'Nocturne en fa mineur, op. 55 n° 1',
    composer: 'Frédéric Chopin',
    meta: 'Andante · 4/4 · 101 mesures',
    full: 'op55',
    key: [
      '<b>Le chant d’abord.</b> La mélodie tient sur peu de notes : écoute chaque note longue jusqu’au bout, au-dessus d’une main gauche légère.',
      '<b>La main gauche garde le temps.</b> Fioritures, triolets et septolet se placent sur elle, jamais l’inverse.',
      '<b>Le contraste.</b> Le Più mosso agité mais sans dureté, puis le retour piano, plus intime que le début.',
    ],
    plan: [
      [1, 16, 'Le thème, deux fois', 'la mélodie sur une main gauche qui marche ; fioriture à la cadence (m. 13-14).'],
      [17, 24, 'La montée', 'des vagues courtes, puis la pédale de do à la basse qui ramène le thème.'],
      [25, 40, 'Le thème en triolets, puis la montée', 'la mélodie s’anime en triolets (m. 27-28).'],
      [41, 48, 'Le thème le plus orné', 'le septolet (m. 44), forte à la m. 45.'],
      [48, 72, 'Più mosso', 'octaves en triolets et accords qui répondent ; traits (m. 69-70), point d’orgue m. 72.'],
      [73, 76, 'Le retour', 'le thème, piano, quatre mesures.'],
      [77, 101, 'La coda', 'molto legato en grands arcs ; fa majeur à la m. 89 ; choral final.'],
    ],
    passages: [
      {
        id: 'chant', from: 1, to: 4, title: 'Le chant et la main gauche', ex: 'OP55.e1', bpm: 60,
        tech: ['n1-t4', 'n1-t3', 'n1-t5'],
        interp: ['n1-i1', 'n1-i2', 'n1-i3'],
        why: 'Faire chanter une mélodie lente au-dessus d’une main gauche qui marche, sans que les accords la couvrent.',
        method: [
          'La mélodie seule, en la chantant : chaque note longue écoutée jusqu’au bout, la suivante repart du niveau atteint.',
          'La main gauche seule : la basse, puis l’accord, léger et détaché.',
          'Mains ensemble par phrases de 4 mesures, à ♩ = 40, la mélodie nettement au-dessus.',
        ],
        goal: '3 fois de suite sans faute à ♩ = 60, la mélodie au-dessus de la main gauche.',
        marks: [
          { bar: 1, v: 'RH', n: 2, text: 'Le fa est le sommet de la phrase : arrive dessus, ne le frappe pas.' },
          { bar: 1, v: 'LH', n: 2, text: 'Pédale prise juste après la basse, levée juste après cet accord. Les accords légers et courts, la basse un peu plus présente.' },
          { bar: 2, v: 'RH', n: 5, text: 'Respire après cette note longue, avant le fa, sans couper la main gauche.' },
        ],
      },
      {
        id: 'fioriture', from: 13, to: 14, title: 'Le trille et la fioriture', ex: 'OP55.e3', bpm: 60,
        tech: ['n2-t1'],
        interp: ['n2-i3', 'n1-i3'],
        why: 'Un trille, puis cinq notes rapides logées dans le dernier temps : la tentation est de ralentir la main gauche pour les attendre.',
        method: [
          'Sans ornement d’abord : le do, le si♭, puis les cinq notes, lentement.',
          'Les cinq notes d’un seul geste (doigté proposé 1-2-3-5-4, à partir du la♮).',
          'Le trille court et souple, lancé par les deux petites notes ; puis avec la main gauche, lentement : le 4e temps tombe à l’heure.',
          'Accélère par paliers, en gardant la souplesse : c’est une vocalise.',
        ],
        goal: 'Le trille et la fioriture souples, la main gauche à l’heure, 3 fois de suite à ♩ = 60.',
        marks: [{ bar: 14, v: 'RH', n: 2, text: 'Le trille au 3e temps ; la première des cinq notes tombe avec l’accord du 4e temps, les autres s’égrènent jusqu’à la mesure suivante. La main gauche ne les attend pas.' }],
        fingers: [{ bar: 14, v: 'RH', n: 3, f: [1, 2, 3, 5, 4] }],
      },
      {
        id: 'triolets', from: 27, to: 28, title: 'Les triolets contre la main gauche', ex: 'OP55.e5', bpm: 60,
        interp: ['n1-i3'],
        why: 'Trois croches à droite contre une noire à gauche, avec un saut d’octave au milieu : les mains doivent rester indépendantes.',
        method: [
          'La main gauche seule, au métronome.',
          'La main droite seule, en disant « 1-tri-o-let » sur chaque temps.',
          'Mains ensemble très lentement : seuls les débuts de temps tombent ensemble.',
          'Le saut d’octave (mi♭ – mi♭) à part : la main se replace pendant la note d’avant.',
        ],
        goal: 'Triolets égaux et main gauche régulière, 3 fois de suite à ♩ = 60.',
        marks: [
          { bar: 27, v: 'RH', n: 2, text: 'Seuls les débuts de temps tombent avec la main gauche ; entre les deux, les trois croches se répartissent également.' },
          { bar: 27, v: 'RH', n: 6, text: 'Le saut d’octave : prépare-le pendant le mi♭ aigu, vise au toucher.' },
        ],
      },
      {
        id: 'septolet', from: 42, to: 44, title: 'Le septolet', ex: 'OP55.e5b', bpm: 60,
        tech: ['n2-t1'],
        interp: ['n2-i3'],
        why: 'Sept croches dans deux temps, avec un saut d’octave au départ : seul le premier temps est commun aux deux mains.',
        method: [
          'Repère les deux points de rencontre : le premier temps ensemble ; le 2e temps de la main gauche tombe entre la 4e et la 5e note.',
          'Le septolet seul, souplement (doigté proposé 1-2-4-1-2-3-2 à partir du do grave).',
          'Avec la main gauche très lente, puis de moins en moins.',
          'Accélère sans jamais retarder la main gauche.',
        ],
        goal: 'Le septolet souple, la main gauche sans arrêt, 3 fois de suite à ♩ = 60.',
        marks: [
          { bar: 44, v: 'RH', n: 1, text: 'Premier temps ensemble ; le 2e temps de la main gauche tombe entre la 4e et la 5e note. Le pouce vise le do grave pendant le premier do.' },
          { bar: 44, v: 'RH', n: 5, text: 'La pédale se lève sur ce si♮ : l’harmonie change.' },
        ],
        fingers: [{ bar: 44, v: 'RH', n: 2, f: [1, 2, null, 1, 2, 3, 2] }], // le 4 du la♭ est dans la méthode : sous le 7 du septolet, il serait illisible
      },
      {
        id: 'piumosso', from: 48, to: 52, title: 'Più mosso : octaves et accords', ex: 'OP55.e6', bpm: 66,
        tech: ['n2-t5', 'n1-t2'],
        interp: ['n2-i1'],
        why: 'Des octaves en triolets dans le grave, auxquelles répondent des accords : agité, mais sans dureté.',
        method: [
          'Les octaves seules, par temps : une impulsion sur la première note de chaque triolet, poignet souple.',
          'Les accords de réponse avec le poids du bras, sans frapper, puis relâche.',
          'Le dialogue lentement : qui pose la question, qui répond ?',
          'Montée de tempo par petits paliers.',
        ],
        goal: 'Le dialogue sans arrêt à ♩ = 66, sans dureté.',
        marks: [
          { bar: 48, v: 'LH', n: 2, text: 'Sans pédale. Octaves : 5 et 1, le 4e doigt sur les touches noires (si♭) pour lier ; une impulsion par triolet.' },
          { bar: 49, v: 'RH', n: 1, text: 'La réponse : une pédale, le poids du bras, sans frapper ; relâche aussitôt.' },
        ],
      },
      {
        id: 'traits', from: 69, to: 70, title: 'Les traits', ex: 'OP55.e8', bpm: 66,
        tech: ['n2-t1'],
        why: 'Un trait descendant de deux mesures, en partie chromatique : la musique s’effondre, mais le trait doit rester égal.',
        method: [
          'Sans pédale, par temps, en rythmes : long-court, puis court-long.',
          'Par groupes, avec un arrêt sur chaque premier temps, puis enchaîne.',
          'Repère où passe le pouce avant de jouer : sur les touches blanches.',
          'Montée de tempo par petits paliers.',
        ],
        goal: 'Les traits égaux, d’une traite, à ♩ = 66.',
        marks: [{ bar: 70, v: 'RH', n: 1, text: 'Arrêt ici quand tu travailles par groupes ; puis enchaîne sans accent.' }],
        fingers: [{ bar: 69, v: 'RH', n: 2, f: [4, 3, 2, 1] }],
      },
      {
        id: 'coda', from: 77, to: 80, title: 'La coda, molto legato', ex: 'OP55.e9', bpm: 56,
        tech: ['n1-t3', 'n2-t7'],
        interp: ['n1-i2'],
        why: 'Des triolets en grands arcs (octaves, septièmes, sixtes) au-dessus de la basse et des accords : la main doit pivoter sans dureté.',
        method: [
          'La main droite seule, molto legato : chaque arc d’un seul geste, la main qui pivote sur le pouce.',
          'La main gauche seule : la basse, puis l’accord, léger.',
          'Mains ensemble lentement. Plus loin, la basse se fixe sur fa (m. 85) et tout passe en fa majeur (m. 89).',
          'Le choral final (m. 97-101) à part : la note du haut chante, les autres restent sous elle.',
        ],
        goal: 'La coda d’une traite à ♩ = 56, molto legato.',
        marks: [{ bar: 77, v: 'RH', n: 2, text: 'Molto legato : la main pivote sur le pouce ; une pédale par demi-mesure relie les arcs.' }],
        fingers: [{ bar: 77, v: 'RH', n: 2, f: [1, 5, 1, 5, 1, 5] }],
      },
    ],
    listen: [yt('Rubinstein', 'Chopin Nocturne op 55 no 1 Rubinstein'), yt('Pires', 'Chopin Nocturne op 55 no 1 Pires'), yt('Moravec', 'Chopin Nocturne op 55 no 1 Moravec')],
  },
  {
    id: 'op15-1',
    short: 'Nocturne op. 15',
    title: 'Nocturne en fa majeur, op. 15 n° 1',
    composer: 'Frédéric Chopin',
    meta: 'Andante cantabile · 3/4 · 74 mesures',
    key: [
      '<b>Semplice e tranquillo.</b> La mélodie chante ; la main gauche, à trois voix, reste liée et transparente.',
      '<b>L’orage (Con fuoco).</b> La rotation de l’avant-bras pour les doubles notes, sans crispation ; quand la mélodie passe à gauche, elle passe devant.',
      '<b>Le retour</b>, plus intime que le début : les ornements comme des vocalises, la fin pianissimo.',
    ],
    plan: [
      [1, 16, 'Le chant', 'mélodie simple sur une main gauche à trois voix ; dite deux fois.'],
      [17, 24, 'Le sommet et la fioriture', 'le ré aigu de la m. 20, une fioriture dolcissimo, un point d’orgue.'],
      [25, 36, 'L’orage, puis le chant à gauche', 'Con fuoco en fa mineur ; la mélodie à la main gauche (m. 29-30).'],
      [37, 48, 'Deuxième vague', 'l’orage revient ; la mélodie dans le grave (m. 41-44) ; la m. 48 ramène le calme.'],
      [49, 74, 'La reprise ornée', 'septolet (m. 54), accords arpégés de la fin.'],
    ],
    passages: [
      {
        id: 'chant', from: 1, to: 8, title: 'Le chant et la main gauche à trois voix', ex: 'OP15.e1', bpm: 60,
        tech: ['n2-t3', 'n1-t4'],
        interp: ['n2-i2', 'n1-i1'],
        why: 'Trois voix à la main gauche (basse, noires, triolets) sous une mélodie simple : tout doit rester transparent.',
        method: [
          'La main gauche seule, voix par voix : la basse, puis les noires, puis les triolets.',
          'La main gauche entière, legato, les triolets discrets.',
          'Mains ensemble à ♩ = 50, la mélodie au-dessus, puis montée de tempo.',
        ],
        goal: '3 fois de suite sans faute à ♩ = 60, la mélodie au-dessus, la main gauche transparente.',
        marks: [
          { bar: 1, v: 'LH2', n: 1, text: 'Les triolets intérieurs : discrets, comme un murmure sous la mélodie.' },
          { bar: 4, v: 'LH3', n: 2, text: 'La basse se met en marche (fa, mi, ré…) : fais-la entendre.' },
        ],
      },
      {
        id: 'sommet', from: 17, to: 24, title: 'Le sommet et la fioriture', ex: 'OP15.e2', bpm: 60,
        interp: ['n1-i1', 'n2-i3'],
        why: 'Garder le sommet pour la bonne note (le ré de la m. 20), puis une fioriture qui doit sonner comme une vocalise.',
        method: [
          'La fioriture seule : d’abord les notes d’appui, puis le groupe entier, d’un seul geste.',
          'La phrase entière en visant le ré de la m. 20 : tout ce qui précède y mène.',
          'Le point d’orgue tenu, puis le silence : compte-le.',
        ],
        goal: 'La phrase et sa fioriture 3 fois de suite à ♩ = 60, le sommet à sa place.',
        marks: [
          { bar: 20, v: 'RH', n: 2, text: 'Le sommet de l’Andante : garde ta plus belle note pour lui.' },
          { bar: 20, v: 'RH', n: 3, text: 'La fioriture, dolcissimo : sur le temps, sans raideur.' },
        ],
      },
      {
        id: 'orage', from: 25, to: 28, title: 'Con fuoco : les doubles notes', ex: 'OP15.e3', bpm: 80,
        tech: ['n2-t2', 'n2-t1'],
        interp: ['n2-i1'],
        why: 'Des doubles notes alternées en sextolets, longtemps, vite : la main se crispe si le geste vient des doigts.',
        method: [
          'Très lentement, en rotation de l’avant-bras : le poignet bascule d’une double note à l’autre.',
          'En rythmes : long-court, puis court-long.',
          'Par groupes de six, avec un arrêt sur chaque premier temps.',
          'Montée de tempo par petits paliers, la main toujours souple.',
        ],
        goal: 'L’orage régulier à ♩ = 80, sans crispation.',
        marks: [{ bar: 25, v: 'RH', n: 1, text: 'Doigté proposé : 1-4 (la♭ – fa), puis 2-5 (do – la♭), en rotation ; le geste vient de l’avant-bras.' }],
      },
      {
        id: 'gauche', from: 29, to: 32, title: 'La mélodie à la main gauche', ex: 'OP15.e4', bpm: 80,
        tech: ['n1-t4'],
        interp: ['n1-i2'],
        why: 'La mélodie passe dans le registre du violoncelle, sous une main droite pleine de notes qui doit rester au second plan.',
        method: [
          'La mélodie de la main gauche seule, chantée.',
          'Puis avec la main droite très douce, presque sans son.',
          'Écoute : la mélodie doit rester devant, même quand la droite s’anime.',
        ],
        goal: 'La mélodie de la main gauche au-dessus de la droite, 3 fois de suite.',
        marks: [{ bar: 29, v: 'LH1', n: 1, text: 'La mélodie est à gauche : chante-la ; la main droite passe au second plan.' }],
      },
      {
        id: 'octaves', from: 41, to: 44, title: 'La mélodie dans le grave', ex: 'OP15.e6', bpm: 80,
        tech: ['n2-t5'],
        interp: ['n2-i1'],
        why: 'La mélodie descend dans le grave, en partie en octaves, sous les doubles notes de la main droite : pleine, mais sans dureté.',
        method: [
          'La main gauche seule : la mélodie chantée, les octaves avec le poids du bras, poignet souple.',
          'Puis avec la main droite, lentement, plus douce que la gauche.',
          'Montée de tempo par petits paliers.',
        ],
        goal: 'La mélodie du grave au-dessus de la main droite, d’une traite, à ♩ = 80.',
        marks: [{ bar: 42, v: 'LH1', n: 1, text: 'Octaves : 5 et 1, le poids du bras, le poignet souple ; ne frappe pas.' }],
      },
      {
        id: 'septolet', from: 53, to: 55, title: 'Le septolet de la reprise', ex: 'OP15.e5', bpm: 60,
        tech: ['n2-t4'],
        interp: ['n2-i3'],
        why: 'Un ornement de sept notes dans un temps, qui doit sonner plus léger que les notes qu’il orne.',
        method: [
          'Les notes d’appui seules, puis le septolet seul, souplement (doigté proposé 3-4-3-2-3-4-5, la main sans bouger).',
          'Avec la main gauche lentement : le temps suivant tombe à l’heure.',
          'La reprise entière, plus douce que le début.',
        ],
        goal: 'La reprise 3 fois de suite à ♩ = 60, l’ornement souple.',
        marks: [{ bar: 54, v: 'RH', n: 3, text: 'Le septolet : sur le temps, comme une vocalise, plus léger que la note longue.' }],
        fingers: [{ bar: 54, v: 'RH', n: 3, f: [3, 4, 3, 2, 3, 4, 5] }],
      },
    ],
    listen: [yt('Rubinstein', 'Chopin Nocturne op 15 no 1 Rubinstein'), yt('Pires', 'Chopin Nocturne op 15 no 1 Pires'), yt('Moravec', 'Chopin Nocturne op 15 no 1 Moravec')],
  },
  {
    id: 'clair-de-lune',
    short: 'Clair de lune',
    title: 'Clair de lune (Suite bergamasque)',
    composer: 'Claude Debussy',
    meta: 'Andante très expressif · 9/8 · 72 mesures',
    key: [
      '<b>Pianissimo, flottant.</b> Toucher près de la touche, bras léger ; les duolets flottent au-dessus de la barre de mesure.',
      '<b>La voix du haut chante</b>, les autres la colorent.',
      '<b>La pédale enveloppe sans brouiller</b> : un changement à chaque harmonie.',
    ],
    plan: [
      [1, 14, 'Le début', 'pp, les deux mains en clé de sol, les duolets.'],
      [15, 26, 'Tempo rubato', 'accords parallèles appuyés, crescendo et animé à partir de la m. 19.'],
      [27, 42, 'Les arpèges', 'Un poco mosso, puis En animant (m. 37) qui culmine.'],
      [43, 50, 'Calmato', 'le calme revient en ré♭.'],
      [51, 65, 'Le retour', 'le thème à l’octave, ppp, sur les arpèges.'],
      [66, 72, 'La coda', 'morendo jusqu’à la fin.'],
    ],
    passages: [
      {
        id: 'debut', from: 1, to: 4, title: 'Le début : les duolets', ex: 'CLAIR.e1', bpm: 40,
        tech: ['n2-t4'],
        interp: ['n2-i5'],
        why: 'Une mesure à 9/8 troublée par des duolets : la musique doit flotter sans paraître hésitante.',
        method: [
          'Les duolets en comptant trois croches par temps, puis sans compter.',
          'La voix du haut seule, chantée ; puis les tierces, la voix du haut au-dessus.',
          'Toucher près de la touche, avec la pédale douce.',
        ],
        goal: 'Le début pianissimo, sans à-coup, 3 fois de suite à ♩. = 40.',
        marks: [
          { bar: 1, v: 'RH1', n: 1, text: 'La note du haut porte la mélodie ; pianissimo, près de la touche.' },
          { bar: 3, v: 'RH1', n: 4, text: 'Les duolets : compte en croches pour les placer, puis laisse-les flotter.' },
        ],
      },
      {
        id: 'rubato', from: 15, to: 18, title: 'Tempo rubato : les accords', ex: 'CLAIR.e2', bpm: 40,
        tech: ['n1-t4', 'n1-t5'],
        interp: ['n2-i5', 'n1-i3'],
        why: 'Des accords parallèles aux deux mains, chacun appuyé : il faut faire chanter la voix du haut et respirer avec la phrase.',
        method: [
          'Les accords lentement, la voix du haut un peu plus forte.',
          'La phrase entière avec sa respiration : le rubato vient de toute la phrase, pas d’une main.',
          'À partir de la m. 19, le crescendo et l’animé, peu à peu.',
        ],
        goal: 'La phrase d’une traite, la voix du haut au-dessus.',
        marks: [
          { bar: 15, v: 'RH', n: 1, text: 'La voix du haut chante ; les autres notes de l’accord la colorent.' },
          { bar: 15, v: 'LH2', n: 1, text: 'La basse profonde tient grâce à la pédale : change la pédale avec l’harmonie, pas avant.' },
        ],
      },
      {
        id: 'arpeges', from: 27, to: 42, title: 'Les arpèges', ex: null,
        tech: ['n2-t7', 'n1-t5'],
        interp: ['n2-i5'],
        why: 'La main gauche, relayée par la droite, déroule des arpèges sur plusieurs octaves sous une mélodie en accords.',
        method: [
          'Les arpèges de la main gauche seuls, par groupes, poignet souple, le pouce qui passe sans bruit.',
          'Le relais entre les mains, lentement, sans trou ni bosse.',
          'La pédale : un changement à chaque harmonie, sans brouiller.',
        ],
        goal: 'Les arpèges réguliers et la mélodie au-dessus, d’une traite.',
      },
      {
        id: 'retour', from: 51, to: 65, title: 'Le retour, ppp', ex: null,
        tech: ['n2-t4'],
        interp: ['n2-i5'],
        why: 'Le thème revient à l’octave, le plus doux de la pièce, porté par des arpèges qui ne doivent pas avoir de trou.',
        method: [
          'Les arpèges de la main gauche seuls, très doux.',
          'Le thème au-dessus, plus doux qu’au début.',
          'La coda : chaque note un peu plus douce que la précédente.',
        ],
        goal: 'Le retour ppp, sans trou dans les arpèges.',
      },
    ],
    listen: [yt('Gieseking', 'Debussy Clair de lune Gieseking'), yt('Samson François', 'Debussy Clair de lune Samson François'), yt('Arrau', 'Debussy Clair de lune Arrau')],
  },
  {
    id: 'valse-b150',
    short: 'Valse B. 150',
    title: 'Valse en la mineur, B. 150',
    composer: 'Frédéric Chopin',
    meta: 'Allegretto · 3/4 · petit rondo',
    noScore: 'La partition n’est pas dans l’appli : suis ces conseils sur ta partition.',
    key: [
      '<b>Une valse de salon</b>, mélancolique : le premier temps appuyé, jamais lourd.',
      '<b>La main gauche</b> : basse profonde au premier temps, accords légers et courts aux deux autres.',
      '<b>Le rubato reste dans la mélodie</b> ; la basse garde la danse.',
    ],
    plan: [
      [null, null, 'Le thème (A)', 'en la mineur.'],
      [null, null, 'Premier épisode (B)', 'en la majeur, plus lumineux : plus de son, toujours dansant.'],
      [null, null, 'Le thème (A′), puis un deuxième épisode (C)', ''],
      [null, null, 'Le thème (A″)', 'une dernière fois, avec le trille de la fin.'],
    ],
    passages: [
      {
        id: 'mg', title: 'La main gauche de valse',
        tech: ['n2-t7', 'n1-t5'],
        interp: ['n1-i3'],
        why: 'Une basse et deux accords à chaque mesure : sans attention, les accords sont aussi forts que la basse et la valse devient lourde.',
        method: [
          'La main gauche seule : la basse plus profonde, les accords légers et courts.',
          'La pédale prise sur la basse, relevée au 2e ou au 3e temps selon l’harmonie.',
          'Les sauts basse – accord lentement, en regardant le clavier au début, puis sans le regarder.',
        ],
        goal: 'La main gauche seule, légère et régulière, puis sous la mélodie.',
      },
      {
        id: 'chant', title: 'Le chant et ses montées',
        tech: ['n1-t3'],
        interp: ['n1-i2', 'n1-i3'],
        why: 'La mélodie legato avec ses appuis sur les notes longues ; les groupes de croches qui montent doivent sonner comme une respiration.',
        method: [
          'La mélodie seule, legato, en chantant les notes longues.',
          'Les groupes de croches qui montent d’un seul geste (doigté 1-2-1-5 dans la plupart des éditions).',
          'Mains ensemble : le rubato dans la mélodie, la basse à l’heure.',
        ],
        goal: 'La mélodie au-dessus, les montées d’un seul geste.',
      },
      {
        id: 'ornements', title: 'Les ornements, et le trait de l’épisode en la majeur',
        interp: ['n2-i3'],
        why: 'Petites notes, trille de la fin et trait orné : la tentation est de retarder la basse.',
        method: [
          'Les petites notes et le trille souplement sur le temps, sans retarder la basse.',
          'Le trait orné de l’épisode en la majeur (deuxième phrase) à part, en rythmes.',
          'Puis dans la phrase, en gardant la danse.',
        ],
        goal: 'Les ornements souples, la basse toujours à l’heure.',
      },
    ],
    listen: [yt('Plusieurs versions', 'Chopin Waltz A minor B 150')],
  },
  {
    id: 'liszt-s169',
    short: 'Romance S. 169',
    title: 'Romance en mi mineur, S. 169',
    composer: 'Franz Liszt',
    meta: 'Malinconico espressivo · 3/4 · 1848',
    noScore: 'La partition n’est pas dans l’appli : suis ces conseils sur ta partition.',
    key: [
      '<b>Le chant malinconico</b> au-dessus des grands arpèges de la main gauche.',
      '<b>Les arpèges</b> : la main se déplace, le coude guide, le pouce passe sans à-coup ; la basse dure sous la pédale.',
      '<b>Le rubato est demandé</b> (sempre rubato) : la main gauche garde la pulsation.',
    ],
    plan: [
      [null, null, 'Le thème', 'malinconico espressivo, sur les arpèges.'],
      [null, null, 'La deuxième page', 'accentato assai e sempre rubato : le thème plus intense.'],
      [null, null, 'Les triolets et le più agitato', 'la main gauche en triolets, le thème en accords et en octaves.'],
      [null, null, 'La fin', 'pp, ritenuto successifs.'],
    ],
    passages: [
      {
        id: 'arpeges', title: 'Les arpèges de la main gauche',
        tech: ['n2-t7'],
        interp: ['n1-i2'],
        why: 'Ils couvrent plus d’une octave : la main doit se déplacer latéralement sans à-coup, et la basse doit durer.',
        method: [
          'En accords bloqués d’abord (toutes les notes d’un arpège ensemble) : tu apprends la géographie.',
          'Puis arpégés, le coude qui guide, le pouce qui passe sans à-coup.',
          'Avec la pédale : écoute la basse durer sous l’arpège.',
        ],
        goal: 'Les arpèges réguliers, la basse qui dure.',
      },
      {
        id: 'chant', title: 'Le chant malinconico',
        tech: ['n1-t3', 'n1-t4'],
        interp: ['n1-i2', 'n1-i3'],
        why: 'Une mélodie lente qui doit chanter comme au nocturne, au-dessus d’une main gauche plus mobile.',
        method: [
          'La mélodie seule : notes longues tenues, légère décroissance, la note suivante qui repart du niveau atteint.',
          'Avec la main gauche très douce.',
          'À la deuxième page, plus d’intensité, le rubato dans la mélodie, la main gauche à l’heure.',
        ],
        goal: 'Le chant au-dessus, le rubato sans perdre la pulsation.',
      },
      {
        id: 'agitato', title: 'Les triolets et le più agitato',
        tech: ['n2-t7'],
        interp: ['n2-i1'],
        why: 'La main gauche passe aux triolets avec des sauts, pendant que le thème s’épaissit en accords et en octaves.',
        method: [
          'Les sauts de la main gauche lentement, en regardant le clavier au début.',
          'Puis sans le regarder, en visant au toucher.',
          'La fin : des ritenuto successifs, sans arrêter le mouvement.',
        ],
        goal: 'Le più agitato d’une traite, puis une fin qui s’éteint pp.',
      },
    ],
    listen: [yt('Leslie Howard', 'Liszt Romance S 169 Leslie Howard')],
  },
  {
    id: 'prokofiev-75-6',
    short: 'Montaigus et Capulets',
    title: 'Montaigus et Capulets, op. 75 n° 6',
    composer: 'Sergueï Prokofiev',
    meta: 'Dix pièces de Roméo et Juliette (1937)',
    noScore: 'La partition n’est pas dans l’appli (probablement protégée aux États-Unis, où le site est hébergé) : suis ces conseils sur ta partition.',
    key: [
      '<b>Le rythme pointé net</b> : la double croche est très courte et appartient à la note qui suit (« ta-DAM »).',
      '<b>Le poids du bras</b>, jamais la frappe des doigts ; relâche aussitôt.',
      '<b>Le contraste</b> : la partie centrale legato et douce. Une marche ne ralentit pas.',
    ],
    plan: [
      [null, null, 'La danse des chevaliers', 'marche lourde en rythme pointé.'],
      [null, null, 'La partie centrale', 'plus douce, legato.'],
      [null, null, 'Le retour de la danse', ''],
    ],
    passages: [
      {
        id: 'pointe', title: 'Le rythme pointé',
        why: 'La double croche a tendance à s’allonger et le rythme s’amollit : la marche perd sa raideur.',
        method: [
          'Au métronome lent, en exagérant l’écart : la double croche très courte, collée à la note suivante.',
          'Pense « ta-DAM » : la petite note appartient à la grande.',
          'Garde cette netteté en montant le tempo ; la marche ne ralentit pas.',
        ],
        goal: 'Le motif pointé net et régulier au tempo.',
      },
      {
        id: 'accords', title: 'Les accords lourds',
        tech: ['n1-t2', 'n2-t5'],
        why: 'Le son doit être puissant sans être dur : il vient du poids du bras et du dos, pas d’une frappe des doigts.',
        method: [
          'Laisse tomber le bras, doigts fermes, poignet souple, puis relâche aussitôt.',
          'Staccatos courts, accents marqués ; la pédale très brève, juste sur les basses.',
          'Écoute : plein, pas dur.',
        ],
        goal: 'Des accords pleins, jamais durs, et la main relâchée entre eux.',
      },
      {
        id: 'centre', title: 'La partie centrale',
        tech: ['n1-t3'],
        interp: ['n2-i1'],
        why: 'Changement complet de toucher : legato, doux, pédale plus présente. Le contraste fait la pièce.',
        method: [
          'La partie centrale seule, legato, nuance douce.',
          'L’enchaînement avec la danse plusieurs fois : change de toucher d’un coup.',
        ],
        goal: 'Un contraste net, dans les deux sens.',
      },
    ],
    listen: [yt('Plusieurs versions', 'Prokofiev Romeo and Juliet op 75 Montagues and Capulets piano')],
  },
];

export const pieceById = id => PIECES.find(p => p.id === id) || null;
