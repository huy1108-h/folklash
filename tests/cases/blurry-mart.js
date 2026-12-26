// Blurry Mart (quầy Cryptids trong Market): tích xu kiểu B, mua kỷ vật/đồ nghề, sức mạnh từng món, lưu giữa trận và 5 cỡ khung
const assert = require('node:assert/strict');
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await page.clock.setFixedTime(new Date('2026-12-26T12:00:00Z'));
    const errors = [];
    page.on('pageerror', e => errors.push(e.stack || e.message));
    await page.goto(process.env.GAME_URL);
    await page.waitForTimeout(300);

    // Mở Market -> tab Cryptids (Blurry Mart)
    await page.getByRole('button', { name: 'Market', exact: true }).click();
    const cryTab = page.getByRole('tab', { name: 'Blurry Mart' });
    await cryTab.click();
    assert.equal(await cryTab.getAttribute('aria-selected'), 'true');
    const buy = id => page.locator(`#info [data-cry-buy="${id}"]`);
    const eq = id => page.locator(`#info [data-cry-equip="${id}"]`);
    assert.equal(await buy('bait').isDisabled(), true);

    // Cấp xu, mua đủ đồ và thử trang bị đồ nghề
    await page.evaluate(() => { tally('cryTokens', 30); openInfo('cryshop'); });
    for (const k of ['cr_photo', 'cr_foil', 'cr_lamp', 'cr_sack', 'film', 'bait', 'flash', 'print']) await buy(k).click();
    assert.equal(await buy('film').isDisabled(), true);
    assert.equal(await page.evaluate(() => [cryBank(), cryGearNow(), cryStock('bait'), cryStock('flash'), cryStock('print')]).then(JSON.stringify), JSON.stringify([3, 'bait', 1, 1, 1]));
    await eq('flash').click();
    assert.equal(await page.evaluate(() => cryGearNow()), 'flash');
    await eq('flash').click();
    assert.equal(await page.evaluate(() => cryGearNow()), '');
    await eq('bait').click();

    if (process.env.PICS) {
      for (const [width, height] of [[1280, 720], [850, 700], [390, 844], [360, 640], [844, 390]]) {
        await page.setViewportSize({ width, height });
        await page.waitForTimeout(140);
        await page.screenshot({ path: `blurry-mart-${width}.png` });
        assert.equal(await page.locator('.cryShop').evaluate(e => e.scrollWidth <= e.clientWidth), true);
      }
    }

    // Tải lại trang vẫn còn đồ và trạng thái trang bị
    await page.reload();
    assert.deepEqual(await page.evaluate(() => [cryBought('film'), cryBought('cr_photo'), cryStock('bait'), cryGearNow()]), [1, 1, 1, 'bait']);

    // Bắt được +1 xu và +1 từ nhiệm vụ ngày; qua Endless không tính lại xu đem về.
    const econ = await page.evaluate(() => {
      G.manual = true; G.mute = true;
      const b0 = cryBank();
      newRun('giong', 'drum', 0);
      const gearUsed = [G.run.cryGear, cryStock('bait'), cryGearNow()];
      G.run.wave = 1; startFight(); W.t = 60; W.spawnT = 1e9; W.foes = []; W.cryAt = 999;
      crySnap(cryCome('ness'));
      const afterCatch = [cryBank() - b0, G.run.cry.c.length];
      G.run.wave = 8; showEnd('won');
      const afterWin = [cryBank() - b0, G.run.cry.c.length, $('end').textContent.includes('Cryptid coin banked')];
      // Continue sang Endless không được cộng lại lần nữa
      continueRun();
      const afterCont = [G.run.cry.c.length, cryBank() - b0];
      return { gearUsed, afterCatch, afterWin, afterCont };
    });
    assert.deepEqual(econ, {
      gearUsed: ['bait', 0, ''],
      afterCatch: [2, 1],
      afterWin: [3, 0, true],
      afterCont: [0, 3],
    });

    // Thử 3 đồ nghề: bait (ưu tiên con chưa bắt, mở ở wave 2), flash (choáng + kéo ngọc), print (x2 xu lần đầu)
    const gears = await page.evaluate(() => {
      G.manual = true; G.mute = true;
      // Double Print + Fourth Sack
      META.st.cryc = { ness: 1, squatch: 1, chupa: 1, moth: 1, yeti: 1, jack: 1, fat: 1 };
      newRun('giong', 'drum', 0); G.run.cryGear = 'print'; G.run.items.cr_sack = 1; G.run.wave = 1;
      startFight(); W.t = 60; W.spawnT = 1e9; W.foes = []; W.drops = [];
      const b0 = cryBank();
      crySnap(cryCome('babi'));
      const p1 = [cryBank() - b0, G.run.cry.c.length, W.drops.some(d => d.id === 'timmau'), W.drops.filter(d => d.id === 'ngoc').length >= 6];
      W.cry = null;
      crySnap(cryCome('moth'));
      W.cry = null;
      crySnap(cryCome('fat'));
      const cap4 = G.run.cry.c.length; // 2 + 1 + 1 = 4 nhờ Fourth Sack!
      // Flash Bulb
      newRun('giong', 'drum', 0); G.run.cryGear = 'flash'; G.run.wave = 1;
      startFight(); W.t = 60; W.spawnT = 1e9; W.foes = []; W.drops = [{ id: 'ngoc', x: 300, y: 0, v: 1, vx: 0, vy: 0, t: 1 }];
      const q = cryCome('moth');
      spawnFoe('cuongthi', q.x + 50, q.y); W.foes[0].hp = W.foes[0].hp0 = 9999;
      crySnap(q);
      const fl = [W.foes[0].ice >= 2.4, !!W.drops[0].pull];
      // Bait ưu tiên con chưa bắt (chỉ còn babi nếu xoá babi khỏi cryc)
      delete META.st.cryc.babi;
      newRun('giong', 'drum', 0); G.run.cryGear = 'bait'; G.run.wave = 1;
      startFight(); W.t = 60; W.job = null;
      const picked = cryWho();
      return { p1, cap4, fl, picked };
    });
    assert.deepEqual(gears, { p1: [2, 2, true, true], cap4: 4, fl: [true, true], picked: 'babi' });

    // Thử 4 kỷ vật trong trận + lưu giữa trận + Gold Film trong Book
    const fx = await page.evaluate(() => {
      G.manual = true; G.mute = true;
      newRun('giong', 'drum', 0);
      G.run.items = { cr_photo: 1, cr_foil: 1, cr_lamp: 1, cr_sack: 1 };
      startFight(); W.t = 60; W.spawnT = 1e9; W.foes = []; W.guns = []; W.p.x = W.p.y = 0; W.p.inv = 0;
      // Blurry Photo làm chậm đạn địch
      const slow = cryShotSlow();
      // Foil Cap chặn đòn đầu và giật quái gần, rồi vào hồi chiêu 12s
      spawnFoe('cuongthi', 70, 0); const e = W.foes[0]; e.hp = e.hp0 = 9999; e.spd = 0;
      const hp0 = W.p.hp; hurtMe(15, 'cuongthi');
      const foil1 = [W.p.hp === hp0, e.hp < 9999, W.cryFx.foil === 12];
      delete G.run.items.cr_photo; // thử hồi chiêu của mũ riêng, không để ảnh né đòn ngẫu nhiên
      W.p.inv = 0; hurtMe(15, 'cuongthi');
      const foil2 = W.p.hp < hp0;
      // Porch Light thả đèn dụ quái rồi chớp choáng
      W.cryFx.lamp = .05; step(.1);
      const lampOn = !!W.cryFx.L && prey(e) === W.cryFx.L;
      // Lưu giữa trận khi đèn đang sáng và hồi chiêu Foil đang chạy
      const saved = goodRun(JSON.parse(JSON.stringify({ ...G.run, fight: freezeFight() })));
      const savedOk = !!saved?.fight?.cryFx?.L && saved.fight.cryFx.foil > 10;
      startFight(); thawFight(saved.fight);
      const e2 = W.foes[0], hBefore = e2.hp;
      e2.x = W.cryFx.L.x; e2.y = W.cryFx.L.y; e2.kx = e2.ky = 0; e2.ice = 4;
      for (let i = 0; i < 190; i++) step(1 / 60);
      const lampBoom = !W.cryFx.L && e2.hp < hBefore;
      // Bản lưu hỏng bị dọn sạch
      const bad = goodRun({ ...G.run, cryGear: 'nope', fight: { ...freezeFight(), cryFx: { foil: 'x', lamp: 1, L: null } } });
      const cleanBad = !bad.cryGear && !bad.fight.cryFx;
      // Gold Film khung vàng ở trang Cryptids trong Book
      META.st.cryc.ness = 1; openBook(); page = 'cry'; drawBook();
      const goldBook = $('ach').querySelectorAll('.pola.cryGold').length >= 1;
      // Deal trong shop: có thể ra kỷ vật khi đã mở, không ra trong Daily
      let dealt = 0, daily = 0;
      for (let i = 0; i < 60; i++) {
        const r = { ...G.run, wave: 3, items: {}, offers: [{ id: 'cafe', gun: false, lv: 1, price: 20 }] };
        dealCryLoot(r); if (ITEMS[r.offers[0].id]?.cry) dealt++;
      }
      const dr = { ...G.run, daily: '2026-12-25', wave: 3, items: {}, offers: [] }; rollOffers(dr);
      daily = dr.offers.filter(o => ITEMS[o.id]?.cry).length;
      return { slow, foil1, foil2, lampOn, savedOk, lampBoom, cleanBad, goldBook, dealt: dealt > 0, daily };
    });
    assert.deepEqual(fx, {
      slow: 0.72,
      foil1: [true, true, true],
      foil2: true,
      lampOn: true,
      savedOk: true,
      lampBoom: true,
      cleanBad: true,
      goldBook: true,
      dealt: true,
      daily: 0,
    });

    assert.deepEqual(errors, []);
    console.log('ok blurry-mart');
  } finally {
    await browser.close();
  }
})();
