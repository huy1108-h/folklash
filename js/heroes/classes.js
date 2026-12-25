// Class Act (đợt 135): chia tướng theo cách đánh của chính nội tại tướng, không theo vũ khí (vũ khí đã có bốn hệ riêng).
// Lớp không cộng chỉ số nào. Mỗi lớp có ba kỹ năng bị động mà chỉ tướng lớp đó gặp khi chọn kỹ năng.
// Tướng mới: thêm id vào L của đúng một lớp; lớp Squad Goals thì thêm một dòng trong BRING.
const CLASSES = {
  brawl: { name: 'In Your Face', s: 'Loves a crowd, up close', ic: 'cl_brawl', L: ['giong', 'tam', 'viking', 'lucha', 'dracula', 'midas', 'son', 'thumb', 'frank'] },
  far: { name: 'Long Shot', s: 'Hits hard from far away', ic: 'cl_far', L: ['caoboi', 'robin', 'sisy', 'pino', 'bom', 'cupid'] },
  spell: { name: 'Spellbound', s: 'Big magic, on a timer', ic: 'cl_spell', L: ['thachsanh', 'gorgon', 'baba', 'zade'] },
  squad: { name: 'Squad Goals', s: 'Brings friends to the fight', ic: 'cl_squad', L: ['xacuop', 'ngokhong', 'piper', 'cuoi', 'charm'] },
  time: { name: 'Perfect Timing', s: 'All about rhythm and footwork', ic: 'cl_time', L: ['samurai', 'anansi', 'curu', 'seoul', 'rip', 'hyde', 'bamboo', 'hem'] },
};
const classOf = id => Object.keys(CLASSES).find(k => CLASSES[k].L.includes(id)), classSkills = k => Object.keys(SKILLS).filter(s => SKILLS[s].cl === k);
// Bring a Friend: mỗi tướng gọi thêm bạn theo kiểu riêng. [thông số, từng cấp, câu mô tả]
const BRING = {
  xacuop: ['swarm', [.06, .1, .16], v => `${pc(v)} more likely to raise a scarab`], ngokhong: ['cloneT', [1, 2, 3], v => `Clones stay ${v} seconds longer`], piper: ['rats', [1, 2, 3], v => `${v} more rat${v > 1 ? 's' : ''}`],
  cuoi: ['treeG', [2, 3, 5], v => `New trees start ${v} steps bigger`], charm: ['charmT', [1.5, 3, 4.5], v => `Fans stay ${v} seconds longer`], 'piper~': ['traps', [1, 2, 3], v => `${v} more trap${v > 1 ? 's' : ''} at a time`],
};
const bringOf = r => BRING[r?.char + (r && nightOf(r) ? '~' : '')] || BRING[r?.char];
Object.assign(SKILLS, {
  crowd: { cl: 'brawl', name: 'Crowd Pleaser', ic: 'k_crowd', kind: 'def', v: [.6, 1, 1.5], t: v => `+${v} armor for each enemy close to you, up to 6` },
  shove: { cl: 'brawl', name: 'Back Off', ic: 'k_shove', kind: 'atk', v: [24, 38, 56], t: v => `Blasts 3 or more close enemies away for ${v}` },
  hug: { cl: 'brawl', name: 'Hug It Out', ic: 'k_hug', kind: 'heal', v: [.06, .1, .15], t: v => `Beat someone close: ${pc(v)} chance to heal 2 HP` },
  far: { cl: 'far', name: 'Safe Distance', ic: 'k_far', kind: 'atk', v: [.1, .17, .25], t: v => `+${pc(v)} damage to enemies far away` },
  room: { cl: 'far', name: 'Room to Breathe', ic: 'k_room', kind: 'atk', v: [.1, .17, .26], t: v => `+${pc(v)} attack speed while nobody is close to you` },
  exit: { cl: 'far', name: 'Exit Strategy', ic: 'k_exit', kind: 'def', v: [.25, .4, .6], t: v => `Someone got close? Run ${pc(v)} faster for 2 seconds` },
  fast: { cl: 'spell', name: 'Fast Forward', ic: 'k_fast', kind: 'atk', v: [.12, .2, .3], t: v => `Your hero power is ready ${pc(v)} sooner` },
  glow: { cl: 'spell', name: 'Afterglow', ic: 'k_glow', kind: 'atk', v: [.15, .25, .38], t: v => `+${pc(v)} damage for 3 seconds after your hero power` },
  side: { cl: 'spell', name: 'Side Effects', ic: 'k_side', kind: 'atk', v: [14, 24, 38], t: v => `Hero power also hits 4 enemies for ${v}, random effects` },
  team: { cl: 'squad', name: 'Team Effort', ic: 'k_team', kind: 'atk', v: [.15, .25, .4], t: v => `Your helpers hit ${pc(v)} harder` },
  bring: { cl: 'squad', name: 'Bring a Friend', ic: 'k_bring', kind: 'atk', v: [1, 2, 3], t: (v, r = G.run) => { const q = bringOf(r) || BRING.xacuop; return q[2](q[1][v - 1]); } },
  moral: { cl: 'squad', name: 'Moral Support', ic: 'k_moral', kind: 'def', v: [.1, .16, .24], t: v => `Take ${pc(v)} less damage while a helper is out` },
  beat: { cl: 'time', name: 'On the Dot', ic: 'k_beat', kind: 'atk', v: [.5, .8, 1.1], t: v => `All hits are critical for ${v} s, every 4 s` },
  miss: { cl: 'time', name: 'Near Miss', ic: 'k_miss', kind: 'atk', v: [.12, .2, .3], t: v => `Barely dodge a hit: +${pc(v)} damage for 3 seconds` },
  clean: { cl: 'time', name: 'Not a Scratch', ic: 'k_clean', kind: 'heal', v: [7, 5.5, 4], t: v => `Every ${v} seconds without getting hurt: +2 HP` },
});
const skillFits = (k, r) => !SKILLS[k].cl || SKILLS[k].cl === classOf(r.char);

