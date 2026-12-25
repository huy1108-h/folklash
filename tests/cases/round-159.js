// Đợt 159: Mix & Match (6 tổ hợp 3 mảnh khác bộ) + Myth II (8 vũ khí Myth mới, tổng 20)
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(), errs = [], bad = [];
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  p.on('pageerror', e => errs.push(e.stack.slice(0, 300)));
  await p.goto(process.env.GAME_URL); await p.waitForTimeout(400);
  const L = await p.evaluate(() => {
    G.manual = true; G.mute = true;
    const out = [], ok = (c, m) => { if (!c) out.push(m); };
    const NEW_MYTH = ['phitieu', 'pizza', 'riu', 'anvil', 'phao', 'cards', 'den', 'voodoo'];
    const st = (guns, gear = {}, gearR = {}) => {
      newRun('giong', 'drum'); const r = G.run;
      r.omens = {}; r.meets = {}; r.wave = 5; r.cash = 999; r.weapons = guns; r.gear = gear; r.gearR = gearR;
      rollOffers(r); syncHp(r); startFight();
      W.foes = []; W.marks = []; W.t = 60; W.spawnT = 1e9; W.jarT = 99; W.wantN = W.shrineN = 9; W.p.inv = 1e9; W.guns.forEach(g => g.t = 0);
      return r;
    };
    const foe = (x, y = 0, hp = 1e5, id = 'cuongthi') => { spawnFoe(id, x, y); const e = W.foes.at(-1); e.hp = e.hp0 = hp; e.sp = 0; return e; };
    const run = (n, f) => { for (let i = 0; i < n; i++) { f?.(i); step(1 / 60); } };

    // 1. Dữ liệu Mix & Match và Myth II
    ok(Object.keys(SUIT_MIX).length === 6, 'so mix ' + Object.keys(SUIT_MIX).length);
    ok(Object.keys(MYTHS).length === 20, 'so myth ' + Object.keys(MYTHS).length);
    for (const k of NEW_MYTH) ok(MYTHS[k] && ART['my_' + k], 'thieu myth ' + k);

    // 2. Nhận diện đủ 6 combo Mix & Match + cộng chỉ số đúng
    const cases = [
      ['jetpack', { hat: 'metal', top: 'air', boot: 'shell' }],
      ['kintsugi', { hat: 'clay', top: 'glaze', boot: 'gold' }],
      ['craftfair', { hat: 'paper', top: 'dye', boot: 'dongho' }],
      ['bramble', { hat: 'bear', top: 'straw', boot: 'thorn' }],
      ['timepiece', { hat: 'mirror', top: 'clock', boot: 'weld' }],
      ['thrift', { hat: 'metal', top: 'paper', boot: 'gold' }],
    ];
    for (const [id, gear] of cases) {
      ok(mixSuit(gear) === id, 'mixSuit ' + id + ' -> ' + mixSuit(gear));
      newRun('giong', 'drum'); const r = G.run;
      r.gear = { hat: gear.hat, top: gear.top }; const s0 = stats(r);
      r.gear = { ...gear }; const s1 = stats(r);
      ok(s1.hp >= s0.hp && (s1.spd > s0.spd || s1.armor > s0.armor || s1.dmg > s0.dmg || s1.as > s0.as || s1.crit > s0.crit), 'mix stats ' + id);
    }
    ok(!mixSuit({ hat: 'metal', top: 'metal', boot: 'air' }), '2 cung bo khong mix');

    // 3. Hiệu ứng chiến đấu + lưu/tiếp tục của từng Mix & Match
    { // Jet Pack
      st([{ id: 'no', lv: 1 }], { hat: 'metal', top: 'air', boot: 'shell' });
      const e = foe(110, 0);
      run(165, () => { input.x = 1; input.y = 0; W.p.x = 0; W.p.y = 0; });
      input.x = 0;
      ok(e.hp < e.hp0 && W.shots.some(s => s.id === 'gust'), 'jetpack blast');
    }
    { // Kintsugi
      st([{ id: 'no', lv: 1 }], { hat: 'clay', top: 'glaze', boot: 'gold' });
      const e = foe(80, 0); W.p.hp = W.s.hp - 10; W.p.inv = 0;
      hurtMe(4, 'cuongthi');
      ok(W.handcraft?.shards?.length === 2, 'kintsugi drop shards');
      const s = W.handcraft.shards[0]; W.p.x = s.x; W.p.y = s.y;
      const h0 = W.p.hp; run(20);
      ok(W.p.hp > h0 && e.hp < e.hp0, 'kintsugi heal & shock');
    }
    { // Craft Fair
      st([{ id: 'no', lv: 1 }], { hat: 'paper', top: 'dye', boot: 'dongho' });
      W.shots = [];
      for (let i = 0; i < 4; i++) gearKill(foe(90 + i * 20, 0, 10), {});
      ok(W.shots.filter(s => s.id === 'crane').length >= 2, 'craftfair cranes');
    }
    { // Bramble Coat
      st([{ id: 'no', lv: 1 }], { hat: 'bear', top: 'straw', boot: 'thorn' });
      W.p.inv = 0; hurtMe(4, 'cuongthi');
      ok(!!W.straw, 'bramble decoy');
      W.straw.t = .02; run(4);
      ok(!W.straw && W.shots.filter(s => s.id === 'quill').length >= 8, 'bramble needles');
    }
    { // Timepiece
      st([{ id: 'katana', lv: 1 }], { hat: 'mirror', top: 'clock', boot: 'weld' });
      W.bad.push({ by: 'duyeu', x: 90, y: 0, vx: -50, vy: 0, id: 'loi', dmg: 5, r: 11, t: 5 });
      W.gearT = .01; W.guns[0].t = 9; step(1 / 60);
      ok(W.bad.length === 0 && W.guns[0].forge >= 1.3 && W.guns[0].t < .2, 'timepiece reflect & forge');
    }
    { // Thrift Shop + save/Continue
      st([{ id: 'no', lv: 1 }], { hat: 'metal', top: 'paper', boot: 'gold' }, { hat: 2, top: 2, boot: 2 });
      ok(W.mix === 'thrift' && W.suitL === 1, 'thrift legend');
      const e = foe(90, 0); W.gearT = .01; step(1 / 60);
      ok(e.hp < e.hp0, 'thrift pulse');
      const z = JSON.parse(JSON.stringify(freezeFight()));
      const R = JSON.parse(JSON.stringify(G.run)); R.fight = z;
      const g = goodRun(R); ok(!!g, 'thrift goodRun');
      G.run = g; const F = g.fight; delete g.fight; startFight(); thawFight(F);
      ok(W.mix === 'thrift' && W.suitL === 1, 'thrift thaw');
      draw();
    }

    // 4. Book -> Armor hiển thị đủ 15 suit và 6 mixcard không tràn ngang
    {
      openBook(); page = 'suit'; drawAch();
      ok(document.querySelectorAll('#ach .suit').length === 15, 'book 15 suit');
      ok(document.querySelectorAll('#ach .mixcard').length === 6, 'book 6 mix');
      ok(document.documentElement.scrollWidth <= innerWidth + 1, 'book suit wide');
    }

    // 5. 8 vũ khí Myth II: tên, hình, đánh trúng, ghép giữ Myth, lưu/tiếp tục
    for (const k of NEW_MYTH) {
      st([{ id: k, lv: 2, ra: 3, q: k }]);
      ok(gunName(G.run.weapons[0]) === MYTHS[k].name && gunPic(G.run.weapons[0]) === 'my_' + k, 'myth name/pic ' + k);
      const Q = [foe(95, 0, 60), foe(120, 40, 1e5), foe(145, -35, 1e5), foe(-90, 15, 1e5)];
      run(240, () => Q.forEach(e => { e.kx = e.ky = 0; }));
      draw();
      ok(Q.some(e => e.dead || e.hp < e.hp0), 'myth dmg ' + k);
      ok(W.foes.every(e => Number.isFinite(e.x + e.y + e.hp)), 'myth NaN ' + k);
      const z = JSON.parse(JSON.stringify(freezeFight()));
      const R = JSON.parse(JSON.stringify(G.run)); R.fight = z;
      const g = goodRun(R); ok(!!g, 'myth goodRun ' + k);
      G.run = g; const F = g.fight; delete g.fight; startFight(); thawFight(F);
      run(30); draw();
    }
    return out;
  });
  if (L.length) bad.push(...L);
  console.log(bad.length || errs.length ? 'SAI' : 'ok', JSON.stringify(bad), errs);
  await b.close();
  if (bad.length || errs.length) process.exitCode = 1;
})();
