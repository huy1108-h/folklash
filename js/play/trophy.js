// Chiến lợi phẩm (trophy): mỗi trùm giữ một món. Hạ trùm đó một lần thì món của nó bày bán trong shop mãi mãi.
// Món nào cũng chỉ mang được một cái. Trạng thái giữa trận nằm hết trong W.tro (có lưu cùng ván).
const TROPHY = {
  holy: 't_fox', jotun: 't_cold', anubis: 't_scale', dragon: 't_lamp', tide: 't_conch', quetz: 't_plume', ifrit: 't_genie', kosch: 't_yolk', croc: 't_jaw', gasha: 't_bone', queen: 't_heart', teu: 't_doll', kimquy: 't_claw',
};
Object.assign(ITEMS, {
  t_fox: { name: 'Cloud Nine', s: '9 kills light 9 fox fires', price: 36, desc: 'Every 9 monsters you beat light 9 fox fires that hunt down the others.', st: { crit: .04 } },
  t_cold: { name: 'Cold Shoulder', s: 'Getting hurt freezes the crowd', price: 32, desc: 'When a hit gets through, everyone around you freezes. Works once every 5 seconds.', st: { armor: 1 } },
  t_scale: { name: 'Dead Weight', s: 'Weak monsters drop dead', price: 36, desc: 'Monsters that fall below 18% HP drop dead on the spot. Champions at 8%, bosses never.', st: { dmg: .05 } },
  t_lamp: { name: 'Lava Lamp', s: 'Spits lava every 5 seconds', price: 34, desc: 'Every 5 seconds the lamp spits a pool of lava under the biggest crowd nearby.', st: { dmg: .05 } },
  t_conch: { name: 'Making Waves', s: 'A big wave every 8 seconds', price: 33, desc: 'Every 8 seconds a wave rolls out from you. It pushes monsters away, slows them and washes enemy shots off the stage.', st: { spd: .04 } },
  t_plume: { name: 'Birds of a Feather', s: 'Near misses fly back', price: 32, desc: 'Enemy shots that just miss you turn into feathers and fly back at the monsters.', st: { spd: .05 } },
  t_genie: { name: 'Genie-us Idea', s: 'Ultimates grant a wish', price: 35, desc: 'Your ultimate charges 35% faster and grants a random wish: health, riches or fury.', st: { star: .35 } },
  t_yolk: { name: 'Yolk\'s on You', s: 'An egg takes half your hits', price: 34, desc: 'An egg takes half of every hit until it cracks and bursts. You get a new one every wave.', st: { hp: 4 } },
  t_jaw: { name: 'Snap Decision', s: 'Jaws bite the toughest foe', price: 35, desc: 'Every 5 seconds giant jaws bite the toughest monster nearby for a quarter of its health. Bosses only feel the teeth.', st: { dmg: .05 } },
  t_bone: { name: 'Bone to Pick', s: 'First hits always crit', price: 36, desc: 'Your first hit on every monster is always a critical hit.', st: { critD: .25 } },
  t_heart: { name: 'Heart Attack', s: 'Healing hurts everyone else', price: 32, desc: 'Every 5 HP you heal, even at full health, bursts into a blast around you.', st: { hp: 6 } },
  t_doll: { name: 'Puppet Regime', s: 'A puppet draws the crowd', price: 34, desc: 'Every 10 seconds a puppet of you drops in. Monsters chase it for 4 seconds, then it goes bang.', st: { as: .05 } },
  t_claw: { name: 'Claw and Order', s: 'Every 25 hits, a golden volley', price: 35, desc: 'Every 25 hits with your weapons, a golden crossbow fires 5 bolts that go through everything.', st: { range: .05 } },
});
for (const b in TROPHY) Object.assign(ITEMS[TROPHY[b]], { boss: b, max: 1 });
const lootOpen = b => !!TROPHY[b] && !!META.st.boss?.[b], owns = k => !!G.run?.items[k], lootHeld = r => Object.values(TROPHY).filter(k => r.items[k]).length;
const common = k => !ITEMS[k]?.curse && !ITEMS[k]?.boss && !ITEMS[k]?.ceo && !ITEMS[k]?.cry; // món hay ra bình thường; đồ nguyền rủa, chiến lợi phẩm và kỷ vật có đường riêng
// Bày bán: món vừa giành được thì chắc chắn có ở shop kế, còn lại thỉnh thoảng chen vào một ô đồ
function dealLoot(r) {
  const L = Object.keys(TROPHY).filter(lootOpen).map(b => TROPHY[b]).filter(k => !r.items[k]), won = L.includes(r.prize) && r.prize, free = o => !o.lock && !o.sold; let i = r.offers.findIndex(o => free(o) && !o.gun && !o.gear && !ITEMS[o.id].curse); if (i < 0 && won) i = r.offers.findLastIndex(free);
  if (i < 0 || !L.length || r.offers.some(o => ITEMS[o.id]?.boss) || !won && (r.wave < 2 || Math.random() > .22)) return; const id = won || pick(L);
  delete r.prize; r.offers[i] = { id, gun: false, lv: 1, price: Math.round(ITEMS[id].price * (1 + .1 * r.wave) * 1.1 ** deep(r.wave)) };
}
function lootWon(e) { // gọi trước khi ghi công hạ trùm: lần đầu thì báo món mới
  const k = TROPHY[e.id]; if (!k || W.gym || G.run.daily) return; if (G.run.endless || !G.run.rush && !isTale(G.run)) G.run.prize = k; if (!lootOpen(e.id)) { (G.run.fresh ||= []).push(k); toast(`New trophy: ${ITEMS[k].name}!`); }
}

