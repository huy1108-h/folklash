// Daily Tale: mỗi ngày một ván có sẵn tướng, map và hai luật lạ (một lợi, một hại). Ai chơi cùng ngày cũng gặp y như nhau.
// Tướng và map chưa mở khoá vẫn chơi được ở đây. Thắng lần đầu trong ngày được thưởng xu.
const DAILY_COIN = 100;
const TWISTS = {
  payday: { name: 'Payday', s: 'Start with 50 extra gems', ic: 'ngoc', good: 1 },
  armed: { name: 'Fully Armed', s: 'Start with 2 extra weapons', ic: 'i_dmg', good: 1 },
  lucky: { name: 'Lucky Day', s: '+25% critical hits for you', ic: 'i_crit', good: 1 },
  bouncy: { name: 'Bouncy Castle', s: 'Your hits send monsters flying', ic: 'k_wind', good: 1 },
  zoom: { name: 'Too Much Coffee', s: 'You move and attack faster', ic: 'i_as', good: 1 },
  big: { name: 'Big Trouble', s: 'Huge, tough, slow monsters', ic: 'chantinh' },
  rush: { name: 'Rush Hour', s: 'Twice the monsters', ic: 'cuongthi' },
  glass: { name: 'Glass Cannons', s: 'Everyone hits much harder', ic: 'i_skull' },
  dark: { name: 'Lights Out', s: 'You only see what is near you', ic: 'o_moon' },
};
const hasTwist = (id, r = G.run) => !!r?.tw?.includes(id);
const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
function dice(s) { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => { h = h + 0x6D2B79F5 | 0; let t = Math.imul(h ^ h >>> 15, 1 | h); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function taleOf(day) {
  const q = dice('folklash ' + day), one = L => L[Math.floor(q() * L.length)], T = Object.keys(TWISTS).filter(k => !TWISTS[k].tall), char = one(Object.keys(CHARS)), map = one(Object.keys(MAPS)), tw = [one(T.filter(k => TWISTS[k].good)), one(T.filter(k => !TWISTS[k].good))];
  return { day, char, map, tw, guns: [one(BASE_GUNS), one(BASE_GUNS)] };
}
const taleDone = day => !!META.st.daily?.[day];
// Quái to: dùng bản phóng lớn của bảng quái, trừ trùm
const bigFoes = {}, foeKind = id => hasTwist('big') && !FOES[id].boss ? bigFoes[id] ||= { ...FOES[id], size: FOES[id].size * 1.35, r: FOES[id].r * 1.3 } : FOES[id];

/* ---------- bảng Daily Tale mở trên màn chính ---------- */
let taleDay = '';
const twistRow = id => `<li class="${TWISTS[id].good ? 'pos' : 'neg'}">${img(TWISTS[id].ic, 100)}<span><b>${TWISTS[id].name}</b>${TWISTS[id].s}</span></li>`;
function openDaily() {
  taleDay = dayKey(); const t = taleOf(taleDay), done = taleDone(taleDay), date = new Date().toLocaleDateString('en', { weekday: 'long', month: 'short', day: 'numeric' });
  $('daily').innerHTML = `<div class="card day"><button class="x" data-act="undaily" aria-label="Close">✕</button>${taleTabs('day')}<p class="date">${date}</p>
    <div class="scene"><img class="view" src="${mapThumb(t.map)}" alt=""><img class="who" src="${iconURL(t.char)}" alt=""></div><p class="cast"><b>${CHARS[t.char].name}</b> at <b>${MAPS[t.map].name}</b></p>
    <ul class="twists">${t.tw.map(twistRow).join('')}</ul>
    <button class="gold go" data-act="tale">${PLAY}Play</button><p class="prize ${done ? 'done' : ''}">${done ? `${ic('i_check')}Won today. New tale tomorrow` : `First win today ${ic('coin', 'coins')}+${DAILY_COIN}`}</p>${RUN.run ? '<p class="warn">Your saved run will be replaced</p>' : ''}</div>`;
  $('daily').hidden = false; $('start').inert = true; $('daily').querySelector('[data-act=tale]').focus({ preventScroll: true });
}
function closeDaily() { if ($('daily').hidden) return; $('daily').hidden = true; $('start').inert = false; $('start').querySelector('[data-act=daily]')?.focus({ preventScroll: true }); }
function playTale(day = taleDay || dayKey()) {
  const t = taleOf(day); $('daily').hidden = true; $('start').inert = false; newRun(t.char, t.map, 0, t);
}
function payTale(r) { // gọi khi thắng: thưởng đúng một lần mỗi ngày
  if (!r.daily || r.taleWon) return 0; r.taleWon = 1; if (taleDone(r.daily)) return 0; flag('daily', r.daily); tally('earned', DAILY_COIN); r.coins += DAILY_COIN; return DAILY_COIN;
}
