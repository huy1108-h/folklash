// Under the Weather: gần như wave nào cũng có một kiểu trời. Shop báo trước, để còn lựa đồ theo trời; không ưng thì nhờ Cóc nghiến răng xin trời khác.
// run.sky = { s: hạt giống, x: { wave: 'rain' | 'clear' }, n: wave đã nhờ Cóc }. Trời của wave nào tính ra từ hạt giống (skyAt), không cần lưu cả danh sách.
// W.sky = trạng thái trong trận (toàn số và mảng, nằm trong FROZEN). Chỉ có ở ván thường và Endless; Daily, Tall Tales, truyện, lưu diễn thì trời luôn quang.
// up: cái lợi, down: cái hại, mỗi dòng [hình, câu]. rx: ba phản ứng mạnh hơn một cấp dưới trời này; mười lăm phản ứng chia đều cho năm kiểu trời.
const WX = {
  rain: { name: 'Raining Cats and Dogs', s: 'Shock jumps around, fire goes out', ic: 'wx_rain', c: '#6ab8ff', wet: 1, q: 'Take a hat. A hard one.', up: [['e_shock', 'Shock jumps to <b>2</b> more monsters'], ['wx_cat', 'Cats and dogs land on monsters']], down: [['hoama', 'Fire goes out after <b>1</b> second']], rx: ['wire', 'acid', 'duck'] },
  snow: { name: 'Snow Way Out', s: 'Slippery ground, but slows last twice as long', ic: 'wx_snow', c: '#c8f0ff', q: 'Walk like a penguin.', up: [['e_slow', 'Slows last <b>twice</b> as long'], ['e_stun', 'Stuns last <b>50%</b> longer']], down: [['j_ice', 'You slide around']], rx: ['cuts', 'frame', 'link'] },
  wind: { name: 'Gone with the Wind', s: 'Every shot bends, poison spreads', ic: 'wx_wind', c: '#d8f4e4', q: 'Aim next to it, not at it.', up: [['s_ban', 'Shots that fly with the wind hit <b>30%</b> harder'], ['e_poison', 'Poison blows onto <b>1</b> more monster']], down: [['wx_leaf', 'Every shot bends, theirs too']], rx: ['boom', 'tea', 'coma'] },
  heat: { name: 'Hot Mess', s: 'Fire spreads, slows melt away', ic: 'wx_heat', c: '#ffb03a', q: 'I am slowly turning into soup.', up: [['hoama', 'Fire jumps to <b>1</b> more monster and burns <b>30%</b> hotter']], down: [['e_slow', 'Slows melt twice as fast']], rx: ['tar', 'crack', 'steak'] },
  storm: { name: 'Bolt from the Blue', s: 'Lightning strikes anyone in the circles', ic: 'wx_storm', c: '#ffe15a', wet: 1, q: 'Stand next to someone taller.', up: [['e_shock', 'Lightning hurts and shocks monsters']], down: [['i_skull', 'It can hit you too. Leave the circles']], rx: ['fuse', 'rude', 'cling'] },
  bow: { name: 'Over the Rainbow', s: 'Stand at its end for a pot of gems', ic: 'wx_bow', c: '#ff9ad8', q: 'There is gold. I checked.', up: [['wx_pot', 'Stand where the rainbow ends to get gems']], down: [], rx: [] },
};
const CLEAR = { name: 'Clear skies', s: 'Nothing falls from the sky', ic: 'wx_clear', c: '#8fd8ff', q: 'Nothing today. I am as bored as you.', up: [], down: [], rx: [] };
// Khí hậu từng map: số là độ hay gặp. Cầu vồng không có ở đây vì nó chỉ hiện sau mưa.
const CLIMATE = { drum: 'rain3 heat3 storm2 wind1', fjord: 'snow5 wind3 rain1', sands: 'heat4 wind4 storm1', crater: 'heat4 rain2 storm2', lagoon: 'storm4 rain3 wind2', sky: 'wind4 storm3 snow2', vault: 'heat3 wind2 rain2', woods: 'rain3 snow3 wind2', market: 'rain4 heat3 storm2', torii: 'snow3 rain2 wind3', court: 'rain3 wind2 snow2 heat2', splash: 'rain3 storm3 heat2', loa: 'wind3 rain3 heat2 storm2' };
for (const k in CLIMATE) CLIMATE[k] = CLIMATE[k].split(' ').map(q => [q.slice(0, -1), +q.slice(-1)]);
const SKYLESS = ['moon', 'stars', 'fog']; // điềm lạ đã chiếm bầu trời thì thôi

