// Joint Venture: chạy thẳng, quét khi rẽ, nhặt lại và Continue giữa tuyệt chiêu.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');

(async () => {
  const browser = await chromium.launch();
  const errors = [];
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
    page.on('pageerror', e => errors.push(e.message));
    await page.goto(process.env.GAME_URL);
    const failures = await page.evaluate(() => {
      G.manual = true;
      const failures = [], ok = (check, label) => { if (!check) failures.push(label); };
      const isolate = () => { W.guns = []; W.marks = []; W.spawnT = 1e9; W.p.inv = 1e9; W.s.crit = 0; };
      const start = () => { newRun('bamboo', 'drum', 0); G.run.omens = {}; syncHp(G.run); startFight(); W.foes = []; isolate(); };
      const play = (frames, x = 0, y = 0) => { input.x = x; input.y = y; for (let i = 0; i < frames; i++) step(1 / 60); };
      const resume = () => {
        const fight = freezeFight();
        const run = goodRun({ ...G.run, fight });
        ok(!!run.fight?.bamboo, 'bản lưu có tre');
        enterRun(run); isolate();
      };
      const foe = (x, y) => {
        spawnFoe('cuongthi', x, y);
        const e = W.foes.at(-1); e.hp = e.hp0 = 10000; e.ice = 30;
        return e;
      };

      start(); play(30);
      ok(W.bamboo.n === 0, 'đứng yên không mọc đốt');
      play(120, 1);
      ok(W.bamboo.n >= 4 && !W.bamboo.sweep, 'chạy thẳng nối đốt');
      const n = W.bamboo.n, p = W.p;
      foe(p.x - 120, p.y - 63);
      for (let i = 0; i < 35 && !W.bamboo.sweep; i++) play(1, 0, 1);
      ok(W.bamboo.sweep?.n === n && W.bamboo.n === 0, 'rẽ thì vung sào');
      play(4, 0, 1); resume();
      ok(W.bamboo.sweep?.u > 0, 'Continue giữa cú quét');
      play(22);
      ok(!W.bamboo.sweep && W.foes[0].hp < 10000 && W.bamboo.loose.length === n, 'quét trúng và để lại đủ đốt');
      const o = W.bamboo.loose.at(-1);
      W.p.x = o.x; W.p.y = o.y; play(25);
      ok(W.bamboo.n > 0 && W.bamboo.loose.length < n, 'nhặt đốt bằng cách chạy qua');

      start(); play(1);
      W.bamboo.loose = [{ x: -560, y: 0, a: 0, t: 0 }, { x: 560, y: 0, a: 0, t: 0 }];
      W.bamboo.n = 4;
      foe(-320, 0); foe(105, 105); foe(105, -105); foe(-105, -105);
      W.juice = 99;
      ok(castUlt(), 'tung Roll Call');
      play(10); resume();
      ok(W.bamboo.roll?.loose.length === 2 && W.ult?.t > 0, 'Continue lúc tre đang bay về');
      for (let i = 0; i < 70 && !W.bamboo.roll?.u; i++) play(1);
      ok(W.foes[0].hp < 10000 && W.bamboo.roll?.u > 0, 'tre bay xuyên quái trước cú quét');
      play(6); resume();
      play(70);
      ok(W.foes.slice(1).every(e => e.hp < 10000) && W.bamboo.n === 6 && !W.bamboo.roll && !W.ult, 'Continue giữa vòng quét, ráp đủ đốt');
      const f = freezeFight(); f.bamboo.loose = [{ x: 'bad' }];
      ok(!goodRun({ ...G.run, fight: f }).fight.bamboo, 'bỏ dữ liệu tre hỏng');
      draw();
      return failures;
    });
    assert.deepEqual(failures, []);

    if (process.env.PICS) {
      for (const [width, height] of [[1280, 720], [390, 844], [360, 640], [844, 390], [850, 700]]) {
        await page.setViewportSize({ width, height });
        await page.evaluate(() => {
          G.manual = false; G.mute = true; META.own.bamboo = 1;
          store.set({ char: 'bamboo' }); openMenu();
        });
        await page.waitForTimeout(420);
        await page.screenshot({ path: `bamboo-menu-${width}x${height}.png` });
        await page.evaluate(() => {
          G.manual = true; newRun('bamboo', 'drum', 0); go();
          W.bamboo = { ...bambooNew(W.p), a: 0, n: 8, loose: [{ x: 46, y: 47, a: -.6, t: 0 }] };
          draw(); hud();
        });
        await page.screenshot({ path: `bamboo-fight-${width}x${height}.png` });
      }
    }
    assert.deepEqual(errors, []);
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
