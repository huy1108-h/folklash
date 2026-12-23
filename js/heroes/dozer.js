// Hai tướng chót: Rip Van Wrinkle (Mỹ, truyện Rip Van Winkle) đứng yên là ngủ, cả sân chậm theo; Midas Well (vua Midas, Phrygia) quái chạm vào là hoá vàng.
const napSlow = () => W.nap > 0 && !W.over ? 1 - (W.k.napSlow || 0) : 1;
function wakeUp(hit) {
  const p = W.p, k = W.k; if (!(W.nap > 0)) return; const u = clamp(W.nap / k.napMax, 0, 1); W.nap = 0; W.napCd = k.napRest; if (W.over) return; if (!hit) p.inv = Math.max(p.inv, .35);
  const r = (115 + 70 * u) * k.napBig, d = k.napDmg * (.35 + u) * k.napBig * ultD(); ring(p.x, p.y, r, '#ffd23f', .4); ring(p.x, p.y, r * .6, '#fff6dc', .3); for (const e of foesIn(r)) { const l = hyp(e.x - p.x, e.y - p.y) || 1; hurtFoe(e, d, (e.x - p.x) / l * (260 + 260 * u), (e.y - p.y) / l * (260 + 260 * u), { big: 1, c: '#ffe08a' }); }
  if (u > .97) tally('naps'); say(p.x, p.y - 62, hit ? 'Hey!' : u > .97 ? 'What year is it?' : 'Huh?', '#ffd23f', 1); act(p, 'rise', .4); jolt(3 + 4 * u); if (!G.manual) { S.boom(); tone(500, 900, .12, 'square', .04); tone(500, 900, .12, 'square', .04, .14); }
}
function stepNap(dt) {
  const p = W.p, k = W.k; W.nap ||= 0; if (W.over) { W.nap = 0; return; } W.napCd = Math.max(0, (W.napCd || 0) - dt);
  if (!W.nap) { if (p.still >= k.nap && !W.napCd && !W.ult && foesIn(560).length) { W.nap = .001; W.zzT = 0; if (!G.manual) tone(520, 260, .35, 'sine', .05); } return; }
  W.nap += dt; p.reg += k.napHeal * dt; if ((W.zzT -= dt) <= 0) { W.zzT = .55; W.txt.push({ x: p.x + 20 + rnd(0, 14), y: p.y - 44, s: 'Z', c: '#c8d8ff', t: 1, T: 1, big: 1 }); if (k.snore) { ring(p.x, p.y, 150, '#c8d8ff', .4); for (const e of foesIn(150)) { const l = hyp(e.x - p.x, e.y - p.y) || 1; hurtFoe(e, 7 * ultD(), (e.x - p.x) / l * 150, (e.y - p.y) / l * 150, { c: '#c8d8ff' }); } } if (!G.manual) tone(130, 90, .3, 'sawtooth', .02); }
  if (p.moving || W.nap >= k.napMax || W.ult) wakeUp();
}
function drawNap(vw, vh) {
  if (!W.k.nap || W.over) return; const p = W.p, y = p.y + 46, k = W.k;
  if (W.nap > 0) { cx.globalAlpha = Math.min(.26, W.nap * .5); cx.fillStyle = '#141c4a'; cx.fillRect(p.x - vw, p.y - vh, vw * 2, vh * 2); cx.globalAlpha = 1; }
  const u = W.nap > 0 ? W.nap / k.napMax : W.napCd > 0 ? 1 - W.napCd / k.napRest : clamp(p.still / k.nap, 0, 1); cx.fillStyle = INK; cx.fillRect(p.x - 26, y, 52, 8); cx.fillStyle = W.nap > 0 ? '#ffd23f' : W.napCd > 0 ? '#8a90b0' : '#c8d8ff'; cx.fillRect(p.x - 24, y + 2, 48 * clamp(u, 0, 1), 4);
}
/* Midas */
const goldMul = e => e.gold && e.ice > 0 ? 1.3 : e.shine > W.time ? 1.3 : 1;
function gild(e, t) { if (e.dead || e.pal || e.air > 0 || e.down > 0) return false; if (e.f.boss) { e.shine = W.time + t; } else { e.ice = Math.max(e.ice || 0, e.f.elite ? t * .5 : t); e.gold = 1; e.star = 0; e.stone = 0; e.st = 0; } puff(e.x, e.y, '#ffd23f', 7); sparks(e.x, e.y, rnd(TAU), 4, '#fff3a0'); tally('gilds'); if (!G.manual && !quiet('gild', .05)) { tone(1568, 1568, .1, 'triangle', .05); tone(2093, 2093, .2, 'triangle', .05, .06); } return true; }
function touchGold(e) { // chạm vào vua: tốn một lượt, khỏi mất máu
  const p = W.p, k = W.k; W.gilt ??= k.touch; if (!k.touch || !(W.gilt >= 1) || p.inv > 0 || W.over || !gild(e, k.gildT)) return false; W.gilt--; p.inv = .3; act(p, 'song', .25); hurtFoe(e, k.gildDmg * ultD(), 0, 0, { big: 1, c: '#ffe15a' }); say(e.x, e.y - e.r - 12, 'Gold!', '#ffd23f', 1); return true;
}
function stepGold(dt) { const k = W.k; W.gilt ??= k.touch; W.gilt = Math.min(k.touch, W.gilt + dt / k.touchT); }
function goldFall(e) { // tượng vàng vỡ ra ngọc
  if (!(e.gold && e.ice > 0) && !(e.shine > W.time)) return; const w = Math.min(14, G.run.wave); W.drops.push({ id: 'ngoc', x: e.x, y: e.y, v: 1 + w * .1, vx: rnd(-160, 160), vy: rnd(-160, 160), t: 0 }); puff(e.x, e.y, '#ffd23f', 12); ring(e.x, e.y, 60, '#ffe15a', .25);
  if (W.k.rush && !W.over) { let n = 0; for (const q of foesIn(105, e.x, e.y)) if (q !== e && !(q.ice > 0) && n < 2 && gild(q, 1.3)) n++; }
}
function drawGold() { if (!W.k.touch || W.over) return; const p = W.p, n = W.k.touch; for (let i = 0; i < n; i++) { const x = p.x + (i - (n - 1) / 2) * 15, y = p.y + 47, u = clamp((W.gilt ?? n) - i, 0, 1); cx.fillStyle = INK; cx.beginPath(); cx.arc(x, y, 6.5, 0, TAU); cx.fill(); cx.fillStyle = '#ffffff40'; cx.beginPath(); cx.arc(x, y, 4.5, 0, TAU); cx.fill(); cx.fillStyle = u >= 1 ? '#ffd23f' : '#b08a4a'; cx.beginPath(); cx.moveTo(x, y); cx.arc(x, y, 4.5, -Math.PI / 2, -Math.PI / 2 + u * TAU); cx.fill(); } }
Object.assign(ART, {
  pillow: [['#c8d8ff', 'M-42 -22Q-46 -32 -36 -30Q0 -22 36 -30Q46 -32 42 -22Q34 4 42 26Q46 36 36 32Q0 24 -36 32Q-46 36 -42 26Q-34 4 -42 -22Z', 7], ['#ffffff', 'M-34 -22Q0 -14 30 -21Q24 -6 -30 -8Z', 0], ['#5a78c8', 'M-6 -14H24V-7L6 10H24V18H-8V11L10 -6H-6Z', 4]],
  goldhand: [['#ffc93a', 'M-22 44V8L-34 -8Q-38 -18 -28 -18L-18 -6V-38Q-18 -46 -11 -46Q-5 -46 -5 -38V-12V-44Q-5 -52 2 -52Q8 -52 8 -44V-12L10 -38Q11 -46 17 -45Q23 -44 22 -36L20 -10L25 -26Q28 -33 33 -30Q38 -27 36 -20L26 14V44Z', 7], ['#fff0a0', 'M-14 -36V6H-9V-38ZM-1 -42V4H3V-42Z', 0], ['#8a4ad0', 'M-27 34H31V50H-27Z', 5], ['#fffbe0', star(4, 13, 4, 32, -40), 3]],
});
Object.assign(CHARS, {
  rip: { name: 'Rip Van Wrinkle', s: 'Naps, and the world slows down', ic: 'pillow', from: 'America', gun: 'riu', perk: 'Power Nap', desc: 'Stand still for a moment and he falls asleep for up to 3 seconds: enemies move 60% slower and he heals. Waking up blasts everyone near, harder the longer he slept. Then he needs 2.6 seconds before the next nap.', bad: '−6% speed.',
    st: { spd: -.06, hp: 8 }, k: { nap: .4, napMax: 3, napRest: 2.6, napSlow: .6, napHeal: 1.2, napDmg: 36, napBig: 1, snore: 0 }, tal: [
      ['Snore', 'Snoring hurts and pushes everyone near', { k: { snore: 1 } }, 'pillow'], ['Snooze Button', 'Can nap again 1.6 seconds sooner', { k: { napRest: -1.6 } }, 'i_as'], ['Wrong Side of the Bed', 'Waking up hits 50% harder and wider', { k: { napBig: .5 } }, 'i_dmg']] },
  midas: { name: 'Midas Well', s: 'Whoever touches him turns to gold', ic: 'goldhand', from: 'Phrygia', gun: 'chakram', perk: 'Golden Touch', desc: 'An enemy that touches him turns into a gold statue instead of hurting him. Statues take 30% more damage and break into gems. He has 3 touches, each comes back in 4.2 seconds.', bad: '−6 max HP. Hearts turn into gems and do not heal.',
    st: { hp: -6 }, k: { touch: 3, touchT: 4.2, gildT: 2, gildDmg: 10, noHeart: 1, rush: 0 }, tal: [
      ['Gold Rush', 'A breaking statue turns 2 neighbors to gold', { k: { rush: 1 } }, 'ngoc'], ['Heart of Gold', 'Hearts heal him again, and still give gems', { k: { noHeart: 1 } }, 'timmau'], ['Hands Full', '2 more touches', { k: { touch: 2 } }, 'goldhand']] } });
