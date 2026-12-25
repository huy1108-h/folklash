// Mọi cỡ khung từ điện thoại hẹp tới máy tính: chữ phải nằm gọn trong nút, thẻ, bảng chứa nó. Đợt 100 chỉ thử 4 cỡ nên lọt nút Unlock tràn chữ ở khung rộng 850.
const { chromium } = require('playwright');
const SIZES = [[340, 640], [360, 740], [390, 844], [430, 932], [520, 800], [640, 900], [645, 700], [700, 900], [768, 1024], [800, 600], [848, 694], [900, 800], [960, 560], [1024, 768], [1100, 800], [1280, 720], [667, 375], [740, 360], [812, 375], [844, 390], [932, 430]];
(async () => {
  const b = await chromium.launch(), bad = {}, errs = [];
  await Promise.all([0, 1, 2, 3].map(async part => {
    const p = await b.newPage({ reducedMotion: 'reduce' }); p.on('pageerror', e => errs.push(e.message)); await p.goto(process.env.GAME_URL); await p.waitForTimeout(400);
    const look = () => p.evaluate(() => {
      const out = [], BOX = 'button,.tx,.offer,.card,.map,.map em,.tile,.spot,.about,.chip,.stamp,header,.bub', w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), g = document.createRange();
      for (let n; n = w.nextNode();) {
        if (!n.data.trim()) continue; const box = n.parentElement.closest(BOX); if (!box || box.closest('#news,.chars,.faces') || !n.parentElement.checkVisibility({ visibilityProperty: true, opacityProperty: true })) continue;
        let skip = 0; for (let e = n.parentElement; e !== box; e = e.parentElement) { const c = getComputedStyle(e); if (c.position === 'absolute' || c.overflowX !== 'visible') skip = 1; } if (skip) continue;
        g.selectNodeContents(n); const r = g.getBoundingClientRect(), q = box.getBoundingClientRect(); if (!r.width) continue;
        const over = Math.round(Math.max(q.left - r.left, r.right - q.right, r.right - innerWidth, -r.left)); if (over > 1) out.push(`${box.className || box.tagName} "${n.data.trim().slice(0, 20)}" ${over}px`);
      }
      for (const e of document.querySelectorAll('button')) { // nút bị nút khác đè lên (thanh .foot dính đáy và nút lọc lớp dính mép trái: trang cuộn dưới nó thì được)
        if (e.disabled || !e.checkVisibility({ visibilityProperty: true, opacityProperty: true }) || e.closest('[inert]')) continue; const r = e.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2; if (x < 0 || y < 0 || x > innerWidth || y > innerHeight) continue;
        const t = document.elementFromPoint(x, y), o = t && !e.contains(t) && t.closest('button'); if (o && !o.closest('.foot,.clsq') && !document.querySelector('.veil:not([hidden])')) out.push(`nút "${(e.getAttribute('aria-label') || e.textContent).trim().slice(0, 24)}" bị "${(o.getAttribute('aria-label') || o.textContent).trim().slice(0, 20)}" che 1px`);
      } return out;
    });
    const on = async (name, f, a) => { await p.evaluate(f, a); for (const [w, h] of SIZES.filter((_, i) => i % 4 === part)) { await p.setViewportSize({ width: w, height: h }); await p.waitForTimeout(20); for (const t of await look()) (bad[name + ': ' + t.replace(/ \d+px$/, '')] ||= []).push(`${w}x${h} ${t.match(/\d+px$/)[0]}`); } };
    await p.evaluate(() => { G.mute = true; META.st.earned = 4275; $('news').style.display = 'none'; });
    const ids = await p.evaluate(() => Object.keys(CHARS)); for (const id of ids) await on('hero', id => { chosen = id; openMenu(); }, id);
    await on('maps', () => openMaps()); for (const id of ['lagoon', 'splash']) await on('map locked', id => { spot = id; drawMaps(); }, id); await p.evaluate(() => { META.st.earned = 99999; for (const h in CHARS) META.own[h] = 1; for (const m in MAPS) META.maps[m] = 1; META.st.boss = { holy: 3 }; });
    for (const id of ids.filter((_, i) => i % 9 === 0)) await on('mine', id => { chosen = id; openMenu(); }, id); await on('maps open', () => { store.set({ danger: 0 }); META.st.wins = 3; META.st.danger = 5; openMaps(); }); for (const id of ['lagoon', 'court', 'market']) await on('map', id => { spot = id; drawMaps(); }, id); await on('rush', () => { openStart(); openRushes(); }); await p.evaluate(() => { META.st.boss = { holy: 3, jotun: 1, anubis: 1 }; }); await on('rush open', () => { openStart(); openRushes(); }); await on('start', () => openStart()); await on('market baz', () => { openStart(); openInfo('baz:0'); }); await on('market bounty', () => { openStart(); openInfo('bounty'); }); await on('market cry', () => { openStart(); openInfo('cryshop'); }); await p.evaluate(() => closeInfo());
    for (const f of ['openCamp', 'openPets', 'openFits']) await on(f, f => { $('pets').hidden = true; openMenu(); ({ openCamp, openPets, openFits })[f](); }, f); await p.evaluate(() => { $('pets').hidden = true; });
    for (const t of await p.evaluate(() => { openBook(); return [...document.querySelectorAll('#ach .tabs button')].map((_, i) => i); })) await on('book ' + t, t => { openBook(); document.querySelectorAll('#ach .tabs button')[t].click(); }, t);
    await on('awards', () => openAch());
    const all = await p.evaluate(() => { META.st.earned = 99999; return [...Object.keys(WEAPONS).map(id => ({ id, gun: true, lv: 3, price: 188 })), ...Object.keys(ITEMS).map(id => ({ id, gun: false, lv: 1, price: 188 })), ...Object.keys(GEARS).map(id => ({ id, gear: 1, gun: false, lv: 1, price: 188 }))]; });
    for (let i = 0; i < all.length; i += 4) await on('shop', L => { newRun('pino', 'court'); const r = G.run; r.wave = 6; r.cash = 1474; r.weapons = ['squid', 'duriangray', 'harpoonado', 'downunder', 'deadhand'].map((id, j) => ({ id, lv: 3, st: Object.keys(STICKS)[j] })); r.gear = { hat: 'gold', top: 'gold', boot: 'metal' }; rollOffers(r); r.offers = L; openShop(); }, all.slice(i, i + 4));
    const shut = () => p.evaluate(() => { closeInfo(); $('pets').hidden = true; for (const v of document.querySelectorAll('.veil')) v.hidden = true; }), run = `(() => { newRun('thumb', 'court', 3); const r = G.run; r.wave = 4; r.cash = 300; r.weapons = [{ id: 'paperjam', lv: 3, st: 'hot2' }, { id: 'katana', lv: 2 }]; r.relics = ['r_slip', 'r_socks']; r.skills = { bolt: 2 }; r.gear = { hat: 'gold', top: 'gold', boot: 'gold' }; rollOffers(r); return r; })()`;
    for (const id of ids) await on('talent', ([id, run]) => { const r = eval(run); r.char = id; r.pick = 'talent'; openTalent(); }, [id, run]);
    for (let i = 0; i < 4; i++) await on('skill', run => { const r = eval(run); r.pick = 'skill'; rollSkills(r); openTalent(); }, run);
    for (const id of await p.evaluate(() => Object.keys(MEETS))) await on('meet', ([id, run]) => { const r = eval(run); r.meet = { id, q: 0, ord: [1, 2, 3] }; r.pick = 'meet'; openMeet(); }, [id, run]);
    for (let i = 0; i < 5; i++) await on('relic', run => { const r = eval(run); r.relics = []; rollRelics(r); openRelic(); }, run);
    await on('tour', () => { $('news').style.display = 'none'; META.st.danger = 5; tourAs = 'giong'; openStart(); openTour(); }); // bảng chọn, 24 câu dài nhất trên thẻ chặng, và hai màn cuối
    { const L = await p.evaluate(() => { $('daily').hidden = true; $('start').inert = false; return Object.entries(FEEL).flatMap(([c, F]) => Object.entries(F).map(([m, f]) => [c, m, f.why.length + (f.away ? 0 : .5)])).sort((a, b) => b[2] - a[2]).slice(0, 24); }); for (let i = 0; i < L.length; i += 3) await on('stops ' + L[i][0], L => { newTour(L[0][0]); const r = G.run; r.wave = 2 * (L.length + 1); for (const [c, m] of L) FEEL[r.char][m] = FEEL[c][m]; r.tour.L = Object.keys(MAPS).filter(m => !L.some(q => q[1] === m)).slice(0, 4); r.tour.ask = L.map(q => q[1]); openStops(); }, L.slice(i, i + 3).filter((q, j, A) => A.findIndex(o => o[1] === q[1]) === j)); }
    for (const k of ['won', 'lost']) await on('tour ' + k, k => { newTour('gorgon'); const r = G.run; r.wave = 8; r.pick = 0; r.tour.L = Object.keys(MAPS).slice(3, 8); r.map = r.tour.L[4]; r.by = 'gasha'; r.danger = 5; r.coins = 1288; tourOver(k); }, k);
    for (let i = 0; i < 5; i++) await on('road', run => { const r = eval(run); r.wave = [2, 5, 7][Math.floor(Math.random() * 3)]; rollRoads(r); openRoads(); }, run);
    await on('pack', run => { const r = eval(run); openShop(); r.pack = null; delete r.pack; openPack(); }, run); await shut(); await on('gun', run => { eval(run); openShop(); openInfo('g:0'); }, run); await shut();
    for (const f of ['openDaily', 'openTall', 'openSets', 'openQuests']) { await on(f, f => { openStart(); ({ openDaily, openTall, openSets, openQuests })[f](); }, f); await shut(); }
    for (let i = 0; i < 18; i += 3) { await on('tall', i => { openStart(); openTallOne(i); }, i); await shut(); }
    await on('gym', () => { chosen = 'giong'; openMenu(); openGym(); }); await shut(); await on('pause', run => { eval(run); go(); pauseGame(true); }, run); await p.evaluate(() => pauseGame(false)); await shut();
    for (const k of ['won', 'lost']) await on('end ' + k, ([k, run]) => { eval(run); startFight(); W.over = 1; showEnd(k); }, [k, run]);
    await p.close();
  }));
  const list = Object.entries(bad); console.log(list.length || errs.length ? 'SAI ' + list.length + '\n' + list.slice(0, 40).map(([k, v]) => k + ' => ' + v.join(', ')).join('\n') + errs.slice(0, 3) : '[]'); await b.close();
})();
