// Bạn đồng hành: Sir Plus ghé trước wave 2 và wave 5, mời một trong ba tướng đi cùng (kể cả tướng chưa mở).
// run.buddy: { id }, đi theo tới hết ván. Trong trận là W.buddy (dữ liệu thuần, nằm trong FROZEN): tự đi, tự đánh bằng vũ khí
// khởi đầu của nó. Gục thì đứng cạnh để đỡ dậy; hết wave mà vẫn nằm đó thì nó về nhà.
// Mỗi tướng có đúng một bạn thân: đi chung thì có thêm một chiêu riêng của cặp (DUOS).

const ROLES = {
  guard: { name: 'Bodyguard', s: 'Monsters go for them first', ic: 'i_armor', hp: 1.15, dmg: .8, who: ['giong', 'viking', 'lucha', 'son', 'sisy', 'thachsanh'] },
  medic: { name: 'Medic', s: 'Heals you when you stay close', ic: 'timmau', hp: .65, dmg: .8, who: ['tam', 'cuoi', 'curu', 'rip', 'baba', 'seoul'] },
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
  leaf: { two: ['cuoi', 'bom'], name: 'Leaf It to Me', s: 'Every 5 seconds your friend blows the crowd off you' },
  year: { two: ['ngokhong', 'charm'], name: 'Signs of Trouble', s: 'Your friend attacks 50% faster' },
};
const roleOf = id => Object.keys(ROLES).find(k => ROLES[k].who.includes(id)) || 'ace';
const duoOf = (a, b) => Object.keys(DUOS).find(k => a !== b && DUOS[k].two.includes(a) && DUOS[k].two.includes(b)) || '';
const bestie = id => { const k = Object.keys(DUOS).find(k => DUOS[k].two.includes(id)); return k ? { k, id: DUOS[k].two.find(q => q !== id) } : null; };
const duoKey = r => r.buddy ? duoOf(r.char, r.buddy.id) : '';
const duoOn = k => !!W.buddy && !W.buddy.down && duoKey(G.run) === k; // cặp k đang đi chung và bạn còn đứng
const NEARBY = 190, HELP = 78, WEB = 420;
function buddyStat(run, s) { const k = duoKey(run); if (k === 'noon') s.crit += .15; if (k === 'gold') s.cash += .2; }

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
  if (r.buddy && !(CHARS[r.buddy.id] && r.buddy.id !== r.char)) delete r.buddy; if (r.buddy) r.buddy = { id: r.buddy.id, d: Math.max(0, +r.buddy.d || 0) }; const b = r.fight?.buddy; if (b && !(r.buddy && b.id === r.buddy.id && goodGuns(b.guns) && isFinite(b.x + b.y + b.hp + b.hp0))) delete r.fight.buddy;
}
function openHire(r) { r.hired = r.wave; r.meet = { id: 'plus', q: 0, ord: [1, 2, 3], L: hireList(r) }; r.pick = 'meet'; openMeet(); }
// Không nằm trong danh sách người lạ bốc ngẫu nhiên, vì ông này có lịch riêng
Object.defineProperty(MEETS, 'plus', { enumerable: false, value: { name: 'Sir Plus', say: r => r.buddy ? `Trade ${CHARS[r.buddy.id].name} for someone else?` : 'We have too many heroes. Take one, please.', tip: 'They fight next to you until they get knocked out', o: r => (r.meet.L || hireList(r)).map(id => {
  const c = hirePrice(r, id), R = ROLES[roleOf(id)], d = duoOf(r.char, id); return { ic: id, b: CHARS[id].name, s: `<u>${ic(R.ic, R.name)}${R.s}</u>${d ? `<i><b>${DUOS[d].name}</b>${DUOS[d].s}</i>` : ''}<em>${ic('ngoc', 'Gems')}${c}</em>`, ok: r.cash >= c,
    go: () => { r.cash -= c; r.buddy = { id }; syncHp(r); if (d) flag('duos', d); S.up(); return { t: `${CHARS[id].name} is all yours. Please return them in one piece.`, ic: id }; } }; }) } });

