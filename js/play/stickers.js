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
const STICKERS = {}; for (const k in STICKS) { const q = STICKS[k]; STICKERS[k] = { ...q, k }; STICKERS[k + '2'] = { ...q, k, shiny: 1, name: 'Shiny ' + q.name, st: Object.fromEntries(Object.entries(q.st).map(([a, v]) => [a, v * 2])) }; }
const STALE = 40, STARS_UP = .6, CRACKED = 5;
const starUp = r => Math.min(STARS_UP, Math.floor((r?.starN || 0) / 10) * .03);

/* ---------- gói sticker và chỗ dán ---------- */
const packKey = r => r.rush ? 'b' + r.rush.n : 'w' + r.wave, packWaves = [1, 4, 7], packFree = r => !r.rush && packWaves.includes(r.wave);
const packCost = r => packFree(r) ? 0 : Math.round((14 + 2 * Math.min(8, r.wave)) * 1.1 ** deep(r.wave));
const packOpen = r => r.pack?.L?.length > 0, packGone = r => !packOpen(r) && r.pack?.k === packKey(r);
function rollPack(r) { // sau tinh anh thì chắc chắn có một miếng lấp lánh; Boss Rush ít quái con nên bỏ loại ăn theo số quái
  const L = shuffled(Object.keys(STICKS).filter(k => !r.rush || !['tag', 'gold', 'well'].includes(k))).slice(0, 3), sure = packFree(r) && r.wave > 1 ? Math.floor(Math.random() * 3) : -1; return L.map((k, i) => i === sure || Math.random() < .08 ? k + '2' : k);
}
function openPack() {
  const r = G.run; if (!packOpen(r)) { const c = packCost(r); if (packGone(r) || r.cash < c) return; r.cash -= c; spend(r, c); r.pack = { k: packKey(r), L: rollPack(r) }; tally('packs'); S.buy(); if (!quiet('rip', .2)) noise(5200, 1800, .22, .2, .8); fresh = 'pack'; drawShop(); } openInfo('k:0');
}
function takeSticker(id) { // lấy một miếng trong gói, rồi hỏi dán lên đâu
  const r = G.run; if (!r.pack?.L?.includes(id)) return; r.pack.L = []; (r.stk ||= []).push(id); flag('stk', STICKERS[id].k); if (STICKERS[id].shiny) { peak('shiny', 1); S.up(); } else S.coin(); drawShop(); openInfo('j:' + (r.stk.length - 1));
}
let slapped = null; // vũ khí vừa được dán, để miếng dán nảy lên một cái
function stickOn(j, i) {
  const r = G.run, w = r.weapons[i], id = r.stk?.[j]; if (!w || !id) return; r.stk.splice(j, 1); if (w.st) r.stk.push(w.st); w.st = id; slapped = w; tally('stuck'); if (r.weapons.length === 6 && r.weapons.every(q => q.st)) peak('stk6', 1);
  if (!quiet('slap', .1)) { noise(900, 300, .07, .3, 1); tone(300, 620, .1, 'triangle', .08); } closeInfo(); drawShop(); slapped = null;
}
const keepSticker = w => { if (w?.st) { (G.run.stk ||= []).push(w.st); delete w.st; } };
function passSticker(to, ...from) { for (const w of from) if (w.st) { if (to.st) keepSticker(w); else { to.st = w.st; delete w.st; } } } // ghép hai món: món còn lại giữ một miếng, miếng dư về tay
function labelAll(r) { if (!hasTwist('label', r)) return; const L = shuffled(Object.keys(STICKS)); r.weapons.forEach((w, i) => { if (!w.st) flag('stk', w.st = L[i % L.length]); }); } // luật Label Maker: đầu wave dán cho món nào còn trống
function peelOff(i) { const r = G.run, w = r.weapons[i]; if (!w?.st) return; keepSticker(w); if (!quiet('slap', .1)) noise(3200, 5200, .16, .16, 1.4); drawShop(); openInfo('j:' + (r.stk.length - 1)); }
function goodSticks(r) { // ván lưu: miếng dán lạ thì bỏ
  const ok = k => Object.hasOwn(STICKERS, k || ''), L = Array.isArray(r.stk) ? r.stk.filter(ok).slice(0, 40) : []; for (const w of r.weapons) if (w.st && !ok(w.st)) delete w.st; if (L.length) r.stk = L; else delete r.stk;
  if (r.pack) { if (typeof r.pack.k !== 'string' || !Array.isArray(r.pack.L)) delete r.pack; else r.pack.L = r.pack.L.filter(ok).slice(0, 3); } if (!(r.starN > 0)) delete r.starN;
}

