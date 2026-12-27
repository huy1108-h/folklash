// Split Decision: vũ khí lên cấp 4 thì chọn 1 trong 2 kiểu đánh, mỗi kiểu đánh khác hẳn chứ không chỉ thêm số.
// Kiểu đã chọn nằm ở w.sp (1 hoặc 2), đổi lại được tới khi vào wave kế. Chưa chọn thì vũ khí cấp 4 vẫn đánh như cũ.
// Mỗi kiểu: name, s: một câu ngắn, rg: nhân tầm đánh, go(c): ra đòn (c giống MORE trong weapons.js), demo(u): cảnh diễn trên thẻ.
// Viên đạn của shot() có thêm ba móc: tick(s, dt) mỗi bước, on(e, s) lúc trúng, fin(s) lúc hết giờ.
Object.assign(ART, {
  mang: [['#8fbf4a', 'M-16 40Q-22 -4 0 -48Q22 -4 16 40Z', 7], ['#c8e07a', 'M-9 34Q-12 -4 -1 -34Q0 0 -1 34Z', 0], ['#5f8f2e', 'M4 36Q14 14 6 -18Q18 6 14 38Z', 0], [N, 'M-15 18Q0 6 14 20M-14 -2Q0 -12 11 0', 4, '#4a7024']],
  dungball: [['#8a5a34', el(0, 0, 42), 7], ['#b07c4c', el(-10, -12, 20, 17), 0], ['#6a4226', 'M8 14Q28 10 34 -6Q38 22 12 34Q-8 38 -22 28Q-2 28 8 14Z', 0], ['#d8b070', 'M-26 6l12 3l-3 5zM2 -30l12 4l-6 4zM14 2l10 -5l0 7z', 0]],
  crumb: [['#e0a04a', 'M-30 -14Q-10 -36 16 -26Q40 -14 32 12Q18 34 -10 28Q-38 20 -30 -14Z', 7], ['#fff0c8', 'M-20 -8Q-6 -22 12 -16Q26 -8 20 8Q8 20 -8 14Q-24 8 -20 -8Z', 0]],
  nota: [['#ffd23f', el(-16, 28, 18, 13), 6], ['#ffd23f', 'M-4 28V-42Q26 -34 30 -4Q18 -18 6 -18V28Z', 6], ['#fff6c8', el(-20, 24, 6, 4), 0]],
  net: [[N, 'M-44 -10Q-30 -44 0 -46Q30 -44 44 -10Q46 24 20 42Q0 50 -20 42Q-46 24 -44 -10ZM-34 -32Q0 -8 34 -32M-46 0Q0 26 46 0M-36 28Q0 44 36 28M-22 -42Q-40 0 -20 42M0 -46V46M22 -42Q40 0 20 42', 11, INK], [N, 'M-44 -10Q-30 -44 0 -46Q30 -44 44 -10Q46 24 20 42Q0 50 -20 42Q-46 24 -44 -10ZM-34 -32Q0 -8 34 -32M-46 0Q0 26 46 0M-36 28Q0 44 36 28M-22 -42Q-40 0 -20 42M0 -46V46M22 -42Q40 0 20 42', 5, '#f0dfb4']],
  cheese: [['#ffc22e', 'M-46 2C-48 -16 -30 -18 -24 -26C-14 -40 4 -28 16 -32C32 -36 36 -18 44 -10C52 2 42 14 34 18C28 30 10 24 0 30C-14 38 -26 24 -36 20C-44 16 -46 10 -46 2Z', 6], ['#ffe58a', 'M-36 -4C-30 -16 -14 -24 -2 -20C-12 -12 -26 -8 -36 -4ZM8 14C18 14 28 8 34 0C36 10 22 22 8 14Z', 0], ['#e89a1e', el(-16, 8, 7, 5), 0], ['#e89a1e', el(16, -14, 6, 4), 0], ['#d8321e', el(-4, -6, 9, 7), 0], ['#d8321e', el(26, 6, 8, 6), 0], ['#ff7a5a', el(-6, -8, 4, 3), 0], ['#ff7a5a', el(24, 4, 3.4, 2.6), 0]],
  shard: [['#bfeeff', 'M46 0L10 -16L-42 -7L-30 0L-42 7L10 16Z', 7], ['#ffffff', 'M40 -1L10 -11L-30 -4L10 -3Z', 0]],
  i_split: [[N, 'M0 44V8Q0 -8 -26 -12V-20M0 8Q0 -8 26 -12V-20', 20, INK], [N, 'M0 44V8Q0 -8 -26 -12V-20M0 8Q0 -8 26 -12V-20', 10, '#ffd23f'], ['#ffd23f', 'M-26 -48L-8 -20H-44ZM26 -48L44 -20H8Z', 6]],
});
const again = gap => (s, dt) => { if ((s.cool = (s.cool ?? gap) - dt) <= 0) { s.cool = gap; s.hit.clear(); } }; // trúng lại mỗi con sau một nhịp
const still = o => shot({ vx: 0, vy: 0, pierce: 1e6, kb: 0, r: -1e3, ...o }); // thứ đứng yên hoặc tự đi bằng tick; không khai r thì không chạm vào ai
const whirl = (o, r, d, k, op) => { for (const q of foesIn(r, o.x, o.y)) { const l = hyp(q.x - o.x, q.y - o.y) || 1; hurtFoe(q, d, (q.x - o.x) / l * k, (q.y - o.y) / l * k, op); } };
const thick = (L, r) => { let b = L[0], n = -1; for (const e of L) { const q = L.filter(z => hyp(z.x - e.x, z.y - e.y) < r).length + (e.f.boss ? 5 : 0); if (q > n) { n = q; b = e; } } return b; }; // con đứng chỗ đông nhất
const lane = (o, r, w, b = 0) => { let A = 0, n = -1; const L = foesIn(r, o.x, o.y); for (const e of L.slice(0, 12)) { const a = Math.atan2(e.y - o.y, e.x - o.x), x = Math.cos(a), y = Math.sin(a); let q = 0; for (const z of L) { const dx = z.x - o.x, dy = z.y - o.y, u = dx * x + dy * y; if (Math.abs(dy * x - dx * y) < z.r + w && u > -r * b) q += z.f.boss ? 6 : z.f.champ ? 3 : 1; } if (q > n) { n = q; A = a; } } return A; }; // hướng quét trúng nhiều con nhất
const gone = o => o !== W.p && o !== W.buddy && !(o.t > 0); // phân thân đã tan
const sprout = (x, y, wait, d, op) => still({ id: 'mang', x, y, t: wait + .42, size: 1, hide: 1, dmg: d, o: op, tick(s) { if (s.t > .42) return; if (s.hide) { s.hide = 0; s.r = 25; if (Math.random() < .4) puff(x, y + 12, '#b9d88a', 2); } s.size = 50 * Math.min(1, (.42 - s.t) * 11) * Math.min(1, s.t * 9); } });
const rainArrow = (e, wait, d, op) => still({ id: 'ten', x: 0, y: 0, t: wait + .3, rot: Math.PI / 2, size: 40, hide: 1, o: op, tick(s) { if (s.t > .3) return; if (s.hide) { s.hide = 0; s.tx = e.x + rnd(-30, 30); s.ty = e.y + rnd(-22, 22); s.x = s.tx; } s.y = s.ty - s.t * 1500; }, fin(s) { puff(s.tx, s.ty, '#e8d0a0', 2); ring(s.tx, s.ty, 34, '#fff3da', .16); for (const q of foesIn(30, s.tx, s.ty)) hurtFoe(q, d, 0, 0, op); } });
const toss = (c, m, v, lo, hi) => { const l = hyp(c.o.x - m.x, c.o.y - m.y) || 1, T = clamp(hyp(m.x - c.x, m.y - c.y) / v, lo, hi), k = Math.min(l * .7, m.f.spd * (m.sp || 1) * T * .8); return { T, lob: 1, vx: (m.x + (c.o.x - m.x) / l * k - c.x) / T, vy: (m.y + (c.o.y - m.y) / l * k - c.y) / T }; }; // ném vòng, đón đầu con đang đi tới
const pop = (x, y, r, d, op, c) => { ring(x, y, r, c, .26); puff(x, y, c, 6); W.fx.push({ k: 'flash', x, y, r: r * .6, t: .09, T: .09 }); if (!quiet('pop', .06)) { noise(1100, 300, .14, .2, .9); tone(260, 120, .1, 'triangle', .06); } whirl({ x, y }, r, d, 180, op); };
const skyBolt = (x, y) => W.fx.push({ k: 'zap', pts: [[x + 30, y - 330], [x - 14, y - 170], [x, y]], x, y, t: .2, T: .2 }, { k: 'flash', x, y, r: 28, t: .1, T: .1 });
const offLine = (x, y, ax, ay, bx, by) => { const dx = bx - ax, dy = by - ay, u = clamp(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1), 0, 1); return hyp(x - ax - dx * u, y - ay - dy * u); }; // cách một đoạn thẳng bao xa
const W2 = 150, H2 = 86, HX = 28, HY = 50, MX = 75, MY = 47; // khung diễn trên thẻ
const seg = (u, a, b) => clamp((u - a) / (b - a), 0, 1), spinAt = (u, n) => u * TAU * n;
const SPLIT = {
  nonla: [{ name: 'Brim Reaper', s: 'Splits in two at the far end and mows its way back',
    go(c) { const { g, o, d, op } = c, v = 430; g.away = .95; for (const b of [-.26, .26]) c.go('nonla', v, c.rg / v, { pierce: 99, size: 42, r: 19, spin: 14, dmg: d * .85, fin(s) { puff(s.x, s.y, '#fff3da', 3); for (const m of [-1, 1]) { const a = s.rot + m * 1.3; shot({ id: 'nonla', x: s.x, y: s.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: .3, ret: o, g, pierce: 99, size: 33, r: 17, spin: 16 * m, dmg: d * .85, o: op, hi: 1 }); } } }, c.a + b); },
    demo: u => u < .4 ? [['nonla', HX + seg(u, 0, .4) * 74, HY - seg(u, 0, .4) * 5, 30, spinAt(u, 5)]] : [-1, 1].map(m => { const q = seg(u, .4, .95); return ['nonla', 102 - q * 74, 45 + q * 5 + m * Math.sin(q * Math.PI) * 28, 23, spinAt(u, 6) * m]; }) },
  { name: 'Hard Hat', s: 'Three hats circle you and block enemy shots', mid: 1,
    go(c) { const { g, o, d, op } = c, L = g.hats = (g.hats || []).filter(s => !s.dead); g.away = 3.2; if (L.length) { for (const s of L) { s.t = 3.4; s.dmg = d * 1.35; } return; } const hit = again(.42); for (let i = 0; i < 3; i++) L.push(still({ id: 'nonla', x: o.x, y: o.y, t: 3.4, dmg: d * 1.35, size: 46, r: 25, spin: 13, o: op, hi: 1, an: i / 3 * TAU + g.i * .5, up: 0, tick(s, dt) { if (gone(o)) return void (s.dead = true); hit(s, dt); s.an += dt * 3.3; s.up = Math.min(1, s.up + dt * 4); const l = (104 + g.i % 2 * 26) * s.up * Math.min(1, s.t * 5); s.x = o.x + Math.cos(s.an) * l; s.y = o.y - 4 + Math.sin(s.an) * l; for (const b of W.bad) if (b.t > 0 && hyp(b.x - s.x, b.y - s.y) < 24 + b.r) { b.t = 0; sparks(b.x, b.y, s.an, 4, '#fff8ea', 240); tally('swat'); if (!quiet('swat', .06)) tone(1100, 1800, .07, 'triangle', .07); } } })); },
    demo: u => [...[0, 1, 2].map(i => ['nonla', MX + Math.cos(spinAt(u, 1) + i * TAU / 3) * 29, MY + Math.sin(spinAt(u, 1) + i * TAU / 3) * 27, 25, spinAt(u, 4)]), ...(u % .5 < .28 ? [['.', 150 - (u % .5) / .28 * 38, MY - 4, 5]] : [])] }],
  tre: [{ name: 'Shoot First', s: 'Two rings of bamboo shoots burst out of the ground', mid: 1, rg: 1.25,
    go(c) { const { g, o, d, op } = c, r = c.rg / 1.25; g.swing = g.T = .34; if (c.mine) jolt(3); op.burn = 1; whirl(o, r, d * .7, 300, op); for (const [m, n, w] of [[1.15, 9, .14], [1.75, 13, .28]]) for (let i = 0; i < n; i++) { const a = c.a + (i + m) / n * TAU; sprout(o.x + Math.cos(a) * r * m, o.y + Math.sin(a) * r * m, w, d * .55, op); } },
    demo: u => [...[[22, 7, .15], [36, 11, .35]].flatMap(([l, n, w]) => Array.from({ length: n }, (_, i) => ['mang', MX + Math.cos(i / n * TAU) * l * 1.45, MY + 4 + Math.sin(i / n * TAU) * l * .95, 19 * seg(u, w, w + .12) * (1 - seg(u, .72, .85)), 0])), ...(u < .25 ? [['tre', MX + Math.cos(spinAt(u, 4)) * 15, MY + Math.sin(spinAt(u, 4)) * 15, 30, spinAt(u, 4)]] : [])] },
  { name: 'Whirl Tour', s: 'Flies off like a fan blade, then comes home', rg: 2.3,
    go(c) { const v = 370, a2 = again(.2); c.g.away = 1.5; c.op.burn = 1; if (c.mine) kick(c.a, 3); c.go('tre', v, Math.min(.85, hyp(c.e.x - c.x, c.e.y - c.y) / v + .22), { ret: c.o, g: c.g, pierce: 1e6, size: 124, r: 54, spin: 21, kb: .22, dmg: c.d * .62, tick: a2 }, c.a); },
    demo: u => { const q = Math.sin(seg(u, 0, .92) * Math.PI); return [['tre', HX + q * 78, HY - q * 4, 46, spinAt(u, 7)]]; } }],
  riu: [{ name: 'Splitting Headache', s: 'Bursts into eight small axes',
    go(c) { const { d, op } = c; c.g.away = .4; c.go('riu', 420, c.rg / 420 * .85, { pierce: 99, spin: 13, size: 46, r: 22, kb: .4, dmg: d * .9, fin(s) { ring(s.x, s.y, 60, '#ffd23f', .2); puff(s.x, s.y, '#fff3da', 6); jolt(3); for (let i = 0; i < 8; i++) { const a = s.rot + i / 8 * TAU; shot({ id: 'riu', x: s.x, y: s.y, vx: Math.cos(a) * 430, vy: Math.sin(a) * 430, t: .42, pierce: 3, spin: 18, size: 27, r: 14, kb: .2, dmg: d * .8, o: op, hi: 1 }); } } }); },
    demo: u => u < .42 ? [['riu', HX + seg(u, 0, .42) * 72, HY - seg(u, 0, .42) * 5, 32, spinAt(u, 4)]] : Array.from({ length: 8 }, (_, i) => { const q = seg(u, .42, .85); return ['riu', 100 + Math.cos(i / 8 * TAU) * q * 46, 45 + Math.sin(i / 8 * TAU) * q * 46, 18 * (1 - seg(u, .8, .88)), spinAt(u, 6)]; }) },
  { name: 'Axe-ponential', s: 'Grows bigger and meaner the farther it flies', rg: 1.35,
    go(c) { const { d } = c, v = 350; c.g.away = .6; if (c.mine) kick(c.a, 3); c.go('riu', v, c.rg * 1.35 / v, { pierce: 99, spin: 11, size: 44, r: 21, kb: .5, end: 'boom', dmg: d * 1.15, z: 0, tick(s, dt) { s.z += dt; const q = 1 + s.z * 1.15; s.size = 44 * q; s.r = 21 * q; s.dmg = d * (1.15 + s.z * 1.9); } }); },
    demo: u => { const q = seg(u, .05, .9); return [['riu', HX + q * 100, HY - q * 6, 20 + q * 50, spinAt(u, 4)]]; } }],
  gay: [{ name: 'Stretch Goals', s: 'Stretches across half the arena, both ways', rg: 2.5, mid: 1,
    go(c) { const { g, o, rg, d, op } = c, a = g.a = lane(o, rg, 28, .8), x = Math.cos(a), y = Math.sin(a); g.swing = g.T = .28; if (c.mine) { kick(a, 4); jolt(2); } for (const m of [1, -.8]) sparks(o.x + x * rg * m, o.y + y * rg * m, m > 0 ? a : a + Math.PI, 5, '#ffd23f', 240); for (const q of W.foes) { const dx = q.x - o.x, dy = q.y - o.y, u = dx * x + dy * y, v = Math.abs(dy * x - dx * y); if (v < q.r + 28 && u < rg + q.r && u > -rg * .8) hurtFoe(q, d * .92, x * 260 * Math.sign(u), y * 260 * Math.sign(u), op); } },
    demo: u => { const q = Math.sin(seg(u, .15, .7) * Math.PI); return [['gay', MX, MY, 40, 0, .5 + q * 3.2, 1]]; } },
  { name: 'Grand Slam', s: 'Comes down like a tree and stuns everyone under it', rg: 1.2,
    go(c) { const { g, o, rg, d, op } = c, a = lane(o, rg, 34), m = Math.cos(a) < 0 ? -1 : 1, x = Math.cos(a), y = Math.sin(a), T = .24, q2 = { ...op, daze: 1 }; g.away = .55; still({ id: 'gay', x: o.x, y: o.y, t: T, size: 200, sx: rg / 200, sy: .55, o: op, tick(s) { const u = 1 - s.t / T, b = a - m * 1.9 * (1 - u * u); s.rot = b; s.x = o.x + Math.cos(b) * rg * .5; s.y = o.y + Math.sin(b) * rg * .5; }, fin() { const tx = o.x + x * rg, ty = o.y + y * rg; if (c.mine) { jolt(7); kick(a, 5); } ring(tx, ty, 104, '#ffd23f', .3); for (let i = 1; i < 5; i++) puff(o.x + x * rg * i / 4, o.y + y * rg * i / 4, '#d8b98a', 4); if (!quiet('slam', .1)) { noise(260, 70, .3, .4, .8); tone(150, 50, .25, 'square', .08); } for (const e of W.foes) { if (e.dead || e.down > 0) continue; const dx = e.x - o.x, dy = e.y - o.y, u = dx * x + dy * y, v = Math.abs(dy * x - dx * y); if (u > -10 && u < rg + e.r && v < e.r + 34 || hyp(e.x - tx, e.y - ty) < 96 + e.r) hurtFoe(e, d * 1.6, x * 120, y * 120, q2); } } }); },
    demo: u => { const q = seg(u, .2, .5), b = -1.9 * (1 - q * q), l = 44 * (1 - seg(u, .85, .95)); return [['gay', HX + Math.cos(b) * l, HY - 4 + Math.sin(b) * l, 62, b, 1.4, 1], ...(u > .5 && u < .72 ? [['o', 112, 46, seg(u, .5, .72) * 32]] : [])]; } }],
  banhmi: [{ name: 'Crumby Shot', s: 'Shoots crumbs that bounce to another monster', rg: 2.4,
    go(c) { c.g.swing = c.g.T = .14; if (c.mine) kick(c.a + Math.PI, 2); c.op.feed = .1; for (let i = 0; i < 6; i++) c.go('crumb', rnd(520, 600), c.rg / 560, { size: 21, r: 11, bounce: 1, spin: 12, dmg: c.d * .36 }, c.a + (i - 2.5) * .12); },
    demo: u => [['banhmi', HX + 16, HY, 26, u < .15 ? -.5 + u * 5 : .1], ...[-2, -1, 0, 1, 2].map(i => { const q = seg(u, .1, .6); return ['crumb', HX + 20 + q * 96, HY + i * q * 15 - q * 4, 12 * (u > .1 && u < .62 ? 1 : 0), spinAt(u, 4)]; })] },
  { name: 'Bait and Bread', s: 'Drops a sandwich. Monsters go for it and regret it',
    go(c) { const { g, o, a, rg, d, op } = c; g.swing = g.T = .2; if (c.mine) kick(a, 2); op.feed = .25; W.fx.push({ k: 'arc', x: o.x, y: o.y, r: rg, a, h: 1, t: .18, T: .18, hi: 1 }); c.cone(1); if (!(W.baitCd > W.time)) { W.baitCd = W.time + 4; const q = { x: c.e.x + Math.cos(a) * 30, y: c.e.y + Math.sin(a) * 30, t: 3, n: 0, d: d * .4, op: { ...op, feed: 0, dot: 1, zone: 1 } }; keep(q, 60); (W.baits ||= []).push(q); puff(q.x, q.y, '#ffe9b0', 5); ring(q.x, q.y, 70, '#ffd23f', .3); } },
    demo: u => { const q = seg(u, .05, .3); return [['banhmi', HX + q * 78, HY - 4 - Math.sin(q * Math.PI) * 26, 30, q * TAU], ...(u > .4 && u % .2 < .1 ? [['o', 106, 46, 17]] : [])]; } }],
  katana: [{ name: 'Cut to the Chase', s: 'Every slash throws two blades of wind across the arena', rg: 1.5,
    go(c) { const { g, o, a, d } = c, r = c.rg / 1.5; g.swing = g.T = .16; if (c.mine) kick(a, 2); W.fx.push({ k: 'arc', x: o.x, y: o.y, r, a, h: 1.1, t: .16, T: .16, hi: 1 }); for (const q of foesIn(r, o.x, o.y)) { let z = Math.abs(Math.atan2(q.y - o.y, q.x - o.x) - a); if (z > Math.PI) z = TAU - z; if (z < 1.1 || hyp(q.x - o.x, q.y - o.y) < q.r + 24) hurtFoe(q, d * .8, Math.cos(a) * 200, Math.sin(a) * 200, c.op); } for (const b of [-.15, .15]) c.go('song', 680, 1.1, { pierce: 99, size: 72, r: 30, dmg: d * .55 }, a + b); },
    demo: u => [-1, 1].flatMap(m => [0, .45].map(w => { const q = seg(u, w, w + .5); return ['song', HX + 12 + q * 112, HY - 4 + m * q * 17, q > 0 && q < 1 ? 27 : 0, m * .15]; })) },
  { name: 'Slice of Life', s: 'Cuts a full circle. Kills can heal you', rg: 1.3, mid: 1,
    go(c) { const { g, o, a, rg, d, op } = c; g.swing = g.T = .2; if (c.mine) jolt(2); op.feed = .12; W.fx.push({ k: 'arc', x: o.x, y: o.y, r: rg, a, h: Math.PI, t: .2, T: .2, hi: 1 }); whirl(o, rg, d * 1.1, 260, op); },
    demo: u => { const b = spinAt(seg(u, .1, .55), 1) - 1.6; return [['katana', MX + Math.cos(b) * 24, MY + Math.sin(b) * 24, 34, b], ...(u > .1 && u < .7 ? [['o', MX, MY, 40 * Math.min(1, seg(u, .1, .3))]] : [])]; } }],
  sung: [{ name: 'Shotgun Wedding', s: 'Seven pellets, very close, with confetti', rg: .68,
    go(c) { const { g, a, d, x, y } = c; if (c.mine) { kick(a + Math.PI, 5); jolt(3); } W.fx.push({ k: 'muz', x: x + Math.cos(a) * 24, y: y + Math.sin(a) * 24, a, r: g.hot ? 44 : 34, t: .08, T: .08 }); for (let i = 0; i < 7; i++) c.go('dan1', rnd(660, 780), c.rg / 640, { size: 17, r: 10, pierce: 1, kb: .45, dmg: d * .34 }, a + (i - 3) * .1 + rnd(-.03, .03)); for (let i = 0; i < 6 && W.fx.length < 220; i++) { const b = a + rnd(-.6, .6), v = rnd(160, 420); W.fx.push({ k: 'dot', x: x + Math.cos(a) * 26, y: y + Math.sin(a) * 26, vx: Math.cos(b) * v, vy: Math.sin(b) * v, r: rnd(3, 5), t: rnd(.3, .55), c: pick(['#ff9ab8', '#ffd23f', '#8fe0e6', '#fff']) }); } },
    demo: u => [['sung', HX + 14, HY - 2, 24, u < .12 ? -.3 : 0], ...[-3, -2, -1, 0, 1, 2, 3].map(i => { const q = seg(u, .05, .4); return ['dan1', HX + 26 + q * 64, HY - 4 + i * q * 11, q > 0 && q < 1 ? 11 : 0, i * .1]; }), ...(u > .06 && u < .6 ? ['#ff9ab8', '#ffd23f', '#8fe0e6', '#fff', '#ff9ab8'].map((k, i) => ['.', HX + 28 + seg(u, .06, .5) * (14 + i * 9), HY - 14 + i * 5 + seg(u, .06, .6) * 16, 2.6, k]) : [])] },
  { name: 'Far-Fetched', s: 'Pierces everyone. The farther, the harder', rg: 1.9,
    go(c) { const { d, x, y } = c, a = c.g.a = lane(c, c.rg, 14), T = 1100 / 1250; if (c.mine) { kick(a + Math.PI, 4); jolt(2); } W.fx.push({ k: 'muz', x: x + Math.cos(a) * 28, y: y + Math.sin(a) * 28, a, r: 28, t: .08, T: .08 }); c.go('dan1', 1250, T, { size: 38, r: 14, pierce: 99, kb: .08, dmg: d * 1.5, tick(s, dt) { s.dmg = d * (1.5 + Math.min(1.9, (T - s.t) * 3.2)); if (W.fx.length < 220) W.fx.push({ k: 'line', x: s.x, y: s.y, vx: -s.vx * dt, vy: -s.vy * dt, t: .16, T: .16, c: '#ffe15a' }); } }, a); },
    demo: u => { const q = seg(u, .1, .5); return [['sung', HX + 14, HY - 2, 24, u > .1 && u < .2 ? -.3 : 0], ['dan1', HX + 26 + q * 116, HY - 4 - q * 3, q > 0 && q < 1 ? 14 + q * 22 : 0, 0]]; } }],
  bohung: [{ name: 'Dung Deal', s: 'Rolls a dung ball that grows with every monster it hits',
    go(c) { const { g, d, op } = c; g.balls = (g.balls || []).filter(s => !s.dead); if (g.balls.length >= 2) { const s = bug(c.x, c.y, d * .8, 1); s.vx = Math.cos(c.a) * 200; s.vy = Math.sin(c.a) * 200; s.o = op; return; } g.balls.push(c.go('dungball', 250, 4, { roll: 1, again: .45, pierce: 1e6, kb: .9, size: 42, r: 21, spin: 7, dmg: d * 1.1, on(e, s) { if (s.size < 92) { s.size += 3.5; s.r = s.size / 2; s.dmg += d * .035; } } })); },
    demo: u => { const q = seg(u, .05, .95), z = 20 + q * 22; return [['dungball', HX + 14 + q * 100, HY - 2, z, spinAt(q, 2)], ['bohung', HX + 14 + q * 100 - z * .5 - 7, HY + 4, 17, 0]]; } },
  { name: 'Swarm Welcome', s: 'Releases four scarabs at once', 
    go(c) { for (let i = 0; i < 4; i++) { const a = c.a + (i - 1.5) * .7, s = bug(c.x, c.y, c.d * .36, 1); s.size = 23; s.vx = Math.cos(a) * 300; s.vy = Math.sin(a) * 300; s.o = c.op; } },
    demo: u => FOE2.concat([[116, 36]]).map(([x, y], i) => { const q = seg(u, .05 + i * .06, .6 + i * .06), b = (i - 1.5) * .7; return ['bohung', HX + (x - HX) * q, HY + (y - HY) * q + Math.sin(q * Math.PI) * b * 26, q < 1 ? 16 : 0, 0]; }) }],
  phitieu: [{ name: 'All Star', s: 'Throws eight stars in every direction', mid: 1,
    go(c) { const { g, d } = c; g.t *= 1.7; g.turn = (g.turn || 0) + .26; for (let i = 0; i < 8; i++) c.go('phitieu', 560, c.rg / 560, { pierce: 1, spin: 20, size: 25, r: 13, dmg: d * .85 }, c.a + (i ? g.turn * (i % 2 ? 1 : -1) * .4 : 0) + i / 8 * TAU); },
    demo: u => [0, .5].flatMap(w => Array.from({ length: 8 }, (_, i) => { const q = seg(u, w, w + .5), b = i / 8 * TAU + w * .8; return ['phitieu', MX + Math.cos(b) * q * 72, MY + Math.sin(b) * q * 72, q > 0 && q < 1 ? 15 : 0, spinAt(u, 5)]; })) },
  { name: 'Stick Around', s: 'Stars stay stuck. The fourth one sets them all off',
    go(c) { const { d, op } = c; c.go('phitieu', 620, c.rg / 620, { spin: 20, size: 27, r: 15, dmg: d * 1.15, on(e) { if (e.dead) return; e.pins = (e.pins || 0) + 1; if (e.pins >= 4) { e.pins = 0; boom(e.x, e.y, 100 * area(), d * 4, op); } } }, c.a + rnd(-.06, .06)); },
    demo: u => { const n = Math.floor(u * 5.6), q = u * 5.6 % 1; return [...(n < 4 ? [['phitieu', HX + 12 + q * 70, HY - 8, 14, spinAt(u, 9)]] : []), ...(u < .72 ? Array.from({ length: Math.min(4, n) }, (_, i) => ['phitieu', 104 + [-7, 6, -2, 8, -8][i], 34 + [-6, -2, 6, 8, 3][i], 11, i]) : []), ...(u >= .72 && u < .95 ? [['o', 104, 38, seg(u, .72, .9) * 34]] : [])]; } }],
  no: [{ name: 'Rain Check', s: 'Arrows rain down where the crowd is thickest', rg: 1.3,
    go(c) { const { o, d, op } = c, L = foesIn(c.rg, o.x, o.y), m = thick(L.slice(0, 14), 110), T = foesIn(120 * area(), m.x, m.y); if (c.mine) kick(-Math.PI / 2, 2); for (let i = 0; i < 10; i++) rainArrow(T[i % T.length], .12 + i * .05, d * .85, op); },
    demo: u => [['no', HX + 12, HY - 4, 26, -1.2], ...[[86, 40], [104, 30], [122, 56], [96, 66], [112, 44], [90, 56], [118, 34]].map(([x, y], i) => { const q = seg(u, .15 + i * .07, .32 + i * .07); return ['ten', x, y - (1 - q) * 80, q > 0 && u < .55 + i * .07 ? 22 : 0, Math.PI / 2]; })] },
  { name: 'Straight Arrow', s: 'One huge arrow that stuns and drags the whole line', rg: 1.6,
    go(c) { const a = c.g.a = lane(c, c.rg, 27); if (c.mine) { kick(a + Math.PI, 5); jolt(3); } c.op.daze = 1; c.go('ten', 900, c.rg / 900, { size: 100, r: 27, pierce: 99, kb: .75, dmg: c.d * 5 }, a); },
    demo: u => { const q = seg(u, .1, .7); return [['no', HX + 10, HY - 2, 26, 0], ['ten', HX + 20 + q * 130, HY - 5, q > 0 && q < 1 ? 58 : 0, 0]]; } }],
  phao: [{ name: 'String Along', s: 'A long string that goes off one by one', rg: 1.15,
    go(c) { const { d, op, a } = c; c.g.away = .3; for (let i = 0; i < 7; i++) { const l = 56 + i * 58 * area(); still({ id: 'phao', x: c.x + Math.cos(a) * l + rnd(-7, 7), y: c.y + Math.sin(a) * l + rnd(-7, 7), t: .16 + i * .085, rot: a + rnd(-.6, .6), size: 27, o: op, fin(s) { boom(s.x, s.y, 60 * area(), d * .95, op); } }); } },
    demo: u => Array.from({ length: 6 }, (_, i) => { const x = HX + 22 + i * 17, y = HY - 3 - i, w = .22 + i * .1; return u < w ? ['phao', x, y, u > i * .02 ? 15 : 0, .4] : ['o', x, y, u < w + .13 ? seg(u, w, w + .13) * 20 : 0]; }) },
  { name: 'Grand Finale', s: 'One giant firework. Everyone gets a front seat',
    go(c) { const { g, x, y, d, op } = c, m = thick(foesIn(c.rg, c.o.x, c.o.y).slice(0, 14), 150), T = .62, q = { ...op, burn: 1 }; g.t *= 1.3; g.away = .5; if (c.mine) kick(-Math.PI / 2, 3); c.go('phao', 0, T, { T, lob: 1, vx: (m.x - x) / T, vy: (m.y - y) / T, size: 54, spin: 9, fin(s) { const r = 165 * area(); boom(s.x, s.y, r, d * 1.8, q); ['#ff5a3c', '#ffd23f', '#8fe0e6'].forEach((k, i) => { ring(s.x, s.y, r * (.5 + i * .3), k, .3 + i * .12); for (let j = 0; j < 9 && W.fx.length < 230; j++) { const b = j / 9 * TAU + i * .3, v = r * (1.2 + i * .8); W.fx.push({ k: 'dot', x: s.x, y: s.y, vx: Math.cos(b) * v, vy: Math.sin(b) * v, r: 5, t: .5, c: k }); } }); } }); },
    demo: u => { const q = seg(u, .05, .4), z = seg(u, .4, .85); return [['phao', HX + q * 76, HY - 4 - Math.sin(q * Math.PI) * 34, u < .4 ? 25 : 0, spinAt(u, 3)], ...(z > 0 && z < 1 ? [['o', 104, 46, z * 42], ...Array.from({ length: 14 }, (_, i) => ['.', 104 + Math.cos(i / 14 * TAU) * z * (i % 2 ? 40 : 26), 46 + Math.sin(i / 14 * TAU) * z * (i % 2 ? 38 : 26), 3, ['#ff5a3c', '#ffd23f', '#8fe0e6'][i % 3]])] : [])]; } }],
  dan: [{ name: 'Ripple Effect', s: 'The wave keeps going and freezes who it meets', rg: 1.7, mid: 1,
    go(c) { const { o, rg, d, op } = c, T = .62, x = o.x, y = o.y, far = rg * 1.15; op.ice = .35; for (const [m, k] of [[1, '#8fe0e6'], [.86, '#ffd23f']]) ring(x, y, far * m, k, T); still({ id: 'nota', x, y, t: T, hide: 1, size: 1, o: op, tick(s) { const l = far * (1 - s.t / T); for (const e of W.foes) { if (e.dead || e.down > 0 || s.hit.has(e)) continue; const dx = e.x - x, dy = e.y - y, q = hyp(dx, dy) || 1; if (q < l + e.r) { s.hit.add(e); hurtFoe(e, d * .55, dx / q * 300, dy / q * 300, op); } } } }); },
    demo: u => [['dan', MX + 11, MY + 3, 24, Math.sin(u * 40) * .1 * (u < .3 ? 1 : 0)], ...[0, .16].map(w => ['o', MX, MY, seg(u, .1 + w, .75 + w) < 1 ? seg(u, .1 + w, .75 + w) * 74 : 0])] },
  { name: 'Noteworthy', s: 'Six notes look for monsters and freeze them', rg: 1.9,
    go(c) { const { d, op, x, y } = c, q = { ...op, ice: .55 }; if (c.mine) ring(c.o.x, c.o.y, 60, '#ffd23f', .25); for (let i = 0; i < 6; i++) { const a = c.a + (i - 2.5) * .75; shot({ id: 'nota', x, y, vx: Math.cos(a) * 320, vy: Math.sin(a) * 320, v: 400, home: 1, sway: 1, t: 2.4, dmg: d * .58, size: 29, r: 14, o: q, hi: 1 }); } },
    demo: u => [['dan', HX + 12, HY, 24, Math.sin(u * 40) * .1 * (u < .3 ? 1 : 0)], ...FOE2.concat(FOE2).map(([x, y], i) => { const q = seg(u, .08 + i * .07, .5 + i * .07); return ['nota', HX + 10 + (x - HX - 10) * q, HY - 6 + (y - HY + 6) * q - Math.sin(q * Math.PI) * (i % 2 ? 26 : -12), q > 0 && q < 1 ? 15 : 0, Math.sin(u * 20 + i) * .2]; })] }],
  // ----- đợt 113 -----
  bua: [{ name: 'Hammer Time', s: 'Throws the hammer itself. Lightning hits all it touches', rg: 1.15,
    go(c) { const { g, d, op } = c, v = 540; g.away = 1.1; if (c.mine) kick(c.a, 3); c.go('bua', v, Math.min(c.rg, hyp(c.e.x - c.x, c.e.y - c.y) + 80) / v, { ret: c.o, g, pierce: 1e6, size: 60, r: 27, spin: 15, kb: .25, dmg: d * 1.1, on(e) { skyBolt(e.x, e.y); whirl(e, 74, d * .9, 60, op); } }); },
    demo: u => { const q = Math.sin(seg(u, 0, .92) * Math.PI); return [['bua', HX + q * 92, HY - q * 6, 34, spinAt(u, 4)], ...(u > .3 && u < .55 ? [['|', 104, 30, 30], ['|', 122, 58, 58]] : [])]; } },
  { name: 'Current Affairs', s: 'Strings a live wire between monsters', rg: 1.2,
    go(c) { const { o, d, op, rg } = c, L = [c.e], S = new Set(L); while (L.length < 6) { const z = L[L.length - 1], q = nearest(z.x, z.y, 250, S); if (!q) break; S.add(q); L.push(q); } still({ id: 'bua', x: c.x, y: c.y, t: 1.15, hide: 1, size: 1, o: op, k: 0, tick(s, dt) { if ((s.k -= dt) > 0) return; s.k = .19; const P = [[o.x, o.y - 6], ...L.filter(e => !e.dead && hyp(e.x - o.x, e.y - o.y) < rg * 1.9).map(e => [e.x, e.y])]; if (P.length < 2) return void (s.t = 0); const pts = []; P.forEach((p, i) => { if (i) pts.push([(p[0] + P[i - 1][0]) / 2 + rnd(-16, 16), (p[1] + P[i - 1][1]) / 2 + rnd(-16, 16)]); pts.push(p); }); W.fx.push({ k: 'zap', pts, x: P[0][0], y: P[0][1], t: .2, T: .2 }); for (const q of W.foes) if (!q.dead && !(q.down > 0) && P.some((p, i) => i && offLine(q.x, q.y, ...P[i - 1], ...p) < q.r + 13)) hurtFoe(q, d * .26, 0, 0, op); } }); },
    demo: u => { const n = u > .1 && u < .85 ? 3 : 0, P = [[HX + 8, HY - 4], ...FOE2]; return [['bua', HX + 12, HY - 8, 22, 0], ...Array.from({ length: n }, (_, i) => ['~', P[i][0], P[i][1], 6, P[i + 1][0], P[i + 1][1], Math.floor(u * 16) + i])]; } }],
  den: [{ name: 'Up in Flames', s: 'Five lanterns drift to the crowd and burst', rg: 1.3,
    go(c) { const { d, op, x, y } = c, q = { ...op, burn: 1 }; c.g.away = .4; for (let i = 0; i < 5; i++) { const a = c.a + (i - 2) * .6; shot({ id: 'den', x, y, vx: Math.cos(a) * 190, vy: Math.sin(a) * 190, v: 175 + i * 12, home: 1, sway: 1, t: 3.4, dmg: d * 1.6, size: 32, r: 17, o: q, on(e, s) { pop(s.x, s.y, 64 * area(), d * 2.7, q, '#ff8a2e'); } }); } },
    demo: u => FOE2.concat([[116, 36]]).flatMap(([x, y], i) => { const q = seg(u, .02 + i * .05, .55 + i * .07), z = seg(u, .55 + i * .07, .7 + i * .07); return [['den', HX + 8 + (x - HX - 8) * q, HY - 8 + (y - HY + 8) * q - Math.sin(q * Math.PI) * (i % 2 ? 24 : 8), q < 1 ? 17 : 0, Math.sin(u * 20 + i) * .15], ...(z > 0 && z < 1 ? [['o', x, y, z * 18]] : [])]; }) },
  { name: 'Firewall', s: 'A wall of flames marches across the arena', rg: 1.25,
    go(c) { const { o, a, d, op } = c, v = 165, T = c.rg / v, hit = again(.34); op.burn = .6; if (!quiet('fwall', .2)) noise(700, 260, .5, .14, .7); for (let i = -3; i <= 3; i++) shot({ id: 'hoama', x: o.x + Math.cos(a) * 34 - Math.sin(a) * i * 33, y: o.y + Math.sin(a) * 34 + Math.cos(a) * i * 33, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: T, pierce: 1e6, kb: .5, size: 40, r: 21, dmg: d * 1.7, o: op, tick(s, dt) { hit(s, dt); s.rot = calm ? 0 : Math.sin(W.time * 13 + i * 2) * .16; s.size = 44 * Math.min(1, s.t * 5, (T - s.t) * 6 + .3); } }); },
    demo: u => { const q = seg(u, .05, .95); return [['den', HX - 8, HY - 6, 18, 0], ...[-2, -1, 0, 1, 2].map(i => ['hoama', HX + 14 + q * 100, HY + i * 15, 20 * (1 - seg(u, .88, .95)), Math.sin(u * 40 + i) * .15])]; } }],
  chakram: [{ name: 'Buzz Kill', s: 'Every kill makes the saw bigger and keeps it going',
    go(c) { const T = Math.max(.08, hyp(c.e.x - c.x, c.e.y - c.y) / 620); c.g.away = .6; c.go('chakram', 620, T + 1.45, { saw: T, again: .2, pierce: 1e6, kb: 0, size: 52, r: 26, spin: 26, pull: 1, n: 0, dmg: c.d * .92, tick(s, dt) { if (s.saw > 0) return; const e = nearest(s.x, s.y, 240); if (e) { const l = hyp(e.x - s.x, e.y - s.y) || 1, v = Math.min(l, 150 * dt); s.x += (e.x - s.x) / l * v; s.y += (e.y - s.y) / l * v; } }, on(e, s) { if (!e.dead || s.n >= 6) return; s.n++; s.t += .25; s.size += 8; s.r += 4; sparks(s.x, s.y, rnd(TAU), 4, '#ffd23f', 240); } }); },
    demo: u => { const n = Math.floor(seg(u, .2, .9) * 3), q = seg(u, 0, .2), P = [[104, 30], [122, 58], [92, 66], [92, 66]], z = seg(u, .2, .9) * 3 % 1, A = P[n], B = P[Math.min(3, n + 1)]; return [['chakram', u < .2 ? HX + (104 - HX) * q : A[0] + (B[0] - A[0]) * Math.max(0, z * 2 - 1), u < .2 ? HY + (30 - HY) * q : A[1] + (B[1] - A[1]) * Math.max(0, z * 2 - 1), 26 + n * 9, spinAt(u, 8)]]; } },
  { name: 'Full Circle', s: 'Six rings spiral out around you, then back in', mid: 1, rg: .95,
    go(c) { const { g, o, d, op, rg } = c, T = 1.5, hit = again(.3); g.away = T; for (let i = 0; i < 6; i++) still({ id: 'chakram', x: o.x, y: o.y, t: T, size: 38, r: 20, spin: 24, dmg: d * 1.25, o: op, hi: 1, tick(s, dt) { if (gone(o)) return void (s.dead = true); hit(s, dt); const u = 1 - s.t / T, a = c.a + i / 6 * TAU + u * 4.4, l = 30 + rg * .92 * Math.sin(u * Math.PI); s.x = o.x + Math.cos(a) * l; s.y = o.y - 4 + Math.sin(a) * l; } }); },
    demo: u => Array.from({ length: 6 }, (_, i) => { const a = i / 6 * TAU + u * 4.4, l = 8 + 44 * Math.sin(u * Math.PI); return ['chakram', MX + Math.cos(a) * l * 1.2, MY + Math.sin(a) * l * .85, 18, spinAt(u, 7)]; }) }],
  durian: [{ name: 'Raise a Stink', s: 'Bursts into a stinky cloud that poisons and slows',
    go(c) { const { d, op } = c, m = thick(foesIn(c.rg, c.o.x, c.o.y).slice(0, 14), 110), q = toss(c, m, 460, .25, .75); c.g.away = .4; c.go('durian', 0, q.T, { ...q, size: 44, spin: 8, fin(s) { pop(s.x, s.y, 92 * area(), d * .9, op, '#b8d84a'); const L = W.zones.filter(z => z.stink); if (L.length >= 3) L[0].t = 0; W.zones.push({ x: s.x, y: s.y, r: 92 * area(), t: 4, tick: .4, dmg: d * .17, psn: 1, stink: 1, w: 'durian', st: op.st, q: op.q, qv: op.qv, pal: op.pal }); } }); },
    demo: u => { const q = seg(u, .02, .3), z = seg(u, .3, .45); return [['durian', HX + q * 76, HY - 4 - Math.sin(q * Math.PI) * 32, u < .3 ? 26 : 0, spinAt(u, 3)], ...(z > 0 ? [[0, 0], [-15, 8], [15, 6], [-6, -13], [10, -10], [0, 17]].map(([a, b], i) => ['.', 104 + a * z, 48 + b * z + Math.sin(u * 14 + i) * 2, 9 * z * (1 - seg(u, .85, .97)), '#a8c83acc']) : [])]; } },
  { name: 'Durian Durian', s: 'Splits in two when it hits, then in two again',
    go(c) { const { d, op } = c; c.g.away = .5; const roll = (x, y, a, n, skip) => shot({ id: 'durian', x, y, vx: Math.cos(a) * 310, vy: Math.sin(a) * 310, t: [1.9, 1.3, 1.1][n], roll: 1, spin: 10, kb: .4, size: [52, 40, 30][n], r: [25, 20, 15][n], pierce: n < 2 ? 1e6 : 3, dmg: d * [1.15, .85, .6][n], o: op, hi: 1, hit: new Set(skip ? [skip] : []), on(e, s) { if (n > 1 || s.dead) return; s.dead = true; puff(s.x, s.y, '#c8d85a', 5); const b = Math.atan2(s.vy, s.vx); for (const m of [-.45, .45]) roll(s.x, s.y, b + m, n + 1, e); } }); roll(c.x, c.y, c.a, 0); },
    demo: u => u < .3 ? [['durian', HX + seg(u, 0, .3) * 70, HY - seg(u, 0, .3) * 6, 30, spinAt(u, 3)]] : u < .55 ? [-1, 1].map(m => ['durian', 98 + seg(u, .3, .55) * 16, 44 + m * seg(u, .3, .55) * 18, 22, spinAt(u, 4)]) : [-1, 1].flatMap(m => [-1, 1].map(n => ['durian', 114 + seg(u, .55, .95) * 30, 44 + m * 18 + (n * 13 + m * 5) * seg(u, .55, .95), 15, spinAt(u, 5)])) }],
  dep: [{ name: 'Grounded', s: 'A giant slipper drops from the sky and stuns', rg: 1.1,
    go(c) { const { d, op } = c, m = thick(foesIn(c.rg, c.o.x, c.o.y).slice(0, 14), 90), T = .4, r = 112 * area(), q2 = { ...op, daze: 1 }; let x = m.x, y = m.y; c.g.t *= 1.25; still({ id: 'dep', x, y: y - 300, t: T, size: 150 * area(), rot: .25, o: op, land: [x, y, r], tick(s) { if (!m.dead) { x += (m.x - x) * .25; y += (m.y - y) * .25; s.land = [x, y, r]; } const u = s.t / T; s.x = x; s.y = y - 18 - u * u * 300; }, fin() { ring(x, y, r, '#fff3da', .25); puff(x, y, '#d8b98a', 9); if (c.mine) jolt(5); if (!quiet('slap', .08)) { noise(1900, 500, .12, .4, 1); tone(240, 90, .12, 'square', .08); } whirl({ x, y }, r, d * 2.4, 160, q2); } }); },
    demo: u => { const q = seg(u, .1, .42); return [...(u < .8 ? [['dep', 106, 44 - (1 - q * q) * 90, 58, .25]] : []), ...(u > .42 && u < .62 ? [['o', 106, 50, seg(u, .42, .62) * 34]] : [])]; } },
  { name: 'Sole Mates', s: 'Two slippers slap one monster, harder every time',
    go(c) { const { o, d, op } = c, q = { e: strongest(o, c.rg)[0] || c.e, n: 0 }; c.g.away = 1; for (const m of [-1, 1]) still({ id: 'dep', x: c.x, y: c.y, t: 1.08, size: 46, o: op, w: m > 0 ? 0 : .13, tick(s, dt) { if (!q.e || q.e.dead) { q.e = nearest(s.x, s.y, 260); if (!q.e) return void (s.t = Math.min(s.t, .01)); } const e = q.e, u = (1.08 - s.t + s.w) % .26 / .26, k = Math.sin(u * Math.PI), l = e.r + 46 * k; s.x += (e.x + m * l - s.x) * .5; s.y += (e.y - 6 - 10 * k - s.y) * .5; s.rot = m * (.5 - k * .9); s.flip = -m; if (u < (s.u ?? 1)) { if (s.u !== undefined && hyp(s.x - e.x, s.y - e.y) < e.r + 60) { hurtFoe(e, d * (.36 + .07 * q.n++), m * -60, 0, op); sparks(e.x + m * e.r * .6, e.y, m > 0 ? 0 : Math.PI, 3, '#fff3da', 200); if (!quiet('slap', .05)) noise(2200, 700, .06, .22, 1); } } s.u = u; } }); },
    demo: u => { const q = seg(u, 0, .15); return [-1, 1].map(m => { const k = Math.sin((u * 6 + (m > 0 ? 0 : .5)) % 1 * Math.PI), x = 112 + m * (13 + 18 * k), y = 42 - 5 * k; return ['dep', HX + (x - HX) * q, HY + (y - HY) * q, 24, m * (.5 - k * .9)]; }); } }],
  guong: [{ name: 'Lighthouse Party', s: 'One beam sweeps a full circle around you', mid: 1, rg: .8,
    go(c) { const { g, o, d, op, rg } = c, T = .85, m = Math.random() < .5 ? -1 : 1; g.away = .1; if (c.mine) jolt(1.5); still({ id: 'guong', x: o.x, y: o.y, t: T, hide: 1, size: 1, o: op, w: 0, tick(s) { if (gone(o)) return void (s.dead = true); const w = (1 - s.t / T) * TAU * 1.03, b = c.a + m * w; g.a = b; g.swing = g.T = .1; W.fx.push({ k: 'beam', x: o.x, y: o.y, a: b, l: rg, r: 12, c: '#ffc21f', t: .12, T: .12 }); for (const e of W.foes) { if (e.dead || e.down > 0 || s.hit.has(e)) continue; const dx = e.x - o.x, dy = e.y - o.y, l = hyp(dx, dy) || 1; if (l > rg + e.r) continue; const z = ((Math.atan2(dy, dx) - c.a) * m % TAU + TAU) % TAU, k = e.r / l * .8; if (z > s.w - k && z < w + k) { s.hit.add(e); hurtFoe(e, d, dx / l * 60, dy / l * 60, op); } } s.w = w; } }); },
    demo: u => { const a = seg(u, .05, .8) * TAU - 1.2; return [['guong', MX + Math.cos(a) * 15, MY + Math.sin(a) * 12, 22, 0], ...(u < .8 ? [['-', MX + Math.cos(a) * 20, MY + Math.sin(a) * 16, 7, MX + Math.cos(a) * 68, MY + Math.sin(a) * 50]] : [])]; } },
  { name: 'On Reflection', s: 'The beam bounces from monster to monster',
    go(c) { const { d, op } = c, S = new Set(); c.g.swing = c.g.T = .12; if (c.mine) jolt(1.5); let x = c.x, y = c.y, e = c.e, n = 0; still({ id: 'guong', x, y, t: .7, hide: 1, size: 1, o: op, k: 0, tick(s, dt) { if ((s.k -= dt) > 0) return; s.k = .05; if (!e || n >= 9) return void (s.t = 0); const l = hyp(e.x - x, e.y - y); W.fx.push({ k: 'flash', x: e.x, y: e.y, r: 22, t: .1, T: .1 }); ray(x, y, Math.atan2(e.y - y, e.x - x), l, 11, d * (n ? .38 : 1.15), op); x = e.x; y = e.y; S.add(e); n++; e = nearest(x, y, 330, S); } }); },
    demo: u => { const P = [[HX + 12, HY - 8], [104, 30], [122, 58], [92, 66], [112, 44]], n = Math.floor(seg(u, .1, .45) * 4); return [['guong', HX + 12, HY - 8, 22, 0], ...(u < .8 ? Array.from({ length: n }, (_, i) => ['-', P[i][0], P[i][1], 6, P[i + 1][0], P[i + 1][1]]) : [])]; } }],
  bumer: [{ name: 'Figure of Hate', s: 'Two boomerangs draw a giant 8 around you', mid: 1, rg: 1.1,
    go(c) { const { g, o, d, op, rg } = c, T = 1.5, aim = () => clamp(hyp(c.e.x - o.x, c.e.y - o.y), 120, rg), hit = again(.32); let A = aim(), ax = Math.atan2(c.e.y - o.y, c.e.x - o.x); g.away = T; for (const k of [0, .5]) still({ id: 'bumer', x: o.x, y: o.y, t: T, size: 48, r: 23, spin: 20, dmg: d * 1.3, o: op, hi: 1, tick(s, dt) { if (gone(o)) return void (s.dead = true); hit(s, dt); const b = ((1 - s.t / T) + k) * TAU, z = Math.min(1, (T - s.t) * 4, s.t * 4), p = Math.sin(b) * A * z, q = Math.sin(b) * Math.cos(b) * A * .85 * z; s.x = o.x + Math.cos(ax) * p - Math.sin(ax) * q; s.y = o.y + Math.sin(ax) * p + Math.cos(ax) * q; if (!k && !c.e.dead) A += (aim() - A) * Math.min(1, dt * 9); } }); },
    demo: u => [0, .5].map(k => { const b = (u + k) * TAU; return ['bumer', MX + Math.sin(b) * 54, MY + Math.sin(b) * Math.cos(b) * 56, 24, spinAt(u, 6)]; }) },
  { name: 'Return to Sender', s: 'Flies back through you and out again, faster each time', rg: 1.25,
    go(c) { const { g, o, d, op, rg } = c; g.away = 1.9; let p = 0, n = 0, a = c.a; still({ id: 'bumer', x: c.x, y: c.y, t: 2.6, size: 50, r: 24, spin: 22, kb: 0, dmg: d, o: op, hi: 1, tick(s, dt) { if (gone(o)) return void (s.dead = true); p += dt * (3.1 + n * 1.5); if (p >= Math.PI) { p -= Math.PI; n++; s.hit.clear(); if (n >= 4) { g.away = 0; return void (s.dead = true); } s.dmg = d * (1 + n * .25); s.size += 5; s.r += 2; const e = nearest(o.x, o.y, rg); a = e ? Math.atan2(e.y - o.y, e.x - o.x) : a + Math.PI; if (c.mine) kick(a, 1.5); } const l = rg * Math.sin(p); s.x = o.x + Math.cos(a) * l; s.y = o.y - 4 + Math.sin(a) * l; } }); },
    demo: u => { const v = u * u * .5 + u * .5, n = Math.floor(v * 3), q = Math.sin(v * 3 % 1 * Math.PI), [x, y] = [[108, 28], [126, 60], [94, 70]][Math.min(2, n)]; return [['bumer', HX + (x - HX) * q * 1.15, HY + (y - HY) * q * 1.15, 25 + n * 3, spinAt(u, 7)]]; } }],
  lao: [{ name: 'Net Loss', s: 'Casts a net that bundles a whole crowd together',
    go(c) { const { d, op } = c, m = thick(foesIn(c.rg, c.o.x, c.o.y).slice(0, 14), 130), q = toss(c, m, 560, .22, .65), r = 135 * area(); c.g.away = .4; if (c.mine) kick(c.a, 2); c.go('net', 0, q.T, { ...q, size: 60, spin: 4, fin(s) { ring(s.x, s.y, r, '#e9dcc0', .3); if (!quiet('net', .1)) noise(900, 300, .18, .2, 1); still({ id: 'net', low: 1, x: s.x, y: s.y, t: .75, size: r * 1.9, o: op, tick(q) { q.size = r * (.9 + q.t * 1.3); } }); for (const e of foesIn(r, s.x, s.y)) { const h = !(e.f.boss || e.f.elite || e.f.champ); hurtFoe(e, d * .95, h ? (s.x - e.x) * 6.2 : 0, h ? (s.y - e.y) * 6.2 : 0, op); if (!e.dead) afflict(e, 'slow'); } } }); },
    demo: u => { const q = seg(u, .02, .3), z = seg(u, .3, .6); return u < .3 ? [['net', HX + q * 78, HY - Math.sin(q * Math.PI) * 26, 22 + q * 12, spinAt(u, 1)]] : u < .92 ? [['net', 106, 50, 74 - z * 26, 0]] : []; } },
  { name: 'Moby Thick', s: 'A giant harpoon. The bigger the monster, the worse', rg: 1.25,
    go(c) { const { d, op, x, y } = c, e = strongest(c.o, c.rg)[0] || c.e, a = c.g.a = Math.atan2(e.y - y, e.x - x); c.g.away = .6; if (c.mine) { kick(a + Math.PI, 5); jolt(3); } c.go('lao', 940, c.rg / 940, { size: 112, r: 25, pierce: 99, kb: .12, dmg: d * 1.1, rope: c.o, on(q) { if (!q.dead) hurtFoe(q, d * Math.min(4, q.r / 15), 0, 0, op); if (q.f.boss || q.f.elite || q.f.champ) { sparks(q.x, q.y, a, 8, '#ffd23f', 340); if (c.mine) jolt(4); } } }, a); },
    demo: u => { const q = seg(u, .12, .5); return [['lao', HX + 16 + q * 128, HY - 4 - q * 3, q < 1 ? 58 : 0, 0], ...(u > .3 && u < .6 ? [['o', 110, 42, seg(u, .3, .6) * 26]] : [])]; } }],
  bola: [{ name: 'Fit to Be Tied', s: 'Ties monsters together. Hurt one and the rest feel it',
    go(c) { const { d, op } = c; c.go('bola', 480, c.rg / 480, { size: 40, r: 20, spin: 16, kb: .05, dmg: d * 2, on(e) { const L = [e, ...foesIn(200, e.x, e.y).filter(q => q !== e)].filter(q => !q.dead && !(q.tieT > W.time)).slice(0, 6); if (L.length < 2) return; for (const q of L) q.tieT = W.time + 3.6; const H = L.map(q => q.hp); still({ id: 'bola', x: e.x, y: e.y, t: 3.5, hide: 1, size: 1, tie: L, o: op, tick(s, dt) { const lost = L.map((q, i) => Math.max(0, H[i] - Math.max(0, q.dead ? 0 : q.hp))), sum = lost.reduce((p, q) => p + q, 0); if (sum > 0) L.forEach((q, i) => { const n = Math.min((sum - lost[i]) * .7, d * 4); if (!q.dead && n >= .5) hurtFoe(q, n, 0, 0, { dot: 1, w: 'bola', pal: op.pal, c: '#e0c080' }); }); let cx0 = 0, cy0 = 0, k = 0; for (const q of L) if (!q.dead) { cx0 += q.x; cy0 += q.y; k++; } if (k < 2) return void (s.t = 0); cx0 /= k; cy0 /= k; s.x = cx0; s.y = cy0; L.forEach((q, i) => { H[i] = q.dead ? 0 : q.hp; if (q.dead || q.f.boss || q.f.elite) return; const dx = cx0 - q.x, dy = cy0 - q.y, l = hyp(dx, dy); if (l > 90) { q.x += dx / l * 110 * dt; q.y += dy / l * 110 * dt; } }); } }); for (const q of L) afflict(q, 'slow'); ring(e.x, e.y, 90, '#e0c080', .25); } }, c.a); },
    demo: u => { const q = seg(u, .02, .3), P = FOE2; return u < .3 ? [['bola', HX + (104 - HX) * q, HY + (30 - HY) * q, 20, spinAt(u, 5)]] : u < .92 ? [0, 1, 2].map(i => ['=', P[i][0], P[i][1], u > .45 && u % .16 < .08 ? 7 : 3, P[(i + 1) % 3][0], P[(i + 1) % 3][1]]) : []; } },
  { name: 'Wrecking Bola', s: 'One huge bola knocks monsters into each other', rg: 1.05,
    go(c) { const { d, op } = c; c.g.t *= 1.2; if (c.mine) { kick(c.a + Math.PI, 3); jolt(2); } c.go('bola', 420, c.rg / 420, { size: 78, r: 35, spin: 11, pierce: 99, kb: 1.5, dmg: d * 2.1, on(e) { if (W.shots.length > 110) return; still({ id: 'bola', x: e.x, y: e.y, t: .16, hide: 1, size: 1, o: op, fin(s) { ring(e.x, e.y, 56, '#e0c080', .18); for (const q of foesIn(56, e.x, e.y)) if (q !== e) hurtFoe(q, d * .5, (q.x - e.x) * 5, (q.y - e.y) * 5, op); } }); } }); },
    demo: u => { const q = seg(u, .05, .75); return [['bola', HX + q * 122, HY - q * 4, 42, spinAt(u, 4)], ...(u > .5 && u < .68 ? [['o', 116, 34, seg(u, .5, .68) * 18], ['o', 130, 58, seg(u, .5, .68) * 18]] : [])]; } }],
  dieu: [{ name: 'Kite Club', s: 'Three kites, and each one picks its own target', rg: 1.1,
    go(c) { const { o, d, op, x, y, rg } = c, T = [0, 0, 0]; c.g.away = 2; for (let i = 0; i < 3; i++) { let e = 0; still({ id: 'dieu', x: x + (i - 1) * 40, y: y - 20, t: 2.3, size: 37, air: 1, o: op, k: .3 + i * .1, tick(s, dt) { if (!e || e.dead) { const L = foesIn(rg * 1.2, o.x, o.y); T[i] = 0; e = T[i] = L.find(q => !T.includes(q)) || L[0] || 0; } if (e) { const dx = e.x + (i - 1) * 22 - s.x, dy = e.y - 72 - s.y, l = hyp(dx, dy) || 1, v = Math.min(380 * dt, l); s.x += dx / l * v; s.y += dy / l * v; } s.rot = calm ? 0 : Math.sin(W.time * 5 + i * 2) * .16; if ((s.k -= dt) <= 0) { s.k = .33; const q = e && !e.dead && hyp(e.x - s.x, e.y - s.y - 40) < 200 ? e : nearest(s.x, s.y + 40, 170); if (q) bolt(s.x, s.y, q, d * .58, op); } } }); } },
    demo: u => FOE2.flatMap(([x, y], i) => { const q = seg(u, 0, .3), X = HX + (x - HX) * q, Y = HY - 10 + (y - 26 - HY + 10) * q; return [['dieu', X, Y, 21, Math.sin(u * 12 + i) * .15], ...(u > .3 && (u * 6 + i * .33) % 1 < .3 ? [['|', x, y, 18]] : [])]; }) },
  { name: 'Key Moment', s: 'Charges up, then drops one giant thunderbolt',
    go(c) { const { o, d, op, x, y } = c, m = thick(foesIn(c.rg, o.x, o.y).slice(0, 14), 130), T = 1.05, r = 150 * area(), q2 = { ...op, shock: 1 }; let e = m, tx = m.x, ty = m.y; c.g.away = 1.2; still({ id: 'dieu', x, y, t: T, size: 48, air: 1, o: op, land: [tx, ty, r], tick(s, dt) { if (e.dead) e = nearest(tx, ty, 200) || e; if (!e.dead) { tx += (e.x - tx) * Math.min(1, 6 * dt); ty += (e.y - ty) * Math.min(1, 6 * dt); } s.land = [tx, ty, r]; s.x += (tx - s.x) * .12; s.y += (ty - 120 - s.y) * .12; s.size = 48 + (T - s.t) * 22; if (Math.random() < .3) sparks(s.x, s.y, rnd(TAU), 2, '#fff27a', 200); }, fin() { for (let i = 0; i < 4; i++) W.fx.push({ k: 'zap', pts: [[tx + rnd(-50, 50), ty - 420], [tx + rnd(-46, 46), ty - 260], [tx + rnd(-34, 34), ty - 120], [tx + rnd(-10, 10), ty]], x: tx, y: ty, t: .28, T: .28 }); W.fx.push({ k: 'flash', x: tx, y: ty, r: r * .9, t: .14, T: .14 }); ring(tx, ty, r, '#fff27a', .34); ring(tx, ty, r * .6, '#ffffff', .24); if (c.mine) jolt(7); if (!quiet('thun', .12)) { noise(1400, 90, .5, .4, .7); tone(110, 40, .4, 'sawtooth', .08); } whirl({ x: tx, y: ty }, r, d * 8.5, 180, q2); } }); },
    demo: u => { const q = seg(u, 0, .3), z = seg(u, .62, .8); return [['dieu', HX + q * 78, HY - 8 - q * 26, 24 + seg(u, .3, .6) * 10, Math.sin(u * 16) * .12], ...(u > .3 && u < .62 ? [['o', 106, 50, 34]] : []), ...(z > 0 && z < 1 ? [['|', 102, 54, 60], ['|', 110, 54, 60], ['o', 106, 50, 14 + z * 26]] : [])]; } }],
  pizza: [{ name: 'Extra Cheese', s: 'Splats into hot cheese. Everyone on it gets stuck',
    go(c) { const { d, op } = c, m = thick(foesIn(c.rg, c.o.x, c.o.y).slice(0, 14), 100), q = toss(c, m, 480, .22, .7), r = 88 * area(); c.g.away = .4; c.go('pizza', 0, q.T, { ...q, size: 44, spin: 9, fin(s) { pop(s.x, s.y, r, d * .85, op, '#ffd23f'); const L = W.shots.filter(q => q.id === 'cheese' && !q.dead); if (L.length >= 3) L[0].t = Math.min(L[0].t, .2); still({ id: 'cheese', low: 1, x: s.x, y: s.y, t: 3.4, size: r * 2.1, o: op, k: .3, tick(q, dt) { q.size = r * 2.1 * Math.min(1, q.t * 5, (3.4 - q.t) * 6 + .4); if ((q.k -= dt) > 0) return; q.k = .4; for (const e of foesIn(r * .9, q.x, q.y)) { hurtFoe(e, d * .24, 0, 0, { dot: 1, w: 'pizza', pal: op.pal, st: op.st, q: op.q, qv: op.qv, c: '#ffc03a', zone: 1 }); if (e.dead) continue; afflict(e, 'slow'); if (!e.f.boss) { const l = hyp(q.x - e.x, q.y - e.y) || 1; e.x += (q.x - e.x) / l * 7; e.y += (q.y - e.y) / l * 7; } } } }); } }); },
    demo: u => { const q = seg(u, .02, .28); return u < .28 ? [['pizza', HX + q * 78, HY - 4 - Math.sin(q * Math.PI) * 30, 26, spinAt(u, 3)]] : [['cheese', 106, 50, 70 * Math.min(1, seg(u, .26, .36) + .2) * (1 - seg(u, .88, .98)), 0]]; } },
  { name: 'Leftovers', s: 'Slices stay on the floor and bite whoever steps on them',
    go(c) { const { d, op } = c, drop = s => { if (s.done) return; s.done = 1; puff(s.x, s.y, '#ffd23f', 6); const L = W.shots.filter(q => q.id === 'slice' && q.low && !q.dead); for (let i = 0; i < L.length - 20; i++) L[i].t = 0; for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + rnd(.3), l = i % 2 ? 62 : 112, x0 = s.x, y0 = s.y, o = { x: x0 + Math.cos(a) * l, y: y0 + Math.sin(a) * l }; keep(o, 20); still({ id: 'slice', low: 1, x: x0, y: y0, t: 7, size: 32, r: -1e3, rot: a, kb: 0, pierce: 0, dmg: d * .9, o: op, k: 0, tick(q, dt) { if (q.k >= 1) return; q.k = Math.min(1, q.k + dt * 5); if (q.k === 1) q.r = 21; q.x = x0 + (o.x - x0) * q.k; q.y = y0 + (o.y - y0) * q.k; }, on(e) { puff(e.x, e.y, '#d8321e', 3); } }).pierce = 0; } }; c.g.away = .4; c.go('pizza', 480, c.rg / 480, { size: 44, r: 21, spin: 11, dmg: d, on: (e, s) => { drop(s); s.dead = true; }, fin: drop }); },
    demo: u => { const q = seg(u, .02, .28), z = seg(u, .28, .42); return u < .28 ? [['pizza', HX + q * 72, HY - q * 2, 26, spinAt(u, 3)]] : Array.from({ length: 7 }, (_, i) => { const a = i / 7 * TAU, l = z * (i % 2 ? 20 : 36), k = .55 + i * .06; return ['slice', 100 + Math.cos(a) * l * 1.1, 48 + Math.sin(a) * l * .85, u < k + .1 ? 17 : 0, a]; }); } }],
  globe: [{ name: 'Ice Breaker', s: 'Freezes a crowd. The fallen shatter into ice shards',
    go(c) { const { d, op } = c, m = thick(foesIn(c.rg, c.o.x, c.o.y).slice(0, 14), 95), q = toss(c, m, 460, .25, .75), q2 = { ...op, ice: .3 }; c.g.away = .3; c.go('globe', 0, q.T, { ...q, size: 38, spin: 5, fin(s) { snowburst(s.x, s.y, 92, d * .95, op, .9); const L = foesIn(92 * area(), s.x, s.y).concat(W.foes.filter(e => e.dead && hyp(e.x - s.x, e.y - s.y) < 92 * area() + e.r)); still({ id: 'globe', x: s.x, y: s.y, t: 3, hide: 1, size: 1, o: op, tick(q) { for (const e of L) if (e.dead && !e.shat && !e.f.fake) { e.shat = 1; if (W.shots.length > 110) continue; puff(e.x, e.y, '#dff6ff', 4); if (!quiet('shat', .06)) tone(2400, 3200, .06, 'triangle', .05); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + rnd(.6); shot({ id: 'shard', x: e.x, y: e.y, vx: Math.cos(a) * 430, vy: Math.sin(a) * 430, rot: a, t: .42, dmg: d * .5, size: 24, r: 12, pierce: 1, o: q2, hi: 1 }); } } } }); } }); },
    demo: u => { const q = seg(u, .02, .28), z = seg(u, .5, .85); return u < .28 ? [['globe', HX + q * 78, HY - 4 - Math.sin(q * Math.PI) * 30, 24, 0]] : [...(u < .45 ? [['o', 106, 50, seg(u, .28, .45) * 32]] : []), ...(z > 0 && z < 1 ? FOE2.slice(0, 2).flatMap(([x, y]) => Array.from({ length: 6 }, (_, i) => ['shard', x + Math.cos(i / 6 * TAU) * z * 32, y + Math.sin(i / 6 * TAU) * z * 32, 13, i / 6 * TAU])) : [])]; } },
  { name: 'Cold Shoulder', s: 'Frost all around you. Come too close and freeze', mid: 1, rg: .48,
    go(c) { const { g, o, d, op } = c, r = 138 * area(), old = g.frost; if (old && !old.dead && old.t > 0) { old.t = 2.6; old.d = d; return; } const q2 = { ...op, ice: .9 }; g.frost = still({ id: 'globe', x: o.x, y: o.y, t: 2.6, hide: 1, size: 1, frost: r, up: 0, o: op, d, k: .1, tick(s, dt) { if (gone(o)) return void (s.dead = true); s.x = o.x; s.y = o.y; s.up = Math.min(1, s.up + dt * 3, s.t * 3); if ((s.k -= dt) > 0) return; s.k = .4; let n = 0; for (const e of foesIn(r, o.x, o.y)) { e.chill = W.time - (e.chillT || 0) < .7 ? (e.chill || 0) + 1 : 1; e.chillT = W.time; const cold = e.chill >= 4; if (cold) { e.chill = 0; n++; } hurtFoe(e, s.d * (cold ? 1.5 : .5), 0, 0, cold ? q2 : { ...op, dot: 1, zone: 1, c: '#a8e8ff' }); if (!e.dead) afflict(e, 'slow'); } if (n && !quiet('snow', .1)) tone(1700, 900, .12, 'sine', .03); } }); },
    demo: u => { const z = Math.min(1, u * 5, (1 - u) * 8) * 44; return [['o', MX, MY, z], ...Array.from({ length: 10 }, (_, i) => { const a = i * 2.4 + u * 3, l = z * (.35 + i % 4 * .2); return ['.', MX + Math.cos(a) * l * 1.1, MY + Math.sin(a) * l * .9, 2.4, '#e8fbff']; }), ['globe', MX + 14, MY - 10, 20, 0]]; } }],
};
const SP_LV = 4, splits = w => !!w && !isMythWeapon(w) && w.lv >= SP_LV && !!SPLIT[w.id], splitOf = w => w.sp && splits(w) ? SPLIT[w.id][w.sp - 1] : null, undecided = w => splits(w) && !w.sp, reachOf = w => (splitOf(w)?.rg || 1) * hydReach(w);
const swappable = (r, w) => G.phase === 'shop' && splits(w) && (!w.sp || w.spw === r.wave); // chọn rồi vẫn đổi được cho tới khi vào wave kế
function goodSplits(r) { for (const w of r.weapons || []) if (w && w.sp !== undefined && !(splits(w) && [1, 2].includes(w.sp))) { delete w.sp; delete w.spw; } }
function pickSplit(i, n) { const r = G.run, w = r.weapons[i]; if (!w || !SPLIT[w.id]?.[n - 1] || !swappable(r, w) || w.sp === n) return; w.sp = n; w.spw = r.wave; flag('split', w.id + n); S.up(); checkAch(); }

