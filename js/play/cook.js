// Too Many Cooks (đợt 137): thả ba món đồ vào nồi trong shop, nấu thành một món ăn có sức mạnh riêng. Mỗi lần ghé shop nấu được một nồi.
// Mỗi món đồ có một vị (TASTE). Hai món cùng vị ra món của vị đó cấp 1, cả ba cùng vị thì cấp 2, ba vị khác nhau ra Pot Luck.
// Món đặc biệt (`mix`): đúng hai món chính, món thứ ba gì cũng được. Nấu lại món đang có thì nó lên cấp (tối đa 3).
// run.dish = [{ k, lv }], tối đa DISH_MAX món; run.cooked = lần ghé shop đã nấu. Trong trận mọi thứ nằm ở W.dish (chỉ số và chuỗi).
const FLAVOR = { hot: ['Spicy', 'fl_hot'], sweet: ['Sweet', 'fl_sweet'], zest: ['Zesty', 'fl_zest'], funk: ['Funky', 'fl_funk'] }, DISH_MAX = 3;
const TASTE = {}; for (const [f, L] of Object.entries({
  hot: 'ta ot gang mong hai daruma domino beaker matna', sweet: 'nimbus pho banhchung keodeo lunch dough banhquy dream lixi heo',
  zest: 'cafe hia veso spritz popcorn denroi medal chuoihat matkinh', funk: 'rcoat khien namcham cobonla nocran canoc matxanh meo mamtom banxoay sumo' })) for (const k of L.split(' ')) TASTE[k] = f;
const pcd = v => Math.round(v * 100) + '%';
// v: độ mạnh ba cấp. Số sát thương nhân với chỉ số và wave qua ultD(), câu mô tả ghi con số gốc đã nhân (dishText)
const DISH = {
  hotpot: { fl: 'hot', name: 'Hot Pot', hit: 1, st: { dmg: .1 }, v: [24, 36, 54], t: d => `Every 7 seconds it boils over: ${d} damage and fire all around you` },
  desserts: { fl: 'sweet', name: 'Just Desserts', st: { hp: 10 }, v: [.5, .65, .8], t: v => `Get hurt and a cake flies off. Grab it in time to win back ${pcd(v)} of the HP` },
  fastfood: { fl: 'zest', name: 'Fast Food', st: { as: .08 }, v: [.35, .5, .65], t: v => `Every 15 enemies you beat: +${pcd(v)} move and attack speed for 4 seconds` },
  fishy: { fl: 'funk', name: 'Something Fishy', st: { armor: 1, hp: 5 }, v: [1, 2, 3], t: v => `Every 6 seconds the smell shoves enemies back and poisons them${v > 1 ? ` ${v} times` : ''}` },
  potluck: { name: 'Pot Luck', st: { dmg: .06, hp: 6 }, v: [1, 2, 3], t: () => 'Every wave it turns into another dish: Spicy, Sweet, Zesty or Funky' },
  phoreal: { mix: ['pho', 'ot'], name: 'Pho Real', hit: 1, st: { hp: 10, regen: .2 }, v: [20, 30, 45], t: d => `Every time you heal, enemies close to you get scalded for ${d}` },
  espresso: { mix: ['cafe', 'spritz'], name: 'Espresso Yourself', st: { as: .12 }, v: [.6, .9, 1.2], t: v => `Your ultimate also gives +${pcd(v)} attack speed for 5 seconds` },
  winging: { mix: ['hia', 'popcorn'], name: 'Wing Dynasty', hit: 1, st: { spd: .06, as: .06 }, v: [13, 20, 30], t: d => `While you move, you keep throwing chicken wings for ${d}` },
  smore: { mix: ['keodeo', 'banhquy'], name: 'Want S’more', st: { hp: 8, dmg: .05 }, v: [.16, .24, .36], t: v => `Every 25 enemies you beat: +2% damage for the rest of the run, up to +${pcd(v)}` },
  knuckle: { mix: ['gang', 'dough'], name: 'Knuckle Sandwich', hit: 1, st: { dmg: .12 }, v: [52, 78, 115], t: d => `Every 4 seconds a giant fist drops on the toughest enemy near you for ${d}` },
  humble: { mix: ['hai', 'daruma'], name: 'Humble Pie', st: { hp: 12, dmg: .05 }, v: [.35, .45, .55], t: v => `The lower your HP, the less it hurts, up to −${pcd(v)} damage taken` },
  snack: { mix: ['dream', 'lunch'], name: 'Snack to the Future', st: { hp: 14 }, v: [2, 3, 4], t: v => `Your ultimate drops ${v} hearts around you` },
  nuggets: { mix: ['heo', 'lixi'], name: 'Golden Nuggets', st: { cash: .12, dmg: .06 }, v: [.2, .3, .42], t: v => `+1% damage for every 8 gems you carry, up to +${pcd(v)}` },
  acquired: { mix: ['mamtom', 'nocran'], name: 'Acquired Taste', hit: 1, st: { dmg: .08, hp: 5 }, v: [12, 18, 27], t: d => `Poisoned enemies burst when they fall: ${d} damage and poison for everyone close` },
  ships: { mix: ['canoc', 'khien'], name: 'Fish and Ships', hit: 1, st: { armor: 3 }, v: [42, 63, 92], t: d => `Every 8 seconds a ship sails through the crowd and rams everyone for ${d}` },
  lettuce: { mix: ['cobonla', 'chuoihat'], name: 'Lettuce Pray', hit: 1, st: { hp: 8, crit: .05 }, v: [22, 33, 50], t: d => `Stand still and light strikes an enemy for ${d} again and again` },
  whey: { mix: ['ta', 'sumo'], name: 'Whey Too Much', hit: 1, st: { hp: 14, dmg: .05 }, v: [20, 30, 45], t: d => `You get bigger. Bumping into enemies hits them for ${d}` },
};
const BASIC = Object.keys(DISH).filter(k => DISH[k].fl), dishPic = k => 'd_' + k, dishNew = k => !META.st.dish?.[k];