/* ---------- trong trận ---------- */
const buddyGun = r => [{ id: CHARS[r.buddy.id].gun, lv: Math.min(4, 1 + Math.floor(r.wave / 3)), i: 0, t: .8, a: 0, swing: 0, away: 0 }];
function newBuddy(r) { const id = r.buddy.id, k = roleOf(id), hp = Math.round(W.s.hp * ROLES[k].hp); return { id, hero: id, x: W.p.x - 70, y: W.p.y + 26, vx: 0, vy: 0, hp, hp0: hp, face: 1, a: rnd(TAU), inv: 1.5, flash: 0, down: 0, rev: 0, job: 3, duo: 3, side: 1, guns: buddyGun(r) }; }
function moveBuddy(b, dt) {
  const p = W.p, w = WEAPONS[b.guns[0].id], guard = roleOf(b.id) === 'guard', lead = guard ? 270 : 200, want = w.melee ? Math.max(30, w.range * .55) : Math.min(210, w.range * .6); let x = 0, y = 0;
  const pull = (u, v, k) => { const l = hyp(u - b.x, v - b.y) || 1; x += (u - b.x) / l * k; y += (v - b.y) / l * k; }, far = hyp(p.x - b.x, p.y - b.y), e = nearest(b.x, b.y, 480);
  if (far > lead) pull(p.x, p.y, 1.6 + (far - lead) / 90); else if (far < 46) pull(p.x, p.y, -.5);
  if (e) { const gap = hyp(e.x - b.x, e.y - b.y) - e.r; if (gap < want * .7) pull(e.x, e.y, w.melee ? -.7 : -1.3); else if (gap > want && far < lead) pull(e.x, e.y, 1); else { const l = gap + e.r; x += -(e.y - b.y) / l * .45 * b.side; y += (e.x - b.x) / l * .45 * b.side; } }
  if (roleOf(b.id) === 'fetch') { let q = null, m = 380; for (const o of W.drops) { const l = hyp(o.x - b.x, o.y - b.y); if (o.id === 'ngoc' && !o.pull && l < m && hyp(o.x - p.x, o.y - p.y) < 420) { m = l; q = o; } } if (q) pull(q.x, q.y, 1.5); }
  for (const h of W.haz) if (!h.safe && !h.ray && hyp(h.x - b.x, h.y - b.y) < h.r + 26) pull(h.x + .1, h.y + .1, -2.6);
  const l = hyp(x, y), sp = far > 430 ? 420 : 222, k = l > .25 ? sp / Math.max(1, l) : 0, q = Math.min(1, 9 * dt); b.vx += (x * k - b.vx) * q; b.vy += (y * k - b.vy) * q; b.x += b.vx * dt; b.y += b.vy * dt;
  const ox = b.x, oy = b.y; keep(b, 26); if (ox !== b.x || oy !== b.y) b.side *= -1; b.moving = hyp(b.vx, b.vy) > 34; if (Math.abs(b.vx) > 34 && !b.atk) b.face = Math.sign(b.vx);
}
function stepBuddy(dt) {
  const r = G.run, p = W.p; if (!r.buddy || W.gym) return; const b = W.buddy ||= newBuddy(r), role = roleOf(b.id), k = duoKey(r); b.flash = Math.max(0, b.flash - dt); b.inv = Math.max(0, b.inv - dt); tickPose(b, dt); const far = hyp(p.x - b.x, p.y - b.y);
  if (b.down) { const on = far < HELP; b.rev = clamp(b.rev + (on ? dt / 1.5 : -dt / 5), 0, 1); if (on && !quiet('help', .25)) tone(420 + 420 * b.rev, 520 + 420 * b.rev, .08, 'square', .03); if (b.rev >= 1) { buddyUp(b, .6); tally('helped'); checkAch(); } return; }
  moveBuddy(b, dt); for (const g of b.guns) stepGun(g, dt * (k === 'year' ? 1.5 : 1), b, ROLES[role].dmg);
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
  else if (k === 'time') { b.duo = .25; for (const e of foesIn(170, b.x, b.y)) afflict(e, 'slow'); }
}
const buddyDmg = () => duoOn('axes') && hyp(W.p.x - W.buddy.x, W.p.y - W.buddy.y) < NEARBY ? .2 : 0;
function buddyKill() { if (!duoOn('dead')) return; const b = W.buddy; if ((b.n = (b.n || 0) + 1) % 15) return; heal(Math.max(1, Math.round(W.s.hp * .04))); b.hp = Math.min(b.hp0, b.hp + b.hp0 * .1); puff(b.x, b.y, '#ff6a7a', 6); }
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
  const b = W.buddy; if (!b || !run.buddy) return; if (b.down) { toast(`${CHARS[b.id].name} went home to rest`); delete run.buddy; syncHp(run); }
}
const buddyWin = () => { if (W.buddy && !W.buddy.down) peak('plus', 1); };

