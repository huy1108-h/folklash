// Phản ứng (Bad Chemistry): hai hiệu ứng xấu khác nhau gặp nhau trên cùng một con quái thì sinh chuyện.
// Sáu hiệu ứng (burn, poison, shock, bleed, slow, stun) ghép ra 15 cặp, mỗi cặp một mục trong REACT. Dính ba thứ trong MIX_T giây thì nổ lớn (mass).
// Không cái nào mới được xoá tầng chảy máu: 4 tầng nổ mạnh hơn phản ứng, xoá đi thì hoá ra yếu hơn không phản ứng.
// v: con số lớn dần theo ba cấp. s: câu ngắn. t(v): câu đầy đủ. go(e, v, m): làm gì, m là hệ số của Bubbling Beaker và huy hiệu.
// two: cần chảy máu từ 2 tầng (độc luôn cần 2). gap: cả sân nghỉ bao lâu giữa hai lần. can(e): con nào thì chịu được.
// Trùm không choáng được (thành chậm) nên không bao giờ gặp năm cặp có stun. Mọi sát thương ở đây là dot: 1, không sinh thêm hiệu ứng.
const RXC = { burn: '#ff7a2e', poison: '#8fe05a', shock: '#8fdcff', bleed: '#ff4a5a', slow: '#c79bff', stun: '#ffe15a' }, RXQ = Object.keys(RXC);
const RE_IC = { burn: ['hoama', 'Burn'], poison: ['e_poison', 'Poison'], shock: ['e_shock', 'Shock'], bleed: ['e_bleed', 'Bleed'], slow: ['e_slow', 'Slow'], stun: ['e_stun', 'Stun'] };
const RX_AT = [1, 40, 200], MIX_T = 2.2, MASS_GAP = 9;
const rxHit = (e, d, c, big = 1) => hurtFoe(e, d, 0, 0, { dot: 1, c, big });
const small = e => !e.f.boss && !e.f.champ && !e.f.prize && !e.f.egg && !e.f.still && !e.hero && !e.want && !(e.air > 0); // con nào lôi đi được
const REACT = {
  boom: { name: 'Toxic Boom', a: 'burn', b: 'poison', ic: 'phao', c: '#9be05a', v: [5, 6, 7], s: 'Explodes and hurts everyone near', t: v => `Blows up and deals ${v} times its poison to everyone near.`, go(e, v, m) {
    const n = e.psn * (e.psnD || 1) * v * m; e.psn = 0; e.burn = 0; W.fx.push({ k: 'flash', x: e.x, y: e.y, r: 62, t: .14, T: .14 }); ring(e.x, e.y, 84, '#9be05a', .32); puff(e.x, e.y, '#9be05a', 10); S.boom(); jolt(4); tally('chem');
    for (const f of W.foes) if (!f.dead && hyp(f.x - e.x, f.y - e.y) < 84 + f.r) rxHit(f, n, '#c4f09c'); } },
  tar: { name: 'Hot Tar', a: 'burn', b: 'slow', ic: 'tarpit', c: '#ff9a3d', v: [2, 2.6, 3.2], s: 'The ground catches fire', t: v => `The ground under it burns for ${v} seconds.`, can: () => W.zones.length < 40, go(e, v, m) { e.slow = 0; W.zones.push({ x: e.x, y: e.y + e.r * .4, r: 52, t: v, tick: .1, dmg: 2.6 * ultD() * m }); puff(e.x, e.y, '#ff9a3d', 5); } },
  crack: { name: 'Hot Crack', a: 'burn', b: 'stun', ic: 'cracked', c: '#ffd23f', v: [12, 14, 17], s: 'Loses a chunk of its HP', t: v => `It cracks and loses ${v}% of its max HP. Champions lose 3%.`, go(e, v, m) { e.burn = 0; puff(e.x, e.y, '#ffb05a', 7); W.fx.push({ k: 'star', x: e.x, y: e.y, r: e.r * 1.8, a: rnd(TAU), t: .16, T: .16 }); rxHit(e, (e.hp0 * (e.f.champ ? .03 : v / 100) + 6 * ultD()) * m, '#ffd23f'); } },
  wire: { name: 'Live Wire', a: 'shock', b: 'bleed', ic: 'wire', c: '#8fdcff', v: [4, 5, 7], s: 'Lightning jumps through the crowd', t: v => `Lightning jumps from it to ${v} more monsters.`, go(e, v, m) {
    e.shk = 0; e.bld = 0; const seen = new Set([e]), n = 9 * ultD() * m; let a = e; S.crit(); hurtFoe(e, n, 0, 0, { dot: 1, c: '#c8f0ff' });
    for (let i = 0; i < v; i++) { const f = nearest(a.x, a.y, 210, seen); if (!f) break; seen.add(f); W.fx.push({ k: 'zap', pts: [[a.x, a.y - 8], [f.x, f.y - 8]], x: a.x, y: a.y, t: .2, T: .2 }); hurtFoe(f, n, 0, 0, { dot: 1, c: '#c8f0ff' }); a = f; } } },
  cling: { name: 'Static Cling', a: 'shock', b: 'slow', ic: 'clump', c: '#c79bff', gap: .8, v: [10, 14, 20], s: 'Drags everyone near into a pile', t: v => `Drags up to ${v} monsters into a pile.`, go(e, v) {
    e.shk = 0; ring(e.x, e.y, 150, '#c79bff', .3); let n = 0; for (const f of foesIn(150, e.x, e.y)) { if (f === e || f.f.boss || n++ >= v) continue; const x = e.x - f.x, y = e.y - f.y, l = hyp(x, y); if (l > 20) { const q = Math.min(520, l * 4.5) * (f.f.champ ? .3 : 1); f.kx = x / l * q; f.ky = y / l * q; } } } },
  tea: { name: 'Bitter Tea', a: 'poison', b: 'bleed', two: 1, ic: 'timmau', c: '#ff8fa8', v: [1.5, 1.2, .9], s: 'Heals you 1 HP', t: v => `Heals you 1 HP, once every ${v} seconds.`, can: () => W.time > (W.teaT || 0) && W.p.hp < W.s.hp, go(e, v) { W.teaT = W.time + v; e.psn = 0; e.bld = 0; heal(1); ring(e.x, e.y, 40, '#ff8fa8', .25); } },

  fuse: { name: 'Short Fuse', a: 'burn', b: 'shock', ic: 'x_fuse', c: '#ffb03a', v: [1, 2, 3], s: 'Turns into a bomb and lights the next one', t: v => `A second later it goes off and lights ${v} more.`, can: e => !(e.fuse > 0), go(e, v) { e.shk = 0; e.fuse = .9; e.fuseN = v; if (!quiet('fuse', .12)) noise(5200, 7200, .3, .07, 3); } },
  steak: { name: 'Medium Rare', a: 'burn', b: 'bleed', two: 1, ic: 'steak', c: '#ff7a6a', gap: 3, v: [20, 25, 30], s: 'Drops a steak that speeds up your attacks', t: v => `Drops a steak. Eat it to attack ${v}% faster for 4 seconds.`, can: () => W.drops.filter(q => q.id === 'steak').length < 3, go(e, v) { const a = Math.atan2(W.p.y - e.y, W.p.x - e.x); W.drops.push({ id: 'steak', v, x: e.x, y: e.y, vx: Math.cos(a) * 190, vy: Math.sin(a) * 190, t: 0 }); puff(e.x, e.y, '#ff8a5a', 6); if (!quiet('sizzle', .2)) noise(4200, 2400, .35, .1, 2); } },
  acid: { name: 'Battery Acid', a: 'poison', b: 'shock', ic: 'x_acid', c: '#d8f04a', v: [20, 25, 32], s: 'Melts its armor: every hit hurts more', t: v => `Melts its armor: it takes ${v}% more damage for 5 seconds. Bosses take half of that.`, can: e => !(e.acid > W.time), go(e, v, m) { e.shk = 0; e.acid = W.time + 5; e.acidK = v / 100 * (e.f.boss ? .5 : 1); puff(e.x, e.y, '#d8f04a', 9); ring(e.x, e.y, e.r + 26, '#d8f04a', .28); rxHit(e, 5 * ultD() * m, '#e8ff7a'); if (!quiet('acid', .12)) noise(3000, 900, .28, .1, 1.5); } },
  link: { name: 'Toxic Relationship', a: 'poison', b: 'slow', ic: 'x_link', c: '#e07aff', v: [40, 50, 60], s: 'Ties two together: both feel every hit', t: v => `Ties it to a neighbor for 4 seconds. Each feels ${v}% of what the other takes.`, can: e => !tieOf(e) && (W.ties || []).length < 14, go(e, v) {
    const q = foesIn(230, e.x, e.y).find(f => f !== e && !tieOf(f) && !f.f.prize && !f.f.egg); if (!q) return false; e.slow = 0; const t = W.time + 4; TIES.set(e, { q, t, k: v / 100 }); TIES.set(q, { q: e, t, k: v / 100 }); (W.ties ||= []).push({ a: e, b: q, t }); ring(q.x, q.y, q.r + 18, '#e07aff', .3); } },
  coma: { name: 'Food Coma', a: 'poison', b: 'stun', ic: 'x_coma', c: '#b8f07a', v: [2.2, 2.8, 3.5], s: 'Falls asleep and digests the poison faster', t: v => `Sleeps for ${v} seconds while the poison works twice as fast.`, go(e, v) { const n = v * (e.f.champ ? .3 : e.f.elite ? .6 : 1); e.ice = Math.max(e.ice, n); e.star = 0; e.stone = e.gold = 0; e.coma = W.time + n; e.psnT = Math.max(e.psnT, n); puff(e.x, e.y, '#d8f7a0', 5); if (!quiet('coma', .2)) tone(320, 140, .4, 'sine', .06); } },
  rude: { name: 'Rude Awakening', a: 'shock', b: 'stun', ic: 'x_rude', c: '#ffd23f', v: [2.5, 3.2, 4], s: 'Jumps up and fights the other monsters', t: v => `Jumps up confused and fights other monsters for ${v} seconds.`, can: e => small(e) && !(e.rude > 0) && W.foes.length > 1, go(e, v, m) { e.shk = 0; e.ice = 0; e.star = 0; e.st = 0; e.cast = 0; e.stunCd = 2; e.rude = v; e.rudeT = .2; e.rudeM = m; e.pop = .16; puff(e.x, e.y, '#ffe15a', 6); if (!quiet('rude', .15)) { tone(1700, 1700, .05, 'square', .04); tone(1700, 1700, .05, 'square', .04, .09); } } },
  cuts: { name: 'Cold Cuts', a: 'bleed', b: 'slow', two: 1, ic: 'x_cuts', c: '#c8f0ff', v: [5, 7, 9], s: 'Freezes, then bursts into flying slices', t: v => `Freezes, then bursts into ${v} flying slices.`, can: e => !(e.cutF > 0), go(e, v) { e.slow = 0; e.cutN = v; e.cutF = .5; if (!e.f.boss) { e.ice = Math.max(e.ice, e.f.champ ? .2 : .55); e.star = 0; } puff(e.x, e.y, '#c8f0ff', 5); if (!quiet('cuts', .12)) tone(1900, 2600, .16, 'sine', .05); } },
  duck: { name: 'Sitting Duck', a: 'bleed', b: 'stun', ic: 'x_duck', c: '#ffd86a', v: [1.5, 2, 2.5], s: 'Every hit on it is a crit', t: v => `Every hit on it is a crit for ${v} seconds.`, can: e => !(e.duck > W.time), go(e, v) { e.duck = W.time + v * (e.f.champ ? .5 : 1); W.fx.push({ k: 'aim', x: e.x, y: e.y, r: e.r * 1.5, t: .28, T: .28 }); if (!quiet('duck', .15)) { tone(620, 380, .09, 'sawtooth', .05); tone(560, 320, .1, 'sawtooth', .05, .11); } } },
  frame: { name: 'Freeze Frame', a: 'slow', b: 'stun', ic: 'x_frame', c: '#8fe4ff', v: [3, 5, 7], s: 'Frozen solid: hit it and it slides into the rest', t: v => `Frozen solid. Hit it and it slides away, bowling over up to ${v} others.`, can: e => small(e) && !(e.solid > 0), go(e, v, m) { e.slow = 0; e.star = 0; e.solid = e.ice = 1.8; e.sn = 0; e.sq = v; e.sm = m; puff(e.x, e.y, '#dffaff', 7); if (!quiet('solid', .12)) { tone(2300, 1500, .12, 'triangle', .06); noise(6000, 3000, .1, .08, 3); } } },
};
const MASS = { name: 'Critical Mass', ic: 'x_mass', c: '#fff3a0', v: [22, 27, 34], s: 'Three effects at once: one huge blast', t: v => `Three different effects on one monster within two seconds make a huge blast for ${v} damage, and everyone it hits catches all three. Rests ${MASS_GAP} seconds.` };
const RXALL = { ...REACT, mass: MASS }, RX_OF = Object.fromEntries(RXQ.map(q => [q, Object.keys(REACT).filter(k => REACT[k].a === q || REACT[k].b === q)])), pairOf = (a, b) => Object.keys(REACT).find(k => REACT[k].a === a && REACT[k].b === b || REACT[k].a === b && REACT[k].b === a);

