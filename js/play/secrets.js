// Open Secrets: thành tựu bí mật. Lúc chưa tìm ra thì chỉ thấy một câu đồn; tìm ra thì được Hush Money (tiền bịt miệng),
// loại tiền này chỉ kiếm được ở đây. Tốn vài xu "hỏi nhỏ" thì biết rõ phải làm gì, để không ai kẹt mãi.
// h: câu đồn, s: đã làm gì, pay: bao nhiêu Hush Money. Đã tìm ra thì nằm trong META.st.secret, đã hỏi nhỏ thì nằm trong META.st.tip.
const SECRETS = {
  knock: { name: 'Knock Knock', h: 'It is polite to knock before you come in. Seven times.', s: 'Tap the title 7 times', ic: 'door', pay: 1 },
  poke: { name: 'Personal Space', h: 'Somebody at the campfire is one poke away from shouting.', s: 'Poke the same hero at the campfire 10 times', ic: 'hoama', pay: 1 },
  pat: { name: 'Who\'s a Good Boy', h: 'Heroes get statues. Nobody ever pats the pet.', s: 'Pat your pet on the hero screen 3 times', ic: 'pet_cat', pay: 1 },
  night: { name: 'Go to Bed', h: 'Some tales are only told while the whole house sleeps.', s: 'Clear a wave between 1 and 4 in the morning', ic: 'pillow', pay: 1 },
  rest: { name: 'Bathroom Break', h: 'Even in front of a boss, nature calls.', s: 'Pause a boss fight for a whole minute', ic: 'popcorn', pay: 1 },
  shadow: { name: 'Shadow Boxing', h: 'If an ultimate goes off and nobody is there to see it...', s: 'Use your ultimate with no monster in sight', ic: 'gang', pay: 1 },
  zero: { name: 'Spare Change', h: 'Spend it all. All of it. Exactly all of it.', s: 'Leave the shop with exactly 0 gems, wave 4 or later', ic: 'coin', pay: 1 },
  browse: { name: 'Just Looking', h: 'The shopkeeper hates people who look at everything and buy nothing.', s: 'Reroll the shop 6 times and leave without buying', ic: 'matkinh', pay: 1 },
  clash: { name: 'Fashion Disaster', h: 'One hat, one coat, one pair of boots. Zero taste.', s: 'Clear a wave in three armor pieces from three different sets', ic: 'nonla', pay: 1 },
  still: { name: 'Still Life', h: 'Some fights are won without taking a single step.', s: 'Clear wave 3 or later without moving at all', ic: 'tw_bowl', pay: 2 },
  lap: { name: 'Victory Lap', h: 'Nobody has ever run all the way around the edge of the world.', s: 'Run one full lap along the wall in a single wave', ic: 'hia', pay: 2 },
  bare: { name: 'Look, No Hands', h: 'The bravest one of all came to the party empty-handed.', s: 'Clear wave 2 or later without a single weapon', ic: 'goldhand', pay: 2 },
  six: { name: 'Six of One', h: 'Why bring a thing when you can bring it six times?', s: 'Start a wave with six copies of the same weapon', ic: 'r_mirror', pay: 2 },
  bagel: { name: 'Everything Bagel', h: 'Toasted, poisoned, sliced, shocked and chilled. With cream cheese.', s: 'Give one monster Burn, Poison, Bleed, Shock and Slow', ic: 'bagel', pay: 2 },
  hoard: { name: 'Under the Mattress', h: 'Even a dragon would be jealous of that pile.', s: 'Hold 400 gems at once', ic: 'heo', pay: 2 },
  crowd: { name: 'Packed House', h: 'Invite everybody. Do not send anyone home.', s: 'Have 60 monsters around you at once', ic: 'cuongthi', pay: 2 },
  pulse: { name: 'Hanging in There', h: 'The last heartbeat is always the loudest.', s: 'Beat a boss with 3 HP or less', ic: 'timmau', pay: 2 },
  keep: { name: 'Sentimental Value', h: 'Some junk you just cannot throw away.', s: 'Beat a boss while still holding your level 1 starting weapon', ic: 'bupbe', pay: 2 },
  solo: { name: 'One Is Plenty', h: 'Six hands, one weapon, no regrets.', s: 'Beat a boss with only one weapon in hand', ic: 'katana', pay: 3 },
  picky: { name: 'Thanks, I Hate It', h: 'Say no to every single gift and see who is still standing.', s: 'Beat a boss with no talents, skills or relics', ic: 'x_cut', pay: 3 },
};
const TIP_COST = 40, foundSecret = id => !!META.st.secret?.[id], tipBill = () => cnt(META.st.tip) * TIP_COST;
const secretCount = () => Object.keys(SECRETS).filter(foundSecret).length, hushGot = () => Object.keys(SECRETS).reduce((n, k) => n + (foundSecret(k) ? SECRETS[k].pay : 0), 0);
const hush$ = () => Math.max(0, hushGot() + doorPay() - nightBill() - flipBill()), inOnIt = () => secretCount() + cnt(META.st.door) > 0; // đã biết là game có giấu đồ chưa
function secret(id) { // vừa tìm ra: ghi lại, báo một lần
  if (gymHeld || G.run?.gym || foundSecret(id)) return false; const q = SECRETS[id]; flag('secret', id); news.unshift({ ic: q.ic, name: q.name, s: 'Secret found', hush: q.pay }); if (!G.manual) saveMeta(); checkAch(); return true;
}
function askTip(id) { if (!SECRETS[id] || foundSecret(id) || META.st.tip?.[id] || coins() < TIP_COST) return false; flag('tip', id); saveMeta(); return true; }

