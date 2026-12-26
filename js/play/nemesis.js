// Đợt 134: Nothing Personal. Con quái hạ được bạn (hoặc cắn bạn đau rồi chạy thoát) thành kẻ thù riêng: có tên, có chức, nhớ bạn đánh
// bằng gì để lần sau đội đồ chống đúng thứ đó, và đợi bạn ở map cũ. Chỉ có ở ván thường và Endless.
// META.nem.L: [{ id, t, k: loại quái, n: tên thứ mấy, rk: chức 0–3, up: số lần nó thắng, dn: số lần thua, map, w: wave gặp, wear: đang chống gì, st: 0 còn thù, 1 đã nghỉ việc }]
// Hai máy gặp nhau thì từng con lấy bản có t mới hơn (joinNem). Trong trận, con đó là quái thường có thêm e.nem (chép từ META, kèm trạng thái ra chiêu).
const NEMS = ['Kevin', 'Brenda', 'Gary', 'Linda', 'Doug', 'Janet', 'Teo', 'Lan', 'Steve', 'Susan', 'Barry', 'Debbie', 'Carl', 'Trish', 'Nigel', 'Marge', 'Todd', 'Phyllis', 'Hank', 'Gail'];
const JOBT = [ // chức: tên, máu, đòn, nghỉ giữa hai chiêu, token khi hạ, màu, câu chào, câu lúc thua
  { name: 'Intern', hp: 1.2, dmg: 1.05, cd: 3.2, token: 1, c: '#c8d0dc', hi: 'It\'s my first day!', bye: 'I quit!' },
  { name: 'Employee of the Month', hp: 2.2, dmg: 1.15, cd: 2.9, token: 2, c: '#6ac0ff', hi: 'I got a plaque for this!', bye: 'My plaque!' },
  { name: 'Manager', hp: 3.6, dmg: 1.25, cd: 2.5, token: 3, c: '#ff7a6a', hi: 'We need to talk.', bye: 'Put that in writing!' },
  { name: 'CEO', hp: 5.5, dmg: 1.35, cd: 2.1, token: 5, c: '#ffd23f', hi: 'I own this map now.', bye: 'My stock options!' }];
const NMOVES = [['Throws coffee', 'p_coffee'], ['Works overtime', 'n_clock'], ['Calls a meeting', 'n_meet'], ['Fires you', 'p_slip']]; // mỗi chức thêm một chiêu
const WEARS = { fire: ['Firefighter helmet', 'Fire'], psn: ['Hazmat hood', 'Poison'], ben: ['Knight helmet', 'Blade'], nang: ['Hard hat', 'Heavy'], ban: ['Army helmet', 'Ranged'], phep: ['Tin foil hat', 'Magic'] };
const hasPerk = k => !!G.run?.items?.[k];
const wearIc = w => w === 'fire' ? FXS.burn[1] : w === 'psn' ? FXS.poison[1] : 's_' + w, PROOF = .45, NEM_HP = 420, NEM_CAP = .06, NEM_MAX = 3, NEM_AT = [2, 4, 5, 7], NEM_MIN = [0, 4, 5, 5];
const nemOk = k => { const f = FOES[k]; return !!f && !!BEAST[k] && !f.boss && !f.tale && !f.prize && !f.steal && !f.split && !f.odd && !f.egg && !f.still && !f.vip && !f.guard && !f.heals && !f.cast && !f.folk && k !== 'mochi0' && k !== 'past0' && k !== 'blow' && f.mind !== 'pawn' && !NOCOUNT.includes(k); };
const nems = () => (META.nem ||= { L: [] }).L, foesNow = () => nems().filter(q => !q.st), nemOn = map => foesNow().find(q => q.map === map), nemById = id => nems().find(q => q.id === id);
const nemName = q => NEMS[q.n], nemFull = q => `${NEMS[q.n]} the ${FOES[q.k].name.replace(/^The /, '')}`, nemBeat = () => Object.keys(META.st.nemr || {}).filter(k => JOBT[k]).length;
const goodNem = q => !!q && /^[a-z0-9]{3,16}$/.test(q.id) && nemOk(q.k) && !!NEMS[q.n] && !!JOBT[q.rk] && !!MAPS[q.map] && (q.wear === '' || !!WEARS[q.wear]) && [q.up, q.dn, q.w].every(n => Number.isInteger(n) && n >= 0 && n < 1e4) && [0, 1].includes(q.st) && typeof q.t === 'number' && isFinite(q.t);
const nemCopy = q => ({ id: q.id, t: q.t, k: q.k, n: q.n, rk: q.rk, up: q.up, dn: q.dn, map: q.map, w: q.w, wear: q.wear, st: q.st });
function joinNem(a, b) { // gộp hai bản lưu
  const M = {}; for (const o of [a, b]) for (const q of Array.isArray(o?.L) ? o.L : []) if (goodNem(q) && !(M[q.id]?.t >= q.t)) M[q.id] = nemCopy(q);
  const L = Object.values(M).sort((x, y) => y.t - x.t), seen = {}; let n = 0; const on = L.filter(q => !q.st).sort((x, y) => y.rk - x.rk || y.t - x.t).filter(q => !seen[q.map] && (seen[q.map] = 1) && ++n <= NEM_MAX);
  return { L: [...on, ...L.filter(q => q.st).slice(0, 12)] };
}
const nemSave = () => { META.nem = joinNem(META.nem); saveMeta(); };

