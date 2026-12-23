// Miếu nhỏ: có wave mọc lên một cái miếu, treo sẵn hình điều ước. Đứng trong vòng đủ lâu thì được cộng chỉ số tới hết ván.
const WISHES = [['dmg', .05, 'i_dmg'], ['hp', 6, 'timmau'], ['as', .05, 'i_as'], ['armor', 1, 'i_armor'], ['crit', .04, 'i_crit'], ['spd', .04, 'hia'], ['regen', .12, 'i_regen']];
const PRAY_T = 4.5, PRAY_LIFE = 20, PRAY_R = 88;
const wishText = q => { const [k, v] = WISHES[q.w]; return `+${STAT[k][2] === '%' ? Math.round(v * 100) + '%' : v} ${STAT[k][1]}`; };
const shrineBusy = (x, y) => { const m = MAPS[G.run.map]; return (m.gates ? GATES : m.shroom ? SHROOMS : []).some(g => hyp(g.x - x, g.y - y) < 135); }; // đừng mọc đè lên cổng hay nấm bật
function raiseShrine() {
  const p = W.p; let q; for (let i = 0; i < 16 && !q; i++) { const a = rnd(TAU), l = rnd(250, 350), x = p.x + Math.cos(a) * l, y = p.y + Math.sin(a) * l; if (hyp(x, y) < R - 130 && !shrineBusy(x, y)) q = { x, y }; } if (!q) return;
  W.shrine = { ...q, w: Math.floor(Math.random() * WISHES.length), t: PRAY_LIFE, got: 0, in: .5 }; toast('A shrine!'); if (!G.manual) [659, 784, 988].forEach((f, i) => tone(f, f, .3, 'sine', .06, i * .12));
}
function stepShrine(dt) {
  if (W.boss || W.over) { W.shrine = null; return; } const run = G.run, wave = run.wave, p = W.p;
  if (!W.shrineN && wave >= 1 && !isElite(wave) && (W.shrineAt ??= Math.random() < .5 ? rnd(5, 12) : 999) < W.time && W.t > PRAY_T + 4) { W.shrineN = 1; raiseShrine(); }
  const q = W.shrine; if (!q) return; q.in = Math.max(0, q.in - dt); if (q.in) return; const near = hyp(q.x - p.x, q.y - p.y) < PRAY_R;
  if (near) { q.got += dt; if ((q.beep = (q.beep || 0) - dt) <= 0) { q.beep = .5; if (!quiet('pray', .1)) tone(520 + q.got / PRAY_T * 520, 520 + q.got / PRAY_T * 520, .12, 'sine', .05); puff(q.x + rnd(-20, 20), q.y - 20, '#ffe9a8', 2); } } else q.t -= dt;
  if (q.got >= PRAY_T) {
    const [k, v] = WISHES[q.w], hp0 = W.s.hp; run.boon ||= {}; run.boon[k] = Math.round(((run.boon[k] || 0) + v) * 1000) / 1000; W.s = stats(run); if (W.s.hp > hp0) p.hp += W.s.hp - hp0; W.shrine = null; tally('shrines'); act(p, 'grow', .5); jolt(5); ring(q.x, q.y, 190, '#ffd23f', .5); puff(q.x, q.y - 10, '#fff2a8', 16); toast(wishText(q)); S.up();
    for (const e of foesIn(190, q.x, q.y)) shove(e, 14, 420); return;
  }
  if (q.t <= 0) { puff(q.x, q.y, '#c8c4d8', 12); W.shrine = null; }
}
function drawShrine() { // phần nằm dưới đất: vòng tròn và phần đã đứng được
  const q = W.shrine; if (!q) return; const b = q.in ? 1 - q.in / .5 : 1, on = hyp(q.x - W.p.x, q.y - W.p.y) < PRAY_R, late = q.t < 5 && !on; cx.save(); cx.translate(q.x, q.y); cx.scale(1, .8); cx.globalAlpha = .2 + (on ? .12 : 0); cx.fillStyle = '#ffd23f'; cx.beginPath(); cx.arc(0, 0, PRAY_R * b, 0, TAU); cx.fill(); cx.globalAlpha = 1; cx.lineWidth = 9; cx.strokeStyle = INK; cx.beginPath(); cx.arc(0, 0, PRAY_R * b, 0, TAU); cx.stroke(); cx.lineWidth = 5; cx.strokeStyle = late && Math.floor(q.t * 5) % 2 ? '#ff5a3c' : '#fff3da'; cx.stroke(); if (q.got > 0) { cx.lineWidth = 9; cx.strokeStyle = '#ffb01e'; cx.beginPath(); cx.arc(0, 0, PRAY_R, -TAU / 4, -TAU / 4 + TAU * clamp(q.got / PRAY_T, 0, 1)); cx.stroke(); } cx.restore();
  shadow(q.x, q.y + 26, 30 * b); put('shrine', 78, q.x, q.y - 10 - (1 - b) * 60, { a: b }); 
}
function drawWish() { // phần nổi: hình điều ước, mũi tên chỉ đường khi ở xa
  const q = W.shrine; if (!q || q.in) return; const p = W.p, u = calm ? 0 : Math.sin(W.time * 4) * 3, dx = q.x - p.x, dy = q.y - p.y, d = hyp(dx, dy); cx.fillStyle = INK; cx.beginPath(); cx.arc(q.x, q.y - 66 + u, 19, 0, TAU); cx.fill(); cx.fillStyle = '#fff3da'; cx.beginPath(); cx.arc(q.x, q.y - 66 + u, 16, 0, TAU); cx.fill(); put(WISHES[q.w][2], 24, q.x, q.y - 66 + u); if (d < 210) return;
  cx.save(); cx.translate(p.x + dx / d * 74, p.y + dy / d * 74); cx.rotate(Math.atan2(dy, dx)); cx.beginPath(); cx.moveTo(15, 0); cx.lineTo(-9, -12); cx.lineTo(-3, 0); cx.lineTo(-9, 12); cx.closePath(); cx.lineJoin = 'round'; cx.lineWidth = 6; cx.strokeStyle = INK; cx.stroke(); cx.fillStyle = '#ffe9a8'; cx.fill(); cx.restore();
}
ART.shrine = [['#9a948c', 'M-36 30H36V46H-36Z', 6], ['#c8c2b8', 'M-32 32H32V37H-32Z', 0], ['#e8c890', 'M-26 -8H26V30H-26Z', 6], ['#8a2a22', 'M-22 -6H-14V30H-22ZM14 -6H22V30H14Z', 0], ['#3a1f2a', 'M-11 30V6Q-11 -4 0 -4Q11 -4 11 6V30Z', 4], ['#ffd23f', el(0, 14, 6, 7), 0], ['#fff6c8', el(0, 12, 3), 0], ['#d8382a', 'M-48 -8Q-40 -14 -30 -30H30Q40 -14 48 -8Q46 0 38 -4H-38Q-46 0 -48 -8Z', 7], ['#f07a4a', 'M-34 -14Q-26 -20 -22 -28H-6L-10 -14Z', 0], ['#ffc93a', 'M-32 -36H32V-28H-32Z', 5], ['#ffc93a', el(0, -42, 5), 4], ['#7ad06a', 'M-36 -40Q-28 -40 -28 -34H-34ZM36 -40Q28 -40 28 -34H34Z', 3], ['#c8482a', 'M-30 38H-27V24H-30ZM27 38H30V24H27Z', 0]];
