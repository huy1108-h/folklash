// Quanh lửa trại: tướng đã mở khoá thay nhau ra ngồi, chạm vào thì nhảy lên nói một câu. Kèm phần cài đặt âm lượng, số sát thương, toàn màn hình.
const QUIPS = {
  giong: ['I was three yesterday.', 'More rice, please!'], tam: ['Fifth life. Best one yet.', 'My sister says hi. Rudely.'], thachsanh: ['This pot never runs out.', 'I also do weddings.'], samurai: ['...', 'I am standing very still.'],
  viking: ['You looked at my axe funny.', 'I remember everyone.'], caoboi: ['Six shots. Seven problems.', 'Howdy.'], xacuop: ['They are friendly beetles.', 'Four thousand years, no tan.'], ngokhong: ['Hold my peach.', 'There are three of me.'],
  lucha: ['The mask stays on.', 'From the top rope!'], robin: ['Is that your wallet?', 'It was mine already.'], gorgon: ['Eyes up here. Actually, no.', 'Bad hair century.'], dracula: ['I only want a snack.', 'Garlic bread? Rude.'],
  piper: ['Cash first, then rats.', 'They just follow me.'], baba: ['My house has bird legs.', 'Taste this. Quickly.'], anansi: ['I spin. You trip.', 'Every story is mine.'], cuoi: ['The rent on the moon is free.', 'Do not let go of the tree.'],
  sisy: ['Almost at the top!', 'See you at the bottom.'], pino: ['I have never told a lie.', 'My nose is normal. Ow.'],
  son: ['The river keeps trying.', 'Nine tusks. I counted.'], thumb: ['Down here!', 'Giddy up, ugly.'], bom: ['No deal.', 'Is that sticky rice?'], cupid: ['I aim for the heart. Mostly.', 'The blindfold is a style choice.'], hyde: ['I am perfectly calm.', 'HE IS NOT.'], bamboo: ['Stick together. Literally.', 'Anyone see my last joint?'], hem: ['Seven at one blow.', 'I never said they were giants.'], frank: ['Friend? No friend.', 'This hand is new. Hi, hand.'],
  curu: ['Have we done this before?', 'Have we done this before?'], rip: ['Five more years, please.', 'Is the war over?'], midas: ['Handshake? No? Smart.', 'The ears stay between us.'], zade: ['And then... no, tomorrow.', 'Chapter one: you poked me.'], seoul: ['Five, six, seven, eight!', 'My hat hits harder than me.'], charm: ['He bites. The hat, too.', 'My fans are monsters.'],
};
let crewNow = CREW.slice();
function gather() { // giữ tám chỗ: các tướng mở bằng xu được ưu tiên, còn lại là người cũ
  const paid = Object.keys(CHARS).filter(id => ownsHero(id) && !CREW.includes(id)).sort(() => Math.random() - .5).slice(0, 5), L = CREW.slice().sort(() => Math.random() - .5); crewNow = paid.length ? [...paid, ...L].slice(0, 8).sort(() => Math.random() - .5) : CREW.slice(); stage.hop = null; hush();
}
let hushT = 0; const hush = () => { clearTimeout(hushT); document.getElementById('quip').hidden = true; };
function poke(ev) { // chạm trúng tướng nào ở màn hình chính
  if (stage.mode !== 'start' || !stage.spots) return; const S = innerWidth / sc.width, x = ev.clientX / S, y = ev.clientY / S; let b = -1, bl = 20; stage.spots.forEach(([u, v], i) => { const l = Math.abs(u - x); if (l < bl && y > v - 58 && y < v + 4) { bl = l; b = i; } }); if (b < 0) return hush();
  const id = crewNow[b], L = QUIPS[id] || ['Hello!'], n = stage.quip = (stage.quip || 0) + 1, q = $('quip'); mad = pokeSay(id, tapRun('p' + id, 2600)); stage.hop = { i: b, t: stage.t }; wakeAudio(); if (!quiet('poke', .05)) { tone(420 + b * 45, 760 + b * 45, .1, 'square', .04); } q.innerHTML = `<b>${CHARS[id].name}</b>${mad || L[n % L.length]}`; q.hidden = false; if (mad && taps.n >= 10) { taps.n = 0; secret('poke'); }
  const w = q.offsetWidth, cx0 = stage.spots[b][0] * S; q.style.left = clamp(cx0 - w / 2, 8, innerWidth - w - 8) + 'px'; q.style.top = Math.max(8, (stage.spots[b][1] - 66) * S - q.offsetHeight) + 'px'; q.style.setProperty('--at', clamp(cx0 - parseFloat(q.style.left), 16, w - 16) + 'px'); clearTimeout(hushT); hushT = setTimeout(hush, 2600);
}
document.getElementById('start').addEventListener('click', e => { if (e.target.classList.contains('logo')) return knockLogo(e.target); if (e.target === e.currentTarget || e.target.tagName === 'NAV' || e.target.tagName === 'H1') poke(e); }); addEventListener('resize', hush);
const hopOf = i => { const h = stage.hop; if (!h || h.i !== i || calm) return 0; const q = (stage.t - h.t) / .42; return q < 1 ? Math.sin(q * Math.PI) * 13 : 0; };
// Âm lượng ba nấc: to, nhỏ, tắt
const setVol = () => { if (out) out.gain.value = G.soft ? .34 : .8; };
const musicVol = () => (G.softMusic ? .38 : 1) * (G.soft ? .8 / .34 : 1);
const cycle = (off, low) => { if (G[off]) G[off] = G[low] = false; else if (G[low]) { G[off] = true; G[low] = false; } else G[low] = true; store.set({ [off]: G[off], [low]: G[low] }); setVol(); };
const canFull = () => !!document.fullscreenEnabled && !matchMedia('(display-mode:fullscreen)').matches; const goFull = () => { const d = document; (d.fullscreenElement ? d.exitFullscreen() : d.documentElement.requestFullscreen({ navigationUI: 'hide' }))?.catch?.(() => { }); };
const level = (off, low) => G[off] ? 0 : G[low] ? 1 : 2;

