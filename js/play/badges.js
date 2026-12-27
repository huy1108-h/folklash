// Huy hiệu: chia thành tựu (ACH) ra kệ, thêm hạng đồng bạc vàng, thành tựu mới về các lối chơi lạ, và Pins (ghim tối đa ba huy hiệu lên tướng để lấy một sức mạnh nhỏ).
// Hạng: a.T là các nấc, nấc đầu chính là a. META.got[id] = đã nhận tới nấc mấy, META.seen[id] = đã báo tới nấc mấy; số chỉ tăng nên gộp hai máy vẫn đúng.
// File này nạp sau mọi chỗ ACH.push và trước ui.js. Phần vẽ nằm ở js/ui/book.js.

/* ---------- đếm: gọi từ game.js và ui.js ---------- */
const ARM = 90; // quái cách mình dưới chừng này (tính từ mép người) là đã lại gần
const plainish = r => !r.vil && !isTale(r) && !isStory(r) && !r.gym; // Daily Tale, Tall Tales, truyện và sân tập không tính
const heroLog = id => { const h = META.st.hs ||= {}; return h[id] ||= {}; }; // sổ riêng từng tướng: r ván, k quái, b wave xa nhất, w thắng, d Danger cao nhất đã thắng + 1
const logUp = (id, k, v) => { const h = heroLog(id); if (v > (h[k] || 0)) h[k] = v; }, logAdd = (id, k, n = 1) => { const h = heroLog(id); h[k] = (h[k] || 0) + n; };
function badgeKill(e, o) { // vũ khí nào hạ, và mỗi giây hạ được mấy con
  const r = G.run, s = META.st; if (r.vil) return; logAdd(r.char, 'k'); if (o.w) { const g = s.gk ||= {}; g[o.w] = (g[o.w] || 0) + 1; } else if (!o.pal) tally('passive');
  if (o.hot) tally('sixth'); if (W.k.rage && W.p.hp < W.s.hp / 2) tally('grudge'); const L = W.kt ||= []; L.push(W.time); while (L[0] < W.time - 1) L.shift(); if (L.length > 9) peak('bulk', L.length);
}
function badgeBoss(e) { // vừa hạ một trùm
  const r = G.run; if (!plainish(r)) return; const d = (r.danger || 0) + 1, b = META.st.bd ||= {}; if (!r.rush && d > (b[e.id] || 0)) b[e.id] = d; if (!W.hits) flag('bc', e.id); if (W.p.hp >= W.s.hp) peak('fullhp', 1); if (plainRun(r)) peak('blink', Math.max(1, Math.round(1e3 - W.time)));
}
function badgeWave(r) { // vừa qua một wave và còn đi tiếp
  if (!plainish(r)) return; logUp(r.char, 'b', r.rush ? 0 : r.wave + 1); if (r.pet && PETS[r.pet]) (META.st.pw ||= {})[r.pet] = (META.st.pw[r.pet] || 0) + 1; if (W.k.grow) tally('grown'); if (r.wave < 2) return;
  if (!W.hits) tally('cleanN'); if (W.p.hp <= 5) tally('threadN'); if (!W.near) tally('space'); if (!W.idle) tally('ants');
}
function badgeWin(r) { // thắng một ván thường
  logAdd(r.char, 'w'); logUp(r.char, 'd', (r.danger || 0) + 1); if (!plainRun(r)) return; const L = r.weapons, n = Object.values(r.items).reduce((a, b) => a + b, 0), sets = new Set(arms(r).flatMap(w => setsOf(w.id)));
  if (r.danger >= 3 && !r.endless && !r.vil) datedQuestTick('questDangerWin', 1);
  if (!r.hearts) peak('noheart', 1); if (!r.ulted) peak('mutewin', 1); peak('light', n ? n <= 2 ? 2 : n <= 5 ? 1 : 0 : 3); if (L.length >= 3 && L.every(w => w.id === L[0].id)) peak('pony', 1); if (sets.size >= 4) peak('mixset', 1); if (r.pins?.length === PIN_MAX) peak('pinwin', 1);
}
function badgeRest() { if (W.road > 99) { tally('metres', Math.floor(W.road / 100)); W.road %= 100; } if (W.smack) peak('smack', Math.floor(W.smack)); } // hết trận: cộng đường đã đi, cú đánh mạnh nhất
const spend = (r, n) => { r.spent = (r.spent || 0) + n; peak('spree', Math.floor(r.spent)); };
function badgeShop(r) { // túi đồ đang có gì: món nào từng cầm thì ghi vào sổ
  const s = META.st, it = s.it ||= {}, gl = s.gl ||= {}; for (const k in r.items) if (!it[k]) it[k] = 1; const wr = s.wr ||= {}; for (const w of arms(r)) { if (isMythWeapon(w)) { flag('myth', w.q); gl[w.id] ||= 1; } else if (w.lv > (gl[w.id] || 0)) gl[w.id] = w.lv; if (w.ra > (wr[w.id] || 0)) wr[w.id] = w.ra; } peak('four', arms(r).filter(w => w.lv >= 4).length);
}
function gunsSeen() { // vũ khí đã từng dùng; ván cũ trước khi có sổ này thì suy từ món đầu tay và món đã ghép
  const s = META.st, L = new Set([...Object.keys(s.gk || {}), ...Object.keys(s.gl || {}), ...Object.keys(s.fuse || {})]); for (const h in STARTERS) if (heroWaves(h)) L.add(STARTERS[h][0]); return [...L].filter(k => WEAPONS[k]);
}

