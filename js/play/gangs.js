// Bad Company: quái đi theo đội. Mỗi đội có một cách phối hợp và một cách phá riêng, phá được thì cả đội tan và rơi ngọc.
// W.gangs giữ các đội đang có mặt: chỉ số và chữ, nên lưu giữa trận được. Con nào thuộc đội thì có e.gang (số của đội),
// e.slot (chỗ đứng), e.role (vai). Mỗi bước đội ghi chỗ cần tới vào e.gx, e.gy, tốc độ vào e.gs, còn stepFoe lo việc đi.
const GANGS = {
  conga: { name: 'Conga Line', s: 'Dances around you. Cut the line', ic: 'g_party', from: 2, out: 'Party’s over!' },
  potato: { name: 'Hot Potato', s: 'Beat the one holding it and it blows up on them', ic: 'g_potato', from: 2, out: 'Too hot!' },
  quartet: { name: 'Barbershop Quartet', s: 'Their song is a cage. Silence one singer', ic: 'g_boater', from: 2, out: 'Off key!' },
  wall: { name: 'Wall Street', s: 'Shields in front, shooters behind. Go around', ic: 'g_shield', from: 4, out: 'Market crash!' },
  vip: { name: 'Very Important Prey', s: 'Guards take every hit. Catch him before he leaves', ic: 'vip', from: 4, out: 'Jackpot!' },
};
const GANG_MEN = { drum: 'cuongthi', fjord: 'wolf', sands: 'mummy', crater: 'imp', lagoon: 'kappa', sky: 'alebrije', vault: 'jarman', woods: 'puffy', market: 'mada', torii: 'tanuki', court: 'pawn', splash: 'stick' }; // lính của đội là quái của chính map đó
FOES.vip = { name: 'Very Important Prey', s: 'His guards take every hit for him', hp: 44, spd: 84, dmg: 0, r: 20, size: 70, cash: 0, vip: 1, k: 1.1 };

/* ---------- ra sân ---------- */
const gangMen = g => W.foes.filter(e => e.gang === g.id && !e.dead).sort((a, b) => a.slot - b.slot), gangBusy = e => e.ice > 0 || e.down > 0;
const gangOk = r => !W.boss && !W.job && !W.gym && !isTale(r) && !omenIs('past') && (!isElite(r.wave) || deep(r.wave) >= 5);
function rollGang(r) { // đầu trận: wave này có đội nào ghé không, và lúc mấy giây
  if (!gangOk(r)) return; if (hasTwist('mob')) { W.gangAt = 3; return; }
  const w = r.wave, odds = w < 2 ? 0 : (w === 2 ? .35 : .6) + r.danger * .05; if (Math.random() < odds) W.gangAt = rnd(5, 9);
}
function pickGang(r) { // ưu tiên kiểu chưa gặp trong ván
  const L = Object.keys(GANGS).filter(k => r.wave >= GANGS[k].from || hasTwist('mob')), old = r.gk || [], fresh = L.filter(k => !old.includes(k)), k = pick(fresh.length ? fresh : L); r.gk = fresh.length ? [...old, k] : [k]; return k;
}
function callGang(k) {
  const p = W.p, r = G.run, man = GANG_MEN[r.map] || 'cuongthi', a = Math.atan2(-p.y, -p.x) + rnd(-1, 1), g = { id: W.gangN = (W.gangN || 0) + 1, k, x: p.x + Math.cos(a) * 360, y: p.y + Math.sin(a) * 360, a: a + Math.PI, dir: Math.random() < .5 ? 1 : -1 }, L = [];
  if (k === 'quartet') { g.x = p.x; g.y = p.y; g.a = rnd(TAU); keep(g, 250); } else keep(g, 110);
  if (k === 'conga') { g.path = []; for (let i = 0; i < 7; i++) L.push([man, g.x - Math.cos(g.a) * i * 44, g.y - Math.sin(g.a) * i * 44, 'm']); }
  if (k === 'potato') for (let i = 0; i < 4; i++) L.push([man, g.x + Math.cos(i / 4 * TAU) * 60, g.y + Math.sin(i / 4 * TAU) * 60, 'm']);
  if (k === 'quartet') for (let i = 0; i < 4; i++) L.push([man, g.x + Math.cos(g.a + i / 4 * TAU) * 300, g.y + Math.sin(g.a + i / 4 * TAU) * 300, 'm']);
  if (k === 'wall') { const c = Math.cos(g.a), s = Math.sin(g.a); for (let i = 0; i < 3; i++) L.push([man, g.x + c * 34 - s * (i - 1) * 46, g.y + s * 34 + c * (i - 1) * 46, 's']); for (const i of [-.5, .5]) L.push(['duyeu', g.x - c * 34 - s * i * 50, g.y - s * 34 + c * i * 50, 'g']); }
  if (k === 'vip') { L.push(['vip', g.x, g.y, 'v']); for (let i = 0; i < 4; i++) L.push([man, g.x + Math.cos(i / 4 * TAU) * 58, g.y + Math.sin(i / 4 * TAU) * 58, 'g']); }
  L.forEach(([id, x, y, role], i) => { const o = { id, x, y, t: 1.1, g: g.id, slot: i, role }; keep(o, 24); W.marks.push(o); }); (W.gangs ||= []).push(g); W.spawnT = Math.max(W.spawnT, 2.6); toast(GANGS[k].name + '!'); if (!quiet('gang', .3)) [330, 392, 330, 262].forEach((f, i) => tone(f, f, .14, 'square', .03, i * .11)); return g;
}
// Đi theo đội thì lì hơn hẳn, để người chơi kịp thấy đội phối hợp; đội tan thì máu về mức quái thường
const GANG_HP = { conga: { m: 3.6 }, potato: { m: 6 }, quartet: { m: 9 }, wall: { s: 4, g: 5 }, vip: { v: 3, g: 3.5 } }, GANG_HAT = { conga: 'g_party', quartet: 'g_boater', vip: 'g_fedora' };
function joinGang(e, m) { // dấu X vừa nở thành quái: phát vai và phụ kiện
  const g = W.gangs?.find(g => g.id === m.g); if (!g) return; e.gang = g.id; e.slot = m.slot; e.role = m.role; e.rose = 1; e.gm = GANG_HP[g.k][m.role] * 1.33 ** clamp(G.run.wave - 2, 0, 7); e.hp = e.hp0 *= e.gm; if (GANG_HAT[g.k] && m.role !== 'v') e.hat = GANG_HAT[g.k]; if (m.role === 's') { e.shield = e.shield0 = e.hp0 * 1.25; e.sa = g.a; } puff(e.x, e.y, '#ffe15a', 5);
}

