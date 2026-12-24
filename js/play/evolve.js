// Plot Twist: 8 tướng có sẵn từ đầu, mỗi tướng một việc lấy từ chính truyện của mình. Làm xong giữa ván thì đổi hẳn
// hình dạng và mạnh lên tới hết ván. Tướng mua bằng xu thì không có (chủ dự án chốt như vậy).
// run.evo = { n: làm được bao nhiêu, on: đã đổi dạng chưa }. Hình mới là HERO['<id>+'], vẽ ở cuối file.
// s: việc cần làm, n: đủ bao nhiêu, w: đổi dạng xong thì được gì, k và st: cộng thêm như tài năng.
const EVO = {
  giong: { name: 'Hot to Trot', ic: 'ev_horse', s: 'Pick up the iron horse, the iron armor and the iron rod', n: 3, w: 'Rides an iron horse that breathes fire and burns the ground behind it.', k: { trail: 1, mount: 1 }, st: { spd: .1, armor: 1 } },
  tam: { name: 'Queen of Hurts', ic: 'ev_crown', s: 'Come back to life 2 times', n: 2, w: 'Eight razor petals circle the queen and cut everything they touch.', k: { petals: 8 }, st: { regen: .3 } },
  thachsanh: { name: 'String Theory', ic: 'ev_string', s: 'Beat 120 frozen monsters', n: 120, w: 'Golden strings tie frozen monsters together. Hit one and they all feel it.', k: { chord: 6, songT: .5 }, st: {} },
  samurai: { name: 'Final Cut', ic: 'ev_cut', s: 'Beat 60 monsters with charged hits', n: 60, w: 'Every quick draw also cuts the whole arena in two.', k: { cut: 26 }, st: { spd: .08 } },
  viking: { name: 'Valhalla Back', ic: 'ev_wing', s: 'Beat 80 monsters while below half HP', n: 80, w: 'Once per wave he refuses to die: 4 seconds he cannot fall, and every kill heals him.', k: { valhalla: 4 }, st: { dmg: .1 } },
  caoboi: { name: 'Sixth Sense', ic: 'ev_six', s: 'Beat 40 monsters with the sixth shot', n: 40, w: 'The sixth shot fires at six monsters at once.', k: { fan6: 5 }, st: { crit: .05 } },
  xacuop: { name: 'Beetlemania', ic: 'ev_scarab', s: 'Raise 120 scarabs', n: 120, w: 'Every 16 scarabs, a giant golden one tramples across the arena.', k: { khepri: 16 }, st: {} },
  ngokhong: { name: 'Staff Meeting', ic: 'ev_staff', s: 'Let your clones beat 81 monsters', n: 81, w: 'When a clone leaves, a giant staff drops on the crowd.', k: { drop: 34 }, st: {} },
};
const EVO_RUSH = { s: 'Beat 4 bosses', n: 4 }; // Boss Rush không có quái nhỏ, nên mọi tướng chung một việc
const evoOf = r => r && !isTale(r) && EVO[r.char] || null, evoOn = r => !!r?.evo?.on && !!EVO[r.char];
const evoTask = r => r.rush ? EVO_RUSH : EVO[r.char], evoN = r => Math.min(evoTask(r).n, r.evo?.n || 0);
const lookOf = r => r.vil || r.char + (evoOn(r) ? '+' : nightOf(r) ? '~' : sewLook(r) + hydLook(r)), baseId = id => id.replace(/[+~]|#.*/, ''); // '#...' là các bộ phận khâu trên người Let's Be Frank
function evoAdd(run, add) { if (evoOn(run)) add(EVO[run.char].st); }
function evoKit(run, k) { if (evoOn(run)) for (const [q, v] of Object.entries(EVO[run.char].k)) k[q] = (k[q] || 0) + v; }
function goodEvo(r) { // ván lưu cũ chưa có thì Rebloom tính luôn những lần đã sống lại
  const e = r.evo; if (!EVO[r.char] || e && !(e.n >= 0 && isFinite(e.n))) delete r.evo; else if (e) r.evo = { n: Math.floor(e.n), on: e.on ? 1 : 0 }; else if (r.char === 'tam' && r.deaths > 0 && !r.rush) r.evo = { n: Math.min(1, r.deaths), on: 0 };
}

/* ---------- làm việc ---------- */
function evoTick(who, n = 1) { // tướng who vừa làm thêm được n
  const r = G.run, q = evoOf(r); if (!q || r.char !== who || r.rush || r.gym || evoOn(r)) return; evoUp(n);
}
function evoUp(n) {
  const r = G.run, e = r.evo ||= { n: 0, on: 0 }, T = evoTask(r).n, was = e.n; e.n = Math.min(T, e.n + n); if (T < 9 || Math.floor(e.n / T * 4) > Math.floor(was / T * 4)) { W.evoPop = .5; if (e.n < T) say(W.p.x, W.p.y - 62, `${Math.floor(e.n)}/${T}`, '#ffd23f', 1); }
  if (e.n >= T) evolve();
}
function evoKill(e, o) { // con quái e vừa gục vì đòn o
  const c = G.run.char; if (c === 'thachsanh' ? e.ice > 0 : c === 'samurai' ? W.p.iai > 0 && !o.dot && !o.pal : c === 'viking' ? W.p.hp < W.s.hp / 2 : c === 'caoboi' ? o.hot : c === 'ngokhong' && o.cl) evoTick(c);
  if (W.odin > 0) { heal(2); W.fx.push({ k: 'line', x: e.x, y: e.y, vx: (W.p.x - e.x) * 4, vy: (W.p.y - e.y) * 4, t: .2, T: .2, c: '#8fe8ff' }); }
}
const evoBoss = () => { const r = G.run; if (r.rush && evoOf(r) && !evoOn(r) && !r.gym) evoUp(1); };
function evoPower() { const was = W.s.hp; W.k = kit(G.run); W.s = stats(G.run); G.run.max = W.s.hp; W.p.hp = Math.min(W.s.hp, W.p.hp + Math.max(0, W.s.hp - was)); }
function evolve() { // khoảnh khắc đổi dạng: khựng lại, sáng loá, quái dạt ra
  const r = G.run, p = W.p, q = EVO[r.char]; r.evo = { n: evoTask(r).n, on: 1 }; evoPower(); W.evoT = 1.2; p.inv = Math.max(p.inv, 2); if (!(p.hp <= 0)) heal(Math.round(W.s.hp * .3)); W.bad = [];
  act(p, 'grow', .9); for (const l of [120, 260, 420]) ring(p.x, p.y, l, l === 260 ? '#fff' : '#ffd23f', .4 + l / 900); puff(p.x, p.y, '#ffd23f', 30); W.fx.push({ k: 'flash', x: p.x, y: p.y, r: 260, t: .25, T: .25 }); jolt(12); W.punch = 1; W.cut = .6; if (lively()) { W.stop = .3; W.slowT = .7; }
  for (const e of foesIn(300)) { const l = hyp(e.x - p.x, e.y - p.y) || 1; hurtFoe(e, (e.f.boss ? 60 : 24) * ultD(), (e.x - p.x) / l * 620, (e.y - p.y) / l * 620, { big: 1, c: '#ffe15a' }); }
  if (!r.gym) flag('evo', r.char); if (!G.manual) { S.big(); [392, 523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, f * 1.01, .5, 'triangle', .1, i * .08)); cutIn(q.name); checkAch(); } W.wear && suitUp(r);
}

