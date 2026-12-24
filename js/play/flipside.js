// The Other Side: mười hai trang kể lại từ phía trùm, rồi The Editor's Cut. Lối đánh của từng trùm nằm ở villains.js, khung truyện ở story.js.
// Một trang là một chương nối thêm vào cuối STORY, có vil (id trùm) và flip (số trang gốc). Mua bằng Hush Money (META.own['flip_<id>']), sau khi đã thắng trang gốc.
// Giữa hai cảnh chỉ chọn một trong ba tài năng của trùm rồi đánh tiếp: không shop, không ngọc, không đồ.
const FLIP0 = STORY.length, VIL_MEND = .4, VIL_START = ['holy', 'jotun', 'anubis', 'dragon', 'tide', 'kosch', 'ifrit', 'quetz', 'croc', 'gasha', 'queen', 'teu'];
const flipPages = [
  { name: 'What Does the Fox Say', k: 1.1, d: .85, h: 1.7, sc: [['mob', { need: 38 }], ['rival', {}]],
    a: 'She says she was asleep. The page was already gone when she woke up.', z: 'The village is quiet. She finds a red smudge on the drum. It is not hers.' },
  { name: 'Breaking the Ice', k: 1, d: 0.55, h: 0.8, sc: [['smash', { n: 4 }], ['rival', {}]],
    a: 'They put up statues of the man who shouted at him. In his front yard.', z: 'No more statues. He kept one beard, as a rug.' },
  { name: 'Grave Concerns', k: 1, d: .67, h: 1, sc: [['loot', { need: 14, L: ['t_scale', 'crown', 'cup', 'ngoc', 'pyra', 'timmau'] }], ['rival', {}]],
    a: 'Heroes keep walking into his tomb. They call it an adventure.', z: 'He weighed their hearts. Mostly sandwiches.' },
  { name: 'Heartburn', k: 1, d: 0.85, h: 1, sc: [['loot', { need: 15, L: ['coin', 'crown', 'cup', 'ngoc', 'coin', 't_cold'] }], ['rival', {}]],
    a: 'He is not angry. He ate something red and rubbery, and now it hurts.', z: 'He burped up half an eraser. Who leaves an eraser in a volcano?' },
  { name: 'Fashionably Late', k: .85, d: .5, h: .38, sc: [['mob', { need: 42 }], ['rival', {}]],
    a: 'He came to the wedding with better gifts. He was four minutes late.', z: 'Somebody had erased four minutes from his clock. He would like them back.' },
  { name: 'Over My Dead Body', k: 0.8, d: 0.7, h: 0.4, sc: [['smash', { n: 4 }], ['rival', {}]],
    a: 'Nobody reads a story where the villain cannot die. So they keep trying.', z: 'He died twice today. He would call that a good day.' },
  { name: 'Terms and Conditions', k: 1, d: .75, h: 1.4, sc: [['loot', { need: 16, L: ['t_genie', 'coin', 'crown', 'cup', 'ngoc', 't_genie'] }], ['rival', {}]],
    a: 'Everybody rubs the lamp. Nobody ever asks how he is doing.', z: 'His third wish was a day off. The last page of his contract is missing.' },
  { name: 'Winging It', k: .75, d: .4, h: .52, sc: [['mob', { need: 42 }], ['rival', {}]],
    a: 'He gave them corn, the calendar and the arts. They gave him bad reviews.', z: 'One review was signed in red. Two stars. “Too many feathers.”' },
  { name: 'Crocodile Tears', k: .75, d: .35, h: .45, sc: [['smash', { n: 4 }], ['rival', {}]],
    a: 'He used to be an oar maker with a boat. Nobody ever tells that part.', z: 'He found the page about the boat. It is wet, and not from the river.' },
  { name: 'A Bone to Pick', k: .68, d: .55, h: .9, sc: [['smash', { n: 4 }], ['rival', {}]],
    a: 'He is made of everybody the story forgot. They would like a word.', z: 'They had several words. All of them were crossed out in red.' },
  { name: 'Losing My Head', k: 0.85, d: 0.8, h: 1, sc: [['loot', { need: 16, L: ['crownp', 'cake', 'cup', 'crown', 'cake', 'ngoc'] }], ['rival', {}]],
    a: 'Somebody stole the tarts. For once, she really did not do it.', z: 'She has not lost her temper for ten whole minutes. The court is terrified.' },
  { name: 'String Theory', k: .9, d: .55, h: .7, sc: [['mob', { need: 46 }], ['rival', {}]],
    a: 'The puppets cut themselves loose and called him a monster. He misses them.', z: 'He looked up. Somebody is holding strings on him, too. Red ones.' },
].map((t, i) => ({ ...t, flip: i, vil: VIL_START[i], map: STORY[i].map, star: STORY[i].star, from: 4, guns: [], cash: 0, coin: 60 + i * 8 }));
STORY.push(...flipPages, { name: 'The Editor’s Cut', flip: THE_END, vil: 'editor', map: 'drum', star: 'giong', from: 4, k: .9, d: .7, h: 1, guns: [], cash: 0, coin: 250, sc: [['redo', { L: ['bonfire', 'hut', 'cake', 't_genie', 'crown'] }], ['cast', {}]],
  a: 'He only wanted it to be perfect. Now twelve heroes are at his door, and they are right.', z: 'He rubbed out his own notes and signed the last page with everybody’s name. Even the wolves.' });
const LAST_FLIP = STORY.length - 1, isFlip = i => STORY[i]?.flip !== undefined, FLIP_COST = 1, flipOf = i => STORY.findIndex(t => t.flip === i);
const flipPaid = i => i === LAST_FLIP || !!META.own['flip_' + STORY[i].vil], flipBill = () => flipPages.filter(t => META.own['flip_' + t.vil]).length * FLIP_COST, flipCount = () => flipPages.filter((t, i) => pageWon(FLIP0 + i)).length;
const flipSeen = i => i === LAST_FLIP ? flipCount() >= PAGES12 && pageWon(THE_END) : pageWon(STORY[i].flip), flipOpen = i => flipSeen(i) && flipPaid(i); // trang gốc đã thắng chưa; đã thắng và đã trả tiền chưa
function buyFlip(i) { if (!isFlip(i) || !flipSeen(i) || flipPaid(i) || hush$() < FLIP_COST) return false; META.own['flip_' + STORY[i].vil] = 1; saveMeta(); return true; }
const nextFlip = i => STORY.findIndex((t, j) => j !== i && isFlip(j) && flipSeen(j) && !pageWon(j)); // trang trùm kế tiếp nên mở, -1 là hết
const vilNow = () => G.run.vil;