/* ---------- dự báo ---------- */
const skyDraw = (r, w, n) => hsh(r.sky.s * 1.37 + w * 17.3 + n * 5.1);
const skyWave = (r, w) => w > 0 && !isBoss(w) && !SKYLESS.includes(r.omens?.[w]);
function skyPick(r, q, skip) { const L = (CLIMATE[r.map] || CLIMATE.drum).filter(o => !skip.includes(o[0])); let n = q * L.reduce((a, o) => a + o[1], 0); return (L.find(o => (n -= o[1]) < 0) || L[0])[0]; }
function skyAt(r, w) { // trời của wave w, '' là trời quang
  if (!r?.sky || !skyWave(r, w)) return ''; const x = r.sky.x?.[w]; if (x) return WX[x] ? x : ''; const was = skyAt(r, w - 1);
  if (WX[was]?.wet && skyDraw(r, w, 1) < .4) return 'bow'; return skyDraw(r, w, 2) > .7 ? '' : skyPick(r, skyDraw(r, w, 3), [was]);
}
const skyOf = r => WX[skyAt(r, r.wave)], skyIs = k => W.sky?.k === k, skyRx = k => W?.sky && G.phase === 'fight' && !W.over && WX[W.sky.k].rx.includes(k);
function rollSky(r) { if (plainRun(r) && (META.st.waves || 0) >= 8) r.sky = { s: 1 + Math.floor(Math.random() * 9998), x: {} }; } // người mới chơi vài wave cho quen tay đã
const croakCost = r => 8 + 4 * Math.min(r.wave, 14), croakOk = r => !!r.sky && r.sky.n !== r.wave && skyWave(r, r.wave);
function croak() { // con cóc là cậu ông Trời: nghiến răng một cái là trời đổi
  const r = G.run, now = skyAt(r, r.wave), n = croakCost(r); if (!croakOk(r) || r.cash < n) return false; r.cash -= n; r.spent = (r.spent || 0) + n; r.sky.n = r.wave;
  r.sky.x[r.wave] = now && Math.random() < .2 ? 'clear' : skyPick(r, Math.random(), [now]); tally('croak'); for (let i = 0; i < 3; i++) tone(130 + i * 18, 88, .12, 'square', .05, i * .13); noise(700, 300, .3, .08, 2, .4); return true;
}
function goodSky(r) { const q = r.sky; if (q === undefined) return; if (!q || !(q.s > 0 && q.s < 1e5) || typeof q.x !== 'object' || !q.x) { delete r.sky; return; } for (const w in q.x) if (q.x[w] !== 'clear' && !WX[q.x[w]]) delete q.x[w]; }

