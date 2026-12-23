// Thêm: 3 người lạ (Ông Địa, dì bán vé số, Thần Chết đi nghỉ mát), 3 bảo vật, 2 thú cưng (rùa chắn đạn, gà gáy choáng).
Object.assign(HERO, {
  m_dia(p, o) { // Ông Địa bụng bự, khăn đóng, quạt mo
    const K = '#f4bc90', R = '#d8322a', Y = '#ffc94d', H = '#2a1f38'; legs(p, o, '#fff0d8', '#2a1f38'); p.dy = o.b; p.fill(R, C(17, 40, 26, 36, 40, 36, 48, 40, 53, 56, 42, 57, 23, 57, 12, 56)); p.fill(K, C(22, 42, 32, 38, 43, 42, 46, 50, 40, 57, 25, 57, 19, 50), { soft: 1 }); p.dot('#b8704a', 32, 52, 33, 52, 33, 53); p.row(Y, 13, 55, 9).row(Y, 44, 55, 9);
    p.fill(K, E(17, 29, 3.4, 4.4)); p.fill(K, E(48, 29, 3.4, 4.4)); p.fill(K, E(32, 27, 14.5, 12.5), { soft: 1 }); p.fill(H, C(16, 20, 20, 9, 32, 6, 45, 9, 49, 20, 32, 14)); p.row(R, 21, 12, 24, 2).row(Y, 23, 9, 19); face(p, o, { brows: 1, brow: H, eye: '#5a3a1a', lips: 0, blush: '#f07a6a' }); p.fill('#8a2a20', C(27, 34, 33, 35, 39, 34, 37, 39, 33, 40, 29, 39)); p.row('#ffffff', 29, 35, 9); p.dot(H, 26, 33, 25, 32, 40, 33, 41, 32);
    p.fill('#e8c078', C(1, 26, 9, 21, 17, 26, 15, 40, 9, 44, 3, 40)); for (let i = 0; i < 4; i++) p.row('#b88a44', 4 + i % 2, 27 + i * 4, 10 - i); p.fill('#a06a30', P(8, 42, 11, 42, 12, 52, 9, 52)); arm(p, 17, 43, R, K); arm(p, 47, 43, R, K); },
  m_lotto(p, o) { // dì bán vé số: nón lá, bà ba tím, xấp vé xoè quạt
    const K = '#e8b088', V = '#8a5ac8', H = '#2a1f38'; legs(p, o, '#2a2438', '#d86a8a'); p.dy = o.b; p.fill(H, C(17, 24, 48, 24, 47, 38, 42, 42, 22, 42, 18, 38)); arm(p, 43, 42, V, K); p.fill(V, C(21, 38, 32, 36, 43, 38, 46, 56, 19, 56)); p.row('#fff0d8', 32, 41, 1).row('#fff0d8', 32, 45, 1).row('#fff0d8', 32, 49, 1); p.fill(V, C(21, 50, 28, 50, 28, 56, 20, 56)); p.fill('#fff0d8', C(26, 37, 32, 40, 39, 37, 37, 41, 32, 43, 28, 41));
    p.fill(K, E(32, 28, 13, 11.5), { soft: 1 }); face(p, o, { brow: H, eye: '#5a3a1a', lips: '#d8445a' }); p.fill('#f0d898', P(6, 23, 32, 1, 59, 23, 46, 26, 32, 27, 18, 26)); for (let i = 0; i < 4; i++) p.row('#c8a458', 26 - i * 5, 8 + i * 4, 13 + i * 10); p.dot('#e0508a', 20, 27, 20, 29, 20, 31, 45, 27, 45, 29, 45, 31);
    const T = ['#ff8ab0', '#fff0a0', '#9fe0c0', '#8fc8f8']; T.forEach((c, i) => { const x = 1 + i * 4, y = 36 + Math.abs(i - 1) * 2; p.fill(c, P(x, y, x + 8, y - 2, x + 9, y + 12, x + 3, y + 14)); p.row('#5a4a6a', x + 2, y + 3, 5).row('#d8322a', x + 3, y + 6, 4); }); arm(p, 20, 44, V, K); },
  m_reaper(p, o) { // Thần Chết đi nghỉ mát: áo hoa, kính râm, ly nước dừa
    const B = '#3a3452', W2 = '#f4f0e4', T = '#2aa8a0'; p.fill('#8a5a34', P(53, 8, 56, 8, 57, 60, 54, 60)); p.fill('#dff0ff', C(56, 10, 44, 2, 30, 2, 26, 8, 38, 6, 54, 15)); legs(p, o, '#e8d8b0', '#c86a3a'); p.dy = o.b; arm(p, 44, 42, T, W2); p.fill(T, C(20, 38, 32, 36, 44, 38, 46, 55, 18, 55)); p.fill(W2, P(28, 37, 37, 37, 33, 47)); for (const [x, y, c] of [[23, 43, '#ff8ab0'], [40, 45, '#ffd23f'], [25, 51, '#ffd23f'], [38, 52, '#ff8ab0'], [31, 51, '#ff8ab0']]) p.dot(c, x, y - 1, x - 1, y, x + 1, y, x, y + 1).dot('#ffffff', x, y);
    p.fill(B, C(15, 36, 14, 18, 22, 8, 33, 5, 44, 8, 51, 18, 50, 36, 44, 41, 33, 42, 21, 41)); p.fill('#1e1a30', C(19, 33, 19, 20, 32, 13, 46, 20, 46, 33, 38, 39, 26, 39)); p.fill(W2, C(21, 27, 24, 19, 33, 17, 42, 19, 44, 27, 41, 32, 39, 38, 27, 38, 25, 32), { soft: 1 }); p.fill('#1a1428', C(22, 23, 31, 23, 31, 28, 27, 31, 23, 29)); p.fill('#1a1428', C(34, 23, 44, 23, 43, 29, 38, 31, 34, 28)); p.row('#1a1428', 30, 24, 5); p.dot('#8fd8ff', 25, 25, 26, 25, 25, 26, 37, 25, 38, 25, 37, 26); p.dot('#6a607a', 32, 32, 33, 32, 32, 31); p.row('#1a1428', 28, 35, 10); p.dot('#1a1428', 30, 36, 33, 36, 36, 36, 30, 34, 33, 34, 36, 34);
    p.fill('#5fae5a', C(2, 44, 6, 40, 14, 40, 18, 44, 17, 53, 11, 57, 4, 53)); p.fill('#fff8ec', E(10, 42, 6, 2.4)); p.fill('#ff7a5a', P(11, 41, 16, 29, 18, 30, 13, 42)); p.fill('#ffd23f', C(1, 36, 7, 32, 12, 37, 6, 37)); arm(p, 21, 44, T, W2); },
});
Object.assign(MEETS, {
  dia: { name: 'Landlord of the Land', say: 'Rent is due. I also take coffee.', o: r => { const c = Math.round(loot(r) * .9); return [
    { ic: 'cafe', b: 'Buy him a coffee', s: `−${c} gems, +12% damage, +4 max HP`, ok: r.cash >= c, go: () => { r.cash -= c; boon(r, { dmg: .12, hp: 4 }); return 'Two sugars. He remembers that.'; } },
    { ic: 'i_dice', b: 'Rub the belly', s: 'A random blessing', go: () => { const [o, t] = pick([[{ hp: 10 }, '+10 max HP'], [{ armor: 3 }, '+3 armor'], [{ crit: .08 }, '+8% crit chance'], [{ as: .1 }, '+10% attack speed'], [{ spd: .1 }, '+10% move speed']]); boon(r, o); return `He giggles. ${t}!`; } },
    { ic: 'ngoc', b: 'Ask for work', s: '+12% gems from now on', go: () => { boon(r, { cash: .12 }); return 'You sweep the yard. He watches.'; } }]; } },
  lotto: { name: 'Lottery Auntie', say: 'Last ticket! It is always the last ticket.', o: r => { const c = Math.round(loot(r) * .4), d = Math.round(loot(r) * 1.1); return [
    { ic: 'coin', b: 'One ticket', s: `−${c} gems. 30%: win ${c * 6}`, ok: r.cash >= c, go: () => { r.cash -= c; if (Math.random() < .3) { r.cash += c * 6; S.coin(); return `Jackpot! +${c * 6} gems`; } return 'One digit off. Every single time.'; } },
    { ic: 'i_dice', b: 'The whole stack', s: `−${d} gems, 2 random items`, ok: r.cash >= d, go: () => { r.cash -= d; const a = freeItem(r), b = freeItem(r); return { t: `${ITEMS[a].name} and ${ITEMS[b].name}`, ic: a }; } },
    { ic: 'i_crit', b: 'Swap gossip', s: '+4% crit chance, +5% move speed', go: () => { boon(r, { crit: .04, spd: .05 }); return 'You now know everything about everyone.'; } }]; } },
  reaper: { name: 'Off-Duty Reaper', say: 'Relax, I am on vacation. Mostly.', o: r => [
    { ic: 'i_skull', b: 'Hold his scythe', s: '+16% damage, −30% HP', go: () => { boon(r, { dmg: .16 }); hurtRun(r, .3); return 'Cold. Very cold. Great balance, though.'; } },
    { ic: 'bupbe', b: 'Skip the queue', s: r.items.bupbe ? 'You already have a spare life' : `${ITEMS.bupbe.name}, but −12 max HP`, ok: !r.items.bupbe && r.max > 30, go: () => { r.items.bupbe = 1; boon(r, { hp: -12 }); return { t: 'He crosses your name out. In pencil.', ic: 'bupbe' }; } },
    { ic: 'i_regen', b: 'Share his coconut', s: '+45% HP', ok: r.hp < r.max, go: () => { r.hp = Math.min(r.max, r.hp + Math.round(r.max * .45)); r.healed = 1; return 'It tastes like summer and regret.'; } }] },
});