SKIN.rip = '#f0c0a0'; SKIN.midas = '#ffc93a'; STARTERS.rip = ['riu', 'no', 'bumer']; STARTERS.midas = ['chakram', 'cards', 'lao'];
HERO.rip = (p, o) => { // mũ ngủ xanh có quả bông, râu trắng dài tới bụng, áo khoác nâu vá, mắt lim dim
  const K = '#f0c0a0', A = '#7a5238', B = '#f4f0e8', B2 = '#c8c4d0', M = '#4a6ac8', M2 = '#7a98e8'; p.dy = 0; legs(p, o, '#5a6a58', '#4a3a34'); p.dy = o.b; arm(p, 44, 43, A, K);
  p.fill(A, C(20, 38, 32, 36, 44, 38, 48, 58, 33, 60, 16, 58)); p.fill('#c8a05a', P(38, 50, 44, 50, 44, 55, 38, 55)); p.dot('#5a3a28', 38, 49, 41, 49, 44, 49, 45, 52, 38, 56, 41, 56, 44, 56, 37, 53);
  p.fill(K, E(18, 29, 3, 3.6)); p.fill(K, E(46, 29, 3, 3.6)); p.fill(K, E(32, 27, 13.5, 12), { soft: 1 });
  p.fill(B, C(18, 31, 25, 35, 32, 33, 39, 35, 47, 31, 46, 43, 40, 54, 33, 59, 25, 54, 19, 43)); for (const [x, y, h] of [[24, 40, 8], [29, 44, 10], [35, 44, 10], [40, 40, 8], [32, 38, 5]]) p.row(B2, x, y, 1, h); p.fill('#ffffff', C(24, 34, 32, 32, 40, 34, 38, 38, 32, 35, 26, 38));
  face(p, o, { brows: 1, brow: o.blink ? '#8a6a70' : '#e8e4ec', eye: '#4a6a9a', lips: 0, blush: '#f08a72' }); p.dot('#c8807a', 21, 33, 44, 33); p.fill('#e89a80', E(34.5, 33, 2.2, 1.8));
  p.fill(M, C(17, 21, 20, 10, 32, 5, 44, 9, 53, 18, 56, 30, 51, 30, 47, 20)); p.fill(M2, C(22, 14, 30, 8, 36, 9, 28, 14, 24, 18), { line: 0 }); p.fill('#f8f4ff', C(16, 19, 32, 15, 48, 19, 48, 23, 32, 20, 16, 23)); p.fill('#ffe15a', E(54, 32, 3.6)); p.dot('#ffe15a', 34, 11, 42, 13, 48, 19); arm(p, 20, 44, A, K); };
