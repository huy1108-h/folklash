// Map 13: Shell Shocked, thành ốc Cổ Loa. Ba vòng tường thấp lồng nhau, cứ một lúc lại xoay nên cổng đổi chỗ. Tường chặn chân chứ không chặn đạn.
// Giữa thành là nỏ thần: đứng vào thì nó bắn xuyên cả sân. Trùm là Rùa Vàng. Quái biết tìm cổng mà vào (gateway), con biết bay thì khỏi.
// W.walls chỉ chứa số và mảng số nên lưu giữa trận được: A góc của ba vòng, F và G góc lúc bắt đầu và lúc xong, st 0 đứng yên, 1 báo trước, 2 đang xoay.
MAPS.loa = { name: 'Shell Shocked', s: 'The walls turn, the gates move', ic: 'snailp', boss: 'kimquy', foe: 'goose', foe2: 'snail', hp: 1.47, dmg: 1.12, bhp: 1.33, bdmg: 1.12, coin: 6, price: 2000, after: 'splash', out: '#1c2a1e', walls: 1, land: 'loa' };
BOSS.kimquy = { say: 'The sun goes out!', acts: ['roll', 'fan', 'slam', 'call', 'roll', 'ring', 'claw'], b: 'p_shell', call: ['clayp', 4, 'rampg'], c: '#ffd24a' };
FOES.kimquy = { name: 'Turtle Eclipse', s: 'Older than the sun. Often stands in front of it', hp: 1, spd: 64, dmg: 14, r: 50, size: 204, cash: 0, boss: true }; FOECOL.kimquy = '#ffd24a';
RUSH.push('loa'); RUSH_HP.push(.78); RUSH_DMG.push(.88);
Object.assign(ART, {
  snailp: [['#c8743a', el(0, 2, 40), 7], ['#e8a05a', el(-2, 0, 30), 0], [N, 'M2 6Q10 0 4 -8Q-8 -16 -16 -2Q-20 18 2 24Q28 24 28 -2Q24 -30 -4 -30Q-34 -26 -34 4', 7, '#7a3a20'], ['#ffd23f', el(2, 4, 6), 4]],
  p_shell: [['#c8862a', el(0, 4, 32, 26), 7], ['#ffd24a', 'M-24 4Q-20 -22 0 -24Q20 -22 24 4Q0 14 -24 4Z', 0], [N, 'M-8 -20L-12 6M8 -20L12 6M-22 -6H22', 4, '#a8641a'], ['#fff3b8', el(-10, -10, 4), 0]],
  p_mail: [['#fff6e0', 'M-34 -22H34V24H-34Z', 7], [N, 'M-32 -20L0 6L32 -20', 5, '#a8886a'], ['#e8403a', el(0, 6, 9), 4], ['#ff9a8a', el(-3, 3, 3), 0]],
  p_seed: [['#7ac85a', el(0, 0, 18, 24), 7], ['#c8f09a', el(-5, -7, 5, 8), 0]],
  trig: [['#ffd24a', 'M-26 -34H4Q26 -30 26 -4V4H8V-2Q6 -12 -4 -12L-6 34H-26Z', 7], ['#fff3b8', 'M-20 -28H0V-22H-20Z', 0], ['#a8641a', el(-15, 18, 5), 0]],
  t_claw: [['#a8641a', 'M-34 30Q-40 -6 -16 -34Q-8 -40 -4 -30Q-18 -4 -8 34Z', 6], ['#ffd24a', 'M-10 36Q-18 -6 4 -40Q14 -46 16 -34Q4 -4 14 36Z', 7], ['#c8862a', 'M14 36Q14 4 34 -22Q42 -26 42 -16Q34 8 36 34Z', 6], ['#fff3b8', 'M-3 18Q-6 -8 6 -26L8 -22Q0 -6 3 18Z', 0], ['#3aa88a', 'M-40 28H42V44H-40Z', 6], ['#8af0c8', 'M-32 32H8V36H-32Z', 0]],
});

/* ---------- ba vòng tường ---------- */
const WALLS = [{ r: 128, n: 2, w: 58, d: 1 }, { r: 300, n: 3, w: 68, d: -1 }, { r: 474, n: 3, w: 72, d: 1 }], WT = 15, HOLE = 62, TURN_T = 2.1, NOCK = 46, LOAD = 12;
const wrapA = a => Math.atan2(Math.sin(a), Math.cos(a)), laneOf = (x, y) => { const d = hyp(x, y); let n = 0; while (n < 3 && d > WALLS[n].r) n++; return n; }; // sân chia bốn lối: 0 là giữa thành, 3 là ngoài cùng
const newWalls = () => ({ A: [rnd(TAU), rnd(TAU), rnd(TAU)], F: [0, 0, 0], G: [0, 0, 0], st: 0, t: 6, T: 0, n: 0, H: [], B: [], load: 0, ammo: 0, cool: 0, cd: 0, aim: -Math.PI / 2, id: 0, jam: 0, push: 0, hold: 0, fort: 0 }), wallsUp = () => W.walls ? WALLS.length : 0;
const gatesOf = i => { const q = W.walls, L = []; for (let k = 0; k < WALLS[i].n; k++) L.push([q.A[i] + k * TAU / WALLS[i].n, WALLS[i].w]); for (const h of q.H) if (h.i === i) L.push([q.A[i] + h.a, HOLE]); return L; }; // [góc, nửa bề rộng]
function wallGap(i, a, m) { // lọt cổng thì trả số âm; còn trong tường thì trả khoảng cách tới mép cổng gần nhất, có dấu theo chiều đi
  const q = W.walls, W0 = WALLS[i], A = q.A[i], r = W0.r, st = TAU / W0.n, wm = W0.w - m;
  let b = 1e9, s = 1;
  for (let k = 0; k < W0.n; k++) { const d = wrapA(A + k * st - a), l = Math.abs(d) * r - wm; if (l < b) { b = l; s = Math.sign(d) || 1; } }
  for (const h of q.H) if (h.i === i) { const d = wrapA(A + h.a - a), l = Math.abs(d) * r - (HOLE - m); if (l < b) { b = l; s = Math.sign(d) || 1; } }
  return [b, s];
}
function blockAt(o, m) { // đẩy ra khỏi tường theo lối ngắn nhất. Trả về 1 nếu bị đẩy ngang (mép cổng quét tới), 2 nếu bị chặn
  const l = hyp(o.x, o.y) || 1; for (let i = 0; i < 3; i++) {
    const k = l - WALLS[i].r, lim = WT + m; if (Math.abs(k) >= lim) continue; const a = Math.atan2(o.y, o.x), [g, s] = wallGap(i, a, m * .85); if (g <= 0) return 0;
    if (g < lim - Math.abs(k)) { const b = a + s * g / WALLS[i].r; o.x = Math.cos(b) * l; o.y = Math.sin(b) * l; return 1; }
    const q = WALLS[i].r + (k < 0 ? -lim : lim); o.x *= q / l; o.y *= q / l; return 2;
  } return 0;
}
const AIRBORNE = new Set('clayp matroi magpie carpet blade mosq rocky banshee alebrije duyeu wallf volc0'.split(' '));
const afoot = e => !(e.f.boss || e.air > 0 || e.down > 0 || e.tp || AIRBORNE.has(e.id));
function gateway(x, y, tx, ty, m = 14) { // hướng phải đi để tới (tx, ty) mà không đâm vào tường; null là cứ đi thẳng
  const l = hyp(x, y) || 1, tl = hyp(tx, ty), z = laneOf(x, y), t = laneOf(tx, ty), a = Math.atan2(y, x), ta = Math.atan2(ty, tx), to = (r, b) => { const u = Math.cos(b) * r - x, v = Math.sin(b) * r - y, n = hyp(u, v) || 1; return [u / n, v / n]; }, along = (r, d) => { const k = Math.min(Math.abs(d), .42); return to(r / Math.cos(k), a + Math.sign(d) * k); }; // men theo vòng, không để dây cung kéo dần vào tường
  if (z === t) { if (!z) return null; const dx = tx - x, dy = ty - y, L = dx * dx + dy * dy || 1, k = clamp(-(x * dx + y * dy) / L, 0, 1), r = WALLS[z - 1].r + WT + m; if (hyp(x + dx * k, y + dy * k) > r) return null; return along(clamp(l, r + 16, z < 3 ? WALLS[z].r - WT - m - 16 : R), wrapA(ta - a)); }
  const i = z < t ? z : z - 1, out = z < t ? 1 : -1, W0 = WALLS[i], r = W0.r, q = W.walls, A = q.A[i], st = TAU / W0.n, tmr = Math.min(tl, r) * .55;
  let bd = 0, bw = W0.w, bs = 1e9;
  for (let k = 0; k < W0.n; k++) { const g = A + k * st, d = wrapA(g - a), s = Math.abs(d) * r + Math.abs(wrapA(ta - g)) * tmr; if (s < bs) { bs = s; bd = d; bw = W0.w; } }
  for (const h of q.H) if (h.i === i) { const g = A + h.a, d = wrapA(g - a), s = Math.abs(d) * r + Math.abs(wrapA(ta - g)) * tmr; if (s < bs) { bs = s; bd = d; bw = HOLE; } }
  if (Math.abs(bd) * r < bw - m - 6 || Math.abs(bd) * r < bw && Math.abs(l - r) > 70) return to(r + out * (WT + m + 24), a + bd * (Math.abs(l - r) < WT + m ? .4 : 1)); return along(r - out * (WT + m + 20), bd);
}
function viaGate(e, at, mx, my, ux, uy) { // gọi lúc quái sắp bước: đang tiến về phía mục tiêu thì đi vòng qua cổng
  const l = hyp(mx, my); if (l < .01 || e.st === 2 || e.f.guide || !afoot(e) || (mx * ux + my * uy) / l < .35) return [mx, my]; const g = gateway(e.x, e.y, at.x, at.y, e.r * .8); return g ? [g[0] * l, g[1] * l] : [mx, my];
}
function turnWalls(big = 0) { // vòng trong, vòng ngoài một chiều, vòng giữa chiều ngược lại
  const q = W.walls; if (!q || q.st || W.over || W.fin) return false; q.st = 1; q.t = .95; q.big = big ? 1 : 0; if (!quiet('stone', .3)) { noise(160, 90, .8, .16, .8); tone(70, 60, .7, 'sawtooth', .05); } return true;
}
const punchHole = (i, a) => { const q = W.walls; q.H.push({ i, a: wrapA(a - q.A[i]), t: 9 }); if (q.H.length > 5) q.H.shift(); const x = Math.cos(a) * WALLS[i].r, y = Math.sin(a) * WALLS[i].r; for (const c of ['#c8743a', '#8a4a2a', '#f0c890']) puff(x, y, c, 9); jolt(6); if (!quiet('smash', .1)) { S.boom(); noise(500, 150, .3, .16, 1); } };
function stepWalls(dt) {
  if (!MAPS[G.run.map].walls || G.run.vil) return; const q = W.walls ||= newWalls(), p = W.p; if (W.over) { q.B.length = 0; return; } q.push = Math.max(0, q.push - dt); for (const h of q.H) h.t -= dt; q.H = q.H.filter(h => h.t > 0);
  if (finIs('kimquy')) { q.st = 0; for (let i = 0; i < 3; i++) q.A[i] = wrapA(q.A[i] + WALLS[i].d * (74 + 14 * i) / WALLS[i].r * dt); }
  else if (q.st === 2) { q.t -= dt; const u = clamp(1 - q.t / q.T, 0, 1), k = u * u * (3 - 2 * u); for (let i = 0; i < 3; i++) q.A[i] = q.F[i] + (q.G[i] - q.F[i]) * k; if (q.t <= 0) { q.A = q.G.map(wrapA); q.st = 0; q.t = W.boss ? 10 : 9 - Math.min(3, G.run.wave * .4); jolt(3); if (!quiet('stop', .3)) noise(240, 120, .16, .16, 1); } }
  else if (q.st === 1) { if ((q.t -= dt) <= 0) { q.st = 2; q.n++; q.F = [...q.A]; q.G = q.A.map((a, i) => a + WALLS[i].d * TAU / WALLS[i].n * (q.big ? rnd(1.35, 1.6) : rnd(.42, .62))); q.t = q.T = TURN_T * (q.big ? 1.5 : 1); } else if (!calm) W.shake = Math.max(W.shake, 2); }
  else if (!q.hold && (q.t -= dt) <= 0) turnWalls();
  const moved = q.st === 2 || !!W.fin; if (!airy()) { const x = p.x, y = p.y; if (blockAt(p, 13) && moved && hyp(p.x - x, p.y - y) > .5) q.push = .15; }
  for (const e of W.foes) {
    if (e.dead || !afoot(e)) continue; if (e.st === 2 && e.f.breach) { breach(e); continue; } const x = e.x, y = e.y, k = blockAt(e, Math.min(26, e.r * .8)); if (!k) continue;
    if (k === 2 && e.st === 2 && hyp(e.x - x, e.y - y) > 1.5) { e.st = e.f.dash ? 3 : 0; e.t = 1.4; if (!e.f.champ) { e.ice = Math.max(e.ice, .9); e.star = 1; } puff(e.x, e.y, '#e8c8a0', 6); say(e.x, e.y - e.r - 12, 'Bonk!', '#ffe9a8', 1); if (!quiet('bonk', .1)) tone(260, 120, .1, 'square', .05); }
    if (k === 1 && q.st === 2 && e.wcr !== q.n && hyp(e.x - x, e.y - y) > 1) { e.wcr = q.n; tally('crunch'); hurtFoe(e, (e.f.elite ? 13 : 24) * wavePow(), 0, 0, { dot: 1, big: 1, c: '#ffd0a0' }); if (!quiet('crunch', .08)) noise(900, 300, .1, .16, 1.2); if (Math.random() < .4) say(e.x, e.y - 34, 'Crunch!', '#ffd0a0', 1); }
  }
  for (const b of W.bad) if (b.id === 'p_mail') { const l = hyp(b.x, b.y); for (let i = 0; i < 3; i++) if (Math.abs(l - WALLS[i].r) < WT) { if (wallGap(i, Math.atan2(b.y, b.x), 4)[0] > 0) { b.t = 0; puff(b.x, b.y, '#fff6e0', 5); } break; } } // thư bay sát đất nên tường chặn được
  stepNock(q, dt, p);
}

