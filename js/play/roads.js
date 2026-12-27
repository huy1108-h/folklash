// Crossroads: trước vài wave thì gặp ngã ba, chọn một trong ba đường. Một đường là điềm lạ (bốc từ OMENS), một đường có việc
// phải làm để lấy thưởng (JOBS), một đường yên ổn. Đường đã chọn ghi vào run.omens nên shop báo trước và lưu ván không cần gì thêm.
// W.job: việc đang làm trong trận, chỉ chứa dữ liệu thuần (nằm trong FROZEN). end: 1 là xong, -1 là hỏng.
const JOB_NEAR = 185, FIRE_R = 135, NESTS = 3;
const JOBS = {
  cargo: { name: 'Precious Cargo', s: 'Stay near the cart until it is home', ic: 'cargo', prize: ['i_gift', 'Free item'],
    start() { const a = rnd(TAU), T = W.t; if (MAPS[G.run.map].walls) return { a0: a, da: pick([-1, 1]) * 2.1, u: 0, v: 1 / (T * .56), roll: 0 }; return { x0: -Math.cos(a) * 300, y0: -Math.sin(a) * 300, x1: Math.cos(a) * (R - 85), y1: Math.sin(a) * (R - 85), u: 0, v: 1 / (T * .56), roll: 0 }; },
    step(q, dt) {
      const o = cartAt(q), p = W.p, near = hyp(o.x - p.x, o.y - p.y) < JOB_NEAR, n = foesIn(46, o.x, o.y).length; q.on = near; if (!near) return;
      const k = Math.max(.3, 1 - .2 * n); q.u = Math.min(1, q.u + q.v * k * dt); q.roll += k * dt * 4; if (!calm && Math.random() < dt * 5) puff(o.x, o.y + 22, '#d8b98a', 1);
      if (q.u >= 1) jobDone('Delivered!', o.x, o.y);
    },
    show: q => Math.floor(q.u * 100) + '%', pay(r) { const id = freeItem(r); return [id, ITEMS[id].name]; } },
  nests: { name: 'Nest Egg', s: `Break all ${NESTS} nests to finish early`, ic: 'nest0', get prize() { return ['ngoc', '+' + nestPay(G.run)]; },
    start() { const a = rnd(TAU); for (let i = 0; i < NESTS; i++) { const b = a + i * TAU / NESTS, r = MAPS[G.run.map].walls ? 387 : R * .58, x = Math.cos(b) * r, y = Math.sin(b) * r; spawnFoe('nest0', x, y); const e = W.foes[W.foes.length - 1]; Object.assign(e, { nx: x, ny: y, t: .8 + i * .5 }); e.hp = e.hp0 *= .35 + .3 * Math.min(G.run.wave, 14); } return { n: 0 }; },
    step(q, dt) {
      const L = W.foes.filter(e => e.id === 'nest0' && !e.dead); q.n = NESTS - L.length;
      for (const e of L) { e.x = e.nx; e.y = e.ny; e.kx = e.ky = 0; if (e.ice > 0 || e.t > 0 || W.foes.length > CFG.maxFoes * .6) continue; e.t = NESTS * 1.15 / CFG.spawn(Math.min(G.run.wave, 7)) / tough(G.run).crowd * rnd(.8, 1.2); e.hatch = .3; const a = Math.atan2(W.p.y - e.y, W.p.x - e.x) + pick([-1, 1]) * rnd(.7, 2); spawnFoe(pick(nestKids()), e.x + Math.cos(a) * 40, e.y + Math.sin(a) * 40); const k = W.foes[W.foes.length - 1]; k.kx = Math.cos(a) * 220; k.ky = Math.sin(a) * 220; mutate(k); puff(e.x, e.y - 10, '#fff3da', 4); }
      if (!L.length && !q.end) { jobDone('Nests cleared!', W.p.x, W.p.y); endWave(); }
    },
    show: q => `${q.n}/${NESTS}`, pay(r, q) { const n = nestPay(r); r.cash += n; W.got += n; return ['ngoc', `+${n} gems`]; } },
  fire: { name: 'Keep It Lit', s: 'Stand by the fire. Fallen monsters feed it', ic: 'bonfire', prize: ['timmau', '+10 max HP'],
    start() { let x = 0, y = 0; for (let i = 0; i < 20; i++) { const a = rnd(TAU), l = rnd(60, 200); x = Math.cos(a) * l; y = Math.sin(a) * l; if (!shrineBusy(x, y)) break; } return { x, y, f: 70 }; },
    step(q, dt) {
      const p = W.p; q.on = hyp(q.x - p.x, q.y - p.y) < FIRE_R; q.f = clamp(q.f + dt * (q.on ? 9 : -6.5 * (W.sky && WX[W.sky.k].wet ? 1.4 : skyIs('heat') ? .6 : 1)), 0, 100);
      if ((q.hot = (q.hot || 0) - dt) <= 0) { q.hot = .5; for (const e of foesIn(44, q.x, q.y)) { e.burn = Math.max(e.burn, 2); e.burnD = Math.max(e.burnD || 0, 9 * ultD()); } }
      if (q.f <= 25 && !quiet('ember', 1)) tone(300, 240, .12, 'sine', .05);
      if (q.f <= 0) { jobLost('The fire went out'); puff(q.x, q.y - 10, '#6a6470', 18); }
      else if (W.t <= dt * 1.5) jobDone('Still burning!', q.x, q.y);
    },
    fall(q, e) { if (hyp(e.x - q.x, e.y - q.y) < FIRE_R + 40) { q.f = Math.min(100, q.f + (e.f.elite ? 14 : 4)); puff(q.x, q.y - 24, '#ffb01e', 3); } },
    show: q => Math.ceil(q.f) + '%', pay(r) { r.boon ||= {}; r.boon.hp = (r.boon.hp || 0) + 10; return ['timmau', '+10 max HP']; } },
  duel: { name: 'Grudge Match', s: 'You, one champion, nobody else', ic: 'duel', get prize() { return ['i_up', '<u>Weapon</u>', 'ngoc', '+' + duelPay(G.run)]; },
    start() { W.marks.push({ id: champOf(G.run, 2), x: W.p.x, y: -230, t: 1.6 }); return { up: 0 }; },
    step(q, dt) {
      const e = W.foes.find(e => e.f.champ && !e.dead); if (e && !q.up) { q.up = 1; e.hp = e.hp0 *= 1.2 + .8 * Math.max(0, Math.min(G.run.wave, 14) - 2); } if (e) q.h = Math.max(0, e.hp / e.hp0);
      if (!e && q.up && !q.end) { jobDone('You win!', W.p.x, W.p.y); endWave(); }
    },
    show: q => Math.ceil((q.h ?? 1) * 100) + '%', pay(r) { const L = r.weapons.filter(w => w.lv < 3 && !isMythWeapon(w)); const n = duelPay(r) + (L.length ? 0 : 60); r.cash += n; W.got += n; if (!L.length) return ['ngoc', `+${n} gems`]; const w = pick(L); w.lv++; return [gunPic(w), `${gunName(w)} level ${w.lv}`]; } },
};
const nestPay = r => 30 + 36 * Math.min(r.wave, 14), duelPay = r => 20 + 20 * Math.min(r.wave, 14);
// Việc cũng là một điềm, nhưng giấu khỏi danh sách để không bị bốc ngẫu nhiên
for (const k in JOBS) Object.defineProperty(OMENS, k, { enumerable: false, value: JOBS[k] });
const CALM = { name: 'Quiet Road', s: 'Nothing strange. Rest a little', ic: 'calmroad', prize: ['timmau', '+12% HP'] };
const nestKids = () => castMen(G.run, Math.min(G.run.wave, 7)).map(q => q[0]).filter(k => !FOES[k].steal && !FOES[k].max && !FOES[k].odd);
const cartAt = q => { if (q.a0 !== undefined) return { x: Math.cos(q.a0 + q.u * q.da) * 387, y: Math.sin(q.a0 + q.u * q.da) * 387 }; const u = q.u, b = Math.sin(u * Math.PI * 2) * 70, dx = q.x1 - q.x0, dy = q.y1 - q.y0, l = hyp(dx, dy) || 1; return { x: q.x0 + dx * u - dy / l * b, y: q.y0 + dy * u + dx / l * b }; };
const jobNow = () => W.omen && !W.boss ? Object.keys(JOBS).find(k => JOBS[k] === W.omen) : '';

