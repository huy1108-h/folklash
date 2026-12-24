// Bốn map: sân đấu, địa hình, quái riêng, trùm riêng. Mặt sân là ảnh pixel, mỗi điểm rộng 2,4 đơn vị trong trận.
// hp, dmg: quái mạnh thêm bao nhiêu. bhp, bdmg: riêng cho trùm. coin: hệ số xu. price: giá mở bằng xu (thắng map trước thì khỏi tốn).
const MAPS = {
  drum: { name: 'Bronze Drum', s: 'Open ground', ic: 'i_check', boss: 'holy', foe: '', hp: .9, dmg: .8, bhp: .8, bdmg: .85, mild: .06, coin: 1, price: 0, out: '#143a4a', land: 'giong' },
  fjord: { name: 'Frozen Fjord', s: 'Slippery ice', ic: 'p_ice', boss: 'jotun', foe: 'wolf', hp: 1.02, dmg: .97, bhp: 1.05, bdmg: 1.05, mild: .05, coin: 1.25, price: 0, out: '#173a5c', land: 'viking', terra: 'ice' },
  sands: { name: 'Cursed Sands', s: 'Quicksand slows you', ic: 'e_slow', boss: 'anubis', foe: 'mummy', hp: 1.14, dmg: 1.05, bhp: 1.45, bdmg: 1.4, coin: 1.5, price: 150, after: 'fjord', out: '#5a3040', land: 'xacuop', terra: 'mud' },
  crater: { name: 'Dragon Crater', s: 'Lava bursts from below', ic: 'hoama', boss: 'dragon', foe: 'imp', hp: 1.2, dmg: 1.13, bhp: 1.05, bdmg: 1.1, coin: 2, price: 300, after: 'sands', out: '#7a1f1a', lava: 1, land: 'crater' },
  lagoon: { name: 'Storm Lagoon', s: 'Waves push everyone', ic: 'p_drop', boss: 'tide', foe: 'kappa', hp: 1.23, dmg: 1.14, bhp: .9, bdmg: .97, coin: 2.5, price: 450, after: 'crater', out: '#0e3350', surf: 1, land: 'lagoon' },
};
LANDS.crater = { draw(L, x, y) {
  L.sky(['#2a1030', '#5a1a3a', '#b0342e', '#ff8a3a'], 0, y - 4).stars(20, y - 70); const f = q => Math.max(0, Math.min(66, cone(x - 50, 96, 74)(q)) - (Math.abs(q - x + 50) < 14 ? 3 + wob(q / 2, 3) * 3 : 0)); L.range(y - 4, f, '#4a2440', '#7a3a50'); for (let q = 0; q < 40; q++) L.disc(Math.round(x - 50 + Math.sin(q / 5) * q * .3), y - 70 - q * 2, 4 + (q >> 2), q % 3 ? '#5a2a40' : '#7a3a48', .6);
  for (const [i, k] of [[-56, 1], [-47, -1], [-51, .3]]) for (let q = 0; q < 58; q++) L.row(q % 5 ? '#ff7a2e' : '#ffe15a', Math.round(x + i + k * q * .42 + Math.sin(q / 6) * 2), y - 66 + q, 3); L.range(y, hills(16, 24, 5), '#3a1c34', '#6a3048').ground(y, '#3a2434', '#ff8a3a', ['#2a1828', '#54303c', '#ff6a2a']); for (const [i, h] of [[60, 30], [84, 44], [-104, 34]]) L.fill('#4a2c3c', P(x + i - 10, y + 3, x + i - 2, y - h, x + i + 3, y - h + 8, x + i + 11, y + 3)); } };

LANDS.lagoon = { draw(L, x, y) { // vịnh đá vôi lúc giông
  L.sky(['#16243f', '#24506a', '#4a9a98', '#b8dcb0'], 0, y - 16); for (let i = 0; i < 16; i++) L.disc(Math.round(hsh(i) * L.w), Math.round(8 + hsh(i + 30) * 24), 9 + i % 4 * 3, i % 2 ? '#1c3250' : '#2c4a66', .8); let u = x + 58, v = 30; for (let i = 0; i < 44; i++) { L.row('#fff6c0', u, v + i, i % 3 ? 2 : 3); u += i % 9 < 5 ? 1 : -2; }
  for (const [i, w, h] of [[-88, 30, 84], [84, 34, 96], [-48, 20, 52], [44, 18, 40]]) { L.karst(x + i, y - 14, w, h, '#3a7a78', '#7cc49a', '#22505c'); for (let k = 0; k < 7; k++) L.fill(k % 3 ? '#3f9a5c' : '#7cc462', E(x + i + (hsh(k + w) - .5) * w * .7, y - 14 - h + hsh(k + 8) * 8, 6, 3.4), { line: 0 }); }
  L.water(y - 16, L.h, ['#4fb0b0', '#2a7c94', '#1c5674'], '#e8fff0', x); for (let j = 0; j < 4; j++) for (let q = 0; q < L.w; q++) { const t = y - 8 + j * 9 + Math.round(Math.sin(q / 9 + j * 2) * 2.4); L.dot(Math.sin(q / 9 + j * 2) > .3 ? '#f4fffa' : '#8fdcd8', q, t); } } };

