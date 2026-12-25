const { chromium } = require('playwright');
const assert = require('node:assert/strict');

(async () => {
  const b = await chromium.launch();
  try {
    const page = await b.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.goto(process.env.GAME_URL);
    const report = await page.evaluate(() => {
      G.manual = true;
      const bad = [], ok = (test, name) => { if (!test) bad.push(name); };
      const quietFight = () => { W.spawnT = 1e9; W.marks = []; W.p.inv = 999; W.s.crit = 0; };
      const run = (hero, weapons = [], gear = {}) => {
        newRun(hero, 'drum', 0); Object.assign(G.run, { wave: 5, omens: {}, weapons, gear });
        rollOffers(G.run); go(); quietFight(); W.foes = []; W.gangAt = 99;
      };
      const resume = () => { enterRun(goodRun({ ...G.run, fight: freezeFight() })); quietFight(); };
      const play = n => { for (let i = 0; i < n; i++) step(1 / 60); };
      const foe = (x, y = 0) => {
        spawnFoe('cuongthi', x, y);
        const e = W.foes.at(-1); e.ice = 30; e.hp = e.hp0 = 1000; return e;
      };

      run('giong'); delete W.gangAt; W.gangs = [];
      const absent = goodRun({ ...G.run, fight: freezeFight() });
      startFight(); W.gangAt = 7; thawFight(absent.fight);
      ok(W.gangAt === undefined && Array.isArray(W.gangs) && !W.gangs.length, 'giữ lịch trống và đội đã tan');
      W.gangAt = 10; resume();
      ok(W.gangAt === 10, 'giữ lịch hẹn thật');
      Object.assign(G.run, { wave: 5 });
      const bag = cryCome('babi');
      Object.assign(bag, { n: 2, x: W.p.x, y: W.p.y, a: W.p.x + 100, b: W.p.y });
      ok(CRY.babi.step(bag, 1 / 60) === 1, 'mở túi thứ ba');
      const heart = W.drops.at(-1); W.p.hp -= CFG.heartHp;
      collect(heart);
      ok(heart.id === 'timmau' && heart.v === CFG.heartHp && W.p.hp === W.s.hp, 'túi tim hồi đúng máu');
      delete heart.v; W.p.hp -= CFG.heartHp;
      resume(); collect(W.drops.at(-1));
      ok(W.p.hp === W.s.hp, 'tim trong bản lưu cũ thiếu giá trị vẫn hồi máu');

      run('bamboo'); W.bamboo = { ...bambooNew(W.p), a: 0, n: 0, serial: 1, sweep: { x: 0, y: 0, a: Math.PI, arc: 1.2, u: .1, n: 7 } };
      foe(-100, -40); play(4); resume(); play(14);
      ok(W.bamboo.loose.length === 7 && !W.bamboo.sweep, 'tiếp tục khi tre đang rã');
      W.juice = 99; castUlt(); play(38);
      const bambooTime = +W.ult.t.toFixed(3); resume();
      ok(W.ult?.t === bambooTime, 'giữ thời gian Roll Call sau cú quét');

      run('hem', [{ id: 'handlecare', lv: 3 }, { id: 'yoyo', lv: 4, sp: 2, st: 'hot', soul: newSpirit(0) }], { hat: 'glaze', top: 'glaze', boot: 'glaze' });
      G.run.tape = 1; tapeUp(0, 1); startFight(); quietFight();
      const sub = W.guns[0].sub;
      ok(sub?.id === 'yoyo' && sub.sp === 2 && sub.st === 'hot', 'dán vũ khí mới qua lối thật');
      for (const [x, y] of [[82, 0], [135, 35], [174, -54], [153, -10], [91, 53], [110, -69], [190, 18]]) foe(x, y);
      W.guns[0].t = sub.t = 0; play(2);
      ok(W.stalls?.list.some(q => q.held.length) && W.turnWork?.L.some(q => q.k === 'sling' && q.op.st === 'hot'), 'món chính và món phụ đều đánh');
      W.p.inv = 0; hurtMe(12, 'cuongthi'); W.juice = 99; castUlt(); play(5);
      const time = +W.ult.t.toFixed(3); resume();
      const yoyo = W.turnWork.L.find(q => q.k === 'sling');
      ok(yoyo?.op.spirit === W.guns[0].sub.soul && yoyo?.op.st === 'hot', 'đòn đang bay nối lại đúng linh hồn món phụ');
      ok(W.hem.pull?.marks.length === 7 && W.ult?.t === time && plateArmor() === 2.25, 'giữ đồng hồ, chỉ đang rút và giáp đang vỡ');
      const old = freezeFight(); delete old.heroUlt;
      delete old.turnWork.L.find(q => q.k === 'sling').slot;
      enterRun(goodRun({ ...G.run, fight: old })); quietFight();
      ok(Math.abs(W.ult.t - time) < .003 && W.turnWork.L[0].op.spirit === W.guns[0].sub.soul, 'bản cũ khôi phục đồng hồ và linh hồn khi suy ra được');
      const kills = G.run.kills;
      endWave(); ok(W.foes.every(e => e.dead) && G.run.kills === kills, 'quái bị giữ biến mất khi hết wave, không tính hạ gục');
      play(78); go();
      ok(!W.hem && !W.stalls && !W.turnWork && !W.handcraft && plateArmor() === 3, 'wave mới không mang đòn cũ');

      run('hem', [{ id: 'steamcart', lv: 4, tp: { id: 'tiki', lv: 4, sp: 1 } }, { id: 'voodoo', lv: 4, sp: 2 }], { hat: 'dongho', top: 'dongho', boot: 'dongho' });
      for (let i = 0; i < 42; i++) {
        const a = i * 2.4, r = 92 + i * 5;
        foe(Math.cos(a) * r, Math.sin(a) * r);
      }
      W.juice = 99; castUlt(); W.guns.forEach(g => { g.t = 0; if (g.sub) g.sub.t = 0; }); play(9);
      draw(); $('hint').hidden = true; hud();
      const active = Object.keys(cache).filter(k => /^hem(?:[@|])/.test(k) || k.startsWith('cuongthi@'));
      ok(active.length >= 2, 'sân đông có cả hình tướng và quái trong kho');
      for (const k of active) {
        const c = document.createElement('canvas'); c.width = cache[k].im.width; c.height = cache[k].im.height; cache[k].im = c;
      }
      const refills = SHELF.refills;
      SHELF.hold = 0;
      for (let i = 0; i < 12 && SHELF.refills === refills; i++) checkShelf();
      draw(); hud();
      const visible = Object.keys(cache).filter(k => /^hem(?:[@|])/.test(k) || k.startsWith('cuongthi@'));
      ok(SHELF.refills === refills + 1 && visible.length >= 2 && visible.every(k => !blank(cache[k].im)), 'vẽ lại hình ở wave 6 sau khi giả lập mất hình');
      const ms = [];
      for (let i = 0; i < 30; i++) { const t = performance.now(); draw(); ms.push(performance.now() - t); }
      ms.sort((a,b) => a-b);
      return { bad, enemies: W.foes.length, p95: ms[28] };
    });
    console.log(report);
    assert.deepEqual(report.bad, []);
    if (process.env.PICS) for (const [width, height] of [[1280,720],[390,844],[360,640],[844,390],[850,700]]) {
      await page.setViewportSize({ width, height });
      await page.evaluate(() => { draw(); hud(); });
      await page.screenshot({ path: `round-156-${width}x${height}.png` });
    }
    assert.deepEqual(errors, []);
  } finally { await b.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
