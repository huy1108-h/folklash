// Menu, shop, tài năng, HUD, bảng chi tiết và điều khiển.
// Nguyên tắc: hình + con số trước, một câu thật ngắn, bấm vào mới hiện mô tả đầy đủ.
const $ = id => document.getElementById(id);
const store = { get() { try { return JSON.parse(localStorage.tuxu || '{}'); } catch { return {}; } }, set(o) { try { localStorage.tuxu = JSON.stringify({ ...this.get(), ...o }); } catch { } } };
let fresh = 0, chosen = 'giong', info = null, save = null, toastT, back = null;
const show = id => { $('shop').inert = $('talent').inert = false; for (const k of ['start', 'menu', 'maps', 'ach', 'shop', 'talent', 'hud', 'pause', 'end']) $(k).hidden = !(k === id || (k === 'hud' && id === 'pause')); closeInfo(); setStage(id === 'start' ? 'start' : id === 'menu' ? 'pick' : '', id === 'menu' ? chosen : ''); };
function toast(s) { if (G.manual) return; $('toast').textContent = s; $('toast').classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => $('toast').classList.remove('on'), 1200); }
const keepSave = () => { save = JSON.parse(JSON.stringify(G.run)); setRun(save); };
let savedAt = 0;
function keepFight(quiet) { // lưu cả trận đang đánh: mỗi giây một lần, và ngay khi tạm dừng hay đóng trang
  if (G.manual || G.phase !== 'fight' || W.over) return; savedAt = performance.now(); save = { ...JSON.parse(JSON.stringify(G.run)), fight: freezeFight() }; setRun(save, quiet);
}

/* ---------- mảnh ghép giao diện ---------- */
const ic = (id, label = '') => `<img class="ic" src="${iconURL(id, 44)}" alt="${label}"${label ? ` title="${label}"` : ''}>`;
const num = (v, t) => { const a = Math.abs(v), s = t === '%' ? Math.round(a * 100) + '%' : String(Math.round(a * 100) / 100); return (v < 0 ? '−' : '+') + s; };
const chip = (icon, text, cls = '', label = '') => `<span class="chip ${cls}">${ic(icon, label)}${text}</span>`;
const chips = st => Object.entries(st).filter(([k]) => STAT[k]).map(([k, v]) => chip(STAT[k][0], num(v, STAT[k][2]), v < 0 ? 'neg' : 'pos', STAT[k][1])).join('');
const setBadge = q => `<span class="sb ${q}" title="${SETS[q].name}">${ic('s_' + q, SETS[q].name)}</span>`;
const stars = lv => `<span class="stars" aria-label="Level ${lv}">${'<i></i>'.repeat(lv)}</span>`;
const sec = x => x.toFixed(1) + 's';
const gunChips = (id, lv) => chip('i_dmg', Math.round(WEAPONS[id].dmg * CFG.lvDmg[lv - 1]), '', 'Damage') + chip('i_as', sec(WEAPONS[id].cd * CFG.lvCd[lv - 1]), '', 'Time between attacks');
const fxChip = id => { const f = WEAPONS[id].fx; return f ? `<span class="chip fx">${ic(FXS[f[0]][1], FXS[f[0]][0])}</span>` : ''; };
const PLAY = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 3l15 9-15 9z" fill="currentColor"/></svg>';

/* ---------- start menu ---------- */
let logo;
const knob = (act, on, text, icon) => `<button class="knob ${on ? '' : 'off'}" data-act="${act}" aria-pressed="${on}">${icon}<span>${text}</span></button>`;
const SND = '<svg viewBox="0 0 12 12" width="24" height="24" shape-rendering="crispEdges" aria-hidden="true"><path d="M1 4h2v4H1zM3 3h1v6H3zM4 2h1v8H4zM5 1h1v10H5zM7 4h1v4H7zM9 2h1v8H9z" fill="currentColor"/></svg>', SHK = '<svg viewBox="0 0 12 12" width="24" height="24" shape-rendering="crispEdges" aria-hidden="true"><path d="M4 2h4v8H4zM2 3h1v6H2zM9 3h1v6H9zM0 5h1v2H0zM11 5h1v2h-1z" fill="currentColor"/></svg>';
const knobs = () => knob('mute', !G.mute, 'Sound', SND) + knob('still', !G.still, 'Shake', SHK);
function drawStart() {
  $('start').classList.toggle('has', !!RUN.run); $('start').innerHTML = `${purse()}<h1><img class="logo" src="${logo ||= logoURL()}" alt="Folklash"></h1><nav>${RUN.run ? `<button class="gold go cont" data-act="continue">${img(RUN.run.char, 100)}<span>Continue<small>${waveName(RUN.run)}</small></span></button><button class="cups newg" data-act="menu">${PLAY}New game</button>` : `<button class="gold go" data-act="menu">${PLAY}Play</button>`}<button class="cups" data-act="ach">${ic('cup')}Achievements${claimable() ? `<b>${claimable()}</b>` : ''}</button><div class="row">${knobs()}</div></nav><small>Fire, snow and petal effects: pixelfx (MIT)</small>`;
}
const purse = () => `<span class="wallet" role="img" aria-label="${coins()} coins">${ic('coin')}${coins()}</span>`;
const waveName = r => r.wave >= CFG.waves.length ? 'Boss' : 'Wave ' + (r.wave + 1);
// Vào lại ván đang dở, đúng chỗ đã thoát: giữa trận, lúc chọn kỹ năng, hoặc ở shop
function enterRun(r) { const { fight, ...run } = JSON.parse(JSON.stringify(r)); G.run = run; if (fight) go(fight); else if (r.pick) openTalent(); else if (r.wave) openShop(); else go(); }
function continueRun() { const r = goodRun(RUN.run); if (r) enterRun(r); else { setRun(null); openStart(); } }
function openStart() { G.phase = 'menu'; save = null; drawStart(); show('start'); }
const redraw = act => { if (!$('start').hidden) { drawStart(); $('start').querySelector(`[data-act=${act}]`).focus(); } else drawPause(); };
// Phím: mũi tên đổi nhân vật, Enter vào trận, Esc quay lại
function menuKeys(e) {
  if (info || e.repeat) return false; const enter = e.code === 'Enter' || e.code === 'Space', on = document.activeElement?.tagName === 'BUTTON' && document.activeElement.offsetParent !== null;
  if (!$('start').hidden) { if (enter && !on) { $('start').querySelector('.go').click(); return true; } return false; }
  if (e.code === 'Escape' && !$('ach').hidden) { openStart(); return true; } if (e.code === 'Escape' && !$('maps').hidden) { openMenu(); return true; }
  if ($('menu').hidden) return false; const k = Object.keys(CHARS), s = { ArrowLeft: -1, ArrowRight: 1, KeyA: -1, KeyD: 1 }[e.code];
  if (s) { $('menu').querySelector(`[data-char=${k[(k.indexOf(chosen) + s + k.length) % k.length]}]`).click(); return true; } if (e.code === 'Escape') { openStart(); return true; }
  if (enter && (!on || document.activeElement.dataset.char)) { pickHero(); return true; } return false;
}

