const { chromium } = require('playwright');
const assert = require('node:assert/strict');

(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    const errors = []; page.on('pageerror', e => errors.push(e.message));
    await page.goto(process.env.GAME_URL);
    const bad = await page.evaluate(() => {
      G.manual = true;
      const bad = [], ok = (v, s) => { if (!v) bad.push(s); };
      const isolate = () => { W.guns = []; W.marks = []; W.spawnT = 1e9; W.p.inv = 999; W.s.crit = 0; };
      const st = () => { newRun('hem','drum',0); G.run.omens = {}; go(); isolate(); W.foes = []; };
      const foe = (x, y = 0, id = 'cuongthi') => { spawnFoe(id, x, y); const e = W.foes.at(-1); e.hp = e.hp0 = 3000; e.ice = 40; return e; };
      const play = (n, x = 0) => { input.x = x; for (let i = 0; i < n; i++) step(1 / 60); };
      st(); const early = foe(138, 30); play(30, 1); play(40);
      ok(W.hem.pull?.marks.length === 1 && !META.st.hemseven, 'rút sớm khi đứng lại');
      play(40); ok(!W.hem.pull && early.hp < 2992, 'cú rút sớm gây sát thương');
      st(); const boss = foe(170, 0, 'holy');
      for (let i = 0; i < 8; i++) foe(98 + Math.cos(i) * 68, Math.sin(i) * 96);
      for (let i = 0; i < 15; i++) play(16, i % 2 ? -1 : 1);
      ok(W.hem.marks.length === 7 && new Set(W.hem.marks).size === 7, 'đủ bảy con khác nhau');
      play(39); ok(W.hem.pull?.marks.length === 7, 'quấn bảy con');
      const before = boss.hp, x = boss.x, y = boss.y;
      enterRun(goodRun({ ...G.run, fight: freezeFight() })); isolate();
      play(45); draw();
      ok(META.st.hemseven === 1 && !W.hem.pull && W.shots.some(s => s.id === 'hem_button'), 'Continue rồi bung cúc áo');
      ok(before - W.foes[0].hp > 35 && hyp(W.foes[0].x-x, W.foes[0].y-y) < 2, 'trùm đứng nguyên và ăn thêm đòn');
      st(); for (let i = 0; i < 7; i++) foe(135, (i-3)*42);
      W.juice = 99; ok(castUlt() && W.hem.pull?.marks.length === 7, 'tuyệt chiêu đánh dấu và rút ngay');
      play(50); ok(!W.ult && W.foes.every(e => e.hp < 2970), 'tuyệt chiêu đánh trúng');
      return bad;
    });
    assert.deepEqual(bad, []); assert.deepEqual(errors, []);
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
