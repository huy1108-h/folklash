// Mỗi map một đội quái riêng (đợt 133): map nào ra con nào, từ wave nào, và 41 loại quái mới. Hình vẽ ở js/art/crew.js.
// men: [quái, có từ wave thứ mấy (đếm từ 0), hay gặp tới đâu]. big: con to. small: con nhỏ cho wave Small Fry. back: tay bắn của đội Wall Street. champs: hai tinh anh thay phiên.
const CASTS = {
  drum: { men: [['cuongthi', 0, 3], ['matroi', 0, 2], ['lion', 1, 2], ['magpie', 1, .5], ['ptiger', 2, 2], ['tho', 3, .8], ['terra', 4, 2], ['dokk', 4, 2]], big: 'chantinh', small: 'matroi', back: 'dokk', champs: ['golem', 'nhannguu'] },
  fjord: { men: [['wolf', 0, 3], ['puffin', 0, 1], ['oar', 1, 2], ['snow', 2, 2], ['chill', 3, 1.5]], big: 'troll', small: 'puffin', back: 'snow', champs: ['rider', 'cerb'] },
  sands: { men: [['mummy', 0, 3], ['dung', 0, 1.6], ['asp', 1, 1.3], ['scat', 2, 2], ['sandw', 3, 1]], big: 'sphinx', small: 'dung', back: 'asp', champs: ['nhannguu', 'moai'] },
  crater: { men: [['imp', 0, 3], ['chick', 0, 2], ['sala', 1, 2], ['dino', 2, 2], ['volc', 3, 1.5]], big: 'trex', small: 'chick', back: 'volc', champs: ['cerb', 'golem'] },
  lagoon: { men: [['kappa', 0, 2.2], ['jelly', 0, 1], ['crab', 1, 2], ['blow', 2, 2], ['siren', 3, 1.2]], big: 'kraken', small: 'jelly', back: 'siren', champs: ['moai', 'nhannguu'] },
  sky: { men: [['alebrije', 0, 3], ['skull', 0, 2], ['cact', 1, 1.5], ['pinata', 2, 1.6], ['axo', 3, 1.5]], big: 'arma', small: 'skull', back: 'axo', champs: ['moai', 'golem'] },
  vault: { men: [['jarman', 0, 2], ['change', 0, 2], ['blade', 1, 2], ['carpet', 2, 2], ['skey', 3, 1.3]], big: 'rocky', small: 'jarman', back: 'skey', champs: ['golem', 'cerb'] },
  woods: { men: [['puffy', 0, 3], ['doll', 0, 1.5], ['bingo', 1, 2], ['stump', 2, 2], ['banshee', 3, 1.5]], big: 'mobil', small: 'puffy', back: 'banshee', champs: ['rider', 'cerb'] },
  market: { men: [['mada', 0, 3], ['mosq', 0, 1], ['nana', 1, 1.7], ['bait', 2, 2], ['fishy', 3, 1.2]], big: 'buff', small: 'mosq', back: 'fishy', champs: ['nhannguu', 'moai'] },
  torii: { men: [['tanuki', 0, 2], ['duyeu', 0, 1.7], ['mochi', 1, 2], ['neck', 2, 2], ['wheel', 3, 2], ['fallg', 4, 1.7]], big: 'oni', small: 'tanuki', back: 'duyeu', champs: ['golem', 'rider'] },
  court: { men: [['pawn', 0, 3], ['tea', 0, 1.5], ['hatt', 1, 1.2], ['knave', 2, 2], ['grin', 3, 2]], big: 'humpty', small: 'pawn', back: 'tea', champs: ['nhannguu', 'rider'] },
  splash: { men: [['stick', 0, 3], ['carpe', 0, 2], ['strng', 1, 1.3], ['croak', 2, 2], ['fanfa', 3, 1.5]], big: 'dragp', small: 'stick', back: 'fanfa', champs: ['moai', 'golem'] },
  loa: { men: [['goose', 0, 3], ['clayp', 0, 1.2], ['snail', 1, 1.6], ['wallf', 2, 1.3], ['roost', 3, .8], ['spyy', 3, .7]], big: 'rampg', small: 'clayp', back: 'snail', champs: ['cerb', 'nhannguu'] },
};
// odd: con này biến hình hay có đồng bọn riêng nên không bị truy nã, không nhặt vũ khí, không bị dời đi. fit: vẫn có thể mang biến dị. max: cùng lúc nhiều nhất mấy con. flock: ra sân cả bầy. meek: chạm vào không đau.
const NEWMEN = {
  ptiger: ['Easy Tiger', 'All roar until you poke it', 21, 92, 7, 21, 80, 2, { tell: 210, odd: 1 }, '#ffb03a'], ptiger0: ['Crumpled Tiger', '', 21, 118, 2, 15, 50, 2, { odd: 1 }, '#ffb03a'],
  puffin: ['Huffin’ Puffin', 'Belly-slides in threes. Cannot brake', 8, 118, 4, 14, 48, 1, { flock: 3, fit: 1 }, '#3a4566'],
  oar: ['Oar Else', 'Swings its oar and bats you away', 22, 76, 6, 20, 68, 3, { fit: 1 }, '#7fa8a0'],
  chill: ['Brr-serker', 'You walk slower near it', 25, 54, 6, 21, 66, 3, { fit: 1, max: 3 }, '#a8e0f8'],
  troll: ['Troll Toll', 'Bump into it and pay a toll in gems', 88, 66, 9, 31, 106, 6, { elite: 1 }, '#6a8a9a'],
  dung: ['Dung Ho', 'Its ball grows, then it kicks', 16, 84, 5, 18, 56, 2, { fit: 1 }, '#2f5a6a'],
  asp: ['Asp Me Later', 'Spits puddles of venom', 17, 66, 5, 19, 66, 2, { fit: 1, max: 3 }, '#4a9a5a'],
  sandw: ['Sand Witch', 'Moves faraway monsters next to you', 24, 62, 5, 20, 72, 3, { max: 2 }, '#e0b870'],
  sphinx: ['Sphinx Twice', 'Two beams. The second knows where you ran', 86, 48, 8, 33, 112, 6, { elite: 1 }, '#d8a85a'],
  chick: ['Rise and Shine', 'Leaves an egg. Smash it before it hatches', 10, 108, 5, 17, 52, 1, { odd: 1 }, '#ffc93a'], chick0: ['Rise and Shine', '', 12, 1, 0, 17, 46, 2, { odd: 1, still: 1, max: 9 }, '#ff7a3a'],
  volc: ['Blew Its Top', 'Lobs four hot rocks around you', 27, 52, 6, 21, 68, 3, { fit: 1, max: 3 }, '#8a4a40'],
  dino: ['Dino-Might', 'Tough in front, dynamite in the back', 27, 70, 8, 22, 80, 3, { fit: 1, tell: 200, hook: 1 }, '#5a9a8a'],
  trex: ['T. Wrecks', 'Its roar makes the others run', 92, 78, 11, 32, 114, 6, { elite: 1, tell: 230 }, '#8a5a8a'],
  jelly: ['So Jelly', 'A live wire runs between two of them', 13, 74, 5, 17, 56, 1, { flock: 2, fit: 1 }, '#5fd8a0'],
  siren: ['Sea Sharp', 'High notes slow your attacks', 21, 60, 5, 19, 68, 3, { fit: 1, max: 4 }, '#e8486a'],
  blow: ['Blown Out of Proportion', 'Swells when hit, then bursts into spikes', 28, 70, 7, 18, 54, 3, { hook: 1 }, '#ffcf4a'],
  kraken: ['Get Kraken', 'Slams three long arms', 88, 52, 9, 32, 112, 6, { elite: 1 }, '#c8486a'],
  skull: ['Sugar Rush', 'Faster and faster, then dizzy', 12, 84, 6, 18, 54, 2, { fit: 1 }, '#fff0e8'],
  cact: ['Free Hugs', 'Jumps on you and will not let go', 22, 78, 6, 19, 66, 2, { fit: 1, tell: 150 }, '#5fae4a'],
  axo: ['Axolotl Questions', 'Grows back if you leave it alone', 25, 68, 6, 20, 64, 3, { fit: 1, hook: 1, max: 6 }, '#ffa8c0'],
  arma: ['Roll Model', 'Curls up and bounces three times', 78, 66, 8.5, 30, 96, 6, { elite: 1, tell: 420, hook: 1 }, '#d8a04a'],
  change: ['Loose Change', 'Breaks into coins that stack up again', 14, 74, 6, 19, 60, 0, { odd: 1 }, '#ffc93a'], change0: ['Loose Change', '', 5, 142, 2, 11, 30, 1, { odd: 1, meek: 1 }, '#ffc93a'],
  blade: ['Cutting Edge', 'Flies in a big curve, like a boomerang', 17, 88, 7, 19, 62, 2, { fit: 1 }, '#8a9ab8'],
  skey: ['Skeleton Key', 'Padlocks one of your weapons', 22, 64, 5, 18, 70, 3, { fit: 1, max: 2 }, '#e8c05a'],
  rocky: ['Roc and Roll', 'Flies over you and drops boulders', 80, 74, 9, 32, 114, 6, { elite: 1 }, '#8a4a3a'],
  doll: ['Full of Herself', 'Open her up. There is another one', 15, 68, 6, 21, 72, 1, { odd: 1 }, '#d8322a'], doll0: ['Full of Herself', '', 9, 96, 5, 17, 72, 1, { odd: 1 }, '#3a7ac8'],
  mobil: ['Mobile Home', 'Sits down and lets monsters out', 98, 60, 9, 32, 116, 6, { elite: 1 }, '#8a4a7a'],
  mosq: ['Buzz Kill', 'Bites, heals itself and flies off', 7, 136, 3, 14, 44, 1, { flock: 2, fit: 1 }, '#5a5470'],
  nana: ['Going Bananas', 'Drops peels. You know what happens', 15, 116, 5, 18, 66, 2, { fit: 1 }, '#ffd83a'],
  fishy: ['Something Fishy', 'The smell slows your attacks', 26, 54, 6, 20, 70, 3, { fit: 1, max: 3 }, '#a85a34'],
  buff: ['No Bull', 'Long curved charges, mud everywhere', 90, 66, 11, 33, 114, 6, { elite: 1, tell: 420 }, '#5a5a70'],
  fallg: ['Fall Guy', 'Gets back up three times', 12, 82, 6, 20, 60, 3, { again: 3, odd: 1 }, '#d8322a'],
  oni: ['Oni Joking', 'The first circle is a joke. The second is not', 92, 68, 9.5, 32, 116, 6, { elite: 1 }, '#e0483a'],
  tea: ['Tempest in a Teapot', 'Spins and sprays hot tea', 17, 66, 5, 20, 62, 2, { fit: 1 }, '#e8e4f8'],
  hatt: ['Drop of a Hat', 'Three hats. Only one throws cards', 17, 74, 5, 19, 72, 2, { odd: 1, max: 2 }, '#3a7a5a'], hatt0: ['Empty Hat', '', 6, 74, 2, 19, 72, 0, { odd: 1, meek: 1 }, '#3a7a5a'],
  grin: ['Grin Reaper', 'Fades to a smile and strikes from behind', 22, 82, 7, 19, 70, 3, { odd: 1 }, '#c05ac8'], grin0: ['Grin Reaper', '', 22, 170, 7, 19, 70, 3, { odd: 1, meek: 1, hook: 1 }, '#c05ac8'],
  humpty: ['All Cracked Up', 'Three big hops. Mind the yolk', 86, 62, 9.5, 33, 108, 6, { elite: 1 }, '#fff4dc'],
  carpe: ['Carpe Diem', 'Leaps right over your head', 15, 92, 6, 19, 60, 2, { fit: 1 }, '#ff8a3a'],
  strng: ['Strings Attached', 'Ties you to it for a while', 21, 72, 6, 19, 70, 3, { odd: 1, max: 2 }, '#3aa06a'],
  fanfa: ['Fan Mail', 'Blows you away', 22, 62, 5, 20, 68, 3, { fit: 1, max: 4 }, '#ff7a9a'],
  dragp: ['What a Drag', 'A very long dragon. Every part hurts', 94, 84, 9, 30, 98, 6, { elite: 1, tell: 330 }, '#3ab86a'],
  clayp: ['Clay Pigeon', 'Flies over walls, then dives', 9, 104, 5, 15, 48, 1, { flock: 2, fit: 1, tell: 190 }, '#d8794a'],
  goose: ['Goose Bumps', 'Bumps you far away. Honks about it', 16, 98, 5.5, 18, 62, 2, { fit: 1 }, '#fbf6ea'],
  snail: ['Snail Mail', 'Its letters find you, but not through walls', 24, 52, 6, 20, 66, 3, { fit: 1, max: 3 }, '#7aa8ec'],
  wallf: ['Wallflower', 'Grows on the walls and rides along', 20, 0, 6, 18, 60, 2, { odd: 1, still: 1, max: 5 }, '#ff9ac8'],
  roost: ['Cock-a-Doodle-Doom', 'One crow and all the walls turn', 26, 74, 6, 20, 68, 3, { fit: 1, max: 2 }, '#fffaf0'],
  spyy: ['Inside Job', 'Steals the trigger of the great crossbow', 22, 102, 5, 18, 66, 3, { odd: 1, meek: 1, guide: 1, max: 1 }, '#4a4a74'],
  rampg: ['Rampage', 'Charges right through the walls', 90, 60, 10, 33, 116, 6, { elite: 1, breach: 1, tell: 440 }, '#8a92a8'],
};
for (const [id, [name, s, hp, spd, dmg, r, size, cash, o, c]] of Object.entries(NEWMEN)) { FOES[id] = { name, s, hp, spd, dmg, r, size, cash, k: 1.1, mind: id, ...o }; FOECOL[id] = c; }

