// Bạn đồng hành: Sir Plus ghé trước wave 2 và wave 5, mời một trong ba tướng đi cùng (kể cả tướng chưa mở).
// run.buddy: { id }, đi theo tới hết ván. Trong trận là W.buddy (dữ liệu thuần, nằm trong FROZEN): tự đi, tự đánh bằng vũ khí
// khởi đầu của nó. Gục thì đứng cạnh để đỡ dậy; hết wave mà vẫn nằm đó thì nó về nhà.
// Mỗi tướng có đúng một bạn thân: đi chung thì có thêm một chiêu riêng của cặp (DUOS).
// Hand-Me-Downs: run.buddy.g là tối đa hai vũ khí mình đưa cho bạn cầm thêm. Double Act: mỗi wave một lần, tuyệt chiêu của mình
// kéo bạn vào diễn chung (DUETS); đang diễn thì nằm ở W.buddy.show.

const ROLES = {
  guard: { name: 'Bodyguard', s: 'Monsters go for them first', ic: 'i_armor', hp: 1.15, dmg: .8, who: ['giong', 'viking', 'lucha', 'son', 'sisy', 'thachsanh', 'frank', 'hyde', 'bamboo'] },
  medic: { name: 'Medic', s: 'Heals you when you stay close', ic: 'timmau', hp: .65, dmg: .8, who: ['tam', 'cuoi', 'curu', 'rip', 'baba', 'seoul', 'cupid', 'hem'] },
  fetch: { name: 'Gofer', s: 'Picks up gems for you', ic: 'ngoc', hp: .65, dmg: .9, who: ['piper', 'robin', 'midas', 'pino', 'thumb', 'anansi', 'bom'] },
  ace: { name: 'Ace', s: 'Hits much harder', ic: 'i_dmg', hp: .65, dmg: 1.5, who: ['samurai', 'caoboi', 'ngokhong', 'dracula', 'xacuop', 'gorgon', 'zade', 'charm'] },
};
const DUOS = {
  hero: { two: ['giong', 'son'], name: 'Immortal Support', s: 'Once a wave, your friend takes a deadly hit for you' },
  tree: { two: ['tam', 'cuoi'], name: 'Family Tree', s: 'Stay close and you both slowly heal' },
  axes: { two: ['thachsanh', 'viking'], name: 'Axes to Grind', s: '+20% damage while you stay close' },
  noon: { two: ['samurai', 'caoboi'], name: 'Crit Happens', s: '+15% crit chance' },
  dead: { two: ['xacuop', 'dracula'], name: 'Undead Heat', s: 'Every 15 kills heal you both' },
  ring: { two: ['lucha', 'thumb'], name: 'Tag Team', s: 'Your ultimate gets your friend up to body slam everyone' },
  gold: { two: ['robin', 'midas'], name: 'Gold Diggers', s: '+20% gems' },
  rock: { two: ['gorgon', 'sisy'], name: 'Rock Stars', s: 'Every 6 seconds a monster near your friend turns to stone' },
  band: { two: ['piper', 'seoul'], name: 'Band Together', s: 'Every 6 seconds you two hit a chord that hurts' },
  brew: { two: ['baba', 'zade'], name: 'Spelling Bee', s: 'Your friend keeps throwing poison brews' },
  web: { two: ['anansi', 'pino'], name: 'Web of Lies', s: 'The thread between you two cuts monsters' },
  time: { two: ['curu', 'rip'], name: 'Time Share', s: 'Monsters near your friend are slowed' },
  zap: { two: ['dracula', 'frank'], name: 'Creature Comforts', s: 'Every 5 seconds lightning strikes 3 monsters near your friend' },
  leaf: { two: ['cuoi', 'bom'], name: 'Leaf It to Me', s: 'Every 5 seconds your friend blows the crowd off you' },
  love: { two: ['cupid', 'hyde'], name: 'Love-Hate Relationship', s: 'Every 5 seconds two monsters near your friend headbutt' },
  seam: { two: ['hem', 'anansi'], name: 'Thread Count', s: 'Every 5 seconds your friend sews the nearest monsters together' },
  stalk: { two: ['bamboo', 'bom'], name: 'Stalk Market', s: 'Every 5 seconds your friend flings bamboo at a nearby monster' },
  year: { two: ['ngokhong', 'charm'], name: 'Signs of Trouble', s: 'Your friend attacks 50% faster' },
};
const roleOf = id => Object.keys(ROLES).find(k => ROLES[k].who.includes(id)) || 'ace';
const duoOf = (a, b) => Object.keys(DUOS).find(k => a !== b && DUOS[k].two.includes(a) && DUOS[k].two.includes(b)) || '';
const bestie = id => { const k = Object.keys(DUOS).find(k => DUOS[k].two.includes(id)); return k ? { k, id: DUOS[k].two.find(q => q !== id) } : null; };
const duoKey = r => r.buddy ? duoOf(r.char, r.buddy.id) : '';
const duoOn = k => !!W.buddy && !W.buddy.down && duoKey(G.run) === k; // cặp k đang đi chung và bạn còn đứng
const NEARBY = 190, HELP = 78, WEB = 420;
function buddyStat(run, s) { const k = duoKey(run); if (k === 'noon') s.crit += .15; if (k === 'gold') s.cash += .2; }

/* ---------- Hand-Me-Downs: đưa vũ khí cho bạn ---------- */
const HANDS = 2, hands = r => r.buddy?.g || [], bestSet = id => WEAPONS[CHARS[id].gun].set;
const fits = (id, w) => setsOf(w).includes(bestSet(id)); // cùng hệ với món tủ của bạn thì đánh đủ sức
const handMul = (id, g) => fits(id, g.id) ? 1 : .7;
const twin = (r, w) => hands(r).find(o => grows(o, w)); // bạn đang cầm món y hệt: ghép luôn
const canGive = (r, w) => !!r.buddy && !w.tp && r.weapons.length > 1 && (hands(r).length < HANDS || !!twin(r, w));
function giveGun(i) {
  const r = G.run, w = r.weapons[i], o = w && twin(r, w); if (!w || !canGive(r, w)) return false; r.weapons.splice(i, 1);
  if (o) { o.lv++; passSticker(o, w); S.up(); } else { (r.buddy.g ||= []).push(w); S.buy(); } if (hands(r).length === HANDS) peak('hands', 1); syncHp(r); checkAch(); return true;
}
function takeBack(i) { const r = G.run, w = hands(r)[i]; if (!w || r.weapons.length >= maxGuns(r)) return false; r.buddy.g.splice(i, 1); r.weapons.push(w); S.buy(); syncHp(r); return true; }
function dropHands(r) { // bạn về nhà hay đổi bạn khác: đồ trả lại, túi đầy thì ghép, ghép không được thì bán
  let gems = 0; for (const w of hands(r)) { const o = r.weapons.find(q => grows(q, w)); if (r.weapons.length < maxGuns(r)) r.weapons.push(w); else if (o) { o.lv++; passSticker(o, w); } else { gems += sellPrice(w); keepSticker(w); } } if (r.buddy) delete r.buddy.g; r.cash += gems; return gems;
}

/* ---------- thuê người ---------- */
const hireAt = w => w === 1 || w === 4 || w > LAST && (w - LAST) % 5 === 3;
const rookie = r => (META.st.waves || 0) <= r.wave; // ván đầu đời: để người mới làm quen đã, Sir Plus khoan ghé
const hireDue = r => plainRun(r) && !rookie(r) && hireAt(r.wave) && r.hired !== r.wave && !!FORHIRE(r).length;
const FORHIRE = r => Object.keys(CHARS).filter(id => id !== r.char && id !== r.buddy?.id);
function hireList(r) { // bạn thân đứng đầu, hai người còn lại khác vai nhau
  const L = shuffled(FORHIRE(r)), b = bestie(r.char)?.id, o = b && L.includes(b) ? [b] : []; for (const id of L) if (o.length < 3 && !o.some(q => q === id || roleOf(q) === roleOf(id))) o.push(id); return o;
}
const hirePrice = (r, id) => Math.round(loot(r) * (duoOf(r.char, id) ? 1.2 : .8));
const goodHires = m => Array.isArray(m.L) && m.L.length === 3 && m.L.every(id => CHARS[id]);
const buddyDealt = d => { const b = G.run.buddy; if (b) b.d = (b.d || 0) + d; }; // tính riêng, không cộng vào vũ khí của mình
function goodBuddy(r) { // ván lưu: người lạ hoặc trùng với tướng đang chơi thì bỏ
  if (r.buddy && !(CHARS[r.buddy.id] && r.buddy.id !== r.char)) delete r.buddy; if (r.buddy) { const g = r.buddy.g; r.buddy = { id: r.buddy.id, d: Math.max(0, +r.buddy.d || 0) }; if (goodGuns(g) && g.length <= HANDS) { r.buddy.g = g; goodSplits({ weapons: g }); } }
  const b = r.fight?.buddy; if (b && !(r.buddy && b.id === r.buddy.id && [b.x, b.y, b.hp, b.hp0].every(Number.isFinite))) delete r.fight.buddy; else if (b?.show && !(DUETS[b.show.k] && [b.show.t, b.show.n, b.show.tick, b.show.x, b.show.y].every(Number.isFinite))) delete b.show;
}
function openHire(r) { r.hired = r.wave; r.meet = { id: 'plus', q: 0, ord: [1, 2, 3], L: hireList(r) }; r.pick = 'meet'; openMeet(); }
// Không nằm trong danh sách người lạ bốc ngẫu nhiên, vì ông này có lịch riêng
Object.defineProperty(MEETS, 'plus', { enumerable: false, value: { name: 'Sir Plus', say: r => r.buddy ? `Trade ${CHARS[r.buddy.id].name} for someone else?` : 'We have too many heroes. Take one, please.', tip: 'They fight next to you until they get knocked out', o: r => (r.meet.L || hireList(r)).map(id => {
  const c = hirePrice(r, id), R = ROLES[roleOf(id)], d = duoOf(r.char, id); return { ic: id, b: CHARS[id].name, s: `<u>${ic(R.ic, R.name)}${R.s}</u>${d ? `<i><b>${DUOS[d].name}</b>${DUOS[d].s}</i>` : ''}<em>${ic('ngoc', 'Gems')}${c}</em>`, ok: r.cash >= c,
    go: () => { r.cash -= c; dropHands(r); r.buddy = { id }; syncHp(r); if (d) flag('duos', d); S.up(); return { t: `${CHARS[id].name} is all yours. Please return them in one piece.`, ic: id }; } }; }) } });

