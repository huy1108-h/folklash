// The Editor: trùm cuối của The Missing Pages (chương "The End"). Khung truyện, cục tẩy và các cảnh nằm ở story.js.
// W.ed giữ hết trạng thái, chỉ có dữ liệu thuần (nằm trong FROZEN): S, old là các đường tẩy; cut là vũ khí đang bị gạch;
// st 0 đánh thường, 1 "Blank Page" (dưới một phần ba máu: không đánh được ông ta, chỉ né), 2 mười hai tướng về giúp; white là độ trắng của sân.
const EDIT_AT = 1 / 3, CUT_T = 14, LANE = SWIPE_W * 2 + 8, INK_RED = '#e8413a';
STORY.push({ name: 'The End', map: 'drum', star: 'giong', from: 7, k: 1.4, d: 1.6, last: 1, boss: 'editor', sc: [['spell', { w: ['THE', 'END'] }], ['boss']], guns: ['no2', 'katana2', 'phitieu2', 'dan2', 'tre2'], cash: 300, tal: [0, 1], sk: { guard: 1, bolt: 1 }, coin: 300,
  a: 'The last page is blank. He is sitting on it, and he has notes.', z: 'He asked for one change: a happier ending. Fine. That one we kept.' });
const THE_END = STORY.length - 1, isEnd = r => r?.story === THE_END;
FOES.editor = { name: 'The Editor', s: 'Thinks every story is too long', hp: 1, spd: 62, dmg: 13, r: 46, size: 204, cash: 0, boss: true, tale: 1 }; FOECOL.editor = '#5a4a6a';
BOSS.editor = { say: 'Rewrite everything!', acts: ['strike', 'fan', 'wipe', 'call', 'loop', 'cut', 'gap', 'wipe'], b: 'scrap', call: ['typo', 5, 'typo'], c: INK_RED };
const NOTES = { strike: ['Strike that!', 'Too long!', 'No.'], fan: ['Who wrote this?', 'Paper cut!'], wipe: ['Rub it out!', 'Never happened!'], call: ['Delete!', 'Typos! Typos!'], loop: ['Circle back!', 'See me after!'], cut: ['Cut it!', 'We don’t need this!'], gap: ['Mind the gap!', 'Needs a break!'], pages: ['Start over!', 'Next draft!'] };
const CHEERS = { giong: 'Not on my page!', viking: 'And your hat!', xacuop: 'It’s a wrap!', ngokhong: 'Plot twist!', son: 'Peak fiction!', baba: 'Stew on that!', zade: 'To be continued!', lucha: 'Top rope!', bom: 'My two cents!', samurai: 'Boo!', thumb: 'Read the small print!', pino: 'True story!' };
const edOf = () => W.ed ||= { S: [], old: [], st: 0, n: 0, t: 0, ct: 0, ci: 0, white: .5, cut: null, who: null }, theEditor = () => W.foes.find(e => e.id === 'editor' && !e.dead);
const edSafe = () => W.ed?.st === 1, struck = g => !!W.ed?.cut && W.guns[W.ed.cut.i] === g;
const scold = (e, k) => say(e.x, e.y - 118, pick(NOTES[k]), '#ff6a5a', 1);
// Lật trang: tẩy cả sân thành từng dải song song, chỉ chừa một dải ngay cạnh chỗ đang đứng
function wipePage(q, a) {
  const p = W.p, c = Math.cos(a), s = Math.sin(a), me = clamp(Math.round((p.y * c - p.x * s) / LANE), -3, 3), open = clamp(me + pick(me > 2 ? [-1] : me < -2 ? [1] : [-1, 1]), -3, 3);
  for (let k = -3; k <= 3; k++) if (k !== open) q.S.push(swipe(-s * k * LANE, c * k * LANE, a, .1)); q.open = { a, k: open, t: SWIPE_T[0] + .1 };
}
// Chiêu riêng, gọi từ bossTurn (maps.js). low: dưới nửa máu
const EDITS = {
  strike(e, a, low, d) { const p = W.p; for (let i = 0; i < (low ? 4 : 3); i++) { const b = rnd(TAU), x = p.x + (p.vx || 0) * .4 * i, y = p.y + (p.vy || 0) * .4 * i; danger(x - Math.cos(b) * 2 * R, y - Math.sin(b) * 2 * R, 19, .85 + i * .38, d * 1.1, { ray: 1, a: b, l: 4 * R, c: INK_RED, by: 'editor' }); } e.t += .5; },
  wipe(e, a, low) { const q = edOf(), p = W.p, b = Math.atan2(p.y - e.y, p.x - e.x) + rnd(-.5, .5); q.S.push(swipe(p.x, p.y, b)); if (low) q.S.push(swipe(p.x, p.y, b + rnd(1.2, 1.9), .35)); e.t += .4; },
  loop(e, a, low, d) { const p = W.p; for (let i = 0; i < (low ? 2 : 1); i++) { const o = { x: p.x + (p.vx || 0) * .3 * (i + 1), y: p.y + (p.vy || 0) * .3 * (i + 1) }; keep(o, 60); danger(o.x, o.y, 128, 1.3 + i * .7, d * 1.35, { c: INK_RED, by: 'editor', loop: rnd(TAU) }); } },
  cut(e) { // gạch bỏ một vũ khí: nó rơi ra sân, chạy tới nhặt lại (hoặc đợi một lúc) là dùng được tiếp
    const q = edOf(), L = W.guns.map((g, i) => i); if (q.cut || L.length < 2) return EDITS.strike(e, 0, 0, bossDmg(e)); const i = pick(L), [o] = openSpots(1, { far: 210, rim: .7 }); q.cut = { i, id: W.guns[i].id, x: o.x, y: o.y, t: CUT_T }; const p = W.p; W.fx.push({ k: 'slit', x: p.x, y: p.y - 6, a: -.5, r: 70, c: INK_RED, t: .26, T: .26 }); W.fx.push({ k: 'zap', c: INK_RED, pts: [[p.x, p.y], [o.x, o.y]], x: p.x, y: p.y, t: .3, T: .3 }); ring(o.x, o.y, 90, INK_RED, .4); jolt(6); tone(900, 200, .2, 'sawtooth', .05);
  },
};
WRATH.editor = (e, a) => { scold(e, 'pages'); wipePage(edOf(), Math.round(a / (Math.PI / 2)) * Math.PI / 2 + rnd(-.25, .25)); return 2.7; };
// Chạy cùng lượt của trùm. Trả về true thì ông ta đứng yên
function editFlow(e, dt) {
  const q = edOf(); if (q.st === 0 && e.hp <= e.hp0 * EDIT_AT) { // xoá trắng cả trang
    Object.assign(q, { st: 1, n: 3, t: 1.5, S: [], cut: null }); W.bad = []; W.haz = []; W.marks = []; for (const f of W.foes) if (f !== e) { puff(f.x, f.y, '#ffffff', 8); f.gone = 1; } W.foes = W.foes.filter(f => !f.gone); toast('Blank page!'); jolt(14); S.big(); W.punch = 1; for (const r of [160, 320, 520]) ring(e.x, e.y, r, '#ffffff', .4 + r / 900);
  }
  if (q.st !== 1) return false; e.t = 1.6; e.cast = .2; const k = Math.min(1, dt * 3); e.x -= e.x * k; e.y -= e.y * k; W.spawnT = Math.max(W.spawnT, 1.5);
  if ((q.t -= dt) > 0) return true; if (q.n-- > 0) { q.t = 2.35; scold(e, 'pages'); wipePage(q, (q.n % 2 ? 0 : Math.PI / 2) + rnd(-.3, .3)); return true; }
  q.st = 2; q.ct = .5; q.ci = 0; toast('Nobody cuts our scene!'); S.up(); heal(W.s.hp * .25); ring(W.p.x, W.p.y, 260, '#ffd23f', .6); return false;
}
const castOf = () => STORY.slice(0, THE_END).map(t => t.star).filter(k => k !== G.run.char);
function stepEd(dt) {
  if (!isEnd(G.run) || !W.boss) return; const q = edOf(), p = W.p, e = theEditor(); if (q.open && (q.open.t -= dt) <= 0) q.open = null; if (!e || W.over) { q.S = []; q.cut = null; if (!e) q.white = Math.max(0, q.white - dt); }
  stepSwipes(q.S, q.old, dt); const c = q.cut; if (c) { c.t -= dt; if (c.t <= 0 || hyp(c.x - p.x, c.y - p.y) < 40) { q.cut = null; if (c.t > 0) { puff(c.x, c.y, '#ffd23f', 12); say(p.x, p.y - 58, 'Stet!', '#ffd23f', 1); S.up(); } } }
  if (!e) return; const cast = castOf(), to = q.st === 1 ? .94 : q.st ? .8 * Math.max(0, 1 - q.ci / cast.length) : .5; q.white += clamp(to - q.white, -dt * .5, dt * .9); if (q.st < 2) return;
  const w = q.who; if (!w) { if ((q.ct -= dt) > 0) return; const id = cast[q.ci % cast.length], a = rnd(TAU); q.ci++; q.who = { id, x: Math.cos(a) * (R + 10), y: Math.sin(a) * (R + 10), st: 0, t: 0, f: 1 }; puff(q.who.x, q.who.y, '#fff6df', 10); return; }
  w.t += dt; const x = e.x - w.x, y = e.y - w.y, l = hyp(x, y) || 1; if (w.st === 0) { // một tướng chạy vào đánh một đòn rồi nhảy ra
    w.x += x / l * 640 * dt; w.y += y / l * 640 * dt; w.f = Math.sign(x) || 1; if (l > e.r + 34) return; Object.assign(w, { st: 1, t: 0, vx: -x / l, vy: -y / l }); say(w.x, w.y - 50, CHEERS[w.id], '#ffe15a', 1); W.fx.push({ k: 'slit', x: e.x, y: e.y, a: rnd(TAU), r: 120, c: '#ffd23f', t: .24, T: .24 }); inkBurst(w.x, w.y, 170, 18); hurtFoe(e, e.hp0 * .014, 0, 0, { dot: 1, c: '#ffd23f' }); jolt(6); S.crit(); return;
  }
  w.x += w.vx * 330 * dt; w.y += w.vy * 330 * dt; if (w.t > .75) { puff(w.x, w.y, '#fff6df', 6); q.who = null; q.ct = q.ci < cast.length ? 1.1 : 3; }
}
const goodEd = q => !q || typeof q === 'object' && ['S', 'old'].every(k => Array.isArray(q[k]) && q[k].every(s => Number.isFinite(s.x + s.y + s.a + s.t))) && Number.isFinite(q.white + q.ci + q.st) && (!q.who || !!CHARS[q.who.id]) && (!q.cut || !!WEAPONS[q.cut.id]);

