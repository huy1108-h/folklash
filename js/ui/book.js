// Awards (tủ huy hiệu, bảng ghim) và Book (trang bìa, 11 trang, sổ quái có cấp, quà trọn bộ).
// Luật huy hiệu và bộ đếm nằm ở js/play/badges.js. Vài trang cũ vẫn vẽ ở file của nó: Armor (gear.js), Stickers (stickers.js), Passport (events.js), Secrets (secrets.js).
// Nguyên tắc: trên màn chỉ có hình nhỏ, bấm vào mới hiện chữ.
let tab = 'ach', page = 'top';
const strangerMet = k => !!META.st.met && Object.hasOwn(META.st.met, k) && !!META.st.met[k];
const BOOK = {
  hero: ['Heroes', 'giong', () => [Object.keys(CHARS).filter(heroWaves).length, Object.keys(CHARS).length]], gun: ['Weapons', 'katana', () => [gunsSeen().length, Object.keys(WEAPONS).length]], item: ['Items', 'pho', () => [Object.keys(META.st.it || {}).filter(k => ITEMS[k] && !ITEMS[k].ceo && !ITEMS[k].cry).length, Object.keys(ITEMS).filter(k => !ITEMS[k].ceo && !ITEMS[k].cry).length]],
  foe: ['Monsters', 'cuongthi', () => [PAGES.filter(slain).length, PAGES.length]], nem: ['Nemeses', 'n_mug', () => [nemBeat(), JOBT.length]], npc: ['Strangers', 'm_genie', () => { const ids = Object.keys(MEETS); return [ids.filter(strangerMet).length, ids.length]; }],
  mix: ['Recipes', 'i_fuse', () => [cnt(META.st.fuse) + cnt(META.st.react) + cnt(META.st.dish), FUSED.length + Object.keys(RXALL).length + Object.keys(DISH).length]], rel: ['Relics', 'r_goose', () => [cnt(META.st.relics), Object.keys(RELICS).length]], suit: ['Armor', 'metal_hat', () => [cnt(META.st.gear), Object.keys(GEARS).length]], stk: ['Stickers', 'st_hot', () => [[0, 1, 2, 3].reduce((n, tr) => n + foundTier(tr), 0), Object.keys(STICKERS).length]],
  cry: ['Cryptids', 'c_ness', () => [cnt(META.st.cryc), CRYS.length]], pet: ['Pets', 'pet_cat', () => [Object.keys(PETS).filter(petOwned).length, Object.keys(PETS).length]], rec: ['Passport', 'stamp', () => [stampCount(), Object.keys(MAPS).length]], sec: ['Secrets', 'i_secret', () => [secretCount(), Object.keys(SECRETS).length]],
  limited: ['Limited', 'lucky_ticket', () => [LUCKY_ITEMS.filter((q, i) => luckyOwn(i)).length, LUCKY_ITEMS.length]],
};
const pageRate = k => { const [n, all] = BOOK[k][2](); return Math.min(1, n / all); }, pageName = k => k === 'sec' ? secretTab() : BOOK[k][0];

/* ---------- quà của từng trang: nửa trang được xu, trọn trang được một món không mua được ---------- */
const GIFTS = { mix: 'skin', foe: 'zombie', nem: 'skin', rel: 'skin', suit: 'skin', stk: 'skin', rec: 'skin', sec: 'skin', hero: 'skin', gun: 'skin', item: 'bag', npc: 'skin', cry: 'floatie', pet: 'skin' }, PAGE_COIN = 60; // chữ skin là trang phục, còn lại là tên thú cưng
const giftRate = k => k === 'stk' ? foundTier(0) / Object.keys(STICKS).length : pageRate(k); // trang sticker đếm đủ 48 miếng, nhưng quà chỉ đòi đủ 12 loại vì Misprint rất hiếm
const giftLv = k => { if (!GIFTS[k]) return 0; const r = giftRate(k); return r >= 1 ? 2 : r >= .5 ? 1 : 0; }, giftGot = k => META.got['p_' + k] || 0, giftDue = k => giftLv(k) > giftGot(k), giftsDue = () => Object.keys(BOOK).filter(giftDue).length;
const pagePay = () => Object.keys(BOOK).filter(giftGot).length * PAGE_COIN;
const giftSkin = k => SKINS.findIndex(q => q.gift === k), giftName = k => GIFTS[k] === 'skin' ? SKINS[giftSkin(k)].name : PETS[GIFTS[k]].name;
const giftPic = (k, s) => GIFTS[k] === 'skin' ? `<img src="${skinURL(nightKey(chosen), giftSkin(k))}" alt="">` : img('pet_' + GIFTS[k], s);
function claimGift(k) { const n = giftLv(k); if (n <= giftGot(k)) return 0; META.got['p_' + k] = n; saveMeta(); checkAch(); return n; }
function useGift(k) { // mặc hoặc dắt theo ngay
  if (giftGot(k) < 2) return; if (GIFTS[k] !== 'skin') store.set({ pet: GIFTS[k] }); else if (ownsHero(chosen)) { store.set({ skin: { ...store.get().skin, [chosen]: giftSkin(k) } }); skinChanged(chosen); }
}
const giftUsed = k => GIFTS[k] === 'skin' ? skinNow(chosen) === giftSkin(k) : petNow() === GIFTS[k];
function bookNews() { // vừa đủ nửa trang, trọn trang, hay vừa hiểu thêm một con quái: báo gọn, nhiều con thì gộp một dòng
  const up = (k, n) => { if (n <= (META.seen[k] || 0)) return 0; META.seen[k] = n; return n; }, L = PAGES.map(k => [k, up('x_' + k, foeLv(k))]).filter(q => q[1]);
  if (L.length === 1) news.push({ ic: L[0][0], name: FOES[L[0][0]].name, s: ['', 'You found its weakness', 'You know its story now', 'Its card turned gold'][L[0][1]] }); else if (L.length) news.push({ ic: 'b_lens', name: 'Field notes', s: `Something new about ${L.length} monsters` });
  for (const k in BOOK) { const n = up('p_' + k, giftLv(k)); if (n) news.push({ ic: BOOK[k][1], name: `${pageName(k)}: ${n > 1 ? 'complete' : 'halfway'}`, s: n > 1 ? 'A gift is waiting in the Book' : 'Coins are waiting in the Book' }); }
}
const bookSeen = () => { for (const k of PAGES) META.seen['x_' + k] = Math.max(META.seen['x_' + k] || 0, foeLv(k)); for (const k in BOOK) META.seen['p_' + k] = Math.max(META.seen['p_' + k] || 0, giftLv(k)); };

