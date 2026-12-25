// Các đòn hàng rong đi qua lối đánh thường, giữ đòn đang chạy khi Continue.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');

(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    const errors = []; page.on('pageerror', e => errors.push(e.message));
    await page.goto(process.env.GAME_URL);
    const bad = await page.evaluate(() => {
      G.manual = true;
      const bad = [], ok = (v, s) => { if (!v) bad.push(s); };
      const isolate = () => { W.spawnT = 1e9; W.marks = []; W.p.inv = 999; W.s.crit = 0; };
      const st = id => { newRun('giong','drum',0); G.run.omens = {}; G.run.weapons = [{ id, lv: 3, st: 'hot' }]; go(); isolate(); W.foes = []; W.guns[0].t = 0; };
      const foe = (x, y = 0, id = 'cuongthi') => { spawnFoe(id, x, y); const e = W.foes.at(-1); e.hp = e.hp0 = 2000; e.ice = 15; return e; };
      const play = n => { for (let i = 0; i < n; i++) step(1 / 60); };
      ok(fusionOf('shoulderpole','baskettrap') === 'handlecare' && fusionOf('skewer','coal_fan') === 'steamcart', 'công thức');
      st('shoulderpole'); const left = foe(-120), right = foe(120); play(2);
      ok(left.hp < 2000 && right.hp < 2000, 'hai đầu đòn gánh');
      st('baskettrap'); foe(100); play(4);
      ok(W.foes[0].stallHeld > W.time && W.stalls.list.length === 1, 'thúng giữ quái');
      enterRun(goodRun({ ...G.run, fight: freezeFight() })); isolate(); W.guns[0].t = 99; play(42);
      ok(W.foes[0].hp < 2000 && !W.foes[0].stallHeld, 'Continue rồi thúng thả quái');
      st('baskettrap'); const boss = foe(90, 0, 'holy'); play(8);
      ok(!boss.stallHeld, 'thúng không bắt trùm');
      st('skewer'); foe(75); foe(130); foe(180); play(17);
      ok(W.stalls.list[0].held.length >= 2, 'xiên giữ nhiều con theo hàng');
      play(18); ok(W.foes.every(e => !e.stallHeld && e.hp < 2000), 'nhả hết khi hết đòn');
      st('coal_fan'); foe(100); play(1); ok(W.shots.length === 5, 'quạt bắn năm tàn lửa');
      st('handlecare'); foe(112, 32); play(5); const first = W.foes[0].x; play(53);
      ok(W.foes[0].hp < 2000 && W.foes[0].x < first - 60, 'ném sang phía đối diện');
      st('steamcart'); foe(90); foe(155); foe(200); const far = foe(316, 36); play(40);
      ok(far.hp < 2000 && W.foes.every(e => !e.stallHeld), 'xe dừng phun lửa, nhả quái');
      draw(); return bad;
    });
    assert.deepEqual(bad, []); assert.deepEqual(errors, []);
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