/* ---------- trong trận ---------- */
const CLOSE = 150, FAR = 230;
function classKit(run, k) { // phần tác động lên thông số nội tại
  const S = run.skills || {}, at = q => S[q] ? SKILLS[q].v[S[q] - 1] : 0;
  if (at('fast')) for (const q of ['song', 'gaze', 'brew', 'story', 'breath']) if (k[q]) k[q] *= 1 - at('fast');
  if (at('team')) { for (const q of ['swarmDmg', 'ratDmg', 'treeDmg', 'palDmg', 'trapDmg']) if (k[q]) k[q] *= 1 + at('team'); k.cloneUp = at('team'); }
  if (S.bring && bringOf(run)) { const [q, L] = bringOf(run); k[q] = (k[q] || 0) + L[S.bring - 1]; }
}
const newCls = () => ({ near: 0, room: 0, shove: 0, run: 0, rest: 0, glow: 0, side: 0, beat: 0, miss: 0, clean: 0, hits: 0, hurt: -9 });
const beatOn = () => W.sk.beat && W.cls?.beat < W.sk.beat;
const classDmg = () => !W.cls ? 0 : (W.cls.glow > 0 ? W.sk.glow || 0 : 0) + (W.cls.miss > 0 ? W.sk.miss || 0 : 0);
const classFar = e => W.sk.far && hyp(e.x - W.p.x, e.y - W.p.y) - e.r > FAR ? 1 + W.sk.far : 1;
const classPace = () => W.cls?.run > 0 ? 1 + W.sk.exit : 1;
const helperOut = () => !!(W.clones.length || W.rats?.length || W.trees?.length || W.pals?.length || W.moon?.k === 'piper' && W.moon.L.length || W.shots.some(s => s.id === 'bohung'));
const classTake = d => W.sk.moral && helperOut() ? d * (1 - W.sk.moral) : d;
function spellOn() { // gọi mỗi lần nội tại phép vừa tung ra
  const k = W.sk, q = W.cls; if (!q || W.over) return; if (k.glow) q.glow = 3;
  if (k.side && q.side <= 0) { q.side = 2.5; for (const e of shuffled(foesIn(430)).slice(0, 4)) { const i = pick(['burn', 'poison', 'shock', 'slow', 'bleed']); W.fx.push({ k: 'zap', pts: [[W.p.x, W.p.y - 20], [(W.p.x + e.x) / 2 + rnd(-20, 20), (W.p.y + e.y) / 2 - 30], [e.x, e.y]], x: W.p.x, y: W.p.y, t: .16, T: .16 }); puff(e.x, e.y, '#d08aff', 5); hurtFoe(e, k.side * ultD(), 0, 0, { dot: 1, c: '#e0b0ff' }); if (!e.dead) afflict(e, i, 14 * ultD()); } }
}
function brush() { const q = W.cls, p = W.p; if (W.time - q.hurt < .8) return; if (q.miss < 1.6) { say(p.x, p.y - 46, 'Close one!', '#8ff0d0'); sparks(p.x, p.y, rnd(TAU), 5, '#d8fff0', 260); if (!quiet('brush', .3)) noise(2600, 5200, .12, .1, 3); } q.miss = 3; }
function classKill(e) { if (W.sk.hug && !W.over && hyp(e.x - W.p.x, e.y - W.p.y) < CLOSE + e.r && Math.random() < W.sk.hug) heal(2); }
function stepClass(dt) {
  const k = W.sk, p = W.p, q = W.cls ||= newCls(); if (W.over) return; for (const t of ['shove', 'run', 'rest', 'glow', 'side', 'miss']) if (q[t] > 0) q[t] -= dt;
  if (W.hits !== q.hits) { q.hits = W.hits; q.hurt = W.time; q.clean = 0; }
  if (k.crowd || k.shove) q.near = foesIn(CLOSE).length;
  if (k.shove && q.shove <= 0 && q.near > 2 && foesIn(112).length > 2) {
    q.shove = 5; act(p, 'grow', .3); ring(p.x, p.y, 165, '#ffb04a', .3); ring(p.x, p.y, 110, '#fff3da', .24); jolt(4); S.boom();
    for (const e of foesIn(165)) { const l = hyp(e.x - p.x, e.y - p.y) || 1; hurtFoe(e, k.shove * ultD(), (e.x - p.x) / l * 640, (e.y - p.y) / l * 640, { big: 1, c: '#ffc07a' }); }
  }
  if (k.room) q.room = foesIn(130).length ? 0 : 1;
  if (k.exit && q.rest <= 0 && foesIn(78).length) { q.run = 2; q.rest = 5; puff(p.x, p.y + 20, '#fff3da', 7); if (!quiet('exit', .3)) noise(700, 2400, .16, .12, 1.5); }
  if (k.beat) { q.beat += dt; if (q.beat >= 4) { q.beat -= 4; ring(p.x, p.y, 84, '#ffd23f', .28); if (!quiet('beat', .3)) { tone(1320, 1320, .07, 'triangle', .06); tone(1760, 1760, .1, 'triangle', .05, .07); } } }
  if (k.clean && W.foes.length && (q.clean += dt) >= k.clean) { q.clean = 0; heal(2); }
  if (k.miss) { // sượt qua mà không trúng
    for (const b of W.bad) { const d = hyp(b.x - p.x, b.y - p.y); if (d < 64) b.br = 1; else if (b.br === 1 && d > 82) { b.br = 2; brush(); } }
    for (const e of W.foes) { const d = hyp(e.x - p.x, e.y - p.y) - e.r; if (d < 34) e.br = 1; else if (e.br && d > 84) { e.br = 0; if (!e.dead) brush(); } }
  }
}
function drawClassLow() { // vòng nhỏ dưới chân cho biết sức mạnh nào đang bật
  const q = W.cls, k = W.sk, p = W.p; if (!q || W.over) return; const oval = (r, c, a, w = 4) => { cx.globalAlpha = a; cx.strokeStyle = c; cx.lineWidth = w; cx.beginPath(); cx.ellipse(p.x, p.y + 26, r, r * .38, 0, 0, TAU); cx.stroke(); };
  if (q.glow > 0) oval(34, '#d08aff', Math.min(1, q.glow) * .9); if (q.miss > 0) oval(39, '#8ff0d0', Math.min(1, q.miss) * .85, 3); if (k.crowd && q.near) oval(30, '#ff9a4a', .35 + Math.min(6, q.near) * .1, 2 + Math.min(6, q.near) * .7);
  if (k.beat) { if (q.beat < k.beat) oval(44, '#ffd23f', .95, 5); else if (q.beat > 3.2) oval(44 + (4 - q.beat) * 60, '#ffd23f', .25 + (q.beat - 3.2) * .6, 3); } // vòng khép lại dần: sắp tới nhịp
  if (q.run > 0 && p.moving && !calm) for (let i = 1; i < 4; i++) { cx.globalAlpha = .3 - i * .07; cx.fillStyle = '#fff3da'; cx.fillRect(p.x - p.face * (18 + i * 12), p.y - 24 + i * 14, 16, 4); }
  cx.globalAlpha = 1;
}

