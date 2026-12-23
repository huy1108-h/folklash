// The Missing Pages: chế độ truyện. Mỗi chương một map, hai cảnh; mỗi cảnh một việc phải làm (SCENES), làm xong mới qua, không có đồng hồ.
// Việc dùng chung khung W.job với ngã ba (roads.js): W.job = { k, end, ... } chỉ giữ dữ liệu thuần nên lưu giữa trận được.
// run.story là số của chương. Truyện không có điềm, người lạ, đội quái, bạn đồng hành; chơi tướng nào cũng được, tướng khách mời thì khỏi cần mở khoá.
const STORY = [
  { name: 'Once Upon a Crime', map: 'drum', star: 'giong', from: 1, sc: [['pages', { need: 8 }], ['spell', { w: ['DRUM', 'SONG'] }]], guns: ['no1'], cash: 50, coin: 50,
    a: 'The drum has forgotten its own song. Somebody tore out the page.', z: 'The drum remembers. But who tears a page out of a story?' },
  { name: 'Cold Case', map: 'fjord', star: 'viking', from: 1, sc: [['draw', { L: ['riu', 'raft', 'bua'] }], ['lost', { need: 4 }]], guns: ['riu1', 'phitieu1'], cash: 60, coin: 60,
    a: 'The saga stops halfway through an insult. Nobody knows who won.', z: 'The insult is finished. It was about a beard.' },
  { name: 'It’s a Wrap', map: 'sands', star: 'xacuop', from: 1, sc: [['spell', { w: ['TOMB', 'WRAP'] }], ['wyrm', {}]], guns: ['bohung1', 'den1'], cash: 80, coin: 70,
    a: 'The mummies are blank. Their bandages have nothing left to hold.', z: 'The worm had a note in its belly: “Too dusty. Delete.”' },
  { name: 'Burn After Reading', map: 'crater', star: 'ngokhong', from: 7, k: .32, d: .36, sc: [['erase', { need: 18 }], ['boss']], guns: ['gay2', 'bumer2', 'tre1'], cash: 190, tal: [0], coin: 90,
    a: 'Half the mountain is gone. It did not fall. It was rubbed out.', z: 'Rubber crumbs everywhere. Somebody very big is cleaning up.' },
  { name: 'Plot Hole', map: 'lagoon', star: 'son', from: 4, k: .8, d: .85, sc: [['draw', { L: ['raft', 'peak', 'hill2', 'sumo'] }], ['pages', { need: 10 }]], guns: ['lao2', 'bua2', 'sung1'], cash: 110, tal: [0], coin: 90,
    a: 'There is a hole in this story, and the sea is running out through it.', z: 'Plugged. The flood may now continue as planned.' },
  { name: 'Lost in the Woods', map: 'woods', star: 'baba', from: 4, k: .75, d: .74, sc: [['lost', { need: 5 }], ['erase', { need: 22 }]], guns: ['globe2', 'den2', 'cards1'], cash: 120, tal: [0], coin: 100,
    a: 'The witch is fine. The children are missing, and she is worried sick.', z: 'Everybody is home. The witch says she never doubted it. She did.' },
  { name: 'One Thousand and None', map: 'vault', star: 'zade', from: 4, k: .85, d: .72, sc: [['pages', { need: 12 }], ['wyrm', {}]], guns: ['dan2', 'phitieu2', 'chakram1'], cash: 130, tal: [0], coin: 110,
    a: 'Every single night is missing, and the king wants his story by dawn.', z: 'A red note in the margin: “Too many nights. Three is plenty.”' },
  { name: 'Clipped Wings', map: 'sky', star: 'lucha', from: 7, k: .3, d: .3, sc: [['spell', { w: ['STORM', 'MASK'] }], ['boss']], guns: ['dep2', 'bola2', 'dieu2', 'riu1'], cash: 240, tal: [0, 1], coin: 130,
    a: 'Someone cut the feathers off a god. “Not believable,” says the note.', z: 'The god flies again. He is not in a forgiving mood.' },
  { name: 'Buy the Book', map: 'market', star: 'bom', from: 4, k: .85, d: .66, sc: [['lost', { need: 6 }], ['draw', { L: ['sampan', 'pizza', 'palmfan', 'durian'] }]], guns: ['tre2', 'phao2', 'reel1', 'nonla2'], cash: 150, tal: [0], coin: 130,
    a: 'This page was sold as wrapping paper. There is a fish in it.', z: 'We have the page. We also have a fish.' },
  { name: 'Ghost Writer', map: 'torii', star: 'samurai', from: 4, k: .85, d: .64, sc: [['erase', { need: 26, two: 1 }], ['spell', { w: ['GHOST', 'GATE'] }]], guns: ['katana2', 'phitieu2', 'cards2', 'guong1'], cash: 170, tal: [0, 1], coin: 140,
    a: 'The ghosts have lost their lines, so they just stand at the gate.', z: 'One ghost points up. “He lives in the last chapter.”' },
  { name: 'Off the Record', map: 'court', star: 'thumb', from: 4, k: .92, d: .7, sc: [['wyrm', { two: 1 }], ['pages', { need: 12 }]], guns: ['banhmi2', 'snip2', 'lao2', 'no2'], cash: 190, tal: [0, 1], coin: 150,
    a: 'Verdict first, story later, says the Queen. There is no story.', z: 'Case reopened. The Queen would like it closed again.' },
  { name: 'Hanging by a Thread', map: 'splash', star: 'pino', from: 7, k: .56, d: .5, sc: [['lost', { need: 6 }], ['boss']], guns: ['phitieu3', 'cards2', 'bumer2', 'katana2', 'dan2'], cash: 260, tal: [0, 1], sk: { guard: 1, bolt: 1 }, coin: 200,
    a: 'The strings are cut, and nobody is holding the other end.', z: 'All twelve pages are back. There is one more chapter, and he is in it.' },
];
const isStory = r => Number.isInteger(r?.story) && !!STORY[r.story], isTale = r => isTall(r) || isStory(r), pageWon = i => !!META.st.story?.[i], pageCount = () => STORY.filter((t, i) => i < PAGES12 && pageWon(i)).length, pageOpen = i => isFlip(i) ? flipOpen(i) : !i || pageWon(i - 1) || pageWon(i), storyBoss = t => t.boss || MAPS[t.map].boss, PAGES12 = STORY.length; // chương cuối (The End) nằm ở editor.js
const sceneNow = (r = G.run) => isStory(r) ? STORY[r.story].sc[r.wave - STORY[r.story].from] : null, storyLast = r => r.wave >= STORY[r.story].from + STORY[r.story].sc.length - 1;
const foeDmg = n => n * CFG.dmg(Math.min(G.run.wave, 7)) * mapUp(mapOf(G.run).dmg) * tough(G.run).dmg; // sát thương của bẫy, lớn theo wave như quái
const SCENE_LATE = 70, sceneLate = () => isStory(G.run) && !W.boss && W.time > SCENE_LATE; // ở lì một cảnh quá lâu thì quái thôi rơi ngọc

