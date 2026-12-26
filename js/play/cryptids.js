// Cryptid Currency: tám sinh vật bí ẩn thỉnh thoảng băng qua sân vài giây. Chúng không phải quái: không đánh, không trúng đòn, phải tự chạy tới bắt.
// Mỗi con một kiểu bắt. Bắt được thì có một tấm hình trong Book và một đồng xu: vào shop trả thay cho bất kỳ một món nào.
// run.cry = { n: số lần gặp trong ván, w: wave gặp gần nhất, c: [id các đồng xu đang giữ] }.
// W.cry = { k, t: còn mấy giây, x, y, f: hướng mặt, s: đang làm gì, u: còn mấy giây thì đổi việc, n, a, b, v: số riêng của từng con, L: [[số…]…], got } (toàn số, nằm trong FROZEN).
// aim(q, p): chỗ cần đứng để bắt, null là đứng yên. Bot và bài kiểm tra dùng nó.
const CRY_MAX = 3, CRY_COIN = 25;
const cryTouch = (q, r = 44) => hyp(W.p.x - q.x, W.p.y - q.y) < r, cryIn = (x, y, m = 60) => { const d = hyp(x, y), l = R - m; return d > l ? [x * l / d, y * l / d] : [x, y]; };
function crySpot(lo, hi, x = W.p.x, y = W.p.y) { // một chỗ quanh (x, y) mà màn hình nào cũng thấy; điện thoại cầm ngang thấy ít theo chiều dọc
  let P = [x, y]; for (let i = 0; i < 24; i++) { const a = rnd(TAU), d = rnd(lo, hi); P = [x + Math.cos(a) * d, y + Math.sin(a) * d * .75]; if (hyp(...P) < R - 60 && !shrineBusy(...P)) return P.map(Math.round); } return cryIn(...P).map(Math.round);
}
function cryPast(q, lo, hi) { // chỗ kế để đi tới mà không đi xuyên qua người chơi
  let P; for (let i = 0; i < 12; i++) { P = crySpot(lo, hi); const dx = P[0] - q.x, dy = P[1] - q.y, l = hyp(dx, dy) || 1, u = clamp(((W.p.x - q.x) * dx + (W.p.y - q.y) * dy) / l, 0, l); if (hyp(q.x + dx / l * u - W.p.x, q.y + dy / l * u - W.p.y) > 90) break; } return P;
}
const cryGo = (q, x, y, v, dt) => { const dx = x - q.x, dy = y - q.y, d = hyp(dx, dy); if (d < 4) return true; const m = Math.min(d, v * dt); q.x += dx / d * m; q.y += dy / d * m; if (Math.abs(dx) > 6) q.f = Math.sign(dx); keep(q, 34); return d - m < 4; };
const cryAway = (q, v, dt) => { const dx = q.x - W.p.x, dy = q.y - W.p.y, d = hyp(dx, dy) || 1; cryGo(q, q.x + dx / d * 90, q.y + dy / d * 90, v, dt); };

