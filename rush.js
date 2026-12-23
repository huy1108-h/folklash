// Boss Rush: chín trùm liên tiếp, mỗi trận qua một map. Giữa hai trận được chọn kỹ năng và ghé shop. Mở khi đã hạ ba trùm khác nhau.
const RUSH = Object.keys(MAPS), RUSH_HP = [.13, .15, .18, .21, .26, .32, .38, .47], RUSH_DMG = [.36, .4, .44, .48, .54, .6, .67, .74], rushOpen = () => cnt(META.st.boss) >= 3;
const clock = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`, rushBest = () => META.st.rush10 ? 1e5 - META.st.rush10 : 0; // lưu ngược để gộp hai máy vẫn giữ giờ nhanh nhất
function newRush(char) {
  newRun(char, RUSH[0], 0, null, { n: 0, t: 0 }); const r = G.run; r.wave = LAST; r.cash += 460; r.omens = {}; r.meets = {}; for (const g of r.weapons) g.lv = 2; rollOffers(r); r.pick = 'talent'; openTalent();
}
function rushNext() { // hạ xong một trùm, còn trùm nữa
  const r = G.run; r.rush.t += W.time; r.rush.n++; r.map = RUSH[r.rush.n]; r.cash = Math.floor(r.cash) + 130; earn(12); tally('waves'); countWave(r.char); peak('rushN', r.rush.n); r.hp = Math.max(1, Math.ceil(W.p.hp)); r.max = W.s.hp; r.rerolls = 0; r.patches = 0; syncHp(r); mend(r, .36 + (W.sk.medic || 0)); rollOffers(r); saveMeta(); checkAch();
  r.pick = r.rush.n % 2 === 0 && r.talents.length < 3 ? 'talent' : 'skill'; if (r.pick === 'skill') { rollSkills(r); if (!r.choices.length) r.pick = 0; } if (r.pick) openTalent(); else moveOn();
}
function rushWon() { const r = G.run.rush; r.t += W.time; r.n = RUSH.length; r.rec = !rushBest() || r.t < rushBest(); peak('rushN', r.n); peak('rush10', 1e5 - r.t); earn(40); }
const rushPips = n => `<div class="pips rushp" role="img" aria-label="Boss ${Math.min(n + 1, RUSH.length)} of ${RUSH.length}">${RUSH.map((m, i) => `<img class="${i < n ? 'gone' : i === n ? 'now' : ''}" src="${iconURL(MAPS[m].boss, 60)}" alt="">`).join('')}</div>`;
const rushBtn = () => rushOpen() ? `<button class="rushb" data-act="rush"><span class="six">${RUSH.map(m => img(MAPS[m].boss, 60)).join('')}</span><span><b>Boss Rush</b>${rushBest() ? `Best ${clock(rushBest())}` : META.st.rushN ? `Best ${META.st.rushN}/${RUSH.length}` : `All ${RUSH.length} bosses in a row`}</span></button>` : '';
