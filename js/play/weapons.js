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

// Đợt 141. Bốn món gốc: roi dài (đầu roi luôn chí mạng), đũa khổng lồ gắp quái quật xuống, con quay tự nảy, bầu hồ lô hút quái rồi phun ra.
// Hai món hợp thể và bốn món ghép ba (Triple Threat). Món nào cũng để lại một "đồ chơi" trong W.toys và chạy trong CRAFT.
Object.assign(ART, {
  whip: [[N, el(10, -8, 30, 25), 13, INK], [N, el(10, -8, 30, 25), 7, '#a85a32'], [N, 'M-12 -22Q-4 -32 12 -31', 3, '#e09a62'], [N, el(12, -5, 16, 12), 11, INK], [N, el(12, -5, 16, 12), 5.5, '#c87842'], [N, 'M38 -16Q50 -30 38 -46', 9, INK], [N, 'M38 -16Q50 -30 38 -44', 4.5, '#a85a32'], ['#ffd23f', 'M32 -44L38 -52L46 -47L40 -38Z', 3], ['#6a3a22', 'M-50 38L-20 8L-8 20L-38 50Z', 7], [N, 'M-41 35L-33 43M-32 26L-24 34', 4, '#3a1c10'], ['#ffd23f', 'M-24 10L-14 0L0 14L-10 24Z', 5]],
  chop: [['#c8303a', 'M-50 -26L48 -8V0L-50 -10Z', 6], ['#f08a72', 'M-46 -22L40 -7V-5L-46 -17Z', 0], ['#ffd23f', 'M-42 -25L-30 -23V-7L-42 -9Z', 0], ['#ffd23f', 'M-24 -22L-19 -21V-6L-24 -6Z', 0], ['#c8303a', 'M-50 34L48 8V0L-50 18Z', 6], ['#8a1a28', 'M-46 31L40 9V6L-46 27Z', 0], ['#ffd23f', 'M-42 32L-30 29V14L-42 16Z', 0], ['#ffd23f', 'M-24 27L-19 26V12L-24 13Z', 0], ['#ffb0a0', 'M36 -8L46 -6V-2L36 -4ZM36 5L46 3V7L36 9Z', 0]],
  top: [['#c88a4a', 'M-5 -50H5V-32H-5Z', 5], ['#e8413a', 'M-40 -20Q-38 -36 0 -36Q38 -36 40 -20Q40 8 8 34L0 50L-8 34Q-40 8 -40 -20Z', 7], ['#ffd23f', 'M-38 -8Q0 2 38 -8Q34 4 26 14Q0 22 -26 14Q-34 4 -38 -8Z', 0], ['#ff9a8a', 'M-30 -24Q-20 -32 -6 -32L-8 -27Q-20 -26 -27 -19Z', 0], ['#d8dcf0', 'M-6 34H6L0 50Z', 4], [INK, 'M-29 -23H29V-17H27Q26 -6 14 -6Q4 -6 3 -16H-3Q-4 -6 -14 -6Q-26 -6 -27 -17H-29Z', 0], ['#8fd8ff', 'M-23 -18H-12L-18 -10ZM8 -18H19L13 -10Z', 0]],
  gourd: [['#d89a3a', 'M0 -40Q15 -38 13 -22Q11 -12 21 -7Q39 2 37 22Q33 46 0 46Q-33 46 -37 22Q-39 2 -21 -7Q-11 -12 -13 -22Q-15 -38 0 -40Z', 7], ['#f4c86a', 'M-6 -34Q-10 -26 -7 -16Q-14 -4 -24 4Q-32 14 -28 26Q-32 10 -18 -2Q-10 -14 -9 -22Q-10 -30 -6 -34Z', 0], ['#7a4a24', rr(-7, -51, 14, 13, 3), 5], [N, 'M-17 -10Q0 -4 17 -10', 8, '#e8313a'], ['#e8313a', 'M14 -10L34 -16L30 -2Z', 4], [INK, el(-13, 14, 4, 5), 0], [INK, el(13, 14, 4, 5), 0], [N, 'M-20 6L-8 9M20 6L8 9', 4, INK], ['#8a2a1a', el(0, 27, 7, 6), 4], ['#f08a5a', el(-22, 24, 5, 3), 0], ['#f08a5a', el(22, 24, 5, 3), 0]],
  spin: [[N, 'M0 -34Q-46 -46 -44 -14Q-42 8 0 6', 8, INK], ['#c88a4a', 'M-5 -52H5V-34H-5Z', 5], ['#3a7ae0', 'M-46 -18Q-44 -38 0 -38Q44 -38 46 -18Q46 10 10 34L0 52L-10 34Q-46 10 -46 -18Z', 7], ['#ffd23f', 'M-44 -10Q0 4 44 -10Q42 0 36 8Q0 20 -36 8Q-42 0 -44 -10Z', 0], ['#e8313a', 'M-44 -28Q0 -18 44 -28L46 -18Q0 -8 -46 -18Z', 4], ['#ffffff', 'M-8 -22H8V-15H-8Z', 0], ['#8fc0ff', 'M-34 -32Q-20 -36 -8 -36L-10 -31Q-22 -31 -31 -27Z', 0], [N, 'M46 -20Q56 -8 44 8Q30 24 10 22', 9, INK], [N, 'M46 -20Q56 -8 44 8Q30 24 10 22', 4.5, '#c87842'], ['#d8dcf0', 'M-8 35H8L0 52Z', 4]],
  takeout: [['#ffffff', 'M-36 -14H36L26 46H-26Z', 7], ['#d8e0f0', 'M14 -14H36L26 46H10Z', 0], [N, 'M-32 -16Q0 -52 32 -16', 4, '#8a92ac'], ['#e8313a', 'M0 0L20 12H14V16L22 26H-22L-14 16V12H-20Z', 0], ['#e8313a', 'M-14 28H14V36H-14Z', 0], ['#ffffff', 'M-4 28H4V36H-4Z', 0], ['#ffd98a', 'M-32 -14Q-26 -28 -16 -20Q-10 -32 0 -22Q10 -32 16 -20Q26 -28 32 -14Z', 5], ['#c8303a', 'M10 -20L36 -52L42 -48L18 -18Z', 4], ['#c8303a', 'M-2 -20L16 -54L22 -51L6 -18Z', 4]],
  lash: [[N, el(8, -8, 32, 27), 15, INK], [N, el(8, -8, 32, 27), 9, '#ff5a1f'], [N, el(8, -8, 32, 27), 4, '#ffd23f'], [N, el(10, -5, 16, 12), 11, INK], [N, el(10, -5, 16, 12), 6, '#ff9a2e'], ['#ff5a1f', 'M34 -20Q32 -40 46 -52Q46 -40 54 -32Q54 -18 42 -14Z', 5], ['#ffe15a', 'M40 -20Q40 -32 46 -38Q48 -28 46 -20Z', 0], ['#ff5a1f', 'M-26 -22Q-36 -32 -30 -46Q-22 -40 -16 -32Z', 5], ['#e8dcc8', 'M-50 38L-20 8L-8 20L-38 50Z', 7], [N, 'M-41 35L-33 43M-32 26L-24 34', 4, '#2f62b8'], ['#e8313a', 'M-24 8L-14 -2L2 14L-8 24Z', 5], ['#ffd23f', el(-11, 11, 5), 0]],
  overtop: [['#d8dcf0', 'M-50 -4L-30 -16L30 -16L50 -4L34 -2H-34Z', 5], ['#e8413a', 'M-30 -4H30Q28 14 7 32L0 50L-7 32Q-28 14 -30 -4Z', 7], ['#ffd23f', 'M-26 6Q0 14 26 6Q22 14 16 20Q0 26 -16 20Q-22 14 -26 6Z', 0], ['#f0d080', 'M0 -50Q24 -28 48 -10Q0 4 -48 -10Q-24 -28 0 -50Z', 7], [N, 'M-20 -28Q0 -20 20 -28M-32 -18Q0 -6 32 -18', 3, '#b8923a'], ['#fff2c0', 'M-4 -44Q-18 -28 -30 -18Q-22 -20 -14 -22Q-8 -34 -4 -44Z', 0], ['#a8b8cc', 'M-50 -8L-60 4L-40 0ZM50 -8L60 4L40 0Z', 4], ['#d8dcf0', 'M-6 33H6L0 50Z', 4]],
  scones: [['#c8303a', 'M-50 -40L-42 -48L22 8L14 16Z', 5], ['#c8303a', 'M50 -40L42 -48L-22 8L-14 16Z', 5], ['#ffd23f', el(-44, -42, 8), 4], ['#ffd23f', el(44, -42, 8), 4], ['#d8963e', 'M-40 22Q-42 48 0 48Q42 48 40 22Z', 7], ['#fff8ea', 'M-42 16Q-34 6 0 6Q34 6 42 16Q40 28 28 24Q18 32 6 25Q-6 32 -18 25Q-34 30 -42 16Z', 5], ['#e8314a', 'M-32 12Q0 2 32 12Q22 20 0 18Q-22 20 -32 12Z', 0], ['#e8a850', 'M-36 10Q-34 -18 0 -18Q34 -18 36 10Q0 2 -36 10Z', 7], ['#f8d08a', 'M-24 -4Q-18 -13 -4 -13Q-14 -8 -20 1Z', 0], ['#8a5220', el(8, -8, 2.6), 0], ['#8a5220', el(18, -2, 2.6), 0], ['#8a5220', el(-4, -4, 2.6), 0]],
  bugout: [['#3f7a4a', 'M-30 -18Q-30 -42 0 -42Q30 -42 30 -18V34Q30 46 18 46H-18Q-30 46 -30 34Z', 7], ['#5fa86a', 'M-22 -20Q-20 -34 -4 -35Q-14 -26 -15 -10L-22 -8Z', 0], [N, 'M-14 -42Q0 -56 14 -42', 6, '#2a4a30'], ['#d89a3a', 'M0 0Q9 1 8 9Q14 12 18 22Q18 38 0 38Q-18 38 -18 22Q-14 12 -8 9Q-9 1 0 0Z', 5], ['#e8313a', 'M-11 10H11V15H-11Z', 0], [INK, el(0, 26, 6, 5), 0], ['#ffcf4a', el(-38, -22, 10, 8), 5], ['#3fb8c8', el(-45, -28, 5), 4], ['#ffcf4a', el(38, -6, 10, 8), 5], ['#3fb8c8', el(45, -12, 5), 4], ['#ffcf4a', el(24, -44, 9, 7), 5], ['#3fb8c8', el(31, -49, 4.5), 4]],
  scone: [['#d8963e', 'M-38 8Q-40 36 0 36Q40 36 38 8Z', 7], ['#fff8ea', 'M-40 4Q0 -6 40 4Q36 18 24 14Q10 22 -4 14Q-24 20 -40 4Z', 4], ['#e8a850', 'M-36 2Q-34 -30 0 -30Q34 -30 36 2Q0 -8 -36 2Z', 7], ['#f8d08a', 'M-22 -12Q-16 -23 0 -23Q-12 -18 -17 -7Z', 0], ['#8a5220', el(10, -18, 3), 0], ['#8a5220', el(20, -8, 3), 0]],
  gulp: [['#8fe0c8', 'M-34 0Q-30 -26 0 -26Q34 -24 40 0Q34 24 0 26Q-30 26 -34 0Z', 7], ['#e0fff4', 'M-20 -8Q-12 -18 6 -18Q-6 -12 -12 -2Z', 0], [INK, el(12, -5, 4, 5), 0], [INK, el(26, -4, 4, 5), 0], [N, 'M12 10Q19 14 27 9', 4, INK], [N, 'M-46 -10H-38M-52 2H-40M-46 14H-38', 5, '#8fe0c8']],
});
Object.assign(POSE, { whip: 'slash', chop: 'cast', top: 'throw', gourd: 'cast', spin: 'slash', takeout: 'throw', lash: 'slash', overtop: 'throw', scones: 'cast', bugout: 'cast' });
const crackle = () => { noise(1200, 6800, .1, .1, 2); setTimeout(() => ac && noise(7000, 2600, .06, .3, 1.2), 110); };
Object.assign(FIRE, {
  whip: crackle, chop: () => { tone(980, 900, .04, 'square', .03); setTimeout(() => ac && tone(1240, 1160, .05, 'square', .03), 70); }, top: () => { noise(600, 2400, .26, .12, 3); tone(300, 720, .22, 'triangle', .05); },
  gourd: () => { noise(400, 1800, .7, .16, 1.6); tone(120, 260, .6, 'sine', .06); }, spin: () => { crackle(); tone(260, 620, .3, 'triangle', .05); }, takeout: () => { noise(1800, 900, .12, .14, 2); tone(520, 780, .12, 'triangle', .06); },
  lash: () => { crackle(); noise(500, 1600, .3, .18, .9); }, overtop: () => { noise(500, 2800, .34, .14, 2.4); tone(220, 540, .3, 'triangle', .06); }, scones: () => { for (let i = 0; i < 4; i++) setTimeout(() => ac && (tone(150 - i * 12, 70, .14, 'sine', .14), noise(900, 300, .07, .14, 1)), i * 170); },
  bugout: () => { noise(400, 2000, .4, .14, 1.6); tone(620, 1240, .2, 'sawtooth', .02, .35); },
});
AIM.add('chop');
const liftable = e => !e.dead && !e.f.boss && !e.f.elite && !e.f.prize && !e.f.vip && !e.f.still && !e.pup && !(e.guard > 0) && !(e.bub > 0) && !(e.air > 0) && !(e.down > 0) && !(e.held > W.time); // con này gắp lên hay nuốt được không
const angDif = (a, b) => { const z = Math.abs(a - b) % TAU; return z > Math.PI ? TAU - z : z; };
const lashOut = (c, a, half, more = {}) => { c.g.away = .38; toy({ k: 'whip', o: c.o, a, rg: c.rg, half, m: Math.cos(a) < 0 ? -1 : 1, d: c.d, op: c.op, t: .32, T: .32, ...more }); };
function whipHit(q) { // cả đường roi quét qua đều đau, đầu roi luôn chí mạng
  const { o, a, rg, d, op } = q, far = rg * .62; let tip = null, best = 0, prey = null;
  for (const e of foesIn(rg, o.x, o.y)) {
    const dx = e.x - o.x, dy = e.y - o.y, l = hyp(dx, dy) || 1; if (angDif(Math.atan2(dy, dx), a) > q.half + e.r / l * .7 && l > e.r + 26) continue;
    const hot = l + e.r * .5 > far; if (hot && l > best) { best = l; tip = e; } if (!prey || e.hp > prey.hp) prey = e; hurtFoe(e, d, dx / l * (hot ? 80 : 210), dy / l * (hot ? 80 : 210), hot ? { ...op, crit: 1 } : op);
  }
  const x = tip ? tip.x : o.x + Math.cos(a) * rg * .92, y = tip ? tip.y : o.y + Math.sin(a) * rg * .92; W.fx.push({ k: 'flash', x, y, r: q.fire ? 34 : 24, t: .1, T: .1 }); sparks(x, y, a, 5, q.fire ? '#ffb04a' : '#fff8ea', 280); if (tip && o === W.p) jolt(2.5);
  if (q.wave) boom(x, y, 64 * area(), d * .6, op);
  if (q.fire && prey && !prey.dead) hurtFoe(prey, d * 3, 0, 0, { ...op, big: 1 }); // ngọn lửa cắn con trâu nhất, để đứng sát trùm vẫn đau
  if (q.fire) for (const b of [-.55, .55]) if (W.zones.length < 40 && W.zones.filter(z => z.w === 'lash').length < 6) W.zones.push({ x: o.x + Math.cos(a + b) * rg * .82, y: o.y + Math.sin(a + b) * rg * .82, r: 40 * area(), t: 1.5, tick: .2, dmg: d * .14, fx: 1, w: 'lash', st: op.st, q: op.q, qv: op.qv, pal: op.pal });
}
const newTop = (x, y, a, t, d, op, more = {}) => { const L = (W.toys || []).filter(q => q.k === 'top'); if (L.length >= 14) L[0].t = 0; return toy({ k: 'top', x, y, vx: Math.cos(a) * 300, vy: Math.sin(a) * 300, v: 300, t, T: t, d, op, hit: new Map(), sz: 38, ...more }); };
function bounceRim(q, r) { const l = hyp(q.x, q.y); if (l < R - r) return; const nx = q.x / l, ny = q.y / l, v = q.vx * nx + q.vy * ny; if (v > 0) { q.vx -= 2 * v * nx; q.vy -= 2 * v * ny; } keep(q, r); }
const suck = (x, y, r, dt, v, can = () => true) => { for (const e of foesIn(r, x, y)) if (!e.f.boss && !e.f.elite && !e.f.still && can(e)) { const dx = x - e.x, dy = y - e.y, l = hyp(dx, dy) || 1; if (l > 16) { const s = Math.min(l - 14, v * dt); e.x += dx / l * s; e.y += dy / l * s; } } };
function gulp(x, y, r, cap, op, n, max) { // nuốt mấy con yếu đang ở sát miệng
  for (const e of foesIn(r, x, y)) { if (n >= max) break; if (!liftable(e) || e.nem || e.hp > cap) continue; n++; puff(e.x, e.y, '#8fe0c8', 5); W.fx.push({ k: 'zap', pts: [[e.x, e.y], [(e.x + x) / 2, (e.y + y) / 2], [x, y]], x, y, t: .1, T: .1, c: '#a8f0d8' }); if (!quiet('gulp', .08)) tone(300 + n * 60, 120 + n * 40, .1, 'sine', .08); hurtFoe(e, e.hp + 1, 0, 0, { ...op, dot: 1, c: '#a8f0d8' }); } return n;
}
Object.assign(MORE, {
  whip(c) { lashOut(c, c.a, .5, { wave: c.up }); },
  chop(c) { // kẹp con gần nhất, quật xuống chỗ đông nhất quanh nó; con to thì chỉ nhéo
    const L = foesIn(c.rg, c.o.x, c.o.y), P = L.filter(liftable).slice(0, c.up ? 2 : 1); c.g.away = .55; if (!P.length || c.e.f.boss) toy({ k: 'pinch', e: c.e, a: c.a, d: c.d * 1.9, op: c.op, t: .26, T: .26, x: c.e.x, y: c.e.y }); if (c.e.f.boss) return;
    for (const e of P) { e.held = W.time + .7; let b = null, n = -1; for (const q of foesIn(190, e.x, e.y).slice(0, 12)) { if (q === e) continue; const k = foesIn(74, q.x, q.y).length + (q.f.boss || q.f.elite ? 3 : 0); if (k > n) { n = k; b = q; } } const t = b || { x: e.x + Math.cos(c.a) * 60, y: e.y + Math.sin(c.a) * 60 }; toy({ k: 'chop', e, x: e.x, y: e.y, x0: e.x, y0: e.y, x1: t.x, y1: t.y, d: c.d, op: c.op, t: .5, T: .5 }); }
  },
  top(c) { c.g.away = .5; newTop(c.x, c.y, c.a, c.up ? 6 : 4, c.d, c.op, { up: c.up }); },
  gourd(c) { c.g.away = 1.05; toy({ k: 'gourd', o: c.o, a: c.a, rg: c.rg, d: c.d, op: c.op, up: c.up, t: .9, T: .9, n: 0, tick: 0, x: c.x, y: c.y }); },
  spin(c) {
    const e = crowdIn(c.o, c.rg, 110) || c.e; let q = (W.toys || []).find(t => t.k === 'spin' && t.g === c.g && t.t > 0); if (!q) q = toy({ k: 'spin', g: c.g, x: c.x, y: c.y, vx: 0, vy: 0, hit: new Map() });
    const a = Math.atan2(e.y - q.y, e.x - q.x), v = clamp(hyp(e.x - q.x, e.y - q.y) * 2.4, 460, 820); Object.assign(q, { t: 5, T: 5, o: c.o, d: c.d, op: c.op, vx: Math.cos(a) * v, vy: Math.sin(a) * v, lash: .22 }); q.hit.clear(); c.g.away = .3; sparks(q.x, q.y, a + Math.PI, 5, '#ffe15a', 260);
    if (c.up) for (const b of [-.7, .7]) newTop(q.x, q.y, a + b, 1.6, c.d * .4, c.op, { sz: 28 });
  },
  takeout(c) {
    const L = foesIn(c.rg, c.o.x, c.o.y).filter(liftable).slice(0, c.up ? 5 : 3); for (const e of L) e.held = W.time + 1.1; c.g.away = 1; toy({ k: 'takeout', o: c.o, L, P: L.map(e => [e.x, e.y]), rg: c.rg, x: c.x, y: c.y, d: c.d, op: c.op, up: c.up, t: .95, T: .95 });
  },
  lash(c) { lashOut(c, c.a, 1.15, { fire: 1 }); if (c.up) lashOut(c, c.a + Math.PI, 1.15, { fire: 1, t: .5 }); },
  overtop(c) { const L = (W.toys || []).filter(q => q.k === 'hattop'); if (L.length >= 2) L[0].t = 0; c.g.away = .6; toy({ k: 'hattop', x: c.x, y: c.y, vx: c.o === W.p ? Math.cos(c.a) * 260 : 0, vy: Math.sin(c.a) * 260, d: c.d, op: c.op, up: c.up, t: 4.2, T: 4.2, tick: 0, cd: .4, go: c.go }); },
  scones(c) { c.op.feed = .1; toy({ k: 'roll', o: c.o, rg: c.rg, d: c.d, op: c.op, up: c.up, n: 0, tick: 0, t: .8, T: .8, x: c.o.x, y: c.o.y }); },
  bugout(c) { toy({ k: 'bag', o: c.o, rg: 210 * area(), d: c.d, op: c.op, up: c.up, go: c.go, n: 0, t: .42, T: .42, x: c.x, y: c.y }); ring(c.o.x, c.o.y, 210 * area(), '#ffcf4a', .4); c.g.away = .5; },
});
Object.assign(CRAFT, {
  whip(q) { const u = 1 - q.t / q.T; q.x = q.o.x; q.y = q.o.y; if (!q.hit && u >= .5) { q.hit = 1; whipHit(q); } },
  pinch(q) { q.x = q.e.x; q.y = q.e.y; if (q.t <= 0 && !q.e.dead) { hurtFoe(q.e, q.d, 0, 0, { ...q.op, big: 1 }); if (!quiet('clank', .08)) tone(700, 420, .08, 'square', .03); } },
  chop(q) {
    const e = q.e; if (e.dead || e.pal || e.down > 0) { q.t = 0; return; } const u = clamp(1 - q.t / q.T, 0, 1), s = u * u * (3 - 2 * u); e.x = q.x0 + (q.x1 - q.x0) * s; e.y = q.y0 + (q.y1 - q.y0) * s - Math.sin(Math.min(1, u * 1.06) * Math.PI) * 88; e.kx = e.ky = 0; e.ice = Math.max(e.ice || 0, .12); e.star = 0; e.st = 0; q.x = e.x; q.y = e.y;
    if (q.t <= 0) { e.x = q.x1; e.y = q.y1; keep(e, e.r); boom(q.x1, q.y1, 82 * area(), q.d, { ...q.op, big: 1 }); if (!e.dead) hurtFoe(e, q.d * .6, 0, 0, q.op); puff(q.x1, q.y1 + 14, '#e8d8b8', 7); }
  },
  top(q, dt) {
    let e = null, bd = 420; for (const f of foesIn(400, q.x, q.y)) { if (q.hit.get(f) > W.time) continue; const l = hyp(f.x - q.x, f.y - q.y); if (l < bd) { bd = l; e = f; } } if (e) { const dx = e.x - q.x, dy = e.y - q.y, l = hyp(dx, dy) || 1, k = Math.min(1, dt * 7); q.vx += (dx / l * q.v - q.vx) * k; q.vy += (dy / l * q.v - q.vy) * k; } else { const c = Math.cos(dt * 3), s = Math.sin(dt * 3), x = q.vx; q.vx = x * c - q.vy * s; q.vy = x * s + q.vy * c; }
    q.x += q.vx * dt; q.y += q.vy * dt; bounceRim(q, 18);
    for (const f of foesIn(q.sz * .42, q.x, q.y)) { if (q.hit.get(f) > W.time) continue; q.hit.set(f, W.time + .5); const a = Math.atan2(q.y - f.y, q.x - f.x) + rnd(-.7, .7); hurtFoe(f, q.d, -Math.cos(a) * 130, -Math.sin(a) * 130, q.op); if (q.up) q.v = Math.min(560, q.v + 14); q.vx = Math.cos(a) * q.v; q.vy = Math.sin(a) * q.v; sparks(f.x, f.y, a, 3, '#ffe15a', 260); if (!quiet('clack', .06)) tone(1500, 1100, .05, 'triangle', .05); break; }
    if (q.t <= 0) puff(q.x, q.y, '#e8413a', 5);
  },
  gourd(q, dt) {
    const { o } = q, e = nearest(o.x, o.y, q.rg * 1.3); if (e) q.a += clamp(Math.atan2(Math.sin(Math.atan2(e.y - o.y, e.x - o.x) - q.a), Math.cos(Math.atan2(e.y - o.y, e.x - o.x) - q.a)), -3 * dt, 3 * dt); const c = Math.cos(q.a), s = Math.sin(q.a); q.x = o.x + c * 40; q.y = o.y - 4 + s * 40;
    if (q.t > 0) { const inCone = f => angDif(Math.atan2(f.y - o.y, f.x - o.x), q.a) < .62; suck(q.x + c * 14, q.y + s * 14, q.rg, dt, 210, inCone); q.n = gulp(q.x + c * 14, q.y + s * 14, 46, q.d * (q.up ? 4.5 : 2.6), q.op, q.n, q.up ? 6 : 4); if ((q.tick -= dt) <= 0) { q.tick = .22; for (const f of foesIn(q.rg, o.x, o.y)) if (inCone(f)) hurtFoe(f, q.d * .22, 0, 0, q.op); } return; }
    const n = (2 + q.n) * (q.up ? 2 : 1); sparks(q.x, q.y, q.a, 8, '#a8f0d8', 300); if (o === W.p) kick(q.a + Math.PI, 3); if (!quiet('burp', .3)) { tone(110, 70, .22, 'sawtooth', .07); noise(500, 200, .2, .16, 1); }
    for (let i = 0; i < n; i++) { const a = q.a + (i - (n - 1) / 2) * Math.min(.2, 1.7 / n); shot({ id: 'gulp', x: q.x, y: q.y, vx: Math.cos(a) * 560, vy: Math.sin(a) * 560, rot: a, t: .7, dmg: q.d * 1.25, size: 30, r: 15, pierce: 1, kb: .3, o: q.op }); }
  },
  spin(q, dt) {
    q.lash = Math.max(0, (q.lash || 0) - dt); const f0 = Math.exp(-1.5 * dt); q.vx *= f0; q.vy *= f0; const sp = hyp(q.vx, q.vy), fast = sp > 190; if (!fast) { const e = nearest(q.x, q.y, 360); if (e) { const l = hyp(e.x - q.x, e.y - q.y) || 1; q.vx += (e.x - q.x) / l * 260 * dt; q.vy += (e.y - q.y) / l * 260 * dt; } } q.x += q.vx * dt; q.y += q.vy * dt; bounceRim(q, 30);
    for (const e of foesIn(44 * area(), q.x, q.y)) { if (q.hit.get(e) > W.time) continue; q.hit.set(e, W.time + .3); const l = hyp(e.x - q.x, e.y - q.y) || 1, k = fast ? 260 : 60; hurtFoe(e, fast ? q.d : q.d * .5, (e.x - q.x) / l * k, (e.y - q.y) / l * k, q.op); if (!quiet('clack', .06)) tone(900, 640, .06, 'triangle', .05); }
    if (q.t <= 0) puff(q.x, q.y, '#3a7ae0', 8);
  },
  takeout(q) {
    const u = clamp(1 - q.t / q.T, 0, 1), o = q.o, bx = o.x, by = o.y - 78; q.L.forEach((e, i) => { if (e.dead) return; e.kx = e.ky = 0; e.ice = Math.max(e.ice || 0, .12); e.star = 0; e.st = 0; const P = q.P[i]; if (u < .5) { const s = Math.min(1, u / .5) ** 2; e.x = P[0] + (bx - P[0]) * s; e.y = P[1] + (by - P[1]) * s; } else { e.x = q.x + (i - (q.L.length - 1) / 2) * 12; e.y = q.y - 12; } });
    if (u < .5) { q.x = bx; q.y = by; return; } if (!q.to) { const e = crowdIn({ x: o.x, y: o.y }, q.rg, 100) || nearest(o.x, o.y, 700); q.to = e ? [e.x, e.y] : [o.x + 90, o.y]; } const s = (u - .5) * 2; q.x = bx + (q.to[0] - bx) * s; q.y = by + (q.to[1] - by) * s - Math.sin(s * Math.PI) * 60;
    if (q.t > 0) return; const n = q.L.filter(e => !e.dead).length, r = (96 + n * 9) * area(); [q.x, q.y] = q.to; for (const e of q.L) if (!e.dead) { e.x = q.x + rnd(-20, 20); e.y = q.y + rnd(-20, 20); keep(e, e.r); } boom(q.x, q.y, r, q.d * (1 + .22 * n), { ...q.op, big: 1 }); for (const e of foesIn(r, q.x, q.y)) afflict(e, 'slow'); puff(q.x, q.y, '#ffd98a', 12); puff(q.x, q.y, '#ffffff', 8);
    if (q.up && W.zones.length < 40) W.zones.push({ x: q.x, y: q.y, r: 88 * area(), t: 3, tick: .3, dmg: q.d * .16, fx: 1, w: 'takeout', st: q.op.st, q: q.op.q, qv: q.op.qv, pal: q.op.pal });
  },
  hattop(q, dt) {
    const e = crowdIn(q, 420, 110) || nearest(q.x, q.y, 700); if (e) { const l = hyp(e.x - q.x, e.y - q.y) || 1, k = Math.min(1, dt * 2.6); q.vx += ((e.x - q.x) / l * 215 - q.vx) * k; q.vy += ((e.y - q.y) / l * 215 - q.vy) * k; } q.x += q.vx * dt; q.y += q.vy * dt; bounceRim(q, 36); suck(q.x, q.y, 130, dt, 60);
    if ((q.tick -= dt) <= 0) { q.tick = .26; for (const f of foesIn(54 * area(), q.x, q.y)) hurtFoe(f, q.d * .45, 0, 0, q.op); }
    if ((q.cd -= dt) <= 0) { q.cd = .55; const a0 = W.time * 5; for (let i = 0; i < (q.up ? 2 : 1); i++) { const f = nearest(q.x, q.y, 380), a = i ? a0 : f ? Math.atan2(f.y - q.y, f.x - q.x) : a0; shot({ id: 'nonla', x: q.x, y: q.y, vx: Math.cos(a) * 460, vy: Math.sin(a) * 460, rot: a, t: .75, dmg: q.d * .8, size: 36, r: 17, spin: 16, pierce: 3, o: q.op }); } }
    if (q.t <= 0) puff(q.x, q.y, '#f0d080', 10);
  },
  roll(q, dt) {
    const o = q.o; q.x = o.x; q.y = o.y; if ((q.tick -= dt) > 0 || q.n > 3) return; q.tick = .17; const r = q.rg * (.62 + q.n * .13); q.n++; ring(o.x, o.y, r, '#ffb13d', .3); ring(o.x, o.y, r * .6, '#fff8ea', .24); if (o === W.p) jolt(2.4); if (W.txt.length < 40) W.txt.push({ x: o.x + (q.n % 2 ? -36 : 36), y: o.y - 44, s: '♪', c: '#ffb13d', t: .5, T: .5 });
    const L = foesIn(r, o.x, o.y); for (const e of L) { const l = hyp(e.x - o.x, e.y - o.y) || 1; hurtFoe(e, q.d * .42, (e.x - o.x) / l * 150, (e.y - o.y) / l * 150, q.op); } const F = foesIn(q.rg * 1.7, o.x, o.y); for (let i = 0; i < (q.up ? 2 : 1) && F.length; i++) { const e = F[Math.floor(rnd(F.length))]; toy({ k: 'scone', x: e.x, y: e.y, d: q.d * .8, op: q.op, t: .5, T: .5 }); }
  },
  scone(q) { if (q.t > 0) return; boom(q.x, q.y, 62 * area(), q.d, { ...q.op, big: 1 }); puff(q.x, q.y, '#fff8ea', 5); puff(q.x, q.y, '#e8314a', 4); },
  bag(q, dt) {
    const o = q.o; q.x = o.x; q.y = o.y - 40; suck(o.x, o.y, q.rg, dt, 170, e => hyp(e.x - o.x, e.y - o.y) > 74); q.n = gulp(o.x, o.y, 74, q.d * 2.6, q.op, q.n, 4); if (q.t > 0) return;
    const n = (q.up ? 7 : 5) + q.n; for (let i = 0; i < n; i++) { const a = i / n * TAU + rnd(-.2, .2); shot({ id: 'scaraken', x: o.x, y: o.y - 20, vx: Math.cos(a) * 420, vy: Math.sin(a) * 420, home: 1, v: 540, bites: q.up ? 4 : 3, t: 2.6, dmg: q.d, size: 32, r: 15, spin: 20, kb: .05, o: q.op }); } puff(o.x, o.y - 30, '#ffcf4a', 10); if (!quiet('buzz', .2)) tone(180, 260, .3, 'sawtooth', .04);
  },
});
CRAFT_LOW.takeout = q => { if (q.to && q.t > 0) { const u = 1 - q.t / q.T; cx.globalAlpha = .2 + u * .25; cx.fillStyle = INK; cx.beginPath(); cx.ellipse(q.to[0], q.to[1] + 8, 60 * u, 26 * u, 0, 0, TAU); cx.fill(); cx.globalAlpha = 1; } };
CRAFT_LOW.scone = q => { const u = 1 - q.t / q.T; cx.globalAlpha = .2 + u * .3; cx.fillStyle = INK; cx.beginPath(); cx.ellipse(q.x, q.y + 8, 42 * u + 6, 20 * u + 3, 0, 0, TAU); cx.fill(); cx.globalAlpha = 1; };
const sticksAt = (x, y, gap, s = 1, a = 1) => { for (const m of [-1, 1]) { cx.save(); cx.globalAlpha = a; cx.translate(x + m * gap, y); cx.rotate(m * .16); for (const [c, w, h] of [[INK, 9, 128], ['#c8303a', 5.4, 124], ['#ffd23f', 5.4, 22]]) { cx.fillStyle = c; cx.fillRect(-w / 2 * s, (h === 22 ? -118 : -h + 4) * s, w * s, h * s); } cx.restore(); } cx.globalAlpha = 1; }; // đôi đũa khổng lồ, đầu kẹp ở (x, y)
const wobble = (q, id, z, y = 0) => { const T = calm ? 0 : W.time * 26 + (q.wob ||= rnd(9)); shadow(q.x, q.y + z * .42, z * .42); put(id, z, q.x, q.y + y, { sx: .86 + Math.sin(T) * .14, rot: Math.sin(T * .23) * .13, a: Math.min(1, q.t * 4) }); if (calm) return; cx.globalAlpha = .55 * Math.min(1, q.t * 3); cx.strokeStyle = '#fff8ea'; cx.lineWidth = 2.5; for (const m of [0, 1]) { const b = T * .5 + m * Math.PI; cx.beginPath(); cx.ellipse(q.x, q.y + y - z * .06, z * .58, z * .2, 0, b, b + 1.1); cx.stroke(); } cx.globalAlpha = 1; };
Object.assign(CRAFT_TOP, {
  whip(q) {
    const u = 1 - q.t / q.T; if (u < 0) return; const { o } = q, w = q.half * 1.25, s = clamp(u / .62, 0, 1), b = q.a + q.m * w * (s * 1.5 - .72), l = q.rg * (u < .62 ? .42 + .58 * Math.sin(s * Math.PI / 2) : 1 - (u - .62) * 1.7), x0 = o.x + Math.cos(q.a) * 14, y0 = o.y - 2 + Math.sin(q.a) * 10, lag = q.m * w * (u < .62 ? .8 : -.35), x1 = x0 + Math.cos(b - lag) * l * .55, y1 = y0 + Math.sin(b - lag) * l * .55, x2 = x0 + Math.cos(b) * l, y2 = y0 + Math.sin(b) * l, at = v => { const z = 1 - v; return [z * z * x0 + 2 * z * v * x1 + v * v * x2, z * z * y0 + 2 * z * v * y1 + v * v * y2]; };
    if (o === W.p) hand(x0, y0, 1, G.run.char); cx.lineCap = 'round'; for (const [c, k] of [[INK, 1.75], [q.fire ? '#ff5a1f' : '#a85a32', 1], [q.fire ? '#ffd23f' : '#e09a62', .4]]) { cx.strokeStyle = c; for (let i = 0; i < 14; i++) { const A = at(i / 14), B = at((i + 1) / 14); cx.lineWidth = (9 - i * .45) * k; cx.beginPath(); cx.moveTo(...A); cx.lineTo(...B); cx.stroke(); } } if (q.fire && !calm) for (const v of [.35, .55, .75, .95]) { const [x, y] = at(v); put('hoama', 18 + v * 14, x, y - 6, { a: .9 }); }
  },
  pinch(q) { const u = 1 - q.t / q.T; sticksAt(q.e.x, q.e.y, (q.e.r + 8) * (1.5 - u * .6)); },
  chop(q) { const u = 1 - q.t / q.T; sticksAt(q.e.x, q.e.y + 4, (q.e.r + 5) * (u < .12 ? 2 - u * 8 : 1)); },
  top(q) { wobble(q, 'top', q.sz, -6); },
  gourd(q) { const c = Math.cos(q.a), s = Math.sin(q.a), u = 1 - q.t / q.T, z = 52 * (1 + q.n * .07) * (calm ? 1 : 1 + Math.sin(W.time * 30) * .03); if (!calm) for (let i = 0; i < 7; i++) { const v = 1 - (W.time * 2.2 + i / 7) % 1, b = q.a + (i - 3) * .19 * v, l = 26 + v * q.rg * .85; cx.globalAlpha = (1 - v) * .75; cx.strokeStyle = '#a8f0d8'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(q.x + Math.cos(b) * l, q.y + Math.sin(b) * l); cx.lineTo(q.x + Math.cos(b) * (l + 20), q.y + Math.sin(b) * (l + 20)); cx.stroke(); } cx.globalAlpha = 1; put('gourd', z, q.x - c * 4, q.y - s * 4, { rot: q.a + Math.PI / 2 }); },
  spin(q) { if (q.lash > 0 && q.o) { const x = (q.o.x + q.x) / 2, y = (q.o.y + q.y) / 2 - 50 * q.lash / .22; cx.beginPath(); cx.moveTo(q.o.x, q.o.y - 6); cx.quadraticCurveTo(x, y, q.x, q.y - 10); cx.strokeStyle = INK; cx.lineWidth = 8; cx.stroke(); cx.strokeStyle = '#c87842'; cx.lineWidth = 4; cx.stroke(); } wobble(q, 'spin', 78, -12); },
  takeout(q) { const u = 1 - q.t / q.T; put('takeout', 74 + q.L.length * 5, q.x, q.y, { rot: u < .5 || calm ? 0 : (u - .5) * 9 }); if (u < .5) for (const e of q.L) if (!e.dead) sticksAt(e.x, e.y, e.r + 4, .8); },
  hattop(q) { wobble(q, 'overtop', 98, -18); },
  roll(q) { const u = 1 - q.t / q.T, k = calm ? 0 : Math.abs(Math.sin(u * Math.PI * 4)), al = Math.min(1, q.t * 5); put('scone', 46, q.o.x, q.o.y - 58 + k * 4, { a: al, sy: 1 - k * .14 }); sticksAt(q.o.x - 24, q.o.y - 62 - k * 16, 0, .42, al); sticksAt(q.o.x + 24, q.o.y - 78 + k * 16, 0, .42, al); },
  scone(q) { const u = q.t / q.T; put('scone', 44, q.x, q.y - 10 - u * u * 380, { rot: u * 2.4 }); },
  bag(q) { const u = 1 - q.t / q.T; put('bugout', 54 * (1 + u * .25), q.x, q.y, { rot: calm ? 0 : Math.sin(u * 40) * .08 }); if (!calm) for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + W.time, l = q.rg * (1 - u) * .9 + 30; cx.globalAlpha = .6 * u; cx.fillStyle = '#ffcf4a'; cx.fillRect(q.o.x + Math.cos(a) * l - 3, q.o.y + Math.sin(a) * l - 3, 6, 6); } cx.globalAlpha = 1; },
});

