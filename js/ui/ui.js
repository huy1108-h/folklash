// Menu, shop, tài năng, HUD, bảng chi tiết và điều khiển.
// Nguyên tắc: hình + con số trước, một câu thật ngắn, bấm vào mới hiện mô tả đầy đủ.
const $ = id => document.getElementById(id);
PAGES.splice(0, PAGES.length, ...Object.keys(FOES).filter(k => !k.endsWith('0') && k !== 'dummy')); ACH.find(a => a.id === 'zoo').need = PAGES.length; // file này nạp cuối nên quái của mọi map đã có đủ
const store = { get() { try { return JSON.parse(localStorage.tuxu || '{}'); } catch { return {}; } }, set(o) { try { localStorage.tuxu = JSON.stringify({ ...this.get(), ...o }); } catch { } } };
G.noBanter=!!store.get().noBanter;
let fresh = 0, chosen = 'giong', info = null, save = null, toastT, back = null;
const show = id => { hush(); if (id !== 'hud' && id !== 'pause') leaveGym(); $('shop').inert = $('talent').inert = $('start').inert = $('menu').inert = $('ach').inert = false; for (const k of ['start', 'menu', 'maps', 'ach', 'shop', 'talent', 'hud', 'pause', 'end', 'daily', 'pets', 'sets']) $(k).hidden = !(k === id || (k === 'hud' && id === 'pause')); closeInfo(); if (id !== 'hud' && id !== 'pause') $('toast').classList.remove('on'); $('gymExit').hidden = id !== 'hud' || !G.run?.gym || !!G.run.room; $('news').classList.toggle('low', id === 'hud'); setStage(id === 'start' ? 'start' : id === 'menu' ? 'pick' : '', id === 'menu' ? chosen : ''); };
function toast(s) { if (G.manual) return; $('toast').textContent = s; $('toast').classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => $('toast').classList.remove('on'), 1200); }
const keepSave = () => { save = JSON.parse(JSON.stringify(G.run)); setRun(save); };
let savedAt = 0;
function keepFight(quiet) { // lưu cả trận đang đánh: mỗi giây một lần, và ngay khi tạm dừng hay đóng trang
  if (G.manual || gymHeld || G.phase !== 'fight' || W.over) return; savedAt = performance.now(); save = { ...JSON.parse(JSON.stringify(G.run)), fight: freezeFight() }; setRun(save, quiet);
}

/* ---------- mảnh ghép giao diện ---------- */
const ic = (id, label = '') => `<img class="ic" src="${iconSrc(id, 44)}" alt="${label}"${label ? ` title="${label}"` : ''}>`;
const num = (v, t) => { const a = Math.abs(v), s = t === '%' ? Math.round(a * 100) + '%' : String(Math.round(a * 100) / 100); return (v < 0 ? '−' : '+') + s; };
const chip = (icon, text, cls = '', label = '') => `<span class="chip ${cls}">${ic(icon, label)}${text}</span>`;
const chips = st => Object.entries(st).filter(([k, v]) => STAT[k] && v !== undefined).map(([k, v]) => chip(STAT[k][0], num(v, STAT[k][2]), v < 0 ? 'neg' : 'pos', STAT[k][1])).join('');
const setBadge = q => `<span class="sb ${q}" title="${SETS[q].name}">${ic('s_' + q, SETS[q].name)}</span>`;
const stars = lv => lv === 5 ? '<span class="stars tune-v" aria-label="Level 5">V</span>' : `<span class="stars" aria-label="Level ${lv}">${'<i></i>'.repeat(lv)}</span>`;
const sec = x => x.toFixed(1) + 's';
const gunChips = (id, lv, T = 0) => chip('i_dmg', Math.round(WEAPONS[id].dmg * CFG.lvDmg[lv - 1] * (1 + (T.dmg || 0))), T.dmg ? 'pos' : '', 'Damage') + chip('i_as', sec(WEAPONS[id].cd * CFG.lvCd[lv - 1] / (1 + (T.as || 0))), T.as ? 'pos' : '', 'Time between attacks') + (T.crit || T.range ? chips({ crit: T.crit, range: T.range }) : '');
const fxChip = id => { const f = WEAPONS[id].fx; return f ? `<span class="chip fx">${ic(FXS[f[0]][1], FXS[f[0]][0])}</span>` : ''; };
const PLAY = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 3l15 9-15 9z" fill="currentColor"/></svg>';

/* ---------- start menu ---------- */
let logo;
const knob = (act, on, text, icon, lv) => { const s = lv === 1 ? 'low' : on ? 'on' : 'off'; return `<button class="knob ${on ? '' : 'off'}" data-act="${act}" aria-pressed="${!!on}" aria-label="${text}: ${s}" title="${text}: ${s}">${icon}<span>${text}</span>${lv === undefined ? '' : `<i class="lv lv${lv}"></i>`}</button>`; };
const SND = '<svg viewBox="0 0 12 12" width="24" height="24" shape-rendering="crispEdges" aria-hidden="true"><path d="M1 4h2v4H1zM3 3h1v6H3zM4 2h1v8H4zM5 1h1v10H5zM7 4h1v4H7zM9 2h1v8H9z" fill="currentColor"/></svg>';
const NOTE = '<svg viewBox="0 0 12 12" width="24" height="24" shape-rendering="crispEdges" aria-hidden="true"><path d="M4 1h7v2H4zM4 1h1v8H4zM10 1h1v7h-1zM2 8h3v3H2zM8 7h3v3H8z" fill="currentColor"/></svg>';
const FULL = '<svg viewBox="0 0 12 12" width="24" height="24" shape-rendering="crispEdges" aria-hidden="true"><path d="M1 1h4v1H2v3H1zM7 1h4v4h-1V2H7zM1 7h1v3h3v1H1zM10 7h1v4H7v-1h3z" fill="currentColor"/></svg>';
const knobs = () => knob('mute', !G.mute, 'Sound', SND, level('mute', 'soft')) + knob('music', !G.quietMusic, 'Music', NOTE, level('quietMusic', 'softMusic')) + knob('sets', true, 'Settings', GEAR);
function drawStart() { // nút lớn, kệ năm chế độ (mỗi chế độ một bức tranh), rồi Awards, Book và Market
  $('start').classList.toggle('has', !!RUN.run); $('start').innerHTML = `${purse()}<div class="knobs">${knobs()}${holBtn()}</div><h1><img class="logo" src="${logo ||= logoURL()}" alt="Folklash"></h1><nav>${RUN.run ? `<button class="gold go cont" data-act="continue">${img(lookOf(RUN.run), 100)}<span>Continue<small>${waveName(RUN.run)}</small></span></button><button class="newg" data-act="menu">New game</button>` : `<button class="gold go" data-act="menu">${PLAY}Play</button>`}<div class="shelf">${shelfHTML()}</div><div class="startProgress"><button class="cups c1" data-act="ach">${ic('cup')}Awards${claimable() ? `<b>${claimable()}</b>` : ''}</button><button class="cups questDoor" data-act="quests">${ic('quest_scroll')}Quests</button></div><button class="cups c2" data-act="book">${ic('book')}Book${giftsDue() ? `<b>${giftsDue()}</b>` : ''}</button><button class="cups marketDoor" data-k="market" data-info="market" aria-label="Market">${ic('market_stall')}Market</button><button class="cups luckyDoor" data-k="lucky" data-info="lucky">${ic('lucky_ticket')}<span>Lucky Draw</span></button></nav><small>Fire, snow and petal effects: pixelfx (MIT)</small>`; hangArt();
}
function shelfHTML() {
  const t = taleOf(dayKey()), done = taleDone(dayKey()), n = pageCount(), pg = STORY[Math.min(n, THE_END)], T = TALL[Math.max(0, TALL.findIndex((q, i) => tallOpen(i) && !tallWon(i)))], me = tourHero(), stars = tourBest(me), won = ic('i_check', 'Won');
  const tile = (act, name, map, who, tag, tip, c = '') => `<button class="tile ${c}" ${act} aria-label="${tip}"><span class="pic"><img class="bg" data-art="${map}" alt="">${img(who, 100)}</span><b>${name}</b>${tag ? `<em>${tag}</em>` : ''}</button>`;
  return tile('data-act="story"', 'Story', pg.map || 'court', pg.star || 'giong', n < PAGES12 ? `${n}/${PAGES12}` : pageWon(THE_END) ? won : ic('redpen'), `Story, ${n} of ${PAGES12} pages`)
    + tile('data-act="daily"', 'Today', t.map, t.char, done ? won : `+${DAILY_COIN}${ic('coin')}`, `Tale of the day${done ? ', won' : `, first win ${DAILY_COIN} coins`}`, done ? '' : 'due')
    + tile('data-act="talls"', 'Tall Tales', T.map, T.char, tallCount() < TALL.length ? `${tallCount()}/${TALL.length}` : won, `Tall Tales, ${tallCount()} of ${TALL.length}`)
    + tile('data-act="tours"', 'On Tour', Object.keys(FEEL[me]).find(m => ![pg.map, t.map, T.map].includes(m)), me, stars ? ic('g_star') + stars : '', `Home and Away${stars ? `, best ${stars} stars` : ''}`)
    + tile('data-act="rushes"', 'Boss Rush', RUSH[META.st.rushN % RUSH.length || 0], MAPS[RUSH[META.st.rushN % RUSH.length || 0]].boss, rushOpen() ? rushBest() ? won : META.st.rushN ? `${META.st.rushN}/${RUSH.length}` : '' : ic('i_lock'), rushOpen() ? 'Boss Rush' : 'Boss Rush, locked', rushOpen() ? 'boss' : 'boss shut');
}
// Tranh nền của các thẻ: bức nào chưa vẽ thì vẽ dần sau khi màn đã hiện, để bấm nút không bị khựng
function hangArt() { const L = [...document.querySelectorAll('img[data-art]')]; for (const e of L) if (thumbs[e.dataset.art]) { e.src = thumbs[e.dataset.art]; e.removeAttribute('data-art'); } const n = L.find(e => e.dataset.art); if (n) setTimeout(() => { if (n.isConnected && n.dataset.art) mapThumb(n.dataset.art); hangArt(); }, 24); }
const purse = () => `<span class="wallet" role="img" aria-label="${coins()} coins">${ic('coin')}${coins()}</span>`;
const waveName = r => r.won ? 'Boss beaten' : r.vil ? VILS[r.vil].name : isStory(r) ? `Page ${r.story + 1}` : r.rush ? `Boss ${r.rush.n + 1}/${RUSH.length}` : isTour(r) ? `Stop ${stopAt(r) + 1}/${STOPS.length}` : isBoss(r.wave) ? 'Boss' : 'Wave ' + (r.wave + 1);
// Vào lại ván đang dở, đúng chỗ đã thoát: giữa trận, lúc chọn kỹ năng, hoặc ở shop
function enterRun(r) { const { fight, won, ...run } = JSON.parse(JSON.stringify(r)); G.run = run; recordRunWildRecipes(run); if (won) { startFight(); if (fight) thawFight(fight); goEndless(); } else if (fight) go(fight); else if (r.pick === 'meet') openMeet(); else if (r.pick === 'relic') openRelic(); else if (r.pick === 'road') openRoads(); else if (r.pick === 'nem') openNem(); else if (r.pick === 'ceo') openCeo(); else if (r.pick === 'stop') openStops(); else if (r.pick) openTalent(); else if (r.wave && !r.vil) toShop(); else go(); }
function continueRun() { const r = goodRun(RUN.run); if (r) enterRun(r); else { setRun(null); openStart(); } }
function openStart() { G.phase = 'menu'; save = null; gather(); drawStart(); show('start'); }
const atHome = f => { if ($('start').hidden) openStart(); f(); }; // mở một bảng trên màn chính, đang ở đâu cũng được
const redraw = act => { if (!$('start').hidden) { drawStart(); $('start').querySelector(`[data-act=${act}]`).focus(); } else drawPause(); };
// Phím: mũi tên đổi nhân vật, Enter vào trận, Esc quay lại
function menuKeys(e) {
  if (info || e.repeat) return false; const enter = e.code === 'Enter' || e.code === 'Space', on = document.activeElement?.tagName === 'BUTTON' && document.activeElement.offsetParent !== null;
  if (!$('pets').hidden) { if (e.code === 'Escape') { closePets(); return true; } return false; }
  if (!$('sets').hidden) { if (e.code === 'Escape' || e.code === 'KeyP') { if (!e.repeat) { if (e.code === 'Escape' && $('sets').querySelector('[data-set=stats-back]')) backToStatsSettings(); else closeSets(); } return true; } return false; }
  if (!$('daily').hidden) { if (e.code === 'Escape') { closeDaily(); return true; } return false; }
  if (!$('start').hidden) { if (enter && !on) { $('start').querySelector('.go').click(); return true; } return false; }
  if (e.code === 'Escape' && !$('ach').hidden) { if (tab === 'book' && page !== 'top') toCover(); else openStart(); return true; } if (!$('maps').hidden) { if (e.code === 'Escape') { openMenu(); return true; } if (enter && document.activeElement?.dataset.map === spot) { embark(); return true; } }
  if ($('menu').hidden) return false; const k = clsHeroes(), s = { ArrowLeft: -1, ArrowRight: 1, KeyA: -1, KeyD: 1 }[e.code];
  if (s) { $('menu').querySelector(`[data-char=${k[(k.indexOf(chosen) + s + k.length) % k.length]}]`).click(); return true; } if (e.code === 'Escape') { openStart(); return true; }
  if (enter && (!on || document.activeElement.dataset.char)) { pickHero(); return true; } return false;
}