/* ---------- mặt sân ---------- */
const FT = 2.4, FN = Math.round(2 * (R + 70) / FT), FC = FN / 2, FR = R / FT;
function disk(p, r, pickCol) { for (let y = 0; y < FN; y++) for (let x = 0; x < FN; x++) { const u = x + .5 - FC, v = y + .5 - FC, d = Math.hypot(u, v); if (d <= r) { const c = pickCol(u, v, d, BAY[(y & 3) << 2 | x & 3]); if (c) p.c[y * FN + x] = hx(c); } } }
const cell = (x, y) => hsh(x * 7.13 + y * 57.7 + 3), soft = t => t * t * (3 - 2 * t); // nhiễu hai chiều, không để lộ sọc ngang dọc
const blot = (u, v, k) => { const one = (x, y) => { const a = Math.floor(x), b = Math.floor(y), s = soft(x - a), t = soft(y - b); return (cell(a, b) * (1 - s) + cell(a + 1, b) * s) * (1 - t) + (cell(a, b + 1) * (1 - s) + cell(a + 1, b + 1) * s) * t; }; return one(u / k + 40, v / k + 40) * .68 + one(u / k * 2.3 + 90, v / k * 2.3 + 90) * .32; };
const crack = (p, x, y, a, n, cols, w = 2) => { for (let i = 0; i < n; i++) { a += (hsh(i * 3.7 + x) - .5) * .9; x += Math.cos(a) * 1.6; y += Math.sin(a) * 1.6; const k = w * (1 - i / n) + .6; if (Math.hypot(x - FC, y - FC) > FR - 5) break; p.fill(cols[0], E(x, y, k + 1), { line: 0, flat: 1 }); if (cols[1]) p.late.push([x, y, k * .6, cols[1]]); if (i % 14 === 13 && n > 24) crack(p, x, y, a + (hsh(i + y) > .5 ? 1 : -1), n * .4, cols, w * .6); } };
const around = (n, r, f, o = 0) => { for (let i = 0; i < n; i++) { const a = (i + o) / n * TAU; f(FC + Math.cos(a) * r, FC + Math.sin(a) * r, a, i); } };
const FLOOR = {
  fjord(p) {
    disk(p, FR + 24, (u, v, d, b) => d > FR + 14 + wob(Math.atan2(v, u) * 6 + 20, 2) * 9 ? 0 : d > FR + 4 ? '#8fc4e4' : '#1f4a70'); disk(p, FR, (u, v, d, b) => { const n = blot(u, v, 34); return n > .55 + b * .1 ? '#eef7ff' : n > .36 + b * .1 ? '#dcecf8' : '#c6dff0'; });
    for (let i = 0; i < 220; i++) { const a = hsh(i) * TAU, r = Math.sqrt(hsh(i + 300)) * (FR - 8); p.row(i % 3 ? '#b4d2e8' : '#ffffff', Math.round(FC + Math.cos(a) * r), Math.round(FC + Math.sin(a) * r), 2 + i % 4); }
    for (let i = 0; i < 9; i++) crack(p, FC + (hsh(i * 9) - .5) * FR * 1.5, FC + (hsh(i * 5 + 3) - .5) * FR * 1.5, hsh(i) * TAU, 40, ['#9cc4e0'], 1);
    for (const r of [FR * .3, FR * .27]) for (let a = 0; a < 900; a++) p.dot('#7fb0d4', Math.round(FC + Math.cos(a / 143) * r), Math.round(FC + Math.sin(a / 143) * r)); around(8, FR * .285, (x, y, a, i) => { p.fill('#7fb0d4', E(x, y, 9), { flat: 1, line: 0 }); p.fill('#eef7ff', E(x, y, 7), { flat: 1, line: 0 }); p.map(Math.round(x) - 2, Math.round(y) - 4, { k: '#4a86b4' }, [['k..k.', 'k.k..', 'kk...', 'k.k..', 'k..k.', 'k....', 'k....'], ['..k..', '.k.k.', 'k.k.k', '..k..', '..k..', '..k..', '..k..'], ['k...k', 'kk.kk', 'k.k.k', 'k...k', 'k...k', 'k...k', 'k...k'], ['kkk..', 'k..k.', 'k..k.', 'kkk..', 'k....', 'k....', 'k....']][i % 4]); });
    p.fill('#a4cbe6', poly(Array.from({ length: 24 }, (_, i) => { const a = i / 24 * TAU, r = i % 4 === 0 ? 48 : i % 2 ? 12 : 22; return [FC + Math.cos(a) * r, FC + Math.sin(a) * r]; })), { line: 0 }); p.fill('#eef7ff', E(FC, FC, 8), { line: 0 });
    around(18, FR * .94, (x, y, a, i) => { if (i % 3) { for (let k = 0; k < 3; k++) p.fill('#3a7a74', P(x, y - 20 + k * 6, x + 5 + k * 2.4, y - 8 + k * 6, x - 5 - k * 2.4, y - 8 + k * 6)); p.dot('#ffffff', Math.round(x), Math.round(y - 18), Math.round(x) - 1, Math.round(y - 16), Math.round(x) - 3, Math.round(y - 9), Math.round(x) - 5, Math.round(y - 3)); } else { p.fill('#7a8aa0', C(x - 7, y + 6, x - 6, y - 12, x, y - 17, x + 6, y - 11, x + 7, y + 6)); p.dot('#6affff', Math.round(x), Math.round(y) - 8, Math.round(x), Math.round(y) - 6, Math.round(x) + 1, Math.round(y) - 5, Math.round(x) - 1, Math.round(y) - 3, Math.round(x), Math.round(y) - 1); } }, .5); },
  sands(p) {
    disk(p, FR + 24, (u, v, d) => d > FR + 12 + wob(Math.atan2(v, u) * 8 + 30, 4) * 10 ? 0 : d > FR + 5 ? '#a8683e' : '#5a3040'); disk(p, FR, (u, v, d, b) => { const n = Math.sin((v + Math.sin(u / 26 + wob(u / 40 + 20, 3) * 4) * 9) / 7.5); return n > .7 + b * .3 ? '#f4cf8a' : n < -.75 - b * .3 ? '#d8a45e' : '#e8ba74'; });
    const st = (r0, r1, c, c2) => disk(p, r1, (u, v, d, b) => d < r0 ? 0 : wob(u / 9 + 50, 7) + wob(v / 9 + 50, 8) < .62 ? 0 : (Math.floor(d / 13) + Math.floor((Math.atan2(v, u) + 9) * 3.8 + Math.floor(d / 13) * .5)) % 2 ? c : c2); st(0, FR * .44, '#cf9c62', '#d9a96e');
    for (const r of [FR * .44, FR * .41, FR * .2]) for (let a = 0; a < 1200; a++) if (hsh(a >> 3) > .15) p.dot('#a8744a', Math.round(FC + Math.cos(a / 191) * r), Math.round(FC + Math.sin(a / 191) * r)); p.fill('#c08a4e', C(FC - 42, FC, FC - 20, FC - 15, FC + 8, FC - 16, FC + 42, FC - 3, FC + 18, FC + 11, FC - 14, FC + 12)); p.fill('#f4cf8a', C(FC - 32, FC, FC - 14, FC - 10, FC + 8, FC - 10, FC + 30, FC - 2, FC + 12, FC + 6, FC - 12, FC + 7)); p.fill('#2f8a84', E(FC, FC - 2, 9)); p.fill('#33182c', E(FC, FC - 2, 4.4)); const q = FC | 0; for (let i = 0; i < 24; i++) p.row('#a8744a', q + 6 - (i >> 2), q + 11 + i, 3); for (let i = 0; i < 28; i++) p.row('#a8744a', Math.round(q - 10 - Math.sin(i / 7) * 14), q + 11 + i, 3); p.row('#a8744a', q - 40, q - 24, 78, 3);
    around(12, FR * .325, (x, y, a, i) => p.map(Math.round(x) - 3, Math.round(y) - 4, { k: '#a06a40' }, [['.kkk...', 'k...k..', '.kkk...', '..k....', 'kkkkk..', '..k....', '..k....', '..k....'], ['kkkkkkk', '.......', 'k.k.k.k', '.k.k.k.', '.......', 'kkkkkkk'], ['..kk...', '.k..k..', 'k.kk.k.', 'k.kk.k.', '.k..k..', '..kk...'], ['..kkk..', '.kkkkk.', 'kkk.kkk', '..k.k..', '..k.k..', '.kk.kk.']][i % 4]));
    around(16, FR * .93, (x, y, a, i) => { x = Math.round(x); y = Math.round(y); if (i % 4 === 0) { p.fill('#d8a45e', P(x - 9, y + 5, x - 6, y - 26, x, y - 33, x + 6, y - 26, x + 9, y + 5)); p.row('#a8744a', x - 2, y - 20, 4, 2).row('#a8744a', x - 1, y - 14, 2, 6).row('#a8744a', x - 3, y - 4, 6, 2); } else if (i % 4 === 2) { p.fill('#f4ecdc', E(x, y - 4, 7, 6)); p.fill('#f4ecdc', P(x - 4, y, x + 4, y, x + 3, y + 5, x - 3, y + 5)); p.map(x - 4, y - 6, { k: '#4a2c3c' }, ['kk...kk', 'kk...kk', '...k...']); } else { p.fill('#3f9a5c', C(x - 4, y + 5, x - 4, y - 15, x, y - 18, x + 4, y - 15, x + 4, y + 5)); p.fill('#3f9a5c', C(x + 3, y - 4, x + 10, y - 5, x + 9, y - 13, x + 13, y - 13, x + 14, y - 1, x + 3, y)); p.dot('#c8f0a0', x, y - 14, x, y - 9, x, y - 4).dot('#ff7fa0', x, y - 19, x + 1, y - 19); } }); },
  crater(p) {
    p.late = []; disk(p, FR + 28, (u, v, d, b) => d > FR + 18 + wob(Math.atan2(v, u) * 7 + 30, 6) * 8 ? 0 : d > FR + 6 ? (wob(u / 7 + 50, 2) + wob(v / 7 + 50, 3) > .95 + b * .2 ? '#ffc94d' : '#ff6a2a') : '#2a1420'); disk(p, FR, (u, v, d, b) => { const n = blot(u, v, 26); return n > .6 + b * .08 ? '#6a4654' : n > .38 + b * .08 ? '#5a3a48' : '#4c303e'; });
    for (let i = 0; i < 260; i++) { const a = hsh(i) * TAU, r = Math.sqrt(hsh(i + 200)) * (FR - 8); p.row(i % 3 ? '#402632' : '#7c5462', Math.round(FC + Math.cos(a) * r), Math.round(FC + Math.sin(a) * r), 2 + i % 3, 1 + i % 2); }
    around(9, FR * .5, (x, y, a, i) => crack(p, x, y, a + .4, 58, ['#33182a', '#a83c2c'], 2.2)); around(6, FR * .8, (x, y, a, i) => crack(p, x, y, a + 2, 38, ['#33182a', '#a83c2c'], 1.7)); for (const [x, y, r, c] of p.late) p.fill(c, E(x, y, r + .4), { line: 0, flat: 1 });
    p.fill('#33202c', E(FC, FC, 52), { flat: 1, line: 0 }); p.fill('#8a2a22', E(FC, FC, 47), { flat: 1, line: 0 }); p.fill('#4c303e', E(FC, FC, 44), { flat: 1, line: 0 }); p.fill('#a8382a', C(FC - 32, FC + 14, FC - 36, FC - 8, FC - 18, FC - 30, FC + 10, FC - 32, FC + 32, FC - 16, FC + 20, FC - 14, FC + 34, FC - 2, FC + 18, FC + 2, FC + 6, FC - 8, FC - 6, FC - 4, FC - 4, FC + 10, FC + 12, FC + 18, FC + 28, FC + 14, FC + 14, FC + 32, FC - 14, FC + 32)); p.fill('#ffc94d', E(FC + 9, FC - 17, 3.4), { line: 0 });
    around(18, FR * .94, (x, y, a, i) => { if (i % 3 === 0) { p.fill('#f0e0c8', C(x - 4, y + 5, x - 7, y - 10, x + 2 * Math.sign(FC - x), y - 27, x + 1, y - 9, x + 5, y + 5)); } else { p.fill('#3a2230', P(x - 11, y + 6, x - 4, y - 14 - i % 3 * 6, x + 2, y - 8, x + 6, y - 17, x + 12, y + 6)); p.dot('#ff7a2e', Math.round(x) - 4, Math.round(y) - 4, Math.round(x) - 3, Math.round(y) - 2, Math.round(x) - 4, Math.round(y), Math.round(x) + 5, Math.round(y) - 5, Math.round(x) + 4, Math.round(y) - 3); } }); },
};
FLOOR.lagoon = p => { // bãi cạn nước trong, ở giữa là xoáy nước khảm vỏ sò
  disk(p, FR + 28, (u, v, d, b) => { const w = wob(Math.atan2(v, u) * 7 + 30, 9) * 8; return d > FR + 18 + w ? 0 : d > FR + 11 + w * .5 ? '#dff8f0' : d > FR + 4 ? '#3f93a8' : '#1a4a66'; });
  disk(p, FR, (u, v, d, b) => { const n = blot(u, v, 30), q = Math.abs(blot(u + 60, v - 40, 17) - .5); return q < .022 ? '#a4dccb' : n > .6 + b * .1 ? '#8accbf' : n > .38 + b * .1 ? '#78bfb6' : '#68b0ad'; });
  for (let i = 0; i < 170; i++) { const a = hsh(i) * TAU, r = Math.sqrt(hsh(i + 300)) * (FR - 10); p.row(i % 3 ? '#5da3a2' : '#c4ead8', Math.round(FC + Math.cos(a) * r), Math.round(FC + Math.sin(a) * r), 2 + i % 3); }
  p.fill('#5ba0a4', E(FC, FC, 56), { flat: 1, line: 0 }); p.fill('#ecd9a8', E(FC, FC, 52), { flat: 1, line: 0 }); p.fill('#dcc48c', E(FC, FC, 45), { flat: 1, line: 0 }); p.fill('#ecd9a8', E(FC, FC, 42), { flat: 1, line: 0 });
  for (let k = 0; k < 3; k++) for (let i = 0; i < 230; i++) { const t = i / 230, a = t * 4.6 + k * TAU / 3, r = 5 + t * 34; p.fill(t > .85 ? '#7cc4bc' : '#3f93a8', E(FC + Math.cos(a) * r, FC + Math.sin(a) * r, 1 + t * 3.4), { flat: 1, line: 0 }); } p.fill('#ff9a8a', E(FC, FC, 5), { line: 0 });
  around(24, 48.5, (x, y, a, i) => p.fill(i % 2 ? '#ff9a8a' : '#fff6e4', E(x, y, 1.8), { flat: 1, line: 0 }));
  around(7, FR * .62, (x, y, a, i) => { if (i % 2) { p.fill('#ff9a6a', poly(Array.from({ length: 10 }, (_, j) => { const b = j / 10 * TAU + a, r = j % 2 ? 3 : 8; return [x + Math.cos(b) * r, y + Math.sin(b) * r]; }))); } else { p.fill('#fff0dc', C(x - 7, y + 3, x - 7, y - 4, x, y - 7, x + 7, y - 4, x + 7, y + 3, x, y + 6)); for (const j of [-4, 0, 4]) p.dot('#d8a890', Math.round(x) + j, Math.round(y) - 3, Math.round(x) + j, Math.round(y) - 1, Math.round(x) + Math.round(j * .7), Math.round(y) + 1); } }, .3);
  around(20, FR * .94, (x, y, a, i) => { x = Math.round(x); y = Math.round(y); if (i % 4 === 0) { p.fill('#4a7a80', C(x - 11, y + 6, x - 9, y - 12, x - 2, y - 24, x + 6, y - 14, x + 11, y + 6)); p.fill('#5fb068', C(x - 8, y - 11, x - 2, y - 25, x + 6, y - 14, x, y - 11)); } else if (i % 4 === 2) { const c = i % 8 === 2 ? '#ff7a8a' : '#ffb04a'; for (const [k, h] of [[-6, 13], [0, 20], [6, 11]]) { p.fill(c, C(x + k * .4 - 2, y + 5, x + k - 2, y - h, x + k + 2, y - h, x + k * .4 + 2, y + 5)); p.fill(c, E(x + k, y - h, 2.6), { line: 0 }); } } else { p.fill('#7a9a9a', E(x, y, 7, 5)); p.fill('#94b4ac', E(x + 7, y + 3, 4, 3)); } }); };
