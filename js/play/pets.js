// Thú cưng: đi theo giúp một việc nhỏ. Mở bằng xu, chọn ở màn chọn tướng. Daily Tale thì không mang theo.
const PETS = {
  cat: { name: 'Fat Cat', s: 'Fetches gems for you', from: 'Japan', price: 100 },
  calf: { name: 'Buffalo Calf', s: 'Charges and knocks monsters away', from: 'Vietnam', price: 180 },
  raven: { name: 'Odd Raven', s: 'Marks a big monster: it takes 25% more', from: 'Norway', price: 220 },
  chick: { name: 'Phoenix Chick', s: 'Heals 1 HP every 7 seconds', from: 'China', price: 260 },
  drake: { name: 'Baby Dragon', s: 'Breathes fire at monsters', from: 'Wales', price: 350 },
};
const petOwned = id => PETS[id].gift ? giftGot(PETS[id].gift) > 1 : !!META.own['pet_' + id], // con có gift là quà trọn trang trong Book, không bán
  petNow = () => { const id = store.get().pet; return PETS[id] && petOwned(id) ? id : ''; };
function buyPet(id) { if (petOwned(id) || PETS[id].gift || coins() < PETS[id].price) return false; META.own['pet_' + id] = 1; saveMeta(); return true; }
Object.assign(BEAST, {
  pet_cat: { w: 44, h: 46, foot: 42, draw(p, o) { // mèo thần tài vẫy tay
    p.dx = 3; p.dy = 5;
    const s = SW[o.f], W = '#fff8ec', R = '#e0402e'; p.dy = 5 + -(o.f % 2); p.fill(W, C(7, 30, 1, 27, 1, 18, 5, 17, 6, 23, 11, 27)); p.dot('#ff9a4a', 2, 19, 3, 18, 2, 22); p.fill(W, C(9, 24, 20, 20, 29, 24, 30, 36, 8, 36)); p.dy = 5 + 0; p.fill(W, E(13 + s, 36, 4, 2.4)); p.fill(W, E(25 - s, 36, 4, 2.4)); p.dy = 5 + -(o.f % 2);
    p.fill(W, P(8, 13, 9, 1, 17, 8)); p.fill(W, P(23, 8, 31, 1, 32, 13)); p.dot('#ff9ab0', 11, 5, 11, 6, 12, 7, 29, 5, 29, 6, 28, 7); p.fill(W, C(7, 16, 11, 7, 20, 5, 30, 7, 33, 16, 29, 24, 20, 26, 11, 24), { soft: 1 }); p.fill('#ff9a4a', C(22, 6, 30, 7, 32, 14, 25, 12), { line: 0 }); p.map(13, 14, { k: '#2a1a28' }, ['.k.....k.', 'k.k...k.k', '.........', '....k....', '...k.k...']); p.dot('#ff9ab0', 10, 18, 11, 18, 29, 18, 30, 18); p.row(R, 11, 24, 19, 3); p.fill('#ffd23f', E(20, 27.5, 3.4)); p.dot('#8a5a10', 20, 28);
    const y = o.a ? -3 : [0, -2, -4, -2][o.f]; p.fill(W, C(30, 25, 33, 16 + y, 38, 13 + y, 39, 18 + y, 34, 28)); p.dot('#ff9ab0', 36, 16 + y, 37, 16 + y); p.dy = 5 + 0; } },
  pet_calf: { w: 52, h: 46, foot: 42, draw(p, o) { // nghé con
    p.dx = 3; p.dy = 5;
    const r = [[-3, 3], [0, 0], [3, -3], [0, 0]][o.f], K = '#6a6478', D = '#4a4458'; for (const [x, k] of [[12, r[1]], [27, r[0]]]) p.fill(D, C(x, 25, x + 6, 25, x + 5 + k, 34, x + 6 + k, 37, x + k, 37)); p.dy = 5 + -(o.f % 2); p.fill(D, C(7, 18, 3, 24, 4, 30, 1, 30, 1, 22, 6, 14)); p.fill(K, C(5, 16, 14, 11, 28, 12, 34, 18, 32, 28, 18, 30, 7, 27)); p.dy = 5 + 0; for (const [x, k] of [[8, r[0]], [24, r[1]]]) p.fill(K, C(x, 25, x + 7, 25, x + 6 + k, 34, x + 7 + k, 37, x + k, 37)); p.dy = 5 + -(o.f % 2) + (o.a ? 3 : 0);
    p.fill('#f0e6d0', C(28, 10, 22, 6, 24, 1, 27, 5, 33, 8)); p.fill('#f0e6d0', C(40, 8, 45, 4, 44, 0, 47, 5, 43, 11)); p.fill(K, C(27, 14, 22, 13, 22, 18, 28, 19)); p.fill(K, C(28, 12, 34, 7, 42, 9, 45, 16, 45, 25, 39, 28, 31, 25, 27, 18), { soft: 1 }); p.fill('#c8a8a8', C(34, 20, 44, 19, 46, 25, 41, 28, 34, 26)); p.dot(D, 37, 23, 42, 23); p.map(32, 14, { k: '#201828', w: '#ffffff' }, ['kk', 'wk', 'kk']); p.map(40, 14, { k: '#201828', w: '#ffffff' }, ['kk', 'wk', 'kk']); p.fill('#e0402e', C(23, 24, 32, 28, 31, 32, 22, 28)); p.fill('#ffd23f', E(28, 32, 3)); p.dy = 5 + 0; } },
  pet_raven: { w: 50, h: 46, foot: 38, draw(p, o) { // quạ của Odin
    p.dx = 3; p.dy = 5;
    const K = '#3a3a5a', L = '#6a70a0', w = o.f % 2 ? -1 : 1, y = [0, -2, 0, 2][o.f]; p.dy = 5 + y; p.fill(K, C(10, 22, 1, 24, 0, 30, 6, 30, 14, 27)); if (w > 0) p.fill(L, C(16, 18, 8, 4, 14, 0, 26, 8, 28, 18)); else p.fill(L, C(16, 20, 6, 32, 12, 38, 24, 32, 28, 22));
    p.fill(K, C(10, 22, 18, 14, 30, 13, 36, 20, 30, 28, 18, 29)); if (w > 0) { p.fill(K, C(18, 19, 14, 6, 20, 1, 31, 10, 31, 20)); p.dot(L, 19, 7, 20, 10, 23, 8, 24, 12, 27, 12); } else { p.fill(K, C(18, 19, 12, 33, 19, 38, 29, 31, 31, 21)); p.dot(L, 18, 32, 21, 30, 24, 32, 26, 28); }
    p.fill(K, E(34, 14, 7.5, 7), { soft: 1 }); p.fill('#ffb03a', P(40, 11, 46, 15 + (o.a ? 2 : 0), 40, 17)); p.map(34, 11, { y: '#ffe15a', k: '#14122a' }, ['yyy', 'yky', 'yyy']); p.dot('#8ff0ff', 27, 17, 28, 16, 28, 18, 29, 17); p.dy = 5 + 0; } },
  pet_chick: { w: 42, h: 48, foot: 43, draw(p, o) { // phượng hoàng con
    p.dx = 3; p.dy = 5;
    const s = SW[o.f], F = '#ff8a2e', Y = '#ffd23f', R = '#e8402e'; for (const x of [14 + s, 23 - s]) { p.row('#c86a1a', x, 34, 2, 4); p.row('#c86a1a', x - 1, 37, 5); } p.dy = 5 + -(o.f % 2); for (const [a, c] of [[2.7, R], [3.05, Y], [3.4, F]]) plume(p, 10, 27, a, 11, 3, c); p.fill(F, E(19, 26, 11.5, 10.5), { soft: 1 }); p.fill(Y, E(22, 29, 6.5, 6.5), { line: 0 }); p.fill(R, C(9, 24, 17, 22, 20, 28 + s, 14, 33 + s, 8, 30)); for (const [a, c] of [[-2, R], [-1.55, Y], [-1.1, F]]) plume(p, 20, 12, a, 12, 3, c);
    p.fill(F, E(22, 15, 9, 8.4), { soft: 1 }); p.fill('#fff0b0', E(26, 17, 4.6, 4), { line: 0 }); p.map(24, 13, { k: '#241222', w: '#ffffff' }, ['kk', 'wk', 'kk']); p.fill('#c8501a', P(30, 14, 37, 17 + (o.a ? 1 : 0), 30, 19)); p.dy = 5 + 0; } },
  pet_drake: { w: 52, h: 50, foot: 46, draw(p, o) { // rồng con xứ Wales
    p.dx = 3; p.dy = 5;
    const s = SW[o.f] * 2, K = '#e0453a', Y = '#ffd890', D = '#a82a34', a = o.a ? 1 : 0; p.fill(K, C(12, 32, 4, 34, 1, 27, 5, 20, 8, 25, 14, 27)); p.fill(D, P(1, 22, 6, 14, 9, 22)); for (const x of [15 + s, 26 - s]) p.fill(D, C(x, 33, x + 7, 33, x + 8, 41, x - 1, 41)); p.dy = 5 + -(o.f % 2);
    p.fill('#ff9a4a', C(16, 24, 5, 12 + s, 4, 5 + s, 12, 9 + s, 14, 3 + s, 23, 18)); p.fill(K, C(12, 24, 22, 18, 33, 23, 35, 36, 13, 37)); p.fill(Y, C(23, 25, 31, 25, 33, 36, 22, 36), { line: 0 }); p.row('#e0a860', 24, 29, 8).row('#e0a860', 23, 33, 9); p.fill('#fff0d0', C(24, 9, 18, 4, 19, 0, 24, 3, 28, 7)); p.fill(K, C(22, 13, 27, 5, 36, 5, 40, 11, 47, 15, 46, 21, 38, 24, 28, 24, 22, 20), { soft: 1 });
    p.map(31, 10, { k: '#241222', w: '#ffffff', y: '#ffe15a' }, ['kkk', 'kwy', 'kyy', 'kkk']); p.dot(D, 44, 15, 45, 16); if (a) { p.fill('#5a1420', C(36, 19, 46, 18, 44, 24, 37, 23)); p.dot('#ffe15a', 42, 21, 43, 21, 42, 20); } else p.row(D, 37, 20, 8); p.dy = 5 + 0; } },
});

