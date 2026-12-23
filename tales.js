// Đợt 91: năm luật lạ mới (dùng cho cả Daily Tale) và năm Tall Tales nối tiếp
Object.assign(TWISTS, {
  spot: { name: 'Center Stage', s: 'You hit twice as hard in the spotlight', ic: 'tw_spot', good: 1 },
  rain: { name: 'Gem Shower', s: 'Gems fall from the sky', ic: 'tw_rain', good: 1 },
  hungry: { name: 'Hungry Ghosts', s: 'You lose 1 HP every 2 seconds. Kills give 1 back', ic: 'tw_bowl' },
  ring: { name: 'Shrinking Stage', s: 'The safe ring closes in. Stay inside', ic: 'tw_ring' },
  mirror: { name: 'Mirror World', s: 'Your controls are reversed', ic: 'tw_mirror', tall: 1 },
});
Object.assign(ART, {
  tw_spot: [['#fff2a0', 'M-10 -30L14 -36L44 34Q8 52 -36 40Z', 0], ['#ffffff', 'M-4 -26L10 -30L26 32Q6 42 -16 36Z', 0], ['#4a4468', 'M-22 -48L14 -52L20 -26L-14 -20Z', 6], ['#ffd23f', 'M-14 -22L20 -28L22 -20L-12 -14Z', 4], ['#ffc94d', 'M4 10L9 22L22 23L12 31L16 44L4 37L-8 44L-4 31L-14 23L-1 22Z', 4]],
  tw_rain: [['#e8f2ff', 'M-34 -8Q-48 -10 -44 -26Q-38 -38 -24 -34Q-14 -50 4 -46Q20 -44 22 -32Q42 -34 44 -18Q44 -6 30 -6Z', 7], ['#4fe0a0', 'M-24 6L-14 14L-24 30L-34 14Z', 5], ['#4fe0a0', 'M4 14L15 23L4 42L-7 23Z', 5], ['#4fe0a0', 'M30 4L39 12L30 26L21 12Z', 5], ['#d8ffe8', 'M4 18L9 23L2 27L-2 23ZM-24 10L-20 14L-26 17L-29 14Z', 0]],
  tw_bowl: [['#c8f0e8', 'M-20 -8Q-34 -28 -16 -44Q-20 -28 -6 -20Q-12 -40 8 -48Q0 -30 14 -20Q14 -34 26 -38Q34 -20 18 -8Z', 6], ['#ffffff', 'M-34 -6Q0 -20 34 -6Z', 5], ['#d8322a', 'M-42 -6H42Q40 30 16 38H-16Q-40 30 -42 -6Z', 7], ['#ffc94d', 'M-38 4H38L36 12H-36Z', 0], [INK, el(-10, -30, 3.5), 0], [INK, el(4, -30, 3.5), 0]],
  tw_ring: [['#5a2a6a', el(0, 0, 46), 6], ['#ffe9c0', el(0, 0, 26), 6], [N, 'M0 -44V-32M0 44V32M-44 0H-32M44 0H32', 7, '#ffd23f'], ['#e8315a', 'M-10 -4L0 -14L10 -4V12H-10Z', 5]],
  tw_mirror: [['#c89a3a', el(0, -8, 32, 38), 7], ['#bfe8ff', el(0, -8, 23, 29), 5], ['#ffffff', 'M-12 -22L-2 -32L4 -30L-14 -10Z', 0], ['#c89a3a', 'M-7 28H7V48H-7Z', 6], [N, 'M-12 -2H12M-12 -2L-5 -9M-12 -2L-5 5', 6, '#e8315a']],
});
TALL.push(
  { name: 'Through the Looking Glass', char: 'gorgon', map: 'court', from: 2, n: 3, guns: ['guong2', 'dan2', 'chakram1'], tw: ['mirror'], cash: 50, coin: 140 },
  { name: 'Hungry Ghost Month', char: 'cuoi', map: 'market', from: 3, n: 3, guns: ['riu2', 'den2', 'phao2', 'nonla1'], tw: ['hungry', 'rush'], cash: 50, tal: [0], coin: 150 },
  { name: 'The Show Must Go On', char: 'pino', map: 'vault', from: 4, n: 3, guns: ['phitieu2', 'cards2', 'bumer2', 'katana2'], tw: ['spot', 'glass'], cash: 60, tal: [0], coin: 160 },
  { name: 'Uphill Both Ways', char: 'sisy', map: 'fjord', from: 4, n: 3, guns: ['bua3', 'riu2', 'bola2', 'no2'], tw: ['ring', 'rush'], cash: 50, tal: [0], coin: 180 },
  { name: 'Off With Everyone’s Head', char: 'midas', map: 'court', from: 8, n: 1, guns: ['chakram4', 'dan3', 'cards3', 'dieu3', 'katana3'], tw: ['ring', 'glass'], cash: 320, tal: [0, 1], sk: { bolt: 2, guard: 3, stone: 1 }, coin: 250 },
);
/* ---------- luật trong trận ---------- */
const spotAt = (t = W.time) => ({ x: Math.sin(t * .31) * R * .5, y: Math.sin(t * .23 + 1.3) * R * .46, r: 165 }), lit = () => { if (!hasTwist('spot')) return false; const q = spotAt(); return hyp(W.p.x - q.x, W.p.y - q.y) < q.r; };
const ringR = () => R * (1 - .58 * clamp(W.boss ? W.time / 45 : W.time / Math.max(8, W.time + W.t - 4), 0, 1));
function stepTales(dt) {
  if (!G.run.tw || W.over) return; const p = W.p;
  if (hasTwist('hungry') && (W.hungT = (W.hungT ?? 2) - dt) <= 0) { W.hungT = 2; if (p.hp > 1) { p.hp--; say(p.x, p.y - 44, '−1', '#c8f0e8', 0); } }
  if (hasTwist('rain') && !W.boss && (W.rainT = (W.rainT ?? 1) - dt) <= 0) { W.rainT = 2.4; const a = rnd(TAU), l = rnd(90, 330), q = { x: p.x + Math.cos(a) * l, y: p.y + Math.sin(a) * l }; keep(q, 40); W.drops.push({ id: 'ngoc', x: q.x, y: q.y, v: 1, vx: 0, vy: 0, t: 0 }); ring(q.x, q.y, 26, '#8fffc8', .4); puff(q.x, q.y - 20, '#d8ffe8', 4); }
  if (hasTwist('ring') && hyp(p.x, p.y) > ringR()) hurtMe(5 + G.run.wave * 1.2, ['tw_ring', 'Shrinking Stage']);
  if (hasTwist('spot')) { const on = lit(); if (on && !W.star1 && !quiet('spot', 2)) say(p.x, p.y - 58, 'Showtime!', '#fff2a0', 1); W.star1 = on; }
}
const talesFall = e => { if (hasTwist('hungry') && !W.over && !e.pal && W.p.hp < W.s.hp && !W.s.dry) W.p.hp = Math.min(W.s.hp, W.p.hp + 1); };
function drawTales() {
  if (!G.run.tw) return;
  if (hasTwist('spot')) { const q = spotAt(), on = lit(); cx.fillStyle = '#fff2a0'; cx.globalAlpha = on ? .42 : .26; cx.beginPath(); cx.arc(q.x, q.y, q.r, 0, TAU); cx.fill(); cx.globalAlpha = .3; cx.fillStyle = '#ffffff'; cx.beginPath(); cx.arc(q.x, q.y, q.r * .72, 0, TAU); cx.fill(); cx.globalAlpha = 1; cx.strokeStyle = on ? '#ffd23f' : '#fff8d8'; cx.lineWidth = on ? 7 : 4; cx.beginPath(); cx.arc(q.x, q.y, q.r, 0, TAU); cx.stroke(); }
  if (hasTwist('ring')) { const r = ringR(); cx.fillStyle = '#4a0f3a'; cx.globalAlpha = .5; cx.beginPath(); cx.arc(0, 0, R + 60, 0, TAU); cx.arc(0, 0, r, 0, TAU, true); cx.fill(); cx.globalAlpha = 1; cx.strokeStyle = '#ff5a8a'; cx.lineWidth = 8; cx.beginPath(); cx.arc(0, 0, r, 0, TAU); cx.stroke(); cx.strokeStyle = '#ffe9c0'; cx.lineWidth = 3; cx.setLineDash([22, 16]); cx.lineDashOffset = calm ? 0 : W.time * 30; cx.beginPath(); cx.arc(0, 0, r - 7, 0, TAU); cx.stroke(); cx.setLineDash([]); }
}
