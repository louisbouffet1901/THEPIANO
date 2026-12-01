// Les techniques du parcours « Lire par formes » (V10), au format des chapitres de théorie en étapes : l'idée en une
// phrase, un exemple, le piège, un exercice tout de suite (W.check). Rendu : renderSteps (steps.js), dans la page de
// l'étape et dans la séance (tool-readpath.js). Les exemples sont en ABC : C = do4 (do central, noté do3 en français),
// c = do5, C, = do3 ; clé de sol : lignes mi4 sol4 si4 ré5 fa5, interlignes fa4 la4 do5 mi5.

const st = (abc, clef = 'treble') => `X:1\nL:1/4\nK:C clef=${clef}\n${abc}`;

export const TECHNIQUES = {
  t1: {
    id: 'lf-t1', title: 'La forme des intervalles',
    summary: 'Lire un écart, pas deux notes : la nature des deux notes (ligne ou interligne) donne la famille, les lignes sautées donnent la taille.',
    body: W => `
<p>Un bon lecteur ne lit pas deux notes : il lit un <b>écart</b>, comme on lit un mot sans l’épeler. Une note d’appui, puis la forme. Chez des pianistes confirmés, l’octave se lit mieux qu’une note seule : elle est vue comme une forme, même quand sa hauteur est mal lue (Aiba et Sakaguchi, 2018).</p>

<h2>Même nature : tierce, quinte, septième</h2>
<p><b>Deux notes de même nature</b>, deux lignes ou deux interlignes, font un intervalle <b>impair</b>. Voisines : une tierce. Une ligne (ou un interligne) sautée : une quinte. Deux sautées : une septième.</p>
${W.staff({ abc: st('"^tierce"[EG]2 "^quinte"[EB]2 "^septième"[Ed]2 | "^tierce"[FA]2 "^quinte"[Fc]2 "^septième"[Fe]2 |]'), width: 460, caption: 'Sur des lignes (mesure 1), puis dans des interlignes (mesure 2) : la même famille, la même forme.' })}
${W.check({ title: 'À toi : la taille', questions: [
  { q: 'Quel intervalle ?', abc: st('[Gd]4 |]'), abcWidth: 240, options: ['tierce', 'quinte', 'septième'], answer: 1, keepOrder: true, why: 'Deux lignes, avec une ligne sautée entre elles : une quinte (sol – ré).' },
  { q: 'Quel intervalle ?', abc: st('[Ac]4 |]'), abcWidth: 240, options: ['tierce', 'quinte', 'septième'], answer: 0, keepOrder: true, why: 'Deux interlignes voisins : une tierce (la – do).' },
  { q: 'Quel intervalle ?', abc: st('[Gf]4 |]'), abcWidth: 240, options: ['tierce', 'quinte', 'septième'], answer: 2, keepOrder: true, why: 'Deux lignes, deux lignes sautées entre elles : une septième (sol – fa).' },
] })}

<h2>Nature différente : seconde, quarte, sixte, octave</h2>
<p><b>Une ligne et un interligne</b> : intervalle <b>pair</b>. Collées, c’est une seconde. Ensuite, prends l’impair d’en dessous et ajoute un cran : la quarte est une tierce plus un cran, la sixte une quinte plus un cran, l’octave une septième plus un cran.</p>
${W.staff({ abc: st('"^seconde"[EF]2 "^quarte"[EA]2 "^sixte"[Ec]2 "^octave"[Ee]2 |]'), width: 380, caption: 'Depuis mi : la quarte dépasse la tierce (mi – sol) d’un cran, la sixte dépasse la quinte (mi – si), l’octave dépasse la septième (mi – ré).' })}
${W.check({ title: 'À toi : pair ou impair, puis la taille', questions: [
  { q: 'Quel intervalle ?', abc: st('[GA]4 |]'), abcWidth: 240, options: ['seconde', 'quarte', 'sixte', 'octave'], answer: 0, keepOrder: true, why: 'Une ligne et l’interligne collé : une seconde.' },
  { q: 'Quel intervalle ?', abc: st('[Ge]4 |]'), abcWidth: 240, options: ['seconde', 'quarte', 'sixte', 'octave'], answer: 2, keepOrder: true, why: 'Ligne et interligne : pair. Sol – ré serait une quinte ; un cran de plus, sol – mi : une sixte.' },
  { q: 'Quel intervalle ?', abc: st('[Dd]4 |]'), abcWidth: 240, options: ['seconde', 'quarte', 'sixte', 'octave'], answer: 3, keepOrder: true, why: 'Un interligne (sous la portée) et une ligne : pair, et très large. Ré – ré : une octave.' },
] })}

<h2>Le piège : septième ou octave ?</h2>
<p>La main a l’habitude de l’octave : chez des pianistes confirmés, une septième vue en un éclair est souvent jouée comme une octave (Aiba et Sakaguchi, 2018). Contrôle la nature : <b>l’octave relie une ligne et un interligne ; la septième, deux lignes ou deux interlignes</b>.</p>
${W.staff({ abc: st('"^septième"[Ed]2 "^octave"[Ee]2 | "^septième"[Fe]2 "^octave"[Ff]2 |]'), width: 380 })}
${W.check({ title: 'À toi : septième ou octave ?', questions: [
  { q: 'Clé de sol :', abc: st('[Bb]4 |]'), abcWidth: 240, options: ['septième', 'octave'], answer: 1, keepOrder: true, why: 'Une ligne (si3) et un interligne (si4, au-dessus de la première ligne supplémentaire) : nature différente, une octave.' },
  { q: 'Clé de fa :', abc: st('[G,,F,]4 |]', 'bass'), abcWidth: 240, options: ['septième', 'octave'], answer: 0, keepOrder: true, why: 'Deux lignes (sol1 et fa2) : même nature, une septième.' },
  { q: 'Clé de fa :', abc: st('[A,,A,]4 |]', 'bass'), abcWidth: 240, options: ['septième', 'octave'], answer: 1, keepOrder: true, why: 'Un interligne (la1) et une ligne (la2) : nature différente, une octave.' },
  { q: 'Clé de sol :', abc: st('[cb]4 |]'), abcWidth: 240, options: ['septième', 'octave'], answer: 0, keepOrder: true, why: 'Deux interlignes (do4, et si4 au-dessus de la première ligne supplémentaire) : même nature, une septième.' },
] })}

<h2>Dans la main, d’un geste</h2>
<p>Dans une position de cinq doigts, la forme se joue sans chercher : <b>seconde</b>, deux doigts voisins ; <b>tierce</b>, un doigt sauté (1 – 3) ; <b>quarte</b>, 1 – 4 ; <b>quinte</b>, 1 – 5. Pour la <b>sixte</b> et l’<b>octave</b>, la main s’ouvre. Pour un intervalle joué ensemble, lis la note du bas (l’appui), puis pose la forme. Elle est la même dans toutes les tonalités : l’armure ne fait que choisir des touches noires.</p>
${W.kbd({ from: 60, to: 72, title: 'Tierce (1 – 3), quinte (1 – 5)', marks: [{ m: 60, finger: 1 }, { m: 64, finger: 3 }, { m: 67, finger: 5 }], names: 'marks', play: 'seq' })}
${W.tip('L’exercice : le coup d’œil', '<p>La forme s’affiche un instant, puis un cache la recouvre : tu la joues. Le temps d’affichage raccourcit quand tu réussis, s’allonge après une erreur, et se stabilise là où tu réussis environ 85 % des formes : c’est ton coup d’œil. Après une erreur, la forme revient avec le conseil qui correspond.</p>')}
`,
  },

  t5: {
    id: 'lf-t5', title: 'La forme des accords',
    summary: 'Lire une note, et la forme donne le reste : trois notes empilées, ou un trou dans la pile, la fondamentale juste au-dessus.',
    body: W => `
<p>Reconnaître un accord d’un coup d’œil est, chez les pianistes, ce qui est le plus lié à la lecture à vue (Waters, Townsend et Underwood, 1998). Un accord ne se lit pas note par note : on lit une note, et la forme donne le reste.</p>

<h2>État fondamental : trois notes empilées</h2>
<p><b>Trois notes de même nature et voisines</b>, trois lignes ou trois interlignes de suite, sont deux tierces empilées : l’état fondamental. La note du bas est la <b>fondamentale</b>.</p>
${W.staff({ abc: st('"^do"[CEG]2 "^fa"[FAc]2 "^sol"[GBd]2 |]'), width: 300, caption: 'Do majeur (trois lignes, depuis le do central), fa majeur (trois interlignes), sol majeur (trois lignes).' })}
${W.check({ title: 'À toi : la fondamentale', questions: [
  { q: 'Quelle fondamentale ?', abc: st('[DFA]4 |]'), abcWidth: 240, options: ['ré', 'fa', 'la'], answer: 0, keepOrder: true, why: 'Trois interlignes voisins : état fondamental, la note du bas est la fondamentale. Ré mineur.' },
  { q: 'Quelle fondamentale ?', abc: st('[ceg]4 |]'), abcWidth: 240, options: ['do', 'mi', 'sol'], answer: 0, keepOrder: true, why: 'Trois interlignes voisins (do4, mi4, sol4) : do majeur, état fondamental.' },
  { q: 'Clé de fa : quelle fondamentale ?', abc: st('[G,,B,,D,]4 |]', 'bass'), abcWidth: 240, options: ['sol', 'si', 'ré'], answer: 0, keepOrder: true, why: 'Les trois premières lignes de la clé de fa : sol majeur.' },
] })}

<h2>Un trou dans la pile : un renversement</h2>
<p>Si une note est déplacée d’une octave, un <b>trou</b> apparaît : une quarte entre deux notes voisines, une ligne et un interligne. C’est un renversement. <b>La fondamentale est la note juste au-dessus du trou.</b> Trou en haut : 1<sup>er</sup> renversement (la tierce à la basse). Trou en bas : 2<sup>e</sup> renversement (la quinte à la basse).</p>
${W.staff({ abc: st('"^fondamental"[CEG]2 "^1er renv."[EGc]2 "^2e renv."[Gce]2 |]'), width: 320, caption: 'Do majeur trois fois. Mi – sol – do : le trou est en haut (sol – do), do est juste au-dessus. Sol – do – mi : le trou est en bas, do est juste au-dessus.' })}
${W.check({ title: 'À toi : trouve le trou', questions: [
  { q: 'Quelle fondamentale ?', abc: st('[FAd]4 |]'), abcWidth: 240, options: ['fa', 'la', 'ré'], answer: 2, keepOrder: true, why: 'Le trou est en haut (la – ré) : 1er renversement ; la fondamentale, juste au-dessus du trou, est ré. Ré mineur.' },
  { q: 'Quelle fondamentale ?', abc: st('[Dgb]4 |]'), abcWidth: 240, options: ['ré', 'sol', 'si'], answer: 1, keepOrder: true, why: 'Le trou est en bas (ré – sol) : 2e renversement ; la fondamentale est sol. Sol majeur.' },
  { q: 'Quelle fondamentale ?', abc: st('[EAc]4 |]'), abcWidth: 240, options: ['mi', 'la', 'do'], answer: 1, keepOrder: true, why: 'Le trou est en bas (mi – la) : 2e renversement ; la fondamentale est la. La mineur.' },
] })}

<h2>Les septièmes : deux notes collées</h2>
<p>Un accord de septième a quatre notes. À l’état fondamental, quatre lignes (ou interlignes) de suite. Renversé, <b>deux notes se touchent</b> (une seconde) : la fondamentale est la <b>note du haut des deux</b>.</p>
${W.staff({ abc: st('"^fond."[GBdf]2 "^1er"[Bdfg]2 "^2e"[DFGB]2 "^3e"[FGBd]2 |]'), width: 400, caption: 'Sol7 quatre fois. Dans chaque renversement, fa et sol se touchent : sol, la note du haut, est la fondamentale.' })}
${W.check({ title: 'À toi : la note du haut des deux', questions: [
  { q: 'Quelle fondamentale ?', abc: st('[^FAcd]4 |]'), abcWidth: 240, options: ['fa♯', 'la', 'do', 'ré'], answer: 3, keepOrder: true, why: 'Do et ré se touchent : ré, la note du haut, est la fondamentale. Ré7, 1er renversement.' },
  { q: 'Quelle fondamentale ?', abc: st('[_Bceg]4 |]'), abcWidth: 240, options: ['si♭', 'do', 'mi', 'sol'], answer: 1, keepOrder: true, why: 'Si♭ et do se touchent : do est la fondamentale. Do7, 3e renversement (la septième à la basse).' },
] })}

<h2>Dans la main, d’un geste</h2>
<p>La forme passe dans la main d’un seul geste. Main droite : état fondamental 1 – 3 – 5 ; 1<sup>er</sup> renversement 1 – 2 – 5 ; 2<sup>e</sup> renversement 1 – 3 – 5. Main gauche : 5 – 3 – 1 ; 5 – 3 – 1 ; 5 – 2 – 1. <b>Le trou se place entre deux doigts écartés.</b> Pose les trois doigts ensemble, sans chercher les notes une à une.</p>
${W.kbd({ from: 64, to: 76, title: 'Mi – sol – do, main droite 1 – 2 – 5', marks: [{ m: 64, finger: 1 }, { m: 67, finger: 2 }, { m: 72, finger: 5 }], names: 'marks', play: 'chord' })}
${W.tip('L’exercice : le coup d’œil des accords', '<p>L’accord s’affiche un instant, puis se cache : pose-le d’un geste, toutes les notes à la bonne octave. Sans piano, tu donnes sa fondamentale. Après une erreur, l’accord revient avec le conseil qui correspond : renversement lu comme un état fondamental, septième renversée…</p>')}
`,
  },

  t9: {
    id: 'lf-t9', title: 'Le clavier sous les doigts',
    summary: 'Savoir où l’on est par le toucher : les groupes de touches noires, la main en position ; regarder moins, et au bon moment.',
    body: W => `
<p>Lire sans regarder ses mains, ce n’est pas jouer à l’aveugle : c’est savoir où l’on est par le toucher. Chez 22 pianistes, moins ils regardaient le clavier, meilleur était leur jeu (Cara, 2023) ; empêcher de voir ses mains gêne surtout les moins expérimentés (Banton, 1995). Le but : <b>regarder moins, et au bon moment</b>.</p>

<h2>Les repères tactiles</h2>
<p>Les touches noires sont des bosses que les doigts sentent. <b>Do</b> est juste à gauche du groupe de deux noires, <b>mi</b> juste à droite ; <b>fa</b> est juste à gauche du groupe de trois, <b>si</b> juste à droite. <b>Ré</b> est entre les deux noires du premier groupe ; <b>sol</b> et <b>la</b>, entre celles du second.</p>
${W.kbd({ from: 60, to: 71, title: 'Do et fa à gauche des groupes, mi et si à droite', marks: [{ m: 60 }, { m: 64 }, { m: 65 }, { m: 71 }], names: 'marks' })}
${W.check({ title: 'À toi : sans regarder', questions: [
  { q: 'Juste à gauche du groupe de <b>trois</b> noires ?', options: ['do', 'fa', 'si'], answer: 1, keepOrder: true, why: 'Fa est juste à gauche du groupe de trois ; si est juste à droite.' },
  { q: 'Entre les deux noires du groupe de <b>deux</b> ?', options: ['do', 'ré', 'mi'], answer: 1, keepOrder: true, why: 'Ré est pris entre do♯ et mi♭.' },
  { q: 'Juste à droite du groupe de trois ?', options: ['la', 'si', 'do'], answer: 1, keepOrder: true, why: 'Si, puis do juste après, à gauche du groupe de deux suivant.' },
] })}
${W.exo('Au piano, les yeux fermés', '<p>Pose le pouce de la main droite sur un do en sentant le groupe de deux noires ; puis sur un fa, puis sur un si. Ouvre les yeux pour vérifier. Même chose avec le cinquième doigt de la main gauche.</p>')}

<h2>La main en position</h2>
<p>Cinq doigts sur cinq notes voisines : c’est une <b>position</b>. Tant que la mélodie y reste, chaque note est déjà sous un doigt : une seconde, c’est le doigt voisin ; une tierce, on en saute un ; une quinte, du pouce au cinquième doigt. Avant de jouer, lis où se place la main (la première note, la plus haute, la plus basse) ; ensuite, ne relis plus les noms.</p>
${W.kbd({ from: 67, to: 74, title: 'Main droite en position de sol : 1 sur sol, 5 sur ré', marks: [67, 69, 71, 72, 74].map((m, i) => ({ m, finger: i + 1 })), names: 'marks', play: 'seq' })}
${W.check({ title: 'À toi : quel doigt ?', questions: [
  { q: 'Main droite en position de do, pouce sur do. Quel doigt joue sol ?', options: ['3', '4', '5'], answer: 2, keepOrder: true, why: 'Do 1, ré 2, mi 3, fa 4, sol 5.' },
  { q: 'Le doigt 2 joue ré ; la note suivante monte d’une tierce. Quel doigt ?', options: ['3', '4', '5'], answer: 1, keepOrder: true, why: 'Une tierce : on saute un doigt. De 2, on va à 4 (fa).' },
  { q: 'Main gauche en position de do : le cinquième doigt sur do. Le pouce est sur… ?', options: ['mi', 'fa', 'sol'], answer: 2, keepOrder: true, why: 'À la main gauche, 5 sur do, 4 ré, 3 mi, 2 fa, 1 sol.' },
] })}

<h2>Les yeux restent sur la partition</h2>
<p><b>Ne regarde pas pour vérifier</b> : tes oreilles entendent la fausse note, et un regard vers le clavier te fait perdre ta place sur la page. <b>Si la main doit changer de position</b>, lis-le d’avance ; et si tu dois regarder, un coup d’œil bref, avant, vers la note d’arrivée, puis retour à la partition.</p>
${W.tip('L’exercice : les chaînes', '<p>Une petite mélodie dans une position, au clic. La position est indiquée au-dessus, et seul le nom de la première note est écrit. Pendant le décompte, lis le dessin ; puis joue sans t’arrêter, les yeux sur la partition. À la fin, une question : combien de fois as-tu regardé le clavier ? C’est ce chiffre qui doit baisser.</p>')}
`,
  },

  t3: {
    id: 'lf-t3', title: 'Lire le mouvement',
    summary: 'Lire le chemin d’une mélodie (le sens, la taille de chaque pas) et vérifier le nom aux points d’ancrage seulement.',
    body: W => `
<p>Dans une mélodie, on ne lit pas chaque note : on lit le <b>chemin</b>. La première note donne le point de départ ; ensuite, chaque note est un pas ou un saut, vers le haut ou vers le bas.</p>

<h2>Le sens et la taille</h2>
<p>Pour chaque note, deux questions : <b>monte ou descend ?</b> et <b>de combien ?</b> (la forme de l’étape 1 : seconde, tierce…). Les noms ne servent qu’aux points d’ancrage.</p>
${W.staff({ abc: 'X:1\nM:4/4\nL:1/4\nK:C\n"^sol3"G "^↑2"A "^↑2"B "^↓3"G | "^↑4"c "^↓2"B "^↓2"A "^↓2"G |]', width: 420, caption: 'On lit le chemin : ↑2, une seconde en montant ; ↓3, une tierce en descendant. Seul « sol3 » est un nom.' })}
${W.check({ title: 'À toi : le chemin', questions: [
  { q: 'Quel est le chemin, depuis ré3 ?', abc: st('"^ré3"D F A G |]'), abcWidth: 300, options: ['↑3 ↑3 ↓2', '↑2 ↑3 ↓2', '↑3 ↑2 ↓3'], answer: 0, keepOrder: true, why: 'Ré – fa : tierce ; fa – la : tierce (interlignes voisins) ; la – sol : seconde en descendant.' },
  { q: 'Quelle est la dernière note ?', abc: st('"^la3"A c B e |]'), abcWidth: 300, options: ['ré4', 'mi4', 'fa4'], answer: 1, keepOrder: true, why: 'La3, ↑3 do4, ↓2 si3, ↑4 mi4.' },
] })}

<h2>Les points d’ancrage</h2>
<p>Vérifie le nom aux <b>points d’ancrage</b> : la première note, le début de chaque mesure, l’arrivée d’un saut. Entre deux ancrages, tu suis le chemin. Si tu te perds, raccroche-toi au prochain ancrage, sans t’arrêter.</p>

<h2>Changer de position</h2>
<p>Quand le chemin sort des cinq doigts, la main se déplace. Repère-le avant de jouer : la note la plus haute et la plus basse disent quelle position prendre et où la changer. Le changement se fait sur un pas (le pouce passe, ou la main glisse) ou pendant une note longue ; un saut se prépare (étape 5).</p>

<h2>Avec une armure</h2>
<p>La forme ne change pas avec l’armure : un pas reste un pas. Lis d’abord la tonalité ; en sol majeur, chaque fa est un fa♯, et la main le sait d’avance (voir la leçon « Tonalités à trois et quatre altérations »).</p>
${W.check({ title: 'À toi : la touche', questions: [
  { q: 'Ré majeur : la mélodie monte par degrés depuis ré3. Quelle est la troisième note ?', abc: 'X:1\nL:1/4\nK:D\n"^ré3"D E F G |]', abcWidth: 300, options: ['fa3', 'fa♯3', 'sol3'], answer: 1, keepOrder: true, why: 'Ré, mi, fa : en ré majeur, le fa est dièse (armure). La forme est la même ; la touche est noire.' },
] })}
${W.tip('L’exercice : lire le mouvement', '<p>Huit mélodies jusqu’à l’octave, dans les deux clés, avec une armure jusqu’à deux altérations, au clic (♩ = 66). Seul le premier nom est écrit : pendant le décompte, lis le chemin et repère les changements de position.</p>')}
`,
  },

  t4: {
    id: 'lf-t4', title: 'Les sauts : mesurer, préparer, viser',
    summary: 'Un saut ne se rattrape pas : il se mesure, il se lit d’avance, la main part tôt et vise au toucher.',
    body: W => `
<p>Un saut ne se rattrape pas : il se prépare. Les bons lecteurs regardent plus tôt les notes qui suivent un saut (Huovinen et al., 2018). Et sauter sans regarder dépend surtout de l’habitude des sauts eux-mêmes (Lehmann et Ericsson, 1996) : ça s’entraîne.</p>

<h2>Mesurer</h2>
<p>L’<b>octave</b>, c’est la main ouverte, du pouce au cinquième doigt ; la <b>dixième</b>, une octave et une tierce. À la main gauche, dans « basse et accord » ou dans une valse, la basse est souvent une dixième ou plus sous l’accord : lis l’écart (la forme), pas deux notes.</p>
${W.staff({ abc: 'X:1\nM:3/4\nL:1/4\nK:C clef=bass\n"^do1"C,, [E,G,C] [E,G,C] | G,, [F,G,B,] [F,G,B,] |]', width: 380, caption: 'Une valse en do : de do1 à l’accord mi2 – sol2 – do3, une dixième ; de sol1 à fa2 – sol2 – si2, une septième.' })}

<h2>Préparer</h2>
<p>Lis le saut d’avance : pendant le décompte, et pendant que tu joues ce qui précède. <b>Pars tôt</b> : la main se déplace pendant la note d’avant, ou sur le silence, et arrive au-dessus de la touche avant de la jouer. Le geste vise la note d’arrivée, pas le trajet.</p>

<h2>Viser au toucher</h2>
<p>Les groupes de noires situent la main sans les yeux : le cinquième doigt de la main gauche trouve do juste à gauche du groupe de deux, fa juste à gauche du groupe de trois. La main tombe déjà en forme d’accord.</p>
${W.check({ title: 'À toi', questions: [
  { q: 'De do1 à l’accord mi2 – sol2 – do3 : quel écart entre la basse et la note du bas de l’accord ?', options: ['octave', 'dixième', 'douzième'], answer: 1, keepOrder: true, why: 'Do – mi, une octave plus haut : une octave et une tierce, soit une dixième.' },
  { q: 'Avant un saut, si tu dois regarder, où regardes-tu ?', options: ['la note de départ', 'la note d’arrivée', 'tes doigts pendant le saut'], answer: 1, keepOrder: true, why: 'Un seul coup d’œil, avant, sur la note d’arrivée ; puis retour à la partition.' },
] })}

<h2>Ne pas vérifier</h2>
<p>Après le saut, ne regarde pas pour vérifier : l’oreille sait. Si c’est faux, la note suivante compte davantage que la correction.</p>
${W.tip('L’exercice : les sauts', '<p>Quatre séries pour la main gauche (basse et accord, valse), puis deux pour la main droite (sixte, octave, dixième), au clic (♩ = 66). Ce qui compte, ce sont les arrivées : la note ou l’accord qui suit un saut, juste et à l’heure.</p>')}
`,
  },

  t6: {
    id: 'lf-t6', title: 'L’accord dans la tonalité',
    summary: 'La tonalité annonce les accords probables ; la basse et la forme donnent le degré ; d’un accord au suivant, on ne relit que ce qui bouge.',
    body: W => `
<p>Dans une vraie partition, les accords ne tombent pas du ciel : ils appartiennent à une tonalité, et ils s’enchaînent. Lire la tonalité d’abord, c’est savoir quels accords attendre ; lire ce qui bouge, c’est ne pas tout relire.</p>

<h2>La tonalité d’abord</h2>
<p>L’armure donne la tonalité (le majeur, ou son relatif mineur) et annonce les accords probables : <b>I, IV, V</b> (souvent V7), <b>vi</b> et <b>ii</b>. Dans une tonalité mineure, une altération accidentelle qui monte d’un demi-ton (la sensible : sol♯ en la mineur) signale presque toujours le V.</p>
${W.staff({ abc: 'X:1\nL:1/4\nK:C\n"^I"[CEG] "^ii"[DFA] "^IV"[FAc] "^V7"[GBdf] "^vi"[Ace] |]', width: 420, caption: 'En do majeur : I do – mi – sol, ii ré – fa – la, IV fa – la – do, V7 sol – si – ré – fa, vi la – do – mi.' })}

<h2>La basse, puis la forme</h2>
<p>Lis la note du bas de l’accord, puis sa forme : empilé, la note du bas est la fondamentale ; un trou, la fondamentale est juste au-dessus (étape 2). <b>La fondamentale et la tonalité donnent le degré.</b></p>
${W.check({ title: 'À toi : quel degré ?', questions: [
  { q: 'Sol majeur. Quel degré ?', abc: 'X:1\nL:1/4\nK:G\n[Bdg]4 |]', abcWidth: 240, options: ['I', 'IV', 'V'], answer: 0, keepOrder: true, why: 'Si – ré – sol : le trou est en haut (ré – sol), la fondamentale est sol. En sol majeur, sol est le I.' },
  { q: 'Fa majeur. Quel degré ?', abc: 'X:1\nL:1/4\nK:F\n[FBd]4 |]', abcWidth: 240, options: ['I', 'IV', 'V7'], answer: 1, keepOrder: true, why: 'Fa – si♭ – ré : le trou est en bas (fa – si♭), la fondamentale est si♭. En fa majeur, si♭ est le IV.' },
  { q: 'Ré majeur. Quel degré ?', abc: 'X:1\nL:1/4\nK:D\n[Ace]4 |]', abcWidth: 240, options: ['I', 'IV', 'V'], answer: 2, keepOrder: true, why: 'La – do♯ – mi, empilé : la est la fondamentale. En ré majeur, la est le V.' },
] })}

<h2>Ce qui reste, ce qui bouge</h2>
<p>D’un accord au suivant, en position serrée, <b>les notes communes restent sous les doigts</b> ; une ou deux notes bougent, d’un ton ou d’un demi-ton. Ne relis que ce qui bouge.</p>
${W.staff({ abc: 'X:1\nL:1/4\nK:C\n"^I"[CEG] "^IV"[CFA] "^V7"[B,FG] "^I"[CEG] |]', width: 340, caption: 'I → IV : do reste, mi monte à fa, sol monte à la. IV → V7 : fa reste ; do descend à si, la descend à sol. V7 → I : sol reste ; si monte à do, fa descend à mi.' })}
${W.check({ title: 'À toi : ce qui bouge', questions: [
  { q: 'De do – mi – sol à do – fa – la : combien de notes bougent ?', options: ['1', '2', '3'], answer: 1, keepOrder: true, why: 'Do reste ; mi monte à fa et sol monte à la : deux notes bougent, d’un degré chacune.' },
  { q: 'V7 → I (si – fa – sol, puis do – mi – sol) : où va le si ?', options: ['il monte à do', 'il descend à la', 'il reste'], answer: 0, keepOrder: true, why: 'La sensible monte à la tonique ; la septième (fa) descend à mi ; sol reste.' },
] })}
${W.tip('L’exercice : les enchaînements', '<p>Quatre accords d’une tonalité (jusqu’à trois altérations), un par temps, au clic (♩ = 60). Pendant le décompte, lis l’armure et le premier accord en entier ; ensuite, ne lis que ce qui bouge. Après chaque enchaînement, ses degrés et ce qui a bougé s’affichent.</p>')}
`,
  },

  t8: {
    id: 'lf-t8', title: 'À deux mains, les formules',
    summary: 'Lire de bas en haut (la basse, puis la forme de la main droite) ; lire une formule de main gauche comme un accord étalé.',
    body: W => `
<p>À deux mains, l’accord se répartit : la basse à gauche, le reste à droite. Et la main gauche étale souvent l’accord dans le temps : c’est une <b>formule</b>. Dans les deux cas, on lit un accord, pas des notes.</p>

<h2>De bas en haut</h2>
<p>Lis d’abord <b>la basse</b> (portée du bas), puis <b>la forme de la main droite</b>. Si la basse est la fondamentale, le cas le plus fréquent, l’accord est trouvé ; sinon, la forme de la main droite donne la fondamentale, et la basse est un renversement.</p>
${W.staff({ abc: 'X:1\nL:1/4\nK:C\n%%score {RH | LH}\nV:RH clef=treble\nV:LH clef=bass\n[V:RH] "^do, basse do"[EGc]2 "^do, basse mi"[EGc]2 |]\n[V:LH] C,2 E,2 |]', width: 300, caption: 'Le même accord de do : à gauche, la basse est la fondamentale ; à droite, la basse est la tierce (mi).' })}
${W.check({ title: 'À toi : quel accord ?', questions: [
  { q: 'Quelle fondamentale ?', abc: 'X:1\nL:1/4\nK:C\n%%score {RH | LH}\nV:RH clef=treble\nV:LH clef=bass\n[V:RH] [Bdg]4 |]\n[V:LH] G,,4 |]', abcWidth: 240, options: ['sol', 'si', 'ré'], answer: 0, keepOrder: true, why: 'La basse, sol, est aussi la fondamentale de la main droite (si – ré – sol, trou en haut) : sol majeur.' },
  { q: 'Quelle fondamentale ?', abc: 'X:1\nL:1/4\nK:C\n%%score {RH | LH}\nV:RH clef=treble\nV:LH clef=bass\n[V:RH] [FAc]4 |]\n[V:LH] A,,4 |]', abcWidth: 240, options: ['fa', 'la', 'do'], answer: 0, keepOrder: true, why: 'La basse (la) n’est pas la fondamentale : la main droite empile fa – la – do. Fa majeur, la tierce à la basse.' },
] })}

<h2>Une formule est un accord étalé</h2>
<p>Basse d’Alberti, valse, arpège : la main gauche joue les notes d’un accord l’une après l’autre. <b>Regroupe-les</b> : empilées en tierces, elles donnent l’accord, et la note du bas de la pile est la fondamentale. La main prend la position de l’accord ; les doigts déroulent la formule.</p>
${W.staff({ abc: 'X:1\nM:4/4\nL:1/8\nK:C clef=bass\n"^Alberti : do"C,G, E,G, C,G, E,G, | "^arpège : fa"F,,C, F,A, CA, F,C, |]', width: 460, caption: 'Huit notes par mesure, mais un seul accord : do – mi – sol, puis fa – la – do.' })}
${W.check({ title: 'À toi : l’accord de la formule', questions: [
  { q: 'Quel accord ?', abc: 'X:1\nM:4/4\nL:1/8\nK:C clef=bass\nB,,G, D,G, B,,G, D,G, |]', abcWidth: 300, options: ['sol', 'si', 'ré'], answer: 0, keepOrder: true, why: 'Si, sol, ré : empilées en tierces, sol – si – ré. Sol majeur (la tierce à la basse).' },
  { q: 'Quel accord ?', abc: 'X:1\nM:3/4\nL:1/4\nK:C clef=bass\nD, [F,A,] [F,A,] |]', abcWidth: 300, options: ['ré', 'fa', 'la'], answer: 0, keepOrder: true, why: 'La basse ré, puis fa et la : ré – fa – la, ré mineur.' },
] })}

<h2>La formule reste, l’harmonie change</h2>
<p>D’une mesure à l’autre, la formule est la même ; seule l’harmonie change. Lis donc le changement d’accord, pas chaque note : souvent, une ou deux notes seulement bougent, comme dans les enchaînements de l’étape 6.</p>
${W.tip('L’exercice : le coup d’œil à deux mains', '<p>Un accord à deux portées, ou une mesure de main gauche, s’affiche un instant puis se cache. Joue l’accord : tel qu’il est écrit pour les deux portées ; plaqué, dans la position que tu veux, pour une formule. Sans piano, donne sa fondamentale.</p>')}
`,
  },

  t10: {
    id: 'lf-t10', title: 'Lire en avance',
    summary: 'Tes yeux ont déjà une seconde d’avance : il s’agit d’y loger plus de musique, en formes, et de regarder devant aux bons moments.',
    body: W => `
<p>Chez tous les pianistes, les yeux ont environ <b>une seconde</b> d’avance sur les mains. Ce qui distingue les bons lecteurs, c’est ce qu’ils logent dans cette seconde : environ <b>quatre notes</b> chez les professionnels, <b>deux</b> chez les amateurs (Furneaux et Land, 1999).</p>

<h2>Lire par formes, c’est lire en avance</h2>
<p>Si tu lis note à note, une seconde d’avance, ce sont deux notes. Si tu lis une gamme, un arpège ou un accord d’un coup, c’est une mesure. Les étapes « intervalles » et « accords » agrandissent donc aussi ton avance.</p>
${W.staff({ abc: 'X:1\nM:4/4\nL:1/8\nK:C\n"^gamme"cdef "^arpège"gece | "^marche"defd efge |]', width: 460, caption: 'Huit notes, mais deux formes : une gamme, puis un arpège. Mesure 2 : un dessin, répété un cran plus haut (une marche).' })}
${W.check({ title: 'À toi : en formes', questions: [
  { q: 'Combien de formes dans cette mesure ?', abc: 'X:1\nM:4/4\nL:1/8\nK:C\ngfed cegc\' |]', abcWidth: 300, options: ['2', '4', '8'], answer: 0, keepOrder: true, why: 'Une gamme descendante (sol – ré), puis un arpège montant (do – mi – sol – do) : deux formes à lire, pas huit notes.' },
] })}

<h2>Photographier une mesure</h2>
<p>Regarde une mesure deux secondes, en formes, puis joue-la sans la voir. C’est l’exercice « Photo » de l’étape : la mesure s’allonge d’une note après chaque réussite et raccourcit d’une note après un échec. La longueur où tu réussis une fois sur deux est <b>ton empan</b>.</p>
${W.tip('Nomme les formes dans ta tête', '<p>« Gamme jusqu’à sol, arpège de do. » Deux mots retiennent huit notes. Après un échec, l’appli te dit en quelles formes se lisait la mesure.</p>')}

<h2>Regarde devant, aux bons moments</h2>
<ul>
<li><b>Les notes longues, les silences, les répétitions</b> : ce sont les moments pour lire la suite.</li>
<li><b>En fin de ligne</b>, les yeux partent au début de la suivante avant les mains.</li>
<li><b>Le regard ne revient pas en arrière</b> : une fausse note est passée, la suivante compte.</li>
<li><b>Les yeux restent sur la partition</b> : on regarde le clavier le moins possible, brièvement, avant un déplacement, jamais pour vérifier. L’oreille vérifie. Chez 22 pianistes, moins ils regardaient le clavier, meilleur était leur jeu (Cara, 2023).</li>
</ul>
${W.tip('Regard en avant', '<p>Dans l’outil d’extraits, coche « Regard en avant » : la mesure que tu joues s’efface, ce qui t’oblige à lire la suivante pendant que tu joues celle-ci. Déroutant au début : commence lentement. Dans cette étape, la case est cochée d’office.</p>')}
`,
  },
};
