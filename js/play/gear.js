// Giáp: ba ô mũ, áo, giày. Mỗi bộ (ARMOR) có đúng ba món; mặc hai món cùng bộ thì thêm chỉ số, đủ ba món thì có chiêu của bộ.
// run.gear = { hat: 'metal', top: 'bear', boot: 'paper' }: mỗi ô chỉ ghi tên bộ. Mã một món là bộ + '_' + ô, ví dụ 'metal_hat'.
// run.gearR = { hat: 2, … }: độ hiếm 0 tới 3 của món đang mặc ở ô đó (xem rarity.js); món hiếm nhiều chỉ số hơn, cả ba món từ Legend trở lên thì chiêu của bộ mạnh hơn và người phát sáng.
// Hình vẽ theo khung của tướng (xem pix.js) nên mặc vào là thấy trên người, và biểu tượng cắt ra từ đúng hình đó.
const GEAR_SLOTS = ['hat', 'top', 'boot'];
const feet = (o, fn) => { const s = o.step, L = s == null ? [0, 0] : [[-3, 0], [0, -2], [3, 0], [0, 0]][s], Q = s == null ? [0, 0] : [[3, 0], [0, 0], [-3, 0], [0, -2]][s]; for (const [x, [i, j]] of [[34, Q], [23, L]]) fn(x + i, j); };
const shoe = (p, x, j, c, up = 0) => p.fill(c, C(x - 1.5, 54 + j - up, x + 7, 54 + j - up, x + 10.5, 58.5 + j, x + 9.5, 61 + j, x - 1.5, 61 + j));
const SUIT_ART = {
  metal: { // giáp sắt Thánh Gióng: mũ chụp, giáp ngực, ống chân sắt
    hat(p) { const A = '#66728a', B = '#94a2b8'; p.fill('#d8322a', C(30, 5, 24, 2, 17, 3, 12, 8, 19, 8, 27, 9)); p.fill(A, C(15, 24, 16, 12, 24, 4, 41, 4, 49, 12, 50, 24, 43, 21, 32, 19, 22, 21)); p.fill(B, C(29, 4, 36, 4, 37, 20, 28, 20)); p.fill(A, C(13, 21, 20, 22, 21, 31, 18, 36, 13, 31)); p.fill(A, C(46, 22, 52, 21, 52, 31, 48, 36, 45, 31)); p.fill(B, P(14, 19, 51, 19, 51, 23, 14, 23)); p.dot('#eef4ff', 18, 20, 24, 20, 40, 20, 46, 20, 21, 10, 22, 9, 23, 8); p.fill('#f7c64a', E(32.5, 21, 3)); },
    top(p) { const A = '#66728a', B = '#94a2b8'; p.fill(A, C(24, 37, 41, 37, 44, 46, 40, 54, 25, 54, 21, 46)); p.fill(B, C(28, 38, 38, 38, 36, 48, 30, 48)); p.dot('#eef4ff', 30, 40, 31, 40, 30, 41, 26, 44, 40, 44); p.fill('#d8322a', P(22, 49, 43, 49, 43, 53, 22, 53)); p.fill('#f7c64a', E(32.5, 51, 3, 2.6)); p.fill(B, C(14, 41, 16, 36, 22, 35, 27, 39, 24, 43, 17, 44)); p.fill(B, C(39, 39, 44, 35, 49, 37, 50, 42, 45, 43)); p.dot('#eef4ff', 18, 38, 19, 37, 44, 38, 45, 37); },
    boot(p, x, j) { p.fill('#94a2b8', P(x - 1, 49 + j, x + 7.5, 49 + j, x + 7.5, 56 + j, x - 1, 56 + j)); p.dot('#eef4ff', x + 2, 51 + j, x + 2, 52 + j); shoe(p, x, j, '#66728a'); p.row('#eef4ff', x + 3, 57 + j, 3); } },
  shell: { // mai rùa vàng Kim Quy
    hat(p) { const G = '#3f9a62', L = '#7ad08a', Y = '#f2dc8a'; p.fill(G, C(14, 23, 16, 11, 25, 3, 40, 3, 49, 11, 51, 23, 32, 20)); for (const [x, y, a, b] of [[32.5, 9, 5.5, 4.4], [22, 14, 4, 4], [43, 14, 4, 4], [32.5, 17, 4.6, 2.6]]) p.fill(L, E(x, y, a, b), { line: 0 }); p.dot('#c8f4b8', 30, 7, 31, 6, 21, 12, 42, 12); p.fill(Y, C(12, 22, 32, 17, 53, 22, 53, 26, 32, 21, 12, 26)); p.row('#c8a84a', 22, 21, 2, 2).row('#c8a84a', 41, 21, 2, 2); },
    top(p) { const G = '#3f9a62', Y = '#f2dc8a', K = '#c8a84a'; p.fill(G, C(16, 38, 22, 34, 26, 40, 25, 53, 18, 52, 14, 45)); p.fill(G, C(41, 36, 47, 37, 50, 45, 46, 52, 40, 53)); p.fill(Y, C(25, 37, 40, 37, 43, 46, 39, 55, 26, 55, 22, 46)); p.row(K, 32, 38, 1, 16).row(K, 24, 43, 18).row(K, 25, 49, 16); p.dot('#fff8d8', 27, 39, 28, 39, 35, 39, 26, 45, 35, 45); },
    boot(p, x, j) { p.fill('#7ad08a', E(x + 3, 52 + j, 4.6, 3)); shoe(p, x, j, '#3f9a62'); p.row('#f2dc8a', x - 1, 60 + j, 10); p.dot('#f2dc8a', x + 7, 57 + j, x + 8, 58 + j); } },
  air: { // mũ và giày có cánh của Hermes
    hat(p) { const W0 = '#ffffff', B = '#bcd8f0', Y = '#f7c64a'; for (const m of [-1, 1]) { const X = q => 32.5 + m * q; p.fill(W0, C(X(14), 20, X(26), 19, X(32), 11, X(26), 12, X(30), 4, X(22), 8, X(22), 1, X(15), 9)); p.dot(B, Math.round(X(20)), 14, Math.round(X(22)), 13, Math.round(X(24)), 14, Math.round(X(19)), 9, Math.round(X(21)), 8); } p.fill('#4f8fd0', C(17, 22, 19, 11, 27, 6, 38, 6, 46, 11, 48, 22, 32, 19)); p.dot('#a8d4ff', 24, 11, 25, 10, 26, 9, 27, 9); p.fill(Y, C(13, 21, 32, 16, 52, 21, 51, 25, 32, 20, 14, 25)); p.fill('#fff2a8', E(32.5, 18, 2.2)); },
    top(p) { const T = '#fbf7ee', Y = '#f7c64a'; p.fill(T, C(24, 37, 41, 37, 44, 48, 45, 57, 20, 57, 21, 48)); for (const x of [25, 30, 35, 40]) p.row('#d0d4e4', x, 49, 1, 7); p.fill('#4f8fd0', C(22, 37, 30, 36, 45, 50, 43, 56, 38, 53, 25, 43)); p.dot('#a8d4ff', 27, 39, 31, 42, 35, 46); p.row(Y, 21, 56, 24, 1); p.fill(Y, E(25, 39, 3)); },
    boot(p, x, j) { p.fill('#ffffff', C(x, 57 + j, x - 5, 56 + j, x - 9, 50 + j, x - 5, 51 + j, x - 5, 47 + j, x + 1, 52 + j)); shoe(p, x, j, '#f7c64a'); p.row('#fff2a8', x + 1, 56 + j, 4); } },
  paper: { // giấy gấp kẻ vằn hổ
    hat(p) { const O = '#ff9a2e', L = '#ffc46a', K = '#4a2a1a'; p.fill(L, P(13, 20, 32, 0, 33, 20)); p.fill(O, P(32, 0, 52, 20, 32, 20)); p.fill('#fff3da', P(9, 18, 32, 21, 56, 18, 51, 25, 32, 24, 14, 25)); p.row(K, 22, 13, 4).row(K, 20, 16, 5).row(K, 26, 9, 3).row(K, 39, 13, 4).row(K, 40, 16, 5).row(K, 36, 9, 3); p.dot('#d8c8a8', 20, 22, 26, 23, 38, 23, 44, 22); },
    top(p) { const O = '#ff9a2e', L = '#ffc46a', K = '#4a2a1a'; p.fill(L, P(22, 36, 32.5, 45, 32.5, 56, 23, 54, 19, 46)); p.fill(O, P(43, 36, 32.5, 45, 32.5, 56, 42, 54, 46, 46)); p.fill('#fff3da', P(24, 36, 41, 36, 32.5, 45)); p.row(K, 21, 46, 5).row(K, 23, 50, 5).row(K, 40, 46, 5).row(K, 38, 50, 5); p.fill(L, P(13, 42, 20, 34, 27, 40, 19, 45)); p.fill(O, P(38, 40, 45, 34, 52, 42, 46, 45)); },
    boot(p, x, j) { p.fill('#ffc46a', P(x - 2, 52 + j, x + 7, 52 + j, x + 5, 58 + j, x - 2, 58 + j)); p.fill('#ff9a2e', P(x - 2, 56 + j, x + 5, 55 + j, x + 12, 60 + j, x + 11, 61.5 + j, x - 2, 61.5 + j)); p.row('#4a2a1a', x + 1, 58 + j, 3); } },
  bear: { // chiến binh khoác da gấu Bắc Âu
    hat(p) { const B = '#80543a', L = '#b98a64', K = '#2a1c1c'; for (const x of [18, 47]) { p.fill(B, E(x, 7, 5.6)); p.fill(L, E(x, 7.6, 2.8), { line: 0 }); } p.fill(B, C(12, 34, 13, 14, 23, 5, 42, 5, 52, 14, 53, 34, 47, 33, 46, 23, 32, 20, 19, 23, 18, 33)); p.fill(L, C(24, 14, 32.5, 9, 41, 14, 40, 20, 32.5, 21, 25, 20)); p.fill(K, E(32.5, 12, 3.4, 2.2)); p.row(K, 23, 11, 2, 3).row(K, 41, 11, 2, 3); p.dot('#ffffff', 23, 11, 41, 11, 31, 11); for (const x of [26, 30, 34, 38]) p.row('#ffffff', x, 20, 2, 2); },
    top(p) { const B = '#80543a', L = '#b98a64'; p.fill(B, C(22, 37, 43, 37, 45, 50, 42, 55, 39, 52, 36, 57, 32, 53, 28, 57, 25, 52, 22, 55, 19, 50)); p.dot('#5a3826', 27, 47, 28, 48, 36, 47, 37, 48, 31, 50, 32, 51); p.fill(L, C(13, 41, 19, 34, 32, 37, 46, 34, 51, 41, 46, 45, 40, 42, 32, 46, 25, 42, 18, 45)); for (const [x, y] of [[25, 45], [29, 47], [35, 47], [39, 45]]) p.fill('#fff8e8', P(x - 1.6, y, x + 1.6, y, x, y + 4)); },
    boot(p, x, j) { p.fill('#b98a64', C(x - 2.5, 50 + j, x + 8.5, 50 + j, x + 8, 54 + j, x - 2, 54 + j)); shoe(p, x, j, '#80543a'); p.dot('#ffffff', x + 6, 60 + j, x + 8, 60 + j, x + 9, 59 + j); } },
  gold: { // khăn nemes và vòng cổ Ai Cập
    hat(p) { const Y = '#ffcf4a', B = '#2f62b8'; p.fill(Y, C(19, 13, 17, 24, 10, 42, 19, 44, 21, 33, 20, 23)); p.fill(Y, C(46, 13, 48, 24, 55, 42, 46, 44, 44, 33, 45, 23)); p.fill(Y, C(16, 23, 17, 11, 26, 4, 39, 4, 48, 11, 49, 23, 32, 19)); for (let i = 0; i < 6; i++) { p.row(B, 13 - (i > 3 ? 1 : 0) + (i < 2 ? 2 : 0), 28 + i * 3, 6, 1).row(B, 46 + (i > 3 ? 1 : 0), 28 + i * 3, 6, 1); } for (const [x, a, b] of [[21, 9, 11], [26, 6, 13], [38, 6, 13], [43, 9, 11]]) p.row(B, x, a, 2, b); p.fill('#fff2a8', C(15, 21, 32, 16, 50, 21, 49, 25, 32, 20, 16, 25)); p.fill('#3fb88a', C(30, 18, 29, 9, 32.5, 6, 36, 9, 35, 18)); p.dot('#e8323a', 31, 10, 34, 10); },
    top(p) { const Y = '#ffcf4a', B = '#2f62b8', R = '#d8423a', W0 = '#f6ecd4'; p.fill(W0, C(24, 40, 41, 40, 43, 48, 41, 56, 24, 56, 22, 48)); p.row('#cbb88c', 23, 49, 19).row('#cbb88c', 24, 52, 17).row('#cbb88c', 23, 46, 19); p.fill(Y, C(15, 39, 22, 35, 43, 35, 50, 39, 44, 46, 32.5, 50, 21, 46)); for (let i = 0; i < 9; i++) p.row(i % 2 ? B : R, 19 + i * 3, 40 + [0, 1, 2, 3, 3, 3, 2, 1, 0][i], 2, 2); p.fill('#3fb88a', E(32.5, 39, 2.6, 2)); },
    boot(p, x, j) { p.fill('#ffcf4a', P(x - 1, 50 + j, x + 7, 50 + j, x + 7, 53 + j, x - 1, 53 + j)); p.fill('#ffcf4a', C(x - 1.5, 58 + j, x + 9, 57.5 + j, x + 11, 59.5 + j, x + 9, 61.5 + j, x - 1.5, 61.5 + j)); p.fill('#2f62b8', P(x + 2, 54 + j, x + 5, 54 + j, x + 6, 58 + j, x + 2, 58 + j)); } },
  clay: { // lính đất nung nhà Tần
    hat(p) { const A = '#c0704a', B = '#8e4a30', L = '#e0a078'; p.fill(A, C(33, 8, 33, 2, 39, 0, 44, 3, 43, 9)); p.fill(A, C(16, 25, 16, 13, 25, 6, 40, 6, 49, 13, 49, 25, 44, 21, 32, 19, 21, 21)); for (const x of [21, 26, 31, 36, 41]) p.row(B, x, 10 + Math.abs(x - 31) / 3 | 0, 1, 7); p.fill(B, P(16, 18, 49, 18, 49, 22, 16, 22)); p.fill(B, P(33, 7, 44, 7, 44, 10, 33, 10)); p.dot(L, 24, 9, 25, 8, 36, 2, 37, 2, 18, 19, 30, 19); p.dot('#5a2a1c', 45, 13, 44, 14, 45, 15, 46, 16, 45, 17); },
    top(p) { const A = '#c0704a', B = '#8e4a30', L = '#e0a078'; p.fill(A, C(23, 37, 42, 37, 45, 49, 43, 57, 22, 57, 20, 49)); for (const y of [42, 46, 50, 54]) p.row(B, 21, y, 23); for (const x of [26, 32, 38]) p.row(B, x, 38, 1, 19); for (const y of [44, 48, 52]) for (const x of [24, 29, 35, 41]) p.dot(L, x, y); p.fill(B, C(23, 36, 42, 36, 40, 42, 32.5, 44, 25, 42)); p.fill(A, C(13, 43, 16, 36, 23, 36, 25, 44, 18, 47)); p.fill(A, C(41, 42, 44, 36, 50, 38, 51, 45, 45, 46)); p.dot(L, 17, 39, 18, 38, 45, 39, 46, 38); },
    boot(p, x, j) { p.fill('#8e4a30', P(x - 1, 50 + j, x + 7.5, 50 + j, x + 7.5, 55 + j, x - 1, 55 + j)); shoe(p, x, j, '#c0704a'); p.dot('#5a2a1c', x + 3, 57 + j, x + 4, 58 + j, x + 3, 59 + j); } },
  weld: { // mặt nạ hàn lật lên trán, tạp dề da
    hat(p) { const A = '#3a4152', B = '#5c667e', O = '#ff8a3a'; p.fill(A, C(14, 23, 15, 12, 23, 3, 42, 3, 50, 12, 51, 23, 44, 20, 32, 18, 21, 20)); p.fill(B, C(19, 14, 23, 4, 42, 4, 46, 14, 44, 19, 32.5, 17, 21, 19)); p.fill('#1c2030', P(23, 7, 42, 7, 42, 13, 23, 13)); p.fill(O, P(24.5, 8.5, 40.5, 8.5, 40.5, 11.5, 24.5, 11.5), { line: 0 }); p.row('#ffe9a0', 26, 9, 6).row('#ffc46a', 34, 10, 4); p.dot('#c8d2e8', 24, 5, 25, 5, 26, 5, 20, 12, 20, 13); for (const x of [15, 50]) p.fill('#f7c64a', E(x, 21, 2.8)); },
    top(p) { const L = '#a8663a', D = '#7a4526', H = '#d8945a'; p.fill(D, P(24, 35, 28, 35, 30, 43, 26, 43)); p.fill(D, P(37, 35, 41, 35, 39, 43, 35, 43)); p.fill(L, C(25, 41, 40, 41, 43, 49, 44, 57, 21, 57, 22, 49)); p.row(H, 25, 42, 15).row(D, 22, 49, 21); p.fill(D, P(27, 51, 38, 51, 37, 56, 28, 56)); p.dot('#f7c64a', 27, 44, 37, 44); p.row('#c8ccd8', 30, 49, 1, 4).row('#c8ccd8', 33, 48, 1, 5); p.dot('#ff8a3a', 33, 47, 34, 46); },
    boot(p, x, j) { p.fill('#7a4526', P(x - 1.5, 50 + j, x + 7.5, 50 + j, x + 7.5, 56 + j, x - 1.5, 56 + j)); shoe(p, x, j, '#7a4526'); p.fill('#94a2b8', C(x + 5, 55 + j, x + 9, 56 + j, x + 10.5, 59 + j, x + 9.5, 61 + j, x + 5, 61 + j)); p.row('#d8945a', x, 52 + j, 6); } },
  straw: { // nón rơm rách vành của con bù nhìn, áo tơi rơm
    hat(p) { const Y = '#e8c25a', D = '#b8862e', L = '#fbe6a0'; p.fill(Y, C(20, 18, 24, 7, 29, 1, 37, 0, 41, 7, 45, 18, 32, 16)); p.fill(Y, P(6, 21, 14, 17, 32, 15, 51, 17, 59, 21, 55, 22, 57, 25, 51, 23, 47, 26, 43, 22, 32, 20, 22, 22, 18, 26, 14, 23, 8, 25, 10, 22)); p.fill('#c8423a', C(20, 14, 32, 12, 45, 14, 45, 18, 32, 16, 20, 18)); p.row(D, 27, 5, 2, 5).row(D, 34, 3, 2, 6).row(D, 39, 8, 1, 4); p.dot(L, 30, 3, 31, 2, 25, 10, 25, 9, 14, 19, 15, 19, 24, 17, 41, 17, 50, 19); p.dot(D, 12, 21, 18, 20, 28, 18, 37, 18, 47, 20, 53, 21); },
    top(p) { const Y = '#e8c25a', D = '#b8862e', L = '#fbe6a0'; p.fill(D, P(20, 45, 45, 45, 47, 57, 43, 54, 40, 58, 36, 55, 32, 58, 28, 55, 25, 58, 22, 54, 18, 57)); p.fill(Y, P(22, 35, 43, 35, 50, 44, 47, 49, 43, 46, 40, 51, 36, 47, 32, 52, 28, 47, 25, 51, 22, 46, 18, 49, 15, 44)); for (const x of [21, 26, 31, 36, 41, 45]) p.row(D, x, 39, 1, 5); for (const x of [23, 29, 34, 39]) p.row(L, x, 38, 1, 5); p.row('#c8423a', 24, 36, 17, 2); },
    boot(p, x, j) { p.fill('#e8c25a', P(x - 2.5, 49 + j, x + 8.5, 49 + j, x + 7, 57 + j, x - 1.5, 57 + j)); shoe(p, x, j, '#e8c25a'); p.row('#c8423a', x - 1, 53 + j, 8); p.dot('#b8862e', x, 50 + j, x + 3, 51 + j, x + 6, 50 + j, x + 2, 58 + j, x + 5, 59 + j, x + 8, 59 + j); } },
  thorn: { // da xương rồng, gai trắng, bông hoa trên đỉnh
    hat(p) { const G = '#4f9e52', L = '#8ad07a', W0 = '#fffbe0'; for (const [x, y, i, k] of [[13, 13, 8, 9], [18, 6, 14, 1], [47, 6, 51, 1], [52, 13, 57, 9]]) p.fill(W0, P(x - 1, y + 3, x + 2, y - 1, i, k)); p.fill(G, C(14, 24, 15, 12, 24, 4, 41, 4, 50, 12, 51, 24, 44, 20, 32.5, 18, 21, 20)); p.fill(L, C(28, 5, 37, 5, 38, 17, 32.5, 16, 27, 17), { line: 0 }); p.row('#357a3c', 22, 8, 1, 10).row('#357a3c', 42, 8, 1, 10); p.dot(W0, 18, 15, 19, 14, 25, 11, 26, 10, 25, 17, 39, 11, 40, 12, 46, 14, 47, 15, 32, 13); p.fill('#ff7ab8', C(25, 9, 23, 4, 28.5, 5, 32.5, 1, 36.5, 5, 42, 4, 40, 9, 32.5, 11)); p.fill('#ffe15a', E(32.5, 7, 2.6, 2)); },
    top(p) { const G = '#4f9e52', L = '#8ad07a', W0 = '#fffbe0'; for (const [a, b, c, d] of [[15, 39, 9, 36], [50, 39, 56, 36], [21, 50, 15, 52], [44, 50, 50, 52]]) p.fill(W0, P(a, b - 2, a, b + 2, c, d)); p.fill(G, C(22, 36, 43, 36, 45, 48, 42, 57, 23, 57, 20, 48)); p.fill(G, C(13, 43, 16, 36, 23, 36, 25, 43, 18, 46)); p.fill(G, C(40, 43, 42, 36, 49, 36, 52, 43, 47, 46)); p.fill(L, C(29, 38, 36, 38, 37, 47, 35, 56, 30, 56, 28, 47), { line: 0 }); p.row('#357a3c', 25, 40, 1, 15).row('#357a3c', 40, 40, 1, 15); for (const [x, y] of [[27, 42], [27, 50], [32, 45], [32, 52], [37, 42], [37, 50], [18, 40], [46, 40]]) p.dot(W0, x, y, x + 1, y - 1); },
    boot(p, x, j) { p.fill('#fffbe0', P(x - 1, 51 + j, x - 5, 49 + j, x - 1, 54 + j)); p.fill('#8ad07a', C(x - 2, 50 + j, x + 8, 50 + j, x + 7, 55 + j, x - 1, 55 + j)); shoe(p, x, j, '#4f9e52'); p.dot('#fffbe0', x + 1, 52 + j, x + 2, 51 + j, x + 5, 52 + j, x + 4, 58 + j, x + 7, 58 + j); } },
};
function wearGear(p, o, key) { // vẽ đồ lên người, gọi trong heroPix sau khi vẽ xong tướng
  const [hat, top, boot] = key.split(','); p.dy = 0; if (boot) feet(o, (x, j) => SUIT_ART[boot].boot(p, x, j)); p.dy = o.b;
  if (top) SUIT_ART[top].top(p); if (!hat) return;
  const H = E(32.5, 27, 14.5, 13.5); if (!SUIT_ART[hat].keep) for (let y = -2; y < 26; y++) for (let x = y < 23 ? -3 : 54; x < HW - 3; x++) if (!H.in(x + .5, y + .5)) p.set(x, y, 0); // cất mũ cũ đi rồi mới đội mũ mới
  SUIT_ART[hat].hat(p);
}