/* ---------- chọn nhân vật ---------- */
const backBtn = (act, label) => `<button class="back" data-act="${act}" aria-label="${label}"><svg viewBox="0 0 12 12" width="24" height="24" shape-rendering="crispEdges"><path d="M7 1h2v2H7zM5 3h2v2H5zM3 5h2v2H3zM5 7h2v2H5zM7 9h2v2H7z" fill="currentColor"/></svg></button>`;
const priceTag = n => `${ic('i_lock')}${ic('coin')}${n}`;
function pickHero() { if (ownsHero(chosen)) return openMaps(); if (buyHero(chosen)) { S.up(); checkAch(); drawMenu(); setStage('pick', chosen); $('menu').querySelector('.go').focus(); } }
function openMenu() { G.phase = 'menu'; save = null; $('menu').innerHTML = ''; const r = store.get(); if (CHARS[r.char]) chosen = r.char; show('menu'); drawMenu(); }
// Ba vũ khí khởi đầu: bấm để chọn, bấm lại món đang chọn để xem chi tiết
function gunRow() {
  const now = startGun(chosen), n = heroWaves(chosen);
  return `<div class="guns" role="group" aria-label="Starting weapon">${STARTERS[chosen].map((g, i) => { const on = gunOpen(chosen, i), w = WEAPONS[g].name; return `<button data-start="${g}" data-k="sg${g}" aria-pressed="${on && g === now}" class="${on ? '' : 'shut'}" aria-label="${on ? w : `${w}, locked. Clear ${START_AT[i]} waves with ${CHARS[chosen].name}, ${n} done`}">${img(g, 100)}${on ? '' : `<em>${ic('i_lock')}${n}/${START_AT[i]}</em>`}</button>`; }).join('')}<b>${WEAPONS[now].name}</b></div>`;
}
function takeStart(g) {
  const i = STARTERS[chosen].indexOf(g); if (!gunOpen(chosen, i) || g === startGun(chosen)) return openInfo('w:' + g + ':' + i);
  store.set({ guns: { ...store.get().guns, [chosen]: g } }); S.buy(); const t = $('menu').scrollTop; drawMenu(); $('menu').scrollTop = t; $('menu').querySelector(`[data-start=${g}]`).focus({ preventScroll: true });
}
// Thay nội dung mà giữ lại chỗ nào không đổi: dựng lại cả màn thì mấy chục tấm hình phải nạp lại, nhìn như chớp tắt
function patch(box, html) { const t = document.createElement('template'); t.innerHTML = html; graft(box, t.content); }
function graft(a, b) {
  const A = [...a.childNodes], B = [...b.childNodes]; B.forEach((n, i) => {
    const o = A[i]; if (!o) return a.append(n); if (o.nodeName !== n.nodeName) return o.replaceWith(n); if (n.nodeType !== 1) { if (o.data !== n.data) o.data = n.data; return; }
    for (const { name } of [...o.attributes]) if (!n.hasAttribute(name)) o.removeAttribute(name); for (const { name, value } of n.attributes) if (o.getAttribute(name) !== value) o.setAttribute(name, value); graft(o, n);
  }); for (const o of A.slice(B.length)) o.remove();
}
function drawMenu() {
  if (clsOn && classOf(chosen) !== clsOn) clsOn = '';
  const was = $('menu').querySelector('.chars')?.scrollLeft, moon = nightOn(chosen), c = moon ? NIGHTS[chosen] : CHARS[chosen], won = META.st.hero || {};
  patch($('menu'), `<header>${backBtn('home', 'Back to start menu')}<h1>Choose a hero</h1>${purse()}</header>
  <section class="hero"><button class="big" data-info="c:${chosen}" aria-label="Details: ${c.name}"></button><div class="side"><div><button class="petb ${petNow() ? '' : 'none'}" data-act="pets">${img('pet_' + (petNow() || 'cat'), 100)}Pets</button><button class="petb fitb" data-act="fits">${img(nightKey(chosen), 100)}Outfits</button><button class="petb campb" data-act="camp">${img('hoama', 100)}Camp${campSum() ? `<small>${campSum()}/${CAMP_ALL}</small>` : ''}</button></div><div>${nightBtn(chosen)}${pinBtn()}</div></div>
    <div class="tx"><small>${moon ? c.job : c.from}${clsTag(chosen)}</small><h2>${moon ? c.title : c.name}</h2><p>${c.s}</p>${gunRow()}<div class="chips">${chips(c.st)}${(c.ex || []).map(([i, t]) => chip(i, t, 'neg')).join('')}</div>
    <div class="row">${ownsHero(chosen) ? `<button class="gold go" data-act="start">${PLAY}Choose</button>` : `<button class="gold go" data-act="start" aria-label="Unlock ${c.name} for ${HERO_PRICE[chosen]} coins" ${coins() < HERO_PRICE[chosen] ? 'disabled' : ''}>Unlock ${ic('coin')}${HERO_PRICE[chosen]}</button>`}<button class="more" data-info="c:${chosen}" aria-label="Details: ${c.name}">?</button><button class="more try" data-act="gym" aria-label="Practice with ${c.name}">Try</button></div></div></section>
  ${clsNav()}<section class="chars ${clsOn ? 'few' : ''}">${clsTurn()}${clsHeroes().map(id => [id, CHARS[id]]).map(([id, q]) => `<button class="char${ownsHero(id) ? '' : ' locked'}${rarCls({ ra: heroRank(id) })}" data-char="${id}" aria-label="${q.name}${ownsHero(id) ? '' : ', locked'}" aria-pressed="${id === chosen}">${img(id, 100)}${rarPips({ ra: heroRank(id) })}${won[id] ? `<i>${ic('i_check', 'Won')}</i>` : ''}${ownsHero(id) ? '' : `<em>${ic('coin')}${HERO_PRICE[id]}</em>`}<s>${clsIc(id, 0)}</s></button>`).join('')}</section>`);
  const L = $('menu').querySelector('.chars'), on = L.querySelector('[aria-pressed=true]'), to = on.offsetLeft - L.offsetLeft - L.clientWidth / 2 + on.offsetWidth / 2; if (was === undefined || calm || clsOn) L.scrollLeft = to; else { L.scrollLeft = was; L.scrollTo({ left: to, behavior: 'smooth' }); } // dải vuốt ngang: tướng đang chọn nằm giữa
}
/* ---------- chọn map ---------- */
let spot = 'drum';
function openMaps() { G.phase = 'menu'; const m = store.get().map; spot = MAPS[m] ? m : 'drum'; drawMaps(); show('maps'); $('maps').scrollTop = 0; $('maps').querySelector('.go').focus({ preventScroll: true }); }
// Trên là map đang chọn (tướng của mình đứng trước trùm), dưới là 12 ô nhỏ, cuối là độ khó và nút Play: điện thoại nhìn một lần là hết
function drawMaps() {
  const m = MAPS[spot], open = mapOpen(spot), win = stampOf(spot), poor = !open && coins() < m.price, live = homies(spot), foe = nemOn(spot), live1 = foe && !live.includes(foe.k) ? [foe.k, ...live] : live, who = q => `${nemFull(q)}, ${JOBT[q.rk].name}`;
  const mark = (on, icon, tip) => `<i class="${on ? 'on' : ''}" title="${tip}" role="img" aria-label="${tip}">${icon}</i>`;
  $('maps').innerHTML = `<header>${backBtn('menu', 'Back to heroes')}<h1>Choose a map</h1>${purse()}</header><section class="atlas"><div class="spot ${open ? '' : 'locked'}"><div class="vs"><img class="view" src="${mapWide(spot)}" alt="${FOES[m.boss].name}">${img(nightKey(chosen), 130)}<div class="marks">${mark(win, win > 1 ? ic('i_skull') + (win - 1) : ic('i_check'), win > 1 ? `Won at Danger ${win - 1}` : win ? 'Won' : 'Not won yet')}${mark(lootOpen(m.boss), ic(TROPHY[m.boss]), lootOpen(m.boss) ? ITEMS[TROPHY[m.boss]].name : 'Beat the boss for its trophy')}${inOnIt() ? mark(doorSeen(spot), ic('door'), doorSeen(spot) ? ROOMS[spot].name : 'Something is hidden here') : ''}</div></div>
    <div class="about"><h2>${m.name}</h2><em>${ic('coin', 'Coins')}×${m.coin}</em><p>${m.s}</p><div class="lives" aria-label="Who lives here">${live1.map(k => k === foe?.k ? `<span class="nfoe" title="${who(foe)}, is waiting for you">${img(lookNem(foe), 60)}</span>` : `<span class="${slain(k) ? '' : 'dark'}" title="${slain(k) ? FOES[k].name : '???'}">${img(k, 60)}</span>`).join('')}</div></div></div>
  <div class="maps" role="group" aria-label="Maps">${Object.entries(MAPS).map(([id, q]) => { const o = mapOpen(id), w = stampOf(id), f = o && nemOn(id); return `<button class="map ${o ? '' : 'locked'}" data-map="${id}" aria-pressed="${id === spot}" aria-label="${q.name}${f ? `, ${who(f)}, waits here` : ''}${o ? w ? ', won' : '' : `, locked, ${q.price} coins`}"><img class="view" data-art="${id}" alt="">${f ? `<u class="nfoe" title="${who(f)}">${img(lookNem(f), 48)}</u>` : ''}${w ? `<i>${w > 1 ? `${ic('i_skull')}${w - 1}` : ic('i_check')}</i>` : ''}<b>${q.name}</b>${o ? '' : `<em>${ic('i_lock')}${q.price}</em>`}</button>`; }).join('')}</div>
  <div class="setout">${dangerRow()}${open ? `<button class="gold go" data-act="embark">${PLAY}Play</button>` : `<button class="gold go" data-act="embark" aria-label="Unlock ${m.name} for ${m.price} coins" ${poor ? 'disabled' : ''}>Unlock ${ic('coin')}${m.price}</button><p class="or">or win at ${MAPS[m.after].name}</p>`}${open && RUN.run ? '<p class="or warn">Your saved run will be replaced</p>' : ''}</div></section>`; hangArt();
}
// Chọn độ khó: chỉ hiện khi đã thắng ít nhất một ván
function dangerRow() {
  const top = dangerMax(), d = Math.min(top, store.get().danger || 0); if (!top) return '';
  return `<div class="danger" role="group" aria-label="Danger">${DANGER.map((q, i) => `<button data-danger="${i}" aria-pressed="${i === d}" aria-label="Danger ${i}: ${q[0]}" ${i > top ? 'disabled' : ''}>${i > top ? ic('i_lock') : i ? ic('i_skull') + i : ic('i_check')}</button>`).join('')}</div>
    <p class="dline">${d ? `<span class="twist">${DANGER.slice(1, d + 1).map(q => ic(q[1], q[0])).join('')}</span>${DANGER[d][0]}<em>${ic('coin', 'Coins')}+${d * 25}%</em>` : '<span class="skul">Pick a skull for a harder run and more coins</span>'}</p>`;
}
function takeMap(id) { spot = id; S.buy(); const t = $('maps').scrollTop; drawMaps(); $('maps').scrollTop = t; $('maps').querySelector(`[data-map=${id}]`).focus({ preventScroll: true }); }
function embark() { if (mapOpen(spot)) return newRun(chosen, spot); if (buyMap(spot)) { S.up(); drawMaps(); $('maps').querySelector('.go').focus({ preventScroll: true }); } }

const refreshMeta = () => { if (!$('start').hidden) drawStart(); else if (!$('menu').hidden) drawMenu(); else if (!$('maps').hidden) drawMaps(); else if (!$('ach').hidden) drawAch(); };

