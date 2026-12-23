// Bình gốm: thỉnh thoảng hiện trên sân, đi chạm vào thì vỡ ra đồ. Chuỗi hạ gục: hạ liên tục thì được thưởng ngọc.
const JARS = {
  boom: { ic: 'phao', c: '#ff8a3a', w: 3, go: (x, y) => { boom(x, y, 210, 60 * ultD(), { big: 1 }); jolt(12); S.big(); } },
  mag: { ic: 'j_mag', c: '#e5391f', w: 3, go: () => { for (const q of W.drops) q.pull = true; S.up(); } },
  ice: { ic: 'j_ice', c: '#8fdcff', w: 3, go: (x, y) => { ring(x, y, 420, '#c8f0ff', .5); S.lute(); for (const e of foesIn(700)) if (e.f.boss) afflict(e, 'slow'); else { e.ice = Math.max(e.ice, e.f.elite ? 1 : 2.4); e.star = 0; e.stone = 0; } } },
  rage: { ic: 'j_rage', c: '#ff5a3c', w: 3, go: () => { W.hot = 5; act(W.p, 'grow', .5); S.up(); } },
  gem: { ic: 'ngoc', c: '#3ad08a', w: 2, go: (x, y) => { for (let i = 0; i < 6; i++) W.drops.push({ id: 'ngoc', x, y, v: 1 + G.run.wave * .15, vx: rnd(-220, 220), vy: rnd(-220, 220), t: 0 }); } },
  heart: { ic: 'timmau', c: '#ff6a8a', w: 0, go: () => heal(Math.max(5, Math.round(W.s.hp * .12))) },
};
const JAR_LIFE = 11, STREAK_T = 1.7;
function dropJar() {
  const p = W.p, bag = Object.keys(JARS).flatMap(k => Array(k === 'heart' ? p.hp < W.s.hp * .55 ? 4 : 0 : k === 'mag' && W.boss ? 0 : JARS[k].w).fill(k)); let q;
  for (let i = 0; i < 12; i++) { const a = rnd(TAU), l = rnd(130, 230); q = { x: p.x + Math.cos(a) * l, y: p.y + Math.sin(a) * l }; if (hyp(q.x, q.y) < R - 60 && !W.foes.some(e => hyp(e.x - q.x, e.y - q.y) < e.r + 30)) break; q = null; }
  if (!q) return false; W.jars.push({ ...q, id: pick(bag), t: JAR_LIFE, in: .35 }); return true;
}
function stepJars(dt) {
  const L = W.jars ||= [], p = W.p; if (W.hot > 0) { W.hot -= dt; if (!calm && (W.hotT = (W.hotT || 0) - dt) <= 0) { W.hotT = .09; W.fx.push({ k: 'dot', x: p.x + rnd(-16, 16), y: p.y + rnd(0, 24), vx: 0, vy: rnd(-110, -60), r: rnd(3, 6), t: .4, c: pick(['#ff5a3c', '#ffb03a']) }); } }
  if (W.streak && (W.streakT -= dt) <= 0) W.streak = 0; if (W.over) { L.length = 0; return; }
  if ((W.jarT = (W.jarT ?? rnd(5, 9)) - dt) <= 0) W.jarT = L.length < 2 && dropJar() ? rnd(12, 16) / (1 + (W.s.potter || 0)) : 1;
  for (const q of L) { q.t -= dt; q.in = Math.max(0, q.in - dt); if (!q.in && hyp(q.x - p.x, q.y - p.y) < 40) { q.t = 0; const j = JARS[q.id]; puff(q.x, q.y, '#c8703a', 9); puff(q.x, q.y, j.c, 8); ring(q.x, q.y, 60, j.c, .25); noise(2600, 500, .14, .22, 1); tally('jars'); j.go(q.x, q.y); } }
  W.jars = L.filter(q => q.t > 0);
}
function streak(e) { // mỗi 10 con liền nhau thì rơi thêm ngọc
  W.streak = (W.streak || 0) + 1; W.streakT = STREAK_T; peak('streak', W.streak); if (W.streak % 10) return;
  say(W.p.x, W.p.y - 66, `${W.streak} in a row!`, '#ffd23f', 1); if (!quiet('streak', .1)) tone(440 + Math.min(12, W.streak / 10) * 60, 880, .12, 'square', .03); if (!W.boss) for (let i = 0; i < Math.min(3, W.streak / 10); i++) W.drops.push({ id: 'ngoc', x: e.x, y: e.y, v: 1, vx: rnd(-120, 120), vy: rnd(-120, 120), t: 0 });
}
// Bánh quy may mắn: hết wave được một món quà nhỏ
const COOKIES = [{ hp: 4 }, { dmg: .04 }, { as: .04 }, { crit: .03 }, { armor: 1 }, { spd: .02 }, { cash: .05 }];
function openCookie(r) { const o = pick(COOKIES), k = Object.keys(o)[0], v = o[k]; r.boon ||= {}; r.boon[k] = Math.round(((r.boon[k] || 0) + v) * 1000) / 1000; if (!G.manual) news.push({ ic: 'banhquy', name: 'Fortune Cookie', s: `+${STAT[k][2] === '%' ? Math.round(v * 100) + '%' : v} ${STAT[k][1]}` }); }
function drawJars() {
  for (const q of W.jars || []) { const j = JARS[q.id], b = q.in ? 1 - q.in / .35 : 1, up = q.in ? -90 * (1 - b) : 0, u = calm ? 0 : Math.sin(W.time * 4 + q.x) * 3; if (q.t < 2.5 && Math.floor(q.t * 7) % 2) continue; shadow(q.x, q.y + 18, 17 * b); if (!q.in) { cx.globalAlpha = .55; cx.strokeStyle = j.c; cx.lineWidth = 3; cx.beginPath(); cx.ellipse(q.x, q.y + 18, 27 + u, 11 + u * .4, 0, 0, TAU); cx.stroke(); cx.globalAlpha = 1; } put('jar', 46, q.x, q.y + up); put(j.ic, 27, q.x, q.y - 34 + up + u); }
}
