// Vũ khí đợt 58: Hot Sauce (phun lửa), Big Brolly (ô chặn đạn), Lucky Cards (bài ngẫu nhiên), Voodoo Doll (ghim con khoẻ nhất) và hai món hợp thể
const SUITS = ['cs', 'ch', 'cc', 'cd'];
const cardArt = (c, d) => [['#fff8ea', rr(-28, -40, 56, 80, 8), 7], [c, d, 0], [N, 'M-18 -30H-10M10 30H18', 5, c]];
Object.assign(ART, {
  sauce: [['#d8321e', 'M-44 -14H10C20 -14 22 -8 28 -8V8C22 8 20 14 10 14H-44C-50 14 -50 -14 -44 -14Z', 7], ['#5b9a4f', rr(28, -8, 16, 16, 3), 6], ['#ffd23f', rr(-34, -12, 28, 24, 2), 0], ['#d8321e', 'M-28 4C-26 -8 -14 -8 -12 -4C-14 4 -22 8 -28 4Z', 0], ['#ff8a6a', 'M-42 -9H6V-5H-42Z', 0]],
  brolly: [['#8a5a34', 'M-46 -4H6V4H-46Z', 5], [N, 'M-44 4C-46 16 -34 16 -34 8', 6, '#8a5a34'], ['#e8485a', 'M4 -44C34 -36 46 -14 46 0C46 14 34 36 4 44C10 32 8 24 2 22C10 12 10 6 4 0C10 -6 10 -12 2 -22C8 -24 10 -32 4 -44Z', 7], ['#fff3da', 'M12 -34C34 -22 40 -10 42 -3C28 -10 18 -16 8 -20C12 -24 13 -28 12 -34ZM12 34C34 22 40 10 42 3C28 10 18 16 8 20C12 24 13 28 12 34Z', 0]],
  cards: [['#fff8ea', 'M-40 -20L-8 -38L24 24L-8 42Z', 6], ['#fff8ea', rr(-20, -40, 42, 66, 6), 6], ['#fff8ea', 'M6 -32L40 -16L14 42L-18 26Z', 7], ['#e8313a', 'M12 18C-4 4 2 -8 12 0C16 -10 28 -6 22 8Z', 0]],
  cs: cardArt('#2a2438', 'M0 -22C14 -4 24 0 20 10C16 16 8 14 4 10L8 22H-8L-4 10C-8 14 -16 16 -20 10C-24 0 -14 -4 0 -22Z'), ch: cardArt('#e8313a', 'M0 20C-26 0 -20 -20 -8 -16C-2 -14 0 -8 0 -6C0 -8 2 -14 8 -16C20 -20 26 0 0 20Z'),
  cc: cardArt('#2a2438', 'M0 -22A9 9 0 0 1 8 -8A9 9 0 1 1 5 8L8 22H-8L-5 8A9 9 0 1 1 -8 -8A9 9 0 0 1 0 -22Z'), cd: cardArt('#e8313a', 'M0 -24L18 0L0 24L-18 0Z'),
  voodoo: [['#c89a5a', 'M-12 -10L-38 -18L-40 -6L-14 6L-20 38L-6 42L0 22L6 42L20 38L14 6L40 -6L38 -18L12 -10Z', 6], ['#d8b070', el(0, -24, 20), 6], ['#e8313a', 'M0 12C-14 2 -10 -8 -4 -6C0 -5 0 -2 0 -2C0 -2 0 -5 4 -6C10 -8 14 2 0 12Z', 0], [N, 'M-12 -30L-4 -22M-4 -30L-12 -22M4 -30L12 -22M12 -30L4 -22', 4, '#3a2418'], [N, 'M-6 -14H6', 4, '#3a2418'], [N, 'M14 4L36 26', 4, '#d8dce8'], ['#5fc6ff', el(38, 28, 6), 4]],
  poppers: [['#8a5a34', 'M-4 0H4V44H-4Z', 5], [N, 'M4 42C6 52 -10 52 -10 44', 6, '#8a5a34'], ['#ff7a2e', 'M-46 6C-44 -26 -20 -36 0 -36C20 -36 44 -26 46 6C38 -2 28 -2 22 6C16 -2 6 -2 0 6C-6 -2 -16 -2 -22 6C-28 -2 -38 -2 -46 6Z', 7], ['#ffd23f', 'M-22 4C-20 -16 -10 -30 0 -32C10 -30 20 -16 22 4C16 -4 6 -4 0 4C-6 -4 -16 -4 -22 4Z', 0], ['#e8313a', 'M0 -50C8 -42 8 -36 0 -34C-8 -36 -8 -42 0 -50Z', 4]],
  deadhand: [['#d8f0d0', rr(-42, -34, 34, 54, 5), 6], ['#d8f0d0', rr(-20, -42, 38, 60, 5), 6], ['#d8f0d0', rr(8, -34, 34, 54, 5), 6], ['#2a2438', 'M0 -34C10 -22 18 -18 14 -10C10 -6 6 -8 4 -10L6 -2H-6L-4 -10C-6 -8 -10 -6 -14 -10C-18 -18 -10 -22 0 -34Z', 0], ['#7fbf6a', 'M-30 20C-34 4 -24 2 -22 12C-20 0 -10 2 -10 12C-6 2 4 4 2 14C8 6 16 10 12 18C22 14 28 22 18 30C10 44 -22 48 -30 20Z', 7], ['#a8e090', 'M-22 22C-20 16 -10 18 -8 24Z', 0]],
  beaker: [['#e8f6ff', 'M-26 -42H26V-34H22V34Q22 44 12 44H-12Q-22 44 -22 34V-34H-26Z', 7], ['#7fd14a', 'M-17 -4H17V32Q17 39 10 39H-10Q-17 39 -17 32Z', 0], ['#ff7ac8', 'M-17 -4Q-8 -12 0 -4Q8 4 17 -4V10H-17Z', 0], ['#ffffff', el(-6, 22, 5), 0], ['#ffffff', el(7, 14, 3.5), 0], ['#ffffff', el(3, 29, 3), 0]],
  spritz: [['#ffb04a', 'M-34 -14H34L6 22V36H20V44H-20V36H-6V22Z', 7], ['#ff7a5a', 'M-22 -8H22L4 16H-4Z', 0], [N, 'M10 -10L22 -44', 5, '#8a5a34'], ['#e8485a', 'M2 -34C10 -50 34 -46 42 -28C30 -34 14 -36 2 -34Z', 5], ['#ffe15a', el(-28, -18, 9), 5]],
  popcorn: [['#e8313a', 'M-32 -8H32L24 44H-24Z', 7], ['#fff3da', 'M-18 -4H-6L-6 40H-14ZM8 -4H20L14 40H6Z', 0], ['#ffe9a0', 'M-36 -8C-46 -20 -34 -32 -24 -26C-24 -42 -4 -46 2 -34C10 -46 30 -40 26 -26C38 -32 46 -16 36 -8Z', 6], ['#ffffff', el(-22, -18, 5), 0], ['#ffffff', el(2, -26, 6), 0], ['#ffffff', el(24, -16, 5), 0]],
  lunch: [['#4a90d8', rr(-42, -18, 84, 54, 8), 7], ['#7ab8f0', rr(-36, -12, 72, 12, 4), 0], [N, 'M-16 -20V-32Q-16 -38 -10 -38H10Q16 -38 16 -32V-20', 7, '#3a2438'], ['#ffd23f', rr(-8, -4, 16, 12, 3), 5], ['#e8313a', 'M0 32C-14 22 -10 12 -4 14C0 15 0 18 0 18C0 18 0 15 4 14C10 12 14 22 0 32Z', 0]],
});
const strongest = (o, rg) => W.foes.filter(q => !q.dead && !(q.down > 0) && hyp(q.x - o.x, q.y - o.y) < rg + q.r).sort((a, b) => b.hp - a.hp);
function swat(x, y, r, a, half, back) { // xoá đạn địch trước mặt; back: đánh trả
  let n = 0; for (const b of W.bad) { if (b.t <= 0 || hyp(b.x - x, b.y - y) > r + b.r) continue; let z = Math.abs(Math.atan2(b.y - y, b.x - x) - a); if (z > Math.PI) z = TAU - z; if (z > half) continue; b.t = 0; n++; sparks(b.x, b.y, Math.atan2(b.y - y, b.x - x), 4, '#fff8ea', 260); if (back) { const c = Math.atan2(b.y - y, b.x - x); shot({ id: b.id || 'dan1', x: b.x, y: b.y, vx: Math.cos(c) * 460, vy: Math.sin(c) * 460, rot: c, t: .8, dmg: back.d, size: 24, r: 14, pierce: 1, o: back.op }); } }
  if (n) { tally('swat', n); if (!quiet('swat', .06)) tone(900, 1700, .08, 'triangle', .08); } return n;
}
function flames(x, y, a, half, l, n) { for (let i = 0; i < n && W.fx.length < 230; i++) { const b = a + rnd(-half, half), v = l * rnd(1.6, 2.6); W.fx.push({ k: 'dot', x: x + Math.cos(b) * 20, y: y + Math.sin(b) * 20, vx: Math.cos(b) * v, vy: Math.sin(b) * v, r: rnd(5, 11), t: rnd(.22, .4), c: pick(['#ff5a1f', '#ff8a2e', '#ffd23f']) }); } }
const suitShot = (go, op, d, a, more = {}) => { const k = pick(SUITS), s = go(k, 600, .62, { size: 30, r: 13, spin: 14, pierce: k === 'cd' ? 9 : 0, dmg: k === 'cs' ? d * 2 : d, ...more }, a); s.o = k === 'cc' ? { ...op, daze: 1 } : k === 'ch' ? { ...op, feed: .15 } : op; return s; };
const MORE = {
  sauce(c) { const { o, a, rg, d, op, up, x, y } = c, half = up ? .8 : .42; flames(x, y, a, half, rg, up ? 9 : 6); for (const q of W.foes) { const dx = q.x - o.x, dy = q.y - o.y, l = hyp(dx, dy) || 1; if (l > rg + q.r) continue; let z = Math.abs(Math.atan2(dy, dx) - a); if (z > Math.PI) z = TAU - z; if (z < half + q.r / l * .6) hurtFoe(q, d, dx / l * 40, dy / l * 40, op); } },
  brolly(c) { const { g, o, a, rg, d, op, up, mine } = c; g.swing = g.T = .2; if (mine) kick(a, 2.2); W.fx.push({ k: 'arc', x: o.x, y: o.y, r: rg, a, h: 1.2, t: .2, T: .2, c: '#ff9aa8c0' }); c.cone(1.2); swat(o.x, o.y, rg * 1.15, a, up ? 9 : 1.3, up && { d, op }); },
  cards(c) { const n = c.up ? 5 : 3; for (let i = 0; i < n; i++) suitShot(c.go, c.op, c.up ? c.d * .85 : c.d, c.a + (i - (n - 1) / 2) * .16); },
  voodoo(c) { const { o, rg, d, op, up, x, y } = c, L = strongest(o, rg), e = L[0]; if (!e) return; const pin = (q, m) => { W.fx.push({ k: 'zap', pts: [[x, y], [(x + q.x) / 2, (y + q.y) / 2 - 26], [q.x, q.y - 6]], x, y, t: .2, T: .2, c: '#ff6ab8' }); sparks(q.x, q.y, rnd(TAU), 4, '#ff9ad0', 220); hurtFoe(q, d * m, 0, 0, op); }; pin(e, 1); W.foes.filter(q => q !== e && !q.dead && !(q.down > 0) && hyp(q.x - e.x, q.y - e.y) < 230).sort((a, b) => hyp(a.x - e.x, a.y - e.y) - hyp(b.x - e.x, b.y - e.y)).slice(0, up ? 6 : 2).forEach(q => pin(q, .5)); },
  poppers(c) { const { g, o, rg, d, op, up, mine } = c; g.swing = g.T = .36; if (mine) jolt(2.5); ring(o.x, o.y, rg, '#ff8a2e', .34); flames(o.x, o.y, 0, Math.PI, rg, 22); for (const q of W.foes) { const l = hyp(q.x - o.x, q.y - o.y) || 1; if (l < rg + q.r) hurtFoe(q, d, (q.x - o.x) / l * 260, (q.y - o.y) / l * 260, op); } swat(o.x, o.y, rg * 1.2, 0, 9, { d: d * .7, op }); if (up) for (let i = 0; i < 6 && W.zones.length < 40; i++) W.zones.push({ x: o.x + Math.cos(i / 6 * TAU) * rg * .8, y: o.y + Math.sin(i / 6 * TAU) * rg * .8, r: 44, t: 1.3, tick: .2, dmg: d * .12, fx: 1, w: 'poppers', st: op.st, q: op.q, qv: op.qv }); },
  deadhand(c) { const n = c.up ? 8 : 5; for (let i = 0; i < n; i++) { const s = suitShot(c.go, c.op, c.d, c.a + (i - (n - 1) / 2) * .4, { home: 1, v: 560, bites: 2, kb: .05, size: 34 }); s.t = 2.2; s.pierce = 0; } },
};

