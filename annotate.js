// V11.2 — Repères numérotés et doigtés insérés dans une partition ABC (extraits et partition complète des pièces).
// Une cible = (mesure, voix, rang de la note dans la mesure) ; un accord compte pour une note, les petites notes et les
// silences ne comptent pas. Le repère devient une annotation "^①" (au-dessus ; "_①" sous les voix de main gauche),
// le doigté une décoration !1! à !5!. Les deux s'insèrent après les petites notes et avant les décorations de la note,
// dans l'ordre de la norme ABC (petites notes, annotations, décorations, altération, note).

export const CIRCLED = '①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬⑭⑮⑯⑰⑱⑲⑳';
const DECO1 = '.~HLMOPSTuv';

/** Notes de chaque voix, mesure par mesure : { first, voices: { V: [{ bar, notes: [{ at, tok }] }] } }. */
export function scanAbc(abc) {
  const first = +((abc.match(/%%setbarnb\s+(\d+)/) || [0, 1])[1]);
  const state = {}; // voix -> { list: [{ notes, rest }], }
  let off = 0;
  for (const line of abc.split('\n')) {
    const lineStart = off;
    off += line.length + 1;
    const m = line.match(/^\[V:\s*([^\]\s]+)\]/);
    if (!m) continue;
    const voice = m[1];
    const S = state[voice] || (state[voice] = { list: [{ notes: [], rest: false }] });
    const cur = () => S.list[S.list.length - 1];
    const end = (() => { const k = line.indexOf('%', m[0].length); return k < 0 ? line.length : k; })();
    let i = m[0].length, pre = -1;
    while (i < end) {
      const c = line[i];
      if (c === '"') { if (pre < 0) pre = i; const j = line.indexOf('"', i + 1); i = j < 0 ? end : j + 1; continue; }
      if (c === '!' || c === '+') { if (pre < 0) pre = i; const j = line.indexOf(c, i + 1); i = j < 0 ? end : j + 1; continue; }
      if (DECO1.includes(c)) { if (pre < 0) pre = i; i++; continue; }
      if (c === '{') { const j = line.indexOf('}', i + 1); i = j < 0 ? end : j + 1; pre = -1; continue; }
      if (c === '[' && /^\[[A-Za-z]:/.test(line.slice(i, i + 3))) { const j = line.indexOf(']', i + 1); i = j < 0 ? end : j + 1; pre = -1; continue; }
      if (c === '[' && /\d/.test(line[i + 1] || '')) { i += 2; pre = -1; continue; } // fin alternative [1, [2
      if (c === '|' || (c === '[' && line[i + 1] === '|') || (c === ':' && /[|:]/.test(line[i + 1] || ''))) {
        let j = i + 1;
        while (j < end && /[|:\]]/.test(line[j])) j++;
        while (j < end && /\d/.test(line[j])) j++; // |1 :|2
        if (cur().notes.length || cur().rest) S.list.push({ notes: [], rest: false });
        i = j; pre = -1; continue;
      }
      if (c === '(') { // liaison, ou n-olet (3 (5:4:5
        let j = i + 1;
        if (/\d/.test(line[j] || '')) while (j < end && /[\d:]/.test(line[j])) j++;
        i = j; pre = -1; continue;
      }
      if (c === '[') { // accord
        const j = line.indexOf(']', i + 1);
        const at = lineStart + (pre >= 0 ? pre : i);
        cur().notes.push({ at, tok: line.slice(i, j + 1) });
        i = j + 1;
        while (i < end && /[\d\/]/.test(line[i])) i++;
        pre = -1; continue;
      }
      if (/[\^_=A-Ga-g]/.test(c)) {
        let j = i;
        while (/[\^_=]/.test(line[j])) j++;
        if (!/[A-Ga-g]/.test(line[j] || '')) { i = j; pre = -1; continue; }
        j++;
        while (j < end && /[,']/.test(line[j])) j++;
        const tok = line.slice(i, j);
        while (j < end && /[\d\/]/.test(line[j])) j++;
        cur().notes.push({ at: lineStart + (pre >= 0 ? pre : i), tok });
        i = j; pre = -1; continue;
      }
      if (/[zxZX]/.test(c)) { cur().rest = true; i++; while (i < end && /[\d\/]/.test(line[i])) i++; pre = -1; continue; }
      i++; pre = -1; // espace, ), -, >, <, `, y…
    }
  }
  const voices = {};
  for (const v of Object.keys(state)) {
    voices[v] = state[v].list.filter(b => b.notes.length || b.rest).map((b, k) => ({ bar: first + k, notes: b.notes }));
  }
  return { first, voices };
}

/** Hauteur d'une note ou d'un accord, sans altérations (pour vérifier qu'une cible tombe sur la même note ailleurs). */
export const pitchKey = tok => String(tok || '').replace(/[\^_=\[\]]/g, '');

/**
 * Insère repères et doigtés. marks : [{ bar, v, n, text }] ; fingers : [{ bar, v, n, f: [doigts des notes successives,
 * null pour une note sans doigté] }].
 * voiceMap : voix de l'extrait -> voix de la partition (partition complète). check : (repère ou doigté, note trouvée) ->
 * booléen (vérification de la note visée). Les repères sont numérotés dans l'ordre de la partition.
 * Retour : { abc, marks: [{ num, bar, text, ...m }], missed: [cibles introuvables] }.
 */
export function annotateAbc(abc, { marks = [], fingers = [], voiceMap = null, check = null } = {}) {
  const S = scanAbc(abc);
  const seqs = {};
  const seqOf = v => seqs[v] || (seqs[v] = (S.voices[v] || []).flatMap(b => b.notes.map((x, k) => ({ ...x, bar: b.bar, n: k + 1 }))));
  const voiceOf = v => (voiceMap && voiceMap[v]) || v;
  const locate = (bar, v, n, k = 0) => {
    const seq = seqOf(voiceOf(v));
    const i = seq.findIndex(x => x.bar === bar && x.n === n);
    return i < 0 ? null : seq[i + k] || null;
  };
  const missed = [];
  const ins = []; // [offset, texte, ordre]
  const order = Object.keys(S.voices);
  const found = [];
  for (const m of marks) {
    const t = locate(m.bar, m.v, m.n);
    if (!t || (check && !check(m, t))) { missed.push({ ...m, kind: 'mark' }); continue; }
    found.push({ m, t, vi: order.indexOf(voiceOf(m.v)) });
  }
  found.sort((a, b) => a.m.bar - b.m.bar || a.vi - b.vi || a.t.at - b.t.at);
  const out = found.map(({ m, t }, i) => {
    const below = /^(LH|MG)/i.test(voiceOf(m.v));
    ins.push([t.at, `"${below ? '_' : '^'}${CIRCLED[i] || i + 1}"`, 0]);
    return { ...m, num: i + 1 };
  });
  for (const f of fingers) {
    f.f.forEach((d, k) => {
      if (d == null) return; // note sans doigté (place libre pour un chiffre de n-olet, par exemple)
      const t = locate(f.bar, f.v, f.n, k);
      if (!t || (check && !check({ ...f, k }, t))) { missed.push({ ...f, k, kind: 'finger' }); return; }
      ins.push([t.at, `!${d}!`, 1]);
    });
  }
  // de la fin vers le début ; à la même place, le doigté d'abord, le repère ensuite (qui se retrouve devant)
  ins.sort((a, b) => b[0] - a[0] || b[2] - a[2]);
  let res = abc;
  for (const [at, text] of ins) res = res.slice(0, at) + text + res.slice(at);
  return { abc: res, marks: out, missed };
}

/**
 * Après le rendu : les repères (①…) deviennent des pastilles rondes et cliquables. onPick(num, pastille) au toucher.
 * Les numéros sont dessinés en chiffres simples dans un cercle (le glyphe ① manque à certaines polices).
 */
export function styleMarks(host, onPick) {
  const svgNS = 'http://www.w3.org/2000/svg';
  for (const t of host.querySelectorAll('svg text')) {
    const s = (t.textContent || '').trim();
    const k = CIRCLED.indexOf(s);
    if (s.length !== 1 || k < 0) continue;
    let bb;
    try { bb = t.getBBox(); } catch (e) { continue; }
    const cx = bb.x + bb.width / 2, cy = bb.y + bb.height / 2;
    const g = document.createElementNS(svgNS, 'g');
    g.setAttribute('class', 'rep-pin');
    g.setAttribute('role', 'button');
    g.setAttribute('tabindex', '0');
    g.setAttribute('aria-label', `Repère ${k + 1}`);
    g.dataset.num = String(k + 1);
    const c = document.createElementNS(svgNS, 'circle');
    c.setAttribute('cx', String(cx)); c.setAttribute('cy', String(cy)); c.setAttribute('r', '8.5');
    const n = document.createElementNS(svgNS, 'text');
    n.setAttribute('x', String(cx)); n.setAttribute('y', String(cy));
    n.setAttribute('text-anchor', 'middle'); n.setAttribute('dominant-baseline', 'central');
    n.textContent = String(k + 1);
    g.append(c, n);
    t.replaceWith(g);
    if (onPick) {
      g.addEventListener('click', e => { e.stopPropagation(); onPick(k + 1, g); });
      g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onPick(k + 1, g); } });
    }
  }
}