const floors = {};
function floorOf(id) { if (floors[id]) return floors[id]; for (const k in floors) if (k !== id) { drain(floors[k]); delete floors[k]; } let c; if (id === 'drum') c = makeFloor(); else { const p = new Pix(FN, FN); p.late = []; FLOOR[id](p); c = blow(p.canvas(), 2); } toImage(c).then(i => { if (floors[id] === c && !blank(i)) { floors[id] = i; drain(c); } }).catch(() => { }); return floors[id] = c; }
// Ảnh nhỏ của map ở màn chọn map: phong cảnh và con trùm
const thumbs = {};
const mapWide = id => mapThumb(id, id + '~', 264, 144, 196); // cảnh rộng cho màn chọn map: trùm đứng bên phải, quay mặt về phía tướng
function mapThumb(id, key = id, w = 200, h = 176, bx = 100) { if (thumbs[key]) return thumbs[key]; const m = MAPS[id], L = new Land(w, h), y = h - 20; LANDS[m.land].draw(L, w / 2, y - 6); const c = L.canvas(), x = c.getContext('2d'), b = beastPix(m.boss + '@1a'), B = BEAST[m.boss]; x.fillStyle = '#0c1a2466'; x.beginPath(); x.ellipse(bx + 4, y + 8, B.w * .36, 7, 0, 0, TAU); x.fill(); const k = Math.min(1, (key !== id ? h - 32 : h - 14) / B.foot); x.imageSmoothingEnabled = false; if (key !== id) { x.translate(bx * 2, 0); x.scale(-1, 1); } x.drawImage(b, Math.round(bx - B.w * k / 2), Math.round(y + 8 - B.foot * k), Math.round(b.width * k), Math.round(b.height * k)); return thumbs[key] = c.toDataURL(); }

/* ---------- địa hình trong trận ---------- */
function makeTerra() { // vài mảng băng trơn hay cát lún, chỗ mới mỗi trận
  const m = MAPS[G.run.map]; W.terra = []; if (!m.terra) return; for (let i = 0, n = 0; i < 6 && n < 60; n++) { const a = rnd(TAU), d = rnd(130, R - 110), t = { x: Math.cos(a) * d, y: Math.sin(a) * d, r: rnd(66, 104), s: rnd(99) }; if (W.terra.every(q => hyp(q.x - t.x, q.y - t.y) > q.r + t.r + 10)) { W.terra.push(t); i++; } }
}
const terraPix = {};
function drawTerra() {
  const kind = MAPS[G.run.map].terra; for (const t of W.terra) {
    const n = Math.round(t.r / FT), key = kind + n; let c = terraPix[key]; if (!c) { const p = new Pix(n * 2 + 6, n * 2 + 6), o = n + 3, edge = (x, y, k) => Math.hypot(x - o, (y - o) * 1.35) < n * k * (.9 + wob(Math.atan2(y - o, x - o) * 2 + 9, n) * .14);
      for (let y = 0; y < p.h; y++) for (let x = 0; x < p.w; x++) if (kind === 'ice') { if (edge(x, y, 1)) p.c[y * p.w + x] = hx(!edge(x, y, .92) ? '#f8fdff' : (x + y * 2 + n) % 34 < 5 ? '#d8f4ff' : edge(x, y - 2, .92) ? '#8fd0ee' : '#6fb4dc'); } else if (edge(x, y, 1)) { const q = Math.hypot(x - o, (y - o) * 1.35), a = Math.atan2((y - o) * 1.35, x - o); p.c[y * p.w + x] = hx(q < n * .16 ? '#7a4a30' : (q / n * 9 + a / TAU * 2 + 20) % 2 < .8 ? '#b07a44' : '#c8925a'); } c = terraPix[key] = p.canvas(); }
    const z = c.width * FT; cx.imageSmoothingEnabled = false; cx.drawImage(c, t.x - z / 2, t.y - z / 2, z, z); cx.imageSmoothingEnabled = true;
  }
}
const inTerra = o => W.terra.some(t => hyp(o.x - t.x, (o.y + 20 - t.y) * 1.35) < t.r * .9);

