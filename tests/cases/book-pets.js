// Trang Pets trong Book (14 trang): danh sách 11 thú cưng, mua/chọn ngay trong sổ, đếm wave cùng thú cưng, quà trọn trang Best in Show, 5 cỡ màn hình
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(), errs = [], bad = [];
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  p.on('pageerror', e => errs.push(e.stack.slice(0, 300)));
  await p.goto(process.env.GAME_URL); await p.waitForTimeout(400);

  const L = await p.evaluate(() => {
    G.manual = true; G.mute = true;
    const out = [], ok = (c, m) => { if (!c) out.push(m); };

    // 1. BOOK.pet & GIFTS.pet & Best in Show outfit
    ok(Object.keys(BOOK).length === 14 && !!BOOK.pet, '14 trang Book');
    ok(GIFTS.pet === 'skin' && giftName('pet') === 'Best in Show', 'qua Best in Show');
    const [n0, all] = BOOK.pet[2]();
    ok(all === 11 && n0 === 0, 'dem ban dau ' + [n0, all]);

    // 2. Mua thú cưng ngay trong Book -> Pets, trang bị, tháo ra, đếm wave
    META.st.earned = 5000;
    openBook(); page = 'pet'; drawAch();
    ok(document.querySelectorAll('#ach .tl').length === 11, 'du 11 o pet');
    openInfo('pt:cat');
    ok($('info').textContent.includes('Fat Cat') && $('info').textContent.includes('Adopt'), 'the chua mua');
    document.querySelector('#info [data-act=pickpet]').click();
    ok(petOwned('cat') && petNow() === 'cat', 'mua & dat ngay');
    ok($('info').textContent.includes('Leave at camp'), 'nut thao');
    document.querySelector('#info [data-act=pickpet]').click();
    ok(petOwned('cat') && petNow() === '', 'thao ra');
    closeInfo();

    // 3. Thú cưng quà Book bị khoá hiện ??? và trang cần hoàn thành
    openInfo('pt:zombie');
    ok($('info').textContent.includes('???') && $('info').textContent.includes('Monsters'), 'pet qua bi khoa');
    closeInfo();

    // 4. Đếm số wave đi cùng thú cưng (ván thường tính, Daily không tính)
    store.set({ pet: 'cat' });
    newRun('samurai', 'drum'); G.run.omens = {}; G.run.wave = 1; startFight();
    badgeWave(G.run);
    ok(META.st.pw?.cat === 1, 'dem wave thuong ' + META.st.pw?.cat);
    newRun('samurai', 'drum', 0, taleOf('2026-01-02'));
    badgeWave(G.run);
    ok(META.st.pw?.cat === 1, 'daily khong dem');

    // 5. Nhận đủ quà nửa trang & trọn trang Best in Show -> test tính năng trang phục
    for (const k of Object.keys(PETS)) if (!PETS[k].gift) META.own['pet_' + k] = 1;
    ok(giftLv('pet') === 1 && claimGift('pet') === 1, 'qua nua trang');
    META.got.p_foe = META.got.p_item = META.got.p_cry = 2;
    ok(giftLv('pet') === 2 && claimGift('pet') === 2, 'qua tron trang');
    const si = giftSkin('pet');
    ok(skinOpen('samurai', si), 'mo trang phuc Best in Show');
    store.set({ skin: { samurai: si }, pet: 'chick' }); skinChanged('samurai');
    newRun('samurai', 'drum'); G.run.omens = {}; G.run.wave = 2; startFight();
    W.foes = []; W.marks = []; W.spawnT = 1e9; W.p.inv = 99; W.drops = [];
    W.pet = { x: 0, y: 0, cd: 5, face: 1, w: 0, act: 0 };
    stepPet(1);
    ok(Math.abs(W.pet.cd - 3.75) < .01, 'pet nhanh 25% ' + W.pet.cd);
    for (let i = 0; i < 25; i++) fitKill({ x: 40, y: 0, f: {} });
    ok(W.drops.some(d => d.id === 'timmau'), '25 ha quai roi tim');
    // Lưu/Continue giữ nguyên trang phục
    const z = JSON.parse(JSON.stringify(freezeFight()));
    startFight(); thawFight(z);
    ok(W.fp === si, 'luu/Continue giu trang phuc');

    return out;
  });
  if (L.length) bad.push(...L);

  // 6. Kiểm tra 5 cỡ màn hình không tràn ngang
  for (const [w, h] of [[1280, 720], [850, 700], [390, 844], [360, 640], [844, 390]]) {
    await p.setViewportSize({ width: w, height: h });
    const ov = await p.evaluate(() => {
      openBook(); page = 'pet'; drawAch();
      const bOver = $('ach').scrollWidth > innerWidth + 1;
      openInfo('pt:cat');
      const card = $('info').querySelector('.card');
      const iOver = card.scrollWidth > card.clientWidth + 2;
      closeInfo();
      return [bOver, iOver];
    });
    if (ov.some(Boolean)) bad.push(`vp ${w}x${h}: ${JSON.stringify(ov)}`);
  }

  console.log(bad.length || errs.length ? 'SAI' : 'ok', JSON.stringify(bad), errs);
  await b.close();
  if (bad.length || errs.length) process.exitCode = 1;
})();