const NOCOUNT = ['chick0', 'change0', 'doll0', 'hatt0']; // mảnh vỡ, đồ giả: sổ quái đã đếm con chính rồi
const homies = m => [...crewOf(m).men.map(q => q[0]), crewOf(m).big, MAPS[m].boss]; // ai ở map này, cho màn chọn map
function homeOf(k) { const L = Object.keys(CASTS).filter(m => homies(m).includes(k) || CASTS[m].champs.includes(k)).map(m => MAPS[m].name); return L.length > 2 ? `${L.length} maps` : L.join(', '); }

/* ---------- ra sân ---------- */
const crewOf = m => CASTS[m] || CASTS.drum, guestMap = run => deep(run.wave) > 0 ? bossMaps(run, LAST + Math.ceil(deep(run.wave) / 5) * 5)[0] : ''; // Endless: đội của map trùm sắp tới kéo qua chơi
const castMen = (run, w) => [crewOf(run.map), CASTS[guestMap(run)]].flatMap((C, i) => (C?.men || []).filter(q => w >= q[1] && !(i && guestMap(run) === run.map)).map(q => [q[0], q[2] * (i ? .5 : 1)]));
function castPick(run, w) {
  const C = crewOf(run.map); if (omenIs('wisps')) return C.small; if (omenIs('ogres')) return C.big; if (w >= 2 && Math.random() < .012 + .0015 * w) return C.big;
  const L = castMen(run, w).filter(([id]) => !FOES[id].max || W.foes.filter(e => e.id === id && !e.dead).length < FOES[id].max); let n = rnd(L.reduce((a, q) => a + q[1], 0)); for (const [id, k] of L) if ((n -= k) <= 0) return id; return C.men[0][0];
}
function sendIn(id) { // đánh dấu X; con nào đi bầy thì cả bầy nở cạnh nhau
  mark(id); const m = W.marks[W.marks.length - 1], n = omenIs('wisps') ? 1 : FOES[id].flock || 1; for (let i = 1; i < n && W.foes.length + W.marks.length < CFG.maxFoes; i++) { const a = i * 2.4 + m.x, o = { id, x: m.x + Math.cos(a) * 58, y: m.y + Math.sin(a) * 58, t: m.t + i * .12 }; keep(o, 24); W.marks.push(o); }
}
const champPair = run => { const g = CASTS[guestMap(run)]; return [...crewOf(run.map).champs, ...(g ? g.champs : [])]; };
function hatched(e, m) { // vừa nở từ dấu X
  if (m.hk) e.hp *= m.hk; if (omenIs('wisps') && !e.f.elite) e.hp = e.hp0 *= Math.min(1, 9 / e.f.hp);
}
Object.defineProperty(OMENS.wisps, 'ic', { get: () => crewOf(G.run?.map).small }); Object.defineProperty(OMENS.ogres, 'ic', { get: () => crewOf(G.run?.map).big });
for (const [m, C] of Object.entries(CASTS)) { const B = BOSS[MAPS[m].boss]; if (B?.call && B.call[2] === 'chantinh') B.call[2] = C.big; }