Object.assign(ART, {
  shoulderpole: [[N, 'M-48 5Q0 -17 48 5', 14, INK], [N, 'M-46 4Q0 -16 46 4', 8, '#d7a24d'], [N, 'M-39 2l2 7M37 9l2 -7', 4, '#fff0ab']],
  baskettrap: [['#d89f4d', 'M-46 23Q-40 -27 0 -29Q40 -27 46 23Z', 7], ['#edc582', 'M-45 21Q0 31 45 21L43 33Q0 43 -43 33Z', 6], [N, 'M-30 20L-14 -23M-14 22L3 -27M2 24L20 -19M18 24L33 -8M-36 1Q0 12 36 1M-42 14Q0 24 42 14', 3, '#926332'], [N, 'M-9 -28Q0 -48 9 -28', 6, '#765130']],
  skewer: [[N, 'M-45 9L49 -10', 8, '#71402c'], ['#d6643a', 'M-34 -8L-16 -12L-9 13L-28 17ZM-9 -14L9 -18L16 8L-2 12ZM17 -20L34 -24L41 2L23 6Z', 5], [N, 'M-30 -2l9 -2M-6 -7l9 -2M21 -13l9 -2', 3, '#ffa769']],
  coal_fan: [['#267c80', 'M-21 6L-27 -29Q8 -53 45 -24L47 17Q16 38 -21 6Z', 6], [N, 'M-18 7L-42 32', 12, '#875230'], [N, 'M-19 1Q3 -25 36 -25M-15 5Q17 -10 43 -9M-12 11Q17 21 45 8', 4, '#91dcaf']],
  handlecare: [[N, 'M-47 -16Q0 -34 47 -16M-30 -20V6M30 -20V6', 9, '#ad7c3b'], ['#d69e52', 'M-49 1H-12L-18 32H-43ZM12 1H49L43 32H18Z', 6], [N, 'M-44 13h26M-41 23h20M18 13h26M21 23h20', 3, '#f6d58f']],
  steamcart: [['#e34e3b', 'M-41 -20H25L42 -6V20H-36Z', 7], ['#ffd592', 'M-41 -25H33V-13H-41Z', 6], ['#f08d41', 'M21 -17Q18 -29 28 -33L34 -45Q51 -27 38 -15Z', 5], ['#42627a', el(-24, 24, 13), 6], ['#42627a', el(23, 24, 13), 6], [N, 'M-30 25h12M17 25h12M-43 10h-10', 4, '#a7c9cb']],
});
Object.assign(POSE, { shoulderpole: 'slash', baskettrap: 'throw', skewer: 'cast', coal_fan: 'cast', handlecare: 'throw', steamcart: 'cast' });
Object.assign(FIRE, { shoulderpole: FIRE.whip, baskettrap: FIRE.chop, skewer: FIRE.chop, coal_fan: FIRE.takeout, handlecare: FIRE.takeout, steamcart: FIRE.lash });