/* ---------- trong trận ---------- */
const buddyGun = r => [{ id: CHARS[r.buddy.id].gun, lv: Math.min(4, 1 + Math.floor(r.wave / 3)) }, ...hands(r)].map((g, i) => ({ ...g, i, t: .8 + i * .3, a: 0, swing: 0, away: 0 })); // không lưu theo trận, vào lại thì dựng lại
function newBuddy(r) { const id = r.buddy.id, k = roleOf(id), hp = Math.round(W.s.hp * ROLES[k].hp); return { id, hero: id, x: W.p.x - 70, y: W.p.y + 26, vx: 0, vy: 0, hp, hp0: hp, face: 1, a: rnd(TAU), inv: 1.5, flash: 0, down: 0, rev: 0, job: 3, duo: 3, side: 1, guns: buddyGun(r) }; }
function moveBuddy(b, dt) {
  const p = W.p, w = b.guns.map(g => WEAPONS[g.id]).sort((q, z) => (z.melee || 0) - (q.melee || 0) || q.range - z.range)[0], guard = roleOf(b.id) === 'guard', lead = guard ? 270 : 200, want = w.melee ? Math.max(30, w.range * .55) : Math.min(210, w.range * .6); let x = 0, y = 0; // có món đánh gần thì áp sát
  const pull = (u, v, k) => { const l = hyp(u - b.x, v - b.y) || 1; x += (u - b.x) / l * k; y += (v - b.y) / l * k; }, far = hyp(p.x - b.x, p.y - b.y), e = nearest(b.x, b.y, 480);
  if (far > lead) pull(p.x, p.y, 1.6 + (far - lead) / 90); else if (far < 46) pull(p.x, p.y, -.5);
  if (e) { const gap = hyp(e.x - b.x, e.y - b.y) - e.r; if (gap < want * .7) pull(e.x, e.y, w.melee ? -.7 : -1.3); else if (gap > want && far < lead) pull(e.x, e.y, 1); else { const l = gap + e.r; x += -(e.y - b.y) / l * .45 * b.side; y += (e.x - b.x) / l * .45 * b.side; } }
  if (roleOf(b.id) === 'fetch') { let q = null, m = 380; for (const o of W.drops) { const l = hyp(o.x - b.x, o.y - b.y); if (o.id === 'ngoc' && !o.pull && l < m && hyp(o.x - p.x, o.y - p.y) < 420) { m = l; q = o; } } if (q) pull(q.x, q.y, 1.5); }
  for (const h of W.haz) if (!h.safe && !h.ray && hyp(h.x - b.x, h.y - b.y) < h.r + 26) pull(h.x + .1, h.y + .1, -2.6);
  const l = hyp(x, y), sp = far > 430 ? 420 : 222, k = l > .25 ? sp / Math.max(1, l) : 0, q = Math.min(1, 9 * dt); b.vx += (x * k - b.vx) * q; b.vy += (y * k - b.vy) * q; b.x += b.vx * dt; b.y += b.vy * dt;
  const ox = b.x, oy = b.y; keep(b, 26); if (ox !== b.x || oy !== b.y) b.side *= -1; b.moving = hyp(b.vx, b.vy) > 34; if (Math.abs(b.vx) > 34 && !b.atk) b.face = Math.sign(b.vx);
}
function stepBuddy(dt) {
  const r = G.run, p = W.p; if (!r.buddy || W.gym) return; const b = W.buddy ||= newBuddy(r); b.guns ||= buddyGun(r); const role = roleOf(b.id), k = duoKey(r); b.flash = Math.max(0, b.flash - dt); b.inv = Math.max(0, b.inv - dt); tickPose(b, dt); const far = hyp(p.x - b.x, p.y - b.y);
  if (b.down) { const on = far < HELP; b.rev = clamp(b.rev + (on ? dt / 1.5 : -dt / 5), 0, 1); if (on && !quiet('help', .25)) tone(420 + 420 * b.rev, 520 + 420 * b.rev, .08, 'square', .03); if (b.rev >= 1) { buddyUp(b, .6); tally('helped'); checkAch(); } return; }
  stepDuet(b, dt); if (!(b.show && DUETS[b.show.k].hold)) moveBuddy(b, dt); for (const g of b.guns) stepGun(g, dt * (k === 'year' ? 1.5 : 1), b, g.i ? handMul(b.id, g) : ROLES[role].dmg);
  if (b.hp < b.hp0) b.hp = Math.min(b.hp0, b.hp + b.hp0 * .008 * dt);
  // ăn đòn: quái chạm vào, đạn, vùng nổ
  if (b.inv <= 0) { let d = 0; for (const e of W.foes) if (!e.dead && !(e.down > 0) && !(e.ice > 0) && !(e.air > 0) && !e.f.prize && !e.f.egg && !e.f.still && hyp(e.x - b.x, e.y - b.y) < e.r + 15) { d = e.dmg * (e.st === 2 ? 1.4 : 1); break; }
    for (const h of W.haz) if (!h.safe && !h.ray && h.t <= dt && hyp(h.x - b.x, h.y - b.y) < h.r + 8) d = Math.max(d, h.dmg); if (d) hurtBuddy(b, d); }
  for (const s of W.bad) if (s.t > 0 && hyp(s.x - b.x, s.y - b.y) < s.r + 13) { s.t = 0; if (b.inv <= 0) hurtBuddy(b, s.dmg); } if (b.down) return;
  // việc theo vai
  if (role === 'fetch') for (const q of W.drops) if (q.id === 'ngoc' && !q.end && q.t > .3 && hyp(q.x - b.x, q.y - b.y) < 44) { q.end = true; collect(q); if (W.fx.length < 200) W.fx.push({ k: 'line', x: q.x, y: q.y, vx: (p.x - q.x) * 2, vy: (p.y - q.y) * 2, t: .2, T: .2, c: '#8ff0d0' }); }
  if (role === 'medic' && (b.job -= dt) <= 0) { if (far < NEARBY && p.hp < W.s.hp) { b.job = 7; heal(Math.max(1, Math.round(W.s.hp * .03))); act(b, 'rise', .4); W.fx.push({ k: 'zap', pts: [[b.x, b.y - 16], [p.x, p.y - 16]], x: b.x, y: b.y, t: .18, T: .18 }); ring(p.x, p.y, 40, '#8df0b0', .3); } else b.job = .3; }
  if (k) stepDuo(b, k, dt, far);
}
function stepDuo(b, k, dt, far) {
  const p = W.p, d = ultD(); if ((b.duo -= dt) > 0) return;
  if (k === 'tree') { b.duo = 4; if (far < NEARBY) { b.hp = Math.min(b.hp0, b.hp + b.hp0 * .03); if (p.hp < W.s.hp) heal(Math.max(1, Math.round(W.s.hp * .015))); for (const o of [b, p]) puff(o.x, o.y + 18, '#8fdc6a', 4); } }
  else if (k === 'rock') { const e = foesIn(260, b.x, b.y).find(e => !e.f.boss && !(e.ice > 0)); if (!e) { b.duo = .4; return; } b.duo = 6; e.ice = e.f.elite ? 1.2 : 2.6; e.stone = 1; e.star = 0; e.st = 0; puff(e.x, e.y, '#c8c4d0', 10); act(b, 'rise', .4); W.fx.push({ k: 'zap', pts: [[b.x, b.y - 14], [e.x, e.y]], x: b.x, y: b.y, t: .16, T: .16 }); }
  else if (k === 'band') { if (!foesIn(150, b.x, b.y).length && !foesIn(150).length) { b.duo = .4; return; } b.duo = 6; if (!quiet('band', .3)) for (const f of [262, 330, 392]) tone(f, f, .3, 'square', .03); const hit = new Set(); for (const o of [b, p]) { ring(o.x, o.y, 150, '#ffd23f', .45); act(o, 'song', .5); for (const j of [-1, 1]) if (W.txt.length < 45) W.txt.push({ x: o.x + j * 26, y: o.y - 46, s: '♪', c: '#ffd23f', t: .8, T: .8, big: 1 }); for (const e of foesIn(150, o.x, o.y)) hit.add(e); } for (const e of hit) { const l = hyp(e.x - b.x, e.y - b.y) || 1; hurtFoe(e, 24 * d, (e.x - b.x) / l * 200, (e.y - b.y) / l * 200, { dot: 1, c: '#ffe08a' }); } }
  else if (k === 'brew') { const e = nearest(b.x, b.y, 340); if (!e) { b.duo = .4; return; } b.duo = 4.5; act(b, 'rise', .4); W.fx.push({ k: 'zap', pts: [[b.x, b.y - 20], [(b.x + e.x) / 2, (b.y + e.y) / 2 - 40], [e.x, e.y]], x: b.x, y: b.y, t: .16, T: .16 }); puff(e.x, e.y, '#a8e05a', 12); if (W.zones.length < 40) W.zones.push({ x: e.x, y: e.y, r: 74 * area(), t: 3, tick: 0, dmg: 3.4 * d, psn: 1, pal: 1 }); }
  else if (k === 'web') { b.duo = .1; if (far > WEB || far < 30) return; for (const e of W.foes) { if (e.dead || e.down > 0 || e.webT > W.time) continue; const u = clamp(((e.x - p.x) * (b.x - p.x) + (e.y - p.y) * (b.y - p.y)) / (far * far), 0, 1), x = p.x + (b.x - p.x) * u, y = p.y + (b.y - p.y) * u; if (hyp(e.x - x, e.y - y) > e.r + 6) continue; e.webT = W.time + .45; hurtFoe(e, 11 * d, 0, 0, { dot: 1, c: '#e8f4ff' }); if (!e.dead) afflict(e, 'slow'); } }
  else if (k === 'leaf') { if (!foesIn(110).length) { b.duo = .2; return; } b.duo = 5; act(b, 'spin', .3); ring(p.x, p.y, 165, '#cfe48a', .4); gust(p.x, p.y, 0, Math.PI, 165, 8 * d, 620); }
  else if (k === 'zap') { const L = foesIn(250, b.x, b.y).slice(0, 3); if (!L.length) { b.duo = .3; return; } b.duo = 5; act(b, 'rise', .4); jolt(3); if (!quiet('dzap', .2)) noise(3200, 600, .2, .2, 1.4); for (const e of L) { skyBolt(e.x, e.y); hurtFoe(e, 26 * d, 0, 0, { dot: 1, big: 1, c: '#d8f4ff' }); if (!e.dead) afflict(e, 'shock'); } }
  else if (k === 'seam') { const L = foesIn(200, b.x, b.y).slice(0, 3); if (!L.length) { b.duo = .35; return; } b.duo = 5; for (const e of L) { W.fx.push({ k: 'zap', pts: [[b.x,b.y], [e.x,e.y]], x: b.x, y: b.y, t: .12, T: .12, c: '#f08da7' }); hurtFoe(e, 21 * d, 0, 0, { pal: 1, c: '#f08da7' }); if (!e.dead) afflict(e, 'slow'); } }
  else if (k === 'stalk') { const e = nearest(b.x, b.y, 290); if (!e) { b.duo = .35; return; } b.duo = 5; const a = Math.atan2(e.y - b.y, e.x - b.x); act(b, 'spin', .25); shot({ x: b.x, y: b.y, vx: Math.cos(a) * 480, vy: Math.sin(a) * 480, a, id: 'bamboo_joint', dmg: 22 * d, o: { pal: 1 }, pierce: 2, r: 12, t: .65 }); }
  else if (k === 'love') { const L = foesIn(280, b.x, b.y).filter(e => !e.f.boss && !(e.ice > 0)), a = L[0], c = a && L.slice(1).sort((u, v) => hyp(u.x - a.x, u.y - a.y) - hyp(v.x - a.x, v.y - a.y))[0]; if (!c) { b.duo = .4; return; } b.duo = 5; act(b, 'rise', .4); const mx = Math.round((a.x + c.x) / 2), my = Math.round((a.y + c.y) / 2); ring(mx, my, 70, '#ff8fb8', .3); puff(mx, my, '#ff9ac0', 8); for (const e of [a, c]) { const l = hyp(mx - e.x, my - e.y) || 1; e.x += (mx - e.x) / l * Math.max(0, l - e.r); e.y += (my - e.y) / l * Math.max(0, l - e.r); hurtFoe(e, 26 * d, (e.x - mx) * 6, (e.y - my) * 6, { pal: 1, big: 1, c: '#ff8fb8' }); if (!e.dead) afflict(e, 'stun'); } }
  else if (k === 'time') { b.duo = .25; for (const e of foesIn(170, b.x, b.y)) afflict(e, 'slow'); }
}
const buddyDmg = () => duoOn('axes') && hyp(W.p.x - W.buddy.x, W.p.y - W.buddy.y) < NEARBY ? .2 : 0;
function buddyKill(e) { if (!duoOn('dead')) return; const b = W.buddy; if (b.show?.k === 'dead' && e && W.shots.length < 110) batOut(e.x, e.y); if ((b.n = (b.n || 0) + 1) % 15) return; heal(Math.max(1, Math.round(W.s.hp * .04))); b.hp = Math.min(b.hp0, b.hp + b.hp0 * .1); puff(b.x, b.y, '#ff6a7a', 6); }
function buddySlam() { // cặp đô vật: tung tuyệt chiêu thì bạn bật dậy, nhảy dập xuống đất
  if (duoKey(G.run) !== 'ring' || !W.buddy) return; const b = W.buddy; if (b.down) buddyUp(b, .5); act(b, 'spin', .4); boom(b.x, b.y, 190, 46 * ultD(), {}); for (const e of foesIn(190, b.x, b.y)) afflict(e, 'stun');
}
function takeHit(d) { // đòn chí mạng của mình thì bạn đỡ thay, mỗi wave một lần
  if (d < W.p.hp || !duoOn('hero') || W.buddy.saved) return false; const b = W.buddy; b.saved = 1; W.fx.push({ k: 'zap', pts: [[b.x, b.y], [W.p.x, W.p.y]], x: b.x, y: b.y, t: .2, T: .2 }); W.p.inv = 1.5; ring(W.p.x, W.p.y, 110, '#ffd23f', .5); say(W.p.x, W.p.y - 60, 'Got you!', '#ffd23f', 1); b.x = W.p.x + b.face * 30; b.y = W.p.y; fallBuddy(b); return true;
}
function hurtBuddy(b, d) {
  const ar = Math.max(0, W.s.armor); d = Math.max(1, Math.round(d / (1 + ar * .09))); b.hp -= d; b.inv = .6; b.flash = .15; say(b.x, b.y - 40, '−' + d, '#ffb09a'); if (!quiet('oof', .12)) noise(900, 300, .08, .1, 1); if (b.hp <= 0) fallBuddy(b);
}
function fallBuddy(b) { b.hp = 0; b.down = 1; b.rev = 0; b.atk = b.act = null; b.moving = false; puff(b.x, b.y, '#fff3da', 12); S.hurt(); say(b.x, b.y - 54, 'Help!', '#ff9a8a', 1); if (!W.fell) { W.fell = 1; toast('Stand next to them to help them up!'); } }
function buddyUp(b, q) { b.down = b.rev = 0; b.hp = Math.max(1, Math.round(b.hp0 * q)); b.inv = 2; ring(b.x, b.y, 90, '#8df0b0', .45); puff(b.x, b.y, '#d8ffe0', 12); S.up(); say(b.x, b.y - 54, pick(['Thanks!', 'I tripped.', 'Round two!', 'I had a plan.']), '#8df0b0', 1); }
// quái nhắm vào ai: đang gần bạn đồng hành hơn thì đánh bạn đồng hành, gặp Bodyguard thì càng dễ bị dụ
const tailed = e => { const b = W.buddy; if (!b || b.down || e.f.boss || e.f.prize || e.f.steal || e.f.egg) return null; const d = hyp(b.x - e.x, b.y - e.y); return d < hyp(W.p.x - e.x, W.p.y - e.y) * (d < 340 && roleOf(b.id) === 'guard' ? 1.5 : .8) ? b : null; };
function buddyHome(run) { // hết wave
  const b = W.buddy; if (!b || !run.buddy) return; if (b.down) { const had = hands(run).length, n = dropHands(run); toast(`${CHARS[b.id].name} went home to rest${had ? n ? ` and sold your things for ${n} gems` : ' and gave your things back' : ''}`); delete run.buddy; syncHp(run); }
}
const buddyWin = () => { if (W.buddy && !W.buddy.down) peak('plus', 1); };

