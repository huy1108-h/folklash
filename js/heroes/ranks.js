// Hạng của tướng: không bốc thăm mà cày lên, đếm bằng số wave đã vượt với tướng đó (heroWaves trong meta.js).
// Tale (10 wave): khung xanh và màn ra sân. Legend (30): mở tài năng thứ tư. Myth (75): khung đỏ, ra sân hoành tráng, đi có vệt sao.
// Tài năng thứ tư là một lựa chọn thêm chứ không phải món cộng thêm: mỗi ván vẫn chỉ được chọn từng ấy lần.
const RANK_AT = [0, 10, 30, 75], RANK_GIFT = ['', 'A new frame and an entrance', 'A fourth talent', 'A red frame and a grand entrance'];
const heroRank = id => { const n = heroWaves(id); return n >= RANK_AT[3] ? 3 : n >= RANK_AT[2] ? 2 : n >= RANK_AT[1] ? 1 : 0; };
const talOpen = (r, i) => i < 3 || campOn(r) && heroRank(r.char) > 1; // Daily Tale và Tall Tales thì ai cũng như ai
const FOURTH = {
  giong: ['Big Eater', '+2% damage for every 10 max HP', { k: { belly: .02 } }, 'xoi'],
  tam: ['Rest in Petals', 'Getting hurt throws a ring of razor petals', { k: { rip: 8 } }, 'ev_petal'],
  thachsanh: ['Air Guitar', 'Songs hurt everyone who hears them and wipe enemy shots', { k: { riff: 12 } }, 'dan'],
  samurai: ['Cut and Run', 'A charged hit sends a flying cut through everyone behind', { k: { cutrun: 1 } }, 'katana'],
  viking: ['Bear a Grudge', '+4% damage for every hit taken this wave, up to 40%', { k: { grudge: .04 } }, 'i_dmg'],
  caoboi: ['Six Feet Under', 'The big shot explodes', { k: { bury: .5 } }, 'phao'],
  xacuop: ['Bug Bomb', 'Scarabs explode when they bite', { k: { bugBoom: 1 } }, 'phao'],
  ngokhong: ['Stunt Double', 'Getting hurt calls in a clone, once every 6 seconds', { k: { stunt: 5 } }, 'ngokhong'],
  lucha: ['Pinfall', 'Ramming stuns', { k: { floor: 1 } }, 'e_stun'],
  robin: ['Split the Arrow', 'Two weaker arrows fly along with every golden arrow', { k: { split3: .45 } }, 'ten'],
  gorgon: ['If Looks Could Kill', 'Stone monsters below 25% HP crumble', { k: { crumble: .25 } }, 'gaze'],
  dracula: ['Garlic Breath', 'Poisons everyone who comes too close', { st: { stink: 1 } }, 'e_poison'],
  piper: ['Rat Poison', 'Rat bites poison', { k: { ratPsn: 1 } }, 'e_poison'],
  baba: ['Family Size', 'Puddles are 40% wider', { k: { brewR: 40 } }, 'i_range'],
  anansi: ['All Tied Up', 'Loops hold monsters twice as long', { k: { silkHold: 1.2 } }, 'e_stun'],
  cuoi: ['Branch Office', 'Trees reach 35% farther', { k: { treeR: 45 } }, 'i_range'],
  curu: ['Instant Replay', 'The blast of a rewind goes off a second time', { k: { replay: 1 } }, 'undo'],
  charm: ['Loyal Fans', 'Charmed monsters stay 5 seconds longer', { k: { charmT: 5 } }, 'timmau'],
  seoul: ['Double Time', 'Drums land 25% more often', { k: { beat: -.6 } }, 'i_as'],
  zade: ['Happy Ending', 'Every fourth chapter heals 4 HP', { k: { taleHeal: 3 } }, 'timmau'],
  rip: ['Eight Hours Straight', 'Sleep one second longer and heal twice as fast', { k: { napHeal: 1.2, napMax: 1 } }, 'i_regen'],
  midas: ['Solid Investment', 'His touch hits 4 times as hard', { k: { gildDmg: 30 } }, 'i_dmg'],
  sisy: ['Volcanic Temper', 'The rolling boulder leaves fire behind', { k: { lava: 1 } }, 'hoama'],
  pino: ['Nosebleed', 'Pokes make monsters bleed', { k: { bleedy: 1 } }, 'e_bleed'],
  son: ['High Ground', 'Each step of the hill adds 4% more damage', { k: { hillPow: .04 } }, 'i_dmg'],
  thumb: ['Get Off My Horse', 'Every fall off a mount heals 2 HP', { k: { offHeal: 2 } }, 'i_regen'],
  frank: ['Body of Work', '+5% damage for each different monster he is made of', { k: { mash: .05 } }, 'grave'],
  cupid: ['Plenty of Fish', 'The heartbroken fall for the next monster right away', { k: { fish: 1 } }, 'carp'],
  hem: ['A Stitch in Time', 'Pull after standing still for 0.35 seconds', { k: { hemPause: -.2 } }, 'hem_needle'],
  bamboo: ['Joint Custody', 'Pick up loose joints from 56 away', { k: { bambooGrab: 20 } }, 'bamboo_joint'],
  hyde: ['Beside Himself', 'The best resting weapon keeps attacking', { k: { beside: 1 } }, 'facehyd'],
  bom: ['Windfall', 'A gust that hits 5 or more monsters drops a gem', { k: { windfall: 1 } }, 'ngoc'],
};
const FOURTH_NIGHT = {
  piper: ['Big Cheese', 'Traps are 35% wider', { k: { trapR: 40 } }, 'i_range'],
  baba: ['Power Yoga', 'Breathes in and out 40% faster', { k: { breath: -.45 } }, 'i_as'],
  dracula: ['Open Wider', 'Dentures are 30% wider', { k: { jawR: 35 } }, 'i_range'],
  sisy: ['Spare Me', 'Only 5 monsters needed for a Strike', { k: { bowlStrike: -2 } }, 'cup'],
  pino: ['Long Run', 'Swings every monster 2 seconds longer', { k: { pupT: 2 } }, 'mo_doll'],
  seoul: ['Regulars', 'The speed bonus goes up to 12 deliveries', { k: { comboMax: 4 } }, 'i_as'],
  rip: ['Overnight Success', 'The light burns twice as hard', { k: { beamDmg: 3.2 } }, 'i_dmg'],
  robin: ['Write-Off', 'Stamps finish off anyone below 25% HP', { k: { writeOff: .25 } }, 'q_last'],
};
for (const id in FOURTH) CHARS[id].tal[3] = FOURTH[id]; for (const id in FOURTH_NIGHT) NIGHTS[id].tal[3] = FOURTH_NIGHT[id];

