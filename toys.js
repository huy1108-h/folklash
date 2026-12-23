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