/* ---------- trong trận ---------- */
const newSky = (r, k = skyAt(r, r.wave)) => WX[k] ? { k, a: rnd(TAU), n: 1.6, C: [], pot: null, got: 0, fl: 0, f: 2 } : null;
const goodSkyFight = q => !!WX[q?.k] && [q.a, q.n, q.f].every(isFinite) && Array.isArray(q.C) && q.C.every(o => isFinite(o.x) && isFinite(o.y) && isFinite(o.t)) && (!q.pot || isFinite(q.pot.x) && isFinite(q.pot.y));
const HOP = { rain: ['shock', 2, 'shk'], heat: ['burn', 1, 'burn'], wind: ['poison', 1, 'psn'] }; // trời nào làm hiệu ứng nào lan sang con bên cạnh
let hopping = 0;
function skyMix(e, q, d) { // gọi trong afflict, trước khi tính phản ứng
  if (!W.sky || W.over) return; const k = W.sky.k, h = HOP[k];
  if (k === 'rain' && q === 'burn') e.burn = 1;
  else if (k === 'snow') { if (q === 'slow' || e.f.boss && q === 'stun') e.slow = 2.4; else if (q === 'stun' && e.stunCd === 2 && e.ice > 0) { e.ice *= 1.5; e.stunCd = 2.01; } } // 2.01: đã nhân rồi
  else if (k === 'heat') { if (q === 'slow') e.slow = .6; if (q === 'burn') e.burnD = Math.max(e.burnD, (4 + d * .15) * 1.3); }
  if (!h || h[0] !== q || hopping) return; hopping = 1; let n = h[1]; // chỉ lan một chặng
  for (const f of W.foes) { if (f === e || f.dead || f.down > 0 || f[h[2]] > 0 || hyp(f.x - e.x, f.y - e.y) > 135 + f.r) continue; afflict(f, q, d * .7); if (q === 'shock') W.fx.push({ k: 'zap', pts: [[e.x, e.y - 8], [f.x, f.y - 8]], x: e.x, y: e.y, t: .14, T: .14 }); else puff(f.x, f.y, RXC[q], 3); if (--n <= 0) break; }
  hopping = 0;
}
const skyWalk = (x, y) => skyIs('wind') && !W.s.coat ? 1 + .14 * (x * Math.cos(W.sky.a) + y * Math.sin(W.sky.a)) : 1;
const skyGrip = dt => skyIs('snow') && !W.s.coat ? 1 - Math.exp(-4.2 * dt) : 1;
const straight = s => !(s.home || s.kite || s.orb || s.lob || s.low || s.rope || s.back || s.saw !== undefined || s.r < 0);
function skyShot(s, dt) { if (!skyIs('wind') || !straight(s)) return; s.vx += Math.cos(W.sky.a) * 330 * dt; s.vy += Math.sin(W.sky.a) * 330 * dt; if (!s.spin && s.rot !== undefined && !s.run) s.rot = Math.atan2(s.vy, s.vx); }
const skyTail = s => skyIs('wind') && straight(s) && s.vx * Math.cos(W.sky.a) + s.vy * Math.sin(W.sky.a) > .5 * hyp(s.vx, s.vy) ? 1.3 : 1;
function skyBad(b, dt) { if (skyIs('wind') && !b.hm) { b.vx += Math.cos(W.sky.a) * 42 * dt; b.vy += Math.sin(W.sky.a) * 42 * dt; } }
function skySpot(m = 120, d0 = 150, d1 = 330) { let x = 0, y = 0; for (let i = 0; i < 20; i++) { const a = rnd(TAU), l = rnd(d0, d1), o = { x: W.p.x + Math.cos(a) * l, y: W.p.y + Math.sin(a) * l * .8 }; keep(o, m); x = o.x; y = o.y; if (!shrineBusy(x, y) && hyp(x - W.p.x, y - W.p.y) > d0 * .7) break; } return [x, y]; }
function strikeAt(x, y, soft) { const w = Math.min(7, G.run.wave); const mine = soft || W.s.coat ? 1 : 0; danger(x, y, 74, soft ? .7 : 1.15, mine ? 0 : 6.5 * CFG.dmg(w) * tough(G.run).dmg, { foe: 1, bolt: 1, mine, bite: soft ? 9 : 16, by: ['wx_storm', 'a bolt from the blue'] }); }
function skyHit(h) { // sét vừa đánh xuống một vòng tròn
  W.fx.push({ k: 'zap', c: '#ffe15a', pts: [[h.x + 60, h.y - 420], [h.x - 34, h.y - 230], [h.x + 26, h.y - 110], [h.x, h.y]], x: h.x, y: h.y, t: .26, T: .26 }); if (W.sky) W.sky.fl = .22; let n = 0;
  for (const e of W.foes) if (hyp(e.x - h.x, e.y - h.y) < h.r + e.r * .6) { if (e.dead) n++; else afflict(e, 'shock', 10 * ultD()); } if (n) tally('bolts', n);
}
const POT_T = 12, POT_R = 58, potPay = r => 7 + 2 * Math.min(r.wave, 14);
function stepSky(dt) {
  const q = W.sky, p = W.p; if (!q || W.over) return; q.fl = Math.max(0, q.fl - dt); if (W.s.nimb && (q.f -= dt) <= 0) { q.f = 3; nimbus(q); }
  if (q.k === 'rain') { // mèo và chó rơi xuống đầu quái
    if ((q.n -= dt) <= 0) { q.n = 2; const L = foesIn(430, p.x, p.y).filter(e => !(e.down > 0)), e = pick(L); if (e) q.C.push({ x: e.x, y: e.y, t: .55, d: Math.random() < .5 ? 1 : 0, f: Math.random() < .5 ? -1 : 1 }); }
    for (const c of q.C) { const was = c.t; c.t -= dt; if (was > 0 && c.t <= 0) { ring(c.x, c.y, 50, '#8fd0ff', .25); puff(c.x, c.y, '#c8e8ff', 6); if (!quiet('meow', .3)) c.d ? (tone(520, 260, .09, 'square', .05), tone(480, 240, .1, 'square', .05, .14)) : tone(700, 980, .22, 'sawtooth', .035); for (const e of foesIn(46, c.x, c.y)) { hurtFoe(e, 15 * ultD(), 0, 0, { dot: 1, c: '#bfe4ff', big: 1 }); if (!e.dead) afflict(e, 'stun', 8 * ultD()); } } }
    q.C = q.C.filter(c => c.t > -.7);
  } else if (q.k === 'wind') { if ((q.n -= dt) <= 0) { q.n = rnd(6, 9); q.to = q.a + pick([-1, 1]) * rnd(1.2, 2.4); if (!quiet('gust', 2)) noise(300, 1500, .7, .06, .8); } if (q.to !== undefined) q.a += (q.to - q.a) * Math.min(1, dt * 1.6); }
  else if (q.k === 'storm') { if ((q.n -= dt) <= 0) { q.n = 1.9; const L = foesIn(480, p.x, p.y), e = pick(L); if (!e || Math.random() < .45) strikeAt(p.x + (p.vx || 0) * .35, p.y + (p.vy || 0) * .35); else strikeAt(e.x, e.y); } }
  else if (q.k === 'bow') {
    if (!q.pot) { if ((q.n -= dt) <= 0) { const [x, y] = skySpot(); q.pot = { x, y, t: POT_T, on: 0 }; q.n = 2.5; S.star?.(); } }
    else { const o = q.pot; o.t -= dt; const near = hyp(o.x - p.x, o.y - p.y) < POT_R; o.on = clamp(o.on + (near ? dt / 1.1 : -dt), 0, 1);
      if (o.on >= 1) { for (let i = 0, n = potPay(G.run); i < n; i++) W.drops.push({ id: 'ngoc', x: o.x, y: o.y, v: 1, vx: rnd(-190, 190), vy: rnd(-190, 190), t: 0 }); q.got++; tally('pots'); ring(o.x, o.y, 90, '#ffd23f', .4); puff(o.x, o.y, '#ffe15a', 14); S.up(); say(o.x, o.y - 40, 'Jackpot!', '#ffe15a', 1); q.pot = null; q.n = 3.5; } else if (o.t <= 0) { puff(o.x, o.y, '#e8d8ff', 6); q.pot = null; q.n = 1.5; } }
  }
}
function nimbus(q) { // Foul-Weather Friend: đám mây nhỏ làm phép theo trời
  const p = W.p, e = nearest(p.x, p.y, 360); if (!e) { q.f = .5; return; } const d = 15 * ultD(); if (q.k === 'storm') return strikeAt(e.x, e.y, 1); if (q.k === 'bow') { W.drops.push({ id: 'ngoc', x: e.x, y: e.y, v: 1, vx: rnd(-90, 90), vy: rnd(-90, 90), t: 0 }); return; }
  const fx = { rain: 'shock', heat: 'burn', wind: 'poison', snow: 'slow' }[q.k]; W.fx.push({ k: 'zap', c: { shock: '#2f6fd0', burn: '#ff7a2e', poison: '#5fae2a', slow: '#8a5fd0' }[fx], pts: [[p.x - 26 * p.face, p.y - 62], [e.x, e.y - 8]], x: p.x, y: p.y, t: .16, T: .16 }); for (let i = fx === 'poison' ? 2 : 1; i > 0; i--) afflict(e, fx, d); hurtFoe(e, d, 0, 0, { dot: 1, c: WX[q.k].c });
}
function skyDone() { if (!W.sky || W.lost) return; flag('wx', W.sky.k); } // qua được một wave dưới kiểu trời này