// Đòn đang chạy lưu số của quái đã bắt, để vào lại vẫn nhả đúng con.
const STALL_TIME = { baskettrap: .52, handlecare: .88, skewer: .4, steamcart: .52 };
function stallLoad(c) {
  const q = W.stalls ||= { serial: 0, list: [], side: {} };
  const { id } = c.g, a = lane(c.o, c.rg, 24), t = STALL_TIME[id];
  const shot = { id, n: ++q.serial, t, a, x: c.o.x, y: c.o.y, d: c.d, rg: c.rg, up: !!c.up, op: c.op, slot: spiritSlot(c), held: [], hit: [] };
  if (id === 'baskettrap') { shot.x = c.e.x; shot.y = c.e.y; stallCatch(shot, c.e, 1); }
  if (id === 'handlecare') {
    const key = (c.mine ? 'main' : c.op.pal ? 'pal' : 'other') + (c.g.i || 0) + (c.g.host ? 't' : '');
    const side = q.side[key] = (q.side[key] || -1) * -1;
    const x = Math.cos(a + side * .85), y = Math.sin(a + side * .85);
    const prey = foesIn(c.rg, c.o.x, c.o.y).find(e => liftable(e) && (e.x - c.o.x) * x + (e.y - c.o.y) * y > 14) || c.e;
    shot.x = prey.x; shot.y = prey.y; shot.dx = c.o.x - x * c.rg * .66; shot.dy = c.o.y - y * c.rg * .66;
    stallCatch(shot, prey, 1);
  }
  q.list.push(shot);
  c.g.away = t;
}