function newRun(char, map = G.run?.map || 'drum', danger = Math.min(dangerMax(), store.get().danger || 0), tale = null, rush = null, starter = startGun(char)) {
  wakeAudio(); if (!tale) store.set(rush ? { char } : { char, map }); tally('runs'); logAdd(char, 'r');
  G.run = { char, map, danger, seed: Math.floor(Math.random() * 3), omens: drawOmens(), meets: drawMeets(), coins: 0, healed: 0, wave: 0, cash: startGems() + (tale ? 0 : campLv('gem') * 8), relics: [], starter: tale ? CHARS[char].gun : starter, weapons: [{ id: tale ? CHARS[char].gun : starter, lv: 1 }], items: {}, talents: [], deaths: 0, kills: 0, rerolls: 0, offers: [], skills: {}, patches: 0, ...(rush ? { rush } : {}), pet: tale ? '' : petNow(), ...(tale ? {} : { pins: pinsNow() }), ...(!tale && nightOn(char) ? { moon: 1 } : {}), ...(tale ? { daily: tale.day, tw: tale.tw } : {}) };
  if(!tale) packBlack(G.run); packSnacks(G.run); if (!tale && !rush) { bookHol(G.run); packCryGear(G.run); } if (!tale) { bookGhost(G.run); bookNem(G.run); rollSky(G.run); } if (hasTwist('payday')) G.run.cash += 50; if (hasTwist('armed')) G.run.weapons.push(...tale.guns.map(id => ({ id, lv: 1 }))); if (!rush) go();
}

/* ---------- luật shop ---------- */
const gunPriceScale = w => CFG.lvPrice[(isMythWeapon(w) ? 2 : w.lv) - 1];
function rollOffers(run) {
  const w = run.wave, luck = stats(run).luck, old = run.offers || [], ids = new Set(old.filter(o => o.lock && !o.sold).map(o => o.id)); let guns = 0;
  run.offers = [0, 1, 2, 3].map(i => {
    if (old[i]?.lock && !old[i].sold) return old[i];
    const gun = i < (w < 3 ? 2 : 1) || (Math.random() < .35 && guns < 3); let pool = (gun ? BASE_GUNS : Object.keys(ITEMS)).filter(k => common(k) && !ids.has(k) && !((run.items[k] || 0) >= (ITEMS[k]?.max || 99)));
    // Ưu tiên món đang cầm để dễ ghép, thỉnh thoảng cho món hợp thể được với nó
    const mine = gun ? pool.filter(k => arms(run).some(q => q.id === k && canCombineGun(q))) : []; const duo = gun ? pool.filter(k => run.weapons.some(q => canCombineGun(q) && fusionOf(q.id, k))) : [], z = Math.random(); if (mine.length && z < .5) pool = mine; else if (duo.length && z > .78) pool = duo;
    const id = pick(pool); ids.add(id); if (gun) guns++; const q = Math.random(), up = (w - 1) * .09 + luck * .07, lv = !gun ? 1 : q < up * .35 && w > 3 ? 3 : q < up ? 2 : 1;
    const o = { id, gun, lv }; if (gun) { rareGun(run, o); ids.add(o.id); } o.price = Math.round((gun ? WEAPONS : ITEMS)[o.id].price * (1 + .1 * w) * 1.1 ** deep(w) * gunPriceScale(o) * RAR_PRICE[o.ra || 0]); return o;
  });
  dealGear(run); if (!run.daily) { dealLoot(run); dealCryLoot(run); dealCurse(run); }
}
const rerollCost = () => { const n = G.run.rerolls - stats(G.run).free; return n < 0 ? 0 : Math.max(1, 3 + G.run.wave + n * 3 - pinV(G.run, 'deal')); };
// Món hợp thể lên cấp bằng cách ăn thêm một trong hai món gốc cùng cấp
const grows = (w, o) => canCombineGun(w) && canCombineGun(o) && w.lv < 4 && o.lv === w.lv && (o.id === w.id || partsOf(w.id).includes(o.id));
const mate = w => mates(w)[0], eater = w => eaters(w)[0], partner = w => partners(w)[0]?.o; // xem tape.js
const fusesNow = o => o.gun && canCombineGun(o) && o.lv >= 2 && G.run.weapons.some(w => canCombineGun(w) && w.lv >= 2 && fusionOf(w.id, o.id)); // hết ô vẫn mua được nếu ghép luôn với món đang cầm
const canHold = o => !o.gun || G.run.weapons.length < maxGuns() || arms(G.run).some(w => grows(w, o)) || fusesNow(o);
const sellPrice = w => Math.round(WEAPONS[w.id].price * gunPriceScale(w) * RAR_PRICE[w.ra || 0] * .45) + (w.tp ? sellPrice(w.tp) : 0);
function buy(i) {
  const r = G.run, o = r.offers[i]; if (!o || o.sold || !canHold(o) || r.cash < priceOf(r, o) || tooWeak(r, o)) return; const c = priceOf(r, o); r.cash -= c; spend(r, c); S.buy(); o.sold = true; o.lock = false; r.bought = (r.bought || 0) + 1;
  if (o.gear) { afterBuy(r, o); return wearPiece(r, o.id, o.ra); } if (!o.gun) r.items[o.id] = (r.items[o.id] || 0) + 1; afterBuy(r, o); if (!o.gun) return; else if (r.weapons.length < maxGuns(r)) r.weapons.push(gunCopy(o)); else if (!arms(r).some(w => grows(w, o))) { const g = gunCopy(o); r.weapons.push(g); return fuse(g); } else { const w = arms(r).find(w => grows(w, o)); takeRare(w, o); if (o.tp) passTape(w, o); if (++w.lv === 3) { S.up(); toast('Ultimate!'); } if (undecided(w) && !hostOf(w)) return w; }
}
function reroll() { const r = G.run, c = rerollCost(); if (r.cash < c) return; r.cash -= c; spend(r, c); tally('rerolls'); r.rerolls++; rollOffers(r); S.buy(); }
function merge(w, m = mate(w)) { const r = G.run; if (!m || !grows(w, m)) return; w.lv++; if(w.id!==m.id)inheritWild(w,m); recordWildRecipe(w); passSticker(w, m); r.weapons.splice(r.weapons.indexOf(m), 1); fresh = w.lv; if (w.lv === 3) S.up(); else S.buy(); }
function fuse(w, into) { // into: muốn ra món nào khi có nhiều công thức
  const r = G.run, L = partners(w), P = L.find(q => q.id === into) || L[0]; if (!P) return; const { o } = P, g = { id: P.id, lv: WEAPONS[P.id].tri ? Math.max(w.lv, o.lv) : fuseLv(w, o) }; wildRoll(g,w,o); recordWildRecipe(g); passSticker(g, w, o); r.weapons[r.weapons.indexOf(w)] = g; r.weapons.splice(r.weapons.indexOf(o), 1);
  fresh = 'fuse'; S.up(); S.big(); flag('fuse', g.id); tally('fused'); return g;
}

/* ---------- màn shop ---------- */
function noteShop(r) { // các mốc nhìn vào túi đồ là biết
  peak('gems', Math.floor(r.cash)); if (arms(r).some(w => w.lv >= 4)) peak('lv4', 1); if (r.weapons.length === 6 && Object.values(setCount(r)).some(n => n >= 6)) peak('set6', 1); if (Object.values(r.skills).some(n => n >= 3)) peak('sk3', 1); if (lootHeld(r)) peak('loot', lootHeld(r)); badgeShop(r); checkAch();
}
function openShop() { if (hasTwist('fast')) { G.run.offers.forEach(o => o.sold = 1); return go(); } $('toast').classList.remove('on'); G.phase = 'shop'; rollDare(G.run); drawShop(); deal(); show('shop'); $('shop').scrollTop = 0; }
const deal = () => { if (!calm) $('shop').querySelector('.offers').classList.add('deal'); }; // chia bài: chỉ khi hàng mới bày ra
function drawShop() {
  syncHp(G.run); noteShop(G.run); const r = G.run, s = stats(r), n = setCount(r), rc = rerollCost(), pp = patchCost(), last = isBoss(r.wave), key = document.activeElement?.dataset?.k;
  const om = omenOf(r), foe = last ? bossOf(r) : isElite(r.wave) ? champOf(r) : '';
  const have = fxHave(r), line = [['hp', s.hp], ['dmg', num(s.dmg - 1, '%')], ['as', num(s.as - 1, '%')], ['crit', Math.round(s.crit * 100) + '%'], ['armor', s.armor], ['range', num(s.range - 1, '%')], ['spd', num(s.spd - 1, '%')], ['regen', String(Math.round(s.regen * 100) / 100)]];
  $('shop').innerHTML = `<header class="top">${pipsHTML(r.wave)}${skyTile(r)}${lifeHTML(`<button class="patch" data-k="hp" data-act="patch" aria-label="Heal ${pc(CFG.patch)}, ${pp} gems" ${!canHeal(r) || r.cash < pp ? 'disabled' : ''}>+${pc(CFG.patch)}${ic('ngoc')}${pp}</button>`)}<span class="purse">${ic('ngoc', 'Gems')}${r.cash}</span>${homeBtn()}</header>
  <section class="offers">${r.offers.map((o, i) => { const d = goods(o), nm = o.gun ? gunName(o) : d.name, ge = o.gear && offerGear(r, o), full = !canHold(o), up = o.gun && !o.sold && arms(r).some(q => grows(q, o)), mix = !o.sold && !up && fusesNow(o), rx = o.gun && !o.sold && !up && !mix && newReacts(o.id, have).sort((a, b) => rxRank(a) - rxRank(b));
    return `<article class="offer lv${o.lv}${rarCls(o)} ${o.sold ? 'sold' : ''} ${d.curse ? 'curse' : d.boss ? 'loot' : d.cry ? 'cryit' : o.heir ? 'heir' : ge ? 'suit' : ''}"${ge ? ` style="--sc:${ARMOR[d.suit].c}"` : ''}>
      <button class="face" data-k="f${i}" data-info="o:${i}" aria-label="Details: ${nm}">${img(o.gun ? gunPic(o) : o.id, 100)}${rarPips(o)}${o.gun ? setBadge(d.set) + weaponStars(o) : ''}${up ? `<span class="upb">${ic('i_up', 'Can merge')}</span>` : mix ? `<span class="upb">${ic('i_fuse', 'Can fuse')}</span>` : ge?.old && !o.sold ? `<span class="upb old" title="Replaces ${GEARS[ge.old].name}">${ic(ge.old, 'Replaces ' + GEARS[ge.old].name)}</span>` : rx?.length ? `<span class="upb rx ${rxRank(rx[0]) ? '' : 'new'}">${ic('i_react', 'Reactions: ' + rx.map(k => REACT[k].name).join(', '))}</span>` : !o.gun && !o.sold && !potDone(r) && mixWith(r, o.id) ? `<span class="upb">${ic('i_pot', 'Completes a recipe')}</span>` : ''}<h3>${nm}</h3>
        ${ge ? ge.line : o.ra ? quirkLine(o) : d.s ? `<p>${d.s}</p>` : ''}<span class="chips">${o.gun ? gunChips(o.id, o.lv) + fxChip(o.id) : chips(ge ? gearSt(o.id, o.ra) : d.st)}</span></button>
      <button class="lock" data-k="k${i}" data-keep="${i}" aria-label="Keep ${nm}" aria-pressed="${!!o.lock}" ${o.sold ? 'disabled' : ''}>${ic(o.lock ? 'i_lock' : 'i_open')}</button>
      <div class="pay"><button class="gold buy" data-k="b${i}" data-buy="${i}" aria-label="Buy ${nm}, ${priceOf(r, o)} gems" ${o.sold || full || r.cash < priceOf(r, o) || tooWeak(r, o) ? 'disabled' : ''}>${o.sold ? ic('i_check', 'Bought') : full ? 'Full' : !o.price ? 'Free' : ic('ngoc') + priceOf(r, o) + (r.items.c_card ? `<small>${ic('timmau', 'HP')}${CARD_HP}</small>` : '')}<kbd>${i + 1}</kbd></button>${cryPay(r, o, i)}</div></article>`; }).join('')}</section>
  <section class="bag"><div class="slots${isHyde(r) ? ' hyd' : ''}">${hydFaces(r)}${slotList(r).map((i, j) => { const g = r.weapons[i]; return g ? `<button class="slot${hydCls(r, j)} lv${g.lv}${rarCls(g)}" data-k="s${i}" data-info="g:${i}" aria-label="${gunName(g)} ${weaponRank(g)}">${gunFace(g)}${undecided(g) ? splitBadge(g) : partner(g) ? `<span class="upb">${ic('i_fuse', 'Can fuse')}</span>` : mate(g) || eater(g) ? `<span class="upb">${ic('i_up', 'Can merge')}</span>` : ''}</button>` : `<div class="slot${hydCls(r, j)} empty"></div>`; }).join('')}</div>
    <div class="sets">${Object.keys(SETS).map(q => { const m = Math.min(6, n[q] || 0); return `<button class="set ${setTier(m) ? 'on' : ''}" data-k="t${q}" data-info="t:${q}" aria-label="${SETS[q].name} set, ${m} equipped">${setBadge(q)}<span class="dots">${[1, 2, 3, 4, 5, 6].map(j => `<i class="${j <= m ? 'f' : ''} ${j % 2 ? '' : 'm'}"></i>`).join('')}</span></button>`; }).join('')}</div>
    <div class="items">${blackTile(r)}${cryTile(r)}${cryGearTile(r)}${tapeTile(r)}${potTile(r)}${dishTiles(r)}${tourTile(r)}${nemTile(r)}${evoTile(r)}${buddyTile(r)}${stkTiles(r)}${gearTiles(r)}${r.talents.map(t => `<button class="it tal" data-k="l${t}" data-info="l:${t}" aria-label="${who(r).tal[t][0]}">${img(who(r).tal[t][3], 100)}</button>`).join('')}${relicTiles(r)}${Object.entries(r.skills).map(([id, q]) => `<button class="it sk" data-k="p${id}" data-info="p:${id}" aria-label="${SKILLS[id].name} level ${q}">${img(SKILLS[id].ic, 100)}${q > 1 ? `<b>${q}</b>` : ''}</button>`).join('')}${Object.entries(r.items).map(([id, q]) => `<button class="it" data-k="i${id}" data-info="i:${id}" aria-label="${ITEMS[id].name}">${img(id, 100)}${q > 1 ? `<b>${q}</b>` : ''}</button>`).join('')}</div>
    <div class="stats">${line.map(([k, v]) => `<span>${ic(STAT[k][0], STAT[k][1])}${v}</span>`).join('')}</div></section>
  <footer class="foot">${om ? `<p class="omen">${ic(om.ic)}<span><b>${om.name}</b>${om.s}</span></p>` : dareBtn(r)}<button data-k="rr" data-act="reroll" aria-label="New offers, ${rc} gems" ${r.cash < rc ? 'disabled' : ''}>${ic('i_dice')}<span>${rc ? ic('ngoc') + rc : 'Free'}</span><kbd>R</kbd></button>${packBtn(r)}
    <button class="gold" data-k="go" data-act="fight">${PLAY}${waveName(r)}${foe ? img(foe, 100) : ''}</button></footer>`;
  if (key && !info) $('shop').querySelector(`[data-k="${key}"]`)?.focus({ preventScroll: true }); keepSave();
}