/* ---------- vẽ ---------- */
const paleOf = () => G.run.vil === 'editor' ? .85 : isEnd(G.run) ? W.ed ? W.ed.white : .5 : 0;
function drawPale() { const a = paleOf(); if (a < .01) return; cx.globalAlpha = a; cx.fillStyle = '#fffaf0'; cx.fillRect(-3 * R, -3 * R, 6 * R, 6 * R); cx.globalAlpha = Math.min(.5, a); cx.strokeStyle = '#c8b8a0'; cx.lineWidth = 5; cx.beginPath(); cx.arc(0, 0, R + 4, 0, TAU); cx.stroke(); cx.globalAlpha = 1; } // sân bị tẩy trắng
function drawEdLow() {
  const q = W.ed; for (const h of W.haz) if (h.loop !== undefined) { // vòng khoanh bút đỏ, bút chạy tới đâu vòng hiện tới đó
    const u = clamp((1 - h.t / h.T) * 1.5, 0, 1), n = Math.ceil(u * 60); cx.strokeStyle = INK_RED; cx.lineWidth = 9; cx.globalAlpha = .95; cx.beginPath(); let x = h.x, y = h.y; for (let i = 0; i <= n; i++) { const a = h.loop + i / 60 * TAU * 1.12, r = h.r + Math.sin(i * .5) * 4 + i * .16; x = h.x + Math.cos(a) * r; y = h.y + Math.sin(a) * r; cx.lineTo(x, y); } cx.stroke(); cx.globalAlpha = 1; if (u < 1) put('redpen', 58, x + 14, y - 24, { rot: calm ? 0 : Math.sin(W.time * 30) * .12 });
  }
  if (!q) return; drawSwipesLow(q.S, q.old); const o = q.open; if (o && o.t > 0) inDisc(() => { cx.save(); cx.rotate(o.a); cx.globalAlpha = .3 + (calm ? 0 : Math.sin(W.time * 9) * .12); cx.fillStyle = '#6fd06a'; cx.fillRect(-2 * R, (o.k - .5) * LANE + 4, 4 * R, LANE - 8); cx.restore(); });
}
function drawEdTop() {
  const q = W.ed; if (!q) return; drawSwipesTop(q.S); const c = q.cut, w = q.who; if (c) { const b = calm ? 0 : Math.sin(W.time * 5) * 5; gleam(c.x, c.y, 40); shadow(c.x, c.y + 24, 15); put(c.id, 46, c.x, c.y + b); cx.strokeStyle = INK_RED; cx.lineWidth = 4; cx.beginPath(); cx.arc(c.x, c.y, 36, -Math.PI / 2, -Math.PI / 2 + TAU * c.t / CUT_T); cx.stroke(); if (hyp(c.x - W.p.x, c.y - W.p.y) > 150) wayTo(c.x, c.y, '#ff6a5a'); }
  if (w) { const u = w.st ? Math.sin(Math.min(1, w.t / .75) * Math.PI) * 60 : calm ? 0 : Math.abs(Math.sin(w.t * 16)) * 7, id = w.id + '@w' + Math.floor(w.t * 12) % 4; shadow(w.x, w.y + 28, 22); if (!w.st) for (const k of [3, 2, 1]) put(id, 66, w.x - w.f * k * 17, w.y - u, { flip: w.f, a: .16 }); put(id, 68, w.x, w.y - u, { flip: w.f, rot: w.st ? -w.f * w.t * 8 : 0, a: w.st ? 1 - w.t * .6 : 1 }); }
}
BEAST.editor = { w: 208, h: 216, foot: 206, draw(p, o) { // người gầy khoác áo ghi lê, mũ lưỡi trai xanh của toà soạn, kính tròn loá sáng, râu kẽm; tay này cục tẩy, tay kia bút đỏ
  const s = SW[o.f] * 2, u = o.f % 2, a = o.a ? 1 : 0, V = '#4a3f6a', Vd = '#33294e', W1 = '#fff6e8', K = '#f0cdb0', Kd = '#d8a888', Rr = INK_RED, G = '#3f9a6a', H = '#c8c0d8', D = '#2a1c34';
  p.fill(D, C(78, 164, 98, 164, 98 + s, 196, 74 + s, 196)); p.fill(D, C(108, 164, 128, 164, 132 - s, 196, 108 - s, 196)); p.fill('#5a3024', C(66 + s, 194, 99 + s, 192, 100 + s, 206, 62 + s, 206)); p.fill('#5a3024', C(107 - s, 192, 140 - s, 194, 144 - s, 206, 106 - s, 206)); p.dy = u;
  p.fill(Vd, C(70, 150, 58, 184 + s, 78, 180, 86, 160)); p.fill(Vd, C(136, 150, 150, 184 - s, 128, 180, 120, 160));
  p.fill(W1, C(66, 112, 104, 100, 142, 112, 146, 150, 104, 160, 62, 150), { soft: 1 }); p.fill(V, C(70, 112, 90, 106, 104, 136, 118, 106, 138, 112, 142, 168, 104, 176, 66, 168), { soft: 1 }); p.fill(Rr, C(98, 108, 110, 108, 114, 142, 104, 154, 94, 142)); p.fill(Rr, C(96, 104, 112, 104, 110, 113, 98, 113)); for (const y of [148, 160]) p.fill('#ffcf3a', E(118, y, 2.6), { line: 0 }); p.row('#ffcf3a', 72, 150, 16, 2); p.fill('#fff6df', P(74, 138, 88, 138, 88, 148, 74, 148)); p.row('#e8413a', 76, 141, 9, 1).row('#8a7a9a', 76, 144, 9, 1);
  const t = a * -30; p.fill(W1, C(68, 114, 54, 116, 34, 138 + t * .7, 44, 152 + t * .7, 66, 134)); p.fill('#ff8aa8', P(2, 126 + t, 46, 112 + t, 60, 150 + t, 16, 166 + t)); p.fill('#ffc0d0', P(6, 128 + t, 28, 121 + t, 31, 128 + t, 9, 135 + t), { line: 0 }); p.fill('#3f6ad8', P(26, 119 + t, 46, 112 + t, 60, 150 + t, 40, 157 + t)); p.fill(W1, P(33, 117 + t, 38, 115 + t, 52, 153 + t, 47, 155 + t), { line: 0 }); p.fill(K, E(46, 140 + t, 9, 8)); p.row(Kd, 40, 142 + t, 10, 1);
  p.fill('#2f7a54', C(50, 122, 58, 116, 64, 124, 56, 130)); p.fill('#2f7a54', C(144, 116, 152, 122, 148, 130, 140, 124)); const r = a * 26; p.fill(W1, C(140, 114, 154, 116, 170, 136 - r * .4, 162, 148 - r * .4, 142, 134)); p.fill(Rr, P(170, 74 - r, 180, 76 - r, 172, 158 - r, 162, 156 - r)); p.fill('#ff8a7a', P(172, 78 - r, 175, 78 - r, 168, 154 - r, 165, 154 - r), { line: 0 }); p.fill('#ffe2b0', P(162, 156 - r, 172, 158 - r, 164, 172 - r)); p.fill(Rr, P(163, 166 - r, 166, 167 - r, 164, 172 - r), { line: 0 }); p.fill('#fff6e8', P(170, 74 - r, 180, 76 - r, 181, 66 - r, 171, 64 - r)); p.fill(K, E(167, 134 - r, 9, 8));
  p.dy = u - a * 3; p.fill(H, C(56, 72, 54, 40, 72, 22, 104, 16, 136, 22, 154, 40, 152, 72, 140, 86, 68, 86)); p.fill(K, C(62, 58, 68, 36, 104, 30, 140, 36, 146, 58, 140, 88, 104, 108, 68, 88), { soft: 1 }); p.fill(K, E(58, 68, 7, 9)); p.fill(K, E(150, 68, 7, 9)); p.fill(H, C(56, 50, 66, 44, 68, 66, 60, 70)); p.fill(H, C(152, 50, 142, 44, 140, 66, 148, 70));
  p.fill('#2f7a54', C(60, 40, 74, 26, 104, 22, 134, 26, 148, 40, 104, 48)); p.fill(G, C(48, 46, 74, 36, 104, 34, 134, 36, 160, 46, 150, 56, 104, 50, 58, 56)); p.fill('#8fe0b0', C(62, 45, 84, 39, 104, 38, 90, 42), { line: 0 }); p.fill(Rr, P(138, 34, 172, 20, 174, 25, 141, 40)); p.fill('#ffe2b0', P(172, 20, 181, 19, 174, 25)); 
  for (const x of [84, 124]) { p.fill(D, E(x, 67, 15, 14)); p.fill(a ? '#ffe0d8' : '#e8f4ff', E(x, 67, 12, 11), { line: 0 }); p.fill('#ffffff', P(x - 9, 72, x + 1, 58, x + 5, 58, x - 5, 75), { line: 0 }); p.fill(a ? Rr : D, E(x + 2, 69, a ? 4 : 3, a ? 4 : 3.6), { line: 0 }); } p.row(D, 98, 65, 12, 3); p.fill(D, P(68, 50, 98, 58, 98, 62, 68, 55), { line: 0 }); p.fill(D, P(140, 50, 110, 58, 110, 62, 140, 55), { line: 0 });
  p.fill(Kd, C(100, 66, 108, 66, 114, 84, 104, 88, 97, 83)); p.fill(K, C(101, 66, 107, 66, 110, 80, 103, 84, 99, 80), { line: 0 }); p.fill(H, C(104, 88, 90, 86, 74, 94, 66, 86, 80, 96, 104, 95, 128, 96, 142, 86, 134, 94, 118, 86)); if (a) { p.fill('#7a1028', C(92, 97, 116, 97, 113, 106, 95, 106)); p.row('#ffffff', 95, 97, 18, 2); } else p.row('#8a4a3a', 98, 99, 13, 2); p.dy = 0; } };
