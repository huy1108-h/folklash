// Stupid Cupid (La Mã): bịt mắt bắn tên, hai con quái dính tên thì chạy lại ôm nhau. Đánh một con là con kia cũng đau, một con gục thì con kia vỡ tim.
// Mỗi đôi là một con số e.hb (cùng số là cùng đôi), nên lưu giữa trận được. e.hbT là đang mê nhau, quên đánh.
// W.hearts = { n: số đôi đã ghép, A: mũi tên đang bay (chỉ để nhìn), B: trái tim vỡ đang rơi }
const HB_REACH = 440, HB_NEXT = 380, hbNew = () => ({ n: 0, A: [], B: [] });
const canLove = e => !e.dead && !e.hb && !e.pup && !(e.down > 0) && !e.f.prize && !e.f.vip && !e.f.egg, hbMates = e => W.foes.filter(q => q !== e && q.hb === e.hb && !q.dead);
const hbShare = () => Math.min(1, W.k.share + (W.ult?.wed ? .3 : 0)), hbBig = e => e.f.boss || e.f.champ;
function hbTie(L, t) { // buộc mấy con này thành một đôi
  const q = W.hearts ||= hbNew(), id = ++q.n; tally('couples'); for (const e of L) { e.hb = id; if (!hbBig(e)) e.hbT = t * (e.f.elite ? .5 : 1); } return id;
}
function hbPick(n, from = null) { // chọn ai: trùm trước, không thì con gần nhất, rồi mấy con độc thân gần nó
  const L = foesIn(HB_REACH * Math.min(1.4, W.s.range)).filter(canLove), a = from || L.find(hbBig) || L[0]; if (!a) return null;
  const M = foesIn(HB_NEXT, a.x, a.y).filter(e => e !== a && canLove(e)).slice(0, n - 1); return M.length ? [a, ...M] : null;
}
function stepHearts(dt) {
  const p = W.p, k = W.k; if (!W.hearts) { W.hearts = hbNew(); W.perkT = Math.min(W.perkT, .7); } const q = W.hearts; for (const L of [q.A, q.B]) for (const o of L) o.t -= dt; q.A = q.A.filter(o => o.t > 0); q.B = q.B.filter(o => o.t > 0); if (W.over || W.perkT > 0 || W.ult?.wed) return;
  const L = hbPick(k.trio ? 3 : 2); if (!L) { W.perkT = .25; return; } W.perkT = k.heart; hbTie(L, k.crush); q.A.push({ P: [[p.x, p.y - 8], ...L.map(e => [e.x, e.y])].map(o => o.map(Math.round)), t: .34, T: .34 });
  if (Math.abs(L[0].x - p.x) > 6) p.face = Math.sign(L[0].x - p.x); act(p, 'iai', .22); if (!quiet('love', .1)) { tone(520, 1040, .1, 'triangle', .08); tone(1320, 1760, .22, 'sine', .06, .1); }
}
function hbWalk(e, dt) { // chạy lại chỗ người thương, quên cả việc đánh nhau
  const q = hbMates(e).sort((a, b) => hyp(a.x - e.x, a.y - e.y) - hyp(b.x - e.x, b.y - e.y))[0]; e.hbT -= dt; if (!q) { e.hbT = 0; return false; }
  const dx = q.x - e.x, dy = q.y - e.y, l = hyp(dx, dy) || 1; if (Math.abs(dx) > 4) e.face = Math.sign(dx); if (l < e.r + q.r + 3) { if (!e.kiss) { e.kiss = 1; if (e.wob > q.wob) say((e.x + q.x) / 2, (e.y + q.y) / 2 - 30, '♥', '#ff8fb8', 1); } return true; }
  let mx = dx / l, my = dy / l; if (W.walls) [mx, my] = viaGate(e, q, mx, my, mx, my); const v = clamp(e.f.spd * 1.5, 130, 240) * (e.slow > 0 ? .65 : 1) * dt; e.x += mx * v; e.y += my * v; keep(e, e.r); return true;
}
function hbHurt(e, d) { const hit = Math.min(d, e.hp + d) * hbShare(); if (hit > 0) for (const q of hbMates(e)) hurtFoe(q, hit * (q.f.boss ? .7 : 1), 0, 0, { dot: 1, hb: 1, tie: 1, c: '#ff9ac0' }); } // e.hp đã trừ d rồi. Đau lây chỉ lây một lần: cả hb lẫn tie đều chặn, không thì hai con vừa yêu vừa bị buộc sẽ dội qua dội lại mãi
function hbKill(e) { // người thương vừa gục
  const L = hbMates(e), k = W.k; if (W.over || !L.length) return; const single = L.length === 1; let n = 0; if (!quiet('broke', .07)) { tone(660, 220, .2, 'triangle', .08); noise(1800, 500, .1, .1, 2); }
  for (const q of L) {
    if (single) { q.hb = 0; q.hbT = 0; q.kiss = 0; } tally('broke'); if (W.hearts.B.length < 14) W.hearts.B.push({ x: Math.round(q.x), y: Math.round(q.y - q.r), t: .7 });
    hurtFoe(q, k.grief * (hbBig(q) ? e.hp0 : q.hp0) + 5 * ultD(), 0, 0, { dot: 1, hb: 1, big: 1, c: '#ff5a8a' }); if (!q.dead) afflict(q, 'slow');
    if (k.heartboom && !n++) { ring(q.x, q.y, 104, '#ff7aa8', .32); puff(q.x, q.y, '#ff9ac0', 8); for (const f of foesIn(104, q.x, q.y)) if (f !== q) hurtFoe(f, 15 * ultD(), 0, 0, { dot: 1, hb: 1, c: '#ff9ac0' }); }
    if (single && k.fish && !q.dead) { const m = hbPick(2, q); if (m) { hbTie(m, k.crush * .6); W.hearts.A.push({ P: m.map(o => [Math.round(o.x), Math.round(o.y)]), t: .3, T: .3 }); } }
  }
}
function drawHeartsLow() { // sợi dây hồng giữa hai con, tim chạy qua chạy lại
  const q = W.hearts; if (!q) return; const D = {}; for (const e of W.foes) if (e.hb && !e.dead && !(e.down > 0)) (D[e.hb] ||= []).push(e); cx.lineCap = 'round';
  for (const id in D) { const L = D[id]; if (L.length < 2) continue; for (let i = 0; i < (L.length > 2 ? 3 : 1); i++) {
    const a = L[i], b = L[(i + 1) % L.length], l = hyp(a.x - b.x, a.y - b.y) || 1, s = calm ? 8 : Math.sin(W.time * 5 + +id) * 10, mx = (a.x + b.x) / 2 - (b.y - a.y) / l * s, my = (a.y + b.y) / 2 + (b.x - a.x) / l * s + Math.min(30, l * .1);
    for (const [c, w] of [['#7a1f4a', 7], ['#ff7aa8', 4]]) { cx.strokeStyle = c; cx.lineWidth = w; cx.beginPath(); cx.moveTo(a.x, a.y); cx.quadraticCurveTo(mx, my, b.x, b.y); cx.stroke(); }
    if (l > 70) { const u = calm ? .5 : (W.time * .7 + id * .3) % 1, v = 1 - u; put('heartlet', 20, v * v * a.x + 2 * u * v * mx + u * u * b.x, v * v * a.y + 2 * u * v * my + u * u * b.y); }
  } }
}
function drawHearts() {
  const q = W.hearts; if (!q) return; for (const e of W.foes) if (e.hb && !e.dead && !(e.down > 0) && (e.hbT > 0 || hbBig(e))) put('heartlet', e.f.boss ? 34 : 20, e.x + (e.f.boss ? 0 : 11), e.y - e.f.size * .5 - (calm ? 4 : 4 + Math.abs(Math.sin(W.time * 7 + e.wob)) * 6));
  for (const o of q.A) { const u = 1 - o.t / o.T, n = o.P.length - 1, i = Math.min(n - 1, Math.floor(u * n)), v = u * n - i, [a, b] = [o.P[i], o.P[i + 1]], A = Math.atan2(b[1] - a[1], b[0] - a[0]), x = a[0] + (b[0] - a[0]) * v, y = a[1] + (b[1] - a[1]) * v; cx.globalAlpha = .7; cx.strokeStyle = '#ffd0e0'; cx.lineWidth = 6; cx.beginPath(); cx.moveTo(...a); cx.lineTo(x, y); cx.stroke(); cx.globalAlpha = 1; put('lovearrow', 46, x, y, { rot: A }); }
  for (const o of q.B) { const u = 1 - o.t / .7; for (const s of [-1, 1]) put('heartbit', 26, o.x + s * (4 + u * 16), o.y - 14 - Math.sin(u * 2.6) * 16, { flip: s, rot: s * u * 1.1, a: Math.min(1, o.t * 3) }); }
}
function goodHearts(h) { return !!h && Number.isFinite(h.n) && Array.isArray(h.A) && Array.isArray(h.B) && h.A.every(o => Array.isArray(o?.P) && o.P.length > 1 && o.P.every(v => Array.isArray(v) && v.every(Number.isFinite)) && o.t > 0 && o.T > 0) && h.B.every(o => [o?.x, o?.y, o?.t].every(Number.isFinite)); }

