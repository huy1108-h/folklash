// Quests: ba nhiệm vụ nhỏ luôn có sẵn. Xong cái nào thì xu tự vào, cái mới thế chỗ ngay.
// Mỗi hàng nhớ số thứ tự n và mốc lúc bắt đầu, cả hai chỉ tăng nên gộp hai máy (lấy số lớn hơn) vẫn đúng.
const QUESTS = [
  [['kills', 150, 25, 'i_dmg', n => `Defeat ${n} monsters`], ['jars', 8, 25, 'jar', n => `Break ${n} clay jars`], ['kills', 250, 35, 'i_dmg', n => `Defeat ${n} monsters`], ['toads', 1, 40, 'toad', () => 'Catch a Golden Toad'], ['kills', 400, 50, 'i_dmg', n => `Defeat ${n} monsters`], ['jars', 15, 40, 'jar', n => `Break ${n} clay jars`], ['stuck', 3, 30, 'i_pack', n => `Stick ${n} stickers on weapons`]],
  [['ults', 3, 25, 'i_as', n => `Use your ultimate ${n} times`], ['minos', 1, 30, 'nhannguu', () => 'Defeat a champion'], ['waves', 10, 35, 'hia', n => `Clear ${n} waves`], ['fused', 1, 40, 'i_fuse', () => 'Fuse 2 weapons'], ['minos', 3, 50, 'cerb', n => `Defeat ${n} champions`], ['wins', 1, 60, 'cup', () => 'Win a run'], ['ults', 8, 40, 'i_as', n => `Use your ultimate ${n} times`], ['jobs', 2, 40, 'cargo', n => `Finish ${n} jobs on the road`]],
];
const questN = i => META.st.qn?.[i] || 0;
const ownedHeroes = () => Object.keys(CHARS).filter(ownsHero);
function questOf(i) {
  const n = questN(i), key = i + '_' + n; let q;
  if (i < 2) { const [k, need, coin, ic0, t] = QUESTS[i][n % QUESTS[i].length]; q = { need, coin, ic: ic0, s: t(need), now: META.st[k] || 0 }; }
  else { const h = META.st.qh?.[key], id = Object.keys(CHARS)[h - 1]; if (!CHARS[id]) return null; const need = 4 + n % 3 * 2; q = { need, coin: 20 + need * 3, ic: id, s: `Clear ${need} waves as ${CHARS[id].name}`, now: heroWaves(id) }; }
  const b = META.st.qb?.[key]; return b ? { ...q, i, v: clamp(q.now - (b - 1), 0, q.need) } : null;
}
function openQuests() { // hàng nào chưa có mốc thì đặt mốc từ bây giờ
  const st = META.st; st.qb ||= {}; st.qh ||= {}; st.qn ||= {}; let neu = 0;
  for (let i = 0; i < 3; i++) { const key = i + '_' + questN(i); if (st.qb[key] && (i === 2 || st.qb[key] <= (st[QUESTS[i][questN(i) % QUESTS[i].length][0]] || 0) + 1)) continue; if (i === 2) { const L = ownedHeroes().sort((a, b) => heroWaves(a) - heroWaves(b)).slice(0, 5), last = st.qh['2_' + (questN(2) - 1)], ids = Object.keys(CHARS), F = L.filter(h => ids.indexOf(h) + 1 !== last); st.qh[key] = ids.indexOf(pick(F.length ? F : L)) + 1; st.qb[key] = heroWaves(ids[st.qh[key] - 1]) + 1; } else st.qb[key] = (st[QUESTS[i][questN(i) % QUESTS[i].length][0]] || 0) + 1; neu = 1; }
  return neu;
}
function checkQuests() {
  if (openQuests()) saveMeta(); let done = 0;
  for (let i = 0; i < 3; i++) { const q = questOf(i); if (!q || q.v < q.need) continue; META.st.qn[i] = questN(i) + 1; tally('earned', q.coin); tally('quests'); news.push({ ic: q.ic, name: `Quest done: +${q.coin} coins`, s: q.s }); done = 1; }
  if (done) { openQuests(); saveMeta(); } return done;
}
const questBar = q => `<span class="bar"><i style="width:${q.v / q.need * 100}%"></i><q>${q.v}/${q.need}</q></span>`;
const questRow = () => `<div class="qrow" role="img" aria-label="Quests">${[0, 1, 2].map(questOf).filter(Boolean).map(q => `<span title="${q.s}">${ic(q.ic, q.s)}${q.v}/${q.need}</span>`).join('')}</div>`;

const QUEST_CURRENCY = {
  coin: ['coin', 'Coin'],
  cryptid: ['cryp', 'Cryptid Coin'],
  pearl: ['blackpearl', 'Black Pearl'],
  bounty: ['n_token', 'Bounty Token'],
};
const questPrize = q => QUEST_CURRENCY[q.unit || 'coin'][1] + (q.coin === 1 ? '' : 's');
const BOUNTY_QUEST = { need: 3, coin: 1, ic: 'wanted', s: 'Defeat 3 wanted monsters', unit: 'bounty' };
const bountyQuestCount = (st = META.st) => Math.floor((st.questWanted || 0) / BOUNTY_QUEST.need);
const bountyQuestOf = () => ({ ...BOUNTY_QUEST, v: (META.st.questWanted || 0) % BOUNTY_QUEST.need });
function questRewardNews(q) {
  news.push({ ic: QUEST_CURRENCY[q.unit || 'coin'][0], name: `Quest done: +${q.coin} ${questPrize(q)}`, s: q.s });
}
function wantQuestTick() {
  if (gymHeld || G.run.gym) return;
  const before = bountyQuestCount();
  tally('questWanted');
  G.questDirty = true;
  if (bountyQuestCount() > before) questRewardNews(BOUNTY_QUEST);
}