/* ---------- vũng lửa của mình: nền mờ cho dễ nhìn quái, lửa nhỏ nhảy lên ---------- */
function drawEmber(q) {
  const a = Math.min(1, q.t * 1.8), t = calm ? 0 : W.time; cx.globalAlpha = .3 * a; cx.fillStyle = '#ff8a2a'; cx.beginPath(); cx.arc(q.x, q.y, q.r, 0, TAU); cx.fill(); cx.globalAlpha = .26 * a; cx.fillStyle = '#ffd86a'; cx.beginPath(); cx.arc(q.x, q.y, q.r * .6, 0, TAU); cx.fill();
  cx.globalAlpha = .55 * a; cx.strokeStyle = '#ffc04a'; cx.lineWidth = 2.5; cx.beginPath(); cx.arc(q.x, q.y, q.r - 1, 0, TAU); cx.stroke(); const n = clamp(Math.round(q.r / 9), 3, 9);
  for (let i = 0; i < n; i++) { const g = i * 2.4 + q.x, d = q.r * (.25 + .6 * ((i * .618) % 1)), x = q.x + Math.cos(g) * d, y = q.y + Math.sin(g) * d + 4, h = (9 + i % 3 * 3) * (1 + Math.sin(t * 11 + i * 1.9) * .25) * a, w = 4.5; cx.globalAlpha = .9 * a; for (const [c, m] of [['#f0602a', 1], ['#ffd23f', .55]]) { cx.fillStyle = c; cx.beginPath(); cx.moveTo(x - w * m, y); cx.quadraticCurveTo(x - w * m * 1.1, y - h * m * .5, x + Math.sin(t * 9 + i) * 2 * m, y - h * m * 1.5); cx.quadraticCurveTo(x + w * m * 1.1, y - h * m * .5, x + w * m, y); cx.quadraticCurveTo(x, y + 4 * m, x - w * m, y); cx.fill(); } }
  cx.globalAlpha = 1;
}