/* ---------- chọn nhân vật ---------- */
const backBtn = (act, label) => `<button class="back" data-act="${act}" aria-label="${label}"><svg viewBox="0 0 12 12" width="24" height="24" shape-rendering="crispEdges"><path d="M7 1h2v2H7zM5 3h2v2H5zM3 5h2v2H3zM5 7h2v2H5zM7 9h2v2H7z" fill="currentColor"/></svg></button>`;
const priceTag = n => `${ic('i_lock')}${ic('coin')}${n}`;
function pickHero() { if (ownsHero(chosen)) return openMaps(); if (buyHero(chosen)) { S.up(); checkAch(); drawMenu(); setStage('pick', chosen); $('menu').querySelector('.go').focus(); } }
function openMenu() { G.phase = 'menu'; save = null; const r = store.get(); if (CHARS[r.char]) chosen = r.char; drawMenu(); show('menu'); }
function drawMenu() {
  const c = CHARS[chosen], won = META.st.hero || {};
  $('menu').innerHTML = `<header>${backBtn('home', 'Back to start menu')}<h1>Choose a hero</h1>${purse()}</header>
  <section class="hero"><button class="big" data-info="c:${chosen}" aria-label="Details: ${c.name}"></button>
    <div class="tx"><small>${c.from}</small><h2>${c.name}</h2><p>${c.s}</p><div class="chips">${chip(c.gun, WEAPONS[c.gun].name, 'gun')}${chips(c.st)}${(c.ex || []).map(([i, t]) => chip(i, t, 'neg')).join('')}</div>
    <div class="row">${ownsHero(chosen) ? `<button class="gold go" data-act="start">${PLAY}Choose</button>` : `<button class="gold go" data-act="start" aria-label="Unlock ${c.name} for ${HERO_PRICE[chosen]} coins" ${coins() < HERO_PRICE[chosen] ? 'disabled' : ''}>Unlock ${ic('coin')}${HERO_PRICE[chosen]}</button>`}<button class="more" data-info="c:${chosen}" aria-label="Details: ${c.name}">?</button></div></div></section>
  <section class="chars">${Object.entries(CHARS).map(([id, q]) => `<button class="char ${ownsHero(id) ? '' : 'locked'}" data-char="${id}" aria-label="${q.name}${ownsHero(id) ? '' : ', locked'}" aria-pressed="${id === chosen}">${img(id, 100)}${won[id] ? `<i>${ic('i_check', 'Won')}</i>` : ''}${ownsHero(id) ? '' : `<em>${ic('coin')}${HERO_PRICE[id]}</em>`}</button>`).join('')}</section>`;
}
/* ---------- chọn map ---------- */
function openMaps() { G.phase = 'menu'; drawMaps(); show('maps'); const m = store.get().map; ($('maps').querySelector(`[data-map="${m}"]`) || $('maps').querySelector('[data-map]')).focus({ preventScroll: true }); }
function drawMaps() {
  $('maps').innerHTML = `<header>${backBtn('menu', 'Back to heroes')}<h1>Choose a map</h1>${purse()}</header><section class="maps">${Object.entries(MAPS).map(([id, m]) => { const open = mapOpen(id), won = META.st.boss?.[m.boss];
    return `<button class="map ${open ? '' : 'locked'}" data-map="${id}" ${open || coins() >= m.price ? '' : 'aria-disabled="true"'}><img class="view" src="${mapThumb(id)}" alt="${FOES[m.boss].name}">${won ? `<i>${ic('i_check', 'Won')}</i>` : ''}<b>${m.name}</b><span>${m.s}</span>
      ${open ? `<em>${ic('coin', 'Coins')}×${m.coin}</em>` : `<em class="cost">${priceTag(m.price)}</em><small>or win at ${MAPS[m.after].name}</small>`}</button>`; }).join('')}</section>`;
}
function pickMap(id) { if (mapOpen(id)) return newRun(chosen, id); if (buyMap(id)) { S.up(); drawMaps(); $('maps').querySelector(`[data-map=${id}]`).focus(); } }