/* Nhiệm vụ theo lịch địa phương. Mỗi cột chọn một việc riêng để tránh trùng mục tiêu. */
const DATED_QUESTS = [
  [['kills', 120, 750, 'i_dmg', 'Defeat % monsters'], ['waves', 4, 24, 'hia', 'Clear % waves']],
  [['ults', 3, 18, 'i_as', 'Use your ultimate % times'], ['minos', 2, 9, 'nhannguu', 'Defeat % champions']],
  [['jars', 4, 22, 'jar', 'Break % clay jars'], ['fused', 1, 5, 'i_fuse', 'Make % weapon fusion']],
];
const QUEST_COIN = [[10, 12, 15], [30, 40, 50]];
const TIMED_CURRENCY_QUESTS = [
  { k: 'questPhoto', need: 1, coin: 1, ic: 'c_ness', s: 'Photograph a cryptid', unit: 'cryptid' },
  { k: 'questDangerWin', need: 2, coin: 1, ic: 'cup', s: 'Win 2 standard runs on Danger 3+', unit: 'pearl' },
];
const DATED_EVENTS = new Set([...DATED_QUESTS.flat().map(([k]) => k), ...TIMED_CURRENCY_QUESTS.map(q => q.k)]);
const QUEST_RECEIPTS = { coin: ['c0', 'c1', 'c2'], cryptid: ['cryptid'], pearl: ['pearl'] };
const questReceipt = (q, slot) => q.unit || 'c' + slot;
let questDate;
function questCalendar(now = Date.now()) {
  if (questDate && now >= questDate.start && now < questDate.until) return questDate;
  const d = new Date(now), y = d.getFullYear(), m = d.getMonth(), day = d.getDate();
  const ordinal = Math.floor(Date.UTC(y, m, day) / 86400000), week = Math.floor((ordinal + 3) / 7);
  const periods = [ordinal, week].map((n, group) => ({
    id: (group ? 'w' : 'd') + n,
    goals: [...DATED_QUESTS.map((L, slot) => {
      const [k, daily, weekly, ic, s] = L[(n + slot) % L.length], need = group ? weekly : daily;
      return { k, need, ic, s: s.replace('%', need) + (k === 'fused' && need > 1 ? 's' : ''), coin: QUEST_COIN[group][slot] };
    }), TIMED_CURRENCY_QUESTS[group]],
  }));
  return questDate = { start: +new Date(y, m, day), until: +new Date(y, m, day + 1), periods };
}
function datedQuestTick(k, n, now) {
  if (!DATED_EVENTS.has(k) || !G.run || G.run.gym || gymHeld || n <= 0) return;
  for (const { id, goals } of questCalendar(now).periods) {
    const slot = goals.findIndex(q => q.k === k);
    if (slot < 0) continue;
    const q = goals[slot], receipt = questReceipt(q, slot), log = (META.st.qtime ||= {});
    const entry = log[id] ||= {};
    if (entry[receipt]) continue;
    entry[slot] = Math.min(q.need, (entry[slot] || 0) + n);
    G.questDirty = true;
    if (entry[slot] === q.need) {
      entry[receipt] = q.coin;
      questRewardNews(q);
    }
  }
}
function datedQuestTotal(st, unit) {
  const keys = unit ? QUEST_RECEIPTS[unit] : Object.values(QUEST_RECEIPTS).flat();
  let total = 0;
  for (const entry of Object.values(st.qtime || {})) {
    for (const k of keys) if (Number.isFinite(entry?.[k]) && entry[k] > 0) total += unit ? entry[k] : 1;
  }
  return total;
}
ACH.push({ id: 'quest', name: 'Errand Runner', s: 'Finish 15 quests', ic: 'i_check', need: 15, val: s => (s.quests || 0) + datedQuestTotal(s) + bountyQuestCount(s), coin: 150, gem: 5 });

// Wanted: giữa wave có một con quái thường bị truy nã. Nó trâu hơn và bỏ chạy; hạ kịp giờ thì rơi nhiều ngọc và thêm xu.
// Mọi thứ nằm trên chính con quái (want, want0), nên lưu giữa trận không cần gì thêm.
const WANT_T = 13;
function stepWanted(dt) {
  if (W.boss || W.over) return; const wave = G.run.wave;
  if (!W.wantN && wave >= 1 && !isElite(wave) && !omenIs('toads')) { // mỗi wave tối đa một lần, vào lúc nào thì bốc từ đầu wave
    W.wantAt ??= Math.random() < .6 ? rnd(8, Math.max(9, W.t * .5)) : 999;
    if (W.time > W.wantAt && W.t > WANT_T + 2) {
      const p = W.p, L = W.foes.filter(e => !e.dead && !(e.down > 0) && !e.f.elite && !e.f.boss && !e.f.prize && !e.f.steal && !e.f.split && !e.f.odd && !e.seg && !(e.air > 0) && !(e.tied > 0) && e.id !== 'mochi0' && !e.st && hyp(e.x - p.x, e.y - p.y) > 130).sort((a, b) => hyp(a.x - p.x, a.y - p.y) - hyp(b.x - p.x, b.y - p.y)), e = L[0];
      if (e) { W.wantN = 1; e.want = WANT_T; e.hp = e.hp0 = e.hp0 * 3; if (e.f.sneak) e.hid = 0; /* bỏ chạy thì phải chui ra khỏi chum */ toast('Wanted!'); ring(e.x, e.y, 90, '#ffd23f', .5); if (!G.manual) [392, 523, 392, 659].forEach((f, i) => tone(f, f, .12, 'square', .035, i * .1)); }
    }
  }
  for (const e of W.foes) if (e.want && !e.dead && (e.want -= dt) <= 0) { e.dead = true; puff(e.x, e.y, '#e8d0a0', 12); say(e.x, e.y - 34, 'Got away!', '#fff', 1); }
}
// Hướng chạy trốn: tránh người chơi, gần rìa thì men theo rìa
function wantFlee(e, d, ux, uy) {
  const l = hyp(e.x, e.y) || 1, rim = clamp((l - R * .55) / (R * .35), 0, 1), turn = Math.sign(e.x * uy - e.y * ux) || 1;
  e.face = Math.sign(-ux) || 1; return [-ux * (1 - rim) + (e.y / l * turn) * rim - e.x / l * rim * .5, -uy * (1 - rim) + (-e.x / l * turn) * rim - e.y / l * rim * .5, d > 420 ? 45 : 135];
}
function wantFall(e) {
  if (!e.want) return; tally('wanted'); wantQuestTick(); earn(3); S.up(); jolt(6); ring(e.x, e.y, 100, '#ffd23f', .4); say(e.x, e.y - 44, 'Bounty!', '#ffd23f', 1); const n = 6, v = (9 + 3 * G.run.wave) / n;
  for (let i = 0; i < n; i++) W.drops.push({ id: 'ngoc', x: e.x, y: e.y, v, vx: Math.cos(i / n * TAU) * 190, vy: Math.sin(i / n * TAU) * 190, t: 0 });
}
function drawWanted() { const e = W.foes.find(e => e.want && !e.dead); if (e) drawLead(e, clamp(e.want / WANT_T, 0, 1), e.want < 4, 'wanted'); }
function drawLead(e, q, late, icon) { // con cần đuổi: vòng đồng hồ trên đầu, ở xa thì có mũi tên
  const p = W.p, up = calm ? 0 : Math.sin(W.time * 5) * 3, y = e.y - e.f.size * .62 - 24 + up;
  cx.save(); cx.lineWidth = 7; cx.strokeStyle = INK; cx.beginPath(); cx.arc(e.x, y, 18, 0, TAU); cx.stroke(); cx.lineWidth = 4; cx.strokeStyle = late ? '#ff5a3c' : '#ffd23f'; cx.beginPath(); cx.arc(e.x, y, 18, -TAU / 4, -TAU / 4 + TAU * q); cx.stroke(); cx.restore(); put(icon, icon === 'wanted' ? 32 : 24, e.x, y);
  const dx = e.x - p.x, dy = e.y - p.y, d = hyp(dx, dy); if (d < 230) return; // ở xa thì có mũi tên cạnh người chơi
  cx.save(); cx.translate(p.x + dx / d * 74, p.y + dy / d * 74); cx.rotate(Math.atan2(dy, dx)); cx.beginPath(); cx.moveTo(15, 0); cx.lineTo(-9, -12); cx.lineTo(-3, 0); cx.lineTo(-9, 12); cx.closePath(); cx.lineJoin = 'round'; cx.lineWidth = 6; cx.strokeStyle = INK; cx.stroke(); cx.fillStyle = late ? '#ff5a3c' : '#ffd23f'; cx.fill(); cx.restore();
}
ART.wanted = [['#f0dca8', 'M-32 -44L34 -42L32 44L-34 42Z', 7], ['#c8a868', 'M-34 42L-32 26L-18 43ZM34 -42L33 -28L20 -42Z', 0], [INK, 'M-22 -32H22V-23H-22Z', 0], ['#c8321e', el(0, 3, 17), 4], ['#fff3da', el(-6, 1, 5), 0], ['#fff3da', el(6, 1, 5), 0], [INK, el(-5, 2, 2.5), 0], [INK, el(5, 2, 2.5), 0], [INK, 'M-20 28H20V34H-20Z', 0]];
ACH.push({ id: 'wanted', name: 'Bounty Hunter', s: 'Catch 10 wanted monsters', ic: 'wanted', need: 10, val: s => s.wanted, coin: 80 });