function stallCatch(q, e, cap) {
  if (q.held.length >= cap || !liftable(e) || e.f.champ || e.nem || e.pal) return;
  const id = e.stallId ||= ++W.stalls.serial;
  e.stallHeld = e.held = W.time + q.t + .05;
  q.held.push(id);
}

function goodStalls(f) {
  const q = f?.stalls;
  if (!q) return;
  const ids = a => Array.isArray(a) && a.every(i => Number.isInteger(i) && i > 0 && i <= q.serial);
  if (Number.isInteger(q.serial) && q.serial >= 0 && q.side && Object.values(q.side).every(v => v === 1 || v === -1) && Array.isArray(q.list) && q.list.length <= 64 &&
      q.list.every(a => a && STALL_TIME[a.id] && ['x', 'y', 'a', 'n', 'd', 'rg', 't'].every(k => Number.isFinite(a[k])) &&
        a.t > 0 && a.t <= STALL_TIME[a.id] && a.op?.w === a.id && ids(a.held) && a.held.length <= 5 && ids(a.hit) &&
        (a.id !== 'handlecare' || Number.isFinite(a.dx) && Number.isFinite(a.dy)))) return;
  delete f.stalls;
  for (const e of f.foes || []) if (e.stallHeld) { delete e.stallHeld; delete e.held; delete e.stallId; }
}