/* ---------- các việc ---------- */
const PAGE_UP = 3, INK_R = 108, SWIPE_W = 82, SWIPE_T = [1.35, .62];
// Chỗ trống trên sân: cách nhau ít nhất gap, cách người chơi ít nhất far
function openSpots(n, { gap = 120, far = 170, rim = .86, old = [] } = {}) {
  const L = []; for (let i = 0; i < n; i++) { let x = 0, y = 0; for (let j = 0; j < 60; j++) { const a = rnd(TAU), d = Math.sqrt(rnd(.04, 1)) * R * rim; x = Math.cos(a) * d; y = Math.sin(a) * d; if (hyp(x - W.p.x, y - W.p.y) > far - j * 2 && [...old, ...L].every(q => hyp(q.x - x, q.y - y) > gap - j)) break; } L.push({ x: Math.round(x), y: Math.round(y) }); } return L;
}
const near1 = L => { let b = null, bd = 1e9; for (const q of L) { const d = hyp(q.x - W.p.x, q.y - W.p.y); if (d < bd) { bd = d; b = q; } } return [b, bd]; };
const inkBurst = (x, y, r, m) => { ring(x, y, r, '#5a4ad8', .45); ring(x, y, r * .6, '#fff6df', .3); for (const e of foesIn(r, x, y)) { const l = hyp(e.x - x, e.y - y) || 1; hurtFoe(e, m * ultD(), (e.x - x) / l * 380, (e.y - y) / l * 380, { dot: 1, c: '#b8b0ff', big: 0 }); } };
function sceneWon(x = W.p.x, y = W.p.y) { const q = W.job; if (q.end) return; q.end = 1; ring(x, y, 200, '#ffd23f', .6); puff(x, y - 10, '#fff6df', 22); jolt(7); act(W.p, 'grow', .6); endWave(); }

