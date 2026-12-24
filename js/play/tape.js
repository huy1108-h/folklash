// Đợt 141, Duct Tales: mở rộng cách ghép vũ khí.
// 1) Ghép ba (Triple Threat): món hợp thể ghép tiếp với một món gốc mới, khai báo tri: 1 trong WEAPONS (data.js). Món ghép ba ăn được mọi nguyên liệu của nó để lên cấp.
// 2) Băng keo: hạ xong tinh anh thì được một cuộn (run.tape). Dán hai món bất kỳ vào một ô: món chính (w) và món phụ (w.tp), món phụ đánh kèm với SIDE sức mạnh.
// Món phụ là một vũ khí đủ thứ (cấp, độ hiếm, sticker) nhưng không có món phụ của riêng nó. Trong trận nó là g.sub của món chính, không nằm trong W.guns.
const SIDE = .6;
const arms = r => r.weapons.flatMap(w => w.tp ? [w, w.tp] : [w]); // mọi món đang có, kể cả món phụ
const hostOf = t => G.run.weapons.find(w => w.tp === t); // món phụ này đang dán vào ai
const armAt = k => { const w = G.run.weapons[parseInt(k)]; return String(k).endsWith('t') ? w?.tp : w; }, armKey = w => { const i = G.run.weapons.indexOf(w); return i < 0 ? G.run.weapons.indexOf(hostOf(w)) + 't' : String(i); }; // '3' là món thứ ba, '3t' là món phụ của nó

/* ---------- ăn nhau và hợp thể ---------- */
const mates = w => G.run.weapons.filter(o => o !== w && o.tp !== w && grows(w, o));
const eaters = w => arms(G.run).filter(o => o !== w && o !== w.tp && (o.id !== w.id || !G.run.weapons.includes(o)) && grows(o, w)); // món đang chờ ăn w: món hợp thể, hay món phụ cùng loại
function partners(w) { // mỗi món ra lò một dòng: ghép với món cấp cao nhất
  const L = {}; if (w.lv < 2 || !G.run.weapons.includes(w)) return []; for (const o of G.run.weapons) { const id = o !== w && o.lv >= 2 && fusionOf(w.id, o.id); if (id && !(L[id]?.o.lv >= o.lv)) L[id] = { id, o }; } return Object.values(L).sort((a, b) => b.o.lv - a.o.lv || (WEAPONS[b.id].tri || 0) - (WEAPONS[a.id].tri || 0));
}

/* ---------- băng keo ---------- */
const tapeOk = r => !isTale(r) && !r.vil, canTape = (r, w) => !!w && !w.tp;
function winTape(r) { if (tapeOk(r)) r.tape = Math.min(9, (r.tape || 0) + 1); }
function tapeUp(i, j) {
  const r = G.run, a = r.weapons[i], b = r.weapons[j]; if (!r.tape || a === b || !canTape(r, a) || !canTape(r, b)) return; if (!--r.tape) delete r.tape; delete b.hy; a.tp = b; r.weapons.splice(j, 1); tally('taped'); syncHp(r); fresh = 'tape';
  if (!quiet('tape', .1)) { noise(2400, 5200, .34, .22, 1.8); noise(700, 300, .1, .2, 1, .3); } return a;
}
function tapeOff(i) { const r = G.run, w = r.weapons[i]; if (!w?.tp || r.weapons.length >= maxGuns(r)) return; r.weapons.push(w.tp); delete w.tp; syncHp(r); if (!quiet('tape', .1)) noise(5200, 1800, .3, .22, 1.8); return w; }
function loosen(t) { // món phụ rơi ra: còn ô thì về túi, hết ô thì bán
  const r = G.run; if (r.weapons.length <= maxGuns(r)) r.weapons.push(t); else { r.cash += sellPrice(t); keepSticker(t); }
}
function passTape(to, w) { const t = w.tp; if (!t) return; delete w.tp; if (to.tp || hostOf(to)) loosen(t); else to.tp = t; } // món mang băng keo bị ăn hay hợp thể thì món phụ theo món mới
function goodTape(w) { // bản lưu: món phụ lạ thì bỏ
  const t = w?.tp; if (t === undefined) return; if (!t || !Object.hasOwn(WEAPONS, t.id || '') || ![1, 2, 3, 4].includes(t.lv)) return void delete w.tp; delete t.tp; delete t.hy; goodRa(t); if (t.st && !Object.hasOwn(STICKERS, t.st)) delete t.st; if (t.sp !== undefined && !(splits(t) && [1, 2].includes(t.sp))) { delete t.sp; delete t.spw; }
}

