// Map 11: Checkmate Court, sân cờ của Nữ hoàng Cơ (Alice ở xứ sở thần tiên). Sân chia ô; quân xe khổng lồ quét hết một hàng ô, ai đứng đó cũng bị húc.
// Ô vàng: đứng lên thì được phong hậu vài giây. Trùm là Drama Queen. Quái riêng: tốt (bỏ mặc thì được phong mã) và mã (nhảy chữ L).
MAPS.court = { name: 'Checkmate Court', s: 'Rooks sweep whole rows', ic: 'rookp', boss: 'queen', foe: 'pawn', foe2: 'knave', hp: 1.34, dmg: 1.06, bhp: 1.14, bdmg: 1.02, coin: 5.5, price: 1600, after: 'torii', out: '#2a1236', board: 1, land: 'court' };
BOSS.queen = { say: 'Off with your head!', acts: ['tiles', 'fan', 'lanes', 'call', 'tiles', 'ring', 'gap'], b: 'p_card', call: ['pawn', 5, 'knave'], c: '#ff7a9a' };
Object.assign(FOES, {
  pawn: { name: 'Pawn Star', s: 'Ignore it and it gets promoted', hp: 21, spd: 88, dmg: 6, r: 18, size: 60, cash: 2, mind: 'pawn', k: 1.1 },
  knave: { name: 'Knight Shift', s: 'Jumps in an L. Always in an L', hp: 33, spd: 40, dmg: 9, r: 21, size: 70, cash: 4, mind: 'knave', k: 1.1 },
  queen: { name: 'Drama Queen', s: 'Everything is about her', hp: 1, spd: 70, dmg: 14, r: 50, size: 196, cash: 0, boss: true },
});
Object.assign(FOECOL, { pawn: '#f4e6d0', knave: '#5a4a7a', queen: '#ff7a9a' });
RUSH.push('court'); RUSH_HP.push(.78); RUSH_DMG.push(.88);
Object.assign(ART, {
  rookp: [['#8a6ac8', 'M-30 30H30V44H-30Z', 6], ['#a88ae0', 'M-22 -14H22L26 32H-26Z', 6], ['#8a6ac8', 'M-32 -42H-18V-32H-7V-42H7V-32H18V-42H32V-14H-32Z', 6], ['#d8c4ff', 'M-16 -8H-8L-10 26H-18Z', 0], ['#3a2458', 'M-5 6Q0 -4 5 6V20H-5Z', 0]],
  p_card: [['#fff8ea', 'M-22 -34H22V34H-22Z', 7], ['#e8315a', 'M0 20L-16 2Q-18 -14 -6 -14Q0 -14 0 -6Q0 -14 6 -14Q18 -14 16 2Z', 0]],
  crownp: [['#ffd23f', 'M-38 26L-42 -22L-20 0L0 -34L20 0L42 -22L38 26Z', 7], ['#fff3a8', 'M-28 16L-31 -4L-20 8Z', 0], ['#e8315a', el(0, 12, 7), 4], ['#5ab0ff', el(-20, 14, 4), 3], ['#5ab0ff', el(20, 14, 4), 3], ['#ffd23f', el(0, -36, 5), 4]],
});