const SCENES = {
  pages: { name: 'Loose Pages', s: 'Catch the pages before the bookworms eat them', ic: 'page', won: 'All pages caught',
    start: o => ({ n: 0, need: o.need, L: openSpots(PAGE_UP, { far: 240 }).map(q => ({ ...q, vx: 0, vy: 0, t: rnd(1, 2) })), wt: 4, gap: 0 }),
    step(q, dt) {
      const p = W.p, eaten = () => W.foes.filter(e => e.page && !e.dead).length;
      for (const g of q.L) { // tờ giấy bay theo gió từng chặp
        if ((g.t -= dt) <= 0) { g.t = rnd(1.5, 2.6); const a = Math.atan2(-g.y, -g.x) + rnd(-1.9, 1.9); g.vx = Math.cos(a) * 200; g.vy = Math.sin(a) * 200; }
        g.x += g.vx * dt; g.y += g.vy * dt; const k = Math.exp(-2.2 * dt); g.vx *= k; g.vy *= k; keep(g, 40);
        if (hyp(g.x - p.x, g.y - p.y) < 46) { g.got = 1; q.n++; puff(g.x, g.y, '#fff6df', 10); say(g.x, g.y - 26, `${q.n}/${q.need}`, '#ffe9a8', 1); S.coin(); tone(500 + q.n * 40, 700 + q.n * 40, .12, 'square', .04); }
      }
      q.L = q.L.filter(g => !g.got); if (q.n >= q.need) return sceneWon();
      if (q.L.length + eaten() < Math.min(PAGE_UP, q.need - q.n) && (q.gap -= dt) <= 0) { q.gap = .7; q.L.push({ ...openSpots(1, { far: 260, old: q.L })[0], vx: 0, vy: 0, t: 1.6, new: 1 }); }
      if ((q.wt -= dt) <= 0) { q.wt = 6.5; if (W.foes.filter(e => e.id === 'nibble').length < PAGE_UP) mark('nibble', 1); }
    },
    fall(q, e) { if (e.page) { q.L.push({ x: e.x, y: e.y, vx: 0, vy: 0, t: 2.6 }); puff(e.x, e.y, '#fff6df', 8); } },
    show: q => `${q.n}/${q.need}`, list(q, L) { q.L.forEach((g, i) => L.push([g.y + 14, 7, i])); },
    draw(q, i) { const g = q.L[i]; if (!g) return; const f = calm ? 0 : Math.min(1, hyp(g.vx, g.vy) / 120), t = W.time * 3 + i * 2, h = calm ? 6 : 8 + Math.sin(t) * 5 + f * 14; shadow(g.x, g.y + 20, 17 - f * 3); gleam(g.x, g.y - h, 34); put('page', 54, g.x, g.y - h, { rot: Math.sin(t * .8) * .16 + f * Math.sin(t * 4) * .3, sx: 1 - f * .3 * Math.abs(Math.sin(t * 3)) }); },
    top(q) { const [b, d] = near1([...q.L, ...W.foes.filter(e => e.page && !e.dead)]); if (b && d > 250) wayTo(b.x, b.y, b.f ? '#a8e05a' : '#fff6df'); } },
  spell: { name: 'Spelling Bee', s: 'Step on the letters in order. A wrong letter bites', ic: 'tile', won: 'Spelled right',
    start(o) { const q = { w: o.w, wi: 0, i: 0, L: [] }; SCENES.spell.deal(q); return q; },
    deal(q) { const w = q.w[q.wi], bad = shuffled([...'AEIOUSNLKBYPC'].filter(c => !w.includes(c))).slice(0, 3); q.i = 0; q.L = shuffled([...w, ...bad]).map((c, i, A) => ({ c, ...openSpots(1, { gap: 118, far: 130, rim: .74 })[0] })); for (let i = 0; i < q.L.length; i++) Object.assign(q.L[i], openSpots(1, { gap: 118, far: 130, rim: .74, old: q.L.slice(0, i) })[0]); },
    step(q, dt) {
      const p = W.p, w = q.w[q.wi]; for (const g of q.L) {
        if (g.off > 0) { g.off -= dt; if (g.off <= 0) { Object.assign(g, openSpots(1, { gap: 110, far: 160, rim: .74, old: q.L.filter(h => h !== g) })[0], { off: 0 }); puff(g.x, g.y, '#fff6df', 5); } continue; }
        if (g.got || hyp(g.x - p.x, g.y - p.y - 14) > 36) continue;
        if (g.c === w[q.i]) { g.got = 1; q.i++; puff(g.x, g.y, '#ffd23f', 12); say(g.x, g.y - 30, g.c, '#ffd23f', 1); tone(392 * 2 ** (q.i / 6), 392 * 2 ** (q.i / 6), .16, 'square', .05); inkBurst(g.x, g.y, 130, 16); }
        else { g.off = 3.2; spawnFoe('typo', g.x, g.y); const e = W.foes.at(-1); e.ch = g.c; e.down = .35; puff(g.x, g.y, '#e8413a', 10); say(g.x, g.y - 30, 'Typo!', '#ff8a7a', 1); jolt(4); if (!quiet('typo', .2)) tone(240, 120, .2, 'sawtooth', .04); }
      }
      if (q.i < w.length) return; inkBurst(p.x, p.y, 300, 46); jolt(8); say(p.x, p.y - 60, w + '!', '#ffd23f', 1); S.up(); if (++q.wi >= q.w.length) { q.wi = q.w.length - 1; sceneWon(); } else SCENES.spell.deal(q);
    },
    show: q => { const w = q.w[q.wi]; return `<b class="spell"><i>${w.slice(0, q.i)}</i>${w.slice(q.i)}</b>`; }, // chữ đã nhặt thì vàng
    low(q) { const c = q.w[q.wi][q.i]; for (const g of q.L) if (!g.got && !(g.off > 0)) letterAt(g.x, g.y + (calm ? 0 : Math.sin(W.time * 2.4 + g.x) * 2), g.c, 46, g.c === c); },
    top(q) { const c = q.w[q.wi][q.i], [b, d] = near1(q.L.filter(g => !g.got && !(g.off > 0) && g.c === c)); if (b && d > 90) wayTo(b.x, b.y); } },
  draw: { name: 'Fill in the Blank', s: 'Stand on each sketch until it is finished. It will fight for you', ic: 'pencil', won: 'Picture perfect',
    start: o => { const a = rnd(TAU); return { L: o.L.map((ic, i, A) => ({ ic, x: Math.cos(a + i * TAU / A.length) * R * .54, y: Math.sin(a + i * TAU / A.length) * R * .54, u: 0, cd: 0 })) }; },
    step(q, dt) {
      const p = W.p; q.on = -1; q.L.forEach((g, i) => {
        if (g.u >= 1) { // vẽ xong thì bức vẽ sống dậy, bắn mực vào con gần nhất
          if ((g.cd -= dt) > 0) return; const e = nearest(g.x, g.y, 270); if (!e) return; g.cd = .85; g.pop = .2; W.fx.push({ k: 'zap', c: '#5a4ad8', pts: [[g.x, g.y - 30], [e.x, e.y]], x: g.x, y: g.y, t: .16, T: .16 }); hurtFoe(e, 15 * ultD(), 0, 0, { dot: 1, c: '#b8b0ff' }); return;
        }
        if (hyp(g.x - p.x, (g.y - p.y) / .8) > INK_R) return; q.on = i; const n = foesIn(70, g.x, g.y).length; g.u = Math.min(1, g.u + dt / 5.5 * Math.max(.3, 1 - .14 * n)); if (!calm && Math.random() < dt * 9) puff(g.x + rnd(-30, 30), g.y + 20 - g.u * 60, '#5a4ad8', 1);
        if (!quiet('pen', .22)) tone(900 + g.u * 500, 700 + g.u * 500, .04, 'square', .012); if (g.u >= 1) { inkBurst(g.x, g.y, 250, 40); jolt(6); S.up(); heal(4); say(g.x, g.y - 60, 'Done!', '#ffd23f', 1); }
      }); if (q.L.every(g => g.u >= 1)) sceneWon();
    },
    show: q => `${q.L.filter(g => g.u >= 1).length}/${q.L.length}`,
    low(q) { q.L.forEach((g, i) => { if (g.u < 1) jobRing(g.x, g.y + 16, INK_R, q.on === i, g.u, '#7a6af0'); }); }, list(q, L) { q.L.forEach((g, i) => L.push([g.y + 26, 7, i])); },
    draw(q, i) { const g = q.L[i], z = 92, y = g.y - 14, on = g.u >= 1; shadow(g.x, g.y + 32, 34); if (on) { const b = calm ? 0 : Math.sin(W.time * 4 + i) * .04; put(g.ic, z, g.x, y - 4, { sx: 1 + b, sy: 1 - b }); return; } put(g.ic, z, g.x, y, { white: '#fff6df' }); put(g.ic, z, g.x, y, { a: .16 }); if (g.u <= 0) return; cx.save(); cx.beginPath(); cx.rect(g.x - z, y + z * .62 - z * 1.24 * g.u, z * 2, z * 1.3); cx.clip(); put(g.ic, z, g.x, y); cx.restore(); if (q.on === i) put('pencil', 44, g.x + 20 + Math.sin(W.time * 16) * 12, y + z * .5 - z * 1.1 * g.u, { rot: Math.sin(W.time * 16) * .2 }); },
    top(q) { const [b, d] = near1(q.L.filter(g => g.u < 1)); if (b && d > INK_R + 30) wayTo(b.x, b.y, '#b8b0ff'); } },
  erase: { name: 'Whiteout', s: 'Lure the monsters under the giant eraser', ic: 'eraser', won: 'Spotless',
    start: o => ({ n: 0, need: o.need, two: o.two || 0, cd: 1.6, S: [], old: [] }),
    step(q, dt) {
      if ((q.cd -= dt) <= 0) { q.cd = q.two ? 3.9 : 3.3; const a = Math.atan2(W.p.y, W.p.x) + rnd(-.9, .9); q.S.push(swipe(W.p.x, W.p.y, a)); if (q.two) q.S.push(swipe(W.p.x, W.p.y, a + rnd(1.2, 1.9), .38)); }
      q.n += stepSwipes(q.S, q.old, dt); if (q.n >= q.need) sceneWon();
    },
    show: q => `${Math.min(q.n, q.need)}/${q.need}`, low(q) { drawSwipesLow(q.S, q.old); }, top(q) { drawSwipesTop(q.S); } },
  lost: { name: 'Cast Away', s: 'Touch the lost characters, then lead them to the book', ic: 'obook', won: 'Everybody is home',
    start(o) { const who = shuffled(Object.keys(CHARS).filter(k => k !== G.run.char)).slice(0, o.need); return { L: openSpots(o.need, { gap: 200, far: 260, rim: .82, old: [{ x: 0, y: 0 }] }).map((q, i) => ({ ...q, id: who[i], st: 0, cd: 0 })), way: [], n: 0 }; },
    step(q, dt) {
      const p = W.p, way = q.way, h = way[0]; if (!h || hyp(h[0] - p.x, h[1] - p.y) > 13) { way.unshift([p.x, p.y]); if (way.length > 24) way.length = 24; }
      let k = 0; for (const c of q.L) {
        c.cd = Math.max(0, c.cd - dt); if (c.st === 2) continue; if (c.st === 0) { if (!c.cd && hyp(c.x - p.x, c.y - p.y) < 44) { c.st = 1; c.at = q.k2 = (q.k2 || 0) + 1; c.cd = 1; say(c.x, c.y - 34, 'Hi!', '#fff', 1); tone(620, 930, .1, 'square', .04); } continue; }
      }
      for (const c of q.L.filter(c => c.st === 1).sort((a, b) => a.at - b.at)) { // đi nối đuôi theo vết chân mình
        const w = way[Math.min(way.length - 1, ++k * 3)] || [p.x, p.y], dx = w[0] - c.x, dy = w[1] - c.y, l = hyp(dx, dy) || 1, v = Math.min(l * 9, 420); c.run = l > 6; if (l > 2) { c.x += dx / l * v * dt; c.y += dy / l * v * dt; if (Math.abs(dx) > 3) c.f = Math.sign(dx); }
        if (hyp(c.x, c.y) < 74) { c.st = 2; c.t = .5; q.n++; ring(0, 0, 120, '#ffd23f', .4); puff(0, -20, '#ffe9a8', 12); say(0, -70, `${q.n}/${q.L.length}`, '#ffd23f', 1); S.up(); inkBurst(0, 0, 210, 26); continue; }
        if (!c.cd) for (const e of W.foes) if (!e.dead && !(e.down > 0) && !(e.ice > 0) && hyp(e.x - c.x, e.y - c.y) < e.r + 13) { c.st = 0; c.cd = 1.1; c.run = 0; puff(c.x, c.y, '#fff', 6); say(c.x, c.y - 34, 'Eek!', '#ff9a8a', 1); if (!quiet('eek', .1)) tone(900, 500, .14, 'square', .03); break; }
      }
      if (q.n >= q.L.length) sceneWon(0, 0);
    },
    show: q => `${q.n}/${q.L.length}`, low(q) { jobRing(0, 16, 78, q.L.some(c => c.st === 1), q.n / q.L.length, '#ffd23f'); },
    list(q, L) { L.push([24, 7, -1]); q.L.forEach((c, i) => c.st < 2 && L.push([c.y + 16, 7, i])); },
    draw(q, i) { if (i < 0) { shadow(0, 28, 46); put('obook', 104, 0, -6 - (calm ? 0 : Math.abs(Math.sin(W.time * 2)) * 4)); return; } const c = q.L[i], on = c.st === 1, u = c.run && !calm ? Math.abs(Math.sin(W.time * 13 + i)) * 6 : 0; shadow(c.x, c.y + 19, 13); if (!on && !calm) gleam(c.x, c.y - 4, 30); put(c.id + (c.run ? '@w' + Math.floor(W.time * 9 + i) % 4 : ''), 42, c.x, c.y - u, { flip: c.f || 1, white: '#fff6df' }); put(c.id + (c.run ? '@w' + Math.floor(W.time * 9 + i) % 4 : ''), 42, c.x, c.y - u, { flip: c.f || 1, a: on ? .55 : .24 }); if (!on) say1('?', c.x, c.y - 34); },
    top(q) { const go = q.L.some(c => c.st === 1), [b, d] = go && !q.L.some(c => c.st === 0 && hyp(c.x - W.p.x, c.y - W.p.y) < 260) ? [{ x: 0, y: 0 }, hyp(W.p.x, W.p.y)] : near1(q.L.filter(c => c.st === 0)); if (b && d > 120) wayTo(b.x, b.y, b.id ? '#fff6df' : '#ffd23f'); } },
  wyrm: { name: 'Book Wyrm', s: 'It swallowed the page. Get it back', ic: 'wyrm', won: 'Page recovered',
    start: o => ({ two: o.two || 0, t: 1.2, up: 0 }),
    step(q, dt) { const L = W.foes.filter(e => e.id === 'wyrm' && !e.dead); if (!q.up) { if ((q.t -= dt) > 0) return; q.up = 1; for (let i = 0; i <= q.two; i++) { const a = rnd(TAU); spawnFoe('wyrm', Math.cos(a) * 330, Math.sin(a) * 330); const e = W.foes.at(-1); if (q.two) e.hp = e.hp0 *= .62; e.t = 1.2 + i * 1.5; ring(e.x, e.y, 150, '#8fd05f', .5); puff(e.x, e.y, '#fff6df', 20); } jolt(8); S.big(); return; } if (!L.length) sceneWon(); },
    show: q => '' },
};
const sceneTip = r => { const s = sceneNow(r); return s && (s[0] === 'rival' ? { ...SCENES.rival, s: `Beat ${CHARS[STORY[r.story].star].name}`, ic: STORY[r.story].star } : s[0] === 'boss' ? { name: isEnd(r) ? 'Final Edit' : 'Showdown', s: isEnd(r) ? 'His own eraser hurts him too' : 'Beat the boss to win the page back', ic: bossOf(r) } : SCENES[s[0]]); };
function startScene() { const s = sceneNow(); if (!s || s[0] === 'boss') return null; W.wantN = W.shrineN = 9; W.t = 45; return { k: s[0], end: 0, ...SCENES[s[0]].start(s[1] || {}) }; }
const goodScene = (r, f) => { const s = sceneNow(r); return !!s && (s[0] === 'boss' ? goodEd(f.ed) : f.job?.k === s[0] && ['L', 'S', 'w', 'way'].every(k => SCENES_SHAPE[s[0]].includes(k) === Array.isArray(f.job[k]))); };
const SCENES_SHAPE = { pages: 'L', spell: 'Lw', draw: 'L', erase: 'S', lost: ['L', 'way'], wyrm: '' };