/* ---------- ngã ba ---------- */
const forkAt = w => w === 2 || w === 5 || w === 7 || w > LAST && (w - LAST) % 5 === 2;
const forkDue = r => forkAt(r.wave) && !r.omens?.[r.wave] && r.forked !== r.wave && !r.rush && !isTale(r) && !isTour(r) && !r.gym;
const goodRoad = r => Array.isArray(r.road) && r.road.length === 3 && r.road.every(k => k === 'calm' || OMENS[k]);
function rollRoads(r) { const used = Object.values(r.omens || {}), L = shuffled(Object.keys(OMENS).filter(k => !used.includes(k))), ok = Object.keys(JOBS).filter(k => !(k !== 'duel' && hasTwist('spot', r) || (k === 'cargo' || k === 'nests') && hasTwist('ring', r))), J = shuffled(ok.filter(k => !used.includes(k))); r.road = [L[0] || pick(Object.keys(OMENS)), J[0] || pick(ok), 'calm']; r.pick = 'road'; }
function toShop() { const r = G.run; if (stopDue(r)) { rollStops(r); return openStops(); } if (nemDue(r)) return openNem(); if (!forkDue(r)) return openShop(); rollRoads(r); openRoads(); }
const ROAD_GIFT = { toads: ['toad', '×4'], wisps: ['ngoc', 'Extra'], feast: ['timmau', 'Hearts'] };
const roadCard = (k, i) => { const o = k === 'calm' ? CALM : OMENS[k], g = o.gem ? ['ngoc', `+${Math.round((o.gem - 1) * 100)}%`] : o.prize || ROAD_GIFT[k]; return `<button data-road="${k}" class="${JOBS[k] ? 'job' : k === 'calm' ? 'calm' : 'odd'}">${img(o.ic, 130)}<b>${o.name}</b><span>${o.s.replace(/, \+\d+% gems/, '')}</span>${g ? `<em>${ic(g[0])}${g[1]}${g[2] ? ic(g[2]) + g[3] : ''}</em>` : ''}<kbd>${i + 1}</kbd></button>`; };
// Đường đi của ván: chỗ đã qua, chỗ đang đứng, ngã ba, tinh anh và trùm phía trước
function routeHTML(r) {
  const a = r.wave <= LAST ? 0 : r.wave - (r.wave - LAST - 1) % 5, b = r.wave <= LAST ? LAST : a + 4, L = [];
  for (let w = a; w <= b; w++) { const o = OMENS[r.omens?.[w]], id = w === r.wave ? lookOf(r) : w < r.wave ? o?.ic || 'i_check' : isBoss(w) ? bossMaps(r, w).map(m => MAPS[m].boss)[0] : isElite(w) ? champOf({ ...r, wave: w }) : forkAt(w) ? 'm_fork' : ''; L.push(`<i class="${w < r.wave ? 'past' : w === r.wave ? 'now' : ''}${id ? '' : ' dot'}${isBoss(w) ? ' boss' : ''}">${id ? img(id, 64) : ''}</i>`); }
  return `<div class="route" role="img" aria-label="Wave ${r.wave + 1}">${L.join('')}</div>`;
}
function openRoads() {
  const r = G.run; G.phase = 'talent'; $('toast').classList.remove('on'); syncHp(r);
  $('talent').innerHTML = `${homeBtn()}<div class="tal-wrap road">${img('m_fork', 200)}<h2>Pick a road</h2>${routeHTML(r)}${lifeHTML('')}<div class="tals">${r.road.map(roadCard).join('')}</div></div>`;
  show('talent'); $('talent').scrollTop = 0; keepSave();
}
function takeRoad(k) {
  const r = G.run; if (r.pick !== 'road' || !r.road?.includes(k)) return; r.pick = 0; r.forked = r.wave; delete r.road;
  if (k === 'calm') { if (canHeal(r)) mend(r, .12); S.lute(); } else { (r.omens ||= {})[r.wave] = k; S.up(); } openShop();
}

