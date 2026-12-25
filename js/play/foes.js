// Quái thêm sau: Mochi (chết thì tách đôi), Magpie (cắp ngọc), Dokkaebi (ném chùy), và tinh anh Cerberus ba đầu.
Object.assign(FOES, {
  mochi: { name: 'Mochi', s: 'Splits in two when it falls', hp: 24, spd: 84, dmg: 6, r: 20, size: 60, cash: 1, split: 2, k: 1.1 },
  mochi0: { name: 'Mochi', hp: 9, spd: 122, dmg: 4, r: 14, size: 40, cash: 1, k: 1.1 },
  magpie: { name: 'Magpie', s: 'Steals gems, catch it to get more back', hp: 13, spd: 150, dmg: 3, r: 17, size: 54, cash: 2, steal: 1, k: 1.1 },
  dokk: { name: 'Dokkaebi', s: 'Throws its club at your feet', hp: 26, spd: 68, dmg: 6, r: 20, size: 64, cash: 3, lob: 3.8, max: 3, k: 1.1 },
  cerb: { name: 'Cerberus', s: 'Three heads, three waves of fire', hp: 215, spd: 78, dmg: 12, r: 41, size: 134, cash: 26, elite: 1, champ: 1, hound: 3.1, k: 1.1 },
});
/* ---------- lối đánh ---------- */
// trả về [hướng x, hướng y, hệ số tốc độ], hoặc không trả gì thì đi thẳng tới người chơi
const PACK = {
  lob(e, d, ux, uy) { // đứng cách xa, ngắm chỗ mình đang đi tới rồi ném
    const p = W.p; if (e.t <= 0 && d < 430) { e.t = e.f.lob; e.cast = .45; const o = { x: p.x + (p.vx || 0) * .5, y: p.y + (p.vy || 0) * .5 }; keep(o, 30); danger(o.x, o.y, 52, 1.15, e.dmg * 1.1, { c: '#7ab0ff', by: 'dokk', fly: 'chuy', fx: e.x, fy: e.y - 20 }); }
    if (e.cast > 0) return [0, 0, 0]; return d < 190 ? [-ux, -uy, .7] : d < 300 ? [0, 0, 0] : 0;
  },
  steal(e, d, ux, uy, dt) { // tìm viên ngọc gần nhất, đủ ba viên hoặc hết ngọc thì bay mất
    e.loot ||= 0; e.life = (e.life ?? 13) - dt; const out = e.loot >= 3 || e.life <= 0 || !W.drops.some(q => q.id === 'ngoc') && e.loot;
    if (out) { const l = hyp(e.x, e.y) || 1; e.bag = 1; if (l > R - e.r - 26) { e.dead = true; puff(e.x, e.y, '#2a3a5a', 8); if (e.loot) say(e.x, e.y - 24, 'Stolen!', '#ff9a8a', 1); } e.face = Math.sign(e.x) || 1; return [e.x / l, e.y / l, .95]; }
    let b = null, bd = 1e9; for (const q of W.drops) { if (q.id !== 'ngoc' || q.pull || q.t < .4) continue; const l = hyp(q.x - e.x, q.y - e.y); if (l < bd) { bd = l; b = q; } } if (!b) return d < 260 ? [-uy, ux, .7] : 0;
    if (bd < 22) { b.gone = 1; W.drops = W.drops.filter(q => !q.gone); e.loot++; e.sack = (e.sack || 0) + b.v; if (!quiet('peck', .1)) tone(1400, 900, .06, 'square', .02); } e.face = Math.sign(b.x - e.x) || 1; return [(b.x - e.x) / (bd || 1), (b.y - e.y) / (bd || 1), 1];
  },
  hound(e, d, ux, uy, dt) { // ba đầu phun ba đợt lửa, rồi đuổi theo
    if (e.vol > 0) { e.cast = .2; if ((e.volT -= dt) <= 0) { e.vol--; e.volT = .34; const a = Math.atan2(uy, ux), k = 2 - e.vol; for (const q of k === 1 ? [-.45, -.15, .15, .45] : [-.6, -.3, 0, .3, .6]) shoot(e, a + q, 205, 'hoama', e.dmg * .7); jolt(3); if (!quiet('growl', .1)) tone(150 - k * 20, 60, .2, 'sawtooth', .06); if (!e.vol) e.t = e.f.hound; } return [0, 0, 0]; }
    if (e.cast > 0) return [0, 0, 0]; if (e.t <= 0 && d < 440) { e.vol = 3; e.volT = .55; e.cast = .55; return [0, 0, 0]; } return [ux, uy, 1 + .7 * clamp(1 - e.t / e.f.hound, 0, 1)];
  },
};
const packKind = f => f.lob ? PACK.lob : f.steal ? PACK.steal : f.hound ? PACK.hound : f.sneak ? PACK.sneak : crewKind(f);
function packFall(e) { // lúc chết: bánh tách đôi, chim trả lại ngọc
  crewFall(e); wildFall(e); gangFall(e); finFall(e);
  if (!e.pal && e.f.split && !W.over) for (let i = 0; i < e.f.split; i++) { spawnFoe('mochi0', e.x + (i ? 18 : -18), e.y); const q = W.foes[W.foes.length - 1]; q.down = .22; q.kx = (i ? 1 : -1) * 260; q.ky = rnd(-90, 90); }
  if (e.sack) { for (let i = 0; i < e.loot + 1; i++) W.drops.push({ id: 'ngoc', x: e.x, y: e.y, v: i < e.loot ? e.sack / e.loot : 1 + G.run.wave * .1, vx: rnd(-150, 150), vy: rnd(-150, 150), t: 0 }); say(e.x, e.y - 26, 'Got it back!', '#ffe15a', 1); }
}
function drawFly(h, q) { const x = h.fx + (h.x - h.fx) * q, y = h.fy + (h.y - h.fy) * q - Math.sin(q * Math.PI) * 130; put(h.fly, 46, x, y, { rot: W.time * 13 }); }