/* ---------- quầy ngoài ván ---------- */
const NEM_GOODS = {
  slips: { name: 'Pink Slip Party', ic: 'n_slips', price: 3, s: 'Pink slips rain when you defeat a nemesis.' },
  frame: { name: 'Gold File', ic: 'n_file', price: 5, s: 'Gold frames for your Nemeses page.' },
  foam: { name: 'Foam Padding', ic: 'n_foam', price: 1, s: 'Your nemesis starts with 15% less max HP.', tool: true },
  print: { name: 'Fine Print', ic: 'n_print', price: 2, s: 'Cancels your nemesis’s resistance for one rematch.', tool: true },
};
const nemBought = k => META.st.bountyBought?.[k] || 0;
const isNemTool = k => Object.hasOwn(NEM_GOODS, k) && !!NEM_GOODS[k].tool;
const nemStock = k => Math.max(0, nemBought(k) - (META.st.bountyUsed?.[k] || 0));
const nemTokens = () => Math.max(0, (META.st.bountyTokens || 0) + bountyQuestCount() - Object.entries(NEM_GOODS).reduce((n, [k, q]) => n + nemBought(k) * q.price, 0));
function nemOfficeHTML() {
  const balance = nemTokens();
  const goods = tool => Object.entries(NEM_GOODS).filter(([, q]) => !!q.tool === tool).map(([k, q]) => {
    const owned = !tool && nemBought(k), stock = tool ? `<small>${nemStock(k)} in stock</small>` : '';
    return `<article class="bountyGood">${img(q.ic, 100)}<div><h3>${q.name}</h3><p>${q.s}</p>${stock}</div>
      <button data-bounty-buy="${k}" aria-label="${owned ? q.name + ', owned' : 'Buy ' + q.name + ' for ' + q.price + ' Bounty Tokens'}" ${owned || balance < q.price ? 'disabled' : ''}>${owned ? 'Owned' : ic('n_token') + q.price}</button>
    </article>`;
  }).join('');
  return `<div class="bountyOffice"><div class="bountyHead"><h2>Bounty Office</h2><b>${ic('n_token')} ${balance} Bounty Tokens</b></div>
    <p class="bountyLead">Earn tokens from nemeses and the ongoing wanted-monster quest.</p>
    <section><h3>Collectibles</h3>${goods(false)}</section>
    <section><h3>Rematch tools</h3>${goods(true)}<p class="bountyLead">One tool per rematch. Used when you accept.</p></section>
  </div>`;
}
function nemBuy(k) {
  const q = Object.hasOwn(NEM_GOODS, k) && NEM_GOODS[k];
  if (!q || $('start').hidden || $('info').hidden || info !== 'bounty' || (!q.tool && nemBought(k)) || nemTokens() < q.price) return;
  (META.st.bountyBought ||= {})[k] = nemBought(k) + 1;
  saveMeta(); S.buy(); openInfo('bounty');
  const button = $('info').querySelector(`[data-bounty-buy="${k}"]`);
  if (!button.disabled) button.focus();
}

/* ---------- đòn thuộc loại nào ---------- */
const elOf = id => { const w = WEAPONS[id], f = w?.fx; return !w ? '' : f && f[1] >= .3 && f[0] === 'burn' ? 'fire' : f && f[1] >= .3 && f[0] === 'poison' ? 'psn' : w.set; };
const most = T => { let b = '', m = 0; for (const k in T) if (WEARS[k] && T[k] > m) { m = T[k]; b = k; } return b; };
const dealtMost = r => { const T = {}; for (const k in r.dealt || {}) { const c = elOf(k); T[c] = (T[c] || 0) + r.dealt[k]; } return most(T); };
function nemGuard(e, d, o) { // trả về số nhân sát thương
  const q = e.nem, c = o.el || elOf(o.w), hit = !!c && c === q.wear && q.tool !== 'print', k = Math.min(hit ? PROOF : 1, e.hp0 * NEM_CAP / Math.max(d, 1e-6)); if (!c) return k; // một cú không lấy quá NEM_CAP số máu của nó
  q.took[c] = (q.took[c] || 0) + Math.min(d * k, Math.max(0, e.hp));
  if (hit && !o.dot && !quiet('proof', .09)) { tone(1500, 1100, .06, 'square', .02); e.clang = W.time + .12; } if (hit && !(W.proofT > W.time)) { W.proofT = W.time + 5; say(e.x, e.y - e.f.size * .5, `${WEARS[c][1]}-proof!`, '#d8e8ff', 1); } return k;
}
function nemBit(d, by) { if (typeof by === 'string' && nemOk(by)) { W.bit ||= {}; W.bit[by] = (W.bit[by] || 0) + d; } }

/* ---------- có thêm kẻ thù ---------- */
function hireNem(r, k) { // k vừa thắng hoặc vừa thoát
  const L = foesNow(); if (r.nemNew || nemOn(r.map)) return null; if (L.length >= NEM_MAX) { const out = L.sort((a, b) => a.rk - b.rk || a.t - b.t)[0]; META.nem.L = nems().filter(q => q !== out); } // đủ chỗ rồi thì đứa thấp chức nhất nghỉ
  const used = nems().map(q => q.n), free = NEMS.map((_, i) => i).filter(i => !used.includes(i)), q = { id: Date.now().toString(36).slice(-6) + Math.floor(Math.random() * 1296).toString(36), t: Date.now(), k, n: pick(free.length ? free : [0]), rk: 0, up: 0, dn: 0, map: r.map, w: Math.min(r.wave, 99), wear: dealtMost(r), st: 0 };
  nems().push(q); r.nemNew = 1; return q;
}
function nemLost(r) { // ván thua: ai được ghi công. Trả về { q, up }
  if (!plainRun(r)) return null; const e = W?.foes.find(e => e.nem && !e.dead), q = e && nemById(e.nem.id);
  if (q) { q.t = Date.now(); q.up++; q.rk = Math.min(3, q.rk + 1); q.w = Math.min(r.wave, 99); q.wear = most(e.nem.took) || q.wear; nemSave(); return { q, up: 1 }; }
  const bit = Object.entries(W?.bit || {}).sort((a, b) => b[1] - a[1])[0]?.[0], k = [r.by, bit, ...crewOf(r.map).men.map(m => m[0])].find(k => typeof k === 'string' && nemOk(k)), n = k && hireNem(r, k); if (!n) return null; n.up = 1; nemSave(); return { q: n, up: 0 };
}
function nemLeave() { // hết wave mà nó còn đứng: hẹn lần sau. Không có nó thì con cắn đau nhất bỏ chạy và thành kẻ thù
  const r = G.run; if (!plainRun(r) || W.gym) return; const e = W.foes.find(e => e.nem && !e.dead);
  if (e) { const q = nemById(e.nem.id); e.dead = true; say(e.x, e.y - e.f.size * .6, 'Let\'s circle back!', '#ffe9a0', 1); fleeAway(e); if (q) { q.t = Date.now(); q.wear = most(e.nem.took) || q.wear; nemSave(); news.push({ ic: e.look, name: `${nemName(q)} got away`, s: `See you next run on ${MAPS[q.map].name}` }); } return; }
  if (r.wave < 2 || r.nemNew || foesNow().length >= NEM_MAX || nemOn(r.map)) return; const [k, d] = Object.entries(W.bit || {}).sort((a, b) => b[1] - a[1])[0] || []; if (!(d >= W.s.hp * .3)) return;
  const p = W.p, f = W.foes.filter(e => e.id === k && !e.dead && !(e.down > 0) && !e.gang && !e.want).sort((a, b) => hyp(a.x - p.x, a.y - p.y) - hyp(b.x - p.x, b.y - p.y))[0], q = f && hireNem(r, k); if (!q) return;
  f.dead = true; say(f.x, f.y - f.f.size * .6, 'Ha! Later!', '#ffe15a', 1); fleeAway(f); if (!G.manual) [660, 550, 660, 550].forEach((n, i) => tone(n, n * .9, .09, 'square', .035, i * .1)); nemSave(); news.push({ ic: k, name: `${nemFull(q)} got away`, s: 'It will be back on this map' });
}

