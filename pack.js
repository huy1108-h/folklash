// Quái thêm sau: Mochi (chết thì tách đôi), Magpie (cắp ngọc), Dokkaebi (ném chùy), và tinh anh Cerberus ba đầu.
Object.assign(FOES, {
  mochi: { name: 'Mochi', s: 'Splits in two when it falls', hp: 24, spd: 84, dmg: 6, r: 20, size: 60, cash: 1, split: 2, k: 1.1 },
  mochi0: { name: 'Mochi', hp: 9, spd: 122, dmg: 4, r: 14, size: 40, cash: 1, k: 1.1 },
  magpie: { name: 'Magpie', s: 'Steals gems, catch it to get more back', hp: 13, spd: 150, dmg: 3, r: 17, size: 54, cash: 2, steal: 1, k: 1.1 },
  dokk: { name: 'Dokkaebi', s: 'Throws its club at your feet', hp: 26, spd: 68, dmg: 7, r: 20, size: 64, cash: 3, lob: 3.3, k: 1.1 },
  cerb: { name: 'Cerberus', s: 'Three heads, three waves of fire', hp: 215, spd: 78, dmg: 12, r: 41, size: 134, cash: 26, elite: 1, champ: 1, hound: 3.1, k: 1.1 },
});
/* ---------- lối đánh ---------- */
// trả về [hướng x, hướng y, hệ số tốc độ], hoặc không trả gì thì đi thẳng tới người chơi
const PACK = {
  lob(e, d, ux, uy) { // đứng cách xa, ngắm chỗ mình đang đi tới rồi ném
    const p = W.p; if (e.t <= 0 && d < 430) { e.t = e.f.lob; e.cast = .45; const o = { x: p.x + (p.vx || 0) * .55, y: p.y + (p.vy || 0) * .55 }; keep(o, 30); danger(o.x, o.y, 58, 1.1, e.dmg * 1.25, { c: '#7ab0ff', by: 'dokk', fly: 'chuy', fx: e.x, fy: e.y - 20 }); }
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
  crewFall(e); wildFall(e);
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