/* ---------- nỏ thần giữa thành ---------- */
function stepNock(q, dt, p) {
  const thief = W.foes.find(e => e.trig && !e.dead); q.jam = thief ? 1 : 0; q.cool = Math.max(0, q.cool - dt); q.cd = Math.max(0, q.cd - dt); const on = hyp(p.x, p.y) < NOCK && !airy(); q.on = on ? 1 : 0;
  if (q.jam) { q.load = 0; q.ammo = 0; } else if (!q.ammo && !q.cool) { q.load = clamp(q.load + (on ? dt / .55 : -dt * 2), 0, 1); if (q.load >= 1) { q.load = 0; q.ammo = LOAD; q.fort = 0; q.cd = .1; ring(0, 0, 90, '#ffd24a', .4); say(0, -64, 'Loaded!', '#ffe15a', 1); if (!quiet('nock', .2)) { tone(240, 700, .16, 'square', .06); noise(1800, 900, .1, .1, 1); } } }
  if (q.ammo > 0 && on) { // nhắm con gần nhất, ưu tiên trùm với tinh anh
    let b = null, bs = 1e9; for (const e of W.foes) { if (e.dead || e.down > 0 || e.tp) continue; const s = hyp(e.x, e.y) * (e.f.boss || e.f.champ ? .3 : e.f.elite ? .6 : 1); if (s < bs) { bs = s; b = e; } }
    if (b) { q.aim = turnTo(q.aim, Math.atan2(b.y, b.x), 9 * dt); if (!q.cd && Math.abs(wrapA(q.aim - Math.atan2(b.y, b.x))) < .12) { q.cd = .44; q.ammo--; q.B.push({ x: Math.cos(q.aim) * 40, y: Math.sin(q.aim) * 40, a: q.aim, id: ++q.id }); if (!q.ammo) q.cool = W.boss ? 13 : 16; jolt(3); if (!quiet('twang', .05)) { tone(420, 90, .16, 'sawtooth', .07); noise(2600, 900, .08, .1, 1.2); } } }
  }
  for (const b of q.B) { b.x += Math.cos(b.a) * 980 * dt; b.y += Math.sin(b.a) * 980 * dt; for (const e of W.foes) { if (e.dead || e.down > 0 || e.nid >= b.id || hyp(e.x - b.x, e.y - b.y) > e.r + 20) continue; e.nid = b.id; const boss = e.f.boss; hurtFoe(e, boss ? W.bossHp * .0042 : 19 * wavePow(), 0, 0, { dot: 1, big: 1, c: '#ffe15a' }); if (!boss) { const k = e.f.elite ? 90 : 260; e.kx += Math.cos(b.a) * k; e.ky += Math.sin(b.a) * k; } if ((e.dead || e.hp <= 0) && ++q.fort === 8) { tally('fort'); say(0, -70, 'Held the fort!', '#ffe15a', 1); } } }
  q.B = q.B.filter(b => hyp(b.x, b.y) < R + 60);
}

