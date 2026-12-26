// Tiến trình giữ qua các ván: xu, tướng đã mua, map đã mở, thành tựu.
// Lưu ngay trong trình duyệt, và lưu thêm vào kho riêng của người chơi (db) nên đổi máy vẫn còn.
// Số xu không lưu thẳng mà tính ra: kiếm được + quà thành tựu − đã tiêu. Nhờ vậy gộp hai máy không bị sai.
const HERO_PRICE = { lucha: 120, robin: 200, gorgon: 300, dracula: 400, piper: 250, baba: 350, anansi: 300, cuoi: 300, curu: 350, charm: 400, seoul: 400, zade: 450, rip: 450, midas: 500, pino: 400, sisy: 450, son: 450, thumb: 500, bom: 500, frank: 500, cupid: 500, hyde: 550, bamboo: 550, hem: 550 };
let META = { st: {}, own: {}, maps: {}, got: {}, seen: {}, nem: { L: [] } };
// Mỗi thành tựu: cần đạt need, val lấy số hiện có. coin là quà xu, gem là ngọc có sẵn khi vào ván mới.
const cnt = o => Object.keys(o || {}).length;
const PAGES_N = Object.keys(FOES).filter(k => !k.endsWith('0')).length;
const ACH = [
  { id: 'step', name: 'First Steps', s: 'Clear 1 wave', ic: 'hia', need: 1, val: s => s.waves, coin: 20 },
  { id: 'warm', name: 'Getting Warmer', s: 'Reach wave 5', ic: 'hoama', need: 4, val: s => s.best, coin: 30 },
  { id: 'kill1', name: 'Monster Mash', s: 'Defeat 500 enemies', ic: 'i_dmg', need: 500, val: s => s.kills, coin: 30 },
  { id: 'kill2', name: 'One-Hero Army', s: 'Defeat 5,000 enemies', ic: 'riu', need: 5000, val: s => s.kills, coin: 120, gem: 5 },
  { id: 'bull', name: 'Champ Champ', s: 'Defeat 5 champions', ic: 'nhannguu', need: 5, val: s => s.minos, coin: 40 },
  { id: 'toad', name: 'Toadally Rich', s: 'Catch 10 Golden Toads', ic: 'toad', need: 10, val: s => s.toads, coin: 60 },
  { id: 'forge', name: 'Masterpiece', s: 'Merge a level 4 weapon', ic: 'i_up', need: 1, val: s => s.lv4, coin: 40 },
  { id: 'fuse1', name: 'Culture Clash', s: 'Fuse 2 weapons', ic: 'i_fuse', need: 1, val: s => cnt(s.fuse), coin: 40 },
  { id: 'met', name: 'Social Butterfly', s: 'Meet 12 different strangers', ic: 'm_genie', need: 12, val: s => cnt(s.met), coin: 100, gem: 5 },
  { id: 'riddle', name: 'Riddle Me This', s: 'Solve 3 riddles', ic: 'm_sphinx', need: 3, val: s => s.riddle, coin: 60 },
  { id: 'fuse7', name: 'Melting Pot', s: `Discover all ${FUSED.length} fusions`, ic: 'hatnarok', need: FUSED.length, val: s => cnt(s.fuse), coin: 150, gem: 5 },
  { id: 'set', name: 'Matching Outfit', s: 'Hold 6 weapons of one set', ic: 's_ben', need: 1, val: s => s.set6, coin: 40 },
  { id: 'skill', name: 'Straight-A Student', s: 'Max out a skill', ic: 'k_frenzy', need: 1, val: s => s.sk3, coin: 30 },
  { id: 'rich', name: 'Deep Pockets', s: 'Hold 150 gems at once', ic: 'ngoc', need: 150, val: s => s.gems, coin: 30, gem: 5 },
  { id: 'clean', name: 'Untouchable', s: 'Clear wave 3 or later without a scratch', ic: 'k_guard', need: 1, val: s => s.clean, coin: 50 },
  { id: 'thread', name: 'By a Thread', s: 'Clear a wave with 5 HP or less', ic: 'k_wind', need: 1, val: s => s.thread, coin: 40 },
  { id: 'chem', name: 'Mad Chemist', s: 'Blow up 30 burning, poisoned enemies', ic: 'e_poison', need: 30, val: s => s.chem, coin: 40 },
  { id: 'mut', name: 'Freak Show', s: 'Beat 60 mutants', ic: 'm_twin', need: 60, val: s => s.mutants, coin: 50 },
  { id: 'react', name: 'Chemistry Set', s: 'Trigger 6 different reactions', ic: 'i_react', need: 6, val: s => cnt(s.react), coin: 60 },
  { id: 'fox', name: 'Fox Hunt', s: 'Beat the Nine-Tailed Fox', ic: 'holy', need: 1, val: s => s.boss?.holy, coin: 60 },
  { id: 'giant', name: 'Icebreaker', s: 'Beat the Frost Giant', ic: 'jotun', need: 1, val: s => s.boss?.jotun, coin: 80 },
  { id: 'judge', name: 'Case Dismissed', s: 'Beat Anubis', ic: 'anubis', need: 1, val: s => s.boss?.anubis, coin: 100, gem: 5 },
  { id: 'slay', name: 'Dragon Slayer', s: 'Beat the Lava Dragon', ic: 'dragon', need: 1, val: s => s.boss?.dragon, coin: 150, gem: 10 },
  { id: 'tide', name: 'Sea You Later', s: 'Beat the Water King', ic: 'tide', need: 1, val: s => s.boss?.tide, coin: 200, gem: 10 },
  { id: 'quetz', name: 'Ruffled Feathers', s: 'Beat the Feathered Serpent', ic: 'quetz', need: 1, val: s => s.boss?.quetz, coin: 250, gem: 10 },
  { id: 'ifrit', name: 'Three Wishes, Zero Mercy', s: 'Beat the Blue Ifrit', ic: 'ifrit', need: 1, val: s => s.boss?.ifrit, coin: 300, gem: 10 },
  { id: 'croc', name: 'See You Later', s: 'Beat Old Fiveoars', ic: 'croc', need: 1, val: s => s.boss?.croc, coin: 400, gem: 10 },
  { id: 'boats', name: 'Water Taxi', s: 'Hop on 40 boats', ic: 'sampan', need: 40, val: s => s.boats, coin: 80, gem: 5 },
  { id: 'gasha', name: 'Bad to the Bone', s: 'Beat Big Boned', ic: 'gasha', need: 1, val: s => s.boss?.gasha, coin: 450, gem: 10 },
  { id: 'queen', name: 'Game, Set, Checkmate', s: 'Beat Drama Queen', ic: 'queen', need: 1, val: s => s.boss?.queen, coin: 500, gem: 10 },
  { id: 'promo', name: 'Career Ladder', s: 'Get promoted on a golden tile 25 times', ic: 'crownp', need: 25, val: s => s.promo || 0, coin: 80, gem: 5 },
  { id: 'gates', name: 'Revolving Door', s: 'Walk through 40 gates', ic: 'gate', need: 40, val: s => s.gates || 0, coin: 80, gem: 5 },
  { id: 'kosch', name: 'Egg on His Face', s: 'Beat Koschei', ic: 'kosch', need: 1, val: s => s.boss?.kosch, coin: 350, gem: 10 },
  { id: 'iron', name: 'Iron Will', s: 'Win without resting or buying a heal', ic: 'i_armor', need: 1, val: s => s.iron, coin: 80 },
  { id: 'trio', name: 'Team Player', s: 'Win with 3 different heroes', ic: 'cup', need: 3, val: s => cnt(s.hero), coin: 80 },
  { id: 'all', name: 'Folk Legend', s: 'Win with 8 different heroes', ic: 'cup', need: 8, val: s => cnt(s.hero), coin: 200, gem: 10 },
  { id: 'd3', name: 'Playing with Fire', s: 'Win on Danger 3', ic: 'i_skull', need: 3, val: s => s.dwin, coin: 120, gem: 5 },
  { id: 'd5', name: 'Nightmare Fuel', s: 'Win on Danger 5', ic: 'i_skull', need: 5, val: s => s.dwin, coin: 300, gem: 10 },
  { id: 'deep1', name: 'No Bedtime', s: 'Clear wave 15 after the boss', ic: 'i_as', need: 15, val: s => s.deep, coin: 100 },
  { id: 'deep2', name: 'Insomniac', s: 'Clear wave 25 after the boss', ic: 'i_as', need: 25, val: s => s.deep, coin: 250, gem: 10 },
  { id: 'bloom', name: 'Green Thumb', s: 'Grow 20 banyans to full size', ic: 'cayda', need: 20, val: s => s.bloom, coin: 60 },
  { id: 'undo', name: 'Ctrl Z', s: 'Rewind 25 hits as Rewilder', ic: 'undo', need: 25, val: s => s.undo, coin: 60 },
  { id: 'beats', name: 'On the Beat', s: 'Step on 150 drums as Seoul Survivor', ic: 'janggu', need: 150, val: s => s.beats, coin: 60 },
  { id: 'tales', name: 'Happily Ever After', s: 'Reach The End 40 times as Cliffhanger', ic: 'tome', need: 40, val: s => s.tales, coin: 60 },
  { id: 'dares', name: 'Double Dog Dare', s: 'Win 25 dares', ic: 'm_twin', need: 25, val: s => s.dares, coin: 60 },
  { id: 'naps', name: 'Beauty Sleep', s: 'Finish 40 full naps as Rip Van Wrinkle', ic: 'pillow', need: 40, val: s => s.naps, coin: 60 },
  { id: 'rolls', name: 'Again, Again!', s: 'Kick the boulder 200 times as Sisyphew', ic: 'rock', need: 200, val: s => s.rolls, coin: 60 },
  { id: 'lies', name: 'Nothing but the Truth', s: 'Reach the longest nose 30 times as Pinocchi-Oh-No', ic: 'longnose', need: 30, val: s => s.lies, coin: 60 },
  { id: 'slides', name: 'Landslide Victory', s: 'Drop 40 hills of 5 steps or more as Son of a Peak', ic: 'peak', need: 40, val: s => s.slides, coin: 60 },
  { id: 'rides', name: 'Not My First Rodeo', s: 'Ride 100 monsters as Rule of Thumb', ic: 'hopboot', need: 100, val: s => s.rides, coin: 60 },
  { id: 'sewn', name: 'Some Assembly Required', s: 'Sew on 10 parts as Let’s Be Frank', ic: 'igorkit', need: 10, val: s => s.sewn, coin: 60 },
  { id: 'broke', name: 'Love Hurts', s: 'Break 100 hearts as Stupid Cupid', ic: 'heartbreak', need: 100, val: s => s.broke, coin: 60 },
  { id: 'hemseven', name: 'Button It Up', s: 'Pull all seven threads 25 times', ic: 'hem_button', need: 25, val: s => s.hemseven, coin: 60 },
  { id: 'bamboosweep', name: 'Going Against the Grain', s: 'Sweep with 8 or more bamboo joints 25 times', ic: 'bamboo_joint', need: 25, val: s => s.bamboosweep, coin: 60 },
  { id: 'swaps', name: 'Double Life', s: 'Change sides 50 times as Hyde and Seek', ic: 'potion', need: 50, val: s => s.swaps, coin: 60 },
  { id: 'nosale', name: 'Not for Sale', s: 'Say no to every trade until the sticky rice as Fan Favorite', ic: 'xoi', need: 1, val: s => s.nosale, coin: 80 },
  { id: 'gilds', name: 'All That Glitters', s: 'Turn 200 enemies to gold as Midas Well', ic: 'goldhand', need: 200, val: s => s.gilds, coin: 60 },
  { id: 'charm', name: 'Fan Service', s: 'Charm 100 monsters as Hiss Majesty', ic: 'swoon', need: 100, val: s => s.charm, coin: 60 },
  { id: 'rush', name: 'Back to Back to Back', s: 'Win a Boss Rush', ic: 'crown', need: 1, val: s => s.rush || s.rush8 || s.rush10 ? 1 : 0, coin: 300, gem: 10 },
  { id: 'zoo', name: 'Monsterpedia', s: 'Defeat every kind of monster', ic: 'book', need: PAGES_N, val: () => PAGES.filter(slain).length, coin: 200, gem: 10 },
  { id: 'tall', name: 'Tall Order', s: 'Win 10 Tall Tales', ic: 'book', need: 10, val: s => cnt(s.tall), coin: 200, gem: 10 },
  { id: 'story', name: 'Turn the Page', s: 'Find 5 of The Missing Pages', ic: 'page', need: 5, val: () => pageCount(), coin: 150 },
  { id: 'story2', name: 'By the Book', s: 'Find all 12 of The Missing Pages', ic: 'obook', need: 12, val: () => pageCount(), coin: 300, gem: 10 },
  { id: 'editor', name: 'Final Edit', s: 'Beat The Editor', ic: 'editor', need: 1, val: s => s.boss?.editor, coin: 400, gem: 10 },
  { id: 'tall2', name: 'Tallest Order', s: 'Win all 18 Tall Tales', ic: 'tw_mirror', need: 18, val: s => cnt(s.tall), coin: 300, gem: 10 },
  { id: 'daily', name: 'Regular Guest', s: 'Win 3 Daily Tales', ic: 'cal', need: 3, val: s => cnt(s.daily), coin: 80, gem: 5 },
  { id: 'camp', name: 'Happy Camper', s: 'Make 18 upgrades at the campfire', ic: 'hoama', need: 18, val: () => campSum(), coin: 150, gem: 10 },
  { id: 'friend', name: 'New Friend', s: 'Unlock a new hero', ic: 'timmau', need: 1, val: () => Object.keys(META.own).filter(k => HERO_PRICE[k]).length, coin: 30 },
  { id: 'ult', name: 'Main Character', s: 'Use your ultimate 50 times', ic: 'crown', need: 50, val: s => s.ults || 0, coin: 60 },
  { id: 'drip', name: 'Drip', s: 'Unlock a golden outfit', ic: 'giong', need: 1, val: s => cnt(s.gold), coin: 100 },
  { id: 'relic', name: 'Treasure Hunter', s: 'Hold 12 different relics', ic: 'r_aegis', need: 12, val: s => cnt(s.relics), coin: 150 },
  { id: 'shrines', name: 'Pray Tell', s: 'Get 25 blessings from shrines', ic: 'shrine', need: 25, val: s => s.shrines || 0, coin: 60 },
  { id: 'jars', name: 'Pottery Class', s: 'Break 60 jars', ic: 'jar', need: 60, val: s => s.jars || 0, coin: 60 },
  { id: 'streak', name: 'On a Roll', s: 'Defeat 100 monsters in a row', ic: 'j_rage', need: 100, val: s => s.streak || 0, coin: 80 },
  { id: 'lips', name: 'Loose Lips', s: 'Find 8 secrets', ic: 'hush', need: 8, val: () => secretCount(), coin: 100, gem: 5 },
  { id: 'doors', name: 'Open Door Policy', s: 'Win 6 games behind hidden doors', ic: 'door', need: 6, val: s => Object.keys(s.doorw || {}).length, coin: 150, gem: 5 },
  { id: 'moon', name: 'Side Hustle', s: 'Win with 3 different night jobs', ic: 'mo_scoot', need: 3, val: s => Object.keys(s.moonw || {}).length, coin: 150, gem: 5 },
  { id: 'pet', name: 'Good Boy', s: 'Adopt a pet', ic: 'pet_cat', need: 1, val: () => Object.keys(PETS).filter(petOwned).length, coin: 30 },
];
// Mỗi thành tựu có một tới ba nấc (a.T, xem badges.js). Hạng = số nấc đã đạt; got là số nấc đã nhận quà, seen là số nấc đã báo.
const tierVal = (a, i) => { const t = a.T?.[i] || a; return Math.min(t.need, Math.floor(t.val(META.st) || 0)); }, achVal = a => tierVal(a, 0), achDone = a => achVal(a) >= a.need;
const achTier = a => (a.T || [a]).reduce((n, t, i) => n + (tierVal(a, i) >= t.need ? 1 : 0), 0), gotTier = a => Math.min(a.T?.length || 1, META.got[a.id] || 0), tierPay = (a, from, to) => (a.T || [a]).slice(from, to).reduce((n, t) => n + t.coin, 0);
const startGems = () => ACH.reduce((n, a) => n + (META.got[a.id] ? a.gem || 0 : 0), 0);
const coins = () => Math.max(0, (META.st.earned || 0) + datedQuestTotal(META.st, 'coin') + ACH.reduce((n, a) => n + tierPay(a, 0, gotTier(a)), 0) + pagePay() - Object.keys(META.own).reduce((n, k) => n + (HERO_PRICE[k] || PETS[k.slice(4)]?.price || 0), 0) - Object.keys(META.maps).reduce((n, k) => n + (MAPS[k]?.price || 0), 0) - campSpent() - partyBill() - tipBill());
const ownsHero = id => !HERO_PRICE[id] || !!META.own[id];
const mapOpen = id => { const m = MAPS[id]; return !m.price || !!META.maps[id] || !!META.st.boss?.[MAPS[m.after].boss]; };
const mapsBy = b => { const L = Object.keys(MAPS).filter(k => !mapOpen(k) && MAPS[MAPS[k].after].boss === b); if (L.length && !W.gym) (G.run.opened ||= []).push(...L); }; // hạ trùm lần đầu thì map kế mở luôn, nhớ lại để cuối ván báo
const mapUps = r => { const L = r.opened || [], k = L[0]; return k ? `<button class="up on newm" data-act="soon" data-spot2="${k}"><img src="${mapThumb(k)}" alt=""><span>${L.length > 1 ? L.length + ' new maps open' : `New map: <b>${MAPS[k].name}</b>`}</span></button>` : ''; };
const claimable = () => ACH.filter(a => achTier(a) > gotTier(a)).length;