/* ---------- trong trận ---------- */
const PETSIZE = { cat: 38, calf: 46, raven: 40, chick: 36, drake: 44 };
function stepPet(dt) {
  const id = G.run.pet, p = W.p; if (!id || !PETS[id]) return; const q = W.pet ||= { x: p.x - 40, y: p.y + 20, cd: 1.5, face: 1, w: 0, act: 0 }, far = hyp(q.x - p.x, q.y - p.y); q.cd -= dt; q.act = Math.max(0, q.act - dt); if (far > 900) { q.x = p.x - 30; q.y = p.y; }
  let x = p.x - p.face * 46, y = p.y + 14, v = 250, stop = 8; const lvl = 1 + .3 * G.run.wave;
  if (id === 'cat') { let b = null, bd = 420; for (const o of W.drops) { if (o.pull || o.t < .4 || o.id !== 'ngoc') continue; const d = hyp(o.x - q.x, o.y - q.y) * .6 + hyp(o.x - p.x, o.y - p.y) * .4; if (d < bd) { bd = d; b = o; } } if (b) { x = b.x; y = b.y; v = 330; if (hyp(b.x - q.x, b.y - q.y) < 24) { b.pull = true; q.act = .2; } } }
  const ask = PETDO[id]?.(q, p, dt); if (ask) { x = ask.x; y = ask.y; v = ask.v; }
  if (id === 'calf') { if (q.run > 0) { q.run -= dt; q.x += q.vx * dt; q.y += q.vy * dt; keep(q, 20); q.act = .1; q.w += dt * 16; for (const e of W.foes) if (!e.dead && !q.hit.has(e) && hyp(e.x - q.x, e.y - q.y) < e.r + 24) { q.hit.add(e); hurtFoe(e, 24 * lvl * W.s.dmg, q.vx * .9, q.vy * .9, { dot: 1, c: '#ffe0b0' }); } return; } if (q.cd <= 0) { const e = nearest(q.x, q.y, 330); if (e) { const d = hyp(e.x - q.x, e.y - q.y) || 1; q.vx = (e.x - q.x) / d * 520; q.vy = (e.y - q.y) / d * 520; q.face = Math.sign(q.vx) || 1; q.run = .55; q.cd = 5; q.hit = new Set(); puff(q.x, q.y + 14, '#e8d8b8', 6); } } }
  if (id === 'raven') { y -= 40; const m = W.mark; if (m && !m.dead && W.foes.includes(m)) { x = m.x; y = m.y - m.r - 26; v = 420; } else { if (m) { W.mark = null; q.cd = 1.2; } if (q.cd <= 0) { let b = null; for (const e of W.foes) if (!e.dead && !(e.down > 0) && !e.f.prize && hyp(e.x - p.x, e.y - p.y) < 520 && (!b || e.hp > b.hp)) b = e; if (b) { W.mark = b; q.act = .3; } } } }
  if (id === 'chick' && q.cd <= 0 && p.hp < W.s.hp && !W.over) { q.cd = 7; q.act = .4; heal(1); puff(q.x, q.y - 16, '#ffd23f', 6); }
  if (id === 'drake' && q.cd <= 0) { const e = nearest(q.x, q.y, 230); if (e) { q.cd = 2.6; q.act = .45; q.face = Math.sign(e.x - q.x) || 1; q.fire = { t: .4, a: Math.atan2(e.y - q.y, e.x - q.x) }; } }
  if (q.fire) { const f = q.fire, was = f.t; f.t -= dt; if (Math.floor(was / .1) !== Math.floor(f.t / .1)) { for (let i = 0; i < 3; i++) { const a = f.a + rnd(-.3, .3), l = rnd(50, 170); puff(q.x + Math.cos(a) * l, q.y - 8 + Math.sin(a) * l, i % 2 ? '#ffc94d' : '#ff7a2e', 2); } for (const e of W.foes) { if (e.dead) continue; const d = hyp(e.x - q.x, e.y - q.y), a = Math.atan2(e.y - q.y, e.x - q.x) - f.a; if (d < 180 + e.r && Math.abs(Math.atan2(Math.sin(a), Math.cos(a))) < .5) { hurtFoe(e, 5 * lvl * W.s.dmg, 0, 0, { dot: 1, c: '#ffa04a' }); if (!e.dead) { e.burn = Math.max(e.burn, 1.5); e.burnD = Math.max(e.burnD || 0, 4 * lvl); } } } } if (f.t <= 0) q.fire = null; return; }
  const dx = x - q.x, dy = y - q.y, l = hyp(dx, dy) || 1, s = Math.min(l > 340 ? 620 : v, l * 6); if (l > stop) { q.x += dx / l * s * dt; q.y += dy / l * s * dt; q.w += dt * (4 + s / 22); if (Math.abs(dx) > 6) q.face = Math.sign(dx); } else if (id === 'raven') q.w += dt * 8;
}
function drawPet() {
  const id = G.run.pet, q = W.pet; if (!id || !q) return; const z = PETSIZE[id], air = id === 'raven' ? 34 : 0; shadow(q.x, q.y + z * .42 + air, z * .32); put(`pet_${id}@${Math.floor(q.w) % 4}${q.act > 0 ? 'a' : ''}`, z, q.x, q.y, { flip: q.face });
}
function drawMark() { const m = W.mark; if (!m || m.dead) return; const r = m.r + 13 + (calm ? 0 : Math.sin(W.time * 6) * 2); cx.save(); cx.translate(m.x, m.y); cx.rotate(calm ? 0 : W.time); cx.strokeStyle = '#8ff0ff'; cx.lineWidth = 4; for (let i = 0; i < 4; i++) { cx.beginPath(); cx.arc(0, 0, r, i * TAU / 4, i * TAU / 4 + .9); cx.stroke(); } cx.restore(); }