/* ---------- mỗi bước ---------- */
const PIECES = ['ev_horse', 'ev_armor', 'ev_rod'], PIECE_SAY = ['Neigh!', 'Clank!', 'Heavy!'];
const petalR = () => 122 + Math.sin(W.time * 1.7) * 26, petalAt = (i, n) => { const a = W.time * 2.3 + i / n * TAU, l = petalR(); return [W.p.x + Math.cos(a) * l, W.p.y - 6 + Math.sin(a) * l, a]; };
function stepEvo(dt) {
  const r = G.run, p = W.p, k = W.k; if (!EVO[r.char]) return; W.evoT = Math.max(0, (W.evoT || 0) - dt); W.evoPop = Math.max(0, (W.evoPop || 0) - dt); if (W.over) return;
  if (r.char === 'giong' && !evoOn(r) && evoOf(r) && !r.rush && !r.gym) { // mỗi wave trời gửi xuống một món, chưa nhặt thì wave sau rơi lại
    if (!W.iron && !W.boss && r.wave > 0 && W.time > 4 && !W.ironN) { W.ironN = 1; const a = rnd(TAU), q = { i: Math.min(2, r.evo?.n || 0), x: p.x + Math.cos(a) * 330, y: p.y + Math.sin(a) * 330, t: 1 }; keep(q, 90); if (hyp(q.x - p.x, q.y - p.y) < 170) { q.x = -p.x * .5; q.y = -p.y * .5 + 90; } W.iron = q; }
    const q = W.iron; if (q) { const was = q.t; q.t -= dt; if (was > 0 && q.t <= 0) { ring(q.x, q.y, 120, '#c8d4e8', .4); puff(q.x, q.y + 10, '#d8b98a', 14); jolt(7); S.boom(); for (const e of foesIn(110, q.x, q.y)) shove(e, 30, 300); } if (q.t <= 0 && hyp(q.x - p.x, q.y - p.y) < 46) { W.iron = null; say(p.x, p.y - 84, PIECE_SAY[q.i], '#d8e6f8', 1); ring(p.x, p.y, 90, '#c8d4e8', .4); S.up(); evoTick('giong'); } }
  }
  if (!evoOn(r)) return;
  if (k.mount) { // ngựa sắt phun lửa về phía trước
    const b = W.neigh; if (b) { b.t -= dt; if ((b.n -= dt) <= 0) { b.n += .13; const c = Math.cos(b.a), s = Math.sin(b.a); for (const e of foesIn(250)) { const dx = e.x - p.x, dy = e.y - p.y, l = hyp(dx, dy) || 1; if ((dx * c + dy * s) / l < .82 && l > e.r + 34) continue; hurtFoe(e, 7 * ultD(), dx / l * 70, dy / l * 70, { dot: 1, c: '#ffb04a' }); if (!e.dead) afflict(e, 'burn', 7 * ultD()); } } if (b.t <= 0) W.neigh = null; }
    else if ((W.neighT = (W.neighT ?? 1) - dt) <= 0) { const e = nearest(p.x, p.y, 230); if (!e) W.neighT = .15; else { W.neighT = 3; W.neigh = { a: Math.atan2(e.y - p.y, e.x - p.x), t: .75, T: .75, n: 0 }; if (!p.moving) p.face = Math.sign(e.x - p.x) || p.face; if (!quiet('neigh', .3)) { noise(380, 1700, .6, .32, .8); tone(700, 380, .3, 'sawtooth', .04); } } }
  }
  if (k.petals) for (let i = 0; i < k.petals; i++) { const [x, y] = petalAt(i, k.petals); for (const e of W.foes) if (!e.dead && !(e.down > 0) && !(e.ptT > W.time) && hyp(e.x - x, e.y - y) < e.r + 17) { e.ptT = W.time + .42; const a = Math.atan2(e.y - p.y, e.x - p.x); hurtFoe(e, 13 * ultD(), Math.cos(a) * 90, Math.sin(a) * 90, { c: '#ffb3c8' }); if (!quiet('petal', .07)) tone(1500 + i * 90, 900, .06, 'triangle', .025); } }
  if (k.chord) { W.pluckT = Math.max(0, (W.pluckT || 0) - dt); W.hum = Math.max(0, (W.hum || 0) - dt); }
  if (W.odin > 0) { W.odin -= dt; p.hp = Math.max(1, p.hp); if (W.odin <= 0) { W.odin = 0; p.inv = Math.max(p.inv, 1); ring(p.x, p.y, 150, '#8fe8ff', .4); say(p.x, p.y - 62, 'Not today', '#8fe8ff', 1); } }
  for (const c of W.cuts || []) if ((c.t -= dt) <= 0) { c.end = 1; for (const s of [0, Math.PI]) evoSlash(c, c.a + s); jolt(6); if (!quiet('slash', .1)) { noise(5200, 900, .2, .3, 1.4); tone(2200, 300, .16, 'triangle', .08); } } if (W.cuts) W.cuts = W.cuts.filter(c => !c.end);
  for (const s of W.staffs || []) { const was = s.t; s.t -= dt; if (was > 0 && s.t <= 0) { const o = 118; ring(s.x, s.y, o, '#ffd23f', .35); puff(s.x, s.y + 8, '#d8b98a', 12); puff(s.x, s.y, '#ffd23f', 6); jolt(7); S.boom(); for (const e of foesIn(o, s.x, s.y)) { const l = hyp(e.x - s.x, e.y - s.y) || 1; hurtFoe(e, k.drop * ultD(), (e.x - s.x) / l * 260, (e.y - s.y) / l * 260, { big: 1, c: '#ffe15a' }); if (!e.dead) afflict(e, 'stun'); } } } if (W.staffs) W.staffs = W.staffs.filter(s => s.t > -.55);
}
// Strumjack: chạm một con đang đóng băng là cả dàn dây rung lên. Có nhịp nghỉ ngắn, nếu không vũ khí quét rộng sẽ nhân lên vô tận.
const strung = () => W.foes.filter(e => !e.dead && !(e.down > 0) && (e.ice > 0 || e.sung > W.time));
function pluck(e) {
  if (W.pluckT > 0 || W.over) return; const L = strung(); if (L.length < 2 && !e.f.boss) return; W.pluckT = .24; W.hum = .3; const d = W.k.chord * ultD(); if (!quiet('pluck', .1)) { const n = [392, 440, 494, 587, 659][W.pluckN = ((W.pluckN || 0) + 1) % 5]; tone(n, n * .99, .3, 'triangle', .07); }
  for (const q of L) hurtFoe(q, d, 0, 0, { dot: 1, c: '#ffe15a' });
}
// Stillblade: vạch một đường qua hết sân, một nhịp sau mới đứt
function evoCut(a) { const p = W.p; (W.cuts ||= []).push({ x: p.x, y: p.y, a, t: .26, T: .26 }); }
function evoSlash(q, a) { const c = Math.cos(a), s = Math.sin(a); for (const e of W.foes) { if (e.dead || e.down > 0) continue; const u = (e.x - q.x) * c + (e.y - q.y) * s, v = Math.abs((e.y - q.y) * c - (e.x - q.x) * s); if (u > 0 && v < e.r + 24) { W.fx.push({ k: 'slit', x: e.x, y: e.y, a, r: e.r * 2.2, c: '#ff3b4e', t: .24, T: .24 }); hurtFoe(e, W.k.cut * W.k.iai * ultD() * .5, c * 60, s * 60, { big: 1, c: '#ff8a9a' }); } } }
// Grudgebeard: đáng lẽ gục thì đứng dậy đánh tiếp vài giây, mỗi wave một lần
function evoSave() { const p = W.p; if (!W.k.valhalla || W.odinN || W.won) return false; W.odinN = 1; W.odin = W.k.valhalla; p.hp = 1; p.inv = .5; act(p, 'rise', .8); toast('Valhalla Back!'); for (const l of [120, 240]) ring(p.x, p.y, l, '#8fe8ff', .5); puff(p.x, p.y, '#8fe8ff', 24); jolt(10); S.big(); for (const e of foesIn(220)) shove(e, 40, 520, { c: '#8fe8ff' }); return true; }
// Sixshot: phát thứ sáu nhắm thêm năm con nữa
function evoSix(o, d, op, skip) { const L = foesIn(620, o.x, o.y).filter(e => e !== skip).slice(0, W.k.fan6); for (const e of L) { const a = Math.atan2(e.y - o.y, e.x - o.x); shot({ id: 'dan1', x: o.x, y: o.y - 4, vx: Math.cos(a) * 860, vy: Math.sin(a) * 860, rot: a, t: .9, dmg: d * .6, size: 26, r: 13, hi: 1, o: op }); W.fx.push({ k: 'muz', x: o.x + Math.cos(a) * 30, y: o.y + Math.sin(a) * 30, a, r: 22, t: .08, T: .08 }); } if (L.length) ring(o.x, o.y, 74, '#ffd23f', .25); }
// Swarmhotep: đủ bầy thì bọ hung vàng khổng lồ lăn mặt trời qua sân, nhắm vào hướng đông quái nhất
function evoSwarm() {
  evoTick('xacuop'); const k = W.k.khepri; if (!k || (W.bugN = (W.bugN || 0) + 1) < k || W.shots.length > 110) return; W.bugN = 0; const p = W.p; let b = rnd(TAU), bn = -1; for (let i = 0; i < 16; i++) { const a = i / 16 * TAU, c = Math.cos(a), s = Math.sin(a); let n = 0; for (const e of W.foes) { const u = (e.x - p.x) * c + (e.y - p.y) * s, v = Math.abs((e.y - p.y) * c - (e.x - p.x) * s); if (!e.dead && u > 0 && v < 70 + e.r) n += e.f.boss ? 8 : e.f.elite ? 3 : 1; } if (n > bn) { bn = n; b = a; } }
  const c = Math.cos(b), s = Math.sin(b); shot({ id: 'ev_scarab', x: p.x - c * 260, y: p.y - s * 260, vx: c * 400, vy: s * 400, rot: b, t: 2.6, dmg: 46 * ultD(), size: 118, r: 58, pierce: 99, kb: .9, hi: 1, sway: 0 }); jolt(6); say(p.x, p.y - 66, 'Roll out!', '#ffe15a', 1); if (!quiet('khepri', .3)) { noise(200, 90, .8, .4, .7); tone(110, 60, .6, 'sawtooth', .05); }
}
// Mobkey: phân thân tan thì gậy như ý rơi xuống chỗ đông gần đó
function evoStaff(c) { if (!W.k.drop || W.over || c.clay) return; let b = null, n = 0; for (const e of foesIn(300, c.x, c.y)) { const q = foesIn(110, e.x, e.y).length + (e.f.boss ? 5 : 0); if (q > n) { n = q; b = e; } } if (b) (W.staffs ||= []).push({ x: b.x, y: b.y, t: .5 }); }