/* ---------- tủ huy hiệu ---------- */
const medal = (a, m, s = 60, more = '') => `<span class="med m${m}">${img(a.ic, s)}${more}</span>`;
const pipsOf = a => { const g = gotTier(a), n = achTier(a); return a.T.length > 1 ? `<i class="bpip">${a.T.map((_, i) => `<u class="${i < g ? 'got m' + (i + 1) : i < n ? 'now' : ''}"></u>`).join('')}</i>` : ''; };
function badgeTile(a) {
  const n = achTier(a), m = metalOf(a, n), due = n > gotTier(a), t = a.T[Math.min(n, a.T.length - 1)], v = n < a.T.length ? tierVal(a, n) / t.need : 0, pin = pinList().includes(a.id);
  return `<button class="bdg ${n ? '' : 'off'} ${due ? 'due' : ''}" data-info="a:${a.id}" data-k="a${a.id}" title="${a.name}" aria-label="${a.name}: ${m ? METALS[m] : 'not earned yet'}${due ? ', a reward is waiting' : ''}${pin ? ', pinned' : ''}">${medal(a, m, 60)}${v > 0 && v < 1 ? `<s><i style="width:${v * 100}%"></i></s>` : ''}${pipsOf(a)}${pin ? ic('b_pin') : ''}</button>`;
}
const pinSlots = () => { const L = pinList(); return Array.from({ length: PIN_MAX }, (_, i) => L[i] ? medal(achOf[L[i]], gotMetal(achOf[L[i]]), 60) : '<span class="med hole"></span>').join(''); };
function openAch() { G.phase = 'menu'; tab = 'ach'; for (const a of ACH) META.seen[a.id] = Math.max(META.seen[a.id] || 0, achTier(a)); news = []; $('news').classList.remove('on'); drawAch(); show('ach'); $('ach').scrollTop = 0; }
function drawAch() {
  if (tab === 'quest') return drawQuestBoard();
  if (tab === 'book') return drawBook(); const due = ACH.filter(a => achTier(a) > gotTier(a)), tot = [0, 0, 0, 0]; for (const a of ACH) tot[metalOf(a, achTier(a))]++;
  $('ach').innerHTML = `<header>${backBtn('home', 'Back to start menu')}<h1>Awards <small>${ACH.length - tot[0]}/${ACH.length}</small></h1>${purse()}</header><section class="bcase"><div class="mtot">${[3, 2, 1].map(m => `<span title="${METALS[m]} badges" role="img" aria-label="${tot[m]} ${METALS[m]}"><i class="m${m}"></i>${tot[m]}</span>`).join('')}</div>${due.length ? `<button class="gold" data-claim="*">Claim ${ic('coin', 'Coins')}${due.reduce((s, a) => s + tierPay(a, gotTier(a), achTier(a)), 0)}</button>` : ''}<button class="pinrow" data-act="pins" aria-label="Pins, ${pinList().length} of ${PIN_MAX}">${pinSlots()}<b>Pins</b></button></section>${Object.values(SHELVES).map(([name, , L]) => `<h2 class="bh">${name} <small>${L.filter(achDone).length}/${L.length}</small></h2><section class="shelfb">${L.map(badgeTile).join('')}</section>`).join('')}`;
}
let questResetTimer;
function openQuestBoard() {
  G.phase = 'menu'; tab = 'quest';
  if (openQuests()) saveMeta();
  drawQuestBoard(); show('ach'); $('ach').scrollTop = 0;
  $('ach').querySelector('.back').focus({ preventScroll: true });
}
function drawQuestBoard() {
  const { periods, until } = questCalendar();
  const card = q => {
    const [icon] = QUEST_CURRENCY[q.unit || 'coin'], prize = questPrize(q);
    return `<article class="ach ${q.done ? 'questDone' : ''}">${img(q.ic, 100)}<div><b>${q.s}</b>${q.unit ? `<small class="questCurrency">${prize}</small>` : ''}${questBar(q)}</div>
    <em aria-label="${q.coin} ${prize}${q.done ? ', paid' : ''}">${ic(q.done ? 'i_check' : icon)}${q.coin}</em></article>`;
  };
  const shelf = (title, hint, icon, L) => `<section class="questGroup"><h2>${ic(icon)}${title}${hint ? `<small>${hint}</small>` : ''}</h2><div class="questGrid">${L.map(card).join('')}</div></section>`;
  const dated = ({ id, goals }) => goals.map((q, i) => {
    const entry = META.st.qtime?.[id], done = !!entry?.[questReceipt(q, i)];
    return { ...q, v: done ? q.need : Math.min(q.need, entry?.[i] || 0), done };
  });
  $('ach').innerHTML = `<header>${backBtn('home', 'Back to start menu')}<h1>Quests</h1>${purse()}</header><div class="questBoard">
    ${shelf('Daily', 'Resets at midnight', 'cal', dated(periods[0]))}
    ${shelf('Weekly', 'Resets Monday', 'quest_week', dated(periods[1]))}
    ${shelf('Ongoing', '', 'quest_scroll', [...[0, 1, 2].map(questOf).filter(Boolean), bountyQuestOf()])}
  </div>`;
  clearTimeout(questResetTimer);
  questResetTimer = setTimeout(() => { if (tab === 'quest' && !$('ach').hidden) drawQuestBoard(); }, Math.max(100, until - Date.now() + 100));
}
const tierLine = a => { const p = POWERS[a.pw], g = gotMetal(a), all = a.T.length > 1 ? [1, 2, 3].slice(0, a.T.length) : [metalOf(a, 1)]; return p.s(all.map(m => `<b class="${m === g ? 'on' : ''}">${p.v[m - 1]}</b>`).join(' / ')); };
function badgeInfo(id) { // mở từ tủ huy hiệu, từ trang bìa Book, hoặc từ lúc tạm dừng (khi đó chỉ xem)
  const a = achOf[id], n = achTier(a), g = gotTier(a), m = metalOf(a, n), due = n > g, menu = G.phase === 'menu', L = pinList(), on = L.includes(id), same = L.some(k => achOf[k].pw === a.pw), full = L.length >= PIN_MAX && !same; let r = 0; // bậc nào đạt trước thì nhận trước, không cần theo thứ tự
  return `<div class="binfo">${medal(a, m, 130)}<h2>${a.name}</h2><div class="trs">${a.T.map((t, i) => { const v = tierVal(a, i), ok = v >= t.need, paid = ok && r++ < g; return `<div class="${ok ? 'ok' : ''}"><i class="m${metalOf(a, i + 1)}"></i><span>${t.s}${!ok && t.need > 1 ? `<span class="bar"><i style="width:${v / t.need * 100}%"></i><q>${v.toLocaleString('en-US')}/${t.need.toLocaleString('en-US')}</q></span>` : ''}</span><em>${paid ? ic('i_check', 'Claimed') : `${ic('coin', 'Coins')}${t.coin}${t.gem ? `<u>${ic('ngoc', 'Gems at the start of every run')}+${t.gem}</u>` : ''}`}</em></div>`; }).join('')}</div>
    <p class="note pw">${ic('b_pin')}<span>${tierLine(a)}</span>${ic(POWERS[a.pw].ic)}</p>${!menu ? '' : `<div class="do">${due ? `<button class="gold" data-claim="${id}">Claim ${ic('coin', 'Coins')}${tierPay(a, g, n)}</button>` : ''}${g ? on ? `<button data-pin="${id}">Unpin</button>` : full ? `<p>Pins full. Swap with:</p><div class="row">${L.map(k => `<button class="swp" data-pin="${id}" data-out="${k}" aria-label="Swap with ${achOf[k].name}">${medal(achOf[k], gotMetal(achOf[k]), 60)}</button>`).join('')}</div>` : `<button class="${due ? '' : 'gold'}" data-pin="${id}">${ic('b_pin')}Pin it</button>` : due ? '' : '<p>Earn it, then pin it on your hero</p>'}</div>`}</div>`;
}

/* ---------- bảng ghim: dùng chung khung với Pets, Outfits, Camp ---------- */
const pinBtn = () => `<button class="petb pinb ${pinList().length ? '' : 'none'}" data-act="pins" aria-label="Pins, ${pinList().length} of ${PIN_MAX}">${pinList().length ? `<span class="minis">${pinList().map(k => medal(achOf[k], gotMetal(achOf[k]), 60)).join('')}</span>` : img('b_pin', 100)}Pins</button>`;
function drawPinBoard() {
  const L = pinList(), best = {}; for (const a of ACH) { const m = gotMetal(a); if (m && (!best[a.pw] || m > gotMetal(best[a.pw]))) best[a.pw] = a; } for (const k of L) best[achOf[k].pw] = achOf[k];
  $('pets').innerHTML = `<div class="card pins"><button class="x" data-act="unpets" aria-label="Close">${XX}</button><h2>Pins</h2><div class="pslots">${Array.from({ length: PIN_MAX }, (_, i) => L[i] ? `<button data-pin="${L[i]}" aria-label="Unpin ${achOf[L[i]].name}">${medal(achOf[L[i]], gotMetal(achOf[L[i]]), 100)}</button>` : '<span class="med hole"></span>').join('')}</div>${Object.keys(best).length ? `<div class="petl">${Object.keys(POWERS).filter(k => best[k]).map(k => { const a = best[k], on = L.includes(a.id), m = gotMetal(a); return `<button data-pin="${a.id}" aria-pressed="${on}" class="${!on && L.length >= PIN_MAX ? 'poor' : ''}">${medal(a, m, 60)}<span><b>${powText(a, m)}</b>${a.name}</span>${on ? ic('i_check', 'Pinned') : ''}</button>`; }).join('')}</div>` : '<p>Claim a badge in Awards, then pin it here for a small boost.</p>'}<p class="fine">${L.length >= PIN_MAX ? 'Take one off to swap. ' : ''}Better badges, better pins. Off in Daily and Tall Tales</p></div>`;
}
function takePin(d) { // bấm trong bảng ghim, hoặc nút trong bảng chi tiết của một huy hiệu
  if (!setPin(d.pin, d.out)) { S.hurt?.(); $('pets').querySelector('.pslots')?.animate?.([{ transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'none' }], 180); return; } S.buy();
  if (!$('pets').hidden) { const t = $('pets').querySelector('.petl')?.scrollTop; drawPinBoard(); if (t) $('pets').querySelector('.petl').scrollTop = t; return ($('pets').querySelector(`.petl [data-pin=${d.pin}]`) || $('pets').querySelector('.x')).focus({ preventScroll: true }); } if (!$('ach').hidden) drawAch(); if (info) openInfo('a:' + d.pin);
}
const pinTiles = r => (r.pins || []).map(([k, m]) => `<button class="it pn" data-k="a${k}" data-info="a:${k}" aria-label="${achOf[k].name}: ${powText(achOf[k], m)}">${medal(achOf[k], m, 60)}</button>`).join('');