/* ---------- thành tựu ---------- */
function openAch() { G.phase = 'menu'; for (const a of ACH) if (achDone(a)) META.seen[a.id] = 1; news = []; $('news').classList.remove('on'); drawAch(); show('ach'); $('ach').scrollTop = 0; }
function drawAch() {
  const rank = a => META.got[a.id] ? 2 : achDone(a) ? 0 : 1, n = ACH.filter(achDone).length;
  $('ach').innerHTML = `<header>${backBtn('home', 'Back to start menu')}<h1>Achievements <small>${n}/${ACH.length}</small></h1>${purse()}</header><section class="achs">${[...ACH].sort((a, b) => rank(a) - rank(b)).map(a => { const v = achVal(a), k = rank(a), gift = `${ic('coin', 'Coins')}${a.coin}${a.gem ? `<u>${ic('ngoc', 'Gems at the start of every run')}+${a.gem}</u>` : ''}`;
    return `<article class="ach r${k}">${img(a.ic, 100)}<div><b>${a.name}</b><p>${a.s}</p>${k === 1 && a.need > 1 ? `<span class="bar"><i style="width:${v / a.need * 100}%"></i><q>${v}/${a.need}</q></span>` : ''}</div>${k === 0 ? `<button class="gold" data-claim="${a.id}" aria-label="Claim ${a.coin} coins for ${a.name}">Claim ${gift}</button>` : k === 2 ? `<em>${ic('i_check', 'Claimed')}</em>` : `<em>${gift}</em>`}</article>`; }).join('')}</section>`;
}
const refreshMeta = () => { if (!$('start').hidden) drawStart(); else if (!$('menu').hidden) drawMenu(); else if (!$('maps').hidden) drawMaps(); else if (!$('ach').hidden) drawAch(); };

function newRun(char, map = G.run?.map || 'drum') {
  wakeAudio(); store.set({ char, map }); tally('runs');
  G.run = { char, map, coins: 0, healed: 0, wave: 0, cash: startGems(), weapons: [{ id: CHARS[char].gun, lv: 1 }], items: {}, talents: [], deaths: 0, kills: 0, rerolls: 0, offers: [], skills: {}, patches: 0 }; go();
}

/* ---------- luật shop ---------- */
function rollOffers(run) {
  const w = run.wave, luck = stats(run).luck, old = run.offers || [], ids = new Set(old.filter(o => o.lock && !o.sold).map(o => o.id)); let guns = 0;
  run.offers = [0, 1, 2, 3].map(i => {
    if (old[i]?.lock && !old[i].sold) return old[i];
    const gun = i < (w < 3 ? 2 : 1) || (Math.random() < .35 && guns < 3); let pool = Object.keys(gun ? WEAPONS : ITEMS).filter(k => !ids.has(k) && !((run.items[k] || 0) >= (ITEMS[k]?.max || 99)));
    // Ưu tiên món đang cầm để dễ ghép
    const mine = gun ? pool.filter(k => run.weapons.some(q => q.id === k)) : []; if (mine.length && Math.random() < .35) pool = mine;
    const id = pick(pool); ids.add(id); if (gun) guns++; const q = Math.random(), up = (w - 1) * .09 + luck * .07, lv = !gun ? 1 : q < up * .35 && w > 3 ? 3 : q < up ? 2 : 1;
    return { id, gun, lv, price: Math.round((gun ? WEAPONS : ITEMS)[id].price * (1 + .1 * w) * CFG.lvPrice[lv - 1]) };
  });
}
const rerollCost = () => 3 + G.run.wave + G.run.rerolls * 3;
const mate = w => G.run.weapons.find(o => o !== w && o.id === w.id && o.lv === w.lv && w.lv < 4);
const canHold = o => !o.gun || G.run.weapons.length < 6 || G.run.weapons.some(w => w.id === o.id && w.lv === o.lv && w.lv < 4);
const sellPrice = w => Math.round(WEAPONS[w.id].price * CFG.lvPrice[w.lv - 1] * .45);
function buy(i) {
  const r = G.run, o = r.offers[i]; if (!o || o.sold || !canHold(o) || r.cash < o.price) return; r.cash -= o.price; S.buy(); o.sold = true; o.lock = false;
  if (!o.gun) r.items[o.id] = (r.items[o.id] || 0) + 1; else if (r.weapons.length < 6) r.weapons.push({ id: o.id, lv: o.lv }); else { const w = r.weapons.find(w => w.id === o.id && w.lv === o.lv); if (++w.lv === 3) { S.up(); toast('Ultimate!'); } }
}
function reroll() { const r = G.run, c = rerollCost(); if (r.cash < c) return; r.cash -= c; r.rerolls++; rollOffers(r); S.buy(); }
function merge(w) { const r = G.run, m = mate(w); if (!m) return; w.lv++; r.weapons.splice(r.weapons.indexOf(m), 1); fresh = w.lv; if (w.lv === 3) S.up(); else S.buy(); }

