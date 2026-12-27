// Stickers: miếng dán lên vũ khí. Mỗi miếng cộng một chỉ số cho riêng vũ khí đó và cho nó một sức mạnh riêng.
// Mỗi shop bán một gói, xé ra 3 miếng chọn 1; gói ở wave 2, 5, 8 miễn phí, hai gói sau (sau tinh anh) chắc chắn có miếng lấp lánh (Shiny, chỉ số gấp đôi).
// Vũ khí ghi miếng đang dán ở w.st. Lột ra, bán, ghép hay hợp thể thì miếng dán về tay (run.stk), không bao giờ mất.
const STICKS = {
  hot: { name: 'Hot Stuff', s: 'Its kills blow up in flames', st: { dmg: .12 }, pow: 'Whoever this weapon defeats blows up and sets the neighbors on fire.' },
  sniff: { name: 'Scratch & Sniff', s: 'Crits leave a stink cloud', st: { crit: .1 }, pow: 'Critical hits leave a cloud that poisons and slows everyone inside.' },
  zap: { name: 'High Voltage', s: 'Every 6th hit zaps 3 more', st: { as: .12 }, pow: 'Every sixth hit jumps to three more enemies nearby and shocks them.' },
  paint: { name: 'Wet Paint', s: 'Painted foes take +12% damage', st: { range: .15 }, pow: 'Hits cover enemies in paint. For 3 seconds, everything hurts them 12% more.' },
  frag: { name: 'Fragile', s: 'Loses its bonus when you get hurt', st: { dmg: .4 }, pow: 'Getting hurt cracks it: the damage bonus is gone for 5 seconds.' },
  kick: { name: 'Kick Me', s: 'Kicks foes into each other', st: { dmg: .15 }, pow: 'Hits send enemies flying. If one bumps into another, both get hurt.' },
  best: { name: 'Best Before', s: '+60% damage early, then goes stale', st: { as: .08 }, pow: 'Starts every wave with +60% damage and goes stale over 40 seconds.' },
  gold: { name: 'Gold Star', s: 'Stronger for every 10 kills', st: { crit: .05 }, pow: 'Every 10 kills give it +3% damage for the rest of the run, up to +60%.' },
  bogo: { name: 'Buy 1 Get 1', s: 'Every 4th attack comes twice', st: { as: .08 }, pow: 'Every fourth attack is followed by a free one.' },
  send: { name: 'Return to Sender', s: 'Sends enemy shots back', st: { dmg: .1 }, pow: 'Attacks knock the nearest enemy shot back at them, harder than before.' },
  tag: { name: 'Price Tag', s: '1 in 6 kills drops 2 extra gems', st: { dmg: .12 }, pow: 'One in six kills made with it drops 2 extra gems.' },
  well: { name: 'Get Well Soon', s: 'Every 12 kills heal 2 HP', st: { as: .08 }, pow: 'Every 12 kills made with it heal 2 HP.' },
};
// Holo: như Shiny mà sức mạnh riêng cũng mạnh hơn. Misprint: in sai một chữ, và chạy đúng theo chữ in sai. Hai loại đều có chỉ số gấp đôi. [dòng ngắn, dòng đầy đủ]
const HOLO = {
  hot: ['Its kills blow up, big time', 'Whoever this weapon defeats blows up twice as hard, over a wider area, and sets the neighbors on fire.'],
  sniff: ['Crits leave a huge stink cloud', 'Critical hits leave a much bigger, stronger cloud that poisons and slows everyone inside.'],
  zap: ['Every 4th hit zaps 5 more', 'Every fourth hit jumps to five more enemies nearby and shocks them.'],
  paint: ['Painted foes take +20% damage', 'Hits cover enemies in paint. For 3 seconds, everything hurts them 20% more.'],
  frag: ['Cracks for just 2 seconds', 'Getting hurt cracks it: the damage bonus is gone, but only for 2 seconds.'],
  kick: ['Kicks foes into each other, hard', 'Hits send enemies flying. If one bumps into another, both get hurt twice as much.'],
  best: ['+90% damage early, goes stale slowly', 'Starts every wave with +90% damage and goes stale over 60 seconds.'],
  gold: ['Much stronger for every 10 kills', 'Every 10 kills give it +5% damage for the rest of the run, up to +100%.'],
  bogo: ['Every 2nd attack comes twice', 'Every second attack is followed by a free one.'],
  send: ['Sends enemy shots back in pairs', 'Attacks knock the 2 nearest enemy shots back at them, twice as hard.'],
  tag: ['1 in 4 kills drops 3 extra gems', 'One in four kills made with it drops 3 extra gems.'],
  well: ['Every 6 kills heal 2 HP', 'Every 6 kills made with it heal 2 HP.'],
}, TYPO = {
  hot: ['Shot Stuff', 'Its kills burst into 6 fiery shots', 'Whoever this weapon defeats bursts into 6 fiery shots.'],
  sniff: ['Scratch & Stiff', 'Crits freeze foes stiff', 'Critical hits freeze enemies stiff for 1 second. Bosses only shiver and take more damage.'],
  zap: ['Shy Voltage', 'Every 5th hit zaps the 6 farthest foes', 'Every fifth hit sends lightning to the 6 enemies farthest away. It would rather not talk to the ones nearby.'],
  paint: ['Wet Pain', 'Painted foes keep getting hurt', 'Hits cover enemies in pain. For 3 seconds it keeps hurting them, and everything else hurts them 12% more.'],
  frag: ['Agile', 'Never breaks. You run 8% faster too', 'Not fragile at all. The bonus never breaks, and you run 8% faster.', { as: .4 }],
  kick: ['Pick Me', 'Everyone nearby runs into the hit', 'Hits pull in everyone nearby and hurt them a little. Me! Me! Me!'],
  best: ['Beast Before', 'Starts tame, ends a beast', 'Starts every wave plain and gets wilder: up to +100% damage after 40 seconds. Bosses hate it.'],
  gold: ['Cold Star', 'Every 10 kills freeze everyone near you', 'Every 10 kills made with it freeze everyone near you.'],
  bogo: ['Buy 1 Get 11', 'Every 11th attack is followed by 11 more', 'Every eleventh attack is followed by 11 free ones at half damage. Somebody at the print shop got fired.'],
  send: ['Return to Spender', 'Sends enemy shots back, with a refund', 'Attacks knock the nearest enemy shot back at them. Every third one also pays you a gem.'],
  tag: ['Prize Tag', '1 in 20 kills drops a prize', 'One in twenty kills made with it drops a prize jar: bombs, magnets, ice, hearts...'],
  well: ['Get Swell Soon', 'Every 12 kills add 1 max HP', 'Every 12 kills made with it add 1 max HP for the rest of the run, up to 20.'],
};
const STICKERS = {}, STK_TIERS = ['', 'Shiny', 'Holo', 'Misprint']; // mã miếng dán: hot, hot2 (Shiny), hot3 (Holo), hot4 (Misprint); tr là bậc 0 tới 3
for (const k in STICKS) { const q = STICKS[k], st = Object.fromEntries(Object.entries(q.st).map(([a, v]) => [a, v * 2])), [n, s, pow, own] = TYPO[k]; Object.assign(STICKERS, { [k]: { ...q, k, tr: 0 }, [k + '2']: { ...q, k, tr: 1, name: 'Shiny ' + q.name, st }, [k + '3']: { ...q, k, tr: 2, name: 'Holo ' + q.name, st, s: HOLO[k][0], pow: HOLO[k][1] }, [k + '4']: { k, tr: 3, name: n, s, pow, st: own || st } }); }
const STALE = 40, CRACKED = 5, SWELL_MAX = 20;
const starUp = (r, tr = 0) => Math.min(tr === 2 ? 1 : .6, Math.floor((r?.starN || 0) / 10) * (tr === 2 ? .05 : .03));