function lootTile(b, c = '') { // hình món của một trùm; chưa hạ trùm đó thì chỉ thấy bóng
  const k = TROPHY[b], on = lootOpen(b), at = Object.values(MAPS).find(m => m.boss === b)?.name || 'The Missing Pages'; return on ? `<button class="tro on ${c}" data-info="i:${k}" data-k="t${b}" title="${ITEMS[k].name}" aria-label="${ITEMS[k].name}">${img(k, 100)}</button>` : `<span class="tro ${c}" role="img" title="Beat the boss of ${at}" aria-label="Locked trophy: beat the boss of ${at}">${img(k, 100)}</span>`;
}
const lootShelf = () => `<h2 class="bh">Trophies <small>${Object.keys(TROPHY).filter(lootOpen).length}/${Object.keys(TROPHY).length}</small></h2><section class="faces troph">${Object.keys(TROPHY).map(b => lootTile(b)).join('')}</section>`;
const lootMark = b => `<s class="tro ${lootOpen(b) ? 'on' : ''}" title="${lootOpen(b) ? ITEMS[TROPHY[b]].name : 'Beat the boss for its trophy'}">${img(TROPHY[b], 60)}</s>`; // góc thẻ map
function goodLoot(r) { if (!ITEMS[r.prize]?.boss) delete r.prize; r.fresh = (Array.isArray(r.fresh) ? r.fresh : []).filter(k => ITEMS[k]?.boss); if (!r.fresh.length) delete r.fresh; r.opened = (Array.isArray(r.opened) ? r.opened : []).filter(k => MAPS[k]?.after); if (!r.opened.length) delete r.opened; }