HERO.midas = (p, o) => { // tai lừa thò ra khỏi vương miện, râu đen xoăn, áo tía viền vàng, hai bàn tay vàng
  const K = '#d8a070', A = '#7a3ab0', A2 = '#a868d8', G = '#ffc93a', G2 = '#fff0a0', H = '#2a1a24', L = '#a89a94'; p.dy = 0; legs(p, o, '#5a2a88', G); p.dy = o.b;
  p.fill('#c8303a', C(16, 40, 32, 36, 48, 40, 54, 60, 33, 57, 11, 60)); arm(p, 45, 43, A, G); p.fill(A, C(20, 38, 32, 36, 44, 38, 48, 59, 33, 61, 16, 59)); p.fill(A2, C(23, 40, 28, 39, 25, 56, 20, 56), { line: 0 }); p.row(G, 18, 56, 29, 3).row(G, 20, 49, 25, 2); p.fill(G, E(32.5, 50, 3)); p.dot('#e0402e', 32, 50, 33, 50);
  for (const m of [-1, 1]) { const x = 32.5 + m * 13; p.fill(L, C(x - m * 3, 21, x + m * 3, 10, x + m * 11, 3, x + m * 14, 7, x + m * 10, 18, x + m * 3, 25)); p.fill('#f0b8b0', C(x + m * 2, 19, x + m * 6, 11, x + m * 11, 7, x + m * 10, 12, x + m * 5, 20), { line: 0 }); }
  p.fill(K, E(32, 27, 13.5, 12), { soft: 1 }); p.fill(H, C(18, 27, 21, 33, 27, 34, 32, 33, 38, 34, 44, 33, 47, 27, 47, 37, 41, 44, 33, 47, 24, 44, 18, 37)); for (const [x, y] of [[21, 36], [26, 39], [31, 42], [37, 40], [43, 36], [28, 36], [38, 36]]) p.dot('#5a4454', x, y, x + 1, y); p.row('#a04a3a', 30, 36, 6, 2);
  p.fill(H, C(18, 24, 18, 16, 32, 13, 47, 16, 47, 24, 40, 19, 25, 19)); face(p, o, { brows: 1, brow: H, eye: '#7a4a1a', lips: 0, blush: '#e08a60' });
  p.fill(G, P(18, 18, 16, 5, 23, 11, 27, 3, 32.5, 10, 38, 3, 42, 11, 49, 5, 47, 18)); p.row(G2, 20, 15, 25, 1); p.dot('#e0402e', 32, 13, 33, 13, 32, 14, 33, 14); p.dot('#38c0a0', 24, 14, 41, 14); arm(p, 20, 43, A, G); };