/* ---------- hẹn gặp ---------- */
function bookNem(r) { // đầu ván: hẹn trước wave gặp, tránh wave của bóng ma
  const q = plainRun(r) && nemOn(r.map); if (!q) return; const L = NEM_AT.filter(w => !r.omens?.[w] || w === 4 && r.omens[w] !== 'past'), at = L.filter(w => w <= Math.max(q.w, NEM_MIN[q.rk])).pop() ?? L[0]; if (at === undefined) return; r.nem = { id: q.id, at }; (r.omens ||= {})[at] = 'nem';
}
const nemOf = r => r?.nem && nemById(r.nem.id), nemSoon = r => { const q = nemOf(r); return q && !q.st && r.omens?.[r.nem.at] === 'nem' && r.nem.at >= r.wave ? q : null; };
Object.defineProperty(OMENS, 'nem', { enumerable: false, value: { get name() { const q = nemOf(G.run); return q ? `${nemName(q)}, ${JOBT[q.rk].name}` : 'Unfinished business'; }, get s() { const q = nemOf(G.run); return q?.wear ? `${WEARS[q.wear][1]}-proof` : 'Wants a word'; }, get ic() { const q = nemOf(G.run); return q ? lookNem(q) : 'n_mug'; } } });
const nemDue = r => !!nemSoon(r) && r.nem.at === r.wave && !r.nem.ok;
const nemPic = (q, s) => `<span class="nemp">${img(lookNem(q), s)}${ic('n_r' + q.rk, JOBT[q.rk].name)}</span>`;
const nemMoves = q => NMOVES.slice(0, q.rk + 1).map(m => `<span title="${m[0]}">${ic(m[1], m[0])}</span>`).join('');
const nemFacts = q => `<div class="nemf">${q.wear ? `<p>${ic(wearIc(q.wear), WEARS[q.wear][1])}<span>${WEARS[q.wear][0]}: ${WEARS[q.wear][1]} hits hurt it ${Math.round((1 - PROOF) * 100)}% less</span></p>` : ''}<p><i>${nemMoves(q)}</i><span>${NMOVES.slice(0, q.rk + 1).map(m => m[0]).join(', ').replace(/, (\w)/g, (_, c) => ', ' + c.toLowerCase())}</span></p></div>`;
const nemPrize = q => `<p class="nemw"><span>${ic('metal_hat')}Legend armor</span><span>${ic('n_token')}+${JOBT[q.rk].token} Bounty Tokens</span>${q.rk > 2 ? `<span>${ic('n_r3')}CEO perk</span>` : ''}</p>`;
function nemTools(q) {
  const tools = Object.entries(NEM_GOODS).filter(([k, item]) => item.tool && nemStock(k) && (k !== 'print' || q.wear));
  if (!tools.length) return '';
  return `<fieldset class="bountyTools"><legend>Rematch tool</legend>
    <label><input type="radio" name="bountyTool" value="" checked>None</label>
    ${tools.map(([k, item]) => `<label title="${item.s}"><input type="radio" name="bountyTool" value="${k}" aria-description="${item.s}">${ic(item.ic)}${item.name} <small>×${nemStock(k)}</small></label>`).join('')}
  </fieldset>`;
}
const NSAY = ['Hi! I am supposed to beat you up. Is now a good time?', 'They gave me a plaque last time. I would like another one.', 'Your performance on this map has been noted.', 'I bought this map. You are standing on my carpet.'];
function openNem() {
  const r = G.run, q = nemSoon(r); if (!q) { r.pick = 0; return openShop(); } r.pick = 'nem'; G.phase = 'talent'; $('toast').classList.remove('on'); syncHp(r);
  $('talent').innerHTML = `${homeBtn()}<div class="tal-wrap nemq r${q.rk}"><div class="who">${nemPic(q, 200)}<div class="bub"><h2>${nemName(q)}</h2><em>${JOBT[q.rk].name}</em><p>${NSAY[q.rk]}</p></div></div>${nemFacts(q)}${nemPrize(q)}${lifeHTML('')}${nemTools(q)}<div class="bountyActions"><div class="tals"><button class="gold" data-nem="1">${img('duel', 100)}<b>Settle it</b></button></div><div class="passes"><button class="rest skip" data-nem="0">Not today</button></div></div></div>`;
  show('talent'); $('talent').scrollTop = 0; keepSave();
}
function takeNem(v) {
  const r = G.run, q = nemSoon(r);
  if (r.pick !== 'nem') return;
  if (!q) return openNem();
  const tool = $('talent').querySelector('[name=bountyTool]:checked')?.value;
  if (+v && tool) {
    if (!isNemTool(tool) || !nemStock(tool) || (tool === 'print' && !q.wear)) return openNem();
    const used = META.st.bountyUsed ||= {};
    used[tool] = (used[tool] || 0) + 1;
    r.nem.tool = tool;
  }
  r.pick = 0;
  if (+v) {
    r.nem.ok = 1;
    if (tool) setRun(r, false, true); // kho dụng cụ và hẹn tái đấu ghi cùng một lần trên máy
    S.up();
  }
  else { delete r.omens[r.nem.at]; delete r.nem; S.buy(); }
  toShop();
}
const nemTile = r => { const q = nemSoon(r); return (q ? `<button class="it nemt" data-k="nem" data-info="nem:${q.id}" title="${nemFull(q)}, wave ${r.nem.at + 1}" aria-label="${nemFull(q)}, ${JOBT[q.rk].name}, waits at wave ${r.nem.at + 1}">${img(lookNem(q), 100)}<b>${r.nem.at + 1}</b></button>` : '') + (r.hire ? `<button class="it nemt hired" data-k="hire" data-info="nem:hire" title="${NEMS[r.hire.n]} works for you" aria-label="${NEMS[r.hire.n]} works for you">${img(lookNem(r.hire), 100)}</button>` : ''); };
function nemInfo(id) {
  const r = G.run; if (id === 'hire') return `${nemPic({ ...r.hire, rk: 3 }, 130)}<h2>${NEMS[r.hire.n]}</h2><p>Works for you now, until this run ends.</p>`; const q = nemById(id); if (!q) return '';
  const planned = G.phase !== 'menu' && r?.nem?.id === q.id, tool = planned && r.nem.tool && NEM_GOODS[r.nem.tool];
  return `<div class="binfo nemi r${q.rk}">${nemPic(q, 130)}<h2>${nemFull(q)}</h2><p>${JOBT[q.rk].name}${q.st ? ', retired' : ''}</p>${rows([['i_skull', 'Beat you', q.up], ['i_dmg', 'You beat it', q.dn], ['stamp', 'Office', MAPS[q.map].name], ...(planned ? [['i_as', 'Wants to meet', 'Wave ' + (r.nem.at + 1)]] : [])])}${q.st ? '' : nemFacts(q)}${tool ? note(tool.ic, tool.name, tool.s) : ''}</div>`;
}

