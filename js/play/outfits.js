// Trang phục: đổi màu áo quần, mỗi bộ có hạt bay riêng (lúc đi, lúc hạ quái, lúc ra sân, lúc tung tuyệt chiêu) và một tính năng nhỏ.
// Hạt là để ngắm, lúc nào cũng có. Tính năng (pk, s) thì Daily Tale và Tall Tales không tính, để ai cũng như ai.
const SKINS = [{ name: 'Classic', pk: 'Plain Clothes', s: 'No tricks, all talent', at: 0 }, { name: 'Remix', pk: 'Bass Drop', s: 'Every 30th kill drops a beat that knocks monsters back', fx: { sh: 'note', c: ['#ff6ad0', '#5ad8ff', '#ffe15a'], up: -46 }, at: 15 }, { name: 'Midnight', pk: 'After Hours', s: 'Run 12% faster when a wave is nearly over', fx: { sh: 'star', c: ['#8fe8ff', '#b8a8ff', '#ffffff'], up: -26 }, at: 40 }, { name: 'Golden', pk: 'Gilt Trip', s: 'Elites and minotaurs drop 3 more gems', fx: { sh: 'star', c: ['#fff2a8', '#ffd23f', '#ffffff'], up: -24 }, gold: 3 },
  // Quà trọn trang trong Book. Mỗi bộ một công thức màu: (h, s, l) của màu gốc ra màu mới
  { name: 'Mad Science', pk: 'Lab Accident', s: 'Every 20th kill splashes poison around', fx: { sh: 'bub', c: ['#8fe84a', '#c8ff6a', '#b06ae0'], up: -44 }, gift: 'mix', tint: (h, s, l) => s < .14 ? fromHsl(110, .22, .2 + l * .74) : h < 75 || h > 300 ? fromHsl(94, .78, .16 + l * .5) : fromHsl(284, .46, .16 + l * .5) },
  { name: 'Museum Piece', pk: 'Look, Don’t Touch', s: 'Getting hurt turns the 2 nearest monsters to stone', fx: { sh: 'dust', c: ['#e8dcc0', '#c8b890', '#fff8e4'], up: -10 }, gift: 'rel', tint: (h, s, l) => s > .72 && l > .45 && h > 35 && h < 60 ? fromHsl(42, .6, .3 + l * .4) : fromHsl(38, .1, .34 + l * .58) },
  { name: 'Full Metal', pk: 'Short Circuit', s: 'Getting hurt shocks everyone nearby', fx: { sh: 'spark', c: ['#8fe0ff', '#ffffff', '#ffd23f'], up: 30 }, gift: 'suit', tint: (h, s, l) => s > .6 && l > .4 && (h < 20 || h > 330) ? fromHsl(196, .85, .3 + l * .45) : fromHsl(214, .2, l < .3 ? .12 + l * .6 : l < .55 ? .24 + l * .6 : .42 + l * .56) },
  { name: 'Bubblegum', pk: 'Chew on This', s: 'A bubble pops every 8 seconds and slows monsters nearby', fx: { sh: 'gum', c: ['#ff8ac8', '#ffb8e0', '#7ae8d0'], up: -34 }, gift: 'stk', tint: (h, s, l) => s < .14 ? fromHsl(330, .5, .3 + l * .66) : h < 75 || h > 300 ? fromHsl(334, .82, .34 + l * .5) : fromHsl(168, .55, .3 + l * .5) },
  { name: 'Postcard', pk: 'Air Mail', s: 'Every 12 seconds all gems on the ground fly to you', fx: { sh: 'stamp', c: ['#ff8a5a', '#ffd23f', '#c86ad8'], up: -18 }, gift: 'rec', tint: (h, s, l) => fromHsl((292 + l * 118) % 360, l > .86 ? .7 : .72, .15 + l * .74) },
  { name: 'Incognito', pk: 'Nobody Here', s: 'Monsters chase your hat for the first 4 seconds of a wave', fx: { sh: 'puff', c: ['#4a4a58', '#6a6a7a', '#33333f'], up: -20 }, gift: 'sec', tint: (h, s, l) => s > .62 && l > .4 && l < .75 ? fromHsl(0, 0, .78) : fromHsl(240, .05, l > .8 ? .62 : .07 + l * .3) },
  { name: 'First Edition', pk: 'Opening Line', s: 'The first kill of every wave drops 3 more gems', fx: { sh: 'page', c: ['#fff4d6', '#ffe8b8', '#ffffff'], up: -22 }, gift: 'hero', tint: (h, s, l) => l < .32 ? fromHsl(24, .45, .1 + l * .5) : s > .55 && (h < 22 || h > 335) ? fromHsl(8, .62, .2 + l * .42) : fromHsl(40, .52, .46 + l * .46) },
  { name: 'Blueprint', pk: 'Under Construction', s: 'Draws a work zone every 12 seconds. Attack 20% faster inside', fx: { sh: 'plus', c: ['#8fd0ff', '#ffffff', '#5a9ae8'], up: -8 }, gift: 'gun', tint: (h, s, l) => l > .6 || s > .7 && l > .45 ? fromHsl(204, .75, .5 + l * .44) : fromHsl(216, .72, .16 + l * .5) },
  { name: 'Ghosted', pk: 'See Right Through', s: 'Stay untouchable twice as long after getting hurt', fx: { sh: 'wisp', c: ['#c8f8ff', '#e8ffff', '#a0e0f0'], up: -40 }, gift: 'npc', tint: (h, s, l) => fromHsl(188 + l * 30, .4, .4 + l * .56) },
  { name: 'Business Casual', pk: 'Direct Deposit', s: '+4 gems for every cleared wave', fx: { sh: 'bill', c: ['#7ad08a', '#a8e8b0', '#ffffff'], up: -14 }, gift: 'nem', tint: (h, s, l) => s > .6 && l > .4 && l < .72 ? fromHsl(356, .74, .24 + l * .4) : l > .68 ? fromHsl(212, .3, .5 + l * .47) : fromHsl(222, .24, .12 + l * .5) },
  { name: 'Best in Show', pk: 'Treats All Around', s: 'Your pet acts 25% faster, and every 25th kill drops a heart', fx: { sh: 'paw', c: ['#ffb870', '#ffe08a', '#ff8aa8'], up: -28 }, gift: 'pet', tint: (h, s, l) => s > .55 && l > .4 && (h < 35 || h > 320) ? fromHsl(342, .76, .28 + l * .44) : l > .72 ? fromHsl(38, .62, .48 + l * .44) : fromHsl(28, .48, .16 + l * .48) }];
