// V12 : vérifie le parcours d'improvisation sans navigateur (node outils/tests/verif_parcours.mjs) : mesures des mélodies,
// harmonie des temps forts, l'ABC des modèles, prises idéales (réussies) et prises fautives (main gauche entraînée,
// décalée, refusées).
// Les modules de l'appli attendent un navigateur : quelques remplaçants suffisent pour les charger.
globalThis.window = globalThis;
globalThis.addEventListener = () => {}; globalThis.removeEventListener = () => {};
globalThis.localStorage = { getItem: () => null, setItem: () => {}, removeItem: () => {} };
globalThis.document = { addEventListener(){}, removeEventListener(){}, createElement: () => ({ style: {}, setAttribute(){}, append(){}, appendChild(){}, addEventListener(){} }), querySelector: () => null, documentElement: { style: {} }, visibilityState: 'visible' };
const ROOT = new URL('../../', import.meta.url).href;
const T = await import(ROOT + 'tool-improv.js');
const C = await import(ROOT + 'impro-check.js');
const Pc = await import(ROOT + 'parcours.js');
const { CHORDS, pc } = await import(ROOT + 'util.js');
let bad = 0;
const fail = (...a) => { bad++; console.log('✗', ...a); };
const chordPcs = ch => CHORDS[ch.q].iv.map(x => (ch.root + x) % 12);
const NAMES = ['do','do♯','ré','ré♯','mi','fa','fa♯','sol','sol♯','la','la♯','si'];