/* ---------- hình ---------- */
const rays = (n, a, b, x = 0, y = 0) => 'M' + Array.from({ length: n * 2 }, (_, i) => { const r = i % 2 ? b : a, t = i / n * Math.PI; return `${(x + Math.sin(t) * r).toFixed(1)} ${(y - Math.cos(t) * r).toFixed(1)}`; }).join('L') + 'Z'; // ngôi sao nhiều cánh
ART.i_react = [['#e8f6ff', 'M-12 -44H12V-14L36 28C42 40 34 46 26 46H-26C-34 46 -42 40 -36 28L-12 -14Z', 7], ['#ff6ab8', 'M-19 8H19L30 28C34 38 30 40 24 40H-24C-30 40 -34 38 -30 28Z', 0], ['#ffd0ea', 'M-12 18A5 5 0 1 1 -12 28A5 5 0 1 1 -12 18ZM8 24A4 4 0 1 1 8 32A4 4 0 1 1 8 24Z', 0], ['#8a6a4a', 'M-18 -46H18V-36H-18Z', 5]];
ART.wire = [['#8fdcff', 'M-6 -46L-34 -2H-14L-24 24L6 -12H-12L8 -46Z', 5], ['#5fc6ff', 'M24 -34L4 0H18L6 44L42 -8H26L38 -34Z', 5]];
ART.clump = [['#7a4fc0', 'M0 -44A44 44 0 1 1 -1 -44Z', 7], ['#c79bff', 'M0 -26A26 26 0 1 1 -1 -26Z', 0], ['#fff3da', 'M0 -12A12 12 0 1 1 -1 -12Z', 0], ['#ffe15a', 'M-46 -30L-24 -22L-30 -14ZM46 30L24 22L30 14ZM30 -46L22 -24L14 -30ZM-30 46L-22 24L-14 30Z', 5]];
ART.cracked = [['#e8a070', 'M-38 -20C-30 -44 30 -44 38 -20C46 10 30 42 0 44C-30 42 -46 10 -38 -20Z', 7], ['#ff5a2e', 'M4 -40L-10 -14L6 -6L-12 18L2 22L-4 42L14 14L0 10L18 -12L2 -18L16 -38Z', 4], ['#ffe15a', 'M4 -28L-2 -16L10 -10L-4 12L8 14L4 26L10 14L2 10L14 -12L4 -18Z', 0]];
ART.tarpit = [['#3a2a3a', 'M-46 26C-46 8 -20 12 0 10C24 8 46 10 46 28C46 44 20 42 0 44C-24 46 -46 44 -46 26Z', 7], ['#ff7a2e', 'M-22 26C-30 4 -10 -6 -8 -40C10 -28 8 -14 14 -10C18 -14 18 -20 18 -24C32 -8 30 14 20 26C10 34 -14 34 -22 26Z', 7], ['#ffd23f', 'M-8 26C-14 12 0 6 2 -8C12 4 14 18 8 26C4 30 -4 30 -8 26Z', 0], ['#7a5a7a', 'M-36 24C-34 18 -28 18 -26 18C-30 22 -32 24 -36 28Z', 0]];
ART.x_fuse = [['#3a3158', el(-5, 12, 31), 7], ['#6f63a0', el(-17, 0, 9), 0], ['#8a8098', 'M4 -28L18 -36L28 -22L14 -14Z', 6], ['#8fdcff', 'M0 -6L-18 16H-7L-11 34L10 8H-2L8 -6Z', 0], ['#ffb03a', rays(6, 19, 8, 31, -31), 5], ['#fff6c0', el(31, -31, 5), 0]];
ART.steak = [['#c4483a', 'M-42 -10C-42 -36 -8 -40 14 -34C42 -28 48 -4 42 16C36 36 10 40 -6 32C-16 26 -22 18 -30 14C-38 10 -42 2 -42 -10Z', 7], ['#ff8a72', 'M-32 -10C-32 -28 -6 -30 12 -25C34 -20 38 -2 33 12C28 26 10 30 -2 23C-12 17 -18 10 -25 6C-30 3 -32 -4 -32 -10Z', 0], ['#fff3da', el(-15, -8, 10, 8), 4], ['#8a2a24', 'M4 -21L11 -23L11 13L4 12ZM19 -19L26 -16L26 16L19 20Z', 0]];
ART.x_acid = [['#c8d4dc', 'M-9 -48H9V-34H-9Z', 5], ['#4a5670', 'M-24 -36H24V28H-24Z', 7], ['#ffd23f', 'M-24 -36H24V-18H-24Z', 0], ['#d8f04a', 'M-36 24C-34 10 -22 12 -18 0L-10 12L2 -4L12 12C22 8 36 12 36 26C36 40 20 46 0 46C-22 46 -36 40 -36 24Z', 6], ['#f8ffc0', el(-16, 28, 6, 5) + el(10, 32, 5, 4), 0]];
ART.x_link = [['#f4d8ff', 'M-20 14L16 -14L24 -4L-12 24Z', 5], ['#8fe05a', 'M-22 0C-28 -16 -48 -10 -46 8C-44 24 -30 32 -22 38C-14 32 0 24 2 8C4 -10 -16 -16 -22 0Z', 6], ['#c79bff', 'M22 -28C16 -44 -4 -38 -2 -20C0 -4 14 4 22 10C30 4 44 -4 46 -20C48 -38 28 -44 22 -28Z', 6], ['#fff', el(-34, 4, 4, 5) + el(10, -24, 4, 5), 0]];
ART.x_coma = [['#9be05a', el(-8, 12, 34), 7], ['#c8f59a', el(-20, 0, 9, 6), 0], ['#2b2440', 'M-28 10H-14V15H-28ZM0 10H14V15H0Z', 0], ['#2b2440', el(-7, 28, 7, 8), 0], ['#fff', 'M14 -48H46V-39L30 -24H46V-14H12V-23L28 -38H14Z', 5]];
ART.x_rude = [['#2b2440', 'M-26 30L-36 46H-22L-14 36ZM26 30L36 46H22L14 36Z', 0], ['#ffd23f', 'M-42 -14C-46 -36 -22 -46 -8 -34ZM42 -14C46 -36 22 -46 8 -34Z', 6], ['#ff5a4a', el(0, 8, 32), 7], ['#fff8ea', el(0, 8, 21), 0], ['#2b2440', 'M-3 -8H3V6H15V12H-3Z', 0]];
ART.x_cuts = [['#7fc4ea', el(-22, 4, 20, 34), 6], ['#c8f0ff', el(-2, 2, 20, 35), 6], ['#ff8aa2', el(20, 0, 23, 37), 6], ['#ffd0da', el(20, 0, 14, 26), 0], ['#fff', el(15, -10, 4, 7), 0]];
ART.icecut = [['#7fd0f4', el(0, 0, 44, 30), 8], ['#ff9ab0', el(0, 0, 30, 18), 0], ['#fff', el(-14, -7, 9, 5), 0]];
ART.x_duck = [['#ffd86a', 'M-42 12C-36 4 -22 8 -8 6C-2 -4 -8 -10 -4 -22C2 -40 30 -40 34 -20C36 -8 28 0 28 8C36 26 22 40 0 40C-26 40 -42 30 -42 12Z', 7], ['#ff8a2e', 'M32 -22L50 -14L32 -8Z', 5], ['#2b2440', el(18, -20, 4, 6), 0], ['#e03a34', el(-6, 22, 13, 11), 0], ['#fff', el(-6, 22, 8, 7), 0], ['#e03a34', el(-6, 22, 4), 0]];
ART.x_frame = [['#fff8ea', 'M-42 -44H42V46H-42Z', 7], ['#2f6a9a', 'M-32 -34H32V24H-32Z', 0], ['#8fe4ff', 'M-22 -14L-12 -26H24V8L14 18H-22Z', 4], ['#e8fbff', 'M-22 -14L-12 -26H24L14 -14Z', 0], ['#fff', 'M-16 -8H-4V-2H-10V8H-16Z', 0]];
ART.x_mass = [['#ff6a4d', rays(9, 48, 27), 7], ['#ffc83d', rays(9, 36, 20), 0], ['#8fe05a', rays(6, 26, 14), 0], ['#8fdcff', el(0, 0, 12), 0], ['#fff', el(0, 0, 6), 0]];
ART.iceblock = [['#7fcfee', 'M-44 -34L-32 -46H46V34L34 46H-44Z', 7], ['#c8f2ff', 'M-44 -34L-32 -46H46L34 -34Z', 0], ['#5fb0d4', 'M34 -34L46 -46V34L34 46Z', 0], ['#f4fdff', 'M-34 -24H-14V-15H-25V-2H-34Z', 0]];