/* ---------- chợ ngoài ván: gom mọi quầy đặc biệt vào một bảng ---------- */
let marketTab = 'baz';
const OUT_SHOPS = [
  { id: 'baz', name: 'Bazaar', full: 'Black Bazaar', ic: 'blackpearl', info: 'baz:0', draw: v => bazaarHTML(+v || 0) },
  { id: 'bounty', name: 'Bounties', full: 'Bounty Office', ic: 'n_token', info: 'bounty', draw: () => nemOfficeHTML() },
  { id: 'lucky', name: 'Lucky Draw', full: 'Lucky Draw', ic: 'lucky_ticket', info: 'lucky', draw: () => luckyHTML() },
  { id: 'cry', name: 'Cryptids', full: 'Blurry Mart', ic: 'cryp', info: 'cryshop', draw: () => cryShopHTML() },
];
const marketInfo = (id, sub) => { const s = OUT_SHOPS.find(q => q.id === id) || OUT_SHOPS.find(q => q.id === marketTab) || OUT_SHOPS[0]; return s.id === 'baz' ? `baz:${+sub || 0}` : s.info; };
function marketHTML(id, v) {
  marketTab = id;
  const s = OUT_SHOPS.find(q => q.id === id) || OUT_SHOPS[0];
  return `<div class="marketHub"><div class="marketTabs" role="tablist" aria-label="Market stalls">${OUT_SHOPS.map(q => `<button role="tab" aria-selected="${q.id === s.id}" aria-label="${q.full}" class="${q.id === s.id ? 'on' : ''}" data-info="${q.info}">${ic(q.ic)}<span>${q.name}</span></button>`).join('')}</div><div class="marketBody">${s.draw(v)}</div></div>`;
}

/* ---------- bảng chi tiết: chỉ hiện khi bấm vào ---------- */
function openInfo(k) {
  let [t, v, u] = k.split(':'), r = G.run, h = '';
  if (t === 'run-exit') { if (!canLeaveFight() || !RUN_ACTIONS[v]) return; const [name, desc] = RUN_ACTIONS[v]; h = `<div class="run-confirm"><h2>${name}?</h2><p>${desc}</p><div class="row"><button data-act="close">Cancel</button><button class="danger-btn" data-run-exit="${v}">${name}</button></div></div>`; }
  if (t === 'market') { k = marketInfo(v, u); [t, v, u] = k.split(':'); }
  const gun = (id, lv, more, own) => { const w = WEAPONS[id], sp = own && splitOf(own), myth = isMythWeapon(own); return `<div class="ia">${img(own ? luckyGunPic(own) : id, 130)}<h2>${own ? gunName(own) : w.name}</h2><div class="chips">${[...new Set(setsOf(id))].map(q => chip('s_' + q, SETS[q].name, q)).join('')}${gunChips(id, lv, own ? stickSt(own) : 0)}</div>${own && splits(own) && (sp || swappable(r, own)) ? forkHTML(own, r.weapons.indexOf(own), swappable(r, own)) : `<p>${w.desc}</p>`}${more ? `<div class="do">${more}</div>` : ''}</div><div class="ib">${own ? wildNote(own) + quirkNote(own) + (myth ? mythMasteryHTML(own.q, own) : '') + sideRow(own) + stickNote(own) : ''}${w.fx ? note(FXS[w.fx[0]][1], `${FXS[w.fx[0]][0]} ${Math.round(w.fx[1] * 100)}%`, FXS[w.fx[0]][2]) : ''}${note(SETS[w.set].crit[1], SETS[w.set].crit[0], SETS[w.set].crit[2])}${reactNote(id)}${sp || myth ? '' : `<p class="up ${lv >= 3 ? 'on' : ''}">${stars(3)}<span>${w.up}</span></p>`}${!myth && lv < SP_LV ? forkRow(id) : ''}${myth ? '' : tuneOnly(id) ? tuneNote(id, lv) : recipe(id)}</div>`; };
  if (t === 'c') { const mo = G.phase === 'menu' ? nightOn(v) : r?.char === v && !!nightOf(r), c = mo ? NIGHTS[v] : CHARS[v], U = mo && ULTS[v + '~'] || ULTS[v]; h = `${img(mo ? v + '~' : v, 130)}<h2>${mo ? c.title : c.name}</h2>${clsTag(v)}<p><b>${c.perk}.</b> ${c.desc}</p><p class="bad">${c.bad}</p><p class="ultp">${img(U.ic, 100)}<span><b>${U.name}</b>${U.s}</span></p>${G.phase === 'menu' ? rankRow(v) : ''}${evoRow(v)}${bestieRow(v)}${talList(c, v)}`; }
  if (t === 'T') { if (!r?.tape) return closeInfo(); h = tapeInfo(r, v, u); } if (t === 'z') h = vilInfo(v); if (t === 'n') h = nightInfo(v); if (t === 'b') h = doorInfo(v);
  if (t === 'o') { const o = r.offers[+v]; h = o.gear ? gearInfo(r, o.id, o) : o.gun ? gun(o.id, o.lv, '', o) : item(o.id); }
  if (t === 'e') { if (!r.gear?.[v]) return closeInfo(); h = gearInfo(r, `${r.gear[v]}_${v}`); }
  if(t==='feed'&&r.weapons[+v]&&canCombineGun(r.weapons[+v])) h=img(gunPic(r.weapons[+v]),110)+'<h2>Absorb '+gunName(r.weapons[+v])+'?</h2><p>'+blackPromise(r.black,r.weapons[+v].id)+'</p><p>Consumed for this run. Stickers and sidekicks return.</p><div class="row"><button data-info="forbidden:">Back</button><button class="gold" data-absorb="'+v+'">Fuse</button></div>';
  if (t === 'baz' && !$('start').hidden) h = marketHTML('baz', +v || 0);
  if (t === 'bounty' && !$('start').hidden) h = marketHTML('bounty');
  if (t === 'cryshop' && !$('start').hidden) h = marketHTML('cry');
  if (t === 'lucky' && !$('start').hidden) h = marketHTML('lucky');
  if (t === 'limited') { if (!LUCKY_ITEMS[v] || G.phase !== 'menu') return; h = limitedInfo(+v); }
  if (t==='forbidden' && r.black) h=blackInfo(r.black);
  if (t === 'blind') h=blindPanel(+v);
  if (t === 'bk') h = arsenalBookInfo(v, u);
  if (t === 'g') { const w = r.weapons[+v]; if (!w) return closeInfo(); const [fu, up] = mixBtns(w); h = gun(w.id, w.lv, !$('pause').hidden ? '' : `${fu ? `<div class="fuses">${fu}</div>` : ''}<div class="row">${up}${tuneBtn(r, w)}${r.weapons.some(b=>wildFits(w,b))?'<button data-info="blind:'+v+'">Blind Date</button>':''}${r.tape && canTape(r, w) && r.weapons.filter(o => canTape(r, o)).length > 1 ? `<button data-info="T:${v}">${ic('i_tape')}Tape</button>` : ''}${isHyde(r) ? `<button data-hyde="${v}" title="Give to ${HYD_SIDE[w.hy ^ 1].name}">${ic(HYD_SIDE[w.hy ^ 1].ic)}To ${HYD_SIDE[w.hy ^ 1].name.split(' ').pop()}</button>` : ''}<button data-sell="${v}">Sell ${ic('ngoc')}${sellPrice(w)}</button>${w.st ? `<button data-peel="${v}">Peel ${ic('st_' + w.st)}</button>` : ''}${r.buddy ? `<button data-give="${v}" ${canGive(r, w) ? '' : 'disabled'} title="${twin(r, w) ? 'Merges with theirs' : fits(r.buddy.id, w.id) ? 'Full power' : '70% power'}">Give ${ic(r.buddy.id)}${twin(r, w) ? ic('i_up') : fits(r.buddy.id, w.id) ? ic('timmau') : ''}</button>` : ''}</div>`, w); }
  if (t === 'w') h = gun(v, 1, u && !gunOpen(chosen, +u) ? `<p class="lockn">${ic('i_lock')}<span>Clear ${START_AT[u]} waves with ${CHARS[chosen].name}: ${heroWaves(chosen)}/${START_AT[u]}</span></p>` : G.phase === 'menu' ? `${gunLog(v)}<button data-gym="${v}">${PLAY}Try it</button>` : '');
  if (t === 'k') { if (!packOpen(r)) return closeInfo(); h = packInfo(r); }
  if (t === 'j') { if (!r.stk?.[v]) return closeInfo(); h = stickInfo(r, +v); }
  if (t === 'm') { if (!r.buddy) return closeInfo(); h = buddyInfo(r); }
  if (t === 'y') h = evoInfo(r);
  if (t === 'v') h = tourInfo(r); if (t === 'nem') h = nemInfo(v); if (t === 'cr') h = cryPage(v); if (t === 'fit') h = fitInfo(r); if (t === 'snk') h = snackInfo(v); if (t === 'C') { if (!cryCoins(r).length) return closeInfo(); h = cryInfo(r); } if (t === 'cg') { if (!r?.cryGear) return closeInfo(); h = cryGearInfo(r); }
  if (t === 'd') { if (!r.dare) return; h = dareInfo(r); }
  if (t === 'a') h = badgeInfo(v); if (t === 'h') h = heroInfo(v); if (t === 'x') h = foeInfo(v); if (t === 's') h = npcInfo(v); if (t === 'pt') h = petInfo(v); if (t === 'u') h = shyInfo(v); if (t === 'f') h = giftInfo(v, u);
  if (t === 'i') h = item(v) + itemLog(v);
  if (t === 'q') h = `${img(v, 130)}<h2>${RELICS[v].name}</h2><p>${RELICS[v].s}</p>`;
  if (t === 'r') h = v.startsWith('my_') ? mythInfo(v.slice(3)) : albumInfo(v);
  if (t === 'l') { const q = who(r).tal[+v]; h = `${img(q[3], 130)}<h2>${q[0]}</h2><p>${q[1]}</p>`; }
  if (t === 'pot') { if (potN(r) < 3 && !potDone(r)) return closeInfo(); h = potInfo(r); } if (t === 'ds') { const q = dishesOf(r)[+v]; if (!q) return closeInfo(); h = dishInfo(q, r); } if (t === 'dk') h = dishPage(v); if (t === 'sky') { if (!r?.sky) return closeInfo(); h = skyInfo(r); }
  if (t === 'rx') h = reactInfo(v); if (t === 'cl') h = clsInfo(v); if (t === 'fr') h = partInfo(+v);
  if (t === 'p') { const q = SKILLS[v], n = r.skills[v]; h = `${img(q.ic, 130)}<h2>${q.name}</h2><ul class="tier">${q.v.map((x, i) => `<li class="${n === i + 1 ? 'on' : ''}"><b>Level ${i + 1}</b><span>${q.t(x)}</span></li>`).join('')}</ul>`; }
  if (t === 't') { const q = SETS[v], m = setTier(setCount(r)[v] || 0); h = `${img('s_' + v, 130)}<h2>${q.name} set</h2><ul class="tier">${q.v.map((x, i) => `<li class="${m === i + 1 ? 'on' : ''}"><b>${(i + 1) * 2} weapons</b>${chip(STAT[q.stat][0], num(x, '%'), '', STAT[q.stat][1])}</li>`).join('')}</ul>${note(q.crit[1], q.crit[0], q.crit[2])}<div class="with">${BASE_GUNS.filter(w => WEAPONS[w].set === v).map(w => ic(w, WEAPONS[w].name)).join('')}</div>`; }
  if (info === 'lucky' && t !== 'lucky' && luckyReveal) luckyFinish(false);
  $('news').classList.remove('on'); if (!info) back = document.activeElement?.dataset?.k; info = k; $('info').innerHTML = `<div class="card ${fresh ? 'fresh' : ''} ${fresh === 3 || fresh === 'fuse' || fresh === 'suit' || fresh === 'dish' || fresh === 'tape' ? 'ult' : ''}" role="dialog" aria-modal="true">${fresh === 3 ? '<p class="ultt">Ultimate!</p>' : fresh === 'fuse' ? '<p class="ultt">Fusion!</p>' : fresh === 'suit' ? '<p class="ultt">Full set!</p>' : fresh === 'dish' ? '<p class="ultt">Order up!</p>' : fresh === 'tape' ? '<p class="ultt">Taped!</p>' : ''}<button class="x" data-act="close" aria-label="Close">${XX}</button>${h}</div>`; $('info').hidden = false; fresh = 0; $('info').querySelector('[data-act=close]').focus({ preventScroll: true }); if ($('info').querySelector('[data-demo]')) playDemos(); if ($('info').querySelector('[data-art]')) hangArt(); if (t === 'lucky') luckyCountdown();
}
const XX = '<svg viewBox="0 0 9 9" width="22" height="22" shape-rendering="crispEdges" aria-hidden="true"><path d="M0 1h1V0h2v1h1v1h1V1h1V0h2v1h1v2H8v1H7v1h1v1h1v2H8v1H6V8H5V7H4v1H3v1H1V8H0V6h1V5h1V4H1V3H0z" fill="currentColor"/></svg>';
// Phần trăm sát thương mỗi vũ khí đã gây ra trong ván
const share = (r, g) => { const all = Object.values(r.dealt || {}).reduce((a, b) => a + b, r.buddy?.d || 0); if (!all) return ''; const L = arms(r), part = w => (r.dealt[w.id] || 0) / L.filter(q => q.id === w.id).length, n = Math.round((part(g) + (g.tp ? part(g.tp) : 0)) / all * 100); return `<small class="share" title="Share of damage">${n}%</small>`; };
const note = (i, b, t) => `<p class="note">${ic(i)}<span><b>${b}.</b> ${t}</span></p>`;
const item = id => `${img(id, 130)}<h2>${ITEMS[id].name}</h2><p>${ITEMS[id].desc}</p>`;
function closeInfo() { if (!info) return; if (info === 'lucky' && luckyReveal) luckyFinish(false); info = null; $('info').hidden = true; if (back) (!$('pause').hidden ? $('pause') : !$('ach').hidden ? $('ach') : !$('start').hidden ? $('start') : $('shop')).querySelector(`[data-k="${back}"]`)?.focus({ preventScroll: true }); back = null; }

