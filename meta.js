// Tiến trình giữ qua các ván: xu, tướng đã mua, map đã mở, thành tựu.
// Lưu ngay trong trình duyệt, và lưu thêm vào kho riêng của người chơi (db) nên đổi máy vẫn còn.
// Số xu không lưu thẳng mà tính ra: kiếm được + quà thành tựu − đã tiêu. Nhờ vậy gộp hai máy không bị sai.
const HERO_PRICE = { lucha: 120, robin: 200, gorgon: 300, dracula: 400 };
const META = { st: {}, own: {}, maps: {}, got: {}, seen: {} };
// Mỗi thành tựu: cần đạt need, val lấy số hiện có. coin là quà xu, gem là ngọc có sẵn khi vào ván mới.
const cnt = o => Object.keys(o || {}).length;
const ACH = [
  { id: 'step', name: 'First Steps', s: 'Clear 1 wave', ic: 'hia', need: 1, val: s => s.waves, coin: 20 },
  { id: 'warm', name: 'Getting Warmer', s: 'Reach wave 5', ic: 'hoama', need: 4, val: s => s.best, coin: 30 },
  { id: 'kill1', name: 'Monster Mash', s: 'Defeat 500 enemies', ic: 'i_dmg', need: 500, val: s => s.kills, coin: 30 },
  { id: 'kill2', name: 'One-Hero Army', s: 'Defeat 5,000 enemies', ic: 'riu', need: 5000, val: s => s.kills, coin: 120, gem: 5 },
  { id: 'bull', name: 'Bullfighter', s: 'Defeat 5 Minotaurs', ic: 'nhannguu', need: 5, val: s => s.minos, coin: 40 },
  { id: 'forge', name: 'Masterpiece', s: 'Merge a level 4 weapon', ic: 'i_up', need: 1, val: s => s.lv4, coin: 40 },
  { id: 'set', name: 'Matching Outfit', s: 'Hold 6 weapons of one set', ic: 's_ben', need: 1, val: s => s.set6, coin: 40 },
  { id: 'skill', name: 'Straight-A Student', s: 'Max out a skill', ic: 'k_frenzy', need: 1, val: s => s.sk3, coin: 30 },
  { id: 'rich', name: 'Deep Pockets', s: 'Hold 150 gems at once', ic: 'ngoc', need: 150, val: s => s.gems, coin: 30, gem: 5 },
  { id: 'clean', name: 'Untouchable', s: 'Clear wave 3 or later without a scratch', ic: 'k_guard', need: 1, val: s => s.clean, coin: 50 },
  { id: 'thread', name: 'By a Thread', s: 'Clear a wave with 5 HP or less', ic: 'k_wind', need: 1, val: s => s.thread, coin: 40 },
  { id: 'chem', name: 'Mad Chemist', s: 'Blow up 30 burning, poisoned enemies', ic: 'e_poison', need: 30, val: s => s.chem, coin: 40 },
  { id: 'fox', name: 'Fox Hunt', s: 'Beat the Nine-Tailed Fox', ic: 'holy', need: 1, val: s => s.boss?.holy, coin: 60 },
  { id: 'giant', name: 'Icebreaker', s: 'Beat the Frost Giant', ic: 'jotun', need: 1, val: s => s.boss?.jotun, coin: 80 },
  { id: 'judge', name: 'Case Dismissed', s: 'Beat Anubis', ic: 'anubis', need: 1, val: s => s.boss?.anubis, coin: 100, gem: 5 },
  { id: 'slay', name: 'Dragon Slayer', s: 'Beat the Lava Dragon', ic: 'dragon', need: 1, val: s => s.boss?.dragon, coin: 150, gem: 10 },
  { id: 'iron', name: 'Iron Will', s: 'Win without resting or buying a heal', ic: 'i_armor', need: 1, val: s => s.iron, coin: 80 },
  { id: 'trio', name: 'Team Player', s: 'Win with 3 different heroes', ic: 'cup', need: 3, val: s => cnt(s.hero), coin: 80 },
  { id: 'all', name: 'Folk Legend', s: 'Win with 8 different heroes', ic: 'cup', need: 8, val: s => cnt(s.hero), coin: 200, gem: 10 },
  { id: 'friend', name: 'New Friend', s: 'Unlock a new hero', ic: 'timmau', need: 1, val: s => cnt(META.own), coin: 30 },
];
const achVal = a => Math.min(a.need, Math.floor(a.val(META.st) || 0)), achDone = a => achVal(a) >= a.need;
const startGems = () => ACH.reduce((n, a) => n + (META.got[a.id] ? a.gem || 0 : 0), 0);
const coins = () => Math.max(0, (META.st.earned || 0) + ACH.reduce((n, a) => n + (META.got[a.id] ? a.coin : 0), 0) - Object.keys(META.own).reduce((n, k) => n + (HERO_PRICE[k] || 0), 0) - Object.keys(META.maps).reduce((n, k) => n + (MAPS[k]?.price || 0), 0));
const ownsHero = id => !HERO_PRICE[id] || !!META.own[id];
const mapOpen = id => { const m = MAPS[id]; return !m.price || !!META.maps[id] || !!META.st.boss?.[MAPS[m.after].boss]; };
const claimable = () => ACH.filter(a => achDone(a) && !META.got[a.id]).length;