/* ---------- cấp: cộng dồn mọi ván, gây ra càng nhiều thì càng mạnh ---------- */
const rxN = k => META.st.rxn?.[k] || (META.st.react?.[k] ? 1 : 0), rxRank = k => RX_AT.filter(n => rxN(k) >= n).length;
const rxLv = k => { const r = G.run; return !r || r.vil || r.daily || isTale(r) || isStory(r) ? 1 : Math.min(3, Math.max(1, rxRank(k)) + (skyRx(k) ? 1 : 0)); }; // ván có đề sẵn thì ai cũng như ai
function reacted(e, k) {
  const q = RXALL[k], s = META.st, was = rxRank(k), first = !s.react?.[k]; flag('react', k); const n = s.rxn ||= {}; n[k] = (n[k] || (first ? 0 : 1)) + 1; const now = rxRank(k);
  if (first) { toast(`New reaction: ${q.name}`); S.up(); } else if (now > was) { toast(`${q.name}: level ${now}!`); S.up(); }
  if (k === 'mass' || W.time > (W.massT ? W.massT - MASS_GAP + 1.2 : 0) && (first || now > was || W.time - (W.rxSay || -9) > 5)) { W.rxSay = W.time; say(e.x, e.y - e.f.size * .6, q.name + '!', q.c, 1); }
}