/* ---------- cục tẩy: báo trước một dải, rồi quét qua. Quái và người trong dải đều dính ---------- */
const swipe = (x, y, a, wait = 0) => ({ x: Math.round(x), y: Math.round(y), a, t: SWIPE_T[0] + wait, w: wait, u: 0 }), SWIPE_L = R * 1.25;
function stepSwipes(L, old, dt) { // trả về số quái vừa bị xoá
  let n = 0; for (const s of L) {
    if (s.t > 0) { s.t -= dt; if (s.t <= 0 && !quiet('wipe', .1)) { S.boom(); jolt(s.mine ? 2 : 5); } continue; }
    const c = Math.cos(s.a), k = Math.sin(s.a), u0 = s.u; s.u += dt / SWIPE_T[1]; const a = (-1 + 2 * u0) * SWIPE_L - 60, b = (-1 + 2 * s.u) * SWIPE_L + 40, hit = (q, r) => { const dx = q.x - s.x, dy = q.y - s.y, l = dx * c + dy * k; return l > a && l < b && Math.abs(-dx * k + dy * c) < SWIPE_W + r; };
    for (const e of W.foes) if (!e.dead && !(e.down > 0) && !(s.hit ||= []).includes(e.uid ||= Math.round(rnd(1e9))) && hit(e, e.r * .4)) { s.hit.push(e.uid); if (s.mine) hurtFoe(e, 52 * ultD(), c * 520, k * 520, { dot: 1, c: '#ffe9a8' }); else if (e.f.boss || e.f.elite) hurtFoe(e, e.hp0 * (e.id === 'editor' ? .03 : e.f.boss ? .015 : .25), c * 400, k * 400, { dot: 1, c: '#fff' }); else { n++; e.draft = 0; e.rose = 1; hurtFoe(e, e.hp0 * 9, c * 500, k * 500, { dot: 1, c: '#fff', big: 0 }); puff(e.x, e.y, '#ffb8c8', 6); } }
    if (!s.mine && hit(W.p, 8)) hurtMe(foeDmg(8), ['eraser', 'a giant eraser']); if (s.u >= 1) old.push({ x: s.x, y: s.y, a: s.a, t: 3 });
  }
  for (const o of old) o.t -= dt; for (let i = old.length; i--;) if (old[i].t <= 0) old.splice(i, 1); for (let i = L.length; i--;) if (L[i].u >= 1) L.splice(i, 1); return n;
}
const inDisc = f => { cx.save(); cx.beginPath(); cx.arc(0, 0, R + 4, 0, TAU); cx.clip(); f(); cx.restore(); };
function drawSwipesLow(L, old) { if (L.length + old.length) inDisc(() => {
  for (const o of old) { cx.save(); cx.translate(o.x, o.y); cx.rotate(o.a); cx.globalAlpha = Math.min(.5, o.t * .3); cx.fillStyle = '#fffaf0'; cx.fillRect(-2 * R, -SWIPE_W, 4 * R, SWIPE_W * 2); cx.restore(); }
  for (const s of L) { cx.save(); cx.translate(s.x, s.y); cx.rotate(s.a); const on = s.t <= 0, q = on ? 1 : clamp(1 - s.t / SWIPE_T[0], 0, 1), l = on ? (-1 + 2 * s.u) * SWIPE_L : 0; if (on) { cx.globalAlpha = .62; cx.fillStyle = '#fffaf0'; cx.fillRect(-2 * R, -SWIPE_W, l + 2 * R, SWIPE_W * 2); } if (!(s.t > SWIPE_T[0])) { cx.globalAlpha = on ? .3 : .16 + q * .22; cx.fillStyle = s.mine ? '#ffd23f' : '#ff6a8a'; cx.fillRect(on ? l : -2 * R, -SWIPE_W * (on ? 1 : .3 + .7 * q), 4 * R, SWIPE_W * 2 * (on ? 1 : .3 + .7 * q)); cx.globalAlpha = .95; cx.strokeStyle = '#fff'; cx.lineWidth = 4; cx.setLineDash([22, 14]); cx.beginPath(); cx.moveTo(-2 * R, -SWIPE_W); cx.lineTo(2 * R, -SWIPE_W); cx.moveTo(-2 * R, SWIPE_W); cx.lineTo(2 * R, SWIPE_W); cx.stroke(); cx.setLineDash([]); if (!on) { cx.fillStyle = '#fff'; cx.globalAlpha = .5 + .4 * Math.sin(W.time * 14); for (let i = -3; i <= 3; i++) { const x = i * 170; cx.beginPath(); cx.moveTo(x - 14, -22); cx.lineTo(x + 14, 0); cx.lineTo(x - 14, 22); cx.lineTo(x - 4, 0); cx.fill(); } } } cx.restore(); }
}); }
function drawSwipesTop(L) { for (const s of L) { if (s.t > 0) continue; const l = (-1 + 2 * s.u) * SWIPE_L, x = s.x + Math.cos(s.a) * l, y = s.y + Math.sin(s.a) * l; if (hyp(x, y) > R * 1.3) continue; const j = calm ? 0 : Math.sin(W.time * 60) * 6; cx.save(); cx.translate(x, y); cx.rotate(s.a); shadow(0, 30, 90); put(s.mine ? 't_rub' : 'eraser', 178, 8, j, { rot: -.12 }); cx.restore(); if (W.fx.length < 220) puff(x - Math.cos(s.a) * 60 + rnd(-50, 50), y - Math.sin(s.a) * 60 + rnd(-50, 50), '#ffb8c8', 2); } }