/* ---------- ổ bánh mì làm mồi ---------- */
const baited = e => { if (!W.baits?.length || e.f.boss || e.f.elite || e.f.champ || e.f.prize || e.f.steal || e.f.egg) return null; for (const q of W.baits) if (hyp(q.x - e.x, q.y - e.y) < 270) return q; return null; };
function stepSplit(dt) {
  if (!W.baits?.length) return; for (const q of W.baits) { q.t -= dt; if ((q.n -= dt) <= 0) { q.n = .4; for (const e of foesIn(58, q.x, q.y)) { hurtFoe(e, q.d, 0, 0, q.op); if (!e.dead && Math.random() < .3) afflict(e, 'poison', q.d); } } if (q.t <= 0) puff(q.x, q.y, '#e8c080', 7); } W.baits = W.over ? [] : W.baits.filter(q => q.t > 0);
}
function drawSplitLow() {
  for (const s of W.shots) {
    if (s.low) put(s.id, s.size, s.x, s.y, { rot: s.rot || 0, sy: .74, a: s.id === 'slice' ? 1 : .92 });
    else if (s.air) shadow(s.x, s.y + 74, 13);
    else if (s.tie) { cx.lineWidth = 5; for (const [c, w] of [[INK, 8], ['#e0c080', 4]]) { cx.strokeStyle = c; cx.lineWidth = w; cx.beginPath(); for (const e of s.tie) if (!e.dead) { cx.moveTo(s.x, s.y + 6); cx.lineTo(e.x, e.y + e.r * .3); } cx.stroke(); } cx.fillStyle = '#e0c080'; cx.strokeStyle = INK; cx.lineWidth = 3; cx.beginPath(); cx.arc(s.x, s.y + 6, 9, 0, TAU); cx.fill(); cx.stroke(); }
    else if (s.frost) { const r = s.frost * s.up; cx.globalAlpha = .3; cx.fillStyle = '#bfeeff'; cx.beginPath(); cx.arc(s.x, s.y + 4, r, 0, TAU); cx.fill(); cx.globalAlpha = .9; cx.strokeStyle = '#ffffff'; cx.lineWidth = 4; cx.setLineDash([3, 15]); cx.lineCap = 'round'; cx.lineDashOffset = calm ? 0 : W.time * 30; cx.beginPath(); cx.arc(s.x, s.y + 4, r, 0, TAU); cx.stroke(); cx.setLineDash([]); cx.lineCap = 'butt'; cx.fillStyle = '#ffffff'; for (let i = 0; i < 12; i++) { const a = i * 2.4 + (calm ? 0 : W.time * .7), l = r * (.3 + i % 5 * .16); cx.beginPath(); cx.arc(s.x + Math.cos(a) * l, s.y + 4 + Math.sin(a) * l, 3, 0, TAU); cx.fill(); } cx.globalAlpha = 1; }
    if (s.land) { const [x, y, r] = s.land; cx.globalAlpha = .28; cx.fillStyle = INK; cx.beginPath(); cx.ellipse(x, y + 6, r * .8, r * .55, 0, 0, TAU); cx.fill(); cx.globalAlpha = 1; }
  }
  for (const q of W.baits || []) { shadow(q.x, q.y + 12, 26); cx.strokeStyle = '#ffd23f'; cx.lineWidth = 3; cx.globalAlpha = .7; cx.beginPath(); cx.ellipse(q.x, q.y + 6, 58, 34, 0, 0, TAU); cx.stroke(); cx.globalAlpha = 1; put('banhmi', 62 * (.62 + .38 * q.t / 3), q.x, q.y, { rot: calm ? 0 : Math.sin(W.time * 9) * .1 }); } }