/* ---------- dân làng, kẻ trộm, tượng và tướng đối đầu. Id kết thúc bằng 0 thì không vào sổ quái ---------- */
Object.assign(FOES, {
  mob0: { name: 'Angry Villager', hp: 19, spd: 98, dmg: 6, r: 18, size: 64, cash: 0, dash: [175, .5, 400, .42, 2.4], folk: 1, k: 1.1 },
  mobt0: { name: 'Food Critic', hp: 15, spd: 92, dmg: 6, r: 17, size: 62, cash: 0, mind: 'heckle', folk: 1, k: 1.1 },
  mobb0: { name: 'Cardboard Knight', hp: 70, spd: 66, dmg: 9, r: 25, size: 86, cash: 0, folk: 1, k: 1.1 },
  mobc0: { name: 'Town Crier', hp: 44, spd: 88, dmg: 5, r: 20, size: 72, cash: 0, mind: 'crier', folk: 1, k: 1.1 },
  thief0: { name: 'Adventurer', hp: 34, spd: 118, dmg: 5, r: 19, size: 62, cash: 0, mind: 'burgle', folk: 1, cast: 1 },
  statue0: { name: 'Statue', hp: 250, spd: 0, dmg: 6, r: 30, size: 92, cash: 0, elite: 1, still: 1, mind: 'pose', cast: 1 },
  hero0: { name: 'The Hero', hp: 640, spd: 112, dmg: 9, r: 24, size: 74, cash: 0, elite: 1, champ: 1, mind: 'rival', folk: 1, cast: 1 },
});
Object.assign(FOECOL, { mob0: '#fff3da', mobt0: '#fff3da', mobb0: '#d8b07a', mobc0: '#ffd23f', thief0: '#fff3da', statue0: '#c8c4d0', hero0: '#ffd23f' });
// Ai ra sân: đầu cảnh toàn người cầm chĩa, càng về sau càng có người ném cà chua, hiệp sĩ bìa cứng và người rao
function folkPool() {
  const q = W.job, n = W.foes.length, late = W.time > 9, few = id => W.foes.filter(e => e.id === id).length; const L = ['mob0', 'mob0', 'mob0', 'mobt0']; if (late) L.push('mob0', 'mobt0', 'mobb0'); if (W.time > 14 && !few('mobc0') && !W.marks.some(k => k.id === 'mobc0')) L.push('mobc0', 'mobc0'); return L;
}
const folkPace = () => ({ rival: .5, cast: .34, loot: .62, smash: .8, redo: .9 })[W.job?.k] || 1.15;
const lead = (p, k = .5) => { const o = { x: p.x + (p.vx || 0) * k, y: p.y + (p.vy || 0) * k }; keep(o, 30); return o; };
PACK.heckle = (e, d, ux, uy) => { if (e.t <= 0 && d < 430) { e.t = rnd(2.4, 3.2); e.cast = .3; const o = lead(W.p, .45), a = Math.atan2(o.y - e.y, o.x - e.x); shoot(e, a, 205, 'tomato', e.dmg); if (!quiet('tomt', .12)) noise(1300, 700, .07, .1, 1.4); } if (d < 185) return [-ux, -uy, .9]; if (d < 290) { const s = e.wob > 3 ? 1 : -1; return [-uy * s, ux * s, .5]; } return 0; };
PACK.crier = (e, d, ux, uy) => { // đứng xa rung chuông, năm giây gọi thêm ba người
  if (e.t <= 0 && d < 560) { e.t = 5; e.cast = .7; say(e.x, e.y - 46, pick(['Hear ye!', 'This way!', 'Get him!', 'Over here!']).replace('him', VILS[vilNow()]?.they || 'him'), '#ffe15a', 1); ring(e.x, e.y, 110, '#ffd23f', .4); if (!quiet('bell', .3)) { tone(1318, 1310, .3, 'triangle', .06); tone(988, 980, .4, 'triangle', .05, .16); } if (W.foes.length < 40) for (let i = 0; i < 3; i++) { mark('mob0', .8 + i * .12); const k = W.marks.at(-1); k.x = e.x + rnd(-90, 90); k.y = e.y + rnd(-90, 90); keep(k, 40); } }
  return e.cast > 0 ? [0, 0, 0] : d < 260 ? [-ux, -uy, 1] : d < 380 ? [0, 0, 0] : 0;
};
PACK.burgle = (e, d, ux, uy) => { // chạy vào đống của, vác một món rồi chạy ra mép sân
  const q = W.job?.k === 'loot' ? W.job : null; if (!q) return 0; if (e.bag0) { const l = hyp(e.x, e.y) || 1; e.face = Math.sign(e.x) || 1; if (l > R - e.r - 24) { SCENES.loot.lose(q, e); return [0, 0, 0]; } const s = d < 210 ? .75 : 0; return [e.x / l - ux * s, e.y / l - uy * s, .86]; }
  const g = near2(q.L.filter(g => !g.gone && !g.by), e); if (!g) return 0; const dx = g.x - e.x, dy = g.y - e.y, l = hyp(dx, dy) || 1; e.face = Math.sign(dx) || 1; if (l < 26) { g.by = uidOf(e); e.bag0 = g.ic; e.pop = .2; say(e.x, e.y - 42, pick(['Ooh, shiny!', 'Finders keepers!', 'Loot!', 'Mine!']), '#fff3da', 1); if (!quiet('grab', .1)) tone(620, 980, .1, 'square', .04); return [0, 0, 0]; } return [dx / l, dy / l, 1];
};
const near2 = (L, o) => { let b = null, bd = 1e9; for (const q of L) { const d = hyp(q.x - o.x, q.y - o.y); if (d < bd) { bd = d; b = q; } } return b; };
PACK.pose = (e, d) => { // tượng: lâu lâu loé lên, chữa cho dân đứng quanh và ném đá vào kẻ tới gần
  if (e.t <= 0) { e.t = 4.2; e.cast = .5; ring(e.x, e.y, 200, '#ffe9a8', .5); let n = 0; for (const q of foesIn(200, e.x, e.y)) if (q !== e && !q.f.elite && q.hp < q.hp0) { q.hp = Math.min(q.hp0, q.hp + q.hp0 * .5); n++; } if (n) say(e.x, e.y - 74, 'So brave!', '#ffe9a8', 1); if (d < 400) { const o = lead(W.p, .4); danger(o.x, o.y, 62, 1.1, e.dmg * 1.5, { c: '#e8e4f0', by: ['bust', 'a falling statue head'] }); } } return [0, 0, 0];
};

