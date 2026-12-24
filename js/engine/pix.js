// Bộ vẽ pixel: tô khối, đổ bóng, viền. Tám anh hùng được vẽ bằng nó, còn quái, vũ khí và đồ thì
// lấy hình trong icons.js rồi "đúc" lại thành pixel (xem cuối file).
const LINE = [26, 14, 30];
const h2r = h => { const n = parseInt(h.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; };
const pack = ([r, g, b]) => (255 << 24 | b << 16 | g << 8 | r) >>> 0;
const mixc = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
// Từ một màu gốc ra 5 sắc độ: viền, tối, gốc, sáng, loé. Chỗ tối ngả tím, chỗ sáng ngả vàng.
const ramps = {};
const ramp = h => ramps[h] ||= (c => [mixc(c, [28, 10, 40], .74), mixc(c, [58, 20, 78], .36), c, mixc(c, [255, 238, 190], .3), mixc(c, [255, 252, 230], .62)].map(pack))(h2r(h));

/* ---------- khối hình ---------- */
const E = (cx, cy, rx, ry = rx) => ({ bb: [cx - rx - 1, cy - ry - 1, cx + rx + 1, cy + ry + 1], in: (x, y) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1, n: (x, y) => [(x - cx) / rx, (y - cy) / ry] });
const P = (...q) => { const pts = []; for (let i = 0; i < q.length; i += 2) pts.push([q[i], q[i + 1]]); return poly(pts); };
const poly = pts => ({
  pts,
  bb: [Math.min(...pts.map(p => p[0])) - 1, Math.min(...pts.map(p => p[1])) - 1, Math.max(...pts.map(p => p[0])) + 1, Math.max(...pts.map(p => p[1])) + 1],
  in: (x, y) => { let c = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [a, b] = pts[i], [d, e] = pts[j]; if (b > y !== e > y && x < (d - a) * (y - b) / (e - b) + a) c = !c; } return c; },
});
// Đường cong khép kín đi qua các điểm
const C = (...q) => { const p = []; for (let i = 0; i < q.length; i += 2) p.push([q[i], q[i + 1]]); const n = p.length, o = []; for (let i = 0; i < n; i++) { const [a, b, c, d] = [p[(i + n - 1) % n], p[i], p[(i + 1) % n], p[(i + 2) % n]]; for (let k = 0; k < 6; k++) { const t = k / 6, f = j => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3); o.push([f(0), f(1)]); } } return poly(o); };

// Khối hình thành lưới 0/1. Đa giác thì quét từng hàng, nhanh hơn nhiều so với hỏi từng điểm.
function mask(s, x0, y0, w, h) {
  const m = new Uint8Array(w * h); if (!s.pts) { for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (s.in(x0 + x + .5, y0 + y + .5)) m[y * w + x] = 1; return { m, w }; }
  const q = s.pts, t = new Uint8Array(w + 1);
  for (let r = 0; r < h; r++) { const y = y0 + r + .5; let hit = 0; t.fill(0);
    for (let i = 0, j = q.length - 1; i < q.length; j = i++) { const a = q[i][0], b = q[i][1], d = q[j][0], e = q[j][1]; if (b > y !== e > y) { t[Math.max(0, Math.min(w, Math.ceil((d - a) * (y - b) / (e - b) + a - x0 - .5)))] ^= 1; hit = 1; } }
    if (hit) for (let x = w - 1, c = 0; x >= 0; x--) { c ^= t[x + 1]; m[r * w + x] = c; } }
  return { m, w };
}

let TINT = null; const repaint = c => TINT ? TINT(c) : c; // trang phục: đổi màu ngay lúc vẽ, xem pets.js
const CPU = { willReadFrequently: true }; // canvas nằm ở bộ nhớ thường, card đồ hoạ có sập cũng không mất
class Pix {
  constructor(w, h) { this.w = w; this.h = h; this.c = new Uint32Array(w * h); this.dx = this.dy = 0; }
  get(x, y) { return x < 0 || y < 0 || x >= this.w || y >= this.h ? 0 : this.c[y * this.w + x]; }
  set(x, y, v) { x += this.dx; y += this.dy; if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.c[y * this.w + x] = v; }
  // Tô một khối: bầu dục thì bóng tròn, còn lại thì sáng mép trên trái, tối mép dưới phải
  fill(col, s, { line = 1, soft = 0, flat = 0 } = {}) {
    const R = ramp(repaint(col)), [a, b, c, d] = s.bb.map(Math.round), M = mask(s, a - 2, b - 2, c - a + 5, d - b + 5), W = M.w, m = M.m, px = [];
    for (let y = b; y <= d; y++) for (let x = a; x <= c; x++) {
      const i = (y - b + 2) * W + x - a + 2; if (!m[i]) continue; let t = 2;
      if (!flat && s.n) { const [u, v] = s.n(x + .5, y + .5), l = -u * .55 - v * .8; t = l > .72 ? 3 : l < -.42 ? 1 : 2; if (soft && t === 1) t = u > .62 && v > .1 || v > .86 ? 1 : 2; }
      else if (!flat) t = !m[i + W + 1] || !m[i + W + 2] ? 1 : !m[i - W - 1] || !m[i - W] ? 3 : 2;
      const X = x + this.dx, Y = y + this.dy, edge = line && (!m[i + 1] && this.get(X + 1, Y) || !m[i - 1] && this.get(X - 1, Y) || !m[i + W] && this.get(X, Y + 1) || !m[i - W] && this.get(X, Y - 1));
      px.push(x, y, R[edge ? 0 : t]);
    }
    for (let i = 0; i < px.length; i += 3) this.set(px[i], px[i + 1], px[i + 2]); return this;
  }
  // Chấm từng điểm: màu, rồi các cặp x, y
  dot(col, ...q) { const v = pack(h2r(repaint(col))); for (let i = 0; i < q.length; i += 2) this.set(q[i], q[i + 1], v); return this; }
  row(col, x, y, n, m = 1) { const v = pack(h2r(repaint(col))); for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) this.set(x + i, y + j, v); return this; }
  // Vẽ theo khuôn chữ: mỗi ký tự là một màu, dấu chấm là trống
  map(x, y, pal, rows) { rows.forEach((r, j) => [...r].forEach((k, i) => pal[k] && this.set(x + i, y + j, pack(h2r(repaint(pal[k])))))); return this; }
  rim() { const s = this.c.slice(), g = (x, y) => x < 0 || y < 0 || x >= this.w || y >= this.h ? 0 : s[y * this.w + x], k = pack(LINE); for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) if (!g(x, y) && (g(x + 1, y) || g(x - 1, y) || g(x, y + 1) || g(x, y - 1))) this.c[y * this.w + x] = k; return this; }
  canvas() { const c = document.createElement('canvas'); c.width = this.w; c.height = this.h; c.getContext('2d', CPU).putImageData(new ImageData(new Uint8ClampedArray(this.c.buffer), this.w, this.h), 0, 0); return c; }
}