/* ---------- trang Records trong Book ---------- */
const favHero = () => { const h = Object.entries(META.st.hw || {}).filter(([k, n]) => CHARS[k] && n > 0).sort((a, b) => b[1] - a[1])[0]; return h ? h[0] : ''; };
function drawRecords() {
  const s = META.st, fav = favHero(), row = (i, name, v) => `<article class="ach rec">${img(i, 80)}<b>${name}</b><em>${v}</em></article>`, n = v => (v || 0).toLocaleString('en-US');
  $('ach').innerHTML = `${bookTop()}${passHTML()}<section class="achs recs">${fav ? `<article class="ach favh${luckyActive(3) ? ' lucky-profile' : ''}">${img(fav, 130)}<div><p>Favorite hero</p><b>${CHARS[fav].name}</b></div><em>${n(s.hw[fav])} waves</em></article>` : ''}${[['riu', 'Runs', n(s.runs)], ['cup', 'Wins', n(s.wins)], ['i_skull', 'Highest Danger won', s.wins ? s.dwin || 0 : '–'], ['k_wind', 'Best endless wave', s.deep ? s.deep : '–'], ['i_as', 'Best Boss Rush', rushBest() ? clock(rushBest()) : s.rushN ? `${s.rushN}/${RUSH.length}` : '–'], ['hia', 'Waves cleared', n(s.waves)], ['i_dmg', 'Monsters defeated', n(s.kills)], ['nhannguu', 'Champions defeated', n(s.minos)], ['wanted', 'Bounties caught', n(s.wanted)], ['toad', 'Golden Toads caught', n(s.toads)], ['past0', 'Own ghosts defeated', n(s.ghosts)], ['jar', 'Clay jars broken', n(s.jars)], ['e_shock', 'Ultimates used', n(s.ults)]].map(a => row(...a)).join('')}</section>`;
}

