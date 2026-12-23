// Quái địa phương thứ hai của ba map đầu: lân múa làm thêm (Việt Nam), người tuyết vo tròn (Bắc Âu), mèo Ai Cập lúc có lúc không.
Object.assign(FOES, {
  lion: { name: 'Part-Time Lion', s: 'Dances around you and tosses firecrackers', hp: 26, spd: 104, dmg: 6, r: 21, size: 66, cash: 3, mind: 'party', k: 1.1 },
  snow: { name: 'Snow Problem', s: 'Rolls up and grows as it goes. Hates walls', hp: 27, spd: 62, dmg: 6, r: 19, size: 60, cash: 3, mind: 'ball', k: 1.1 },
  scat: { name: 'Schrodinger’s Cat', s: 'Hit it and it might be behind you', hp: 21, spd: 100, dmg: 6, r: 18, size: 58, cash: 3, mind: 'maybe', k: 1.1 },
});
MAPS.drum.foe2 = 'lion'; MAPS.fjord.foe2 = 'snow'; MAPS.sands.foe2 = 'scat'; Object.assign(FOECOL, { lion: '#ff5a3a', snow: '#e8f6ff', scat: '#d8b48a' });
Object.assign(PACK, {
  party(e, d, ux, uy) { // chạy vòng quanh theo nhịp trống, lâu lâu quăng một bánh pháo
    if (e.t <= 0 && d < 360) { e.t = 2.6; e.cast = .3; const o = { x: e.x + ux * Math.min(d, 150), y: e.y + uy * Math.min(d, 150) }; keep(o, 30); danger(o.x, o.y, 56, 1.15, e.dmg * 1.15, { c: '#ff6a3a', by: 'lion', foe: 1, fly: 'phao', fx: e.x, fy: e.y - 24 }); }
    const s = e.wob > 3 ? 1 : -1, k = clamp((d - 200) / 70, -1, 1), b = .75 + .5 * Math.max(0, Math.sin(W.time * 7 + e.wob)), x = ux * k - uy * s, y = uy * k + ux * s, l = hyp(x, y) || 1; return [x / l, y / l, b];
  },
  ball(e, d, ux, uy, dt) { // vo tròn, càng lăn càng to; đụng mép sân thì vỡ, đứng ngơ một lúc
    const base = FOES.snow, back = () => { e.f = base; e.r = base.r; e.spin = 0; e.st = 0; e.t = 2.2; };
    if (e.st === 2) {
      e.grow = Math.min(2, (e.grow || 1) + dt * .5); e.f = { ...base, size: base.size * e.grow }; e.r = base.r * e.grow; e.spin = (e.spin || 0) + dt * (13 - e.grow * 3) * (e.vx < 0 ? -1 : 1); e.face = Math.sign(e.vx) || 1;
      if (hyp(e.x, e.y) > R - e.r - 8 && e.x * e.vx + e.y * e.vy > 0) { puff(e.x, e.y, '#ffffff', 16); ring(e.x, e.y, e.r * 2, '#c8f0ff', .3); jolt(3); if (!quiet('splat', .15)) noise(900, 200, .25, .14, .8); back(); e.ice = 1.4; e.star = 1; return [0, 0, 0]; }
      if (e.t <= 0) { puff(e.x, e.y, '#ffffff', 10); back(); return [0, 0, 0]; } return [e.vx, e.vy, 3.1 + e.grow * 1.1];
    }
    if (e.st === 1) { if (e.t <= 0) { e.st = 2; e.t = 2.1; e.grow = 1; e.vx = ux; e.vy = uy; if (!quiet('roll', .15)) noise(300, 700, .4, .09, 1.2); } return [0, 0, 0]; }
    if (e.t <= 0 && d < 440) { e.st = 1; e.t = .7; }
  },
  maybe(e, d, ux, uy) { // trúng đòn thì biến mất rồi hiện ra phía bên kia người chơi, tối đa hai lần
    const p = W.p; e.was ??= e.hp; const hurt = e.hp < e.was - .5; e.was = e.hp; e.n0 ??= 2;
    if (hurt && e.n0 > 0) { e.n0--; puff(e.x, e.y, '#c8a0ff', 8); const l = clamp(d, 110, 190); e.x = p.x + ux * l; e.y = p.y + uy * l; keep(e, e.r); puff(e.x, e.y, '#c8a0ff', 8); e.cast = .4; say(e.x, e.y - 34, '?', '#c8a0ff', 1); if (!quiet('meow', .12)) tone(680, 940, .14, 'triangle', .05); }
    if (e.cast > 0) return [0, 0, 0]; return [ux, uy, 1];
  },
});

