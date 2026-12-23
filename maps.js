// Bốn map: sân đấu, địa hình, quái riêng, trùm riêng. Mặt sân là ảnh pixel, mỗi điểm rộng 2,4 đơn vị trong trận.
// hp, dmg: quái mạnh thêm bao nhiêu. bhp, bdmg: riêng cho trùm. coin: hệ số xu. price: giá mở bằng xu (thắng map trước thì khỏi tốn).
const MAPS = {
  drum: { name: 'Bronze Drum', s: 'Open ground', ic: 'i_check', boss: 'holy', foe: '', hp: .9, dmg: .8, bhp: .8, bdmg: .85, coin: 1, price: 0, out: '#143a4a', land: 'giong' },
  fjord: { name: 'Frozen Fjord', s: 'Slippery ice', ic: 'p_ice', boss: 'jotun', foe: 'wolf', hp: 1.02, dmg: .97, bhp: 1.05, bdmg: 1.05, coin: 1.25, price: 0, out: '#173a5c', land: 'viking', terra: 'ice' },
  sands: { name: 'Cursed Sands', s: 'Quicksand slows you', ic: 'e_slow', boss: 'anubis', foe: 'mummy', hp: 1.27, dmg: 1.21, bhp: 1.5, bdmg: 1.4, coin: 1.5, price: 150, after: 'fjord', out: '#5a3040', land: 'xacuop', terra: 'mud' },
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
function mapThumb(id) { if (thumbs[id]) return thumbs[id]; const m = MAPS[id], w = 200, h = 176, L = new Land(w, h), y = 156; LANDS[m.land].draw(L, 100, y - 6); const c = L.canvas(), x = c.getContext('2d'), b = beastPix(m.boss + '@1a'), B = BEAST[m.boss]; x.fillStyle = '#0c1a2466'; x.beginPath(); x.ellipse(104, y + 8, B.w * .36, 7, 0, 0, TAU); x.fill(); const k = Math.min(1, 162 / B.foot); x.imageSmoothingEnabled = false; x.drawImage(b, Math.round(100 - B.w * k / 2), Math.round(y + 8 - B.foot * k), Math.round(b.width * k), Math.round(b.height * k)); return thumbs[id] = c.toDataURL(); }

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
    if (h.ray) { const c = Math.cos(h.a), s = Math.sin(h.a), u = (p.x - h.x) * c + (p.y - h.y) * s, v = Math.abs((p.x - h.x) * s - (p.y - h.y) * c); if (u > 0 && u < h.l && v < h.r + 12) hurtMe(h.dmg, h.by); if (h.soft) { if (!quiet('bite', .1)) noise(1400, 500, .07, .16, 1.2); continue; } W.fx.push({ k: 'beam', x: h.x, y: h.y, a: h.a, l: h.l, r: h.r, c: h.c, t: .28, T: .28 }); jolt(4); S.boom(); continue; }
    ring(h.x, h.y, h.r, h.c, .3); W.fx.push({ k: 'flash', x: h.x, y: h.y, r: h.r * .8, t: .12, T: .12 }); puff(h.x, h.y, h.c, 9); puff(h.x, h.y, '#fff3c4', 4); jolt(3); S.boom(); if (h.sq ? Math.max(Math.abs(p.x - h.x), Math.abs(p.y + 8 - h.y)) < h.sq : hyp(p.x - h.x, p.y - h.y) < h.r + 10) hurtMe(h.dmg, h.by);
    if (h.foe) for (const e of W.foes) if (!e.dead && !e.f.boss && hyp(e.x - h.x, e.y - h.y) < h.r + e.r * .6) hurtFoe(e, (h.bite || (h.star ? 26 : 18)) * CFG.hp(Math.min(7, w)) * tough(G.run).hp, 0, 0, { dot: 1, c: '#ffa04a' });
  } W.haz = W.haz.filter(h => h.t > 0);
}
function drawHaz() {
  for (const h of W.haz) { const q = 1 - h.t / h.T; if (h.safe) { drawSafe(h, q); continue; } if (h.sq) { drawTileHaz(h); continue; } cx.save(); cx.translate(h.x, h.y); if (h.ray) { cx.rotate(h.a); cx.globalAlpha = .22 + q * .2; cx.fillStyle = '#e02a2a'; cx.fillRect(0, -h.r, h.l, h.r * 2); cx.globalAlpha = .55; cx.fillRect(0, -h.r * q, h.l, h.r * 2 * q); } else { cx.globalAlpha = .25; cx.fillStyle = '#e02a2a'; cx.beginPath(); cx.arc(0, 0, h.r, 0, TAU); cx.fill(); cx.globalAlpha = .55; cx.beginPath(); cx.arc(0, 0, h.r * q, 0, TAU); cx.fill(); cx.globalAlpha = .95; cx.strokeStyle = '#ffdf6a'; cx.lineWidth = 3; cx.beginPath(); cx.arc(0, 0, h.r, 0, TAU); cx.stroke(); } cx.restore(); if (h.ic) put(h.ic, 40, h.x, h.y - 300 * (1 - q) * (1 - q), { rot: calm ? 0 : (1 - q) * 5, a: Math.min(1, q * 4) }); if (h.fly) drawFly(h, q); if (h.coin) drawCoin(h, q); if (h.star) put('o_star', 44, h.x - 190 * (1 - q) , h.y - 380 * (1 - q), { a: Math.min(1, q * 3) }); }
}