// Miếu nhỏ: có wave mọc lên một cái miếu, treo sẵn hình điều ước. Đứng trong vòng đủ lâu thì được cộng chỉ số tới hết ván.
const WISHES = [['dmg', .05, 'i_dmg'], ['hp', 6, 'timmau'], ['as', .05, 'i_as'], ['armor', 1, 'i_armor'], ['crit', .04, 'i_crit'], ['spd', .04, 'hia'], ['regen', .12, 'i_regen']];
const PRAY_T = 4.5, PRAY_LIFE = 20, PRAY_R = 88;
const wishText = q => { const [k, v] = WISHES[q.w]; return `+${STAT[k][2] === '%' ? Math.round(v * 100) + '%' : v} ${STAT[k][1]}`; };
const shrineBusy = (x, y) => { const m = MAPS[G.run.map], d = hyp(x, y); return m.walls && (d < 100 || WALLS.some(w => Math.abs(d - w.r) < 55)) || (m.gates ? GATES : m.shroom ? SHROOMS : []).some(g => hyp(g.x - x, g.y - y) < 135); }; // đừng mọc đè lên cổng hay nấm bật
function raiseShrine() {
  const p = W.p; let q; for (let i = 0; i < 16 && !q; i++) { const a = rnd(TAU), l = rnd(250, 350), x = p.x + Math.cos(a) * l, y = p.y + Math.sin(a) * l; if (hyp(x, y) < R - 130 && !shrineBusy(x, y)) q = { x, y }; } if (!q) return;
  W.shrine = { ...q, w: Math.floor(Math.random() * WISHES.length), t: PRAY_LIFE, got: 0, in: .5 }; toast('A shrine!'); if (!G.manual) [659, 784, 988].forEach((f, i) => tone(f, f, .3, 'sine', .06, i * .12));
}
function stepShrine(dt) {
  if (W.boss || W.over) { W.shrine = null; return; } const run = G.run, wave = run.wave, p = W.p;
  if (!W.shrineN && wave >= 1 && !isElite(wave) && (W.shrineAt ??= Math.random() < .5 ? rnd(5, 12) : 999) < W.time && W.t > PRAY_T + 4) { W.shrineN = 1; raiseShrine(); }
  const q = W.shrine; if (!q) return; q.in = Math.max(0, q.in - dt); if (q.in) return; const near = hyp(q.x - p.x, q.y - p.y) < PRAY_R;
  if (near) { q.got += dt; if ((q.beep = (q.beep || 0) - dt) <= 0) { q.beep = .5; if (!quiet('pray', .1)) tone(520 + q.got / PRAY_T * 520, 520 + q.got / PRAY_T * 520, .12, 'sine', .05); puff(q.x + rnd(-20, 20), q.y - 20, '#ffe9a8', 2); } } else q.t -= dt;
  if (q.got >= PRAY_T) {
    const [k, v] = WISHES[q.w], hp0 = W.s.hp; run.boon ||= {}; run.boon[k] = Math.round(((run.boon[k] || 0) + v) * 1000) / 1000; W.s = stats(run); if (W.s.hp > hp0) p.hp += W.s.hp - hp0; W.shrine = null; tally('shrines'); act(p, 'grow', .5); jolt(5); ring(q.x, q.y, 190, '#ffd23f', .5); puff(q.x, q.y - 10, '#fff2a8', 16); toast(wishText(q)); S.up();
    for (const e of foesIn(190, q.x, q.y)) shove(e, 14, 420); return;
  }
  if (q.t <= 0) { puff(q.x, q.y, '#c8c4d8', 12); W.shrine = null; }
}
function drawShrine() { // phần nằm dưới đất: vòng tròn và phần đã đứng được
  const q = W.shrine; if (!q) return; const b = q.in ? 1 - q.in / .5 : 1, on = hyp(q.x - W.p.x, q.y - W.p.y) < PRAY_R, late = q.t < 5 && !on; cx.save(); cx.translate(q.x, q.y); cx.scale(1, .8); cx.globalAlpha = .2 + (on ? .12 : 0); cx.fillStyle = '#ffd23f'; cx.beginPath(); cx.arc(0, 0, PRAY_R * b, 0, TAU); cx.fill(); cx.globalAlpha = 1; cx.lineWidth = 9; cx.strokeStyle = INK; cx.beginPath(); cx.arc(0, 0, PRAY_R * b, 0, TAU); cx.stroke(); cx.lineWidth = 5; cx.strokeStyle = late && Math.floor(q.t * 5) % 2 ? '#ff5a3c' : '#fff3da'; cx.stroke(); if (q.got > 0) { cx.lineWidth = 9; cx.strokeStyle = '#ffb01e'; cx.beginPath(); cx.arc(0, 0, PRAY_R, -TAU / 4, -TAU / 4 + TAU * clamp(q.got / PRAY_T, 0, 1)); cx.stroke(); } cx.restore();
  shadow(q.x, q.y + 26, 30 * b); put('shrine', 78, q.x, q.y - 10 - (1 - b) * 60, { a: b }); 
}
function drawWish() { // phần nổi: hình điều ước, mũi tên chỉ đường khi ở xa
  const q = W.shrine; if (!q || q.in) return; const p = W.p, u = calm ? 0 : Math.sin(W.time * 4) * 3, dx = q.x - p.x, dy = q.y - p.y, d = hyp(dx, dy); cx.fillStyle = INK; cx.beginPath(); cx.arc(q.x, q.y - 66 + u, 19, 0, TAU); cx.fill(); cx.fillStyle = '#fff3da'; cx.beginPath(); cx.arc(q.x, q.y - 66 + u, 16, 0, TAU); cx.fill(); put(WISHES[q.w][2], 24, q.x, q.y - 66 + u); if (d < 210) return;
  cx.save(); cx.translate(p.x + dx / d * 74, p.y + dy / d * 74); cx.rotate(Math.atan2(dy, dx)); cx.beginPath(); cx.moveTo(15, 0); cx.lineTo(-9, -12); cx.lineTo(-3, 0); cx.lineTo(-9, 12); cx.closePath(); cx.lineJoin = 'round'; cx.lineWidth = 6; cx.strokeStyle = INK; cx.stroke(); cx.fillStyle = '#ffe9a8'; cx.fill(); cx.restore();
}
ART.shrine = [['#9a948c', 'M-36 30H36V46H-36Z', 6], ['#c8c2b8', 'M-32 32H32V37H-32Z', 0], ['#e8c890', 'M-26 -8H26V30H-26Z', 6], ['#8a2a22', 'M-22 -6H-14V30H-22ZM14 -6H22V30H14Z', 0], ['#3a1f2a', 'M-11 30V6Q-11 -4 0 -4Q11 -4 11 6V30Z', 4], ['#ffd23f', el(0, 14, 6, 7), 0], ['#fff6c8', el(0, 12, 3), 0], ['#d8382a', 'M-48 -8Q-40 -14 -30 -30H30Q40 -14 48 -8Q46 0 38 -4H-38Q-46 0 -48 -8Z', 7], ['#f07a4a', 'M-34 -14Q-26 -20 -22 -28H-6L-10 -14Z', 0], ['#ffc93a', 'M-32 -36H32V-28H-32Z', 5], ['#ffc93a', el(0, -42, 5), 4], ['#7ad06a', 'M-36 -40Q-28 -40 -28 -34H-34ZM36 -40Q28 -40 28 -34H34Z', 3], ['#c8482a', 'M-30 38H-27V24H-30ZM27 38H30V24H27Z', 0]];

