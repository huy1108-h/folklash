// Đợt 92: Ghost of Runs Past (ván thua để lại một bóng ma cầm đúng đồ cũ của mình, ván sau gặp lại),
// Secondhand (vũ khí đem bán bị quái nhặt về xài) và đồ nguyền rủa (rất mạnh, kèm một cái giá).

/* ---------- quái cầm vũ khí: e.guns = [{ id, lv, i, t, a, swing, T }] ---------- */
const FANS = { no: [3, .2], cards: [3, .28], deadhand: [3, .3], phitieu: [2, .14], sauce: [3, .16], chakram: [2, .5], scaraken: [2, .5], paperjam: [3, .4], pizza: [3, .22], gourd: [3, .2] }; // [số viên, góc xoè]
const LOBS = new Set(['phao', 'den', 'globe', 'anvil', 'acme', 'sticky', 'tiki', 'tikitaka', 'stack', 'frozenpizza', 'ink', 'dieu', 'bua', 'squid', 'voodoo', 'monkey', 'harpoonado', 'chop', 'takeout', 'scones']), ROUND = new Set(['top', 'spin', 'overtop', 'bugout', 'dan', 'zeppelin', 'hatnarok', 'duriangray', 'poppers']);
const armKind = id => WEAPONS[id].melee || id === 'whip' || id === 'lash' ? 'slash' : LOBS.has(id) ? 'lob' : ROUND.has(id) ? 'round' : 'shot';
const armOf = L => L.map((w, i) => ({ ...gunCopy(w), i, t: 1 + i * .35, a: 0, swing: 0, T: .3 }));
const goodGuns = L => Array.isArray(L) && L.length > 0 && L.length <= 6 && L.every(g => goodRa(g) && WEAPONS[g.id] && [1, 2, 3, 4].includes(g.lv));
function throwOld(e, a, v, id, dmg) { if (hasRelic('r_glass')) v *= .55; if (W.bad.length < 160) W.bad.push({ by: e.id, old: 1, x: e.x + Math.cos(a) * 24, y: e.y + Math.sin(a) * 24, vx: Math.cos(a) * v, vy: Math.sin(a) * v, id, dmg, r: 12, t: 4 }); }
function stepArm(e, dt, d) {
  const n = e.guns.length, p = W.p, ghost = e.id === 'past0'; e.gap = Math.max(0, (e.gap || 0) - dt);
  for (const g of e.guns) {
    g.swing = Math.max(0, g.swing - dt); g.kick = Math.max(0, (g.kick || 0) - dt * 5); g.t -= dt; const a = Math.atan2(p.y - e.y, p.x - e.x), k = armKind(g.id), m = 1 + (g.lv - 1) * .08; if (!g.swing && !(g.wind > 0)) g.a = a;
    if (g.wind > 0) { if ((g.wind -= dt) <= 0) { g.wind = 0; g.swing = g.T = .28; if (!quiet('oldswing', .1)) noise(1500, 500, .1, .1, 1); } continue; }
    if (g.t > 0 || e.gap > 0 || d > (k === 'slash' ? 175 : 520)) continue;
    g.t = clamp(WEAPONS[g.id].cd * 1.8, 1.5, 4) * (ghost ? 1 + .2 * (n - 1) : 1.2) * (e.mad ? .72 : 1) * rnd(.9, 1.15); e.gap = .34; g.kick = 1;
    if (k === 'slash') { g.wind = .5; g.a = a; danger(e.x + Math.cos(a) * 74, e.y + Math.sin(a) * 74, 66, .52, e.dmg * 1.1 * m, { c: '#b9a6ff', by: e.id }); }
    else if (k === 'lob') danger(p.x, p.y, 64, 1.05, e.dmg * m, { c: '#b9a6ff', by: e.id, ic: g.id });
    else if (k === 'round') { const q = g.lv >= 3 ? 9 : 7, o = rnd(TAU); for (let i = 0; i < q; i++) throwOld(e, o + i / q * TAU, 150, g.id, e.dmg * .6 * m); ring(e.x, e.y, 70, '#b9a6ff', .25); }
    else { const [q, w] = FANS[g.id] || [1, 0]; for (let i = 0; i < q; i++) throwOld(e, a + (i - (q - 1) / 2) * w, q > 1 ? 215 : 265, g.id, e.dmg * (q > 1 ? .5 : .75) * m); }
  }
}