/* ---------- các bộ giáp ---------- */
// two: chỉ số thêm khi đủ hai món, s và pow: chiêu khi đủ ba món (câu ngắn và câu đầy đủ), c: màu của bộ
const ARMOR = {
  metal: { name: 'Heavy Metal', c: '#94a2b8', two: { dmg: .1 }, s: 'Breathe fire', pow: 'Every 4 seconds you breathe fire over the nearest monsters.', hat: ['Headbanger', { dmg: .05, armor: 1 }], top: ['Full Plate', { armor: 2, hp: 4 }], boot: ['Iron Horseshoes', { dmg: .05, armor: 1 }] },
  shell: { name: 'Shell Shock', c: '#5fc27a', two: { armor: 1 }, s: 'Block a hit, then burst', pow: 'Every 12 seconds the shell is ready to block a hit. When it does, it bursts and knocks everyone back.', hat: ['Shell-met', { hp: 3, armor: 1 }], top: ['Turtleneck', { armor: 1, regen: .1 }], boot: ['Slow and Steadies', { hp: 4, armor: 1 }] },
  air: { name: 'Air Hermes', c: '#6fb0ea', two: { spd: .08 }, s: 'Running throws wind blades', pow: 'Every 1.3 seconds of running throws a blade of wind that cuts through everyone in line.', hat: ['Frequent Flyer', { spd: .05, range: .06 }], top: ['Toga Party', { as: .07, spd: .04 }], boot: ['Sole Survivors', { spd: .08, as: .04 }] },
  paper: { name: 'Paper Tiger', c: '#ff9a2e', two: { crit: .08 }, s: 'Kills fold into hunting cranes', pow: '4 in 10 monsters you beat fold into a paper crane that hunts the next one.', hat: ['Fold-ora', { crit: .05, range: .04 }], top: ['Paper Jacket', { as: .06, crit: .04 }], boot: ['Paper Trail', { critD: .2, spd: .03 }] },
  bear: { name: 'Bear With Me', c: '#b98a64', two: { as: .1 }, s: '15 kills: go berserk', pow: 'Every 15 kills you go berserk for 5 seconds: attack 60% faster, and kills may heal you.', hat: ['Bearet', { as: .06, hp: 4 }], top: ['Fur Real', { hp: 12 }], boot: ['Bear Feet', { as: .06, spd: .04 }] },
  gold: { name: 'Pharaoh Enough', c: '#ffcf4a', two: { cash: .12 }, s: '20 gems drop a pyramid', pow: 'Every 20 gems you pick up drop a pyramid on the biggest crowd. Against a boss, one falls every 8 seconds.', hat: ['Nile Style', { cash: .08, crit: .04 }], top: ['That\'s a Wrap', { hp: 6, cash: .06 }], boot: ['Sand-als', { pick: .3, spd: .05 }] },
  clay: { name: 'Feat of Clay', c: '#d8825a', two: { hp: 6 }, s: 'A clay twin fights beside you', pow: 'A clay twin marches with you and swings copies of your weapons for 20% damage.', hat: ['Top Knot', { hp: 3, dmg: .04 }], top: ['Kiln It', { hp: 5, armor: 1 }], boot: ['Feet First', { hp: 4, as: .04 }] },
  weld: { name: 'Weld Dressed', c: '#ff8a3a', two: { as: .08 }, s: 'All weapons strike as one', pow: 'Every 6 seconds all your weapons strike at once, 50% harder.', hat: ['Sparks Joy', { dmg: .04, crit: .03 }], top: ['Smith Happens', { hp: 5, armor: 1 }], boot: ['Toe the Line', { armor: 1, as: .04 }] },
  straw: { name: 'The Last Straw', c: '#e0b84a', two: { spd: .06 }, s: 'Get hurt, leave a dummy', pow: 'When you get hurt, a straw dummy takes your place. Monsters go for it, then it bursts. Ready every 8 seconds.', hat: ['Hay There', { hp: 4, spd: .03 }], top: ['Thatch All Folks', { regen: .15, hp: 4 }], boot: ['Hit the Hay', { spd: .05, pick: .2 }] },
  thorn: { name: 'The Thorn Identity', c: '#5fae5a', two: { dmg: .06 }, s: 'Touch it and regret it', pow: 'Monsters that touch you get pricked. Every hit you take fires 12 needles.', hat: ['Looking Sharp', { dmg: .04, hp: 3 }], top: ['Do Not Touch', { armor: 2 }], boot: ['Pins and Needles', { hp: 3, armor: 1 }] },
  dye: { name: 'Dye Hard', c: '#d55d95', two: { spd: .06 }, s: 'Retrace steps to splash dye', pow: 'Leave colored footprints as you run. Step on an old print to splash dye to both sides.', hat: ['Hue Hood', { hp: 3, as: .04 }], top: ['Tie Dye For', { dmg: .05, spd: .04 }], boot: ['Sole Spectrum', { spd: .06, pick: .1 }] },
  glaze: { name: 'Glaze of Glory', c: '#649bd9', two: { hp: 4 }, s: 'Collect shards to mend armor', pow: 'Four plates give +0.75 armor each. A plate breaks when you take a hit. Pick up its shard to restore that armor.', hat: ['Cobalt Crown', { hp: 4, armor: 1 }], top: ['Crack-Up Carapace', { armor: 1 }], boot: ['Kiln Walkers', { hp: 4, spd: .04 }] },
  dongho: { name: 'Print Charming', c: '#a3b66a', two: { range: .06 }, s: 'Prints spring up when stepped on', pow: 'Monsters you defeat leave woodblock prints. The next monster to step onto a print brings it to life for one strike.', hat: ['Woodblock Cap', { crit: .04, hp: 3 }], top: ['Hand-Pressed Vest', { armor: 1, dmg: .05 }], boot: ['Ink Stompers', { spd: .05, pick: .1 }] },
  mirror: { name: 'Mirror Mail', c: '#b8d8f0', two: { armor: 1, range: .06 }, s: 'Stand still to raise a mirror shield', pow: 'Stand still briefly to raise a mirror shield every 7 seconds. It reflects enemy shots and blocks one hit.', hat: ['Mirror Helm', { armor: 1, crit: .04 }], top: ['Silver Plate', { armor: 2, hp: 4 }], boot: ['Silver Soles', { armor: 1, spd: .04 }] },
  clock: { name: 'Clockwork Coat', c: '#d8a64a', two: { as: .08, spd: .04 }, s: 'Run to wind up an attack burst', pow: 'Moving winds up a mainspring. When full, attack 45% faster for 3 seconds and pulse brass waves.', hat: ['Tick Topper', { as: .06, crit: .04 }], top: ['Mainspring Vest', { hp: 6, as: .05 }], boot: ['Wind-Up Boots', { spd: .07, as: .04 }] },
};
const GEARS = {}; for (const s in ARMOR) for (const k of GEAR_SLOTS) GEARS[`${s}_${k}`] = { suit: s, slot: k, name: ARMOR[s][k][0], st: ARMOR[s][k][1], price: 21 };
const goods = o => (o.gear ? GEARS : o.gun ? WEAPONS : ITEMS)[o.id];
const GEAR_UP = [1, 1.4, 1.8, 2.3], gearRa = (r, slot) => r.gear?.[slot] ? r.gearR?.[slot] || 0 : 0;
const gearSt = (id, ra = 0) => Object.fromEntries(Object.entries(GEARS[id].st).map(([k, v]) => { const n = v * GEAR_UP[ra]; return [k, !ra ? v : k === 'hp' ? Math.round(n) : k === 'armor' ? Math.round(n * 2) / 2 : Math.max(Math.round(n * 100), Math.round(v * 100) + ra) / 100]; }));
const LEGEND_SUIT = { metal: 'The breath burns 70% harder', shell: 'The shell is back after 8 seconds', air: 'Gusts come almost twice as often', paper: '7 in 10 monsters become cranes', bear: '10 kills are enough', gold: '13 gems are enough', clay: 'The twin hits for 34% damage', weld: 'They strike twice as hard', straw: 'A bigger, harder burst, ready every 5 seconds', thorn: '20 needles, and sharper pricks', dye: 'Splashes hit 50% harder and reach farther', glaze: 'Each repaired plate restores 1.25 armor', dongho: 'Prints strike 50% harder and last 2 seconds longer', mirror: 'Mirror returns in 4.5 seconds and reflects wider', clock: 'Winds up faster and boosts attack speed by 60%' };
const legendSuit = r => !!fullSuit(r.gear) && GEAR_SLOTS.every(k => gearRa(r, k) > 1);
const SOLD = .45, gearWorth = r => q => r.gear?.[q] ? Math.round(GEARS[`${r.gear[q]}_${q}`].price * RAR_PRICE[gearRa(r, q)] * SOLD) : 0; // tháo ra bán lại được từng này
const suitCount = (gear, s) => GEAR_SLOTS.filter(k => gear?.[k] === s).length, topSuit = gear => Object.keys(ARMOR).find(s => suitCount(gear, s) > 1) || '', fullSuit = gear => Object.keys(ARMOR).find(s => suitCount(gear, s) > 2) || '';
// Đợt 159: Mix & Match — mặc 3 món từ 3 bộ khác nhau kích hoạt combo riêng (5 cặp đặt tên phủ kín 15 bộ + 1 combo Thrift Shop cho mọi kiểu trộn còn lại).
const SUIT_MIX = {
  jetpack: { name: 'Jet Pack', sets: ['metal', 'air', 'shell'], c: '#7cc8f0', st: { spd: .08, armor: 1 }, s: 'Running charges a fiery blast', pow: 'Every 2.5s of running blasts foes back with flames and two wind blades.' },
  kintsugi: { name: 'Kintsugi', sets: ['clay', 'glaze', 'gold'], c: '#f0c85a', st: { hp: 8, armor: 1 }, s: 'Hits drop golden healing shards', pow: 'Taking a hit drops golden shards. Walking over them heals 2 HP and shocks nearby foes.' },
  craftfair: { name: 'Craft Fair', sets: ['paper', 'dye', 'dongho'], c: '#f08ab0', st: { crit: .08, spd: .06 }, s: '4 kills splash paint & cranes', pow: 'Every 4 kills splashes paint around the spot and folds two hunting cranes.' },
  bramble: { name: 'Bramble Coat', sets: ['bear', 'straw', 'thorn'], c: '#98c86a', st: { dmg: .08, regen: .15 }, s: 'Hits leave a thorny decoy', pow: 'Every 7s, taking a hit leaves a thorny decoy that pops into 8 needles.' },
  timepiece: { name: 'Timepiece', sets: ['mirror', 'clock', 'weld'], c: '#d8c0f0', st: { as: .1, range: .08 }, s: 'Reflects shots & surges weapons', pow: 'Every 5s, reflects nearby enemy shots and resets all weapons to strike 35% harder.' },
  thrift: { name: 'Thrift Shop', sets: null, c: '#c8b8d8', st: { hp: 6, dmg: .08, armor: 1 }, s: 'Any 3 different sets pulse waves', pow: 'Any three different armor sets grant bonus stats and fire a shockwave every 6s.' },
};
function mixSuit(gear) {
  if (!gear || !GEAR_SLOTS.every(k => gear[k])) return '';
  const L = GEAR_SLOTS.map(k => gear[k]);
  if (new Set(L).size < 3) return '';
  for (const [id, q] of Object.entries(SUIT_MIX)) if (q.sets && q.sets.every(s => L.includes(s))) return id;
  return 'thrift';
}
const legendMix = r => !!mixSuit(r.gear) && GEAR_SLOTS.every(k => gearRa(r, k) > 1);
function gearAdd(run, add) { // cộng chỉ số của từng món, rồi phần thưởng hai món hoặc Mix & Match
  for (const k of GEAR_SLOTS) if (run.gear?.[k]) add(gearSt(`${run.gear[k]}_${k}`, gearRa(run, k)));
  const s = topSuit(run.gear); if (s) add(ARMOR[s].two);
  const m = mixSuit(run.gear); if (m) add(SUIT_MIX[m].st);
}
function goodGear(g) { const o = {}; for (const k of GEAR_SLOTS) if (Object.hasOwn(ARMOR, g?.[k] || '')) o[k] = g[k]; return o; }
// Khoá hình của tướng đang mặc đồ, ví dụ '@0@metal,,bear'. Không mặc gì thì trống.
const wearKey = (char, gear, fit = skinNow(char), hat = '') => { const L = GEAR_SLOTS.map((k, i) => gear?.[k] || (i ? '' : hat)); return L.some(Boolean) ? `@${fit}@${L}` : ''; }; // hat: mũ ngày lễ, chỉ đội khi chưa có mũ giáp
const dress = (key, wear = W.wear) => wear ? key + (key.includes('@') ? '' : '@') + wear : key;
const meKey = (r, gear = r.gear) => r.vil || dress(lookOf(r), wearKey(r.char, gear, skinNow(r.char), hatNow()));
const CLAY = c => { const [, s, l] = toHsl(h2r(c)); return fromHsl(15 + l * 10, .34 + s * .12, .1 + l * .62); }; // người đất: mọi màu thành đất nung
function gearIcon(id) { // cắt sát hình rồi đặt giữa ô vuông
  const { suit, slot } = GEARS[id], p = new Pix(HW, HH), d = SUIT_ART[suit][slot]; p.dx = 3; p.dy = slot === 'hat' ? 1 : 0; if (slot === 'boot') feet({}, (x, j) => d(p, x, j)); else d(p); p.dx = p.dy = 0;
  let a = HW, b = HH, c = 0, e = 0; for (let y = 0; y < HH; y++) for (let x = 0; x < HW; x++) if (p.get(x, y)) { a = Math.min(a, x - 1); b = Math.min(b, y - 1); c = Math.max(c, x + 2); e = Math.max(e, y + 2); }
  const n = Math.max(c - a, e - b), o = document.createElement('canvas'); o.width = o.height = n; o.getContext('2d').drawImage(p.rim().canvas(), Math.round((n - c + a) / 2) - a, Math.round((n - e + b) / 2) - b); return o;
}

