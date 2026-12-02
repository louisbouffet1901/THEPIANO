// V11.5 — L'oreille musicale : dix comparaisons. Le même passage joué de deux façons (équilibre, phrasé, rubato, pédale,
// nuance) : laquelle est la plus musicale ? Puis imiter la bonne au piano, et se réécouter après le modèle.
// Les deux versions viennent des écoutes comparées des fiches (content-technique.js, content-interpretation.js) :
// src = [ensemble, fiche, 'demo' | 'ex', rang de l'exercice] ; good / bad = libellés des deux versions dans la fiche.
// measures : ce que l'appli mesure sur ta prise (tool-oreille.js) ; [] = te réécouter suffit.
// split : la note (MIDI) à partir de laquelle une note est jouée par la main droite, d'après les extraits (op. 55 :
// main gauche jusqu'au la♭ 68, mélodie à partir du si 71 ; op. 15 : 65 / 69 ; romance : 64 / 64).

// « La basse flotte » : le tempo change à chaque temps (± 15 %), la main gauche ne garde plus rien (mesures 1 à 4 de l'op. 55)
const floating = (() => {
  const f = [1, 0.84, 1.16, 0.88, 1.12, 0.86, 1.15, 0.9, 1.1, 0.85, 1.14, 0.88, 1.12, 0.86, 1.15, 0.9, 0.82];
  return f.flatMap((v, i) => (i ? [[i - 0.08, f[i - 1]], [i, v]] : [[0, v]]));
})();