/* ---------- trong shop ---------- */
const potOk = k => !!TASTE[k], potN = r => Object.entries(r.items).reduce((n, [k, v]) => n + (potOk(k) ? v : 0), 0), dishesOf = r => r.dish || [];
const potDay = r => r.rush ? 'r' + r.rush.n : r.wave, potDone = r => r.cooked === potDay(r);
function dishOf(L) { // ba mã đồ → món ra lò
  const s = Object.keys(DISH).find(k => DISH[k].mix?.every(q => L.includes(q))); if (s) return { k: s, lv: 1 };
  const n = {}; for (const k of L) n[TASTE[k]] = (n[TASTE[k]] || 0) + 1; const f = Object.keys(n).find(q => n[q] > 1); return f ? { k: BASIC.find(k => DISH[k].fl === f), lv: n[f] - 1 } : { k: 'potluck', lv: 1 };
}
function plate(r, q) { // món q lên bàn: { L mới, i chỗ nằm, old món bị thay hay lên cấp }
  const L = dishesOf(r).map(z => ({ ...z })), at = L.findIndex(z => z.k === q.k); if (at >= 0) { const old = { ...L[at] }; L[at].lv = Math.min(3, Math.max(old.lv + 1, q.lv)); return { L, i: at, old, up: 1 }; }
  if (L.length < DISH_MAX) return { L: [...L, q], i: L.length }; let i = 0; L.forEach((z, j) => { if (z.lv < L[i].lv) i = j; }); const old = L[i]; L[i] = q; return { L, i, old };
}
const potHas = (r, L) => { const n = {}; return L.every(k => (n[k] = (n[k] || 0) + 1) <= (r.items[k] || 0) && potOk(k)); };
function cookUp(r, L) {
  if (potDone(r) || L.length !== 3 || !potHas(r, L)) return; const q = dishOf(L), z = plate(r, q); if (z.up && z.old.lv >= 3) return; for (const k of L) if (--r.items[k] <= 0) delete r.items[k];
  r.dish = z.L; r.cooked = potDay(r); syncHp(r); flag('dish', q.k); tally('cooked'); if (z.L.length >= DISH_MAX) peak('table', 1); return z.i;
}
const mixWith = (r, id) => TASTE[id] && Object.keys(DISH).find(k => DISH[k].mix?.includes(id) && DISH[k].mix.every(q => q === id || r.items[q])); // món đang bày ráp được công thức với món đang giữ
const dishNum = (q, r) => { const d = DISH[q.k], v = d.v[q.lv - 1]; return d.hit ? Math.max(1, Math.round(v * (r ? stats(r).dmg * (1 + .3 * r.wave) : 1))) : v; }, dishText = (q, r = G.run) => DISH[q.k].t(dishNum(q, r));
const dishAdd = (r, add) => { for (const q of dishesOf(r)) add(DISH[q.k].st, q.lv); }, dishSt = q => Object.fromEntries(Object.entries(DISH[q.k].st).map(([k, v]) => [k, v * q.lv])); // món nào cũng no bụng: cộng chỉ số theo cấp
function goodDish(r) {
  if (r.dish) r.dish = (Array.isArray(r.dish) ? r.dish : []).filter((q, i, L) => q && Object.hasOwn(DISH, q.k) && [1, 2, 3].includes(q.lv) && L.findIndex(z => z?.k === q.k) === i).slice(0, DISH_MAX); if (!r.dish?.length) delete r.dish;
  if (r.smore && !(r.smore.n >= 0 && r.smore.up >= 0 && isFinite(r.smore.n + r.smore.up))) delete r.smore; const d = r.fight?.dish; if (d && !(typeof d.on === 'object' && d.on && Object.entries(d.on).every(([k, v]) => Object.hasOwn(DISH, k) && [1, 2, 3].includes(v)) && ['hot', 'rush', 'n', 'fish', 'cakeCd', 'pho', 'esp', 'wing', 'fist', 'ship', 'pray', 'sid'].every(k => isFinite(d[k])))) delete r.fight.dish;
}