/* ---------- mua và mặc ---------- */
function rollPiece(r, not = [], ra = 0) { // hay ra món còn thiếu của bộ đang mặc dở; món đang mặc chỉ ra lại khi hiếm hơn
  const all = Object.keys(GEARS).filter(id => (r.gear?.[GEARS[id].slot] !== GEARS[id].suit || ra > gearRa(r, GEARS[id].slot)) && !not.includes(id)), full = fullSuit(r.gear), best = Math.max(0, ...Object.keys(ARMOR).map(s => suitCount(r.gear, s))), on = all.filter(id => suitCount(r.gear, GEARS[id].suit) === best);
  return pick(best && on.length && (!full || ra > 1) && Math.random() < .65 ? on : all);
}
function dealGear(r) { // mỗi lần bày hàng có nhiều nhất một món giáp, thay chỗ một món đồ
  if (r.wave < 1 || r.offers.some(o => o.gear) || Math.random() > (fullSuit(r.gear) ? .25 : .7)) return; const i = r.offers.findIndex(o => !o.gun && !o.lock); if (i < 0) return;
  const ra = rollRare(r), id = rollPiece(r, [], ra); r.offers[i] = { id, gear: 1, gun: false, lv: 1, ...(ra && { ra }), price: Math.round(GEARS[id].price * RAR_PRICE[ra] * (1 + .1 * r.wave) * 1.1 ** deep(r.wave)) };
}
function wearPiece(r, id, ra = 0) { // mặc vào, món cũ ở ô đó coi như đã bán; trả về ô vừa mặc nếu vừa đủ bộ (hoặc vừa đủ bộ Legend)
  const { suit, slot } = GEARS[id], had = fullSuit(r.gear), leg = legendSuit(r); (r.gear ||= {})[slot] = suit; (r.gearR ||= {})[slot] = ra; flag('gear', id); const gr = META.st.gr ||= {}; if (ra > (gr[id] || 0)) gr[id] = ra; const m = mixSuit(r.gear); if (m) flag('mixes', m); syncHp(r); if (fullSuit(r.gear) !== suit) return ''; const up = legendSuit(r) && !leg; if (up) flag('legsuit', suit); if (had === suit && !up) return '';
  flag('suits', suit); fresh = 'suit'; S.up(); S.big(); return 'e:' + slot;
}
function sellPiece(slot) { const r = G.run, n = gearWorth(r)(slot); if (!n) return; r.cash += n; delete r.gear[slot]; if (r.gearR) delete r.gearR[slot]; syncHp(r); S.coin(); }

