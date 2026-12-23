// Spin Doctor: đi tới đâu nhả tơ tới đó. Khoanh kín một vòng thì mọi con quái ở trong bị trói và ăn đòn.
const inLoop = (L, x, y) => { let c = false; for (let i = 0, j = L.length - 1; i < L.length; j = i++) { const a = L[i], b = L[j]; if (a.y > y !== b.y > y && x < (b.x - a.x) * (y - a.y) / (b.y - a.y) + a.x) c = !c; } return c; };
const loopArea = L => Math.abs(L.reduce((s, a, i) => { const b = L[(i + 1) % L.length]; return s + a.x * b.y - b.x * a.y; }, 0) / 2);
function stepThread(dt) {
  const p = W.p, k = W.k, L = W.silk ||= []; for (const q of L) q.t -= dt; while (L.length && L[0].t <= 0) L.shift(); if (W.over) { L.length = 0; return; }
  const z = L[L.length - 1], x = p.x, y = p.y + 20; if (z && hyp(x - z.x, y - z.y) < 13) return; if (z && hyp(x - z.x, y - z.y) > 90) L.length = 0; // bị hất văng thì đứt tơ
  L.push({ x, y, t: k.silkT, s: (z?.s || 0) + (z ? hyp(x - z.x, y - z.y) : 0) }); const me = L[L.length - 1];
  for (let i = 0; i < L.length - 12; i++) { const q = L[i]; if (me.s - q.s < 260 || hyp(q.x - x, q.y - y) > 24) continue; const loop = L.slice(i); if (loopArea(loop) < 7000) continue; closeLoop(loop); L.splice(0, L.length - 1); return; }
}
function closeLoop(L) {
  const k = W.k, got = W.foes.filter(e => !e.dead && !(e.down > 0) && inLoop(L, e.x, e.y + e.r * .5)), n = got.length, cx0 = L.reduce((s, q) => s + q.x, 0) / L.length, cy0 = L.reduce((s, q) => s + q.y, 0) / L.length;
  W.webs ||= []; W.webs.push({ L: L.filter((_, i) => i % 3 === 0), x: cx0, y: cy0, t: .8, T: .8, n }); if (!n) return tone(520, 700, .08, 'triangle', .03);
  const d = k.silkDmg * W.s.dmg * (1 + .3 * G.run.wave) * (1 + Math.min(10, n) * .06); S.crit(); jolt(3 + Math.min(6, n)); tally('loops'); W.loops = (W.loops || 0) + 1;
  for (const e of got) { const a = Math.atan2(cy0 - e.y, cx0 - e.x), l = Math.min(260, hyp(cx0 - e.x, cy0 - e.y) * 3); if (!e.f.boss) { e.ice = Math.max(e.ice, e.f.elite ? .4 : k.silkHold); e.star = 0; e.stone = 0; } afflict(e, 'slow'); hurtFoe(e, d, Math.cos(a) * l, Math.sin(a) * l, { big: 1 }); }
  if (n >= 3) say(cx0, cy0 - 30, 'x' + n, '#ffffff'); if (k.silkHeal && n >= 4) heal(k.silkHeal);
}
function drawSilk() { // tơ dưới đất, gần hết hạn thì mờ
  const L = W.silk || []; cx.lineCap = 'round';
  for (const [c, w, o] of [['#1a1430', 6, .28], ['#f4f0ff', 3, .9]]) { cx.strokeStyle = c; cx.lineWidth = w; for (let i = 6; i < L.length + 5; i += 6) { const a = L.slice(Math.max(0, i - 6), Math.min(L.length, i + 1)); if (a.length < 2) break; cx.globalAlpha = o * clamp(a[a.length - 1].t / 1, .12, 1); cx.beginPath(); a.forEach((q, j) => j ? cx.lineTo(q.x, q.y) : cx.moveTo(q.x, q.y)); cx.stroke(); } }
  for (const w of W.webs || []) { const a = clamp(w.t / w.T, 0, 1), F = w.L; cx.fillStyle = w.n ? '#ffffff' : '#c8c0e8'; cx.globalAlpha = a * a * .45; cx.beginPath(); F.forEach((q, i) => i ? cx.lineTo(q.x, q.y) : cx.moveTo(q.x, q.y)); cx.closePath(); cx.fill(); cx.globalAlpha = a; cx.strokeStyle = '#ffffff'; cx.lineWidth = 2.5; for (const m of [1, .68, .36]) { cx.beginPath(); F.forEach((q, i) => cx[i ? 'lineTo' : 'moveTo'](w.x + (q.x - w.x) * m, w.y + (q.y - w.y) * m)); cx.closePath(); cx.stroke(); } const g = Math.max(1, Math.round(F.length / 9)); for (let i = 0; i < F.length; i += g) { cx.beginPath(); cx.moveTo(w.x, w.y); cx.lineTo(F[i].x, F[i].y); cx.stroke(); } }
  cx.globalAlpha = 1;
}
const stepWebs = dt => { if (!W.webs) return; for (const w of W.webs) w.t -= dt; W.webs = W.webs.filter(w => w.t > 0); };