/* ---------- bảng chọn thú cưng, dùng chung khung với bảng trang phục ---------- */
let boardOf = 'pets'; const petHost = () => $('ach').hidden ? $('menu') : $('ach'); // bảng ghim mở được từ màn chọn tướng và từ Awards
function openPets(draw = drawPets) { boardOf = draw === drawFits ? 'fits' : draw === drawCamp ? 'camp' : draw === drawPinBoard ? 'pins' : 'pets'; $('pets').setAttribute('aria-label', { fits: 'Outfits', camp: 'Campfire', pets: 'Pets', pins: 'Pins' }[boardOf]); ({ fits: drawFits, camp: drawCamp, pets: drawPets, pins: drawPinBoard })[boardOf](); $('pets').hidden = false; petHost().inert = true; ($('pets').querySelector('[aria-pressed=true]') || $('pets').querySelector('[data-pet],[data-fit],[data-camp],[data-pin],.x')).focus({ preventScroll: true }); }
function drawPets() {
  const now = petNow(); $('pets').innerHTML = `<div class="card"><button class="x" data-act="unpets" aria-label="Close">${XX}</button><h2>Pets</h2>${purse()}<div class="petl">${Object.entries(PETS).map(([id, q]) => { const on = petOwned(id), poor = !on && !q.gift && coins() < q.price; return `<button data-pet="${id}" aria-pressed="${id === now}" class="${on ? '' : 'shut'} ${poor ? 'poor' : ''}">${img('pet_' + id, 100)}<span><b>${q.name}</b>${q.s}</span>${on ? id === now ? ic('i_check', 'With you') : '' : q.gift ? `<em class="gf">${ic('book', 'Finish this page of the Book')}${BOOK[q.gift][0]}</em>` : `<em>${ic('coin', 'Coins')}${q.price}</em>`}</button>`; }).join('')}</div></div>`;
}
function takePet(id) {
  if (petOwned(id)) { store.set({ pet: petNow() === id ? '' : id }); S.buy(); } else if (buyPet(id)) { store.set({ pet: id }); S.up(); checkAch(); } else return; drawPets(); $('pets').querySelector(`[data-pet=${id}]`).focus({ preventScroll: true });
}
function closePets() { if ($('pets').hidden) return; $('pets').hidden = true; const u = petHost(); u.inert = false; if (u === $('ach')) drawAch(); else drawMenu(); u.querySelector(`[data-act=${boardOf}]`).focus({ preventScroll: true }); }

