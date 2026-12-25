// Joint Venture: cây tre trăm đốt. Hướng và đốt tre lưu theo trận, kể cả lúc đang quét hay gọi về.
const BAMBOO_CAP = 8, BAMBOO_LOOSE = 24, BAMBOO_STEP = 25, BAMBOO_COLOR = '#cfe989';
const bambooCap = () => BAMBOO_CAP + W.k.bambooLong;
const bambooReach = n => 27 + n * BAMBOO_STEP;
const bambooNew = p => ({ x: p.x, y: p.y, a: null, n: 0, travel: 0, serial: 0, loose: [], sweep: null, roll: null });

function goodBamboo(f) {
  const q = f?.bamboo;
  if (!q) return;
  const finite = (o, keys) => o && keys.every(k => Number.isFinite(o[k]));
  const bounded = (n, max) => Number.isInteger(n) && n >= 0 && n <= max;
  const swing = s => finite(s, ['x', 'y', 'a', 'arc', 'u']) && s.u >= 0 && s.u <= 1 && bounded(s.n, 10);
  const loose = l => Array.isArray(l) && l.length <= BAMBOO_LOOSE && l.every(o => finite(o, ['x', 'y', 'a', 't']));
  if (!(finite(q, ['x', 'y', 'travel']) && (q.a === null || Number.isFinite(q.a)) && bounded(q.n, 10) && bounded(q.serial, 1e7) && loose(q.loose) &&
    (q.sweep === null || swing(q.sweep)) && (q.roll === null || finite(q.roll, ['t', 'a', 'u']) && q.roll.t > 0 && q.roll.t <= ULTS.bamboo.T && q.roll.u >= 0 && q.roll.u <= 1 && bounded(q.roll.n, BAMBOO_LOOSE + 10) && loose(q.roll.loose)))) delete f.bamboo;
}

function bambooArc(s, start, end, reach, damage, stamp, c = BAMBOO_COLOR) {
  const a = (start + end) / 2, half = Math.abs(end - start) / 2;
  for (const e of W.foes) {
    if (e.dead || e.down > 0 || e.air > 0 || e.bambooSwing === stamp) continue;
    const x = e.x - s.x, y = e.y - s.y, d = hyp(x, y);
    if (d > reach + e.r || Math.abs(wrapA(Math.atan2(y, x) - a)) > half + Math.atan2(e.r + 8, d)) continue;
    e.bambooSwing = stamp;
    hurtFoe(e, damage, x / (d || 1) * 235, y / (d || 1) * 235, { c });
  }
}

function bambooScatter(q, s) {
  const a = s.a + s.arc, c = Math.cos(a), v = Math.sin(a);
  for (let i = 1; i <= s.n; i++) {
    const o = { x: s.x + c * (29 + BAMBOO_STEP * i), y: s.y + v * (29 + BAMBOO_STEP * i), a: a + (i % 2 ? .38 : -.38), t: .35 };
    keep(o, 20);
    if (W.walls) { blockAt(o, 18); keep(o, 20); }
    q.loose.push(o);
  }
  if (q.loose.length > BAMBOO_LOOSE) q.loose.splice(0, q.loose.length - BAMBOO_LOOSE);
  puff(s.x + c * 50, s.y + v * 50, BAMBOO_COLOR, 6);
}

function stepBamboo(dt) {
  const p = W.p, q = W.bamboo ||= bambooNew(p), k = W.k, cap = bambooCap();
  const dx = p.x - q.x, dy = p.y - q.y, d = hyp(dx, dy);
  q.x = p.x; q.y = p.y;
  if (q.roll) return;

  if (q.sweep) {
    const s = q.sweep, u = Math.min(1, s.u + dt / .22);
    bambooArc(s, s.a + s.arc * s.u, s.a + s.arc * u, bambooReach(s.n), (8 + s.n * 3.55) * k.bambooCut * ultD(), q.serial);
    s.u = u;
    if (u === 1) { bambooScatter(q, s); q.sweep = null; }
  }

  for (let i = q.loose.length - 1; i >= 0; i--) {
    const o = q.loose[i];
    o.t = Math.max(0, o.t - dt);
    if (W.walls) { blockAt(o, 16); keep(o, 20); }
    if (o.t > 0 || q.n >= cap || hyp(o.x - p.x, o.y - p.y) > k.bambooGrab) continue;
    q.loose.splice(i, 1);
    q.n++;
    puff(o.x, o.y, BAMBOO_COLOR, 3);
    if (!quiet('bambooGrab', .08)) tone(500 + q.n * 40, 760 + q.n * 35, .07, 'triangle', .09);
  }

  if (!p.moving || d < 1 || d > 55) return;
  const a = Math.atan2(dy, dx);
  q.a ??= a;
  const turn = wrapA(a - q.a);
  if (Math.abs(turn) >= .82) {
    if (q.n && !q.sweep) {
      q.sweep = { x: p.x, y: p.y, a: q.a + Math.PI, arc: turn, u: 0, n: q.n };
      if (q.n >= BAMBOO_CAP) tally('bamboosweep');
      q.n = 0;
      q.serial++;
      if (!quiet('bambooCut', .2)) { noise(850, 260, .16, .16, .8); tone(330, 160, .14, 'triangle', .09); }
    }
    q.a = a;
    q.travel = 0;
    return;
  }
  if (Math.abs(turn) < .35) q.travel = Math.min(k.bamboo, q.travel + d);
  if (!q.sweep && q.n < cap && q.travel >= k.bamboo) { q.travel = 0; q.n++; }
  if (!q.n) return;

  const x = -Math.cos(q.a), y = -Math.sin(q.a), reach = bambooReach(q.n);
  for (const e of W.foes) {
    if (e.dead || e.down > 0 || e.air > 0 || e.bambooTouch > W.time) continue;
    const dx = e.x - p.x, dy = e.y - p.y, u = dx * x + dy * y;
    if (u < 23 || u > reach + e.r || Math.abs(dx * y - dy * x) > e.r + 8) continue;
    e.bambooTouch = W.time + .68;
    hurtFoe(e, (2 + q.n * .55) * ultD(), 0, 0, { c: BAMBOO_COLOR });
  }
}