/* ---------- mỗi bước ---------- */
function stepGangs(dt) {
  if (W.over) return; const r = G.run; // sân đang ngưng thả quái (spawnT rất lớn) thì đội cũng không ghé
  if (W.time >= W.gangAt && W.t > 9 && W.spawnT < 9 && (W.gangs || []).length < (hasTwist('mob') ? 2 : 1)) { callGang(pickGang(r)); if (hasTwist('mob')) W.gangAt = W.time + 7; else if (deep(r.wave) >= 2 && Math.random() < .5) W.gangAt = W.time + 12; else delete W.gangAt; }
  if (!W.gangs?.length) return; for (const g of W.gangs) { if (W.marks.some(m => m.g === g.id)) continue; const men = gangMen(g); if (!men.length) g.end = 1; else GANG_STEP[g.k](g, men, dt); } W.gangs = W.gangs.filter(g => !g.end);
}
const goto = (e, x, y, v) => { const o = { x, y }; keep(o, e.r + 6); e.gx = o.x; e.gy = o.y; e.gs = v; };
const turnTo = (a, b, v) => a + clamp(Math.atan2(Math.sin(b - a), Math.cos(b - a)), -v, v);
const GANG_STEP = {
  conga(g, men, dt) { // đầu hàng lượn vòng quanh mình, mấy con sau bước đúng dấu chân con trước. Đóng băng đầu hàng thì cả hàng đứng
    const p = W.p, h = men[0], th = Math.atan2(g.y - p.y, g.x - p.x) + g.dir * .75; g.halt = Math.max(0, (g.halt || 0) - dt); g.r = (g.r ?? 150) - 11 * dt; if (g.r < 24) g.r = 170; // vòng nhảy siết dần, đứng yên là bị giẫm
    g.a = turnTo(g.a, Math.atan2(p.y + Math.sin(th) * g.r - g.y, p.x + Math.cos(th) * g.r - g.x), 4 * dt);
    if (!g.halt && !gangBusy(h)) { const v = 176 * Math.min(1.2, h.sp) * (h.slow > 0 ? .65 : 1) * dt; g.x += Math.cos(g.a) * v; g.y += Math.sin(g.a) * v; keep(g, 26); }
    const T = g.path; if (!T.length || hyp(g.x - T[0], g.y - T[1]) > 8) { T.unshift(g.x, g.y); T.length = Math.min(T.length, 2 * (men.length * 6 + 4)); }
    men.forEach((e, i) => { const k = Math.min(T.length / 2 - 1, Math.round(i * 5.5)); goto(e, T[2 * k], T[2 * k + 1], 300); });
  },
  potato(g, men, dt) { // chuyền củ khoai nóng quanh mình, sắp cháy hết dây thì ném vào mình
    const p = W.p; g.x += (p.x - g.x) * Math.min(1, dt * 1.8); g.y += (p.y - g.y) * Math.min(1, dt * 1.8); g.a += .35 * g.dir * dt; if (men.length < 2) { const e = men[0]; say(e.x, e.y - e.r - 24, 'Uh-oh!', '#ffb04a', 1); danger(e.x, e.y, 92, .8, e.dmg * 1.4, { foe: 1, by: e.id, fly: 'g_potato', fx: e.x, fy: e.y }); return gangOver(g, men, e); }
    men.forEach((e, i) => { const a = g.a + i / men.length * TAU; goto(e, g.x + Math.cos(a) * 196, g.y + Math.sin(a) * 196, 200); });
    if ((g.wait = (g.wait ?? .9) - dt) > 0) return; if (g.h === undefined) { g.h = pick(men).slot; g.fuse = 5.2; g.hold = .7; g.fly = 0; S.buy(); return; } g.fuse -= dt;
    if (g.fly > 0) { if ((g.fly -= dt) <= 0) { const q = men.find(e => e.slot === g.to) || nearOf(men, g.fx, g.fy); g.h = q.slot; g.hold = .45; g.fly = 0; if (!quiet('toss', .1)) tone(620, 880, .07, 'triangle', .05); } return; }
    const h = men.find(e => e.slot === g.h); if (!h) { g.h = undefined; g.wait = 1.2; return; } if (gangBusy(h)) { if (g.fuse <= 0) hotFall(g, h); return; } if ((g.hold -= dt) > 0) return;
    if (g.fuse < 1.2) { const o = { x: p.x + (p.vx || 0) * .4, y: p.y + (p.vy || 0) * .4 }; keep(o, 30); danger(o.x, o.y, 100, 1.05, h.dmg * 1.6, { c: '#ff7a2e', by: h.id, foe: 1, fly: 'g_potato', fx: h.x, fy: h.y - h.f.size * .6 }); h.cast = .3; g.h = undefined; g.wait = 2.3; return; }
    const q = pick(men.filter(e => e !== h)); g.to = q.slot; g.fx = h.x; g.fy = h.y; g.fly = .5;
  },
  quartet(g, men, dt) { // bốn ca sĩ đứng bốn góc, tiếng hát nối thành lồng rồi siết dần
    const p = W.p, st = g.st || 0, sing = 7.5; g.t = (g.t ?? 2.8) - dt; g.r = st === 1 ? 232 - 92 * clamp(1 - g.t / sing, 0, 1) : st ? g.r : 232; if (st === 1) g.a += .16 * g.dir * dt; men.forEach(e => { const a = g.a + e.slot / 4 * TAU; goto(e, g.x + Math.cos(a) * g.r, g.y + Math.sin(a) * g.r, st === 1 ? 150 : 250); });
    if (!st && (g.t <= 0 || g.t < 2 && men.every(e => gangBusy(e) || hyp(e.x - e.gx, e.y - e.gy) < 18))) { g.st = 1; g.t = sing; g.warn = .9; if (!quiet('quartet', .5)) [262, 330, 392, 523].forEach((f, i) => tone(f, f, .5, 'triangle', .06, i * .12)); }
    else if (st === 1) { g.warn = Math.max(0, g.warn - dt); if ((g.beat = (g.beat ?? 1) - dt) <= 0) { g.beat = 1.1; const n = pick([[262, 330, 392], [294, 349, 440], [247, 330, 415]]); if (!quiet('quartet', .5)) for (const f of n) tone(f, f * 1.005, .6, 'triangle', .03); } if (!g.warn) for (const [a, b] of songLines(men)) { const dx = b.x - a.x, dy = b.y - a.y, u = clamp(((p.x - a.x) * dx + (p.y - a.y) * dy) / (dx * dx + dy * dy || 1), 0, 1); if (hyp(a.x + dx * u - p.x, a.y + dy * u - p.y) < 15) hurtMe(a.dmg * .9, a.id); } if (g.t <= 0) { g.st = 2; g.t = 1.8; } }
    else if (st === 2 && g.t <= 0) { g.st = 0; g.t = 2.8; g.x = p.x; g.y = p.y; keep(g, 250); }
  },
  wall(g, men, dt) { // khiên quay theo mình rất chậm, hai tay súng nấp sau bắn cùng lúc
    const p = W.p, S1 = men.filter(e => e.role === 's'), Q = men.filter(e => e.role === 'g'), d = hyp(p.x - g.x, p.y - g.y); g.a = turnTo(g.a, Math.atan2(p.y - g.y, p.x - g.x), .62 * dt); if (d > 205) { g.x += Math.cos(g.a) * 66 * dt; g.y += Math.sin(g.a) * 66 * dt; keep(g, 60); } const c = Math.cos(g.a), s = Math.sin(g.a), at = (e, f, k) => goto(e, g.x + c * f - s * k, g.y + s * f + c * k, 170);
    S1.forEach((e, i) => { at(e, 34, (i - (S1.length - 1) / 2) * 46); e.sa = turnTo(e.sa, g.a, 2 * dt); }); Q.forEach((e, i) => at(e, -30, (i - (Q.length - 1) / 2) * 48));
    if ((g.t = (g.t ?? 1.6) - dt) < .45) for (const e of Q) e.cast = Math.max(e.cast || 0, .1); if (g.t <= 0) { g.t = 2.6; if (d < 560) for (const e of Q) if (!gangBusy(e)) for (const o of [-.24, 0, .24]) shoot(e, Math.atan2(p.y - e.y, p.x - e.x) + o, 185, 'loi', e.dmg * .7); }
  },
  vip(g, men, dt) { // khách quý chạy men rìa sân, vệ sĩ chen vào giữa; hết giờ thì khách ra xe về
    const p = W.p, v = men.find(e => e.role === 'v'), Q = men.filter(e => e.role === 'g'); if (!v) return gangOver(g, men, men[0]); g.t = (g.t ?? 17) - dt; g.x = v.x; g.y = v.y; const l = hyp(v.x, v.y) || 1;
    if (g.t <= 0) { if (l > R - v.r - 26) { v.dead = true; puff(v.x, v.y, '#fff3da', 12); say(v.x, v.y - 34, 'Bye, peasants!', '#fff', 1); men.forEach(quitGang); g.end = 1; return; } v.gx = v.x / l * R; v.gy = v.y / l * R; v.gs = 150; }
    else { const dx = v.x - p.x, dy = v.y - p.y, d = hyp(dx, dy) || 1, ux = dx / d, uy = dy / d, rim = clamp((l - R * .5) / (R * .35), 0, 1), turn = Math.sign(v.x * uy - v.y * ux) || 1; let mx = ux * (1 - rim) - v.y / l * turn * rim - v.x / l * rim * .5, my = uy * (1 - rim) + v.x / l * turn * rim - v.y / l * rim * .5; goto(v, v.x + mx * 90, v.y + my * 90, d > 430 ? 40 : Q.length ? 92 : 138); }
    const b = Math.atan2(p.y - v.y, p.x - v.x); Q.forEach((e, i) => { const a = b + (i - (Q.length - 1) / 2) * .62; goto(e, v.x + Math.cos(a) * 66, v.y + Math.sin(a) * 66, 250); });
  },
};
const nearOf = (L, x, y) => L.reduce((a, b) => hyp(a.x - x, a.y - y) < hyp(b.x - x, b.y - y) ? a : b);
const songLines = men => men.length < 4 ? [] : men.map((a, i) => [a, men[(i + 1) % 4]]).filter(([a, b]) => !gangBusy(a) && !gangBusy(b));
function gangWalk(e) { // [hướng x, hướng y, tốc độ thật] tới chỗ của mình trong đội
  const dx = e.gx - e.x, dy = e.gy - e.y, l = hyp(dx, dy) || 1; if (l > 10 && e.role === 'v') e.face = Math.sign(dx) || 1; return [dx / l, dy / l, Math.min(l * 7, e.gs * Math.min(1.25, e.sp || 1) * (e.slow > 0 ? .65 : 1))];
}