/* ---------- vẽ vặt ---------- */
const gleam = (x, y, r) => { cx.globalAlpha = .34 + (calm ? 0 : Math.sin(W.time * 5 + x) * .1); cx.fillStyle = '#ffe9a8'; cx.beginPath(); cx.arc(x, y, r, 0, TAU); cx.fill(); cx.globalAlpha = 1; };
const say1 = (s, x, y) => { cx.font = '900 26px "Jersey 20","Handjet",Impact,sans-serif'; cx.textAlign = 'center'; cx.lineJoin = 'round'; cx.lineWidth = 6; cx.strokeStyle = INK; cx.strokeText(s, x, y); cx.fillStyle = '#ffe15a'; cx.fillText(s, x, y); };
function letterAt(x, y, c, z, on) { // ô chữ nằm trên sân, chữ kế tiếp thì vàng
  const h = z / 2; cx.fillStyle = '#4a240f55'; cx.fillRect(x - h + 3, y - h + 8, z, z); cx.fillStyle = INK; cx.fillRect(x - h - 3, y - h - 3, z + 6, z + 8); cx.fillStyle = on ? '#c88a1a' : '#b8a27a'; cx.fillRect(x - h, y - h, z, z + 2); cx.fillStyle = on ? '#ffd23f' : '#fff3d0'; cx.fillRect(x - h, y - h, z, z - 4); cx.fillStyle = on ? '#fff0a8' : '#ffffff'; cx.fillRect(x - h, y - h, z, 4);
  if (on && !calm) { cx.globalAlpha = .5 + .4 * Math.sin(W.time * 7); cx.strokeStyle = '#ffd23f'; cx.lineWidth = 4; cx.strokeRect(x - h - 8, y - h - 8, z + 16, z + 18); cx.globalAlpha = 1; } cx.font = `900 ${Math.round(z * .86)}px "Handjet",Impact,sans-serif`; cx.textAlign = 'center'; cx.fillStyle = INK; cx.fillText(c, x, y + z * .25);
}