/* ---------- gặp nhau ---------- */
const rxHas = (e, q, two) => q === 'burn' ? e.burn > 0 : q === 'poison' ? e.psn >= 2 : q === 'shock' ? e.shk > 0 : q === 'bleed' ? e.bld >= (two ? 2 : 1) : q === 'slow' ? e.slow > 0 : e.ice > 0 && !!e.star && !e.f.boss;
function react(e, q) { // q: hiệu ứng vừa dính. Nhiều phản ứng cùng được thì chọn cái lâu rồi chưa thấy
  if (e.dead || W.over || W.massOn) return; if (e.f.boss && q === 'stun') q = 'slow'; const m = 1 + W.s.rx, at = W.rxAt ||= {}, mix = e.mix ||= {}; mix[q] = W.time;
  if (W.time > (W.massT ??= 5)) { const L = RXQ.filter(k => W.time - (mix[k] ?? -99) < MIX_T); if (L.length > 2) return critical(e, L, m); }
  if (rxHas(e, 'burn') && rxHas(e, 'poison')) { reacted(e, 'boom'); REACT.boom.go(e, REACT.boom.v[rxLv('boom') - 1], m); return; } // nổ độc thì không cần nghỉ
  if (e.rxT > W.time) return; let b = '', bt = 1e9;
  for (const k of RX_OF[q]) { const x = REACT[k], t = at[k] ?? -99; if (t < bt && W.time - t >= (x.gap || .1) && rxHas(e, x.a, x.two) && rxHas(e, x.b, x.two) && (!x.can || x.can(e))) { b = k; bt = t; } }
  if (!b) return; const x = REACT[b]; at[b] = W.time; if (x.go(e, x.v[rxLv(b) - 1], m + (skyRx(b) && rxRank(b) > 2 ? .3 : 0)) === false) return; e.rxT = W.time + 1.1; reacted(e, b);
}
function critical(e, L, m) { // ba thứ cùng lúc: nổ một vòng lớn ba màu, ai trúng cũng dính cả ba
  W.massT = W.time + MASS_GAP; e.mix = {}; const v = MASS.v[rxLv('mass') - 1], r = 250, H = foesIn(r, e.x, e.y).slice(0, 40); reacted(e, 'mass');
  W.fx.push({ k: 'flash', x: e.x, y: e.y, r: r * .62, t: .2, T: .2 }); L.forEach((q, n) => { const i = n / L.length * 3; ring(e.x, e.y, r * (1 - i * .24), RXC[q], .62 - i * .1); // dính bốn, năm, sáu thứ thì các vòng sít lại
    for (let j = 0; j < 9; j++) { const a = (j + i / 3) / 9 * TAU, l = r * (.86 - i * .2); puff(e.x + Math.cos(a) * l, e.y + Math.sin(a) * l, RXC[q], 2); } W.fx.push({ k: 'star', x: e.x, y: e.y, r: 74 - i * 18, a: n * .7, t: .3, T: .3 }); });
  S.big(); S.crit(); jolt(12); W.punch = Math.max(W.punch, .8); freeze(.07, .3);
  W.massOn = 1; for (const f of H) { f.mix = {}; f.rxT = W.time + .9; rxHit(f, v * ultD() * m, '#fff3a0', 1); for (const q of L) for (let i = q === 'poison' ? 2 : 1; i > 0 && !f.dead; i--) afflict(f, q, 12 * ultD()); } W.massOn = 0; // chỉ dính thôi, phản ứng để đòn sau lo
}

