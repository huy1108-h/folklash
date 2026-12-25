// Lửa trại: tiêu xu để nâng cấp nhỏ, giữ mãi qua mọi ván. Nâng càng nhiều thì lửa càng lớn, lửa lớn thì mở thêm món ăn mang theo.
// Daily Tale và Tall Tales không tính cái nào, để ai cũng như ai (campOn).
const CAMP = {
  hp: { name: 'Thick Soup', ic: 'pho', v: '+4 max HP', st: { hp: 4 } },
  dmg: { name: 'Whetstone', ic: 'i_dmg', v: '+3% damage', st: { dmg: .03 } },
  spd: { name: 'Dry Socks', ic: 'hia', v: '+2% move speed', st: { spd: .02 } },
  crit: { name: 'Lucky Coin Toss', ic: 'i_crit', v: '+2% crit chance', st: { crit: .02 } },
  regen: { name: 'Nap by the Fire', ic: 'i_regen', v: '+0.1 HP per second', st: { regen: .1 } },
  gem: { name: 'Pocket Change', ic: 'ngoc', v: '+8 starting gems', st: {} },
  jar: { name: 'Firefly Jar', ic: 'camp_jar', v: '+8% pickup range', st: { pick: .08 } },
  reach: { name: 'Long Skewer', ic: 'camp_stick', v: '+2% range', st: { range: .02 } },
  rest: { name: 'Extra Blanket', ic: 'camp_quilt', v: '+2 HP after every wave', st: {} },
  tale: { name: 'Ghost Stories', ic: 'camp_boo', v: 'Ultimate starts 8% charged', st: {} },
};
const CAMP_COST = [60, 140, 260], CAMP_ALL = Object.keys(CAMP).length * CAMP_COST.length, campLv = id => Math.min(CAMP_COST.length, META.own['camp_' + id] || 0);
const campSpent = () => Object.keys(CAMP).reduce((n, id) => n + CAMP_COST.slice(0, campLv(id)).reduce((a, b) => a + b, 0), 0), campSum = () => Object.keys(CAMP).reduce((n, id) => n + campLv(id), 0);
const campOn = run => !run.daily && !run.tw;
function campAdd(run, add) { if (!campOn(run)) return; for (const id in CAMP) add(CAMP[id].st, campLv(id)); for (const k of run.snk || []) add(SNACKS[k].st || {}); }
const campJuice = run => campOn(run) ? campLv('tale') * .08 : 0;
function buyCamp(id) { const n = campLv(id); if (n >= CAMP_COST.length || coins() < CAMP_COST[n]) return false; META.own['camp_' + id] = n + 1; saveMeta(); return true; }

