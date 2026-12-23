// Lửa trại: tiêu xu để nâng cấp nhỏ, giữ mãi qua mọi ván. Daily Tale không tính, để ai cũng như ai.
const CAMP = {
  hp: { name: 'Thick Soup', ic: 'pho', v: '+4 max HP', st: { hp: 4 } },
  dmg: { name: 'Whetstone', ic: 'i_dmg', v: '+3% damage', st: { dmg: .03 } },
  spd: { name: 'Dry Socks', ic: 'hia', v: '+2% move speed', st: { spd: .02 } },
  crit: { name: 'Lucky Coin Toss', ic: 'i_crit', v: '+2% crit chance', st: { crit: .02 } },
  regen: { name: 'Nap by the Fire', ic: 'i_regen', v: '+0.1 HP per second', st: { regen: .1 } },
  gem: { name: 'Pocket Change', ic: 'ngoc', v: '+8 starting gems', st: {} },
};
const CAMP_COST = [60, 140, 260], campLv = id => Math.min(CAMP_COST.length, META.own['camp_' + id] || 0);
const campSpent = () => Object.keys(CAMP).reduce((n, id) => n + CAMP_COST.slice(0, campLv(id)).reduce((a, b) => a + b, 0), 0), campSum = () => Object.keys(CAMP).reduce((n, id) => n + campLv(id), 0);
const campOn = run => !run.daily && !run.tw, campAdd = (run, add) => { if (campOn(run)) for (const id in CAMP) add(CAMP[id].st, campLv(id)); };
function buyCamp(id) { const n = campLv(id); if (n >= CAMP_COST.length || coins() < CAMP_COST[n]) return false; META.own['camp_' + id] = n + 1; saveMeta(); return true; }
function openCamp() { openPets(drawCamp); }
function drawCamp() {
  $('pets').innerHTML = `<div class="card camp"><button class="x" data-act="unpets" aria-label="Close">${XX}</button><h2>Campfire</h2>${purse()}<p>Small boosts for every run</p><div class="petl">${Object.entries(CAMP).map(([id, q]) => { const n = campLv(id), c = CAMP_COST[n], max = c === undefined; return `<button data-camp="${id}" class="${max ? 'full' : coins() < c ? 'poor' : ''}" aria-label="${q.name}, level ${n} of ${CAMP_COST.length}, ${q.v} per level${max ? '' : `, ${c} coins`}">${img(q.ic, 100)}<span><b>${q.name}</b>${q.v}<i class="lv">${CAMP_COST.map((_, i) => `<u class="${i < n ? 'on' : ''}"></u>`).join('')}</i></span>${max ? ic('i_check', 'Done') : `<em>${ic('coin', 'Coins')}${c}</em>`}</button>`; }).join('')}</div></div>`;
}
function takeCamp(id) { if (!buyCamp(id)) return; S.up(); checkAch(); drawCamp(); $('pets').querySelector(`[data-camp=${id}]`).focus({ preventScroll: true }); }