// Trang phục: đổi màu áo quần tướng ngay lúc vẽ, giữ nguyên màu da và khuôn mặt. Mở bằng cách chơi tướng đó.
const SKINS = [{ name: 'Classic', at: 0 }, { name: 'Remix', at: 15 }, { name: 'Midnight', at: 40 }, { name: 'Golden', gold: 3 },
  // Quà trọn trang trong Book. Mỗi bộ một công thức màu: (h, s, l) của màu gốc ra màu mới
  { name: 'Mad Science', gift: 'mix', tint: (h, s, l) => s < .14 ? fromHsl(110, .22, .2 + l * .74) : h < 75 || h > 300 ? fromHsl(94, .78, .16 + l * .5) : fromHsl(284, .46, .16 + l * .5) },
  { name: 'Museum Piece', gift: 'rel', tint: (h, s, l) => s > .72 && l > .45 && h > 35 && h < 60 ? fromHsl(42, .6, .3 + l * .4) : fromHsl(38, .1, .34 + l * .58) },
  { name: 'Full Metal', gift: 'suit', tint: (h, s, l) => s > .6 && l > .4 && (h < 20 || h > 330) ? fromHsl(196, .85, .3 + l * .45) : fromHsl(214, .2, l < .3 ? .12 + l * .6 : l < .55 ? .24 + l * .6 : .42 + l * .56) },
  { name: 'Bubblegum', gift: 'stk', tint: (h, s, l) => s < .14 ? fromHsl(330, .5, .3 + l * .66) : h < 75 || h > 300 ? fromHsl(334, .82, .34 + l * .5) : fromHsl(168, .55, .3 + l * .5) },
  { name: 'Postcard', gift: 'rec', tint: (h, s, l) => fromHsl((292 + l * 118) % 360, l > .86 ? .7 : .72, .15 + l * .74) },
  { name: 'Incognito', gift: 'sec', tint: (h, s, l) => s > .62 && l > .4 && l < .75 ? fromHsl(0, 0, .78) : fromHsl(240, .05, l > .8 ? .62 : .07 + l * .3) },
  { name: 'First Edition', gift: 'hero', tint: (h, s, l) => l < .32 ? fromHsl(24, .45, .1 + l * .5) : s > .55 && (h < 22 || h > 335) ? fromHsl(8, .62, .2 + l * .42) : fromHsl(40, .52, .46 + l * .46) },
  { name: 'Blueprint', gift: 'gun', tint: (h, s, l) => l > .6 || s > .7 && l > .45 ? fromHsl(204, .75, .5 + l * .44) : fromHsl(216, .72, .16 + l * .5) },
  { name: 'Ghosted', gift: 'npc', tint: (h, s, l) => fromHsl(188 + l * 30, .4, .4 + l * .56) },
  { name: 'Business Casual', gift: 'nem', tint: (h, s, l) => s > .6 && l > .4 && l < .72 ? fromHsl(356, .74, .24 + l * .4) : l > .68 ? fromHsl(212, .3, .5 + l * .47) : fromHsl(222, .24, .12 + l * .5) }];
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
function openFits() { openPets(drawFits); }
function drawFits() {
  const id = chosen, now = skinNow(id), n = heroWaves(id);
  $('pets').innerHTML = `<div class="card fits"><button class="x" data-act="unpets" aria-label="Close">${XX}</button><h2>Outfits</h2><p>${nightOn(id) ? NIGHTS[id].title : CHARS[id].name}</p><div class="fitl">${SKINS.map((q, i) => { const on = ownsHero(id) && skinOpen(id, i); return `<button data-fit="${i}" aria-pressed="${i === now}" class="${on ? '' : 'shut'}" ${on ? '' : 'aria-disabled="true"'}><img src="${skinURL(nightKey(id), i)}" alt=""><b>${q.name}</b>${on ? i === now ? ic('i_check', 'Wearing') : '' : `<span>${ic(q.gift ? 'book' : 'i_lock')}${q.gift ? BOOK[q.gift][0] : q.gold ? `Win Danger ${q.gold}` : `${Math.min(n, q.at)}/${q.at} waves`}</span>`}</button>`; }).join('')}</div></div>`;
}
function takeFit(i) { const id = chosen; if (!ownsHero(id) || !skinOpen(id, i) || i === skinNow(id)) return; store.set({ skin: { ...store.get().skin, [id]: i } }); skinChanged(id); S.buy(); setStage('pick', id); drawFits(); $('pets').querySelector(`[data-fit="${i}"]`).focus({ preventScroll: true }); }
function stepSkin(dt) { const p = W.p; if (calm || G.run.vil || G.manual || (W.glint = (W.glint || 0) - dt) > 0) return; W.glint = .16; if (skinNow(G.run.char) === 3) W.fx.push({ k: 'dot', x: p.x + rnd(-20, 20), y: p.y + rnd(-26, 26), vx: 0, vy: -24, r: rnd(1.5, 3.4), t: .5, c: '#fff2a8' }); }

