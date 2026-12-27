// Độ hiếm: Rumor (0), Tale (1), Legend (2), Myth (3). Càng nhiều người kể thì càng quý.
// Vũ khí ghi hai trường: ra (1 tới 3) và q. Bậc 1 và 2 thì q là một tật trong QUIRKS; bậc 3 thì q là tên món trong MYTHS.
// Tale và Legend có cấp vũ khí như thường. Myth có dạng cố định và một kiểu đánh mở qua Mastery.
// Tật đi theo mọi viên đạn trong op: op.q (tật), op.qv (độ mạnh), op.sd (sát thương của đòn), giống sticker.
const RAR = [{ name: 'Rumor', c: '#8d8797' }, { name: 'Tale', c: '#3f8fe6' }, { name: 'Legend', c: '#f5b321' }, { name: 'Myth', c: '#e8352b' }];
const RAR_PRICE = [1, 1.2, 1.55, 2.1], pct = v => Math.round(v * 100) + '%';
const QUIRKS = { // v: [Tale, Legend]
  hop: { name: 'Word of Mouth', ic: 'q_hop', v: [1, 2], s: v => `Hits spread to ${v} more ${v > 1 ? 'enemies' : 'enemy'} for 30% damage` },
  pop: { name: 'Explosive Ending', ic: 'q_pop', v: [.4, .7], s: v => `Kills explode for ${pct(v)} damage` },
  first: { name: 'First Impression', ic: 'q_first', v: [.5, .9], s: v => `+${pct(v)} damage to enemies at full HP` },
  last: { name: 'Last Word', ic: 'q_last', v: [.12, .22], s: v => `Finishes off small enemies below ${pct(v)} HP` },
  wide: { name: 'Wide Audience', ic: 'q_wide', v: [.2, .36], s: v => `${pct(v)} more reach, ${pct(v)} bigger shots` },
  twin: { name: 'Say It Twice', ic: 'q_twin', v: [.18, .33], s: v => `${pct(v)} chance to attack again at once` },
  odd: { name: 'Odd One Out', ic: 'q_odd', v: [.3, .5], s: v => `+${pct(v)} damage if none of your other weapons shares its set` },
  heavy: { name: 'Dramatic Pause', ic: 'q_heavy', v: [.65, .95], s: v => `Attacks 25% slower, hits ${pct(v)} harder` },
  run: { name: 'Running Joke', ic: 'q_run', v: [.25, .42], s: v => `Attacks ${pct(v)} faster while you move` },
  chill: { name: 'Cold Open', ic: 'q_chill', v: [8, 5], s: v => `Every ${v}th hit freezes. Bosses only shiver and take more damage` },
  bank: { name: 'Rich Backstory', ic: 'q_bank', v: [.3, .5], s: v => `+1% damage for every 2 gems you hold, up to ${pct(v)}` },
  boss: { name: 'Authority Issues', ic: 'q_boss', v: [.4, .7], s: v => `+${pct(v)} damage to bosses and elites` },
};
const MOMS = ['How', 'many', 'times', 'do', 'I', 'have', 'to', 'tell', 'YOU?!'];
// Vũ khí Myth: tên và hình riêng. fire(c): thêm vào mỗi lần ra đòn; shot(s, c): sửa viên đạn vừa bắn; hit(e, o, d); kill(e, o).
const MYTHS = {
  nonla: { name: 'Nonstop Hat', s: 'One hat never comes home', pow: 'One extra hat never comes home. It flies from enemy to enemy the whole wave.', fire({ g, o, x, y, a, d, op }) {
    if (g.hat && !g.hat.dead) { g.hat.dmg = d * .6; g.hat.o = op; return; } let cool = 0; g.hat = still({ id: 'my_nonla', x, y, t: 9, r: 20, size: 46, spin: 15, kb: .1, dmg: d * .6, o: op, vx: Math.cos(a) * 380, vy: Math.sin(a) * 380, hi: 1, tick(s, dt) {
      if (gone(o)) return void (s.dead = true); s.t = 9; cool -= dt; let e = s.e; if (!e || e.dead || s.hit.has(e)) { e = nearest(s.x, s.y, 620, s.hit); if (!e && cool <= 0) { s.hit.clear(); cool = .5; } s.e = e; }
      const tx = e ? e.x : o.x - 60, ty = e ? e.y : o.y - 40, dx = tx - s.x, dy = ty - s.y, l = hyp(dx, dy) || 1, q = Math.min(1, 5.5 * dt); s.vx += (dx / l * 470 - s.vx) * q; s.vy += (dy / l * 470 - s.vy) * q; } }); } },
  katana: { name: 'Edge Lord', s: 'Every cut happens twice', pow: 'Its shadow repeats every attack a moment later, for 55% damage.', fire({ o, a, rg, d, op }) {
    const x = o.x, y = o.y, r = Math.max(rg, 130) * 1.12; still({ x, y, hide: 1, t: .3, fin() { W.fx.push({ k: 'arc', x, y, r, a, h: 1.25, t: .2, T: .2, c: '#b45cffd0' }); for (const e of foesIn(r, x, y)) { const l = hyp(e.x - x, e.y - y) || 1; if (l < e.r + 24 || Math.abs(offAng(Math.atan2(e.y - y, e.x - x), a)) < 1.25) hurtFoe(e, d * .55, (e.x - x) / l * 160, (e.y - y) / l * 160, op); } } }); } },
  bumer: { name: 'What Comes Around', s: 'Goes around again, twice as big', pow: 'At the end of its loop it goes around a second time, twice as big.', shot(s, { g }) {
    if (!s.curl || s.fin) return; const T = s.t, vx = s.vx, vy = s.vy; s.fin = q => { if (g.away > 0 || W.over) g.away = Math.max(g.away, T * .9); shot({ id: q.id, pic: q.pic, x: q.x, y: q.y, vx, vy, t: T, size: s.size * 1.7, r: s.r * 1.6, spin: s.spin, pierce: 99, kb: .3, curl: s.curl, storm: s.storm, dmg: s.dmg * .75, o: s.o, hi: 1 }); }; },
    fire({ g, x, y, a, d, op, rg }) { if (WEAPONS[g.id] !== WEAPONS.bumer || !splitOf(g)) return; const T = 1.05, v = rg * Math.PI / T, b = a - 1.25; shot({ id: 'bumer', pic: 'my_bumer', x, y, vx: Math.cos(b) * v, vy: Math.sin(b) * v, t: T, size: 74, r: 32, spin: 20, pierce: 99, kb: .3, curl: TAU / T, dmg: d * .75, o: op, hi: 1 }); } },
  banhmi: { name: 'Upper Crust', s: 'Every 4th swing rolls out a giant loaf', pow: 'Every fourth attack also sends a giant baguette rolling over everyone in its way.', fire({ g, x, y, a, d, op, mine }) {
    if ((g.mn = (g.mn || 0) + 1) % 4) return; if (mine) { jolt(4); if (!quiet('loaf', .1)) noise(300, 120, .4, .3, .8); } shot({ id: 'my_banhmi', x, y, vx: Math.cos(a) * 340, vy: Math.sin(a) * 340, t: 1.9, size: 132, r: 46, roll: 1, pierce: 1e6, spin: 5, kb: .7, dmg: d * 1.7, o: op, hi: 1 }); } },
  gay: { name: 'Pillar of Society', s: 'Drops a pillar that fights back', pow: 'Drops a golden pillar on the crowd. While it stands, every attack also strikes around it.', fire({ g, o, d, op, mine }) {
    const s = g.pil; if (s && !s.dead) { if (s.up) return; s.jig = .12; ring(s.x, s.y + 20, 112, '#ffd23f', .22); whirl({ x: s.x, y: s.y }, 112, d * .45, 220, op); return; } const L = foesIn(430, o.x, o.y); if (!L.length) return; const e = thick(L, 110);
    g.pil = still({ id: 'my_pillar', x: e.x, y: e.y - 900, ty: e.y, t: 5.3, size: 124, rot: 0, low: 0, up: 1, o: op, tick(s, dt) { if (s.up) { s.y = Math.min(s.ty, s.y + 2900 * dt); if (s.y < s.ty) return; s.up = 0; if (mine) jolt(7); ring(s.x, s.y + 20, 120, '#ffd23f', .35); puff(s.x, s.y + 30, '#ffe9b0', 14); S.boom(); whirl({ x: s.x, y: s.y }, 112, d * 1.2, 320, { ...op, daze: 1 }); } s.jig = Math.max(0, (s.jig || 0) - dt); s.sx = 1 + s.jig * .8; s.sy = s.t < .3 ? s.t / .3 : 1 - s.jig * .5; } }); } },
  lao: { name: 'Call Me Fishmael', s: 'Every 4th throw calls the white whale', pow: 'Every fourth attack, a white whale jumps out of the ground and lands on the crowd.', fire({ g, e, o, d, op, mine }) {
    if ((g.mn = (g.mn || 0) + 1) % 4) return; const m = e.x < o.x ? -1 : 1, T = .85, x0 = e.x - m * 150, y0 = e.y; ring(x0, y0 + 20, 70, '#8fd8ff', .3); puff(x0, y0 + 16, '#d8f4ff', 10); if (!quiet('whale', .3)) { tone(180, 90, .6, 'sine', .1); noise(1400, 300, .4, .25, .7); }
    still({ id: 'my_whale', x: x0, y: y0, t: T, size: 164, flip: m, rot: -.6 * m, tick(s) { const u = 1 - s.t / T; s.x = x0 + m * 150 * u; s.y = y0 - Math.sin(u * Math.PI) * 170; s.rot = (u - .5) * 1.5 * m; if (!e.dead && u < .8) s.tx = e.x; }, fin(s) { const x = x0 + m * 150; ring(x, y0 + 10, 140, '#8fd8ff', .4); puff(x, y0, '#d8f4ff', 22); if (mine) jolt(8); S.boom(); whirl({ x, y: y0 }, 130, d * 1.7, 420, { ...op, daze: 1 }); } }); } },
  sung: { name: 'Son of a Gun', s: 'Every kill fires another bullet', pow: 'Every kill fires another bullet from where the enemy fell. Bosses set it off too: 1 hit in 4.', kill(e, o) { gunSon(e, o); }, hit(e, o) { if (e.f.boss && Math.random() < .25) gunSon(e, o); } },
  no: { name: 'Turtle Recall', s: 'Golden arrows come flying back', pow: 'Moments after every attack, three golden arrows come flying back to you through everyone.', fire({ o, a, d, op, rg }) {
    still({ x: o.x, y: o.y, hide: 1, t: .42, fin() { if (gone(o)) return; const v = 660; for (const b of [-.24, 0, .24]) { const x = o.x + Math.cos(a + b) * rg, y = o.y + Math.sin(a + b) * rg, c = Math.atan2(o.y - y, o.x - x); shot({ id: 'my_ten', x, y, vx: Math.cos(c) * v, vy: Math.sin(c) * v, rot: c, t: rg / v, size: 38, r: 13, pierce: 1e6, kb: -.12, dmg: d * .4, o: op, hi: 1 }); } } }); } },
  dep: { name: 'Mom’s Last Nerve', s: 'Angrier with every hit, until she snaps', pow: 'Bounces 2 more times. Every hit adds a word and hits harder. At the end of the sentence, Mom snaps.', shot(s) { if (s.bounce) s.bounce += 2; }, hit(e, o) {
    const n = W.mom = (W.mom || 0) % MOMS.length + 1, last = n === MOMS.length; if (last || !(e.f.boss && W.time < W.momT)) say(e.x, e.y - e.r - 26, MOMS[n - 1], last ? '#ff5a3a' : '#ffd8c8', 1); W.momT = W.time + .12; if (!last) return void hurtFoe(e, o.sd * .05 * n, 0, 0, sub(o, '#ffb09a'));
    ring(e.x, e.y, 124, '#ff5a3a', .4); puff(e.x, e.y, '#ff8a5a', 12); jolt(6); if (!quiet('mom', .2)) { noise(500, 120, .3, .4, .8); tone(520, 180, .3, 'square', .06); } for (const q of foesIn(120, e.x, e.y)) hurtFoe(q, o.sd * 1.3, 0, 0, sub(o, '#ff8a5a')); } },
  dan: { name: 'Lute Cannon', s: 'Fires notes in every direction', pow: 'Every attack also fires 8 notes in all directions.', fire({ x, y, a, d, op }) {
    for (let i = 0; i < 8; i++) { const b = a + i / 8 * TAU; shot({ id: 'my_note', x, y, vx: Math.cos(b) * 400, vy: Math.sin(b) * 400, t: .8, size: 27, r: 14, pierce: 1, kb: .25, dmg: d * .42, o: op }); } } },
  bua: { name: 'Thor Loser', s: 'Always wants a rematch', pow: 'Whoever it hits is struck again from the sky a moment later.', hit(e, o) {
    if (e.thor > W.time || W.shots.length > 110) return; e.thor = W.time + .55; still({ x: e.x, y: e.y, hide: 1, t: .55, fin() { if (e.dead) return; skyBolt(e.x, e.y); if (!quiet('rematch', .1)) tone(1300, 300, .12, 'square', .03); hurtFoe(e, o.sd * .65, 0, 0, sub(o, '#8ff0ff')); } }); } },
  guong: { name: 'Time to Reflect', s: 'The beam bounces off whoever it hits', pow: 'The beam bounces off whoever it hits first, up to 2 times. Nobody else around? It comes right back.', hit(e, o, d) {
    if ((o.rf = (o.rf || 0) + 1) > 2) return; const q = foesIn(400, e.x, e.y).filter(z => z !== e && hyp(z.x - e.x, z.y - e.y) > 40)[0]; if (q) ray(e.x, e.y, Math.atan2(q.y - e.y, q.x - e.x), 330 * area(), 12, o.sd * .75, o, e); else { W.fx.push({ k: 'flash', x: e.x, y: e.y, r: 30, t: .12, T: .12 }); hurtFoe(e, o.sd * .5, 0, 0, sub(o, '#e0c8ff')); } } },
  // Đợt 159: Myth II — 8 vũ khí Myth mới (tổng 20)
  phitieu: { name: 'Star Treatment', s: 'Every 3rd throw fans 5 shadow stars', pow: 'Every third throw unleashes a fan of five piercing shadow stars.', fire({ g, x, y, a, d, op }) {
    if ((g.mn = (g.mn || 0) + 1) % 3) return;
    for (const b of [-.38, -.19, 0, .19, .38]) shot({ id: 'my_phitieu', x, y, vx: Math.cos(a + b) * 620, vy: Math.sin(a + b) * 620, rot: a + b, spin: 24, t: .6, pierce: 3, size: 28, r: 14, dmg: d * .78, o: op, hi: 1 }); } },
  pizza: { name: 'Extra Cheesy', s: 'Hits drop burning cheese pools', pow: 'Every hit drops a bubbling cheese pool that slows and burns monsters.', hit(e, o) {
    afflict(e, 'slow'); if (W.zones.length < 40) W.zones.push({ x: e.x, y: e.y, r: 44 * area(), t: 2.2, tick: .1, dmg: o.sd * .28, fx: 1, w: 'pizza', st: o.st, q: o.q, qv: o.qv }); } },
  riu: { name: 'Axe to Grind', s: 'Giant blazing axe returns to you', pow: 'Throws a giant blazing axe that carves back to you and burns everyone it hits.', shot(s, { o }) {
    s.ret = o; s.size *= 1.3; s.r *= 1.25; }, hit(e, o) { if (!e.dead) afflict(e, 'burn', o.sd * .4); } },
  anvil: { name: 'Ton of Fun', s: 'Drops a golden meteor anvil nearby', pow: 'Every attack also calls down a golden meteor anvil that crushes and stuns.', fire({ o, e, d, op, mine }) {
    const pos = { x: e.x + rnd(-28, 28), y: e.y + rnd(-28, 28) }; keep(pos, 32);
    still({ id: 'my_anvil', x: pos.x, y: pos.y - 360, ty: pos.y, t: .5, size: 84, rot: .3, tick(s, dt) { s.y = Math.min(s.ty, s.y + 760 * dt); }, fin(s) {
      const br = 104 * area(); boom(pos.x, pos.y, br, d * 1.15, { ...op, big: 1, daze: 1 }); if (mine) jolt(5); } }); } },
  phao: { name: 'Bang for Your Buck', s: 'Kills erupt into chain fireworks', pow: 'Every monster it defeats bursts into fireworks that hurt everyone around.', kill(e, o) {
    boom(e.x, e.y, 92 * area(), o.sd * .95, sub(o, '#ff8a3a')); sparks(e.x, e.y, rnd(TAU), 8, '#ffd23f', 320); } },
  cards: { name: 'Wild Card', s: 'Every 3rd hand deals a homing Joker', pow: 'Every third attack deals a giant homing golden Joker that always crits and explodes.', fire({ g, x, y, a, d, op }) {
    if ((g.mn = (g.mn || 0) + 1) % 3) return;
    shot({ id: 'my_cards', x, y, vx: Math.cos(a) * 420, vy: Math.sin(a) * 420, v: 580, home: 1, t: 2.2, spin: 14, size: 46, r: 22, end: 'boom', dmg: d * 1.85, o: { ...op, crit: 1 }, hi: 1 }); } },
  den: { name: 'Wish Fulfilled', s: 'Floating sky lantern zaps foes', pow: 'Releases a drifting sky lantern that zaps nearby monsters with firebolts for 4 seconds.', fire({ e, d, op }) {
    if (W.shots.filter(s => s.id === 'my_den').length >= 4) return;
    let cd = .2;
    still({ id: 'my_den', x: e.x, y: e.y - 24, t: 4, size: 54, tick(s, dt) {
      s.y += Math.sin(W.time * 4 + s.x) * 14 * dt; if ((cd -= dt) > 0) return; cd = .55;
      const t = nearest(s.x, s.y, 200 * area()); if (!t) return;
      bolt(s.x, s.y, t, d * 1.35, op); if (!t.dead) afflict(t, 'burn', d * .8); } }); } },
  voodoo: { name: 'Pin Cushion', s: 'Curse splashes to the whole crowd', pow: 'Every hit sends a pink shockwave from the target, hurting and slowing everyone near it.', hit(e, o) {
    if (e.pinT > W.time) return; e.pinT = W.time + .28; ring(e.x, e.y, 112 * area(), '#ff7ad0', .28);
    for (const q of foesIn(112 * area(), e.x, e.y).slice(0, 5)) if (q !== e) { hurtFoe(q, o.sd * .45, 0, 0, sub(o, '#ff9ad0')); if (!q.dead) afflict(q, 'slow'); } } },
};
const offAng = (a, b) => { const q = (a - b) % TAU; return q > Math.PI ? q - TAU : q < -Math.PI ? q + TAU : q; };
const sub = (o, c) => ({ dot: 1, w: o.w, pal: o.pal, c }); // sát thương phụ: không gọi tật thêm lần nữa
function gunSon(e, o) { // Son of a Gun: đạn đẻ ra đạn, tối đa 6 đời mỗi phát
  if ((o.kin || 0) > 5 || W.over || W.shots.length > 115) return; const q = nearest(e.x, e.y, 420, new Set([e])) || (e.dead ? 0 : e); if (!q) return; const a = q === e ? rnd(TAU) : Math.atan2(q.y - e.y, q.x - e.x), x = e.x + (q === e ? -Math.cos(a) * 110 : 0), y = e.y - (q === e ? Math.sin(a) * 110 : 0);
  W.fx.push({ k: 'muz', x: x + Math.cos(a) * 18, y: y + Math.sin(a) * 18, a, r: 24, t: .08, T: .08 }); if (!quiet('son', .07)) tone(700, 240, .08, 'square', .05); shot({ id: 'dan1', x, y, vx: Math.cos(a) * 760, vy: Math.sin(a) * 760, rot: a, t: .6, dmg: o.sd * .9, size: 24, r: 12, o: { ...o, kin: (o.kin || 0) + 1 }, hi: 1 });
}