/* ---------- chạy tiếp sau khi phản ứng ---------- */
const TIES = new WeakMap(), tieOf = e => { const o = TIES.get(e); return o && o.t > W.time && !o.q.dead ? o : null; }; // dây trói hai con; thoát ra vào lại thì đứt
function tieHurt(e, d) { const o = tieOf(e); if (!o || o.q.pal || !W.foes.includes(o.q)) return; hurtFoe(o.q, d * o.k * (o.q.f.boss ? .5 : 1), 0, 0, { dot: 1, tie: 1, hb: 1, c: '#f0b0ff' }); }
function fuseOff(e) { // nổ, rồi châm ngòi cho mấy con kế bên
  const n = e.fuseN || 0, m = 1 + W.s.rx; e.fuse = 0; W.fx.push({ k: 'flash', x: e.x, y: e.y, r: 56, t: .13, T: .13 }); ring(e.x, e.y, 82, '#ffb03a', .3); puff(e.x, e.y, '#ffb03a', 6); puff(e.x, e.y, '#8fdcff', 4); S.boom(); jolt(3); const L = foesIn(82, e.x, e.y);
  if (n > 0) foesIn(170, e.x, e.y).filter(f => f !== e && !(f.fuse > 0)).slice(0, n > 1 ? 2 : 1).forEach((f, i, A) => { f.fuse = .5; f.fuseN = Math.floor((n - A.length + (A.length - 1 - i)) / A.length); W.fx.push({ k: 'zap', c: '#ff9a2e', pts: [[e.x, e.y], [f.x, f.y]], x: e.x, y: e.y, t: .16, T: .16 }); });
  for (const f of L) rxHit(f, 12 * ultD() * m, '#ffd08a');
}
function sliceUp(e) { // vỡ thành lát băng
  const n = e.cutN || 5, m = 1 + W.s.rx, a0 = rnd(TAU); e.cutF = 0; puff(e.x, e.y, '#dffaff', 9); ring(e.x, e.y, e.r + 22, '#c8f0ff', .22); if (!quiet('slices', .08)) noise(5200, 1800, .14, .16, 2.5);
  if (W.shots.length < 150) for (let i = 0; i < n; i++) { const a = a0 + i / n * TAU, s = shot({ id: 'icecut', x: e.x, y: e.y, vx: Math.cos(a) * 470, vy: Math.sin(a) * 470, spin: 13, t: .62, r: 15, size: 30, pierce: 2, kb: 0, dmg: 7 * ultD() * m, o: { dot: 1, c: '#c8f0ff' } }); s.hit.add(e); }
  if (!e.dead) rxHit(e, 9 * ultD() * m, '#c8f0ff');
}
const rxDeath = e => { if (e.cutF > 0) sliceUp(e); if (e.fuse > 0) fuseOff(e); }; // chết sớm thì vẫn nổ
function rxPush(e) { // đánh trúng con đang đông cứng: nó trượt đi như hòn bi
  const a = Math.atan2(e.y - W.p.y, e.x - W.p.x); e.sn = e.sq || 3; e.sx = Math.cos(a) * 640; e.sy = Math.sin(a) * 640; e.ice = e.solid = Math.max(e.ice, .9); if (!quiet('slide', .1)) noise(1800, 5200, .25, .12, 2);
}
function rxSlide(e, dt) {
  const v = hyp(e.sx, e.sy), q = Math.exp(-1.1 * dt); e.x += e.sx * dt; e.y += e.sy * dt; e.sx *= q; e.sy *= q; const l = hyp(e.x, e.y); if (l > R - e.r && e.x * e.sx + e.y * e.sy > 0) { const nx = e.x / l, ny = e.y / l, d = 2 * (e.sx * nx + e.sy * ny); e.sx -= d * nx; e.sy -= d * ny; } keep(e, e.r);
  if (W.fx.length < 180 && Math.random() < .5) W.fx.push({ k: 'dot', x: e.x, y: e.y + e.r * .7, vx: rnd(-30, 30), vy: rnd(-20, 20), r: rnd(3, 5), t: .3, c: '#dffaff' });
  for (const f of W.foes) { if (f === e || f.dead || f.down > 0 || f.bowlT > W.time || f.solid > 0 || hyp(f.x - e.x, f.y - e.y) > f.r + e.r) continue; f.bowlT = W.time + .6; const x = f.x - e.x, y = f.y - e.y, d = hyp(x, y) || 1; rxHit(f, 11 * ultD() * (e.sm || 1), '#dffaff'); if (!f.dead && small(f)) { f.kx += x / d * 420; f.ky += y / d * 420; } W.fx.push({ k: 'star', x: f.x, y: f.y, r: 30, a: rnd(TAU), t: .14, T: .14 }); if (!quiet('bowl', .06)) { tone(420, 180, .08, 'square', .05); noise(1600, 500, .08, .16); } if (--e.sn <= 0) break; }
  if (e.sn <= 0 || v < 120) { e.sn = 0; e.solid = 0; e.ice = Math.min(e.ice, .1); puff(e.x, e.y, '#c8f0ff', 9); if (!quiet('shatter', .08)) noise(6400, 2200, .16, .16, 2); rxHit(e, 9 * ultD() * (e.sm || 1), '#dffaff'); }
}
function stepRude(e, dt) { // đánh nhầm đồng bọn
  e.rude -= dt; e.rudeT -= dt; const b = nearest(e.x, e.y, 900, new Set([e])); if (!b) { e.rude = 0; return; } const x = b.x - e.x, y = b.y - e.y, l = hyp(x, y) || 1, v = Math.max(170, e.f.spd * 1.6); if (Math.abs(x) > 5) e.face = Math.sign(x); if (l > e.r + b.r + 2) { e.x += x / l * v * dt; e.y += y / l * v * dt; keep(e, e.r); }
  if (e.rudeT <= 0 && l < e.r + b.r + 12) { e.rudeT = .42; e.pop = .16; rxHit(b, (6 + e.f.dmg * .6) * ultD() * (e.rudeM || 1), '#ffe15a', 0); if (!b.dead && small(b)) { b.kx += x / l * 210; b.ky += y / l * 210; } if (!quiet('brawl', .08)) noise(900, 300, .07, .08, 1.2); }
}
const rxStep = (e, dt) => { // gọi trong stepFoe, trước khi quái tự đi. Trả về true là con này đang bận
  if (e.solid > 0 && (e.solid -= dt) <= 0) e.sn = 0; if (e.sn > 0) { rxSlide(e, dt); return true; } if (e.rude > 0 && !(e.ice > 0)) { stepRude(e, dt); return true; } return false;
};
function stepReact(dt) { // mỗi bước một lần
  if (W.meatT > 0) W.meatT -= dt; if (W.ties?.length) W.ties = W.ties.filter(o => o.t > W.time && !o.a.dead && !o.b.dead); if (W.over) return;
  for (const e of W.foes) { if (e.dead) continue; if (e.cutF > 0 && (e.cutF -= dt) <= 0) sliceUp(e); if (e.fuse > 0 && (e.fuse -= dt) <= 0 && !e.dead) fuseOff(e); }
  for (const q of W.drops) if (q.id === 'steak' && q.t > 9) { q.end = true; puff(q.x, q.y, '#c88a5a', 4); }
}
const rxAs = () => W.meatT > 0 ? (W.meatK || 20) / 100 : 0;
function eatSteak(q) { W.meatT = 4; W.meatK = q.v; S.up(); puff(W.p.x, W.p.y, '#ff8a5a', 8); say(W.p.x, W.p.y - 60, 'Well done!', '#ffb08a', 1); }