/* ---------- Rùa Vàng ---------- */
const RAYS = 72;
function shellPath(e, a, n) { // đường lăn: dội vào tường và mép sân. Vẽ trước cho người chơi thấy
  let x = e.x, y = e.y, vx = Math.cos(a), vy = Math.sin(a), left = 1650; const L = [Math.round(x), Math.round(y)]; let was = hyp(x, y);
  while (n > 0 && left > 0) {
    x += vx * 8; y += vy * 8; left -= 8; const l = hyp(x, y), nx = x / (l || 1), ny = y / (l || 1), out = vx * nx + vy * ny > 0; let hit = l > R - 40 && out; for (let i = 0; i < wallsUp() && !hit; i++) if ((was - WALLS[i].r) * (l - WALLS[i].r) <= 0 && wallGap(i, Math.atan2(y, x), 22)[0] > 0) hit = true; was = l;
    if (hit) { const k = 2 * (vx * nx + vy * ny); vx -= k * nx; vy -= k * ny; x += vx * 8; y += vy * 8; was = hyp(x, y); L.push(Math.round(x), Math.round(y)); n--; }
  } if (left <= 0) L.push(Math.round(x), Math.round(y)); return L;
}
function quakeRays(x, y, far = 440) { // sóng đất đi tới đâu theo từng hướng: gặp tường là tắt, lọt cổng thì đi tiếp
  const L = []; for (let i = 0; i < RAYS; i++) { const c = Math.cos(i / RAYS * TAU), s = Math.sin(i / RAYS * TAU); let r = 12, was = hyp(x, y); for (; r < far; r += 9) { const u = x + c * r, v = y + s * r, l = hyp(u, v); if (l > R) break; let hit = false; for (let k = 0; k < wallsUp() && !hit; k++) hit = (was - WALLS[k].r) * (l - WALLS[k].r) <= 0 && wallGap(k, Math.atan2(v, u), 0)[0] > 0; was = l; if (hit) break; } L.push(Math.round(r)); } return L;
}
function slamSpot(e) { // rơi xuống sát người chơi nhưng ở bên kia một bức tường
  const p = W.p, z = laneOf(p.x, p.y), a = Math.atan2(p.y, p.x), z2 = z === 0 ? 1 : z === 3 ? 2 : pick([z - 1, z + 1]), r = z2 === 0 ? 40 : z2 === 3 ? 545 : (WALLS[z2 - 1].r + WALLS[z2].r) / 2, b = a + rnd(-.25, .25) * (z2 ? 200 / r : 3); return { x: Math.cos(b) * r, y: Math.sin(b) * r };
}
function shellAct(e, act, a, low, d) {
  if (W.fin || act === 'claw' && !W.walls) { for (let i = -4; i <= 4; i++) shoot(e, a + i * .17, 240, 'p_shell', d); return; }
  if (act === 'roll') { e.sh = 1; e.sht = .5; e.shn = low ? 6 : 4; e.t = 9; }
  else if (act === 'slam') { e.sh = 3; e.shn = low ? 2 : 1; e.sht = .35; e.t = 9; }
  else { e.sh = 5; e.shn = low ? 8 : 6; e.sht = .7; e.t = 9; say(0, -70, 'Aim!', '#ffd24a', 1); }
}
function shellFlow(e, dt) { // chạy mỗi bước; trả về true nếu đang tự lo việc đi lại
  if (e.id !== 'kimquy') return false; const q = W.walls || {}, p = W.p; stepQuake(e, dt, p); if (!e.sh) return false; if (W.fin || W.over) { e.sh = 0; e.path = 0; e.spin = 0; delete e.look; q.hold = 0; return false; }
  const d = bossDmg(e), done = t => { e.sh = 0; e.t = t; e.path = 0; e.spin = 0; delete e.look; q.hold = 0; }; if (q.st > 0 && e.sh !== 2 && e.sh !== 4) { e.cast = .1; return true; } q.hold = 1; // đợi tường đứng yên rồi mới ra chiêu, và giữ cho nó đứng yên
  if (e.sh === 1) { e.cast = .1; if (!e.path) { e.path = shellPath(e, Math.atan2(p.y - e.y, p.x - e.x), e.shn); e.sht = 1.05; e.look = 'kimshell'; if (!quiet('tuck', .2)) tone(300, 120, .3, 'triangle', .1); } e.spin = (e.spin || 0) + dt * (6 + 16 * (1 - e.sht)); if ((e.sht -= dt) <= 0) { e.sh = 2; e.shi = 2; } return true; }
  if (e.sh === 2) { // lăn theo đường đã vẽ
    let go = (e.mad ? 760 : 660) * dt; e.spin += dt * 17 * (e.face || 1); while (go > 0 && e.shi < e.path.length) { const x = e.path[e.shi], y = e.path[e.shi + 1], l = hyp(x - e.x, y - e.y); e.face = Math.sign(x - e.x) || 1; if (l <= go) { e.x = x; e.y = y; go -= l; e.shi += 2; jolt(6); puff(x, y, '#ffe9a8', 9); if (!quiet('clonk', .08)) { tone(200, 90, .14, 'square', .07); S.boom(); } } else { e.x += (x - e.x) / l * go; e.y += (y - e.y) / l * go; go = 0; } }
    if (e.shi >= e.path.length) { done(1.5); e.dazed = 1.1; } return true;
  }
  if (e.sh === 3) { e.cast = .1; if ((e.sht -= dt) > 0) return true; const o = slamSpot(e); takeOff(e, o, 1.05, 300); danger(o.x, o.y, 105, 1.05, d * 1.2, { c: '#ffd24a', by: 'kimquy' }); e.wave = { x: Math.round(o.x), y: Math.round(o.y), r: 0, d, L: quakeRays(o.x, o.y, W.walls ? 440 : 250) }; e.sh = 4; return true; }
  if (e.sh === 4) { glide(e, dt); if (e.air > 0) return true; if (e.wave) e.wave.r = 20; jolt(12); S.big(); if (--e.shn > 0) { e.sh = 3; e.sht = 1.35; } else done(1.9); return true; }
  if (e.sh === 5) { // nỏ thần nghe lời chủ cũ; đứng chắn trên nỏ thì nó thôi
    e.cast = .1; const o = ahead(.22), a = Math.atan2(o.y, o.x); if (hyp(p.x, p.y) < NOCK) { done(1.4); q.cool = 0; q.load = .9; q.jam = 0; say(p.x, p.y - 60, 'Mine now!', '#ffe15a', 1); if (!quiet('mine', .2)) tone(500, 900, .16, 'square', .06); return true; }
    q.aim = turnTo(q.aim, a, 7 * dt); if ((e.sht -= dt) <= 0) { e.sht = e.mad ? .3 : .36; danger(0, 0, 16, .8, d * 1.05, { ray: 1, a, l: R, c: '#ffd24a', by: 'kimquy' }); if (!quiet('twang', .05)) tone(500, 300, .08, 'sawtooth', .05); if (--e.shn <= 0) done(1.7); } return true;
  }
  return false;
}
function stepQuake(e, dt, p) { // vòng sóng đất lan ra; bên kia tường thì không sao
  const s = e.wave; if (!s || !s.r) return; s.r += 320 * dt; if (s.r > 440 || W.fin) { e.wave = 0; return; } const l = hyp(p.x - s.x, p.y - s.y), k = Math.round(wrapA(Math.atan2(p.y - s.y, p.x - s.x)) / TAU * RAYS + RAYS) % RAYS;
  if (!s.hit && !(p.inv > 0) && !airy() && Math.abs(l - s.r) < 17 && l < s.L[k] + 6) { s.hit = 1; hurtMe(s.d, 'kimquy'); tossMe(Math.atan2(p.y - s.y, p.x - s.x), 420, .24); }
}
WRATH.kimquy = (e, a, d, c) => { // mọi cổng cùng bắn vào chỗ người chơi, rồi cả thành xoay một vòng lớn
  toast('Every gate opens!'); const p = W.p, L = [0, 1, 2].slice(0, wallsUp()).flatMap(i => gatesOf(i).map(([g]) => [Math.cos(g) * WALLS[i].r, Math.sin(g) * WALLS[i].r, i])); for (const [x, y, i] of L) if (hyp(p.x - x, p.y - y) > 70) danger(x, y, 14, 1 + i * .4, d * 1.05, { ray: 1, a: Math.atan2(p.y - y, p.x - x), l: 2 * R, c, by: 'kimquy' }); if (!L.length) for (let i = -4; i <= 4; i++) shoot(e, a + i * .2, 250, 'p_shell', d); turnWalls(1); return 3.2;
};