// Bình gốm: thỉnh thoảng hiện trên sân, đi chạm vào thì vỡ ra đồ. Chuỗi hạ gục: hạ liên tục thì được thưởng ngọc.
const JARS = {
  boom: { ic: 'phao', c: '#ff8a3a', w: 3, go: (x, y) => { boom(x, y, 210, 60 * ultD(), { big: 1 }); jolt(12); S.big(); } },
  mag: { ic: 'j_mag', c: '#e5391f', w: 3, go: () => { for (const q of W.drops) q.pull = true; S.up(); } },
  ice: { ic: 'j_ice', c: '#8fdcff', w: 3, go: (x, y) => { ring(x, y, 420, '#c8f0ff', .5); S.lute(); for (const e of foesIn(700)) if (e.f.boss) afflict(e, 'slow'); else { e.ice = Math.max(e.ice, e.f.elite ? 1 : 2.4); e.star = 0; e.stone = 0; } } },
  rage: { ic: 'j_rage', c: '#ff5a3c', w: 3, go: () => { W.hot = 5; act(W.p, 'grow', .5); S.up(); } },
  gem: { ic: 'ngoc', c: '#3ad08a', w: 2, go: (x, y) => { for (let i = 0; i < 6; i++) W.drops.push({ id: 'ngoc', x, y, v: 1 + G.run.wave * .15, vx: rnd(-220, 220), vy: rnd(-220, 220), t: 0 }); } },
  heart: { ic: 'timmau', c: '#ff6a8a', w: 0, go: () => heal(Math.max(5, Math.round(W.s.hp * .12))) },
};
const JAR_LIFE = 11, STREAK_T = 1.7;
const jarBag = () => Object.keys(JARS).flatMap(k => Array(k === 'heart' ? W.p.hp < W.s.hp * .55 ? 4 : 0 : k === 'mag' && W.boss || (k === 'gem' || k === 'mag') && G.run.vil ? 0 : JARS[k].w).fill(k));
function dropJar() {
  const p = W.p, bag = jarBag(); let q;
  for (let i = 0; i < 12; i++) { const a = rnd(TAU), l = rnd(130, 230); q = { x: p.x + Math.cos(a) * l, y: p.y + Math.sin(a) * l }; if (hyp(q.x, q.y) < R - 60 && !(W.walls && WALLS.some(w => Math.abs(hyp(q.x, q.y) - w.r) < 36)) && !W.foes.some(e => hyp(e.x - q.x, e.y - q.y) < e.r + 30)) break; q = null; }
  if (!q) return false; W.jars.push({ ...q, id: pick(bag), t: JAR_LIFE, in: .35 }); return true;
}
function stepJars(dt) {
  const L = W.jars ||= [], p = W.p; if (W.hot > 0) { W.hot -= dt; if (!calm && (W.hotT = (W.hotT || 0) - dt) <= 0) { W.hotT = .09; W.fx.push({ k: 'dot', x: p.x + rnd(-16, 16), y: p.y + rnd(0, 24), vx: 0, vy: rnd(-110, -60), r: rnd(3, 6), t: .4, c: pick(['#ff5a3c', '#ffb03a']) }); } }
  if (W.streak && (W.streakT -= dt) <= 0) W.streak = 0; if (W.over) { L.length = 0; return; }
  if ((W.jarT = (W.jarT ?? rnd(5, 9)) - dt) <= 0) W.jarT = L.length < 2 && dropJar() ? rnd(12, 16) / (1 + (W.s.potter || 0)) : 1;
  for (const q of L) { q.t -= dt; q.in = Math.max(0, q.in - dt); if (!q.in && hyp(q.x - p.x, q.y - p.y) < 40) { q.t = 0; const j = JARS[q.id]; puff(q.x, q.y, '#c8703a', 9); puff(q.x, q.y, j.c, 8); ring(q.x, q.y, 60, j.c, .25); noise(2600, 500, .14, .22, 1); tally('jars'); j.go(q.x, q.y); } }
  W.jars = L.filter(q => q.t > 0);
}
function streak(e) { // mỗi 10 con liền nhau thì rơi thêm ngọc
  W.streak = (W.streak || 0) + 1; W.streakT = STREAK_T; peak('streak', W.streak); if (W.streak % 10) return;
  W.txt = W.txt.filter(t => !t.row); const q = say(W.p.x, W.p.y - 66, `${W.streak} in a row!`, '#ffd23f', 1); if (q) q.row = 1; if (!quiet('streak', .1)) tone(440 + Math.min(12, W.streak / 10) * 60, 880, .12, 'square', .03); if (!W.boss) for (let i = 0; i < Math.min(3, W.streak / 10); i++) W.drops.push({ id: 'ngoc', x: e.x, y: e.y, v: 1, vx: rnd(-120, 120), vy: rnd(-120, 120), t: 0 });
}
// Bánh quy may mắn: hết wave được một món quà nhỏ
const COOKIES = [{ hp: 4 }, { dmg: .04 }, { as: .04 }, { crit: .03 }, { armor: 1 }, { spd: .02 }, { cash: .05 }];
function openCookie(r) { const o = pick(COOKIES), k = Object.keys(o)[0], v = o[k]; r.boon ||= {}; r.boon[k] = Math.round(((r.boon[k] || 0) + v) * 1000) / 1000; if (!G.manual) news.push({ ic: 'banhquy', name: 'Fortune Cookie', s: `+${STAT[k][2] === '%' ? Math.round(v * 100) + '%' : v} ${STAT[k][1]}` }); }
function drawJars() {
  for (const q of W.jars || []) { const j = JARS[q.id], b = q.in ? 1 - q.in / .35 : 1, up = q.in ? -90 * (1 - b) : 0, u = calm ? 0 : Math.sin(W.time * 4 + q.x) * 3; if (q.t < 2.5 && Math.floor(q.t * 7) % 2) continue; shadow(q.x, q.y + 18, 17 * b); if (!q.in) { cx.globalAlpha = .55; cx.strokeStyle = j.c; cx.lineWidth = 3; cx.beginPath(); cx.ellipse(q.x, q.y + 18, 27 + u, 11 + u * .4, 0, 0, TAU); cx.stroke(); cx.globalAlpha = 1; } put('jar', 46, q.x, q.y + up); put(j.ic, 27, q.x, q.y - 34 + up + u); }
}