/* ---------- quái của truyện ---------- */
// Rough Draft: con quái mới phác thảo, hạ xong thì hiện nguyên hình đánh tiếp một lần
const draftIn = e => { if (e.id === 'typo') e.ch ||= pick([...'DELETE']); if (isStory(G.run) && !G.run.vil && !W.boss && !e.f.elite && !e.f.boss && !e.f.tale && !e.mut && !e.gang && Math.random() < .28) { e.draft = 1; e.hp = e.hp0 *= .55; } };
function inkIn(e) { if (!e.draft) return false; e.draft = 0; e.hp = e.hp0; e.down = .55; e.rose = 1; e.burn = e.psn = e.bld = e.shk = e.ice = 0; puff(e.x, e.y, '#5a4ad8', 8); if (!quiet('ink', .15)) tone(300, 620, .14, 'square', .02); return true; }
Object.assign(FOES, {
  typo: { name: 'Typo', s: 'A letter you should not have stepped on', hp: 26, spd: 118, dmg: 7, r: 19, size: 54, cash: 1, k: 1.1, tale: 1 },
  nibble: { name: 'Bookworm', s: 'Eats loose pages. Squash it to get them back', hp: 30, spd: 92, dmg: 5, r: 20, size: 58, cash: 2, k: 1.1, mind: 'nibble', tale: 1 },
  wyrm: { name: 'Book Wyrm', s: 'Dives under the page and comes up below you', hp: 780, spd: 132, dmg: 10, r: 36, size: 112, cash: 30, elite: 1, champ: 1, k: 1.15, mind: 'wyrm', tale: 1 },
});
Object.assign(FOECOL, { typo: '#fff3d0', nibble: '#a8d85a', wyrm: '#7ab84a' });
PACK.nibble = (e, d, ux, uy) => { // tìm tờ giấy gần nhất mà ăn, no rồi thì lánh xa người chơi
  const q = W.job?.k === 'pages' ? W.job : null; if (!q || e.page) { const l = hyp(e.x, e.y); return !e.page ? 0 : l > R - 90 ? [(-e.x / l - uy) * .8, (-e.y / l + ux) * .8, .9] : [-ux, -uy, .9]; } let b = null, bd = 1e9; for (const g of q.L) { const l = hyp(g.x - e.x, g.y - e.y); if (l < bd) { bd = l; b = g; } } if (!b) return 0;
  if (bd < 26) { q.L = q.L.filter(g => g !== b); e.page = 1; e.pop = .16; say(e.x, e.y - 30, 'Munch!', '#c8f08a', 1); if (!quiet('munch', .1)) tone(300, 180, .12, 'square', .04); return 0; } e.face = Math.sign(b.x - e.x) || 1; return [(b.x - e.x) / bd, (b.y - e.y) / bd, 1];
};
const WYRM_N = 8, WYRM_GAP = 22;
PACK.wyrm = (e, d, ux, uy, dt) => { // lượn quanh rồi lao; xen kẽ thì lặn xuống trồi lên dưới chân người chơi
  const p = W.p, way = e.way ||= []; if (!way.length || hyp(way[0][0] - e.x, way[0][1] - e.y) > 11) { way.unshift([Math.round(e.x), Math.round(e.y)]); if (way.length > WYRM_N * 2 + 2) way.length = WYRM_N * 2 + 2; }
  if (e.st === 1) { if (e.t <= 0) { e.st = 2; e.t = .75; } return [0, 0, 0]; }
  if (e.st === 2) { e.face = Math.sign(e.vx) || 1; if (e.t <= 0) { e.st = 0; e.t = 1.7; for (let i = -1; i <= 1; i++) shoot(e, Math.atan2(uy, ux) + i * .35, 190, 'scrap', e.dmg * .6); } return [e.vx, e.vy, 4.1]; }
  if (e.t <= 0 && d < 520) { e.n = (e.n || 0) + 1; if (e.n % 3 === 0) { const o = { x: p.x + (p.vx || 0) * .5, y: p.y + (p.vy || 0) * .5 }; keep(o, 70); e.dx = o.x; e.dy = o.y; e.down = 1.25; e.under = 1; danger(o.x, o.y, 92, 1.25, e.dmg * 1.4, { c: '#a8e05a', by: 'wyrm' }); puff(e.x, e.y, '#c8b48a', 16); if (!quiet('dig', .2)) tone(160, 60, .3, 'sawtooth', .05); return [0, 0, 0]; } e.st = 1; e.t = .8; e.vx = ux; e.vy = uy; return [0, 0, 0]; }
  const s = e.wob > 3 ? 1 : -1, k = clamp((d - 210) / 80, -1, 1), w = calm ? 0 : Math.sin(W.time * 5 + e.wob) * .5; return [ux * k - uy * (s + w) * .8, uy * k + ux * (s + w) * .8, 1];
};
// Lặn thì dùng luôn e.down (ngã): đang ngã thì không gì chạm tới được. Hết giờ, game.js gọi wyrmUp
function wyrmUp(e) { e.under = 0; e.x = e.dx; e.y = e.dy; e.way = []; ring(e.x, e.y, 130, '#8fd05f', .4); puff(e.x, e.y, '#fff6df', 18); jolt(8); S.boom(); for (let i = 0; i < 10; i++) shoot(e, i / 10 * TAU, 165, 'scrap', e.dmg * .6); e.t = 1.9; }
function drawInk(e, over) { // vẽ thêm cho quái của truyện: thân con sâu lớn, chữ trên mặt Typo, tờ giấy trong miệng sâu nhỏ
  if (!over) { if (e.id !== 'wyrm' || !e.way) return; for (let i = WYRM_N; i > 0; i--) { const w = e.way[Math.min(e.way.length - 1, i * 2)]; if (!w) continue; const z = 78 - i * 5; shadow(w[0], w[1] + z * .42, z * .34); put('wseg', z, w[0], w[1] + 6 - (calm ? 0 : Math.abs(Math.sin(W.time * 6 - i * .8)) * 5)); if (e.flash > 0) put('wseg', z, w[0], w[1] + 6, { white: 1, a: .5 }); } return; }
  if (e.ch) { cx.font = '900 27px "Handjet",Impact,sans-serif'; cx.textAlign = 'center'; cx.fillStyle = INK; cx.fillText(e.ch, e.x, e.y + 13); } if (e.page) put('page', 26, e.x + e.face * 20, e.y - 6, { rot: .3 * e.face });
}
BEAST.typo = { w: 56, h: 58, foot: 52, draw(p, o) { // ô chữ nổi giận: mặt giấy, lông mày chau, hai chân chạy
  const s = SW[o.f], u = UP[o.f] > 1 ? 1 : 0; p.fill('#3a3450', C(16 + s * 2, 42, 23 + s * 2, 42, 24 + s * 2, 51, 15 + s * 2, 51)); p.fill('#3a3450', C(33 - s * 2, 42, 40 - s * 2, 42, 42 - s * 2, 51, 32 - s * 2, 51)); p.dy = -u;
  p.fill('#d8bf8a', P(8, 12, 48, 12, 48, 46, 8, 46)); p.fill('#fff3d0', P(8, 12, 48, 12, 48, 42, 8, 42)); for (const x of [18, 33]) p.map(x, 14, { k: '#1c1420', w: '#ffffff', r: '#e8413a' }, o.a ? ['rr..', '.rrr', 'wkkw', 'wkkw'] : ['rr..', 'wrrw', 'wkkw', 'wwww']);
  p.fill('#e8413a', P(4, 24, 9, 22, 9, 32, 3, 30)); p.fill('#e8413a', P(47, 22, 53, 24, 53, 31, 47, 32)); p.dy = 0; } };
BEAST.nibble = { w: 70, h: 56, foot: 51, draw(p, o) { // mọt sách: thân bốn đốt, kính tròn, răng thỏ
  const b = [0, 2, 3, 1][o.f], g = '#a8d85a', d = '#7ab83a'; p.fill(d, E(12, 43, 7, 6.5), { soft: 1 }); p.fill(g, E(22, 41 - b, 8, 8), { soft: 1 }); p.fill(d, E(33, 41 - (3 - b) * .6, 8.5, 9), { soft: 1 }); p.fill(g, C(36, 14, 48, 9, 60, 14, 63, 27, 57, 40, 44, 43, 35, 34), { soft: 1 }); p.fill('#e8f8b0', C(42, 34, 52, 31, 58, 35, 51, 41, 43, 40), { line: 0 });
  p.fill(d, C(42, 11, 38, 2, 42, 1, 46, 10)); p.fill(d, C(54, 11, 57, 2, 61, 3, 58, 12)); p.dot('#ffe15a', 39, 2, 40, 1, 59, 2, 60, 3);
  for (const x of [45, 57]) { p.fill('#3a2a4a', E(x, 22, 7, 7)); p.fill('#e8f8ff', E(x, 22, 4.8, 4.8), { line: 0 }); p.fill('#1c1420', E(x + 1, o.a ? 22 : 23, 2, 2.4), { line: 0, flat: 1 }); p.dot('#ffffff', x - 2, 19, x - 1, 19); } p.row('#fffdf4', 49, 33, 3, o.a ? 6 : 4).row('#fffdf4', 53, 33, 3, o.a ? 6 : 4).row('#3a5a1a', 47, 32, 11); } };