Object.assign(ART, {
  heartlet: [['#ff5a8a', 'M0 42C-54 6 -46 -40 -20 -40C-8 -40 0 -30 0 -22C0 -30 8 -40 20 -40C46 -40 54 6 0 42Z', 9], ['#ffb8d0', 'M-28 -18C-28 -28 -18 -32 -12 -28C-20 -24 -24 -16 -24 -8Z', 0]],
  heartbit: [['#ff5a8a', 'M2 42C-54 6 -46 -40 -20 -40C-8 -40 0 -30 0 -22L-8 -8L6 4L-6 18Z', 9], ['#ffb8d0', 'M-30 -14C-30 -26 -20 -31 -14 -28C-22 -22 -26 -14 -25 -4Z', 0]],
  lovearrow: [[N, 'M-34 0H22', 9], [N, 'M-34 0H22', 4, '#e8c48a'], ['#fff3da', 'M-48 -13L-26 -13L-18 0L-26 13L-48 13L-40 0Z', 5], ['#ff5a8a', 'M50 0C30 26 8 22 10 8C10 3 14 0 18 0C14 0 10 -3 10 -8C8 -22 30 -26 50 0Z', 6], ['#ffb8d0', 'M20 -10C24 -13 30 -11 34 -8Z', 0]],
  lovebell: [[N, 'M0 -34V-46', 7, '#c8862a'], ['#ff7aa8', 'M0 -38C-22 -54 -40 -44 -34 -32C-30 -26 -14 -30 0 -36C14 -30 30 -26 34 -32C40 -44 22 -54 0 -38Z', 5], ['#ffc83a', 'M-34 24C-26 14 -28 -30 0 -32C28 -30 26 14 34 24Z', 7], ['#fff0b0', 'M-16 14C-15 -4 -14 -20 -4 -25C-8 -14 -8 2 -8 14Z', 0], ['#e89a1a', 'M-40 22H40V32H-40Z', 6], ['#8a5a1a', el(0, 38, 8), 5], ['#ff5a8a', 'M4 10C-10 0 -8 -12 -1 -11C2 -11 4 -8 4 -6C4 -8 6 -11 9 -11C16 -12 18 0 4 10Z', 4]],
  trio: [['#ff5a8a', 'M0 0C-28 -18 -24 -44 -10 -44C-4 -44 0 -38 0 -34C0 -38 4 -44 10 -44C24 -44 28 -18 0 0Z', 6], ['#ff8a4a', 'M-26 44C-54 26 -50 0 -36 0C-30 0 -26 6 -26 10C-26 6 -22 0 -16 0C-2 0 2 26 -26 44Z', 6], ['#b06af0', 'M26 44C-2 26 2 0 16 0C22 0 26 6 26 10C26 6 30 0 36 0C50 0 54 26 26 44Z', 6]],
  heartbreak: [['#ff5a8a', 'M-4 44C-58 8 -48 -40 -22 -40C-12 -40 -4 -32 -2 -24L-12 -8L2 4L-10 20Z', 7], ['#ff5a8a', 'M8 42C58 6 48 -40 24 -40C14 -40 8 -34 6 -28L-2 -10L12 2L2 20Z', 7], ['#ffb8d0', 'M-32 -14C-32 -26 -22 -31 -16 -28C-24 -22 -28 -14 -27 -4Z', 0], ['#ffe15a', 'M-2 -50L4 -42L12 -48L8 -38L18 -36L8 -32', 0]],
  vows: [[N, 'M-16 8m-24 0a24 24 0 1 0 48 0a24 24 0 1 0 -48 0', 16], [N, 'M-16 8m-24 0a24 24 0 1 0 48 0a24 24 0 1 0 -48 0', 8, '#ffc83a'], [N, 'M18 14m-24 0a24 24 0 1 0 48 0a24 24 0 1 0 -48 0', 16], [N, 'M18 14m-24 0a24 24 0 1 0 48 0a24 24 0 1 0 -48 0', 8, '#fff0b0'], ['#8fe0ff', 'M-28 -34L-16 -46L-4 -34L-16 -18Z', 5], ['#ffffff', 'M-22 -34L-16 -40L-13 -34Z', 0]],
});
Object.assign(CHARS, { cupid: { name: 'Stupid Cupid', s: 'Makes monsters fall for each other', ic: 'lovearrow', from: 'Ancient Rome', gun: 'no', perk: 'Mutual Feelings', desc: 'Every 2.6 seconds he shoots two monsters that fall in love. They forget about you and run to each other. Hurt one and the other takes half of it. When one dies, heartbreak costs the other 40% of its max HP. A boss can fall for anyone.', bad: '−12% weapon damage.',
  st: { dmg: -.12, range: .05 }, k: { heart: 2.6, share: .5, grief: .4, crush: 1.6, trio: 0, heartboom: 0, fish: 0 }, tal: [
    ['Love Triangle', 'Every arrow hits three monsters', { k: { trio: 1 } }, 'trio'], ['Heartbreaker', 'Every broken heart explodes', { k: { heartboom: 1 } }, 'heartbreak'], ['Till Death', 'Lovers share 85% of the pain', { k: { share: .35 } }, 'vows']] } });
