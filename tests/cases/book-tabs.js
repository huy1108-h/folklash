const assert = require('node:assert/strict');
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  try {
    const p = await browser.newPage();
    const errors = [];
    p.on('pageerror', e => errors.push(e.message));
    await p.goto(process.env.GAME_URL);
    await p.evaluate(() => openBook());
    await p.locator('.bpages [data-page=item]').click();

    for (const [width, height] of [[1280, 720], [390, 844], [360, 640], [844, 390], [850, 700], [340, 640]]) {
      await p.setViewportSize({ width, height });
      for (const [page, name] of [['limited', 'Limited'], ['rel', 'Relics'], ['item', 'Items']]) {
        const tab = p.locator(`.tabs [data-page=${page}]`);
        await tab.click();
        assert.equal(await tab.getAttribute('aria-pressed'), 'true');
        assert.equal(await tab.locator('span').innerText(), name);
        assert.equal(await tab.locator('span').isVisible(), true);
      }
      assert.equal(await p.locator('#ach').evaluate(el => el.scrollWidth <= el.clientWidth + 1), true);
      assert.equal(await p.locator('#ach .bh').first().innerText(), 'Shop Items');
      if (process.env.PICS) await p.screenshot({ path: `book-tab-labels-${width}.png` });
    }
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
})().catch(e => { console.error(e); process.exitCode = 1; });