Object.assign(MORE, {
  shoulderpole(c) {
    const a = lane(c.o, c.rg, 25, 1), x = Math.cos(a), y = Math.sin(a);
    c.g.swing = c.g.T = .24;
    for (const e of foesIn(c.rg + 25, c.o.x, c.o.y)) {
      const dx = e.x - c.o.x, dy = e.y - c.o.y, p = dx * x + dy * y;
      if (Math.abs(p) > c.rg + e.r || Math.abs(dx * y - dy * x) > e.r + 24) continue;
      hurtFoe(e, c.d * (c.up && Math.abs(p) > c.rg * .65 ? 1.4 : 1), Math.sign(p) * x * 270, Math.sign(p) * y * 270, c.op);
    }
    W.fx.push({ k: 'slit', x: c.o.x, y: c.o.y, a, r: c.rg, c: '#f3ce83', t: .2, T: .2 });
  },
  baskettrap: stallLoad, handlecare: stallLoad, skewer: stallLoad, steamcart: stallLoad,
  coal_fan(c) {
    const a = Math.atan2(c.e.y - c.o.y, c.e.x - c.o.x);
    for (const b of c.up ? [-.57, -.285, 0, .285, .57] : [-.35, 0, .35]) c.go('hoama', 445, c.rg / 445, { r: 15, size: 27, pierce: 1 }, a + b);
  },
});

function stepStalls(dt) {
  const list = W.stalls?.list;
  if (!list?.length || W.over) return;
  for (const q of list) {
    const prev = 1 - q.t / STALL_TIME[q.id];
    q.t = Math.max(0, q.t - dt);
    const x = Math.cos(q.a), y = Math.sin(q.a), travel = q.id === 'steamcart' ? Math.min(q.rg * .97, 290) : Math.min(q.rg, 245);
    const u = 1 - q.t / STALL_TIME[q.id];
    if (q.id === 'steamcart' || q.id === 'skewer') {
      const reach = u * travel;
      for (const e of foesIn(reach + 28, q.x, q.y)) {
        const dx = e.x - q.x, dy = e.y - q.y, along = dx * x + dy * y;
        if (along < prev * travel - e.r - 8 || along > reach + e.r || Math.abs(dx * y - dy * x) > e.r + 22 || q.hit.includes(e.stallId)) continue;
        const n = e.stallId ||= ++W.stalls.serial;
        q.hit.push(n);
        hurtFoe(e, q.d * (q.id === 'steamcart' ? .7 : 1), 0, 0, q.op);
        stallCatch(q, e, q.id === 'steamcart' ? q.up ? 5 : 3 : q.up ? 4 : 3);
      }
    }
    const L = q.held.map(id => W.foes.find(e => e.stallId === id && !e.dead)).filter(Boolean);
    for (const [i, e] of L.entries()) {
      if (q.id === 'handlecare' && u > .35) {
        const v = (u - .35) / .65;
        e.x = q.x + (q.dx - q.x) * v; e.y = q.y + (q.dy - q.y) * v;
      } else if (q.id === 'skewer' || q.id === 'steamcart') {
        const r = Math.max(8, u * travel - i * 27);
        e.x = q.x + x * r; e.y = q.y + y * r;
      } else { e.x = q.x; e.y = q.y; }
      keep(e, e.r);
      if (W.walls) blockAt(e, e.r);
      e.kx = e.ky = 0;
      if (!q.t) { delete e.stallHeld; delete e.held; }
    }
    if (q.t > 0) continue;
    if (q.id === 'skewer') for (const e of L) hurtFoe(e, q.d * .45, x * 245, y * 245, q.op);
    if (q.id === 'baskettrap') boom(q.x, q.y, 42, q.d * (q.up ? 1.45 : 1.15), q.op);
    if (q.id === 'handlecare') {
      const land = L[0] || (q.held.length ? { x: q.dx, y: q.dy } : q);
      boom(land.x, land.y, q.up ? 88 : 67, q.d * 1.3, q.op);
    }
    if (q.id === 'steamcart') {
      const px = q.x + x * travel, py = q.y + y * travel, half = .38 + q.held.length * .15, r = q.up ? 155 : 122;
      for (const e of foesIn(r, px, py)) {
        const dx = e.x - px, dy = e.y - py;
        if (hyp(dx, dy) <= e.r + 32 || angDif(Math.atan2(dy, dx), q.a) < half) hurtFoe(e, q.d, x * 180, y * 180, q.op);
      }
      W.fx.push({ k: 'arc', x: px, y: py, a: q.a, h: half, r, c: '#ff8d46', t: .28, T: .28, hi: 1 });
      puff(px, py, '#ff8d46', 9);
    }
  }
  W.stalls.list = list.filter(q => q.t > 0);
}

function drawStalls() {
  if (W.over) return;
  for (const q of W.stalls?.list || []) {
    const u = 1 - q.t / STALL_TIME[q.id];
    if (q.id === 'baskettrap') put(q.id, 67, q.x, q.y - 10 - (1 - Math.min(1, u * 5)) * 95);
    if (q.id === 'handlecare') {
      put('baskettrap', 56, q.x, q.y - 10, { a: u < .36 ? 1 : .42 });
      put('baskettrap', 56, q.dx, q.dy - 10, { a: u >= .36 ? 1 : .42 });
      if (u > .35 && q.held.length) {
        const v = (u - .35) / .65;
        put('handlecare', 48, q.x + (q.dx - q.x) * v, q.y + (q.dy - q.y) * v - Math.sin(v * Math.PI) * 47 - 25);
      }
    }
    if (q.id === 'skewer' || q.id === 'steamcart') {
      const d = u * (q.id === 'steamcart' ? Math.min(q.rg * .97, 290) : Math.min(q.rg, 245)), c = Math.cos(q.a), s = Math.sin(q.a);
      put(q.id, q.id === 'steamcart' ? 82 : 70, q.x + c * d, q.y + s * d - 10, { rot: q.a });
    }
  }
}

