// Myth có dạng cố định, giữ lựa chọn khi lưu và tích Mastery theo từng món.
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.route(/googleapis/, route => route.abort());
  await page.goto(process.env.GAME_URL);
  const results = await page.evaluate(() => {
    G.manual = true;
    const failures = [];
    const check = (ok, what) => { if (!ok) failures.push(what); };
    const myth = (id, rest = {}) => ({ id, lv: MYTH_LV, ra: 3, q: id, ...rest });
    newRun('samurai', 'drum');
    const r = G.run;
    r.wave = 4;
    r.cash = 500;
    const sword = myth('katana'), common = { id: 'katana', lv: MYTH_LV };
    const recipe = FUSED.find(id => WEAPONS[id].fuse.includes('katana'));
    const ingredient = WEAPONS[recipe].fuse.find(id => id !== 'katana');
    const donor = { id: ingredient, lv: MYTH_LV, gun: true };
    r.weapons = [sword, common, donor];
    check(!grows(sword, common) && !grows(common, sword) && !grows(sword, myth('katana')), 'merge Myth');
    check(!partners(sword).length && partners(common).length > 0 && !fusesNow({ ...sword, gun: true }), 'fuse Myth');
    check(!wildFits(sword, donor) && !wildFits(donor, sword) && !lowGun({ weapons: [sword] }), 'alternate upgrade loophole');
    r.weapons = [sword];
    check(!fusesNow(donor), 'shop shows no fusion with Myth');
    const random = Math.random;
    Math.random = () => 0;
    const offer = rareGun(r, { id: 'katana', gun: true, lv: 1 });
    Math.random = random;
    check(offer.ra === 3 && offer.lv === MYTH_LV, 'Myth roll fixes level');

    r.weapons = [sword, myth('sung'), myth('nonla'), myth('lao')];
    rollOffers(r);
    r.hp = r.max = stats(r).hp;
    startFight();
    W.foes = [];
    W.s.crit = -1;
    function foe(x, y, hp = 5000) {
      spawnFoe('cuongthi', x, y);
      const e = W.foes.at(-1);
      e.hp = e.hp0 = hp;
      return e;
    }
    const foes = [foe(70, 0), foe(95, 0), foe(120, 0), foe(140, 0)];
    const need = MYTH_MASTERY.katana[1];
    const hit = (e, op) => hurtFoe(e, 1, 0, 0, op);
    const op = { mastery: 'katana' };
    hit(foes[0], op); hit(foes[0], op); hit(foes[1], op);
    check(mythProgress('katana') === 0, 'sweep requires distinct foes');
    hit(foes[2], op); hit(foes[3], op);
    check(mythProgress('katana') === 1, 'sweep counts once per attack');
    r.gym = 1;
    foes.forEach(e => hit(e, { mastery: 'nonla' }));
    delete r.gym;
    check(mythProgress('nonla') === 0, 'practice excluded');
    W.p.moving = false;
    hit(foes[0], { mastery: 'nonla' });
    check(mythProgress('nonla') === 0, 'standing still excluded');
    W.p.moving = true;
    hit(foes[0], { mastery: 'nonla' });
    check(mythProgress('nonla') === 1, 'moving hit');
    hit(foes[0], { mastery: 'lao' });
    check(mythProgress('lao') === 0, 'ordinary foe is no elite');
    foes[0].f = { ...foes[0].f, elite: 1 };
    hit(foes[0], { mastery: 'lao' });
    check(mythProgress('lao') === 1, 'elite hit');
    const kill = foe(90, 80, .5);
    hit(kill, { mastery: 'sung' }); hit(kill, { mastery: 'sung' });
    check(mythProgress('sung') === 1, 'kill counts once');
    for (let i = 1; i < need; i++) {
      const attack = { mastery: 'katana' };
      foes.forEach(e => hit(e, attack));
    }
    check(mythMastered('katana') && G.questDirty && !mythMastered('sung'), 'permanent unlock belongs to this Myth');
    openShop();
    openInfo('g:0');
    const button = $('info').querySelector('[data-myth-mode="0:1"]');
    check(button && button.getAttribute('aria-pressed') === 'false', 'unlock in shop');
    G.manual = false;
    button?.click();
    G.manual = true;
    check(sword.ms === 1 && mythAlt(sword) && !weaponStars(sword), 'switch and no visible level');
    const persisted = JSON.parse(localStorage.getItem('tuxu'));
    check(persisted?.run?.run?.weapons[0].ms === 1 && persisted.meta.st.mythMastery.katana === need, 'progress and style in browser save');
    const old = JSON.parse(JSON.stringify(r));
    old.weapons[0].lv = 4;
    old.weapons[1].lv = 1;
    old.weapons[1].tp = myth('voodoo', { lv: 2, st: 'hot' });
    const loaded = goodRun(old);
    check(loaded?.weapons[0].ms === 1 && loaded.weapons[0].lv === MYTH_LV &&
      loaded.weapons[1].lv === MYTH_LV && loaded.weapons[1].tp.lv === MYTH_LV &&
      loaded.weapons[1].tp.st === 'hot', 'legacy save normalized without losing gear');
    check(mythInfo('katana').includes('Unlocked') && mythInfo('katana').includes('Long Shadow'), 'Book mastery');

    closeInfo();
    startFight();
    W.foes = [];
    const target = foe(110, 0);
    W.guns[0].t = 0;
    stepGun(W.guns[0], 0, W.p);
    const snapshot = freezeFight();
    check(snapshot.mythBeats?.[0] === true && !W.fx.some(f => f.c === '#d999ff'), 'first attack has no extra beam');
    startFight();
    thawFight(snapshot);
    W.guns[0].t = 0;
    stepGun(W.guns[0], 0, W.p);
    check(W.fx.some(f => f.c === '#d999ff') && Number.isFinite(target.hp), 'Long Shadow fires on second attack after Continue');

    const progress = META.st.mythMastery;
    for (const [id, [goal]] of Object.entries(MYTH_MASTERY)) {
      META.st.mythMastery = {};
      G.run = { ...r, weapons: [myth(id)], kills: 0 };
      startFight();
      W.foes = [];
      W.spawnT = W.jarT = 1e9;
      input.x = .4;
      for (let i = 0; i < 250 && !mythProgress(id); i++) {
        W.p.inv = 10;
        if (i % 45 === 0) {
          for (const [dx, dy] of [[65, 0], [85, 5], [105, -4], [115, 12], [130, -15]]) {
            const e = foe(W.p.x + dx, W.p.y + dy, goal === 'kill' ? 6 : 9000);
            if (goal === 'elite') e.f = { ...e.f, elite: 1 };
          }
        }
        step(1 / 60);
      }
      check(mythProgress(id) > 0, 'natural Mastery progression for ' + id);
    }
    input.x = 0;
    META.st.mythMastery = progress;
    G.run = r;
    closeInfo();
    openBook();
    $('ach').querySelector('[data-page="gun"]').click();
    const tile = $('ach').querySelector('[data-info="r:my_katana"]');
    check(tile?.querySelector('.myth-tick') && tile.getAttribute('aria-label').includes('Mastered'), 'Mastered badge in Book');
    tile?.click();
    check($('info').querySelector('.myth-mastery')?.textContent.includes('Long Shadow'), 'Book opens Myth Mastery details');
    closeInfo();
    return failures;
  });

  if (process.argv[2]) {
    for (const [width, height] of [[1280, 720], [390, 844], [360, 640], [844, 390], [850, 700]]) {
      await page.setViewportSize({ width, height });
      await page.evaluate(() => { openShop(); openInfo('g:0'); });
      const fits = await page.locator('.myth-mastery').evaluate(el => {
        const panel = el.closest('.card'), bounds = panel.getBoundingClientRect();
        const actions = el.querySelector('.row').getBoundingClientRect();
        return el.scrollWidth <= el.clientWidth + 1 && actions.top >= bounds.top && actions.bottom <= bounds.bottom;
      });
      if (!fits) results.push('Mastery overflow at ' + width + 'x' + height);
      await page.screenshot({ path: 'myth-mastery-' + width + 'x' + height + '.png' });
    }
    await page.setViewportSize({ width: 390, height: 844 });
    await page.evaluate(() => { closeInfo(); openBook(); bookTap({ page: 'gun' }); openInfo('r:my_katana'); });
    await page.screenshot({ path: 'myth-mastery-book.png' });
  }
  console.log(results.length ? 'SAI' : 'ok', results, errors);
  await browser.close();
  if (results.length || errors.length) process.exitCode = 1;
})();
