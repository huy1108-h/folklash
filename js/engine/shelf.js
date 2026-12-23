// Kho hình chung: mọi hình tướng, quái, vũ khí, ngọc trong trận đều lấy từ đây qua sprite().
// Vẽ lần đầu ra canvas để dùng ngay, rồi đổi sang ảnh thường (<img>): nhẹ hơn, và trình duyệt tự giữ được bản gốc.
// Điện thoại thiếu bộ nhớ có thể xoá trắng canvas mà không báo gì, nên kho tự soi lại đều đều; thấy tấm nào trống thì vẽ lại cả kho.
const cache = {}, molds = {}; // cache[khoá] = { im, px, at }
const SHELF = { tick: 0, px: 0, cap: 11e6, wet: [], busy: 0, at: 0, i: 0, soon: [], seen: new Set(), fight: null, bad: {}, refills: 0, last: -1e9, row: 0, hold: 0, plain: false, floorT: 0, fresh: 0 };
const fine = () => clamp(Math.min(innerWidth, innerHeight) / 640, .74, 1.5) * Math.min(2, devicePixelRatio || 1) > 1.8 ? 3 : 2; // màn càng nét thì cất bản càng to
// Hình to thì chỉ nặn vài cỡ cố định rồi co giãn lúc in: tảng đá mỗi lúc một cỡ mà cỡ nào cũng nặn riêng thì giật
const BIGN = [58, 68, 80, 94, 110, 130, 155, 185];
const moldSize = z => { const n = Math.max(9, Math.round(z * 1.24 / TEXEL)); return n < 58 ? n : BIGN.reduce((a, b) => Math.abs(b - n) < Math.abs(a - n) ? b : a); };
// thrift: đang vẽ trận, hình nhuộm màu mới mỗi khung chỉ nặn vài tấm, hết phần thì trả về null (chậm một hai khung không ai thấy, còn nặn dồn thì giật)
function sprite(id, size, white, thrift) {
  const beast = isBeast(id); if (beast && !id.includes('@')) id += '@0'; const hero = isHero(id), n = beast || hero ? 0 : moldSize(size), tint = white === 1 || white === true ? '#fff' : white || '', k = `${id}|${n || ''}${tint}`, e = cache[k]; if (e) { e.at = SHELF.tick; return e.im; }
  if (tint) { if (thrift && SHELF.fresh-- <= 0) return null; return shelve(k, dye(sprite(id, size), tint)); }
  const raw = beast ? beastPix(id) : hero ? heroPix(id) : molded(id, n), im = shelve(k, blow(raw, beast && BEAST[id.split('@')[0]].w > 100 || n > 110 ? 2 : fine()));
  if (beast) { delete beastCache[id]; if (thrift) SHELF.soon.push([id, size, 1]); } else if (hero) delete heroCache[id]; else delete molds[id + n + '|0']; drain(raw); return im;
}
// Mấy hình nhỏ vẽ đi vẽ lại cả trăm lần mỗi khung (bóng, bàn tay, con số): vẽ một lần rồi in ra, nhẹ hơn tô từng nét
function stamp(k, w, h, paint) { const e = cache[k]; if (e) { e.at = SHELF.tick; return e.im; } const m = fine(), c = document.createElement('canvas'); c.width = Math.ceil(w * m); c.height = Math.ceil(h * m); const x = c.getContext('2d', CPU); x.scale(m, m); paint(x); return shelve(k, c); }
const DIGITS = '0123456789+−.', digitW = {}, INKFONT = '"Jersey 20","Handjet",Impact,sans-serif'; let inked = false;
const inkDry = () => inked ||= performance.now() > 9000 || !!document.fonts?.check?.('900 25px "Jersey 20"'); // chữ của game tải xong chưa
function lettering(x, B) { x.font = `900 ${B}px ${INKFONT}`; x.lineJoin = 'round'; x.lineWidth = 5; }
// Chữ bay lên trong trận. Con số ghép từ một dải mười chữ số cho mỗi màu; chữ khác thì cất nguyên câu.
function word(s, B, px, x, y, col) {
  s = String(s); const m = px / B, base = B * .95 + 3;
  if (/^[+−]?[\d.]+$/.test(s)) {
    const W0 = digitW[B] ||= (() => { const c = document.createElement('canvas').getContext('2d'); lettering(c, B); return Object.fromEntries([...DIGITS].map(q => [q, c.measureText(q).width])); })(); let l = 0; for (const q of s) l += W0[q];
    for (const o of [INK, col]) { const im = stamp(`~${B}${o}`, B * DIGITS.length, B * 1.3, c => { lettering(c, B); c.textAlign = 'center'; c.strokeStyle = c.fillStyle = o; [...DIGITS].forEach((q, i) => o === INK ? c.strokeText(q, B * (i + .5), base) : c.fillText(q, B * (i + .5), base)); }), u = im.width / (B * DIGITS.length); let at = x - l / 2 * m; for (const q of s) { const w = W0[q] * m; cx.drawImage(im, DIGITS.indexOf(q) * B * u, 0, B * u, im.height, at + w / 2 - B / 2 * m, y - base * m, B * m, im.height / u * m); at += w; } }
  } else {
    const l = digitW[B + s] ||= (() => { const c = document.createElement('canvas').getContext('2d'); lettering(c, B); return Math.ceil(c.measureText(s).width) + 8; })(), h = B * 1.5, im = stamp(`~${B}${col}~${s}`, l, h, c => { lettering(c, B); c.textAlign = 'center'; c.strokeStyle = INK; c.strokeText(s, l / 2, base); c.fillStyle = col; c.fillText(s, l / 2, base); }); cx.drawImage(im, x - l / 2 * m, y - base * m, l * m, h * m);
  }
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
  const most = LITE.k < 1 || W?.cut > 0 ? 3 : 12; while (SHELF.busy < most && SHELF.wet.length) { // máy yếu nén hình rất chậm nên làm nhiều hình cùng lúc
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
  if (cx.isContextLost?.() || performance.now() < SHELF.hold) return; const K = Object.keys(cache); if (!K.length) return; const t0 = performance.now(), hero = K.filter(k => G.run && k.startsWith(lookOf(G.run) + '@w')).slice(0, 1);
  for (let j = 0; j < 40; j++) {
    const k = j < hero.length ? hero[j] : K[SHELF.i++ % K.length], e = cache[k]; if (e && SHELF.bad[k] !== 3) { if (blank(e.im)) { SHELF.bad[k] = (SHELF.bad[k] || 0) + 1; return refill(); } delete SHELF.bad[k]; } // trống ba lần liền thì coi như hình đó vốn trống
    if (j > 2 && performance.now() - t0 > 1.5) break;
  }
  if (++SHELF.floorT % 6 === 0) for (const k in floors) if (blank(floors[k])) delete floors[k];
}
// Vẽ trước trong lúc rảnh: dáng của tướng, rồi con quái nào vừa có dấu X báo sắp ra
// Tuyệt chiêu nào có hình thật to (pre) thì nặn sẵn từ lúc còn trong shop, mỗi khung một tấm
function warmBig() { const r = G.run; if (!r || G.phase !== 'shop' && G.phase !== 'fight') return; const L = [...ultOf(r).pre || [], ...(r.buddy ? DUETS[duoKey(r)]?.pre || [] : [])]; for (const [id, z] of L) if (!cache[`${id}|${isHero(id) || isBeast(id) ? '' : moldSize(z)}`]) { sprite(id, z); return; } }
function warmShelf() {
  warmBig();
  if (G.phase !== 'fight' || !W) return; if (SHELF.fight !== W) { SHELF.fight = W; SHELF.seen.clear(); SHELF.soon = []; for (const [h, g] of [[lookOf(G.run), W.wear], [G.run.haunt && lookOf(G.run.haunt), W.hauntWear]]) if (h) for (const m of ['', '@w0', '@w1', '@w2', '@w3', '@i1', '@b']) SHELF.soon.push([dress(h + m, g), 68]); SHELF.soon.push(() => setCut(ultOf(G.run).name)); if (W.buddy) SHELF.soon.push(() => iconURL(W.buddy?.id || G.run.char, 220)); }
  for (const { id } of W.marks) if (!SHELF.seen.has(id)) { SHELF.seen.add(id); if (id === 'terra') for (let i = 0; i < 4; i++) SHELF.soon.push(['terra0@' + i, FOES.terra0?.size || 40]); if (isBeast(id)) for (const a of ['', 'a']) for (let i = 0; i < 4; i++) SHELF.soon.push([`${id}@${i}${a}`, FOES[id].size]); }
  const t0 = performance.now(); while (SHELF.soon.length && performance.now() - t0 < 2.5) { const q = SHELF.soon.shift(); typeof q === 'function' ? q() : sprite(...q); }
}
function tendShelf(t) { SHELF.tick++; warmShelf(); dryShelf(); if (t - SHELF.at > 250) { SHELF.at = t; checkShelf(); } }
document.getElementById('cv').addEventListener('contextrestored', refill);