/* ---------- mười hai tướng: mỗi người một chiêu báo trước, còn lại đánh bằng vũ khí thật ---------- */
const lineHaz = (e, a, l, r, t, k, o = {}) => danger(e.x, e.y, r, t, e.dmg * k, { ray: 1, a, l, c: '#ffd23f', by: rivalBy(e), ...o }), spotHaz = (e, x, y, r, t, k, o = {}) => { const q = { x, y }; keep(q, 26); danger(q.x, q.y, r, t, e.dmg * k, { c: '#ffd23f', by: rivalBy(e), ...o }); };
const rivalBy = e => [e.hero, CHARS[e.hero].name], leap = (e, x, y, wait, T) => { const o = { x, y }; keep(o, 40); e.lp = { x: Math.round(o.x), y: Math.round(o.y), w: wait, t: T, T }; };
const RIVAL = {
  giong: { gun: ['tre', 'no'], cd: 4.4, hi: 'I grew up for this!', bye: 'I’ll be back. Taller!', go(e, a, p, m) { for (let i = 0; i < 1 + m; i++) lineHaz(e, a + i * .5, 620, 34, .95 + i * .1, 1.5); leap(e, e.x + Math.cos(a) * 520, e.y + Math.sin(a) * 520, .95, .4); } },
  viking: { gun: ['riu', 'riu'], cd: 4, hi: 'For my beard!', bye: 'The saga continues!', go(e, a, p, m) { for (let k = -1 - m; k <= 1 + m; k++) for (let i = 1; i < 6; i++) spotHaz(e, e.x + Math.cos(a + k * .42) * i * 96, e.y + Math.sin(a + k * .42) * i * 96, 46, .75 + i * .13, 1.15); } },
  xacuop: { gun: ['bohung', 'den'], cd: 4.2, hi: 'I came back for you.', bye: 'I will be back. Again.', go(e, a, p, m) { const o = rnd(TAU); for (let i = 0; i < 7 + m * 2; i++) { const b = o + i / (7 + m * 2) * TAU; spotHaz(e, p.x + Math.cos(b) * 118, p.y + Math.sin(b) * 118, 44, 1.15, 1.15, { ic: 'bohung' }); } if (m) spotHaz(e, p.x, p.y, 52, 1.6, 1.3, { ic: 'bohung' }); } },
  ngokhong: { gun: ['gay', 'bumer'], cd: 3.8, hi: 'Seventy-two tricks!', bye: 'Trick seventy-three: running!', go(e, a, p, m) { for (let i = 0; i < 3 + m; i++) { const b = i * Math.PI / (3 + m) + rnd(.3); danger(p.x - Math.cos(b) * 420, p.y - Math.sin(b) * 420, 24, .95 + i * .16, e.dmg * 1.3, { ray: 1, a: b, l: 840, c: '#ffd23f', by: rivalBy(e) }); } const b = rnd(TAU); puff(e.x, e.y, '#fff', 12); leap(e, p.x + Math.cos(b) * 260, p.y + Math.sin(b) * 260, .05, .15); } },
  son: { gun: ['lao', 'bua'], cd: 4.4, hi: 'Mind the mountain!', bye: 'It was all downhill from here!', go(e, a, p, m) { for (let i = 0; i < 6 + m * 2; i++) { const b = a + (i % 2 ? .22 : -.22); spotHaz(e, e.x + Math.cos(b) * (70 + i * 78), e.y + Math.sin(b) * (70 + i * 78), 64, .8 + i * .1, 1.35, { c: '#8fdc6a' }); } } },
  baba: { gun: ['globe', 'den'], cd: 4.6, hi: 'You look like an ingredient.', bye: 'I left something on the stove!', go(e, a, p, m) { for (let i = 0; i < 2 + m; i++) { const o = lead(p, .3 + i * .7); spotHaz(e, o.x + rnd(-30, 30) * i, o.y + rnd(-30, 30) * i, 100, 1.15 + i * .5, 1.55, { ic: 'hut', c: '#a8e05a' }); } } },
  zade: { gun: ['cards', 'dan'], cd: 4, hi: 'Tonight’s tale is about you.', bye: 'To be continued!', go(e, a, p, m) { const c = Math.cos(a + Math.PI / 2), n = Math.sin(a + Math.PI / 2); for (const k of m ? [-1.5, -.5, .5, 1.5] : [-1, 0, 1]) danger(p.x + c * k * 120 - Math.cos(a) * 520, p.y + n * k * 120 - Math.sin(a) * 520, 30, 1.05 + Math.abs(k) * .16, e.dmg * 1.3, { ray: 1, a, l: 1040, c: '#c8a0ff', by: rivalBy(e) }); } },
  lucha: { gun: ['banhmi', 'banhmi'], cd: 3.8, hi: 'From the top rope!', bye: 'Rematch! Rematch!', go(e, a, p, m) { const o = lead(p, .5); spotHaz(e, o.x, o.y, 118, 1.05, 1.7); leap(e, o.x, o.y, .55, .5); e.ringy = m ? 12 : 8; } },
  bom: { gun: ['tre', 'nonla'], cd: 4.2, hi: 'Trade you a fan for the door!', bye: 'Keep the buffalo!', go(e, a, p, m) { for (let i = -2; i <= 2; i++) lineHaz(e, a + i * .3, 470, 26, .85 + Math.abs(i) * .14, 1.2, { c: '#bff0c8' }); if (m) for (let i = 0; i < 10; i++) throwAt(e, i / 10 * TAU, 165, 'p_feather', .7); } },
  samurai: { gun: ['katana', 'phitieu'], cd: 3.4, hi: 'One cut.', bye: 'I shall reflect on this.', go(e, a, p, m) { for (let i = 0; i < 1 + m; i++) danger(p.x - Math.cos(a + i * 1.4) * 460, p.y - Math.sin(a + i * 1.4) * 460, 15, .78 + i * .34, e.dmg * 1.75, { ray: 1, a: a + i * 1.4, l: 920, c: '#ffffff', by: rivalBy(e) }); leap(e, p.x + Math.cos(a) * 210, p.y + Math.sin(a) * 210, .78, .1); } },
  thumb: { gun: ['snip', 'no'], cd: 4.2, hi: 'I ride at dawn!', bye: 'A tactical shrink!', go(e, a, p, m) { for (let i = 0; i < 5 + m * 2; i++) { const o = lead(p, .16 * i); spotHaz(e, o.x + rnd(-46, 46), o.y + rnd(-46, 46), 54, .8 + i * .24, 1.2, { ic: 'boot2' }); } } },
  pino: { gun: ['cards', 'bumer'], cd: 4, hi: 'I have never been afraid!', bye: 'I let you win! ...Ow, my nose.', go(e, a, p, m) { for (let i = 0; i < 5 + m * 2; i++) lineHaz(e, a - .7 + i * 1.4 / (4 + m * 2), 760, 19, .8 + i * .15, 1.3, { c: '#ffd0a0' }); } },
};
const throwAt = (e, a, v, id, k) => { if (W.bad.length < 160) W.bad.push({ by: e.id, x: e.x, y: e.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, id, dmg: e.dmg * k, r: 12, t: 5 }); };
PACK.rival = (e, d, ux, uy, dt) => {
  const q = RIVAL[e.hero], p = W.p; if (!q) return 0; e.guns ||= armOf(q.gun.map((id, i) => ({ id, lv: 2 + (i ? 0 : 1) }))); if (!e.hey) { e.hey = 1; e.sp1 = 1.8; say(e.x, e.y - 60, q.hi, '#ffe15a', 1); ring(e.x, e.y, 130, '#ffd23f', .5); }
  if (!e.mad && e.hp < e.hp0 * .5) { e.mad = 1; e.sp1 = Math.min(e.sp1, .7); say(e.x, e.y - 60, 'That does it!', '#ff9a6a', 1); ring(e.x, e.y, 190, '#ff9a3d', .5); jolt(5); }
  if (e.lp) { if ((e.lp.w -= dt) > 0) return [0, 0, 0]; const l = e.lp, u = Math.min(1, dt / Math.max(dt, l.t)); e.x += (l.x - e.x) * u; e.y += (l.y - e.y) * u; if ((l.t -= dt) <= 0) { e.lp = 0; puff(e.x, e.y + 16, '#fff3da', 8); if (e.ringy) { for (let i = 0; i < e.ringy; i++) throwAt(e, i / e.ringy * TAU, 190, 'o_star', .7); e.ringy = 0; } } return [0, 0, 0]; }
  if ((e.sp1 -= dt) <= 0 && d < 620) { e.sp1 = q.cd * (e.mad ? .74 : 1) * rnd(.92, 1.1); e.cast = .55; e.pop = .16; for (const g of e.guns) g.t = Math.max(g.t, 1.1); q.go(e, Math.atan2(uy, ux), p, e.mad ? 1 : 0); if (!quiet('rival', .2)) { tone(392, 784, .14, 'square', .05); tone(523, 1046, .14, 'square', .04, .08); } }
  if (e.cast > 0) return [0, 0, 0]; const near = e.guns.filter(g => armKind(g.id) === 'slash').length * 2 > e.guns.length ? 120 : 250; if ((e.turn = (e.turn || 0) - dt) <= 0) { e.turn = rnd(1.2, 2.6); e.side = Math.random() < .5 ? 1 : -1; } const s = e.side || 1, k = clamp((d - near) / 70, -1, 1), x = ux * k - uy * s * .75, y = uy * k + ux * s * .75, l = hyp(x, y) || 1; return [x / l, y / l, e.guns.some(g => g.wind > 0) ? .35 : 1];
};
function spawnHero(who, x, y, k = 1) { spawnFoe('hero0', x, y); const e = W.foes.at(-1); e.hero = who; e.hp = e.hp0 *= k * STORY[G.run.story].h; e.t = 1; puff(x, y, '#ffe9a8', 16); return e; }
// Dân làng không chết: bỏ chạy ra khỏi sân, đôi khi la một câu
const RUN_CRY = ['Aaah!', 'My hat!', 'Mommy!', 'Not worth it!', 'I have a family!', 'Retreat!', 'Nope!', 'My tomatoes!', 'Tell my goat I love her!'];
function fleeAway(e) {
  const l = hyp(e.x, e.y) || 1, dx = e.x - W.p.x, dy = e.y - W.p.y, d = hyp(dx, dy) || 1, x = dx / d + e.x / l * .7, y = dy / d + e.y / l * .7, n = hyp(x, y) || 1, hero = e.f.cast && e.hero; if (W.fx.length < 260) W.fx.push({ k: 'flee', id: hero || e.look || e.id, run: hero ? 1 : 0, size: e.f.size, x: e.x, y: e.y, vx: x / n * 390, vy: y / n * 390, flip: x < 0 ? -1 : 1, t: e.f.champ ? 1.8 : 1.05, T: e.f.champ ? 1.8 : 1.05 });
  if (e.id === 'hero0') say(e.x, e.y - 60, RIVAL[e.hero]?.bye || 'To be continued!', '#ffe15a', 1); else if (!quiet('cry', .75)) say(e.x, e.y - 36, pick(RUN_CRY), '#fff', 0);
}
function vilFall(e, o) { // móc trong killFoe: thay cho xác ngã
  if (e.id === 'statue0') { for (let i = 0; i < 3; i++) puff(e.x + rnd(-20, 20), e.y + rnd(-40, 20), '#c8c4d0', 6); jolt(6); S.boom(); } else if (!e.bit) fleeAway(e); vilKill(e, o);
}
const vilRest = r => { r.hp = Math.min(r.max, r.hp + Math.round(r.max * VIL_MEND)); };

