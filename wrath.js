// Trùm còn nửa máu thì gầm lên rồi có thêm một chiêu riêng, cứ ba lượt lại dùng một lần. Chiêu nào cũng báo trước bằng vùng đỏ.
const WRATH = {
  kosch: (e, a, d, c) => deathClock(e, a, d, c),
  holy(e, a, d, c) { for (let i = 0; i < 9; i++) for (let j = 0; j < 5; j++) { const q = a + i * TAU / 9, l = 80 + j * 88; danger(e.x + Math.cos(q) * l, e.y + Math.sin(q) * l, 36 + j * 3, .75 + j * .16, d, { c, by: e.id }); } return 1.2; }, // chín đuôi lửa
  jotun(e, a, d, c) { const g = Math.atan2(W.p.y - e.y, W.p.x - e.x) + rnd(-.6, .6); [[150, 10], [262, 17], [374, 23]].forEach(([l, n], k) => { for (let i = 0; i < n; i++) { const q = g + (i + .5) * TAU / n + k * 1.1; if (i < 2 || i === n - 1) continue; danger(e.x + Math.cos(q) * l, e.y + Math.sin(q) * l, 50, .9 + k * .42, d * 1.1, { c, by: e.id }); } }); return 1.5; }, // động đất lan ra, mỗi vòng chừa một khe
  anubis(e, a, d, c) { const p = W.p, o = rnd(-30, 30); for (const m of [0, 1]) for (const k of [-2, -1, 0, 1, 2]) { const s = o + k * 118; danger(...(m ? [p.x + s, p.y - R * 2] : [p.x - R * 2, p.y + s]), 17, .95 + m * .75, d * 1.1, { ray: 1, a: m ? Math.PI / 2 : 0, l: 4 * R, c, by: e.id }); } return 1.6; }, // cán cân: lưới ngang rồi lưới dọc
  dragon(e, a, d, c) { const p = W.p, x = Math.cos(a), y = Math.sin(a); [-1, 1, 0].forEach((k, j) => { for (let i = -5; i <= 5; i++) { const u = p.x + x * i * 84 - y * k * 112, v = p.y + y * i * 84 + x * k * 112; if (hyp(u, v) < R) danger(u, v, 52, .85 + j * .55 + (i + 5) * .035, d * 1.1, { c, by: e.id }); } }); return 1.6; }, // ba dải lửa
  tide(e, a, d, c) { const p = W.p, q = rnd(TAU), l = rnd(90, 160), o = { x: p.x + Math.cos(q) * l, y: p.y + Math.sin(q) * l }; keep(o, 110); W.surf = null; W.surfT = Math.max(W.surfT, 4); danger(o.x, o.y, 115, 2.3, d * 1.3, { c, by: e.id, safe: 1 }); return 2.4; }, // ngập cả sân, chỉ trong bong bóng là khô
  quetz(e) { e.wall = 3; e.wallT = .5; e.wallA = Math.floor(rnd(4)) * Math.PI / 2; return 2.2; }, // ba bức tường lông vũ, mỗi bức có một khe
  ifrit(e, a, d, c) { const p = W.p, o = rnd(TAU); for (let k = 0; k < 3; k++) for (let i = 0; i < 3; i++) { const q = o + k * TAU / 18 * 1.02 + i * TAU / 6; danger(p.x - Math.cos(q) * 2 * R, p.y - Math.sin(q) * 2 * R, 15, .95 + k * .62, d * 1.1, { ray: 1, a: q, l: 4 * R, c, by: e.id }); } return 2; }, // ba điều ước: ba ngôi sao lửa xoay dần
};
function wrathRoar(e) {
  const B = BOSS[e.id], p = W.p; e.mad = 1; e.n = 0; e.turns = 2; e.t = .9; e.cast = .9; toast(B.say); W.bad = []; for (const r of [120, 260, 420]) ring(e.x, e.y, r, B.c, .35 + r / 900); puff(e.x, e.y, B.c, 34); W.fx.push({ k: 'flash', x: e.x, y: e.y, r: 260, t: .18, T: .18 }); jolt(13); S.big(); W.punch = 1; if (lively()) W.slowT = .5;
  const dx = p.x - e.x, dy = p.y - e.y, l = hyp(dx, dy) || 1; if (l < 190) { const k = 190 - l; p.x += dx / l * k; p.y += dy / l * k; keep(p, 24); }
}
function wrathTurn(e, a) { // đúng lượt thì tung chiêu riêng
  if (!e.mad || ++e.turns % 3) return false; const B = BOSS[e.id]; e.cast = .9; e.t = WRATH[e.id](e, a, bossDmg(e), B.c); ring(e.x, e.y, 150, B.c, .4); return true;
}
function wrathFlow(e, dt) {
  const B = BOSS[e.id]; if (!e.mad) return; if (!calm && (e.emb = (e.emb || 0) - dt) <= 0) { e.emb = .07; W.fx.push({ k: 'dot', x: e.x + rnd(-e.r, e.r), y: e.y + rnd(-10, e.r), vx: rnd(-20, 20), vy: rnd(-130, -70), r: rnd(3, 7), t: .5, c: Math.random() < .5 ? B.c : '#fff3c4' }); }
  if (!(e.wall > 0) || (e.wallT -= dt) > 0) return; e.wallT = .85; e.wall--; e.wallA += Math.PI / 2; const c = Math.cos(e.wallA), s = Math.sin(e.wallA), p = W.p, me = -p.x * s + p.y * c, g = clamp(me + rnd(-150, 150), -R * .7, R * .7), m = { id: e.id, dmg: e.dmg };
  for (let k = -R + 20; k < R; k += 42) if (Math.abs(k - g) > 66) { const l = -Math.sqrt(Math.max(0, (R - 14) ** 2 - k * k)); shoot({ ...m, x: c * l - s * k, y: s * l + c * k }, e.wallA, 205, B.b, bossDmg(e)); }
}
function drawSafe(h, q) { // vùng ngập: đỏ hết trừ bong bóng
  cx.save(); cx.beginPath(); cx.arc(0, 0, R + 10, 0, TAU); cx.arc(h.x, h.y, h.r, 0, TAU, true); cx.globalAlpha = .2 + q * .3; cx.fillStyle = '#e02a2a'; cx.fill(); cx.globalAlpha = .9; cx.lineWidth = 5; cx.strokeStyle = '#dffaff'; cx.beginPath(); cx.arc(h.x, h.y, h.r, 0, TAU); cx.stroke(); cx.globalAlpha = .22; cx.fillStyle = '#8fe8ff'; cx.fill(); cx.globalAlpha = .9; cx.lineWidth = 3; cx.beginPath(); cx.arc(h.x, h.y, h.r * (1 - q), 0, TAU); cx.stroke(); cx.restore();
}
function floodHit(h) { const p = W.p; W.fx.push({ k: 'flash', x: 0, y: 0, r: R, t: .2, T: .2 }); for (let i = 0; i < 24; i++) { const a = rnd(TAU), l = rnd(130, R); puff(Math.cos(a) * l, Math.sin(a) * l, '#dffaff', 2); } jolt(9); S.big(); if (hyp(p.x - h.x, p.y - h.y) > h.r + 6) hurtMe(h.dmg, h.by); }