/* ---------- bàn cờ ---------- */
const TILE = 120, tileAt = v => Math.floor(v / TILE), tileMid = i => (i + .5) * TILE, laneIn = (o, L, r = 0) => Math.abs((L.v ? o.x : o.y) - tileMid(L.k)) < TILE / 2 - 6 + r;
const rookPos = L => L.v ? [tileMid(L.k), L.s * L.d] : [L.s * L.d, tileMid(L.k)];
function addLane(v, k, d, t, o = {}) { (W.lanes ||= []).push({ v: v ? 1 : 0, k, d, t, T: t, s: -R - 90, ...o }); } // v: cột dọc; d: chiều chạy
function stepBoard(dt) {
  const L = W.lanes ||= [], p = W.p; if (W.over) { L.length = 0; W.gold1 = 0; W.promo = 0; return; }
  if (W.promo > 0 && (W.promo = Math.max(0, W.promo - dt)) === 0) say(p.x, p.y - 60, 'Back to work', '#ffe9a8');
  if (MAPS[G.run.map].board) {
    if ((W.laneT = (W.laneT ?? 3.5) - dt) <= 0) { W.laneT = W.boss ? 7.5 : 5.2 - Math.min(1.4, G.run.wave * .2); const v = Math.random() < .5 ? 1 : 0, two = !W.boss && G.run.wave >= 4 && Math.random() < .4, k = clamp(tileAt(v ? p.x : p.y) + (Math.random() < .6 ? 0 : pick([-1, 1])), -5, 4); addLane(v, k, pick([-1, 1]), 1.35); if (two) addLane(!v, clamp(tileAt(v ? p.y : p.x) + pick([-1, 1]), -5, 4), pick([-1, 1]), 1.75); }
    const g = W.gold1; if (g) { if ((g.t -= dt) <= 0) { W.gold1 = 0; W.goldT = 9; } else if (Math.abs(p.x - g.x) < TILE / 2 && Math.abs(p.y + 14 - g.y) < TILE / 2) promote(g); }
    else if ((W.goldT = (W.goldT ?? 7) - dt) <= 0) { W.goldT = 1; for (let n = 0; n < 30; n++) { const x = tileMid(Math.floor(rnd(-4, 4))), y = tileMid(Math.floor(rnd(-4, 4))), d = hyp(x - p.x, y - p.y); if (hyp(x, y) < R - 110 && d > 220 && d < 520 && !shrineAt(x, y)) { W.gold1 = { x, y, t: 9 }; break; } } }
  }
  for (const q of L) {
    if (q.t > 0) { if ((q.t -= dt) <= 0) { q.t = 0; q.hit = 0; if (!quiet('rook', .12)) { noise(160, 420, .7, .2, .9); tone(70, 46, .6, 'sawtooth', .05); } } continue; }
    q.s += 1050 * dt; const [x, y] = rookPos(q), a = q.d; if (!calm && Math.random() < dt * 40) puff(x - (q.v ? rnd(-40, 40) : a * 40), y - (q.v ? a * 40 : rnd(-40, 40)) + 20, '#e8d8ff', 2);
    if (!q.hit && hyp(p.x - x, p.y - y) < 66) { q.hit = 1; if (!(W.promo > 0)) hurtMe(q.dmg || 5.5 * CFG.dmg(Math.min(7, G.run.wave)) * tough(G.run).dmg, q.by || ['rookp', 'a runaway rook']); if (!W.toss && !(W.hop > 0)) { const s = Math.sign((q.v ? p.x : p.y) - tileMid(q.k)) || 1; W.toss = q.v ? { x: s * 420, y: 0, t: .26 } : { x: 0, y: s * 420, t: .26 }; } jolt(8); }
    for (const e of W.foes) if (!e.dead && !e.f.boss && !(e.air > 0) && !(e.lnT > W.time) && hyp(e.x - x, e.y - y) < 58 + e.r) { e.lnT = W.time + .5; const s = Math.sign((q.v ? e.x : e.y) - tileMid(q.k)) || 1, k = e.f.elite ? 200 : 560; hurtFoe(e, (e.f.elite ? 45 : 30) * CFG.hp(Math.min(7, G.run.wave)) * tough(G.run).hp, q.v ? s * k : a * 300, q.v ? a * 300 : s * k, { dot: 1, big: 1, c: '#d8c4ff' }); jolt(2); }
  }
  W.lanes = L.filter(q => q.s < R + 90);
}
const shrineAt = (x, y) => W.shrine && hyp(W.shrine.x - x, W.shrine.y - y) < 130;
function promote(g) { // lên hậu: chạy nhanh, đánh nhanh, xe cờ không làm đau
  const p = W.p; W.gold1 = 0; W.goldT = 13; W.promo = 6; W.hot = Math.max(W.hot || 0, 6); act(p, 'grow', .5); say(p.x, p.y - 66, 'Promoted!', '#ffd23f', 1); for (const r of [90, 190]) ring(g.x, g.y, r, '#ffd23f', .45); puff(g.x, g.y, '#ffe98a', 18); tally('promo'); jolt(4); S.up();
  for (const e of foesIn(190, g.x, g.y)) { const dx = e.x - g.x, dy = e.y - g.y, l = hyp(dx, dy) || 1, k = e.f.boss ? .1 : e.f.elite ? .4 : 1; hurtFoe(e, 12 * CFG.hp(Math.min(7, G.run.wave)) * tough(G.run).hp, dx / l * 520 * k, dy / l * 520 * k, { dot: 1, c: '#ffd23f' }); }
}
function drawBoard() { // hàng sắp bị quét và ô vàng, vẽ dưới chân mọi người
  if (!W.lanes) return; cx.save(); cx.beginPath(); cx.arc(0, 0, R + 8, 0, TAU); cx.clip();
  for (const q of W.lanes) { if (q.t > (q.show || 9)) continue; const m = tileMid(q.k), u = q.t > 0 ? 1 - q.t / Math.min(q.T, q.show || 9) : 1, h = TILE - 10; cx.globalAlpha = q.t > 0 ? .2 + u * .22 : .2; cx.fillStyle = '#e02a4a'; if (q.v) cx.fillRect(m - h / 2, -R, h, 2 * R); else cx.fillRect(-R, m - h / 2, 2 * R, h); if (q.t > 0) { cx.globalAlpha = .9; cx.strokeStyle = '#ffdf6a'; cx.lineWidth = 3; if (q.v) cx.strokeRect(m - h / 2, -R - 20, h, 2 * R + 40); else cx.strokeRect(-R - 20, m - h / 2, 2 * R + 40, h); cx.fillStyle = '#fff3da'; for (let i = -4; i <= 4; i++) { const a = ((i + (calm ? .5 : u * 2 % 1)) * 130) * q.d; cx.globalAlpha = .75; cx.beginPath(); const [x, y] = q.v ? [m, a] : [a, m], t = q.d * 16; if (q.v) { cx.moveTo(x - 20, y - t); cx.lineTo(x, y + t); cx.lineTo(x + 20, y - t); } else { cx.moveTo(x - t, y - 20); cx.lineTo(x + t, y); cx.lineTo(x - t, y + 20); } cx.fill(); } } }
  const g = W.gold1; if (g && !(g.t < 2 && Math.floor(g.t * 6) % 2)) { const k = calm ? .5 : .5 + Math.sin(W.time * 5) * .5, h = TILE / 2 - 5; cx.globalAlpha = .5 + k * .25; cx.fillStyle = '#ffd23f'; cx.fillRect(g.x - h, g.y - h, h * 2, h * 2); cx.globalAlpha = 1; cx.strokeStyle = '#fff8d0'; cx.lineWidth = 5; cx.strokeRect(g.x - h, g.y - h, h * 2, h * 2); put('crownp', 46, g.x, g.y - 8 - k * 7); }
  cx.restore(); cx.globalAlpha = 1;
}
function drawRookRun() { // quân xe chạy qua, và cái vương miện khi đang được phong
  for (const q of W.lanes || []) { if (q.t > (q.show || 9)) continue; if (q.t > 0) { const a = calm ? 0 : Math.sin(W.time * 40) * 2, e = (R + 26) * -q.d, m = tileMid(q.k), w = Math.sqrt(Math.max(0, R * R - m * m)) + 40; const [x, y] = q.v ? [m, -w * q.d] : [-w * q.d, m]; cx.globalAlpha = .6 + .4 * (1 - q.t / q.T); put('rookb', 118, x + a, y - 24); cx.globalAlpha = 1; continue; } const [x, y] = rookPos(q); shadow(x, y + 34, 50); for (const g of [.05, .1]) put('rookb', 128, x - (q.v ? 0 : q.d * 1050 * g), y - 26 - (q.v ? q.d * 1050 * g : 0), { a: .3 - g }); put('rookb', 128, x, y - 26, { rot: q.v ? 0 : q.d * .16 }); }
  if (W.promo > 0 && !W.lost && !(W.promo < 1.5 && Math.floor(W.promo * 7) % 2)) put('crownp', 30, W.p.x, W.p.y - 50 + (calm ? 0 : Math.sin(W.time * 5) * 2));
}