/* ---------- các cảnh ---------- */
const TROVE = 62;
Object.assign(SCENES, {
  mob: { name: 'Pitchforks', s: 'Scare the angry villagers off your stage', ic: 'fork', won: 'Peace and quiet', start: o => ({ n: 0, need: o.need }), step(q) { if (q.n >= q.need) sceneWon(); }, fall(q, e) { if (e.f.folk) q.n++; }, show: q => `${Math.min(q.n, q.need)}/${q.need}` },
  loot: { name: 'Five-Finger Discount', s: 'Catch the thieves before they carry your treasure away', ic: 'swag', won: 'All mine', // mất một món là đau lòng thật: trừ máu
    start: o => ({ n: 0, need: o.need, cd: .8, L: o.L.map((ic, i, A) => { const a = i / A.length * TAU; return { ic, x: Math.round(Math.cos(a) * TROVE), y: Math.round(Math.sin(a) * TROVE * .7), by: 0, gone: 0, u: 0 }; }) }),
    step(q, dt) {
      if (q.n >= q.need) return sceneWon(); for (const g of q.L) { g.u = Math.max(0, g.u - dt * 2.4); if (g.by && !byUid(g.by)) { g.by = 0; if (!g.gone) g.u = 1; } }
      if ((q.cd -= dt) > 0) return; const n = W.foes.filter(e => e.id === 'thief0').length; q.cd = n > 4 ? .8 : 1.7 - Math.min(.7, q.n * .05); if (n > 5) return; const a = rnd(TAU); spawnFoe('thief0', Math.cos(a) * (R - 26), Math.sin(a) * (R - 26)); const e = W.foes.at(-1); e.hero = pick(Object.keys(CHARS).filter(k => k !== sceneStar())); puff(e.x, e.y, '#fff3da', 6);
    },
    lose(q, e) { const g = q.L.find(g => g.by === e.uid); e.dead = true; if (!g) return; g.gone = 1; g.by = 0; say(e.x * .92, e.y * .92, 'So long!', '#fff', 1); W.p.inv = 0; hurtMe(G.run.max * .1, ['broke', 'a broken heart']); if (!quiet('robbed', .2)) tone(420, 160, .4, 'sawtooth', .05); },
    fall(q, e) { if (e.id !== 'thief0') return; q.n++; const g = q.L.find(g => g.by === e.uid); if (g) { g.by = 0; g.u = 1; g.fx = Math.round(e.x); g.fy = Math.round(e.y); say(e.x, e.y - 30, 'Give it back!', '#ffe15a', 1); } S.coin(); },
    show: q => `${Math.min(q.n, q.need)}/${q.need}`, low() { cx.fillStyle = '#7a2438'; cx.strokeStyle = INK; cx.lineWidth = 6; cx.beginPath(); cx.ellipse(0, 14, 118, 78, 0, 0, TAU); cx.stroke(); cx.fill(); cx.strokeStyle = '#ffc94d'; cx.lineWidth = 4; cx.beginPath(); cx.ellipse(0, 14, 104, 66, 0, 0, TAU); cx.stroke(); cx.fillStyle = '#9a3448'; cx.beginPath(); cx.ellipse(0, 14, 84, 50, 0, 0, TAU); cx.fill(); },
    list(q, L) { q.L.forEach((g, i) => { if (!g.gone && !g.by) L.push([g.y + 18, 7, i]); }); }, draw(q, i) { const g = q.L[i]; if (!g) return; const u = g.u, x = g.x + ((g.fx ?? g.x) - g.x) * u, y = g.y + ((g.fy ?? g.y) - g.y) * u - Math.sin(u * Math.PI) * 60; shadow(g.x, g.y + 20, 17); put(g.ic, 44, x, y + (calm ? 0 : Math.sin(W.time * 2.4 + i) * 2)); },
    top(q) { const e = near2(W.foes.filter(e => e.bag0 && !e.dead), W.p) || near2(W.foes.filter(e => e.id === 'thief0' && !e.dead), W.p); if (e && hyp(e.x - W.p.x, e.y - W.p.y) > 200) wayTo(e.x, e.y, e.bag0 ? '#ff8a6a' : '#fff6df'); } },
  smash: { name: 'Bust-Up', s: 'Knock down the hero statues. They make people brave', ic: 'bust', won: 'Much better view', start: o => { const who = sceneStar(); return { need: o.n, n: 0, up: 0 }; },
    step(q) { if (!q.up) { q.up = 1; for (const o of openSpots(q.need, { gap: 270, far: 230, rim: .74 })) { spawnFoe('statue0', o.x, o.y); const e = W.foes.at(-1); e.hero = sceneStar(); e.t = rnd(1.5, 4); e.face = o.x > 0 ? -1 : 1; } } if (q.n >= q.need) sceneWon(); }, fall(q, e) { if (e.id === 'statue0') { q.n++; heal(4); } },
    show: q => `${q.n}/${q.need}`, low() { for (const e of W.foes) if (e.id === 'statue0' && !e.dead) { cx.globalAlpha = .16; cx.fillStyle = '#ffe9a8'; cx.beginPath(); cx.ellipse(e.x, e.y + 30, 200, 150, 0, 0, TAU); cx.fill(); cx.globalAlpha = 1; } },
    top() { const L = W.foes.filter(e => e.id === 'statue0' && !e.dead), e = near2(L, W.p); if (e && hyp(e.x - W.p.x, e.y - W.p.y) > 170) wayTo(e.x, e.y); for (const e of L) if (e.hp < e.hp0) { cx.fillStyle = INK; cx.fillRect(e.x - 34, e.y - 82, 68, 10); cx.fillStyle = '#ffd23f'; cx.fillRect(e.x - 32, e.y - 80, 64 * clamp(e.hp / e.hp0, 0, 1), 6); } } },
  rival: { name: 'Hero Complex', s: 'Beat the hero of this story', ic: 'plume2', won: 'Change of heart', start: () => ({ up: 0, t: 1.1 }), step(q, dt) { if (!q.up) { if ((q.t -= dt) > 0) return; q.up = 1; spawnHero(sceneStar(), 0, -260); return; } if (!W.foes.some(e => e.id === 'hero0' && !e.dead)) sceneWon(); }, show: () => '' },
  redo: { ...SCENES.draw, name: 'Take It Back', s: 'Stand on each red mark until it is rubbed out', ic: 'eraser', won: 'As good as new', draw(q, i) { // vật trên sân bị gạch đỏ, đứng gần thì vệt đỏ mờ dần
    const g = q.L[i], z = 92, y = g.y - 14, b = g.u >= 1 && !calm ? Math.sin(W.time * 4 + i) * .04 : 0; shadow(g.x, g.y + 32, 34); put(g.ic, z, g.x, y, { sx: 1 + b, sy: 1 - b, a: .35 + .65 * g.u }); if (g.u >= 1) return; cx.globalAlpha = 1 - g.u; cx.strokeStyle = INK_RED; cx.lineWidth = 11; cx.beginPath(); cx.moveTo(g.x - 46, y - 44); cx.lineTo(g.x + 46, y + 44); cx.moveTo(g.x + 46, y - 44); cx.lineTo(g.x - 46, y + 44); cx.stroke(); cx.globalAlpha = 1; if (q.on === i) put('eraser', 46, g.x + Math.sin(W.time * 14) * 34, y + Math.sin(W.time * 5) * 20, { rot: Math.sin(W.time * 14) * .2 }); } },
  cast: { name: 'Author’s Note', s: 'All twelve heroes want a word with you', ic: 'giong', won: 'The end. Really', start: () => ({ n: 0, need: PAGES12, t: 1.2, L: shuffled(STORY.slice(0, PAGES12).map(t => t.star)) }),
    step(q, dt) { if (q.n >= q.need) return sceneWon(); if (W.foes.some(e => e.id === 'hero0' && !e.dead) || (q.t -= dt) > 0) return; q.t = 1.3; const a = rnd(TAU); for (let i = 0; i < 3 && q.L.length; i++) spawnHero(q.L.shift(), Math.cos(a + i * TAU / 3) * 330, Math.sin(a + i * TAU / 3) * 330, .3).sp1 = 1.4 + i * 1.1; jolt(5); },
    fall(q, e) { if (e.id === 'hero0') { q.n++; heal(4); } }, show: q => `${q.n}/${q.need}` },
});
Object.assign(SCENES_SHAPE, { mob: '', loot: 'L', smash: '', rival: '', redo: 'L', cast: 'L' });
const sceneStar = () => STORY[G.run.story].star;