/* ---------- sóng quét ngang sân: đẩy mọi người, cuốn luôn đạn địch. Sóng của trùm thì đau, nhưng có một khe hở ---------- */
const SURFW = 120, surfIn = (o, s) => { const c = Math.cos(s.a), q = Math.sin(s.a), u = o.x * c + o.y * q, v = o.y * c - o.x * q; return u < s.s && u > s.s - SURFW && !(s.g !== undefined && Math.abs(v - s.g) < 92); };
function startSurf(a, dmg = 0) { const s = W.surf = { a, s: -R - 40, t: dmg ? 1 : 1.3, dmg }; if (dmg) s.g = clamp(W.p.y * Math.cos(a) - W.p.x * Math.sin(a) + pick([-1, 1]) * rnd(150, 260), -R * .55, R * .55); }
function stepSurf(dt) {
  const p = W.p, m = MAPS[G.run.map]; if (m.surf && !W.surf && !W.over && (W.surfT -= dt) <= 0) { W.surfT = W.boss ? 9 : 7; startSurf(rnd(TAU)); }
  const s = W.surf; if (!s) return; if (s.t > 0) { if ((s.t -= dt) <= 0 && !quiet('surf', 1)) noise(300, 1100, 1.3, .22, .8); return; }
  s.s += 330 * dt; const c = Math.cos(s.a), q = Math.sin(s.a), push = (o, v) => { o.x += c * v * dt; o.y += q * v * dt; };
  if (surfIn(p, s)) { push(p, 170); keep(p, 24); if (s.dmg) hurtMe(s.dmg, 'tide'); if (Math.random() < .3) puff(p.x, p.y + 20, '#dffaff', 1); }
  for (const e of W.foes) if (!e.f.boss && !e.dead && surfIn(e, s)) { push(e, e.f.elite ? 80 : 210); keep(e, e.r); } for (const o of W.drops) if (surfIn(o, s)) { push(o, 190); keep(o, 18); } if (!s.dmg) for (const b of W.bad) if (surfIn(b, s)) b.t = 0;
  if (s.s > R + SURFW) W.surf = null;
}
function drawSurf() {
  const s = W.surf; if (!s) return; const p = W.p, c = s.dmg ? '#1f5fc0' : '#2f8fc0';
  if (s.t > 0) { cx.save(); cx.translate(p.x, p.y); cx.rotate(s.a); cx.globalAlpha = .55 + (calm ? 0 : Math.sin(W.time * 14) * .3); cx.strokeStyle = s.dmg ? '#ff5a3c' : '#ffffff'; cx.lineWidth = 9; for (const i of [0, 1, 2]) { cx.beginPath(); cx.moveTo(-190 + i * 32, -26); cx.lineTo(-166 + i * 32, 0); cx.lineTo(-190 + i * 32, 26); cx.stroke(); } cx.restore(); cx.globalAlpha = 1; }
  cx.save(); cx.beginPath(); cx.arc(0, 0, R + 8, 0, TAU); cx.clip(); cx.rotate(s.a);
  if (s.g !== undefined) { cx.globalAlpha = .2; cx.fillStyle = '#f4fff0'; cx.fillRect(-R, s.g - 92, 2 * R, 184); cx.globalAlpha = 1; }
  const wall = (v0, v1) => { const edge = (off, k) => { for (let v = v0; v <= v1 + 1; v += 22) cx.lineTo(s.s + off + Math.sin(v / 34 + W.time * 5 + k) * 9, Math.min(v, v1)); }; cx.globalAlpha = .62; cx.fillStyle = c; cx.beginPath(); cx.moveTo(s.s - SURFW, v0); edge(0, 0); cx.lineTo(s.s - SURFW, v1); cx.fill(); cx.globalAlpha = .5; cx.strokeStyle = '#8fe4f4'; cx.lineWidth = 7; for (const o of [-38, -78]) { cx.beginPath(); edge(o, o); cx.stroke(); } cx.globalAlpha = 1; cx.strokeStyle = s.dmg ? '#ff8f7a' : '#f4ffff'; cx.lineWidth = 13; cx.beginPath(); edge(0, 0); cx.stroke(); };
  if (s.t <= 0) { if (s.g === undefined) wall(-R - 20, R + 20); else { wall(-R - 20, s.g - 92); wall(s.g + 92, R + 20); } } cx.restore();
}

/* ---------- vùng nguy hiểm báo trước ---------- */
// Vòng tròn đỏ đầy dần rồi nổ. foe: nổ trúng cả quái. ray: tia thẳng.
const danger = (x, y, r, t, dmg, o = {}) => W.haz.length < 60 && W.haz.push({ x, y, r, t, T: t, dmg, c: '#ff8a3a', ...o });
function stepHaz(dt) {
  const p = W.p, m = MAPS[G.run.map]; stepSurf(dt);
  if (m.lava && (W.lavaT -= dt) <= 0) { W.lavaT = W.boss ? 3.4 : 2.6 - Math.min(1, G.run.wave * .12); for (let i = 0; i < 2; i++) { const a = rnd(TAU), d = i ? rnd(R - 80) : rnd(30, 170), q = i ? { x: 0, y: 0 } : p, o = { x: q.x + Math.cos(a) * d, y: q.y + Math.sin(a) * d }; keep(o, 40); danger(o.x, o.y, 58, 1.15, 7 * CFG.dmg(Math.min(7, G.run.wave)) * tough(G.run).dmg, { foe: 1, by: ['hoama', 'a lava burst'] }); } }
  if (omenIs('stars') && !W.over && (W.starT = (W.starT ?? 2) - dt) <= 0) { W.starT = .75; for (let i = 0; i < 2; i++) { const a = rnd(TAU), d = i ? rnd(R - 60) : rnd(40, 240), o = i ? { x: Math.cos(a) * d, y: Math.sin(a) * d } : { x: p.x + Math.cos(a) * d, y: p.y + Math.sin(a) * d }; keep(o, 40); danger(o.x, o.y, 64, 1.2, 6 * CFG.dmg(Math.min(7, G.run.wave)) * tough(G.run).dmg, { foe: 1, star: 1, c: '#ffe15a', by: ['o_star', 'a falling star'] }); } }
  for (const h of W.haz) { if ((h.t -= dt) > 0) continue; const w = G.run.wave; if (h.safe) { floodHit(h); continue; }
    if (h.ray) { if (h.crew) crewHaz(h); const c = Math.cos(h.a), s = Math.sin(h.a), u = (p.x - h.x) * c + (p.y - h.y) * s, v = Math.abs((p.x - h.x) * s - (p.y - h.y) * c); if (u > 0 && u < h.l && v < h.r + 12) hurtMe(h.dmg, h.by); if (h.soft) { if (!quiet('bite', .1)) noise(1400, 500, .07, .16, 1.2); continue; } W.fx.push({ k: 'beam', x: h.x, y: h.y, a: h.a, l: h.l, r: h.r, c: h.c, t: .28, T: .28 }); jolt(4); S.boom(); continue; }
    if (h.crew && crewHaz(h)) continue; if (h.pole) popPole(h); ring(h.x, h.y, h.r, h.c, .3); W.fx.push({ k: 'flash', x: h.x, y: h.y, r: h.r * .8, t: .12, T: .12 }); puff(h.x, h.y, h.c, 9); puff(h.x, h.y, '#fff3c4', 4); jolt(3); S.boom(); if (!h.mine && (h.sq ? Math.max(Math.abs(p.x - h.x), Math.abs(p.y + 8 - h.y)) < h.sq : hyp(p.x - h.x, p.y - h.y) < h.r + 10)) hurtMe(h.dmg, h.by);
    if (h.foe) for (const e of W.foes) if (!e.dead && !e.f.boss && hyp(e.x - h.x, e.y - h.y) < h.r + e.r * .6) hurtFoe(e, (h.bite || (h.star ? 26 : 18)) * CFG.hp(Math.min(7, w)) * tough(G.run).hp, 0, 0, { dot: 1, c: '#ffa04a' }); if (h.bolt) skyHit(h);
  } W.haz = W.haz.filter(h => h.t > 0);
}
function drawHaz() {
  for (const h of W.haz) { const q = 1 - h.t / h.T; if (h.safe) { drawSafe(h, q); continue; } if (h.sq) { drawTileHaz(h); continue; } cx.save(); cx.translate(h.x, h.y); if (h.ray) { cx.rotate(h.a); cx.globalAlpha = .22 + q * .2; cx.fillStyle = '#e02a2a'; cx.fillRect(0, -h.r, h.l, h.r * 2); cx.globalAlpha = .55; cx.fillRect(0, -h.r * q, h.l, h.r * 2 * q); } else { cx.globalAlpha = .25; cx.fillStyle = h.mine ? '#3a8ae0' : '#e02a2a'; cx.beginPath(); cx.arc(0, 0, h.r, 0, TAU); cx.fill(); cx.globalAlpha = .55; cx.beginPath(); cx.arc(0, 0, h.r * q, 0, TAU); cx.fill(); cx.globalAlpha = .95; cx.strokeStyle = '#ffdf6a'; cx.lineWidth = 3; cx.beginPath(); cx.arc(0, 0, h.r, 0, TAU); cx.stroke(); } cx.restore(); if (h.ic) put(h.ic, 40, h.x, h.y - 300 * (1 - q) * (1 - q), { rot: calm ? 0 : (1 - q) * 5, a: Math.min(1, q * 4) }); if (h.fly) drawFly(h, q); if (h.coin) drawCoin(h, q); if (h.star) put('o_star', 44, h.x - 190 * (1 - q) , h.y - 380 * (1 - q), { a: Math.min(1, q * 3) }); }
}

