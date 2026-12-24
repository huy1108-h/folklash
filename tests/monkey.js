// Bấm loạn: chọn bừa nút đang thấy, gõ phím bừa, chạy bừa, trên 4 cỡ máy. Bắt lỗi, màn hình kẹt, nút bị che. Chạy: node tests/run.js monkey <giây>
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(), T = +(process.argv[2] || 60) * 1000, odd = {}, seen = {}; let clicks = 0; const note = (k, x) => { (odd[k] ||= []).push(x); };
  await Promise.all([[1280, 720], [390, 844], [844, 390], [360, 640]].map(async ([w, h], wi) => {
    const t0 = Date.now(); let trail = [];
    while (Date.now() - t0 < T) {
      const c = await b.newContext({ viewport: { width: w, height: h } }), p = await c.newPage(); let dead = 0;
      p.on('pageerror', e => { note('LOI ' + e.message.slice(0, 120), trail.slice(-8).join(' > ') + ' @ ' + (e.stack.split('\n')[1] || '').trim()); dead = 1; });
      await p.goto(process.env.GAME_URL); await p.waitForTimeout(350); trail = [];
      await p.evaluate(rich => { if (rich) { META.st.earned = 9999; for (const h in HERO_PRICE) META.own[h] = 1; for (const m in MAPS) META.maps[m] = 1; META.st.boss = { holy: 1, jotun: 1, anubis: 1 }; } drawStart(); }, Math.random() < .7);
      if (Math.random() < .8) trail.push('SEED ' + await p.evaluate(() => { // vào thẳng giữa ván, nơi khỉ khó tự mò tới
        const pk = L => L[Math.floor(Math.random() * L.length)], ch = pk(Object.keys(CHARS)), mp = pk(Object.keys(MAPS)), rush = Math.random() < .15; META.st.waves = Math.max(9, META.st.waves || 0); if (rush) newRush(ch); else newRun(ch, mp, Math.floor(Math.random() * 6)); let r = G.run; if (Math.random() < .2) { STORY.forEach((t, i) => { flag('story', i); if (t.vil && Math.random() < .6) META.own['flip_' + t.vil] = 1; }); flag('secret', 'knock'); const i = STORY.findIndex((t, i) => isFlip(i) && flipOpen(i)); if (i >= 0) { playStory(i); return 'trum ' + G.run.vil; } }
        if (!rush) { r.wave = pk([1, 2, 3, 5, 6, 7, 8, 8]); r.cash = 400; r.weapons = Array.from({ length: 5 }, () => ({ id: pk(BASE_GUNS), lv: 1 + Math.floor(Math.random() * 3) })); r.relics = [pk(Object.keys(RELICS))]; rollOffers(r); if (Math.random() < .5) openShop(); else go(); } return ch + ' ' + mp + (rush ? ' rush' : '') + ' w' + r.wave; }));
      let still = 0;
      for (let i = 0; i < 90 && !dead && Date.now() - t0 < T; i++) {
        const r = await p.evaluate(() => {
          const L = [...document.querySelectorAll('button,[role=button]')].filter(x => !x.disabled && !x.closest('[inert]') && x.checkVisibility({ visibilityProperty: true, opacityProperty: true })).map(x => { const r = x.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width, h: r.height, el: x }; }).filter(q => q.w > 4 && q.x > 0 && q.y > 0 && q.x < innerWidth && q.y < innerHeight);
          const vis = L.filter(q => q.el.contains(document.elementFromPoint(q.x, q.y))), dull = /pause|quit|home|leave|menu/i, go1 = vis.filter(q => !dull.test(q.el.dataset.act + q.el.id)), P = Math.random() < .85 && go1.length ? go1 : vis, q = P[Math.floor(Math.random() * P.length)], fight = G.phase === 'fight' && !G.paused;
          if (fight && Math.random() < .35) { W.t = Math.min(W.t, .5); if (W.boss) for (const e of W.foes) e.hp = 1; } if (fight && Math.random() < .04) { W.p.inv = 0; hurtMe(9999); }
          const S = G.run, nan = S && ![S.cash, S.wave, S.kills, S.hp ?? 1].every(isFinite) || W && ![W.p.x, W.p.y, W.p.hp].every(isFinite) || !isFinite(coins());
          const m = document.body.innerText.match(/.{0,30}(undefined|NaN|\[object|Infinity).{0,20}/), im = [...document.images].find(i => i.complete && !i.naturalWidth && !i.dataset.art && i.checkVisibility()), wide = L.map(q => q.el).find(e => e.scrollWidth > e.clientWidth + 10 && getComputedStyle(e).overflowX === 'visible' && !e.closest('.chars'));
          const ugly = m ? 'chu ' + m[0].replace(/\n/g, ' ') : im ? 'anh ' + im.src.slice(0, 60) : wide ? 'tran ' + innerWidth + ' ' + (wide.dataset.act || wide.className) + ' ' + wide.textContent.trim().slice(0, 40) + ' ' + wide.scrollWidth + '>' + wide.clientWidth : '';
          return { ugly, q: q && { x: q.x, y: q.y, n: (q.el.dataset.act || q.el.getAttribute('aria-label') || q.el.textContent).trim().slice(0, 24) }, n: vis.length, fight, phase: G.phase + (G.paused ? '/p' : ''), nan, run: S && [S.char, S.map, 'w' + S.wave].join(' ') };
        });
        const at = r.phase + (r.run ? ' w' + r.run.split('w').pop() : ''); seen[at] = (seen[at] || 0) + 1; if (r.ugly) note(r.ugly, w + 'x' + h + ' ' + r.phase); if (r.nan) note('NaN', r.run + ' ' + trail.slice(-6)); if (!r.n && !r.fight) { if (++still > 6) { note('KET ' + r.phase, w + 'x' + h + ' ' + r.run + ' | ' + trail.slice(-8).join(' > ')); break; } } else still = 0;
        const z = Math.random(); if (z < .12) { const k = ['Enter', 'Enter', 'Space', 'ArrowDown', 'ArrowRight', 'Tab', 'p'][Math.floor(Math.random() * 7)]; trail.push('[' + k + ']'); await p.keyboard.press(k); } else if (r.fight && z < .9) { const k = 'wasd'[Math.floor(Math.random() * 4)]; await p.keyboard.down(k); await p.waitForTimeout(160); await p.keyboard.up(k); }
        else if (z > .985) { trail.push('RELOAD'); await p.reload(); await p.waitForTimeout(300); } else if (r.q) { trail.push(r.q.n); await p.mouse.click(r.q.x, r.q.y, { clickCount: 1 }); if (Math.random() < .2) await p.mouse.click(r.q.x, r.q.y); clicks++; } await p.waitForTimeout(40);
      }
      await c.close();
    }
  }));
  console.log(clicks, 'lần bấm,', 'đã qua:', JSON.stringify(seen), '\n' + (Object.keys(odd).length ? 'SAI\n' + Object.entries(odd).map(([k, v]) => v.length + 'x ' + k + '\n   ' + v[0]).join('\n') : 'sạch')); await b.close();
})();