/* ---------- lửa lớn dần, và món mang theo ---------- */
const FIRES = [[0, 'Embers'], [5, 'Kindling'], [15, 'Open Flame'], [25, 'Bonfire'], [CAMP_ALL, 'Old Flame']]; // [tổng số lần nâng, tên lửa]
const fireLv = (n = campSum()) => FIRES.findLastIndex(q => n >= q[0]);
const SNACKS = { // at: mở ở lửa thứ mấy. Mỗi ván mang một món, lửa cuối cùng thì mang được hai
  mix: { name: 'Trail Mix', ic: 'snk_mix', at: 1, s: 'Start with 1 random item', from: 'United States' },
  cocoa: { name: 'Hot Cocoa', ic: 'snk_cocoa', at: 1, s: 'The first hit of every wave does nothing', st: { eye: 1 }, from: 'Mexico' },
  burnt: { name: 'Burnt Offering', ic: 'snk_burnt', at: 2, s: '+15% damage, −15 max HP', st: { dmg: .15, hp: -15 }, from: 'Everywhere' },
  beans: { name: 'Canned Beans', ic: 'snk_beans', at: 2, s: 'Every 7 seconds, a burp blows monsters away', from: 'The Wild West' },
  second: { name: 'Second Breakfast', ic: 'snk_second', at: 3, s: 'Meet every boss with full HP', from: 'Bavaria' },
  pie: { name: 'Stargazy Pie', ic: 'snk_pie', at: 3, s: 'Your ultimate charges 25% faster', st: { star: .25 }, from: 'Cornwall' },
};
const snackMax = () => fireLv() >= FIRES.length - 1 ? 2 : 1, snackOpen = k => fireLv() >= SNACKS[k].at;
const snacksNow = () => { const L = store.get().snk; return Array.isArray(L) ? L.filter((k, i) => Object.hasOwn(SNACKS, k) && snackOpen(k) && L.indexOf(k) === i).slice(-snackMax()) : []; };
const hasSnack = k => campOn(G.run) && !!G.run.snk?.includes(k);
function packSnacks(run) { // đầu ván
  const L = snacksNow(); if (!L.length || !campOn(run)) return; run.snk = L; if (!L.includes('mix')) return;
  const id = pick(Object.keys(ITEMS).filter(k => common(k) && !ITEMS[k].curse)); run.items[id] = 1; news.push({ ic: id, name: ITEMS[id].name, s: 'From the Trail Mix' });
}
const goodSnacks = r => { if (r.snk !== undefined) { r.snk = Array.isArray(r.snk) ? r.snk.filter((k, i, L) => Object.hasOwn(SNACKS, k) && L.indexOf(k) === i).slice(0, 2) : []; if (!r.snk.length) delete r.snk; } };
function campRest(run) { // sau mỗi wave: chăn ấm hồi chút máu, sắp gặp trùm thì ăn no
  if (!campOn(run) || run.items.c_crown) return; const n = campLv('rest') * 2; if (n) run.hp = Math.min(run.max, run.hp + n); if (run.snk?.includes('second') && isBoss(run.wave)) run.hp = run.max;
}
const BURP = 175;
function stepCamp(dt) { // đậu hộp: chờ có quái ở gần mới ợ
  if (!W.beans || W.over || (W.burpT = (W.burpT ?? 3) - dt) > 0) return; const p = W.p, L = foesIn(BURP); if (!L.length) { W.burpT = .3; return; } W.burpT = 7;
  ring(p.x, p.y, BURP, '#b8d86a', .4); puff(p.x + p.face * 14, p.y - 4, '#b8d86a', 10); say(p.x, p.y - 60, pick(['Burp!', 'Excuse me!', 'Pardon!']), '#dcf0a0', 1); if (!quiet('burp', .3)) { tone(130, 70, .32, 'sawtooth', .07); noise(300, 140, .26, .14, .8); }
  for (const e of L) { const l = hyp(e.x - p.x, e.y - p.y) || 1, k = e.f.boss ? .15 : 1; hurtFoe(e, 10 * ultD(), (e.x - p.x) / l * 620 * k, (e.y - p.y) / l * 620 * k, {}); }
}

