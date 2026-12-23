// Passport (nằm trong Book): mỗi map một con tem, thắng Danger càng cao thì càng nhiều đầu lâu; mỗi tướng thắng được thì hiện hình. Đóng thêm dấu mới thì có xu.
const stampOf = id => Math.max(META.st.stamp?.[id] || 0, META.st.boss?.[MAPS[id].boss] ? 1 : 0), stampCount = () => Object.keys(MAPS).filter(stampOf).length, stampPay = (a, b) => { let n = 0; for (let i = a; i < b; i++) n += 25 + 15 * i; return n; };
function stampWin(r) { // gọi khi thắng một ván thường: trả về số xu của các dấu mới
  if (r.rush || isTall(r) || r.stamped) return 0; const a = META.st.stamp?.[r.map] || 0, b = (r.danger || 0) + 1; if (b <= a) return 0; r.stamped = 1; (META.st.stamp ||= {})[r.map] = b; const n = stampPay(a, b); tally('earned', n); r.coins += n; return n;
}
const stampMark = n => `<span class="ink">${n > 1 ? ic('i_skull') + (n - 1) : ic('i_check')}</span>`;
function passHTML() {
  const won = META.st.hero || {}, gold = META.st.gold || {}, H = Object.keys(CHARS);
  return `<h2 class="bh">Stamps <small>${stampCount()}/${Object.keys(MAPS).length}</small></h2><section class="stamps">${Object.entries(MAPS).map(([id, m]) => { const n = stampOf(id); return `<div class="stamp ${n ? 'on' : ''}" role="img" aria-label="${m.name}: ${n > 1 ? `won at Danger ${n - 1}` : n ? 'won' : 'not won yet'}"><img src="${mapThumb(id)}" alt="">${n ? stampMark(n) : ''}<b>${m.name}</b></div>`; }).join('')}</section>
  <h2 class="bh">Winners <small>${H.filter(h => won[h]).length}/${H.length}</small></h2><section class="faces">${H.map(h => `<span class="${gold[h] ? 'gold' : won[h] ? 'on' : ''}" role="img" title="${CHARS[h].name}" aria-label="${CHARS[h].name}: ${gold[h] ? 'won at Danger 3 or more' : won[h] ? 'won' : 'no win yet'}">${img(h, 100)}</span>`).join('')}</section><h2 class="bh">Stats</h2>`;
}
ART.stamp = [['#8a5a34', 'M-12 -40Q-14 -52 0 -52Q14 -52 12 -40Q8 -24 14 -12H-14Q-8 -24 -12 -40Z', 6], ['#c88a4a', 'M-6 -44Q-6 -48 0 -48V-16H-8Q-3 -26 -6 -44Z', 0], ['#5a3a28', 'M-34 -12H34V10H-34Z', 6], ['#c8432e', 'M-34 10H34V22H-34Z', 5], ['#c8432e', 'M-40 36H40V44H-40Z', 0]];