export const QUESTIONS = [
  {
    id: 'chant', split: 70, src: ['tech', 'n1-t4', 'demo'], good: 'Mélodie en avant', bad: 'Tout au même niveau', title: 'Nocturne op. 55, mesures 1 à 4',
    q: 'Dans quelle version la mélodie chante-t-elle ?',
    why: 'La main gauche y est nettement allégée : la mélodie flotte au-dessus des accords, sans être forcée.',
    fiche: ['technique', 'n1-t4', 'Les plans sonores'],
    play: 'Joue les mesures 1 à 4 en faisant chanter la mélodie au-dessus d’une main gauche légère.', measures: ['balance'],
  },
  {
    id: 'phrase', split: 70, src: ['interp', 'n1-i1', 'demo'], good: 'Phrasé', bad: 'Plat', title: 'Nocturne op. 55, mesures 1 à 4',
    q: 'Quelle version va quelque part ?',
    why: 'Chaque note y a un rôle : la levée prépare, le fa culmine, la descente se détend, la deuxième phrase reprend un peu moins fort.',
    fiche: ['interpretation', 'n1-i1', 'La phrase'],
    play: 'Joue les mesures 1 à 4 : le fa est le sommet, la descente se détend, l’arrivée est douce.', measures: ['range', 'summit'], summit: 77,
  },
  {
    id: 'reprise', split: 70, src: ['interp', 'n1-i2', 'demo'], good: 'Reprise au niveau du son', bad: 'Reprise trop forte', title: 'Nocturne op. 55, la note tenue et la reprise',
    q: 'Dans quelle version la ligne reste-t-elle continue, comme chantée ?',
    why: 'Le fa de la mesure 3 repart au niveau où le do tenu est arrivé : on n’entend pas de bosse entre les deux.',
    fiche: ['interpretation', 'n1-i2', 'Chanter au piano'],
    play: 'Joue les mesures 2 et 3 : écoute le do tenu décroître, puis reprends le fa à ce niveau. Réécoute-toi après le modèle.', measures: [],
  },
  {
    id: 'rubato', split: 70, src: ['interp', 'n1-i3', 'demo'], good: 'Rubato de la mélodie', bad: 'La basse flotte', extra: { label: 'La basse flotte', tempoMap: floating },
    title: 'Nocturne op. 55, mesures 1 à 4',
    q: 'Dans quelle version la main gauche garde-t-elle le temps ?',
    why: 'Seule la main droite s’attarde (sur le fa, sur le si♮) puis rattrape : la basse reste régulière, comme un chef d’orchestre. Dans l’autre, tout flotte.',
    fiche: ['interpretation', 'n1-i3', 'Le rubato'],
    play: 'Joue les mesures 1 à 4 : main gauche régulière ; la main droite s’attarde un peu sur le fa, puis rattrape.', measures: ['lhSteady', 'rhBreath'],
  },
  {
    id: 'pedale', split: 70, src: ['tech', 'n1-t5', 'demo'], good: 'Pédale de Chopin', bad: 'Sans pédale', title: 'Nocturne op. 55, mesures 1 à 4',
    q: 'Dans quelle version la main gauche est-elle liée, sans rien brouiller ?',
    why: 'La pédale est reprise juste après chaque basse : la main gauche ne sonne plus « piquée », et les harmonies ne se mélangent pas.',
    fiche: ['technique', 'n1-t5', 'La pédale syncopée'],
    play: 'Joue les mesures 1 à 4 avec la pédale : prise juste après la basse, levée juste après l’accord.', measures: ['pedal'],
  },
  {
    id: 'valse', src: ['tech', 'n1-t5', 'ex', 1], good: 'Pédale de valse', bad: 'Pédale trop longue', title: 'Une valse de Chopin (op. 70 n° 2), mesures 1 à 8',
    q: 'Dans quelle version les harmonies restent-elles nettes ?',
    why: 'La pédale prend la basse et se lève avant le 3e temps : la basse résonne sous les accords, puis tout s’allège. Trop longue, elle mélange deux harmonies.',
    fiche: ['technique', 'n1-t5', 'La pédale syncopée'],
    play: 'Sur ta valse (B. 150), quatre mesures : la pédale sur la basse, levée avant le 3e temps.', measures: ['pedal'],
  },
  {
    id: 'triolets', split: 67, src: ['tech', 'n2-t3', 'demo'], good: 'Triolets murmurés', bad: 'Triolets trop présents', title: 'Nocturne op. 15, mesures 1 à 8',
    q: 'Dans quelle version suis-tu la basse et la voix en noires ?',
    why: 'Les triolets du milieu y restent un murmure : la basse et la voix en noires (un duo avec la mélodie) passent devant.',
    fiche: ['technique', 'n2-t3', 'La polyphonie de la main gauche'],
    play: 'Main gauche seule, mesures 1 à 4 de l’op. 15 : triolets pp, basse et voix en noires présentes. Réécoute-toi après le modèle.', measures: [],
  },
  {
    id: 'harmonie', split: 67, src: ['interp', 'n2-i2', 'demo'], good: 'Phrasé guidé par l’harmonie', bad: 'Nuances plates', title: 'Nocturne op. 15, mesures 1 à 8',
    q: 'Quelle version suit l’harmonie ?',
    why: 'Elle monte vers la mesure 5, s’adoucit sur le ré♭ (la première ombre de la pièce), puis se détend à la fin. Les écarts sont petits : c’est leur cohérence qui compte.',
    fiche: ['interpretation', 'n2-i2', 'L’harmonie guide l’expression'],
    play: 'Joue les mesures 1 à 8 de l’op. 15 : un léger crescendo vers la mesure 5, un instant sur le ré♭, puis détends.', measures: ['range'],
  },
  {
    id: 'pp', src: ['tech', 'n2-t4', 'demo'], good: 'pp, comme écrit', bad: 'mf : trop fort', title: 'Clair de lune, mesures 1 à 4',
    q: 'Quelle version respecte le pianissimo de Debussy ?',
    why: 'Pianissimo, le son devient plus sombre et plus doux : il flotte. Trop fort, la magie disparaît.',
    fiche: ['technique', 'n2-t4', 'Le pianissimo et les nuances'],
    play: 'Joue les mesures 1 à 4 de Clair de lune pianissimo : le doigt part du contact, la touche descend lentement.', measures: ['soft'],
  },
  {
    id: 'arpeges', split: 65, src: ['interp', 'n1-i2', 'ex', 1], good: 'Mélodie en avant', bad: 'Tout au même niveau', title: 'Une romance sur des arpèges',
    q: 'Dans quelle version la mélodie domine-t-elle les arpèges ?',
    why: 'Arpèges légers et égaux, mélodie portée par le poids du bras : le chant reste devant, comme dans la Romance de Liszt.',
    fiche: ['interpretation', 'n1-i2', 'Chanter au piano'],
    play: 'Joue la romance (ou un passage à arpèges de ta Romance) : arpèges légers, chaque note longue portée par le bras.', measures: ['balance'],
  },
];