/* ---------- trong trận ---------- */
function nemF(e) { // thông số của nó: to hơn, tính như tinh anh
  const f = FOES[e.id], q = e.nem, z = Math.min(f.elite ? 126 : 112, Math.max(84, f.size * (f.elite ? 1.06 : 1.36))) * (1 + .05 * q.rk); e.look = lookNem({ k: e.id, wear: q.wear }); return { ...f, size: z * (e.sz || 1), r: Math.min(38, f.r * z / f.size) * (e.sz || 1), spd: clamp(f.spd, 72, 112), champ: 1, elite: 1, again: 0, cash: 14 + 7 * q.rk, max: 0, flock: 0 };
}
const newNem = q => ({ id: q.id, n: q.n, rk: q.rk, wear: q.wear, took: {}, cd: 1.3, mv: -1, t: 0, on: 0, i: 0 });
function nemJoin(e, q) { // vừa hiện ra ở dấu X
  const f = FOES[e.id], J = JOBT[q.rk], match = G.run.nem; e.nem = newNem(q);
  if (match?.ok && match.id === q.id && match.tool) e.nem.tool = match.tool;
  e.f = nemF(e); e.r = e.f.r; e.hp = e.hp0 *= NEM_HP / f.hp * J.hp * (e.nem.tool === 'foam' ? .85 : 1); e.dmg *= clamp(f.dmg, 8, 10.5) / f.dmg * J.dmg; e.t = 1.4;
  ring(e.x, e.y, 170, J.c, .6); puff(e.x, e.y, J.c, 22); jolt(7); W.met = 1; say(e.x, e.y - e.f.size * .62, J.hi, '#fff0c0', 1); toast(`${NEMS[q.n]}, ${J.name}`); if (!G.manual) [196, 233, 196, 155].forEach((n, i) => tone(n, n * .98, .2, 'sawtooth', .05, i * .15));
}
function stepNem(dt) {
  const r = G.run; if (W.chute > 0) W.chute -= dt; if (W.over || W.gym) return; if (r.hire && !(W.pals || []).some(e => e.hire)) hireIn(r.hire); if (hasPerk('n_stapler')) stepStapler(dt); if (W.boss || !omenIs('nem')) return;
  const q = nemSoon(r); if (!q) return; if (!W.nemN && W.time > 3.5) { W.nemN = 1; mark(q.k, 1.5); W.marks.at(-1).nem = 1; const id = lookNem(q); for (const a of ['', 'a']) for (let i = 0; i < 4; i++) SHELF.soon.push([`${id}@${i}${a}`, 112]); }
}
const busyFoe = e => e.st || e.cast > 0 || e.air > 0 || e.burst || e.tied > 0 || e.gust > 0 || e.spray > 0 || e.dz > 0;
function nemDo(e, m, again) { // ra đòn của chức thứ m
  const q = e.nem, p = W.p; if (m === 0) { const o = ahead(.35, 60), a = Math.atan2(o.y - e.y, o.x - e.x) + Math.PI / 2; for (const w of q.rk > 1 ? [0, -105, 105] : [0]) danger(o.x + Math.cos(a) * w, o.y + Math.sin(a) * w, 54, .95, e.dmg * .9, { c: '#c88a4a', by: e.id, fly: 'p_coffee', fx: e.x, fy: e.y - 30 }); if (!quiet('toss', .1)) noise(1200, 500, .1, .08, 1); }
  else if (m === 2) { const id = crewOf(G.run.map).small; for (let i = 0; i < 3 && W.foes.length < CFG.maxFoes; i++) { const a = i / 3 * TAU + e.wob, o = { id, x: e.x + Math.cos(a) * 95, y: e.y + Math.sin(a) * 95, t: .8 }; keep(o, 26); W.marks.push(o); } if (!quiet('bell', .2)) tone(1240, 1240, .4, 'sine', .06); }
  else { const n = 14, a = Math.atan2(p.y - e.y, p.x - e.x) + (again ? Math.PI / n : 0); for (let i = 0; i < n; i++) shoot(e, a + i / n * TAU, 175, 'p_slip', e.dmg * .6); jolt(4); if (!quiet('slip', .1)) noise(2600, 900, .16, .12, 1); }
}
const NCRY = ['', 'Overtime!', 'Quick meeting!', 'You\'re fired!'];
function nemGo(e, d, ux, uy, dt) { // đang đứng lại ra chiêu công sở thì trả về true, hướng đi nằm ở e.go
  const q = e.nem, J = JOBT[q.rk], cry = () => { if (NCRY[q.mv]) say(e.x, e.y - e.f.size * .62 - 46, NCRY[q.mv], J.c, 1); }, done = () => { q.mv = -1; q.on = q.two = 0; q.cd = J.cd * rnd(.9, 1.1); };
  if (q.mv < 0) {
    if ((q.cd -= dt) > 0 || d > 540) return false; const busy = busyFoe(e); if (busy && q.cd > -2) return false; q.mv = q.i++ % (q.rk + 1); if (busy) { if (q.mv === 1) q.mv = 0; cry(); nemDo(e, q.mv); done(); return false; } // con lúc nào cũng bận lăn thì vừa lăn vừa ra chiêu
    q.t = [.4, .75, .7, .85][q.mv]; q.on = 0; cry(); if (q.mv === 1) { q.vx = ux; q.vy = uy; }
  }
  q.t -= dt; e.cast = .1; e.go = [0, 0, 0];
  if (q.mv === 1 && q.on) { e.go = [q.vx, q.vy, 610]; e.face = Math.sign(q.vx) || 1; if (!calm && Math.random() < dt * 40) puff(e.x, e.y + e.r * .6, '#e8dcc8', 1); if (q.t <= 0) { if (q.rk > 1 && q.on === 1) { q.on = 0; q.two = 1; q.t = .5; } else { done(); e.cast = 0; } } return true; }
  if (q.mv === 1 && q.t > .2) { q.vx = ux; q.vy = uy; } if (q.t > 0) return true;
  if (q.mv === 1) { q.on = q.two ? 2 : 1; q.t = .48; if (!quiet('dash', .1)) noise(700, 1800, .3, .12, .8); return true; }
  nemDo(e, q.mv, q.on); if (q.mv === 3 && !q.on) { q.on = 1; q.t = .45; } else { done(); e.cast = 0; } return true;
}
function nemFall(e) { // hạ được nó
  if (!e.nem) return; const r = G.run, q = nemById(e.nem.id), J = JOBT[e.nem.rk]; say(e.x, e.y - e.f.size * .6, J.bye, '#fff0c0', 1); puff(e.x, e.y, J.c, 30); ring(e.x, e.y, 230, J.c, .7); S.big(); for (let i = 0; i < 9 && W.fx.length < 260; i++) puff(e.x + rnd(-40, 40), e.y + rnd(-40, 20), '#ff9ac0', 1);
  if (!q || q.st) return;
  if (nemBought('slips') && !calm && W.fx.length < BITMAX) {
    const paper = { sh: 'page', c: ['#ff9ec9', '#ffd6e7', '#f16ea5'] };
    for (let i = 0; i < 16 * LITE.k; i++) bitAt(paper, e.x, e.y - 28, rnd(-145, 145), rnd(-185, 40), rnd(3, 7), rnd(.45, .85));
  }
  tally('bountyTokens', J.token); q.t = Date.now(); q.dn++; q.st = 1; tally('nemw'); flag('nemr', q.rk); r.nemGift = 1; delete r.nem; if (q.rk > 2) r.ceo = { k: q.k, n: q.n, wear: q.wear, it: pick(PERKS.filter(k => !r.items[k])) || PERKS[0] }; nemSave(); news.push({ ic: 'n_token', name: `${nemName(q)} quit`, s: `+${J.token} Bounty Tokens · Legend armor in the shop` }); toast(`${nemName(q)} is out of a job!`);
}
function dealNem(r) { // món giáp Legend nằm sẵn trong shop kế, miễn phí, khoá lại
  if (!r.nemGift) return; const i = r.offers.findIndex(o => !o.lock); if (i < 0) return; delete r.nemGift; const id = rollPiece(r, [], 2); r.offers[i] = { id, gear: 1, gun: false, lv: 1, ra: 2, price: 0, lock: true, heir: 1 };
}