/* ---------- giao diện ---------- */
const SLOT_NAME = { hat: 'Hat', top: 'Armor', boot: 'Boots' };
const suitDots = n => `<span class="sdots" role="img" aria-label="${n} of 3 pieces">${[1, 2, 3].map(i => `<i class="${i <= n ? 'f' : ''}"></i>`).join('')}</span>`;
const gearTiles = r => GEAR_SLOTS.some(k => r.gear?.[k]) ? GEAR_SLOTS.map(k => { const s = r.gear[k]; return s ? `<button class="it gear${rarCls({ ra: gearRa(r, k) })}" style="--sc:${ARMOR[s].c}" data-k="e${k}" data-info="e:${k}" aria-label="${GEARS[`${s}_${k}`].name}">${img(`${s}_${k}`, 100)}${rarPips({ ra: gearRa(r, k) })}${suitCount(r.gear, s) > 1 ? suitDots(suitCount(r.gear, s)) : ''}</button>` : `<span class="it gear none" role="img" aria-label="No ${SLOT_NAME[k].toLowerCase()} yet">${img(`metal_${k}`, 100)}</span>`; }).join('') : '';
function offerGear(r, o) { // phần riêng của một món giáp trên kệ: đang có mấy món cùng bộ, và nó thay món nào
  const { suit, slot } = GEARS[o.id], old = r.gear?.[slot], n = suitCount({ ...r.gear, [slot]: suit }, suit); return { old: old ? `${old}_${slot}` : '', line: `<span class="suitl" style="--sc:${ARMOR[suit].c}"><em>${ARMOR[suit].name}</em>${suitDots(n)}</span>` };
}
function gearInfo(r, id, o) { // o: món đang bày bán; không có o là món đang mặc
  const { suit, slot, name } = GEARS[id], ra = o ? o.ra || 0 : gearRa(r, slot), st = gearSt(id, ra), lg = GEAR_SLOTS.every(k => k === slot ? ra > 1 : r.gear?.[k] === suit && gearRa(r, k) > 1), q = ARMOR[suit], g = { ...r.gear, [slot]: suit }, n = suitCount(g, suit), old = o && !o.sold && r.gear?.[slot], mx = mixSuit(g);
  return `<div class="ia"><div class="fit">${img(meKey(r, g), 130)}${img(id, 100)}</div><h2>${name}</h2><div class="chips">${rarTag(ra)}${chips(st)}</div><p class="suitl" style="--sc:${q.c}">${q.name}${suitDots(n)}</p></div><div class="ib"><ul class="tier"><li class="${n === 2 || n === 3 ? 'on' : ''}"><b>2 pieces</b><span class="chips">${chips(q.two)}</span></li><li class="pw ${n === 3 ? 'on' : ''}"><b>3 pieces</b><span>${q.pow}</span></li><li class="pw rar2 ${lg ? 'on' : ''}"><b>All Legend</b><span>${LEGEND_SUIT[suit]}.</span></li>${mx ? `<li class="pw on" style="border-color:${SUIT_MIX[mx].c}"><b>Mix: ${SUIT_MIX[mx].name}</b><span>${SUIT_MIX[mx].pow}</span></li>` : ''}</ul>${old ? `<p class="note">${ic(`${old}_${slot}`)}<span><b>Replaces ${GEARS[`${old}_${slot}`].name}.</b> Its value is already off the price.</span></p>` : ''}${!o && G.phase === 'shop' && $('pause').hidden ? `<div class="row"><button data-strip="${slot}">Sell ${ic('ngoc')}${gearWorth(r)(slot)}</button></div>` : ''}</div>`;
}
function drawWardrobe() { // trang Armor trong Book: món nào từng mặc thì sáng, kèm mục Mix & Match ở dưới
  const got = META.st.gear || {}, done = META.st.suits || {}, seenM = META.st.mixes || {}, who = CHARS[store.get().char] ? store.get().char : 'giong';
  const mixCards = Object.entries(SUIT_MIX).map(([id, m]) => {
    const sets = m.sets || ['metal', 'paper', 'gold'];
    return `<article class="ach mixcard ${seenM[id] ? '' : 'dark'}" style="--sc:${m.c}"><div class="mixtop"><b>${m.name}${seenM[id] ? ic('i_check', 'Discovered') : ''}</b><span class="mixsets">${m.sets ? m.sets.map((s, i) => img(`${s}_${GEAR_SLOTS[i]}`, 60)).join('<i>+</i>') : '<em>Any 3 sets</em>'}</span></div><p class="chips">${chips(m.st)}</p><p>${m.s}</p></article>`;
  }).join('');
  $('ach').innerHTML = `${bookTop()}<section class="achs suits">${Object.entries(ARMOR).map(([s, q]) => { const g = {}; for (const k of GEAR_SLOTS) if (got[`${s}_${k}`]) g[k] = s; const n = cnt(g); return `<article class="ach suit ${n ? '' : 'dark'}" style="--sc:${q.c}">${img(meKey({ char: who, gear: g }), 200)}<div><b>${q.name}${done[s] ? ic('i_check', 'Completed') : ''}${META.st.legsuit?.[s] ? rarTag(2) : ''}</b><div class="pcs">${GEAR_SLOTS.map(k => `<span class="${g[k] ? '' : 'dark'}">${img(`${s}_${k}`, 100)}${rarPips({ ra: META.st.gr?.[`${s}_${k}`] })}<small>${g[k] ? q[k][0] : '???'}</small></span>`).join('')}</div></div><p><u>2</u><span class="chips">${chips(q.two)}</span></p><p><u>3</u>${q.s}</p></article>`; }).join('')}</section><h2 class="bh">Mix &amp; Match <small>${Object.keys(SUIT_MIX).filter(k => seenM[k]).length}/${Object.keys(SUIT_MIX).length}</small></h2><section class="achs mixes">${mixCards}</section>`;
}

