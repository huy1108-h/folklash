const assert = require('node:assert/strict');
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(process.env.GAME_URL);
    const market = page.getByRole('button', { name: 'Market', exact: true });
    const bountyTab = page.getByRole('tab', { name: /Bounty Office/ });
    const bazTab = page.getByRole('tab', { name: /Black Bazaar/ });
    const buy = id => page.locator(`#info [data-bounty-buy="${id}"]`);
    assert.equal(await page.locator('#start .blackSlot').count(), 0);
    await market.click();
    await bazTab.waitFor();
    await bountyTab.click();
    assert.equal(await bountyTab.getAttribute('aria-selected'), 'true');
    assert.equal(await buy('foam').isDisabled(), true);
    await page.locator('#info [data-act=close]').click();
    await market.click();
    assert.equal(await bountyTab.getAttribute('aria-selected'), 'true');
    await page.evaluate(() => {
      META.st.earned = 2000;
      META.st.nemw = 7;
      openInfo('bounty');
    });
    assert.equal(await buy('foam').isDisabled(), true);
    const originalCoins = await page.evaluate(() => coins());
    await page.evaluate(() => { tally('bountyTokens', 12); openInfo('bounty'); });
    for (const key of ['slips', 'frame', 'foam', 'foam', 'print']) await buy(key).click();
    assert.equal(await buy('slips').isDisabled(), true);
    await page.evaluate(() => nemBuy('slips'));
    assert.deepEqual(await page.evaluate(() => [nemTokens(), nemStock('foam'), nemStock('print'), coins()]), [0, 2, 1, originalCoins]);
    if (process.env.PICS) {
      for (const [width, height] of [[1280,720],[390,844],[360,640],[844,390],[850,700]]) {
        await page.setViewportSize({ width, height });
        await page.waitForTimeout(160);
        await page.screenshot({ path: `bounty-office-${width}.png` });
        assert.equal(await page.locator('.bountyOffice').evaluate(e => e.scrollWidth <= e.clientWidth), true);
      }
    }
    await page.reload();
    assert.deepEqual(await page.evaluate(() => [nemBought('frame'), nemBought('slips'), nemStock('foam'), nemStock('print')]), [1, 1, 2, 1]);

    await page.evaluate(() => {
      window.rematch = (id = 'aaa', wear = 'ben') => {
        const q = { id, t: Date.now(), k: 'cuongthi', n: 0, rk: 1, up: 1, dn: 0, map: 'drum', w: 4, wear, st: 0 };
        META.nem = joinNem({ L: [q] }); nemSave(); newRun('samurai', 'drum', 0);
        const r = G.run;
        r.wave = r.nem.at;
        r.omens = { [r.nem.at]: 'nem' };
        rollOffers(r); toShop();
      };
      rematch();
    });
    const tool = id => page.locator(`#talent [name=bountyTool][value="${id}"]`);
    await tool('foam').check();
    await page.locator('[data-nem="0"]').click();
    assert.equal(await page.evaluate(() => nemStock('foam')), 2);
    await page.evaluate(() => rematch('aab', ''));
    assert.equal(await tool('print').count(), 0);
    await page.evaluate(() => rematch('aac'));
    await tool('foam').check();
    for (const [width, height] of [[390,844],[844,390]]) {
      await page.setViewportSize({ width, height });
      const actionsFit = await page.locator('[data-nem]').evaluateAll(buttons =>
        buttons.every(btn => btn.getBoundingClientRect().bottom <= innerHeight));
      assert.equal(actionsFit, true);
      if (process.env.PICS) await page.screenshot({ path: `bounty-rematch-${width}.png` });
    }
    await page.locator('[data-nem="1"]').click();
    assert.deepEqual(await page.evaluate(() => [G.run.nem.tool, nemStock('foam'), nemStock('print')]), ['foam', 1, 1]);
    await page.reload();
    await page.locator('#start [data-act=continue]').click();
    assert.deepEqual(await page.evaluate(() => [G.run.nem.tool, nemStock('foam')]), ['foam', 1]);
    const foam = await page.evaluate(() => {
      G.manual = true;
      const q = nemOf(G.run);
      startFight();
      spawnFoe(q.k, 130, 0);
      const f = W.foes.at(-1), initial = f.hp0 * NEM_HP / f.f.hp * JOBT[q.rk].hp;
      nemJoin(f, q);
      const hp = f.hp0;
      const run = goodRun(JSON.parse(JSON.stringify({ ...G.run, fight: freezeFight() })));
      startFight(); thawFight(run.fight);
      const restored = W.foes.find(e => e.nem);
      const tokens = nemTokens();
      const normal = coins();
      const particles = W.fx.length;
      killFoe(restored);
      const paper = W.fx.slice(particles).some(e => e.k === 'bit' && e.sh === 'page');
      nemFall(restored);
      G.manual = false;
      return [Math.round(hp / initial * 100), Math.abs(restored.hp0 - hp) < .001, restored.nem.tool, nemTokens() - tokens, coins() - normal, paper];
    });
    assert.deepEqual(foam, [85, true, 'foam', 2, 0, true]);
    await page.evaluate(() => {
      openBook(); page = 'nem'; drawBook();
    });
    assert.equal(await page.locator('#ach .pola.bountyFrame').count(), 1);

    // Mở ván mới sau khi tải lại để thử dụng cụ còn lại.
    await page.evaluate(() => {
      META.nem = joinNem({ L: [{ id: 'aad', t: Date.now(), k: 'cuongthi', n: 0, rk: 1, up: 1, dn: 0, map: 'drum', w: 4, wear: 'ben', st: 0 }] });
      newRun('samurai', 'drum', 0);
      G.run.wave = G.run.nem.at; G.run.omens = { [G.run.nem.at]: 'nem' };
      rollOffers(G.run); toShop();
    });
    await tool('print').check();
    await page.locator('[data-nem="1"]').click();
    const print = await page.evaluate(() => {
      G.manual = true;
      startFight();
      const q = nemOf(G.run);
      spawnFoe(q.k, 130, 0);
      const e = W.foes.at(-1);
      nemJoin(e, q);
      const clear = nemGuard(e, 10, { w: 'katana' });
      delete e.nem.tool;
      return [nemStock('print'), clear, nemGuard(e, 10, { w: 'katana' })];
    });
    assert.deepEqual(print, [0, 1, 0.45]);
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