/* ---------- quân cờ ---------- */
const hopKnave = e => e.id === 'knave' && e.air > 0 ? Math.sin((1 - e.air / .62) * Math.PI) * 74 : 0;
Object.assign(PACK, {
  pawn(e, d, ux, uy, dt) { // đi từng bước theo hàng cờ, chỉ đánh chéo; sống lâu thì được phong mã
    if ((e.age = (e.age || 0) + dt) > 13 && !W.over) { const h = e.hp / e.hp0; e.dead = true; spawnFoe('knave', e.x, e.y); const n = W.foes[W.foes.length - 1]; n.hp = Math.max(1, n.hp0 * Math.min(1, h + .2)); n.t = 1; ring(e.x, e.y, 70, '#ffd23f', .35); puff(e.x, e.y, '#ffe98a', 9); say(e.x, e.y - 34, 'Promoted!', '#ffd23f'); if (!quiet('promo', .3)) tone(520, 1040, .16, 'square', .04); return; }
    if (e.st === 2) { if (e.t <= 0) { e.st = 0; e.t = rnd(1.8, 2.6); } return [e.vx, e.vy, 3.7]; } if (e.st === 1) { e.cast = .1; if (e.t <= 0) { e.st = 2; e.t = .34; } return [0, 0, 0]; }
    const c = Math.abs(Math.abs(ux) - Math.abs(uy)); if (e.t <= 0 && d < 150 && c < .5) { e.st = 1; e.t = .42; e.vx = Math.sign(ux) * .707; e.vy = Math.sign(uy) * .707; return [0, 0, 0]; }
    if ((e.step = (e.step || 0) - dt) <= 0) { e.step = .55; e.ax = Math.abs(ux) > Math.abs(uy) ^ Math.random() < .25 ? 1 : 0; } const v = Math.max(0, Math.sin((1 - e.step / .55) * Math.PI)) * 1.75; return e.ax ? [Math.sign(ux), 0, v] : [0, Math.sign(uy), v];
  },
  knave(e, d, ux, uy, dt) { // nhảy chữ L: hai ô rồi quẹo một ô, chỗ đáp báo trước
    if (e.air > 0) { e.air = Math.max(0, e.air - dt); const q = 1 - e.air / .62; e.x = e.ax + (e.bx - e.ax) * q; e.y = e.ay + (e.by - e.ay) * q; if (!e.air) { e.t = rnd(1.1, 1.7); puff(e.x, e.y + 18, '#e8d8ff', 7); if (!quiet('clop', .06)) tone(240, 120, .06, 'square', .04); } return [0, 0, 0]; }
    if (e.st === 1) { if (e.t <= 0) { e.st = 0; e.air = .62; e.ax = e.x; e.ay = e.y; } return [0, 0, 0]; }
    if (e.t <= 0 && d < 620) { const p = W.p; let b = null, bd = 1e9; for (const [a, c] of [[2, 1], [1, 2]]) for (const i of [-1, 1]) for (const j of [-1, 1]) { const o = { x: e.x + a * i * 74, y: e.y + c * j * 74 }, l = hyp(o.x - p.x, o.y - p.y) + (hyp(o.x, o.y) > R - 40 ? 999 : 0); if (l < bd) { bd = l; b = o; } } keep(b, 30); e.bx = b.x; e.by = b.y; e.st = 1; e.t = .42; e.cast = .42; e.face = Math.sign(b.x - e.x) || 1; danger(b.x, b.y, 50, 1.04, e.dmg * 1.15, { c: '#c8a8ff', by: 'knave', src: e.wob }); }
    return [0, 0, 0];
  },
});
const courtFall = e => { if (e.id === 'knave') W.haz = W.haz.filter(h => h.src !== e.wob); };

