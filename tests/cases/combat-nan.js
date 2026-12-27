const assert = require('node:assert/strict');
const { chromium, devices } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage(devices['Pixel 7']);
    await page.goto(process.env.GAME_URL);
    const results = await page.evaluate(() => {
      G.manual = G.mute = true;
      function swing(char, idle, storedCharge = 0) {
        newRun(char, 'drum', 0);
        G.run.weapons = [{ id: 'katana', lv: 1 }];
        startFight();
        W.s.crit = -1;
        W.p.still = idle;
        W.p.iai = storedCharge;
        spawnFoe('cuongthi', 85, 0);
        const e = W.foes[0];
        e.hp = e.hp0 = 1000;
        W.guns[0].t = 0;
        stepGun(W.guns[0], 0, W.p);
        return { hit: e.hp0 - e.hp, charged: W.p.iai > 0, popup: W.txt.some(t => t.s === 'NaN' || Number.isNaN(t.s)) };
      }
      const still = swing('giong', 100), normal = swing('giong', 0);
      const restored = swing('giong', 0, .5), samurai = swing('samurai', 1);

      const e = W.foes[0], p = W.p, hp = e.hp = e.hp0, own = p.hp;
      const text = W.txt.length;
      hurtFoe(e, NaN);
      hurtFoe(e, Infinity);
      hurtFoe(e, 10, 0, 0, { q: 'first' });
      hurtMe(NaN, 'cuongthi');
      hurtMe(Infinity, 'cuongthi');
      W.pin.soft = NaN;
      hurtMe(10, 'cuongthi');
      const badHits = e.hp === hp && p.hp === own && !W.lost && W.txt.length === text;
      W.pin.soft = 1;
      hurtMe(4, 'cuongthi');
      hud();
      const damageWorks = p.hp < own && p.hp > 0 && !W.lost && !Number.isNaN(p.hp) && !$('hpTxt').textContent.includes('NaN');
      return { still, normal, restored, samurai, badHits, damageWorks };
    });
    assert.deepEqual(results.still, results.normal, JSON.stringify(results));
    assert.ok(results.still.hit > 0 && !results.still.charged && !results.still.popup, JSON.stringify(results));
    assert.equal(results.restored.hit, results.normal.hit, JSON.stringify(results));
    assert.ok(results.samurai.hit > results.normal.hit && results.samurai.charged && !results.samurai.popup, JSON.stringify(results));
    assert.equal(results.badHits, true, JSON.stringify(results));
    assert.equal(results.damageWorks, true, JSON.stringify(results));
  } finally {
    await browser.close();
  }
})().catch(e => { console.error(e); process.exitCode = 1; });
