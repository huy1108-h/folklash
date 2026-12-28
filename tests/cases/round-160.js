// Đợt 160: The Big 160 — kiểm tra chéo các hệ thống đợt 157–159 (vũ khí, giáp, Split 32, Triple 8, Mix & Match 6, Myth II 20) + Băng keo + Sticker + Blurry Mart + 5 cỡ màn hình
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(), errs = [], bad = [];
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  p.on('pageerror', e => errs.push(e.stack.slice(0, 300)));
  await p.goto(process.env.GAME_URL); await p.waitForTimeout(400);

  const L = await p.evaluate(() => {
    G.manual = true; G.mute = true;
    const out = [], ok = (c, m) => { if (!c) out.push(m); };

    // 1. Tương tác chéo: Triple Threat + Split Decision + Myth II dán băng keo + Sticker + Mix & Match + Blurry Mart souvenir + lưu/Continue giữa trận
    newRun('giong', 'drum', 3);
    const r = G.run;
    r.omens = {}; r.meets = {}; r.wave = 5; r.cash = 500;
    r.weapons = [
      { id: 'thunderclap', lv: 3, st: 'hot', tp: { id: 'phitieu', lv: 2, ra: 3, q: 'phitieu', st: 'zap' } },
      { id: 'brolly', lv: 4, sp: 2, st: 'gold', tp: { id: 'cards', lv: 4, sp: 2 } },
      { id: 'loomdoom', lv: 3, tp: { id: 'voodoo', lv: 2, ra: 3, q: 'voodoo' } },
      { id: 'geniepot', lv: 3, tp: { id: 'anvil', lv: 4, sp: 2 } },
      { id: 'fanfare', lv: 3, tp: { id: 'reel', lv: 4, sp: 2 } },
      { id: 'smokemir', lv: 3, tp: { id: 'clashfan', lv: 2 } },
    ];
    r.gear = { hat: 'mirror', top: 'clock', boot: 'weld' };
    r.gearR = { hat: 2, top: 2, boot: 2 };
    r.items = { cr_photo: 1, cr_foil: 1, cr_lamp: 1, cr_sack: 1 };
    rollOffers(r); syncHp(r); startFight();
    W.foes = []; W.marks = []; W.t = 40; W.spawnT = 1e9; W.jarT = 99; W.p.inv = 1e9;
    for (let i = 0; i < 10; i++) {
      spawnFoe(i % 2 ? 'dokk' : 'humpty', Math.cos(i * TAU / 10) * 145, Math.sin(i * TAU / 10) * 145);
      const e = W.foes.at(-1); e.hp = e.hp0 = 4000;
    }
    for (let i = 0; i < 180; i++) {
      W.p.x = Math.cos(i / 40) * 80; W.p.y = Math.sin(i / 40) * 60;
      step(1 / 60);
      if (i % 30 === 0) draw();
    }
    ok(W.mix === 'timepiece' && W.suitL === 1, 'cross mix active');
    // Quái đã hạ bị xoá khỏi danh sách ở cuối bước.
    ok(r.kills > 0 || W.foes.some(e => e.hp < e.hp0), 'cross dmg');
    ok(W.foes.every(e => Number.isFinite(e.x + e.y + e.hp)), 'cross NaN');

    // Lưu giữa hỗn chiến rồi nạp lại
    const z = JSON.parse(JSON.stringify(freezeFight()));
    const R = JSON.parse(JSON.stringify(G.run)); R.fight = z;
    const g = goodRun(R);
    ok(!!g && g.weapons.length === 6 && g.weapons[0].tp?.ra === 3, 'cross goodRun');
    G.run = g; const F = g.fight; delete g.fight; startFight(); thawFight(F);
    for (let i = 0; i < 90; i++) step(1 / 60);
    draw();
    ok(W.mix === 'timepiece' && W.foes.every(e => Number.isFinite(e.x + e.y + e.hp)), 'cross thaw clean');

    // 2. Xác nhận các chỉ số cân bằng quái đợt 160 đã có hiệu lực
    ok(FOES.dokk.max === 3 && FOES.volc.max === 3, 'dokk & volc max cap');
    ok(FOES.humpty.dmg < 10 && FOES.oni.dmg < 10, 'humpty & oni tuned');

    // 3. Dọn sạch bản lưu hỏng đồng thời (trade + turnWork + gear + rares)
    const dirty = JSON.parse(JSON.stringify(R));
    dirty.fight = { ...R.fight, trade: { lines: 'bad', clouds: [], claps: [] }, turnWork: { n: -1, L: [{}] } };
    dirty.gear = { hat: 'mirror', top: 'nope', boot: 'weld' };
    const clean = goodRun(dirty);
    ok(!!clean && !clean.fight?.trade && !clean.fight?.turnWork && !clean.gear.top, 'clean all corrupt');

    return out;
  });
  if (L.length) bad.push(...L);

  // 4. Kiểm tra 5 cỡ màn hình trên Book -> Armor (có Mix & Match) và Shop (có Triple + Split + Mix)
  for (const [w, h] of [[1280, 720], [850, 700], [390, 844], [360, 640], [844, 390]]) {
    await p.setViewportSize({ width: w, height: h });
    const ov = await p.evaluate(() => {
      openBook(); page = 'suit'; drawAch();
      const bOver = document.documentElement.scrollWidth > innerWidth + 1;
      newRun('giong', 'drum'); const r = G.run;
      r.wave = 5; r.cash = 300;
      r.weapons = [{ id: 'thunderclap', lv: 3 }, { id: 'brolly', lv: 4, sp: 1 }, { id: 'phitieu', lv: 2, ra: 3, q: 'phitieu' }];
      r.gear = { hat: 'metal', top: 'air', boot: 'shell' };
      rollOffers(r); openShop();
      const sOver = document.documentElement.scrollWidth > innerWidth + 1;
      openInfo('e:hat');
      const card = $('info').querySelector('.card');
      const iOver = card.scrollWidth > card.clientWidth + 2 || !card.textContent.includes('Jet Pack');
      closeInfo();
      return [bOver, sOver, iOver];
    });
    if (ov.some(Boolean)) bad.push(`vp ${w}x${h}: ${JSON.stringify(ov)}`);
  }

  console.log(bad.length || errs.length ? 'SAI' : 'ok', JSON.stringify(bad), errs);
  await b.close();
  if (bad.length || errs.length) process.exitCode = 1;
})();