/* ---------- vẽ ---------- */
const buddyList = list => { if (W.buddy) list.push([W.buddy.y + 22, 9, W.buddy]); };
function drawBuddyLow() {
  const b = W.buddy, p = W.p; if (!b) return;
  if (b.down) return jobRing(b.x, b.y + 10, HELP, hyp(p.x - b.x, p.y - b.y) < HELP, b.rev, '#5fd08a');
  if (duoOn('time')) { cx.globalAlpha = .12; cx.fillStyle = '#b98aff'; cx.beginPath(); cx.arc(b.x, b.y, 170, 0, TAU); cx.fill(); cx.globalAlpha = 1; }
  if (duoOn('web')) { const d = hyp(p.x - b.x, p.y - b.y); if (d < WEB) for (const [w, c, a] of [[7, INK, .35], [3, '#f2f6ff', .95]]) { cx.globalAlpha = a; cx.strokeStyle = c; cx.lineWidth = w; cx.beginPath(); cx.moveTo(p.x, p.y + 4); cx.quadraticCurveTo((p.x + b.x) / 2, (p.y + b.y) / 2 + Math.max(0, 40 - d * .1) + (calm ? 0 : Math.sin(W.time * 7) * 5), b.x, b.y + 4); cx.stroke(); cx.globalAlpha = 1; } }
}
function drawBuddy(b) {
  if (b.down) { shadow(b.x, b.y + 22, 28); put(b.id + '@b', 60, b.x, b.y + 12, { flip: b.face, rot: -1.45 * b.face, a: .9 }); put('timmau', 24 + (calm ? 0 : Math.sin(W.time * 6) * 3), b.x, b.y - 34); return; }
  const q = pose(b), hop = b.moving && !calm ? Math.abs(Math.sin(W.time * 12 + b.a)) * 5 : 0, near = ['tree', 'axes'].some(duoOn) && hyp(W.p.x - b.x, W.p.y - b.y) < NEARBY; shadow(b.x, b.y + 27, 21);
  cx.globalAlpha = .85; cx.strokeStyle = near ? '#ffd23f' : '#6fe0d0'; cx.lineWidth = 3; cx.beginPath(); cx.ellipse(b.x, b.y + 27, 25, 9, 0, 0, TAU); cx.stroke(); cx.globalAlpha = 1;
  const id = dress(gait(b.id, b, W.time + b.a), ''), o = { flip: b.face, sx: q.sx, sy: q.sy, rot: q.rot, a: b.inv > 0 && !b.flash && Math.sin(W.time * 40) > 0 ? .5 : 1 }; put(id, 60, b.x + q.x, b.y + q.y - hop, o); if (b.flash > 0) put(id, 60, b.x + q.x, b.y + q.y - hop, { ...o, white: '#ff6a5a', a: .7 });
  drawGuns(b, b.guns); if (b.hp < b.hp0) { cx.fillStyle = INK; cx.fillRect(b.x - 23, b.y - 50, 46, 8); cx.fillStyle = '#5fd08a'; cx.fillRect(b.x - 21, b.y - 48, 42 * clamp(b.hp / b.hp0, 0, 1), 4); }
}
function drawBuddyTop() { const b = W.buddy; if (b?.down && !W.over && hyp(b.x - W.p.x, b.y - W.p.y) > HELP + 50) wayTo(b.x, b.y, '#5fd08a'); }
const buddyTile = r => r.buddy ? `<button class="it pal" data-k="m" data-info="m:0" aria-label="${CHARS[r.buddy.id].name}, ${ROLES[roleOf(r.buddy.id)].name}" title="${CHARS[r.buddy.id].name}">${img(r.buddy.id, 100)}</button>` : '';
function buddyInfo(r) { const id = r.buddy.id, all = Object.values(r.dealt || {}).reduce((a, b) => a + b, r.buddy.d || 0), q = all ? Math.round((r.buddy.d || 0) / all * 100) : 0, R = ROLES[roleOf(id)], d = duoKey(r), g = buddyGun(r)[0]; return `${img(id, 130)}<h2>${CHARS[id].name}</h2><p class="ultp">${img(R.ic, 100)}<span><b>${R.name}</b>${R.s}</span></p>${d ? `<p class="ultp">${img(r.char, 100)}<span><b>${DUOS[d].name}</b>${DUOS[d].s}</span></p>` : ''}<p class="ultp">${img(g.id, 100)}<span><b>${WEAPONS[g.id].name}</b>Level ${g.lv}, up every 3 waves${q ? `<br>${q}% of all damage this run` : ''}</span></p>`; }
const bestieRow = id => { const b = bestie(id); return b ? `<p class="ultp">${img(b.id, 100)}<span><b>${DUOS[b.k].name}</b>With ${CHARS[b.id].name}: ${DUOS[b.k].s}</span></p>` : ''; };
ACH.push({ id: 'plus', name: 'Plus One', s: 'Beat a boss with a friend still standing', ic: 'm_plus', need: 1, val: s => s.plus || 0, coin: 60 },
  { id: 'helped', name: 'Not on My Watch', s: 'Help a fallen friend up 10 times', ic: 'timmau', need: 10, val: s => s.helped || 0, coin: 80 },
  { id: 'duos', name: 'Better Together', s: 'Team up with 5 different best friends', ic: 'giong', need: 5, val: s => Object.keys(s.duos || {}).filter(k => DUOS[k]).length, coin: 150, gem: 5 });