/* ---------- hình vẽ ---------- */
BEAST.mochi = BEAST.mochi0 = { w: 60, h: 54, foot: 49, draw(p, o) { // bánh mochi có mặt, lá sồi trên đầu
  const u = UP[o.f], a = o.a ? 1 : 0, w = 2 - u; p.fill('#e08aa0', E(22 - SW[o.f] * 2, 48, 5, 2.4)); p.fill('#e08aa0', E(38 + SW[o.f] * 2, 48, 5, 2.4)); p.dy = -u; p.fill('#ffd0dc', C(8 - w, 34, 12 - w, 18, 24, 10 + w, 38, 10 + w, 50 + w, 19, 53 + w, 35, 46, 46 + u, 30, 48 + u, 14, 46 + u), { soft: 1 }); p.fill('#ffeef2', C(16, 20, 26, 14 + w, 34, 15 + w, 24, 22), { line: 0 });
  for (const [x, y] of [[13, 38], [17, 42], [44, 41], [47, 36], [12, 33]]) p.dot('#fff8fa', x, y); p.fill('#5fa84a', C(24, 11 + w, 34, 2 + w, 46, 5 + w, 40, 13 + w, 30, 14 + w)); for (let i = 0; i < 6; i++) p.dot('#2f6a30', 28 + i * 2, 11 + w - (i >> 1));
  for (const x of [25, 40]) p.map(x, 26, { k: '#3a1a2a', w: '#ffffff' }, a ? ['k..', '.kk', 'kkk', '...'] : ['kkk', 'kwk', 'kkk', '.k.']); p.fill('#ff8aa8', E(22, 34, 2.6, 1.6), { line: 0 }); p.fill('#ff8aa8', E(46, 34, 2.6, 1.6), { line: 0 }); if (a) p.fill('#8a2a40', E(34.5, 35, 3.6, 3), { line: 0 }); else p.dot('#8a2a40', 32, 33, 33, 34, 34, 34, 35, 34, 36, 33); p.dy = 0; } };
BEAST.magpie = { w: 64, h: 56, foot: 51, draw(p, o) { // chim ác là: thân đen trắng, cánh ánh xanh
  const f = o.f, w = [-1, 0, 1, 0][f], a = o.a ? 1 : 0, K = '#1f2338', B = '#2f6ab8', L = '#5fb8e0'; p.dy = w * 2; p.fill(K, C(20, 30, 4, 38, 0, 46, 8, 45, 24, 37)); p.fill('#2f8a7a', C(16, 34, 4, 42, 8, 43, 20, 37), { line: 0 }); p.fill(K, C(18, 32, 22, 20, 36, 16, 48, 22, 48, 34, 38, 42, 24, 41)); p.fill('#fff8f0', C(26, 34, 36, 31, 47, 32, 40, 41, 28, 41), { line: 0 });
  const y = w * 12; p.fill(B, C(24, 26, 16, 12 + y, 18, 2 + y, 28, 6 + y, 38, 20, 38, 28)); p.fill('#fff8f0', C(20, 10 + y, 19, 4 + y, 26, 8 + y, 28, 14 + y), { line: 0 }); p.fill(L, C(28, 22, 28, 14 + y / 2, 34, 20, 34, 25), { line: 0 }); p.fill(K, C(40, 22, 41, 11, 50, 8, 57, 13, 56, 23, 48, 27), { soft: 1 }); p.fill('#ffc33a', P(55, 14, 64, 18, 55, 21)); p.map(48, 13, { k: '#0a0a18', w: '#ffffff', y: '#ffe15a' }, ['kkkk', 'kywk', 'kyyk', 'kkkk']); p.dot(L, 44, 11, 45, 10, 46, 10);
  for (const x of [32, 39]) p.row('#c8842a', x, 42, 2, 5).row('#c8842a', x - 1, 46, 5, 2); if (a) { p.fill('#3ad08a', P(58, 22, 63, 26, 58, 32, 53, 26)); p.dot('#d8ffe8', 57, 25, 58, 24); } p.dy = 0; } };
