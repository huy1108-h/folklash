// Mô phỏng và vẽ trận đấu. Tâm sân là (0,0). Giao diện nằm trong ui.js.
const cv = document.getElementById('cv'), cx = cv.getContext('2d');
const R = CFG.R, TAU = Math.PI * 2;
const rnd = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a);
const pick = a => a[Math.floor(Math.random() * a.length)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const hyp = Math.hypot;
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const G = { phase: 'menu', paused: false, run: null, manual: false, mute: false };
const input = { keys: new Set(), stick: null, x: 0, y: 0 };
let W = null;

/* ---------- chỉ số ---------- */
const setCount = run => { const c = {}; for (const w of run.weapons) c[WEAPONS[w.id].set] = (c[WEAPONS[w.id].set] || 0) + 1; return c; };
const setTier = n => n >= 6 ? 3 : n >= 4 ? 2 : n >= 2 ? 1 : 0;
function kit(run) { // thông số nội tại sau khi cộng tài năng
  const k = { ...CHARS[run.char].k }; for (const t of run.talents) { const o = CHARS[run.char].tal[t][2].k || {}; for (const q in o) k[q] = (k[q] || 0) + o[q]; } return k;
}
function stats(run) {
  const s = { hp: CFG.baseHp, dmg: 1, as: 1, armor: 0, spd: 1, pick: 1, crit: .05, cash: 1, range: 1, regen: 0, leech: 0, burn: 0, low: 0, luck: 0, poison: 0, stun: 0, critD: 0 }, c = CHARS[run.char], k = kit(run);
  const add = (o, n = 1) => { for (const q in o) s[q] += o[q] * n; };
  add(c.st); for (const t of run.talents) add(c.tal[t][2].st || {}); for (const id in run.items) add(ITEMS[id].st, run.items[id]);
  const n = setCount(run); for (const q in n) { const t = setTier(n[q]); if (t) s[SETS[q].stat] += SETS[q].v[t - 1]; }
  if (k.grow) { s.dmg += k.grow * run.wave; s.hp += k.growHp * run.wave; }
  if (k.revenge) s.dmg += k.revenge * run.deaths;
  for (const id in run.skills) if (SKILLS[id].st) s[SKILLS[id].st] += SKILLS[id].v[run.skills[id] - 1];
  if (k.noRegen) s.regen = 0;
  s.hp = Math.max(10, Math.round(s.hp)); s.spd = Math.max(.5, s.spd); return s;
}

// Máu đi theo suốt ván. Máu tối đa tăng bao nhiêu thì máu hiện có cũng được cộng bấy nhiêu.
function syncHp(run) { const m = stats(run).hp; if (run.hp == null) run.hp = m; else if (m > run.max) run.hp += m - run.max; run.max = m; run.hp = clamp(Math.round(run.hp), 1, m); return run.hp; }
const mend = (run, q) => { syncHp(run); const a = run.hp; run.hp = Math.min(run.max, run.hp + Math.round(run.max * q)); return run.hp - a; };

/* ---------- âm thanh ---------- */
let ac, out, hiss; const last = {};
const quiet = (k, gap) => { if (G.mute || !ac || G.manual) return true; const n = ac.currentTime; if (n - (last[k] || -1) < gap) return true; last[k] = n; return false; };
function tone(f, f2, t, type, v, at = 0) {
  const n = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain(), r = 1 + rnd(-.04, .04); o.type = type; o.frequency.setValueAtTime(f * r, n); o.frequency.exponentialRampToValueAtTime(f2 * r, n + t);
  g.gain.setValueAtTime(v, n); g.gain.exponentialRampToValueAtTime(.0001, n + t); o.connect(g).connect(out); o.start(n); o.stop(n + t);
}
function noise(f, f2, t, v, q = 1, at = 0) { // tiếng gió, tiếng va, tiếng nổ
  const n = ac.currentTime + at, b = ac.createBufferSource(), p = ac.createBiquadFilter(), g = ac.createGain(); b.buffer = hiss; b.loop = true; p.type = 'bandpass'; p.Q.value = q; p.frequency.setValueAtTime(f, n); p.frequency.exponentialRampToValueAtTime(f2, n + t);
  g.gain.setValueAtTime(v, n); g.gain.exponentialRampToValueAtTime(.0001, n + t); b.connect(p).connect(g).connect(out); b.start(n, rnd(.5)); b.stop(n + t);
}
function sfx(f, f2, t, type = 'square', v = .05, gap = .05) { if (!quiet(type + f, gap)) tone(f, f2, t, type, v); }
const S = {
  coin: () => { // nhặt liên tiếp thì nốt cao dần
    if (quiet('coin', .035)) return; const n = ac.currentTime; S.n = n - (S.at || 0) < .7 ? Math.min(16, (S.n || 0) + 1) : 0; S.at = n; const f = 780 * 2 ** (S.n / 12); tone(f, f * 1.5, .09, 'sine', .06);
  },
  kill: () => { if (quiet('kill', .05)) return; tone(260, 60, .14, 'triangle', .12); noise(900, 300, .09, .12); },
  crit: () => { if (quiet('crit', .08)) return; tone(1500, 500, .1, 'triangle', .07); tone(110, 45, .16, 'sine', .22); noise(2600, 700, .08, .16); },
  hurt: () => { if (quiet('hurt', .1)) return; tone(170, 45, .25, 'sawtooth', .1); noise(400, 120, .2, .3); }, boom: () => { if (quiet('boom', .07)) return; tone(110, 28, .4, 'sine', .3); noise(700, 90, .35, .4, .7); },
  big: () => { if (quiet('big', .2)) return; tone(80, 24, .7, 'sine', .4); noise(500, 60, .6, .45, .6); }, buy: () => sfx(440, 880, .14, 'triangle', .1), up: () => { if (!quiet('up', .1)) [523, 784, 1046, 1568].forEach((f, i) => tone(f, f * 1.01, .35, 'triangle', .1, i * .07)); },
  lute: () => { if (!quiet('lute', .2)) [392, 494, 587].forEach((f, i) => tone(f, f * .98, .35, 'triangle', .08, i * .06)); }, win: () => { if (!quiet('win', .5)) [523, 659, 784, 1046].forEach((f, i) => tone(f, f, .25, 'triangle', .1, i * .12)); },
};
// Mỗi vũ khí một tiếng ra đòn
const FIRE = {
  katana: () => noise(2200, 6500, .11, .22, 2), nonla: () => noise(700, 1500, .22, .16, 3), phitieu: () => noise(4200, 7000, .05, .13, 4), riu: () => { noise(420, 900, .2, .24, 2); tone(120, 90, .1, 'sine', .08); },
  tre: () => { noise(500, 1300, .28, .28, 1.5); tone(210, 130, .07, 'triangle', .1); }, gay: () => { noise(900, 2600, .13, .18, 2); tone(300, 620, .12, 'triangle', .06); }, banhmi: () => { noise(1500, 500, .07, .24); tone(190, 110, .07, 'square', .03); },
  sung: () => { noise(2400, 300, .13, .38, .6); tone(240, 50, .1, 'square', .07); }, no: () => { tone(520, 140, .09, 'sawtooth', .05); noise(3200, 1500, .09, .13, 3); }, phao: () => { tone(300, 700, .16, 'sine', .07); noise(5000, 7000, .2, .06, 3); },
  dan: () => [294, 440].forEach((f, i) => tone(f, f * .97, .28, 'triangle', .08, i * .05)), bohung: () => tone(150, 230, .14, 'sawtooth', .035), bua: () => { noise(6000, 900, .16, .22, .8); tone(1300, 90, .16, 'sawtooth', .05); }, den: () => noise(350, 1100, .3, .16, 1.2),
};
// Tiếng trúng đòn theo hệ
const HIT = { ben: () => { noise(5200, 2200, .05, .14, 2); tone(880, 420, .05, 'triangle', .025); }, nang: () => { tone(150, 60, .1, 'sine', .2); noise(650, 250, .07, .2); }, ban: () => { noise(1900, 700, .05, .18); tone(240, 110, .05, 'square', .02); }, phep: () => tone(1050, 560, .08, 'sine', .05) };
const fireSound = id => { if (!quiet('f' + id, .07)) FIRE[id](); }, hitSound = id => { const q = WEAPONS[id]?.set || 'phep'; if (!quiet('h' + q, .045)) HIT[q](); };
function wakeAudio() {
  try {
    if (!ac) { ac = new (window.AudioContext || webkitAudioContext)(); const c = ac.createDynamicsCompressor(); out = ac.createGain(); out.gain.value = .8; out.connect(c).connect(ac.destination); hiss = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = hiss.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    ac.resume();
  } catch { ac = null; }
}

/* ---------- lực đánh: khựng hình, rung, giật ---------- */
const lively = () => !calm && !G.still && !G.manual;
function freeze(t, gap = .3) { if (!lively() || W.time - (W.froze ?? -9) < gap) return; W.froze = W.time; W.stop = Math.max(W.stop, t); }
const jolt = n => { W.shake = Math.min(14, Math.max(W.shake, n)); };
const kick = (a, n) => { W.kx = clamp(W.kx + Math.cos(a) * n, -6, 6); W.ky = clamp(W.ky + Math.sin(a) * n, -6, 6); };
const FOECOL = { cuongthi: '#9fc7a8', matroi: '#6fd0ea', duyeu: '#a766c0', bingo: '#ff983a', wolf: '#a9cdec', mummy: '#e6d9b4', imp: '#ff7a2e', jotun: '#8fc8f0', anubis: '#ffc94d', dragon: '#ff5a2e', chantinh: '#6fb45f', nhannguu: '#b5743c', holy: '#ff8a3a' };

/* ---------- bắt đầu trận ---------- */
const makeGuns = run => run.weapons.map((w, i) => ({ ...w, i, t: rnd(.2, .8), a: 0, swing: 0, away: 0 }));
function startFight() {
  const run = G.run, boss = run.wave >= CFG.waves.length, s = stats(run), sk = {}; syncHp(run); for (const id in run.skills) sk[id] = SKILLS[id].v[run.skills[id] - 1];
  W = { boss, sk, guardT: sk.guard ? 2 : 0, boltT: 2, fren: 0, frenT: 0, t: boss ? 0 : CFG.waves[run.wave], time: 0, s, k: kit(run), foes: [], marks: [], shots: [], bad: [], drops: [], fx: [], txt: [], zones: [], haz: [], terra: [], lavaT: 3, clones: [], hits: 0, gold: 0, thirstT: 0, spawnT: .3, shake: 0, stop: 0, slowT: 0, kx: 0, ky: 0, punch: 0, hurtT: 0, over: 0, got: 0, shotN: 0, perkT: 3, trailT: 0,
    p: { x: 0, y: boss ? 240 : 0, hp: run.hp, inv: 0, face: 1, walk: 0, still: 0, iai: 0, reg: 0 }, guns: makeGuns(run) };
  const M = MAPS[run.map]; makeTerra(); if (boss) { spawnFoe(M.boss, 0, -200); W.bossHp = CFG.bossHp * M.bhp; W.foes[0].hp = W.bossHp; }
  // Wave 4 có một Nhân ngưu, wave 7 có hai.
  if (run.wave === 3) mark('nhannguu', 2); if (run.wave === 6) { mark('nhannguu', 2); mark('nhannguu', 9); }
  if (W.k.grow && run.wave) act(W.p, 'grow', .7);
  G.phase = 'fight'; G.paused = false;
}
// Đóng băng trận đang đánh để lưu lại, và dựng lại y như cũ: máu, giờ, quái, đạn địch, đồ rơi, thời gian hồi chiêu.
// Vũ khí đang bay của mình thì bỏ, nên thoát ra vào lại không bao giờ có lợi.
const FROZEN = ['t', 'time', 'hits', 'gold', 'thirstT', 'spawnT', 'got', 'shotN', 'perkT', 'trailT', 'guardT', 'boltT', 'fren', 'frenT', 'lavaT', 'bossHp', 'rage', 'winded'], FROZEN_LISTS = ['marks', 'bad', 'drops', 'zones', 'haz', 'terra'];
function freezeFight() {
  const o = { p: W.p, foes: W.foes.filter(e => !e.dead).map(({ f, ...e }) => e) }; for (const k of [...FROZEN, ...FROZEN_LISTS]) if (W[k] !== undefined) o[k] = W[k];
  return JSON.parse(JSON.stringify(o, (k, v) => typeof v === 'number' ? Math.round(v * 1000) / 1000 : v));
}
function thawFight(o) {
  o = JSON.parse(JSON.stringify(o)); for (const k of [...FROZEN, ...FROZEN_LISTS]) if (o[k] !== undefined) W[k] = o[k];
  Object.assign(W.p, o.p); W.p.hp = Math.min(W.p.hp, W.s.hp); W.foes = o.foes.map(e => ({ ...e, f: FOES[e.id] })); W.slowT = 1; // chậm lại một nhịp cho kịp nhìn
}
function spawnFoe(id, x, y) {
  const f = FOES[id], w = Math.min(G.run.wave, 7), m = MAPS[G.run.map], hp = f.hp * CFG.hp(w) * m.hp;
  W.foes.push({ id, f, x, y, hp, hp0: hp, r: f.r, dmg: f.dmg * CFG.dmg(w) * m.dmg, t: rnd(.6, 1.6) * (f.shoot || 1), st: 0, kx: 0, ky: 0, flash: 0, face: 1, wob: rnd(TAU), n: 0, burn: 0, ice: 0, slow: 0 });
}
function mark(id, t = .9) {
  let x, y, n = 0; do { const a = rnd(TAU), d = Math.sqrt(rnd()) * (R - 50); x = Math.cos(a) * d; y = Math.sin(a) * d; } while (hyp(x - W.p.x, y - W.p.y) < 220 && n++ < 20);
  W.marks.push({ id, x, y, t });
}
const keep = (o, m) => { const d = hyp(o.x, o.y); if (d > R - m) { o.x *= (R - m) / d; o.y *= (R - m) / d; } };

/* ---------- hiệu ứng ---------- */
function say(x, y, s, c = '#fff', big = 0) { if (W.txt.length < 50) W.txt.push({ x: x + rnd(-10, 10), y, s, c, t: big ? .85 : .65, T: big ? .85 : .65, big }); }
function puff(x, y, c, n = 6) { for (let i = 0; i < n && W.fx.length < 240; i++) { const a = rnd(TAU), v = rnd(40, 190); W.fx.push({ k: 'dot', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: rnd(3, 7), t: rnd(.25, .5), c }); } }
// tia lửa bắn theo hướng đòn đánh
function sparks(x, y, a, n, c, v = 330) { for (let i = 0; i < n && W.fx.length < 220; i++) { const b = a + rnd(-.6, .6), q = v * rnd(.5, 1.2); W.fx.push({ k: 'line', x, y, vx: Math.cos(b) * q, vy: Math.sin(b) * q, t: rnd(.1, .2), T: .2, c }); } }
const ring = (x, y, r, c, T = .35) => W.fx.push({ k: 'ring', x, y, r, t: T, T, c });
function heal(n) { const p = W.p; if (p.hp <= 0 || p.hp >= W.s.hp) return; p.hp = Math.min(W.s.hp, p.hp + n); say(p.x, p.y - 44, '+' + n, '#8df0b0', 1); }

/* ---------- sát thương ---------- */
const wounded = () => 1 - clamp(W.p.hp / W.s.hp, 0, 1);
function dmgOf(g, mul = 1) {
  const w = WEAPONS[g.id], k = W.k; let m = W.s.dmg; if (W.p.hp < W.s.hp / 2) m += W.s.low; if (k.rageDmg) m += k.rageDmg * wounded(); if (w.melee && k.melee) m += k.melee; if (k.full && W.p.hp >= W.s.hp * .8) m += k.full;
  return w.dmg * CFG.lvDmg[g.lv - 1] * Math.max(.2, m) * mul;
}
function hurtFoe(e, d, kx = 0, ky = 0, o = {}) {
  if (e.dead || e.down > 0) return; const k = W.k, w = WEAPONS[o.w], set = w?.set, boss = e.f.boss, sure = !o.dot && W.p.iai > 0;
  const crit = !o.dot && (sure || Math.random() < W.s.crit + (o.crit || 0));
  if (crit) d *= (sure ? k.iai : set === 'ban' ? 2.75 : 2) + W.s.critD; if (e.ice > 0 && k.song) d *= 1.5; if (e.shk > 0) d *= 1.2;
  if (!o.dot) {
    hitSound(o.w); if (!boss || W.time - (e.lit || -1) > .35) { e.flash = .08; e.lit = W.time; }
    const ha = kx || ky ? Math.atan2(ky, kx) : Math.atan2(e.y - W.p.y, e.x - W.p.x); e.hx = Math.cos(ha); e.hy = Math.sin(ha); e.pop = .16;
    const hx = e.x - e.hx * e.r * .6, hy = e.y - e.hy * e.r * .6; sparks(hx, hy, ha, crit ? 5 : 2, crit ? '#ffe15a' : '#fff8ea');
    if (crit) { S.crit(); freeze(sure ? .07 : .035, sure ? .15 : .4); jolt(sure ? 6 : 3); critFx(e, set, d, hx, hy, ha, sure); }
    const m = boss ? 0 : 1 / (1 + e.r / 30) * (e.id === 'nhannguu' ? .2 : 1); e.kx += kx * m; e.ky += ky * m;
  }
  e.hp -= d;
  if (boss) { W.sum = (W.sum || 0) + d; if (crit) W.sumC = 1; if (W.time - (W.sumT || 0) > .3) { say(e.x, e.y - 90, Math.round(W.sum), W.sumC ? '#ffd23f' : '#fff', 1); W.sum = W.sumC = 0; W.sumT = W.time; } }
  else say(e.x, e.y - e.r, Math.max(1, Math.round(d)), o.c || (crit ? '#ffd23f' : '#fff'), crit || o.big);
  if (W.sk.vamp && !o.dot && W.time - (W.vampT || -1) > .35 && Math.random() < W.sk.vamp) { W.vampT = W.time; heal(1); }
  if (e.hp <= 0) return killFoe(e, o); if (o.dot) return;
  if (w?.fx && Math.random() < w.fx[1]) afflict(e, w.fx[0], d); if (o.burn) afflict(e, 'burn', d); for (const q of ['burn', 'poison', 'stun']) if (W.s[q] && Math.random() < W.s[q]) afflict(e, q, d);
  if (o.ice && !boss) { e.ice = Math.max(e.ice, o.ice * (e.id === 'nhannguu' ? .4 : 1)); e.star = 0; } if (k.curse) afflict(e, 'slow');
}
// Mỗi hệ vũ khí có một kiểu chí mạng riêng
function critFx(e, set, d, x, y, a, sure) {
  if (sure) W.fx.push({ k: 'star', x, y, r: 46, a: rnd(TAU), t: .16, T: .16 });
  if (set === 'ben') { for (const q of [-.5, .5]) W.fx.push({ k: 'slit', x: e.x, y: e.y, a: a + 1.57 + q, r: e.r * 1.7, c: '#ff3b2e', t: .2, T: .2 }); afflict(e, 'bleed', d); afflict(e, 'bleed', d); }
  else if (set === 'nang') { ring(e.x, e.y + e.r * .5, e.r * 2, '#ffe15a', .25); W.fx.push({ k: 'star', x, y, r: 38, a: rnd(TAU), t: .16, T: .16 }); afflict(e, 'stun', d); }
  else if (set === 'ban') { W.fx.push({ k: 'aim', x: e.x, y: e.y, r: e.r * 1.5, t: .28, T: .28 }); sparks(e.x, e.y, a, 6, '#ff5a3c', 460); }
  else if (set === 'phep') { ring(e.x, e.y, 74, '#c79bff', .3); W.fx.push({ k: 'flash', x: e.x, y: e.y, r: 44, t: .12, T: .12 }); for (const q of W.foes) if (q !== e && !q.dead && hyp(q.x - e.x, q.y - e.y) < 74 + q.r) hurtFoe(q, d * .4, 0, 0, { dot: 1, c: '#d9b8ff' }); }
}
function afflict(e, q, d = 0) {
  if (e.dead) return; const boss = e.f.boss;
  if (q === 'burn') { e.burn = 3; e.burnD = Math.max(e.burnD || 0, 4 + d * .15); }
  else if (q === 'poison') { e.psn = Math.min(6, (e.psn || 0) + 1); e.psnT = 4; e.psnD = Math.max(e.psnD || 0, 1.2 + d * .05); }
  else if (q === 'shock') e.shk = 3; else if (q === 'slow') e.slow = 1.2;
  else if (q === 'stun') { if (boss) e.slow = 1.2; else if (!(e.stunCd > 0)) { e.ice = Math.max(e.ice, e.id === 'nhannguu' ? .35 : .8); e.star = 1; e.stunCd = 2; } }
  else if (q === 'bleed') { e.bld = (e.bld || 0) + 1; e.bldT = 4; if (e.bld >= 4) { e.bld = 0; puff(e.x, e.y, '#d8221c', 12); W.fx.push({ k: 'slit', x: e.x, y: e.y, a: rnd(TAU), r: e.r * 2, c: '#d8221c', t: .25, T: .25 }); hurtFoe(e, (boss ? 0 : e.hp0 * .1) + 8 + d * 1.2, 0, 0, { dot: 1, c: '#ff5a4d', big: 1 }); } }
  if (e.burn > 0 && e.psn >= 2 && !e.dead) { // Cháy gặp Độc thì nổ
    const n = e.psn * (e.psnD || 1) * 5; e.psn = 0; e.burn = 0; W.fx.push({ k: 'flash', x: e.x, y: e.y, r: 62, t: .14, T: .14 }); ring(e.x, e.y, 84, '#9be05a', .32); puff(e.x, e.y, '#9be05a', 10); S.boom(); jolt(4); tally('chem');
    for (const f of W.foes) if (!f.dead && hyp(f.x - e.x, f.y - e.y) < 84 + f.r) hurtFoe(f, n, 0, 0, { dot: 1, c: '#c4f09c', big: 1 });
  }
}
function killFoe(e, o = {}) {
  const run = G.run;
  if (e.f.again && !e.rose) { e.rose = 1; e.down = 1.2; e.hp = e.hp0 * .45; e.burn = e.psn = e.bld = e.shk = 0; e.ice = 0; puff(e.x, e.y, '#e6d9b4', 8); S.kill(); return; } // xác ướp ngã xuống rồi dậy lại
  e.dead = true; run.kills++; tally('kills'); S.kill(); if (e.id === 'nhannguu') tally('minos');
  if (e.id === 'imp') danger(e.x, e.y, 62, .6, e.dmg * 1.3, { foe: 1 });
  if (e.stone && e.ice > 0) { puff(e.x, e.y, '#c8c4d0', 14); ring(e.x, e.y, 96, '#e8e4f0', .3); for (const q of W.foes) if (q !== e && !q.dead && hyp(q.x - e.x, q.y - e.y) < 96 + q.r) hurtFoe(q, W.k.shard * W.s.dmg * (1 + .3 * run.wave), 0, 0, { dot: 1, c: '#e8e4f0' }); }
  if (W.k.bite && Math.random() < W.k.bite) heal(1);
  if (W.fx.length < 260) W.fx.push({ k: 'corpse', id: e.id, size: e.f.size, x: e.x, y: e.y, vx: (e.hx || 0) * (e.f.boss ? 60 : 330), vy: (e.hy || 0) * (e.f.boss ? 60 : 330), flip: e.face, vr: (e.hx < 0 ? -1 : 1) * (e.f.boss ? 1 : 7), t: e.f.boss ? 1.5 : .34, T: e.f.boss ? 1.5 : .34 });
  if (e.f.boss) { W.over = 1.9; W.won = true; W.bad = []; puff(e.x, e.y, BOSS[e.id].c, 60); puff(e.x, e.y, '#fff8ea', 40); W.shake = 14; W.punch = 1; if (lively()) { W.stop = .16; W.slowT = 1.1; } S.big(); S.win(); for (const q of W.foes) if (q !== e && !q.dead) { q.dead = true; puff(q.x, q.y, '#fff3da', 5); } return; }
  puff(e.x, e.y, FOECOL[e.id], e.f.elite ? 18 : 6); if (e.f.elite) { ring(e.x, e.y, 110, '#ffd23f', .35); jolt(9); S.big(); W.punch = .7; freeze(.09, 0); }
  if (!W.boss) for (let v = e.f.cash; v > 0; v -= 5) W.drops.push({ id: 'ngoc', x: e.x, y: e.y, v: Math.min(5, v), vx: rnd(-160, 160) * (e.f.elite ? 1 : .4), vy: rnd(-160, 160) * (e.f.elite ? 1 : .4), t: 0 });
  if (W.sk.frenzy) { W.fren = Math.min(10, W.fren + 1); W.frenT = 4; }
  if (Math.random() < CFG.heart + (W.sk.feast || 0) || e.id === 'nhannguu') W.drops.push({ id: 'timmau', x: e.x + 10, y: e.y, v: CFG.heartHp, vx: 0, vy: 0, t: 0 });
  if (e.id === 'bingo') for (let i = 0; i < 6; i++) shoot(e, i / 6 * TAU, 130, 'luama', e.dmg * .7);
  if (W.s.leech && Math.random() < W.s.leech) heal(2); if (o.feed && Math.random() < o.feed) heal(2);
  if (W.k.swarm && Math.random() < W.k.swarm && W.shots.length < 120) bug(e.x, e.y, W.k.swarmDmg * W.s.dmg * (1 + .16 * run.wave), 0);
}
function hurtMe(d) {
  const p = W.p, k = W.k, run = G.run; if (p.inv > 0 || W.over) return;
  if (p.guard) { p.guard = 0; W.guardT = W.sk.guard; p.inv = .5; ring(p.x, p.y, 74, '#8fd8ff', .3); sparks(p.x, p.y, rnd(TAU), 8, '#d8f4ff'); say(p.x, p.y - 44, 'Block', '#8fd8ff', 1); S.crit(); return; }
  if (W.sk.dodge && Math.random() < W.sk.dodge) { p.inv = .4; puff(p.x, p.y + 20, '#d8fff0', 6); say(p.x, p.y - 44, 'Dodge', '#d8fff0', 1); return; }
  if (k.calm && p.still > .2) d *= .5; let ar = W.s.armor; if (k.wall && p.hp < W.s.hp / 2) ar += k.wall; if (k.ramArm && p.ramT >= k.ram) ar += k.ramArm;
  d = Math.max(1, Math.round(ar >= 0 ? d / (1 + ar * .09) : d * (1 - ar * .09))); p.hp -= d; p.inv = .5; W.hits++; W.shake = 9; W.hurtT = .4; p.pop = .2; S.hurt(); freeze(.06, .2); say(p.x, p.y - 40, '−' + d, '#ff5a4d', 1);
  if (W.sk.thorn) { ring(p.x, p.y, 140, '#8fd05f', .3); for (const e of W.foes) { const q = hyp(e.x - p.x, e.y - p.y) || 1; if (!e.dead && q < 140 + e.r) hurtFoe(e, W.sk.thorn * W.s.dmg * (1 + .12 * run.wave), (e.x - p.x) / q * 300, (e.y - p.y) / q * 300); } }
  if (p.hp > 0 && W.sk.wind && !W.winded && p.hp < W.s.hp * .35) { W.winded = 1; heal(Math.round(W.s.hp * W.sk.wind)); toast('Second Wind!'); ring(p.x, p.y, 130, '#ff9a3d', .5); act(p, 'rise', .5); S.lute(); }
  if (p.hp > 0) return;
  const reborn = k.lives && run.deaths < k.lives;
  if (reborn || run.items.bupbe) {
    if (reborn) run.deaths++; else delete run.items.bupbe; act(p, 'rise', 1.1);
    W.s = stats(run); p.hp = Math.round(W.s.hp * (reborn ? k.back : .5)); p.inv = 1.8; W.bad = []; toast(reborn ? 'Reborn!' : 'Saved by the Nesting Doll!'); ring(p.x, p.y, 260, '#ffd23f', .5);
    for (const e of W.foes) { const q = hyp(e.x - p.x, e.y - p.y) || 1; if (q < 280) { if (reborn && k.blast) hurtFoe(e, 90 * W.s.dmg, 0, 0, {}); if (!e.f.boss) { e.kx += (e.x - p.x) / q * 600; e.ky += (e.y - p.y) / q * 600; } } }
  } else { p.hp = 0; W.over = 1.3; W.lost = true; setRun(null); puff(p.x, p.y, '#c8281e', 40); S.big(); if (lively()) { W.stop = .18; W.slowT = .6; } }
}
function boom(x, y, r, dmg, o = {}) {
  ring(x, y, r, '#ff8a3a', .3); puff(x, y, '#ffd23f', 8); puff(x, y, '#5b3a2a', 4); W.fx.push({ k: 'flash', x, y, r: r * .75, t: .1, T: .1 }); jolt(r > 75 ? 6 : 3); S.boom();
  for (const e of W.foes) { const d = hyp(e.x - x, e.y - y) || 1; if (d < r + e.r) hurtFoe(e, dmg, (e.x - x) / d * 240, (e.y - y) / d * 240, o); }
}

/* ---------- tư thế ra đòn của nhân vật ---------- */
const POSE = { katana: 'slash', banhmi: 'slash', tre: 'slam', gay: 'thrust', sung: 'shoot', no: 'shoot', bohung: 'cast', dan: 'cast', bua: 'cast', den: 'throw', phao: 'throw', riu: 'throw', nonla: 'throw', phitieu: 'throw' };
const PLEN = { slash: .22, slam: .36, thrust: .26, shoot: .15, throw: .24, cast: .3 }, PRI = { shoot: 1, throw: 2, cast: 2, slash: 3, thrust: 4, slam: 5 };
function strike(o, id, a) { const k = POSE[id], c = o.atk; if (c && c.t > c.T * .3 && PRI[k] <= PRI[c.k]) return; o.atk = { k, a, t: PLEN[k], T: PLEN[k] }; if (!o.moving && Math.abs(Math.cos(a)) > .2) o.face = Math.sign(Math.cos(a)); }
const act = (o, k, T) => { o.act = { k, t: T, T }; }; // động tác riêng của nội tại
const tickPose = (o, dt) => { if (o.atk && (o.atk.t -= dt) <= 0) o.atk = null; if (o.act && (o.act.t -= dt) <= 0) o.act = null; };
function pose(o) {
  const r = { x: 0, y: 0, rot: 0, sx: 1, sy: 1 }, f = o.face, c = o.atk, A = o.act;
  if (c) {
    const q = 1 - c.t / c.T, u = Math.sin(q * Math.PI), ca = Math.cos(c.a), sa = Math.sin(c.a);
    if (c.k === 'slash') { r.x = ca * 13 * u; r.y = sa * 9 * u; r.rot = f * (-.28 + q * .62) * (1 - q * q * .6); r.sx = 1 + .08 * u; }
    else if (c.k === 'thrust') { const v = q < .25 ? -q * 1.6 : Math.sin((q - .25) / .75 * Math.PI); r.x = ca * 17 * v; r.y = sa * 13 * v; r.rot = f * .2 * v; r.sx = 1 + .14 * v; r.sy = 1 - .08 * v; }
    else if (c.k === 'slam') { if (q < .55) { const v = Math.sin(q / .55 * Math.PI); r.y = -20 * v; r.sy = 1 + .12 * v; r.sx = 1 - .08 * v; r.rot = f * q * 1.1; } else { const v = Math.sin((q - .55) / .45 * Math.PI); r.sy = 1 - .2 * v; r.sx = 1 + .2 * v; r.y = 5 * v; } }
    else if (c.k === 'shoot') { const v = 1 - q; r.x = -ca * 7 * v; r.y = -sa * 5 * v; r.rot = -f * .15 * v; r.sx = 1 - .06 * v; }
    else if (c.k === 'throw') { r.rot = f * (q < .3 ? -q : -.3 + (q - .3) * 1.5) * (q > .75 ? (1 - q) * 4 : 1); r.x = ca * 8 * u; r.y = -5 * u; }
    else { r.y = -9 * u; r.sy = 1 + .13 * u; r.sx = 1 - .07 * u; }
  }
  if (A) {
    const q = 1 - A.t / A.T, u = Math.sin(q * Math.PI);
    if (A.k === 'spin') { r.sx *= Math.cos(q * TAU); r.y -= 12 * u; } else if (A.k === 'rise') { r.y -= 46 * u; r.sy *= 1 + .1 * u; } else if (A.k === 'grow') { const g = 1 + .4 * u; r.sx *= g; r.sy *= g; }
    else if (A.k === 'song') { r.rot += Math.sin(q * TAU * 2) * .13; r.y -= Math.abs(Math.sin(q * TAU)) * 7; } else if (A.k === 'iai') { r.sx *= 1 + .3 * u; r.sy *= 1 - .16 * u; r.rot += f * .3 * u; }
  }
  return r;
}
const SKIN = { giong: '#f2b98a', tam: '#f7cba4', thachsanh: '#d99260', samurai: '#f2c79f', viking: '#f4c39b', caoboi: '#e9ae7d', xacuop: '#e9dcc0', ngokhong: '#a35f2a', lucha: '#d99a66', gorgon: '#8fce86', robin: '#f2c096', dracula: '#e6dcf0' };

/* ---------- vũ khí ---------- */
const gunPos = (g, o) => { const n = o.guns ? o.guns.length : W.guns.length, a = g.i / Math.max(1, n) * TAU - (n > 2 ? Math.PI / 2 : 0); return [o.x + Math.cos(a) * 46, o.y - 4 + Math.sin(a) * 38]; };
function nearest(x, y, r, skip) { let b = null, bd = r; for (const e of W.foes) { if (e.dead || skip?.has(e)) continue; if (e.down > 0) continue; const d = hyp(e.x - x, e.y - y) - e.r; if (d < bd) { bd = d; b = e; } } return b; }
const shot = o => { const s = { r: 14, pierce: 0, hit: new Set(), kb: .15, o: {}, size: 30, ...o }; if (!s.lob && !s.home) s.pierce += W.k.pierce || 0; W.shots.push(s); return s; };
const bug = (x, y, dmg, bang) => shot({ id: 'bohung', x, y, vx: rnd(-90, 90), vy: rnd(-90, 90), v: 330, home: 1, t: 3.2, dmg, size: 28, r: 13, bang });
const area = () => Math.min(1.8, W.s.range);

function stepGun(g, dt, o, mul = 1) {
  const w = WEAPONS[g.id], [x, y] = gunPos(g, o), rg = w.range * W.s.range, up = g.lv >= 3; g.swing = Math.max(0, g.swing - dt); g.away = Math.max(0, g.away - dt); g.kick = Math.max(0, (g.kick || 0) - dt * 7); g.t -= dt;
  const e = nearest(o.x, o.y, rg); if (!e) return; const a = Math.atan2(e.y - y, e.x - x); if (!g.swing) g.a = a;
  if (g.t > 0) return; g.t = w.cd * CFG.lvCd[g.lv - 1] / Math.max(.3, W.s.as + (W.k.rage || 0) * wounded() + W.fren * (W.sk.frenzy || 0)) * rnd(.94, 1.06);
  if (W.p.still >= (W.k.still || 99) && W.p.iai <= 0) { W.p.iai = .5; W.p.still = 0; ring(W.p.x, W.p.y, 70, '#fff', .25); act(W.p, 'iai', .3); W.fx.push({ k: 'slit', x: W.p.x + Math.cos(a) * 90, y: W.p.y + Math.sin(a) * 90, a, r: 190, c: '#fff', t: .24, T: .24 }); }
  const k = W.k; let d = dmgOf(g, mul); const ca = Math.cos(a), sa = Math.sin(a), op = { crit: w.crit, w: g.id }, mine = o === W.p; if (mine) fireSound(g.id); g.kick = 1; strike(o, g.id, a);
  if (mine && !w.melee && (w.set === 'ban' || g.id === 'riu')) kick(a + Math.PI, g.id === 'sung' ? 2.6 : 1.6);
  if (k.six && !w.melee && ++W.shotN % k.six === 0) { d *= k.sixMul; g.hot = 1; say(x, y - 16, 'Bang!', '#ffd23f', 1); act(o, 'spin', .32); } else g.hot = 0;
  const go = (id, v, t, more = {}, b = a) => shot({ id, x, y, vx: Math.cos(b) * v, vy: Math.sin(b) * v, t, dmg: d, rot: b, o: op, hi: up, ...more, size: (more.size || 30) * (g.hot ? 1.6 : 1) });
  const cone = (half, from = o) => { for (const q of W.foes) { const dx = q.x - from.x, dy = q.y - from.y, l = hyp(dx, dy) || 1; if (l > rg + q.r) continue; let z = Math.abs(Math.atan2(dy, dx) - a); if (z > Math.PI) z = TAU - z; if (z < half) hurtFoe(q, d, dx / l * 280, dy / l * 280, op); } };
  switch (g.id) {
    case 'katana': g.swing = g.T = .16; if (mine) kick(a, 2); W.fx.push({ k: 'arc', x: o.x, y: o.y, r: rg, a, h: 1.1, t: .16, T: .16, hi: up }); cone(1.1); if (up) go('song', 520, .6, { pierce: 9, size: 56, r: 26, dmg: d * .6 }); break;
    case 'banhmi': g.swing = g.T = .2; if (mine) kick(a, 2); op.feed = up ? .25 : .1; W.fx.push({ k: 'arc', x: o.x, y: o.y, r: rg, a, h: .85, t: .18, T: .18, hi: up }); cone(.85); break;
    case 'tre': g.swing = g.T = .34; if (mine) jolt(2.5); op.burn = up; for (const q of W.foes) { const l = hyp(q.x - o.x, q.y - o.y) || 1; if (l < rg + q.r) hurtFoe(q, d, (q.x - o.x) / l * 340, (q.y - o.y) / l * 340, op); } break;
    case 'gay': g.swing = g.T = .24; if (mine) kick(a, 3.5); sparks(o.x + ca * rg, o.y + sa * rg, a, 5, up ? '#ffd23f' : '#fff8ea', 240); for (const q of W.foes) { const dx = q.x - o.x, dy = q.y - o.y, u = dx * ca + dy * sa, v = Math.abs(dy * ca - dx * sa); if (v < q.r + (up ? 30 : 15) && u < rg + q.r && u > (up ? -rg * .8 : -10)) hurtFoe(q, d, ca * 260 * Math.sign(u), sa * 260 * Math.sign(u), op); } break;
    case 'nonla': g.away = .9; for (const b of up ? [-.3, .3] : [0]) go('nonla', 430, rg / 430, { ret: o, pierce: 99, size: 42, r: 19, spin: 14, g }, a + b); break;
    case 'phitieu': go('phitieu', 560, rg / 560, { pierce: 1, spin: 20, size: 24, bounce: up ? 1 : 0 }, a + rnd(-.08, .08)); break;
    case 'riu': g.away = .4; go('riu', 400, rg / 400, { pierce: 99, spin: 13, size: 44, r: 21, kb: .4, end: up ? 'boom' : 0 }); break;
    case 'sung': W.fx.push({ k: 'muz', x: x + ca * 24, y: y + sa * 24, a, r: g.hot ? 34 : 20, t: .07, T: .07 }); if (g.hot) { jolt(5); freeze(.03, .3); } go('dan1', 720, rg / 720, { size: 20, r: 10, bounce: up ? 2 : 0 }); break;
    case 'no': for (const b of up ? [-.3, -.15, 0, .15, .3] : [-.17, 0, .17]) go('ten', 600, rg / 600, { size: 34, r: 11, pierce: up ? 3 : 0 }, a + b); break;
    case 'phao': case 'den': { const l = hyp(e.x - x, e.y - y), T = clamp(l / 420, .25, .8); g.away = .3; go(g.id, 0, T, { T, lob: 1, vx: (e.x - x) / T, vy: (e.y - y) / T, size: 34, spin: 8, up }); break; }
    case 'dan': ring(o.x, o.y, rg, up ? '#ffd23f' : '#8fe0e6'); ring(o.x, o.y, rg * .7, '#fff8ea', .28); op.ice = up ? .9 : 0; for (const q of W.foes) { const l = hyp(q.x - o.x, q.y - o.y) || 1; if (l < rg + q.r) hurtFoe(q, d, (q.x - o.x) / l * 330, (q.y - o.y) / l * 330, op); } break;
    case 'bohung': { const s = bug(x, y, d, up); s.vx = ca * 200; s.vy = sa * 200; s.o = op; break; }
    case 'bua': { if (mine) jolt(2); g.swing = g.T = .18; let px = x, py = y, q = e; const seen = new Set(), pts = [[x, y]]; for (let i = 0; q && i < (up ? 7 : 3); i++) { seen.add(q); pts.push([q.x, q.y]); hurtFoe(q, d * (1 - i * .08), 0, 0, op); px = q.x; py = q.y; q = nearest(px, py, 170, seen); } W.fx.push({ k: 'zap', pts, x, y, t: .2, T: .2 }); for (const [u, v] of pts.slice(1)) W.fx.push({ k: 'flash', x: u, y: v, r: 22, t: .09, T: .09 }); }
  }
}

/* ---------- kỹ năng bị động ---------- */
const wispAt = i => { const a = W.time * 2.6 + i / W.sk.wisp * TAU; return [W.p.x + Math.cos(a) * 96, W.p.y + Math.sin(a) * 96]; };
function stepSkills(dt) {
  const p = W.p, k = W.sk, w = G.run.wave; if (W.over) return;
  if (k.guard && !p.guard && (W.guardT -= dt) <= 0) { p.guard = 1; ring(p.x, p.y, 46, '#8fd8ff', .3); }
  if (W.fren && (W.frenT -= dt) <= 0) W.fren = 0;
  if (k.wisp) for (let i = 0; i < k.wisp; i++) { const [x, y] = wispAt(i); for (const e of W.foes) if (!e.dead && !(e.wispT > W.time) && hyp(e.x - x, e.y - y) < e.r + 15) { e.wispT = W.time + .5; const a = Math.atan2(e.y - p.y, e.x - p.x); hurtFoe(e, 12 * W.s.dmg * (1 + .3 * w), Math.cos(a) * 120, Math.sin(a) * 120); if (Math.random() < .3) afflict(e, 'burn', 12); } }
  if (k.bolt && (W.boltT -= dt) <= 0) {
    const L = W.foes.filter(e => !e.dead && hyp(e.x - p.x, e.y - p.y) < 460); W.boltT = L.length ? k.bolt : .3;
    for (let i = 0; i < 3 && L.length; i++) { const e = L.splice(Math.floor(rnd(L.length)), 1)[0]; W.fx.push({ k: 'zap', pts: [[e.x + 30, e.y - 330], [e.x - 14, e.y - 170], [e.x, e.y]], x: e.x, y: e.y, t: .22, T: .22 }, { k: 'flash', x: e.x, y: e.y, r: 34, t: .1, T: .1 }); afflict(e, 'shock'); hurtFoe(e, 24 * W.s.dmg * (1 + .32 * w)); if (i === 0) fireSound('bua'); }
  }
}

/* ---------- nội tại nhân vật ---------- */
function stepPerk(dt) {
  const p = W.p, k = W.k; W.perkT -= dt; p.iai = Math.max(0, p.iai - dt);
  if (W.s.regen) { p.reg += W.s.regen * dt; if (p.reg >= 1) { p.reg--; if (p.hp < W.s.hp) p.hp = Math.min(W.s.hp, p.hp + 1); } }
  stepSkills(dt);
  if (k.trail && p.moving && (W.trailT -= dt) <= 0) { W.trailT = .22; W.zones.push({ x: p.x, y: p.y + 14, r: 34, t: 1.8, tick: 0, dmg: 5 * W.s.dmg * (1 + .3 * G.run.wave) }); }
  if (k.song && W.perkT <= 0) { W.perkT = k.song; S.lute(); act(p, 'song', .9); for (const j of [-1, 0, 1]) W.txt.push({ x: p.x + j * 30, y: p.y - 48 - (j ? 0 : 12), s: '♪', c: '#ffd23f', t: .9, T: .9, big: 1 }); ring(p.x, p.y, k.songR, '#ffd23f', .5); if (k.songHeal) heal(k.songHeal); for (const e of W.foes) if (!e.f.boss && hyp(e.x - p.x, e.y - p.y) < k.songR + e.r) e.ice = Math.max(e.ice, k.songT * (e.id === 'nhannguu' ? .4 : 1)); }
  if (k.clone && W.perkT <= 0) { W.perkT = k.clone; act(p, 'spin', .36); for (let i = 0; i < k.cloneN; i++) { const a = rnd(TAU), c = { x: p.x + Math.cos(a) * 90, y: p.y + Math.sin(a) * 90, t: k.cloneT, face: 1, a }; c.guns = makeGuns(G.run); keep(c, 30); puff(c.x, c.y, '#fff', 10); W.clones.push(c); } }
  if (k.gaze && W.perkT <= 0) { // biến 3 con gần nhất thành đá
    W.perkT = k.gaze; act(p, 'rise', .4); S.crit(); ring(p.x, p.y, 200, '#8fdc6a', .4); const L = W.foes.filter(e => !e.dead && !e.f.boss && !(e.down > 0)).sort((a, b) => hyp(a.x - p.x, a.y - p.y) - hyp(b.x - p.x, b.y - p.y)).slice(0, k.gazeN), B = W.foes.find(e => e.f.boss && !e.dead); if (B) { puff(B.x, B.y - 30, '#c8c4d0', 14); hurtFoe(B, k.shard * 5 * W.s.dmg * (1 + .3 * G.run.wave), 0, 0, { dot: 1, c: '#e8e4f0' }); } // trùm không hoá đá, chỉ nứt ra
    for (const e of L) { e.ice = k.gazeT * (e.f.elite ? .5 : 1); e.stone = 1; e.star = 0; e.st = 0; W.fx.push({ k: 'zap', pts: [[p.x + p.face * 8, p.y - 14], [e.x, e.y]], x: p.x, y: p.y, t: .16, T: .16 }); puff(e.x, e.y, '#c8c4d0', 6); }
  }
  if (k.ram) { // chạy lấy đà rồi húc
    p.ramT = p.moving ? Math.min(k.ram + .2, (p.ramT || 0) + dt) : Math.max(0, (p.ramT || 0) - dt * 3);
    if (p.ramT >= k.ram) { if ((W.dustT = (W.dustT || 0) - dt) <= 0) { W.dustT = .06; W.fx.push({ k: 'dot', x: p.x - p.face * 10, y: p.y + 26, vx: rnd(-30, 30), vy: rnd(-40, 0), r: rnd(3, 6), t: .3, c: '#fff3da' }); }
      for (const e of W.foes) if (!e.dead && !(e.ramT > W.time) && hyp(e.x - p.x, e.y - p.y) < e.r + 30) { e.ramT = W.time + .5; const a = Math.atan2(e.y - p.y, e.x - p.x), big = e.f.elite || e.f.boss; hurtFoe(e, k.ramDmg * W.s.dmg * (1 + .3 * G.run.wave), Math.cos(a) * 620, Math.sin(a) * 620, { big: 1 }); jolt(4); S.crit(); if (big) { p.ramT = 0; break; } } }
  }
  if (k.thirst && !W.over && (W.thirstT += dt) >= k.thirst) { W.thirstT = 0; if (p.hp > W.s.hp * .3) p.hp--; }
  for (const c of W.clones) { c.t -= dt; tickPose(c, dt); const e = nearest(c.x, c.y, 900); if (e) { const dx = e.x - c.x, dy = e.y - c.y, l = hyp(dx, dy) || 1; c.face = Math.sign(dx) || 1; if (l > 95) { c.x += dx / l * 190 * dt; c.y += dy / l * 190 * dt; } } for (const g of c.guns) stepGun(g, dt, c, .5); if (c.t <= 0) puff(c.x, c.y, '#fff', 8); }
  W.clones = W.clones.filter(c => c.t > 0);
}

/* ---------- yêu quái ---------- */
function shoot(e, a, v, id, dmg = e.dmg) { if (W.bad.length < 160) W.bad.push({ x: e.x, y: e.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, id, dmg, r: 11, t: 6 }); }
function stepFoe(e, dt) {
  const p = W.p, dx = p.x - e.x, dy = p.y - e.y, d = hyp(dx, dy) || 1, ux = dx / d, uy = dy / d, f = e.f; let v = f.spd, mx = ux, my = uy;
  e.flash = Math.max(0, e.flash - dt); e.pop = Math.max(0, (e.pop || 0) - dt); if (e.burn > 0) { e.burn -= dt; e.bt = (e.bt || 0) - dt; if (e.bt <= 0) { e.bt = .5; hurtFoe(e, e.burnD * .5, 0, 0, { dot: 1, c: '#ffa04a' }); if (e.dead) return; } }
  if (e.slow > 0) { e.slow -= dt; v *= f.boss ? .85 : .65; } if (e.shk > 0) e.shk -= dt; if (e.stunCd > 0) e.stunCd -= dt; if (e.bldT > 0 && (e.bldT -= dt) <= 0) e.bld = 0;
  if (e.psn > 0) { e.pt = (e.pt || 0) - dt; if (e.pt <= 0) { e.pt = .5; hurtFoe(e, e.psn * e.psnD, 0, 0, { dot: 1, c: '#a8e07a' }); if (e.dead) return; } if ((e.psnT -= dt) <= 0) { e.psn = 0; e.psnD = 0; } }
  const q = Math.exp(-7 * dt); e.x += e.kx * dt; e.y += e.ky * dt; e.kx *= q; e.ky *= q;
  if (e.down > 0) { if ((e.down -= dt) <= 0) { e.down = 0; puff(e.x, e.y, '#6affc0', 8); } return; }
  if (e.ice > 0) { e.ice -= dt; if (e.ice <= 0) e.stone = 0; keep(e, e.r); return; }
  e.t -= dt; if (Math.abs(dx) > 6) e.face = Math.sign(dx);
  if (e.id === 'duyeu') { if (d < 230) { mx = -ux * .5; my = -uy * .5; } else if (d < 300) v = 0; if (e.t <= 0 && d < 520) { e.t = 2.8; shoot(e, Math.atan2(dy, dx), 175, 'loi'); } }
  else if (e.id === 'cuongthi') v *= Math.max(0, Math.sin(W.time * 6 + e.wob)) * 1.9 + .12; // cương thi nhảy từng nhịp
  else if (f.boss && bossFlow(e, dt, 0)) v *= .25;
  else if (f.dash || (f.boss && e.st)) { // ngắm rồi lao thẳng: [tầm, thời gian ngắm, tốc độ, lao bao lâu, nghỉ]
    const [far, aim, fast, go, rest] = f.dash || [0, .75, 560, .7, 0];
    if (e.st === 0 && d < far && e.t <= 0) { e.st = 1; e.t = aim; e.vx = ux; e.vy = uy; } else if (e.st === 1) { v = 0; if (e.t <= 0) { e.st = 2; e.t = go; } }
    else if (e.st === 2) { v = fast; mx = e.vx; my = e.vy; e.face = Math.sign(e.vx) || 1; if (e.t <= 0) { e.st = f.boss ? 0 : 3; e.t = 1; } } else if (e.st === 3) { v *= .15; if (e.t <= 0) { e.st = 0; e.t = rest; } }
  } else if (f.boss) {
    const low = e.hp < W.bossHp * .5; if (low) v *= 1.15; if (low && !W.rage) { W.rage = 1; toast(BOSS[e.id].say); } if (e.t <= 0) bossTurn(e, Math.atan2(dy, dx), low);
  }
  e.x += mx * v * dt; e.y += my * v * dt; keep(e, e.r); if (d < e.r + 17 && !(W.k.ram && p.ramT >= W.k.ram && !f.elite && !f.boss)) hurtMe(e.dmg * (e.st === 2 ? 1.4 : 1));
}

/* ---------- một bước mô phỏng ---------- */
function step(dt) {
  const p = W.p, run = G.run; W.time += dt; W.shake = Math.max(0, W.shake - dt * 32); const ease = Math.exp(-16 * dt); W.kx *= ease; W.ky *= ease; W.punch = Math.max(0, W.punch - dt * 3.5); W.hurtT = Math.max(0, W.hurtT - dt); p.pop = Math.max(0, (p.pop || 0) - dt); tickPose(p, dt);
  for (const f of W.fx) { f.t -= dt; if (f.vx) { f.x += f.vx * dt; f.y += f.vy * dt; } } for (const t of W.txt) { t.t -= dt; t.y -= 55 * dt; }
  W.fx = W.fx.filter(f => f.t > 0); W.txt = W.txt.filter(t => t.t > 0);
  if (W.over) { W.over -= dt; W.foes = W.foes.filter(e => !e.dead); if (W.over <= 0) { W.over = 0; finishFight(); } return; }

  let ix = input.x, iy = input.y;
  if (!G.manual) { const h = (...c) => c.some(q => input.keys.has(q)) ? 1 : 0; ix = h('KeyD', 'ArrowRight') - h('KeyA', 'ArrowLeft'); iy = h('KeyS', 'ArrowDown') - h('KeyW', 'ArrowUp'); if (input.stick) { ix = input.stick.dx; iy = input.stick.dy; } }
  const m = hyp(ix, iy); if (m > 1) { ix /= m; iy /= m; }
  const soil = W.terra.length && inTerra(p) ? MAPS[run.map].terra : '', sp = 230 * W.s.spd * (soil === 'mud' ? .55 : soil === 'ice' ? 1.12 : 1), gl = soil === 'ice' ? 1 - Math.exp(-2.6 * dt) : 1;
  p.vx = (p.vx || 0) + (ix * sp - (p.vx || 0)) * gl; p.vy = (p.vy || 0) + (iy * sp - (p.vy || 0)) * gl; p.x += p.vx * dt; p.y += p.vy * dt; keep(p, 24); p.moving = m > .1; p.still = p.moving ? 0 : p.still + dt; if (p.moving) p.walk += dt * 13; if (Math.abs(ix) > .1) p.face = Math.sign(ix); p.inv = Math.max(0, p.inv - dt);

  const w = Math.min(run.wave, 7), pool = ['cuongthi', 'cuongthi', 'matroi']; if (w >= 1) pool.push('duyeu'); if (w >= 2) pool.push('bingo'); if (w >= 4) pool.push('matroi', 'bingo'); if (w >= 2 && Math.random() < .06 + .02 * w) pool.push('chantinh', 'chantinh'); const own = MAPS[run.map].foe; if (own) pool.push(own, own, ...(w >= 2 ? [own] : []));
  W.spawnT -= dt; if (W.spawnT <= 0 && W.foes.length + W.marks.length < CFG.maxFoes) { W.spawnT = (W.boss ? 2.2 : 1) / CFG.spawn(W.boss ? 2 : w) * rnd(.6, 1.4); mark(pick(pool)); }
  for (const k of W.marks) { k.t -= dt; if (k.t <= 0) { spawnFoe(k.id, k.x, k.y); if (k.id === 'nhannguu') toast('A Minotaur appears!'); } } W.marks = W.marks.filter(k => k.t > 0);

  for (const e of W.foes) if (!e.dead) stepFoe(e, dt);
  for (let i = 0; i < W.foes.length; i++) for (let j = i + 1; j < W.foes.length; j++) {
    const a = W.foes[i], b = W.foes[j], dx = b.x - a.x, dy = b.y - a.y, Q = (a.r + b.r) * .85; if (Math.abs(dx) > Q || Math.abs(dy) > Q) continue; const d = hyp(dx, dy) || .1; if (d >= Q) continue;
    const q = (Q - d) / d * .4, wa = b.r / (a.r + b.r), wb = 1 - wa; a.x -= dx * q * wa; a.y -= dy * q * wa; b.x += dx * q * wb; b.y += dy * q * wb;
  }
  stepHaz(dt); stepPerk(dt); for (const g of W.guns) stepGun(g, dt, p);

  for (const s of W.shots) {
    s.t -= dt;
    if (s.home) { const e = nearest(s.x, s.y, 700); if (e) { const dx = e.x - s.x, dy = e.y - s.y, l = hyp(dx, dy) || 1, q = Math.min(1, 7 * dt); s.vx += (dx / l * s.v - s.vx) * q; s.vy += (dy / l * s.v - s.vy) * q; } s.rot = Math.atan2(s.vy, s.vx); if (s.t <= 0) { s.end = 0; s.dead = true; continue; } }
    else if (s.ret && s.t <= 0) { if (!s.back) { s.back = true; s.hit = new Set(); } const dx = s.ret.x - s.x, dy = s.ret.y - s.y, l = hyp(dx, dy) || 1; s.vx = dx / l * 470; s.vy = dy / l * 470; if (l < 28 || s.t < -4) { s.dead = true; s.g.away = 0; } }
    s.x += s.vx * dt; s.y += s.vy * dt;
    if (s.lob) { if (s.t <= 0) { s.dead = true; if (s.id === 'phao') { boom(s.x, s.y, (s.mini ? 55 : 92) * area(), s.dmg, s.o); if (s.up && !s.mini) for (let i = 0; i < 3; i++) { const a = rnd(TAU); shot({ id: 'phao', x: s.x, y: s.y, vx: Math.cos(a) * 200, vy: Math.sin(a) * 200, t: .4, T: .4, lob: 1, mini: 1, dmg: s.dmg * .45, size: 20, spin: 12, o: s.o, late: 1 }); } } else W.zones.push({ x: s.x, y: s.y, r: 62 * area() * (s.up ? 1.5 : 1), t: s.up ? 5 : 3, tick: 0, dmg: s.dmg, fx: 1 }); } continue; }
    if (s.t <= 0 && !s.ret) { s.dead = true; if (s.end === 'boom') boom(s.x, s.y, 80 * area(), s.dmg * .7, s.o); continue; }
    for (const e of W.foes) {
      if (e.dead || s.hit.has(e) || hyp(e.x - s.x, e.y - s.y) > e.r + s.r) continue; s.hit.add(e); hurtFoe(e, s.dmg, s.vx * s.kb, s.vy * s.kb, s.o);
      if (s.home) { s.dead = true; if (s.bang) boom(s.x, s.y, 60 * area(), s.dmg * .6, s.o); break; }
      if (s.bounce > 0) { const q = nearest(s.x, s.y, 260, s.hit); if (q) { s.bounce--; const v = hyp(s.vx, s.vy), a = Math.atan2(q.y - s.y, q.x - s.x); s.vx = Math.cos(a) * v; s.vy = Math.sin(a) * v; s.rot = a; s.t = .5; break; } }
      if (s.pierce-- <= 0) { s.dead = true; break; }
    }
  }
  for (const z of W.zones) { z.t -= dt; z.tick -= dt; if (z.tick <= 0) { z.tick = .4; for (const e of W.foes) if (hyp(e.x - z.x, e.y - z.y) < z.r + e.r * .5) { hurtFoe(e, z.dmg, 0, 0, { dot: 1, c: '#ffa04a' }); if (z.fx && Math.random() < WEAPONS.den.fx[1]) afflict(e, 'burn', z.dmg * 2); } } }
  for (const b of W.bad) { b.t -= dt; b.x += b.vx * dt; b.y += b.vy * dt; if (hyp(b.x - p.x, b.y - p.y) < b.r + 14) { hurtMe(b.dmg); b.t = 0; } if (hyp(b.x, b.y) > R) b.t = 0; }
  for (const q of W.drops) {
    q.t += dt; const dx = p.x - q.x, dy = p.y - q.y, d = hyp(dx, dy) || 1; if (q.t > .25 && d < 85 * W.s.pick) q.pull = true;
    if (q.pull) { const v = 330 + q.t * 200; q.x += dx / d * v * dt; q.y += dy / d * v * dt; } else { q.x += q.vx * dt; q.y += q.vy * dt; keep(q, 18); q.vx *= .92; q.vy *= .92; }
    if (d < 24) { q.end = true; collect(q); }
  }
  W.foes = W.foes.filter(e => !e.dead); W.shots = W.shots.filter(s => !s.dead); W.bad = W.bad.filter(b => b.t > 0); W.drops = W.drops.filter(q => !q.end); W.zones = W.zones.filter(z => z.t > 0);
  if (!W.boss && !W.over) { const o = Math.ceil(W.t); W.t -= dt; const n = Math.ceil(W.t); if (n !== o && n <= 5 && n > 0) sfx(600, 600, .07, 'square', .04); if (W.t <= 0) endWave(); }
}
function collect(q, k = 1) { if (q.id === 'timmau') { if (k === 1) heal(q.v); return; } const v = q.v * W.s.cash * k; S.coin(); G.run.cash += v; W.got += v;
  if (W.k.gold && k === 1) { W.gold += q.v; while (W.gold >= W.k.gold) { W.gold -= W.k.gold; const p = W.p, e = nearest(p.x, p.y, 700); if (!e) break; const a = Math.atan2(e.y - p.y, e.x - p.x); shot({ id: 'ten', x: p.x, y: p.y, vx: Math.cos(a) * 760, vy: Math.sin(a) * 760, rot: a, t: 1, dmg: W.k.goldDmg * W.s.dmg * (1 + .3 * G.run.wave), size: 50, r: 16, pierce: 99, hi: 1 }); act(p, 'iai', .2); } } }
function endWave() {
  for (const q of W.drops) collect(q, .5); W.drops = []; W.bad = []; W.shots = []; W.marks = []; W.zones = []; W.haz = []; for (const e of W.foes) { e.dead = true; puff(e.x, e.y, '#fff3da', 3); } W.over = 1.1; toast('Wave clear!'); S.win();
}
function finishFight() {
  if (W.lost) return showEnd('lost'); if (W.won) return showEnd('won');
  tally('waves'); peak('best', G.run.wave + 1); if (!W.hits && G.run.wave >= 2) peak('clean', 1); if (W.p.hp <= 5) peak('thread', 1); earn(4 + (G.run.wave === 3 ? 3 : G.run.wave === 6 ? 6 : 0)); saveMeta(); checkAch();
  const run = G.run; run.hp = Math.max(1, Math.ceil(W.p.hp)); run.max = W.s.hp; run.wave++; run.cash = Math.floor(run.cash); run.rerolls = 0; run.patches = 0; syncHp(run); if (W.sk.medic) mend(run, W.sk.medic); rollOffers(run);
  run.pick = CFG.talentAt.includes(run.wave) ? 'talent' : 'skill'; if (run.pick === 'skill') { rollSkills(run); if (!run.choices.length) run.pick = 0; } if (run.pick) openTalent(); else openShop();
}

/* ---------- vẽ ---------- */
let floor;
function makeFloor() { // mặt trống đồng Đông Sơn
  const B = 70, c = document.createElement('canvas'); c.width = c.height = 2 * (R + B); const x = c.getContext('2d'); x.translate(R + B, R + B); x.lineJoin = 'round';
  const disc = (r, f) => { x.fillStyle = f; x.beginPath(); x.arc(0, 0, r, 0, TAU); x.fill(); }, line = (r, w = 3, s = '#a87840') => { x.strokeStyle = s; x.lineWidth = w; x.beginPath(); x.arc(0, 0, r, 0, TAU); x.stroke(); };
  disc(R + 44, '#1b0d0b'); disc(R + 34, '#8a5a26'); disc(R + 22, '#a9742f'); disc(R + 6, INK); disc(R, '#c99a5c'); disc(R * .82, '#c39153'); disc(R * .56, '#c99a5c'); disc(R * .3, '#bf8d4e');
  const around = (n, r, f) => { for (let i = 0; i < n; i++) { x.save(); x.rotate(i / n * TAU); x.translate(r, 0); f(i); x.restore(); } };
  for (const r of [R * .97, R * .9, R * .82, R * .8, R * .58, R * .56, R * .33, R * .3]) line(r);
  x.fillStyle = '#b58348'; around(90, R * .9, () => { x.beginPath(); x.moveTo(0, -13); x.lineTo(R * .065, 0); x.lineTo(0, 13); x.fill(); });
  around(60, R * .86, () => { x.strokeStyle = '#a87840'; x.lineWidth = 3; x.beginPath(); x.arc(0, 0, 10, 0, TAU); x.stroke(); x.beginPath(); x.arc(0, 0, 3, 0, TAU); x.fill(); });
  x.fillStyle = '#b07d42'; around(14, R * .69, () => { x.rotate(Math.PI / 2); x.scale(1.25, 1.25); x.fill(new Path2D('M-46 4L-20 -2Q-14 -14 -6 -12L-26 -34Q0 -30 12 -10Q26 -8 34 -16Q38 -24 46 -20L66 -16L46 -12Q42 2 24 8Q14 26 -10 34Q0 18 -2 10Q-24 14 -46 4Z')); });
  around(28, R * .44, i => { x.fillStyle = '#b58348'; x.beginPath(); if (i % 2) { x.moveTo(-38, 0); x.lineTo(0, -16); x.lineTo(38, 0); x.lineTo(0, 16); } else x.arc(0, 0, 9, 0, TAU); x.fill(); });
  x.fillStyle = '#e0b469'; x.fill(new Path2D(star(14, R * .27, R * .09))); disc(R * .075, '#ecc67f'); x.strokeStyle = '#a87840'; x.lineWidth = 3; x.stroke(new Path2D(star(14, R * .27, R * .09)));
  x.fillStyle = '#f2b33d'; around(36, R + 28, () => { x.beginPath(); x.arc(0, 0, 5, 0, TAU); x.fill(); }); // thu nhỏ rồi phóng lại cho ra chất pixel
  const n = Math.round(c.width / 2.4), k = document.createElement('canvas'); k.width = k.height = n; k.getContext('2d').drawImage(c, 0, 0, n, n); return blow(k, 2);
}
const put = (id, size, x, y, { rot = 0, flip = 1, fy = 1, sx = 1, sy = 1, white = 0, a = 1 } = {}) => { const hero = isHero(id), beast = isBeast(id); cx.save(); cx.translate(x, y); if (rot) cx.rotate(rot); cx.scale(flip * sx, fy * sy); cx.globalAlpha = a; if (beast) { const n = id.split('@')[0], b = BEAST[n], f = FOES[n], k = (f.k || 1.2) * size / f.size; cx.drawImage(sprite(id, size, white), -b.w / 2 * k, size * .46 - b.foot * k, b.w * k, b.h * k); } else if (hero) { const k = size / 58; cx.drawImage(sprite(id, size, white), -HW / 2 * k, size * .5 - 61 * k, HW * k, HH * k); } else cx.drawImage(sprite(id, size, white), -size * .62, -size * .62, size * 1.24, size * 1.24); cx.restore(); };
// Khung hình của nhân vật: bước đi, thở, chớp mắt
const gait = (id, o, t) => id + (o.moving ? '@w' + Math.floor(t * 9) % 4 : t % 3.4 < .12 ? '@b' : Math.floor(t * 2.4) % 2 ? '@i1' : '');
const shadow = (x, y, r) => { cx.fillStyle = '#4a240f55'; cx.beginPath(); cx.ellipse(x, y, r, r * .34, 0, 0, TAU); cx.fill(); };
const AIM = new Set(['katana', 'riu', 'tre', 'gay', 'banhmi', 'sung', 'no', 'bua', 'bohung', 'dan']);

const BURST = new Path2D(star(6, 1, .38));
const auraAt = (x, y, r, t) => { const p = new Path2D(); for (let i = 0; i <= 18; i++) { const a = i / 18 * TAU, up = Math.max(0, -Math.sin(a)), q = r * (1 + (i % 2 ? .16 : 0) + up * (.25 + Math.sin(t * 18 + i * 2) * .14)); p.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } return p; };
const hand = (x, y, al) => { cx.globalAlpha = al; cx.fillStyle = SKIN[G.run.char]; cx.strokeStyle = INK; cx.lineWidth = 2.5; cx.beginPath(); cx.arc(x, y, 5.5, 0, TAU); cx.fill(); cx.stroke(); cx.globalAlpha = 1; };
function drawGuns(o, guns, al = 1) {
  for (const g of guns) {
    if (g.away) continue; const w = WEAPONS[g.id], [x, y] = gunPos(g, o), left = Math.cos(g.a) < 0, q = g.swing ? 1 - g.swing / g.T : 0, rg = w.range * W.s.range;
    if (g.swing && w.melee) {
      if (g.id === 'gay') { const l = rg * Math.sin(q * Math.PI), up = g.lv >= 3; put('gay', 200, o.x + Math.cos(g.a) * l * (up ? .1 : .5), o.y + Math.sin(g.a) * l * (up ? .1 : .5), { rot: g.a, sx: Math.max(.18, l * (up ? 1.8 : 1) / 200), sy: up ? .5 : .3, a: al }); }
      else { const a = g.id === 'tre' ? g.a + q * TAU : g.a + (q - .5) * 2.2;
        if (g.id === 'tre') { cx.globalAlpha = .5 * al * (1 - q * .5); cx.strokeStyle = g.lv >= 3 ? '#ff9a3d' : '#dff0b8'; cx.lineWidth = rg * .34; cx.lineCap = 'butt'; cx.beginPath(); cx.arc(o.x, o.y, rg * .8, a - Math.min(1.7, q * TAU), a); cx.stroke(); cx.lineCap = 'round'; cx.globalAlpha = 1; } put(g.id, rg * .8, o.x + Math.cos(a) * rg * .58, o.y + Math.sin(a) * rg * .58, { rot: a, a: al }); hand(o.x + Math.cos(a) * rg * .27, o.y + Math.sin(a) * rg * .27, al); }
      continue;
    }
    const kb = (g.kick || 0) * (w.melee ? 0 : 11), gx = x - Math.cos(g.a) * kb, gy = y - Math.sin(g.a) * kb;
    if (g.lv >= 3) { cx.globalAlpha = al * (.42 + Math.sin(W.time * 5 + g.i) * .14); cx.fillStyle = '#ffe15a'; cx.beginPath(); cx.arc(gx, gy, 21, 0, TAU); cx.fill(); cx.globalAlpha = 1; } // hào quang tuyệt kỹ
    put(g.id, 32 + g.lv * 2, gx, gy, AIM.has(g.id) ? { rot: g.a + (g.id === 'bua' && g.swing ? Math.sin(q * 3) * .9 : 0), fy: left ? -1 : 1, a: al } : { a: al });
    if (AIM.has(g.id) && g.id !== 'bohung') hand(gx - Math.cos(g.a) * 9, gy - Math.sin(g.a) * 9 + (g.id === 'sung' ? 5 : 0), al);
  }
}
function draw() {
  const dpr = Math.min(2, devicePixelRatio || 1), w = cv.clientWidth, h = cv.clientHeight; if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
  if (!W || G.phase !== 'fight') return; floor = floorOf(G.run.map);
  const p = W.p, run = G.run, live = !calm && !G.still, z = clamp(Math.min(w, h) / 640, .74, 1.5) * (live ? 1 + W.punch * .05 : 1), vw = w / z, vh = h / z, M = R + 60, cam = (q, v) => v >= 2 * M ? -v / 2 : clamp(q - v / 2, -M, M - v);
  let ox = cam(p.x, vw), oy = cam(p.y, vh); if (live) { ox += W.kx + rnd(-1, 1) * W.shake; oy += W.ky + rnd(-1, 1) * W.shake; }
  cx.setTransform(1, 0, 0, 1, 0, 0); cx.fillStyle = MAPS[run.map].out; cx.fillRect(0, 0, cv.width, cv.height); cx.setTransform(z * dpr, 0, 0, z * dpr, -ox * z * dpr, -oy * z * dpr); cx.drawImage(floor, -R - 70, -R - 70, 2 * R + 140, 2 * R + 140); cx.lineCap = 'round'; drawTerra(); drawHaz();

  for (const q of W.zones) { const f = 1 + (calm ? 0 : Math.sin(W.time * 14 + q.x) * .05); cx.globalAlpha = Math.min(.75, q.t * 1.5); cx.fillStyle = '#e5562a'; cx.beginPath(); cx.arc(q.x, q.y, q.r * f, 0, TAU); cx.fill(); cx.fillStyle = '#ffb13d'; cx.beginPath(); cx.arc(q.x, q.y, q.r * .62 * f, 0, TAU); cx.fill(); cx.globalAlpha = 1; }
  for (const k of W.marks) { const r = FOES[k.id].elite ? 24 : 13; cx.globalAlpha = .5 + .5 * Math.sin(k.t * 22); cx.strokeStyle = '#a3140c'; cx.lineWidth = 7; cx.beginPath(); cx.moveTo(k.x - r, k.y - r); cx.lineTo(k.x + r, k.y + r); cx.moveTo(k.x + r, k.y - r); cx.lineTo(k.x - r, k.y + r); cx.stroke(); } cx.globalAlpha = 1;
  for (const q of W.drops) { shadow(q.x, q.y + 11, 8); put(q.id, q.id === 'ngoc' ? 20 + q.v * 2 : 28, q.x, q.y + Math.sin(W.time * 6 + q.x) * 2); }
  for (const e of W.foes) if (e.st === 1) { cx.strokeStyle = '#c8281e66'; cx.lineWidth = e.r * 1.6; cx.beginPath(); cx.moveTo(e.x, e.y); const L = e.f.dash ? e.f.dash[2] * e.f.dash[3] : 390; cx.lineTo(e.x + e.vx * L, e.y + e.vy * L); cx.stroke(); }

  const big = W.k.grow ? 1 + Math.min(.45, run.wave * .05) : 1, list = W.foes.map(e => [e.y + e.r, 0, e]); if (!W.lost) list.push([p.y + 22, 1]); for (const c of W.clones) list.push([c.y + 22, 2, c]); list.sort((a, b) => a[0] - b[0]);
  for (const [, kind, e] of list) {
    if (kind === 0) {
      if (e.down > 0) { shadow(e.x, e.y + e.f.size * .4, e.f.size * .42); put(e.id, e.f.size, e.x, e.y + e.f.size * .28, { flip: e.face, rot: -1.45 * e.face + (e.down < .35 ? rnd(-.08, .08) : 0), a: .85 }); continue; }
      const fr = e.ice > 0, boss = e.f.boss, pace = W.time * (e.st === 2 ? 13 : Math.max(3.2, e.f.spd / 15)) + e.wob, hot = e.st === 1 || e.st === 2 || e.cast > 0 || e.t < .3 && e.f.shoot, id = `${e.id}@${fr || calm || e.st === 1 ? 0 : Math.floor(pace) % 4}${hot ? 'a' : ''}`, j = e.st === 1 ? rnd(-2, 2) : 0, sq = calm || fr ? 0 : Math.sin(pace * Math.PI / 2) * .03;
      const hop = e.id === 'cuongthi' ? Math.max(0, Math.sin(W.time * 6 + e.wob)) * 13 : e.id === 'matroi' ? 7 + Math.sin(W.time * 5 + e.wob) * 4 : e.id === 'duyeu' ? Math.abs(Math.sin(pace * .8)) * 7 : e.id === 'dragon' && e.st === 2 ? 26 : 0;
      shadow(e.x, e.y + e.f.size * .44, e.f.size * (boss ? .46 : .38)); const hp = Math.sin((e.pop || 0) / .16 * Math.PI) * (boss ? .04 : .22), o = { flip: e.face, sx: (1 + sq) * (1 + hp), sy: (1 - sq) * (1 - hp), rot: fr ? 0 : e.st === 2 ? .1 * e.face : 0 }, y = e.y - (fr ? 0 : hop); put(id, e.f.size, e.x + j, y, o); if (e.flash > 0) put(id, e.f.size, e.x + j, y, { ...o, white: 1, a: boss ? .22 : .8 });
      if (fr && e.stone) put(id, e.f.size, e.x + j, y, { ...o, white: '#a8a4b4', a: .82 });
      if (fr && e.star) for (let i = 0; i < 3; i++) { const b = W.time * 5 + i * TAU / 3; put('e_stun', 14, e.x + Math.cos(b) * e.r * .9, e.y - e.f.size * .5 + Math.sin(b) * 5); }
      else if (fr && !e.stone) { cx.strokeStyle = '#ffd23f'; cx.lineWidth = 3; cx.beginPath(); cx.ellipse(e.x, e.y - e.f.size * .5, 15, 5, 0, 0, TAU); cx.stroke(); }
      const tint = e.shk > 0 && Math.sin(W.time * 30 + e.wob) > .2 ? '#8fdcff' : e.psn > 0 ? '#5fc22e' : e.burn > 0 ? '#ff7a1f' : e.slow > 0 ? '#b57ad6' : 0; if (tint && e.flash <= 0) put(id, e.f.size, e.x + j, y, { ...o, white: tint, a: e.f.boss ? .18 : .34 });
      const top = e.y - e.f.size * .52;
      if (e.burn > 0) put('hoama', e.f.elite || e.f.boss ? 34 : 24, e.x + 9, e.y - e.r * .6 + Math.sin(W.time * 20) * 2);
      if (e.psn > 0) { cx.fillStyle = '#7fd14a'; cx.strokeStyle = INK; cx.lineWidth = 2; for (let i = 0; i < Math.min(4, e.psn); i++) { const q = (W.time * .9 + i * .27 + e.wob) % 1; cx.globalAlpha = 1 - q; cx.beginPath(); cx.arc(e.x + Math.sin(i * 2.4 + e.wob) * e.r * .8, e.y - q * e.r * 2, 3 + i % 2 * 2, 0, TAU); cx.fill(); cx.stroke(); } cx.globalAlpha = 1; }
      if (e.bld > 0) for (let i = 0; i < e.bld; i++) put('e_bleed', 13, e.x - (e.bld - 1) * 6 + i * 12, top - 4);
      if (e.shk > 0) { cx.strokeStyle = '#e2f6ff'; cx.lineWidth = 2.5; cx.beginPath(); for (let i = 0; i < 2; i++) { const b = Math.floor(W.time * 14) * 2.1 + i * 3; let u = e.x + Math.cos(b) * e.r, v = e.y + Math.sin(b) * e.r; cx.moveTo(u, v); for (let m = 1; m < 4; m++) cx.lineTo(u + Math.cos(b + 2) * m * 8 + Math.sin(b * m * 7) * 6, v + Math.sin(b + 2) * m * 8 + Math.cos(b * m * 5) * 6); } cx.stroke(); }
      if (e.id === 'nhannguu') { cx.fillStyle = INK; cx.fillRect(e.x - 42, e.y - 92, 84, 10); cx.fillStyle = '#e03a34'; cx.fillRect(e.x - 40, e.y - 90, 80 * clamp(e.hp / e.hp0, 0, 1), 6); }
    } else if (kind === 1) {
      shadow(p.x, p.y + 28 * big, 24 * big); if (p.still >= (W.k.still || 99)) { cx.strokeStyle = '#fff'; cx.lineWidth = 3; cx.beginPath(); cx.ellipse(p.x, p.y + 28, 32, 12, 0, 0, TAU); cx.stroke(); }
const q = pose(p), hop = p.moving ? Math.abs(Math.sin(p.walk)) * 6 : 0, rage = (W.k.rage || 0) * wounded(), cr = W.k.still ? clamp(p.still / W.k.still, 0, 1) * .1 : 0;
      if (W.k.ram && p.ramT >= W.k.ram) { cx.globalAlpha = .35; cx.fillStyle = '#ffd75e'; cx.fill(auraAt(p.x, p.y, 38, W.time)); cx.globalAlpha = 1; }
      if (rage > .2) { cx.globalAlpha = Math.min(.55, rage * .6) * (.8 + Math.sin(W.time * 16) * .2); cx.fillStyle = '#e5391f'; cx.fill(auraAt(p.x, p.y, 40 * big + rage * 12, W.time)); cx.globalAlpha = 1; }
      if (p.atk?.k === 'cast') { cx.globalAlpha = p.atk.t / p.atk.T * .8; cx.strokeStyle = '#d9b8ff'; cx.lineWidth = 4; cx.beginPath(); cx.ellipse(p.x, p.y + 28 * big, 40 - p.atk.t / p.atk.T * 16, 14, 0, 0, TAU); cx.stroke(); cx.globalAlpha = 1; }
      if (p.act?.k === 'rise') { cx.globalAlpha = p.act.t / p.act.T * .7; cx.fillStyle = '#ffe9a0'; cx.fillRect(p.x - 34, p.y - 300, 68, 330); cx.globalAlpha = 1; }
      put(gait(run.char, p, W.time), 68 * big, p.x + q.x + (rage > .5 ? rnd(-1, 1) : 0), p.y + q.y - hop, { flip: p.face, sx: q.sx * (1 + p.pop * 1.4 + cr), sy: q.sy * (1 - p.pop * 1.2 - cr), rot: q.rot + (p.moving ? Math.sin(p.walk) * .07 : 0), a: p.inv > 0 && Math.sin(W.time * 40) > 0 ? .4 : 1 });
      if (p.act?.k === 'song') put('dan', 50, p.x + p.face * 8, p.y + 8 + q.y, { rot: -.45 * p.face + Math.sin(W.time * 22) * .06, flip: p.face });
      drawGuns(p, W.guns);
      if (p.guard) { cx.globalAlpha = .1 + (calm ? 0 : Math.sin(W.time * 4) * .04); cx.fillStyle = '#8fd8ff'; cx.beginPath(); cx.arc(p.x, p.y - 4, 45 * big, 0, TAU); cx.fill(); cx.globalAlpha = .9; cx.strokeStyle = '#d8f4ff'; cx.lineWidth = 3; cx.stroke(); cx.globalAlpha = 1; }
      if (W.sk.wisp) for (let i = 0; i < W.sk.wisp; i++) { const [x, y] = wispAt(i); shadow(x, y + 16, 9); put('hoama', 34, x, y + Math.sin(W.time * 9 + i) * 3); }
    } else { shadow(e.x, e.y + 28, 22); const q = pose(e); put(gait(run.char, { moving: 1 }, W.time + e.a), 64, e.x + q.x, e.y + q.y - Math.abs(Math.sin(W.time * 12 + e.a)) * 5, { flip: e.face, sx: q.sx, sy: q.sy, rot: q.rot, a: .6 }); drawGuns(e, e.guns, .6); }
  }
  for (const s of W.shots) { // vệt bay
    if (s.lob || s.home) continue; const v = hyp(s.vx, s.vy) || 1, c = s.hi ? '#ffd23f' : s.id === 'dan1' ? '#ffe15a' : '#fff8ea';
    if (s.spin) { if (v > 60) for (const q of s.hi ? [.03, .06, .09] : [.035, .07]) put(s.id, s.size, s.x - s.vx * q, s.y - s.vy * q, { rot: (W.time - q) * s.spin, a: .34 - q * 3 }); }
    else { const l = Math.min(v * .07, s.hi ? 60 : 42); cx.globalAlpha = .6; cx.strokeStyle = c; cx.lineWidth = s.size * .22; cx.beginPath(); cx.moveTo(s.x, s.y); cx.lineTo(s.x - s.vx / v * l, s.y - s.vy / v * l); cx.stroke(); cx.globalAlpha = 1; }
  }
  for (const s of W.shots) { const up = s.lob ? Math.sin(clamp(s.t / s.T, 0, 1) * Math.PI) * 70 : 0; if (s.lob) shadow(s.x, s.y, 11); put(s.id, s.size, s.x, s.y - up, { rot: s.spin ? W.time * s.spin : s.rot || 0 }); }
  for (const b of W.bad) put(b.id, 30, b.x, b.y, b.id === 'luama' || b.id === 'hoama' ? {} : { rot: W.time * 5 });
  for (const f of W.fx) {
    if (f.k === 'dot') { cx.fillStyle = f.c; cx.beginPath(); cx.arc(f.x, f.y, f.r * Math.min(1, f.t * 4), 0, TAU); cx.fill(); continue; }
    const q = 1 - f.t / f.T;
    if (f.k === 'line') { cx.strokeStyle = f.c; cx.lineWidth = 4 * (1 - q) + 1; cx.beginPath(); cx.moveTo(f.x, f.y); cx.lineTo(f.x - f.vx * .045, f.y - f.vy * .045); cx.stroke(); continue; }
    if (f.k === 'beam') { cx.save(); cx.translate(f.x, f.y); cx.rotate(f.a); for (const [c, m] of [[f.c, 1], ['#ffffff', .45]]) { cx.fillStyle = c; cx.fillRect(0, -f.r * m * (1 - q), f.l, f.r * 2 * m * (1 - q)); } cx.restore(); continue; }
    if (f.k === 'slit') { cx.save(); cx.translate(f.x, f.y); cx.rotate(f.a); const l = f.r * Math.min(1, .3 + q * 2.4), m = f.r * .1 * (1 - q); for (const [c, u] of [[f.c, 1], ['#fff', .45]]) { cx.fillStyle = c; cx.beginPath(); cx.moveTo(-l, 0); cx.quadraticCurveTo(0, -m * u * 2, l, 0); cx.quadraticCurveTo(0, m * u * 2, -l, 0); cx.fill(); } cx.restore(); continue; }
    if (f.k === 'aim') { const m = f.r * (1.9 - Math.min(1, q * 2.5) * .9); cx.globalAlpha = 1 - q * q; cx.strokeStyle = '#ff3b2e'; cx.lineWidth = 4; cx.beginPath(); cx.arc(f.x, f.y, m, 0, TAU); for (let i = 0; i < 4; i++) { const b = i * Math.PI / 2; cx.moveTo(f.x + Math.cos(b) * m * .55, f.y + Math.sin(b) * m * .55); cx.lineTo(f.x + Math.cos(b) * m * 1.35, f.y + Math.sin(b) * m * 1.35); } cx.stroke(); cx.globalAlpha = 1; continue; }
    if (f.k === 'corpse') { const m = f.size > 150 ? 1 - q * .7 : 1.12 - q * .8; put(f.id, f.size, f.x, f.y - Math.sin(q * Math.PI) * 22, { flip: f.flip, rot: f.vr * q * .34, sx: m, sy: m, a: 1 - q * q }); if (q < .3) put(f.id, f.size, f.x, f.y - Math.sin(q * Math.PI) * 22, { flip: f.flip, rot: f.vr * q * .34, sx: m, sy: m, white: 1, a: .7 }); continue; }
    if (f.k === 'star' || f.k === 'muz') { cx.save(); cx.translate(f.x, f.y); cx.rotate(f.a); const m = f.r * (f.k === 'star' ? .6 + q * .6 : 1 - q * .4); cx.scale(f.k === 'muz' ? m * 1.5 : m, m); cx.globalAlpha = 1 - q * .6; cx.fillStyle = '#ffe15a'; cx.fill(BURST); cx.scale(.55, .55); cx.fillStyle = '#fff'; cx.fill(BURST); cx.restore(); continue; }
    if (f.k === 'flash') { cx.globalAlpha = .7 * (1 - q); cx.fillStyle = '#fff3c4'; cx.beginPath(); cx.arc(f.x, f.y, f.r * (.7 + q * .3), 0, TAU); cx.fill(); cx.globalAlpha = 1; continue; }
    cx.globalAlpha = 1 - q; cx.lineWidth = 9 * (1 - q) + 2;
    if (f.k === 'ring') { cx.strokeStyle = f.c; cx.beginPath(); cx.arc(f.x, f.y, f.r * (.35 + .65 * q), 0, TAU); cx.stroke(); }
    else if (f.k === 'zap') { for (const [c, l] of [['#2f6fd0', 10], ['#e8f6ff', 4]]) { cx.strokeStyle = c; cx.lineWidth = l; cx.beginPath(); f.pts.forEach(([a, b], i) => { if (!i) return cx.moveTo(a, b); const [u, v] = f.pts[i - 1]; cx.lineTo((u + a) / 2 + Math.sin(i * 9) * 16, (v + b) / 2 + Math.cos(i * 7) * 16); cx.lineTo(a, b); }); cx.stroke(); } }
    else { const e2 = f.a - f.h + 2 * f.h * Math.min(1, q * 1.6); cx.fillStyle = f.hi ? '#ffd23fb0' : '#fff8eaaa'; cx.beginPath(); cx.arc(f.x, f.y, f.r, f.a - f.h, e2); cx.arc(f.x + Math.cos(f.a) * f.r * .2, f.y + Math.sin(f.a) * f.r * .2, f.r * .62, e2, f.a - f.h, true); cx.fill(); cx.strokeStyle = '#fff'; cx.lineWidth = 4; cx.beginPath(); cx.arc(f.x, f.y, f.r, f.a - f.h, e2); cx.stroke(); } cx.globalAlpha = 1;
  }
  cx.textAlign = 'center'; cx.lineJoin = 'round';
  for (const t of W.txt) { const age = t.T - t.t, pop = age < .1 ? 1 + (t.big ? .9 : .45) * (1 - age / .1) : 1; cx.font = `900 ${Math.round((t.big ? 36 : 25) * pop)}px "Jersey 20","Handjet",Impact,sans-serif`; cx.globalAlpha = Math.min(1, t.t * 3); cx.lineWidth = 5; cx.strokeStyle = INK; cx.strokeText(t.s, t.x, t.y); cx.fillStyle = t.c; cx.fillText(t.s, t.x, t.y); } cx.globalAlpha = 1;
  const low = p.hp < W.s.hp * .3 && !W.lost ? .22 + (calm ? 0 : Math.sin(W.time * 6) * .08) : 0, red = Math.max(low, W.hurtT * 1.3);
  if (red > 0) { cx.setTransform(dpr, 0, 0, dpr, 0, 0); const g = cx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * .32, w / 2, h / 2, hyp(w, h) * .55); g.addColorStop(0, 'rgba(200,20,10,0)'); g.addColorStop(1, `rgba(200,20,10,${red})`); cx.fillStyle = g; cx.fillRect(0, 0, w, h); }
  if (input.stick) { const s = input.stick; cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.fillStyle = '#fff3'; cx.beginPath(); cx.arc(s.x, s.y, 52, 0, TAU); cx.fill(); cx.fillStyle = '#fffb'; cx.beginPath(); cx.arc(s.x + s.dx * 42, s.y + s.dy * 42, 22, 0, TAU); cx.fill(); }
}
let prev = 0;
function frame(t) {
  stageFrame(t);
  const dt = Math.min(.05, (t - prev) / 1000 || 0); prev = t;
  if (G.phase === 'fight' && !G.paused && !G.manual) { if (W.stop > 0) W.stop -= dt; else { const q = W.slowT > 0 ? dt * .35 : dt; W.slowT -= dt; step(q / 2); if (G.phase === 'fight') step(q / 2); } }
  if (G.phase === 'fight' && !G.paused && t - savedAt > 1000) keepFight(true);
  draw(); if (G.phase === 'fight') hud(); requestAnimationFrame(frame);
}