/* ---------- trong trận ---------- */
const NEAR = 48, YOLK = .2, BITE = 5, SEA = 8, SEAR = 250, DOLL = 10;
const tro = () => W.tro ||= { fox: 0, cold: 0, lava: 2, sea: 2.5, jaw: 2.5, yolk: Math.round(W.s.hp * YOLK), hug: 0, doll: 4, d: null, fury: 0 };
function crowdSpot(r, m) { let b = null, n = 0; for (const e of foesIn(r)) { const q = foesIn(m, e.x, e.y).length + (e.f.boss ? 3 : 0); if (q > n) { n = q; b = e; } } return b; } // chỗ đông quái nhất
function lootKill(e) {
  if (W.over || !owns('t_fox') || ++tro().fox < 9) return; W.tro.fox = 0; const p = W.p; say(p.x, p.y - 62, 'Nine!', '#ffb06a', 1); if (!quiet('nine', .3)) [660, 880, 1100].forEach((f, i) => tone(f, f * 1.3, .16, 'sine', .05, i * .05));
  for (let i = 0; i < 9 && W.shots.length < 120; i++) { const a = i / 9 * TAU; shot({ id: 'foxfire', x: p.x + Math.cos(a) * 30, y: p.y + Math.sin(a) * 30, vx: Math.cos(a) * 300, vy: Math.sin(a) * 300, v: 380, home: 1, t: 3, dmg: 12 * ultD(), size: 30, r: 13, o: { burn: 1 } }); }
}
function clawHit() { // đủ 25 phát trúng thì nỏ thần bắn một loạt; tên của nó không tự đếm thêm
  if (!owns('t_claw') || W.over) return; const L = tro(), p = W.p; if ((L.claw = (L.claw || 0) + 1) < 25) return; const e = nearest(p.x, p.y, 520); if (!e) return; L.claw = 0; L.bow = .4; const a = L.bowA = Math.atan2(e.y - p.y, e.x - p.x);
  for (const k of [-.26, -.13, 0, .13, .26]) shot({ id: 'p_bolt', x: p.x + Math.cos(a + k) * 30, y: p.y + Math.sin(a + k) * 30, vx: Math.cos(a + k) * 860, vy: Math.sin(a + k) * 860, t: .75, dmg: 17 * ultD(), pierce: 99, size: 46, r: 17, hi: 1, o: { dot: 1, big: 1, c: '#ffe15a' } }); jolt(3); if (!quiet('twang', .06)) { tone(420, 90, .16, 'sawtooth', .07); noise(2600, 900, .08, .1, 1.2); }
}
const pickBone = e => !e.bone && owns('t_bone') && !!(e.bone = 1);
function weigh(e) { // cán cân: yếu quá mức thì gục luôn
  if (!owns('t_scale') || e.f.boss || e.f.egg || e.hp <= 0 || e.hp >= e.hp0 * (e.f.champ || e.f.elite ? .08 : .18)) return; e.hp = 0; W.fx.push({ k: 'slit', x: e.x, y: e.y, a: 0, r: e.r * 1.6, c: '#ffd86a', t: .18, T: .18 }); if (Math.random() < .3) say(e.x, e.y - e.r - 16, 'Guilty!', '#ffd86a');
}
function eggSoak(d) { // quả trứng đỡ nửa đòn; vỡ thì nổ
  if (!owns('t_yolk') || !(tro().yolk > 0)) return d; const p = W.p, half = Math.min(W.tro.yolk, Math.floor(d / 2)); if (half < 1) return d; W.tro.yolk -= half; W.tro.wob = .3; puff(p.x - 24, p.y - 22, '#fff8ea', 5); if (!quiet('egg', .1)) noise(3200, 1200, .06, .16, 2);
  if (W.tro.yolk < 1) { W.tro.yolk = 0; say(p.x, p.y - 66, 'Crack!', '#ffd23f', 1); boom(p.x, p.y, 150, 46 * ultD(), { c: '#ffe15a' }); puff(p.x, p.y, '#ffc21a', 14); } return d - half;
}
function coldHug() { // bị đánh trúng thì cả đám đứng hình
  const L = tro(), p = W.p; if (!owns('t_cold') || L.cold > 0) return; L.cold = 5; ring(p.x, p.y, 175, '#bfeaff', .45); W.fx.push({ k: 'flash', x: p.x, y: p.y, r: 120, t: .1, T: .1 }); puff(p.x, p.y, '#e8f8ff', 14); say(p.x, p.y - 62, 'Brr!', '#bfeaff', 1); if (!quiet('brr', .3)) { tone(1900, 700, .3, 'sine', .05); noise(5200, 1800, .3, .14, 1.4); }
  for (const e of foesIn(175)) { hurtFoe(e, 26 * ultD(), 0, 0, { dot: 1, c: '#bfeaff' }); if (e.dead) continue; afflict(e, 'slow'); if (!e.f.boss) { e.ice = Math.max(e.ice || 0, e.f.champ || e.f.elite ? .8 : 2.2); e.star = 0; e.rime = 1; } }
}
function heartBeat(n) { // mỗi 5 máu hồi được thì nổ một phát
  if (!owns('t_heart') || W.over) return; const L = tro(); L.hug += n; if (L.hug < 5) return; const k = Math.min(4, Math.floor(L.hug / 5)), p = W.p; L.hug %= 5; ring(p.x, p.y, 145, '#ff6a8a', .35); puff(p.x, p.y, '#ff8aa8', 10); if (!quiet('thump', .12)) { tone(90, 50, .12, 'sine', .22); tone(80, 44, .14, 'sine', .2, .13); }
  W.beat = .3; for (const e of foesIn(145)) { const l = hyp(e.x - p.x, e.y - p.y) || 1; hurtFoe(e, 30 * k * ultD(), (e.x - p.x) / l * 230, (e.y - p.y) / l * 230, { dot: 1, c: '#ffb0c4', big: 1 }); }
}
const WISH = { health: ['#8df0b0', () => heal(Math.round(W.s.hp * .2))], riches: ['#ffe15a', () => { const p = W.p; for (let i = 0; i < 10; i++) W.drops.push({ id: 'ngoc', x: p.x, y: p.y, v: 1.5, vx: rnd(-190, 190), vy: rnd(-190, 190), t: 0 }); }], fury: ['#ff8a4a', () => { tro().fury = 8; }] };
function makeWish() { if (!owns('t_genie')) return; const p = W.p, k = pick(Object.keys(WISH).filter(q => q !== 'health' || !W.s.dry && p.hp < W.s.hp)); WISH[k][1](); W.wish = { k, t: 1.5 }; say(p.x, p.y - 104, k[0].toUpperCase() + k.slice(1) + '!', WISH[k][0], 1); puff(p.x, p.y - 40, '#7ab8ff', 14); if (!quiet('wish', .3)) [784, 988, 1318].forEach((f, i) => tone(f, f, .2, 'triangle', .06, .1 + i * .08)); }
const lootAs = () => W.tro?.fury > 0 ? .5 : 0;
// Con rối đứng ra cho quái đuổi; tinh anh và trùm thì không bị lừa
const fooled = e => { const d = W.tro?.d; return d && d.t > 0 && !e.f.elite && !e.f.boss && !e.f.prize && hyp(e.x - d.x, e.y - d.y) < 420 ? d : null; };
function stepLoot(dt) {
  if (W.over || !lootHeld(G.run)) { if (W.tro?.d) W.tro.d = null; W.crest = null; W.jaw = null; return; } const p = W.p, L = tro(); L.cold = Math.max(0, L.cold - dt); L.fury = Math.max(0, L.fury - dt); L.wob = Math.max(0, (L.wob || 0) - dt); W.beat = Math.max(0, (W.beat || 0) - dt); if (L.bow > 0) L.bow -= dt; if (W.wish && (W.wish.t -= dt) <= 0) W.wish = null;
  if (owns('t_lamp') && (L.lava -= dt) <= 0) { const e = crowdSpot(400, 90); if (!e) L.lava = .3; else { L.lava = 5; const t = .5; shot({ id: 'lavablob', x: p.x, y: p.y - 20, vx: (e.x - p.x) / t, vy: (e.y - p.y + 20) / t, t, T: t, lob: 1, up: 1, dmg: 6 * ultD(), size: 30, spin: 6, o: {} }); if (!quiet('blob', .2)) tone(220, 520, .2, 'sine', .08); } }
  if (owns('t_conch') && !W.crest && (L.sea -= dt) <= 0) { if (!foesIn(SEAR).length && !W.bad.some(b => hyp(b.x - p.x, b.y - p.y) < SEAR)) L.sea = .2; else { L.sea = SEA; W.crest = { x: p.x, y: p.y, r: 20, hit: new Set() }; if (!quiet('sea', .5)) { noise(300, 1500, .6, .32, .7); tone(140, 90, .4, 'sine', .08); } } }
  if (owns('t_rub')) stepRub(L, dt); const c = W.crest; if (c) { c.r += 460 * dt; for (const e of W.foes) { const l = hyp(e.x - c.x, e.y - c.y) || 1; if (e.dead || e.down > 0 || c.hit.has(e) || l > c.r + e.r * .5) continue; c.hit.add(e); hurtFoe(e, 23 * ultD(), (e.x - c.x) / l * 460, (e.y - c.y) / l * 460, { dot: 1, c: '#9fe8ff' }); if (e.dead) continue; afflict(e, 'slow'); if (!e.f.boss) { const m = e.f.elite || e.f.champ ? .3 : 1; e.kx += (e.x - c.x) / l * 460 * m; e.ky += (e.y - c.y) / l * 460 * m; } } for (const b of W.bad) if (b.t > 0 && hyp(b.x - c.x, b.y - c.y) < c.r) { b.t = 0; puff(b.x, b.y, '#bff0ff', 3); } if (c.r >= SEAR) W.crest = null; }
  if (owns('t_plume')) for (const b of W.bad) { const x = b.x - p.x, y = b.y - p.y, d = hyp(x, y); if (b.t <= 0 || d < b.r + 14) continue; if (d < NEAR + b.r) { if (x * b.vx + y * b.vy > 0) { b.t = 0; const v = hyp(b.vx, b.vy) || 1; shot({ id: 'plume', x: b.x, y: b.y, vx: -b.vx / v * 260, vy: -b.vy / v * 260, v: 440, home: 1, t: 2.6, dmg: (18 + b.dmg) * ultD(), size: 34, r: 14 }); if (!quiet('plume', .08)) noise(2600, 5200, .14, .14, 3); } } }
  if (owns('t_jaw') && !W.jaw && (L.jaw -= dt) <= 0) { const e = foesIn(330).filter(e => !e.pal && !e.f.egg && !(e.air > 0)).sort((a, b) => (b.f.boss || 0) - (a.f.boss || 0) || b.hp - a.hp)[0]; if (!e) L.jaw = .3; else { L.jaw = BITE; W.jaw = { e, t: .55, T: .55 }; } }
  const j = W.jaw; if (j) { const was = j.t; j.t -= dt; if (was > .2 && j.t <= .2 && !j.e.dead) { const e = j.e; hurtFoe(e, e.f.boss ? 95 * ultD() : Math.max(40 * ultD(), e.hp0 * .25), 0, 0, { dot: 1, c: '#ffe15a', big: 1 }); if (!e.dead) afflict(e, 'bleed', 10 * ultD()); jolt(5); if (!quiet('snap', .1)) { noise(1800, 300, .1, .4, 1); tone(180, 70, .12, 'square', .08); } } if (j.t <= 0) W.jaw = null; }
  if (owns('t_doll')) { const d = L.d; if (d) { d.t -= dt; d.w += dt; if (d.t <= 0) { boom(d.x, d.y, 140, 85 * ultD(), { c: '#ffd0a0' }); puff(d.x, d.y, '#c88a4a', 14); L.d = null; } } else if ((L.doll -= dt) <= 0) { if (!foesIn(360).length) L.doll = .3; else { L.doll = DOLL - 4; const a = rnd(TAU), q = { x: p.x + Math.cos(a) * 110, y: p.y + Math.sin(a) * 110, t: 4, w: 0 }; keep(q, 40); L.d = q; ring(q.x, q.y + 20, 60, '#ffd0a0', .3); if (!quiet('doll', .3)) [392, 330, 392].forEach((f, i) => tone(f, f, .09, 'square', .035, i * .09)); } } }
}