/* ---------- Đợt 157: Tools of the Trade (cymbal, pfan, spindle, lamp + 2 hợp thể) ---------- */
Object.assign(ART, {
  cymbal: [['#e8b83a', el(-16, 4, 24, 34), 6], ['#ffe07a', el(-16, 4, 10, 14), 4], ['#d89e28', el(16, -4, 24, 34), 6], ['#ffe07a', el(16, -4, 10, 14), 4], ['#c8322a', rr(-22, -4, 12, 12, 3), 3], ['#c8322a', rr(10, -12, 12, 12, 3), 3]],
  pfan: [['#fff3da', 'M-36 30L-18 -36Q16 -46 44 -16L22 36Q-6 42 -36 30Z', 6], ['#e8483a', 'M-18 -36Q16 -46 44 -16L36 -4Q12 -28 -14 -20Z', 0], [N, 'M-22 28L-10 -28M-12 31L8 -26M0 32L24 -16M12 33L36 -4', 3, '#a86a3a'], ['#ffd23f', el(4, -6, 10), 3]],
  spindle: [[N, 'M-46 0H46', 9, '#7a4a22'], ['#e0b060', 'M-28 0C-18 -20 18 -20 28 0C18 20 -18 20 -28 0Z', 6], ['#ffd23f', 'M-18 -12Q0 -18 18 -12V12Q0 18 -18 12Z', 4], [N, 'M-12 -12V12M0 -14V14M12 -12V12', 3, '#c87a1a'], ['#fff3da', 'M28 0Q42 -18 46 -32', 4]],
  lamp: [['#c8842a', 'M-26 32H22L28 42H-32Z', 5], ['#ffd23f', 'M-44 -4C-30 -6 -24 4 -14 4C-2 -10 24 -10 34 8C42 6 48 12 44 22C38 30 28 30 22 30C12 38 -10 38 -20 26C-30 18 -36 10 -44 -4Z', 6], ['#fff2a8', 'M-12 8C-2 0 12 0 22 8C10 10 -2 12 -12 18Z', 0], ['#9fd8ff', 'M-32 -8C-44 -20 -32 -36 -18 -38C-12 -46 6 -44 6 -30C-4 -26 -16 -24 -24 -12Z', 4]],
  clashfan: [['#ffd23f', 'M-40 28L-20 -38Q16 -48 44 -14L20 36Q-10 42 -40 28Z', 6], ['#ff8a2e', 'M-20 -38Q16 -48 44 -14L34 0Q10 -26 -14 -20Z', 0], ['#ffe89a', el(6, 2, 18), 5], ['#c8322a', el(6, 2, 7), 3], [N, 'M-28 24L-8 -28M-10 28L18 -24', 3, '#8a4a10']],
  smokemir: [['#3a3052', 'M-32 0C-20 -26 20 -26 32 0C20 26 -20 26 -32 0Z', 6], ['#ff7a2e', 'M-20 -12Q0 -20 20 -12V12Q0 20 -20 12Z', 4], ['#ffe88a', el(0, 0, 8), 3], [N, 'M-46 0H-32M32 0H46', 6, '#ffd23f'], ['#ff9a3a', 'M-26 -24Q0 -46 28 -26Q10 -30 -4 -18Z', 3]],
  thunderclap: [['#3a9a4a', 'M-46 -6H46V6H-46Z', 6], ['#e8b83a', el(-20, 0, 22, 32), 6], ['#ffe07a', el(-20, 0, 9, 13), 4], ['#d89e28', el(20, 0, 22, 32), 6], ['#ffe07a', el(20, 0, 9, 13), 4], ['#fff37a', 'M6 -44L-10 -6H4L-8 44L20 -2H6Z', 5]],
  fanfare: [['#e8313a', 'M-38 28L-18 -38Q18 -48 44 -12L20 36Q-8 42 -38 28Z', 6], ['#ffd23f', 'M-18 -38Q18 -48 44 -12L34 2Q10 -26 -14 -20Z', 0], ['#ff8a2e', star(8, 18, 8, 6, -4), 4], ['#fff3da', el(6, -4, 6), 0], [N, 'M-26 24L-8 -28M-8 28L18 -22', 3, '#7a2018']],
  loomdoom: [['#ffd23f', 'M-34 0C-22 -24 22 -24 34 0C22 24 -22 24 -34 0Z', 6], ['#ff6a2e', 'M-20 -14Q0 -22 20 -14V14Q0 22 -20 14Z', 4], ['#fff8ea', el(0, 0, 9), 4], ['#e8313a', 'M-14 -38H14L10 -18H-10Z', 5], [N, 'M-46 0H-34M34 0H46', 6, '#ffe88a']],
  geniepot: [['#3a3052', 'M-32 -8H32Q38 36 0 42Q-38 36 -32 -8Z', 7], ['#5a4a7a', 'M-24 0H-10Q-12 28 -4 34Q-22 30 -24 0Z', 0], ['#ffd23f', 'M-36 -14H36V-4H-36Z', 5], ['#ff7a2e', 'M-28 -14C-34 -34 -12 -46 0 -36C12 -48 34 -34 26 -14Z', 5], ['#ffe88a', el(0, -24, 10), 0], ['#9fd8ff', 'M-12 -42C-6 -54 12 -54 16 -40C8 -36 -4 -36 -12 -42Z', 3]],
});
Object.assign(POSE, { cymbal: 'slam', pfan: 'slash', spindle: 'cast', lamp: 'throw', clashfan: 'slam', smokemir: 'cast', thunderclap: 'slam', fanfare: 'slash', loomdoom: 'throw', geniepot: 'cast' });
Object.assign(FIRE, { cymbal: FIRE.bua, pfan: FIRE.nonla, spindle: FIRE.no, lamp: FIRE.den, clashfan: FIRE.bua, smokemir: FIRE.phao, thunderclap: FIRE.bua, fanfare: FIRE.phao, loomdoom: FIRE.dep, geniepot: FIRE.den });

const tradeOp = op => { const o = { w: op.w, crit: op.crit || 0 }; for (const k of ['st', 'sd', 'q', 'qv', 'pal', 'cl']) if (op[k] !== undefined) o[k] = op[k]; return o; };
const tradeWork = () => W.trade ||= { lines: [], clouds: [], claps: [] };
function goodTrade(f) {
  const q = f?.trade; if (!q) return;
  const okOp = o => o && typeof o.w === 'string' && Object.hasOwn(WEAPONS, o.w);
  const okL = (L, max, keys) => Array.isArray(L) && L.length <= max && L.every(a => a && keys.every(k => Number.isFinite(a[k])) && okOp(a.op));
  if (!okL(q.lines, 8, ['x0', 'y0', 'x1', 'y1', 'd', 't', 'T']) || !okL(q.clouds, 6, ['x', 'y', 'r', 'd', 't', 'T']) || !okL(q.claps, 8, ['x', 'y', 'r', 'd', 't', 'T'])) delete f.trade;
}
function reflectFan(o, a, half, rg, d, op) { // quét phản đạn địch trong hình quạt
  for (const b of W.bad) {
    if (b.t <= 0) continue;
    const dx = b.x - o.x, dy = b.y - o.y, dist = hyp(dx, dy);
    if (dist > rg + b.r || (dist > 36 && angDif(Math.atan2(dy, dx), a) > half)) continue;
    b.t = 0; const e = nearest(b.x, b.y, 460), ta = e ? Math.atan2(e.y - b.y, e.x - b.x) : a;
    shot({ id: 'gust', x: b.x, y: b.y, vx: Math.cos(ta) * 560, vy: Math.sin(ta) * 560, rot: ta, t: .85, dmg: d * 1.15 + b.dmg * 1.5, size: 36, r: 17, pierce: 2, o: op });
    sparks(b.x, b.y, ta, 5, '#ffe89a', 260);
  }
}
function segDist(px, py, x0, y0, x1, y1) {
  const dx = x1 - x0, dy = y1 - y0, l2 = dx * dx + dy * dy || 1, u = clamp(((px - x0) * dx + (py - y0) * dy) / l2, 0, 1);
  return hyp(px - (x0 + dx * u), py - (y0 + dy * u));
}
function snapThread(L, full) { // cắt hoặc hết giờ: nổ dọc sợi chỉ
  const r = (L.fire ? 54 : 44) * (L.up ? 1.25 : 1) * area(), m = full ? 1 : .55;
  for (const e of W.foes) {
    if (e.dead || e.down > 0) continue;
    if (segDist(e.x, e.y, L.x0, L.y0, L.x1, L.y1) > r + e.r) continue;
    hurtFoe(e, L.d * m * (L.fire ? 1.35 : 1.15), 0, 0, { ...L.op, big: full ? 1 : 0, c: L.fire ? '#ff8a3a' : '#ffe89a' });
    if (!e.dead && L.up) afflict(e, L.fire ? 'burn' : 'bleed', L.d * .25);
  }
  const midx = (L.x0 + L.x1) / 2, midy = (L.y0 + L.y1) / 2;
  W.fx.push({ k: 'zap', pts: [[L.x0, L.y0], [midx, midy], [L.x1, L.y1]], x: midx, y: midy, t: .22, T: .22 });
  if (L.fire) { ring(midx, midy, r * 1.5, '#ff8a3a', .32); puff(midx, midy, '#ff9a3a', 10); if (L.up && full) for (let i = 0; i < 3; i++) { const a = i / 3 * TAU + rnd(1); shot({ id: 'hoama', x: midx, y: midy, vx: Math.cos(a) * 320, vy: Math.sin(a) * 320, v: 420, home: 1, t: 2, dmg: L.d * .55, size: 28, r: 13, o: { ...L.op, dot: 1 } }); } }
  else puff(midx, midy, '#fff3c4', 8);
  if (!quiet('snapThread', .08)) tone(full ? 760 : 480, full ? 1280 : 320, .14, 'triangle', .07);
}
Object.assign(MORE, {
  cymbal(c) {
    const e = crowdIn(c.o, c.rg, 90) || c.e, r = (c.up ? 98 : 78) * area(), q = tradeWork();
    c.g.swing = c.g.T = .28;
    if (q.claps.length >= 8) q.claps.shift();
    q.claps.push({ x: e.x, y: e.y, r, d: c.d, op: tradeOp(c.op), t: .24, T: .24, echo: c.up ? 1 : 0, gold: 0 });
  },
  pfan(c) {
    const a = Math.atan2(c.e.y - c.o.y, c.e.x - c.o.x), half = c.up ? .78 : .6;
    c.g.swing = c.g.T = .24;
    c.cone(half);
    W.fx.push({ k: 'arc', x: c.o.x, y: c.o.y, a, h: half, r: c.rg, c: '#fff3da', t: .2, T: .2 });
    reflectFan(c.o, a, half, c.rg, c.d, c.op);
    for (const b of c.up ? [-.28, 0, .28] : [0]) c.go('gust', 560, c.rg / 560, { size: 38, r: 17, pierce: 2, dmg: c.d * .75 }, a + b);
  },
  spindle(c) {
    const a = Math.atan2(c.e.y - c.o.y, c.e.x - c.o.x), len = Math.min(c.rg, 250), x1 = c.o.x + Math.cos(a) * len, y1 = c.o.y + Math.sin(a) * len, end = { x: x1, y: y1 };
    keep(end, 26); c.go('spindle', 640, len / 640, { size: 34, r: 15, pierce: 3, dmg: c.d * .7 }, a);
    const q = tradeWork(); if (q.lines.length >= 6) q.lines.shift();
    q.lines.push({ x0: c.o.x, y0: c.o.y, x1: end.x, y1: end.y, d: c.d, op: tradeOp(c.op), t: 5.2, T: 5.2, arm: .38, up: c.up ? 1 : 0, fire: 0 });
  },
  lamp(c) {
    const e = crowdIn(c.o, c.rg, 100) || c.e, r = (c.up ? 128 : 102) * area(), q = tradeWork();
    if (q.clouds.length >= 5) q.clouds.shift();
    q.clouds.push({ x: e.x, y: e.y, r, d: c.d, op: tradeOp(c.op), t: 1.35, T: 1.35, up: c.up ? 1 : 0 });
    puff(e.x, e.y, '#9fd8ff', 8);
  },
  clashfan(c) {
    const a = Math.atan2(c.e.y - c.o.y, c.e.x - c.o.x), half = c.up ? .95 : .78, e = crowdIn(c.o, c.rg, 110) || c.e;
    c.g.swing = c.g.T = .3;
    c.cone(half);
    W.fx.push({ k: 'arc', x: c.o.x, y: c.o.y, a, h: half, r: c.rg, c: '#ffe89a', t: .22, T: .22 });
    reflectFan(c.o, a, half, c.rg, c.d, c.op);
    for (const b of c.up ? [-.32, 0, .32] : [-.18, .18]) c.go('gust', 600, c.rg / 600, { size: 42, r: 19, pierce: 3, dmg: c.d * .65 }, a + b);
    const q = tradeWork(); if (q.claps.length >= 8) q.claps.shift();
    q.claps.push({ x: e.x, y: e.y, r: (c.up ? 114 : 92) * area(), d: c.d * .95, op: tradeOp(c.op), t: .24, T: .24, echo: c.up ? 1 : 0, gold: 1 });
  },
  smokemir(c) {
    const a = Math.atan2(c.e.y - c.o.y, c.e.x - c.o.x), len = Math.min(c.rg, 275), end = { x: c.o.x + Math.cos(a) * len, y: c.o.y + Math.sin(a) * len };
    keep(end, 26); c.go('smokemir', 680, len / 680, { size: 40, r: 18, pierce: 4, dmg: c.d * .72 }, a);
    const q = tradeWork(); if (q.lines.length >= 6) q.lines.shift();
    q.lines.push({ x0: c.o.x, y0: c.o.y, x1: end.x, y1: end.y, d: c.d, op: tradeOp(c.op), t: 5.2, T: 5.2, arm: .38, up: c.up ? 1 : 0, fire: 1 });
  },
  thunderclap(c) {
    c.g.swing = c.g.T = .32; if (c.mine) jolt(3);
    ring(c.o.x, c.o.y, c.rg, '#ffe89a', .26);
    for (const q of W.foes) { const l = hyp(q.x - c.o.x, q.y - c.o.y) || 1; if (l < c.rg + q.r) hurtFoe(q, c.d * .85, (q.x - c.o.x) / l * 320, (q.y - c.o.y) / l * 320, c.op); }
    const L = foesIn(420 * area(), c.o.x, c.o.y).sort((u, v) => hyp(v.x - c.o.x, v.y - c.o.y) - hyp(u.x - c.o.x, u.y - c.o.y));
    const q = tradeWork(), n = c.up ? 4 : 2;
    for (let i = 0; i < n && i < L.length; i++) {
      if (q.claps.length >= 8) q.claps.shift();
      q.claps.push({ x: L[i].x, y: L[i].y, r: (c.up ? 105 : 88) * area(), d: c.d * .9, op: tradeOp(c.op), t: .22 + i * .06, T: .22 + i * .06, echo: 0, gold: 1, bolt: 1 });
    }
  },
  fanfare(c) {
    const a = Math.atan2(c.e.y - c.o.y, c.e.x - c.o.x), half = c.up ? .95 : .76;
    c.g.swing = c.g.T = .26;
    W.fx.push({ k: 'arc', x: c.o.x, y: c.o.y, a, h: half, r: c.rg * .7, c: '#ffe89a', t: .22, T: .22 });
    reflectFan(c.o, a, half, c.rg * .78, c.d, c.op);
    for (const b of c.up ? [-.42, -.21, 0, .21, .42] : [-.25, 0, .25]) c.go('dan1', 680, c.rg / 680, { size: 26, r: 12, end: 'boom', pop: c.up ? 2 : 1, dmg: c.d * (c.up ? .78 : .95) }, a + b);
  },
  loomdoom(c) {
    c.go('loomdoom', 640, c.rg / 640, { size: 40, r: 17, spin: 20, kb: .22, bounce: c.up ? 5 : 3, flare: 1 });
    const q = tradeWork(), L = foesIn(c.rg, c.o.x, c.o.y), p1 = c.e, p2 = L.find(e => e !== p1 && hyp(e.x - p1.x, e.y - p1.y) > 40);
    const addLine = (a, b) => { if (q.lines.length >= 6) q.lines.shift(); q.lines.push({ x0: a.x, y0: a.y, x1: b.x, y1: b.y, d: c.d * .95, op: tradeOp(c.op), t: 4.8, T: 4.8, arm: .32, up: c.up ? 1 : 0, fire: 1 }); };
    addLine(c.o, p1);
    if (c.up && p2) addLine(p1, p2);
  },
  geniepot(c) {
    const e = crowdIn(c.o, c.rg, 120) || c.e, r = (c.up ? 148 : 120) * area(), q = tradeWork();
    if (q.clouds.length >= 5) q.clouds.shift();
    q.clouds.push({ x: e.x, y: e.y, r, d: c.d, op: tradeOp(c.op), t: 1.2, T: 1.2, up: c.up ? 1 : 0, genie: 1 });
    puff(e.x, e.y, '#ff9a3a', 10);
  },
});