HERO.m_plus = (p, o) => { // hiệp sĩ bàn tròn đi phát tướng thừa: mũ sắt lông đỏ, áo choàng có dấu cộng, tay cầm bảng danh sách
  const M = '#b8c4d8', D = '#7f8ca8', L = '#e8eef8', R = '#c8323a', G1 = '#f7c64a', K = '#f0c8a4'; p.fill('#7a1f34', C(20, 38, 45, 38, 53, 60, 34, 57, 12, 60)); legs(p, o, D, '#4a5470'); p.dy = o.b; arm(p, 44, 43, M, D);
  p.fill(M, C(22, 37, 43, 37, 46, 47, 42, 55, 23, 55, 19, 47)); p.fill('#fff6e0', P(24, 38, 41, 38, 42, 56, 23, 56)); p.fill(R, P(30, 41, 35, 41, 35, 45, 39, 45, 39, 50, 35, 50, 35, 54, 30, 54, 30, 50, 26, 50, 26, 45, 30, 45), { line: 0 });
  p.fill(R, C(33, 11, 28, 2, 36, -5, 50, -3, 57, 6, 55, 16, 49, 8, 41, 5)); p.fill('#e8606a', C(37, 6, 36, -1, 45, -1, 51, 5, 44, 3), { line: 0 });
  p.fill(M, C(18, 26, 18, 14, 26, 8, 40, 8, 47, 14, 47, 26, 45, 37, 34, 41, 21, 37), { soft: 1 }); p.fill(K, C(22, 23, 44, 23, 43, 34, 34, 38, 23, 34)); face(p, o, { eye: '#3a5a8a', brow: '#d8a040', lips: 0, brows: 1 }); p.fill('#d8a040', C(25, 34, 33, 32, 42, 34, 39, 38, 33, 36, 28, 38));
  p.fill(L, C(18, 22, 20, 12, 27, 8, 40, 8, 46, 13, 47, 22, 40, 20, 26, 20)); p.row(D, 21, 18, 24).row(G1, 21, 16, 24); p.dot(D, 24, 12, 30, 11, 36, 11, 42, 12);
  p.fill('#8a5a34', P(3, 35, 18, 33, 20, 53, 5, 55)); p.fill('#fff6dc', P(5, 38, 16, 36, 18, 51, 7, 53)); p.fill(D, P(8, 34, 14, 33, 14, 37, 8, 38)); for (let i = 0; i < 3; i++) { p.dot(i ? '#4f8a3a' : R, 8, 42 + i * 3, 9, 42 + i * 3); p.row('#a8987a', 11, 42 + i * 3, 5); } arm(p, 20, 44, M, D);
};
