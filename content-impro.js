// V11 « L'essentiel » : les leçons d'improvisation, raccourcies (trois exercices au plus, peu de texte).
// Généré par outils/impro_v11.mjs depuis n1-impro.js et n2-impro.js (V10.2) : mêmes identifiants de leçons et
// d'exercices, la progression est gardée. Les leçons complètes (tous les exercices, « Pourquoi ça marche », écoutes,
// erreurs fréquentes) sont dans l'historique du dépôt (branche sauvegarde-v10.2).
export default [
 {
  "id": "n1-im-lancer",
  "level": "n1",
  "title": "Le motif : improviser avec trois notes",
  "summary": "Une pulsation qui ne s’arrête pas, une petite idée rythmique, des silences, et des touches noires où aucune note n’est fausse.",
  "essentials": [
   "Improviser, c’est inventer <b>sans t’arrêter</b> : la pulsation passe avant la beauté des notes.",
   "Un <b>motif</b> (3 ou 4 notes, un rythme reconnaissable) suffit pour faire de la musique : on le <b>répète</b>, on le <b>déplace</b>, on le <b>varie</b>.",
   "Les <b>silences</b> font partie de la phrase : ils la rendent lisible."
  ],
  "model": {
   "abc": "X:1\nM:4/4\nL:1/8\nK:C\n%%score {RH | LH}\nV:RH clef=treble\nV:LH clef=bass\n[V:RH] \"^motif\"^c2 c2 ^d4 | \"^répété\"^c2 c2 ^d4 | \"^déplacé\"^f2 f2 ^g4 | \"^réponse\"^g2 ^f2 ^d4 | \"^motif\"^c2 c2 ^d4 | \"^varié\"^c c c2 ^d4 | \"^sommet\"^g2 ^a2 g2 ^d2 | \"^fin\"^c2 ^d2 ^f4 |]\n[V:LH] ^F,,2 ^C,2 ^F,2 C,2 | ^F,,2 ^C,2 ^F,2 C,2 | ^F,,2 ^C,2 ^F,2 C,2 | ^F,,2 ^C,2 ^F,2 C,2 | ^F,,2 ^C,2 ^F,2 C,2 | ^F,,2 ^C,2 ^F,2 C,2 | ^F,,2 ^C,2 ^F,2 C,2 | ^F,,2 ^C,2 ^F,2 C,2 |]",
   "title": "Huit mesures avec un seul motif",
   "bpm": 76,
   "practice": false,
   "caption": "Répété (mesure 2), déplacé plus haut (3), retourné en réponse (4), varié en croches (6), poussé vers un sommet (7), conclu sur fa♯, la note « maison » (8)."
  },
  "steps": [
   {
    "id": "motif",
    "title": "Un motif, huit fois",
    "preset": "n1-noires",
    "mode": "libre",
    "loops": 2,
    "what": "Invente un motif d’une mesure (trois ou quatre notes, un rythme simple) et joue-le <b>à chaque mesure</b>, huit fois de suite, en ne changeant que les notes.",
    "why": "Un seul rythme répété suffit à faire de la musique : c’est lui qu’on reconnaît. Ici, une seule chose bouge, les notes.",
    "checks": [
     {
      "k": "scale",
      "min": 0.9
     },
     {
      "k": "motif",
      "min": 6
     },
     {
      "k": "nonstop",
      "bars": 8
     }
    ]
   },
   {
    "id": "silences",
    "title": "Respirer : deux mesures jouées, deux de silence",
    "preset": "n1-noires",
    "mode": "libre",
    "loops": 4,
    "what": "Joue deux mesures, puis laisse deux mesures de silence, et ainsi de suite : le bandeau au-dessus de la grille indique « Joue » ou « Écoute ». Finis chaque phrase sur <b>fa♯</b>.",
    "why": "Savoir <i>quand</i> jouer est une compétence à part entière (Hal Crook) : le silence rend la phrase lisible, et il te laisse le temps de préparer la suivante.",
    "checks": [
     {
      "k": "rests",
      "play": 2,
      "rest": 2
     },
     {
      "k": "phraseEnd",
      "on": "tonic",
      "min": 0.6
     }
    ]
   },
   {
    "id": "ostinato-mg",
    "title": "Ta main gauche tient l’ostinato",
    "preset": "n1-noires",
    "mode": "libre",
    "loops": 4,
    "lh": "moi",
    "formula": "ostinato",
    "what": "L’appli ne joue plus que le clic : ta main gauche joue l’ostinato (fa♯ – do♯ – fa♯ – do♯, une note par temps, les touches brunes), ta main droite improvise sur les touches noires. Écoute d’abord la main gauche (bouton « Écouter la main gauche »), joue-la seule pendant le décompte, puis ajoute une note par mesure à droite, puis ton motif.",
    "why": "Chez Kinney, on apprend d’abord l’accompagnement par cœur, puis on improvise par-dessus : l’ostinato devient automatique, et l’attention va à la main droite. C’est le premier pas vers une improvisation à deux mains.",
    "checks": [
     {
      "k": "bass",
      "min": 0.75,
      "per": 3
     },
     {
      "k": "scale",
      "min": 0.9
     },
     {
      "k": "nonstop",
      "bars": 14
     }
    ]
   }
  ]
 },
 {
  "id": "n1-im-rythme",
  "level": "n1",
  "title": "Question et réponse",
  "summary": "Une phrase se dit en deux temps : une question qui reste en suspens, une réponse qui reprend son rythme et conclut.",
  "essentials": [
   "La <b>question</b> finit sur une note qui n’est pas la tonique : on attend la suite.",
   "La <b>réponse</b> commence avec le même rythme que la question et finit sur la <b>tonique</b>, en valeur longue.",
   "La <b>tonique</b> est la note « maison » de la tonalité : ici <b>la</b>."
  ],
  "model": {
   "abc": "X:1\nM:4/4\nL:1/8\nK:Am\n%%score {RH | LH}\nV:RH clef=treble\nV:LH clef=bass\n[V:RH] \"^question\"A2 c2 d4 | e2 d2 e4 | \"^réponse\"A2 c2 d4 | d2 c2 A4 | \"^question\"e3 d c4 | d3 e g4 | \"^réponse\"e3 d c4 | d3 c A4 |]\n[V:LH] A,,2 E,2 A,2 E,2 | A,,2 E,2 A,2 E,2 | A,,2 E,2 A,2 E,2 | A,,2 E,2 A,2 E,2 | A,,2 E,2 A,2 E,2 | A,,2 E,2 A,2 E,2 | A,,2 E,2 A,2 E,2 | A,,2 E,2 A,2 E,2 |]",
   "title": "Deux questions, deux réponses (la mineur pentatonique)",
   "bpm": 72,
   "practice": false,
   "caption": "Questions : elles finissent sur mi (mesure 2) ou sol (6), on reste en l’air. Réponses : même début, même rythme, et la longue note finale est la. Écoute surtout les mesures 2 et 4."
  },
  "steps": [
   {
    "id": "reponse",
    "title": "Répondre avec le même rythme",
    "preset": "n1-penta-la",
    "mode": "qr",
    "what": "L’appli joue une question de deux mesures ; réponds en <b>reprenant son rythme</b> au début, et finis sur une note stable (la tonique à la fin de la grille).",
    "why": "Le rythme repris fait entendre que ta phrase répond à la sienne ; la fin sur la tonique la conclut.",
    "checks": [
     {
      "k": "answers",
      "min": 3
     }
    ]
   },
   {
    "id": "dessin",
    "title": "Suivre le dessin",
    "preset": "n1-penta-la",
    "mode": "qr",
    "qr": {
     "variant": "contour"
    },
    "what": "Nouvelle consigne pour la réponse : garde le <b>dessin</b> de la question (elle monte, tu montes ; elle descend, tu descends), avec d’autres notes.",
    "why": "Imiter le contour plutôt que le rythme : une deuxième façon de répondre, très utilisée dans les marches et les développements.",
    "checks": [
     {
      "k": "answers",
      "min": 3
     }
    ]
   },
   {
    "id": "deux-roles",
    "title": "Les deux rôles",
    "preset": "n1-penta-la",
    "mode": "libre",
    "loops": 4,
    "what": "Seize mesures en paires de quatre : deux mesures de question (fin sur mi, sol ou do), deux mesures de réponse (même rythme au départ, fin sur la).",
    "why": "Tu fais toi-même ce que faisait l’appli : tu décides où la phrase s’ouvre et où elle se ferme.",
    "checks": [
     {
      "k": "qa",
      "min": 0.75
     },
     {
      "k": "nonstop",
      "bars": 14
     }
    ]
   }
  ]
 },
 {
  "id": "n1-im-5notes",
  "level": "n1",
  "title": "Les notes de l’accord",
  "summary": "Première harmonie : sur chaque temps fort, une note de l’accord. C’est ce qui fait « tenir » une mélodie.",
  "essentials": [
   "Un <b>accord</b>, c’est trois ou quatre notes qui sonnent ensemble ; la <b>grille</b> dit quel accord dure chaque mesure.",
   "Sur les <b>temps forts</b> (1 et 3 à quatre temps), joue une note de l’accord : la mélodie tient debout.",
   "Au changement d’accord, va vers la note du nouvel accord <b>la plus proche</b> : la ligne devient chantante."
  ],
  "model": {
   "abc": "X:1\nM:4/4\nL:1/8\nK:C\n%%score {RH | LH}\nV:RH clef=treble\nV:LH clef=bass\n[V:RH] \"^squelette : une note de l’accord par mesure\"e8 | f8 | d8 | c8 | \"^habillé : le squelette reste au 1er temps\"e4 g2 e2 | f4 a2 f2 | d2 f2 B4 | c8 |]\n[V:LH] \"_I\"C,2 [G,CE]2 G,,2 [G,CE]2 | \"_IV\"F,,2 [F,A,C]2 C,,2 [F,A,C]2 | \"_V7\"G,,2 [F,G,B,D]2 D,,2 [F,G,B,D]2 | \"_I\"C,2 [G,CE]2 G,,2 [G,CE]2 | \"_I\"C,2 [G,CE]2 G,,2 [G,CE]2 | \"_IV\"F,,2 [F,A,C]2 C,,2 [F,A,C]2 | \"_V7\"G,,2 [F,G,B,D]2 D,,2 [F,G,B,D]2 | \"_I\"C,2 [G,CE]2 G,,2 [G,CE]2 |]",
   "title": "Do majeur : I – IV – V7 – I, deux fois",
   "bpm": 72,
   "startBpm": 60,
   "caption": "Mesures 1 à 4 : le <b>squelette</b>, une note de l’accord par mesure (mi, fa, ré, do), chacune voisine de la précédente. Mesures 5 à 8 : le même squelette au premier temps, d’autres notes de l’accord sur les autres temps."
  },
  "steps": [
   {
    "id": "longues",
    "title": "Le squelette : une note par mesure",
    "preset": "n1-IIVVI",
    "mode": "libre",
    "loops": 2,
    "what": "Une seule note par mesure (une ronde, ou deux blanches), une note de l’accord, la plus proche de la précédente. Écoute comme elle se fond dans l’accord.",
    "why": "Le squelette donne la direction ; c’est lui que l’oreille suit sous les ornements. On le pose d’abord seul.",
    "checks": [
     {
      "k": "rhythm",
      "v": "longues"
     },
     {
      "k": "strong",
      "min": 0.8
     },
     {
      "k": "stepwise",
      "max": 4,
      "min": 0.6
     }
    ]
   },
   {
    "id": "noires",
    "title": "Une note par temps",
    "preset": "n1-IIVVI",
    "mode": "libre",
    "loops": 2,
    "what": "Garde ton squelette au premier temps ; sur les autres temps, d’autres notes du même accord (un arpège), en noires.",
    "why": "Uniquement des notes de l’accord : rien ne peut sonner faux. C’est le terrain sûr d’où partiront les ornements.",
    "checks": [
     {
      "k": "rhythm",
      "v": "noires"
     },
     {
      "k": "strong",
      "min": 0.7
     }
    ]
   },
   {
    "id": "deux-mains",
    "title": "À deux mains : tu joues les accords",
    "preset": "n1-IIVVI",
    "mode": "libre",
    "loops": 2,
    "hands": true,
    "formula": "basse-accord",
    "bpm": 60,
    "what": "Trois étapes, de plus en plus seul. D’abord l’appli joue la main gauche que tu joueras : la basse au 1er et au 3e temps, l’accord au 2e et au 4e. Puis elle ne joue plus que la basse : ta main gauche joue l’accord. Enfin il ne reste que le clic. Main droite : le squelette, une note de l’accord par mesure.",
    "why": "Un pianiste qui improvise fait lui-même l’harmonie. Les accords sont joués serrés, au plus près les uns des autres (do – mi – sol, do – fa – la, si – fa – sol) : la main bouge à peine. La leçon suivante, « Ta main gauche », en fait le tour.",
    "tip": "Main gauche seule d’abord, au clic, jusqu’à ce qu’elle tourne sans y penser ; puis ajoute la main droite, très simple.",
    "checks": [
     {
      "k": "strong",
      "min": 0.7
     },
     {
      "k": "rhythm",
      "v": "longues"
     }
    ]
   }
  ]
 },
 {
  "id": "n1-im-mg",
  "level": "n1",
  "title": "Ta main gauche : les accords au plus près",
  "summary": "Des accords serrés sous le do central, enchaînés au plus près, puis la formule basse et accord sous une mélodie.",
  "essentials": [
   "À la main gauche, l’accord se joue <b>serré</b>, sous le do central : trois notes voisines, saisies d’un seul geste.",
   "D’un accord au suivant, prends la position <b>la plus proche</b> (un renversement) : do – mi – sol, do – fa – la, si – fa – sol. Les notes communes restent, les autres bougent d’un pas.",
   "Une formule suffit pour commencer : <b>basse et accord</b> (la basse sur les temps 1 et 3, l’accord sur les temps 2 et 4). La valse et l’arpège viennent avec les cycles de tes 15 minutes."
  ],
  "model": {
   "abc": "X:1\nM:4/4\nL:1/4\nK:C\n%%score {RH | LH}\nV:RH clef=treble\nV:LH clef=bass\n[V:RH] \"^à l’état fondamental : la main saute\"z4 | z4 | z4 | z4 | \"^au plus près : la main reste en place\"z4 | z4 | z4 | z4 |]\n[V:LH] \"_I\"[C,E,G,]4 | \"_IV\"[F,A,C]4 | \"_V7\"[G,B,DF]4 | \"_I\"[C,E,G,]4 | \"_I\"[C,E,G,]4 | \"_IV\"[C,F,A,]4 | \"_V7\"[B,,F,G,]4 | \"_I\"[C,E,G,]4 |]",
   "title": "Les mêmes accords, sautés puis au plus près",
   "bpm": 60,
   "practice": false,
   "hands": false,
   "caption": "Mesures 1 à 4 : chaque accord à l’état fondamental, la main saute d’une position à l’autre. Mesures 5 à 8 : la position la plus proche, la main reste en place et les voix bougent d’un pas. À l’oreille aussi, la seconde version est plus liée."
  },
  "steps": [
   {
    "id": "plaque",
    "title": "Les accords plaqués, au plus près",
    "preset": "n1-IIVVI",
    "mode": "libre",
    "loops": 2,
    "lh": "moi",
    "formula": "plaque",
    "bpm": 60,
    "what": "Main gauche seule : un accord par mesure, plaqué au premier temps et tenu, dans la position la plus proche (do – mi – sol, do – fa – la, si – fa – sol, do – mi – sol). Regarde la case « Suivant » et prépare l’accord pendant le dernier temps.",
    "why": "Le chemin le plus court entre les accords : les doigts gardent les notes communes et ne bougent que d’un pas. C’est ce qui rend une main gauche sûre, et rapide plus tard.",
    "checks": [
     {
      "k": "lhChord",
      "min": 0.75
     },
     {
      "k": "lhLead",
      "max": 5
     }
    ]
   },
   {
    "id": "basse-accord",
    "title": "Basse et accord",
    "preset": "n1-IIVVI",
    "mode": "libre",
    "loops": 2,
    "lh": "moi",
    "formula": "basse-accord",
    "bpm": 60,
    "what": "La basse au 1er et au 3e temps (do, fa, sol, do : plus bas que l’accord), l’accord au 2e et au 4e, plus léger. Main gauche seule, au clic.",
    "why": "C’est la main gauche de ton nocturne op. 55, en simple : la basse porte l’harmonie, l’accord remplit le temps sans l’alourdir.",
    "tip": "Le saut de la basse à l’accord se prépare : pendant que tu joues la basse, regarde déjà la place de l’accord.",
    "checks": [
     {
      "k": "bass",
      "min": 0.75
     },
     {
      "k": "lhChord",
      "min": 0.75
     }
    ]
   },
   {
    "id": "melodie",
    "title": "Une mélodie par-dessus",
    "preset": "n1-IIVVI",
    "mode": "libre",
    "loops": 2,
    "hands": true,
    "formula": "basse-accord",
    "bpm": 60,
    "what": "Ta main droite chante au-dessus, en valeurs longues : une note de l’accord par temps fort, la plus proche de la précédente. Trois étapes : l’appli joue d’abord ta main gauche, puis seulement la basse, enfin seulement le clic.",
    "why": "Deux mains indépendantes : une formule régulière en bas, une ligne libre en haut. C’est le geste de base de tout accompagnement, et de toute improvisation au piano.",
    "tip": "Si les deux mains se gênent, ralentis (curseur du tempo) et simplifie la main droite : une ronde par mesure suffit.",
    "checks": [
     {
      "k": "strong",
      "min": 0.7
     },
     {
      "k": "rhythm",
      "v": "longues"
     }
    ]
   }
  ]
 },
 {
  "id": "n1-im-accords",
  "level": "n1",
  "title": "Entre les notes de l’accord : passages et broderies",
  "summary": "Relier les notes d’appui par la gamme : notes de passage et broderies, toujours entre les temps forts.",
  "essentials": [
   "<b>Note de passage</b> : elle relie deux notes de l’accord par degrés conjoints (mi – <i>ré</i> – do).",
   "<b>Broderie</b> : on quitte une note de l’accord pour sa voisine, et on revient (mi – <i>fa</i> – mi).",
   "Elles se placent <b>entre</b> les temps forts ; le squelette, lui, reste sur les temps forts."
  ],
  "model": {
   "abc": "X:1\nM:4/4\nL:1/8\nK:Am\n%%score {RH | LH}\nV:RH clef=treble\nV:LH clef=bass\n[V:RH] \"^mi\"e8 | \"^fa\"f8 | \"^si\"B8 | \"^do\"c8 | \"^do\"c8 | \"^ré\"d8 | \"^si\"B8 | \"^la\"A8 |]\n[V:LH] \"_i\"A,,2 [A,CE]2 E,,2 [A,CE]2 | \"_iv\"D,,2 [F,A,D]2 D,,2 [F,A,D]2 | \"_V7\"E,,2 [^G,B,DE]2 E,,2 [G,B,DE]2 | \"_i\"A,,2 [A,CE]2 E,,2 [A,CE]2 | \"_VI\"F,,2 [F,A,C]2 C,,2 [F,A,C]2 | \"_iv\"D,,2 [F,A,D]2 D,,2 [F,A,D]2 | \"_V7\"E,,2 [^G,B,DE]2 E,,2 [G,B,DE]2 | \"_i\"A,,2 [A,CE]2 E,,2 [A,CE]2 |]",
   "title": "1. Le squelette : les notes en or des exercices",
   "bpm": 66,
   "practice": false,
   "caption": "Une note de chaque accord par mesure : mi – fa – si – do, puis do – ré – si – la. Ce sont exactement les notes en or des exercices ci-dessous. Les étages 2 et 3 habillent les quatre premières mesures."
  },
  "steps": [
   {
    "id": "passage",
    "title": "Relier par des notes de passage",
    "preset": "n1-am-squelette",
    "mode": "squelette",
    "loops": 1,
    "what": "Pose la note en or au premier temps, puis va vers la suivante <b>par la gamme</b>, en noires (mi – ré – do…).",
    "why": "La note de passage est l’ornement le plus naturel : elle remplit le trajet entre deux appuis.",
    "checks": [
     {
      "k": "targets",
      "min": 0.75
     },
     {
      "k": "figure",
      "f": "passage",
      "min": 3
     }
    ],
    "before": "joue une fois les notes en or seules, une par mesure, en les tenant (mi, fa, si, do, puis do, ré, si, la). Pendant que tu en tiens une, regarde la suivante, en or pâle sur le clavier."
   },
   {
    "id": "broderie",
    "title": "Une broderie par mesure",
    "preset": "n1-am-squelette",
    "mode": "squelette",
    "gold": "memo",
    "loops": 1,
    "what": "Autour de chaque note en or, une broderie : la note, sa voisine (au-dessus ou au-dessous), la note. Puis va vers la suivante.",
    "why": "La broderie fait vivre une note sans la quitter : le squelette reste audible.",
    "checks": [
     {
      "k": "targets",
      "min": 0.75
     },
     {
      "k": "figure",
      "f": "broderie",
      "min": 4
     }
    ]
   },
   {
    "id": "deux-mains",
    "title": "À deux mains",
    "preset": "n1-am",
    "mode": "libre",
    "loops": 2,
    "hands": true,
    "formula": "basse-accord",
    "bpm": 54,
    "what": "Ton squelette habillé, sur ta propre main gauche, en trois étapes : l’appli joue tout, puis la basse seule (tu joues l’accord), puis le clic seul (tu joues la basse et l’accord). En la mineur, l’accord de mi 7 se joue ré – mi – sol♯ : n’oublie pas le sol♯.",
    "why": "La main droite orne, la main gauche tient l’harmonie : c’est ainsi qu’on improvise seul au piano. Ralentis autant qu’il faut (curseur du tempo) : la régularité d’abord.",
    "checks": [
     {
      "k": "strong",
      "min": 0.7
     },
     {
      "k": "figure",
      "f": "ornement",
      "min": 3
     },
     {
      "k": "nonstop",
      "bars": 14
     }
    ]
   }
  ]
 },
 {
  "id": "n1-im-gammes",
  "level": "n1",
  "title": "Le soupir : l’appoggiature",
  "summary": "La note étrangère posée sur le temps, qui retombe d’un degré : le geste expressif de toute la musique romantique.",
  "essentials": [
   "L’<b>appoggiature</b> est une note étrangère <b>sur le temps</b>, qui se résout d’un degré (souvent en descendant) sur une note de l’accord.",
   "C’est un <b>soupir</b> : on appuie la dissonance, on allège la résolution.",
   "Une ou deux par phrase : trop d’appoggiatures, et plus rien n’est expressif."
  ],
  "model": {
   "abc": "X:1\nM:4/4\nL:1/8\nK:Em\n%%score {RH | LH}\nV:RH clef=treble\nV:LH clef=bass\n[V:RH] \"^app.\"c4 B2 A2 | \"^app.\"d4 c2 B2 | \"^app.\"B4 A2 c2 | \"^app.\"e4 ^d4 | \"^app.\"f4 e2 B2 | \"^app.\"d4 c2 A2 | \"^app.\"c4 B2 A2 | \"^app.\"F2 E6 |]\n[V:LH] \"_i\"(3E,,B,,E, (3G,E,B,, (3E,,B,,E, (3G,E,B,, | \"_VI\"(3C,,G,,C, (3E,C,G,, (3C,,G,,C, (3E,C,G,, | \"_iv\"(3A,,E,A, (3CA,E, (3A,,E,A, (3CA,E, | \"_V7\"(3B,,,F,,A,, (3^D,A,,F,, (3B,,,F,,A,, (3D,A,,F,, | \"_i\"(3E,,B,,E, (3G,E,B,, (3E,,B,,E, (3G,E,B,, | \"_iv\"(3A,,E,A, (3CA,E, (3A,,E,A, (3CA,E, | \"_V7\"(3B,,,F,,A,, (3^D,A,,F,, (3B,,,F,,A,, (3D,A,,F,, | \"_i\"(3E,,B,,E, (3G,E,B,, (3E,,B,,E, (3G,E,B,, |]",
   "title": "Mi mineur : une appoggiature par mesure",
   "bpm": 56,
   "startBpm": 48,
   "practice": false,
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
   "caption": "Chaque mesure commence par une note étrangère (marquée « app. ») : do sur l’accord de mi mineur, ré sur do majeur… Elle descend d’un degré au 3e temps, sur une note de l’accord. La mesure 4 s’arrête sur ré♯ (la sensible) : c’est la question ; la mesure 8 conclut sur mi."
  },
  "steps": [
   {
    "id": "soupir",
    "title": "Le soupir en or",
    "preset": "n1-soupirs",
    "mode": "squelette",
    "loops": 1,
    "what": "La note en or est l’appoggiature de la mesure : pose-la au premier temps, puis descends d’un degré (un ton ou un demi-ton) sur une note de l’accord.",
    "why": "Le geste d’abord, guidé : la note étrangère sur le temps, la résolution juste après.",
    "checks": [
     {
      "k": "appog",
      "min": 0.75
     }
    ]
   },
   {
    "id": "une-sur-deux",
    "title": "Sans aide, une mesure sur deux",
    "preset": "n1-soupirs",
    "mode": "libre",
    "loops": 2,
    "what": "Plus de notes en or : une appoggiature dans une mesure sur deux, des notes de l’accord ailleurs. C’est toi qui choisis où soupirer.",
    "why": "Le geste devient le tien. Une ou deux appoggiatures par phrase : au-delà, plus rien n’est expressif.",
    "checks": [
     {
      "k": "figure",
      "f": "appoggiature",
      "min": 4
     },
     {
      "k": "nonstop",
      "bars": 14
     }
    ]
   },
   {
    "id": "deux-mains",
    "title": "À deux mains : basse et accord",
    "preset": "n1-soupirs",
    "mode": "libre",
    "loops": 2,
    "hands": true,
    "formula": "basse-accord",
    "bpm": 52,
    "what": "Tes soupirs sur ta propre main gauche : la basse au 1er et au 3e temps, l’accord au 2e et au 4e (en brun). Trois étapes : l’appli joue tout, puis la basse seule, puis le clic seul. Une appoggiature par mesure, ou une sur deux.",
    "why": "Le soupir demande du poids à droite et de la légèreté à gauche : deux nuances à la fois, le cœur du jeu romantique.",
    "checks": [
     {
      "k": "figure",
      "f": "appoggiature",
      "min": 3
     },
     {
      "k": "nonstop",
      "bars": 14
     }
    ]
   }
  ]
 },
 {
  "id": "n1-im-melodie",
  "level": "n1",
  "title": "Une mélodie connue : l’harmoniser, la varier",
  "summary": "« Ah ! vous dirai-je, maman » : trouver ses accords avec I, IV et V, la jouer à deux mains, puis l’orner.",
  "essentials": [
   "Harmoniser, c’est choisir sous chaque note un accord qui la <b>contient</b> : avec I, IV et V, on harmonise la plupart des chansons.",
   "On écoute d’abord la <b>basse</b> : do, fa ou sol ? L’oreille le sait souvent avant les yeux.",
   "Varier, c’est garder les <b>notes d’appui</b> et changer le reste : le rythme, les ornements, le mode."
  ],
  "model": {
   "abc": "X:1\nM:4/4\nL:1/8\nK:C\n%%score {RH | LH}\nV:RH clef=treble\nV:LH clef=bass\n[V:RH] \"^1. le rythme\"C3 C G3 G | A3 A G4 | F3 F E3 E | D3 D C4 | \"^2. les ornements\"C D C B, C E G A | A B A G G F E G | F G F E E F E D | D E D B, C4 | \"^3. le mineur\"C2 C2 G2 G2 | _A2 A2 G4 | F2 F2 _E2 E2 | D2 D2 C4 |]\n[V:LH] \"_I\"C,,2 [C,E,G,]2 C,,2 [C,E,G,]2 | \"_IV  I\"F,,2 [C,F,A,]2 C,,2 [C,E,G,]2 | \"_IV  I\"F,,2 [C,F,A,]2 C,,2 [C,E,G,]2 | \"_V  I\"G,,2 [B,,D,G,]2 C,,2 [C,E,G,]2 | \"_I\"C,,2 [C,E,G,]2 C,,2 [C,E,G,]2 | \"_IV  I\"F,,2 [C,F,A,]2 C,,2 [C,E,G,]2 | \"_IV  I\"F,,2 [C,F,A,]2 C,,2 [C,E,G,]2 | \"_V  I\"G,,2 [B,,D,G,]2 C,,2 [C,E,G,]2 | \"_i\"C,,2 [C,_E,G,]2 C,,2 [C,E,G,]2 | \"_iv  i\"F,,2 [C,F,_A,]2 C,,2 [C,_E,G,]2 | \"_iv  i\"F,,2 [C,F,_A,]2 C,,2 [C,_E,G,]2 | \"_V  i\"G,,2 [B,,D,G,]2 C,,2 [C,_E,G,]2 |]",
   "title": "La première phrase, variée trois fois",
   "bpm": 72,
   "startBpm": 60,
   "practice": false,
   "caption": "<b>Le rythme</b> (mesures 1-4) : pointé, les notes de l’air au même endroit. <b>Les ornements</b> (5-8) : en croches, des broderies (do – ré – do) et des notes de passage autour des mêmes appuis. <b>Le mineur</b> (9-12) : mi devient mi♭, la devient la♭ ; sous la note, i, iv et V."
  },
  "steps": [
   {
    "id": "accords",
    "title": "Les accords sous l’air",
    "preset": "ah-vous",
    "mode": "libre",
    "loops": 1,
    "lh": "moi",
    "formula": "plaque",
    "guide": "melody",
    "hideGrid": true,
    "bpm": 66,
    "what": "L’appli joue l’air ; ta main gauche plaque l’accord au début de chaque case : I, IV ou V, dans la position la plus proche (do – mi – sol, do – fa – la, si – ré – sol). Les accords restent cachés.",
    "why": "Avec la basse, tu as trouvé la fonction ; avec l’accord entier, tu entends si la note de l’air y est.",
    "checks": [
     {
      "k": "harmony",
      "need": "chord",
      "min": 0.75
     }
    ]
   },
   {
    "id": "deux-mains",
    "title": "L’air et ses accords, à deux mains",
    "preset": "ah-vous",
    "mode": "libre",
    "loops": 1,
    "lh": "moi",
    "formula": "plaque",
    "bpm": 60,
    "what": "Seul, au clic : l’air à la main droite, tes accords plaqués à la main gauche, tenus jusqu’au suivant. Lentement.",
    "why": "Tu joues la chanson comme un pianiste qui accompagne un chanteur : la mélodie et l’harmonie viennent de toi.",
    "checks": [
     {
      "k": "tune",
      "min": 0.8
     },
     {
      "k": "harmony",
      "need": "chord",
      "min": 0.75
     }
    ]
   },
   {
    "id": "ornements",
    "title": "Variation 2 : orner",
    "preset": "ah-vous",
    "mode": "squelette",
    "loops": 1,
    "bpm": 66,
    "what": "Garde les notes d’appui de l’air et remplis l’espace en croches : des broderies (do – ré – do), des notes de passage (sol – fa – mi), comme la première variation de Mozart, en plus lent.",
    "why": "Tout ce que tu as appris (passages, broderies) sur une mélodie que tout le monde connaît : on entend l’air sous les ornements, c’est ce qui rend la variation lisible.",
    "checks": [
     {
      "k": "targets",
      "min": 0.7
     },
     {
      "k": "figure",
      "f": "ornement",
      "min": 5
     },
     {
      "k": "rhythm",
      "v": "croches"
     }
    ]
   }
  ]
 },
 {
  "id": "n1-im2",
  "level": "n1",
  "title": "Style 1 : la romance en arpèges mineurs",
  "summary": "Une main gauche qui déroule l’accord jusqu’à la dixième, une mélodie lente qui chante et soupire : le style de la Romance de Liszt.",
  "essentials": [
   "Main gauche : l’accord <b>déroulé</b> de la basse jusqu’à la dixième, puis retour ; une seule position de main et <b>une pédale par accord</b>.",
   "Main droite : des <b>valeurs longues</b>, des notes de l’accord sur les temps, un <b>soupir</b> par phrase et un <b>sommet</b>.",
   "Le caractère vient du phrasé : la question monte et se suspend, la réponse retombe et se pose."
  ],
  "model": {
   "abc": "X:1\nM:3/4\nL:1/8\nK:Em\n%%score {RH | LH}\nV:RH clef=treble\nV:LH clef=bass\n[V:RH] z6 | z6 | z6 | z6 | z6 | z6 | z6 | z6 |]\n[V:LH] \"_i\"E,, B,, E, G, B, G, | \"_iv\"A,, E, A, C E C | \"_i\"E,, B,, E, G, B, G, | \"_V\"B,,, F,, B,, ^D, F, D, | \"_VI\"C,, G,, C, E, G, E, | \"_iv\"A,,, E,, A,, C, E, C, | \"_V7\"B,,, F,, A,, ^D, F, D, | \"_i\"E,, B,, E, G, B, G, |]",
   "title": "La main gauche de la romance",
   "bpm": 63,
   "startBpm": 50,
   "hands": false,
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
   "caption": "Six croches par mesure : basse, quinte, octave, dixième… puis retour. La main reste ouverte sur l’accord ; le poignet suit la vague, sans à-coup. Pédale changée juste après chaque basse (pédale syncopée)."
  },
  "steps": [
   {
    "id": "main-gauche",
    "title": "La main gauche seule",
    "preset": "romance-mi",
    "mode": "libre",
    "loops": 1,
    "lh": "moi",
    "what": "Joue toi-même la main gauche (les notes en brun) : la basse au premier temps, puis l’accord déroulé jusqu’à la dixième et retour. Le clic garde le temps.",
    "why": "Dans la romance, c’est la main gauche qui crée le climat. Elle doit couler seule avant qu’on chante au-dessus.",
    "checks": [
     {
      "k": "bass",
      "min": 0.75,
      "per": 4
     }
    ]
   },
   {
    "id": "soupir",
    "title": "Habiller : un passage et un soupir",
    "preset": "romance-mi",
    "mode": "squelette",
    "loops": 1,
    "what": "Sur le même squelette, ajoute au moins une note de passage et un soupir (une appoggiature qui retombe d’un degré).",
    "why": "Les outils des leçons précédentes, dans un style : c’est ainsi qu’un vocabulaire devient une langue.",
    "checks": [
     {
      "k": "targets",
      "min": 0.6
     },
     {
      "k": "figure",
      "f": "passage",
      "min": 1
     },
     {
      "k": "figure",
      "f": "appoggiature",
      "min": 1
     }
    ],
    "before": "joue une fois les notes en or seules, une par mesure, en valeurs longues : c’est le squelette que tu vas habiller."
   },
   {
    "id": "huit",
    "title": "Huit mesures à deux mains : une question, une réponse",
    "preset": "romance-mi",
    "mode": "libre",
    "loops": 1,
    "hands": true,
    "formula": "arpege",
    "bpm": 52,
    "what": "Une question (mesures 1 à 4, qui monte et se suspend sur ré♯ ou fa♯), une réponse (mesures 5 à 8, qui finit sur mi), lentement, sur ta main gauche en arpège (la basse, puis l’accord égrené, en montant et en redescendant). Trois étapes : l’appli joue tout, puis la basse seule, puis le clic seul. Puis « Réécouter ».",
    "why": "La forme à l’échelle de la phrase, et tout le style à toi seul : la main gauche crée le climat, la droite chante. Lentement d’abord : la vague doit rester régulière.",
    "checks": [
     {
      "k": "cadences",
      "half": 4,
      "full": 8
     },
     {
      "k": "nonstop",
      "bars": 7
     }
    ]
   }
  ]
 },
 {
  "id": "n1-im3",
  "level": "n1",
  "title": "Style 2 : le nocturne, sur les harmonies de ton op. 55",
  "summary": "Improviser sur la boucle d’accords qui porte le thème de ton nocturne, avec la main gauche de Chopin, puis comparer avec sa mélodie.",
  "essentials": [
   "Le thème de l’op. 55 n° 1 repose sur une boucle de quatre harmonies : <b>i – VII6 – III – V6/5</b> (fa m, mi♭/sol, la♭, do 7/mi), deux par mesure.",
   "La mélodie de Chopin y suit les règles que tu connais : notes de l’accord sur les temps 1 et 3, des <b>broderies chromatiques</b> (si♮ – do – ré♭) et des <b>rythmes pointés</b>.",
   "Improviser sur la même boucle, c’est comprendre de l’intérieur ce que fait sa mélodie."
  ],
  "model": {
   "abc": "X:1\nM:4/4\nL:1/16\nK:Fmin\n%%score {RH | LH}\n%%barnumbers 1\n%%setbarnb 0\nV:RH clef=treble\nV:LH clef=bass\n[V:RH] !>(!(c4-!>)! | !p!c4 f4 e4 d4 | c3=B c3d c8- | c4) (f4 e4 d4 | c3=B c3{/e}d c8) |]\n[V:LH] z4 | .F,,4 .[A,CF]4 .G,,4 .[E,B,E]4 | .A,,4 .[CA]4 .=E,,4 .[B,CG]4 | .F,,4 .[A,CF]4 .G,,4 .[E,B,E]4 | .A,,4 .[CA]4 .=E,,4 .[B,CG]4 |]",
   "title": "Op. 55 n° 1, mesures 1 à 4",
   "bpm": 56,
   "startBpm": 46,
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
   "practice": false,
   "caption": "Son squelette : <b>do</b> au 1er temps (fa mineur), <b>mi♭</b> au 3e (mi♭/sol), <b>do</b> au 1er temps de la mesure 2 (la♭), <b>do</b> au 3e (do 7). Entre eux : fa, ré♭ (notes de l’accord ou de passage), la broderie si♮ – do – ré♭ autour de do, et le rythme pointé do – si♮."
  },
  "steps": [
   {
    "id": "chopin",
    "title": "Le squelette de Chopin",
    "preset": "nocturne-op55",
    "mode": "squelette",
    "loops": 1,
    "what": "Les notes en or sont celles de Chopin aux temps 1 et 3 : joue-les seules, en blanches. C’est sa mélodie, sans ses ornements.",
    "why": "Sous les ornements, une ligne très simple : do, mi♭, do, do… La voir nue explique tout le reste.",
    "checks": [
     {
      "k": "targets",
      "min": 0.75
     },
     {
      "k": "rhythm",
      "v": "longues"
     }
    ]
   },
   {
    "id": "ton-squelette",
    "title": "Ton squelette",
    "preset": "nocturne-op55",
    "mode": "libre",
    "loops": 1,
    "what": "Un autre squelette : deux notes de l’accord par mesure (temps 1 et 3), chacune voisine de la précédente, par exemple (la♭ – si♭ | do – si♭…).",
    "why": "Tu choisis ta propre ligne dans les mêmes accords : c’est déjà composer.",
    "checks": [
     {
      "k": "rhythm",
      "v": "longues"
     },
     {
      "k": "strong",
      "min": 0.8
     },
     {
      "k": "stepwise",
      "max": 4,
      "min": 0.7
     }
    ]
   },
   {
    "id": "deux-mains",
    "title": "À deux mains, main gauche simplifiée",
    "preset": "nocturne-op55",
    "mode": "libre",
    "loops": 1,
    "hands": true,
    "formula": "basse-accord",
    "bpm": 48,
    "what": "Les harmonies de Chopin à ta main gauche, simplifiées : pour chaque accord (deux par mesure), la basse puis l’accord serré sous le do central (en brun). Main droite : ton squelette, en blanches. Trois étapes : l’appli joue tout, puis la basse seule, puis le clic seul.",
    "why": "Chopin écrit sa main gauche plus large (l’accord monte au-dessus du do central), mais l’harmonie est la même. La jouer toi-même, c’est sentir sous les doigts ce que ta mélodie habille.",
    "checks": [
     {
      "k": "strong",
      "min": 0.7
     },
     {
      "k": "rhythm",
      "v": "longues"
     }
    ]
   }
  ]
 },
 {
  "id": "n1-im4",
  "level": "n1",
  "title": "Huit mesures : la période",
  "summary": "Tout réunir dans une forme : une question de quatre mesures qui s’arrête sur V, une réponse de quatre mesures qui conclut sur i.",
  "essentials": [
   "La <b>période</b> : un <b>antécédent</b> de quatre mesures qui finit sur la dominante (demi-cadence), puis un <b>conséquent</b> qui commence pareil et finit sur la tonique (cadence parfaite).",
   "Le motif de la mesure 1 revient à la mesure 5 ; le <b>sommet</b> est dans la réponse, juste avant la cadence.",
   "La même forme dans tous les styles : romance, nocturne."
  ],
  "model": {
   "abc": "X:1\nM:4/4\nL:1/8\nK:Fm\n%%score {RH | LH}\nV:RH clef=treble\nV:LH clef=bass\n[V:RH] \"^question (antécédent)\"c4 f2 e2 | d3 c B4 | A2 c2 f2 e2 | \"^demi-cadence\"c6 z2 | \"^réponse (conséquent)\"c4 f2 e2 | d3 c B2 f2 | \"^sommet\"g3 f =e4 | \"^cadence parfaite\"f6 z2 |]\n[V:LH] \"_i\"F,,2 [F,A,C]2 C,,2 [F,A,C]2 | \"_iv\"B,,2 [F,B,D]2 F,,2 [F,B,D]2 | \"_i\"F,,2 [F,A,C]2 C,,2 [F,A,C]2 | \"_V\"C,,2 [G,C=E]2 C,,2 [G,CE]2 | \"_i\"F,,2 [F,A,C]2 C,,2 [F,A,C]2 | \"_iv\"B,,2 [F,B,D]2 F,,2 [F,B,D]2 | \"_V7\"C,,2 [G,B,C=E]2 C,,2 [G,B,CE]2 | \"_i\"F,,2 [F,A,C]2 C,,2 [F,A,C]2 |]",
   "title": "Une période en fa mineur",
   "bpm": 60,
   "startBpm": 52,
   "pedal": [
    0,
    2,
    4,
    6,
    8,
    10,
    12,
    14,
    16,
    18,
    20,
    22,
    24,
    26,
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
        0.82
       ],
       [
        4,
        1.02
       ],
       [
        6,
        0.96
       ],
       [
        12,
        0.86
       ],
       [
        16,
        0.8
       ],
       [
        20,
        0.95
       ],
       [
        24,
        1.18
       ],
       [
        26,
        1.04
       ],
       [
        28,
        0.86
       ],
       [
        32,
        0.76
       ]
      ],
      "lh": [
       [
        0,
        0.75
       ],
       [
        32,
        0.65
       ]
      ]
     },
     "tempoMap": [
      [
       0,
       1
      ],
      [
       13,
       1
      ],
      [
       15.5,
       0.86
      ],
      [
       16,
       1
      ],
      [
       24,
       0.98
      ],
      [
       28,
       0.95
      ],
      [
       31,
       0.8
      ],
      [
       32,
       0.7
      ]
     ]
    }
   ],
   "caption": "Grille : i – iv – i – V | i – iv – V7 – i. Les mesures 5-6 reprennent les mesures 1-2 ; la mesure 6 monte vers le sommet (sol, mesure 7), puis la sensible mi♮ mène à fa. Dans la version phrasée, écoute la respiration après la demi-cadence et le ralenti final."
  },
  "steps": [
   {
    "id": "cadences",
    "title": "Une question, une réponse",
    "preset": "n1-qr",
    "mode": "libre",
    "loops": 2,
    "what": "Huit mesures : la question (mesures 1 à 4) s’arrête sur une note de do majeur (do, mi ou sol), <b>tenue</b> ; la réponse (mesures 5 à 8) finit sur fa.",
    "why": "La ponctuation d’abord : une virgule en mesure 4, un point en mesure 8. Sans elles, huit mesures ne font pas une phrase.",
    "checks": [
     {
      "k": "cadences",
      "half": 4,
      "full": 8
     }
    ]
   },
   {
    "id": "sommet",
    "title": "Le sommet dans la réponse",
    "preset": "n1-qr",
    "mode": "libre",
    "loops": 2,
    "what": "Garde ta note la plus aiguë pour les mesures 6 ou 7, juste avant la cadence.",
    "why": "Le sommet donne l’élan final ; placé avant, il ne reste plus rien à attendre.",
    "checks": [
     {
      "k": "cadences",
      "half": 4,
      "full": 8
     },
     {
      "k": "repeatStart",
      "a": 1,
      "b": 5
     },
     {
      "k": "peak",
      "from": 6,
      "to": 7
     }
    ]
   },
   {
    "id": "deux-mains",
    "title": "La période à deux mains",
    "preset": "n1-qr",
    "mode": "libre",
    "loops": 1,
    "hands": true,
    "formula": "basse-accord",
    "bpm": 54,
    "what": "La période entière sur ta propre main gauche (basse et accord), en trois étapes : l’appli joue tout, puis la basse seule, puis le clic seul. Une demi-cadence tenue en mesure 4, une cadence parfaite en mesure 8.",
    "why": "C’est l’épreuve d’improvisation du niveau, telle qu’un pianiste la joue : seul, les deux mains, une forme claire.",
    "checks": [
     {
      "k": "cadences",
      "half": 4,
      "full": 8
     }
    ]
   }
  ]
 },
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