/* ---------- sổ quái có cấp ---------- */
// Hạ đủ số thì biết điểm yếu, rồi đọc được chuyện, rồi thẻ hoá vàng. Trùm, tinh anh và con hiếm thì cần ít hơn.
const RARE = new Set(['toad', 'vip']), foeSteps = id => { const f = FOES[id]; return id === 'editor' ? [1, 3, 8] : f.boss ? [1, 5, 15] : f.champ ? [3, 10, 30] : RARE.has(id) ? [3, 15, 50] : f.tale ? [5, 30, 100] : [10, 100, 1000]; };
const foeLv = id => { const n = slain(id); return foeSteps(id).filter(k => n >= k).length; };

/* ---------- thành tựu mới ---------- */
const NATIVES = Object.values(CASTS).flatMap(C => [...C.men.map(q => q[0]), C.big]).filter(k => !k.endsWith('0')), overLv = n => PAGES.filter(k => foeLv(k) >= n).length;
const hero = (id, name, s, ic, need, k) => ({ id, name, s, ic, need, val: q => q[k || id], coin: 40 });
ACH.push(
  { id: 'teu', name: 'Cut the Strings', s: 'Beat Teu Much', ic: 'teu', need: 1, val: s => s.boss?.teu, coin: 300 },
  { id: 'turt', name: 'Slow and Steady Loses', s: 'Beat Turtle Eclipse', ic: 'kimquy', need: 1, val: s => s.boss?.kimquy, coin: 320 },
  { id: 'crunch', name: 'Crunch Time', s: 'Let the turning walls crush 20 monsters', ic: 'rubble', need: 20, val: s => s.crunch, coin: 40 },
  { id: 'fort', name: 'Hold the Fort', s: 'Beat 8 monsters with one load of the great crossbow', ic: 'bowp', need: 1, val: s => s.fort, coin: 60 },
  { id: 'blink', name: 'Blink and You’ll Miss It', s: 'Beat a boss in 30 seconds', ic: 'b_eye', need: 1, val: s => s.blink >= 970 ? 1 : 0, coin: 40 },
  { id: 'fullhp', name: 'Picture of Health', s: 'Beat a boss at full HP', ic: 'b_apple', need: 1, val: s => s.fullhp, coin: 80 },
  { id: 'photo', name: 'Photo Finish', s: 'Go down together with a boss and still win', ic: 'b_photo', need: 1, val: s => s.photo, coin: 60 },
  hero('grown', 'Growth Spurt', 'Grow 30 times as Sprout', 'tre', 30), hero('reborn', 'Third Time’s the Charm', 'Come back to life 10 times as Rebloom', 'ev_petal', 10),
  hero('chilled', 'Captive Audience', 'Freeze 300 enemies with a song as Strumjack', 'dan', 300), hero('iaido', 'Worth the Wait', 'Land 100 Quick Draws as Stillblade', 'katana', 100),
  hero('grudge', 'Anger Mismanagement', 'Defeat 200 enemies below half HP as Grudgebeard', 'k_frenzy', 200), hero('sixth', 'Sixth Sense', 'Defeat 150 enemies with the sixth shot as Sixshot', 'sung', 150),
  hero('scarabs', 'Bug Report', 'Hatch 400 scarabs as Swarmhotep', 'bohung', 400), hero('cloned', 'Copy That', 'Summon 100 clones as Mobkey', 'gay', 100),
  hero('rammed', 'Hit and Run', 'Run over 300 enemies as Luchadoom', 'matna', 300), hero('arrows', 'Tax Refund', 'Fire 200 golden arrows as Robbin’ Hood', 'ten', 200),
  hero('stoned', 'Taken for Granite', 'Turn 200 enemies to stone as Gorgonna', 'gaze', 200), hero('bites', 'Fang Club', 'Drink from 150 enemies as Count Snackula', 'k_vamp', 150),
  hero('fetched', 'Rat Pack', 'Have your rats fetch 200 gems as Paid Piper', 'rat', 200), hero('brews', 'Potion Commotion', 'Throw 150 brews as Baba Yoga', 'brew', 150),
  hero('looped', 'Loophole', 'Close 60 loops of silk as Spin Doctor', 'web', 60, 'loops'),
  { id: 'tool', name: 'Weapon of Choice', s: 'Defeat 500 enemies with one kind of weapon', ic: 'riu', need: 500, val: s => Math.max(0, ...Object.values(s.gk || {})), coin: 40 },
  { id: 'cook', name: 'Too Many Cooks', s: 'Cook 3 dishes', ic: 'i_pot', need: 3, val: s => s.cooked, coin: 30 }, { id: 'menu', name: 'À la Carte', s: 'Cook 5 different dishes', ic: 'd_potluck', need: 5, val: s => Object.keys(s.dish || {}).filter(k => DISH[k]).length, coin: 50 },
  { id: 'arsenal', name: 'Full Arsenal', s: 'Try 15 different weapons', ic: 'no', need: 15, val: () => gunsSeen().length, coin: 40 },
  { id: 'four', name: 'Level-Headed', s: 'Hold 2 level 4 weapons at once', ic: 'i_up', need: 2, val: s => s.four, coin: 50 },
  { id: 'mixset', name: 'Balanced Diet', s: 'Win a run holding all 4 kinds of weapons', ic: 's_phep', need: 1, val: s => s.mixset, coin: 60 },
  { id: 'atlas', name: 'All Over the Map', s: 'Win on 4 different maps', ic: 'stamp', need: 4, val: () => stampCount(), coin: 80 },
  { id: 'native', name: 'When in Rome', s: 'Defeat 300 monsters that live on only one map', ic: 'wolf', need: 300, val: s => NATIVES.reduce((n, k) => n + (s.foes?.[k] || 0), 0), coin: 40 },
  { id: 'skulls', name: 'Danger Tourism', s: 'Win on 2 maps at Danger 3', ic: 'i_skull', need: 2, val: () => Object.keys(MAPS).filter(m => stampOf(m) >= 4).length, coin: 100 },
  { id: 'pages', name: 'Cover to Cover', s: 'Finish 1 page of the Book', ic: 'obook', need: 1, val: () => Object.keys(BOOK).filter(k => pageRate(k) >= 1).length, coin: 80 },
  { id: 'notes', name: 'Field Notes', s: 'Learn the weakness of 10 monsters', ic: 'b_lens', need: 10, val: () => overLv(1), coin: 40 },
  { id: 'goldc', name: 'Know Thy Enemy', s: 'Turn 3 monster cards gold', ic: 'cuongthi', need: 3, val: () => overLv(3), coin: 60 },
  { id: 'kitchen', name: 'Kitchen Sink', s: 'Use 15 different items', ic: 'pho', need: 15, val: s => Object.keys(s.it || {}).filter(k => ITEMS[k]).length, coin: 40 },
  { id: 'pinwin', name: 'Pin It to Win It', s: 'Win a run with 3 pins on', ic: 'b_pin', need: 1, val: s => s.pinwin, coin: 60 },
  { id: 'medals', name: 'Medal Detector', s: 'Earn 5 gold badges', ic: 'b_medal', need: 5, val: () => ACH.filter(a => a.id !== 'medals' && metalOf(a, achTier(a)) === 3).length, coin: 80 },
  { id: 'space', name: 'Social Distancing', s: 'Clear wave 3 or later without a monster coming close', ic: 'b_space', need: 1, val: s => s.space, coin: 40 },
  { id: 'ants', name: 'Ants in Your Pants', s: 'Clear wave 3 or later without standing still', ic: 'b_ant', need: 1, val: s => s.ants, coin: 30 },
  { id: 'bulk', name: 'Bulk Discount', s: 'Defeat 10 enemies within a second', ic: 'b_box', need: 10, val: s => s.bulk, coin: 30 },
  { id: 'smack', name: 'One-Hit Wonder', s: 'Deal 500 damage with a single hit', ic: 'gang', need: 500, val: s => s.smack, coin: 40 },
  { id: 'noheart', name: 'No Heart Feelings', s: 'Win a run without picking up a heart', ic: 'b_heart', need: 1, val: s => s.noheart, coin: 100 },
  { id: 'light', name: 'Packing Light', s: 'Win a run with 5 items or fewer', ic: 'b_bag', need: 1, val: s => s.light >= 1 ? 1 : 0, coin: 60 },
  { id: 'pony', name: 'One-Trick Pony', s: 'Win a run holding 3 or more of the same weapon and nothing else', ic: 'ev_horse', need: 1, val: s => s.pony, coin: 120 },
  { id: 'mutewin', name: 'Strong, Silent Type', s: 'Win a run without using your ultimate', ic: 'b_zip', need: 1, val: s => s.mutewin, coin: 80 },
  { id: 'metres', name: 'Step Counter', s: 'Walk 5 km', ic: 'b_feet', need: 5, val: s => (s.metres || 0) / 1e3, coin: 30 },
  { id: 'spree', name: 'Retail Therapy', s: 'Spend 150 gems in one visit to the shop', ic: 'b_shop', need: 150, val: s => s.spree, coin: 30 },
  { id: 'rerolls', name: 'What Else You Got?', s: 'Ask for new offers 30 times', ic: 'i_dice', need: 30, val: s => s.rerolls, coin: 30 },
  { id: 'sold', name: 'Garage Sale', s: 'Sell 15 weapons', ic: 'b_tag', need: 15, val: s => s.sold, coin: 30 },
  { id: 'dodged', name: 'Dodge This', s: 'Dodge or block 20 hits', ic: 'k_dodge', need: 20, val: s => s.dodged, coin: 40 },
  { id: 'passive', name: 'Passive Aggressive', s: 'Defeat 200 enemies with anything but a weapon hit', ic: 'canoc', need: 200, val: s => s.passive, coin: 40 },
  { id: 'fable', name: 'Periodic Fable', s: 'Trigger 9 different reactions', ic: 'wire', need: 9, val: s => cnt(s.react), coin: 60 },
  { id: 'cmass', name: 'Critical Acclaim', s: 'Set off 5 Critical Masses', ic: 'x_mass', need: 5, val: () => rxN('mass'), coin: 40 },
  { id: 'rx3', name: 'Overreacting', s: 'Take 1 reaction to level 3', ic: 'x_acid', need: 1, val: () => Object.keys(RXALL).filter(k => rxRank(k) > 2).length, coin: 50 },
  { id: 'rare', name: 'Stuff of Legend', s: 'Hold 1 Legend weapon', ic: 'q_boss', need: 1, val: s => Object.values(s.wr || {}).filter(n => n > 1).length, coin: 40 },
  { id: 'myth', name: 'Mythconception', s: 'Hold a Myth weapon', ic: 'my_banhmi', need: 1, val: s => mythsSeen().length, coin: 80 },
  { id: 'holo', name: 'Holo There', s: 'Find 1 holo sticker', ic: 'st_gold3', need: 1, val: s => foundTier(2), coin: 40 },
  { id: 'typo', name: 'Typo Negative', s: 'Find 1 misprinted sticker', ic: 'st_bogo4', need: 1, val: s => foundTier(3), coin: 60 },
  { id: 'legsuit', name: 'Legends of the Full', s: 'Wear a full armor set with every piece Legend or better', ic: 'gold_top', need: 1, val: s => cnt(s.legsuit), coin: 100 },
  { id: 'rank2', name: 'Household Name', s: 'Take 1 hero to Legend rank', ic: 'crown', need: 1, val: () => Object.keys(CHARS).filter(h => heroRank(h) > 1).length, coin: 40 },
  { id: 'rank3', name: 'Larger Than Life', s: 'Take 1 hero to Myth rank', ic: 'my_katana', need: 1, val: () => Object.keys(CHARS).filter(h => heroRank(h) > 2).length, coin: 120 },
);