/* ---------- anh hùng: khung 66×64 (chừa lề 3), quay mặt sang phải, chân ở y = 61 ---------- */
const HW = 66, HH = 64;
const HAIR = '#33243a';
function face(p, o, q) { const T = TINT; TINT = null; face0(p, o, q); TINT = T; }
function face0(p, o, { eye = '#5a2d1c', brow = HAIR, skin, white = '#fffaf0', brows = 0, lips = '#a03a34', blush = '#f08a72' }) {
  for (const x of [29, 37]) {
    if (o.blink) { p.row(brow, x, 31, 4); continue; }
    p.map(x, 27, { k: '#241222', w: white, i: eye, l: '#ffffff' }, ['.kk.', 'klkk', 'kkik', 'kiik', '.ii.']);
  }
  if (brows === 1) p.dot(brow, 29, 24, 30, 24, 31, 25, 32, 25, 37, 25, 38, 25, 39, 24, 40, 24); else p.dot(brow, 29, 25, 30, 24, 31, 24, 32, 24, 37, 24, 38, 24, 39, 24, 40, 25);
  p.dot(blush, 27, 33, 28, 33, 40, 33, 41, 33); if (lips) p.dot(lips, 33, 35, 34, 36, 35, 36, 36, 35);
}
// Chân: o.step 0..3 là bốn nhịp bước, bỏ trống là đứng yên
function legs(p, o, col, shoe, bare) {
  const s = o.step, L = s == null ? [0, 0] : [[-3, 0], [0, -2], [3, 0], [0, 0]][s], Q = s == null ? [0, 0] : [[3, 0], [0, 0], [-3, 0], [0, -2]][s];
  for (const [x, [i, j]] of [[34, Q], [23, L]]) { p.fill(col, P(x + i, 48, x + 7 + i, 48, x + 7 + i, 57 + j, x + i, 57 + j)); p.fill(shoe, bare ? E(x + 4 + i, 58.5 + j, 4.6, 2.6) : C(x - .5 + i, 55 + j, x + 6.5 + i, 55 + j, x + 10 + i, 59 + j, x + 9 + i, 61 + j, x - .5 + i, 61 + j)); }
}
const arm = (p, x, y, sleeve, skin, r = 3.6) => { p.fill(sleeve, E(x, y, r, 5.4)); p.fill(skin, E(x + (x < 30 ? -.5 : .5), y + 6, 3.1, 3)); };
const HERO = {
  giong(p, o) {
    legs(p, o, '#8a4a2c', '#f0b083', 1); p.dy = o.b;
    arm(p, 41, 42, '#f0b083', '#f0b083'); p.fill('#f0b083', C(23, 37, 39, 37, 41, 46, 38, 52, 24, 52, 21, 46));
    p.fill('#d8322a', C(25, 37, 38, 37, 41, 45, 37, 52, 26, 52, 22, 45)); p.row('#f7c64a', 25, 41, 14).row('#a81f22', 26, 42, 12); p.fill('#f7c64a', E(32, 46, 3, 3)); p.dot('#a81f22', 32, 45, 31, 46, 32, 46, 32, 47, 33, 46);
    p.fill('#f7c64a', P(22, 50, 41, 50, 41, 53, 22, 53));
    p.fill('#f0b083', E(18, 30, 3, 3.6)); p.fill('#f0b083', E(32, 27, 14, 12.5), { soft: 1 });
    p.fill(HAIR, C(19, 21, 14, 14, 18, 8, 24, 12, 24, 18)); p.fill(HAIR, C(41, 17, 41, 10, 47, 8, 50, 14, 46, 21)); p.fill(HAIR, C(27, 15, 25, 7, 32, 2, 39, 7, 37, 15, 32, 17));
    p.fill('#d8322a', P(26, 13, 38, 13, 38, 16, 26, 16)); p.row('#d8322a', 20, 17, 4, 2).row('#d8322a', 42, 16, 4, 2);
    face(p, o, { brows: 1 }); p.dot('#d8322a', 34, 20, 33, 21, 34, 21, 35, 21, 34, 22);
    arm(p, 20, 42, '#f0b083', '#f0b083'); p.row('#f7c64a', 17, 45, 6, 2);
  },
  tam(p, o) {
    p.dy = o.b; p.fill(HAIR, C(17, 20, 31, 12, 26, 40, 27, 56, 18, 57, 13, 48, 14, 32)); p.dy = 0;
    const s = o.step, w = s == null ? 0 : [-2, 0, 2, 0][s]; p.fill('#e9a77f', E(28 - w, 60, 3.6, 2)); p.fill('#e9a77f', E(37 + w, 60, 3.6, 2));
    p.fill('#54305f', C(24, 47, 40, 47, 44 + w / 2, 59, 21 + w / 2, 59)); p.row('#7d4a86', 27, 50, 1, 8).row('#7d4a86', 36, 50, 1, 8); p.dy = o.b;
    arm(p, 41, 42, '#1f8f74', '#f8cda6'); p.fill('#1f8f74', C(23, 37, 40, 37, 42, 53, 37, 56, 26, 56, 21, 53));
    p.fill('#ff8fa3', P(28, 36, 37, 36, 36, 50, 29, 50)); p.dot('#ffd0d6', 30, 38, 31, 39, 32, 40, 33, 40, 34, 39, 35, 38); p.fill('#f7c64a', P(22, 47, 42, 47, 42, 50, 22, 50)); p.fill('#f7c64a', P(30, 49, 34, 49, 35, 57, 31, 57));
    p.fill('#f8cda6', E(33, 27, 13, 12), { soft: 1 });
    p.fill(HAIR, C(18, 28, 18, 17, 27, 11, 40, 12, 47, 20, 46, 27, 41, 20, 33, 19, 26, 22, 22, 33)); p.fill('#8c2f52', C(18, 19, 25, 10, 38, 9, 48, 18, 47, 21, 38, 14, 27, 15, 20, 23)); p.dot('#e08aa6', 25, 13, 28, 11, 32, 11, 36, 11, 40, 13);
    face(p, o, { eye: '#1f6a58', lips: '#d8425a' }); p.dot('#241222', 28, 27, 41, 27);
    for (const [x, y] of [[21, 12], [25, 12], [23, 10], [21, 15], [25, 15]]) p.fill('#ffb3c8', E(x, y, 2.4)); p.fill('#f7c64a', E(23, 13, 1.8)); p.dot('#f7c64a', 21, 35, 21, 36, 21, 37);
    arm(p, 21, 42, '#1f8f74', '#f8cda6');
  },
  thachsanh(p, o) {
    legs(p, o, '#cf8650', '#6b3f28'); p.dy = o.b;
    arm(p, 43, 41, '#cf8650', '#cf8650', 4.2); p.fill('#cf8650', C(21, 36, 42, 36, 43, 43, 39, 52, 25, 52, 20, 43)); p.dot('#94502f', 32, 40, 32, 41, 32, 42, 32, 45, 32, 48, 27, 43, 28, 44, 29, 44, 35, 44, 36, 44, 37, 43, 29, 47, 35, 47);
    p.fill('#ef9a35', C(22, 49, 42, 49, 44, 57, 37, 55, 32, 58, 27, 55, 20, 57)); p.dot('#6b2f1a', 25, 52, 25, 53, 26, 54, 30, 51, 30, 52, 31, 53, 36, 51, 36, 52, 35, 53, 40, 52, 40, 53, 41, 54); p.fill('#6b3f28', P(21, 48, 43, 48, 43, 51, 21, 51)); p.row('#f7c64a', 30, 48, 4, 3);
    p.fill('#6b3f28', P(22, 35, 26, 35, 43, 48, 40, 50));
    p.fill('#cf8650', E(18, 30, 3, 3.6)); p.fill('#cf8650', E(32, 27, 14, 12.5), { soft: 1 });
    p.fill(HAIR, C(27, 10, 26, 3, 33, 1, 40, 4, 38, 11)); p.fill(HAIR, C(17, 27, 16, 15, 26, 8, 39, 8, 48, 16, 47, 23, 42, 17, 36, 20, 30, 17, 23, 21, 21, 32)); p.fill('#d8322a', P(27, 8, 38, 8, 38, 11, 27, 11));
    p.fill('#d8322a', C(17, 20, 32, 15, 47, 19, 47, 23, 32, 19, 18, 24)); p.fill('#d8322a', C(18, 21, 11, 23, 8, 29, 13, 28, 18, 25)); p.fill('#d8322a', C(17, 23, 13, 30, 14, 35, 18, 31));
    face(p, o, { brows: 1, blush: '#e0724a' });
    arm(p, 19, 41, '#cf8650', '#cf8650', 4.2); p.row('#6b3f28', 15, 45, 8, 2);
  },
  samurai(p, o) {
    legs(p, o, '#3a3f63', '#25243c'); p.dy = o.b;
    arm(p, 43, 43, '#c23a35', '#f3c9a4'); p.fill('#2f4a86', C(22, 37, 41, 37, 42, 47, 40, 52, 24, 52, 21, 47)); for (const y of [40, 44, 48]) p.row('#c23a35', 24, y, 16); p.fill('#2f4a86', P(20, 50, 29, 50, 28, 57, 18, 57)); p.fill('#2f4a86', P(30, 50, 36, 50, 37, 57, 29, 57)); p.fill('#2f4a86', P(37, 50, 43, 50, 46, 57, 38, 57)); p.row('#e5b34a', 19, 55, 26); p.fill('#f0e2c4', P(22, 48, 42, 48, 42, 51, 22, 51));
    p.fill('#f3c9a4', E(32, 28, 13, 11.5), { soft: 1 }); face(p, o, { brows: 1, eye: '#3a4a8a', blush: '#e99a80' });
    p.fill('#27407a', C(17, 22, 10, 33, 14, 38, 21, 36, 22, 26)); p.dot('#c23a35', 14, 32, 15, 32, 16, 33, 17, 33, 18, 33); p.fill('#27407a', C(16, 23, 18, 11, 32, 5, 46, 11, 49, 23, 32, 20)); p.row('#5c7fc4', 31, 7, 2, 11); p.fill('#e5b34a', C(14, 25, 17, 20, 32, 17, 47, 20, 51, 25, 32, 22));
    p.fill('#ffd75e', C(33, 17, 24, 12, 21, 3, 20, 0, 27, 9, 33, 12, 40, 9, 47, 0, 46, 5, 42, 13)); p.fill('#d8322a', E(33.5, 17, 2.6));
    p.fill('#2f4a86', C(14, 38, 23, 36, 25, 46, 13, 47)); p.row('#c23a35', 15, 41, 8).row('#e5b34a', 14, 45, 10); p.fill('#f3c9a4', E(18, 50, 3.1, 3));
  },
  viking(p, o) {
    legs(p, o, '#6d5138', '#4a3328'); p.dy = o.b;
    arm(p, 43, 42, '#3d6f9e', '#f2bf98', 4); p.fill('#3d6f9e', C(21, 37, 42, 37, 44, 50, 41, 55, 23, 55, 20, 50)); p.row('#f0e2c4', 23, 53, 18); p.fill('#5b3a28', P(20, 47, 44, 47, 44, 51, 20, 51)); p.fill('#f7c64a', E(32, 49, 3, 2.6));
    p.fill('#a98a6c', C(16, 38, 24, 33, 41, 33, 48, 38, 46, 43, 40, 41, 32, 44, 25, 41, 18, 43)); p.dot('#6b5140', 20, 39, 22, 41, 26, 39, 30, 41, 35, 41, 39, 39, 43, 40);
    p.fill('#f2bf98', E(32, 27, 13, 11.5), { soft: 1 }); face(p, o, { brows: 1, brow: '#a5441c', lips: 0, eye: '#2f6fa0' });
    p.fill('#e8712c', C(20, 26, 24, 33, 30, 33, 34, 32, 38, 33, 44, 26, 46, 34, 41, 42, 36, 45, 33, 50, 29, 45, 23, 41, 19, 34)); p.row('#a5441c', 31, 36, 6).dot('#ffb06a', 24, 36, 26, 39, 29, 41, 38, 40, 41, 36); p.row('#f7c64a', 31, 45, 4, 2); p.fill('#f2a98a', E(35, 32, 2.2, 1.8));
    p.fill('#f3ead6', C(17, 19, 9, 17, 4, 9, 5, 1, 9, 8, 14, 11, 20, 12)); p.fill('#f3ead6', C(46, 12, 51, 11, 56, 8, 58, 1, 60, 9, 55, 17, 47, 19));
    p.fill('#8b98a8', C(17, 23, 18, 11, 32, 5, 46, 11, 47, 23, 32, 19)); p.fill('#c89a4a', P(16, 20, 48, 20, 48, 24, 16, 24)); p.fill('#c89a4a', P(30, 5, 35, 5, 35, 21, 30, 21)); p.dot('#fff0b8', 20, 21, 26, 21, 38, 21, 44, 21, 32, 9, 32, 14);
    arm(p, 19, 42, '#3d6f9e', '#f2bf98', 4); p.row('#c89a4a', 15, 45, 8, 2);
  },
  caoboi(p, o) {
    legs(p, o, '#45628c', '#7a4526'); p.dy = o.b;
    arm(p, 42, 42, '#f0e2c4', '#eab083'); p.fill('#f0e2c4', C(22, 37, 41, 37, 42, 52, 22, 52)); p.fill('#7a4526', C(21, 37, 29, 37, 28, 53, 20, 52)); p.fill('#7a4526', C(36, 37, 42, 37, 44, 52, 37, 53)); p.map(38, 41, { y: '#ffd75e' }, ['..y..', 'yyyyy', '.yyy.', '.y.y.']);
    p.fill('#4a2c1c', P(21, 50, 43, 50, 43, 53, 21, 53)); p.fill('#f7c64a', P(30, 49, 35, 49, 35, 54, 30, 54));
    p.fill('#eab083', E(18, 30, 3, 3.6)); p.fill('#eab083', E(32, 27, 13.5, 12), { soft: 1 }); p.fill('#8a4a24', C(18, 21, 24, 20, 22, 28, 20, 34, 17, 27)); face(p, o, { brows: 1, brow: '#6b3518', eye: '#2f6a4a' }); p.dot('#c08058', 27, 36, 29, 37, 31, 38, 38, 37, 40, 36, 36, 38); p.dot('#e8d48a', 37, 35, 38, 34, 39, 34, 40, 33, 41, 32);
    p.fill('#d8322a', C(20, 35, 32, 39, 44, 35, 43, 40, 37, 42, 33, 47, 28, 42, 21, 40)); p.dot('#ffd0b8', 25, 39, 29, 41, 34, 42, 39, 39);
    p.fill('#9a5a2e', C(4, 17, 14, 21, 32, 24, 50, 21, 60, 16, 58, 13, 47, 16, 32, 18, 16, 16, 6, 14)); p.fill('#9a5a2e', C(18, 18, 20, 6, 27, 3, 32, 6, 38, 3, 45, 7, 46, 18, 32, 21)); p.fill('#d8322a', C(18, 15, 32, 18, 46, 15, 46, 19, 32, 21, 18, 19)); p.dot('#ffd75e', 40, 17, 41, 17, 40, 18, 41, 18);
    arm(p, 21, 42, '#f0e2c4', '#eab083');
  },
  xacuop(p, o) {
    const B = '#d9cfa8', w = '#8f8468'; legs(p, o, B, B, 1); p.dy = o.b; p.dot(w, 24, 52, 25, 53, 26, 53, 35, 53, 36, 53, 37, 52, 38, 55, 39, 54);
    arm(p, 42, 42, B, B); p.fill(B, C(23, 37, 40, 37, 41, 46, 39, 53, 25, 53, 22, 46)); p.fill('#fff6de', C(23, 49, 41, 49, 43, 57, 32, 56, 21, 57)); p.fill('#2b6cb8', P(29, 48, 35, 48, 36, 59, 28, 59)); p.row('#ffd75e', 29, 51, 6).row('#ffd75e', 29, 54, 7); p.fill('#f2b33d', P(22, 47, 42, 47, 42, 50, 22, 50));
    p.fill('#f2b33d', C(16, 24, 14, 40, 17, 45, 24, 44, 24, 24)); p.fill('#f2b33d', C(42, 24, 41, 44, 47, 45, 50, 40, 47, 24));
    p.fill('#f2b33d', C(20, 36, 32, 40, 44, 36, 45, 42, 38, 47, 32, 48, 26, 47, 19, 42)); p.row('#2b6cb8', 23, 42, 19).row('#d8322a', 26, 45, 13);
    p.fill(B, E(32, 28, 12.5, 11.5), { soft: 1 }); for (const [x, y, n] of [[22, 33, 7], [30, 35, 9], [38, 34, 5], [24, 36, 5]]) p.row(w, x, y, n);
    if (o.blink) p.row('#241222', 28, 30, 5).row('#241222', 36, 30, 5); else for (const x of [28, 36]) p.map(x, 27, { k: '#241222', g: '#38e0d0', l: '#d8fff8' }, ['.kkk.', 'kklgk', 'kgggk', '.kkk.']); p.dot('#241222', 41, 29, 42, 30, 27, 29);
    p.fill('#f2b33d', C(16, 26, 18, 13, 32, 7, 46, 13, 48, 26, 42, 21, 32, 19, 22, 21)); for (const [x, y, h] of [[20, 14, 9], [25, 11, 8], [38, 11, 8], [43, 14, 9]]) p.row('#2b6cb8', x, y, 2, h); for (const y of [28, 32, 36, 40]) p.row('#2b6cb8', 16, y, 6, 2).row('#2b6cb8', 44, y, 4, 2);
    p.fill('#ffd75e', C(17, 22, 32, 17, 47, 22, 47, 25, 32, 20, 17, 25)); p.fill('#23a27a', C(31, 18, 29, 11, 32, 6, 36, 9, 34, 13, 36, 18)); p.dot('#d8322a', 34, 9); p.fill('#2b6cb8', P(31, 38, 36, 38, 35, 45, 32, 45));
    arm(p, 20, 42, B, B); p.dot(w, 18, 41, 19, 42, 20, 42, 21, 41); p.row('#f2b33d', 17, 45, 6, 2);
  },
  ngokhong(p, o) {
    p.dy = o.b; p.fill('#b5702c', C(23, 50, 12, 52, 6, 45, 9, 36, 5, 33, 13, 33, 14, 42, 17, 47, 24, 46)); p.dy = 0;
    legs(p, o, '#d8322a', '#33243a'); p.dy = o.b;
    arm(p, 42, 42, '#e8a93a', '#b5702c'); p.fill('#e8a93a', C(22, 37, 41, 37, 42, 47, 40, 52, 24, 52, 21, 47)); p.fill('#d8322a', P(28, 36, 37, 36, 33, 47)); p.fill('#ef9a35', C(22, 49, 42, 49, 45, 57, 37, 56, 32, 58, 27, 56, 19, 57)); p.dot('#5a2a1a', 24, 53, 25, 54, 29, 52, 30, 53, 35, 53, 36, 52, 40, 53, 41, 54, 27, 55, 38, 55); p.fill('#d8322a', P(21, 48, 43, 48, 43, 51, 21, 51)); p.fill('#d8322a', C(38, 50, 43, 50, 48, 58, 43, 59));
    p.fill('#b5702c', E(17, 27, 4.6, 5)); p.fill('#f6c79a', E(17, 27, 2.6, 3)); p.fill('#b5702c', E(47, 26, 3.4, 4.4));
    p.fill('#b5702c', C(18, 26, 17, 16, 22, 10, 28, 9, 33, 5, 36, 9, 43, 11, 47, 18, 46, 30, 41, 38, 32, 40, 23, 38));
    p.fill('#f6c79a', C(25, 27, 27, 21, 32, 23, 38, 21, 44, 27, 43, 33, 40, 38, 33, 40, 27, 38, 24, 33), { soft: 1 }); face(p, o, { brows: 1, brow: '#7a4418', eye: '#d0621a', lips: '#8a3a28', blush: '#f0806a' }); p.dot('#8a5a3a', 33, 32, 35, 32);
    p.fill('#ffd75e', C(17, 20, 32, 14, 47, 19, 47, 23, 32, 18, 17, 24)); p.fill('#d8322a', E(33, 17, 2.4));
    const plume = (a, m) => { for (let i = 0; i < 24; i++) { const t = i / 23, x = Math.round(a + m * (3 + t * 17)), y = Math.round(16 - Math.sin(t * 2.5) * 15 + t * 5); p.row(i % 6 < 2 ? '#ffd75e' : '#d8322a', x, y, 2, 2); } }; plume(27, -1); plume(39, 1);
    p.fill('#d8322a', C(20, 36, 32, 40, 44, 36, 45, 40, 33, 45, 20, 41)); arm(p, 20, 42, '#e8a93a', '#b5702c'); p.row('#d8322a', 17, 45, 6, 2);
  },
  // ===== tướng mua bằng xu =====
  lucha(p, o) {
    p.dy = o.b; p.fill('#e0b02a', C(19, 36, 45, 36, 51, 57, 40, 54, 32, 58, 24, 54, 13, 57)); p.dy = 0; legs(p, o, '#2b5cb8', '#ffd75e'); p.dy = o.b; const K = '#d99a66';
    arm(p, 45, 41, K, K, 5); p.row('#d8322a', 41, 45, 9, 2); p.fill(K, C(19, 37, 32, 34, 45, 37, 46, 45, 40, 53, 24, 53, 18, 45)); p.dot('#a8683e', 32, 39, 32, 40, 32, 41, 26, 44, 27, 45, 28, 45, 29, 45, 35, 45, 36, 45, 37, 45, 38, 44, 32, 47);
    p.fill('#2b5cb8', C(22, 49, 42, 49, 42, 57, 33, 55, 31, 55, 22, 57)); p.fill('#5a3322', P(20, 47, 44, 47, 44, 52, 20, 52)); p.fill('#ffd75e', C(25, 45, 39, 45, 40, 50, 37, 54, 27, 54, 24, 50)); p.fill('#d8322a', E(32, 49.5, 3)); p.dot('#fff6c8', 26, 47, 27, 47, 26, 48);
    p.fill('#d8244a', E(32, 26, 14.5, 13), { soft: 1 }); p.fill('#2b5cb8', C(32, 11, 36, 14, 35, 22, 32, 25, 29, 22, 28, 14)); p.fill('#ffd75e', C(24, 25, 33, 24, 33, 33, 27, 35, 22, 31)); p.fill('#ffd75e', C(35, 24, 43, 24, 46, 30, 42, 34, 35, 33)); face(p, o, { brows: 1, brow: '#7a1030', eye: '#2a5a3a', lips: 0, blush: '#ffd75e' });
    p.fill('#f0c8a0', E(35, 36, 4.4, 2.4)); p.row('#7a2a2a', 33, 36, 5); p.dot('#ffffff', 18, 22, 19, 20, 20, 18, 45, 20, 46, 22); p.fill('#d8322a', C(22, 38, 32, 41, 43, 38, 41, 42, 32, 44, 23, 42)); arm(p, 18, 41, K, K, 5); p.row('#d8322a', 14, 45, 9, 2);
  },
  gorgon(p, o) {
    const G = '#8fce86', H = '#3a9a5c', w = o.b; p.dy = o.b; for (const [x, y, u, v] of [[14, 30, 8, 40], [16, 36, 12, 48]]) p.fill(H, C(22, 24, x, y - 4, u, v, u + 4, v + 1, x + 5, y, 25, 28)); p.dy = 0;
    const s = o.step, q = s == null ? 0 : [-2, 0, 2, 0][s]; p.fill(G, E(27 - q, 60, 3.8, 2)); p.fill(G, E(38 + q, 60, 3.8, 2)); p.fill('#fff6e8', C(24, 46, 41, 46, 45 + q / 2, 59, 20 + q / 2, 59)); for (const x of [26, 32, 38]) p.row('#d2c4b4', x, 50, 1, 8); p.row('#f2b33d', 22, 57, 22); p.dy = o.b;
    arm(p, 42, 42, G, G); p.row('#f2b33d', 39, 45, 7, 2); p.fill('#fff6e8', C(22, 39, 30, 36, 41, 37, 42, 48, 23, 48)); p.fill(G, C(29, 35, 38, 35, 36, 40, 32, 41)); p.fill('#7a4ab0', C(22, 37, 28, 36, 42, 48, 42, 53, 36, 51)); p.fill('#f2b33d', P(22, 47, 42, 47, 42, 50, 22, 50)); p.fill('#38e0c0', E(32, 48.5, 2.2));
    p.fill(G, E(33, 27, 13, 12), { soft: 1 }); p.fill(H, C(18, 28, 18, 17, 27, 11, 40, 11, 47, 19, 46, 27, 41, 20, 33, 18, 25, 21, 21, 32)); face(p, o, { eye: '#e0a010', brow: '#1f6a40', lips: '#8a2f6a', blush: '#5fae6a' }); p.dot('#241222', 28, 27, 41, 27); p.dot('#5fae6a', 24, 30, 25, 31, 24, 32, 43, 30, 42, 31);
    for (const [x, y, u, v, m] of [[23, 14, 14, 6 + w, -1], [30, 11, 26, 4 + w, -1], [37, 11, 41, 4 + w, 1], [43, 14, 53, 7 - w, 1], [46, 21, 57, 21 + w, 1], [19, 22, 8, 19 - w, -1]]) { for (let i = 0; i <= 12; i++) { const t = i / 12; p.fill(i % 4 ? H : '#8fdc6a', E(x + (u - x) * t + Math.sin(t * 5) * 2 * m, y + (v - y) * t, 2), { line: 0 }); } p.fill('#5fc06a', E(u + m, v, 3.4, 2.8)); p.dot('#ffe15a', u + m * 2, v - 1).dot('#e03a5a', u + m * 5, v + 1, u + m * 6, v); }
    p.fill('#f2b33d', C(21, 20, 33, 15, 45, 19, 45, 22, 33, 18, 21, 24)); p.fill('#d8322a', E(34, 17, 2.2)); arm(p, 21, 42, G, G); p.row('#f2b33d', 18, 45, 7, 2);
  },
  robin(p, o) {
    p.dy = o.b; p.fill('#7a4526', C(12, 32, 19, 30, 24, 50, 17, 53)); for (const x of [11, 14, 17]) { p.row('#e8d8b0', x, 24, 1, 8); p.row(x === 14 ? '#ffd75e' : '#d8322a', x - 1, 22, 3, 4); } p.dy = 0; legs(p, o, '#4f7a3c', '#6b3f28'); p.dy = o.b; const K = '#f2c096';
    arm(p, 42, 42, '#e8d8b0', K); p.row('#6b3f28', 39, 45, 7, 3); p.fill('#3a8a4a', C(22, 37, 41, 37, 42, 50, 45, 57, 38, 55, 32, 58, 26, 55, 19, 57, 21, 48)); p.dot('#1f5a32', 32, 41, 31, 42, 33, 42, 32, 43, 31, 44, 33, 44, 32, 45); p.fill('#6b3f28', P(21, 47, 43, 47, 43, 50, 21, 50)); p.fill('#ffd75e', P(30, 46, 35, 46, 35, 51, 30, 51)); p.fill('#6b3f28', P(22, 37, 26, 36, 43, 46, 41, 49));
    p.fill('#e0a040', C(18, 24, 24, 18, 22, 30, 21, 36, 17, 33)); p.fill(K, E(18, 29, 3, 3.6)); p.fill(K, E(32, 27, 13.5, 12), { soft: 1 }); p.fill('#e0a040', C(18, 22, 30, 16, 44, 17, 45, 24, 38, 21, 32, 24, 28, 20, 21, 28)); face(p, o, { brow: '#a86a20', eye: '#2f7a4a' }); p.dot('#a86a20', 34, 39, 35, 39, 34, 40, 33, 33, 34, 33, 37, 33, 38, 33);
    p.fill('#2f7a40', C(23, 35, 32, 39, 43, 35, 45, 40, 33, 44, 20, 41)); p.fill('#2f7a40', C(9, 22, 22, 9, 34, 6, 46, 14, 58, 19, 60, 22, 46, 21, 32, 18, 18, 22)); p.fill('#3f9a52', C(20, 15, 28, 4, 38, 5, 47, 16, 32, 15)); p.fill('#e03a2e', C(25, 13, 16, 7, 9, -1, 19, 0, 27, 6, 30, 12)); p.dot('#ffb09a', 13, 1, 16, 3, 19, 5, 22, 8, 25, 10); arm(p, 21, 42, '#e8d8b0', K); p.row('#6b3f28', 18, 45, 7, 3);
  },
  dracula(p, o) {
    const K = '#e6dcf0', B = '#2c2440'; p.dy = o.b; p.fill('#b81f3a', C(18, 36, 46, 36, 54, 58, 45, 55, 39, 59, 32, 55, 25, 59, 19, 55, 10, 58)); p.dy = 0; legs(p, o, B, '#1c1630'); p.dy = o.b; arm(p, 43, 42, B, K);
    p.fill('#4a3a6a', C(22, 37, 41, 37, 42, 52, 22, 52)); p.fill('#fff6f0', P(27, 36, 37, 36, 33, 49)); p.fill('#d8244a', C(27, 39, 32, 41, 37, 39, 37, 44, 32, 42, 27, 44)); p.dot('#ffd75e', 32, 47, 32, 50); p.fill(B, C(13, 40, 21, 36, 25, 40, 21, 57, 9, 59)); p.fill('#ffd75e', E(24, 39, 2));
    p.fill('#b81f3a', C(17, 38, 10, 24, 14, 20, 24, 34)); p.fill('#b81f3a', C(47, 38, 54, 24, 50, 20, 40, 34)); p.fill(K, C(18, 26, 10, 21, 15, 30, 19, 33)); p.fill(K, E(32, 27, 13.5, 12.5), { soft: 1 }); face(p, o, { brows: 1, brow: B, eye: '#d8244a', lips: 0, blush: '#c8a0d8' });
    p.fill(B, C(18, 27, 17, 15, 25, 7, 39, 6, 47, 15, 47, 25, 43, 19, 38, 17, 33, 23, 28, 17, 22, 20)); p.dot('#6a5a90', 25, 11, 27, 10, 29, 9, 31, 9, 36, 10, 38, 11); p.dot('#7a2040', 31, 35, 32, 36, 33, 36, 34, 36, 35, 36, 36, 36, 37, 35, 38, 34); p.dot('#ffffff', 33, 37, 33, 38, 36, 37, 36, 38); arm(p, 20, 43, B, K);
  },
  piper(p, o) { // áo hai màu, nón lông chim, sáo cầm tay
    const K = '#f6cda6', A = '#d8322a', Y = '#ffc33a'; p.dy = o.b; p.fill('#8a1f3a', C(18, 37, 44, 37, 47, 54, 38, 57, 24, 57, 14, 54)); p.dy = 0; legs(p, o, '#3f7a4a', '#7a4526'); p.dy = o.b; arm(p, 42, 42, A, K);
    p.fill(Y, C(22, 38, 32, 36, 32, 56, 27, 53, 24, 57, 20, 52)); p.fill(A, C(32, 36, 42, 38, 44, 52, 40, 57, 36, 53, 32, 56)); p.fill('#5a3322', P(21, 47, 43, 47, 43, 50, 21, 50)); p.fill('#fff0c0', E(32, 48.5, 2.4)); for (const [x, y] of [[28, 41], [28, 44]]) p.dot(A, x, y); for (const [x, y] of [[36, 41], [36, 44]]) p.dot(Y, x, y);
    p.fill('#b8622a', C(17, 24, 25, 17, 23, 32, 22, 38, 16, 35)); p.fill('#b8622a', C(44, 20, 49, 26, 47, 34, 43, 30)); p.fill(K, E(32, 27, 13.5, 12), { soft: 1 }); p.fill('#b8622a', C(18, 23, 30, 16, 44, 17, 46, 25, 39, 21, 33, 23, 27, 21, 21, 28)); face(p, o, { brow: '#8a4218', eye: '#3a6ab0', lips: 0 }); p.dot('#a03a34', 34, 35, 35, 35, 34, 36);
    p.fill('#4f9a5a', C(21, 36, 32, 40, 44, 36, 45, 40, 33, 43, 20, 40)); p.fill(A, C(14, 21, 20, 8, 32, 3, 32, 18, 22, 21)); p.fill(Y, C(32, 3, 43, 6, 50, 18, 42, 19, 32, 18)); p.fill('#5a3322', C(12, 20, 32, 16, 54, 18, 54, 22, 32, 20, 13, 24)); p.fill('#6fd0ea', C(22, 14, 13, 9, 9, -1, 18, 1, 25, 8)); p.dot('#e8fbff', 13, 2, 15, 4, 17, 6, 19, 8, 21, 11);
    p.fill('#c8843c', P(37, 35, 40, 34, 54, 42, 52, 45)); p.dot('#5a3018', 43, 38, 46, 40, 49, 42); p.fill(K, E(45, 42, 3, 2.8)); arm(p, 21, 42, Y, K);
  },
  anansi(p, o) { // áo blouse trắng, khăn kente, kính tròn, bốn chân nhện sau lưng
    const K = '#9a5f3c', B = '#33264a', w = o.b; p.dy = o.b; for (const [x, y, u, v, m] of [[16, 22, 4, 10 + w, -1], [15, 42, 1, 52 - w, -1], [48, 22, 60, 10 - w, 1], [49, 42, 63, 52 + w, 1]]) { const hx = 32 + m * 10, hy = 40, ex = x - m * -4, ey = y - 6; for (let i = 0; i <= 14; i++) { const t = i / 14, q = 1 - t; p.fill(i % 5 === 3 ? '#ff9a3d' : B, E(q * q * hx + 2 * q * t * ex + t * t * u, q * q * hy + 2 * q * t * ey + t * t * v, 2.3 - t * .8), { line: i % 2 }); } } p.dy = 0; legs(p, o, '#3a4a6a', '#2a2030'); p.dy = o.b;
    arm(p, 43, 42, '#f6f2ff', K); p.fill('#f6f2ff', C(21, 37, 42, 37, 43, 48, 46, 58, 36, 57, 33, 50, 30, 57, 18, 58, 21, 48)); p.fill('#3f8a5a', C(28, 37, 37, 37, 34, 52, 31, 52)); p.dot('#c8bfe0', 24, 50, 25, 50, 26, 50, 39, 50, 40, 50, 41, 50); p.row('#d8324a', 38, 43, 5, 1).row('#d8324a', 40, 41, 1, 5);
    const Q = ['#ffb03a', '#d8322a', '#2f8a4a', '#241a30']; p.fill('#ffb03a', C(19, 36, 32, 40, 45, 36, 46, 41, 33, 45, 19, 42)); p.fill('#ffb03a', P(22, 41, 28, 43, 27, 54, 21, 53)); for (let i = 0; i < 9; i++) p.row(Q[1 + i % 3], 20 + i * 3, 39 + (i > 2 && i < 7 ? 2 : 0), 2, 2); for (let i = 0; i < 4; i++) p.row(Q[1 + i % 3], 22, 44 + i * 2 + (i >> 1), 5, 1);
    for (const [x, y] of [[18, 30], [17, 24], [47, 30], [48, 24]]) p.fill('#2a1c26', C(x - 2, y - 4, x + 3, y - 4, x + 2, y + 7, x - 2, y + 8)); p.fill(K, E(32, 27, 13.5, 12), { soft: 1 }); p.fill('#2a1c26', C(18, 24, 17, 14, 24, 7, 33, 5, 42, 8, 47, 15, 46, 23, 40, 18, 32, 19, 24, 18)); for (const x of [23, 28, 34, 40]) p.fill('#2a1c26', E(x, 9 - (x > 25 && x < 38 ? 3 : 0), 3.4, 4)); p.dot('#ffb03a', 23, 6, 28, 3, 34, 3, 40, 6); p.dot('#6a4a60', 27, 12, 28, 11, 35, 11, 36, 12);
    face(p, o, { eye: '#e88a1a', brow: '#2a1c26', lips: 0, blush: '#c8704a' }); for (const c of [28, 39]) for (let i = 0; i < 60; i++) { const a = i / 60 * TAU; p.dot('#ffe08a', Math.round(c + Math.cos(a) * 5), Math.round(28 + Math.sin(a) * 5)); } p.dot('#ffe08a', 33, 27, 34, 27); p.dot('#5a2a20', 31, 35, 32, 36, 33, 36, 34, 36, 35, 36, 36, 35, 37, 34); p.dot('#ffffff', 33, 35, 34, 35, 35, 35); arm(p, 20, 43, '#f6f2ff', K);
  },
  baba(p, o) { // khăn trùm hoa, mũi dài, khăn choàng tím, băng đô tập yoga
    const K = '#eebd98', R = '#d8324a', s = o.step, q = s == null ? 0 : [-2, 0, 2, 0][s]; p.fill('#6b3f28', E(27 - q, 60, 4, 2.2)); p.fill('#6b3f28', E(38 + q, 60, 4, 2.2)); p.fill('#3f5a8a', C(23, 45, 42, 45, 47 + q / 2, 59, 18 + q / 2, 59)); p.row('#ffc94d', 21, 55, 24).row('#d8324a', 21, 57, 24); p.dy = o.b;
    arm(p, 43, 43, '#7a4aa0', K); p.fill('#fff0dc', C(27, 42, 38, 42, 40, 56, 25, 56)); p.dot(R, 29, 51, 33, 53, 36, 51); p.dot('#4f9a4a', 30, 53, 35, 53); p.fill('#7a4aa0', C(18, 40, 32, 36, 46, 40, 45, 49, 36, 45, 32, 50, 28, 45, 19, 49)); for (const x of [21, 25, 29, 35, 39, 43]) p.dot('#d0a8f0', x, 46 + (x % 2), x, 47);
    p.fill(R, C(15, 27, 17, 12, 32, 5, 46, 11, 49, 26, 45, 38, 32, 42, 19, 38)); p.fill(K, E(33, 28, 12, 11), { soft: 1 }); p.fill('#d8d4e0', C(22, 24, 27, 16, 40, 16, 45, 24, 38, 20, 33, 22, 28, 20)); face(p, o, { eye: '#2f8a5a', brow: '#a8a4b4', lips: 0, brows: 1, blush: '#e88a70' });
    p.fill(K, C(34, 32, 38, 31, 45, 35, 42, 38, 36, 36)); p.dot('#c87a5a', 42, 36, 41, 37); p.row('#a03a34', 30, 38, 5); p.dot('#ffffff', 32, 39); for (const [x, y] of [[21, 17], [29, 10], [38, 11], [45, 19], [18, 27], [46, 28]]) { p.fill('#ffe08a', E(x, y, 2.2), { line: 0 }); p.dot('#ffffff', x, y); } p.fill(R, C(30, 40, 24, 46, 27, 48, 33, 43, 38, 48, 41, 45, 35, 40)); arm(p, 20, 43, '#7a4aa0', K);
  },
};
const heroCache = {};
// key: 'id', 'id@i1' (thở ra), 'id@b' (chớp mắt), 'id@w0'..'id@w3' (bước đi); thêm '@trang phục' và '@mũ,áo,giày' (gear.js)
function heroPix(key) {
  if (heroCache[key]) return heroCache[key]; const [id, m = '', wear = skinNow(baseId(id)), gear] = key.split('@'), p = new Pix(HW, HH), o = { b: m === 'i1' || m === 'w0' || m === 'w2' ? 1 : 0, blink: m === 'b', step: m[0] === 'w' ? +m[1] : null };
  TINT = wear === 'c' ? CLAY : tintOf(baseId(id), +wear); p.dx = 3; HERO[id](p, o); if (wear !== 'c') TINT = null; if (gear) { wearGear(p, o, gear); if (id.startsWith('frank#')) sewOver(p, o, id); } TINT = null; p.dx = p.dy = 0; p.c.fill(0, 61 * HW); return heroCache[key] = p.rim().canvas();
}