/* ---------- Myth Mastery ---------- */
// Cấp III chỉ dùng để đọc bảng sát thương và nhịp đánh. Người chơi thấy dạng Myth cố định.
const MYTH_LV = 3;
const isMythWeapon = w => w?.ra === 3 && Object.hasOwn(MYTHS, w.q);
const canCombineGun = w => !!w && !tuneOnly(w.id) && !isMythWeapon(w);
const weaponRank = w => isMythWeapon(w) ? 'Myth' : 'level ' + w.lv;
const weaponStars = w => isMythWeapon(w) ? '' : stars(w.lv);
// Mỗi món có một mục tiêu và một kiểu đánh thay cho hiệu ứng Myth gốc.
const MYTH_MASTERY = {
  nonla: ['moving', 35, 'Brim Shot', 'fan', .34],
  katana: ['sweep', 8, 'Long Shadow', 'beam', .65],
  bumer: ['sweep', 8, 'Roundabout', 'pulse', .45],
  banhmi: ['kill', 24, 'Bread Spread', 'fan', .38],
  gay: ['sweep', 8, 'Ground Floor', 'pulse', .56],
  lao: ['elite', 20, 'Straight to the Point', 'beam', .8],
  sung: ['kill', 26, 'Crossfire', 'fan', .38],
  no: ['moving', 35, 'Drawn Out', 'beam', .68],
  dep: ['sweep', 8, 'Cold Shoulder', 'snare', .32],
  dan: ['sweep', 8, 'Solo Act', 'beam', .78],
  bua: ['elite', 18, 'Thunder Circle', 'pulse', .62],
  guong: ['sweep', 8, 'Frosted Glass', 'snare', .42],
  phitieu: ['moving', 35, 'Starfall', 'fan', .32],
  pizza: ['kill', 25, 'Deep Dish', 'pulse', .65],
  riu: ['moving', 35, 'Chopping Block', 'beam', .67],
  anvil: ['elite', 18, 'Heavy Foot', 'snare', .55],
  phao: ['kill', 24, 'Fire Lane', 'beam', .72],
  cards: ['elite', 18, 'Full House', 'fan', .42],
  den: ['moving', 35, 'Night Watch', 'snare', .36],
  voodoo: ['kill', 24, 'Close Knit', 'pulse', .52],
};
const MASTERY_GOAL = {
  moving: n => `Land ${n} hits while moving.`,
  sweep: n => `Hit 3 different foes in one attack ${n} times.`,
  elite: n => `Land ${n} hits on champions, elites or bosses.`,
  kill: n => `Defeat ${n} foes with this weapon.`,
};
const MASTERY_STYLE = {
  fan: 'Every second attack fans out 3 piercing shots.',
  beam: 'Every second attack fires a narrow piercing beam.',
  pulse: 'Every second attack releases a shockwave around you.',
  snare: 'Every second attack makes a burst that slows nearby foes.',
};
const mythProgress = id => Math.min(MYTH_MASTERY[id][1], META.st.mythMastery?.[id] || 0);
const mythMastered = id => mythProgress(id) >= MYTH_MASTERY[id][1];
const mythAlt = w => isMythWeapon(w) && w.ms === 1 && mythMastered(w.q);
const activeMyths = () => [...withSubs(W.guns), ...(W.buddy?.guns || [])].filter(mythAlt);
const mythTrials = new WeakMap(); // theo gói đòn, khỏi lưu tham chiếu tới quái
function mythTrial(e, op, kill = false) {
  const id = op.mastery, r = G.run;
  if (!id || !MYTH_MASTERY[id] || op.dot || e.f.prize || e.f.egg || !plainRun(r) || r.vil || gymHeld || mythMastered(id)) return;
  const [goal, need] = MYTH_MASTERY[id];
  if (kill !== (goal === 'kill')) return;
  if (goal === 'moving' && !W.p.moving || goal === 'elite' && !(e.f.champ || e.f.elite || e.f.boss)) return;
  if (goal === 'sweep') {
    let hit = mythTrials.get(op);
    if (!hit) { hit = new Set(); mythTrials.set(op, hit); }
    if (hit.size >= 3) return;
    hit.add(e);
    if (hit.size < 3) return;
  }
  const count = mythProgress(id) + 1;
  (META.st.mythMastery ||= {})[id] = count;
  G.questDirty = true;
  if (count === need) {
    news.push({ ic: 'my_' + id, name: MYTHS[id].name, s: 'Mastery unlocked. Choose its attack in the shop.' });
    saveMeta();
  }
}
function fireMythStyle(c) {
  const { g, e, o, x, y, a, d, rg, op } = c, [, , , kind, mul] = MYTH_MASTERY[g.q];
  g.mythBeat = !g.mythBeat;
  if (g.mythBeat) return;
  const hit = sub(op, '#debaff'), damage = d * mul;
  if (kind === 'fan') {
    for (const b of [a - .28, a, a + .28]) shot({ id: 'my_' + g.q, x, y, vx: Math.cos(b) * 590, vy: Math.sin(b) * 590, t: .52, r: 12, size: 28, pierce: 3, dmg: damage, o: hit, rot: b });
  } else if (kind === 'beam') {
    ray(x, y, a, Math.max(180, rg) * 1.35, 9, damage, hit, undefined, '#d999ff');
  } else if (kind === 'pulse') {
    const r = 122 * area();
    ring(o.x, o.y, r, '#d999ff', .3);
    whirl(o, r, damage, 180, hit);
  } else {
    const r = 85 * area();
    ring(e.x, e.y, r, '#9ad8ff', .3);
    for (const q of foesIn(r, e.x, e.y)) {
      hurtFoe(q, damage, 0, 0, hit);
      if (!q.dead) afflict(q, 'slow');
    }
  }
}
function mythMasteryHTML(id, w) {
  const [goal, need, name, style] = MYTH_MASTERY[id], n = mythProgress(id), on = n >= need;
  return `<section class="myth-mastery"><h3>${w && hostOf(w) ? `${MYTHS[id].name} Mastery` : 'Mastery'} <small>${on ? 'Unlocked' : `${n}/${need}`}</small></h3>
    ${on ? '' : `<p>${MASTERY_GOAL[goal](need)} <small>Standard runs and Endless</small></p>`}
    <p><b>${name}</b> ${MASTERY_STYLE[style]}</p>
    ${w && on && G.phase === 'shop' && $('pause').hidden && arms(G.run).includes(w) ? `<div class="row"><button data-myth-mode="${armKey(w)}:0" aria-pressed="${!mythAlt(w)}">Original</button><button data-myth-mode="${armKey(w)}:1" aria-pressed="${mythAlt(w)}">${name}</button></div>` : ''}</section>`;
}
function pickMythStyle(key) {
  if (G.phase !== 'shop' || !$('pause').hidden) return;
  const [at, style] = key.split(':'), w = armAt(at);
  if (!isMythWeapon(w) || !mythMastered(w.q) || (style !== '0' && style !== '1')) return;
  w.ms = +style;
  drawShop();
  openInfo('g:' + parseInt(at, 10));
  $('info').querySelector(`[data-myth-mode="${key}"]`)?.focus({ preventScroll: true });
}