// Bảng Settings: mọi tuỳ chọn ở một chỗ, mở từ màn chính hoặc lúc tạm dừng.
const GEAR = '<svg viewBox="0 0 12 12" width="24" height="24" shape-rendering="crispEdges" aria-hidden="true"><path d="M5 0h2v2h1V1h2v2h1v2h1v2h-1v2h-1v2H8v-1H7v2H5v-2H4v1H2V9H1V7H0V5h1V3h1V1h2v1h1zM5 4H4v1H3v2h1v1h1v1h2V8h1V7h1V5H8V4H7V3H5z" fill="currentColor"/></svg>';
const OPTS = [
  { id: 'mute', name: 'Sound', s: 'Hits, coins, doom', lv: ['mute', 'soft'] }, { id: 'music', name: 'Music', s: 'One tune per map', lv: ['quietMusic', 'softMusic'] },
  { id: 'still', name: 'Screen shake', s: 'Big hits rattle the screen', on: () => !G.still }, { id: 'nums', name: 'Damage numbers', s: 'See every hit', on: () => !G.noNum },
  { id: 'auto', name: 'Auto ultimate', s: 'Fires by itself in a crowd', on: () => !!G.autoUlt }, { id: 'lefty', name: 'Left-handed', s: 'Ultimate button on the left', on: () => !!G.lefty },
  {id:'banter',name:'Weapon talk',s:'Living weapon chatter',on:()=>!G.noBanter},
];
const setHand = () => document.body.classList.toggle('lefty', !!G.lefty);
let setsBack = null;
const canSeeRunStats = () => !!G.run && setsBack?.id === 'pause' && (G.phase === 'fight' || !!under());
function openRunStats() {
  if (!canSeeRunStats()) return;
  const r = G.run, live = G.phase === 'fight', s = live ? W.s : stats(r);
  const dec = n => String(Math.round(n * 100) / 100), pct = n => dec(n * 100) + '%';
  const values = [
    ['hp', `${Math.max(0, Math.ceil((live ? W.p.hp : r.hp) ?? s.hp))} / ${s.hp}`, 'Health'],
    ['spd', Math.round(live ? playerSpeed(playerGround()) : MOVE_SPEED * s.spd) + ' u/s'],
    ['crit', pct(clamp(s.crit, 0, 1))],
    ['armor', dec(live ? playerArmor() : s.armor)],
    ['dmg', pct(live ? playerDamage() : s.dmg)],
    ['as', pct(live ? playerAttackSpeed() : s.as)],
    ['range', pct(s.range)],
    ['regen', dec(s.regen) + ' HP/s', 'Health regen'],
    ['pick', pct(s.pick)],
    ['leech', pct(clamp(s.leech, 0, 1))],
  ];
  $('sets').innerHTML = `<div class="card stat-card"><button class="x" data-set="stats-back" aria-label="Back to Settings">‹</button>
    <h2>Character Stats</h2><p class="stat-hero">${ic(meKey(r))}${titleOf(r)}</p>
    <dl class="run-stats">${values.map(([key, value, name]) => `<div data-stat="${key}"><dt>${ic(STAT[key][0])}${name || STAT[key][1]}</dt><dd>${value}</dd></div>`).join('')}</dl>
    <p class="stat-note">Weapon and target bonuses vary by attack.</p></div>`;
  $('sets').querySelector('[data-set=stats-back]').focus({ preventScroll: true });
}
function backToStatsSettings() {
  drawSets();
  $('sets').querySelector('[data-set=stats]')?.focus({ preventScroll: true });
}
function drawSets() {
  const L = document.getElementById('sets'); L.innerHTML = `<div class="card"><button class="x" data-act="unsets" aria-label="Close">${XX}</button><h2>Settings</h2><div class="opts">${canSeeRunStats() ? `<button data-set="stats"><span><b>Character Stats</b>Current gear and bonuses</span>${ic('i_dmg')}</button>` : ''}${OPTS.map(q => { const v = q.lv ? level(...q.lv) : q.on() ? 2 : 0; return `<button data-set="${q.id}" aria-pressed="${v > 0}"><span><b>${q.name}</b>${q.s}</span>${q.lv ? `<i class="bars b${v}"><u></u><u></u></i>` : `<i class="tog ${v ? 'on' : ''}"></i>`}</button>`; }).join('')}${canFull() ? `<button data-set="full"><span><b>Full screen</b>Hide the browser</span>${FULL}</button>` : ''}${setsBack?.id === 'start' ? `<button data-set="code"><span><b>Save code</b>Take your progress to another device</span>${ic('stamp')}</button>` : ''}</div></div>`;
}
function openSets() { const u = document.getElementById(document.getElementById('pause').hidden ? 'start' : 'pause'); setsBack = u; drawSets(); u.inert = true; const L = document.getElementById('sets'); L.hidden = false; L.querySelector('[data-set]').focus({ preventScroll: true }); }
function closeSets() { const L = document.getElementById('sets'); if (L.hidden) return; L.hidden = true; if (setsBack) { setsBack.inert = false; if (setsBack.id === 'pause') drawPause(); else drawStart(); setsBack.querySelector('[data-act=sets]')?.focus({ preventScroll: true }); } setsBack = null; }
function takeSet(id) {
  if (id === 'stats') { S.buy(); return openRunStats(); }
  if (id === 'stats-back') return backToStatsSettings();
  const flip = k => { G[k] = !G[k]; store.set({ [k]: G[k] }); }; if(id==='banter')flip('noBanter'); if (id === 'mute') cycle('mute', 'soft'); if (id === 'music') cycle('quietMusic', 'softMusic'); if (id === 'still') flip('still'); if (id === 'nums') flip('noNum'); if (id === 'auto') flip('autoUlt'); if (id === 'lefty') { flip('lefty'); setHand(); } if (id === 'full') return goFull(); if (id === 'code') { S.buy(); return openCode(); }
  S.buy(); drawSets(); document.getElementById('sets').querySelector(`[data-set=${id}]`).focus({ preventScroll: true });
}
// Mã lưu: chép đoạn chữ ở máy này, dán ở máy kia. Dán vào thì cho xem trước được gì, bấm Load mới gộp.
let codeIn = null, codeRun = false, codeSeq = 0;
function openCode() {
  codeIn = null; $('sets').innerHTML = `<div class="card scode"><button class="x" data-act="tosets" aria-label="Back">${XX}</button><h2>Save code</h2><label for="codeOut">1. Copy it here</label><div class="cprow"><textarea id="codeOut" rows="2" readonly spellcheck="false">...</textarea><button class="gold" data-act="cpcode">Copy</button></div>
    <label for="codeTxt">2. Paste it on the other device</label><textarea id="codeTxt" rows="2" spellcheck="false" autocomplete="off" autocapitalize="off" placeholder="FL1..."></textarea><div id="codeSee" role="status"></div></div>`;
  saveCode().then(s => { const o = $('codeOut'); if (o) o.value = s; }); $('codeTxt').addEventListener('input', seeCode); $('codeOut').addEventListener('focus', e => e.target.select()); $('sets').querySelector('[data-act=cpcode]').focus({ preventScroll: true });
}
async function copyCode() {
  const o = $('codeOut'), b = $('sets').querySelector('[data-act=cpcode]'); if (o.value.length < 9) return; let ok = false; try { await navigator.clipboard.writeText(o.value); ok = true; } catch { o.focus(); o.select(); try { ok = document.execCommand('copy'); } catch { } }
  b.textContent = ok ? 'Copied!' : 'Hold to copy'; if (!ok) { o.focus(); o.select(); } S.buy(); setTimeout(() => { if (b.isConnected) b.textContent = 'Copy'; }, 2000);
}
async function seeCode() {
  const t = $('codeTxt').value, n = ++codeSeq, c = t.trim() ? await readCode(t) : 0; if (n !== codeSeq || !$('codeSee')) return; codeIn = c; codeRun = !!c?.r && !RUN.run; if (!c) { $('codeSee').innerHTML = c === null ? '<p class="cbad">This code is broken. Copy all of it, from FL to the end.</p>' : ''; return; }
  const a = metaSum(), b = tryMerge(c.m), same = a.every((q, i) => q[2] === b[i][2]); $('codeSee').innerHTML = `<div class="cgain">${b.map(([i, w, v], k) => `<span class="${v > a[k][2] ? 'up' : ''}" role="img" aria-label="${w}: ${a[k][2]} to ${v}">${ic(i)}<b>${v !== a[k][2] ? `<s>${a[k][2]}</s>` : ''}${v}</b></span>`).join('')}</div>${c.r ? `<button data-act="cprun" aria-pressed="${codeRun}"><span><b>${titleOf(c.r)}, ${waveName(c.r)}</b>${RUN.run ? 'Replaces your run on this device' : 'Bring this run too'}</span><i class="tog ${codeRun ? 'on' : ''}"></i></button>` : ''}<button class="gold" data-act="ldcode">${same && !c.r ? 'Load anyway' : 'Load'}</button>`; $('codeSee').lastChild.scrollIntoView({ block: 'nearest' });
}
function flipRun() { codeRun = !codeRun; const b = $('sets').querySelector('[data-act=cprun]'); b.setAttribute('aria-pressed', codeRun); b.querySelector('.tog').classList.toggle('on', codeRun); S.buy(); }
function takeCode() { if (!codeIn) return; loadCode(codeIn, codeRun); codeIn = null; S.coin(); S.up(); closeSets(); toast('Progress loaded!'); }