/* ---------- hạ được CEO: lấy đồ của nó hoặc thuê luôn nó ---------- */
const PERKS = ['n_para', 'n_office', 'n_card', 'n_stapler'];
Object.assign(ITEMS, {
  n_para: { name: 'Golden Parachute', s: 'Saves you once', price: 60, desc: 'The hit that should end your run opens a parachute instead: you land with 40% HP. Works once, then it is gone.', st: { hp: 6 } },
  n_office: { name: 'Corner Office', s: 'Hit harder far from the middle', price: 60, desc: 'The further you stand from the middle of the stage, the harder your weapons hit: up to +35%.', st: { armor: 1 } },
  n_card: { name: 'Company Card', s: 'Everything is 25% off', price: 60, desc: 'Weapons, items and armor cost 25% less. The company pays.', st: { cash: .1 } },
  n_stapler: { name: 'Red Stapler', s: 'Staples a monster to the floor', price: 60, desc: 'Every 2.5 seconds it staples the nearest monster to the floor. Bosses only feel the staple. Do not lend it to anyone.', st: { as: .05 } },
});
for (const k of PERKS) Object.assign(ITEMS[k], { ceo: 1, max: 1 });
function openCeo() {
  const r = G.run, q = { ...r.ceo, rk: 3 }, i = ITEMS[q.it]; r.pick = 'ceo'; G.phase = 'talent'; $('toast').classList.remove('on'); syncHp(r);
  $('talent').innerHTML = `${homeBtn()}<div class="tal-wrap nemq r3"><h2>The office is yours</h2>${lifeHTML('')}<div class="tals"><button data-ceo="item">${img(q.it, 130)}<b>${i.name}</b><span>${i.s}</span><kbd>1</kbd></button><button data-ceo="hire">${img(lookNem(q), 130)}<b>You're hired</b><span>${NEMS[q.n]} fights for you until this run ends</span><kbd>2</kbd></button></div><div class="passes">${SKIP}</div></div>`;
  show('talent'); $('talent').scrollTop = 0; keepSave();
}
function takeCeo(v) { const r = G.run; if (r.pick !== 'ceo') return; if (v === 'item') { r.items[r.ceo.it] = 1; S.up(); } else if (v === 'hire') { r.hire = { k: r.ceo.k, n: r.ceo.n, wear: r.ceo.wear }; S.up(); } else S.buy(); delete r.ceo; r.pick = 0; syncHp(r); moveOn(); }
function hireIn(h) { const p = W.p, q = { id: h.k, look: lookNem(h), nm: h.n, f: { ...FOES[h.k], size: 84 }, x: p.x + 60, y: p.y + 30, r: 26, wob: rnd(TAU), face: 1, own: 3, ult: 1, hire: 1, t: 1e9, T: 1e9, cd: .5, sl: 2 }; (W.pals ||= []).push(q); puff(q.x, q.y, '#ffd23f', 10); }
function hireAct(e, b, dt) { // người mình thuê: thỉnh thoảng ném ba tờ giấy đuổi việc vào quái
  if ((e.sl -= dt) > 0 || !b) return; e.sl = 2.6; e.pop = .16; const a = Math.atan2(b.y - e.y, b.x - e.x); for (const w of [-.2, 0, .2]) shot({ id: 'p_slip', x: e.x, y: e.y - 8, vx: Math.cos(a + w) * 340, vy: Math.sin(a + w) * 340, t: 1.3, dmg: 11 * ultD(), size: 28, r: 13, pierce: 1, spin: 9 });
}
function drawHire(e) { const fr = calm ? 0 : Math.floor(W.time * 7 + e.wob) % 4; shadow(e.x, e.y + 36, 30); cx.strokeStyle = '#ffd23f'; cx.lineWidth = 3.5; cx.beginPath(); cx.ellipse(e.x, e.y + 36, 34, 13, 0, 0, TAU); cx.stroke(); put(`${e.look}@${fr}${e.pop > 0 ? 'a' : ''}`, e.f.size, e.x, e.y, { flip: e.face, rot: calm ? 0 : Math.sin(W.time * 7 + e.wob) * .07, sx: 1 + (e.pop || 0) }); word(NEMS[e.nm], 25, 19, e.x, e.y - 52, '#ffe9a0'); }
function stepStapler(dt) {
  W.stapT = (W.stapT ?? 1.5) - dt; if (W.stapT > 0) return; const p = W.p, e = nearest(p.x, p.y, 430); if (!e) return; W.stapT = 2.5; const l = hyp(e.x - p.x, e.y - p.y) || 1; W.fx.push({ k: 'line', x: e.x, y: e.y - 6, vx: (e.x - p.x) / l * 900, vy: (e.y - p.y) / l * 900, t: .16, T: .16, c: '#e8ecf4' }); ring(e.x, e.y, 40, '#ff6a5a', .25); if (!quiet('staple', .1)) { tone(900, 300, .05, 'square', .05); noise(3000, 1200, .05, .12, 2); }
  if (!e.f.boss) { e.ice = Math.max(e.ice || 0, e.f.champ ? .5 : 1.4); e.star = 1; } hurtFoe(e, 20 * ultD(), 0, 0, { c: '#ff9a8a', big: 1 });
}
function chuteOpen(d) { // dù vàng: đỡ đúng cú kết liễu, một lần rồi thôi
  const p = W.p, r = G.run; if (!hasPerk('n_para') || d < p.hp) return false; delete r.items.n_para; p.hp = Math.max(1, Math.round(W.s.hp * .4)); p.inv = 2.4; W.chute = 1.6; ring(p.x, p.y, 210, '#ffd23f', .6); puff(p.x, p.y - 20, '#ffe9a0', 24); jolt(8); freeze(.1, .4); say(p.x, p.y - 60, 'Golden Parachute!', '#ffd23f', 1); S.up(); for (const e of foesIn(210)) { const l = hyp(e.x - p.x, e.y - p.y) || 1; e.kx += (e.x - p.x) / l * 500; e.ky += (e.y - p.y) / l * 500; } return true;
}
const officeUp = () => hasPerk('n_office') ? .35 * clamp(hyp(W.p.x, W.p.y) / (R - 60), 0, 1) : 0;