/* ---------- giao diện ---------- */
const stk = (id, n = 100) => img('st_' + id, n);
const stkBadge = w => w.st ? `<span class="stkb ${STICKERS[w.st].shiny ? 'shiny' : ''} ${slapped === w ? 'slap' : ''}">${stk(w.st, 60)}</span>` : '';
const stkTiles = r => (r.stk || []).map((id, i) => `<button class="it stk" data-k="j${i}" data-info="j:${i}" aria-label="${STICKERS[id].name}, not stuck on anything yet">${stk(id)}</button>`).join('');
function packBtn(r) {
  if (packGone(r)) return ''; const open = packOpen(r), c = packCost(r), dim = !open && r.cash < c; return `<button class="spack ${open || !c ? 'free' : ''}" data-k="pk" data-act="pack" aria-label="Sticker pack, ${open ? 'open: pick one' : c ? c + ' gems' : 'free'}" ${dim ? 'disabled' : ''}>${ic('i_pack')}<span>${open ? 'Pick' : c ? ic('ngoc') + c : 'Free'}</span></button>`;
}
const starNote = (id, r = G.run) => STICKERS[id].k === 'gold' && r?.starN ? `<p class="starn">${ic('st_gold')}+${Math.round(starUp(r) * 100)}%</p>` : '';
const packInfo = r => `<h2>Pick a sticker</h2><div class="stks">${r.pack.L.map((id, i) => { const q = STICKERS[id]; return `<button data-stk="${id}" class="${q.shiny ? 'shiny' : ''}" style="--i:${i}">${stk(id, 130)}<b>${q.name}</b><span class="chips">${chips(q.st)}</span><span class="p">${q.s}</span></button>`; }).join('')}</div>`;
function stickInfo(r, j) { // miếng đang cầm: dán lên vũ khí nào
  const id = r.stk[j], q = STICKERS[id]; return `${stk(id, 130)}<h2>${q.name}</h2><div class="chips">${chips(q.st)}</div><p>${q.pow}</p>${starNote(id, r)}<h3 class="where">Stick it on</h3><div class="slots">${r.weapons.map((g, i) => `<button class="slot lv${g.lv}" data-put="${j},${i}" aria-label="${WEAPONS[g.id].name} level ${g.lv}${g.st ? ', has ' + STICKERS[g.st].name : ''}">${img(g.id, 100)}${stkBadge(g)}${stars(g.lv)}</button>`).join('')}</div>`;
}
const stickNote = w => w.st ? `<p class="note stkn">${ic('st_' + w.st)}<span><b>${STICKERS[w.st].name}.</b> ${STICKERS[w.st].s}${STICKERS[w.st].k === 'gold' && G.run?.starN >= 10 ? `: +${Math.round(starUp(G.run) * 100)}%` : ''}</span></p>` : '';
function drawAlbum() { // trang Stickers trong Book
  const got = META.st.stk || {}; $('ach').innerHTML = `${bookTop()}<section class="achs foes album">${Object.entries(STICKS).map(([k, q]) => `<article class="ach foe ${got[k] ? '' : 'dark'}">${stk(k)}<div><b>${got[k] ? q.name : '???'}</b><p>${got[k] ? q.s : 'Hiding in a sticker pack'}</p></div>${got[k] ? `<span class="chips">${chips(q.st)}</span>` : ''}</article>`).join('')}</section>`;
}
ACH.push({ id: 'album', name: 'Sticker Shock', s: 'Find all 12 stickers', ic: 'i_pack', need: Object.keys(STICKS).length, val: s => cnt(s.stk), coin: 80 }, { id: 'stk6', name: 'Stick With It', s: 'Hold 6 weapons with a sticker on each', ic: 'st_gold', need: 1, val: s => s.stk6 || 0, coin: 50 });