/* ---------- quái ---------- */
Object.assign(PACK, {
  clayp(e, d, ux, uy) { // chim đất nung: lượn vòng trên đầu tường rồi bổ nhào
    if (e.st === 2) { if (e.t <= 0) { e.st = 0; e.t = rnd(1.7, 2.6); } return [e.vx, e.vy, 3.4]; } if (e.st === 1) { if (e.t <= 0) { e.st = 2; e.t = .55; if (!quiet('coo', .1)) tone(620, 380, .16, 'triangle', .05); } return HALT; }
    if (e.t <= 0 && d < 250) { e.st = 1; e.t = .55; e.vx = ux; e.vy = uy; return HALT; } return skirt(e, d, ux, uy, 185, 1);
  },
  goose(e, d, ux, uy) { // ngỗng: xông vào húc văng ra rồi chạy vòng lấy đà
    const p = W.p; if (rubs(e, hyp(p.x - e.x, p.y - e.y))) { hurtMe(e.dmg, e.id); tossMe(Math.atan2(uy, ux), 500, .28); e.sulk = 1; e.t = 1.5; say(e.x, e.y - 34, 'HONK!', '#ffe9a8', 1); if (!quiet('honk', .1)) { tone(320, 250, .12, 'sawtooth', .06); tone(300, 220, .16, 'sawtooth', .05, .13); } }
    if (e.sulk) { if (e.t <= 0) e.sulk = 0; return [-ux, -uy, .75]; } return [ux, uy, d < 180 ? 1.5 : 1];
  },
  snail(e, d, ux, uy) { // ốc đưa thư: gửi thư bay theo người nhận
    if (e.cast > 0) { if (e.cast < .15 && e.kick) { e.kick = 0; fling(e, Math.atan2(uy, ux), 132, 'p_mail', e.dmg * .7, { hm: 1, sz: 32, t: 3.6, aim: 1 }); if (!quiet('mail', .1)) tone(700, 1000, .1, 'square', .04); } return HALT; }
    if (e.t <= 0 && d < 470) { e.t = rnd(4.2, 5.4); e.cast = .6; e.kick = 1; return HALT; } return skirt(e, d, ux, uy, 300, 1);
  },
  wallf(e, d, ux, uy) { // hoa mọc trên tường: tường xoay thì nó xoay theo
    const q = W.walls; if (q) {
      if (e.wi === undefined) { const z = laneOf(W.p.x, W.p.y); e.wi = clamp(z + (Math.random() < .5 ? -1 : 0), 0, 2); let a = Math.atan2(e.y, e.x); for (let n = 0; n < 30 && (wallGap(e.wi, a, -40)[0] < 0 || hyp(Math.cos(a) * WALLS[e.wi].r - W.p.x, Math.sin(a) * WALLS[e.wi].r - W.p.y) < 130 || W.foes.some(o => o !== e && o.wi === e.wi && Math.abs(wrapA(o.wa + q.A[e.wi] - a)) < .3)); n++) a = rnd(TAU); e.wa = wrapA(a - q.A[e.wi]); }
      const a = q.A[e.wi] + e.wa; e.x = Math.cos(a) * WALLS[e.wi].r; e.y = Math.sin(a) * WALLS[e.wi].r; e.kx = e.ky = 0;
    }
    if (e.cast > 0) { if (e.cast < .15 && e.kick) { e.kick = 0; for (const k of [-.24, 0, .24]) fling(e, Math.atan2(uy, ux) + k, 175, 'p_seed', e.dmg * .8, { sz: 24, aim: 1 }); if (!quiet('spit', .08)) tone(420, 700, .08, 'triangle', .06); } return HALT; } if (e.t <= 0 && d < 340) { e.t = rnd(2.8, 3.8); e.cast = .6; e.kick = 1; } return HALT;
  },
  roost(e, d, ux, uy) { // gà trống trắng: gáy một tiếng là cả thành xoay
    if (e.cast > 0) { if (e.cast < .4 && e.kick) { e.kick = 0; say(e.x, e.y - 50, 'Cock-a-doodle-doom!', '#ffe15a', 1); ring(e.x, e.y, 260, '#ffe9a8', .45); if (!quiet('crow', .3)) [[520, 760, 0], [760, 760, .14], [900, 620, .3]].forEach(([a, b, t]) => tone(a, b, .2, 'sawtooth', .05, t)); turnWalls(); for (const o of W.foes) if (o !== e && !o.f.boss && hyp(o.x - e.x, o.y - e.y) < 260) o.hype = W.time + 2.4; } return HALT; }
    if (e.t <= 0 && d < 520) { e.t = rnd(8, 10); e.cast = 1; e.kick = 1; return HALT; } return skirt(e, d, ux, uy, 235, 1);
  },
  spyy(e, d, ux, uy) { // gián điệp: lẻn vào giữa thành trộm lẫy nỏ rồi chuồn. Hạ được nó thì nỏ dùng lại ngay
    const q = W.walls, p = W.p; if (!q) return 0; const go = (x, y, v) => { const g = gateway(e.x, e.y, x, y, e.r * .8); if (g) return [g[0], g[1], v]; const l = hyp(x - e.x, y - e.y) || 1; return [(x - e.x) / l, (y - e.y) / l, v * Math.min(1, l / 24)]; };
    if (!e.trig) { if (hyp(e.x, e.y) < 36 && !q.jam) { e.trig = 1; e.loot = 6; say(e.x, e.y - 44, 'Yoink!', '#ff9a8a', 1); puff(e.x, e.y, '#ffe15a', 8); if (!quiet('yoink', .2)) tone(500, 1200, .14, 'square', .05); } return go(0, 0, 1.1); }
    const a = hyp(p.x, p.y) > 60 ? Math.atan2(-p.y, -p.x) : Math.atan2(e.y, e.x); return go(Math.cos(a) * 545, Math.sin(a) * 545, 1);
  },
  rampg(e, d, ux, uy, dt) { // voi công thành: húc thẳng, tường nào cản thì thủng
    if (e.st === 2) { if (e.t <= 0) { e.st = 0; e.t = 2.3; e.dz = 1; } return [e.vx, e.vy, 5]; } if (e.st === 1) { if (e.t <= 0) { e.st = 2; e.t = .95; jolt(4); if (!quiet('toot', .2)) tone(240, 480, .4, 'sawtooth', .07); } return HALT; }
    if (dizzy(e, dt)) return HALT; if (e.t <= 0 && d < 440) { e.st = 1; e.t = .85; e.vx = ux; e.vy = uy; return HALT; }
  },
});
function breach(e) { const l = hyp(e.x, e.y), a = Math.atan2(e.y, e.x); for (let i = 0; i < 3; i++) if (Math.abs(l - WALLS[i].r) < WT + 12 && wallGap(i, a, 0)[0] > 0) punchHole(i, a); }
const goodWalls = f => { const q = f?.walls; if (q === undefined) return; if (!(q && sound(q) && ['A', 'F', 'G'].every(k => Array.isArray(q[k]) && q[k].length === 3 && q[k].every(isFinite)) && [q.H, q.B].every(Array.isArray) && nums(q, 'st t T n load ammo cool cd aim id jam push'))) { delete f.walls; for (const e of f.foes || []) { delete e.wi; delete e.trig; if (e.sh) { e.sh = 0; e.path = 0; delete e.look; } } } };