/* ---------- máu giữa hai trận ---------- */
const lifeHTML = more => { const r = G.run; return `<div class="life"><span class="hpbar" role="img" aria-label="${r.hp} of ${r.max} HP"><i style="transform:scaleX(${r.hp / r.max})"></i><b>${r.hp}/${r.max}</b></span>${more}</div>`; };
const patchCost = () => CFG.patchPrice(G.run.wave, G.run.patches || 0);
function patchUp() { const r = G.run, c = patchCost(); if (r.cash < c || !canHeal(r)) return; r.cash -= c; spend(r, c); r.patches = (r.patches || 0) + 1; r.healed = 1; mend(r, CFG.patch); S.lute(); }

/* ---------- tài năng riêng và kỹ năng chung ---------- */
function rollSkills(run) { // 3 kỹ năng khác nhau, chưa đầy cấp; đang yếu máu thì chắc chắn có một món hồi phục
  const pool = Object.keys(SKILLS).filter(k => (run.skills[k] || 0) < 3 && !(k === 'regen' && kit(run).noRegen) && skillFits(k, run)).sort(() => Math.random() - .5), out = pool.slice(0, 3);
  if (!Object.keys(run.skills).some(k => SKILLS[k].cl) && !out.some(k => SKILLS[k].cl)) { const c = pool.find(k => SKILLS[k].cl); if (c) out[0] = c; } // chưa có kỹ năng của lớp thì luôn được mời một cái
  if (run.hp < run.max * .5 && !out.some(k => SKILLS[k].kind === 'heal')) { const h = pool.find(k => SKILLS[k].kind === 'heal'); if (h) out[2] = h; } run.choices = out;
}
function openTalent() {
  const r = G.run, c = who(r), skill = r.pick === 'skill'; G.phase = 'talent'; $('toast').classList.remove('on'); syncHp(r);
  const cards = skill ? r.choices.map((k, i) => { const q = SKILLS[k], n = r.skills[k] || 0; return `<button data-skill="${k}" class="${q.kind}">${img(q.ic, 130)}<b>${q.name}</b><span>${q.t(q.v[n])}</span><em>${q.cl ? ic(CLASSES[q.cl].ic, CLASSES[q.cl].name) : ''}${n ? 'Level ' + (n + 1) : 'New'}</em><kbd>${i + 1}</kbd></button>`; })
    : c.tal.map((t, i) => r.talents.includes(i) || !talOpen(r, i) ? '' : `<button data-tal="${i}">${img(t[3], 130)}<b>${t[0]}</b><span>${t[1]}</span></button>`);
  const rest = canHeal(r) ? Math.min(r.max - r.hp, Math.round(r.max * CFG.rest)) : 0;
  $('talent').innerHTML = `${homeBtn()}<div class="tal-wrap">${img(meKey(r), 200)}<h2>${skill ? 'Choose a skill' : `Choose ${c.name}'s talent`}</h2>${lifeHTML('')}<div class="tals">${cards.join('')}</div><div class="passes">${skill ? `<button class="rest" data-act="rest" ${rest > 0 ? '' : 'disabled'}>${ic('timmau')}Rest instead: +${rest} HP</button>` : ''}${SKIP}</div></div>`;
  show('talent'); $('talent').scrollTop = 0; keepSave();
}
function takeTalent(i) { const r = G.run; if (r.pick !== 'talent' || r.talents.includes(i)) return; r.talents.push(i); r.pick = 0; S.buy(); moveOn(); }
function takeSkill(k) { const r = G.run; if (r.pick !== 'skill' || !r.choices.includes(k)) return; r.skills[k] = (r.skills[k] || 0) + 1; r.pick = 0; S.buy(); moveOn(); }
// Không chọn gì, đi tiếp: dùng chung cho tài năng, kỹ năng, bảo vật và người lạ
const SKIP = '<button class="rest skip" data-act="skip">Skip</button>';
function skipPick() { const r = G.run; if (G.phase !== 'talent' || !['talent', 'skill', 'relic', 'meet', 'ceo'].includes(r.pick)) return; const now = performance.now(), meet = r.pick === 'meet'; if (!G.manual && now - (skipPick.t || 0) < 400) return; skipPick.t = now; if (meet && r.meet.id === 'rich') return takeMeet(1); if (r.pick === 'ceo') delete r.ceo; delete r.relc; r.pick = 0; S.buy(); if (meet && r.meet.id !== 'igor') toShop(); else moveOn(); }
function takeRest() { const r = G.run; if (r.pick !== 'skill' || !mend(r, CFG.rest)) return; r.healed = 1; r.pick = 0; S.lute(); moveOn(); }

