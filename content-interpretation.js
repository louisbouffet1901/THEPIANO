// V11.4 — L'interprétation en fiches courtes (8). Fichier généré par outils/interp_v11.mjs à partir des
// leçons d'interprétation de la V10.2 (n1-interpretation.js, n2-interpretation.js) : mêmes identifiants ; les analyses
// des deux nocturnes (n1-i4, n2-i4) ne sont pas reprises. Partitions et analyseurs repris tels quels ; consignes
// raccourcies. Ne pas modifier à la main.
export default [
 {
  "id": "n1-i1",
  "level": "n1",
  "title": "La phrase : départ, sommet, arrivée",
  "summary": "Une phrase musicale se construit comme une phrase parlée : elle part, va quelque part, et conclut.",
  "key": [
   "Une phrase a un <b>départ</b>, une <b>direction</b>, un <b>sommet</b> et une <b>arrivée</b>, suivie d’une respiration.",
   "Le sommet se repère : note la plus aiguë ou la plus longue, dissonance la plus forte, moment juste avant la cadence.",
   "Une dissonance s’appuie et sa résolution se pose ; la note d’arrivée est plus douce que celle qui la précède."
  ],
  "demo": {
   "kind": "score",
   "cfg": {
    "abc": "X:1\nM:4/4\nL:1/16\nK:Fmin\n%%score {RH | LH}\n%%barnumbers 1\n%%setbarnb 0\nV:RH clef=treble\nV:LH clef=bass\n[V:RH] !>(!(c4-!>)! | !p!c4 f4 e4 d4 | c3=B c3d c8- | c4) (f4 e4 d4 | c3=B c3{/e}d c8) |]\n[V:LH] z4 | .F,,4 .[A,CF]4 .G,,4 .[E,B,E]4 | .A,,4 .[CA]4 .=E,,4 .[B,CG]4 | .F,,4 .[A,CF]4 .G,,4 .[E,B,E]4 | .A,,4 .[CA]4 .=E,,4 .[B,CG]4 |]",
    "title": "Mesures 1 à 4 : plat ou phrasé",
    "bpm": 56,
    "variants": [
     {
      "label": "Plat",
      "flat": true,
      "dyn": null
     },
     {
      "label": "Phrasé",
      "dyn": {
       "rh": [
        [
         0,
         0.8
        ],
        [
         2,
         1.16
        ],
        [
         3,
         1.05
        ],
        [
         4,
         0.95
        ],
        [
         5,
         0.86
        ],
        [
         6,
         0.78
        ],
        [
         8,
         0.8
        ],
        [
         10,
         1.08
        ],
        [
         11,
         1
        ],
        [
         13,
         0.84
        ],
        [
         16,
         0.72
        ]
       ],
       "lh": [
        [
         0,
         0.9
        ],
        [
         8,
         0.82
        ],
        [
         9,
         0.9
        ],
        [
         16,
         0.75
        ]
       ]
      }
     }
    ],
    "caption": "Même tempo, mêmes notes. Dans la version phrasée, chaque note a un rôle : la levée prépare, le fa culmine, la descente se détend, la deuxième phrase reprend un peu moins fort.",
    "practice": false,
    "analysis": false
   }
  },
  "ex": [
   {
    "title": "Trouver les sommets",
    "steps": [
     "<b>Chante</b> la mélodie des mesures 1 à 8 (op. 55), à voix haute ou dans ta tête : où respires-tu ?",
     "Au crayon, marque le sommet de chaque phrase : la note la plus aiguë ou la plus longue, la dissonance la plus forte, ou le moment juste avant la cadence.",
     "Main droite seule en exagérant : sommets très forts, arrivées très douces. Puis la même forme, plus discrète, avec la main gauche."
    ]
   },
   {
    "title": "Je vérifie",
    "checklist": {
     "id": "n1-i1-check",
     "items": [
      "Chaque phrase a un sommet que je peux montrer sur la partition.",
      "Les notes d’arrivée sont plus douces que celles qui les précèdent.",
      "Les broderies (si♮, ré♭ autour de do) sont plus légères que do.",
      "La reprise de la mesure 3 n’est pas une copie de la mesure 1."
     ]
    }
   }
  ],
  "tip": null,
  "more": {
   "title": "Quelques règles utiles",
   "html": "<ul><li><b>Une note longue décroît</b> : la note suivante en tient compte.</li><li><b>Deux notes répétées ne sont jamais identiques</b> : la seconde va vers la suivante, ou se retire.</li><li><b>Une dissonance s’appuie, sa résolution se pose.</b></li><li><b>On ne finit pas une phrase en frappant</b> : la note d’arrivée est plus douce que celle d’avant.</li><li><b>On respire</b> entre deux phrases, comme un chanteur.</li><li><b>Une répétition n’est pas une copie</b> : la deuxième fois, change quelque chose.</li></ul>"
  },
  "goal": "tu as marqué le sommet de chaque phrase des mesures 1 à 24, et à l’enregistrement on entend où va chaque phrase.",
  "short": "La phrase"
 },
 {
  "id": "n1-i2",
  "level": "n1",
  "title": "Chanter au piano : le bel canto chopinien",
  "summary": "Le piano ne tient pas les notes : il faut écouter chaque son jusqu’au bout et en tenir compte.",
  "key": [
   "Le piano ne tient pas le son : on <b>écoute chaque note jusqu’au bout</b> et on attaque la suivante au niveau où la précédente est arrivée.",
   "Au-dessus (ou au milieu) d’un <b>accompagnement arpégé</b>, la mélodie domine : arpèges légers et égaux, mélodie portée par le poids du bras.",
   "Les ornements sont des <b>vocalises</b>, et l’on <b>respire</b> entre les phrases, comme une chanteuse."
  ],
  "demo": {
   "kind": "score",
   "cfg": {
    "abc": "X:1\nM:4/4\nL:1/16\nK:Fmin\n%%score {RH | LH}\n%%barnumbers 1\n%%setbarnb 0\nV:RH clef=treble\nV:LH clef=bass\n[V:RH] !>(!(c4-!>)! | !p!c4 f4 e4 d4 | c3=B c3d c8- | c4) (f4 e4 d4 | c3=B c3{/e}d c8) |]\n[V:LH] z4 | .F,,4 .[A,CF]4 .G,,4 .[E,B,E]4 | .A,,4 .[CA]4 .=E,,4 .[B,CG]4 | .F,,4 .[A,CF]4 .G,,4 .[E,B,E]4 | .A,,4 .[CA]4 .=E,,4 .[B,CG]4 |]",
    "title": "Mesures 2-3 : la longue note do et la reprise sur fa",
    "bpm": 56,
    "variants": [
     {
      "label": "Reprise trop forte",
      "dyn": {
       "rh": [
        [
         0,
         0.9
        ],
        [
         9.9,
         0.9
        ],
        [
         10,
         1.4
        ],
        [
         11,
         1.15
        ],
        [
         16,
         0.9
        ]
       ]
      }
     },
     {
      "label": "Reprise au niveau du son",
      "dyn": {
       "rh": [
        [
         0,
         0.9
        ],
        [
         2,
         1.12
        ],
        [
         5,
         0.86
        ],
        [
         9.9,
         0.8
        ],
        [
         10,
         0.8
        ],
        [
         11,
         0.92
        ],
        [
         12,
         0.88
        ],
        [
         16,
         0.75
        ]
       ]
      }
     }
    ],
    "caption": "Écoute surtout le passage entre le do tenu (fin de la mesure 2) et le fa de la mesure 3.",
    "practice": false,
    "analysis": false
   }
  },
  "ex": [
   {
    "title": "La note tenue",
    "steps": [
     "Joue une blanche pointée <i>mf</i> et écoute-la décroître.",
     "Quand tu ne l’entends presque plus, joue la note voisine <b>exactement à ce niveau</b>. En montant, puis en descendant.",
     "Puis deux blanches liées : la ligne doit sembler ne faire qu’un son."
    ]
   },
   {
    "title": "Chanter au-dessus des arpèges",
    "steps": [
     "Arpèges légers et égaux, les doigts près des touches ; seule la basse a un peu de poids.",
     "Chaque note longue de la mélodie reçoit le poids du bras ; écoute-la décroître au-dessus des arpèges.",
     "Une pédale par harmonie, changée juste après la basse. Puis vérifie au piano : la mélodie au moins 12 de vélocité au-dessus."
    ],
    "score": {
     "abc": "X:1\nM:3/4\nL:1/8\nK:Em\n%%score {RH | LH}\nV:RH clef=treble\nV:LH clef=bass\n[V:RH] B4 G2 | c3 B A2 | G2 B2 e2 | f4 ^d2 | g3 f e2 | d2 c2 A2 | B3 A F2 | E6 |]\n[V:LH] \"_i\"E,, B,, E, G, B, G, | \"_iv\"A,, E, A, C E C | \"_i\"E,, B,, E, G, B, G, | \"_V\"B,,, F,, B,, ^D, F, D, | \"_VI\"C,, G,, C, E, G, E, | \"_iv\"A,,, E,, A,, C, E, C, | \"_V7\"B,,, F,, A,, ^D, F, D, | \"_i\"E,, B,, E, G, B, G, |]",
     "title": "La mélodie au-dessus d’une main gauche en arpèges",
     "bpm": 63,
     "startBpm": 52,
     "pedal": [
      0,
      3,
      6,
      9,
      12,
      15,
      18,
      21
     ],
     "pedalEnd": 24,
     "variants": [
      {
       "label": "Tout au même niveau",
       "balance": {
        "rh": 1,
        "lh": 1.05
       }
      },
      {
       "label": "Mélodie en avant",
       "balance": {
        "rh": 1.18,
        "lh": 0.62
       }
      }
     ],
     "caption": "Même texte, deux équilibres : écoute la mélodie flotter au-dessus des arpèges dans le second.",
     "practice": false,
     "analysis": false
    },
    "check": {
     "mode": "balance",
     "title": "Analyseur — mélodie et arpèges",
     "target": 12,
     "help": "Joue la romance ci-dessus mains ensemble (ou un passage de ta pièce à grands arpèges). Objectif : la mélodie au moins 12 de vélocité au-dessus de l’accompagnement."
    }
   }
  ],
  "tip": null,
  "more": null,
  "goal": "à l’analyseur « Équilibre », la mélodie de la romance dépasse l’arpège d’au moins 12 de vélocité, et à l’écoute aucune note longue ne « casse » la ligne.",
  "short": "Chanter au piano"
 },
 {
  "id": "n1-i3",
  "level": "n1",
  "title": "Le rubato : la main gauche garde le temps",
  "summary": "Le rubato « vole » du temps pour le rendre : une main droite libre sur une main gauche qui ne bronche pas.",
  "key": [
   "Chez Chopin, <b>la main gauche garde le temps</b>, comme un chef d’orchestre ; la <b>main droite respire</b> : elle s’attarde, puis rattrape.",
   "Le temps « volé » est <b>rendu</b> : les deux mains se retrouvent aux temps forts.",
   "On le <b>mesure</b> : main gauche stable (± 6 % ou moins), main droite décalée par moments, retrouvailles aux premiers temps."
  ],
  "demo": {
   "kind": "score",
   "cfg": {
    "abc": "X:1\nM:4/4\nL:1/16\nK:Fmin\n%%score {RH | LH}\n%%barnumbers 1\n%%setbarnb 0\nV:RH clef=treble\nV:LH clef=bass\n[V:RH] !>(!(c4-!>)! | !p!c4 f4 e4 d4 | c3=B c3d c8- | c4) (f4 e4 d4 | c3=B c3{/e}d c8) |]\n[V:LH] z4 | .F,,4 .[A,CF]4 .G,,4 .[E,B,E]4 | .A,,4 .[CA]4 .=E,,4 .[B,CG]4 | .F,,4 .[A,CF]4 .G,,4 .[E,B,E]4 | .A,,4 .[CA]4 .=E,,4 .[B,CG]4 |]",
    "title": "Mesures 1 à 4",
    "bpm": 56,
    "pedal": [
     1,
     3,
     5,
     7,
     9,
     11,
     13,
     15
    ],
    "pedalEnd": 17,
    "variants": [
     {
      "label": "Strict",
      "tempoMap": null,
      "rhShift": null
     },
     {
      "label": "Rubato de la mélodie",
      "rhShift": [
       [
        0,
        0
       ],
       [
        1.9,
        0
       ],
       [
        2,
        70
       ],
       [
        3,
        35
       ],
       [
        4,
        0
       ],
       [
        5,
        25
       ],
       [
        5.75,
        85
       ],
       [
        6,
        30
       ],
       [
        7,
        0
       ],
       [
        9.9,
        0
       ],
       [
        10,
        80
       ],
       [
        11,
        40
       ],
       [
        12,
        0
       ],
       [
        13,
        25
       ],
       [
        13.75,
        85
       ],
       [
        14,
        30
       ],
       [
        15,
        0
       ]
      ]
     },
     {
      "label": "Rubato de la phrase",
      "tempoMap": [
       [
        0,
        1
       ],
       [
        2,
        1.05
       ],
       [
        5,
        1
       ],
       [
        7,
        0.86
       ],
       [
        8.6,
        0.9
       ],
       [
        9,
        1
       ],
       [
        10,
        1.05
       ],
       [
        13,
        1
       ],
       [
        15,
        0.84
       ],
       [
        17,
        0.78
       ]
      ]
     }
    ],
    "caption": "Dans la deuxième version, seule la main droite bouge (le fa arrive un peu tard, le si♮ s’attarde) ; la main gauche est identique à la version stricte.",
    "practice": false,
    "analysis": false
   }
  },
  "ex": [
   {
    "title": "Le chef d’orchestre",
    "steps": [
     "Main gauche seule avec le métronome à ♩ = 56, mesures 1 à 8 (op. 55).",
     "Ajoute la main droite, métronome toujours en marche : la main gauche reste avec le clic ; la main droite peut s’attarder sur le fa ou sur le si♮, puis rattrape avant le temps suivant.",
     "Coupe le métronome et garde la même sensation. Enregistre-toi : la main gauche doit rester stable."
    ],
    "metro": {
     "bpm": 56,
     "beats": 4
    }
   }
  ],
  "tip": {
   "kind": "warn",
   "title": "Ce que le rubato n’est pas",
   "html": "<ul><li>Ce n’est pas jouer plus lentement : le temps volé est rendu.</li><li>Ce n’est pas ralentir à chaque fin de mesure : un tic qui devient vite pénible.</li><li>Ce n’est pas une liberté de la main gauche : si la basse flotte, tout flotte.</li></ul>"
  },
  "more": null,
  "goal": "métronome coupé, ta main gauche reste stable pendant que la main droite s’attarde puis rattrape : à l’enregistrement, on entend une pulsation régulière sous une mélodie qui respire.",
  "short": "Le rubato"
 },
 {
  "id": "n1-i5",
  "level": "n1",
  "title": "Écouter les grands interprètes",
  "summary": "L’écoute comparée, un outil de travail : mesurer, comparer, choisir.",
  "key": [
   "Écouter <b>plusieurs versions</b>, partition en main, avec des questions précises : tempo, équilibre, pédale, rubato, caractère.",
   "<b>Mesurer</b> plutôt que s’en remettre à l’impression : « Taper le tempo » donne le tempo de chaque version.",
   "Le but n’est pas de copier mais de <b>choisir</b> : essayer au piano ce qui t’a convaincu."
  ],
  "demo": null,
  "ex": [
   {
    "title": "La méthode",
    "steps": [
     "Choisis deux versions très différentes (les liens « Écouter » de chaque pièce).",
     "Un passage précis, partition en main : le thème, le Più mosso, la coda…",
     "Note trois observations concrètes par version, puis essaie au piano ce qui t’a convaincu. Le but n’est pas de copier : c’est de choisir."
    ]
   },
   {
    "title": "Les questions à se poser",
    "checklist": {
     "id": "n1-i5-q",
     "title": "Pour chaque version",
     "items": [
      "<b>Tempo du thème</b> : combien à la noire ? Le tempo est-il stable ?",
      "<b>Main gauche</b> : détachée, ou liée par la pédale ? Basses appuyées ou discrètes ?",
      "<b>Rubato</b> : dans la mélodie seulement, ou dans toute la phrase ? Où s’attarde l’interprète ?",
      "<b>La sixte napolitaine</b> (mesure 6) : est-elle soulignée ?",
      "<b>Le Più mosso</b> : combien plus vite ? Plutôt dramatique ou plutôt fluide ?",
      "<b>La coda</b> : tempo des triolets, accélération vers l’aigu (mesures 89-96), sonorité du choral."
     ]
    }
   }
  ],
  "tip": {
   "kind": "tip",
   "title": "Mesurer le tempo",
   "html": "<p>Ouvre le métronome et utilise « Taper le tempo » sur les noires du thème pendant l’écoute : tu obtiens le tempo de chaque version. Les écarts sont souvent étonnants.</p>"
  },
  "more": null,
  "goal": "tu as noté trois différences concrètes entre deux versions du thème et de la coda, et situé ton propre enregistrement.",
  "short": "Écouter les grands interprètes"
 },
 {
  "id": "n2-i1",
  "level": "n2",
  "title": "Le contraste : deux mondes dans une pièce",
  "summary": "Quand tout change d’une section à l’autre : construire deux caractères opposés, et les relier.",
  "key": [
   "Un contraste réussi change <b>presque tout</b> à la fois : mode, tempo, nuances, registre, texture, toucher.",
   "L’Andante et le Con fuoco de l’op. 15 sont deux personnages : un chant intime, un orage.",
   "Les <b>transitions</b> se préparent : le silence de la mesure 24 fait partie de la musique."
  ],
  "demo": {
   "kind": "score",
   "cfg": {
    "abc": "X:1\nM:3/4\nL:1/16\nK:F\n%%barnumbers 1\n%%setbarnb 17\n%%score {RH | (LH1 LH2 LH3)}\nV:RH clef=treble\nV:LH1 clef=bass stem=up\nV:LH2 clef=bass stem=up\nV:LH3 clef=bass stem=down\n[V:RH] (b8 a4 | g4 {ag^fg}a4 =f4 | c4) (g4- g3f | f4) (!>!d'4 (8:2:8\"^dolciss.\"e2f2e2d2e2g2f2d2 |\n[V:LH1] _D4 x4 D4 | ^C4 =C4 =B,4 | x4 F4 E4 | F4 x4 D4 |\n[V:LH2] (3G,2B,2B,2 (3G,2B,2B,2 (3_G,2A,2A,2 | (3G,2A,2A,2 (3^F,2A,2A,2 (3=F,2G,2G,2 | (3C,2C2C2 (3B,2C2C2 (3B,2C2C2 | (3A,2C2C2 (3=B,,2_A,2A,2 (3F,2A,2A,2 |\n[V:LH3] _E,8 E,4 | _E,4 D,4 D,4 | x4 G,4 x4 | F,4 x8 |\n[V:RH] c4) (g4- g3f | f8 e4 | d4 e4 c4 | d4 e4) Hz4 |]\n[V:LH1] x4 F4 E4 | F4 F4 E4 | D4 E4 C4 | D4 E4 Hz4 |]\n[V:LH2] (3C,,2.C2.C2 (3B,2C2C2 (3B,2C2C2 | (3A,2C2C2 (3A,2C2C2 (3A,2C2C2 | (3A,2B,2B,2 (3G,2B,2B,2 (3G,2B,2B,2 | G,2B,2 G,2B,2 x4 |]\n[V:LH3] x4 G,4 x4 | F,12- | F,12 | F,4 F,4 x4 |]",
    "title": "La fin de l’Andante (mesures 17 à 24)",
    "bpm": 69,
    "startBpm": 60,
    "caption": "Le thème revient à la mesure 22… et s’arrête net sur le point d’orgue.",
    "practice": false,
    "analysis": false
   }
  },
  "ex": [
   {
    "title": "La rupture (op. 15, m. 24 → 25)",
    "steps": [
     "Le silence avec point d’orgue fait partie de la musique ; pendant ce silence, la main droite prend déjà sa position.",
     "Joue les mesures 21 à 24, compte le silence, attaque la mesure 25 ; varie la durée du silence : laquelle est la plus juste ?",
     "Joue la mesure 25 en <i>p</i>, puis normalement : entends-tu ce qui manque ?"
    ],
    "score": {
     "abc": "X:1\nM:3/4\nL:1/16\nK:Fmin\n%%barnumbers 1\n%%setbarnb 25\n%%score {RH | (LH1 LH2)}\nV:RH clef=treble\nV:LH1 clef=bass stem=up\nV:LH2 clef=bass stem=down\n[V:RH] \"^Con fuoco\"!f!(6:4:6([A,F][CA][A,F][CA][A,F][CA] (6:4:6[A,F][CA][A,F][CA][A,F][CA] (6:4:6[A,F][CA][A,F][CA][A,F][CA] | (6:4:6[B,F][DA][B,F][DA][B,F][DA] (6:4:6[B,F][DA][B,F][DA][B,F][DA] (6:4:6[B,F][DA][B,F][DA][B,F][DA]) |\n[V:LH1] (6:4:6(C,=B,,C,D,C,B,, (6:4:6C,_B,,A,,G,,F,,=E,, (6:4:6F,,_E,,D,,C,,B,,,A,,, | (6:4:7F,,,D,,F,,B,,D, z/!>!F,/) !>!F,4 z4 |\n[V:LH2] F,,4 x8 | x12 |\n[V:RH] (6:4:6([B,G][FB][B,G][FB][B,G][FB] (6:4:6[B,G][FB][B,G][FB][B,G][FB] (6:4:6[B,G][FB][B,G][FB][B,G][FB] | (6:4:6[B,_G][EB][B,G][EB][B,G][EB] (6:4:6[B,G][EB][B,G][EB][B,G][EB] (6:4:6[=A,G][E=A][A,G][EA][A,G][EA]) |]\n[V:LH1] (6:4:6(D,C,D,E,D,C, (6:4:6D,C,B,,=A,,B,,_A,, (6:4:6G,,F,,E,,D,,C,,B,,, | (6:4:7F,,,_G,,C,E,_G, z/!>!C/) !>!C4 z4 |]\n[V:LH2] F,,4 x8 | x12 |]",
     "title": "L’entrée du Con fuoco (mesures 25 à 28)",
     "bpm": 84,
     "startBpm": 60,
     "practice": false,
     "analysis": false
    }
   },
   {
    "title": "La dissolution (m. 45 → 49), puis je vérifie",
    "steps": [
     "<i>Rall. e calando</i> : ralentis peu à peu, diminue.",
     "Change de toucher avant même la première note de l’Andante (<i>sotto voce</i>) : le retour sonne comme un souvenir."
    ],
    "checklist": {
     "id": "n2-i1-check",
     "items": [
      "Les deux sections ont chacune leur toucher, pas seulement leur tempo.",
      "Le silence de la mesure 24 est tenu et préparé.",
      "La transition des mesures 45 à 48 ralentit et diminue progressivement.",
      "La reprise (mesure 49) est plus intime que le début."
     ]
    }
   }
  ],
  "tip": {
   "kind": "warn",
   "title": "Le piège des tempos extrêmes",
   "html": "<p>Un Andante qui traîne perd son chant ; un Con fuoco trop rapide rend les sextolets confus. Le contraste vient du caractère — toucher, nuance, registre — bien plus que de l’écart de tempo.</p>"
  },
  "more": {
   "title": "Ce qui change d’un monde à l’autre",
   "html": "<table class=\"tech-table\"><thead><tr><th></th><th>Andante (m. 1 à 24)</th><th>Con fuoco (m. 25 à 48)</th></tr></thead><tbody><tr><td>Mode</td><td>fa majeur</td><td>fa mineur</td></tr><tr><td>Tempo</td><td>♩ = 69</td><td>♩ = 84</td></tr><tr><td>Nuances</td><td><i>p</i>, <i>dolcissimo</i></td><td><i>f</i>, <i>fz</i>, jusqu’au <i>ff</i></td></tr><tr><td>Registre</td><td>le médium</td><td>tout le clavier</td></tr><tr><td>Texture</td><td>mélodie accompagnée</td><td>doubles notes, traits, octaves</td></tr><tr><td>Toucher</td><td>legato, poids léger</td><td>rotation, poids du bras</td></tr><tr><td>Caractère</td><td>un chant intime</td><td>« avec feu », tourmenté</td></tr></tbody></table>"
  },
  "goal": "à l’enregistrement, on entend deux caractères opposés et deux transitions maîtrisées (mesures 24-25 et 48-49).",
  "short": "Le contraste"
 },
 {
  "id": "n2-i2",
  "level": "n2",
  "title": "L’harmonie guide l’expression",
  "summary": "Les bonnes nuances ne se décident pas au hasard : la plupart se lisent dans l’harmonie.",
  "key": [
   "La <b>dissonance appuie</b>, la résolution s’efface.",
   "Plus l’harmonie s’éloigne de la tonique, plus la tension monte ; le retour à la tonique détend.",
   "Un accord inattendu (emprunt, cadence rompue, modulation) se <b>colore</b> : plus doux, avec un léger temps de plus."
  ],
  "demo": {
   "kind": "score",
   "cfg": {
    "abc": "X:1\nM:3/4\nL:1/16\nK:F\n%%barnumbers 1\n%%setbarnb 0\n%%score {RH | (LH1 LH2 LH3)}\nV:RH clef=treble\nV:LH1 clef=bass stem=up\nV:LH2 clef=bass stem=up\nV:LH3 clef=bass stem=down\n[V:RH] (c4 | f8 e4 | d4 e4 c4) |\n[V:LH1] z4 | F4 F4 E4 | D4 E4 C4 |\n[V:LH2] x4 | (3A,2C2C2 (3A,2C2C2 (3A,2C2C2 | (3A,2B,2B,2 (3G,2B,2B,2 (3G,2B,2B,2 |\n[V:LH3] x4 | F,12 | F,12 |\n[V:RH] (d3e f4 g4 | a12) | (g4 a3g (3g2f2e2 |\n[V:LH1] D4 E4 C4 | C4 ^C4 D4 | =B,4 _B,4 B,4 |\n[V:LH2] (3G,2B,2B,2 (3G,2B,2B,2 (3G,2B,2B,2 | (3F,2A,2A,2 (3G,2A,2A,2 (3F,2A,2A,2 | (3F,2G,2G,2 (3F,2G,2G,2 (3E,2G,2G,2 |\n[V:LH3] F,12 | F,4 E,4 D,4 | D,4 _D,4 C,4 |\n[V:RH] f6 e2 (3d2e2f2) | (e8 (3e2d2A2 | =B8) !p!(3:2:3(c2d3c) |]\n[V:LH1] A,4 A,4 A,4 | ^G,4 A,4 x4 | x4 E4 E4 |]\n[V:LH2] (3E,2F,2F,2 (3D,2F,2F,2 (3D,2F,2F,2 | (3D,2E,2E,2 (3C,2E,2E,2 (3[F,,=B,,A,]2D,2D,2 | (3[E,,=B,,^G,]2=B,2B,2 (3G,2B,2B,2 (3_B,2C2C2 |]\n[V:LH3] C,4 =B,,8 | =B,,4 A,,4 x4 | x8 G,4 |]",
    "title": "Mesures 1 à 8 : deux interprétations",
    "bpm": 66,
    "startBpm": 60,
    "variants": [
     {
      "label": "Nuances plates",
      "flat": true
     },
     {
      "label": "Phrasé guidé par l’harmonie",
      "dyn": {
       "rh": [
        [
         0,
         0.88
        ],
        [
         7,
         1
        ],
        [
         10,
         1.12
        ],
        [
         13,
         1.15
        ],
        [
         14,
         0.97
        ],
        [
         15,
         1.02
        ],
        [
         16,
         0.95
        ],
        [
         18,
         1
        ],
        [
         19,
         0.98
        ],
        [
         22,
         1.08
        ],
        [
         23.8,
         1
        ],
        [
         24,
         0.76
        ],
        [
         25,
         0.76
        ]
       ],
       "lh": [
        [
         0,
         0.9
        ],
        [
         7,
         1
        ],
        [
         10,
         1.08
        ],
        [
         13,
         1.1
        ],
        [
         14,
         0.95
        ],
        [
         15,
         1
        ],
        [
         16,
         0.94
        ],
        [
         19,
         0.96
        ],
        [
         22,
         1.04
        ],
        [
         24,
         0.8
        ],
        [
         25,
         0.8
        ]
       ]
      },
      "tempoMap": [
       [
        0,
        1
       ],
       [
        7,
        1.02
       ],
       [
        10,
        1.04
       ],
       [
        13.5,
        1
       ],
       [
        14,
        0.93
       ],
       [
        15,
        1
       ],
       [
        19,
        1
       ],
       [
        22,
        0.92
       ],
       [
        24,
        0.86
       ],
       [
        25,
        0.95
       ]
      ]
     }
    ],
    "caption": "La seconde version suit les trois règles : montée vers la mesure 5, ombre sur le ré♭, détente à la fin. Les écarts sont petits ; c’est leur cohérence qui compte.",
    "practice": false,
    "analysis": false
   }
  },
  "ex": [
   {
    "title": "Lire la tension (op. 15, m. 1 à 8)",
    "steps": [
     "Joue la basse seule des mesures 1 à 9 et chante la mélodie : où la basse bouge-t-elle ? où se repose-t-elle ?",
     "Les accords en blocs (une harmonie par temps), en exagérant les trois règles.",
     "Le texte complet, l’intention gardée mais à moitié moins marquée."
    ]
   }
  ],
  "tip": {
   "kind": "tip",
   "title": "Ne pas tout souligner",
   "html": "<p>Si chaque accord reçoit une intention, plus rien ne ressort. Choisis par phrase un ou deux moments harmoniques forts — ici le ré♭ de la mesure 5 — et laisse le reste couler.</p>"
  },
  "more": {
   "title": "L’exemple des mesures 1 à 8",
   "html": "<ul><li><b>Mesures 1 à 3</b> : tout repose sur la basse fa ; pas de poussée.</li><li><b>Mesures 4 et 5</b> : la basse se met à descendre, les dominantes secondaires poussent vers l’avant : léger crescendo.</li><li><b>Mesure 5, 2e temps</b> : le ré♭ de la basse, emprunté à fa mineur, est la première ombre de la pièce : adoucis, prends un instant.</li><li><b>Mesures 7 et 8</b> : <i>poco cresc. e ritenuto</i>, la phrase s’élargit vers le si♮, puis repart <i>p dolcissimo</i>.</li></ul>"
  },
  "goal": "tu as annoté tensions et détentes des mesures 1 à 8 de l’op. 15, et ton phrasé les suit à l’enregistrement.",
  "short": "L’harmonie guide l’expression"
 },
 {
  "id": "n2-i3",
  "level": "n2",
  "title": "Les ornements chopiniens",
  "summary": "Des vocalises écrites : les jouer comme une voix qui chante, sur le temps et sans raideur.",
  "key": [
   "Les ornements de Chopin sont des <b>vocalises</b> : souples, chantés, jamais mécaniques.",
   "Les petites notes commencent <b>sur le temps</b>, avec la basse.",
   "Une fioriture n’a que deux <b>points de rencontre</b> avec la main gauche, le départ et l’arrivée ; la main gauche ne ralentit pas."
  ],
  "demo": {
   "kind": "diagram",
   "name": "meeting",
   "opts": {
    "n": 8,
    "beats": 1,
    "lhPer": 3,
    "caption": "Mesure 20 : huit notes contre un temps de triolets. Départ et arrivée avec la main gauche ; entre les deux, la main droite est libre."
   },
   "caption": "Une fioriture n’a que deux points de rencontre avec la main gauche : le départ et l’arrivée."
  },
  "ex": [
   {
    "title": "Les petites notes, sur le temps",
    "steps": [
     "Les petites notes commencent <b>sur le temps</b>, avec la basse ; la note principale arrive un peu après.",
     "Exemple : le groupe la – sol – fa♯ – sol de la mesure 18 (op. 15) part avec le 2e temps de la main gauche."
    ],
    "score": {
     "abc": "X:1\nM:3/4\nL:1/16\nK:F\n%%barnumbers 1\n%%setbarnb 17\n%%score {RH | (LH1 LH2 LH3)}\nV:RH clef=treble\nV:LH1 clef=bass stem=up\nV:LH2 clef=bass stem=up\nV:LH3 clef=bass stem=down\n[V:RH] (b8 a4 | g4 {ag^fg}a4 =f4 | c4) (g4- g3f | f4) (!>!d'4 (8:2:8\"^dolciss.\"e2f2e2d2e2g2f2d2 |\n[V:LH1] _D4 x4 D4 | ^C4 =C4 =B,4 | x4 F4 E4 | F4 x4 D4 |\n[V:LH2] (3G,2B,2B,2 (3G,2B,2B,2 (3_G,2A,2A,2 | (3G,2A,2A,2 (3^F,2A,2A,2 (3=F,2G,2G,2 | (3C,2C2C2 (3B,2C2C2 (3B,2C2C2 | (3A,2C2C2 (3=B,,2_A,2A,2 (3F,2A,2A,2 |\n[V:LH3] _E,8 E,4 | _E,4 D,4 D,4 | x4 G,4 x4 | F,4 x8 |\n[V:RH] c4) (g4- g3f | f8 e4 | d4 e4 c4 | d4 e4) Hz4 |]\n[V:LH1] x4 F4 E4 | F4 F4 E4 | D4 E4 C4 | D4 E4 Hz4 |]\n[V:LH2] (3C,,2.C2.C2 (3B,2C2C2 (3B,2C2C2 | (3A,2C2C2 (3A,2C2C2 (3A,2C2C2 | (3A,2B,2B,2 (3G,2B,2B,2 (3G,2B,2B,2 | G,2B,2 G,2B,2 x4 |]\n[V:LH3] x4 G,4 x4 | F,12- | F,12 | F,4 F,4 x4 |]",
     "title": "Op. 15 n° 1, mesures 17 à 24",
     "bpm": 66,
     "startBpm": 50,
     "caption": "Mesure 18 : le groupe de petites notes, sur le temps. Mesure 20 : la fioriture de huit notes, <i>dolcissimo</i>.",
     "practice": false,
     "analysis": false
    }
   },
   {
    "title": "Une fioriture en quatre temps",
    "steps": [
     "<b>Le squelette</b> : la mélodie sans l’ornement, pour savoir d’où il part et où il arrive.",
     "<b>Le rythme exact</b>, lentement, sans chercher à aligner le milieu avec la main gauche.",
     "<b>Les points de rencontre</b> : seuls le départ et l’arrivée tombent avec la main gauche, qui ne ralentit pas.",
     "<b>La liberté</b> : retiens un peu au départ, accélère au milieu, ralentis vers l’arrivée."
    ],
    "score": {
     "abc": "X:1\nM:3/4\nL:1/16\nK:F\n%%barnumbers 1\n%%setbarnb 53\n%%score {RH | (LH1 LH2 LH3)}\nV:RH clef=treble\nV:LH1 clef=bass stem=up\nV:LH2 clef=bass stem=up\nV:LH3 clef=bass stem=down\n[V:RH] (g4 a3g (3g2f2e2 | f6 e2 (7:4:7ded^cdef | e6) !>!(e2- (3e2d2A2) |]\n[V:LH1] =B,4 _B,4 B,4 | A,4 A,4 A,4 | ^G,4 A,4 x4 |]\n[V:LH2] (3F,2G,2G,2 (3F,2G,2G,2 (3E,2G,2G,2 | (3E,2F,2F,2 (3D,2F,2F,2 (3D,2F,2F,2 | (3D,2E,2E,2 (3C,2E,2E,2 (3[F,,=B,,A,]2D,2D,2 |]\n[V:LH3] D,4 _D,4 C,4 | C,4 =B,,8 | =B,,4 A,,4 x4 |]",
     "title": "Op. 15 n° 1, mesures 53 à 55 : le septolet",
     "bpm": 66,
     "startBpm": 46,
     "caption": "Sept notes dans un temps de la reprise : même méthode. Jouées en douceur, elles semblent une variation improvisée sur le thème du début.",
     "practice": false,
     "analysis": false
    }
   }
  ],
  "tip": {
   "kind": "tip",
   "title": "Dans l’op. 55",
   "html": "<p>Le trille et la fioriture de la mesure 14, le septolet de la mesure 44 : reprends-les avec cette méthode.</p>"
  },
  "more": {
   "title": "Règles de goût",
   "html": "<ul><li>L’ornement est <b>plus doux</b> que la note qu’il orne.</li><li>Il reste <b>legato</b>, lié à la phrase : pas de respiration avant lui.</li><li>La <b>main gauche ne s’arrête pas</b> pour l’attendre.</li><li>Pense <b>vocal</b> : chante-le d’abord ; si tu ne peux pas le chanter avec souplesse, ralentis.</li></ul>"
  },
  "goal": "les fioritures des mesures 20 et 54 sont souples, et la main gauche reste régulière pendant qu’elles se déroulent.",
  "short": "Les ornements"
 },
 {
  "id": "n2-i5",
  "level": "n2",
  "title": "Debussy : le son avant la note",
  "summary": "Après Chopin, une autre façon de faire sonner le piano : couleur, résonance, nuances extrêmes.",
  "key": [
   "Chez Debussy, le <b>son d’ensemble</b> compte plus que la note isolée : couleur et résonance.",
   "Appuyer plutôt que frapper : le doigt part de la touche ; la pulpe du doigt pour les accords doux.",
   "La pédale est une <b>résonance</b> : plus longue, changée partiellement ; le rubato fait respirer toute la texture."
  ],
  "demo": {
   "kind": "score",
   "cfg": {
    "abc": "X:1\nM:9/8\nL:1/8\nK:Db\n%%barnumbers 1\n%%setbarnb 1\n%%score {(RH1 RH2) | LH}\nV:RH1 clef=treble stem=up\nV:RH2 clef=treble stem=down\nV:LH clef=treble\n[V:RH1] \"^Andante très expressif\"z2 ([fa]-[fa]3 [df]3- | [df] [ce] [df] [ce]6- | [ce] [Bd] [ce] (2d f- (2f d- | d [Ac] [Bd] [Ac]6) |]\n[V:RH2] x9 | x9 | x3 B6- | B x8 |]\n[V:LH] !pp!z [FA]2-\"_con sordina\"[FA]6 | [G__B]6-[GB]3 | [FA]6-[FA]3 | [EG]6-[EG]3 |]",
    "title": "Mesures 1 à 4 : avec et sans pédale",
    "bpm": 40,
    "startBpm": 36,
    "variants": [
     {
      "label": "Sans pédale",
      "balance": {
       "rh": 0.62,
       "lh": 0.5
      }
     },
     {
      "label": "Une pédale par mesure",
      "balance": {
       "rh": 0.62,
       "lh": 0.5
      },
      "pedal": [
       0,
       4.5,
       9,
       13.5
      ],
      "pedalEnd": 18
     }
    ],
    "caption": "Avec la pédale, les tierces se prolongent en un halo. Écoute si la mesure précédente « traîne » encore dans la suivante.",
    "practice": false,
    "analysis": false
   }
  },
  "ex": [
   {
    "title": "Le toucher",
    "steps": [
     "<b>Appuyer plutôt que frapper</b> : le doigt part de la touche et l’enfonce lentement.",
     "<b>La pulpe du doigt</b>, un peu plus à plat, pour les accords doux.",
     "<b>Accords égaux d’abord</b>, fondus ; puis la note du haut légèrement en dehors."
    ],
    "score": {
     "abc": "X:1\nM:9/8\nL:1/8\nK:Db\n%%barnumbers 1\n%%setbarnb 15\n%%score {RH | LH1 | LH2}\nV:RH clef=treble\nV:LH1 clef=treble\nV:LH2 clef=bass\n[V:RH] \"^Tempo rubato\"(2z ([fbf']- [fbf'] [ebe'] [ebe'] [ebe'] [dbd'] [dbd'] | [dbd'] [cgbc'] [cgbc'] (2[cgbc'] [dbd'] [Bgb]3) | (2z ([fbf']- [fbf'] [gbg'] [fbf'] [ebe'] [fbf'] [ebe'] | [dbd'] [ebe'] [dbd'] (2[bc'] {e'}[dbd'] [Bgb]3) |]\n[V:LH1] !pp!(2z [FGB]- [FGB] [EGB] [EGB] [EGB] [DGB] [DGB] | [DGB] [CGB] [CGB] (2[CGB] [DGB] [B,DG]3 | (2z [FGB]- [FGB] [GBe] [FGB] [EGB] [FGB] [EGB] | [DGB] [EGB] [DGB] (2[CGB] [DGB] [B,EG]3 |]\n[V:LH2] [E,,,E,,]6 x3 | x9 | [E,,,E,,B,,]6 x3 | x9 |]",
     "title": "Tempo rubato : accords parallèles (mesures 15 à 18)",
     "bpm": 40,
     "startBpm": 34,
     "caption": "Les deux mains jouent des accords qui se déplacent ensemble ; dans la partition, chacun est marqué d’un tiret (<i>tenuto</i>) : appuyé, lié, sans dureté. La basse grave est prolongée par la pédale.",
     "practice": false,
     "analysis": false
    }
   },
   {
    "title": "Je vérifie, dans Clair de lune",
    "checklist": {
     "id": "n2-i5-check",
     "items": [
      "Le pianissimo du début est égal et timbré.",
      "Les accords des mesures 15 à 18 sont fondus, la voix du haut légèrement en dehors.",
      "La pédale prolonge sans brouiller : j’écoute chaque changement.",
      "Les duolets flottent sans perdre la pulsation d’ensemble."
     ]
    }
   }
  ],
  "tip": null,
  "more": {
   "title": "Chopin et Debussy : deux manières de faire sonner le piano",
   "html": "<table class=\"tech-table\"><thead><tr><th></th><th>Chopin</th><th>Debussy</th></tr></thead><tbody><tr><td>Le chant</td><td>une mélodie soliste</td><td>une ligne fondue dans des accords</td></tr><tr><td>L’harmonie</td><td>des tensions qui se résolvent</td><td>des accords choisis pour leur couleur</td></tr><tr><td>La pédale</td><td>changée avec l’harmonie</td><td>plus longue, changements partiels</td></tr><tr><td>Le rubato</td><td>la main droite s’étire</td><td>toute la texture respire</td></tr><tr><td>Les nuances</td><td>du <i>pp</i> au <i>ff</i></td><td>surtout <i>pp</i> et <i>ppp</i></td></tr></tbody></table>"
  },
  "goal": "les accords parallèles de Clair de lune (mesures 15 à 18) sonnent fondus et égaux, la voix du haut légèrement en dehors.",
  "short": "Debussy : le son"
 }
];
