/* ---------- gặp nhân vật dân gian giữa các wave: mỗi người cho chọn một món, đa số có được có mất ---------- */
Object.assign(HERO, {
  m_genie(p, o) { // thần đèn
    const K = '#4f9ae0', Q = '#8fc8f8', G = '#ffc94d'; p.dy = o.b; p.fill('#2f6ac0', C(24, 44, 42, 44, 45, 52, 38, 57, 30, 56, 25, 61, 14, 60, 22, 57, 27, 54, 22, 50)); p.dot(Q, 30, 53, 34, 54, 27, 57, 22, 59, 37, 51); p.fill(K, C(18, 38, 32, 35, 47, 38, 46, 46, 40, 51, 25, 51, 19, 46)); p.fill('#d8322a', C(18, 38, 26, 36, 27, 51, 22, 50)); p.fill('#d8322a', C(47, 38, 39, 36, 38, 51, 43, 50));
    p.fill(K, C(16, 41, 24, 40, 44, 45, 43, 50, 24, 49)); p.fill(K, C(49, 41, 41, 40, 22, 45, 24, 50, 42, 49)); p.row(G, 39, 44, 3, 5).row(G, 24, 44, 3, 5); p.fill(K, C(18, 27, 12, 21, 17, 32)); p.fill(K, C(47, 27, 54, 21, 48, 32)); p.fill(K, E(32, 27, 13.5, 12.5), { soft: 1 }); p.fill('#1f2f5a', C(28, 15, 27, 6, 34, 0, 42, 5, 36, 7, 37, 15)); p.fill(G, P(26, 12, 38, 12, 39, 16, 25, 16));
    face(p, o, { brows: 1, brow: '#1f2f5a', eye: '#a06a10', lips: 0, blush: Q }); p.fill('#1f2f5a', C(32, 37, 37, 37, 36, 44, 33, 43)); p.dot('#ffffff', 31, 35, 32, 36, 33, 36, 34, 36, 35, 36, 36, 36, 37, 35); p.dot(G, 14, 27, 14, 28, 15, 29); },
  m_sphinx(p, o) { // nhân sư ra câu đố
    const K = '#e0b878', D = '#b88a4c', B = '#2f6ab0', G = '#ffc94d'; p.fill(K, C(10, 40, 22, 36, 44, 36, 56, 42, 57, 58, 9, 58)); p.fill(D, C(54, 44, 62, 38, 60, 28, 64, 30, 65, 40, 58, 50)); for (const x of [14, 40]) { p.fill(K, C(x, 48, x + 12, 48, x + 14, 60, x - 2, 60)); p.dot(D, x + 2, 59, x + 2, 58, x + 6, 59, x + 6, 58, x + 10, 59, x + 10, 58); }
    p.dy = o.b; p.fill(G, C(16, 24, 18, 12, 32, 5, 46, 12, 48, 24, 53, 44, 41, 46, 40, 34, 24, 34, 23, 46, 11, 44)); for (let i = 0; i < 6; i++) { p.row(B, 13 - (i > 3 ? 1 : 0), 26 + i * 3, 8).row(B, 43, 26 + i * 3, 8); } for (const x of [22, 27, 37, 42]) p.row(B, x, 10 + Math.abs(x - 32) / 2 | 0, 2, 7);
    p.fill(K, E(32, 27, 12, 11.5), { soft: 1 }); face(p, o, { eye: '#2f7a5a', brow: '#7a4a24', brows: 1, blush: '#d08a5a', lips: '#a0522a' }); p.fill(D, C(30, 38, 36, 38, 35, 46, 31, 46)); p.fill(G, C(30, 15, 29, 8, 33, 3, 36, 8, 35, 15)); p.fill('#d8322a', E(32.5, 11, 1.8)); },
  m_carp(p, o) { // cá chép vàng sắp hoá rồng
    const K = '#ffb02e', D = '#f07a1e', W = '#fff0c0'; p.fill('#3f9ac8', C(4, 54, 16, 49, 32, 52, 48, 49, 62, 54, 60, 62, 6, 62)); p.dot('#d8f8ff', 10, 53, 14, 52, 24, 54, 40, 53, 46, 52, 54, 55, 20, 57, 34, 58, 50, 59); p.dy = o.b * 2;
    p.fill(D, C(18, 46, 6, 52, 2, 42, 10, 40, 4, 32, 14, 32, 22, 40)); p.fill(D, C(26, 24, 24, 10, 36, 12, 46, 20, 44, 26)); p.fill(K, C(14, 42, 20, 28, 34, 20, 50, 20, 60, 30, 57, 40, 44, 48, 28, 50)); p.fill(W, C(22, 45, 40, 42, 57, 36, 52, 44, 38, 49, 26, 49), { line: 0 }); for (let j = 0; j < 4; j++) for (let i = 0; i < 5; i++) { const x = 22 + i * 5 + j % 2 * 2, y = 28 + j * 4 + (4 - i); p.dot(D, x, y, x + 1, y + 1, x + 2, y); }
    p.fill(D, C(32, 38, 40, 40, 36, 52, 28, 50)); p.map(48, 25, { k: '#241222', w: '#ffffff' }, ['.kkk.', 'kwkkk', 'kkkkk', 'kkkkk', '.kkk.']); p.dot('#d85a3a', 58, 35, 57, 36, 56, 36, 44, 33, 45, 33); for (let i = 0; i < 9; i++) p.dot(D, 57 + Math.round(Math.sin(i / 2) * 1.5) + (i >> 2), 38 + i).dot(D, 51 + Math.round(Math.sin(i / 2 + 1) * 1.5), 40 + i); p.fill('#ffe08a', C(34, 13, 38, 3, 41, 14), { line: 1 }); },
  m_smith(p, o) { // thợ rèn
    const K = '#e8b088', R = '#c8481e'; legs(p, o, '#4a4460', '#3a2a2a'); p.dy = o.b; p.fill('#5a5470', C(44, 30, 60, 30, 60, 42, 44, 42)); p.fill('#8a84a8', P(44, 30, 60, 30, 60, 33, 44, 33)); p.fill('#8a5a34', P(50, 41, 54, 41, 54, 56, 50, 56)); arm(p, 45, 42, K, K, 5); p.fill('#5a7a9a', C(19, 37, 32, 35, 45, 37, 45, 50, 40, 54, 24, 54, 19, 50)); p.fill('#7a4a2c', C(25, 41, 40, 41, 42, 58, 23, 58)); p.fill('#ffc94d', E(32, 51, 2.4)); p.fill(K, E(50, 46, 4, 3.6));
    p.fill(K, E(18, 29, 3, 3.6)); p.fill(K, E(32, 26, 13.5, 12), { soft: 1 }); p.fill('#3a3448', C(18, 22, 20, 12, 32, 8, 45, 12, 47, 22, 32, 18)); p.row('#c88a3a', 19, 18, 27, 2); for (const x of [25, 36]) { p.fill('#c88a3a', E(x, 17, 4)); p.fill('#9fe0f0', E(x, 17, 2.2), { line: 0 }); } face(p, o, { brows: 1, brow: R, eye: '#3a5a7a', lips: 0 }); p.fill(R, C(20, 30, 27, 34, 34, 32, 41, 34, 46, 29, 45, 42, 38, 50, 32, 46, 26, 50, 20, 42)); p.dot('#ff8a4a', 25, 40, 30, 42, 36, 41, 40, 39, 32, 38); p.dot('#7a1f10', 31, 36, 32, 37, 33, 37, 34, 37, 35, 36); arm(p, 19, 42, K, K, 5); },
  m_lepre(p, o) { // yêu tinh Ireland và hũ vàng
    const K = '#f6c8a0', G = '#3a9a4a', R = '#e8782a'; legs(p, o, '#f0e6d0', '#2a2230'); p.dy = o.b; arm(p, 42, 42, G, K); p.fill(G, C(21, 38, 32, 36, 43, 38, 45, 55, 36, 54, 32, 50, 28, 54, 19, 55)); p.fill('#fff6e0', P(29, 37, 36, 37, 33, 46)); p.fill('#2a2230', P(20, 47, 44, 47, 44, 50, 20, 50)); p.fill('#ffd23f', P(29, 45, 36, 45, 36, 52, 29, 52)); p.row('#2a2230', 31, 47, 3, 3);
    p.fill(R, C(17, 26, 21, 36, 27, 43, 33, 46, 40, 43, 45, 36, 48, 26, 40, 22, 25, 22)); p.fill(K, C(21, 26, 24, 18, 41, 18, 45, 26, 42, 35, 33, 38, 24, 35), { soft: 1 }); face(p, o, { brow: R, eye: '#2f8a3a', lips: 0 }); p.row('#a03a34', 31, 36, 5); p.dot('#ffffff', 32, 36, 34, 36); p.fill(G, C(22, 17, 24, 1, 41, 1, 44, 17)); p.fill('#2a2230', P(22, 13, 44, 13, 44, 17, 22, 17)); p.fill('#ffd23f', P(30, 11, 36, 11, 36, 18, 30, 18)); p.row('#2a2230', 32, 13, 2, 3); p.fill(G, C(12, 18, 32, 15, 54, 18, 52, 22, 32, 19, 14, 22));
    p.fill('#ffd23f', C(3, 46, 8, 41, 16, 40, 21, 46)); p.dot('#fff6b0', 8, 43, 12, 42, 16, 44); p.fill('#3a3448', C(2, 46, 22, 46, 24, 54, 18, 61, 6, 61, 0, 54)); p.row('#6a6288', 4, 48, 3, 5); },
  m_norn(p, o) { // nàng Norn kéo sợi số mệnh
    const K = '#e6d8f0', B = '#4a3a8a', L = '#7a68c8'; p.dy = o.b; p.fill(B, C(20, 40, 32, 34, 45, 40, 52, 60, 13, 60)); p.dot('#ffe9a0', 20, 54, 26, 57, 41, 56, 46, 52, 24, 49, 45, 58); p.fill(L, C(28, 40, 37, 40, 39, 60, 26, 60)); p.fill(B, C(14, 32, 15, 14, 32, 2, 48, 14, 50, 32, 44, 42, 32, 45, 20, 42)); p.fill('#2a1f58', C(19, 30, 21, 17, 32, 11, 43, 17, 46, 30, 40, 39, 24, 39)); p.fill(K, E(33, 28, 11, 10.5), { soft: 1 }); p.fill('#f4f0ff', C(22, 28, 23, 18, 33, 15, 43, 18, 44, 27, 36, 20, 30, 20));
    if (o.blink) face(p, o, { brow: L, lips: '#a05aa8' }); else { for (const x of [28, 37]) { p.fill('#8ff0ff', E(x + 1.5, 29, 2.2), { line: 0 }); p.dot('#ffffff', x + 1, 28, x + 1, 29, x + 2, 29); } p.dot('#a05aa8', 32, 35, 33, 36, 34, 35); } p.fill('#ffe15a', star5(32.5, 9, 4.2)); p.fill(B, C(18, 42, 26, 42, 25, 50, 17, 52)); p.fill(B, C(47, 42, 39, 42, 40, 50, 48, 52)); p.fill(K, E(21, 51, 3)); p.fill(K, E(45, 51, 3));
    for (let i = 0; i <= 24; i++) p.dot('#ffd75e', 21 + i, 51 + Math.round(Math.sin(i / 24 * Math.PI) * 5)); p.fill('#ff8ab0', E(54, 46, 6)); for (let i = 0; i < 4; i++) p.dot('#ffd0e0', 50 + i * 2, 43 + i, 51 + i * 2, 47 + (i >> 1)); },
  m_turtle(p, o) { // Rùa Vàng hồ Gươm cho mượn kiếm
    const K = '#7ac07a', D = '#4a9058', G = '#f0b030'; p.fill('#3f9a9a', C(4, 56, 20, 53, 46, 53, 62, 56, 58, 62, 8, 62)); p.dot('#c8f8f0', 10, 56, 18, 55, 50, 55, 56, 57, 30, 60, 40, 59); p.fill(D, C(12, 48, 20, 46, 20, 57, 10, 57)); p.fill(D, C(34, 48, 44, 48, 46, 57, 34, 57)); p.fill(G, C(6, 46, 10, 30, 26, 20, 42, 28, 47, 46, 26, 51)); for (const [x, y] of [[18, 34], [28, 28], [37, 36], [27, 40], [14, 44], [39, 45]]) p.fill('#d88a1e', C(x - 4, y, x - 2, y - 4, x + 3, y - 4, x + 5, y, x + 2, y + 4, x - 2, y + 4), { line: 0 }); p.row('#fff0a0', 7, 45, 38).row('#a8641a', 8, 47, 38);
    p.dy = o.b; p.fill(K, C(40, 44, 44, 30, 46, 22, 58, 20, 63, 28, 60, 36, 52, 40, 50, 48)); p.fill('#e8f0b0', C(44, 44, 49, 36, 52, 40, 50, 48), { line: 0 }); if (o.blink) p.row(HAIR, 51, 28, 5); else p.map(51, 25, { k: '#241222', w: '#ffffff' }, ['kkkk', 'kwkk', 'kkkk', 'kkkk']); p.dot('#2f6a40', 58, 33, 59, 33, 60, 32, 61, 31); p.dot('#2f6a40', 50, 22, 51, 21, 52, 21); p.fill('#ffffff', C(52, 36, 60, 34, 58, 41, 55, 46, 53, 41));
    p.fill('#dff0ff', P(28, 6, 62, 38, 60, 41, 26, 9)); p.fill('#dff0ff', P(28, 6, 23, 2, 26, 9)); for (let i = 0; i < 30; i++) p.dot('#8fb8d8', 28 + i, 9 + i); p.fill('#d8322a', P(56, 40, 62, 34, 65, 37, 59, 43)); },
  m_tao(p, o) { // ông Táo ghi sổ: mũ cánh chuồn, áo đỏ, cuộn sớ
    const K = '#f0b88a', R = '#c8281e', Y = '#ffc94d', H = '#2a1f38'; p.fill('#2a1f38', E(26, 60, 4, 2.2)); p.fill('#2a1f38', E(39, 60, 4, 2.2)); p.dy = o.b; p.fill(R, C(21, 38, 32, 36, 44, 38, 49, 58, 15, 58)); p.row(Y, 16, 55, 33).row('#8a1812', 16, 57, 33); p.fill('#2f7a5a', P(20, 46, 45, 46, 45, 50, 20, 50)); p.fill(Y, P(27, 38, 38, 38, 38, 45, 27, 45)); p.dot(R, 30, 40, 32, 41, 35, 40, 31, 43, 34, 43);
    p.fill(H, C(17, 13, 4, 10, 3, 15, 17, 18)); p.fill(H, C(48, 13, 61, 10, 62, 15, 48, 18)); p.fill(K, E(18, 29, 3, 3.6)); p.fill(K, E(32, 27, 13.5, 12), { soft: 1 }); p.fill(H, C(17, 21, 19, 9, 27, 7, 29, 1, 37, 1, 39, 7, 46, 9, 48, 21, 32, 17)); p.row(Y, 19, 18, 28, 2); p.fill(R, E(33, 12, 3)); face(p, o, { brows: 1, brow: H, eye: '#5a3a1a', lips: 0 }); p.fill(H, C(24, 35, 33, 33, 42, 35, 45, 40, 40, 39, 33, 37, 26, 39, 21, 40)); p.fill(H, C(30, 39, 36, 39, 33, 48));
    p.fill('#fff6dc', P(44, 38, 60, 36, 62, 56, 46, 58)); p.fill('#d8a050', P(42, 35, 61, 33, 61, 37, 43, 39)); p.fill('#d8a050', P(45, 56, 64, 54, 64, 58, 46, 60)); for (let i = 0; i < 5; i++) p.row('#6a5a4a', 48, 41 + i * 3, 10 - i % 3 * 2); p.fill(K, E(46, 47, 3)); arm(p, 20, 43, R, K); },
  m_tooth(p, o) { // cô tiên răng bản công ty: vest hồng, cánh, cầm răng to
    const K = '#f8d0b0', S = '#e8609a', W2 = '#dff4ff', f = o.b; for (const m of [-1, 1]) { p.fill(W2, C(32 + m * 6, 40, 32 + m * 22, 20 + f, 32 + m * 31, 24 + f, 32 + m * 27, 40)); p.fill(W2, C(32 + m * 6, 42, 32 + m * 24, 43 - f, 32 + m * 23, 54 - f, 32 + m * 10, 52)); } legs(p, o, '#4a3a6a', '#2a2040'); p.dy = o.b; arm(p, 43, 42, S, K); p.fill(S, C(21, 38, 32, 36, 43, 38, 45, 55, 19, 55)); p.fill('#ffffff', P(28, 37, 37, 37, 33, 48)); p.fill('#7a5ae0', P(32, 40, 34, 40, 35, 49, 33, 51, 31, 49)); p.dot('#a83a6a', 33, 53, 33, 51);
    p.fill('#ffd75e', C(16, 24, 22, 14, 21, 34, 17, 42, 13, 36)); p.fill('#ffd75e', C(48, 24, 43, 14, 44, 34, 48, 42, 52, 36)); p.fill(K, E(32, 27, 13.5, 12), { soft: 1 }); p.fill('#ffd75e', C(18, 25, 21, 13, 32, 9, 45, 13, 47, 25, 40, 18, 30, 21, 24, 18)); face(p, o, { eye: '#4a7ae0', brow: '#c8923a', lips: '#d8447a' }); p.fill('#fff2a0', P(24, 11, 26, 4, 30, 9, 33, 2, 36, 9, 40, 4, 42, 11));
    p.fill('#ffffff', C(3, 38, 8, 35, 11, 37, 14, 35, 19, 38, 18, 46, 16, 55, 13, 48, 9, 48, 6, 55, 4, 46)); p.dot('#c8d8f0', 16, 40, 16, 42, 15, 44, 7, 38, 8, 37); arm(p, 21, 43, S, K); },
  m_yeti(p, o) { // người tuyết pha cà phê
    const W2 = '#eef6ff', B = '#a8c8e8', G = '#3f7a5a'; p.fill(W2, E(24, 59, 6, 3)); p.fill(W2, E(41, 59, 6, 3)); p.dy = o.b; p.fill(W2, C(12, 40, 20, 28, 45, 28, 54, 40, 53, 56, 43, 58, 22, 58, 11, 56), { soft: 1 }); for (const [x, y] of [[13, 48], [15, 53], [50, 47], [49, 53]]) p.dot(B, x, y, x + 1, y + 1, x, y + 2); p.fill(G, C(22, 42, 43, 42, 45, 57, 20, 57)); p.row('#2a5a40', 28, 50, 10, 5); p.fill('#fff6dc', E(33, 46, 2.6)); p.row(G, 24, 38, 2, 5).row(G, 40, 38, 2, 5);
    p.fill(W2, C(14, 24, 18, 10, 28, 4, 38, 4, 48, 10, 51, 24, 46, 37, 33, 42, 19, 37), { soft: 1 }); for (const [x, y] of [[21, 9], [30, 3], [40, 5]]) p.fill(W2, P(x, y + 4, x + 2, y - 4, x + 6, y + 3)); p.fill('#8fb8e0', C(22, 22, 32, 18, 44, 22, 44, 34, 33, 38, 22, 34), { line: 0 }); face(p, o, { brows: 1, brow: '#5a80b0', eye: '#2a4a7a', lips: 0, blush: '#a8d0f0' }); p.dot('#24406a', 30, 35, 31, 36, 32, 36, 33, 36, 34, 36, 35, 36, 36, 35); p.dot('#ffffff', 31, 37, 35, 37); p.fill('#d8a878', C(13, 22, 9, 10, 15, 14, 18, 18)); p.fill('#d8a878', C(51, 22, 56, 10, 50, 14, 47, 18));
    p.fill('#c8703a', P(1, 38, 14, 38, 12, 54, 3, 54)); p.fill('#fff6dc', P(1, 42, 14, 42, 13, 48, 2, 48)); p.fill('#ffffff', C(0, 38, 3, 33, 8, 31, 13, 33, 15, 38)); p.dot('#6a3a1a', 7, 45, 8, 44, 7, 46); p.fill(W2, E(15, 47, 4.4, 4)); },
  m_dealer(p, o) { // quỷ ngã tư mời ký hợp đồng
    const K = '#e0503a', B = '#2f2a48'; p.fill('#a8281e', C(44, 52, 56, 56, 60, 44, 57, 38, 62, 34, 64, 40, 62, 56, 54, 61, 44, 57)); legs(p, o, B, '#1a1428'); p.dy = o.b; arm(p, 43, 42, B, K); p.fill(B, C(21, 38, 32, 36, 43, 38, 44, 55, 34, 53, 32, 50, 30, 53, 20, 55)); p.fill('#fff6f0', P(27, 37, 37, 37, 32, 50)); p.fill('#ffc94d', C(26, 38, 32, 41, 38, 38, 38, 44, 32, 42, 26, 44)); p.dot('#ffc94d', 32, 46, 32, 49);
    p.fill('#fff0d0', C(19, 15, 12, 10, 13, 0, 18, 6, 25, 12)); p.fill('#fff0d0', C(45, 15, 52, 10, 51, 0, 46, 6, 39, 12)); p.fill(K, C(18, 26, 9, 21, 15, 31)); p.fill(K, C(47, 26, 56, 21, 50, 31)); p.fill(K, E(32, 27, 13.5, 12.5), { soft: 1 }); p.fill('#2a1428', C(18, 24, 20, 13, 32, 9, 45, 13, 47, 24, 40, 18, 33, 23, 26, 18)); face(p, o, { brows: 1, brow: '#2a1428', eye: '#ffd23f', lips: 0, blush: '#ff8a6a' }); p.dot('#3a0f14', 29, 35, 30, 36, 31, 36, 32, 36, 33, 36, 34, 36, 35, 36, 36, 36, 37, 35, 38, 34); p.dot('#ffffff', 32, 37, 35, 37); p.fill('#2a1428', C(31, 39, 35, 39, 33, 45));
    p.fill('#fff6dc', P(3, 34, 17, 31, 19, 50, 5, 53)); for (let i = 0; i < 4; i++) p.row('#a8987a', 6, 38 + i * 3, 9 - i % 2 * 2); p.row('#d8322a', 9, 49, 6); arm(p, 21, 43, B, K); },
});
function star5(x, y, r) { const q = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, k = i % 2 ? r * .45 : r; q.push(x + Math.cos(a) * k, y + Math.sin(a) * k); } return P(...q); }