/* ---------- gói sticker và chỗ dán ---------- */
const packKey = r => r.rush ? 'b' + r.rush.n : 'w' + r.wave, packWaves = [1, 4, 7], packFree = r => !r.rush && packWaves.includes(r.wave);
const packCost = r => packFree(r) ? 0 : Math.round((14 + 2 * Math.min(8, r.wave)) * 1.1 ** deep(r.wave));
const packOpen = r => r.pack?.L?.length > 0, packGone = r => !packOpen(r) && r.pack?.k === packKey(r);
function rollPack(r) { // sau tinh anh thì chắc chắn có một miếng từ Shiny trở lên; Boss Rush ít quái con nên bỏ loại ăn theo số quái
  const L = shuffled(Object.keys(STICKS).filter(k => !r.rush || !['tag', 'gold', 'well'].includes(k))).slice(0, 3), sure = packFree(r) && r.wave > 1 ? Math.floor(Math.random() * 3) : -1; const up = 1 + stats(r).luck * .3, late = r.wave > 6 ? 2 : 1;
  return L.map((k, i) => { const z = Math.random() / up; return stkAt(k, i === sure ? z < .03 * late ? 3 : z < .15 * late ? 2 : 1 : z < .01 ? 3 : z < .035 ? 2 : z < .11 ? 1 : 0); });
}
function openPack() {
  const r = G.run; if (!packOpen(r)) { const c = packCost(r); if (packGone(r) || r.cash < c) return; r.cash -= c; spend(r, c); r.pack = { k: packKey(r), L: rollPack(r) }; tally('packs'); S.buy(); if (!quiet('rip', .2)) noise(5200, 1800, .22, .2, .8); fresh = 'pack'; drawShop(); } openInfo('k:0');
}
function takeSticker(id) { // lấy một miếng trong gói, rồi hỏi dán lên đâu
  const r = G.run; if (!r.pack?.L?.includes(id)) return; r.pack.L = []; (r.stk ||= []).push(id); flag('stk', STICKERS[id].k); if (STICKERS[id].tr) { peak('shiny', 1); flag('sx', id); S.up(); } else S.coin(); drawShop(); openInfo('j:' + (r.stk.length - 1));
}
let slapped = null; // vũ khí vừa được dán, để miếng dán nảy lên một cái
function stickOn(j, i) {
  const r = G.run, w = r.weapons[i], id = r.stk?.[j]; if (!w || !id) return; r.stk.splice(j, 1); if (w.st) r.stk.push(w.st); w.st = id; slapped = w; tally('stuck'); if (r.weapons.length === 6 && r.weapons.every(q => q.st)) peak('stk6', 1);
  if (!quiet('slap', .1)) { noise(900, 300, .07, .3, 1); tone(300, 620, .1, 'triangle', .08); } closeInfo(); drawShop(); slapped = null;
}
const keepSticker = w => { if (w?.tp) keepSticker(w.tp); if (w?.st) { (G.run.stk ||= []).push(w.st); delete w.st; } };
const stkAt = (k, ra) => k + ['', '2', '3', '4'][ra || 0];
function passSticker(to, ...from) { if(from.length===1 && from[0].id===to.id)inheritWild(to,from[0]); for (const w of from) passTape(to, w); for (const w of from) takeRare(to, w); for (const w of from) if (w.st) { if (to.st) keepSticker(w); else { to.st = w.st; delete w.st; } } } // ghép hai món: món còn lại giữ một miếng, miếng dư về tay
function labelAll(r) { if (!hasTwist('label', r)) return; const L = shuffled(Object.keys(STICKS)); r.weapons.forEach((w, i) => { if (!w.st) flag('stk', w.st = L[i % L.length]); }); } // luật Label Maker: đầu wave dán cho món nào còn trống
function peelOff(i) { const r = G.run, w = r.weapons[i]; if (!w?.st) return; keepSticker(w); if (!quiet('slap', .1)) noise(3200, 5200, .16, .16, 1.4); drawShop(); openInfo('j:' + (r.stk.length - 1)); }
function goodSticks(r) { // ván lưu: miếng dán lạ thì bỏ
  const ok = k => Object.hasOwn(STICKERS, k || ''), L = Array.isArray(r.stk) ? r.stk.filter(ok).slice(0, 40) : []; for (const w of r.weapons) if (w.st && !ok(w.st)) delete w.st; if (L.length) r.stk = L; else delete r.stk;
  if (r.pack) { if (typeof r.pack.k !== 'string' || !Array.isArray(r.pack.L)) delete r.pack; else r.pack.L = r.pack.L.filter(ok).slice(0, 3); } if (!(r.starN > 0)) delete r.starN; if (!(r.swell > 0)) delete r.swell; else r.swell = Math.min(SWELL_MAX, Math.floor(r.swell));
}

