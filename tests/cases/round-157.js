// Đợt 157 (Tools of the Trade): 4 vũ khí gốc, 2 món hợp thể, 2 bộ giáp mới (Mirror Mail & Clockwork Coat) và lưu giữa trận
const assert = require('node:assert/strict');
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
    const errors = [];
    page.on('pageerror', e => errors.push(e.stack || e.message));
    await page.goto(process.env.GAME_URL);
    await page.waitForTimeout(300);

    const res = await page.evaluate(() => {
      G.manual = true; G.mute = true;
      const guns = ['cymbal', 'pfan', 'spindle', 'lamp', 'clashfan', 'smokemir'];
      const icons = guns.every(k => ART[k] && iconURL(k, 100).length > 500);
      const recipes = [fusionOf('cymbal', 'pfan'), fusionOf('spindle', 'lamp')];
      const gearIcons = ['mirror', 'clock'].every(s => GEAR_SLOTS.every(k => iconURL(`${s}_${k}`, 100).length > 400));

      // 1. Cymbal Crash: kẹp quái và gây choáng
      newRun('giong', 'drum', 0); G.run.weapons = [{ id: 'cymbal', lv: 3 }]; startFight(); W.t = 60; W.spawnT = 1e9; W.foes = []; W.p.x = W.p.y = 0;
      spawnFoe('cuongthi', 90, 0); const e1 = W.foes[0]; e1.hp = e1.hp0 = 9999; e1.spd = 0;
      W.guns[0].t = 0; for (let i = 0; i < 40; i++) { step(1 / 60); draw(); }
      const cymbalOk = e1.hp < 9999 && (e1.ice > 0 || e1.stunCd > 0);

      // 2. Paper Fan: phản đạn địch thành đạn của mình
      newRun('giong', 'drum', 0); G.run.weapons = [{ id: 'pfan', lv: 3 }]; startFight(); W.t = 60; W.spawnT = 1e9; W.foes = []; W.p.x = W.p.y = 0;
      spawnFoe('cuongthi', 120, 0); W.foes[0].hp = W.foes[0].hp0 = 9999;
      W.bad.push({ id: 'hoama', x: 75, y: 0, vx: -100, vy: 0, dmg: 10, r: 10, t: 3 });
      W.guns[0].t = 0; step(1 / 60);
      const fanReflected = W.bad.length === 0 && W.shots.length >= 2;

      // 3. Spindle + Smoke & Mirrors: kéo sợi chỉ, chạy qua sợi chỉ là cắt nổ, lưu giữa trận giữ sợi chỉ
      newRun('giong', 'drum', 0); G.run.weapons = [{ id: 'spindle', lv: 3 }, { id: 'smokemir', lv: 3 }]; startFight(); W.t = 60; W.spawnT = 1e9; W.foes = []; W.p.x = 0; W.p.y = 0;
      spawnFoe('cuongthi', 140, 0); const e3 = W.foes[0]; e3.hp = e3.hp0 = 9999; e3.spd = 0;
      W.guns[0].t = 0; W.guns[1].t = 0; step(1 / 60);
      const linesUp = W.trade?.lines?.length === 2;
      const saved = goodRun(JSON.parse(JSON.stringify({ ...G.run, fight: freezeFight() })));
      const savedLines = saved?.fight?.trade?.lines?.length === 2;
      startFight(); thawFight(saved.fight);
      W.trade.lines.forEach(L => { L.arm = 0; });
      const hpBeforeSnap = W.foes[0].hp;
      W.p.x = 70; W.p.y = 0; step(1 / 60); draw();
      const snapped = W.trade.lines.length === 0 && W.foes[0].hp < hpBeforeSnap;

      // 4. Oil Lamp: hút quái rồi nổ cháy
      newRun('giong', 'drum', 0); G.run.weapons = [{ id: 'lamp', lv: 3 }]; startFight(); W.t = 60; W.spawnT = 1e9; W.foes = []; W.p.x = W.p.y = 0;
      spawnFoe('cuongthi', 130, 0); const e4 = W.foes[0]; e4.hp = e4.hp0 = 9999; e4.spd = 0;
      W.guns[0].t = 0; step(1 / 60); W.guns[0].t = 99;
      const cloudUp = W.trade?.clouds?.length === 1;
      for (let i = 0; i < 95; i++) { step(1 / 60); if (i % 15 === 0) draw(); }
      const lampBurn = W.trade.clouds.length === 0 && e4.hp < 9999 && e4.burn > 0;

      // 5. Mirror Mail: đứng yên bật khiên gương, phản đạn và chặn 1 đòn
      newRun('giong', 'drum', 0); G.run.gear = { hat: 'mirror', top: 'mirror', boot: 'mirror' }; G.run.gearR = { hat: 2, top: 2, boot: 2 };
      startFight(); W.t = 60; W.spawnT = 1e9; W.foes = []; W.p.x = W.p.y = 0; W.p.inv = 0;
      for (let i = 0; i < 45; i++) step(1 / 60);
      const mirrorUp = W.gearOn === 1;
      W.bad.push({ id: 'hoama', x: 50, y: 0, vx: -100, vy: 0, dmg: 10, r: 10, t: 3 });
      step(1 / 60); draw();
      const mirrorReflected = W.bad.length === 0 && W.shots.length >= 1;
      const hpM = W.p.hp; hurtMe(15, 'cuongthi');
      const mirrorBlocked = W.p.hp === hpM && W.gearOn === 0 && W.gearT > 4;

      // 6. Clockwork Coat: chạy lên dây cót -> Overdrive tăng tốc đánh
      newRun('giong', 'drum', 0); G.run.gear = { hat: 'clock', top: 'clock', boot: 'clock' };
      startFight(); W.t = 60; W.spawnT = 1e9; W.foes = []; W.p.x = W.p.y = 0;
      input.x = 1; input.y = 0;
      for (let i = 0; i < 230; i++) { step(1 / 60); if (W.gearOn > 0) break; }
      input.x = 0; draw();
      const clockOverdrive = W.gearOn > 2 && bearAs() >= .45;

      // 7. Bản lưu hỏng trade bị dọn sạch
      const bad = goodRun({ ...G.run, fight: { ...freezeFight(), trade: { lines: [{ x0: 'x' }], clouds: [], claps: [] } } });
      return { icons, recipes, gearIcons, cymbalOk, fanReflected, linesUp, savedLines, snapped, cloudUp, lampBurn, mirrorUp, mirrorReflected, mirrorBlocked, clockOverdrive, cleanBad: !bad.fight.trade };
    });

    assert.deepEqual(res, {
      icons: true,
      recipes: ['clashfan', 'smokemir'],
      gearIcons: true,
      cymbalOk: true,
      fanReflected: true,
      linesUp: true,
      savedLines: true,
      snapped: true,
      cloudUp: true,
      lampBurn: true,
      mirrorUp: true,
      mirrorReflected: true,
      mirrorBlocked: true,
      clockOverdrive: true,
      cleanBad: true,
    });
    assert.deepEqual(errors, []);
    console.log('ok round-157');
  } finally {
    await browser.close();
  }
})();