/* ---------- ván lưu ---------- */
function goodNemRun(r) {
  const q = r.nem && nemById(r.nem.id), who = o => !!o && nemOk(o.k) && !!NEMS[o.n] && (!o.wear || !!WEARS[o.wear]); if (r.nem && !(q && !q.st && NEM_AT.includes(r.nem.at) && r.omens?.[r.nem.at] === 'nem')) delete r.nem; if (!r.nem) for (const w in r.omens) if (r.omens[w] === 'nem') delete r.omens[w];
  if (r.nem && (!r.nem.ok || !isNemTool(r.nem.tool))) delete r.nem.tool;
  if (r.pick === 'nem' && !r.nem) r.pick = 0; if (r.hire && !who(r.hire)) delete r.hire; if (r.ceo && !(who(r.ceo) && PERKS.includes(r.ceo.it))) delete r.ceo; if (r.pick === 'ceo' && !r.ceo) r.pick = 0;
  const f = r.fight; if (!f) return; if (f.bit) f.bit = Object.fromEntries(Object.entries(f.bit).filter(([k, n]) => nemOk(k) && n >= 0 && isFinite(n)));
  for (const e of f.foes) if (e.nem) { const n = e.nem; if (!isNemTool(n.tool)) delete n.tool; if (nemOk(e.id) && NEMS[n.n] && JOBT[n.rk] && (n.wear === '' || WEARS[n.wear]) && n.took && [n.cd, n.mv, n.t, n.i].every(isFinite) && (n.mv !== 1 || isFinite(n.vx + n.vy))) continue; delete e.nem; delete e.look; }
}