/* ---------- bóng ma của ván trước ---------- */
// META.past: { t, char, fit, guns, wave }. Đã hạ thì còn { t }. Hai máy khác nhau thì lấy bản mới hơn (xem mergeMeta).
const HAUNTS = [2, 4, 5, 7], hauntAt = w => HAUNTS.filter(q => q <= w).pop() ?? 2; // không trùng wave tinh anh hay trùm
const goodPast = q => !!q && CHARS[q.char] && goodGuns(q.guns) && q.wave >= 0 && isFinite(q.wave);
const plainRun = r => !r.rush && !r.daily && !r.gym && !isTale(r) && !isTour(r);
function newerPast(a, b) { return b && typeof b.t === 'number' && isFinite(b.t) && b.t > (a?.t || 0) && (goodPast(b) || !b.char) ? JSON.parse(JSON.stringify(b)) : a; }
function leaveGhost(r) { // thua ván thường từ wave 2 trở đi thì để lại bóng ma; trả về wave nó sẽ đợi
  if (!plainRun(r) || r.wave < 1 || !goodGuns(r.weapons)) return 0; META.past = { t: Date.now(), char: r.char, fit: skinNow(r.char), guns: r.weapons.map(gunCopy), gear: goodGear(r.gear), wave: Math.min(r.wave, 99), ...(evoOn(r) ? { evo: { on: 1 } } : {}), ...(nightOf(r) ? { moon: 1 } : {}) }; return hauntAt(r.wave) + 1;
}
function bookGhost(r) { // đầu ván: hẹn trước wave gặp
  if (!plainRun(r) || !goodPast(META.past)) return; r.haunt = JSON.parse(JSON.stringify(META.past)); r.haunt.at = hauntAt(r.haunt.wave); (r.omens ||= {})[r.haunt.at] = 'past';
}
// Là một điềm, nên shop báo trước sẵn. Giấu khỏi danh sách để không bị bốc ngẫu nhiên.
Object.defineProperty(OMENS, 'past', { enumerable: false, value: { name: 'Ghost of Runs Past', get s() { const h = G.run?.haunt; return h ? `Your last ${titleOf(h)} wants a rematch` : 'Someone you know'; }, get ic() { const h = G.run?.haunt; return h ? lookOf(h) : 'past0'; } } });
FOES.past0 = { name: 'Ghost of Runs Past', s: 'You, but bitter', hp: 360, spd: 98, dmg: 11.5, r: 24, size: 72, cash: 20, elite: 1, champ: 1, mind: 'past' }; FOECOL.past0 = '#b9a6ff';
function stepPast() {
  const h = G.run.haunt; if (!h || W.boss || W.over) return;
  if (omenIs('past') && !W.pastN && W.time > 4) { W.pastN = 1; mark('past0', 1.4); }
  for (const e of W.foes) if (e.id === 'past0' && !e.guns) { // vừa hiện hình: lấy đồ cũ ra; đồ càng xịn thì càng trâu
    const pow = h.guns.reduce((n, g) => n + g.lv, 0); e.hero = h.char; e.fit = h.fit || 0; if (evoOn(h)) e.evo = { on: 1 }; e.guns = armOf(h.guns); e.hp = e.hp0 *= clamp(.6 + pow * .045, .65, 1.35); e.t = 1; ring(e.x, e.y, 150, '#b9a6ff', .6); puff(e.x, e.y, '#d8ccff', 20); say(e.x, e.y - 60, 'Remember me?', '#d8ccff', 1); jolt(6); if (!G.manual) for (const [i, f] of [330, 311, 294, 277].entries()) tone(f, f * .97, .3, 'triangle', .07, i * .16);
  }
}
PACK.past = (e, d, ux, uy, dt) => { // giữ khoảng cách hợp với đồ đang cầm, lượn vòng, lâu lâu lộn một cái
  if (!e.guns) return [0, 0, 0]; const near = e.guns.filter(g => armKind(g.id) === 'slash').length * 2 > e.guns.length ? 105 : 250;
  if (!e.mad && e.hp < e.hp0 * .5) { e.mad = 1; say(e.x, e.y - 60, 'I almost had it!', '#ff9ad0', 1); ring(e.x, e.y, 200, '#ff9ad0', .5); jolt(6); for (let i = 0; i < 10; i++) throwOld(e, i / 10 * TAU, 170, e.guns[i % e.guns.length].id, e.dmg * .6); }
  if ((e.turn = (e.turn || 0) - dt) <= 0) { e.turn = rnd(1.4, 2.8); e.side = Math.random() < .5 ? 1 : -1; if (d < 420 && Math.random() < .55) e.roll = .3; }
  const s = e.side || 1; if (e.roll > 0) { e.roll -= dt; if (!calm && Math.random() < dt * 30) puff(e.x, e.y + 16, '#d8ccff', 1); return [-uy * s, ux * s, 3.4]; }
  const k = clamp((d - near) / 70, -1, 1), x = ux * k - uy * s * .7, y = uy * k + ux * s * .7, l = hyp(x, y) || 1; return [x / l, y / l, e.guns.some(g => g.wind > 0) ? .35 : 1];
};
function pastFall(e) {
  const r = G.run; if (e.id !== 'past0') return; say(e.x, e.y - 60, 'Finally...', '#d8ccff', 1); puff(e.x, e.y, '#d8ccff', 26); ring(e.x, e.y, 220, '#b9a6ff', .7); tally('ghosts'); earn(12); S.up();
  const best = [...(r.haunt?.guns || [])].sort((a, b) => b.lv + (b.ra || 0) - a.lv - (a.ra || 0) || WEAPONS[b.id].price - WEAPONS[a.id].price)[0]; if (best) { r.heir = gunCopy(best); toast(`${gunName(best)} is yours again!`); }
  if (r.haunt?.t === META.past?.t) META.past = { t: Date.now() }; delete r.haunt; saveMeta();
}
function dealHeir(r) { // món thừa kế nằm sẵn trong shop kế, miễn phí, khoá lại để không trôi mất khi đổi hàng
  const h = r.heir; if (!h) return; delete r.heir; const i = Math.max(0, r.offers.findIndex(o => !o.lock)); r.offers[i] = { ...gunCopy(h), gun: true, price: 0, lock: true, heir: 1 };
}
function drawPast(e) {
  const t = W.time + e.wob, id = dress(gait(lookOf({ char: e.hero, evo: e.evo }), { moving: 1 }, t), W.hauntWear), y = e.y - (calm ? 0 : 5 + Math.sin(t * 3) * 4), hot = e.flash > 0, o = { flip: e.face, rot: e.roll > 0 ? (e.side || 1) * (1 - e.roll / .3) * TAU : 0 }, f = e.f.size;
  shadow(e.x, e.y + 28, 23); cx.globalAlpha = .34; cx.fillStyle = e.mad ? '#ff9ad0' : '#cbbcff'; cx.fill(auraAt(e.x, y, 40, W.time * (calm ? 0 : .5))); cx.globalAlpha = 1; if (!calm) for (let i = 1; i < 4; i++) put(id, f, e.x - Math.sin(t * 2 + i) * 5 * i, y + i * 3, { ...o, white: '#8a72e8', a: .16 - i * .03 });
  put(id, f, e.x, y, { ...o, a: .9 }); put(id, f, e.x, y, { ...o, white: hot ? 1 : e.ice > 0 ? '#c8f0ff' : e.mad ? '#d86ac0' : '#9a86f0', a: hot ? .8 : .36 });
  if (!(e.ice > 0)) drawGuns(e, e.guns || [], .85); cx.fillStyle = INK; cx.fillRect(e.x - 42, e.y - 74, 84, 10); cx.fillStyle = '#a98cff'; cx.fillRect(e.x - 40, e.y - 72, 80 * clamp(e.hp / e.hp0, 0, 1), 6);
}
ACH.push({ id: 'ghosts', name: 'Closure', s: 'Defeat 3 of your own ghosts', ic: 'past0', need: 3, val: s => s.ghosts || 0, coin: 100 });

