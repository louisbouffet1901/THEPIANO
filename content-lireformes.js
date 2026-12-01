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