/* ---------- nồi: giao diện ---------- */
let pot = [];
const dishTiles = r => dishesOf(r).map((q, i) => `<button class="it dish" data-k="ds${i}" data-info="ds:${i}" aria-label="${DISH[q.k].name} level ${q.lv}">${img(dishPic(q.k), 100)}${q.lv > 1 ? `<b>${q.lv}</b>` : ''}</button>`).join('');
const potTile = r => potN(r) < 3 || r.vil ? '' : `<button class="it potb ${potDone(r) ? 'cold' : 'on'}" data-k="pot" data-info="pot" title="${potDone(r) ? 'The pot is empty. Come back after the next wave' : 'Cook 3 items into a dish'}" aria-label="Cooking pot">${img(potDone(r) ? 'i_potx' : 'i_pot', 100)}</button>`;
const flIc = f => ic(FLAVOR[f][1], FLAVOR[f][0]), mixRow = k => { const d = DISH[k]; return d.mix ? d.mix.map(q => ic(q, ITEMS[q].name)).join('<i>+</i>') + '<i>+</i><em title="Any item">?</em>' : d.fl ? flIc(d.fl).repeat(2) + '<em title="Any item">?</em>' : BASIC.slice(0, 3).map(q => flIc(DISH[q].fl)).join(''); };
function potCard(r) { // món sắp ra lò, hoặc lời nhắc
  if (potDone(r)) return `<div class="pcard"><p>${ic('i_potx')}The stove needs a break. Fight a wave first.</p></div>`; if (pot.length < 3) { const near = pot.length === 2 && Object.keys(DISH).find(k => DISH[k].mix?.every(q => pot.includes(q))); return near ? `<div class="pcard new">${img(dishPic(near), 100)}<div><b>${dishNew(near) ? '???' : DISH[near].name}</b><p>Secret recipe! Any third item will do</p></div></div>` : `<div class="pcard"><p>${pot.length ? '2 of the same taste make a dish. 3 make it stronger' : 'Pick 3 items you can live without'}</p></div>`; }
  const q = dishOf(pot), z = plate(r, q), lv = z.L[z.i].lv, hid = DISH[q.k].mix && dishNew(q.k), full = z.up && z.old.lv >= 3; return `<div class="pcard ${hid ? 'new' : ''}">${img(dishPic(q.k), 100)}<div><b>${hid ? '???' : DISH[q.k].name}</b><p>${hid ? 'A secret recipe!' : dishText({ k: q.k, lv }, r)}</p><span class="bon">${hid ? '' : chips(dishSt({ k: q.k, lv }))}${full ? '<span class="chip neg">Already at level 3</span>' : z.up ? `<span class="chip pos">Level ${z.old.lv} → ${lv}</span>` : `${lv > 1 ? `<span class="chip pos">Level ${lv}</span>` : ''}${z.old ? `<span class="chip neg">Replaces ${DISH[z.old.k].name}</span>` : ''}`}</span></div></div>`;
}
function potInfo(r) {
  pot = pot.filter((k, i) => potHas(r, pot.slice(0, i + 1))); const left = k => r.items[k] - pot.filter(q => q === k).length, L = Object.keys(r.items).filter(potOk).sort((a, b) => Object.keys(FLAVOR).indexOf(TASTE[a]) - Object.keys(FLAVOR).indexOf(TASTE[b])), off = potDone(r), z = pot.length === 3 && plate(r, dishOf(pot)), no = off || !z || z.up && z.old.lv >= 3;
  return `<h2>What’s cooking?</h2><div class="potx"><span class="potpic ${pot.length ? 'hot' : ''}">${img(off ? 'i_potx' : 'i_pot', 130)}</span>${[0, 1, 2].map(i => pot[i] ? `<button class="ing" data-unpot="${i}" aria-label="Take out ${ITEMS[pot[i]].name}">${img(pot[i], 100)}${flIc(TASTE[pot[i]])}</button>` : '<span class="ing none"></span>').join('')}</div>${potCard(r)}
  <div class="pantry">${L.map(k => `<button class="it" data-pot="${k}" ${off || pot.length > 2 || left(k) < 1 ? 'disabled' : ''} title="${ITEMS[k].name}: ${FLAVOR[TASTE[k]][0]}" aria-label="${ITEMS[k].name}, ${FLAVOR[TASTE[k]][0]}, ${left(k)} left">${img(k, 100)}${flIc(TASTE[k])}${r.items[k] > 1 ? `<b>${left(k)}</b>` : ''}</button>`).join('')}</div><button class="gold cookb" data-act="cook" ${no ? 'disabled' : ''}>${ic('i_pot')}Cook</button>`;
}
function potTap(d) { // bỏ vào, lấy ra: chỉ vẽ lại ruột bảng để bảng khỏi nảy
  const r = G.run; if (d.pot) { if (pot.length < 3) pot.push(d.pot); } else pot.splice(+d.unpot, 1); S.buy(); const c = $('info').querySelector('.card'), x = c.querySelector('.x'), top = c.scrollTop, key = d.pot; c.innerHTML = potInfo(r); c.prepend(x); c.scrollTop = top; fillIcons?.(); (c.querySelector('.cookb:not([disabled])') && pot.length === 3 ? c.querySelector('.cookb') : c.querySelector(`[data-pot="${key}"]:not([disabled])`) || c.querySelector('[data-pot]:not([disabled])') || x).focus({ preventScroll: true });
}
function potCook() { const r = G.run, i = cookUp(r, pot); if (i === undefined) return; pot = []; S.up(); S.lute?.(); fresh = 'dish'; drawShop(); openInfo('ds:' + i); }
const dishInfo = (q, r) => `${img(dishPic(q.k), 130)}<h2>${DISH[q.k].name}</h2><div class="mixr">${mixRow(q.k)}</div><div class="chips">${chips(dishSt(q))}</div><p>${dishText(q, r)}</p>${r ? `<p class="dlv"><b>Level ${q.lv}</b>${q.lv < 3 ? 'Cook it again to make it stronger' : 'As good as it gets'}</p>` : ''}`;
const dishBook = () => `<h2>Dishes <small>${cnt(META.st.dish)}/${Object.keys(DISH).length}</small></h2>${Object.keys(DISH).map(k => { const on = !dishNew(k); return `<article class="ach dishr ${on ? '' : 'dark'}"><button class="slot" data-info="dk:${k}" data-k="dk${k}" aria-label="${on ? DISH[k].name : 'Not cooked yet'}">${img(dishPic(k), 100)}</button><div><b>${on ? DISH[k].name : '???'}</b><span class="mixr">${mixRow(k)}</span></div></article>`; }).join('')}`;
const dishPage = k => dishNew(k) ? `<span class="tl dark big">${img(dishPic(k), 130)}</span><h2>???</h2><div class="mixr">${mixRow(k)}</div><p>Cook it in the shop to fill this in</p>` : dishInfo({ k, lv: 1 }, null);