/* ---------- vẽ người ---------- */
function drawCast(e) { // tướng đối đầu, kẻ trộm và tượng: hình tướng thật
  const id = e.hero || 'giong', f = e.f.size, hot = e.flash > 0; if (e.id === 'statue0') { const j = hot && !calm ? rnd(-2, 2) : 0, y = e.y - 12; shadow(e.x, e.y + 44, 44); put('plinth', 84, e.x, e.y + 28); put(id, f, e.x + j, y - 14, { flip: e.face }); put(id, f, e.x + j, y - 14, { flip: e.face, white: '#a9a5ba', a: .74 }); if (hot) put(id, f, e.x + j, y - 14, { flip: e.face, white: 1, a: .7 }); if (e.cast > 0) gleam(e.x, y - 14, 52); return; }
  const fr = e.ice > 0, run = !fr && !(e.cast > 0), air = e.lp && e.lp.w <= 0 && e.lp.T > .2 ? Math.sin(clamp(1 - e.lp.t / e.lp.T, 0, 1) * Math.PI) * 90 : 0, hop = run && !calm ? Math.abs(Math.sin(W.time * 11 + e.wob)) * 5 : 0, down = e.down > 0, pop = Math.sin((e.pop || 0) / .16 * Math.PI) * .18, o = { flip: e.face, sx: 1 + pop, sy: 1 - pop, rot: down ? -1.4 * e.face : e.st === 1 ? -.1 * e.face : 0 }, y = e.y - air - hop, k = gait(id, { moving: run }, W.time + e.wob);
  shadow(e.x, e.y + f * .42, f * .32); if (e.mad) { cx.globalAlpha = .4; cx.fillStyle = '#ff9a3d'; cx.fill(auraAt(e.x, y, 40, calm ? 0 : W.time)); cx.globalAlpha = 1; } put(k, f, e.x, y, o); if (hot) put(k, f, e.x, y, { ...o, white: 1, a: .75 }); else if (fr) put(k, f, e.x, y, { ...o, white: '#bfeaff', a: .55 }); else if (e.burn > 0 || e.psn > 0 || e.slow > 0) put(k, f, e.x, y, { ...o, white: e.burn > 0 ? '#ff7a1f' : e.psn > 0 ? '#5fc22e' : '#b57ad6', a: .3 });
  if (e.bag0) { put('mo_bag', 40, e.x - e.face * 18, y - 8); put(e.bag0, 26, e.x - e.face * 18, y - 28); } if (e.guns && !fr && !down) drawGuns(e, e.guns, .95); if (e.f.champ && W.job?.k === 'cast') { cx.fillStyle = INK; cx.fillRect(e.x - 42, y - 62, 84, 10); cx.fillStyle = '#ffd23f'; cx.fillRect(e.x - 40, y - 60, 80 * clamp(e.hp / e.hp0, 0, 1), 6); }
}
const fleeFx = f => { const q = 1 - f.t / f.T, u = calm ? 0 : Math.abs(Math.sin(q * 26)) * 12, id = f.run ? f.id + '@w' + Math.floor(q * 30) % 4 : isBeast(f.id) ? f.id + '@' + Math.floor(q * 30) % 4 : f.id; shadow(f.x, f.y + f.size * .42, f.size * .28 * (1 - q)); put(id, f.size, f.x, f.y - u, { flip: f.flip, rot: f.flip * .14, a: Math.min(1, (1 - q) * 2.4) }); };
// Dân làng: thân lùn, tay cầm đồ. h: kiểu người
const folkArt = (h, c, d, skin, hair) => ({ w: h === 'fork' ? 72 : 66, h: 72, foot: 66, draw(p, o) {
  const s = SW[o.f] * 2.4, u = o.f % 2, a = o.a ? 1 : 0, D = '#2a1c34', Sd = '#6a4634'; p.fill('#4a3a5a', P(24 + s, 52, 31 + s, 52, 31 + s, 63, 24 + s, 63)); p.fill('#4a3a5a', P(36 - s, 52, 43 - s, 52, 43 - s, 63, 36 - s, 63)); p.fill(Sd, C(22 + s, 61, 33 + s, 60, 34 + s, 66, 21 + s, 66)); p.fill(Sd, C(35 - s, 60, 46 - s, 61, 47 - s, 66, 34 - s, 66)); p.dy = -u;
  if (h === 'fork') { p.fill('#8a5a34', P(50 + a * 6, 12 + a * 8, 54 + a * 6, 12 + a * 8, 48 - a * 10, 64 - a * 6, 44 - a * 10, 64 - a * 6)); for (const x of [-7, 0, 7]) p.fill('#dfe8f4', P(50 + x + a * 7, 2 + a * 7, 54 + x + a * 7, 2 + a * 7, 54 + x * .7 + a * 6, 13 + a * 8, 50 + x * .7 + a * 6, 13 + a * 8)); p.fill('#dfe8f4', P(42 + a * 6, 11 + a * 8, 62 + a * 6, 11 + a * 8, 62 + a * 6, 15 + a * 8, 42 + a * 6, 15 + a * 8)); }
  if (h === 'box') { p.fill('#c89a5a', P(12, 32, 52, 32, 52, 58, 12, 58)); p.fill('#e0b87a', P(12, 32, 48, 32, 48, 53, 12, 53), { line: 0 }); p.row('#a87840', 14, 44, 34, 2); p.fill('#e8413a', P(26, 36, 37, 36, 37, 47, 31, 52, 26, 47)); p.dot('#fff6df', 31, 40, 31, 41, 31, 42, 30, 41, 32, 41); }
  else { p.fill(c, C(19, 38, 32, 34, 46, 38, 49, 55, 32, 58, 17, 55), { soft: 1 }); p.row(d, 19, 51, 28, 3); if (h === 'bell') { p.fill('#ffd23f', P(29, 38, 36, 38, 35, 54, 30, 54), { line: 0 }); for (const y of [41, 46, 51]) p.dot(D, 32, y, 33, y); } if (h === 'tom') p.fill('#fff6df', C(24, 42, 41, 42, 43, 57, 22, 57)); }
  p.fill(skin, C(17, 24, 20, 14, 32, 10, 45, 14, 48, 24, 45, 35, 32, 39, 20, 35), { soft: 1 }); const e = a ? 1 : 0; for (const x of [28, 40]) { p.row(D, x - 1, 24, 4, 3 + e); p.dot('#ffffff', x - 1, 24); } p.dot(D, 25, 20, 26, 20, 27, 21, 28, 21, 29, 22, 44, 20, 43, 20, 42, 21, 41, 21, 40, 22); p.fill('#7a1420', C(29, 30, 41, 30, 40, 34 + a * 2, 31, 34 + a * 2)); p.row('#ffffff', 31, 30, 8);
  if (h === 'fork') { p.fill('#e8c060', C(6, 19, 20, 13, 32, 12, 46, 13, 60, 19, 46, 21, 32, 20, 18, 21)); p.fill('#f8dc8a', C(19, 14, 24, 3, 40, 3, 46, 14, 32, 17)); p.row('#c8432e', 20, 12, 26, 3); }
  if (h === 'tom') { p.fill(hair, C(14, 27, 14, 12, 26, 4, 41, 4, 51, 12, 51, 27, 45, 15, 32, 13, 20, 15)); p.fill('#e8413a', C(15, 17, 20, 6, 32, 3, 45, 6, 50, 17, 32, 11)); for (const [x, y] of [[23, 8], [32, 6], [41, 8]]) p.dot('#ffffff', x, y, x + 1, y); p.fill('#a8713a', C(4, 42, 22, 42, 20, 54, 7, 54)); for (const [x, y] of [[8, 40], [14, 38], [19, 41]]) p.fill('#ff4a3a', E(x, y, 4, 3.6)); }
  if (h === 'box') { p.fill('#b8c4d8', C(15, 21, 17, 7, 32, 2, 47, 7, 50, 21, 32, 16)); for (const [x, y] of [[22, 11], [28, 8], [34, 8], [40, 11], [26, 13], [37, 13]]) p.dot('#5a6480', x, y); p.fill('#5a6480', P(4, 17, 16, 15, 16, 19, 4, 21)); p.fill('#dfe8f4', E(12, 47, 11, 12)); p.fill('#8a94ac', E(12, 47, 3, 3), { line: 0 }); p.fill('#c8843c', P(52, 20 + a * 14, 56, 20 + a * 14, 54, 50, 50, 50)); p.fill('#e8b06a', E(54, 15 + a * 14, 6, 8)); }
  if (h === 'bell') { p.fill('#2f3a6a', C(8, 14, 20, 8, 32, 2, 46, 8, 58, 14, 46, 18, 32, 13, 20, 18)); p.row('#ffd23f', 18, 13, 5, 2).row('#ffd23f', 43, 13, 5, 2); p.fill(hair, C(24, 29, 32, 27, 34, 27, 46, 29, 42, 32, 33, 30, 27, 32)); const b = a * -9; p.fill('#ffc94d', C(50, 26 + b, 57, 26 + b, 63, 40 + b, 45, 40 + b)); p.fill('#fff0a8', P(51, 28 + b, 53, 28 + b, 51, 38 + b, 48, 38 + b), { line: 0 }); p.fill('#8a5a34', P(52, 18 + b, 55, 18 + b, 55, 26 + b, 52, 26 + b)); p.fill(D, E(54, 42 + b, 3, 2.4), { line: 0 }); }
  const y = a ? -8 : 0; p.fill(skin, E(h === 'tom' && a ? 52 : 47, 44 + y * (h === 'tom' ? 2.6 : .6), 4.4, 4.4)); if (h !== 'box') p.fill(skin, E(h === 'tom' ? 8 : 18, 47, 4.2, 4.2)); if (h === 'tom' && !a) p.fill('#ff4a3a', E(51, 39, 4.6, 4.2)); p.dy = 0; } });
