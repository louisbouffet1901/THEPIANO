// V11 « L'essentiel » : les fiches de théorie (l'essentiel de douze chapitres, et leurs exercices).
// Généré par outils/fiches_v11.mjs depuis n1-theorie.js et n2-theorie.js (V10.2), comme lessonData() de l'ancien
// tool-mastery.js : notions clés au niveau 1 ; « À retenir », pièges, questions et séries au niveau 2. Les chapitres
// complets sont dans l'historique du dépôt (branche sauvegarde-v10.2).
export const FICHES = [
 {
  "id": "n1-th-armures",
  "level": "n1",
  "title": "Armures et tonalités",
  "summary": "L’armure, au début de chaque ligne, rassemble les altérations de la gamme. Deux règles pour la lire, une pour l’écrire, et la relative mineure qui la partage ; le cycle des quintes range le tout.",
  "notions": [
   {
    "title": "L’ordre des dièses et des bémols",
    "text": "<p><b>Dièses : fa, do, sol, ré · la, mi, si.</b><br><b>Bémols : si, mi, la, ré · sol, do, fa.</b></p><p>Une armure de trois dièses contient toujours les trois premiers : fa♯, do♯, sol♯.</p>"
   },
   {
    "title": "Lire une armure",
    "text": "<ul><li><b>Dièses</b> : le dernier dièse est la sensible ; la tonique majeure est un demi-ton au-dessus.</li><li><b>Bémols</b> : l’avant-dernier bémol est la tonique majeure.</li><li>Aucune altération : do majeur. Un bémol : fa majeur.</li></ul>"
   },
   {
    "title": "Écrire l’armure d’une tonalité",
    "text": "<ul><li><b>Dièses</b> : avance dans l’ordre jusqu’à la sensible (un demi-ton sous la tonique). La majeur → sol♯ → fa♯, do♯, sol♯.</li><li><b>Bémols</b> : avance jusqu’à la tonique, puis ajoute un bémol. La♭ majeur → si♭, mi♭, la♭ + ré♭.</li><li>Un nom avec ♭, ou fa : des bémols. Sinon (sauf do) : des dièses.</li></ul>"
   },
   {
    "title": "La relative mineure",
    "text": "<p>La <b>relative mineure</b> d’une tonalité majeure est <b>trois demi-tons (une tierce mineure) plus bas</b>. Elles ont la même armure.</p><p>Do majeur – la mineur · sol – mi · fa – ré · la♭ – fa. Pour savoir laquelle des deux est la bonne : regarde la dernière note de la basse et les altérations (la sensible du mineur).</p>"
   },
   {
    "title": "Le cycle des quintes",
    "text": "<p>Do → sol → ré → la → mi… : <b>un dièse de plus</b> à chaque quinte vers le haut (la nouvelle sensible). Do → fa → si♭ → mi♭ → la♭… : <b>un bémol de plus</b> à chaque quinte vers le bas.</p><p>Deux tonalités voisines ne diffèrent que d’<b>une note</b> : c’est vers elles que la musique module le plus naturellement.</p>"
   }
  ],
  "core": [],
  "traps": [],
  "essentials": [],
  "items": [
   {
    "id": "fact:n1-th-armures:0",
    "lesson": "n1-th-armures",
    "src": "L’ordre des dièses et des bémols",
    "type": "fact",
    "q": "Dans quel ordre s’écrivent les dièses ?",
    "answer": "fa do sol ré la mi si",
    "options": [
     "fa do sol ré la mi si",
     "si mi la ré sol do fa",
     "do sol ré la mi si fa",
     "fa sol la si do ré mi"
    ],
    "why": "Chaque dièse est une quinte au-dessus du précédent."
   },
   {
    "id": "fact:n1-th-armures:1",
    "lesson": "n1-th-armures",
    "src": "L’ordre des dièses et des bémols",
    "type": "fact",
    "q": "Dans quel ordre s’écrivent les bémols ?",
    "answer": "si mi la ré sol do fa",
    "options": [
     "si mi la ré sol do fa",
     "fa do sol ré la mi si",
     "si la sol fa mi ré do",
     "mi la ré sol do fa si"
    ],
    "why": "L’ordre des dièses lu à l’envers."
   },
   {
    "id": "n:ordre-alterations:2",
    "lesson": "n1-th-armures",
    "src": "L’ordre des dièses et des bémols",
    "type": "fact",
    "q": "Quel est le 3e dièse ?",
    "answer": "sol♯",
    "options": [
     "sol♯",
     "ré♯",
     "do♯",
     "la♯"
    ],
    "why": "Fa♯, do♯, sol♯."
   },
   {
    "id": "n:ordre-alterations:3",
    "lesson": "n1-th-armures",
    "src": "L’ordre des dièses et des bémols",
    "type": "fact",
    "q": "Quel est le 4e bémol ?",
    "answer": "ré♭",
    "options": [
     "ré♭",
     "la♭",
     "sol♭",
     "do♭"
    ],
    "why": "Si♭, mi♭, la♭, ré♭."
   },
   {
    "id": "n:ordre-alterations:4",
    "lesson": "n1-th-armures",
    "src": "L’ordre des dièses et des bémols",
    "type": "fact",
    "q": "Une armure de trois bémols contient…",
    "answer": "si♭, mi♭, la♭",
    "options": [
     "si♭, mi♭, la♭",
     "si♭, mi♭, ré♭",
     "mi♭, la♭, ré♭",
     "la♭, ré♭, sol♭"
    ],
    "why": "Toujours les premiers de l’ordre : si♭, mi♭, la♭."
   },
   {
    "id": "n:lire-armure:0",
    "lesson": "n1-th-armures",
    "src": "Lire une armure",
    "type": "fact",
    "q": "Avec des dièses à l’armure, où est la tonique majeure ?",
    "answer": "un demi-ton au-dessus du dernier dièse",
    "options": [
     "un demi-ton au-dessus du dernier dièse",
     "sur le dernier dièse",
     "sur l’avant-dernier dièse",
     "un ton au-dessus du dernier dièse"
    ],
    "why": "Le dernier dièse est la sensible : la tonique est juste au-dessus."
   },
   {
    "id": "n:lire-armure:1",
    "lesson": "n1-th-armures",
    "src": "Lire une armure",
    "type": "fact",
    "q": "Avec des bémols à l’armure, où est la tonique majeure ?",
    "answer": "sur l’avant-dernier bémol",
    "options": [
     "sur l’avant-dernier bémol",
     "sur le dernier bémol",
     "un demi-ton au-dessus du dernier bémol",
     "sur le premier bémol"
    ],
    "why": "Si♭ mi♭ la♭ : l’avant-dernier, mi♭ → mi♭ majeur."
   },
   {
    "id": "n:lire-armure:2",
    "lesson": "n1-th-armures",
    "src": "Lire une armure",
    "type": "fact",
    "q": "Deux dièses à l’armure : quelle tonalité majeure ?",
    "answer": "ré majeur",
    "options": [
     "ré majeur",
     "do♯ majeur",
     "sol majeur",
     "la majeur"
    ],
    "why": "Fa♯, do♯ : un demi-ton au-dessus de do♯ → ré."
   },
   {
    "id": "n:lire-armure:3",
    "lesson": "n1-th-armures",
    "src": "Lire une armure",
    "type": "fact",
    "q": "Un bémol à l’armure : quelle tonalité majeure ?",
    "answer": "fa majeur",
    "options": [
     "fa majeur",
     "si♭ majeur",
     "do majeur",
     "mi♭ majeur"
    ],
    "why": "Le cas à connaître par cœur : un bémol (si♭), fa majeur."
   },
   {
    "id": "quiz:n1-th-armures:ks-maj",
    "lesson": "n1-th-armures",
    "src": "Lire une armure",
    "type": "quiz",
    "cfg": {
     "kind": "keysig",
     "keys": [
      "C",
      "G",
      "D",
      "A",
      "E",
      "F",
      "Bb",
      "Eb",
      "Ab",
      "Db"
     ],
     "title": "Armures : tonalités majeures"
    }
   },
   {
    "id": "n:ecrire-armure:0",
    "lesson": "n1-th-armures",
    "src": "Écrire l’armure d’une tonalité",
    "type": "fact",
    "q": "Quelle est l’armure de la majeur ?",
    "answer": "3 dièses : fa♯, do♯, sol♯",
    "options": [
     "3 dièses : fa♯, do♯, sol♯",
     "2 dièses : fa♯, do♯",
     "4 dièses : fa♯, do♯, sol♯, ré♯",
     "3 bémols : si♭, mi♭, la♭"
    ],
    "why": "La sensible de la est sol♯ : on avance jusqu’à elle."
   },
   {
    "id": "n:ecrire-armure:1",
    "lesson": "n1-th-armures",
    "src": "Écrire l’armure d’une tonalité",
    "type": "fact",
    "q": "Quelle est l’armure de si♭ majeur ?",
    "answer": "2 bémols : si♭, mi♭",
    "options": [
     "2 bémols : si♭, mi♭",
     "1 bémol : si♭",
     "3 bémols : si♭, mi♭, la♭",
     "2 dièses : fa♯, do♯"
    ],
    "why": "Jusqu’à si♭, plus un : si♭, mi♭."
   },
   {
    "id": "n:ecrire-armure:2",
    "lesson": "n1-th-armures",
    "src": "Écrire l’armure d’une tonalité",
    "type": "fact",
    "q": "Quelle est l’armure de mi majeur ?",
    "answer": "4 dièses",
    "options": [
     "4 dièses",
     "3 dièses",
     "5 dièses",
     "4 bémols"
    ],
    "why": "Sensible ré♯ : fa♯, do♯, sol♯, ré♯."
   },
   {
    "id": "n:ecrire-armure:3",
    "lesson": "n1-th-armures",
    "src": "Écrire l’armure d’une tonalité",
    "type": "quiz",
    "cfg": {
     "kind": "sigcount",
     "keys": [
      "G",
      "D",
      "A",
      "E",
      "F",
      "Bb",
      "Eb",
      "Ab",
      "Db"
     ],
     "title": "Combien d’altérations à l’armure ?"
    }
   },
   {
    "id": "fact:n1-th-armures:4",
    "lesson": "n1-th-armures",
    "src": "La relative mineure",
    "type": "fact",
    "q": "Où se trouve la relative mineure d’une tonalité majeure ?",
    "answer": "une tierce mineure (3 demi-tons) sous la tonique majeure",
    "options": [
     "une tierce mineure (3 demi-tons) sous la tonique majeure",
     "une quinte au-dessus",
     "sur la même tonique",
     "un ton au-dessus"
    ],
    "why": "Do majeur → la mineur : do, si, si♭, la."
   },
   {
    "id": "fact:n1-th-armures:2",
    "lesson": "n1-th-armures",
    "src": "La relative mineure",
    "type": "fact",
    "q": "Quatre bémols à l’armure : quelle tonalité ?",
    "answer": "la♭ majeur ou fa mineur",
    "options": [
     "la♭ majeur ou fa mineur",
     "mi♭ majeur ou do mineur",
     "ré♭ majeur ou si♭ mineur",
     "fa majeur ou ré mineur"
    ],
    "why": "Bémols : la tonique majeure est l’avant-dernier (la♭) ; sa relative mineure est trois demi-tons plus bas (fa)."
   },
   {
    "id": "fact:n1-th-armures:3",
    "lesson": "n1-th-armures",
    "src": "La relative mineure",
    "type": "fact",
    "q": "Trois dièses à l’armure : quelle tonalité ?",
    "answer": "la majeur ou fa♯ mineur",
    "options": [
     "la majeur ou fa♯ mineur",
     "mi majeur ou do♯ mineur",
     "ré majeur ou si mineur",
     "sol majeur ou mi mineur"
    ],
    "why": "Dernier dièse sol♯ → la majeur ; trois demi-tons plus bas : fa♯ mineur."
   },
   {
    "id": "n:relative:3",
    "lesson": "n1-th-armures",
    "src": "La relative mineure",
    "type": "fact",
    "q": "Quelle est la relative mineure de fa majeur ?",
    "answer": "ré mineur",
    "options": [
     "ré mineur",
     "fa mineur",
     "la mineur",
     "do mineur"
    ],
    "why": "Trois demi-tons sous fa : ré."
   },
   {
    "id": "n:relative:4",
    "lesson": "n1-th-armures",
    "src": "La relative mineure",
    "type": "quiz",
    "cfg": {
     "kind": "relative",
     "keys": [
      "C",
      "G",
      "D",
      "A",
      "F",
      "Bb",
      "Eb",
      "Ab"
     ],
     "title": "Relatives"
    }
   },
   {
    "id": "quiz:n1-th-armures:ks-min",
    "lesson": "n1-th-armures",
    "src": "La relative mineure",
    "type": "quiz",
    "cfg": {
     "kind": "keysig",
     "minor": true,
     "keys": [
      "C",
      "G",
      "D",
      "A",
      "E",
      "F",
      "Bb",
      "Eb",
      "Ab"
     ],
     "title": "Armures : tonalités mineures"
    }
   },
   {
    "id": "n:cycle-quintes:0",
    "lesson": "n1-th-armures",
    "src": "Le cycle des quintes",
    "type": "fact",
    "q": "Combien de notes changent entre deux tonalités voisines sur le cycle des quintes ?",
    "answer": "une seule",
    "options": [
     "une seule",
     "deux",
     "trois",
     "toutes"
    ],
    "why": "Do → sol majeur : seul fa devient fa♯."
   },
   {
    "id": "n:cycle-quintes:1",
    "lesson": "n1-th-armures",
    "src": "Le cycle des quintes",
    "type": "fact",
    "q": "De do majeur à sol majeur, quelle note change ?",
    "answer": "fa devient fa♯",
    "options": [
     "fa devient fa♯",
     "si devient si♭",
     "do devient do♯",
     "sol devient sol♯"
    ],
    "why": "Fa♯, la sensible de sol : le premier dièse."
   },
   {
    "id": "n:cycle-quintes:2",
    "lesson": "n1-th-armures",
    "src": "Le cycle des quintes",
    "type": "fact",
    "q": "De do majeur à fa majeur, quelle note change ?",
    "answer": "si devient si♭",
    "options": [
     "si devient si♭",
     "fa devient fa♯",
     "mi devient mi♭",
     "la devient la♭"
    ],
    "why": "Une quinte plus bas : un bémol de plus, si♭."
   }
  ]
 },
 {
  "id": "n1-th-mineur",
  "level": "n1",
  "title": "Les gammes mineures",
  "summary": "Une gamme mineure part de l’armure de sa relative majeure. Puis on hausse la 7e note pour retrouver une sensible : c’est la forme harmonique, celle qu’on entend presque partout.",
  "notions": [
   {
    "title": "La gamme mineure naturelle",
    "text": "<p>Les notes de l’armure, depuis la tonique mineure : <b>T – ½ – T – T – ½ – T – T</b>.</p><p>La mineur = les touches blanches de la à la. Sa tierce (la – do, trois demi-tons) lui donne sa couleur mineure.</p>"
   },
   {
    "title": "La gamme mineure harmonique",
    "text": "<p><b>7<sup>e</sup> degré haussé d’un demi-ton</b> : il devient la sensible. Toujours écrit en altération accidentelle, jamais à l’armure.</p><p>La mineur : sol♯. Ré mineur : do♯. Do mineur : si♮. Fa mineur : mi♮. Sol mineur : fa♯.</p>"
   },
   {
    "title": "Seconde augmentée et mineure mélodique",
    "text": "<ul><li><b>Harmonique</b> : entre les degrés 6 et 7, un ton et demi (seconde augmentée) : fa – sol♯ en la mineur.</li><li><b>Mélodique</b> : en montant, 6<sup>e</sup> et 7<sup>e</sup> degrés haussés (fa♯, sol♯) ; en descendant, forme naturelle (sol, fa).</li></ul>"
   },
   {
    "title": "Une sensible annonce sa tonalité",
    "text": "<p>Une altération accidentelle qui hausse une note est souvent une <b>sensible</b> : la tonalité visée est <b>un demi-ton au-dessus</b>.</p><p>Fa♯ → sol mineur · si♮ → do mineur · mi♮ → fa mineur · la♮ → si♭ mineur · do♯ → ré mineur.</p>"
   }
  ],
  "core": [],
  "traps": [],
  "essentials": [],
  "items": [
   {
    "id": "n:mineur-naturel:0",
    "lesson": "n1-th-mineur",
    "src": "La gamme mineure naturelle",
    "type": "fact",
    "q": "Quel est le modèle de la gamme mineure naturelle ?",
    "answer": "T – ½ – T – T – ½ – T – T",
    "options": [
     "T – ½ – T – T – ½ – T – T",
     "T – T – ½ – T – T – T – ½",
     "T – ½ – T – T – ½ – T½ – ½",
     "½ – T – T – ½ – T – T – T"
    ],
    "why": "En la : la si (T) do (½) ré (T) mi (T) fa (½) sol (T) la (T)."
   },
   {
    "id": "n:mineur-naturel:1",
    "lesson": "n1-th-mineur",
    "src": "La gamme mineure naturelle",
    "type": "fact",
    "q": "Quelles notes a la mineur naturelle ?",
    "answer": "les touches blanches, de la à la",
    "options": [
     "les touches blanches, de la à la",
     "la si do♯ ré mi fa♯ sol♯ la",
     "la si do ré mi fa sol♯ la",
     "la si♭ do ré mi fa sol la"
    ],
    "why": "Les notes de do majeur, sa relative, depuis la."
   },
   {
    "id": "fact:n1-th-mineur:0",
    "lesson": "n1-th-mineur",
    "src": "La gamme mineure harmonique",
    "type": "fact",
    "q": "Qu’est-ce qui distingue la gamme mineure harmonique ?",
    "answer": "son 7e degré est haussé",
    "options": [
     "son 7e degré est haussé",
     "son 6e degré est haussé",
     "ses 6e et 7e degrés sont abaissés",
     "elle n’a pas de tierce mineure"
    ],
    "why": "Le 7e degré haussé devient une sensible, à un demi-ton de la tonique."
   },
   {
    "id": "fact:n1-th-mineur:3",
    "lesson": "n1-th-mineur",
    "src": "La gamme mineure harmonique",
    "type": "fact",
    "q": "Où s’écrit la sensible d’une tonalité mineure ?",
    "answer": "en altération accidentelle, devant la note",
    "options": [
     "en altération accidentelle, devant la note",
     "à l’armure",
     "nulle part : elle est sous-entendue",
     "seulement à la fin de la pièce"
    ],
    "why": "L’armure est celle de la relative majeure ; la sensible s’ajoute à chaque fois."
   },
   {
    "id": "fact:n1-th-mineur:2",
    "lesson": "n1-th-mineur",
    "src": "La gamme mineure harmonique",
    "type": "fact",
    "q": "Quelle est la sensible de fa mineur ?",
    "answer": "mi♮",
    "options": [
     "mi♮",
     "mi♭",
     "fa♯",
     "ré♭"
    ],
    "why": "Le 7e degré, mi♭ à l’armure, haussé d’un demi-ton : mi♮."
   },
   {
    "id": "fact:n1-th-mineur:4",
    "lesson": "n1-th-mineur",
    "src": "La gamme mineure harmonique",
    "type": "fact",
    "q": "Quelle est la sensible de do mineur ?",
    "answer": "si♮",
    "options": [
     "si♮",
     "si♭",
     "do♯",
     "la♭"
    ],
    "why": "Si♭ à l’armure (trois bémols), haussé : si♮."
   },
   {
    "id": "n:mineur-harmonique:4",
    "lesson": "n1-th-mineur",
    "src": "La gamme mineure harmonique",
    "type": "fact",
    "q": "Quelle est la sensible de ré mineur ?",
    "answer": "do♯",
    "options": [
     "do♯",
     "do",
     "ré♭",
     "si♭"
    ],
    "why": "Le 7e degré, do, haussé : do♯."
   },
   {
    "id": "n:mineur-harmonique:5",
    "lesson": "n1-th-mineur",
    "src": "La gamme mineure harmonique",
    "type": "fact",
    "q": "Quelle est la sensible de la mineur ?",
    "answer": "sol♯",
    "options": [
     "sol♯",
     "sol",
     "la♭",
     "fa♯"
    ],
    "why": "Le 7e degré, sol, haussé : sol♯."
   },
   {
    "id": "fact:n1-th-mineur:1",
    "lesson": "n1-th-mineur",
    "src": "Seconde augmentée et mineure mélodique",
    "type": "fact",
    "q": "La gamme mineure mélodique, en montant :",
    "answer": "6e et 7e degrés haussés",
    "options": [
     "6e et 7e degrés haussés",
     "7e degré haussé seulement",
     "6e degré abaissé",
     "identique à la naturelle"
    ],
    "why": "En descendant, elle redevient naturelle."
   },
   {
    "id": "n:mineur-melodique:1",
    "lesson": "n1-th-mineur",
    "src": "Seconde augmentée et mineure mélodique",
    "type": "fact",
    "q": "Dans la gamme mineure harmonique, quel écart entre les degrés 6 et 7 ?",
    "answer": "un ton et demi (seconde augmentée)",
    "options": [
     "un ton et demi (seconde augmentée)",
     "un demi-ton",
     "un ton",
     "deux tons"
    ],
    "why": "En la mineur : fa → sol♯, trois demi-tons."
   },
   {
    "id": "n:mineur-melodique:2",
    "lesson": "n1-th-mineur",
    "src": "Seconde augmentée et mineure mélodique",
    "type": "fact",
    "q": "La mineure mélodique, en descendant :",
    "answer": "reprend la forme naturelle",
    "options": [
     "reprend la forme naturelle",
     "garde les 6e et 7e haussés",
     "hausse seulement le 7e degré",
     "abaisse la tonique"
    ],
    "why": "En descendant, la sensible n’a plus de rôle : sol et fa naturels en la mineur."
   },
   {
    "id": "n:sensible-accidentelle:0",
    "lesson": "n1-th-mineur",
    "src": "Une sensible annonce sa tonalité",
    "type": "fact",
    "q": "Dans un passage en bémols, un si♮ apparaît. Quelle tonalité annonce-t-il ?",
    "answer": "do mineur",
    "options": [
     "do mineur",
     "si mineur",
     "mi♭ majeur",
     "sol mineur"
    ],
    "why": "Si♮ est la sensible de do : un demi-ton au-dessus."
   },
   {
    "id": "n:sensible-accidentelle:1",
    "lesson": "n1-th-mineur",
    "src": "Une sensible annonce sa tonalité",
    "type": "fact",
    "q": "Un la♮ apparaît dans une pièce à cinq bémols. Il annonce…",
    "answer": "si♭ mineur",
    "options": [
     "si♭ mineur",
     "la mineur",
     "ré♭ majeur",
     "fa mineur"
    ],
    "why": "La♮ : sensible de si♭."
   },
   {
    "id": "n:sensible-accidentelle:2",
    "lesson": "n1-th-mineur",
    "src": "Une sensible annonce sa tonalité",
    "type": "fact",
    "q": "Un do♯ dans une pièce à un bémol annonce…",
    "answer": "ré mineur",
    "options": [
     "ré mineur",
     "do mineur",
     "fa majeur",
     "la mineur"
    ],
    "why": "Do♯ : sensible de ré. Ré mineur, la relative de fa majeur."
   }
  ]
 },
 {
  "id": "n1-th-intervalles",
  "level": "n1",
  "title": "Les intervalles",
  "summary": "Un intervalle, c’est la distance entre deux notes. On le nomme en deux temps : combien de noms de notes (la quantité), puis combien de demi-tons (la qualité). Le clavier fait le calcul pour toi.",
  "notions": [
   {
    "title": "La quantité d’un intervalle",
    "text": "<p>On compte les <b>noms de notes</b>, extrémités comprises : 2 seconde, 3 tierce, 4 quarte, 5 quinte, 6 sixte, 7 septième, 8 octave.</p><p>Les altérations ne changent pas la quantité.</p>"
   },
   {
    "title": "Lire un intervalle sur la portée",
    "text": "<ul><li>Même type de position (ligne – ligne, interligne – interligne) : <b>tierce, quinte, septième</b>.</li><li>Une ligne et un interligne : <b>seconde, quarte, sixte, octave</b>.</li></ul>"
   },
   {
    "title": "Les demi-tons des intervalles",
    "text": "<p><b>Tierce mineure 3 · tierce majeure 4 · quarte juste 5 · quinte juste 7.</b></p><p>Seconde mineure 1, majeure 2 · triton 6 · sixte mineure 8, majeure 9 · septième mineure 10, majeure 11 · octave 12.</p><p>Sur une partition, lis d’abord l’armure : en fa mineur, la – do est la♭ – do, 4 demi-tons.</p>"
   },
   {
    "title": "Justes, majeures ou mineures",
    "text": "<ul><li><b>Justes</b> : quarte, quinte, octave (et unisson).</li><li><b>Majeures ou mineures</b> : seconde, tierce, sixte, septième.</li><li>Le nom de la note d’arrivée est fixé par la quantité : une tierce au-dessus de ré est un fa (fa ou fa♯).</li></ul>"
   },
   {
    "title": "Le renversement d’un intervalle",
    "text": "<p>Renversé, un intervalle change de quantité (3 ↔ 6, 2 ↔ 7, 4 ↔ 5 : la somme fait 9) et de qualité (majeur ↔ mineur ; juste reste juste).</p>"
   },
   {
    "title": "Consonances et dissonances",
    "text": "<p><b>Consonances</b> (stables) : octave, quinte, tierces, sixtes. <b>Dissonances</b> (tendues) : secondes, septièmes, triton. Une dissonance se résout en général par un petit pas vers une consonance.</p>"
   }
  ],
  "core": [],
  "traps": [],
  "essentials": [],
  "items": [
   {
    "id": "fact:n1-th-intervalles:0",
    "lesson": "n1-th-intervalles",
    "src": "La quantité d’un intervalle",
    "type": "fact",
    "q": "do – mi, quel intervalle ?",
    "answer": "une tierce",
    "options": [
     "une tierce",
     "une seconde",
     "une quarte",
     "une quinte"
    ],
    "why": "On compte les noms de notes : do, ré, mi = 3."
   },
   {
    "id": "n:iv-quantite:1",
    "lesson": "n1-th-intervalles",
    "src": "La quantité d’un intervalle",
    "type": "fact",
    "q": "ré – la, quelle quantité ?",
    "answer": "une quinte",
    "options": [
     "une quinte",
     "une quarte",
     "une sixte",
     "une tierce"
    ],
    "why": "Ré, mi, fa, sol, la : 5 noms."
   },
   {
    "id": "n:iv-quantite:2",
    "lesson": "n1-th-intervalles",
    "src": "La quantité d’un intervalle",
    "type": "fact",
    "q": "sol – fa (en montant), quelle quantité ?",
    "answer": "une septième",
    "options": [
     "une septième",
     "une seconde",
     "une sixte",
     "une octave"
    ],
    "why": "Sol, la, si, do, ré, mi, fa : 7 noms."
   },
   {
    "id": "n:iv-portee:0",
    "lesson": "n1-th-intervalles",
    "src": "Lire un intervalle sur la portée",
    "type": "fact",
    "q": "Deux notes sur deux lignes voisines : quel intervalle ?",
    "answer": "une tierce",
    "options": [
     "une tierce",
     "une seconde",
     "une quarte",
     "une quinte"
    ],
    "why": "Lignes voisines : on saute un interligne, donc trois noms."
   },
   {
    "id": "n:iv-portee:1",
    "lesson": "n1-th-intervalles",
    "src": "Lire un intervalle sur la portée",
    "type": "fact",
    "q": "Une note sur une ligne, l’autre dans l’interligne juste au-dessus :",
    "answer": "une seconde",
    "options": [
     "une seconde",
     "une tierce",
     "une quarte",
     "un unisson"
    ],
    "why": "Deux positions voisines : deux noms."
   },
   {
    "id": "quiz:n1-th-intervalles:ivs-q",
    "lesson": "n1-th-intervalles",
    "src": "Lire un intervalle sur la portée",
    "type": "quiz",
    "cfg": {
     "kind": "intervalsight",
     "quality": false,
     "set": [
      "2M",
      "3M",
      "4J",
      "5J",
      "6M",
      "7m",
      "8ve"
     ],
     "title": "Sur la portée : la quantité"
    }
   },
   {
    "id": "n:iv-qualite:0",
    "lesson": "n1-th-intervalles",
    "src": "Les demi-tons des intervalles",
    "type": "fact",
    "q": "Combien de demi-tons dans une tierce majeure ?",
    "answer": "4",
    "options": [
     "4",
     "3",
     "5",
     "2"
    ],
    "why": "Do → mi : do♯, ré, ré♯, mi."
   },
   {
    "id": "n:iv-qualite:1",
    "lesson": "n1-th-intervalles",
    "src": "Les demi-tons des intervalles",
    "type": "fact",
    "q": "Combien de demi-tons dans une tierce mineure ?",
    "answer": "3",
    "options": [
     "3",
     "4",
     "2",
     "5"
    ],
    "why": "Do → mi♭ : do♯, ré, mi♭."
   },
   {
    "id": "n:iv-qualite:2",
    "lesson": "n1-th-intervalles",
    "src": "Les demi-tons des intervalles",
    "type": "fact",
    "q": "Combien de demi-tons dans une quarte juste ?",
    "answer": "5",
    "options": [
     "5",
     "4",
     "6",
     "7"
    ],
    "why": "Do → fa."
   },
   {
    "id": "fact:n1-th-intervalles:1",
    "lesson": "n1-th-intervalles",
    "src": "Les demi-tons des intervalles",
    "type": "fact",
    "q": "Combien de demi-tons dans une quinte juste ?",
    "answer": "7",
    "options": [
     "7",
     "5",
     "6",
     "8"
    ],
    "why": "Do → sol : sept demi-tons."
   },
   {
    "id": "fact:n1-th-intervalles:3",
    "lesson": "n1-th-intervalles",
    "src": "Les demi-tons des intervalles",
    "type": "fact",
    "q": "Combien de demi-tons dans une sixte majeure et une septième mineure ?",
    "answer": "9 et 10",
    "options": [
     "9 et 10",
     "8 et 10",
     "9 et 11",
     "10 et 11"
    ],
    "why": "Do → la : 9 ; do → si♭ : 10. On les confond souvent."
   },
   {
    "id": "fact:n1-th-intervalles:4",
    "lesson": "n1-th-intervalles",
    "src": "Les demi-tons des intervalles",
    "type": "fact",
    "q": "En fa mineur, que vaut la – do (avec l’armure) ?",
    "answer": "une tierce majeure (la♭ – do)",
    "options": [
     "une tierce majeure (la♭ – do)",
     "une tierce mineure",
     "une quarte",
     "une seconde augmentée"
    ],
    "why": "L’armure change le la en la♭ : la♭ → do, 4 demi-tons."
   },
   {
    "id": "quiz:n1-th-intervalles:ivs",
    "lesson": "n1-th-intervalles",
    "src": "Les demi-tons des intervalles",
    "type": "quiz",
    "cfg": {
     "kind": "intervalsight",
     "set": [
      "2m",
      "2M",
      "3m",
      "3M",
      "4J",
      "5J",
      "6m",
      "6M",
      "7m",
      "7M",
      "8ve"
     ],
     "title": "Sur la portée : quantité et qualité"
    }
   },
   {
    "id": "n:iv-justes:0",
    "lesson": "n1-th-intervalles",
    "src": "Justes, majeures ou mineures",
    "type": "fact",
    "q": "Quels intervalles sont dits « justes » ?",
    "answer": "quarte, quinte et octave",
    "options": [
     "quarte, quinte et octave",
     "tierce, sixte et octave",
     "seconde, quarte et septième",
     "tous les intervalles consonants"
    ],
    "why": "Les autres (2, 3, 6, 7) sont majeurs ou mineurs."
   },
   {
    "id": "n:iv-justes:1",
    "lesson": "n1-th-intervalles",
    "src": "Justes, majeures ou mineures",
    "type": "fact",
    "q": "Une quinte peut-elle être « majeure » ?",
    "answer": "non : elle est juste (ou augmentée, diminuée)",
    "options": [
     "non : elle est juste (ou augmentée, diminuée)",
     "oui, si elle a 7 demi-tons",
     "oui, en mode majeur",
     "seulement à la basse"
    ],
    "why": "Quartes, quintes et octaves : justes."
   },
   {
    "id": "n:iv-justes:2",
    "lesson": "n1-th-intervalles",
    "src": "Justes, majeures ou mineures",
    "type": "fact",
    "q": "Quelle note est une tierce majeure au-dessus de ré ?",
    "answer": "fa♯",
    "options": [
     "fa♯",
     "sol♭",
     "fa",
     "mi♯"
    ],
    "why": "Trois noms (ré, mi, fa) et 4 demi-tons : fa♯. Sol♭ a le bon son mais le mauvais nom."
   },
   {
    "id": "n:iv-justes:3",
    "lesson": "n1-th-intervalles",
    "src": "Justes, majeures ou mineures",
    "type": "fact",
    "q": "fa – si, quel intervalle ?",
    "answer": "une quarte augmentée (triton)",
    "options": [
     "une quarte augmentée (triton)",
     "une quarte juste",
     "une quinte juste",
     "une quinte diminuée"
    ],
    "why": "Quatre noms, 6 demi-tons : la quarte juste (fa – si♭) agrandie."
   },
   {
    "id": "n:iv-justes:4",
    "lesson": "n1-th-intervalles",
    "src": "Justes, majeures ou mineures",
    "type": "quiz",
    "cfg": {
     "kind": "ivfind",
     "set": [
      "2m",
      "2M",
      "3m",
      "3M",
      "4J",
      "5J",
      "6M",
      "7m"
     ],
     "title": "Trouver la note à un intervalle donné"
    }
   },
   {
    "id": "fact:n1-th-intervalles:2",
    "lesson": "n1-th-intervalles",
    "src": "Le renversement d’un intervalle",
    "type": "fact",
    "q": "Que devient une tierce majeure renversée ?",
    "answer": "une sixte mineure",
    "options": [
     "une sixte mineure",
     "une sixte majeure",
     "une quinte juste",
     "une tierce mineure"
    ],
    "why": "Renversement : 9 moins la quantité (3 → 6), et majeur devient mineur."
   },
   {
    "id": "n:iv-renversement:1",
    "lesson": "n1-th-intervalles",
    "src": "Le renversement d’un intervalle",
    "type": "fact",
    "q": "Que devient une quarte juste renversée ?",
    "answer": "une quinte juste",
    "options": [
     "une quinte juste",
     "une quinte diminuée",
     "une quarte juste",
     "une sixte mineure"
    ],
    "why": "9 − 4 = 5, et juste reste juste : do – fa devient fa – do."
   },
   {
    "id": "n:consonances:0",
    "lesson": "n1-th-intervalles",
    "src": "Consonances et dissonances",
    "type": "fact",
    "q": "Lequel de ces intervalles est une dissonance ?",
    "answer": "la septième",
    "options": [
     "la septième",
     "la tierce",
     "la sixte",
     "la quinte"
    ],
    "why": "Secondes, septièmes et triton frottent."
   },
   {
    "id": "n:consonances:1",
    "lesson": "n1-th-intervalles",
    "src": "Consonances et dissonances",
    "type": "fact",
    "q": "Le triton, c’est…",
    "answer": "6 demi-tons : quarte augmentée ou quinte diminuée",
    "options": [
     "6 demi-tons : quarte augmentée ou quinte diminuée",
     "7 demi-tons : une quinte juste",
     "5 demi-tons : une quarte juste",
     "une octave moins un demi-ton"
    ],
    "why": "Fa – si : instable, il veut se résoudre."
   }
  ]
 },
 {
  "id": "n1-th-accords",
  "level": "n1",
  "title": "Les accords de trois sons",
  "summary": "Un accord de trois sons, ce sont deux tierces empilées. Selon la taille de ces tierces, il est majeur, mineur, diminué ou augmenté. Sur chaque note d’une gamme, on en construit un : les accords de la tonalité.",
  "notions": [
   {
    "title": "Accord majeur, accord mineur",
    "text": "<ul><li><b>Majeur</b> : tierce majeure (4 demi-tons) + tierce mineure (3). Do – mi – sol.</li><li><b>Mineur</b> : tierce mineure (3) + tierce majeure (4). Do – mi♭ – sol.</li><li>Dans les deux, la quinte est juste : 7 demi-tons.</li></ul>"
   },
   {
    "title": "Accord diminué, accord augmenté",
    "text": "<p><b>Diminué</b> : deux tierces mineures (si – ré – fa). <b>Augmenté</b> : deux tierces majeures (do – mi – sol♯). Les deux sont instables.</p>"
   },
   {
    "title": "Les accords d’une tonalité majeure",
    "text": "<p><b>I IV V</b> : majeurs · <b>ii iii vi</b> : mineurs · <b>vii°</b> : diminué. Le même schéma dans toutes les tonalités majeures.</p>"
   },
   {
    "title": "Les accords de fa mineur (et du mineur)",
    "text": "<p>En mineur : <b>i</b> et <b>iv</b> mineurs ; <b>V majeur</b> grâce à la sensible ; <b>III</b> et <b>VI</b> majeurs ; ii° diminué ; VII majeur (sans sensible) ou vii° diminué (avec).</p><p>Fa mineur : fa m · sol dim. · la♭ · si♭ m · do · ré♭ · mi♭ / mi dim.</p>"
   }
  ],
  "core": [],
  "traps": [],
  "essentials": [],
  "items": [
   {
    "id": "fact:n1-th-accords:0",
    "lesson": "n1-th-accords",
    "src": "Accord majeur, accord mineur",
    "type": "fact",
    "q": "Comment est construit un accord majeur ?",
    "answer": "tierce majeure, puis tierce mineure",
    "options": [
     "tierce majeure, puis tierce mineure",
     "tierce mineure, puis tierce majeure",
     "deux tierces majeures",
     "deux tierces mineures"
    ],
    "why": "Do – mi (4 demi-tons), mi – sol (3)."
   },
   {
    "id": "n:accord-maj-min:1",
    "lesson": "n1-th-accords",
    "src": "Accord majeur, accord mineur",
    "type": "fact",
    "q": "Comment est construit un accord mineur ?",
    "answer": "tierce mineure, puis tierce majeure",
    "options": [
     "tierce mineure, puis tierce majeure",
     "tierce majeure, puis tierce mineure",
     "deux tierces mineures",
     "une quarte et une tierce"
    ],
    "why": "Do – mi♭ (3 demi-tons), mi♭ – sol (4)."
   },
   {
    "id": "n:accord-maj-min:2",
    "lesson": "n1-th-accords",
    "src": "Accord majeur, accord mineur",
    "type": "fact",
    "q": "Quelles notes forment l’accord de ré majeur ?",
    "answer": "ré – fa♯ – la",
    "options": [
     "ré – fa♯ – la",
     "ré – fa – la",
     "ré – sol♭ – la",
     "ré – fa♯ – la♯"
    ],
    "why": "Ré → fa♯ : 4 demi-tons ; ré → la : 7."
   },
   {
    "id": "n:accord-maj-min:3",
    "lesson": "n1-th-accords",
    "src": "Accord majeur, accord mineur",
    "type": "fact",
    "q": "Quelles notes forment l’accord de sol mineur ?",
    "answer": "sol – si♭ – ré",
    "options": [
     "sol – si♭ – ré",
     "sol – si – ré",
     "sol – la♯ – ré",
     "sol – si♭ – ré♭"
    ],
    "why": "Sol → si♭ : 3 demi-tons ; sol → ré : 7."
   },
   {
    "id": "n:accord-maj-min:4",
    "lesson": "n1-th-accords",
    "src": "Accord majeur, accord mineur",
    "type": "quiz",
    "cfg": {
     "kind": "chordspell",
     "set": [
      "M",
      "m"
     ],
     "title": "Les notes d’un accord"
    }
   },
   {
    "id": "fact:n1-th-accords:1",
    "lesson": "n1-th-accords",
    "src": "Accord diminué, accord augmenté",
    "type": "fact",
    "q": "Comment est construit un accord diminué ?",
    "answer": "deux tierces mineures",
    "options": [
     "deux tierces mineures",
     "deux tierces majeures",
     "tierce majeure, puis tierce mineure",
     "tierce mineure, puis quarte"
    ],
    "why": "Si – ré – fa : 3 + 3 demi-tons."
   },
   {
    "id": "n:accord-dim-aug:1",
    "lesson": "n1-th-accords",
    "src": "Accord diminué, accord augmenté",
    "type": "fact",
    "q": "Comment est construit un accord augmenté ?",
    "answer": "deux tierces majeures",
    "options": [
     "deux tierces majeures",
     "deux tierces mineures",
     "tierce mineure, puis tierce majeure",
     "une quinte juste et une tierce"
    ],
    "why": "Do – mi – sol♯ : 4 + 4 demi-tons."
   },
   {
    "id": "n:accord-dim-aug:2",
    "lesson": "n1-th-accords",
    "src": "Accord diminué, accord augmenté",
    "type": "fact",
    "q": "si – ré – fa est un accord…",
    "answer": "diminué",
    "options": [
     "diminué",
     "mineur",
     "majeur",
     "augmenté"
    ],
    "why": "Si → ré : 3 demi-tons ; ré → fa : 3."
   },
   {
    "id": "fact:n1-th-accords:2",
    "lesson": "n1-th-accords",
    "src": "Les accords d’une tonalité majeure",
    "type": "fact",
    "q": "En majeur, quels degrés portent un accord mineur ?",
    "answer": "ii, iii et vi",
    "options": [
     "ii, iii et vi",
     "I, IV et V",
     "ii, IV et vii",
     "iii, V et vi"
    ],
    "why": "I IV V majeurs, ii iii vi mineurs, vii° diminué."
   },
   {
    "id": "n:accords-majeur:1",
    "lesson": "n1-th-accords",
    "src": "Les accords d’une tonalité majeure",
    "type": "fact",
    "q": "En majeur, quel degré porte un accord diminué ?",
    "answer": "le 7e (vii°)",
    "options": [
     "le 7e (vii°)",
     "le 2e",
     "le 4e",
     "le 6e"
    ],
    "why": "En do : si – ré – fa."
   },
   {
    "id": "n:accords-majeur:2",
    "lesson": "n1-th-accords",
    "src": "Les accords d’une tonalité majeure",
    "type": "fact",
    "q": "En sol majeur, quel accord porte le 5e degré ?",
    "answer": "ré majeur",
    "options": [
     "ré majeur",
     "ré mineur",
     "do majeur",
     "mi mineur"
    ],
    "why": "Ré – fa♯ – la : le V, majeur."
   },
   {
    "id": "n:accords-majeur:3",
    "lesson": "n1-th-accords",
    "src": "Les accords d’une tonalité majeure",
    "type": "quiz",
    "cfg": {
     "kind": "triadkey",
     "keys": [
      "C",
      "G",
      "F",
      "D",
      "Bb"
     ],
     "title": "Les accords d’une tonalité"
    }
   },
   {
    "id": "fact:n1-th-accords:3",
    "lesson": "n1-th-accords",
    "src": "Les accords de fa mineur (et du mineur)",
    "type": "fact",
    "q": "En fa mineur, quelle est la nature de la♭ – do – mi♭ ?",
    "answer": "majeur (III)",
    "options": [
     "majeur (III)",
     "mineur (iii)",
     "diminué",
     "augmenté"
    ],
    "why": "La♭ → do : 4 demi-tons. Regarde toujours l’armure avant de juger."
   },
   {
    "id": "n:accords-mineur:1",
    "lesson": "n1-th-accords",
    "src": "Les accords de fa mineur (et du mineur)",
    "type": "fact",
    "q": "En fa mineur, quel est l’accord de dominante ?",
    "answer": "do majeur (do – mi♮ – sol)",
    "options": [
     "do majeur (do – mi♮ – sol)",
     "do mineur (do – mi♭ – sol)",
     "mi♭ majeur",
     "si♭ mineur"
    ],
    "why": "Avec la sensible mi♮ : majeur."
   },
   {
    "id": "n:accords-mineur:2",
    "lesson": "n1-th-accords",
    "src": "Les accords de fa mineur (et du mineur)",
    "type": "fact",
    "q": "En mineur, quelle est la nature de l’accord V ?",
    "answer": "majeur, grâce à la sensible",
    "options": [
     "majeur, grâce à la sensible",
     "mineur, comme la tonique",
     "diminué",
     "augmenté"
    ],
    "why": "Le 7e degré haussé donne une tierce majeure à l’accord de dominante."
   },
   {
    "id": "n:accords-mineur:3",
    "lesson": "n1-th-accords",
    "src": "Les accords de fa mineur (et du mineur)",
    "type": "quiz",
    "cfg": {
     "kind": "triadkey",
     "keys": [
      "Fm",
      "Am",
      "Dm",
      "Cm"
     ],
     "degrees": [
      1,
      4,
      5,
      6
     ],
     "title": "Les accords d’une tonalité mineure"
    }
   }
  ]
 },
 {
  "id": "n1-th-renv",
  "level": "n1",
  "title": "Renversements et chiffrage",
  "summary": "Le même accord peut avoir une autre note à la basse : on dit qu’il est renversé. Pour le reconnaître, on range ses notes en tierces ; pour l’écrire en abrégé, un petit chiffre : 6 ou 6/4.",
  "notions": [
   {
    "title": "Trouver la fondamentale",
    "text": "<p>Range les notes en <b>tierces superposées</b> (une note sur deux). La note du bas de la pile est la <b>fondamentale</b>. Puis regarde la vraie basse : fondamentale, tierce ou quinte ?</p>"
   },
   {
    "title": "Positions et chiffrage",
    "text": "<p>Fondamentale à la basse : <b>état fondamental</b> (5). Tierce à la basse : <b>1<sup>er</sup> renversement</b> (6). Quinte à la basse : <b>2<sup>e</sup> renversement</b> (6/4).</p>"
   },
   {
    "title": "Les positions de la septième de dominante",
    "text": "<p>Fondamentale à la basse : <b>V7</b> · tierce : <b>V6/5</b> · quinte : <b>V4/3</b> · septième : <b>V4/2</b>.</p>"
   }
  ],
  "core": [],
  "traps": [],
  "essentials": [],
  "items": [
   {
    "id": "fact:n1-th-renv:4",
    "lesson": "n1-th-renv",
    "src": "Trouver la fondamentale",
    "type": "fact",
    "q": "Comment trouver la fondamentale d’un accord renversé ?",
    "answer": "ranger ses notes en tierces superposées",
    "options": [
     "ranger ses notes en tierces superposées",
     "prendre la note la plus grave",
     "prendre la note la plus aiguë",
     "chercher la note répétée"
    ],
    "why": "La note du bas de la pile de tierces est la fondamentale."
   },
   {
    "id": "fact:n1-th-renv:2",
    "lesson": "n1-th-renv",
    "src": "Trouver la fondamentale",
    "type": "fact",
    "q": "mi – sol – do est un accord de…",
    "answer": "do, au premier renversement",
    "options": [
     "do, au premier renversement",
     "mi mineur",
     "sol, au deuxième renversement",
     "do, au deuxième renversement"
    ],
    "why": "Rangé en tierces : do – mi – sol. La basse mi est la tierce."
   },
   {
    "id": "n:trouver-fondamentale:2",
    "lesson": "n1-th-renv",
    "src": "Trouver la fondamentale",
    "type": "fact",
    "q": "la – do – fa est un accord de…",
    "answer": "fa majeur, au premier renversement",
    "options": [
     "fa majeur, au premier renversement",
     "la mineur",
     "do majeur, au deuxième renversement",
     "fa majeur, à l’état fondamental"
    ],
    "why": "Fa – la – do ; la basse la est la tierce."
   },
   {
    "id": "fact:n1-th-renv:0",
    "lesson": "n1-th-renv",
    "src": "Positions et chiffrage",
    "type": "fact",
    "q": "Accord avec la tierce à la basse : quel chiffrage ?",
    "answer": "6 (premier renversement)",
    "options": [
     "6 (premier renversement)",
     "6/4 (deuxième renversement)",
     "5 (état fondamental)",
     "7"
    ],
    "why": "Mi – sol – do : la fondamentale est une sixte au-dessus de la basse."
   },
   {
    "id": "fact:n1-th-renv:1",
    "lesson": "n1-th-renv",
    "src": "Positions et chiffrage",
    "type": "fact",
    "q": "Accord avec la quinte à la basse : quel chiffrage ?",
    "answer": "6/4 (deuxième renversement)",
    "options": [
     "6/4 (deuxième renversement)",
     "6 (premier renversement)",
     "5 (état fondamental)",
     "4/3"
    ],
    "why": "Sol – do – mi : quarte et sixte au-dessus de la basse."
   },
   {
    "id": "n:renversements:2",
    "lesson": "n1-th-renv",
    "src": "Positions et chiffrage",
    "type": "fact",
    "q": "Que signifie « do/mi » ?",
    "answer": "l’accord de do avec mi à la basse",
    "options": [
     "l’accord de do avec mi à la basse",
     "deux accords : do puis mi",
     "do et mi joués ensemble",
     "do mineur"
    ],
    "why": "Notation anglo-saxonne : accord / basse."
   },
   {
    "id": "quiz:n1-th-renv:chs",
    "lesson": "n1-th-renv",
    "src": "Positions et chiffrage",
    "type": "quiz",
    "cfg": {
     "kind": "chordsight",
     "set": [
      "M",
      "m"
     ],
     "inversions": [
      0,
      1,
      2
     ],
     "title": "Sur la portée : nature et position"
    }
   },
   {
    "id": "fact:n1-th-renv:3",
    "lesson": "n1-th-renv",
    "src": "Les positions de la septième de dominante",
    "type": "fact",
    "q": "Septième de dominante avec la quinte à la basse : quel chiffrage ?",
    "answer": "4/3",
    "options": [
     "4/3",
     "6/5",
     "4/2",
     "6/4"
    ],
    "why": "V7, V6/5, V4/3, V4/2 : tierce, quinte, septième à la basse."
   },
   {
    "id": "n:v7-positions:1",
    "lesson": "n1-th-renv",
    "src": "Les positions de la septième de dominante",
    "type": "fact",
    "q": "Septième de dominante avec la tierce (la sensible) à la basse : quel chiffrage ?",
    "answer": "6/5",
    "options": [
     "6/5",
     "4/3",
     "4/2",
     "6"
    ],
    "why": "En fa mineur : do 7 avec mi♮ à la basse, comme à la mesure 2 de ton nocturne."
   },
   {
    "id": "n:v7-positions:2",
    "lesson": "n1-th-renv",
    "src": "Les positions de la septième de dominante",
    "type": "fact",
    "q": "Septième de dominante avec la septième à la basse : quel chiffrage ?",
    "answer": "4/2",
    "options": [
     "4/2",
     "4/3",
     "6/5",
     "7"
    ],
    "why": "La septième à la basse veut descendre : V4/2 va souvent vers I6."
   }
  ]
 },
 {
  "id": "n1-th-fonctions",
  "level": "n1",
  "title": "Degrés et fonctions : tonique, sous-dominante, dominante",
  "summary": "Chaque accord joue un rôle : le repos (tonique), l’éloignement (sous-dominante) ou la tension (dominante). Reconnaître ces trois rôles, c’est savoir où va la musique, donc comment la phraser.",
  "notions": [
   {
    "title": "Les trois fonctions",
    "text": "<ul><li><b>Tonique (T)</b> : I, le repos, la maison.</li><li><b>Sous-dominante (SD)</b> : IV, on s’éloigne, on prépare.</li><li><b>Dominante (D)</b> : V (et V7), la tension, qui appelle le retour à I.</li></ul>"
   },
   {
    "title": "Le chemin T – SD – D – T",
    "text": "<p>Le mouvement de base de la musique tonale : <b>T – SD – D – T</b>. En fa mineur : fa m – si♭ m – do 7 – fa m. En do majeur : do – fa – sol 7 – do.</p>"
   },
   {
    "title": "Quels accords pour quelle fonction",
    "text": "<p><b>T</b> : I, et vi qui le remplace · <b>SD</b> : IV et ii · <b>D</b> : V, V7, vii°. Un remplaçant partage deux notes avec l’accord qu’il remplace.</p>"
   },
   {
    "title": "La résolution de V7",
    "text": "<p>Dans V7 → I : la <b>sensible monte</b> d’un demi-ton vers la tonique ; la <b>septième descend</b> d’un degré. En fa mineur : mi♮ → fa, si♭ → la♭.</p>"
   },
   {
    "title": "Le 6/4 de cadence",
    "text": "<p>I6/4 (ou i6/4) juste avant V : la basse est la dominante, les voix du haut retardent l’accord de V. C’est une <b>dominante déguisée</b>.</p>"
   }
  ],
  "core": [],
  "traps": [],
  "essentials": [],
  "items": [
   {
    "id": "n:fonctions-trois:0",
    "lesson": "n1-th-fonctions",
    "src": "Les trois fonctions",
    "type": "fact",
    "q": "Quel accord crée la tension qui appelle la tonique ?",
    "answer": "la dominante (V)",
    "options": [
     "la dominante (V)",
     "la sous-dominante (IV)",
     "la tonique (I)",
     "le vi"
    ],
    "why": "V, surtout avec sa septième : il réclame I."
   },
   {
    "id": "n:fonctions-trois:1",
    "lesson": "n1-th-fonctions",
    "src": "Les trois fonctions",
    "type": "fact",
    "q": "En do majeur, quelle est la fonction de fa majeur ?",
    "answer": "sous-dominante",
    "options": [
     "sous-dominante",
     "dominante",
     "tonique",
     "aucune"
    ],
    "why": "Fa majeur est le IV de do."
   },
   {
    "id": "n:fonctions-trois:2",
    "lesson": "n1-th-fonctions",
    "src": "Les trois fonctions",
    "type": "fact",
    "q": "En do majeur, quelle est la fonction de sol 7 ?",
    "answer": "dominante",
    "options": [
     "dominante",
     "sous-dominante",
     "tonique",
     "aucune"
    ],
    "why": "Sol 7 est le V7 de do."
   },
   {
    "id": "fact:n1-th-fonctions:1",
    "lesson": "n1-th-fonctions",
    "src": "Le chemin T – SD – D – T",
    "type": "fact",
    "q": "Quel est le mouvement de base de la musique tonale ?",
    "answer": "T – SD – D – T",
    "options": [
     "T – SD – D – T",
     "T – D – SD – T",
     "SD – T – D – SD",
     "D – T – SD – D"
    ],
    "why": "Repos, éloignement, tension, retour."
   },
   {
    "id": "n:chemin-tsdt:1",
    "lesson": "n1-th-fonctions",
    "src": "Le chemin T – SD – D – T",
    "type": "fact",
    "q": "En fa mineur, quel enchaînement suit le chemin T – SD – D – T ?",
    "answer": "fa m – si♭ m – do 7 – fa m",
    "options": [
     "fa m – si♭ m – do 7 – fa m",
     "fa m – do 7 – si♭ m – fa m",
     "si♭ m – fa m – do 7 – si♭ m",
     "fa m – mi♭ – ré♭ – do"
    ],
    "why": "i – iv – V7 – i."
   },
   {
    "id": "fact:n1-th-fonctions:0",
    "lesson": "n1-th-fonctions",
    "src": "Quels accords pour quelle fonction",
    "type": "fact",
    "q": "Quelle est la fonction de l’accord ii ?",
    "answer": "sous-dominante",
    "options": [
     "sous-dominante",
     "dominante",
     "tonique",
     "aucune"
    ],
    "why": "ii partage deux notes avec IV : il prépare la dominante."
   },
   {
    "id": "fact:n1-th-fonctions:4",
    "lesson": "n1-th-fonctions",
    "src": "Quels accords pour quelle fonction",
    "type": "fact",
    "q": "Quels accords ont une fonction de dominante ?",
    "answer": "V, V7 et vii°",
    "options": [
     "V, V7 et vii°",
     "IV et ii",
     "I et vi",
     "iii et vi"
    ],
    "why": "Tous contiennent la sensible."
   },
   {
    "id": "n:fonctions-accords:2",
    "lesson": "n1-th-fonctions",
    "src": "Quels accords pour quelle fonction",
    "type": "fact",
    "q": "Quel accord remplace souvent la tonique ?",
    "answer": "vi",
    "options": [
     "vi",
     "ii",
     "IV",
     "vii°"
    ],
    "why": "vi partage deux notes avec I (en do : la m et do ont do et mi)."
   },
   {
    "id": "n:fonctions-accords:3",
    "lesson": "n1-th-fonctions",
    "src": "Quels accords pour quelle fonction",
    "type": "quiz",
    "cfg": {
     "kind": "funckey",
     "keys": [
      "C",
      "G",
      "F",
      "D",
      "Fm"
     ],
     "title": "Fonctions : tonique, sous-dominante, dominante"
    }
   },
   {
    "id": "fact:n1-th-fonctions:2",
    "lesson": "n1-th-fonctions",
    "src": "La résolution de V7",
    "type": "fact",
    "q": "Dans V7, que fait la septième ?",
    "answer": "elle descend",
    "options": [
     "elle descend",
     "elle monte",
     "elle reste en place",
     "elle saute à l’octave"
    ],
    "why": "Fa → mi dans sol 7 → do ; si♭ → la♭ dans do 7 → fa mineur."
   },
   {
    "id": "n:v7-resolution:1",
    "lesson": "n1-th-fonctions",
    "src": "La résolution de V7",
    "type": "fact",
    "q": "Dans V7 → I, que fait la sensible ?",
    "answer": "elle monte vers la tonique",
    "options": [
     "elle monte vers la tonique",
     "elle descend vers la dominante",
     "elle reste en place",
     "elle disparaît"
    ],
    "why": "Si → do dans sol 7 → do."
   },
   {
    "id": "n:v7-resolution:2",
    "lesson": "n1-th-fonctions",
    "src": "La résolution de V7",
    "type": "fact",
    "q": "Quel triton contient do 7 (en fa mineur) ?",
    "answer": "mi♮ – si♭",
    "options": [
     "mi♮ – si♭",
     "do – sol",
     "do – mi",
     "sol – si♭"
    ],
    "why": "La sensible et la septième : six demi-tons, qui se resserrent sur fa – la♭."
   },
   {
    "id": "fact:n1-th-fonctions:3",
    "lesson": "n1-th-fonctions",
    "src": "Le 6/4 de cadence",
    "type": "fact",
    "q": "Quelle est la fonction du 6/4 de cadence (i6/4) ?",
    "answer": "dominante : il prépare V",
    "options": [
     "dominante : il prépare V",
     "tonique : c’est l’accord de I",
     "sous-dominante",
     "aucune : c’est un accident"
    ],
    "why": "Sa basse est la dominante ; il se résout sur V."
   },
   {
    "id": "n:64-cadence:1",
    "lesson": "n1-th-fonctions",
    "src": "Le 6/4 de cadence",
    "type": "fact",
    "q": "Dans le 6/4 de cadence, quelle note est à la basse ?",
    "answer": "la dominante",
    "options": [
     "la dominante",
     "la tonique",
     "la sous-dominante",
     "la sensible"
    ],
    "why": "Do/sol en do majeur : sol à la basse."
   }
  ]
 },
 {
  "id": "n1-th-cadences",
  "level": "n1",
  "title": "Les cadences",
  "summary": "Les cadences sont la ponctuation de la musique : un point final, une virgule, un « amen », une surprise. Quatre enchaînements de deux accords, à reconnaître à l’oreille et sur la partition.",
  "notions": [
   {
    "title": "Les quatre cadences",
    "text": "<ul><li><b>Parfaite</b> : V – I (état fondamental, tonique en haut) : le point final.</li><li><b>Demi-cadence</b> : arrêt sur V : la virgule, la question.</li><li><b>Plagale</b> : IV – I : l’« amen ».</li><li><b>Rompue</b> : V – vi : la surprise, la phrase repart.</li></ul>"
   }
  ],
  "core": [],
  "traps": [],
  "essentials": [],
  "items": [
   {
    "id": "fact:n1-th-cadences:0",
    "lesson": "n1-th-cadences",
    "src": "Les quatre cadences",
    "type": "fact",
    "q": "V – I, les deux accords à l’état fondamental :",
    "answer": "cadence parfaite",
    "options": [
     "cadence parfaite",
     "demi-cadence",
     "cadence plagale",
     "cadence rompue"
    ],
    "why": "Le point final."
   },
   {
    "id": "fact:n1-th-cadences:1",
    "lesson": "n1-th-cadences",
    "src": "Les quatre cadences",
    "type": "fact",
    "q": "Une phrase qui s’arrête sur V :",
    "answer": "demi-cadence",
    "options": [
     "demi-cadence",
     "cadence parfaite",
     "cadence rompue",
     "cadence plagale"
    ],
    "why": "Une virgule, une question."
   },
   {
    "id": "fact:n1-th-cadences:2",
    "lesson": "n1-th-cadences",
    "src": "Les quatre cadences",
    "type": "fact",
    "q": "V – vi :",
    "answer": "cadence rompue",
    "options": [
     "cadence rompue",
     "cadence plagale",
     "demi-cadence",
     "cadence parfaite"
    ],
    "why": "On attendait I : la surprise relance la phrase."
   },
   {
    "id": "fact:n1-th-cadences:3",
    "lesson": "n1-th-cadences",
    "src": "Les quatre cadences",
    "type": "fact",
    "q": "IV – I :",
    "answer": "cadence plagale",
    "options": [
     "cadence plagale",
     "cadence parfaite",
     "demi-cadence",
     "cadence rompue"
    ],
    "why": "L’« amen »."
   }
  ]
 },
 {
  "id": "n1-th-etrangeres",
  "level": "n1",
  "title": "Les notes étrangères",
  "summary": "Une mélodie faite seulement des notes de l’accord serait un arpège. Ce qui la fait chanter, ce sont les notes étrangères : passages, broderies, appoggiatures, retards. Les reconnaître, c’est savoir lesquelles alléger et lesquelles appuyer.",
  "notions": [
   {
    "title": "Note de passage et broderie",
    "text": "<ul><li><b>Note de passage</b> : relie deux notes de l’accord par degrés (mi – fa – sol).</li><li><b>Broderie</b> : quitte une note de l’accord vers sa voisine et y revient (sol – la – sol).</li></ul><p>Toutes deux tombent en général entre les temps : <b>plus légères</b> que les notes qu’elles ornent.</p>"
   },
   {
    "title": "Appoggiature et retard",
    "text": "<ul><li><b>Appoggiature</b> : étrangère, attaquée sur le temps, résolue par degré. On l’appuie, la résolution se pose.</li><li><b>Retard</b> : note de l’accord précédent, tenue sur le nouvel accord, qui se résout en descendant.</li></ul>"
   },
   {
    "title": "La pédale",
    "text": "<p>Une note tenue ou répétée, souvent à la basse, pendant que les accords changent au-dessus. <b>Pédale de dominante</b> : l’attente (ta pièce, mesures 21 à 24). <b>Pédale de tonique</b> : le repos (mesures 85 à 96).</p>"
   }
  ],
  "core": [],
  "traps": [],
  "essentials": [],
  "items": [
   {
    "id": "fact:n1-th-etrangeres:1",
    "lesson": "n1-th-etrangeres",
    "src": "Note de passage et broderie",
    "type": "fact",
    "q": "Comment jouer une broderie ?",
    "answer": "plus légère que la note principale qu’elle orne",
    "options": [
     "plus légère que la note principale qu’elle orne",
     "plus fort, pour qu’on l’entende",
     "détachée",
     "en ralentissant"
    ],
    "why": "Seule la note principale compte ; la broderie l’habille."
   },
   {
    "id": "n:passage-broderie:1",
    "lesson": "n1-th-etrangeres",
    "src": "Note de passage et broderie",
    "type": "fact",
    "q": "Do – ré – mi sur l’accord de do (do – mi – sol) : ré est…",
    "answer": "une note de passage",
    "options": [
     "une note de passage",
     "une broderie",
     "une appoggiature",
     "un retard"
    ],
    "why": "Il relie deux notes de l’accord (do et mi) par degrés."
   },
   {
    "id": "n:passage-broderie:2",
    "lesson": "n1-th-etrangeres",
    "src": "Note de passage et broderie",
    "type": "fact",
    "q": "Sol – la – sol sur l’accord de do : la est…",
    "answer": "une broderie",
    "options": [
     "une broderie",
     "une note de passage",
     "un retard",
     "une pédale"
    ],
    "why": "Il quitte sol et y revient."
   },
   {
    "id": "fact:n1-th-etrangeres:0",
    "lesson": "n1-th-etrangeres",
    "src": "Appoggiature et retard",
    "type": "fact",
    "q": "Où se place une appoggiature ?",
    "answer": "sur le temps, puis elle se résout",
    "options": [
     "sur le temps, puis elle se résout",
     "entre les temps",
     "à la basse, tenue",
     "toujours à la fin d’une phrase"
    ],
    "why": "Elle s’appuie ; sa résolution se pose."
   },
   {
    "id": "fact:n1-th-etrangeres:2",
    "lesson": "n1-th-etrangeres",
    "src": "Appoggiature et retard",
    "type": "fact",
    "q": "Qu’est-ce qu’un retard ?",
    "answer": "une note de l’accord précédent, tenue, qui se résout ensuite",
    "options": [
     "une note de l’accord précédent, tenue, qui se résout ensuite",
     "une note jouée en retard",
     "un ralentissement",
     "une note répétée à la basse"
    ],
    "why": "La dissonance est préparée par l’accord précédent."
   },
   {
    "id": "n:appog-retard:2",
    "lesson": "n1-th-etrangeres",
    "src": "Appoggiature et retard",
    "type": "fact",
    "q": "Une note étrangère attaquée sur le temps et résolue par degré est…",
    "answer": "une appoggiature",
    "options": [
     "une appoggiature",
     "une note de passage",
     "une broderie",
     "une pédale"
    ],
    "why": "L’appoggiature est sur le temps ; passage et broderie sont entre les temps."
   },
   {
    "id": "fact:n1-th-etrangeres:3",
    "lesson": "n1-th-etrangeres",
    "src": "La pédale",
    "type": "fact",
    "q": "Qu’est-ce qu’une pédale (harmonique) ?",
    "answer": "une note tenue, souvent à la basse, sous des accords qui changent",
    "options": [
     "une note tenue, souvent à la basse, sous des accords qui changent",
     "la pédale de droite du piano",
     "une note répétée dans la mélodie",
     "un accord tenu très longtemps"
    ],
    "why": "Sur la dominante, elle crée l’attente ; sur la tonique, le repos."
   },
   {
    "id": "n:pedale:1",
    "lesson": "n1-th-etrangeres",
    "src": "La pédale",
    "type": "fact",
    "q": "Une pédale de dominante crée…",
    "answer": "une attente : on attend le retour de la tonique",
    "options": [
     "une attente : on attend le retour de la tonique",
     "un repos",
     "une modulation",
     "un ralentissement"
    ],
    "why": "Comme aux mesures 21 à 24 de ta pièce, avant le retour du thème."
   }
  ]
 },
 {
  "id": "n2-th1",
  "level": "n2",
  "title": "Les accords de septième",
  "summary": "Cinq accords de quatre sons : les construire, savoir où ils se trouvent dans une tonalité, les résoudre. L’Andante de l’op. 15 n° 1 en emploie presque à chaque temps.",
  "notions": [],
  "core": [
   "<ul><li>Septième = accord de trois sons + une tierce. Cinq types : de dominante, majeure, mineure, demi-diminuée, diminuée.</li><li>Une seule septième de dominante par tonalité : V7 (en mineur, avec la sensible).</li><li>La septième descend ; la sensible monte.</li><li>ii7 – V7 – I (en mineur iiø7 – V7 – i) : la cadence la plus courante.</li><li>La septième diminuée divise l’octave en tierces mineures : trois accords seulement.</li></ul>"
  ],
  "traps": [
   "<ul><li>Confondre 7e de dominante et 7e majeure : écoute l’écart entre la septième et l’octave, un ton (7e mineure) ou un demi-ton (7e majeure).</li><li>Appeler « diminué » un accord demi-diminué : regarde la septième, mineure (demi-diminué) ou diminuée (diminué).</li><li>Oublier l’armure : en fa majeur, sol – si – ré – fa s’écrit avec si♭ (sol m7, un ii7), pas si♮ (sol 7).</li></ul>"
  ],
  "essentials": [],
  "items": [
   {
    "id": "fact:n2-th1:0",
    "lesson": "n2-th1",
    "src": "Les accords de septième",
    "type": "fact",
    "q": "Comment est construit l’accord de septième de dominante ?",
    "answer": "accord majeur + septième mineure",
    "options": [
     "accord majeur + septième mineure",
     "accord majeur + septième majeure",
     "accord mineur + septième mineure",
     "accord diminué + septième diminuée"
    ],
    "why": "Une seule par tonalité : V7 (en mineur, avec la sensible)."
   },
   {
    "id": "fact:n2-th1:1",
    "lesson": "n2-th1",
    "src": "Les accords de septième",
    "type": "fact",
    "q": "Quelle est la cadence la plus courante en majeur ?",
    "answer": "ii7 – V7 – I",
    "options": [
     "ii7 – V7 – I",
     "IV – vi – I",
     "iii – vi – V",
     "I – vii – iii"
    ],
    "why": "En mineur : iiø7 – V7 – i."
   },
   {
    "id": "fact:n2-th1:2",
    "lesson": "n2-th1",
    "src": "Les accords de septième",
    "type": "fact",
    "q": "Comment est construit un accord demi-diminué (ø7) ?",
    "answer": "triade diminuée + septième mineure",
    "options": [
     "triade diminuée + septième mineure",
     "triade diminuée + septième diminuée",
     "triade mineure + septième majeure",
     "triade majeure + septième mineure"
    ],
    "why": "Regarde la septième : mineure (demi-diminué) ou diminuée (diminué)."
   },
   {
    "id": "fact:n2-th1:3",
    "lesson": "n2-th1",
    "src": "Les accords de septième",
    "type": "fact",
    "q": "La septième diminuée divise l’octave en…",
    "answer": "tierces mineures",
    "options": [
     "tierces mineures",
     "tierces majeures",
     "quartes",
     "tons entiers"
    ],
    "why": "D’où trois accords de septième diminuée seulement."
   },
   {
    "id": "fact:n2-th1:4",
    "lesson": "n2-th1",
    "src": "Les accords de septième",
    "type": "fact",
    "q": "En fa majeur, sol – si♭ – ré – fa est…",
    "answer": "sol m7 (ii7)",
    "options": [
     "sol m7 (ii7)",
     "sol 7 (V7/V)",
     "si♭ maj7",
     "ré m7"
    ],
    "why": "Avec l’armure, le si est bémol : un accord mineur avec septième mineure, sur le 2e degré."
   },
   {
    "id": "quiz:n2-th1:chs7",
    "lesson": "n2-th1",
    "src": "Les accords de septième",
    "type": "quiz",
    "cfg": {
     "kind": "chordsight",
     "set": [
      "7",
      "maj7",
      "m7",
      "hdim7",
      "dim7"
     ],
     "inversions": [
      0
     ],
     "title": "Sur la portée : quelle septième ?",
     "count": 10,
     "stat": "chs7"
    }
   },
   {
    "id": "x:n2-th1:0",
    "lesson": "n2-th1",
    "src": "Les accords de septième",
    "type": "quiz",
    "cfg": {
     "kind": "chordspell",
     "set": [
      "7",
      "maj7",
      "m7",
      "hdim7",
      "dim7"
     ],
     "title": "Les notes d’un accord de septième"
    }
   },
   {
    "id": "x:n2-th1:1",
    "lesson": "n2-th1",
    "src": "Les accords de septième",
    "type": "quiz",
    "cfg": {
     "kind": "triadkey",
     "seventh": true,
     "keys": [
      "C",
      "G",
      "F",
      "D",
      "Bb",
      "Am",
      "Fm"
     ],
     "title": "Les septièmes d’une tonalité"
    }
   }
  ]
 },
 {
  "id": "n2-th2",
  "level": "n2",
  "title": "Les dominantes secondaires",
  "summary": "Chaque accord majeur ou mineur peut avoir sa propre dominante : une tonicisation passagère, qui colore sans changer de tonalité. L’Andante de l’op. 15 en est rempli.",
  "notions": [],
  "core": [
   "<ul><li>V/x : l’accord majeur (ou V7) bâti une quinte au-dessus de x.</li><li>Son altération est la sensible de x.</li><li>Tonicisation : un instant ; la tonalité ne change pas.</li><li>Les dominantes s’enchaînent souvent en quintes descendantes.</li></ul>"
  ],
  "traps": [
   "<ul><li>Voir une modulation dans chaque altération : sans cadence dans la nouvelle tonalité, c’est une tonicisation.</li><li>Construire la dominante sous l’accord visé au lieu d’au-dessus : la dominante de ré est la, pas sol.</li><li>Croire que la dominante dépend du mode de l’accord visé : ré majeur et ré mineur ont la même dominante (la 7).</li></ul>"
  ],
  "essentials": [],
  "items": [
   {
    "id": "fact:n2-th2:0",
    "lesson": "n2-th2",
    "src": "Les dominantes secondaires",
    "type": "fact",
    "q": "Quelle est la dominante de ré (V/ré) ?",
    "answer": "la (ou la 7)",
    "options": [
     "la (ou la 7)",
     "sol",
     "ré 7",
     "mi"
    ],
    "why": "La dominante se bâtit une quinte au-dessus de l’accord visé, pas au-dessous."
   },
   {
    "id": "fact:n2-th2:1",
    "lesson": "n2-th2",
    "src": "Les dominantes secondaires",
    "type": "fact",
    "q": "L’altération d’une dominante secondaire est…",
    "answer": "la sensible de l’accord visé",
    "options": [
     "la sensible de l’accord visé",
     "sa fondamentale",
     "sa septième",
     "une note de passage"
    ],
    "why": "Ex. : do♯ dans la 7 → ré."
   },
   {
    "id": "fact:n2-th2:2",
    "lesson": "n2-th2",
    "src": "Les dominantes secondaires",
    "type": "fact",
    "q": "Une altération passagère, sans cadence dans le nouveau ton, c’est…",
    "answer": "une tonicisation",
    "options": [
     "une tonicisation",
     "une modulation",
     "un changement de mode",
     "une enharmonie"
    ],
    "why": "La tonalité ne change pas : l’accord visé est mis en valeur un instant."
   },
   {
    "id": "fact:n2-th2:3",
    "lesson": "n2-th2",
    "src": "Les dominantes secondaires",
    "type": "fact",
    "q": "Ré majeur et ré mineur ont…",
    "answer": "la même dominante (la 7)",
    "options": [
     "la même dominante (la 7)",
     "des dominantes différentes",
     "pas de dominante commune possible",
     "la même médiante"
    ],
    "why": "La dominante ne dépend pas du mode de l’accord visé."
   },
   {
    "id": "x:n2-th2:0",
    "lesson": "n2-th2",
    "src": "Les dominantes secondaires",
    "type": "quiz",
    "cfg": {
     "kind": "secdom",
     "title": "Dominantes secondaires"
    }
   }
  ]
 },
 {
  "id": "n2-th4",
  "level": "n2",
  "title": "Les marches harmoniques",
  "summary": "Un modèle répété à des hauteurs successives : le moteur de nombreux développements. Le Con fuoco en contient deux, l’une qui monte, l’autre qui descend.",
  "notions": [],
  "core": [
   "<ul><li>Marche = modèle + reprises à d’autres hauteurs.</li><li>Par quintes descendantes : chaque accord prépare le suivant.</li><li>Ascendante : la tension monte ; descendante : elle se détend ou ramène.</li><li>On en sort par une cadence.</li></ul>"
  ],
  "traps": [
   "<ul><li>Prendre une simple répétition (même hauteur) pour une marche.</li><li>Chercher une reproduction exacte : dans une marche tonale, les intervalles s’adaptent à la gamme (seconde majeure ici, mineure là).</li><li>Jouer chaque reprise de la même façon : une marche se dirige, en crescendo ou en diminuendo.</li></ul>"
  ],
  "essentials": [],
  "items": [
   {
    "id": "fact:n2-th4:0",
    "lesson": "n2-th4",
    "src": "Les marches harmoniques",
    "type": "fact",
    "q": "Qu’est-ce qu’une marche harmonique ?",
    "answer": "un modèle repris à d’autres hauteurs",
    "options": [
     "un modèle repris à d’autres hauteurs",
     "une simple répétition à la même hauteur",
     "une gamme à la basse",
     "une cadence répétée"
    ],
    "why": "Modèle + reprises, souvent par quintes descendantes."
   },
   {
    "id": "fact:n2-th4:1",
    "lesson": "n2-th4",
    "src": "Les marches harmoniques",
    "type": "fact",
    "q": "Dans une marche tonale, les intervalles…",
    "answer": "s’adaptent à la gamme (seconde majeure ici, mineure là)",
    "options": [
     "s’adaptent à la gamme (seconde majeure ici, mineure là)",
     "sont reproduits exactement",
     "sont toujours des quintes",
     "changent de sens à chaque reprise"
    ],
    "why": "Seule une marche modulante reproduit exactement les intervalles."
   },
   {
    "id": "fact:n2-th4:2",
    "lesson": "n2-th4",
    "src": "Les marches harmoniques",
    "type": "fact",
    "q": "Comment sort-on d’une marche ?",
    "answer": "par une cadence",
    "options": [
     "par une cadence",
     "par un silence",
     "en répétant le modèle",
     "par un changement de mesure"
    ],
    "why": "La cadence arrête le mouvement."
   },
   {
    "id": "fact:n2-th4:3",
    "lesson": "n2-th4",
    "src": "Les marches harmoniques",
    "type": "fact",
    "q": "Dans une marche par quintes descendantes…",
    "answer": "chaque accord prépare le suivant comme une dominante",
    "options": [
     "chaque accord prépare le suivant comme une dominante",
     "les accords montent par quintes",
     "la basse reste fixe",
     "il n’y a pas de dominante"
    ],
    "why": "C’est la marche la plus courante, et la plus naturelle à l’oreille."
   }
  ]
 },
 {
  "id": "n2-th3",
  "level": "n2",
  "title": "Moduler",
  "summary": "Changer de tonalité : par un accord pivot, par une altération, par un changement de mode. Le Con fuoco en offre trois exemples en huit mesures.",
  "notions": [],
  "core": [
   "<ul><li>Modulation = nouvelle tonique confirmée par une cadence.</li><li>Tons voisins : relatif, dominante, sous-dominante et leurs relatifs.</li><li>Moyens : accord pivot, altération, changement de mode, modulation directe, enharmonie.</li><li>Homonymes (fa majeur / fa mineur) : même tonique, même dominante.</li></ul>"
  ],
  "traps": [
   "<ul><li>Confondre relatif (même armure : fa majeur / ré mineur) et homonyme (même tonique : fa majeur / fa mineur).</li><li>Annoncer une modulation à la première altération : attends la cadence.</li><li>Chercher le pivot après le changement : il se trouve juste avant la première note étrangère à l’ancienne tonalité.</li></ul>"
  ],
  "essentials": [],
  "items": [
   {
    "id": "fact:n2-th3:0",
    "lesson": "n2-th3",
    "src": "Moduler",
    "type": "fact",
    "q": "Qu’est-ce qui confirme une modulation ?",
    "answer": "une cadence dans la nouvelle tonalité",
    "options": [
     "une cadence dans la nouvelle tonalité",
     "la première altération",
     "un changement de nuance",
     "un silence"
    ],
    "why": "Sans cadence, ce n’est qu’une tonicisation."
   },
   {
    "id": "fact:n2-th3:1",
    "lesson": "n2-th3",
    "src": "Moduler",
    "type": "fact",
    "q": "Fa majeur et ré mineur sont…",
    "answer": "relatifs (même armure)",
    "options": [
     "relatifs (même armure)",
     "homonymes (même tonique)",
     "voisins par la dominante",
     "sans lien"
    ],
    "why": "Relatifs : même armure. Homonymes : même tonique."
   },
   {
    "id": "fact:n2-th3:2",
    "lesson": "n2-th3",
    "src": "Moduler",
    "type": "fact",
    "q": "Fa majeur et fa mineur sont…",
    "answer": "homonymes (même tonique)",
    "options": [
     "homonymes (même tonique)",
     "relatifs",
     "enharmoniques",
     "voisins par la sous-dominante"
    ],
    "why": "Même tonique, même dominante, armures différentes."
   },
   {
    "id": "fact:n2-th3:3",
    "lesson": "n2-th3",
    "src": "Moduler",
    "type": "fact",
    "q": "Quels sont les tons voisins de do majeur ?",
    "answer": "la mineur, sol majeur, mi mineur, fa majeur, ré mineur",
    "options": [
     "la mineur, sol majeur, mi mineur, fa majeur, ré mineur",
     "do mineur, mi♭ majeur, la♭ majeur",
     "ré majeur et si mineur",
     "fa♯ majeur et ré♯ mineur"
    ],
    "why": "Le relatif, la dominante, la sous-dominante et leurs relatifs : une altération d’écart au plus."
   },
   {
    "id": "fact:n2-th3:4",
    "lesson": "n2-th3",
    "src": "Moduler",
    "type": "fact",
    "q": "Où se trouve l’accord pivot d’une modulation ?",
    "answer": "juste avant la première note étrangère à l’ancienne tonalité",
    "options": [
     "juste avant la première note étrangère à l’ancienne tonalité",
     "après la cadence",
     "à la fin de la pièce",
     "toujours sur un premier temps"
    ],
    "why": "C’est un accord commun aux deux tonalités."
   },
   {
    "id": "quiz:n2-th3:ks-min-only",
    "lesson": "n2-th3",
    "src": "Moduler",
    "type": "quiz",
    "cfg": {
     "kind": "keysig",
     "minor": "only",
     "keys": [
      "D",
      "A",
      "E",
      "F",
      "Bb",
      "Eb",
      "Ab"
     ],
     "title": "Révision : armures des tonalités mineures",
     "count": 10,
     "stat": "ks-min-only"
    }
   },
   {
    "id": "x:n2-th3:0",
    "lesson": "n2-th3",
    "src": "Moduler",
    "type": "quiz",
    "cfg": {
     "kind": "relative",
     "keys": [
      "C",
      "G",
      "D",
      "A",
      "E",
      "F",
      "Bb",
      "Eb",
      "Ab",
      "Am",
      "Em",
      "Dm",
      "Gm",
      "Cm",
      "Fm"
     ],
     "title": "Relatives : majeur et mineur"
    }
   }
  ]
 }
];