// Câu đố: đáp án đầu tiên là đúng, lúc hiện thì xáo lại
const RIDDLES = [
  ['What has hands but cannot clap?', 'A clock', 'A zombie', 'A tree'], ['What gets wetter the more it dries?', 'A towel', 'The sea', 'A fish'], ['What has teeth but never bites?', 'A comb', 'A dragon', 'Hot soup'],
  ['What can you break without touching it?', 'A promise', 'An egg', 'A drum'], ['What goes up but never comes down?', 'Your age', 'A kite', 'The moon'], ['What has keys but opens no door?', 'A piano', 'A jailer', 'A map'],
  ['The more you take, the more you leave behind.', 'Footsteps', 'Gems', 'Soup'], ['What has a neck but no head?', 'A bottle', 'A ghost', 'A giraffe'], ['I follow you all day and leave at night.', 'Your shadow', 'A zombie', 'Your boss'], ['Full of holes, yet it holds water.', 'A sponge', 'A net', 'A boat'],
];
const BOONS = new Set(['hp', 'dmg', 'as', 'armor', 'spd', 'crit', 'cash', 'range', 'regen']);
const boon = (r, o) => { r.boon ||= {}; for (const k in o) r.boon[k] = Math.round(((r.boon[k] || 0) + o[k]) * 1000) / 1000; syncHp(r); };
const loot = r => Math.round((12 + 6 * r.wave) * 1.1 ** deep(r.wave)), hurtRun = (r, q) => { const a = r.hp; r.hp = Math.max(1, r.hp - Math.round(r.max * q)); return a - r.hp; };
const lowGun = r => [...r.weapons].filter(w => w.lv < 4 && !isMythWeapon(w)).sort((a, b) => a.lv - b.lv)[0];
const freeItem = r => { const id = pick(Object.keys(ITEMS).filter(k => common(k) && (r.items[k] || 0) < (ITEMS[k].max || 99))); r.items[id] = (r.items[id] || 0) + 1; syncHp(r); return id; };
// ic: hình, b: tên, s: được gì mất gì, ok: chọn được không, go: làm và trả về câu kết quả
const MEETS = {
  genie: { name: 'Overtime Genie', say: 'One wish. Read the fine print.', o: r => { const g = Math.round(loot(r) * 1.6); return [
    { ic: 'ngoc', b: 'Riches', s: `+${g} gems, −6 max HP`, go: () => { r.cash += g; boon(r, { hp: -6 }); return 'Granted. Taxes included.'; } },
    { ic: 'i_dmg', b: 'Power', s: '+15% damage, −1 armor', go: () => { boon(r, { dmg: .15, armor: -1 }); return 'Granted. Mind the draft.'; } },
    { ic: 'hia', b: 'Speed', s: '+12% move speed, −8% range', go: () => { boon(r, { spd: .12, range: -.08 }); return 'Granted. No refunds.'; } }]; } },
  sphinx: { name: 'Riddle Sphinx', say: r => RIDDLES[r.meet.q][0], tip: 'Right: a free item. Wrong: −20% HP', o: r => r.meet.ord.map(i => ({ b: RIDDLES[r.meet.q][i], s: '', go: () => { if (i !== 1) return `Wrong! −${hurtRun(r, .2)} HP`; const id = freeItem(r); tally('riddle'); return { t: `Correct! ${ITEMS[id].name}`, ic: id }; } })) },
  carp: { name: 'Wishful Carp', say: 'Let me go and I will remember you.', o: r => [
    { ic: 'cobonla', b: 'Let it go', s: '+6% crit chance, +10% gems', go: () => { boon(r, { crit: .06, cash: .1 }); return 'It winks and swims off.'; } },
    { ic: 'pho', b: 'Make soup', s: 'Full HP and +6 max HP', go: () => { boon(r, { hp: 6 }); mend(r, 1); r.healed = 1; return 'Delicious. A bit judgmental.'; } }] },
  smith: { name: 'Hammer Time', say: 'You break it, I bill it.', o: r => { const w = lowGun(r), c = Math.round(loot(r) * .6), up = w && w.lv < 3; return [
    { ic: w ? gunPic(w) : 'bua', b: 'Sharpen', s: up ? `${gunName(w)} to level ${w.lv + 1}, −${c} gems` : 'Nothing left to sharpen', ok: !!up && r.cash >= c, go: () => { r.cash -= c; w.lv++; S.up(); return { t: `${gunName(w)}, level ${w.lv}!`, ic: gunPic(w) }; } },
    { ic: 'i_fuse', b: 'Mystery forge', s: w ? `${gunName(w)} becomes a random weapon, 1 level higher` : 'Needs a weapon below level 4', ok: !!w, go: () => { const id = pick(BASE_GUNS.filter(k => k !== w.id)); w.id = id; w.lv++; S.up(); return { t: `${WEAPONS[id].name}, level ${w.lv}!`, ic: id }; } },
    { ic: 'i_as', b: 'Just watch', s: '+6% attack speed', go: () => { boon(r, { as: .06 }); return 'You learned something. Sort of.'; } }]; } },
  lepre: { name: 'Lepre-Con', say: 'Heads I win, tails you lose. Kidding. Maybe.', o: r => { const g = Math.round(loot(r) * .7), bet = Math.min(Math.floor(r.cash), Math.round(loot(r) * 1.5)); return [
    { ic: 'ngoc', b: 'Take the tip', s: `+${g} gems`, go: () => { r.cash += g; return 'Smart. Boring, but smart.'; } },
    { ic: 'coin', b: 'Flip a coin', s: `50%: win ${bet} gems, or lose them`, ok: bet > 0, go: () => Math.random() < .5 ? (r.cash += bet, S.coin(), `Heads! +${bet} gems`) : (r.cash -= bet, `Tails! −${bet} gems`) },
    { ic: 'i_skull', b: 'Grab the pot', s: `35%: +${g * 4} gems, or −25% HP`, go: () => Math.random() < .35 ? (r.cash += g * 4, S.coin(), `Got it! +${g * 4} gems. Run!`) : `He bites! −${hurtRun(r, .25)} HP` }]; } },
  norn: { name: 'Norn of Your Business', say: 'Your next wave is up to you.', tip: 'Choose how the next wave goes', o: r => ['toads', 'feast', 'wisps'].map(k => ({ ic: OMENS[k].ic, b: OMENS[k].name, s: OMENS[k].s, go: () => { (r.omens ||= {})[r.wave] = k; return { t: 'So it is woven.', ic: OMENS[k].ic }; } })) },
  turtle: { name: 'Turtle Lender', say: 'Return it when you are done. Nobody does.', o: r => { const lv = r.wave > LAST ? 3 : 2; return [
    { ic: 'katana', b: 'The sword', s: r.weapons.length < maxGuns(r) ? `A level ${lv} Katana` : 'Your hands are full', ok: r.weapons.length < maxGuns(r), go: () => { r.weapons.push({ id: 'katana', lv }); return { t: 'It hums. Is that normal?', ic: 'katana' }; } },
    { ic: 'i_armor', b: 'The shell', s: '+3 armor, −5% move speed', go: () => { boon(r, { armor: 3, spd: -.05 }); return 'Heavy, but homey.'; } },
    { ic: 'i_regen', b: 'A slow nap', s: '+0.3 HP per second', go: () => { boon(r, { regen: .3 }); return 'You wake up wiser and damp.'; } }]; } },
  tao: { name: 'Kitchen Auditor', say: 'Heaven wants a report. How do we word this?', o: r => { const c = Math.round(loot(r) * 1.3); return [
    { ic: 'banhquy', b: 'Sugar-coat it', s: `−${c} gems, 2 random items`, ok: r.cash >= c, go: () => { r.cash -= c; const a = freeItem(r), b = freeItem(r); return { t: `${ITEMS[a].name} and ${ITEMS[b].name}`, ic: a }; } },
    { ic: 'i_regen', b: 'Give him honey', s: '+40% HP', ok: canHeal(r), go: () => { mend(r, .4); r.healed = 1; return 'His lips are sealed. Literally.'; } },
    { ic: 'coin', b: 'Come clean', s: '+18% gems from now on', go: () => { boon(r, { cash: .18 }); return 'Heaven loves an honest hero.'; } }]; } },
  tooth: { name: 'Tooth Fairy, LLC', say: 'We are expanding our business.', o: r => { const g = Math.round(loot(r) * 1.9), has = Object.keys(r.items).filter(k => r.items[k] > 0 && k !== 'bupbe').sort()[0]; return [
    { ic: 'ngoc', b: 'Sell a tooth', s: `+${g} gems, −9 max HP`, ok: r.max > 25, go: () => { r.cash += g; boon(r, { hp: -9 }); return 'You smile a little less.'; } },
    { ic: has || 'i_dice', b: 'Trade in', s: has ? `${ITEMS[has].name} for 2 random items` : 'You have no item to trade', ok: !!has, go: () => { if (--r.items[has] <= 0) delete r.items[has]; syncHp(r); const a = freeItem(r), b = freeItem(r); return { t: `${ITEMS[a].name} and ${ITEMS[b].name}`, ic: a }; } },
    { ic: 'i_regen', b: 'Floss', s: '+0.2 HP per second', go: () => { boon(r, { regen: .2 }); return 'She is genuinely proud of you.'; } }]; } },
  yeti: { name: 'Abominable Barista', say: 'Name for the cup? I will spell it wrong.', o: r => [
    { ic: 'cafe', b: 'Triple espresso', s: '+18% attack speed, −8 max HP', ok: r.max > 25, go: () => { boon(r, { as: .18, hp: -8 }); return 'You can hear colors.'; } },
    { ic: 'timmau', b: 'Hot cocoa', s: '+50% HP, +5 max HP', go: () => { boon(r, { hp: 5 }); mend(r, .5); r.healed = 1; return 'Extra marshmallows. No charge.'; } },
    { ic: 'p_ice', b: 'Just ice', s: '+2 armor', go: () => { boon(r, { armor: 2 }); return 'He nods with respect.'; } }] },
  sand: { name: 'Sandman, Interrupted', say: 'I have not slept in four hundred years.', o: r => { const L = r.relics ? Object.keys(RELICS).filter(k => !r.relics.includes(k)) : [], ok = L.length > 0 && r.relics.length < 6; return [
    { ic: 'r_star', b: 'Dream big', s: 'A random relic, but a Blood Moon next wave', ok, go: () => { const k = pick(L); r.relics.push(k); flag('relics', k); (r.omens ||= {})[r.wave] = 'moon'; syncHp(r); S.up(); return { t: `${RELICS[k].name}. Sleep well.`, ic: k }; } },
    { ic: 'i_regen', b: 'Take a nap', s: '+60% HP', ok: canHeal(r), go: () => { mend(r, .6); r.healed = 1; return 'You snore. He takes notes.'; } },
    { ic: 'hia', b: 'Stay awake', s: '+8% move speed, +5% attack speed', go: () => { boon(r, { spd: .08, as: .05 }); return 'He looks jealous, not angry.'; } }]; } },
  dealer: { name: 'Crossroads Dealer', say: 'Sign here, here and here.', o: r => [
    { ic: 'i_dmg', b: 'Sell some blood', s: '+25% damage, −14 max HP', ok: r.max > 30, go: () => { boon(r, { dmg: .25, hp: -14 }); return 'Pleasure doing business.'; } },
    { ic: 'i_as', b: 'Sell your shadow', s: '+20% attack speed, −2 armor', go: () => { boon(r, { as: .2, armor: -2 }); return 'You feel lighter. And watched.'; } },
    { ic: 'i_check', b: 'Say no', s: '+5% crit chance', go: () => { boon(r, { crit: .05 }); return 'He respects that. Suspicious.'; } }] },
};
const shuffled = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(q => q[1]);
const drawMeets = () => { const L = shuffled(Object.keys(MEETS)); return { 3: L[0], 6: L[1] }; };
const goodMeet = m => m && MEETS[m.id] && (m.id !== 'sphinx' || RIDDLES[m.q] && Array.isArray(m.ord) && [...m.ord].sort().join() === '1,2,3') && (m.id !== 'plus' || goodHires(m)) && (m.id !== 'rich' || !!TRADES[m.k]);
// Xong phần chọn kỹ năng thì tới đây: có người đợi thì gặp, không thì vào shop
function moveOn() {
  const r = G.run, id = r.meets?.[r.wave]; if (r.vil) return go(); if (igorDue(r)) return openIgor(r); if (r.ceo) return openCeo(); if (relicDue(r)) { rollRelics(r); return openRelic(); } if (richDue(r)) return openRich(r); if (!MEETS[id]) return hireDue(r) ? openHire(r) : toShop();
  delete r.meets[r.wave]; r.meet = { id, q: Math.floor(Math.random() * RIDDLES.length), ord: shuffled([1, 2, 3]) }; r.pick = 'meet'; openMeet();
}
function openMeet(done) {
  const r = G.run, m = MEETS[r.meet.id], say = typeof m.say === 'function' ? m.say(r) : m.say, res = done && (done.t ? done : { t: done }); G.phase = 'talent'; $('toast').classList.remove('on'); syncHp(r);
  $('talent').innerHTML = `${homeBtn()}<div class="tal-wrap meet"><div class="who">${img('m_' + r.meet.id, 200)}<div class="bub"><h2>${m.name}</h2><p role="status">${res ? res.t : say}</p></div></div>${lifeHTML(`<span class="purse">${ic('ngoc', 'Gems')}${Math.floor(r.cash)}</span>`)}${res ? `${res.ic ? `<div class="got">${img(res.ic, 130)}</div>` : ''}<button class="gold" data-act="on">${PLAY}Continue</button>`
    : `${m.tip ? `<p class="tip">${m.tip}</p>` : ''}<div class="tals ${r.meet.id}${r.meet.id === 'igor' ? ' plus' : ''}">${m.o(r).map((o, i) => `<button data-meet="${i}" class="${o.ic ? '' : 'word'}" ${o.ok === false ? 'disabled' : ''}>${o.ic ? img(o.ic, 130) : ''}<b>${o.b}</b>${o.s ? `<span>${o.s}</span>` : ''}<kbd>${i + 1}</kbd></button>`).join('')}</div>${m.pass ? '' : `<div class="passes">${SKIP}</div>`}`}</div>`;
  show('talent'); $('talent').scrollTop = 0; if (res) $('talent').querySelector('[data-act=on]').focus({ preventScroll: true }); keepSave();
}
function takeMeet(i) { const r = G.run; if (r.pick !== 'meet') return; const o = MEETS[r.meet.id].o(r)[i]; if (!o || o.ok === false) return; S.buy(); const t = o.go(); r.pick = 0; flag('met', r.meet.id); saveMeta(); checkAch(); if (r.meet.id === 'igor') moveOn(); else openMeet(t); } // Igor làm nhanh, khâu xong là đi tiếp