/* ---------- hiệu ứng xấu, vũng trên sân ---------- */
const sapped = k => W.sap?.[k] > 0, sap = (k, t) => { const q = W.sap ||= {}; q[k] = Math.max(q[k] || 0, t); };
const crewPace = () => !W.sap ? 1 : (sapped('cold') ? .72 : 1) * (sapped('goo') ? .62 : 1) * (sapped('hug') ? .05 : 1), crewBeat = () => !W.sap ? 1 : (sapped('lag') ? .65 : 1) * (sapped('reek') ? .8 : 1), locked = g => sapped('lock') && g.i === W.sap.slot;
const airy = () => W.hop > 0 || !!W.ride || W.p.climb > 0, tossMe = (a, v, t) => { if (W.toss || airy()) return; W.toss = { x: Math.cos(a) * v, y: Math.sin(a) * v, t }; };
const MESS = { ven: ['#2f5a2a', '#6ac84a', '#c8ff8a'], mud: ['#4a3420', '#7a5836', '#a88458'], yolk: ['#c8761a', '#ffb82a', '#ffe58a'] };
function spill(k, x, y, r, t, e) { const L = W.mess ||= [], o = { k, x, y, r, t, T: t, dmg: e.dmg, by: e.id }; keep(o, 10); if (L.length >= 34) L.shift(); L.push(o); }
function stepCrew(dt) {
  const p = W.p, S0 = W.sap; if (S0) for (const k in S0) if (k !== 'slot' && S0[k] > 0) S0[k] -= dt; if (W.arms?.length) W.arms = W.arms.filter(q => (q.t -= dt) > 0); if (!W.mess?.length) return;
  for (const q of W.mess) {
    if ((q.t -= dt) <= 0 || airy() || hyp(p.x - q.x, (p.y + 18 - q.y) * 1.5) > q.r) continue;
    if (q.k === 'peel') { if (p.moving && !W.toss) { q.t = 0; tossMe(Math.atan2(p.vy, p.vx), 480, .36); say(p.x, p.y - 44, 'Whoops!', '#ffe15a', 1); if (!quiet('slip', .1)) tone(1500, 300, .3, 'sine', .06); } }
    else if (q.k === 'ven') { if (!sapped('bite')) { sap('bite', 1); hurtMe(q.dmg * .45, q.by); } sap('ven', .3); } else sap('goo', .15);
  }
  W.mess = W.mess.filter(q => q.t > 0);
}
function crewHaz(h) { // vòng báo của quái mới nổ ra: trả true thì khỏi tính sát thương thường
  const p = W.p, hit = !(p.inv > 0) && !airy() && hyp(p.x - h.x, p.y - h.y) < h.r + 10;
  if (h.mess) spill(h.mess, h.x, h.y, h.r * .95, h.mt || 4, { dmg: h.dmg, id: h.by }); if (h.toss && hit) tossMe(Math.atan2(p.y - (h.oy ?? h.y), p.x - (h.ox ?? h.x)), h.toss, .3);
  if (h.joke) { puff(h.x, h.y, '#ffd23f', 8); puff(h.x, h.y, '#ff7ac8', 6); say(h.x, h.y - 20, pick(['Just kidding!', 'Gotcha!', 'Boo!']), '#ffe15a', 1); if (!quiet('honk', .1)) { tone(300, 340, .1, 'square', .05); tone(240, 260, .16, 'square', .05, .12); } return true; }
  if (h.lock) { ring(h.x, h.y, h.r, h.c, .3); if (hit) { const L = W.guns.filter(g => !struck(g)); if (L.length > 1) { sap('lock', 3.4); W.sap.slot = pick(L).i; } else sap('lag', 2.4); say(p.x, p.y - 44, 'Locked!', '#ffe15a', 1); if (!quiet('lock', .1)) { tone(900, 700, .05, 'square', .05); tone(500, 420, .08, 'square', .05, .07); } } return true; }
  if (h.arm) (W.arms ||= []).push({ x: h.x, y: h.y, a: h.a, l: h.l, t: .42 }); return false;
}
function crewShot(b, dt) { // nốt nhạc lượn sóng, dấu hỏi bay theo
  const p = W.p; if (b.wv) { const v = hyp(b.vx, b.vy) || 1, s = Math.cos((b.wt = (b.wt || 0) + dt) * 7 + b.wv) * 150 * dt; b.x -= b.vy / v * s; b.y += b.vx / v * s; }
  if (b.hm) { const v = hyp(b.vx, b.vy), a = turnTo(Math.atan2(b.vy, b.vx), Math.atan2(p.y - b.y, p.x - b.x), b.hm * dt); b.vx = Math.cos(a) * v; b.vy = Math.sin(a) * v; }
}
function crewHitBy(b) { if (b.sap && !(W.p.inv > .45)) sap(b.sap[0], b.sap[1]); } // gọi trước khi trừ máu
const goodCrew = f => { // trận lưu cũ hay hỏng: bỏ vũng với hiệu ứng, giữ phần còn lại
  if (!f) return; if (f.mess && !(Array.isArray(f.mess) && f.mess.length < 40 && f.mess.every(q => nums(q, 'x y r t T dmg') && (MESS[q.k] || q.k === 'peel')))) delete f.mess; if (f.sap && !(typeof f.sap === 'object' && Object.values(f.sap).every(v => isFinite(v)))) delete f.sap;
  for (const e of f.foes || []) if (e.seg && !(Array.isArray(e.seg) && e.seg.every(q => isFinite(q?.[0] + q?.[1])))) delete e.seg;
};
const crewHush = () => { W.sap = null; W.mess = []; W.arms = []; };

/* ---------- đồ nghề chung của các lối đánh ---------- */
const ahead = (k = .5, m = 34) => { const p = W.p, o = { x: p.x + (p.vx || 0) * k, y: p.y + (p.vy || 0) * k }; keep(o, m); return o; }; // chỗ người chơi sắp tới
const birth = (id, x, y, o) => { spawnFoe(id, x, y); return Object.assign(W.foes[W.foes.length - 1], o); }, roomy = n => W.foes.length + W.marks.length + n <= CFG.maxFoes;
const become = (e, id) => { e.id = id; e.f = mutF(e); e.r = e.f.r; }, resize = (e, sz) => { e.sz = sz; e.f = mutF(e); e.r = e.f.r; };
const fling = (e, a, v, id, dmg, o) => { const n = W.bad.length; shoot(e, a, v, id, dmg); if (W.bad.length > n) Object.assign(W.bad[n], o); };
const skirt = (e, d, ux, uy, want, v = .85) => { const s = e.wob > 3 ? 1 : -1, k = clamp((d - want) / 60, -1, 1), x = ux * k - uy * s * .8, y = uy * k + ux * s * .8, l = hyp(x, y) || 1; return [x / l, y / l, v]; }; // giữ khoảng cách, đi vòng quanh
const HALT = [0, 0, 0], takeOff = (e, o, T, H) => { e.air = e.airT = T; e.airH = H; e.ax = e.x; e.ay = e.y; e.bx = o.x; e.by = o.y; if (!quiet('leap', .2)) tone(120, 320, .22, 'triangle', .08); }, glide = (e, dt) => { e.air = Math.max(0, e.air - dt); const q = 1 - e.air / e.airT; e.x = e.ax + (e.bx - e.ax) * q; e.y = e.ay + (e.by - e.ay) * q; e.face = Math.sign(e.bx - e.ax) || 1; return q; };
const rubs = (e, d) => d < e.r + bodyR() + 3 && !(W.p.inv > 0) && !airy(), roll = (e, k, dt) => { e.spin = (e.spin || 0) + k * dt * (e.face || 1); };
function dizzy(e, dt) { if (!(e.dz > 0)) return false; e.dz -= dt; e.cast = .1; return true; }