/* ---------- Book: đầu trang, trang bìa ---------- */
function giftRow(k) {
  const rate = giftRate(k), claimed = giftGot(k), earned = giftLv(k);
  const rewardButton = (tier, style, content, label) => {
    const ready = earned >= tier && claimed < tier;
    const state = claimed >= tier ? 'got' : ready ? 'due' : '';
    const action = ready ? `data-gift="${k}"` : `data-info="f:${k}:${tier}"`;
    return `<button class="${style} ${state}" data-k="f${k}${tier}" ${action} aria-label="${ready ? 'Claim ' : ''}${label}">${content}</button>`;
  };
  const coins = rewardButton(1, 'pageCoins', `${ic('coin')}<b>${PAGE_COIN}</b>`, `${PAGE_COIN} coins at half a page`);
  const gift = rewardButton(2, 'pageGift', giftPic(k, 60), giftName(k));
  return `<div class="gift"><div class="pageProgress"><span class="bar" aria-label="Page reward progress" role="progressbar" aria-valuenow="${Math.round(rate * 100)}"><i style="width:${rate * 100}%"></i></span>${gift}</div>${coins}</div>`;
}
const bookTop = () => { const [n, all] = BOOK[page][2](); return `<header>${backBtn('cover', 'Back to the cover')}<h1>${pageName(page)} <small>${n}/${all}</small></h1>${purse()}</header><nav class="tabs" aria-label="Book">${Object.keys(BOOK).map(k => `<button data-page="${k}" class="${giftDue(k) ? 'due' : ''}" aria-pressed="${page === k}" aria-label="${pageName(k)}" title="${pageName(k)}">${img(BOOK[k][1], 60)}<span>${pageName(k)}</span></button>`).join('')}</nav>${GIFTS[page] ? giftRow(page) : ''}`; };
const nearest3 = () => ACH.map(a => { const n = achTier(a), t = a.T[n]; return t && t.need > 1 ? { a, n, t, v: tierVal(a, n) } : 0; }).filter(q => q && q.v > 0).sort((a, b) => b.v / b.t.need - a.v / a.t.need).slice(0, 3);
function drawCover() {
  const K = Object.keys(BOOK), pct = Math.floor(K.reduce((s, k) => s + pageRate(k), 0) / K.length * 100), L = nearest3();
  $('ach').innerHTML = `<header>${backBtn('home', 'Back to start menu')}<h1>Book <small>${pct}%</small></h1>${purse()}</header><section class="bcover">${L.length ? `<h2>Almost there</h2><div class="nearby">${L.map(({ a, n, t, v }) => `<button data-info="a:${a.id}" data-k="a${a.id}">${medal(a, metalOf(a, n), 60)}<span><b>${a.name}</b><span class="bar"><i style="width:${v / t.need * 100}%"></i><q>${v.toLocaleString('en-US')}/${t.need.toLocaleString('en-US')}</q></span></span></button>`).join('')}</div>` : ''}
    <h2>Pages <small>${K.filter(k => pageRate(k) >= 1).length}/${K.length}</small></h2><div class="bpages">${K.map(k => { const [n, all] = BOOK[k][2](), r = pageRate(k); return `<button data-page="${k}" class="${r >= 1 ? 'full' : ''} ${giftDue(k) ? 'due' : ''}">${img(BOOK[k][1], 100)}<b>${pageName(k)}</b><small>${n}/${all}</small><s><i style="width:${r * 100}%"></i></s></button>`; }).join('')}</div></section>`;
}
function openBook() { G.phase = 'menu'; tab = 'book'; recordRunWildRecipes(RUN.run); for (const w of META.past?.guns || []) { recordWildRecipe(w); recordWildRecipe(w.tp); } $('news').classList.remove('on'); drawAch(); show('ach'); $('ach').scrollTop = 0; turnPage(); }
const turnPage = () => { const b = $('ach').querySelector('.tabs [aria-pressed=true]') || $('ach').querySelector('.bpages button') || $('ach').querySelector('.back'), n = b.parentElement; if (n.className === 'tabs') n.scrollLeft = b.offsetLeft - n.clientWidth / 2 + b.offsetWidth / 2; b.focus({ preventScroll: true }); }; // hàng trang vuốt ngang: trang đang mở nằm giữa
function toCover() { const was = page; page = 'top'; drawAch(); $('ach').scrollTop = 0; $('ach').querySelector(`[data-page=${was}]`)?.focus({ preventScroll: true }); }
const PAGE_DRAW = { limited: drawLimitedBook, top: () => drawCover(), hero: () => drawHeroes(), gun: () => drawGunPage(), item: () => drawItems(), npc: () => drawNpcs(), foe: () => drawFoes(), nem: () => drawNems(), cry: () => drawCryBook(), pet: () => drawPetBook(), rel: () => drawRelicBook(), suit: () => drawWardrobe(), stk: () => drawAlbum(), rec: () => drawRecords(), sec: () => drawSecrets(), mix: () => drawMix() };
const drawBook = () => { (PAGE_DRAW[page] || PAGE_DRAW.top)(); const n = $('ach').querySelector('.tabs'), b = n?.querySelector('[aria-pressed=true]'); if (b) n.scrollLeft = b.offsetLeft - n.clientWidth / 2 + b.offsetWidth / 2; };