/* ---------- Secondhand: bán vũ khí thì có con quái mua lại ---------- */
function soldOff(r, w) { if (r.rush || !w) return; r.sold = [...(r.sold || []), gunCopy(w)].slice(-2); }
function stepSold() {
  const r = G.run, p = W.p; if (!r.sold?.length || W.boss || W.over || W.gym || W.time < 3.5 + 6 * (W.soldN || 0) || W.t < 8) return;
  const e = W.foes.filter(e => !e.dead && !(e.down > 0) && !e.f.elite && !e.f.prize && !e.f.steal && !e.f.split && !e.f.odd && !e.f.heals && !e.f.guard && !e.f.egg && !e.guns && !e.want && !e.mut && e.id !== 'mochi0' && !e.st && !(e.air > 0) && hyp(e.x - p.x, e.y - p.y) > 150).sort((a, b) => b.hp0 - a.hp0)[0]; if (!e) return;
  const w = r.sold.shift(); if (!r.sold.length) delete r.sold; W.soldN = (W.soldN || 0) + 1; e.guns = armOf([w]); e.back = sellPrice(w); e.hp0 *= 2.4; e.hp = e.hp0; ring(e.x, e.y, 90, '#b9a6ff', .5); say(e.x, e.y - e.f.size * .7, 'Mine now!', '#d8ccff', 1); toast(`Someone bought your ${gunName(w)}!`);
}
function soldFall(e) {
  if (!e.back) return; const n = Math.min(8, e.back), v = e.back / n; for (let i = 0; i < n; i++) W.drops.push({ id: 'ngoc', x: e.x, y: e.y, v, vx: Math.cos(i / n * TAU) * 180, vy: Math.sin(i / n * TAU) * 180, t: 0 }); say(e.x, e.y - 40, 'Refund!', '#ffd23f', 1); tally('refunds'); S.up(); jolt(4);
}
function drawArmed(e) { // quái thường cầm đồ cũ: quầng tím dưới chân, món đồ bay cạnh
  cx.globalAlpha = .55; cx.strokeStyle = '#b9a6ff'; cx.lineWidth = 4; cx.beginPath(); cx.ellipse(e.x, e.y + e.f.size * .42, e.r + 12, (e.r + 12) * .4, 0, 0, TAU); cx.stroke(); cx.globalAlpha = 1; if (!(e.ice > 0)) drawGuns(e, e.guns, 1);
  const w = e.f.size * .8, y = e.y - e.f.size * .62; cx.fillStyle = INK; cx.fillRect(e.x - w / 2 - 2, y - 2, w + 4, 9); cx.fillStyle = '#a98cff'; cx.fillRect(e.x - w / 2, y, w * clamp(e.hp / e.hp0, 0, 1), 5);
}
ACH.push({ id: 'refunds', name: 'No Refunds', s: 'Get your money back from 5 armed monsters', ic: 'i_fuse', need: 5, val: s => s.refunds || 0, coin: 80 });

