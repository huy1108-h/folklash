const assert = require('node:assert/strict');
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.goto(process.env.GAME_URL);
    await page.locator('#start [data-act=sets]').click();
    assert.equal(await page.locator('[data-set=stats]').count(), 0);
    await page.keyboard.press('Escape');
    await page.evaluate(() => {
      G.manual = G.mute = true;
      newRun('giong', 'drum', 0);
      G.run.items = { pho: 1, cafe: 1, khien: 1, hia: 1, veso: 1, ta: 1, daruma: 1 };
      go();
      W.p.hp = 27;
      W.hot = 1;
    });
    await page.locator('#pauseBtn').click();
    await page.locator('#pause [data-act=sets]').click();
    await page.locator('[data-set=stats]').click();
    const value = key => page.locator(`[data-stat=${key}] dd`).innerText();
    assert.equal(await value('hp'), '27 / 69');
    assert.equal(await value('spd'), '293 u/s');
    assert.equal(await value('crit'), '13%');
    assert.equal(await value('armor'), '2');
    assert.equal(await value('dmg'), '119%');
    assert.equal(await value('as'), '182%');
    assert.equal(await value('regen'), '0.1 HP/s');
    for (const [width, height] of [[1280,720],[390,844],[360,640],[844,390],[850,700]]) {
      await page.setViewportSize({ width, height });
      assert.equal(await page.locator('#sets .stat-card').evaluate(el => el.scrollWidth <= el.clientWidth + 1 && el.scrollHeight <= el.clientHeight + 1), true);
      if (process.env.PICS) await page.screenshot({ path: `character-stats-${width}.png` });
    }
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('[data-set=stats]:focus').count(), 1);
    await page.keyboard.press('Escape');
    assert.equal(await page.evaluate(() => G.paused && !$('pause').inert), true);

    await page.evaluate(() => {
      G.run.items.veso = 2;
      G.run.hp = 35;
      rollOffers(G.run);
      openShop();
    });
    await page.locator('#shop [data-act=leave]').click();
    await page.locator('#pause [data-act=sets]').click();
    await page.locator('[data-set=stats]').click();
    assert.equal(await value('hp'), '35 / 69');
    assert.equal(await value('crit'), '21%');
    assert.equal(await value('as'), '112%');
    await page.locator('[data-set=stats-back]').click();
    assert.equal(await page.locator('[data-set=stats]:focus').count(), 1);
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
})().catch(e => { console.error(e); process.exitCode = 1; });