/* ---------- ghi nhận ---------- */
const tally = (k, n = 1) => { META.st[k] = (META.st[k] || 0) + n; if (G.run) datedQuestTick(k, n); };
const peak = (k, v) => { if (v > (META.st[k] || 0)) META.st[k] = v; };
const PAGES = Object.keys(FOES).filter(k => !k.endsWith('0')), slain = id => Math.max(META.st.foes?.[id] || 0, META.st.boss?.[id] ? 1 : 0); // sổ quái
const countFoe = id => { const f = META.st.foes ||= {}, k = id.replace(/0$/, ''); if (id !== k && NOCOUNT.includes(id)) return; f[k] = (f[k] || 0) + 1; };
const heroWaves = id => Math.max(META.st.hw?.[id] || 0, META.st.hero?.[id] ? START_AT[1] : 0), gunOpen = (id, i) => heroWaves(id) >= START_AT[i];
const startGun = id => { const g = store.get().guns?.[id], i = STARTERS[id].indexOf(g); return i > 0 && gunOpen(id, i) ? g : STARTERS[id][0]; };
function countWave(id) { // vượt thêm một wave bằng tướng này, đủ số thì mở vũ khí khởi đầu mới và lên hạng (ranks.js)
  const rk = heroRank(id), a = START_AT.filter((_, i) => gunOpen(id, i)).length; (META.st.hw ||= {})[id] = heroWaves(id) + 1; rankNews(id, rk);
  for (let i = a; i < 3; i++) if (gunOpen(id, i)) { const g = STARTERS[id][i]; news.push({ ic: g, name: WEAPONS[g].name, s: `New starting weapon for ${CHARS[id].name}` }); }
  for (const i of [1, 2]) if (heroWaves(id) === SKINS[i].at) news.push({ ic: id, name: SKINS[i].name, s: `New outfit for ${CHARS[id].name}` });
}
const flag = (k, id) => { (META.st[k] ||= {})[id] = 1; };
const dangerMax = () => Math.min(DANGER.length - 1, Math.max(META.st.danger || 0, META.st.wins ? 1 : 0));
function earn(n) { n = Math.round(n * mapOf(G.run).coin * (1 + .25 * (G.run.danger || 0))); tally('earned', n); G.run.coins = (G.run.coins || 0) + n; return n; }
function buyHero(id) { if (ownsHero(id) || coins() < HERO_PRICE[id]) return false; META.own[id] = 1; saveMeta(); return true; }
function buyMap(id) { if (mapOpen(id) || coins() < MAPS[id].price) return false; META.maps[id] = 1; saveMeta(); return true; }
function claim(id) { const a = ACH.find(q => q.id === id), n = a ? achTier(a) : 0; if (!a || n <= gotTier(a)) return false; META.got[id] = n; saveMeta(); return true; }
let newsT, news = [];
function checkAch() { // báo thành tựu mới đạt, mỗi cái đúng một lần
  if (gymHeld) { news = []; return; }
  checkQuests();
  for (const a of ACH) { const n = achTier(a); if (n > (META.seen[a.id] || 0)) { META.seen[a.id] = n; news.push({ a, n, ic: a.ic, name: a.name, s: a.T[n - 1].s, m: metalOf(a, n) }); } } bookNews(); if (!G.manual && news.length && !newsT) tellNews();
}
function tellNews() {
  if (document.querySelector('.veil:not([hidden]):not(#end)')) { newsT = setTimeout(tellNews, 500); return; } // đang mở bảng thì đợi, khỏi che nút
  news = news.filter(q => !q.a || q.n > gotTier(q.a)); if (!$('ach').hidden) news = []; const a = news.shift(), n = $('news'); if (!a) { newsT = 0; n.classList.remove('on'); return; }
  n.innerHTML = `${a.m ? medal(a.a, a.m, 44) : ic(a.ic)}<span><b>${a.name}</b>${a.s}</span>${a.hush ? `<em>${ic('hush', 'Hush Money')}+${a.hush}</em>` : ''}`; n.classList.toggle('hushy', !!a.hush); n.classList.add('on'); S.up(); newsT = setTimeout(() => { n.classList.remove('on'); newsT = setTimeout(tellNews, 300); }, 2600);
}