/* ---------- đọc độ hiếm của một món ---------- */
const mythic = w => w.ra === 3 && w.q === w.id, gunName = w => wildPic(w) ? WILD_SECRET[wildSecret(w)][2] : mythic(w) ? MYTHS[w.q].name : WEAPONS[w.id].name, gunPic = w => w.lv === 5 && tuneOnly(w.id) ? w.id + '_v' : wildPic(w) || (mythic(w) ? 'my_' + w.id : w.id);
const quirkV = w => QUIRKS[w.q]?.v[Math.min(w.ra, 2) - 1], quirkOf = w => !w.ra ? null : w.ra > 2 ? { name: MYTHS[w.q].name, ic: 'my_' + w.q, s: MYTHS[w.q].pow } : { name: QUIRKS[w.q].name, ic: QUIRKS[w.q].ic, s: QUIRKS[w.q].s(quirkV(w)) };
const goodRa = w => { const ok = w && [1, 2, 3].includes(w.ra) && Object.hasOwn(w.ra > 2 ? MYTHS : QUIRKS, w.q || ''); if (w && !ok) { delete w.ra; delete w.q; } if (isMythWeapon(w)) { w.lv = MYTH_LV; if (w.ms !== 1) delete w.ms; } else if (w) delete w.ms; return w; };
const gunCopy = w => ({ ...(w.joins && {joins:w.joins}), ...(w.soul && {soul:{...w.soul}}), ...(w.chain && {chain:w.chain.slice()}), ...(w.mut && {mut:w.mut.slice()}), id: w.id, lv: isMythWeapon(w) ? MYTH_LV : w.lv, ...(isMythWeapon(w) && w.ms === 1 ? { ms: 1 } : {}), ...(w.ra && { ra: w.ra, q: w.q }), ...(w.tp && { tp: gunCopy(w.tp) }) });
function takeRare(to, from) { if (from?.ra > (to.ra || 0)) { to.ra = from.ra; to.q = from.q; } } // giữ bên hiếm hơn; bằng nhau thì giữ tật của món đang nâng
function goodRares(r) { // ván lưu: độ hiếm lạ thì bỏ
  for (const w of [...r.weapons, ...r.offers, ...(r.sold || []), r.heir, ...(r.buddy?.g || []), ...(r.haunt?.guns || [])]) if (w && !w.gear) { goodRa(w); goodTape(w); checkWild(w); if(w.tp) checkWild(w.tp); } if (r.tape !== undefined && !(Number.isInteger(r.tape) && r.tape > 0 && r.tape < 10)) delete r.tape;
  for (const o of r.offers) if (o.gear && ![1, 2, 3].includes(o.ra)) delete o.ra; if (r.gearR) { const g = {}; for (const k of GEAR_SLOTS) if (r.gear?.[k] && [1, 2, 3].includes(r.gearR[k])) g[k] = r.gearR[k]; r.gearR = g; }
}
/* ---------- bốc độ hiếm cho một món trong shop ---------- */
const RARE_AT = w => { const n = Math.min(w, 12); return [w < 4 ? 0 : .004 + .0025 * (n - 3), w < 2 ? 0 : .015 + .011 * (n - 1), .1 + .025 * n]; }; // [Myth, Legend, Tale] ở wave thứ w
function rollRare(run) { const [m, l, t] = RARE_AT(run.wave), k = 1 + stats(run).luck * .3, z = Math.random() / k; return z < m ? 3 : z < m + l ? 2 : z < m + l + t ? 1 : 0; }
function rareGun(run, o, pool) { // Myth đổi sang một mẫu có sẵn, đôi lúc ưu tiên vũ khí đang cầm
  const ra = rollRare(run); if (!ra) return o; if (ra === 3) { const L = Object.keys(MYTHS).filter(k => !run.weapons.some(w => w.q === k)), mine = L.filter(k => run.weapons.some(w => w.id === k)); if (!L.length) return o; o.q = o.id = pick(mine.length && Math.random() < .5 ? mine : L); o.lv = MYTH_LV; } else o.q = pick(Object.keys(QUIRKS)); o.ra = ra; return o;
}