/* ---------- Drama Queen ---------- */
function queenTiles(e, low, d) { // nổ hết ô một màu quanh người chơi, rồi tới màu kia: phải bước sang ô kế
  const p = W.p, i0 = tileAt(p.x), j0 = tileAt(p.y);
  (low ? [0, 1, 0] : [0, 1]).forEach((m, k) => { for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) { if (Math.abs((i + j) % 2) !== m) continue; const x = tileMid(i0 + i), y = tileMid(j0 + j); if (hyp(x, y) < R + 30) danger(x, y, 58, 1.1 + k * 1.05, d, { c: '#ff7a9a', by: e.id, sq: TILE / 2 - 4, show: 1.05 }); } }); e.t += low ? 2 : 1.1;
}
function drawTileHaz(h) { // ô sắp nổ: lượt sau chỉ hiện mờ cho tới khi lượt trước nổ xong
  const w = h.sq, on = h.t <= h.show + .05, q = clamp(1 - h.t / h.show, 0, 1); cx.save(); cx.translate(h.x, h.y); cx.fillStyle = '#e02a2a'; if (!on) { cx.globalAlpha = .8; cx.strokeStyle = '#8a1a3a'; cx.lineWidth = 3; cx.setLineDash([9, 9]); cx.strokeRect(-w + 8, -w + 8, w * 2 - 16, w * 2 - 16); cx.restore(); return; }
  cx.globalAlpha = .3; cx.fillRect(-w, -w, w * 2, w * 2); cx.globalAlpha = .6; cx.fillRect(-w * q, -w * q, w * 2 * q, w * 2 * q); cx.globalAlpha = .95; cx.strokeStyle = '#ffdf6a'; cx.lineWidth = 4; cx.strokeRect(-w, -w, w * 2, w * 2); cx.restore();
}
function queenLanes(low, d) { // gọi xe quét: một hàng và một cột chỗ người chơi, nổi giận thì thêm hàng bên cạnh
  const p = W.p, a = tileAt(p.x), b = tileAt(p.y); addLane(1, clamp(a, -5, 4), pick([-1, 1]), 1.15, { dmg: d * .9, by: 'queen' }); addLane(0, clamp(b, -5, 4), pick([-1, 1]), 1.6, { dmg: d * .9, by: 'queen' }); if (low) addLane(1, clamp(a + pick([-1, 1]), -5, 4), pick([-1, 1]), 2.05, { dmg: d * .9, by: 'queen' });
}
WRATH.queen = (e, a, d, c) => { // chiếu tướng: hàng nào cũng có xe chạy qua, chỉ chừa một hàng; rồi tới cột
  const p = W.p, D = pick([-1, 1]); toast('Checkmate!'); W.lanes = []; W.laneT = 8; [0, 1].forEach(v => { const me = clamp(tileAt(v ? p.x : p.y), -4, 3), s = clamp(me + pick([-1, 0, 1]), -4, 3); for (let k = -5; k <= 4; k++) if (k !== s) addLane(v, k, k % 2 ? D : -D, 1.5 + v * 1.75, { dmg: d * .9, by: 'queen', show: 1.6 }); }); return 4;
};