/* ---------- trong trận ---------- */
function newDish(run) {
  const on = {}; for (const q of dishesOf(run)) { const k = q.k === 'potluck' ? pick(BASIC.filter(b => !dishesOf(run).some(z => z.k === b))) || 'hotpot' : q.k; on[k] = Math.max(on[k] || 0, q.lv); }
  return { on, luck: dishesOf(run).some(q => q.k === 'potluck') ? Object.keys(on).find(k => !dishesOf(run).some(q => q.k === k)) || '' : '', hot: 3, rush: 0, n: 0, fish: 2, cake: 0, cakeCd: 0, pho: 0, esp: 0, wing: 0, fist: 2, fall: 0, ship: 4, sail: 0, sid: 0, pray: 0 };
}
const dishV = k => { const l = W.dish?.on[k]; return l ? DISH[k].v[l - 1] : 0; };
const dishPace = () => W.dish?.rush > 0 ? 1 + dishV('fastfood') : 1, dishAs = () => W.dish ? (W.dish.rush > 0 ? dishV('fastfood') : 0) + (W.dish.esp > 0 ? dishV('espresso') : 0) : 0;
const dishDmg = () => W.dish ? (dishV('smore') ? Math.min(dishV('smore'), (G.run.smore?.up || 0) * .02) : 0) + (dishV('nuggets') ? Math.min(dishV('nuggets'), Math.floor(G.run.cash / 8) * .01) : 0) : 0;
const dishTake = d => d * (1 - dishV('humble') * wounded()), dishBig = () => dishV('whey') ? 1.16 : 1;
function dishHurt(d) { // vừa mất d máu: chiếc bánh văng ra
  const q = W.dish, v = dishV('desserts'); if (!v || q.cake || q.cakeCd > 0 || W.p.hp <= 0) return; const p = W.p, c = Math.atan2(-p.y, -p.x) + rnd(-1.1, 1.1); q.cake = { x: p.x, y: p.y, tx: p.x + Math.cos(c) * 135, ty: p.y + Math.sin(c) * 135, v: Math.max(1, Math.round(d * v)), t: 5 };
}
function dishHeal() { // vừa hồi máu
  const q = W.dish, v = dishV('phoreal'); if (!v || q.pho > 0 || W.over) return; q.pho = .8; const p = W.p; ring(p.x, p.y, 135, '#ffb070', .3); puff(p.x, p.y - 10, '#fff3e0', 6); for (const e of foesIn(135)) { hurtFoe(e, v * ultD(), ...away(e, 120), { c: '#ffc890', dot: 1 }); }
}
const away = (e, k) => { const x = e.x - W.p.x, y = e.y - W.p.y, l = hyp(x, y) || 1; return [x / l * k, y / l * k]; };
function dishUlt() { const n = dishV('snack'); if (n) for (let i = 0, a = rnd(TAU); i < n; i++) W.drops.push({ id: 'timmau', x: W.p.x + Math.cos(a + i / n * TAU) * 70, y: W.p.y + Math.sin(a + i / n * TAU) * 70, v: CFG.heartHp, vx: 0, vy: 0, t: 0 }); if (dishV('espresso')) W.dish.esp = 5; }
function dishKill(e) {
  const q = W.dish; if (!q || W.over) return; q.n++; if (dishV('fastfood') && q.n % 15 === 0) { q.rush = 4; ring(W.p.x, W.p.y, 90, '#ffd23f', .3); if (!quiet('ffood', .5)) { tone(660, 990, .09, 'square', .04); tone(990, 1320, .09, 'square', .03); } }
  if (dishV('smore')) { const s = G.run.smore ||= { n: 0, up: 0 }; if (++s.n >= 25) { s.n = 0; if (s.up * .02 < dishV('smore')) { s.up++; say(W.p.x, W.p.y - 50, '+2%', '#ffcf9a', 1); } } }
  const v = dishV('acquired'); if (v && e.psn > 0 && !e.pal) { ring(e.x, e.y, 100, '#9ad04f', .3); puff(e.x, e.y, '#9ad04f', 6); for (const z of foesIn(100, e.x, e.y)) if (z !== e && !z.dead) { afflict(z, 'poison', v * ultD()); hurtFoe(z, v * ultD(), 0, 0, { dot: 1, c: '#c8f08a' }); } }
}
function stepCook(dt) {
  const q = W.dish; if (!q || !Object.keys(q.on).length) return; const p = W.p, D = ultD(); for (const k of ['rush', 'cakeCd', 'pho', 'esp']) q[k] = Math.max(0, q[k] - dt); let v;
  if ((v = dishV('hotpot')) && (q.hot -= dt) <= 0) { const L = foesIn(160); if (!L.length) q.hot = .25; else { q.hot = 7; ring(p.x, p.y, 160, '#ff7a2e', .4); W.fx.push({ k: 'flash', x: p.x, y: p.y, r: 110, t: .12, T: .12 }); puff(p.x, p.y, '#ff9a3d', 12); puff(p.x, p.y, '#ffd23f', 8); for (const e of L) { hurtFoe(e, v * D, ...away(e, 220), { c: '#ffb35a', big: 1 }); if (!e.dead) afflict(e, 'burn', v * D); } if (!quiet('hpot', .2)) { noise(900, 260, .3, .2, 1); tone(160, 70, .25, 'sine', .1); } } }
  if ((v = dishV('fishy')) && (q.fish -= dt) <= 0) { const L = foesIn(185); if (!L.length) q.fish = .25; else { q.fish = 6; ring(p.x, p.y, 185, '#8fc45a', .5); puff(p.x, p.y, '#b4d86a', 14); for (const e of L) { for (let i = 0; i < v; i++) afflict(e, 'poison', 8 * D); afflict(e, 'slow'); hurtFoe(e, 3 * D, ...away(e, 460), { c: '#c8f08a' }); } if (!quiet('fish', .2)) { tone(300, 110, .3, 'sawtooth', .05); noise(500, 300, .25, .12, 1); } } }
  if (q.cake) { const c = q.cake; c.t -= dt; c.x += (c.tx - c.x) * Math.min(1, dt * 7); c.y += (c.ty - c.y) * Math.min(1, dt * 7); if (c.t < 4.5 && hyp(c.x - p.x, c.y - p.y) < 48) { q.cake = 0; q.cakeCd = 3; heal(c.v); puff(c.x, c.y, '#ffb8d8', 9); ring(p.x, p.y, 70, '#ffb8d8', .3); if (!quiet('cake', .1)) { tone(700, 1050, .1, 'triangle', .08); tone(1050, 1400, .12, 'triangle', .06); } } else if (c.t <= 0) { q.cake = 0; q.cakeCd = 3; puff(c.x, c.y, '#d8b8c8', 5); } }
  if ((v = dishV('winging')) && p.moving && (q.wing -= dt) <= 0) { const e = nearest(p.x, p.y, 430); if (!e) q.wing = .15; else { q.wing = .85; const a = Math.atan2(e.y - p.y, e.x - p.x); shot({ id: 'd_wing', x: p.x, y: p.y - 8, vx: Math.cos(a) * 560, vy: Math.sin(a) * 560, t: .85, dmg: v * D, size: 34, r: 12, pierce: 0, rot: a, spin: 14, o: { c: '#ffd9a0' } }); if (!quiet('wing', .1)) noise(1600, 900, .06, .08, 1.5); } }
  if ((v = dishV('knuckle'))) { if (q.fall) { const f = q.fall; f.t -= dt; if (f.t <= 0) { q.fall = 0; ring(f.x, f.y, 82, '#ffe0a8', .3); puff(f.x, f.y + 14, '#d8b070', 12); jolt(6); S.boom(); for (const e of foesIn(82, f.x, f.y)) { hurtFoe(e, v * D * (hyp(e.x - f.x, e.y - f.y) < 40 + e.r ? 1 : .5), 0, 0, { big: 1, c: '#ffe0a8' }); if (!e.dead) afflict(e, 'stun'); } } } else if ((q.fist -= dt) <= 0) { const e = foesIn(290).sort((a, b) => b.hp - a.hp)[0]; if (!e) q.fist = .25; else { q.fist = 4; q.fall = { x: e.x, y: e.y, t: .42 }; } } }
  if ((v = dishV('ships'))) { if (q.sail) { const s = q.sail; s.x += s.v * dt; s.t -= dt; for (const e of W.foes) if (!e.dead && !(e.down > 0) && e.shp !== s.n && Math.abs(e.x - s.x) < 58 + e.r && Math.abs(e.y - s.y) < 46 + e.r) { e.shp = s.n; hurtFoe(e, v * D, Math.sign(s.v) * 420, (e.y - s.y) * 4, { big: 1, c: '#a8e0ff' }); } if (Math.random() < dt * 26) puff(s.x - Math.sign(s.v) * 44, s.y + 30, '#bfe8ff', 1); if (s.t <= 0) q.sail = 0; } else if ((q.ship -= dt) <= 0) { const e = foesIn(620); if (!e.length) q.ship = .4; else { q.ship = 8; const y = e.reduce((n, z) => n + z.y, 0) / e.length, f = Math.random() < .5 ? 1 : -1; q.sail = { x: p.x - f * 560, y, v: f * 560, t: 2, n: ++q.sid + 1 }; if (!quiet('ship', .5)) tone(196, 147, .5, 'sawtooth', .05); } } }
  if ((v = dishV('lettuce'))) { if (p.still < .7) q.pray = 0; else if ((q.pray -= dt) <= 0) { const L = foesIn(430); if (!L.length) q.pray = .2; else { q.pray = .7; const e = pick(L); W.fx.push({ k: 'beam', x: e.x, y: e.y, a: -Math.PI / 2, l: 420, r: 17, c: '#ffe98a', t: .22, T: .22 }); ring(e.x, e.y + 8, 46, '#fff2b0', .3); hurtFoe(e, v * D, 0, 0, { big: 1, c: '#fff2b0' }); if (!quiet('pray', .1)) { tone(880, 1320, .16, 'sine', .06); tone(1320, 1760, .2, 'sine', .04); } } } }
  if ((v = dishV('whey'))) for (const e of foesIn(50)) if (!((e.whey || 0) > W.time)) { e.whey = W.time + .55; hurtFoe(e, v * D, ...away(e, 380), { big: 1, c: '#ffe9c0' }); }
}
function drawCookLow() {
  const q = W.dish; if (!q || W.lost) return; if (q.fall) { const f = q.fall, u = 1 - f.t / .42; cx.globalAlpha = .4; cx.fillStyle = '#201420'; cx.beginPath(); cx.ellipse(f.x, f.y + 16, 20 + 44 * u, 8 + 17 * u, 0, 0, TAU); cx.fill(); cx.globalAlpha = 1; }
  if (q.rush > 0 && !calm) { cx.globalAlpha = Math.min(.6, q.rush); cx.strokeStyle = '#ffd23f'; cx.lineWidth = 3; for (let i = 0; i < 3; i++) { const y = W.p.y - 12 + i * 15, x = W.p.x - W.p.face * (32 + (W.time * 200 + i * 23) % 26); cx.beginPath(); cx.moveTo(x, y); cx.lineTo(x - W.p.face * 18, y); cx.stroke(); } cx.globalAlpha = 1; }
}
function drawCookTop() {
  const q = W.dish; if (!q || W.lost) return;
  if (q.cake) { const c = q.cake; if (c.t > 1.4 || Math.sin(c.t * 18) > -.3) { cx.globalAlpha = .55; cx.strokeStyle = '#ffb8d8'; cx.lineWidth = 4; cx.beginPath(); cx.ellipse(c.x, c.y + 14, 30, 12, 0, -Math.PI / 2, -Math.PI / 2 + TAU * c.t / 5); cx.stroke(); cx.globalAlpha = 1; put('d_cake', 48, c.x, c.y - (calm ? 0 : 5 * Math.abs(Math.sin(W.time * 5)))); } }
  if (q.sail) { const s = q.sail; put('d_ship', 132, s.x, s.y - 8 + (calm ? 0 : 4 * Math.sin(W.time * 6)), { flip: Math.sign(s.v), rot: calm ? 0 : .05 * Math.sin(W.time * 5) }); } if (q.fall) { const u = 1 - q.fall.t / .42; put('d_fist', 104, q.fall.x, q.fall.y - 26 - 330 * (1 - u * u), { a: Math.min(1, u * 4) }); }
}