// Dares: lời thách tự chọn trong shop cho wave tới. Nhận thì wave đó khó hơn một chút, làm được thì có thêm ngọc, hỏng thì không mất gì.
const DARES = {
  hits: { name: 'Hands Off', s: 'Get hit 2 times at most', ic: 'timmau', pay: 1.1, bad: () => W.hits > 2, show: () => `${Math.min(3, W.hits)}/2` },
  kills: { name: 'Speed Dating', s: r => `Beat ${dareKills(r)} enemies before time runs out`, ic: 'i_dmg', pay: 1, done: () => dareKilled() >= dareKills(G.run), show: () => `${Math.min(dareKilled(), dareKills(G.run))}/${dareKills(G.run)}` },
  crowd: { name: 'Open House', s: '50% more enemies show up', ic: 'm_twin', pay: 1 },
  fast: { name: 'Espresso Shot', s: 'Enemies move 30% faster', ic: 'hia', pay: 1.1 },
  noult: { name: 'Low Battery', s: 'Do not use your ultimate', ic: 'e_shock', pay: .8, bad: () => !!W.dareBad },
  late: { name: 'Slow Morning', s: 'Your weapons wake up after 8 seconds', ic: 'pillow', pay: 1.1, show: () => W.time < DARE_LATE ? Math.ceil(DARE_LATE - W.time) + 's' : '' },
  bare: { name: 'No Pants', s: 'Hits hurt 60% more', ic: 'i_skull', pay: 1.2 },
  row: { name: 'Hot Streak', s: r => `Beat ${dareRow(r)} enemies in a row, no long breaks`, ic: 'i_fuse', pay: 1, done: () => W.dareTop >= dareRow(G.run), show: () => `${Math.min(W.dareTop || 0, dareRow(G.run))}/${dareRow(G.run)}` },
};
const DARE_LATE = 8, waveSecs = r => CFG.waves[Math.min(r.wave, CFG.waves.length - 1)];
const dareKills = r => Math.max(15, Math.round(.72 * waveSecs(r) * CFG.spawn(Math.min(r.wave, 7)) * tough(r).crowd / 5) * 5), dareRow = r => 15 + 5 * Math.min(5, Math.ceil(r.wave / 1.6)), dareKilled = () => G.run.kills - (W.kill0 ?? G.run.kills);
const darePay = r => Math.round((10 + 4.5 * Math.min(r.wave, 12)) * DARES[r.dare.id].pay), dareText = r => { const s = DARES[r.dare.id].s; return typeof s === 'function' ? s(r) : s; };
const dareOk = r => r.wave > 0 && !isBoss(r.wave) && !omenOf(r) && !r.rush && !r.daily && !isTale(r); // mỗi wave chỉ một chuyện lạ: có điềm thì thôi thách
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
function hudDare() { // ô nhỏ dưới đồng hồ: lời thách hoặc việc ở ngã ba, không bao giờ có cả hai
  const d = W && dareLive(), [q, end, txt, hot] = d ? [d, W.dareEnd || 0, W.dareEnd ? '' : d.show?.() || ''] : jobHud() || [], s = q ? `${end > 0 ? 'won' : end < 0 ? 'lost' : hot ? 'hot' : ''}|${q.name}|${txt}` : ''; if (s === dareSeen) return; dareSeen = s;
  const el = document.getElementById('dareTxt'); el.hidden = !q; if (!q) return; el.className = s.split('|')[0]; el.innerHTML = ic(end > 0 ? 'i_check' : q.ic, q.name) + `<b>${end < 0 ? '✕' : txt}</b>`;
}
function settleDare() { // hết wave: thắng thì trả ngọc, trả về số ngọc
  const q = dareLive(); if (!q || W.dareEnd < 0 || q.done && !(W.dareEnd > 0)) return 0; const n = darePay(G.run); G.run.cash += n; W.got += n; tally('dares'); return n;
}

// Lucky Draw: mỗi kỳ bắt đầu lúc 0 giờ thứ Bảy theo UTC+7, cùng một mốc trên mọi máy.
const LUCKY_WEEK = 7 * 86400000, LUCKY_FIRST = Date.UTC(2026, 11, 25, 17);
const LUCKY_RATE = 10, LUCKY_CAP = 2, LUCKY_PITY = 8, LUCKY_TRADE = 3;
const LUCKY_ITEMS = [
  { name: 'Neon Overdrive', art: 'neon_runmill_v', gun: 'runmill', tint: '#54faff', title: 'Tune Up', desc: 'Run of the Mill skin with cyan shot trails.' },
  { name: 'Midnight Ledger', art: 'neon_backpay_v', gun: 'backpay', tint: '#ca8bff', title: 'Night Shift', desc: 'Back Pay skin with violet shot trails.' },
  { name: 'Cherry Seal', art: 'neon_rubberstamp_v', gun: 'rubberstamp', tint: '#ff637f', title: 'Signed & Sealed', desc: 'Rubber Stamp skin with cherry-red shot trails.' },
  { name: 'Marquee Frame', art: 'lucky_frame', slot: 'frame', desc: 'Lights up your profile on the Passport page.' },
  { name: 'Curtain Call', art: 'lucky_curtain', slot: 'finish', desc: 'Adds a gold starburst when the last boss falls.' },
];
const LUCKY_HEADS = 3;
const luckyWeek = (now = Date.now()) => Math.max(0, Math.floor((now - LUCKY_FIRST) / LUCKY_WEEK));
const luckyHead = week => week % LUCKY_HEADS;
const luckyOwn = i => !!META.own['limited_' + i];
const luckySlot = i => LUCKY_ITEMS[i].gun || LUCKY_ITEMS[i].slot;
let luckyLooks = {}, luckyResult = null, luckyClock = 0, luckyReveal = null, luckyBusy = false;
function loadLuckyLooks() {
  const saved = store.get().luckyLooks || {};
  luckyLooks = Object.fromEntries(LUCKY_ITEMS.flatMap((q, i) => luckyOwn(i) && saved[luckySlot(i)] === i ? [[luckySlot(i), i]] : []));
}
const luckyActive = i => luckyLooks[luckySlot(i)] === i;
const luckyGunPic = g => luckyLooks[g.id] === undefined ? gunPic(g) : 'neon_' + g.id + (g.lv === 5 ? '_v' : '');
const luckyTint = (c, fallback) => c.mine ? LUCKY_ITEMS[luckyLooks[c.g.id]]?.tint || fallback : fallback;
const luckyEligible = r => plainRun(r) && !r.vil && !r.endless && !r.room;