// Bảo vật: hạ xong một wave tinh anh thì chọn 1 trong 3. Mỗi món đổi hẳn một luật chơi, giữ tới hết ván.
const RELICS = {
  r_star: { name: 'Fallen Star', s: 'A meteor hits the biggest crowd every 7 seconds' },
  r_snow: { name: 'Snow Queen’s Heart', s: 'Chills and slows enemies near you' },
  r_echo: { name: 'Echo Shell', s: 'Attacks have a 22% chance to repeat at once' },
  r_pop: { name: 'Pop Rocks', s: 'Kills have a 22% chance to explode' },
  r_drum: { name: 'War Drum', s: 'Ultimate charges 70% faster' },
  r_wool: { name: 'Golden Fleece', s: 'All healing in a fight is doubled' },
  r_hoard: { name: 'Dragon’s Hoard', s: 'Every gem you pick up zaps an enemy' },
  r_glass: { name: 'Broken Hourglass', s: 'Enemy shots fly 45% slower' },
  r_thorn: { name: 'Uneasy Crown', s: '+50% damage, but −30% max HP', st: { dmg: .5 } },
  r_goose: { name: 'Golden Goose', s: '+45 gems after every wave' },
  r_dice: { name: 'Loki’s Dice', s: '+12% crit chance, crits hit much harder', st: { crit: .12, critD: .8 } },
  r_clock: { name: 'Cuckoo Clock', s: 'Every 11 seconds, all enemies freeze for 1.6 seconds' },
  r_nana: { name: 'Golden Banana', s: 'You drop peels as you walk. Enemies slip on them' },
  r_aegis: { name: 'Aegis', s: 'No hit can take more than 12% of your HP' },
};
Object.assign(ART, {
  r_star: [['#e8562e', 'M44 -46L-4 -26L-34 6Q-40 40 -6 38L28 6Z', 7], ['#ffb03a', 'M34 -36L0 -14L-22 10L-6 26L22 0Z', 0], ['#6a5a78', el(-14, 18, 24), 6], ['#8f7fa0', el(-20, 10, 8), 0], ['#4a3c58', el(-6, 26, 6), 0], ['#4a3c58', el(-24, 26, 4), 0]],
  r_snow: [['#8fdcff', 'M0 42L-40 2Q-46 -34 -20 -36Q-4 -36 0 -20Q4 -36 20 -36Q46 -34 40 2Z', 7], ['#e8fbff', 'M-28 -24Q-38 -16 -32 0L-22 -4Q-26 -18 -18 -26Z', 0], ['#ffffff', 'M-3 -14H3V22H-3ZM-17 1H17V7H-17ZM-12 -11L-8 -15L13 15L9 19ZM12 -11L8 -15L-13 15L-9 19Z', 0]],
  r_echo: [['#ffb8a0', 'M0 40L-42 -8Q-40 -38 0 -40Q40 -38 42 -8Z', 7], ['#fff0e0', 'M0 34L-28 -14L-22 -28L0 -2ZM0 34L28 -14L22 -28L0 -2ZM-6 -34H6L0 28Z', 0], ['#e87a6a', 'M-14 34H14V44H-14Z', 5]],
  r_pop: [['#4a4460', el(-6, 8, 32), 7], ['#8a84a8', el(-16, -4, 8), 0], ['#c8884a', 'M14 -16L24 -34L32 -30L22 -10Z', 5], ['#ffd23f', star(6, 17, 7, 32, -34), 4], ['#ff5a3c', el(32, -34, 5), 0]],
  r_drum: [['#c8482e', 'M-38 -14V24Q0 46 38 24V-14Z', 7], ['#ffd23f', 'M-38 -8L-20 30L-14 32L-30 -4ZM38 -8L20 30L14 32L30 -4ZM-3 2H3V38H-3Z', 0], ['#fff0d0', el(0, -14, 38, 16), 6], ['#e0c8a0', el(0, -12, 20, 7), 0], ['#8a5a34', 'M-34 -46L-4 -20L-8 -14L-38 -40Z', 5]],
  r_wool: [['#ffd75e', 'M-20 -34Q-6 -46 6 -36Q24 -42 30 -26Q46 -18 38 0Q46 18 28 26Q18 42 0 34Q-18 42 -26 26Q-46 18 -38 0Q-46 -20 -20 -34Z', 7], ['#fff3b8', 'M-18 -22Q-8 -32 0 -20Q10 -30 18 -18L12 -12Q4 -20 0 -10Q-8 -20 -14 -12ZM-22 4Q-12 -6 -4 6Q6 -4 16 8L10 14Q4 6 -2 16Q-10 6 -18 12Z', 0]],
  r_hoard: [['#ffc94d', 'M-46 34Q-30 0 0 -2Q30 0 46 34Z', 7], ['#fff2b0', 'M-30 24Q-18 8 -4 8L-6 14Q-18 16 -24 28Z', 0], ['#3ad0a0', 'M0 -44L18 -24L0 2L-18 -24Z', 6], ['#c8fff0', 'M0 -38L-12 -24L0 -20Z', 0], ['#e0402e', el(22, 16, 8), 4], ['#5fa8ff', el(-20, 22, 7), 4]],
  r_glass: [['#d8f4ff', 'M-26 -34H26Q26 -10 6 0Q26 10 26 34H-26Q-26 10 -6 0Q-26 -10 -26 -34Z', 6], ['#ffc94d', 'M-18 -14H18Q12 -6 0 0Q-12 -6 -18 -14ZM-20 32Q-14 14 0 14Q14 14 20 32Z', 0], ['#a8683a', rr(-34, -46, 68, 13, 4), 5], ['#a8683a', rr(-34, 33, 68, 13, 4), 5], [INK, 'M20 -30L8 -16L16 -10L6 4L10 5L22 -10L14 -16L24 -28Z', 0]],
  r_thorn: [['#c89a2a', 'M-42 34L-46 -16L-22 6L0 -38L22 6L46 -16L42 34Z', 7], ['#ffe08a', 'M-34 8L-36 -4L-24 10Z', 0], ['#7a2ea0', el(0, 14, 9), 4], ['#6a4a10', 'M-42 24H42V34H-42Z', 0]],
  r_goose: [['#fff8ec', 'M-38 14Q-40 -8 -14 -6L2 -4Q8 -14 4 -28Q6 -44 22 -42Q36 -38 32 -22Q36 14 14 28Q-22 40 -38 14Z', 7], ['#f0902e', 'M32 -34L48 -28L32 -22Z', 5], [INK, el(22, -31, 4), 0], ['#ffd23f', el(-12, 32, 17, 13), 5], ['#fff2b0', el(-17, 27, 5, 4), 0]],
  r_dice: [['#fff6e4', 'M-40 -18L-6 -36L10 6L-24 26Z', 6], ['#5fc06a', 'M2 -2L38 -8L44 28L8 36Z', 6], [INK, el(-22, -8, 5), 0], [INK, el(-8, 0, 5), 0], [INK, el(-14, -20, 5), 0], ['#ffffff', el(16, 6, 4), 0], ['#ffffff', el(31, 6, 4), 0], ['#ffffff', el(18, 22, 4), 0], ['#ffffff', el(34, 20, 4), 0]],
  r_clock: [['#a8683a', 'M0 -46L44 -14H34V34H-34V-14H-44Z', 7], ['#7a4422', 'M0 -46L44 -14H30L0 -34L-30 -14H-44Z', 0], ['#fff3da', el(0, 10, 19), 5], [N, 'M0 10V-2M0 10L9 14', 5, INK], ['#4a2a18', el(0, -18, 8), 0], ['#ffd23f', 'M-6 -22Q2 -28 8 -20L18 -17L8 -13Q0 -10 -6 -16Z', 3], ['#ffc94d', 'M-20 34H-12V46H-20ZM12 34H20V42H12Z', 3]],
  r_nana: [['#ffd23f', 'M-34 -36L-24 -40Q-20 -4 8 14Q26 24 44 18L42 28Q18 46 -12 30Q-42 8 -34 -36Z', 7], ['#fff2a8', 'M-26 -28Q-20 2 6 19Q22 27 36 24Q10 26 -8 13Q-26 -2 -26 -28Z', 0], ['#7a5220', 'M-36 -46H-24L-23 -34L-35 -32Z', 4], ['#ffffff', 'M22 -34L26 -24L36 -20L26 -16L22 -6L18 -16L8 -20L18 -24Z', 3]],
  peel: [['#ffd23f', 'M-6 -36L6 -36Q8 -14 20 0Q40 8 46 26Q26 26 12 12L8 34L-2 38L-10 12Q-26 28 -46 26Q-38 6 -20 -2Q-8 -14 -6 -36Z', 7], ['#fff6c8', 'M-2 -20Q2 -4 12 8Q-2 0 -14 8Q-4 -4 -2 -20Z', 0], ['#7a5220', 'M-7 -44H7V-34H-7Z', 4]],
  r_aegis: [['#c88a3a', el(0, 0, 44), 7], ['#ffd98a', el(0, 0, 33), 5], ['#8fce86', el(0, 2, 18), 5], ['#5fae5a', 'M-18 -4Q-28 -16 -16 -20Q-10 -28 0 -22Q10 -28 16 -20Q28 -16 18 -4Q0 -16 -18 -4Z', 4], [INK, el(-6, 2, 3), 0], [INK, el(6, 2, 3), 0]],
});
const hasRelic = (id, r = G.run) => !!r.relics?.includes(id);
const relicAt = r => r.rush ? (r.rush.n === 2 || r.rush.n === 4 ? 'b' + r.rush.n : '') : r.wave && isElite(r.wave - 1) ? 'w' + r.wave : '';
function relicDue(r) { const k = relicAt(r); return r.relics && k && r.relK !== k && r.relics.length < 6 ? k : ''; }
function rollRelics(r) { r.relK = relicDue(r); winTape(r); r.relc = shuffled(Object.keys(RELICS).filter(k => !r.relics.includes(k))).slice(0, 3); r.pick = 'relic'; }
const goodRelics = r => r.pick !== 'relic' || Array.isArray(r.relc) && r.relc.length && r.relc.every(k => RELICS[k]);
function openRelic() {
  const r = G.run; G.phase = 'talent'; $('toast').classList.remove('on'); syncHp(r);
  $('talent').innerHTML = `${homeBtn()}<div class="tal-wrap relic"><h2>Pick a relic</h2>${tapeOk(r) ? `<p class="wonit">${ic('i_tape')}+1 Duct Tape</p>` : ''}${lifeHTML('')}<div class="tals">${r.relc.map((k, i) => `<button data-relic="${k}">${img(k, 130)}<b>${RELICS[k].name}</b><span>${RELICS[k].s}</span><kbd>${i + 1}</kbd></button>`).join('')}</div><div class="passes">${SKIP}</div></div>`;
  show('talent'); $('talent').scrollTop = 0; keepSave(); if (!G.manual) S.up();
}
function takeRelic(k) { const r = G.run; if (r.pick !== 'relic' || !r.relc.includes(k)) return; r.relics.push(k); delete r.relc; r.pick = 0; syncHp(r); flag('relics', k); saveMeta(); checkAch(); S.buy(); moveOn(); }
const relicTiles = r => (r.relics || []).map(k => `<button class="it rel" data-k="q${k}" data-info="q:${k}" aria-label="${RELICS[k].name}">${img(k, 100)}</button>`).join('');
// Việc phải làm từng nhịp: sao rơi, hơi lạnh
function stepRelics(dt) {
  if (!G.run.relics?.length || W.over) return; const p = W.p; stepSocks(dt); stepTroupe(dt);
  if (hasRelic('r_star') && (W.starfall = (W.starfall ?? 3) - dt) <= 0) {
    let b = null, n = 0; for (const e of foesIn(520)) { const q = foesIn(110, e.x, e.y).length + (e.f.boss ? 4 : 0); if (q > n) { n = q; b = e; } } W.starfall = b ? 7 : .5; if (b) (W.meteors ||= []).push({ x: b.x, y: b.y, t: .75 });
  }
  for (const m of W.meteors || []) if ((m.t -= dt) <= 0) { boom(m.x, m.y, 125, 62 * ultD(), { big: 1 }); jolt(9); } if (W.meteors) W.meteors = W.meteors.filter(m => m.t > 0);
  if (hasRelic('r_clock') && (W.cuckoo = (W.cuckoo ?? 6) - dt) <= 0) { W.cuckoo = W.foes.some(e => !e.dead) ? 11 : .5; if (W.cuckoo > 1) { say(p.x, p.y - 62, 'Cuckoo!', '#ffd23f', 1); ring(p.x, p.y, 520, '#ffe9a8', .5); if (!G.manual) { tone(784, 784, .16, 'triangle', .12); tone(622, 622, .26, 'triangle', .12, .2); } for (const e of W.foes) if (e.f.boss) afflict(e, 'slow'); else { e.ice = Math.max(e.ice, e.f.elite ? .8 : 1.6); e.star = 1; } } }
  if (hasRelic('r_nana')) {
    const L = W.peels ||= []; if (p.moving && (W.peelT = (W.peelT ?? .5) - dt) <= 0 && L.length < 9) { W.peelT = 1.5; L.push({ x: p.x, y: p.y + 20, t: 9 }); }
    for (const q of L) { q.t -= dt; const e = q.t < 8.6 && W.foes.find(e => !e.dead && !(e.ice > 0) && !(e.down > 0) && hyp(e.x - q.x, e.y - q.y) < e.r + 16); if (!e) continue; q.t = 0; puff(q.x, q.y, '#ffd23f', 6); say(e.x, e.y - e.r - 16, 'Whoops!', '#ffd23f'); if (!quiet('slip', .1)) tone(900, 220, .22, 'triangle', .08); if (!e.f.boss) { e.ice = Math.max(e.ice, e.f.elite ? .5 : 1.2); e.star = 1; } hurtFoe(e, 38 * ultD(), rnd(-1, 1) * 380, rnd(-1, 1) * 380, { big: 1 }); }
    W.peels = L.filter(q => q.t > 0);
  }
  if (hasRelic('r_snow') && (W.chill = (W.chill || 0) - dt) <= 0) { W.chill = .5; for (const e of foesIn(150)) { afflict(e, 'slow'); hurtFoe(e, 3 * ultD(), 0, 0, { dot: 1, c: '#c8f0ff' }); } }
}
function drawRelics() {
  if (!G.run.relics?.length) return; const p = W.p; drawWings();
  if (hasRelic('r_snow')) { cx.globalAlpha = .13; cx.fillStyle = '#8fdcff'; cx.beginPath(); cx.arc(p.x, p.y, 150, 0, TAU); cx.fill(); cx.globalAlpha = .5; cx.strokeStyle = '#d8f8ff'; cx.lineWidth = 2; cx.setLineDash([10, 12]); cx.lineDashOffset = calm ? 0 : -W.time * 24; cx.stroke(); cx.setLineDash([]); cx.globalAlpha = 1; }
  for (const q of W.peels || []) { shadow(q.x, q.y + 9, 12); put('peel', 32, q.x, q.y, { a: Math.min(1, q.t * 2) }); }
  for (const m of W.meteors || []) { cx.globalAlpha = .4; cx.fillStyle = '#5a1a10'; cx.beginPath(); cx.arc(m.x, m.y, 125 * (1 - m.t / .75 * .7), 0, TAU); cx.fill(); cx.globalAlpha = 1; }
}
const drawMeteors = () => { for (const m of W.meteors || []) put('r_star', 86, m.x + m.t * 420, m.y - m.t * 760); };