const CRY = {
  ness: { name: 'Loch Ness Mobster', from: 'Scotland', ic: 'c_ness', home: 'fjord lagoon market splash', T: 17, how: 'Follow the bubbles. Touch her when she comes up.', s: 'Runs the lake. You never saw her, capisce?', tip: 'Follow the bubbles!',
    start(q) { [q.a, q.b] = crySpot(130, 220); q.u = 1.4; q.s = 0; },
    step(q, dt) { // lặn tới chỗ có bọt, nổi lên một lát rồi lại lặn
      if (!q.s) { const d = hyp(q.a - q.x, q.b - q.y); cryGo(q, q.a, q.b, d / Math.max(.05, q.u), dt); if ((q.u -= dt) <= 0) { q.x = q.a; q.y = q.b; q.s = 1; q.u = 1.7; q.f = Math.sign(W.p.x - q.x) || 1; puff(q.x, q.y, '#8fd8ff', 12); ring(q.x, q.y + 16, 62, '#c8f0ff', .35); if (!G.manual) noise(900, 300, .25, .12, 1); } return; }
      if (cryTouch(q, 50)) return 1; if ((q.u -= dt) <= 0) { if (++q.n >= 6) return 2; [q.a, q.b] = crySpot(110, 215); q.s = 0; q.u = 1.25; puff(q.x, q.y, '#8fd8ff', 8); }
    }, aim: q => q.s ? [q.x, q.y] : [q.a, q.b],
    low(q) { const o = cx.globalAlpha, w = calm ? 0 : Math.sin(W.time * 4) * 3; const pool = (x, y, r, a) => { cx.globalAlpha = a; cx.fillStyle = '#2f7ab8'; cx.beginPath(); cx.ellipse(x, y, r, r * .42, 0, 0, TAU); cx.fill(); cx.globalAlpha = a * .9; cx.strokeStyle = '#c8f0ff'; cx.lineWidth = 3; cx.beginPath(); cx.ellipse(x, y, r * .72 + w, r * .28, 0, 0, TAU); cx.stroke(); };
      if (q.s) pool(q.x, q.y + 26, 46, .85); else { pool(q.x, q.y + 18, 24, .55); pool(q.a, q.b + 22, 34, .5); for (let i = 0; i < 5; i++) { const h = calm ? i / 5 : (W.time * 1.3 + i * .2) % 1; cx.globalAlpha = .9 * (1 - h); cx.fillStyle = '#e4f8ff'; cx.beginPath(); cx.arc(q.a - 18 + i * 9, q.b + 22 - h * 30, 3 + i % 3, 0, TAU); cx.fill(); } } cx.globalAlpha = o; },
    top(q) { if (q.s) { const u = Math.min(1, (1.7 - q.u) * 6, q.u * 6); put(`c_ness@${Math.floor(W.time * 5) % 4}`, 58, q.x, q.y - 8 + (1 - u) * 16, { flip: q.f, sy: .35 + u * .65 }); } } },
  squatch: { name: 'Sasquatch Out', from: 'Pacific Northwest', ic: 'c_squatch', home: 'woods crater sky court', T: 19, how: 'Sneak up behind him. Freeze when he turns around.', s: 'Size 99 shoes. Hates having his picture taken.', tip: 'Freeze when he looks!',
    start(q) { [q.x, q.y] = crySpot(230, 270); const s = Math.random() < .5 ? 1 : -1, a = Math.atan2(W.p.y - q.y, W.p.x - q.x) + s * .75; [q.a, q.b] = cryIn(q.x + Math.cos(a) * 460, q.y + Math.sin(a) * 460); q.u = 1.7; },
    step(q, dt) { // s: 0 đi, 1 sắp quay lại, 2 đang nhìn, 3 bỏ chạy
      if (q.s < 3 && cryTouch(q, 48)) return 1; q.u -= dt;
      if (q.s === 3) { cryAway(q, 390, dt); if (q.u <= 0) return 2; } else if (q.s === 0) { if (cryGo(q, q.a, q.b, 82, dt)) [q.a, q.b] = crySpot(180, 330); if (q.u <= 0) { q.s = 1; q.u = .5; say(q.x, q.y - 50, '?', '#ffd23f', 1); if (!G.manual) tone(240, 190, .12, 'square', .04); } }
      else if (q.s === 1) { if (q.u <= 0) { q.s = 2; q.u = 1.1; } } else { if (W.p.moving && hyp(W.p.x - q.x, W.p.y - q.y) < 420) { q.s = 3; q.u = 1.3; say(q.x, q.y - 50, '!', '#ff5a3c', 1); if (!G.manual) tone(420, 140, .2, 'square', .05); } else if (q.u <= 0) { q.s = 0; q.u = rnd(1.4, 2.1); } }
    }, aim: q => q.s === 1 || q.s === 2 ? null : [q.x, q.y],
    top(q) { const look = q.s === 1 || q.s === 2, run = q.s === 3; shadow(q.x, q.y + 32, 25); put(`c_squatch@${look ? 0 : Math.floor(W.time * (run ? 16 : 6)) % 4}${q.s === 2 ? 'a' : ''}`, 62, q.x, q.y - 6, { flip: q.f, rot: q.s === 1 && !calm ? Math.sin(W.time * 30) * .03 : 0 });
      if (q.s === 2) { cx.save(); cx.globalAlpha = .16; cx.fillStyle = '#ffe15a'; const a = Math.atan2(W.p.y - q.y, W.p.x - q.x); cx.beginPath(); cx.moveTo(q.x, q.y - 26); cx.arc(q.x, q.y - 26, 300, a - .3, a + .3); cx.closePath(); cx.fill(); cx.restore(); } } },
  chupa: { name: 'Chupacabernet', from: 'Puerto Rico', ic: 'c_chupa', home: 'sands sky vault', T: 17, how: 'Fast on its feet. Grab it while it drinks from a monster.', s: 'Sips goat, notes of oak. Sends back bad vintages.', tip: 'Grab it while it drinks!',
    start(q) { [q.x, q.y] = crySpot(230, 300); q.u = 3; },
    step(q, dt) { // s: 0 đi săn, 1 đang uống
      const p = W.p, d = hyp(p.x - q.x, p.y - q.y); let e = W.foes.find(e => e.sip && !e.dead); if (cryTouch(q, 46) && q.s) { if (e) e.sip = 0; return 1; }
      if (q.s) { q.u -= dt; if (!e) { q.s = 0; q.u = 3; return; } e.ice = Math.max(e.ice || 0, .15); e.star = 1; q.x = e.x - q.f * (e.r + 14); q.y = e.y + 1; if (q.u <= 0) { e.sip = 0; q.s = 0; q.u = 3; q.n++; say(q.x, q.y - 40, pick(['Oaky', 'Hmm, 1847', 'Corked!', 'Fruity']), '#ff9ac0', 1); hurtFoe(e, e.hp0 * .7 + 8, 0, 0, { dot: 1, c: '#ff6a9a', big: 1 }); } return; }
      if (d < 96) { cryAway(q, 330, dt); return; } // tỉnh rượu thì chạy nhanh lắm
      if (!e) { let b = 1e9; for (const o of W.foes) { if (o.dead || o.down > 0 || o.air > 0 || o.f.boss || o.f.champ || o.f.elite || o.f.prize || o.f.egg || o.f.still || o.want || o.nem || o.hero) continue; const l = hyp(o.x - p.x, o.y - p.y); if (l < 110 || l > 330) continue; const m = hyp(o.x - q.x, o.y - q.y); if (m < b) { b = m; e = o; } } if (e) e.sip = 1; }
      if (!e) { if ((q.u -= dt) <= 0 || cryGo(q, q.a || q.x, q.b || q.y, 130, dt)) { [q.a, q.b] = crySpot(170, 260); q.u = 3; } return; }
      cryGo(q, e.x, e.y, 285, dt); if (hyp(e.x - q.x, e.y - q.y) < e.r + 26) { q.s = 1; q.u = 2.3; if (!G.manual) tone(300, 520, .25, 'sine', .05); }
    }, aim: (q, p) => q.s ? [q.x, q.y] : hyp(q.x - p.x, q.y - p.y) > 200 ? [q.x, q.y] : null,
    top(q) { shadow(q.x, q.y + 24, 22); put(`c_chupa@${q.s ? Math.floor(W.time * 3) % 4 : Math.floor(W.time * 13) % 4}${q.s ? 'a' : ''}`, 52, q.x, q.y - 2, { flip: q.f }); if (q.s) { const u = clamp(q.u / 2.3, 0, 1); cx.fillStyle = INK; cx.fillRect(q.x - 22, q.y - 48, 44, 9); cx.fillStyle = '#e0306a'; cx.fillRect(q.x - 20, q.y - 46, 40 * u, 5); } } },
  moth: { name: 'Man of the Moth', from: 'West Virginia', ic: 'c_moth', home: 'vault court torii', T: 18, how: 'Stand under the lamp to switch it on. He cannot resist.', s: 'Employee of every month. Mostly the lit ones.', tip: 'Light the lamp!',
    start(q) { [q.a, q.b] = crySpot(140, 210); q.v = rnd(TAU); q.n = 250; q.x = q.a + Math.cos(q.v) * 250; q.y = q.b + Math.sin(q.v) * 175; },
    step(q, dt) { const on = hyp(W.p.x - q.a, W.p.y - q.b) < 92; if (on && !q.s && !G.manual) tone(880, 1320, .1, 'triangle', .05); q.s = +on; q.n = clamp(q.n + (on ? -66 : 45) * dt, 0, 250); const x = q.x; q.v += dt * (1.3 + (250 - q.n) / 110); q.x = q.a + Math.cos(q.v) * q.n; q.y = q.b - 34 + Math.sin(q.v) * q.n * .7; q.f = Math.sign(q.x - x) || 1; if (on && q.n < 42) return 1; },
    aim: q => [q.a, q.b],
    low(q) { cx.save(); cx.globalAlpha = q.s ? .4 : .14; cx.fillStyle = '#ffe89a'; cx.beginPath(); cx.ellipse(q.a, q.b, 92, 66, 0, 0, TAU); cx.fill(); cx.globalAlpha = .8; cx.lineWidth = 3; cx.strokeStyle = '#fff3b0'; cx.setLineDash([10, 9]); cx.stroke(); cx.setLineDash([]); if (q.s) { cx.globalAlpha = 1; cx.lineWidth = 6; cx.strokeStyle = '#ffc83a'; cx.beginPath(); cx.ellipse(q.a, q.b, 92, 66, 0, -TAU / 4, -TAU / 4 + TAU * clamp((250 - q.n) / 208, 0, 1)); cx.stroke(); } cx.restore(); shadow(q.a, q.b + 6, 16); put(q.s ? 'c_lampon' : 'c_lamp', 104, q.a, q.b - 42); },
    top(q) { shadow(q.x, q.y + 44, 18); put(`c_moth@${Math.floor(W.time * 11) % 4}`, 56, q.x, q.y + (calm ? 0 : Math.sin(W.time * 7) * 4), { flip: q.f }); }, pin: q => [q.a, q.b - 60] },
  yeti: { name: 'Yeti or Not', from: 'Himalayas', ic: 'c_yeti', home: 'fjord torii sky', T: 18, how: 'He peeks out of one snow pile. Touch that one, not the others.', s: 'World champion of hide and seek. Still hiding from 1951.', tip: 'Which pile is he in?',
    start(q) { const a = rnd(TAU); for (let i = 0; i < 5; i++) { const b = a + i / 5 * TAU + rnd(-.2, .2), d = rnd(140, 215), P = cryIn(W.p.x + Math.cos(b) * d, W.p.y + Math.sin(b) * d * .78, 54); q.L.push([Math.round(P[0]), Math.round(P[1]), 1]); } q.v = Math.floor(rnd(5)); q.u = 1.1; },
    step(q, dt) { // s: 0 trốn, 1 ló đầu. v: đang ở đống nào, a: đã ló từ đống này chưa
      const hide = L => { const M = L.map((o, i) => i).filter(i => L[i][2]); q.v = pick(M); q.s = 0; q.a = 0; q.u = .9; }; if ((q.u -= dt) <= 0) { q.s = +!q.s; q.u = q.s ? .75 : 1.3; if (q.s) { q.a = 1; if (!G.manual) tone(620, 760, .07, 'sine', .05); } } [q.x, q.y] = q.L[q.v];
      for (let i = 0; i < 5; i++) { const o = q.L[i]; if (!o[2] || hyp(W.p.x - o[0], W.p.y - o[1]) > 42) continue; if (i === q.v) return 1; o[2] = 0; q.n++; puff(o[0], o[1], '#ffffff', 16); ring(o[0], o[1], 130, '#d8f4ff', .35); say(o[0], o[1] - 34, 'Not!', '#bfe8ff', 1); if (!G.manual) noise(2600, 700, .2, .16, 1); for (const e of foesIn(130, o[0], o[1])) afflict(e, 'slow'); if (q.n >= 3) return 2; hide(q.L); return; }
    }, aim: q => q.a ? q.L[q.v] : null,
    top(q) { q.L.forEach((o, i) => { if (!o[2]) return; const up = i === q.v && q.s, u = up ? Math.min(1, (.75 - q.u) * 9, q.u * 9) : 0; shadow(o[0], o[1] + 18, 32); if (up) put('c_yeti@0', 46, o[0], o[1] + 8 - u * 30); put('c_pile', 74, o[0], o[1] + 4, { sx: up || calm ? 1 : 1 + (i === q.v ? Math.max(0, Math.sin(W.time * 21)) * .035 : 0) }); }); }, pin: q => { let x = 0, y = 0; for (const o of q.L) { x += o[0] / 5; y += o[1] / 5; } return [x, y - 20]; } },
  jack: { name: 'Antler Management', from: 'Wyoming', ic: 'c_jack', home: 'sands crater woods', T: 17, how: 'It never stops hopping. Wait where it is about to land.', s: 'Goes to classes for it. Breathes in, breathes out, headbutts.', tip: 'Be where it lands!',
    start(q) { q.L = [[q.x, q.y]]; [q.a, q.b] = crySpot(110, 190); q.u = .5; },
    step(q, dt) { // s: 0 đang đứng, 1 đang bay. Chỗ đáp luôn hiện sẵn
      q.u -= dt; if (!q.s) { if (cryTouch(q, 48)) return 1; if (q.u <= 0) { q.s = 1; q.u = .85; q.L[0] = [q.x, q.y]; q.f = Math.sign(q.a - q.x) || 1; if (!G.manual) tone(240, 560, .12, 'triangle', .05); } return; }
      const v = clamp(1 - q.u / .85, 0, 1); q.x = q.L[0][0] + (q.a - q.L[0][0]) * v; q.y = q.L[0][1] + (q.b - q.L[0][1]) * v; if (q.u > 0) return; q.s = 0; q.u = .55; puff(q.x, q.y + 18, '#e8d8b8', 6); if (cryTouch(q, 50)) return 1; if (++q.n >= 11) return 2; const o = [q.x, q.y]; let P; for (let i = 0; i < 9; i++) { P = crySpot(100, 215); if (hyp(P[0] - o[0], P[1] - o[1]) > 130) break; } [q.a, q.b] = P;
    }, aim: q => [q.a, q.b],
    low(q) { cx.save(); cx.globalAlpha = .85; cx.strokeStyle = '#ffd23f'; cx.lineWidth = 4; const r = 30 + (calm ? 0 : Math.sin(W.time * 9) * 3); cx.beginPath(); cx.ellipse(q.a, q.b + 18, r, r * .5, 0, 0, TAU); cx.stroke(); cx.globalAlpha = .3; cx.fillStyle = '#ffd23f'; cx.fill(); cx.restore(); },
    top(q) { const v = q.s ? clamp(1 - q.u / .85, 0, 1) : 0, h = Math.sin(v * Math.PI) * 74; shadow(q.x, q.y + 24, 20 - h * .1); put(`c_jack@${q.s ? 1 : Math.floor(W.time * 6) % 4}${q.s ? 'a' : ''}`, 54, q.x, q.y - 2 - h, { flip: q.f, sy: q.s || calm ? 1 : 1 - Math.max(0, .12 - q.u) * 1.6 }); }, pin: q => [q.a, q.b - 10] },
  fat: { name: 'Fat Chance', from: 'Japan', ic: 'c_fat', home: 'torii loa drum', T: 17, how: 'It eats your gems and gets slower. Catch it to get them back, twice.', s: 'A snake that rolled its own body like a donut. Then ate the donut.', tip: 'Let it eat, then grab it!',
    start(q) { [q.x, q.y] = crySpot(190, 250); for (let i = 0; i < 7; i++) { const [x, y] = crySpot(110, 240); W.drops.push({ id: 'ngoc', x, y, v: 1, vx: 0, vy: 0, t: 0 }); } },
    step(q, dt) { // s: 1 no quá ngủ luôn
      if (cryTouch(q, 46)) { const n = Math.min(14, Math.max(3, q.n * 2)), v = Math.max(3, q.b * 2) / n; for (let i = 0; i < n; i++) W.drops.push({ id: 'ngoc', x: q.x, y: q.y, v, vx: Math.cos(i / n * TAU) * 190, vy: Math.sin(i / n * TAU) * 190, t: 0 }); return 1; }
      if (q.s) { if ((q.u -= dt) <= 0) { q.u = .9; say(q.x + 14, q.y - 30, 'z', '#c8e0ff', 1); } return; }
      let g = null, b = 460; for (const o of W.drops) { if (o.id !== 'ngoc' || o.pull || o.end || hyp(o.x - W.p.x, o.y - W.p.y) < 90) continue; const d = hyp(o.x - q.x, o.y - q.y); if (d < b) { b = d; g = o; } } const v = Math.max(70, 250 - 24 * q.n);
      if (g) { cryGo(q, g.x, g.y, v, dt); if (hyp(g.x - q.x, g.y - q.y) < 24) { g.end = 1; q.n++; q.b += g.v; q.v = .2; if (!G.manual) tone(300 - q.n * 14, 200, .08, 'square', .04); if (q.n >= 9) { q.s = 1; q.u = .4; say(q.x, q.y - 40, 'Burp', '#ffd0a0', 1); } } } else if (hyp(W.p.x - q.x, W.p.y - q.y) < 170) cryAway(q, v, dt); else if (cryGo(q, q.a, q.L[0]?.[0] || 0, v * .6, dt) || !q.L.length) { const P = crySpot(140, 230); q.a = P[0]; q.L = [[P[1]]]; }
      q.v = Math.max(0, q.v - dt);
    }, gone(q) { if (q.b > 0) W.drops.push({ id: 'ngoc', x: q.x, y: q.y, v: q.b, vx: 0, vy: 0, t: 0 }); }, // chạy thoát thì nhả lại, không mất ngọc của ai
    aim: q => [q.x, q.y],
    top(q) { const k = 1 + Math.min(9, q.n) * .045 + (q.v > 0 ? .1 : 0); shadow(q.x, q.y + 20, 22 * k); put(`c_fat@${q.s ? Math.floor(W.time * 2) % 4 : Math.floor(W.time * (12 - q.n)) % 4}${q.s ? 'a' : ''}`, 50, q.x, q.y, { flip: q.f, sx: k, sy: k }); if (q.n) { put('ngoc', 16, q.x - 12, q.y - 34 * k); word('+' + q.n, 25, 21, q.x + 8, q.y - 34 * k, '#ffffff'); } } },
  babi: { name: 'Three Bags Full', from: 'Vietnam', ic: 'c_babi', home: 'drum market loa', T: 18, how: 'Touch him three times. One sack drops each time.', s: 'Three sacks, nine straps, twelve eyes. Comes for kids who skip dinner.', tip: 'Three sacks, three touches!',
    start(q) { [q.x, q.y] = crySpot(210, 260); [q.a, q.b] = cryPast(q, 140, 220); },
    step(q, dt) { // s: 1 vừa bị giật bao, vọt đi
      if (q.s) { cryAway(q, 430, dt); if ((q.u -= dt) <= 0) { q.s = 0; [q.a, q.b] = cryPast(q, 150, 240); } return; } if (cryGo(q, q.a, q.b, [118, 150, 178][q.n], dt)) [q.a, q.b] = cryPast(q, 150, 250); if (!cryTouch(q, 46)) return;
      q.n++; puff(q.x, q.y, '#c8a068', 12); jolt(4); const x = Math.round(q.x), y = Math.round(q.y);
      if (q.n === 1) { for (let i = 0; i < 6; i++) W.drops.push({ id: 'ngoc', x, y, v: 1 + G.run.wave * .5, vx: Math.cos(i / 6 * TAU) * 170, vy: Math.sin(i / 6 * TAU) * 170, t: 0 }); say(x, y - 44, 'Sack 1!', '#8df0b0', 1); S.coin(); }
      if (q.n === 2) { say(x, y - 44, 'Firecrackers!', '#ff9a5a', 1); boom(x, y, 130, 26 * (1 + .3 * G.run.wave) * W.s.dmg, { dot: 1 }); }
      if (q.n === 3) { W.drops.push({ id: 'timmau', x, y, v: CFG.heartHp, vx: 0, vy: 0, t: 0 }); return 1; } q.s = 1; q.u = .5; q.t = Math.min(q.t + 1.5, 18);
    }, aim: q => [q.x, q.y],
    top(q) { const f = Math.floor(W.time * (q.s ? 16 : 8)) % 4, y = q.y - 6 - (f % 2 ? 2 : 0); shadow(q.x, q.y + 32, 24); if (q.n < 3) put('c_sack', 40, q.x - q.f * 25, y + 2, { flip: q.f }); put(`c_babi@${f}${q.s ? 'a' : ''}`, 60, q.x, q.y - 6, { flip: q.f }); if (q.n < 2) put('c_sack', 34, q.x - q.f * 13, y + 17, { flip: -q.f }); if (q.n < 1) put('c_sack', 32, q.x + q.f * 23, y + 15, { flip: q.f }); } },
};
const CRYS = Object.keys(CRY); for (const k of CRYS) CRY[k].home = CRY[k].home.split(' ');