/* ---------- giao diện ---------- */
const stk = (id, n = 100) => img('st_' + id, n);
const stkCls = id => ['', 'shiny', 'holo', 'typo'][STICKERS[id].tr];
const stkBadge = w => w.st ? `<span class="stkb ${stkCls(w.st)} ${slapped === w ? 'slap' : ''}">${stk(w.st, 60)}</span>` : '';
const stkTiles = r => (r.stk || []).map((id, i) => `<button class="it stk ${stkCls(id)}" data-k="j${i}" data-info="j:${i}" aria-label="${STICKERS[id].name}, not stuck on anything yet">${stk(id)}</button>`).join('');
function packBtn(r) {
  if (packGone(r)) return ''; const open = packOpen(r), c = packCost(r), dim = !open && r.cash < c; return `<button class="spack ${open || !c ? 'free' : ''}" data-k="pk" data-act="pack" aria-label="Sticker pack, ${open ? 'open: pick one' : c ? c + ' gems' : 'free'}" ${dim ? 'disabled' : ''}>${ic('i_pack')}<span>${open ? 'Pick' : c ? ic('ngoc') + c : 'Free'}</span></button>`;
}
const starNote = (id, r = G.run) => STICKERS[id].k === 'gold' && STICKERS[id].tr < 3 && r?.starN ? `<p class="starn">${ic('st_gold')}+${Math.round(starUp(r, STICKERS[id].tr) * 100)}%</p>` : '';
const packInfo = r => `<h2>Pick a sticker</h2><div class="stks">${r.pack.L.map((id, i) => { const q = STICKERS[id]; return `<button data-stk="${id}" class="${stkCls(id)}" style="--i:${i}">${stk(id, 130)}<b>${q.name}</b><span class="chips">${chips(q.st)}</span><span class="p">${q.s}</span></button>`; }).join('')}</div>`;
function stickInfo(r, j) { // miếng đang cầm: dán lên vũ khí nào
  const id = r.stk[j], q = STICKERS[id]; return `<div class="stkbig ${stkCls(id)}">${stk(id, 130)}</div><h2>${q.name}</h2><div class="chips">${chips(q.st)}</div><p>${q.pow}</p>${starNote(id, r)}<h3 class="where">Stick it on</h3><div class="slots">${r.weapons.map((g, i) => `<button class="slot lv${g.lv}${rarCls(g)}" data-put="${j},${i}" aria-label="${gunName(g)} ${weaponRank(g)}${g.st ? ', has ' + STICKERS[g.st].name : ''}">${gunFace(g)}</button>`).join('')}</div>`;
}
const stickNote = w => w.st ? `<p class="note stkn">${ic('st_' + w.st)}<span><b>${STICKERS[w.st].name}.</b> ${STICKERS[w.st].s}${STICKERS[w.st].k === 'gold' && STICKERS[w.st].tr < 3 && G.run?.starN >= 10 ? `: +${Math.round(starUp(G.run, STICKERS[w.st].tr) * 100)}%` : ''}</span></p>` : '';
function drawAlbum() { // trang Stickers trong Book
  $('ach').innerHTML = `${bookTop()}<section class="achs album">${Object.keys(STICKS).map(k => `<article class="ach"><b>${stkFound(k) ? STICKS[k].name : '???'}</b><div>${[0, 1, 2, 3].map(tr => { const id = stkAt(k, tr), on = stkFound(id); return tile('r:' + id, `<span class="${on ? stkCls(id) : ''}">${stk(id)}</span>`, on, on ? STICKERS[id].name : '???', '', on ? rarCls({ ra: tr }) : ''); }).join('')}</div></article>`).join('')}</section>`;
}
const stkFound = id => STICKERS[id].tr ? META.st.sx?.[id] : META.st.stk?.[id], foundTier = tr => Object.keys(STICKS).filter(k => stkFound(stkAt(k, tr))).length;
const albumInfo = id => { const q = STICKERS[id]; return stkFound(id) ? `<div class="stkbig ${stkCls(id)}">${stk(id, 130)}</div><h2>${q.name}</h2><div class="chips">${chips(q.st)}</div><p>${q.pow}</p>` : `<span class="tl dark big">${stk(id, 130)}</span><h2>???</h2><p>${['Hiding in a sticker pack', 'A shiny one, hiding in a sticker pack', 'Holo stickers are rare', 'Something went very wrong at the print shop'][q.tr]}</p>`; };
ACH.push({ id: 'album', name: 'Sticker Shock', s: 'Find all 12 stickers', ic: 'i_pack', need: Object.keys(STICKS).length, val: s => cnt(s.stk), coin: 80 }, { id: 'stk6', name: 'Stick With It', s: 'Hold 6 weapons with a sticker on each', ic: 'st_gold', need: 1, val: s => s.stk6 || 0, coin: 50 });