// Thêm: 3 người lạ (Ông Địa, dì bán vé số, Thần Chết đi nghỉ mát), 3 bảo vật, 2 thú cưng (rùa chắn đạn, gà gáy choáng).
Object.assign(HERO, {
  m_dia(p, o) { // Ông Địa bụng bự, khăn đóng, quạt mo
    const K = '#f4bc90', R = '#d8322a', Y = '#ffc94d', H = '#2a1f38'; legs(p, o, '#fff0d8', '#2a1f38'); p.dy = o.b; p.fill(R, C(17, 40, 26, 36, 40, 36, 48, 40, 53, 56, 42, 57, 23, 57, 12, 56)); p.fill(K, C(22, 42, 32, 38, 43, 42, 46, 50, 40, 57, 25, 57, 19, 50), { soft: 1 }); p.dot('#b8704a', 32, 52, 33, 52, 33, 53); p.row(Y, 13, 55, 9).row(Y, 44, 55, 9);
    p.fill(K, E(17, 29, 3.4, 4.4)); p.fill(K, E(48, 29, 3.4, 4.4)); p.fill(K, E(32, 27, 14.5, 12.5), { soft: 1 }); p.fill(H, C(16, 20, 20, 9, 32, 6, 45, 9, 49, 20, 32, 14)); p.row(R, 21, 12, 24, 2).row(Y, 23, 9, 19); face(p, o, { brows: 1, brow: H, eye: '#5a3a1a', lips: 0, blush: '#f07a6a' }); p.fill('#8a2a20', C(27, 34, 33, 35, 39, 34, 37, 39, 33, 40, 29, 39)); p.row('#ffffff', 29, 35, 9); p.dot(H, 26, 33, 25, 32, 40, 33, 41, 32);
    p.fill('#e8c078', C(1, 26, 9, 21, 17, 26, 15, 40, 9, 44, 3, 40)); for (let i = 0; i < 4; i++) p.row('#b88a44', 4 + i % 2, 27 + i * 4, 10 - i); p.fill('#a06a30', P(8, 42, 11, 42, 12, 52, 9, 52)); arm(p, 17, 43, R, K); arm(p, 47, 43, R, K); },
  m_lotto(p, o) { // dì bán vé số: nón lá, bà ba tím, xấp vé xoè quạt
    const K = '#e8b088', V = '#8a5ac8', H = '#2a1f38'; legs(p, o, '#2a2438', '#d86a8a'); p.dy = o.b; p.fill(H, C(17, 24, 48, 24, 47, 38, 42, 42, 22, 42, 18, 38)); arm(p, 43, 42, V, K); p.fill(V, C(21, 38, 32, 36, 43, 38, 46, 56, 19, 56)); p.row('#fff0d8', 32, 41, 1).row('#fff0d8', 32, 45, 1).row('#fff0d8', 32, 49, 1); p.fill(V, C(21, 50, 28, 50, 28, 56, 20, 56)); p.fill('#fff0d8', C(26, 37, 32, 40, 39, 37, 37, 41, 32, 43, 28, 41));
    p.fill(K, E(32, 28, 13, 11.5), { soft: 1 }); face(p, o, { brow: H, eye: '#5a3a1a', lips: '#d8445a' }); p.fill('#f0d898', P(6, 23, 32, 1, 59, 23, 46, 26, 32, 27, 18, 26)); for (let i = 0; i < 4; i++) p.row('#c8a458', 26 - i * 5, 8 + i * 4, 13 + i * 10); p.dot('#e0508a', 20, 27, 20, 29, 20, 31, 45, 27, 45, 29, 45, 31);
    const T = ['#ff8ab0', '#fff0a0', '#9fe0c0', '#8fc8f8']; T.forEach((c, i) => { const x = 1 + i * 4, y = 36 + Math.abs(i - 1) * 2; p.fill(c, P(x, y, x + 8, y - 2, x + 9, y + 12, x + 3, y + 14)); p.row('#5a4a6a', x + 2, y + 3, 5).row('#d8322a', x + 3, y + 6, 4); }); arm(p, 20, 44, V, K); },
  m_reaper(p, o) { // Thần Chết đi nghỉ mát: áo hoa, kính râm, ly nước dừa
    const B = '#3a3452', W2 = '#f4f0e4', T = '#2aa8a0'; p.fill('#8a5a34', P(53, 8, 56, 8, 57, 60, 54, 60)); p.fill('#dff0ff', C(56, 10, 44, 2, 30, 2, 26, 8, 38, 6, 54, 15)); legs(p, o, '#e8d8b0', '#c86a3a'); p.dy = o.b; arm(p, 44, 42, T, W2); p.fill(T, C(20, 38, 32, 36, 44, 38, 46, 55, 18, 55)); p.fill(W2, P(28, 37, 37, 37, 33, 47)); for (const [x, y, c] of [[23, 43, '#ff8ab0'], [40, 45, '#ffd23f'], [25, 51, '#ffd23f'], [38, 52, '#ff8ab0'], [31, 51, '#ff8ab0']]) p.dot(c, x, y - 1, x - 1, y, x + 1, y, x, y + 1).dot('#ffffff', x, y);
    p.fill(B, C(15, 36, 14, 18, 22, 8, 33, 5, 44, 8, 51, 18, 50, 36, 44, 41, 33, 42, 21, 41)); p.fill('#1e1a30', C(19, 33, 19, 20, 32, 13, 46, 20, 46, 33, 38, 39, 26, 39)); p.fill(W2, C(21, 27, 24, 19, 33, 17, 42, 19, 44, 27, 41, 32, 39, 38, 27, 38, 25, 32), { soft: 1 }); p.fill('#1a1428', C(22, 23, 31, 23, 31, 28, 27, 31, 23, 29)); p.fill('#1a1428', C(34, 23, 44, 23, 43, 29, 38, 31, 34, 28)); p.row('#1a1428', 30, 24, 5); p.dot('#8fd8ff', 25, 25, 26, 25, 25, 26, 37, 25, 38, 25, 37, 26); p.dot('#6a607a', 32, 32, 33, 32, 32, 31); p.row('#1a1428', 28, 35, 10); p.dot('#1a1428', 30, 36, 33, 36, 36, 36, 30, 34, 33, 34, 36, 34);
    p.fill('#5fae5a', C(2, 44, 6, 40, 14, 40, 18, 44, 17, 53, 11, 57, 4, 53)); p.fill('#fff8ec', E(10, 42, 6, 2.4)); p.fill('#ff7a5a', P(11, 41, 16, 29, 18, 30, 13, 42)); p.fill('#ffd23f', C(1, 36, 7, 32, 12, 37, 6, 37)); arm(p, 21, 44, T, W2); },
});
Object.assign(MEETS, {
  dia: { name: 'Landlord of the Land', say: 'Rent is due. I also take coffee.', o: r => { const c = Math.round(loot(r) * .9); return [
    { ic: 'cafe', b: 'Buy him a coffee', s: `−${c} gems, +12% damage, +4 max HP`, ok: r.cash >= c, go: () => { r.cash -= c; boon(r, { dmg: .12, hp: 4 }); return 'Two sugars. He remembers that.'; } },
    { ic: 'i_dice', b: 'Rub the belly', s: 'A random blessing', go: () => { const [o, t] = pick([[{ hp: 10 }, '+10 max HP'], [{ armor: 3 }, '+3 armor'], [{ crit: .08 }, '+8% crit chance'], [{ as: .1 }, '+10% attack speed'], [{ spd: .1 }, '+10% move speed']]); boon(r, o); return `He giggles. ${t}!`; } },
    { ic: 'ngoc', b: 'Ask for work', s: '+12% gems from now on', go: () => { boon(r, { cash: .12 }); return 'You sweep the yard. He watches.'; } }]; } },
  lotto: { name: 'Lottery Auntie', say: 'Last ticket! It is always the last ticket.', o: r => { const c = Math.round(loot(r) * .4), d = Math.round(loot(r) * 1.1); return [
    { ic: 'coin', b: 'One ticket', s: `−${c} gems. 30%: win ${c * 6}`, ok: r.cash >= c, go: () => { r.cash -= c; if (Math.random() < .3) { r.cash += c * 6; S.coin(); return `Jackpot! +${c * 6} gems`; } return 'One digit off. Every single time.'; } },
    { ic: 'i_dice', b: 'The whole stack', s: `−${d} gems, 2 random items`, ok: r.cash >= d, go: () => { r.cash -= d; const a = freeItem(r), b = freeItem(r); return { t: `${ITEMS[a].name} and ${ITEMS[b].name}`, ic: a }; } },
    { ic: 'i_crit', b: 'Swap gossip', s: '+4% crit chance, +5% move speed', go: () => { boon(r, { crit: .04, spd: .05 }); return 'You now know everything about everyone.'; } }]; } },
  reaper: { name: 'Off-Duty Reaper', say: 'Relax, I am on vacation. Mostly.', o: r => [
    { ic: 'i_skull', b: 'Hold his scythe', s: '+16% damage, −30% HP', go: () => { boon(r, { dmg: .16 }); hurtRun(r, .3); return 'Cold. Very cold. Great balance, though.'; } },
    { ic: 'bupbe', b: 'Skip the queue', s: r.items.bupbe ? 'You already have a spare life' : `${ITEMS.bupbe.name}, but −12 max HP`, ok: !r.items.bupbe && r.max > 30, go: () => { r.items.bupbe = 1; boon(r, { hp: -12 }); return { t: 'He crosses your name out. In pencil.', ic: 'bupbe' }; } },
    { ic: 'i_regen', b: 'Share his coconut', s: '+45% HP', ok: canHeal(r), go: () => { mend(r, .45); r.healed = 1; return 'It tastes like summer and regret.'; } }] },
});

