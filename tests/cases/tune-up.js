const assert = require('node:assert/strict');
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  try {
    const p = await browser.newPage();
    const errors = [];
    p.on('pageerror', e => errors.push(e.message));
    await p.goto(process.env.GAME_URL);
    const results = await p.evaluate(() => {
      G.manual = G.mute = true;
      const ids = ['runmill', 'backpay', 'rubberstamp'];
      const arena = (id, lv = 1) => {
        newRun('giong', 'drum', 0);
        G.run.weapons = [{ id, lv }];
        G.run.omens = {};
        startFight();
        W.p.x = W.p.y = 0;
        W.foes = [];
        W.s.crit = 0;
      };
      const foe = (x, y = 0) => {
        spawnFoe('cuongthi', x, y);
        const e = W.foes.at(-1);
        e.hp = e.hp0 = 1000;
        return e;
      };
      const fire = () => { W.guns[0].t = 0; stepGun(W.guns[0], 0, W.p); };
      arena('runmill');
      const [x, y] = gunPos(W.guns[0], W.p), a = foe(x + 100, y), b = foe(x + 190, y);
      fire();
      const still = a.hp < a.hp0 && b.hp === b.hp0;
      W.p.trot = .51;
      fire();
      const moving = b.hp < b.hp0;

      arena('backpay', 3);
      const front = foe(105), back = foe(-130), other = foe(-160, 60), sameSide = foe(140, 50);
      fire();
      const flank = [front, back, other].every(e => e.hp < e.hp0) && sameSide.hp === sameSide.hp0;

      arena('rubberstamp', 3);
      const tag = foe(110), nearby = foe(162, 50);
      fire();
      const stamp = tag.rubberUntil > W.time && nearby.hp === nearby.hp0;
      const frozen = goodRun(JSON.parse(JSON.stringify({ ...G.run, fight: freezeFight() }))).fight;
      startFight();
      thawFight(frozen);
      const restored = W.foes[0].rubberUntil > W.time;
      fire();
      const burst = !W.foes[0].rubberUntil && W.foes[1].hp < W.foes[1].hp0;
      draw();

      const run = G.run;
      const finalArt = ids.every(id => gunPic({ id, lv: 5 }) === id + '_v' && iconURL(id + '_v', 100) !== iconURL(id, 100));
      const levelRules = !goodGunLv({ id: 'katana', lv: 5 }) && !goodGunLv({ id: 'runmill', lv: 6 });
      arena('backpay', 5);
      foe(105);
      const rear = [foe(-110), foe(-130, -30), foe(-150, 40)];
      fire();
      const triple = rear.every(e => e.hp < e.hp0);
      arena('runmill', 5);
      const [vx, vy] = gunPos(W.guns[0], W.p);
      const first = foe(vx + 100, vy), wide = foe(vx + 250, vy + 28);
      W.p.trot = .26;
      fire();
      const overdrive = first.hp < first.hp0 && wide.hp < wide.hp0;
      arena('rubberstamp', 5);
      const seal = foe(105), far = foe(105, 115);
      fire();
      const longMark = seal.rubberUntil - W.time === 4;
      fire();
      const bigBurst = far.hp < far.hp0;
      G.run = run;
      run.wave = 2;
      run.cash = 1000;
      run.weapons = [{ id: 'runmill', lv: 2, st: 'hot' }, { id: 'runmill', lv: 2 },
        { id: 'backpay', lv: 2 }, { id: 'katana', lv: 2, tp: { id: 'rubberstamp', lv: 2 } }];
      run.black = { i: 0, lv: 4, n: 0, gold: 0, mask: 0, hand: [], beat: 0, t: 0, bank: 0 };
      rollOffers(run);
      openShop();
      const [gun, copy, side, donor] = run.weapons;
      const blocked = !grows(gun, copy) && !wildFits(gun, donor) && !wildFits(donor, side)
        && !partners(gun).length && !fusionOf(gun.id, side.id);
      blackAbsorb(0);
      const absorb = !run.black.fed && !blackFusion(run.black).includes('Run of the Mill') && blackFusion(run.black).includes('Katana');
      const art = ids.every(id => BASE_GUNS.includes(id) && iconURL(id, 100).length > 500);
      G.manual = false;
      return { still, moving, flank, stamp, restored, burst, blocked, absorb, art, finalArt, levelRules, triple, overdrive, longMark, bigBurst };
    });
    assert.deepEqual(Object.values(results), Array(15).fill(true), JSON.stringify(results));
    await p.evaluate(() => openInfo('g:0'));
    assert.equal(await p.locator('#info [data-merge], #info [data-fuse], #info [data-info^="blind:"]').count(), 0);
    await p.locator('#info [data-tune="0"]').click();
    assert.deepEqual(await p.evaluate(() => [G.run.cash, G.run.weapons[0].lv, G.run.weapons[0].st]), [960, 3, 'hot']);
    await p.locator('#info [data-tune="0"]').click();
    assert.equal(await p.locator('#info [data-tune="0"]').textContent(), 'Tune Up V 165');
    for (const [width, height] of [[1280,720],[390,844],[360,640],[844,390],[850,700]]) {
      await p.setViewportSize({ width, height });
      assert.equal(await p.locator('#info [data-tune]').evaluate(b => b.scrollWidth <= b.clientWidth + 1), true);
      if (process.env.PICS) {
        await p.waitForTimeout(120);
        await p.screenshot({ path: `tune-up-${width}.png` });
      }
    }
    const lowFunds = await p.evaluate(() => {
      const r = G.run, cash = r.cash;
      r.cash = 164;
      const blocked = !tuneGun(r, r.weapons[0]) && r.cash === 164 && r.weapons[0].lv === 4;
      r.cash = cash;
      return blocked;
    });
    assert.equal(lowFunds, true);
    await p.locator('#info [data-tune="0"]').click();
    assert.equal(await p.locator('#info [data-tune="0"]').count(), 0);
    await p.evaluate(() => openInfo('g:3'));
    await p.locator('#info [data-tune="3t"]').click();
    await p.locator('#info [data-tune="3t"]').click();
    await p.locator('#info [data-tune="3t"]').click();
    assert.deepEqual(await p.evaluate(() => [G.run.cash, G.run.weapons[0].lv, G.run.weapons[3].tp.lv]), [460, 5, 5]);
    await p.reload();
    await p.locator('#start [data-act="continue"]').click();
    assert.deepEqual(await p.evaluate(() => G.run.weapons.map(w => [w.id, w.lv])), [['runmill', 5], ['runmill', 2], ['backpay', 2], ['katana', 2]]);
    assert.equal(await p.evaluate(() => G.run.weapons[3].tp.lv), 5);

    await p.evaluate(() => { page = 'top'; openBook(); });
    await p.locator('#ach [data-page=gun]').click();
    for (const id of ['runmill', 'backpay', 'rubberstamp']) assert.equal(await p.locator(`#ach [data-info="w:${id}"]`).count(), 1);
    assert.equal(await p.locator('#ach [data-info="w:runmill"] .tune-v').count(), 1);
    await p.locator('#ach [data-info="w:rubberstamp"]').click();
    assert.match(await p.locator('#info .tune-preview').innerText(), /Seal of Approval/);
    await p.locator('#info [data-gym="rubberstamp"]').click();
    await p.locator('#pauseBtn').click();
    await p.locator('#pause [data-glv="5"]').click();
    await p.locator('#pause [data-gadd="katana"]').click();
    await p.locator('#pause [data-act="resume"]').click();
    assert.deepEqual(await p.evaluate(() => G.run.weapons.map(w => w.lv)), [5, 4]);
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
})().catch(e => { console.error(e); process.exitCode = 1; });