const skinOpen = (id, i) => SKINS[i].gift ? giftGot(SKINS[i].gift) > 1 : SKINS[i].gold ? !!META.st.gold?.[id] : heroWaves(id) >= SKINS[i].at;
function skinNow(id) { try { const i = store.get().skin?.[id] || 0; return SKINS[i] && ownsHero(id) && skinOpen(id, i) ? i : 0; } catch { return 0; } }
const toHsl = ([r, g, b]) => { r /= 255; g /= 255; b /= 255; const a = Math.max(r, g, b), z = Math.min(r, g, b), d = a - z, l = (a + z) / 2; return [d ? 60 * (a === r ? ((g - b) / d + 6) % 6 : a === g ? (b - r) / d + 2 : (r - g) / d + 4) : 0, d ? d / (1 - Math.abs(2 * l - 1)) : 0, l]; };
const fromHsl = (h, s, l) => { const f = n => { const k = (n + h / 30) % 12, v = l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1)); return Math.round(255 * clamp(v, 0, 1)).toString(16).padStart(2, '0'); }; return '#' + f(0) + f(8) + f(4); };
const tintMemo = {};
function tintOf(id, i) {
  if (!i) return null; const [H, S0, L] = toHsl(h2r(SKIN[id]));
  return c => tintMemo[id + i + c] ||= (() => {
    const [h, s, l] = toHsl(h2r(c)), dh = Math.abs((h - H + 540) % 360 - 180); if (dh < 9 && Math.abs(l - L) < .2 && Math.abs(s - S0) < .3) return c; if (h > 12 && h < 34 && l > .68 && s > .35) return c; // da thì giữ nguyên
    if (SKINS[i].tint) return SKINS[i].tint(h, s, l); if (i === 1) return s < .12 ? c : fromHsl((h + 155) % 360, s, l);
    if (i === 2) return s > .55 && l > .5 ? fromHsl(186, .8, .66) : l > .8 ? fromHsl(228, .35, .78) : fromHsl(236 + (h % 60) * .5, .34, .13 + l * .42);
    return l < .2 ? fromHsl(28, .5, .2) : fromHsl(38 + l * 14, .88, .26 + l * .56);
  })();
}
function skinChanged(id) { for (const box of [heroCache, urls]) for (const k in box) if (k.startsWith(id)) delete box[k]; for (const k in cache) if (k.startsWith(id)) unshelve(k); }
const skinURL = (id, i) => urls[id + 'skin' + i] ||= heroPix(`${id}@@${i}`).toDataURL();