/* ---------- vẽ: bao nhiêu hạt cũng gộp vào một nét, nên rất nhẹ ---------- */
const BOW = ['#ff6a6a', '#ffb03a', '#ffe15a', '#7be07a', '#6ab8ff', '#c79bff'], SKYTINT = { rain: '#0c2c5426', storm: '#0a103a4a', snow: '#eaf8ff30', heat: '#ff8a2016' };
function drawSkyLow() { // màu mặt sân, gợn nước, cầu vồng, bóng của mèo chó
  const q = W.sky; if (!q) return; const k = q.k; if (SKYTINT[k]) { cx.fillStyle = SKYTINT[k]; cx.beginPath(); cx.arc(0, 0, R, 0, TAU); cx.fill(); }
  if (WX[k].wet && !calm) { cx.strokeStyle = '#d8f0ff'; cx.lineWidth = 2; for (let i = 0; i < 12; i++) { const c = W.time * 1.3 + i * .37, n = Math.floor(c), u = c - n, x = W.p.x + (hsh(n * 7 + i) - .5) * 900, y = W.p.y + (hsh(n * 3 + i * 5) - .5) * 620; if (hyp(x, y) > R - 20) continue; cx.globalAlpha = .5 * (1 - u); cx.beginPath(); cx.ellipse(x, y, 4 + u * 17, 2 + u * 8, 0, 0, TAU); cx.stroke(); } cx.globalAlpha = 1; }
  if (k === 'snow') { cx.fillStyle = '#ffffff'; for (let i = 0; i < 26; i++) { const a = hsh(i * 3 + 1) * TAU, l = Math.sqrt(hsh(i * 7 + 2)) * (R - 40), r = 16 + hsh(i * 5) * 34; cx.globalAlpha = .2; cx.beginPath(); cx.ellipse(Math.cos(a) * l, Math.sin(a) * l, r, r * .42, 0, 0, TAU); cx.fill(); } cx.globalAlpha = 1; }
  if (k === 'bow' && q.pot) { const o = q.pot, a = Math.min(1, o.t * 1.5, (POT_T - o.t) * 2), s = o.x > 0 ? -1 : 1, r = 330; cx.lineWidth = 11; for (let i = 0; i < 6; i++) { cx.globalAlpha = .4 * a; cx.strokeStyle = BOW[i]; cx.beginPath(); cx.arc(o.x + s * r, o.y - 6, r + 28 - i * 11, s > 0 ? Math.PI : -Math.PI * .45, s > 0 ? Math.PI * 1.45 : 0); cx.stroke(); }
    cx.globalAlpha = .9 * a; cx.strokeStyle = '#fff3c4'; cx.lineWidth = 3; cx.setLineDash([9, 8]); cx.beginPath(); cx.arc(o.x, o.y, POT_R, 0, TAU); cx.stroke(); cx.setLineDash([]); if (o.on > 0) { cx.strokeStyle = '#ffd23f'; cx.lineWidth = 7; cx.beginPath(); cx.arc(o.x, o.y, POT_R, -Math.PI / 2, -Math.PI / 2 + o.on * TAU); cx.stroke(); } cx.globalAlpha = 1; shadow(o.x, o.y + 18, 20); put('wx_pot', 46, o.x, o.y + (calm ? 0 : Math.sin(W.time * 5) * 2), { a }); }
  for (const c of q.C) if (c.t > 0) shadow(c.x, c.y + 12, 8 + 12 * (1 - c.t / .55));
}
function drawSkyTop(ox, oy, vw, vh) { // trước ống kính. Chỗ của từng hạt tính từ giờ, không cần nhớ gì
  const q = W.sky, p = W.p; if (W.s.nimb) put('nimbus', 34, p.x - 28 * p.face, p.y - 66 + (calm ? 0 : Math.sin(W.time * 2.4) * 3), { a: q ? 1 : .55 }); if (!q) return;
  for (const c of q.C) { const up = c.t > 0 ? c.t / .55 * 330 : 0, u = c.t < 0 ? -c.t / .7 : 0; put(c.d ? 'wx_dog' : 'wx_cat', 38, c.x + u * 52 * c.f, c.y - up - Math.abs(Math.sin(u * Math.PI * 2)) * 18, { flip: c.f, rot: calm || u ? 0 : Math.sin(c.t * 14) * .3, a: 1 - u * u }); }
  const k = q.k, m = (vw < 700 ? .6 : 1) * LITE.k; if (calm) return;
  if (WX[k].wet) { cx.strokeStyle = k === 'storm' ? '#a8c4ff' : '#bfe4ff'; cx.globalAlpha = .6; cx.lineWidth = 2.5; cx.beginPath(); for (let i = 0, n = Math.round(110 * m); i < n; i++) { const v = 760 + i % 5 * 90, y = (hsh(i * 3 + 1) * vh * 1.4 + W.time * v) % (vh + 60) - 30, x = (hsh(i * 7 + 2) * (vw + 120) - W.time * v * .16 % (vw + 120) + vw + 120) % (vw + 120) - 30; cx.moveTo(ox + x, oy + y); cx.lineTo(ox + x + 5, oy + y - 30); } cx.stroke(); cx.globalAlpha = 1; }
  else if (k === 'snow') { cx.fillStyle = '#ffffff'; cx.globalAlpha = .95; for (let i = 0, n = Math.round(90 * m); i < n; i++) { const v = 44 + i % 4 * 16, s = 3 + i % 3 * 1.8, y = (hsh(i * 3 + 1) * vh + W.time * v) % (vh + 20) - 10, x = ((hsh(i * 7 + 2) * vw + Math.sin(W.time * .9 + i) * 26 - W.time * 14) % (vw + 20) + vw + 20) % (vw + 20) - 10; cx.fillRect(ox + x, oy + y, s, s); } cx.globalAlpha = 1; }
  else if (k === 'wind') { const c = Math.cos(q.a), s = Math.sin(q.a), D = hyp(vw, vh) * .6, mx = ox + vw / 2, my = oy + vh / 2; cx.strokeStyle = '#f4fff8'; cx.lineWidth = 3; cx.globalAlpha = .55; cx.beginPath(); for (let i = 0, n = Math.round(22 * m); i < n; i++) { const u = ((hsh(i * 3 + 1) * 2 * D + W.time * (430 + i % 4 * 70)) % (2 * D)) - D, w = (hsh(i * 7 + 2) - .5) * 2 * D, l = 80 + i % 3 * 40, x = mx + c * u - s * w, y = my + s * u + c * w, b = Math.sin(W.time * 3 + i) * 12; cx.moveTo(x, y); cx.quadraticCurveTo(x - c * l * .5 - s * b, y - s * l * .5 + c * b, x - c * l, y - s * l); } cx.stroke(); cx.globalAlpha = 1; for (let i = 0, n = Math.round(11 * m); i < n; i++) { const u = ((hsh(i * 11 + 5) * 2 * D + W.time * (250 + i % 3 * 60)) % (2 * D)) - D, w = (hsh(i * 13 + 4) - .5) * 1.7 * D + Math.sin(W.time * 2.2 + i * 2) * 26; put('wx_leaf', 17, mx + c * u - s * w, my + s * u + c * w, { rot: W.time * 5 + i, a: .85 }); } }
  else if (k === 'heat') { cx.fillStyle = '#ffd27a'; for (let i = 0, n = Math.round(34 * m); i < n; i++) { const y = (hsh(i * 3 + 1) * vh - W.time * (34 + i % 4 * 14)) % vh, Y = y < 0 ? y + vh : y; cx.globalAlpha = .75 * Math.min(1, Y / vh * 1.6); cx.fillRect(ox + hsh(i * 7 + 2) * vw + Math.sin(W.time * 2.4 + i) * 9, oy + Y, 3, 7); } cx.globalAlpha = 1; put('wx_heat', 96, ox + vw - 26, oy + 96, { rot: W.time * .16, a: .3 }); }
  if (q.fl > 0 && !G.still) { cx.globalAlpha = q.fl * 1.1; cx.fillStyle = '#eef4ff'; cx.fillRect(ox, oy, vw, vh); cx.globalAlpha = 1; }
}