Object.assign(PACK, {
  ptiger(e, d, ux, uy) { // cọp giấy: rình rồi vồ; mất hơn phần ba máu là nhàu lại
    if (e.hp < e.hp0 * .62) { become(e, 'ptiger0'); e.dmg *= .4; e.st = 0; e.t = 1; puff(e.x, e.y, '#ffd9a0', 14); say(e.x, e.y - 40, 'Crumple!', '#ffd9a0', 1); if (!quiet('crumple', .1)) noise(3000, 900, .22, .12, 1.4); return HALT; }
    if (e.st === 2) { if (e.t <= 0) { e.st = 0; e.t = rnd(1.8, 2.6); } return [e.vx, e.vy, 4.3]; } if (e.st === 1) { if (e.t <= 0) { e.st = 2; e.t = .42; if (!quiet('growl', .1)) tone(190, 80, .22, 'sawtooth', .06); } return HALT; }
    if (e.t <= 0 && d < 220) { e.st = 1; e.t = .55; e.vx = ux; e.vy = uy; return HALT; }
  },
  ptiger0(e, d, ux, uy) { const s = Math.sin(W.time * 5 + e.wob); return d < 190 ? [-ux - uy * s, -uy + ux * s, .7] : [ux, uy, .5]; }, // hết oai thì chạy vòng vòng
  puffin(e, d, ux, uy, dt) { // trượt bụng: quán tính lớn, khó quay đầu
    const v = 1.75, k = 1 - Math.exp(-(d > 260 ? 2.4 : .95) * dt); e.vx = (e.vx ?? ux * .5) + (ux - (e.vx ?? 0)) * k; e.vy = (e.vy ?? uy * .5) + (uy - (e.vy ?? 0)) * k; const l = hyp(e.vx, e.vy) || 1, rim = hyp(e.x, e.y); if (rim > R - e.r - 8 && e.x * e.vx + e.y * e.vy > 0) { const n = 2 * (e.vx * e.x + e.vy * e.y) / rim / rim; e.vx -= n * e.x; e.vy -= n * e.y; } e.face = Math.sign(e.vx) || 1; return [e.vx, e.vy, v * Math.min(1, l * 1.4) / Math.max(.35, l)];
  },
  oar(e, d, ux, uy) { // vung chèo: vòng báo trước mặt, trúng thì văng ra
    if (e.cast > 0) return HALT; if (e.t <= 0 && d < 118) { e.t = rnd(2.4, 3.2); e.cast = .75; danger(e.x + ux * 58, e.y + uy * 58, 66, .7, e.dmg * 1.1, { c: '#8affd8', by: 'oar', crew: 1, toss: 560, ox: e.x, oy: e.y }); return HALT; }
  },
  chill(e, d) { const l = hyp(W.p.x - e.x, W.p.y - e.y); if (l < 142 && !airy()) sap('cold', .2); if (d < 60) return HALT; }, // chỉ cần đứng gần là đủ lạnh
  troll(e, d) { // đụng vào là mất phí; giậm chân hất văng
    const r = G.run, l = hyp(W.p.x - e.x, W.p.y - e.y); if (rubs(e, l) && r.cash >= 1) { const n = Math.min(Math.floor(r.cash), 3 + r.wave * 2); r.cash -= n; e.sack = (e.sack || 0) + n; e.loot = Math.min(7, (e.loot || 0) + 2); say(e.x, e.y - 62, `Toll: ${n}`, '#ffe15a', 1); if (!quiet('toll', .1)) { tone(1300, 1700, .08, 'square', .05); tone(900, 700, .12, 'square', .04, .1); } }
    if (e.cast > 0) return HALT; if (e.t <= 0 && d < 190) { e.t = 3.4; e.cast = 1; danger(e.x, e.y + 20, 122, .95, e.dmg * 1.15, { c: '#a8d8e8', by: 'troll', crew: 1, toss: 480 }); return HALT; }
  },
  dung(e, d, ux, uy, dt) { // vừa đi vừa lăn cho viên phân to ra, đủ to thì sút
    e.ball = Math.min(1, (e.ball || 0) + dt / 3.6); if (e.cast > 0) { if (e.cast < .12 && e.kick) { e.kick = 0; fling(e, Math.atan2(uy, ux), 240, 'p_dung', e.dmg * .85, { sz: 42, r: 16 }); e.ball = 0; if (!quiet('kick', .1)) noise(500, 200, .12, .16, 1); } return HALT; }
    if (e.ball >= 1 && d < 380) { e.cast = .5; e.kick = 1; return HALT; } return d < 150 && e.ball < .8 ? [-ux, -uy, .6] : 0;
  },
  asp(e, d, ux, uy) { // giữ khoảng cách, nhổ nọc thành vũng
    if (e.cast > 0) return HALT; if (e.t <= 0 && d < 400) { e.t = rnd(3.8, 4.8); e.cast = .4; const o = ahead(.5); danger(o.x, o.y, 44, 1.05, e.dmg * .75, { c: '#8ae05a', by: 'asp', fly: 'p_ven', fx: e.x, fy: e.y - 24, crew: 1, mess: 'ven', mt: 2.6 }); return HALT; } return skirt(e, d, ux, uy, 235);
  },
  sandw(e, d, ux, uy) { // gọi hai con đang ở xa tới sát bên người chơi
    if (e.cast > 0) return HALT; const p = W.p; if (e.t <= 0) {
      const L = W.foes.filter(q => q !== e && !q.dead && !(q.down > 0) && !(q.air > 0) && !q.f.elite && !q.f.boss && !q.f.odd && !q.f.prize && !q.f.steal && !q.f.vip && !q.f.still && !q.f.egg && !q.gang && !q.want && !q.mut && !q.guns && !q.hero && !q.draft && !q.hat && hyp(q.x - p.x, q.y - p.y) > 300).slice(0, 2); e.t = L.length ? rnd(4, 5) : 1; if (!L.length) return skirt(e, d, ux, uy, 290); e.cast = .9;
      L.forEach((q, i) => { const a = Math.atan2(q.y - p.y, q.x - p.x) + (i ? 1.2 : -1.2), o = { id: q.id, x: p.x + Math.cos(a) * 165, y: p.y + Math.sin(a) * 165, t: 1, hk: clamp(q.hp / q.hp0, .05, 1) }; keep(o, 26); q.dead = true; puff(q.x, q.y, '#f0d090', 12); ring(q.x, q.y, 40, '#f0d090', .3); W.marks.push(o); }); say(e.x, e.y - 46, 'Abracasandra!', '#ffe9a0', 1); if (!quiet('sand', .2)) noise(1800, 500, .4, .1, 1.6); return HALT; }
    return skirt(e, d, ux, uy, 290);
  },
  sphinx(e, d, ux, uy, dt) { // tia thứ nhất nhắm chỗ đang đứng, tia thứ hai nhắm chỗ vừa chạy tới
    const ray = () => danger(e.x, e.y - 20, 15, 1.05, e.dmg * .88, { ray: 1, a: Math.atan2(W.p.y - e.y + 20, W.p.x - e.x), l: 1150, c: '#ffe15a', by: 'sphinx' });
    if (e.next > 0 && (e.next -= dt) <= 0) ray(); if (e.cast > 0) return HALT; if (e.t <= 0 && d < 560) { e.t = 4.6; e.cast = 2; e.next = .85; ray(); say(e.x, e.y - 62, 'Riddle me this!', '#ffe9a0', 1); return HALT; } return d < 200 ? HALT : 0;
  },
  chick(e, d, ux, uy) { return [ux, uy, .75 + .5 * Math.abs(Math.sin(W.time * 8 + e.wob))]; },
  chick0(e) { if (e.t <= .5) e.cast = .1; if (e.t > 0) return; become(e, 'chick'); e.hp = e.hp0 = (e.full || e.hp0) * .7; e.cast = 0; e.t = 1; puff(e.x, e.y, '#ffd23f', 12); ring(e.x, e.y, 50, '#ff8a2a', .3); say(e.x, e.y - 30, 'Good morning!', '#ffe15a', 1); },
  volc(e, d, ux, uy) { // phun bốn hòn đá nóng quanh chỗ mình sắp tới
    if (e.cast > 0) return HALT; if (e.t <= 0 && d < 430) { e.t = rnd(4.2, 5.2); e.cast = .7; const o = ahead(.6), a0 = rnd(TAU); for (let i = 0; i < 4; i++) { const q = i ? { x: o.x + Math.cos(a0 + i * 2.1) * 105, y: o.y + Math.sin(a0 + i * 2.1) * 105 } : o; keep(q, 30); danger(q.x, q.y, 42, 1.25 + i * .18, e.dmg * .95, { c: '#ff8a3a', by: 'volc', fly: 'p_rock', fx: e.x, fy: e.y - 34 }); } return HALT; } return d < 210 ? [-ux, -uy, .7] : 0;
  },
  dino(e, d, ux, uy, dt) { // quay người rất chậm; mặt trước cứng, sau lưng là thuốc nổ
    const a = Math.atan2(uy, ux); e.fa = turnTo(e.fa ?? a, a, (e.st ? .3 : 1.15) * dt); const x = Math.cos(e.fa), y = Math.sin(e.fa); e.face = Math.sign(x) || 1;
    if (e.st === 2) { if (e.t <= 0) { e.st = 0; e.t = rnd(2, 2.8); } return [e.vx, e.vy, 3.9]; } if (e.st === 1) { if (e.t <= 0) { e.st = 2; e.t = .5; } return HALT; } if (e.t <= 0 && d < 190 && x * ux + y * uy > .9) { e.st = 1; e.t = .6; e.vx = x; e.vy = y; return HALT; } return [x, y, 1];
  },
  trex(e, d, ux, uy) { // gầm cho đám xung quanh chạy nhanh, rồi táp
    if (e.st === 2) { if (e.t <= 0) { e.st = 0; e.t = 1.6; } return [e.vx, e.vy, 4]; } if (e.st === 1) { if (e.t <= 0) { e.st = 2; e.t = .5; jolt(3); } return HALT; } if (e.cast > 0) return HALT;
    if (!(e.roar > W.time)) { const L = W.foes.filter(q => q !== e && !q.dead && !q.f.boss && hyp(q.x - e.x, q.y - e.y) < 280); if (L.length > 2) { e.roar = W.time + 6; e.cast = .9; for (const q of L) q.hype = W.time + 4.2; ring(e.x, e.y, 280, '#ffb0e0', .5); jolt(7); say(e.x, e.y - 66, 'RAWR!', '#ffd0ea', 1); if (!quiet('roar', .3)) { tone(140, 50, .6, 'sawtooth', .1); noise(300, 120, .6, .16, 1); } return HALT; } }
    if (e.t <= 0 && d < 230) { e.st = 1; e.t = .6; e.vx = ux; e.vy = uy; return HALT; }
  },
  jelly(e, d, ux, uy) { // hai con đứng hai bên người chơi, dây điện chớp tắt nối giữa
    let m = null, md = 330; for (const q of W.foes) if (q !== e && q.id === 'jelly' && !q.dead && !(q.ice > 0) && !(q.down > 0)) { const l = hyp(q.x - e.x, q.y - e.y); if (l < md) { md = l; m = q; } }
    e.wire = 0; if (!m) return [ux, uy, 1]; const p = W.p, u = (W.time * .45) % 1; if (e.wob > m.wob) { e.wire = { x: Math.round(m.x), y: Math.round(m.y), u }; if (u > .55) { e.cast = m.cast = .1; const dx = m.x - e.x, dy = m.y - e.y, k = clamp(((p.x - e.x) * dx + (p.y - e.y) * dy) / (md * md || 1), 0, 1); if (hyp(p.x - e.x - dx * k, p.y - e.y - dy * k) < 15 && !airy()) hurtMe(e.dmg, 'jelly'); } }
    const x = p.x + (e.x - m.x) / (md || 1) * 105 - e.x, y = p.y + (e.y - m.y) / (md || 1) * 105 - e.y, l = hyp(x, y) || 1; return [x / l, y / l, Math.min(1, l / 30)];
  },
  siren(e, d, ux, uy) { // hát ba nốt lượn sóng, trúng thì tay chân chậm lại
    if (e.cast > 0) return HALT; if (e.t <= 0 && d < 430) { e.t = rnd(3.2, 4); e.cast = .6; const a = Math.atan2(uy, ux); for (let i = -1; i < 2; i++) fling(e, a + i * .3, 165, 'p_note', e.dmg * .7, { wv: 1 + i, sz: 32, sap: ['lag', 2.2] }); if (!quiet('siren', .2)) [659, 784, 988].forEach((f, i) => tone(f, f * 1.02, .16, 'sine', .05, i * .12)); return HALT; } return skirt(e, d, ux, uy, 260, .8);
  },
  blow(e, d, ux, uy) { // bị đánh thì phồng lên, căng quá thì nổ gai rồi xẹp
    const u = Math.min(1, (e.puffy || 0) / .42), z = 1 + Math.round(u * 6) / 7; if (e.burst) { e.cast = .1; if (e.t <= 0) { e.burst = 0; e.puffy = 0; resize(e, 1); e.t = 1; ring(e.x, e.y, 60, '#ffe15a', .25); for (let i = 0, a = rnd(TAU); i < 10; i++) fling(e, a + i / 10 * TAU, 215, 'p_spike', e.dmg * .75, { aim: 1, sz: 26, r: 8 }); if (!quiet('pop', .08)) { noise(1500, 400, .12, .2, .9); tone(700, 200, .14, 'triangle', .07); } } return HALT; }
    if ((e.sz || 1) !== z) resize(e, z); if (u >= 1) { e.burst = 1; e.t = .55; return HALT; } return [ux, uy, 1 - .4 * u];
  },
  kraken(e, d, ux, uy, dt) { // ba cái tua đập xuống, cái sau nhắm lại chỗ mới
    if (e.slams > 0) { e.cast = .2; if ((e.next -= dt) <= 0) { const k = 3 - e.slams--; e.next = .42; danger(e.x, e.y + 10, 24, .9, e.dmg * 1.1, { ray: 1, soft: 1, arm: 1, crew: 1, a: Math.atan2(W.p.y - e.y - 10, W.p.x - e.x) + [.0, -.3, .3][k], l: 430, c: '#ff9aa8', by: 'kraken' }); if (!e.slams) e.cast = .9; } return HALT; }
    if (e.cast > 0) return HALT; if (e.t <= 0 && d < 400) { e.t = 4; e.slams = 3; e.next = .1; return HALT; }
  },
  skull(e, d, ux, uy, dt) { // càng chạy càng nhanh và càng khó quay, rồi xây xẩm
    if (dizzy(e, dt)) { if (e.dz <= 0) e.rush = 0; return HALT; } e.rush = (e.rush || 0) + dt / 3.4; if (e.rush > 1.25) { e.dz = 1.5; say(e.x, e.y - 34, '@_@', '#ff9ad0', 1); return HALT; }
    const u = Math.min(1, e.rush), a = turnTo(e.fa ?? Math.atan2(uy, ux), Math.atan2(uy, ux), (6 - 4 * u) * dt); e.fa = a; e.face = Math.sign(Math.cos(a)) || 1; return [Math.cos(a), Math.sin(a), .7 + 2 * u * u];
  },
  cact(e, d, ux, uy) { // dang tay nhào tới, ôm trúng thì người chơi đứng yên một chút
    if (e.st === 2) { if (rubs(e, d)) { sap('hug', .75); e.st = 0; e.t = 3; e.cast = .7; say(W.p.x, W.p.y - 44, 'Hug!', '#a8f08a', 1); } else if (e.t <= 0) { e.st = 0; e.t = rnd(1.8, 2.6); } return [e.vx, e.vy, 4]; } if (e.cast > 0) return HALT;
    if (e.st === 1) { if (e.t <= 0) { e.st = 2; e.t = .4; } return HALT; } if (e.t <= 0 && d < 165) { e.st = 1; e.t = .5; e.vx = ux; e.vy = uy; return HALT; }
  },
  axo(e, d, ux, uy, dt) { // bỏ mặc nó thì mọc lại đủ máu; thả dấu hỏi bay theo người chơi
    if ((e.sore = (e.sore || 0) - dt) < 0 && e.hp < e.hp0) { e.hp = Math.min(e.hp0, e.hp + e.hp0 * .16 * dt); if (Math.random() < dt * 3) say(e.x + rnd(-14, 14), e.y - 26, '+', '#ffb0c8'); }
    if (e.cast > 0) return HALT; if (e.t <= 0 && d < 420) { e.t = rnd(3.6, 4.4); e.cast = .45; fling(e, Math.atan2(uy, ux), 128, 'p_q', e.dmg * .9, { hm: 1.5, sz: 34, t: 4 }); return HALT; } return skirt(e, d, ux, uy, 220, .8);
  },
  arma(e, d, ux, uy, dt) { // cuộn tròn, dội vành sân ba lần, mỗi lần nhắm lại
    if (dizzy(e, dt)) { e.cast = 0; return HALT; } if (e.st === 2) { roll(e, 15, dt); const l = hyp(e.x, e.y); if (l > R - e.r - 8 && e.x * e.vx + e.y * e.vy > 0 || e.t <= 0) { if (--e.hops <= 0) { e.st = 0; e.spin = 0; e.dz = 1.7; e.t = 3; puff(e.x, e.y, '#e8c890', 10); return HALT; } e.vx = ux; e.vy = uy; e.t = 2.2; jolt(4); puff(e.x, e.y, '#e8c890', 8); } e.face = Math.sign(e.vx) || 1; return [e.vx, e.vy, 5.6]; }
    if (e.st === 1) { e.spin = 0; if (e.t <= 0) { e.st = 2; e.t = 2.2; e.hops = 3; } return HALT; } if (e.t <= 0 && d < 480) { e.st = 1; e.t = .75; e.vx = ux; e.vy = uy; return HALT; }
  },
  change(e, d, ux, uy) { return [ux, uy, .7 + .35 * Math.sin(W.time * 5 + e.wob)]; },
  change0(e, d, ux, uy, dt) { // tản ra rồi chồng lại; đợt sau thì chạy mất
    e.life = (e.life ?? 3) - dt; if (e.life > 0) return [-ux + Math.cos(e.wob), -uy + Math.sin(e.wob), .8]; const L = W.foes.filter(q => q.id === 'change0' && !q.dead && q.kin === e.kin); if (e.last || L.length < 2) { if (e.life < -2.5) { e.dead = true; puff(e.x, e.y, '#ffe15a', 5); } return [-ux, -uy, 1]; }
    const x = L.reduce((a, q) => a + q.x, 0) / L.length, y = L.reduce((a, q) => a + q.y, 0) / L.length, l = hyp(x - e.x, y - e.y) || 1; if (e.life < -1.6 || L.every(q => hyp(x - q.x, y - q.y) < 30)) { for (const q of L) q.dead = true; const n = birth('change', x, y, { last: 1 }); n.hp0 = n.hp *= .25 * L.length; puff(x, y, '#ffe15a', 14); say(x, y - 34, 'Ka-ching!', '#ffe15a', 1); if (!quiet('stack', .1)) tone(900, 1500, .14, 'square', .04); } return [(x - e.x) / l, (y - e.y) / l, Math.min(1.3, l / 20)];
  },
  blade(e, d, ux, uy, dt) { // bay một vòng cung rồi về gần chỗ cũ
    if (e.arc > 0) { e.arc -= dt; e.cast = .1; e.ha += e.w * dt; roll(e, 17, dt); if (e.arc <= 0) { e.spin = 0; e.t = rnd(1.8, 2.6); } return [Math.cos(e.ha), Math.sin(e.ha), 3.8]; } if (e.aim > 0) { if ((e.aim -= dt) <= 0) { e.arc = 4.5 / Math.abs(e.w); if (!quiet('whirl', .15)) noise(900, 2200, .4, .1, 1.6); } return HALT; }
    if (e.t <= 0 && d < 320 && d > 70) { const s = e.wob > 3 ? 1 : -1, r = Math.max(70, d * .56); e.aim = .6; e.ar = r; e.w = s * e.f.spd * (e.sp || 1) * 3.8 / r; e.ha = Math.atan2(uy, ux) - s * 1.1; return HALT; }
  },
  skey(e, d, ux, uy) { // ném vòng khóa: đứng trong vòng thì một vũ khí bị khóa
    if (e.cast > 0) return HALT; if (e.t <= 0 && d < 440 && !sapped('lock')) { e.t = rnd(4.6, 5.6); e.cast = .6; const o = ahead(.45); danger(o.x, o.y, 52, 1, 0, { c: '#ffd23f', by: 'skey', fly: 'p_lock', fx: e.x, fy: e.y - 24, crew: 1, lock: 1 }); return HALT; } return skirt(e, d, ux, uy, 280, .8);
  },
  rocky(e, d, ux, uy, dt) { // cất cánh bay qua đầu, thả đá dọc đường
    if (e.air > 0) { const q = glide(e, dt), n = Math.floor(q * 7); e.cast = .1; if (n > (e.hops || 0) && n < 7) { e.hops = n; danger(e.x, e.y + 10, 54, .8, e.dmg * 1.15, { c: '#d8b890', by: 'rocky', ic: 'p_stone' }); } if (!e.air) { e.t = 3.4; e.cast = 0; puff(e.x, e.y + 34, '#d8c8a8', 10); jolt(4); } return HALT; }
    if (e.t <= 0 && d < 560) { const o = { x: e.x + ux * (d + 210), y: e.y + uy * (d + 210) }; keep(o, 60); e.hops = 0; takeOff(e, o, Math.max(1.5, hyp(o.x - e.x, o.y - e.y) / 330), 150); return HALT; } return d < 130 ? [-uy, ux, .6] : 0;
  },
  doll(e, d, ux, uy) { return [ux, uy, .75 + .4 * Math.sin(W.time * 6 + e.wob)]; }, doll0(e, d, ux, uy) { return [ux, uy, .8 + .4 * Math.sin(W.time * 8 + e.wob)]; },
  mobil(e, d) { // ngồi xuống, mở cửa cho quái ra
    if (e.cast > 0) { if (e.cast < .7 && e.open) { e.open = 0; if (roomy(2)) for (const s of [-1, 1]) { const n = birth(crewOf(G.run.map).men[0][0], e.x + s * 20, e.y + 30, { down: .3, kx: s * 230, ky: 130 }); puff(n.x, n.y, '#ffe9c0', 5); } say(e.x, e.y - 70, 'Guests!', '#ffe9a0', 1); if (!quiet('door', .1)) tone(260, 180, .2, 'square', .05); } return HALT; }
    if (e.t <= 0 && d < 520) { e.t = 5.2; e.cast = 1.5; e.open = 1; return HALT; }
  },
  mosq(e, d, ux, uy, dt) { // bay ngoằn ngoèo, chích được thì no máu rồi bay ra xa
    if (e.fed > 0) { e.fed -= dt; e.cast = .1; return [-ux, -uy, 1.1]; } if (rubs(e, d)) { e.fed = 1.8; if (e.hp < e.hp0) { e.hp = e.hp0; say(e.x, e.y - 22, 'Slurp!', '#ff9a8a', 1); } } const s = Math.sin(W.time * 6.5 + e.wob) * 1.15, x = ux - uy * s, y = uy + ux * s, l = hyp(x, y) || 1; return [x / l, y / l, 1.05];
  },
  nana(e, d, ux, uy, dt) { // chạy loạn, vứt vỏ chuối khắp nơi
    if ((e.next = (e.next ?? rnd(.4, 1)) - dt) <= 0) { e.next = rnd(.45, .9); e.fa = Math.atan2(uy, ux) + rnd(-1.25, 1.25); } if ((e.drop = (e.drop ?? 1) - dt) <= 0) { e.drop = 1.7; if ((W.mess || []).filter(q => q.k === 'peel').length < 9) spill('peel', e.x, e.y + 20, 20, 10, e); } const a = e.fa ?? Math.atan2(uy, ux); e.face = Math.sign(Math.cos(a)) || 1; return [Math.cos(a), Math.sin(a), 1];
  },
  fishy(e, d) { const l = hyp(W.p.x - e.x, W.p.y - e.y); if (l < 136 && !airy()) sap('reek', .2); if (d < 70) return HALT; }, // mùi bốc quanh hũ, đứng gần thì đánh chậm
  buff(e, d, ux, uy, dt) { // lao dài, bẻ lái theo người chơi, để lại vệt bùn
    if (e.st === 2) { const a = turnTo(Math.atan2(e.vy, e.vx), Math.atan2(uy, ux), 1.05 * dt); e.vx = Math.cos(a); e.vy = Math.sin(a); e.face = Math.sign(e.vx) || 1; if ((e.next = (e.next || 0) - dt) <= 0) { e.next = .17; spill('mud', e.x, e.y + 26, 34, 4.2, e); } if (e.t <= 0 || hyp(e.x, e.y) > R - e.r - 8 && e.x * e.vx + e.y * e.vy > 0) { e.st = 0; e.t = 2.8; jolt(3); } return [e.vx, e.vy, 6.2]; }
    if (e.st === 1) { if (e.t <= 0) { e.st = 2; e.t = 1.45; if (!quiet('moo', .3)) tone(170, 95, .5, 'sawtooth', .07); } return HALT; } if (e.t <= 0 && d < 480) { e.st = 1; e.t = .75; e.vx = ux; e.vy = uy; return HALT; }
  },
  fallg(e, d, ux, uy) { e.spin = Math.sin(W.time * 5 + e.wob) * .28; return [ux, uy, .6 + .8 * Math.abs(Math.sin(W.time * 5 + e.wob))]; },
  oni(e, d, ux, uy, dt) { // vòng đầu là giỡn, vòng sau là thật
    if (e.next > 0 && (e.next -= dt) <= 0) { const o = ahead(.35, 50); danger(o.x, o.y, 80, .95, e.dmg * 1.05, { c: '#ff6a4a', by: 'oni' }); } if (e.cast > 0) return HALT; if (e.t <= 0 && d < 420) { e.t = 4.2; e.cast = 1.75; e.next = .95; const o = ahead(.35, 50); danger(o.x, o.y, 86, .85, 0, { c: '#ffd23f', by: 'oni', crew: 1, joke: 1 }); return HALT; }
  },
  tea(e, d, ux, uy, dt) { // xoay vòng phun trà theo hình xoắn ốc
    if (e.spray > 0) { e.spray -= dt; e.cast = .1; e.face = Math.sin(W.time * 22) > 0 ? 1 : -1; if ((e.next -= dt) <= 0) { e.next = .1; e.fa += .62; fling(e, e.fa, 150, 'p_tea', e.dmg * .65, { sz: 24, r: 9, aim: 1 }); } return HALT; } if (e.t <= 0 && d < 330) { e.t = rnd(4.2, 5); e.spray = 1.15; e.next = .25; e.fa = rnd(TAU); if (!quiet('kettle', .2)) tone(1100, 1900, .7, 'sine', .04); return HALT; } return d < 140 ? [-ux, -uy, .6] : 0;
  },
  hatt(e, d, ux, uy, dt) { // ba cái mũ đổi chỗ như trò úp ly, chỉ cái thật mới ném bài
    if (!e.kin) { e.kin = Math.ceil(rnd(1e9)); if (roomy(2)) for (const s of [-1, 1]) birth('hatt0', e.x + s * 62, e.y, { kin: e.kin, wob: e.wob, fa: s * 2.1 }); } if (e.air > 0) { glide(e, dt); return HALT; }
    if ((e.next = (e.next ?? 2) - dt) <= 0) { e.next = 3; const q = pick(W.foes.filter(q => q.id === 'hatt0' && q.kin === e.kin && !q.dead && !(q.air > 0) && !(q.ice > 0))); if (q && !(e.cast > 0)) { takeOff(e, q, .5, 26); takeOff(q, { x: e.ax, y: e.ay }, .5, 60); [e.fa, q.fa] = [q.fa, e.fa || 0]; return HALT; } }
    if (e.cast > 0) return HALT; if (e.t <= 0 && d < 420) { e.t = rnd(2.4, 3); e.cast = .5; const a = Math.atan2(uy, ux); for (const q of [-.2, 0, .2]) fling(e, a + q, 205, 'p_card', e.dmg * .55); return HALT; } return hatWalk(e);
  },
  hatt0(e, d, ux, uy, dt) { if (e.air > 0) { glide(e, dt); return HALT; } return hatWalk(e); },
  grin(e, d, ux, uy, dt) { // hiện hình một lúc rồi mờ đi, vòng ra sau lưng
    if (e.cast > 0) return HALT; if (e.t > 0 || d > 460) return 0; become(e, 'grin0'); e.life = 1.9; e.t = 1; puff(e.x, e.y, '#e0a8f0', 9); if (!quiet('fade', .1)) tone(700, 260, .25, 'sine', .05);
  },
  grin0(e, d, ux, uy, dt) {
    const p = W.p, b = p.moving ? Math.atan2(p.vy, p.vx) + Math.PI : p.face > 0 ? Math.PI : 0, x = p.x + Math.cos(b) * 74 - e.x, y = p.y + Math.sin(b) * 74 - e.y, l = hyp(x, y) || 1; if ((e.life -= dt) > 0 && !(l < 26 && e.life < 1.2)) return [x / l, y / l, Math.min(1.5, l / 26)];
    become(e, 'grin'); e.t = rnd(2.4, 3.2); e.cast = .75; e.face = Math.sign(p.x - e.x) || 1; const a = Math.atan2(p.y - e.y, p.x - e.x); danger(e.x + Math.cos(a) * 52, e.y + Math.sin(a) * 52, 64, .62, e.dmg * 1.35, { c: '#e0a8f0', by: 'grin' }); say(e.x, e.y - 40, 'Surprise!', '#f0c8ff', 1); return HALT;
  },
  humpty(e, d, ux, uy, dt) { // nhảy ba cú, mỗi cú để lại vũng lòng đỏ
    if (dizzy(e, dt)) return HALT; if (e.air > 0) { glide(e, dt); if (!e.air) { jolt(8); puff(e.x, e.y + 34, '#ffd86a', 14); if (--e.hops > 0) e.t = .16; else { e.dz = 1.6; e.t = 3; } } return HALT; }
    if (e.t <= 0 && d < 560) { if (!(e.hops > 0)) e.hops = 3; const o = ahead(.4, 50), l = hyp(o.x - e.x, o.y - e.y) || 1, k = Math.min(1, 290 / l), q = { x: e.x + (o.x - e.x) * k, y: e.y + (o.y - e.y) * k }; takeOff(e, q, .95, 150); danger(q.x, q.y, 66, .95, e.dmg * .88, { c: '#ffd23f', by: 'humpty', crew: 1, mess: 'yolk', mt: 3.8 }); return HALT; }
  },
  carpe(e, d, ux, uy, dt) { // phóng qua đầu, rơi xuống phía bên kia
    if (e.air > 0) { glide(e, dt); e.cast = .1; if (!e.air) { e.t = rnd(2.4, 3.2); puff(e.x, e.y + 12, '#bfeaff', 9); if (!quiet('splash', .1)) noise(900, 2200, .16, .12, 1.2); } return HALT; }
    if (e.t <= 0 && d < 260) { const o = { x: e.x + ux * (d + 120), y: e.y + uy * (d + 120) }; keep(o, 30); takeOff(e, o, .85, 120); danger(o.x, o.y, 48, .85, e.dmg * 1.1, { c: '#8fdcff', by: 'carpe' }); return HALT; } const s = Math.sin(W.time * 5 + e.wob) * .7; return [ux - uy * s, uy + ux * s, .9];
  },
  strng(e, d, ux, uy, dt) { // buộc dây vào người chơi: không đi xa nó được, tới khi hạ nó hoặc dây đứt
    const p = W.p, l = hyp(p.x - e.x, p.y - e.y) || 1; if (e.tied > 0) { e.tied -= dt; e.cast = .1; if (l > 200 && !W.toss && !airy()) { p.x = e.x + (p.x - e.x) / l * 200; p.y = e.y + (p.y - e.y) / l * 200; } if (e.tied <= 0) { e.t = 4; e.cast = 0; say(e.x, e.y - 40, 'Snap!', '#fff', 1); } const s = e.wob > 3 ? 1 : -1; return [-ux * .5 - uy * s, -uy * .5 + ux * s, .75]; }
    if (e.t <= 0 && l < 195 && !W.foes.some(q => q !== e && q.tied > 0 && !q.dead)) { e.tied = 5; say(p.x, p.y - 44, 'Tied up!', '#ffb0a0', 1); if (!quiet('tie', .2)) tone(300, 700, .16, 'triangle', .06); }
  },
  fanfa(e, d, ux, uy, dt) { // quạt một hơi dài: đứng trong luồng gió thì bị đẩy lùi
    const p = W.p; if (e.gust > 0) { e.gust -= dt; e.cast = .1; if (e.gust < 1.15) { const x = p.x - e.x, y = p.y - e.y, l = hyp(x, y) || 1; if (l < 360 && (x * e.vx + y * e.vy) / l > .84 && !airy()) { p.x += e.vx * 175 * dt; p.y += e.vy * 175 * dt; keep(p, 24); sap('gust', .15); } } e.face = Math.sign(e.vx) || 1; if (e.gust <= 0) e.t = rnd(3, 4); return HALT; }
    if (e.t <= 0 && d < 320) { e.gust = 1.65; e.vx = ux; e.vy = uy; if (!quiet('fan', .2)) noise(500, 1400, 1.2, .08, .8); return HALT; } return skirt(e, d, ux, uy, 210, .8);
  },
  dragp(e, d, ux, uy, dt) { // thân dài năm khúc bò theo đầu, khúc nào chạm cũng đau
    let a = [e.x, e.y], gap = 40; const T = e.seg ||= Array.from({ length: 5 }, (_, i) => [e.x - (e.face || 1) * 34 * (i + 1), e.y]); for (const q of T) { const x = q[0] - a[0], y = q[1] - a[1], l = hyp(x, y) || 1; if (l > gap) { q[0] = a[0] + x / l * gap; q[1] = a[1] + y / l * gap; } if (!airy() && hyp(W.p.x - q[0], W.p.y - q[1]) < 18 + bodyR() - 3) hurtMe(e.dmg * .8, 'dragp'); a = q; gap = 34; }
    if (e.st === 2) { if (e.t <= 0) { e.st = 0; e.t = rnd(2.6, 3.4); } return [e.vx, e.vy, 4.4]; } if (e.st === 1) { if (e.t <= 0) { e.st = 2; e.t = .85; } return HALT; } if (e.t <= 0 && d < 380) { e.st = 1; e.t = .7; e.vx = ux; e.vy = uy; return HALT; }
    const s = Math.sin(W.time * 2.2 + e.wob) * .9, x = ux - uy * s, y = uy + ux * s, l = hyp(x, y) || 1; e.face = Math.sign(x) || 1; return [x / l, y / l, 1.1];
  },
});
function hatWalk(e) { // ba cái mũ đứng ba góc quanh người chơi
  const p = W.p, a = e.wob + W.time * .35 + (e.fa || 0), x = p.x + Math.cos(a) * 205 - e.x, y = p.y + Math.sin(a) * 205 - e.y, l = hyp(x, y) || 1; return [x / l, y / l, Math.min(1.25, l / 24)];
}