/* ---------- trong trận ---------- */
const quirkRg = g => g.q === 'wide' ? 1 + quirkV(g) : 1;
const quirkAs = g => g.q === 'heavy' ? -.25 : g.q === 'run' && W.p.moving ? quirkV(g) : 0;
function quirkMul(g) { // nhân sát thương của cả vũ khí
  const v = quirkV(g); if (!v) return 1; if (g.q === 'heavy') return 1 + v; if (g.q === 'bank') return 1 + Math.min(v, Math.floor(G.run.cash + (W.gold || 0)) / 200);
  if (g.q !== 'odd') return 1; const S1 = setsOf(g.id); let n = 0; for (const o of arms(G.run)) if (setsOf(o.id).some(q => S1.includes(q))) n++; return n < 2 ? 1 + v : 1;
}
function quirkFire(g, op, d) { op.q = g.q; op.qv = quirkV(g); op.sd = d; if (g.q === 'twin') { if (g.tw) g.tw = 0; else if (Math.random() < op.qv) { g.tw = 1; g.t = .1; } } }
const quirkUp = (e, o) => o.q === 'first' ? e.hp >= e.hp0 * .995 ? 1 + o.qv : 1 : o.q === 'boss' ? e.f.boss || e.f.champ || e.f.elite ? 1 + o.qv : 1 : 1; // nhân theo từng con quái
function quirkHit(e, o, d) { // đòn vừa trúng; d là sát thương trước khi nhân chí mạng
  const q = o.q; if (q === 'hop') { const L = foesIn(200, e.x, e.y).filter(z => z !== e).slice(0, o.qv); for (const z of L) { if (W.fx.length < 220) W.fx.push({ k: 'line', x: e.x, y: e.y - 6, vx: (z.x - e.x) * 6, vy: (z.y - e.y) * 6, t: .15, T: .15, c: '#ffffff' }); hurtFoe(z, d * .3, 0, 0, sub(o, '#cfe8ff')); } }
  else if (q === 'last') { if (e.hp > 0 && e.hp < e.hp0 * o.qv && !e.f.boss && !e.f.champ && !e.f.elite && !(e.guard > 0)) { say(e.x, e.y - 34, 'The end', '#e8e4f0'); hurtFoe(e, e.hp + 1, 0, 0, sub(o, '#e8e4f0')); } }
  else if (q === 'chill') { if ((W.chillN = (W.chillN || 0) + 1) % o.qv) return; if (e.f.boss) return afflict(e, 'shock'); e.ice = Math.max(e.ice, e.f.champ ? .4 : 1); e.star = 0; puff(e.x, e.y, '#c8f0ff', 5); }
  else if (!o.mv) MYTHS[q]?.hit?.(e, o, d);
}
function quirkKill(e, o) {
  if (W.over) return; if (o.q === 'pop') { const r = 76 * area(); ring(e.x, e.y, r, '#ffd23f', .26); puff(e.x, e.y, '#ffe9b0', 5); W.fx.push({ k: 'flash', x: e.x, y: e.y, r: r * .5, t: .09, T: .09 }); if (!quiet('qpop', .07)) noise(620, 160, .16, .22, .9); for (const z of foesIn(r, e.x, e.y)) if (z !== e) hurtFoe(z, o.sd * o.qv, 0, 0, sub(o, '#ffe15a')); }
  else if (!o.mv) MYTHS[o.q]?.kill?.(e, o);
}