/* ---------- trùm: mỗi con một bộ chiêu, dưới nửa máu thì dữ hơn ---------- */
const BOSS = {
  holy: { say: 'The fox is furious!', acts: ['ring', 'charge', 'fan', 'call'], b: 'luama', call: ['matroi', 5, 'chantinh'], c: '#ff8a3a' },
  jotun: { say: 'The giant roars!', acts: ['rocks', 'gap', 'charge', 'rocks', 'call'], b: 'p_ice', call: ['wolf', 3, 'chantinh'], c: '#8fd8ff' },
  anubis: { say: 'Anubis judges you!', acts: ['rays', 'spiral', 'blink', 'call'], b: 'p_orb', call: ['mummy', 4, 'chantinh'], c: '#6affc0' },
  dragon: { say: 'The dragon burns hotter!', acts: ['breath', 'charge', 'rocks', 'ring', 'call'], b: 'hoama', call: ['imp', 4, 'chantinh'], c: '#ff8a3a' },
  tide: { say: 'The sea rises!', acts: ['surge', 'gap', 'rocks', 'surge', 'rays', 'call'], b: 'p_drop', call: ['kappa', 4, 'chantinh'], c: '#5fd0f0' },
};
const bossDmg = e => { const id = Object.keys(MAPS).find(k => MAPS[k].boss === e.id); return 13.5 * (id ? mapOf(G.run, id).bdmg || 1 : 1) * tough(G.run).dmg; };
function bossTurn(e, a, low) {
  const p = W.p, B = BOSS[e.id], d = bossDmg(e), act = B.acts[e.n++ % B.acts.length]; e.t = low ? 1.5 : 2.1; e.cast = .55;
  if (act === 'ring') for (let j = 0; j < (low ? 2 : 1); j++) for (let i = 0; i < 18; i++) shoot(e, i / 18 * TAU + e.n + j * .17, 165 - j * 45, B.b, d);
  const dry = act === 'surge' && !W.surf; if (dry) { startSurf(a, d); e.t += .6; }
  if (act === 'gap' || act === 'surge' && !dry) { const g = a + rnd(-.9, .9); for (let j = 0; j < (low ? 2 : 1); j++) for (let i = 0; i < 26; i++) { const b = i / 26 * TAU; if (Math.abs(Math.atan2(Math.sin(b - g), Math.cos(b - g))) > .42) shoot(e, b, 185 - j * 50, B.b, d); } }
  if (act === 'twist') for (let i = 0; i < (low ? 4 : 3); i++) { const q = a + (i - 1) * 1.1 + rnd(-.2, .2), o = { x: e.x + Math.cos(q) * 130, y: e.y + Math.sin(q) * 130 }; keep(o, 50); addWind(o.x, o.y, { a: q, v: 128, t: 5.5, w: .8, hunt: 1, dmg: d }); }
  if (act === 'bones') boneLines(e, a, low, d); if (act === 'tiles') queenTiles(e, low, d); if (act === 'lanes') queenLanes(low, d); if (act === 'cage') poleCage(e, low, d); if (act === 'cue') cueWyrm(e, low, d);
  if (EDITS[act] && e.id === 'editor') { scold(e, act); EDITS[act](e, a, low, d); } else if (e.id === 'editor') scold(e, act);
  if (act === 'chomp') chomp(e, a, low, d); if (act === 'clap') clap(e, a, low, d); if (act === 'roll' || act === 'slam' || act === 'claw') shellAct(e, act, a, low, d);
  if (act === 'coins') coinRoll(e, a + Math.PI / 2, low, d);
  if (act === 'fan') for (let i = -4; i <= 4; i++) shoot(e, a + i * .17, 240, B.b, d);
  if (act === 'charge') { e.st = 1; e.t = .75; e.vx = Math.cos(a); e.vy = Math.sin(a); }
  if (act === 'rocks') for (let i = 0; i < (low ? 8 : 5); i++) { const q = rnd(TAU), l = i ? rnd(70, 250) : 0, o = { x: p.x + Math.cos(q) * l, y: p.y + Math.sin(q) * l }; keep(o, 30); danger(o.x, o.y, 66, 1 + i * .12, d * 1.1, { c: B.c, by: e.id }); }
  if (act === 'rays') for (const i of low ? [-2, -1, 0, 1, 2] : [-1, 0, 1]) danger(e.x, e.y, 20, .85, d * 1.2, { ray: 1, a: a + i * .42, l: 2 * R, c: B.c, by: e.id });
  if (act === 'spiral') { e.spin = low ? 2 : 1.4; e.t += 1.2; } if (act === 'breath') { e.spray = low ? 1.5 : 1.1; e.t += .9; }
  if (act === 'blink') { e.t = low ? .7 : 1; teleport(e, d); }
  if (act === 'call') for (let i = 0; i < B.call[1]; i++) mark(low && i === 0 ? B.call[2] : B.call[0]);
}
function bossFlow(e, dt, a) { // các chiêu kéo dài
  const B = BOSS[e.id], d = bossDmg(e); e.cast = Math.max(0, (e.cast || 0) - dt); e.tick = (e.tick || 0) - dt;
  if (e.spin > 0) { e.spin -= dt; e.cast = .1; if (e.tick <= 0) { e.tick = .13; e.turn = (e.turn || 0) + .33; for (const q of [0, TAU / 3, TAU * 2 / 3]) shoot(e, e.turn + q, 190, B.b, d); } return true; }
  if (e.spray > 0) { e.spray -= dt; e.cast = .1; if (e.tick <= 0) { e.tick = .07; const m = { ...e, x: e.x + e.face * 90, y: e.y - 40 }; shoot(m, Math.atan2(W.p.y - m.y, W.p.x - m.x) + rnd(-.42, .42), rnd(230, 330), B.b, d); } return true; }
  return false;
}