/* ---------- lúc trúng đòn, lúc chết ---------- */
function crewGuard(e, d, o) { // nhân sát thương với số trả về
  if (e.id === 'axo') { e.sore = 1.7; return 1; } if (e.id === 'grin0') return .4; if (e.id === 'blow') { if (!e.burst) e.puffy = (e.puffy || 0) + Math.min(.2, d / e.hp0); return 1; } if (o.dot) return 1;
  const clink = () => { if (!quiet('clink', .05)) tone(1700, 1300, .06, 'square', .02); e.clang = W.time + .1; };
  if (e.id === 'arma') { if (e.st) { clink(); return .3; } return e.dz > 0 ? 1.35 : 1; }
  if (e.id === 'dino' && e.fa !== undefined) { const p = W.p, l = hyp(p.x - e.x, p.y - e.y) || 1, c = (Math.cos(e.fa) * (p.x - e.x) + Math.sin(e.fa) * (p.y - e.y)) / l; if (c > .45) { clink(); return .4; } if (c < -.35) { if (W.time > (e.ouch || 0)) { e.ouch = W.time + 1; say(e.x, e.y - 34, 'Kaboom!', '#ffb04a', 1); puff(e.x, e.y, '#ff8a3a', 7); } return 1.7; } } return 1;
}
function castFall(e) { // con mới vừa gục
  if (e.id === 'hatt') for (const q of W.foes) if (q.id === 'hatt0' && q.kin === e.kin && !q.dead) { q.dead = true; puff(q.x, q.y, '#c8f0c8', 8); }
  if (e.pal || W.over || e.nem) return; const w = e.gm || 1; // đang đi theo đội thì máu gấp mấy lần, con sinh ra không được hưởng
  if (e.id === 'chick' && (e.eggs || 0) < 2 && !e.want) { const q = birth('chick0', e.x, e.y, { t: 3, eggs: (e.eggs || 0) + 1, full: e.full || e.hp0 / w }); q.hp = q.hp0 = q.full; }
  if (e.id === 'change' && roomy(4)) { const kin = Math.ceil(rnd(1e9)); for (let i = 0; i < 4; i++) { const a = i / 4 * TAU + e.wob; birth('change0', e.x + Math.cos(a) * 10, e.y + Math.sin(a) * 10, { kin, last: e.last || 0, kx: Math.cos(a) * 330, ky: Math.sin(a) * 330, wob: a }); } }
  if (e.id === 'doll' || e.id === 'doll0' && !e.lay) { const q = birth('doll0', e.x, e.y, { down: .22, rose: 1, lay: e.id === 'doll' ? 0 : 1 }); if (q.lay) { q.hp0 = q.hp *= .6; resize(q, .68); } }
  if (e.id === 'hatt0') say(e.x, e.y - 34, pick(['Empty!', 'Nope!', 'Try again!']), '#c8f0c8', 1); if (e.id === 'nana') spill('peel', e.x, e.y + 16, 20, 10, e);
}