/* ---------- vẽ thành ---------- */
const HUES = [['#7a4a1e', '#e8b04a', '#f8d880'], ['#6a2f1e', '#c8643a', '#e89058'], ['#3f4a2a', '#8a8a4a', '#b8b870']]; // mỗi vòng một màu: sườn, mặt, gạch
function solidOf(i) { // các đoạn tường còn lại sau khi trừ cổng
  const r = WALLS[i].r, L = gatesOf(i).map(([g, w]) => { const a = ((g - w / r) % TAU + TAU) % TAU; return [a, a + 2 * w / r]; }).sort((a, b) => a[0] - b[0]), out = []; let end = L[0][1]; for (let k = 1; k <= L.length; k++) { const [a, b] = k < L.length ? L[k] : [L[0][0] + TAU, 0]; if (a > end) out.push([end, a]); end = Math.max(end, b); } return out;
}
function arcSeen(r, a, b, x0, x1, y0, y1) { // đoạn cung [a, b] bán kính r có nằm trong khung nhìn không
  let lx = 1e9, rx = -1e9, ty = 1e9, by = -1e9;
  const pt = g => { const x = Math.cos(g) * r, y = Math.sin(g) * r; if (x < lx) lx = x; if (x > rx) rx = x; if (y < ty) ty = y; if (y > by) by = y; };
  pt(a); pt(b); const q = Math.PI / 2; for (let k = Math.ceil(a / q), e = Math.floor(b / q); k <= e; k++) pt(k * q);
  return rx >= x0 && lx <= x1 && by >= y0 && ty <= y1;
}
function drawWalls(ox = -R, oy = -R, vw = 2 * R, vh = 2 * R) {
  const q = W.walls; if (!q) return drawShellLow(); const mad = W.boss && W.foes.some(e => e.id === 'kimquy' && e.mad); if (mad) { cx.globalAlpha = .34; cx.fillStyle = '#140c3a'; disc(0, 0, R + 4); cx.globalAlpha = .8; cx.strokeStyle = '#ffc24a'; cx.lineWidth = 7; cx.beginPath(); cx.arc(0, 0, R + 2, 0, TAU); cx.stroke(); cx.globalAlpha = 1; }
  const x0 = ox - 46, x1 = ox + vw + 46, y0 = oy - 46, y1 = oy + vh + 46;
  cx.save(); cx.lineCap = 'butt';
  const band = (r, S1, dy, w, c, pad = 0) => { cx.strokeStyle = c; cx.lineWidth = w; cx.beginPath(); for (const [a, b] of S1) { const A = a - pad, B = b + pad; cx.moveTo(Math.cos(A) * r, dy + Math.sin(A) * r); cx.arc(0, dy, r, A, B); } cx.stroke(); };
  for (let i = 0; i < 3; i++) {
    const r = WALLS[i].r, [D, M, H] = HUES[i], S1 = solidOf(i).filter(([a, b]) => arcSeen(r, a, b, x0, x1, y0, y1));
    if (q.st === 1 && Math.sin(W.time * 16) > -.4) { // cổng sắp dời tới đây
      cx.globalAlpha = .8; cx.strokeStyle = '#8af08a'; cx.lineWidth = 7; cx.beginPath();
      for (let k = 0; k < WALLS[i].n; k++) { const g = q.G[i] + k * TAU / WALLS[i].n, w = WALLS[i].w / r, A = g - w, B = g + w; if (!arcSeen(r, A, B, x0, x1, y0, y1)) continue; for (const rr of [r - 30, r + 30]) { cx.moveTo(Math.cos(A) * rr, Math.sin(A) * rr); cx.arc(0, 0, rr, A, B); } }
      cx.stroke(); cx.globalAlpha = 1;
    }
    if (!S1.length) continue;
    cx.globalAlpha = .28; band(r, S1, 14, 42, '#000000'); cx.globalAlpha = 1;
    band(r, S1, 4, 42, INK, 3 / r); band(r, S1, 5, 34, D); band(r, S1, -6, 36, INK); band(r, S1, -6, 29, M); band(r, S1, -6, 15, H);
    // mạch gạch thẳng trong khung nhìn thay cho setLineDash trên cung tròn (đỡ giật trên điện thoại)
    if (LITE.k >= .45) {
      const st = 34 / r, off = ((q.A[i] % st) + st) % st;
      cx.strokeStyle = M; cx.lineWidth = 3; cx.beginPath();
      for (const [a, b] of S1) for (let g = Math.ceil((a - off) / st) * st + off; g < b; g += st) {
        const c = Math.cos(g), s = Math.sin(g), px = c * r, py = -6 + s * r; if (px < x0 || px > x1 || py < y0 || py > y1) continue;
        cx.moveTo(c * (r - 14), -6 + s * (r - 14)); cx.lineTo(c * (r + 14), -6 + s * (r + 14));
      }
      cx.stroke();
    }
    if (q.st === 1 || q.st === 2) { cx.globalAlpha = calm ? .55 : .45 + .3 * Math.sin(W.time * 14 + i * 2); band(r, S1, -6, 12, '#ffe15a'); cx.globalAlpha = 1; }
  }
  cx.restore(); for (let i = 0; i < 3; i++) { const r = WALLS[i].r; for (let k = 0; k < WALLS[i].n; k++) for (const s of [-1, 1]) { const a = q.A[i] + k * TAU / WALLS[i].n + s * (WALLS[i].w + 4) / r, px = Math.cos(a) * r, py = Math.sin(a) * r - 14; if (px >= x0 && px <= x1 && py >= y0 && py <= y1) put('gatep', 46, px, py); } for (const h of q.H) if (h.i === i) for (const s of [-1, 1]) { const a = q.A[i] + h.a + s * (HOLE - 4) / r, px = Math.cos(a) * r, py = Math.sin(a) * r; if (px >= x0 && px <= x1 && py >= y0 && py <= y1) put('rubble', 44, px, py, { a: Math.min(1, h.t), flip: s }); } }
  if (0 >= x0 - 40 && 0 <= x1 + 40 && 0 >= y0 - 40 && 0 <= y1 + 40) drawNock(q); drawShellLow();
}
function drawNock(q) {
  const ready = !q.jam && !q.cool, u = q.jam ? 0 : q.cool ? 1 - q.cool / 16 : q.ammo ? q.ammo / LOAD : q.load, pulse = calm ? .7 : .55 + Math.sin(W.time * 5) * .25; cx.fillStyle = INK; disc(0, 3, NOCK + 5); cx.fillStyle = '#6a5a4a'; disc(0, 0, NOCK + 1); cx.fillStyle = '#8f7c64'; disc(0, 0, NOCK - 8); cx.lineWidth = 7; cx.strokeStyle = '#4a3a30'; cx.beginPath(); cx.arc(0, 0, NOCK - 3, 0, TAU); cx.stroke();
  if (u > 0) { cx.strokeStyle = q.cool ? '#b8a890' : '#ffe15a'; cx.beginPath(); cx.arc(0, 0, NOCK - 3, -TAU / 4, -TAU / 4 + TAU * Math.min(1, u)); cx.stroke(); } if (ready && !q.ammo && !q.load) { cx.globalAlpha = pulse; cx.strokeStyle = '#ffe15a'; cx.lineWidth = 5; cx.beginPath(); cx.arc(0, 0, NOCK + 9, 0, TAU); cx.stroke(); cx.globalAlpha = 1; }
  const f = Math.cos(q.aim) < 0 ? -1 : 1; put('bowp', 108, 0, -5, { flip: f, rot: f > 0 ? q.aim : wrapA(q.aim - Math.PI), a: q.jam || q.cool ? .75 : 1 }); if (q.jam && (calm || Math.sin(W.time * 6) > 0)) put('trig', 30, 0, -50, { a: .55 });
}
function drawShellLow() { // đường rùa sắp lăn, sóng đất
  if (!W.boss) return; for (const e of W.foes) if (e.path && e.sh) { const L = e.path; cx.save(); cx.beginPath(); cx.arc(0, 0, R + 6, 0, TAU); cx.clip(); const k = e.sh === 2 ? e.shi : 2, line = () => { cx.beginPath(); cx.moveTo(e.x, e.y); for (let i = k; i < L.length; i += 2) cx.lineTo(L[i], L[i + 1]); cx.stroke(); }; cx.lineJoin = 'round'; cx.globalAlpha = .3; cx.strokeStyle = '#e02a2a'; cx.lineWidth = 84; line(); cx.globalAlpha = .95; cx.strokeStyle = '#ffdf6a'; cx.lineWidth = 5; cx.setLineDash([18, 16]); cx.lineDashOffset = calm ? 0 : -W.time * 130; line(); cx.setLineDash([]); cx.restore(); cx.globalAlpha = 1; for (let i = k; i < L.length - 2; i += 2) { cx.fillStyle = '#ffdf6a'; disc(L[i], L[i + 1], 9); } }
  for (const { wave: s } of W.foes) if (s && !s.r) { cx.beginPath(); for (let i = 0; i < RAYS; i++) cx.lineTo(s.x + Math.cos(i / RAYS * TAU) * s.L[i], s.y + Math.sin(i / RAYS * TAU) * s.L[i]); cx.closePath(); cx.globalAlpha = .2; cx.fillStyle = '#e02a2a'; cx.fill(); cx.globalAlpha = .7; cx.strokeStyle = '#ffdf6a'; cx.lineWidth = 3; cx.setLineDash([12, 12]); cx.stroke(); cx.setLineDash([]); cx.globalAlpha = 1; } else if (s) { cx.save(); cx.lineCap = 'round'; for (const [w, c, o] of [[30, '#a8641a', .55], [16, '#ffd24a', 1], [6, '#fffbe0', 1]]) { cx.globalAlpha = o * clamp((440 - s.r) / 80, 0, 1); cx.strokeStyle = c; cx.lineWidth = w; cx.beginPath(); let on = false; for (let i = 0; i <= RAYS; i++) { const a = i / RAYS * TAU, x = s.x + Math.cos(a) * s.r, y = s.y + Math.sin(a) * s.r; if (s.L[i % RAYS] > s.r) { on ? cx.lineTo(x, y) : cx.moveTo(x, y); on = true; } else on = false; } cx.stroke(); } cx.restore(); cx.globalAlpha = 1; }
}
function drawWallsTop() {
  const q = W.walls; if (!q) return; for (const b of q.B) { cx.globalAlpha = .7; cx.strokeStyle = '#ffe15a'; cx.lineWidth = 9; cx.beginPath(); cx.moveTo(b.x, b.y); cx.lineTo(b.x - Math.cos(b.a) * 74, b.y - Math.sin(b.a) * 74); cx.stroke(); cx.globalAlpha = 1; const f = Math.cos(b.a) < 0 ? -1 : 1; put('p_bolt', 58, b.x, b.y, { flip: f, rot: f > 0 ? b.a : wrapA(b.a - Math.PI) }); }
  const e = W.foes.find(e => e.trig && !e.dead); if (e) { put('trig', 30, e.x, e.y - e.f.size * .62 + (calm ? 0 : Math.sin(W.time * 6) * 3)); wayTo(e.x, e.y, '#ffd24a'); }
}

/* ---------- hình vẽ ---------- */
Object.assign(ART, {
  gatep: [['#4a3a30', 'M-16 10H16V44H-16Z', 6], ['#8f7c64', 'M-22 -10H22V14H-22Z', 6], ['#c8b490', 'M-18 -6H-4V4H-18ZM4 -6H18V4H4Z', 0], ['#e8403a', 'M-20 -14Q0 -26 20 -14L14 -8H-14Z', 5], ['#ffb03a', 'M0 -46Q14 -32 8 -22Q0 -16 -8 -22Q-13 -32 0 -46Z', 5], ['#fff3a8', 'M0 -36Q6 -28 3 -23H-3Q-6 -28 0 -36Z', 0]],
  rubble: [['#8a4a2a', 'M-40 26L-34 4L-14 0L-6 26Z', 6], ['#c8643a', 'M-10 28L-6 -14L18 -20L28 8L22 28Z', 6], ['#e89058', 'M-2 -8L14 -13L18 0L0 4Z', 0], ['#a8784a', 'M20 28L26 10L42 12L44 28Z', 5]],
  bowp: [['#7a4a24', 'M-46 -7H30V7H-46Z', 6], ['#c88a4a', 'M-40 -3H26V1H-40Z', 0], [N, 'M10 -44L-26 0L10 44', 4, '#fff3da'], [N, 'M10 -46Q34 -26 26 0Q34 26 10 46', 13, INK], [N, 'M10 -46Q34 -26 26 0Q34 26 10 46', 7, '#e8403a'], ['#ffd24a', 'M-26 -4H34V-9L48 0L34 9V4H-26Z', 5], ['#ffd24a', el(10, -45, 6), 4], ['#ffd24a', el(10, 45, 6), 4], ['#a8641a', 'M-34 -11H-22V11H-34Z', 5]],
  p_bolt: [['#a8641a', 'M-46 -5H26V5H-46Z', 5], ['#ffd24a', 'M20 -14L48 0L20 14L26 0Z', 6], ['#fff3b8', 'M26 -6L40 0L26 2Z', 0], ['#e8403a', 'M-48 -14L-28 -5V5L-48 14L-40 0Z', 5]],
  d_feath: [['#fffaf0', 'M-30 38Q-34 0 0 -26Q22 -42 36 -42Q36 -14 18 8Q0 28 -22 32Z', 6], [N, 'M-34 44Q-10 6 26 -32', 4, '#b8a890'], [N, 'M-12 14L-14 -4M0 2L0 -16M-6 22L14 14', 3, '#d8ccb8']],
});
BEAST.clayp = { w: 62, h: 56, foot: 50, draw(p, o) { // bồ câu đất nung, vết nứt, cánh gốm vỗ
  const w = [-9, -2, 8, -2][o.f], a = o.a ? 1 : 0, K = '#d8794a', D = '#a04a2a', L = '#f0a878', W1 = '#fff0dc'; p.fill(D, C(4, 30, 14, 26, 18, 32, 10, 37)); p.fill(D, P(28, 26, 24, 10 + w, 34, 6 + w, 40, 26)); p.fill(K, C(12, 30, 20, 20, 36, 18, 46, 24, 44, 36, 30, 42, 18, 39), { soft: 1 }); p.fill(L, C(26, 36, 38, 30, 43, 33, 34, 39), { line: 0 });
  p.fill(K, E(46, 18, 9, 8.6), { soft: 1 }); p.fill('#5aa88a', C(38, 24, 46, 26, 52, 24, 48, 29, 40, 29)); p.fill('#ffd24a', P(54, 16, 62, 19, 54, 22)); p.fill('#ffffff', E(48, 16, 3.4, 3.8)); p.row(a ? '#d8221c' : '#1a1020', 48, 15, 3, 3); p.row(D, 44, 11, 8, 2); p.fill(W1, P(18, 30, 14, 14 - w, 24, 8 - w, 32, 28)); p.fill('#5aa88a', P(17, 20 - w * .6, 15, 15 - w, 23, 10 - w, 26, 17 - w * .6), { line: 0 }); p.dot(D, 30, 22, 31, 23, 31, 24, 32, 25, 33, 25, 34, 26); p.row(D, 28, 42, 2, 5).row(D, 34, 41, 2, 5); } };