/* ---------- chiêu của bộ, trong trận ---------- */
// Chỉ một bộ đủ ba món (hoặc một tổ hợp Mix & Match) hoạt động một lúc, nên ba biến đếm dùng chung: gearT (giây), gearN (đếm), gearOn (đang bật).
const BREATH = 235, leg = (a, b) => W.suitL ? b : a, shellCd = () => leg(12, 8), gustCd = () => leg(1.3, .75), bearN = () => leg(15, 10), gemsN = () => leg(20, 13);
function suitUp(run) { fitOn(run); W.beans = hasSnack('beans'); if (run.vil) { W.wear = W.suit = W.mix = W.hauntWear = ''; W.suitL = 0; return; } W.wear = wearKey(run.char, run.gear, skinNow(run.char), hatNow()); W.suit = fullSuit(run.gear); W.mix = mixSuit(run.gear); W.suitL = (legendSuit(run) || legendMix(run)) ? 1 : 0; const h = run.haunt; W.hauntWear = h ? wearKey(h.char, goodGear(h.gear), h.fit || 0) : ''; } // bóng ma cũng mặc đồ của ván trước
function stepMix(dt) {
  const m = W.mix, p = W.p; if (!m || W.over) return;
  if (m === 'jetpack') {
    const need = leg(2.5, 1.7);
    if (p.moving && (W.gearT = (W.gearT || 0) + dt) >= need) {
      W.gearT = 0; ring(p.x, p.y, 145, '#ff8a3a', .32); puff(p.x, p.y, '#7cc8f0', 10);
      for (const e of foesIn(145)) { const l = hyp(e.x - p.x, e.y - p.y) || 1; hurtFoe(e, leg(24, 36) * ultD(), (e.x - p.x) / l * 320, (e.y - p.y) / l * 320, { dot: 1, c: '#ff9a3a' }); if (!e.dead) afflict(e, 'burn', 16 * ultD()); }
      const e = nearest(p.x, p.y, 440), a = e ? Math.atan2(e.y - p.y, e.x - p.x) : (p.face < 0 ? Math.PI : 0);
      for (const b of [-.24, .24]) shot({ id: 'gust', x: p.x, y: p.y, vx: Math.cos(a + b) * 520, vy: Math.sin(a + b) * 520, rot: a + b, t: .85, dmg: leg(20, 30) * ultD(), size: 58, r: 26, pierce: 6, kb: .4 });
      if (!quiet('jet', .25)) noise(800, 2400, .24, .22, 1.4);
    }
  } else if (m === 'kintsugi') {
    const q = craftGear();
    for (let i = q.shards.length - 1; i >= 0; i--) {
      const o = q.shards[i]; o.age += dt; if (W.walls) blockAt(o, 15);
      if (o.age < .22 || hyp(o.x - p.x, o.y - p.y) > 36) continue;
      q.shards.splice(i, 1); heal(leg(2, 3)); ring(o.x, o.y, 96, '#ffd23f', .3);
      for (const e of foesIn(96, o.x, o.y)) { hurtFoe(e, leg(22, 34) * ultD(), (e.x - o.x) * 3, (e.y - o.y) * 3, { dot: 1, c: '#ffe08a' }); if (!e.dead) afflict(e, 'shock'); }
      if (!quiet('kintsugi', .12)) tone(620, 980, .14, 'triangle', .1);
    }
  } else if (m === 'bramble') {
    if (W.gearT > 0) W.gearT -= dt;
    const q = W.straw;
    if (q && (q.t -= dt) <= 0) {
      W.straw = null; const R = leg(115, 150);
      for (const e of foesIn(R, q.x, q.y)) { const l = hyp(e.x - q.x, e.y - q.y) || 1; hurtFoe(e, leg(46, 72) * ultD(), (e.x - q.x) / l * 280, (e.y - q.y) / l * 280, { big: 1 }); }
      const n = leg(8, 12);
      for (let i = 0; i < n && W.shots.length < 130; i++) { const a = i / n * TAU; shot({ id: 'quill', x: q.x, y: q.y, vx: Math.cos(a) * 580, vy: Math.sin(a) * 580, rot: a, t: .52, dmg: 20 * ultD(), size: 30, r: 12, pierce: 2, kb: .4 }); }
      ring(q.x, q.y, R, '#98c86a', .35); puff(q.x, q.y, '#e8c25a', 14); jolt(5); S.boom();
    }
  } else if (m === 'timepiece') {
    if ((W.gearT = (W.gearT ?? 2.5) - dt) <= 0) {
      W.gearT = leg(5, 3.5); ring(p.x, p.y, 135, '#d8c0f0', .34);
      for (const b of W.bad) {
        if (b.t <= 0 || hyp(b.x - p.x, b.y - p.y) > 135 + b.r) continue;
        b.t = 0; const v = hyp(b.vx, b.vy) || 1;
        shot({ id: 'quill', x: b.x, y: b.y, vx: -b.vx / v * 580, vy: -b.vy / v * 580, rot: Math.atan2(-b.vy, -b.vx), t: .85, dmg: (22 + b.dmg * 1.4) * ultD(), size: 30, r: 14, pierce: 2, o: { c: '#d8c0f0' } });
      }
      let i = 0; for (const g of W.guns) for (const q of g.sub ? [g, g.sub] : [g]) { q.forge = leg(1.35, 1.65); q.t = Math.min(q.t, .02 + i++ * .03); }
      if (!quiet('timepiece', .25)) { tone(780, 1180, .14, 'triangle', .06); tone(1180, 780, .18, 'sine', .05, .06); }
    }
  } else if (m === 'thrift') {
    if ((W.gearT = (W.gearT ?? 3) - dt) <= 0) {
      W.gearT = leg(6, 4.2); ring(p.x, p.y, 140, '#c8b8d8', .32);
      for (const e of foesIn(140)) { const l = hyp(e.x - p.x, e.y - p.y) || 1; hurtFoe(e, leg(26, 40) * ultD(), (e.x - p.x) / l * 280, (e.y - p.y) / l * 280, { dot: 1, c: '#e8d8ff' }); }
      if (!quiet('thrift', .25)) tone(520, 780, .14, 'triangle', .06);
    }
  }
}
function stepGear(dt) {
  const s = W.suit, p = W.p; if (W.over) return;
  if (W.mix) return void stepMix(dt);
  if (!s) return;
  stepHandcraft(dt);
  if (s === 'metal') {
    const b = W.breath; if (b) {
      b.t -= dt; if ((b.n -= dt) <= 0) { b.n += .14; const c = Math.cos(b.a), q = Math.sin(b.a); for (const e of foesIn(BREATH)) { const dx = e.x - p.x, dy = e.y - p.y, l = hyp(dx, dy) || 1; if ((dx * c + dy * q) / l < .8 && l > e.r + 30) continue; hurtFoe(e, leg(8, 13.6) * ultD(), dx / l * 50, dy / l * 50, { dot: 1, c: '#ffb04a' }); if (!e.dead) afflict(e, 'burn', leg(8, 13.6) * ultD()); } }
      if (b.t <= 0) W.breath = null;
    } else if ((W.gearT = (W.gearT ?? 1.5) - dt) <= 0) { const e = nearest(p.x, p.y, BREATH - 30); if (!e) W.gearT = .15; else { W.gearT = 4; W.breath = { a: Math.atan2(e.y - p.y, e.x - p.x), t: .7, T: .7, n: 0 }; p.face = Math.sign(e.x - p.x) || p.face; if (!quiet('breath', .3)) { noise(300, 1400, .6, .4, .7); tone(90, 60, .5, 'sawtooth', .06); } } }
  } else if (s === 'shell') {
    if (!W.gearOn && (W.gearT = (W.gearT ?? 2) - dt) <= 0) { W.gearOn = 1; ring(p.x, p.y, 60, '#7ad08a', .3); if (!quiet('shell', .3)) tone(420, 640, .14, 'triangle', .06); }
  } else if (s === 'air') {
    if (p.moving && (W.gearT = (W.gearT || 0) + dt) >= gustCd()) { const e = nearest(p.x, p.y, 460); if (!e) W.gearT = gustCd(); else { W.gearT = 0; const a = Math.atan2(e.y - p.y, e.x - p.x); shot({ id: 'gust', x: p.x, y: p.y, vx: Math.cos(a) * 520, vy: Math.sin(a) * 520, rot: a, t: 1, dmg: 24 * ultD(), size: 74, r: 34, pierce: 99, kb: .5 }); if (!quiet('gust', .2)) noise(900, 2600, .28, .2, 2); } }
  } else if (s === 'bear') {
    if (W.gearOn > 0 && (W.gearOn -= dt) <= 0) W.gearOn = 0;
  } else if (s === 'gold') {
    if (W.boss) W.gearN = (W.gearN || 0) + dt * gemsN() / 8;
    while ((W.gearN || 0) >= gemsN()) { let b = null, n = 0; for (const e of foesIn(560)) { const q = foesIn(120, e.x, e.y).length + (e.f.boss ? 4 : 0); if (q > n) { n = q; b = e; } } if (!b) { W.gearN = gemsN(); break; } W.gearN -= gemsN(); (W.pyras ||= []).push({ x: b.x, y: b.y, t: .7 }); }
    for (const q of W.pyras || []) { const was = q.t; q.t -= dt; if (was > 0 && q.t <= 0) { for (const e of foesIn(130, q.x, q.y)) { const l = hyp(e.x - q.x, e.y - q.y) || 1; hurtFoe(e, 62 * ultD(), (e.x - q.x) / l * 260, (e.y - q.y) / l * 260, { big: 1 }); if (!e.dead) afflict(e, 'shock'); } ring(q.x, q.y, 130, '#ffcf4a', .35); puff(q.x, q.y + 20, '#e8cf9a', 14); jolt(7); S.boom(); } }
    if (W.pyras) W.pyras = W.pyras.filter(q => q.t > -.7);
  } else if (s === 'clay' && !W.clones.some(c => c.clay)) { const c = { clay: 1, x: p.x - p.face * 70, y: p.y + 10, t: 1e9, face: p.face, a: 0, guns: makeGuns(G.run), mul: leg(.2, .34) }; W.clones.push(c); puff(c.x, c.y, '#d8825a', 12); }
  else if (s === 'weld') {
    if ((W.gearT = (W.gearT ?? 3) - dt) <= 0) { if (!nearest(p.x, p.y, 320)) return void (W.gearT = .15); W.gearT = 6; let i = 0; for (const g of W.guns) for (const q of g.sub ? [g, g.sub] : [g]) { q.forge = leg(1.5, 2); q.t = Math.min(q.t, .02 + i++ * .03); } act(p, 'rise', .4); ring(p.x, p.y, 90, '#ff8a3a', .35); for (let j = 0; j < 3; j++) sparks(p.x, p.y - 6, j * TAU / 3 + rnd(1), 6, '#ffd27a'); if (!quiet('weld', .3)) { tone(880, 1320, .12, 'square', .05); tone(1320, 660, .3, 'triangle', .07, .06); noise(4200, 1800, .3, .22, 2); } }
  } else if (s === 'straw') {
    if (W.gearT > 0) W.gearT -= dt; const q = W.straw; if (q && (q.t -= dt) <= 0) { const R = leg(130, 185); W.straw = null; for (const e of foesIn(R, q.x, q.y)) { const l = hyp(e.x - q.x, e.y - q.y) || 1; hurtFoe(e, leg(70, 120) * ultD(), (e.x - q.x) / l * 340, (e.y - q.y) / l * 340, { big: 1 }); } ring(q.x, q.y, R, '#ffe08a', .4); puff(q.x, q.y, '#e8c25a', 26); puff(q.x, q.y, '#fbe6a0', 12); jolt(6); S.boom(); }
  } else if (s === 'thorn' && (W.gearT = (W.gearT || 0) - dt) <= 0) {
    W.gearT = .1; let n = 0; for (const e of foesIn(34)) { hurtFoe(e, leg(10, 16) * ultD(), (e.x - p.x) * 5, (e.y - p.y) * 5, { dot: 1, c: '#c8f0a0' }); n = 1; } if (n) { W.gearT = .45; if (!quiet('prick', .3)) tone(1500, 900, .06, 'triangle', .05); }
  } else if (s === 'mirror') {
    if (W.gearT > 0) W.gearT = Math.max(0, W.gearT - dt);
    if (!W.gearOn && !(W.gearT > 0) && p.still >= .55) { W.gearOn = 1; ring(p.x, p.y, 76, '#d8f0ff', .35); if (!quiet('mirrorUp', .3)) tone(880, 1320, .14, 'sine', .06); }
    if (W.gearOn) {
      const mr = leg(74, 104);
      for (const b of W.bad) {
        if (b.t <= 0 || hyp(b.x - p.x, b.y - p.y) > mr + b.r) continue;
        b.t = 0; const v = hyp(b.vx, b.vy) || 1;
        shot({ id: 'quill', x: b.x, y: b.y, vx: -b.vx / v * 580, vy: -b.vy / v * 580, rot: Math.atan2(-b.vy, -b.vx), t: .9, dmg: (22 + b.dmg * 1.4) * ultD(), size: 32, r: 14, pierce: 2, o: { c: '#d8f0ff' } });
        sparks(b.x, b.y, rnd(TAU), 5, '#eef8ff', 220);
      }
    }
  } else if (s === 'clock') {
    const need = leg(3.5, 2.4);
    if (W.gearOn > 0) {
      W.gearOn = Math.max(0, W.gearOn - dt);
      if ((W.gearT = (W.gearT || 0) - dt) <= 0) {
        W.gearT = .95; ring(p.x, p.y, 135, '#ffd23f', .3);
        for (const e of foesIn(135)) { const l = hyp(e.x - p.x, e.y - p.y) || 1; hurtFoe(e, leg(18, 28) * ultD(), (e.x - p.x) / l * 210, (e.y - p.y) / l * 210, { dot: 1, c: '#ffe08a' }); }
        if (!quiet('clockTick', .15)) tone(1100, 880, .06, 'square', .035);
      }
    } else if (p.moving && (W.gearN = (W.gearN || 0) + dt) >= need) {
      W.gearN = 0; W.gearOn = 3; W.gearT = 0; say(p.x, p.y - 62, 'Overdrive!', '#ffd23f', 1); ring(p.x, p.y, 110, '#ffd23f', .35);
      if (!quiet('clockGo', .3)) [523, 659, 784].forEach((f, i) => tone(f, f * 1.2, .12, 'triangle', .05, i * .05));
    }
  }
}
const strawed = e => W.straw && !e.f.boss && !e.f.champ && !e.f.prize && !e.f.vip && !e.f.steal && !e.f.egg ? W.straw : null; // quái thường bị con bù nhìn lừa
function gearHurt(d) { // vừa mất máu
  const p = W.p; if (W.over) return;
  crackPlate(d);
  if (W.mix === 'kintsugi' && d > 0 && p.hp > 0) {
    const q = craftGear();
    for (let i = 0; i < 2 && q.shards.length < 4; i++) { const a = rnd(TAU), o = { x: p.x + Math.cos(a) * 68, y: p.y + Math.sin(a) * 68, a, age: 0 }; keep(o, 18); if (W.walls) blockAt(o, 19); q.shards.push(o); }
    puff(p.x, p.y, '#ffd23f', 9);
  }
  if ((W.suit === 'straw' || W.mix === 'bramble') && !W.straw && !(W.gearT > 0)) { W.gearT = W.mix === 'bramble' ? leg(7, 5) : leg(8, 5); W.straw = { x: Math.round(p.x), y: Math.round(p.y), t: W.mix === 'bramble' ? 2.2 : 2.5, f: p.face }; puff(p.x, p.y, '#e8c25a', 14); say(p.x, p.y - 62, W.mix === 'bramble' ? 'Prickly!' : 'Hay!', '#ffe08a', 1); if (!quiet('hay', .3)) noise(1800, 700, .22, .24, 1.4); }
  if (W.suit === 'thorn') { const n = leg(12, 20); for (let i = 0; i < n && W.shots.length < 130; i++) { const a = i / n * TAU; shot({ id: 'quill', x: p.x + Math.cos(a) * 24, y: p.y + Math.sin(a) * 24, vx: Math.cos(a) * 640, vy: Math.sin(a) * 640, rot: a, t: .55, dmg: 22 * ultD(), size: 30, r: 12, pierce: 2, kb: .5 }); } ring(p.x, p.y, 60, '#8ad07a', .25); if (!quiet('quill', .2)) { noise(3000, 5200, .16, .2, 2); tone(700, 1500, .12, 'triangle', .05); } }
}
function gearKill(e, op) {
  if (W.over) return; leavePrint(e, op);
  if (W.mix === 'craftfair' && (W.gearN = (W.gearN || 0) + 1) >= leg(4, 3)) {
    W.gearN = 0; ring(e.x, e.y, 78, '#f08ab0', .3);
    for (const q of foesIn(78, e.x, e.y)) if (q !== e) hurtFoe(q, leg(22, 34) * ultD(), (q.x - e.x) * 3, (q.y - e.y) * 3, { dot: 1, c: '#f78db2' });
    for (let i = 0; i < 2 && W.shots.length < 110; i++) shot({ id: 'crane', x: e.x, y: e.y, vx: rnd(-170, 170), vy: -190, v: 410, home: 1, t: 3, dmg: leg(22, 32) * ultD(), size: 38, r: 16 });
  }
  if (W.suit === 'paper' && Math.random() < leg(.4, .7) && W.shots.length < 110) shot({ id: 'crane', x: e.x, y: e.y, vx: rnd(-150, 150), vy: -190, v: 400, home: 1, t: 3, dmg: 24 * ultD(), size: 38, r: 16 });
  if (W.suit !== 'bear') return; if (W.gearOn > 0) { if (Math.random() < .35) heal(1); return; }
  if ((W.gearN = (W.gearN || 0) + 1) >= bearN()) { W.gearN = 0; W.gearOn = 5; const p = W.p; say(p.x, p.y - 62, 'Roar!', '#ffb06a', 1); ring(p.x, p.y, 170, '#ffb06a', .45); jolt(7); if (!quiet('roar', .5)) { tone(150, 60, .6, 'sawtooth', .12); noise(260, 120, .55, .4, .8); } for (const q of foesIn(150)) { const l = hyp(q.x - p.x, q.y - p.y) || 1; if (!q.f.boss) { q.kx += (q.x - p.x) / l * 420; q.ky += (q.y - p.y) / l * 420; } } }
}
function shellBlock() { // chặn đòn, mai bung ra (hoặc khiên gương Mirror Mail)
  if (W.suit === 'mirror' && W.gearOn) {
    const p = W.p; W.gearOn = 0; W.gearT = leg(7, 4.5); p.inv = .65; ring(p.x, p.y, 155, '#d8f0ff', .35); puff(p.x, p.y, '#eef8ff', 14); say(p.x, p.y - 44, 'Reflected!', '#d8f0ff', 1); S.crit(); jolt(5);
    for (const e of foesIn(155)) shove(e, leg(24, 38), 380); return true;
  }
  if (W.suit !== 'shell' || !W.gearOn) return false; const p = W.p; W.gearOn = 0; W.gearT = shellCd(); p.inv = .7; ring(p.x, p.y, 150, '#7ad08a', .35); puff(p.x, p.y, '#5fc27a', 16); puff(p.x, p.y, '#f2dc8a', 8); say(p.x, p.y - 44, 'Shell yeah!', '#a8f0b0', 1); S.crit(); jolt(6);
  for (const e of foesIn(150)) shove(e, 26, 460); return true;
}
const gearGem = v => { if (W.suit === 'gold') W.gearN = (W.gearN || 0) + v; }, bearAs = () => (W.suit === 'bear' && W.gearOn > 0 ? .6 : 0) + (W.suit === 'clock' && W.gearOn > 0 ? leg(.45, .6) : 0);
Object.assign(ART, {
  quill: [['#fffbe0', 'M-40 -5L18 -7L46 0L18 7L-40 5Z', 6], ['#8ad07a', 'M-44 -8L-18 -7V7L-44 8L-36 0Z', 5]],
  scarecrow: [['#8a5a30', 'M-4 20H5V49H-4Z', 4], ['#8a5a30', 'M-44 0L44 -4V4L-44 8Z', 4], ['#e8c25a', 'M-48 -4L-30 -6V10L-48 12L-42 4ZM48 -8L30 -6V8L48 8L42 0Z', 3], ['#c8423a', 'M-22 -4H22L25 32L12 27L2 33L-10 27L-23 33Z', 5], ['#ffd9a0', 'M4 8H16V19H4Z', 0], ['#f2dca6', el(0, -20, 19, 17), 5], ['#2a1a1e', el(-7, -21, 3), 0], ['#2a1a1e', el(8, -21, 3), 0], [N, 'M-7 -12H8', 3], ['#e8c25a', 'M-32 -27L-14 -32L-8 -49H10L15 -32L32 -26L0 -28Z', 5]],
  gust: [['#dff2ff', 'M-20 -44Q40 -34 42 0Q40 34 -20 44Q12 22 12 0Q12 -22 -20 -44Z', 7], ['#ffffff', 'M2 -32Q32 -22 33 0Q32 22 2 32Q22 16 22 0Q22 -16 2 -32Z', 0], [N, 'M-38 -22H-8M-46 0H-4M-38 22H-8', 6, '#a8d4f4']],
  crane: [['#fff3da', 'M-6 6L-30 -38L14 -8Z', 6], ['#ffc46a', 'M-12 4L18 -40L22 -2Z', 6], ['#ff9a2e', 'M-46 12L-14 -4L22 0L10 26Z', 6], ['#fff3da', 'M16 0L38 -26L46 -18L42 -16L24 14Z', 5], [N, 'M-18 6L4 14M-2 -18L8 -10', 4, '#c87a2a']],
  pyra: [['#f0cf7a', 'M0 -44L46 34H-46Z', 3], ['#c89a4a', 'M0 -44L46 34H12Z', 0], [N, 'M-32 14H18M-20 -8H12M-10 -24H6M-14 14V32M2 -6V12M24 16V32', 2.5, '#8a642a'], ['#ffe15a', 'M0 -46L10 -26H-10Z', 2]],
});
function drawGearLow() { // dưới chân: chỗ kim tự tháp sắp rơi, vòng cuồng nộ, vạch gió
  const p = W.p, s = W.suit; if ((!s && !W.mix) || W.lost) return;
  if (W.suitL) { // bộ Legend: hào quang vàng dưới chân và bụi vàng bay lên
    const T = calm ? 0 : W.time, k = .5 + Math.sin(T * 3) * .12; cx.fillStyle = '#ffd23f'; for (const [m, a] of [[1.25, .16], [.9, .22]]) { cx.globalAlpha = a + k * .12; cx.beginPath(); cx.ellipse(p.x, p.y + 24, 40 * m, 15 * m, 0, 0, TAU); cx.fill(); } cx.globalAlpha = .55 + k * .4; cx.strokeStyle = '#fff6c8'; cx.lineWidth = 2.5; cx.stroke();
    if (!calm) for (let i = 0; i < 6; i++) { const u = (T * .7 + i / 6) % 1, x = p.x + Math.sin(i * 2.4 + T) * 26; cx.globalAlpha = (1 - u) * .9; cx.fillStyle = i % 2 ? '#fff0a0' : '#ffd23f'; const z = 4 * (1 - u) + 2; cx.fillRect(x - z / 2, p.y + 26 - u * 66, z, z); } cx.globalAlpha = 1;
  }
  if (W.straw) { const q = W.straw, h = 1 - Math.max(0, q.t) / 2.5, w = calm ? 0 : Math.sin(W.time * (9 + h * 22)) * (.05 + h * .08); shadow(q.x, q.y + 34, 26); put('scarecrow', 84 + (q.t < .3 ? (.3 - q.t) * 50 : 0), q.x, q.y - 4, { rot: w, flip: q.f, white: q.t < .5 && !calm && q.t * 12 % 2 < 1 }); }
  if (s === 'thorn') { cx.globalAlpha = .7; cx.strokeStyle = '#8ad07a'; cx.lineWidth = 3; cx.beginPath(); for (let i = 0; i <= 28; i++) { const a = i / 28 * TAU, m = i % 2 ? 1.18 : .94; cx[i ? 'lineTo' : 'moveTo'](p.x + Math.cos(a) * 36 * m, p.y + 26 + Math.sin(a) * 13 * m); } cx.stroke(); cx.globalAlpha = 1; }
  if (s === 'weld') { const f = clamp(1 - (W.gearT ?? 3) / 6, 0, 1); cx.globalAlpha = .85; cx.lineWidth = 4; cx.strokeStyle = '#4a240f55'; cx.beginPath(); cx.ellipse(p.x, p.y + 28, 32, 11, 0, 0, TAU); cx.stroke(); cx.strokeStyle = f > .85 ? '#ffe08a' : '#ff8a3a'; cx.beginPath(); cx.ellipse(p.x, p.y + 28, 32, 11, 0, -Math.PI / 2, -Math.PI / 2 + f * TAU); cx.stroke(); cx.globalAlpha = 1; }
  if (s === 'gold') for (const q of W.pyras || []) if (q.t > 0) { cx.globalAlpha = .4; cx.fillStyle = '#5a3a10'; cx.beginPath(); cx.ellipse(q.x, q.y + 16, 96 * (1 - q.t), 46 * (1 - q.t), 0, 0, TAU); cx.fill(); cx.globalAlpha = 1; }
  if (s === 'bear') { cx.globalAlpha = .85; cx.lineWidth = 4; cx.strokeStyle = '#4a240f55'; cx.beginPath(); cx.ellipse(p.x, p.y + 28, 32, 11, 0, 0, TAU); cx.stroke(); const f = W.gearOn > 0 ? W.gearOn / 5 : (W.gearN || 0) / bearN(); if (f > 0) { cx.strokeStyle = W.gearOn > 0 ? '#ff7a3a' : '#e8b088'; cx.beginPath(); cx.ellipse(p.x, p.y + 28, 32, 11, 0, -Math.PI / 2, -Math.PI / 2 + f * TAU); cx.stroke(); } cx.globalAlpha = 1; if (W.gearOn > 0) { cx.globalAlpha = .4; cx.fillStyle = '#ff8a3a'; cx.fill(auraAt(p.x, p.y, 40, calm ? 0 : W.time)); cx.globalAlpha = 1; } }
  if (s === 'air' && p.moving && !calm) { const f = clamp((W.gearT || 0) / gustCd(), 0, 1); cx.strokeStyle = '#ffffff'; cx.lineWidth = 3; for (let i = 0; i < 3; i++) { const u = (W.time * 2.4 + i / 3) % 1, x = p.x - p.face * (18 + u * 40), y = p.y - 8 + i * 13; cx.globalAlpha = f * (1 - u) * .8; cx.beginPath(); cx.moveTo(x, y); cx.lineTo(x - p.face * 20, y); cx.stroke(); } cx.globalAlpha = 1; }
  if (s === 'clock') { const need = leg(3.5, 2.4), f = W.gearOn > 0 ? W.gearOn / 3 : clamp((W.gearN || 0) / need, 0, 1); cx.globalAlpha = .85; cx.lineWidth = 4; cx.strokeStyle = '#4a240f55'; cx.beginPath(); cx.ellipse(p.x, p.y + 28, 32, 11, 0, 0, TAU); cx.stroke(); if (f > 0) { cx.strokeStyle = W.gearOn > 0 ? '#ffd23f' : '#d8a64a'; cx.beginPath(); cx.ellipse(p.x, p.y + 28, 32, 11, 0, -Math.PI / 2, -Math.PI / 2 + f * TAU); cx.stroke(); } cx.globalAlpha = 1; }
}
function drawGearTop() {
  const p = W.p, s = W.suit; if (!s || W.lost) return; const T = calm ? 0 : W.time;
  if (s === 'mirror' && W.gearOn) { cx.save(); cx.globalAlpha = .55 + Math.sin(T * 5) * .12; cx.strokeStyle = '#d8f0ff'; cx.lineWidth = 4; cx.beginPath(); cx.arc(p.x, p.y - 4, 42, 0, TAU); cx.stroke(); cx.globalAlpha = .2; cx.fillStyle = '#b8e0ff'; cx.fill(); cx.restore(); }
  if (s === 'shell' && W.gearOn) for (let i = 0; i < 6; i++) { const a = T * 1.1 + i * TAU / 6, x = p.x + Math.cos(a) * 44, y = p.y + 2 + Math.sin(a) * 36; cx.globalAlpha = Math.sin(a) < -.2 ? .55 : .95; cx.fillStyle = '#5fc27a'; cx.strokeStyle = INK; cx.lineWidth = 2.5; cx.beginPath(); for (let j = 0; j < 6; j++) { const b = j * TAU / 6 + Math.PI / 6; cx.lineTo(x + Math.cos(b) * 9, y + Math.sin(b) * 9); } cx.closePath(); cx.fill(); cx.stroke(); cx.fillStyle = '#c8f4b8'; cx.fillRect(x - 4, y - 5, 4, 3); cx.globalAlpha = 1; }
  if (s === 'metal' && W.breath) {
    const b = W.breath, q = 1 - b.t / b.T, L = BREATH * Math.min(1, q * 3.2), f = Math.min(1, b.t / b.T * 4); cx.save(); cx.translate(p.x + Math.cos(b.a) * 12, p.y - 2 + Math.sin(b.a) * 12); cx.rotate(b.a);
    for (const [c, m, w, al] of [['#ff4a1a', 1, 1, .75], ['#ff9a2e', .84, .7, .9], ['#fff2a8', .6, .36, .95]]) { cx.globalAlpha = al * f; cx.fillStyle = c; cx.beginPath(); cx.moveTo(0, -5 * w); for (const d of [-1, 1]) for (let i = 1; i <= 6; i++) { const u = d < 0 ? i / 6 : 1 - (i - 1) / 6, l = L * m * u; cx.lineTo(l, d * w * (5 + l * .42) * (1 + Math.sin(T * 34 + i * 2.3 + d) * .13)); } cx.lineTo(0, 5 * w); cx.closePath(); cx.fill(); }
    cx.restore(); cx.globalAlpha = 1; if (!calm) for (let i = 0; i < 4; i++) { const u = (T * 2.6 + i / 4) % 1, l = u * L * 1.05, y = Math.sin(i * 5 + T * 6) * l * .3; put('hoama', 20 + u * 16, p.x + Math.cos(b.a) * l - Math.sin(b.a) * y, p.y + Math.sin(b.a) * l + Math.cos(b.a) * y, { a: (1 - u) * f }); }
  }
  if (s === 'gold') for (const q of W.pyras || []) { const u = Math.max(0, q.t) / .7; put('pyra', 150, q.x, q.y - 24 - u * u * 620, { a: q.t < -.4 ? (q.t + .7) / .3 : 1, sy: q.t <= 0 && q.t > -.12 && !calm ? .82 : 1 }); }
}