/* ---------- các trang dạng ô nhỏ ---------- */
const tile = (key, pic, on, tip, more = '', c = '') => `<button class="tl ${on ? '' : 'dark'} ${c}" data-k="${key}" data-info="${key}" title="${tip}" aria-label="${tip}">${pic}${more}</button>`, tiles = (h, L) => `${h ? `<h2 class="bh">${h}</h2>` : ''}<section class="tiles">${L.join('')}</section>`;
const rows = L => `<div class="logs">${L.filter(q => q[2] || q[2] === 0).map(([i, t, v]) => `<span>${ic(i)}${t}<b>${typeof v === 'number' ? v.toLocaleString('en-US') : v}</b></span>`).join('')}</div>`;
const wildRecipeSeen = i => !!META.st.wildRecipes?.[i];
const MUTATION_IC = ['bola', 'i_crit', 'i_range', 'i_dice', 'i_as'];
const TEMPER_IC = ['i_dmg', 'hia', 'i_as', 'i_fuse', 'i_armor', 'i_dice', 'crown', 'e_slow'];
const BOND_INFO = ['A new spirit. Its personality determines how to earn Bond.', '+10% weapon damage.', 'Fire an extra shuriken every sixth shot.', 'Release a soul burst every twelfth shot.'];
const TEMPER_PAIR_INFO = {
  '0,4': ['i_armor', 'Blocks a hit at low health and bursts around you every fourth shot.'],
  '1,3': ['hia', 'Every fifth shot can finish a weakened monster.'],
  '5,6': ['crown', 'Each shot has a one-in-four chance to deal four times damage. The rest deal a quarter.'],
  '0,7': ['e_slow', 'Alternate between slowing monsters and dealing double damage.'],
};
const arsenalTile = (key, icon, title, on = true, more = '') => tile('bk:' + key, img(icon, 100), on, title, more);
function arsenalBookInfo(kind, id) {
  const title = (icon, name) => `${img(icon, 130)}<h2>${name}</h2>`;
  if (kind === 'forbid') {
    const i = Number(id), q = FORBIDDEN[i];
    if (!q) return '';
    const own = blackOwn(i), mastery = Math.min(3, blackRank(i)), gold = own && mastery === 3;
    const tasks = [1, 2, 3].map((lv, n) => {
      const [, need, task] = blackTask({ i, lv, gold: 0 });
      return note('i_up', `${['I → II', 'II → III', 'III → IV'][n]} · ${task}`, String(need));
    }).join('');
    return title(blackIcon({ i, gold }), q[0]) + `<p>${q[2]}</p>` +
      note('blackpearl', own ? 'Owned' : 'Black Bazaar', own ? 'Equip it from Market → Black Bazaar on the main menu.' : `${q[1]} Black Pearls at Market → Black Bazaar on the main menu.`) +
      '<p>Slot 7 in regular and Endless runs. Resets to Awakening I each run.</p>' +
      tasks + note('blackpearl', 'Mastery', `${mastery}/3 awakenings to IV. Gilded replaces the first task with 40 kills and adds a fire blast at IV.`) +
      `<details><summary>Earn Black Pearls</summary>${PEARL_SOURCES}</details>`;
  }
  if (kind === 'blind') return title('i_fuse', 'Blind Date') +
    '<p>In a regular or Endless shop, keep one weapon and give it up to four echoes from other weapons. Each echo triggers the next.</p>' +
    note('i_fuse', 'Mutations', '25% chance of one mutation. A 1% Abomination roll gives three.') +
    note('i_lock', 'Secret recipes', 'Find a special combination to reveal its recipe in the Book.');
  if (kind === 'mutation') {
    if (id === 'abomination') return title('c_crown', 'Abomination') + '<p>A 1% fusion roll gives three different mutations.</p>';
    const q = WILD_TRAITS[id];
    return q ? title(MUTATION_IC[id], q[0]) + `<p>${q[1]}.</p>` : '';
  }
  if (kind === 'wild') {
    const q = WILD_SECRET[id];
    if (!q) return '';
    if (!wildRecipeSeen(id)) return title('i_lock', '???') + '<p>Discover this recipe through Blind Date.</p>';
    const [a, b, name, effect] = q;
    return title('wild_' + id, name) + `<p>${effect}.</p><div class="chips">${chip(a, WEAPONS[a].name)}${chip(b, WEAPONS[b].name)}</div>`;
  }
  if (kind === 'fusion') {
    if (id === undefined) return title('blackpearl', 'Forbidden Fusion') + '<p>At Awakening IV, absorb one weapon in the shop. Its echo fires every third attack for the rest of the run. Five pairs have special effects.</p><p>The absorbed weapon’s sticker and taped sidekick return to your inventory.</p>';
    const pair = BLACK_COMBOS[id];
    if (!pair) return '';
    const [i, w] = pair;
    return title(blackIcon({ i }), 'Forbidden Fusion') + `<div class="chips">${chip(blackIcon({ i }), FORBIDDEN[i][0])}${chip(w, WEAPONS[w].name)}</div><p>${blackPromise({ i }, w)}</p>`;
  }
  if (kind === 'spirit') return title('blackpearl', 'Living Weapons') + '<p>Fuse a weapon twice or awaken a Forbidden weapon to IV to give it a spirit. Combine two spirits listed under Spirit Pairs to unlock a pair ability. Find Weapon talk in Settings.</p>' +
    bondName.map((name, i) => note('blackpearl', name, BOND_INFO[i])).join('');
  if (kind === 'temper') {
    const q = TEMPER[id];
    return q ? title(TEMPER_IC[id], q[0]) + `<p>${q[1]}.</p>` + note('blackpearl', 'Bond task', `${q[2]} · ${q[3]} per rank`) : '';
  }
  if (kind === 'pair' && Object.hasOwn(TEMPER_PAIR, id)) {
    const people = id.split(',').map(i => chip(TEMPER_IC[i], TEMPER[i][0])).join('');
    const [icon, effect] = TEMPER_PAIR_INFO[id];
    return title(icon, TEMPER_PAIR[id]) + `<div class="chips">${people}</div><p>${effect}</p>`;
  }
  return '';
}

function arsenalRecipes() {
  return tiles(`Blind Date <small>${WILD_SECRET.filter((_, i) => wildRecipeSeen(i)).length}/${WILD_SECRET.length}</small>`, [arsenalTile('blind', 'i_fuse', 'Blind Date'),
    ...WILD_SECRET.map((q, i) => {
      const seen = wildRecipeSeen(i);
      return arsenalTile('wild:' + i, seen ? 'wild_' + i : 'i_lock', seen ? q[2] : 'Undiscovered recipe', seen);
    })]) +
    tiles('Mutations', [...WILD_TRAITS.map(([name], i) => arsenalTile('mutation:' + i, MUTATION_IC[i], name)),
      arsenalTile('mutation:abomination', 'c_crown', 'Abomination')]) +
    tiles('Forbidden Fusion', [arsenalTile('fusion', 'blackpearl', 'Forbidden Fusion'),
      ...BLACK_COMBOS.map(([i, w], j) => arsenalTile('fusion:' + j, w, FORBIDDEN[i][0] + ' + ' + WEAPONS[w].name))]);
}