/* ---------- hạng bạc và vàng: [cần, câu chữ, cách đếm]; bỏ trống câu chữ thì lấy câu của hạng đồng rồi thay con số ---------- */
const BOSS_OF = { fox: 'holy', giant: 'jotun', judge: 'anubis', slay: 'dragon', tide: 'tide', quetz: 'quetz', ifrit: 'ifrit', kosch: 'kosch', croc: 'croc', gasha: 'gasha', queen: 'queen', teu: 'teu', turt: 'kimquy' };
const two = (a, b) => [[a], [b]], RANKS = {
  kill2: two(25e3, 1e5), bull: two(40, 200), toad: two(40, 120), met: two(16, 19), riddle: two(10, 25), chem: two(300, 1500), mut: two(300, 1200), boats: two(150, 500), promo: two(100, 300), gates: two(150, 500), all: two(16, 30), deep2: two(35, 50),
  bloom: two(100, 300), undo: two(120, 400), beats: two(800, 2500), tales: two(200, 600), dares: two(75, 200), naps: two(200, 600), rolls: two(1000, 3000), lies: two(150, 500), slides: two(200, 600), rides: two(500, 1500), gilds: two(1000, 3000), sewn: two(50, 200), broke: two(1000, 5000), swaps: two(250, 1000), charm: two(500, 1500),
  daily: two(10, 30), ult: two(500, 2000), relic: two(16, 20), shrines: two(100, 300), jars: two(300, 1200), streak: two(200, 350), lips: two(14, 20), doors: two(9, 13), moon: two(5, 8), quest: two(50, 150), wanted: two(40, 120), ghosts: two(10, 25), refunds: two(20, 60), jobs: two(40, 120), helped: two(40, 100), split2: two(12, 24), hol2: two(5, 8), tour5: two(12, 30), crowd: two(30, 80),
  grown: two(150, 500), reborn: two(50, 150), chilled: two(1500, 5000), iaido: two(500, 1500), grudge: two(1000, 3000), sixth: two(800, 2500), scarabs: two(2000, 6000), cloned: two(500, 1500), rammed: two(1500, 5000), arrows: two(1000, 3000), stoned: two(1000, 3000), bites: two(800, 2500), fetched: two(1000, 3000), brews: two(800, 2500), looped: two(300, 900),
  camp: two(24, 30), taped: two(10, 40), cryk: [[4, 'Catch 4 different cryptids'], [8, 'Catch all 8 cryptids']], cryb: two(20, 60), tri: [[2, 'Make 2 different three-way fusions'], [4, 'Make all 4 three-way fusions']], tool: two(2500, 1e4), arsenal: two(35, 54), cook: two(20, 80), menu: two(11, 17), four: two(4, 6), atlas: two(8, 13), crunch: two(120, 500), bolts: two(150, 600), pots: two(20, 60), native: two(1500, 6000), skulls: two(6, 13), notes: two(30, 58), goldc: two(15, 40), kitchen: two(35, 55), medals: two(25, 60), bulk: two(20, 35), smack: two(2000, 8000), metres: two(21, 42), spree: two(400, 1000), rerolls: two(150, 500), sold: two(75, 250), dodged: two(100, 300), passive: two(1500, 6000),
  fable: [[12, 'Trigger 12 different reactions'], [16, 'Trigger every reaction']], cmass: two(50, 250), rx3: [[5, 'Take 5 reactions to level 3'], [12, 'Take 12 reactions to level 3']],
  rare: [[10, 'Hold 10 different weapons at Legend or better'], [25, 'Hold 25 different weapons at Legend or better']], myth: [[4, 'Hold 4 different Myth weapons'], [12, 'Hold all 12 Myth weapons']], holo: [[4, 'Find 4 holo stickers'], [12, 'Find all 12 holo stickers']], typo: [[4, 'Find 4 misprinted stickers'], [12, 'Find all 12 misprinted stickers']], legsuit: [[3, 'Do it with 3 different sets'], [10, 'Do it with all 10 sets']], rank2: [[5, 'Take 5 heroes to Legend rank'], [15, 'Take 15 heroes to Legend rank']], rank3: [[3, 'Take 3 heroes to Myth rank'], [10, 'Take 10 heroes to Myth rank']],
  pages: [[5, 'Finish 5 pages of the Book'], [12, 'Finish every page of the Book']], nem1: [[5, 'Beat 5 nemeses'], [20, 'Beat 20 nemeses']], friend: [[8, 'Unlock 8 new heroes'], [20, 'Unlock every hero']], pet: [[4, 'Adopt 4 pets'], [10, 'Adopt every pet']], drip: [[5, 'Unlock 5 golden outfits'], [15, 'Unlock 15 golden outfits']], gang1: [[30, 'Break up 30 monster gangs'], [120, 'Break up 120 monster gangs']],
  clean: [[10, 'Clear 10 waves without a scratch, wave 3 or later', s => s.cleanN], [40, 'Clear 40 waves without a scratch, wave 3 or later', s => s.cleanN]], thread: [[5, 'Clear 5 waves with 5 HP or less, wave 3 or later', s => s.threadN], [15, 'Clear 15 waves with 5 HP or less, wave 3 or later', s => s.threadN]],
  space: [[5, 'Clear 5 waves without a monster coming close'], [20, 'Clear 20 waves without a monster coming close']], ants: [[15, 'Clear 15 waves without standing still'], [50, 'Clear 50 waves without standing still']],
  blink: [[1, 'Beat a boss in 15 seconds', s => s.blink >= 985 ? 1 : 0], [1, 'Beat a boss in 8 seconds', s => s.blink >= 992 ? 1 : 0]], light: [[1, 'Win a run with 2 items or fewer', s => s.light >= 2 ? 1 : 0], [1, 'Win a run without a single item', s => s.light >= 3 ? 1 : 0]],
};
for (const a of ACH) { const b = BOSS_OF[a.id]; if (b) RANKS[a.id] = [[1, a.s + ' on Danger 3 or higher', s => s.bd?.[b] >= 4 ? 1 : 0], [1, a.s + ' without taking a hit', s => s.bc?.[b] ? 1 : 0]]; }
const upPay = (c, i) => Math.round(Math.min([100, 150][i], c * [.8, 1.2][i]) / 10) * 10; // quà hạng trên không to hơn bao nhiêu: phần đáng giá là cái ghim
for (const a of ACH) a.T = [a, ...(RANKS[a.id] || []).map(([need, s, val], i) => ({ need, s: s || a.s.replace(/\d[\d,]*/, need.toLocaleString('en-US')), val: val || a.val, coin: upPay(a.coin, i) }))];
// Huy hiệu một nấc thì chất liệu theo độ khó (tính bằng số xu), để ghim cũng có mạnh có yếu
const METALS = ['', 'bronze', 'silver', 'gold'], metalOf = (a, n) => !n ? 0 : a.T.length > 1 ? n : a.coin <= 50 ? 1 : a.coin <= 120 ? 2 : 3;