/* ---------- hình đạn, vũng và icon ---------- */
Object.assign(ART, {
  p_dung: [['#6a4a2e', el(0, 0, 42), 7], ['#8a6440', 'M-30 -14C-24 -32 0 -38 14 -32C2 -26 -14 -16 -20 2Z', 0], ['#4a3220', 'M4 6L16 0L18 12L8 18ZM-18 16L-6 14L-8 28L-18 26ZM14 -20L26 -14L20 -4L12 -8Z', 0], ['#8adf4a', 'M-2 -40Q-10 -50 2 -50Q8 -46 4 -38Z', 4]],
  p_ven: [['#4a9a3a', 'M0 -46C14 -20 32 -4 32 16A32 30 0 0 1 -32 16C-32 -4 -14 -20 0 -46Z', 7], ['#a8f06a', 'M-6 -20C-16 -6 -22 4 -20 18C-12 14 -8 0 -2 -10Z', 0], ['#e8ffc0', el(10, 20, 7), 0]],
  p_note: [['#5fe0d0', 'M-34 26A15 12 0 1 1 -14 14V-38L36 -46V12A15 12 0 1 1 22 0V-24L0 -20V26A17 13 0 1 1 -34 26Z', 7], ['#d8fff8', 'M-8 -32L30 -38V-30L-8 -24Z', 0]],
  p_spike: [['#e8a03a', 'M46 0L-20 -20L-34 0L-20 20Z', 7], ['#fff0c0', 'M34 -2L-16 -14L-22 -4Z', 0]],
  p_q: [['#ff7a9a', 'M-26 -18C-28 -44 28 -48 28 -16C28 4 6 4 8 18H-10C-12 -4 8 -6 8 -16C8 -28 -8 -26 -8 -14Z', 7], ['#ff7a9a', el(-1, 36, 11), 6], ['#ffe0e8', 'M-18 -20C-16 -34 4 -38 14 -30C2 -32 -8 -28 -10 -20Z', 0]],
  p_lock: [['#c8ccd8', 'M-24 -4V-18A24 26 0 0 1 24 -18V-4H12V-18A12 13 0 0 0 -12 -18V-4Z', 6], ['#ffc93a', rr(-34, -6, 68, 50, 9), 7], ['#fff0b0', 'M-26 0H18V6H-26Z', 0], ['#5a3a14', 'M0 10A8 8 0 0 1 5 24L8 36H-8L-5 24A8 8 0 0 1 0 10Z', 0]],
  p_rock: [['#7a5a52', 'M-38 8L-28 -26L2 -40L32 -24L42 8L22 36L-16 38Z', 7], ['#a8847a', 'M-26 -18L2 -32L18 -24L-8 -8Z', 0], ['#ff7a2a', 'M-14 12L-2 2L6 14L20 8L10 26L-6 24Z', 0], ['#ffd23f', 'M-4 14L2 10L6 18L0 20Z', 0]],
  p_stone: [['#8a8494', 'M-40 6L-28 -28L4 -40L34 -22L42 10L20 38L-18 36Z', 7], ['#b8b2c4', 'M-28 -18L2 -32L20 -22L-8 -8Z', 0], ['#5f586c', 'M4 8L24 2L20 22L6 26Z', 0]],
  p_tea: [['#c87a3a', 'M0 -42C14 -18 28 -4 28 14A28 27 0 0 1 -28 14C-28 -4 -14 -18 0 -42Z', 7], ['#ffd8a0', 'M-6 -14C-14 -2 -18 6 -16 18C-8 14 -4 2 0 -6Z', 0]],
  p_peel: [['#ffd83a', 'M-6 -40H8L12 -16C30 -10 46 8 46 30C32 20 22 14 10 14C10 28 4 40 -4 46C-12 36 -14 24 -12 12C-24 12 -36 18 -46 28C-44 6 -28 -10 -12 -16Z', 7], ['#fff0a0', 'M14 -8C26 -2 36 8 40 20C30 12 22 8 12 6ZM-14 -8C-26 -2 -36 6 -40 18C-30 10 -22 8 -12 6Z', 0], ['#8a5a1a', 'M-6 -42H8V-34H-6Z', 0]],
});