// Lửa trại: tiêu xu để nâng cấp nhỏ, giữ mãi qua mọi ván. Daily Tale không tính, để ai cũng như ai.
const CAMP = {
  hp: { name: 'Thick Soup', ic: 'pho', v: '+4 max HP', st: { hp: 4 } },
  dmg: { name: 'Whetstone', ic: 'i_dmg', v: '+3% damage', st: { dmg: .03 } },
  spd: { name: 'Dry Socks', ic: 'hia', v: '+2% move speed', st: { spd: .02 } },
  crit: { name: 'Lucky Coin Toss', ic: 'i_crit', v: '+2% crit chance', st: { crit: .02 } },
  regen: { name: 'Nap by the Fire', ic: 'i_regen', v: '+0.1 HP per second', st: { regen: .1 } },
  gem: { name: 'Pocket Change', ic: 'ngoc', v: '+8 starting gems', st: {} },
};
const CAMP_COST = [60, 140, 260], campLv = id => Math.min(CAMP_COST.length, META.own['camp_' + id] || 0);
const campSpent = () => Object.keys(CAMP).reduce((n, id) => n + CAMP_COST.slice(0, campLv(id)).reduce((a, b) => a + b, 0), 0), campSum = () => Object.keys(CAMP).reduce((n, id) => n + campLv(id), 0);
const campOn = run => !run.daily && !run.tw, campAdd = (run, add) => { if (campOn(run)) for (const id in CAMP) add(CAMP[id].st, campLv(id)); };
function buyCamp(id) { const n = campLv(id); if (n >= CAMP_COST.length || coins() < CAMP_COST[n]) return false; META.own['camp_' + id] = n + 1; saveMeta(); return true; }
function openCamp() { openPets(drawCamp); }
function drawCamp() {
  $('pets').innerHTML = `<div class="card camp"><button class="x" data-act="unpets" aria-label="Close">${XX}</button><h2>Campfire</h2>${purse()}<p>Small boosts for every run</p><div class="petl">${Object.entries(CAMP).map(([id, q]) => { const n = campLv(id), c = CAMP_COST[n], max = c === undefined; return `<button data-camp="${id}" class="${max ? 'full' : coins() < c ? 'poor' : ''}" aria-label="${q.name}, level ${n} of ${CAMP_COST.length}, ${q.v} per level${max ? '' : `, ${c} coins`}">${img(q.ic, 100)}<span><b>${q.name}</b>${q.v}<i class="clv">${CAMP_COST.map((_, i) => `<u class="${i < n ? 'on' : ''}"></u>`).join('')}</i></span>${max ? ic('i_check', 'Done') : `<em>${ic('coin', 'Coins')}${c}</em>`}</button>`; }).join('')}</div></div>`;
}
function takeCamp(id) { if (!buyCamp(id)) return; S.up(); checkAch(); drawCamp(); $('pets').querySelector(`[data-camp=${id}]`).focus({ preventScroll: true }); }