/* ---------- Double Act: tuyệt chiêu đôi ---------- */
const duoHit = (e, d, kx = 0, ky = 0, o = {}) => hurtFoe(e, d * ultD(), kx, ky, { big: 1, pal: 1, ...o });
const duoBlast = (x, y, r, d, k) => { for (const e of foesIn(r, x, y)) { const l = hyp(e.x - x, e.y - y) || 1; duoHit(e, d, (e.x - x) / l * k, (e.y - y) / l * k); } };
const hub = (r, w = 100, o = W.p) => thick(foesIn(r, o.x, o.y).slice(0, 16), w); // chỗ đông nhất trong tầm
const gallop = (id, a, v, d, o = {}) => { // một con thú chạy băng qua sân, xuyên qua chỗ mình nhắm
  const c = Math.cos(a), s = Math.sin(a), { x = W.p.x, y = W.p.y, side = 0, ...q } = o; return shot({ id, x: x - c * 470 - s * side, y: y - s * 470 + c * side, vx: c * v, vy: s * v, t: 960 / v, dmg: d * ultD(), pierce: 1e6, kb: .7, sway: 1, flip: c < 0 ? -1 : 1, o: { pal: 1, big: 1 }, tick(z) { if (!calm && isBeast(id)) z.id = `${id}@${Math.floor(W.time * 14) % 4}`; }, ...q });
};
const batOut = (x, y) => shot({ id: 'bat', x, y, vx: rnd(-200, 200), vy: -220, home: 1, v: 390, t: 2.6, dmg: 20 * ultD(), size: 34, r: 14, o: { pal: 1 }, on() { const q = W.buddy?.show; if (q && (q.sip = (q.sip || 0) + 1) <= 12) heal(1); } });
const hoist = e => e.tied && W.buddy?.show?.k === 'web' ? W.buddy.show.h || 0 : 0; // đang bị giật dây lên cao bao nhiêu
const ZODIAC = [['rat', 46], ['pet_calf', 84], ['scat', 76], ['pet_cat', 70], ['pet_drake', 80], ['cobra', 78], ['ironhorse', 104], ['pet_llama', 84], ['ngokhong', 72], ['pet_roo', 70], ['wolf', 84], ['heo', 56]]; // đủ mười hai con giáp, có con mèo
const DUETS = {
  // bạn thân: mỗi cặp một màn riêng
  hero: { name: 'Ride or Die', s: 'three iron horses charge through the crowd', ic: 'ev_horse', T: 1.9, step(q, b, dt) { if (!tickUlt(q, dt, .55) || q.n > 3) return; const p = W.p, m = hub(560); jolt(5); S.big(); gallop('ironhorse', m ? Math.atan2(m.y - p.y, m.x - p.x) : q.n * 2, 840, 36, { size: 122, r: 58, o: { pal: 1, big: 1, burn: 1 } }); } },
  tree: { name: 'Root Canal', s: 'roots pin the crowd down and feed you both', ic: 'cayda', T: 3, on(q) { q.x = W.p.x; q.y = W.p.y; puff(q.x, q.y + 20, '#8a5a34', 18); }, step(q, b, dt) { const L = foesIn(390, q.x, q.y).slice(0, 18); for (const e of L) if (!e.f.boss) { e.ice = Math.max(e.ice || 0, .12); e.star = 0; } if (!tickUlt(q, dt, .5)) return; for (const e of L) { duoHit(e, e.f.boss ? 20 : 11, 0, 0, { dot: 1, big: 0, c: '#b8f07a' }); puff(e.x, e.y + e.r * .6, '#8fdc6a', 2); } if (L.length) { heal(Math.max(1, Math.round(W.s.hp * .012))); b.hp = Math.min(b.hp0, b.hp + b.hp0 * .05); } jolt(2); },
    low(q) { const u = clamp((3 - q.t) * 2.4, 0, 1); cx.lineCap = 'round'; for (const e of foesIn(390, q.x, q.y).slice(0, 18)) { const mx = (q.x + e.x) / 2 + (e.y - q.y) * .16, my = (q.y + e.y) / 2 - (e.x - q.x) * .16, x = q.x + (e.x - q.x) * u, y = q.y + (e.y + e.r * .5 - q.y) * u; for (const [c, w] of [[INK, 13], ['#7a4a2a', 8], ['#a8744a', 3]]) { cx.strokeStyle = c; cx.lineWidth = w; cx.beginPath(); cx.moveTo(q.x, q.y + 20); cx.quadraticCurveTo(q.x + (mx - q.x) * u, q.y + (my - q.y) * u, x, y); cx.stroke(); } if (u === 1) for (const k of [-1, 1]) put('leafy', 20, e.x + k * e.r * .7, e.y + e.r * .5, { flip: k, rot: -.6 * k }); } cx.lineCap = 'butt'; } },
  axes: { pre: [['riu', 230]], name: 'Split the Bill', s: 'one giant axe cuts the crowd in half', ic: 'riu', T: 1.3, on(q, b) { q.x = (W.p.x + b.x) / 2; q.y = (W.p.y + b.y) / 2; q.a = Math.atan2(b.y - W.p.y, b.x - W.p.x); const m = hub(420); if (m) q.a = Math.atan2(m.y - q.y, m.x - q.x); }, step(q) {
    if (q.n || q.t > .75) return; q.n = 1; const c = Math.cos(q.a), s = Math.sin(q.a); jolt(16); W.punch = 1; S.big(); freeze(.08, 0); W.fx.push({ k: 'flash', x: q.x, y: q.y, r: 200, t: .14, T: .14 }); for (let i = -6; i <= 6; i++) puff(q.x + c * i * 70, q.y + s * i * 70, '#e8d0a0', 5);
    for (const e of W.foes) { if (e.dead || e.down > 0) continue; const v = (e.y - q.y) * c - (e.x - q.x) * s, l = Math.abs(v), k = Math.sign(v) || 1; if (l > 330) continue; const n = l < 90 + e.r; duoHit(e, n ? 56 : 26, -s * k * (n ? 760 : 420), c * k * (n ? 760 : 420), { crit: n ? 1 : 0 }); } },
    low(q) { if (!q.n) return; const c = Math.cos(q.a), s = Math.sin(q.a), v = Math.min(1, q.t / .5); for (const [w, k] of [[26, INK], [15, '#5a3420']]) { cx.globalAlpha = v; cx.strokeStyle = k; cx.lineWidth = w * v; cx.lineJoin = 'round'; cx.beginPath(); for (let i = -9; i <= 9; i++) { const z = i % 2 ? 9 : -9, l = i * 58; cx.lineTo(q.x + c * l - s * z, q.y + s * l + c * z); } cx.stroke(); } cx.globalAlpha = 1; },
    top(q) { const u = clamp((1.65 - q.t) / .9, 0, 1), y = q.n ? 0 : (1 - u * u) * 420; if (!q.n) shadow(q.x, q.y + 30, 40 + u * 60); put('riu', 230, q.x, q.y - 66 - y, { rot: q.n ? 2.25 : 2.25 - (1 - u) * 2.4, a: Math.min(1, q.t * 4) }); } },
  noon: { name: 'Cut to the Chase', s: 'one shoots, one slices, nobody gets away', ic: 'ev_cut', T: 1.5, step(q, b, dt) { if (!tickUlt(q, dt, .085) || q.n > 16) return; const L = foesIn(620); if (!L.length) return; const e = L[q.n * 5 % Math.min(L.length, 16)], a = rnd(TAU); W.fx.push({ k: 'zap', pts: [[b.x, b.y - 10], [e.x, e.y]], x: b.x, y: b.y, t: .08, T: .08 }, { k: 'slit', x: e.x, y: e.y, a, r: 80 + e.r, c: '#ff3b2e', t: .22, T: .22 }); b.face = Math.sign(e.x - b.x) || 1; fireSound('sung'); act(W.p, 'spin', .1); jolt(2); duoHit(e, 24, 0, 0, { crit: 1 }); if (!e.dead) duoHit(e, 24, Math.cos(a) * 120, Math.sin(a) * 120); } },
  dead: { name: 'Graveyard Shift', s: 'every monster that falls comes back as your bat', ic: 'bat', T: 6, on(q, b) { for (let i = 0; i < 7; i++) batOut(b.x + rnd(-30, 30), b.y + rnd(-20, 20)); }, low(q, b) { for (const o of [W.p, b]) { cx.globalAlpha = .22 * Math.min(1, q.t); cx.fillStyle = '#7a3aa8'; cx.beginPath(); cx.ellipse(o.x, o.y + 24, 62, 24, 0, 0, TAU); cx.fill(); cx.globalAlpha = 1; } } },
  ring: { name: 'Falls Count Anywhere', s: 'your friend body slams five crowds in a row', ic: 'gang', T: 2.8, hold: 1, step(q, b, dt) { // nhảy từ đám này sang đám kia
    if (!q.air) { if (q.n >= 5) return void (q.up = 0); const L = foesIn(470).filter(e => hyp(e.x - q.lx, e.y - q.ly) > 90 || q.lx === undefined), m = thick(L.slice(0, 16), 100) || hub(470); q.air = .46; q.fx = b.x; q.fy = b.y; q.lx = m ? m.x : W.p.x + rnd(-90, 90); q.ly = m ? m.y : W.p.y + rnd(-90, 90); b.face = Math.sign(q.lx - b.x) || 1; }
    q.air = Math.max(0, q.air - dt); const u = 1 - q.air / .46; b.x = q.fx + (q.lx - q.fx) * u; b.y = q.fy + (q.ly - q.fy) * u; q.up = Math.sin(u * Math.PI) * 130; if (q.air) return; q.n++; q.up = 0; keep(b, 26); jolt(8); S.boom(); W.fx.push({ k: 'star', x: b.x, y: b.y + 16, r: 110, a: rnd(TAU), t: .18, T: .18 }); ring(b.x, b.y, 140, '#ffd23f', .35); puff(b.x, b.y + 18, '#e8d0a0', 12); say(b.x, b.y - 60, q.n + '!', '#ffd23f', 1); duoBlast(b.x, b.y, 140, 32, 340); for (const e of foesIn(140, b.x, b.y)) afflict(e, 'stun'); } },
  gold: { name: 'Golden Opportunity', s: 'golden arrows rain, and the hits pay in gems', ic: 'ten', T: 2.6, step(q, b, dt) { q.L ||= []; if (q.t > .35 && tickUlt(q, dt, .1)) { const L = foesIn(600), e = L.length ? L[q.n * 7 % Math.min(L.length, 18)] : null; if (e) q.L.push({ x: e.x, y: e.y, t: .24 }); } for (const o of q.L) if ((o.t -= dt) <= 0) { ring(o.x, o.y, 48, '#ffd23f', .25); sparks(o.x, o.y, rnd(TAU), 4, '#fff3a0'); for (const e of foesIn(48, o.x, o.y)) { gild(e, 1.4); duoHit(e, 24); if ((q.gems = (q.gems || 0) + 1) <= 12) W.drops.push({ id: 'ngoc', x: e.x, y: e.y, v: 1, vx: rnd(-150, 150), vy: rnd(-150, 150), t: 0 }); } } q.L = q.L.filter(o => o.t > 0); },
    top(q) { for (const o of q.L || []) { const y = o.y - o.t * 2200; cx.strokeStyle = '#ffd23f'; cx.lineWidth = 7; cx.globalAlpha = .5; cx.beginPath(); cx.moveTo(o.x, y - 110); cx.lineTo(o.x, y); cx.stroke(); cx.globalAlpha = 1; put('ten', 46, o.x, y, { rot: Math.PI / 2, white: 0 }); } } },
  rock: { pre: [['rock', 118]], name: 'Rock and Roll', s: 'a boulder bounces around and petrifies all it hits', ic: 'rock', T: 4, on(q, b) { const m = hub(520), a = m ? Math.atan2(m.y - b.y, m.x - b.x) : rnd(TAU); q.vx = Math.cos(a) * 640; q.vy = Math.sin(a) * 640; }, step(q, b, dt) { if (q.t > 4) return; q.x += q.vx * dt; q.y += q.vy * dt; q.w = (q.w || 0) + q.vx * dt / 52; const l = hyp(q.x, q.y); if (l > R - 60 && q.x * q.vx + q.y * q.vy > 0) { const e = hub(700, 100, q), a = e ? Math.atan2(e.y - q.y, e.x - q.x) : Math.atan2(-q.y, -q.x); q.vx = Math.cos(a) * 640; q.vy = Math.sin(a) * 640; jolt(7); S.boom(); puff(q.x, q.y, '#c8c4d0', 10); }
    for (const e of foesIn(56, q.x, q.y)) { if (e.rolled > W.time) continue; e.rolled = W.time + .7; duoHit(e, 38, q.vx * .5, q.vy * .5); if (!e.dead && !e.f.boss) { e.ice = Math.max(e.ice || 0, e.f.elite ? .9 : 2.2); e.stone = 1; e.star = 0; e.st = 0; } } }, off(q) { puff(q.x, q.y, '#c8c4d0', 26); duoBlast(q.x, q.y, 130, 30, 300); }, top(q) { shadow(q.x, q.y + 48, 50); put('rock', 118, q.x, q.y, { rot: q.w || 0 }); } },
  band: { name: 'Battle of the Bands', s: 'you trade notes, and it hurts most in between', ic: 'nota', T: 3.2, step(q, b, dt) { if (!tickUlt(q, dt, .4)) return; const o = q.n % 2 ? W.p : b, z = q.n % 2 ? b : W.p, c = q.n % 2 ? '#ffd23f' : '#ff8fd0', f = [262, 330, 392, 523][q.n % 4]; ring(o.x, o.y, 230, c, .4); act(o, 'song', .36); jolt(3); if (!quiet('duet', .2)) { tone(f, f, .22, 'square', .04); tone(f / 2, f / 2, .22, 'triangle', .06); } for (let i = 0; i < 5; i++) if (W.txt.length < 45) W.txt.push({ x: o.x + Math.cos(i * 1.26 + q.n) * 90, y: o.y + Math.sin(i * 1.26 + q.n) * 66, s: '♪', c, t: .7, T: .7, big: 1 }); for (const e of foesIn(230, o.x, o.y)) { const l = hyp(z.x - e.x, z.y - e.y) || 1, m = hyp(z.x - e.x, z.y - e.y) < 230 ? 2 : 1; duoHit(e, 7 * m, (z.x - e.x) / l * 160, (z.y - e.y) / l * 160, { c, big: 0 }); } } },
  brew: { name: 'Stew Be Continued', s: 'a cauldron drags the crowd in and boils over', ic: 'brew', T: 3.3, on(q, b) { const m = hub(460, 130); q.x = m ? m.x : b.x; q.y = m ? m.y : b.y; puff(q.x, q.y, '#a8e05a', 16); }, step(q, b, dt) { for (const e of foesIn(330, q.x, q.y)) { const dx = q.x - e.x, dy = q.y - e.y, l = hyp(dx, dy) || 1; if (e.f.boss || l < 30) continue; const v = 190 * (e.f.elite ? .5 : 1) * dt; e.x += (dx / l + dy / l * .7) * v; e.y += (dy / l - dx / l * .7) * v; } if (!tickUlt(q, dt, .4)) return; for (const e of foesIn(170, q.x, q.y)) { duoHit(e, 6, 0, 0, { dot: 1, big: 0, c: '#b8f07a' }); if (!e.dead) afflict(e, 'poison', ultD()); } if (!quiet('bub', .3)) tone(180 + q.n * 30, 320 + q.n * 30, .16, 'sine', .06); }, off(q) { ring(q.x, q.y, 220, '#a8e05a', .5); puff(q.x, q.y, '#a8e05a', 30); puff(q.x, q.y, '#e4ff9a', 16); jolt(12); S.big(); duoBlast(q.x, q.y, 220, 52, 480); },
    low(q) { const v = clamp((3.3 - q.t) * 3 + .1, 0, 1); for (let i = 0; i < 3; i++) { cx.globalAlpha = .16 + i * .1; cx.strokeStyle = ['#2f6a34', '#5fb03a', '#a8e05a'][i]; cx.lineWidth = 16 - i * 4; cx.beginPath(); const w = (calm ? 0 : W.time * 4) + i * 2; cx.arc(q.x, q.y + 10, (250 - i * 70) * v, w, w + 4.4); cx.stroke(); } cx.globalAlpha = 1; },
    top(q) { const j = calm ? 0 : Math.sin(W.time * 26) * (4 - q.t); shadow(q.x, q.y + 44, 54); put('brew', 126 * clamp((3.6 - q.t) * 4, .05, 1), q.x + j, q.y - 8); } },
  web: { name: 'Pulling Strings', s: 'yanks a dozen monsters up, then lets go', ic: 't_doll', T: 1.7, on() { for (const e of foesIn(480).filter(e => !e.f.boss && !(e.air > 0)).slice(0, 14)) { e.tied = 1; puff(e.x, e.y, '#ffffff', 3); } if (!G.manual) tone(300, 1200, .4, 'triangle', .06); }, step(q) { const u = clamp((1.7 - q.t) / 1.2, 0, 1); q.h = u < .55 ? Math.sin(u / .55 * Math.PI / 2) * 150 : u < .85 ? 150 + (calm ? 0 : Math.sin(W.time * 14) * 8) : 150 * (1 - ((u - .85) / .15) ** 2); for (const e of W.foes) if (e.tied && !e.dead) { e.ice = Math.max(e.ice || 0, .12); e.star = 0; } if (u < 1 || q.n) return; q.n = 1; q.h = 0; jolt(14); S.big(); W.punch = 1; for (const e of [...W.foes]) if (e.tied && !e.dead) { e.tied = 0; puff(e.x, e.y + e.r, '#e8d0a0', 6); W.fx.push({ k: 'star', x: e.x, y: e.y + 10, r: 54, a: rnd(TAU), t: .16, T: .16 }); duoHit(e, 72); if (!e.dead) afflict(e, 'stun'); for (const z of foesIn(70, e.x, e.y)) if (z !== e && !z.tied) duoHit(z, z.f.boss ? 26 : 18, 0, 0, { dot: 1 }); } }, off() { for (const e of W.foes) delete e.tied; },
    top(q) { for (const e of W.foes) if (e.tied && !e.dead) { const y = e.y - e.f.size * .5 - (q.h || 0); cx.strokeStyle = INK; cx.lineWidth = 4; for (const c of [INK, '#ffffff']) { cx.strokeStyle = c; cx.lineWidth = c === INK ? 4 : 1.8; cx.beginPath(); for (const k of [-10, 0, 10]) { cx.moveTo(e.x + k, y + 4); cx.lineTo(e.x + k * .7, y - 60); } cx.moveTo(e.x, y - 60); cx.lineTo(e.x, y - 700); cx.stroke(); } put('strings', 40, e.x, y - 62, { rot: calm ? 0 : Math.sin(W.time * 9 + e.wob) * .2 }); } } },
  time: { name: 'Daylight Savings', s: 'time stops, and all the damage comes due at once', ic: 'r_clock', T: 3.6, on() { for (const e of W.foes) e.bk = e.hp; if (!G.manual) tone(900, 220, .5, 'triangle', .06); }, step(q, b, dt) { for (const e of W.foes) { e.bk ??= e.hp; if (e.f.boss) e.slow = Math.max(e.slow || 0, .2); else { e.ice = Math.max(e.ice || 0, .12); e.star = 0; } } for (const s of W.bad) { s.x -= s.vx * dt * .9; s.y -= s.vy * dt * .9; } if (tickUlt(q, dt, .5) && !quiet('tick', .3)) tone(q.n % 2 ? 1300 : 1000, 900, .04, 'square', .05); }, off() { S.big(); jolt(10); ring(W.p.x, W.p.y, 520, '#ffe9a0', .5); let n = 0; for (const e of [...W.foes]) if (!e.dead) { const d = Math.min(150 * ultD(), Math.max(0, e.bk - e.hp) * (e.f.boss ? .4 : .7) + 16 * ultD()); delete e.bk; if (n++ < 12) say(e.x, e.y - e.r - 26, "Time's up!", '#ffe9a0', 1); hurtFoe(e, d, 0, 0, { big: 1, pal: 1 }); } },
    top(q, b) { const x = (W.p.x + b.x) / 2, y = (W.p.y + b.y) / 2 - 20, a = (calm ? 0 : W.time * 7); cx.globalAlpha = .34 * Math.min(1, q.t * 2); cx.strokeStyle = '#ffe9a0'; cx.lineWidth = 8; cx.beginPath(); cx.arc(x, y, 210, 0, TAU); cx.stroke(); cx.lineWidth = 10; cx.lineCap = 'round'; for (let i = 0; i < 12; i++) { const z = i / 12 * TAU; cx.beginPath(); cx.moveTo(x + Math.cos(z) * 178, y + Math.sin(z) * 178); cx.lineTo(x + Math.cos(z) * 194, y + Math.sin(z) * 194); cx.stroke(); } for (const [l, k] of [[160, 1], [100, .083]]) { cx.beginPath(); cx.moveTo(x, y); cx.lineTo(x + Math.cos(-a * k) * l, y + Math.sin(-a * k) * l); cx.stroke(); } cx.lineCap = 'butt'; cx.globalAlpha = 1; } },
  zap: { name: 'Graveyard Smash', s: 'dead hands grab and slap the whole crowd', ic: 'grave', T: 3.2, on(q) { q.H = []; }, step(q, b, dt) { for (const h of q.H) h.t -= dt; q.H = q.H.filter(h => h.t > 0); if (!tickUlt(q, dt, .13) || q.t < .4) return; const L = foesIn(470).filter(e => !q.H.some(h => hyp(h.x - e.x, h.y - e.y) < 40)), e = L.length ? L[Math.floor(rnd(Math.min(9, L.length)))] : null; const x = e ? e.x : W.p.x + rnd(-260, 260), y = e ? e.y + e.r * .5 : W.p.y + rnd(-200, 200); q.H.push({ x: Math.round(x), y: Math.round(y), t: .55, f: q.n % 2 ? 1 : -1 }); puff(x, y + 8, '#6a5a4a', 5); if (!quiet('grave', .07)) tone(rnd(110, 150), 60, .1, 'square', .07); for (const z of foesIn(46, x, y)) { duoHit(z, z.f.boss ? 15 : 13, 0, 0, { dot: 1, c: '#c8f0b0' }); if (!z.dead) afflict(z, 'stun'); } jolt(2); },
    low(q) { for (const h of q.H || []) { const u = 1 - h.t / .55, v = Math.sin(Math.min(1, u * 1.5) * Math.PI / 2) * Math.min(1, h.t / .55 * 4); cx.fillStyle = '#4a3a30'; cx.beginPath(); cx.ellipse(h.x, h.y + 8, 30 * v, 10 * v, 0, 0, TAU); cx.fill(); } }, top(q) { for (const h of q.H || []) { const u = 1 - h.t / .55, v = Math.sin(Math.min(1, u * 1.5) * Math.PI / 2) * Math.min(1, h.t / .55 * 4); put(partArt('claw', ''), 58, h.x, h.y + 12 - 34 * v, { rot: -Math.PI / 2 + (calm ? 0 : Math.sin(u * 16) * .22), fy: h.f, sx: v, a: Math.min(1, v * 1.6) }); } } },
  leaf: { name: 'Leaf Blower', s: 'a leafy tornado hoovers up the arena', ic: 'x_gale', T: 4.2, step(q, b, dt) { const m = hub(600, 120, q); if (m) { const l = hyp(m.x - q.x, m.y - q.y) || 1, v = Math.min(250 * dt, l); q.x += (m.x - q.x) / l * v; q.y += (m.y - q.y) / l * v; } for (const e of foesIn(170, q.x, q.y)) { if (e.f.boss) continue; const dx = q.x - e.x, dy = q.y - e.y, l = hyp(dx, dy) || 1, k = e.f.elite ? .4 : 1; e.x += (dx / l * 150 - dy / l * 330) * k * dt; e.y += (dy / l * 150 + dx / l * 330) * k * dt; keep(e, e.r); } if (tickUlt(q, dt, .25)) { for (const e of foesIn(120, q.x, q.y)) duoHit(e, e.f.boss ? 8 : 5.5, 0, 0, { dot: 1, big: 0, c: '#cfe48a' }); if (!quiet('blow', .3)) noise(500, 1100, .3, .1, .8); } }, off(q) { ring(q.x, q.y, 200, '#cfe48a', .4); puff(q.x, q.y, '#8fc04a', 24); duoBlast(q.x, q.y, 200, 30, 620); },
    top(q) { shadow(q.x, q.y + 26, 46); for (let i = 0; i < 7; i++) { const w = 26 + i * 15, y = q.y + 22 - i * 24, a = (calm ? 0 : W.time * 9) + i; for (const [c, l] of [[INK, 11], [i % 2 ? '#cfe48a' : '#8fc04a', 7]]) { cx.globalAlpha = .75; cx.strokeStyle = c; cx.lineWidth = l; cx.beginPath(); cx.ellipse(q.x + Math.sin(a * .4) * i * 2, y, w, w * .3, 0, a, a + 4.6); cx.stroke(); } put('leafy', 24, q.x + Math.cos(a) * w, y + Math.sin(a) * w * .3, { rot: a }); } cx.globalAlpha = 1; } },
  seam: { name: 'Pattern Recognition', s: 'a web of pink thread stitches the crowd', ic: 'hem_button', T: 1.65,
    step(q, b, dt) {
      if (!tickUlt(q, dt, .28)) return;
      const L = foesIn(325).slice(0, 12);
      for (const e of L) { W.fx.push({ k: 'zap', pts: [[W.p.x,W.p.y], [e.x,e.y]], x: W.p.x, y: W.p.y, t: .15, T: .15, c: '#f08da7' }); duoHit(e, 10); }
    } },
  stalk: { name: 'Bamboo for Two', s: 'a fan sends a ring of bamboo through the crowd', ic: 'bamboo_roll', T: 1.25,
    on(q) { q.x = W.p.x; q.y = W.p.y; q.r = 0; },
    step(q, b, dt) {
      const last = q.r; q.r = Math.min(355, q.r + 340 * dt);
      for (const e of W.foes) {
        const d = hyp(e.x - q.x, e.y - q.y);
        if (e.dead || e.down > 0 || e.bambooDuo || d - e.r > q.r || d + e.r < last) continue;
        e.bambooDuo = 1; duoHit(e, 31, (e.x - q.x) / (d || 1) * 350, (e.y - q.y) / (d || 1) * 350);
      }
    },
    low(q) { if (q.r >= 355) return; for (let i = 0; i < 16; i++) { const a = i * TAU / 16; put('bamboo_joint', 45, q.x + Math.cos(a) * q.r, q.y + Math.sin(a) * q.r, { rot: a }); } } },
  love: { pre: [['heartlet', 150], ['heartbit', 104]], name: 'Heartbreak Hotel', s: 'a giant heart pulls everyone in, then breaks', ic: 'heartlet', T: 3, on(q, b) { const m = hub(520, 190); q.x = m ? m.x : (W.p.x + b.x) / 2; q.y = m ? m.y : (W.p.y + b.y) / 2; q.up = 0; q.burst = 0; act(b, 'rise', .6); puff(q.x, q.y, '#ff9ac0', 16); },
    step(q, b, dt) { q.up = Math.min(1, q.up + dt * 3); q.burst = Math.max(0, q.burst - dt); if (q.n < 6) for (const e of foesIn(430, q.x, q.y)) if (!e.f.boss) { const l = hyp(q.x - e.x, q.y - e.y) || 1; if (l > e.r + 16) { const v = 300 * dt * q.up; e.x += (q.x - e.x) / l * v; e.y += (q.y - e.y) / l * v; } } if (!tickUlt(q, dt, .4) || q.n > 6) return;
      if (q.n < 6) { ring(q.x, q.y, 120 + q.n * 26, '#ff8fb8', .3); jolt(3); for (const t of [0, .12]) tone(92 - t * 120, 52, .13, 'sine', .32, t); for (const e of foesIn(150, q.x, q.y)) duoHit(e, 9, 0, 0, { dot: 1, big: 0, c: '#ff8fb8' }); return; }
      q.burst = .6; jolt(12); S.boom(); ring(q.x, q.y, 250, '#ff5a8a', .45); ring(q.x, q.y, 170, '#ffe0ea', .3); puff(q.x, q.y, '#ff7aa8', 22); duoBlast(q.x, q.y, 250, 92, 520); for (const e of foesIn(250, q.x, q.y)) afflict(e, 'stun'); },
    low(q) { if (q.n >= 6) return; cx.globalAlpha = .16 * q.up; cx.fillStyle = '#ff5a8a'; cx.beginPath(); cx.arc(q.x, q.y, 250, 0, TAU); cx.fill(); cx.globalAlpha = 1; },
    top(q) { const k = calm ? 1 : 1 + Math.max(0, Math.sin(W.time * 15.7)) * .13; if (q.n < 6) { shadow(q.x, q.y + 34, 40 * q.up); put('heartlet', 150, q.x, q.y - 46, { sx: q.up * k, sy: q.up * (2 - k), a: .85 }); return; } if (q.burst > 0) { const u = 1 - q.burst / .6; for (const s of [-1, 1]) put('heartbit', 104, q.x + s * (18 + u * 90), q.y - 46 + u * u * 50, { flip: s, rot: s * u * 1.3, a: Math.min(1, q.burst * 4) }); } } },
  year: { name: 'Zodiac Attack', s: 'all twelve animals of the year stampede', ic: 'cal', T: 3.4, step(q, b, dt) { if (!tickUlt(q, dt, .25) || q.n > 12) return; const [id, z] = ZODIAC[q.n - 1], m = hub(560) || W.p, a = Math.atan2(m.y - W.p.y, m.x - W.p.x) + (q.n % 2 ? 0 : Math.PI) + rnd(-.2, .2); jolt(2); if (!quiet('zoo', .1)) noise(300, 700, .12, .12, 1); gallop(id, a, 700 + q.n * 14, 19, { x: m.x, y: m.y, size: z, r: z * .5, ...(id === 'heo' ? { on(e) { if ((q.gems = (q.gems || 0) + 1) <= 8) W.drops.push({ id: 'ngoc', x: e.x, y: e.y, v: 1, vx: rnd(-140, 140), vy: rnd(-140, 140), t: 0 }); } } : {}) }); } },
  // không phải bạn thân: diễn theo vai
  guard: { name: 'Body Double', s: 'nothing gets near you for 3 seconds', ic: 'khien', T: 3, step(q, b, dt) { const p = W.p; p.inv = Math.max(p.inv, .1); for (const s of W.bad) if (s.t > 0 && hyp(s.x - p.x, s.y - p.y) < 130) { s.t = 0; sparks(s.x, s.y, rnd(TAU), 3, '#d8f4ff'); } if (!tickUlt(q, dt, .5)) return; for (const e of foesIn(130)) { const l = hyp(e.x - p.x, e.y - p.y) || 1; duoHit(e, 14, (e.x - p.x) / l * 620, (e.y - p.y) / l * 620); } }, low(q) { const p = W.p; cx.globalAlpha = .2; cx.fillStyle = '#8fd8ff'; cx.beginPath(); cx.arc(p.x, p.y, 130, 0, TAU); cx.fill(); cx.globalAlpha = .9 * Math.min(1, q.t * 2); cx.strokeStyle = '#d8f4ff'; cx.lineWidth = 5; cx.stroke(); cx.globalAlpha = 1; } },
  medic: { name: 'Second Opinion', s: 'you both heal 20%', ic: 'k_medic', T: .8, step(q, b, dt) { if (!tickUlt(q, dt, .3) || q.n > 1) return; heal(Math.max(1, Math.round(W.s.hp * .2))); b.hp = Math.min(b.hp0, b.hp + b.hp0 * .2); act(b, 'rise', .6); S.lute(); for (const o of [b, W.p]) { ring(o.x, o.y, 80, '#8df0b0', .4); puff(o.x, o.y, '#d8ffe0', 12); } W.fx.push({ k: 'zap', pts: [[b.x, b.y - 16], [W.p.x, W.p.y - 16]], x: b.x, y: b.y, t: .25, T: .25 }); } },
  fetch: { name: 'Fetch Quest', s: 'shakes loose gems out of every monster nearby', ic: 'ngoc', T: 1, step(q, b, dt) { if (!tickUlt(q, dt, .3) || q.n > 1) return; const L = foesIn(420).slice(0, 6 + Math.min(8, G.run.wave)); S.coin(); act(b, 'spin', .4); for (const e of L) { duoHit(e, 20); W.drops.push({ id: 'ngoc', x: e.x, y: e.y, v: 1, vx: rnd(-140, 140), vy: rnd(-140, 140), t: 0 }); } for (const o of W.drops) if (o.id === 'ngoc') o.pull = 1; } },
  ace: { name: 'Show-Off', s: 'dashes through nine monsters in one breath', ic: 'k_dodge', T: 1.3, hold: 1, step(q, b, dt) { if (!tickUlt(q, dt, .12) || q.n > 9) return; const L = foesIn(460).filter(e => hyp(e.x - b.x, e.y - b.y) > 30), e = L.length ? L[q.n * 5 % Math.min(L.length, 14)] : null; if (!e) return; const a = Math.atan2(e.y - b.y, e.x - b.x); W.fx.push({ k: 'slit', x: (b.x + e.x) / 2, y: (b.y + e.y) / 2, a, r: hyp(e.x - b.x, e.y - b.y) / 2 + 30, c: '#6fe0d0', t: .2, T: .2 }); b.x = e.x + Math.cos(a) * 24; b.y = e.y + Math.sin(a) * 24; keep(b, 26); b.face = Math.sign(Math.cos(a)) || 1; act(b, 'spin', .1); jolt(2); fireSound('katana'); duoHit(e, 42, Math.cos(a) * 200, Math.sin(a) * 200); } },
};
const duetReady = () => { const b = W?.buddy; return !!b && !b.down && !b.two && !W.gym; };
function duetGo() { // mình tung tuyệt chiêu thì bạn vào diễn cùng, mỗi wave một lần
  if (!duetReady()) return null; const b = W.buddy, d = duoKey(G.run), k = d || roleOf(b.id), D = DUETS[k]; b.two = 1; b.show = { k, t: D.T + .3, n: 0, tick: .3, x: b.x, y: b.y }; act(b, 'rise', .4); ring(b.x, b.y, 120, '#6fe0d0', .4); if (d) flag('acts', d); checkAch(); D.on?.(b.show, b); return D;
}
function stepDuet(b, dt) { const q = b.show; if (!q || W.over) return; const D = DUETS[q.k]; q.t -= dt; b.inv = Math.max(b.inv, .2); D.step?.(q, b, dt); if (q.t <= 0) { b.show = null; D.off?.(q, b); } }

