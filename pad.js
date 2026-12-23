// Tay cầm và phím mũi tên. Menu: đi qua các nút theo hướng. Trận: cần trái để chạy, A tung tuyệt chiêu, Start tạm dừng.
const layer = () => { for (const id of ['info', 'sets', 'pause', 'daily', 'pets', 'end', 'talent', 'shop', 'ach', 'maps', 'menu', 'start']) if (!$(id).hidden) return $(id); return null; };
function navMove(dx, dy) { // sang nút gần nhất theo hướng bấm; trả về false nếu hướng đó hết nút
  const box = layer(); if (!box) return false; const L = [...box.querySelectorAll('button')].filter(b => !b.disabled && !b.closest('[inert]') && b.offsetParent !== null), on = document.activeElement;
  if (!L.length) return false; const go = b => { b.focus({ preventScroll: true }); b.scrollIntoView({ block: 'nearest', inline: 'nearest' }); return true; };
  if (!box.contains(on) || !L.includes(on)) return go(box.querySelector('button.gold:not([disabled]), button.go:not([disabled])') || L[0]);
  const a = on.getBoundingClientRect(), ax = a.left + a.width / 2, ay = a.top + a.height / 2; let best = null, bs = 1e9;
  for (const b of L) { if (b === on) continue; const r = b.getBoundingClientRect(), bx = r.left + r.width / 2, by = r.top + r.height / 2, along = (bx - ax) * dx + (by - ay) * dy; const edge = dx ? (dx > 0 ? r.left - a.right : a.left - r.right) : (dy > 0 ? r.top - a.bottom : a.top - r.bottom); if (along <= 2 || edge < -8) continue; const side = dx ? Math.max(0, r.top - a.bottom, a.top - r.bottom) * 3 + Math.abs(by - ay) * .4 : Math.max(0, r.left - a.right, a.left - r.right) * 2 + Math.abs(bx - ax) * .4, s = Math.max(0, edge) + side; if (s < bs) { bs = s; best = b; } }
  return best ? go(best) : false;
}
const PAD = { was: [], dir: '', next: 0, hits: 0, off: false };
const padKey = code => !dispatchEvent(new KeyboardEvent('keydown', { code, cancelable: true })); // true nếu có ai nhận phím
function pollPad(t) {
  if (PAD.off) return; let g; try { g = [...navigator.getGamepads()].find(q => q?.connected); } catch { PAD.off = true; return; }
  if (!g) { input.pad = null; return; } const on = i => !!g.buttons[i]?.pressed, B = g.buttons.map((_, i) => on(i)), hit = i => B[i] && !PAD.was[i], fight = G.phase === 'fight' && !G.paused;
  let x = g.axes[0] || 0, y = g.axes[1] || 0; const m = Math.hypot(x, y); if (m < .24) x = y = 0; else if (m > 1) { x /= m; y /= m; } if (on(14)) x = -1; if (on(15)) x = 1; if (on(12)) y = -1; if (on(13)) y = 1;
  if (x || y || B.some(Boolean)) { document.body.classList.add('pad'); wakeAudio(); }
  input.pad = fight && (x || y) ? { x, y } : null;
  if (hit(9)) padKey('Escape');
  else if (fight) { if (hit(0) || hit(7)) castUlt(); if (W && W.hits !== PAD.hits) { if (W.hits > PAD.hits && !G.still) g.vibrationActuator?.playEffect?.('dual-rumble', { duration: 130, strongMagnitude: .5, weakMagnitude: .7 })?.catch?.(() => { }); PAD.hits = W.hits; } }
  else {
    const dir = Math.abs(x) < .5 && Math.abs(y) < .5 ? '' : Math.abs(x) > Math.abs(y) ? x > 0 ? 'ArrowRight' : 'ArrowLeft' : y > 0 ? 'ArrowDown' : 'ArrowUp';
    if (dir && (dir !== PAD.dir || t > PAD.next)) { PAD.next = t + (dir !== PAD.dir ? 330 : 130); if (!padKey(dir) && /Up|Down/.test(dir)) layer()?.scrollBy({ top: dir === 'ArrowDown' ? 150 : -150 }); } PAD.dir = dir;
    const box = layer(), at = document.activeElement, mine = box?.contains(at) && at.tagName === 'BUTTON' && !at.disabled;
    if (hit(0)) { if (mine && !at.dataset.char) at.click(); else if (box === $('start') || box === $('menu')) padKey('Enter'); else navMove(0, 1); }
    else if (hit(1) && box !== $('shop') && box !== $('talent') && box !== $('end') && box !== $('start')) padKey('Escape');
    else if (box === $('menu') && (hit(4) || hit(5))) padKey(hit(4) ? 'ArrowLeft' : 'ArrowRight');
    else if (box === $('shop') && hit(2)) padKey('KeyR'); else if (box === $('shop') && hit(3)) box.querySelector('[data-act=fight]')?.click();
  }
  PAD.was = B;
}
addEventListener('pointerdown', () => document.body.classList.remove('pad'), true);