/* ---------- trong trận: W.sec = { mv: đã bước đi chưa, a, s: góc và quãng đã chạy sát tường } ---------- */
function goodSec(f) { const q = f?.sec; if (q && !['mv', 'a', 's', 'on'].every(k => typeof q[k] === 'number' && isFinite(q[k]))) delete f.sec; }
function stepSecrets(dt) {
  const p = W.p, q = W.sec ||= { mv: 0, a: 0, s: 0, on: 0 }; if (p.moving) q.mv = 1;
  if (hyp(p.x, p.y) > R - 95) { // chạy một vòng sát tường: cộng góc có dấu, quay đầu thì mất phần vừa chạy
    const a = Math.atan2(p.y, p.x); if (q.on) { let d = a - q.a; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; if (Math.abs(d) < .5) q.s += d; } q.a = a; q.on = 1; if (Math.abs(q.s) >= TAU) { q.s = 0; if (secret('lap')) { ring(p.x, p.y, 200, '#c79bff', .6); act(p, 'spin', .5); } }
  } else if (q.on) { q.on = 0; q.s = 0; }
  if ((W.secT = (W.secT ?? .5) - dt) > 0) return; W.secT = .4;
  if (W.foes.length >= 60 && W.foes.filter(e => !e.dead).length >= 60) secret('crowd'); if (G.run.cash >= 400) secret('hoard');
}
const BAGEL = { burn: 1, poison: 2, bleed: 4, shock: 8, slow: 16 };
function bagelBite(e, q) { const b = BAGEL[q]; if (b && !(e.had & b)) { e.had = (e.had || 0) | b; if (e.had === 31 && secret('bagel')) say(e.x, e.y - e.r - 26, 'Everything!', '#c79bff', 1); } }
function secretWave() { // vừa hết wave
  if (G.run.vil) return; const r = G.run, w = r.wave, q = W.sec, h = new Date().getHours(), g = GEAR_SLOTS.map(k => r.gear?.[k]).filter(Boolean); if (h >= 1 && h < 4) secret('night');
  if (w >= 2 && q && !q.mv) secret('still'); if (w >= 1 && !r.weapons.length) secret('bare'); if (g.length === 3 && new Set(g).size === 3) secret('clash');
}
function secretBoss() { // vừa hạ trùm
  const r = G.run; if (W.p.hp <= 3 && !hasTwist('paper')) secret('pulse'); if (!plainRun(r) || r.wave < LAST) return;
  if (r.weapons.length === 1) secret('solo'); if (r.weapons.some(w => w.lv === 1 && STARTERS[r.char].includes(w.id))) secret('keep'); if (!r.talents.length && !Object.keys(r.skills).length && !(r.relics || []).length) secret('picky');
}
function secretGo() { // vừa rời shop vào trận
  const r = G.run; if (G.phase !== 'shop' || hasTwist('fast')) return; const L = r.weapons; if (L.length === 6 && L.every(w => w.id === L[0].id)) secret('six');
  if (r.wave >= 3 && Math.floor(r.cash) === 0) secret('zero'); if (r.rerolls >= 6 && !r.bought) secret('browse');
}
let pauseAt = 0; // chỉ tính lúc màn hình đang dừng thật, không lưu lại
const secretPause = on => { if (on) { pauseAt ||= performance.now(); return; } if (pauseAt && W?.boss && !W.over && performance.now() - pauseAt >= 6e4) secret('rest'); pauseAt = 0; };