/* ---------- khi nào gặp, gặp con nào ---------- */
function cryTime() { // giây thứ mấy trong wave thì có con băng qua; 999 là wave này không có
  const r = G.run, w = r.wave; if (!plainRun(r) || r.vil || w < 1 || isBoss(w) || isElite(w) || W.job || omenIs('toads')) return 999;
  const bait = r.cryGear === 'bait' && !r.cry?.baited;
  if (!bait && (META.st.waves || 0) < 5) return 999;
  const q = r.cry; if (!bait && (r.endless && w > LAST ? w - (q?.w || 0) < 3 : (q?.n || 0) >= 3)) return 999;
  if (!bait && Math.random() > (q?.n ? .4 : .3 + w * .09)) return 999;
  W.wantN = 1; return rnd(5, Math.max(6, W.t - 21)); // một wave chỉ một chuyện, có nó thì thôi truy nã
}
function cryWho() { // con ở đúng map quê nhà hay gặp hơn, con chưa bắt cũng vậy
  const r = G.run;
  if (r.cryGear === 'bait' && !r.cry?.baited) { const fresh = CRYS.filter(k => !META.st.cryc?.[k]); if (fresh.length) return pick(fresh); }
  const L = CRYS.map(k => [k, (CRY[k].home.includes(r.map) ? 4 : 1) * (META.st.cryc?.[k] ? 1 : 2.5) * (k === 'yeti' && skyIs('snow') || k === 'ness' && skyIs('rain') ? 2 : 1) * (r.cry?.l === k ? .1 : 1)]); let n = Math.random() * L.reduce((a, q) => a + q[1], 0); return L.find(q => (n -= q[1]) < 0)?.[0] || L[0][0];
}
function cryCome(k = cryWho()) {
  const r = G.run, c = r.cry ||= { n: 0, w: 0, c: [] }; c.n++; c.w = r.wave; c.l = k; if (r.cryGear === 'bait') c.baited = 1;
  const [x, y] = crySpot(200, 270), q = W.cry = { k, t: CRY[k].T, x, y, f: 1, s: 0, u: 0, n: 0, a: 0, b: 0, v: 0, L: [], got: 0 };
  CRY[k].start(q, W.p); flag('crys', k); ring(q.x, q.y, 120, '#c8b0ff', .6); toast(CRY[k].name + '!'); say(W.p.x, W.p.y - 66, CRY[k].tip, '#e0ccff', 1); if (!G.manual) [659, 622, 659, 988].forEach((f, i) => tone(f, f, .16, 'triangle', .06, i * .13)); return q;
}
function stepCry(dt) {
  stepCryFx(dt);
  const q = W.cry; if (!q) { if (W.over || W.boss) return; W.cryAt ??= cryTime(); if (W.time > W.cryAt && W.t > 12) { W.cryAt = 999; cryCome(); } return; }
  if (q.got > 0) { if ((q.got -= dt) <= 0) W.cry = null; return; } if (W.over) return cryLeave(q);
  const z = CRY[q.k].step(q, dt, W.p); if (z === 1) return crySnap(q); if (z === 2 || (q.t -= dt) <= 0) cryLeave(q);
}
function cryLeave(q) { CRY[q.k].gone?.(q); for (const e of W.foes) e.sip = 0; W.cry = null; puff(q.x, q.y, '#c8b0ff', 14); say(q.x, q.y - 40, 'Gone!', '#fff', 1); }
const cryCap = r => r?.items?.cr_sack ? 4 : CRY_MAX;
function crySnap(q) { // tách một cái: có hình, có xu (kiểu B: +1 xu ngoài ngay, xu chưa tiêu đem về cuối ván)
  const r = G.run, k = q.k, c = META.st.cryc ||= {}, neu = !c[k]; c[k] = (c[k] || 0) + 1; q.got = 1.5;
  const dbl = r.cryGear === 'print' && !r.cry.dp, n = dbl ? 2 : 1; if (dbl) r.cry.dp = 1;
  ring(q.x, q.y, 150, '#ffffff', .4); puff(q.x, q.y, '#ffe9a0', 12); W.fx.push({ k: 'flash', x: q.x, y: q.y, r: 90, t: .16, T: .16 });
  if (!G.manual) { noise(4200, 1600, .07, .3, 1); tone(1568, 2093, .16, 'triangle', .08, .1); }
  tally('cryTokens', n); datedQuestTick('questPhoto', 1); saveMeta();
  let got = 0, gems = 0;
  for (let i = 0; i < n; i++) {
    if (r.cry.c.length < cryCap(r)) { r.cry.c.push(k); got++; }
    else { const v = 12 + 4 * r.wave; r.cash += v; W.got += v; gems += v; }
  }
  if (r.items?.cr_sack) { // Fourth Sack: rơi thêm ngọc và tim mỗi lần bắt
    for (let i = 0; i < 6; i++) W.drops.push({ id: 'ngoc', x: q.x, y: q.y, v: 1.5 + .4 * r.wave, vx: Math.cos(i / 6 * TAU) * 160, vy: Math.sin(i / 6 * TAU) * 160, t: 0 });
    W.drops.push({ id: 'timmau', x: q.x, y: q.y, v: CFG.heartHp, vx: 0, vy: 0, t: 0 });
  }
  if (r.cryGear === 'flash') { // Flash Bulb: đèn flash làm choáng quái quanh sân và kéo hết ngọc về
    ring(q.x, q.y, 260, '#fff8c0', .45); W.fx.push({ k: 'flash', x: q.x, y: q.y, r: 220, t: .22, T: .22 });
    for (const e of foesIn(260, q.x, q.y)) { if (e.f.boss) e.slow = Math.max(e.slow || 0, 2.5); else { e.ice = Math.max(e.ice || 0, 2.5); e.star = 1; } }
    for (const d of W.drops) if (d.id === 'ngoc') d.pull = true;
    say(q.x, q.y - 54, 'Flash!', '#fff3a0', 1);
  }
  toast(got > 1 ? '2 Cryptid coins!' : got ? 'Cryptid coin!' : `+${gems} gems`);
  if (neu) earn(CRY_COIN); checkAch();
}