/* ---------- hạt: một chỗ vẽ, dùng chung cho sân đánh, màn chọn tướng và khung xem thử ---------- */
function bit(g, sh, c, x, y, r) { // vẽ bằng ô vuông là chính: nhẹ và hợp hình pixel
  const u = r * .5; g.fillStyle = c;
  if (sh === 'note') { g.fillRect(x - r, y + u * .4, r * 1.1, r * .85); g.fillRect(x - u * .1, y - r * 1.3, u * .6, r * 2); g.fillRect(x, y - r * 1.3, r, u * .8); }
  else if (sh === 'star') { g.fillRect(x - r, y - u * .4, r * 2, u * .8); g.fillRect(x - u * .4, y - r, u * .8, r * 2); g.fillRect(x - u, y - u, u * 2, u * 2); }
  else if (sh === 'bub' || sh === 'gum') { g.beginPath(); g.arc(x, y, r, 0, TAU); if (sh === 'gum') g.fill(); else { g.strokeStyle = c; g.lineWidth = Math.max(1, r * .4); g.stroke(); } g.fillStyle = '#ffffff'; g.fillRect(x - u, y - u, u * .7, u * .7); }
  else if (sh === 'spark') { g.fillRect(x - u * .3, y - r * 1.4, u * .8, r * 1.4); g.fillRect(x - u, y - u * .4, r * 1.2, u * .8); g.fillRect(x + u * .1, y, u * .8, r * 1.4); }
  else if (sh === 'stamp') { g.fillStyle = '#fff8ea'; g.fillRect(x - r, y - r * 1.2, r * 2, r * 2.4); g.fillStyle = c; g.fillRect(x - u * 1.3, y - r * .85, u * 2.6, r * 1.7); }
  else if (sh === 'page') { g.fillRect(x - r, y - r * 1.2, r * 2, r * 2.4); g.fillStyle = '#a8865a'; for (const k of [-.6, 0, .6]) g.fillRect(x - u * 1.3, y + r * k, k > 0 ? u * 1.6 : u * 2.6, Math.max(1, r * .25)); }
  else if (sh === 'plus') { g.fillRect(x - r * 1.2, y - r * .18, r * 2.4, r * .36); g.fillRect(x - r * .18, y - r * 1.2, r * .36, r * 2.4); }
  else if (sh === 'bill') { g.fillRect(x - r * 1.5, y - r * .8, r * 3, r * 1.6); g.fillStyle = '#23683c'; g.fillRect(x - u * .7, y - u * .8, u * 1.4, u * 1.6); }
  else if (sh === 'paw') { g.fillRect(x - r * .75, y - u * .1, r * 1.5, r * .95); for (const [dx, dy] of [[-.85, -.6], [0, -.95], [.85, -.6]]) g.fillRect(x + dx * r - u * .4, y + dy * r - u * .4, u * .85, u * .85); }
  else if (sh === 'puff' || sh === 'wisp') { g.beginPath(); g.arc(x, y, r * 1.5, 0, TAU); g.fill(); }
  else g.fillRect(x - u, y - u, r, r);
}
const BITMAX = 170; // sân đang đông hiệu ứng thì thôi rắc hạt
const bitAt = (q, x, y, vx, vy, r, t) => W.fx.push({ k: 'bit', sh: q.sh, x, y, vx, vy, r, c: pick(q.c), t, T: t });
function bitBurst(n, x, y, v, r = 5) { const q = W.fitQ; if (!q || calm || G.manual || W.fx.length > BITMAX) return; const a0 = rnd(TAU); for (let i = 0; i < n; i++) { const a = a0 + (i + rnd(.5)) / n * TAU, l = v * rnd(.65, 1); bitAt(q, x, y, Math.cos(a) * l, Math.sin(a) * l + q.up, r * rnd(.75, 1.1), rnd(.4, .65)); } }
function drawBit(f, q) { cx.globalAlpha = Math.min(1, (1 - q) * 2.4) * (f.sh === 'wisp' ? .45 : f.sh === 'puff' ? .6 : 1); bit(cx, f.sh, f.c, f.x, f.y, f.r * (f.sh === 'puff' || f.sh === 'wisp' ? .6 + q * .8 : 1)); cx.globalAlpha = 1; }
// Hạt tính thẳng từ đồng hồ, không cần nhớ gì: khung xem thử thì bay lùi ra sau (back), màn chọn tướng thì bay quanh người
function bitLoop(g, i, x, y, t, k, back = 0) {
  const q = SKINS[i].fx; if (!q) return; const n = back ? 9 : 7;
  for (let j = 0; j < n; j++) { const u = calm ? hsh(j) : (t * (.42 + hsh(j) * .2) + hsh(j * 3 + 1)) % 1, a = back ? x - 6 * k - u * back : x + (hsh(j * 7) - .5) * 44 * k, b = back ? y - (8 + hsh(j * 5) * 40) * k + q.up * u * k * .5 : y - (hsh(j * 5) * 34 + 6) * k + q.up * u * k * .55; g.globalAlpha = Math.sin(u * Math.PI) * (q.sh === 'wisp' ? .45 : q.sh === 'puff' ? .55 : .95); bit(g, q.sh, q.c[j % 3], Math.round(a), Math.round(b), (1.7 + hsh(j * 11)) * k); } g.globalAlpha = 1;
}