/* ---------- bảo vật ---------- */
Object.assign(RELICS, {
  r_mirror: { name: 'Gorgon’s Mirror', s: 'When you get hit, enemies near you turn to stone' },
  r_socks: { name: 'Seven-League Socks', s: 'Every few steps you stomp, and it hurts everyone near' },
  r_lamp: { name: 'Ghost Lantern', s: 'Kills have a 30% chance to send a ghost after another enemy' },
});
Object.assign(ART, {
  r_mirror: [['#c89a2a', 'M-6 14H6V44H-6Z', 5], ['#ffc94d', el(0, -12, 32), 7], ['#8fe0d0', el(0, -12, 22), 5], ['#e8fff8', 'M-14 -14L-2 -28L4 -26L-12 -6Z', 0], ['#3f9a5a', 'M-26 -36Q-36 -46 -26 -48Q-22 -40 -16 -40ZM26 -36Q36 -46 26 -48Q22 -40 16 -40ZM0 -42Q-6 -50 2 -52Q8 -46 6 -42Z', 4], ['#e0402e', el(0, 44, 5), 3]],
  r_socks: [['#e0402e', 'M-34 -42H-8V6Q-6 14 10 16Q18 22 14 32H-26Q-38 28 -36 12Z', 7], ['#fff6e4', 'M-36 -44H-6V-32H-36Z', 5], ['#ffd23f', 'M-34 -22H-9V-14H-34ZM-35 -4H-8V4H-35Z', 0], ['#e0402e', 'M6 -30H32V14Q34 22 46 24Q52 34 44 40H14Q2 36 4 20Z', 7], ['#fff6e4', 'M4 -34H34V-22H4Z', 5], ['#ffd23f', 'M7 -12H31V-4H7ZM6 6H32V13H6Z', 0]],
  r_lamp: [[N, 'M-16 -30Q0 -52 16 -30', 6, '#c89a2a'], ['#5a4a7a', 'M-24 -28H24L30 -18H-30Z', 6], ['#8ff0e0', 'M-24 -18H24V26H-24Z', 6], ['#ffffff', 'M-12 20V0Q-12 -12 0 -12Q12 -12 12 0V20L6 14L0 20L-6 14Z', 4], [INK, el(-4, 0, 2.6), 0], [INK, el(5, 0, 2.6), 0], ['#5a4a7a', 'M-30 26H30V38H-30Z', 6]],
  wisp: [['#8ff0e0', 'M-44 4Q-26 -4 -16 -22Q-2 -38 18 -32Q40 -24 40 0Q40 26 16 30Q-4 32 -16 18Q-28 10 -44 4Z', 6], ['#ffffff', 'M-20 4Q-10 -4 -4 -14Q8 -24 20 -18Q30 -12 28 2Q24 18 10 18Q-4 16 -20 4Z', 0], [INK, el(10, -4, 4, 6), 0], [INK, el(25, -4, 4, 6), 0]],
});
function gorgonLook() {
  if (!hasRelic('r_mirror') || W.time < (W.mirror || 0)) return; const p = W.p; W.mirror = W.time + 4; ring(p.x, p.y, 210, '#8fe0d0', .45); say(p.x, p.y - 62, 'Look here!', '#8fe0d0', 1); if (!G.manual) tone(420, 140, .3, 'triangle', .09);
  for (const e of foesIn(210)) { if (e.f.boss) afflict(e, 'slow'); else { e.ice = Math.max(e.ice, e.f.elite ? .8 : 2); e.star = 1; } hurtFoe(e, 22 * ultD(), 0, 0, { dot: 1, c: '#d8d0c8' }); }
}
const ghostUp = e => { if (hasRelic('r_lamp') && !W.over && Math.random() < .3 && W.shots.length < 110) shot({ id: 'wisp', x: e.x, y: e.y, vx: rnd(-120, 120), vy: -160, v: 360, home: 1, t: 3, dmg: 30 * ultD(), size: 34, r: 15 }); };
function stepSocks(dt) {
  if (!hasRelic('r_socks') || W.over) return; const p = W.p, x = W.sockX ?? p.x, y = W.sockY ?? p.y; W.sock = (W.sock || 0) + Math.min(40, hyp(p.x - x, p.y - y)); W.sockX = p.x; W.sockY = p.y; if (W.sock < 620) return; W.sock = 0; const L = foesIn(150);
  ring(p.x, p.y + 14, 150, '#ffd23f', .35); puff(p.x, p.y + 20, '#f0e0c0', 9); if (!quiet('sock', .2)) S.boom(); for (const e of L) { const d = hyp(e.x - p.x, e.y - p.y) || 1; hurtFoe(e, 34 * ultD(), (e.x - p.x) / d * 380, (e.y - p.y) / d * 380); }
}