LANDS.rip = { fx: 'fireflies', o: { palette: ['#5a4a1a', '#b08a2a', '#f8d05a', '#fff09a', '#fffbd0', '#ffffff'], grass: ['#1a2030', '#3a3a34', '#6a5230', '#9a6a30', '#c88a3a', '#e8b04a'] }, ink: '#2a2438', draw(L, x, y) { // núi Catskill mùa thu lúc chạng vạng, cây sồi già, thùng rượu và mấy con ky
  L.sky(['#2a2a5a', '#5a4a7a', '#b06a6a', '#f0a868'], 0, y - 6).stars(26, y - 96); L.disc(x + 84, y - 104, 17, '#fff0d0'); L.range(y - 10, hills(46, 30, 4), '#4a4470', '#6a5a80').range(y - 3, hills(28, 18, 7), '#8a4a48', '#b8684a').range(y, hills(13, 10, 11), '#a85a30', '#d8883a');
  const X = x - 62; L.fill('#5a3a2c', C(X - 13, y + 2, X - 8, y - 34, X - 24, y - 66, X - 16, y - 70, X, y - 46, X + 14, y - 74, X + 22, y - 70, X + 9, y - 34, X + 16, y + 2)); L.fill('#3a2420', E(X + 1, y - 24, 4, 6), { line: 0 }); for (const [i, j, r, c] of [[-34, -76, 22, '#c8582a'], [30, -82, 24, '#d8782a'], [-2, -102, 28, '#e8983a'], [-18, -92, 16, '#f0b04a'], [16, -108, 13, '#f8c86a']]) L.fill(c, E(X + i, y + j, r, r * .78));
  const Q = x + 62; L.fill('#8a5a34', C(Q - 17, y, Q - 21, y - 15, Q - 16, y - 32, Q + 16, y - 32, Q + 21, y - 15, Q + 17, y)); for (const h of [-27, -9]) L.row('#5a6070', Q - 20, y + h, 41, 4); L.row('#b8804a', Q - 10, y - 21, 3, 10).row('#b8804a', Q + 6, y - 21, 3, 10); for (const [i, h] of [[30, 0], [40, 0], [35, 3]]) { L.fill('#f4ecdc', C(Q + i - 4, y + h, Q + i - 5, y - 9 + h, Q + i - 2, y - 17 + h, Q + i, y - 23 + h, Q + i + 2, y - 17 + h, Q + i + 5, y - 9 + h, Q + i + 4, y + h)); L.row('#d8483a', Q + i - 2, y - 17 + h, 5, 2); }
  L.ground(y, '#8a5a30', '#e8a848', ['#6a4428', '#b87838', '#f8c868']); } };
