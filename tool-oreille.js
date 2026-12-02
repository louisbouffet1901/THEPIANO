// V11.5 — L'oreille musicale, « d'une autre manière » : non plus trouver des notes, mais entendre ce qui rend un passage
// musical. Le même passage joué de deux façons (versions A et B, dans un ordre tiré au sort) : laquelle chante, respire,
// garde le temps ? Puis l'imiter au piano : l'appli mesure ce qui compte pour cette comparaison (équilibre des mains,
// écart de nuance, sommet, main gauche régulière, décalage de la main droite, pédale après la basse, pianissimo), et
// on se réécoute juste après le modèle. Comparaisons : content-oreille.js. Résultats : store « oreille.res ».
import { h, esc, mean, stdev, noteNameFr } from './util.js';
import { store } from './store.js';
import { midi } from './midi.js';
import { ensureAbcjs } from './lazy.js';
import { frenchSpacing } from './steps.js';
import { QUESTIONS } from './content-oreille.js';

export { QUESTIONS };
const results = () => store.get('oreille.res') || {};

/** Une ligne d'état (page des pièces). */
export function oreilleLine() {
  const r = results();
  const ok = QUESTIONS.filter(q => r[q.id] && r[q.id].ok).length;
  return ok ? `${ok} comparaison${ok > 1 ? 's' : ''} réussie${ok > 1 ? 's' : ''} sur ${QUESTIONS.length}` : `${QUESTIONS.length} comparaisons, tirées de tes pièces`;
}

/** Les deux versions d'une comparaison, prises dans l'écoute comparée de sa fiche. */
export async function resolveQuestion(q) {
  const mod = q.src[0] === 'tech' ? await import('./content-technique.js') : await import('./content-interpretation.js');
  const f = mod.default.find(x => x.id === q.src[1]);
  const cfg = q.src[2] === 'demo' ? f && f.demo && f.demo.cfg : f && f.ex[q.src[3]] && f.ex[q.src[3]].score;
  if (!cfg) throw new Error(`comparaison ${q.id} : écoute introuvable`);
  const vs = [...(cfg.variants || []), ...(q.extra ? [q.extra] : [])];
  const good = vs.find(v => v.label === q.good), bad = vs.find(v => v.label === q.bad);
  if (!good || !bad) throw new Error(`comparaison ${q.id} : versions introuvables`);
  return { cfg, good, bad };
}

/* ------------------------------------------------------------------ */
/* Mesures sur la prise                                                */
/* ------------------------------------------------------------------ */
/** Attaques regroupées (accords) : { t, low, notes }. */
function onsetGroups(notes, tol = 40) {
  const g = [];
  for (const n of [...notes].sort((a, b) => a.on - b.on)) {
    const last = g[g.length - 1];
    if (last && n.on - last.t <= tol) { last.notes.push(n); last.low = Math.min(last.low, n.pitch); } else g.push({ t: n.on, low: n.pitch, notes: [n] });
  }
  return g;
}
/** Basses : les attaques dont la note la plus grave est dans le tiers grave de la prise (la basse, puis des accords plus
 *  haut : nocturne, valse). */
const basses = notes => {
  const g = onsetGroups(notes);
  if (!g.length) return [];
  const lo = Math.min(...g.map(x => x.low)), hi = Math.max(...g.map(x => x.low));
  return g.filter(x => x.low <= lo + (hi - lo) * 0.35);
};