// Vũ khí để đồ lại trên sân: Rice to Meet You (bánh chưng dính), Tiki Turret (tượng bắn lửa), Cartoon Anvil (đe rơi từ trời), Yo-Yo, và hai món hợp thể.
Object.assign(ART, {
  sticky: [['#3f8a3a', 'M-40 -36H40V40H-40Z', 7], ['#5fb050', 'M-34 -30H34V-8H-34Z', 0], ['#7ac868', 'M-34 -30H34V-24H-34Z', 0], [N, 'M-14 -38V40M14 -38V40M-40 -12H40M-40 16H40', 6, '#f0dca0'], ['#e8313a', 'M0 -50C10 -50 12 -40 4 -36H-4C-12 -40 -10 -50 0 -50Z', 4], [INK, el(-12, 2, 4.5, 6), 0], [INK, el(12, 2, 4.5, 6), 0], ['#ffffff', el(-11, 0, 1.6), 0], ['#ffffff', el(13, 0, 1.6), 0]],
  tiki: [['#8a5230', 'M-24 -34H24V44H-24Z', 7], ['#b87440', 'M-18 -30H-6V40H-18Z', 0], ['#ff7a2e', 'M-26 -34C-34 -50 -18 -46 -14 -56C-6 -48 2 -58 8 -48C16 -56 26 -46 26 -34Z', 5], ['#ffd23f', 'M-12 -36C-12 -44 -2 -44 0 -48C6 -42 14 -44 12 -36Z', 0], ['#fff3da', el(-10, -14, 8, 9), 5], ['#fff3da', el(10, -14, 8, 9), 5], [INK, el(-8, -13, 3.4), 0], [INK, el(12, -13, 3.4), 0], ['#e8313a', 'M-16 6H16V28H-16Z', 5], ['#fff8ea', 'M-13 8H-5V15H-13ZM-2 8H5V15H-2ZM7 8H14V15H7ZM-9 20H-1V27H-9ZM3 20H11V27H3Z', 0], ['#3ad0a0', 'M-24 34H24V39H-24Z', 0]],
  anvil: [['#4a5066', 'M-46 -24H38C46 -24 48 -14 40 -8C28 -2 18 0 18 10C18 18 28 20 30 34H-30C-28 20 -18 18 -18 10C-18 0 -34 -4 -46 -24Z', 7], ['#8a92ac', 'M-40 -20H38V-13H-34Z', 0], ['#6a7088', 'M-12 4H-4V30H-20C-18 20 -12 18 -12 4Z', 0], ['#ffffff', 'M-10 -10H14V-2H-10Z', 0], ['#e8313a', 'M-6 -8H10V-4H-6Z', 0]],
  yoyo: [[N, 'M0 -44C-14 -52 18 -56 6 -40', 4, '#fff3da'], ['#e8313a', el(0, 2, 36), 7], ['#ffd23f', el(0, 2, 24), 4], ['#3a7ae0', star(5, 9, 20, 0, 2), 0], ['#ff9a8a', 'M-26 -10Q-20 -26 -6 -28L-4 -23Q-16 -20 -21 -8Z', 0], ['#ffffff', el(0, 2, 5), 0]],
  acme: [['#e8313a', 'M-46 -4L0 -22L46 -4V38H-46Z', 7], ['#c8202a', 'M-46 -4H46V8H-46Z', 0], ['#fff3da', 'M-30 14H30V32H-30Z', 4], [INK, 'M-22 28L-16 18L-10 28ZM-6 18H4V22H-2V24H4V28H-6ZM8 18H12L15 23L18 18H22V28H18V24L15 27L12 24V28H8Z', 0], ['#4a5066', 'M-26 -40H22C28 -40 28 -32 20 -30C12 -28 10 -24 10 -16H-12C-12 -26 -22 -28 -26 -40Z', 5], ['#8a92ac', 'M-22 -37H20V-33H-20Z', 0]],
  tikitaka: [['#6a3a5a', 'M-20 -30H20V44H-20Z', 7], ['#9a5a80', 'M-15 -26H-5V40H-15Z', 0], ['#8ff06a', 'M-22 -30C-30 -46 -14 -42 -10 -52C-4 -44 4 -54 8 -44C16 -50 24 -42 22 -30Z', 5], ['#fff3da', el(-8, -12, 7, 8), 5], ['#fff3da', el(9, -12, 7, 8), 5], [INK, el(-7, -11, 3), 0], [INK, el(10, -11, 3), 0], ['#ffd23f', 'M-13 6H13V24H-13Z', 5], [INK, 'M-9 13H9V17H-9Z', 0], ['#e8313a', el(-36, 10, 11), 5], ['#ffd23f', el(-36, 10, 5), 0], ['#3a7ae0', el(36, -4, 11), 5], ['#ffd23f', el(36, -4, 5), 0], [N, 'M-25 10H-20M20 -2H25', 4, '#fff3da']],
});
const toy = q => { const L = W.toys ||= []; if (L.length < 60) L.push(q); return q; };
const toyMine = (x, y, d, op, w, up) => { const o = { x, y }; keep(o, 24); const L = (W.toys || []).filter(t => t.k === 'mine'); if (L.length >= 16) L[0].t = 0; toy({ k: 'mine', ...o, t: 11, arm: .3, d, op, up, id: w === 'acme' ? 'acme' : 'sticky' }); };
const toyBlast = q => { const r = 74 * area(); boom(q.x, q.y, r, q.d, { ...q.op, big: 1 }); puff(q.x, q.y, '#7ac868', 8); for (const e of foesIn(r, q.x, q.y)) { afflict(e, 'slow'); if (q.up && !e.f.boss) { e.ice = Math.max(e.ice, e.f.elite ? .4 : 1); e.star = 1; } } };
const dropAnvil = (e, d, op, r, more = {}) => toy({ k: 'anvil', x: e.x + (Math.random() - .5) * 8, y: e.y, t: .55, T: .55, r, d, op, ...more });
const throwYo = (o, a, rg, d, op, turn, T = 1.05) => toy({ k: 'yoyo', o, a, rg, d, op, turn, t: T, T, tick: 0, x: o.x, y: o.y });
Object.assign(MORE, {
  sticky(c) { const p = c.o, near = Math.min(120, hyp(c.e.x - p.x, c.e.y - p.y) * .6), n = c.up ? 2 : 1; for (let i = 0; i < n; i++) { const b = c.a + rnd(-.5, .5) + (i ? rnd(1.2, 2.2) * (Math.random() < .5 ? 1 : -1) : 0); toyMine(p.x + Math.cos(b) * near, p.y + 10 + Math.sin(b) * near, c.d, c.op, 'sticky', c.up); } },
  tiki(c) { const L = (W.toys || []).filter(t => t.k === 'tiki'); if (L.length >= 5) L[0].t = 0; const q = { x: c.o.x + Math.cos(c.a) * 64, y: c.o.y + Math.sin(c.a) * 64 }; keep(q, 30); toy({ k: 'tiki', ...q, t: 6, cd: .25, rg: c.rg, d: c.d, op: c.op, up: c.up, id: 'tiki' }); },
  anvil(c) { const L = foesIn(c.rg, c.o.x, c.o.y).slice(0, 9), S = L.map(e => [e, L.filter(q => hyp(q.x - e.x, q.y - e.y) < 90).length]).sort((a, b) => b[1] - a[1]); for (let i = 0; i < (c.up ? 3 : 1) && S.length; i++) { const e = S[i % S.length][0]; dropAnvil(i < S.length ? e : { x: e.x + rnd(-90, 90), y: e.y + rnd(-90, 90) }, c.up ? c.d * .55 : c.d, c.op, 76 * area()); } },
  yoyo(c) { c.g.away = 1; throwYo(c.o, c.a, Math.min(c.rg, hyp(c.e.x - c.o.x, c.e.y - c.o.y) + 14), c.d, c.op, c.up ? TAU : 2.1, 1.05); },
  acme(c) { const L = foesIn(c.rg, c.o.x, c.o.y).slice(0, 9), S = L.map(e => [e, L.filter(q => hyp(q.x - e.x, q.y - e.y) < 100).length]).sort((a, b) => b[1] - a[1]); if (S[0]) dropAnvil(S[0][0], c.d, c.op, 98 * area(), { mines: c.up ? 8 : 5 }); },
  tikitaka(c) { const L = (W.toys || []).filter(t => t.k === 'tiki'); if (L.length >= 5) L[0].t = 0; const q = { x: c.o.x + Math.cos(c.a) * 64, y: c.o.y + Math.sin(c.a) * 64 }; keep(q, 30); toy({ k: 'tiki', ...q, t: 6, cd: .25, rg: 250, d: c.d, op: c.op, yo: c.up ? 5 : 3, id: 'tikitaka' }); },
});
function stepToys(dt) {
  const L = W.toys; if (!L?.length) return; if (W.over) { W.toys = []; return; }
  for (const q of L) {
    q.t -= dt;
    if (q.k === 'mine') { q.arm -= dt; if (q.arm <= 0 && W.foes.some(e => !e.dead && !(e.down > 0) && !(e.air > 0) && !e.pal && hyp(e.x - q.x, e.y - q.y) < e.r + 26)) q.t = 0; if (q.t <= 0) toyBlast(q); }
    else if (q.k === 'anvil') { if (q.t <= 0) { boom(q.x, q.y, q.r, q.d, { ...q.op, big: 1 }); jolt(6); if (!quiet('clank', .08)) { tone(1250, 1180, .22, 'square', .035); tone(330, 90, .16, 'triangle', .12); } q.rest = 1; W.fx.push({ k: 'slit', x: q.x, y: q.y, a: 0, r: q.r, c: '#d8dcf0', t: .14, T: .14 }); for (let i = 0; i < (q.mines || 0); i++) { const a = i / q.mines * TAU, l = i % 2 ? 128 : 92; toyMine(q.x + Math.cos(a) * l, q.y + Math.sin(a) * l, q.d * .42, q.op, 'sticky', 0); } } }
    else if (q.k === 'tiki') {
      if ((q.cd -= dt) > 0) continue; const near = foesIn(q.rg, q.x, q.y); if (!near.length) { q.cd = .1; continue; } q.hop = .16;
      if (q.yo) { q.cd = 1.15; for (let i = 0; i < q.yo; i++) { const e = near[i % near.length], a = Math.atan2(e.y - q.y, e.x - q.x) + (i >= near.length ? i * 1.3 : 0); throwYo(q, a, Math.min(210, hyp(e.x - q.x, e.y - q.y) + 26), q.d, q.op, 1.3, .9); } }
      else { q.cd = .72; for (const e of near.slice(0, q.up ? 2 : 1)) { const a = Math.atan2(e.y - q.y + 18, e.x - q.x); shot({ id: 'hoama', x: q.x, y: q.y - 18, vx: Math.cos(a) * 430, vy: Math.sin(a) * 430, rot: a, t: .8, dmg: q.d, size: 28, r: 14, o: q.op }); } }
    }
    else if (q.k === 'yoyo') {
      const u = 1 - q.t / q.T, out = u < .2 ? u / .2 : u > .8 ? (1 - u) / .2 : 1, b = q.a + (clamp((u - .2) / .6, 0, 1) - (q.turn > 6 ? 0 : .5)) * q.turn * (Math.cos(q.a) < 0 ? -1 : 1); q.x = q.o.x + Math.cos(b) * q.rg * out; q.y = q.o.y + Math.sin(b) * q.rg * out;
      if ((q.tick -= dt) <= 0) { q.tick = .12; for (const e of foesIn(24, q.x, q.y)) { const l = hyp(e.x - q.x, e.y - q.y) || 1; hurtFoe(e, q.d, (e.x - q.x) / l * 60, (e.y - q.y) / l * 60, q.op); } }
    }
  }
  for (const q of L.slice()) if (CRAFT[q.k]) CRAFT[q.k](q, dt);
  for (const q of L) if (q.k === 'tiki' && q.t <= 0) puff(q.x, q.y, '#b87440', 8); W.toys = W.toys.filter(q => q.t > 0);
}
function drawToys() { // bánh và tượng nằm dưới chân, đe và yo-yo vẽ sau
  for (const q of W.toys || []) {
    CRAFT_LOW[q.k]?.(q);
    if (q.k === 'mine') { const b = q.arm > 0 ? 1 + q.arm : 1, blink = q.t < 2 && Math.floor(q.t * 8) % 2; if (blink) continue; shadow(q.x, q.y + 13, 15); put('sticky', 30 * b, q.x, q.y, {}); }
    if (q.k === 'tiki') { q.hop = Math.max(0, (q.hop || 0) - 1 / 60); shadow(q.x, q.y + 24, 20); put(q.id, 54, q.x, q.y - (q.hop > 0 ? 6 : 0), { a: q.t < .6 ? q.t / .6 : 1 }); }
    if (q.k === 'anvil') { const u = 1 - q.t / q.T; cx.globalAlpha = .25 + u * .3; cx.fillStyle = INK; cx.beginPath(); cx.ellipse(q.x, q.y + 8, q.r * .75 * u + 8, (q.r * .75 * u + 8) * .5, 0, 0, TAU); cx.fill(); cx.globalAlpha = 1; }
  }
}
function drawToysTop() {
  for (const q of W.toys || []) {
    CRAFT_TOP[q.k]?.(q);
    if (q.k === 'anvil') { const u = q.t / q.T; put('anvil', q.mines ? 78 : 60, q.x, q.y - 12 - u * u * 420, { rot: u * .5 }); }
    if (q.k === 'yoyo') { const o = q.o, y0 = o.y - (o.k === 'tiki' ? 12 : 0); cx.strokeStyle = INK; cx.lineWidth = 5; cx.beginPath(); cx.moveTo(o.x, y0); cx.lineTo(q.x, q.y); cx.stroke(); cx.strokeStyle = '#fff3da'; cx.lineWidth = 2.4; cx.stroke(); put('yoyo', 36, q.x, q.y, { rot: W.time * 22 }); }
  }
}