/* ---------- ghi nhận ---------- */
const tally = (k, n = 1) => { META.st[k] = (META.st[k] || 0) + n; };
const peak = (k, v) => { if (v > (META.st[k] || 0)) META.st[k] = v; };
const flag = (k, id) => { (META.st[k] ||= {})[id] = 1; };
function earn(n) { n = Math.round(n * MAPS[G.run.map].coin); tally('earned', n); G.run.coins = (G.run.coins || 0) + n; return n; }
function buyHero(id) { if (ownsHero(id) || coins() < HERO_PRICE[id]) return false; META.own[id] = 1; saveMeta(); return true; }
function buyMap(id) { if (mapOpen(id) || coins() < MAPS[id].price) return false; META.maps[id] = 1; saveMeta(); return true; }
function claim(id) { const a = ACH.find(q => q.id === id); if (!a || META.got[id] || !achDone(a)) return false; META.got[id] = 1; saveMeta(); return true; }
let newsT, news = [];
function checkAch() { // báo thành tựu mới đạt, mỗi cái đúng một lần
  for (const a of ACH) if (!META.seen[a.id] && achDone(a)) { META.seen[a.id] = 1; news.push(a); } if (!G.manual && news.length && !newsT) tellNews();
}
function tellNews() {
  news = news.filter(a => !META.got[a.id]); if (!$('ach').hidden) news = []; const a = news.shift(), n = $('news'); if (!a) { newsT = 0; n.classList.remove('on'); return; }
  n.innerHTML = `${ic('cup')}<span><b>${a.name}</b>${a.s}</span>`; n.classList.add('on'); S.up(); newsT = setTimeout(() => { n.classList.remove('on'); newsT = setTimeout(tellNews, 300); }, 2600);
}

/* ---------- lưu ---------- */
function mergeMeta(o) { // số thì lấy cái lớn hơn, danh sách thì gộp
  if (!o || typeof o !== 'object') return; const mix = (a, b) => { for (const k in b) { const v = b[k]; if (v && typeof v === 'object') mix(a[k] && typeof a[k] === 'object' ? a[k] : a[k] = {}, v); else if (typeof v === 'number' && isFinite(v)) a[k] = Math.max(typeof a[k] === 'number' ? a[k] : 0, v); } };
  for (const k in META) mix(META[k], o[k] || {});
}
// Mỗi tài liệu trong kho một ngăn riêng: chỉ ghi khi đã đọc được bản thật, khi có gì mới, và từng lần một.
const vault = value => ({ ref: null, last: '', busy: false, timer: 0,
  later(ms = 1200) { clearTimeout(this.timer); this.timer = setTimeout(() => this.push(), ms); },
  async push() {
    if (!this.ref || this.busy) return; const s = JSON.stringify(value()); if (s === this.last) return; this.busy = true;
    try { await this.ref.set(JSON.parse(s)); this.last = s; } catch { } this.busy = false; if (this.ref && JSON.stringify(value()) !== this.last) this.later(5000);
  },
  open(ref, take) { ref.onSnapshot(snap => { const d = snap.exists ? snap.data() : null; if (d) { this.last = JSON.stringify(d); take(d); } if (snap.metadata?.fromCache) return; this.ref = ref; this.later(); }, () => { this.ref = null; }); } });