/* ---------- trong trận ---------- */
const stickSt = g => STICKERS[g.st]?.st || 0; // chỉ số cộng thêm của riêng một vũ khí; 0.dmg là undefined nên không cần kiểm
function stickMul(g) {
  const q = STICKERS[g.st]; if (!q) return 1; const tr = q.tr; if (cracked(q)) return 1; if (g.free > 0 && q.k === 'bogo' && tr === 3) return .5;
  return 1 + (q.st.dmg || 0) + (q.k === 'best' ? tr === 3 ? Math.min(1, W.time / STALE) : tr === 2 ? .9 * Math.max(0, 1 - W.time / 60) : .6 * Math.max(0, 1 - W.time / STALE) : q.k === 'gold' && tr < 3 ? starUp(G.run, tr) : 0);
}
const cracked = q => q.k === 'frag' && q.tr < 3 && W.time < (W.crack || 0) - (q.tr === 2 ? 3 : 0); // Holo chỉ nứt 2 giây, Agile thì không bao giờ
const agile = r => arms(r).filter(w => w.st === 'frag4').length * .08; // Agile: chạy nhanh hơn
function crackUp() { if (!withSubs(W.guns).some(g => STICKERS[g.st]?.k === 'frag' && STICKERS[g.st].tr < 3)) return; if (!(W.time < W.crack)) say(W.p.x, W.p.y - 64, 'Crack!', '#ffb0a0'); W.crack = W.time + CRACKED; }
function stickFire(g, o, d, op) { // vũ khí có sticker vừa ra đòn; op đi theo mọi viên đạn của đòn này
  const { k, tr } = STICKERS[g.st]; op.st = g.st; op.sd = d;
  if (k === 'bogo') { if (g.free > 0) { if (--g.free) g.t = .1; } else if ((g.sn = (g.sn || 0) + 1) % (tr === 3 ? 11 : tr === 2 ? 2 : 4) === 0) { g.free = tr === 3 ? 11 : 1; g.t = .1; } }
  if (k === 'send' && !(W.time < W.swatT)) for (let n = tr === 2 ? 2 : 1; n--;) { let b = null, m = 210; for (const q of W.bad) { const l = hyp(q.x - o.x, q.y - o.y); if (q.t > 0 && l < m) { m = l; b = q; } } if (!b) break; b.t = 0; W.swatT = W.time + .4; // nhiều vũ khí cùng dán thì vẫn không chặn hết đạn
    const e = nearest(b.x, b.y, 700), a = e ? Math.atan2(e.y - b.y, e.x - b.x) : Math.atan2(b.y - o.y, b.x - o.x); sparks(b.x, b.y, a, 4, '#ff8a7a', 260); shot({ id: b.id || 'dan1', x: b.x, y: b.y, vx: Math.cos(a) * 560, vy: Math.sin(a) * 560, rot: a, t: 1.1, dmg: d * (tr === 2 ? 3 : 1.5), size: 26, r: 15, pierce: 1, o: { w: g.id } }); tally('swat'); if (!quiet('swat', .06)) tone(900, 1700, .08, 'triangle', .08);
    if (tr === 3 && (W.refund = (W.refund || 0) + 1) % 3 === 0 && W.refund < 46) gemAt(b.x, b.y, 1); }
}
const gemAt = (x, y, v) => W.drops.push({ id: 'ngoc', x, y, v, vx: rnd(-90, 90), vy: rnd(-90, 90), t: 0 });
function stickHit(e, o, crit) { // đòn trực tiếp (hoặc vũng lửa của vũ khí) vừa trúng; mọi sát thương ở đây là dot nên không gọi vòng lại
  const { k, tr } = STICKERS[o.st], d = o.sd;
  if (k === 'paint') { if (!(e.paint > W.time)) { puff(e.x, e.y - 6, tr === 3 ? '#ff5a6a' : '#4ab8ff', 3); e.painK = 0; } e.paint = W.time + 3; e.painK = Math.max(e.painK || 0, tr === 2 ? .2 : .12); if (tr === 3) { if (!(e.pain > W.time)) e.painT = W.time + .5; e.pain = W.time + 3; e.painD = Math.max(d * .3, e.painD || 0); e.painW = o.w; } }
  else if (k === 'sniff' && tr === 3) { if (!crit || e.stiff > W.time) return; e.stiff = W.time + 2.5; if (e.f.boss) return afflict(e, 'shock'); e.ice = Math.max(e.ice, e.f.champ ? .4 : 1); e.star = 0; puff(e.x, e.y, '#d8f0c8', 6); if (!quiet('stiff', .12)) tone(1700, 2300, .08, 'triangle', .04); }
  else if (k === 'sniff') { if (!crit || W.zones.length >= 40 || W.stinky > W.time) return; W.stinky = W.time + .35; W.zones.push({ x: e.x, y: e.y + e.r * .4, r: (tr === 2 ? 80 : 50) * area(), t: tr === 2 ? 3.6 : 2.4, tick: .1, dmg: d * (tr === 2 ? .25 : .15), psn: 1, w: o.w }); puff(e.x, e.y, '#b8f07a', 4); }
  else if (k === 'zap' && tr === 3) { if ((W.shy = (W.shy || 0) + 1) % 5) return; const L = foesIn(620).sort((a, b) => hyp(b.x - W.p.x, b.y - W.p.y) - hyp(a.x - W.p.x, a.y - W.p.y)).slice(0, 6); for (const q of L) { skyBolt(q.x, q.y); hurtFoe(q, d * .9, 0, 0, { dot: 1, w: o.w, c: '#ffe15a' }); if (!q.dead) afflict(q, 'shock'); } if (!quiet('zapst', .08)) tone(1700, 300, .14, 'square', .035); }
  else if (k === 'zap') { if ((W.zaps = (W.zaps || 0) + 1) % (tr === 2 ? 4 : 6)) return; const L = foesIn(210, e.x, e.y).filter(q => q !== e).sort((a, b) => hyp(a.x - e.x, a.y - e.y) - hyp(b.x - e.x, b.y - e.y)).slice(0, tr === 2 ? 5 : 3); if (!L.length) L.push(e); for (const q of L) { W.fx.push({ k: 'zap', pts: [[e.x, e.y], [(e.x + q.x) / 2 + rnd(-16, 16), (e.y + q.y) / 2 + rnd(-16, 16)], [q.x, q.y]], x: e.x, y: e.y, t: .18, T: .18 }); hurtFoe(q, d * .7, 0, 0, { dot: 1, w: o.w, c: '#ffe15a' }); if (!q.dead) afflict(q, 'shock'); } if (!quiet('zapst', .08)) tone(1500, 500, .08, 'square', .03); }
  else if (k === 'kick' && tr === 3) { if (e.pickT > W.time) return; e.pickT = W.time + 1.1; let n = 0; for (const q of foesIn(180, e.x, e.y)) { if (q === e || q.f.boss) continue; const l = hyp(e.x - q.x, e.y - q.y) || 1, m = Math.min(520, l * 5) / (1 + q.r / 40) * (q.f.champ ? .4 : 1); q.kx += (e.x - q.x) / l * m; q.ky += (e.y - q.y) / l * m; hurtFoe(q, d * .35, 0, 0, { dot: 1, w: o.w, c: '#ffd0a0' }); n++; } if (n) { ring(e.x, e.y, 60, '#ffe9c0', .2); if (n > 2 && !quiet('pickme', .8)) say(e.x, e.y - 36, 'Me! Me! Me!', '#ffe9c0'); } }
  else if (k === 'kick') { if (e.f.boss || e.dead || e.kt > W.time || e.kcd > W.time) return; e.kt = W.time + .45; e.kcd = W.time + 1; e.kd = d * (tr === 2 ? 2 : 1); const m = (tr === 2 ? 700 : 520) / (1 + e.r / 34) * (e.f.champ ? .4 : 1); const a = o.zone ? Math.atan2(e.y - W.p.y, e.x - W.p.x) : Math.atan2(e.hy, e.hx); e.kx += Math.cos(a) * m; e.ky += Math.sin(a) * m; puff(e.x, e.y + e.r * .5, '#e8dcc0', 3); }
}
function stickKill(e, o) {
  if (W.over) return; const { k, tr } = STICKERS[o.st], d = o.sd;
  if (k === 'hot' && tr === 3) { if (W.shots.length > 120) return; const a0 = rnd(TAU); puff(e.x, e.y, '#ffc83d', 5); if (!quiet('hotpop', .07)) noise(900, 240, .14, .22, .9); for (let i = 0; i < 6; i++) { const a = a0 + i / 6 * TAU; shot({ id: 'ember', x: e.x, y: e.y, vx: Math.cos(a) * 430, vy: Math.sin(a) * 430, rot: a, t: .55, dmg: d * .45, size: 26, r: 12, pierce: 1, o: { dot: 1, w: o.w, c: '#ffa04a' }, on: q => { if (!q.dead) afflict(q, 'burn', d * .3); } }); } }
  else if (k === 'hot') { const r = (tr === 2 ? 104 : 78) * area(); ring(e.x, e.y, r, '#ff8a2e', .28); puff(e.x, e.y, '#ffc83d', 6); puff(e.x, e.y, '#ff5a2a', 5); if (!quiet('hotpop', .07)) noise(700, 140, .16, .24, .9); for (const q of foesIn(r, e.x, e.y)) if (q !== e) { hurtFoe(q, d * (tr === 2 ? 1 : .5), 0, 0, { dot: 1, w: o.w, c: '#ffa04a' }); if (!q.dead) afflict(q, 'burn', d * .5); } }
  else if (k === 'gold' && tr === 3) { if ((W.colds = (W.colds || 0) + 1) % 10) return; ring(W.p.x, W.p.y, 330, '#c8f0ff', .45); say(W.p.x, W.p.y - 62, 'Brrr!', '#c8f0ff'); if (!quiet('brr', .3)) tone(1900, 900, .3, 'triangle', .06); for (const q of foesIn(330)) if (q.f.boss) afflict(q, 'slow'); else { q.ice = Math.max(q.ice, q.f.elite || q.f.champ ? .6 : 1.6); q.star = 0; } }
  else if (k === 'gold') { const r = G.run, was = starUp(r); r.starN = (r.starN || 0) + 1; if (starUp(r) > was) { say(e.x, e.y - 34, 'Good job!', '#ffe15a'); puff(e.x, e.y, '#ffe15a', 5); } }
  else if (k === 'tag' && tr === 3) { if (Math.random() < 1 / 20 && (W.jars ||= []).length < 4) { say(e.x, e.y - 34, 'Winner!', '#ffd23f'); W.jars.push({ x: e.x, y: e.y, id: pick(jarBag()), t: JAR_LIFE, in: .35 }); if (!quiet('prize', .2)) tone(700, 1400, .16, 'square', .04); } }
  else if (k === 'tag') { if (!W.boss && Math.random() < (tr === 2 ? 1 / 4 : 1 / 6)) { say(e.x, e.y - 34, 'Sale!', '#8ff0c8'); gemAt(e.x, e.y, tr === 2 ? 3 : 2); } }
  else if (k === 'well' && tr === 3) { const r = G.run; if ((W.swells = (W.swells || 0) + 1) % 12 || (r.swell || 0) >= SWELL_MAX) return; r.swell = (r.swell || 0) + 1; W.s.hp++; heal(1); say(W.p.x, W.p.y - 62, '+1 max HP', '#ff9ab8'); ring(W.p.x, W.p.y, 46, '#ff9ab8', .3); }
  else if (k === 'well') { if ((W.wells = (W.wells || 0) + 1) >= (tr === 2 ? 6 : 12)) { W.wells = 0; heal(2); ring(W.p.x, W.p.y, 46, '#ff9ab8', .3); } }
}
function stepStick() { // Kick Me: con đang bay đụng con khác. Wet Pain: đau dai dẳng
  for (const e of W.foes) {
    if (e.pain > W.time && !e.dead && W.time > e.painT) { e.painT = W.time + .5; hurtFoe(e, e.painD, 0, 0, { dot: 1, w: e.painW, c: '#ff8a9a' }); }
    if (!(e.kt > W.time) || e.dead) continue; for (const q of W.foes) {
      if (q === e || q.dead || q.down > 0 || hyp(q.x - e.x, q.y - e.y) > e.r + q.r + 5) continue; const d = e.kd; e.kt = 0; const l = hyp(q.x - e.x, q.y - e.y) || 1, m = q.f.boss ? 0 : 260 / (1 + q.r / 30); q.kx += (q.x - e.x) / l * m; q.ky += (q.y - e.y) / l * m; e.kx *= -.3; e.ky *= -.3;
      ring((e.x + q.x) / 2, (e.y + q.y) / 2, 30, '#ffe9c0', .2); if (!quiet('bonk', .1)) { tone(260, 120, .1, 'square', .05); say(e.x, e.y - 34, 'Bonk!', '#ffe9c0'); } hurtFoe(q, d * 1.2, 0, 0, { dot: 1, c: '#ffd0a0', big: 1 }); hurtFoe(e, d * .8, 0, 0, { dot: 1, c: '#ffd0a0' }); break;
    }
  }
}
function drawStick(g, x, y, al) { const q = STICKERS[g.st], bad = cracked(q) || q.k === 'best' && q.tr < 3 && W.time > (q.tr === 2 ? 60 : STALE); put('st_' + g.st, 17, x, y, { rot: .25 * (g.i % 2 ? 1 : -1), a: bad ? al * .4 : al }); }
const drawPaint = e => put(e.pain > W.time ? 'drip2' : 'drip', Math.min(44, e.f.size * .46), e.x - e.r * .15, e.y - e.f.size * .22, { a: e.paint - W.time < .5 ? .45 : .9 }); // vệt sơn trên đầu