/* ---------- sức mạnh của ghim ---------- */
// st: cộng thẳng vào chỉ số, k: một điểm bằng bao nhiêu. Không có st thì có chỗ gọi riêng (pinV).
const pow = (ic, v, s, st, k = .01) => ({ ic, v, s, st, k }), POWERS = {
  dmg: pow('i_dmg', [2, 3, 4], v => `+${v}% damage`, 'dmg'), as: pow('i_as', [2, 3, 4], v => `+${v}% attack speed`, 'as'), hp: pow('timmau', [3, 5, 7], v => `+${v} max HP`, 'hp', 1), armor: pow('i_armor', [.4, .7, 1], v => `+${v} armor`, 'armor', 1), spd: pow('hia', [2, 3, 4], v => `+${v}% move speed`, 'spd'),
  crit: pow('i_crit', [2, 3, 4], v => `+${v}% crit chance`, 'crit'), critD: pow('mong', [8, 12, 16], v => `+${v}% crit damage`, 'critD'), regen: pow('i_regen', [.05, .1, .15], v => `+${v} HP per second`, 'regen', 1), pick: pow('namcham', [12, 18, 25], v => `+${v}% pickup range`, 'pick'), cash: pow('ngoc', [3, 5, 7], v => `+${v}% gems`, 'cash'),
  range: pow('i_range', [3, 5, 7], v => `+${v}% range`, 'range'), burn: pow('hoama', [3, 4, 6], v => `+${v}% chance to burn`, 'burn'), poison: pow('e_poison', [3, 4, 6], v => `+${v}% chance to poison`, 'poison'), stun: pow('e_stun', [1, 2, 3], v => `+${v}% chance to stun`, 'stun'), low: pow('daruma', [5, 8, 12], v => `+${v}% damage below half HP`, 'low'),
  shove: pow('sumo', [10, 15, 20], v => `Push enemies ${v}% further`, 'shove'), slowmo: pow('popcorn', [3, 5, 7], v => `Enemy shots fly ${v}% slower`, 'slowmo'), rx: pow('beaker', [10, 15, 20], v => `Reactions hit ${v}% harder`, 'rx'), potter: pow('banxoay', [10, 15, 20], v => `Jars show up ${v}% more often`, 'potter'), star: pow('denroi', [5, 8, 12], v => `Ultimate charges ${v}% faster`, 'star'),
  boss: pow('i_skull', [4, 6, 9], v => `+${v}% damage to bosses and champions`), juice: pow('crown', [8, 12, 16], v => `Start every wave with ${v}% more ultimate`), soft: pow('pillow', [30, 45, 60], v => `The first hit of every wave hurts ${v}% less`), mend: pow('k_medic', [1, 2, 3], v => `Heal ${v} HP after every wave`, '', 1), deal: pow('i_dice', [1, 2, 3], v => `New offers cost ${v} gem${v === 1 ? '' : 's'} less`, '', 1),
};
// Mỗi kệ một hàng: tên huy hiệu rồi sức mạnh. Thứ tự ở đây cũng là thứ tự trên kệ.
const SHELVES = {
  boss: ['Bosses', 'holy', 'fox burn giant armor judge crit slay boss tide shove quetz spd ifrit deal kosch hp croc critD gasha soft queen cash teu slowmo turt armor editor boss rush juice plus mend enc1 juice enc12 star loot dmg blink boss fullhp hp photo soft'],
  hero: ['Heroes', 'giong', 'friend pick trio hp all dmg drip cash grown hp reborn mend chilled slowmo iaido critD grudge low sixth crit scarabs poison cloned star rammed shove arrows range stoned stun bites regen fetched pick brews poison looped stun rank2 dmg rank3 critD bloom regen undo soft beats as tales star naps regen rolls shove lies range slides armor rides spd nosale deal sewn hp broke deal swaps as bamboosweep range hemseven as gilds cash charm slowmo evo1 dmg evo8 as moon as'],
  gun: ['Gear', 'katana', 'forge dmg fuse1 dmg fuse7 rx tri critD taped as set as four critD tool dmg arsenal range mixset rx split1 crit split2 critD skill star chem burn react rx fable star cmass boss rx3 rx album pick stk6 crit suit armor suitw armor suits soft rare crit myth dmg holo star typo juice legsuit armor'],
  map: ['Maps', 'stamp', 'atlas range skulls boss native poison boats spd promo crit gates spd ducks regen crunch stun fort critD doors range shrines mend jars potter jobs cash jobk pick wanted boss crowd deal'],
  mode: ['Modes', 'cal', 'd3 armor d5 dmg deep1 hp deep2 as daily deal tall critD tall2 as story regen story2 star flip burn flip2 stun tour hp tour5 spd hol cash hol2 potter dares juice quest deal'],
  col: ['Collection', 'book', 'pages rx notes slowmo goldc boss zoo dmg kitchen mend cook mend menu dmg relic star met deal helped mend duos hp hands pick acts juice pet pick camp hp lips slowmo medals dmg pinwin juice cryk slowmo cryb deal'],
  odd: ['Odd feats', 'b_ant', 'step spd warm hp kill1 dmg kill2 as streak as ult star clean soft thread low iron low space slowmo ants spd bulk rx smack critD noheart regen light spd pony crit mutewin armor bull boss mut poison gang1 shove gang5 range toad cash riddle crit rich cash curse critD ghosts soft nem1 boss nemceo dmg refunds deal metres spd spree cash rerolls deal sold cash dodged soft passive burn wxall armor bolts burn pots cash'],
};
const achOf = {}; for (const a of ACH) achOf[a.id] = a;
for (const k in SHELVES) { const L = SHELVES[k][2].split(' '); SHELVES[k][2] = []; for (let i = 0; i < L.length; i += 2) { const a = achOf[L[i]]; a.shelf = k; a.pw = L[i + 1]; SHELVES[k][2].push(a); } }