/* ---------- HUD ---------- */
// Dãy chấm tiến trình: chấm đỏ là wave có Nhân ngưu, cuối dãy là trùm.
function pipsHTML(w) { if (isTall(G.run)) return tallPips(G.run); if (isStory(G.run)) return storyPips(G.run); if (G.run.rush) return rushPips(G.run.rush.n); if (isTour(G.run)) return tourPips(G.run); // sau trùm đầu thì mỗi dãy là 4 wave rồi tới trùm kế
  const a = w > LAST ? LAST + 1 + Math.floor((w - LAST - 1) / 5) * 5 : 0, z = a ? a + 4 : LAST, L = Array.from({ length: z - a }, (_, i) => a + i);
  return `<div class="pips" role="img" aria-label="${w >= z ? 'Boss fight' : `Wave ${w + 1}, boss at ${z + 1}`}">${a ? `<b>${w + 1}</b>` : ''}${L.map(i => `<i class="${i < w ? 'done' : i === w ? 'now' : ''} ${isElite(i) ? 'elite' : ''}"></i>`).join('')}<img class="${w >= z ? 'now' : ''}" src="${iconURL(MAPS[bossMaps(G.run, z)[0]].boss, 60)}" alt=""></div>`;
}
const skulls = d => d ? `<span class="skulls" role="img" aria-label="Danger ${d}">${ic('i_skull').repeat(d)}</span>` : '';
const seen = {}, put1 = (id, v) => { if (seen[id] !== v) $(id)[v[0] === '<' ? 'innerHTML' : 'textContent'] = seen[id] = v; };
function perkState() { // [chữ, phần đầy 0..1]
  const p = W.p, r = G.run, k = W.k, cd = t => [String(Math.max(0, Math.ceil(W.perkT))), 1 - clamp(W.perkT / t, 0, 1)];
  if (r.vil) return vilState(); if (k.moon) return moonState(); if (k.lives) return ['×' + Math.max(0, k.lives - r.deaths), (k.lives - r.deaths) / k.lives]; if (k.song) return cd(k.song); if (k.tree) return cd(k.tree); if (k.undo) return cd(k.undo); if (k.story) return [String(W.chap || 0), clamp(1 - (W.chapT ?? 1) / k.story, 0, 1)]; if (k.nap) return [W.nap > 0 ? 'Zzz' : W.napCd > 0 ? String(Math.ceil(W.napCd)) : '', clamp(W.nap > 0 ? W.nap / k.napMax : W.napCd > 0 ? 1 - W.napCd / k.napRest : 1, 0, 1)]; if (k.touch) return ['×' + Math.floor(W.gilt ?? k.touch), (W.gilt ?? k.touch) / k.touch]; if (k.rock) { const v = W.rock ? hyp(W.rock.vx, W.rock.vy) : 0; return ['', clamp(v / 560, 0, 1)]; } if (k.nose) return [W.noseFull ? '!' : '', clamp((W.nose || 0) / k.nose, 0, 1)]; if (k.hill) return [String(hillLv()), clamp((W.hill || 0) / k.hillMax, 0, 1)]; if (k.ride) return W.ride ? [String(Math.ceil(W.ride.t)), clamp(W.ride.t / W.ride.T, 0, 1)] : W.rideCd > 0 ? [String(Math.ceil(W.rideCd)), clamp(1 - W.rideCd / k.rideCd, 0, 1)] : ['!', 1]; if (k.beat) return ['×' + (W.combo || 0), (W.combo || 0) / k.comboMax]; if (k.charm) return [String((W.pals || []).length), clamp(1 - W.perkT / k.charm, 0, 1)]; if (k.silk) return [String(W.loops || 0), Math.min(1, (W.silk?.length || 0) / 40)]; if (k.clone) return cd(k.clone);
  if (k.hem) { const n = (W.hem?.pull?.marks || W.hem?.marks)?.length || 0; return [`${n}/${HEM_MAX}`, n / HEM_MAX]; }
  if (k.bamboo) { const n = W.bamboo?.n || 0; return [`${n}/${bambooCap()}`, n / bambooCap()]; }
  if (k.six) { const n = W.shotN % k.six; return [String(k.six - n), (n + 1) / k.six]; } if (k.rage) return ['+' + Math.round(k.rage * wounded() * 100) + '%', wounded()];
  if (k.still) return [p.still >= k.still || p.iai > 0 ? '!' : '', clamp(p.iai > 0 ? 1 : p.still / k.still, 0, 1)]; if (k.grow) return ['×' + r.wave, r.wave / CFG.waves.length];
  if (k.gaze) return cd(k.gaze); if (k.fan) return cd(fanEvery()); if (k.heart) return cd(k.heart); if (k.swap) { const q = W.hyd; return q ? [String(Math.max(0, Math.ceil(q.t))), clamp(q.t / k.swap, 0, 1)] : ['', 1]; } if (k.sew) { const n = bodyOf(r).length, z = 5 + (k.arms || 0); return [`${n}/${z}`, n / z]; } if (k.brew) return cd(k.brew); if (k.rats) return ['×' + k.rats, 1]; if (k.gold) return [String(Math.ceil(k.gold - W.gold)), W.gold / k.gold]; if (k.ram) { const q = clamp((p.ramT || 0) / k.ram, 0, 1); return [q >= 1 ? '!' : '', q]; } if (k.full) return p.hp >= W.s.hp * .8 ? ['+' + Math.round(k.full * 100) + '%', 1] : ['', clamp(p.hp / W.s.hp / .8, 0, 1)];
  const n = W.shots.filter(s => s.home).length; return ['×' + n, Math.min(1, n / 12)];
}
// Hiệu ứng xấu đang dính: icon nhỏ dưới thanh máu, trỏ chuột hoặc chạm vào mới hiện chữ. Chỉ đọc trận đấu, không giữ trạng thái riêng; hết dính thì nán lại .7 giây cho kịp nhìn.
const ILLS = {
  grab: { name: 'Grabbed', s: 'Wet hair reels you in. Kill it or run', ic: 'x_grab', on: () => W.foes.some(e => e.pull > 0 && !e.dead) },
  gale: { name: 'Pulled in', s: 'A whirlwind or a drain is dragging you', ic: 'x_gale', on: p => finIs('tide') || (W.winds || []).some(w => !(w.w > 0) && w.t > 0 && hyp(w.x - p.x, w.y - p.y) < WINDR) },
  wave: { name: 'Swept', s: 'The wave pushes you along', ic: 'p_drop', on: p => !!W.surf && !(W.surf.t > 0) && surfIn(p, W.surf) },
  rob: { name: 'Robbed', s: 'Someone here has your gems. Catch them', ic: 'ngoc', on: () => W.foes.some(e => e.sack > 0 && !e.dead) },
  toss: { name: 'Knocked', s: 'You were thrown off your feet', ic: 'e_stun', on: () => !!W.toss && !(W.hop > 0) },
  cold: { name: 'Chilled', s: 'Too close to a Brr-serker: −28% move speed', ic: 'chill', on: () => sapped('cold') },
  goo: { name: 'Stuck', s: 'Mud or yolk: −38% move speed', ic: 'e_slow', on: () => sapped('goo') },
  ven: { name: 'Venom', s: 'Step out of the green puddle', ic: 'p_ven', on: () => sapped('ven') },
  hug: { name: 'Hugged', s: 'You cannot walk for a moment', ic: 'cact', on: () => sapped('hug') },
  tied: { name: 'Tied up', s: 'You cannot walk away from the puppet', ic: 'strng', on: () => W.foes.some(e => e.tied > 0 && !e.dead) },
  gust: { name: 'Blown back', s: 'Step out of the wind', ic: 'fanfa', on: () => sapped('gust') },
  lag: { name: 'Off beat', s: '−35% attack speed', ic: 'p_note', on: () => sapped('lag') },
  reek: { name: 'Stinky', s: 'Too close to Something Fishy: −20% attack speed', ic: 'fishy', on: () => sapped('reek') },
  lock: { name: 'Locked', s: 'One weapon is padlocked for a moment', ic: 'p_lock', on: () => sapped('lock') },
  mud: { name: 'Slowed', s: 'Quicksand: −45% move speed', ic: 'e_slow', on: p => MAPS[G.run.map].terra === 'mud' && W.terra.length > 0 && !!inTerra(p) },
  ice: { name: 'Slippery', s: 'Ice: hard to stop or turn', ic: 'j_ice', on: p => finIs('jotun') || MAPS[G.run.map].terra === 'ice' && W.terra.length > 0 && !!inTerra(p) },
  out: { name: 'Get inside', s: 'It hurts outside the ring', ic: 'tw_ring', on: p => (finIs('quetz') || finIs('dragon')) && FINALES[W.fin.k].zone(W.fin, p.x, p.y) || hasTwist('ring') && hyp(p.x, p.y) > ringR() },
  itch: { name: 'Keep moving', s: 'The Red Shoes hurt you when you stand still', ic: 'c_shoes', on: p => !!W.s.itch && p.still >= .35 && !(W.nap > 0) },
  hungry: { name: 'Starving', s: 'You lose 1 HP every 2 seconds', ic: 'tw_bowl', on: () => hasTwist('hungry') },
  cut: { name: 'Crossed out', s: 'A weapon fell on the stage. Pick it up', ic: 'x_cut', on: () => !!W.ed?.cut },
  mirror: { name: 'Reversed', s: 'Your controls are flipped', ic: 'tw_mirror', on: () => hasTwist('mirror') },
  meat: { name: 'Well fed', s: 'Steak makes you attack faster', ic: 'steak', good: 1, on: () => W.meatT > 0 }
}, illTip = { k: '', end: 0 }; for (const k in WX) ILLS['wx_' + k] = { name: WX[k].name, s: WX[k].s, ic: WX[k].ic, sky: 1, on: () => skyIs(k) }; // trời đang thế nào cũng là một ô nhỏ
// illTip: ô đang được trỏ (chuột: tới khi rời ra) hoặc vừa chạm (điện thoại: 2,5 giây)
function hudIlls() {
  const T = W.ills ||= {}, box = $('ills'); if (W.over || illTip.end && performance.now() > illTip.end) { illTip.k = ''; illTip.end = 0; }
  const L = Object.keys(ILLS).map(k => { if (!W.over && ILLS[k].on(W.p)) T[k] = W.time + .7; const live = !W.over && T[k] > W.time; return [k, live, illTip.k === k]; }), s = L.map(q => +q[1] + 2 * q[2]).join(''); if (seen.ills === s) return;
  seen.ills = s; if (!box.firstChild) box.innerHTML = L.map(([k]) => `<span data-ill="${k}" role="img" aria-label="${ILLS[k].name}" hidden>${ic(ILLS[k].ic)}<em><b>${ILLS[k].name}</b>${ILLS[k].s}</em></span>`).join('');
  L.forEach(([, live, tip], i) => { const q = box.children[i]; q.hidden = !live && !tip; q.className = (tip ? 'tip ' : '') + (ILLS[L[i][0]].good ? 'good ' : ILLS[L[i][0]].sky ? 'sky ' : '') + (live ? '' : 'gone'); }); // đang trỏ mà hết dính thì giữ lại, mờ đi
}
// Thanh máu trên đầu màn hình: trùm, tinh anh, bóng ma ván trước. Nhiều con thì mỗi con một thanh, tối đa ba.
function hudBoss() {
  const L = W.foes.filter(e => !e.dead && !e.pal && (e.f.boss || e.f.champ)).sort((a, b) => (b.f.boss || 0) - (a.f.boss || 0)).slice(0, 3), s = L.length ? (W.boss ? 'boss:' : 'champ:') + L.map(e => e.id + (e.f.cast ? e.hero : '') + (e.mad ? '!' : '') + (W.fin ? '*' : '')) : '', B = $('bossBar');
  if (seen.big !== s) { seen.big = s; $('hud').dataset.bar = s.split(':')[0]; B.className = 'n' + L.length; B.innerHTML = L.map(e => `<div class="bb${e.f.boss ? ' big' : ''}${e.mad ? ' mad' : ''}${e.f.boss && finOn(G.run) ? W.fin ? ' enc' : ' due' : ''}"><s></s><i></i><img src="${iconURL(e.f.cast && e.hero || e.id, 100)}" alt=""><b>${CHARS[e.f.cast && e.hero]?.name || e.f.name}</b><u></u></div>`).join(''); }
  L.forEach((e, i) => { const q = B.children[i], n = Math.max(0, Math.ceil(e.hp)).toLocaleString('en-US'), k = `scaleX(${Math.round(clamp(e.hp / e.hp0, 0, 1) * 500) / 500})`; if (q.lastChild.textContent !== n) q.lastChild.textContent = n; if (q.k !== k) { q.k = k; q.children[0].style.transform = q.children[1].style.transform = k; } });
}
function hud() {
  const p = W.p, r = G.run, hp = Math.max(0, Math.ceil(p.hp)); put1('hpTxt', `${hp}/${W.s.hp}`); $('hpFill').style.transform = `scaleX(${clamp(hp / W.s.hp, 0, 1)})`; put1('cashTxt', String(Math.floor(r.cash)));
  put1('rowTxt', W.streak >= 5 ? '×' + W.streak : '');
  hudDare(); hudRoom(); if (W.room) return; put1('timeTxt', W.boss || W.gym ? '' : isStory(r) ? W.job && !W.job.end ? SCENES[W.job.k].show(W.job) : '' : String(Math.max(0, Math.ceil(W.t))));
  const [t, f] = perkState(), q = Math.round(f * 40) / 40; put1('perkTxt', t); if (seen.f !== q) { seen.f = q; $('perk').style.background = `conic-gradient(var(--gold) ${q * 360}deg,var(--ink) 0)`; $('perk').classList.toggle('full', q >= 1); }
  const u = Math.floor(W.ult ? 40 * W.ult.t / ultOf(r).T : W.juice / ULT_NEED * 40) / 40; if (seen.u !== u) { seen.u = u; $('ultBtn').style.setProperty('--q', u * 360 + 'deg'); $('ultBtn').classList.toggle('full', ultHas()); }
  const bud = !W.gym && W.buddy?.id, pal = bud ? bud + duetReady() : ''; if (seen.pal !== pal) { seen.pal = pal; const el = $('ultPal'); el.hidden = !pal; if (pal) { el.src = iconURL(bud, 60); el.classList.toggle('off', !duetReady()); el.alt = `${CHARS[bud].name} ${duetReady() ? 'joins in' : 'rests for now'}`; } } // diễn chung rồi thì mặt bạn xám đi tới hết wave
  hudBoss(); hudIlls(); hudEvo(); hudFans();
  if (!$('hint').hidden && (W.moved = (W.moved || 0) + (p.moving ? 1 : 0)) > 25) $('hint').hidden = true;
}
function go(fight) {
  const r = G.run; document.activeElement?.blur(); if (!fight) secretGo(); startFight(); if (fight) thawFight(fight); luckyRunId(r); keepFight(); rankIn(!fight); fitIn(!fight); $('pips').innerHTML = pipsHTML(r.wave); $('cashIc').src = iconURL('ngoc', 44); $('perkIc').src = iconURL(who(r).ic, 44); $('perkIc').alt = who(r).perk; $('ultIc').src = iconURL(ultOf(r).ic, 100); $('ultBtn').setAttribute('aria-label', 'Ultimate: ' + ultOf(r).name); seen.u = -1;
  $('hint').hidden = r.wave > 0; $('hud').classList.toggle('vil', !!r.vil); show('hud'); if (r.room) return; if (isStory(r)) tellScene(); toast(isStory(r) ? sceneTip(r).name : isTall(r) && r.wave === TALL[r.tall].from ? TWISTS[r.tw[0]].name + '!' : W.boss ? bossMaps(r).map(m => FOES[MAPS[m].boss].name).join(' & ') : W.omen ? W.omen.name : W.sky ? WX[W.sky.k].name : isTour(r) && !(r.wave % 2) ? MAPS[r.map].name : `Wave ${r.wave + 1}`);
}

