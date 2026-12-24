// Trùm dịch chuyển (Anubis, Blue Ifrit, Koschei): không nhảy chỗ trong một khung hình, hiện ra trong tầm nhìn, chịu được thoát game, đóng băng, chết giữa chừng.
const { chromium } = require('playwright'); const bad = (t, ok, x) => { if (!ok) { console.log('SAI', t, JSON.stringify(x)); process.exitCode = 1; } };
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 667, height: 375 } }), errs = []; p.on('pageerror', e => errs.push(e.message)); await p.goto(process.env.GAME_URL); await p.waitForTimeout(500);
  const o = await p.evaluate(() => {
    G.manual = true; const o = {}, L = { sands: 'anubis', vault: 'ifrit', woods: 'kosch' }, st = (map, dg = 0) => { newRun('giong', map); const r = G.run; r.danger = dg; r.omens = {}; r.meets = {}; r.wave = 8; rollOffers(r); startFight(); show('hud'); W.spawnT = 1e9; W.jarT = 1e9; W.shrineN = W.wantN = 9; W.guns = []; r.weapons = []; return W.foes.find(e => e.f.boss); }, run = (s, f) => { for (let i = 0; i < Math.round(s * 60); i++) { W.p.inv = 9; step(1 / 60); draw(); f?.(); } };
    for (const [map, id] of Object.entries(L)) {
      let e = st(map), far = 0, gone = 0, x = e.x, y = e.y; W.p.x = W.p.y = 0; e.x = -260; e.y = 0; run(.1); W.bad = []; teleport(e, 5); const q = { ...e.tp }, n0 = W.bad.length; x = e.x; y = e.y;
      run(TP_ALL + .05, () => { far = Math.max(far, hyp(e.x - x, e.y - y)); x = e.x; y = e.y; if (e.down > 0) { gone++; const h = e.hp; hurtFoe(e, 100, 0, 0, {}); if (e.hp !== h) o[id + 'Hit'] = 1; } }); o[id] = [far < 60, Math.abs(gone / 60 - TP_GO) < .05, !e.tp && !(e.down > 0), hyp(e.x - q.bx, e.y - q.by) < 30, W.bad.length - n0 === 12];
      // thoát ra giữa lúc trùm đang chạy rồi vào lại
      const fr = [.3, .9, 1.3].map(t => { e = st(map); run(.1); teleport(e, 5); run(t); const r = goodRun({ ...JSON.parse(JSON.stringify(G.run)), fight: freezeFight() }), f = r?.fight, tp = e.tp; if (!f) return 0; G.run = r; delete G.run.fight; startFight(); thawFight(f); const m = W.foes.find(e => e.f.boss), same = Math.abs(m.tp.t - tp.t) < .01; run(TP_ALL - t + .1); return same && !m.tp && !(m.down > 0) && hyp(m.x - tp.bx, m.y - tp.by) < 40; }); o[id + 'Save'] = fr.every(Boolean);
      e = st(map); teleport(e, 5); run(.9); const bf = { fight: freezeFight() }, g = { ...JSON.parse(JSON.stringify(G.run)), ...bf }; g.fight.foes.find(q => q.id === id).tp.bx = null; delete g.fight.foes.find(q => q.id === id).tp.ax; const h = goodRun(g)?.fight?.foes.find(q => q.id === id); o[id + 'Bad'] = h && !h.tp && !h.down;
      // đóng băng lúc đang tan thì dừng lại; chết giữa chừng thì chết bình thường; màn Encore cắt ngang được
      e = st(map); teleport(e, 5); run(.2); e.ice = .5; const t0 = e.tp.t; run(.3); const held = e.tp.t === t0; run(2); o[id + 'Ice'] = held && !e.tp;
      e = st(map); teleport(e, 5); run(.3); e.hp = 1; hurtFoe(e, 1e9, 0, 0, {}); run(.5); o[id + 'Dead'] = e.dead && W.won;
      e = st(map, 4); teleport(e, 5); run(.3); W.time = 40; hurtFoe(e, e.hp0 * .8, 0, 0, {}); const bow = W.fin?.k === id && !e.tp; run(FIN_BOW + 1); o[id + 'Bow'] = bow && !(e.down > 0) && !e.dead;
      // cả lượt chiêu thật: dùng tới blink mà không lần nào nhảy
      e = st(map); let top = 0, used = 0; x = e.x; y = e.y; run(28, () => { top = Math.max(top, hyp(e.x - x, e.y - y)); x = e.x; y = e.y; used ||= +!!e.tp; e.hp = e.hp0; W.haz = []; }); o[id + 'Play'] = [used, top < 60];
    }
    return o;
  });
  for (const [k, v] of Object.entries(o)) bad(k, [].concat(v).every(Boolean) && !k.endsWith('Hit'), v);
  for (const [w, h] of [[320, 568], [360, 740], [667, 375], [844, 390], [768, 1024], [1280, 720], [1920, 1080]]) { // chỗ hiện ra phải thấy trọn người trùm, không sát người chơi
    await p.setViewportSize({ width: w, height: h }); await p.waitForTimeout(60);
    const q = await p.evaluate(() => { const L = []; for (let i = 0; i < 400; i++) { const a = rnd(TAU), l = Math.sqrt(Math.random()) * (R - 30), P = W.p; P.x = Math.cos(a) * l; P.y = Math.sin(a) * l; const m = rnd(TAU), e = { x: Math.cos(m) * 300, y: Math.sin(m) * 300, r: 56 }, o = landing(e, 285), z = zoomOf(cv.clientWidth, cv.clientHeight), vw = cv.clientWidth / z, vh = cv.clientHeight / z, x = o.x - camAt(P.x, vw), y = o.y - camAt(P.y, vh); L.push([x > 60 && x < vw - 60 && y > 80 && y < vh - 60, hyp(o.x - P.x, o.y - P.y) > 175, hyp(o.x, o.y) <= R - 55]); } return [0, 1, 2].map(i => L.filter(q => q[i]).length / L.length); });
    bad('chỗ hiện ra ' + w + 'x' + h, q[0] > .99 && q[1] > .97 && q[2] === 1, q);
  }
  { // máy bật giảm chuyển động: vẫn thấy trùm mờ dần rồi hiện lại, không rải bụi; bước nhỏ hay to thì hiện ra xong cũng đánh trúng được ngay
    const c = await b.newContext({ reducedMotion: 'reduce', viewport: { width: 390, height: 844 } }), q = await c.newPage(); q.on('pageerror', e => errs.push(e.message)); await q.goto(process.env.GAME_URL); await q.waitForTimeout(400);
    const r = await q.evaluate(() => { G.manual = true; const L = []; for (const map of ['sands', 'vault', 'woods']) for (const dt of [1 / 144, 1 / 60, 1 / 40, 1 / 30, 1 / 20]) { newRun('giong', map); const r = G.run; r.omens = {}; r.meets = {}; r.wave = 8; r.weapons = []; startFight(); show('hud'); W.spawnT = 1e9; W.guns = []; const e = W.foes.find(e => e.f.boss); W.fx = []; teleport(e, 5); let ok = 1, seen = 0; for (let t = 0; t < TP_ALL + .1; t += dt) { W.p.inv = 9; step(dt); draw(); if (e.tp && e.tp.t > TP_OUT + TP_GO + .001) { seen = 1; if (e.down > 0) ok = 0; } } L.push([calm, ok, seen, !e.tp, !(e.down > 0)].every(Boolean)); } return L; });
    bad('giảm chuyển động, bước lớn nhỏ', r.every(Boolean), r); await c.close();
  }
  bad('lỗi', !errs.length, errs); await b.close();
})();