/* ---------- trùm: mỗi con một bộ chiêu, dưới nửa máu thì dữ hơn ---------- */
const BOSS = {
  holy: { say: 'The fox is furious!', acts: ['ring', 'charge', 'fan', 'call'], b: 'luama', call: ['matroi', 5, 'chantinh'], c: '#ff8a3a' },
  jotun: { say: 'The giant roars!', acts: ['rocks', 'gap', 'charge', 'rocks', 'call'], b: 'p_ice', call: ['wolf', 3, 'chantinh'], c: '#8fd8ff' },
  anubis: { say: 'Anubis judges you!', acts: ['rays', 'spiral', 'blink', 'call'], b: 'p_orb', call: ['mummy', 4, 'chantinh'], c: '#6affc0' },
  dragon: { say: 'The dragon burns hotter!', acts: ['breath', 'charge', 'rocks', 'ring', 'call'], b: 'hoama', call: ['imp', 4, 'chantinh'], c: '#ff8a3a' },
  tide: { say: 'The sea rises!', acts: ['surge', 'gap', 'rocks', 'surge', 'rays', 'call'], b: 'p_drop', call: ['kappa', 4, 'chantinh'], c: '#5fd0f0' },
};
const bossDmg = e => 13.5 * Object.values(MAPS).find(m => m.boss === e.id).bdmg * tough(G.run).dmg;
function bossTurn(e, a, low) {
  const p = W.p, B = BOSS[e.id], d = bossDmg(e), act = B.acts[e.n++ % B.acts.length]; e.t = low ? 1.5 : 2.1; e.cast = .55;
  if (act === 'ring') for (let j = 0; j < (low ? 2 : 1); j++) for (let i = 0; i < 18; i++) shoot(e, i / 18 * TAU + e.n + j * .17, 165 - j * 45, B.b, d);
  const dry = act === 'surge' && !W.surf; if (dry) { startSurf(a, d); e.t += .6; }
  if (act === 'gap' || act === 'surge' && !dry) { const g = a + rnd(-.9, .9); for (let j = 0; j < (low ? 2 : 1); j++) for (let i = 0; i < 26; i++) { const b = i / 26 * TAU; if (Math.abs(Math.atan2(Math.sin(b - g), Math.cos(b - g))) > .42) shoot(e, b, 185 - j * 50, B.b, d); } }
  if (act === 'twist') for (let i = 0; i < (low ? 4 : 3); i++) { const q = a + (i - 1) * 1.1 + rnd(-.2, .2), o = { x: e.x + Math.cos(q) * 130, y: e.y + Math.sin(q) * 130 }; keep(o, 50); addWind(o.x, o.y, { a: q, v: 128, t: 5.5, w: .8, hunt: 1, dmg: d }); }
  if (act === 'bones') boneLines(e, a, low, d); if (act === 'tiles') queenTiles(e, low, d); if (act === 'lanes') queenLanes(low, d);
  if (act === 'chomp') chomp(e, a, low, d); if (act === 'clap') clap(e, a, low, d);
  if (act === 'coins') coinRoll(e, a + Math.PI / 2, low, d);
  if (act === 'fan') for (let i = -4; i <= 4; i++) shoot(e, a + i * .17, 240, B.b, d);
  if (act === 'charge') { e.st = 1; e.t = .75; e.vx = Math.cos(a); e.vy = Math.sin(a); }
  if (act === 'rocks') for (let i = 0; i < (low ? 8 : 5); i++) { const q = rnd(TAU), l = i ? rnd(70, 250) : 0, o = { x: p.x + Math.cos(q) * l, y: p.y + Math.sin(q) * l }; keep(o, 30); danger(o.x, o.y, 66, 1 + i * .12, d * 1.1, { c: B.c, by: e.id }); }
  if (act === 'rays') for (const i of low ? [-2, -1, 0, 1, 2] : [-1, 0, 1]) danger(e.x, e.y, 20, .85, d * 1.2, { ray: 1, a: a + i * .42, l: 2 * R, c: B.c, by: e.id });
  if (act === 'spiral') { e.spin = low ? 2 : 1.4; e.t += 1.2; } if (act === 'breath') { e.spray = low ? 1.5 : 1.1; e.t += .9; }
  if (act === 'blink') { puff(e.x, e.y, '#3a3558', 30); const q = rnd(TAU); e.x = p.x + Math.cos(q) * 290; e.y = p.y + Math.sin(q) * 290; keep(e, e.r); puff(e.x, e.y, B.c, 26); ring(e.x, e.y, 120, B.c, .4); e.t = low ? 1 : 1.3; for (let i = 0; i < 12; i++) shoot(e, i / 12 * TAU, 150, B.b, d); }
  if (act === 'call') for (let i = 0; i < B.call[1]; i++) mark(low && i === 0 ? B.call[2] : B.call[0]);
}
function bossFlow(e, dt, a) { // các chiêu kéo dài
  const B = BOSS[e.id], d = bossDmg(e); e.cast = Math.max(0, (e.cast || 0) - dt); e.tick = (e.tick || 0) - dt;
  if (e.spin > 0) { e.spin -= dt; e.cast = .1; if (e.tick <= 0) { e.tick = .13; e.turn = (e.turn || 0) + .33; for (const q of [0, TAU / 3, TAU * 2 / 3]) shoot(e, e.turn + q, 190, B.b, d); } return true; }
  if (e.spray > 0) { e.spray -= dt; e.cast = .1; if (e.tick <= 0) { e.tick = .07; const m = { ...e, x: e.x + e.face * 90, y: e.y - 40 }; shoot(m, Math.atan2(W.p.y - m.y, W.p.x - m.x) + rnd(-.42, .42), rnd(230, 330), B.b, d); } return true; }
  return false;
}