/* ---------- màn shop ---------- */
function noteShop(r) { // các mốc nhìn vào túi đồ là biết
  peak('gems', Math.floor(r.cash)); if (r.weapons.some(w => w.lv >= 4)) peak('lv4', 1); if (r.weapons.length === 6 && Object.values(setCount(r)).some(n => n >= 6)) peak('set6', 1); if (Object.values(r.skills).some(n => n >= 3)) peak('sk3', 1); checkAch();
}
function openShop() { $('toast').classList.remove('on'); G.phase = 'shop'; drawShop(); show('shop'); $('shop').scrollTop = 0; }
function drawShop() {
  syncHp(G.run); noteShop(G.run); const r = G.run, s = stats(r), n = setCount(r), rc = rerollCost(), pp = patchCost(), last = CFG.waves.length, key = document.activeElement?.dataset?.k;
  const foe = r.wave >= last ? MAPS[r.map].boss : r.wave === 3 || r.wave === 6 ? 'nhannguu' : '';
  const line = [['hp', s.hp], ['dmg', num(s.dmg - 1, '%')], ['as', num(s.as - 1, '%')], ['crit', Math.round(s.crit * 100) + '%'], ['armor', s.armor], ['range', num(s.range - 1, '%')], ['spd', num(s.spd - 1, '%')], ['regen', String(Math.round(s.regen * 100) / 100)]];
  $('shop').innerHTML = `<header class="top">${pipsHTML(r.wave)}${lifeHTML(`<button class="patch" data-k="hp" data-act="patch" aria-label="Heal ${pc(CFG.patch)}, ${pp} gems" ${r.hp >= r.max || r.cash < pp ? 'disabled' : ''}>+${pc(CFG.patch)}${ic('ngoc')}${pp}</button>`)}<span class="purse">${ic('ngoc', 'Gems')}${r.cash}</span>${homeBtn()}</header>
  <section class="offers">${r.offers.map((o, i) => { const d = (o.gun ? WEAPONS : ITEMS)[o.id], full = !canHold(o), up = o.gun && !o.sold && r.weapons.some(q => q.id === o.id && q.lv === o.lv && q.lv < 4);
    return `<article class="offer lv${o.lv} ${o.sold ? 'sold' : ''}">
      <button class="face" data-k="f${i}" data-info="o:${i}" aria-label="Details: ${d.name}">${img(o.id, 100)}${o.gun ? setBadge(d.set) + stars(o.lv) : ''}${up ? `<span class="upb">${ic('i_up', 'Can merge')}</span>` : ''}<h3>${d.name}</h3>
        ${d.s ? `<p>${d.s}</p>` : ''}<span class="chips">${o.gun ? gunChips(o.id, o.lv) + fxChip(o.id) : chips(d.st)}</span></button>
      <button class="lock" data-k="k${i}" data-keep="${i}" aria-label="Keep ${d.name}" aria-pressed="${!!o.lock}" ${o.sold ? 'disabled' : ''}>${ic(o.lock ? 'i_lock' : 'i_open')}</button>
      <button class="gold buy" data-k="b${i}" data-buy="${i}" aria-label="Buy ${d.name}, ${o.price} gems" ${o.sold || full || r.cash < o.price ? 'disabled' : ''}>${o.sold ? ic('i_check', 'Bought') : full ? 'Full' : ic('ngoc') + o.price}</button></article>`; }).join('')}</section>
  <section class="bag"><div class="slots">${[0, 1, 2, 3, 4, 5].map(i => { const g = r.weapons[i]; return g ? `<button class="slot lv${g.lv}" data-k="s${i}" data-info="g:${i}" aria-label="${WEAPONS[g.id].name} level ${g.lv}">${img(g.id, 100)}${stars(g.lv)}${mate(g) ? `<span class="upb">${ic('i_up', 'Can merge')}</span>` : ''}</button>` : '<div class="slot empty"></div>'; }).join('')}</div>
    <div class="sets">${Object.keys(SETS).map(q => { const m = Math.min(6, n[q] || 0); return `<button class="set ${setTier(m) ? 'on' : ''}" data-k="t${q}" data-info="t:${q}" aria-label="${SETS[q].name} set, ${m} equipped">${setBadge(q)}<span class="dots">${[1, 2, 3, 4, 5, 6].map(j => `<i class="${j <= m ? 'f' : ''} ${j % 2 ? '' : 'm'}"></i>`).join('')}</span></button>`; }).join('')}</div>
    <div class="items">${r.talents.map(t => `<button class="it tal" data-k="l${t}" data-info="l:${t}" aria-label="${CHARS[r.char].tal[t][0]}">${img(CHARS[r.char].tal[t][3], 100)}</button>`).join('')}${Object.entries(r.skills).map(([id, q]) => `<button class="it sk" data-k="p${id}" data-info="p:${id}" aria-label="${SKILLS[id].name} level ${q}">${img(SKILLS[id].ic, 100)}${q > 1 ? `<b>${q}</b>` : ''}</button>`).join('')}${Object.entries(r.items).map(([id, q]) => `<button class="it" data-k="i${id}" data-info="i:${id}" aria-label="${ITEMS[id].name}">${img(id, 100)}${q > 1 ? `<b>${q}</b>` : ''}</button>`).join('')}</div>
    <div class="stats">${line.map(([k, v]) => `<span>${ic(STAT[k][0], STAT[k][1])}${v}</span>`).join('')}</div></section>
  <footer class="foot"><button data-k="rr" data-act="reroll" aria-label="New offers, ${rc} gems" ${r.cash < rc ? 'disabled' : ''}>${ic('i_dice')}${ic('ngoc')}${rc}</button>
    <button class="gold" data-k="go" data-act="fight">${PLAY}${r.wave >= last ? 'Boss' : 'Wave ' + (r.wave + 1)}${foe ? img(foe, 100) : ''}</button></footer>`;
  if (key && !info) $('shop').querySelector(`[data-k="${key}"]`)?.focus({ preventScroll: true }); keepSave();
}