LANDS.midas = { fx: 'stars', o: {}, ink: '#4a1f3a', draw(L, x, y) { // cung điện Phrygia lúc hoàng hôn: cột tía, cây vàng, sông cát vàng Pactolus
  L.sky(['#5a2a6a', '#a84a6a', '#f0884a', '#ffd070'], 0, y - 6); L.disc(x, y - 58, 42, '#ffe89a', .5); L.disc(x, y - 58, 35, '#fff6c8'); L.range(y - 6, hills(30, 22, 5), '#8a3a68', '#b85a68').range(y - 1, hills(15, 12, 9), '#a8503a', '#d87a4a');
  for (const s of [-1, 1]) for (const [d, h] of [[62, 84], [96, 98]]) { const X = x + s * d; L.fill('#f0dcc0', P(X - 8, y, X - 7, y - h, X + 7, y - h, X + 8, y)); for (const q of [-4, 0, 4]) L.row('#c8a888', X + q, y - h + 3, 1, h - 6); L.fill('#ffc93a', P(X - 13, y - h, X - 11, y - h - 7, X + 11, y - h - 7, X + 13, y - h)); L.fill('#ffc93a', P(X - 12, y, X - 11, y - 6, X + 11, y - 6, X + 12, y)); }
  for (const s of [-1, 1]) { L.fill('#7a3ab0', P(x + s * 48, y - 110, x + s * 112, y - 122, x + s * 112, y - 107, x + s * 48, y - 95)); L.row('#ffc93a', Math.min(x + s * 50, x + s * 110), y - 104, 60, 2); }
  const T = x - 30; L.fill('#d89a2a', C(T - 5, y, T - 3, y - 26, T + 3, y - 26, T + 5, y)); for (const [i, j, r] of [[-12, -34, 11], [12, -36, 11], [0, -46, 13]]) L.fill('#ffc93a', E(T + i, y + j, r, r * .85)); for (const [i, j] of [[-12, -36], [2, -50], [12, -40], [-2, -38]]) L.row('#fff6c8', T + i, y + j, 3, 2);
  for (const [i, n] of [[34, 5], [44, 3], [27, 2]]) for (let h = 0; h < n; h++) { L.row(INK, x + i - 6, y - 5 - h * 4, 13, 5); L.row('#ffc93a', x + i - 5, y - 4 - h * 4, 11, 3); L.row('#fff0a0', x + i - 4, y - 4 - h * 4, 4, 1); }
  L.ground(y, '#d8923a', '#ffe07a', ['#b06a2a', '#f0b04a', '#fff0a8']); } };
