// Đợt 158: Three's a Charm — 4 Split Decisions mới (brolly, cards, anvil, reel) + 4 Triple Threats mới (thunderclap, fanfare, loomdoom, geniepot)
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(), errs = [], bad = [];
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  p.on('pageerror', e => errs.push(e.stack.slice(0, 300)));
  await p.goto(process.env.GAME_URL); await p.waitForTimeout(400);
  const L = await p.evaluate(() => {
    G.manual = true; G.mute = true;
    const out = [], ok = (c, m) => { if (!c) out.push(m); };
    const NEW_SP = ['brolly', 'cards', 'anvil', 'reel'];
    const NEW_TRI = ['thunderclap', 'fanfare', 'loomdoom', 'geniepot'];
    const shop = (guns, o = {}) => { newRun('giong', 'drum'); const r = G.run; r.omens = {}; r.meets = {}; r.wave = 3; r.cash = 999; r.weapons = guns; Object.assign(r, o); rollOffers(r); syncHp(r); openShop(); return r; };
    const st = (guns, o = {}) => { const r = shop(guns, o); startFight(); W.foes = []; W.marks = []; W.t = 60; W.spawnT = 1e9; W.jarT = 99; W.wantN = W.shrineN = 9; W.p.inv = 1e9; W.s.crit = 0; W.guns.forEach(g => g.t = 0); return r; };
    const foe = (x, y = 0, hp = 1e5, id = 'cuongthi') => { spawnFoe(id, x, y); const e = W.foes.at(-1); e.hp = e.hp0 = hp; e.sp = 0; return e; };
    const run = (n, f) => { for (let i = 0; i < n; i++) { f?.(i); step(1 / 60); } };

    // 1. Dữ liệu Split + Triple
    ok(Object.keys(SPLIT).length === 32, 'so split ' + Object.keys(SPLIT).length);
    ok(TRIPLES.length === 8, 'so triple ' + TRIPLES.length);
    for (const k of NEW_SP) {
      ok(SPLIT[k]?.length === 2, 'thieu split ' + k);
      for (const q of SPLIT[k]) ok(q.s.length <= 62 && !/[^\x20-\x7e]/.test(q.s), 'chu ' + q.name);
    }
    for (const k of NEW_TRI) {
      ok(WEAPONS[k]?.tri === 1 && partsOf(k).length === 4, 'triple ' + k);
      ok(ART[k] && MORE[k] && POSE[k] && FIRE[k], 'thieu art/more ' + k);
    }
    ok(setsOf('loomdoom').length === 3, 'loomdoom 3 he');

    // 2. Hợp thể ra 4 món Triple mới + ăn nguyên liệu
    for (const [tri, a, b] of [['thunderclap', 'bamboom', 'cymbal'], ['fanfare', 'newyear', 'pfan'], ['loomdoom', 'soleflare', 'spindle'], ['geniepot', 'takeout', 'lamp']]) {
      const r = shop([{ id: a, lv: 2 }, { id: b, lv: 3 }]);
      const g = fuse(r.weapons[0]);
      ok(g?.id === tri && g.lv === 3, 'fuse ' + tri);
      const r2 = shop([{ id: tri, lv: 2 }, { id: b, lv: 2 }]);
      ok(mate(r2.weapons[0]) === r2.weapons[1], tri + ' an ' + b);
      merge(r2.weapons[0]);
      ok(r2.weapons.length === 1 && r2.weapons[0].lv === 3, tri + ' len cap');
    }

    // 3. 8 kiểu Split mới: đánh trúng, sticker, lưu/tiếp tục giữa chiêu
    for (const k of NEW_SP) {
      for (const n of [1, 2]) {
        st([{ id: k, lv: 4, sp: n, st: 'hot' }]);
        const Q = [foe(95, 0), foe(-95, 10), foe(0, 95), foe(145, 35)];
        if (k === 'brolly') W.bad.push({ by: 'duyeu', x: 75, y: 0, vx: -60, vy: 0, id: 'loi', dmg: 5, r: 11, t: 5 });
        run(180, () => Q.forEach(e => { e.kx = e.ky = 0; }));
        draw();
        ok(Q.some(e => e.hp < e.hp0), 'split khong dau ' + k + n);
        ok(W.foes.every(e => Number.isFinite(e.hp) && Number.isFinite(e.x)), 'split NaN ' + k + n);
        // Lưu/tiếp tục
        const z = JSON.parse(JSON.stringify(freezeFight()));
        const R = JSON.parse(JSON.stringify(G.run)); R.fight = z;
        const g = goodRun(R);
        ok(!!g, 'goodRun ' + k + n);
        G.run = g; const F = g.fight; delete g.fight; startFight(); thawFight(F);
        run(90); draw();
      }
    }

    // 4. Kiểm tra phản xạ đạn của Gust Front & Storm Spire + gom quái Iron Magnet
    {
      st([{ id: 'brolly', lv: 4, sp: 1 }]);
      foe(95, 0);
      W.bad.push({ by: 'duyeu', x: 70, y: 0, vx: -50, vy: 0, id: 'loi', dmg: 5, r: 11, t: 5 });
      run(10);
      ok(W.bad.length === 0 && W.shots.some(s => s.id === 'gust'), 'Gust Front phan dan');
    }
    {
      st([{ id: 'anvil', lv: 4, sp: 2 }]);
      const a = foe(120, 0), b0 = foe(210, 60);
      const d0 = hyp(a.x - b0.x, a.y - b0.y);
      run(45);
      ok(hyp(a.x - b0.x, a.y - b0.y) < d0 * .85, 'Iron Magnet hut quai');
      run(30);
      ok(a.hp < a.hp0, 'Iron Magnet no');
    }

    // 5. 4 món Triple mới: cấp 2 & cấp 4 đều gây sát thương, lưu/tiếp tục mượt
    for (const k of NEW_TRI) {
      for (const lv of [2, 4]) {
        st([{ id: k, lv, st: 'hot' }]);
        const Q = [foe(105, 0), foe(-110, 20), foe(160, 50), foe(220, -40)];
        if (k === 'fanfare') W.bad.push({ by: 'duyeu', x: 80, y: 0, vx: -60, vy: 0, id: 'loi', dmg: 5, r: 11, t: 5 });
        run(180);
        draw();
        ok(Q.some(e => e.hp < e.hp0), 'triple khong dau ' + k + lv);
        if (k === 'fanfare') ok(W.bad.length === 0, 'fanfare phan dan');
        const z = JSON.parse(JSON.stringify(freezeFight()));
        const R = JSON.parse(JSON.stringify(G.run)); R.fight = z;
        const g = goodRun(R);
        ok(!!g, 'triple goodRun ' + k + lv);
        G.run = g; const F = g.fight; delete g.fight; startFight(); thawFight(F);
        run(80); draw();
      }
    }

    // 6. Dữ liệu hỏng ở turnWork bị dọn sạch
    {
      const r = shop([{ id: 'brolly', lv: 4, sp: 2 }]);
      r.fight = { turnWork: { n: 1, L: [{ k: 'deck', t: 1, x: 0, y: 0, ox: 0, oy: 0, a: 0, d: 10, tick: 0, n: 99, op: { w: 'cards' } }] } };
      goodTurnWork(r.fight);
      ok(!r.fight.turnWork, 'clean bad turnWork');
    }

    return out;
  });
  if (L.length) bad.push(...L);
  console.log(bad.length || errs.length ? 'SAI' : 'ok', JSON.stringify(bad), errs);
  await b.close();
  if (bad.length || errs.length) process.exitCode = 1;
})();