function drawPins(e) { for (let i = 0; i < (e.pins || 0); i++) put('phitieu', 19, e.x + [-.5, .45, -.1, .55, -.55][i] * e.r, e.y + [-.5, -.2, .4, .5, .2][i] * e.r, { rot: i * 1.3 }); }

/* ---------- thẻ chọn: mỗi kiểu có một khung diễn nhỏ, nhìn là hiểu ---------- */
const FOE2 = [[104, 30], [122, 58], [92, 66]], FOE3 = [[116, 26], [32, 34], [104, 72], [42, 70]];
const forkRow = id => SPLIT[id] ? `<p class="up fkr">${stars(SP_LV)}<span><b>Split Decision.</b> ${SPLIT[id][0].name} or ${SPLIT[id][1].name}</span></p>` : '';
const forkHTML = (w, i, open) => `<div class="fork" role="group" aria-label="Split Decision">${w.sp ? '' : '<p class="ultt">Split Decision</p>'}<div class="fk2">${SPLIT[w.id].map((q, n) => open || w.sp === n + 1 ? `<button class="fk ${w.sp === n + 1 ? 'on' : ''}" ${open ? `data-split="${i}:${n + 1}"` : 'disabled'} aria-pressed="${w.sp === n + 1}"><canvas width="${W2 * 2}" height="${H2 * 2}" data-demo="${w.id}:${n}"></canvas><b>${q.name}</b><span>${q.s}</span></button>` : '').join('')}</div></div>`;
const splitBadge = w => undecided(w) ? `<span class="upb">${ic('i_split', 'Pick a style')}</span>` : '';
function drawDemo(c, id, n, u) { // vẽ một khung hình của cảnh diễn, u từ 0 tới 1
  const q = SPLIT[id][n], F = q.mid ? FOE3 : FOE2, x0 = q.mid ? MX : HX, y0 = q.mid ? MY : HY, L = q.demo(u), near = q.demo(Math.max(0, u - .035)), who = lookOf(G.run || { char: 'giong' });
  const one = (k, size, x, y, rot = 0, sx = 1, sy = 1, white = 0) => { if (!(size > 1)) return; const im = sprite(isBeast(k) ? k + '@0' : k, 60, white), h = im.height / im.width; c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); c.drawImage(im, -size / 2, -size * h / 2, size, size * h); c.restore(); };
  const hit = (x, y) => [...L, ...near].some(o => '~-='.includes(o[0]) ? o[3] > 4 && offLine(x, y, o[1], o[2], o[4], o[5]) < 9 : o[0] === '|' ? hyp(x - o[1], y - o[2]) < 9 : o[0] === 'o' ? o[3] > 2 && Math.abs(hyp(x - o[1], y - o[2]) - o[3]) < 9 : o[0] !== '.' && o[3] > 4 && (o[5] ? Math.abs((y - o[2]) * Math.cos(o[4] || 0) - (x - o[1]) * Math.sin(o[4] || 0)) < 12 && hyp(x - o[1], y - o[2]) < o[3] * o[5] * .5 + 6 : hyp(x - o[1], y - o[2]) < o[3] * .42 + 8));
  c.setTransform(2, 0, 0, 2, 0, 0); c.imageSmoothingEnabled = false; c.fillStyle = '#c39153'; c.fillRect(0, 0, W2, H2); c.fillStyle = '#b5834a'; c.beginPath(); c.arc(MX, MY, 40, 0, TAU); c.fill();
  F.forEach(([x, y]) => { const h = hit(x, y), j = h ? 3 : 0; c.fillStyle = '#0003'; c.beginPath(); c.ellipse(x, y + 11, 9, 3, 0, 0, TAU); c.fill(); one('matroi', 24, x + (x > x0 ? j : -j), y); if (h) { c.globalAlpha = .7; one('matroi', 24, x + (x > x0 ? j : -j), y, 0, 1, 1, 1); c.globalAlpha = 1; } });
  c.fillStyle = '#0003'; c.beginPath(); c.ellipse(x0, y0 + 13, 11, 3, 0, 0, TAU); c.fill(); one(who, 32, x0, y0);
  for (const o of L) if (o[0] === 'o') { if (o[3] > 1) { c.strokeStyle = '#fff8ea'; c.lineWidth = 3; c.beginPath(); c.arc(o[1], o[2], o[3], 0, TAU); c.stroke(); } } else if ('~-=|'.includes(o[0])) { const [k, x, y, w, X = x, Y = y, z = 0] = o, P = k === '|' ? [[x + 5, y - w], [x - 4, y - w * .5], [x, y]] : k === '~' ? [[x, y], [x + (X - x) * .33 + (z % 2 ? 6 : -6), y + (Y - y) * .33 + (z % 2 ? -6 : 6)], [x + (X - x) * .66 + (z % 2 ? -6 : 6), y + (Y - y) * .66 + (z % 2 ? 6 : -6)], [X, Y]] : [[x, y], [X, Y]]; for (const [q, l] of k === '=' ? [[INK, w + 3], ['#e0c080', w]] : k === '-' ? [['#ffc21f', w], ['#fff8d8', w * .4]] : [['#ffd23f', 5], ['#ffffff', 2]]) { c.strokeStyle = q; c.lineWidth = l; c.lineJoin = 'round'; c.beginPath(); P.forEach(p => c.lineTo(...p)); c.stroke(); } }
    else if (o[0] === '.') { c.fillStyle = o[4] || '#8a4ad0'; c.strokeStyle = INK; c.lineWidth = 1.5; c.beginPath(); c.arc(o[1], o[2], o[3], 0, TAU); c.fill(); if (!o[4]) c.stroke(); } else one(o[0], o[3], o[1], o[2], o[4], o[5], o[6]);
}
let demoOn = 0;
function playDemos() { // chỉ chạy khi bảng đang mở
  const id = ++demoOn, t0 = performance.now(); const tick = now => { if (id !== demoOn) return; const L = $('info').hidden ? [] : [...$('info').querySelectorAll('canvas[data-demo]')]; if (!L.length) return; for (const [i, k] of L.entries()) { const [w, n] = k.dataset.demo.split(':'); drawDemo(k.getContext('2d'), w, +n, calm ? .5 : ((now - t0) / 1700 + i * .5) % 1); } if (!calm) requestAnimationFrame(tick); }; tick(t0);
}
const splitPairs = s => Object.keys(SPLIT).filter(k => s.split?.[k + 1] && s.split?.[k + 2]).length;
ACH.push(
  { id: 'split1', name: 'Decision Maker', s: 'Pick a style for a level 4 weapon', ic: 'i_split', need: 1, val: s => cnt(s.split), coin: 40 },
  { id: 'split2', name: 'Both Sides of the Story', s: 'Try both styles of 6 weapons', ic: 'i_split', need: 6, val: splitPairs, coin: 200, gem: 8 },
);