/* ---------- phần nhìn ---------- */
const lootList = list => { const d = W.tro?.d; if (d && !W.lost) list.push([d.y + 22, 8, d]); };
function drawDoll(d) { // con rối gỗ treo trên que chữ thập, giật giật cho quái chú ý
  const id = lookOf(G.run), in_ = clamp(d.w / .25, 0, 1), y = d.y - (1 - in_) * 160, s = calm ? 0 : Math.sin(d.w * 9), top = y - 92 + (calm ? 0 : Math.sin(d.w * 4) * 5), hot = d.t < .8 && !calm && Math.sin(d.w * 34) > 0; shadow(d.x, d.y + 28, 22 * in_);
  cx.strokeStyle = '#fff3da'; cx.lineWidth = 2; cx.beginPath(); for (const k of [-1, 1]) { cx.moveTo(d.x + k * 20, top + s * k * 5); cx.lineTo(d.x + k * 17, y - 4); } cx.moveTo(d.x, top); cx.lineTo(d.x, y - 26); cx.stroke(); put('strings', 54, d.x, top - 2, { rot: s * .12 });
  put(`${id}@c`, 66, d.x, y - Math.abs(s) * 5, { flip: s > 0 ? 1 : -1, rot: s * .13 }); if (hot) put(`${id}@c`, 66, d.x, y - Math.abs(s) * 5, { flip: s > 0 ? 1 : -1, rot: s * .13, white: '#ff5a3c', a: .5 });
}
function drawLootLow() { // sóng tràn trên mặt sân
  if (W.tro?.rubS && !W.lost) drawSwipesLow(W.tro.rubS, W.tro.rubO); const c = W.crest; if (!c) return; const u = c.r / SEAR; cx.globalAlpha = .28 * (1 - u); cx.fillStyle = '#5fc8e8'; cx.beginPath(); cx.arc(c.x, c.y, c.r, 0, TAU); cx.fill();
  for (const [col, w, o] of [['#2f8fc0', 13, -9], ['#7fdcf0', 9, -2], ['#ffffff', 5, 4]]) { cx.globalAlpha = Math.min(1, (1 - u) * 1.8); cx.strokeStyle = col; cx.lineWidth = w; cx.beginPath(); for (let i = 0; i <= 120; i++) { const a = i / 120 * TAU, r = Math.max(4, c.r + o + Math.sin(a * 14 + c.r * .05) * 5); cx.lineTo(c.x + Math.cos(a) * r, c.y + Math.sin(a) * r); } cx.stroke(); } cx.globalAlpha = 1;
}
function drawLootTop() {
  const p = W.p, L = W.tro; if (!L || W.lost) return; if (L.rubS) drawSwipesTop(L.rubS); if (L.bow > 0) { const f = Math.cos(L.bowA) < 0 ? -1 : 1; put('bowp', 74, p.x + Math.cos(L.bowA) * 26, p.y + Math.sin(L.bowA) * 26 - 6, { flip: f, rot: f > 0 ? L.bowA : L.bowA - Math.PI, a: Math.min(1, L.bow * 5) }); } const bob = calm ? 0 : Math.sin(W.time * 3) * 3;
  if (owns('t_yolk') && L.yolk > 0) { const q = L.yolk / (W.s.hp * YOLK), n = q > .66 ? 0 : q > .33 ? 1 : 2; put('eggy' + n, 27, p.x - p.face * 31, p.y - 24 + bob, { rot: L.wob > 0 && !calm ? Math.sin(L.wob * 60) * .3 : 0 }); }
  if (L.fury > 0) { cx.globalAlpha = Math.min(.45, L.fury); cx.strokeStyle = '#ff8a4a'; cx.lineWidth = 4; cx.beginPath(); cx.ellipse(p.x, p.y + 28, 36, 14, 0, -Math.PI / 2, -Math.PI / 2 + TAU * L.fury / 8); cx.stroke(); cx.globalAlpha = 1; }
  if (W.beat > 0) put('timmau', 30 + (1 - W.beat / .3) * 26, p.x, p.y - 58, { a: W.beat / .3 });
  if (W.wish) { const q = W.wish, u = 1 - q.t / 1.5; put('t_genie', 34, p.x, p.y - 74 - u * 16, { a: Math.min(1, q.t * 3) }); }
  const j = W.jaw; if (j) { const e = j.e, z = Math.max(64, e.f.size * (e.f.boss ? .7 : 1.25)), k = clamp((j.t - .2) / .35, 0, 1), g = z * (.18 + k * k * .55), a = j.t < .2 ? j.t / .2 : Math.min(1, (j.T - j.t) * 8); for (const s of [-1, 1]) put('jaws', z, e.x, e.y + s * g, { fy: -s, a }); }
}
ACH.push({ id: 'loot', name: 'Trophy Life', s: 'Carry 3 boss trophies in one run', ic: 't_fox', need: 3, val: s => s.loot || 0, coin: 120 });