/* ---------- giao diện ---------- */
let clsOn = ''; // lớp đang lọc ở màn chọn tướng, rỗng là tất cả
const clsIc = (id, tip = 1) => { const q = CLASSES[classOf(id)]; return ic(q.ic, tip ? q.name : ''); };
const clsHeroes = () => Object.keys(CHARS).filter(h => !clsOn || classOf(h) === clsOn);
const clsNav = () => `<nav class="clsn" role="group" aria-label="Hero classes"><button data-cls="" aria-pressed="${!clsOn}">All</button>${Object.entries(CLASSES).map(([k, q]) => `<button data-cls="${k}" aria-pressed="${k === clsOn}" title="${q.name}: ${q.s}" aria-label="${q.name}: ${q.s}">${ic(q.ic)}</button>`).join('')}${clsOn ? `<button class="say" data-info="cl:${clsOn}" data-k="cl${clsOn}"><b>${CLASSES[clsOn].name}</b><span>${CLASSES[clsOn].s}</span></button>` : ''}</nav>`;
// Màn hẹp không đủ chỗ cho cả hàng nút: một nút dính ở đầu dải tướng, bấm để đổi lớp lần lượt
const clsTurn = () => { const K = ['', ...Object.keys(CLASSES)], nx = K[(K.indexOf(clsOn) + 1) % K.length]; return `<button class="clsq" data-cls="${nx}" data-turn="1" aria-label="Showing ${clsOn ? CLASSES[clsOn].name : 'all heroes'}. Tap for ${nx ? CLASSES[nx].name : 'all heroes'}">${clsOn ? ic(CLASSES[clsOn].ic) : '<b>All</b>'}<i>${Object.keys(CLASSES).map(q => `<u class="${q === clsOn ? 'on' : ''}"></u>`).join('')}</i></button>`; };
function takeCls(k, turn) { // lọc xong thì đứng ngay ở tướng đầu tiên của lớp đó mà mình có
  clsOn = k; S.buy(); const L = clsHeroes(); if (!L.includes(chosen)) { chosen = L.find(ownsHero) || L[0]; setStage('pick', chosen); } drawMenu(); $('menu').querySelector('.chars').scrollLeft = 0; $('menu').querySelector(turn ? '.clsq' : `.clsn [data-cls="${k}"]`).focus({ preventScroll: true });
}
const clsTag = id => { const k = classOf(id); return `<button class="clst" data-info="cl:${k}" data-k="ct${k}">${ic(CLASSES[k].ic)}${CLASSES[k].name}</button>`; };
function clsInfo(k) {
  const q = CLASSES[k], r = G.phase === 'menu' ? { char: classOf(chosen) === k ? chosen : q.L[0], moon: nightOn(chosen) ? 1 : 0 } : G.run;
  return `${img(q.ic, 130)}<h2>${q.name}</h2><p>${q.s}</p><div class="tlist">${classSkills(k).map(s => { const o = SKILLS[s]; return `<div>${img(o.ic, 100)}<span><b>${o.name}</b>${o.t(o.v[0], r)}</span></div>`; }).join('')}</div><div class="with">${q.L.map(h => ic(h, CHARS[h].name)).join('')}</div>`;
}