function stepTrade(dt) {
  const q = W.trade; if (!q || W.over) return;
  const p = W.p;
  for (const c of q.claps) {
    c.t -= dt; if (c.t > 0) continue;
    const hit = [];
    for (const e of foesIn(c.r, c.x, c.y)) {
      const l = hyp(e.x - c.x, e.y - c.y) || 1;
      hurtFoe(e, c.d, -(e.x - c.x) / l * 140, -(e.y - c.y) / l * 140, { ...c.op, big: 1, c: c.gold ? '#ffe89a' : '#ffd23f' });
      if (!e.dead) afflict(e, c.bolt ? 'shock' : 'stun');
      hit.push(e);
    }
    if (c.bolt) {
      W.fx.push({ k: 'zap', pts: [[c.x + 26, c.y - 280], [c.x - 14, c.y - 140], [c.x, c.y]], x: c.x, y: c.y, t: .2, T: .2 });
      for (const e of hit.slice(0, 2)) { const t = nearest(e.x, e.y, 210, new Set([e])); if (t) bolt(e.x, e.y, t, c.d * .55, c.op); }
    }
    ring(c.x, c.y, c.r, c.gold ? '#ffe89a' : '#ffd23f', .3); puff(c.x, c.y, '#ffe89a', 9); jolt(3.5);
    if (!quiet('cymbal', .08)) { noise(3400, 1400, .14, .22, 1.2); tone(920, 620, .14, 'triangle', .07); }
    if (c.echo) { c.echo = 0; c.t = .22; c.T = .22; c.r *= 1.18; c.d *= .6; }
  }
  q.claps = q.claps.filter(c => c.t > 0);
  for (const c of q.clouds) {
    c.t -= dt;
    suck(c.x, c.y, c.r, dt, c.genie ? 235 : c.up ? 210 : 165);
    if (c.genie && (c.tick = (c.tick || 0) - dt) <= 0) {
      c.tick = .3;
      for (const e of foesIn(c.r * .85, c.x, c.y)) hurtFoe(e, c.d * .22, 0, 0, { ...c.op, dot: 1, c: '#ff9a3a' });
    }
    if (c.t <= 0) {
      const br = c.r * (c.up ? 1.12 : .95);
      boom(c.x, c.y, br, c.d * (c.genie ? 1.5 : c.up ? 1.55 : 1.3), { ...c.op, big: 1, c: '#ff8a3a' });
      for (const e of foesIn(br, c.x, c.y)) if (!e.dead) afflict(e, 'burn', c.d * .35);
      if (c.genie) {
        const m = c.up ? 5 : 3;
        for (let i = 0; i < m; i++) { const a = i / m * TAU + rnd(.5); shot({ id: 'hoama', x: c.x, y: c.y, vx: Math.cos(a) * 340, vy: Math.sin(a) * 340, v: 440, home: 1, t: 2, dmg: c.d * .55, size: 30, r: 14, o: { ...c.op, dot: 1 } }); }
      }
      puff(c.x, c.y, '#ff9a3a', 12);
    }
  }
  q.clouds = q.clouds.filter(c => c.t > 0);
  for (const L of q.lines) {
    L.t -= dt; if (L.arm > 0) L.arm = Math.max(0, L.arm - dt);
    if (L.fire) { const mx = (L.x0 + L.x1) / 2, my = (L.y0 + L.y1) / 2; suck(mx, my, 150, dt, 130); }
    if (L.arm <= 0 && segDist(p.x, p.y, L.x0, L.y0, L.x1, L.y1) < 24) { snapThread(L, 1); L.t = 0; }
    else if (L.t <= 0) snapThread(L, 0);
  }
  q.lines = q.lines.filter(L => L.t > 0);
}

function drawTrade(top) {
  const q = W.trade; if (!q || W.over) return;
  if (!top) {
    for (const c of q.clouds) {
      const u = clamp(1 - c.t / c.T, 0, 1);
      cx.save(); cx.globalAlpha = .26 + u * .22; cx.fillStyle = u > .72 ? '#ff8a3a' : '#8fd0ff';
      cx.beginPath(); cx.arc(c.x, c.y, c.r * (1 - u * .28), 0, TAU); cx.fill();
      cx.globalAlpha = .8; cx.strokeStyle = u > .72 ? '#ffe15a' : '#d8f0ff'; cx.lineWidth = 3; cx.stroke(); cx.restore();
    }
    for (const L of q.lines) {
      const hot = L.arm <= 0, al = Math.min(1, L.t * 2);
      cx.save(); cx.globalAlpha = al; cx.lineCap = 'round';
      cx.strokeStyle = INK; cx.lineWidth = hot ? 7 : 5; cx.beginPath(); cx.moveTo(L.x0, L.y0); cx.lineTo(L.x1, L.y1); cx.stroke();
      cx.strokeStyle = L.fire ? '#ff8a3a' : hot ? '#ffe15a' : '#fff3da'; cx.lineWidth = hot ? 3.5 : 2.5; cx.stroke();
      cx.fillStyle = L.fire ? '#ffcf4a' : '#fff3da'; for (const [x, y] of [[L.x0, L.y0], [L.x1, L.y1]]) { cx.beginPath(); cx.arc(x, y, 5, 0, TAU); cx.fill(); }
      cx.restore();
    }
    return;
  }
  for (const c of q.claps) {
    const u = clamp(1 - c.t / c.T, 0, 1), gap = c.r * .65 * (1 - u);
    put(c.gold ? 'clashfan' : 'cymbal', 52, c.x - gap, c.y - 10, { flip: -1 });
    put(c.gold ? 'clashfan' : 'cymbal', 52, c.x + gap, c.y - 10);
  }
}