BEAST.goose = { w: 74, h: 78, foot: 73, draw(p, o) { // ngỗng trắng, cổ dài vươn ra, mắt gườm
  const s = SW[o.f] * 3, u = o.f % 2, a = o.a ? 1 : 0, K = '#fbf6ea', D = '#c8c0b4', O = '#ff8a2a'; for (const [x, k] of [[24, s], [36, -s]]) { p.row(O, x + k, 60, 3, 10); p.fill(O, P(x - 4 + k, 73, x + 10 + k, 73, x + 3 + k, 67)); } p.dy = -u; p.fill(D, C(4, 40, 0, 30, 10, 34, 14, 44)); p.fill(K, C(8, 48, 12, 36, 28, 32, 46, 38, 50, 52, 38, 63, 18, 62), { soft: 1 }); p.fill('#ffffff', C(16, 44, 30, 40, 40, 48, 28, 57, 14, 53)); for (const y of [46, 50]) p.row(D, 18, y, 14, 1);
  p.fill(K, C(38, 46, 40, 30, 44, 16, 52, 18, 50, 34, 50, 50)); p.dx = a * 4; p.fill(K, C(40, 18, 42, 8, 52, 5, 60, 11, 58, 22, 48, 25), { soft: 1 }); p.fill(O, a ? P(57, 9, 68, 6, 66, 13, 58, 14) : C(57, 11, 67, 12, 68, 17, 58, 19)); if (a) { p.fill(O, P(57, 17, 67, 21, 60, 22)); p.fill('#8a1a2a', P(58, 13, 65, 13, 64, 19, 58, 18), { line: 0 }); } p.row('#1a1020', 52, 12, 3, 4); p.dot('#ffffff', 52, 12); p.row('#1a1020', 49, 9, 7, 2); p.fill('#e8403a', C(42, 26, 52, 26, 51, 31, 42, 31)); p.dx = 0; p.dy = 0; } };
BEAST.snail = { w: 82, h: 72, foot: 66, draw(p, o) { // ốc sên đưa thư: mũ bưu tá, vỏ có dấu bưu điện, túi thư
  const s = SW[o.f] * 1.5, a = o.a ? 1 : 0, K = '#e8d49a', D = '#b89a5a', S1 = '#4a7ac8', S2 = '#7aa8ec'; p.fill(K, C(6 - s, 64, 14, 54, 40, 54, 62, 46, 70, 52, 68, 62, 72 + s, 66, 10, 67)); p.row(D, 12, 64, 54, 2); p.fill(S1, C(12, 44, 16, 22, 34, 14, 52, 22, 56, 42, 44, 56, 24, 56), { soft: 1 }); p.fill(S2, C(20, 40, 24, 26, 36, 22, 30, 32, 24, 44), { line: 0 }); p.fill('#2a4a8a', C(24, 38, 28, 28, 38, 28, 44, 36, 38, 46, 30, 44, 30, 37, 36, 36, 36, 40, 33, 40), { line: 0 });
  p.fill('#fff6e0', P(38, 38, 54, 34, 57, 46, 41, 50)); p.row('#e8403a', 45, 40, 4, 4); p.fill(K, C(58, 54, 56, 38, 62, 28, 72, 30, 75, 40, 72, 54), { soft: 1 }); for (const [x, y] of [[62, 14], [73, 16]]) { p.row(K, x + s, y + 4, 2, 14); p.fill('#ffffff', E(x + 1 + s, y + 2, 4.4, 4.6)); p.row(a ? '#d8221c' : '#1a1020', x + 1 + s, y + 1, 3, 4); } p.fill('#2a4a8a', C(56, 29, 58, 21, 70, 20, 78, 27, 78, 31, 58, 32)); p.row('#ffd24a', 64, 25, 5, 3); if (a) p.fill('#8a3a2a', E(71, 45, 3.4, 4)); else { p.row('#8a5a3a', 67, 45, 7, 1); p.dot('#8a5a3a', 74, 44); } p.fill('#ff9a8a', E(64, 42, 2.6, 1.8), { line: 0 }); } };
BEAST.wallf = { w: 62, h: 74, foot: 58, draw(p, o) { // hoa tường vi nhút nhát, mọc từ kẽ gạch, che mặt bằng lá
  const s = SW[o.f] * 2, a = o.a ? 1 : 0, G = '#4a9a4a', D = '#2f6a34', F = '#ff9ac8', F2 = '#e85a9a'; p.fill('#c8643a', P(14, 60, 48, 60, 46, 70, 16, 70)); p.row('#e89058', 20, 62, 10, 3).row('#e89058', 34, 65, 9, 3); p.fill(D, C(28, 62, 27 + s, 48, 29 + s, 36, 34 + s, 36, 33 + s, 48, 35, 62)); p.fill(G, C(28, 54, 14, 56, 8, 46, 18, 44, 27, 49)); p.fill(G, C(34, 54, 48, 57, 55, 46, 45, 43, 35, 49)); p.dx = s;
  for (let i = 0; i < 7; i++) { const q = i / 7 * TAU + .2; p.fill(i % 2 ? F : F2, E(31 + Math.cos(q) * 15, 24 + Math.sin(q) * 14, 8.6, 8)); } p.fill('#ffe08a', E(31, 24, 12, 11.4), { soft: 1 }); for (const x of [27, 36]) { if (a) { p.fill('#ffffff', E(x, 22, 3.6, 4)); p.row('#d8221c', x, 21, 3, 3); } else { p.row('#1a1020', x - 1, 22, 4, 2); p.dot('#1a1020', x - 2, 21); } } p.fill('#ff8a7a', E(23, 28, 2.8, 2), { line: 0 }); p.fill('#ff8a7a', E(39, 28, 2.8, 2), { line: 0 }); p.fill('#8a2a3a', E(31, 30, a ? 4.6 : 1.8, a ? 4 : 1.4), { line: 0 }); if (!a) p.fill(G, C(33, 33, 44, 26, 48, 33, 40, 38)); p.dx = 0; } };
BEAST.roost = { w: 76, h: 80, foot: 75, draw(p, o) { // gà trống trắng thành tinh: mào lửa, đuôi cong, cựa sắt
  const s = SW[o.f] * 3, u = o.f % 2, a = o.a ? 1 : 0, K = '#fffaf0', D = '#d0c4c8', R1 = '#e8302a', Y = '#ffb82a'; for (const [x, k] of [[28, s], [38, -s]]) { p.row(Y, x + k, 62, 3, 10); p.fill(Y, P(x - 5 + k, 75, x + 10 + k, 75, x + 3 + k, 70)); p.dot('#8a8a9a', x - 2 + k, 67, x - 3 + k, 66); } p.dy = -u - a * 2; for (const [c, k] of [['#3a4a8a', 0], ['#5a7ac8', 6], [K, 12]]) p.fill(c, C(20, 48, 2 + k, 38, 2 + k, 12 + k, 14 + k, 8 + k, 12 + k, 26, 26, 38)); p.fill(K, C(16, 48, 24, 36, 42, 36, 54, 46, 50, 60, 36, 66, 22, 62), { soft: 1 }); p.fill(D, C(22, 50, 34, 44, 40, 54, 28, 60)); p.fill('#ffffff', C(24, 50, 33, 46, 36, 53, 28, 57), { line: 0 });
  p.fill(K, C(40, 46, 42, 24, 52, 18, 58, 28, 56, 50), { soft: 1 }); p.fill(D, P(42, 40, 46, 46, 50, 40, 54, 46, 57, 40, 55, 50, 44, 50), { line: 0 }); p.fill(R1, C(42, 18, 38, 8, 45, 10, 46, 2, 52, 8, 58, 2, 59, 10, 64, 10, 59, 20)); p.fill(K, E(51, 22, 9.4, 9), { soft: 1 }); p.fill('#ffffff', E(53, 20, 3.6, 4)); p.row('#d8221c', 54, 19, 3, 4); p.row('#1a1020', 49, 15, 8, 2); if (a) { p.fill(Y, P(59, 18, 71, 12, 62, 23)); p.fill(Y, P(59, 26, 69, 31, 58, 30)); p.fill('#8a1a2a', P(60, 21, 66, 19, 66, 27, 59, 27), { line: 0 }); } else p.fill(Y, P(59, 20, 70, 25, 59, 28)); p.fill(R1, C(54, 29, 60, 29, 60, 38, 55, 37)); p.dy = 0; } };
