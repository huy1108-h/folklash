// Practice: sân tập, thử tướng và vũ khí nào cũng được, kể cả tướng chưa mở. Không tốn gì, không ghi gì:
// mọi con số vui chơi rơi vào một bản sao của META, rời sân tập là vứt.
BEAST.dummy = { w: 52, h: 64, foot: 61, draw(p, o) { // bù nhìn rơm trên cọc
  const s = SW[o.f]; p.fill('#7a4a2a', P(24, 44, 29, 44, 29, 62, 24, 62)); p.fill('#5a3420', P(15, 58, 38, 58, 38, 62, 15, 62)); p.fill('#7a4a2a', P(4, 28 + s, 48, 28 - s, 48, 32 - s, 4, 32 + s));
  for (const [x, y] of [[4, 30 + s], [48, 30 - s]]) p.fill('#ffd75e', E(x, y, 3.8, 4.6)); p.fill('#e0b050', C(15, 28, 37, 28, 39, 38, 36, 48, 26, 51, 16, 48, 13, 38), { soft: 1 }); p.fill('#fff3da', E(26, 38, 8)); p.fill('#e8413a', E(26, 38, 5.4), { line: 0 }); p.fill('#fff3da', E(26, 38, 2.4), { line: 0 });
  p.fill('#f0cc78', E(26, 17, 12, 11), { soft: 1 }); p.row('#c8303a', 16, 27, 20, 3); p.dot('#5a3420', 19, 14, 20, 15, 21, 16, 21, 14, 20, 16, 19, 16, 31, 14, 32, 15, 33, 16, 33, 14, 31, 16).dot('#5a3420', 21, 22, 22, 21, 23, 22, 24, 21, 25, 22, 26, 21, 27, 22, 28, 21, 29, 22, 30, 21, 31, 22);
  p.fill('#c89040', C(12, 11, 18, 3, 26, 1, 34, 3, 40, 11, 26, 9)); p.dot('#fff3da', 22, 5, 26, 4, 30, 6);
} };
FOES.dummy = { name: 'Straw Dummy', s: 'Takes it like a champ', hp: 22, spd: 0, dmg: 0, r: 22, size: 62, cash: 0 };
const GYM_FOES = { dummy: ['Dummies', 'dummy', 4], horde: ['Monsters', 'cuongthi', 5], gang: ['Gangs', 'g_boater', 4], boss: ['Boss', '', LAST] };
let gymHeld = null, gymSet = null; // META thật được cất trong lúc tập; gymSet nhớ đồ đang thử
const gymOn = () => !!gymHeld;
function openGym(gun) { // vào sân từ màn chọn tướng, hoặc từ bảng chi tiết của một vũ khí
  closeInfo(); if (!gymHeld) { gymHeld = { meta: META, run: G.run, book: !$('ach').hidden, top: $('ach').scrollTop }; META = JSON.parse(JSON.stringify(META)); }
  if (gymSet?.char !== chosen || !!gymSet.moon !== nightOn(chosen)) gymSet = { char: chosen, foe: gymSet?.foe || 'dummy', lv: gymSet?.lv || 1, guns: [startGun(chosen)], tal: [], moon: nightOn(chosen) ? 1 : 0 }; if (gun) gymSet.guns = [gun]; if (!gymSet.guns.some(tuneOnly)) gymSet.lv = Math.min(gymSet.lv, 4); gymGo();
}
function gymGo() {
  const q = gymSet, lv = q.lv; G.run = { gym: 1, char: q.char, map: gymMap(), danger: 0, seed: 0, omens: {}, meets: {}, coins: 0, healed: 0, wave: GYM_FOES[q.foe][2], cash: 0, relics: [], weapons: q.guns.map(id => ({ ...gymGun(q, id), ...(q.sp && lv >= SP_LV && SPLIT[id] && { sp: q.sp }) })), items: {}, gear: q.suit ? { hat: q.suit, top: q.suit, boot: q.suit } : {}, gearR: { hat: q.ra || 0, top: q.ra || 0, boot: q.ra || 0 }, talents: q.tal.slice(), deaths: 0, kills: 0, rerolls: 0, offers: [], skills: {}, patches: 0, pet: '', hp: 1, max: 1, ...(q.evo && EVO[q.char] ? { evo: { n: 0, on: 1 } } : {}), ...(q.moon && { moon: 1 }), ...(q.char === 'frank' && { frank: gymBody(q) }) };
  G.run.max = G.run.hp = stats(G.run).hp; go(); W.jarT = 1e9; W.wantN = W.shrineN = 9; W.gym = { sum: 0, L: [], t: 0 }; W.sky = newSky(G.run, q.sky || ''); if (!W.boss) W.t = 1e9; $('hint').hidden = true; $('pips').innerHTML = '<div class="dps"><b id="dps">0</b> damage/s</div>';
  if (q.foe === 'dummy') { W.spawnT = 1e9; W.gym.spots = [[130, -20], [165, 60], [200, -80], [-190, 10], [250, 10], [-50, -150]]; W.gym.spots.forEach(gymDummy); }
  if (q.foe === 'gang') { W.spawnT = 1e9; W.gym.wait = 0; W.gym.k = 0; }
  toast(q.foe === 'boss' ? FOES[bossOf(G.run)].name : 'Practice');
}
const gymGun = (q, id) => ({ id, lv: q.ra > 2 && MYTHS[id] ? MYTH_LV : Math.min(q.lv, gunMaxLv(id)), ...(!q.ra ? {} : q.ra > 2 && MYTHS[id] ? { ra: 3, q: id } : { ra: Math.min(q.ra, 2), q: q.qk || 'hop' }), ...(q.stk && { st: stkAt(q.stk, q.ra) }) }); // một nút độ hiếm chỉnh cả vũ khí, sticker và giáp
const gymMap = () => { const m = store.get().map; return MAPS[m] && gymSet.foe === 'boss' ? m : 'drum'; };
const gymDummy = ([x, y], i) => { spawnFoe('dummy', x, y); const e = W.foes[W.foes.length - 1]; e.spot = i; e.hp = e.hp0 *= 6; };
function stepGym(dt) { // chạy đầu mỗi bước
  const g = W.gym, p = W.p; if (!g) return; if (p.hp <= 1.01 && !W.over) { p.hp = W.s.hp; p.inv = 1.5; W.foes.length && say(p.x, p.y - 60, 'KO! Back up', '#ffd23f', 1); ring(p.x, p.y, 110, '#ffd23f', .4); }
  charge(dt * 5); if (g.spots) {
    for (const e of W.foes) if (e.spot !== undefined) { const [x, y] = g.spots[e.spot], k = Math.min(1, dt * 2.2); e.x += (x - e.x) * k; e.y += (y - e.y) * k; }
    g.wait ||= {}; g.spots.forEach((s, i) => { if (W.foes.some(e => e.spot === i && !e.dead)) return; if ((g.wait[i] = (g.wait[i] ?? 1.1) - dt) <= 0) { delete g.wait[i]; gymDummy(s, i); puff(s[0], s[1], '#ffe9b0', 6); } });
  }
  if (gymSet?.foe === 'gang') { // lần lượt đủ năm đội, đội này tan thì đội kia tới
    W.spawnT = 1e9; const L = Object.keys(GANGS); if (!W.gangs?.length && !W.marks.length && W.foes.length < 3 && (g.wait -= dt) <= 0) { g.wait = 1.5; callGang(L[g.k++ % L.length]); }
  }
  if ((g.t -= dt) <= 0) { g.t = .25; g.L.push(g.sum); if (g.L.length > 21) g.L.shift(); if (!G.manual) $('dps').textContent = Math.round(gymDps()); }
}
const gymDps = () => { const L = W.gym.L, n = L.length - 1; return n > 0 ? (L[n] - L[0]) / (n * .25) : 0; };
function leaveGym() { if (!gymHeld) return; META = gymHeld.meta; G.run = gymHeld.run; gymHeld = null; news = []; G.phase = 'menu'; G.paused = false; store.set({ meta: META }); }
function exitPractice() {
  if (!gymHeld || !G.run?.gym || G.run.room) return;
  const { book, top } = gymHeld;
  closeInfo();
  input.keys.clear();
  input.stick = null;
  leaveGym();
  if (book) {
    openBook();
    $('ach').scrollTop = top;
  } else openMenu();
}
const gymPanel = (msg = '') => {
  const q = gymSet, c = who(q), L = [...BASE_GUNS, ...FUSED.filter(k => META.st.fuse?.[k])];
  return `<div class="card gym"><section><h2>${img(meKey({ char: q.char, moon: q.moon, gear: q.suit ? { hat: q.suit, top: q.suit, boot: q.suit } : {}, evo: { on: q.evo }, ...(q.char === 'frank' && { frank: gymBody(q) }) }), 100)}Practice</h2><div class="slots">${[0, 1, 2, 3, 4, 5].map(i => q.guns[i] ? `<button class="slot lv${gymGun(q, q.guns[i]).lv}${rarCls(gymGun(q, q.guns[i]))}" data-gdrop="${i}" aria-label="Remove ${gunName(gymGun(q, q.guns[i]))}">${gunFace(gymGun(q, q.guns[i]))}</button>` : '<div class="slot empty"></div>').join('')}</div>
    <div class="seg" role="group" aria-label="Weapon level">${(q.guns.some(tuneOnly) ? [1, 2, 3, 4, 5] : [1, 2, 3, 4]).map(n => `<button data-glv="${n}" aria-pressed="${q.lv === n}" aria-label="Level ${n}">${stars(n)}</button>`).join('')}</div><div class="seg grar" role="group" aria-label="Rarity">${RAR.map((x, n) => `<button class="rar${n}" data-grar="${n}" aria-pressed="${(q.ra || 0) === n}" aria-label="${x.name}" title="${x.name}"><span class="rp">${'<i></i>'.repeat(n || 1)}</span></button>`).join('')}</div><div class="seg opp" role="group" aria-label="Opponents">${Object.entries(GYM_FOES).map(([k, f]) => `<button data-gfoe="${k}" aria-pressed="${q.foe === k}">${ic(f[1] || MAPS[MAPS[store.get().map] ? store.get().map : 'drum'].boss)}${f[0]}</button>`).join('')}</div>
    <div class="seg gtal" role="group" aria-label="Talents">${c.tal.map((t, i) => `<button data-gtal="${i}" aria-pressed="${q.tal.includes(i)}" aria-label="${t[0]}: ${t[1]}" title="${t[0]}">${img(t[3], 60)}</button>`).join('')}${q.ra ? `<button data-gquirk="1" class="gs" aria-label="Quirk: ${QUIRKS[q.qk || 'hop'].name}" title="Quirk">${img(QUIRKS[q.qk || 'hop'].ic, 100)}</button>` : ''}<button data-gsky="1" class="gs" aria-label="Weather: ${(WX[q.sky] || CLEAR).name}" title="Weather">${img((WX[q.sky] || CLEAR).ic, 100)}</button>${q.lv >= SP_LV && q.guns.some(k => SPLIT[k]) ? `<button data-gsplit="1" class="gsp" aria-pressed="${!!q.sp}" aria-label="Split Decision: style ${q.sp || 'none'}" title="Split Decision">${img('i_split', 100)}${q.sp ? `<b>${q.sp}</b>` : ''}</button>` : ''}${q.char === 'frank' ? `<button data-gbody="1" class="gs" aria-label="New body parts" title="New body parts">${img('igorkit', 100)}</button>` : ''}${EVO[q.char] ? `<button data-gevo="1" aria-pressed="${!!q.evo}" aria-label="Plot Twist: ${EVO[q.char].name}" title="Plot Twist">${img(EVO[q.char].ic, 100)}</button>` : ''}<button data-gsuit="1" class="gs ${q.suit ? '' : 'none'}" aria-pressed="${!!q.suit}" aria-label="Armor set: ${q.suit ? ARMOR[q.suit].name : 'none'}">${img(`${q.suit || 'metal'}_hat`, 100)}</button><button data-gstk="1" class="gs ${q.stk ? '' : 'none'}" aria-pressed="${!!q.stk}" aria-label="Sticker on every weapon: ${q.stk ? STICKERS[stkAt(q.stk, q.ra)].name : 'none'}">${img('st_' + (q.stk ? stkAt(q.stk, q.ra) : 'gold'), 100)}</button></div><p class="gmsg">${msg || `<b>${c.name}</b> ${c.s}`}</p></section>
    <div class="ggrid">${L.map(k => `<button class="slot ${q.guns.includes(k) ? 'on' : ''}" data-gadd="${k}" aria-label="${WEAPONS[k].name}: ${WEAPONS[k].s}">${img(k, 100)}</button>`).join('')}</div><div class="row"><button class="gold" data-act="resume">${PLAY}Go</button><button data-act="exitpractice">Exit Practice</button></div></div>`;
};
let gymDirty = 0;
function gymTap(d) { // bấm trong bảng: đổi đồ rồi vẽ lại, giữ chỗ cuộn và nút đang đứng
  const q = gymSet, say2 = k => `<b>${WEAPONS[k].name}</b> ${WEAPONS[k].desc}`; let m = '', key = '';
  if (d.gadd) { const k = d.gadd; if (q.guns.length < 6) q.guns.push(k); else q.guns[5] = k; m = say2(k); key = `[data-gadd=${k}]`; }
  else if (d.gdrop) { const [k] = q.guns.length > 1 ? q.guns.splice(+d.gdrop, 1) : [0]; if (!k) m = 'Keep at least one weapon'; key = `[data-gdrop="${Math.max(0, Math.min(+d.gdrop, q.guns.length - 1))}"]`; }
  else if (d.glv) { q.lv = +d.glv; key = `[data-glv="${d.glv}"]`; } else if (d.gfoe) { q.foe = d.gfoe; key = `[data-gfoe=${d.gfoe}]`; }
  else if (d.grar) { q.ra = +d.grar; const w = gymGun(q, q.guns[0]); m = q.ra ? `<b>${RAR[w.ra].name}: ${quirkOf(w).name}</b> ${quirkOf(w).s}` : '<b>Rumor</b> Nothing special yet'; key = `[data-grar="${d.grar}"]`; }
  else if (d.gquirk) { const L = Object.keys(QUIRKS); q.qk = L[(L.indexOf(q.qk || 'hop') + 1) % L.length]; m = `<b>${QUIRKS[q.qk].name}</b> ${QUIRKS[q.qk].s(QUIRKS[q.qk].v[Math.min(q.ra || 1, 2) - 1])}`; key = '[data-gquirk]'; }
  else if (d.gtal) { const i = +d.gtal, t = who(q).tal[i]; q.tal = q.tal.includes(i) ? q.tal.filter(x => x !== i) : [...q.tal, i]; m = `<b>${t[0]}</b> ${t[1]}`; key = `[data-gtal="${i}"]`; }
  else if (d.gevo) { const e = EVO[q.char]; q.evo = q.evo ? 0 : 1; m = q.evo ? `<b>${e.name}</b> ${e.w}` : `<b>${CHARS[q.char].name}</b> ${CHARS[q.char].s}`; key = '[data-gevo]'; }
  else if (d.gsky) { const L = ['', ...Object.keys(WX)]; q.sky = L[(L.indexOf(q.sky || '') + 1) % L.length]; const o = WX[q.sky] || CLEAR; m = `<b>${o.name}</b> ${o.s}`; key = '[data-gsky]'; }
  else if (d.gbody) { q.body = frankMix(); m = gymBody(q).L.map(w => `<b>${PART[w.k].name}</b> ${FOES[w.f].name}`).join('<br>'); key = '[data-gbody]'; }
  else if (d.gsplit) { q.sp = ((q.sp || 0) + 1) % 3; m = q.sp ? q.guns.filter((k, i, L) => SPLIT[k] && L.indexOf(k) === i).map(k => `<b>${SPLIT[k][q.sp - 1].name}</b> ${SPLIT[k][q.sp - 1].s}`).join('<br>') : '<b>No split</b>'; key = '[data-gsplit]'; }
  else if (d.gsuit) { const L = ['', ...Object.keys(ARMOR)]; q.suit = L[(L.indexOf(q.suit || '') + 1) % L.length]; m = q.suit ? `<b>${ARMOR[q.suit].name}</b> ${ARMOR[q.suit].pow}` : '<b>No armor</b>'; key = '[data-gsuit]'; }
  else if (d.gstk) { const L = ['', ...Object.keys(STICKS)]; q.stk = L[(L.indexOf(q.stk || '') + 1) % L.length]; m = q.stk ? `<b>${STICKERS[stkAt(q.stk, q.ra)].name}</b> ${STICKERS[stkAt(q.stk, q.ra)].pow}` : '<b>No sticker</b>'; key = '[data-gstk]'; } else return false;
  if (!q.guns.some(tuneOnly)) q.lv = Math.min(q.lv, 4);
  gymDirty = 1; S.buy(); const a = $('pause').querySelector('.ggrid'), top = a.scrollTop, all = $('pause').querySelector('.card').scrollTop; $('pause').innerHTML = gymPanel(m); $('pause').querySelector('.ggrid').scrollTop = top; $('pause').querySelector('.card').scrollTop = all; $('pause').querySelector(key)?.focus({ preventScroll: true }); return true;
}
function gymResume() { if (!gymDirty) return false; gymDirty = 0; gymGo(); return true; }
