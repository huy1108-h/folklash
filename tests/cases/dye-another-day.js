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
      const st = id => {
        newRun('giong','drum',0); G.run.omens={}; G.run.gear={hat:id,top:id,boot:id}; syncHp(G.run); go(); isolate(); W.foes=[];
      };
      const foe = (x,y) => { spawnFoe('cuongthi',x,y); const e=W.foes.at(-1); e.hp=e.hp0=2000; e.ice=30; return e; };
      const play = (n,x=0,y=0) => { input.x=x; input.y=y; for(let i=0;i<n;i++) step(1/60); };
      const resume = () => { enterRun(goodRun({...G.run,fight:freezeFight()})); isolate(); };
      st('dye'); play(57,1);
      ok(W.handcraft.paint.length >= 2, 'chạy thì để lại dấu');
      const a=W.handcraft.paint[0];
      foe(a.x,a.y-69); foe(a.x,a.y+69);
      resume(); play(43,-1);
      ok(W.foes.every(e=>e.hp<2000) && !W.handcraft.paint.some(o=>Math.abs(o.x-a.x)<.01), 'giẫm dấu bắn cả hai bên sau Continue');
      st('glaze');
      ok(plateArmor()===3, 'bốn lớp giáp ban đầu');
      W.p.inv=0; hurtMe(9,'cuongthi'); play(25);
      ok(W.handcraft.shards.length===1 && plateArmor()===2.25, 'mất một lớp khi trúng đòn');
      resume(); const shard=W.handcraft.shards[0], hp=W.p.hp;
      W.p.x=shard.x; W.p.y=shard.y; play(2);
      ok(plateArmor()===3 && !W.handcraft.shards.length && W.p.hp===hp, 'nhặt để hồi giáp sau Continue');
      st('dongho'); const dead=foe(110,0); killFoe(dead);
      ok(W.handcraft.prints.length===1, 'hạ quái để lại bản in');
      resume(); foe(110,5); play(26);
      ok(W.foes[0].hp<2000 && !W.handcraft.prints.length && W.handcraft.burst.length===1, 'giẫm bản in sau Continue');
      draw();
      return bad;
    });
    assert.deepEqual(bad, []); assert.deepEqual(errors, []);
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