/* ---------- hình vẽ ---------- */
BEAST.rookb = { w: 104, h: 120, foot: 112, draw(p) { // quân xe khổng lồ có mặt cáu kỉnh
  const K = '#8a6ac8', L = '#b89af0', D = '#5a3f94'; p.fill(D, C(10, 102, 94, 102, 98, 115, 6, 115)); p.fill(K, C(18, 90, 86, 90, 90, 104, 14, 104)); p.fill(K, C(28, 44, 76, 44, 82, 92, 22, 92), { soft: 1 }); p.fill(L, C(32, 50, 40, 50, 36, 86, 28, 86), { line: 0 });
  p.fill(K, P(16, 10, 34, 10, 34, 20, 43, 20, 43, 10, 61, 10, 61, 20, 70, 20, 70, 10, 88, 10, 88, 40, 80, 48, 24, 48, 16, 40)); p.fill(L, P(20, 14, 30, 14, 30, 24, 47, 24, 47, 14, 57, 14, 57, 24, 74, 24, 74, 14, 84, 14, 84, 19, 20, 30), { line: 0 }); p.row(D, 20, 42, 64, 3);
  for (const [x, s] of [[42, 1], [64, -1]]) { p.fill('#fff6ff', E(x, 64, 7, 7.5)); p.fill('#2a1440', E(x + 1, 66, 3, 4), { line: 0 }); p.fill(D, P(x - 9 * s, 52, x + 8 * s, 58, x + 8 * s, 62, x - 9 * s, 57), { line: 0 }); } p.fill('#2a1440', C(43, 79, 53, 75, 63, 79, 60, 84, 46, 84)); for (const x of [48, 53, 58]) p.row('#fff6ff', x - 1, 78, 3, 3); } };
BEAST.pawn = { w: 56, h: 64, foot: 59, draw(p, o) { // quân tốt: đầu tròn, cổ xoè, cầm giáo con
  const u = UP[o.f], K = '#f4e6d0', S = '#d8bfa0', D = '#8a5a4a', a = o.a ? 1 : 0; p.dy = -u * 2; p.fill(S, C(10, 52, 44, 52, 47, 60, 7, 60)); p.fill(K, C(18, 32, 36, 32, 41, 53, 13, 53), { soft: 1 }); p.row(S, 15, 49, 25, 2);
  p.fill('#e8315a', C(13, 30, 27, 27, 41, 30, 40, 36, 27, 38, 14, 36)); p.fill('#ffd23f', E(27, 35, 2.6)); p.fill(K, E(27, 18, 13, 12.5), { soft: 1 }); p.fill('#fffaf0', E(22, 11, 4, 2.6), { line: 0 });
  for (const x of [25, 35]) { p.fill('#2a1a2a', E(x, 18, 2.4, a ? 1.6 : 3)); p.dot('#ffffff', x, 17); } if (a) p.dot('#2a1a2a', 22, 14, 23, 15, 24, 15, 37, 14, 36, 15, 35, 15); p.dot('#ff9fa8', 20, 23, 21, 23, 38, 23, 39, 23); p.row('#2a1a2a', 28, 24, 5, a ? 3 : 1);
  const x = a ? 8 : 0; p.fill('#a86a3a', P(38 + x, 36, 41 + x, 34, 41 + x, 56 - a * 6, 38 + x, 56 - a * 6)); p.fill('#dfe8f0', C(35 + x, 36, 39.5 + x, 22, 44 + x, 36, 39.5 + x, 39)); p.fill(K, E(40 + x, 46 - a * 4, 3.6)); p.fill(K, E(13, 44, 3.6)); p.dy = 0; } };
BEAST.knave = { w: 68, h: 74, foot: 68, draw(p, o) { // quân mã: đầu ngựa đen tím, bờm hồng, đế tròn
  const u = UP[o.f], K = '#4a3a6e', L = '#7a66ac', D = '#2e2348', M = '#ff7ab0', a = o.a ? 1 : 0, s = SW[o.f]; p.dy = -u; p.fill(D, C(12, 58, 52, 58, 56, 70, 8, 70)); p.fill('#ffd23f', C(16, 54, 48, 54, 50, 60, 14, 60)); p.fill(K, C(17, 56, 18, 38, 24, 26, 40, 22, 46, 34, 43, 44, 47, 56), { soft: 1 }); p.fill(L, C(24, 52, 25, 40, 32, 30, 31, 44, 32, 53), { line: 0 });
  p.fill(M, C(20, 54, 8 - s, 48, 12, 38, 6 - s, 30, 14, 24, 12 - s, 12, 26, 8, 30, 16, 22, 30, 21, 44)); p.fill('#ffb0d0', C(17, 40, 13, 32, 18, 22, 21, 14, 24, 18, 20, 32), { line: 0 });
  p.fill(K, C(27, 5, 34, 14, 30, 19, 25, 15)); p.fill(K, C(36, 4, 41, 13, 37, 18, 33, 14)); p.fill(K, C(26, 14, 40, 12, 50, 22, 62, 31 + a, 61, 40 + a * 3, 52, 42 + a * 3, 42, 36, 30, 36, 24, 26), { soft: 1 }); p.fill(L, C(50, 26, 61, 32, 60, 38, 50, 38), { line: 0 }); p.fill(D, E(58, 33, 1.6, 1.2), { line: 0 });
  p.fill('#fff6ff', E(42, 22, 4.2, 3.8)); p.fill(a ? '#e8315a' : '#2a1440', E(43, 22, 2, 2.8), { line: 0 }); p.row(D, 37, 17, 9, 2); if (a) { p.fill('#2a1440', C(48, 40, 60, 40, 58, 46, 49, 45)); for (const x of [51, 55]) p.row('#fff6ff', x, 40, 2, 2); } else p.dot(D, 50, 39, 52, 40, 54, 40, 56, 39); p.dot('#ffd23f', 33, 26, 34, 28, 35, 30, 37, 32, 47, 27, 47, 29, 46, 32); p.dy = 0; } };