BEAST.wyrm = { w: 104, h: 92, foot: 84, draw(p, o) { // đầu con sâu rồng: sừng là hai cây bút chì, kính một mắt, hàm há là quyển sách mở
  const u = SW[o.f], g = '#7ab84a', d = '#4f8a34', a = o.a ? 5 : 0; p.fill('#ffb83a', P(26, 24, 12, 4, 18, 1, 36, 20)); p.fill('#ffe2b0', P(12, 4, 18, 1, 9, -2 + 3), { line: 0 }); p.fill('#ffb83a', P(58, 20, 72, 2, 78, 6, 66, 25)); p.dot('#2a1a2a', 13, 2, 14, 2, 75, 3, 76, 3);
  p.fill(d, C(8, 52, 2, 36, 12, 30, 22, 40)); p.fill(d, C(10, 66, 0, 58, 8, 50, 20, 56)); p.fill(g, C(14, 34, 28, 18, 54, 14, 76, 24, 86, 42, 78, 54, 46, 58, 24, 74, 12, 58), { soft: 1 }); p.fill('#d8f0a0', C(30, 60 + a, 60, 58 + a, 88, 56 + a, 84, 72 + a, 58, 80 + a, 32, 78 + a), { soft: 1 }); p.fill('#8a2a3a', C(40, 54, 86, 48, 90, 56 + a, 60, 62 + a, 38, 64 + a));
  for (let i = 0; i < 6; i++) p.fill('#fff6df', P(46 + i * 7, 52 - i * .6, 52 + i * 7, 51 - i * .6, 49 + i * 7, 58 - i * .5 + a * .3)); for (let i = 0; i < 5; i++) p.fill('#fff6df', P(48 + i * 7, 64 + a - i, 54 + i * 7, 63 + a - i, 51 + i * 7, 57 + a - i)); p.fill(g, C(72, 26, 88, 26, 98, 36, 96, 48, 82, 50, 74, 42), { soft: 1 }); p.dot('#2f5a20', 90, 34, 91, 34, 94, 38, 95, 38);
  p.fill('#3a2a4a', E(58, 32, 12, 12)); p.fill('#fffdf0', E(58, 32, 9, 9), { line: 0 }); p.fill(o.a ? '#e8413a' : '#c8501e', E(61, 33, 4.4, 5), { line: 0 }); p.row('#1c0a14', 61, 29, 2, 9); p.dot('#ffffff', 54, 27, 55, 27, 54, 28); p.fill(d, P(44, 18, 72, 24, 70, 28, 46, 23)); for (let i = 0; i < 5; i++) p.dot('#c8f08a', 22 + i * 5, 38 + i % 2 * 4, 23 + i * 5, 38 + i % 2 * 4); p.dy = u ? 0 : 0; } };
Object.assign(ART, {
  page: [['#fff6df', 'M-28 -40H16L30 -26V34L20 28L10 38L0 28L-10 38L-19 28L-28 36Z', 6], ['#d8c498', 'M16 -40V-26H30Z', 5], [N, 'M-17 -24H6M-17 -12H18M-17 0H18M-17 12H12', 5, '#9a8a6a'], ['#e8413a', 'M-17 18H2V22H-17Z', 0]],
  scrap: [['#fff6df', 'M-30 -22L10 -34L34 -8L20 28L-14 34L-34 10Z', 7], [N, 'M-16 -10L14 -18M-18 4L18 -4M-12 18L12 12', 5, '#9a8a6a']],
  obook: [['#8a3a2a', 'M-50 -16Q-24 -28 0 -14Q24 -28 50 -16V32Q24 20 0 36Q-24 20 -50 32Z', 7], ['#fff6df', 'M-43 -24Q-22 -36 0 -20V24Q-22 12 -43 22Z', 5], ['#fffdf4', 'M43 -24Q22 -36 0 -20V24Q22 12 43 22Z', 5], [N, 'M-34 -14Q-22 -20 -9 -12M-34 -4Q-22 -10 -9 -2M-34 6Q-22 0 -9 8M34 4Q22 -2 9 6', 4, '#b8a47a'], ['#4fb0d8', 'M12 -16Q24 -24 34 -18V-4Q24 -10 12 -2Z', 0]],
  pencil: [['#ffb83a', 'M-10 20L20 -34L36 -25L6 29Z', 6], ['#ff8aa0', 'M20 -34L26 -45Q38 -46 42 -36L36 -25Z', 6], ['#ffe2b0', 'M-10 20L6 29L-14 44Z', 5], [INK, 'M-14 44L-12 33L-5 37Z', 0], [N, 'M-2 24L28 -30', 4, '#e8901e']],
  eraser: [['#ff8aa8', 'M-46 -20Q-46 -34 -32 -34H40Q48 -34 48 -24V22Q48 34 36 34H-34Q-46 34 -46 22Z', 7], ['#ffc0d0', 'M-40 -26H40V-14H-40Z', 0], ['#3f6ad8', 'M-12 -34H40Q48 -34 48 -24V22Q48 34 36 34H-12Z', 6], ['#fff8ea', 'M0 -34H12V34H0Z', 0], ['#8fb0ff', 'M18 -26H40V-18H18Z', 0]],
  tile: [['#d8bf8a', rr(-38, -36, 76, 76, 6), 7], ['#fff3d0', rr(-34, -34, 68, 62, 4), 0], [INK, 'M-20 20L-6 -24H6L20 20H9L6 9H-6L-9 20ZM-3 0H3L0 -12Z', 0]],
  wseg: [['#4f8a34', el(0, 0, 44, 40), 7], ['#7ab84a', el(-4, -8, 34, 27), 0], ['#d8f0a0', 'M-30 20Q0 6 30 20Q18 40 0 40Q-18 40 -30 20Z', 0], ['#b8483a', 'M-9 -46H9V-26H-9Z', 5], ['#ffd23f', 'M-9 -38H9V-34H-9Z', 0]],
  footnote: [[N, 'M0 -40V8M-22 -28L22 -4M22 -28L-22 -4', 22, INK], [N, 'M0 -40V8M-22 -28L22 -4M22 -28L-22 -4', 13, '#ffd23f'], [INK, el(-6, -18, 4), 0], [INK, el(7, -18, 4), 0], [N, 'M-8 14V28M8 14V28', 5, INK], ['#e8413a', 'M-22 28H-4V40H-24Z', 5], ['#e8413a', 'M4 28H22L24 40H4Z', 5]],
});

/* ---------- vào truyện, qua cảnh, xong chương ---------- */
let storyAs = '', storyAt = 0;
const storyHero = i => storyAs && (ownsHero(storyAs) || storyAs === STORY[i].star) ? storyAs : STORY[i].star;
function playStory(i, char = storyHero(i)) { const t = STORY[i]; if (!t || !pageOpen(i)) return; if (t.vil) return playFlip(i); const lv = t.from >= 7 ? i > 8 ? 3 : 2 : t.from >= 4 ? 2 : 1; stageRun({ ...t, char, tw: [], guns: [CHARS[char].gun + lv, ...t.guns] }, { story: i }); }
function payStory(r) { const i = r.story; if (r.taleWon || pageWon(i)) return 0; r.taleWon = 1; flag('story', i); const c = STORY[i].coin; tally('earned', c); r.coins += c; return c; }
const pageNo = i => { const f = STORY[i].flip; return i === LAST_FLIP ? 'Last page' : f === undefined ? `Page ${i + 1}` : `Page ${f + 1}, the other side`; }; // số trang để hiện, trang của trùm mang số trang gốc
const storyPips = r => { const t = STORY[r.story]; return `<div class="pips rushp" role="img" aria-label="${pageNo(r.story)}, scene ${r.wave - t.from + 1} of ${t.sc.length}">${t.sc.map(([k], i) => { const w = t.from + i; return `<img class="${w < r.wave ? 'gone' : w === r.wave ? 'now' : ''}" src="${iconURL(k === 'boss' ? storyBoss(t) : k === 'rival' ? t.star : SCENES[k].ic, 60)}" alt="">`; }).join('')}</div>`; };
function tellScene() { const q = sceneTip(G.run); if (q && !G.manual) { news.unshift({ ic: 'footnote', name: q.name, s: q.s }); if (!newsT) tellNews(); } }