/* ---------- lưu ---------- */
function mergeMeta(o) { // số thì lấy cái lớn hơn, danh sách thì gộp
  if (!o || typeof o !== 'object') return; const mix = (a, b) => { for (const k in b) { const v = b[k]; if (v && typeof v === 'object') mix(a[k] && typeof a[k] === 'object' ? a[k] : a[k] = {}, v); else if (typeof v === 'number' && isFinite(v)) a[k] = Math.max(typeof a[k] === 'number' ? a[k] : 0, v); } };
  const M = gymHeld?.meta || META; for (const k in M) if (k !== 'past' && k !== 'nem') mix(M[k], o[k] || {}); M.past = newerPast(M.past, o.past); M.nem = joinNem(M.nem, o.nem); // đang ở sân tập thì gộp vào bản thật
}
// Mỗi tài liệu trong kho một ngăn riêng: chỉ ghi khi đã đọc được bản thật, khi có gì mới, và từng lần một.
const vault = value => ({ ref: null, last: '', busy: false, timer: 0,
  later(ms = 1200) { clearTimeout(this.timer); this.timer = setTimeout(() => this.push(), ms); },
  async push() {
    if (!this.ref || this.busy) return; const s = JSON.stringify(value()); if (s === this.last) return; this.busy = true;
    try { await this.ref.set(JSON.parse(s)); this.last = s; } catch { } this.busy = false; if (this.ref && JSON.stringify(value()) !== this.last) this.later(5000);
  },
  open(ref, take) { ref.onSnapshot(snap => { const d = snap.exists ? snap.data() : null; if (d) { this.last = JSON.stringify(d); take(d); } if (snap.metadata?.fromCache) return; this.ref = ref; this.later(); }, () => { this.ref = null; }); } });