/* ---------- bảng chi tiết: chỉ hiện khi bấm vào ---------- */
function openInfo(k) {
  const [t, v] = k.split(':'), r = G.run; let h = '';
  const gun = (id, lv, more) => { const w = WEAPONS[id]; return `${img(id, 130)}<h2>${w.name}</h2><div class="chips">${chip('s_' + w.set, SETS[w.set].name, w.set)}${gunChips(id, lv)}</div><p>${w.desc}</p>${w.fx ? note(FXS[w.fx[0]][1], `${FXS[w.fx[0]][0]} ${Math.round(w.fx[1] * 100)}%`, FXS[w.fx[0]][2]) : ''}${note(SETS[w.set].crit[1], SETS[w.set].crit[0], SETS[w.set].crit[2])}<p class="up ${lv >= 3 ? 'on' : ''}">${stars(3)}<span>${w.up}</span></p>${more}`; };
  if (t === 'c') { const c = CHARS[v]; h = `${img(v, 130)}<h2>${c.name}</h2><p><b>${c.perk}.</b> ${c.desc}</p><p class="bad">${c.bad}</p><div class="tlist">${c.tal.map(q => `<div>${img(q[3], 100)}<span><b>${q[0]}</b>${q[1]}</span></div>`).join('')}</div>`; }
  if (t === 'o') { const o = r.offers[+v]; h = o.gun ? gun(o.id, o.lv, '') : item(o.id); }
  if (t === 'g') { const w = r.weapons[+v]; if (!w) return closeInfo(); h = gun(w.id, w.lv, !$('pause').hidden ? '' : `<div class="row"><button class="gold" data-merge="${v}" ${mate(w) ? '' : 'disabled'}>${ic('i_up')}Merge</button><button data-sell="${v}" ${r.weapons.length < 2 ? 'disabled' : ''}>Sell ${ic('ngoc')}${sellPrice(w)}</button></div>`); }
  if (t === 'i') h = item(v);
  if (t === 'l') { const q = CHARS[r.char].tal[+v]; h = `${img(q[3], 130)}<h2>${q[0]}</h2><p>${q[1]}</p>`; }
  if (t === 'p') { const q = SKILLS[v], n = r.skills[v]; h = `${img(q.ic, 130)}<h2>${q.name}</h2><ul class="tier">${q.v.map((x, i) => `<li class="${n === i + 1 ? 'on' : ''}"><b>Level ${i + 1}</b><span>${q.t(x)}</span></li>`).join('')}</ul>`; }
  if (t === 't') { const q = SETS[v], m = setTier(setCount(r)[v] || 0); h = `${img('s_' + v, 130)}<h2>${q.name} set</h2><ul class="tier">${q.v.map((x, i) => `<li class="${m === i + 1 ? 'on' : ''}"><b>${(i + 1) * 2} weapons</b>${chip(STAT[q.stat][0], num(x, '%'), '', STAT[q.stat][1])}</li>`).join('')}</ul>${note(q.crit[1], q.crit[0], q.crit[2])}<div class="with">${Object.keys(WEAPONS).filter(w => WEAPONS[w].set === v).map(w => ic(w, WEAPONS[w].name)).join('')}</div>`; }
  if (!info) back = document.activeElement?.dataset?.k; info = k; $('info').innerHTML = `<div class="card ${fresh ? 'fresh' : ''} ${fresh === 3 ? 'ult' : ''}" role="dialog" aria-modal="true">${fresh === 3 ? '<p class="ultt">Ultimate!</p>' : ''}${h}<button data-act="close">Close</button></div>`; $('info').hidden = false; fresh = 0; $('info').querySelector('[data-act=close]').focus({ preventScroll: true });
}
const note = (i, b, t) => `<p class="note">${ic(i)}<span><b>${b}.</b> ${t}</span></p>`;
const item = id => `${img(id, 130)}<h2>${ITEMS[id].name}</h2><p>${ITEMS[id].desc}</p>`;
function closeInfo() { if (!info) return; info = null; $('info').hidden = true; if (back) ($('pause').hidden ? $('shop') : $('pause')).querySelector(`[data-k="${back}"]`)?.focus({ preventScroll: true }); back = null; }

/* ---------- máu giữa hai trận ---------- */
const lifeHTML = more => { const r = G.run; return `<div class="life"><span class="hpbar" role="img" aria-label="${r.hp} of ${r.max} HP"><i style="transform:scaleX(${r.hp / r.max})"></i><b>${r.hp}/${r.max}</b></span>${more}</div>`; };
const patchCost = () => CFG.patchPrice(G.run.wave, G.run.patches || 0);
function patchUp() { const r = G.run, c = patchCost(); if (r.cash < c || r.hp >= r.max) return; r.cash -= c; r.patches = (r.patches || 0) + 1; r.healed = 1; mend(r, CFG.patch); S.lute(); }