/* ---------- vẽ ---------- */
function drawCryLow() { drawCryFxLow(); const q = W.cry; if (q && !(q.got > 0)) CRY[q.k].low?.(q); }
function drawCryTop() {
  drawCryFxTop();
  const q = W.cry; if (!q) return; const c = CRY[q.k];
  if (q.got > 0) { // tấm hình bay lên (Gold Film đổi sang khung vàng)
    const u = 1.5 - q.got, z = calm ? 1 : Math.min(1, u * 5) * (1 + Math.max(0, .25 - u) * 1.2), y = q.y - 40 - Math.min(1, u * 2) * 26, gold = !!cryBought('film');
    cx.save(); cx.globalAlpha = Math.min(1, q.got * 4); cx.translate(q.x, y); cx.rotate(-.07); cx.scale(z, z); cx.fillStyle = INK; cx.fillRect(-45, -51, 90, 104); cx.fillStyle = gold ? '#ffd23f' : '#fffdf4'; cx.fillRect(-41, -47, 82, 96); cx.fillStyle = gold ? '#fff4c4' : '#8fb8d8'; cx.fillRect(-34, -40, 68, 66); put(c.ic + '@0', 46, 0, -6); put('cryp', 30, 26, 32); cx.restore(); return;
  }
  c.top(q); const [x, y] = c.pin ? c.pin(q) : [q.x, q.y]; drawLead({ x, y, f: { size: 72 } }, clamp(q.t / c.T, 0, 1), q.t < 4, 'c_cam');
}

/* ---------- đồng xu trong shop & quầy Blurry Mart ngoài ván ---------- */
const CRY_GOODS = {
  cr_photo: { name: 'Blurry Photo', ic: 'cr_photo', price: 3, item: 1, s: 'Unlocks in shop: slows enemy shots and adds +6% dodge.' },
  cr_foil: { name: 'Foil Cap', ic: 'cr_foil', price: 4, item: 1, s: 'Unlocks in shop: blocks one hit every 12s and zaps nearby foes.' },
  cr_lamp: { name: 'Porch Light', ic: 'cr_lamp', price: 5, item: 1, s: 'Unlocks in shop: drops a lamp that lures and stuns foes.' },
  cr_sack: { name: 'Fourth Sack', ic: 'cr_sack', price: 5, item: 1, s: 'Unlocks in shop: hold 4 cryptid coins; catches drop gems and a heart.' },
  film: { name: 'Gold Film', ic: 'cr_film', price: 6, s: 'Gold frames on your Cryptids page and golden catch photos.' },
  bait: { name: 'Cryptid Bait', ic: 'cr_bait', price: 1, tool: true, s: 'Guarantees a cryptid at wave 2, preferring ones you have not caught.' },
  flash: { name: 'Flash Bulb', ic: 'cr_flash', price: 1, tool: true, s: 'Catching a cryptid stuns nearby foes for 2.5s and pulls all gems.' },
  print: { name: 'Double Print', ic: 'cr_print', price: 2, tool: true, s: 'First cryptid catch of the run drops 2 coins (in run and Market).' },
};
Object.assign(ITEMS, {
  cr_photo: { name: 'Blurry Photo', s: 'Slows enemy shots, +6% dodge', price: 32, desc: 'Monsters struggle to focus on you. Enemy shots fly 28% slower and you gain +6% dodge.', st: { spd: .04 }, cry: 1, max: 1 },
  cr_foil: { name: 'Foil Cap', s: 'Blocks a hit every 12s', price: 34, desc: 'A shiny foil dome blocks one incoming hit every 12 seconds and zaps nearby monsters.', st: { armor: 1 }, cry: 1, max: 1 },
  cr_lamp: { name: 'Porch Light', s: 'Lamp lures and stuns foes', price: 35, desc: 'Every 11 seconds drops a glowing lamp. Nearby monsters crowd around it before it flashes and stuns them.', st: { range: .05 }, cry: 1, max: 1 },
  cr_sack: { name: 'Fourth Sack', s: 'Hold 4 cryptid coins + catch loot', price: 33, desc: 'Carry up to 4 cryptid coins per run. Every cryptid you catch spills gems and a heart.', st: { cash: .1 }, cry: 1, max: 1 },
});
const CRY_ITEMS = Object.keys(CRY_GOODS).filter(k => CRY_GOODS[k].item);
const cryBought = k => META.st.cryBought?.[k] || 0;
const isCryTool = k => Object.hasOwn(CRY_GOODS, k) && !!CRY_GOODS[k].tool;
const cryStock = k => Math.max(0, cryBought(k) - (META.st.cryUsed?.[k] || 0));
const cryBank = () => Math.max(0, (META.st.cryTokens || 0) + datedQuestTotal(META.st, 'cryptid') - Object.entries(CRY_GOODS).reduce((n, [k, q]) => n + cryBought(k) * q.price, 0));
const cryGearNow = () => { const k = store.get().cryGear; return isCryTool(k) && cryStock(k) ? k : ''; };
function cryShopHTML() {
  const balance = cryBank(), eq = cryGearNow();
  const goods = tool => Object.entries(CRY_GOODS).filter(([, q]) => !!q.tool === tool).map(([k, q]) => {
    const owned = !tool && cryBought(k), st = tool ? cryStock(k) : 0, on = tool && eq === k;
    const stock = tool ? `<small>${st} in stock${on ? ' · Equipped' : ''}</small>` : '';
    const eqBtn = tool && st ? `<button class="${on ? 'gold' : ''}" data-cry-equip="${k}" aria-pressed="${on}" aria-label="${on ? 'Unequip ' + q.name : 'Equip ' + q.name}">${on ? 'On' : 'Equip'}</button>` : '';
    return `<article class="bountyGood">${img(q.ic, 100)}<div><h3>${q.name}</h3><p>${q.s}</p>${stock}</div>
      <div class="cryActs"><button data-cry-buy="${k}" aria-label="${owned ? q.name + ', owned' : 'Buy ' + q.name + ' for ' + q.price + ' Cryptid ' + (q.price > 1 ? 'Coins' : 'Coin')}" ${owned || balance < q.price ? 'disabled' : ''}>${owned ? 'Owned' : ic('cryp') + q.price}</button>${eqBtn}</div>
    </article>`;
  }).join('');
  return `<div class="bountyOffice cryShop"><div class="bountyHead"><h2>Blurry Mart</h2><b>${ic('cryp')} ${balance} Cryptid ${balance === 1 ? 'Coin' : 'Coins'}</b></div>
    <p class="bountyLead">Catch cryptids and bank unspent coins. Your first photo of the day earns a quest bonus.</p>
    <section><h3>Souvenirs &amp; keepsakes</h3>${goods(false)}</section>
    <section><h3>Field gear</h3>${goods(true)}<p class="bountyLead">Equip one gear for your next standard run. Used when the run starts.</p></section>
  </div>`;
}
function cryBuy(k) {
  const q = Object.hasOwn(CRY_GOODS, k) && CRY_GOODS[k];
  if (!q || $('start').hidden || $('info').hidden || info !== 'cryshop' || (!q.tool && cryBought(k)) || cryBank() < q.price) return;
  (META.st.cryBought ||= {})[k] = cryBought(k) + 1;
  if (q.tool && !cryGearNow()) store.set({ cryGear: k });
  saveMeta(); S.buy(); openInfo('cryshop');
  const button = $('info').querySelector(`[data-cry-buy="${k}"]`);
  if (button && !button.disabled) button.focus();
}
function cryEquip(k) {
  if ($('start').hidden || $('info').hidden || info !== 'cryshop' || !isCryTool(k) || !cryStock(k)) return;
  store.set({ cryGear: cryGearNow() === k ? '' : k });
  S.buy(); openInfo('cryshop');
  $('info').querySelector(`[data-cry-equip="${k}"]`)?.focus();
}
function packCryGear(r) { // mang 1 món đồ nghề đã chọn vào ván thường
  const k = cryGearNow(); if (!plainRun(r) || !k) return;
  const u = META.st.cryUsed ||= {}; u[k] = (u[k] || 0) + 1;
  r.cryGear = k; if (!cryStock(k)) store.set({ cryGear: '' }); saveMeta();
}
function bankCry(r) { // hết ván: xu Cryptid chưa tiêu tự động bỏ ống đem ra Market
  if (!plainRun(r) || r.vil || !r.cry?.c?.length) return 0;
  const n = r.cry.c.length; r.cry.c = []; tally('cryTokens', n); return n;
}
function dealCryLoot(r) { // bày bán kỷ vật đã mở khóa từ Blurry Mart trong shop ván thường
  const L = CRY_ITEMS.filter(k => cryBought(k) && !r.items[k]); if (!L.length || r.wave < 2 || Math.random() > .22) return;
  if (r.offers.some(o => ITEMS[o.id]?.cry || ITEMS[o.id]?.boss)) return;
  const i = r.offers.findIndex(o => !o.lock && !o.sold && !o.gun && !o.gear && !ITEMS[o.id]?.curse);
  if (i < 0) return; const id = pick(L);
  r.offers[i] = { id, gun: false, lv: 1, price: Math.round(ITEMS[id].price * (1 + .1 * r.wave) * 1.1 ** deep(r.wave)) };
}

