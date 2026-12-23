// Quests: ba nhiệm vụ nhỏ luôn có sẵn. Xong cái nào thì xu tự vào, cái mới thế chỗ ngay.
// Mỗi hàng nhớ số thứ tự n và mốc lúc bắt đầu, cả hai chỉ tăng nên gộp hai máy (lấy số lớn hơn) vẫn đúng.
const QUESTS = [
  [['kills', 150, 25, 'i_dmg', n => `Defeat ${n} monsters`], ['jars', 8, 25, 'jar', n => `Break ${n} clay jars`], ['kills', 250, 35, 'i_dmg', n => `Defeat ${n} monsters`], ['toads', 1, 40, 'toad', () => 'Catch a Golden Toad'], ['kills', 400, 50, 'i_dmg', n => `Defeat ${n} monsters`], ['jars', 15, 40, 'jar', n => `Break ${n} clay jars`]],
  [['ults', 3, 25, 'i_as', n => `Use your ultimate ${n} times`], ['minos', 1, 30, 'nhannguu', () => 'Defeat a champion'], ['waves', 10, 35, 'hia', n => `Clear ${n} waves`], ['fused', 1, 40, 'i_fuse', () => 'Fuse 2 weapons'], ['minos', 3, 50, 'cerb', n => `Defeat ${n} champions`], ['wins', 1, 60, 'cup', () => 'Win a run'], ['ults', 8, 40, 'i_as', n => `Use your ultimate ${n} times`]],
];
const questN = i => META.st.qn?.[i] || 0;
const ownedHeroes = () => Object.keys(CHARS).filter(ownsHero);
function questOf(i) {
  const n = questN(i), key = i + '_' + n; let q;
  if (i < 2) { const [k, need, coin, ic0, t] = QUESTS[i][n % QUESTS[i].length]; q = { need, coin, ic: ic0, s: t(need), now: META.st[k] || 0 }; }
  else { const h = META.st.qh?.[key], id = Object.keys(CHARS)[h - 1]; if (!CHARS[id]) return null; const need = 4 + n % 3 * 2; q = { need, coin: 20 + need * 3, ic: id, s: `Clear ${need} waves as ${CHARS[id].name}`, now: heroWaves(id) }; }
  const b = META.st.qb?.[key]; return b ? { ...q, i, v: clamp(q.now - (b - 1), 0, q.need) } : null;
}
function openQuests() { // hàng nào chưa có mốc thì đặt mốc từ bây giờ
  const st = META.st; st.qb ||= {}; st.qh ||= {}; st.qn ||= {}; let neu = 0;
  for (let i = 0; i < 3; i++) { const key = i + '_' + questN(i); if (st.qb[key]) continue; if (i === 2) { const L = ownedHeroes().sort((a, b) => heroWaves(a) - heroWaves(b)).slice(0, 5), last = st.qh['2_' + (questN(2) - 1)], ids = Object.keys(CHARS), F = L.filter(h => ids.indexOf(h) + 1 !== last); st.qh[key] = ids.indexOf(pick(F.length ? F : L)) + 1; st.qb[key] = heroWaves(ids[st.qh[key] - 1]) + 1; } else st.qb[key] = (st[QUESTS[i][questN(i) % QUESTS[i].length][0]] || 0) + 1; neu = 1; }
  return neu;
}
function checkQuests() {
  if (openQuests()) saveMeta(); let done = 0;
  for (let i = 0; i < 3; i++) { const q = questOf(i); if (!q || q.v < q.need) continue; META.st.qn[i] = questN(i) + 1; tally('earned', q.coin); tally('quests'); news.push({ ic: q.ic, name: `Quest done: +${q.coin} coins`, s: q.s }); done = 1; }
  if (done) { openQuests(); saveMeta(); } return done;
}
const questBar = q => `<span class="bar"><i style="width:${q.v / q.need * 100}%"></i><q>${q.v}/${q.need}</q></span>`;
const questCards = () => { openQuests(); return `<section class="achs quests">${[0, 1, 2].map(questOf).filter(Boolean).map(q => `<article class="ach r1">${img(q.ic, 100)}<div><b>${q.s}</b>${questBar(q)}</div><em>${ic('coin', 'Coins')}${q.coin}</em></article>`).join('')}</section>`; };
const questRow = () => `<div class="qrow" role="img" aria-label="Quests">${[0, 1, 2].map(questOf).filter(Boolean).map(q => `<span title="${q.s}">${ic(q.ic, q.s)}${q.v}/${q.need}</span>`).join('')}</div>`;
ACH.push({ id: 'quest', name: 'Errand Runner', s: 'Finish 15 quests', ic: 'i_check', need: 15, val: s => s.quests, coin: 150, gem: 5 });