/* ---------- trúng đòn, tan đội ---------- */
function shieldBlock(e, d, kx, ky) { // khiên chịu thay đòn từ phía trước; vòng ra sau lưng thì khiên vô dụng
  const a = kx || ky ? Math.atan2(ky, kx) : Math.atan2(e.y - W.p.y, e.x - W.p.x); if (Math.cos(a - e.sa) > -.3) return false; e.shield -= d; e.clang = W.time + .1; const x = e.x + Math.cos(e.sa) * 22, y = e.y + Math.sin(e.sa) * 16; sparks(x, y, a + Math.PI, 3, '#ffe9a0'); if (!quiet('clink', .05)) { tone(1500, 1150, .07, 'square', .02); noise(3000, 1700, .05, .1, 3); }
  if (e.shield <= 0) { e.shield = 0; puff(x, y, '#e8b83a', 12); say(e.x, e.y - 40, 'Clang!', '#ffe15a', 1); jolt(4); } return true;
}
const vipGuard = e => { let b = null, bd = 1e9; for (const q of W.foes) if (q.gang === e.gang && q.role === 'g' && !q.dead && !(q.down > 0)) { const d = hyp(q.x - e.x, q.y - e.y); if (d < bd) { bd = d; b = q; } } return e.gang && bd < 260 ? b : null; };
function hotFall(g, h) { g.h = undefined; g.wait = 2; say(h.x, h.y - 44, 'Butterfingers!', '#ffb04a', 1); boom(h.x, h.y, 135, 40 * ultD(), { dot: 1, c: '#ffb04a' }); for (const q of gangMen(g)) if (hyp(q.x - h.x, q.y - h.y) < 320) hurtFoe(q, q.hp0 * .5, 0, 0, { dot: 1 }); }
function gangFall(e) { // gọi lúc một con trong đội gục
  const g = e.gang && !e.pal && W.gangs?.find(g => g.id === e.gang); if (!g || g.end || W.over) return; const men = gangMen(g);
  if (g.k === 'potato' && g.h === e.slot && !(g.fly > 0)) { hotFall(g, e); if (g.end) return; }
  if (g.k === 'conga') { g.halt = .4; if (men.length > 2) return; } else if (g.k === 'potato' && men.length || g.k === 'wall' && men.some(q => q.role === 's') && men.some(q => q.role === 'g') || g.k === 'vip' && e.role !== 'v') return;
  gangOver(g, gangMen(g), e);
}
const quitGang = e => { const m = e.gm || 1; delete e.gang; delete e.gm; e.hp /= m; e.hp0 /= m; };
function gangOver(g, men, at) { // đội tan: mấy con còn lại ngơ ngác một lúc rồi đánh như thường, và rơi ngọc
  if (g.end) return; g.end = 1; const q = GANGS[g.k], w = Math.min(14, G.run.wave), n = g.k === 'vip' ? 8 : 5, v = g.k === 'vip' ? 3 + .8 * w : 2 + .7 * w; for (const e of men) { quitGang(e); if (!e.f.boss) { e.ice = Math.max(e.ice, 1.1); e.star = 1; } }
  for (let i = 0; i < n; i++) W.drops.push({ id: 'ngoc', x: at.x, y: at.y, v, vx: Math.cos(i / n * TAU) * 190, vy: Math.sin(i / n * TAU) * 190, t: 0 }); say(at.x, at.y - 52, q.out, '#ffe15a', 1); ring(at.x, at.y, 150, '#ffe15a', .45); puff(at.x, at.y, '#ffd23f', 14); jolt(6); S.up(); tally('gangs'); flag('gang', g.k);
}
function goodGangs(f) { // ván lưu: bỏ đội lạ, con nào mồ côi thì về làm quái thường
  if (!f) return; const L = f.gangs = (Array.isArray(f.gangs) ? f.gangs : []).filter(g => GANGS[g?.k] && isFinite(g.x + g.y + g.a) && (g.k !== 'conga' || Array.isArray(g.path))), ok = id => L.some(g => g.id === id); if (!L.length) delete f.gangs; for (const e of f.foes) if (e.gang && !(ok(e.gang) && isFinite(e.slot))) quitGang(e); for (const m of f.marks) if (m.g && !ok(m.g)) delete m.g;
}

