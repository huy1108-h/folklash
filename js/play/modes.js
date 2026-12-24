// Daily Tale: mỗi ngày một ván có sẵn tướng, map và hai luật lạ (một lợi, một hại). Ai chơi cùng ngày cũng gặp y như nhau.
// Tướng và map chưa mở khoá vẫn chơi được ở đây. Thắng lần đầu trong ngày được thưởng xu.
const DAILY_COIN = 100;
const TWISTS = {
  payday: { name: 'Payday', s: 'Start with 50 extra gems', ic: 'ngoc', good: 1 },
  armed: { name: 'Fully Armed', s: 'Start with 2 extra weapons', ic: 'i_dmg', good: 1 },
  lucky: { name: 'Lucky Day', s: '+25% critical hits for you', ic: 'i_crit', good: 1 },
  bouncy: { name: 'Bouncy Castle', s: 'Your hits send monsters flying', ic: 'k_wind', good: 1 },
  zoom: { name: 'Too Much Coffee', s: 'You move and attack faster', ic: 'i_as', good: 1 },
  big: { name: 'Big Trouble', s: 'Huge, tough, slow monsters', ic: 'chantinh' },
  rush: { name: 'Rush Hour', s: 'Twice the monsters', ic: 'cuongthi' },
  glass: { name: 'Glass Cannons', s: 'Everyone hits much harder', ic: 'i_skull' },
  dark: { name: 'Lights Out', s: 'You only see what is near you', ic: 'o_moon' },
};
const hasTwist = (id, r = G.run) => !!r?.tw?.includes(id);
const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
function dice(s) { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => { h = h + 0x6D2B79F5 | 0; let t = Math.imul(h ^ h >>> 15, 1 | h); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function taleOf(day) {
  const q = dice('folklash ' + day), one = L => L[Math.floor(q() * L.length)], T = Object.keys(TWISTS).filter(k => !TWISTS[k].tall), char = one(Object.keys(CHARS)), map = one(Object.keys(MAPS)), tw = [one(T.filter(k => TWISTS[k].good)), one(T.filter(k => !TWISTS[k].good))];
  return { day, char, map, tw, guns: [one(BASE_GUNS), one(BASE_GUNS)] };
}
const taleDone = day => !!META.st.daily?.[day];
// Quái to: dùng bản phóng lớn của bảng quái, trừ trùm
const bigFoes = {}, foeKind = id => hasTwist('big') && !FOES[id].boss ? bigFoes[id] ||= { ...FOES[id], size: FOES[id].size * 1.35, r: FOES[id].r * 1.3 } : FOES[id];

/* ---------- bảng Daily Tale mở trên màn chính ---------- */
let taleDay = '';
const twistRow = id => `<li class="${TWISTS[id].good ? 'pos' : 'neg'}">${img(TWISTS[id].ic, 100)}<span><b>${TWISTS[id].name}</b>${TWISTS[id].s}</span></li>`;
function openDaily() {
  taleDay = dayKey(); const t = taleOf(taleDay), done = taleDone(taleDay), date = new Date().toLocaleDateString('en', { weekday: 'long', month: 'short', day: 'numeric' });
  $('daily').innerHTML = `<div class="card day"><button class="x" data-act="undaily" aria-label="Close">${XX}</button><h2 class="mid">Tale of the Day</h2><p class="date">${date}</p>
    <div class="scene"><img class="view" src="${mapThumb(t.map)}" alt=""><img class="who" src="${iconURL(t.char)}" alt=""></div><p class="cast"><b>${CHARS[t.char].name}</b> at <b>${MAPS[t.map].name}</b></p>
    <ul class="twists">${t.tw.map(twistRow).join('')}</ul>
    <button class="gold go" data-act="tale">${PLAY}Play</button><p class="prize ${done ? 'done' : ''}">${done ? `${ic('i_check')}Won today. New tale tomorrow` : `First win today ${ic('coin', 'coins')}+${DAILY_COIN}`}</p>${RUN.run ? '<p class="warn">Your saved run will be replaced</p>' : ''}</div>`;
  $('daily').hidden = false; $('start').inert = true; $('daily').querySelector('[data-act=tale]').focus({ preventScroll: true });
}
function closeDaily() { if ($('daily').hidden) return; $('daily').hidden = true; $('start').inert = false; $('start').querySelector('[data-act=daily]')?.focus({ preventScroll: true }); }
function playTale(day = taleDay || dayKey()) {
  const t = taleOf(day); $('daily').hidden = true; $('start').inert = false; newRun(t.char, t.map, 0, t);
}
function payTale(r) { // gọi khi thắng: thưởng đúng một lần mỗi ngày
  if (!r.daily || r.taleWon) return 0; r.taleWon = 1; if (taleDone(r.daily)) return 0; flag('daily', r.daily); tally('earned', DAILY_COIN); r.coins += DAILY_COIN; return DAILY_COIN;
}

// Boss Rush: chín trùm liên tiếp, mỗi trận qua một map. Giữa hai trận được chọn kỹ năng và ghé shop. Mở khi đã hạ ba trùm khác nhau.
const RUSH = Object.keys(MAPS), RUSH_HP = [.13, .15, .18, .21, .26, .32, .38, .47], RUSH_DMG = [.36, .4, .44, .48, .54, .6, .67, .74], rushOpen = () => cnt(META.st.boss) >= 3;
const clock = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`, rushBest = () => META.st.rush10 ? 1e5 - META.st.rush10 : 0; // lưu ngược để gộp hai máy vẫn giữ giờ nhanh nhất
function newRush(char) {
  newRun(char, RUSH[0], 0, null, { n: 0, t: 0 }); const r = G.run; r.wave = LAST; r.cash += 460; r.omens = {}; r.meets = {}; for (const g of r.weapons) g.lv = 2; rollOffers(r); r.pick = 'talent'; openTalent();
}
function rushNext() { // hạ xong một trùm, còn trùm nữa
  const r = G.run; r.rush.t += W.time; r.rush.n++; r.map = RUSH[r.rush.n]; r.cash = Math.floor(r.cash) + 130; earn(12); tally('waves'); countWave(r.char); peak('rushN', r.rush.n); r.hp = Math.max(1, Math.ceil(W.p.hp)); r.max = W.s.hp; r.rerolls = 0; r.patches = 0; syncHp(r); mend(r, .36 + (W.sk.medic || 0)); pinMend(r); r.spent = 0; rollOffers(r); saveMeta(); checkAch();
  r.pick = r.rush.n % 2 === 0 && r.talents.length < 3 ? 'talent' : 'skill'; if (r.pick === 'skill') { rollSkills(r); if (!r.choices.length) r.pick = 0; } if (r.pick) openTalent(); else moveOn();
}
function rushWon() { const r = G.run.rush; r.t += W.time; r.n = RUSH.length; r.rec = !rushBest() || r.t < rushBest(); peak('rushN', r.n); peak('rush10', 1e5 - r.t); earn(40); }
const rushPips = n => `<div class="pips rushp" role="img" aria-label="Boss ${Math.min(n + 1, RUSH.length)} of ${RUSH.length}">${RUSH.map((m, i) => `<img class="${i < n ? 'gone' : i === n ? 'now' : ''}" src="${iconURL(MAPS[m].boss, 60)}" alt="">`).join('')}</div>`;
// Bảng Boss Rush mở từ màn chính: chọn tướng, xem mười hai trùm đang đợi, bấm là vào
const crewRow = (attr, me, note) => `<div class="crew" role="group" aria-label="Hero">${Object.keys(CHARS).filter(ownsHero).map(k => { const [t, s] = note(k) || []; return `<button data-${attr}="${k}" class="${k === me ? 'on' : ''}" aria-pressed="${k === me}" aria-label="${CHARS[k].name}${s ? `, ${s}` : ''}">${img(k, 60)}${t ? `<small>${t}</small>` : ''}</button>`; }).join('')}</div>`;
function crewSpot(at) { const L = $('daily').querySelector('.crew'); if (at !== undefined) L.scrollLeft = at; else L.querySelector('.on')?.scrollIntoView({ block: 'nearest', inline: 'center' }); }
function openRushes(at) {
  const me = tourHero(), on = rushOpen(), n = META.st.rushN || 0, met = cnt(META.st.boss);
  $('daily').innerHTML = `<div class="card tall rush"><button class="x" data-act="undaily" aria-label="Close">${XX}</button><h2 class="mid">Boss Rush</h2><p class="date">All ${RUSH.length} bosses in a row</p>${crewRow('rushas', me, () => 0)}
    <div class="line12" aria-hidden="true">${RUSH.map((m, i) => `<span class="${rushBest() || i < n ? 'down' : ''}">${img(MAPS[m].boss, 100)}</span>`).join('')}</div>
    <button class="gold go" data-act="rush" ${on ? '' : 'disabled'}>${on ? `${PLAY}Rush as ${CHARS[me].name}` : `${ic('i_lock')}${met}/3 bosses beaten`}</button><p class="prize">${!on ? 'Beat 3 different bosses first' : rushBest() ? `Best time ${clock(rushBest())}` : n ? `Best run ${n}/${RUSH.length}` : 'No time set yet'}</p>${on && RUN.run ? '<p class="warn">Your saved run will be replaced</p>' : ''}</div>`;
  veilOn(); crewSpot(at); ($('daily').querySelector(at === undefined ? '.go:not(:disabled)' : '.crew .on') || $('daily').querySelector('.x')).focus({ preventScroll: true });
}

// Tall Tales: các ván thử thách ngắn dựng sẵn (tướng, vũ khí, map, luật lạ). Thắng truyện này thì mở truyện kế, thắng lần đầu được xu.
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
const maxGuns = (r = G.run) => hasTwist('two', r) ? 2 : 6, slotList = r => isHyde(r) ? hydSlots(r) : Array.from({ length: maxGuns(r) }, (_, i) => i);
const isTall = r => Number.isInteger(r?.tall) && !!TALL[r.tall], tallEnd = r => TALL[r.tall].from + TALL[r.tall].n - 1;
const gunsRest = () => dareOn('late') && W.time < DARE_LATE || !!G.run.tw && (hasTwist('still') ? W.p.still < .12 : hasTwist('move') ? !W.p.moving : false);
function potLuck(r) { if (hasTwist('pot', r)) { const L = shuffled(BASE_GUNS); r.weapons = r.weapons.map((w, i) => ({ ...w, id: L[i], lv: Math.min(3, w.lv) })); } }
function playTall(i) { if (TALL[i]) stageRun(TALL[i], { tall: i }); }
function stageRun(t, mark, still) { // dựng một ván có sẵn đồ: Tall Tales, truyện (story.js). still: chưa mở shop
  $('daily').hidden = true; $('start').inert = false; newRun(t.char, t.map, 0, { tw: t.tw, guns: [] }); const r = G.run; delete r.daily; Object.assign(r, mark); r.wave = t.from; r.omens = {}; r.meets = {}; r.cash = t.cash; r.talents = (t.tal || []).slice(); r.skills = { ...t.sk }; r.weapons = t.guns.map(g => { const [k, st] = g.split('+'), w = { id: k.slice(0, -1), lv: +k.slice(-1) }; if (st) w.st = st; return w; }); potLuck(r); r.relics = []; rollOffers(r); syncHp(r); r.hp = r.max; if (!still) openShop();
}
function payTall(r) { const i = r.tall, c = TALL[i].coin; if (r.taleWon || tallWon(i)) return 0; r.taleWon = 1; flag('tall', i); tally('earned', c); r.coins += c; return c; }
const tallPips = r => { const t = TALL[r.tall]; return `<div class="pips" role="img" aria-label="Wave ${r.wave - t.from + 1} of ${t.n}">${Array.from({ length: t.n }, (_, i) => { const w = t.from + i, c = w < r.wave ? 'done' : w === r.wave ? 'now' : ''; return w === LAST ? `<img class="${c}" src="${iconURL(MAPS[r.map].boss, 60)}" alt="">` : `<i class="${c} ${isElite(w) ? 'elite' : ''}"></i>`; }).join('')}</div>`; };
function drawCue() { // vòng dưới chân: sáng là đang đánh được
  if (!G.run.tw || W.over || !(hasTwist('still') || hasTwist('move'))) return; const p = W.p, on = !gunsRest(); cx.strokeStyle = on ? '#8fe06a' : '#ffffff'; cx.globalAlpha = on ? .95 : .4; cx.lineWidth = on ? 6 : 4; cx.setLineDash(on ? [] : [9, 9]); cx.beginPath(); cx.ellipse(p.x, p.y + 26, 36, 14, 0, 0, TAU); cx.stroke(); cx.setLineDash([]); cx.globalAlpha = 1;
}
/* ---------- bảng ---------- */
function openTall() {
  $('daily').innerHTML = `<div class="card tall"><button class="x" data-act="undaily" aria-label="Close">${XX}</button><h2 class="mid">Tall Tales <small>${tallCount()}/${TALL.length}</small></h2><div class="tlist">${TALL.map((t, i) => { const o = tallOpen(i), w = tallWon(i); return `<button data-tall="${i}" class="${w ? 'won' : ''}" ${o ? '' : 'disabled'}><span class="face">${img(t.char, 100)}</span><span class="t"><b>${o ? t.name : '???'}</b>${o ? t.tw.map(k => TWISTS[k].name).join(' + ') : 'Win the tale before it'}</span><span class="g">${w ? ic('i_check', 'Won') : o ? `+${t.coin}${ic('coin', 'coins')}` : ic('i_lock', 'Locked')}</span></button>`; }).join('')}</div></div>`;
  $('daily').hidden = false; $('start').inert = true; const L = $('daily').querySelectorAll('.tlist button:not(:disabled):not(.won)'); (L[0] || $('daily').querySelector('.x')).focus({ preventScroll: true }); L[0]?.scrollIntoView({ block: 'nearest' });
}
function openTallOne(i) {
  const t = TALL[i], w = tallWon(i); if (!t || !tallOpen(i)) return;
  $('daily').innerHTML = `<div class="card one"><button class="x" data-tale="tall" aria-label="Back">‹</button><h2>${t.name}</h2><p class="date">${t.from === LAST ? 'Boss fight' : `${t.n} waves`}</p><div class="scene"><img class="view" src="${mapThumb(t.map)}" alt=""><img class="who" src="${iconURL(t.char)}" alt=""></div><p class="cast"><b>${CHARS[t.char].name}</b> at <b>${MAPS[t.map].name}</b></p>
    <ul class="twists">${t.tw.map(twistRow).join('')}</ul><button class="gold go" data-telltall="${i}">${PLAY}Play</button><p class="prize ${w ? 'done' : ''}">${w ? `${ic('i_check')}Won` : `First win ${ic('coin', 'coins')}+${t.coin}`}</p>${RUN.run ? '<p class="warn">Your saved run will be replaced</p>' : ''}</div>`; $('daily').querySelector('.go').focus({ preventScroll: true });
}

// Đợt 91: năm luật lạ mới (dùng cho cả Daily Tale) và năm Tall Tales nối tiếp
Object.assign(TWISTS, {
  spot: { name: 'Center Stage', s: 'You hit twice as hard in the spotlight', ic: 'tw_spot', good: 1 },
  rain: { name: 'Gem Shower', s: 'Gems fall from the sky', ic: 'tw_rain', good: 1 },
  hungry: { name: 'Hungry Ghosts', s: 'You lose 1 HP every 2 seconds. Kills give 1 back', ic: 'tw_bowl' },
  ring: { name: 'Shrinking Stage', s: 'The safe ring closes in. Stay inside', ic: 'tw_ring' },
  mirror: { name: 'Mirror World', s: 'Your controls are reversed', ic: 'tw_mirror', tall: 1 },
  label: { name: 'Label Maker', s: 'Every wave sticks a sticker on every bare weapon', ic: 'i_pack', good: 1 },
});
Object.assign(ART, {
  tw_spot: [['#fff2a0', 'M-10 -30L14 -36L44 34Q8 52 -36 40Z', 0], ['#ffffff', 'M-4 -26L10 -30L26 32Q6 42 -16 36Z', 0], ['#4a4468', 'M-22 -48L14 -52L20 -26L-14 -20Z', 6], ['#ffd23f', 'M-14 -22L20 -28L22 -20L-12 -14Z', 4], ['#ffc94d', 'M4 10L9 22L22 23L12 31L16 44L4 37L-8 44L-4 31L-14 23L-1 22Z', 4]],
  tw_rain: [['#e8f2ff', 'M-34 -8Q-48 -10 -44 -26Q-38 -38 -24 -34Q-14 -50 4 -46Q20 -44 22 -32Q42 -34 44 -18Q44 -6 30 -6Z', 7], ['#4fe0a0', 'M-24 6L-14 14L-24 30L-34 14Z', 5], ['#4fe0a0', 'M4 14L15 23L4 42L-7 23Z', 5], ['#4fe0a0', 'M30 4L39 12L30 26L21 12Z', 5], ['#d8ffe8', 'M4 18L9 23L2 27L-2 23ZM-24 10L-20 14L-26 17L-29 14Z', 0]],
  tw_bowl: [['#c8f0e8', 'M-20 -8Q-34 -28 -16 -44Q-20 -28 -6 -20Q-12 -40 8 -48Q0 -30 14 -20Q14 -34 26 -38Q34 -20 18 -8Z', 6], ['#ffffff', 'M-34 -6Q0 -20 34 -6Z', 5], ['#d8322a', 'M-42 -6H42Q40 30 16 38H-16Q-40 30 -42 -6Z', 7], ['#ffc94d', 'M-38 4H38L36 12H-36Z', 0], [INK, el(-10, -30, 3.5), 0], [INK, el(4, -30, 3.5), 0]],
  tw_ring: [['#5a2a6a', el(0, 0, 46), 6], ['#ffe9c0', el(0, 0, 26), 6], [N, 'M0 -44V-32M0 44V32M-44 0H-32M44 0H32', 7, '#ffd23f'], ['#e8315a', 'M-10 -4L0 -14L10 -4V12H-10Z', 5]],
  tw_mirror: [['#c89a3a', el(0, -8, 32, 38), 7], ['#bfe8ff', el(0, -8, 23, 29), 5], ['#ffffff', 'M-12 -22L-2 -32L4 -30L-14 -10Z', 0], ['#c89a3a', 'M-7 28H7V48H-7Z', 6], [N, 'M-12 -2H12M-12 -2L-5 -9M-12 -2L-5 5', 6, '#e8315a']],
});
TALL.push(
  { name: 'Through the Looking Glass', char: 'gorgon', map: 'court', from: 2, n: 3, guns: ['guong2', 'dan2', 'chakram1'], tw: ['mirror'], cash: 50, coin: 140 },
  { name: 'Hungry Ghost Month', char: 'cuoi', map: 'market', from: 3, n: 3, guns: ['riu2', 'den2', 'phao2', 'nonla1'], tw: ['hungry', 'rush'], cash: 50, tal: [0], coin: 150 },
  { name: 'The Show Must Go On', char: 'pino', map: 'vault', from: 4, n: 3, guns: ['phitieu2', 'cards2', 'bumer2', 'katana2'], tw: ['spot', 'glass'], cash: 60, tal: [0], coin: 160 },
  { name: 'Uphill Both Ways', char: 'sisy', map: 'fjord', from: 4, n: 3, guns: ['bua3', 'riu2', 'bola2', 'no2'], tw: ['ring', 'rush'], cash: 50, tal: [0], coin: 180 },
  { name: 'Off With Everyone’s Head', char: 'midas', map: 'court', from: 8, n: 1, guns: ['chakram4', 'dan3', 'cards3', 'dieu3', 'katana3'], tw: ['ring', 'glass'], cash: 320, tal: [0, 1], sk: { bolt: 2, guard: 3, stone: 1 }, coin: 250 },
  // đợt 99: tướng đợt 99, sticker (viết sau dấu +) và map múa rối
  { name: 'Get Off Your High Horse', char: 'thumb', map: 'court', from: 3, n: 3, guns: ['banhmi3', 'lao2', 'snip2'], tw: ['big', 'bouncy'], cash: 50, tal: [1], coin: 170 },
  { name: 'Come Hell or High Water', char: 'son', map: 'lagoon', from: 4, n: 3, guns: ['riu3', 'bua2', 'lao2', 'den2'], tw: ['rush', 'hungry'], cash: 60, tal: [0], coin: 200 },
  { name: 'No Strings Attached', char: 'pino', map: 'splash', from: 8, n: 1, guns: ['phitieu3+gold2', 'cards3+bogo2', 'bumer3+kick2', 'katana3+hot2', 'dieu3+zap2'], tw: ['label', 'glass'], cash: 320, tal: [0, 1], sk: { bolt: 2, guard: 3, vamp: 2 }, coin: 280 },
);
/* ---------- luật trong trận ---------- */
const spotAt = (t = W.time) => ({ x: Math.sin(t * .31) * R * .5, y: Math.sin(t * .23 + 1.3) * R * .46, r: 165 }), lit = () => { if (!hasTwist('spot')) return false; const q = spotAt(); return hyp(W.p.x - q.x, W.p.y - q.y) < q.r; };
const ringR = () => R * (1 - .58 * clamp(W.boss ? W.time / 45 : W.time / Math.max(8, W.time + W.t - 4), 0, 1));
function stepTales(dt) {
  if (!G.run.tw || W.over) return; const p = W.p;
  if (hasTwist('hungry') && (W.hungT = (W.hungT ?? 2) - dt) <= 0) { W.hungT = 2; if (p.hp > 1) { p.hp--; say(p.x, p.y - 44, '−1', '#c8f0e8', 0); } }
  if (hasTwist('rain') && !W.boss && (W.rainT = (W.rainT ?? 1) - dt) <= 0) { W.rainT = 2.4; const a = rnd(TAU), l = rnd(90, 330), q = { x: p.x + Math.cos(a) * l, y: p.y + Math.sin(a) * l }; keep(q, 40); W.drops.push({ id: 'ngoc', x: q.x, y: q.y, v: 1, vx: 0, vy: 0, t: 0 }); ring(q.x, q.y, 26, '#8fffc8', .4); puff(q.x, q.y - 20, '#d8ffe8', 4); }
  if (hasTwist('ring') && hyp(p.x, p.y) > ringR()) hurtMe(5 + G.run.wave * 1.2, ['tw_ring', 'Shrinking Stage']);
  if (hasTwist('spot')) { const on = lit(); if (on && !W.star1 && !quiet('spot', 2)) say(p.x, p.y - 58, 'Showtime!', '#fff2a0', 1); W.star1 = on; }
}
const talesFall = e => { if (hasTwist('hungry') && !W.over && !e.pal && W.p.hp < W.s.hp && !W.s.dry) W.p.hp = Math.min(W.s.hp, W.p.hp + 1); };
function drawTales() {
  if (!G.run.tw) return;
  if (hasTwist('spot')) { const q = spotAt(), on = lit(); cx.fillStyle = '#fff2a0'; cx.globalAlpha = on ? .42 : .26; cx.beginPath(); cx.arc(q.x, q.y, q.r, 0, TAU); cx.fill(); cx.globalAlpha = .3; cx.fillStyle = '#ffffff'; cx.beginPath(); cx.arc(q.x, q.y, q.r * .72, 0, TAU); cx.fill(); cx.globalAlpha = 1; cx.strokeStyle = on ? '#ffd23f' : '#fff8d8'; cx.lineWidth = on ? 7 : 4; cx.beginPath(); cx.arc(q.x, q.y, q.r, 0, TAU); cx.stroke(); }
  if (hasTwist('ring')) { const r = ringR(); cx.fillStyle = '#4a0f3a'; cx.globalAlpha = .5; cx.beginPath(); cx.arc(0, 0, R + 60, 0, TAU); cx.arc(0, 0, r, 0, TAU, true); cx.fill(); cx.globalAlpha = 1; cx.strokeStyle = '#ff5a8a'; cx.lineWidth = 8; cx.beginPath(); cx.arc(0, 0, r, 0, TAU); cx.stroke(); cx.strokeStyle = '#ffe9c0'; cx.lineWidth = 3; cx.setLineDash([22, 16]); cx.lineDashOffset = calm ? 0 : W.time * 30; cx.beginPath(); cx.arc(0, 0, r - 7, 0, TAU); cx.stroke(); cx.setLineDash([]); }
}