/* ---------- người lạ: thợ may của hoàng đế ---------- */
HERO.m_tailor = (p, o) => { // thước dây quàng cổ, gối kim trên đầu, tay cầm cái móc áo trống không
  const K = '#f0c8a4', V = '#6a3a7a', G1 = '#f7c64a'; legs(p, o, '#3a3048', '#241a2c'); p.dy = o.b; arm(p, 44, 42, '#f6f2ff', K); p.fill('#f6f2ff', C(24, 37, 41, 37, 44, 48, 42, 56, 23, 56, 21, 48)); p.fill(V, C(23, 38, 30, 38, 32, 47, 31, 57, 22, 57, 20, 48)); p.fill(V, C(35, 38, 42, 38, 45, 48, 43, 57, 34, 57, 33, 47)); p.dot(G1, 29, 48, 29, 52, 36, 48, 36, 52);
  p.fill(K, E(32.5, 27, 13.5, 12.5), { soft: 1 }); p.fill('#4a3a5a', C(19, 24, 18, 15, 25, 9, 40, 9, 47, 15, 46, 24, 42, 17, 32, 15, 23, 18)); face(p, o, { eye: '#4a3a7a', brow: '#4a3a5a', lips: 0, brows: 1 }); p.row('#4a3a5a', 30, 34, 4).row('#4a3a5a', 36, 34, 4); p.dot('#4a3a5a', 29, 33, 40, 33); p.row('#a03a34', 33, 37, 4);
  p.fill('#d8423a', C(24, 10, 25, 3, 32.5, 0, 40, 3, 41, 10, 32.5, 12)); for (const [x, y, c] of [[27, 1, '#8fd8ff'], [32, -2, '#ffe15a'], [37, 0, '#a8f0b0']]) { p.row('#e8ecf8', x, y, 1, 5); p.dot(c, x, y, x + 1, y); }
  p.fill(G1, C(23, 37, 27, 36, 29, 41, 28, 54, 24, 54, 25, 43)); p.fill(G1, C(42, 37, 38, 36, 36, 41, 37, 50, 41, 50, 40, 43)); for (const y of [42, 45, 48, 51]) p.row('#7a5a1a', 25, y, 2); for (const y of [42, 45, 48]) p.row('#7a5a1a', 38, y, 2);
  p.fill('#a86a3a', P(2, 38, 10, 32, 18, 38, 16, 40, 10, 35, 4, 40)); p.row('#c8ccd8', 9, 27, 3, 2).row('#c8ccd8', 11, 28, 2, 5); arm(p, 20, 43, '#f6f2ff', K);
};
MEETS.tailor = { name: 'The Emperor\'s Tailor', say: 'Only a fool can\'t see it. You see it, right?', o: r => { const c = Math.round(loot(r) * .7), g = Math.round(loot(r) * .5); return [
  { ic: 'metal_top', b: 'Get measured', s: `−${c} gems, 1 armor piece`, ok: r.cash >= c, go: () => { r.cash -= c; const ra = rollRare(r), id = rollPiece(r, [], ra); wearPiece(r, id, ra); fresh = 0; return { t: `${GEARS[id].name}. It fits! Mostly.`, ic: id }; } },
  { ic: 'hia', b: 'Wear the invisible robe', s: '+12% speed, +6% crit, −2 armor', go: () => { boon(r, { spd: .12, crit: .06, armor: -2 }); return 'Everyone is staring. Must be the cut.'; } },
  { ic: 'ngoc', b: 'Point and laugh', s: `+${g} gems`, go: () => { r.cash += g; S.coin(); return `The crowd tips you for honesty. +${g} gems`; } }]; } };