BEAST.spyy = { w: 66, h: 80, foot: 75, draw(p, o) { // gián điệp: nón lá sụp, áo choàng đen, kính râm, bước rón rén
  const s = SW[o.f] * 4, u = UP[o.f], a = o.a ? 1 : 0, K = '#e8b88a', B = '#2a2a44', L = '#4a4a74'; for (const [x, k] of [[24, s], [35, -s]]) p.fill('#1a1a2a', C(x + k, 62, x + 9 + k, 62, x + 13 + k, 74, x - 1 + k, 75)); p.dy = -u; p.fill(B, C(20, 36, 33, 30, 46, 36, 54, 66, 34, 70, 12, 66), { soft: 1 }); p.fill(L, C(24, 40, 32, 36, 29, 62, 18, 64), { line: 0 }); p.fill('#e8403a', C(20, 34, 34, 38, 47, 33, 47, 39, 34, 44, 21, 40)); p.fill(B, C(44, 40, 58, 42 - a * 8, 60, 48 - a * 8, 46, 52)); p.fill(K, E(59, 46 - a * 8, 4, 4)); p.fill(K, E(34, 24, 12, 11), { soft: 1 }); p.fill('#14141e', C(24, 22, 34, 24, 47, 21, 46, 28, 38, 29, 35, 26, 32, 29, 25, 28)); p.row('#7a8ac8', 28, 23, 4, 1).row('#7a8ac8', 40, 23, 4, 1); p.row('#7a4a3a', 34, 32, 6, 1); if (a) p.row('#ffffff', 34, 31, 6, 2);
  p.fill('#e8cc7a', P(8, 20, 34, 0, 60, 20, 52, 23, 34, 19, 16, 23)); p.fill('#c8a04a', P(34, 0, 60, 20, 52, 23, 36, 19), { line: 0 }); for (const [x, y] of [[20, 16], [28, 11], [42, 11], [50, 16]]) p.dot('#a8782a', x, y, x + 1, y); p.dy = 0; } };
BEAST.rampg = { w: 118, h: 104, foot: 98, draw(p, o) { // voi công thành: giáp gỗ, búa phá cổng gắn trên ngà
  const s = SW[o.f] * 4, u = o.f % 2, a = o.a ? 1 : 0, K = '#8a92a8', D = '#5a627a', L = '#b0b8cc', B = '#8a5230'; for (const [x, k] of [[24, -s], [64, s]]) p.fill(D, C(x, 66, x + 17, 66, x + 16 + k, 92, x + 18 + k, 98, x - 2 + k, 98)); p.dy = -u; p.fill(D, C(12, 52, 4, 60 + s, 6, 72, 10, 70, 10, 60)); p.fill(K, C(10, 60, 14, 38, 34, 26, 62, 26, 82, 40, 84, 62, 70, 78, 26, 78), { soft: 1 }); p.fill('#d8342e', C(24, 34, 44, 25, 62, 27, 66, 58, 30, 62)); p.fill('#ffd24a', C(27, 54, 66, 51, 66, 58, 30, 62), { line: 0 }); p.fill('#ffd24a', E(46, 42, 6, 6)); p.fill('#d8342e', E(46, 42, 2.6), { line: 0 }); p.dy = 0;
  for (const [x, k] of [[14, s], [52, -s]]) { p.fill(K, C(x, 68, x + 18, 68, x + 17 + k, 92, x + 19 + k, 98, x - 3 + k, 98)); for (const q of [2, 7, 12]) p.row('#f0ead8', x + q + k, 95, 3, 3); } p.dy = -u - a * 3; p.fill(D, C(60, 30, 48, 22, 46, 48, 58, 60, 68, 50)); p.fill('#d89aa8', C(60, 34, 53, 30, 52, 46, 60, 52), { line: 0 }); p.fill(K, C(62, 28, 78, 16, 96, 24, 98, 44, 88, 58, 70, 54), { soft: 1 }); p.fill(L, C(76, 22, 90, 24, 92, 34, 80, 34), { line: 0 }); p.fill('#d8342e', C(68, 22, 80, 12, 95, 20, 92, 26, 80, 20, 70, 28)); p.fill('#ffd24a', E(83, 18, 3.6));
  p.fill('#ffffff', E(84, 34, 4.4, 4.6)); p.row(a ? '#d8221c' : '#1a1020', 85, 33, 3, 4); p.row('#1a1020', 79, 28, 10, 2); const t = a ? -16 : 0; p.fill(K, C(90, 42, 98, 46, 102, 62 + t, 110, 66 + t, 106, 74 + t, 94, 70 + t, 88, 56)); p.fill('#fff6dc', C(80, 50, 94, 58, 108, 50, 104, 60, 90, 66, 78, 58)); p.fill(B, P(84, 60, 116, 54, 118, 66, 86, 72)); p.fill('#5a627a', P(108, 54, 118, 52, 119, 68, 110, 70)); p.row('#c88a4a', 88, 63, 18, 2); p.dy = 0; } };
const shellOf = (p, x, y, k, spin = 0) => { // mai rùa vàng: giữa là ngôi sao trống đồng, quanh là vảy
  const Y = '#ffc93a', D = '#a8641a', L = '#fff0a0', G = '#e0982a', e = (a, b, c, d) => E(x + a * k, y + b * k, c * k, d * k); p.fill(D, e(0, 6, 74, 54)); p.fill(Y, e(0, 0, 70, 50), { soft: 1 }); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + spin; p.fill(G, C(...[-.3, -.1, .1, .3, .2, -.2].flatMap((b, j) => { const r = j < 4 ? 1 : .62; return [x + Math.cos(a + b) * 62 * k * r, y + Math.sin(a + b) * 43 * k * r]; }))); } p.fill(D, e(0, -2, 33, 24)); p.fill(Y, e(0, -4, 30, 21)); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + spin, b = .2; p.fill(i % 2 ? '#e8403a' : '#c82a2a', P(x + Math.cos(a - b) * 8 * k, y - 4 * k + Math.sin(a - b) * 6 * k, x + Math.cos(a) * 25 * k, y - 4 * k + Math.sin(a) * 17 * k, x + Math.cos(a + b) * 8 * k, y - 4 * k + Math.sin(a + b) * 6 * k), { line: 0 }); } p.fill(L, e(0, -4, 7, 5)); p.fill(L, C(x - 48 * k, y - 26 * k, x - 20 * k, y - 43 * k, x + 8 * k, y - 45 * k, x - 16 * k, y - 38 * k, x - 42 * k, y - 20 * k), { line: 0 }); };
BEAST.kimshell = { w: 190, h: 190, foot: 160, as: 'kimquy', draw(p, o) { p.fill('#7a5a2a', E(95, 98, 78, 74)); shellOf(p, 95, 94, 1.14); for (const [x, y] of [[30, 60], [160, 60], [30, 132], [160, 132]]) p.fill('#5a8a4a', E(x, y, 9, 8)); } };
BEAST.kimquy = { w: 226, h: 196, foot: 184, draw(p, o) { // Rùa Vàng: mai trống đồng, râu bạc, đội mặt trời bị che trên lưng
  const s = SW[o.f] * 5, u = o.f % 2, a = o.a ? 1 : 0, K = '#7aa85a', D = '#4a7a3a', L = '#b8d888', Y = '#ffc93a'; p.fill(D, C(22, 140, 6, 144 + s, 2, 152, 14, 154, 28, 150)); for (const [x, k] of [[36, -s], [132, s]]) { p.fill(D, C(x, 134, x + 32, 134, x + 34 + k, 164, x + 38 + k, 180, x - 6 + k, 180, x + k, 162)); }
  p.dy = -u * 2; p.fill('#8a6a3a', C(24, 138, 60, 128, 150, 128, 178, 140, 166, 162, 100, 168, 36, 160)); p.row('#c8a45a', 50, 150, 100, 3); shellOf(p, 98, 104, 1.12); p.dy = 0;
  for (const [x, k] of [[58, s], [152, -s]]) { p.fill(K, C(x, 142, x + 34, 140, x + 36 + k, 168, x + 42 + k, 184, x - 6 + k, 184, x + k, 168)); for (const q of [0, 11, 22]) p.fill('#fff6dc', C(x + q + k, 184, x + 4 + q + k, 176, x + 9 + q + k, 184)); for (const [i, j] of [[8, 150], [20, 154], [12, 163]]) p.fill(L, E(x + i, j, 4, 3), { line: 0 }); }
  p.dy = -u * 2 - a * 5; p.fill(K, C(150, 126, 160, 96, 168, 70, 196, 74, 196, 100, 188, 130, 168, 144)); for (const y of [96, 108, 120]) p.row(D, 164, y, 16, 2); p.fill(K, C(156, 62, 162, 38, 186, 26, 212, 34, 222, 56, 214, 78, 190, 88, 164, 82), { soft: 1 }); p.fill(L, C(180, 76, 204, 70, 216, 66, 208, 80, 190, 86), { line: 0 }); p.fill(Y, C(162, 40, 168, 22, 178, 30, 188, 12, 198, 28, 210, 22, 212, 38, 190, 32)); p.fill('#e8403a', E(188, 26, 4, 4.4)); for (const [x, y] of [[164, 58], [168, 68], [172, 50]]) p.fill(L, E(x, y, 3, 2.4), { line: 0 });
  for (const x of [186, 208]) { p.fill('#fffbe8', E(x, 54, 8, a ? 9 : 7)); p.fill(a ? '#ff7a1a' : '#4a2a0a', E(x + 2, 55, 3.6, a ? 6 : 4.6), { line: 0 }); p.dot('#ffffff', x + 1, 51, x + 1, 52); } p.fill('#fffaf0', C(174, 46, 184, 38, 198, 44, 196, 48, 184, 45, 176, 51)); p.fill('#fffaf0', C(202, 44, 212, 38, 222, 46, 220, 50, 211, 45, 203, 48)); if (a) p.fill('#7a1a2a', C(186, 70, 202, 68, 218, 68, 212, 82, 198, 86, 188, 80)); else { p.row('#2f5a2a', 190, 72, 24, 2); p.dot('#2f5a2a', 188, 71, 214, 71, 215, 70); } p.dot('#2f5a2a', 206, 64, 212, 64); p.fill('#fffaf0', C(184, 82, 196, 88, 210, 82, 212, 100, 202, 122, 198, 108, 192, 116, 188, 100)); for (const x of [194, 202]) p.row('#d0c8c0', x, 92, 1, 14); p.dy = 0; } };
