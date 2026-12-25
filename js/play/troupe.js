// Đợt 90: ba bảo vật (Icarus Wings, Trojan Horse, Midnight Slipper), thú cưng Drama Llama, ba người lạ (Hare, Pandora, Cthulhu)
/* ---------- bảo vật ---------- */
Object.assign(RELICS, {
  r_icar: { name: 'Icarus Wings', s: 'Keep running to hit up to 45% harder. Stop and it melts' },
  r_troy: { name: 'Trojan Horse', s: 'Drop below half HP and a wooden horse tramples the field. Once per wave' },
  r_slip: { name: 'Midnight Slipper', s: 'Attack twice as fast in the last 12 seconds, or once a boss is nearly beaten' },
});
Object.assign(ART, {
  r_icar: [['#fff4dc', 'M-4 30Q-10 -6 -46 -34Q-48 -10 -36 6Q-40 8 -34 18Q-28 34 -4 30Z', 7], ['#fff4dc', 'M4 30Q10 -6 46 -34Q48 -10 36 6Q40 8 34 18Q28 34 4 30Z', 7], [N, 'M-40 -18Q-26 -8 -18 6M-34 4Q-24 8 -16 18M40 -18Q26 -8 18 6M34 4Q24 8 16 18', 5, '#e0b878'], ['#ffc94d', el(0, -26, 13), 6], ['#ffa02e', 'M-8 26H8V36Q4 48 0 40Q-4 50 -8 38Z', 5]],
  r_troy: [['#b87840', 'M-34 -10L-14 -14L-6 -42L8 -46L28 -30L22 -20L10 -22L14 10L10 26H-30Z', 7], ['#e0a868', 'M-28 -4L-10 -8L-2 -36L6 -38L4 -20L8 8L-26 10Z', 0], [N, 'M-28 0H10M-28 12H12M-6 -14V22', 4, '#7a4a24'], [INK, el(8, -32, 4), 0], ['#5a3a24', el(-22, 34, 12), 6], ['#5a3a24', el(6, 34, 12), 6], ['#ffd23f', el(-22, 34, 4), 0], ['#ffd23f', el(6, 34, 4), 0]],
  r_slip: [['#bff0ff', 'M-44 -18Q-36 -30 -22 -20Q-6 -2 16 6Q42 10 46 24Q44 30 30 30Q0 30 -18 10L-30 0L-32 32H-40Z', 7], ['#ffffff', 'M-34 -16Q-28 -20 -22 -12Q-6 4 14 12Q0 14 -14 4Z', 0], ['#ff8ac0', 'M20 6L12 -6Q22 -12 24 -2Q28 -12 38 -4L28 8Z', 4], ['#ffe15a', 'M-6 -46L-1 -34L11 -30L-1 -26L-6 -14L-11 -26L-23 -30L-11 -34Z', 4]],
});
const icarMul = () => W.wax ? 1 + .45 * W.wax : 1;
const midnight = () => hasRelic('r_slip') && !W.over && (W.boss ? W.foes.some(e => e.f.boss && !e.dead && e.hp < e.hp0 * .3) : W.t <= 12 && !W.gym) ? 1 : 0;
function stepTroupe(dt) {
  const p = W.p;
  if (hasRelic('r_icar')) { const was = W.wax || 0; W.wax = clamp(was + (p.moving ? dt / 3.5 : -dt * 2.5), 0, 1); if (W.wax >= 1 && was < 1) ring(p.x, p.y, 60, '#ffc94d', .35); if (W.wax > .6 && !calm && Math.random() < dt * 14) puff(p.x + rnd(-16, 16), p.y + rnd(-10, 14), Math.random() < .5 ? '#fff4dc' : '#ffc94d', 1); }
  const late = midnight(); if (late && !W.late) { say(p.x, p.y - 62, 'Midnight!', '#bff0ff', 1); ring(p.x, p.y, 120, '#bff0ff', .5); if (!G.manual) for (const i of [0, 1, 2]) tone(660, 655, .3, 'triangle', .08, i * .22); } W.late = late;
  if (hasRelic('r_troy') && !W.troyed && p.hp < W.s.hp / 2) { W.troyed = 1; const a = p.face > 0 ? 0 : Math.PI; W.troy = { x: p.x - Math.cos(a) * 60, y: p.y, a, t: 7, v: 0, turn: 0 }; toast('Trojan Horse!'); jolt(8); puff(p.x, p.y, '#e0c090', 16); if (!G.manual) { tone(300, 520, .2, 'sawtooth', .05); tone(520, 260, .35, 'sawtooth', .05, .2); } }
  const q = W.troy; if (!q) return; q.t -= dt; q.v = Math.min(430, q.v + dt * 900); q.w = (q.w || 0) + dt * q.v / 40;
  if ((q.turn -= dt) <= 0) { q.turn = .25; let b = null, n = 0; for (const e of foesIn(620, q.x, q.y)) { if (e.hsT > W.time) continue; const k = foesIn(100, e.x, e.y).length + (e.f.boss ? 5 : 0) + rnd(.5); if (k > n) { n = k; b = e; } } if (b) q.goal = Math.atan2(b.y - q.y, b.x - q.x); }
  const d = Math.atan2(Math.sin((q.goal ?? q.a) - q.a), Math.cos((q.goal ?? q.a) - q.a)); q.a += clamp(d, -3.4 * dt, 3.4 * dt); q.x += Math.cos(q.a) * q.v * dt; q.y += Math.sin(q.a) * q.v * dt; if (hyp(q.x, q.y) > R - 50) { q.goal = Math.atan2(-q.y, -q.x); q.turn = .5; } keep(q, 44); if (!calm && Math.random() < dt * 20) puff(q.x, q.y + 34, '#e0c8a0', 1);
  for (const e of W.foes) { if (e.dead || e.down > 0 || e.hsT > W.time || hyp(e.x - q.x, e.y - q.y) > 52 + e.r) continue; e.hsT = W.time + .7; const l = hyp(e.x - q.x, e.y - q.y) || 1; hurtFoe(e, 46 * ultD(), (e.x - q.x) / l * 460, (e.y - q.y) / l * 460, { big: 1, c: '#ffe0b0' }); jolt(3); if (!quiet('hoof', .08)) { tone(130, 60, .12, 'sine', .16); noise(600, 240, .08, .14, 1); } }
  if (q.t <= 0) { W.troy = null; puff(q.x, q.y, '#b87840', 18); }
}
function drawWings() { // cánh sáp sau lưng
  const p = W.p; if (W.wax > .05 && !W.over) for (const s of [-1, 1]) { cx.save(); cx.translate(p.x + s * 12, p.y - 6); cx.scale(s, 1); cx.rotate(calm ? 0 : Math.sin(W.time * 12) * .16); cx.globalAlpha = .35 + .65 * W.wax; put('icwing', 20 + 26 * W.wax, 11 + 9 * W.wax, -6, {}); cx.restore(); }
}
function drawTroy() {
  const q = W.troy; if (q) { shadow(q.x, q.y + 46, 46); put(`troyh@${Math.floor(q.w || 0) % 4}`, 42, q.x, q.y + 27 - (calm ? 0 : Math.abs(Math.sin((q.w || 0) * 1.6)) * 7), { flip: Math.cos(q.a) >= 0 ? 1 : -1 }); }
}
ART.icwing = [['#fff4dc', 'M-40 24Q-30 -14 40 -40Q44 -16 30 0Q34 4 22 14Q18 26 -40 24Z', 6], [N, 'M30 -26Q6 -14 -10 2M24 -2Q8 2 -6 12', 5, '#e0b878']];

