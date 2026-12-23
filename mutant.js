// Biến dị: thỉnh thoảng một con quái thường ra sân với một tật lạ, khó hơn nhưng rớt nhiều ngọc. Danger và Endless thì gặp nhiều hơn.
const MUTS = {
  big: { name: 'Overgrown', s: 'Huge, slow and hits hard', ic: 'm_big', c: '#ff8a3a' },
  quick: { name: 'Overcaffeinated', s: 'Runs much faster', ic: 'cafe', c: '#ffe15a' },
  shell: { name: 'Bubble-Wrapped', s: 'The first 4 hits do nothing', ic: 'm_shell', c: '#8fdcff' },
  twin: { name: 'Copycat', s: 'Two small ones pop out', ic: 'm_twin', c: '#c79bff' },
  medic: { name: 'Team Medic', s: 'Heals monsters around it', ic: 'm_medic', c: '#7fe08a' },
  bomb: { name: 'Sore Loser', s: 'Blows up after falling', ic: 'm_bomb', c: '#ff5a5a' },
};
Object.assign(ART, {
  m_big: [['#ff8a3a', 'M0 -46L34 -10H14V46H-14V-10H-34Z', 7], ['#ffd0a0', 'M-4 -30L-18 -16H-6V34H-10', 0]],
  m_shell: [['#8fdcff', 'M0 -42A42 42 0 1 1 -1 -42Z', 7], ['#d8f4ff', 'M0 -30A30 30 0 1 1 -1 -30Z', 0], ['#ffffff', 'M-22 -14C-20 -24 -10 -28 -4 -26C-12 -20 -14 -16 -16 -8Z', 0]],
  m_twin: [['#a06be0', 'M-20 -26A18 18 0 1 1 -21 -26ZM-44 38C-44 14 4 14 4 38Z', 6], ['#d9b8ff', 'M22 -34A18 18 0 1 1 21 -34ZM-4 34C-4 8 46 8 46 34Z', 6]],
  m_medic: [['#4fbf6a', 'M-14 -42H14V-14H42V14H14V42H-14V14H-42V-14H-14Z', 7], ['#c4f0c8', 'M-6 -34H2V-6H-34V2H-36V-8H-8Z', 0]],
  m_bomb: [['#3a3040', 'M-6 -20A32 32 0 1 1 -7 -20Z', 7], ['#7a6a88', 'M-20 -4C-16 -12 -10 -12 -6 -10C-14 -6 -16 0 -18 6Z', 0], ['#c89a5a', 'M8 -24L20 -40L28 -34L16 -16Z', 5], ['#ffd23f', 'M26 -46L32 -38L42 -38L36 -30L38 -20L28 -26L20 -22L22 -32Z', 4]],
});
const mutF = e => { const f = foeKind(e.id), k = e.mut === 'big' ? 1.5 : e.mini ? .72 : 1; return k === 1 ? f : { ...f, size: f.size * k, r: f.r * (k > 1 ? 1.4 : .8) }; };
function mutChance(r) { const w = r.wave; return W.boss ? 0 : hasTwist('freaks') ? .8 : Math.min(.2, (w >= 3 ? .03 : 0) + (w >= 1 ? r.danger * .012 : 0) + (r.endless ? Math.max(0, w - LAST) * .02 : 0)); }
function mutate(e, id) {
  const f = e.f; if (!id && (e.mut || Math.random() >= mutChance(G.run) || W.foes.filter(q => q.mut).length > (hasTwist('freaks') ? 40 : 5))) return; if (f.boss || f.elite || f.champ || f.prize || f.steal || f.split || f.mind || f.guard || f.egg || e.id === 'mochi0') return;
  e.mut = id || pick(Object.keys(MUTS)); if (e.mut === 'big') { e.f = mutF(e); e.r = e.f.r; e.hp0 *= 2.6; e.sp *= .82; e.dmg *= 1.3; } if (e.mut === 'quick') { e.sp *= 1.5; e.hp0 *= .85; } if (e.mut === 'shell') e.bub = 4; if (e.mut === 'medic') { e.hp0 *= 1.5; e.mt = 1; } e.hp = e.hp0;
  ring(e.x, e.y, 60, MUTS[e.mut].c, .35); if (!META.st.mut?.[e.mut] || Math.random() < .3) say(e.x, e.y - e.f.size * .7, MUTS[e.mut].name + '!', MUTS[e.mut].c, 1);
}
function popBub(e) { e.bub--; e.flash = .06; ring(e.x, e.y, e.r * 1.6, '#c8f0ff', .2); if (!quiet('bub', .05)) tone(900 + e.bub * 160, 1500 + e.bub * 160, .06, 'sine', .05); if (!e.bub) { puff(e.x, e.y, '#c8f0ff', 9); say(e.x, e.y - e.f.size * .6, 'Pop!', '#c8f0ff', 1); } }
function stepMut(e, dt) { // y tá: cứ 1,4 giây chữa cho đám xung quanh
  if (e.mut !== 'medic' || e.ice > 0 || (e.mt -= dt) > 0) return; e.mt = 1.4; let n = 0; for (const q of W.foes) if (q !== e && !q.dead && !q.f.boss && q.hp < q.hp0 && hyp(q.x - e.x, q.y - e.y) < 150) { q.hp = Math.min(q.hp0, q.hp + q.hp0 * (q.f.champ ? .02 : .15)); n++; puff(q.x, q.y - q.r, '#7fe08a', 2); } if (n) ring(e.x, e.y, 150, '#7fe08a', .3);
}
function mutFall(e) {
  if (!e.mut || e.pal) return; tally('mutants'); flag('mut', e.mut); const n = 3, v = (3 + 1.1 * Math.min(12, G.run.wave)) / n; for (let i = 0; i < n; i++) W.drops.push({ id: 'ngoc', x: e.x, y: e.y, v, vx: Math.cos(i / n * TAU + e.wob) * 150, vy: Math.sin(i / n * TAU + e.wob) * 150, t: 0 });
  if (e.mut === 'bomb') danger(e.x, e.y, 84, .85, e.dmg * 1.4, { foe: 1, by: e.id });
  if (e.mut === 'twin' && !W.over) for (const s of [-1, 1]) { spawnFoe(e.id, e.x + s * 18, e.y); const q = W.foes[W.foes.length - 1]; q.mini = 1; q.f = mutF(q); q.r = q.f.r; q.hp = q.hp0 = e.hp0 * .4; q.down = .24; q.kx = s * 280; q.ky = rnd(-90, 90); }
}
function drawMutUnder(e) { const m = MUTS[e.mut], y = e.y + e.f.size * .44; cx.globalAlpha = .3; cx.fillStyle = m.c; cx.beginPath(); cx.ellipse(e.x, y, e.r + 11, (e.r + 11) * .42, 0, 0, TAU); cx.fill(); cx.globalAlpha = .9; cx.strokeStyle = m.c; cx.lineWidth = 3; cx.stroke(); cx.globalAlpha = 1; }
function drawMutOver(e) {
  if (e.bub > 0) { const r = e.f.size * .56 + (calm ? 0 : Math.sin(W.time * 5 + e.wob) * 2); cx.globalAlpha = .28; cx.fillStyle = '#bfeaff'; cx.beginPath(); cx.arc(e.x, e.y, r, 0, TAU); cx.fill(); cx.globalAlpha = .95; cx.strokeStyle = '#e8f8ff'; cx.lineWidth = 1.5 + e.bub; cx.stroke(); cx.globalAlpha = 1; }
  put(MUTS[e.mut].ic, 24, e.x, e.y - e.f.size * .62 - 8 + (calm ? 0 : Math.sin(W.time * 4 + e.wob) * 3));
}
const mutHTML = () => { const got = META.st.mut || {}; return `<h2>Mutants</h2>${Object.entries(MUTS).map(([k, q]) => `<article class="ach foe ${got[k] ? '' : 'dark'}">${img(q.ic, 100)}<div><b>${got[k] ? q.name : '???'}</b><p>${got[k] ? q.s : 'Shows up in later waves'}</p></div></article>`).join('')}`; };
