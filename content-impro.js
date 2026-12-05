// V12 : les leçons « Plus tard » (le langage classique), hors du parcours « une main gauche à la fois » (content-parcours.js) :
// les leçons du niveau 2 de la V11, inchangées (trois exercices au plus, peu de texte). Mêmes identifiants de leçons et
// d'exercices : la progression est gardée. Les leçons du niveau 1 sont remplacées par le parcours ; elles restent dans
// l'historique du dépôt (branche sauvegarde-v11.5), comme les leçons complètes de la V10.2 (branche sauvegarde-v10.2).
export default [
 {
  "id": "n2-im-cadences",
  "level": "n2",
  "title": "La cadence : la formule qui conclut",
  "summary": "Comme les apprentis compositeurs de Naples : une cadence apprise par cœur, ornée, puis en dialogue avec l’appli.",
  "essentials": [
   "La <b>cadence complète</b> : basse <b>mi – fa – sol – do</b> (degrés 3 – 4 – 5 – 1), accords <b>I6 – IV – V7 – I</b>.",
   "Deux notes ont une direction obligée : la <b>sensible</b> (si) monte vers do, la <b>septième</b> de l’accord de dominante (fa) descend vers mi.",
   "On l’apprend par cœur, dans plusieurs tonalités : elle devient un réflexe, qu’on orne ensuite."
  ],
  "model": {
   "abc": "X:1\nM:4/4\nL:1/4\nK:C\n%%score {RH | LH}\nV:RH clef=treble\nV:LH clef=bass\n[V:RH] \"^soprano 1 – 1 – 7 – 1\"[Gc]2 [Ac]2 | [FB]2 [Ec]2 |]\n[V:LH] \"_I6\"E,2 \"_IV\"F,2 | \"_V7\"G,2 \"_I\"C,2 |]",
   "title": "Soprano do – do – si – do",
   "bpm": 56,
   "practice": false,
   "caption": "La voix du bas de la main droite descend sur fa (la septième de sol 7), qui se résout sur mi. Le soprano reste sur do, sauf la sensible si, qui y revient."
  },
  "steps": [
   {
    "id": "soprano-do",
    "title": "Le soprano en or (do majeur)",
    "preset": "n2-cadence",
    "mode": "squelette",
    "loops": 4,
    "what": "L’appli joue la basse ; à la main droite, l’accord avec la note en or au-dessus (do – do – si – do). Si c’est trop, joue seulement la note en or.",
    "why": "Par cœur et à temps : la cadence doit devenir un réflexe, comme une expression qu’on n’a plus besoin de chercher.",
    "checks": [
     {
      "k": "targets",
      "min": 0.75
     }
    ]
   },
   {
    "id": "orner",
    "title": "Orner le soprano",
    "preset": "n2-cadence",
    "mode": "squelette",
    "gold": "memo",
    "loops": 4,
    "what": "Garde la note en or au premier temps ; entre elles, des notes de passage et des broderies (au moins quatre ornements en tout).",
    "why": "La cadence nue est le squelette ; ornée, elle devient une fin de phrase vivante.",
    "checks": [
     {
      "k": "targets",
      "min": 0.7
     },
     {
      "k": "figure",
      "f": "ornement",
      "min": 4
     }
    ]
   },
   {
    "id": "dialogue",
    "title": "Dialogue : l’appli commence, tu conclus",
    "preset": "n2-cadence",
    "mode": "qr",
    "qr": {
     "variant": "figure",
     "figure": "ornement"
    },
    "what": "L’appli joue les deux premières mesures de la cadence (I6 – IV) en mélodie ; tu réponds sur les deux suivantes (V7 – I) et tu conclus sur do, avec au moins un ornement (broderie, passage, appoggiature). Quatre fois.",
    "why": "Finir la phrase de quelqu’un d’autre : c’est le dialogue des partimenti, et le geste de l’accompagnateur qui conclut.",
    "checks": [
     {
      "k": "answers",
      "min": 3
     }
    ]
   }
  ]
 },
 {
  "id": "n2-im-preluder",
  "level": "n2",
  "title": "Préluder : entrer dans la tonalité",
  "summary": "Trente secondes avant de jouer une pièce : une cadence, des accords en figuration, une cadence. Comme les pianistes du XIXe siècle, dans la tonalité de tes pièces.",
  "essentials": [
   "Préluder, c’est <b>installer la tonalité</b> avant de jouer : l’oreille, les mains et l’attention entrent dans la pièce.",
   "La recette de Czerny (op. 200) : une <b>cadence</b>, quelques <b>accords en figuration</b> (arpégés d’une main à l’autre), une <b>cadence</b>, puis un accord tenu.",
   "Trente secondes à une minute suffisent, <b>avant chaque pièce</b>, dans sa tonalité."
  ],
  "model": {
   "abc": "X:1\nM:4/4\nL:1/8\nK:F\n%%score {RH | LH}\nV:RH clef=treble\nV:LH clef=bass\n[V:RH] \"^cadence\"[FAc]4 [FBd]4 | [EGB]4 [FAc]4 | \"^figuration\"z4 C F A c | z4 A, D F A | z4 F B d f | z4 G B c e | \"^cadence\"[FAc]2 [FBd]2 [EGB]2 [FAc]2 | !fermata![FAcf]8 |]\n[V:LH] \"_I\"F,,4 \"_IV\"B,,4 | \"_V7\"C,4 \"_I\"F,,4 | \"_I\"F,, C, F, A, z4 | \"_vi\"D,, A,, D, F, z4 | \"_IV\"B,,, F,, B,, D, z4 | \"_V7\"C,, G,, C, E, z4 | \"_I\"F,,2 \"_IV\"B,,2 \"_V7\"C,2 \"_I\"F,,2 | !fermata![F,,C,F,]8 |]",
   "title": "Un prélude en fa majeur",
   "bpm": 60,
   "startBpm": 50,
   "practice": false,
   "caption": "Mesures 1-2 : la cadence en accords. Mesures 3 à 6 : chaque accord arpégé d’une main à l’autre (fa, ré mineur, si♭, do 7). Mesures 7-8 : la cadence plus rapide, puis l’accord de fa tenu. Ensuite, sans long silence, la pièce."
  },
  "steps": [
   {
    "id": "cadence",
    "title": "La cadence, en accords",
    "preset": "n2-cadence-fa",
    "mode": "libre",
    "loops": 2,
    "lh": "moi",
    "formula": "basse",
    "bpm": 60,
    "what": "La cadence en fa majeur (la – si♭ – do – fa à la basse : I6 – IV – V7 – I). Ta main gauche joue la basse, ta main droite les accords, soprano fa – fa – mi – fa. Finis sur l’accord de fa, tenu.",
    "why": "Le début et la fin de tout prélude : la tonalité dite en quatre accords.",
    "checks": [
     {
      "k": "bass",
      "min": 0.75
     },
     {
      "k": "final"
     }
    ]
   },
   {
    "id": "figuration",
    "title": "Des accords en figuration",
    "preset": "prelude-fa",
    "mode": "libre",
    "loops": 1,
    "lh": "moi",
    "formula": "arpege",
    "bpm": 56,
    "what": "Chaque accord arpégé d’une main à l’autre : la main gauche commence (la basse, puis l’accord égrené, en brun), la main droite continue vers l’aigu avec les notes de l’accord, en croches. Suis la grille : fa, ré mineur, si♭, do 7…",
    "why": "La figuration fait sonner tout le clavier sans demander d’invention mélodique : c’est par elle que Mortensen fait commencer l’improvisation.",
    "checks": [
     {
      "k": "bass",
      "min": 0.75
     },
     {
      "k": "lhChord",
      "min": 0.75
     },
     {
      "k": "strong",
      "min": 0.8
     },
     {
      "k": "nonstop",
      "bars": 7
     }
    ]
   },
   {
    "id": "complet",
    "title": "Un prélude complet en fa majeur",
    "preset": "prelude-fa12",
    "mode": "libre",
    "loops": 1,
    "lh": "moi",
    "formula": "arpege",
    "bpm": 56,
    "what": "Douze mesures : la cadence (accords), quatre mesures de figuration, la cadence, et l’accord final tenu. Sans t’arrêter.",
    "why": "Les trois étapes enchaînées : c’est le prélude que tu joueras avant ton op. 15.",
    "checks": [
     {
      "k": "bass",
      "min": 0.75
     },
     {
      "k": "lhChord",
      "min": 0.7
     },
     {
      "k": "final"
     },
     {
      "k": "nonstop",
      "bars": 11
     }
    ]
   }
  ]
 },
 {
  "id": "n2-im-octave",
  "level": "n2",
  "title": "La règle de l’octave : un accord pour chaque note de la basse",
  "summary": "Harmoniser une gamme à la basse, en montant et en descendant : la clé de tous les accompagnements.",
  "essentials": [
   "Quand la basse monte ou descend la gamme, chaque degré a <b>son accord type</b> : c’est la règle de l’octave (Campion, 1716).",
   "Les degrés <b>1 et 5</b> portent un accord stable (I, V), le <b>3</b> porte I6 ; les autres portent un <b>accord de passage</b> (le plus souvent une septième de dominante renversée) qui mène au degré suivant.",
   "La main droite bouge le moins possible : <b>notes communes gardées</b>, sensible qui monte, septième qui descend."
  ],
  "model": {
   "abc": "X:1\nM:4/4\nL:1/4\nK:C\n%%score {RH | LH}\nV:RH clef=treble\nV:LH clef=bass\n[V:RH] \"^montée\"[EGc]2 [FGB]2 | [EGc]2 [DAc]2 | [DGB]2 [CFc]2 | [DFG]2 [CEG]2 | \"^descente\"[EGc]2 [DGd]2 | [D^Fc]2 [DGB]2 | [DGB]2 [CGc]2 | [B,FG]2 [CEG]2 |]\n[V:LH] \"_I\"C,,2 \"_V4/3\"D,,2 | \"_I6\"E,,2 \"_ii6/5\"F,,2 | \"_V\"G,,2 \"_IV6\"A,,2 | \"_V6/5\"B,,2 \"_I\"C,2 | \"_I\"C,2 \"_V6\"B,,2 | \"_V4/3 de V\"A,,2 \"_V\"G,,2 | \"_V4/2\"F,,2 \"_I6\"E,,2 | \"_V4/3\"D,,2 \"_I\"C,,2 |]",
   "title": "La règle de l’octave en do majeur",
   "bpm": 60,
   "startBpm": 50,
   "practice": false,
   "caption": "Les voix de la main droite gardent leurs notes communes : sensible qui monte, septième qui descend. En descendant, le fa♯ (sur la, 6e degré) annonce sol : une dominante secondaire."
  },
  "steps": [
   {
    "id": "basse",
    "title": "La basse seule, en disant les degrés",
    "preset": "n2-octave",
    "mode": "libre",
    "loops": 1,
    "lh": "moi",
    "what": "Joue la basse de la règle à la main gauche (do – ré – mi … do, puis la descente), au clic, en disant à voix haute le degré et l’accord (1 : I, 2 : V4/3…).",
    "why": "La basse d’abord : c’est elle qui décide de l’accord. Quand tu la penses en degrés, l’harmonie suit toute seule.",
    "checks": [
     {
      "k": "bass",
      "min": 0.75
     }
    ]
   },
   {
    "id": "soprano",
    "title": "Le soprano en or",
    "preset": "n2-octave",
    "mode": "squelette",
    "loops": 1,
    "what": "L’appli joue la basse ; tu joues les accords à la main droite, avec le soprano en or au-dessus.",
    "why": "Les accords dans la main, en gardant les notes communes : le geste du claviériste qui accompagne.",
    "checks": [
     {
      "k": "targets",
      "min": 0.75
     }
    ]
   },
   {
    "id": "duo",
    "title": "À deux mains, en fa majeur",
    "preset": "n2-octave-fa",
    "mode": "libre",
    "loops": 1,
    "lh": "moi",
    "formula": "basse",
    "bpm": 56,
    "what": "Ta main gauche joue la basse de la règle (fa – sol – la … fa, puis la descente, en brun), ta main droite une mélodie en noires au-dessus : deux voix, comme un duo. En fa majeur, la tonalité de ton op. 15.",
    "why": "La basse et la mélodie dans tes deux mains : c’est la charpente de tout accompagnement, et le premier pas vers la réalisation d’une basse chiffrée.",
    "checks": [
     {
      "k": "bass",
      "min": 0.75
     },
     {
      "k": "strong",
      "min": 0.7
     },
     {
      "k": "rhythm",
      "v": "noires"
     }
    ]
   }
  ]
 },
 {
  "id": "n2-im-romanesca",
  "level": "n2",
  "title": "Les schémas (1) : ouvrir et répondre",
  "summary": "Des phrases toutes faites que les compositeurs combinaient comme des mots : trois ouvertures (Romanesca, Do-Ré-Mi, Meyer) et une réponse (Prinner).",
  "essentials": [
   "Un <b>schéma</b> est une petite phrase toute faite : une basse, une mélodie, quelques accords, que tous les compositeurs connaissaient.",
   "Pour <b>ouvrir</b> : la <b>Romanesca</b> (basse do – si – la – sol, mélodie mi – ré – do – si, à la dixième), le <b>Do-Ré-Mi</b> (mélodie do – ré – mi sur la basse do – si – do), le <b>Meyer</b>.",
   "Pour <b>répondre</b> : le <b>Prinner</b>, basse fa – mi – ré – do, mélodie la – sol – fa – mi, qui redescend vers la tonique."
  ],
  "model": {
   "abc": "X:1\nM:4/4\nL:1/4\nK:C\n%%score {RH | LH}\nV:RH clef=treble\nV:LH clef=bass\n[V:RH] \"^Romanesca\"[Ge]2 [Gd]2 | [Ec]2 [EB]2 | \"^Prinner\"[CA]2 [CG]2 | [B,F]2 [CE]2 | \"^cadence\"[CG]2 [DF]2 | [B,F]2 [CE]2 |]\n[V:LH] \"_I\"C2 \"_V6\"B,2 | \"_vi\"A,2 \"_iii6\"G,2 | \"_IV\"F,2 \"_I6\"E,2 | \"_V4/3\"D,2 \"_I\"C,2 | \"_I6\"E,2 \"_ii6\"F,2 | \"_V7\"G,2 \"_I\"C,2 |]",
   "title": "Romanesca, Prinner, cadence (do majeur)",
   "bpm": 60,
   "startBpm": 50,
   "practice": false,
   "caption": "La basse descend une octave entière, de do à do. Le soprano suit la basse à la dixième (mi sur do, ré sur si…) : le moyen le plus sûr d’improviser une mélodie qui sonne."
  },
  "steps": [
   {
    "id": "duo",
    "title": "Le duo à la dixième",
    "preset": "n2-romanesca",
    "mode": "squelette",
    "loops": 1,
    "lh": "moi",
    "what": "Joue la basse (main gauche) et le soprano en or (main droite), sans les voix du milieu : les deux mains descendent ensemble, à la dixième.",
    "why": "Le schéma tient en deux voix : basse et soprano. Le reste n’est que du remplissage.",
    "checks": [
     {
      "k": "bass",
      "min": 0.75
     },
     {
      "k": "targets",
      "min": 0.75
     }
    ]
   },
   {
    "id": "soprano",
    "title": "Le soprano sur les accords",
    "preset": "n2-romanesca",
    "mode": "squelette",
    "gold": "memo",
    "loops": 1,
    "what": "L’appli joue les accords ; pose le soprano en or au premier temps de chaque mesure.",
    "why": "Tu entends maintenant le schéma complet, harmonies comprises, sous ta ligne.",
    "checks": [
     {
      "k": "targets",
      "min": 0.75
     }
    ]
   },
   {
    "id": "dialogue",
    "title": "Dialogue : l’appli ouvre, tu réponds par le Prinner",
    "preset": "n2-roma-prinner",
    "mode": "qr",
    "qr": {
     "variant": "schema",
     "bars": 4,
     "count": 6
    },
    "what": "L’appli joue une Romanesca (quatre mesures, son soprano mi – ré – do – si, orné) ; tu réponds sur les quatre suivantes par le Prinner : la – sol – fa – mi au premier temps de chaque mesure, orné si tu veux. Trois fois.",
    "why": "Les schémas sont des mots qu’on échange : l’un ouvre, l’autre répond. Les élèves napolitains dialoguaient ainsi au clavier avec leur maître.",
    "checks": [
     {
      "k": "answers",
      "min": 2,
      "of": 3
     }
    ]
   }
  ]
 },
 {
  "id": "n2-im-schemas",
  "level": "n2",
  "title": "Les schémas (2) : la marche, Monte et Fonte",
  "summary": "Deux schémas qui font avancer la musique : le Monte monte d’un degré, la Fonte redescend. Avec eux et les ouvertures, une phrase entière de seize mesures.",
  "essentials": [
   "<b>Monte</b> (la montée) : « dominante → accord », repris un degré plus haut (do 7 → fa, puis ré 7 → sol).",
   "<b>Fonte</b> (la fontaine) : l’inverse, un degré plus bas (la 7 → ré mineur, puis sol 7 → do).",
   "Dans chaque paire, la <b>septième</b> descend et la <b>sensible</b> monte : c’est ce qui tire la musique vers l’accord suivant. Le même motif, recopié à chaque étage : c’est une <b>marche</b>."
  ],
  "model": {
   "abc": "X:1\nM:4/4\nL:1/4\nK:C\n%%score {RH | LH}\nV:RH clef=treble\nV:LH clef=bass\n[V:RH] \"^Monte\"[C_B]2 [CA]2 | [Dc]2 [DB]2 | \"^Fonte\"[A,G]2 [A,F]2 | [G,F]2 [G,E]2 |]\n[V:LH] \"_V6/5 de IV\"E,2 \"_IV\"F,2 | \"_V6/5 de V\"^F,2 \"_V\"G,2 | \"_V6/5 de ii\"^C,2 \"_ii\"D,2 | \"_V6/5\"B,,2 \"_I\"C,2 |]",
   "title": "Monte, puis Fonte (do majeur)",
   "bpm": 60,
   "startBpm": 50,
   "practice": false,
   "caption": "Monte : do 7/mi → fa, puis ré 7/fa♯ → sol, un ton plus haut. Fonte : la 7/do♯ → ré mineur, puis sol 7/si → do, un ton plus bas. Chaque septième (si♭, do, sol, fa) descend d’un degré et chaque sensible (mi, fa♯, do♯, si) monte."
  },
  "steps": [
   {
    "id": "monte",
    "title": "Le Monte : le même motif, un degré plus haut",
    "preset": "n2-monte-fonte",
    "mode": "libre",
    "loops": 1,
    "what": "Invente un motif sur les deux premières mesures (do 7 → fa), et rejoue-le <b>un ton plus haut</b> sur les deux suivantes (ré 7 → sol) : même rythme, même dessin.",
    "why": "C’est la répétition qui fait la marche : l’oreille reconnaît le motif et suit sa montée.",
    "checks": [
     {
      "k": "sequence",
      "from": 1,
      "len": 2,
      "reps": 1,
      "dir": 1
     }
    ]
   },
   {
    "id": "fonte",
    "title": "La Fonte : un degré plus bas",
    "preset": "n2-monte-fonte",
    "mode": "libre",
    "loops": 1,
    "what": "Sur les mesures 5-6 (la 7 → ré mineur), un motif ; sur les mesures 7-8 (sol 7 → do), le même, <b>un ton plus bas</b>.",
    "why": "La marche descendante détend : elle prépare la cadence.",
    "checks": [
     {
      "k": "sequence",
      "from": 5,
      "len": 2,
      "reps": 1,
      "dir": -1
     }
    ]
   },
   {
    "id": "dialogue",
    "title": "Dialogue : l’appli joue le modèle, tu fais la marche",
    "preset": "n2-monte-fonte",
    "mode": "qr",
    "qr": {
     "variant": "sequence",
     "dirs": {
      "2": 1,
      "6": -1
     }
    },
    "what": "L’appli joue un motif sur les deux premières mesures du Monte ; tu le rejoues un ton plus haut sur les deux suivantes. Puis elle joue un motif sur la Fonte, et tu le rejoues un ton plus bas.",
    "why": "La marche se fait à deux : le modèle, puis sa copie. Recopier un motif entendu à une autre hauteur entraîne l’oreille autant que les doigts.",
    "checks": [
     {
      "k": "answers",
      "min": 3
     }
    ]
   }
  ]
 },
 {
  "id": "n2-im1",
  "level": "n2",
  "title": "Orner comme Chopin",
  "summary": "Chopin varie ses propres thèmes quand ils reviennent : mêmes harmonies, mêmes notes d’appui, autre chemin entre elles. On l’observe, puis on fait pareil, un ornement à la fois.",
  "essentials": [
   "Quand un thème revient, Chopin le <b>varie</b> : mêmes harmonies, mêmes <b>notes d’appui</b>, mais le chemin entre elles change.",
   "Ses outils : <b>broderie</b> (simple, double ou chromatique), <b>appoggiature</b>, <b>déplacement d’octave</b>, <b>fioriture</b> (groupe rapide de 5, 7, 11 notes…).",
   "Les ornements sont <b>plus légers</b> que les notes qu’ils ornent, et la <b>main gauche ne ralentit pas</b> : c’est elle qui garde le temps."
  ],
  "model": {
   "abc": "X:1\nM:4/4\nL:1/16\nK:Fmin\n%%score {RH | LH}\nV:RH clef=treble\nV:LH clef=bass\n[V:RH] \"^thème (m. 3-4)\"c4 f4 e4 d4 | c3 =B c3 {/e}d c8 ||\n[V:LH] .F,,4 .[A,CF]4 .G,,4 .[E,B,E]4 | .A,,4 .[CA]4 .=E,,4 .[B,CG]4 ||\n[V:RH] \"^reprise variée (m. 75-76)\"c4 (3:2:3=e2 g2 f2 (3:2:3_e2 E2 B2 (3:2:3c2 e2 d2 | (3:2:3c2 C2 E2 (3:2:3A2 =B2 d2 c8 |]\n[V:LH] .F,,4 .[A,CF]4 .G,,4 .[E,B,E]4 | .A,,4 .[E,A,C]4 .=E,,4 .[B,CG]4 |]",
   "title": "Op. 55 n° 1 : le thème (m. 3-4), puis sa reprise (m. 75-76)",
   "bpm": 56,
   "startBpm": 46,
   "practice": false,
   "pedal": [
    0,
    2,
    4,
    6,
    8,
    10,
    12,
    14
   ],
   "pedalUp": [
    1.3333333333333333,
    5.333333333333333,
    7.333333333333333,
    9.333333333333334,
    11.666666666666666,
    13.333333333333334
   ],
   "pedalEnd": 16,
   "caption": "Mêmes accords, mêmes notes d’appui : do, fa, mi♭, ré♭, puis do. À la reprise, chaque temps devient un triolet : double broderie autour de fa (mi♮ – sol – fa) et de ré♭ (do – mi♭ – ré♭), sauts d’octave (mi♭5 – mi♭4, do5 – do4), puis si♮ et ré♭ qui encadrent le do final."
  },
  "steps": [
   {
    "id": "broderie",
    "title": "Une broderie, simple ou chromatique",
    "preset": "n2-orner",
    "mode": "squelette",
    "loops": 2,
    "what": "Autour des notes en or, des broderies : la note, sa voisine (un demi-ton dessous, comme Chopin), la note.",
    "why": "L’ornement le plus simple : la note vit sans être quittée.",
    "checks": [
     {
      "k": "targets",
      "min": 0.75
     },
     {
      "k": "figure",
      "f": "broderie",
      "min": 2
     }
    ],
    "before": "joue deux fois les notes d’appui seules (do, fa, do, la♭), en valeurs longues : ce sont elles que tu vas orner."
   },
   {
    "id": "appoggiature",
    "title": "L’appoggiature qui retarde",
    "preset": "n2-orner",
    "mode": "squelette",
    "gold": "memo",
    "loops": 2,
    "what": "Retarde certaines notes en or : joue d’abord la note du dessus sur le temps, puis la note en or (sol → fa, comme à la mesure 1 de la mélodie ornée). Au moins deux fois.",
    "why": "La note visée arrive en retard : l’attente devient expressive.",
    "checks": [
     {
      "k": "figure",
      "f": "appoggiature",
      "min": 2
     },
     {
      "k": "nonstop",
      "bars": 7
     }
    ]
   },
   {
    "id": "fioriture",
    "title": "La fioriture",
    "preset": "n2-orner",
    "mode": "squelette",
    "gold": "memo",
    "loops": 2,
    "what": "Avant une note en or, une fioriture : cinq à sept notes rapides, d’un seul geste, qui retombent pile sur la note. La main gauche ne t’attend pas.",
    "why": "L’ornement le plus libre de Chopin, et le plus exigeant : il doit tenir dans le temps.",
    "checks": [
     {
      "k": "figure",
      "f": "fioriture",
      "min": 1
     },
     {
      "k": "targets",
      "min": 0.6
     }
    ]
   }
  ]
 },
 {
  "id": "n2-im2",
  "level": "n2",
  "title": "Style 3 : l’élégie et la marche par quintes",
  "summary": "De grandes vagues d’arpèges sur deux octaves, une mélodie lente qui monte vers un sommet, et la marche : un modèle recopié un degré plus bas.",
  "essentials": [
   "Main gauche de l’élégie : des <b>vagues d’arpèges en triolets</b>, de la basse jusqu’à deux octaves plus haut ; une pédale par accord.",
   "La <b>marche</b> : un modèle de deux mesures, <b>recopié un degré plus bas</b>, deux fois, sur les accords de la marche par quintes.",
   "C’est la répétition qui fait la marche : on ne varie qu’ensuite, et on en sort par une <b>cadence</b>."
  ],
  "model": {
   "abc": "X:1\nM:4/4\nL:1/8\nK:Dm\n%%score {RH | LH}\nV:RH clef=treble\nV:LH clef=bass\n[V:RH] \"^modèle\"d2 f2 a4 | g4 d4 | \"^un degré plus bas\"c2 e2 g4 | f4 c4 | \"^encore plus bas\"B2 d2 f4 | e4 B4 | \"^cadence\"A2 ^c2 e2 g2 | f2 e2 d4 |]\n[V:LH] \"_i\"(3D,,A,,D, (3F,DF, (3D,A,,D, (3F,D,A,, | \"_iv\"(3G,,D,G, (3B,GB, (3G,D,G, (3B,G,D, | \"_VII\"(3C,,G,,C, (3E,CE, (3C,G,,C, (3E,C,G,, | \"_III\"(3F,,C,F, (3A,FA, (3F,C,F, (3A,F,C, | \"_VI\"(3B,,,F,,B,, (3D,B,D, (3B,,F,,B,, (3D,B,,F,, | \"_ii°\"(3E,,B,,E, (3G,EG, (3E,B,,E, (3G,E,B,, | \"_V7\"(3A,,,E,,G,, (3^C,G,C, (3G,,E,,G,, (3C,G,,E,, | \"_i\"(3D,,A,,D, (3F,DF, (3D,A,,D, (3F,D,A,, |]",
   "title": "Marche par quintes en élégie (ré mineur)",
   "bpm": 54,
   "startBpm": 46,
   "pedal": [
    0,
    4,
    8,
    12,
    16,
    20,
    24,
    28
   ],
   "pedalEnd": 32,
   "variants": [
    {
     "label": "Écouter"
    },
    {
     "label": "Phrasé",
     "dyn": {
      "rh": [
       [
        0,
        0.95
       ],
       [
        4,
        1.08
       ],
       [
        8,
        0.92
       ],
       [
        12,
        1
       ],
       [
        16,
        0.86
       ],
       [
        20,
        0.94
       ],
       [
        24,
        0.84
       ],
       [
        27,
        1.06
       ],
       [
        28,
        0.95
       ],
       [
        32,
        0.72
       ]
      ],
      "lh": [
       [
        0,
        0.75
       ],
       [
        16,
        0.68
       ],
       [
        27,
        0.78
       ],
       [
        32,
        0.6
       ]
      ]
     },
     "tempoMap": [
      [
       0,
       1
      ],
      [
       7.5,
       0.94
      ],
      [
       8,
       1
      ],
      [
       15.5,
       0.94
      ],
      [
       16,
       1
      ],
      [
       23.5,
       0.94
      ],
      [
       24,
       1
      ],
      [
       27,
       0.97
      ],
      [
       30,
       0.85
      ],
      [
       32,
       0.7
      ]
     ]
    }
   ],
   "caption": "Le modèle (mesures 1-2) : un arpège qui monte (ré – fa – la), puis un soupir (la → sol). Il est recopié un degré plus bas (do – mi – sol, fa), puis encore (si♭ – ré – fa, mi). En mesure 7, on quitte le modèle : la septième sol descend sur fa, la sensible do♯ mène à ré. Version phrasée : chaque reprise un peu plus douce, puis un élan vers la cadence."
  },
  "steps": [
   {
    "id": "or",
    "title": "Le modèle et ses reprises en or",
    "preset": "n2-marche-elegie",
    "mode": "squelette",
    "loops": 1,
    "what": "Main gauche par l’appli. Les notes en or donnent le modèle (ré – sol) puis ses reprises (do – fa, si♭ – mi) : pose-les au premier temps.",
    "why": "Le squelette de la marche : deux notes par modèle, qui descendent d’un degré à chaque reprise.",
    "checks": [
     {
      "k": "targets",
      "min": 0.75
     }
    ]
   },
   {
    "id": "dialogue",
    "title": "Dialogue : l’appli joue le modèle, tu fais la reprise",
    "preset": "n2-marche-elegie",
    "mode": "qr",
    "qr": {
     "variant": "sequence",
     "dirs": {
      "2": -1
     }
    },
    "what": "L’appli joue un modèle sur les mesures 1-2 ; tu le recopies un degré plus bas sur les mesures 3-4. Puis elle joue la deuxième reprise, et tu conclus sur la cadence (do♯ – ré).",
    "why": "La marche à deux voix : entendre le modèle, puis le reproduire plus bas, c’est exactement ce que l’oreille doit faire dans une élégie.",
    "checks": [
     {
      "k": "answers",
      "min": 3
     }
    ]
   },
   {
    "id": "deux-mains",
    "title": "L’élégie à deux mains, vague simplifiée",
    "preset": "elegie-re",
    "mode": "libre",
    "loops": 1,
    "hands": true,
    "formula": "arpege",
    "bpm": 50,
    "what": "Ta main gauche fait une vague simplifiée (la basse, puis l’accord égrené sous le do central), ta main droite chante au-dessus une mélodie lente qui monte vers son sommet. Trois étapes : l’appli joue tout, puis la basse seule, puis le clic seul.",
    "why": "La vague complète couvre deux octaves : trop large pour commencer. La version simplifiée garde l’essentiel (la basse, l’harmonie, le mouvement) et te laisse chanter.",
    "checks": [
     {
      "k": "strong",
      "min": 0.7
     },
     {
      "k": "nonstop",
      "bars": 7
     }
    ],
    "before": "nouvelle grille : la basse descend (ré – do – si♭ – la). Écoute-la une fois et chante une mélodie lente qui monte vers la mesure 6, puis retombe."
   }
  ]
 },
 {
  "id": "n2-im4",
  "level": "n2",
  "title": "Style 4 : le prélude de Chopin",
  "summary": "Le Prélude op. 28 n° 4 : une mélodie presque immobile, des accords qui glissent par demi-tons. Improviser en tenant une note pendant que l’harmonie change sous elle.",
  "essentials": [
   "À chaque changement d’accord, <b>une seule voix</b> de la main gauche descend, le plus souvent d’un <b>demi-ton</b> : l’harmonie glisse, sans saut.",
   "La mélodie reste presque <b>immobile</b> : la même note change de couleur avec chaque accord, tantôt calme, tantôt tendue.",
   "Pour improviser dans ce style : <b>tenir</b> une note tant qu’elle sonne, et ne bouger que d’un degré quand l’accord la rend dure."
  ],
  "model": {
   "abc": "X:1\nM:2/2\nL:1/16\nK:Em\n%%score {RH | LH}\n%%barnumbers 1\n%%setbarnb 0\nV:RH clef=treble\nV:LH clef=bass\n[V:RH] \"^Largo\"!p!B,3 \"^espressivo\"B | B12 c4 | B12 c4 | B12 c4 |\n[V:LH] z4 | [G,B,E]2 [G,B,E]2 [G,B,E]2 [G,B,E]2 [G,B,E]2 [G,B,E]2 [G,B,E]2 [G,B,E]2 | [F,A,E]2 [F,A,E]2 [F,A,E]2 [F,A,E]2 [F,A,_E]2 [F,A,E]2 [F,A,E]2 [F,A,E]2 | [=F,A,_E]2 [F,A,E]2 [F,A,E]2 [F,A,E]2 [F,A,D]2 [F,A,D]2 [F,^G,D]2 [F,G,D]2 |\n[V:RH] B12 _B4 | A12 B4 | A12 B4 |\n[V:LH] [E,^G,D]2 [E,G,D]2 [E,G,D]2 [E,G,D]2 [E,=G,D]2 [E,G,D]2 [E,G,^C]2 [E,G,C]2 | [E,G,C]2 [E,G,C]2 [E,G,C]2 [E,G,C]2 [E,F,C]2 [E,F,C]2 [E,F,C]2 [E,F,C]2 | [E,F,C]2 [E,F,C]2 [E,F,C]2 [E,F,C]2 [^D,F,C]2 [D,F,C]2 [D,F,C]2 [D,F,C]2 |\n[V:RH] A12 B3 A | A12 !>!^G4- | G4 A2 B2 d2 c2 E2 A2 |\n[V:LH] [D,F,C]2 [D,F,C]2 [D,F,C]2 [D,F,C]2 [D,F,C]2 [D,F,C]2 [D,F,C]2 [D,F,C]2 | [D,=F,C]2 [D,F,C]2 [D,F,C]2 [D,F,C]2 [D,F,B,]2 [D,F,B,]2 [D,F,B,]2 [D,F,B,]2 | [C,E,B,]2 [C,E,B,]2 [C,E,A,]2 [C,E,A,]2 [C,E,A,]2 [C,E,A,]2 [C,E,A,]2 [C,E,A,]2 |\n[V:RH] F12 A4 | F12 {/B}A4 | G2 F2 !>!C2 B,2 ^D2 F2 (3:2:3d2 c2 B2 |]\n[V:LH] [B,,E,A,]2 [B,,E,A,]2 [B,,^D,A,]2 [B,,D,A,]2 [C,E,A,]2 [C,E,A,]2 [C,E,A,]2 [C,E,A,]2 | [B,,^D,A,]2 [B,,D,A,]2 [B,,D,A,]2 [B,,D,A,]2 [C,E,A,]2 [C,E,A,]2 [C,E,A,]2 [C,E,A,]2 | [B,,^D,A,]4 z4 z8 |]",
   "title": "Prélude op. 28 n° 4, mesures 1 à 12",
   "qpm": 54,
   "startBpm": 22,
   "pedal": [
    1,
    5,
    7,
    9,
    11,
    12,
    13,
    15,
    16,
    17,
    19,
    21,
    23,
    25,
    29,
    31,
    33,
    34,
    37,
    38,
    39,
    41,
    43,
    45
   ],
   "pedalEnd": 49,
   "caption": "Suis une voix de la main gauche : le mi du haut descend (mi – mi♭ – ré – do♯ – do – si…), puis celle du milieu, puis la basse. La mélodie, elle, tient son si, qui change de rôle à chaque accord. Mesure 1 : quinte de mi mineur, calme. Mesure 3 : partie d’une sixte augmentée fa – la – si – mi♭, très tendue. Deux temps plus tard : fondamentale de si – ré – fa – la. Mesure 12 : la demi-cadence sur si 7, puis le silence."
  },
  "steps": [
   {
    "id": "tenir",
    "title": "Tenir la note de Chopin",
    "preset": "prelude-mi",
    "mode": "squelette",
    "loops": 1,
    "what": "Une note en or par mesure (si, si, si, si, la…) : tiens-la toute la mesure. Écoute-la changer de couleur sous les accords.",
    "why": "Avant d’ajouter quoi que ce soit, entendre ce que fait l’harmonie à une note immobile.",
    "checks": [
     {
      "k": "targets",
      "min": 0.75
     },
     {
      "k": "density",
      "max": 2
     }
    ]
   },
   {
    "id": "main-gauche",
    "title": "Les accords de Chopin à la main gauche",
    "preset": "prelude-mi",
    "mode": "libre",
    "loops": 1,
    "lh": "moi",
    "formula": "plaque",
    "bpm": 44,
    "what": "Joue toi-même les accords de la main gauche, plaqués et tenus, une octave plus bas que chez Chopin (en brun). À chaque changement, une seule voix descend d’un demi-ton : cherche laquelle avant de jouer. Chante la mélodie (si…) au-dessus.",
    "why": "Simplifier, c’est garder l’essentiel : trois voix qui glissent, sans les croches répétées. Les jouer toi-même, c’est entendre de l’intérieur ce que fait Chopin.",
    "checks": [
     {
      "k": "lhChord",
      "min": 0.75
     },
     {
      "k": "lhLead",
      "max": 3
     }
    ]
   },
   {
    "id": "deux-mains",
    "title": "La note tenue sur tes accords",
    "preset": "prelude-mi",
    "mode": "squelette",
    "gold": "memo",
    "loops": 1,
    "lh": "moi",
    "formula": "plaque",
    "bpm": 44,
    "what": "Les deux mains : tes accords à gauche, la note de Chopin à droite (si, si, si, si, la…), tenue tant qu’elle sonne. De mémoire : écoute d’abord le squelette.",
    "why": "Tenir une note pendant que l’autre main change l’harmonie sous elle : c’est tout le prélude.",
    "checks": [
     {
      "k": "targets",
      "min": 0.7
     },
     {
      "k": "lhChord",
      "min": 0.75
     }
    ]
   }
  ]
 },
 {
  "id": "n2-im3",
  "level": "n2",
  "title": "La forme ABA, comme ton nocturne",
  "summary": "Deux caractères, un retour : la forme de l’op. 15 n° 1 (cantabile en fa majeur, con fuoco en fa mineur, retour du chant), improvisée.",
  "essentials": [
   "La forme ABA : un <b>thème</b> (A), un <b>contraste</b> (B), le <b>retour</b> du thème (A′), souvent orné.",
   "Le contraste change <b>plusieurs choses à la fois</b> : le mode, le registre, le rythme, le toucher (op. 15 : chant calme en fa majeur, puis tempête en fa mineur).",
   "Fa majeur et fa mineur ont la <b>même dominante</b> (do 7) : le retour se fait par elle, sensible mi♮ qui monte vers fa."
  ],
  "model": {
   "abc": "X:1\nM:4/4\nL:1/8\nK:Fmin\n%%score {RH | LH}\nV:RH clef=treble\nV:LH clef=bass\n[V:RH] \"^la♭ majeur : I\"[Ace]8 | \"^fa mineur : V\"[Gc=e]4 \"^V7\"[GBe]4 | \"^i\"[FAf]8 |]\n[V:LH] A,,8 | C,8 | F,,8 |]",
   "title": "De la♭ majeur vers fa mineur",
   "bpm": 56,
   "practice": false,
   "pedal": [
    0,
    4,
    6,
    8
   ],
   "pedalEnd": 12
  },
  "steps": [
   {
    "id": "chant",
    "title": "Le chant de A, sur les harmonies de Chopin",
    "preset": "n2-op15-A",
    "mode": "libre",
    "loops": 1,
    "bpm": 54,
    "what": "Huit mesures de A sur les vraies harmonies des mesures 1 à 8 de ton op. 15 (un accord par temps quand l’harmonie change) : un chant <b>lié</b>, sans hâte, dans le médium. Chaque note tenue jusqu’à la suivante.",
    "why": "Le caractère de A d’abord, seul : c’est lui que B va contredire, et que le retour va retrouver.",
    "checks": [
     {
      "k": "legato",
      "min": 0.7
     },
     {
      "k": "strong",
      "min": 0.7
     }
    ]
   },
   {
    "id": "contraste",
    "title": "A, puis B : le contraste",
    "preset": "n2-aba-op15",
    "mode": "libre",
    "loops": 1,
    "what": "La forme entière : A comme à l’exercice précédent, puis B (fa mineur, la main gauche s’agite) en changeant <b>au moins deux choses</b> : registre, nombre de notes, nuance, toucher.",
    "why": "Deux caractères opposés : c’est le cœur de la forme.",
    "checks": [
     {
      "k": "contrast",
      "a": [
       1,
       8
      ],
      "b": [
       9,
       16
      ]
     }
    ]
   },
   {
    "id": "forme",
    "title": "Toute la forme, sans t’arrêter",
    "preset": "n2-aba-op15",
    "mode": "libre",
    "loops": 1,
    "what": "Les 21 mesures d’une traite : A, B, la mesure de do 7, A′. Puis « Réécouter » : entend-on trois parties, et le retour ?",
    "why": "Tout ce que tu as travaillé, dans une seule improvisation construite.",
    "checks": [
     {
      "k": "nonstop",
      "bars": 20
     },
     {
      "k": "contrast",
      "a": [
       1,
       8
      ],
      "b": [
       9,
       16
      ]
     },
     {
      "k": "ret",
      "a": 1,
      "r": 18
     }
    ]
   }
  ]
 }
];