Object.assign(ART, {
  redpen: [['#e8413a', 'M-8 18L18 -36L33 -28L8 26Z', 6], ['#fff6e8', 'M18 -36L24 -47L38 -40L33 -28Z', 5], ['#ffe2b0', 'M-8 18L8 26L-13 42Z', 5], ['#e8413a', 'M-13 42L-11 32L-4 36Z', 0], [N, 'M-1 20L24 -31', 4, '#ff9a8a']],
  x_cut: [['#fff6df', 'M-34 -38H34V38H-34Z', 7], [N, 'M-22 -20H22M-22 0H22M-22 20H10', 6, '#b8a47a'], [N, 'M-40 30L40 -30', 17, INK], [N, 'M-40 30L40 -30', 10, '#e8413a']],
  t_rub: [['#ffd23f', 'M-46 -20Q-46 -34 -32 -34H40Q48 -34 48 -24V22Q48 34 36 34H-34Q-46 34 -46 22Z', 7], ['#fff0a8', 'M-40 -26H40V-14H-40Z', 0], ['#e8413a', 'M-12 -34H40Q48 -34 48 -24V22Q48 34 36 34H-12Z', 6], ['#fff8ea', 'M0 -34H12V34H0Z', 0], ['#ff9a8a', 'M18 -26H40V-18H18Z', 0], [N, 'M-38 44L-20 44M-10 46H2', 5, '#ffd23f']],
});