function bambooRoll(dt) {
  const q = W.bamboo, s = q.roll, p = W.p;
  s.t = Math.max(0, s.t - dt);
  if (s.u === 0) {
    for (let i = s.loose.length - 1; i >= 0; i--) {
      const o = s.loose[i], dx = p.x - o.x, dy = p.y - o.y, d = hyp(dx, dy);
      const v = Math.min(d, Math.max(960 * dt, d * dt / Math.max(dt, s.t - .43 + dt)));
      o.a = Math.atan2(dy, dx);
      const x = Math.cos(o.a), y = Math.sin(o.a);
      for (const e of W.foes) {
        if (e.dead || e.down > 0 || e.air > 0 || e.bambooRecall > W.time || e.bambooReturns >= 3) continue;
        const dx = e.x - o.x, dy = e.y - o.y, u = clamp(dx * x + dy * y, 0, v);
        if (hyp(dx - x * u, dy - y * u) > e.r + 10) continue;
        e.bambooRecall = W.time + .07;
        e.bambooReturns = (e.bambooReturns || 0) + 1;
        hurtFoe(e, 8 * ultD(), x * 110, y * 110, { c: BAMBOO_COLOR });
      }
      o.x += x * v; o.y += y * v;
      if (d <= v + 14) s.loose.splice(i, 1);
    }
    if (s.loose.length) return;
  }
  const u = Math.min(1, s.u + dt / .31), reach = 235 + Math.min(s.n, 12) * 13;
  bambooArc(p, s.a + s.u * TAU, s.a + u * TAU, reach, (35 + Math.min(s.n, 12) * 2.5) * ultD(), q.serial, '#fff2a8');
  s.u = u;
  if (u < 1) return;
  q.n = Math.min(bambooCap(), Math.max(1, s.n));
  q.roll = null;
  ring(p.x, p.y, reach, BAMBOO_COLOR, .32);
  jolt(5);
}

function drawBamboo() {
  const q = W.bamboo, p = W.p;
  if (!q || W.over) return;
  const stick = (o, a, n, size = 34) => {
    const x = Math.cos(a), y = Math.sin(a);
    for (let i = 0; i < n; i++) {
      const d = 26 + (i + .5) * (size * .74);
      put('bamboo_joint', size, o.x + x * d, o.y + y * d, { rot: a });
    }
  };
  for (const o of q.loose) put('bamboo_joint', 35, o.x, o.y, { rot: o.a });
  if (q.n) stick(p, (q.a ?? (p.face < 0 ? Math.PI : 0)) + Math.PI, q.n);
  if (q.sweep) { const s = q.sweep; stick(s, s.a + s.arc * s.u, s.n); }
  if (q.roll) {
    const s = q.roll;
    for (const o of s.loose) put('bamboo_joint', 43, o.x, o.y, { rot: o.a });
    if (s.u > 0) {
      const a = s.a + s.u * TAU, reach = 235 + Math.min(s.n, 12) * 13;
      cx.save(); cx.strokeStyle = '#fff2a8'; cx.lineWidth = 5; cx.globalAlpha = .65;
      cx.beginPath(); cx.arc(p.x, p.y, reach, Math.max(s.a, a - .55), a); cx.stroke(); cx.restore();
      stick(p, a, 12, (reach - 26) / (12 * .74));
    }
  }
}

