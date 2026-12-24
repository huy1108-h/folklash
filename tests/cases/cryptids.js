// Cryptid Currency: mỗi con bắt được bằng đúng cách của nó, đứng yên thì không; đồng xu trả thay một món; lưu giữa trận; trang Book.
const { chromium } = require('playwright'); (async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1280, height: 720 } }), E = []; p.on('pageerror', e => E.push(e.message)); await p.goto(process.env.GAME_URL); await p.waitForTimeout(400);
  const o = await p.evaluate(() => {
    G.manual = true; const o = {}, setup = (map = 'drum') => { newRun('giong', map, 0); G.run.wave = 1; startFight(); W.t = 60; W.spawnT = 1e9; W.jarT = 1e9; W.foes = []; W.guns = []; W.p.x = W.p.y = 0; W.cryAt = 999; };
    const play = (k, go, map) => { setup(map); if (k === 'chupa') for (let i = 0; i < 6; i++) { spawnFoe('cuongthi', Math.cos(i) * 200, Math.sin(i) * 170); W.foes[i].hp = W.foes[i].hp0 = 500; W.foes[i].dmg = 0; W.foes[i].sp = .01; } const q = cryCome(k); W.t = 60; let t = 0; while (W.cry && !(W.cry.got > 0) && t++ < 1500) { const a = go && CRY[k].aim(q, W.p), d = a ? hyp(a[0] - W.p.x, a[1] - W.p.y) : 0; input.x = d > 6 ? (a[0] - W.p.x) / d : 0; input.y = d > 6 ? (a[1] - W.p.y) / d : 0; W.p.hp = W.s.hp; step(1 / 60); if (!isFinite(q.x + q.y + q.t)) return 'NaN'; } input.x = input.y = 0; return W.cry?.got > 0; };
    o.got = {}; o.idle = {}; for (const k of CRYS) { let n = 0, m = 0; for (let i = 0; i < 6; i++) { n += play(k, 1, ['drum', 'loa', 'market'][i % 3]) === true; m += play(k, 0) === true; } o.got[k] = n; o.idle[k] = m; }
    // chụp xong thì có xu, lần đầu có thêm xu ngoài ván; đầy ba xu thì thành ngọc
    setup(); META.st.cryc = {}; const e0 = META.st.earned || 0; crySnap(cryCome('moth')); o.coin = G.run.cry.c.join() === 'moth' && META.st.cryc.moth === 1 && META.st.earned > e0; W.cry = null; const e1 = META.st.earned; crySnap(cryCome('moth')); crySnap(cryCome('fat')); const g = G.run.cash; crySnap(cryCome('babi')); o.full = G.run.cry.c.length === 3 && G.run.cash > g && META.st.earned > e1;
    // trả bằng xu: không mất ngọc, món nằm trong túi
    const r = G.run; W.cry = null; r.cash = 0; r.offers = [{ id: 'cafe', gun: false, lv: 1, price: 40 }, { id: 'riu', gun: true, lv: 3, price: 300 }]; const n = r.weapons.length; payCry(0); payCry(1); o.pay = r.cash === 0 && r.items.cafe === 1 && r.weapons.length === n + 1 && r.weapons.at(-1).lv === 3 && r.cry.c.length === 1; payCry(0); o.once = r.cry.c.length === 1 && META.st.cryp === 2;
    // lưu giữa trận với từng con, rồi chạy tiếp
    o.save = CRYS.filter(k => { setup(); rollOffers(G.run); cryCome(k); for (let i = 0; i < 60; i++) step(1 / 60); const f = freezeFight(), c = JSON.stringify(f.cry), R = goodRun({ ...G.run, fight: f }); if (!R?.fight?.cry) return 1; G.run = R; startFight(); thawFight(R.fight); const ok = JSON.stringify(W.cry) === c; for (let i = 0; i < 200; i++) step(1 / 60); return !ok; });
    o.bad = goodRun({ ...G.run, cry: { n: 'x' }, fight: null })?.cry === undefined; return o;
  });
  // gặp ở ván thường, không gặp ở wave trùm, tinh anh, Daily
  Object.assign(o, await p.evaluate(src => { const o = {}; META.st.waves = 50; const T = window.cryTimeReal || cryTime; o.fake = T() === 999; return o; }));
  await p.goto(process.env.GAME_URL.replace('?plain', '')); await p.waitForTimeout(300);
  Object.assign(o, await p.evaluate(() => { G.manual = true; const o = {}; META.st.waves = 50; let n = 0, m = 0; for (let i = 0; i < 200; i++) { newRun('giong', 'drum', 0); G.run.wave = 2; G.run.omens = {}; startFight(); W.cry = null; n += cryTime() < 999; G.run.wave = 3; m += cryTime() < 999; G.run.wave = 8; m += cryTime() < 999; } o.rate = n > 40 && n < 140; o.never = m === 0; return o; }));
  // Book: chưa gặp, nhoè, rõ. Shop: nút xu
  Object.assign(o, await p.evaluate(() => { META.st.crys = { ness: 1, moth: 1 }; META.st.cryc = { moth: 2 }; openBook(); page = 'cry'; drawAch(); const L = [...document.querySelectorAll('.polas.cry .pola')], o = { book: L.length === 8 && L[0].classList.contains('v1') && L[3].classList.contains('v2') && L[1].textContent.includes('???') }; L[0].click(); const t = document.getElementById('info').textContent; o.info = t.includes('Follow the bubbles') && !t.includes('capisce'); closeInfo(); return o; }));
  Object.assign(o, await p.evaluate(() => { newRun('giong', 'drum', 0); G.run.wave = 1; G.run.cash = 0; G.run.cry = { n: 1, w: 1, c: ['ness'] }; W.over = 0; rollOffers(G.run); openShop(); const b = document.querySelectorAll('.cpay').length; document.querySelector('.cpay').click(); return { shop: b >= 3, spent: !G.run.cry.c.length && !document.querySelector('.cpay') && G.run.cash === 0 }; }));
  const bad = Object.entries(o).filter(([k, v]) => k === 'got' ? Object.values(v).some(n => n < 5) : k === 'idle' ? Object.values(v).some(n => n > 2) : k === 'save' ? v.length : !v);
  console.log(JSON.stringify(o)); console.log(bad.length ? 'SAI ' + JSON.stringify(bad) : 'ok   cryptids'); console.log(E); await b.close();
})();
