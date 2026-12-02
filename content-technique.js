// V11.3 — La technique en fiches courtes (13). Fichier généré par outils/tech_v11.mjs à partir des leçons de
// technique de la V10.2 (n1-technique.js, n2-technique.js) : mêmes identifiants (n1-t1…, n2-t7), « Ce qui compte » = les
// trois points de la leçon ; partitions et analyseurs repris tels quels ; consignes raccourcies. Ne pas modifier à la main.
export default [
 {
  "id": "n1-t1",
  "level": "n1",
  "title": "Méthode de travail : la boucle et les trois S",
  "summary": "Ce qui compte, ce n’est pas le temps passé, c’est ce qui change pendant la séance.",
  "key": [
   "Une séance se juge à une seule question : <b>qu’est-ce qui joue mieux à la fin qu’au début ?</b>",
   "La boucle : <b>imaginer</b> ce qu’on veut entendre, jouer, <b>écouter</b>, puis ajuster <b>une seule chose</b> à la fois.",
   "Les trois S : <b>lentement</b> (sans faute), <b>séparément</b> (mains et couches), par <b>sections</b> d’une ou deux mesures, avec un pont vers la suivante."
  ],
  "demo": {
   "kind": "diagram",
   "name": "loop",
   "opts": {},
   "caption": "Imaginer ce que tu veux entendre, jouer, écouter, ajuster <b>une seule chose</b>, et recommencer."
  },
  "ex": [
   {
    "title": "Corriger une erreur pour de bon",
    "steps": [
     "<b>Localiser</b> : quelle note, quel temps, quelle main ?",
     "<b>Comprendre</b> : lecture, doigté, geste (un saut mal préparé) ou attention ?",
     "<b>Réparer lentement</b> : trois fois juste d’affilée ; si la faute revient, ralentis encore.",
     "<b>Replacer</b> : la mesure d’avant, celle d’après, puis la phrase. Et vérifie le lendemain."
    ]
   },
   {
    "title": "Les trois S sur les mesures 1 à 4 du nocturne",
    "steps": [
     "Écoute l’extrait, puis la main droite seule (bouton « MD »).",
     "<b>Séparément</b> et <b>lentement</b> : main droite seule, puis main gauche seule (basse aux temps 1 et 3, accord léger aux temps 2 et 4).",
     "<b>Par sections</b> : mesure 1 avec un pont sur le premier temps de la mesure 2, mains ensemble, à ♩ = 40 ; puis mesure 2 + pont, puis 1-2, 3-4, 1-4."
    ],
    "score": {
     "abc": "X:1\nM:4/4\nL:1/16\nK:Fmin\n%%score {RH | LH}\n%%barnumbers 1\n%%setbarnb 0\nV:RH clef=treble\nV:LH clef=bass\n[V:RH] !>(!(c4-!>)! | !p!c4 f4 e4 d4 | c3=B c3d c8- | c4) (f4 e4 d4 | c3=B c3{/e}d c8) |]\n[V:LH] z4 | .F,,4 .[A,CF]4 .G,,4 .[E,B,E]4 | .A,,4 .[CA]4 .=E,,4 .[B,CG]4 | .F,,4 .[A,CF]4 .G,,4 .[E,B,E]4 | .A,,4 .[CA]4 .=E,,4 .[B,CG]4 |]",
     "title": "Nocturne op. 55 n° 1 — mesures 1 à 4",
     "bpm": 60,
     "startBpm": 40,
     "practice": false,
     "analysis": false
    }
   }
  ],
  "tip": {
   "kind": "warn",
   "title": "Ne laisse jamais une faute se répéter",
   "html": "<p>Chaque répétition grave le geste un peu plus, qu’il soit juste ou faux. Trois essais ratés de suite : arrête-toi, ralentis, réduis la section.</p>"
  },
  "more": {
   "title": "Quatre outils à garder sous la main",
   "html": "<ul><li><b>Les arrêts</b> : joue jusqu’à la note difficile, arrête-toi, prépare le geste, puis joue. Supprime l’arrêt peu à peu.</li><li><b>Le chaînage arrière</b> : la dernière mesure d’abord, puis celle d’avant… La fin devient la partie la plus sûre.</li><li><b>Les rythmes</b> : un trait en notes égales se travaille aussi long-court, puis court-long.</li><li><b>Les groupes</b> : quatre notes rapides, arrêt sur la note d’arrivée ; puis six, huit… jusqu’au trait entier.</li></ul>"
  },
  "goal": "tu corriges une erreur de ta pièce avec la méthode (localiser, réparer lentement trois fois juste, replacer), et elle n’est pas revenue le lendemain.",
  "short": "Méthode de travail"
 },
 {
  "id": "n1-t2",
  "level": "n1",
  "title": "Posture et poids du bras",
  "summary": "Un réglage du banc, une main naturelle, et un son qui vient du poids plutôt que de la force.",
  "key": [
   "Banc : <b>coude au niveau des touches</b>, assez loin pour que les coudes bougent librement.",
   "Le son dépend de la <b>vitesse de la touche</b> : on transmet le poids du bras à l’attaque, puis on <b>relâche</b> en gardant juste la pression de maintien.",
   "Épaules basses, <b>poignet mobile</b> à tout moment : une tension se repère et se relâche pendant qu’on joue."
  ],
  "demo": {
   "kind": "diagram",
   "name": "posture",
   "opts": {},
   "caption": "Le banc : coude au niveau des touches, assez loin pour que les coudes bougent librement."
  },
  "ex": [
   {
    "title": "La chute",
    "steps": [
     "Avant-bras levé d’une dizaine de centimètres, laisse-le tomber sur le 3e doigt : le doigt reste ferme, le poignet amortit comme un ressort.",
     "Puis tout se relâche aussitôt, touche toujours enfoncée. Cinq fois par main, puis avec les doigts 2 et 4.",
     "Écoute : le son doit être rond, jamais cogné."
    ]
   },
   {
    "title": "Le test du relâchement",
    "steps": [
     "Enfonce une touche, puis diminue la pression jusqu’à ce qu’elle commence à remonter ; reviens juste au-dessus de ce seuil.",
     "C’est la pression de maintien : bien moins que ce qu’on imagine. Refais-le sur un accord de trois notes."
    ]
   }
  ],
  "tip": {
   "kind": "tip",
   "title": "Hygiène de travail",
   "html": "<p>Fais une pause de quelques minutes toutes les vingt-cinq minutes. Une douleur n’est jamais normale : arrête-toi et cherche la tension qui la cause.</p>"
  },
  "more": null,
  "goal": "tu peux bouger le poignet pendant une note tenue sans que le son change, et la chute sur un doigt sonne rond, jamais cogné.",
  "short": "Posture et poids du bras"
 },
 {
  "id": "n1-t3",
  "level": "n1",
  "title": "Le legato chanté",
  "summary": "Lier les notes avec les doigts, sans compter sur la pédale : la condition d’une mélodie qui chante.",
  "key": [
   "Le legato est un <b>transfert de poids</b> : le doigt qui a joué se relève quand le suivant prend le relais, ni avant (trou), ni bien après (bavure).",
   "La mélodie se lie <b>avec les doigts</b>, sans pédale ; la pédale enrichit le son, elle ne cache pas un legato imparfait.",
   "La <b>substitution de doigts</b> (changer de doigt sur une touche enfoncée) lie ce que le doigté seul ne lie pas."
  ],
  "demo": {
   "kind": "diagram",
   "name": "legato",
   "opts": {},
   "caption": "Le doigt qui a joué se relève quand le suivant prend le relais : ni avant (un trou), ni bien après (une bavure)."
  },
  "ex": [
   {
    "title": "Cinq notes en fa mineur",
    "steps": [
     "Main droite, puis main gauche, sans pédale, à ♩ = 50.",
     "Écoute uniquement les jonctions entre les notes : aucun silence, aucune superposition. Puis vérifie au piano."
    ],
    "score": {
     "abc": "X:1\nM:4/4\nL:1/8\nK:Fmin\n%%score {RH | LH}\nV:RH clef=treble\nV:LH clef=bass\n[V:RH] (!1!F2 !2!G2 !3!A2 !4!B2 | !5!c2 !4!B2 !3!A2 !2!G2 | !1!F8) | z8 | z8 | z8 |]\n[V:LH] z8 | z8 | z8 | (!5!F,2 !4!G,2 !3!A,2 !2!B,2 | !1!C2 !2!B,2 !3!A,2 !4!G,2 | !5!F,8) |]",
     "title": "Cinq notes liées (fa – sol – la♭ – si♭ – do)",
     "bpm": 60,
     "startBpm": 50,
     "caption": "Doigtés au-dessus des notes. Main droite en haut (mesures 1 à 3), main gauche ensuite (mesures 4 à 6).",
     "practice": false,
     "analysis": false
    },
    "check": {
     "mode": "legato",
     "title": "Analyseur — legato",
     "help": "Appuie sur « Enregistrer », joue les cinq notes montantes et descendantes <b>sans pédale</b>, puis attends : l’analyse s’affiche après un court silence."
    }
   },
   {
    "title": "La mélodie du nocturne, sans pédale",
    "steps": [
     "Écoute la mélodie seule (bouton « MD »).",
     "Joue-la sans pédale, liée aux doigts, puis vérifie au piano."
    ],
    "score": {
     "abc": "X:1\nM:4/4\nL:1/16\nK:Fmin\n%%score {RH | LH}\n%%barnumbers 1\n%%setbarnb 0\nV:RH clef=treble\nV:LH clef=bass\n[V:RH] !>(!(c4-!>)! | !p!c4 f4 e4 d4 | c3=B c3d c8- | c4) (f4 e4 d4 | c3=B c3{/e}d c8) |]\n[V:LH] z4 | .F,,4 .[A,CF]4 .G,,4 .[E,B,E]4 | .A,,4 .[CA]4 .=E,,4 .[B,CG]4 | .F,,4 .[A,CF]4 .G,,4 .[E,B,E]4 | .A,,4 .[CA]4 .=E,,4 .[B,CG]4 |]",
     "title": "Nocturne op. 55 n° 1 — mesures 1 à 4",
     "bpm": 60,
     "startBpm": 46,
     "practice": false,
     "analysis": false
    },
    "check": {
     "mode": "legato",
     "title": "Analyseur — mélodie des mesures 1 à 4",
     "help": "Appuie sur « Enregistrer », joue la mélodie des mesures 1 à 4 <b>sans pédale</b>, puis attends : l’analyse s’affiche après un court silence."
    }
   }
  ],
  "tip": {
   "kind": "tip",
   "title": "Quand un saut empêche de lier",
   "html": "<p>Si deux notes sont trop éloignées pour être liées au doigt, on garde l’illusion du legato : la seconde note arrive exactement à temps, avec une nuance qui prolonge la première. La pédale aidera — plus tard, et seulement là.</p>"
  },
  "more": null,
  "goal": "l’analyseur de legato compte au moins 80 % de transitions liées sur la mélodie des mesures 1 à 4, sans pédale.",
  "short": "Le legato chanté"
 },
 {
  "id": "n1-t4",
  "level": "n1",
  "title": "Faire chanter la mélodie : les plans sonores",
  "summary": "Le piano comme un petit orchestre : un soliste, une basse et un accompagnement discret.",
  "key": [
   "Trois plans dans l’op. 55 : la <b>mélodie</b> domine, la <b>basse</b> soutient, les <b>accords</b> se fondent.",
   "Pour faire ressortir le chant, <b>alléger l’accompagnement</b> marche mieux que forcer la mélodie.",
   "Dans une même main, la note du haut chante : le poids s’incline vers le 5e doigt, les autres doigts enfoncent leur touche plus lentement."
  ],
  "demo": {
   "kind": "score",
   "cfg": {
    "abc": "X:1\nM:4/4\nL:1/16\nK:Fmin\n%%score {RH | LH}\n%%barnumbers 1\n%%setbarnb 0\nV:RH clef=treble\nV:LH clef=bass\n[V:RH] !>(!(c4-!>)! | !p!c4 f4 e4 d4 | c3=B c3d c8- | c4) (f4 e4 d4 | c3=B c3{/e}d c8) |]\n[V:LH] z4 | .F,,4 .[A,CF]4 .G,,4 .[E,B,E]4 | .A,,4 .[CA]4 .=E,,4 .[B,CG]4 | .F,,4 .[A,CF]4 .G,,4 .[E,B,E]4 | .A,,4 .[CA]4 .=E,,4 .[B,CG]4 |]",
    "title": "Mesures 1 à 4 : deux équilibres",
    "bpm": 56,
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
       "rh": 1.12,
       "lh": 0.58
      }
     }
    ],
    "caption": "Même texte, deux équilibres : dans le second, la main gauche est nettement allégée et la mélodie flotte au-dessus.",
    "practice": false,
    "analysis": false
   }
  },
  "ex": [
   {
    "title": "Dissocier les deux mains",
    "steps": [
     "Main gauche seule, mesures 1 à 4 : basse <i>mp</i>, accords <i>pp</i>, très légers.",
     "Mains ensemble : main droite <i>mf</i>, main gauche telle quelle. Écoute la note longue au-dessus des accords.",
     "Inverse une fois (main gauche plus forte) : contrôler l’inverse, c’est contrôler vraiment."
    ],
    "check": {
     "mode": "balance",
     "title": "Analyseur — équilibre des mains",
     "target": 12,
     "help": "Joue les mesures 1 à 4 mains ensemble. L’analyseur compare la force moyenne des notes au-dessus et au-dessous du point de séparation (do3 par défaut). Cette force, la vélocité, le piano la note de 1 à 127. Objectif : la mélodie au moins 12 au-dessus."
    }
   },
   {
    "title": "Le haut d’un accord",
    "steps": [
     "Le poids s’incline vers le 5e doigt, ferme ; les autres doigts, à fleur de touche, enfoncent leur touche plus lentement.",
     "D’abord la note du haut seule, chantée ; puis les accords, la même ligne au-dessus."
    ],
    "score": {
     "abc": "X:1\nM:4/4\nL:1/8\nK:Fmin\n\"^i\"[Acf]4 \"^VII6\"[GBe]4 | \"^iv\"[FBd]4 \"^V6\"[=EGc]4 | \"^i\"[Acf]8 |]",
     "title": "Accords : la voix du haut chante (fa – mi♭ – ré♭ – do – fa)",
     "bpm": 50,
     "hands": false,
     "practice": false,
     "analysis": false
    },
    "check": {
     "mode": "voicing",
     "title": "Analyseur — voix supérieure",
     "target": 10,
     "help": "Joue la suite d’accords. Objectif : la note du haut au moins 10 points de vélocité au-dessus des autres, dans 80 % des accords."
    }
   }
  ],
  "tip": null,
  "more": null,
  "goal": "l’analyseur « Équilibre » mesure au moins +12 de vélocité (la force de frappe, que le piano note de 1 à 127) entre la mélodie et la main gauche, mesures 1 à 4.",
  "short": "Les plans sonores"
 },
 {
  "id": "n1-t5",
  "level": "n1",
  "title": "La pédale syncopée",
  "summary": "Changer la pédale juste après l’accord : des harmonies liées, jamais mélangées.",
  "key": [
   "Changer la pédale <b>juste après</b> l’accord (pédale syncopée) : les harmonies se lient sans se mélanger.",
   "Chez Chopin, <b>une pédale par harmonie</b> (dans le nocturne : une par basse) ; dans une valse, la pédale prend la basse et se lève avant le troisième temps.",
   "C’est <b>l’oreille</b> qui décide : si la basse précédente traîne dans l’harmonie suivante, change plus tôt ou plus vite."
  ],
  "demo": {
   "kind": "score",
   "cfg": {
    "abc": "X:1\nM:4/4\nL:1/16\nK:Fmin\n%%score {RH | LH}\n%%barnumbers 1\n%%setbarnb 0\nV:RH clef=treble\nV:LH clef=bass\n[V:RH] !>(!(c4-!>)! | !p!c4 f4 e4 d4 | c3=B c3d c8- | c4) (f4 e4 d4 | c3=B c3{/e}d c8) |]\n[V:LH] z4 | .F,,4 .[A,CF]4 .G,,4 .[E,B,E]4 | .A,,4 .[CA]4 .=E,,4 .[B,CG]4 | .F,,4 .[A,CF]4 .G,,4 .[E,B,E]4 | .A,,4 .[CA]4 .=E,,4 .[B,CG]4 |]",
    "title": "Mesures 1 à 4 : avec et sans pédale",
    "bpm": 56,
    "variants": [
     {
      "label": "Sans pédale",
      "pedal": null
     },
     {
      "label": "Une pédale par demi-mesure",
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
      "pedalEnd": 17
     },
     {
      "label": "Pédale de Chopin"
     }
    ],
    "caption": "La pédale est reprise sur chaque basse : écoute la main gauche cesser de sonner « piquée ». Le bouton « Pédale » la dessine sous la portée.",
    "practice": false,
    "analysis": false
   }
  },
  "ex": [
   {
    "title": "i – iv – V7 – i en fa mineur",
    "steps": [
     "Une blanche par accord, ♩ = 60 : joue l’accord, change la pédale juste après, tiens l’accord jusqu’au suivant.",
     "Puis vérifie au piano : chaque changement doit être syncopé."
    ],
    "score": {
     "abc": "X:1\nM:4/4\nL:1/8\nK:Fmin\n%%score {RH | LH}\nV:RH clef=treble\nV:LH clef=bass\n[V:RH] \"^i\"[FAc]4 \"^iv\"[FBd]4 | \"^V7\"[=EGB]4 \"^i\"[FAc]4 |]\n[V:LH] F,,4 B,,4 | C,4 F,,4 |]",
     "title": "i – iv – V7 – i (fa mineur)",
     "bpm": 60,
     "caption": "Les accords sont tenus par les doigts : la pédale ajoute la résonance et rend le changement inaudible. C’est cette suite que l’analyseur va vérifier.",
     "practice": false,
     "analysis": false
    },
    "check": {
     "mode": "pedal",
     "title": "Analyseur — pédale",
     "help": "Joue la suite i – iv – V7 – i deux fois en changeant la pédale à chaque accord. Chaque point de la frise indique si le changement est syncopé (vert), à surveiller (orange) ou brouillé (rouge)."
    }
   },
   {
    "title": "La pédale de valse",
    "steps": [
     "Écoute les trois versions : sans pédale, pédale de valse, pédale trop longue.",
     "La pédale prend la basse et se lève avant le 3e temps. Applique-la à ta valse."
    ],
    "score": {
     "abc": "X:1\nM:3/4\nL:1/16\nK:Fm\n%%score {RH1 | (LH1 LH2)}\n%%barnumbers 1\n%%setbarnb 0\nV:RH1 clef=treble stem=up\nV:LH1 clef=bass stem=up\nV:LH2 clef=bass stem=down\n[V:RH1] !mf!!>!c4- | c4 d2 c2 B2 A2 | G6 F2 !>!F4 | f4 B2 c2 e2 d2 |\n[V:LH1] x4 | z4 [A,C]4 [A,C]4 | z4 [F,A,C]4 [F,A,C]4 | z4 [F,B,]8 |\n[V:LH2] z4 | F,12 | E,12 | D,8 B,,4 |\n[V:RH1] {cde}!>!d6 c2 !>!c4 | =B2 c2 {/e}d2 c2 f2 g2 | a2 A2 =e2 g2 f2 F2 | c2 e2 d2 D2 c2 B2 |\n[V:LH1] x8 x4 | z4 [B,CG]4 [B,CG]4 | z4 [A,CF]4 x4 | z4 [F,G,D]4 x4 |\n[V:LH2] .F,,4 [CA]4 [CA]4 | =E,12 | F,8 A,,4 | B,,4 D4 .B,,,4 |\n[V:RH1] G2 c2 =B2 c2 d2 =d2 |]\n[V:LH1] x8 x4 |]\n[V:LH2] .C,,4 !arpeggio![C,G,=E]4 z4 |]",
     "title": "Valse op. 70 n° 2, mesures 1 à 8 : trois pédales",
     "bpm": 52,
     "practice": false,
     "variants": [
      {
       "label": "Sans pédale"
      },
      {
       "label": "Pédale de valse",
       "pedal": [
        1,
        4,
        7,
        10,
        13,
        16,
        19,
        22
       ],
       "pedalUp": [
        2.9,
        5.9,
        8.9,
        11.9,
        14.9,
        17.9,
        20.9,
        23.9
       ],
       "pedalEnd": 25
      },
      {
       "label": "Pédale trop longue",
       "pedal": [
        1,
        7,
        13,
        19
       ],
       "pedalEnd": 25
      }
     ],
     "analysis": false
    }
   }
  ],
  "tip": null,
  "more": null,
  "goal": "l’analyseur « Pédale » compte au moins 80 % de changements syncopés et aucun brouillé sur i – iv – V7 – i.",
  "short": "La pédale syncopée"
 },
 {
  "id": "n1-t6",
  "level": "n1",
  "title": "Gammes et arpèges du niveau 1",
  "summary": "Dix gammes, leurs arpèges, des doigtés sûrs et une régularité mesurée.",
  "key": [
   "Dix minutes par jour suffisent, à condition d’<b>écouter chaque note</b> : régularité, passage du pouce, géographie du clavier.",
   "Le pouce se prépare <b>tôt</b> : dès qu’il a joué, il glisse sous la main vers sa note suivante.",
   "On monte en tempo par paliers (rythmes, accents, métronome progressif), jusqu’à ♩ = 80 en doubles croches."
  ],
  "demo": null,
  "ex": [
   {
    "title": "Le programme",
    "html": "<table class=\"tech-table\"><thead><tr><th>Gamme</th><th>Main droite</th><th>Main gauche</th></tr></thead><tbody><tr><td>Do, sol, ré majeur ; la, mi, ré, do mineur harmonique</td><td>1 2 3 · 1 2 3 4 (5 en haut)</td><td>5 4 3 2 1 · 3 2 1</td></tr><tr><td>Fa majeur</td><td>1 2 3 4 · 1 2 3 4 (4 sur si♭)</td><td>5 4 3 2 1 · 3 2 1</td></tr><tr><td>Fa mineur harmonique</td><td>1 2 3 4 · 1 2 3 4</td><td>5 4 3 2 1 · 3 2 1</td></tr><tr><td>La♭ majeur</td><td>3 4 · 1 2 3 · 1 2 3 (pouces sur do et fa)</td><td>3 2 1 · 4 3 2 1 · 3</td></tr></tbody></table><p>Deux octaves, mains ensemble, en montant et en descendant. Arpèges de do, fa, sol majeur et la, ré, mi, do, fa mineur : main droite 1 2 3 · 1 2 3 5, main gauche 5 4 2 1 · 4 2 1.</p>",
    "score": {
     "abc": "X:1\nM:4/4\nL:1/8\nK:Fmin\n%%score {RH | LH}\nV:RH clef=treble\nV:LH clef=bass\n[V:RH] !1!F !2!G !3!A !4!B !1!c !2!d !3!=e !4!f | !3!=e !2!d !1!c !4!B !3!A !2!G !1!F2 |]\n[V:LH] !5!F, !4!G, !3!A, !2!B, !1!C !3!D !2!=E !1!F | !2!=E !3!D !1!C !2!B, !3!A, !4!G, !5!F,2 |]",
     "title": "Fa mineur harmonique (une octave, mains ensemble)",
     "bpm": 72,
     "startBpm": 60,
     "caption": "Le mi bécarre est la sensible. Pour deux octaves, on enchaîne le même doigté : en haut, la main droite finit sur le 4 ; au milieu, la main gauche arrive sur fa avec le pouce, puis passe le 4 par-dessus pour le sol.",
     "practice": false,
     "analysis": false
    }
   },
   {
    "title": "Le passage du pouce, puis le tempo",
    "steps": [
     "Le pouce se prépare <b>tôt</b> : dès qu’il a joué, il glisse sous la main vers sa note suivante. Le « trou » au passage du pouce vient d’un pouce qui part trop tard.",
     "Croches puis doubles croches à ♩ = 60, très égales ; puis en rythmes et par groupes de quatre.",
     "Métronome en accélération progressive, jusqu’à ♩ = 80 en doubles croches. Vérifie au piano."
    ],
    "score": {
     "abc": "X:1\nM:4/4\nL:1/8\nK:C\n%%score {RH | LH}\nV:RH clef=treble\nV:LH clef=bass\n[V:RH] (3!1!C!2!E!3!G (3!1!c!2!e!3!g !5!c'4 | (3!3!g!2!e!1!c (3!3!G!2!E!1!C z4 |]\n[V:LH] (3!5!C,!4!E,!2!G, (3!1!C!4!E!2!G !1!c4 | (3!2!G!4!E!1!C (3!2!G,!4!E,!5!C, z4 |]",
     "title": "Arpège de do majeur",
     "bpm": 60,
     "caption": "Triolets de croches : le pouce glisse sous la main pendant les notes 2 et 3, sans mouvement du coude.",
     "practice": false,
     "analysis": false
    },
    "check": {
     "mode": "evenness",
     "title": "Analyseur — régularité",
     "bpm": 72,
     "sub": 4,
     "help": "Joue une gamme sur deux octaves (montée et descente). L’analyse montre l’écart de chaque intervalle de temps par rapport à la médiane et l’égalité des nuances. Avec « Avec métronome », elle indique aussi si tu as tendance à jouer en avance ou en retard."
    }
   }
  ],
  "tip": null,
  "more": null,
  "goal": "l’analyseur « Régularité » mesure moins de 8 % d’irrégularité sur deux octaves à ♩ = 80 en doubles croches.",
  "short": "Gammes et arpèges (1)"
 },
 {
  "id": "n2-t1",
  "level": "n2",
  "title": "Méthode pour les passages rapides",
  "summary": "La vitesse ne s’obtient pas en jouant vite plus souvent, mais en organisant le trait en groupes.",
  "key": [
   "À vitesse, la main enchaîne des <b>groupes</b> de notes, chacun déclenché par une seule intention.",
   "Les <b>impulsions</b> : un groupe à la vitesse finale, arrêt sur la première note du suivant, main souple ; puis on allonge.",
   "Rythmes pointés et accents déplacés révèlent les doigts faibles ; on monte en tempo sans crispation."
  ],
  "demo": {
   "kind": "score",
   "cfg": {
    "abc": "X:1\nM:3/4\nL:1/16\nK:Fmin clef=bass\n%%barnumbers 1\n\"^groupe 1, puis arrêt\"(6:4:6C,=B,,C,D,C,B,, C,8 | \"^groupe 2, puis arrêt\"(6:4:6C,_B,,A,,G,,F,,=E,, F,,8 | \"^groupe 3, puis arrêt\"(6:4:6F,,_E,,D,,C,,B,,,A,,, F,,,8 |]",
    "title": "Mesure 25, main gauche : par impulsions",
    "bpm": 84,
    "startBpm": 72,
    "hands": false,
    "caption": "Chaque groupe de six notes part d’un seul geste et s’arrête sur une note longue. Le premier groupe n’est qu’une broderie autour de do ; les deux autres descendent la gamme.",
    "practice": false,
    "analysis": false
   }
  },
  "ex": [
   {
    "title": "Impulsions, rythmes, accents",
    "steps": [
     "<b>Impulsions</b> : un groupe à la vitesse finale, d’un seul geste, arrêt sur la première note du groupe suivant, main souple. Puis deux groupes, puis tout.",
     "<b>Rythmes</b> : long-court, puis court-long, un son égal sur les longues et les brèves.",
     "<b>Accents déplacés</b> : dans un groupe de six, accentue la 1re note, puis la 2e… Termine toujours sans accent."
    ],
    "score": {
     "abc": "X:1\nM:3/4\nL:1/16\nK:Fmin clef=bass\n%%barnumbers 1\n\"^long – bref\"C,3=B,, C,3D, C,3B,, | C,3_B,, A,,3G,, F,,3=E,, | F,,3_E,, D,,3C,, B,,,3A,,, | F,,,12 |\n\"^bref – long\"C,=B,,3 C,D,3 C,B,,3 | C,_B,,3 A,,G,,3 F,,=E,,3 | F,,_E,,3 D,,C,,3 B,,,A,,,3 | F,,,12 |]",
     "title": "Le même trait en rythmes",
     "bpm": 60,
     "startBpm": 50,
     "hands": false,
     "caption": "Garde un son égal sur les notes longues et brèves ; la note brève ne doit pas être écrasée.",
     "practice": false,
     "analysis": false
    }
   },
   {
    "title": "Les mesures 25 et 26 du Con fuoco (op. 15)",
    "steps": [
     "Main gauche seule, lentement : notes et doigté.",
     "Impulsions à ♩ = 72, puis plus vite ; rythmes pointés puis inversés.",
     "Montée en dents de scie : +4 après trois réussites, −8 à la première faute ou crispation ; termine au tempo de travail, vers ♩ = 84 sur plusieurs jours."
    ],
    "score": {
     "abc": "X:1\nM:3/4\nL:1/16\nK:Fmin\n%%barnumbers 1\n%%setbarnb 25\n%%score {RH | (LH1 LH2)}\nV:RH clef=treble\nV:LH1 clef=bass stem=up\nV:LH2 clef=bass stem=down\n[V:RH] \"^Con fuoco\"!f!(6:4:6([A,F][CA][A,F][CA][A,F][CA] (6:4:6[A,F][CA][A,F][CA][A,F][CA] (6:4:6[A,F][CA][A,F][CA][A,F][CA] | (6:4:6[B,F][DA][B,F][DA][B,F][DA] (6:4:6[B,F][DA][B,F][DA][B,F][DA] (6:4:6[B,F][DA][B,F][DA][B,F][DA]) |\n[V:LH1] (6:4:6(C,=B,,C,D,C,B,, (6:4:6C,_B,,A,,G,,F,,=E,, (6:4:6F,,_E,,D,,C,,B,,,A,,, | (6:4:7F,,,D,,F,,B,,D, z/!>!F,/) !>!F,4 z4 |\n[V:LH2] F,,4 x8 | x12 |\n[V:RH] (6:4:6([B,G][FB][B,G][FB][B,G][FB] (6:4:6[B,G][FB][B,G][FB][B,G][FB] (6:4:6[B,G][FB][B,G][FB][B,G][FB] | (6:4:6[B,_G][EB][B,G][EB][B,G][EB] (6:4:6[B,G][EB][B,G][EB][B,G][EB] (6:4:6[=A,G][E=A][A,G][EA][A,G][EA]) |]\n[V:LH1] (6:4:6(D,C,D,E,D,C, (6:4:6D,C,B,,=A,,B,,_A,, (6:4:6G,,F,,E,,D,,C,,B,,, | (6:4:7F,,,_G,,C,E,_G, z/!>!C/) !>!C4 z4 |]\n[V:LH2] F,,4 x8 | x12 |]",
     "title": "Con fuoco, mesures 25 à 28",
     "bpm": 84,
     "startBpm": 46,
     "caption": "Choisis « MG » pour écouter la main gauche seule.",
     "practice": false,
     "analysis": false
    },
    "check": {
     "mode": "evenness",
     "title": "Analyseur — régularité du trait",
     "bpm": 60,
     "sub": 6,
     "help": "Joue le trait de la mesure 25 (main gauche). L’analyse mesure l’égalité des durées et des nuances. Avec « Avec métronome » et « 6 notes par temps », elle indique aussi ton avance ou ton retard."
    }
   }
  ],
  "tip": {
   "kind": "warn",
   "title": "Vite et crispé : ce n’est pas encore vite",
   "html": "<p>Si l’épaule monte ou si l’avant-bras durcit, le tempo est trop rapide pour aujourd’hui. La vitesse durable vient de la détente : un geste juste, répété à un tempo maîtrisé, accélère tout seul d’une séance à l’autre.</p>"
  },
  "more": null,
  "goal": "le trait de main gauche de la mesure 25 passe au tempo du Con fuoco, par groupes, sans accroc ni crispation.",
  "short": "Passages rapides"
 },
 {
  "id": "n2-t2",
  "level": "n2",
  "title": "La rotation de l’avant-bras",
  "summary": "Le geste de base de tous les motifs qui alternent deux côtés de la main : trémolos, basses d’Alberti, doubles notes alternées.",
  "key": [
   "La <b>rotation</b> de l’avant-bras (comme tourner une clé) porte chaque doigt vers sa touche : trémolos, Alberti, doubles notes alternées.",
   "Poignet souple, coude libre, doigts fermes qui ne frappent pas.",
   "Ample et lente au début, la rotation devient presque invisible à vitesse, mais reste la source du geste."
  ],
  "demo": {
   "kind": "diagram",
   "name": "rotation",
   "opts": {},
   "caption": "Comme tourner une clé : l’avant-bras pivote et porte chaque doigt vers sa touche."
  },
  "ex": [
   {
    "title": "Le trémolo d’octave brisée",
    "steps": [
     "Main droite : 1 sur la note grave, 5 sur l’aiguë ; main gauche : 5 en bas, 1 en haut.",
     "En croches avec une rotation ample, puis en triolets, puis en sextolets : plus c’est rapide, plus la rotation est petite."
    ],
    "score": {
     "abc": "X:1\nM:3/4\nL:1/16\nK:C\n%%score {RH | LH}\nV:RH clef=treble\nV:LH clef=bass\n[V:RH] (6:4:6!1!C!5!cCcCc (6:4:6CcCcCc (6:4:6CcCcCc | (6:4:6DdDdDd (6:4:6DdDdDd (6:4:6DdDdDd |\n[V:LH] (6:4:6!5!C,,!1!C,C,,C,C,,C, (6:4:6C,,C,C,,C,C,,C, (6:4:6C,,C,C,,C,C,,C, | (6:4:6D,,D,D,,D,D,,D, (6:4:6D,,D,D,,D,D,,D, (6:4:6D,,D,D,,D,D,,D, |\n[V:RH] (6:4:6EeEeEe (6:4:6EeEeEe (6:4:6EeEeEe | (6:4:6FfFfFf (6:4:6FfFfFf (6:4:6FfFfFf | [Cc]12 |]\n[V:LH] (6:4:6E,,E,E,,E,E,,E, (6:4:6E,,E,E,,E,E,,E, (6:4:6E,,E,E,,E,E,,E, | (6:4:6F,,F,F,,F,F,,F, (6:4:6F,,F,F,,F,F,,F, (6:4:6F,,F,F,,F,F,,F, | [C,,C,]12 |]",
     "title": "Trémolo d’octave brisée",
     "bpm": 80,
     "startBpm": 50,
     "practice": false,
     "analysis": false
    },
    "check": {
     "mode": "evenness",
     "title": "Analyseur — régularité du trémolo",
     "bpm": 80,
     "sub": 6,
     "help": "Joue le trémolo d’une main, au moins deux mesures. Objectif du niveau : irrégularité inférieure à 8 % à ♩ = 80 en sextolets (« Avec métronome », 6 notes par temps)."
    }
   },
   {
    "title": "Les doubles notes du Con fuoco (op. 15, m. 25 à 28)",
    "steps": [
     "Les quatre étapes ci-dessous pour chaque mesure : chaque mesure a sa propre position.",
     "Impulsions : un sextolet rapide, arrêt sur la première double note du temps suivant.",
     "Mains ensemble seulement quand chaque main est régulière seule."
    ],
    "score": {
     "abc": "X:1\nM:3/4\nL:1/16\nK:Fmin\n\"^1\"[A,CFA]12 | \"^2\"[A,F]2[CA]2 [A,F]2[CA]2 [A,F]2[CA]2 | \"^3\"(3[A,F]2[CA]2[A,F]2 (3[CA]2[A,F]2[CA]2 (3[A,F]2[CA]2[A,F]2 | \"^4\"(6:4:6[A,F][CA][A,F][CA][A,F][CA] (6:4:6[A,F][CA][A,F][CA][A,F][CA] (6:4:6[A,F][CA][A,F][CA][A,F][CA] | [A,F]12 |]",
     "title": "Les doubles notes de la mesure 25, en quatre étapes",
     "bpm": 72,
     "startBpm": 46,
     "hands": false,
     "caption": "1 : la position (un seul accord) ; 2 : la rotation en croches, ample ; 3 : en triolets ; 4 : en sextolets. Accélère seulement quand l’étape précédente est souple.",
     "practice": false,
     "analysis": false
    }
   }
  ],
  "tip": {
   "kind": "tip",
   "title": "Les mesures 45 à 48",
   "html": "<p>Plus loin dans le Con fuoco, les deux mains alternent des notes deux à deux (si♭ – ré, mi♭ – si♭, la♭ – si♭…) : c’est encore la rotation, sous une mélodie tenue à la main droite. Prépare-les avec le trémolo de l’exercice 1.</p>"
  },
  "more": null,
  "goal": "le trémolo d’octave brisée en sextolets à ♩ = 80 passe à l’analyseur « Régularité » (moins de 8 %), sans fatigue.",
  "short": "La rotation"
 },
 {
  "id": "n2-t3",
  "level": "n2",
  "title": "La polyphonie de la main gauche",
  "summary": "Une main, trois voix : faire entendre chacune à sa juste place, toutes liées.",
  "key": [
   "Trois voix dans la main gauche de l’op. 15 : la <b>basse</b> tenue, la <b>voix en noires</b> (un duo avec la main droite), les <b>triolets</b> qui murmurent.",
   "On travaille <b>par couches</b> : deux voix d’abord, la troisième ensuite.",
   "Dosage : basse et voix en noires présentes, triolets toujours plus doux."
  ],
  "demo": {
   "kind": "score",
   "cfg": {
    "abc": "X:1\nM:3/4\nL:1/16\nK:F\n%%barnumbers 1\n%%setbarnb 0\n%%score {RH | (LH1 LH2 LH3)}\nV:RH clef=treble\nV:LH1 clef=bass stem=up\nV:LH2 clef=bass stem=up\nV:LH3 clef=bass stem=down\n[V:RH] (c4 | f8 e4 | d4 e4 c4) |\n[V:LH1] z4 | F4 F4 E4 | D4 E4 C4 |\n[V:LH2] x4 | (3A,2C2C2 (3A,2C2C2 (3A,2C2C2 | (3A,2B,2B,2 (3G,2B,2B,2 (3G,2B,2B,2 |\n[V:LH3] x4 | F,12 | F,12 |\n[V:RH] (d3e f4 g4 | a12) | (g4 a3g (3g2f2e2 |\n[V:LH1] D4 E4 C4 | C4 ^C4 D4 | =B,4 _B,4 B,4 |\n[V:LH2] (3G,2B,2B,2 (3G,2B,2B,2 (3G,2B,2B,2 | (3F,2A,2A,2 (3G,2A,2A,2 (3F,2A,2A,2 | (3F,2G,2G,2 (3F,2G,2G,2 (3E,2G,2G,2 |\n[V:LH3] F,12 | F,4 E,4 D,4 | D,4 _D,4 C,4 |\n[V:RH] f6 e2 (3d2e2f2) | (e8 (3e2d2A2 | =B8) !p!(3:2:3(c2d3c) |]\n[V:LH1] A,4 A,4 A,4 | ^G,4 A,4 x4 | x4 E4 E4 |]\n[V:LH2] (3E,2F,2F,2 (3D,2F,2F,2 (3D,2F,2F,2 | (3D,2E,2E,2 (3C,2E,2E,2 (3[F,,=B,,A,]2D,2D,2 | (3[E,,=B,,^G,]2=B,2B,2 (3G,2B,2B,2 (3_B,2C2C2 |]\n[V:LH3] C,4 =B,,8 | =B,,4 A,,4 x4 | x8 G,4 |]",
    "title": "Mesures 1 à 8 : deux dosages de la main gauche",
    "bpm": 69,
    "startBpm": 58,
    "variants": [
     {
      "label": "Triolets murmurés",
      "trackGain": {
       "1": 1.12,
       "2": 0.6,
       "3": 1.18
      }
     },
     {
      "label": "Triolets trop présents",
      "trackGain": {
       "1": 0.85,
       "2": 1.35,
       "3": 0.85
      }
     }
    ],
    "caption": "Même texte, deux dosages. Dans le premier, on suit la basse et la voix en noires ; dans le second, les triolets envahissent tout. Choisis « MG » pour écouter la main gauche seule.",
    "practice": false,
    "analysis": false
   }
  },
  "ex": [
   {
    "title": "Par couches",
    "steps": [
     "La basse et la voix en noires seules, liées (5 sur fa grave, tenu ; 1 sur la voix en noires).",
     "La voix en noires et les triolets, la basse enfoncée en silence : la main prend sa forme complète.",
     "Les trois voix, très lentement : triolets <i>pp</i>, voix en noires et basse <i>mp</i>.",
     "Chante la voix en noires en jouant la basse et les triolets : si tu peux la chanter, tu peux la faire entendre."
    ],
    "score": {
     "abc": "X:1\nM:3/4\nL:1/16\nK:F\n%%barnumbers 1\n%%setbarnb 0\n%%score (LH1 LH2)\nV:LH1 clef=bass stem=up\nV:LH2 clef=bass stem=down\n[V:LH1] z4 | F4 F4 E4 | D4 E4 C4 | D4 E4 C4 | C4 ^C4 D4 |]\n[V:LH2] x4 | F,12 | F,12 | F,12 | F,4 E,4 D,4 |]",
     "title": "Mesures 1 à 4 : basse et voix en noires",
     "bpm": 69,
     "startBpm": 50,
     "caption": "La basse est tenue au doigt pendant toute sa durée, même si la pédale la prolongera ensuite.",
     "practice": false,
     "analysis": false
    }
   },
   {
    "title": "Je vérifie, mesures 1 à 8",
    "checklist": {
     "id": "n2-t3-check",
     "items": [
      "La basse est tenue jusqu’au bout de sa valeur.",
      "La voix en noires est liée et s’entend en duo avec la mélodie.",
      "Les triolets restent plus doux que les deux autres voix.",
      "La main reste souple, même avec une note tenue."
     ]
    }
   }
  ],
  "tip": {
   "kind": "tip",
   "title": "Et la pédale ?",
   "html": "<p>Une pédale par harmonie ajoute la résonance et aide les sauts de la basse. Mais travaille d’abord sans pédale : si les voix ne sont pas liées aux doigts, la pédale ne fera que mélanger.</p>"
  },
  "more": null,
  "goal": "à l’écoute de ta main gauche seule (mesures 1 à 8), on suit la basse et la voix en noires, liées, les triolets au second plan.",
  "short": "La polyphonie de la main gauche"
 },
 {
  "id": "n2-t4",
  "level": "n2",
  "title": "Le pianissimo et la palette des nuances",
  "summary": "Une nuance est une vitesse de touche. Le pianissimo se contrôle, il ne s’espère pas.",
  "key": [
   "Une nuance est une <b>vitesse de touche</b> : pp, une touche lente mais jusqu’au fond ; f, une touche rapide.",
   "Le pianissimo part <b>du contact</b> avec la touche : bras porté, doigts proches et fermes.",
   "Un bon pianissimo reste <b>timbré</b> ; on vise des niveaux précis, pp, p, mf, f."
  ],
  "demo": {
   "kind": "score",
   "cfg": {
    "abc": "X:1\nM:9/8\nL:1/8\nK:Db\n%%barnumbers 1\n%%setbarnb 1\n%%score {(RH1 RH2) | LH}\nV:RH1 clef=treble stem=up\nV:RH2 clef=treble stem=down\nV:LH clef=treble\n[V:RH1] \"^Andante très expressif\"z2 ([fa]-[fa]3 [df]3- | [df] [ce] [df] [ce]6- | [ce] [Bd] [ce] (2d f- (2f d- | d [Ac] [Bd] [Ac]6) |]\n[V:RH2] x9 | x9 | x3 B6- | B x8 |]\n[V:LH] !pp!z [FA]2-\"_con sordina\"[FA]6 | [G__B]6-[GB]3 | [FA]6-[FA]3 | [EG]6-[EG]3 |]",
    "title": "Le pianissimo de Debussy",
    "bpm": 40,
    "startBpm": 36,
    "variants": [
     {
      "label": "pp, comme écrit",
      "balance": {
       "rh": 0.6,
       "lh": 0.48
      }
     },
     {
      "label": "mf : trop fort",
      "balance": {
       "rh": 1.08,
       "lh": 0.98
      }
     }
    ],
    "caption": "Au piano échantillonné, la différence touche aussi le timbre : plus sombre et plus doux en pp.",
    "practice": false,
    "analysis": false
   }
  },
  "ex": [
   {
    "title": "Quatre niveaux",
    "steps": [
     "Sur une même note, quatre fois chaque nuance : <i>pp</i>, <i>p</i>, <i>mf</i>, <i>f</i>. Le pianissimo part du contact : doigt posé, touche lente jusqu’au fond, bras porté.",
     "Puis sur un accord de trois notes : les trois doigts arrivent ensemble."
    ],
    "check": {
     "mode": "dynamics",
     "title": "Analyseur — nuances",
     "help": "Joue des notes répétées en visant chaque niveau indiqué. Objectif du niveau : 70 % de notes dans la cible."
    }
   },
   {
    "title": "Le crescendo dosé",
    "steps": [
     "Une gamme de deux octaves, de <i>pp</i> à <i>f</i> en montant, de <i>f</i> à <i>pp</i> en descendant.",
     "La courbe des vélocités doit monter puis descendre régulièrement : garde de la réserve pour la fin."
    ],
    "check": {
     "mode": "evenness",
     "title": "Analyseur — courbe des vélocités",
     "bpm": 60,
     "sub": 4,
     "help": "Joue la gamme en crescendo puis en decrescendo. Regarde surtout la seconde courbe (vélocité de chaque note) : elle doit former une colline régulière. L’« écart de nuance » sera élevé, c’est normal ici."
    }
   }
  ],
  "tip": {
   "kind": "tip",
   "title": "Ton piano numérique",
   "html": "<p>Ton piano numérique mesure la vitesse de chaque touche (de 1 à 127), et l’analyseur la lit. Si ton piano propose plusieurs réglages de sensibilité du toucher, garde toujours le même (le réglage par défaut, par exemple) pour que tes mesures restent comparables. Si tu n’as que la pédale forte, la couleur <i>con sordina</i> de Debussy devra venir entièrement des doigts : c’est un excellent entraînement.</p>"
  },
  "more": null,
  "goal": "à l’analyseur « Nuances », 70 % de notes dans la cible pour pp, p, mf et f.",
  "short": "Le pianissimo et les nuances"
 },
 {
  "id": "n2-t5",
  "level": "n2",
  "title": "Octaves et accords",
  "summary": "Une main en forme d’octave, un poignet souple, des accords préparés avant d’être joués.",
  "key": [
   "Main d’octave : un <b>cadre</b> pouce – 5e (ou 4e sur les noires), doigts du milieu souples, <b>relâchement</b> entre les octaves.",
   "Octaves légères : du poignet ; lentes et fortes : de l’avant-bras et du bras.",
   "Dans une mélodie en octaves, la note du <b>haut</b> chante ; un accord se prépare, main en forme, avant d’être joué."
  ],
  "demo": {
   "kind": "score",
   "cfg": {
    "abc": "X:1\nM:3/4\nL:1/16\nK:Fmin\n%%barnumbers 1\n%%setbarnb 41\n%%score {RH | (LH1 LH2)}\nV:RH clef=treble\nV:LH1 clef=bass stem=up\nV:LH2 clef=bass stem=down\n[V:RH] (6:4:6([CA][_Gc][CA][Gc][CA][Gc] (6:4:6[DA][Gd][DA][Gd][DA][Gd] (6:4:6[EA][Ge][EA][Ge][EA][Ge] | (6:4:6[EA][_Ge][EA][Ge][EA][Ge] (6:4:6[EA][Ge][EA][Ge][EA][Ge] (6:4:6[EA][Ge][EA][Ge][EA][Ge]) |\n[V:LH1] E,3(F, D,4) C,4 | [=B,,,=B,,]3([C,,C,] [A,,,A,,]8) |\n[V:LH2] [A,,A,]12 | x12 |\n[V:RH] (6:4:6z([A=d][=DB][Ad][DB][Ad] (6:4:6[EB][Ae][EB][Ae][EB][Ae] (6:4:6[FB][Af][FB][Af][FB][Af] | (6:4:6[FB][Af][FB][Af][FB][Af] (6:4:6[FB][Af][FB][Af][FB][Af] (6:4:6[FB][Af][FB][Af][FB][Af]) |]\n[V:LH1] F,3(_G, E,4) =D,4 | [^C,,^C,]3([=D,,=D,] [B,,,B,,]8) |]\n[V:LH2] [B,,B,]12 | x12 |]",
    "title": "Con fuoco, mesures 41 à 44",
    "bpm": 84,
    "startBpm": 46,
    "caption": "Choisis « MG » : la mélodie doit dominer la main droite, pourtant pleine de notes. Les deux voix de la main gauche se lisent séparément (hampes vers le haut : la mélodie).",
    "practice": false,
    "analysis": false
   }
  },
  "ex": [
   {
    "title": "Les octaves",
    "steps": [
     "Do – do répétés, quatre par temps, le poignet qui rebondit légèrement : la main reste en forme, seul le poignet travaille.",
     "Puis la gamme de fa mineur harmonique en octaves : 1 et 5 sur les blanches, 1 et 4 sur les noires. Relâche entre les octaves ; la ligne du haut liée à l’oreille."
    ],
    "score": {
     "abc": "X:1\nM:4/4\nL:1/8\nK:Fmin\n%%score {RH | LH}\nV:RH clef=treble\nV:LH clef=bass\n[V:RH] [Ff][Gg] [Aa][Bb] [cc'][dd'] [=e=e'][ff'] | [=e=e'][dd'] [cc'][Bb] [Aa][Gg] [Ff]2 |]\n[V:LH] [F,,F,][G,,G,] [A,,A,][B,,B,] [C,C][D,D] [=E,=E][F,F] | [=E,=E][D,D] [C,C][B,,B,] [A,,A,][G,,G,] [F,,F,]2 |]",
     "title": "Gamme de fa mineur harmonique en octaves",
     "bpm": 60,
     "startBpm": 46,
     "practice": false,
     "analysis": false
    },
    "check": {
     "mode": "evenness",
     "title": "Analyseur — régularité des octaves",
     "bpm": 60,
     "sub": 2,
     "help": "Joue la gamme en octaves, une main à la fois. Les deux notes de chaque octave sont regroupées : l’analyse mesure la régularité d’une octave à l’autre."
    }
   },
   {
    "title": "Les accords pleins",
    "steps": [
     "Prépare la forme en l’air : la main arrive déjà en position.",
     "Un seul geste, porté par le poids du bras, puis relâche aussitôt, touches au fond.",
     "La note du haut chante, la basse soutient, les notes intérieures se fondent."
    ],
    "score": {
     "abc": "X:1\nM:4/4\nL:1/8\nK:Fmin\n%%score {RH | LH}\nV:RH clef=treble\nV:LH clef=bass\n[V:RH] \"^i\"[FAcf]4 \"^iv\"[FBdf]4 | \"^V7\"[=EGB=e]4 \"^i\"[FAcf]4 |]\n[V:LH] [F,,F,]4 [B,,,B,,]4 | [C,,C,]4 [F,,F,]4 |]",
     "title": "i – iv – V7 – i en accords pleins",
     "bpm": 54,
     "pedal": [
      0,
      2,
      4,
      6
     ],
     "pedalEnd": 8,
     "caption": "Une pédale par accord, prise juste après l’attaque. La voix supérieure fa – fa – mi – fa doit rester au-dessus.",
     "practice": false,
     "analysis": false
    },
    "check": {
     "mode": "voicing",
     "title": "Analyseur — note supérieure des accords",
     "target": 10,
     "help": "Joue les accords de la main droite seule. Objectif : la note du haut au moins 10 points de vélocité au-dessus des autres, dans 80 % des accords."
    }
   }
  ],
  "tip": {
   "kind": "tip",
   "title": "Les octaves liées de Chopin",
   "html": "<p>Pour lier la voix du haut, alterne 4 et 5 (le 4 de préférence sur les touches noires ; sur deux touches blanches successives, 4 puis 5, voire 3 – 4 – 5), le pouce glissant d’une touche à l’autre. On ne lie vraiment que la voix supérieure ; la pédale et la nuance font le reste.</p>"
  },
  "more": null,
  "goal": "la gamme de fa mineur en octaves passe régulière à l’analyseur, et la voix supérieure reste liée à l’oreille.",
  "short": "Octaves et accords"
 },
 {
  "id": "n2-t6",
  "level": "n2",
  "title": "Gammes et arpèges du niveau 2",
  "summary": "Les tonalités jusqu’à quatre altérations, la gamme chromatique, les arpèges de septième.",
  "key": [
   "Des doigtés par familles, jusqu’à quatre altérations, plus la gamme chromatique et les arpèges de septième.",
   "Même méthode qu’au niveau 1 : dix minutes par jour, chaque note écoutée.",
   "Objectif : ♩ = 88 en doubles croches, régulier."
  ],
  "demo": null,
  "ex": [
   {
    "title": "Les doigtés, par familles",
    "html": "<table class=\"tech-table\"><thead><tr><th>Gamme</th><th>Main droite</th><th>Main gauche</th></tr></thead><tbody><tr><td>Do, sol, ré, la, mi majeur ; la, mi, ré, sol, do mineur</td><td>1 2 3 · 1 2 3 4 · 5</td><td>5 4 3 2 1 · 3 2 1</td></tr><tr><td>Fa majeur, fa mineur</td><td>1 2 3 4 · 1 2 3 · 4</td><td>5 4 3 2 1 · 3 2 1</td></tr><tr><td>Si mineur</td><td>1 2 3 · 1 2 3 4 · 5</td><td>4 3 2 1 · 4 3 2 1</td></tr><tr><td>Si♭ majeur</td><td>2 · 1 2 3 · 1 2 3 4</td><td>3 2 1 · 4 3 2 1 · 3</td></tr><tr><td>Mi♭ majeur</td><td>3 · 1 2 3 4 · 1 2 3</td><td>3 2 1 · 4 3 2 1 · 3</td></tr><tr><td>La♭ majeur ; do♯ mineur harmonique</td><td>3 4 · 1 2 3 · 1 2 3</td><td>3 2 1 · 4 3 2 1 · 3</td></tr><tr><td>Fa♯ mineur harmonique</td><td>3 4 · 1 2 3 · 1 2 3</td><td>4 3 2 1 · 3 2 1 · 4</td></tr></tbody></table>",
    "score": {
     "abc": "X:1\nM:4/4\nL:1/16\nK:C\n%%score {RH | LH}\nV:RH clef=treble\nV:LH clef=bass\n[V:RH] !1!C!3!^C!1!D!3!^D !1!E!2!F!3!^F!1!G !3!^G!1!A!3!^A!1!B !2!c4 | !2!c!1!B!3!_B!1!A !3!_A!1!G!3!_G!2!F !1!E!3!_E!1!D!3!_D !1!C4 |]\n[V:LH] !1!C,!3!^C,!1!D,!3!^D, !2!E,!1!F,!3!^F,!1!G, !3!^G,!1!A,!3!^A,!2!B, !1!C4 | !1!C!2!B,!3!_B,!1!A, !3!_A,!1!G,!3!_G,!1!F, !2!E,!3!_E,!1!D,!3!_D, !1!C,4 |]",
     "title": "Gamme chromatique (une octave, mains ensemble)",
     "bpm": 72,
     "startBpm": 56,
     "practice": false,
     "analysis": false
    }
   },
   {
    "title": "Arpèges de septième, puis le tempo",
    "steps": [
     "Une tonalité par jour, gamme et arpège, en tournant sur le cycle des quintes.",
     "Rythmes, groupes avec arrêts, accents déplacés (fiche « Passages rapides »).",
     "Accélération progressive au métronome jusqu’à ♩ = 88 en doubles croches. Vérifie au piano."
    ],
    "score": {
     "abc": "X:1\nM:4/4\nL:1/16\nK:C\n%%score {RH | LH}\nV:RH clef=treble\nV:LH clef=bass\n[V:RH] \"^sol 7\"!1!G!2!B!3!d!4!f !1!g!2!b!3!d'!4!f' !5!g'f'd'b gfdB | G4 z4 z8 | \"^7e diminuée\"!1!B!2!d!3!f!4!_a !1!b!2!d'!3!f'!4!_a' !5!b'a'f'd' bafd | B4 z4 z8 |]\n[V:LH] !5!G,,!4!B,,!3!D,!2!F, !1!G,!4!B,!3!D!2!F !1!GFDB, G,F,D,B,, | G,,4 z4 z8 | !5!B,,!4!D,!3!F,!2!_A, !1!B,!4!D!3!F!2!_A !1!BAFD B,A,F,D, | B,,4 z4 z8 |]",
     "title": "Arpèges : sol 7 et septième diminuée sur si",
     "bpm": 80,
     "startBpm": 56,
     "caption": "Pour les arpèges d’accords parfaits commençant sur une touche noire, le pouce prend la première touche blanche : vérifie les doigtés dans ton recueil.",
     "practice": false,
     "analysis": false
    },
    "check": {
     "mode": "evenness",
     "title": "Analyseur — régularité",
     "bpm": 88,
     "sub": 4,
     "help": "Joue une gamme sur quatre octaves, ou un arpège sur deux octaves. Objectif : irrégularité inférieure à 8 %."
    }
   }
  ],
  "tip": null,
  "more": null,
  "goal": "l’analyseur « Régularité » mesure moins de 8 % d’irrégularité à ♩ = 88 en doubles croches, dans les gammes du programme.",
  "short": "Gammes et arpèges (2)"
 },
 {
  "id": "n2-t7",
  "level": "n2",
  "title": "Poignet souple : arpèges larges et basses de valse",
  "summary": "Ouvrir et refermer la main sur plusieurs octaves sans crispation, et faire rebondir la main gauche d’une valse : le poignet comme charnière.",
  "key": [
   "Le poignet est une <b>charnière souple</b> : il guide la main d’une position à l’autre, au lieu de laisser les doigts s’écarter de force.",
   "Arpèges larges (l’Étude op. 10 n° 1 en est le modèle) : la main <b>s’ouvre</b> sur le groupe, <b>se referme</b> en se déplaçant, le coude suit la ligne.",
   "Basse de valse : la main <b>tombe</b> sur la basse (le poids), <b>rebondit</b> vers l’accord (léger), le poignet comme un ressort."
  ],
  "demo": {
   "kind": "score",
   "cfg": {
    "abc": "X:1\nM:4/4\nL:1/16\nK:C\n%%score RH\nV:RH clef=treble\n[V:RH] \"^1 2 4 5 · 1 2 4 5 …\"C,G,CE GceG c'gec GECG, | \"_la mineur\"A,EAc eac'e' a'e'c'a ecAE |]",
    "title": "Les mêmes, en arpèges (à la manière de l’op. 10 n° 1)",
    "bpm": 50,
    "startBpm": 40,
    "practice": false,
    "hands": false,
    "caption": "Doigté 1 – 2 – 4 – 5 dans chaque groupe ; après le 5, la main se déplace d’un bloc vers le pouce suivant. Le poignet décrit de petits cercles : il monte légèrement vers le 5, redescend vers le pouce. En redescendant, même geste à l’envers.",
    "analysis": false
   }
  },
  "ex": [
   {
    "title": "Le poignet qui guide",
    "steps": [
     "<b>Blocs</b> (3 min) : plaque chaque groupe, relâche entre deux, en sentant le déplacement du coude.",
     "<b>Arpèges lents</b> (4 min) : ♩ = 40, une croche par note ; à chaque pouce, le poignet est souple.",
     "<b>Par impulsions</b> (3 min) : un groupe vite, arrêt sur le pouce suivant, main détendue ; puis deux groupes, puis tout."
    ],
    "score": {
     "abc": "X:1\nM:4/4\nL:1/4\nK:C\n%%score RH\nV:RH clef=treble\n[V:RH] \"^d’abord en blocs : la forme de la main\"[C,G,CE] [Gceg] [c'gec] [GECG,] | [A,EAc] [eac'e'] [a'e'c'a] [ecAE] |]",
     "title": "Les arpèges en blocs",
     "bpm": 50,
     "practice": false,
     "hands": false,
     "caption": "Chaque groupe de quatre notes, plaqué : c’est la forme que prend la main. Entre deux blocs, la main se referme, se déplace, se rouvre, sans que les doigts se crispent.",
     "analysis": false
    },
    "check": {
     "mode": "evenness",
     "title": "Analyseur — régularité des arpèges",
     "bpm": 60,
     "sub": 4,
     "help": "Joue l’arpège de do majeur (montée et descente) en doubles croches à ♩ = 60. Objectif : moins de 10 % d’irrégularité, sans tension."
    }
   },
   {
    "title": "Le rebond : la main gauche d’une valse",
    "steps": [
     "<b>Basse seule</b>, yeux fermés : trouve chaque basse au toucher (repère les touches noires).",
     "<b>Basse – accord</b> : sur la basse, laisse tomber le bras ; vers l’accord, le poignet remonte comme un ressort. L’accord plus léger que la basse.",
     "<b>Avec la pédale</b> de valse : sur la basse, levée avant le 3e temps."
    ],
    "score": {
     "abc": "X:1\nM:3/4\nL:1/16\nK:Fm\n%%score {RH1 | (LH1 LH2)}\n%%barnumbers 1\n%%setbarnb 0\nV:RH1 clef=treble stem=up\nV:LH1 clef=bass stem=up\nV:LH2 clef=bass stem=down\n[V:RH1] !mf!!>!c4- | c4 d2 c2 B2 A2 | G6 F2 !>!F4 | f4 B2 c2 e2 d2 |\n[V:LH1] x4 | z4 [A,C]4 [A,C]4 | z4 [F,A,C]4 [F,A,C]4 | z4 [F,B,]8 |\n[V:LH2] z4 | F,12 | E,12 | D,8 B,,4 |\n[V:RH1] {cde}!>!d6 c2 !>!c4 | =B2 c2 {/e}d2 c2 f2 g2 | a2 A2 =e2 g2 f2 F2 | c2 e2 d2 D2 c2 B2 |\n[V:LH1] x8 x4 | z4 [B,CG]4 [B,CG]4 | z4 [A,CF]4 x4 | z4 [F,G,D]4 x4 |\n[V:LH2] .F,,4 [CA]4 [CA]4 | =E,12 | F,8 A,,4 | B,,4 D4 .B,,,4 |\n[V:RH1] G2 c2 =B2 c2 d2 =d2 |]\n[V:LH1] x8 x4 |]\n[V:LH2] .C,,4 !arpeggio![C,G,=E]4 z4 |]",
     "title": "Valse op. 70 n° 2 (fa mineur), mesures 1 à 8",
     "bpm": 52,
     "startBpm": 40,
     "pedal": [
      1,
      4,
      7,
      10,
      13,
      16,
      19,
      22
     ],
     "pedalUp": [
      2.9,
      5.9,
      8.9,
      11.9,
      14.9,
      17.9,
      20.9,
      23.9
     ],
     "pedalEnd": 25,
     "caption": "Choisis « MG » pour la main gauche seule.",
     "practice": false,
     "analysis": false
    }
   }
  ],
  "tip": {
   "kind": "warn",
   "title": "Douleur = arrêt",
   "html": "<p>Une gêne au poignet, à l’avant-bras ou entre le pouce et l’index signale un écart forcé : arrête, reprends plus lentement, en blocs, et réduis l’ouverture (sur une octave d’abord).</p>"
  },
  "more": null,
  "goal": "les arpèges de do majeur et la mineur passent réguliers à l’analyseur (moins de 10 % d’irrégularité), sans douleur, et tu joues la main gauche de la valse (m. 1 à 8) sans regarder le clavier.",
  "short": "Poignet souple"
 }
];