/* ---------- tạm dừng, kết thúc ---------- */
function pauseGame(on) { if (G.phase !== 'fight') return; G.paused = on; secretPause(on); input.keys.clear(); input.stick = null; if (on) { keepFight(); gymDirty = 0; drawPause(); show('pause'); $('pause').querySelector('[data-act=resume]').focus(); } else if (!gymHeld || !gymResume()) show('hud'); }
// Đang có gì: 6 ô vũ khí, rồi nội tại của tướng, tài năng và kỹ năng. Bấm vào thì xem chi tiết, không mua bán ở đây.
const kitHTML = r => `<div class="kit">${r.vil ? '' : `<h3>Weapons</h3><div class="slots${isHyde(r) ? ' hyd' : ''}">${hydFaces(r)}${slotList(r).map((i, j) => { const g = r.weapons[i]; return g ? `<button class="slot${hydCls(r, j)} lv${g.lv}${rarCls(g)}" data-k="s${i}" data-info="g:${i}" aria-label="${gunName(g)} ${weaponRank(g)}">${gunFace(g)}${share(r, g)}</button>` : `<div class="slot${hydCls(r, j)} empty"></div>`; }).join('')}</div>`}
  <h3>${r.vil ? 'Moves' : 'Skills'}</h3><div class="items">${blackTile(r)}${tourTile(r)}${nemTile(r)}${pinTiles(r)}${snackTiles(r)}${dishTiles(r)}${evoTile(r)}${buddyTile(r)}${fitTile(r)}${gearTiles(r)}<button class="it tal" data-k="c" data-info="${r.vil ? 'z:' + r.vil : 'c:' + r.char}" aria-label="${who(r).perk}">${img(who(r).ic, 100)}</button>${partTiles(r)}${r.vil ? `<button class="it tal" data-k="u" data-info="z:${r.vil}" aria-label="${ultOf(r).name}">${img(ultOf(r).ic, 100)}</button>` : ''}${r.talents.map(t => `<button class="it tal" data-k="l${t}" data-info="l:${t}" aria-label="${who(r).tal[t][0]}">${img(who(r).tal[t][3], 100)}</button>`).join('')}${relicTiles(r)}${Object.entries(r.skills).map(([id, q]) => `<button class="it sk" data-k="p${id}" data-info="p:${id}" aria-label="${SKILLS[id].name} level ${q}">${img(SKILLS[id].ic, 100)}${q > 1 ? `<b>${q}</b>` : ''}</button>`).join('')}</div></div>`;
const RUN_ACTIONS = {
  restart: ['Restart', 'Start this run over from the beginning.'],
  end: ['End the Run', 'Clear this run and return to the main menu.'],
};
const canLeaveFight = () => G.phase === 'fight' && G.paused && !gymHeld && !W?.over;
const runActions = () => canLeaveFight() ? '<div class="row run-actions">' + Object.entries(RUN_ACTIONS).map(([key, [name]]) => `<button class="${key === 'end' ? 'danger-btn' : ''}" data-k="run-${key}" data-info="run-exit:${key}">${name}</button>`).join('') + '</div>' : '';
function leaveFight(action) {
  if (!canLeaveFight() || !RUN_ACTIONS[action] || info !== 'run-exit:' + action) return;
  const r = G.run;
  closeInfo();
  bankCry(r);
  saveMeta();
  save = null;
  setRun(null);
  G.run = null;
  G.paused = false;
  if (action === 'restart') replayRun(r);
  else openStart();
}
function replayRun(r) {
  if (isTall(r)) return playTall(r.tall);
  if (isStory(r)) return playStory(r.story, r.char);
  if (isTour(r)) return newTour(r.char);
  if (r.rush) return newRush(r.char);
  if (r.daily) return playTale(r.daily);
  newRun(r.char, r.map, r.danger, null, null, r.starter || startGun(r.char));
}
const drawPause = () => { $('pause').innerHTML = W?.room && G.phase === 'fight' ? roomPanel() : gymHeld ? gymPanel() : `<div class="card">${img(meKey(G.run), 130)}${skulls(G.run.danger)}${G.run.tw ? `<p class="twchips">${G.run.tw.map(k => `<span class="chip ${TWISTS[k].good ? 'pos' : 'neg'}">${ic(TWISTS[k].ic)}${TWISTS[k].name}</span>`).join('')}</p>` : ''}${isStory(G.run) ? `<p class="goal">${ic(sceneTip(G.run).ic)}<span><b>${sceneTip(G.run).name}</b>${sceneTip(G.run).s}</span></p>` : ''}${kitHTML(G.run)}<div class="acts"><button class="gold" data-act="resume">${PLAY}Resume</button><div class="row kn">${knobs()}</div><button data-act="home">${HOME}Main menu</button>${runActions()}${RUN.run ? `<p class="keep">${ic('i_check')}Saved. Continue any time</p>` : ''}</div></div>`; };
// Ở shop và màn chọn kỹ năng cũng mở được bảng này. Màn phía sau vẫn còn nguyên, chỉ khoá lại.
const HOME = '<svg class="house" viewBox="0 0 13 12" width="24" height="22" shape-rendering="crispEdges" aria-hidden="true"><path d="M6 0h1v1h1v1h1v1h1v1h1v1h1v1h1v1h-2v5H8V8H5v4H2V7H0V6h1V5h1V4h1V3h1V2h1V1h1z" fill="currentColor"/></svg>';
const homeBtn = () => `<button class="homeb" data-k="home" data-act="leave" aria-label="Menu">${HOME}</button>`;
const under = () => G.phase === 'shop' ? $('shop') : G.phase === 'talent' ? $('talent') : null;
function openLeave() { const u = under(); if (!u) return; closeInfo(); drawPause(); u.inert = true; $('pause').hidden = false; $('pause').querySelector('[data-act=resume]').focus(); }
function closeLeave() { const u = under(); if (!u) return; $('pause').hidden = true; u.inert = false; u.querySelector('.homeb')?.focus({ preventScroll: true }); }
const quitTo = f => () => { saveMeta(); f(); };
const foeCalled = k => (/^(Anubis$|The )/.test(FOES[k].name) ? '' : FOES[k].boss ? 'the ' : /^[AEIOU]/.test(FOES[k].name) ? 'an ' : 'a ') + FOES[k].name;
// Sắp mở được gì: tướng hoặc map rẻ nhất còn khoá. Bấm vào thì tới đúng chỗ đó.
function soonHTML() {
  const L = [...Object.keys(CHARS).filter(k => !ownsHero(k)).map(k => ['char', k, HERO_PRICE[k], CHARS[k].name]), ...Object.keys(MAPS).filter(k => !mapOpen(k)).map(k => ['spot', k, MAPS[k].price, MAPS[k].name])].sort((a, b) => a[2] - b[2]), c = coins(), t = L.filter(q => q[2] <= c).pop() || L[0]; if (!t) return '';
  const ok = t[2] <= c; return `<button class="soon ${ok ? 'on' : ''}" data-act="soon" data-${t[0]}2="${t[1]}">${img(t[0] === 'char' ? t[1] : MAPS[t[1]].boss, 60)}<span><b>${ok ? 'Unlock ' : ''}${t[3]}</b><i class="bar"><i style="width:${Math.min(100, c / t[2] * 100)}%"></i></i></span><em>${ic('coin', 'Coins')}${ok ? t[2] : `${c}/${t[2]}`}</em></button>`;
}
function goSoon(b) { const { char2: h, spot2: m } = b.dataset; openMenu(); if (h) { chosen = h; drawMenu(); return setStage('pick', h); } openMaps(); spot = m; drawMaps(); $('maps').querySelector('.go:not(:disabled),[aria-pressed=true]').focus({ preventScroll: true }); }
function showEnd(kind) {
  if (isStory(G.run)) { save = null; return storyOver(kind); } if (isTour(G.run)) { save = null; return tourOver(kind); } const r = G.run, win = kind === 'won', more = win && !isTall(r) && !r.rush; G.phase = 'end'; save = null; setRun(null); const boss = isBoss(r.wave) ? bossOf(r) : ''; const up = win && r.danger + 1 > dangerMax() && r.danger + 1 < DANGER.length && !!dangerMax(); if (win && isTall(r)) earn(10); else if (win) { badgeWin(r); tally('wins'); flag('hero', r.char); if (nightOf(r)) flag('moonw', r.char); if (r.danger >= 3 && !META.st.gold?.[r.char]) { flag('gold', r.char); news.push({ ic: r.char, name: 'Golden', s: `New outfit for ${CHARS[r.char].name}` }); } peak('dwin', r.danger); peak('danger', Math.min(DANGER.length - 1, r.danger + 1)); if (!r.healed) peak('iron', 1); if (cursed(r).length) peak('cursewin', 1); if (fullSuit(r.gear)) peak('suitwin', 1); earn(40); } const haunt = kind === 'lost' ? leaveGhost(r) : 0, nem = kind === 'lost' ? nemLost(r) : null; const mark = win ? stampWin(r) : 0, gift = win ? isTall(r) ? payTall(r) : payTale(r) : 0, banked = bankCry(r); if(win) pearlPay(r,true,gift); saveMeta(); checkAch();
  if (more) setRun({ ...r, won: 1, fight: freezeFight() }); // giữ ván sau khi hạ trùm, lưu sau lúc phát thưởng để vào lại không lệch và không được thưởng lần nữa
  const by = win || !r.by ? 0 : nem?.up && r.by === nem.q.k ? [lookNem(nem.q), nemName(nem.q)] : r.by === 'past0' ? ['past0', 'your own ghost'] : Array.isArray(r.by) ? r.by : FOES[r.by] ? [r.by, foeCalled(r.by)] : 0;
  $('end').innerHTML = `<div class="card ${win ? 'win' : ''}">${img(win ? meKey(r) : by ? by[0] : boss || MAPS[r.map].foe || 'cuongthi', 130)}<h2>${win ? 'Victory!' : r.rush ? `${r.rush.n}/${RUSH.length} bosses` : r.endless ? `Wave ${r.wave + 1}` : 'Defeated!'}</h2>${by ? `<p class="byw">by ${by[1]}</p>` : ''}${r.endless ? `<p class="note best">${ic('cup')}<span>Best: wave <b>${Math.max(r.wave, META.st.deep || 0) + (r.wave >= (META.st.deep || 0) ? 1 : 0)}</b></span></p>` : pipsHTML(r.wave)}${skulls(r.danger)}<p class="haul">${ic('coin', 'Coins')}+${r.coins}<span>${ic('i_dmg', 'Monsters defeated')}${r.kills}</span></p><div class="slots">${r.weapons.map(g => `<div class="slot lv${g.lv}${rarCls(g)}">${gunFace(g)}${share(r, g)}</div>`).join('')}</div>${questRow()}
    <div class="ups">${mapUps(r)}${banked ? `<p class="up on">${ic('cryp')}<span>+${banked} Cryptid ${banked > 1 ? 'coins' : 'coin'} banked</span></p>` : ''}${r.fresh?.length ? `<p class="up on">${r.fresh.slice(0, 4).map(k => ic(k, ITEMS[k].name)).join('')}<span>${r.fresh.length > 1 ? r.fresh.length + ' new trophies' : 'New trophy: ' + ITEMS[r.fresh[0]].name}</span></p>` : ''}${haunt ? `<p class="up boo">${ic(lookOf(r))}<span>Your ghost waits at wave ${haunt}</span></p>` : ''}${nem ? `<p class="up nemu">${ic(lookNem(nem.q))}<span>${nem.up ? `${nemName(nem.q)} is now ${JOBT[nem.q.rk].name}` : `${nemFull(nem.q)} will remember you`}</span></p>` : ''}${mark ? `<p class="up on">${ic('stamp')}<span>New stamp: +${mark} coins</span></p>` : ''}${gift ? `<p class="up on">${ic('cal')}<span>${isTall(r) ? TALL[r.tall].name : 'Daily Tale won'}: +${gift} coins</span></p>` : ''}${up ? `<p class="up on">${ic('i_skull')}<span>Danger ${r.danger + 1} unlocked</span></p>` : ''}${win && r.rush ? `<p class="up on">${ic('i_as')}<span>${clock(r.rush.t)}${r.rush.rec ? ' New record!' : ''}</span></p>` : ''}${soonHTML()}</div>${win && isTall(r) ? `<button class="gold" data-act="${r.tall < TALL.length - 1 ? 'nextt' : 'talls'}">${PLAY}${r.tall < TALL.length - 1 ? 'Next tale' : 'All tales'}</button>` : more ? `<button class="gold" data-act="deep">${PLAY}Keep going</button>` : `<button class="gold" data-act="again">${PLAY}Play again</button>`}<div class="row">${isTall(r) ? '<button data-act="talls">Tall Tales</button>' : `<button data-act="menu">${win ? 'New run' : 'Hero & map'}</button>`}<button data-act="home">${HOME}Main menu</button></div>${more && RUN.run ? `<p class="keep">${ic('i_check')}Saved. Continue any time</p>` : ''}</div>`; show('end'); $('end').querySelector('.gold').focus();
}