SKIN.cupid = '#f2b890'; STARTERS.cupid = ['no', 'dan', 'cards'];
ULTS.cupid = { pre: [['lovebell', 92]], wed: 1, name: 'Bell of the Ball', s: 'At every bell, all monsters swap partners', ic: 'lovebell', T: 4, on(q) { q.wed = 1; q.tick = .15; S.big(); act(W.p, 'song', .7); }, step(q, dt) {
  const p = W.p; p.inv = Math.max(p.inv, .1); q.ding = Math.max(0, (q.ding || 0) - dt); if (!tickUlt(q, dt, .92)) return; q.ding = .7; jolt(5); ring(p.x, p.y, 560, '#ff8fb8', .5); ring(p.x, p.y, 300, '#ffe0ea', .4); if (!G.manual) for (const [f, t] of [[1046, 0], [1568, .02], [2093, .04]]) tone(f, f * .99, .7, 'sine', .08, t);
  const L = foesIn(640), h = W.hearts ||= hbNew(); for (const e of L) { if (e.hb && h.B.length < 14) h.B.push({ x: Math.round(e.x), y: Math.round(e.y - e.r), t: .7 }); e.hb = 0; e.kiss = 0; } // chia tay trước, rồi mới đau: khỏi dây qua nhau
  for (const e of L) hurtFoe(e, (e.f.boss ? 40 : 17) * ultD(), 0, 0, { dot: 1, big: 1, c: '#ff8fb8' }); const M = L.filter(canLove), big = M.find(hbBig); if (big) M.unshift(M.splice(M.indexOf(big), 1)[0]);
  while (M.length > 1) { const a = M.shift(), i = Math.floor(rnd(Math.min(4, M.length))); hbTie([a, ...M.splice(i, 1)], 1); } },
  off() { ring(W.p.x, W.p.y, 420, '#ff8fb8', .5); }, draw(q) { const p = W.p, a = calm ? 0 : Math.sin((.7 - (q.ding || 0)) * 16) * (q.ding || 0) * .9; put('lovebell', 92, p.x, p.y - 96, { rot: a }); for (let i = 0; i < 7; i++) { const b = i / 7 * TAU + (calm ? 0 : W.time * 1.6); put('heartlet', 22, p.x + Math.cos(b) * 74, p.y - 4 + Math.sin(b) * 46); } } };