Object.assign(BEAST, { mob0: folkArt('fork', '#4f9ad8', '#2f6ab0', '#ffcfae', '#5a3420'), mobt0: folkArt('tom', '#5fb870', '#3a8a4a', '#f0b890', '#3a2424'), mobb0: folkArt('box', '#c89a5a', '#a87840', '#c88a5a', '#2a1c24'), mobc0: folkArt('bell', '#a83a4a', '#7a2436', '#ffcfae', '#c8c0d8') });
Object.assign(ART, {
  hero0: [['#ffd23f', star(5, 48, 22), 7], ['#fff0a8', star(5, 26, 12), 0]], thief0: [['#e8dcc0', 'M-30 -8Q-36 40 0 42Q36 40 30 -8Q18 -18 0 -16Q-18 -18 -30 -8Z', 7], ['#a8713a', 'M-20 -22H20L24 -36L8 -30L0 -40L-8 -30L-24 -36Z', 6], ['#ffd23f', el(0, 14, 13, 13), 5]],
  swag: [['#e8dcc0', 'M-32 -4Q-40 42 0 44Q40 42 32 -4Q18 -16 0 -14Q-18 -16 -32 -4Z', 7], ['#a8713a', 'M-20 -18H20L26 -34L8 -28L0 -38L-8 -28L-26 -34Z', 6], ['#ffd23f', star(5, 19, 9, 0, 16), 0]],
  fork: [[N, 'M-34 40L14 -14', 17, INK], [N, 'M-34 40L14 -14', 9, '#c8843c'], [N, 'M-4 -20Q8 -4 24 6M-8 -24L16 -48M8 -8L32 -32M24 6L46 -18', 15, INK], [N, 'M-4 -20Q8 -4 24 6M-8 -24L16 -48M8 -8L32 -32M24 6L46 -18', 7, '#dfe8f4']],
  statue0: [['#8a86a0', 'M-30 30H30V44H-30Z', 6], ['#c8c4d4', 'M-24 30V-30Q0 -52 24 -30V30Z', 6], ['#ffd23f', star(5, 14, 6, 0, -6), 0]],
  bust: [['#8a86a0', 'M-30 30H30V44H-30Z', 6], ['#b8b4c8', 'M-26 30Q-28 8 -10 6V-2H10V6Q28 8 26 30Z', 6], ['#d8d4e4', 'M-20 -22Q-20 -44 0 -44Q20 -44 20 -22Q20 2 0 4Q-20 2 -20 -22Z', 6], ['#8a86a0', 'M-24 -22Q-26 -48 0 -48Q26 -48 24 -22Q14 -34 0 -32Q-14 -34 -24 -22Z', 5], [INK, el(-8, -18, 3, 4), 0], [INK, el(8, -18, 3, 4), 0], [N, 'M14 6L2 20L12 30M-18 10L-10 18', 4]],
  plume2: [['#ffd23f', 'M-34 -40H34V-4Q34 30 0 46Q-34 30 -34 -4Z', 7], ['#fff0a8', 'M-26 -32H0V36Q-26 24 -26 -4Z', 0], ['#e8413a', star(5, 21, 9, 0, -2), 5]],
  plinth: [['#a8a4b8', rr(-40, -12, 80, 18, 3), 6], ['#c8c4d4', rr(-32, 4, 64, 26, 2), 6], ['#a8a4b8', rr(-42, 28, 84, 16, 3), 6], ['#ffd23f', rr(-16, 10, 32, 12, 2), 4]],
  broke: [['#e8304a', 'M-4 40C-56 2 -44 -36 -20 -36C-10 -36 -4 -30 -2 -24L-12 -8L2 4L-8 18Z', 7], ['#e8304a', 'M6 40C56 2 46 -36 22 -36C12 -36 6 -30 4 -24L-2 -10L14 2L4 18Z', 7]],
  cake: [['#fff0d8', 'M-40 -4Q-40 -18 0 -18Q40 -18 40 -4V30Q40 42 0 42Q-40 42 -40 30Z', 7], ['#ff9ac0', 'M-40 -4Q-40 -18 0 -18Q40 -18 40 -4Q38 8 28 4Q20 18 10 6Q0 20 -10 6Q-20 18 -28 4Q-38 8 -40 -4Z', 5], ['#e8304a', el(0, -28, 11, 11), 6], [N, 'M2 -38Q6 -48 14 -48', 5], ['#ffd6e6', el(-22, -9, 6, 3), 0]],
  boot2: [['#a8713a', 'M-20 -40H8V2L36 14Q42 32 34 34H-20Z', 7], ['#5a3420', 'M-22 30H36V40H-22Z', 5], ['#d09a55', 'M-14 -34H-4V0H-14Z', 0]],
});