BEAST.d_turt = { w: 92, h: 62, foot: 40, draw(p, o) { const s = SW[o.f || 0] * 2, K = '#8ac86a'; for (const [x, y, k] of [[22, 12, s], [62, 12, -s], [22, 48, -s], [62, 48, s]]) p.fill(K, E(x + k, y, 9, 7)); p.fill(K, C(74, 24, 84, 20, 92, 28, 84, 38, 74, 36), { soft: 1 }); p.row('#1a1020', 84, 25, 2, 3).row('#1a1020', 84, 32, 2, 3); p.fill(K, P(8, 28, 0, 31, 8, 34)); p.fill('#3a7a4a', E(42, 31, 35, 25)); p.fill('#5aa85a', E(42, 29, 32, 21), { soft: 1 }); p.fill('#8ad878', P(32, 20, 52, 20, 60, 29, 52, 38, 32, 38, 24, 29)); for (const [x, y] of [[20, 20], [20, 38], [64, 20], [64, 38]]) p.fill('#3a7a4a', E(x, y, 4, 3), { line: 0 }); } };

/* ---------- cảnh nền và mặt sân ---------- */
LANDS.loa = { draw(L, x, y) { // bình minh trên thành ốc: ba vòng lũy chồng lên nhau, nỏ thần trên đỉnh, Rùa Vàng nổi lên giữa hào nước
  L.sky(['#2a3a6a', '#7a5a8a', '#f08a5a', '#ffd88a'], 0, y - 22).stars(16, y - 96).sun(x + 78, y - 46, 17, '#fff0b0', '#ffb86a').range(y - 20, hills(20, 40, 8), '#5a4a7a', '#8a6a8a'); for (const [q, h] of [[-142, 70], [-128, 84], [144, 78], [130, 58]]) L.bamboo(x + q, y - 14, h, '#4a8a4a');
  const lift = [[104, 34, '#6a6a3a', '#a0a05a', '#4a4a2a'], [74, 28, '#a84a2a', '#d87a4a', '#6a2f1e'], [44, 24, '#c88a3a', '#f0c060', '#7a4a1e']]; let Y = y - 8; for (const [w, h, a, b, d] of lift) { L.fill(d, C(x - w - 8, Y, x - w, Y - h, x, Y - h - 6, x + w, Y - h, x + w + 8, Y)); L.fill(a, C(x - w - 4, Y - 1, x - w + 3, Y - h + 3, x, Y - h - 3, x + w - 3, Y - h + 3, x + w + 4, Y - 1), { line: 0 }); for (let i = -w + 4; i < w - 4; i += 9) { L.row(b, x + i, Y - h + 5, 6, 3); L.row(d, x + i + 4, Y - h + 12, 5, 1); L.row(d, x + i, Y - h + 17, 5, 1); } for (let i = -w; i <= w; i += 12) L.row(b, x + i - 3, Y - h - 5, 6, 6); const g = w === 74 ? -30 : w === 104 ? 38 : 6; L.fill('#1c1424', C(x + g - 8, Y + 1, x + g - 8, Y - 13, x + g, Y - 18, x + g + 8, Y - 13, x + g + 8, Y + 1)); Y -= h; }
  L.row('#5a3420', x - 2, Y - 26, 5, 22); L.fill('#e8403a', C(x - 26, Y - 26, x - 12, Y - 36, x + 4, Y - 38, x + 20, Y - 36, x + 32, Y - 26, x + 20, Y - 31, x + 4, Y - 33, x - 12, Y - 31)); L.fill('#ffd24a', P(x + 1, Y - 56, x + 7, Y - 46, x + 4, Y - 46, x + 4, Y - 12, x + 1, Y - 12, x + 1, Y - 46, x - 3, Y - 46)); for (const [q, c] of [[-60, '#e8403a'], [64, '#ffd24a'], [-94, '#ffd24a']]) { L.row('#5a3420', x + q, y - 62, 2, 30); L.fill(c, P(x + q + 2, y - 62, x + q + 16, y - 57, x + q + 2, y - 51)); }
  L.water(y - 10, y + 4, ['#3a8a8a', '#2a6a7a', '#1f5060'], '#ffe0a0', x); L.fill('#a8641a', C(x - 74, y + 1, x - 68, y - 12, x - 48, y - 18, x - 28, y - 12, x - 22, y + 1)); L.fill('#ffc93a', C(x - 70, y, x - 64, y - 11, x - 48, y - 15, x - 32, y - 11, x - 26, y), { line: 0 }); for (const q of [-60, -49, -38]) L.fill('#e0982a', E(x + q, y - 7, 4, 3), { line: 0 }); L.fill('#7aa85a', C(x - 24, y, x - 22, y - 10, x - 12, y - 14, x - 5, y - 8, x - 8, y - 1)); L.dot('#1a1020', x - 12, y - 9, x - 12, y - 8); L.row('#fffaf0', x - 15, y - 3, 5, 3);
  L.ground(y, '#5a6a3a', '#a8b85a', ['#4a5a2e', '#7a8a44']).grass(y, '#8aa84a', .8); } };
FLOOR.loa = p => { // bốn lối đi bốn màu đất: sân gạch, đường nện, bãi cỏ; hào nước ngoài cùng. Tường tự vẽ riêng vì nó xoay
  const K = WALLS.map(w => w.r / FT); disk(p, FR + 28, (u, v, d) => { const a = Math.atan2(v, u), w = wob(a * 8 + 40, 5) * 6; return d > FR + 24 + w ? 0 : d > FR + 19 + w ? '#5a6a3a' : d > FR + 4 ? (Math.sin(d * 1.3 + Math.sin(a * 20) * 1.6) > .9 ? '#6ac0c0' : blot(u, v, 14) > .55 ? '#348a92' : '#2c7a84') : '#4a3a2a'; });
  disk(p, FR, (u, v, d, b) => { const n = blot(u, v, 26) + b * .06, z = K.findIndex(k => d < k); if (z === 0) { const r = Math.floor(d / 9), a = Math.floor((Math.atan2(v, u) + Math.PI) * (r * 1.4 + 2) + (r % 2) * .5); return d % 9 < 1 ? '#a88c68' : hsh(r * 9 + a * 5) > .7 ? '#ccb490' : '#c0a680'; } if (z === 1) return n > .62 ? '#d2ae78' : n > .42 ? '#c69f68' : '#ba925c'; if (z === 2) return n > .6 ? '#a8b468' : n > .4 ? '#9aa85c' : '#8c9c52'; return n > .62 ? '#7f9c54' : n > .42 ? '#728f4a' : '#668342'; });
  for (let i = 0; i < 170; i++) { const a = hsh(i) * TAU, r = FR * .96 * Math.sqrt(hsh(i + 90)), x = Math.round(FC + Math.cos(a) * r), y = Math.round(FC + Math.sin(a) * r), z = K.findIndex(k => r < k); if (K.some(k => Math.abs(r - k) < 11)) continue; if (z === 1) { p.row('#a87e4a', x, y, 3 + i % 4, 1); if (i % 5 === 0) p.fill('#e0c498', E(x, y, 3, 2), { flat: 1 }); } else if (z) for (const [q, h] of [[-3, 3], [0, 5], [3, 4]]) for (let k = 0; k < h; k++) p.dot(z === 2 ? '#c4cc84' : '#9cba66', x + q, y - k); }
  for (let i = 0; i < 22; i++) { const z = i % 2 ? 2 : 3, a = i * 2.4, r = z === 2 ? (K[1] + K[2]) / 2 + (hsh(i) - .5) * 30 : (K[2] + FR) / 2 + (hsh(i) - .5) * 14, x = FC + Math.cos(a) * r, y = FC + Math.sin(a) * r; p.fill('#e8d8b8', E(x, y, 5, 4), { flat: 1 }); for (let k = 0; k < 22; k++) { const t = k / 4, q = k / 22 * 3.6; p.dot('#a88a6a', Math.round(x + Math.cos(t) * q), Math.round(y + Math.sin(t) * q * .8)); } } // vỏ ốc rải trên cỏ
  around(30, FR * 1.012, (x, y, a, i) => { x = Math.round(x); y = Math.round(y); if (i % 5 === 0) { p.row('#5a3420', x, y - 22, 2, 24); p.fill(['#e8403a', '#ffd24a', '#3aa88a'][i / 5 % 3], P(x + 2, y - 22, x + 16, y - 17, x + 2, y - 11)); } else { p.fill('#7a5a3a', P(x - 5, y + 5, x - 5, y - 4, x, y - 9, x + 5, y - 4, x + 5, y + 5)); p.row('#a8845a', x - 3, y - 3, 2, 7); } });
};
