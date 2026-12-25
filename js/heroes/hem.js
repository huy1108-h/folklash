// Hem and Haw: kim đánh dấu bảy mục tiêu, đứng yên một nhịp để rút chỉ.
const HEM_MAX = 7, HEM_COLOR = '#f08da7', HEM_TIME = .52;
const hemNew = () => ({ serial: 0, cd: .2, ready: 1, marks: [], pull: null });
const hemValid = e => !e.dead && !e.pal && !(e.down > 0) && !(e.air > 0);
const hemMovable = e => !e.f.boss && !e.f.champ && !e.f.elite && !e.f.still && !e.f.prize && !e.f.vip && !e.nem && !e.pup && !(e.held > W.time);

function goodHem(f) {
  const q = f?.hem;
  if (!q) return;
  const n = id => Number.isInteger(id) && id > 0 && id <= q.serial;
  const p = q.pull;
  if (Number.isInteger(q.serial) && q.serial >= 0 && Number.isFinite(q.cd) && [0, 1].includes(q.ready) &&
      Array.isArray(q.marks) && q.marks.length <= HEM_MAX && q.marks.every(n) &&
      (p === null || p && ['x','y','power','t'].every(k => Number.isFinite(p[k])) && p.t >= 0 && p.t <= HEM_TIME &&
        (p.boss === 0 || n(p.boss)) && Array.isArray(p.marks) && p.marks.length <= HEM_MAX && p.marks.every(n))) return;
  delete f.hem;
  for (const e of f.foes || []) { delete e.hemId; delete e.hemCatch; }
}

function hemMark(q, limit, trace = true) {
  const p = W.p, L = foesIn(W.k.hemRange * W.s.range, p.x, p.y);
  for (const e of L) {
    if (!hemValid(e) || q.marks.includes(e.hemId)) continue;
    const id = e.hemId ||= ++q.serial;
    q.marks.push(id);
    const a = Math.atan2(e.y - p.y, e.x - p.x);
    if (trace) W.fx.push({ k: 'slit', x: (p.x + e.x) / 2, y: (p.y + e.y) / 2, a, r: hyp(e.x - p.x, e.y - p.y) / 2, c: HEM_COLOR, t: .1, T: .1 });
    hurtFoe(e, 4 * ultD(), 0, 0, { c: HEM_COLOR, noSparks: !trace });
    if (!quiet('hem', .08)) tone(750, 1050, .065, 'triangle', .07);
    if (--limit <= 0 || q.marks.length >= HEM_MAX) break;
  }
}

function hemBegin(q, power) {
  if (!q.marks.length) return;
  const p = W.p, L = W.foes.filter(e => q.marks.includes(e.hemId) && hemValid(e));
  if (!L.length) { q.marks = []; return; }
  const boss = L.find(e => e.f.boss) || foesIn(235).find(e => e.f.boss && hemValid(e));
  if (boss && !boss.hemId) boss.hemId = ++q.serial;
  const dx = L.reduce((n, e) => n + e.x - p.x, 0) / L.length, dy = L.reduce((n, e) => n + e.y - p.y, 0) / L.length;
  const l = hyp(dx, dy), reach = clamp(l, 112, 150);
  const a = l >= 38 ? Math.atan2(dy, dx) : Math.atan2(-p.y, -p.x) || (p.face < 0 ? Math.PI : 0);
  const target = { x: p.x + Math.cos(a) * reach, y: p.y + Math.sin(a) * reach };
  keep(target, 32);
  if (W.walls) blockAt(target, 14);
  q.pull = { x: boss?.x ?? target.x, y: boss?.y ?? target.y, boss: boss?.hemId || 0, marks: q.marks, t: HEM_TIME, power };
  q.marks = []; q.ready = 0;
  act(p, 'spin', .31);
  if (!quiet('hemPull', .22)) noise(1400, 290, .24, .1, 1.2);
}