/* ---------- trong trận: W.fit là bộ đang mặc, W.fp là tính năng đang chạy (0 là tắt), W.fs là số đếm, lưu theo trận ---------- */
const FITZ = 78;
function fitOn(run) { W.fit = run.vil ? 0 : skinNow(run.char); W.fitQ = SKINS[W.fit].fx; W.fp = campOn(run) ? W.fit : 0; W.fs = { n: 0, t: 0 }; }
const fitIs = n => W.fp > 0 && SKINS[W.fp].name === n;
function fitIn(fresh) { if (!fresh || G.run.room) return; bitBurst(16, W.p.x, W.p.y - 4, 230, 8.5); if (fitIs('Incognito')) { const p = W.p; W.fs.hat = { x: p.x, y: p.y, t: 4 }; } }
const lateNow = () => W.boss ? W.foes.some(e => e.f.boss && !e.dead && e.hp < e.hp0 / 2) : W.t < 10;
const fitPace = () => W.fp && fitIs('Midnight') && lateNow() ? 1.12 : 1, fitBeat = () => W.fs?.z && hyp(W.p.x - W.fs.z.x, W.p.y - W.fs.z.y) < FITZ ? 1.2 : 1;
const hatted = e => W.fs?.hat && !e.f.boss && !e.f.elite && !e.f.champ && !e.f.prize && !e.f.vip && !e.f.steal && !e.f.egg ? W.fs.hat : null;
const fitGems = (x, y, n) => { for (let i = 0; i < n; i++) W.drops.push({ id: 'ngoc', x, y, v: 1, vx: rnd(-150, 150), vy: rnd(-150, 150), t: 0 }); };
function fitKill(e) {
  bitBurst(e.f.boss ? 18 : e.f.elite ? 9 : 3, e.x, e.y - 6, e.f.elite || e.f.boss ? 230 : 130, e.f.elite || e.f.boss ? 9 : 6.5); if (!W.fp || W.over || e.f.boss) return; const q = W.fs, n = ++q.n;
  if (fitIs('Golden')) { if (e.f.elite || e.f.champ) fitGems(e.x, e.y, 3); }
  else if (fitIs('First Edition')) { if (n === 1) { fitGems(e.x, e.y, 3); say(e.x, e.y - 40, 'Page one!', '#fff4d6', 1); } }
  else if (fitIs('Remix')) { if (n % 30 === 0) { const p = W.p; ring(p.x, p.y, 190, '#ff6ad0', .4); ring(p.x, p.y, 130, '#5ad8ff', .3); say(p.x, p.y - 62, 'Drop!', '#ffb0e8', 1); bitBurst(14, p.x, p.y, 260, 6); jolt(5); if (!G.manual) { tone(150, 46, .34, 'sine', .16); noise(200, 90, .2, .2, .8); } for (const o of foesIn(190)) { const a = Math.atan2(o.y - p.y, o.x - p.x); hurtFoe(o, 14 * ultD(), Math.cos(a) * 520, Math.sin(a) * 520, {}); } } }
  else if (fitIs('Mad Science')) { if (n % 20 === 0) { ring(e.x, e.y, 105, '#8fe84a', .35); puff(e.x, e.y, '#8fe84a', 12); if (!quiet('lab', .2)) noise(700, 260, .3, .16, 1.4); for (const o of foesIn(105, e.x, e.y)) { afflict(o, 'poison', 12 * ultD()); afflict(o, 'poison', 12 * ultD()); } } }
  else if (fitIs('Best in Show')) { if (n % 25 === 0) { W.drops.push({ id: 'timmau', x: e.x, y: e.y, v: CFG.heartHp, vx: rnd(-40, 40), vy: -40, t: 0 }); bitBurst(8, e.x, e.y, 180, 5.5); } }
}
function fitHurt() { // vừa mất máu
  const p = W.p, q = W.fs; if (!W.fp || W.over || p.hp <= 0) return;
  if (fitIs('Ghosted')) p.inv += .5;
  else if (fitIs('Full Metal')) { ring(p.x, p.y, 130, '#8fe0ff', .3); bitBurst(8, p.x, p.y, 220); for (const e of foesIn(130)) { hurtFoe(e, 10 * ultD(), 0, 0, { dot: 1, c: '#8fe0ff' }); if (!e.dead) afflict(e, 'shock'); } }
  else if (fitIs('Museum Piece') && !(q.t > 0)) { q.t = 5; for (const e of foesIn(240).filter(e => !e.f.boss && !e.f.elite && !e.f.champ).slice(0, 2)) { e.ice = Math.max(e.ice, 2.2); e.stone = 1; e.star = 0; e.st = 0; puff(e.x, e.y, '#e8dcc0', 9); } }
}
function stepSkin(dt) {
  const p = W.p, q = W.fs, f = W.fitQ; if (!q || W.over) return;
  if (W.fp) {
    if (q.t > 0) q.t -= dt; if (q.hat && (q.hat.t -= dt) <= 0) { puff(q.hat.x, q.hat.y, '#4a4a58', 8); q.hat = null; } if (q.z && (q.z.t -= dt) <= 0) q.z = null;
    if (!(q.t > 0)) {
      if (fitIs('Bubblegum')) { const L = foesIn(150); q.t = L.length ? 8 : .3; if (L.length) { ring(p.x, p.y, 150, '#ff8ac8', .35); bitBurst(12, p.x, p.y, 240, 6); if (!quiet('gum', .2)) tone(260, 820, .1, 'square', .04); for (const e of L) { afflict(e, 'slow'); e.slow = Math.max(e.slow || 0, 3); } } }
      else if (fitIs('Postcard')) { const L = W.drops.filter(o => o.id === 'ngoc' && !o.pull); q.t = L.length > 2 ? 12 : .5; if (L.length > 2) { for (const o of L) o.pull = true; say(p.x, p.y - 62, 'Mail!', '#ffd8a0', 1); bitBurst(8, p.x, p.y, 180); } }
      else if (fitIs('Blueprint') && W.time > 1) { q.t = 12; q.z = { x: Math.round(p.x), y: Math.round(p.y + 12), t: 5 }; bitBurst(8, p.x, p.y, 160); if (!quiet('plan', .3)) tone(900, 1300, .08, 'square', .03); }
    }
  }
  if (!f || calm || G.manual || G.run.vil || (W.glint = (W.glint || 0) - dt) > 0 || W.fx.length > BITMAX) return; W.glint = p.moving ? .1 : .34;
  bitAt(f, p.x - (p.moving ? p.face * 12 : 0) + rnd(-14, 14), p.y + rnd(-22, 24), p.moving ? -p.face * 20 : 0, f.up, rnd(4.6, 6.8), .65);
}
function fitPay(run) { if (!fitIs('Business Casual')) return 0; run.cash += 4; return 4; }
function drawFitLow() { // khu công trường và cái mũ mồi
  const q = W.fs; if (!q) return; const z = q.z, h = q.hat;
  if (z) { const a = Math.min(1, z.t * 2, (5 - z.t) * 5 + .2), n = FITZ; cx.save(); cx.globalAlpha = a * .2; cx.fillStyle = '#2a62c8'; cx.beginPath(); cx.arc(z.x, z.y, n, 0, TAU); cx.fill(); cx.globalAlpha = a * .85; cx.strokeStyle = '#bfe0ff'; cx.lineWidth = 3; cx.setLineDash([12, 9]); cx.lineDashOffset = calm ? 0 : -W.time * 22; cx.stroke(); cx.setLineDash([]); cx.lineWidth = 1.5; cx.globalAlpha = a * .4; cx.beginPath(); for (let i = -2; i <= 2; i++) { const d = i * 26, l = Math.sqrt(n * n - d * d); cx.moveTo(z.x + d, z.y - l); cx.lineTo(z.x + d, z.y + l); cx.moveTo(z.x - l, z.y + d); cx.lineTo(z.x + l, z.y + d); } cx.stroke(); cx.restore(); }
  if (h) { shadow(h.x, h.y + 26, 18); put('fithat', 58, h.x, h.y + 4 - (calm ? 0 : Math.abs(Math.sin(W.time * 6)) * 3), { rot: calm ? 0 : Math.sin(W.time * 5) * .08, a: Math.min(1, h.t * 3) }); }
}
Object.assign(ART, { // mũ phớt đội trên cái áo khoác không người
  fithat: [['#3a3a48', 'M-22 -8L-32 6L-30 40H30L32 6L22 -8L0 2Z', 7], ['#55556a', 'M-20 -4L-14 38H-4V2ZM20 -4L14 38H4V2Z', 0], ['#c8c8d8', 'M-8 -4L0 12L8 -4L0 2Z', 4], ['#26262f', 'M-40 -14C-24 -24 24 -24 40 -14C24 -4 -24 -4 -40 -14Z', 6], ['#33333f', 'M-22 -18L-18 -42C-10 -50 -4 -42 0 -42C4 -42 10 -50 18 -42L22 -18C10 -12 -10 -12 -22 -18Z', 7], ['#ffd23f', 'M-21 -24C-10 -18 10 -18 21 -24L22 -18C10 -12 -10 -12 -22 -18Z', 0]],
});