/* ---------- hình ---------- */
{ const bowl = (c, d) => [[c, 'M-42 0H42Q38 38 16 42H-16Q-38 38 -42 0Z'], [d, 'M-36 14Q-28 34 -12 38H-16Q-34 34 -38 8Z', 0]], steam = (x, y) => [N, `M${x} ${y}q-7 -8 0 -15t0 -13`, 4, '#ffffff'], plateA = [['#dfe8f0', el(0, 32, 46, 12)], ['#ffffff', el(0, 29, 35, 7.5), 0]];
  Object.assign(ART, {
    i_pot: [[N, 'M-44 0H44', 9], ['#5a6478', 'M-36 -8H36V26Q36 42 20 42H-20Q-36 42 -36 26Z'], ['#7c8aa2', 'M-30 -2H-20V34Q-30 32 -30 22Z', 0], ['#f2a03a', el(0, -9, 36, 10)], ['#ffd27a', el(-12, -11, 7, 4), 0], ['#e8462e', el(12, -8, 7, 4), 2.5], ['#6fb04a', el(0, -5, 5, 3), 2], steam(-14, -24), steam(12, -22)],
    i_potx: [[N, 'M-44 0H44', 9], ['#5a6478', 'M-36 -8H36V26Q36 42 20 42H-20Q-36 42 -36 26Z'], ['#7c8aa2', 'M-30 -2H-20V34Q-30 32 -30 22Z', 0], ['#94a2b8', 'M-40 -8Q-34 -28 0 -28Q34 -28 40 -8Z'], ['#c8d2e0', 'M-26 -14Q-20 -22 -6 -23Q-20 -18 -20 -12Z', 0], ['#e8462e', el(0, -32, 7), 4]],
    fl_hot: [['#e8462e', 'M-2 -44C10 -26 34 -16 32 12C30 34 14 44 0 44C-16 44 -32 32 -31 10C-30 -4 -20 -10 -18 -24C-10 -20 -6 -16 -5 -10C-2 -20 -4 -32 -2 -44Z', 7], ['#ffc23a', 'M3 -8C14 4 20 10 18 22C16 32 8 36 0 36C-10 36 -18 28 -17 18C-12 20 -9 18 -7 12C0 8 4 2 3 -8Z', 0]],
    fl_sweet: [['#ff8fb8', 'M-20 -12L-44 -26V26L-20 12ZM20 -12L44 -26V26L20 12Z', 7], ['#ff5f98', el(0, 0, 25), 7], ['#ffd0e2', 'M-16 -10Q0 -26 16 -10Q0 -16 -16 -10Z', 0], [N, 'M-14 10Q0 20 14 10', 5, '#ffd0e2']],
    fl_zest: [['#ffd23f', 'M-42 4C-34 -28 24 -34 42 0C30 32 -32 38 -42 4Z', 7], ['#fff3a8', 'M-26 -4C-18 -18 8 -22 20 -14C4 -14 -14 -8 -26 -4Z', 0], ['#6fb04a', 'M22 -24Q30 -46 46 -40Q44 -22 24 -20Z', 5]],
    fl_funk: [['#f2d24a', 'M-44 16L30 -26Q44 -20 44 0L-44 16Z', 7], ['#ffb52e', 'M-44 16L44 0V28L-44 36Z', 7], ['#8fb04a', el(-14, 24, 8, 5), 3], ['#8fb04a', el(20, 14, 9, 6), 3], ['#8fb04a', el(16, -10, 6, 4), 3]],
    d_hotpot: [[N, 'M-46 6H46', 9], ['#c8281e', 'M-38 0H38V22Q38 40 20 40H-20Q-38 40 -38 22Z'], ['#ff6a4a', 'M-32 8H-22V34Q-32 32 -32 22Z', 0], ['#ff8a2e', el(0, -1, 38, 12)], ['#fff3da', el(-16, -4, 9, 5), 2.5], ['#6fb04a', 'M2 -6L10 -22L18 -6Z', 3], ['#ffd0b0', 'M18 -2Q30 -16 34 -2Z', 3], [N, 'M-6 -10L-26 -44M2 -10L-14 -46', 5, '#a86a3a'], [N, 'M-20 40Q-8 48 0 40Q10 48 20 40', 5, '#ffd23f']],
    d_desserts: [...plateA, ['#ff9ac4', 'M-30 -4L22 -16L32 -4V22Q10 32 -30 24Z'], ['#fff3e4', 'M-30 5L32 4V11L-30 13Z', 3], ['#ffffff', 'M-30 -4L22 -16L32 -4Q20 6 12 -1Q4 8 -6 1Q-16 9 -30 -4Z', 4], ['#e8323a', el(2, -21, 8), 4], ['#ffb0b0', el(-1, -24, 2.5), 0], [N, 'M4 -28Q8 -38 16 -38', 3.5]],
    d_fastfood: [['#e9a24a', 'M-38 -8Q-36 -38 0 -38Q36 -38 38 -8Z'], ['#fff3da', el(-14, -26, 3, 2), 0], ['#fff3da', el(4, -30, 3, 2), 0], ['#fff3da', el(18, -22, 3, 2), 0], ['#6fb04a', 'M-42 -8H42Q34 4 26 -2Q16 6 6 -1Q-6 7 -16 -1Q-28 6 -42 -8Z', 4], ['#ffd23f', 'M-34 2H34L20 14L8 4Z', 3], ['#7a4020', rr(-38, 6, 76, 14, 7), 5], ['#e9a24a', 'M-38 20H38Q38 38 22 38H-22Q-38 38 -38 20Z']],
    d_fishy: [...plateA, ['#7fb8c8', 'M-34 6C-20 -22 14 -22 26 2L44 -14V26L26 12C12 32 -20 30 -34 6Z'], ['#b8e0e8', 'M-24 10C-10 24 10 22 20 12C6 16 -10 16 -24 10Z', 0], ['#ffffff', el(-18, 0, 6), 3], [INK, 'M-21 -3L-15 3M-15 -3L-21 3', 2.5], [N, 'M0 -8Q6 4 0 16M10 -6Q15 4 10 13', 3], [N, 'M-20 -26q-6 -7 0 -12M2 -28q-6 -7 0 -12', 4, '#8fc45a']],
    d_potluck: [...bowl('#8a5cc0', '#6a42a0'), ['#e8a850', el(0, 0, 42, 11)], ['#5a6478', 'M-20 -4H20V-22Q20 -30 0 -30Q-20 -30 -20 -22Z', 0], ['#ffffff', 'M-12 -8Q-12 -20 0 -20Q10 -20 10 -12Q10 -4 0 -4', 0], [N, 'M-13 -24Q-8 -42 6 -38Q20 -32 10 -18Q2 -12 2 -6', 9, '#ffd23f'], ['#ffd23f', el(2, 4, 5.5), 0]],
    d_phoreal: [...bowl('#fff8e6', '#d8e0e8'), [N, 'M-34 16Q0 28 34 16', 4, '#c8281e'], ['#d8842e', el(0, -2, 42, 12)], [N, 'M-28 -2Q-18 -10 -8 -2Q2 -10 12 -2Q20 -8 28 -3', 4, '#fff8e6'], ['#a8503a', 'M4 -8Q18 -14 28 -5Q18 0 6 -2Z', 2.5], ['#5b9a4f', el(-18, -7, 4), 0], ['#e8323a', 'M-10 -18Q4 -30 22 -22Q10 -14 -10 -18Z', 3.5], steam(-24, -20), steam(32, -20)],
    d_espresso: [['#dfe8f0', el(-4, 34, 38, 9)], ['#ffffff', 'M-34 -10H26V10Q26 32 6 32H-14Q-34 32 -34 10Z'], [N, 'M26 -4Q44 -4 42 8Q40 18 24 16', 6], ['#5a2f18', el(-4, -10, 30, 8)], ['#c88a4a', el(-4, -11, 17, 4), 0], ['#ffd23f', 'M2 -46L-18 -20H-6L-12 0L14 -28H2Z', 4]],
    d_winging: [...plateA, ['#d8742a', 'M-6 -20C16 -30 34 -8 22 12C12 26 -12 24 -18 8C-22 -4 -18 -14 -6 -20Z'], ['#ffb05a', 'M-4 -13C8 -18 18 -10 17 0C8 -8 -2 -8 -12 0C-12 -6 -10 -11 -4 -13Z', 0], ['#fff3da', 'M-14 12L-30 26Q-40 22 -38 30Q-42 38 -32 36Q-26 42 -24 32L-8 18Z', 4], ['#ffffff', 'M14 -20Q26 -44 46 -40Q44 -26 36 -20Q44 -20 40 -10Q32 0 20 -6Z', 4]],
    d_smore: [['#d89a52', 'M-36 18L34 12L42 26L-28 36Z'], ['#5a2f18', 'M-34 8L34 2L38 14L-30 20Z', 4], ['#ffffff', 'M-34 -8Q-32 -20 -18 -18L22 -22Q36 -20 36 -8Q38 6 28 6Q22 14 14 7L-10 10Q-18 18 -24 9Q-36 6 -34 -8Z'], ['#f2d8b0', 'M-22 -12Q-4 -18 10 -14Q-6 -10 -20 -6Z', 0], ['#d89a52', 'M-38 -22L30 -32L40 -20L-28 -10Z'], [INK, el(-12, -20, 1.8), 0], [INK, el(4, -22, 1.8), 0], [INK, el(20, -25, 1.8), 0]],
    d_knuckle: [['#e9b86a', 'M-40 18Q-44 38 -24 38H28Q44 38 40 18Z'], ['#6fb04a', 'M-42 16Q-32 4 -20 14Q-8 4 4 14Q18 4 28 14Q36 6 42 16L34 24H-34Z', 4], ['#ffcf9a', 'M-28 -12Q-28 -22 -18 -22Q-14 -28 -6 -24Q0 -30 8 -24Q18 -28 22 -18Q32 -16 28 -2L24 14H-22Q-30 6 -28 -12Z'], [N, 'M-14 -20V-6M-3 -22V-6M10 -22V-6', 4], ['#ffcf9a', 'M-28 -2Q-8 -10 6 0Q8 8 -4 8L-24 6Z', 4], ['#e9b86a', 'M-24 -26Q-20 -44 2 -44Q26 -44 28 -26Q14 -34 0 -30Q-12 -34 -24 -26Z']],
    d_humble: [...plateA, ['#d8b8a0', 'M-38 14H38L30 32H-30Z'], ['#a8283a', el(0, 13, 36, 10), 4], ['#e9b86a', 'M-42 14Q-40 -16 0 -18Q40 -16 42 14Q34 20 28 14Q20 20 14 14Q6 20 0 14Q-8 20 -14 14Q-22 20 -28 14Q-34 20 -42 14Z'], [N, 'M-14 -4L-8 6M0 -8V4M14 -4L8 6', 4, '#a8683a'], steam(-14, -22), steam(14, -22)],
    d_snack: [['#2f3f7a', el(0, 0, 44)], ['#ffe98a', 'M14 -36A34 34 0 1 0 34 20A28 28 0 0 1 14 -36Z', 5], ['#ffffff', el(24, -16, 2.6), 0], ['#ffffff', el(32, 0, 2), 0], ['#e89a4a', 'M2 4L32 -4L36 18L8 28Z', 5], ['#fff3da', 'M6 11L34 3L35 9L7 17Z', 0], ['#ffffff', 'M2 4L10 6L6 14L2 12Z', 0]],
    d_nuggets: [...bowl('#e8462e', '#b8281e'), ['#ffd23f', el(-20, -6, 17, 13)], ['#ffd23f', el(20, -8, 17, 13)], ['#ffe98a', el(0, -20, 18, 14)], ['#ffd23f', el(0, 0, 18, 12)], ['#fff8d8', el(-5, -25, 6, 3.4), 0], ['#fff8d8', el(-24, -11, 5, 3), 0], ['#ffffff', 'M34 -44L37 -36L45 -33L37 -30L34 -22L31 -30L23 -33L31 -36Z', 3]],
    d_acquired: [...bowl('#5a6478', '#434c5e'), ['#7ab83a', el(0, 0, 42, 12)], ['#b8e86a', el(-14, -3, 8, 4.5), 2.5], ['#b8e86a', el(10, 1, 6, 3.4), 2.5], ['#fff3da', 'M12 -10Q8 -30 22 -32Q38 -30 32 -12L28 -14L24 -10L20 -14Z', 4], [INK, el(18, -22, 3), 0], [INK, el(27, -22, 3), 0], [N, 'M-24 -18Q-32 -28 -24 -34M-6 -18Q-14 -28 -6 -36', 4, '#7ab83a']],
    d_ships: [['#4aa8d8', 'M-46 24Q-34 14 -23 24Q-12 14 0 24Q12 14 23 24Q34 14 46 24V40H-46Z'], ['#b8703a', 'M-38 6H40L28 28H-26Z'], ['#d8965a', 'M-32 11H34L32 16H-30Z', 0], ['#ffffff', 'M-2 -44Q26 -34 28 0H-2Z'], ['#ff8a5a', 'M4 -26Q14 -32 20 -18L26 -24V-6L20 -12Q12 -4 4 -14Z', 3], [N, 'M-4 -46V6', 6], ['#e8462e', 'M-4 -46L-20 -40L-4 -34Z', 4]],
    d_lettuce: [...bowl('#e9d2a0', '#c8a86a'), ['#4f9a3a', 'M-42 2Q-46 -20 -26 -22Q-20 -38 0 -34Q20 -40 26 -22Q46 -20 42 2Q20 14 0 10Q-20 14 -42 2Z'], ['#8fd05a', 'M-26 0Q-28 -14 -12 -16Q-4 -26 8 -20Q24 -20 24 -2Q8 6 -26 0Z', 3], [N, 'M0 4V-14M-12 2L-6 -8M12 2L6 -8', 3, '#e4f8b8'], ['#e8323a', el(-26, -10, 6), 3], [N, 'M-14 -42Q0 -50 14 -42', 5, '#ffe98a']],
    d_whey: [['#3a4a7a', 'M-28 -16H28L24 40H-24Z'], ['#5a72b0', 'M-22 -10H-12L-10 36H-18Z', 0], ['#ffffff', rr(-34, -30, 68, 16, 5)], ['#ffd23f', rr(-12, -44, 24, 15, 5), 5], ['#fff3da', 'M-20 2H22L20 26H-18Z', 4], [N, 'M-10 14H12M-12 8V20M14 8V20', 6]],
    d_cake: [['#ff9ac4', 'M-34 0L24 -14L36 0V26Q8 38 -34 28Z', 7], ['#fff3e4', 'M-34 9L36 8V16L-34 18Z', 3.5], ['#ffffff', 'M-34 0L24 -14L36 0Q22 11 14 3Q4 13 -6 5Q-18 14 -34 0Z', 5], ['#e8323a', el(2, -20, 10), 5]],
    d_wing: [['#d8742a', 'M-20 -12C0 -34 40 -20 40 2C38 24 4 26 -16 12Z', 8], ['#ffb05a', 'M-10 -8C6 -22 28 -14 30 -2C14 -8 2 -8 -10 -2Z', 0], ['#fff3da', 'M-16 -10L-36 -14Q-46 -16 -42 -4Q-48 6 -38 8L-14 10Z', 6]],
    d_ship: [['#b8703a', 'M-46 4H48L32 34H-32Z', 5], ['#d8965a', 'M-38 11H40L37 17H-35Z', 0], ['#ffd0a0', el(-16, 22, 4), 2.5], ['#ffd0a0', el(2, 22, 4), 2.5], ['#ffd0a0', el(20, 22, 4), 2.5], ['#ffffff', 'M-4 -46Q30 -36 32 -2H-4Z', 5], ['#ff8a5a', 'M4 -26Q14 -34 21 -19L28 -26V-7L21 -13Q12 -4 4 -14Z', 3], ['#fff3da', 'M-10 -36Q-34 -28 -34 -2H-10Z', 5], [N, 'M-7 -48V4', 5]],
    d_fist: [['#4f8fd0', rr(-18, -50, 36, 34, 5), 5], ['#ffffff', rr(-23, -22, 46, 12, 5), 5], ['#ffcf9a', 'M-32 -8Q-34 -16 -24 -14H26Q36 -14 34 -4L30 26Q30 42 20 40Q14 46 7 40Q0 47 -7 40Q-15 46 -20 38Q-32 36 -31 20Z', 6], [N, 'M-18 36V22M-6 40V24M7 40V24M20 38V24', 4.5], ['#ffcf9a', 'M-34 0Q-14 -8 8 2Q12 12 0 13L-28 12Z', 5]],
  }); }