/* ---------- sức mạnh kỷ vật Cryptid trong trận (lưu ở W.cryFx trong FROZEN) ---------- */
const hasCryItem = k => !!G.run?.items?.[k];
const cryFx = () => W.cryFx ||= { foil: 0, lamp: 4, L: null };
const cryShotSlow = () => hasCryItem('cr_photo') ? .72 : 1;
function cryDodge() {
  if (!hasCryItem('cr_photo') || Math.random() >= .06) return false;
  const p = W.p; p.inv = .4; puff(p.x, p.y, '#c8b0ff', 7); say(p.x, p.y - 44, 'Blurry!', '#e0ccff', 1); return true;
}
function cryFoilBlock() {
  if (!hasCryItem('cr_foil')) return false; const q = cryFx(); if (q.foil > 0) return false;
  const p = W.p; q.foil = 12; p.inv = .6; ring(p.x, p.y, 165, '#c8d8ff', .4); sparks(p.x, p.y, rnd(TAU), 10, '#e8f4ff'); say(p.x, p.y - 44, 'Blocked!', '#d8e8ff', 1);
  if (!quiet('foil', .2)) { tone(1320, 660, .14, 'triangle', .07); noise(3200, 1400, .08, .12, 2); }
  for (const e of foesIn(165)) { const l = hyp(e.x - p.x, e.y - p.y) || 1; hurtFoe(e, 20 * ultD(), (e.x - p.x) / l * 220, (e.y - p.y) / l * 220, { dot: 1, c: '#c8d8ff' }); }
  return true;
}
const cryLured = e => { const L = W.cryFx?.L; return L && L.t > 0 && !e.f.boss && !e.f.elite && !e.f.prize && !e.f.egg && hyp(e.x - L.x, e.y - L.y) < 340 ? L : null; };
function stepCryFx(dt) {
  if (W.over || (!hasCryItem('cr_foil') && !hasCryItem('cr_lamp'))) { if (W.cryFx?.L) W.cryFx.L = null; return; }
  const q = cryFx(), p = W.p;
  if (q.foil > 0) q.foil = Math.max(0, q.foil - dt);
  if (hasCryItem('cr_lamp')) {
    if (q.L) {
      q.L.t -= dt;
      if (q.L.t <= 0) {
        const L = q.L; q.L = null;
        ring(L.x, L.y, 165, '#ffe89a', .4); W.fx.push({ k: 'flash', x: L.x, y: L.y, r: 120, t: .14, T: .14 }); puff(L.x, L.y, '#fff3b0', 12);
        if (!quiet('lamp', .2)) { tone(980, 1480, .12, 'triangle', .06); noise(2800, 900, .08, .12, 1.5); }
        for (const e of foesIn(165, L.x, L.y)) { hurtFoe(e, 24 * ultD(), 0, 0, { dot: 1, c: '#ffe89a' }); if (!e.dead) afflict(e, 'stun'); }
      }
    } else if ((q.lamp -= dt) <= 0) {
      if (!foesIn(380).length) q.lamp = .3;
      else { q.lamp = 11; const a = rnd(TAU), o = { x: p.x + Math.cos(a) * 95, y: p.y + Math.sin(a) * 95, t: 2.8 }; keep(o, 44); q.L = o; ring(o.x, o.y, 55, '#ffe89a', .3); }
    }
  }
}
function drawCryFxLow() {
  const L = W.cryFx?.L; if (!L || W.lost) return;
  cx.save(); cx.globalAlpha = .22; cx.fillStyle = '#ffe89a'; cx.beginPath(); cx.ellipse(L.x, L.y, 95, 68, 0, 0, TAU); cx.fill();
  cx.globalAlpha = .75; cx.lineWidth = 3; cx.strokeStyle = '#ffd23f'; cx.beginPath(); cx.ellipse(L.x, L.y, 95, 68, 0, -TAU / 4, -TAU / 4 + TAU * clamp(L.t / 2.8, 0, 1)); cx.stroke(); cx.restore();
}
function drawCryFxTop() {
  if (W.lost) return;
  const L = W.cryFx?.L;
  if (L) { shadow(L.x, L.y + 18, 16); put('cr_lamp', 52, L.x, L.y - 16 + (calm ? 0 : Math.sin(W.time * 6) * 2)); }
  if (hasCryItem('cr_foil') && !(W.cryFx?.foil > 0)) {
    const p = W.p; cx.save(); cx.globalAlpha = .45 + (calm ? 0 : Math.sin(W.time * 4) * .12); cx.strokeStyle = '#c8d8ff'; cx.lineWidth = 3; cx.beginPath(); cx.arc(p.x, p.y - 8, 30, 0, TAU); cx.stroke(); cx.restore();
  }
}

const cryCoins = r => r.cry?.c || [];
const cryTile = r => { const L = cryCoins(r); return L.length ? `<button class="it cryc" data-k="cry" data-info="C:" aria-label="Cryptid coins, ${L.length}">${img('cryp', 100)}${L.length > 1 ? `<b>${L.length}</b>` : ''}</button>` : ''; };
const cryGearTile = r => r.cryGear && isCryTool(r.cryGear) ? `<button class="it cryg" data-k="cg" data-info="cg:" aria-label="${CRY_GOODS[r.cryGear].name}">${img(CRY_GOODS[r.cryGear].ic, 100)}</button>` : '';
const cryGearInfo = r => { const q = CRY_GOODS[r.cryGear]; return q ? `${img(q.ic, 130)}<h2>${q.name}</h2><p>${q.s}</p>` : ''; };
const cryPay = (r, o, i) => cryCoins(r).length && !o.sold && priceOf(r, o) && canHold(o) ? `<button class="cpay" data-k="cp${i}" data-cpay="${i}" title="Pay with a cryptid coin" aria-label="Pay with a cryptid coin">${img('cryp', 60)}</button>` : '';
function payCry(i) { const r = G.run, o = r.offers[i]; if (!o || o.sold || !priceOf(r, o) || !canHold(o) || !cryCoins(r).length) return; r.cry.c.pop(); o.price = 0; tally('cryp'); S.coin(); return buy(i); }
const cryInfo = r => `${img('cryp', 130)}<h2>Cryptid coin${cryCoins(r).length > 1 ? ` ×${cryCoins(r).length}` : ''}</h2><div class="cface">${cryCoins(r).map(k => ic(CRY[k].ic, CRY[k].name)).join('')}</div><p>${G.phase === 'shop' ? 'Pays for any one thing on the shelf, or leave unspent to bank +1 for Market at run end.' : 'Pays for any one thing in the shop, or banks +1 for Market at run end.'}</p>`;
function goodCry(r) {
  if (r.cryGear && !isCryTool(r.cryGear)) delete r.cryGear;
  if (r.fight?.cryFx) {
    const q = r.fight.cryFx, L = q.L;
    if (!(Number.isFinite(q.foil) && q.foil >= 0 && Number.isFinite(q.lamp) && q.lamp >= 0)) r.fight.cryFx = null;
    else if (L && !(Number.isFinite(L.x) && Number.isFinite(L.y) && Number.isFinite(L.t))) q.L = null;
  }
  if (r.fight?.cry) { const q = r.fight.cry, num = ['t', 'x', 'y', 'f', 's', 'u', 'n', 'a', 'b', 'v', 'got'].every(k => Number.isFinite(q[k])); if (!CRY[q.k] || !num || !Array.isArray(q.L) || !q.L.every(o => Array.isArray(o) && o.every(Number.isFinite)) || q.k === 'yeti' && !(q.L.length === 5 && q.L[q.v]) || q.k === 'jack' && !q.L.length) r.fight.cry = null; }
  const c = r.cry; if (!c) return; if (!(c.n >= 0 && c.w >= 0 && Array.isArray(c.c))) { delete r.cry; return; } c.c = c.c.filter(k => CRY[k]).slice(0, cryCap(r));
}

/* ---------- trang Cryptids trong Book: chưa gặp thì tối, mới thấy thì hình nhoè, bắt được mới rõ ---------- */
const crySeen = k => META.st.cryc?.[k] ? 2 : META.st.crys?.[k] ? 1 : 0;
function drawCryBook() {
  const gold = !!cryBought('film');
  $('ach').innerHTML = `${bookTop()}<section class="polas cry">${CRYS.map(k => { const n = crySeen(k), c = CRY[k]; return `<button class="pola v${n}${gold && n > 1 ? ' cryGold' : ''}" data-k="cr${k}" data-info="cr:${k}" aria-label="${n ? c.name : 'Not seen yet'}${n === 1 ? ', blurry' : ''}"><span style="background:${MAPS[c.home[0]].out}">${img(c.ic, 100)}</span><b>${n ? c.name : '???'}</b><em>${n > 1 ? `${ic('cryp', 'Caught')}${META.st.cryc[k]}` : n ? 'Blurry' : ic('i_lock', 'Not seen yet')}</em></button>`; }).join('')}</section>`;
}
function cryPage(k) {
  const n = crySeen(k), c = CRY[k], homes = `<div class="chome">${c.home.map(m => `<span title="${MAPS[m].name}"><img data-art="${m}" alt="">${MAPS[m].name}</span>`).join('')}</div>`;
  return `<div class="binfo cryi v${n}"><span class="cpic">${img(c.ic, 130)}</span><h2>${n ? c.name : '???'}</h2><p>${c.from}</p>${n > 1 ? `<p class="quote">${c.s}</p>` : ''}${n ? `<p class="note">${ic('c_cam')}<span>${c.how}</span></p>` : ''}<h3>Often seen at</h3>${homes}${note('cryp', 'Daily quest', 'Your first cryptid photo of the day earns a Market coin.')}</div>`;
}
ACH.push({ id: 'cryk', name: 'Blurry Evidence', s: 'Catch a cryptid', ic: 'c_cam', need: 1, val: s => cnt(s.cryc), coin: 40 }, { id: 'cryb', name: 'Coin of the Realm', s: 'Pay with 5 cryptid coins', ic: 'cryp', need: 5, val: s => s.cryp, coin: 60 });