const metaCell = vault(() => gymHeld?.meta || META), runCell = vault(() => RUN);
function saveMeta() { if (G.manual || gymHeld) return; store.set({ meta: META }); G.questDirty = false; metaCell.later(); }

/* ---------- ván đang dở ---------- */
// t là lúc lưu: hai máy có hai ván khác nhau thì lấy ván mới hơn. run rỗng nghĩa là ván đã xong.
let RUN = { t: 0, run: null };
function setRun(run, quiet, withMeta = false) {
  if (G.manual || gymHeld || (!run && !RUN.run)) return;
  RUN = { t: Date.now(), run: run && JSON.parse(JSON.stringify(run)) };
  withMeta ||= G.questDirty;
  store.set(withMeta ? { run: RUN, meta: META } : { run: RUN });
  if (withMeta) { G.questDirty = false; metaCell.later(); }
  if (!quiet) runCell.later();
}
function goodRun(r) { // ván lưu phải khớp với luật hiện tại, thiếu thì bù, sai thì bỏ
  try {
    if (!r) return null; r = JSON.parse(JSON.stringify(r)); r.skills ||= {}; r.coins ||= 0; r.offers ||= []; r.talents ||= []; r.items ||= {}; r.gear = goodGear(r.gear); r.dealt = Object.fromEntries(Object.entries(r.dealt || {}).filter(([k, n]) => WEAPONS[k] && n >= 0 && isFinite(n))); r.omens = Object.fromEntries(Object.entries(r.omens || {}).filter(([, k]) => OMENS[k])); r.seed = Math.abs(Math.floor(r.seed)) || 0; r.relics = Array.isArray(r.relics) ? r.relics.filter(k => RELICS[k]) : undefined; if (!r.relics) delete r.relics; r.juice = clamp(+r.juice || 0, 0, ULT_NEED); if (!PETS[r.pet]) delete r.pet; if (r.dare && !(DARES[r.dare.id] && r.dare.w >= 0)) delete r.dare; if (r.rush && !(r.rush.n >= 0 && r.rush.n < RUSH.length && r.rush.t >= 0)) return null; r.danger = clamp(Math.floor(r.danger) || 0, 0, DANGER.length - 1); if (!MAPS[r.map]) r.map = 'drum'; if (r.pick === true) r.pick = 'talent'; r.meets = Object.fromEntries(Object.entries(r.meets || {}).filter(([, k]) => MEETS[k])); r.boon = Object.fromEntries(Object.entries(r.boon || {}).filter(([k, n]) => BOONS.has(k) && isFinite(n))); if (r.tall !== undefined && !(isTall(r) && r.wave >= TALL[r.tall].from && r.wave <= tallEnd(r))) return null; if (r.story !== undefined) { if (!sceneNow(r)) return null; if (r.fight && !goodScene(r, r.fight)) delete r.fight; } if (!goodVil(r)) return null; if (!STARTERS[r.char]?.includes(r.starter)) delete r.starter; if (!/^\d{1,10}-\d{1,10}$/.test(r.luckyId || '')) delete r.luckyId; if (r.tw || r.daily) { r.tw = (r.tw || []).filter(k => TWISTS[k]); if (!/^\d{4}-\d\d-\d\d$/.test(r.daily)) delete r.daily; } if (r.pick === 'meet' && !goodMeet(r.meet) || r.pick === 'road' && !goodRoad(r)) r.pick = 0;
    if (r.fight && !(r.fight.p?.hp > 0 && r.fight.foes.every(e => FOES[e.id] && isFinite(e.x + e.y + e.hp)) && FROZEN_LISTS.every(k => Array.isArray(r.fight[k])))) delete r.fight;
    checkBlack(r); goodGangs(r.fight); goodFin(r.fight); goodHol(r.fight); goodCrowd(r.fight); goodCrew(r.fight); goodHandcraft(r.fight); goodTurnWork(r.fight); goodHem(r.fight); goodStalls(r.fight); goodTrade(r.fight); goodBamboo(r.fight); goodBamboo(r.room?.out); goodSec(r.fight); goodWalls(r.fight); goodMoon(r); goodRoom(r); if (r.tour !== undefined && !goodTour(r)) return null; if (!HOLS[r.hol]) delete r.hol; if (r.gk) r.gk = Array.isArray(r.gk) ? r.gk.filter(k => GANGS[k]) : []; for (const e of r.fight?.foes || []) { if (e.tp && !(TELE[e.id] && isFinite(e.tp.t + e.tp.ax + e.tp.ay + e.tp.bx + e.tp.by + e.tp.d))) { e.tp = 0; e.down = 0; } if (e.mut && !MUTS[e.mut]) delete e.mut; if (e.guns && !(goodGuns(e.guns) && (!e.hero || CHARS[e.hero]))) { delete e.guns; delete e.hero; } }
    if (r.haunt && !goodPast(r.haunt)) delete r.haunt; if (r.sold && !goodGuns(r.sold)) delete r.sold; if (r.heir && !goodGuns([r.heir])) delete r.heir; if (!r.haunt) for (const w in r.omens) if (r.omens[w] === 'past') delete r.omens[w];
    const num = [r.wave, r.cash, r.kills, r.deaths, r.coins].every(n => typeof n === 'number' && isFinite(n) && n >= 0); goodSticks(r); goodLoot(r); goodBuddy(r); goodRares(r); goodFan(r); goodFrank(r); if (isHyde(r)) hydSort(r); else for (const w of r.weapons) delete w.hy; goodDish(r); goodSky(r); goodCry(r); goodEvo(r); goodSplits(r); goodPins(r); goodSnacks(r); goodNemRun(r); if (r.won && !(r.wave === LAST && plain(r) && !r.endless && !r.vil)) delete r.won; for (const k of ['hearts', 'spent']) if (!(r[k] >= 0 && isFinite(r[k]))) delete r[k];
    return num && (r.endless || r.wave <= LAST) && CHARS[r.char] && r.weapons.every(goodGunLv) && Object.keys(r.items).every(i => ITEMS[i]) && Object.entries(r.skills).every(([i, n]) => SKILLS[i] && [1, 2, 3].includes(n)) && r.talents.every(t => CHARS[r.char].tal[t])
      && r.offers.every(o => goods(o) && isFinite(o.price) && (!o.gun || goodGunLv(o))) && (!r.wave || r.offers.length) && goodRelics(r) && (r.pick !== 'skill' || r.choices?.length && r.choices.every(k => SKILLS[k])) ? r : null;
  } catch { return null; }
}
function takeRun(d) { if (!d || typeof d.t !== 'number' || d.t <= RUN.t) return false; RUN = { t: d.t, run: goodRun(d.run) }; return true; }