export function measureTake(take, q, split = q.split || store.get('settings.split') || 60) {
  const notes = (take && take.notes || []).slice().sort((a, b) => a.on - b.on);
  if (notes.length < 4) return { rows: [], msg: 'Pas assez de notes : au moins quatre.' };
  const rh = notes.filter(n => n.pitch >= split), lh = notes.filter(n => n.pitch < split);
  const rows = [];
  const row = (id, label, value, ok, target) => rows.push({ id, label, value, ok, target });
  for (const m of q.measures) {
    if (m === 'balance') {
      if (!rh.length || !lh.length) { row(m, 'La mélodie au-dessus de la main gauche', '—', null, 'il faut les deux mains (séparation au do central)'); continue; }
      const d = mean(rh.map(n => n.vel)) - mean(lh.map(n => n.vel));
      row(m, 'La mélodie au-dessus de la main gauche', `${d >= 0 ? '+' : '−'}${Math.abs(Math.round(d))}`, d >= 12, 'vise +12 ou plus (vélocité)');
    } else if (m === 'range') {
      const v = (rh.length >= 4 ? rh : notes).map(n => n.vel).sort((a, b) => a - b);
      const r = v[Math.ceil(v.length * 0.9) - 1] - v[Math.floor(v.length * 0.1)];
      row(m, 'Écart de nuance dans la mélodie', String(r), r >= 20, 'vise 20 ou plus : une phrase qui va quelque part');
    } else if (m === 'summit') {
      const top = (rh.length ? rh : notes).reduce((a, b) => (b.vel > a.vel ? b : a));
      row(m, 'Ta note la plus forte', noteNameFr(top.pitch), top.pitch === q.summit, `le sommet : ${noteNameFr(q.summit)}`);
    } else if (m === 'lhSteady') {
      const t = onsetGroups(lh).map(x => x.t);
      const io = t.slice(1).map((x, i) => x - t[i]);
      if (io.length < 3) { row(m, 'Main gauche', '—', null, 'joue au moins quatre attaques de main gauche'); continue; }
      const cv = stdev(io) / mean(io);
      row(m, 'Main gauche', `± ${Math.round(cv * 100)} %`, cv <= 0.06, 'vise 6 % ou moins : régulière');
    } else if (m === 'rhBreath') {
      const gl = onsetGroups(lh), gr = onsetGroups(rh);
      // pour chaque attaque de main gauche, l'attaque de main droite la plus proche (à 150 ms au plus)
      const near = L => gr.reduce((best, R) => (Math.abs(R.t - L.t) <= 150 && (!best || Math.abs(R.t - L.t) < Math.abs(best.t - L.t)) ? R : best), null);
      const offs = gl.map(L => { const R = near(L); return R ? R.t - L.t : null; }).filter(x => x != null);
      if (offs.length < 2) { row(m, 'La main droite respire', '—', null, 'joue les deux mains ensemble'); continue; }
      const avg = mean(offs.map(Math.abs));
      row(m, 'La main droite respire', `${Math.round(avg)} ms`, avg >= 20 && avg <= 80, 'vise 20 à 80 ms d’écart avec la basse, par moments');
    } else if (m === 'pedal') {
      const ped = (take.pedal || []).slice().sort((a, b) => a.t - b.t);
      if (!ped.length) { row(m, 'Pédale reprise après la basse', '—', false, 'aucune pédale reçue : vérifie que la pédale est branchée'); continue; }
      const bs = basses(q.split ? lh : notes);
      // syncopée : la pédale s'enfonce peu après la basse, et le relâchement qui précède n'a pas eu lieu avant elle
      const ok = bs.filter(b => {
        const i = ped.findIndex(p => p.down && p.t > b.t + 10 && p.t < b.t + 700);
        if (i < 0) return false;
        return i === 0 || (!ped[i - 1].down && ped[i - 1].t > b.t - 60);
      }).length;
      row(m, 'Pédale reprise juste après la basse', `${ok} sur ${bs.length}`, bs.length > 0 && ok >= bs.length * 0.8, 'vise presque toutes les basses');
    } else if (m === 'soft') {
      const v = mean(notes.map(n => n.vel));
      row(m, 'Vélocité moyenne', String(Math.round(v)), v <= 40, 'pianissimo : vise 40 ou moins');
    }
  }
  return { rows, msg: null };
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */
export function mountOreille(el) {
  let alive = true, idx = 0, cleanup = null;
  const r0 = results();
  idx = Math.max(0, QUESTIONS.findIndex(q => !r0[q.id]));
  const dots = h('div', { class: 'or-dots', role: 'group', 'aria-label': 'Les comparaisons' });
  const host = h('div');
  el.append(dots, host);
  const paintDots = () => {
    const r = results();
    dots.replaceChildren(...QUESTIONS.map((q, i) => {
      const st = r[q.id];
      const b = h('button', { type: 'button', class: 'or-dot' + (i === idx ? ' on' : '') + (st ? (st.ok ? ' ok' : ' no') : ''), title: q.q, 'aria-label': `Comparaison ${i + 1}${st ? (st.ok ? ', réussie' : ', à revoir') : ''}` }, st ? (st.ok ? '✓' : '✗') : String(i + 1));
      b.addEventListener('click', () => show(i));
      return b;
    }));
  };
  const show = async i => {
    try { cleanup?.(); } catch (e) { /* */ }
    cleanup = null;
    idx = i;
    paintDots();
    host.innerHTML = '';
    const q = QUESTIONS[i];
    const card = h('div', { class: 'card or-card' });
    card.append(h('div', { class: 'card-top' }, h('span', { class: 'eyebrow' }, `Comparaison ${i + 1} sur ${QUESTIONS.length}`)), h('h3', {}, q.q),
      h('p', { class: 'small' }, 'Écoute les deux versions, autant de fois que tu veux, puis choisis.'));
    const scoreHost = h('div', { class: 'w or-score' });
    const ans = h('div', { class: 'btn-row or-ans' });
    const fb = h('div', { class: 'or-fb', hidden: true });
    card.append(scoreHost, ans, fb);
    host.append(card);
    let res;
    try {
      const [rq, sw] = await Promise.all([resolveQuestion(q), import('./score-widget.js'), ensureAbcjs()]).then(([a, b]) => [a, b]);
      res = { ...rq, sw };
    } catch (e) {
      scoreHost.append(h('p', { class: 'small' }, 'Comparaison indisponible : ' + (e.message || e)));
      return;
    }
    if (!alive || idx !== i) return;
    const goodK = Math.random() < 0.5 ? 0 : 1;
    window.__oreille = { id: q.id, goodK }; // pour les tests automatiques
    const pair = goodK === 0 ? [res.good, res.bad] : [res.bad, res.good];
    const cfg = { ...res.cfg, title: q.title, sub: null, practice: false, analysis: false, hands: false, tempo: false, startBpm: null, pedalBtn: false,
      variants: pair.map((v, k) => ({ ...v, label: `Version ${'AB'[k]}` })) };
    delete cfg.caption;
    const dispose = res.sw.mountScore(scoreHost, cfg);
    let stopRec = null;
    cleanup = () => { try { stopRec?.(); } catch (e) { /* */ } try { if (typeof dispose === 'function') dispose(); } catch (e) { /* */ } };
    ['A', 'B'].forEach((L, k) => {
      const b = h('button', { class: 'btn', type: 'button' }, `Version ${L}`);
      b.addEventListener('click', () => answer(k));
      ans.append(b);
    });
    const answer = k => {
      const ok = k === goodK;
      store.set(`oreille.res.${q.id}`, { ok, at: Date.now() });
      ans.querySelectorAll('button').forEach((b, j) => { b.disabled = true; b.classList.toggle('or-good', j === goodK); b.classList.toggle('or-bad', j === k && !ok); });
      fb.hidden = false;
      fb.append(
        h('p', { class: `or-verdict ${ok ? 'ok' : 'no'}`, html: `<b>${ok ? 'Oui.' : `Non : c’était la version ${'AB'[goodK]}.`}</b> ${esc(q.why)}` }),
        h('p', { class: 'small' }, 'Pour aller plus loin : la fiche ', h('a', { href: `#/${q.fiche[0]}/${q.fiche[1]}` }, q.fiche[2]), '.'));
      const im = imitate(q, scoreHost, goodK);
      stopRec = im.stop;
      fb.append(im.el);
      const next = h('button', { class: 'btn primary', type: 'button' }, i + 1 < QUESTIONS.length ? 'Comparaison suivante' : 'Recommencer au début');
      next.addEventListener('click', () => { show((i + 1) % QUESTIONS.length); window.scrollTo({ top: Math.max(0, el.getBoundingClientRect().top + window.scrollY - 80) }); });
      fb.append(h('div', { class: 'btn-row mt-2' }, next));
      frenchSpacing(fb);
      paintDots();
    };
    frenchSpacing(card);
  };
  show(idx);
  return () => { alive = false; try { cleanup?.(); } catch (e) { /* */ } };
}

/** « À toi, au piano » : enregistrer, mesurer, se réécouter après le modèle. */
function imitate(q, scoreHost, goodK) {
  const box = h('div', { class: 'or-imit' });
  const status = h('p', { class: 'small score-status' });
  const recBtn = h('button', { class: 'btn primary sm', type: 'button' }, 'Enregistrer');
  const modelBtn = h('button', { class: 'btn sm', type: 'button' }, 'Écouter le modèle');
  const meBtn = h('button', { class: 'btn sm', type: 'button', hidden: true }, 'Écouter ta prise');
  const out = h('div', { class: 'or-out' });
  box.append(h('h4', {}, 'À toi, au piano'), h('p', {}, q.play), h('div', { class: 'btn-row' }, recBtn, modelBtn, meBtn), status, out);
  let rec = null, take = null;
  modelBtn.addEventListener('click', () => { const b = scoreHost.querySelectorAll('.play-btn')[goodK]; if (b) b.click(); });
  const done = () => {
    recBtn.textContent = 'Recommencer';
    status.textContent = '';
    meBtn.hidden = !(take && take.notes.length);
    window.__oreilleTake = take; // pour les tests automatiques
    const m = measureTake(take, q);
    out.replaceChildren();
    if (m.msg) out.append(h('p', { class: 'small' }, m.msg));
    if (m.rows.length) out.append(h('div', { class: 'an-grid or-grid' }, m.rows.map(r => h('div', { class: 'stat ' + (r.ok == null ? '' : r.ok ? 'good' : 'mid'), 'data-m': r.id }, h('div', { class: 'l' }, r.label), h('div', { class: 'v' }, r.value), h('div', { class: 'small' }, r.target)))));
    if (take && take.notes.length) out.append(h('p', { class: 'small or-hint' }, 'Écoute le modèle, puis ta prise juste après : qu’est-ce qui change ?'));
    frenchSpacing(out);
  };
  recBtn.addEventListener('click', async () => {
    if (rec) { take = rec.stop(); rec = null; done(); return; }
    const { Recorder } = await import('./analysis-panel.js');
    rec = new Recorder({
      silenceMs: 2500, minNotes: 4,
      onFirstNote: () => { status.textContent = 'Enregistrement… arrêt automatique après un silence.'; },
      onAutoStop: t => { take = t; rec = null; done(); },
    });
    rec.start();
    recBtn.textContent = 'Arrêter';
    out.replaceChildren();
    status.textContent = midi.status === 'ready' ? 'Joue quand tu veux.' : 'Piano non connecté : touche « Connecter le piano » en haut de l’écran.';
  });
  meBtn.addEventListener('click', async () => { const { replayTake } = await import('./analysis-panel.js'); if (take) replayTake(take); });
  return { el: box, stop: () => { if (rec) { rec.stop(); rec = null; } } };
}