/* ---------- đúc hình vector trong icons.js thành pixel ---------- */
// Mỗi điểm lấy màu chiếm nhiều nhất trong ô (không trộn màu nên nét sắc), rồi thêm mép sáng và mép tối
function mold(n, draw) {
  const K = 4, c = document.createElement('canvas'); c.width = c.height = n * K; const x = c.getContext('2d', { willReadFrequently: true }); x.scale(n * K / 124, n * K / 124); x.translate(62, 62); draw(x);
  const d = new Uint32Array(x.getImageData(0, 0, n * K, n * K).data.buffer), p = new Pix(n, n), dark = v => (v & 255) + (v >> 8 & 255) + (v >> 16 & 255) < 130;
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const m = new Map(); let on = 0; for (let v = 0; v < K; v++) for (let u = 0; u < K; u++) { const q = d[(j * K + v) * n * K + i * K + u]; if (q >>> 24 < 128) continue; on++; const k = (q | 0xff000000) >>> 0; m.set(k, (m.get(k) || 0) + (dark(k) ? 1.25 : 1)); }
    if (on < K * K * .45) continue; let best = 0, w = 0; for (const [k, v] of m) if (v > w) { best = k; w = v; } p.c[j * n + i] = best;
  }
  const s = p.c.slice(), at = (i, j) => i < 0 || j < 0 || i >= n || j >= n ? 0 : s[j * n + i], hard = v => !v || dark(v), un = v => [v & 255, v >> 8 & 255, v >> 16 & 255];
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const v = at(i, j); if (hard(v)) { if (v) p.c[j * n + i] = pack(LINE); continue; } const up = hard(at(i, j - 1)) || hard(at(i - 1, j)), dn = hard(at(i, j + 1)) || hard(at(i + 1, j)); if (up !== dn) p.c[j * n + i] = pack(up ? mixc(un(v), [255, 246, 210], .32) : mixc(un(v), [70, 24, 80], .28)); }
  return p.canvas();
}
// Phóng to nguyên khối để khi xoay hay thu phóng thì các điểm vẫn vuông
function blow(c, k) { const o = document.createElement('canvas'); o.width = c.width * k; o.height = c.height * k; const x = o.getContext('2d', CPU); x.imageSmoothingEnabled = false; x.drawImage(c, 0, 0, o.width, o.height); return o; }
function dye(c, col) { const o = document.createElement('canvas'); o.width = c.width; o.height = c.height; const x = o.getContext('2d', CPU); x.drawImage(c, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = col; x.fillRect(0, 0, o.width, o.height); return o; }