HERO.cupid = (p, o) => { // ông thần tình yêu đứng tuổi: bụng phệ, râu lún phún, tóc xoăn vàng, băng đỏ bịt một mắt, khăn trắng vắt vai, cánh tí hon
  const K = '#f2b890', K2 = '#d8946c', T = '#fffaf0', T2 = '#d8d0e4', G = '#ffc83a', G2 = '#e89a2a', R = '#e0305a', f = o.step == null ? 0 : [0, -2, 0, 2][o.step]; p.fill(T, C(18, 38, 8, 26 + f, 2, 28 + f, 3, 37 + f, 7, 42, 17, 46)); p.fill(T, C(46, 38, 55, 26 + f, 62, 28 + f, 61, 37 + f, 57, 42, 47, 46)); p.dot(T2, 7, 34 + f, 8, 37, 11, 38, 57, 34 + f, 56, 37, 53, 38);
  legs(p, o, K, '#a8683a'); p.dy = o.b; p.dot('#a8683a', 25, 53, 27, 53, 29, 53, 36, 53, 38, 53, 40, 53); arm(p, 47, 42, K, K); p.fill(K, C(19, 38, 32, 35, 45, 38, 49, 48, 45, 56, 32, 58, 19, 56, 15, 48), { soft: 1 }); p.fill(T, C(15, 47, 24, 44, 40, 43, 49, 47, 50, 57, 32, 60, 14, 57)); p.fill(T, C(20, 37, 27, 36, 41, 45, 46, 49, 38, 50, 25, 45)); p.dot(T2, 20, 52, 20, 53, 21, 55, 28, 52, 28, 54, 29, 56, 37, 52, 37, 54, 38, 56, 44, 52, 44, 54, 27, 40, 30, 42, 33, 44); p.row(G, 15, 48, 35, 2); p.fill(G, E(24, 38, 2.8)); p.dot('#fff0b0', 23, 37); p.dot(K2, 36, 40, 38, 41, 40, 40, 39, 42);
  p.fill(K, E(17, 29, 3.2, 3.8)); p.fill(K, C(18, 26, 21, 17, 32, 15, 43, 17, 46, 26, 46, 34, 40, 40, 32, 41, 24, 40, 18, 34), { soft: 1 }); face(p, o, { eye: '#3a78c8', brow: G2, lips: 0, blush: '#ff7a8a' }); for (const [x, y] of [[23, 36], [25, 38], [27, 39], [30, 40], [34, 40], [37, 39], [40, 38], [42, 36], [28, 37], [39, 36], [32, 39]]) p.dot('#c89070', x, y); p.fill('#8a2a34', C(30, 35, 39, 34, 37, 38, 32, 38), { line: 0 }); p.row('#ffffff', 32, 35, 5, 1);
  p.fill(R, P(16, 25, 47, 21, 47, 25, 34, 28, 33, 31, 26, 32, 17, 30)); p.row('#ff7a94', 19, 26, 12); p.fill(R, C(16, 26, 8, 23, 5, 27, 9, 29)); p.fill(R, C(16, 28, 9, 31, 8, 36, 13, 33));
  const curls = [[18, 20, 5], [21, 13, 6], [29, 8, 6.4], [38, 9, 6], [44, 14, 5.4], [47, 21, 3.8], [27, 16, 4.6], [36, 16, 4.6]]; for (const [x, y, r] of curls) p.fill(G, E(x, y, r)); for (const [x, y, r] of curls) p.fill(G, E(x, y, r - .6), { line: 0 }); // tóc: viền một lượt rồi tô đè, để chỉ còn viền ngoài
  for (const [x, y] of [[17, 18], [22, 12], [29, 7], [38, 8], [44, 13], [28, 15], [36, 15]]) p.dot(G2, x + 2, y + 1, x + 2, y + 2, x + 1, y + 3, x, y + 3, x - 1, y + 2).dot('#fff0a0', x - 2, y - 2, x - 1, y - 3); p.fill('#5fae4a', C(38, 6, 45, 3, 46, 8)); p.fill('#5fae4a', C(24, 7, 19, 3, 17, 8));
  arm(p, 17, 43, K, K); p.fill('#a8683a', C(12, 39, 8, 44, 8, 54, 12, 59, 14, 57, 11, 53, 11, 45, 14, 41)); p.dot('#ffe0ea', 14, 42, 14, 45, 14, 48, 14, 51, 14, 54); };