/* ---------- tài năng thứ tư, trong trận ---------- */
const fourDmg = k => (k.belly ? k.belly * W.s.hp / 10 : 0) + (k.grudge ? Math.min(10, W.hits) * k.grudge : 0);
function fourHit(e, o, d, sure) { // đòn vừa trúng; d là sát thương trước khi nhân chí mạng
  const k = W.k; if (o.hot && k.bury && !o.done) { o.done = 1; ring(e.x, e.y, 100, '#ff8a3a', .3); W.fx.push({ k: 'flash', x: e.x, y: e.y, r: 70, t: .1, T: .1 }); puff(e.x, e.y, '#ffd23f', 9); jolt(5); S.boom(); for (const q of foesIn(100, e.x, e.y)) if (q !== e) { const l = hyp(q.x - e.x, q.y - e.y) || 1; hurtFoe(q, d * k.bury, (q.x - e.x) / l * 240, (q.y - e.y) / l * 240, { c: '#ffc07a' }); } }
  if (sure && k.cutrun && W.time - (W.cutT ?? -9) > .5) { W.cutT = W.time; const a = Math.atan2(e.y - W.p.y, e.x - W.p.x); shot({ id: 'song', x: W.p.x, y: W.p.y, vx: Math.cos(a) * 760, vy: Math.sin(a) * 760, rot: a, t: .7, dmg: d * 1.6, size: 96, r: 40, pierce: 99, hi: 1, o: { c: '#c8f0ff' } }); if (!quiet('cutrun', .1)) noise(1200, 4200, .16, .16, 2); }
  if (k.crumble && e.stone && e.ice > 0 && e.hp > 0 && e.hp < e.hp0 * k.crumble && !e.f.boss) { e.hp = 0; say(e.x, e.y - 34, 'Crumble!', '#e8e4f0'); }
}
function fourOuch() { // vừa mất máu
  const p = W.p, k = W.k; if (W.over || p.hp <= 0) return;
  if (k.rip) { const a0 = rnd(TAU); for (let i = 0; i < k.rip; i++) { const a = a0 + i / k.rip * TAU; shot({ id: 'ev_petal', x: p.x, y: p.y, vx: Math.cos(a) * 460, vy: Math.sin(a) * 460, rot: a, t: .75, dmg: 20 * ultD(), size: 36, r: 15, pierce: 4, o: { c: '#ffb3c8' } }); } if (!quiet('petals', .1)) noise(2400, 900, .16, .14, 2); }
  if (k.stunt && W.time >= (W.stuntT || 0)) { W.stuntT = W.time + 6; const a = rnd(TAU), c = { x: p.x + Math.cos(a) * 80, y: p.y + Math.sin(a) * 80, t: k.stunt, face: 1, a, guns: makeGuns(G.run) }; keep(c, 30); puff(c.x, c.y, '#fff', 12); W.clones.push(c); tally('cloned'); }
}
function riffOut(k, p) { swat(p.x, p.y, k.songR + 20, 0, 9); for (const e of foesIn(k.songR)) hurtFoe(e, k.riff * ultD(), 0, 0, { dot: 1, c: '#ffe15a' }); }
function replayAt(x, y) { const k = W.k; ring(x, y, 125, '#ffd23f', .4); puff(x, y, '#ff9a3d', 12); W.fx.push({ k: 'flash', x, y, r: 90, t: .12, T: .12 }); jolt(5); S.boom(); for (const e of foesIn(125, x, y)) { const l = hyp(e.x - x, e.y - y) || 1; hurtFoe(e, k.undoDmg * ultD(), (e.x - x) / l * 300, (e.y - y) / l * 300, { big: 1, burn: 1 }); } }
function stepRank(dt) {
  const p = W.p, L = W.replay; if (L) { L.t -= dt; if (L.t <= 0) { W.replay = null; if (!W.over) for (const [x, y] of L.at) replayAt(x, y); } }
  if (W.rk < 3 || !W.rk || calm || G.manual || !p.moving || (W.rkT = (W.rkT || 0) - dt) > 0) return; W.rkT = .07; W.fx.push({ k: 'dot', x: p.x - p.face * 8 + rnd(-10, 10), y: p.y + rnd(4, 28), vx: rnd(-14, 14), vy: rnd(-46, -12), r: rnd(2, 4.5), t: .55, c: pick(['#ff5a4a', '#ffd23f', '#fff0a0']) });
}