BEAST.dokk = { w: 68, h: 74, foot: 69, draw(p, o) { // Dokkaebi: yêu tinh xanh một sừng, khố da hổ, chùy gai
  const s = SW[o.f] * 3, u = o.f % 2, a = o.a ? 1 : 0, K = '#5f8ae0', D = '#3f5fb0', L = '#9fc0ff'; for (const [x, k] of [[22, s], [36, -s]]) { p.fill(D, C(x, 54, x + 10, 54, x + 9 + k, 65, x + 12 + k, 69, x - 1 + k, 69)); } p.dy = u; p.fill(K, C(18, 40, 26, 34, 42, 34, 50, 40, 49, 54, 40, 58, 26, 58, 18, 53)); p.fill(L, E(34, 47, 8, 7), { line: 0 }); p.fill('#ffb03a', C(18, 50, 34, 53, 50, 50, 50, 60, 42, 57, 36, 62, 28, 57, 18, 60)); for (const [x, y] of [[22, 52], [28, 55], [35, 55], [42, 54], [47, 51]]) p.row('#3a2418', x, y, 2, 4);
  p.fill('#d84a2a', C(12, 28, 12, 14, 22, 6, 34, 4, 46, 6, 55, 15, 54, 29, 48, 22, 20, 22)); p.fill(K, C(16, 24, 21, 15, 34, 12, 47, 15, 52, 25, 47, 36, 34, 40, 21, 36), { soft: 1 }); p.fill('#d84a2a', C(20, 19, 24, 11, 34, 8, 45, 11, 49, 19, 40, 16, 34, 19, 28, 15)); p.fill('#fff0c8', C(31, 10, 34, -3, 38, 10)); p.dot('#c8a870', 33, 6, 34, 6, 35, 6, 33, 2, 34, 2);
  for (const x of [27, 40]) p.map(x, 21, { k: '#1a1430', y: '#ffe15a', w: '#ffffff' }, ['kkkk', 'kyyk', 'kwyk', '.kk.']); p.fill('#7a9af0', E(37, 28, 3, 2.2)); p.fill('#5a1a2a', C(26, 31, 36, 33, 46, 31, 43, 37, 30, 37)); p.fill('#ffffff', P(28, 32, 31, 32, 29.5, 27 + a)); p.fill('#ffffff', P(41, 32, 44, 32, 42.5, 27 + a));
  const y = a ? -20 : 0; if (!a) { p.fill('#8a5a34', C(54, 52, 58, 52, 64, 24, 60, 14, 52, 16, 50, 26)); for (const [q, z] of [[54, 20], [60, 22], [55, 28], [59, 32]]) p.fill('#e0d8c8', E(q, z, 1.8)); } p.fill(K, C(47, 40, 54, 42 + y, 60, 46 + y, 56, 52 + y, 48, 48)); p.fill(K, C(20, 40, 12, 44, 11, 52, 18, 54, 23, 47)); p.dy = 0; } };
BEAST.cerb = { w: 146, h: 118, foot: 111, draw(p, o) { // chó ba đầu: vòng cổ gai, đuôi lửa
  const s = SW[o.f] * 4, u = o.f % 2, a = o.a ? 1 : 0, K = '#4a3a5a', D = '#2f2440', L = '#7a6490', F = '#ff7a2e', Y = '#ffd23f'; for (let i = 0; i < 4; i++) p.fill([F, '#ff9a3a', Y, '#fff0b0'][i], C(26, 58 + i, 12 + i * 2, 50, 4 + i * 3, 30 + i * 6 - u * 2, 14 + i * 2, 38 + i * 2, 18 + i, 26 + i * 6 + u * 2, 30 - i, 48 + i), { line: i ? 0 : 1 });
  for (const [x, k] of [[34, s], [84, -s]]) p.fill(D, C(x, 74, x + 15, 74, x + 14 + k, 100, x + 19 + k, 110, x - 1 + k, 111, x + 1 + k, 98)); p.dy = u; p.fill(K, C(22, 62, 32, 48, 60, 44, 90, 44, 106, 56, 106, 78, 92, 88, 64, 84, 40, 88, 24, 80)); p.fill(L, C(38, 54, 60, 49, 80, 50, 60, 57), { line: 0 }); p.fill(D, C(44, 80, 64, 78, 88, 82, 80, 88, 54, 86), { line: 0 }); p.dy = 0;
  for (const [x, k] of [[46, -s], [96, s]]) { p.fill(K, C(x, 72, x + 17, 72, x + 15 + k, 98, x + 21 + k, 110, x - 1 + k, 111, x + 2 + k, 96)); for (const q of [5, 10, 15]) p.row('#fff0d8', x + q + k, 108, 2, 3); }
  const head = (x, y, z) => { const m = a ? 9 : 0; p.dy = u + (z ? 0 : -1); p.fill(K, C(x - 26, y + 34, x - 12, y + 8, x + 8, y + 12, x + 4, y + 36, x - 12, y + 46)); p.fill('#c8343a', C(x - 21, y + 25, x - 2, y + 28, x - 1, y + 36, x - 21, y + 33)); for (const q of [-17, -10, -3]) p.fill('#e8e0f0', P(x + q - 2, y + 30, x + q, y + 23, x + q + 2, y + 30));
    p.fill(D, C(x - 14, y + 4, x - 16, y - 14, x - 4, y - 2)); p.fill(D, C(x - 2, y, x + 2, y - 15, x + 9, y)); if (m) { p.fill('#7a1f2a', C(x + 6, y + 12, x + 30, y + 12, x + 26, y + 22, x + 8, y + 24)); p.fill(Y, E(x + 20, y + 17, 5, 3.4), { line: 0 }); } p.fill(K, C(x - 4, y + 16, x + 24, y + 14 + m, x + 29, y + 18 + m, x + 20, y + 24 + m, x - 2, y + 24)); p.fill(K, C(x - 15, y + 12, x - 12, y - 2, x + 2, y - 7, x + 13, y - 2, x + 32, y + 6, x + 34, y + 13, x + 16, y + 16, x - 4, y + 20), { soft: 1 }); p.fill(L, C(x - 6, y - 1, x + 5, y - 3, x + 12, y + 2, x, y + 3), { line: 0 });
    for (const q of [12, 19, 26]) p.fill('#ffffff', P(x + q - 2, y + 14, x + q + 2, y + 14, x + q, y + 19)); p.fill('#14101e', E(x + 32, y + 8, 2.6, 2), { line: 0 }); p.map(x + 4, y + 2, { k: '#14101e', r: '#ff4a3a', y: Y }, ['kkkk.', 'kryrk', '.kkk.']); };
  head(74, 22, 0); head(104, 30, 1); head(94, 52, 0); p.dy = 0; } };