// Bốn vũ khí và hai món hợp thể: cần câu quật quái, búp bê lồng nhau, bút lông vẽ tường mực, kéo xén; mực khổng lồ và dây người giấy.
Object.assign(ART, {
  reel: [[N, 'M-40 40Q-10 -10 34 -44', 9, '#8a5a34'], [N, 'M-38 37Q-10 -10 33 -42', 3, '#d8a860'], [N, 'M34 -44Q46 -10 34 20', 3, '#fff3da'], [N, 'M34 18V32Q34 42 24 40Q18 38 20 30', 5, '#c8ccd8'], ['#e8413a', el(-18, 12, 11), 5], ['#ffd23f', el(-18, 12, 4), 0], ['#e8413a', el(38, 0, 6), 4], ['#ffffff', el(38, -3, 3), 0]],
  stack: [['#e0402e', 'M0 -50C22 -50 24 -30 20 -16C38 -4 38 30 26 44H-26C-38 30 -38 -4 -20 -16C-24 -30 -22 -50 0 -50Z', 7], ['#ffd8b8', el(0, -26, 13), 5], [INK, el(-5, -27, 2.4), 0], [INK, el(5, -27, 2.4), 0], ['#f08a72', 'M-5 -21H5V-18H-5Z', 0], ['#ffd23f', 'M-28 4Q0 14 28 4V12Q0 22 -28 12Z', 0], ['#ffffff', el(0, 28, 11), 4], ['#e0402e', star(5, 8, 4, 0, 28), 0]],
  ink: [['#c88a4a', 'M24 -50L34 -42L2 0L-10 -8Z', 6], ['#f0c07a', 'M25 -45L29 -42L0 -6L-4 -9Z', 0], ['#c8303a', 'M-10 -8L2 0L-6 12L-18 2Z', 5], ['#fff3da', 'M-18 2L-6 12L-14 26L-32 14Z', 5], [INK, 'M-32 14L-14 26Q-22 46 -46 46Q-38 34 -32 14Z', 4], ['#4a4a78', 'M-30 22L-24 26Q-30 38 -38 41Q-32 32 -30 22Z', 0]],
  snip: [['#d8e4f0', 'M-4 -8L46 30Q44 40 34 36L-12 4Z', 6], ['#a8b8cc', 'M-4 8L46 -30Q44 -40 34 -36L-12 -4Z', 6], ['#5a6078', el(-6, 0, 5), 3], [N, 'M-12 -6Q-20 -10 -22 -14', 9, '#e8413a'], [N, 'M-12 6Q-20 10 -22 14', 9, '#e8413a'], [N, el(-34, -19, 10, 11), 8, '#e8413a'], [N, el(-34, 19, 10, 11), 8, '#e8413a']],
  squid: [['#d84a6a', 'M0 -52L26 -22Q24 8 16 16H-16Q-24 8 -26 -22Z', 7], ['#f08aa0', 'M-4 -40L-18 -22Q-18 0 -12 8H-6Q-12 -20 -4 -40Z', 0], ['#fff3da', el(-9, -2, 7), 4], ['#fff3da', el(9, -2, 7), 4], [INK, el(-8, -1, 3.4), 0], [INK, el(10, -1, 3.4), 0], [N, 'M-14 16Q-34 22 -30 42M-5 18Q-14 32 -10 46M5 18Q14 32 10 46M14 16Q34 22 30 42', 10, INK], [N, 'M-14 16Q-34 22 -30 42M-5 18Q-14 32 -10 46M5 18Q14 32 10 46M14 16Q34 22 30 42', 5, '#e8637e']],
  paperjam: [['#fff8ea', 'M-46 -2H46V8H-46Z', 4], ...[-30, 0, 30].flatMap(x => [['#fff8ea', `M${x - 5} -14H${x + 5}V0L${x + 14} 30H${x + 6}V44H${x + 1}V30H${x - 1}V44H${x - 6}V30H${x - 14}L${x - 5} 0Z`, 4], ['#fff8ea', el(x, -24, 11), 4], [INK, el(x - 4, -25, 1.8), 0], [INK, el(x + 4, -25, 1.8), 0], ['#e8637e', `M${x - 3} -20H${x + 3}V-18H${x - 3}Z`, 0]])],
  tenta: [['#d84a6a', 'M-14 48Q-24 10 -8 -14Q4 -34 26 -30Q36 -26 30 -18Q14 -18 10 -4Q4 16 16 48Z', 7], ['#f8b0c0', el(4, -10, 5), 0], ['#f8b0c0', el(0, 8, 5), 0], ['#f8b0c0', el(2, 26, 5), 0], ['#f8b0c0', el(16, -23, 4), 0]],
});
Object.assign(POSE, { reel: 'throw', stack: 'throw', ink: 'slash', snip: 'thrust', squid: 'cast', paperjam: 'cast' });
Object.assign(FIRE, {
  reel: () => { noise(700, 2200, .28, .14, 3); tone(900, 1300, .1, 'square', .02); }, stack: () => { tone(260, 420, .12, 'triangle', .08); noise(500, 900, .08, .12, 2); }, ink: () => { noise(1400, 500, .24, .16, 1.2); tone(220, 160, .1, 'sine', .05); },
  snip: () => { noise(5200, 7500, .05, .2, 4); setTimeout(() => ac && noise(6200, 3800, .05, .2, 4), 70); }, squid: () => { tone(90, 160, .4, 'sawtooth', .04); noise(300, 700, .35, .2, 1); }, paperjam: () => { noise(2600, 4200, .3, .16, 2); tone(660, 880, .14, 'triangle', .04); },
});
const crowdIn = (o, rg, r) => { let b = null, n = 0; for (const e of foesIn(rg, o.x, o.y).slice(0, 14)) { const q = foesIn(r, e.x, e.y).length + (e.f.boss ? 4 : 0); if (q > n) { n = q; b = e; } } return b; };
const doll = (x0, y0, x1, y1, n, d, op, up) => { const e = { x: x1, y: y1 }; keep(e, 20); const T = .3 + .08 * n; toy({ k: 'doll', x: x0, y: y0, x0, y0, x1: e.x, y1: e.y, n, d, op, up, t: T, T }); };
const cutLow = (e, u, op) => { if (e.dead || e.f.boss || !(e.hp < e.hp0 * (e.f.elite ? u / 2 : u))) return; say(e.x, e.y - e.r - 8, 'Snip!', '#fff', 1); W.fx.push({ k: 'slit', x: e.x, y: e.y, a: -.6, r: 70, c: '#fff', t: .16, T: .16 }); hurtFoe(e, e.hp + 1, 0, 0, { ...op, dot: 1 }); };
Object.assign(MORE, {
  reel(c) { // móc được con thường thì quay vòng vòng làm chuỳ, con to quá thì giật một phát
    const held = new Set((W.toys || []).filter(q => q.k === 'reel').map(q => q.e)), L = foesIn(c.rg, c.o.x, c.o.y).filter(e => !held.has(e) && !(e.air > 0)); c.g.away = .5; let n = 0;
    for (const e of L) { if (n >= (c.up ? 2 : 1)) break; if (e.f.boss || e.f.elite || e.f.prize || e.guard > 0 || e.bub > 0) { if (n || L.some(q => !q.f.boss && !q.f.elite)) continue; W.fx.push({ k: 'zap', pts: [[c.o.x, c.o.y - 10], [e.x, e.y]], x: c.x, y: c.y, t: .12, T: .12 }); hurtFoe(e, c.d * 2, 0, 0, c.op); break; } n++; const T = c.up ? 1.5 : 1.05; toy({ k: 'reel', o: c.o, e, a: Math.atan2(e.y - c.o.y, e.x - c.o.x), l: hyp(e.x - c.o.x, e.y - c.o.y), d: c.d, op: c.op, t: T, T, hit: new Map(), x: e.x, y: e.y, m: n === 2 ? -1 : 1 }); }
  },
  stack(c) { doll(c.x, c.y, c.e.x, c.e.y, 2, c.d, c.op, c.up); },
  ink(c) { const l = Math.min(c.rg, hyp(c.e.x - c.o.x, c.e.y - c.o.y)) * .85, x = c.o.x + Math.cos(c.a) * l, y = c.o.y + Math.sin(c.a) * l; for (const b of c.up ? [-.78, .78] : [rnd(-.25, .25)]) toy({ k: 'ink', x, y, a: c.a + Math.PI / 2 + b, h: 95 * area(), d: c.d, op: c.op, t: 2.8, T: 2.8, tick: 0, s: rnd(9) }); },
  snip(c) { const g = c.g, u = c.up ? .35 : .2; g.swing = g.T = .16; if (c.mine) kick(c.a, 1.6); W.fx.push({ k: 'arc', x: c.o.x, y: c.o.y, r: c.rg, a: c.a, h: .62, t: .14, T: .14 }); c.cone(.62); for (const e of foesIn(c.rg, c.o.x, c.o.y)) { let z = Math.abs(Math.atan2(e.y - c.o.y, e.x - c.o.x) - c.a); if (z > Math.PI) z = TAU - z; if (z < .62 || hyp(e.x - c.o.x, e.y - c.o.y) < e.r + 24) cutLow(e, u, c.op); } },
  squid(c) { const e = crowdIn(c.o, c.rg, 120) || c.e, L = (W.toys || []).filter(q => q.k === 'squid'); if (L.length >= 2) L[0].t = 0; toy({ k: 'squid', x: e.x, y: e.y, r: 135 * area(), d: c.d, op: c.op, t: c.up ? 5 : 3.2, tick: .3, n: c.up ? 4 : 3, slaps: [] }); ring(e.x, e.y, 135, '#2a2a4a', .4); },
  paperjam(c) { for (const b of c.up ? [0, Math.PI] : [0]) toy({ k: 'chain', x: c.o.x + Math.cos(c.a + b) * 30, y: c.o.y + Math.sin(c.a + b) * 30, a: c.a + b, h: 150 * area(), d: c.d, op: c.op, t: 1.5, T: 1.5, hit: new Set() }); },
});
const CRAFT = {
  reel(q, dt) {
    const e = q.e, o = q.o; if (e.dead || e.pal || e.down > 0) { q.t = 0; return; } const u = 1 - q.t / q.T; q.a += dt * 9 * q.m * Math.min(1, .35 + u * 3); q.l += (Math.min(125, 95 + e.r) - q.l) * Math.min(1, dt * 9); e.x = o.x + Math.cos(q.a) * q.l; e.y = o.y + Math.sin(q.a) * q.l; keep(e, e.r); e.kx = e.ky = 0; e.ice = Math.max(e.ice || 0, .12); e.star = 0; e.st = 0; q.x = e.x; q.y = e.y;
    for (const f of foesIn(e.r + 8, e.x, e.y)) { if (f === e || q.hit.get(f) > W.time) continue; q.hit.set(f, W.time + .4); const b = Math.atan2(f.y - o.y, f.x - o.x); hurtFoe(f, q.d, Math.cos(b) * 300, Math.sin(b) * 300, { ...q.op, big: 1 }); hurtFoe(e, q.d * .3, 0, 0, { ...q.op, dot: 1 }); if (e.dead) { q.t = 0; return; } }
    if (q.t <= 0) { const b = q.a + q.m * .9; e.ice = 0; hurtFoe(e, q.d * 1.5, Math.cos(b) * 950, Math.sin(b) * 950, q.op); }
  },
  doll(q) {
    const u = 1 - Math.max(0, q.t) / q.T; q.x = q.x0 + (q.x1 - q.x0) * u; q.y = q.y0 + (q.y1 - q.y0) * u; if (q.t > 0) return; const R0 = [46, 58, 72][q.n] * area(); boom(q.x, q.y, R0, q.d * [.42, .62, 1][q.n], { ...q.op, big: 1 }); if (!q.n) return;
    const L = foesIn(170, q.x, q.y).sort(() => Math.random() - .5), a0 = rnd(TAU), m = q.up ? 3 : 2; for (let i = 0; i < m; i++) { const a = a0 + i / m * TAU, e = L[i]; doll(q.x, q.y, e ? e.x : q.x + Math.cos(a) * 95, e ? e.y : q.y + Math.sin(a) * 95, q.n - 1, q.d, q.op, 0); }
  },
  ink(q, dt) { if ((q.tick -= dt) > 0) return; q.tick = .35; const c = Math.cos(q.a), s = Math.sin(q.a); for (const e of foesIn(q.h + 20, q.x, q.y)) { const u = (e.x - q.x) * c + (e.y - q.y) * s, v = Math.abs((e.y - q.y) * c - (e.x - q.x) * s); if (Math.abs(u) < q.h + e.r * .5 && v < e.r + 15) { afflict(e, 'slow'); hurtFoe(e, q.d, 0, 0, { ...q.op, c: '#8a8ac8' }); } } },
  squid(q, dt) {
    for (const s of q.slaps) s.t -= dt; q.slaps = q.slaps.filter(s => s.t > 0); for (const e of foesIn(q.r * 1.25, q.x, q.y)) if (!e.f.boss && !e.f.elite) { const l = hyp(q.x - e.x, q.y - e.y) || 1; if (l > 34) { e.x += (q.x - e.x) / l * 55 * dt; e.y += (q.y - e.y) / l * 55 * dt; } }
    if ((q.tick -= dt) > 0) return; q.tick = .42; const L = foesIn(q.r, q.x, q.y).sort(() => Math.random() - .5).slice(0, q.n); for (const e of L) { q.slaps.push({ x: e.x, y: e.y, t: .3, f: e.x < q.x ? -1 : 1 }); for (const f of foesIn(24, e.x, e.y)) { afflict(f, 'slow'); hurtFoe(f, q.d, 0, 40, { ...q.op, big: 1 }); } } if (L.length) { jolt(3); if (!quiet('slap', .1)) noise(700, 200, .1, .2, 1); }
  },
  chain(q, dt) { const c = Math.cos(q.a), s = Math.sin(q.a); q.x += c * 290 * dt; q.y += s * 290 * dt; for (const e of foesIn(q.h + 24, q.x, q.y)) { if (q.hit.has(e)) continue; const u = -(e.x - q.x) * s + (e.y - q.y) * c, v = Math.abs((e.x - q.x) * c + (e.y - q.y) * s); if (Math.abs(u) < q.h + e.r * .6 && v < e.r + 20) { q.hit.add(e); hurtFoe(e, q.d, c * 420, s * 420, q.op); cutLow(e, .2, q.op); } } if (hyp(q.x, q.y) > R + 60) q.t = 0; },
};
const CRAFT_LOW = { // nằm dưới chân
  ink(q) { const c = Math.cos(q.a), s = Math.sin(q.a), g = Math.min(1, (q.T - q.t) * 6), n = 12; cx.globalAlpha = Math.min(1, q.t * 2) * .88; cx.fillStyle = '#1a1830'; cx.beginPath(); for (let i = 0; i <= n * 2 + 1; i++) { const up = i <= n, j = up ? i : n * 2 + 1 - i, u = -1 + 2 * j / n * g, w = (17 - Math.abs(u) * 6 + Math.sin(j * 2.3 + q.s) * 4) * (up ? 1 : -1) * (j === n ? .35 : 1); cx.lineTo(q.x + c * q.h * u - s * w, q.y + s * q.h * u + c * w); } cx.fill(); cx.fillStyle = '#5a58a0'; for (let i = 0; i < 4; i++) { const u = -.7 + i * .45; if (u < -1 + 2 * g) cx.fillRect(q.x + c * q.h * u - 7, q.y + s * q.h * u - 6, 12, 3); } cx.globalAlpha = 1; },
  squid(q) { const a = Math.min(1, q.t * 2); cx.globalAlpha = .5 * a; cx.fillStyle = '#1a1830'; cx.beginPath(); for (let i = 0; i <= 26; i++) { const b = i / 26 * TAU, r = q.r * (1 + Math.sin(b * 6 + q.x) * .06); cx.lineTo(q.x + Math.cos(b) * r, q.y + Math.sin(b) * r * .8); } cx.fill(); cx.globalAlpha = 1; },
};
const CRAFT_TOP = {
  reel(q) { const y = q.o.y - 14; cx.strokeStyle = INK; cx.lineWidth = 5; cx.beginPath(); cx.moveTo(q.o.x, y); cx.lineTo(q.e.x, q.e.y); cx.stroke(); cx.strokeStyle = '#fff3da'; cx.lineWidth = 2.2; cx.stroke(); put('reel', 40, q.o.x + Math.cos(q.a) * 20, y + Math.sin(q.a) * 14, { rot: q.a + .8 }); },
  doll(q) { const u = 1 - Math.max(0, q.t) / q.T, h = Math.sin(u * Math.PI) * (34 + 22 * q.n); shadow(q.x, q.y + 10, 9 + q.n * 3); put('stack', [22, 30, 42][q.n], q.x, q.y - h, { rot: W.time * 9 }); },
  squid(q) { const b = calm ? 0 : Math.sin(W.time * 7) * 3, a = Math.min(1, q.t * 3); put('squid', 74, q.x, q.y - 12 + b, { a }); for (const s of q.slaps) { const u = s.t / .3; put('tenta', 62, s.x - s.f * 16, s.y - 18 - Math.sin(u * Math.PI) * 14, { flip: s.f, rot: (1 - u) * .5 * s.f, a: Math.min(1, u * 3) }); } },
  chain(q) { const c = Math.cos(q.a), s = Math.sin(q.a), n = Math.max(3, Math.round(q.h / 26)), al = Math.min(1, q.t * 3); cx.globalAlpha = al; cx.strokeStyle = INK; cx.lineWidth = 8; cx.beginPath(); cx.moveTo(q.x + s * q.h, q.y - c * q.h); cx.lineTo(q.x - s * q.h, q.y + c * q.h); cx.stroke(); cx.strokeStyle = '#fff8ea'; cx.lineWidth = 4; cx.stroke(); cx.globalAlpha = 1; for (let i = -n; i <= n; i += 2) { const u = i / n * (q.h - 14); put('pdoll', 40, q.x - s * u, q.y + c * u - (calm ? 0 : Math.abs(Math.sin(W.time * 10 + i)) * 6), { a: al }); } },
};
ART.pdoll = [['#fff8ea', 'M-8 -10H8V2L20 32H8V46H2V32H-2V46H-8V32H-20L-8 2Z', 6], ['#fff8ea', el(0, -24, 16), 6], [INK, el(-6, -25, 2.6), 0], [INK, el(6, -25, 2.6), 0], ['#e8637e', 'M-4 -18H4V-15H-4Z', 0], ['#c8d8e8', 'M-6 4H6V8H-6Z', 0]];
STARTERS.rip = ['riu', 'no', 'reel']; STARTERS.midas = ['chakram', 'cards', 'snip'];
Object.assign(ART, { // sáu món đồ
  domino: [['#fff8ea', 'M-40 -34L-14 -42L6 28L-20 36Z', 7], [N, 'M-28 -4L-6 -11', 4, INK], [INK, el(-27, -24, 4), 0], [INK, el(-17, -27, 4), 0], [INK, el(-14, 12, 4), 0], ['#ffffff', 'M8 -30H38V42H8Z', 7], [N, 'M12 6H34', 4, INK], [INK, el(23, -12, 4.5), 0], [INK, el(16, 17, 4), 0], [INK, el(30, 31, 4), 0], ['#e8413a', el(23, 24, 4), 0]],
  lixi: [['#d8262c', 'M-28 -44H28V44H-28Z', 7], ['#f04a44', 'M-28 -44H28L0 -16Z', 5], ['#ffd23f', el(0, 10, 17), 5], ['#d8262c', 'M-6 4H6V16H-6Z', 0], ['#ffd23f', 'M-22 34H22V38H-22Z', 0]],
  dream: [[N, el(0, -14, 27), 12, INK], [N, el(0, -14, 27), 6, '#b8703a'], [N, 'M0 -40L16 8L-25 -22H25L-16 8Z', 3, '#fff3da'], ['#38b6e8', el(0, -14, 5), 3], [N, 'M-20 8V20M0 14V24M20 8V20', 4, '#b8703a'], ['#ff8a6e', 'M-20 16Q-28 30 -20 44Q-12 30 -20 16Z', 4], ['#8fe06a', 'M0 20Q-8 34 0 48Q8 34 0 20Z', 4], ['#ffd23f', 'M20 16Q12 30 20 44Q28 30 20 16Z', 4]],
  medal: [['#3a7ae0', 'M-26 -48H-8L8 -6L-6 0Z', 6], ['#e8413a', 'M26 -48H8L-8 -6L6 0Z', 6], ['#ffc21f', el(0, 18, 27), 7], ['#ffe58a', el(0, 18, 18), 0], ['#d8860f', 'M-10 24L-2 6H8L4 16H12L-2 32L0 22Z', 0]],
  dough: [['#a8d8e8', 'M-32 -20H32V34Q32 44 22 44H-22Q-32 44 -32 34Z', 7], ['#f4dcae', 'M-27 -6Q-12 -16 0 -8Q14 0 27 -8V34Q27 39 22 39H-22Q-27 39 -27 34Z', 0], ['#f8e8c8', 'M-30 -20Q-34 -46 -8 -40Q4 -52 18 -40Q36 -38 30 -20Z', 6], [INK, el(-10, 12, 3.4), 0], [INK, el(10, 12, 3.4), 0], [N, 'M-6 21Q0 27 6 21', 3.4, INK], ['#d8b078', el(-16, -30, 3), 0], ['#d8b078', el(10, -34, 3.6), 0], ['#ffffff', 'M22 -4H26V30H22Z', 0]],
  sumo: [['#7a3f9e', 'M-46 -18Q0 -4 46 -18V4Q0 18 -46 4Z', 7], ['#a86ad0', 'M-42 -12Q0 1 42 -12V-7Q0 6 -42 -7Z', 0], ['#ffd23f', 'M-14 -10H14V14H-14Z', 5], ['#7a3f9e', 'M-10 14H10L8 44H-8Z', 6], [N, 'M-34 10V32M-24 13V36M24 13V36M34 10V32', 6, '#fff3da'], ['#c8303a', el(0, 2, 6), 0]],
});
