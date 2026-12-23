// Kho hình chung: mọi hình tướng, quái, vũ khí, ngọc trong trận đều lấy từ đây qua sprite().
// Vẽ lần đầu ra canvas để dùng ngay, rồi đổi sang ảnh thường (<img>): nhẹ hơn, và trình duyệt tự giữ được bản gốc.
// Điện thoại thiếu bộ nhớ có thể xoá trắng canvas mà không báo gì, nên kho tự soi lại đều đều; thấy tấm nào trống thì vẽ lại cả kho.
const cache = {}, molds = {}; // cache[khoá] = { im, px, at }
const SHELF = { tick: 0, px: 0, cap: 11e6, wet: [], busy: 0, at: 0, i: 0, soon: [], seen: new Set(), fight: null, bad: {}, refills: 0, last: -1e9, row: 0, hold: 0, plain: false, floorT: 0 };
const fine = () => clamp(Math.min(innerWidth, innerHeight) / 640, .74, 1.5) * Math.min(2, devicePixelRatio || 1) > 1.8 ? 3 : 2; // màn càng nét thì cất bản càng to
function sprite(id, size, white) {
  const beast = isBeast(id), hero = isHero(id), n = beast || hero ? 0 : Math.max(9, Math.round(size * 1.24 / TEXEL)), tint = white === 1 || white === true ? '#fff' : white || '', k = `${id}|${n || ''}${tint}`, e = cache[k]; if (e) { e.at = SHELF.tick; return e.im; }
  if (tint) return shelve(k, dye(sprite(id, size), tint));
  const raw = beast ? beastPix(id) : hero ? heroPix(id) : molded(id, n), im = shelve(k, blow(raw, beast && BEAST[id.split('@')[0]].w > 100 || n > 110 ? 2 : fine()));
  if (beast) delete beastCache[id]; else if (hero) delete heroCache[id]; else delete molds[id + n + '|0']; drain(raw); return im;
}
const drain = c => { if (c instanceof HTMLCanvasElement) c.width = c.height = 0; }; // trả bộ nhớ ngay, khỏi đợi trình duyệt dọn
function shelve(k, c) {
  const e = cache[k] = { im: c, px: c.width * c.height, at: SHELF.tick }; SHELF.px += e.px; if (!SHELF.plain) SHELF.wet.push(k); if (SHELF.px > SHELF.cap) trimShelf(); return c;
}
function unshelve(k) { const e = cache[k]; if (!e) return; delete cache[k]; SHELF.px -= e.px; drain(e.im); }
function trimShelf() { // đầy thì bỏ mấy hình lâu nhất chưa dùng, không đụng tới hình vừa vẽ
  for (const [k, e] of Object.entries(cache).sort((a, b) => a[1].at - b[1].at)) { if (SHELF.px < SHELF.cap * .75 || e.at > SHELF.tick - 90) break; unshelve(k); }
}
const toImage = c => new Promise((ok, no) => c.toBlob(b => {
  if (!b) return no(); const f = new FileReader(); f.onerror = no; f.onload = () => { const i = new Image(); i.onerror = no; i.onload = () => i.decode ? i.decode().then(() => ok(i), no) : ok(i); i.src = f.result; }; f.readAsDataURL(b);
}));
function dryShelf() {
  while (SHELF.busy < 12 && SHELF.wet.length) { // máy yếu nén hình rất chậm nên làm nhiều hình cùng lúc
    const k = SHELF.wet.shift(), e = cache[k]; if (!e || !(e.im instanceof HTMLCanvasElement)) continue; SHELF.busy++;
    toImage(e.im).then(i => { if (cache[k] === e && !blank(i)) { const c = e.im; e.im = i; drain(c); } }).catch(() => { }).then(() => SHELF.busy--);
  }
}
const probe = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
function blank(im) { // hình có trống trơn không: liếc bản thu nhỏ trước, nghi thì soi đủ cỡ
  const look = (w, h) => { probe.canvas.width = w; probe.canvas.height = h; probe.drawImage(im, 0, 0, w, h); const d = probe.getImageData(0, 0, w, h).data; for (let i = 3; i < d.length; i += 4) if (d[i]) return false; return true; };
  try { return look(16, 16) && look(Math.min(400, im.width), Math.min(400, im.height)); } catch { return true; }
}
function refill() { // vẽ lại từ đầu; cứ mất hoài thì đổi cách cất và giãn dần ra, đừng vẽ lại dồn dập
  const now = performance.now(); SHELF.row = now - SHELF.last < 8000 ? SHELF.row + 1 : 0; if (SHELF.row > 1) SHELF.plain = !SHELF.plain; SHELF.hold = now + Math.min(8000, 250 * 2 ** SHELF.row); SHELF.last = now; SHELF.refills++;
  for (const k in cache) unshelve(k); for (const box of [heroCache, beastCache, molds, halos]) for (const k in box) { drain(box[k]); delete box[k]; }
  SHELF.wet = []; SHELF.px = 0; SHELF.fight = null; for (const k in floors) if (blank(floors[k])) delete floors[k];
}
function checkShelf() {
  if (cx.isContextLost?.() || performance.now() < SHELF.hold) return; const K = Object.keys(cache); if (!K.length) return; const t0 = performance.now(), hero = K.filter(k => k.startsWith(G.run?.char + '@w')).slice(0, 1);
  for (let j = 0; j < 40; j++) {
    const k = j < hero.length ? hero[j] : K[SHELF.i++ % K.length], e = cache[k]; if (e && SHELF.bad[k] !== 3) { if (blank(e.im)) { SHELF.bad[k] = (SHELF.bad[k] || 0) + 1; return refill(); } delete SHELF.bad[k]; } // trống ba lần liền thì coi như hình đó vốn trống
    if (j > 2 && performance.now() - t0 > 1.5) break;
  }
  if (++SHELF.floorT % 6 === 0) for (const k in floors) if (blank(floors[k])) delete floors[k];
}
// Vẽ trước trong lúc rảnh: dáng của tướng, rồi con quái nào vừa có dấu X báo sắp ra
function warmShelf() {
  if (G.phase !== 'fight' || !W) return; if (SHELF.fight !== W) { SHELF.fight = W; SHELF.seen.clear(); SHELF.soon = []; for (const [h, g] of [[lookOf(G.run), W.wear], [G.run.haunt && lookOf(G.run.haunt), W.hauntWear]]) if (h) for (const m of ['', '@w0', '@w1', '@w2', '@w3', '@i1', '@b']) SHELF.soon.push([dress(h + m, g), 68]); }
  for (const { id } of W.marks) if (!SHELF.seen.has(id)) { SHELF.seen.add(id); if (isBeast(id)) for (const a of ['', 'a']) for (let i = 0; i < 4; i++) SHELF.soon.push([`${id}@${i}${a}`, FOES[id].size]); }
  const t0 = performance.now(); while (SHELF.soon.length && performance.now() - t0 < 2.5) sprite(...SHELF.soon.shift());
}
function tendShelf(t) { SHELF.tick++; warmShelf(); dryShelf(); if (t - SHELF.at > 250) { SHELF.at = t; checkShelf(); } }
document.getElementById('cv').addEventListener('contextrestored', refill);