function arsenalWeapons() {
  const count = FORBIDDEN.filter((_, i) => blackOwn(i)).length;
  return tiles(`Forbidden <small>${count}/${FORBIDDEN.length}</small>`, FORBIDDEN.map(([name], i) => {
    const own = blackOwn(i), gold = own && blackRank(i) >= 3;
    return arsenalTile('forbid:' + i, blackIcon({ i, gold }), name, own, gold ? `<i>${ic('i_check', 'Gilded unlocked')}</i>` : '');
  })) +
    tiles('Living Weapons', [arsenalTile('spirit', 'blackpearl', 'Living Weapons'),
      ...TEMPER.map(([name], i) => arsenalTile('temper:' + i, TEMPER_IC[i], name))]) +
    tiles('Spirit Pairs', Object.entries(TEMPER_PAIR).map(([key, name]) => arsenalTile('pair:' + key, TEMPER_PAIR_INFO[key][0], name)));
}
function drawMix() { // sổ công thức: món hợp thể nào chưa làm ra thì chỉ thấy bóng
  const got = META.st.fuse || {}, cell = (k, c = '') => `<button class="slot ${c}" data-info="w:${k}" data-k="w${k}" aria-label="${WEAPONS[k].name}">${img(k, 100)}${setBadge(WEAPONS[k].set)}</button>`;
  $('ach').innerHTML = `${bookTop()}<section class="achs book">${reactHTML()}<h2>Fusions <small>${PAIRS.filter(k => got[k]).length}/${PAIRS.length}</small></h2>${PAIRS.map(f => { const [a, b] = WEAPONS[f].fuse, on = got[f]; return `<article class="ach"><div class="mix">${cell(a)}<i>+</i>${cell(b)}<i>=</i>${on ? cell(f, 'lv3') : `<div class="slot dark" role="img" aria-label="Not discovered yet">${img(f, 100)}</div>`}</div><b>${on ? WEAPONS[f].name : '???'}</b><p>${on ? WEAPONS[f].s : `${WEAPONS[a].name} + ${WEAPONS[b].name}`}</p></article>`; }).join('')}<h2>Triple Threats <small>${TRIPLES.filter(k => got[k]).length}/${TRIPLES.length}</small></h2>${TRIPLES.map(f => { const [a, b] = WEAPONS[f].fuse, on = got[f]; return `<article class="ach"><div class="mix">${cell(a)}<i>+</i>${cell(b)}<i>=</i>${on ? cell(f, 'lv3') : `<div class="slot dark" role="img" aria-label="Not discovered yet">${img(f, 100)}</div>`}</div><b>${on ? WEAPONS[f].name : '???'}</b><p>${on ? WEAPONS[f].s : `${WEAPONS[a].name} + ${WEAPONS[b].name}`}</p></article>`; }).join('')}${dishBook()}</section>${arsenalRecipes()}`;
}
function drawRelicBook() { const got = META.st.relics || {}; $('ach').innerHTML = `${bookTop()}<section class="achs foes">${Object.entries(RELICS).map(([k, q]) => `<article class="ach foe ${got[k] ? '' : 'dark'}">${img(k, 100)}<div><b>${got[k] ? q.name : '???'}</b><p>${got[k] ? q.s : 'Beat a champion wave to find relics'}</p></div></article>`).join('')}</section>`; }
function drawHeroes() { const won = META.st.hero || {}, gold = META.st.gold || {}; $('ach').innerHTML = `${bookTop()}${Object.values(CLASSES).map(q => tiles(`${ic(q.ic)}${q.name}`, q.L.map(h => tile('h:' + h, img(h, 100), heroWaves(h), CHARS[h].name, rarPips({ ra: heroRank(h) }) + (won[h] ? `<i>${ic(gold[h] ? 'cup' : 'i_check', 'Won')}</i>` : ''), rarCls({ ra: heroRank(h) }))))).join('')}`; }
function drawGunPage() {
  const got = new Set(gunsSeen()), lv = META.st.gl || {}, ra = META.st.wr || {}, my = mythsSeen(), one = k => WEAPONS[k].fuse && !got.has(k) ? `<div class="tl dark" role="img" aria-label="Not discovered yet">${img(k, 100)}</div>` : tile('w:' + k, img(gunPic({ id: k, lv: lv[k] }), 100), got.has(k), WEAPONS[k].name, rarPips({ ra: ra[k] }) + (lv[k] ? stars(lv[k]) : ''), rarCls({ ra: ra[k] }));
  $('ach').innerHTML = `${bookTop()}${Object.keys(SETS).map(s => tiles(SETS[s].name, BASE_GUNS.filter(k => WEAPONS[k].set === s).map(one))).join('')}${tiles('Fusions', PAIRS.map(one))}${tiles('Triple Threats', TRIPLES.map(one))}${tiles(`Myths <small>${my.length}/${Object.keys(MYTHS).length}</small>`, Object.keys(MYTHS).map(k => tile('r:my_' + k, img('my_' + k, 100), my.includes(k), my.includes(k) ? MYTHS[k].name + (mythMastered(k) ? ' · Mastered' : '') : '???', my.includes(k) && mythMastered(k) ? `<span class="myth-tick">${ic('i_check', 'Mastered')}</span>` : '', my.includes(k) ? 'rar3' : '')))}${arsenalWeapons()}`;
}
function drawItems() {
  const got = META.st.it || {}, K = Object.keys(ITEMS), part = (h, f) => tiles(h, K.filter(f).map(k => tile((got[k] ? 'i:' : 'u:') + k, img(k, 100), got[k], got[k] ? ITEMS[k].name : '???', got[k] > 1 ? `<small>×${got[k]}</small>` : '')));
  $('ach').innerHTML = `${bookTop()}${part('Shop Items', k => !ITEMS[k].curse && !ITEMS[k].boss && !ITEMS[k].ceo && !ITEMS[k].cry)}${part('Trophies', k => ITEMS[k].boss)}${part('Cryptids', k => ITEMS[k].cry)}${part('Cursed', k => ITEMS[k].curse)}`;
}
const shyInfo = k => { const q = ITEMS[k], b = Object.keys(TROPHY).find(f => TROPHY[f] === k); return `<span class="tl dark big">${img(k, 130)}</span><h2>???</h2><p>${q.cry ? 'Unlock this souvenir at Market → Cryptids' : q.ceo ? 'Only a CEO has one of these' : q.curse ? 'Something in the shop looks cursed' : b && !slain(b) ? 'A boss is holding on to this one' : 'Buy it once to fill this in'}</p>`; };
function drawNpcs() {
  const cards = Object.keys(MEETS).map(k => {
    const met = strangerMet(k);
    return tile('s:' + k, img('m_' + k, 100), met, met ? MEETS[k].name : '???');
  });
  $('ach').innerHTML = `${bookTop()}${tiles('', cards)}`;
}
const npcInfo = k => { const q = MEETS[k]; return strangerMet(k) ? `${img('m_' + k, 130)}<h2>${q.name}</h2><p class="quote">“${typeof q.say === 'string' ? q.say : 'Answer me this.'}”</p><p>${WHO[k]}</p>` : `<span class="tl dark big">${img('m_' + k, 130)}</span><h2>???</h2><p>Strangers stop by between waves</p>`; };
function drawPetBook() {
  const now = petNow(), one = k => { const q = PETS[k], on = petOwned(k); return tile('pt:' + k, img('pet_' + k, 100), on, on || !q.gift ? q.name : '???', k === now ? `<i>${ic('i_check', 'With you')}</i>` : ''); };
  const K = Object.keys(PETS);
  $('ach').innerHTML = `${bookTop()}${tiles('Companions', K.filter(k => !PETS[k].gift).map(one))}${tiles('Book Rewards', K.filter(k => PETS[k].gift).map(one))}`;
}
function petInfo(k) {
  const q = PETS[k]; if (!q) return '';
  const on = petOwned(k), now = petNow() === k, w = META.st.pw?.[k] || 0, poor = !on && !q.gift && coins() < q.price;
  const act = on ? (now ? `<p class="note">${ic('i_check')}<span>Coming along on your next run</span></p><button data-act="pickpet" data-pid="${k}">Leave at camp</button>` : `<button class="gold" data-act="pickpet" data-pid="${k}">Take it along</button>`)
    : q.gift ? `<p class="note">${ic('book')}<span>Finish the <b>${BOOK[q.gift][0]}</b> page in the Book</span></p>`
    : `<button class="gold" data-act="pickpet" data-pid="${k}" ${poor ? 'disabled' : ''}>Adopt ${ic('coin', 'Coins')}${q.price}</button>`;
  return `<div class="binfo"><span class="tl big ${on ? '' : 'dark'}">${img('pet_' + k, 130)}</span><h2>${on || !q.gift ? q.name : '???'}</h2>${on || !q.gift ? `<p>${q.from}</p><p>${q.s}</p>` : '<p>A secret companion from the Book</p>'}${w ? rows([['hia', 'Waves together', w]]) : ''}<div class="do">${act}</div></div>`;
}
function drawFoes() { // con nào chưa hạ thì chỉ thấy bóng; viền đồng, bạc, vàng theo cấp hiểu biết
  const card = k => { const n = slain(k); return tile('x:' + k, img(k, 100), n, n ? FOES[k].name : '???', n ? `<small>×${n > 9999 ? Math.floor(n / 1000) + 'k' : n}</small>` : '', foeLv(k) ? 'lv' + foeLv(k) : ''); }, part = (h, f) => tiles(h, PAGES.filter(f).map(card));
  $('ach').innerHTML = `${bookTop()}${Object.keys(CASTS).map(m => part(MAPS[m].name, k => homies(m).includes(k) && !FOES[k].boss)).join('')}${part('Everywhere', k => !FOES[k].boss && !FOES[k].champ && !FOES[k].tale && !homeOf(k))}${part('Champions', k => FOES[k].champ && !FOES[k].tale)}${part('Bosses', k => FOES[k].boss && !FOES[k].tale)}${part('From the Missing Pages', k => FOES[k].tale)}<section class="achs foes">${mutHTML()}${gangHTML()}</section>`;
}
function drawNems() { // ảnh từng kẻ thù, bốn chức đã hạ, đồ của CEO
  const got = META.st.it || {}, beat = META.st.nemr || {}, L = [...foesNow(), ...nems().filter(q => q.st)], shot = q => `<button class="pola r${q.rk} ${q.st ? 'quit' : ''} ${nemBought('frame') ? 'bountyFrame' : ''}" data-k="nem${q.id}" data-info="nem:${q.id}" aria-label="${nemFull(q)}, ${JOBT[q.rk].name}${q.st ? ', retired' : ''}"><span style="background:${MAPS[q.map].out}">${img(lookNem(q), 100)}${ic('n_r' + q.rk)}${q.st ? '<u>Quit</u>' : ''}</span><b>${nemName(q)}</b><em>${ic('i_skull', 'Beat you')}${q.up}${ic('i_dmg', 'You beat it')}${q.dn}</em></button>`;
  $('ach').innerHTML = `${bookTop()}<section class="jobs">${JOBT.map((J, i) => `<span class="${beat[i] ? 'ok' : ''}">${ic('n_r' + i)}<b>${J.name}</b>${beat[i] ? ic('i_check', 'Beaten') : ''}</span>`).join('')}</section>${L.length ? `<section class="polas">${L.map(shot).join('')}</section>` : `<p class="lone">${ic('n_mug')}<span>Nobody holds a grudge yet. The next monster that beats you will.</span></p>`}${tiles('CEO perks', PERKS.map(k => tile((got[k] ? 'i:' : 'u:') + k, img(k, 100), got[k], got[k] ? ITEMS[k].name : '???')))}`;
}
function foeInfo(k) {
  const n = slain(k), f = FOES[k], home = homeOf(k) || (f.tale || k === 'wyrm' || k === 'editor' ? 'The Missing Pages' : ''); if (!n) return `<span class="tl dark big">${img(k, 130)}</span><h2>???</h2><p>${home || 'Not met yet'}</p>`;
  const lv = foeLv(k), st = foeSteps(k), next = st[lv], line = (i, t) => `<div class="${lv > i ? 'ok' : ''}"><i class="m${i + 1}"></i><span>${lv > i ? t : `${ic('i_lock')}Defeat ${st[i].toLocaleString('en-US')}`}</span></div>`;
  return `<div class="binfo"><span class="tl big lv${lv}">${img(k, 130)}</span><h2>${f.name}</h2><p>${f.s}</p>${rows([['i_dmg', 'Defeated', n], ['stamp', 'Lives in', home]])}${next ? `<span class="bar"><i style="width:${n / next * 100}%"></i><q>${n.toLocaleString('en-US')}/${next.toLocaleString('en-US')}</q></span>` : ''}<div class="trs">${line(0, LORE[k][0])}${line(1, LORE[k][1])}${line(2, 'Gold card')}</div>${META.st.enc?.[k] ? `<p class="note">${ic('f_rose')}<span><b>Encore.</b> ${FINALES[k].name}</span></p>` : ''}</div>`;
}
function heroInfo(h) {
  const c = CHARS[h], w = heroWaves(h), q = META.st.hs?.[h] || {}, gold = META.st.gold?.[h], won = Math.max(q.w || 0, META.st.hero?.[h] ? 1 : 0), fuse = [EVO[h] && ['Plot Twist', EVO[h].name, EVO[h].ic], NIGHTS[h] && nightShown(h) && ['Night job', NIGHTS[h].job, 'hush']].filter(Boolean);
  return `<div class="binfo"><span class="tl big ${w ? '' : 'dark'} ${rarCls({ ra: heroRank(h) })}">${img(h, 130)}</span><h2>${c.name}</h2><p>${c.from}</p>${clsTag(h)}${rankRow(h)}${w ? `<p class="quote">${LEGENDS[h]}</p>` : `<p class="note">${ic('i_lock')}<span>Clear a wave with this hero to read the legend</span></p>`}${rows([['hia', 'Waves cleared', w], ['i_dmg', 'Defeated', q.k], ['k_wind', 'Best wave', q.b], ['cup', 'Wins', won || 0], ['i_skull', 'Best Danger', q.d > 1 ? q.d - 1 : gold ? 3 : undefined], ...fuse.map(([t, v, i]) => [i, t, v])])}${ownsHero(h) ? `<button data-act="pickme" data-h="${h}">${PLAY}Play</button>` : ''}</div>`;
}
const gunLog = k => { const n = META.st.gk?.[k], lv = META.st.gl?.[k], ra = META.st.wr?.[k]; return n || lv ? rows([['i_dmg', 'Defeated', n || 0], ['i_up', 'Best level', lv || 1], ['q_boss', 'Best rarity', ra ? rarTag(ra) : 0]].filter(q => q[2] !== 0 || q[0] === 'i_dmg')) : ''; };
const itemLog = k => { const n = META.st.it?.[k]; return G.phase === 'menu' && n ? rows([['i_check', 'Times used', n]]) : ''; };
function giftInfo(k, i) { // i = 1: xu nửa trang, 2: quà trọn trang
  const g = giftGot(k), kinds = k === 'stk', [n, all] = kinds ? [foundTier(0), Object.keys(STICKS).length] : BOOK[k][2](), skin = GIFTS[k] === 'skin'; if (+i === 1) return `${img('coin', 130)}<h2>${PAGE_COIN} coins</h2><p>${g ? 'Already in your purse' : `${kinds ? 'Find half of the sticker kinds' : 'Fill in half of this page'}: ${n}/${Math.ceil(all / 2)}`}</p>`;
  return `<div class="gpic ${g > 1 ? '' : 'wait'}">${giftPic(k, 200)}</div><h2>${giftName(k)}</h2><p>${skin ? `An outfit for every hero</p><p class="pk"><b>${SKINS[giftSkin(k)].pk}.</b> ${SKINS[giftSkin(k)].s}` : PETS[GIFTS[k]].s}</p>${g > 1 ? giftUsed(k) ? `<p class="note">${ic('i_check')}<span>${skin ? `${CHARS[chosen].name} is wearing it` : 'Coming along on your next run'}</span></p>` : skin && !ownsHero(chosen) ? '<p>Find it under Outfits</p>' : `<button class="gold" data-act="usegift" data-gk="${k}">${skin ? `Wear it as ${CHARS[chosen].name}` : 'Take it along'}</button>` : `<p class="note">${ic('i_lock')}<span>${kinds ? 'Find every kind of sticker' : 'Finish this page'}: ${n}/${all}</span></p>`}`;
}
// Mọi nút của Awards và Book, gọi từ chỗ xử lý bấm chung trong ui.js. Trả về true nếu đã xử lý.
function bookTap(d) {
  if (d.claim) {
    if (!(d.claim === '*' ? ACH.filter(a => claim(a.id)).length : claim(d.claim))) return true; S.coin(); S.buy(); checkAch(); drawAch(); if (info) openInfo(info); else ($('ach').querySelector('[data-claim]') || $('ach').querySelector('.back')).focus({ preventScroll: true }); return true;
  }
  if (d.pin) { takePin(d); return true; }
  if (d.page) { page = d.page; S.buy(); drawAch(); $('ach').scrollTop = 0; turnPage(); return true; }
  if (d.gift) { const n = claimGift(d.gift); if (n) { S.coin(); S.up(); const t = $('ach').scrollTop; drawAch(); $('ach').scrollTop = t; openInfo(`f:${d.gift}:${n}`); } return true; }
  if (d.act === 'usegift') { useGift(d.gk); S.up(); drawAch(); openInfo(`f:${d.gk}:2`); return true; }
  if (d.act === 'pickme') { closeInfo(); openMenu(); chosen = d.h; drawMenu(); setStage('pick', chosen); $('menu').querySelector('.go').focus({ preventScroll: true }); return true; }
  if (d.act === 'pickpet') { const id = d.pid; if (petOwned(id)) { store.set({ pet: petNow() === id ? '' : id }); S.buy(); } else if (buyPet(id)) { store.set({ pet: id }); S.up(); checkAch(); } else return true; drawAch(); openInfo('pt:' + id); return true; }
  return false;
}