// One Good Turn: trạng thái của tám kiểu đánh kéo dài được giữ giữa trận.
const TURN_SPAN = { anchor: 1.08, sling: .48, bridge: 2.9, marcher: 2.6, streak: 1.7, popper: .85, links: 1.35, pinata: 1.38, spire: 2.35, deck: 2.15, traffic: .78, magnet: .86, tackle: .55, lure: 1.42 };
function turnWork(c, k, more = {}) {
  const run = W.turnWork ||= { n: 0, L: [] };
  const t = TURN_SPAN[k], q = { k, t, ox: c.o.x, oy: c.o.y, x: c.e.x, y: c.e.y, a: c.a, d: c.d, op: c.op, slot: spiritSlot(c), tick: 0, mine: c.mine, ...more };
  if (run.L.length >= 48) return;
  run.L.push(q);
  c.g.away = Math.min(t, .65);
  return q;
}
const turnTag = e => e.turnId ||= ++W.turnWork.n;
const turnTarget = id => W.foes.find(e => e.turnId === id && !e.dead && !(e.down > 0));
const turnOwner = q => q.mine ? W.p : q.op.pal && W.buddy ? W.buddy : { x: q.ox, y: q.oy };
const turnLine = (a, b, width, dmg, op) => {
  const x = (a.x + b.x) / 2, y = (a.y + b.y) / 2, r = hyp(a.x - b.x, a.y - b.y) / 2 + width + 16;
  for (const e of foesIn(r, x, y)) if (offLine(e.x, e.y, a.x, a.y, b.x, b.y) <= width + e.r) hurtFoe(e, dmg, 0, 0, op);
};
const turnTargetDemo = (id, x, y, size, u) => [[id, x, y, size, spinAt(u, 2)]];
Object.assign(SPLIT, {
  yoyo: [
    { name: 'Taut of the Town', s: 'A spinning anchor lets you cut with the string',
      go(c) { turnWork(c, 'anchor'); },
      demo(u) {
        const v = seg(u, 0, .32), x = HX + (110 - HX) * v, y = HY - 19 * v;
        return [['=', HX, HY, 3, x, y], ...turnTargetDemo('yoyo', x, y, 25, u)];
      } },
    { name: 'Yo and Behold', s: 'Wrap one monster and fling it into another',
      go(c) {
        const L = foesIn(c.rg, c.o.x, c.o.y), e = L.find(e => liftable(e) && !e.f.champ && !e.nem && !e.pal);
        if (!e) { pop(c.e.x, c.e.y, 52, c.d * 1.3, c.op, '#f8c65a'); return; }
        const next = L.find(t => t !== e), a = Math.atan2(e.y - c.o.y, e.x - c.o.x);
        const q = turnWork(c, 'sling', { x: e.x, y: e.y,
          dx: next?.x ?? e.x + Math.cos(a) * 65, dy: next?.y ?? e.y + Math.sin(a) * 65 });
        if (!q) return;
        q.id = turnTag(e);
        e.held = e.turnHeld = W.time + q.t + .025;
      },
      demo(u) {
        const v = seg(u, .38, .9), x = 105 + 19 * v, y = 31 + 30 * v - Math.sin(v * Math.PI) * 25;
        return [['=', HX, HY, 3, x, y], ['matroi', x, y, 24], ...turnTargetDemo('yoyo', x, y + 9, 19, u)];
      } },
  ],
  tiki: [
    { name: 'Torch Relay', s: 'Twin totems burn everything between them',
      go(c) {
        const a = Math.atan2(c.e.y - c.o.y, c.e.x - c.o.x);
        turnWork(c, 'bridge', { dx: c.e.x + Math.sin(a) * 72, dy: c.e.y - Math.cos(a) * 72,
          x: c.e.x - Math.sin(a) * 72, y: c.e.y + Math.cos(a) * 72 });
      },
      demo(u) { return [['tiki', 85, 24, 28], ['tiki', 127, 65, 28], ['-', 85, 26, 2 + 5 * Math.sin(u * Math.PI), 127, 65]]; } },
    { name: 'Totem on the Go', s: 'A walking totem fires bursts into nearby crowds',
      go(c) { turnWork(c, 'marcher', { x: c.x, y: c.y }); },
      demo(u) {
        const x = 56 + u * 58, y = 55 - 19 * u;
        return [['tiki', x, y - Math.abs(Math.sin(u * 14)) * 6, 29],
          ...[-.8, 0, .8].map(a => ['hoama', x + 25 * u * Math.cos(a), y + 25 * u * Math.sin(a), 13, a])];
      } },
  ],
  sauce: [
    { name: 'Sauce of Trouble', s: 'Paints a strip of sauce that burns underfoot',
      go(c) { c.g.t *= 2.7; turnWork(c, 'streak', { dx: c.e.x, dy: c.e.y, x: c.x, y: c.y }); },
      demo(u) { return [['sauce', 55, 36, 25, .62], ...[0,1,2,3,4,5].map(i => ['.', 60 + i * 11, 42 + i * 3, 4 + Math.sin(u * TAU + i), '#fa6940'])]; } },
    { name: 'Hot to Trot', s: 'Three sauce drops pop one after another',
      go(c) { c.g.t *= 2.3; const a = Math.atan2(c.e.y - c.o.y, c.e.x - c.o.x); turnWork(c, 'popper', { a, n: 0 }); },
      demo(u) {
        return [['sauce', 52, 43, 24, u], ...[-1,0,1].map((i) => ['o', 105 + i * 14, 48 - i * 14, 22 * seg(u, .22 + (i+1)*.19, .58 + (i+1)*.19)])];
      } },
  ],
  voodoo: [
    { name: 'Pin Pals', s: 'Links three monsters, then pulses pain between them',
      go(c) {
        const q = turnWork(c, 'links');
        if (q) q.ids = foesIn(c.rg, c.o.x, c.o.y).slice(0, 3).map(turnTag);
      },
      demo(u) { return [['voodoo', 63, 49, 26], ...FOE2.map(([x,y]) => ['~', 63, 49, 4, x, y, u < .5 ? 1 : 2])]; } },
    { name: 'Rag Doll Rumble', s: 'A decoy stores touches and pops into flying pins',
      go(c) { turnWork(c, 'pinata', { ids: [] }); },
      demo(u) { return [['voodoo', 104, 48, 30 + 6 * u], ['o', 104, 48, 39 * seg(u, .6, 1)]]; } },
  ],
  // Đợt 158: thêm 4 cặp Split Decision (brolly, cards, anvil, reel)
  brolly: [
    { name: 'Gust Front', s: 'Swats shots and fires a wide gale through crowds',
      go(c) {
        c.g.swing = c.g.T = .24; if (c.mine) kick(c.a, 2.2);
        W.fx.push({ k: 'arc', x: c.o.x, y: c.o.y, r: c.rg * 1.1, a: c.a, h: 1.35, t: .22, T: .22, c: '#ffe89ac0' });
        c.cone(1.35); swat(c.o.x, c.o.y, c.rg * 1.25, c.a, 9, { d: c.d * 1.1, op: c.op });
        c.go('gust', 520, .48, { size: 56, r: 28, pierce: 9, kb: .9, dmg: c.d * .75 }, c.a);
      },
      demo(u) {
        const x = HX + 18 + u * 86;
        return [['brolly', HX + 14, HY, 30, -1 + u * 2], ['gust', x, HY, 34, 0], ['o', HX + 10, HY, 24 * seg(u, 0, .45)]];
      } },
    { name: 'Storm Spire', s: 'Plants the brolly to draw lightning bolts down',
      go(c) {
        const L = (W.turnWork?.L || []).filter(q => q.k === 'spire'); if (L.length >= 2) L[0].t = 0;
        const pos = { x: c.e.x, y: c.e.y }; keep(pos, 32);
        turnWork(c, 'spire', pos);
      },
      demo(u) {
        const [tx, ty] = FOE2[Math.floor(u * 3) % 3];
        return [['brolly', 92, 46, 28, -1.57], ['|', 92, 34, 34 * seg(u, 0, .5)], ['~', 92, 44, 5, tx, ty, Math.floor(u * 4)]];
      } },
  ],
  cards: [
    { name: 'Stacked Deck', s: 'Deals five cards with a guaranteed Ace crit in front',
      go(c) {
        const S = ['cd', 'ch', 'cs', 'cc', 'cd'];
        for (let i = 0; i < 5; i++) {
          const k = S[i], ace = i === 2, b = c.a + (i - 2) * .13;
          const s = c.go(k, 640, .56, { size: ace ? 36 : 30, r: 14, spin: 14, pierce: k === 'cd' ? 9 : 0, dmg: ace ? c.d * 1.75 : c.d * .92 }, b);
          s.o = ace ? { ...c.op, crit: 1 } : k === 'cc' ? { ...c.op, daze: 1 } : k === 'ch' ? { ...c.op, feed: .15 } : c.op;
        }
      },
      demo(u) {
        return ['cd', 'ch', 'cs', 'cc', 'cd'].map((k, i) => [k, HX + 10 + u * 96, HY + (i - 2) * 14 * u, i === 2 ? 24 : 18, spinAt(u, 2)]);
      } },
    { name: 'Orbiting Deck', s: 'Four cards orbit you, then fling outward at the end', mid: 1,
      go(c) {
        const L = (W.turnWork?.L || []).filter(q => q.k === 'deck' && q.mine === c.mine); if (L.length >= 2) L[0].t = 0;
        turnWork(c, 'deck', { n: 4 });
      },
      demo(u) {
        return SUITS.map((k, i) => { const a = u * TAU + i * TAU / 4; return [k, MX + Math.cos(a) * 36, MY + Math.sin(a) * 28, 19, a]; });
      } },
  ],
  anvil: [
    { name: 'Heavy Traffic', s: 'Drops three rapid anvils in a line ahead',
      go(c) {
        const a = Math.atan2(c.e.y - c.o.y, c.e.x - c.o.x);
        turnWork(c, 'traffic', { a, n: 0, dx: c.e.x, dy: c.e.y });
      },
      demo(u) {
        return [0, 1, 2].flatMap(i => { const v = seg(u, i * .26, i * .26 + .34), x = 84 + i * 24, y = 46 + (i - 1) * 12; return v <= 0 ? [] : v < .8 ? [['anvil', x, y - (1 - v) * 42, 22]] : [['anvil', x, y, 22], ['o', x, y, 18 * (v - .75) * 4]]; });
      } },
    { name: 'Iron Magnet', s: 'Pulls nearby foes together before a giant drop',
      go(c) {
        const e = crowdIn(c.o, c.rg, 120) || c.e, pos = { x: e.x, y: e.y }; keep(pos, 36);
        turnWork(c, 'magnet', pos);
      },
      demo(u) {
        const drop = seg(u, .62, .9);
        return u < .65 ? [['o', 106, 48, 34 * (1 - u / .65)], ['anvil', 106, 16, 22]] : [['anvil', 106, 16 + 32 * drop, 28], ['o', 106, 48, 32 * seg(u, .82, 1)]];
      } },
  ],
  reel: [
    { name: 'Tackle Box', s: 'Casts three lines at once to shock a crowd',
      go(c) { turnWork(c, 'tackle', { a: c.a, dx: Math.min(c.rg * 1.05, 320), dy: 0 }); },
      demo(u) {
        const v = seg(u, 0, .55);
        return [...FOE2.map(([x, y]) => ['=', HX, HY, 3, HX + (x - HX) * v, HY + (y - HY) * v]), ...(u > .45 ? [['~', FOE2[0][0], FOE2[0][1], 5, FOE2[1][0], FOE2[1][1], 1], ['~', FOE2[1][0], FOE2[1][1], 5, FOE2[2][0], FOE2[2][1], 2]] : [])];
      } },
    { name: 'Sinker Swinger', s: 'Whirls a heavy lure all around you through crowds', mid: 1,
      go(c) {
        const L = (W.turnWork?.L || []).filter(q => q.k === 'lure' && q.mine === c.mine); if (L.length >= 2) L[0].t = 0;
        turnWork(c, 'lure', { a: c.a, dx: clamp(c.rg * .55, 105, 155), dy: 0 });
      },
      demo(u) {
        const a = u * TAU * 1.5, x = MX + Math.cos(a) * 42, y = MY + Math.sin(a) * 32;
        return [['=', MX, MY, 3, x, y], ['reel', x, y, 22, a], ...(u > .82 ? [['o', x, y, 22 * seg(u, .82, 1)]] : [])];
      } },
  ],
});