// Súng đồ chơi: tia chỉ để vẽ. Vết mực nằm trên con quái nên đi theo bản lưu.
Object.assign(ART, {
  runmill: [['#25374e', 'M-43 -10H-25L-15 -21H27L44 -13V2H7L-4 14H-13L-22 34H-37L-31 10H-43Z', 6],
    ['#52cbbc', 'M-26 -15H30V1H-26Z', 5], ['#ffdb77', el(1, -7, 14), 5], [N, 'M1 -15V1M-7 -7H9', 3, '#926447'], ['#f8f3de', 'M32 -13H47V1H32Z', 5]],
  backpay: [['#653d81', 'M-41 -15H41L47 -7V9L36 16H5L-7 35H-23L-16 15H-39L-47 7V-6Z', 6],
    ['#ffad63', 'M-38 -14H-20V11H-38ZM20 -14H38V11H20Z', 4], ['#dfb5f6', 'M-13 -11H13V9H-13Z', 4], [N, 'M-6 -4L-1 1L-6 6M6 -4L1 1L6 6', 3, '#59416a']],
  rubberstamp: [['#95384e', 'M-36 -22H18L34 -14V13H-1L-10 35H-24L-20 12H-36Z', 6],
    ['#f7a6b4', 'M-32 -19H15V-1H-32Z', 4], ['#fff0d7', rr(23, -21, 20, 39, 4), 6], ['#ffce82', rr(-23, -42, 28, 20, 5), 5], [N, 'M36 -12V10', 4, '#b94763']],
  runmill_v: [['#24385a', 'M-46 -15H-27L-20 -30H9L22 -20H43L48 -13V9H14L2 19H-12L-23 38H-40L-31 12H-46Z', 6],
    ['#65e5dc', 'M-39 -12H41V4H-39Z', 5], ['#ffe087', el(-3, -8, 17), 5], ['#faf1c9', 'M-6 -20L4 -14L8 -3L-2 5L-14 -1L-12 -13Z', 4],
    [N, 'M19 -11V4M29 -11V4M39 -11V4', 3, '#24385a']],
  backpay_v: [['#3d215c', 'M-29 -28H29L47 -18V17L29 24H9L-5 40H-24L-16 23H-29L-47 17V-18Z', 6],
    ['#f6a750', 'M-47 -19H-29V18H-47Z M29 -19H47V18H29Z', 5], ['#ba78ea', 'M-26 -20H26V19H-26Z', 5],
    ['#fff0a0', 'M0 -16L6 -5L18 0L6 5L0 16L-6 5L-18 0L-6 -5Z', 4], [N, 'M-46 -3H-32M32 -3H46', 4, '#5b3070']],
  rubberstamp_v: [['#8a224b', 'M-44 -22H12L23 -29H39L48 -19V18L37 25H0L-14 41H-32L-25 16H-44Z', 6],
    ['#ff86af', 'M-39 -17H19V5H-39Z', 4], ['#ffc96a', rr(-33, -43, 38, 24, 5), 5],
    ['#fff0b9', 'M35 -24L46 -13V13L35 21L24 13V-13Z', 5], [N, 'M-26 -6L-19 0L-7 -12M34 -10V9', 4, '#9f3357']],
  rubberseal: [['#f599b2', 'M0 -39L13 -31L30 -29L32 -13L40 0L32 14L30 30L14 31L0 39L-13 31L-30 29L-32 14L-40 0L-32 -13L-30 -29L-13 -31Z', 7],
    [N, 'M-15 -5L-5 8L16 -12', 7, '#8b3850']],
});
Object.assign(POSE, { runmill: 'shoot', backpay: 'shoot', rubberstamp: 'shoot' });
Object.assign(FIRE, { runmill: FIRE.sung, backpay: FIRE.sung, rubberstamp: FIRE.dep });

// Biến thể ngoại hình giữ cùng hình dáng theo cấp, thêm màu và dấu riêng.
const LUCKY_PALETTES = {
  runmill: { base: ['#25184b', '#fb51ba', '#6cfff9', '#2dc8e9', '#bffcff'], v: ['#2c1558', '#ff57c3', '#65fff1', '#defff7', '#2c1558'], accent: '#65fff1', sigil: 'M-39 -24H-34V-29H-28V-24H-23V-19H-28V-14H-34V-19H-39Z' },
  backpay: { base: ['#152344', '#b18df9', '#88dcff', '#554787'], v: ['#172746', '#cfa5fb', '#70a9eb', '#dcf7ff', '#172746'], accent: '#e2f8ff', sigil: 'M-11 -25H11L6 -33H-6Z' },
  rubberstamp: { base: ['#701842', '#fb7195', '#ffdfc4', '#ffb9cd', '#bd315a'], v: ['#701842', '#fd5887', '#ffccdc', '#ffe4c0', '#bd315a'], accent: '#fff3cf', sigil: 'M-33 -25L-39 -31L-36 -37L-30 -37L-26 -31Z' },
};
for (const [id, q] of Object.entries(LUCKY_PALETTES)) {
  for (const [suffix, colors] of [['', q.base], ['_v', q.v]]) {
    ART['neon_' + id + suffix] = ART[id + suffix].map(([fill, path, weight, stroke], i) => fill === N ? [fill, path, weight, colors[i] || stroke] : [colors[i] || fill, path, weight, stroke]);
    ART['neon_' + id + suffix].push([q.accent, q.sigil, 3]);
  }
}
Object.assign(ART, {
  lucky_ticket: [['#f995c6', 'M-43 -25H43V-12Q25 0 43 12V25H-43V12Q-25 0 -43 -12Z', 6], ['#ffe2a5', 'M0 -17L6 -6L18 0L6 6L0 17L-6 6L-18 0L-6 -6Z', 4]],
  lucky_mark: [['#ffc863', el(0, 0, 34), 6], ['#f28584', el(0, 0, 25), 4], ['#fff1ac', 'M0 -18L5 -5L18 0L5 5L0 18L-5 5L-18 0L-5 -5Z', 4]],
  lucky_frame: [['#76436a', rr(-37, -35, 74, 70, 8), 6], ['#ffd69b', rr(-24, -22, 48, 44, 4), 4], ['#fff5b4', 'M-34 -32H-25V-24H-34Z M25 -32H34V-24H25Z M-34 24H-25V32H-34Z M25 24H34V32H25Z', 3]],
  lucky_curtain: [['#f68dc2', 'M0 -43L9 -16L35 -26L23 -6L44 5L19 10L22 37L0 24L-22 37L-19 10L-44 5L-23 -6L-35 -26L-9 -16Z', 5], ['#ffdd77', 'M0 -25L6 -7L24 0L6 7L0 25L-6 7L-24 0L-6 -7Z', 4]],
});

const TUNE_PRICE = [22, 40, 65, 165];
const TUNE_V = {
  runmill: ['Overdrive', 'Running for a quarter-second fires a longer, wider piercing shot.'],
  backpay: ['Triple Entry', 'Hits up to three foes behind you with stronger return fire.'],
  rubberstamp: ['Seal of Approval', 'Marks last 4 seconds and burst farther for more damage.'],
};
function tuneNote(id, lv) {
  const [name, desc] = TUNE_V[id];
  return `<div class="tune-preview">${img(gunPic({ id, lv: 5 }), 60)}<div><b>V · ${name}</b><small>${lv < 5 ? `IV → V in shop · ${TUNE_PRICE[3]} gems<br>` : ''}+50% base damage · 12% shorter cooldown vs. IV</small>${desc}</div></div>`;
}
function tuneOffer(w) {
  const price = w && tuneOnly(w.id) && TUNE_PRICE[w.lv - 1];
  return price ? { id: w.id, price, gun: true } : null;
}
function tuneBtn(r, w) {
  const offer = tuneOffer(w);
  if (!offer) return '';
  const price = priceOf(r, offer);
  return `<button class="gold" data-tune="${armKey(w)}" ${r.cash < price || tooWeak(r, offer) ? 'disabled' : ''}>Tune Up${w.lv === 4 ? ' V' : ''} ${ic('ngoc', 'Gems')}${price}</button>`;
}
function tuneGun(r, w) {
  if (G.phase !== 'shop' || r !== G.run || !arms(r).includes(w)) return false;
  const offer = tuneOffer(w);
  if (!offer || tooWeak(r, offer)) return false;
  const price = priceOf(r, offer);
  if (r.cash < price) return false;
  r.cash -= price;
  spend(r, price);
  afterBuy(r, offer);
  w.lv++;
  syncHp(r);
  fresh = w.lv;
  S.up();
  return true;
}
function galleryHit(c, e, dmg, color) {
  const dx = e.x - c.x, dy = e.y - c.y, a = Math.atan2(dy, dx);
  W.fx.push({ k: 'beam', x: c.x, y: c.y, a, l: hyp(dx, dy), r: 2.5, c: luckyTint(c, color), t: .11, T: .11 });
  hurtFoe(e, dmg, Math.cos(a) * 65, Math.sin(a) * 65, c.op);
}
Object.assign(MORE, {
  runmill(c) {
    if (!c.mine || (W.p.trot || 0) < (c.up ? .25 : .5)) return galleryHit(c, c.e, c.d, '#8de6de');
    const v = c.g.lv === 5;
    ray(c.x, c.y, c.a, c.rg * (v ? 1.25 : 1.05), v ? 30 : c.up ? 15 : 7, c.d, v ? { ...c.op, c: '#83fff0' } : c.op, undefined, luckyTint(c, '#ffc21f'));
  },
  backpay(c) {
    const v = c.g.lv === 5, dx = c.e.x - c.o.x, dy = c.e.y - c.o.y;
    const back = foesIn(c.rg, c.o.x, c.o.y)
      .filter(e => e !== c.e && !e.pup && (e.x - c.o.x) * dx + (e.y - c.o.y) * dy < 0)
      .slice(0, v ? 3 : c.up ? 2 : 1);
    galleryHit(c, c.e, c.d, '#f6c693');
    for (const e of back) galleryHit(c, e, c.d * (v ? .8 : c.up ? .62 : .72), '#d7a6ff');
  },
  rubberstamp(c) {
    const v = c.g.lv === 5, e = c.e, marked = e.rubberUntil > W.time, hp = e.hp;
    galleryHit(c, e, c.d, '#ff98bc');
    if (e.hp === hp && !e.dead) return;
    if (marked) {
      delete e.rubberUntil;
      const size = (v ? 130 : c.up ? 90 : 64) * area();
      ring(e.x, e.y, size, luckyTint(c, '#ff98bc'), .3);
      puff(e.x, e.y, '#ffbaca', 6);
      for (const q of foesIn(size, e.x, e.y)) hurtFoe(q, c.d * (v ? .9 : .65), 0, 0, { ...c.op, dot: 1, c: '#ff98bc' });
    } else if (!e.dead) e.rubberUntil = W.time + (v ? 4 : c.up ? 3 : 2);
  },
});
