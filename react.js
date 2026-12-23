// Phản ứng: hai hiệu ứng xấu gặp nhau trên cùng một con quái thì sinh chuyện. Xem ở sổ Recipes.
const REACT = {
  boom: { name: 'Toxic Boom', s: 'Explodes and hurts everyone near', a: 'burn', b: 'poison', ic: 'phao', c: '#9be05a' },
  wire: { name: 'Live Wire', s: 'Lightning jumps to 4 more', a: 'shock', b: 'bleed', ic: 'wire', c: '#8fdcff' },
  tar: { name: 'Hot Tar', s: 'The ground catches fire', a: 'burn', b: 'slow', ic: 'tarpit', c: '#ff9a3d' },
  tea: { name: 'Bitter Tea', s: 'Heals you 1 HP', a: 'poison', b: 'bleed', ic: 'timmau', c: '#ff8fa8' },
  cling: { name: 'Static Cling', s: 'Drags everyone near into a pile', a: 'shock', b: 'slow', ic: 'clump', c: '#c79bff' },
  crack: { name: 'Hot Crack', s: 'Loses 12% of max HP', a: 'burn', b: 'stun', ic: 'cracked', c: '#ffd23f' },
};
ART.i_react = [['#e8f6ff', 'M-12 -44H12V-14L36 28C42 40 34 46 26 46H-26C-34 46 -42 40 -36 28L-12 -14Z', 7], ['#ff6ab8', 'M-19 8H19L30 28C34 38 30 40 24 40H-24C-30 40 -34 38 -30 28Z', 0], ['#ffd0ea', 'M-12 18A5 5 0 1 1 -12 28A5 5 0 1 1 -12 18ZM8 24A4 4 0 1 1 8 32A4 4 0 1 1 8 24Z', 0], ['#8a6a4a', 'M-18 -46H18V-36H-18Z', 5]];
ART.wire = [['#8fdcff', 'M-6 -46L-34 -2H-14L-24 24L6 -12H-12L8 -46Z', 5], ['#5fc6ff', 'M24 -34L4 0H18L6 44L42 -8H26L38 -34Z', 5]];
ART.clump = [['#7a4fc0', 'M0 -44A44 44 0 1 1 -1 -44Z', 7], ['#c79bff', 'M0 -26A26 26 0 1 1 -1 -26Z', 0], ['#fff3da', 'M0 -12A12 12 0 1 1 -1 -12Z', 0], ['#ffe15a', 'M-46 -30L-24 -22L-30 -14ZM46 30L24 22L30 14ZM30 -46L22 -24L14 -30ZM-30 46L-22 24L-14 30Z', 5]];
ART.cracked = [['#e8a070', 'M-38 -20C-30 -44 30 -44 38 -20C46 10 30 42 0 44C-30 42 -46 10 -38 -20Z', 7], ['#ff5a2e', 'M4 -40L-10 -14L6 -6L-12 18L2 22L-4 42L14 14L0 10L18 -12L2 -18L16 -38Z', 4], ['#ffe15a', 'M4 -28L-2 -16L10 -10L-4 12L8 14L4 26L10 14L2 10L14 -12L4 -18Z', 0]];
ART.tarpit = [['#3a2a3a', 'M-46 26C-46 8 -20 12 0 10C24 8 46 10 46 28C46 44 20 42 0 44C-24 46 -46 44 -46 26Z', 7], ['#ff7a2e', 'M-22 26C-30 4 -10 -6 -8 -40C10 -28 8 -14 14 -10C18 -14 18 -20 18 -24C32 -8 30 14 20 26C10 34 -14 34 -22 26Z', 7], ['#ffd23f', 'M-8 26C-14 12 0 6 2 -8C12 4 14 18 8 26C4 30 -4 30 -8 26Z', 0], ['#7a5a7a', 'M-36 24C-34 18 -28 18 -26 18C-30 22 -32 24 -36 28Z', 0]];
const RE_IC = { burn: ['hoama', 'Burn'], poison: ['e_poison', 'Poison'], shock: ['e_shock', 'Shock'], bleed: ['e_bleed', 'Bleed'], slow: ['e_slow', 'Slow'], stun: ['e_stun', 'Stun'] };
function reacted(e, k) { // lần đầu gặp phản ứng nào thì hiện tên cho biết
  e.rxT = W.time + 1.1; const first = !META.st.react?.[k]; flag('react', k); if (first || W.time - (W.rxSay || -9) > 6) { W.rxSay = W.time; say(e.x, e.y - e.f.size * .6, REACT[k].name + '!', REACT[k].c, 1); }
}
function react(e, q) { // q: hiệu ứng vừa dính
  if (e.dead) return;
  if (e.burn > 0 && e.psn >= 2) { // cháy gặp độc: nổ, tiêu hết cả hai
    const n = e.psn * (e.psnD || 1) * 5 * (1 + W.s.rx); e.psn = 0; e.burn = 0; W.fx.push({ k: 'flash', x: e.x, y: e.y, r: 62, t: .14, T: .14 }); ring(e.x, e.y, 84, '#9be05a', .32); puff(e.x, e.y, '#9be05a', 10); S.boom(); jolt(4); tally('chem'); reacted(e, 'boom');
    for (const f of W.foes) if (!f.dead && hyp(f.x - e.x, f.y - e.y) < 84 + f.r) hurtFoe(f, n, 0, 0, { dot: 1, c: '#c4f09c', big: 1 }); return;
  }
  if (e.rxT > W.time) return;
  if ((q === 'shock' || q === 'bleed') && e.shk > 0 && e.bld > 0) { // điện gặp máu: sét nhảy sang 4 con gần nhất
    e.shk = 0; e.bld = 0; reacted(e, 'wire'); const seen = new Set([e]), n = 9 * ultD() * (1 + W.s.rx); let a = e; S.crit(); hurtFoe(e, n, 0, 0, { dot: 1, c: '#c8f0ff' });
    for (let i = 0; i < 4; i++) { const f = nearest(a.x, a.y, 210, seen); if (!f) break; seen.add(f); W.fx.push({ k: 'zap', pts: [[a.x, a.y - 8], [f.x, f.y - 8]], x: a.x, y: a.y, t: .2, T: .2 }); hurtFoe(f, n, 0, 0, { dot: 1, c: '#c8f0ff' }); a = f; }
  } else if ((q === 'shock' || q === 'slow') && e.shk > 0 && e.slow > 0 && W.time > (W.clingT || 0)) { // điện gặp chậm: hút cả đám lại
    W.clingT = W.time + .8; e.shk = 0; reacted(e, 'cling'); ring(e.x, e.y, 150, '#c79bff', .3); for (const f of W.foes) if (f !== e && !f.dead && !f.f.boss) { const x = e.x - f.x, y = e.y - f.y, l = hyp(x, y); if (l < 170 && l > 20) { const v = Math.min(520, l * 4.5) * (f.f.champ ? .3 : 1); f.kx = x / l * v; f.ky = y / l * v; } }
  } else if ((q === 'burn' || q === 'stun') && e.burn > 0 && e.star && e.ice > 0 && !e.f.boss) { // nóng quá rồi khựng: nứt
    e.burn = 0; reacted(e, 'crack'); puff(e.x, e.y, '#ffb05a', 7); W.fx.push({ k: 'star', x: e.x, y: e.y, r: e.r * 1.8, a: rnd(TAU), t: .16, T: .16 }); hurtFoe(e, (e.hp0 * (e.f.champ ? .03 : .12) + 6 * ultD()) * (1 + W.s.rx), 0, 0, { dot: 1, c: '#ffd23f', big: 1 });
  } else if ((q === 'burn' || q === 'slow') && e.burn > 0 && e.slow > 0 && W.zones.length < 40) { reacted(e, 'tar'); e.slow = 0; W.zones.push({ x: e.x, y: e.y + e.r * .4, r: 52, t: 2, tick: .1, dmg: 2.6 * ultD() * (1 + W.s.rx) }); puff(e.x, e.y, '#ff9a3d', 5); }
  else if ((q === 'poison' || q === 'bleed') && e.psn >= 2 && e.bld >= 2 && W.time > (W.teaT || 0) && W.p.hp < W.s.hp) { W.teaT = W.time + 1.5; e.psn = 0; e.bld = 0; reacted(e, 'tea'); heal(1); ring(e.x, e.y, 40, '#ff8fa8', .25); }
}
const fxHave = r => { const s = stats(r), h = new Set(r.weapons.map(w => WEAPONS[w.id].fx?.[0]).filter(Boolean)); for (const q of ['burn', 'poison', 'stun']) if (s[q] > 0) h.add(q); return h; };
const reactsWith = (q, have) => Object.entries(REACT).filter(([, x]) => x.a === q && have.has(x.b) || x.b === q && have.has(x.a)).map(x => x[0]); // q ráp với những gì đang có thì ra phản ứng nào
const reactNote = id => { const q = WEAPONS[id].fx?.[0], r = G.run; if (!q) return ''; const L = r ? reactsWith(q, fxHave(r)) : []; return L.map(k => { const x = REACT[k], o = x.a === q ? x.b : x.a; return note(x.ic, x.name, `With your ${RE_IC[o][1]}<span class="lg">: ${x.s[0].toLowerCase() + x.s.slice(1)}</span>`); }).join(''); };
const reactHTML = () => { const got = META.st.react || {}, cell = k => `<div class="slot" role="img" aria-label="${RE_IC[k][1]}">${img(RE_IC[k][0], 100)}</div>`; return `<h2>Reactions</h2>${Object.entries(REACT).map(([k, q]) => `<article class="ach"><div class="mix">${cell(q.a)}<i>+</i>${cell(q.b)}<i>=</i><div class="slot ${got[k] ? 'lv3' : 'dark'}">${img(q.ic, 100)}</div></div><b>${got[k] ? q.name : '???'}</b><p>${got[k] ? q.s : `${RE_IC[q.a][1]} + ${RE_IC[q.b][1]}`}</p></article>`).join('')}<h2>Fusions</h2>`; };