function goodTurnWork(f) {
  const q = f?.turnWork;
  if (!q) return;
  if (Number.isInteger(q.n) && q.n >= 0 && Array.isArray(q.L) && q.L.length <= 48 && q.L.every(o =>
    o && TURN_SPAN[o.k] && ['t','x','y','ox','oy','a','d','tick'].every(k => Number.isFinite(o[k])) &&
    o.t <= TURN_SPAN[o.k] && o.t > 0 && WEAPONS[o.op?.w] &&
    (!['sling','bridge','streak','traffic','tackle','lure'].includes(o.k) || Number.isFinite(o.dx) && Number.isFinite(o.dy)) &&
    (!['links','pinata'].includes(o.k) || Array.isArray(o.ids) && o.ids.every(i => Number.isInteger(i) && i > 0 && i <= q.n)) &&
    (o.k !== 'sling' || Number.isInteger(o.id) && o.id > 0 && o.id <= q.n) &&
    (!['popper','traffic'].includes(o.k) || Number.isInteger(o.n) && o.n >= 0 && o.n <= 3) &&
    (o.k !== 'deck' || Number.isInteger(o.n) && o.n >= 1 && o.n <= 6))) return;
  delete f.turnWork;
  for (const e of f.foes || []) if (e.turnHeld) { delete e.turnHeld; delete e.held; }
}