/* ---------- hình vẽ ---------- */
BEAST.lion = { w: 74, h: 76, foot: 71, draw(p, o) { // đầu lân đỏ vàng, dưới bụng lòi ra bốn cái chân mang giày
  const u = UP[o.f], s = SW[o.f] * 2, a = o.a ? 1 : 0, R0 = '#e23a2e', Y = '#ffc93a', W0 = '#fff6e8'; p.dy = 6; for (const [x, k] of [[12, s], [24, -s], [42, s], [54, -s]]) { p.fill('#2f3a6a', P(x + k, 50, x + 6 + k, 50, x + 6 + k, 62, x + k, 62)); p.fill('#ffffff', C(x - 1 + k, 60, x + 7 + k, 60, x + 10 + k, 65, x - 1 + k, 65)); }
  p.dy = 6 - u; p.fill('#ffffff', C(8, 32, 0, 24 + s, 1, 14 + s, 7, 20, 13, 30)); p.fill(R0, C(6, 30, 16, 24, 34, 24, 44, 34, 44, 52, 32, 55, 14, 54, 4, 50)); for (let i = 0; i < 5; i++) { p.fill(i % 2 ? Y : W0, C(5 + i * 8, 48, 13 + i * 8, 48, 12 + i * 8, 56 + (i + o.f) % 2 * 2, 6 + i * 8, 56 + (i + o.f) % 2 * 2)); } for (const [x, y] of [[12, 34], [22, 30], [20, 41], [31, 38]]) p.fill(Y, E(x, y, 3.4, 2.8), { line: 0 });
  const h = a ? -4 : 0; p.dy = 6 - u + h; p.fill(W0, C(28, 22, 34, 8, 52, 4, 68, 12, 72, 28, 68, 46, 50, 52, 32, 44)); p.fill(R0, C(33, 22, 38, 10, 52, 7, 64, 13, 67, 26, 62, 36, 50, 38, 37, 34), { soft: 1 }); p.fill(Y, C(46, 8, 48, 0, 53, -4 + 6, 57, 1, 57, 9)); p.fill('#3fb86a', E(52, 11, 3)); p.fill(R0, C(34, 14, 27, 5, 33, 3, 41, 9)); p.fill(R0, C(62, 10, 68, 2, 72, 6, 68, 14));
  for (const x of [43, 58]) { p.fill('#ffffff', E(x, 21, 5.4, 5.8)); p.fill('#1a1020', E(x + 1, 22, 2.6, 3), { line: 0 }); p.dot('#ffffff', x + 1, 21); p.row('#3fb86a', x - 5, 14, 11, 2); } p.fill(Y, C(46, 27, 52, 24, 57, 27, 56, 32, 47, 32)); if (a) { p.fill('#5a1420', C(37, 34, 51, 32, 66, 34, 63, 46, 40, 46)); p.fill('#ff8ab0', C(45, 41, 58, 41, 56, 46, 47, 46), { line: 0 }); for (const x of [41, 47, 53, 59]) p.row('#ffffff', x, 34, 3, 3); } else { p.fill(W0, C(36, 34, 51, 36, 66, 34, 63, 41, 51, 43, 39, 41)); p.row('#5a1420', 40, 37, 23, 1); } p.dy = 0; } };
BEAST.snow = { w: 64, h: 66, foot: 61, draw(p, o) { // người tuyết quạu; vo tròn thì chỉ còn cục tuyết có mặt
  const u = o.f % 2, W0 = '#f4faff', B = '#b8d4ec', K = '#2a2438'; if (o.a) { p.fill(W0, E(32, 34, 26, 26), { soft: 1 }); p.fill(B, C(10, 40, 20, 54, 36, 59, 50, 52, 40, 54, 24, 50), { line: 0 }); p.fill('#8a5a34', P(48, 14, 60, 6, 61, 9, 51, 18)); p.fill('#8a5a34', P(12, 48, 2, 54, 3, 57, 14, 52)); p.fill('#e0402e', C(12, 20, 20, 15, 30, 30, 26, 36)); p.fill(K, E(26, 28, 3.2, 3.8), { line: 0 }); p.fill(K, E(40, 28, 3.2, 3.8), { line: 0 }); p.dot('#ffffff', 26, 27, 40, 27); p.fill('#ff8a2e', P(31, 32, 46, 37, 31, 38)); p.fill(K, E(33, 45, 6, 4), { line: 0 }); return; }
  p.fill(W0, E(32, 47, 19, 15), { soft: 1 }); p.fill(B, C(16, 52, 26, 60, 42, 60, 50, 50, 40, 55, 26, 56), { line: 0 }); p.dy = -u; const s = SW[o.f]; p.fill('#8a5a34', P(48, 38, 60, 26 + s * 2, 62, 28 + s * 2, 50, 43)); p.fill('#8a5a34', P(16, 38, 4, 28 - s * 2, 2, 30 - s * 2, 14, 43)); p.fill('#8a5a34', P(58, 28 + s * 2, 62, 21 + s * 2, 63, 23 + s * 2, 60, 30 + s * 2)); p.fill(W0, E(32, 27, 14.5, 13), { soft: 1 });
  p.fill('#e0402e', C(18, 34, 32, 39, 46, 34, 47, 39, 32, 44, 18, 40)); p.fill('#e0402e', C(38, 40, 45, 39, 48, 52, 41, 53)); p.fill('#8a93a8', C(17, 18, 20, 7, 32, 3, 44, 7, 47, 18, 32, 14)); p.row('#c8a040', 18, 16, 29, 3); p.fill('#fff0d0', C(18, 16, 9, 12, 9, 1, 15, 8, 21, 11)); p.fill('#fff0d0', C(46, 16, 55, 12, 55, 1, 49, 8, 43, 11)); p.fill(K, E(27, 25, 2.4, 3), { line: 0 }); p.fill(K, E(39, 25, 2.4, 3), { line: 0 }); p.dot('#ffffff', 27, 24, 39, 24); p.dot(K, 23, 20, 24, 21, 25, 21, 26, 22, 42, 20, 41, 21, 40, 21, 39, 22); p.fill('#ff8a2e', P(32, 27, 46, 30, 32, 33)); p.dot(K, 26, 34, 28, 35, 30, 36, 33, 36, 36, 35); p.fill(K, E(32, 49, 2), { line: 0 }); p.fill(K, E(32, 56, 2), { line: 0 }); p.dy = 0; } };