/* ---------- bảo vật ---------- */
Object.assign(RELICS, {
  r_mirror: { name: 'Gorgon’s Mirror', s: 'When you get hit, enemies near you turn to stone' },
  r_socks: { name: 'Seven-League Socks', s: 'Every few steps you stomp, and it hurts everyone near' },
  r_lamp: { name: 'Ghost Lantern', s: 'Kills have a 30% chance to send a ghost after another enemy' },
});
Object.assign(ART, {
  r_mirror: [['#c89a2a', 'M-6 14H6V44H-6Z', 5], ['#ffc94d', el(0, -12, 32), 7], ['#8fe0d0', el(0, -12, 22), 5], ['#e8fff8', 'M-14 -14L-2 -28L4 -26L-12 -6Z', 0], ['#3f9a5a', 'M-26 -36Q-36 -46 -26 -48Q-22 -40 -16 -40ZM26 -36Q36 -46 26 -48Q22 -40 16 -40ZM0 -42Q-6 -50 2 -52Q8 -46 6 -42Z', 4], ['#e0402e', el(0, 44, 5), 3]],
  r_socks: [['#e0402e', 'M-34 -42H-8V6Q-6 14 10 16Q18 22 14 32H-26Q-38 28 -36 12Z', 7], ['#fff6e4', 'M-36 -44H-6V-32H-36Z', 5], ['#ffd23f', 'M-34 -22H-9V-14H-34ZM-35 -4H-8V4H-35Z', 0], ['#e0402e', 'M6 -30H32V14Q34 22 46 24Q52 34 44 40H14Q2 36 4 20Z', 7], ['#fff6e4', 'M4 -34H34V-22H4Z', 5], ['#ffd23f', 'M7 -12H31V-4H7ZM6 6H32V13H6Z', 0]],
  r_lamp: [[N, 'M-16 -30Q0 -52 16 -30', 6, '#c89a2a'], ['#5a4a7a', 'M-24 -28H24L30 -18H-30Z', 6], ['#8ff0e0', 'M-24 -18H24V26H-24Z', 6], ['#ffffff', 'M-12 20V0Q-12 -12 0 -12Q12 -12 12 0V20L6 14L0 20L-6 14Z', 4], [INK, el(-4, 0, 2.6), 0], [INK, el(5, 0, 2.6), 0], ['#5a4a7a', 'M-30 26H30V38H-30Z', 6]],
  wisp: [['#8ff0e0', 'M-44 4Q-26 -4 -16 -22Q-2 -38 18 -32Q40 -24 40 0Q40 26 16 30Q-4 32 -16 18Q-28 10 -44 4Z', 6], ['#ffffff', 'M-20 4Q-10 -4 -4 -14Q8 -24 20 -18Q30 -12 28 2Q24 18 10 18Q-4 16 -20 4Z', 0], [INK, el(10, -4, 4, 6), 0], [INK, el(25, -4, 4, 6), 0]],
});
function gorgonLook() {
  if (!hasRelic('r_mirror') || W.time < (W.mirror || 0)) return; const p = W.p; W.mirror = W.time + 4; ring(p.x, p.y, 210, '#8fe0d0', .45); say(p.x, p.y - 62, 'Look here!', '#8fe0d0', 1); if (!G.manual) tone(420, 140, .3, 'triangle', .09);
  for (const e of foesIn(210)) { if (e.f.boss) afflict(e, 'slow'); else { e.ice = Math.max(e.ice, e.f.elite ? .8 : 2); e.star = 1; } hurtFoe(e, 22 * ultD(), 0, 0, { dot: 1, c: '#d8d0c8' }); }
}
const ghostUp = e => { if (hasRelic('r_lamp') && !W.over && Math.random() < .3 && W.shots.length < 110) shot({ id: 'wisp', x: e.x, y: e.y, vx: rnd(-120, 120), vy: -160, v: 360, home: 1, t: 3, dmg: 30 * ultD(), size: 34, r: 15 }); };
function stepSocks(dt) {
  if (!hasRelic('r_socks') || W.over) return; const p = W.p, x = W.sockX ?? p.x, y = W.sockY ?? p.y; W.sock = (W.sock || 0) + Math.min(40, hyp(p.x - x, p.y - y)); W.sockX = p.x; W.sockY = p.y; if (W.sock < 620) return; W.sock = 0; const L = foesIn(150);
  ring(p.x, p.y + 14, 150, '#ffd23f', .35); puff(p.x, p.y + 20, '#f0e0c0', 9); if (!quiet('sock', .2)) S.boom(); for (const e of L) { const d = hyp(e.x - p.x, e.y - p.y) || 1; hurtFoe(e, 34 * ultD(), (e.x - p.x) / d * 380, (e.y - p.y) / d * 380); }
}