/* ---------- phần nhìn trong trận ---------- */
// Có ngựa khi đã đổi dạng, hoặc trong lúc tung tuyệt chiêu (ride). Người to ra bao nhiêu thì ngựa to theo bấy nhiêu.
const onHorse = () => !!(W.k.mount || W.ult && ultOf(G.run).ride), horseUp = () => onHorse() ? 40 * ultLook().size : 0, riderBig = () => onHorse() ? .86 : 1;
function drawHorse(p) { const z = 1.55 * ultLook().size, fr = calm ? 0 : p.moving ? Math.floor(W.time * 10) % 4 : 0, b = p.moving && !calm ? Math.sin(p.walk) * .05 : 0; put(`ironhorse@${fr}`, 38, p.x + p.face * 4.5 * z, p.y + 30 - 12.3 * z, { flip: p.face, sx: z, sy: z, rot: b }); }
function drawEvoLow() { // dưới chân: tia sáng báo món đồ sắt, dây đàn, đường chém sắp đứt
  const p = W.p, r = G.run; if (!EVO[r.char]) return; const q = W.iron;
  if (q) { const u = clamp(q.t, 0, 1); cx.globalAlpha = .34 - u * .1; cx.fillStyle = '#dfeaff'; cx.fillRect(q.x - 26, q.y - 460, 52, 470); cx.globalAlpha = 1; shadow(q.x, q.y + 22, 26 * (1 - u * .6)); cx.strokeStyle = '#ffe9a8'; cx.lineWidth = 4; cx.beginPath(); cx.ellipse(q.x, q.y + 20, 44 + (calm ? 0 : Math.sin(W.time * 5) * 4), 17, 0, 0, TAU); cx.stroke(); put(PIECES[q.i], 62, q.x, q.y - u * 420 - (calm || u ? 0 : Math.abs(Math.sin(W.time * 3)) * 6)); if (hyp(q.x - p.x, q.y - p.y) > 170) wayTo(q.x, q.y, '#c8d8f0'); }
  if (W.k.chord) { const L = strung().sort((a, b) => Math.atan2(a.y - p.y, a.x - p.x) - Math.atan2(b.y - p.y, b.x - p.x)); if (L.length > 1) for (const [c, w] of [[INK, 6], [W.hum > 0 ? '#fff6c8' : '#ffc94d', 3]]) { cx.strokeStyle = c; cx.lineWidth = w; cx.beginPath(); L.forEach((e, i) => { const n = L[(i + 1) % L.length]; if (L.length === 2 && i) return; const d = hyp(n.x - e.x, n.y - e.y) || 1, v = W.hum > 0 && !calm ? Math.sin(W.time * 90 + i) * 9 * W.hum / .3 : 0; cx.moveTo(e.x, e.y); cx.quadraticCurveTo((e.x + n.x) / 2 - (n.y - e.y) / d * v, (e.y + n.y) / 2 + (n.x - e.x) / d * v, n.x, n.y); }); cx.stroke(); } }
  for (const c of W.cuts || []) { const u = 1 - c.t / c.T, l = 2 * R * Math.min(1, u * 2.4), x = Math.cos(c.a), y = Math.sin(c.a); for (const [k, w] of [[INK, 9], ['#ff3b4e', 5], ['#fff', 2]]) { cx.strokeStyle = k; cx.lineWidth = w; cx.beginPath(); cx.moveTo(c.x - x * l, c.y - y * l); cx.lineTo(c.x + x * l, c.y + y * l); cx.stroke(); } }
  for (const s of W.staffs || []) if (s.t > 0) { cx.globalAlpha = .4; cx.fillStyle = '#3a1a10'; cx.beginPath(); cx.ellipse(s.x, s.y + 8, 118 * (1 - s.t), 50 * (1 - s.t), 0, 0, TAU); cx.fill(); cx.globalAlpha = 1; }
}
function drawEvoBack(p) { // ngay sau lưng tướng: cánh Valkyrie, vầng sáng lúc vừa đổi dạng
  if (W.odin > 0) { const f = calm ? 0 : Math.sin(W.time * 14) * .16; for (const m of [-1, 1]) put('ev_wing1', 74, p.x + m * 34, p.y - 20, { flip: m, rot: m * (f - .1), a: .92 }); cx.globalAlpha = .4; cx.fillStyle = '#6ad8ff'; cx.fill(auraAt(p.x, p.y, 44, W.time)); cx.globalAlpha = 1; }
  if (W.evoT > 0) { cx.save(); cx.translate(p.x, p.y - 8); cx.globalAlpha = Math.min(.8, W.evoT); cx.fillStyle = '#ffe9a0'; for (let i = 0; i < 10; i++) { cx.rotate(TAU / 10); cx.beginPath(); cx.moveTo(-6, 0); cx.lineTo(-20, -150); cx.lineTo(20, -150); cx.lineTo(6, 0); cx.fill(); } cx.restore(); cx.globalAlpha = 1; }
}
function drawEvoTop() { // trên cùng: cánh hoa, lửa ngựa, gậy như ý
  const p = W.p, k = W.k; if (!EVO[G.run.char] || W.lost) return;
  if (k.petals) for (let i = 0; i < k.petals; i++) { const [x, y, a] = petalAt(i, k.petals); if (!calm) put('ev_petal', 30, p.x + Math.cos(a - .16) * petalR(), p.y - 6 + Math.sin(a - .16) * petalR(), { rot: a + 1.4, a: .35 }); put('ev_petal', 36, x, y, { rot: a + 1.57 }); }
  const b = W.neigh; if (b) { const u = 1 - b.t / b.T, hx = p.x + p.face * 34, hy = p.y - 12; for (let i = 0; i < 13; i++) { const l = 24 + i * 18 * Math.min(1, u * 3), w = 5 + i * 2, a = b.a + Math.sin(i * 2.3 + W.time * 22) * .2 * (i / 8); cx.globalAlpha = Math.min(1, b.t * 4) * (1 - i / 17); cx.fillStyle = ['#fff0a8', '#ffb03a', '#ff6a2a'][Math.min(2, Math.floor(i / 4))]; cx.beginPath(); cx.arc(hx + Math.cos(a) * l, hy + Math.sin(a) * l, w, 0, TAU); cx.fill(); } cx.globalAlpha = 1; }
  for (const s of W.staffs || []) { const u = Math.max(0, s.t / .5), out = s.t < -.3 ? (-s.t - .3) / .25 : 0; put('ruyi', 38, s.x, s.y - 40 - u * u * 520, { sx: 1.5, sy: 1.5, a: 1 - out }); }
}