/* ---------- trong trận ---------- */
function startJob() { const k = jobNow(); W.job = k ? { k, ...JOBS[k].start() } : null; if (k) W.wantN = W.shrineN = 9; } // đang có việc thì thôi truy nã và miếu
const jobOf = q => JOBS[q.k] || SCENES[q.k]; // việc ở ngã ba, hoặc việc của một cảnh truyện (story.js)
function stepJob(dt) { const q = W.job; if (q && !W.over && !q.end) jobOf(q).step(q, dt); }
const jobHush = () => !!W.job && (W.job.k === 'nests' || W.job.k === 'duel'); // hai việc này tự lo chuyện thả quái
const jobFall = e => { const q = W.job; if (q && !q.end) jobOf(q).fall?.(q, e); };
function jobDone(s, x, y) { const q = W.job; q.end = 1; ring(x, y, 170, '#ffd23f', .5); puff(x, y - 10, '#fff2a8', 18); jolt(6); act(W.p, 'grow', .5); if (!G.manual) { toast(s); S.up(); } }
function jobLost(s) { W.job.end = -1; if (!G.manual) { toast(s); tone(400, 140, .3, 'square', .04); } }
function settleJob() { // hết wave: làm xong thì nhận thưởng. Trả về [hình, chữ]
  const q = W.job; if (!q || q.paid || !(q.end > 0)) return null; q.paid = 1; if (SCENES[q.k]) return ['page', SCENES[q.k].won]; const got = JOBS[q.k].pay(G.run, q); tally('jobs'); flag('jobk', q.k); if (!G.manual) news.push({ ic: got[0], name: JOBS[q.k].name, s: got[1] }); return got;
}
const jobHud = () => { if (W?.room) return [ROOMS[W.room.k], W.room.end, W.room.end ? '' : ROOMS[W.room.k].show(W.room)]; const q = W?.job; return q && JOBS[q.k] ? [JOBS[q.k], q.end || 0, q.end ? '' : JOBS[q.k].show(q), q.k === 'fire' && q.f < 30] : null; };