LANDS.cupid = { fx: 'leaves', o: { palette: ['#ff8fb8', '#ffb8d0', '#ffe0ea', '#ff5a8a', '#fff6f0'] }, ink: '#6a2a5a', draw(L, x, y) { // La Mã lúc chiều hồng: đấu trường cổ, hàng thông tán dù, vòm cột quấn hoa hồng, đài phun nước hình trái tim
  L.sky(['#8a6ad8', '#e88ac8', '#ffb8a8', '#ffe0b0'], 0, y - 6).sun(x + 62, y - 70, 17, '#fff6d8', '#ffc8a0'); L.range(y - 10, hills(16, 34, 8), '#c878a8', '#e8a0c0');
  { const X = x - 4, W1 = 74; for (let f = 0; f < 3; f++) { const yy = y - 12 - f * 17, l = f < 2 ? -W1 : -W1, r = f === 0 ? W1 : f === 1 ? W1 - 14 : 10; L.fill(f % 2 ? '#e8c098' : '#f0cca4', P(X + l, yy, X + l, yy - 17, X + r, yy - 17 + (f === 2 ? 3 : 0), X + r, yy)); L.row('#c8946c', X + l, yy - 16, r - l, 2); for (let i = l + 6; i < r - 7; i += 13) L.fill('#8a4a5c', C(X + i, yy - 1, X + i, yy - 9, X + i + 4, yy - 13, X + i + 8, yy - 9, X + i + 8, yy - 1), { line: 0 }); } }
  for (const [i, h, r] of [[-108, 62, 24], [-84, 46, 18], [100, 58, 23], [122, 44, 17]]) { const X = x + i; L.fill('#8a5a44', P(X - 2, y, X - 1, y - h, X + 2, y - h, X + 3, y)); L.fill('#4a8a5a', C(X - r, y - h + 2, X - r * .7, y - h - 11, X, y - h - 15, X + r * .7, y - h - 11, X + r, y - h + 2, X, y - h + 5)); L.fill('#7ab86a', C(X - r * .6, y - h - 6, X - r * .3, y - h - 12, X + r * .3, y - h - 12, X + 2, y - h - 7), { line: 0 }); }
  for (const s of [-1, 1]) { const X = x + s * 46; L.fill('#fff6ec', P(X - 6, y + 2, X - 6, y - 66, X + 6, y - 66, X + 6, y + 2)); for (const q of [-3, 1]) L.row('#d8c0d0', X + q, y - 64, 1, 64); L.fill('#fff6ec', P(X - 9, y - 66, X - 9, y - 72, X + 9, y - 72, X + 9, y - 66)); L.fill('#fff6ec', P(X - 9, y + 2, X - 9, y - 4, X + 9, y - 4, X + 9, y + 2)); }
  for (let a = 0; a <= 26; a++) { const t = Math.PI * a / 26, X = x + Math.cos(t) * 46, Y = y - 72 - Math.sin(t) * 24; L.disc(X, Y, 3, a % 2 ? '#4f9a4a' : '#6ab85a'); if (a % 3 === 1) L.disc(X, Y - 1, 2, a % 2 ? '#ff5a8a' : '#ffb8d0'); } for (const s of [-1, 1]) for (let q = 0; q < 5; q++) { L.disc(x + s * (46 + Math.sin(q * 2) * 5), y - 60 + q * 12, 2, q % 2 ? '#ff7aa8' : '#5fae4a'); }
  { const X = x + 84; L.fill('#e8dce8', C(X - 22, y + 2, X - 20, y - 9, X + 20, y - 9, X + 22, y + 2)); L.fill('#7ad0f0', E(X, y - 9, 18, 3), { line: 0 }); L.fill('#e8dce8', P(X - 3, y - 8, X - 2, y - 24, X + 2, y - 24, X + 3, y - 8)); L.fill('#ff7aa8', C(X, y - 23, X - 10, y - 33, X - 7, y - 40, X - 2, y - 39, X, y - 36, X + 2, y - 39, X + 7, y - 40, X + 10, y - 33)); for (const s of [-1, 1]) for (let q = 0; q < 9; q++) L.dot('#d8f4ff', Math.round(X + s * (3 + q * 1.4)), Math.round(y - 30 - Math.sin(q / 8 * 3.1) * 6 + q * 2.4)); }
  L.ground(y, '#d89a8a', '#f8c8a8', ['#b87a78', '#f0b8a0', '#ff8fb8']).grass(y, '#8ab86a', .35); } };