/* ---------- giao diện: icon nhỏ cạnh số ngọc, trỏ chuột hay chạm mới hiện chữ ---------- */
function hudEvo() {
  const r = G.run, q = evoOf(r), box = $('evo'), tip = illTip.k === 'evo', on = evoOn(r), T = q && evoTask(r), n = q ? evoN(r) : 0, s = q ? `${r.char}${n}${+on}${+tip}${+(W.evoPop > 0)}` : ''; if (seen.evo === s) return; seen.evo = s; box.hidden = !q || r.gym && !on; if (box.hidden) return;
  if (box.dataset.k !== r.char + on) { box.dataset.k = r.char + on; box.innerHTML = `${ic(q.ic)}<em></em>`; } box.className = `${on ? 'on' : ''} ${tip ? 'tip' : ''} ${W.evoPop > 0 ? 'pop' : ''}`; box.style.setProperty('--q', (on ? 360 : n / T.n * 360) + 'deg'); box.setAttribute('aria-label', on ? q.name : `Plot Twist ${n} of ${T.n}: ${T.s}`);
  if (tip) box.lastChild.innerHTML = on ? `<b>${q.name}</b>${q.w}` : `<b>Plot Twist ${n}/${T.n}</b>${T.s}`;
}
const evoTile = r => { const q = evoOf(r); return q ? `<button class="it evo ${evoOn(r) ? 'on' : ''}" style="--q:${evoN(r) / evoTask(r).n * 360}deg" data-k="y" data-info="y:${r.char}" aria-label="${evoOn(r) ? q.name : 'Plot Twist'}">${img(q.ic, 100)}</button>` : ''; };
const evoRow = id => { const q = EVO[id]; return q ? `<p class="ultp evop">${img(q.ic, 100)}<span><b>Plot Twist: ${q.name}</b>${q.s}.</span></p>` : ''; };
function evoInfo(r) { // bảng chi tiết: chưa đổi dạng thì chỉ thấy bóng
  const q = EVO[r.char], T = evoTask(r), on = evoOn(r), n = evoN(r); return `<div class="ia"><div class="evof ${on ? '' : 'dark'}">${img(on ? meKey(r) : r.char + '+', 130)}</div><h2>${on ? q.name : 'Plot Twist'}</h2></div><div class="ib"><p class="evot ${on ? 'done' : ''}">${ic(on ? 'i_check' : q.ic)}<span>${T.s}</span></p>${on ? '' : `<span class="bar"><i style="width:${n / T.n * 100}%"></i><q>${n}/${T.n}</q></span>`}<p class="note">${ic(q.ic)}<span><b>${q.name}.</b> ${q.w}</span></p></div>`;
}