/* ---------- bảng Campfire ---------- */
let campRaf = 0, campLast = 0, campTip = '';
function openCamp() { campTip = snacksNow().at(-1) || ''; openPets(drawCamp); }
const snackRow = () => { const on = snacksNow(); return Object.entries(SNACKS).map(([k, q]) => { const o = snackOpen(k); return `<button data-snack="${k}" class="${o ? '' : 'shut'}${k === campTip ? ' see' : ''}" aria-pressed="${on.includes(k)}" aria-label="${q.name}: ${q.s}${o ? '' : `. Opens at ${FIRES[q.at][1]}`}" title="${q.name}: ${q.s}">${img(q.ic, 100)}${on.includes(k) ? ic('i_check') : ''}</button>`; }).join(''); };
const snackSay = () => { const q = SNACKS[campTip], n = snacksNow().length; return q ? `<b>${q.name}.</b> ${q.s}${snackOpen(campTip) ? '' : ` <span class="need">${ic('i_lock')}${FIRES[q.at][1]}, ${FIRES[q.at][0]} upgrades</span>`}` : fireLv() ? `Pack ${snackMax() > 1 ? 'two snacks' : 'a snack'} for your next run` : `${ic('i_lock')}Snacks open at ${FIRES[1][0]} upgrades`; };
function drawCamp() {
  const sum = campSum(), f = fireLv(sum), next = FIRES[f + 1], from = FIRES[f][0];
  $('pets').innerHTML = `<div class="card camp"><button class="x" data-act="unpets" aria-label="Close">${XX}</button><h2>Campfire</h2>${purse()}
  <div class="fitv cfire"><canvas id="campc" width="110" height="72" aria-hidden="true"></canvas><div><h3>${FIRES[f][1]}</h3><span class="bar"><i style="width:${next ? (sum - from) / (next[0] - from) * 100 : 100}%"></i></span><p>${next ? `${sum}/${next[0]} to ${next[1]}` : 'You can pack two snacks'}</p></div></div>
  <div class="snacks" role="group" aria-label="Snacks">${snackRow()}</div><p class="snks" aria-live="polite">${snackSay()}</p>
  <div class="petl">${Object.entries(CAMP).map(([id, q]) => { const n = campLv(id), c = CAMP_COST[n], max = c === undefined; return `<button data-camp="${id}" class="${max ? 'full' : coins() < c ? 'poor' : ''}" aria-label="${q.name}, level ${n} of ${CAMP_COST.length}, ${q.v} per level${max ? '' : `, ${c} coins`}">${img(q.ic, 100)}<span><b>${q.name}</b>${q.v}<i class="clv">${CAMP_COST.map((_, i) => `<u class="${i < n ? 'on' : ''}"></u>`).join('')}</i></span>${max ? ic('i_check', 'Done') : `<em>${ic('coin', 'Coins')}${c}</em>`}</button>`; }).join('')}</div></div>`;
  cancelAnimationFrame(campRaf);
  // Bảng được mở sau khi dựng HTML, nên đợi khung hình kế tiếp mới vẽ.
  campLast = -Infinity;
  campRaf = requestAnimationFrame(campFrame);
}
function campRedraw(sel) { const y = $('pets').querySelector('.petl').scrollTop; drawCamp(); $('pets').querySelector('.petl').scrollTop = y; $('pets').querySelector(sel).focus({ preventScroll: true }); }
function takeCamp(id) { const f = fireLv(); if (!buyCamp(id)) return; S.up(); if (fireLv() > f) { const L = Object.keys(SNACKS).filter(k => SNACKS[k].at === fireLv()); if (L.length) campTip = L[0]; S.win(); campPop = performance.now(); } checkAch(); campRedraw(`[data-camp=${id}]`); }
function takeSnack(k) { // bấm món chưa mở thì chỉ đọc; đủ chỗ rồi thì món cũ nhất nhường chỗ
  campTip = k; if (snackOpen(k)) { const L = snacksNow(); store.set({ snk: L.includes(k) ? L.filter(q => q !== k) : [...L, k].slice(-snackMax()) }); S.buy(); } else sfx(520, 660, .06, 'triangle', .05); campRedraw(`[data-snack=${k}]`);
}
let campPop = -1e9;
function flame(g, x, y, h, w, t, C) { // ngọn lửa bằng cột pixel, cao thấp theo sóng
  for (let i = -w; i <= w; i++) { const u = 1 - Math.abs(i) / (w + 1), k = h * u ** .8 * (.72 + .28 * Math.sin(t * 9 + i * 1.7) * Math.cos(t * 5.3 + i * .9)); for (const [c, m] of [[C[0], 1], [C[1], .68], [C[2], .36]]) { const q = Math.round(k * m); if (q > 0 && Math.abs(i) <= w * (.4 + m * .6)) { g.fillStyle = c; g.fillRect(x + i, y - q, 1, q); } } }
}
function campFrame(now) { // tướng ngồi bên lửa, thú cưng ngồi đối diện; tắt bảng thì tự dừng
  const c = $('campc'); if (!c || $('pets').hidden) { campRaf = 0; return; } campRaf = requestAnimationFrame(campFrame); if (now - campLast < 40 && now > campLast) return; campLast = now;
  const g = c.getContext('2d'), t = calm ? 0 : now / 1000, f = fireLv(), old = f >= FIRES.length - 1, C = old ? ['#5a8aff', '#8fe0ff', '#ffffff'] : ['#ff6a2a', '#ffb52e', '#fff3b0'], h = [7, 14, 23, 33, 38][f], w = [4, 6, 8, 11, 12][f], X = 55, Y = 60, lit = .1 + f * .05, fl = calm ? 0 : Math.sin(t * 11) * 1.5;
  g.imageSmoothingEnabled = false; g.fillStyle = '#16223c'; g.fillRect(0, 0, 110, 72); g.fillStyle = '#ffffff'; for (let i = 0; i < 16; i++) { g.globalAlpha = .35 + .45 * Math.abs(Math.sin(t * .8 + i * 2)); g.fillRect(Math.round(hsh(i) * 110), Math.round(hsh(i + 40) * 40), 1, 1); } g.globalAlpha = 1;
  g.fillStyle = '#223a3a'; g.fillRect(0, 54, 110, 18); g.fillStyle = C[0]; for (const [r, a] of [[1, lit * .55], [.62, lit]]) { g.globalAlpha = a; g.beginPath(); g.ellipse(X, Y - 6, (34 + h + fl) * r, (22 + h * .7 + fl) * r, 0, 0, TAU); g.fill(); } g.globalAlpha = 1;
  const key = nightKey(chosen), blink = !calm && t % 3.7 < .13, im = heroPix(key + (blink ? '@b' : !calm && Math.floor(t * 2.2) % 2 ? '@i1' : '')); g.fillStyle = '#00000044'; g.beginPath(); g.ellipse(21, 65, 14, 3, 0, 0, TAU); g.fill(); g.drawImage(im, 21 - Math.round(im.width / 2), 65 - 61);
  const pt = petNow(); if (pt) { const q = beastPix('pet_' + pt + '@' + (calm ? 0 : Math.floor(t * 4) % 4)), y = 66 - BEAST['pet_' + pt].foot - (pt === 'raven' ? 6 : 0); g.save(); g.translate(90, 0); g.drawImage(q, -Math.round(q.width / 2), y); g.restore(); }
  for (const [x, y, l, k] of [[-12, 2, 24, '#5a3a24'], [-9, -1, 19, '#7a5232'], [-13, 5, 9, '#6a4428'], [5, 5, 9, '#6a4428']]) { g.fillStyle = k; g.fillRect(X + x, Y + y, l, 3); g.fillStyle = '#c89058'; g.fillRect(X + x, Y + y, 1, 3); } flame(g, X, Y + 1, h, w, t, C);
  if (!calm) for (let i = 0; i < f * 3 + 1; i++) { const u = (t * (.35 + hsh(i) * .3) + hsh(i * 5)) % 1; g.globalAlpha = 1 - u; g.fillStyle = C[1]; g.fillRect(Math.round(X + Math.sin(t * 2 + i * 2) * 5 + (hsh(i * 9) - .5) * w * 2), Math.round(Y - h * .6 - u * 34), 1, 1); } g.globalAlpha = 1;
  const pop = (now - campPop) / 700; if (pop < 1 && !calm) for (let i = 0; i < 22; i++) { const a = i / 22 * TAU, l = 46 * Math.sqrt(pop); g.globalAlpha = 1 - pop; g.fillStyle = C[i % 3]; g.fillRect(Math.round(X + Math.cos(a) * l), Math.round(Y - h * .5 + Math.sin(a) * l * .8), 2, 2); } g.globalAlpha = 1;
}
const snackTiles = r => campOn(r) && r.snk ? r.snk.map(k => `<button class="it" data-k="n${k}" data-info="snk:${k}" aria-label="${SNACKS[k].name}">${img(SNACKS[k].ic, 100)}</button>`).join('') : '';
const snackInfo = k => `${img(SNACKS[k].ic, 130)}<h2>${SNACKS[k].name}</h2><p>${SNACKS[k].from}</p><p>${SNACKS[k].s}</p>`;
Object.assign(ART, {
  camp_jar: [['#bfe4f0', 'M-26 -22C-34 -8 -34 38 -22 44H22C34 38 34 -8 26 -22Z', 7], ['#8a5a34', 'M-24 -40H24V-22H-24Z', 6], ['#e8f8ff', 'M-20 -12C-26 6 -24 26 -18 34L-12 32C-18 14 -16 -2 -12 -12Z', 0], ['#ffe15a', el(-4, 4, 7), 4], ['#ffe15a', el(12, 20, 6), 4], ['#ffe15a', el(-10, 28, 5), 4], ['#fffbe0', el(-5, 2, 3), 0]],
  camp_stick: [[N, 'M-40 42L38 -36', 9, '#8a5a34'], ['#ffffff', el(-8, 10, 13), 6], ['#ffe8d0', el(10, -8, 13), 6], ['#d89a5a', el(27, -26, 12), 6], ['#fff8ea', el(-11, 6, 4), 0], ['#b06a34', el(31, -22, 5), 0]],
  camp_quilt: [['#c8483a', 'M-42 -30L30 -38L44 26L-28 40Z', 7], ['#ffd8a0', 'M-18 -33L6 -35L10 -14L-14 -11ZM12 -14L34 -17L38 4L16 7ZM-14 -11L10 -14L16 7L-9 10ZM-36 -8L-14 -11L-9 10L-32 13Z', 0], ['#5aa8c8', 'M-14 -11L10 -14L16 7L-9 10Z', 4], ['#8a2a24', 'M-28 40L44 26L42 18L-30 32Z', 0]],
  camp_boo: [['#e8f4ff', 'M-30 40V-8C-30 -50 30 -50 30 -8V40L18 28L8 40L0 28L-8 40L-18 28Z', 7], [N, 'M-12 -12V-2M12 -12V-2', 8], ['#2a2438', el(0, 12, 7), 0], ['#ffb86a', 'M-40 44L-34 26L-28 44ZM28 44L34 26L40 44Z', 4]],
  snk_mix: [['#c89058', 'M-30 -28L30 -28L36 42H-36Z', 7], ['#fff1d2', 'M-24 -6H24V24H-24Z', 5], ['#8a5a34', 'M-30 -28L-22 -38L-12 -28L-2 -40L8 -28L18 -38L30 -28Z', 6], ['#c8281e', el(-10, 8, 7), 0], ['#6ab04a', el(8, 4, 6), 0], ['#ffc83a', el(4, 16, 6), 0], ['#7a4a2a', el(-8, 19, 5), 0]],
  snk_cocoa: [['#d8483a', 'M-30 -16H20V32C20 44 -30 44 -30 32Z', 7], [N, 'M20 -6C42 -8 42 24 20 22', 9, '#d8483a'], ['#6a3a24', 'M-26 -20H16L16 -8H-26Z', 5], ['#ffffff', el(-14, -20, 8), 5], ['#ffffff', el(2, -22, 8), 5], ['#ffffff', 'M-22 6L-12 14L-4 4L4 14L12 6V14L4 22L-4 12L-12 22L-22 14Z', 0]],
  snk_burnt: [['#3a2a28', 'M-34 -14C-40 -40 40 -40 34 -14L30 34H-30Z', 7], ['#5a403a', 'M-24 -14C-28 -30 28 -30 24 -14L22 24H-22Z', 0], ['#ff7a3a', 'M-14 -4L-6 6L-12 16M8 -14L14 -2L6 10', 0], [N, 'M-14 -6L-4 4L-12 16M8 -16L16 -4L6 12', 5, '#ff8a3a'], [N, 'M-14 -44q8 -8 0 -16M10 -44q8 -8 0 -16', 5, '#8a8a9a']],
  snk_beans: [['#b8c0d0', 'M-28 -30H28V38H-28Z', 7], ['#3a7ab8', 'M-28 -16H28V24H-28Z', 0], ['#dfe6f0', 'M-28 -36C-28 -46 28 -46 28 -36V-28H-28Z', 6], ['#e8a03a', 'M-14 6C-16 -10 2 -12 4 -2C14 -6 20 10 8 14C-2 18 -14 16 -14 6Z', 5], ['#8a92a8', 'M20 -40L38 -56L42 -50L26 -34Z', 5]],
  snk_second: [['#dfe6f0', 'M-46 20C-46 42 46 42 46 20Z', 7], ['#ffffff', 'M-30 14C-36 -4 -12 -12 -4 -6C6 -14 22 -4 16 12C12 24 -26 24 -30 14Z', 6], ['#ffc02e', el(-8, 6, 9), 0], ['#c8483a', 'M14 14C22 -16 34 -20 40 -14C46 -6 32 16 26 20Z', 6], ['#e88a6a', 'M20 10C26 -6 32 -12 36 -10C34 0 28 10 24 14Z', 0], [N, 'M-14 -26q8 -8 0 -16M4 -26q8 -8 0 -16', 5, '#c8d0dc']],
  snk_pie: [['#d89a4a', 'M-46 4C-46 -18 46 -18 46 4L34 38H-34Z', 7], ['#f0c070', 'M-40 0C-36 -14 36 -14 40 0C36 10 -36 10 -40 0Z', 0], ...[-22, 0, 22].flatMap(x => [['#7a9ab8', `M${x - 8} -2C${x - 10} -26 ${x - 4} -40 ${x} -42C${x + 4} -40 ${x + 10} -26 ${x + 8} -2Z`, 5], ['#ffffff', el(x, -26, 4), 0], ['#1a1430', el(x, -27, 2), 0]]), ['#b0702a', 'M-34 22H34L32 30H-32Z', 0]],
});