function luckyWallet(week = luckyWeek()) {
  const weeks = {};
  for (const clears of Object.values(META.st.luckyRuns || {})) {
    for (const [wave, stamp] of Object.entries(clears)) {
      if (stamp > 0 && stamp <= week + 1) weeks[stamp - 1] = (weeks[stamp - 1] || 0) + (+wave === LAST ? 3 : 1);
    }
  }
  let earned = 0, points = 0, weekly = 0;
  for (const key of Object.keys(weeks)) {
    const total = Math.min((LUCKY_CAP + 1) * LUCKY_RATE - 1, points + weeks[key]);
    const count = Math.floor(total / LUCKY_RATE);
    earned += count;
    points = total % LUCKY_RATE;
    if (+key === week) weekly = count;
  }
  const log = META.st.luckyPulls || {}, pulls = Object.keys(log).sort().map(k => log[k]);
  let streak = 0, marks = 0;
  for (const draw of pulls) {
    streak = draw.featured ? 0 : Math.min(LUCKY_PITY - 1, streak + 1);
    marks += draw.duplicate ? 1 : 0;
  }
  const exchanges = Object.keys(META.st.luckyTrade || {}).length;
  return { tickets: Math.max(0, earned - pulls.length), points, weekly, streak, marks: Math.max(0, marks - exchanges * LUCKY_TRADE) };
}
const luckyId = () => Array.from(crypto.getRandomValues(new Uint32Array(2))).join('-');
function luckyRunId(r) {
  if (!r.luckyId && !G.manual && luckyEligible(r)) r.luckyId = luckyId();
}
function luckyCredit(r, boss = false, now = Date.now()) {
  if (!luckyEligible(r) || gymHeld || (boss ? r.wave !== LAST : r.wave >= LAST)) return;
  const week = luckyWeek(now), s = META.st;
  // Mỗi ván có một mã để tải lại đúng lúc qua wave vẫn chỉ tính một lần.
  if (!r.luckyId) return;
  const saved = s.luckyRuns?.[r.luckyId];
  if (saved?.[r.wave]) return;
  const before = luckyWallet(week);
  if (before.weekly === LUCKY_CAP && before.points === LUCKY_RATE - 1) return;
  const journal = s.luckyRuns ||= {}, clears = journal[r.luckyId] ||= {};
  clears[r.wave] = week + 1;
  if (luckyWallet(week).tickets > before.tickets) news.push({ ic: 'lucky_ticket', name: 'Lucky Ticket', s: 'Ready to use in Lucky Draw' });
  saveMeta();
}
function luckyRoll(week, unit = Math.random()) {
  if (week !== luckyWeek()) return null;
  const w = luckyWallet(week);
  if (!w.tickets) return null;
  const head = luckyHead(week), isHead = w.streak === LUCKY_PITY - 1 || unit < .2;
  const i = isHead ? head : unit < .6 ? 3 : 4;
  const duplicate = luckyOwn(i);
  // Mỗi lượt có biên nhận riêng để hai bản lưu gộp được cả lượt đã tiêu lẫn món đã mở.
  const pulls = META.st.luckyPulls ||= {}, last = Object.keys(pulls).sort().at(-1);
  const at = Math.max(Date.now(), last ? +last.split('-')[0] + 1 : 0);
  pulls[at + '-' + luckyId()] = { item: i, featured: +isHead, duplicate: +duplicate };
  META.own['limited_' + i] = 1;
  saveMeta();
  return { i, duplicate, week };
}
const luckyPast = (i, week = luckyWeek()) => i < LUCKY_HEADS && i < week && i !== luckyHead(week);
function luckyExchange(i) {
  if (!luckyPast(i) || luckyOwn(i) || luckyWallet().marks < LUCKY_TRADE) return false;
  (META.st.luckyTrade ||= {})[i] = 1;
  META.own['limited_' + i] = 1;
  saveMeta();
  return true;
}
function luckyTime(week, now = Date.now()) {
  const left = Math.max(0, Math.ceil((LUCKY_FIRST + (week + 1) * LUCKY_WEEK - now) / 1000));
  const days = Math.floor(left / 86400), hours = Math.floor(left / 3600);
  return days ? `${days}d ${hours % 24}h` : hours ? `${hours}h ${Math.floor(left / 60) % 60}m` : clock(left);
}
function luckyCountdown() {
  clearTimeout(luckyClock);
  const el = $('info').querySelector('[data-lucky-week]');
  if (info !== 'lucky' || !el) return;
  const week = +el.dataset.luckyWeek;
  if (luckyWeek() !== week) { luckyResult = null; openInfo('lucky'); return; }
  el.textContent = `Resets in ${luckyTime(week)}`;
  luckyClock = setTimeout(luckyCountdown, 1000);
}
function luckyHTML() {
  const week = luckyWeek(), i = luckyHead(week), q = LUCKY_ITEMS[i], w = luckyWallet(week), guaranteed = w.streak === LUCKY_PITY - 1;
  const won = luckyResult?.viewWeek === week && luckyResult;
  if (luckyReveal) return `<section class="lucky-opening" aria-label="Opening Lucky Draw ticket">
    <div class="lucky-stage lucky-tear" aria-hidden="true">
      <span class="lucky-half">${img('lucky_ticket', 130)}</span><span class="lucky-half">${img('lucky_ticket', 130)}</span>
    </div><p role="status">Opening ticket…</p><button data-act="luckyskip">Skip</button>
  </section>`;
  const prize = won && LUCKY_ITEMS[won.i], featured = won && won.i === luckyHead(won.week);
  const stage = won ? `<div class="lucky-stage lucky-reveal ${won.duplicate ? 'dupe' : featured ? 'featured' : 'standard'}" style="--lucky-glow:${prize.tint || '#f8a3cb'}">
    <div class="lucky-result" tabindex="-1" role="status">
      <h3>${prize.name}</h3><small>${won.duplicate ? `Duplicate · +1 ${ic('lucky_mark', 'stamp')}` : featured ? 'Featured Unlocked' : 'Unlocked'}</small>
    </div><button data-info="limited:${won.i}" aria-label="View ${prize.name}">${img(prize.art, 130)}</button>
  </div>` : `<div class="lucky-stage lucky-hero" style="--lucky-glow:${q.tint}">
    <div><small>${q.title}</small><h3>${q.name}</h3></div><button data-info="limited:${i}" aria-label="Preview ${q.name}">${img(q.art, 130)}</button>
  </div>`;
  return `<section class="lucky">
    ${stage}
    <div class="lucky-wallet"><b>${ic('lucky_ticket', 'Tickets')}${w.tickets}</b><b>${ic('lucky_mark', 'Stamps')}${w.marks}</b><small data-lucky-week="${week}">Resets in ${luckyTime(week)}</small></div>
    <p class="lucky-pity">${guaranteed ? 'Featured reward guaranteed' : `Featured guarantee · ${w.streak}/${LUCKY_PITY}`}</p>
    <div class="lucky-prizes">${[i, 3, 4].map((j, k) => `<button data-info="limited:${j}">${img(LUCKY_ITEMS[j].art, 60)}<span>${LUCKY_ITEMS[j].name}<small>${guaranteed ? k ? '0%' : '100%' : k ? '40%' : '20%'}${luckyOwn(j) ? ' · Owned' : ''}</small></span></button>`).join('')}</div>
    <div class="row"><button class="gold" data-lucky-roll="${week}" ${w.tickets ? '' : 'disabled'}>${won ? 'Draw again' : 'Draw'} ${ic('lucky_ticket', 'Tickets')}1</button><button data-act="limitedbook">Limited Book</button></div>
    <details><summary><span>Ticket progress</span><small>${w.points}/${LUCKY_RATE} points · ${w.weekly}/${LUCKY_CAP} weekly</small></summary><p>Standard runs award 1 point per wave and 3 for the final boss. Every ${LUCKY_RATE} points earns a ticket, up to ${LUCKY_CAP} per week. Up to 9 leftover points, unused tickets and guarantee progress carry over. Banners reset Saturday at 00:00 (UTC+7). Duplicates give 1 stamp.</p></details>
  </section>`;
}
function drawLimitedBook() {
  const w = luckyWallet();
  $('ach').innerHTML = `${bookTop()}<div class="lucky-book-head">${ic('lucky_mark', 'Stamps')}<b>${w.marks}</b><span>${LUCKY_TRADE} stamps redeem a past featured skin.</span><button data-act="luckymarket">Lucky Draw</button></div>${tiles('Cosmetics', LUCKY_ITEMS.map((q, i) => tile('limited:' + i, img(q.art, 100), true, q.name, luckyOwn(i) ? `<i>${ic('i_check', luckyActive(i) ? 'Equipped' : 'Owned')}</i>` : `<i>${ic('i_lock', 'Unowned')}</i>`)))}`;
}
function limitedInfo(i) {
  const q = LUCKY_ITEMS[i], w = luckyWallet(), on = luckyOwn(i), archive = luckyPast(i);
  return `${img(q.art, 130)}<h2>${q.name}</h2><p>${q.desc}</p><div class="row"><button data-act="backlimited">Back</button>${on ? `<button class="gold" data-lucky-equip="${i}">${luckyActive(i) ? 'Unequip' : 'Equip'}</button>` : archive ? `<button class="gold" data-lucky-trade="${i}" ${w.marks < LUCKY_TRADE ? 'disabled' : ''}>Redeem ${ic('lucky_mark', 'Stamps')}${LUCKY_TRADE}</button>` : ''}</div>`;
}
async function luckySpend(d, key) {
  const roll = d.luckyRoll !== undefined, card = $('info').firstElementChild;
  if (roll && (luckyBusy || luckyReveal)) return;
  if (roll) luckyBusy = true;
  const transact = () => {
    if (info !== key || G.phase !== 'menu' || $('info').firstElementChild !== card) return;
    mergeMeta(store.get().meta);
    if (roll) {
      const result = luckyRoll(+d.luckyRoll);
      if (result) luckyOpenTicket(result);
      else openInfo('lucky');
    } else {
      if (luckyExchange(+d.luckyTrade)) S.up();
      openInfo(key);
    }
  };
  try {
    if (navigator.locks) await navigator.locks.request('folklash.lucky', transact);
    else transact();
  } finally { if (roll) luckyBusy = false; }
}
function luckyOpenTicket(result) {
  // Biên nhận đã lưu. Xé vé và nhạc hiệu chỉ trình bày kết quả đã có.
  luckyResult = result;
  if (lively()) {
    luckyReveal = setTimeout(() => luckyFinish(true), 1080);
    S.buy();
    openInfo('lucky');
    $('info').querySelector('[data-act=luckyskip]')?.focus({ preventScroll: true });
  } else luckyFinish(true);
}
function luckyFinish(show) {
  clearTimeout(luckyReveal);
  luckyReveal = null;
  if (luckyResult) luckyResult.viewWeek = luckyWeek();
  if (show && info === 'lucky') {
    if (luckyResult?.duplicate) S.buy();
    else S.up();
    openInfo('lucky');
    if (lively()) $('info').querySelector('.lucky-reveal')?.classList.add('lucky-flourish');
    $('info').querySelector('.lucky-result')?.focus({ preventScroll: true });
  }
}
function luckyTap(d) {
  if (d.act === 'luckyskip') { if (luckyReveal) luckyFinish(true); return true; }
  if (d.act === 'limitedbook') { page = 'limited'; openBook(); return true; }
  if (d.act === 'luckymarket') { openStart(); openInfo('lucky'); return true; }
  if (d.act === 'backlimited') { if ($('ach').hidden) openInfo('lucky'); else closeInfo(); return true; }
  if (d.luckyRoll !== undefined || d.luckyTrade !== undefined) { void luckySpend(d, info); return true; }
  if (d.luckyEquip === undefined) return false;
  const i = +d.luckyEquip;
  if (G.phase !== 'menu' || !luckyOwn(i)) return true;
  const slot = luckySlot(i);
  if (luckyActive(i)) delete luckyLooks[slot];
  else luckyLooks[slot] = i;
  store.set({ luckyLooks });
  S.buy();
  if (!$('ach').hidden) drawBook();
  openInfo('limited:' + i);
  return true;
}