/* ---------- vẽ ---------- */
const HEADGEAR = { // p, giữa đỉnh đầu (x, y), nửa bề ngang s
  fire(p, x, y, s) { p.fill('#e0352b', C(x - s, y + 3, x - s + 1, y - 7, x - 4, y - 13, x + 5, y - 13, x + s - 1, y - 7, x + s, y + 3), { soft: 1 }); p.fill('#ff7a4a', P(x - 2, y - 15, x + 3, y - 15, x + 3, y - 2, x - 2, y - 2)); p.fill('#b8241c', C(x - s - 7, y + 4, x - s, y, x + s, y, x + s + 4, y + 2, x + s + 2, y + 6, x - s - 6, y + 8)); p.fill('#ffd23f', C(x + 2, y - 8, x + 9, y - 8, x + 8, y, x + 5, y + 2, x + 2, y)); },
  nang(p, x, y, s) { p.fill('#ffc21e', C(x - s, y + 3, x - s + 2, y - 7, x - 4, y - 12, x + 5, y - 12, x + s - 2, y - 7, x + s, y + 3), { soft: 1 }); p.fill('#ffe27a', P(x - 3, y - 14, x + 3, y - 14, x + 3, y - 1, x - 3, y - 1)); p.fill('#e09a10', C(x - s - 2, y + 2, x + s, y + 1, x + s + 7, y + 4, x + s + 5, y + 6, x - s - 2, y + 6)); },
  ben(p, x, y, s) { p.fill('#e0403a', C(x - 2, y - 11, x - 6, y - 22, x - 16, y - 21, x - 20, y - 12, x - 12, y - 14, x - 6, y - 7)); p.fill('#c0c8d8', C(x - s, y + 6, x - s, y - 5, x - 5, y - 13, x + 5, y - 13, x + s, y - 5, x + s, y + 3), { soft: 1 }); p.fill('#e8eef8', P(x - 1, y - 14, x + 3, y - 14, x + 4, y + 2, x, y + 2)); p.fill('#8a94a8', P(x - s - 1, y + 2, x + s + 1, y - 1, x + s + 1, y + 3, x - s - 1, y + 7)); p.dot('#5a6274', x - s + 3, y + 4, x - 4, y + 3, x + 7, y + 1); },
  ban(p, x, y, s) { p.fill('#6a8a3a', C(x - s - 1, y + 4, x - s, y - 6, x - 5, y - 12, x + 5, y - 12, x + s, y - 6, x + s + 2, y + 4), { soft: 1 }); p.fill('#4a6428', C(x - s - 3, y + 3, x, y + 1, x + s + 5, y + 3, x + s + 3, y + 6, x - s - 3, y + 6)); for (const [a, b] of [[-s + 3, -3], [-4, -8], [3, -4], [s - 5, -5]]) p.fill('#8fae54', E(x + a, y + b, 2.4, 1.8), { line: 0 }); p.fill('#5fae4a', C(x + 3, y - 11, x + 7, y - 20, x + 12, y - 18, x + 9, y - 10)); p.fill('#8ad06a', C(x - 2, y - 11, x - 5, y - 19, x, y - 21, x + 3, y - 12)); },
  phep(p, x, y, s) { p.fill('#d8dfe8', P(x - s, y + 4, x - 2, y - 20, x + 3, y - 20, x + s, y + 4)); p.fill('#ffffff', P(x - 3, y + 1, x, y - 16, x + 4, y - 4, x + 2, y + 2), { line: 0 }); p.fill('#a8b2c0', P(x - s + 1, y + 3, x - 5, y - 9, x - 3, y + 2), { line: 0 }); p.fill('#8a94a4', P(x + 5, y + 2, x + 6, y - 8, x + s - 2, y + 3), { line: 0 }); p.fill('#c0c8d4', C(x - s - 4, y + 3, x, y + 1, x + s + 4, y + 3, x + s + 2, y + 6, x - s - 2, y + 7)); p.fill('#ff5a7a', E(x, y - 22, 2.6)); },
  psn(p, x, y, s) { p.fill('#f0d020', C(x - s - 2, y + 9, x - s - 1, y - 6, x - 5, y - 13, x + 5, y - 13, x + s + 1, y - 6, x + s + 1, y + 3, x + s - 4, y + 1, x, y - 2, x - s + 4, y + 3, x - s + 2, y + 10), { soft: 1 }); p.fill('#3a3a44', E(x + 1, y - 7, 5, 4.6)); p.fill('#8ae05a', E(x + 1, y - 7, 2.6, 2.4), { line: 0 }); p.row('#c8a010', x - s, y + 1, 5); },
};
const topRow = q => { for (let y = 0; y < q.h; y++) { let n = 0; for (let x = 0; x < q.w; x++) if (q.c[y * q.w + x]) n++; if (n > q.w * .3) return y; } return 0; }, BRIM = 20;
function lookNem(q) { // id hình của con quái đang đội mũ: vẽ con cũ rồi vẽ mũ đè lên, xong thì dùng như mọi hình quái khác
  const { k, wear: w } = q; if (!HEADGEAR[w]) return k; const id = `${k}#${w}`; if (BEAST[id]) return id; const b = BEAST[k];
  const v = { w: b.w + 8, h: b.h + BRIM, foot: b.foot + BRIM, draw(p, o) { const g = new Pix(b.w, b.h), z = new Pix(b.w, b.h); b.draw(g, o); if (o.f || o.a) b.draw(z, { f: 0, a: 0 }); else z.c = g.c; for (let y = 0; y < b.h; y++) for (let x = 0; x < b.w; x++) { const c = g.c[y * b.w + x]; if (c) p.c[(y + BRIM) * p.w + x + 4] = c; } const [u, t] = crown(k); HEADGEAR[w](p, Math.round((u + .5) * b.w) + 4, Math.round(t * b.h) + BRIM + 2 + topRow(g) - topRow(z), clamp(Math.round(b.w * .17), 10, 14)); } };
  Object.defineProperty(BEAST, id, { enumerable: false, value: v }); Object.defineProperty(FOES, id, { enumerable: false, value: FOES[k] }); return id;
}
function drawNemLow() { // vệt báo trước cú lao tăng ca, quầng dưới chân
  for (const e of W.foes) { const q = e.nem; if (!q || e.dead) continue; const c = JOBT[q.rk].c, y = e.y + e.f.size * .44; cx.globalAlpha = .3; cx.fillStyle = c; cx.beginPath(); cx.ellipse(e.x, y, e.r + 14, (e.r + 14) * .42, 0, 0, TAU); cx.fill(); cx.globalAlpha = .95; cx.strokeStyle = c; cx.lineWidth = 3.5; cx.stroke(); cx.globalAlpha = 1;
    if (q.mv === 1 && !q.on) { const u = 1 - q.t / .75, a = Math.atan2(q.vy, q.vx); cx.save(); cx.translate(e.x, e.y); cx.rotate(a); cx.globalAlpha = .22 + u * .2; cx.fillStyle = '#e02a2a'; cx.fillRect(0, -e.r, 300, e.r * 2); cx.globalAlpha = .5; cx.fillRect(0, -e.r, 300 * u, e.r * 2); cx.restore(); cx.globalAlpha = 1; } }
}
function drawNemTop() { // bảng tên và thanh máu, vẽ trên mọi thứ khác
  for (const e of W.foes) { const q = e.nem; if (!q || e.dead || e.down > 0) continue; const J = JOBT[q.rk], y = e.y - e.f.size * .62 - 16, w = 92; cx.fillStyle = INK; cx.fillRect(e.x - w / 2 - 2, y - 2, w + 4, 11); cx.fillStyle = J.c; cx.fillRect(e.x - w / 2, y, w * clamp(e.hp / e.hp0, 0, 1), 7); put('n_r' + q.rk, 26, e.x - w / 2 - 14, y + 1); word(NEMS[q.n], 25, 21, e.x + 4, y - 6, '#ffffff'); if (e.clang > W.time) put(wearIc(q.wear), 24, e.x + w / 2 + 12, y + 2); }
  if (W.chute > 0) put('n_para', 78, W.p.x, W.p.y - 62 - (1.6 - W.chute) * 10, { a: Math.min(1, W.chute * 2) });
}
Object.assign(ART, {
  n_token: [['#ef9276', 'M-34 -30L0 -45L34 -30L43 2L25 38H-25L-43 2Z', 7], ['#ad4d58', 'M-25 -22L0 -33L25 -22L31 3L18 27H-18L-31 3Z', 4], ['#fff2c7', star(4, 23, 8), 4]],
  n_slips: [['#f386ad', 'M-40 -28L8 -44L30 18L-18 38Z', 6], ['#ffc6dd', 'M-17 -27L39 -16L27 43L-30 30Z', 6], [N, 'M-12 -9L23 -2M-16 6L19 13M-19 20L5 25', 5, '#b34472']],
  n_file: [['#b17030', 'M-42 -33H-11L-4 -23H40V34H-42Z', 6], ['#ffd277', 'M-37 -13H44L36 40H-42Z', 6], ['#fff1c7', rr(-16, 1, 34, 21, 4), 4], [N, 'M-8 12H11', 4, '#966347']],
  n_foam: [['#a3dcd2', 'M-34 -23L6 -38L39 -17V24L0 42L-34 23Z', 7], ['#d6fff0', 'M-34 -23L6 -38L39 -17L0 -1Z', 5], [N, 'M0 -1V41M-23 4L-10 10M12 13L26 6', 5, '#588e90']],
  n_print: [['#fff0d4', 'M-32 -43H14L34 -22V42H-32Z', 6], ['#ced6eb', 'M14 -43V-22H34Z', 5], [N, 'M-20 -13H1M-20 0H19M-20 13H19M-20 25H9', 5, '#77769c'], [N, 'M-22 29L26 -8', 6, '#c34450']],
  p_coffee: [['#fff8ea', 'M-24 -26H24L18 42H-18Z', 7], ['#c88a4a', 'M-22 -8H22L20 18H-20Z', 0], ['#6a4028', 'M-29 -38H29V-26H-29Z', 6], ['#ffffff', 'M-6 -4L2 -4L-1 4L6 4L-6 15L-3 6L-9 6Z', 0]],
  p_slip: [['#ff9ac0', 'M-30 -40L34 -34L28 42L-34 36Z', 7], ['#ffd8e8', 'M-24 -33L28 -28L27 -18L-25 -23Z', 0], [N, 'M-20 -8L18 -4M-21 6L17 10M-22 20L4 23', 5, '#b8406a']],
  n_clock: [['#fff8ea', el(0, 0, 42), 7], [N, 'M0 -24V2L18 14', 8, '#3a3a4a'], ['#e8413a', 'M-2 -42A42 42 0 0 1 42 0L30 0A30 30 0 0 0 -2 -30Z', 0], ['#3a3a4a', el(0, 1, 5), 0]],
  n_meet: [['#8a5a34', el(0, 14, 40, 22), 7], ['#b8804a', el(0, 10, 32, 15), 0], ['#ffb04a', el(-26, -20, 12), 6], ['#6ac0ff', el(0, -30, 12), 6], ['#8ae05a', el(26, -20, 12), 6], ['#fff8ea', 'M-10 6H10V16H-10Z', 3]],
  n_mug: [['#fff8ea', 'M-38 -46H38V46H-38Z', 7], ['#7a8aa8', 'M-29 -37H29V20H-29Z', 4], ['#3a3048', 'M0 -28A15 15 0 0 1 9 -1Q24 4 25 20H-25Q-24 4 -9 -1A15 15 0 0 1 0 -28Z', 0], ['#ff5a4a', el(-6, -15, 3), 0], ['#ff5a4a', el(6, -15, 3), 0], [N, 'M-22 33H22', 6, '#c8412e']],
  n_r0: [['#5aa8e8', 'M-14 -48L0 -22L14 -48L24 -48L6 -14H-6L-24 -48Z', 5], ['#fff8ea', rr(-32, -18, 64, 62, 8), 7], ['#8a94a8', el(-10, 6, 10), 0], ['#8a94a8', 'M-26 34Q-24 18 -10 18Q4 18 6 34Z', 0], [N, 'M12 4H24M12 16H24', 6, '#8a94a8']],
  n_r1: [['#8a5a34', rr(-40, -42, 80, 84, 6), 7], ['#cfe8ff', 'M-28 -30H28V30H-28Z', 4], ['#ffd23f', star(5, 26, 12, 0, 0), 5]],
  n_r2: [['#fff8ea', 'M-34 -44L0 -26L34 -44L38 -24L10 -8H-10L-38 -24Z', 6], ['#e0352b', 'M-11 -28H11L7 -12H-7Z', 6], ['#e0352b', 'M-7 -12H7L18 30L0 48L-18 30Z', 7], ['#ff8a7a', 'M-4 -6H1L-4 32L-11 27Z', 0]],
  n_r3: [['#3a3048', 'M-34 -44L0 -26L34 -44L38 -24L10 -8H-10L-38 -24Z', 6], ['#ffc21e', 'M-11 -28H11L7 -12H-7Z', 6], ['#ffc21e', 'M-7 -12H7L18 30L0 48L-18 30Z', 7], ['#fff2b0', 'M-4 -6H1L-4 32L-11 27Z', 0], ['#5fe0ff', 'M0 2L9 12L0 24L-9 12Z', 4]],
  n_para: [['#ffc21e', 'M-46 -4C-44 -52 44 -52 46 -4Q34 -14 23 -4Q12 -14 0 -4Q-12 -14 -23 -4Q-34 -14 -46 -4Z', 7], ['#fff2b0', 'M-23 -4C-22 -34 -8 -42 0 -42C-6 -30 -2 -14 0 -4Q-12 -14 -23 -4Z', 0], [N, 'M-44 -4L-6 30M-22 -4L-4 30M22 -4L4 30M44 -4L6 30', 4, '#5a4030'], ['#8a5a34', rr(-15, 28, 30, 20, 4), 6], ['#ffd86a', 'M-4 34H4V40H-4Z', 0]],
  n_office: [['#cfe8ff', 'M-42 -40H42V34H-42Z', 7], ['#7ab8e8', 'M-34 -32H-4V4H-34ZM4 -32H34V4H4Z', 0], ['#ffffff', 'M-30 -10L-14 -30H-8L-30 -2ZM8 -10L24 -30H30L8 -2Z', 0], ['#8a5a34', 'M-48 12H48V24H-48Z', 6], ['#6a4028', 'M-40 24H-28V46H-40ZM28 24H40V46H28Z', 5], ['#ffc21e', 'M-10 2H14V12H-10Z', 4]],
  n_card: [['#3a3a5a', rr(-46, -30, 92, 60, 9), 7], ['#ffc21e', 'M-46 -16H46V-4H-46Z', 0], ['#e8ecf4', 'M-36 8H-8V16H-36Z', 0], ['#ff8a3a', el(22, 14, 10), 0], ['#ffd23f', el(32, 14, 10), 0]],
  n_stapler: [['#3a3048', 'M-46 24H44V36H-46Z', 6], ['#e0352b', 'M-46 12C-46 -8 -34 -22 -14 -24L38 -30Q48 -28 46 -16L42 -6L-20 6L-30 14Z', 7], ['#ff8a7a', 'M-34 -4C-30 -14 -20 -18 -10 -18L34 -23V-18L-8 -11Q-24 -8 -28 0Z', 0], ['#c8d0dc', 'M-22 8L42 -4V8L-16 18Z', 5]],
});
ACH.push({ id: 'nem1', name: 'Nothing Personal', s: 'Beat a nemesis', ic: 'n_mug', need: 1, val: s => s.nemw || 0, coin: 60 }, { id: 'nemceo', name: 'Hostile Takeover', s: 'Beat a nemesis that made it to CEO', ic: 'n_r3', need: 1, val: s => s.nemr?.[3] || 0, coin: 200, gem: 5 });