/* ---------- bảng dự báo trong shop ---------- */
const skyTile = r => { if (!r.sky) return ''; const q = skyWave(r, r.wave) ? skyOf(r) || CLEAR : 0; return q ? `<button class="skyb${q === CLEAR ? ' calmsky' : ''}" data-k="sky" data-info="sky" title="${q.name}: ${q.s}" aria-label="Next wave: ${q.name}. ${q.s}">${ic(q.ic)}</button>` : ''; };
function skyInfo(r) {
  const q = skyOf(r) || CLEAR, n = croakCost(r), done = r.sky.n === r.wave, row = (L, k) => L.map(([i, t]) => `<li class="${k}">${ic(i)}<span>${t}</span></li>`).join('');
  const next = [1, 2].map(i => r.wave + i).filter(w => r.wave > LAST || w <= LAST).map(w => { const o = isBoss(w) ? { ic: r.wave > LAST ? 'i_skull' : MAPS[r.map].boss, name: 'Boss' } : WX[skyAt(r, w)] || CLEAR; return `<span title="${o.name}"><small>${isBoss(w) ? 'Boss' : 'Wave ' + (w + 1)}</small>${ic(o.ic, o.name)}</span>`; }).join('');
  return `<div class="wxt">${img(q.ic, 130)}<div class="wxn">${next}</div></div><h2>${q.name}</h2><ul class="wxl">${row(q.up, 'gd')}${row(q.down, 'bd')}${q === CLEAR ? '<li><span>A normal wave</span></li>' : ''}</ul>${q.rx.length ? `<div class="rxr"><span>${ic('i_react')}<b>Boosted</b></span>${q.rx.map(k => rxBtn(k)).join('')}</div>` : ''}
  <div class="toadx">${img('wx_toad', 100)}<p><b>Toad You So</b>${done ? 'My teeth hurt. Come back after the wave.' : q.q}</p><button data-act="croak" ${done || r.cash < n ? 'disabled' : ''} aria-label="Change the weather, ${n} gems">${ic('i_dice')}New sky${ic('ngoc')}${n}</button></div>`;
}