function stepLegacy() { stepPast(); stepSold(); }
function legacyFall(e) { pastFall(e); soldFall(e); nemFall(e); }

/* ---------- đồ nguyền rủa ---------- */
Object.assign(ITEMS, {
  c_crown: { name: 'Heavy Crown', s: 'Nothing heals you', curse: 1, price: 26, desc: 'Double damage. Cursed: nothing can heal you anymore.', st: { dmg: 1, dry: 1 }, max: 1 },
  c_shoes: { name: 'The Red Shoes', s: 'Never stop dancing', curse: 1, price: 24, desc: '+30% attack speed, +25% move speed. Cursed: standing still costs 3 HP per second.', st: { as: .3, spd: .25, itch: 1 }, max: 1 },
  c_paw: { name: 'Monkey\'s Paw', s: 'Items come in pairs', curse: 1, price: 24, desc: 'Every item you buy comes with a free copy. Cursed: each copy costs 4 max HP.', st: { paw: 1 }, max: 1 },
  c_card: { name: 'Devil\'s Loyalty Card', s: 'Half price, paid in blood', curse: 1, price: 18, desc: 'Weapons and items are half price. Cursed: every purchase costs 4 HP.', st: { tab: 1 }, max: 1 },
});
const CURSED = Object.keys(ITEMS).filter(k => ITEMS[k].curse), CARD_HP = 4;
const cursed = r => CURSED.filter(k => r.items[k]), canHeal = r => r.hp < r.max && !r.items.c_crown;
const netPrice = (r, o) => o.gear ? o.heir || !o.price ? 0 : Math.max(1, o.price - gearWorth(r)(GEARS[o.id].slot)) : o.price, priceOf = (r, o) => Math.ceil(netPrice(r, o) * (r.items.c_card ? .5 : 1) * (r.items.n_card ? .75 : 1)), tooWeak = (r, o) => !!r.items.c_card && o.price > 0 && r.hp <= CARD_HP;
function dealCurse(r) { // thỉnh thoảng một món nguyền rủa chen vào ô đồ cuối
  if (r.wave < 2 || Math.random() > .2) return; const L = CURSED.filter(k => !r.items[k] && !r.offers.some(o => o.id === k)); let i = -1; r.offers.forEach((o, j) => { if (!o.gun && !o.gear && !o.lock && !ITEMS[o.id].boss) i = j; }); if (!L.length || i < 0 || r.offers.some(o => ITEMS[o.id]?.curse)) return;
  const id = pick(L); r.offers[i] = { id, gun: false, lv: 1, price: Math.round(ITEMS[id].price * (1 + .1 * r.wave) * 1.1 ** deep(r.wave)) };
}
function afterBuy(r, o) { // trả giá: thẻ quỷ trừ máu, chân khỉ cho thêm một món rồi lấy máu tối đa
  if (r.items.c_card && o.price > 0 && o.id !== 'c_card') r.hp = Math.max(1, r.hp - CARD_HP);
  if (!o.gun && !o.gear && r.items.c_paw && !ITEMS[o.id].curse && r.items[o.id] < (ITEMS[o.id].max || 99)) { r.items[o.id]++; r.boon ||= {}; r.boon.hp = (r.boon.hp || 0) - 4; syncHp(r); toast('A finger curls. ×2!'); }
}
function stepCurse(dt) { // giày đỏ: đứng yên thì mất máu, không tự giết mình
  const p = W.p; if (!W.s.itch || W.over || p.still < .35 || W.nap > 0) { W.itchT = .33; return; } if ((W.itchT = (W.itchT ?? .33) - dt) > 0) return; W.itchT = .33; if (p.hp > 1) { p.hp = Math.max(1, p.hp - 1); say(p.x, p.y - 44, '−1', '#ff6a5a'); puff(p.x, p.y + 26, '#e8315a', 2); }
}
ACH.push({ id: 'curse', name: 'Fine Print', s: 'Win a run with a cursed item', ic: 'c_crown', need: 1, val: s => s.cursewin || 0, coin: 80 });