BEAST.queen = { w: 196, h: 204, foot: 194, draw(p, o) { // Nữ hoàng Cơ: váy bong bóng đen đỏ kẻ ô, cổ áo xoè trái tim, quyền trượng, miệng quát
  const s = SW[o.f] * 2, u = o.f % 2, a = o.a ? 1 : 0, Rr = '#e0284e', Rd = '#a01838', B = '#2a1a34', W1 = '#fff4e4', G = '#ffcf3a', K = '#ffd8bc'; p.dy = 14 + u;
  p.fill(Rr, C(58, 104, 98, 92, 138, 104, 164, 140 + s, 176, 176, 98, 184, 20, 176, 32, 140 - s), { soft: 1 }); 
  for (let i = 0; i < 5; i++) { const x0 = 74 + i * 12, x1 = 34 + i * 32; if (i % 2 === 0) p.fill(i === 2 ? W1 : B, C(x0 - 5, 104, x0 + 5, 104, x1 + 13, 178, x1 - 13, 178), { line: 0 }); } for (let i = 0; i < 9; i++) p.fill(i % 2 ? G : W1, E(26 + i * 18, 178 + (i % 2), 9, 6)); for (const [x, y] of [[98, 126], [98, 152]]) p.fill(Rr, C(x, y + 9, x - 9, y - 1, x - 5, y - 7, x, y - 3, x + 5, y - 7, x + 9, y - 1), { line: 0 });
  p.fill(Rd, C(48, 78, 30, 44, 44, 26, 68, 34, 98, 58, 128, 34, 152, 26, 166, 44, 148, 78, 98, 98)); p.fill(W1, C(54, 74, 40, 46, 50, 36, 70, 44, 98, 66, 126, 44, 146, 36, 156, 46, 142, 74, 98, 90), { line: 0 }); for (const x of [-1, 1]) for (let i = 0; i < 3; i++) p.fill(Rr, E(98 + x * (30 + i * 11), 60 - i * 7, 3, 3), { line: 0 });
  p.fill(B, C(76, 84, 98, 78, 120, 84, 124, 108, 98, 114, 72, 108)); p.fill(G, C(72, 104, 124, 104, 126, 111, 70, 111)); p.fill(G, E(98, 90, 6, 6)); p.fill(Rr, E(98, 90, 3.4, 3.4), { line: 0 });
  p.fill(Rr, C(74, 84, 64, 84, 46, 106 - a * 8, 54, 116 - a * 10, 74, 100)); p.fill(K, E(48, 112 - a * 9, 7, 7)); const t = a * -26; p.fill(Rr, C(122, 84, 132, 84, 152, 104 + t * .7, 144, 114 + t * .7, 122, 100)); p.fill('#8a5230', P(150, 60 + t, 156, 60 + t, 154, 150 + t, 150, 150 + t)); p.fill(G, E(153, 58 + t, 8, 8)); p.fill(Rr, C(153, 54 + t, 134, 34 + t, 138, 18 + t, 153, 26 + t, 168, 18 + t, 172, 34 + t)); p.fill('#ff8aa4', E(145, 27 + t, 4, 3), { line: 0 }); p.fill(K, E(151, 108 + t, 7.5, 7.5));
  p.dy = 14 + u - a * 3; p.fill(B, C(58, 50, 56, 22, 76, 10, 98, 8, 120, 10, 140, 22, 138, 50, 128, 66, 68, 66)); p.fill(B, E(58, 40, 13, 15)); p.fill(B, E(138, 40, 13, 15)); p.fill('#5a3a6a', E(56, 34, 5, 6), { line: 0 }); p.fill(K, C(68, 40, 72, 24, 98, 20, 124, 24, 128, 40, 124, 62, 98, 74, 72, 62), { soft: 1 });
  p.fill(G, P(74, 16, 68, -4, 82, 6, 98, -10, 114, 6, 128, -4, 122, 16, 98, 20)); p.fill(Rr, C(98, 14, 91, 7, 94, 2, 98, 5, 102, 2, 105, 7), { line: 0 }); for (const x of [82, 114]) p.fill('#5ab0ff', E(x, 11, 2.6), { line: 0 });
  for (const [x, m] of [[86, 1], [114, -1]]) { p.fill('#8ad0ff', E(x, 37, 9, 7), { line: 0 }); p.fill('#ffffff', E(x + 1, 41, 6, 6)); p.fill('#2a1a34', E(x + 3, 42, 2.8, 4), { line: 0 }); p.fill(B, P(x - 9 * m, 26, x + 7 * m, 32, x + 7 * m, 35, x - 9 * m, 30), { line: 0 }); } p.fill('#ff9a9a', E(77, 53, 5, 3.6), { line: 0 }); p.fill('#ff9a9a', E(122, 53, 5, 3.6), { line: 0 }); p.dot('#c8705a', 100, 48, 101, 49, 102, 49, 103, 48);
  if (a) { p.fill('#7a1028', C(86, 56, 100, 52, 116, 56, 112, 72, 100, 77, 90, 72)); p.fill('#ff7a8a', E(101, 71, 7, 4), { line: 0 }); p.row('#ffffff', 92, 56, 18, 3); } else p.fill('#c81840', C(101, 65, 92, 59, 95, 55, 101, 58, 107, 55, 110, 59)); p.fill('#2a1a34', E(116, 60, 1.4), { line: 0 }); p.dy = 0; } };