/* ---------- hình ---------- */
const badge = (bg, dk, ...L) => [[bg, 'M0 -46L38 -32V6C38 28 18 40 0 47C-18 40 -38 28 -38 6V-32Z', 7], [dk, 'M0 -38L-31 -27V5C-31 23 -15 33 0 39Z', 0], ...L];
Object.assign(ART, {
  cl_brawl: badge('#f0603a', '#d84a2a', ['#ffe0b8', 'M-24 -10Q-24 -18 -17 -18Q-12 -18 -11 -14Q-9 -21 -3 -21Q3 -21 4 -15Q7 -19 12 -18Q17 -17 18 -11Q24 -11 24 -4V8Q22 22 4 23H-6Q-22 20 -24 6Z', 5], [N, 'M-11 -13V-2M4 -14V-2M18 -10V0', 4], [N, 'M-22 6Q-8 0 2 8', 4]),
  cl_far: badge('#3a9ad8', '#2a80c0', ['#fff6dc', el(0, 0, 25), 5], ['#e0402e', el(0, 0, 16), 0], ['#fff6dc', el(0, 0, 8.5), 0], ['#ffd23f', 'M-6 4L24 -26L22 -34L34 -40L38 -28L30 -22L2 12Z', 4]),
  cl_spell: badge('#9a5ae0', '#8246c8', ['#ffd23f', star(4, 30, 9, 0, 0), 5], ['#fffbe0', star(4, 13, 5, 0, 0), 0], ['#ffffff', el(-20, -20, 4), 0], ['#ffffff', el(20, 18, 4), 0]),
  cl_squad: badge('#4fae52', '#3c9442', ['#ffe0b8', el(-16, -8, 9), 4], ['#ffe0b8', el(16, -8, 9), 4], ['#fff6dc', 'M-30 20Q-28 4 -16 4Q-6 4 -4 14V22Z', 4], ['#fff6dc', 'M30 20Q28 4 16 4Q6 4 4 14V22Z', 4], ['#ffd8a8', el(0, -12, 12), 5], ['#ffd23f', 'M-19 27Q-18 4 0 4Q18 4 19 27Z', 5]),
  cl_time: badge('#e8a828', '#d09018', ['#fff6dc', rr(-7, -37, 14, 12, 3), 4], ['#fffbe8', el(0, 3, 25), 6], [N, 'M0 3V-13M0 3L11 10', 6], ['#e0402e', el(0, 3, 4), 0]),
  k_crowd: [['#c8743a', el(-26, 4, 13, 15), 5], ['#c8743a', el(26, 4, 13, 15), 5], [INK, el(-22, 2, 3), 0], [INK, el(22, 2, 3), 0], ['#9ab4cc', 'M0 -40L30 -28V6C30 26 14 38 0 45C-14 38 -30 26 -30 6V-28Z', 7], ['#d0e0ee', 'M0 -31L-22 -22V6C-22 20 -11 29 0 35Z', 0], ['#ff7a4a', star(5, 15, 6.5, 0, 0, -1.57), 4]],
  k_shove: [['#ffd23f', star(10, 47, 30), 6], ['#fff3a0', star(10, 34, 22), 0], ['#ffd8a8', 'M-19 -4V-22Q-19 -27 -14 -27Q-10 -27 -9 -22V-28Q-9 -33 -4 -33Q1 -33 1 -28V-23Q2 -28 7 -28Q11 -28 11 -22V-14Q12 -19 17 -18Q21 -17 21 -11V10Q18 30 0 30Q-14 30 -22 14L-30 2Q-32 -4 -27 -6Q-23 -7 -19 0Z', 5], [N, 'M-9 -20V-4M1 -22V-4M11 -14V-3', 3.5]],
  k_hug: [['#e8465a', 'M0 40C-44 14 -46 -8 -36 -24C-26 -36 -8 -34 0 -18C8 -34 26 -36 36 -24C46 -8 44 14 0 40Z', 7], ['#ff94a0', 'M-32 -10C-30 -24 -20 -27 -13 -23C-23 -18 -25 -10 -26 0Z', 0], ['#ffd8a8', 'M-42 2Q-30 26 2 20Q10 18 9 11Q6 6 -4 8Q-24 10 -32 -4Z', 5], ['#ffd8a8', 'M42 2Q34 30 8 30Q0 29 1 22Q4 17 12 18Q26 16 32 -4Z', 5]],
  k_far: [['#8fd0f0', 'M-46 34Q-20 14 4 22Q28 28 46 14V44H-46Z', 6], ['#fff6dc', el(24, -16, 21), 6], ['#e0402e', el(24, -16, 13), 0], ['#fff6dc', el(24, -16, 6), 0], [N, 'M-42 30Q-24 -26 20 -17', 6, '#ffd23f'], ['#ffd23f', 'M12 -26L28 -16L12 -7Z', 4]],
  k_room: [['#bfe8f8', 'M-14 -34Q-2 -46 12 -36Q28 -40 34 -26Q48 -20 42 -4Q46 12 30 16Q22 28 6 22Q-10 30 -22 18Q-38 16 -36 0Q-46 -14 -32 -24Q-28 -36 -14 -34Z', 6], ['#eafaff', el(-10, -14, 14, 9), 0], [N, 'M-46 30H10Q22 30 20 40Q17 47 9 43M-34 40H-10', 6, '#5fb0d8'], [N, 'M-8 0Q4 8 16 0', 5]],
  k_exit: [['#4fae52', rr(-42, -42, 56, 84, 6), 6], ['#2f7a3a', rr(-33, -33, 38, 75, 3), 0], ['#ffd23f', el(-2, 4, 4), 3], ['#fff6dc', 'M-22 -8H16V-24L46 2L16 28V12H-22Z', 6]],
  k_fast: [['#9a5ae0', el(0, 0, 44), 7], ['#b87af0', 'M-34 -18Q-24 -36 0 -37Q-20 -26 -26 -8Z', 0], ['#ffd23f', 'M-26 -20L2 0L-26 20Z', 5], ['#ffd23f', 'M2 -20L32 0L2 20Z', 5]],
  k_glow: [['#7a3ac8', star(8, 47, 30, 0, 0, .39), 6], ['#d08aff', star(8, 34, 22), 0], ['#ffe8ff', el(0, 0, 17), 5], ['#ffd23f', star(4, 13, 4.5), 0]],
  k_side: [['#d8f0f8', 'M-12 -44H12V-36H8V-18L30 24Q36 42 18 43H-18Q-36 42 -30 24L-8 -18V-36H-12Z', 7], ['#c05af0', 'M-15 2H15L27 26Q30 37 17 37H-17Q-30 37 -27 26Z', 0], ['#8fe04a', el(-9, 22, 6), 0], ['#ffd23f', el(9, 14, 4.5), 0], ['#ff7a4a', el(8, 28, 5), 0], ['#8fe04a', el(26, -30, 7), 4], ['#ffd23f', el(-28, -22, 5.5), 4]],
  k_team: [['#4fae52', 'M-46 -8L-26 -24L-8 -10L-18 16L-34 20Z', 5], ['#3a80c8', 'M46 -8L26 -24L8 -10L18 16L34 20Z', 5], ['#ffd8a8', 'M-26 -10Q-10 -22 4 -12L26 6Q30 14 22 18Q16 28 6 24Q-4 30 -10 20Q-22 18 -20 6Z', 6], [N, 'M4 -12L-6 2Q0 8 10 -2L24 12M8 22L2 14M-2 24L-8 16', 4]],
  k_bring: [['#ffd8a8', el(-10, -20, 16), 6], ['#4fae52', 'M-40 40Q-38 0 -10 0Q18 0 20 40Z', 6], ['#ffd23f', 'M20 -40H32V-28H44V-16H32V-4H20V-16H8V-28H20Z', 5], [INK, el(-12, -21, 2.6), 0], [INK, el(-1, -21, 2.6), 0]],
  k_moral: [['#e8465a', 'M-16 -8L26 -34V28L-16 4Z', 6], ['#ffb0b8', 'M-10 -7L20 -25V-14L-10 0Z', 0], ['#fff6dc', rr(-38, -12, 24, 20, 5), 6], ['#c8742a', 'M-32 8H-18L-14 32H-26Z', 5], [N, 'M36 -18L46 -26M38 -2H49M36 14L46 22', 6, '#ffd23f']],
  k_beat: [['#fff6dc', el(0, 4, 40), 7], ['#ffd23f', 'M0 4V-28A32 32 0 0 1 30 -8Z', 0], [N, 'M0 4V-22M0 4L20 -8', 7], ['#e0402e', el(0, 4, 6), 4], ['#e8a828', rr(-9, -49, 18, 13, 4), 5], [INK, el(0, 36, 2.6), 0], [INK, el(-31, 4, 2.6), 0], [INK, el(31, 4, 2.6), 0]],
  k_miss: [['#ffe0b8', el(-12, 4, 25, 29), 6], [INK, el(-14, -2, 4, 5), 0], [INK, el(3, -2, 4, 5), 0], [N, 'M-12 16Q-5 10 3 16', 5], ['#8fe0ff', 'M-34 -24Q-28 -14 -34 -10Q-41 -14 -34 -24Z', 3], ['#c8d4e0', 'M12 -46L44 -22L36 -14L6 -36Z', 5], [N, 'M-20 -46L0 -42M30 4L42 4M28 18L38 22', 5, '#8ff0d0']],
  k_clean: [['#8fd8f0', 'M0 -46C26 -14 34 2 34 16C34 34 18 45 0 45C-18 45 -34 34 -34 16C-34 2 -26 -14 0 -46Z', 7], ['#d8f6ff', 'M-22 14Q-20 -4 -8 -18Q-12 4 -12 18Q-14 28 -20 24Z', 0], ['#fffbe0', star(4, 19, 6, 8, 12), 4]],
});
