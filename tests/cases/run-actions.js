const assert = require('node:assert/strict');
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  try {
    const p = await browser.newPage();
    const errors = [];
    p.on('pageerror', e => errors.push(e.message));
    await p.goto(process.env.GAME_URL);
    await p.evaluate(() => {
      newRun('giong', 'court', 2);
      G.run.cash = 432;
      keepFight();
      openStart();
      page = 'gun';
      openBook();
      openInfo('w:runmill');
    });
    await p.locator('#info [data-gym]').click();
    assert.equal(await p.locator('#gymExit').isVisible(), true);
    if (process.env.PICS) {
      for (const [width, height] of [[1280, 720], [390, 844], [360, 640], [844, 390], [850, 700]]) {
        await p.setViewportSize({ width, height });
        await p.screenshot({ path: `practice-exit-${width}.png` });
      }
    }
    await p.locator('#gymExit').click();
    assert.equal(await p.locator('#ach [data-info="w:runmill"]').isVisible(), true);
    assert.deepEqual(await p.evaluate(() => [RUN.run.cash, RUN.run.map]), [432, 'court']);
    await p.evaluate(() => openGym());
    await p.locator('#pauseBtn').click();
    assert.equal(await p.locator('#pause .run-actions').count(), 0);
    await p.locator('#pause [data-act="exitpractice"]').click();
    await p.evaluate(() => { openStart(); continueRun(); });
    assert.equal(await p.locator('#gymExit').isVisible(), false);
    await p.locator('#pauseBtn').click();
    for (const [width, height] of [[1280, 720], [390, 844], [360, 640], [844, 390], [850, 700]]) {
      await p.setViewportSize({ width, height });
      for (const key of ['restart', 'end']) {
        const action = p.locator(`#pause [data-k="run-${key}"]`);
        assert.equal(await action.evaluate(b => b.scrollWidth <= b.clientWidth + 1), true);
      }
      if (process.env.PICS) await p.screenshot({ path: `run-actions-${width}.png` });
    }
    await p.locator('#pause [data-k="run-end"]').click();
    await p.getByRole('button', { name: 'Cancel', exact: true }).click();
    assert.deepEqual(await p.evaluate(() => [G.paused, RUN.run.cash]), [true, 432]);
    await p.locator('#pause [data-k="run-restart"]').click();
    await p.locator('#info [data-run-exit="restart"]').click();
    assert.deepEqual(await p.evaluate(() => [G.phase, G.paused, G.run.char, G.run.map, G.run.danger, G.run.wave, G.run.cash === 432]),
      ['fight', false, 'giong', 'court', 2, 0, false]);
    const wins = await p.evaluate(() => META.st.wins || 0);
    await p.locator('#pauseBtn').click();
    await p.locator('#pause [data-k="run-end"]').click();
    await p.locator('#info [data-run-exit="end"]').click();
    await p.reload();
    assert.equal(await p.locator('#start [data-act="continue"]').count(), 0);
    assert.deepEqual(await p.evaluate(() => [RUN.run, META.st.wins || 0]), [null, wins]);
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
})().catch(e => { console.error(e); process.exitCode = 1; });
