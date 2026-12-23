// Dares: lời thách tự chọn trong shop cho wave tới. Nhận thì wave đó khó hơn một chút, làm được thì có thêm ngọc, hỏng thì không mất gì.
const DARES = {
  hits: { name: 'Hands Off', s: 'Get hit 2 times at most', ic: 'timmau', pay: 1.1, bad: () => W.hits > 2, show: () => `${Math.min(3, W.hits)}/2` },
  kills: { name: 'Rush Hour', s: r => `Beat ${dareKills(r)} enemies before time runs out`, ic: 'i_dmg', pay: 1, done: () => dareKilled() >= dareKills(G.run), show: () => `${Math.min(dareKilled(), dareKills(G.run))}/${dareKills(G.run)}` },
  crowd: { name: 'Open House', s: '50% more enemies show up', ic: 'm_twin', pay: 1 },
  fast: { name: 'Espresso Shot', s: 'Enemies move 30% faster', ic: 'hia', pay: 1.1 },
  noult: { name: 'Low Battery', s: 'Do not use your ultimate', ic: 'e_shock', pay: .8, bad: () => !!W.dareBad },
  late: { name: 'Slow Morning', s: 'Your weapons wake up after 8 seconds', ic: 'pillow', pay: 1.1, show: () => W.time < DARE_LATE ? Math.ceil(DARE_LATE - W.time) + 's' : '' },
  bare: { name: 'No Pants', s: 'Hits hurt 60% more', ic: 'i_skull', pay: 1.2 },
  row: { name: 'On a Roll', s: r => `Beat ${dareRow(r)} enemies in a row, no long breaks`, ic: 'i_fuse', pay: 1, done: () => W.dareTop >= dareRow(G.run), show: () => `${Math.min(W.dareTop || 0, dareRow(G.run))}/${dareRow(G.run)}` },
};
const DARE_LATE = 8, waveSecs = r => CFG.waves[Math.min(r.wave, CFG.waves.length - 1)];
const dareKills = r => Math.max(15, Math.round(.72 * waveSecs(r) * CFG.spawn(Math.min(r.wave, 7)) * tough(r).crowd / 5) * 5), dareRow = r => 15 + 5 * Math.min(5, Math.ceil(r.wave / 1.6)), dareKilled = () => G.run.kills - (W.kill0 ?? G.run.kills);
const darePay = r => Math.round((10 + 4.5 * Math.min(r.wave, 12)) * DARES[r.dare.id].pay), dareText = r => { const s = DARES[r.dare.id].s; return typeof s === 'function' ? s(r) : s; };
const dareOk = r => r.wave > 0 && !isBoss(r.wave) && !omenOf(r) && !r.rush && !r.daily && !isTall(r); // mỗi wave chỉ một chuyện lạ: có điềm thì thôi thách
function rollDare(r) { if (!dareOk(r)) { delete r.dare; return; } if (r.dare?.w === r.wave) return; const L = Object.keys(DARES).filter(k => k !== r.dare?.id && !(k === 'kills' && kit(r).nap)); r.dare = { id: pick(L), w: r.wave, on: 0 }; }
const dareLive = () => { const d = G.run?.dare; return d && d.on && d.w === G.run.wave && !W.boss ? DARES[d.id] : null; }, dareOn = id => dareLive() === DARES[id];
const dareBtn = r => r.dare?.w === r.wave ? `<button class="dare ${r.dare.on ? 'on' : ''}" data-k="dare" data-info="d:0" aria-label="Dare: ${DARES[r.dare.id].name}, ${r.dare.on ? 'taken' : 'not taken'}">${ic(DARES[r.dare.id].ic)}<span><b>${r.dare.on ? 'Dare on' : 'Dare'}</b><i>+${darePay(r)}${ic('ngoc')}</i></span></button>` : '';
const dareInfo = r => { const d = DARES[r.dare.id]; return `${img(d.ic, 130)}<h2>${d.name}</h2><p>${dareText(r)}</p><p class="darep">Win ${ic('ngoc', 'gems')}<b>+${darePay(r)}</b></p><button class="${r.dare.on ? '' : 'gold'} go" data-dare="${r.dare.on ? 0 : 1}">${r.dare.on ? 'Never mind' : 'I dare!'}</button>`; };
function takeDare(on) { const r = G.run; if (!r.dare) return; r.dare.on = on; if (on) S.up(); else S.buy(); closeInfo(); drawShop(); }
let dareSeen = '';
function stepDare() {
  const q = dareLive(); W.kill0 ??= G.run.kills; if (!q) return; W.dareTop = Math.max(W.dareTop || 0, W.streak || 0); if (W.dareEnd) return;
  if (q.bad?.()) { W.dareEnd = -1; if (!G.manual) { toast('Dare failed'); tone(400, 140, .3, 'square', .04); } }
  else if (q.done?.()) { W.dareEnd = 1; ring(W.p.x, W.p.y, 120, '#ffd23f', .4); if (!G.manual) { toast('Dare won!'); S.up(); } }
}
function hudDare() { const q = W && dareLive(), s = q ? `${W.dareEnd > 0 ? 'won' : W.dareEnd < 0 ? 'lost' : ''}|${q.name}|${W.dareEnd ? '' : q.show?.() || ''}` : ''; if (s === dareSeen) return; dareSeen = s; const el = document.getElementById('dareTxt'); el.hidden = !q; if (!q) return; el.className = s.split('|')[0]; el.innerHTML = ic(W.dareEnd > 0 ? 'i_check' : q.ic, q.name) + `<b>${W.dareEnd < 0 ? '✕' : W.dareEnd ? '' : q.show?.() || ''}</b>`; }
function settleDare() { // hết wave: thắng thì trả ngọc, trả về số ngọc
  const q = dareLive(); if (!q || W.dareEnd < 0 || q.done && !(W.dareEnd > 0)) return 0; const n = darePay(G.run); G.run.cash += n; W.got += n; tally('dares'); return n;
}