const autoUlt = () => { if (G.autoUlt && !dareOn('noult') && ultHas() && !W.over && W.time > 1 && (W.boss || foesIn(320).length >= 5)) castUlt(); };

// Tay cầm và phím mũi tên. Menu: đi qua các nút theo hướng. Trận: cần trái để chạy, A tung tuyệt chiêu, Start tạm dừng.
const layer = () => { for (const id of ['info', 'sets', 'pause', 'daily', 'pets', 'end', 'talent', 'shop', 'ach', 'maps', 'menu', 'start']) if (!$(id).hidden) return $(id); return null; };
function navMove(dx, dy) { // sang nút gần nhất theo hướng bấm; trả về false nếu hướng đó hết nút
  const box = layer(); if (!box) return false; const L = [...box.querySelectorAll('button')].filter(b => !b.disabled && !b.closest('[inert]') && b.offsetParent !== null), on = document.activeElement;
  if (!L.length) return false; const go = b => { b.focus({ preventScroll: true }); b.scrollIntoView({ block: 'nearest', inline: 'nearest' }); return true; };
  if (!box.contains(on) || !L.includes(on)) return go(box.querySelector('button.gold:not([disabled]), button.go:not([disabled])') || L[0]);
  const a = on.getBoundingClientRect(), ax = a.left + a.width / 2, ay = a.top + a.height / 2; let best = null, bs = 1e9;
  for (const b of L) { if (b === on) continue; const r = b.getBoundingClientRect(), bx = r.left + r.width / 2, by = r.top + r.height / 2, along = (bx - ax) * dx + (by - ay) * dy; const edge = dx ? (dx > 0 ? r.left - a.right : a.left - r.right) : (dy > 0 ? r.top - a.bottom : a.top - r.bottom); if (along <= 2 || edge < -8) continue; const side = dx ? Math.max(0, r.top - a.bottom, a.top - r.bottom) * 3 + Math.abs(by - ay) * .4 : Math.max(0, r.left - a.right, a.left - r.right) * 2 + Math.abs(bx - ax) * .4, s = Math.max(0, edge) + side; if (s < bs) { bs = s; best = b; } }
  return best ? go(best) : false;
}
const PAD = { was: [], dir: '', next: 0, hits: 0, off: false };
const padKey = code => !dispatchEvent(new KeyboardEvent('keydown', { code, cancelable: true })); // true nếu có ai nhận phím
function pollPad(t) {
  if (PAD.off) return; let g; try { g = [...navigator.getGamepads()].find(q => q?.connected); } catch { PAD.off = true; return; }
  if (!g) { input.pad = null; return; } const on = i => !!g.buttons[i]?.pressed, B = g.buttons.map((_, i) => on(i)), hit = i => B[i] && !PAD.was[i], fight = G.phase === 'fight' && !G.paused;
  let x = g.axes[0] || 0, y = g.axes[1] || 0; const m = Math.hypot(x, y); if (m < .24) x = y = 0; else if (m > 1) { x /= m; y /= m; } if (on(14)) x = -1; if (on(15)) x = 1; if (on(12)) y = -1; if (on(13)) y = 1;
  if (x || y || B.some(Boolean)) { document.body.classList.add('pad'); wakeAudio(); }
  input.pad = fight && (x || y) ? { x, y } : null;
  if (hit(9)) padKey('Escape');
  else if (fight) { if (hit(0) || hit(7)) castUlt(); if (W && W.hits !== PAD.hits) { if (W.hits > PAD.hits && !G.still) g.vibrationActuator?.playEffect?.('dual-rumble', { duration: 130, strongMagnitude: .5, weakMagnitude: .7 })?.catch?.(() => { }); PAD.hits = W.hits; } }
  else {
    const dir = Math.abs(x) < .5 && Math.abs(y) < .5 ? '' : Math.abs(x) > Math.abs(y) ? x > 0 ? 'ArrowRight' : 'ArrowLeft' : y > 0 ? 'ArrowDown' : 'ArrowUp';
    if (dir && (dir !== PAD.dir || t > PAD.next)) { PAD.next = t + (dir !== PAD.dir ? 330 : 130); if (!padKey(dir) && /Up|Down/.test(dir)) layer()?.scrollBy({ top: dir === 'ArrowDown' ? 150 : -150 }); } PAD.dir = dir;
    const box = layer(), at = document.activeElement, mine = box?.contains(at) && at.tagName === 'BUTTON' && !at.disabled;
    if (hit(0)) { if (mine && at.dataset.map && at.dataset.map === spot) embark(); else if (mine && !at.dataset.char) at.click(); else if (box === $('start') || box === $('menu')) padKey('Enter'); else navMove(0, 1); }
    else if (hit(1) && box !== $('shop') && box !== $('talent') && box !== $('end') && box !== $('start')) padKey('Escape');
    else if (box === $('menu') && (hit(4) || hit(5))) padKey(hit(4) ? 'ArrowLeft' : 'ArrowRight');
    else if (box === $('shop') && hit(2)) padKey('KeyR'); else if (box === $('shop') && hit(3)) box.querySelector('[data-act=fight]')?.click();
  }
  PAD.was = B;
}
addEventListener('pointerdown', () => document.body.classList.remove('pad'), true);