/* ---------- ghim ---------- */
const PIN_MAX = 3, gotMetal = a => metalOf(a, Math.min(META.got[a.id] || 0, a.T.length)), powText = (a, m) => POWERS[a.pw].s(POWERS[a.pw].v[m - 1]);
const pinList = () => { const seen = new Set(); return (Array.isArray(store.get().pins) ? store.get().pins : []).filter(id => { const a = achOf[id]; if (!a || !gotMetal(a) || seen.has(a.pw)) return false; seen.add(a.pw); return true; }).slice(0, PIN_MAX); };
const pinsNow = () => pinList().map(id => [id, gotMetal(achOf[id])]); // chép vào ván lúc bắt đầu, đổi ghim giữa chừng không ảnh hưởng ván đang chơi
const goodPins = r => { if (r.pins === undefined) return; const seen = new Set(); r.pins = Array.isArray(r.pins) ? r.pins.filter(q => Array.isArray(q) && achOf[q[0]] && [1, 2, 3].includes(q[1]) && !seen.has(achOf[q[0]].pw) && seen.add(achOf[q[0]].pw)).slice(0, PIN_MAX) : []; };
const pinV = (r, k) => { const q = r.pins?.find(q => achOf[q[0]].pw === k); return q ? POWERS[k].v[q[1] - 1] * POWERS[k].k : 0; };
const pinAdd = (run, add) => { for (const [id, m] of run.pins || []) { const p = POWERS[achOf[id].pw]; if (p.st) add({ [p.st]: p.v[m - 1] * p.k }); } };
const pinMend = r => { const v = pinV(r, 'mend'); if (v && !r.items.c_crown) r.hp = Math.min(r.max, r.hp + Math.round(v)); };
const pinKit = r => ({ boss: 1 + pinV(r, 'boss'), soft: 1 - pinV(r, 'soft'), juice: pinV(r, 'juice') }); // đọc một lần khi vào trận
function setPin(id, out) { // gỡ nếu đang ghim; trùng sức mạnh thì thay đúng cái đó; hết chỗ thì phải nói rõ thay cái nào (out)
  const a = achOf[id], L = pinList(), i = L.indexOf(id); if (!a || !gotMetal(a)) return false; if (i >= 0) L.splice(i, 1); else { const j = L.findIndex(k => achOf[k].pw === a.pw), o = out ? L.indexOf(out) : -1; if (j >= 0) L[j] = id; else if (L.length < PIN_MAX) L.push(id); else if (o >= 0) L[o] = id; else return false; }
  store.set({ pins: L }); return true;
}