for (const st of Pc.STAGES) {
  const P = T.IMPROV_PRESETS[st.preset];
  if (!P) { fail(st.id, 'grille inconnue', st.preset); continue; }
  const tl = T.buildTimeline(P);
  const plan = T.lhPlan(tl);
  // 1. mélodies : mesures pleines ; temps forts sur l'accord (sauf appoggiatures voulues)
  const checkMel = (label, str, nBars, appogOk) => {
    const bars = Pc.parseBars(str);
    if (bars.length !== nBars) fail(st.id, label, `${bars.length} mesures au lieu de ${nBars}`);
    bars.forEach((b, i) => {
      const sum = b.reduce((a, n) => a + n.d, 0);
      if (Math.abs(sum - P.meter) > 1e-6) fail(st.id, label, `mesure ${i + 1} : ${sum} temps`);
      const ch = tl[i]; const pcs = chordPcs(ch);
      let t = 0;
      b.forEach((n, k) => {
        const strong = Math.abs(t) < 1e-6 || (P.meter === 4 && Math.abs(t - 2) < 1e-6);
        if (strong && !pcs.includes(pc(n.m))) {
          const nx = b[k + 1] || (bars[i + 1] || [])[0];
          const resolves = nx && n.m - nx.m >= 1 && n.m - nx.m <= 2;
          if (!(appogOk && resolves)) fail(st.id, label, `mesure ${i + 1}, temps ${t + 1} : ${NAMES[pc(n.m)]} hors de ${ch.label}`);
        }
        if (n.m < 60) fail(st.id, label, `mesure ${i + 1} : ${n.m} sous le do central (comptée main gauche)`);
        t += n.d;
      });
    });
  };
  const appog = /soupir|appoggiature/.test(st.idea);
  checkMel('modèle', st.model.rh, tl.length, appog);
  if (P.melody) { const s = P.melody.map(n => n.m); if (P.melody.reduce((a, n) => a + n.d, 0) !== tl.totalBeats) fail(st.id, 'mélodie de la grille : durée'); }
  for (const s of st.steps) if (s.ex) checkMel(`exemple ${s.id}`, s.ex, 4, false);
  // 2. l'ABC du modèle
  const abc = Pc.stageAbc(st, { IMPROV_PRESETS: T.IMPROV_PRESETS, buildTimeline: T.buildTimeline, lhPlan: T.lhPlan, basseHalf: T.basseHalf });
  if (!/\[V:LH\]/.test(abc)) fail(st.id, 'ABC sans main gauche');
  // 3. prises idéales
  const lhNotes = [];
  tl.forEach((ch, i) => {
    const pat = T.PATTERNS['mg-' + st.formula];
    const v = { lh: plan[i] };
    pat({ v, t: ch.at, beats: ch.beats, spb: 1, dur: ch.beats, meter: P.meter, part: null, note: (m, at, d, vel = 50) => lhNotes.push({ m, b: at, d, v: vel }) });
  });
  const melNotes = str => { const out = []; let t = 0; for (const b of Pc.parseBars(str)) for (const n of b) { out.push({ m: n.m, b: t, d: n.d * 0.95, v: 70 }); t += n.d; } return out; };
  const gen = kind => {
    // une main droite d'école : des notes de l'accord dans le rythme demandé
    const out = []; let prev = 72;
    tl.forEach(ch => {
      const pcs = chordPcs(ch);
      const near = () => { let best = null; for (let m = 62; m <= 79; m++) if (pcs.includes(pc(m)) && m !== prev && (best == null || Math.abs(m - prev) < Math.abs(best - prev))) best = m; prev = best; return best; };
      const pos = { ronde: [[0, ch.beats]], blanches: [[0, 2], [2, 2]], noires: Array.from({ length: ch.beats }, (_, b) => [b, 1]), croches: Array.from({ length: ch.beats * 2 }, (_, k) => [k / 2, 0.5]) }[kind];
      for (const [p, d] of pos) out.push({ m: near(), b: ch.at + p, d: d * 0.95, v: 70 });
    });
    return out;
  };
  const steps = Pc.stageSteps(st);
  for (const s of steps) {
    const kind = s.guide ? 'mg' : s.id;
    const rhKind = { noires: 'noires', croches: 'croches', ronde: 'ronde', blanches: 'blanches' }[s.id];
    const rh = kind === 'mg' ? [] : rhKind ? gen(rhKind) : melNotes(st.model.rh);
    const take = { meter: P.meter, timeline: tl, scale: P.scale, split: 60, notes: [...lhNotes, ...rh].sort((a, b) => a.b - b.b), end: tl.totalBeats };
    const A = C.analyzeTake(take);
    const res = C.evaluate(A, s.checks, { melody: P.melody });
    if (!res.ok) fail(st.id, s.id, 'prise idéale refusée :', res.lines.filter(l => !l.ok).map(l => l.text).join(' / '));
    // prise fautive : la main gauche suit la droite (une attaque de plus à chaque attaque de la droite hors de sa formule)
    if (kind !== 'mg' && rh.length) {
      const lhAt = new Set(lhNotes.map(n => Math.round(n.b * 4)));
      const extra = rh.filter(n => !lhAt.has(Math.round(n.b * 4))).map(n => ({ m: plan[0].chord[0], b: n.b + 0.02, d: 0.4, v: 50 }));
      if (extra.length >= 4) {
        const A2 = C.analyzeTake({ ...take, notes: [...lhNotes, ...extra, ...rh].sort((a, b) => a.b - b.b) });
        const r2 = C.evaluate(A2, s.checks, { melody: P.melody });
        if (r2.ok) fail(st.id, s.id, 'main gauche entraînée non détectée');
      }
    }
  }
  console.log(`${st.id} ${st.title} : ${steps.length} exercices, grille ${st.preset}, ${st.formula}`);
}
// la main gauche seule, décalée d'un demi-temps : refusée
{
  const st = Pc.STAGES[3]; const P = T.IMPROV_PRESETS[st.preset]; const tl = T.buildTimeline(P); const plan = T.lhPlan(tl);
  const lh = []; tl.forEach((ch, i) => T.PATTERNS['mg-' + st.formula]({ v: { lh: plan[i] }, t: ch.at + 0.5, beats: ch.beats, spb: 1, dur: ch.beats, meter: P.meter, note: (m, at, d) => lh.push({ m, b: at, d, v: 50 }) }));
  const A = C.analyzeTake({ meter: 4, timeline: tl, split: 60, notes: lh, end: tl.totalBeats });
  const r = C.evaluate(A, Pc.stageSteps(st)[0].checks, {});
  if (r.ok) fail('main gauche décalée acceptée'); else console.log('décalée refusée :', r.lines.find(l => !l.ok).text);
}
console.log(bad ? `${bad} problème(s)` : 'Tout est bon.');
