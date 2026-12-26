const assert = require('node:assert/strict');
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  try {
    const p = await browser.newPage({ timezoneId: 'Asia/Ho_Chi_Minh' });
    const errors = [];
    p.on('pageerror', e => errors.push(e.message));
    await p.clock.setFixedTime(new Date('2026-12-27T12:00:00Z'));
    await p.goto(process.env.GAME_URL);
    await p.locator('[data-act=ach]').click();
    assert.equal(await p.locator('.questGrid').count(), 0);
    await p.locator('#ach .back').click();
    await p.locator('[data-act=quests]').click();
    assert.deepEqual(await p.locator('.questGroup').evaluateAll(L => L.map(e => e.querySelectorAll('.ach').length)), [4, 4, 4]);
    const previous = await p.evaluate(() => [0, 1, 2].map(questOf).map(q => q.s));
    await p.locator('#ach .back').click();

    const rules = await p.evaluate(() => {
      const at = (d, h, min) => +new Date(2026, 11, d, h, min);
      const a = questCalendar(at(26, 23, 59)).periods;
      const b = questCalendar(at(27, 23, 59)).periods;
      const c = questCalendar(at(28, 0, 0)).periods;
      const before = coins();
      newRun('giong', 'drum', 0);
      G.paused = true;
      const [daily, weekly] = b;
      const goal = daily.goals.find(q => q.k === weekly.goals[0].k) || daily.goals[0];
      datedQuestTick(goal.k, goal.need - 1, at(27, 23, 59));
      const unpaid = coins();
      G.run.gym = 1;
      tally(goal.k);
      const practice = coins();
      delete G.run.gym;
      tally(goal.k);
      const paid = coins(), from = META.st.qtime[daily.id];
      datedQuestTick(goal.k, 1, at(27, 23, 59));
      const duplicate = coins();
      const dailyWillReset = !META.st.qtime[c[0].id];
      const weeklyWillReset = !META.st.qtime[c[1].id];
      const reached = c[1].goals[0];
      datedQuestTick(reached.k, reached.need, at(28, 0, 0));
      const snapshot = JSON.parse(JSON.stringify(META));
      mergeMeta(snapshot); mergeMeta(snapshot);
      const merged = coins();
      setRun(G.run);
      return {
        dailyChanges: a[0].id !== b[0].id && b[0].id !== c[0].id,
        weeklyChanges: a[1].id === b[1].id && b[1].id !== c[1].id,
        dailyWillReset, weeklyWillReset, copiedDay: !!from,
        unpaid: unpaid - before, practice: practice - before, paid: paid - before,
        duplicate: duplicate - paid, merged: merged - duplicate, expectedDay: goal.coin,
        expectedWeek: reached.coin + (c[0].goals.find(q => q.k === reached.k)?.coin || 0), saved: coins(),
      };
    });
    assert.equal(rules.dailyChanges && rules.weeklyChanges && rules.dailyWillReset && rules.weeklyWillReset && rules.copiedDay, true);
    assert.equal(rules.unpaid, 0);
    assert.equal(rules.practice, 0);
    assert.equal(rules.paid, rules.expectedDay);
    assert.equal(rules.duplicate, 0);
    assert.equal(rules.merged, rules.expectedWeek);

    await p.reload();
    assert.equal(await p.evaluate(() => coins()), rules.saved);
    await p.locator('[data-act=quests]').click();
    assert.deepEqual(await p.evaluate(() => [0, 1, 2].map(questOf).map(q => q.s)), previous);
    assert.equal(await p.locator('.questGroup').first().locator('.questDone').count(), 1);
    assert.deepEqual(await p.locator('.questCurrency').allTextContents(), ['Cryptid Coin', 'Black Pearl', 'Bounty Token']);
    const rewards = await p.evaluate(() => {
      const at = +new Date(2026, 11, 27, 12), [d, w] = questCalendar(at).periods;
      const wallets = () => [cryBank(), pearls(), nemTokens()];
      const base = wallets();
      const win = danger => {
        newRun('giong', 'drum', danger);
        G.run.wave = LAST;
        badgeWin(G.run);
      };
      G.manual = true;
      win(2);
      const low = META.st.qtime?.[w.id]?.[3] || 0;
      win(3);
      const once = META.st.qtime[w.id][3];
      win(4);
      crySnap(cryCome('ness'));
      crySnap(cryCome('ness'));
      for (let i = 0; i < 7; i++) wantFall({ want: 1, x: 80, y: 0 });
      const paid = wallets().map((n, i) => n - base[i]);
      const snapshot = JSON.parse(JSON.stringify(META));
      mergeMeta(snapshot);
      const same = wallets().map((n, i) => n - base[i]);
      const next = questCalendar(+new Date(2026, 11, 28, 0)).periods;
      const rollover = next.every((q, i) => !META.st.qtime?.[q.id]?.[i ? 'pearl' : 'cryptid']);
      const receipts = [META.st.qtime[d.id].cryptid, META.st.qtime[w.id].pearl];
      G.manual = false;
      saveMeta();
      return { low, once, paid, same, rollover, receipts, ongoing: bountyQuestOf().v, saved: wallets() };
    });
    assert.deepEqual(rewards.paid, [3, 1, 2]);
    assert.deepEqual(rewards.same, rewards.paid);
    assert.deepEqual(rewards.receipts, [1, 1]);
    assert.equal(rewards.low, 0);
    assert.equal(rewards.once, 1);
    assert.equal(rewards.ongoing, 1);
    assert.equal(rewards.rollover, true);
    await p.reload();
    assert.deepEqual(await p.evaluate(() => [cryBank(), pearls(), nemTokens()]), rewards.saved);
    await p.locator('[data-act=quests]').click();
    assert.equal(await p.locator('.questDone .questCurrency').count(), 2);
    for (const [width, height] of [[1280,720], [390,844], [360,640], [844,390], [850,700]]) {
      await p.setViewportSize({ width, height });
      assert.equal(await p.locator('#ach').evaluate(e => e.scrollWidth <= e.clientWidth), true);
      if (process.env.PICS) {
        await p.waitForTimeout(120);
        await p.screenshot({ path: `quest-board-${width}.png` });
      }
    }
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
})().catch(e => { console.error(e); process.exitCode = 1; });