/* ---------- ngoài màn hình chính ---------- */
const taps = { k: '', n: 0, t: 0 }, tapRun = (k, gap = 1600) => { const t = performance.now(); taps.n = taps.k === k && t - taps.t < gap ? taps.n + 1 : 1; taps.k = k; taps.t = t; return taps.n; };
function knockLogo(el) { const n = tapRun('logo'); wakeAudio(); if (!quiet('knock', .05)) { noise(420, 160, .09, .3, 1.6); tone(150, 80, .09, 'sine', .16); } el.classList.remove('knock'); void el.offsetWidth; el.classList.add('knock'); if (n >= 7 && secret('knock')) { S.up(); taps.n = 0; } }
const FED_UP = ['Stop it.', 'I said stop it.', 'I will bite.']; // tướng bị chọc mãi thì nổi quạu
const pokeSay = (id, n) => n >= 10 ? 'Fine! Take the money and tell no one!' : n >= 7 ? FED_UP[n - 7] : '';
function patPet(e) { // chạm vào con thú đứng cạnh tướng
  const at = stage.petAt; if (stage.mode !== 'pick' || !at || !petNow() || !e.detail) return false; const k = innerWidth / sc.width; if (Math.abs(e.clientX / k - at[0]) > 15 || e.clientY / k > at[1] + 6 || e.clientY / k < at[1] - at[2] - 4) return false;
  stage.purr = stage.t; wakeAudio(); if (!quiet('purr', .1)) { tone(660, 990, .12, 'triangle', .07); tone(990, 1320, .14, 'triangle', .06, .09); } if (tapRun('pet', 4000) >= 3) secret('pat'); return true;
}
document.getElementById('menu').addEventListener('click', e => { const b = e.target.closest('button'); if ((!b || b.classList.contains('big')) && patPet(e)) { e.stopPropagation(); e.preventDefault(); } }, true);

/* ---------- trang Secrets trong sổ ---------- */
const secretTab = () => inOnIt() ? 'Secrets' : '???';
function drawSecrets() {
  const L = Object.entries(SECRETS).sort((a, b) => foundSecret(b[0]) - foundSecret(a[0])), rich = coins() >= TIP_COST;
  $('ach').innerHTML = `${bookTop()}<p class="bh hushh">${ic('hush')}<b>${hush$()}</b><span>Hush Money</span></p>${nightRow()}${doorRow()}<section class="achs secs">${L.map(([k, q]) => { const on = foundSecret(k), tip = META.st.tip?.[k];
    return `<article class="ach sec ${on ? 'on' : ''}">${img(on ? q.ic : 'i_secret', 100)}<div><b>${on ? q.name : '???'}</b><p>${on || tip ? q.s : `“${q.h}”`}</p></div>${on ? `<em>${ic('hush', 'Hush Money')}+${q.pay}</em>` : tip ? `<em class="wait">${ic('hush', 'Hush Money')}${q.pay}</em>` : `<button data-tip="${k}" ${rich ? '' : 'disabled'} aria-label="Ask around: ${TIP_COST} coins for the plain answer">Ask${ic('coin')}${TIP_COST}</button>`}</article>`; }).join('')}</section>`;
}
Object.assign(ART, {
  hush: [['#6a3ab8', el(0, 0, 44), 7], ['#b18cf4', el(-2, -3, 35), 0], ['#d9c2ff', el(-10, -16, 14, 9), 0], [INK, 'M-19 -20H-9V-4H-19ZM9 -20H19V-4H9Z', 0], ['#fff3da', rr(-27, 6, 54, 16, 3), 5], [INK, 'M-17 4H-12V24H-17ZM-5 4H0V24H-5ZM7 4H12V24H7ZM18 4H22V24H18Z', 0]],
  i_secret: [['#4a3a6a', rr(-36, -42, 72, 84, 10), 7], ['#6a54a0', rr(-29, -35, 58, 70, 7), 0], ['#1c1230', 'M0 -22A14 14 0 0 1 8 3L14 26H-14L-8 3A14 14 0 0 1 0 -22Z', 0], ['#c79bff', 'M-22 -28H-8V-24H-18V-12H-22Z', 0]],
  door: [['#5a3420', 'M-34 46V-14C-34 -56 34 -56 34 -14V46Z', 7], ['#b8743a', 'M-25 46V-12C-25 -42 25 -42 25 -12V46Z', 0], ['#8a5228', 'M-10 -32V46H-5V-34ZM8 -33V46H13V-31Z', 0], ['#5a3420', 'M-25 -4H25V3H-25ZM-25 26H25V33H-25Z', 0], ['#ffd23f', el(17, 14, 6), 4]],
  bagel: [['#d8904a', el(0, 0, 43), 7], ['#f0b46a', el(-3, -5, 34), 0], ['#fff8ea', 'M0 -21C16 -24 27 -10 23 2C27 14 12 25 0 21C-13 26 -26 13 -22 0C-26 -12 -13 -24 0 -21Z', 4], ['#5a2f22', el(0, 0, 10), 4], ['#fff3da', 'M-31 -14L-24 -19L-22 -15L-29 -10ZM14 -35L22 -31L20 -27L12 -31ZM-14 28L-6 32L-8 36L-16 32ZM30 10L35 3L38 6L33 13Z', 0], [INK, 'M-14 -34L-7 -37L-6 -33L-13 -30ZM31 -13L36 -7L33 -4L28 -10ZM12 31L19 27L21 31L14 35ZM-35 8L-30 14L-33 17L-38 11Z', 0]],
});