/* ---------- hai món đồ ăn theo trời ---------- */
Object.assign(ITEMS, {
  rcoat: { name: 'Rain or Shine', s: 'Weather cannot hurt or push you', price: 19, desc: 'No sliding in the snow, no walking against the wind, no lightning on your head. +1 armor, +5% move speed.', st: { coat: 1, armor: 1, spd: .05 }, max: 1 },
  nimbus: { name: 'Foul-Weather Friend', s: 'A little cloud that fights in bad weather', price: 26, desc: 'Every 3 seconds the cloud throws the weather at a monster: shock in the rain, fire in the heat, slow in the snow, poison in the wind, lightning in a storm. On clear days it naps. +5% damage.', st: { nimb: 1, dmg: .05 }, max: 1 },
});
ACH.push(
  { id: 'wxall', name: 'Weather or Not', s: 'Survive a wave in all 6 kinds of weather', ic: 'wx_clear', need: 6, val: s => cnt(s.wx), coin: 60 },
  { id: 'bolts', name: 'Lightning Strikes Twice', s: 'Let lightning beat 30 monsters', ic: 'wx_storm', need: 30, val: s => s.bolts, coin: 40 },
  { id: 'pots', name: 'Pot Committed', s: 'Reach the end of 5 rainbows', ic: 'wx_pot', need: 5, val: s => s.pots, coin: 40 });