/* ---------- trùm dịch chuyển ---------- */
// Không bao giờ nhảy chỗ trong một khung hình: tan ra tại chỗ, chạy sang chỗ mới cho người chơi nhìn theo, rồi mới hiện lại và bắn một vòng đạn.
// e.tp = { t: được mấy giây, ax, ay: từ đâu, bx, by: tới đâu, d: sát thương vòng đạn }. Toàn số nên lưu giữa trận được. Lúc đang chạy thì e.down > 0: không ai ngắm hay đánh trúng.
const TP_OUT = .6, TP_GO = .55, TP_IN = .4, TP_ALL = TP_OUT + TP_GO + TP_IN, easeIO = k => k * k * (3 - 2 * k);
function landing(e, far) { // chỗ hiện ra: phải nằm trong màn hình (điện thoại cầm ngang rất thấp), không sát người chơi, không ngay chỗ cũ, né hai góc dưới vì có nút bấm
  const p = W.p, w = cv.clientWidth || 900, h = cv.clientHeight || 600, z = zoomOf(w, h), x0 = camAt(p.x, w / z), y0 = camAt(p.y, h / z), x1 = x0 + w / z, y1 = y0 + h / z; let best, top = -1e9;
  for (let i = 0; i < 48; i++) { const a = rnd(TAU), l = far * rnd(.88, 1.04), o = { x: p.x + Math.cos(a) * l, y: p.y + Math.sin(a) * l }; keep(o, e.r); const out = Math.max(0, x0 + 85 - o.x, o.x - x1 + 85, y0 + 115 - o.y, o.y - y1 + 95), low = o.y > y1 - 250 && Math.min(o.x - x0, x1 - o.x) < 230, s = rnd(60) - out * 4 - low * 90 - Math.max(0, far * .8 - hyp(o.x - p.x, o.y - p.y)) * 3 - Math.max(0, 190 - hyp(o.x - e.x, o.y - e.y)); if (s > top) { top = s; best = o; } }
  return best;
}
function teleport(e, d) { const o = landing(e, 285); e.tp = { t: 0, ax: e.x, ay: e.y, bx: o.x, by: o.y, d }; e.cast = e.kx = e.ky = 0; if (!quiet('tpout', .1)) tone(520, 110, .5, 'triangle', .1); }
function stepTele(e, dt) {
  const q = e.tp, was = q.t, at = s => was < s && q.t >= s, B = BOSS[e.id], foot = e.y + e.f.size * .42, dust = (n, x, y, c, up) => { if (!calm) for (let i = 0; i < n; i++) W.fx.push({ k: 'dot', x: x + rnd(-1, 1) * 46, y: y + rnd(-6, 8), vx: rnd(-60, 60), vy: rnd(-up, -20), r: rnd(3, 7), t: rnd(.25, .5), c }); }; q.t += dt;
  const beat = !calm && W.fx.length < 200 * LITE.k && Math.floor(was * 30) !== Math.floor(q.t * 30), D = TELE[e.id].dust;
  if (q.t < TP_OUT) { if (beat) dust(1, e.x, foot, pick(D), 130); return; }
  if (at(TP_OUT)) { q.ax = e.x; q.ay = e.y; dust(10, e.x, foot, D[0], 150); if (!quiet('tpgo', .1)) noise(500, 1500, TP_GO, .12, .8); }
  const k = clamp((q.t - TP_OUT) / TP_GO, 0, 1), u = easeIO(k); e.x = q.ax + (q.bx - q.ax) * u; e.y = q.ay + (q.by - q.ay) * u;
  if (k < 1) { e.down = .1; e.face = q.bx < q.ax ? -1 : 1; if (beat) { const y = e.y + e.f.size * .42 - (TELE[e.id].high || 0) * Math.sin(k * Math.PI); W.fx.push({ k: 'dot', x: e.x + rnd(-16, 16), y: y + rnd(-8, 8), vx: rnd(-25, 25), vy: rnd(-50, 0), r: rnd(4, 9), t: rnd(.35, .6), c: pick(D) }); } return; }
  e.face = W.p.x < e.x ? -1 : 1; if (e.down > 0) { e.down = 0; dust(14, e.x, e.y + e.f.size * .42, D[0], 170); jolt(5); if (!quiet('tpin', .1)) { tone(120, 560, .35, 'triangle', .12); noise(900, 250, .25, .14, .8); } }
  if (q.t >= TP_ALL) { e.tp = 0; e.cast = .45; ring(e.x, e.y, 130, B.c, .4); puff(e.x, e.y, B.c, 18); S.boom(); for (let i = 0; i < 12; i++) shoot(e, i / 12 * TAU, 150, B.b, q.d); }
}
function drawTeleLow() { // dấu báo chỗ trùm sắp hiện ra: vòng khép dần, mười hai vạch là hướng đạn sẽ bay
  for (const e of W.foes) { const q = e.tp; if (!q || e.dead) continue; const c = BOSS[e.id].c, k = clamp(q.t / (TP_OUT + TP_GO), 0, 1), r = e.r + 12, o = q.t > TP_OUT + TP_GO ? 1 - (q.t - TP_OUT - TP_GO) / TP_IN * .5 : Math.min(1, q.t * 5);
    cx.save(); cx.translate(q.bx, q.by); cx.globalAlpha = .2 * o; cx.fillStyle = c; cx.beginPath(); cx.arc(0, 0, r, 0, TAU); cx.fill(); cx.globalAlpha = .95 * o;
    for (const [s, l] of [[INK, 8], [c, 4]]) { cx.strokeStyle = s; cx.lineWidth = l; cx.beginPath(); cx.arc(0, 0, r, 0, TAU); cx.moveTo(r * (2 - k), 0); cx.arc(0, 0, r * (2 - k), 0, TAU); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, u = Math.cos(a), v = Math.sin(a); cx.moveTo(u * (r + 12), v * (r + 12)); cx.lineTo(u * (r + 14 + 30 * k), v * (r + 14 + 30 * k)); } cx.stroke(); }
    cx.restore(); TELE[e.id].low?.(e, q); }
  cx.globalAlpha = 1;
}
function drawTele(e) { // 0..1 ở mỗi khúc: tan (out), chạy (go), hiện (in)
  const q = e.tp, T = TELE[e.id], z = e.f.size, id = e.id + '@0' + (q.t > TP_OUT + TP_GO ? 'a' : ''), n = q.t < TP_OUT ? 0 : q.t < TP_OUT + TP_GO ? 1 : 2, k = [q.t / TP_OUT, (q.t - TP_OUT) / TP_GO, (q.t - TP_OUT - TP_GO) / TP_IN][n], y = e.y + z * .46;
  const body = (x, y, o = {}) => { put(id, z, x, y - z * .46, { flip: e.face, ...o }); if (e.flash > 0) put(id, z, x, y - z * .46, { flip: e.face, ...o, white: 1, a: .22 }); };
  if (calm) { shadow(e.x, y, z * .4); body(e.x, y, { a: [1 - k, .25, k][n] }); return; } T[['out', 'go', 'in'][n]](e, clamp(k, 0, 1), e.x, y, body, id);
}
const TELE = {
  // Anubis chìm xuống hố cát, chạy ngầm chỉ ló hai cái tai như vây cá mập, rồi trồi lên
  anubis: { dust: ['#e8c878', '#c89a4a', '#6affc0'], sunk(x, y, s, body, w = 1) { // s: chìm bao nhiêu
      const rx = 92 * w, ry = 25 * w; cx.save(); cx.beginPath(); cx.rect(x - 220, y - 420, 440, 414); cx.ellipse(x, y - 6, rx, ry, 0, 0, TAU); cx.clip(); body(x, y + s * 212); cx.restore(); cx.strokeStyle = '#e8c878'; cx.lineWidth = 7; cx.beginPath(); cx.ellipse(x, y - 6, rx, ry, 0, .12, Math.PI - .12); cx.stroke(); },
    pit(x, y, w) { if (w <= 0) return; for (const [c, m] of [['#b8863a', 1.14], ['#3a2438', 1], ['#1a0e22', .74]]) { cx.fillStyle = c; cx.beginPath(); cx.ellipse(x, y - 6, 92 * w * m, 25 * w * m, 0, 0, TAU); cx.fill(); } cx.strokeStyle = '#6affc0'; cx.lineWidth = 3; for (let i = 0; i < 3; i++) { const a = W.time * 5 + i * TAU / 3; cx.beginPath(); cx.ellipse(x, y - 6, 78 * w, 20 * w, 0, a, a + 1.1); cx.stroke(); } },
    low(e, q) { const y = e.f.size * .46; if (calm) return; if (q.t > TP_OUT) this.pit(q.ax, q.ay + y, 1 - (q.t - TP_OUT) / .25); if (q.t > TP_OUT + TP_GO * .6) this.pit(q.bx, q.by + y, Math.min(1, (q.t - TP_OUT - TP_GO * .6) / .2, (TP_ALL - q.t) / .12)); },
    out(e, k, x, y, body) { const w = Math.min(1, k / .3); this.pit(x, y, w); this.sunk(x + rnd(-2, 2), y, .86 * easeIO(clamp((k - .2) / .8, 0, 1)), body, w); },
    go(e, k, x, y, body) { for (const [d, w, h, c] of [[-4, 84, 20, '#7a5428'], [-6, 78, 15, '#c89a4a']]) { cx.fillStyle = c; cx.beginPath(); cx.ellipse(x, y + d, w, h, 0, 0, TAU); cx.fill(); } cx.save(); cx.beginPath(); cx.rect(x - 220, y - 420, 440, 418); cx.clip(); body(x, y + 146 + Math.sin(k * 30) * 4); cx.restore(); cx.fillStyle = '#e8c878'; cx.strokeStyle = '#7a5428'; cx.lineWidth = 3; for (const s of [-54, 0, 50]) { cx.beginPath(); cx.ellipse(x + s, y + 3, 30, 10, 0, 0, TAU); cx.fill(); cx.beginPath(); cx.ellipse(x + s, y + 3, 30, 10, 0, .3, Math.PI - .3); cx.stroke(); } },
    in(e, k, x, y, body) { const u = k < .7 ? easeIO(k / .7) * 1.06 : 1.06 - .06 * (k - .7) / .3; this.sunk(x, y, .86 * (1 - u), body, Math.max(.05, Math.min(1, (1 - k) / .3))); if (k > .7) body(x, y); } },
  // Thần đèn bị hút vào cây đèn, đèn bay vòng cung sang chỗ mới rồi bung khói ra lại
  ifrit: { dust: ['#5fb8ff', '#a8dcff', '#2a6ad0'], high: 120,
    lamp(x, y, s, r = 0) { if (s > 0) put('o_lamp', 62 * s, x, y - 18 * s, { rot: r }); },
    pour(x, y, u, body) { // u: đã chui vào đèn bao nhiêu
      cx.save(); cx.translate(x + 26 * u, y - 24 * u); cx.transform(1, 0, Math.sin(W.time * 22) * .3 * u, 1, 0, 0); cx.scale(1 - .93 * u, 1 + .3 * Math.sin(u * Math.PI) - .62 * u); body(0, 0); if (u > .15) body(0, 0, { white: '#7ac8ff', a: u * .8 }); cx.restore(); },
    out(e, k, x, y, body) { const u = easeIO(clamp((k - .2) / .75, 0, 1)); shadow(x, y - 4, 88 - 58 * u); this.pour(x, y, u, body); this.lamp(x, y, Math.min(1.15 - .15 * k, k / .18)); },
    go(e, k, x, y) { shadow(x, y - 4, 30 - 10 * Math.sin(k * Math.PI)); this.lamp(x, y - 120 * Math.sin(k * Math.PI), 1, e.face * k * TAU); },
    in(e, k, x, y, body) { const u = 1 - easeIO(clamp(k / .8, 0, 1)); shadow(x, y - 4, 88 - 58 * u); this.pour(x, y, u, body); this.lamp(x, y, Math.min(1, (1 - k) / .3)); } },
  // Koschei rã ra thành đống xương, đầu lăn trước xương nhảy theo sau, tới nơi thì ráp lại
  kosch: { dust: ['#e8e4d0', '#9af07a', '#b8b498'],
    pile(e, x, y, u, id) { // cắt hình thành sáu khúc, khúc dưới đổ trước. u: đã sụp bao nhiêu
      const im = sprite(id, e.f.size), b = BEAST.kosch, m = 1.2, w = b.w * m, h = b.h * m, foot = b.foot * m, n = 6, sh = im.height / n;
      for (let i = n - 1; i >= 0; i--) { const v = clamp(u * 1.7 - (n - 1 - i) * .14, 0, 1), f = v * v, s = i % 2 ? 1 : -1, y0 = y - foot + (i + .5) * h / n, y1 = y - 12 - (n - 1 - i) * 9; cx.save(); cx.translate(x + s * f * (10 + i * 5), y0 + (y1 - y0) * f - Math.sin(v * Math.PI) * 10 * (i < 2)); cx.rotate(s * f * .3); cx.scale(e.face * (1 - .3 * f), 1 - .3 * f); cx.drawImage(im, 0, i * sh, im.width, sh, -w / 2, -h / n / 2, w, h / n); cx.restore(); } },
    out(e, k, x, y, body, id) { shadow(x, y - 4, 88 - 20 * k); this.pile(e, x + (k < .25 ? rnd(-3, 3) : 0), y, clamp((k - .2) / .8, 0, 1), id); },
    go(e, k, x, y, body, id) { const q = e.tp, im = sprite(id, e.f.size), b = BEAST.kosch, sx = im.width / b.w, sy = im.height / b.h, pos = d => { const u = easeIO(clamp(k * 1.3 - d, 0, 1)); return [q.ax + (q.bx - q.ax) * u, q.ay + (q.by - q.ay) * u + e.f.size * .46, u]; };
      for (let i = 5; i >= 0; i--) { const [u, v, m] = pos(.06 + i * .05), l = Math.abs(Math.sin(k * 11 + i * 1.3)) * 34 * (m > 0 && m < 1), a = i * 2.4; shadow(u + Math.cos(a) * 24, v - 2 + Math.sin(a) * 8, 13); put('p_bone', 34, u + Math.cos(a) * 24, v - 10 + Math.sin(a) * 8 - l, { rot: k * 14 * e.face + i }); }
      const [u, v] = pos(0), l = Math.abs(Math.sin(k * 9)) * 30; shadow(u, v - 2, 34); cx.save(); cx.translate(u, v - 40 - l); cx.rotate(e.face * easeIO(k) * TAU * 2); cx.drawImage(im, 56 * sx, 0, 74 * sx, 72 * sy, -44, -43, 88, 86); cx.restore(); },
    in(e, k, x, y, body, id) { shadow(x, y - 4, 68 + 20 * k); this.pile(e, x, y - (k > .8 ? Math.sin((k - .8) / .2 * Math.PI) * 8 : 0), 1 - clamp(k / .85, 0, 1), id); } },
};