/* ---------- vẽ ---------- */
const buddyList = list => { if (W.buddy) list.push([W.buddy.y + 22, 9, W.buddy]); };
function drawBuddyLow() {
  const b = W.buddy, p = W.p; if (!b) return; if (b.show) DUETS[b.show.k].low?.(b.show, b);
  if (b.down) return jobRing(b.x, b.y + 10, HELP, hyp(p.x - b.x, p.y - b.y) < HELP, b.rev, '#5fd08a');
  if (duoOn('time')) { cx.globalAlpha = .12; cx.fillStyle = '#b98aff'; cx.beginPath(); cx.arc(b.x, b.y, 170, 0, TAU); cx.fill(); cx.globalAlpha = 1; }
  if (duoOn('web')) { const d = hyp(p.x - b.x, p.y - b.y); if (d < WEB) for (const [w, c, a] of [[7, INK, .35], [3, '#f2f6ff', .95]]) { cx.globalAlpha = a; cx.strokeStyle = c; cx.lineWidth = w; cx.beginPath(); cx.moveTo(p.x, p.y + 4); cx.quadraticCurveTo((p.x + b.x) / 2, (p.y + b.y) / 2 + Math.max(0, 40 - d * .1) + (calm ? 0 : Math.sin(W.time * 7) * 5), b.x, b.y + 4); cx.stroke(); cx.globalAlpha = 1; } }
}
function drawBuddy(b) {
  if (b.down) { shadow(b.x, b.y + 22, 28); put(b.id + '@b', 60, b.x, b.y + 12, { flip: b.face, rot: -1.45 * b.face, a: .9 }); put('timmau', 24 + (calm ? 0 : Math.sin(W.time * 6) * 3), b.x, b.y - 34); return; }
  const q = pose(b), hop = (b.moving && !calm ? Math.abs(Math.sin(W.time * 12 + b.a)) * 5 : 0) + (b.show?.up || 0), near = ['tree', 'axes'].some(duoOn) && hyp(W.p.x - b.x, W.p.y - b.y) < NEARBY; shadow(b.x, b.y + 27, 21);
  cx.globalAlpha = .85; cx.strokeStyle = near ? '#ffd23f' : '#6fe0d0'; cx.lineWidth = 3; cx.beginPath(); cx.ellipse(b.x, b.y + 27, 25, 9, 0, 0, TAU); cx.stroke(); cx.globalAlpha = 1;
  const id = dress(gait(b.id, b, W.time + b.a), ''), o = { flip: b.face, sx: q.sx, sy: q.sy, rot: q.rot, a: b.inv > 0 && !b.flash && Math.sin(W.time * 40) > 0 ? .5 : 1 }; put(id, 60, b.x + q.x, b.y + q.y - hop, o); if (b.flash > 0) put(id, 60, b.x + q.x, b.y + q.y - hop, { ...o, white: '#ff6a5a', a: .7 });
  if (!b.show?.up) drawGuns(b, b.guns); if (b.hp < b.hp0) { cx.fillStyle = INK; cx.fillRect(b.x - 23, b.y - 50, 46, 8); cx.fillStyle = '#5fd08a'; cx.fillRect(b.x - 21, b.y - 48, 42 * clamp(b.hp / b.hp0, 0, 1), 4); }
}
function drawBuddyTop() { const b = W.buddy; if (b?.show) DUETS[b.show.k].top?.(b.show, b); if (b?.down && !W.over && hyp(b.x - W.p.x, b.y - W.p.y) > HELP + 50) wayTo(b.x, b.y, '#5fd08a'); }
const buddyTile = r => r.buddy ? `<button class="it pal" data-k="m" data-info="m:0" aria-label="${CHARS[r.buddy.id].name}, ${ROLES[roleOf(r.buddy.id)].name}" title="${CHARS[r.buddy.id].name}">${img(r.buddy.id, 100)}</button>` : '';
function buddyInfo(r) {
  const id = r.buddy.id, all = Object.values(r.dealt || {}).reduce((a, b) => a + b, r.buddy.d || 0), q = all ? Math.round((r.buddy.d || 0) / all * 100) : 0, R = ROLES[roleOf(id)], d = duoKey(r), D = DUETS[d || roleOf(id)], g = buddyGun(r), shop = G.phase === 'shop' && $('pause').hidden, set = bestSet(id), H = hands(r);
  const slot = (w, i) => w ? `<button class="slot lv${w.lv}${rarCls(w)}" ${i && shop ? `data-take="${i - 1}"` : 'disabled'} title="${gunName(w)}" aria-label="${i && shop ? 'Take back ' : ''}${gunName(w)} ${weaponRank(w)}">${img(gunPic(w), 100)}${rarPips(w)}${weaponStars(w)}${i ? fits(id, w.id) ? `<span class="upb">${ic('timmau', 'Full power')}</span>` : '' : `<span class="upb">${ic('i_lock', 'Their own weapon')}</span>`}</button>` : '<span class="slot none"></span>';
  return `${img(id, 130)}<h2>${CHARS[id].name}</h2><div class="slots hand">${[0, 1, 2].map(i => slot(g[i], i)).join('')}</div><p class="note">${ic('s_' + set)}<span>${H.length && shop ? '<b>Tap a weapon to take it back.</b> ' : H.length ? '' : '<b>Give them up to 2 of your weapons.</b> '}Full power with ${SETS[set].name}, 70% with the rest</span></p><div class="pals"><p class="ultp">${img(R.ic, 100)}<span><b>${R.name}</b>${R.s}${q ? `<br>${q}% of all damage this run` : ''}</span></p>${d ? `<p class="ultp">${img(lookOf(r), 100)}<span><b>${DUOS[d].name}</b>${DUOS[d].s}</span></p>` : ''}<p class="ultp">${img(D.ic, 100)}<span><b>${D.name}</b>Once a wave with your ultimate, ${D.s}</span></p></div>`;
}
const bestieRow = id => { const b = bestie(id); return b ? `<p class="ultp">${img(b.id, 100)}<span><b>${DUOS[b.k].name}</b>With ${CHARS[b.id].name}: ${DUOS[b.k].s}</span></p>` : ''; };
ACH.push({ id: 'plus', name: 'Plus One', s: 'Beat a boss with a friend still standing', ic: 'm_plus', need: 1, val: s => s.plus || 0, coin: 60 },
  { id: 'helped', name: 'Not on My Watch', s: 'Help a fallen friend up 10 times', ic: 'timmau', need: 10, val: s => s.helped || 0, coin: 80 },
  { id: 'duos', name: 'Better Together', s: 'Team up with 5 different best friends', ic: 'giong', need: 5, val: s => Object.keys(s.duos || {}).filter(k => DUOS[k]).length, coin: 150, gem: 5 },
  { id: 'hands', name: 'Take This', s: 'Have a friend carry 2 of your weapons', ic: 'riu', need: 1, val: s => s.hands || 0, coin: 60 },
  { id: 'acts', name: 'Dynamic Duo', s: 'Perform the double act of 7 best friend pairs', ic: 'swoon', need: 7, val: s => Object.keys(s.acts || {}).filter(k => DUOS[k]).length, coin: 200, gem: 8 });