/* ---------- trong trận ---------- */
const stickSt = g => STICKERS[g.st]?.st || 0; // chỉ số cộng thêm của riêng một vũ khí; 0.dmg là undefined nên không cần kiểm
function stickMul(g) {
  const q = STICKERS[g.st]; if (!q) return 1; if (q.k === 'frag' && W.time < (W.crack || 0)) return 1;
  return 1 + (q.st.dmg || 0) + (q.k === 'best' ? .6 * Math.max(0, 1 - W.time / STALE) : q.k === 'gold' ? starUp(G.run) : 0);
}
function crackUp() { if (!W.guns.some(g => STICKERS[g.st]?.k === 'frag')) return; if (!(W.time < W.crack)) say(W.p.x, W.p.y - 64, 'Crack!', '#ffb0a0'); W.crack = W.time + CRACKED; }
function stickFire(g, o, d, op) { // vũ khí có sticker vừa ra đòn; op đi theo mọi viên đạn của đòn này
  const k = STICKERS[g.st].k; op.st = k; op.sd = d;
  if (k === 'bogo') { if (g.free) g.free = 0; else if ((g.sn = (g.sn || 0) + 1) % 4 === 0) { g.free = 1; g.t = .1; } }
  if (k === 'send' && !(W.time < W.swatT)) { let b = null, m = 210; for (const q of W.bad) { const l = hyp(q.x - o.x, q.y - o.y); if (q.t > 0 && l < m) { m = l; b = q; } } if (b) { b.t = 0; W.swatT = W.time + .4; // nhiều vũ khí cùng dán thì vẫn không chặn hết đạn
     const e = nearest(b.x, b.y, 700), a = e ? Math.atan2(e.y - b.y, e.x - b.x) : Math.atan2(b.y - o.y, b.x - o.x); sparks(b.x, b.y, a, 4, '#ff8a7a', 260); shot({ id: b.id || 'dan1', x: b.x, y: b.y, vx: Math.cos(a) * 560, vy: Math.sin(a) * 560, rot: a, t: 1.1, dmg: d * 1.5, size: 26, r: 15, pierce: 1, o: { w: g.id } }); tally('swat'); if (!quiet('swat', .06)) tone(900, 1700, .08, 'triangle', .08); } }
}
function stickHit(e, o, crit) { // đòn trực tiếp (hoặc vũng lửa của vũ khí) vừa trúng; mọi sát thương ở đây là dot nên không gọi vòng lại
  const k = o.st, d = o.sd;
  if (k === 'paint') { if (!(e.paint > W.time)) puff(e.x, e.y - 6, '#4ab8ff', 3); e.paint = W.time + 3; }
  else if (k === 'sniff') { if (!crit || W.zones.length >= 40 || W.stinky > W.time) return; W.stinky = W.time + .35; W.zones.push({ x: e.x, y: e.y + e.r * .4, r: 50 * area(), t: 2.4, tick: .1, dmg: d * .15, psn: 1, w: o.w }); puff(e.x, e.y, '#b8f07a', 4); }
  else if (k === 'zap') { if ((W.zaps = (W.zaps || 0) + 1) % 6) return; const L = foesIn(210, e.x, e.y).filter(q => q !== e).sort((a, b) => hyp(a.x - e.x, a.y - e.y) - hyp(b.x - e.x, b.y - e.y)).slice(0, 3); if (!L.length) L.push(e); for (const q of L) { W.fx.push({ k: 'zap', pts: [[e.x, e.y], [(e.x + q.x) / 2 + rnd(-16, 16), (e.y + q.y) / 2 + rnd(-16, 16)], [q.x, q.y]], x: e.x, y: e.y, t: .18, T: .18 }); hurtFoe(q, d * .7, 0, 0, { dot: 1, w: o.w, c: '#ffe15a' }); if (!q.dead) afflict(q, 'shock'); } if (!quiet('zapst', .08)) tone(1500, 500, .08, 'square', .03); }
  else if (k === 'kick') { if (e.f.boss || e.dead || e.kt > W.time || e.kcd > W.time) return; e.kt = W.time + .45; e.kcd = W.time + 1; e.kd = d; const m = 520 / (1 + e.r / 34) * (e.f.champ ? .4 : 1); const a = o.zone ? Math.atan2(e.y - W.p.y, e.x - W.p.x) : Math.atan2(e.hy, e.hx); e.kx += Math.cos(a) * m; e.ky += Math.sin(a) * m; puff(e.x, e.y + e.r * .5, '#e8dcc0', 3); }
}
function stickKill(e, o) {
  if (W.over) return; const k = o.st, d = o.sd;
  if (k === 'hot') { const r = 78 * area(); ring(e.x, e.y, r, '#ff8a2e', .28); puff(e.x, e.y, '#ffc83d', 6); puff(e.x, e.y, '#ff5a2a', 5); if (!quiet('hotpop', .07)) noise(700, 140, .16, .24, .9); for (const q of foesIn(r, e.x, e.y)) if (q !== e) { hurtFoe(q, d * .5, 0, 0, { dot: 1, w: o.w, c: '#ffa04a' }); if (!q.dead) afflict(q, 'burn', d * .5); } }
  else if (k === 'gold') { const r = G.run, was = starUp(r); r.starN = (r.starN || 0) + 1; if (starUp(r) > was) { say(e.x, e.y - 34, 'Good job!', '#ffe15a'); puff(e.x, e.y, '#ffe15a', 5); } }
  else if (k === 'tag') { if (!W.boss && Math.random() < 1 / 6) { say(e.x, e.y - 34, 'Sale!', '#8ff0c8'); W.drops.push({ id: 'ngoc', x: e.x, y: e.y, v: 2, vx: rnd(-90, 90), vy: rnd(-90, 90), t: 0 }); } }
  else if (k === 'well') { if ((W.wells = (W.wells || 0) + 1) > 11) { W.wells = 0; heal(2); ring(W.p.x, W.p.y, 46, '#ff9ab8', .3); } }
}
function stepStick() { // Kick Me: con đang bay đụng con khác
  for (const e of W.foes) {
    if (!(e.kt > W.time) || e.dead) continue; for (const q of W.foes) {
      if (q === e || q.dead || q.down > 0 || hyp(q.x - e.x, q.y - e.y) > e.r + q.r + 5) continue; const d = e.kd; e.kt = 0; const l = hyp(q.x - e.x, q.y - e.y) || 1, m = q.f.boss ? 0 : 260 / (1 + q.r / 30); q.kx += (q.x - e.x) / l * m; q.ky += (q.y - e.y) / l * m; e.kx *= -.3; e.ky *= -.3;
      ring((e.x + q.x) / 2, (e.y + q.y) / 2, 30, '#ffe9c0', .2); if (!quiet('bonk', .1)) { tone(260, 120, .1, 'square', .05); say(e.x, e.y - 34, 'Bonk!', '#ffe9c0'); } hurtFoe(q, d * 1.2, 0, 0, { dot: 1, c: '#ffd0a0', big: 1 }); hurtFoe(e, d * .8, 0, 0, { dot: 1, c: '#ffd0a0' }); break;
    }
  }
}
function drawStick(g, x, y, al) { const q = STICKERS[g.st], bad = q.k === 'frag' && W.time < W.crack || q.k === 'best' && W.time > STALE; put('st_' + g.st, 17, x, y, { rot: .25 * (g.i % 2 ? 1 : -1), a: bad ? al * .4 : al }); }
const drawPaint = e => put('drip', Math.min(44, e.f.size * .46), e.x - e.r * .15, e.y - e.f.size * .22, { a: e.paint - W.time < .5 ? .45 : .9 }); // vệt sơn trên đầu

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
for (const k in STICK_ART) { const [rim, L] = STICK_ART[k], inn = L.map(([c, d, w = 0, s]) => s ? [c, d, w, s] : [c, d, w]); ART['st_' + k] = [['#ffffff', rim, 7], ...inn]; ART[`st_${k}2`] = [['#ffd23f', rim, 7], ...inn, ['#ffffff', 'M-34 -50L-29 -37L-16 -32L-29 -27L-34 -14L-39 -27L-52 -32L-39 -37Z', 3.5], ['#ffffff', 'M36 14L40 25L51 29L40 33L36 44L32 33L21 29L32 25Z', 3.5]]; }
Object.assign(ART, {
  i_pack: [['#7a4ad0', 'M-32 -40L-24 -46L-16 -40L-8 -46L0 -40L8 -46L16 -40L24 -46L32 -40V40L24 46L16 40L8 46L0 40L-8 46L-16 40L-24 46L-32 40Z', 7], ['#a87af0', 'M-28 -32H-16V34H-28Z', 0], ['#5a2ea8', 'M-28 -32H28V-26H-28ZM-28 28H28V34H-28Z', 0], ['#ffffff', spikes(5, 27, 15), 5], ['#ffd23f', spikes(5, 18, 9), 0]],
  drip: [['#3aa8f0', 'M-44 -8Q-42 -30 0 -30Q42 -30 44 -8Q44 4 34 4Q30 30 22 30Q14 30 14 8Q2 4 -4 12Q-6 40 -16 40Q-26 40 -26 10Q-44 6 -44 -8Z', 7], ['#a8e0ff', 'M-32 -14Q-24 -22 -8 -22V-16Q-22 -16 -30 -6Z', 0]],
});