// Quái địa phương thứ hai của ba map đầu: lân múa làm thêm (Việt Nam), người tuyết vo tròn (Bắc Âu), mèo Ai Cập lúc có lúc không.
Object.assign(FOES, {
  lion: { name: 'Part-Time Lion', s: 'Dances around you and tosses firecrackers', hp: 26, spd: 104, dmg: 6, r: 21, size: 66, cash: 3, mind: 'party', k: 1.1 },
  snow: { name: 'Snow Problem', s: 'Rolls up and grows as it goes. Hates walls', hp: 27, spd: 62, dmg: 6, r: 19, size: 60, cash: 3, mind: 'ball', k: 1.1 },
  scat: { name: 'Schrodinger’s Cat', s: 'Hit it and it might be behind you', hp: 21, spd: 100, dmg: 6, r: 18, size: 58, cash: 3, mind: 'maybe', k: 1.1 },
});
MAPS.drum.foe2 = 'lion'; MAPS.fjord.foe2 = 'snow'; MAPS.sands.foe2 = 'scat'; Object.assign(FOECOL, { lion: '#ff5a3a', snow: '#e8f6ff', scat: '#d8b48a' });
Object.assign(PACK, {
  party(e, d, ux, uy) { // chạy vòng quanh theo nhịp trống, lâu lâu quăng một bánh pháo
    if (e.t <= 0 && d < 360) { e.t = 2.6; e.cast = .3; const o = { x: e.x + ux * Math.min(d, 150), y: e.y + uy * Math.min(d, 150) }; keep(o, 30); danger(o.x, o.y, 56, 1.15, e.dmg * 1.15, { c: '#ff6a3a', by: 'lion', foe: 1, fly: 'phao', fx: e.x, fy: e.y - 24 }); }
    const s = e.wob > 3 ? 1 : -1, k = clamp((d - 200) / 70, -1, 1), b = .75 + .5 * Math.max(0, Math.sin(W.time * 7 + e.wob)), x = ux * k - uy * s, y = uy * k + ux * s, l = hyp(x, y) || 1; return [x / l, y / l, b];
  },
  ball(e, d, ux, uy, dt) { // vo tròn, càng lăn càng to; đụng mép sân thì vỡ, đứng ngơ một lúc
    const base = FOES.snow, back = () => { e.f = base; e.r = base.r; e.spin = 0; e.st = 0; e.t = 2.2; };
    if (e.st === 2) {
      e.grow = Math.min(2, (e.grow || 1) + dt * .5); e.f = { ...base, size: base.size * e.grow }; e.r = base.r * e.grow; e.spin = (e.spin || 0) + dt * (13 - e.grow * 3) * (e.vx < 0 ? -1 : 1); e.face = Math.sign(e.vx) || 1;
      if (hyp(e.x, e.y) > R - e.r - 8 && e.x * e.vx + e.y * e.vy > 0) { puff(e.x, e.y, '#ffffff', 16); ring(e.x, e.y, e.r * 2, '#c8f0ff', .3); jolt(3); if (!quiet('splat', .15)) noise(900, 200, .25, .14, .8); back(); e.ice = 1.4; e.star = 1; return [0, 0, 0]; }
      if (e.t <= 0) { puff(e.x, e.y, '#ffffff', 10); back(); return [0, 0, 0]; } return [e.vx, e.vy, 3.1 + e.grow * 1.1];
    }
    if (e.st === 1) { if (e.t <= 0) { e.st = 2; e.t = 2.1; e.grow = 1; e.vx = ux; e.vy = uy; if (!quiet('roll', .15)) noise(300, 700, .4, .09, 1.2); } return [0, 0, 0]; }
    if (e.t <= 0 && d < 440) { e.st = 1; e.t = .7; }
  },
  maybe(e, d, ux, uy) { // trúng đòn thì biến mất rồi hiện ra phía bên kia người chơi, tối đa hai lần
    const p = W.p; e.was ??= e.hp; const hurt = e.hp < e.was - .5; e.was = e.hp; e.n0 ??= 2;
    if (hurt && e.n0 > 0) { e.n0--; puff(e.x, e.y, '#c8a0ff', 8); const l = clamp(d, 110, 190); e.x = p.x + ux * l; e.y = p.y + uy * l; keep(e, e.r); puff(e.x, e.y, '#c8a0ff', 8); e.cast = .4; say(e.x, e.y - 34, '?', '#c8a0ff', 1); if (!quiet('meow', .12)) tone(680, 940, .14, 'triangle', .05); }
    if (e.cast > 0) return [0, 0, 0]; return [ux, uy, 1];
  },
});