/* ---------- hình mới ---------- */
Object.assign(ART, {
  b_pin: [['#8fa0b4', 'M-4 10L4 10L1 46L-1 46Z', 5], ['#e0402e', 'M-20 -44H20L15 -32L18 -8Q34 -2 34 12H-34Q-34 -2 -18 -8L-15 -32Z', 7], ['#ff8a6e', 'M-12 -38H-2L-4 -8H-14Z', 0]],
  b_medal: [['#2f86d8', 'M-26 -46H-6L6 -8H-10ZM26 -46H6L-6 -8H10Z', 6], ['#ffc83d', el(0, 16, 29), 7], ['#ffe9a0', el(-3, 12, 20), 0], ['#c8862a', 'M0 -4L6 10L20 11L9 20L13 34L0 26L-13 34L-9 20L-20 11L-6 10Z', 0]],
  b_space: [['#5fb8ff', el(-31, -14, 11), 5], ['#5fb8ff', 'M-44 34V14Q-44 2 -31 2Q-18 2 -18 14V34Z', 5], ['#7ad05a', el(31, -14, 11), 5], ['#7ad05a', 'M18 34V14Q18 2 31 2Q44 2 44 14V34Z', 5], ['#ffd23f', 'M-13 -30L-4 -40V-34H4V-40L13 -30L4 -20V-26H-4V-20Z', 4]],
  b_ant: [[N, 'M-14 6L-30 -8M-14 12L-32 14M-12 18L-26 34M14 6L30 -8M14 12L32 14M12 18L26 34M-6 -32L-18 -46M6 -32L18 -46', 6, INK], ['#c8432e', el(0, 27, 18, 17), 6], ['#e0603e', el(0, 3, 12, 12), 6], ['#c8432e', el(0, -22, 15, 14), 6], ['#fff3da', el(-6, -23, 4.5), 0], ['#fff3da', el(6, -23, 4.5), 0], [INK, el(-5, -22, 2), 0], [INK, el(5, -22, 2), 0], ['#ff9a7a', el(-6, 21, 5, 4), 0]],
  b_eye: [['#fff8ea', 'M-46 0Q-24 -32 0 -32Q24 -32 46 0Q24 32 0 32Q-24 32 -46 0Z', 7], ['#3fa0e0', el(0, 0, 20), 4], [INK, el(0, 0, 9), 0], ['#ffffff', el(-7, -8, 5), 0], ['#ffd23f', 'M22 -46L6 -22H18L10 -6L38 -30H26L34 -46Z', 5]],
  b_box: [['#c8904a', 'M-40 -14H40V42H-40Z', 7], ['#e8b870', 'M-46 -30H46V-12H-46Z', 6], ['#fff3da', 'M-7 -30H7V8L0 2L-7 8Z', 0], ['#e0402e', 'M12 14H36V34H12Z', 4], ['#fff3da', 'M16 18H20V30H16ZM24 18H33V30H24Z', 0]],
  b_heart: [['#8a8494', 'M-4 -22C-14 -44 -46 -38 -44 -10C-42 12 -18 30 -2 42L-8 22L4 8L-10 -4Z', 7], ['#a8a2b4', 'M6 -26C18 -44 48 -36 44 -8C42 14 20 30 6 42L2 24L14 8L0 -6Z', 7], ['#d0ccd8', 'M-32 -20C-28 -30 -18 -30 -14 -26C-24 -24 -28 -16 -28 -8Z', 0]],
  b_bag: [[N, 'M-16 -26V-40H16V-26', 7, '#6a4428'], ['#5fa84a', rr(-34, -28, 68, 70, 14), 7], ['#8fd070', rr(-24, -20, 48, 18, 6), 0], ['#3f7a34', rr(-22, 8, 44, 24, 5), 4], ['#ffd23f', rr(-6, 2, 12, 12, 3), 4]],
  b_photo: [['#fff8ea', 'M-40 -44L34 -46L40 42L-34 46Z', 7], ['#5fb8ff', 'M-31 -35L27 -37L30 16L-28 18Z', 0], ['#ffb86a', el(-12, -8, 11), 4], ['#8a6ad0', el(13, -9, 11), 4], [INK, 'M-17 -10H-14V-7H-17ZM-10 -10H-7V-7H-10ZM8 -11H11V-8H8ZM15 -11H18V-8H15Z', 0], ['#4a9a4a', 'M-28 18L-28 6Q0 0 30 4L30 16Z', 0]],
  b_shop: [[N, 'M-16 -14V-28Q-16 -44 0 -44Q16 -44 16 -28V-14', 6, '#8a2a4a'], ['#ff7ab0', 'M-36 -18H36L42 44H-42Z', 7], ['#ffb8d4', 'M-30 -10H-16L-20 38H-35Z', 0], ['#fff3da', 'M0 -4L6 9L20 10L9 19L13 33L0 25L-13 33L-9 19L-20 10L-6 9Z', 4]],
  b_tag: [['#ffc83d', 'M-44 -8L-6 -44H40V2L2 40Z', 7], ['#fff3da', el(24, -28, 7), 5], ['#a3240f', 'M-22 -8L-14 -16L12 10L4 18ZM-8 -22L0 -30L26 -4L18 4Z', 0]],
  b_feet: [['#c8864a', 'M-34 -4C-40 -30 -28 -46 -18 -44C-6 -42 -8 -22 -10 -4ZM-32 4H-10C-8 18 -14 24 -21 24C-29 24 -34 16 -32 4Z', 6], ['#8a5a34', 'M10 16C8 -10 14 -28 26 -26C38 -24 38 -4 34 16ZM10 24H34C36 38 30 46 22 46C14 46 8 38 10 24Z', 6]],
  b_zip: [['#ffcf5a', el(0, 0, 43), 7], [INK, 'M-20 -18H-9V-4H-20ZM9 -18H20V-4H9Z', 0], ['#c8ccd8', rr(-28, 10, 56, 14, 4), 5], [INK, 'M-20 10H-16V24H-20ZM-9 10H-5V24H-9ZM2 10H6V24H2ZM13 10H17V24H13Z', 0], ['#e0402e', rr(20, 12, 10, 22, 3), 4]],
  b_apple: [['#6a4428', 'M-3 -26Q-2 -40 8 -46L13 -41Q5 -36 4 -24Z', 4], ['#5fb84a', 'M8 -30Q18 -46 36 -40Q30 -24 10 -26Z', 5], ['#e0402e', 'M0 -22Q-14 -32 -28 -24Q-44 -12 -36 14Q-26 44 -8 42Q0 38 8 42Q26 44 36 14Q44 -12 28 -24Q14 -32 0 -22Z', 7], ['#ff9a8a', 'M-28 -8Q-26 -20 -16 -18Q-24 -10 -24 4Q-30 2 -28 -8Z', 0]],
  b_lens: [['#fff3da', 'M-40 -44H20V44H-40Z', 6], ['#c8a878', 'M-31 -32H8V-26H-31ZM-31 -18H-4V-12H-31ZM-31 -4H-10V2H-31ZM-31 10H-12V16H-31ZM-31 24H2V30H-31Z', 0], ['#8a5a34', 'M24 20L44 40L37 47L17 27Z', 5], ['#bfe8ff', el(10, 6, 20), 7], ['#ffffff', 'M-2 2Q0 -8 9 -8Q2 -3 2 6Z', 0]],
});