ACH.push({ id: 'suit', name: 'Suited Up', s: 'Wear a full armor set', ic: 'metal_top', need: 1, val: s => cnt(s.suits), coin: 40 }, { id: 'suitw', name: 'Dressed to Win', s: 'Win a run in a full armor set', ic: 'gold_hat', need: 1, val: s => s.suitwin || 0, coin: 60 }, { id: 'suits', name: 'Fashion Week', s: 'Complete all 15 armor sets', ic: 'paper_hat', need: 15, val: s => cnt(s.suits), coin: 150 });

// Giáp thủ công: dấu chân, mảnh gốm và bản in dùng dữ liệu thuần để lưu giữa trận.
Object.assign(SUIT_ART, {
  dye: {
    hat(p) { p.fill('#365a84', C(14,23,17,10,25,5,40,5,48,11,51,23,41,21,25,21)); p.fill('#fa88ac', P(16,18,29,13,49,16,50,21,40,20,28,18,15,22), {line:0}); p.dot('#f1cf79',22,12,27,11,34,8,39,11,44,14); },
    top(p) { p.fill('#356b8b', P(17,43,27,36,38,37,48,43,44,56,22,56)); p.fill('#dc77a8', P(21,42,28,39,37,46,44,49,43,53,34,51), {line:0}); p.fill('#83d0a4', P(20,49,31,50,37,55,24,55), {line:0}); },
    boot(p,x,j) { p.fill(j ? '#d15c96' : '#4ba6a2', E(x,59,6,4)); p.row('#ffda88',x-4,59,8,1); },
  },
  glaze: {
    hat(p) { p.fill('#e1ebed', C(15,24,16,13,26,6,39,6,47,13,50,24,40,20,25,20)); p.fill('#5484ba', P(16,18,24,16,28,13,34,16,41,13,49,18,50,22,35,18,28,19,16,23), {line:0}); },
    top(p) { p.fill('#d6e6ed', P(16,43,24,36,40,36,48,43,44,57,20,57)); p.row('#568bc9',27,39,10,2).row('#568bc9',23,49,18,2); p.fill('#7daae0', P(25,43,32,39,40,43,33,50), {line:0}); },
    boot(p,x) { p.fill('#d6e6ed',E(x,59,6.5,4)); p.row('#568bc9',x-4,59,8,1); },
  },
  dongho: {
    hat(p) { p.fill('#24272a', C(12,22,17,15,31,6,36,7,53,20,53,23,41,22,24,22)); p.fill('#d09b54', P(18,19,32,9,34,9,45,19,34,16), {line:0}); p.row('#b04845',15,20,36,2); },
    top(p) { p.fill('#d3a262', P(17,42,26,36,38,36,47,43,45,57,21,57)); p.fill('#6c8050',P(21,43,28,39,39,43,42,51,36,55,27,51),{line:0}); p.fill('#1c2924', P(26,49,29,42,37,43,40,50,34,49,30,52), {line:0}); p.dot('#edca88',34,44,36,45); },
    boot(p,x) { p.fill('#302c30',E(x,59,6,4)); p.row('#b95745',x-4,57,8,1); },
  },
  mirror: {
    hat(p) { p.fill('#8aaec8', C(14,23,16,11,25,4,40,4,49,11,51,23,32,19)); p.fill('#e8f6ff', P(20,17,27,6,36,6,30,17), {line:0}); p.fill('#ffffff', P(35,8,40,8,37,16,33,16), {line:0}); p.row('#eef8ff',16,20,34,2); },
    top(p) { p.fill('#8aaec8', P(17,42,24,36,41,36,48,42,44,57,21,57)); p.fill('#dff2ff', P(22,40,30,38,38,44,34,54,24,52), {line:0}); p.fill('#ffffff', P(26,40,31,40,28,49,24,49), {line:0}); p.row('#5e7d98',22,55,21,2); },
    boot(p,x,j) { p.fill('#b8d8f0', P(x-1,50+j,x+7,50+j,x+7,56+j,x-1,56+j)); shoe(p,x,j,'#8aaec8'); p.row('#ffffff',x+1,57+j,4); },
  },
  clock: {
    hat(p) { p.fill('#7a522a', C(18,20,20,6,26,3,39,3,45,6,47,20,32,18)); p.fill('#5a3a1c', P(10,19,55,19,53,24,12,24)); p.fill('#ffd23f', E(32.5,12,6)); p.fill('#fff6d0', E(32.5,12,3.2), {line:0}); p.row('#241222',32,9,1,3).row('#241222',32,12,3,1); },
    top(p) { p.fill('#9a6434', P(17,42,24,36,41,36,48,42,44,57,21,57)); p.fill('#d8a64a', E(28,46,5)); p.fill('#ffd23f', E(37,48,4)); p.fill('#5a3a1c', E(28,46,2), {line:0}); p.row('#ffd23f',22,38,21,2); },
    boot(p,x,j) { p.fill('#d8a64a', P(x-1,50+j,x+7,50+j,x+7,55+j,x-1,55+j)); shoe(p,x,j,'#7a522a'); p.dot('#ffd23f',x+2,52+j,x+5,52+j); },
  },
});
ART.dye_step = [['#fbf0dc',el(-8,7,22,33),5],['#e55c96',el(-9,10,17,27),0],['#e55c96',el(13,-27,10,11),3],['#fbc878',el(-19,-26,7),3]];
ART.glaze_chip = [['#e4f0f6','M-38 -18L18 -41L42 -8L19 42L-20 29Z',7],[N,'M-31 -8L6 -21L32 -10M-25 18L5 12L26 26',6,'#597fb5'],['#bcd0e6','M-29 -17L13 -35L6 -23L-22 -11Z',0]];
ART.dongho_stamp = [['#d7ad73','M-40 -36H40V36H-40Z',6],['#655545','M-32 -28H33V28H-32Z',3],['#cf9661','M-26 -23H26V22H-26Z',0],['#324531','M-19 12L-11 -10L6 -14L15 -1L23 7L12 7L9 16L-3 8Z',0],['#fae3a1',el(3,-7,4),0]];