/* ---------- sự kiện ---------- */
document.addEventListener('click', e => {
  if (e.target.id === 'info') return closeInfo();
  if (e.target === $('daily')) return closeDaily(); if (e.target === $('pets')) return closePets(); if (e.target === $('sets')) return closeSets(); if (e.target === $('info')) return closeInfo(); // bấm ra ngoài bảng là đóng
  const b = e.target.closest('button'); if (!b || b.disabled) return; const d = b.dataset, r = G.run; wakeAudio(); if(d.trade) return blackTrade(+d.trade,d.order); if (d.bountyBuy) return nemBuy(d.bountyBuy); if (d.cryBuy) return cryBuy(d.cryBuy); if (d.cryEquip) return cryEquip(d.cryEquip); if (b.id === 'pauseBtn') return pauseGame(true);
  if (d.set) return takeSet(d.set); if (d.tale) { S.buy(); return openTall(); } if (d.tall) { S.buy(); return openTallOne(+d.tall); } if (d.telltall) return playTall(+d.telltall); if (storyTap(d) || tourTap(d)) return; if (d.night) return takeNight(d.night); if (d.room) return playRoom(d.room); if (luckyTap(d)) return; if (d.runExit) return leaveFight(d.runExit); if (d.act === 'exitpractice') return exitPractice(); if (d.info) return openInfo(d.info); if (d.gym) return openGym(d.gym); if (gymHeld && gymTap(d)) return; if (d.act === 'close') return closeInfo();
  if (d.relic) return takeRelic(d.relic); if (d.pet) return takePet(d.pet); if (d.fit) return takeFit(+d.fit); if (d.camp) return takeCamp(d.camp); if (d.snack) return takeSnack(d.snack); if (d.start) return takeStart(d.start);
  if (d.cls !== undefined) return takeCls(d.cls, d.turn);
  if (d.char) { chosen = d.char; S.buy(); const t = $('menu').scrollTop; drawMenu(); setStage('pick', chosen); $('menu').scrollTop = t; $('menu').querySelector(`[data-char=${chosen}]`).focus({ preventScroll: true }); return; }
  if (bookTap(d)) return; if (d.tip) { if (askTip(d.tip)) { S.buy(); drawSecrets(); ($('ach').querySelector('[data-tip]') || $('ach').querySelector('.back')).focus({ preventScroll: true }); } return; }
  if (d.map) return takeMap(d.map);
  if (d.danger) { store.set({ danger: +d.danger }); S.buy(); drawMaps(); return $('maps').querySelector(`[data-danger="${d.danger}"]`).focus(); }
  if (d.tal) return takeTalent(+d.tal); if (d.skill) return takeSkill(d.skill); if (d.act === 'rest') return takeRest(); if (d.act === 'skip') return skipPick(); if (d.meet) return takeMeet(+d.meet); if (d.act === 'on') return toShop(); if (d.road) return takeRoad(d.road); if (d.nem) return takeNem(d.nem); if (d.ceo) return takeCeo(d.ceo);
  if (G.phase === 'shop' && d.act !== 'leave' && $('pause').hidden) {
    if (d.split) { const [i, n] = d.split.split(':').map(Number); pickSplit(i, n); drawShop(); openInfo('g:' + i); return $('info').querySelector('.fk.on')?.focus({ preventScroll: true }); }
    if (d.merge) { const w = armAt(d.merge); merge(w, d.with ? armAt(d.with) : undefined); drawShop(); return openInfo('g:' + parseInt(armKey(w))); }
    if (d.mythMode !== undefined) return pickMythStyle(d.mythMode);
    if (d.tune) { const w = armAt(d.tune); if (tuneGun(r, w)) { drawShop(); saveMeta(); openInfo('g:' + parseInt(d.tune, 10)); } return; }
    if(d.absorb) return blackAbsorb(+d.absorb);
    if(d.blind) { const g=blindFuse(+d.blind,+d.donor); drawShop(); return g && openInfo('g:'+r.weapons.indexOf(g)); }
    if (d.fuse) { const g = fuse(r.weapons[+d.fuse], d.into); drawShop(); return g && openInfo('g:' + r.weapons.indexOf(g)); }
    if (d.act === 'cook') return potCook(); if (d.act === 'croak') { if (croak()) { drawShop(); openInfo('sky'); } return; } if (d.pot || d.unpot) return potTap(d); if (d.act === 'pack') return openPack(); if (d.stk) return takeSticker(d.stk); if (d.put) return stickOn(...d.put.split(',').map(Number)); if (d.peel) return peelOff(+d.peel);
    if (d.strip) { sellPiece(d.strip); closeInfo(); return drawShop(); }
    if (d.tape) { const w = tapeUp(...d.tape.split(',').map(Number)); drawShop(); return w && openInfo('g:' + r.weapons.indexOf(w)); } if (d.untape) { tapeOff(+d.untape); drawShop(); return openInfo('g:' + d.untape); }
    if (d.hyde) { hydMove(+d.hyde); drawShop(); return openInfo('g:' + d.hyde); }
    if (d.give) { if (giveGun(+d.give)) { closeInfo(); drawShop(); openInfo('m:0'); } return; } if (d.take) { if (takeBack(+d.take)) { drawShop(); hands(r).length ? openInfo('m:0') : closeInfo(); } else toast('Your bag is full'); return; }
    if (d.sell) { if (r.weapons.length < 2 && tapRun('last', 5000) < 2) return void (b.textContent = 'Your last one?'); r.cash += sellPrice(r.weapons[+d.sell]); soldOff(r, r.weapons[+d.sell]); keepSticker(r.weapons[+d.sell]); r.weapons.splice(+d.sell, 1); tally('sold'); S.coin(); closeInfo(); return drawShop(); }
    if (d.dare) return takeDare(+d.dare);
    if (d.buy || d.cpay) { const g = d.cpay ? payCry(+d.cpay) : buy(+d.buy); if (g) { drawShop(); return openInfo(typeof g === 'string' ? g : 'g:' + r.weapons.indexOf(g)); } } else if (d.keep) r.offers[+d.keep].lock = !r.offers[+d.keep].lock; else if (d.act === 'patch') patchUp(); else if (d.act === 'reroll') { reroll(); drawShop(); return deal(); } else if (d.act === 'fight') return go();
    return drawShop();
  }
  ({ soon: () => goSoon(b), gym: () => openGym(), continue: continueRun, deep: goEndless, start: pickHero, ach: openAch, quests: openQuestBoard, book: () => { page = 'top'; openBook(); }, cover: toCover, pins: () => openPets(drawPinBoard), rush: () => { chosen = tourHero(); $('daily').hidden = true; $('start').inert = false; newRush(chosen); }, rushes: () => atHome(openRushes), embark, nextt: () => { openStart(); $('daily').hidden = false; $('start').inert = true; openTallOne(r.tall + 1); }, talls: () => atHome(openTall), story: openStory, gotour: goTour, tours: () => atHome(openTour), hols: () => openHols(), hat: () => takeHol('hat'), holoff: () => takeHol('holoff'), party: () => takeHol('party'), story1: () => { openStart(); openStory(); }, nextpage: () => { openStart(); openPage(r.vil ? nextFlip(r.story) : r.story + 1); }, again: () => replayRun(r), daily: openDaily, pets: openPets, fits: openFits, camp: openCamp, unpets: closePets, undaily: closeDaily, tale: () => playTale(), menu: quitTo(openMenu), home: quitTo(openStart), leave: openLeave, outdoor: walkOut, resume: () => under() ? closeLeave() : pauseGame(false), sets: openSets, unsets: closeSets, tosets: () => { drawSets(); $('sets').querySelector('[data-set=code]').focus({ preventScroll: true }); }, cpcode: copyCode, ldcode: takeCode, cprun: flipRun, mute: () => { cycle('mute', 'soft'); redraw(d.act); }, music: () => { cycle('quietMusic', 'softMusic'); redraw(d.act); } })[d.act]?.();
});
// Phím ở shop và màn chọn kỹ năng: số để mua hoặc chọn, R đổi hàng, Enter vào trận
function runKeys(e) {
  const u = under(); if (!u || e.repeat || info || !$('pause').hidden || e.ctrlKey || e.metaKey || e.altKey) return false;
  const n = /^(?:Digit|Numpad)([1-4])$/.exec(e.code)?.[1], b = n ? u.querySelector(`[data-buy="${n - 1}"]`) || u.querySelectorAll('.tals button')[n - 1] : e.code === 'KeyR' ? u.querySelector('[data-act=reroll]') : e.code === 'Enter' && document.activeElement === document.body ? u.querySelector('[data-act=fight]') : null;
  if (!b) return false; b.click(); return true;
}
addEventListener('keydown', e => {
  if (e.target.tagName === 'TEXTAREA' && e.code !== 'Escape') return; // đang gõ hay dán chữ
  if (info && e.code === 'Escape') return closeInfo(); if (menuKeys(e) || runKeys(e)) return e.preventDefault(); if (e.code === 'Escape' && !e.repeat && under()) return $('pause').hidden ? openLeave() : closeLeave(); const arrow = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.code]; if (arrow && (G.phase !== 'fight' || G.paused)) { if (navMove(...arrow)) e.preventDefault(); return; } if (G.phase !== 'fight') return; if ((e.code === 'KeyP' || e.code === 'Escape') && !e.repeat) return pauseGame(!G.paused);
  if (!G.paused) { if (e.code === 'Space' && !e.repeat) castUlt(); input.keys.add(e.code); if (/^(Arrow|Space)/.test(e.code)) e.preventDefault(); }
});
addEventListener('keyup', e => input.keys.delete(e.code)); addEventListener('blur', () => pauseGame(true)); // Mở game ở hai tab: tab kia vừa lưu gì thì gộp vào đây, không thì lần lưu sau của tab này đè mất.
addEventListener('storage', e => { if (e.key !== 'tuxu') return; const s = store.get(); mergeMeta(s.meta); loadLuckyLooks(); if (takeRun(s.run) && !$('start').hidden) drawStart(); else if (tab === 'quest' && !$('ach').hidden) drawQuestBoard(); });
// Rời trang thì ghi lên kho ngay, đừng đợi nhịp: máy khác mở ra là thấy đúng chỗ đang chơi.
const leaving = () => { runCell.push(); metaCell.push(); }; addEventListener('pagehide', () => { keepFight(); leaving(); }); document.addEventListener('visibilitychange', () => { if (document.hidden) { pauseGame(true); leaving(); } });
$('ultBtn').addEventListener('pointerdown', e => { e.preventDefault(); castUlt(); }); $('ultBtn').addEventListener('click', e => { if (!e.detail) castUlt(); });
for (const t of ['pointerover', 'pointerout', 'pointerdown']) for (const box of ['ills', 'evo', 'fans']) $(box).addEventListener(t, e => { const k = box !== 'ills' ? box : e.target.closest('[data-ill]')?.dataset.ill || '', mouse = e.pointerType === 'mouse'; if (t === 'pointerdown' ? !mouse : mouse) { illTip.k = t === 'pointerout' ? '' : k; illTip.end = mouse ? 0 : performance.now() + 2500; } });
cv.addEventListener('pointerdown', e => { if (G.phase !== 'fight' || G.paused) return; try { cv.setPointerCapture(e.pointerId); } catch { } input.stick = { id: e.pointerId, x: e.clientX, y: e.clientY, dx: 0, dy: 0 }; });
cv.addEventListener('pointermove', e => { const s = input.stick; if (!s || s.id !== e.pointerId) return; const dx = (e.clientX - s.x) / 45, dy = (e.clientY - s.y) / 45, m = Math.max(1, Math.hypot(dx, dy)); s.dx = dx / m; s.dy = dy / m; });
for (const t of ['pointerup', 'pointercancel']) cv.addEventListener(t, e => { if (input.stick?.id === e.pointerId) input.stick = null; });

/* ---------- khởi động; ván đang chơi được giữ khi trang cập nhật bản mới ---------- */
function boot(d) {
  loadMeta(); loadLuckyLooks(); if (CHARS[store.get().char]) chosen = store.get().char; setTimeout(setHand); G.mute = !!store.get().mute; G.still = !!store.get().still; G.quietMusic = !!store.get().quietMusic; for (const k of ['soft', 'softMusic', 'noNum', 'autoUlt', 'lefty']) G[k] = !!store.get()[k]; const r = goodRun(d?.save);
  if (r && !r.fight && (r.wave || r.pick)) enterRun(r); else openStart();
  document.fonts?.load('900 20px Handjet'); document.fonts?.load('20px "Jersey 20"', '0'); requestAnimationFrame(frame); openCloud();
}
const hot = window.claude?.hot; hot?.snapshot?.(() => ({ save })); if (hot?.ready) hot.ready(boot); else boot(hot?.data);