async function openCloud() { // không có kho thì vẫn chơi bình thường với bản lưu trong trình duyệt
  try {
    if (!window.claude?.use) return; const [db, user] = await Promise.all([window.claude.use('db'), window.claude.use('user')]); if (!db || !user) return; const id = await user.id(); if (!id) return;
    metaCell.open(db.doc(`data/users/${id}/save`), d => { const old = JSON.stringify(META); mergeMeta(d); checkSeen(); if (gymHeld) store.set({ meta: gymHeld.meta }); else if (JSON.stringify(META) !== old) { store.set({ meta: META }); refreshMeta(); } });
    runCell.open(db.doc(`data/users/${id}/run`), d => { if (takeRun(d)) { store.set({ run: RUN }); if (!$('start').hidden) drawStart(); } });
  } catch { }
}
const checkSeen = () => { for (const a of ACH) { const n = achTier(a); if (n > (META.seen[a.id] || 0)) META.seen[a.id] = n; } bookSeen(); }; // tiến trình vừa đọc vào: cái gì đạt rồi thì thôi báo, chỉ chờ nhận quà
function loadMeta() { const s = store.get(); mergeMeta(s.meta); for (const h in s.won || {}) if (CHARS[h]) { flag('hero', h); flag('boss', 'holy'); } checkSeen(); takeRun(s.run); }