/* ---------- ra sân ---------- */
function rankIn(fresh) { // gọi khi vào wave; ván mở lại giữa trận thì chỉ giữ vệt sao
  const r = G.run, p = W.p; W.rk = r.vil || r.gym ? 0 : heroRank(r.char); if (!fresh || !W.rk || calm || r.room) return; const c = RAR[W.rk].c;
  act(p, 'rise', .5); for (let i = 0; i < W.rk; i++) W.fx.push({ k: 'ring', x: p.x, y: p.y + 20, r: 90 + i * 80, c: i ? '#ffe9b0' : c, t: .5 + i * .16, T: .5 + i * .16 }); puff(p.x, p.y + 16, c, 8 + W.rk * 6); if (W.rk > 1) sparks(p.x, p.y - 10, -1.57, 6 + W.rk * 3, '#ffe15a', 420); if (W.rk > 2) jolt(6);
}
function drawRankLow() { // cột sáng lúc ra sân, tính thẳng từ đồng hồ của wave
  if (!(W.rk > 1) || W.time > 1 || calm || W.over) return; const p = W.p, u = W.time, f = u < .12 ? u / .12 : 1 - (u - .12) / .88, w = (W.rk > 2 ? 62 : 44) * (1.25 - u * .8);
  for (const [m, a, c] of [[1, .28, RAR[W.rk].c], [.62, .4, '#ffd23f'], [.28, .7, '#fffbe0']]) { cx.globalAlpha = a * f; cx.fillStyle = c; cx.fillRect(p.x - w * m, p.y - 900, w * m * 2, 924); cx.beginPath(); cx.ellipse(p.x, p.y + 24, w * m, w * m * .34, 0, 0, Math.PI); cx.fill(); } cx.globalAlpha = 1;
}
function rankGlow(x, y, n, t) { // màn chọn tướng: vòng sáng dưới chân theo hạng
  const c = RAR[n].c; for (const [r, a] of n > 1 ? [[27, .3], [21, .55]] : [[21, .5]]) { sx.globalAlpha = a; sx.fillStyle = c; sx.beginPath(); sx.ellipse(x, y, r, r * .27, 0, 0, TAU); sx.fill(); }
  if (n > 1) for (let i = 0; i < n * 4; i++) { const u = calm ? hsh(i) : (t * (.28 + hsh(i) * .2) + hsh(i * 3)) % 1, q = Math.round(x + (hsh(i * 7) - .5) * 46); sx.globalAlpha = Math.sin(u * Math.PI) * .9; sx.fillStyle = i % 2 ? '#fff0a0' : c; sx.fillRect(q, Math.round(y - u * 54), i % 3 ? 1 : 2, i % 3 ? 1 : 2); } sx.globalAlpha = 1;
}

/* ---------- giao diện ---------- */
function rankNews(id, was) { // vừa lên hạng
  const n = heroRank(id); if (n > was) news.push({ ic: id, name: `${CHARS[id].name}: ${RAR[n].name}`, s: n === 2 ? `New talent: ${CHARS[id].tal[3][0]}` : RANK_GIFT[n] });
}
const rankRow = id => { const n = heroWaves(id), k = heroRank(id), to = RANK_AT[k + 1]; return `<div class="rank rar${k}">${rarTag(k) || `<span class="rtag rar0">${RAR[0].name}</span>`}${to ? `<span class="bar"><i style="width:${n / to * 100}%"></i><q>${n}/${to} waves</q></span><small>${ic('i_lock')}${RANK_GIFT[k + 1]}</small>` : `<small>${n} waves</small>`}</div>`; };
const talList = (c, id) => `<div class="tlist">${c.tal.map((q, i) => { const shut = i > 2 && heroRank(id) < 2; return `<div class="${shut ? 'shut' : ''}">${img(q[3], 100)}<span><b>${q[0]}${shut ? `<em>${ic('i_lock')}Legend rank</em>` : ''}</b>${q[1]}</span></div>`; }).join('')}</div>`;