/* ---------- màn hình ---------- */
const pageArt = (i, who, on = pageWon(i)) => { const t = STORY[i]; return `<div class="scene ${on ? '' : 'blank'}"><img class="view" src="${mapThumb(t.map)}" alt="">${who ? `<img class="who" src="${iconURL(who)}" alt="">` : ''}</div>`; };
const storyBtn = () => { const n = pageCount(); return `<button class="cups storyb" data-act="story">${ic('page')}Story${n < PAGES12 ? `<small>${n}/${PAGES12}</small>` : pageWon(THE_END) ? ic('i_check', 'Story finished') : ic('redpen', 'One chapter left')}</button>`; };
const veilOn = () => { $('daily').hidden = false; $('start').inert = true; };
function openStory() {
  if (storySide === 'vil' && inOnIt()) return openFlips(); const n = pageCount(); $('daily').innerHTML = `<div class="card tall story"><button class="x" data-act="undaily" aria-label="Close">${XX}</button>${storyTabs('hero')}<h2>The Missing Pages</h2><p class="date">${n ? pageWon(THE_END) ? 'Every story has its page back' : `${n} of ${PAGES12} pages found` : 'Something is erasing the folk tales'}</p><div class="pgs">${STORY.slice(0, PAGES12).map((t, i) => { const o = pageOpen(i), w = pageWon(i); return `<button data-page1="${i}" class="${w ? 'won' : o ? 'next' : ''}" ${o ? '' : 'disabled'} aria-label="Page ${i + 1}: ${o ? t.name : 'locked'}">${pageArt(i)}<b>${i + 1}</b>${w ? ic('i_check', 'Found') : o ? '' : ic('i_lock', 'Locked')}</button>`; }).join('')}${endTile()}</div></div>`;
  veilOn(); ($('daily').querySelector('.pgs .next') || $('daily').querySelector('.x')).focus({ preventScroll: true });
}
function openPage(i, keep) {
  const t = STORY[i]; if (t?.vil) return openFlip(i); if (!t || !pageOpen(i)) return; storyAt = i; const me = storyHero(i), w = pageWon(i), L = [t.star, ...Object.keys(CHARS).filter(k => k !== t.star && ownsHero(k))], at = keep ? $('daily').querySelector('.crew')?.scrollLeft : 0;
  $('daily').innerHTML = `<div class="card one page"><button class="x" data-act="story" aria-label="Back">‹</button><p class="date">${t.last ? 'Last page' : `Page ${i + 1}`}</p><h2>${t.name}</h2>${t.last ? endArt(me) : pageArt(i, me)}<p class="tale">${w ? t.z : t.a}</p>
    <ul class="twists goals">${t.sc.map(([k]) => { const q = k === 'boss' ? { ic: storyBoss(t), name: FOES[storyBoss(t)].name, s: FOES[storyBoss(t)].s } : SCENES[k]; return `<li>${img(q.ic, 100)}<span><b>${q.name}</b>${q.s}</span></li>`; }).join('')}</ul>
    <div class="crew" role="group" aria-label="Hero">${L.map(k => `<button data-as="${k}" class="${k === me ? 'on' : ''}" aria-pressed="${k === me}" aria-label="${CHARS[k].name}${k === t.star ? ', guest star' : ''}">${img(k, 60)}${k === t.star ? ic('o_star', 'Guest star') : ''}</button>`).join('')}</div>
    <button class="gold go" data-tellpage="${i}">${PLAY}Play as ${CHARS[me].name}</button><p class="prize ${w ? 'done' : ''}">${w ? `${ic('i_check')}Page found` : `First win ${ic('coin', 'coins')}+${t.coin}`}</p>${RUN.run ? '<p class="warn">Your saved run will be replaced</p>' : ''}</div>`;
  veilOn(); if (keep) { $('daily').querySelector('.crew').scrollLeft = at; $('daily').querySelector('.crew .on').focus({ preventScroll: true }); } else $('daily').querySelector('.go').focus({ preventScroll: true });
}
function storyOver(kind) { // cuối chương: tranh trang sách tô màu lại dần
  const r = G.run, i = r.story, t = STORY[i], win = kind === 'won', fresh = win && !pageWon(i); G.phase = 'end'; setRun(null); if (win) earn(10); const gift = win ? payStory(r) : 0; saveMeta(); checkAch(); const by = win || !r.by ? 0 : Array.isArray(r.by) ? r.by : FOES[r.by] ? [r.by, foeCalled(r.by)] : 0, more = win && (t.vil ? nextFlip(i) >= 0 : i < THE_END);
  if (win && t.last) return curtain(r, gift); if (win && i === LAST_FLIP) return flipCurtain(r, gift); $('end').innerHTML = `<div class="card pgend ${win ? 'win' : ''}"><p class="date">${t.last ? 'Last page' : pageNo(i)}</p><h2>${win ? t.vil ? 'Case closed!' : 'Page found!' : t.last ? 'Cut!' : t.vil ? 'Typical.' : 'Page lost'}</h2><div class="wipe ${win ? fresh ? 'fresh' : 'full' : ''}">${pageArt(i, t.vil ? '' : lookOf(r), false)}${win ? pageArt(i, t.vil ? '' : lookOf(r), true) : ''}</div><p class="tale">${win ? t.z : by ? `Stopped by ${by[1]}.` : t.a}</p>${storyPips(r)}<p class="haul">${ic('coin', 'Coins')}+${r.coins}<span>${ic('i_dmg', t.vil ? 'Scared off' : 'Monsters defeated')}${r.kills}</span></p>${questRow()}
    ${win ? `<button class="gold" data-act="${more ? 'nextpage' : 'story1'}">${PLAY}${more ? t.vil ? 'Next villain' : 'Next page' : 'All pages'}</button>` : `<button class="gold" data-act="again">${PLAY}Try again</button>`}<div class="row">${win && !more ? '<button data-act="again">Play again</button>' : '<button data-act="story1">All pages</button>'}<button data-act="home">${HOME}Main menu</button></div></div>`; show('end'); $('end').querySelector('button').focus();
}
function storyTap(d) { // các nút của truyện. Trả về true nếu đã xử lý
  if (flipTap(d)) return true; if (d.hol) { S.buy(); openHols(d.hol); $('daily').querySelector('.hgrid .on').focus({ preventScroll: true }); return true; } if (d.page1) { S.buy(); openPage(+d.page1); return true; } if (d.as) { storyAs = d.as; S.buy(); openPage(storyAt, 1); return true; } if (d.tellpage) { playStory(+d.tellpage); return true; } return false;
}