/* ---------- vẽ ---------- */
const blob = (x, y, r, s) => { cx.beginPath(); for (let i = 0; i <= 26; i++) { const a = i / 26 * TAU, q = r * (1 + Math.sin(a * 3 + s) * .09 + Math.sin(a * 5 + s * 2) * .045); cx.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q * .66); } cx.fill(); };
function drawMess() {
  for (const q of W.mess || []) {
    const a = Math.min(1, q.t * 1.6); if (q.k === 'peel') { put('p_peel', 30, q.x, q.y, { a, rot: Math.sin(q.x) * .5 }); continue; } const C = MESS[q.k], r = q.r * Math.min(1, (q.T - q.t) * 6 + .3); cx.globalAlpha = a * .85; C.forEach((c, i) => { cx.fillStyle = c; blob(q.x - i * 2, q.y - i * 2, r * [1, .84, .4][i], q.x + q.y); });
    if (q.k === 'ven' && !calm) { cx.fillStyle = '#e8ffc0'; for (let i = 0; i < 3; i++) { const u = (W.time * .8 + i * .33) % 1; cx.globalAlpha = a * (1 - u); cx.beginPath(); cx.arc(q.x + Math.cos(i * 2.4 + q.y) * q.r * .5, q.y + Math.sin(i * 2.4) * q.r * .3 - u * 10, 2 + u * 3, 0, TAU); cx.fill(); } } cx.globalAlpha = 1;
  }
}
const AURA = { chill: [142, '#5aa8f0', '#3a86d8'], fishy: [136, '#a8c84a', '#d8f08a'] };
function drawCrewLow() { // dưới chân nhân vật: vũng, vòng lạnh, vòng mùi, đường bay, dây
  drawMess(); for (const e of W.foes) {
    if (e.dead) continue; const Q = AURA[e.id];
    if (Q && !(e.ice > 0)) { cx.globalAlpha = .16; cx.fillStyle = Q[1]; cx.beginPath(); cx.ellipse(e.x, e.y + 10, Q[0], Q[0] * .94, 0, 0, TAU); cx.fill(); cx.globalAlpha = .7; cx.strokeStyle = Q[2]; cx.lineWidth = 2.5; cx.setLineDash([9, 9]); cx.lineDashOffset = calm ? 0 : -W.time * 14; cx.stroke(); cx.setLineDash([]); cx.globalAlpha = 1; }
    if (e.id === 'blade' && e.aim > 0) { const s = Math.sign(e.w), x = e.x - Math.sin(e.ha) * s * e.ar, y = e.y + Math.cos(e.ha) * s * e.ar, a = Math.atan2(e.y - y, e.x - x); cx.strokeStyle = '#c8281e66'; cx.lineWidth = e.r * 1.5; cx.beginPath(); cx.arc(x, y, e.ar, a, a + s * 4.5, s < 0); cx.stroke(); }
    if (e.gust > 0) { const on = e.gust < 1.15, a = Math.atan2(e.vy, e.vx); cx.save(); cx.translate(e.x, e.y); cx.rotate(a); cx.globalAlpha = on ? .2 : .32; cx.fillStyle = on ? '#e8fbff' : '#e02a2a'; cx.beginPath(); cx.moveTo(0, 0); cx.arc(0, 0, 360, -.57, .57); cx.fill(); if (on) { cx.globalAlpha = .75; cx.strokeStyle = '#ffffff'; cx.lineWidth = 3; for (let i = 0; i < 9; i++) { const u = (W.time * 1.7 + i * .37) % 1, b = (i / 8 - .5) * .95; cx.beginPath(); cx.moveTo(Math.cos(b) * u * 330, Math.sin(b) * u * 330); cx.lineTo(Math.cos(b) * (u * 330 + 34), Math.sin(b) * (u * 330 + 34)); cx.stroke(); } } cx.restore(); cx.globalAlpha = 1; }
    if (e.id === 'dino' && e.fa !== undefined && !(e.down > 0)) { cx.globalAlpha = e.clang > W.time ? 1 : .8; cx.strokeStyle = e.clang > W.time ? '#ffffff' : '#ffb04a'; cx.lineWidth = 5; cx.beginPath(); cx.arc(e.x, e.y + 6, e.r + 16, e.fa - .85, e.fa + .85); cx.stroke(); cx.globalAlpha = 1; }
    if (e.hype > W.time && !calm) { cx.globalAlpha = .55; cx.strokeStyle = '#ffb0e0'; cx.lineWidth = 3; for (let i = -1; i < 2; i++) { cx.beginPath(); cx.moveTo(e.x - e.face * (e.r + 4), e.y + i * 8); cx.lineTo(e.x - e.face * (e.r + 16 + Math.sin(W.time * 30 + i) * 5), e.y + i * 8); cx.stroke(); } cx.globalAlpha = 1; }
  }
  for (const q of W.arms || []) { const l = q.l * Math.min(1, (.42 - q.t) * 12 + .4), x = Math.cos(q.a), y = Math.sin(q.a); for (const [c, k] of [[INK, 5], ['#c8486a', 0], ['#ff9aa8', -9]]) { cx.fillStyle = c; cx.globalAlpha = Math.min(1, q.t * 8); cx.beginPath(); for (let i = 0; i <= 12; i++) { const u = i / 12, w = (21 - 15 * u) + k, s = Math.sin(u * 9 + 1) * 9 * u; cx.lineTo(q.x + x * l * u - y * (w + s), q.y + y * l * u + x * (w + s)); } for (let i = 12; i >= 0; i--) { const u = i / 12, w = (21 - 15 * u) + k, s = Math.sin(u * 9 + 1) * 9 * u; cx.lineTo(q.x + x * l * u + y * (w - s), q.y + y * l * u - x * (w - s)); } cx.fill(); } cx.globalAlpha = 1; }
}
function crewList(list) { for (const e of W.foes) if (e.seg && !e.dead && !(e.down > 0)) e.seg.forEach((q, i) => list.push([Math.min(q[1] + 14, e.y + e.f.size * .4) - i * .01, 10, [q[0], q[1], e, i]])); }
function drawSeg([x, y, e, i]) { const k = 58 - i * 4, f = calm || e.ice > 0 ? 0 : Math.floor(W.time * 6 + i) % 4, b = calm ? 0 : Math.sin(W.time * 6 - i) * 3; shadow(x, y + 18, k * .4); put('dragseg@' + f, k, x, y - Math.abs(b), { flip: e.face }); if (e.flash > 0) put('dragseg@' + f, k, x, y - Math.abs(b), { flip: e.face, white: 1, a: .8 }); }
function drawCrewOver(e) { // vẽ ngay sau con quái: viên phân, dây điện
  if (e.id === 'dung' && e.ball > .05) { const s = 14 + e.ball * 34; put('p_dung', s, e.x + e.face * (20 + s * .42), e.y + 22 - s * .4, { rot: calm ? 0 : W.time * 5 * e.face }); }
  if (e.dz > 0) for (let i = 0; i < 3; i++) { const b = W.time * 5 + i * TAU / 3; put('e_stun', 16, e.x + Math.cos(b) * e.r, e.y - e.f.size * .5 + Math.sin(b) * 6); }
}
function drawCrewTop() {
  const p = W.p; for (const e of W.foes) {
    if (e.dead) continue; if (e.wire) { const q = e.wire, on = q.u > .55, dx = q.x - e.x, dy = q.y - e.y, l = hyp(dx, dy) || 1; cx.lineCap = 'round'; if (!on) { cx.globalAlpha = .35 + q.u; cx.strokeStyle = '#d8fff0'; cx.lineWidth = 2; cx.setLineDash([4, 10]); cx.beginPath(); cx.moveTo(e.x, e.y); cx.lineTo(q.x, q.y); cx.stroke(); cx.setLineDash([]); cx.globalAlpha = 1; } else for (const [c, w] of [['#2fd8a8', 9], ['#ffffff', 3.5]]) { cx.strokeStyle = c; cx.lineWidth = w; cx.beginPath(); cx.moveTo(e.x, e.y); const n = Math.max(3, Math.round(l / 26)); for (let i = 1; i < n; i++) { const j = calm ? (i % 2 ? 7 : -7) : Math.sin(i * 7.3 + Math.floor(W.time * 16) * 2.1) * 11; cx.lineTo(e.x + dx * i / n - dy / l * j, e.y + dy * i / n + dx / l * j); } cx.lineTo(q.x, q.y); cx.stroke(); } }
    if (e.tied > 0) { const l = hyp(p.x - e.x, p.y - e.y), g = Math.max(0, 200 - l) * .3; cx.lineCap = 'round'; for (const [c, w] of [[INK, 6], ['#ff8a7a', 3]]) { cx.strokeStyle = c; cx.lineWidth = w; cx.beginPath(); cx.moveTo(e.x + e.face * 14, e.y - 16); cx.quadraticCurveTo((e.x + p.x) / 2, (e.y + p.y) / 2 + g, p.x, p.y + 6); cx.stroke(); } }
  }
  if (sapped('lock') && !W.lost) { const g = W.guns[W.sap.slot]; if (g) { const [x, y] = gunPos(g, p); put('p_lock', 24, x, y - (calm ? 0 : Math.abs(Math.sin(W.time * 5)) * 3)); } }
}