/* ---------- giao diện: khung màu và vài chấm nhỏ; chữ chỉ hiện khi chạm vào ---------- */
const rarCls = w => w.ra ? ' rar' + w.ra : '', rarPips = w => w.ra ? `<span class="rp" role="img" aria-label="${RAR[w.ra].name}" title="${RAR[w.ra].name}">${'<i></i>'.repeat(w.ra)}</span>` : '';
const rarTag = ra => ra ? `<span class="rtag rar${ra}">${RAR[ra].name}</span>` : '';
const gunFace = g => img(luckyGunPic(g), 100) + stkBadge(g) + rarPips(g) + weaponStars(g) + sideFace(g);
const quirkLine = o => mythic(o) ? `<p>${MYTHS[o.q].s}</p>` : `<p class="qk">${ic(quirkOf(o).ic)}<span>${quirkOf(o).name}</span></p>`;
const quirkNote = w => { const q = quirkOf(w); return q ? `<p class="ultp rar${w.ra}">${img(q.ic, 100)}<span><b>${isMythWeapon(w) ? 'Original' : q.name}<em>${RAR[w.ra].name}</em></b>${q.s}</span></p>` : ''; };
const keepsQuirk = (a, b) => { const w = (b.ra || 0) > (a.ra || 0) ? b : a; return a.ra && b.ra ? `<span class="kq" title="Keeps ${quirkOf(w).name}">${ic(quirkOf(w).ic, 'Keeps ' + quirkOf(w).name)}</span>` : ''; }; // hai món đều hiếm: báo trước tật nào ở lại

const mythsSeen = () => Object.keys(MYTHS).filter(k => META.st.wr?.[k] > 2 || META.st.myth?.[k]);
const mythInfo = k => { const q = MYTHS[k]; return mythsSeen().includes(k) ? `${img('my_' + k, 130)}<h2>${q.name}</h2><div class="chips">${rarTag(3)}${chip(k, WEAPONS[k].name)}</div><p>${q.pow}</p>${mythMasteryHTML(k)}` : `<span class="tl dark big">${img('my_' + k, 130)}</span><h2>???</h2><p>A fixed ${rarTag(3)} form of ${WEAPONS[k].name} with its own Mastery. Appears from wave 5.</p>`; };