/* ---------- tài năng riêng và kỹ năng chung ---------- */
function rollSkills(run) { // 3 kỹ năng khác nhau, chưa đầy cấp; đang yếu máu thì chắc chắn có một món hồi phục
  const pool = Object.keys(SKILLS).filter(k => (run.skills[k] || 0) < 3 && !(k === 'regen' && kit(run).noRegen)).sort(() => Math.random() - .5), out = pool.slice(0, 3);
  if (run.hp < run.max * .5 && !out.some(k => SKILLS[k].kind === 'heal')) { const h = pool.find(k => SKILLS[k].kind === 'heal'); if (h) out[2] = h; } run.choices = out;
}
function openTalent() {
  const r = G.run, c = CHARS[r.char], skill = r.pick === 'skill'; G.phase = 'talent'; $('toast').classList.remove('on'); syncHp(r);
  const cards = skill ? r.choices.map(k => { const q = SKILLS[k], n = r.skills[k] || 0; return `<button data-skill="${k}" class="${q.kind}">${img(q.ic, 130)}<b>${q.name}</b><span>${q.t(q.v[n])}</span><em>${n ? 'Level ' + (n + 1) : 'New'}</em></button>`; })
    : c.tal.map((t, i) => r.talents.includes(i) ? '' : `<button data-tal="${i}">${img(t[3], 130)}<b>${t[0]}</b><span>${t[1]}</span></button>`);
  const rest = Math.min(r.max - r.hp, Math.round(r.max * CFG.rest));
  $('talent').innerHTML = `${homeBtn()}<div class="tal-wrap">${img(r.char, 200)}<h2>${skill ? 'Choose a skill' : `Choose ${c.name}'s talent`}</h2>${lifeHTML('')}<div class="tals">${cards.join('')}</div>${skill ? `<button class="rest" data-act="rest" ${rest > 0 ? '' : 'disabled'}>${ic('timmau')}Rest instead: +${rest} HP</button>` : ''}</div>`;
  show('talent'); $('talent').scrollTop = 0; keepSave();
}
function takeTalent(i) { const r = G.run; if (r.pick !== 'talent' || r.talents.includes(i)) return; r.talents.push(i); r.pick = 0; S.buy(); openShop(); }
function takeSkill(k) { const r = G.run; if (r.pick !== 'skill' || !r.choices.includes(k)) return; r.skills[k] = (r.skills[k] || 0) + 1; r.pick = 0; S.buy(); openShop(); }
function takeRest() { const r = G.run; if (r.pick !== 'skill' || !mend(r, CFG.rest)) return; r.healed = 1; r.pick = 0; S.lute(); openShop(); }

/* ---------- HUD ---------- */
// Dãy chấm tiến trình: chấm đỏ là wave có Nhân ngưu, cuối dãy là trùm.
const pipsHTML = w => `<div class="pips" role="img" aria-label="${w >= CFG.waves.length ? 'Final fight' : `Wave ${w + 1} of ${CFG.waves.length}`}">${CFG.waves.map((_, i) => `<i class="${i < w ? 'done' : i === w ? 'now' : ''} ${i === 3 || i === 6 ? 'elite' : ''}"></i>`).join('')}<img class="${w >= CFG.waves.length ? 'now' : ''}" src="${iconURL(MAPS[G.run.map].boss, 60)}" alt=""></div>`;
const seen = {}, put1 = (id, v) => { if (seen[id] !== v) $(id).textContent = seen[id] = v; };
function perkState() { // [chữ, phần đầy 0..1]
  const p = W.p, r = G.run, k = W.k, cd = t => [String(Math.max(0, Math.ceil(W.perkT))), 1 - clamp(W.perkT / t, 0, 1)];
  if (k.lives) return ['×' + Math.max(0, k.lives - r.deaths), (k.lives - r.deaths) / k.lives]; if (k.song) return cd(k.song); if (k.clone) return cd(k.clone);
  if (k.six) { const n = W.shotN % k.six; return [String(k.six - n), (n + 1) / k.six]; } if (k.rage) return ['+' + Math.round(k.rage * wounded() * 100) + '%', wounded()];
  if (k.still) return [p.still >= k.still || p.iai > 0 ? '!' : '', clamp(p.iai > 0 ? 1 : p.still / k.still, 0, 1)]; if (k.grow) return ['×' + r.wave, r.wave / CFG.waves.length];
  if (k.gaze) return cd(k.gaze); if (k.gold) return [String(Math.ceil(k.gold - W.gold)), W.gold / k.gold]; if (k.ram) { const q = clamp((p.ramT || 0) / k.ram, 0, 1); return [q >= 1 ? '!' : '', q]; } if (k.full) return p.hp >= W.s.hp * .8 ? ['+' + Math.round(k.full * 100) + '%', 1] : ['', clamp(p.hp / W.s.hp / .8, 0, 1)];
  const n = W.shots.filter(s => s.home).length; return ['×' + n, Math.min(1, n / 12)];
}
function hud() {
  const p = W.p, r = G.run, hp = Math.max(0, Math.ceil(p.hp)); put1('hpTxt', `${hp}/${W.s.hp}`); $('hpFill').style.transform = `scaleX(${clamp(hp / W.s.hp, 0, 1)})`; put1('cashTxt', String(Math.floor(r.cash)));
  put1('timeTxt', W.boss ? '' : String(Math.max(0, Math.ceil(W.t))));
  const [t, f] = perkState(), q = Math.round(f * 40) / 40; put1('perkTxt', t); if (seen.f !== q) { seen.f = q; $('perk').style.background = `conic-gradient(var(--gold) ${q * 360}deg,var(--ink) 0)`; $('perk').classList.toggle('full', q >= 1); }
  if (W.boss) { const b = W.foes.find(e => e.f.boss); $('bossFill').style.transform = `scaleX(${b ? clamp(b.hp / W.bossHp, 0, 1) : 0})`; }
  if (!$('hint').hidden && (W.moved = (W.moved || 0) + (p.moving ? 1 : 0)) > 25) $('hint').hidden = true;
}
function go(fight) {
  const r = G.run; document.activeElement?.blur(); startFight(); if (fight) thawFight(fight); keepFight(); $('pips').innerHTML = pipsHTML(r.wave); $('cashIc').src = iconURL('ngoc', 44); $('perkIc').src = iconURL(CHARS[r.char].ic, 44); $('perkIc').alt = CHARS[r.char].perk; $('bossIc').src = iconURL(MAPS[r.map].boss, 100); $('bossIc').alt = FOES[MAPS[r.map].boss].name;
  $('bossBar').hidden = !W.boss; $('hint').hidden = r.wave > 0; show('hud'); toast(W.boss ? FOES[MAPS[r.map].boss].name : `Wave ${r.wave + 1}`);
}