function stepHem(dt) {
  const p = W.p, q = W.hem ||= hemNew(), k = W.k;
  if (p.moving) q.ready = 1;
  if (q.pull) {
    const h = q.pull, boss = h.boss && W.foes.find(e => e.hemId === h.boss && hemValid(e));
    if (boss) { h.x = boss.x; h.y = boss.y; }
    h.t = Math.max(0, h.t - dt);
    const L = W.foes.filter(e => h.marks.includes(e.hemId) && hemValid(e));
    for (const e of L) {
      if (!hemMovable(e)) continue;
      const dx = h.x - e.x, dy = h.y - e.y, d = hyp(dx, dy) || 1;
      const gap = boss ? (boss.r + e.r) * .92 : 9, step = Math.min(d - gap, 710 * dt);
      if (step <= 0) continue;
      e.hemCatch = W.time + .1; e.kx = e.ky = 0;
      e.x += dx / d * step; e.y += dy / d * step;
      keep(e, e.r);
      if (W.walls) blockAt(e, e.r);
    }
    if (h.t > 0) return;

    const full = h.marks.length >= HEM_MAX, d = (9 + 2.9 * h.marks.length) * h.power * k.hemDamage * ultD();
    for (const e of L) if (!e.f.boss) hurtFoe(e, d, 0, 0, { c: HEM_COLOR });
    const arrived = boss ? L.filter(e => !e.f.boss && hyp(e.x - boss.x, e.y - boss.y) <= boss.r + e.r + 22).length : 0;
    if (boss) hurtFoe(boss, d * (.9 + arrived * .34), 0, 0, { c: HEM_COLOR });
    if (full) {
      const x = h.x, y = h.y;
      for (const e of foesIn(97 * area(), x, y)) if (!L.includes(e) && e !== boss) hurtFoe(e, d * .7, 0, 0, { c: HEM_COLOR });
      for (let i = 0; i < 7; i++) {
        const a = i * TAU / 7, s = 128;
        shot({ id: 'hem_button', x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, t: .52, spin: 5, size: 29, r: -1000, dmg: 0 });
      }
      ring(x, y, 97 * area(), HEM_COLOR, .28); jolt(4); tally('hemseven');
    }
    q.pull = null;
    return;
  }
  const alive = W.foes.filter(e => q.marks.includes(e.hemId) && hemValid(e));
  q.marks = alive.map(e => e.hemId);
  q.cd -= dt;
  if (q.cd <= 0 && q.marks.length < HEM_MAX) { hemMark(q, 1); q.cd = k.hem; }
  if (q.ready && p.still >= k.hemPause) hemBegin(q, 1);
}

function drawHem() {
  const q = W.hem;
  if (!q || W.over) return;
  const h = q.pull;
  for (const e of W.foes) {
    if (!hemValid(e) || !(h?.marks || q.marks).includes(e.hemId)) continue;
    if (h) {
      cx.lineWidth = 3; cx.strokeStyle = HEM_COLOR; cx.beginPath();
      cx.moveTo(h.x, h.y); cx.lineTo(e.x, e.y); cx.stroke();
    }
    put('hem_button', 21, e.x, e.y - e.r - 12);
  }
}

ART.hem_needle = [[N,'M-38 29L26 -16',10,INK],[N,'M-38 29L26 -16',5,'#e1e5ef'],[N,el(33,-22,13,7),7,'#ead6e1'],[N,'M37 -26Q16 -49 -12 -31Q-35 -15 -22 -2',5,'#e779a2']];
ART.hem_button = [['#ba4d79',el(0,0,39),7],['#fca9bd',el(-5,-6,27),0],...[-11,11].flatMap(x=>[-11,11].map(y=>[INK,el(x,y,5),0]))];
CHARS.hem = { name: 'Hem and Haw', from: 'Germany', gun: 'snip', ic: 'hem_needle', perk: 'Common Thread', s: 'Tags monsters. Stand still to pull the thread',
  desc: 'Needles mark up to seven monsters. Stand still for 0.55 seconds to pull them together. Seven marks burst into buttons. Bosses stay put and take extra damage for every monster pulled into them.',
  bad: '−3% move speed.', st: { spd: -.03, hp: 6 }, k: { hem: .57, hemPause: .55, hemRange: 285, hemDamage: 1 }, tal: [
    ['Seam Allowance', 'Needles reach 75 farther', { k: { hemRange: 75 } }, 'hem_needle'],
    ['Needle Little Time', 'A needle marks a monster every 0.39 seconds', { k: { hem: -.18 } }, 'hem_button'],
    ['Rip at the Seams', 'Thread pulls hit 30% harder', { k: { hemDamage: .3 } }, 'i_dmg'],
  ] };