/* ---------- hình ---------- */
const redye = (id, m) => ART[id].map(([c, d, w, s]) => s ? [c, d, w, m[s] || s] : w === undefined ? [m[c] || c, d] : [m[c] || c, d, w]); // cùng dáng, đổi màu
const tiara = (x, y, k) => [['#ffd23f', `M${x - 14 * k} ${y}L${x - 18 * k} ${y - 21 * k}L${x - 7 * k} ${y - 11 * k}L${x} ${y - 25 * k}L${x + 7 * k} ${y - 11 * k}L${x + 18 * k} ${y - 21 * k}L${x + 14 * k} ${y}Z`, 5], ['#e8352b', el(x, y - 6 * k, 3.4 * k, 3 * k), 0]];
Object.assign(ART, {
  my_nonla: [['#ffffff', 'M-24 2Q-52 2 -54 -30Q-40 -28 -34 -18Q-36 -32 -28 -38Q-16 -24 -14 -6Z', 5], ['#ffffff', 'M24 2Q52 2 54 -30Q40 -28 34 -18Q36 -32 28 -38Q16 -24 14 -6Z', 5], [N, 'M-46 -22Q-36 -10 -24 -6M46 -22Q36 -10 24 -6', 3, '#a8c8f0'], ...redye('nonla', { '#ead9a0': '#ffd23f', '#cdb56e': '#e09a20', '#b2964b': '#a8501a', '#c8281e': '#e8352b' }), ['#e8352b', el(0, 2, 6, 5), 3]],
  my_katana: [['#d45cff', 'M-10 -14H28Q44 -14 52 -26Q50 -2 30 -2H-10Z', 0], ...redye('katana', { '#eef3f4': '#3a2458', '#a9b8bd': '#e88aff', '#f2b33d': '#e8ecf8', '#c8281e': '#231433', '#fff3da': '#d45cff' }), ['#ffffff', 'M42 -9L52 -16L49 -3Z', 0]],
  my_bumer: [[N, 'M-6 44A46 46 0 0 0 44 2', 12, INK], [N, 'M-6 44A46 46 0 0 0 44 2', 6, '#ffd23f'], ['#ffd23f', 'M44 -14L56 8H32Z', 4], ...redye('bumer', { '#c8763a': '#1a8a7a', '#f0b070': '#7af0d0', '#fff3da': '#ffd23f', '#e5391f': '#ffffff' }), ['#e8352b', el(-26, -26, 3), 0]],
  my_banhmi: [...redye('banhmi', { '#d98b34': '#f5b030', '#b86a1e': '#d8781e', '#ffe0a0': '#fff6d0', '#5b9a4f': '#e8352b' }), [N, 'M-30 9L-26 6M-14 9L-10 6M2 9L6 6M18 9L22 6', 3, '#ffb0a0'], ...tiara(0, -16, 1.15)],
  my_gay: [...redye('gay', { '#c8281e': '#ffd23f', '#8f1812': '#d8901e', '#f2b33d': '#1fa87a' }), [N, 'M-24 -6V6M-12 -6V6M0 -6V6M12 -6V6M24 -6V6', 3.5, '#e8352b'], ['#fff6c8', 'M-30 -5H30V-3H-30Z', 0]],
  my_lao: [...redye('lao', { '#8b5a2e': '#f4f0e4', '#e9dcc0': '#3f8fe6', '#c9d4da': '#9ae8ff', '#8fa0a8': '#2a6ab8' }), ['#ffffff', 'M-50 0Q-64 -14 -54 -22Q-46 -16 -44 -4ZM-50 0Q-64 14 -54 22Q-46 16 -44 4Z', 4]],
  my_sung: [...redye('sung', { '#8b5a2e': '#f4ead0', '#aab4ba': '#ffc83d', '#7f8a91': '#d08a1a', '#c5ced3': '#ffe9a0' }), ['#e8352b', el(-22, 16, 5, 5), 3], ['#9aa8b4', 'M8 -20V-34H40V-26H24L22 -20Z', 4], ['#8b5a2e', 'M8 -34L2 -18H12L16 -30Z', 3.5]],
  my_no: [...redye('no', { '#f2b33d': '#ffc83d', '#8b5a2e': '#1f7a56', '#e9dcc0': '#ffe15a', '#b9c4c9': '#ffffff' }), ['#2fa86a', el(-2, 0, 21, 18), 5], ['#8fe89a', 'M-2 -11L9 -5V6L-2 12L-13 6V-5Z', 3, '#14583a'], [N, 'M-2 -18V-11M9 -5L17 -9M9 6L17 10M-2 12V18M-13 6L-21 10M-13 -5L-21 -9', 3, '#14583a']],
  my_dep: [...redye('dep', { '#2f7fd0': '#b81c1c', '#8fd0ff': '#ff6a4a', '#fff': '#ffe15a' }), ['#ffffff', 'M-26 -54L-18 -44L-6 -50L-9 -37L4 -32L-9 -26L-6 -13L-18 -20L-28 -9L-31 -22L-45 -21L-36 -32L-45 -43L-31 -42Z', 5], ['#e8352b', 'M-27 -44H-15L-18 -29H-24ZM-25 -26H-17V-19H-25Z', 0]],
  my_dan: [...redye('dan', { '#8b5a2e': '#d8901e', '#c98a4f': '#566078', '#a86a30': '#363e54', '#5b3018': '#14161e', '#fff3da': '#ffd23f' }), [N, 'M-20 -23A25 23 0 0 1 -20 27', 5, '#ffc83d'], [N, 'M-36 -18Q-46 -30 -40 -38', 4, '#e8dcc0'], ['#ffe15a', 'M-40 -52L-36 -42L-26 -40L-35 -35L-36 -25L-42 -33L-52 -32L-46 -40L-50 -49Z', 4], ['#ff7a3a', el(-40, -39, 4), 0]],
  my_bua: [...redye('bua', { '#7a4a22': '#c8a040', '#e9ae7d': '#5a3a10', '#aab7c4': '#4a6ae0', '#7d8a99': '#2c3a9a', '#ffe15a': '#4a6ae0' }), ['#4a6ae0', 'M5 -24H33L38 -18V4H4V-18Z', 0], ['#ffd23f', 'M0 -20L4 -28H34L42 -20V-14H0Z', 4], ['#ffffff', 'M6 -8L19 0V8H6ZM37 -8L24 0V8H37Z', 3.5], [INK, 'M12 1H17V7H12ZM26 1H31V7H26Z', 0], [N, 'M13 20Q21 13 30 20', 4]],
  my_guong: [...redye('guong', { '#f2b33d': '#e8ecf8', '#bfe9ec': '#a070f0', '#ffe15a': '#a070f0' }), ['#c8a8ff', el(8, 0, 17), 0], ['#ffffff', 'M-8 -6Q-4 -18 8 -18Q-1 -10 -2 2Z', 0], [N, 'M8 0V-13M8 0L17 6', 4.5], ['#e8352b', el(8, 0, 3.6), 0]],
  my_ten: redye('ten', { '#f2b33d': '#ffd23f', '#eef3f4': '#2fd88a', '#c8281e': '#1f8a5a' }),
  my_note: redye('nota', { '#ffd23f': '#ff8a3a', '#fff6c8': '#ffe9b0' }),
  my_pillar: [['#ffe9b0', el(0, 47, 34, 6), 0], ['#ffc83d', rr(-17, -46, 34, 88, 2), 5], ['#fff0a0', 'M-13 -42H-6V38H-13Z', 0], ['#d8901e', 'M8 -42H14V38H8Z', 0], ['#1fa87a', rr(-23, -52, 46, 13, 3), 5], ['#1fa87a', rr(-23, 36, 46, 13, 3), 5], ['#e8352b', 'M-17 28Q-2 34 17 18V8Q-2 24 -17 18ZM-17 2Q-2 8 17 -8V-18Q-2 -2 -17 -8ZM-17 -24Q-2 -20 17 -34V-39H8Q-4 -30 -17 -34Z', 0]],
  my_whale: [['#e8f4ff', 'M-52 -30Q-40 -28 -36 -14Q-20 -34 14 -32Q50 -28 52 2Q52 26 18 28Q-18 30 -34 6Q-44 10 -54 2Q-44 -4 -44 -10Q-54 -14 -52 -30Z', 4], ['#b8d0ec', 'M52 4Q50 26 18 28Q-16 30 -32 8Q-10 20 20 16Q42 14 52 4Z', 0], ['#ffffff', 'M-16 -22Q8 -32 30 -24Q8 -22 -10 -12Z', 0], [INK, el(32, -4, 3.4, 4), 0], [N, 'M26 -13L38 -10', 3.5], [N, 'M50 8Q38 14 26 8', 3], ['#b8d0ec', 'M4 14Q0 34 -14 36Q-12 22 -8 14Z', 3.5], [N, 'M16 -33Q14 -44 4 -46M16 -33Q18 -46 28 -46', 4.5, '#8fd8ff']],
  my_phitieu: [...redye('phitieu', { '#aab7c4': '#5a3a9a', '#eef3f4': '#d48aff', '#5d6b78': '#24143a' }), ['#ffd23f', el(0, 0, 9), 4]],
  my_pizza: [...redye('pizza', { '#f2b33d': '#ffe15a', '#d88a28': '#ff9a2e', '#c8281e': '#ff4a2e' }), ['#fff6c8', 'M-22 18Q-10 38 6 24Q20 40 28 16', 5]],
  my_riu: [...redye('riu', { '#aab7c4': '#ff7a2e', '#eef3f4': '#ffe88a', '#8b5a2e': '#3a2458' }), ['#ff4a1a', 'M14 -38Q34 -48 42 -26Q26 -24 14 -38Z', 4]],
  my_anvil: [...redye('anvil', { '#4a5066': '#d89a28', '#8a92ac': '#ffe88a', '#6a7088': '#b87618' }), ...tiara(0, -24, .95)],
  my_phao: [...redye('phao', { '#c8281e': '#7a2ad0', '#f2b33d': '#ffd23f', '#5b9a4f': '#ff8a2e' }), ['#ffe88a', star(6, 16, 7, 16, -28), 3]],
  my_cards: [...redye('cards', { '#fff8ea': '#ffe88a', '#e8313a': '#7a2ad0' }), ['#ffd23f', star(5, 16, 7, 12, 4), 4]],
  my_den: [...redye('den', { '#e5391f': '#ff9a2e', '#f2b33d': '#fff3a0', '#c8281e': '#d84a1a' }), ['#9fd8ff', el(0, -4, 10), 4]],
  my_voodoo: [...redye('voodoo', { '#c89a5a': '#8a5ad0', '#d8b070': '#b88af0', '#e8313a': '#ff6ab8' }), ['#ffd23f', el(-34, -18, 7), 4], ['#8ff0ff', el(34, -18, 7), 4]],
});
for (const k in MYTHS) if (TILT.has(k)) TILT.add('my_' + k);
Object.assign(ART, { // tật: hình trắng đen trên nền màu, nhìn cỡ 20 điểm vẫn ra
  q_hop: [['#ffffff', 'M-46 -30Q-46 -40 -36 -40H14Q24 -40 24 -30V-6Q24 4 14 4H-14L-30 20V4H-36Q-46 4 -46 -6Z', 6], ['#8fc8ff', 'M-6 12Q-6 4 4 4H36Q46 4 46 12V28Q46 36 38 36V46L26 36H4Q-6 36 -6 28Z', 6], [INK, el(-28, -18, 4.5), 0], [INK, el(-11, -18, 4.5), 0], [INK, el(6, -18, 4.5), 0]],
  q_pop: [['#ff7a2e', spikes(9, 48, 27), 6], ['#ffe15a', spikes(9, 30, 17), 0], ['#ffffff', el(0, 0, 9), 0]],
  q_first: [['#ff8aa8', 'M0 42C-60 4 -40 -42 0 -18C40 -42 60 4 0 42Z', 6], ['#ffd8e4', 'M-28 -8C-28 -20 -16 -22 -10 -16C-18 -14 -22 -10 -24 0Z', 0], [INK, 'M-4 24V-2L-14 4V-8L0 -16H8V24Z', 0]],
  q_last: [['#e8e4f0', 'M-30 -4C-34 -44 34 -44 30 -4C30 6 22 10 20 14V26H-20V14C-22 10 -30 6 -30 -4Z', 6], [INK, el(-12, -6, 7, 8), 0], [INK, el(12, -6, 7, 8), 0], [INK, 'M0 4L5 13H-5Z', 0], ['#e8352b', 'M-40 34H40V44H-40Z', 5]],
  q_wide: [['#7ae0b0', 'M-50 0L-26 -22V-9H26V-22L50 0L26 22V9H-26V22Z', 6], ['#ffffff', 'M-26 -5H26V0H-26Z', 0]],
  q_twin: [['#ffc83d', 'M-44 -30H4V-44L36 -16L4 12V-2H-44Z', 6], ['#ff8a4a', 'M-28 12H12V0L44 24L12 48V36H-28Z', 6]],
  q_odd: [['#6a7486', el(-24, -20, 14), 5], ['#6a7486', el(24, -20, 14), 5], ['#6a7486', el(-24, 22, 14), 5], ['#ffd23f', 'M24 4L42 22L24 40L6 22Z', 5]],
  q_heavy: [['#9a7af0', rr(-34, -40, 24, 80, 4), 6], ['#9a7af0', rr(10, -40, 24, 80, 4), 6], ['#d8c8ff', 'M-30 -34H-22V32H-30ZM14 -34H22V32H14Z', 0]],
  q_run: [[N, 'M-50 -18H-26M-54 2H-30M-48 22H-28', 6, '#ffffff'], ['#5fd0ff', 'M-16 -34H12V-6Q42 -2 44 18V30H-20Z', 6], ['#ffffff', 'M-20 24H44V34H-20Z', 5]],
  q_chill: [[N, 'M0 -46V46M-40 -23L40 23M40 -23L-40 23', 17, INK], [N, 'M0 -46V46M-40 -23L40 23M40 -23L-40 23', 8, '#a8ecff'], [N, 'M-12 -40L0 -28L12 -40M-12 40L0 28L12 40', 6, '#a8ecff'], ['#ffffff', el(0, 0, 9), 0]],
  q_bank: [['#2fd8a0', 'M-26 -34H26L44 -12L0 40L-44 -12Z', 6], ['#a8ffe0', 'M-20 -28H4L-8 -12H-34Z', 0], [N, 'M-44 -12H44M-14 -12L0 40L14 -12', 3.5, '#147a5a']],
  q_boss: [['#ffd23f', 'M-38 30L-46 -26L-20 -4L0 -42L20 -4L46 -26L38 30Z', 6], ['#e8352b', el(0, 12, 8), 4], [N, 'M-48 44L48 -44', 13, INK], [N, 'M-48 44L48 -44', 6, '#e8352b']],
});

