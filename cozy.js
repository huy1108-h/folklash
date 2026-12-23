// Quanh lửa trại: tướng đã mở khoá thay nhau ra ngồi, chạm vào thì nhảy lên nói một câu. Kèm phần cài đặt âm lượng, số sát thương, toàn màn hình.
const QUIPS = {
  giong: ['I was three yesterday.', 'More rice, please!'], tam: ['Fifth life. Best one yet.', 'My sister says hi. Rudely.'], thachsanh: ['This pot never runs out.', 'I also do weddings.'], samurai: ['...', 'I am standing very still.'],
  viking: ['You looked at my axe funny.', 'I remember everyone.'], caoboi: ['Six shots. Seven problems.', 'Howdy.'], xacuop: ['They are friendly beetles.', 'Four thousand years, no tan.'], ngokhong: ['Hold my peach.', 'There are three of me.'],
  lucha: ['The mask stays on.', 'From the top rope!'], robin: ['Is that your wallet?', 'It was mine already.'], gorgon: ['Eyes up here. Actually, no.', 'Bad hair century.'], dracula: ['I only want a snack.', 'Garlic bread? Rude.'],
  piper: ['Cash first, then rats.', 'They just follow me.'], baba: ['My house has bird legs.', 'Taste this. Quickly.'], anansi: ['I spin. You trip.', 'Every story is mine.'], cuoi: ['The rent on the moon is free.', 'Do not let go of the tree.'],
  sisy: ['Almost at the top!', 'See you at the bottom.'], pino: ['I have never told a lie.', 'My nose is normal. Ow.'],
  curu: ['Have we done this before?', 'Have we done this before?'], rip: ['Five more years, please.', 'Is the war over?'], midas: ['Handshake? No? Smart.', 'The ears stay between us.'], zade: ['And then... no, tomorrow.', 'Chapter one: you poked me.'], seoul: ['Five, six, seven, eight!', 'My hat hits harder than me.'], charm: ['He bites. The hat, too.', 'My fans are monsters.'],
};
let crewNow = CREW.slice();
function gather() { // giữ tám chỗ: các tướng mở bằng xu được ưu tiên, còn lại là người cũ
  const paid = Object.keys(CHARS).filter(id => ownsHero(id) && !CREW.includes(id)).sort(() => Math.random() - .5).slice(0, 5), L = CREW.slice().sort(() => Math.random() - .5); crewNow = paid.length ? [...paid, ...L].slice(0, 8).sort(() => Math.random() - .5) : CREW.slice(); stage.hop = null; hush();
}
let hushT = 0; const hush = () => { clearTimeout(hushT); document.getElementById('quip').hidden = true; };
function poke(ev) { // chạm trúng tướng nào ở màn hình chính
  if (stage.mode !== 'start' || !stage.spots) return; const S = innerWidth / sc.width, x = ev.clientX / S, y = ev.clientY / S; let b = -1, bl = 20; stage.spots.forEach(([u, v], i) => { const l = Math.abs(u - x); if (l < bl && y > v - 58 && y < v + 4) { bl = l; b = i; } }); if (b < 0) return hush();
  const id = crewNow[b], L = QUIPS[id] || ['Hello!'], n = stage.quip = (stage.quip || 0) + 1, q = $('quip'); stage.hop = { i: b, t: stage.t }; wakeAudio(); if (!quiet('poke', .05)) { tone(420 + b * 45, 760 + b * 45, .1, 'square', .04); } q.innerHTML = `<b>${CHARS[id].name}</b>${L[n % L.length]}`; q.hidden = false;
  const w = q.offsetWidth, cx0 = stage.spots[b][0] * S; q.style.left = clamp(cx0 - w / 2, 8, innerWidth - w - 8) + 'px'; q.style.top = Math.max(8, (stage.spots[b][1] - 66) * S - q.offsetHeight) + 'px'; q.style.setProperty('--at', clamp(cx0 - parseFloat(q.style.left), 16, w - 16) + 'px'); clearTimeout(hushT); hushT = setTimeout(hush, 2600);
}
document.getElementById('start').addEventListener('click', e => { if (e.target === e.currentTarget || e.target.tagName === 'NAV' || e.target.tagName === 'H1') poke(e); }); addEventListener('resize', hush);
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