STARTERS.hem = ['snip','phitieu','whip']; SKIN.hem = '#9a5d48';
ULTS.hem = { name: 'Seams Legit', s: 'Mark the crowd and pull with extra force', ic: 'hem_button', T: .75, on() {
  const q = W.hem ||= hemNew();
  if (q.pull) q.marks = [...q.pull.marks];
  if (q.marks.length < HEM_MAX) hemMark(q, HEM_MAX - q.marks.length, false);
  hemBegin(q, 1.65);
} };

HERO.hem = (p, o) => {
  const skin = '#9a5d48', cloth = '#443664', thread = '#f292a6', hair = '#38273e';
  legs(p, o, '#2f354e', '#c8a077'); p.dy = o.b;
  arm(p, 45, 43, cloth, skin);
  p.fill(cloth, P(22,35,41,34,48,55,39,58,18,55,16,47));
  p.fill('#705b83', P(22,38,27,35,38,54,30,55), {line:0});
  p.fill(thread, P(23,35,29,36,23,44,26,52,23,54,19,45,20,39), {line:0});
  p.fill(thread, P(37,35,41,36,44,43,41,52,37,53,39,43), {line:0});
  p.dot('#ffe29c',24,46,24,49,40,45,39,49,33,52);
  p.fill(skin, C(19,25,23,17,32,15,45,20,47,29,43,37,34,41,24,37,19,31), {soft:1});
  p.fill(hair, C(16,26,13,18,16,12,21,10,20,5,28,4,37,7,46,9,50,19,46,25,39,17,29,18,22,23,20,29));
  p.fill('#92546e', P(17,15,21,10,32,10,47,15,47,18,32,13,18,18), {line:0});
  face(p,o,{eye:'#34273d',brow:hair,lips:0});
  p.fill('#c98b54', E(45,48,5,8)); p.row(thread,42,44,6,1).row(thread,42,47,6,1);
  arm(p, 19, 44, '#705b83', skin);
};
LANDS.hem = { fx: 'leaves', o: { palette: ['#eaa0b0','#ebb88a','#715386'] }, ink: '#524161', draw(L,x,y) {
  L.sky(['#633b61','#9a647e','#f0b99a','#ffd7a1'],0,y-8).sun(x+66,y-88,17,'#ffe8ba','#ffd38f');
  L.range(y-5,hills(17,41,6),'#705773','#a16e83');
  for (const [dx,w,h] of [[-104,42,63],[-63,31,47],[62,39,58],[105,37,71]]) {
    const u=x+dx, l=u-w/2, r=u+w/2;
    L.fill('#ead39e',P(l,y,l,y-h,r,y-h,r,y)); L.fill('#70526c',P(l-6,y-h+5,u,y-h-28,r+6,y-h+5));
    L.fill('#7e5e60',P(l+3,y,l+3,y-h+8,l+7,y-h+8,l+7,y,r-7,y,r-7,y-h+9,r-3,y-h+9,r-3,y));
    L.row('#8f5d58',l+6,y-h+22,w-12,4); L.row('#774e61',u-5,y-23,10,23);
    L.row('#f59f71',u-8,y-h+9,16,9);
  }
  L.ground(y,'#807d53','#b08a6b',['#5e6949','#bba77b','#745e51']).grass(y,'#b3a078',.62);
} };