/* ---------- vẽ trong trận ---------- */
function drawKnots() { for (const { a, b, t } of W.ties || []) { const u = t - W.time, x = (a.x + b.x) / 2, y = (a.y + b.y) / 2 + 12 + (calm ? 0 : Math.sin(W.time * 9 + a.wob) * 7); cx.globalAlpha = Math.min(1, u * 2); for (const [c, w] of [[INK, 9], ['#e07aff', 5], ['#ffe0ff', 1.5]]) { cx.strokeStyle = c; cx.lineWidth = w; cx.beginPath(); cx.moveTo(a.x, a.y); cx.quadraticCurveTo(x, y, b.x, b.y); cx.stroke(); } put('x_link', 24, x, (y + (a.y + b.y) / 2) / 2); cx.globalAlpha = 1; } }
function drawRx(e, top) { // khối băng, rồi một hàng dấu nhỏ trên đầu
  if (e.solid > 0 || e.cutF > 0) put('iceblock', e.f.size * (e.f.boss ? .9 : 1.12), e.x, e.y, { a: e.f.boss ? .4 : .6 });
  const L = []; if (e.fuse > 0) L.push('x_fuse'); if (e.duck > W.time) L.push('x_duck'); if (e.acid > W.time) L.push('x_acid'); if (e.rude > 0) L.push('x_rude'); if (e.coma > W.time && e.ice > 0) L.push('x_coma'); if (!L.length) return;
  const z = 22, bob = calm ? 0 : Math.sin(W.time * 7 + e.wob) * 2; L.forEach((k, i) => put(k, k === 'x_fuse' ? z + (e.fuse * 9 % 1 > .5 ? 5 : 0) : z, e.x + (i - (L.length - 1) / 2) * (z + 1), top - 13 + bob));
}

