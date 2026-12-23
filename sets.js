// Bảng Settings: mọi tuỳ chọn ở một chỗ, mở từ màn chính hoặc lúc tạm dừng.
const GEAR = '<svg viewBox="0 0 12 12" width="24" height="24" shape-rendering="crispEdges" aria-hidden="true"><path d="M5 0h2v2h1V1h2v2h1v2h1v2h-1v2h-1v2H8v-1H7v2H5v-2H4v1H2V9H1V7H0V5h1V3h1V1h2v1h1zM5 4H4v1H3v2h1v1h1v1h2V8h1V7h1V5H8V4H7V3H5z" fill="currentColor"/></svg>';
const OPTS = [
  { id: 'mute', name: 'Sound', s: 'Hits, coins, doom', lv: ['mute', 'soft'] }, { id: 'music', name: 'Music', s: 'One tune per map', lv: ['quietMusic', 'softMusic'] },
  { id: 'still', name: 'Screen shake', s: 'Big hits rattle the screen', on: () => !G.still }, { id: 'nums', name: 'Damage numbers', s: 'See every hit', on: () => !G.noNum },
  { id: 'auto', name: 'Auto ultimate', s: 'Fires by itself in a crowd', on: () => !!G.autoUlt }, { id: 'lefty', name: 'Left-handed', s: 'Ultimate button on the left', on: () => !!G.lefty },
];
const setHand = () => document.body.classList.toggle('lefty', !!G.lefty);
let setsBack = null;
function drawSets() {
  const L = document.getElementById('sets'); L.innerHTML = `<div class="card"><button class="x" data-act="unsets" aria-label="Close">✕</button><h2>Settings</h2><div class="opts">${OPTS.map(q => { const v = q.lv ? level(...q.lv) : q.on() ? 2 : 0; return `<button data-set="${q.id}" aria-pressed="${v > 0}"><span><b>${q.name}</b>${q.s}</span>${q.lv ? `<i class="bars b${v}"><u></u><u></u></i>` : `<i class="tog ${v ? 'on' : ''}"></i>`}</button>`; }).join('')}${canFull() ? `<button data-set="full"><span><b>Full screen</b>Hide the browser</span>${FULL}</button>` : ''}</div></div>`;
}
function openSets() { const u = document.getElementById(document.getElementById('pause').hidden ? 'start' : 'pause'); setsBack = u; drawSets(); u.inert = true; const L = document.getElementById('sets'); L.hidden = false; L.querySelector('[data-set]').focus({ preventScroll: true }); }
function closeSets() { const L = document.getElementById('sets'); if (L.hidden) return; L.hidden = true; if (setsBack) { setsBack.inert = false; if (setsBack.id === 'pause') drawPause(); else drawStart(); setsBack.querySelector('[data-act=sets]')?.focus({ preventScroll: true }); } setsBack = null; }
function takeSet(id) {
  const flip = k => { G[k] = !G[k]; store.set({ [k]: G[k] }); }; if (id === 'mute') cycle('mute', 'soft'); if (id === 'music') cycle('quietMusic', 'softMusic'); if (id === 'still') flip('still'); if (id === 'nums') flip('noNum'); if (id === 'auto') flip('autoUlt'); if (id === 'lefty') { flip('lefty'); setHand(); } if (id === 'full') return goFull();
  S.buy(); drawSets(); document.getElementById('sets').querySelector(`[data-set=${id}]`).focus({ preventScroll: true });
}
const autoUlt = () => { if (G.autoUlt && !dareOn('noult') && ultHas() && !W.over && W.time > 1 && (W.boss || foesIn(320).length >= 5)) castUlt(); };