/* ---------- hình vẽ ---------- */
BEAST.lion = { w: 74, h: 76, foot: 71, draw(p, o) { // đầu lân đỏ vàng, dưới bụng lòi ra bốn cái chân mang giày
  const u = UP[o.f], s = SW[o.f] * 2, a = o.a ? 1 : 0, R0 = '#e23a2e', Y = '#ffc93a', W0 = '#fff6e8'; p.dy = 6; for (const [x, k] of [[12, s], [24, -s], [42, s], [54, -s]]) { p.fill('#2f3a6a', P(x + k, 50, x + 6 + k, 50, x + 6 + k, 62, x + k, 62)); p.fill('#ffffff', C(x - 1 + k, 60, x + 7 + k, 60, x + 10 + k, 65, x - 1 + k, 65)); }
  p.dy = 6 - u; p.fill('#ffffff', C(8, 32, 0, 24 + s, 1, 14 + s, 7, 20, 13, 30)); p.fill(R0, C(6, 30, 16, 24, 34, 24, 44, 34, 44, 52, 32, 55, 14, 54, 4, 50)); for (let i = 0; i < 5; i++) { p.fill(i % 2 ? Y : W0, C(5 + i * 8, 48, 13 + i * 8, 48, 12 + i * 8, 56 + (i + o.f) % 2 * 2, 6 + i * 8, 56 + (i + o.f) % 2 * 2)); } for (const [x, y] of [[12, 34], [22, 30], [20, 41], [31, 38]]) p.fill(Y, E(x, y, 3.4, 2.8), { line: 0 });
  const h = a ? -4 : 0; p.dy = 6 - u + h; p.fill(W0, C(28, 22, 34, 8, 52, 4, 68, 12, 72, 28, 68, 46, 50, 52, 32, 44)); p.fill(R0, C(33, 22, 38, 10, 52, 7, 64, 13, 67, 26, 62, 36, 50, 38, 37, 34), { soft: 1 }); p.fill(Y, C(46, 8, 48, 0, 53, -4 + 6, 57, 1, 57, 9)); p.fill('#3fb86a', E(52, 11, 3)); p.fill(R0, C(34, 14, 27, 5, 33, 3, 41, 9)); p.fill(R0, C(62, 10, 68, 2, 72, 6, 68, 14));
  for (const x of [43, 58]) { p.fill('#ffffff', E(x, 21, 5.4, 5.8)); p.fill('#1a1020', E(x + 1, 22, 2.6, 3), { line: 0 }); p.dot('#ffffff', x + 1, 21); p.row('#3fb86a', x - 5, 14, 11, 2); } p.fill(Y, C(46, 27, 52, 24, 57, 27, 56, 32, 47, 32)); if (a) { p.fill('#5a1420', C(37, 34, 51, 32, 66, 34, 63, 46, 40, 46)); p.fill('#ff8ab0', C(45, 41, 58, 41, 56, 46, 47, 46), { line: 0 }); for (const x of [41, 47, 53, 59]) p.row('#ffffff', x, 34, 3, 3); } else { p.fill(W0, C(36, 34, 51, 36, 66, 34, 63, 41, 51, 43, 39, 41)); p.row('#5a1420', 40, 37, 23, 1); } p.dy = 0; } };
BEAST.snow = { w: 64, h: 66, foot: 61, draw(p, o) { // người tuyết quạu; vo tròn thì chỉ còn cục tuyết có mặt
  const u = o.f % 2, W0 = '#f4faff', B = '#b8d4ec', K = '#2a2438'; if (o.a) { p.fill(W0, E(32, 34, 26, 26), { soft: 1 }); p.fill(B, C(10, 40, 20, 54, 36, 59, 50, 52, 40, 54, 24, 50), { line: 0 }); p.fill('#8a5a34', P(48, 14, 60, 6, 61, 9, 51, 18)); p.fill('#8a5a34', P(12, 48, 2, 54, 3, 57, 14, 52)); p.fill('#e0402e', C(12, 20, 20, 15, 30, 30, 26, 36)); p.fill(K, E(26, 28, 3.2, 3.8), { line: 0 }); p.fill(K, E(40, 28, 3.2, 3.8), { line: 0 }); p.dot('#ffffff', 26, 27, 40, 27); p.fill('#ff8a2e', P(31, 32, 46, 37, 31, 38)); p.fill(K, E(33, 45, 6, 4), { line: 0 }); return; }
  p.fill(W0, E(32, 47, 19, 15), { soft: 1 }); p.fill(B, C(16, 52, 26, 60, 42, 60, 50, 50, 40, 55, 26, 56), { line: 0 }); p.dy = -u; const s = SW[o.f]; p.fill('#8a5a34', P(48, 38, 60, 26 + s * 2, 62, 28 + s * 2, 50, 43)); p.fill('#8a5a34', P(16, 38, 4, 28 - s * 2, 2, 30 - s * 2, 14, 43)); p.fill('#8a5a34', P(58, 28 + s * 2, 62, 21 + s * 2, 63, 23 + s * 2, 60, 30 + s * 2)); p.fill(W0, E(32, 27, 14.5, 13), { soft: 1 });
  p.fill('#e0402e', C(18, 34, 32, 39, 46, 34, 47, 39, 32, 44, 18, 40)); p.fill('#e0402e', C(38, 40, 45, 39, 48, 52, 41, 53)); p.fill('#8a93a8', C(17, 18, 20, 7, 32, 3, 44, 7, 47, 18, 32, 14)); p.row('#c8a040', 18, 16, 29, 3); p.fill('#fff0d0', C(18, 16, 9, 12, 9, 1, 15, 8, 21, 11)); p.fill('#fff0d0', C(46, 16, 55, 12, 55, 1, 49, 8, 43, 11)); p.fill(K, E(27, 25, 2.4, 3), { line: 0 }); p.fill(K, E(39, 25, 2.4, 3), { line: 0 }); p.dot('#ffffff', 27, 24, 39, 24); p.dot(K, 23, 20, 24, 21, 25, 21, 26, 22, 42, 20, 41, 21, 40, 21, 39, 22); p.fill('#ff8a2e', P(32, 27, 46, 30, 32, 33)); p.dot(K, 26, 34, 28, 35, 30, 36, 33, 36, 36, 35); p.fill(K, E(32, 49, 2), { line: 0 }); p.fill(K, E(32, 56, 2), { line: 0 }); p.dy = 0; } };
BEAST.scat = { w: 66, h: 70, foot: 65, draw(p, o) { // mèo sphynx không lông, vòng cổ vàng, nửa thân mờ như chưa chắc có thật
  const u = o.f % 2, s = SW[o.f] * 2, a = o.a ? 1 : 0, K = '#e0bc98', D = '#b88a68', G = '#ffc93a', V = '#8a5ad0'; p.dy = 4; p.fill(D, C(12, 40, 2, 34, 4, 18 + s, 10, 12 + s, 13, 16 + s, 9, 22 + s, 9, 32, 18, 36)); for (const [x, k] of [[16, s], [40, -s]]) p.fill(D, C(x + k, 44, x + 7 + k, 44, x + 6 + k, 61, x - 1 + k, 61)); p.dy = 4 - u; p.fill(K, C(10, 40, 18, 32, 40, 32, 50, 38, 48, 52, 34, 54, 14, 54), { soft: 1 }); for (const [x, k] of [[23, -s], [45, s]]) p.fill(K, C(x - 2 + k, 46, x + 6 + k, 46, x + 5 + k, 61 + u, x - 3 + k, 61 + u)); p.dot(D, 20, 38, 22, 40, 24, 38, 28, 37, 30, 39);
  p.dy = 4 - u - a * 2; p.fill(K, P(33, 18, 29, 0, 44, 10)); p.fill(K, P(50, 10, 64, 0, 61, 19)); p.fill('#f08a8a', P(35, 14, 32, 5, 41, 11)); p.fill('#f08a8a', P(53, 11, 61, 5, 59, 15)); p.fill(K, C(31, 20, 36, 11, 47, 9, 58, 11, 63, 20, 59, 31, 47, 36, 35, 31), { soft: 1 }); p.fill(G, C(33, 32, 47, 37, 60, 31, 60, 37, 47, 42, 33, 38)); p.dot('#2f9ab0', 38, 37, 42, 38, 47, 39, 52, 38, 56, 36); p.fill('#2f9ab0', E(47, 43, 3)); for (const x of [40, 54]) { p.fill('#1a1428', E(x, 20, 4.4, 4.6), { line: 0 }); p.fill(a ? '#ff6ad8' : '#8ff06a', E(x, 20, 3.3, 3.6), { line: 0 }); p.row('#1a1428', x, 18, 1, 5); p.dot('#1a1428', x + (x > 47 ? 5 : -5), 19, x + (x > 47 ? 6 : -6), 18); }
  p.dot('#d8606a', 46, 26, 47, 26, 48, 26, 47, 27); p.dot('#6a4030', 44, 29, 45, 30, 46, 29, 47, 28, 48, 29, 49, 30, 50, 29); if (a) p.row('#ffffff', 44, 30, 1, 2).row('#ffffff', 50, 30, 1, 2); p.dot(D, 45, 12, 47, 11, 49, 12, 46, 14, 48, 14); p.dy = 4 - u; for (const [x, y] of [[6, 48], [10, 56], [3, 42], [56, 50], [60, 44], [14, 28]]) p.dot(V, x, y, x + 1, y, x, y + 1).dot('#d8b0ff', x + 1, y + 1); p.dy = 0; } };