/* ---------- shop, bảng chi tiết và bảng ghép trong Book ---------- */
const fxHave = r => { const s = stats(r), h = new Set(arms(r).map(w => WEAPONS[w.id].fx?.[0]).filter(Boolean)); for (const q of ['burn', 'poison', 'stun']) if (s[q] > 0) h.add(q); return h; };
const reactsWith = (q, have) => RX_OF[q].filter(k => have.has(REACT[k].a === q ? REACT[k].b : REACT[k].a)); // q ráp với những gì đang có thì ra phản ứng nào
const newReacts = (id, have) => { const q = WEAPONS[id]?.fx?.[0]; return q && !have.has(q) ? reactsWith(q, have) : []; }; // chỉ kể khi túi đồ chưa có hiệu ứng này
const rxBtn = k => `<button class="rxb ${rxRank(k) ? '' : 'new'}" data-info="rx:${k}" data-k="rx${k}" title="${RXALL[k].name}" aria-label="${RXALL[k].name}${rxRank(k) ? `, level ${rxRank(k)}` : ', not seen yet'}">${img(RXALL[k].ic, 100)}</button>`;
const reactNote = id => { const q = WEAPONS[id].fx?.[0], r = G.run, L = q && r ? reactsWith(q, fxHave(r)) : []; return L.length ? `<div class="rxr"><span>${ic('i_react')}<b>${L.length === 1 ? 'Reaction' : 'Reactions'}</b></span>${L.map(k => rxBtn(k)).join('')}</div>` : ''; };
function reactInfo(k) { // một phản ứng: cặp nào, làm gì, cấp mấy, món nào gây ra được
  const x = RXALL[k], n = rxN(k), lv = rxRank(k), r = G.run, own = new Set(r?.weapons.map(w => w.id) || []), next = RX_AT[lv], cell = q => `<span>${img(RE_IC[q][0], 100)}<small>${RE_IC[q][1]}</small></span>`, guns = q => { const L = [...BASE_GUNS, ...FUSED].filter(w => WEAPONS[w].fx?.[0] === q); return `<p class="rxg">${ic(RE_IC[q][0], RE_IC[q][1])}<span>${L.map(w => `<i class="${own.has(w) ? 'on' : ''}">${ic(w, WEAPONS[w].name)}</i>`).join('')}</span></p>`; };
  const v = x.v.map((n, i) => `<b class="${i === Math.max(1, lv) - 1 ? 'on' : ''}">${n}</b>`).join(' / ');
  return `<div class="ia"><div class="rxi">${img(x.ic, 130)}</div><h2>${x.name}</h2>${k === 'mass' ? `<div class="recipe rxc rx3">${[0, 1, 2].map(() => '<span><em>?</em></span>').join('<i>+</i>')}</div>` : `<div class="recipe rxc">${cell(x.a)}<i>+</i>${cell(x.b)}</div>`}</div><div class="ib"><p class="rxt">${x.t(v)}</p>
    <p class="rxl"><span>${lv ? `Level ${lv}` : 'Not seen yet'}</span>${next ? `<span class="bar"><i style="width:${n / next * 100}%"></i><q>${n}/${next}</q></span>` : ic('i_check', 'Highest level')}</p>${k === 'mass' ? '' : guns(x.a) + guns(x.b)}</div>`;
}
function reactCard(k) {
  const x = RXALL[k], level = rxRank(k), mass = k === 'mass';
  const effects = mass ? [] : [RE_IC[x.a], RE_IC[x.b]];
  const formula = mass ? 'Any 3 different effects' : effects
    .map(([pic, name]) => `<span title="${name}">${img(pic, 44)}<small>${name}</small></span>`).join('<i>+</i>');
  const label = `${x.name}, ${mass ? formula : effects.map(([, name]) => name).join(' + ')}, ${level ? 'level ' + level : 'not seen yet'}`;
  const pips = [1, 2, 3].map(i => `<i class="${i <= level ? 'on' : ''}"></i>`).join('');
  return `<button class="rxcard ${mass ? 'rxmass' : ''} ${level ? '' : 'new'}" data-info="rx:${k}" data-k="rx${k}" aria-label="${label}" aria-haspopup="dialog">
    <span class="rxresult" aria-hidden="true">${img(x.ic, 100)}<span class="rxp">${pips}</span></span>
    <span class="rxcopy"><b>${x.name}</b><span class="rxformula">${formula}</span></span>
  </button>`;
}
function reactHTML() { // xếp theo hiệu ứng đầu tiên để dễ tìm cặp cần ghép
  const pairs = RXQ.flatMap((a, i) => RXQ.slice(i + 1).map(b => pairOf(a, b)));
  const all = Object.keys(RXALL);
  return `<section class="rxtab" aria-labelledby="rx-book-title">
    <h2 id="rx-book-title">Reactions <small>${all.filter(rxRank).length}/${all.length}</small></h2>
    ${reactCard('mass')}
    <div class="rxdeck">${pairs.map(reactCard).join('')}</div>
  </section>`;
}