ART.bamboo_joint = [[N, 'M-37 1H37', 25, '#273e27'], [N, 'M-37 0H37', 17, '#80aa4a'], [N, 'M-30 -4H30', 5, '#cfe989'], [N, 'M-36 -11V11M36 -11V11', 7, '#577534'], ['#f5dc92', el(36, 0, 3, 7), 0]];
ART.bamboo_roll = [...ART.bamboo_joint, [N, 'M-24 23C-49 10 -40 -29 -12 -36C10 -43 33 -30 35 -15', 6, '#eed480'], ['#eed480', 'M22 -19L39 -7L47 -26Z', 3]];
CHARS.bamboo = { name: 'Joint Venture', s: 'Builds a bamboo pole and swings it on sharp turns', ic: 'bamboo_joint', from: 'Vietnam', gun: 'tre', perk: 'Stick Together', desc: 'Run straight to grow up to 8 bamboo joints behind you. Turn sharply to sweep with the pole and scatter its joints. Run over loose joints to snap them back on.', bad: '−3% weapon damage.', st: { dmg: -.03, hp: 12, spd: .04 }, k: { bamboo: 82, bambooLong: 0, bambooCut: 1, bambooGrab: 36 }, tal: [
  ['Fasten Up', 'Grow a joint every 62 distance instead of 82', { k: { bamboo: -20 } }, 'bamboo_joint'],
  ['Long Division', 'The pole holds 2 more joints', { k: { bambooLong: 2 } }, 'bamboo_roll'],
  ['Swing Shift', 'Turn sweeps deal 35% more damage', { k: { bambooCut: .35 } }, 'i_dmg'],
] };
STARTERS.bamboo = ['tre', 'nonla', 'sticky'];
SKIN.bamboo = '#bc8056';
ULTS.bamboo = { name: 'Roll Call', s: 'Recall every joint through monsters, then sweep full circle', ic: 'bamboo_roll', T: 1.2, on() {
  const p = W.p, q = W.bamboo ||= bambooNew(p);
  if (q.sweep) { bambooScatter(q, q.sweep); q.sweep = null; }
  q.roll = { t: this.T, a: (q.a ?? 0) + Math.PI, u: 0, n: q.n + q.loose.length, loose: q.loose };
  q.n = 0; q.travel = 0; q.loose = []; q.serial++;
  for (const e of W.foes) { e.bambooReturns = 0; e.bambooRecall = 0; }
  act(p, 'spin', .8);
}, step(q, dt) { if (W.bamboo?.roll) bambooRoll(dt); } };

HERO.bamboo = (p, o) => {
  const skin = '#bc8056', shirt = '#527747', light = '#82a75c', ink = '#35232d';
  legs(p, o, '#49465b', skin, 1); p.dy = o.b;
  p.fill('#738b49', P(39, 51, 51, 12, 55, 13, 44, 53));
  p.fill('#b5c06f', P(46, 26, 51, 27, 50, 30, 45, 29, 42, 40, 47, 41, 46, 44, 41, 43), { line: 0 });
  arm(p, 44, 44, shirt, skin);
  p.fill(shirt, P(21, 36, 31, 33, 43, 37, 47, 54, 39, 59, 19, 56, 17, 46));
  p.fill(light, P(24, 37, 28, 36, 39, 51, 43, 53, 39, 56, 29, 48), { line: 0 });
  p.fill('#a65837', P(19, 50, 44, 51, 45, 55, 19, 54));
  p.fill(skin, C(19, 24, 21, 16, 33, 13, 44, 17, 47, 26, 45, 35, 37, 40, 25, 37, 20, 32), { soft: 1 });
  p.fill(ink, C(18, 28, 17, 19, 20, 12, 28, 8, 35, 10, 43, 9, 49, 18, 43, 22, 32, 18, 22, 24));
  p.fill('#d69342', P(17, 20, 25, 16, 45, 15, 47, 19, 26, 20, 18, 24), { line: 0 });
  p.fill('#cf8840', P(20, 19, 15, 26, 9, 24, 13, 21, 9, 18, 16, 17));
  face(p, o, { eye: '#33242a', brow: ink, lips: 0 });
  arm(p, 19, 43, light, skin);
};

LANDS.bamboo = { fx: 'leaves', o: { palette: ['#5d8a4a', '#a4bb63', '#ebd68e'] }, ink: '#363d31', draw(L, x, y) {
  L.sky(['#465979', '#7b9c96', '#dcc58a', '#ffe2a0'], 0, y - 10).sun(x + 48, y - 84, 21, '#ffe6a0', '#f5b878');
  L.range(y - 6, hills(15, 45, 8), '#52706a', '#759273');
  L.ground(y, '#7c944d', '#b2b66a', ['#647947', '#98a560', '#d2bd78']).grass(y, '#bfca75', .8);
  for (const [offset, h, lean] of [[-112, 100, -7], [-92, 123, 12], [-71, 90, -8], [-54, 116, 7], [68, 108, 9], [92, 125, -6], [111, 93, 7]]) {
    const u = x + offset;
    L.fill('#4a663d', P(u - 3, y, u + lean - 3, y - h, u + lean + 3, y - h, u + 3, y));
    for (let z = 10; z < h; z += 13) {
      const a = Math.round(u + lean * z / h);
      L.row('#a2ae64', a - 3, y - z, 7, 2);
      if (z > h / 2) { const side = z % 2 ? -1 : 1; L.fill('#6f9250', P(a, y - z, a + side * 13, y - z - 7, a + side * 21, y - z - 6, a + side * 9, y - z - 1)); }
    }
  }
} };