function turnWorkStep(dt) {
  const L = W.turnWork?.L;
  if (!L?.length || W.over) return;
  for (const q of L) {
    q.t = Math.max(0, q.t - dt);
    const u = 1 - q.t / TURN_SPAN[q.k], o = turnOwner(q), end = { x: q.dx, y: q.dy };
    q.tick -= dt;
    if (q.k === 'anchor' && q.tick <= 0) {
      q.tick = .22; const v = Math.min(1, u * 4), tip = { x: q.ox + (q.x - q.ox) * v, y: q.oy + (q.y - q.oy) * v };
      turnLine(o, tip, 11, q.d * .44, q.op);
      turnLine(tip, tip, 22, q.d * .34, q.op);
    } else if (q.k === 'sling') {
      const e = turnTarget(q.id), v = seg(u, .24, 1);
      if (e) {
        e.x = q.x + (end.x - q.x) * v; e.y = q.y + (end.y - q.y) * v;
        e.kx = e.ky = 0; keep(e, e.r);
        if (W.walls) blockAt(e, e.r);
      }
      if (!q.t) {
        if (e) { delete e.turnHeld; delete e.held; }
        const o = e || end;
        pop(o.x, o.y, 72, q.d * 1.25, q.op, '#f9b470');
      }
    } else if (q.k === 'bridge' && q.tick <= 0) {
      q.tick = .47; turnLine(q, end, 18, q.d * .67, q.op);
    } else if (q.k === 'marcher') {
      const e = nearest(q.x, q.y, 280);
      if (!e) continue;
      const dx = e.x - q.x, dy = e.y - q.y, l = hyp(dx, dy) || 1;
      const v = clamp(l - 50, 0, dt * 195);
      q.x += dx / l * v; q.y += dy / l * v; keep(q, 14);
      if (W.walls) blockAt(q, 18);
      if (q.tick <= 0 && l <= 130) {
        q.tick = .46;
        const a = Math.atan2(dy, dx);
        for (const b of [a - .33, a, a + .33]) shot({ id:'hoama', x:q.x, y:q.y, vx:Math.cos(b)*410, vy:Math.sin(b)*410, rot:b, t:.43, dmg:q.d*.62, r:14, size:26, o:q.op });
      }
    } else if (q.k === 'streak' && q.tick <= 0) {
      q.tick = .32; turnLine(q, end, 17, q.d * .53, q.op);
    } else if (q.k === 'popper' && q.n < 3 && q.tick <= 0) {
      q.tick = .24;
      const a = q.a + (q.n - 1) * 1.52, r = q.n === 1 ? 0 : 45;
      pop(q.x + Math.cos(a) * r, q.y + Math.sin(a) * r, 54, q.d * .83, q.op, '#ff7243'); q.n++;
    } else if (q.k === 'links' && q.tick <= 0) {
      q.tick = .28;
      const L = q.ids.map(turnTarget).filter(Boolean);
      for (const e of L) hurtFoe(e, q.d * (.23 + L.length * .055), 0, 0, q.op);
    } else if (q.k === 'pinata') {
      for (const e of foesIn(51, q.x, q.y)) {
        const id = turnTag(e);
        if (!q.ids.includes(id)) q.ids.push(id);
        if (q.ids.length >= 4) { q.t = 0; break; }
      }
      if (q.t > 0) continue;
      pop(q.x, q.y, 78 + q.ids.length * 6, q.d * (1.2 + q.ids.length * .24), q.op, '#d2a0ef');
      for (let i = 0; i < q.ids.length; i++) {
        const a = q.a + i * TAU / q.ids.length;
        shot({ id:'phitieu', x:q.x, y:q.y, vx:Math.cos(a)*330, vy:Math.sin(a)*330, rot:a, t:.38, dmg:q.d*.5, r:13, size:22, o:q.op });
      }
    } else if (q.k === 'spire') {
      swat(q.x, q.y, 68, 0, 9, { d: q.d * .8, op: q.op });
      if (q.tick <= 0) {
        q.tick = .45;
        const L = foesIn(195 * area(), q.x, q.y).slice(0, 2);
        if (L.length) {
          W.fx.push({ k: 'zap', pts: [[q.x + 18, q.y - 260], [q.x - 10, q.y - 130], [q.x, q.y - 26]], x: q.x, y: q.y, t: .18, T: .18 });
          for (const e of L) { bolt(q.x, q.y - 24, e, q.d * .72, q.op); if (!e.dead) afflict(e, 'shock'); }
        }
      }
    } else if (q.k === 'deck') {
      const r = 92;
      if (q.tick <= 0) {
        q.tick = .2;
        for (let i = 0; i < q.n; i++) {
          const ang = q.a + u * TAU * 2.2 + i * TAU / q.n, cx0 = o.x + Math.cos(ang) * r, cy0 = o.y + Math.sin(ang) * r;
          for (const e of foesIn(34, cx0, cy0)) hurtFoe(e, q.d * .95, Math.cos(ang) * 90, Math.sin(ang) * 90, i === 0 ? { ...q.op, crit: 1 } : q.op);
        }
      }
      if (!q.t) {
        for (let i = 0; i < q.n; i++) {
          const ang = q.a + TAU * 2.2 + i * TAU / q.n, cx0 = o.x + Math.cos(ang) * r, cy0 = o.y + Math.sin(ang) * r;
          shot({ id: SUITS[i % 4], x: cx0, y: cy0, vx: Math.cos(ang) * 520, vy: Math.sin(ang) * 520, rot: ang, spin: 14, t: .38, dmg: q.d * 1.15, r: 15, size: 30, pierce: 2, o: q.op });
        }
      }
    } else if (q.k === 'traffic' && q.n < 3 && q.tick <= 0) {
      q.tick = .18;
      const pos = { x: q.dx + Math.cos(q.a) * q.n * 72, y: q.dy + Math.sin(q.a) * q.n * 72 }; keep(pos, 32);
      const t = nearest(pos.x, pos.y, 95) || pos;
      dropAnvil({ x: t.x, y: t.y }, q.d * 1.15, q.op, 92 * area()); q.n++;
    } else if (q.k === 'magnet') {
      suck(q.x, q.y, 175 * area(), dt, 220);
      if (!q.t) {
        const br = 118 * area();
        boom(q.x, q.y, br, q.d * 1.65, { ...q.op, big: 1 });
        for (const e of foesIn(br, q.x, q.y)) if (!e.dead && !e.f.boss) afflict(e, 'stun');
        jolt(6); if (!quiet('clank', .08)) { tone(1250, 1180, .22, 'square', .035); tone(330, 90, .16, 'triangle', .12); }
      }
    } else if (q.k === 'tackle' && q.tick <= 0) {
      q.tick = 9;
      const hooked = [];
      for (const b of [-.36, 0, .36]) {
        const ang = q.a + b, tip = { x: o.x + Math.cos(ang) * q.dx, y: o.y + Math.sin(ang) * q.dx };
        turnLine(o, tip, 24, q.d * 1.45, q.op);
        const f = foesIn(q.dx, o.x, o.y).find(e => !hooked.includes(e) && offLine(e.x, e.y, o.x, o.y, tip.x, tip.y) <= 28 + e.r);
        if (f) { hooked.push(f); if (!f.f.boss && !f.f.elite) { f.x += (o.x - f.x) * .28; f.y += (o.y - f.y) * .28; } if (!f.dead) afflict(f, 'shock'); }
      }
      for (let i = 0; i < hooked.length - 1; i++) bolt(hooked[i].x, hooked[i].y, hooked[i + 1], q.d * 1.15, q.op);
    } else if (q.k === 'lure') {
      const ang = q.a + u * TAU * 1.5, tip = { x: o.x + Math.cos(ang) * q.dx, y: o.y + Math.sin(ang) * q.dx };
      if (q.tick <= 0) {
        q.tick = .1;
        turnLine(o, tip, 16, q.d * .45, q.op);
        for (const e of foesIn(48, tip.x, tip.y)) hurtFoe(e, q.d * 1.15, -Math.sin(ang) * 260, Math.cos(ang) * 260, q.op);
      }
      if (!q.t) pop(tip.x, tip.y, 88 * area(), q.d * 1.65, q.op, '#8fd8ff');
    }
  }
  W.turnWork.L = L.filter(q => q.t > 0);
}