LANDS.court = { draw(L, x, y) { // hoàng hôn hồng tím, trăng cười của mèo Cheshire, lâu đài trái tim, mê cung cây, bài rơi
  L.sky(['#2a1a5a', '#6a3a94', '#c85aa0', '#ffb08a'], 0, y - 12).stars(40, y - 70); const mx = x + 64, my = y - 96; for (let i = -26; i <= 26; i++) { const q = i / 26, t = Math.round(my + 14 - q * q * 16), b = Math.round(my + 25 - q * q * 26); for (let j = t; j <= b; j++) L.dot((i + 40) % 7 === 0 ? '#c88a5a' : '#fff3c8', Math.round(mx + i), j); } for (const s of [-1, 1]) { L.fill('#d8ff7a', E(mx + s * 15, my - 6, 7, 6)); L.row('#2a1a3a', mx + s * 15 - 1, my - 10, 2, 9); }
  L.range(y - 12, hills(16, 34, 4), '#5a2f7a', '#7a4694'); const X = x - 84; for (const [i, w, h, c] of [[-34, 20, 62, '#d8a0c8'], [14, 20, 70, '#d8a0c8'], [-14, 30, 48, '#e8b8d8']]) { L.fill(c, P(X + i, y - 6, X + i, y - 6 - h, X + i + w, y - 6 - h, X + i + w, y - 6)); for (let k = 0; k < 3; k++) L.fill(c, P(X + i - 1 + k * (w - 4) / 2, y - 5 - h, X + i + 5 + k * (w - 4) / 2, y - 5 - h, X + i + 5 + k * (w - 4) / 2, y - 11 - h, X + i - 1 + k * (w - 4) / 2, y - 11 - h), { line: 0 }); L.row('#5a2f6a', X + i + w / 2 - 2, y - h + 6, 5, 9); }
  for (const [i, h] of [[-24, 68], [24, 76]]) { L.fill('#e0284e', P(X + i - 13, y - 8 - h, X + i, y - 34 - h, X + i + 13, y - 8 - h)); L.row('#ffd23f', X + i, y - 42 - h, 1, 9); L.fill('#ff7a9a', C(X + i, y - 40 - h, X + i + 11, y - 43 - h, X + i, y - 46 - h), { line: 0 }); } L.fill('#e0284e', C(X + 1, y - 22, X - 9, y - 33, X - 5, y - 40, X + 1, y - 35, X + 7, y - 40, X + 11, y - 33)); L.fill('#4a2458', C(X - 6, y - 6, X - 6, y - 17, X + 1, y - 21, X + 8, y - 17, X + 8, y - 6));
  for (const [i, w, h] of [[-150, 46, 24], [40, 60, 20], [110, 58, 28]]) { L.fill('#2f7a5a', P(x + i, y + 2, x + i, y - h, x + i + w, y - h, x + i + w, y + 2)); L.row('#5fb07a', x + i, y - h, w, 3); for (let k = 0; k < 7; k++) { const u = x + i + 5 + k * (w - 8) / 6, v = y - h + 7 + (k % 3) * 5; L.fill(k % 2 ? '#e0284e' : '#fff0f4', E(u, v, 3), { line: 0 }); } }
  for (const [i, j, r, c] of [[18, -104, .3, 1], [-28, -128, -.4, 0], [128, -74, .5, 1], [-128, -92, -.25, 0], [104, -122, -.5, 1]]) { const co = Math.cos(r), si = Math.sin(r), q = (a, b) => [x + i + a * co - b * si, y + j + a * si + b * co]; L.fill('#fff8ea', P(...q(-8, -11), ...q(8, -11), ...q(8, 11), ...q(-8, 11))); L.fill(c ? '#e0284e' : '#2a1a34', E(x + i, y + j, 3.4), { line: 0 }); }
  L.ground(y, '#c87a9a', '#ffe0d0', ['#a85a80', '#fff0e4']); for (let r = 0; r < 5; r++) for (let q = -12; q < 13; q++) if ((q + r) % 2 === 0) { const y0 = y + 3 + r * r * 1.6 + r * 4, y1 = y + 3 + (r + 1) * (r + 1) * 1.6 + (r + 1) * 4, k0 = 1 + r * .2, k1 = 1.2 + r * .2; L.fill('#7a3a6a', P(x + q * 22 * k0, y0, x + (q + 1) * 22 * k0, y0, x + (q + 1) * 22 * k1, y1, x + q * 22 * k1, y1), { line: 0 }); } } };