BEAST.scat = { w: 66, h: 70, foot: 65, draw(p, o) { // mèo sphynx không lông, vòng cổ vàng, nửa thân mờ như chưa chắc có thật
  const u = o.f % 2, s = SW[o.f] * 2, a = o.a ? 1 : 0, K = '#e0bc98', D = '#b88a68', G = '#ffc93a', V = '#8a5ad0'; p.dy = 4; p.fill(D, C(12, 40, 2, 34, 4, 18 + s, 10, 12 + s, 13, 16 + s, 9, 22 + s, 9, 32, 18, 36)); for (const [x, k] of [[16, s], [40, -s]]) p.fill(D, C(x + k, 44, x + 7 + k, 44, x + 6 + k, 61, x - 1 + k, 61)); p.dy = 4 - u; p.fill(K, C(10, 40, 18, 32, 40, 32, 50, 38, 48, 52, 34, 54, 14, 54), { soft: 1 }); for (const [x, k] of [[23, -s], [45, s]]) p.fill(K, C(x - 2 + k, 46, x + 6 + k, 46, x + 5 + k, 61 + u, x - 3 + k, 61 + u)); p.dot(D, 20, 38, 22, 40, 24, 38, 28, 37, 30, 39);
  p.dy = 4 - u - a * 2; p.fill(K, P(33, 18, 29, 0, 44, 10)); p.fill(K, P(50, 10, 64, 0, 61, 19)); p.fill('#f08a8a', P(35, 14, 32, 5, 41, 11)); p.fill('#f08a8a', P(53, 11, 61, 5, 59, 15)); p.fill(K, C(31, 20, 36, 11, 47, 9, 58, 11, 63, 20, 59, 31, 47, 36, 35, 31), { soft: 1 }); p.fill(G, C(33, 32, 47, 37, 60, 31, 60, 37, 47, 42, 33, 38)); p.dot('#2f9ab0', 38, 37, 42, 38, 47, 39, 52, 38, 56, 36); p.fill('#2f9ab0', E(47, 43, 3)); for (const x of [40, 54]) { p.fill('#1a1428', E(x, 20, 4.4, 4.6), { line: 0 }); p.fill(a ? '#ff6ad8' : '#8ff06a', E(x, 20, 3.3, 3.6), { line: 0 }); p.row('#1a1428', x, 18, 1, 5); p.dot('#1a1428', x + (x > 47 ? 5 : -5), 19, x + (x > 47 ? 6 : -6), 18); }
  p.dot('#d8606a', 46, 26, 47, 26, 48, 26, 47, 27); p.dot('#6a4030', 44, 29, 45, 30, 46, 29, 47, 28, 48, 29, 49, 30, 50, 29); if (a) p.row('#ffffff', 44, 30, 1, 2).row('#ffffff', 50, 30, 1, 2); p.dot(D, 45, 12, 47, 11, 49, 12, 46, 14, 48, 14); p.dy = 4 - u; for (const [x, y] of [[6, 48], [10, 56], [3, 42], [56, 50], [60, 44], [14, 28]]) p.dot(V, x, y, x + 1, y, x, y + 1).dot('#d8b0ff', x + 1, y + 1); p.dy = 0; } };