/* ---------- thú cưng: Drama Llama ---------- */
PETS.llama = { name: 'Drama Llama', s: 'Throws a fit, and monsters chase it instead of you', from: 'Peru', price: 500 }; PETSIZE.llama = 52;
// Quái thường đang bị con llama chọc tức thì đuổi nó thay vì đuổi mình
const prey = e => e.gull > W.time && W.pet && !e.f.elite && !e.f.boss && !e.f.prize ? W.pet : fooled(e) || cheesed(e) || baited(e) || tailed(e) || coated(e) || strawed(e) || dollBait(e) || hatted(e) || cryLured(e) || W.p;
PETDO.llama = (q, p) => {
  if (q.fit > W.time) { q.act = .1; const a = q.turnA + (W.time - q.fit0) * 1.5; return { x: p.x + Math.cos(a) * 190, y: p.y + Math.sin(a) * 190, v: 250 }; }
  if (q.cd > 0 || W.over) return null; const L = foesIn(330, p.x, p.y).filter(e => !e.f.elite && !e.f.boss && !e.f.prize); if (L.length < 3) { q.cd = .4; return null; }
  q.cd = 11; q.fit = W.time + 3.6; q.fit0 = W.time; q.turnA = Math.atan2(q.y - p.y, q.x - p.x); say(q.x, q.y - 44, pick(['I can’t even!', 'So rude!', 'Unbelievable!', 'Not my hair!', 'I am leaving!']), '#ffb0d0', 1); ring(q.x, q.y, 200, '#ff8ac0', .5); if (!G.manual) { tone(480, 760, .18, 'sawtooth', .04); tone(760, 380, .4, 'sawtooth', .04, .18); } for (const e of L) { e.gull = q.fit; if (e.st === 1) e.st = 0; } return null;
};
Object.assign(BEAST, {
  pet_llama: { w: 50, h: 62, foot: 57, draw(p, o) { // lạc đà không bướu, tóc mái bồng, khăn dệt Andes
    p.dx = 3; p.dy = 5; const s = SW[o.f] * 2, W1 = '#fff4e4', S = '#e4cdb4', a = o.a ? 1 : 0; for (const x of [9 + s, 15 - s, 24 + s, 29 - s]) p.fill(S, C(x, 38, x + 5, 38, x + 5, 52, x, 52)); p.dy = 5 - o.f % 2; p.fill(W1, C(3, 30, 8, 25, 20, 25, 32, 26, 35, 34, 32, 43, 8, 43, 3, 38), { soft: 1 }); p.fill(W1, E(3, 29, 4, 4)); p.fill('#e0352e', P(12, 25, 25, 25, 27, 38, 10, 38)); p.row('#ffd23f', 11, 29, 15).row('#3a9ac8', 11, 32, 15).row('#ffd23f', 11, 35, 15);
    const h = a ? -2 : 0; p.fill(W1, C(24, 32, 25, 14 + h, 33, 12 + h, 36, 32), { soft: 1 }); p.fill(S, P(25, 7 + h, 26, -3 + h, 30, 5 + h)); p.fill(S, P(32, 6 + h, 35, -3 + h, 37, 6 + h)); p.fill(W1, C(23, 14 + h, 26, 5 + h, 36, 5 + h, 40, 11 + h, 46, 14 + h, 45, 20 + h, 36, 21 + h, 25, 20 + h), { soft: 1 }); p.fill('#c88a5a', C(23, 9 + h, 26, 1 + h, 34, 0 + h, 38, 6 + h, 33, 10 + h, 29, 8 + h));
    if (a) { p.dot('#241222', 33, 11 + h, 34, 12 + h, 35, 13 + h, 36, 12 + h, 37, 11 + h); p.fill('#8a2a3a', C(39, 16 + h, 46, 15 + h, 45, 23 + h, 40, 23 + h)); p.dot('#6ad0ff', 34, 15 + h, 34, 16 + h, 33, 18 + h); } else { p.map(33, 10 + h, { k: '#241222', w: '#ffffff' }, ['kkk', '.kk', '.kw']); p.row('#a86a5a', 41, 18 + h, 4); } p.dot('#ff9ab0', 32, 16 + h, 33, 17 + h); p.dy = 5; } },
  troyh: { w: 118, h: 112, foot: 106, draw(p, o) { // ngựa gỗ thành Troy, ván ghép, bánh xe, lính ló đầu
    const K = '#b87840', L = '#dca468', D = '#7a4a24', M = '#c83a3a'; p.fill(D, P(14, 88, 100, 88, 100, 94, 14, 94)); for (const x of [30, 82]) p.fill(K, P(x - 7, 62, x + 7, 62, x + 5, 90, x - 5, 90)); p.fill(M, C(16, 44, 4, 52, 2, 74, 10, 78, 14, 62, 22, 54)); p.fill(K, C(16, 46, 26, 38, 74, 38, 92, 44, 94, 62, 84, 72, 28, 72, 16, 62), { soft: 1 }); p.fill(K, P(70, 46, 76, 14, 92, 10, 112, 26, 108, 36, 94, 34, 94, 58)); p.fill(L, P(76, 40, 81, 18, 90, 14, 92, 24, 90, 40), { line: 0 }); p.fill(M, P(68, 44, 71, 10, 80, 6, 78, 26, 75, 46)); p.fill(K, P(80, 12, 84, 0, 90, 11));
    for (const y of [48, 56, 64]) p.row(D, 20, y, 50); for (const x of [34, 50, 64]) for (const y of [44, 52, 60]) p.dot('#ffd23f', x, y); p.fill('#fff6e0', E(95, 21, 3.6, 3.6)); p.fill('#241222', E(96, 21, 1.8, 2.2), { line: 0 }); p.row(D, 100, 31, 8); p.fill('#3a2418', C(38, 40, 38, 28, 60, 28, 60, 40)); p.fill('#f0bc90', E(49, 35, 6, 6)); p.fill('#8a94a8', C(42, 34, 43, 26, 49, 24, 55, 26, 56, 34, 49, 32)); p.row(M, 45, 21, 9, 3); p.dot('#241222', 47, 36, 51, 36);
    for (const x of [30, 82]) { p.fill(D, E(x, 96, 11, 11)); p.fill(L, E(x, 96, 7, 7), { line: 0 }); const a = o.f * .4; for (let i = 0; i < 4; i++) { const u = a + i * TAU / 4; p.dot(D, Math.round(x + Math.cos(u) * 4), Math.round(96 + Math.sin(u) * 4), Math.round(x + Math.cos(u) * 6), Math.round(96 + Math.sin(u) * 6)); } p.fill('#ffd23f', E(x, 96, 2.4, 2.4), { line: 0 }); } } },
});
/* ---------- người lạ ---------- */
Object.assign(HERO, {
  m_hare(p, o) { // thỏ thua rùa: băng đô, áo ba lỗ số 1, vẫn đang khởi động
    const K = '#d8b48a', S = '#fff0dc', R = '#e0352e', D = '#8a5a3a'; legs(p, o, '#2a6ac8', '#ffffff'); p.dy = o.b; arm(p, 45, 42, K, K); p.fill(R, C(20, 38, 26, 36, 39, 36, 45, 38, 46, 54, 19, 54)); p.fill('#ffffff', E(33, 45, 6.5, 6.5), { line: 0 }); p.row(R, 32, 42, 2, 7).row(R, 31, 43, 1).row(R, 31, 48, 4); for (const [x, t] of [[22, -4], [38, 5]]) { p.fill(K, C(x, 14, x + t - 1, 0, x + t + 4, -6, x + t + 8, 0, x + 8, 14)); p.fill('#ffb0b0', C(x + 3, 12, x + t + 2, 2, x + t + 5, 0, x + 5, 12), { line: 0 }); }
    p.fill(K, C(15, 27, 18, 15, 33, 10, 48, 15, 51, 27, 46, 38, 33, 41, 20, 38), { soft: 1 }); p.fill(S, E(34, 33, 10, 7), { line: 0 }); p.fill(R, P(16, 17, 49, 17, 50, 21, 15, 21)); face(p, o, { brows: 1, brow: D, eye: '#7a3a1a', lips: 0, blush: '#f0907a' }); p.fill('#ff8a8a', C(31, 32, 37, 32, 34, 35)); p.row('#ffffff', 32, 37, 2, 3).row('#ffffff', 35, 37, 2, 3); p.dot(D, 27, 36, 28, 37, 29, 37, 40, 36, 39, 37, 38, 37); p.dot('#6ad0ff', 50, 22, 51, 23, 51, 24, 14, 24, 14, 25); arm(p, 19, 42, K, K); p.row('#ffd23f', 45, 46, 4, 2); },
  m_pan(p, o) { // Pandora livestream mở hộp
    const K = '#f0bc94', V = '#f4f0ff', G = '#ffc94d', H = '#7a2a4a', T = '#3ab0a8'; p.fill(H, C(12, 22, 16, 8, 33, 3, 50, 8, 54, 22, 56, 46, 48, 50, 18, 50, 10, 46)); legs(p, o, V, G); p.dy = o.b; p.fill(V, C(22, 38, 32, 36, 43, 38, 47, 58, 19, 58)); p.row(G, 22, 45, 22, 2); p.fill(K, C(18, 26, 21, 15, 33, 12, 46, 15, 48, 26, 43, 37, 33, 40, 23, 37), { soft: 1 }); p.fill(H, C(16, 24, 18, 11, 33, 7, 48, 11, 50, 24, 42, 17, 34, 19, 24, 16)); p.row(G, 19, 12, 28, 2); face(p, o, { brow: H, eye: '#2a8a7a', lips: 0, blush: '#ff8a9a' }); p.fill('#8a1a3a', C(29, 34, 39, 34, 37, 39, 31, 39)); p.row('#ffffff', 30, 34, 8);
    arm(p, 45, 43, K, K); p.fill('#2a2438', P(50, 34, 60, 34, 60, 50, 50, 50)); p.fill('#8fd8ff', P(52, 36, 58, 36, 58, 47, 52, 47), { line: 0 }); p.dot('#ff4a6a', 54, 41, 55, 40, 56, 41, 55, 42); p.fill('#8a5230', P(2, 44, 24, 44, 24, 58, 2, 58)); p.fill('#a86a3a', C(1, 44, 3, 36, 22, 33, 25, 41)); p.row(G, 2, 49, 22, 2).row(G, 11, 47, 4, 6); for (const [x, y, c] of [[6, 40, '#b48aff'], [13, 38, '#8ff0e0'], [19, 38, '#ff8ac0']]) { p.fill(c, E(x, y + 2, 2.6, 2), { line: 0 }); p.dot(c, x, y - 5, x + 1, y - 8, x - 1, y - 11); } arm(p, 22, 43, K, K); p.dot(T, 32, 41, 33, 42, 34, 41); },
  m_cthu(p, o) { // Cthulhu làm quản lý cấp trung: sơ mi, cà vạt, cốc cà phê
    const K = '#5fa878', D = '#3a7a58', S = '#eef2f8', T = '#c8353a'; p.fill(D, C(10, 40, 0, 26, 2, 16, 12, 24, 20, 36)); p.fill(D, C(54, 40, 65, 26, 63, 16, 53, 24, 45, 36)); legs(p, o, '#4a5068', '#2a2438'); p.dy = o.b; p.fill(S, C(17, 40, 25, 36, 41, 36, 49, 40, 50, 57, 16, 57), { soft: 1 }); p.fill(T, P(31, 40, 36, 40, 38, 54, 33, 58, 29, 54)); p.row('#c8d0e0', 40, 45, 6, 1); p.fill('#ffffff', P(40, 46, 47, 46, 47, 52, 40, 52)); p.row('#3a9ac8', 41, 48, 5).row('#a0a8b8', 41, 50, 4);
    p.fill(K, C(13, 24, 16, 9, 33, 2, 50, 9, 53, 24, 48, 34, 33, 38, 18, 34), { soft: 1 }); for (const [x, y] of [[21, 10], [27, 7], [42, 9]]) p.fill('#8fd0a0', E(x, y, 2.4, 1.8), { line: 0 }); for (const [x, m] of [[24, 1], [42, -1]]) { p.fill('#ffe86a', E(x, 22, 5, 4.6)); p.fill('#241222', E(x + 1, 23, 1.6, 2.6), { line: 0 }); p.fill(D, P(x - 6, 16 + (m > 0 ? 0 : 2), x + 6, 16 + (m > 0 ? 2 : 0), x + 6, 20, x - 6, 20), { line: 0 }); } p.row('#241222', 18, 19, 30);
    for (const [x, l, s] of [[20, 13, -3], [26, 16, -1], [32, 14, 1], [38, 16, 2], [44, 12, 4]]) p.fill(K, C(x - 2, 30, x + 3, 30, x + 3 + s, 30 + l - 3, x + 1 + s * 1.5, 31 + l, x - 1 + s, 29 + l)); arm(p, 18, 44, S, K); arm(p, 48, 44, S, K); p.fill('#ffffff', P(5, 45, 15, 45, 14, 57, 6, 57)); p.row('#6a3a1a', 6, 46, 8, 2); p.dot('#c8353a', 9, 50, 11, 50, 8, 51, 10, 51, 12, 51, 9, 52, 11, 52, 10, 53); },
});
Object.assign(MEETS, {
  hare: { name: 'Hare, Still in Denial', say: 'Rematch. Today. That turtle got lucky.', o: r => { const c = Math.round(loot(r) * .6), w = Math.round(c * 1.5); return [
    { ic: 'pet_shell', b: 'Bet on the turtle', s: `−${c} gems. 80%: win ${w}`, ok: r.cash >= c, go: () => { r.cash -= c; if (Math.random() < .8) { r.cash += w; S.coin(); return `He napped again. +${w} gems`; } return 'The hare wins! He will never stop talking about it.'; } },
    { ic: 'm_hare', b: 'Bet on the hare', s: `−${c} gems. 25%: win ${c * 5}`, ok: r.cash >= c, go: () => { r.cash -= c; if (Math.random() < .25) { r.cash += c * 5; S.coin(); return `He did it! He is crying! +${c * 5} gems`; } return 'He stopped to sign autographs.'; } },
    { ic: 'hia', b: 'Race him yourself', s: '+8% move speed, −15% HP', go: () => { boon(r, { spd: .08 }); hurtRun(r, .15); return 'You lost, but look at those legs.'; } }]; } },
  pan: { name: 'Pandora Unboxed', say: 'Hi guys! Today we open it. Again.', o: r => [
    { ic: 'i_dice', b: 'Lift the lid', s: '3 random items, −35% HP and −8 max HP', ok: r.max > 26, go: () => { const L = [freeItem(r), freeItem(r), freeItem(r)]; boon(r, { hp: -8 }); hurtRun(r, .35); return { t: `${L.map(k => ITEMS[k].name).join(', ')}. Also some plagues.`, ic: L[0] }; } },
    { ic: 'i_dice', b: 'Just a peek', s: '1 random item, −15% HP', go: () => { const a = freeItem(r); hurtRun(r, .15); return { t: `${ITEMS[a].name}! Something bit you.`, ic: a }; } },
    { ic: 'timmau', b: 'Keep it shut', s: '+8 max HP', go: () => { boon(r, { hp: 8 }); return 'Hope stays inside. It says thanks.'; } }] },
  cthu: { name: 'Cthulhu, Middle Manager', say: 'Let us circle back to your sanity.', o: r => { const w = lowGun(r), up = w && w.lv < 3; return [
    { ic: w ? gunPic(w) : 'bua', b: 'Stay for the meeting', s: up ? `${gunName(w)} to level ${w.lv + 1}, −25% HP` : 'Nothing left to upgrade', ok: !!up, go: () => { w.lv++; hurtRun(r, .25); S.up(); return { t: `Four hours. ${gunName(w)}, level ${w.lv}!`, ic: gunPic(w) }; } },
    { ic: 'i_dmg', b: 'Sign the contract', s: '+18% damage, −8% attack speed', go: () => { boon(r, { dmg: .18, as: -.08 }); return 'You did not read page six. Nobody reads page six.'; } },
    { ic: 'i_regen', b: 'Take a donut', s: '+40% HP', ok: canHeal(r), go: () => { mend(r, .4); r.healed = 1; return 'It whispers. It is delicious.'; } }]; } },
});