/* ---------- hình: viền trắng cắt theo dáng; bản lấp lánh viền vàng ---------- */
const spikes = (n, a, b, t = 0) => 'M' + Array.from({ length: n * 2 }, (_, i) => { const q = t - Math.PI / 2 + i * Math.PI / n, r = i % 2 ? b : a; return `${(Math.cos(q) * r).toFixed(1)} ${(Math.sin(q) * r).toFixed(1)}`; }).join('L') + 'Z';
const CLOUDY = m => `M${-26 * m} ${22 * m}C${-48 * m} ${20 * m} ${-46 * m} ${-8 * m} ${-28 * m} ${-10 * m}C${-30 * m} ${-32 * m} ${-4 * m} ${-40 * m} ${6 * m} ${-24 * m}C${22 * m} ${-36 * m} ${42 * m} ${-20 * m} ${32 * m} ${-4 * m}C${48 * m} ${4 * m} ${42 * m} ${26 * m} ${24 * m} ${23 * m}C${14 * m} ${36 * m} ${-14 * m} ${36 * m} ${-26 * m} ${22 * m}Z`;
const TAGGY = m => `M${-44 * m} 0L${-20 * m} ${-27 * m}H${42 * m}V${27 * m}H${-20 * m}Z`, HEARTY = m => `M0 ${40 * m}C${-60 * m} ${2 * m} ${-40 * m} ${-44 * m} 0 ${-20 * m}C${40 * m} ${-44 * m} ${60 * m} ${2 * m} 0 ${40 * m}Z`;
const STICK_ART = { // [viền ngoài, các lớp bên trong]
  hot: [el(0, 0, 45), [['#ff9a2e', el(0, 0, 37)], ['#e0301e', 'M2 -34C6 -20 26 -12 24 10C23 27 12 33 0 33C-14 33 -24 24 -23 9C-22 0 -14 -4 -13 -16C-6 -12 -4 -6 -4 -2C2 -10 4 -22 2 -34Z'], ['#ffe15a', 'M2 -4C10 6 15 10 13 20C11 28 5 31 0 31C-8 31 -13 25 -12 17C-11 11 -6 10 -5 4C0 6 1 8 1 11C3 6 3 0 2 -4Z']]],
  sniff: [CLOUDY(1.14), [['#a8e04a', CLOUDY(.94)], ['#d8f88a', 'M-26 -4C-26 -22 -8 -28 0 -18C-12 -18 -18 -12 -26 -4Z'], [N, 'M-20 -4L-10 6M-10 -4L-20 6M10 -4L20 6M20 -4L10 6', 5, '#3a5a1e'], [N, 'M-12 18Q-6 12 0 18Q6 24 12 18', 5, '#3a5a1e']]],
  zap: [spikes(9, 48, 35), [['#ffd23f', spikes(9, 39, 28)], ['#2a6ad8', 'M8 -32L-18 6H-3L-10 32L20 -8H4Z'], ['#8fd0ff', 'M4 -22L-10 2H-2Z']]],
  paint: ['M-40 -30Q-42 -44 -28 -44H28Q42 -44 40 -30V4Q40 16 30 14Q28 42 14 42Q2 42 4 22Q-6 18 -8 26Q-10 38 -22 36Q-34 34 -32 16Q-42 14 -40 0Z', [['#3aa8f0', 'M-32 -28Q-33 -37 -24 -37H24Q33 -37 32 -28V0Q32 7 24 5Q22 34 14 34Q7 34 11 12Q-12 10 -15 20Q-17 30 -22 28Q-28 26 -25 7Q-33 6 -32 -4Z'], ['#a8e0ff', 'M-26 -30H-4V-24H-26ZM-26 -20H-14V-15H-26Z'], ['#1a70c0', 'M14 -30H26V0H18Q20 -14 14 -30Z']]],
  frag: [rr(-38, -46, 76, 92, 9), [['#e0342a', rr(-31, -39, 62, 78, 4)], ['#fff8ea', 'M-18 -30H18Q20 -4 4 2V20H14V27H-14V20H-4V2Q-20 -4 -18 -30Z'], ['#a8d8f0', 'M-12 -18H12Q10 -6 0 -4Q-10 -6 -12 -18Z'], [N, 'M4 -30L-2 -20L6 -14L0 -4', 4, '#e0342a']]],
  kick: ['M-42 -34L38 -44L44 34L-34 46Z', [['#fff0a0', 'M-34 -28L32 -36L37 28L-28 38Z'], ['#5a3a28', 'M-10 -24L10 -26L12 0Q28 4 28 14L27 20L-12 24Q-14 4 -10 -24Z'], ['#c88a4a', 'M-12 18L28 14L28 22L-11 27Z'], [N, 'M-24 -14L-17 -12M-26 -2L-18 -3M-24 12L-17 8', 5, '#e0342a']]],
  best: ['M-32 -26L-16 -48H20L36 -26V46H-32Z', [['#f4f8ff', 'M-25 -22H29V39H-25Z'], ['#4a8ae8', 'M-25 -24L-12 -41H16L29 -24Z'], ['#4a8ae8', 'M-25 8H29V39H-25Z'], ['#bcd4ff', 'M8 -41H16L29 -24H20Z'], [N, 'M-14 -10L-4 2M-4 -10L-14 2M8 -10L18 2M18 -10L8 2', 4.5, '#2a2a4a'], ['#fff8ea', 'M-17 16H21V22H-17ZM-17 27H7V32H-17Z']]],
  gold: [spikes(5, 50, 29, 0), [['#ffd23f', spikes(5, 38, 19, 0)], ['#fff0a0', 'M0 -34L-6 -12L-30 -11L-10 2Z'], [INK, 'M-11 -4H-5V5H-11ZM5 -4H11V5H5Z'], [N, 'M-8 11Q0 18 8 11', 4.5]]],
  bogo: [spikes(12, 48, 40), [['#e8387a', spikes(12, 40, 33)], [N, 'M-24 -10L-8 10M-8 -10L-24 10', 8, '#fff8ea'], [N, 'M4 -12Q8 -22 18 -19Q27 -15 22 -4Q16 6 5 15H26', 8, '#fff8ea']]],
  send: [rr(-46, -34, 92, 68, 8), [['#f4dca8', rr(-39, -27, 78, 54, 2)], ['#d8b070', 'M-39 -25L0 6L39 -25V-19L0 14L-39 -19Z'], ['#e0342a', 'M20 24V14H2Q-10 14 -10 4H-20L-4 -14L12 4H2Q2 5 5 5H28V24Z', 3]]],
  tag: [TAGGY(1.1), [['#38b878', TAGGY(.88)], ['#fff8ea', el(-24, 0, 7)], ['#c8fff0', 'M2 -14H22L31 -4L12 17L-7 -4Z'], ['#2a7a8a', 'M2 -14L-7 -4H31L22 -14L12 -4Z'], [N, 'M-7 -4H31', 3, '#1e5a68']]],
  well: [HEARTY(1.14), [['#ff7a9a', HEARTY(.94)], ['#ffc0d0', 'M-30 -8C-30 -22 -18 -26 -10 -20C-20 -18 -24 -14 -26 -2Z'], ['#fff8ea', 'M-7 -14H7V-3H18V11H7V22H-7V11H-18V-3H-7Z'], ['#e0342a', 'M-3 -10H3V1H14V7H3V18H-3V7H-14V1H-3Z']]],
};
const rgb = v => [v & 255, v >> 8 & 255, v >> 16 & 255], inky = v => { const [r, g, b] = rgb(v); return r + g + b < 130; };
function holoFoil(p, n) { // ánh cầu vồng chạy chéo: viền trắng đậm màu, phần hình chỉ ánh nhẹ
  for (let i = 0; i < p.length; i++) { const v = p[i]; if (!v || inky(v)) continue; const x = i % n, y = i / n | 0, h = ((x + y * .8) / n * 1.5 % 1) * 6, c = rgb(v), k = Math.min(...c) > 215 ? .62 : .2, w = t => { const q = Math.abs((h + t) % 6 - 3) - 1; return clamp(q, 0, 1) * 255; }, m = [w(0), w(4), w(2)]; p[i] = pack(mixc(c, m.map(z => 90 + z * .65), k)); }
}
function typoFoil(p, n) { // in lệch: màu trượt khỏi nét, hai bên lòi mực xanh và mực hồng
  const s = p.slice(), k = Math.max(1, Math.round(n / 20)), at = (x, y) => x < 0 || y < 0 || x >= n || y >= n ? 0 : s[y * n + x], paper = pack([255, 250, 236]);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const v = at(x, y), i = y * n + x; if (!v) { p[i] = at(x + k, y) ? pack([40, 200, 232]) : at(x - k, y) ? pack([255, 80, 150]) : 0; continue; } if (inky(v)) continue; const q = at(x - k, y - k); p[i] = q && !inky(q) ? q : paper; }
}
for (const k in STICK_ART) { const [rim, L] = STICK_ART[k], inn = L.map(([c, d, w = 0, s]) => s ? [c, d, w, s] : [c, d, w]); ART['st_' + k] = [['#ffffff', rim, 7], ...inn]; ART[`st_${k}2`] = [['#ffd23f', rim, 7], ...inn, ['#ffffff', 'M-34 -50L-29 -37L-16 -32L-29 -27L-34 -14L-39 -27L-52 -32L-39 -37Z', 3.5], ['#ffffff', 'M36 14L40 25L51 29L40 33L36 44L32 33L21 29L32 25Z', 3.5]]; ART[`st_${k}3`] = [['#ffffff', rim, 7], ...inn, ['#ffffff', 'M-34 -50L-29 -37L-16 -32L-29 -27L-34 -14L-39 -27L-52 -32L-39 -37Z', 3.5], ['#ffffff', 'M36 14L40 25L51 29L40 33L36 44L32 33L21 29L32 25Z', 3.5]]; ART[`st_${k}4`] = ART['st_' + k]; FOIL[`st_${k}3`] = holoFoil; FOIL[`st_${k}4`] = typoFoil; }
Object.assign(ART, {
  i_pack: [['#7a4ad0', 'M-32 -40L-24 -46L-16 -40L-8 -46L0 -40L8 -46L16 -40L24 -46L32 -40V40L24 46L16 40L8 46L0 40L-8 46L-16 40L-24 46L-32 40Z', 7], ['#a87af0', 'M-28 -32H-16V34H-28Z', 0], ['#5a2ea8', 'M-28 -32H28V-26H-28ZM-28 28H28V34H-28Z', 0], ['#ffffff', spikes(5, 27, 15), 5], ['#ffd23f', spikes(5, 18, 9), 0]],
  ember: [['#e0301e', 'M44 0C40 -20 18 -26 0 -20L-46 -8L-24 -2L-50 6L-20 8L-8 20C18 26 40 20 44 0Z', 6], ['#ffb03a', 'M36 0C32 -12 16 -16 4 -11L-20 -4L-6 1L-16 5L6 12C18 14 32 12 36 0Z', 0], ['#fff0a0', el(20, 0, 9, 7), 0]],
  drip2: [['#ff5a6a', 'M-44 -8Q-42 -30 0 -30Q42 -30 44 -8Q44 4 34 4Q30 30 22 30Q14 30 14 8Q2 4 -4 12Q-6 40 -16 40Q-26 40 -26 10Q-44 6 -44 -8Z', 7], ['#ffc0c8', 'M-32 -14Q-24 -22 -8 -22V-16Q-22 -16 -30 -6Z', 0]],
  drip: [['#3aa8f0', 'M-44 -8Q-42 -30 0 -30Q42 -30 44 -8Q44 4 34 4Q30 30 22 30Q14 30 14 8Q2 4 -4 12Q-6 40 -16 40Q-26 40 -26 10Q-44 6 -44 -8Z', 7], ['#a8e0ff', 'M-32 -14Q-24 -22 -8 -22V-16Q-22 -16 -30 -6Z', 0]],
});