const FLAME = 'M0 44C-34 44 -36 12 -20 -6C-18 6 -10 8 -8 0C-14 -20 -2 -36 12 -46C10 -28 34 -12 32 14C30 34 18 44 0 44Z', EGG = 'M0 -44C22 -44 36 -10 36 10C36 32 20 44 0 44C-20 44 -36 32 -36 10C-36 -10 -22 -44 0 -44Z', EGGS = [['#fff3da', EGG, 7], ['#e8d0a0', 'M30 -4C38 20 24 40 0 40C-14 40 -24 34 -30 26C-6 34 24 26 30 -4Z', 0], ['#ffffff', el(-13, -14, 7, 11), 0]];
Object.assign(ART, {
  foxfire: [['#ff7a2e', FLAME, 6], ['#ffd86a', 'M0 38C-20 38 -20 18 -10 6C-6 14 0 10 0 0C14 8 20 18 18 26C16 34 10 38 0 38Z', 0]],
  lavablob: [['#e8432a', 'M0 -40C24 -38 42 -20 40 4C40 28 22 42 0 42C-26 42 -42 26 -40 0C-38 -24 -20 -42 0 -40Z', 7], ['#ff9a2e', el(-4, 2, 25, 24), 0], ['#ffe15a', el(-10, -6, 11, 10), 0]],
  plume: [['#2fae7a', 'M-44 10C-24 -30 16 -38 44 -22C38 10 4 30 -30 18L-46 22Z', 6], ['#8ff0c0', 'M-26 6C-6 -18 14 -24 34 -18C24 2 0 14 -20 12Z', 0], [N, 'M-44 18Q-6 4 32 -16', 4, '#1a5a48'], ['#e8483a', 'M26 -28L46 -24L38 -8Z', 0]],
  jaws: [['#4f9a4a', 'M-46 22C-46 -20 -28 -40 0 -40C28 -40 46 -20 46 22L34 14L0 8L-34 14Z', 7], ['#7fc85a', 'M-32 -8C-26 -28 -14 -33 2 -33C-14 -22 -22 -12 -26 4Z', 0], ['#fffdf0', 'M-42 16L-34 44L-24 12L-14 40L-5 10L5 40L15 10L24 40L34 12L42 16L44 22L38 8H-38Z', 5], ['#ffe15a', el(-20, -28, 8), 5], ['#ffe15a', el(20, -28, 8), 5], [INK, el(-20, -28, 3), 0], [INK, el(20, -28, 3), 0]],
  strings: [['#a8683a', 'M-46 -7H46V7H-46Z', 6], ['#c88a4a', 'M-7 -30H7V26H-7Z', 6], ['#e8b070', 'M-40 -4H-10V-1H-40Z', 0]],
  eggy0: EGGS, eggy1: [...EGGS, [N, 'M-30 -4L-16 6L-8 -6L4 8L10 -2', 5]], eggy2: [...EGGS, [N, 'M-32 -2L-18 8L-8 -6L4 10L14 -4L32 8M-8 -6L-2 -26M4 10L-4 28L8 38', 5], ['#ffc21a', 'M4 10L14 -4L22 4L12 18Z', 0]],
  t_fox: [['#fff3da', 'M-44 26C-52 6 -34 -6 -24 -2C-22 -26 8 -34 18 -14C36 -20 50 0 42 14C48 26 36 36 26 32H-28C-36 36 -44 32 -44 26Z', 7], ['#dfe8f4', 'M-34 28C-10 32 24 30 38 20C42 28 34 32 26 30H-28Z', 0], ['#ff7a2e', 'M4 22C-18 22 -22 0 -8 -14C-6 -6 0 -6 0 -12C-2 -28 10 -40 20 -46C20 -32 34 -22 30 -2C28 14 18 22 4 22Z', 6], ['#ffd86a', 'M6 16C-6 16 -6 4 0 -4C4 2 8 0 8 -8C18 0 20 6 18 10C16 14 12 16 6 16Z', 0]],
  t_cold: [['#7a94b8', 'M-44 34C-48 -10 -24 -36 8 -36C34 -34 46 -10 44 14L28 22L-10 26L-24 40Z', 7], ['#b8d0ea', 'M-34 14C-32 -14 -14 -28 8 -28C-6 -18 -18 -6 -22 18Z', 0], ['#e8f8ff', 'M-40 -8L-30 -46L-16 -20L-2 -50L10 -24L28 -44L32 -12L14 -20L-12 -16Z', 6], ['#9fdcf8', 'M-28 -36L-20 -18L-28 -14ZM0 -40L6 -20L-2 -18ZM26 -34L26 -16L20 -18Z', 0], ['#ffd23f', el(12, 6, 8), 5]],
  t_scale: [['#c8922a', 'M-5 -40H5V36H-5ZM-24 36H24V46H-24Z', 6], ['#ffcf4a', 'M-42 -30L0 -40L42 -14L40 -6L0 -30L-40 -22Z', 6], [N, 'M-38 -26L-48 -2M-38 -26L-26 -2M38 -10L26 20M38 -10L50 20', 3], ['#ffcf4a', 'M-52 -2H-22C-24 12 -48 12 -52 -2Z', 6], ['#ffcf4a', 'M22 20H54C50 34 26 34 22 20Z', 6], ['#e8413a', 'M38 20C22 10 26 -4 34 -2C36 -2 38 0 38 2C40 -2 50 -4 50 6C50 12 44 16 38 20Z', 4], ['#ffffff', 'M-46 -6C-40 -16 -34 -18 -26 -18C-30 -10 -36 -6 -46 -4Z', 4]],
  t_lamp: [['#7a2f4a', 'M-22 30H22L30 48H-30ZM-16 -48H16L20 -32H-20Z', 6], ['#ffb04a', 'M-20 -32H20C32 -4 30 14 22 30H-22C-30 14 -32 -4 -20 -32Z', 7], ['#e8432a', el(-4, 14, 13, 11), 0], ['#e8432a', el(8, -8, 9, 11), 0], ['#e8432a', el(-8, -20, 6), 0], ['#ffe08a', 'M-16 -26C-22 -8 -22 4 -18 16C-12 4 -12 -10 -10 -26Z', 0]],
  t_conch: [['#ffd8b0', 'M-46 10C-36 -30 6 -46 34 -34C50 -24 46 0 32 12C18 26 0 34 -14 44C-14 30 -26 20 -46 10Z', 7], ['#ff9a8a', 'M-6 34C-6 16 6 -6 34 -14C40 -4 30 8 22 14C10 24 2 28 -6 34Z', 5], ['#fff3e0', 'M-34 4C-24 -18 -4 -32 14 -32C0 -22 -14 -10 -20 8Z', 0], [N, 'M-26 -10Q-16 -4 -14 12M-6 -28Q2 -18 2 -4M16 -34Q24 -28 26 -16', 4, '#c8785a'], ['#7fdcf0', 'M-50 40Q-38 28 -26 38Q-14 48 -2 40V50H-50Z', 5]],
  t_plume: [['#2fae7a', 'M-30 44C-42 -4 -10 -44 38 -48C40 -8 20 28 -18 34Z', 7], ['#8ff0c0', 'M-18 22C-22 -8 2 -32 28 -38C24 -10 8 14 -18 22Z', 0], ['#e8483a', 'M14 -46C24 -48 32 -48 38 -48C40 -36 36 -24 32 -14C26 -26 20 -34 8 -42Z', 0], ['#ffd23f', el(17, -21, 7), 4], [INK, el(17, -21, 3), 0], [N, 'M-36 50Q-14 6 22 -30', 4.5, '#1a5a48']],
  t_genie: [['#7ab8ff', 'M4 -4C-8 -14 8 -20 0 -30C-6 -40 10 -50 22 -44C36 -38 30 -24 20 -22C12 -20 16 -12 14 -4Z', 6], ['#dff0ff', el(16, -36, 6, 5), 0], ['#ffc21a', 'M-48 -6C-36 -8 -30 0 -22 2C-10 -8 20 -10 32 4C40 2 48 6 46 16C44 26 34 26 26 26C16 36 -10 36 -20 24C-32 16 -40 8 -48 -6Z', 7], ['#fff0a0', 'M-14 6C-4 -2 12 -2 22 4C10 6 -2 8 -12 14Z', 0], ['#c8842a', 'M-18 34H22L28 46H-24Z', 6], ['#e8413a', el(4, 16, 6), 4]],
  t_yolk: [['#fff3da', 'M-34 4L-22 -8L-12 4L0 -10L12 4L22 -8L34 4C36 30 20 46 0 46C-20 46 -36 30 -34 4Z', 7], ['#ffc21a', el(0, -8, 23, 19), 6], ['#ffe88a', el(-8, -15, 7, 5), 0], ['#fff3da', 'M-34 6L-22 -6L-12 6L0 -8L12 6L22 -6L34 6C36 30 20 46 0 46C-20 46 -36 30 -34 6Z', 6], ['#e8d0a0', 'M32 12C32 32 18 42 0 42C-12 42 -22 38 -28 28C-4 36 26 32 32 12Z', 0], [N, 'M-14 20Q-10 14 -6 20M8 20Q12 14 16 20M-6 28Q1 34 8 28', 4]],
  t_jaw: [['#4f9a4a', 'M-46 -8C-40 -34 -8 -40 40 -30L48 -14L40 -6L-20 0Z', 7], ['#4f9a4a', 'M-46 4L-18 8L42 16L46 26C20 42 -34 40 -46 4Z', 7], ['#c84a5a', 'M-40 -4L38 -8L36 14L-18 6Z', 0], ['#fffdf0', 'M-22 -4L-15 11L-8 -5L0 11L8 -6L16 10L24 -7L31 7L38 -8Z', 4], ['#fffdf0', 'M-18 9L-10 -1L-3 11L6 1L14 13L22 3L30 15Z', 4], ['#7fc85a', 'M-32 -16C-20 -28 2 -30 20 -28C2 -24 -14 -18 -24 -12Z', 0], ['#ffe15a', el(-18, -28, 9), 5], [INK, el(-16, -28, 3.6), 0]],
  t_bone: [['#fff6e0', 'M-22 -30C-34 -42 -50 -30 -42 -18C-52 -12 -44 6 -32 0L16 34C12 46 28 54 34 42C48 44 52 28 40 22C34 12 28 14 24 18L-20 -14C-14 -20 -14 -26 -22 -30Z', 7], ['#e0cfa8', 'M-32 0L16 34C12 42 18 48 24 47C18 42 24 36 22 32L-26 -4Z', 0], ['#ffffff', 'M-38 -26C-34 -32 -28 -30 -26 -24C-32 -26 -34 -22 -38 -20Z', 0], ['#ffd23f', 'M20 -46L25 -32L40 -30L28 -20L32 -5L20 -14L8 -5L12 -20L0 -30L15 -32Z', 6]],
  t_heart: [['#e8315a', 'M0 44C-52 8 -46 -36 -18 -36C-8 -36 0 -28 0 -20C0 -28 8 -36 18 -36C46 -36 52 8 0 44Z', 7], ['#ff9ab0', 'M-32 -12C-32 -24 -24 -28 -16 -27C-24 -20 -26 -12 -24 -2Z', 0], [N, 'M-46 6H-20L-10 -10L2 22L12 -2L18 6H46', 6, '#fff3da'], ['#ffd23f', 'M-14 -34L-18 -52L-6 -44L0 -54L6 -44L18 -52L14 -34Z', 6]],
  t_doll: [['#c88a4a', 'M-40 -46H40V-36H-40Z', 6], ['#a8683a', 'M-5 -52H5V-28H-5Z', 5], [N, 'M-32 -36L-20 14M32 -36L20 14M0 -30V-20', 3, '#fff3da'], ['#e8b070', el(0, -8, 14, 13), 6], [INK, el(-5, -9, 2.5), 0], [INK, el(5, -9, 2.5), 0], [N, 'M-5 -1H5', 3], ['#d8322e', 'M-13 6H13L16 30H-16Z', 6], ['#e8b070', el(-21, 17, 6), 5], ['#e8b070', el(21, 17, 6), 5], ['#e8b070', 'M-13 30H-4V46H-14ZM4 30H13L14 46H4Z', 5]],
});