/* ---------- chiến lợi phẩm: cục tẩy của riêng mình ---------- */
TROPHY.editor = 't_rub';
ITEMS.t_rub = { name: 'Rub It In', s: 'Your own giant eraser', price: 36, desc: 'Every 9 seconds a giant eraser sweeps through the biggest crowd nearby. It never touches you.', st: { dmg: .05 }, boss: 'editor', max: 1 };
const RUB = 9;
function stepRub(L, dt) { L.rubS ||= []; L.rubO ||= []; L.rub ??= 3; if ((L.rub -= dt) <= 0) { const e = crowdSpot(430, 110); if (!e) L.rub = .3; else { L.rub = RUB; L.rubS.push({ ...swipe(e.x, e.y, Math.atan2(e.y - W.p.y, e.x - W.p.x) + rnd(-.4, .4)), t: .3, mine: 1 }); if (!quiet('rub', .3)) noise(700, 2200, .4, .14, 1.2); } } stepSwipes(L.rubS, L.rubO, dt); }

/* ---------- màn hình ---------- */
const endArt = who => `<div class="scene blank endart"><img class="view" src="${mapThumb('drum')}" alt=""><img class="ed" src="${iconURL('editor')}" alt=""><img class="who" src="${iconURL(who)}" alt=""></div>`;
const endTile = () => { const o = pageOpen(THE_END), w = pageWon(THE_END); return `<button data-page1="${THE_END}" class="last ${w ? 'won' : o ? 'next' : ''}" ${o ? '' : 'disabled'} aria-label="The End${o ? '' : ', locked: find all twelve pages'}"><img src="${iconURL('editor')}" class="${o ? '' : 'dark'}" alt=""><strong>${o ? 'The End' : '? ? ?'}</strong>${w ? ic('i_check', 'Finished') : o ? '' : ic('i_lock', 'Locked')}</button>`; };
function curtain(r, gift) { // hết truyện: mười hai tướng ra chào
  const t = STORY[THE_END], cast = [...new Set([...STORY.slice(0, THE_END).map(t => t.star), r.char])];
  $('end').innerHTML = `<div class="card pgend win curt"><p class="date">The Missing Pages</p><h2>The End</h2><div class="bows">${cast.map((k, i) => `<img src="${iconURL(k)}" alt="${CHARS[k].name}" title="${CHARS[k].name}" style="--i:${i}">`).join('')}</div><p class="tale">${t.z}</p>
    <p class="haul">${ic('coin', 'Coins')}+${r.coins}<span>${ic('i_dmg', 'Monsters defeated')}${r.kills}</span></p>${r.fresh?.length || r.opened ? `<div class="ups">${mapUps(r)}${r.fresh?.length ? `<p class="up on">${r.fresh.map(k => ic(k, ITEMS[k].name)).join('')}<span>New in the shop: <b>${ITEMS[r.fresh[0]].name}</b></span></p>` : ''}</div>` : ''}${questRow()}
    <button class="gold" data-act="home">${PLAY}Main menu</button><div class="row"><button data-act="again">Play again</button><button data-act="story1">All pages</button></div></div>`; show('end'); $('end').querySelector('button').focus(); S.up();
}