/* ---------- thú cưng ---------- */
PETS.shell = { name: 'Lake Turtle', s: 'Blocks enemy shots with its shell', from: 'Vietnam', price: 300 }; PETS.roo = { name: 'Alarm Rooster', s: 'Crows and stuns nearby monsters', from: 'France', price: 400 }; { const L = Object.entries(PETS).sort((a, b) => a[1].price - b[1].price); for (const [k] of L) delete PETS[k]; Object.assign(PETS, Object.fromEntries(L)); } Object.assign(PETSIZE, { shell: 44, roo: 42 });
Object.assign(BEAST, {
  pet_shell: { w: 52, h: 42, foot: 38, draw(p, o) { // rùa hồ, mai có rêu và cắm cây kiếm nhỏ
    p.dx = 3; p.dy = 4; const s = SW[o.f], K = '#7ac07a', D = '#4a9058', G = '#d8a03a', u = -(o.f % 2); for (const x of [8 + s, 27 - s]) p.fill(D, C(x, 25, x + 9, 25, x + 9, 34, x - 1, 34)); p.dy = 4 + u; const h = o.a ? -3 : 0; p.fill(K, C(32, 26, 34 + h, 14, 41 + h, 9, 47 + h, 14, 46 + h, 22, 38, 27), { soft: 1 }); p.map(40 + h, 14, { k: '#241222', w: '#ffffff' }, ['kk', 'wk', 'kk']); p.dot(D, 45 + h, 19, 44 + h, 20, 43 + h, 20); p.fill(K, P(3, 26, -1, 30, 5, 30));
    p.fill(o.a ? '#ffe08a' : G, C(1, 28, 5, 13, 18, 5, 31, 12, 36, 28, 18, 31)); for (const [x, y] of [[10, 18], [18, 12], [27, 18], [18, 22]]) p.fill('#a8701e', C(x - 3, y, x - 1, y - 3, x + 2, y - 3, x + 4, y, x + 1, y + 3, x - 1, y + 3), { line: 0 }); p.row('#fff0a0', 2, 28, 34); p.dot('#7ad06a', 8, 13, 9, 12, 10, 11, 11, 11, 24, 9, 25, 10); p.dy = 4; } },
  pet_roo: { w: 48, h: 52, foot: 47, draw(p, o) { // gà trống
    p.dx = 3; p.dy = 5; const s = SW[o.f], R = '#e0352e', B = '#c8602a', Y = '#ffd23f', G = '#2f7a6a'; for (const x of [17 + s, 25 - s]) { p.row('#e8a02e', x, 36, 2, 5); p.row('#e8a02e', x - 1, 40, 5); } p.dy = 5 - o.f % 2; for (const [a, c, l] of [[2.5, G, 17], [2.85, '#3a4a9a', 18], [3.2, G, 16], [3.55, '#8a3a7a', 14]]) plume(p, 11, 25, a, l, 3, c);
    p.fill(B, C(7, 25, 14, 19, 26, 20, 34, 24, 32, 34, 22, 38, 12, 35), { soft: 1 }); p.fill('#8a3a1e', C(11, 26, 22, 25, 24, 30, 16, 34, 10, 31)); const h = o.a ? -3 : 0; p.fill(Y, C(23, 24, 23, 11 + h, 30, 6 + h, 37, 10 + h, 37, 20, 35, 30, 27, 31), { soft: 1 }); p.fill(R, C(24, 8 + h, 23, 1 + h, 27, 4 + h, 29, -2 + h, 32, 3 + h, 36, 0 + h, 36, 7 + h, 30, 9 + h)); p.map(32, 9 + h, { k: '#241222', w: '#ffffff' }, ['kk', 'wk', 'kk']);
    if (o.a) { p.fill('#f0902e', P(36, 8, 44, 3, 38, 12)); p.fill('#f0902e', P(36, 12, 43, 15, 36, 16)); p.fill(R, C(35, 16, 38, 17, 37, 22, 34, 20)); } else { p.fill('#f0902e', P(37, 11, 44, 14, 37, 16)); p.fill(R, C(35, 16, 39, 16, 38, 22, 35, 21)); } p.dy = 5; } },
});
const PETDO = {
  shell(q, p, dt) { // đứng chen giữa mình và viên đạn gần nhất
    let b = null, bd = 260; for (const s of W.bad) { const d = hyp(s.x - p.x, s.y - p.y); if (d < bd && s.vx * (p.x - s.x) + s.vy * (p.y - s.y) > 0) { bd = d; b = s; } }
    q.cd = Math.max(0, q.cd); for (const s of W.bad) if (q.cd <= 0 && s.t > 0 && hyp(s.x - q.x, s.y - q.y) < 30 + s.r) { s.t = 0; q.cd = 1.8; q.act = .3; ring(q.x, q.y, 40, '#ffe08a', .25); sparks(q.x, q.y, Math.atan2(-s.vy, -s.vx), 6, '#ffe08a'); if (!quiet('clang', .08)) tone(880, 640, .09, 'square', .04); }
    return b ? { x: p.x + (b.x - p.x) * .45, y: p.y + (b.y - p.y) * .45, v: 380 } : null;
  },
  roo(q, p) { if (q.cd > 0) return; const L = foesIn(165, q.x, q.y); if (!L.length) { q.cd = .3; return; } q.cd = 8; q.act = .8; ring(q.x, q.y, 165, '#ffd23f', .5); say(q.x, q.y - 40, 'Wake up!', '#ffd23f', 1); if (!G.manual) { tone(520, 780, .14, 'sawtooth', .035); tone(780, 980, .3, 'sawtooth', .035, .15); } for (const e of L) { if (e.f.boss) afflict(e, 'slow'); else { e.ice = Math.max(e.ice, e.f.elite ? .5 : 1.4); e.star = 1; } } },
};