/* ---------- hình ---------- */
const CLOUD = 'M-28 6C-50 6 -50 -18 -30 -20C-30 -42 2 -48 10 -28C32 -36 50 -12 32 2C28 6 26 6 24 6Z';
ART.wx_rain = [['#8fb4d8', CLOUD, 7], ['#c8e0f4', 'M-32 -14C-30 -34 -2 -40 4 -24C-8 -30 -22 -26 -32 -14Z', 0], ['#4aa8f0', 'M-26 14L-34 32A7 7 0 1 0 -22 32ZM2 18L-6 38A7 7 0 1 0 6 38ZM28 14L20 32A7 7 0 1 0 32 32Z', 5]];
ART.wx_storm = [['#5a5a86', CLOUD, 7], ['#8a8ab8', 'M-32 -14C-30 -34 -2 -40 4 -24C-8 -30 -22 -26 -32 -14Z', 0], ['#ffe15a', 'M4 -8L-18 20H-4L-12 46L22 10H6L16 -8Z', 6]];
ART.wx_snow = [['#dff0fa', CLOUD, 7], ['#ffffff', 'M-32 -14C-30 -34 -2 -40 4 -24C-8 -30 -22 -26 -32 -14Z', 0], ['#8fd8ff', el(-24, 24, 7) + el(4, 36, 8) + el(28, 22, 7), 5]];
ART.wx_wind = [[N, 'M-42 -14H10C30 -14 30 -40 12 -40C2 -40 -2 -32 2 -26M-46 6H28C48 6 48 34 28 34C18 34 14 26 18 20M-34 26H-6', 17, INK], [N, 'M-42 -14H10C30 -14 30 -40 12 -40C2 -40 -2 -32 2 -26M-46 6H28C48 6 48 34 28 34C18 34 14 26 18 20M-34 26H-6', 8, '#d8f4e4']];
ART.wx_heat = [['#ff8a2e', rays(10, 48, 31), 6], ['#ffd23f', el(0, 0, 26), 0], ['#fff3a0', el(-8, -9, 8, 6), 0]];
ART.wx_clear = [['#ffd23f', rays(9, 34, 22, 14, -12), 5], ['#fff6c0', el(14, -12, 13), 0], ['#ffffff', 'M-30 38C-48 38 -48 14 -30 14C-28 -4 0 -6 6 10C24 6 32 30 16 38Z', 7]];
ART.wx_bow = [[N, 'M-38 34A38 38 0 0 1 38 34', 24, INK], [N, 'M-43 34A43 43 0 0 1 43 34', 7, '#ff6a6a'], [N, 'M-37 34A37 37 0 0 1 37 34', 7, '#ffd23f'], [N, 'M-31 34A31 31 0 0 1 31 34', 7, '#5fc6ff'], ['#ffffff', 'M-46 42C-54 42 -54 28 -44 28C-42 18 -26 18 -24 28C-14 28 -14 42 -22 42ZM46 42C54 42 54 28 44 28C42 18 26 18 24 28C14 28 14 42 22 42Z', 5]];
ART.wx_pot = [['#ffd23f', el(-20, -22, 13) + el(3, -33, 14) + el(24, -21, 13), 5], ['#fff3a0', el(-23, -26, 4) + el(0, -37, 5) + el(21, -25, 4), 0], ['#4a4460', 'M-38 -6H38C48 22 34 46 0 46C-34 46 -48 22 -38 -6Z', 7], ['#7a7498', 'M-28 6C-32 20 -26 30 -18 36C-22 24 -22 14 -18 6Z', 0], ['#5a5476', rr(-44, -13, 88, 14, 6), 6]];
ART.wx_leaf = [['#8fc04a', 'M-44 8C-24 -34 20 -36 46 -10C30 26 -16 36 -44 8Z', 7], [N, 'M-40 8C-14 0 14 -8 36 -10', 5, '#4a7a24']];
ART.wx_cat = [['#ffb05a', 'M-30 -18L-34 -46L-14 -32H14L34 -46L30 -18C48 -8 46 6 34 6L42 30L26 26L20 40H-20L-26 26L-42 30L-34 6C-46 6 -48 -8 -30 -18Z', 6], ['#fff3da', el(0, 18, 15, 13), 0], ['#2b2440', el(-13, -10, 5, 7) + el(13, -10, 5, 7), 0], ['#ff7a9a', 'M-5 0H5L0 6Z', 0], ['#e0803a', 'M-6 -32H-1V-22H-6ZM3 -32H8V-22H3Z', 0]];
ART.wx_dog = [['#a8744a', 'M-24 -34C-44 -40 -50 -10 -38 -2C-40 2 -40 6 -34 6L-42 30L-26 26L-20 40H20L26 26L42 30L34 6C40 6 40 2 38 -2C50 -10 44 -40 24 -34C10 -42 -10 -42 -24 -34Z', 6], ['#fff3da', el(0, 2, 17, 13) + el(0, 26, 13, 9), 0], ['#2b2440', el(-13, -14, 5, 6) + el(13, -14, 5, 6) + el(0, -3, 7, 5), 0], ['#ff6a7a', 'M-5 8H5V16C5 22 -5 22 -5 16Z', 0]];
ART.wx_toad = [['#6fae4a', 'M-40 6C-46 -10 -36 -20 -28 -20C-30 -40 -8 -42 -6 -26H6C8 -42 30 -40 28 -20C36 -20 46 -10 40 6C48 26 30 42 0 42C-30 42 -48 26 -40 6Z', 7], ['#c8e89a', 'M-28 16C-20 38 20 38 28 16C14 22 -14 22 -28 16Z', 0], ['#fff', el(-17, -24, 8) + el(17, -24, 8), 0], ['#2b2440', el(-15, -23, 4, 5) + el(19, -23, 4, 5), 0], [N, 'M-24 4C-10 14 10 14 24 4', 5, '#2f5a24'], ['#4a8a34', el(-30, 0, 4) + el(31, 2, 4) + el(-34, 14, 3), 0], ['#e0402e', 'M-16 26L0 33L-16 41ZM16 26L0 33L16 41Z', 4]];
ART.rcoat = [['#ffd23f', 'M0 -46C22 -46 28 -26 24 -12L42 32L22 36V46H-22V36L-42 32L-24 -12C-28 -26 -22 -46 0 -46Z', 7], ['#4a3a20', 'M0 -34C14 -34 16 -18 10 -10H-10C-16 -18 -14 -34 0 -34Z', 0], ['#e0a020', 'M-3 -8H3V46H-3Z', 0], ['#fff', el(10, 4, 4) + el(10, 18, 4) + el(10, 32, 4), 0]];
ART.nimbus = [['#8a86b8', 'M-28 26C-50 26 -50 0 -30 -2C-30 -28 4 -34 12 -12C34 -20 50 6 32 20C28 26 26 26 24 26Z', 7], ['#b8b4e0', 'M-30 2C-26 -20 -2 -24 4 -8C-8 -14 -22 -10 -30 2Z', 0], ['#2b2440', 'M-20 0L-6 6V12H-18ZM18 0L4 6V12H16Z', 0], [N, 'M-10 20C-4 15 2 15 8 20', 4, INK], ['#ffe15a', 'M-2 28L-14 44H-5L-8 50L8 38H0L6 28Z', 4]];