// Quái thêm đợt sau: Wanyudo (bánh xe lửa lăn thẳng rồi dội mép sân), Banshee (đứng lại hét), tinh anh Rocking Moai (nhảy đè), và Sandman.
Object.assign(FOES, {
  wheel: { name: 'Wanyudo', s: 'Rolls in a straight line, bounces off the edge', hp: 25, spd: 58, dmg: 7, r: 20, size: 62, cash: 3, roll: 2.6, k: 1.1 },
  banshee: { name: 'Banshee', s: 'Stands still and screams. Step away', hp: 22, spd: 82, dmg: 6, r: 18, size: 66, cash: 3, wail: 3.4, k: 1.1 },
  moai: { name: 'Rocking Moai', s: 'Leaps up and lands on you', hp: 250, spd: 50, dmg: 13, r: 40, size: 128, cash: 26, elite: 1, champ: 1, leap: 3, k: 1.1 },
});
Object.assign(PACK, {
  roll(e, d, ux, uy, dt) { // đứng lấy đà, lăn thẳng, chạm mép thì dội lại, rồi nghỉ
    if (e.st === 2) { e.spin = (e.spin || 0) + dt * 14 * (e.vx < 0 ? -1 : 1); const l = hyp(e.x, e.y); if (l > R - e.r - 6 && e.x * e.vx + e.y * e.vy > 0) { const nx = e.x / l, ny = e.y / l, v = 2 * (e.vx * nx + e.vy * ny); e.vx -= v * nx; e.vy -= v * ny; puff(e.x, e.y, '#ffb03a', 5); } e.face = Math.sign(e.vx) || 1; if (e.t <= 0) { e.st = 0; e.t = e.f.roll; } return [e.vx, e.vy, 5.4]; }
    if (e.st === 1) { e.spin = (e.spin || 0) - dt * 9 * (ux < 0 ? -1 : 1); if (e.t <= 0) { e.st = 2; e.t = 2; e.vx = ux; e.vy = uy; if (!quiet('wheel', .15)) noise(400, 900, .35, .1, 1.5); } return [0, 0, 0]; }
    e.spin = (e.spin || 0) + dt * 2.4 * (ux < 0 ? -1 : 1); if (e.t <= 0 && d < 430) { e.st = 1; e.t = .65; }
  },
  wail(e, d, ux, uy) { // lại gần rồi hét quanh mình; hạ được cô trước thì tiếng hét tắt
    if (e.cast > 0) return [0, 0, 0]; if (e.t <= 0 && d < 165) { e.t = e.f.wail; e.cast = 1.05; danger(e.x, e.y, 138, 1.05, e.dmg * 1.3, { c: '#a8e8ff', by: 'banshee', src: e.wob }); if (!quiet('wail', .3)) { tone(520, 1180, 1, 'sine', .05); tone(540, 1230, 1, 'triangle', .025); } return [0, 0, 0]; }
    return d < 95 ? [-ux, -uy, .6] : 0;
  },
  leap(e, d, ux, uy, dt) { // ngắm chỗ mình sắp tới, nhảy lên rồi rơi xuống, đất nứt ra sáu phía
    const p = W.p; if (e.air > 0) { e.air = Math.max(0, e.air - dt); const q = 1 - e.air / .95; e.x = e.ax + (e.bx - e.ax) * q; e.y = e.ay + (e.by - e.ay) * q; if (!e.air) { e.t = e.f.leap; jolt(10); puff(e.x, e.y + 30, '#b8a890', 16); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + e.wob; danger(e.x + Math.cos(a) * 158, e.y + Math.sin(a) * 158, 46, .6, e.dmg * .7, { c: '#d8b880', by: 'moai' }); } } return [0, 0, 0]; }
    if (e.t <= 0 && d < 520) { const o = { x: p.x + (p.vx || 0) * .4, y: p.y + (p.vy || 0) * .4 }; keep(o, 50); e.air = .95; e.ax = e.x; e.ay = e.y; e.bx = o.x; e.by = o.y; danger(o.x, o.y, 92, .95, e.dmg * 1.4, { c: '#d8b880', by: 'moai' }); if (!quiet('leap', .2)) tone(90, 260, .3, 'triangle', .12); return [0, 0, 0]; }
  },
});
const crewKind = f => f.roll ? PACK.roll : f.wail ? PACK.wail : f.leap ? PACK.leap : f.egg ? PACK.egg : f.drag ? PACK.drag : PACK[f.mind] || null;
const crewFall = e => { castFall(e); woodsFall(e); courtFall(e); talesFall(e); if (e.f.wail) W.haz = W.haz.filter(h => h.src !== e.wob); };
const crewHop = e => e.gang ? gangHop(e) : e.id === 'knave' ? hopKnave(e) : e.air > 0 ? Math.sin(clamp(1 - e.air / (e.airT || .95), 0, 1) * Math.PI) * (e.airH || 170) : 0;