/* ---------- chữ trong sổ ---------- */
// Quái: [điểm yếu, chuyện]. Điểm yếu phải đúng với cách nó đánh trong trận; sửa quái thì sửa câu này.
const LORE = {
  cuongthi: ['It only moves in hops. Step past it while it lands.', 'Real jiangshi are stiff as a board. This one stretches every morning.'],
  matroi: ['No brakes and no health. Any wide swing clears a whole swarm.', 'Wisps lead travelers into swamps. This one is lost too, and too proud to ask.'],
  duyeu: ['One slow shot every three seconds. Rush it and it backs away.', 'Leave an umbrella alone for 100 years and it wakes up. It still remembers the train.'],
  bingo: ['Step back before the last hit. The sparks fly out in every direction.', 'Stingy Jack tricked the devil and got a turnip lamp for it. The pumpkin was an upgrade.'],
  wolf: ['It stands still for half a second, then leaps. Step sideways, not back.', 'Fenrir’s third cousin. Brings it up at every party.'],
  mummy: ['It gets up once with half its health. Save something for the second round.', 'Wrapped in a mile of linen. Cannot find the end.'],
  imp: ['The blast comes half a second late and hurts monsters too. Pop it in a crowd.', 'Took one anger class. Blew it.'],
  kappa: ['It spits two drops with a gap between them. Stay far and you fit through.', 'Bow to a kappa and it bows back, spilling the water on its head. Manners are its weakness.'],
  alebrije: ['It circles first. Once it stops, it dives in a straight line.', 'Pedro Linares met them in a fever dream in 1936 and built them out of paper.'],
  chantinh: ['Slow and wide. Walk around him and never let him corner you.', 'Used to eat one villager a year. Now on a diet: heroes only.'],
  nhannguu: ['He stops to aim, then runs straight. One step aside and he tires himself out.', 'Grew up in a maze. Still cannot give directions.'],
  rider: ['Every charge ends in a ring of pumpkins. Dodge far, then look for the gap.', 'Lost his head in the war. Keeps spares from the grocery store.'],
  golem: ['He stands still to punch. The cracks run straight at you, so walk sideways.', 'Carved from one block of jade. Priceless. Please break him gently.'],
  tho: ['He heals everyone near him. Take him out first.', 'Lives on the moon and pounds medicine. Or rice cakes, depending on who you ask.'],
  terra: ['The shield stops three hits of any size. Burn and poison go right through.', 'One of 8,000 buried with the First Emperor. Nobody told them the shift was over.'],
  toad: ['It follows the edge for 15 seconds, then leaves. Cut across the middle.', 'In Vietnam the toad is Heaven’s uncle. That explains the money.'],
  mochi: ['It pops into two small ones. Keep swinging after the first pop.', 'The Moon Rabbit was pounding it. It escaped.'],
  magpie: ['It takes three gems and runs. Catch it and it pays back one extra.', 'Once a year magpies build a bridge so two lovers can meet. This one charges a toll.'],
  dokk: ['It throws at where you are going. Turn around and the club hits nothing.', 'Loves wrestling, buckwheat jelly and picking fights after both.'],
  cerb: ['He holds still for three volleys. Hit him then, because next he runs.', 'His name may have meant “Spot”. Three heads, and all of them come when called.'],
  wheel: ['It winds up, then rolls straight for two seconds. Let it pass, then hit it.', 'An oxcart wheel with a face. Nobody remembers the cart.'],
  banshee: ['She needs a second to scream. Step back, or finish her and it never comes.', 'Her wail means someone will die. She says it is karaoke.'],
  moai: ['It lands where you are heading, then the ground cracks around it. Turn back.', 'Easter Island says the statues walked into place. Nobody mentioned jumping.'],
  lion: ['The firecracker needs a second and hurts monsters too. Walk away from it.', 'Two dancers in one suit. The back half wants a raise.'],
  snow: ['Lead it to the edge. It smashes into the wall and sits there dizzy.', 'Built with one carrot, two rocks and no plan to stop.'],
  scat: ['Hit it and it jumps to your other side. It can only do that twice.', 'It was in the box and it was not. Mostly it was behind you.'],
  jarman: ['It waits until you come close. Hit the jar from far away.', 'Forty thieves hid in jars to rob Ali Baba. One never got the signal.'],
  puffy: ['Its spores hurt everyone. Pop it right next to its friends.', 'Not angry. Just damp.'],
  mada: ['She drags one step at a time. Run far enough and the hair snaps.', 'Drowned spirits pull someone in to take their place. She would settle for conditioner.'],
  tanuki: ['The steam needs a second and burns monsters too. Step out and let it cook.', 'A tanuki once became a tea kettle to repay a friend. Then someone lit the stove.'],
  pawn: ['After 13 seconds it becomes a knight. Until then it only strikes diagonally.', 'Read half a book about ambition.'],
  knave: ['It marks its landing spot a second early. Just do not be there.', 'Works nights. Of course he does.'],
  stick: ['It gets up once, somewhere else. Count two falls before you relax.', 'A water puppet with no strings attached. There is a pole, though.'],
  croak: ['It comes up where you are heading. Turn when it dives.', 'Ordered as a sandwich. Took it personally.'],
  sala: ['Its trail catches fire a second later and burns monsters too.', 'People thought salamanders were born in fire. This one only rents.'],
  crab: ['It slides sideways, but the pinch goes straight. Step aside when it stops.', 'Cannot walk forward. Calls it a lifestyle.'],
  pinata: ['Six slow candies fly out, then two gems are yours. Hit it from far away.', 'Smiles at every party. Remembers every stick.'],
  carpet: ['It aims for half a second before it swoops. One step aside is enough.', 'Used to fly princes around. Not one tip.'],
  stump: ['The roots come in a line. Walk across the line, not along it.', 'Has been talking since the last ice age. No time for questions.'],
  bait: ['A gem lying all alone is bait. Keep your distance or hit it first.', 'Deep-sea fish. Shallow personality.'],
  neck: ['The bite is one long line after a short pause. Step out of it.', 'Normal all day. At night the neck goes for a walk without her.'],
  ptiger: ['Poke it hard once. After that it is just paper.', 'Folded for the Mid-Autumn parade. Still waiting for its big moment.'],
  puffin: ['They cannot brake. Step aside and let the whole train slide past.', 'Blows the house down on weekends.'],
  oar: ['It needs almost a second to swing. Stay out of its reach.', 'Rowed all the way to Valhalla. Forgot to get out.'],
  chill: ['It hardly fights, it just slows you down. Take it out from outside the ring.', 'Got so angry he froze. Has been simmering at −40 ever since.'],
  troll: ['Do not let it touch you. Your gems come back when it falls.', 'Three goats crossed his bridge for free. Never again.'],
  dung: ['The bigger the ball, the sooner the kick. Hit it while the ball is small.', 'Egyptians thought a beetle rolled the sun across the sky. This one is in training.'],
  asp: ['It aims at where you are going. Turn around and the puddle lands behind you.', 'Cleopatra never left a review.'],
  sandw: ['Find her first. Monsters you ran away from come back right next to you.', 'Comes with ham, cheese and a curse.'],
  sphinx: ['The second beam goes where you ran after the first one. Turn back.', 'Asked one riddle for a thousand years. Someone finally googled it.'],
  chick: ['Smash the egg within three seconds. It cannot come back a third time.', 'A phoenix is reborn every 500 years. A chick has no patience.'],
  volc: ['Four rocks land around you, one after another. Walk out between two rings.', 'Counts to ten. Never gets past four.'],
  dino: ['The front is all horns. It turns slowly, so walk around and hit the back.', 'Carries dynamite on its back. Nobody asked why.'],
  trex: ['After the roar every monster near it runs faster. Keep it away from a crowd.', 'The arms are short. The reviews are shorter.'],
  jelly: ['The wire only burns half of the time. Cross while it is dotted, or drop one of them.', 'No brain, no heart, two hundred followers.'],
  siren: ['Her notes swing from side to side. Stand between two of them.', 'Sailors crashed for her song. Critics called it a hit.'],
  blow: ['It grows with every hit and then spits ten spikes. Finish it fast or back off.', 'Takes everything personally.'],
  kraken: ['Three arms, and each one aims again. Keep walking to one side.', 'Two of the eight arms are on vacation.'],
  skull: ['The faster it runs, the worse it turns. Let it get dizzy, then hit it.', 'Made of sugar for the Day of the Dead. Ate the leftovers.'],
  cact: ['It opens its arms before it jumps. Leave a gap and it hugs the air.', 'Just wants to connect.'],
  axo: ['Leave it alone and it heals. Pick one and finish it.', 'Can grow back a leg, a tail and a bad mood.'],
  arma: ['Weapons bounce off the ball. After the third bounce it is dizzy and soft.', 'Children in Brazil kicked him around once. He learned the rules.'],
  change: ['The coins stack up again after three seconds. Catch one and the stack is smaller.', 'Lives between the sofa cushions of a sultan.'],
  blade: ['It flies the red curve and comes back. Stand inside the curve.', 'Left the army to work on itself.'],
  skey: ['Walk out of the ring before the padlock lands, or a weapon goes quiet.', 'Opens every door in the vault. Closes them behind you.'],
  rocky: ['It flies right over you and drops rocks on its way. Step off the line.', 'Sindbad once rode on her leg. She still charges for the trip.'],
  doll: ['Three dolls, each one smaller and faster. Save a wide swing for the last.', 'Has a lot going on inside.'],
  mobil: ['Two more come out every time she sits down. Knock while the door is shut.', 'Belongs to a witch who lost the lease.'],
  mosq: ['After a bite it flies off with a full tank. Swat it on the way in.', 'Never invited. Always there first.'],
  nana: ['Watch the floor, not the banana. One peel sends you sliding.', 'Fell for its own trick twice.'],
  fishy: ['Your attacks slow down inside the smell. Hit it from outside or be quick.', 'Pickled for eleven months. Proud of every one.'],
  buff: ['It turns while it charges. Wait for it to come close, then step aside.', 'Plowed the same field for nine years. Asked for a day off once.'],
  fallg: ['Count to four. It gets back up three times.', '“Fall seven times, get up eight.” He stopped at three. Knees.'],
  oni: ['The first circle is a joke, the second one hurts. Save your legs for it.', 'Gets chased out with beans every February. Laughs about it all year.'],
  tea: ['The tea flies out in a spiral. Walk around the pot with it.', 'Six o’clock forever. Nobody washes the cups.'],
  hatt: ['Only the real hat grows rabbit ears when it throws. Hit that one.', 'One size fits all. Three sizes fit nobody.'],
  grin: ['When only the smile is left, it is on its way behind you. Turn around.', 'The cat left. The smile had other plans.'],
  humpty: ['Three hops, three puddles. After the last one he sits there dizzy.', 'All the king’s horses tried to fix him. Horses.'],
  carpe: ['It lands on the other side of you. Do not walk under it.', 'Carps that jump the gate become dragons. This one is on attempt forty.'],
  strng: ['You cannot walk away from him, so walk around him. The string snaps in five seconds.', 'The puppets on this stage work for him. He says.'],
  fanfa: ['The wind only blows one way. Step to the side.', 'Reads every letter. Answers all of them with wind.'],
  dragp: ['Do not cross its body. Only the head takes hits.', 'It takes six dancers to walk it. They voted left, right and lunch.'],
  vip: ['The guards near him take his hits. Clear them first.', 'Famous for being guarded. Nobody knows what he does.'],
  typo: ['Always in a hurry, always in a crowd. One wide swing clears a line.', 'Was meant to be “hero”. Came out “hreo”.'],
  nibble: ['It eats loose pages. Squash it and they fall out.', 'Finished 300 novels. Only liked the glue.'],
  wyrm: ['It dives and comes up right below you. Keep walking until it does.', 'Guards a library card that expired in 1412.'],
  holy: ['In its rage nine spokes of fire spin out. Stand between two of them.', 'Legend says a flood buried its den and left West Lake in Hanoi. It wants the deposit back.'],
  jotun: ['Every ring he sends out has a gap. Find it before you run.', 'Thor’s favorite target. Has kept every appointment since.'],
  anubis: ['The light falls in rows, then in columns. Find a gap, then move.', 'Weighs hearts against a feather. Has never once cleaned the scale.'],
  dragon: ['The fire takes both sides first, then the middle. Cross over in between.', 'Sleeps on gold and complains about its back.'],
  quetz: ['Every wall of feathers has a hole. Go through it, not around.', 'Gave people corn and the calendar. Deadlines were his idea too.'],
  tide: ['When he floods the field, get inside the bubble.', 'Lost a bride to the mountain once. Sends a flood about it every year.'],
  ifrit: ['His coins roll in rows. When he goes up in smoke, start moving.', 'Spent 300 years in a bottle planning gifts, then another 100 planning this.'],
  kosch: ['While the egg walks, he barely feels a thing. Step on the egg.', 'His death is in a needle, in an egg, in a duck, in a hare, in a chest. No backup.'],
  croc: ['His death roll is five bites, always ahead of you. Turn back after each one.', 'A hermit of the Mekong Delta kept him on a chain. It broke on a stormy night.'],
  gasha: ['The closing ribs leave one way out, toward the middle.', 'Made from the bones of people who starved. Not big boned. Many boned.'],
  queen: ['One color of tile blows up, then the other. Cross over after the first.', 'Shouted “Off with their heads!” all day. In the book nobody ever lost one.'],
  teu: ['The cage of poles always has a door. Look for it right away.', 'Opens every water puppet show with a joke. The same one for 900 years.'],
  clayp: ['It circles, freezes for a moment, then dives straight. Step sideways.', 'Baked by a potter who missed the message about real pigeons.'],
  goose: ['After every bump it runs off to sulk. Hit it then.', 'Princess My Chau left goose feathers behind to mark her way. The goose never got them back.'],
  snail: ['Stand behind a wall and the mail bounces.', 'The citadel is shaped like a snail shell. He says the king owes him a royalty.'],
  wallf: ['It cannot leave its wall. Stand far away or wait for the turn.', 'Came to the party in 208 BC. Has not talked to anyone yet.'],
  roost: ['It stops for a second before crowing. One big hit keeps the walls still.', 'The spirit of a white rooster kept knocking down the citadel at night. Now he does mornings.'],
  spyy: ['Catch the thief and the crossbow works again. The arrow shows you where.', 'Trong Thuy stole the magic trigger for his father. This one is still waiting for a thank you.'],
  rampg: ['Let it charge past you. It leaves a hole in the wall, and you can use it too.', 'Was hired to test the walls. The report was very short.'],
  kimquy: ['The path glows before the shell rolls. Quakes stop at walls, so hide behind one.', 'Lent a claw to King An Duong Vuong and a sword to King Le Loi. Got one of them back.'],
  editor: ['When he crosses out a weapon, pick it up off the floor.', 'Cut his own life story down to one word: “No.”'],
};
// Tướng: chuyện gốc, viết ngắn và đúng tích
const LEGENDS = {
  giong: 'A three-year-old who had never said a word asked for an iron horse, ate all the rice in the village and grew into a giant overnight.',
  tam: 'Her stepfamily got rid of her four times. She came back as a bird, a tree, a loom and a golden fruit.',
  thachsanh: 'His lute talked a whole army out of a war. Then one tiny pot of rice fed all of them.',
  samurai: 'In iaido you draw, cut and put the sword away in one breath. Most of the art is the waiting.',
  viking: 'Berserkers wore bear skins, chewed on their shields and felt nothing until the next morning.',
  caoboi: 'Careful gunslingers loaded five rounds and left one chamber empty. He heard “five” and got offended.',
  xacuop: 'Egyptians wrapped a scarab in with the dead for luck. Someone packed him the whole colony.',
  ngokhong: 'He plucks a hair, blows on it, and there is another Monkey King. Barbers hate him.',
  lucha: 'El Santo wore his silver mask for more than forty years and was buried in it.',
  robin: 'People have sung about him for over 600 years. Not once did a ballad mention a refund.',
  gorgon: 'Perseus could only beat her by watching a polished shield. Hence the no-mirror policy.',
  dracula: 'He sailed to England in 1897 with fifty boxes of dirt. Customs had questions.',
  piper: 'In 1284 the town of Hamelin refused to pay him for the rats. He sent a different kind of bill.',
  baba: 'Her hut walks on chicken legs. She flies in a mortar and steers with the pestle.',
  anansi: 'He tricked a python, a leopard and a nest of hornets, and won every story in the world from the sky god.',
  cuoi: 'His healing banyan pulled itself up and floated to the moon. He held on to the roots and went along.',
  curu: 'Curupira’s feet point backward. Hunters who follow the tracks walk the wrong way for days.',
  charm: 'Cobras hardly hear the music. They follow the swaying pipe, waiting for one mistake.',
  seoul: 'In a pungmul band you drum, dance and spin the ribbon on your hat. All at once, uphill.',
  zade: 'She stopped every story at the best part. After a thousand and one nights the king forgot to be angry.',
  rip: 'He lay down for a nap and slept for twenty years. He missed the American Revolution.',
  midas: 'The golden touch also worked on his lunch. He washed the wish off in a river.',
  sisy: 'He cheated death twice. The gods gave him a hill, a boulder and all the time in the world.',
  pino: 'In the 1883 book he flattens the talking cricket with a hammer. In chapter four.',
  son: 'Every year the water rises for his bride. Every year he lifts his mountain a little higher.',
  thumb: 'The smallest of seven brothers walked off with an ogre’s seven-league boots and became the king’s mailman.',
  frank: 'The creature never got a name. Frankenstein is the student who made him, screamed and ran out of the room.',
  cupid: 'The Romans gave him two kinds of arrows. Gold ones start love, lead ones end it. He was told to label them.',
  hem: 'The brave little tailor swatted seven flies in one blow, wore the words on his belt and let the giants assume the rest.',
  bamboo: 'In the Vietnamese tale The Hundred-Knot Bamboo, a farmhand is promised a bride if he finds a bamboo with a hundred joints. A magic phrase joins the pieces, and another lets them go.',
  hyde: 'In the 1886 novel, a doctor drinks a potion to split off his worst side. The worst side turned out to be the one with energy.',
  bom: 'A rich man offered three cows, nine buffaloes, a pond of fish and a raft of timber for his fan. He said yes to a ball of sticky rice.',
};
const WHO = {
  genie: 'In the oldest version Aladdin’s genie had no three-wish limit. That came with the union.', sphinx: 'She asked travelers at Thebes one riddle for years. The answer was “a person”.', carp: 'Vietnamese kitchens set a carp free every year so the Kitchen God has a ride to heaven.',
  smith: 'Smith gods limp in Greek and Norse tales alike. He blames the anvil.', lepre: 'Leprechauns are shoemakers. The gold is a side business.', norn: 'One of three sisters who water the World Tree and settle everyone’s fate before lunch.',
  turtle: 'The Golden Turtle once took a magic sword back from a king in the middle of Hanoi. He still lends.', tao: 'A week before Lunar New Year he flies to heaven and reports on the whole family.', tooth: 'In Spain and France a mouse does this job. There may be a merger.',
  yeti: 'Climbers photographed his footprints in 1951. He was only going out for milk.', sand: 'He sprinkles sand so children fall asleep. Nobody does it for him.', dealer: 'They say Robert Johnson met him at a crossroads and came back playing the blues.',
  dia: 'The Earth God sits on the floor of Vietnamese shops. Black coffee keeps him in a good mood.', lotto: 'Walks more miles a day than any hero in this game.', reaper: 'The scythe is for wheat. It is a long story.',
  hare: 'Lost to a tortoise about 2,600 years ago. Still asking for the replay.', pan: 'It was a jar, not a box. A translator mixed it up 500 years ago.', cthu: 'Sleeps in a sunken city and dreams. The dreams have an agenda.', tailor: 'Sold an emperor a suit made of nothing. One child gave it a bad review.',
};