/* ---------- màn hình ---------- */
let storySide = 'hero';
const storyTabs = on => inOnIt() ? `<div class="tabs2" role="group" aria-label="Whose side"><button data-side="hero" class="${on === 'hero' ? 'on' : ''}" aria-pressed="${on === 'hero'}">Heroes <small>${pageCount()}/${PAGES12}</small></button><button data-side="vil" class="${on === 'vil' ? 'on' : ''}" aria-pressed="${on === 'vil'}">Villains <small>${flipCount()}/${PAGES12}</small></button></div>` : '';
const vilArt = (i, on, foe) => i === LAST_FLIP ? endArt(foe ? 'giong' : '') : `<div class="scene vilart ${on ? '' : 'dusk'}"><img class="view" src="${mapThumb(STORY[i].map)}" alt="">${foe ? `<img class="who" src="${iconURL(STORY[i].star)}" alt="">` : ''}</div>`; // ảnh map đã có sẵn trùm; foe: vẽ thêm tướng đối đầu ở góc
function openFlips() {
  const n = flipCount(), end = flipSeen(LAST_FLIP), ew = pageWon(LAST_FLIP); $('daily').innerHTML = `<div class="card tall story vils"><button class="x" data-act="undaily" aria-label="Close">${XX}</button>${storyTabs('vil')}<h2>The Other Side</h2><p class="date">${ew ? 'Everybody gets a last page' : 'Now hear it from the villain'}<span class="hushed">${ic('hush', 'Hush Money')}${hush$()}</span></p><div class="pgs">${flipPages.map((t, j) => { const i = FLIP0 + j, s = flipSeen(i), o = flipOpen(i), w = pageWon(i); return `<button data-page1="${i}" class="${w ? 'won' : o ? 'next' : s ? 'sale' : ''}" ${s ? '' : 'disabled'} aria-label="${s ? `${VILS[t.vil].name}: ${t.name}` : `Page ${j + 1}, locked: win it as a hero first`}">${vilArt(i, w || o)}${w ? ic('i_check', 'Won') : o ? '' : s ? `<em class="hushed">${ic('hush', 'Hush Money')}${FLIP_COST}</em>` : ic('i_lock', 'Locked')}</button>`; }).join('')}<button data-page1="${LAST_FLIP}" class="last ${ew ? 'won' : end ? 'next' : ''}" ${end ? '' : 'disabled'} aria-label="The Editor’s Cut${end ? '' : ', locked: win all twelve villain pages and The End'}"><img src="${iconURL('editor')}" class="${end ? '' : 'dark'}" alt=""><strong>${end ? 'The Editor’s Cut' : '? ? ?'}</strong>${ew ? ic('i_check', 'Finished') : end ? '' : ic('i_lock', 'Locked')}</button></div></div>`;
  veilOn(); ($('daily').querySelector('.pgs .next') || $('daily').querySelector('.pgs .sale') || $('daily').querySelector('.x')).focus({ preventScroll: true });
}
function openFlip(i) { // một trang của trùm: chưa mua thì thấy câu mở đầu và giá
  const t = STORY[i]; if (!flipSeen(i)) return; const V = VILS[t.vil], w = pageWon(i), o = flipOpen(i), poor = hush$() < FLIP_COST, U = ULTS[t.vil + '$'];
  $('daily').innerHTML = `<div class="card one page flipc"><button class="x" data-act="story" aria-label="Back">‹</button><p class="date">${i === LAST_FLIP ? 'The very last page' : `Page ${t.flip + 1}, the other side`}</p><h2>${t.name}</h2>${vilArt(i, true, true)}<p class="tale">${w ? t.z : t.a}</p>
    <div class="moves"><button data-info="z:${t.vil}">${img(V.ic, 100)}<b>${V.perk}</b></button><button data-info="z:${t.vil}">${img(U.ic, 100)}<b>${U.name}</b></button></div>
    <ul class="twists goals">${t.sc.map(([k]) => `<li>${img(k === 'rival' ? t.star : SCENES[k].ic, 100)}<span><b>${SCENES[k].name}</b>${k === 'rival' ? `Beat ${CHARS[t.star].name}` : SCENES[k].s}</span></li>`).join('')}</ul>
    ${o ? `<button class="gold go" data-tellpage="${i}">${PLAY}Play as ${V.name}</button><p class="prize ${w ? 'done' : ''}">${w ? `${ic('i_check')}Heard it` : `First win ${ic('coin', 'coins')}+${t.coin}`}</p>` : `<button class="gold go" data-flip="${i}" ${poor ? 'disabled' : ''}>Hear them out ${ic('hush', 'Hush Money')}${FLIP_COST}</button><p class="prize">${poor ? 'Find secrets to earn Hush Money' : `First win ${ic('coin', 'coins')}+${t.coin}`}</p>`}${o && RUN.run ? '<p class="warn">Your saved run will be replaced</p>' : ''}</div>`;
  veilOn(); ($('daily').querySelector('.go:enabled') || $('daily').querySelector('.x')).focus({ preventScroll: true });
}
const vilInfo = id => { const V = VILS[id], U = ULTS[id + '$']; return `${img(id, 130)}<h2>${V.name}</h2><p><b>${V.perk}.</b> ${V.desc}</p><p class="ultp">${img(U.ic, 100)}<span><b>${U.name}</b>${U.s}</span></p><div class="tlist">${V.tal.map(q => `<div>${img(q[3], 100)}<span><b>${q[0]}</b>${q[1]}</span></div>`).join('')}</div>`; };
function playFlip(i) { // vào thẳng trận, không qua shop
  const t = STORY[i]; if (!flipOpen(i)) return; stageRun({ ...t, char: VIL_SEAT, tw: [] }, { story: i, vil: t.vil }, 1); const r = G.run; r.weapons = []; syncHp(r); r.hp = r.max; go();
}
function flipTap(d) { if (d.side) { storySide = d.side; S.buy(); openStory(); $('daily').querySelector('.tabs2 .on')?.focus({ preventScroll: true }); return true; } if (d.flip) { if (buyFlip(+d.flip)) S.up(); openFlip(+d.flip); return true; } return false; }
function flipCurtain(r, gift) { // hạ màn lần cuối: mười hai trùm ra chào cùng The Editor
  const t = STORY[LAST_FLIP]; $('end').innerHTML = `<div class="card pgend win curt"><p class="date">The Missing Pages</p><h2>The End, by Everybody</h2><div class="bows">${[...VIL_START, 'editor'].map((k, i) => `<img src="${iconURL(k)}" alt="${VILS[k].name}" title="${VILS[k].name}" style="--i:${i}">`).join('')}</div><p class="tale">${t.z}</p>
    <p class="haul">${ic('coin', 'Coins')}+${r.coins}<span>${ic('i_dmg', 'Scared off')}${r.kills}</span></p>${questRow()}<button class="gold" data-act="home">${PLAY}Main menu</button><div class="row"><button data-act="again">Play again</button><button data-act="story1">All pages</button></div></div>`; show('end'); $('end').querySelector('button').focus(); S.up();
}
ACH.push({ id: 'flip', name: 'Both Sides Now', s: 'Finish 6 villain pages', ic: 'fork', need: 6, val: () => flipCount(), coin: 150, gem: 5 }, { id: 'flip2', name: 'Sympathy for the Devil', s: 'Finish The Editor’s Cut', ic: 'redpen', need: 1, val: () => pageWon(LAST_FLIP) ? 1 : 0, coin: 300, gem: 10 });