/* ---------- hai thú cưng không bán: quà trọn trang Monsters và Items trong Book ---------- */
Object.assign(PETS, {
  zombie: { name: 'Emotional Support Zombie', s: 'Hugs a monster for 2 seconds', from: 'Therapy', gift: 'foe' },
  bag: { name: 'Carry-On', s: 'Bites monsters. Has eaten worse at airports', from: 'Lost and Found', gift: 'item' },
}); Object.assign(PETSIZE, { zombie: 50, bag: 44 });
PETDO.zombie = (q, p) => { // nhảy tới ôm một con quái thường, con đó đứng im hai giây
  const e = q.pal; if (e && (e.dead || W.time > q.end || !W.foes.includes(e))) q.pal = null; if (q.pal) { q.act = .1; if (!q.hug && hyp(e.x - q.x, e.y - q.y) < e.r + 26) { q.hug = 1; q.end = W.time + 2; e.ice = Math.max(e.ice, 2); e.star = 1; say(e.x, e.y - e.r - 14, '♥', '#ff8ac0', 1); if (!G.manual) tone(520, 780, .16, 'triangle', .05); } return { x: e.x - 18 * q.face, y: e.y + 2, v: q.hug ? 60 : 330 }; }
  if (q.cd > 0 || W.over) return null; let b = null, bd = 320; for (const o of W.foes) { if (o.dead || o.down > 0 || o.ice > 0 || o.f.boss || o.f.champ || o.f.prize || o.f.egg) continue; const d = hyp(o.x - p.x, o.y - p.y); if (d < bd) { bd = d; b = o; } } if (!b) { q.cd = .5; return null; }
  q.cd = 6; q.pal = b; q.hug = 0; q.end = W.time + 2.5; return null;
};
PETDO.bag = (q, p) => { // vali có răng: chạy tới cắn, cắn chết thì ợ một tiếng
  if (q.cd > 0 || W.over) return null; const e = nearest(p.x, p.y, 290); if (!e) return null;
  if (hyp(e.x - q.x, e.y - q.y) < e.r + 24) { q.cd = 1.5; q.act = .22; q.face = Math.sign(e.x - q.x) || 1; hurtFoe(e, 22 * (1 + .3 * G.run.wave) * W.s.dmg, q.face * 90, 0, { dot: 1, c: '#ffe0b0' }); puff(e.x, e.y, '#fff3da', 4); if (e.dead && !quiet('burp', 3)) { say(q.x, q.y - 34, 'Burp', '#ffd0a0', 1); if (!G.manual) tone(150, 80, .22, 'sawtooth', .05); } return null; }
  return { x: e.x, y: e.y + 4, v: 340 };
};
Object.assign(BEAST, {
  pet_zombie: { ...BEAST.cuongthi, draw(p, o) { // mượn hình Hopping Zombie, áo hồng để không lộn với quái thật
    const Q = Object.create(p), T = { '#27407a': '#d8528a', '#2f4a86': '#f27aa8', '#1c2f5c': '#a83266', '#d8322a': '#ffffff', '#ffd75e': '#ff5a8a', '#a81f22': '#c22a5a' }; for (const k of ['fill', 'dot', 'row']) Q[k] = (c, ...a) => { p[k].call(Q, T[c] || c, ...a); return Q; }; BEAST.cuongthi.draw(Q, o); const u = UP[o.f]; p.dy = -u; p.map(23, 34, { k: '#7a1a3a', r: '#ff6aa0', w: '#ffd0e0' }, ['.kkk.kkk.', 'krrrkrrrk', 'krwrrrrrk', 'krrrrrrrk', '.krrrrrk.', '..krrrk..', '...krk...', '....k....']); p.fill('#ff6aa0', C(20, 6, 15, 2, 14, 10, 20, 9)); p.fill('#ff6aa0', C(22, 6, 28, 2, 28, 10, 22, 9)); p.fill('#ffd0e0', E(21, 7.5, 2, 2)); p.dy = 0; } },
  pet_bag: { w: 52, h: 48, foot: 43, draw(p, o) { // vali da dán tem du lịch, nắp là hàm trên
    p.dx = 3; p.dy = 5; const s = SW[o.f] * 2, K = '#a8643a', L = '#c8844e', D = '#6a3a20', a = o.a ? 5 : o.f % 2 ? 1 : 0; for (const x of [10 + s, 30 - s]) { p.fill(D, C(x, 31, x + 6, 31, x + 7, 37, x - 1, 37)); } p.dy = 5 - o.f % 2;
    p.fill(D, P(4, 19 - a, 42, 19 - a, 42, 25, 4, 25)); p.fill('#5a1420', P(7, 18 - a, 40, 18 - a, 40, 26, 7, 26), { line: 0 }); p.fill('#ff7a9a', E(24, 25, 7, 2.6), { line: 0 });
    p.fill(K, C(4, 24, 42, 24, 43, 34, 40, 36, 6, 36, 3, 34), { soft: 1 }); for (let x = 7; x < 40; x += 6) p.dot('#fff6e0', x, 23, x + 1, 23, x + 2, 23, x + 1, 22); p.fill('#3a9ac8', E(13, 30, 4, 3.4)); p.dot('#ffffff', 12, 30, 13, 29, 14, 30); p.fill('#ffd23f', P(28, 28, 36, 27, 37, 32, 29, 33)); p.dot('#c8322a', 31, 30, 32, 30, 33, 30);
    p.dy = 5 - o.f % 2 - a; p.fill(D, C(17, 5, 17, 0, 29, 0, 29, 5, 26, 5, 26, 3, 20, 3, 20, 5)); p.fill(L, C(3, 9, 6, 5, 40, 5, 43, 9, 42, 19, 4, 19), { soft: 1 }); for (let x = 9; x < 40; x += 6) p.dot('#fff6e0', x, 19, x + 1, 19, x + 2, 19, x + 1, 20); for (const x of [6, 38]) p.row('#ffd23f', x, 8, 3, 4);
    for (const x of [27, 35]) { p.fill('#ffffff', E(x, 11, 3.2, 3.6)); p.dot('#241222', x + 1, 11, x + 1, 12, x, 11, x, 12); } p.dy = 5; } },
});