/* ---------- bảng chọn: khung xem thử ở trên, bấm bộ nào thì khung chạy bộ đó, khoá cũng xem được ---------- */
let fitSee = 0, fitRaf = 0;
function openFits() { fitSee = skinNow(chosen); openPets(drawFits); }
const fitLock = (id, i) => { const q = SKINS[i]; return `${ic(q.gift ? 'book' : 'i_lock')}${q.gift ? BOOK[q.gift][0] : q.gold ? `Win Danger ${q.gold}` : `${Math.min(heroWaves(id), q.at)}/${q.at} waves`}`; };
const fitSay = id => { const q = SKINS[fitSee], on = ownsHero(id) && skinOpen(id, fitSee); return `<h3>${q.name}</h3><p><b>${q.pk}</b>${q.s}</p>${on ? '' : `<span class="need">${fitLock(id, fitSee)}</span>`}`; };
function drawFits() {
  const id = chosen, now = skinNow(id);
  $('pets').innerHTML = `<div class="card fits"><button class="x" data-act="unpets" aria-label="Close">${XX}</button><h2>Outfits</h2><div class="fitv"><canvas id="fitc" width="110" height="72" aria-hidden="true"></canvas><div aria-live="polite">${fitSay(id)}</div></div><div class="fitl">${SKINS.map((q, i) => { const on = ownsHero(id) && skinOpen(id, i); return `<button data-fit="${i}" aria-pressed="${i === now}" class="${on ? '' : 'shut'}${i === fitSee ? ' see' : ''}" title="${q.s}"><img src="${skinURL(nightKey(id), i)}" alt=""><b>${q.name}</b>${on ? i === now ? ic('i_check', 'Wearing') : '' : `<span>${fitLock(id, i)}</span>`}</button>`; }).join('')}</div></div>`;
  cancelAnimationFrame(fitRaf);
  fitLast = -Infinity;
  fitRaf = requestAnimationFrame(fitFrame);
}
let fitLast = 0;
function fitFrame(now) { // tướng đi bộ tại chỗ, hạt bay lùi; cứ 2,4 giây nổ một chùm như lúc hạ quái. Tắt bảng thì tự dừng
  const c = $('fitc'); if (!c || $('pets').hidden) { fitRaf = 0; return; } fitRaf = requestAnimationFrame(fitFrame); if (now - fitLast < 32 && now > fitLast) return; fitLast = now;
  const g = c.getContext('2d'), t = calm ? 0 : now / 1000, i = fitSee, q = SKINS[i].fx, key = nightKey(chosen), step = calm ? '' : 'w' + Math.floor(t * 8) % 4; g.imageSmoothingEnabled = false; g.clearRect(0, 0, 110, 72);
  g.fillStyle = '#6fa088'; g.fillRect(0, 58, 110, 14); g.fillStyle = '#00000026'; for (let j = 0; j < 5; j++) g.fillRect(Math.round((j * 28 - t * 40) % 140 + 140) % 140 - 14, 62 + j % 2 * 5, 11, 1); g.beginPath(); g.ellipse(58, 66, 15, 3, 0, 0, TAU); g.fill();
  bitLoop(g, i, 58, 66, t, 1.25, 60); const im = heroPix(`${key}@${step}@${i}`); g.drawImage(im, Math.round(58 - im.width / 2), 5 - (step === 'w1' || step === 'w3' ? 1 : 0));
  if (q && !calm) { const u = t % 2.4 / .6; if (u < 1) for (let j = 0; j < 6; j++) { const a = j / 6 * TAU + .4; g.globalAlpha = 1 - u * u; bit(g, q.sh, q.c[j % 3], Math.round(94 + Math.cos(a) * 15 * u), Math.round(36 + Math.sin(a) * 17 * u + q.up * u * .2), 2.6); } g.globalAlpha = 1; }
}
function takeFit(i) { // bấm bộ đang khoá thì chỉ xem thử
  const id = chosen; fitSee = i; if (ownsHero(id) && skinOpen(id, i) && i !== skinNow(id)) { store.set({ skin: { ...store.get().skin, [id]: i } }); skinChanged(id); S.buy(); setStage('pick', id); } else sfx(520, 660, .06, 'triangle', .05); const L = $('pets').querySelector('.fitl'), y = L.scrollTop; drawFits(); $('pets').querySelector('.fitl').scrollTop = y; $('pets').querySelector(`[data-fit="${i}"]`).focus({ preventScroll: true });
}
// Ô trang phục trong shop và bảng tạm dừng, chỉ hiện khi tính năng đang chạy
const fitOf = r => r.vil || !campOn(r) ? 0 : skinNow(r.char);
const fitTile = r => { const i = fitOf(r); return i ? `<button class="it fitt" data-k="fit" data-info="fit:0" aria-label="${SKINS[i].name}"><img src="${skinURL(lookOf(r), i)}" alt=""></button>` : ''; };
function fitInfo(r) { const i = fitOf(r), q = SKINS[i]; return `<img src="${skinURL(lookOf(r), i)}" alt=""><h2>${q.name}</h2><p><b>${q.pk}.</b> ${q.s}</p>`; }