/* ---------- vẽ ---------- */
const wayTo = (x, y, c = '#ffe9a8') => { // mũi tên quanh chân chỉ về chỗ cần tới
  const p = W.p, dx = x - p.x, dy = y - p.y, d = hyp(dx, dy) || 1; cx.save(); cx.translate(p.x + dx / d * 74, p.y + dy / d * 74); cx.rotate(Math.atan2(dy, dx)); cx.beginPath(); cx.moveTo(15, 0); cx.lineTo(-9, -12); cx.lineTo(-3, 0); cx.lineTo(-9, 12); cx.closePath(); cx.lineJoin = 'round'; cx.lineWidth = 6; cx.strokeStyle = INK; cx.stroke(); cx.fillStyle = c; cx.fill(); cx.restore();
};
const jobRing = (x, y, r, on, u, c) => { cx.save(); cx.translate(x, y); cx.scale(1, .8); cx.globalAlpha = on ? .26 : .13; cx.fillStyle = c; cx.beginPath(); cx.arc(0, 0, r, 0, TAU); cx.fill(); cx.globalAlpha = 1; cx.lineWidth = 8; cx.strokeStyle = INK; cx.stroke(); cx.lineWidth = 4; cx.strokeStyle = on ? '#fff3da' : '#d8b98a'; cx.stroke(); if (u > 0) { cx.lineWidth = 9; cx.strokeStyle = c; cx.beginPath(); cx.arc(0, 0, r, -TAU / 4, -TAU / 4 + TAU * u); cx.stroke(); } cx.restore(); };
function drawJobLow() {
  const q = W.job; if (!q) return; if (SCENES[q.k]) { if (!q.end) SCENES[q.k].low?.(q); return; }
  if (q.k === 'cargo') { // đường mòn chấm chấm và cổng về đích
    for (let i = 0; i <= 26; i++) { const u = i / 26, o = cartAt({ ...q, u }); cx.fillStyle = u <= q.u ? '#ffd23f' : '#fff3da'; cx.strokeStyle = INK; cx.lineWidth = 3; cx.globalAlpha = u <= q.u ? .9 : .6; cx.beginPath(); cx.ellipse(o.x, o.y + 24, 6, 4, 0, 0, TAU); cx.stroke(); cx.fill(); } cx.globalAlpha = 1;
    if (!q.end) { const o = cartAt(q); jobRing(o.x, o.y + 14, JOB_NEAR, q.on, 0, '#ffd23f'); }
  } else if (q.k === 'fire') jobRing(q.x, q.y + 10, FIRE_R, q.on && !q.end, clamp(q.f / 100, 0, 1), q.end < 0 ? '#8a8490' : q.f < 30 && Math.floor(W.time * 5) % 2 ? '#ff4a2c' : '#ff9a1e');
  else if (q.k === 'duel' && !calm) for (let i = 0; i < 2; i++) { const L = 2 * R, x = (W.time * 130 + i * 700) % L - R, y = -170 + i * 330, h = Math.abs(Math.sin(W.time * 3.4 + i)) * 22; if (hyp(x, y) > R - 40) continue; shadow(x, y + 16, 15); put('tumble', 40, x, y - h, { rot: x / 22 }); }
}
const jobList = L => { const q = W.job; if (!q) return; if (SCENES[q.k]) { if (!q.end) SCENES[q.k].list?.(q, L); return; } if (q.k === 'cargo') { const o = cartAt(q); L.push([o.y + 24, 7, 'cart'], [q.y1 + 30, 7, 'goal']); } else if (q.k === 'fire') L.push([q.y + 16, 7, 'fire']); };
function drawJob(what) {
  const q = W.job, go = q.on && !q.end && !calm; if (SCENES[q.k]) return SCENES[q.k].draw(q, what);
  if (what === 'goal') { const e = cartAt({ ...q, u: 1 }); shadow(e.x, e.y + 34, 46); put('goal', 116, e.x, e.y - 18); return; }
  if (what === 'cart') {
    const o = cartAt(q), a = cartAt({ ...q, u: Math.min(1, q.u + .02) }), f = a.x >= o.x ? 1 : -1, j = go ? Math.abs(Math.sin(q.roll * 2)) * 2 : 0; if (q.end > 0) { shadow(o.x, o.y + 26, 34); put('cargo', 74, o.x, o.y - 8 - (calm ? 0 : Math.abs(Math.sin(W.time * 6)) * 8), { flip: f }); return; }
    shadow(o.x, o.y + 28, 40); shadow(o.x + f * 52, o.y + 28, 20); put(`pet_calf@${go ? Math.floor(q.roll * 2) % 4 : 0}`, 50, o.x + f * 52, o.y + 6 - j, { flip: f }); cx.strokeStyle = INK; cx.lineWidth = 6; cx.beginPath(); cx.moveTo(o.x + f * 22, o.y + 12); cx.lineTo(o.x + f * 44, o.y + 10); cx.stroke(); cx.strokeStyle = '#a8743a'; cx.lineWidth = 3; cx.stroke();
    put('cargo', 74, o.x, o.y - 10 - j, { flip: f }); for (const s of [-1, 1]) put('cwheel', 27, o.x + s * 19, o.y + 17, { rot: q.roll * f }); if (!q.on && Math.floor(W.time * 3) % 2) put('i_wait', 26, o.x, o.y - 62); return;
  }
  const u = q.end < 0 ? 0 : clamp(q.f / 100, .12, 1), t = calm ? 0 : W.time; shadow(q.x, q.y + 20, 40); put('logs', 74, q.x, q.y + 12);
  if (!u) return; cx.globalAlpha = .22 + u * .12; cx.fillStyle = '#ffb01e'; cx.beginPath(); cx.arc(q.x, q.y - 16, 38 + u * 34 + Math.sin(t * 9) * 3, 0, TAU); cx.fill(); cx.globalAlpha = 1;
  for (const [x, s, w] of [[-13, .66, 1.3], [13, .72, 2.1], [0, 1.1, 0]]) { const m = s * (24 + 44 * u); put('hoama', m, q.x + x + Math.sin(t * 7 + w) * 2, q.y + 6 - m * .42, { sy: 1 + Math.sin(t * 13 + w) * .1, rot: Math.sin(t * 6 + w * 2) * .08 }); }
}
function drawJobTop() { // chỉ đường khi mục tiêu ở xa
  const q = W.job, p = W.p; if (!q || q.end) return; if (SCENES[q.k]) return SCENES[q.k].top?.(q);
  if (q.k === 'cargo') { const o = cartAt(q); if (hyp(o.x - p.x, o.y - p.y) > JOB_NEAR) wayTo(o.x, o.y); }
  else if (q.k === 'fire') { if (hyp(q.x - p.x, q.y - p.y) > FIRE_R + 20) wayTo(q.x, q.y, '#ffb01e'); }
  else if (q.k === 'nests') { let b = null, bd = 1e9; for (const e of W.foes) if (e.id === 'nest0' && !e.dead) { const d = hyp(e.x - p.x, e.y - p.y); if (d < bd) { bd = d; b = e; } } if (b && bd > 230) wayTo(b.x, b.y); for (const e of W.foes) if (e.id === 'nest0' && !e.dead && e.hp < e.hp0) { cx.fillStyle = INK; cx.fillRect(e.x - 34, e.y - 58, 68, 10); cx.fillStyle = '#e03a34'; cx.fillRect(e.x - 32, e.y - 56, 64 * clamp(e.hp / e.hp0, 0, 1), 6); } }
}