const metaCell = vault(() => META), runCell = vault(() => RUN);
function saveMeta() { if (G.manual) return; store.set({ meta: META }); metaCell.later(); }

/* ---------- ván đang dở ---------- */
// t là lúc lưu: hai máy có hai ván khác nhau thì lấy ván mới hơn. run rỗng nghĩa là ván đã xong.
let RUN = { t: 0, run: null };
function setRun(run, quiet) { if (G.manual || (!run && !RUN.run)) return; RUN = { t: Date.now(), run: run && JSON.parse(JSON.stringify(run)) }; store.set({ run: RUN }); if (!quiet) runCell.later(); }
function goodRun(r) { // ván lưu phải khớp với luật hiện tại, thiếu thì bù, sai thì bỏ
  try {
    if (!r) return null; r = JSON.parse(JSON.stringify(r)); r.skills ||= {}; r.coins ||= 0; r.offers ||= []; r.talents ||= []; r.items ||= {}; if (!MAPS[r.map]) r.map = 'drum'; if (r.pick === true) r.pick = 'talent';
    if (r.fight && !(r.fight.p?.hp > 0 && r.fight.foes.every(e => FOES[e.id] && isFinite(e.x + e.y + e.hp)) && FROZEN_LISTS.every(k => Array.isArray(r.fight[k])))) delete r.fight;
    const num = [r.wave, r.cash, r.kills, r.deaths, r.coins].every(n => typeof n === 'number' && isFinite(n) && n >= 0), gun = w => WEAPONS[w.id] && [1, 2, 3, 4].includes(w.lv);
    return num && r.wave <= CFG.waves.length && CHARS[r.char] && r.weapons.every(gun) && Object.keys(r.items).every(i => ITEMS[i]) && Object.entries(r.skills).every(([i, n]) => SKILLS[i] && [1, 2, 3].includes(n)) && r.talents.every(t => CHARS[r.char].tal[t])
      && r.offers.every(o => (o.gun ? WEAPONS : ITEMS)[o.id] && isFinite(o.price)) && (!r.wave || r.offers.length) && (r.pick !== 'skill' || r.choices?.length && r.choices.every(k => SKILLS[k])) ? r : null;
  } catch { return null; }
}
function takeRun(d) { if (!d || typeof d.t !== 'number' || d.t <= RUN.t) return false; RUN = { t: d.t, run: goodRun(d.run) }; return true; }

async function openCloud() { // không có kho thì vẫn chơi bình thường với bản lưu trong trình duyệt
  try {
    if (!window.claude?.use) return; const [db, user] = await Promise.all([window.claude.use('db'), window.claude.use('user')]); if (!db || !user) return; const id = await user.id(); if (!id) return;
    metaCell.open(db.doc(`data/users/${id}/save`), d => { const old = JSON.stringify(META); mergeMeta(d); checkSeen(); if (JSON.stringify(META) !== old) { store.set({ meta: META }); refreshMeta(); } });
    runCell.open(db.doc(`data/users/${id}/run`), d => { if (takeRun(d)) { store.set({ run: RUN }); if (!$('start').hidden) drawStart(); } });
  } catch { }
}
const checkSeen = () => { for (const a of ACH) if (META.got[a.id]) META.seen[a.id] = 1; };
function loadMeta() { const s = store.get(); mergeMeta(s.meta); for (const h in s.won || {}) if (CHARS[h]) { flag('hero', h); flag('boss', 'holy'); } checkSeen(); takeRun(s.run); }