FLOOR.court = p => { // bàn cờ hồng kem, viền giậu cây có hoa hồng đang sơn dở, tách trà và nấm
  const T = TILE / FT; disk(p, FR + 28, (u, v, d) => { const w = wob(Math.atan2(v, u) * 8 + 40, 5) * 8; return d > FR + 17 + w ? 0 : d > FR + 4 ? (blot(u, v, 7) > .5 ? '#3a8a5e' : '#2c6f50') : '#3a1a3e'; });
  disk(p, FR, (u, v, d, b) => { const i = Math.floor(u / T), j = Math.floor(v / T), a = u - i * T, c = v - j * T, dark = (i + j) & 1, n = blot(u, v, 22), e = a < 1 || c < 1; if (e) return dark ? '#a86a92' : '#c890a4'; if (a > T - 2 || c > T - 2) return dark ? '#95587f' : '#e0b8b8'; return dark ? n > .56 + b * .08 ? '#bd7fa4' : '#b47499' : n > .56 + b * .08 ? '#f8dccb' : '#f0cfc4'; });
  for (let i = 0; i < 60; i++) { const a = hsh(i + 5) * TAU, r = FR * .94 * Math.sqrt(hsh(i + 80)), x = Math.round(FC + Math.cos(a) * r), y = Math.round(FC + Math.sin(a) * r); p.row(i % 3 ? '#e88aa4' : '#fff4ec', x, y, 3, 2); }
  p.fill('#e88aa8', C(FC, FC + 30, FC - 32, FC - 2, FC - 27, FC - 25, FC - 9, FC - 27, FC, FC - 13, FC + 9, FC - 27, FC + 27, FC - 25, FC + 32, FC - 2), { flat: 1, line: 0 }); p.fill('#f8b8c8', C(FC, FC + 23, FC - 25, FC - 2, FC - 21, FC - 19, FC - 9, FC - 20, FC, FC - 6, FC + 9, FC - 20, FC + 21, FC - 19, FC + 25, FC - 2), { flat: 1, line: 0 });
  around(24, FR * .985, (x, y, a, i) => { x = Math.round(x); y = Math.round(y); if (i % 6 === 0) { p.fill('#fff4ec', C(x - 11, y - 6, x + 9, y - 6, x + 6, y + 6, x - 7, y + 6)); p.fill('#fff4ec', E(x + 11, y - 1, 4, 4)); p.fill('#b8703a', E(x - 1, y - 6, 8, 2.4), { line: 0 }); p.row('#e8315a', x - 8, y + 1, 14, 2); } else if (i % 6 === 3) { for (const [u, v, r] of [[-5, 0, 8], [7, 3, 6]]) { p.fill('#fff0dc', C(x + u - 3, y + v, x + u + 3, y + v, x + u + 4, y + v + 9, x + u - 4, y + v + 9)); p.fill(u < 0 ? '#e0284e' : '#5aa0e8', C(x + u - r, y + v + 1, x + u - r * .6, y + v - r * .8, x + u + r * .6, y + v - r * .8, x + u + r, y + v + 1)); p.dot('#ffffff', x + u - 3, y + v - 3, x + u - 2, y + v - 3, x + u + 2, y + v - 2, x + u + 3, y + v - 2); } } else { for (const [u, v, r] of [[-8, 2, 8], [0, -5, 9], [9, 2, 8]]) { p.fill('#2f7a54', E(x + u, y + v, r, r * .85)); p.fill('#5fb07a', E(x + u - 2, y + v - 3, r * .5, r * .35), { line: 0 }); } for (const [u, v] of [[-7, 0], [2, -6], [9, 3]]) p.fill((i + u) % 2 ? '#e0284e' : '#fff0f4', E(x + u, y + v, 3)); } }); };