/* ---------- hình ---------- */
FOES.nest0 = { name: 'Nest', s: 'Something keeps climbing out', hp: 150, spd: 0, dmg: 0, r: 34, size: 92, cash: 5, elite: 1, still: 1 };
BEAST.nest0 = { w: 78, h: 72, foot: 66, draw(p, o) { // ổ to bằng cành cây, trứng đốm có mắt thò ra
  const s = SW[o.f]; p.fill('#5a3a24', C(3, 44, 14, 36, 64, 36, 75, 44, 70, 62, 54, 69, 24, 69, 8, 62));
  for (const [x, y, c, e] of [[24, 28 + s, '#8fd0b0', 0], [54, 29 - s, '#e8b0c8', 1], [39, 21 + (o.a ? -4 : s), '#f6e6b8', 2]]) { p.fill(c, C(x, y - 15, x + 11, y - 2, x + 11, y + 10, x, y + 17, x - 11, y + 10, x - 11, y - 2), { soft: 1 }); p.dot('#7a5a4a', x - 6, y - 5, x - 5, y - 6, x + 6, y - 8, x - 3, y - 11); if (e === 2) { p.fill('#2a1a2a', P(x - 9, y, x - 5, y + 3, x - 1, y, x + 3, y + 3, x + 8, y, x + 8, y + 7, x - 9, y + 7)); p.row('#ffd23f', x - 6, y + 4, 3, 2).row('#ffd23f', x + 3, y + 4, 3, 2); } }
  p.fill('#8a5a34', C(1, 46, 10, 40, 24, 46, 39, 42, 54, 46, 68, 40, 77, 46, 72, 61, 56, 68, 22, 68, 6, 61)); for (const [a, b, c, d] of [[8, 48, 34, 60], [30, 46, 58, 62], [52, 46, 72, 56], [16, 62, 42, 50], [44, 64, 70, 50]]) p.fill('#b07a46', P(a, b, a + 2, b - 2, c + 2, d, c, d + 3)); p.fill('#5fa04a', C(66, 38, 74, 30, 77, 36, 70, 42)); p.fill('#5fa04a', C(12, 40, 3, 33, 1, 39, 7, 44));
} };
Object.assign(ART, {
  cargo: [['#8a5a30', rr(-34, 6, 68, 24, 5), 7], ['#b9834a', 'M-30 10H30V16H-30Z', 0], ['#c8483a', 'M-26 6V-14Q-26 -32 0 -32Q26 -32 26 -14V6Z', 7], ['#e8705a', 'M-20 -14Q-18 -26 -2 -26L-6 6H-20Z', 0], ['#f7c64a', 'M-28 -6H28V4H-28Z', 5], ['#f7c64a', rr(-7, -12, 14, 18, 3), 5], [INK, el(0, -4, 2.6), 0], ['#ffe9a8', 'M-24 -4H-12V-2H-24ZM10 -4H22V-2H10Z', 0]],
  cwheel: [['#6b4426', el(0, 0, 40), 8], ['#c89a5a', el(0, 0, 26), 5], [N, 'M0 -36V36M-36 0H36M-25 -25L25 25M25 -25L-25 25', 7, '#6b4426'], ['#f7c64a', el(0, 0, 9), 5]],
  goal: [['#8a5a30', 'M-44 44V-26H-34V44ZM34 44V-26H44V44Z', 5], ['#c8483a', 'M-50 -28Q0 -44 50 -28V-16Q0 -32 -50 -16Z', 6], ['#f7c64a', 'M-50 -18Q0 -34 50 -18V-13Q0 -28 -50 -13Z', 0], ['#ffd23f', el(-26, -6, 6, 8), 4], ['#ffd23f', el(26, -6, 6, 8), 4], ['#fff8ea', 'M-10 -26H10V-6H-10Z', 4], [INK, 'M-10 -26H-3V-19H-10ZM4 -26H10V-19H4ZM-3 -19H4V-12H-3ZM-10 -12H-3V-6H-10ZM4 -12H10V-6H4Z', 0]],
  logs: [['#5a5560', el(-30, 16, 9, 7), 5], ['#6a6570', el(30, 16, 9, 7), 5], ['#5a5560', el(-14, 24, 9, 7), 5], ['#6a6570', el(14, 24, 9, 7), 5], ['#8a5630', 'M-34 -2L26 14L23 22L-37 6Z', 6], ['#a86c3c', 'M34 -2L-26 14L-23 22L37 6Z', 6], ['#f0c88a', el(-34, 2, 5, 6), 4], ['#f0c88a', el(34, 2, 5, 6), 4]],
  bonfire: [['#e8431e', 'M0 -48C8 -30 32 -20 28 6C26 24 10 28 0 28C-10 28 -28 24 -28 4C-28 -8 -18 -12 -16 -26C-8 -22 -4 -34 0 -48Z', 7], ['#ff9a1e', 'M2 -26C8 -14 20 -8 18 8C16 20 6 24 0 24C-8 24 -18 18 -17 6C-16 -4 -8 -6 -6 -14C-2 -12 0 -18 2 -26Z', 0], ['#ffe15a', 'M2 -6C6 2 11 6 9 14C7 21 2 22 0 22C-6 22 -10 18 -9 11C-8 5 -3 4 2 -6Z', 0], ['#8a5630', 'M-36 22L30 38L27 46L-39 30Z', 6], ['#a86c3c', 'M36 22L-30 38L-27 46L39 30Z', 6]],
  duel: [['#ff8a3a', el(0, 0, 46), 6], ['#ffb85a', el(0, 0, 34), 0], ['#ffe08a', el(0, 0, 21), 0], ['#4a3a4a', 'M-44 -22L4 14L-4 24L-46 -10Z', 6], ['#5a4a5a', 'M44 -22L-4 14L4 24L46 -10Z', 6], ['#8a5a30', 'M-2 12L18 40L6 46L-10 22Z', 6], ['#a8703c', 'M2 12L-18 40L-6 46L10 22Z', 6]],
  tumble: [['#b98a4a', el(0, 0, 40), 6], [N, 'M-30 -14Q0 10 30 -16M-34 8Q0 -20 34 8M-20 -30Q-8 0 -22 30M16 -34Q4 0 22 30M-30 22Q0 4 28 26M-6 -38Q26 -10 6 38', 5, '#7a5426'], [N, 'M-24 -22Q4 -6 28 -4M-14 34Q-2 6 -30 -2', 4, '#e0b870']],
  calmroad: [['#8fd0f0', el(0, 0, 46), 6], ['#ffe15a', el(16, -18, 10), 0], ['#5fa04a', 'M-45 10Q-20 -12 2 6Q24 -6 45 10Q38 44 0 46Q-38 44 -45 10Z', 0], ['#3f7a3a', 'M-45 10Q-20 -12 2 6Q-20 6 -40 24Z', 0], ['#e8c88a', 'M-2 6Q18 14 2 22Q-24 32 -6 46Q8 47 20 42Q4 34 18 24Q30 12 6 6Z', 0], ['#ff8fb0', el(-22, 26, 4), 0], ['#fff', el(28, 28, 4), 0], [N, el(0, 0, 46), 6]],
  i_gift: [['#e8483a', rr(-36, -12, 72, 54, 5), 7], ['#ff7a5a', rr(-42, -24, 84, 20, 4), 7], ['#ffd23f', 'M-8 -24H8V42H-8Z', 5], ['#ffd23f', 'M0 -24C-10 -48 -36 -44 -28 -28Q-20 -22 0 -24ZM0 -24C10 -48 36 -44 28 -28Q20 -22 0 -24Z', 6]],
  i_wait: [['#fff8ea', el(0, 0, 44), 7], ['#e8413a', 'M-7 -28H7L4 8H-4Z', 0], ['#e8413a', el(0, 22, 7), 0]],
});
HERO.m_fork = (p, o) => { // cột chỉ đường ba tấm bảng, một con quạ đội nón lá đậu trên đầu cột
  p.fill('#4f8a3a', C(8, 62, 16, 53, 26, 58, 32, 52, 42, 58, 50, 53, 58, 62)); p.fill('#6b4426', P(29, 14, 36, 14, 37, 61, 28, 61)); p.row('#8a5e38', 31, 20, 1, 38);
  p.fill('#c8894a', P(8, 24, 14, 19, 46, 20, 46, 29, 14, 29)); p.fill('#e0a860', P(20, 33, 52, 32, 58, 37, 52, 42, 20, 42)); p.fill('#c8894a', P(10, 49, 16, 44, 44, 45, 44, 53, 16, 54)); p.row('#5a3420', 20, 24, 12).row('#5a3420', 35, 24, 6); p.row('#5a3420', 25, 37, 8).row('#5a3420', 36, 37, 12); p.row('#5a3420', 21, 49, 16); for (const [x, y] of [[43, 22], [23, 35], [41, 47]]) p.dot('#fff0b8', x, y);
  p.fill('#7ab858', C(4, 62, 9, 55, 14, 62)); p.fill('#7ab858', C(48, 62, 54, 54, 60, 62)); p.dot('#ff8fb0', 12, 57, 51, 56).dot('#fff', 20, 59, 46, 59); p.dy = o.b;
  p.fill('#2a2440', C(24, 13, 26, 7, 33, 5, 40, 7, 42, 12, 47, 15, 38, 17, 27, 17)); p.fill('#3f3860', C(30, 10, 37, 10, 44, 15, 33, 15)); p.fill('#2a2440', E(27, 8, 5, 4.6)); p.dot('#ffffff', 26, 7).dot('#ffd23f', 27, 7); p.fill('#ffb01e', P(18, 9, 23, 7, 23, 11)); p.fill('#e8cc90', P(18, 5, 27, 0, 36, 5)); p.row('#b08a4a', 20, 5, 15);
};
ACH.push({ id: 'jobs', name: 'Odd Jobs', s: 'Finish 12 jobs at the crossroads', ic: 'cargo', need: 12, val: s => s.jobs, coin: 90 }, { id: 'jobk', name: 'Jack of All Roads', s: 'Finish all 4 kinds of road jobs', ic: 'm_fork', need: 4, val: s => Object.keys(s.jobk || {}).filter(k => JOBS[k]).length, coin: 120, gem: 5 });