const dollBait = e => !e.f.boss && !e.f.elite && !e.f.champ && !e.f.prize && !e.f.vip && W.turnWork?.L.find(q => q.k === 'pinata' && hyp(e.x - q.x, e.y - q.y) < 145);

function drawTurnWork() {
  if (W.over) return;
  const line = (a, b, c, width) => { cx.strokeStyle = c; cx.lineWidth = width; cx.beginPath(); cx.moveTo(a.x, a.y); cx.lineTo(b.x, b.y); cx.stroke(); };
  for (const q of W.turnWork?.L || []) {
    const u = 1 - q.t / TURN_SPAN[q.k], end = { x: q.dx, y: q.dy };
    if (q.k === 'anchor' || q.k === 'sling') {
      const v = Math.min(1, u * 4);
      const tip = q.k === 'anchor' ? { x:q.ox + (q.x-q.ox)*v, y:q.oy+(q.y-q.oy)*v } : turnTarget(q.id) || end;
      line(turnOwner(q), tip, '#f4dead', 3);
      put('yoyo', 38, tip.x, tip.y, { rot:calm ? 0 : W.time * 19 });
    } else if (q.k === 'bridge') {
      line(q, end, '#ff7a3e', 10); line(q, end, '#ffde8c', 3);
      for (const o of [q,end]) put('tiki', 56, o.x, o.y - 17);
    } else if (q.k === 'marcher') put('tiki', 53, q.x, q.y - 17 - (calm ? 0 : Math.abs(Math.sin(W.time*16))*6));
    else if (q.k === 'streak') {
      line(q, end, '#9f4229', 28); line(q, end, '#fa7042', 17);
    } else if (q.k === 'popper') put('sauce', 39, q.x, q.y - 22, { a:Math.min(1,q.t*5) });
    else if (q.k === 'links') {
      const L = q.ids.map(turnTarget).filter(Boolean);
      for (const e of L) line(q, e, '#d7a1eb', 3);
      put('voodoo', 37, q.x, q.y - 8);
    } else if (q.k === 'pinata') put('voodoo', 48 + q.ids.length * 6, q.x, q.y - 12, { rot:calm ? 0 : Math.sin(W.time*7)*.18 });
    else if (q.k === 'spire') { shadow(q.x, q.y + 12, 16); put('brolly', 52, q.x, q.y - 16, { rot: -Math.PI / 2, a: Math.min(1, q.t * 3) }); }
    else if (q.k === 'deck') {
      const o = turnOwner(q);
      for (let i = 0; i < q.n; i++) { const ang = q.a + u * TAU * 2.2 + i * TAU / q.n; put(SUITS[i % 4], 30, o.x + Math.cos(ang) * 92, o.y + Math.sin(ang) * 92, { rot: ang }); }
    } else if (q.k === 'magnet') {
      const r = 175 * area() * (1 - u * .65);
      cx.save(); cx.globalAlpha = .35 + u * .35; cx.strokeStyle = '#ffd23f'; cx.lineWidth = 3; cx.beginPath(); cx.arc(q.x, q.y, r, 0, TAU); cx.stroke(); cx.restore();
      put('anvil', 66, q.x, q.y - 18 - (1 - u) * (1 - u) * 320, { rot: (1 - u) * .4 });
    } else if (q.k === 'tackle') {
      const o = turnOwner(q);
      for (const b of [-.36, 0, .36]) line(o, { x: o.x + Math.cos(q.a + b) * q.dx, y: o.y + Math.sin(q.a + b) * q.dx }, '#9fd8ff', 2.5);
    } else if (q.k === 'lure') {
      const o = turnOwner(q), ang = q.a + u * TAU * 1.5, tip = { x: o.x + Math.cos(ang) * q.dx, y: o.y + Math.sin(ang) * q.dx };
      line(o, tip, '#f4dead', 3.5);
      put('reel', 44, tip.x, tip.y, { rot: ang });
    }
  }
}