/* ---------- hình vẽ ---------- */
BEAST.wheel = { w: 66, h: 66, foot: 60, draw(p, o) { // bánh xe bò cháy, giữa có mặt ông già quạu
  const f = o.f, a = o.a ? 1 : 0, r = [0, 2, 1, 3][f]; for (const [c, k] of [['#e0401e', 31], ['#ff8a2a', 28], ['#ffd23f', 25.5]]) { const q = []; for (let i = 0; i < 28; i++) { const b = i / 28 * TAU + r * .1, l = k + (i % 2 ? -3 : (i * 7 + r) % 4); q.push(33 + Math.cos(b) * l, 33 + Math.sin(b) * l); } p.fill(c, C(...q), k === 31 ? {} : { line: 0 }); }
  p.fill('#6a4028', E(33, 33, 23.5, 23.5)); p.fill('#9a6440', E(33, 33, 20.5, 20.5), { line: 0 }); p.fill('#4a2a1c', E(33, 33, 16.5, 16.5), { line: 0 }); for (let i = 0; i < 8; i++) { const b = i / 8 * TAU; p.fill('#e8c060', E(33 + Math.cos(b) * 20, 33 + Math.sin(b) * 20, 1.8), { line: 0 }); }
  p.fill('#e87a5a', E(33, 33, 14.5, 14), { soft: 1 }); p.fill('#f0f0f0', C(20, 31, 17, 24, 22, 22, 25, 27)); p.fill('#f0f0f0', C(46, 31, 49, 24, 44, 22, 41, 27)); p.fill('#c8543a', C(24, 25, 32, 29, 32, 26, 25, 22), { line: 0 }); p.fill('#c8543a', C(42, 25, 34, 29, 34, 26, 41, 22), { line: 0 });
  for (const x of [25, 37]) p.map(x, 28, { k: '#1a1020', w: '#ffffff', y: '#ffe15a' }, ['kkkk', 'kywk', 'kyyk', '.kk.']); p.fill('#d8604a', E(33, 34, 3, 2.4)); if (a) { p.fill('#5a1420', E(33, 41, 7, 4)); p.row('#ffffff', 28, 38, 3, 2).row('#ffffff', 35, 38, 3, 2); } else { p.row('#5a1420', 27, 40, 12, 2); p.dot('#ffffff', 29, 40, 36, 40); } p.fill('#f0f0f0', C(28, 45, 33, 43, 38, 45, 33, 51)); } };