/* ---------- tạm dừng, kết thúc ---------- */
function pauseGame(on) { if (G.phase !== 'fight') return; G.paused = on; input.keys.clear(); input.stick = null; if (on) { keepFight(); drawPause(); show('pause'); $('pause').querySelector('[data-act=resume]').focus(); } else show('hud'); }
// Đang có gì: 6 ô vũ khí, rồi nội tại của tướng, tài năng và kỹ năng. Bấm vào thì xem chi tiết, không mua bán ở đây.
const kitHTML = r => `<div class="kit"><h3>Weapons</h3><div class="slots">${[0, 1, 2, 3, 4, 5].map(i => { const g = r.weapons[i]; return g ? `<button class="slot lv${g.lv}" data-k="s${i}" data-info="g:${i}" aria-label="${WEAPONS[g.id].name} level ${g.lv}">${img(g.id, 100)}${stars(g.lv)}</button>` : '<div class="slot empty"></div>'; }).join('')}</div>
  <h3>Skills</h3><div class="items"><button class="it tal" data-k="c" data-info="c:${r.char}" aria-label="${CHARS[r.char].perk}">${img(CHARS[r.char].ic, 100)}</button>${r.talents.map(t => `<button class="it tal" data-k="l${t}" data-info="l:${t}" aria-label="${CHARS[r.char].tal[t][0]}">${img(CHARS[r.char].tal[t][3], 100)}</button>`).join('')}${Object.entries(r.skills).map(([id, q]) => `<button class="it sk" data-k="p${id}" data-info="p:${id}" aria-label="${SKILLS[id].name} level ${q}">${img(SKILLS[id].ic, 100)}${q > 1 ? `<b>${q}</b>` : ''}</button>`).join('')}</div></div>`;
const drawPause = () => { $('pause').innerHTML = `<div class="card">${img(G.run.char, 130)}${kitHTML(G.run)}<div class="acts"><button class="gold" data-act="resume">${PLAY}Resume</button><div class="row"><button data-act="mute">${G.mute ? 'Sound on' : 'Sound off'}</button><button data-act="still">${G.still ? 'Shake on' : 'Shake off'}</button></div><button data-act="home">${HOME}Main menu</button>${RUN.run ? `<p class="keep">${ic('i_check')}Saved. Continue any time</p>` : ''}</div></div>`; };
// Ở shop và màn chọn kỹ năng cũng mở được bảng này. Màn phía sau vẫn còn nguyên, chỉ khoá lại.
const HOME = '<svg class="house" viewBox="0 0 13 12" width="24" height="22" shape-rendering="crispEdges" aria-hidden="true"><path d="M6 0h1v1h1v1h1v1h1v1h1v1h1v1h1v1h-2v5H8V8H5v4H2V7H0V6h1V5h1V4h1V3h1V2h1V1h1z" fill="currentColor"/></svg>';
const homeBtn = () => `<button class="homeb" data-k="home" data-act="leave" aria-label="Menu">${HOME}</button>`;
const under = () => G.phase === 'shop' ? $('shop') : G.phase === 'talent' ? $('talent') : null;
function openLeave() { const u = under(); if (!u) return; closeInfo(); drawPause(); u.inert = true; $('pause').hidden = false; $('pause').querySelector('[data-act=resume]').focus(); }
function closeLeave() { const u = under(); if (!u) return; $('pause').hidden = true; u.inert = false; u.querySelector('.homeb')?.focus({ preventScroll: true }); }
const quitTo = f => () => { saveMeta(); f(); };
function showEnd(kind) {
  const r = G.run, win = kind === 'won'; G.phase = 'end'; save = null; setRun(null); const boss = MAPS[r.map].boss; if (win) { tally('wins'); flag('hero', r.char); flag('boss', boss); if (!r.healed) peak('iron', 1); earn(40); } saveMeta(); checkAch();
  $('end').innerHTML = `<div class="card ${win ? 'win' : ''}">${img(win ? r.char : W?.boss ? boss : MAPS[r.map].foe || 'cuongthi', 130)}<h2>${win ? 'Victory!' : 'Defeated!'}</h2>${pipsHTML(r.wave)}<p class="haul">${ic('coin', 'Coins')}+${r.coins}</p><div class="slots">${r.weapons.map(g => `<div class="slot lv${g.lv}">${img(g.id, 100)}${stars(g.lv)}</div>`).join('')}</div>
    <button class="gold" data-act="again">${PLAY}Play again</button><div class="row"><button data-act="menu">Hero & map</button><button data-act="home">${HOME}Main menu</button></div></div>`; show('end'); $('end').querySelector('button').focus();
}