// Đợt 147. Ô thứ bảy độc lập với túi đồ. Chỉ cộng số ngọc đã kiếm, trừ giá từng món đã sở hữu.
const FORBIDDEN = [
 ['Loan Sword',15,'Flies through foes. At III, lend it back for 20s to wake the turtle.','M-42 12L-20 -10L-8 -3L24 -36L46 -38L40 -17L4 12L12 24L2 31L-13 16L-34 35Z'],
 ['Arrowgant',18,'One restless arrow seeks a new target after each strike.','M-44 25L12 -18L-1 -28L45 -37L31 7L22 -6L-33 39Z'],
 ['Event Horizon',25,'Swallows nearby bullets and bursts around a foe.','M-42 0A42 42 0 1 0 42 0A42 42 0 1 0 -42 0'],
 ['Loaded Dice',20,'Roll for fire, frost, shock, venom, stun or triple damage.','M-38 -28L8 -42L40 -19V29L-9 43L-38 19Z'],
 ['Better Late Than Dead',30,'Repeats part of the last two seconds of damage.','M-33 -42H33L27 -22L8 0L27 22L33 42H-33L-27 22L-8 0L-27 -22Z'],
 ['Mirror Errors',22,'Reflects a hostile shot. Fires a glass shard if none is near.','M-10 44V18Q-46 10 -30 -27Q0 -58 30 -27Q46 10 10 18V44Z'],
 ['Dead Letter',25,'Marks nearby targets. Every third pulse executes weak foes.','M-44 -34L0 -24L44 -34V33L0 43L-44 33Z'],
 ['Royal Flush',35,'Collect five cards from kills. A pair, flush or straight powers the blast.','M-42 -24L0 -41L12 -14L38 -9L26 43L-15 36L-26 23Z']
];
ART.bazkeeper=[
  ['#492364','M-41 39V15L-26 3L-32 -16L-16 -37L14 -43L32 -17L26 4L41 15V39Z',6],
  ['#ab68d4','M-32 -16L-16 -37L14 -43L0 -28L-26 -4Z',0],
  ['#201632','M-23 -10L0 -23L23 -10V8L0 19L-23 8Z',3],
  ['#75ffef','M-15 -8H-7V3H-15ZM7 -8H15V3H7Z',0],
  ['#ffc046','M-28 9L0 23L28 9V17L0 32L-28 17Z',0],['#ab78fe',el(0,27,8),4]
];
ART.blackpearl=[['#7c49c9',el(0,0,41),6],['#201633',el(1,-3,32),0],['#9ae7ee',el(-10,-15,9),0],['#ebc6ff','M14 0L19 13L32 18L19 23L14 36L9 23L-4 18L9 13Z',0]];
FORBIDDEN.forEach((q,i)=>{
  for(const alt of [0,1]) ART['forbid'+i+alt]=[[alt?'#ffc75a':'#bd83ff',q[3],6],
    ['#44206a',i===2?el(0,0,26):'M-11 -4L0 -17L11 -4L0 9Z',3],['#aafffb',el(0,-4,5),0],
    ['#fff5cc', ['M10 -9L29 -28','M-30 18L-15 7','M-48 15L48 -15','M-23 -14H-16V-7H-23ZM17 8H24V15H17Z','M-18 30L0 10L18 30Z','M-20 -11L-6 -26','M-34 -13L-17 -8M17 -8L34 -13','M12 12L20 5L26 14L18 22Z'][i],4,'#fff5cc']];
});
const blackOwn=i=>!!META.st.bazaar?.[i], blackRank=i=>META.st['awaken'+i]||0;
const pearls=()=>Math.max(0,(META.st.pearls||0)+datedQuestTotal(META.st,'pearl')-FORBIDDEN.reduce((s,q,i)=>s+(blackOwn(i)?q[1]:0),0));
const PEARL_SOURCES = 'Danger 3 / 4 / 5 wins +1 / 2 / 3 · Boss Rush +4 · Daily first win +1 · Every fifth Endless wave +1 · Weekly quest +1';
function pearlPay(r,win=false,daily=0) {
  if (r.gym||isTale(r)||isTour(r)||r.vil) return;
  const key='p'+r.wave;
  if(r.pearlPaid===key)return;
  const n=r.endless?(r.wave-LAST)%5===0?1:0:!win?0:r.daily?+!!daily:r.rush?4:Math.max(0,r.danger-2);
  if(n){r.pearlPaid=key;tally('pearls',n);saveMeta();news.push({ic:'blackpearl',name:'Black Bazaar',s:'+'+n+' Black Pearl'+(n>1?'s':'')});}
}
function blackTrade(i,act) {
  if($('start').hidden||!FORBIDDEN[i])return;
  if(act==='buy'&&!blackOwn(i)&&pearls()>=FORBIDDEN[i][1]){flag('bazaar',i);saveMeta();}
  if(!blackOwn(i))return;
  if(act==='gold'&&blackRank(i)<3)return;
  store.set({blackPick:act==='off'?-1:i,blackGold:act==='gold'}); S.buy();openInfo('baz:'+i);
}
const blackIcon=q=>'forbid'+q.i+(q.gold?1:0);
function bazaarHTML(i) {
  const pick=store.get(),q=FORBIDDEN[i],own=blackOwn(i),eq=pick.blackPick===i,rank=blackRank(i);
  const btn=(a,s,dis=false)=>`<button data-trade="${i}" data-order="${a}" ${dis?'disabled':''}>${s}</button>`;
  return `<div class="blackShop"><h2>${img("bazkeeper",80)}Black Bazaar</h2><b>${ic('blackpearl')} ${pearls()} Black Pearls</b>
  <div class="blackGrid">${FORBIDDEN.map(([name,c],j)=>`<button class="${j===i?'gold':''}" data-info="baz:${j}" aria-label="${name}">${img('forbid'+j+(pick.blackPick===j&&pick.blackGold?1:0),80)}<small>${pick.blackPick===j?'On':blackOwn(j)?'Owned':c}</small></button>`).join('')}</div>
  <h3>${q[0]}</h3><p>${q[2]}</p><p>Slot 7 · Standard & Endless · Resets to I each run</p>
  <div class="row">${!own?btn('buy','Buy & equip · '+q[1],pearls()<q[1]):(eq?btn('off','Remove'):'')+(!eq||pick.blackGold?btn('base','Equip'):'')+(rank>=3&&(!eq||!pick.blackGold)?btn('gold','Gilded'):'')}</div>
  <p>Mastery · ${Math.min(rank,3)}/3 awakenings to IV<br>Gilded swaps the first quest for 40 kills and adds a fire blast.</p>
  <details><summary>Earn pearls</summary>${PEARL_SOURCES}</details></div>`;
}
function packBlack(r) {
  const {blackPick:i,blackGold}=store.get();
  if(plainRun(r)&&Number.isInteger(i)&&FORBIDDEN[i]&&blackOwn(i))
    r.black={i,gold:+!!(blackGold&&blackRank(i)>=3),lv:1,n:0,t:0,bank:0,beat:0,hand:[],mask:0};
}
function checkBlack(r){
  const q=r.black;
  if(q&&typeof q==='object'){
    checkSpirit(q);
    if(q.lv!==4)delete q.soul;
    if(!(Number.isInteger(q.face)&&q.face>=1&&q.face<=6))delete q.face;
    if(q.ax==null||q.ay==null||q.angle==null){delete q.ax;delete q.ay;delete q.angle;}
    if(q.lv!==4||typeof q.fed!=='string'||!Object.hasOwn(WEAPONS,q.fed))delete q.fed;
    if(!Number.isSafeInteger(q.echo))q.echo=0;
  }
  if(!q||!plainRun(r)||![q.ax,q.ay,q.angle].every(v=>v===undefined||Number.isFinite(v))||!Number.isInteger(q.i)||!FORBIDDEN[q.i]||![1,2,3,4].includes(q.lv)||![0,1].includes(q.gold)||
    ![q.t,q.bank,q.beat,q.mask,q.n].every(v=>Number.isFinite(v)&&v>=0)||!Array.isArray(q.hand)||q.hand.length>5||!q.hand.every(v=>Number.isInteger(v)&&v>=0&&v<52)) delete r.black;
}
function blackTask(q){
  if(q.lv===4)return ['awake',0,'Fully awake'];
  const first=[['blade',18,'Strike foes with the sword'],['strike',35,'Land arrow hits'],['eat',3,'Swallow shots'],['faces',6,'Roll every face'],['bank',800,'Record damage'],['reflect',2,'Reflect shots'],['mark',24,'Write names'],['hand',5,'Play hands']];
  if(q.lv===1)return q.gold?['all',40,'Slay foes']:first[q.i];
  if(q.lv===2)return q.i===3?['safe',3,'Roll without taking a hit']:['elite',1,'Defeat an elite'];
  return !q.i?['wait',20,'Survive without the sword (s)']:q.i===3?['six',1,'Defeat an elite on six']:['kill',12,'Slay with this weapon'];
}
function blackProgress(q,event,n=1) {
  if(q.lv===4)return;
  const [kind,need]=blackTask(q); if(event!==kind)return;
  q.n+=n;if(q.n<need)return;
  q.lv++; q.n=0;
  if(q.lv===4){q.soul=newSpirit(spiritKind[q.i]);tally('awaken'+q.i);saveMeta();}
  ring(W.p.x,W.p.y,100,'#d697ff',.45);say(W.p.x,W.p.y-45,'Awakened '+q.lv,'#ffd977',1);
}
function blackKill(q,e,o) {
  if(q.i===6&&q.fed==='phao'&&o.black&&!o.letter)boom(e.x,e.y,84,17*W.s.dmg,{black:1,dot:1,letter:1});
  const event=blackTask(q)[0];
  if(event==='all'||(event==='kill'&&o.black)||((e.f.champ||e.f.boss)&&(event==='elite'||event==='six'&&q.face===6)))blackProgress(q,event);
  if(q.i===7&&q.hand.length<5)q.hand.push(Math.floor(rnd(52)));
}
const blackTile=r=>r.black?`<button class="it blackSlot" data-info="forbidden:" aria-label="Forbidden weapon">${img(blackIcon(r.black),90)}<b>${r.black.lv}</b></button>`:'';
function blackInfo(q){
  const [,need,goal]=blackTask(q);
  return `${img(blackIcon(q),110)}<h2>${FORBIDDEN[q.i][0]}</h2><p>Forbidden · ${['I','II','III','IV'][q.lv-1]}</p><p>${FORBIDDEN[q.i][2]}</p>${note('i_up',goal,need?Math.floor(q.n)+' / '+need:'')}${spiritNote(q)}${blackFusion(q)}`;
}
function blackDraw(q) {
  const p=W.p, flying=q.i===1&&q.ax!=null;
  if(!q.i&&q.lv>=3)put("pet_shell",40,p.x-45,p.y-25);
  if(q.i||q.lv!==3)put(blackIcon(q),28+q.lv*4,flying?q.ax:p.x,flying?q.ay:p.y-67,{rot:flying?q.angle:0});
  if(q.soul?.bond===3)put('blackpearl',18,p.x+23,p.y-68);
  const n=blackTask(q)[1];
  if(n){cx.fillStyle='#231632';cx.fillRect(p.x-18,p.y-46,36,4);cx.fillStyle='#e5aaff';cx.fillRect(p.x-18,p.y-46,36*q.n/n,4);}
}
function blackStep(q,dt) {
  const p=W.p, id=blackIcon(q), o={black:1,dot:1,c:'#deb3ff'}; let d=(4+3*q.lv)*W.s.dmg;
  if(!q.i&&q.lv===3)return blackProgress(q,'wait',dt);
  if(q.soul?.heat>0)q.soul.heat=Math.max(0,q.soul.heat-dt);
  q.t=Math.max(0,q.t-dt*(q.soul?.heat>0?1.18:1));
  if(q.t&&q.i!==1)return;
  const e=nearest(p.x,p.y,550);if(!e)return;
  if(!q.t&&q.soul&&q.i!==1){o.spirit=q.soul;o.spare=q.soul.pair==='0,7'?q.soul.shot%2===0:q.soul.i===7;d*=spiritPulse(q.soul,e,d,"black");}
  if(q.i===1){
    q.ax??=p.x;q.ay??=p.y;
    const target=nearest(q.ax,q.ay,850)||e;
    q.angle=Math.atan2(target.y-q.ay,target.x-q.ax);
    if(hyp(target.x-q.ax,target.y-q.ay)>target.r+9){q.ax+=Math.cos(q.angle)*dt*530;q.ay+=Math.sin(q.angle)*dt*530;return;}
    if(q.t)return; q.t=.55;if(q.soul){o.spirit=q.soul;d*=spiritPulse(q.soul,target,d,"black");}hurtFoe(target,d,0,0,o);blackProgress(q,'strike');q.angle+=Math.PI*.65;
    q.ax=target.x+Math.cos(q.angle)*65;q.ay=target.y+Math.sin(q.angle)*65;
  }else{
    q.t=[1,.55,1.6,1,2,1,1.2,1][q.i];q.beat++;
    const a=Math.atan2(e.y-p.y,e.x-p.x);
    const fire=(pic=id,b=a,m=1)=>shot({id:pic,x:p.x,y:p.y,vx:Math.cos(b)*510,vy:Math.sin(b)*510,t:1,rot:b,size:34,dmg:d*m,o,pierce:q.lv-1});
    switch(q.i){
      case 0:
        fire().on=()=>blackProgress(q,'blade');
        if(q.lv===4){fire('forbid00',a+.32);boom(p.x,p.y,92,d,o);}
        break;
      case 2:case 5:{
        const j=W.bad.findIndex(b=>hyp(b.x-p.x,b.y-p.y)<190);
        const b=j<0?null:W.bad.splice(j,1)[0];
        if(b)blackProgress(q,q.i===2?'eat':'reflect');
        if(q.i===2)boom(e.x,e.y,95,d*(b?2:1),o);else fire(b?.id||id,a,b?2:1);break;
      }
      case 3:{
        const face=q.face=1+Math.floor(rnd(6));
        say(p.x,p.y-80,String(face),'#e8adff',1);
        if(q.lv===1&&!(q.mask&(1<<face))){q.mask|=1<<face;blackProgress(q,'faces');}
        else blackProgress(q,'safe');
        if(face<6)afflict(e,['burn','slow','shock','poison','stun'][face-1],d);
        hurtFoe(e,d*(face===6?3:1),0,0,o);break;
      }
      case 4: hurtFoe(e,d+Math.min(q.bank*.16,d*4),0,0,o); q.bank=0;break;
      case 6:for(const t of foesIn(320).slice(0,4)){
        blackProgress(q,'mark');ring(t.x,t.y,24,'#bc8fff',.25);
        hurtFoe(t,q.beat%3===0&&!t.f.boss&&!t.f.champ&&t.hp<t.hp0*.35?t.hp+1:d*.55,0,0,o);
      }break;
      case 7:{
        if(q.hand.length<5){fire(id,a,.6);break;}
        const cards=q.hand.splice(0),ranks=cards.map(v=>v%13).sort((a,b)=>a-b);
        const big=cards.every(v=>Math.floor(v/13)===Math.floor(cards[0]/13))||ranks.every((v,j)=>v===ranks[0]+j);
        boom(e.x,e.y,big?230:110,d*(big?7:new Set(ranks).size<5?3:2),o);blackProgress(q,'hand');break;
      }
    }
  }
  if(q.fed)blackEcho(q,e,d,o);
  if(q.gold&&q.lv===4)boom(e.x,e.y,65,d*.4,{...o,burn:1});
}