/* ---------- mã lưu: chép tiến trình qua máy khác bằng một đoạn chữ ---------- */
// FL1 là bản nén, FL0 không nén (trình duyệt cũ). Năm ký tự cuối để kiểm: chép thiếu là biết ngay.
const zip = async (u, how) => new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(how)).arrayBuffer());
const codeSum = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return (h >>> 0).toString(36).padStart(7, '0').slice(-5); };
async function saveCode() {
  let u = new TextEncoder().encode(JSON.stringify(RUN.run ? { m: META, r: RUN } : { m: META })), v = 0; try { u = await zip(u, new CompressionStream('deflate-raw')); v = 1; } catch { }
  let b = ''; for (let i = 0; i < u.length; i += 4096) b += String.fromCharCode(...u.subarray(i, i + 4096)); const s = `FL${v}.${btoa(b).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')}`; return s + '.' + codeSum(s);
}
// Mã có thể do người lạ gửi: chỉ nhận số, đúng/sai và chữ thường, không nhận khoá lạ của JavaScript hay ký tự HTML.
function tidy(v, n = 0) {
  if (v === null || typeof v === 'boolean' || typeof v === 'number' && isFinite(v)) return v; if (n > 14) throw 0; const ok = s => { if (s.length > 80 || /[<>&"`\\]/.test(s)) throw 0; return s; };
  if (typeof v === 'string') return ok(v); if (Array.isArray(v)) return v.map(q => tidy(q, n + 1)); if (typeof v !== 'object') throw 0; const o = {}; for (const k of Object.keys(v)) if (!/^(__proto__|constructor|prototype)$/.test(k)) o[ok(k)] = tidy(v[k], n + 1); return o;
}
async function readCode(text) { // {m, r} nếu mã lành, null nếu hỏng
  const q = /FL([01])\.([\w-]+)\.([0-9a-z]{5})/.exec(text.slice(0, 6e5).replace(/\s+/g, '')); if (!q || codeSum(`FL${q[1]}.${q[2]}`) !== q[3]) return null;
  try { let u = Uint8Array.from(atob(q[2].replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)); if (q[1] === '1') u = await zip(u, new DecompressionStream('deflate-raw')); const o = tidy(JSON.parse(new TextDecoder().decode(u))); return o?.m && typeof o.m === 'object' ? { m: o.m, r: goodRun(o.r?.run) } : null; } catch { return null; }
}
const metaSum = () => [['coin', 'Coins', coins()], ['giong', 'Heroes', Object.keys(CHARS).filter(ownsHero).length], ['stamp', 'Maps', Object.keys(MAPS).filter(mapOpen).length], ['cup', 'Awards', ACH.filter(achDone).length]];
function tryMerge(m) { const was = META; META = JSON.parse(JSON.stringify(was)); try { mergeMeta(m); return metaSum(); } finally { META = was; } } // xem trước, chưa đổi gì
function loadCode(c, withRun) { mergeMeta(c.m); checkSeen(); saveMeta(); if (withRun && c.r) { RUN = { t: Date.now(), run: c.r }; store.set({ run: RUN }); runCell.later(); } }

// Passport (nằm trong Book): mỗi map một con tem, thắng Danger càng cao thì càng nhiều đầu lâu; mỗi tướng thắng được thì hiện hình. Đóng thêm dấu mới thì có xu.
const stampOf = id => Math.max(META.st.stamp?.[id] || 0, META.st.boss?.[MAPS[id].boss] ? 1 : 0), stampCount = () => Object.keys(MAPS).filter(stampOf).length, stampPay = (a, b) => { let n = 0; for (let i = a; i < b; i++) n += 25 + 15 * i; return n; };
function stampWin(r) { // gọi khi thắng một ván thường: trả về số xu của các dấu mới
  if (r.rush || isTale(r) || isTour(r) || r.stamped) return 0; const a = META.st.stamp?.[r.map] || 0, b = (r.danger || 0) + 1; if (b <= a) return 0; r.stamped = 1; (META.st.stamp ||= {})[r.map] = b; const n = stampPay(a, b); tally('earned', n); r.coins += n; return n;
}
const stampMark = n => `<span class="ink">${n > 1 ? ic('i_skull') + (n - 1) : ic('i_check')}</span>`;
function passHTML() {
  const won = META.st.hero || {}, gold = META.st.gold || {}, H = Object.keys(CHARS);
  return `<h2 class="bh">Stamps <small>${stampCount()}/${Object.keys(MAPS).length}</small></h2><section class="stamps">${Object.entries(MAPS).map(([id, m]) => { const n = stampOf(id); return `<div class="stamp ${n ? 'on' : ''}" role="img" aria-label="${m.name}: ${n > 1 ? `won at Danger ${n - 1}` : n ? 'won' : 'not won yet'}"><img src="${mapThumb(id)}" alt="">${n ? stampMark(n) : ''}<b>${m.name}</b></div>`; }).join('')}</section>${lootShelf()}
  <h2 class="bh">Winners <small>${H.filter(h => won[h]).length}/${H.length}</small></h2><section class="faces">${H.map(h => `<span class="${gold[h] ? 'gold' : won[h] ? 'on' : ''}" role="img" title="${CHARS[h].name}" aria-label="${CHARS[h].name}: ${gold[h] ? 'won at Danger 3 or more' : won[h] ? 'won' : 'no win yet'}">${img(h, 100)}</span>`).join('')}</section><h2 class="bh">Stats</h2>`;
}
ART.stamp = [['#8a5a34', 'M-12 -40Q-14 -52 0 -52Q14 -52 12 -40Q8 -24 14 -12H-14Q-8 -24 -12 -40Z', 6], ['#c88a4a', 'M-6 -44Q-6 -48 0 -48V-16H-8Q-3 -26 -6 -44Z', 0], ['#5a3a28', 'M-34 -12H34V10H-34Z', 6], ['#c8432e', 'M-34 10H34V22H-34Z', 5], ['#c8432e', 'M-40 36H40V44H-40Z', 0]];