/* ---------- thú cưng ---------- */
PETS.shell = { name: 'Lake Turtle', s: 'Blocks enemy shots with its shell', from: 'Vietnam', price: 300 }; PETS.roo = { name: 'Alarm Rooster', s: 'Crows and stuns nearby monsters', from: 'France', price: 400 }; { const L = Object.entries(PETS).sort((a, b) => a[1].price - b[1].price); for (const [k] of L) delete PETS[k]; Object.assign(PETS, Object.fromEntries(L)); } Object.assign(PETSIZE, { shell: 44, roo: 42 });
Object.assign(BEAST, {
  pet_shell: { w: 52, h: 42, foot: 38, draw(p, o) { // rùa hồ, mai có rêu và cắm cây kiếm nhỏ
    p.dx = 3; p.dy = 4; const s = SW[o.f], K = '#7ac07a', D = '#4a9058', G = '#d8a03a', u = -(o.f % 2); for (const x of [8 + s, 27 - s]) p.fill(D, C(x, 25, x + 9, 25, x + 9, 34, x - 1, 34)); p.dy = 4 + u; const h = o.a ? -3 : 0; p.fill(K, C(32, 26, 34 + h, 14, 41 + h, 9, 47 + h, 14, 46 + h, 22, 38, 27), { soft: 1 }); p.map(40 + h, 14, { k: '#241222', w: '#ffffff' }, ['kk', 'wk', 'kk']); p.dot(D, 45 + h, 19, 44 + h, 20, 43 + h, 20); p.fill(K, P(3, 26, -1, 30, 5, 30));
    p.fill(o.a ? '#ffe08a' : G, C(1, 28, 5, 13, 18, 5, 31, 12, 36, 28, 18, 31)); for (const [x, y] of [[10, 18], [18, 12], [27, 18], [18, 22]]) p.fill('#a8701e', C(x - 3, y, x - 1, y - 3, x + 2, y - 3, x + 4, y, x + 1, y + 3, x - 1, y + 3), { line: 0 }); p.row('#fff0a0', 2, 28, 34); p.dot('#7ad06a', 8, 13, 9, 12, 10, 11, 11, 11, 24, 9, 25, 10); p.dy = 4; } },
  pet_roo: { w: 48, h: 52, foot: 47, draw(p, o) { // gà trống
    p.dx = 3; p.dy = 5; const s = SW[o.f], R = '#e0352e', B = '#c8602a', Y = '#ffd23f', G = '#2f7a6a'; for (const x of [17 + s, 25 - s]) { p.row('#e8a02e', x, 36, 2, 5); p.row('#e8a02e', x - 1, 40, 5); } p.dy = 5 - o.f % 2; for (const [a, c, l] of [[2.5, G, 17], [2.85, '#3a4a9a', 18], [3.2, G, 16], [3.55, '#8a3a7a', 14]]) plume(p, 11, 25, a, l, 3, c);
    p.fill(B, C(7, 25, 14, 19, 26, 20, 34, 24, 32, 34, 22, 38, 12, 35), { soft: 1 }); p.fill('#8a3a1e', C(11, 26, 22, 25, 24, 30, 16, 34, 10, 31)); const h = o.a ? -3 : 0; p.fill(Y, C(23, 24, 23, 11 + h, 30, 6 + h, 37, 10 + h, 37, 20, 35, 30, 27, 31), { soft: 1 }); p.fill(R, C(24, 8 + h, 23, 1 + h, 27, 4 + h, 29, -2 + h, 32, 3 + h, 36, 0 + h, 36, 7 + h, 30, 9 + h)); p.map(32, 9 + h, { k: '#241222', w: '#ffffff' }, ['kk', 'wk', 'kk']);
    if (o.a) { p.fill('#f0902e', P(36, 8, 44, 3, 38, 12)); p.fill('#f0902e', P(36, 12, 43, 15, 36, 16)); p.fill(R, C(35, 16, 38, 17, 37, 22, 34, 20)); } else { p.fill('#f0902e', P(37, 11, 44, 14, 37, 16)); p.fill(R, C(35, 16, 39, 16, 38, 22, 35, 21)); } p.dy = 5; } },
});
const PETDO = {
  shell(q, p, dt) { // đứng chen giữa mình và viên đạn gần nhất
    let b = null, bd = 260; for (const s of W.bad) { const d = hyp(s.x - p.x, s.y - p.y); if (d < bd && s.vx * (p.x - s.x) + s.vy * (p.y - s.y) > 0) { bd = d; b = s; } }
    q.cd = Math.max(0, q.cd); for (const s of W.bad) if (q.cd <= 0 && s.t > 0 && hyp(s.x - q.x, s.y - q.y) < 30 + s.r) { s.t = 0; q.cd = 1.8; q.act = .3; ring(q.x, q.y, 40, '#ffe08a', .25); sparks(q.x, q.y, Math.atan2(-s.vy, -s.vx), 6, '#ffe08a'); if (!quiet('clang', .08)) tone(880, 640, .09, 'square', .04); }
    return b ? { x: p.x + (b.x - p.x) * .45, y: p.y + (b.y - p.y) * .45, v: 380 } : null;
  },
  roo(q, p) { if (q.cd > 0) return; const L = foesIn(165, q.x, q.y); if (!L.length) { q.cd = .3; return; } q.cd = 8; q.act = .8; ring(q.x, q.y, 165, '#ffd23f', .5); say(q.x, q.y - 40, 'Wake up!', '#ffd23f', 1); if (!G.manual) { tone(520, 780, .14, 'sawtooth', .035); tone(780, 980, .3, 'sawtooth', .035, .15); } for (const e of L) { if (e.f.boss) afflict(e, 'slow'); else { e.ice = Math.max(e.ice, e.f.elite ? .5 : 1.4); e.star = 1; } } },
};
