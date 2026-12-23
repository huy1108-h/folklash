// Tall Tales: mười ván thử thách ngắn dựng sẵn (tướng, vũ khí, map, luật lạ). Thắng truyện này thì mở truyện kế, thắng lần đầu được xu.
Object.assign(TWISTS, {
  still: { name: 'Statue Rules', s: 'You only attack while standing still', ic: 'golem', tall: 1 }, move: { name: 'Never Stop', s: 'You only attack while moving', ic: 'hia', tall: 1 }, freaks: { name: 'Freak Parade', s: 'Almost every monster is a mutant', ic: 'm_twin', tall: 1 },
  fast: { name: 'Shop Closed', s: 'No shopping between waves', ic: 'ngoc', tall: 1 }, paper: { name: 'Paper Hero', s: 'Only 14 max HP', ic: 'timmau', tall: 1 }, two: { name: 'Two Hands', s: 'Only 2 weapon slots', ic: 'katana', tall: 1 }, pot: { name: 'Pot Luck', s: 'New random weapons every wave', ic: 'durian', tall: 1 },
});
const TALL = [
  { name: 'The Living Statue', char: 'samurai', map: 'drum', from: 1, n: 3, guns: ['katana2', 'no1', 'phitieu1'], tw: ['still'], cash: 20, coin: 60 },
  { name: 'Freak Show Tonight', char: 'lucha', map: 'fjord', from: 2, n: 3, guns: ['dep2', 'riu2', 'bola1'], tw: ['freaks'], cash: 40, coin: 60 },
  { name: 'The Runaway Cowboy', char: 'caoboi', map: 'sands', from: 2, n: 3, guns: ['sung2', 'sung2', 'bumer1'], tw: ['move'], cash: 40, coin: 70 },
  { name: 'Shop Closed, Sorry', char: 'thachsanh', map: 'crater', from: 4, n: 3, guns: ['riu2', 'dan2', 'banhmi2', 'no1'], tw: ['fast'], cash: 0, tal: [0], sk: { guard: 1 }, coin: 80 },
  { name: 'Dinner in the Dark', char: 'dracula', map: 'vault', from: 3, n: 3, guns: ['katana2', 'phitieu2', 'den2', 'guong1'], tw: ['dark', 'rush'], cash: 50, tal: [0], coin: 90 },
  { name: 'Two Left Hands', char: 'viking', map: 'fjord', from: 3, n: 4, guns: ['riu2', 'bua2'], tw: ['two'], cash: 20, tal: [0], coin: 100 },
  { name: 'Whatever Is in the Pot', char: 'baba', map: 'woods', from: 3, n: 4, guns: ['globe1', 'den1', 'cards1', 'lao1'], tw: ['pot'], cash: 20, coin: 110 },
  { name: 'The Paper Monkey', char: 'ngokhong', map: 'drum', from: 3, n: 3, guns: ['gay3', 'tre2', 'bumer2', 'cards2'], tw: ['paper'], cash: 60, tal: [0], coin: 120 },
  { name: 'Big Night Out', char: 'piper', map: 'lagoon', from: 4, n: 3, guns: ['dan3', 'lao2', 'dieu2', 'pizza2'], tw: ['big', 'bouncy'], cash: 60, tal: [0], coin: 130 },
  { name: 'One Last Dance', char: 'seoul', map: 'sky', from: 8, n: 1, guns: ['bumer4', 'cards4', 'dan4', 'chakram3', 'dieu3', 'phitieu3'], tw: ['move'], cash: 420, tal: [0, 1], sk: { bolt: 3, guard: 3, vamp: 2, stone: 2 }, coin: 180 },
];
const tallWon = i => !!META.st.tall?.[i], tallOpen = i => i <= Object.keys(META.st.tall || {}).length, tallCount = () => TALL.filter((t, i) => tallWon(i)).length;
const maxGuns = (r = G.run) => hasTwist('two', r) ? 2 : 6, slotList = r => Array.from({ length: maxGuns(r) }, (_, i) => i);
const isTall = r => Number.isInteger(r?.tall) && !!TALL[r.tall], tallEnd = r => TALL[r.tall].from + TALL[r.tall].n - 1;
const gunsRest = () => dareOn('late') && W.time < DARE_LATE || !!G.run.tw && (hasTwist('still') ? W.p.still < .12 : hasTwist('move') ? !W.p.moving : false);
function potLuck(r) { if (hasTwist('pot', r)) { const L = shuffled(BASE_GUNS); r.weapons = r.weapons.map((w, i) => ({ id: L[i], lv: Math.min(3, w.lv) })); } }
function playTall(i) {
  const t = TALL[i]; if (!t) return; $('daily').hidden = true; $('start').inert = false; newRun(t.char, t.map, 0, { tw: t.tw, tall: i, guns: [] }); const r = G.run; delete r.daily; r.tall = i; r.wave = t.from; r.omens = {}; r.meets = {}; r.cash = t.cash; r.talents = (t.tal || []).slice(); r.skills = { ...t.sk }; r.weapons = t.guns.map(g => ({ id: g.slice(0, -1), lv: +g.slice(-1) })); potLuck(r); r.relics = []; rollOffers(r); syncHp(r); r.hp = r.max; openShop();
}
function payTall(r) { const i = r.tall, c = TALL[i].coin; if (r.taleWon || tallWon(i)) return 0; r.taleWon = 1; flag('tall', i); tally('earned', c); r.coins += c; return c; }
const tallPips = r => { const t = TALL[r.tall]; return `<div class="pips" role="img" aria-label="Wave ${r.wave - t.from + 1} of ${t.n}">${Array.from({ length: t.n }, (_, i) => { const w = t.from + i, c = w < r.wave ? 'done' : w === r.wave ? 'now' : ''; return w === LAST ? `<img class="${c}" src="${iconURL(MAPS[r.map].boss, 60)}" alt="">` : `<i class="${c} ${isElite(w) ? 'elite' : ''}"></i>`; }).join('')}</div>`; };
function drawCue() { // vòng dưới chân: sáng là đang đánh được
  if (!G.run.tw || W.over || !(hasTwist('still') || hasTwist('move'))) return; const p = W.p, on = !gunsRest(); cx.strokeStyle = on ? '#8fe06a' : '#ffffff'; cx.globalAlpha = on ? .95 : .4; cx.lineWidth = on ? 6 : 4; cx.setLineDash(on ? [] : [9, 9]); cx.beginPath(); cx.ellipse(p.x, p.y + 26, 36, 14, 0, 0, TAU); cx.stroke(); cx.setLineDash([]); cx.globalAlpha = 1;
}
/* ---------- bảng ---------- */
const taleTabs = on => `<div class="tabs2"><button data-tale="day" class="${on === 'day' ? 'on' : ''}">Today</button><button data-tale="tall" class="${on === 'tall' ? 'on' : ''}">Tall Tales <small>${tallCount()}/${TALL.length}</small></button></div>`;
function openTall() {
  $('daily').innerHTML = `<div class="card tall"><button class="x" data-act="undaily" aria-label="Close">✕</button>${taleTabs('tall')}<div class="tlist">${TALL.map((t, i) => { const o = tallOpen(i), w = tallWon(i); return `<button data-tall="${i}" class="${w ? 'won' : ''}" ${o ? '' : 'disabled'}><span class="face">${img(t.char, 100)}</span><span class="t"><b>${o ? t.name : '???'}</b>${o ? t.tw.map(k => TWISTS[k].name).join(' + ') : 'Win the tale before it'}</span><span class="g">${w ? ic('i_check', 'Won') : o ? `+${t.coin}${ic('coin', 'coins')}` : ic('i_lock', 'Locked')}</span></button>`; }).join('')}</div></div>`;
  $('daily').hidden = false; $('start').inert = true; const L = $('daily').querySelectorAll('.tlist button:not(:disabled):not(.won)'); (L[0] || $('daily').querySelector('.x')).focus({ preventScroll: true }); L[0]?.scrollIntoView({ block: 'nearest' });
}
function openTallOne(i) {
  const t = TALL[i], w = tallWon(i); if (!t || !tallOpen(i)) return;
  $('daily').innerHTML = `<div class="card one"><button class="x" data-tale="tall" aria-label="Back">‹</button><h2>${t.name}</h2><p class="date">${t.from === LAST ? 'Boss fight' : `${t.n} waves`}</p><div class="scene"><img class="view" src="${mapThumb(t.map)}" alt=""><img class="who" src="${iconURL(t.char)}" alt=""></div><p class="cast"><b>${CHARS[t.char].name}</b> at <b>${MAPS[t.map].name}</b></p>
    <ul class="twists">${t.tw.map(twistRow).join('')}</ul><button class="gold go" data-telltall="${i}">${PLAY}Play</button><p class="prize ${w ? 'done' : ''}">${w ? `${ic('i_check')}Won` : `First win ${ic('coin', 'coins')}+${t.coin}`}</p>${RUN.run ? '<p class="warn">Your saved run will be replaced</p>' : ''}</div>`; $('daily').querySelector('.go').focus({ preventScroll: true });
}