/* ---------- hình: 8 dạng mới, cùng khung với HERO trong pix.js ---------- */
Object.assign(HERO, {
  'giong+'(p, o) { // giáp sắt, mũ sắt chỏm đỏ, áo choàng đỏ, mặt trời trên ngực
    const I = '#93a3bf', D = '#55617d', G = '#f7c64a', K = '#f0b083'; p.dy = o.b; p.fill('#b3242a', C(19, 38, 11, 45, 6, 57, 17, 56, 23, 59, 32, 54, 32, 38)); p.dy = 0; legs(p, o, D, I); p.dy = o.b;
    arm(p, 43, 42, I, K, 4.4); p.fill(I, C(21, 36, 42, 36, 44, 45, 40, 53, 24, 53, 20, 45)); for (const y of [47, 50]) p.row(D, 23, y, 19); for (let i = 0; i < 6; i++) p.dot(D, 24 + i * 3, 48, 25 + i * 3, 51); p.fill(G, E(33, 42, 4.4)); p.fill('#d8322a', E(33, 42, 2.2), { line: 0 }); for (const [x, y] of [[33, 36], [27, 42], [39, 42]]) p.dot(G, x, y, x, y + 1); p.fill('#d8322a', P(21, 52, 43, 52, 43, 55, 21, 55)); p.row(G, 30, 52, 5, 3);
    p.fill(K, E(18, 30, 3, 3.6)); p.fill(K, E(32, 27, 14, 12.5), { soft: 1 }); face(p, o, { brows: 1 });
    p.fill('#d8322a', C(31, 7, 27, 1, 18, 1, 9, 5, 6, 12, 14, 9, 21, 7, 28, 10)); p.dot('#ff8a6e', 13, 6, 17, 4, 21, 3, 25, 4); p.fill(I, C(16, 24, 16, 13, 24, 6, 33, 4, 42, 6, 48, 13, 49, 23, 42, 18, 32, 17, 23, 19)); p.fill(I, C(15, 22, 21, 21, 21, 31, 17, 34, 14, 29)); p.fill(I, C(45, 21, 50, 22, 49, 30, 46, 32)); p.row('#d8e4f8', 25, 9, 6).row('#d8e4f8', 23, 11, 4);
    p.fill(G, C(15, 21, 24, 17, 33, 15, 42, 17, 50, 21, 50, 24, 42, 20, 33, 18, 24, 20, 15, 25)); p.fill(G, C(30, 16, 33, 7, 36, 16, 33, 19)); p.dot('#d8322a', 33, 14, 33, 15);
    arm(p, 20, 43, I, K, 4.2); p.fill(I, C(14, 40, 16, 35, 23, 35, 26, 40, 20, 42)); p.row(G, 16, 40, 9).row(G, 17, 46, 7, 2);
  },
  'tam+'(p, o) { // hoàng hậu: khăn vành vàng, áo dài vàng thêu phượng, dải lụa hồng
    const Y = '#f7c23c', R = '#d8325a', K = '#f8cda6', s = o.step, w = s == null ? 0 : [-2, 0, 2, 0][s]; p.dy = o.b; p.fill(HAIR, C(18, 20, 31, 12, 26, 40, 24, 58, 13, 58, 10, 46, 13, 32)); for (const [m, x] of [[-1, 14], [1, 50]]) p.fill('#ff9ab8', C(x, 38, x + m * 9, 43, x + m * 8 + w, 52, x + m * 12 + w, 59, x + m * 5 + w, 58, x + m * 3, 49)); p.dy = 0;
    p.fill('#e9a77f', E(28 - w, 60, 3.6, 2)); p.fill('#e9a77f', E(37 + w, 60, 3.6, 2)); p.fill('#fff3e0', C(23, 47, 42, 47, 47 + w / 2, 59, 18 + w / 2, 59)); p.dy = o.b;
    arm(p, 43, 42, Y, K); p.fill(Y, C(40, 40, 48, 41, 50, 49, 43, 49)); p.fill(Y, C(22, 37, 41, 37, 43, 48, 46, 58, 38, 57, 34, 51, 31, 57, 19, 58, 22, 48)); p.row(R, 32, 38, 2, 12); p.row(R, 20, 55, 10, 2).row(R, 36, 55, 9, 2); for (const [x, y] of [[26, 43], [38, 43], [25, 50], [40, 50]]) { p.fill(R, E(x, y, 2), { line: 0 }); p.dot('#fff0c0', x, y); } p.fill(R, C(26, 35, 39, 35, 38, 39, 27, 39)); p.fill('#fff0c0', E(33, 40, 1.8));
    p.fill(K, E(33, 28, 13, 12), { soft: 1 }); p.fill(HAIR, C(19, 30, 18, 19, 27, 13, 40, 13, 47, 20, 47, 29, 42, 21, 33, 20, 26, 23, 22, 34));
    p.fill('#e8a020', C(12, 20, 14, 10, 24, 3, 33, 1, 43, 3, 52, 10, 54, 20, 47, 20, 40, 14, 33, 13, 26, 14, 19, 21)); for (const [r, c] of [[16.6, '#ffe08a'], [14.4, R], [12.2, '#ffe08a']]) for (let i = 0; i <= 60; i++) { const a = Math.PI + (i / 60) * Math.PI, x = Math.round(33 + Math.cos(a) * r * 1.18), y = Math.round(20 + Math.sin(a) * r); if (y < 20) p.dot(c, x, y); }
    p.fill('#ffe08a', C(30, 14, 28, 7, 33, 2, 38, 7, 36, 14)); p.fill(R, E(33, 9, 2.4)); for (const x of [16, 50]) p.dot('#ffe08a', x, 22, x, 24, x, 26).dot(R, x, 27);
    face(p, o, { eye: '#b0561a', lips: '#d8425a' }); p.dot('#241222', 28, 27, 41, 27).dot(R, 34, 21, 33, 22, 35, 22, 34, 23); p.fill(Y, C(15, 40, 24, 39, 24, 49, 13, 50)); p.row(R, 14, 48, 10, 2); p.fill(K, E(19, 51, 3, 2.6));
  },
  'thachsanh+'(p, o) { // lên ngôi vua: mũ miện, áo bào xanh thêu rồng vàng, áo choàng đỏ, đàn đeo lưng
    const B = '#2a5fa8', G = '#ffcf4a', K = '#cf8650'; p.dy = o.b; p.fill('#c8281e', C(17, 37, 46, 37, 52, 58, 41, 56, 32, 59, 23, 56, 11, 58)); for (const x of [15, 24, 40, 48]) p.dot(G, x, 55, x + 1, 55); p.fill('#8b5a2e', P(6, 6, 9, 4, 20, 26, 16, 28)); p.fill('#e8a850', E(9, 40, 7, 8)); p.fill('#8a4a24', E(9, 40, 2.6)); p.fill('#ffe08a', E(6.5, 5, 3)); p.dy = 0; legs(p, o, '#f0e2c4', '#6b3f28'); p.dy = o.b;
    arm(p, 44, 42, B, K, 4.4); p.fill(B, C(21, 36, 43, 36, 45, 47, 46, 57, 37, 55, 32, 58, 27, 55, 18, 57, 20, 47)); p.fill('#fff3da', P(28, 36, 37, 36, 33, 42)); p.fill(K, P(30, 36, 35, 36, 33, 39)); p.fill(G, E(32.5, 45.5, 5)); p.fill('#d8322a', E(32.5, 45.5, 3.4), { line: 0 }); p.dot(G, 31, 44, 32, 44, 33, 45, 34, 46, 33, 47, 32, 47, 34, 44); p.row(G, 20, 54, 7, 2).row(G, 38, 53, 7, 2); p.fill(G, P(21, 50, 44, 50, 44, 53, 21, 53)); p.row('#23a27a', 31, 50, 4, 3);
    p.fill(K, E(18, 30, 3, 3.6)); p.fill(K, E(32, 27, 14, 12.5), { soft: 1 }); p.fill(HAIR, C(17, 28, 16, 17, 26, 11, 39, 11, 48, 18, 47, 26, 42, 20, 36, 22, 30, 19, 23, 23, 21, 33)); face(p, o, { brows: 1, blush: '#e0724a' }); for (const [x, y] of [[29, 38], [31, 39], [33, 39], [35, 39], [37, 38]]) p.dot(HAIR, x, y, x + 1, y);
    p.fill(G, C(16, 20, 15, 9, 22, 13, 25, 4, 30, 10, 33, 1, 37, 10, 42, 4, 44, 13, 50, 9, 48, 21, 40, 17, 32, 16, 24, 18)); p.fill('#d8322a', E(33, 11, 2.6)); p.fill('#23a27a', E(24, 14, 1.8)); p.fill('#23a27a', E(42, 14, 1.8)); p.dot('#fff6c8', 25, 6, 33, 4, 42, 6, 17, 11, 48, 11); p.row('#a8701a', 19, 18, 5).row('#a8701a', 42, 18, 5);
    arm(p, 19, 42, B, K, 4.4); p.fill('#c8281e', C(15, 40, 19, 35, 26, 36, 25, 41, 19, 43)); p.fill(G, E(25, 38, 2)); p.row(G, 15, 46, 8, 2);
  },
  'samurai+'(p, o) { // kiếm quỷ: tóc trắng dài, giáp đen dây đỏ, mặt nạ quỷ nửa mặt, sừng trăng đỏ
    const B = '#2c2740', L = '#4a4268', R = '#e0303e', K = '#f3c9a4', W0 = '#f2f0fa', s = o.step, w = s == null ? 0 : [-2, 1, 2, -1][s]; p.dy = o.b; p.fill(W0, C(15, 20, 28, 12, 24, 42, 20, 58, 12 + w, 59, 10 + w, 52, 2 + w, 55, 5, 42, 4, 33, 9, 25)); p.dot('#b8b4d0', 8, 34, 8, 39, 7, 44, 6, 49, 12, 47, 13, 52, 12, 42); p.fill(R, C(24, 40, 19, 46, 15 - w, 59, 21, 56, 26, 59, 30, 50)); p.dy = 0; legs(p, o, L, B); p.dy = o.b;
    arm(p, 43, 43, R, K); p.fill(B, C(22, 37, 41, 37, 42, 47, 40, 52, 24, 52, 21, 47)); for (const y of [40, 44, 48]) p.row(R, 24, y, 16).row(L, 24, y + 1, 16); p.fill(B, P(20, 50, 29, 50, 28, 58, 17, 57)); p.fill(B, P(30, 50, 36, 50, 37, 58, 29, 58)); p.fill(B, P(37, 50, 43, 50, 47, 57, 38, 58)); p.row(R, 19, 55, 9).row(R, 30, 55, 7).row(R, 38, 55, 8); p.fill('#fff3da', P(22, 48, 42, 48, 42, 51, 22, 51));
    p.fill(K, E(32, 28, 13, 11.5), { soft: 1 }); face(p, o, { brows: 1, brow: '#d8d4ea', eye: '#38d8ff', white: '#e8fbff', lips: 0, blush: '#f3c9a4' });
    p.fill(R, C(21, 32, 27, 33, 33, 31, 39, 33, 45, 31, 44, 38, 38, 42, 32, 43, 26, 41, 22, 37)); p.row('#241222', 28, 37, 11, 2); for (const x of [28, 31, 35, 38]) p.dot('#fff8ea', x, 37); p.dot('#fff8ea', 29, 39, 37, 39, 29, 36, 37, 36); p.dot('#8a1420', 31, 34, 35, 34);
    p.fill(B, C(17, 22, 9, 33, 14, 38, 21, 35, 22, 26)); for (const x of [13, 15, 17, 19]) p.dot(R, x, 31 + (19 - x) / 3 | 0, x, 35 - (x > 17)); p.fill(B, C(16, 23, 17, 12, 32, 6, 47, 12, 49, 23, 32, 20)); p.row(L, 31, 8, 2, 9).row(L, 24, 9, 2, 9).row(L, 39, 9, 2, 9); p.fill('#ffcf4a', C(14, 25, 17, 20, 32, 17, 47, 20, 51, 25, 32, 22));
    p.fill(R, C(33, 18, 22, 14, 17, 7, 19, 1, 26, 9, 33, 13, 40, 9, 48, 1, 49, 7, 44, 14)); p.dot('#ff9aa4', 20, 5, 22, 8, 25, 11, 46, 5, 45, 8, 42, 11); p.fill('#ffcf4a', E(33.5, 17, 2.8)); p.dot('#241222', 33, 17, 34, 17);
    p.fill(B, C(13, 38, 23, 35, 26, 46, 12, 48)); p.row(R, 14, 41, 10).row(R, 13, 45, 11); p.fill(K, E(18, 50, 3.1, 3));
  },
  'viking+'(p, o) { // vào Valhalla: mũ cánh trắng, râu là lửa, lông sói xanh, chữ rune sáng trên ngực
    const C0 = '#38d0ff', G = '#ffcf4a', K = '#f2bf98', s = o.step, f = s == null ? (o.b ? 1 : 0) : s % 2; legs(p, o, '#4a4a6a', '#2f2a48'); p.dy = o.b; p.fill('#5a78a8', C(14, 38, 22, 34, 43, 34, 51, 39, 52, 55, 45, 51, 40, 56, 24, 56, 18, 51, 11, 55));
    arm(p, 44, 42, '#6a7a98', K, 4.4); p.fill('#8a9ab8', C(21, 37, 42, 37, 44, 50, 41, 56, 23, 56, 20, 50)); p.map(28, 48, { b: C0 }, ['.b..b..b.', '.bb.b.bb.', '.b.bbb.b.', '.b..b..b.']); p.fill('#4a3328', P(20, 53, 44, 53, 44, 56, 20, 56)); p.fill(G, E(32, 54.5, 2.6, 2.2));
    p.fill('#c8d8f0', C(14, 39, 23, 33, 41, 33, 50, 39, 47, 44, 40, 41, 32, 44, 25, 41, 17, 44)); p.dot('#7a92b8', 18, 40, 21, 42, 25, 39, 40, 39, 44, 42, 46, 40); p.fill(K, E(32, 27, 13, 11.5), { soft: 1 }); face(p, o, { brows: 1, brow: '#ff8a2a', lips: 0, eye: '#1fb8f0', white: '#e8fbff' });
    p.fill('#f0561e', C(19, 26, 24, 33, 30, 33, 34, 32, 38, 33, 45, 26, 48, 35, 44, 40, 45, 47 - f * 2, 39, 45, 36, 53 + f * 2, 32, 47, 28, 53 - f * 2, 25, 45, 19, 48 + f * 2, 20, 40, 16, 34)); p.fill('#ffb02e', C(22, 33, 30, 35, 38, 35, 43, 33, 42, 40, 38, 43, 34, 47 + f, 30, 43, 24, 42), { line: 0 }); p.fill('#fff0a0', C(27, 38, 33, 37, 38, 39, 34, 43, 29, 42), { line: 0 }); p.row('#a02a12', 31, 36, 6); p.fill('#f2a98a', E(35, 32, 2.2, 1.8));
    for (const [m, x] of [[-1, 15], [1, 49]]) { p.fill('#ffffff', C(x, 21, x + m * 5, 13, x + m * 10, 5, x + m * 13, 1, x + m * 13, 11, x + m * 9, 18, x + m * 4, 23)); p.dot('#b8c8e0', x + m * 6, 13, x + m * 8, 9, x + m * 10, 5, x + m * 5, 17, x + m * 8, 14, x + m * 10, 10); }
    p.fill('#e8b83a', C(17, 23, 18, 11, 32, 4, 46, 11, 47, 23, 32, 19)); p.fill('#fff0b8', P(16, 20, 48, 20, 48, 24, 16, 24)); p.fill('#fff0b8', P(30, 4, 35, 4, 35, 22, 30, 22)); p.fill(C0, E(32.5, 12, 2.4)); p.dot('#a8701a', 20, 22, 25, 22, 39, 22, 44, 22);
    arm(p, 19, 42, '#6a7a98', K, 4.4); p.fill('#c8d8f0', C(13, 40, 17, 35, 24, 36, 25, 41, 19, 44)); p.row(G, 15, 46, 8, 2);
  },
  'caoboi+'(p, o) { // cao bồi áo choàng đen, mũ đen dải vàng, khăn che nửa mặt, con mắt thứ ba trên mũ
    const B = '#2f2a3c', L = '#565070', G = '#ffcf4a', K = '#eab083', s = o.step, w = s == null ? 0 : [-2, 0, 2, 0][s]; p.dy = o.b; p.fill(B, C(19, 38, 45, 38, 51 + w, 59, 41, 56, 33, 50, 25, 57, 11 + w, 59)); p.dy = 0; legs(p, o, '#6a5a4a', B); p.dy = o.b;
    arm(p, 43, 42, B, K); p.fill('#f0e2c4', C(24, 37, 40, 37, 41, 52, 23, 52)); p.fill('#8a2430', C(25, 39, 39, 39, 40, 51, 24, 51)); p.dot(G, 32, 41, 32, 44, 32, 47); p.fill(B, C(20, 36, 29, 37, 27, 56, 16, 57)); p.fill(B, C(37, 37, 43, 36, 49, 57, 38, 55)); p.row(L, 27, 39, 1, 14).row(L, 38, 39, 1, 14); p.map(39, 41, { y: G, w: '#fff6c8' }, ['..y..', 'yywyy', '.yyy.', '.y.y.']); p.fill('#4a2c1c', P(21, 50, 43, 50, 43, 53, 21, 53)); for (const x of [23, 26, 36, 39]) p.row(G, x, 50, 2, 3); p.fill(G, P(30, 49, 35, 49, 35, 54, 30, 54));
    p.fill(K, E(18, 30, 3, 3.6)); p.fill(K, E(32, 27, 13.5, 12), { soft: 1 }); p.fill('#c8c4d4', C(18, 21, 24, 20, 22, 28, 20, 34, 17, 27)); face(p, o, { brows: 1, brow: '#8a8698', eye: '#ffb02e', white: '#fff6d8', lips: 0 });
    p.fill('#d8322a', C(19, 32, 27, 33, 34, 31, 41, 33, 46, 31, 45, 39, 40, 44, 33, 50, 26, 44, 20, 39)); for (const [x, y] of [[25, 37], [31, 36], [37, 38], [42, 35], [29, 42], [35, 43]]) p.dot('#ffd0b8', x, y, x + 1, y);
    p.fill(B, C(3, 16, 13, 21, 32, 24, 51, 21, 62, 15, 59, 11, 47, 16, 32, 18, 16, 16, 5, 12)); p.fill(B, C(17, 18, 19, 6, 27, 2, 32, 5, 38, 2, 46, 7, 47, 18, 32, 21)); p.row(L, 22, 6, 3, 2).row(L, 40, 5, 3, 2); p.fill(G, C(17, 14, 32, 17, 47, 14, 47, 18, 32, 21, 17, 18)); p.fill('#fff6d8', E(33, 11, 5, 3.6)); p.fill('#ff7a1f', E(33.5, 11, 2.4)); p.dot('#241222', 33, 10, 33, 11, 33, 12, 34, 11).dot('#ffffff', 34, 10); p.fill('#d8322a', C(44, 14, 47, 5, 54, 1, 54, 7, 48, 15));
    arm(p, 20, 42, B, K); p.row(L, 17, 44, 6);
  },
  'xacuop+'(p, o) { // pharaoh vàng: mặt nạ vàng, khăn nemes sọc xanh, cánh bọ hung trên ngực
    const G = '#ffc93a', B = '#1f5fc0', D = '#c98a1a', T = '#2fc0b0', S = '#241222'; p.dy = o.b; for (const m of [-1, 1]) p.fill(B, C(32 + m * 12, 40, 32 + m * 24, 36, 32 + m * 29, 46, 32 + m * 24, 53, 32 + m * 12, 50)); for (const m of [-1, 1]) for (let i = 0; i < 4; i++) p.row(G, 32 + m * (18 + i * 2) - (m < 0 ? 3 : 0), 40 + i * 3, 4); p.dy = 0; legs(p, o, G, D, 1); p.dy = o.b;
    arm(p, 43, 42, G, G); p.fill(G, C(23, 37, 41, 37, 42, 46, 39, 53, 25, 53, 22, 46)); p.fill('#fff6de', C(22, 49, 42, 49, 44, 58, 32, 56, 20, 58)); p.fill(B, P(29, 48, 35, 48, 36, 59, 28, 59)); for (const y of [51, 54, 57]) p.row(G, 29, y, 6); p.fill('#d8322a', P(22, 47, 42, 47, 42, 50, 22, 50));
    p.fill(B, C(14, 24, 11, 41, 15, 47, 24, 46, 25, 24)); p.fill(B, C(41, 24, 40, 46, 49, 47, 53, 41, 50, 24)); for (const y of [27, 31, 35, 39, 43]) p.row(G, 13, y, 9, 2).row(G, 44, y, 8, 2);
    p.fill(T, C(20, 38, 32, 42, 45, 38, 45, 44, 38, 48, 32, 49, 26, 48, 19, 44)); p.fill(D, C(27, 45, 30, 41, 35, 41, 38, 45, 35, 49, 30, 49)); p.row(S, 32, 42, 1, 7); p.dot('#fff6c8', 30, 43, 35, 43);
    p.fill(G, E(32.5, 28, 12.5, 11.8), { soft: 1 }); if (o.blink) p.row(S, 27, 30, 6).row(S, 36, 30, 6); else for (const x of [28, 36]) p.map(x, 27, { k: S, g: '#38f0e0', l: '#ffffff' }, ['.kkk.', 'kklgk', 'kgggk', '.kkk.']); p.dot(S, 41, 29, 42, 29, 43, 30, 27, 29, 26, 29, 25, 30, 29, 31, 29, 32, 38, 31, 38, 32, 39, 33); p.row(B, 28, 24, 5).row(B, 36, 24, 5); p.row('#a8501a', 32, 35, 5); p.dot('#fff6c8', 24, 24, 25, 23);
    p.fill(B, P(32, 38, 37, 38, 36, 48, 33, 48)); for (const y of [40, 43, 46]) p.row(G, 33, y, 3);
    p.fill(B, C(14, 27, 16, 11, 32, 3, 48, 11, 51, 27, 43, 21, 32, 19, 22, 21)); for (const [x, y, h] of [[18, 14, 9], [23, 10, 10], [28, 7, 11], [36, 7, 11], [41, 10, 10], [46, 14, 9]]) p.row(G, x, y, 2, h); p.fill('#fff0a0', C(15, 23, 32, 17, 49, 22, 49, 26, 32, 21, 15, 27));
    p.fill(T, C(30, 19, 27, 10, 31, 1, 37, 2, 38, 9, 34, 12, 37, 19)); p.fill('#d8322a', E(34, 6, 2)); p.dot('#ffffff', 35, 9); p.dot(G, 30, 9, 30, 12, 31, 15); arm(p, 20, 42, G, G); p.row(B, 17, 45, 7, 2).row(B, 17, 39, 6);
  },
  'ngokhong+'(p, o) { // Tề Thiên Đại Thánh: mũ phượng hai lông trĩ dài, giáp vàng, áo choàng đỏ
    const F = '#b5702c', G = '#ffcf4a', R = '#d8322a', K = '#f6c79a', s = o.step, w = s == null ? 0 : [-2, 0, 2, 0][s];
    const plume = (a, m) => { for (let i = 0; i < 40; i++) { const t = i / 39, x = Math.round(a + m * (2 + t * 25 - t * t * 4)), y = Math.round(9 - Math.sin(t * 2.7) * 12 + t * t * 15); p.row(i % 7 < 3 ? '#fff0c0' : i % 7 < 5 ? '#c8641e' : '#6a2a18', x, y, 2, t > .8 ? 1 : 2); } }; p.dy = o.b; p.fill(R, C(18, 37, 46, 37, 53 + w, 57, 42, 55, 32, 59, 22, 55, 9 + w, 57)); p.fill(F, C(20, 52, 10, 55, 3, 49, 5, 40, 1, 36, 9, 36, 10, 45, 14, 50, 21, 48)); p.dy = 0;
    legs(p, o, '#8a2420', '#33243a'); p.dy = o.b; arm(p, 43, 42, G, F, 4.2); p.fill(G, C(21, 36, 42, 36, 44, 47, 40, 53, 24, 53, 20, 47)); for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) p.dot('#b8761a', 23 + i * 3 + j % 2, 40 + j * 3); p.fill('#e8f0ff', E(32.5, 43, 3.8)); p.fill('#5fb8f0', E(32.5, 43, 2.2), { line: 0 }); p.fill('#ff9a35', C(21, 50, 43, 50, 46, 58, 38, 56, 32, 59, 27, 56, 18, 58)); p.dot('#5a2a1a', 24, 54, 25, 55, 29, 53, 30, 54, 35, 54, 36, 53, 40, 54, 41, 55); p.fill(R, P(20, 49, 44, 49, 44, 52, 20, 52)); p.row(G, 30, 49, 5, 3);
    p.fill(F, E(17, 27, 4.6, 5)); p.fill(K, E(17, 27, 2.6, 3)); p.fill(F, E(47, 26, 3.4, 4.4)); p.fill(F, C(18, 26, 17, 16, 24, 10, 33, 8, 42, 10, 47, 18, 46, 30, 41, 38, 32, 40, 23, 38)); p.fill(K, C(25, 27, 27, 21, 32, 23, 38, 21, 44, 27, 43, 33, 40, 38, 33, 40, 27, 38, 24, 33), { soft: 1 }); face(p, o, { brows: 1, brow: '#7a4418', eye: '#ff8a1a', white: '#fff6c8', lips: '#8a3a28', blush: '#f0806a' }); p.dot('#8a5a3a', 33, 32, 35, 32);
    plume(27, -1); plume(38, 1); p.fill('#7a2a8a', C(18, 19, 18, 9, 25, 3, 33, 1, 41, 3, 47, 9, 47, 19, 33, 15)); p.fill(G, C(16, 21, 16, 14, 23, 16, 28, 10, 33, 4, 38, 10, 43, 16, 49, 14, 49, 21, 41, 18, 33, 17, 24, 19)); p.fill(R, E(33, 12.5, 2.8)); p.dot('#fff6c8', 22, 17, 44, 17, 33, 7); for (const x of [19, 46]) p.fill('#5fb8f0', E(x, 18, 1.8));
    p.fill(R, C(20, 36, 32, 40, 44, 36, 45, 40, 33, 45, 20, 41)); arm(p, 20, 42, G, F, 4.2); p.fill(G, C(14, 40, 17, 35, 24, 35, 26, 40, 20, 42)); p.row(R, 16, 46, 7, 2);
  },
});
Object.assign(BEAST, {
  ironhorse: { w: 76, h: 58, foot: 55, draw(p, o) { // ngựa sắt: bờm và đuôi là lửa, đinh tán, yên đỏ
    const I = '#8b9bb8', D = '#4f5b78', G = '#f7c64a', f = o.f, S = [[-6, 5, 6, -5], [-2, 1, 9, -9], [5, -6, -5, 6], [9, -9, 1, -2]][f], y = [0, 1, 0, -1][f], t = [0, 2, 0, -2][f]; p.dy = y; p.fill('#ff6a2a', C(18, 24, 9, 22, 3, 28 + t, -1, 38 + t, 6, 36, 8, 42 - t, 14, 36, 19, 32)); p.fill('#ffc94a', C(17, 26, 10, 26, 6, 32 + t, 11, 33, 17, 31), { line: 0 });
    for (const [x, s] of [[25, S[1]], [49, S[3]]]) { p.fill(D, P(x, 36, x + 6, 36, x + 4 + s, 52, x + s, 52)); p.fill('#33243a', P(x - 1 + s, 51 - y, x + 6 + s, 51 - y, x + 7 + s, 55 - y, x - 1 + s, 55 - y)); }
    p.fill(I, C(15, 27, 22, 21, 36, 23, 50, 20, 57, 25, 56, 37, 47, 41, 34, 40, 21, 41, 15, 36)); for (const [x, u] of [[21, 28], [21, 35], [28, 37], [47, 37], [52, 30]]) p.dot('#e8f0ff', x, u).dot(D, x + 1, u + 1); p.row(D, 31, 24, 1, 16).row(D, 44, 23, 1, 17);
    p.fill(I, C(46, 27, 50, 12, 57, 5, 66, 8, 73, 14, 72, 20, 64, 19, 60, 21, 57, 32)); p.fill(D, C(66, 13, 74, 14, 74, 20, 67, 20)); p.fill(I, P(56, 7, 57, 0, 61, 6)); p.dot('#ff5a2a', 62, 11, 63, 11, 62, 12, 63, 12).dot('#ffe15a', 63, 11); p.dot('#ff8a3a', 71, 16, 72, 16); p.fill('#ff6a2a', C(54, 5, 47, 3 + t, 41, 9 - t, 44, 12, 38, 18 + t, 43, 20, 40, 27, 48, 25, 52, 14)); p.fill('#ffc94a', C(52, 8, 47, 9 + t, 47, 14, 44, 19, 48, 20, 51, 13), { line: 0 });
    p.fill('#d8322a', C(28, 20, 37, 23, 46, 20, 47, 32, 38, 34, 28, 32)); p.row(G, 28, 30, 19, 2); p.fill(G, C(30, 18, 37, 20, 45, 17, 46, 21, 37, 24, 29, 22)); p.row(G, 58, 16, 9).row(G, 62, 12, 1, 7);
    for (const [x, s] of [[19, S[0]], [43, S[2]]]) { p.fill(I, P(x, 36, x + 7, 36, x + 5 + s, 52, x + s, 52)); p.fill('#33243a', P(x - 1 + s, 51 - y, x + 6 + s, 51 - y, x + 7 + s, 55 - y, x - 1 + s, 55 - y)); } p.dy = 0; } },
  ruyi: { w: 24, h: 112, foot: 108, draw(p) { // gậy như ý dựng đứng
    p.fill('#d8322a', P(7, 14, 17, 14, 17, 98, 7, 98)); p.row('#8f1812', 14, 16, 2, 82).row('#ff8a6a', 9, 16, 1, 82); for (const y of [2, 88]) { p.fill('#ffcf4a', P(3, y, 21, y, 21, y + 20, 3, y + 20)); p.row('#fff6c8', 5, y + 3, 2, 14).row('#b8761a', 4, y + 9, 16, 2); } for (const y of [38, 54, 70]) p.dot('#ffe15a', 11, y, 12, y + 1, 11, y + 2, 12, y + 3, 11, y + 4, 10, y + 2, 13, y + 2);
  } },
});
Object.assign(ART, {
  ev_horse: [['#ff6a2a', 'M-8 -38Q-34 -34 -40 -8Q-30 -10 -32 6Q-24 2 -28 18Q-14 10 -12 -8Z', 6], ['#ffc94a', 'M-10 -28Q-24 -22 -28 -4Q-18 -8 -14 -18Z', 0], ['#8b9bb8', 'M-20 44Q-18 8 -8 -26L-8 -46L4 -34Q22 -30 44 -2Q48 10 38 16Q26 18 14 8Q12 26 24 44Z', 7], ['#d8e4f8', 'M-2 -26Q14 -24 28 -8Q10 -14 -2 -4Z', 0], ['#4f5b78', 'M34 2Q46 2 42 12Q34 18 26 12Z', 4], ['#ff5a2a', el(12, -14, 5), 3], ['#f7c64a', 'M-16 26L22 34L25 43H-20Z', 5]],
  ev_armor: [['#8b9bb8', 'M-34 -34L-14 -42Q0 -30 14 -42L34 -34L46 -8L32 0V34Q0 48 -32 34V0L-46 -8Z', 7], ['#c8d6f0', 'M-26 -28L-14 -32Q-16 0 -22 28L-26 26Z', 0], [N, 'M-30 10Q0 20 30 10M-30 24Q0 34 30 24', 4, '#4f5b78'], ['#f7c64a', el(0, -8, 14), 5], ['#d8322a', el(0, -8, 6), 0]],
  ev_rod: [[N, 'M-38 38L38 -38', 22, INK], [N, 'M-38 38L38 -38', 13, '#8b9bb8'], [N, 'M-34 30L30 -34', 3, '#e8f0ff'], [N, 'M-41 41L-36 36M36 -36L41 -41', 15, '#f7c64a'], [N, 'M-20 20L-17 17M-1 1L2 -2M17 -17L20 -20', 15, '#4f5b78'], [N, 'M-30 -20L-20 -30M20 30L30 20', 5, '#ffe15a']],
  ev_crown: [['#ff9ab8', petal(-2.5, 44, 12, 0, 8), 4], ['#ff9ab8', petal(-.64, 44, 12, 0, 8), 4], ['#e8a020', 'M-42 26Q-46 -34 0 -42Q46 -34 42 26L26 22Q26 -14 0 -18Q-26 -14 -26 22Z', 7], [N, 'M-34 18Q-36 -24 0 -30Q36 -24 34 18', 4, '#fff0b0'], ['#ffe08a', 'M0 -46Q18 -22 0 0Q-18 -22 0 -46Z', 5], ['#d8325a', el(0, -22, 6), 3], ['#ff9ab8', petal(1.57, 36, 13, 0, 10), 5]],
  ev_string: [['#8b5a2e', 'M4 -4L34 -46L44 -38L14 6Z', 6], ['#e8a850', 'M-40 14Q-42 -10 -14 -12Q6 -14 18 2Q24 30 -4 42Q-34 46 -40 14Z', 7], ['#7a3f1c', el(-10, 16, 11), 4], [N, 'M-28 34L38 -42M-20 40L42 -36', 3, '#fff6c8'], ['#ffd23f', star(4, 16, 5, 30, 22), 4], ['#ffd23f', star(4, 12, 4, -32, -28), 4]],
  ev_cut: [['#2c2740', el(0, 0, 40), 7], ['#e0303e', 'M-6 -38Q34 -32 36 4Q30 38 -8 37Q18 18 16 -4Q14 -26 -6 -38Z', 0], [N, 'M-46 38L46 -38', 14, INK], [N, 'M-46 38L46 -38', 6, '#fff'], ['#ffcf4a', 'M-34 14L-14 34L-20 38L-38 20Z', 4]],
  ev_wing: [['#ffffff', 'M-14 14Q-20 -26 -46 -44Q-50 -8 -34 16Z', 6], ['#ffffff', 'M14 14Q20 -26 46 -44Q50 -8 34 16Z', 6], ['#e8b83a', 'M-26 20Q-26 -24 0 -30Q26 -24 26 20Z', 7], ['#fff0b8', 'M-32 14H32V28H-32ZM-6 -30H6V38H-6Z', 5], ['#38d0ff', el(0, -6, 5), 3], ['#ff7a1f', 'M-22 30Q0 38 22 30Q14 50 0 46Q-14 50 -22 30Z', 4]],
  ev_wing1: [['#e8fbff', 'M-40 30Q-30 -20 40 -44Q46 -30 30 -20Q42 -18 28 -4Q38 0 20 10Q28 18 4 22Q-14 34 -40 30Z', 6, '#2a8ac8'], [N, 'M-24 16Q0 -16 28 -30M-14 20Q8 0 24 -10M-6 22Q8 14 16 6', 3, '#8fdcff']],
  ev_six: [['#565070', el(0, 0, 43), 7], ['#8a84a8', el(-4, -5, 34), 0], ...[0, 1, 2, 3, 4, 5].flatMap(i => { const a = i * Math.PI / 3 - Math.PI / 2, x = Math.cos(a) * 25, y = Math.sin(a) * 25; return [['#ffcf4a', el(x, y, 10), 5], [i ? '#a8701a' : '#ff5a2a', el(x, y, 4), 0]]; }), ['#2f2a3c', el(0, 0, 8), 4]],
  ev_scarab: [[N, 'M-14 -30L-4 -46M-14 30L-4 46M-32 -26L-40 -42M-32 26L-40 42M4 -28L20 -40M4 28L20 40', 11, INK], [N, 'M-14 -30L-4 -46M-14 30L-4 46M-32 -26L-40 -42M-32 26L-40 42M4 -28L20 -40M4 28L20 40', 5, '#e8a020'], ['#1f5fc0', el(-20, 0, 30, 32), 7], ['#ffc93a', 'M-46 -3H4V-30Q-20 -36 -38 -22Q-48 -12 -46 -3ZM-46 3H4V30Q-20 36 -38 22Q-48 12 -46 3Z', 4], ['#fff0a0', 'M-36 -12Q-22 -26 -6 -24Q-22 -18 -32 -8Z', 0], ['#ffc93a', el(10, 0, 12, 18), 6], ['#ff7a1f', el(34, 0, 16), 6], ['#ffe15a', el(32, -4, 9), 0]],
  ev_staff: [[N, 'M-34 40L34 -40', 22, INK], [N, 'M-34 40L34 -40', 13, '#d8322a'], [N, 'M-38 45L-24 28M24 -28L38 -45', 17, '#ffcf4a'], [N, 'M-30 32L-26 27M27 -34L31 -39', 5, '#fff6c8'], ['#ffd23f', star(4, 18, 6, -24, -24), 4], ['#ffd23f', star(4, 14, 5, 28, 26), 4]],
  ev_petal: [['#e8486e', 'M-44 0Q-14 -30 46 0Q-14 30 -44 0Z', 6], ['#ffb3c8', 'M-32 -2Q-8 -18 34 0Q-6 -4 -32 -2Z', 0], ['#fff', 'M10 -8L44 0L10 3Z', 0]],
});
ACH.push(
  { id: 'evo1', name: 'Character Development', s: 'Finish a Plot Twist and transform', ic: 'ev_horse', need: 1, val: s => cnt(s.evo), coin: 60 },
  { id: 'evo8', name: 'Plot Armor', s: 'Transform all 8 first heroes', ic: 'ev_crown', need: 8, val: s => cnt(s.evo), coin: 250, gem: 10 },
);