/* ---------- hình ---------- */
Object.assign(ART, {
  cryp: [['#e8a020', el(0, 3, 45), 7], ['#ffd23f', el(0, -1, 40), 0], ['#c87a10', el(0, 0, 33), 0], ['#ffe27a', el(0, -2, 31), 0], ['#8a4a10', 'M-12 24C-22 16 -18 4 -14 -4C-10 -12 8 -12 14 -4C20 6 18 20 8 25C2 28 -6 28 -12 24Z', 0], ['#8a4a10', el(-17, -13, 5), 0], ['#8a4a10', el(-7, -20, 5.4), 0], ['#8a4a10', el(5, -21, 5.4), 0], ['#8a4a10', el(16, -15, 5), 0], ['#fff8d0', 'M-34 -10A36 36 0 0 1 -14 -33L-11 -27A30 30 0 0 0 -28 -8Z', 0]],
  c_cam: [['#3a3448', rr(-44, -24, 88, 60, 9), 7], ['#5a5270', rr(-38, -18, 76, 14, 4), 0], ['#3a3448', 'M-20 -24L-13 -38H13L20 -24Z', 6], ['#e8483a', rr(-38, -34, 14, 10, 2), 4], ['#d8e4f0', el(0, 8, 23), 6], ['#2a5a8a', el(0, 8, 15), 0], ['#8fd8ff', el(-5, 3, 6), 0], ['#ffe15a', rr(24, -16, 13, 9, 2), 3]],
  c_lamp: [['#3a4058', 'M-5 -20H5V42H-5Z', 6], ['#4a5270', 'M-14 40H14V49H-14Z', 6], ['#4a5270', 'M-9 24H9V30H-9Z', 5], ['#8a90a8', 'M-15 -22L-11 -44H11L15 -22Z', 6], ['#3a4058', 'M-17 -44L0 -54L17 -44Z', 5], ['#c8d0e0', 'M-8 -40H-3L-5 -26H-10Z', 0]],
  c_lampon: [['#3a4058', 'M-5 -20H5V42H-5Z', 6], ['#4a5270', 'M-14 40H14V49H-14Z', 6], ['#4a5270', 'M-9 24H9V30H-9Z', 5], ['#ffd23f', 'M-15 -22L-11 -44H11L15 -22Z', 6], ['#fffbe0', 'M-8 -41H8L10 -26H-10Z', 0], ['#3a4058', 'M-17 -44L0 -54L17 -44Z', 5]],
  c_pile: [['#e8f4ff', 'M-46 34C-50 14 -34 8 -30 4C-26 -18 -6 -22 2 -20C18 -24 30 -8 30 4C44 6 52 22 46 34C20 42 -22 42 -46 34Z', 7], ['#ffffff', 'M-26 8C-24 -10 -8 -16 2 -14C-8 -8 -16 -2 -18 10Z', 0], ['#b8d4f0', 'M-42 30C-20 36 20 36 43 29C30 40 -26 41 -42 30Z', 0], ['#b8d4f0', 'M10 12C18 10 24 14 26 20C20 18 14 18 8 20Z', 0]],
  c_sack: [['#c89a5a', 'M-14 -26C-44 -10 -48 40 -26 44C-8 48 16 48 28 44C48 38 42 -10 14 -26Z', 7], ['#e0b878', 'M-22 -8C-34 6 -34 26 -28 34C-24 16 -20 4 -12 -8Z', 0], ['#a87840', 'M-16 -26C-26 -36 -18 -46 -10 -40C-4 -48 6 -48 10 -40C20 -46 26 -34 16 -26Z', 6], ['#d8322a', 'M-18 -29H18V-22H-18Z', 5], ['#fffaf0', el(-12, 8, 9), 5], ['#fffaf0', el(14, 6, 9), 5], ['#fffaf0', el(-2, 28, 8), 5], ['#fffaf0', el(19, 27, 7), 5], [INK, el(-9, 9, 4), 0], [INK, el(17, 7, 4), 0], [INK, el(1, 29, 4), 0], [INK, el(21, 28, 3.4), 0]],
  cr_photo: [['#fffdf4', rr(-38, -44, 76, 88, 4), 6], ['#8fb8d8', rr(-30, -36, 60, 52, 2), 4], ['#5a7a9a', 'M-30 4Q-12 -10 4 0Q18 -8 30 4V16H-30Z', 0], ['#3a2a42', 'M-14 14C-16 -6 -6 -22 4 -22C14 -22 18 -6 14 14Z', 0], ['#3a2a42', el(2, -24, 9), 0], ['#c8b0ff', el(0, -10, 20, 14), 0], ['#8fb8d8', 'M-24 -28H24V-24H-24ZM-24 -12H24V-8H-24Z', 0]],
  cr_foil: [['#c8d6e4', 'M-42 28C-40 -4 -18 -28 0 -44C18 -28 40 -4 42 28Q0 38 -42 28Z', 6], ['#eef6ff', 'M-28 22C-24 -2 -10 -20 0 -36C-4 -10 -8 8 -14 26Z', 0], ['#8fa4bc', 'M8 -32C22 -14 34 4 36 24Q20 30 12 28C16 8 14 -12 8 -32Z', 0], [N, 'M0 -44Q-8 -52 6 -48Q16 -44 8 -36', 4, '#eef6ff'], ['#ffd23f', el(0, -45, 5), 3]],
  cr_lamp: [['#3a4058', 'M-18 -42H18L24 -26H-24Z', 6], ['#ffe88a', 'M-24 -26H24L32 14H-32Z', 6], ['#fffbe0', 'M-14 -22H14L18 10H-18Z', 0], ['#3a4058', rr(-26, 14, 52, 12, 4), 6], ['#5a4e74', 'M-44 -6C-36 -18 -24 -14 -24 -2C-24 8 -36 10 -44 -6ZM44 2C36 -10 24 -6 24 6C24 16 36 18 44 2Z', 3], ['#ff5a4a', el(-30, -4, 2.5), 0], ['#ff5a4a', el(30, 4, 2.5), 0]],
  cr_sack: [['#7d5898', 'M-14 -26C-44 -10 -48 40 -26 44C-8 48 16 48 28 44C48 38 42 -10 14 -26Z', 7], ['#a67cc4', 'M-22 -8C-34 6 -34 26 -28 34C-24 16 -20 4 -12 -8Z', 0], ['#5a3a74', 'M-16 -26C-26 -36 -18 -46 -10 -40C-4 -48 6 -48 10 -40C20 -46 26 -34 16 -26Z', 6], ['#ffd23f', 'M-18 -29H18V-22H-18Z', 5], [N, 'M-10 2Q-10 -12 2 -12Q14 -12 14 -2Q14 6 2 10V18', 7, '#ffe89a'], ['#ffe89a', el(2, 30, 4.5), 0]],
  cr_film: [['#ffd23f', rr(-40, -34, 80, 68, 6), 6], ['#fff4c4', rr(-28, -22, 56, 44, 3), 4], ['#8a5210', rr(-36, -28, 6, 8, 1), 0], ['#8a5210', rr(-36, -12, 6, 8, 1), 0], ['#8a5210', rr(-36, 4, 6, 8, 1), 0], ['#8a5210', rr(-36, 20, 6, 8, 1), 0], ['#8a5210', rr(30, -28, 6, 8, 1), 0], ['#8a5210', rr(30, -12, 6, 8, 1), 0], ['#8a5210', rr(30, 4, 6, 8, 1), 0], ['#8a5210', rr(30, 20, 6, 8, 1), 0], ['#ffe15a', star(4, 16, 6, 0, 0), 3]],
  cr_bait: [['#d88a3a', rr(-30, -10, 60, 46, 8), 6], ['#ffd23f', rr(-22, 4, 44, 18, 3), 4], ['#e8483a', 'M-12 -10C-12 -32 12 -32 12 -10Z', 5], ['#a868c8', el(0, 13, 6), 0], [N, 'M-16 -24Q-24 -36 -14 -44M16 -24Q24 -36 14 -44', 4, '#c8b0ff']],
  cr_flash: [['#fff8c8', star(8, 44, 20, 0, -4), 6], ['#ffe15a', el(0, -4, 18), 4], ['#ffffff', el(-5, -9, 6), 0], ['#5a5270', rr(-14, 24, 28, 18, 4), 5]],
  cr_print: [['#fffdf4', rr(-40, -34, 52, 62, 4), 5], ['#8fb8d8', rr(-34, -28, 40, 36, 2), 3], ['#fffdf4', rr(-12, -20, 52, 62, 4), 5], ['#ffd23f', rr(-6, -14, 40, 36, 2), 3], ['#8a4a10', el(14, 4, 10), 0], ['#ffd23f', el(14, 4, 5), 0]],
});
Object.assign(BEAST, {
  c_ness: { w: 66, h: 66, foot: 62, draw(p, o) { // Nessie làm trùm xã hội đen: mũ phớt, cà vạt đỏ, cổ dài, ngậm tăm
    const K = '#3a9a8a', D = '#23685f', B = '#a8e8c8', H = '#33304a', s = SW[o.f]; p.dx = 2; p.dy = 2; p.fill(K, E(11, 53, 10, 8), { soft: 1 }); p.fill(D, P(7, 46, 11, 40 + s * .5, 15, 46)); p.fill(K, C(22, 62, 25, 46, 30, 32, 34, 24, 44, 24, 48, 34, 46, 48, 49, 62), { soft: 1 }); p.fill(B, C(38, 62, 39, 46, 41, 32, 46, 32, 46, 46, 48, 62), { line: 0 }); for (const y of [38, 43, 48, 53, 58]) p.row('#7ac8a8', 40, y, 6);
    for (const [x, y] of [[29, 37], [26, 45], [24, 53]]) p.fill(D, P(x + 1, y - 4, x - 5, y + s * .5, x, y + 4)); p.fill('#fffaf0', P(33, 33, 49, 31, 49, 36, 41, 39, 33, 38)); p.fill('#d8322a', P(39, 36, 44, 36, 46, 49, 42, 54, 38, 49)); p.dot('#ffb0a0', 41, 39, 42, 40, 41, 44, 42, 45);
    p.fill(K, C(28, 25, 29, 14, 39, 11, 50, 14, 60, 19, 60, 26, 50, 30, 38, 31), { soft: 1 }); p.dot(D, 56, 20, 57, 20); p.dot('#17403a', 48, 27, 49, 27, 50, 27, 51, 27, 52, 26, 53, 26, 54, 26, 55, 25, 56, 25); p.row('#e8c890', 54, 24, 8); p.fill('#ffffff', E(45, 19, 4.4, 4.6)); p.map(45, 17, { k: '#241222', w: '#ffffff' }, ['kk.', 'kwk', 'kkk', 'kk.']); p.row(D, 40, 14, 10, 2);
    p.fill(H, C(24, 14, 32, 9, 48, 8, 57, 11, 50, 14, 34, 16)); p.fill(H, C(30, 11, 31, 1, 38, 2, 42, 4, 47, 0, 50, 9)); p.fill('#d8322a', P(30, 8, 50, 5, 50, 9, 31, 12), { line: 0 }); p.dot('#5a5478', 33, 4, 34, 3, 35, 3, 36, 3); } },
  c_squatch: { w: 70, h: 72, foot: 67, draw(p, o) { // Bigfoot mang giày thể thao đỏ cỡ 99; a: quay lại nhìn
    const K = '#8a5a36', D = '#5e3a22', L = '#b07c4e', s = SW[o.f] * 5, u = o.f % 2, F = '#d8a882'; p.dx = 2; p.dy = 3;
    for (const [x, k] of [[21, -s], [34, s]]) { p.fill(k > 0 ? K : D, P(x, 44, x + 11, 44, x + 11 + k, 57, x + k, 57)); p.fill('#e0352e', C(x - 3 + k, 55, x + 8 + k, 54, x + 18 + k, 58, x + 19 + k, 64, x - 4 + k, 64)); p.row('#ffffff', x - 3 + k, 62, 21, 2); p.dot('#ffffff', x + 7 + k, 57, x + 9 + k, 56, x + 10 + k, 58, x + 12 + k, 57); }
    p.dy = 3 + u; p.fill(D, C(14, 26, 8 - s * .8, 40, 8 - s, 52, 14 - s, 54, 18, 40, 20, 30)); p.fill(K, C(15, 25, 27, 18, 42, 21, 49, 34, 46, 48, 32, 53, 18, 48, 12, 36), { soft: 1 }); p.fill(K, C(24, 24, 22, 8, 30, 0, 40, 2, 46, 12, 45, 24, 34, 28), { soft: 1 });
    for (const [x, y] of [[20, 34], [26, 40], [36, 36], [30, 46], [41, 43], [22, 44]]) p.dot(D, x, y, x + 1, y + 1, x + 2, y + 2, x + 3, y + 1); for (const [x, y] of [[31, 4], [28, 8], [25, 30], [32, 31]]) p.dot(L, x, y, x + 1, y - 1, x + 2, y - 1); p.fill(D, P(29, 2, 31, -3, 34, 1, 37, -3, 38, 2));
    if (o.a) { p.fill(F, C(20, 13, 26, 9, 36, 10, 38, 19, 32, 25, 24, 24, 19, 20)); for (const x of [22, 31]) p.map(x, 12, { k: '#241222', w: '#ffffff' }, ['kkkkk', 'kwwwk', 'kkwwk', 'kwwwk', '.kkk.']); p.row(D, 21, 10, 7, 2).row(D, 30, 10, 7, 2); p.fill('#5a1f24', E(28, 21.5, 3, 2.4)); }
    else { p.fill(F, C(36, 11, 45, 10, 49, 17, 46, 24, 38, 24)); p.map(41, 12, { k: '#241222', w: '#ffffff' }, ['kkk', 'wkk', 'kkk']); p.row(D, 39, 10, 8, 2); p.row('#7a4a30', 42, 20, 5); p.dot('#7a4a30', 47, 16, 48, 16); }
    p.fill(L, C(40, 26, 47 + s * .4, 30, 49 + s, 44, 46 + s, 54, 40 + s, 54, 38, 42, 36, 30)); p.fill(F, E(43 + s, 55, 4.4, 4)); } },
  c_chupa: { w: 62, h: 60, foot: 55, draw(p, o) { // Chupacabra sành rượu: gai lưng, mắt đỏ, khăn ăn, cầm ly vang
    const K = '#7d8f8a', D = '#4c5f60', L = '#a8bab0', s = o.a ? 0 : SW[o.f] * 4, u = o.f % 2; p.dx = 3; p.dy = 5; p.fill(D, C(10, 40, 1, 42, -2, 34, 2, 33, 5, 38, 12, 34)); for (const [x, k, c] of [[14, -s, D], [30, s, K]]) { p.fill(c, C(x, 34, x + 11, 34, x + 9 + k, 46, x + 2 + k, 46)); p.fill(c, C(x + k, 44, x + 9 + k, 44, x + 14 + k, 49, x - 1 + k, 50)); p.dot('#fff6de', x + 9 + k, 49, x + 12 + k, 49); }
    p.dy = 5 + u; for (const [x, y] of [[10, 26], [15, 21], [21, 17], [27, 13]]) p.fill('#c8423a', P(x - 3, y + 3, x - 5, y - 7, x + 4, y)); p.fill(K, C(9, 34, 14, 24, 24, 18, 36, 21, 42, 30, 38, 40, 22, 43, 11, 41), { soft: 1 }); p.fill(L, C(28, 34, 37, 28, 40, 34, 34, 41, 24, 42), { line: 0 });
    p.fill(K, C(24, 18, 25, 6, 36, 2, 47, 6, 56, 13, 55, 19, 44, 23, 32, 24), { soft: 1 }); p.fill(D, P(26, 8, 19, -3, 32, 3)); p.fill(D, P(33, 4, 31, -5, 40, 2)); p.fill('#1f1420', C(36, 8, 42, 5, 47, 9, 44, 15, 38, 15)); p.fill('#ff3a3a', E(42, 10.5, 2.6, 2.4), { line: 0 }); p.dot('#ffffff', 41, 9, 42, 9); p.row('#241222', 45, 18, 9); p.dot('#ffffff', 47, 19, 47, 20, 51, 19, 51, 20); p.dot(D, 54, 13, 53, 13);
    p.fill('#ffffff', P(30, 23, 44, 22, 41, 32, 35, 36, 31, 31)); p.dot('#e0708a', 34, 26, 37, 29, 39, 25, 36, 33); const gx = o.a ? 53 : 47, gy = o.a ? 14 + u : 26; p.fill(K, P(37, 28, gx - 2, gy + 10, gx + 1, gy + 14, 36, 34)); p.fill('#e8f4ff', C(gx - 4, gy - 1, gx + 6, gy - 1, gx + 5, gy + 8, gx + 1, gy + 11, gx - 3, gy + 8)); p.fill('#c81e4a', C(gx - 3, gy + (o.a ? 2 : 4), gx + 5, gy + (o.a ? 2 : 4), gx + 4, gy + 7, gx + 1, gy + 9, gx - 2, gy + 7), { line: 0 }); p.row('#e8f4ff', gx + 1, gy + 11, 1, 5).row('#e8f4ff', gx - 1, gy + 16, 5); p.fill(K, E(gx, gy + 12, 2.6)); } },
  c_moth: { w: 76, h: 66, foot: 62, draw(p, o) { // Mothman: cánh đập, mắt đỏ to, dải băng nhân viên của tháng
    const W0 = '#6e5a8a', W1 = '#4a3a66', G = '#e8c070', k = [0, 5, 9, 5][o.f]; p.dx = 4; p.dy = 3; for (const m of [-1, 1]) { const X = v => 34 + m * v; p.fill(W1, C(X(5), 34, X(20 - k * .4), 32, X(29 - k), 42, X(24 - k), 55, X(12), 52, X(4), 42)); p.fill(W0, C(X(5), 32, X(12), 18, X(27 - k * .6), 4 + k, X(34 - k), 8 + k, X(33 - k), 26 + k * .3, X(20 - k * .3), 38, X(6), 38)); p.fill(G, E(X(23 - k * .8), 19 + k * .7, 5.6 - k * .3, 6)); p.fill('#241222', E(X(23 - k * .8), 19 + k * .7, 2.8, 3.4), { line: 0 }); p.fill(G, E(X(18 - k * .5), 45, 3, 3.6), { line: 0 }); }
    p.fill('#3c3450', P(28, 50, 33, 50, 32, 60, 27, 60)); p.fill('#3c3450', P(36, 50, 41, 50, 42, 60, 37, 60)); p.fill('#5a4e74', C(25, 34, 34, 29, 44, 34, 44, 48, 34, 54, 24, 48), { soft: 1 }); p.fill('#ffc83a', P(25, 34, 30, 32, 45, 46, 42, 50)); p.dot('#8a5210', 31, 36, 33, 38, 35, 40, 37, 42, 39, 44); p.fill('#fff0b0', E(38, 43, 3.4)); p.dot('#d8322a', 38, 42, 37, 43, 39, 43, 38, 44); p.fill('#d8ccec', C(24, 31, 29, 26, 40, 26, 45, 31, 40, 36, 29, 36)); for (const x of [27, 31, 35, 39, 42]) p.dot('#a898c8', x, 32, x, 33, x + 1, 34);
    p.fill('#5a4e74', C(23, 20, 26, 10, 34, 7, 43, 10, 46, 20, 42, 29, 34, 31, 26, 29), { soft: 1 }); for (const [x, m] of [[28, -1], [41, 1]]) { p.fill('#ff3a2e', E(x, 20, 6, 6.6)); p.fill('#ff8a5a', E(x - 1, 18, 2.8), { line: 0 }); p.dot('#ffffff', x - 2, 16, x - 1, 16, x - 2, 17); for (let i = 0; i < 6; i++) p.dot('#c8b0e0', x + m * i, 9 - i, x + m * (i + 1), 9 - i, x + m * (i + 2), 8 - i); } p.dot('#241222', 33, 28, 34, 29, 35, 29, 36, 28); } },
  c_yeti: { w: 62, h: 66, foot: 61, draw(p, o) { // Yeti: lông trắng xù, mặt xanh, sừng nhỏ, khăn len đỏ
    const K = '#f2f8ff', D = '#b8cce8', F = '#6fa8d8', s = SW[o.f] * 3, u = o.f % 2; p.dx = 2; p.dy = 3; for (const [x, k] of [[17, s], [33, -s]]) { p.fill(D, P(x, 44, x + 11, 44, x + 11 + k, 55, x + k, 55)); p.fill(F, E(x + 6 + k, 57, 8, 3.6)); } p.dy = 3 + u; p.fill(D, E(8, 38, 6, 12)); p.fill(D, E(50, 38, 6, 12)); p.fill(F, E(8, 49, 5, 4)); p.fill(F, E(50, 49, 5, 4));
    p.fill('#e0c890', C(13, 14, 5, 9, 4, 0, 10, 5, 19, 9)); p.fill('#e0c890', C(45, 14, 53, 9, 54, 0, 48, 5, 39, 9)); p.fill(K, C(11, 34, 9, 18, 18, 6, 29, 3, 41, 6, 49, 18, 48, 34, 50, 46, 40, 53, 29, 55, 18, 53, 8, 46), { soft: 1 }); p.fill(K, P(22, 6, 25, -1, 29, 5, 33, -2, 36, 6)); for (const [x, y] of [[13, 42], [20, 47], [30, 49], [40, 46], [44, 41], [25, 43]]) p.dot(D, x, y, x + 1, y + 1, x + 2, y + 2, x + 3, y + 1);
    p.fill(F, C(17, 19, 22, 13, 37, 13, 42, 19, 40, 29, 30, 32, 19, 29)); for (const x of [21, 32]) p.map(x, 17, { k: '#241222', w: '#ffffff' }, ['.kkkk.', 'kwwkkk', 'kwwkkk', 'kkkkkk', '.kkkk.']); p.fill('#33507a', E(30, 24, 2.6, 1.8)); p.row('#241222', 25, 27, 11); p.dot('#ffffff', 27, 28, 28, 28, 27, 29, 33, 28, 34, 28, 34, 29); p.fill('#e0352e', C(12, 32, 30, 36, 47, 32, 47, 38, 30, 42, 12, 38)); p.fill('#e0352e', P(37, 38, 44, 37, 45, 50, 38, 50)); p.row('#fff3da', 38, 47, 7).row('#fff3da', 16, 36, 4).row('#fff3da', 26, 38, 4); } },
  c_jack: { w: 60, h: 70, foot: 65, draw(p, o) { // Jackalope đi học lớp kiềm chế cơn giận: sừng nai, cà vạt xanh, mày cau; a: đang bay
    const K = '#c8935a', D = '#8a5a34', L = '#f2ddb8', H = '#9a7850', u = o.f % 2; p.dx = 3; p.dy = 7; p.fill('#ffffff', E(7, 44, 5, 5)); if (o.a) { p.fill(D, C(10, 46, 20, 42, 24, 47, 8, 57, 0, 58, 2, 54)); p.fill(K, C(34, 42, 46, 40, 52, 44, 50, 47, 36, 48)); } else { p.fill(D, C(9, 50, 24, 48, 31, 55, 30, 58, 8, 58)); p.fill(K, P(33, 44, 39, 44, 40, 55, 34, 55)); p.fill(L, C(33, 53, 42, 53, 44, 58, 33, 58)); } p.dy = 7 + (o.a ? 0 : u);
    p.fill(K, C(8, 44, 13, 34, 26, 30, 38, 34, 40, 46, 32, 53, 15, 54), { soft: 1 }); p.fill(L, C(28, 36, 37, 34, 39, 45, 32, 51, 27, 46), { line: 0 }); for (const [x, m] of [[24, -1], [36, 1]]) { p.fill(H, P(x - 1.5, 10, x + 1.5, 10, x + m * 6 + 1.5, -4, x + m * 6 - 1.5, -4)); p.fill(H, P(x + m * 2, 5, x + m * 10, 2, x + m * 10, -1, x + m * 3, 1)); p.fill(H, P(x + m * 4, 0, x - m * 1, -5, x + m * 1, -6, x + m * 6, -1)); }
    p.fill(D, C(18, 16, 9, 8, 6, -2, 13, 1, 23, 12)); p.fill(K, C(21, 15, 14, 5, 13, -4, 20, 0, 27, 12)); p.fill('#f0a090', C(20, 11, 16, 4, 16, 0, 20, 3, 23, 10), { line: 0 }); p.fill(K, C(17, 22, 20, 12, 31, 8, 42, 13, 47, 22, 42, 31, 30, 33, 20, 30), { soft: 1 }); p.fill(L, C(35, 23, 45, 21, 46, 27, 39, 31, 33, 29), { line: 0 }); p.dot('#e0607a', 45, 21, 46, 21, 45, 22);
    for (const x of [28, 38]) p.map(x, 17, { k: '#241222', w: '#ffffff' }, ['kkkk', 'wwkk', 'wwkk', '.kk.']); p.dot(D, 26, 14, 27, 14, 28, 15, 29, 15, 30, 16, 31, 16, 43, 14, 42, 14, 41, 15, 40, 15, 39, 16, 38, 16); p.dot('#8a4a3a', 38, 27, 39, 26, 40, 26, 41, 26, 42, 27); p.fill('#ffffff', P(28, 32, 38, 32, 36, 37, 30, 37)); p.fill('#2f6ac8', P(32, 34, 35, 34, 38, 45, 34, 49, 30, 45)); p.dot('#9ac8ff', 33, 37, 34, 38, 33, 42, 34, 43); } },
  c_fat: { w: 64, h: 52, foot: 47, draw(p, o) { // Tsuchinoko: rắn lùn bụng bự, trên lưng đeo bình rượu; a: no quá ngủ ngửa
    const K = '#8a9a3e', D = '#5c6a26', B = '#f2e2b0', s = SW[o.f]; p.dx = 3; p.dy = 4; p.fill(D, C(9, 36, 2, 33 - s, -1, 26 - s * 2, 2, 25 - s, 7, 29, 14, 29)); if (o.a) { p.fill(K, C(6, 36, 8, 24, 20, 15, 36, 16, 46, 26, 46, 38, 34, 43, 14, 43), { soft: 1 }); p.fill(B, C(13, 27, 21, 17 - s * .5, 35, 18 - s * .5, 41, 27, 34, 34, 20, 34)); for (const x of [18, 24, 30, 36]) p.dot('#c8b070', x, 26, x, 27, x, 28, x + 1, 29); }
    else { p.fill(K, C(5, 38, 7, 25, 18, 17 - s * .5, 33, 17 + s * .5, 44, 26, 45, 38, 34, 43, 14, 43), { soft: 1 }); p.fill(B, C(8, 40, 20, 37, 34, 37, 44, 39, 34, 44, 14, 44), { line: 0 }); for (const [x, y] of [[13, 26], [22, 22], [31, 23], [18, 32], [28, 31], [37, 31]]) p.fill(D, C(x - 3, y, x, y - 3, x + 4, y, x, y + 3), { line: 0 }); p.fill('#d8322a', P(17, 17, 21, 15, 33, 35, 28, 37), { line: 0 }); p.fill('#fff3da', E(16, 16, 6, 5.4)); p.fill('#fff3da', E(16, 8, 4, 3.6)); p.fill('#d8322a', P(14, 2, 18, 2, 18, 6, 14, 6)); p.dot('#241222', 15, 14, 16, 14, 17, 14, 16, 15, 16, 16, 15, 17, 17, 17); }
    p.fill(K, C(36, 26, 40, 14, 50, 12, 58, 18, 58, 27, 50, 33, 40, 33), { soft: 1 }); p.fill(B, C(44, 28, 57, 24, 56, 30, 49, 33, 42, 33), { line: 0 }); if (o.a) { p.row('#241222', 46, 21, 5).row('#241222', 53, 20, 4); } else for (const x of [45, 52]) p.map(x, 17, { k: '#241222', y: '#ffe15a' }, ['.kkk.', 'kyyyk', 'kyykk', '.kkk.']); p.dot('#ff9a8a', 45, 25, 46, 25, 56, 23, 57, 23); p.row('#5a3a20', 48, 27, 8); if (!o.a && o.f % 2) p.dot('#e0305a', 58, 26, 59, 26, 60, 25, 60, 27); } },
  c_babi: { w: 68, h: 74, foot: 69, draw(p, o) { // Ông Ba Bị: tóc trắng bù xù, răng đen cười toe, áo nâu vá, quai bao chéo ngực
    const K = '#d8a070', D = '#a86a44', V = '#7a5236', V2 = '#5a3a26', H = '#ece6f4', H2 = '#b8b0cc', s = SW[o.f] * 4, u = o.f % 2; p.dx = 4; p.dy = 4; for (const [x, k] of [[19, s], [33, -s]]) { p.fill(K, P(x + 1, 52, x + 8, 52, x + 8 + k, 61, x + 1 + k, 61)); p.fill('#8a6a3a', C(x - 1 + k, 60, x + 9 + k, 60, x + 13 + k, 64, x - 2 + k, 64)); }
    p.dy = 4 + u; p.fill(D, C(13, 34, 6, 42, 7, 50, 12, 50, 18, 42)); p.fill(V, C(16, 34, 30, 29, 45, 34, 48, 54, 40, 58, 30, 56, 20, 59, 13, 54), { soft: 1 }); p.fill('#c8423a', P(20, 47, 27, 46, 28, 52, 21, 53)); p.dot('#ffe9a0', 20, 46, 22, 46, 24, 45, 26, 45, 21, 53, 23, 53, 25, 53, 27, 52); p.fill('#e8c070', P(18, 34, 22, 32, 44, 52, 41, 55)); p.fill('#e8c070', P(42, 33, 45, 35, 24, 56, 20, 54), { line: 1 }); p.fill(V2, C(30, 34, 36, 40, 30, 46, 25, 40), { line: 0 });
    p.fill(H, C(10, 24, 4, 14, 12, 14, 10, 3, 20, 7, 24, -2, 32, 4, 41, -2, 43, 7, 54, 3, 51, 14, 58, 16, 51, 25, 46, 32, 16, 33)); p.fill(K, C(17, 20, 22, 11, 33, 9, 44, 13, 48, 22, 43, 32, 32, 36, 21, 31), { soft: 1 }); p.dot(H2, 14, 12, 15, 13, 16, 14, 24, 4, 25, 5, 26, 6, 42, 4, 41, 5, 40, 6, 50, 10, 49, 11);
    for (const x of [26, 37]) { p.fill('#ffffff', E(x + 1, 19, 4.4, 4.6)); p.fill('#241222', E(x + 2.4, 20, 1.9, 2.2), { line: 0 }); } p.fill(H, C(21, 14, 26, 11, 31, 14, 26, 15), { line: 0 }); p.fill(H, C(35, 14, 40, 11, 45, 14, 40, 15), { line: 0 }); p.fill(D, C(32, 20, 37, 26, 31, 27)); p.fill('#5a1f24', C(24, 27, 33, 29, 43, 26, 40, 33, 32, 34, 26, 32)); p.row('#241222', 27, 29, 3, 2).row('#fff6de', 31, 30, 3, 2).row('#241222', 35, 30, 3, 2); p.fill(H, P(28, 34, 38, 34, 36, 42, 32, 45, 29, 40)); p.dot(H2, 31, 37, 32, 39, 34, 38, 33, 41);
    p.fill(V, C(42, 36, 49, 40, 53, 47 + (o.a ? -9 : 0), 49, 50 + (o.a ? -9 : 0), 43, 45)); p.fill(K, E(52, 50 + (o.a ? -10 : 0), 3.6)); } },
  pet_floatie: { w: 58, h: 52, foot: 47, draw(p, o) { // phao bơi hình Nessie
    const K = '#58d0b8', Y = '#ffd23f', u = o.f % 2; p.dx = 4; p.dy = 4 - u; p.fill(K, C(3, 34, 7, 26, 22, 23, 38, 26, 44, 34, 38, 43, 22, 45, 7, 42), { soft: 1 }); for (const x of [8, 18, 28, 38]) p.fill(Y, E(x, 38 - Math.abs(x - 23) * .1, 2.6), { line: 0 }); p.fill('#2a8a80', C(12, 31, 22, 28, 34, 31, 30, 35, 16, 35)); p.fill(K, C(2, 32, -1, 24, 3, 20, 8, 28)); const h = o.a ? 4 : 0; p.fill(K, C(32, 32, 30, 16, 33 + h, 6, 40 + h, 3, 48 + h, 7, 49 + h, 13, 41 + h, 16, 41, 30), { soft: 1 }); p.fill('#ff8ac0', C(31, 24, 42, 23, 42, 28, 32, 29)); p.map(39 + h, 6, { k: '#241222', w: '#ffffff' }, ['.kk.', 'kwkk', 'kkkk', '.kk.']); p.dot('#2a8a80', 47 + h, 9, 44 + h, 12, 45 + h, 13, 46 + h, 13, 47 + h, 12); p.dot('#ff9ab0', 43 + h, 11, 42 + h, 11); p.fill(Y, P(32 + h, 7, 28 + h, 3, 36 + h, 3)); p.row('#d8fff4', 8, 28, 8).row('#d8fff4', 35, 10, 1, 8); p.dy = 4; } },
});
Object.assign(PETS, { floatie: { name: 'Loch Ness Floatie', s: 'Splashes monsters away from you', from: 'The Pool', gift: 'cry' } }); PETSIZE.floatie = 48;
PETDO.floatie = (q, p) => { // có con nào áp sát người chơi thì lướt tới té nước: đẩy ra và làm chậm
  if (q.cd > 0 || W.over) return null; const e = nearest(p.x, p.y, 120); if (!e) return null; if (hyp(e.x - q.x, e.y - q.y) > e.r + 30) return { x: e.x, y: e.y + 4, v: 380 };
  q.cd = 4; q.act = .4; q.face = Math.sign(e.x - q.x) || 1; ring(q.x, q.y, 120, '#8fe0ff', .35); puff(q.x, q.y, '#8fe0ff', 12); if (!G.manual) noise(1400, 500, .2, .12, 1); for (const o of foesIn(120, q.x, q.y)) { const a = Math.atan2(o.y - p.y, o.x - p.x); hurtFoe(o, 9 * (1 + .3 * G.run.wave) * W.s.dmg, Math.cos(a) * 420, Math.sin(a) * 420, { c: '#a8e8ff' }); if (!o.dead) afflict(o, 'slow'); } return null;
};