/* ---------- trong trận ---------- */
const newGun = (w, i, more) => ({ ...w, i, t: rnd(.2, .8), a: 0, swing: 0, away: 0, ...more });
const makeGuns = run => run.weapons.map((w, i) => { const g = newGun(w, i); if (w.tp) g.sub = newGun(w.tp, i, { hy: w.hy, host: g }); return g; });
function fireGun(g, dt, o, mul = 1) { stepGun(g, dt, o, mul); if (g.sub) stepGun(g.sub, dt, o, mul * SIDE); }
const withSubs = L => L.some(g => g.sub) ? L.flatMap(g => g.sub ? [g.sub, g] : [g]) : L; // món phụ vẽ trước, nằm sau lưng món chính
const subPos = (g, o) => { const [x, y] = gunPos(g.host, o), s = Math.cos(g.host.a) < 0 ? 1 : -1; return [x + s * 9, y + 13]; };

/* ---------- giao diện ---------- */
Object.assign(ART, {
  i_tape: [['#8a92ac', el(-4, -2, 42), 7], ['#c8cede', el(-4, -2, 32), 0], ['#6a7088', el(-4, -2, 19), 6], ['#2a2438', el(-4, -2, 11), 0], ['#8a92ac', 'M30 14L48 40L40 36L36 48L30 40L24 50L4 38Q22 32 30 14Z', 6], [N, 'M-34 -14Q-28 -30 -12 -34', 5, '#ffffff']],
  tapeon: [['#aab2c8', 'M-44 -12L-38 -18L38 -14L44 -6L40 2L44 10L38 18L-38 14L-44 8L-40 -2Z', 6], [N, 'M-30 -8L30 -5M-30 5L30 8', 3, '#d8dcf0']],
});
const sideFace = w => w.tp ? `<span class="sidek" title="Sidekick: ${gunName(w.tp)}">${img(gunPic(w.tp), 60)}</span>` : '';
const tapeTile = r => r.tape ? `<button class="it tape" data-k="tp" data-info="T:" aria-label="Duct tape, ${r.tape}">${img('i_tape', 100)}<b>${r.tape}</b></button>` : '';
const eatBtn = (o, m, into) => `<button class="${into.gold ? 'gold' : ''}" data-merge="${armKey(o)}" data-with="${armKey(m)}"${into.show ? ` title="Into ${gunName(o)}"` : ''}>${ic('i_up')}Merge${into.show ? `<span class="into">${ic(gunPic(o), 'Into ' + gunName(o))}</span>` : ''}${keepsQuirk(o, m)}</button>`;
function mixBtns(w) { // nút hợp thể (mỗi công thức một nút) và nút ghép lên cấp
  const v = armKey(w), F = partners(w), m = mates(w)[0], E = eaters(w).slice(0, 3); let gold = !F.length;
  const fu = F.map((q, i) => `<button class="${i ? '' : 'gold'}" data-fuse="${v}" data-into="${q.id}" title="${WEAPONS[q.id].name}">${ic('i_fuse')}Fuse<span class="into">${ic(q.id, 'Into ' + WEAPONS[q.id].name)}</span></button>`).join('');
  const up = (m ? eatBtn(w, m, { gold }) : '') + E.map((o, i) => eatBtn(o, w, { gold: gold && !m && !i, show: 1 })).join(''); return [fu, up];
}
function sideRow(w) { // món phụ: một dòng dưới món chính
  const t = w.tp; if (!t) return ''; const r = G.run, shop = $('pause').hidden && G.phase === 'shop', m = shop && mates(t).find(o => o !== w), room = r.weapons.length < maxGuns(r);
  return `<div class="sidebox"><span class="slot lv${t.lv}${rarCls(t)}">${gunFace(t)}</span><span class="sdn"><b>ft. ${gunName(t)}</b><small>Sidekick, ${Math.round(SIDE * 100)}% power</small></span>${shop ? `<span class="sdb">${m ? eatBtn(t, m, { gold: 1 }) : ''}<button data-untape="${r.weapons.indexOf(w)}" ${room ? '' : 'disabled'} title="${room ? 'The tape is used up' : 'Needs a free slot'}">Untape</button></span>` : ''}</div>`;
}
function tapeInfo(r, a, b) { // chọn món chính, chọn món phụ, rồi dán
  const [i, j] = [a, b].map(k => k === '' || k === undefined || !canTape(r, r.weapons[+k]) ? -1 : +k), A = r.weapons[i], B = i === j ? null : r.weapons[j], key = (x, y) => `T:${x < 0 ? '' : x}:${y < 0 ? '' : y}`;
  const cell = (w, k, s) => `<span class="${w ? 'on' : ''}"><em>${s}</em>${w ? `<button class="slot lv${w.lv}${rarCls(w)}" data-info="${k}" aria-label="Put ${gunName(w)} back">${gunFace(w)}</button>` : '<i class="slot empty"></i>'}<small>${w ? gunName(w) : ''}</small></span>`;
  return `<div class="tpic">${img('i_tape', 130)}</div><h2>Duct Tape</h2><p>Two weapons, one slot. The sidekick fights at ${Math.round(SIDE * 100)}% power.</p><div class="recipe tapem">${cell(A, key(-1, j), 'Main')}<i>+</i>${cell(B, key(i, -1), 'Sidekick')}</div>
  <div class="slots">${r.weapons.map((w, n) => n === i || n === j ? '' : `<button class="slot lv${w.lv}${rarCls(w)}" ${canTape(r, w) ? `data-info="${A ? key(i, n) : key(n, j)}"` : 'disabled'} aria-label="${gunName(w)} level ${w.lv}">${gunFace(w)}</button>`).join('')}</div>
  <div class="row"><button class="gold" data-tape="${i},${j}" ${A && B ? '' : 'disabled'}>${ic('i_tape')}Tape it</button></div>`;
}
const recipeRow = f => { const [a, b] = WEAPONS[f].fuse, has = k => G.run?.weapons.some(w => w.id === k && w.lv >= 2) ? 'on' : '', cell = (k, c = '') => `<span class="${c}">${img(k, 100)}<small>${WEAPONS[k].name}</small></span>`; return `<div class="recipe">${cell(a, has(a))}<i>+</i>${cell(b, has(b))}<i>=</i>${cell(f, 'out')}</div>`; };
const recipe = id => { // công thức làm ra món này, và những món làm được từ nó
  const w = WEAPONS[id], L = [...(w.fuse ? [id] : []), ...FUSED.filter(k => WEAPONS[k].fuse.includes(id))]; if (!L.length) return ''; const eat = w.tri ? partsOf(id) : [];
  return L.map(recipeRow).join('') + (eat.length ? `<p class="hintp eats">Levels up by eating${eat.map(k => `<span title="${WEAPONS[k].name}">${img(k, 60)}</span>`).join('')}</p>` : L.some(k => k !== id) ? `<p class="hintp">Fuse both at ${stars(2)} or higher</p>` : '');
};

ACH.push({ id: 'taped', name: 'Duct Tales', s: 'Tape two weapons together', ic: 'i_tape', need: 1, val: s => s.taped || 0, coin: 40 },
  { id: 'tri', name: 'Triple Threat', s: 'Make a three-way fusion', ic: 'lash', need: 1, val: s => TRIPLES.filter(k => s.fuse?.[k]).length, coin: 120 });