BEAST.banshee = { w: 64, h: 72, foot: 67, draw(p, o) { // Banshee: tóc xanh bay dài, váy rách, mắt khóc
  const f = o.f, a = o.a ? 1 : 0, w = SW[f] * 2, G = '#b8e8e0', D = '#5a9aa8', H = '#e8f4ff', H2 = '#a8c8e8'; p.fill(H2, C(20, 14, 10 - w, 22, 6 + w, 38, 2 - w, 54, 12, 48, 18, 60 + w, 24, 44, 24, 24)); p.fill(H2, C(42, 14, 53 + w, 22, 57 - w, 38, 62 + w, 54, 51, 48, 46, 60 - w, 40, 44, 40, 24));
  p.fill(D, C(22, 36, 32, 32, 42, 36, 46, 52, 50 + w, 64, 43, 60, 39 + w, 69, 33, 61, 27 + w, 69, 22, 60, 14 + w, 64, 18, 50)); p.fill(G, C(26, 37, 32, 35, 38, 37, 39, 52, 36 + w, 60, 32, 54, 28 + w, 60, 25, 52), { line: 0 }); if (a) { p.fill('#d8f0ec', C(23, 42, 14, 36, 8, 22, 13, 20, 19, 31, 25, 37)); p.fill('#d8f0ec', C(41, 42, 50, 36, 56, 22, 51, 20, 45, 31, 39, 37)); } else { p.fill('#d8f0ec', C(22, 38, 14, 44, 11, 52, 15, 53, 23, 45)); p.fill('#d8f0ec', C(42, 38, 50, 44, 53, 52, 49, 53, 41, 45)); }
  p.fill('#e0f4f0', E(32, 22, 12, 12.5), { soft: 1 }); p.fill(H, C(18, 26, 17, 12, 25, 5, 33, 4, 42, 6, 48, 14, 46, 27, 42, 16, 35, 12, 28, 14, 22, 18)); for (const x of [25, 36]) { p.fill('#24304a', E(x + 2, 23, 2.8, 3.4), { line: 0 }); p.dot('#8ff0ff', x + 2, 22, x + 2, 23); p.row('#6fc8f0', x + 1, 27, 1, 5).row('#6fc8f0', x + 3, 27, 1, 3); } if (a) { p.fill('#24304a', E(33, 32, 4, 5)); } else p.fill('#24304a', E(33, 31, 2, 1.6), { line: 0 }); } };
BEAST.moai = { w: 118, h: 132, foot: 124, draw(p, o) { // tượng Moai lắc lư, mũ đá đỏ, rêu và vòng hoa
  const u = o.f % 2, a = o.a ? 1 : 0, t = SW[o.f] * 2, K = '#8a8a92', D = '#5f606c', L = '#b4b4b8'; p.dy = -u; p.fill(D, C(24 - t, 124, 28, 98, 92, 98, 96 + t, 124, 60, 128)); p.fill(K, C(26, 96, 24, 44, 32, 26, 60, 20, 88, 26, 96, 44, 94, 96, 80, 114, 40, 114), { soft: 1 }); p.fill(L, C(32, 88, 30, 48, 38, 32, 46, 30, 38, 52, 39, 88), { line: 0 });
  p.fill(D, C(18, 50, 25, 46, 27, 84, 20, 88)); p.fill(D, C(102, 50, 95, 46, 93, 84, 100, 88)); p.fill('#b84a34', C(34, 26, 36, 6, 60, 1, 84, 6, 86, 26, 60, 32)); p.fill('#d86a4a', C(40, 20, 42, 9, 60, 5, 58, 12), { line: 0 });
  p.fill(D, C(30, 50, 44, 43, 60, 47, 76, 43, 90, 50, 86, 58, 66, 57, 60, 60, 54, 57, 34, 58)); for (const x of [38, 68]) { p.fill('#24202e', E(x + 7, 62, 9, 5.5), { line: 0 }); p.fill(a ? '#ff6a3a' : '#ffd86a', E(x + 7, 62, 4, 3.4), { line: 0 }); } p.fill(K, C(53, 54, 67, 54, 74, 84, 60, 89, 46, 84)); p.fill(L, C(55, 58, 60, 57, 58, 82, 51, 82), { line: 0 }); p.fill(D, E(53, 85, 2.6, 1.8), { line: 0 }); p.fill(D, E(67, 85, 2.6, 1.8), { line: 0 });
  if (a) p.fill('#24202e', C(42, 94, 60, 91, 78, 94, 74, 106, 46, 106)); else { p.fill(D, C(40, 95, 60, 92, 80, 95, 78, 101, 60, 98, 42, 101)); p.fill('#24202e', C(43, 97, 60, 95, 77, 97, 60, 98), { line: 0 }); } for (const [x, y, r] of [[30, 72, 4], [33, 78, 3], [88, 36, 4], [84, 32, 3], [90, 90, 4]]) p.fill('#6aa84a', E(x, y, r, r * .7), { line: 0 });
  const F = ['#ff6a8a', '#ffd23f', '#ffffff']; for (let i = 0; i < 9; i++) { const x = 28 + i * 8, y = 112 + Math.sin(i / 8 * Math.PI) * 7; p.fill('#4f9a4a', E(x, y + 2, 4.5, 3)); p.fill(F[i % 3], E(x, y, 3.6)); p.dot('#c8782a', x, y); } p.dy = 0; } };