const CRAFT_SUIT = ['dye','glaze','dongho'], DYE_TONES = ['#f78db2','#f6bf6b','#82d4b8'];
for (const [i, color] of DYE_TONES.entries()) ART['dye_step' + i] = ART.dye_step.map(([c, ...shape]) => [c === '#e55c96' ? color : c, ...shape]);
const craftGear = () => W.handcraft ||= { paint: [], shards: [], prints: [], burst: [], dist: 0, x: W.p.x, y: W.p.y };
const plateArmor = () => W.suit === 'glaze' ? (4 - (W.handcraft?.shards.length || 0)) * leg(.75, 1.25) : 0;
function goodHandcraft(f) {
  const q = f?.handcraft;
  if (!q) return;
  const list = (L, max, keys, icon) => Array.isArray(L) && L.length <= max &&
    L.every(o => o && keys.every(k => Number.isFinite(o[k])) && (!icon || !!BEAST[o.id]));
  if (![q.x,q.y,q.dist].every(Number.isFinite) ||
      !list(q.paint,12,['x','y','a','age','tone']) ||
      !list(q.shards,4,['x','y','a','age']) ||
      !list(q.prints,7,['x','y','t'],1) ||
      !list(q.burst,7,['x','y','t'],1)) delete f.handcraft;
}

function crackPlate(d) {
  if (W.suit !== 'glaze' || d <= 0 || W.p.hp <= 0) return;
  const q = craftGear(), p = W.p;
  if (q.shards.length >= 4) return;
  const a = rnd(TAU), o = { x: p.x + Math.cos(a) * 72, y: p.y + Math.sin(a) * 72, a, age: 0 };
  keep(o, 18);
  if (W.walls) blockAt(o, 19);
  q.shards.push(o);
  puff(p.x, p.y, '#d6e9f4', 9);
  if (!quiet('glazeCrack', .12)) noise(2800, 800, .14, .19, 1.4);
}

function leavePrint(e, op) {
  if (W.suit !== 'dongho' || op?.print || e.f.boss || e.f.prize || e.f.egg || e.pal) return;
  const q = craftGear();
  if (q.prints.length >= 7) q.prints.shift();
  q.prints.push({ x: e.x, y: e.y, id: BEAST[e.id] ? e.id : 'cuongthi', t: leg(4.5, 6.5) });
}

function stepHandcraft(dt) {
  const s = W.suit;
  if (!CRAFT_SUIT.includes(s)) return;
  const q = craftGear(), p = W.p;
  if (s === 'dye') {
    const dx = p.x - q.x, dy = p.y - q.y, d = hyp(dx,dy), a = Math.atan2(dy,dx);
    q.x = p.x; q.y = p.y;
    if (p.moving && d < 70) q.dist += d;
    for (const o of q.paint) {
      o.age += dt;
      if (!p.moving || o.age < .68 || hyp(p.x-o.x,p.y-o.y) >= 29) continue;
      const b = a + Math.PI / 2, r = leg(93, 122), x = Math.cos(b), y = Math.sin(b);
      const c = DYE_TONES[o.tone];
      for (const e of foesIn(r, o.x, o.y)) {
        const dx = e.x - o.x, dy = e.y - o.y;
        if (Math.abs(dx*y - dy*x) < e.r + 22) hurtFoe(e, leg(24,36)*ultD(), x*240*Math.sign(dx*x+dy*y), y*240*Math.sign(dx*x+dy*y), {c});
      }
      for (const v of [b,b+Math.PI]) W.fx.push({ k:'arc',x:o.x,y:o.y,a:v,h:.46,r,c,t:.22,T:.22 });
      o.age = 99;
    }
    q.paint = q.paint.filter(o => o.age < 5.5);
    if (q.dist >= 72) {
      q.dist %= 72;
      if (q.paint.length >= 12) q.paint.shift();
      q.paint.push({ x:p.x,y:p.y,a,age:0,tone:Math.floor(W.time * 3) % DYE_TONES.length });
    }
  } else if (s === 'glaze') {
    for (let i=q.shards.length-1; i>=0; i--) {
      const o=q.shards[i];
      o.age += dt;
      if (W.walls) blockAt(o, 15);
      if (o.age < .23 || hyp(o.x-p.x,o.y-p.y) > 34) continue;
      q.shards.splice(i,1);
      ring(o.x,o.y,32,'#9fc8f0',.27);
      if (!quiet('glazeMend', .12)) tone(560, 880, .14, 'triangle', .12);
    }
  } else {
    for (const o of q.burst) o.t -= dt;
    q.burst = q.burst.filter(o => o.t > 0);
    for (const o of q.prints) {
      o.t -= dt;
      if (o.t <= 0 || o.t > leg(4.15,6.15)) continue;
      const prey = foesIn(25,o.x,o.y).find(e => !e.pal && !(e.air > 0));
      if (!prey) continue;
      if (q.burst.length >= 7) q.burst.shift();
      q.burst.push({ x:o.x,y:o.y,id:o.id,t:.36 });
      for (const e of foesIn(75,o.x,o.y)) hurtFoe(e,leg(23,34.5)*ultD(),(e.x-o.x)*3,(e.y-o.y)*3,{c:'#e5ba76',print:1});
      o.t = 0;
    }
    q.prints = q.prints.filter(o => o.t > 0);
  }
}

function drawHandcraft(top) {
  const q = W.handcraft, p = W.p;
  if (!q || W.over) return;
  if (!top) {
    for (const o of q.paint) put('dye_step' + (DYE_TONES[o.tone] ? o.tone : 0),26,o.x,o.y,{rot:o.a+Math.PI/2,a:Math.min(.9,(5.5-o.age)*.8)});
    for (const o of q.prints) {
      put('dongho_stamp',63,o.x,o.y,{a:.72,sy:.73});
      put(o.id,37,o.x,o.y-4,{a:.62,sy:.4});
    }
    return;
  }
  for (const o of q.shards) put('glaze_chip',36,o.x,o.y-(calm ? 0 : Math.min(1,o.age*7)*Math.max(0,1-o.age*2)*21),{rot:o.a});
  if (W.suit === 'glaze' && !W.lost) {
    cx.strokeStyle = '#385a81'; cx.lineWidth = 1.7;
    for (let i = 0; i < q.shards.length; i++) {
      const x = p.x + (i - 1.5) * 6, y = p.y + 4 + i % 2 * 4;
      cx.beginPath(); cx.moveTo(x-3,y-3); cx.lineTo(x+1,y); cx.lineTo(x-1,y+4); cx.lineTo(x+2,y+8); cx.stroke();
    }
    for (let i=0; i<4; i++) {
      const x=p.x+(i-1.5)*10, y=p.y+34;
      cx.fillStyle=i<4-q.shards.length?'#c1def7':'#41516c'; cx.fillRect(x-3,y-2,6,4);
    }
  }
  for (const o of q.burst) put(o.id,66,o.x,o.y-14-(calm ? 0 : Math.sin(o.t/.36*Math.PI)*40),{a:Math.min(1,o.t*7)});
}