/* ---------- vẽ ---------- */
// Đỉnh đầu của mỗi loại quái, dò một lần từ hình rồi chỉ giữ con số: hàng đầu tiên đủ rộng để đội mũ
const crowns = { wolf: [.29, .06], alebrije: [.27, .12], mummy: [.05, .07] }, crown = id => {
  if (crowns[id]) return crowns[id]; const key = id + '@0', im = beastPix(key), w = im.width, h = im.height, D = im.getContext('2d').getImageData(0, 0, w, h).data; delete beastCache[key]; drain(im); for (let y = 0; y < h; y++) { let a = -1, b = -1, n = 0; for (let x = 0; x < w; x++) if (D[(y * w + x) * 4 + 3] > 120) { if (a < 0) a = x; b = x; n++; } if (n > w * .3) return crowns[id] = [(a + b) / 2 / w - .5, y / h]; } return [0, .1];
};
const gangHop = e => e.gang && W.gangs?.some(g => g.id === e.gang && g.k === 'conga') ? Math.abs(Math.sin(W.time * 6.5 - e.slot * .7)) * 11 : 0;
function drawHat(e, hop) {
  const b = BEAST[e.id], k = (e.f.k || 1.2) * e.f.size / FOES[e.id].size, [u, v] = crown(e.id); if (b) put(e.hat, Math.max(38, e.f.size * .34), e.x + u * b.w * k * e.face, e.y - hop + e.f.size * .46 - (b.foot - v * b.h) * k - (e.hat === 'g_party' ? 13 : 3), { flip: e.face, rot: e.hat === 'g_party' && !calm ? Math.sin(W.time * 6.5 - e.slot) * .16 : 0 });
}
function drawShield(e, front) { // khiên chĩa lên trên thì nằm sau lưng con quái
  const c = Math.cos(e.sa), s = Math.sin(e.sa); if (s > -.3 !== front) return; const q = e.shield / e.shield0, n = e.clang > W.time ? 1 : 0, x = e.x + c * (24 - n * 4), y = e.y + (front ? 2 : -7) + s * 18; put('g_shield', 52, x, y, { sx: .42 + .58 * Math.abs(s), flip: c < 0 ? -1 : 1, white: n && '#fff' });
  if (q < .5) { cx.strokeStyle = INK; cx.lineWidth = 2.5; cx.beginPath(); cx.moveTo(x - 5, y - 13); cx.lineTo(x + 3, y - 3); cx.lineTo(x - 4, y + 4); cx.lineTo(x + 2, y + 13); cx.stroke(); }
}
function drawGangLow() { // lồng tiếng hát, dưới chân mọi người
  for (const g of W.gangs || []) if (g.k === 'quartet' && g.st === 1) {
    const men = gangMen(g), w = g.warn > 0; for (const [a, b] of songLines(men)) { const dx = b.x - a.x, dy = b.y - a.y, l = hyp(dx, dy) || 1, nx = -dy / l, ny = dx / l; for (const [c, z, o] of w ? [['#ff9ad0', 3, 0]] : [['#7a1f5a', 13, 0], ['#ff5ab0', 8, 0], ['#ffe0f2', 3, 0]]) { cx.strokeStyle = c; cx.lineWidth = z; cx.globalAlpha = w ? .55 + (calm ? 0 : Math.sin(W.time * 22) * .3) : 1; cx.beginPath(); for (let i = 0; i <= 14; i++) { const u = i / 14, h = Math.sin(u * Math.PI) * Math.sin(u * 15 - (calm ? 0 : W.time * 11)) * (w ? 3 : 7); cx.lineTo(a.x + dx * u + nx * h, a.y + 12 + dy * u + ny * h); } cx.stroke(); } cx.globalAlpha = 1; }
    if (!w) men.forEach((e, i) => { const u = (W.time * .7 + i * .25) % 1; cx.globalAlpha = 1 - u; put('g_note', 24, e.x + 16 + u * 10, e.y - e.f.size * .6 - u * 30); cx.globalAlpha = 1; });
  }
}
function drawGangTop() {
  for (const g of W.gangs || []) {
    if (g.k === 'potato' && g.h !== undefined) { const fire = g.fuse < 2.2, z = 34 + (calm ? 0 : Math.sin(W.time * (fire ? 26 : 9)) * (fire ? 4 : 1.5)); let x, y; if (g.fly > 0) { const q = W.foes.find(e => e.gang === g.id && e.slot === g.to), u = 1 - g.fly / .5; if (!q) continue; x = g.fx + (q.x - g.fx) * u; y = g.fy + (q.y - g.fy) * u - 34 - Math.sin(u * Math.PI) * 70; } else { const h = W.foes.find(e => e.gang === g.id && e.slot === g.h); if (!h) continue; x = h.x; y = h.y - h.f.size * .72; } put('g_potato', z, x, y, { rot: g.fly > 0 ? W.time * 12 : 0, white: 0 }); if (fire && Math.sin(W.time * 26) > 0) put('g_potato', z, x, y, { white: '#ff5a2e', a: .5 }); }
    if (g.k === 'vip') { const e = W.foes.find(e => e.gang === g.id && e.role === 'v'); if (e) drawLead(e, clamp((g.t ?? 17) / 17, 0, 1), g.t < 4, 'ngoc'); }
  }
}

