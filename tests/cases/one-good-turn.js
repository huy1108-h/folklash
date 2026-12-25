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
      const isolate = () => { W.spawnT = 1e9; W.marks = []; W.p.inv = 999; W.s.crit = 0; };
      const foe = (x, y) => { spawnFoe('cuongthi',x,y); const e = W.foes.at(-1); e.ice = 30; e.hp = e.hp0 = 10000; return e; };
      const play = n => { for (let i = 0; i < n; i++) step(1 / 60); };
      for (const [id, kinds] of Object.entries({ yoyo:['anchor','sling'], tiki:['bridge','marcher'], sauce:['streak','popper'], voodoo:['links','pinata'] })) {
        for (let sp = 1; sp <= 2; sp++) {
          newRun('giong','drum',0); G.run.omens = {}; G.run.weapons = [{ id,lv:4,sp,st:'hot' }];
          go(); isolate(); W.guns[0].t = 0; W.foes = [];
          foe(105,0); foe(150,35); foe(150,-35);
          play(5);
          const q = W.turnWork?.L[0];
          ok(q?.k === kinds[sp-1] && q.op.st === 'hot', id + sp + ' phát đúng đòn');
          if (q?.k === 'pinata') ok(dollBait(W.foes[0]) === q, 'búp bê dụ quái');
          if (q?.k === 'sling') ok(W.foes[0].turnHeld > W.time, 'yo-yo giữ quái');
          enterRun(goodRun({ ...G.run, fight:freezeFight() })); isolate(); W.guns[0].t = 99;
          ok(W.guns[0].sp === sp && W.turnWork?.L[0]?.k === kinds[sp-1], id + sp + ' giữ nguyên kiểu đang đánh');
          play(200); draw();
          ok(W.foes.some(e => e.hp < 10000) && W.foes.every(e => (e.turnHeld || 0) <= W.time) && !W.turnWork.L.length, id + sp + ' đánh và dọn đòn');
        }
      }
      return bad;
    });
    assert.deepEqual(bad, []); assert.deepEqual(errors, []);
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