HERO.m_plus = (p, o) => { // hiệp sĩ bàn tròn đi phát tướng thừa: mũ sắt lông đỏ, áo choàng có dấu cộng, tay cầm bảng danh sách
  const M = '#b8c4d8', D = '#7f8ca8', L = '#e8eef8', R = '#c8323a', G1 = '#f7c64a', K = '#f0c8a4'; p.fill('#7a1f34', C(20, 38, 45, 38, 53, 60, 34, 57, 12, 60)); legs(p, o, D, '#4a5470'); p.dy = o.b; arm(p, 44, 43, M, D);
  p.fill(M, C(22, 37, 43, 37, 46, 47, 42, 55, 23, 55, 19, 47)); p.fill('#fff6e0', P(24, 38, 41, 38, 42, 56, 23, 56)); p.fill(R, P(30, 41, 35, 41, 35, 45, 39, 45, 39, 50, 35, 50, 35, 54, 30, 54, 30, 50, 26, 50, 26, 45, 30, 45), { line: 0 });
  p.fill(R, C(33, 11, 28, 2, 36, -5, 50, -3, 57, 6, 55, 16, 49, 8, 41, 5)); p.fill('#e8606a', C(37, 6, 36, -1, 45, -1, 51, 5, 44, 3), { line: 0 });
  p.fill(M, C(18, 26, 18, 14, 26, 8, 40, 8, 47, 14, 47, 26, 45, 37, 34, 41, 21, 37), { soft: 1 }); p.fill(K, C(22, 23, 44, 23, 43, 34, 34, 38, 23, 34)); face(p, o, { eye: '#3a5a8a', brow: '#d8a040', lips: 0, brows: 1 }); p.fill('#d8a040', C(25, 34, 33, 32, 42, 34, 39, 38, 33, 36, 28, 38));
  p.fill(L, C(18, 22, 20, 12, 27, 8, 40, 8, 46, 13, 47, 22, 40, 20, 26, 20)); p.row(D, 21, 18, 24).row(G1, 21, 16, 24); p.dot(D, 24, 12, 30, 11, 36, 11, 42, 12);
  p.fill('#8a5a34', P(3, 35, 18, 33, 20, 53, 5, 55)); p.fill('#fff6dc', P(5, 38, 16, 36, 18, 51, 7, 53)); p.fill(D, P(8, 34, 14, 33, 14, 37, 8, 38)); for (let i = 0; i < 3; i++) { p.dot(i ? '#4f8a3a' : R, 8, 42 + i * 3, 9, 42 + i * 3); p.row('#a8987a', 11, 42 + i * 3, 5); } arm(p, 20, 44, M, D);
};
