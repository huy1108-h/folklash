const assert = require('node:assert/strict');
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  try {
    const p = await browser.newPage();
    const errors = [];
    p.on('pageerror', e => errors.push(e.message));
    await p.goto(process.env.GAME_URL);
    const checks = await p.evaluate(() => {
      const first = LUCKY_FIRST, saturday = first + LUCKY_WEEK;
      const goodDate = [luckyWeek(saturday - 1), luckyWeek(saturday), luckyHead(luckyWeek(saturday))].join() === '0,1,1';
      newRun('giong', 'drum', 0);
      const r = G.run, copy = goodRun(RUN.run);
      endWave();
      const saved = copy?.luckyId === r.luckyId && luckyWallet().points === 1;
      luckyCredit(copy);
      const deduped = luckyWallet().points === 1;
      r.wave = LAST;
      startFight();
      killFoe(W.foes.find(e => e.f.boss));
      const boss = W.won && luckyWallet().points === 4;
      delete META.st.luckyRuns;
      const play = (id, when, winner, extra = {}) => {
        const run = { luckyId: id, ...extra };
        for (let wave = 0; wave < LAST; wave++) { run.wave = wave; luckyCredit(run, false, when); }
        if (winner) { run.wave = LAST; luckyCredit(run, true, when); }
      };
      play('1-1', first, true);
      const firstWin = [luckyWallet(0).tickets, luckyWallet(0).points].join() === '1,1';
      play('1-2', first, true);
      play('1-3', first, true);
      const cap = [luckyWallet(0).tickets, luckyWallet(0).points].join() === '2,9';
      play('1-4', first, true, { gym: 1 });
      play('1-5', first, true, { daily: '2026-12-26' });
      play('1-6', first, true, { endless: true });
      const onlyStandard = Object.keys(META.st.luckyRuns).length === 3;
      luckyCredit({ luckyId: '2-1', wave: 0 }, false, saturday);
      const carry = [luckyWallet(1).tickets, luckyWallet(1).weekly, luckyWallet(1).points].join() === '3,1,0';
      for (let week = 2; week <= 8; week++) for (let j = 0; j < 2; j++) play(`${week + 2}-${j}`, first + week * LUCKY_WEEK, true);
      store.set({ meta: META });
      openStart();
      return { goodDate, saved, deduped, boss, firstWin, cap, onlyStandard, carry };
    });
    assert.deepEqual(Object.values(checks), Array(8).fill(true), JSON.stringify(checks));

    await p.evaluate(() => {
      Date.now = () => LUCKY_FIRST + 8 * LUCKY_WEEK;
      luckyCredit({ luckyId: '18-1', wave: LAST }, true);
      const week = luckyWeek();
      for (let j = 0; j < 7; j++) luckyRoll(week, .35);
    });
    await p.locator('#start [data-info="lucky"]').click();
    assert.equal(await p.getByRole('tab', { name: 'Lucky Draw', exact: true }).getAttribute('aria-selected'), 'true');
    await p.keyboard.press('Escape');
    assert.equal(await p.locator('#start [data-info="lucky"]').evaluate(el => document.activeElement === el), true);
    await p.locator('[data-info="market"]').click();
    await p.getByRole('tab', { name: 'Lucky Draw', exact: true }).click();
    assert.match(await p.locator('.lucky-pity').innerText(), /guaranteed/);
    for (const [width, height] of [[1280,720],[390,844],[360,640],[844,390],[850,700]]) {
      await p.setViewportSize({ width, height });
      await p.keyboard.press('Escape');
      const shortcut = p.locator('#start [data-info="lucky"]');
      assert.equal(await shortcut.evaluate(el => {
        const r = el.getBoundingClientRect(), hit = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
        return r.width >= 44 && r.height >= 44 && r.bottom <= innerHeight && el.contains(hit);
      }), true, `Lucky Draw shortcut at ${width}x${height}`);
      if (process.env.PICS) await p.screenshot({ path: `lucky-home-${width}.png` });
      await shortcut.click();
      assert.equal(await p.locator('#info .card').evaluate(card => card.scrollWidth <= card.clientWidth + 1), true);
      if (process.env.PICS) await p.screenshot({ path: `lucky-draw-${width}.png` });
    }
    await p.evaluate(() => {
      const draw = document.querySelector('[data-lucky-roll]');
      draw.click();
      draw.click();
    });
    await p.locator('.lucky-opening').waitFor();
    assert.deepEqual(await p.evaluate(() => [Object.keys(META.st.luckyPulls).length, luckyOwn(2)]), [8, true]);
    if (process.env.PICS) await p.screenshot({ path: 'lucky-draw-opening.png', animations: 'allow' });
    await p.getByRole('button', { name: 'Skip', exact: true }).click();
    await p.locator('.lucky-result').waitFor();
    assert.match(await p.locator('.lucky-result').innerText(), /Cherry Seal.*Unlocked/s);
    if (process.env.PICS) await p.screenshot({ path: 'lucky-draw-featured.png' });
    assert.deepEqual(await p.evaluate(() => [luckyWallet().streak, luckyWallet().marks, luckyOwn(2)]), [0, 6, true]);
    await p.evaluate(() => {
      window.luckyRandom = Math.random;
      Math.random = () => .01;
      document.querySelector('[data-lucky-roll]').click();
    });
    await p.locator('.lucky-opening').waitFor();
    await p.evaluate(() => { Math.random = window.luckyRandom; });
    await p.keyboard.press('Escape');
    await p.locator('#start [data-info="lucky"]').click();
    assert.match(await p.locator('.lucky-result').innerText(), /Cherry Seal.*Duplicate/s);
    assert.deepEqual(await p.evaluate(() => [Object.keys(META.st.luckyPulls).length, luckyWallet().marks]), [9, 7]);
    await p.evaluate(() => {
      Math.random = () => .01;
      document.querySelector('[data-lucky-roll]').click();
    });
    await p.locator('.lucky-opening').waitFor();
    await p.evaluate(() => { Math.random = window.luckyRandom; });
    await p.locator('.lucky-result').waitFor();
    assert.equal(await p.locator('.lucky-reveal.dupe.lucky-flourish').count(), 1);
    await p.evaluate(() => {
      window.luckyTestTime = LUCKY_FIRST + 9 * LUCKY_WEEK;
      Date.now = () => window.luckyTestTime;
    });
    await p.getByRole('heading', { name: 'Neon Overdrive', exact: true }).waitFor();
    await p.evaluate(() => { window.luckyTestTime += LUCKY_WEEK; });
    await p.getByRole('heading', { name: 'Midnight Ledger', exact: true }).waitFor();
    await p.locator('[data-act=limitedbook]').click();
    assert.match(await p.locator('#ach h1').innerText(), /Limited\s+2\/5/);
    await p.locator('#ach [data-info="limited:2"]').click();
    await p.locator('[data-lucky-equip="2"]').click();
    assert.equal(await p.evaluate(() => luckyGunPic({ id: 'rubberstamp', lv: 5 })), 'neon_rubberstamp_v');
    await p.locator('[data-act=backlimited]').click();
    await p.locator('#ach [data-info="limited:0"]').click();
    await p.locator('[data-lucky-trade="0"]').click();
    await p.locator('[data-lucky-equip="0"]').waitFor();
    assert.equal(await p.evaluate(() => luckyWallet().marks), 5);
    await p.reload();
    assert.deepEqual(await p.evaluate(() => [luckyOwn(0), luckyOwn(2), luckyOwn(3), luckyActive(2)]), [true, true, true, true]);
    const log = await p.evaluate(() => {
      const remote = JSON.parse(JSON.stringify(META));
      const pulls = Object.keys(remote.st.luckyPulls);
      mergeMeta(remote);
      const same = Object.keys(META.st.luckyPulls).length;
      remote.st.luckyPulls['9999999999999-test'] = { item: 3, featured: 0, duplicate: 1 };
      mergeMeta(remote);
      return [pulls.length, same, Object.keys(META.st.luckyPulls).length, luckyWallet().marks];
    });
    assert.deepEqual(log, [10, 10, 11, 6]);
    await p.emulateMedia({ reducedMotion: 'reduce' });
    await p.reload();
    await p.evaluate(() => {
      Date.now = () => LUCKY_FIRST + 8 * LUCKY_WEEK;
      openInfo('lucky');
      document.querySelector('[data-lucky-roll]').click();
    });
    await p.locator('.lucky-result').waitFor();
    assert.equal(await p.locator('.lucky-opening').count(), 0);
    assert.equal(await p.evaluate(() => Object.keys(META.st.luckyPulls).length), 11);
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
})().catch(e => { console.error(e); process.exitCode = 1; });