Object.assign(ART, {
  past0: [['#b9a6ff', 'M-34 40V-8Q-34 -44 0 -44Q34 -44 34 -8V40L22 28L11 42L0 28L-11 42L-22 28Z', 7], ['#e4dcff', 'M-24 -10Q-24 -34 -4 -36Q-16 -26 -16 -8Z', 0], [INK, el(-12, -8, 6, 8), 0], [INK, el(12, -8, 6, 8), 0], ['#fff', el(-10, -11, 2.4), 0], ['#fff', el(14, -11, 2.4), 0], [N, 'M-9 12Q0 4 9 12', 5]],
  c_crown: [['#3a2a50', 'M-40 26L-46 -24L-22 -2L0 -38L22 -2L46 -24L40 26Z', 7], ['#8a5ad0', 'M-31 18L-35 -8L-20 8L0 -22L20 8L35 -8L31 18Z', 0], ['#e8315a', el(0, 8, 9), 5], ['#3a2a50', 'M-42 26H42V40H-42Z', 7], ['#c9a6ff', 'M-34 30H34V34H-34Z', 0], ['#e8315a', 'M-24 40Q-30 52 -24 52Q-18 52 -24 40M22 40Q16 50 22 50Q28 50 22 40', 3]],
  c_shoes: [['#d8203e', 'M-46 -4Q-40 -22 -28 -14Q-16 2 4 6Q22 8 24 20Q22 28 8 28H-30Q-34 28 -34 20L-38 28H-46Z', 7], ['#ff8a9a', 'M-36 -10Q-30 -14 -26 -6Q-14 6 2 10Q-14 14 -26 6Z', 0], ['#d8203e', 'M-10 -26Q-2 -44 10 -36Q20 -20 38 -18Q50 -12 48 -2Q44 4 30 4Q8 2 -2 -12L-6 -4H-12Z', 7], ['#ff8a9a', 'M0 -32Q6 -34 12 -26Q20 -16 32 -12Q18 -10 8 -18Z', 0], [N, 'M-30 38Q-20 44 -10 38M10 38Q20 44 30 38', 4, '#8a5ad0']],
  c_paw: [['#6a4a34', 'M-16 46V14Q-30 6 -28 -8L-34 -30Q-32 -40 -24 -34L-17 -14L-15 -40Q-10 -50 -4 -40L-3 -14L6 -42Q14 -48 17 -38L12 -10L26 -28Q36 -30 33 -20L20 6Q18 14 16 18V46Z', 7], ['#a87a58', 'M-12 4Q0 -6 10 4Q8 16 0 16Q-10 16 -12 4Z', 0], ['#8a5ad0', 'M-20 30H20V42H-20Z', 6], ['#ffd23f', el(0, 36, 4), 0]],
  c_card: [['#a3142e', 'M-44 -28H44V28H-44Z', 7], ['#e8415a', 'M-36 -20H36V-6H-36Z', 0], ['#2a1512', 'M-44 -2H44V8H-44Z', 0], ['#ffd23f', 'M20 14H36V20H20Z', 0], ['#ffd23f', 'M-34 -34Q-36 -48 -24 -48Q-26 -40 -20 -34M34 -34Q36 -48 24 -48Q26 -40 20 -34', 5], ['#fff3da', el(-28, 17, 4), 0], ['#fff3da', el(-14, 17, 4), 0], ['#fff3da', el(0, 17, 4), 0]],
});