/* ---------- sổ quái, luật lạ, thành tựu ---------- */
const gangHTML = () => { const got = META.st.gang || {}; return `<h2>Gangs</h2>${Object.entries(GANGS).map(([k, q]) => `<article class="ach foe ${got[k] ? '' : 'dark'}">${img(q.ic, 100)}<div><b>${got[k] ? q.name : '???'}</b><p>${got[k] ? q.s : 'Shows up from wave ' + (q.from + 1)}</p></div></article>`).join('')}`; };
TWISTS.mob = { name: 'Mob Mentality', s: 'One gang after another', ic: 'g_party' };
ACH.push(
  { id: 'gang1', name: 'Breaking the Band', s: 'Break up a monster gang', ic: 'g_boater', need: 1, val: s => s.gangs, coin: 40 },
  { id: 'gang5', name: 'Gangbuster', s: 'Break up all 5 kinds of gangs', ic: 'g_shield', need: 5, val: s => cnt(s.gang), coin: 180, gem: 6 },
);
Object.assign(ART, {
  g_party: [['#ff5a8a', 'M0 -40L30 38Q0 50 -30 38Z', 7], ['#ffd23f', 'M-9 -16L9 -16L15 0L-15 0ZM-22 18L22 18L27 32Q0 42 -27 32Z', 0], ['#5fd0ff', el(0, -40, 11), 5], ['#fff', el(-3, -43, 3), 0]],
  g_boater: [['#f4dc98', 'M-24 14L-21 -20Q0 -27 21 -20L24 14Z', 7], ['#d8322a', 'M-24 -4L-23 10H23L24 -4Q0 -10 -24 -4Z', 0], ['#fff', 'M-14 -7L-13 10H-6L-6 -8ZM6 -8L6 10H13L14 -7Z', 0], ['#f4dc98', 'M-46 14Q0 2 46 14Q46 24 0 26Q-46 24 -46 14Z', 7], ['#fff3c8', 'M-34 15Q0 8 34 15Q0 13 -34 15Z', 0]],
  g_fedora: [['#3a3448', 'M-25 14L-22 -18Q-12 -28 0 -20Q12 -28 22 -18L25 14Z', 7], ['#f0e8ff', 'M-24 0L-25 11H25L24 0Q0 -5 -24 0Z', 0], ['#3a3448', 'M-45 16Q0 0 45 16Q36 27 0 25Q-36 27 -45 16Z', 7], ['#6a6080', 'M-16 -14Q-8 -20 -3 -16L-5 -5Q-12 -6 -17 -4Z', 0]],
  g_shield: [['#e8a82a', 'M0 -46Q22 -40 34 -36Q36 14 0 46Q-36 14 -34 -36Q-22 -40 0 -46Z', 8], ['#ffd86a', 'M0 -34Q14 -30 24 -27Q25 8 0 32Z', 0], ['#c07a14', 'M0 -34Q-14 -30 -24 -27Q-25 8 0 32Z', 0], ['#fff6d0', 'M-4 -24H4V-19Q14 -17 14 -9H6Q5 -12 0 -12Q-6 -12 -6 -9Q-6 -6 2 -4Q15 -1 15 8Q15 16 4 18V23H-4V18Q-15 16 -15 7H-7Q-6 11 0 11Q7 11 7 7Q7 4 -1 2Q-14 -1 -14 -9Q-14 -17 -4 -19Z', 4]],
  g_potato: [['#ff7a2e', 'M-22 -20Q-30 -44 -8 -50Q-10 -38 4 -42Q18 -52 12 -30Q30 -34 22 -14Z', 6], ['#ffd23f', 'M-12 -18Q-16 -32 -6 -36Q0 -28 8 -30Q10 -22 8 -14Z', 0], ['#c88a4a', 'M-34 4Q-34 -22 -6 -22Q12 -24 28 -10Q42 6 32 26Q20 46 -8 42Q-34 36 -34 4Z', 8], ['#e8b070', 'M-24 2Q-22 -12 -6 -13Q8 -14 16 -6Q-6 -8 -24 2Z', 0], [INK, 'M-20 0L-6 8L-20 12ZM22 0L8 8L22 12Z', 0], [INK, 'M-12 26Q0 16 12 26Q0 22 -12 26Z', 3]],
  g_note: [['#ff5ab0', 'M-8 -34L28 -42V20A13 10 0 1 1 16 11V-20L4 -17V30A13 10 0 1 1 -8 21Z', 6]],
});
BEAST.vip = { w: 64, h: 78, foot: 73, draw(p, o) { // heo nhà giàu: áo đuôi tôm, mũ chóp cao, cặp đầy ngọc
  const s = SW[o.f] * 3, u = o.f % 2, a = o.a ? 1 : 0, K = '#ffb0b8', D = '#e08a98', B = '#34304a', L = '#5a5478'; for (const [x, k] of [[21, s], [34, -s]]) { p.fill(B, C(x, 58, x + 9, 58, x + 8 + k, 68, x + 11 + k, 73, x - 1 + k, 73)); p.row('#fff', x + k, 68, 8, 2); } p.dy = u; p.fill(B, C(12, 48, 8, 66, 16, 62, 22, 56)); p.fill(B, C(15, 42, 24, 37, 42, 37, 50, 43, 50, 56, 42, 63, 22, 63, 14, 56), { soft: 1 }); p.fill('#fff8f0', C(26, 38, 41, 38, 43, 50, 36, 58, 28, 52), { line: 0 }); p.fill('#ffcf4a', C(26, 50, 34, 53, 43, 50, 42, 60, 27, 60)); p.fill('#e0303a', P(29, 40, 34, 43, 39, 40, 39, 47, 34, 44, 29, 47)); p.dot(L, 18, 45, 19, 44, 20, 43);
  p.fill(K, C(17, 26, 13, 13, 24, 18)); p.fill(K, C(47, 26, 52, 13, 41, 18)); p.fill(K, C(15, 28, 20, 18, 33, 15, 46, 18, 51, 28, 47, 39, 33, 42, 19, 39), { soft: 1 }); p.fill('#ff8a9c', E(37, 32, 7, 5)); p.dot('#8a3a4a', 35, 31, 35, 32, 40, 31, 40, 32); for (const x of [25, 41]) p.map(x, 23, { k: '#2a1430', w: '#ffffff' }, a ? ['.k.', 'kwk', 'kkk', '...'] : ['...', 'kkk', 'kwk', '.k.']); p.row('#a84a5a', 32, 38, 9, 1); p.fill('#ffcf4a', E(43, 25, 4.6, 5), { line: 1 }); p.map(41, 23, { k: '#2a1430', w: '#ffffff' }, ['kkk', 'kwk', 'kkk']);
  p.fill(B, C(21, 17, 22, 0, 34, -2, 46, 0, 46, 17)); p.row('#e0303a', 22, 12, 24, 4); p.row(L, 25, 2, 3, 9); p.fill(B, C(13, 18, 34, 13, 55, 18, 53, 22, 34, 19, 15, 22)); p.fill(B, C(47, 44, 54, 48, 55, 55, 50, 56, 46, 51)); p.fill(K, E(53, 56, 3.4)); p.fill('#8a5a2a', P(44, 58, 62, 58, 62, 71, 44, 71)); p.fill('#b07a3a', P(46, 60, 60, 60, 60, 64, 46, 64), { line: 0 }); p.fill('#4fe0c0', P(53, 62, 56, 65, 53, 68, 50, 65)); p.dy = 0; } };
