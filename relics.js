// Bảo vật: hạ xong một wave tinh anh thì chọn 1 trong 3. Mỗi món đổi hẳn một luật chơi, giữ tới hết ván.
const RELICS = {
  r_star: { name: 'Fallen Star', s: 'A meteor hits the biggest crowd every 7 seconds' },
  r_snow: { name: 'Snow Queen’s Heart', s: 'Chills and slows enemies near you' },
  r_echo: { name: 'Echo Shell', s: 'Attacks have a 22% chance to repeat at once' },
  r_pop: { name: 'Pop Rocks', s: 'Kills have a 22% chance to explode' },
  r_drum: { name: 'War Drum', s: 'Ultimate charges 70% faster' },
  r_wool: { name: 'Golden Fleece', s: 'All healing in a fight is doubled' },
  r_hoard: { name: 'Dragon’s Hoard', s: 'Every gem you pick up zaps an enemy' },
  r_glass: { name: 'Broken Hourglass', s: 'Enemy shots fly 45% slower' },
  r_thorn: { name: 'Heavy Crown', s: '+50% damage, but −30% max HP', st: { dmg: .5 } },
  r_goose: { name: 'Golden Goose', s: '+45 gems after every wave' },
  r_dice: { name: 'Loki’s Dice', s: '+12% crit chance, crits hit much harder', st: { crit: .12, critD: .8 } },
  r_clock: { name: 'Cuckoo Clock', s: 'Every 11 seconds, all enemies freeze for 1.6 seconds' },
  r_nana: { name: 'Golden Banana', s: 'You drop peels as you walk. Enemies slip on them' },
  r_aegis: { name: 'Aegis', s: 'No hit can take more than 12% of your HP' },
};
Object.assign(ART, {
  r_star: [['#e8562e', 'M44 -46L-4 -26L-34 6Q-40 40 -6 38L28 6Z', 7], ['#ffb03a', 'M34 -36L0 -14L-22 10L-6 26L22 0Z', 0], ['#6a5a78', el(-14, 18, 24), 6], ['#8f7fa0', el(-20, 10, 8), 0], ['#4a3c58', el(-6, 26, 6), 0], ['#4a3c58', el(-24, 26, 4), 0]],
  r_snow: [['#8fdcff', 'M0 42L-40 2Q-46 -34 -20 -36Q-4 -36 0 -20Q4 -36 20 -36Q46 -34 40 2Z', 7], ['#e8fbff', 'M-28 -24Q-38 -16 -32 0L-22 -4Q-26 -18 -18 -26Z', 0], ['#ffffff', 'M-3 -14H3V22H-3ZM-17 1H17V7H-17ZM-12 -11L-8 -15L13 15L9 19ZM12 -11L8 -15L-13 15L-9 19Z', 0]],
  r_echo: [['#ffb8a0', 'M0 40L-42 -8Q-40 -38 0 -40Q40 -38 42 -8Z', 7], ['#fff0e0', 'M0 34L-28 -14L-22 -28L0 -2ZM0 34L28 -14L22 -28L0 -2ZM-6 -34H6L0 28Z', 0], ['#e87a6a', 'M-14 34H14V44H-14Z', 5]],
  r_pop: [['#4a4460', el(-6, 8, 32), 7], ['#8a84a8', el(-16, -4, 8), 0], ['#c8884a', 'M14 -16L24 -34L32 -30L22 -10Z', 5], ['#ffd23f', star(6, 17, 7, 32, -34), 4], ['#ff5a3c', el(32, -34, 5), 0]],
  r_drum: [['#c8482e', 'M-38 -14V24Q0 46 38 24V-14Z', 7], ['#ffd23f', 'M-38 -8L-20 30L-14 32L-30 -4ZM38 -8L20 30L14 32L30 -4ZM-3 2H3V38H-3Z', 0], ['#fff0d0', el(0, -14, 38, 16), 6], ['#e0c8a0', el(0, -12, 20, 7), 0], ['#8a5a34', 'M-34 -46L-4 -20L-8 -14L-38 -40Z', 5]],
  r_wool: [['#ffd75e', 'M-20 -34Q-6 -46 6 -36Q24 -42 30 -26Q46 -18 38 0Q46 18 28 26Q18 42 0 34Q-18 42 -26 26Q-46 18 -38 0Q-46 -20 -20 -34Z', 7], ['#fff3b8', 'M-18 -22Q-8 -32 0 -20Q10 -30 18 -18L12 -12Q4 -20 0 -10Q-8 -20 -14 -12ZM-22 4Q-12 -6 -4 6Q6 -4 16 8L10 14Q4 6 -2 16Q-10 6 -18 12Z', 0]],
  r_hoard: [['#ffc94d', 'M-46 34Q-30 0 0 -2Q30 0 46 34Z', 7], ['#fff2b0', 'M-30 24Q-18 8 -4 8L-6 14Q-18 16 -24 28Z', 0], ['#3ad0a0', 'M0 -44L18 -24L0 2L-18 -24Z', 6], ['#c8fff0', 'M0 -38L-12 -24L0 -20Z', 0], ['#e0402e', el(22, 16, 8), 4], ['#5fa8ff', el(-20, 22, 7), 4]],
  r_glass: [['#d8f4ff', 'M-26 -34H26Q26 -10 6 0Q26 10 26 34H-26Q-26 10 -6 0Q-26 -10 -26 -34Z', 6], ['#ffc94d', 'M-18 -14H18Q12 -6 0 0Q-12 -6 -18 -14ZM-20 32Q-14 14 0 14Q14 14 20 32Z', 0], ['#a8683a', rr(-34, -46, 68, 13, 4), 5], ['#a8683a', rr(-34, 33, 68, 13, 4), 5], [INK, 'M20 -30L8 -16L16 -10L6 4L10 5L22 -10L14 -16L24 -28Z', 0]],
  r_thorn: [['#c89a2a', 'M-42 34L-46 -16L-22 6L0 -38L22 6L46 -16L42 34Z', 7], ['#ffe08a', 'M-34 8L-36 -4L-24 10Z', 0], ['#7a2ea0', el(0, 14, 9), 4], ['#6a4a10', 'M-42 24H42V34H-42Z', 0]],
  r_goose: [['#fff8ec', 'M-38 14Q-40 -8 -14 -6L2 -4Q8 -14 4 -28Q6 -44 22 -42Q36 -38 32 -22Q36 14 14 28Q-22 40 -38 14Z', 7], ['#f0902e', 'M32 -34L48 -28L32 -22Z', 5], [INK, el(22, -31, 4), 0], ['#ffd23f', el(-12, 32, 17, 13), 5], ['#fff2b0', el(-17, 27, 5, 4), 0]],
  r_dice: [['#fff6e4', 'M-40 -18L-6 -36L10 6L-24 26Z', 6], ['#5fc06a', 'M2 -2L38 -8L44 28L8 36Z', 6], [INK, el(-22, -8, 5), 0], [INK, el(-8, 0, 5), 0], [INK, el(-14, -20, 5), 0], ['#ffffff', el(16, 6, 4), 0], ['#ffffff', el(31, 6, 4), 0], ['#ffffff', el(18, 22, 4), 0], ['#ffffff', el(34, 20, 4), 0]],
  r_clock: [['#a8683a', 'M0 -46L44 -14H34V34H-34V-14H-44Z', 7], ['#7a4422', 'M0 -46L44 -14H30L0 -34L-30 -14H-44Z', 0], ['#fff3da', el(0, 10, 19), 5], [N, 'M0 10V-2M0 10L9 14', 5, INK], ['#4a2a18', el(0, -18, 8), 0], ['#ffd23f', 'M-6 -22Q2 -28 8 -20L18 -17L8 -13Q0 -10 -6 -16Z', 3], ['#ffc94d', 'M-20 34H-12V46H-20ZM12 34H20V42H12Z', 3]],
  r_nana: [['#ffd23f', 'M-34 -36L-24 -40Q-20 -4 8 14Q26 24 44 18L42 28Q18 46 -12 30Q-42 8 -34 -36Z', 7], ['#fff2a8', 'M-26 -28Q-20 2 6 19Q22 27 36 24Q10 26 -8 13Q-26 -2 -26 -28Z', 0], ['#7a5220', 'M-36 -46H-24L-23 -34L-35 -32Z', 4], ['#ffffff', 'M22 -34L26 -24L36 -20L26 -16L22 -6L18 -16L8 -20L18 -24Z', 3]],
  peel: [['#ffd23f', 'M-6 -36L6 -36Q8 -14 20 0Q40 8 46 26Q26 26 12 12L8 34L-2 38L-10 12Q-26 28 -46 26Q-38 6 -20 -2Q-8 -14 -6 -36Z', 7], ['#fff6c8', 'M-2 -20Q2 -4 12 8Q-2 0 -14 8Q-4 -4 -2 -20Z', 0], ['#7a5220', 'M-7 -44H7V-34H-7Z', 4]],
  r_aegis: [['#c88a3a', el(0, 0, 44), 7], ['#ffd98a', el(0, 0, 33), 5], ['#8fce86', el(0, 2, 18), 5], ['#5fae5a', 'M-18 -4Q-28 -16 -16 -20Q-10 -28 0 -22Q10 -28 16 -20Q28 -16 18 -4Q0 -16 -18 -4Z', 4], [INK, el(-6, 2, 3), 0], [INK, el(6, 2, 3), 0]],
});
const hasRelic = (id, r = G.run) => !!r.relics?.includes(id);
const relicAt = r => r.rush ? (r.rush.n === 2 || r.rush.n === 4 ? 'b' + r.rush.n : '') : r.wave && isElite(r.wave - 1) ? 'w' + r.wave : '';
function relicDue(r) { const k = relicAt(r); return r.relics && k && r.relK !== k && r.relics.length < 6 ? k : ''; }
function rollRelics(r) { r.relK = relicDue(r); r.relc = shuffled(Object.keys(RELICS).filter(k => !r.relics.includes(k))).slice(0, 3); r.pick = 'relic'; }
const goodRelics = r => r.pick !== 'relic' || Array.isArray(r.relc) && r.relc.length && r.relc.every(k => RELICS[k]);
function openRelic() {
  const r = G.run; G.phase = 'talent'; $('toast').classList.remove('on'); syncHp(r);
  $('talent').innerHTML = `${homeBtn()}<div class="tal-wrap relic"><h2>Pick a relic</h2>${lifeHTML('')}<div class="tals">${r.relc.map((k, i) => `<button data-relic="${k}">${img(k, 130)}<b>${RELICS[k].name}</b><span>${RELICS[k].s}</span><kbd>${i + 1}</kbd></button>`).join('')}</div><div class="passes">${SKIP}</div></div>`;
  show('talent'); $('talent').scrollTop = 0; keepSave(); if (!G.manual) S.up();
}
function takeRelic(k) { const r = G.run; if (r.pick !== 'relic' || !r.relc.includes(k)) return; r.relics.push(k); delete r.relc; r.pick = 0; syncHp(r); flag('relics', k); saveMeta(); checkAch(); S.buy(); moveOn(); }
const relicTiles = r => (r.relics || []).map(k => `<button class="it rel" data-k="q${k}" data-info="q:${k}" aria-label="${RELICS[k].name}">${img(k, 100)}</button>`).join('');
// Việc phải làm từng nhịp: sao rơi, hơi lạnh
function stepRelics(dt) {
  if (!G.run.relics?.length || W.over) return; const p = W.p; stepSocks(dt); stepTroupe(dt);
  if (hasRelic('r_star') && (W.starfall = (W.starfall ?? 3) - dt) <= 0) {
    let b = null, n = 0; for (const e of foesIn(520)) { const q = foesIn(110, e.x, e.y).length + (e.f.boss ? 4 : 0); if (q > n) { n = q; b = e; } } W.starfall = b ? 7 : .5; if (b) (W.meteors ||= []).push({ x: b.x, y: b.y, t: .75 });
  }
  for (const m of W.meteors || []) if ((m.t -= dt) <= 0) { boom(m.x, m.y, 125, 62 * ultD(), { big: 1 }); jolt(9); } if (W.meteors) W.meteors = W.meteors.filter(m => m.t > 0);
  if (hasRelic('r_clock') && (W.cuckoo = (W.cuckoo ?? 6) - dt) <= 0) { W.cuckoo = W.foes.some(e => !e.dead) ? 11 : .5; if (W.cuckoo > 1) { say(p.x, p.y - 62, 'Cuckoo!', '#ffd23f', 1); ring(p.x, p.y, 520, '#ffe9a8', .5); if (!G.manual) { tone(784, 784, .16, 'triangle', .12); tone(622, 622, .26, 'triangle', .12, .2); } for (const e of W.foes) if (e.f.boss) afflict(e, 'slow'); else { e.ice = Math.max(e.ice, e.f.elite ? .8 : 1.6); e.star = 1; } } }
  if (hasRelic('r_nana')) {
    const L = W.peels ||= []; if (p.moving && (W.peelT = (W.peelT ?? .5) - dt) <= 0 && L.length < 9) { W.peelT = 1.5; L.push({ x: p.x, y: p.y + 20, t: 9 }); }
    for (const q of L) { q.t -= dt; const e = q.t < 8.6 && W.foes.find(e => !e.dead && !(e.ice > 0) && !(e.down > 0) && hyp(e.x - q.x, e.y - q.y) < e.r + 16); if (!e) continue; q.t = 0; puff(q.x, q.y, '#ffd23f', 6); say(e.x, e.y - e.r - 16, 'Whoops!', '#ffd23f'); if (!quiet('slip', .1)) tone(900, 220, .22, 'triangle', .08); if (!e.f.boss) { e.ice = Math.max(e.ice, e.f.elite ? .5 : 1.2); e.star = 1; } hurtFoe(e, 38 * ultD(), rnd(-1, 1) * 380, rnd(-1, 1) * 380, { big: 1 }); }
    W.peels = L.filter(q => q.t > 0);
  }
  if (hasRelic('r_snow') && (W.chill = (W.chill || 0) - dt) <= 0) { W.chill = .5; for (const e of foesIn(150)) { afflict(e, 'slow'); hurtFoe(e, 3 * ultD(), 0, 0, { dot: 1, c: '#c8f0ff' }); } }
}
function drawRelics() {
  if (!G.run.relics?.length) return; const p = W.p; drawWings();
  if (hasRelic('r_snow')) { cx.globalAlpha = .13; cx.fillStyle = '#8fdcff'; cx.beginPath(); cx.arc(p.x, p.y, 150, 0, TAU); cx.fill(); cx.globalAlpha = .5; cx.strokeStyle = '#d8f8ff'; cx.lineWidth = 2; cx.setLineDash([10, 12]); cx.lineDashOffset = calm ? 0 : -W.time * 24; cx.stroke(); cx.setLineDash([]); cx.globalAlpha = 1; }
  for (const q of W.peels || []) { shadow(q.x, q.y + 9, 12); put('peel', 32, q.x, q.y, { a: Math.min(1, q.t * 2) }); }
  for (const m of W.meteors || []) { cx.globalAlpha = .4; cx.fillStyle = '#5a1a10'; cx.beginPath(); cx.arc(m.x, m.y, 125 * (1 - m.t / .75 * .7), 0, TAU); cx.fill(); cx.globalAlpha = 1; }
}
const drawMeteors = () => { for (const m of W.meteors || []) put('r_star', 86, m.x + m.t * 420, m.y - m.t * 760); };