// Đợt 148. Chỉ lấy vũ khí chính. Trả sticker và món dán về túi.
function blackAbsorb(j){
  const r=G.run,q=r.black,w=r.weapons[j];
  if(G.phase!=='shop'||!q||q.lv!==4||q.fed||!canCombineGun(w))return;
  q.fed=w.id; q.echo=0;
  if(q.soul&&w.soul){
    const pair=[q.soul.i,w.soul.i].sort().join(',');
    if(TEMPER_PAIR[pair])q.soul.pair=pair;
  }
  if(q.soul?.i===3){q.soul.food++;bondUp(q.soul);}
  r.weapons.splice(j,1);
  if(w.tp){r.weapons.push(w.tp);delete w.tp;}
  keepSticker(w);syncHp(r);S.up();fresh='fuse';drawShop();openInfo('forbidden:');
}
const BLACK_COMBOS = [
  [0, 'gay', 'A piercing beam'], [2, 'durian', 'Eight rolling durians'],
  [3, 'sung', 'Three dice bullets'], [5, 'dan', 'A sound blast'],
  [6, 'phao', 'A rocket', 'Kills with this weapon also explode.'],
];
function blackPromise(q,id){
  const combo = BLACK_COMBOS.find(([i, w]) => i === q.i && w === id);
  return (combo?.[2] || WEAPONS[id].name + ' echo') + ' every third attack.' + (combo?.[3] ? ' ' + combo[3] : '');
}
function blackFusion(q){
  if(q.fed)return note(q.fed,'Forbidden Fusion',blackPromise(q,q.fed));
  if(q.lv!==4)return '<p>Reach IV to absorb a weapon.</p>';
  if(G.phase!=='shop')return '<p>Visit the shop to fuse.</p>';
  if(!G.run.weapons.some(canCombineGun))return '<p>Find a weapon that can be absorbed.</p>';
  return '<p>Pick a weapon to absorb</p><div class="blackFeed">'+G.run.weapons.map((w,i)=>
    !canCombineGun(w)?'':'<button data-info="feed:'+i+'" aria-label="'+gunName(w)+'" title="'+gunName(w)+'">'+img(gunPic(w),80)+stars(w.lv)+'</button>').join('')+'</div>';
}
function blackEcho(q,e,d,o){
  if(!q.fed||++q.echo%3)return;
  const p=W.p,a=Math.atan2(e.y-p.y,e.x-p.x);
  if(q.i===2&&q.fed==='durian')for(let j=0;j<8;j++)echoChain(['durian'],e.x,e.y,j*TAU/8,d*.42,o);
  else if(!q.i&&q.fed==='gay')ray(p.x,p.y,a,780,24,d*1.7,o);
  else if(q.i===3&&q.fed==='sung')for(let j=-1;j<=1;j++)echoChain(['sung'],p.x,p.y,a+j*.18,d*(1+Math.floor(rnd(6)))/5,o);
  else if(q.i===5&&q.fed==='dan'){ring(p.x,p.y,180,'#bc91ff',.35);boom(p.x,p.y,180,d,o);}
  else echoChain([q.fed],p.x,p.y,a,d*1.5,o,1.35);
}