HERO.m_sand = (p, o) => { // Sandman: mũ ngủ, áo choàng đêm, túi cát lấp lánh
  const K = '#f0c8a0', B = '#4a4a9a', D = '#34346e', Y = '#ffd86a'; p.fill('#2a2450', E(26, 60, 4, 2.2)); p.fill('#2a2450', E(39, 60, 4, 2.2)); p.dy = o.b; p.fill(B, C(21, 38, 32, 36, 44, 38, 51, 58, 13, 58)); p.fill(D, C(28, 42, 36, 42, 38, 58, 26, 58), { line: 0 }); for (const [x, y] of [[18, 50], [22, 55], [44, 47], [47, 54], [31, 52]]) p.dot(Y, x, y); p.fill('#f4f0ff', C(20, 37, 32, 41, 45, 37, 44, 43, 32, 46, 21, 43));
  p.fill(K, E(18, 29, 3, 3.6)); p.fill(K, E(46, 29, 3, 3.6)); p.fill(K, E(32, 27, 13.5, 12), { soft: 1 }); p.fill(B, C(17, 21, 20, 9, 32, 1, 46, 2, 56, 12, 59, 25, 54, 24, 50, 14, 48, 21, 32, 17)); p.fill('#f4f0ff', C(16, 18, 32, 13, 49, 18, 49, 23, 32, 19, 16, 23)); p.fill(Y, E(57, 27, 3.6)); p.dot(Y, 26, 9, 34, 6, 41, 9); for (const x of [29, 37]) { p.row('#3a2a4a', x - 1, 30, 5).row('#3a2a4a', x, 31, 3); } p.dot('#e88a7a', 27, 33, 28, 33, 40, 33, 41, 33);
  p.fill('#ffffff', C(23, 34, 33, 36, 43, 34, 44, 43, 38, 47, 33, 53, 28, 47, 22, 43)); p.fill('#c88a7a', E(33, 38, 2.2, 1.4), { line: 0 }); p.fill('#c89a5a', C(3, 50, 6, 40, 12, 38, 17, 41, 20, 50, 16, 58, 6, 58)); p.fill(Y, C(5, 41, 11, 34, 18, 41, 11, 43)); for (const [x, y] of [[9, 31], [14, 28], [6, 27], [12, 24]]) p.dot('#fff6c0', x, y); arm(p, 21, 44, B, K); };

