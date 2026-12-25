const assert = require('node:assert/strict');
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(process.env.GAME_URL);
    const info = key => page.locator(`#ach [data-info="bk:${key}"]`);
    const open = async tab => {
      await page.evaluate(() => { closeInfo(); openBook(); });
      await page.locator(`#ach [data-page=${tab}]`).click();
    };
    const details = async key => {
      await info(key).click();
      const body = await page.locator('#info .card').innerText();
      await page.locator('#info [data-act=close]').click();
      return body;
    };
    const count = prefix => page.locator(`#ach [data-info^="bk:${prefix}:"]`).count();

    await open('mix');
    assert.equal(await count('wild'), 4);
    assert.equal(await count('mutation'), 6);
    assert.equal(await count('fusion'), 5);
    assert.match(await details('blind'), /four echoes/);
    assert.match(await details('wild:0'), /Discover this recipe/);
    assert.doesNotMatch(await page.locator('#ach').innerHTML(), /Black Hole-in-One|wild_0/);
    for (let i = 0; i < 5; i++) assert.match(await details('fusion:' + i), /every third attack/);

    await page.evaluate(() => {
      newRun('giong', 'drum', 3);
      const run = G.run;
      rollOffers(run);
      openShop();
      for (const [a, b] of WILD_SECRET) {
        run.weapons = [{ id: a, lv: 1 }, { id: b, lv: 1 }];
        if (!blindFuse(0, 1)) throw Error('Blind Date recipe failed');
      }
      flag('bazaar', 0);
      META.st.awaken0 = 3;
      saveMeta();
    });
    await page.reload();
    await open('mix');
    assert.equal(await page.locator('#ach [data-info^="bk:wild:"].dark').count(), 0);
    assert.match(await details('wild:0'), /Black Hole-in-One/);
    assert.match(await details('wild:3'), /404: Weapon Not Found/);
    assert.match(await details('mutation:abomination'), /three different mutations/);

    await open('gun');
    assert.equal(await count('forbid'), 8);
    assert.equal(await count('temper'), 8);
    assert.equal(await count('pair'), 4);
    assert.equal(await info('forbid:0').locator('[alt="Gilded unlocked"]').count(), 1);
    assert.match(await details('forbid:0'), /3\/3 awakenings to IV/);
    assert.match(await details('forbid:1'), /18 Black Pearls/);
    assert.match(await details('spirit'), /Stranger.*Acquaintance.*Besties.*Soulbound/s);
    assert.match(await details('pair:5,6'), /Oscar or Nothing/);

    await page.evaluate(() => {
      delete META.st.wildRecipes;
      newRun('giong', 'drum', 3);
      G.run.weapons = [{ id: 'katana', lv: 1, tp: { id: 'ink', lv: 1, chain: ['voodoo'] } }];
      setRun(G.run);
      saveMeta();
    });
    await page.reload();
    await open('mix');
    assert.match(await details('wild:1'), /Terms and Conditions/);
    assert.match(await details('wild:0'), /Discover this recipe/);
    await page.evaluate(() => {
      flag('wildRecipes', 0);
      openBook();
    });
    if (process.env.PICS) {
      for (const [width, height] of [[1280, 720], [390, 844], [360, 640], [844, 390], [850, 700]]) {
        await page.setViewportSize({ width, height });
        await open('mix');
        await page.locator('#ach h2.bh').filter({ hasText: 'Blind Date' }).evaluate(heading => heading.scrollIntoView());
        await page.screenshot({ path: `book-recipes-${width}.png` });
        await open('gun');
        await page.locator('#ach h2.bh').filter({ hasText: 'Forbidden' }).evaluate(heading => heading.scrollIntoView());
        await page.screenshot({ path: `book-weapons-${width}.png` });
        await info('forbid:0').click();
        await page.screenshot({ path: `book-awakening-${width}.png` });
      }
    }
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