/* ---------- sự kiện ---------- */
document.addEventListener('click', e => {
  if (e.target.id === 'info') return closeInfo();
  const b = e.target.closest('button'); if (!b || b.disabled) return; const d = b.dataset, r = G.run; wakeAudio(); if (b.id === 'pauseBtn') return pauseGame(true);
  if (d.info) return openInfo(d.info); if (d.act === 'close') return closeInfo();
  if (d.char) { chosen = d.char; S.buy(); const t = $('menu').scrollTop; drawMenu(); setStage('pick', chosen); $('menu').scrollTop = t; $('menu').querySelector(`[data-char=${chosen}]`).focus({ preventScroll: true }); return; }
  if (d.map) return pickMap(d.map); if (d.claim) { if (claim(d.claim)) { S.coin(); S.buy(); drawAch(); ($('ach').querySelector('[data-claim]') || $('ach').querySelector('.back')).focus({ preventScroll: true }); } return; }
  if (d.tal) return takeTalent(+d.tal); if (d.skill) return takeSkill(d.skill); if (d.act === 'rest') return takeRest();
  if (G.phase === 'shop' && d.act !== 'leave' && $('pause').hidden) {
    if (d.merge) { const w = r.weapons[+d.merge]; merge(w); drawShop(); return openInfo('g:' + r.weapons.indexOf(w)); }
    if (d.sell) { r.cash += sellPrice(r.weapons[+d.sell]); r.weapons.splice(+d.sell, 1); S.coin(); closeInfo(); return drawShop(); }
    if (d.buy) buy(+d.buy); else if (d.keep) r.offers[+d.keep].lock = !r.offers[+d.keep].lock; else if (d.act === 'patch') patchUp(); else if (d.act === 'reroll') reroll(); else if (d.act === 'fight') return go();
    return drawShop();
  }
  ({ continue: continueRun, start: pickHero, ach: openAch, again: () => newRun(r.char), menu: quitTo(openMenu), home: quitTo(openStart), leave: openLeave, resume: () => under() ? closeLeave() : pauseGame(false), still: () => { G.still = !G.still; store.set({ still: G.still }); redraw(d.act); }, mute: () => { G.mute = !G.mute; store.set({ mute: G.mute }); redraw(d.act); } })[d.act]?.();
});
addEventListener('keydown', e => {
  if (info && e.code === 'Escape') return closeInfo(); if (menuKeys(e)) return e.preventDefault(); if (e.code === 'Escape' && !e.repeat && under()) return $('pause').hidden ? openLeave() : closeLeave(); if (G.phase !== 'fight') return; if ((e.code === 'KeyP' || e.code === 'Escape') && !e.repeat) return pauseGame(!G.paused);
  if (!G.paused) { input.keys.add(e.code); if (/^(Arrow|Space)/.test(e.code)) e.preventDefault(); }
});
addEventListener('keyup', e => input.keys.delete(e.code)); addEventListener('blur', () => pauseGame(true)); addEventListener('pagehide', () => keepFight()); document.addEventListener('visibilitychange', () => document.hidden && pauseGame(true));
cv.addEventListener('pointerdown', e => { if (G.phase !== 'fight' || G.paused) return; try { cv.setPointerCapture(e.pointerId); } catch { } input.stick = { id: e.pointerId, x: e.clientX, y: e.clientY, dx: 0, dy: 0 }; });
cv.addEventListener('pointermove', e => { const s = input.stick; if (!s || s.id !== e.pointerId) return; const dx = (e.clientX - s.x) / 45, dy = (e.clientY - s.y) / 45, m = Math.max(1, Math.hypot(dx, dy)); s.dx = dx / m; s.dy = dy / m; });
for (const t of ['pointerup', 'pointercancel']) cv.addEventListener(t, e => { if (input.stick?.id === e.pointerId) input.stick = null; });

/* ---------- khởi động; ván đang chơi được giữ khi trang cập nhật bản mới ---------- */
function boot(d) {
  loadMeta(); G.mute = !!store.get().mute; G.still = !!store.get().still; const r = goodRun(d?.save);
  if (r && !r.fight && (r.wave || r.pick)) enterRun(r); else openStart();
  document.fonts?.load('900 20px Handjet'); document.fonts?.load('20px "Jersey 20"', '0'); requestAnimationFrame(frame); openCloud();
}
const hot = window.claude?.hot; hot?.snapshot?.(() => ({ save })); if (hot?.ready) hot.ready(boot); else boot(hot?.data);