// Biến dị: thỉnh thoảng một con quái thường ra sân với một tật lạ, khó hơn nhưng rớt nhiều ngọc. Danger và Endless thì gặp nhiều hơn.
const MUTS = {
  big: { name: 'Overgrown', s: 'Huge, slow and hits hard', ic: 'm_big', c: '#ff8a3a' },
  quick: { name: 'Overcaffeinated', s: 'Runs much faster', ic: 'cafe', c: '#ffe15a' },
  shell: { name: 'Bubble-Wrapped', s: 'The first 4 hits do nothing', ic: 'm_shell', c: '#8fdcff' },
  twin: { name: 'Copycat', s: 'Two small ones pop out', ic: 'm_twin', c: '#c79bff' },
  medic: { name: 'Team Medic', s: 'Heals monsters around it', ic: 'm_medic', c: '#7fe08a' },
  bomb: { name: 'Sore Loser', s: 'Blows up after falling', ic: 'm_bomb', c: '#ff5a5a' },
};
Object.assign(ART, {
  m_big: [['#ff8a3a', 'M0 -46L34 -10H14V46H-14V-10H-34Z', 7], ['#ffd0a0', 'M-4 -30L-18 -16H-6V34H-10', 0]],
  m_shell: [['#8fdcff', 'M0 -42A42 42 0 1 1 -1 -42Z', 7], ['#d8f4ff', 'M0 -30A30 30 0 1 1 -1 -30Z', 0], ['#ffffff', 'M-22 -14C-20 -24 -10 -28 -4 -26C-12 -20 -14 -16 -16 -8Z', 0]],
  m_twin: [['#a06be0', 'M-20 -26A18 18 0 1 1 -21 -26ZM-44 38C-44 14 4 14 4 38Z', 6], ['#d9b8ff', 'M22 -34A18 18 0 1 1 21 -34ZM-4 34C-4 8 46 8 46 34Z', 6]],
  m_medic: [['#4fbf6a', 'M-14 -42H14V-14H42V14H14V42H-14V14H-42V-14H-14Z', 7], ['#c4f0c8', 'M-6 -34H2V-6H-34V2H-36V-8H-8Z', 0]],
  m_bomb: [['#3a3040', 'M-6 -20A32 32 0 1 1 -7 -20Z', 7], ['#7a6a88', 'M-20 -4C-16 -12 -10 -12 -6 -10C-14 -6 -16 0 -18 6Z', 0], ['#c89a5a', 'M8 -24L20 -40L28 -34L16 -16Z', 5], ['#ffd23f', 'M26 -46L32 -38L42 -38L36 -30L38 -20L28 -26L20 -22L22 -32Z', 4]],
});
const mutF = e => { if (e.nem) return nemF(e); const f = foeKind(e.id), k = e.mut === 'big' ? 1.5 : e.mini ? .72 : 1; const z = e.sz || 1; return k === 1 && z === 1 ? f : { ...f, size: f.size * k * z, r: f.r * (k > 1 ? 1.4 : k < 1 ? .8 : 1) * z }; };
function mutChance(r) { const w = r.wave; return W.boss ? 0 : hasTwist('freaks') ? .8 : Math.min(.2, (w >= 3 ? .03 : 0) + (w >= 1 ? r.danger * .012 : 0) + (r.endless ? Math.max(0, w - LAST) * .02 : 0)); }
function mutate(e, id) {
  const f = e.f; if (!id && (e.mut || Math.random() >= mutChance(G.run) || W.foes.filter(q => q.mut).length > (hasTwist('freaks') ? 40 : 5))) return; if (f.boss || f.elite || f.champ || f.prize || f.steal || f.split || f.mind && !f.fit || f.guard || f.egg || e.id === 'mochi0') return;
  e.mut = id || pick(Object.keys(MUTS)); if (e.mut === 'big') { e.f = mutF(e); e.r = e.f.r; e.hp0 *= 2.6; e.sp *= .82; e.dmg *= 1.3; } if (e.mut === 'quick') { e.sp *= 1.5; e.hp0 *= .85; } if (e.mut === 'shell') e.bub = 4; if (e.mut === 'medic') { e.hp0 *= 1.5; e.mt = 1; } e.hp = e.hp0;
  ring(e.x, e.y, 60, MUTS[e.mut].c, .35); if (!META.st.mut?.[e.mut] || Math.random() < .3) say(e.x, e.y - e.f.size * .7, MUTS[e.mut].name + '!', MUTS[e.mut].c, 1);
}
function popBub(e) { e.bub--; e.flash = .06; ring(e.x, e.y, e.r * 1.6, '#c8f0ff', .2); if (!quiet('bub', .05)) tone(900 + e.bub * 160, 1500 + e.bub * 160, .06, 'sine', .05); if (!e.bub) { puff(e.x, e.y, '#c8f0ff', 9); say(e.x, e.y - e.f.size * .6, 'Pop!', '#c8f0ff', 1); } }
function stepMut(e, dt) { // y tá: cứ 1,4 giây chữa cho đám xung quanh
  if (e.mut !== 'medic' || e.ice > 0 || (e.mt -= dt) > 0) return; e.mt = 1.4; let n = 0; for (const q of W.foes) if (q !== e && !q.dead && !q.f.boss && q.hp < q.hp0 && hyp(q.x - e.x, q.y - e.y) < 150) { q.hp = Math.min(q.hp0, q.hp + q.hp0 * (q.f.champ ? .02 : .15)); n++; puff(q.x, q.y - q.r, '#7fe08a', 2); } if (n) ring(e.x, e.y, 150, '#7fe08a', .3);
}
function mutFall(e) {
  if (!e.mut || e.pal) return; tally('mutants'); flag('mut', e.mut); const n = 3, v = (3 + 1.1 * Math.min(12, G.run.wave)) / n; for (let i = 0; i < n; i++) W.drops.push({ id: 'ngoc', x: e.x, y: e.y, v, vx: Math.cos(i / n * TAU + e.wob) * 150, vy: Math.sin(i / n * TAU + e.wob) * 150, t: 0 });
  if (e.mut === 'bomb') danger(e.x, e.y, 84, .85, e.dmg * 1.4, { foe: 1, by: e.id });
  if (e.mut === 'twin' && !W.over) for (const s of [-1, 1]) { spawnFoe(e.id, e.x + s * 18, e.y); const q = W.foes[W.foes.length - 1]; q.mini = 1; q.f = mutF(q); q.r = q.f.r; q.hp = q.hp0 = e.hp0 * .4; q.down = .24; q.kx = s * 280; q.ky = rnd(-90, 90); }
}
function drawMutUnder(e) { const m = MUTS[e.mut], y = e.y + e.f.size * .44; cx.globalAlpha = .3; cx.fillStyle = m.c; cx.beginPath(); cx.ellipse(e.x, y, e.r + 11, (e.r + 11) * .42, 0, 0, TAU); cx.fill(); cx.globalAlpha = .9; cx.strokeStyle = m.c; cx.lineWidth = 3; cx.stroke(); cx.globalAlpha = 1; }
function drawMutOver(e) {
  if (e.bub > 0) { const r = e.f.size * .56 + (calm ? 0 : Math.sin(W.time * 5 + e.wob) * 2); cx.globalAlpha = .28; cx.fillStyle = '#bfeaff'; cx.beginPath(); cx.arc(e.x, e.y, r, 0, TAU); cx.fill(); cx.globalAlpha = .95; cx.strokeStyle = '#e8f8ff'; cx.lineWidth = 1.5 + e.bub; cx.stroke(); cx.globalAlpha = 1; }
  put(MUTS[e.mut].ic, 24, e.x, e.y - e.f.size * .62 - 8 + (calm ? 0 : Math.sin(W.time * 4 + e.wob) * 3));
}
const mutHTML = () => { const got = META.st.mut || {}; return `<h2>Mutants</h2>${Object.entries(MUTS).map(([k, q]) => `<article class="ach foe ${got[k] ? '' : 'dark'}">${img(q.ic, 100)}<div><b>${got[k] ? q.name : '???'}</b><p>${got[k] ? q.s : 'Shows up in later waves'}</p></div></article>`).join('')}`; };
