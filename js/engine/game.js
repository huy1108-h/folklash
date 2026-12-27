// Mô phỏng và vẽ trận đấu. Tâm sân là (0,0). Giao diện nằm trong ui.js.
const cv = document.getElementById('cv'), cx = cv.getContext('2d');
const R = CFG.R, TAU = Math.PI * 2;
const rnd = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a);
const pick = a => a[Math.floor(Math.random() * a.length)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const hyp = Math.hypot;
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const G = { phase: 'menu', paused: false, run: null, manual: false, mute: false };
const input = { keys: new Set(), stick: null, x: 0, y: 0 };
let W = null;

/* ---------- chỉ số ---------- */
const setCount = run => { const c = {}; for (const { id } of arms(run)) for (const q of setsOf(id)) c[q] = (c[q] || 0) + 1; return c; }; // món hợp thể tính vào cả hai hệ, món ghép ba có khi ba hệ; món dán kèm bằng băng keo cũng tính (tape.js)
const fuseLv = (a, b) => Math.ceil((a.lv + b.lv) / 2);
const setTier = n => n >= 6 ? 3 : n >= 4 ? 2 : n >= 2 ? 1 : 0;
function kit(run) { // thông số nội tại sau khi cộng tài năng
  const k = { ...who(run).k }; for (const t of run.talents) { const o = who(run).tal[t][2].k || {}; for (const q in o) k[q] = (k[q] || 0) + o[q]; } evoKit(run, k); classKit(run, k); return k;
}
function stats(run) {
  const s = { hp: CFG.baseHp, dmg: 1, as: 1, armor: 0, spd: 1, pick: 1, crit: .05, cash: 1, range: 1, regen: 0, leech: 0, burn: 0, low: 0, luck: 0, poison: 0, stun: 0, critD: 0, puff: 0, pig: 0, eye: 0, free: 0, lone: 0, stink: 0, potter: 0, bead: 0, star: 0, cookie: 0, rest: 0, rx: 0, happy: 0, slowmo: 0, lunch: 0, domino: 0, lixi: 0, dream: 0, trot: 0, dough: 0, shove: 0, dry: 0, itch: 0, paw: 0, tab: 0, coat: 0, nimb: 0 }, c = who(run), k = kit(run);
  const add = (o, n = 1) => { for (const q in o) s[q] += o[q] * n; };
  add(c.st); campAdd(run, add); add(run.boon || {}); for (const t of run.talents) add(c.tal[t][2].st || {}); for (const id in run.items) add(ITEMS[id].st, run.items[id]); for (const id of run.relics || []) add(RELICS[id].st || {}); gearAdd(run, add); evoAdd(run, add); frankAdd(run, s, k); dishAdd(run, add); pinAdd(run, add); buddyStat(run, s);
  const n = setCount(run); for (const q in n) { const t = setTier(n[q]); if (t) s[SETS[q].stat] += SETS[q].v[t - 1]; }
  if (k.grow) { s.dmg += k.grow * run.wave; s.hp += k.growHp * run.wave; }
  if (k.revenge) s.dmg += k.revenge * run.deaths;
  for (const id in run.skills) if (SKILLS[id].st) s[SKILLS[id].st] += SKILLS[id].v[run.skills[id] - 1];
  if (hasTwist('lucky', run)) s.crit += .25; if (hasTwist('zoom', run)) { s.spd += .15; s.as += .25; }
  s.dmg += s.lone * Math.max(0, 6 - run.weapons.length); if (hasTwist('glass', run)) s.dmg *= 1.4; tourAdd(run, s); if (k.noRegen || s.dry) s.regen = 0;
  s.spd += agile(run); if (run.swell) s.hp += run.swell; if (hasRelic('r_thorn', run)) s.hp *= .7; s.hp = hasTwist('paper', run) ? 14 : Math.max(10, Math.round(s.hp)); s.spd = Math.max(.5, s.spd); return s;
}

// Máu đi theo suốt ván. Máu tối đa tăng bao nhiêu thì máu hiện có cũng được cộng bấy nhiêu.
function syncHp(run) { const m = stats(run).hp; if (run.hp == null) run.hp = m; else if (m > run.max) run.hp += m - run.max; run.max = m; run.hp = clamp(Math.round(run.hp), 1, m); return run.hp; }
const mend = (run, q) => { syncHp(run); if (run.items.c_crown) return 0; const a = run.hp; run.hp = Math.min(run.max, run.hp + Math.round(run.max * q)); return run.hp - a; };

/* ---------- âm thanh ---------- */
let ac, out, hiss; const last = {};
const quiet = (k, gap) => { if (G.mute || !ac || G.manual) return true; const n = ac.currentTime; if (n - (last[k] || -1) < gap) return true; last[k] = n; return false; };
function tone(f, f2, t, type, v, at = 0) {
  if (!ac || G.mute) return; // máy không mở được âm thanh thì vẫn chơi bình thường
  const n = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain(), r = 1 + rnd(-.04, .04); o.type = type; o.frequency.setValueAtTime(f * r, n); o.frequency.exponentialRampToValueAtTime(f2 * r, n + t);
  g.gain.setValueAtTime(v, n); g.gain.exponentialRampToValueAtTime(.0001, n + t); o.connect(g).connect(out); o.start(n); o.stop(n + t);
}
function noise(f, f2, t, v, q = 1, at = 0) { // tiếng gió, tiếng va, tiếng nổ
  if (!ac || G.mute) return;
  const n = ac.currentTime + at, b = ac.createBufferSource(), p = ac.createBiquadFilter(), g = ac.createGain(); b.buffer = hiss; b.loop = true; p.type = 'bandpass'; p.Q.value = q; p.frequency.setValueAtTime(f, n); p.frequency.exponentialRampToValueAtTime(f2, n + t);
  g.gain.setValueAtTime(v, n); g.gain.exponentialRampToValueAtTime(.0001, n + t); b.connect(p).connect(g).connect(out); b.start(n, rnd(.5)); b.stop(n + t);
}
function sfx(f, f2, t, type = 'square', v = .05, gap = .05) { if (!quiet(type + f, gap)) tone(f, f2, t, type, v); }
const S = {
  coin: () => { // nhặt liên tiếp thì nốt cao dần
    if (quiet('coin', .035)) return; const n = ac.currentTime; S.n = n - (S.at || 0) < .7 ? Math.min(16, (S.n || 0) + 1) : 0; S.at = n; const f = 780 * 2 ** (S.n / 12); tone(f, f * 1.5, .09, 'sine', .06);
  },
  kill: () => { if (quiet('kill', .05)) return; tone(260, 60, .14, 'triangle', .12); noise(900, 300, .09, .12); },
  crit: () => { if (quiet('crit', .08)) return; tone(1500, 500, .1, 'triangle', .07); tone(110, 45, .16, 'sine', .22); noise(2600, 700, .08, .16); },
  hurt: () => { if (quiet('hurt', .1)) return; tone(170, 45, .25, 'sawtooth', .1); noise(400, 120, .2, .3); }, boom: () => { if (quiet('boom', .07)) return; tone(110, 28, .4, 'sine', .3); noise(700, 90, .35, .4, .7); },
  big: () => { if (quiet('big', .2)) return; tone(80, 24, .7, 'sine', .4); noise(500, 60, .6, .45, .6); }, buy: () => sfx(440, 880, .14, 'triangle', .1), up: () => { if (!quiet('up', .1)) [523, 784, 1046, 1568].forEach((f, i) => tone(f, f * 1.01, .35, 'triangle', .1, i * .07)); },
  lute: () => { if (!quiet('lute', .2)) [392, 494, 587].forEach((f, i) => tone(f, f * .98, .35, 'triangle', .08, i * .06)); }, win: () => { if (!quiet('win', .5)) [523, 659, 784, 1046].forEach((f, i) => tone(f, f, .25, 'triangle', .1, i * .12)); },
};
// Mỗi vũ khí một tiếng ra đòn
const FIRE = {
  katana: () => noise(2200, 6500, .11, .22, 2), nonla: () => noise(700, 1500, .22, .16, 3), phitieu: () => noise(4200, 7000, .05, .13, 4), riu: () => { noise(420, 900, .2, .24, 2); tone(120, 90, .1, 'sine', .08); },
  tre: () => { noise(500, 1300, .28, .28, 1.5); tone(210, 130, .07, 'triangle', .1); }, gay: () => { noise(900, 2600, .13, .18, 2); tone(300, 620, .12, 'triangle', .06); }, banhmi: () => { noise(1500, 500, .07, .24); tone(190, 110, .07, 'square', .03); },
  sung: () => { noise(2400, 300, .13, .38, .6); tone(240, 50, .1, 'square', .07); }, no: () => { tone(520, 140, .09, 'sawtooth', .05); noise(3200, 1500, .09, .13, 3); }, phao: () => { tone(300, 700, .16, 'sine', .07); noise(5000, 7000, .2, .06, 3); },
  slashlight: () => { noise(2200, 6500, .13, .22, 2); noise(400, 1400, .3, .16, 1); }, hatnarok: () => { noise(400, 1200, .35, .22, 2); tone(140, 90, .14, 'sine', .08); }, scaraken: () => { noise(4200, 7000, .05, .1, 4); tone(190, 260, .1, 'sawtooth', .025); },
  bamboom: () => { noise(500, 1300, .28, .24, 1.5); noise(6000, 900, .16, .2, .8); }, monkey: () => { noise(900, 2600, .16, .22, 2); tone(420, 120, .14, 'sawtooth', .06); }, zeppelin: () => [147, 220, 294].forEach((f, i) => tone(f, f * 1.02, .3, 'sawtooth', .035, i * .04)), newyear: () => { noise(2400, 300, .13, .3, .6); tone(500, 900, .12, 'triangle', .05); },
  bumer: () => noise(600, 1500, .24, .18, 3), lao: () => { noise(1200, 300, .16, .26, 1.5); tone(200, 90, .1, 'triangle', .08); }, bola: () => noise(500, 1100, .22, .16, 3), dieu: () => { noise(500, 1800, .3, .1, 2); tone(500, 760, .18, 'sine', .03); }, downunder: () => { noise(700, 1700, .24, .18, 3); noise(6000, 900, .12, .12, .8); }, harpoonado: () => noise(300, 900, .5, .22, 1.2),
  sauce: () => noise(1800, 500, .22, .1, .8), brolly: () => { noise(500, 1300, .16, .22, 1.6); tone(300, 520, .08, 'triangle', .06); }, cards: () => { noise(3000, 1200, .09, .12, 2.5); noise(2600, 1600, .06, .08, 2.5); }, voodoo: () => { tone(900, 300, .14, 'sine', .07); tone(1350, 500, .1, 'triangle', .03); }, poppers: () => { noise(1500, 300, .3, .24, .8); tone(220, 90, .16, 'triangle', .08); }, deadhand: () => { noise(2800, 900, .16, .15, 2.2); tone(300, 180, .16, 'sine', .06); },
  sticky: () => { noise(700, 300, .1, .16, 1); tone(180, 120, .08, 'sine', .08); }, tiki: () => { tone(160, 110, .16, 'square', .05); noise(600, 300, .12, .14, 1); }, anvil: () => tone(1100, 300, .45, 'sine', .035), yoyo: () => noise(800, 1700, .3, .13, 4), acme: () => tone(1000, 240, .5, 'sine', .045), tikitaka: () => { tone(200, 140, .16, 'square', .05); noise(900, 1700, .2, .12, 3); },
  pizza: () => { noise(900, 2000, .2, .16, 2); tone(260, 380, .08, 'triangle', .05); }, globe: () => { noise(700, 1500, .16, .12, 2); tone(1400, 1900, .14, 'sine', .03); }, frozenpizza: () => { noise(900, 2400, .22, .16, 2); tone(1300, 1800, .14, 'sine', .035); },
  chakram: () => noise(3000, 5200, .3, .1, 5), durian: () => { tone(110, 60, .18, 'sine', .14); noise(300, 700, .2, .14, 1.5); }, dep: () => { noise(1200, 500, .06, .3, 1); tone(420, 260, .06, 'square', .035); }, guong: () => { tone(1200, 1700, .2, 'sine', .05); noise(5000, 8000, .18, .06, 3); },
  duriangray: () => { tone(100, 55, .2, 'sine', .14); noise(2600, 5200, .3, .1, 4); }, soleflare: () => { noise(1200, 500, .06, .26, 1); tone(1200, 1700, .16, 'sine', .04); },
  dan: () => [294, 440].forEach((f, i) => tone(f, f * .97, .28, 'triangle', .08, i * .05)), bohung: () => tone(150, 230, .14, 'sawtooth', .035), bua: () => { noise(6000, 900, .16, .22, .8); tone(1300, 90, .16, 'sawtooth', .05); }, den: () => noise(350, 1100, .3, .16, 1.2),
};
// Tiếng trúng đòn theo hệ
const HIT = { ben: () => { noise(5200, 2200, .05, .14, 2); tone(880, 420, .05, 'triangle', .025); }, nang: () => { tone(150, 60, .1, 'sine', .2); noise(650, 250, .07, .2); }, ban: () => { noise(1900, 700, .05, .18); tone(240, 110, .05, 'square', .02); }, phep: () => tone(1050, 560, .08, 'sine', .05) };
const fireSound = id => { if (!quiet('f' + id, .07)) FIRE[id](); }, hitSound = id => { const q = WEAPONS[id]?.set || 'phep'; if (!quiet('h' + q, .045)) HIT[q](); };
function wakeAudio() {
  try {
    if (!ac) { ac = new (window.AudioContext || webkitAudioContext)(); const c = ac.createDynamicsCompressor(); out = ac.createGain(); setVol(); out.connect(c).connect(ac.destination); hiss = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = hiss.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    ac.resume();
  } catch { ac = null; }
}

/* ---------- lực đánh: khựng hình, rung, giật ---------- */
const lively = () => !calm && !G.still && !G.manual;
// Khựng một nhịp khi trúng đòn nặng. Không đứng hình hẳn (nhìn như máy bị giật) mà chậm lại thật sâu rồi trôi tiếp, xem tempo()
function freeze(t, gap = .3) { if (!lively() || W.time - (W.froze ?? -9) < gap) return; W.froze = W.time; W.stop = Math.max(W.stop, t); }
const jolt = n => { W.shake = Math.min(14, Math.max(W.shake, n)); };
const kick = (a, n) => { W.kx = clamp(W.kx + Math.cos(a) * n, -6, 6); W.ky = clamp(W.ky + Math.sin(a) * n, -6, 6); };
const FOECOL = { cuongthi: '#9fc7a8', matroi: '#6fd0ea', duyeu: '#a766c0', bingo: '#ff983a', wolf: '#a9cdec', mummy: '#e6d9b4', imp: '#ff7a2e', jotun: '#8fc8f0', anubis: '#ffc94d', dragon: '#ff5a2e', kappa: '#5fb85a', tide: '#5fd0e0', alebrije: '#ff7a3a', quetz: '#5fe0a0', chantinh: '#6fb45f', nhannguu: '#b5743c', rider: '#ff8a3a', golem: '#6fd8a0', tho: '#f0e6ff', terra: '#d0885a', terra0: '#d0885a', mochi: '#ffc0d0', mochi0: '#ffc0d0', magpie: '#3a5a9a', dokk: '#6f9af0', cerb: '#6a4a80', wheel: '#ff8a3a', banshee: '#b8e8f0', moai: '#a8a8b0', vip: '#ffb0b8', toad: '#ffc94d', holy: '#ff8a3a' };

/* ---------- wave thứ mấy thì có gì ---------- */
// 8 wave rồi tới trùm (số 8). Đánh tiếp sau trùm: cứ 5 wave lại một trùm, xoay vòng các map, càng lúc càng mạnh.
const LAST = CFG.waves.length, isBoss = w => w >= LAST && (w - LAST) % 5 === 0, isElite = w => w === 3 || w === 6 || w > LAST && (w - LAST) % 5 === 3, deep = w => Math.max(0, w - LAST);
const champOf = (run, i = 0) => { const L = champPair(run); return L[((run.seed || 0) + (run.wave === 6 ? 1 : run.wave > LAST ? run.wave : 0) + i) % L.length]; }; // mỗi map hai tinh anh riêng (maps/casts.js), mỗi ván một thứ tự
const waveTime = w => CFG.waves[w] || 40;
function bossMaps(run, w = run.wave) { if (run.rush) return [run.map]; const k = Object.keys(MAPS), n = deep(w) / 5, i = k.indexOf(run.map) + Math.floor(n); return run.danger >= 5 || n >= 2 ? [k[i % k.length], k[(i + 1) % k.length]] : [k[i % k.length]]; }
const bossOf = run => STORY[run.story]?.boss || MAPS[bossMaps(run)[0]].boss;
const omenOf = run => isBoss(run.wave) ? null : OMENS[run.omens?.[run.wave]] || null, omenIs = id => W.omen === OMENS[id];
const drawOmens = () => ({ 4: pick(Object.keys(OMENS)) }); // wave 5 bất ngờ, còn wave 3, 6, 8 thì chọn ở ngã ba (roads.js)
// Phần khó thêm của map và Danger lớn dần theo wave (cột cuối là trận trùm). Trước đợt 127 nó đổ xuống ngay từ đầu nên một nửa số ván thua chết ở wave 3–4. Wave ngay trước trùm còn đông thêm 20%, ở mọi mức.
const SWELL = [.45, .55, .65, .8, 1, 1.2, 1.32, 1.42, 1];
const plain = run => !(run.rush || isTale(run) || isTour(run)); // ván thường, Daily Tale, Endless; các chế độ kia có thang riêng
const swell = (run, v) => v > 1 && plain(run) ? 1 + (v - 1) * SWELL[Math.min(run.wave, 8)] : v;
const tough = run => { const d = run.danger || 0, n = deep(run.wave), q = run.rush?.n, page = STORY[run.story]; return { hp: swell(run, d >= 1 ? plain(run) ? 1.2 + .12 * d : 1.15 + .1 * d : 1) * 1.34 ** n * 1.1 ** Math.max(0, n - 7) * (RUSH_HP[q] || 1) * (page?.k || 1), dmg: swell(run, d >= 2 ? plain(run) ? 1.1 + .1 * d : 1.08 + .08 * d : 1) * 1.13 ** n * 1.05 ** Math.max(0, n - 7) * (RUSH_DMG[q] || 1) * (hasTwist('glass', run) ? 1.8 : 1) * (page?.d || 1), crowd: swell(run, d >= 3 ? 1.25 : 1) * (run.wave === LAST - 1 && plain(run) ? 1.2 : 1) * (1 + .04 * n) * (hasTwist('rush', run) ? 2.1 : hasTwist('big', run) ? .75 : 1), spd: Math.min(1.5, 1 + .025 * n) }; };

/* ---------- bắt đầu trận ---------- */
function startFight() {
  labelAll(G.run); hydSort(G.run); const run = G.run, boss = isBoss(run.wave), s = stats(run), sk = {}; syncHp(run); for (const id in run.skills) sk[id] = SKILLS[id].v[run.skills[id] - 1];
  W = { boss, omen: omenOf(run), sk, guardT: sk.guard ? 2 : 0, boltT: 2, fren: 0, frenT: 0, t: boss ? 0 : waveTime(run.wave), time: 0, s, k: kit(run), pin: pinKit(run), foes: [], marks: [], shots: [], bad: [], drops: [], fx: [], txt: [], zones: [], haz: [], terra: [], lavaT: 3, surfT: 5, surf: null, clones: [], hits: 0, gold: 0, thirstT: 0, spawnT: .3, shake: 0, stop: 0, slowT: 0, kx: 0, ky: 0, punch: 0, hurtT: 0, over: 0, got: 0, shotN: 0, perkT: 3, trailT: 0,
    p: { x: 0, y: boss ? 240 : 0, hp: run.hp, inv: 0, face: 1, walk: 0, still: 0, iai: 0, reg: 0 }, guns: makeGuns(run) };
  suitUp(run); W.dish = newDish(run); W.sky = newSky(run); if (run.room) return roomScene(); W.eye = s.eye; W.stinkT = .5; if (run.vil) { W.lavaT = W.surfT = 1e9; W.vil = newVil(); } else makeTerra(); W.bossHp = 0; if (boss) bossMaps(run).forEach((m, i, L) => { spawnFoe(L.length > 1 ? MAPS[m].boss : bossOf(run), L.length > 1 ? i * 300 - 150 : 0, -200); const e = W.foes[i]; e.hp = e.hp0 = CFG.bossHp * (plain(run) ? 1.3 : 1) * mapOf(run, m).bhp * tough(run).hp * .9 ** deep(run.wave) * (L.length > 1 ? i ? .45 : .8 : 1); e.dmg *= .95 ** deep(run.wave); e.t += i * 1.1; W.bossHp += e.hp; partyHat(e); });
  // Wave 4 có một Nhân ngưu, wave 7 có hai.
  if (isElite(run.wave)) for (let i = 0, n = (run.wave === 3 ? 1 : 2 + Math.floor(deep(run.wave) / 5)) * (run.danger >= 4 ? 2 : 1); i < n; i++) mark(champOf(run, i), 2 + 7 * i);
  if (omenIs('toads')) for (let i = 0; i < 4; i++) mark('toad', 2.5 + i * 6);
  startJob(); if (isStory(run)) W.job = startScene(); if (!run.vil) rollGang(run); startHol(run); startCrowd(run); if (W.k.grow && run.wave) act(W.p, 'grow', .7);
  W.juice = Math.min(ULT_NEED, (run.juice || 0) + ULT_NEED * (W.pin.juice + campJuice(run))); G.phase = 'fight'; G.paused = false;
}
// Đóng băng trận đang đánh để lưu lại, và dựng lại y như cũ: máu, giờ, quái, đạn địch, đồ rơi, thời gian hồi chiêu.
// Vũ khí đang bay của mình thì bỏ, nên thoát ra vào lại không bao giờ có lợi.
const FROZEN = ['handcraft', 'turnWork', 'hem', 'stalls', 'trade', 'bamboo', 'cry', 'cryAt', 'cryFx', 'straw', 'sky', 'hearts', 'hyd', 'walls', 'dish', 't', 'time', 'hits', 'gold', 'thirstT', 'spawnT', 'got', 'shotN', 'perkT', 'trailT', 'guardT', 'boltT', 'fren', 'frenT', 'lavaT', 'bossHp', 'rage', 'juice', 'winded', 'starT', 'eye', 'surfT', 'surf', 'wantN', 'wantAt', 'combo', 'boatGot', 'gateCd', 'lanes', 'laneT', 'gold1', 'goldT', 'promo', 'wax', 'late', 'troy', 'troyed', 'pastN', 'soldN', 'itchT', 'hungT', 'rainT', 'chap', 'chapN', 'nap', 'napCd', 'gilt', 'rock', 'nose', 'noseA', 'noseFull', 'kill0', 'dareTop', 'dareBad', 'dareEnd', 'shrine', 'shrineN', 'shrineAt', 'job', 'gearT', 'gearN', 'gearOn', 'show', 'showT', 'showN', 'wyrm', 'drape', 'crack', 'stinky', 'zaps', 'wells', 'hill', 'hillT', 'rideCd', 'tro', 'buddy', 'iron', 'ironN', 'odin', 'odinN', 'bugN', 'gangs', 'gangAt', 'gangN', 'fin', 'ed', 'hol', 'crowd', 'sec', 'moon', 'rit', 'door', 'room', 'vil', 'near', 'idle', 'road', 'smack', 'mom', 'momT', 'chillN', 'shy', 'refund', 'colds', 'swells', 'cutT', 'stuntT', 'massT', 'meatT', 'meatK', 'teaT', 'mess', 'sap', 'bit', 'nemN', 'stapT', 'cls', 'frank', 'fs', 'burpT'], FROZEN_LISTS = ['marks', 'bad', 'drops', 'zones', 'haz', 'terra'];
function freezeFight() {
  const o = { p: W.p, foes: [...W.foes.filter(e => !e.dead), ...(W.ride ? [{ ...W.ride.e, x: W.p.x + 90, y: W.p.y }] : [])].map(({ f, ...e }) => e) }; for (const k of [...FROZEN, ...FROZEN_LISTS]) if (W[k] !== undefined) o[k] = W[k]; if (o.buddy) o.buddy = { ...o.buddy, guns: undefined };
  const modes = activeMyths();
  if (modes.length) o.mythBeats = modes.map(g => !!g.mythBeat);
  if (!W.over && W.ult && (W.k.bamboo || W.k.hem)) o.heroUlt = W.ult.t;
  return JSON.parse(JSON.stringify(o, (k, v) => typeof v === 'number' ? Math.round(v * 1000) / 1000 : v));
}
function thawFight(o) {
  o = JSON.parse(JSON.stringify(o));
  // Bản lưu không hẹn đội quái thì bỏ cả lịch mới mà startFight vừa bốc.
  if (!Number.isFinite(o.gangAt)) { delete o.gangAt; delete W.gangAt; }
  for (const k of [...FROZEN, ...FROZEN_LISTS]) if (o[k] !== undefined) W[k] = o[k];
  goodHandcraft(W); goodTurnWork(W); goodHem(W); goodStalls(W); goodTrade(W); goodBamboo(W);
  if (W.k.bamboo || W.k.hem) {
    const u = ultOf(G.run), pull = W.k.hem && W.hem?.pull;
    const t = o.heroUlt ?? (pull?.power > 1 ? u.T - HEM_TIME + pull.t : W.k.bamboo ? W.bamboo?.roll?.t : undefined);
    if (Number.isFinite(t) && t > 0 && t <= u.T) W.ult = { t, spd: 1, as: 0, arm: 1 };
  }
  if (W.buddy) W.buddy.guns = buddyGun(G.run);
  if (Array.isArray(o.mythBeats)) activeMyths().forEach((g, i) => { g.mythBeat = o.mythBeats[i] === true; });
  for (const q of W.stalls?.list || []) resumeShotSpirit(q);
  for (const q of W.turnWork?.L || []) resumeShotSpirit(q);
  Object.assign(W.p, o.p); W.p.hp = Math.min(W.p.hp, W.s.hp); W.foes = o.foes.map(e => ({ ...e, f: mutF(e) })); if (W.sky && !goodSkyFight(W.sky)) W.sky = newSky(G.run); if (W.hearts && !goodHearts(W.hearts)) W.hearts = hbNew(); if (W.hyd && !goodHyd(W.hyd)) W.hyd = hydNew(); if (W.straw && !['x', 'y', 't'].every(k => isFinite(W.straw[k]))) W.straw = null; W.slowT = 1; // chậm lại một nhịp cho kịp nhìn
}
const mapUp = v => v > 1 ? swell(G.run, 1 + (v - 1) * (1 - .13 * Math.min(5, G.run.danger || 0))) : v; // map khó cộng thêm Danger cao thì dồn quá dốc, nên hãm bớt phần của map
function spawnFoe(id, x, y) {
  const f = foeKind(id), w = Math.min(G.run.wave, 7), m = mapOf(G.run), T = tough(G.run), soft = f.champ && w < 4, dg = G.run.danger, hp = f.hp * (soft ? dg ? .82 : .72 : 1) * CFG.hp(w) * mapUp(m.hp) * T.hp * (f.boss ? 1 : hasTwist('big') ? 1.72 : hasTwist('rush') ? 1.05 : 1);
  W.foes.push({ id, f, x, y, sp: T.spd * (omenIs('moon') ? 1.25 : 1) * (dareOn('fast') ? 1.3 : 1) * (hasTwist('big') && !f.boss ? .85 : 1), hp, hp0: hp, r: f.r, dmg: f.dmg * (soft ? dg ? .86 : .8 : 1) * CFG.dmg(w) * mapUp(m.dmg) * T.dmg, t: rnd(.6, 1.6) * (f.shoot || 1), guard: f.guard || 0, st: 0, kx: 0, ky: 0, flash: 0, face: 1, wob: rnd(TAU), n: 0, burn: 0, ice: 0, slow: 0 });
}
function mark(id, t = .9) {
  let x, y, n = 0; do { const a = rnd(TAU), d = Math.sqrt(rnd()) * (R - 50); x = Math.cos(a) * d; y = Math.sin(a) * d; } while (hyp(x - W.p.x, y - W.p.y) < 220 && n++ < 20);
  W.marks.push({ id, x, y, t });
}
const keep = (o, m) => { const d = hyp(o.x, o.y); if (d > R - m) { o.x *= (R - m) / d; o.y *= (R - m) / d; } };

/* ---------- hiệu ứng ---------- */
function say(x, y, s, c = '#fff', big = 0) { if (G.noNum && typeof s === 'number') return; if (W.txt.length >= 50 * LITE.k) return; const t = { x: x + rnd(-10, 10), y, s, c, t: big ? .85 : .65, T: big ? .85 : .65, big }; W.txt.push(t); return t; }
// Số sát thương: nhiều phát trúng cùng một con trong nháy mắt thì cộng dồn vào một con số, đỡ rối mắt và nhẹ máy
const lastSay = new WeakMap();
function sayHit(e, d, c, big) {
  const t = lastSay.get(e); if (t && t.t > 0 && W.time - t.at < .17) { t.n += d; t.s = Math.max(1, Math.round(t.n)); if (c === '#ffd23f' || t.c === '#fff') t.c = c; if (big && !t.big) { t.big = big; t.T = .85; } t.t = Math.max(t.t, t.T - .05); return; }
  const q = say(e.x, e.y - e.r, Math.max(1, Math.round(d)), c, big); if (q) { q.n = d; q.at = W.time; lastSay.set(e, q); }
}
function puff(x, y, c, n = 6) { for (let i = 0; i < n && W.fx.length < 240 * LITE.k; i++) { const a = rnd(TAU), v = rnd(40, 190); W.fx.push({ k: 'dot', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: rnd(3, 7), t: rnd(.25, .5), c }); } }
// tia lửa bắn theo hướng đòn đánh
function sparks(x, y, a, n, c, v = 330) { for (let i = 0; i < n && W.fx.length < 220 * LITE.k; i++) { const b = a + rnd(-.6, .6), q = v * rnd(.5, 1.2); W.fx.push({ k: 'line', x, y, vx: Math.cos(b) * q, vy: Math.sin(b) * q, t: rnd(.1, .2), T: .2, c }); } }
const ring = (x, y, r, c, T = .35) => W.fx.push({ k: 'ring', x, y, r, t: T, T, c });
function heal(n) { const p = W.p; if (p.hp <= 0 || W.s.dry) return; if (hasRelic('r_wool')) n *= 2; heartBeat(n); if (p.hp >= W.s.hp) return; p.hp = Math.min(W.s.hp, p.hp + n); dishHeal(); say(p.x, p.y - 44, '+' + n, '#8df0b0', 1); }

/* ---------- sát thương ---------- */
const wounded = () => 1 - clamp(W.p.hp / W.s.hp, 0, 1);
function playerDamage(w) {
  const k = W.k; let m = W.s.dmg; if (W.p.hp < W.s.hp / 2) m += W.s.low; if (inLight()) m += .3; if (W.s.bead && W.streak) m += Math.min(10, Math.floor(W.streak / 5)) * W.s.bead; if (W.s.trot) m += Math.min(5, Math.floor(W.p.trot || 0)) * W.s.trot; if (k.rageDmg) m += k.rageDmg * wounded(); if (w?.melee && k.melee) m += k.melee; if (k.story) m += k.taleUp * (W.chap || 0); if (k.full && W.p.hp >= W.s.hp * .8) m += k.full; if (k.hill) m += k.hillPow * hillLv(); m += buddyDmg() + fourDmg(k) + officeUp() + classDmg() + dishDmg();
  return Math.max(.2, m);
}
function dmgOf(g, mul = 1) {
  const w = WEAPONS[g.id];
  return w.dmg * CFG.lvDmg[g.lv - 1] * playerDamage(w) * mul * stickMul(g) * (g.ra ? quirkMul(g) : 1) * hydMul(g) * (g.forge || 1);
}
function hurtFoe(e, d, kx = 0, ky = 0, o = {}) {
  const d0 = d, qk = o.q && (!o.dot || o.zone); // độ hiếm của vũ khí, xem rarity.js
  if (!Number.isFinite(d) || e.dead || e.down > 0 || e.f.boss && (W.fin?.bow > 0 || edSafe())) return;
  if (e.guard > 0 && !o.dot) { e.flash = .06; sparks(e.x, e.y - 6, Math.atan2(e.y - W.p.y, e.x - W.p.x) + Math.PI, 3, '#ffe0b0'); if (!quiet('clink', .05)) { tone(1900, 1500, .06, 'square', .02); noise(3200, 1800, .05, .1, 3); } if (--e.guard <= 0) { e.id = 'terra0'; e.f = foeKind('terra0'); puff(e.x, e.y, '#d0885a', 12); say(e.x, e.y - 34, 'Crack!', '#ffd0a0'); } return; }
  if (e.bub > 0 && !o.dot) return popBub(e); if (e.f.vip) { const q = vipGuard(e); if (q) return hurtFoe(q, d, kx * .4, ky * .4, o); } if (e.shield > 0 && !o.dot && shieldBlock(e, d, kx, ky)) return; if (e.f.hook) d *= crewGuard(e, d, o); if (e.nem) d *= nemGuard(e, d, o);
  if (e.id === 'kosch' && eggUp()) d *= .25; if (W.fin && e.f.boss) d *= W.fin.res; if (e.f.boss || e.f.champ) d *= W.pin.boss; if (e === W.mark) d *= 1.25; if (qk) d *= quirkUp(e, o); d *= goldMul(e) * icarMul() * (lit() ? 2 : 1) * lampMul(e) * (o.dot ? 1 : classFar(e)); const k = W.k, w = WEAPONS[o.w], set = w?.set, boss = e.f.boss, sure = !o.dot && k.iai > 0 && W.p.iai > 0;
  const crit = !o.dot && (sure || e.duck > W.time || pickBone(e) || beatOn() || Math.random() < W.s.crit + (o.crit || 0));
  if (crit) d *= (sure ? k.iai : set === 'ban' ? 2.75 : 2) + W.s.critD; if (e.ice > 0 && k.song) d *= 1.5; else if (e.sung > W.time) d *= 1.25; if (e.shk > 0) d *= 1.2; if (e.paint > W.time) d *= 1 + (e.painK || .12); if (e.acid > W.time) d *= 1 + e.acidK;
  if (!Number.isFinite(d)) return;
  if (!o.dot) {
    if (!o.pal) clawHit(); hitSound(o.w); if (!boss || W.time - (e.lit || -1) > .35) { e.flash = .08; e.lit = W.time; }
    const ha = kx || ky ? Math.atan2(ky, kx) : Math.atan2(e.y - W.p.y, e.x - W.p.x); e.hx = Math.cos(ha); e.hy = Math.sin(ha); e.pop = .16;
    const hx = e.x - e.hx * e.r * .6, hy = e.y - e.hy * e.r * .6;
    if (!o.noSparks) sparks(hx, hy, ha, crit ? 5 : 2, crit ? '#ffe15a' : '#fff8ea');
    if (crit) { S.crit(); if (sure) freeze(.07, .3); jolt(sure ? 6 : 3); critFx(e, set, d, hx, hy, ha, sure); if (e.dead) return; } // chảy máu có thể giết ngay trong đòn, đừng giết thêm lần nữa
    const m = boss ? 0 : 1 / (1 + e.r / 30) * (e.f.champ ? .2 : 1) * (hasTwist('bouncy') ? 2.6 : 1) * (1 + W.s.shove); e.kx += kx * m; e.ky += ky * m; if (e.solid > 0 && !(e.sn > 0)) rxPush(e);
  }
  if(o.spare)d=Math.min(d,Math.max(0,e.hp-1));
  if (!o.dot && !o.pal && d > (W.smack || 0)) W.smack = d; if (o.pal) buddyDealt(Math.min(d, Math.max(0, e.hp))); else if (o.w) { const q = G.run.dealt ||= {}; q[o.w] = (q[o.w] || 0) + Math.min(d, Math.max(0, e.hp)); } if (W.gym) W.gym.sum += Math.min(d, Math.max(0, e.hp)); if(G.run.black?.i===4&&!o.black){const q=G.run.black,v=Math.min(d,Math.max(0,e.hp));q.bank+=v;blackProgress(q,'bank',v);}
  if (o.mastery && d > 0) mythTrial(e, o);
  e.hp -= d; weigh(e); if (W.ties?.length && !o.tie) tieHurt(e, d); if (e.hb && !o.hb) hbHurt(e, d); if (e.f.boss && finCatch(e)) return;
  if (boss) { charge(d / W.bossHp * ULT_NEED * 2); W.sum = (W.sum || 0) + d; if (crit) W.sumC = 1; if (W.time - (W.sumT || 0) > .3) { say(e.x, e.y - 90, Math.round(W.sum), W.sumC ? '#ffd23f' : '#fff', 1); W.sum = W.sumC = 0; W.sumT = W.time; } }
  else sayHit(e, d, o.c || (crit ? '#ffd23f' : '#fff'), crit || o.big);
  if (W.sk.vamp && !o.dot && W.time - (W.vampT || -1) > .35 && Math.random() < W.sk.vamp) { W.vampT = W.time; heal(1); }
  if (o.st && (!o.dot || o.zone)) { stickHit(e, o, crit || o.zone && Math.random() < W.s.crit + .1); if (e.dead) return; } if (qk) { quirkHit(e, o, d0); if (e.dead) return; } if (!o.dot || k.crumble) { fourHit(e, o, d0, sure); if (e.dead) return; }
  if (k.chord && !o.dot && (e.ice > 0 || e.sung > W.time)) { pluck(e); if (e.dead) return; }
  if (boss && k.swarm && !o.dot && !(W.time < W.bugT)) { W.bugT = W.time + .21 / k.swarm; hatch(e); }
  if (e.hp <= 0) { const rest = -e.hp; killFoe(e, o); if (W.s.domino && rest >= 3 && !W.over && (!o.dot || o.dom)) topple(e, rest); return; } if (o.dot) return;
  if (w?.fx && Math.random() < w.fx[1]) afflict(e, w.fx[0], d); if (o.burn) afflict(e, 'burn', d); for (const q of ['burn', 'poison', 'stun']) if (W.s[q] && Math.random() < W.s[q]) afflict(e, q, d);
  if (o.daze) afflict(e, 'stun', d); if (o.ice && !boss) { e.ice = Math.max(e.ice, o.ice * (e.f.champ ? .4 : 1)); e.star = 0; } if (k.curse) afflict(e, 'slow');
}
function topple(e, d) { const q = nearest(e.x, e.y, 230); if (!q) return; W.fx.push({ k: 'zap', pts: [[e.x, e.y], [q.x, q.y]], x: e.x, y: e.y, t: .12, T: .12 }); hurtFoe(q, d, 0, 0, { dot: 1, dom: 1, c: '#fff3da', big: 1 }); } // phần sát thương dư đổ sang con kế
// Mỗi hệ vũ khí có một kiểu chí mạng riêng
function critFx(e, set, d, x, y, a, sure) {
  if (sure) W.fx.push({ k: 'star', x, y, r: 46, a: rnd(TAU), t: .16, T: .16 });
  if (set === 'ben') { for (const q of [-.5, .5]) W.fx.push({ k: 'slit', x: e.x, y: e.y, a: a + 1.57 + q, r: e.r * 1.7, c: '#ff3b2e', t: .2, T: .2 }); afflict(e, 'bleed', d); afflict(e, 'bleed', d); }
  else if (set === 'nang') { ring(e.x, e.y + e.r * .5, e.r * 2, '#ffe15a', .25); W.fx.push({ k: 'star', x, y, r: 38, a: rnd(TAU), t: .16, T: .16 }); afflict(e, 'stun', d); }
  else if (set === 'ban') { W.fx.push({ k: 'aim', x: e.x, y: e.y, r: e.r * 1.5, t: .28, T: .28 }); sparks(e.x, e.y, a, 6, '#ff5a3c', 460); }
  else if (set === 'phep') { ring(e.x, e.y, 74, '#c79bff', .3); W.fx.push({ k: 'flash', x: e.x, y: e.y, r: 44, t: .12, T: .12 }); for (const q of W.foes) if (q !== e && !q.dead && hyp(q.x - e.x, q.y - e.y) < 74 + q.r) hurtFoe(q, d * .4, 0, 0, { dot: 1, c: '#d9b8ff' }); }
}
function afflict(e, q, d = 0) {
  if (e.dead) return; const boss = e.f.boss;
  if (q === 'burn') { e.burn = 3; e.burnD = Math.max(e.burnD || 0, 4 + d * .15); }
  else if (q === 'poison') { e.psn = Math.min(6, (e.psn || 0) + 1); e.psnT = 4; e.psnD = Math.max(e.psnD || 0, 1.2 + d * .05); }
  else if (q === 'shock') e.shk = 3; else if (q === 'slow') e.slow = 1.2;
  else if (q === 'stun') { if (boss) e.slow = 1.2; else if (!(e.stunCd > 0)) { e.ice = Math.max(e.ice, e.f.champ ? .35 : .8); e.star = 1; e.stunCd = 2; } }
  else if (q === 'bleed') { e.bld = (e.bld || 0) + 1; e.bldT = 4; if (e.bld >= 4) { e.bld = 0; puff(e.x, e.y, '#d8221c', 12); W.fx.push({ k: 'slit', x: e.x, y: e.y, a: rnd(TAU), r: e.r * 2, c: '#d8221c', t: .25, T: .25 }); hurtFoe(e, (boss ? 0 : e.hp0 * .1) + 8 + d * 1.2, 0, 0, { dot: 1, c: '#ff5a4d', big: 1 }); } }
  skyMix(e, q, d); react(e, q); bagelBite(e, q);
}
function killFoe(e, o = {}) {
  const run = G.run; if (e.dead || inkIn(e)) return;
  if (e.f.again > (e.rose || 0)) { e.rose = (e.rose || 0) + 1; e.down = 1.2; e.hp = e.hp0 * .45; e.spin = 0; e.burn = e.psn = e.bld = e.shk = 0; e.ice = e.solid = e.sn = e.rude = 0; puff(e.x, e.y, '#e6d9b4', 8); S.kill(); if (e.f.dip) encore(e); return; } // xác ướp ngã xuống rồi dậy lại
  e.dead = true; if (o.mastery) mythTrial(e, o, true); charge(e.f.champ ? 8 : e.f.elite ? 3 : 1); run.kills++; if(o.spirit?.i===0){o.spirit.heat=2;bondUp(o.spirit);} if(run.black) blackKill(run.black,e,o); if (W.s.lixi && run.kills % 30 === 0) { say(e.x, e.y - 40, 'Red Envelope!', '#ff8a6e', 1); for (let i = 0; i < W.s.lixi; i++) W.drops.push({ id: 'ngoc', x: e.x, y: e.y, v: 1, vx: rnd(-170, 170), vy: rnd(-170, 170), t: 0 }); } feedTrees(e); buddyKill(e); evoKill(e, o); tourKill(e); streak(e); classKill(e); fitKill(e); limb(e); if (e.hb) hbKill(e); tally('kills'); if (!run.vil) countFoe(e.id); badgeKill(e, o); S.kill(); if (e.f.champ && !run.vil) tally('minos'); if (e.id === 'toad') { tally('toads'); S.up(); say(e.x, e.y - 40, 'Caught!', '#ffe15a', 1); }
  if (e.id === 'imp' && !e.pal) danger(e.x, e.y, 62, .6, e.dmg * 1.3, { foe: 1, by: 'imp' });
  if (e.stone && e.ice > 0 && W.k.shard) { puff(e.x, e.y, '#c8c4d0', 14); ring(e.x, e.y, 96, '#e8e4f0', .3); for (const q of W.foes) if (q !== e && !q.dead && hyp(q.x - e.x, q.y - e.y) < 96 + q.r) hurtFoe(q, W.k.shard * W.s.dmg * (1 + .3 * run.wave), 0, 0, { dot: 1, c: '#e8e4f0' }); }
  if (!W.over) rxDeath(e); goldFall(e); dishKill(e); ghostUp(e); moonKill(e, o); gearKill(e, o); lootKill(e); if (o.st) stickKill(e, o); if (o.q) quirkKill(e, o); if (hasRelic('r_pop') && !W.over && Math.random() < .22) boom(e.x, e.y, 84, 26 * ultD(), { dot: 1, c: '#ffd0a0' });
  if (W.k.bite && Math.random() < W.k.bite) { heal(1); tally('bites'); }
  if (run.vil) vilFall(e, o); else if (W.fx.length < 260) W.fx.push({ k: 'corpse', id: e.hero || e.look || e.id, size: e.f.size, x: e.x, y: e.y, vx: (e.hx || 0) * (e.f.boss ? 60 : 330), vy: (e.hy || 0) * (e.f.boss ? 60 : 330), flip: e.face, vr: (e.hx < 0 ? -1 : 1) * (e.f.boss ? 1 : 7), t: e.f.boss ? 1.5 : .34, T: e.f.boss ? 1.5 : .34 });
  if (e.f.boss) { finBow(e); lootWon(e); evoBoss(); mapsBy(e.id); flag('boss', e.id); badgeBoss(e); if (W.foes.some(q => q !== e && q.f.boss && !q.dead)) { puff(e.x, e.y, BOSS[e.id].c, 60); jolt(14); S.big(); toast('One down!'); return; } if (W.lost) { W.lost = false; photo(); } luckyCredit(run, true); if (luckyActive(4) && !run.gym && lively()) { ring(e.x, e.y, 180, '#ffcf6e', .65); ring(e.x, e.y, 260, '#f7a3e7', .85); W.fx.push({ k: 'luckyStar', x: e.x, y: e.y, t: .85, T: .85 }); } W.over = 1.9; W.won = true; secretBoss(); buddyWin(); W.bad = []; puff(e.x, e.y, BOSS[e.id].c, 60); puff(e.x, e.y, '#fff8ea', 40); W.shake = 14; W.punch = 1; if (lively()) { W.stop = .16; W.slowT = 1.1; } S.big(); S.win(); for (const q of W.foes) if (q !== e && !q.dead) { q.dead = true; puff(q.x, q.y, '#fff3da', 5); } return; }
  puff(e.x, e.y, FOECOL[e.id], e.f.elite ? 18 : 6); if (e.f.elite) { ring(e.x, e.y, 110, '#ffd23f', .35); jolt(9); S.big(); W.punch = .7; freeze(.09, 0); }
  if (!W.boss && !sceneLate() && !(hasTwist('rush') && !e.f.elite && Math.random() < .5)) for (let v = e.f.cash; v > 0; v -= 5) W.drops.push({ id: 'ngoc', x: e.x, y: e.y, v: Math.min(5, v), vx: rnd(-160, 160) * (e.f.elite ? 1 : .4), vy: rnd(-160, 160) * (e.f.elite ? 1 : .4), t: 0 });
  if (W.sk.frenzy) { W.fren = Math.min(10, W.fren + 1); W.frenT = 4; }
  if (Math.random() < CFG.heart + W.s.lunch + (W.sk.feast || 0) + (omenIs('feast') ? .06 : 0) || e.f.champ) W.drops.push({ id: 'timmau', x: e.x + 10, y: e.y, v: CFG.heartHp, vx: 0, vy: 0, t: 0 });
  jobFall(e); packFall(e); wantFall(e); mutFall(e); legacyFall(e); if (e.id === 'bingo' && !e.pal && !hoofed(e)) for (let i = 0, n = G.run.wave < 4 ? 4 : 6, a = rnd(TAU); i < n; i++) shoot(e, a + i / n * TAU, 130, 'luama', e.dmg * .5);
  if (W.s.leech && Math.random() < W.s.leech) heal(2); if (o.feed && Math.random() < o.feed) heal(2);
  if (W.k.swarm && Math.random() < W.k.swarm) hatch(e);
}
// Mình và trùm gục cùng lúc: tính thắng, còn 1 máu
function photo() { W.p.hp = 1; if (plainish(G.run)) peak('photo', 1); G.run.by = 0; toast('Photo finish!'); ring(W.p.x, W.p.y, 200, '#ffd23f', .6); act(W.p, 'rise', .8); }
function playerArmor() {
  const { p, k, s, sk } = W;
  let ar = s.armor + plateArmor();
  if (k.wall && p.hp < s.hp / 2) ar += k.wall;
  if (k.ramArm && p.ramT >= k.ram) ar += k.ramArm;
  if (sk.crowd) ar += sk.crowd * Math.min(6, W.cls?.near || 0);
  return ar;
}
// by: ai gây ra (id quái), hoặc [hình, tên] nếu là địa hình
function hurtMe(d, by) {
  const p = W.p, k = W.k, run = G.run; if (!Number.isFinite(d) || p.inv > 0 || W.over || W.odin > 0 || rideBlock()) return;
  if (p.guard) { tally('dodged'); p.guard = 0; W.guardT = W.sk.guard; p.inv = .5; ring(p.x, p.y, 74, '#8fd8ff', .3); sparks(p.x, p.y, rnd(TAU), 8, '#d8f4ff'); say(p.x, p.y - 44, 'Block', '#8fd8ff', 1); S.crit(); return; }
  if (spiritBlock() || shellBlock() || frankBlock() || cryFoilBlock()) return tally('dodged');
  if (W.eye > 0) { tally('dodged'); W.eye--; p.inv = .7; ring(p.x, p.y, 80, '#5fa8ff', .35); say(p.x, p.y - 44, 'Not today', '#8fc4ff', 1); S.crit(); return; }
  if (W.sk.dodge && Math.random() < W.sk.dodge) { tally('dodged'); p.inv = .4; puff(p.x, p.y + 20, '#d8fff0', 6); say(p.x, p.y - 44, 'Dodge', '#d8fff0', 1); return; }
  if (cryDodge()) return tally('dodged');
  if (k.calm && p.still > .2) d *= .5; if (dareOn('bare')) d *= 1.6; d = dishTake(classTake(d)) * hydTake(); if (!W.hits) d *= W.pin.soft; const ar = playerArmor();
  d = Math.max(1, Math.round(ar >= 0 ? d / (1 + ar * .09) : d * (1 - ar * .09)) * (W.ult?.arm || 1)); if (!Number.isFinite(d)) return; if (hasRelic('r_aegis')) d = Math.min(d, Math.max(1, Math.round(W.s.hp * .12))); d = eggSoak(d); if (W.gym) d = Math.min(d, p.hp - 1); if (takeHit(d) || run.vil && vilTake() || chuteOpen(d)) return; p.hp -= d; if(run.black?.i===3&&run.black.lv===2) run.black.n=0; nemBit(d, by); if (p.hp <= 0) run.by = by || 0; p.inv = .5; W.hits++; crackUp(); W.shake = 9; W.hurtT = .4; p.pop = .2; S.hurt(); freeze(.06, .2); say(p.x, p.y - 40, '−' + d, '#ff5a4d', 1); gorgonLook(); plotHole(); wakeUp(1); noseSnap(); coldHug(); fourOuch(); frankZap(); dishHurt(d); gearHurt(d); fitHurt();
  if (W.s.puff) { ring(p.x, p.y, 150, '#ffb84d', .3); puff(p.x, p.y, '#ffe9b0', 10); S.boom(); for (const e of W.foes) { const q = hyp(e.x - p.x, e.y - p.y) || 1; if (!e.dead && q < 150 + e.r) hurtFoe(e, 30 * W.s.puff * W.s.dmg * (1 + .3 * run.wave), (e.x - p.x) / q * 420, (e.y - p.y) / q * 420); } }
  if (W.sk.thorn) { ring(p.x, p.y, 140, '#8fd05f', .3); for (const e of W.foes) { const q = hyp(e.x - p.x, e.y - p.y) || 1; if (!e.dead && q < 140 + e.r) hurtFoe(e, W.sk.thorn * W.s.dmg * (1 + .12 * run.wave), (e.x - p.x) / q * 300, (e.y - p.y) / q * 300); } }
  if (k.undo && rewind(d)) return;
  if (p.hp > 0 && W.sk.wind && !W.winded && p.hp < W.s.hp * .35) { W.winded = 1; heal(Math.round(W.s.hp * W.sk.wind)); toast('Second Wind!'); ring(p.x, p.y, 130, '#ff9a3d', .5); act(p, 'rise', .5); S.lute(); }
  if (p.hp > 0) return; if (W.won) return photo(); if (evoSave()) return;
  const reborn = k.lives && run.deaths < k.lives;
  if (reborn || run.items.bupbe) {
    if (reborn) { run.deaths++; tally('reborn'); } else delete run.items.bupbe; act(p, 'rise', 1.1);
    W.s = stats(run); p.hp = Math.round(W.s.hp * (reborn ? k.back : .5)); p.inv = 1.8; W.bad = []; toast(reborn ? 'Reborn!' : 'Saved by the Nesting Doll!'); ring(p.x, p.y, 260, '#ffd23f', .5);
    for (const e of W.foes) { const q = hyp(e.x - p.x, e.y - p.y) || 1; if (q < 280) { if (reborn && k.blast) hurtFoe(e, 90 * W.s.dmg, 0, 0, {}); if (!e.f.boss) { e.kx += (e.x - p.x) / q * 600; e.ky += (e.y - p.y) / q * 600; } } }
    if (reborn) evoTick('tam');
  } else { p.hp = 0; W.over = 1.3; W.lost = true; setRun(null); puff(p.x, p.y, '#c8281e', 40); S.big(); if (lively()) { W.stop = .18; W.slowT = .6; } }
}
function ray(x, y, a, l, r, dmg, o = {}, skip, beam = '#ffc21f') { // tia nắng: trúng mọi con trên một đường thẳng
  const c = Math.cos(a), s = Math.sin(a); W.fx.push({ k: 'beam', x, y, a, l, r, c: beam, t: .2, T: .2 });
  for (const e of W.foes) { if (e === skip) continue; const u = (e.x - x) * c + (e.y - y) * s, v = Math.abs((e.y - y) * c - (e.x - x) * s); if (u > -e.r && u < l + e.r && v < e.r + r) hurtFoe(e, dmg, c * 60, s * 60, o); }
}
function boom(x, y, r, dmg, o = {}) {
  ring(x, y, r, '#ff8a3a', .3); puff(x, y, '#ffd23f', 8); puff(x, y, '#5b3a2a', 4); W.fx.push({ k: 'flash', x, y, r: r * .75, t: .1, T: .1 }); jolt(r > 75 ? 6 : 3); S.boom();
  for (const e of W.foes) { const d = hyp(e.x - x, e.y - y) || 1; if (d < r + e.r) hurtFoe(e, dmg, (e.x - x) / d * 240, (e.y - y) / d * 240, o); }
}

// Bão tuyết nhỏ: đau và làm chậm, ice > 0 thì đóng băng
function snowburst(x, y, r, dmg, o, ice = 0) {
  r *= area(); ring(x, y, r, '#c8f0ff', .35); W.fx.push({ k: 'flash', x, y, r: r * .7, t: .1, T: .1 }); puff(x, y, '#ffffff', 9); puff(x, y, '#8fdcff', 5); if (!quiet('snow', .06)) { noise(5200, 1400, .22, .16, 1.2); tone(1700, 900, .12, 'sine', .03); }
  for (const e of W.foes) { const d = hyp(e.x - x, e.y - y) || 1; if (e.dead || d > r + e.r) continue; hurtFoe(e, dmg, (e.x - x) / d * 120, (e.y - y) / d * 120, ice ? { ...o, ice } : o); afflict(e, 'slow'); }
}
// Pizza vỡ thành từng miếng bay ra bốn phía; pizza đông lạnh kèm bão tuyết
function slicePizza(s, e) {
  const n = s.cut, a0 = Math.atan2(s.vy, s.vx) + Math.PI / n; puff(s.x, s.y, '#ffd23f', 7); puff(s.x, s.y, '#d8321e', 4); if (s.cold) snowburst(s.x, s.y, 74, s.dmg * .6, s.o);
  for (let i = 0; i < n; i++) { const a = a0 + i / n * TAU, q = shot({ id: s.cold ? 'coldslice' : 'slice', x: s.x, y: s.y, vx: Math.cos(a) * 430, vy: Math.sin(a) * 430, rot: a, t: .42, dmg: s.dmg * .5, size: 26, r: 13, pierce: 1, o: s.o, melt: s.cold > 1 ? 1 : 0 }); if (e) q.hit.add(e); }
}
// Đạn pháo hoa: nổ một phát, cấp cao thì bắn thêm ba phát nhỏ
function fireworks(s) {
  boom(s.x, s.y, 80 * area(), s.dmg * .85, s.o); for (const c of ['#ff5a3c', '#ffd23f', '#8fe0e6']) puff(s.x, s.y, c, 4);
  if (s.pop > 1) for (let i = 0; i < 3; i++) { const a = rnd(TAU); shot({ id: 'phao', x: s.x, y: s.y, vx: Math.cos(a) * 190, vy: Math.sin(a) * 190, t: .35, T: .35, lob: 1, mini: 1, dmg: s.dmg * .7, size: 18, spin: 12, o: s.o }); }
}

/* ---------- tư thế ra đòn của nhân vật ---------- */
const POSE = { sticky: 'throw', tiki: 'cast', anvil: 'cast', yoyo: 'throw', acme: 'cast', tikitaka: 'cast', katana: 'slash', banhmi: 'slash', tre: 'slam', gay: 'thrust', sung: 'shoot', no: 'shoot', bohung: 'cast', dan: 'cast', bua: 'cast', den: 'throw', phao: 'throw', riu: 'throw', nonla: 'throw', phitieu: 'throw', slashlight: 'slash', hatnarok: 'throw', scaraken: 'throw', bamboom: 'slam', monkey: 'shoot', zeppelin: 'cast', newyear: 'shoot', chakram: 'throw', durian: 'throw', dep: 'throw', guong: 'cast', bumer: 'throw', lao: 'throw', bola: 'throw', dieu: 'throw', downunder: 'throw', harpoonado: 'throw', pizza: 'throw', globe: 'throw', frozenpizza: 'throw', sauce: 'shoot', brolly: 'slash', cards: 'throw', voodoo: 'cast', poppers: 'cast', deadhand: 'throw', duriangray: 'throw', soleflare: 'throw' };
const PLEN = { slash: .22, slam: .36, thrust: .26, shoot: .15, throw: .24, cast: .3 }, PRI = { shoot: 1, throw: 2, cast: 2, slash: 3, thrust: 4, slam: 5 };
function strike(o, id, a) { const k = POSE[id], c = o.atk; if (c && c.t > c.T * .3 && PRI[k] <= PRI[c.k]) return; o.atk = { k, a, t: PLEN[k], T: PLEN[k] }; if (!o.moving && Math.abs(Math.cos(a)) > .2) o.face = Math.sign(Math.cos(a)); }
const act = (o, k, T) => { o.act = { k, t: T, T }; }; // động tác riêng của nội tại
const tickPose = (o, dt) => { if (o.atk && (o.atk.t -= dt) <= 0) o.atk = null; if (o.act && (o.act.t -= dt) <= 0) o.act = null; };
function pose(o) {
  const r = { x: 0, y: 0, rot: 0, sx: 1, sy: 1 }, f = o.face, c = o.atk, A = o.act;
  if (c) {
    const q = 1 - c.t / c.T, u = Math.sin(q * Math.PI), ca = Math.cos(c.a), sa = Math.sin(c.a);
    if (c.k === 'slash') { r.x = ca * 13 * u; r.y = sa * 9 * u; r.rot = f * (-.28 + q * .62) * (1 - q * q * .6); r.sx = 1 + .08 * u; }
    else if (c.k === 'thrust') { const v = q < .25 ? -q * 1.6 : Math.sin((q - .25) / .75 * Math.PI); r.x = ca * 17 * v; r.y = sa * 13 * v; r.rot = f * .2 * v; r.sx = 1 + .14 * v; r.sy = 1 - .08 * v; }
    else if (c.k === 'slam') { if (q < .55) { const v = Math.sin(q / .55 * Math.PI); r.y = -20 * v; r.sy = 1 + .12 * v; r.sx = 1 - .08 * v; r.rot = f * q * 1.1; } else { const v = Math.sin((q - .55) / .45 * Math.PI); r.sy = 1 - .2 * v; r.sx = 1 + .2 * v; r.y = 5 * v; } }
    else if (c.k === 'shoot') { const v = 1 - q; r.x = -ca * 7 * v; r.y = -sa * 5 * v; r.rot = -f * .15 * v; r.sx = 1 - .06 * v; }
    else if (c.k === 'throw') { r.rot = f * (q < .3 ? -q : -.3 + (q - .3) * 1.5) * (q > .75 ? (1 - q) * 4 : 1); r.x = ca * 8 * u; r.y = -5 * u; }
    else { r.y = -9 * u; r.sy = 1 + .13 * u; r.sx = 1 - .07 * u; }
  }
  if (A) {
    const q = 1 - A.t / A.T, u = Math.sin(q * Math.PI);
    if (A.k === 'spin') { r.sx *= Math.cos(q * TAU); r.y -= 12 * u; } else if (A.k === 'rise') { r.y -= 46 * u; r.sy *= 1 + .1 * u; } else if (A.k === 'grow') { const g = 1 + .4 * u; r.sx *= g; r.sy *= g; }
    else if (A.k === 'song') { r.rot += Math.sin(q * TAU * 2) * .13; r.y -= Math.abs(Math.sin(q * TAU)) * 7; } else if (A.k === 'iai') { r.sx *= 1 + .3 * u; r.sy *= 1 - .16 * u; r.rot += f * .3 * u; }
  }
  return r;
}
const SKIN = { giong: '#f2b98a', tam: '#f7cba4', thachsanh: '#d99260', samurai: '#f2c79f', viking: '#f4c39b', caoboi: '#e9ae7d', xacuop: '#e9dcc0', ngokhong: '#a35f2a', lucha: '#d99a66', piper: '#f6cda6', baba: '#eebd98', anansi: '#9a5f3c', gorgon: '#8fce86', robin: '#f2c096', dracula: '#e6dcf0' };

/* ---------- vũ khí ---------- */
const gunPos = (g, o) => { if(g.soul?.i===1&&o===W.p){const e=nearest(o.x,o.y,160);if(e){const a=Math.atan2(o.y-e.y,o.x-e.x);return [o.x+Math.cos(a)*65,o.y+Math.sin(a)*65];}} if (g.host) return subPos(g, o); if (!o.guns && hydHeld(g)) return hydPos(g, o); const n = o.guns ? o.guns.length : W.guns.length, a = g.i / Math.max(1, n) * TAU - (n > 2 ? Math.PI / 2 : 0); return [o.x + Math.cos(a) * 46, o.y - 4 + Math.sin(a) * 38]; };
function nearest(x, y, r, skip) { let b = null, bd = r; for (const e of W.foes) { if (e.dead || e.pup || skip?.has(e)) continue; if (e.down > 0) continue; const d = hyp(e.x - x, e.y - y) - e.r; if (d < bd) { bd = d; b = e; } } return b; }
const shot = o => { const s = { r: 14, pierce: 0, hit: new Set(), kb: .15, o: {}, size: 30, ...o }; if (!s.lob && !s.home) s.pierce += W.k.pierce || 0; W.shots.push(s); return s; };
const hatch = e => { if (W.shots.length < 120) { tally('scarabs'); bug(e.x, e.y, W.k.swarmDmg * W.s.dmg * (1 + .16 * G.run.wave), W.k.bugBoom || 0); evoSwarm(); } }; // Swarmhotep: hạ quái hoặc đánh trúng trùm thì nở ra bọ hung
const bug = (x, y, dmg, bang) => shot({ id: 'bohung', x, y, vx: rnd(-90, 90), vy: rnd(-90, 90), v: 330, home: 1, t: 3.2, dmg, size: 28, r: 13, bang });
const area = () => Math.min(1.8, W.s.range);

// Ném vòng: bay một vòng tròn rồi về tay. m: vòng qua trái hay phải
const loopShot = (g, o, id, a, m, rg, T, more, go) => { const v = rg * Math.PI / T; return go(id, v, T, { size: 44, r: 20, spin: 20 * m, pierce: 99, kb: .12, curl: m * TAU / T, ...more }, a - m * 1.25); };
const bolt = (x, y, e, d, op) => { W.fx.push({ k: 'zap', pts: [[x, y], [(x + e.x) / 2 + rnd(-14, 14), (y + e.y) / 2], [e.x, e.y]], x, y, t: .16, T: .16 }); hurtFoe(e, d, 0, 0, op); };
const playerAttackSpeed = g => Math.max(.3, W.s.as * (W.late ? 2 : 1) + (W.ult?.as || 0) + (W.hot > 0 ? .7 : 0) + bearAs() + lootAs() + rxAs() + dishAs() + (g ? hydAs(g) : 0) + (W.combo || 0) * (W.k.comboAs || 0) + (W.time < 10 ? W.s.happy : 0) + (W.k.rage || 0) * wounded() + W.fren * (W.sk.frenzy || 0) + (W.cls?.room ? W.sk.room || 0 : 0));
function stepGun(g, dt, o, mul = 1) {
  const w = WEAPONS[g.id], [x, y] = gunPos(g, o), T = stickSt(g), rg = w.range * W.s.range * (1 + (T.range || 0)) * reachOf(g) * (g.ra ? quirkRg(g) : 1), up = g.lv >= 3, sp = splitOf(g); g.swing = Math.max(0, g.swing - dt); g.away = Math.max(0, g.away - dt); g.kick = Math.max(0, (g.kick || 0) - dt * 7); g.t -= dt;
  const e = nearest(o.x, o.y, rg); if (!e) return; const a = Math.atan2(e.y - y, e.x - x); if (!g.swing) g.a = a;
  if (g.t > 0 || gunsRest()) return; g.t = w.cd * CFG.lvCd[g.lv - 1] / (1 + (T.as || 0) + (g.ra ? quirkAs(g) : 0)) / playerAttackSpeed(g) * rnd(.94, 1.06); if (hasRelic('r_echo') && !g.echo && Math.random() < .22) { g.t = .09; g.echo = 1; } else g.echo = 0;
  if (W.k.iai > 0 && W.p.still >= W.k.still && W.p.iai <= 0 && o !== W.buddy) { tally('iaido'); W.p.iai = .5; W.p.still = 0; ring(W.p.x, W.p.y, 70, '#fff', .25); act(W.p, 'iai', .3); W.fx.push({ k: 'slit', x: W.p.x + Math.cos(a) * 90, y: W.p.y + Math.sin(a) * 90, a, r: 190, c: '#fff', t: .24, T: .24 }); if (W.k.cut) evoCut(a); }
  const k = W.k; let d = dmgOf(g, mul); g.forge = 0; const ca = Math.cos(a), sa = Math.sin(a), op = { crit: (w.crit || 0) + (T.crit || 0), w: g.id }, mine = o === W.p; if (o === W.buddy) op.pal = 1; else if (o !== W.p && !o.clay) op.cl = 1; if (mine) fireSound(g.id); g.kick = 1; strike(o, g.id, a);
  if (mine && !w.melee && (w.set === 'ban' || g.id === 'riu')) kick(a + Math.PI, g.id === 'sung' ? 2.6 : 1.6);
  if (k.six && !w.melee && ++W.shotN % k.six === 0) { d *= k.sixMul; g.hot = op.hot = 1; if (k.fan6) evoSix(o, d, op, e); say(x, y - 16, 'Bang!', '#ffd23f', 1); act(o, 'spin', .32); } else g.hot = 0; if (T) stickFire(g, o, d, op); if (g.ra) quirkFire(g, op, d); const my = g.ra > 2 && MYTHS[g.q], alt = my && mythAlt(g), pic = my && g.q === g.id ? 'my_' + g.id : 0, big = (g.hot ? 1.6 : 1) * (g.ra ? quirkRg(g) : 1);
  if (my && mine) op.mastery = g.q;
  if (alt) op.mv = 1;
  const go = (id, v, t, more = {}, b = a) => { const s = shot({ id, x, y, vx: Math.cos(b) * v, vy: Math.sin(b) * v, t, dmg: d, rot: b, o: op, hi: up, ...more, size: (more.size || 30) * big }); if (g.q === 'wide' && s.r > 0) s.r *= quirkRg(g); if (pic && id === g.id) s.pic = pic; if (!alt) my?.shot?.(s, { g, o }); return s; };
  const cone = (half, from = o) => { for (const q of W.foes) { const dx = q.x - from.x, dy = q.y - from.y, l = hyp(dx, dy) || 1; if (l > rg + q.r) continue; let z = Math.abs(Math.atan2(dy, dx) - a); if (z > Math.PI) z = TAU - z; if (z < half || l < q.r + 24) hurtFoe(q, d, dx / l * 280, dy / l * 280, op); } }; // sát người thì góc nào cũng trúng
  if((mine||o===W.buddy)&&g.soul){op.spirit=g.soul;op.spare=g.soul.pair==='0,7'?g.soul.shot%2===0:g.soul.i===7;d*=spiritPulse(g.soul,e,d,g.id);if(!d)return;}
  if ((mine || o===W.buddy) && (g.chain || g.mut)) d=wildFire(g,e,x,y,a,d,op);
  if (alt || my?.fire) {
    const attack = { g, o, e, a, rg, d, op, up, mine, x, y, go, cone };
    if (alt) fireMythStyle(attack); else my.fire(attack);
  }
  if (sp) return void sp.go({ g, o, e, a, rg, d, op, up, mine, x, y, go, cone });
  switch (g.id) {
    case 'katana': g.swing = g.T = .16; if (mine) kick(a, 2); W.fx.push({ k: 'arc', x: o.x, y: o.y, r: rg, a, h: 1.1, t: .16, T: .16, hi: up }); cone(1.1); if (up) go('song', 520, .6, { pierce: 9, size: 56, r: 26, dmg: d * .6 }); break;
    case 'banhmi': g.swing = g.T = .2; if (mine) kick(a, 2); op.feed = up ? .25 : .1; W.fx.push({ k: 'arc', x: o.x, y: o.y, r: rg, a, h: .85, t: .18, T: .18, hi: up }); cone(.85); break;
    case 'tre': g.swing = g.T = .34; if (mine) jolt(2.5); op.burn = up; for (const q of W.foes) { const l = hyp(q.x - o.x, q.y - o.y) || 1; if (l < rg + q.r) hurtFoe(q, d, (q.x - o.x) / l * 340, (q.y - o.y) / l * 340, op); } break;
    case 'gay': g.swing = g.T = .24; if (mine) kick(a, 3.5); sparks(o.x + ca * rg, o.y + sa * rg, a, 5, up ? '#ffd23f' : '#fff8ea', 240); for (const q of W.foes) { const dx = q.x - o.x, dy = q.y - o.y, u = dx * ca + dy * sa, v = Math.abs(dy * ca - dx * sa); if (v < q.r + (up ? 30 : 15) && u < rg + q.r && u > (up ? -rg * .8 : -10)) hurtFoe(q, d, ca * 260 * Math.sign(u), sa * 260 * Math.sign(u), op); } break;
    case 'nonla': g.away = .9; for (const b of up ? [-.3, .3] : [0]) go('nonla', 430, rg / 430, { ret: o, pierce: 99, size: 42, r: 19, spin: 14, g }, a + b); break;
    case 'phitieu': go('phitieu', 560, rg / 560, { pierce: 1, spin: 20, size: 24, bounce: up ? 1 : 0 }, a + rnd(-.08, .08)); break;
    case 'riu': g.away = .4; go('riu', 400, rg / 400, { pierce: 99, spin: 13, size: 44, r: 21, kb: .4, end: up ? 'boom' : 0 }); break;
    case 'sung': W.fx.push({ k: 'muz', x: x + ca * 24, y: y + sa * 24, a, r: g.hot ? 34 : 20, t: .07, T: .07 }); if (g.hot) { jolt(5); freeze(.03, .3); } go('dan1', 720, rg / 720, { size: 20, r: 10, bounce: up ? 2 : 0 }); break;
    case 'no': for (const b of up ? [-.3, -.15, 0, .15, .3] : [-.17, 0, .17]) go('ten', 600, rg / 600, { size: 34, r: 11, pierce: up ? 3 : 0 }, a + b); break;
    case 'phao': case 'den': { const l = hyp(e.x - x, e.y - y), T = clamp(l / 420, .25, .8); g.away = .3; go(g.id, 0, T, { T, lob: 1, vx: (e.x - x) / T, vy: (e.y - y) / T, size: 34, spin: 8, up }); break; }
    case 'dan': ring(o.x, o.y, rg, up ? '#ffd23f' : '#8fe0e6'); ring(o.x, o.y, rg * .7, '#fff8ea', .28); op.ice = up ? .9 : 0; for (const q of W.foes) { const l = hyp(q.x - o.x, q.y - o.y) || 1; if (l < rg + q.r) hurtFoe(q, d, (q.x - o.x) / l * 330, (q.y - o.y) / l * 330, op); } break;
    case 'chakram': { g.away = .5; const T = Math.max(.08, hyp(e.x - x, e.y - y) / 620); go('chakram', 620, T + 1.1, { saw: T, again: .2, pierce: 99, kb: 0, size: 48, r: 24, spin: 26, pull: up ? 1 : 0 }); break; }
    case 'durian': g.away = .5; go('durian', 290, 2.1, { roll: 1, pierce: 99, kb: .5, size: 46, r: 23, spin: 9, end: up ? 'gai' : 0 }); break;
    case 'bumer': g.away = 1; for (const m of up ? [-1, 1] : [rnd(1) < .5 ? -1 : 1]) loopShot(g, o, 'bumer', a, m, rg, 1.05, { hi: up }, go); break;
    case 'lao': g.away = .5; if (mine) kick(a, 3); go('lao', 820, rg / 820, { size: 52, r: 16, pierce: up ? 99 : 1, kb: -.62, rope: o }); break;
    case 'bola': for (const b of up ? [-.28, 0, .28] : [0]) go('bola', 470, rg / 470, { size: 34, r: 17, spin: 16, kb: .05, wrap: 1, dmg: up ? d * .7 : d }, a + b); break;
    case 'dieu': g.away = 2; go('dieu', 0, 2.3, { kite: up ? 2 : 1, pierce: 99, size: 46, r: 0 }); break;
    case 'dep': go('dep', 640, rg / 640, { size: 32, r: 14, spin: 22, kb: .25, bounce: up ? 6 : 3 }); break;
    case 'guong': { g.swing = g.T = .12; if (mine) jolt(1.5); W.fx.push({ k: 'flash', x: x + ca * 14, y: y + sa * 14, r: 24, t: .1, T: .1 }); for (const b of up ? [-.32, 0, .32] : [0]) ray(x, y, a + b, rg * 1.15, g.hot ? 20 : 11, b ? d * .6 : d, op); break; }
    case 'pizza': case 'frozenpizza': g.away = .4; go(g.id, 500, rg / 500, { size: g.id === 'pizza' ? 44 : 56, r: 21, spin: 11, cut: g.id === 'pizza' ? up ? 10 : 6 : 8, cold: g.id === 'pizza' ? 0 : up ? 2 : 1 }); break;
    case 'globe': { const l = hyp(e.x - x, e.y - y), T = clamp(l / 460, .25, .75); g.away = .3; go('globe', 0, T, { T, lob: 1, vx: (e.x - x) / T, vy: (e.y - y) / T, size: 36, spin: 5, up }); break; }
    // ----- hợp thể -----
    case 'duriangray': g.away = .6; for (const b of up ? [-.6, .6] : [0]) go('duriangray', 330, 4, { roll: 1, big: 1.6, again: .32, pierce: 99, kb: .12, size: 64, r: 32, spin: 18, dmg: up ? d * .75 : d }, a + b); break;
    case 'downunder': g.away = 1; for (const m of up ? [-1, 1] : [rnd(1) < .5 ? -1 : 1]) loopShot(g, o, 'downunder', a, m, rg, 1.05, { storm: .1, size: 60, r: 28 }, go); break;
    case 'harpoonado': { g.away = 1; const T = Math.max(.08, hyp(e.x - x, e.y - y) / 560), m = up ? 1.5 : 1; go('harpoonado', 560, T + 1.7, { saw: T, again: .2, pierce: 99, kb: 0, size: 78 * m, r: 42 * m, spin: 0, pull: 1.8, sway: 1 }); break; }
    case 'soleflare': go('soleflare', 640, rg / 640, { size: 38, r: 16, spin: 22, kb: .25, bounce: up ? 6 : 3, flare: 1 }); break;
    case 'slashlight': g.swing = g.T = .18; if (mine) kick(a, 2.5); W.fx.push({ k: 'arc', x: o.x, y: o.y, r: rg, a, h: 1.25, t: .18, T: .18, c: '#ff9a3dc0' }); cone(1.25); if (W.zones.length < 40) W.zones.push({ x: o.x + ca * rg * .7, y: o.y + sa * rg * .7, r: 46 * area(), t: 1.6, tick: .2, dmg: d * .16, fx: 1, w: 'slashlight', st: op.st, q: op.q, qv: op.qv }); if (up) go('song', 520, .6, { pierce: 9, size: 64, r: 30, dmg: d * .6 }); break;
    case 'hatnarok': g.away = 1.25; for (const b of up ? [0, Math.PI] : [0]) go('hatnarok', 0, 1.25, { T: 1.25, orb: o, a0: a + b, R: rg, pierce: 99, size: 74, r: 34, spin: 16, kb: 0, big: 3, again: .22 }); break;
    case 'scaraken': for (const b of up ? [-.5, .5] : [rnd(-.3, .3)]) { const s = go('scaraken', 380, 2.6, { home: 1, v: 520, bites: 3, size: 34, r: 15, spin: 20 }, a + b); s.kb = .05; if (up) s.dmg *= .75; } break;
    case 'bamboom': { g.swing = g.T = .34; if (mine) jolt(3); for (const q of W.foes) { const l = hyp(q.x - o.x, q.y - o.y) || 1; if (l < rg + q.r) hurtFoe(q, d, (q.x - o.x) / l * 340, (q.y - o.y) / l * 340, op); }
      const L = W.foes.filter(q => !q.dead && !(q.down > 0) && hyp(q.x - o.x, q.y - o.y) < 420 * area()).sort((u, v) => hyp(v.x - o.x, v.y - o.y) - hyp(u.x - o.x, u.y - o.y)); for (let i = 0; i < (up ? 6 : 3) && i < L.length; i++) { const q = L[i]; W.fx.push({ k: 'zap', pts: [[q.x + 30, q.y - 330], [q.x - 14, q.y - 170], [q.x, q.y]], x: q.x, y: q.y, t: .2, T: .2 }, { k: 'flash', x: q.x, y: q.y, r: 30, t: .1, T: .1 }); hurtFoe(q, d * .7, 0, 0, op); } break; }
    case 'monkey': if (mine) { kick(a + Math.PI, 4); jolt(2); } for (const b of up ? [-.3, 0, .3] : [0]) go('boltstaff', 760, rg / 760, { pierce: 99, size: 84, r: 24, kb: .35, dmg: b ? d * .6 : d }, a + b); break;
    case 'zeppelin': { op.feed = .08; const solo = (m, r) => { ring(o.x, o.y, r, '#ffb13d', .34); ring(o.x, o.y, r * .65, '#fff8ea', .28); for (const q of W.foes) { const l = hyp(q.x - o.x, q.y - o.y) || 1; if (l < r + q.r) hurtFoe(q, d * m, (q.x - o.x) / l * 260, (q.y - o.y) / l * 260, op); } }; solo(1, rg); if (up) solo(.45, rg); if (mine) jolt(2); for (const j of [-1, 1]) if (W.txt.length < 40) W.txt.push({ x: o.x + j * 34, y: o.y - 40, s: '♪', c: '#ffb13d', t: .6, T: .6 }); break; }
    case 'newyear': W.fx.push({ k: 'muz', x: x + ca * 24, y: y + sa * 24, a, r: g.hot ? 38 : 26, t: .08, T: .08 }); go('dan1', 720, rg / 720, { size: 24, r: 11, end: 'boom', pop: up ? 2 : 1 }); break;
    case 'sticky': case 'tiki': case 'anvil': case 'yoyo': case 'acme': case 'tikitaka': case 'sauce': case 'brolly': case 'cards': case 'voodoo': case 'poppers': case 'deadhand': case 'reel': case 'stack': case 'ink': case 'snip': case 'squid': case 'paperjam': case 'whip': case 'chop': case 'top': case 'gourd': case 'spin': case 'takeout': case 'lash': case 'overtop': case 'scones': case 'bugout': case 'shoulderpole': case 'baskettrap': case 'skewer': case 'coal_fan': case 'handlecare': case 'steamcart': case 'cymbal': case 'pfan': case 'spindle': case 'lamp': case 'clashfan': case 'smokemir': case 'thunderclap': case 'fanfare': case 'loomdoom': case 'geniepot': case 'runmill': case 'backpay': case 'rubberstamp': MORE[g.id]({ g, o, e, a, rg, d, op, up, mine, x, y, go, cone }); break;
    case 'bohung': { const s = bug(x, y, d, up); s.vx = ca * 200; s.vy = sa * 200; s.o = op; break; }
    case 'bua': { if (mine) jolt(2); g.swing = g.T = .18; let px = x, py = y, q = e; const seen = new Set(), pts = [[x, y]]; for (let i = 0; q && i < (up ? 7 : 3); i++) { seen.add(q); pts.push([q.x, q.y]); hurtFoe(q, d * (1 - i * .08), 0, 0, op); px = q.x; py = q.y; q = nearest(px, py, 170, seen); } W.fx.push({ k: 'zap', pts, x, y, t: .2, T: .2 }); for (const [u, v] of pts.slice(1)) W.fx.push({ k: 'flash', x: u, y: v, r: 22, t: .09, T: .09 }); }
  }
}

/* ---------- kỹ năng bị động ---------- */
const wispAt = i => { const a = W.time * 2.6 + i / W.sk.wisp * TAU; return [W.p.x + Math.cos(a) * 96, W.p.y + Math.sin(a) * 96]; };
function stepSkills(dt) {
  const p = W.p, k = W.sk, w = G.run.wave; if (W.over) return;
  if (k.guard && !p.guard && (W.guardT -= dt) <= 0) { p.guard = 1; ring(p.x, p.y, 46, '#8fd8ff', .3); }
  if (W.fren && (W.frenT -= dt) <= 0) W.fren = 0;
  if (k.wisp) for (let i = 0; i < k.wisp; i++) { const [x, y] = wispAt(i); for (const e of W.foes) if (!e.dead && !(e.wispT > W.time) && hyp(e.x - x, e.y - y) < e.r + 15) { e.wispT = W.time + .5; const a = Math.atan2(e.y - p.y, e.x - p.x); hurtFoe(e, 12 * W.s.dmg * (1 + .3 * w), Math.cos(a) * 120, Math.sin(a) * 120); if (Math.random() < .3) afflict(e, 'burn', 12); } }
  if (k.bolt && (W.boltT -= dt) <= 0) {
    const L = W.foes.filter(e => !e.dead && hyp(e.x - p.x, e.y - p.y) < 460); W.boltT = L.length ? k.bolt : .3;
    for (let i = 0; i < 3 && L.length; i++) { const e = L.splice(Math.floor(rnd(L.length)), 1)[0]; W.fx.push({ k: 'zap', pts: [[e.x + 30, e.y - 330], [e.x - 14, e.y - 170], [e.x, e.y]], x: e.x, y: e.y, t: .22, T: .22 }, { k: 'flash', x: e.x, y: e.y, r: 34, t: .1, T: .1 }); afflict(e, 'shock'); hurtFoe(e, 24 * W.s.dmg * (1 + .32 * w)); if (i === 0) fireSound('bua'); }
  }
}

/* ---------- nội tại nhân vật ---------- */
function stepPerk(dt) {
  const p = W.p, k = W.k; W.perkT -= dt; p.iai = Math.max(0, p.iai - dt);
  p.reg += W.s.regen * dt; if (p.reg >= 1) { p.reg--; if (p.hp < W.s.hp) p.hp = Math.min(W.s.hp, p.hp + 1); }
  if (W.s.rest && !p.moving && !k.noRegen) p.reg += W.s.rest * dt; stepSkills(dt); stepClass(dt); stepReact(dt);
  if (W.s.stink && (W.stinkT -= dt) <= 0) { W.stinkT = .8; const r = 80 + 25 * W.s.stink; for (const e of W.foes) if (!e.dead && hyp(e.x - p.x, e.y - p.y) < r + e.r) afflict(e, 'poison', 14 * W.s.dmg * (1 + .3 * G.run.wave)); }
  if (k.trail && p.moving && (W.trailT -= dt) <= 0) { W.trailT = .22; W.zones.push({ x: p.x, y: p.y + 14, r: k.mount ? 44 : 34, t: k.mount ? 2.4 : 1.8, tick: 0, dmg: 5 * k.trail * W.s.dmg * (1 + .3 * G.run.wave) }); }
  if (k.song && W.perkT <= 0) { W.perkT = k.song; spellOn(); S.lute(); act(p, 'song', .9); for (const j of [-1, 0, 1]) W.txt.push({ x: p.x + j * 30, y: p.y - 48 - (j ? 0 : 12), s: '♪', c: '#ffd23f', t: .9, T: .9, big: 1 }); ring(p.x, p.y, k.songR, '#ffd23f', .5); if (k.songHeal) heal(k.songHeal); if (k.riff) riffOut(k, p); for (const e of W.foes) if (e.f.boss) { e.sung = W.time + 3; say(e.x, e.y - e.r - 20, '♪', '#ffd23f', 1); } else if (hyp(e.x - p.x, e.y - p.y) < k.songR + e.r) { e.ice = Math.max(e.ice, k.songT * (e.f.champ ? .4 : 1)); tally('chilled'); } }
  if (k.clone && W.perkT <= 0) { W.perkT = k.clone; tally('cloned', k.cloneN); act(p, 'spin', .36); for (let i = 0; i < k.cloneN; i++) { const a = rnd(TAU), c = { x: p.x + Math.cos(a) * 90, y: p.y + Math.sin(a) * 90, t: k.cloneT, face: 1, a }; c.guns = makeGuns(G.run); keep(c, 30); puff(c.x, c.y, '#fff', 10); W.clones.push(c); } }
  if (k.gaze && W.perkT <= 0) { // biến 3 con gần nhất thành đá
    W.perkT = k.gaze; spellOn(); act(p, 'rise', .4); S.crit(); ring(p.x, p.y, 200, '#8fdc6a', .4); const L = W.foes.filter(e => !e.dead && !e.f.boss && !(e.down > 0)).sort((a, b) => hyp(a.x - p.x, a.y - p.y) - hyp(b.x - p.x, b.y - p.y)).slice(0, k.gazeN), B = W.foes.find(e => e.f.boss && !e.dead); if (B) { puff(B.x, B.y - 30, '#c8c4d0', 14); hurtFoe(B, k.shard * 20 * W.s.dmg * (1 + .3 * G.run.wave), 0, 0, { dot: 1, c: '#e8e4f0' }); } // trùm không hoá đá, chỉ nứt ra
    if (L.length) tally('stoned', L.length); for (const e of L) { e.ice = k.gazeT * (e.f.elite ? .5 : 1); e.stone = 1; e.star = 0; e.st = 0; W.fx.push({ k: 'zap', pts: [[p.x + p.face * 8, p.y - 14], [e.x, e.y]], x: p.x, y: p.y, t: .16, T: .16 }); puff(e.x, e.y, '#c8c4d0', 6); }
  }
  if (k.ram) { // chạy lấy đà rồi húc
    p.ramT = p.moving ? Math.min(k.ram + .2, (p.ramT || 0) + dt) : Math.max(0, (p.ramT || 0) - dt * 3);
    if (p.ramT >= k.ram) { if ((W.dustT = (W.dustT || 0) - dt) <= 0) { W.dustT = .06; W.fx.push({ k: 'dot', x: p.x - p.face * 10, y: p.y + 26, vx: rnd(-30, 30), vy: rnd(-40, 0), r: rnd(3, 6), t: .3, c: '#fff3da' }); }
      for (const e of W.foes) if (!e.dead && !(e.ramT > W.time) && hyp(e.x - p.x, e.y - p.y) < e.r + 30) { e.ramT = W.time + .5; tally('rammed'); const a = Math.atan2(e.y - p.y, e.x - p.x), big = e.f.elite || e.f.boss; hurtFoe(e, k.ramDmg * W.s.dmg * (1 + .3 * G.run.wave), Math.cos(a) * 620, Math.sin(a) * 620, { big: 1 }); if (k.floor) afflict(e, 'stun'); jolt(4); S.crit(); if (big) { p.ramT = 0; break; } } }
  }
  if (G.run.vil) stepVil(dt); if (k.silk) stepThread(dt); if (k.tree) stepTrees(dt); if (k.undo) stepHist(dt); if (k.beat || W.pads?.length) stepBeat(dt); if (k.charm || W.pals?.length) stepPals(dt); if (k.story) stepStory(dt); if (k.nap) stepNap(dt); if (k.touch) stepGold(dt); if (k.rock) stepRock(dt); if (k.bamboo) stepBamboo(dt); if (k.hem) stepHem(dt); if (k.fan) stepFan(dt); if (k.sew) stepFrank(dt); if (k.heart || W.hearts) stepHearts(dt); if (k.swap) stepHyde(dt); if (k.nose) stepNose(dt); if (k.hill) stepHill(dt); if (k.ride) stepRide(dt); if (k.moon) stepMoon(dt); stepEvo(dt); stepSplit(dt); turnWorkStep(dt); if (W.ghost && (W.ghost.t -= dt) <= 0) W.ghost = null; stepWebs(dt); stepJars(dt); if (k.rats) stepRats(dt); stepPet(dt); stepUlt(dt); stepSkin(dt); spiritStep(dt); if(G.run.black) blackStep(G.run.black,dt); stepCamp(dt); stepRank(dt); stepRelics(dt); stepWanted(dt); stepShrine(dt); stepToys(dt); stepStalls(dt); stepTrade(dt); stepDare();
  if (k.brew) {
    if (k.tea && W.zones.some(z => z.psn && hyp(z.x - p.x, z.y - p.y) < z.r)) p.reg += k.tea * dt;
    if (W.perkT <= 0) { // ném vào chỗ đông nhất
      const L = W.foes.filter(e => !e.dead && !(e.down > 0) && hyp(e.x - p.x, e.y - p.y) < 480), seen = []; W.perkT = L.length ? k.brew : .3;
      for (let i = 0; i < k.brewN && L.length; i++) { let b = null, bn = -1; for (const e of L) { if (seen.some(q => hyp(q.x - e.x, q.y - e.y) < k.brewR * 1.5)) continue; const n = (e.f.boss ? 9 : e.f.elite ? 4 : 0) + L.filter(q => hyp(q.x - e.x, q.y - e.y) < k.brewR).length; if (n > bn) { bn = n; b = e; } }
        b ||= L[0]; seen.push(b); const T = clamp(hyp(b.x - p.x, b.y - p.y) / 480, .25, .8); shot({ id: 'brew', brew: 1, x: p.x, y: p.y, vx: (b.x - p.x) / T, vy: (b.y - p.y) / T, t: T, T, lob: 1, size: 34, spin: 7, dmg: k.brewDmg * W.s.dmg * (1 + .3 * G.run.wave) }); }
      if (L.length) { spellOn(); tally('brews', seen.length); act(p, 'iai', .2); fireSound('phao'); } }
  }
  if (k.thirst && !W.over && (W.thirstT += dt) >= k.thirst) { W.thirstT = 0; if (p.hp > W.s.hp * .3) p.hp--; }
  for (const c of W.clones) { c.t -= dt; tickPose(c, dt); const e = c.clay && hyp(c.x - p.x, c.y - p.y) > 300 ? p : nearest(c.x, c.y, 900) || (c.clay ? p : 0); if (e) { const dx = e.x - c.x, dy = e.y - c.y, l = hyp(dx, dy) || 1; c.face = Math.sign(dx) || 1; if (l > 95) { c.x += dx / l * 190 * dt; c.y += dy / l * 190 * dt; } } for (const g of c.guns) fireGun(g, dt, c, (c.mul || .5) * (1 + (k.cloneUp || 0))); if (c.t <= 0) { puff(c.x, c.y, '#fff', 8); evoStaff(c); } }
  W.clones = W.clones.filter(c => c.t > 0);
}

// Bầy chuột của Paid Piper: cắn quái quanh chủ, cứ ba con có một con thích đi nhặt ngọc hơn
function stepRats(dt) {
  const p = W.p, k = W.k, L = W.rats ||= [], taken = new Set(); while (L.length < k.rats) L.push({ x: p.x + rnd(-40, 40), y: p.y + rnd(10, 40), cd: rnd(.5), face: 1, w: rnd(TAU) });
  L.forEach((r, i) => {
    r.cd -= dt; const foe = () => { let b = null, bd = 430; for (const e of W.foes) { if (e.dead || e.down > 0 || taken.has(e) && !e.f.boss) continue; const d = hyp(e.x - p.x, e.y - p.y) * .5 + hyp(e.x - r.x, e.y - r.y) * .5 - e.r; if (d < bd) { bd = d; b = e; } } return b; };
    const gem = () => { let b = null, bd = 520; for (const q of W.drops) { if (q.pull || q.t < .3 || taken.has(q)) continue; const d = hyp(q.x - r.x, q.y - r.y); if (d < bd) { bd = d; b = q; } } return b; };
    const t = i % 3 === 2 ? gem() || foe() : foe() || gem(); let x = p.x + Math.cos(r.w + W.time * .8) * 58, y = p.y + 14 + Math.sin(r.w + W.time * .8) * 40, stop = 6;
    if (t) { taken.add(t); x = t.x; y = t.y; stop = t.f ? t.r + 8 : 10; } const dx = x - r.x, dy = y - r.y, l = hyp(dx, dy) || 1, v = Math.min(l > 900 ? 2000 : 340, l * 7); r.run = l > stop;
    if (r.run) { r.x += dx / l * v * dt; r.y += dy / l * v * dt; } if (Math.abs(dx) > 4) r.face = Math.sign(dx);
    if (t && l < stop + 14) { if (!t.f) { t.pull = true; if (t.id === 'ngoc') tally('fetched'); } else if (r.cd <= 0) { r.cd = .7; r.hop = .16; hurtFoe(t, k.ratDmg * W.s.dmg * (1 + .3 * G.run.wave), dx / l * 60, dy / l * 60); if (k.ratSlow) afflict(t, 'slow'); if (k.ratPsn) afflict(t, 'poison', 14 * ultD()); } } r.hop = Math.max(0, (r.hop || 0) - dt);
  });
}

/* ---------- yêu quái ---------- */
function shoot(e, a, v, id, dmg = e.dmg) { if (hasRelic('r_glass')) v *= .55; if (W.bad.length < 160) W.bad.push({ by: e.id, x: e.x, y: e.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, id, dmg, r: 11, t: 6 }); }
function stepFoe(e, dt) {
  const p = W.p, at = prey(e), dx = at.x - e.x, dy = at.y - e.y, d = hyp(dx, dy) || 1, ux = dx / d, uy = dy / d, f = e.f; let v = f.spd * (e.sp || 1) * (e.hype > W.time ? 1.4 : 1), mx = ux, my = uy;
  if (f.boss && W.fin) v *= .5; // đang diễn thì đi thong thả, để người chơi còn lo né màn diễn
  if (f.boss && W.fin?.bow > 0) { e.flash = Math.max(0, e.flash - dt); return; } // đang cúi chào sau màn
  if (e.mut) stepMut(e, dt);
  e.flash = Math.max(0, e.flash - dt); e.pop = Math.max(0, (e.pop || 0) - dt); if (e.burn > 0) { e.burn -= dt; e.bt = (e.bt || 0) - dt; if (e.bt <= 0) { e.bt = .5; hurtFoe(e, e.burnD * .5, 0, 0, { dot: 1, c: '#ffa04a', el: 'fire' }); if (e.dead) return; } }
  if (e.slow > 0) { e.slow -= dt; v *= f.boss ? .85 : .65; } if (e.shk > 0) e.shk -= dt; if (e.stunCd > 0) e.stunCd -= dt; if (e.bldT > 0 && (e.bldT -= dt) <= 0) e.bld = 0;
  if (e.psn > 0) { e.pt = (e.pt || 0) - dt; if (e.pt <= 0) { e.pt = e.coma > W.time && e.ice > 0 ? .25 : .5; hurtFoe(e, e.psn * e.psnD, 0, 0, { dot: 1, c: '#a8e07a', el: 'psn' }); if (e.dead) return; } if ((e.psnT -= dt) <= 0) { e.psn = 0; e.psnD = 0; } }
  const q = Math.exp(-7 * dt); e.x += e.kx * dt; e.y += e.ky * dt; e.kx *= q; e.ky *= q;
  if (e.tp && (e.down > 0 || !(e.ice > 0))) { stepTele(e, dt); return; }
  if (e.down > 0) { if ((e.down -= dt) <= 0) { e.down = 0; if (e.f.dip) popUp(e); else if (e.under) wyrmUp(e); else if (e.rose) puff(e.x, e.y, '#6affc0', 8); } return; }
  if (e.pup || e.fly > 0 || e.stallHeld > W.time || e.hemCatch > W.time || e.turnHeld > W.time) return; // đang bị Puppet Regime quay
  if (rxStep(e, dt)) return;
  if (e.ice > 0) { e.ice -= dt; if (e.ice <= 0) e.stone = e.gold = 0; keep(e, e.r); return; }
  if (e.hbT > 0 && !e.nem && hbWalk(e, dt)) return;
  e.t -= dt; if (Math.abs(dx) > 6) e.face = Math.sign(dx); if (e.guns) stepArm(e, dt, hyp(p.x - e.x, p.y - e.y));
  if (e.nem && nemGo(e, d, ux, uy, dt)) [mx, my, v] = e.go;
  else if (f.still) { v = 0; if (e.cast > 0) e.cast -= dt; if (f.mind) PACK[f.mind]?.(e, d, ux, uy, dt); } else if (e.want) { [mx, my, v] = wantFlee(e, d, ux, uy); if (e.slow > 0) v *= .65; }
  else if (e.gang && e.gx !== undefined) { if (e.cast > 0) e.cast -= dt; [mx, my, v] = gangWalk(e); }
  else if (f.prize) { // cóc vàng: chạy trốn, men theo rìa sân, hết giờ thì biến mất
    if ((e.life = (e.life ?? 15) - dt) <= 0) { e.dead = true; puff(e.x, e.y, '#ffe15a', 12); say(e.x, e.y - 30, 'Bye!', '#fff'); return; }
    const l = hyp(e.x, e.y) || 1, rim = clamp((l - R * .55) / (R * .35), 0, 1), turn = Math.sign(e.x * uy - e.y * ux) || 1; mx = -ux * (1 - rim) + (e.y / l * turn) * rim - e.x / l * rim * .5; my = -uy * (1 - rim) + (-e.x / l * turn) * rim - e.y / l * rim * .5; e.face = Math.sign(mx) || 1; v *= (d > 420 ? .35 : 1) * (.25 + 1.2 * Math.max(0, Math.sin(W.time * 9 + e.wob)));
  }
  else if (e.id === 'duyeu') { if (d < 230) { mx = -ux * .5; my = -uy * .5; } else if (d < 300) v = 0; if (e.t <= 0 && d < 520) { e.t = 2.8; shoot(e, Math.atan2(dy, dx), 175, 'loi'); } }
  else if (f.slam) { // người đá đấm xuống đất, ba vết nứt chạy về phía mình
    if (e.cast > 0) { v = 0; if ((e.cast -= dt) <= 0) jolt(6); } else if (e.t <= 0 && d < 420) { e.t = f.slam; e.cast = .95; for (let i = 0; i < 3; i++) danger(e.x + ux * (70 + i * 112), e.y + uy * (70 + i * 112), 62, .95 + i * .2, e.dmg * 1.1, { c: '#6fd8a0', by: 'golem' }); } }
  else if (f.heals) { // thỏ ngọc giã thuốc: đứng xa, chữa cho cả đám quanh nó
    if (d < 250) { mx = -ux * .8; my = -uy * .8; } else if (d < 330) v = 0; if (e.t <= 0) { e.t = f.heals; let n = 0; for (const q of W.foes) if (q !== e && !q.dead && !q.f.champ && !q.f.boss && q.hp < q.hp0 && hyp(q.x - e.x, q.y - e.y) < 175) { q.hp = Math.min(q.hp0, q.hp + q.hp0 * .35); n++; say(q.x, q.y - q.r - 6, '+', '#8df0b0', 1); } if (n) { ring(e.x, e.y, 175, '#8df0b0', .4); if (!quiet('mend', .3)) tone(880, 1320, .2, 'sine', .05); } } }
  else if (packKind(f)) { if (e.cast > 0) e.cast -= dt; const q = packKind(f)(e, d, ux, uy, dt); if (e.dead || e.down > 0) return; if (q) { mx = q[0]; my = q[1]; v *= q[2]; } }
  else if (f.spit) { if (d < 170) v *= .35; if (e.t <= 0 && d < 420) { e.t = f.spit; for (const q of [-.16, .16]) shoot(e, Math.atan2(dy, dx) + q, 175, 'p_drop', e.dmg * .65); } }
  else if (e.id === 'cuongthi') v *= Math.max(0, Math.sin(W.time * 6 + e.wob)) * 1.9 + .12; // cương thi nhảy từng nhịp
  else if (f.boss && shellFlow(e, dt)) { v = 0; wrathFlow(e, dt); }
  else if (f.boss && bossFlow(e, dt, 0)) v *= .25;
  else if (f.dash || (f.boss && e.st)) { // ngắm rồi lao thẳng: [tầm, thời gian ngắm, tốc độ, lao bao lâu, nghỉ]
    const [far, aim, fast, go, rest] = f.dash || [0, .75, 560, .7, 0];
    if (f.orbit && e.st === 0 && d < 290) { const s = e.wob > 3 ? 1 : -1, k = clamp((d - 215) / 60, -1, 1); mx = ux * k - uy * s; my = uy * k + ux * s; const l = hyp(mx, my) || 1; mx /= l; my /= l; }
    if (e.st === 0 && d < far && e.t <= 0) { e.st = 1; e.t = aim; e.vx = ux; e.vy = uy; } else if (e.st === 1) { v = 0; if (e.t <= 0) { e.st = 2; e.t = go; } }
    else if (e.st === 2) { v = fast; mx = e.vx; my = e.vy; e.face = Math.sign(e.vx) || 1; if (e.t <= 0) { e.st = f.boss ? 0 : 3; e.t = 1; if (f.burst) for (let i = 0; i < f.burst; i++) shoot(e, i / f.burst * TAU + rnd(.3), 165, 'p_pump', e.dmg * .7); } } else if (e.st === 3) { v *= .15; if (e.t <= 0) { e.st = 0; e.t = rest; } }
  } else if (f.boss) {
    const low = e.hp < e.hp0 * .5; if (low) v *= 1.15; if (low && !e.mad) wrathRoar(e); wrathFlow(e, dt); if (e.id === 'kosch') eggFlow(e); if (e.id === 'editor' && editFlow(e, dt)) v = 0; crocFlow(e, dt); if (e.dazed > 0) { e.dazed -= dt; v *= .15; } if (e.t <= 0 && !wrathTurn(e, Math.atan2(dy, dx))) { bossTurn(e, Math.atan2(dy, dx), low); if (W.fin) e.t += 1.9; }
  }
  if (W.ult?.back && !f.boss) { mx = -ux; my = -uy; v = Math.max(120, f.spd * 1.3); }
  if (W.walls) [mx, my] = viaGate(e, at, mx, my, ux, uy); e.x += mx * v * dt; e.y += my * v * dt; keep(e, e.r); const gap = (at === p ? d : hyp(p.x - e.x, p.y - e.y)) - e.r - bodyR(); if (gap < ARM && !f.prize && !f.egg && !f.still) W.near = 1; if (gap < 0 && !f.prize && !f.egg && !f.vip && !f.still && !f.meek && !(e.air > 0) && !(W.k.ram && p.ramT >= W.k.ram && !f.elite && !f.boss) && !bumped(e) && !trample(e) && !touchGold(e) && !tooHigh(e) && !hopOn(e)) hurtMe(e.dmg * (e.st === 2 ? 1.4 : 1) * (f.boss && W.fin ? .6 : 1), e.id);
}

/* ---------- một bước mô phỏng ---------- */
const MOVE_SPEED = 230;
const playerGround = () => finIs('jotun') ? 'ice' : W.terra.length && inTerra(W.p) ? MAPS[G.run.map].terra : '';
function playerSpeed(soil, ix = 0, iy = 0) {
  return MOVE_SPEED * W.s.spd * (W.ult?.spd || 1) * (W.hot > 0 ? 1.2 : 1) * moonPace() * classPace() * hydPace() * fitPace() * dishPace() * footing() * skyWalk(ix, iy) * crewPace() * (soil === 'mud' ? .55 : soil === 'ice' ? 1.12 : 1);
}
function step(dt) {
  const p = W.p, run = G.run; if (W.gym) stepGym(dt); W.time += dt; W.shake = Math.max(0, W.shake - dt * 32); const ease = Math.exp(-16 * dt); W.kx *= ease; W.ky *= ease; W.punch = Math.max(0, W.punch - dt * 3.5); W.hurtT = Math.max(0, W.hurtT - dt); p.pop = Math.max(0, (p.pop || 0) - dt); tickPose(p, dt);
  for (const f of W.fx) { f.t -= dt; if (f.vx) { f.x += f.vx * dt; f.y += f.vy * dt; } } for (const t of W.txt) { t.t -= dt; t.y -= 55 * dt; }
  W.fx = W.fx.filter(f => f.t > 0); W.txt = W.txt.filter(t => t.t > 0);
  if (W.over) { W.over -= dt; W.ult = null; W.meteors = []; W.breath = null; W.pyras = []; W.cut = Math.max(0, (W.cut || 0) - dt); W.foes = W.foes.filter(e => !e.dead); if (W.over <= 0) { W.over = 0; finishFight(); } return; }

  let ix = input.x, iy = input.y;
  if (!G.manual) { const h = (...c) => c.some(q => input.keys.has(q)) ? 1 : 0; ix = h('KeyD', 'ArrowRight') - h('KeyA', 'ArrowLeft'); iy = h('KeyS', 'ArrowDown') - h('KeyW', 'ArrowUp'); if (input.stick) { ix = input.stick.dx; iy = input.stick.dy; } if (input.pad) { ix = input.pad.x; iy = input.pad.y; } }
  if (hasTwist('mirror')) { ix = -ix; iy = -iy; } const m = hyp(ix, iy); if (m > 1) { ix /= m; iy /= m; }
  const soil = playerGround(), sp = playerSpeed(soil, ix, iy), gl = soil === 'ice' ? 1 - Math.exp(-2.6 * dt) : skyGrip(dt);
  p.vx = (p.vx || 0) + (ix * sp - (p.vx || 0)) * gl; p.vy = (p.vy || 0) + (iy * sp - (p.vy || 0)) * gl; p.x += p.vx * dt; p.y += p.vy * dt; keep(p, 24); p.moving = m > .1; p.still = p.moving ? 0 : p.still + dt; p.trot = p.moving ? (p.trot || 0) + dt : 0; if (p.moving) p.walk += dt * 13; if (Math.abs(ix) > .1) p.face = Math.sign(ix); p.inv = Math.max(0, p.inv - dt); if (W.room) return stepRoom(dt);
  if (p.moving) W.road = (W.road || 0) + hyp(p.vx, p.vy) * dt; else if (p.still > 1 && W.time > 3) W.idle = 1;

  const w = Math.min(run.wave, 7); // con nào ra thì bảng của từng map quyết định, xem castPick ở maps/casts.js
  if (!jobHush()) W.spawnT -= dt; if (W.spawnT <= 0 && W.foes.length + W.marks.length < CFG.maxFoes) { W.spawnT = (W.boss ? 2.2 : 1) / CFG.spawn(W.boss ? 2 : w) / tough(run).crowd * (omenIs('wisps') ? .5 : omenIs('ogres') ? 3.4 : 1) / (dareOn('crowd') ? 1.5 : 1) / (run.vil ? folkPace() : 1) * rnd(.6, 1.4); sendIn(run.vil ? pick(folkPool()) : castPick(run, w)); }
  for (const k of W.marks) { k.t -= dt; if (k.t <= 0) { spawnFoe(k.id, k.x, k.y); const e = W.foes[W.foes.length - 1]; if (k.g) joinGang(e, k); else if (k.nem && nemOf(run)) nemJoin(e, nemOf(run)); else { hatched(e, k); mutate(e); draftIn(e); partyHat(e); } if (FOES[k.id].champ && !W.met) { W.met = 1; toast(FOES[k.id].name + '!'); } } } W.marks = W.marks.filter(k => k.t > 0);

  stepFin(dt * napSlow()); stepGangs(dt * napSlow()); for (const e of W.foes) if (!e.dead) stepFoe(e, dt * napSlow());
  for (let i = 0; i < W.foes.length; i++) for (let j = i + 1; j < W.foes.length; j++) {
    const a = W.foes[i], b = W.foes[j], dx = b.x - a.x, dy = b.y - a.y, Q = (a.r + b.r) * .85; if (Math.abs(dx) > Q || Math.abs(dy) > Q) continue; const d = hyp(dx, dy) || .1; if (d >= Q) continue;
    const q = (Q - d) / d * .4, hemBoss = W.hem?.pull?.boss, wa = hemBoss && a.hemId === hemBoss ? 0 : hemBoss && b.hemId === hemBoss ? 1 : b.r / (a.r + b.r), wb = 1 - wa; a.x -= dx * q * wa; a.y -= dy * q * wa; b.x += dx * q * wb; b.y += dy * q * wb;
  }
  stepBuddy(dt); stepCry(dt); stepSky(dt * napSlow()); stepHaz(dt * napSlow()); if (!run.vil) { stepWind(dt); stepShroom(dt); stepBoats(dt); stepGates(dt); stepBoard(dt); stepShow(dt); stepWalls(dt); } stepTales(dt); stepLegacy(); stepNem(dt); stepCurse(dt); stepJob(dt); stepEd(dt); stepHol(dt); stepCrowd(dt); stepGear(dt); stepLoot(dt); stepStick(); stepCook(dt); if (W.over) return; stepSecrets(dt); stepDoor(dt); if (W.room) return; stepPerk(dt); stepCrew(dt); for (const g of W.guns) if (!struck(g) && !locked(g) && !hydRest(g)) fireGun(g, dt * crewBeat() * fitBeat(), p);

  for (const s of W.shots) {
    s.t -= dt;
    if (s.orb) { // vòng quanh chủ, xa dần rồi thu về; mỗi con quái ăn đòn lại sau một nhịp
      const q = 1 - s.t / s.T, a = s.a0 + q * TAU * 1.15, l = s.R * (.22 + .7 * Math.sin(Math.min(1, q * 1.1) * Math.PI * .8)); s.x = s.orb.x + Math.cos(a) * l; s.y = s.orb.y + Math.sin(a) * l; if ((s.cool = (s.cool || 0) - dt) <= 0) { s.cool = s.again; s.hit.clear(); }
    }
    if (s.kite) { // diều: tìm chỗ quái rồi lơ lửng giật sét
      const e = nearest(s.x, s.y, 520); if (e) { const dx = e.x - s.x, dy = e.y - 70 - s.y, l = hyp(dx, dy) || 1, v = Math.min(330, l * 4); s.vx = dx / l * v; s.vy = dy / l * v; } else s.vx = s.vy = 0;
      s.x += s.vx * dt; s.y += s.vy * dt; if ((s.cool = (s.cool ?? .35) - dt) <= 0) { s.cool = .33; const seen = new Set(); for (let i = 0; i < s.kite; i++) { const q = nearest(s.x, s.y + 40, 190, seen); if (q) { seen.add(q); bolt(s.x, s.y, q, s.dmg, s.o); } } } if (s.t <= 0) s.dead = true; continue;
    }
    if (s.curl) { const c = Math.cos(s.curl * dt), n = Math.sin(s.curl * dt), vx = s.vx; s.vx = vx * c - s.vy * n; s.vy = vx * n + s.vy * c; if (s.t < s.back0) { s.back0 = 0; s.hit.clear(); } s.back0 ??= s.t / 2; if (s.storm && (s.cool = (s.cool || 0) - dt) <= 0) { s.cool = s.storm; const q = nearest(s.x, s.y, 130); if (q) bolt(s.x, s.y, q, s.dmg * .15, s.o); } }
    if (s.tick) { s.tick(s, dt); if (s.dead) continue; }
    if (s.saw !== undefined) { // bay tới rồi đứng xoay tại chỗ
      if ((s.saw -= dt) <= 0) { s.vx = s.vy = 0; if (s.pull) for (const e of W.foes) { const dx = s.x - e.x, dy = s.y - e.y, l = hyp(dx, dy) || 1; if (!e.f.boss && !e.f.elite && l < 150 * (s.sway ? 1.3 : 1) && l > 12) { e.x += dx / l * 95 * s.pull * dt; e.y += dy / l * 95 * s.pull * dt; } } } if ((s.cool = (s.cool || 0) - dt) <= 0) { s.cool = s.again; s.hit.clear(); }
    }
    if (s.roll) { // lăn, chạm mép sân thì dội lại
      const l = hyp(s.x, s.y); if (l > R - s.r && s.x * s.vx + s.y * s.vy > 0) { const nx = s.x / l, ny = s.y / l, v = 2 * (s.vx * nx + s.vy * ny); s.vx -= v * nx; s.vy -= v * ny; s.hit.clear(); puff(s.x, s.y, '#fff3da', 4); }
      if (s.again && (s.cool = (s.cool || 0) - dt) <= 0) { s.cool = s.again; s.hit.clear(); }
    }
    if (s.home) { const e = nearest(s.x, s.y, 700); if (e) { const dx = e.x - s.x, dy = e.y - s.y, l = hyp(dx, dy) || 1, q = Math.min(1, 7 * dt); s.vx += (dx / l * s.v - s.vx) * q; s.vy += (dy / l * s.v - s.vy) * q; } s.rot = Math.atan2(s.vy, s.vx); if (s.t <= 0) { s.end = 0; s.dead = true; continue; } }
    else if (s.ret && s.t <= 0) { if (!s.back) { s.back = true; s.hit = new Set(); } const dx = s.ret.x - s.x, dy = s.ret.y - s.y, l = hyp(dx, dy) || 1; s.vx = dx / l * 470; s.vy = dy / l * 470; if (l < 28 || s.t < -4) { s.dead = true; if(s.g) s.g.away = 0; } }
    skyShot(s, dt); s.x += s.vx * dt; s.y += s.vy * dt;
    if (s.lob) { if (s.t <= 0) { s.dead = true; if (s.fin) s.fin(s); else if (s.id === 'globe') snowburst(s.x, s.y, 88, s.dmg, s.o, s.up ? .9 : 0); else if (s.id === 'phao') { boom(s.x, s.y, (s.mini ? 55 : 92) * area(), s.dmg, s.o); if (s.up && !s.mini) for (let i = 0; i < 3; i++) { const a = rnd(TAU); shot({ id: 'phao', x: s.x, y: s.y, vx: Math.cos(a) * 200, vy: Math.sin(a) * 200, t: .4, T: .4, lob: 1, mini: 1, dmg: s.dmg * .45, size: 20, spin: 12, o: s.o, late: 1 }); } } else if (s.brew) { puff(s.x, s.y, '#a8e05a', 12); W.zones.push({ x: s.x, y: s.y, r: W.k.brewR * area(), t: 3.4, tick: 0, dmg: s.dmg, psn: 1 }); } else W.zones.push({ x: s.x, y: s.y, r: 62 * area() * (s.up ? 1.5 : 1), t: s.up ? 5 : 3, tick: 0, dmg: s.dmg, fx: 1, w: s.o.w, st: s.o.st, q: s.o.q, qv: s.o.qv, pal: s.o.pal }); } continue; }
    if (s.t <= 0 && !s.ret) { s.dead = true; if (s.fin) s.fin(s); else if (s.pop) fireworks(s); else if (s.cut) slicePizza(s); else if (s.melt) snowburst(s.x, s.y, 46, s.dmg * .6, s.o); else if (s.end === 'boom') boom(s.x, s.y, 80 * area(), s.dmg * .7, s.o); else if (s.end === 'gai') { puff(s.x, s.y, '#a9b84a', 10); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; shot({ id: 'gai', x: s.x, y: s.y, vx: Math.cos(a) * 480, vy: Math.sin(a) * 480, rot: a, t: .5, dmg: s.dmg * .5, size: 22, r: 10, pierce: 1, o: s.o }); } } continue; }
    for (const e of W.foes) {
      if (e.dead || s.hit.has(e) || hyp(e.x - s.x, e.y - s.y) > e.r + s.r) continue; s.hit.add(e); hurtFoe(e, (s.big && (e.f.boss || e.f.elite) ? s.dmg * s.big : s.dmg) * skyTail(s), s.vx * s.kb, s.vy * s.kb, s.o); if (s.on) s.on(e, s);
      if (s.wrap) { ring(e.x, e.y, 80, '#e0c080', .22); for (const q of foesIn(80, e.x, e.y)) { afflict(q, 'slow'); if (q !== e) hurtFoe(q, s.dmg * .5, 0, 0, s.o); } }
      if (s.flare) { const q = nearest(e.x, e.y, 420, s.hit); ray(e.x, e.y, q ? Math.atan2(q.y - e.y, q.x - e.x) : Math.atan2(s.vy, s.vx), 300 * area(), 10, s.dmg * .5, s.o, e); }
      if (s.pop) { s.dead = true; fireworks(s); break; }
      if (s.cut) { s.dead = true; slicePizza(s, e); break; }
      if (s.home && --s.bites > 0) { s.hit.clear(); s.hit.add(e); s.dmg *= .8; s.vx *= -.6; s.vy = s.vy * -.6 + rnd(-160, 160); break; }
      if (s.home) { s.dead = true; if (s.bang) boom(s.x, s.y, 60 * area(), s.dmg * .6, s.o); break; }
      if (s.bounce > 0) { const q = nearest(s.x, s.y, 260, s.hit); if (q) { s.bounce--; const v = hyp(s.vx, s.vy), a = Math.atan2(q.y - s.y, q.x - s.x); s.vx = Math.cos(a) * v; s.vy = Math.sin(a) * v; s.rot = a; s.t = .5; break; } }
      if (s.pierce-- <= 0) { s.dead = true; if (s.melt) snowburst(s.x, s.y, 46, s.dmg * .6, s.o); break; }
    }
  }
  for (const z of W.zones) { z.t -= dt; z.tick -= dt; if (z.tick <= 0) { z.tick = .4; for (const e of W.foes) if (hyp(e.x - z.x, e.y - z.y) < z.r + e.r * .5) { hurtFoe(e, z.dmg, 0, 0, { dot: 1, c: z.psn ? '#b8f07a' : '#ffa04a', w: z.w, pal: z.pal, st: z.st, q: z.q, qv: z.qv, sd: z.dmg * 1.5, zone: 1, el: z.psn ? 'psn' : z.w ? '' : 'fire' }); if (z.psn) { afflict(e, 'slow'); if (Math.random() < .5) afflict(e, 'poison', z.dmg * 2); } if (z.fx && Math.random() < WEAPONS.den.fx[1]) afflict(e, 'burn', z.dmg * 2); } } }
  for (const b of W.bad) { b.t -= dt; const sl = (1 - W.s.slowmo) * napSlow() * cryShotSlow(); if (b.wv || b.hm) crewShot(b, dt * sl); skyBad(b, dt * sl); b.x += b.vx * dt * sl; b.y += b.vy * dt * sl; if (hyp(b.x - p.x, b.y - p.y) < b.r + bodyR() - 3) { crewHitBy(b); hurtMe(b.dmg, b.by); b.t = 0; } if (hyp(b.x, b.y) > R) b.t = 0; }
  for (const q of W.drops) {
    q.t += dt; const dx = p.x - q.x, dy = p.y - q.y, d = hyp(dx, dy) || 1; if (q.t > .25 && d < 85 * W.s.pick) q.pull = true;
    if (q.pull) { const v = 330 + q.t * 200; q.x += dx / d * v * dt; q.y += dy / d * v * dt; } else { q.x += q.vx * dt; q.y += q.vy * dt; keep(q, 18); q.vx *= .92; q.vy *= .92; }
    if (d < 24) { q.end = true; collect(q); }
  }
  W.foes = W.foes.filter(e => !e.dead); W.shots = W.shots.filter(s => !s.dead); W.bad = W.bad.filter(b => b.t > 0); W.drops = W.drops.filter(q => !q.end && !(run.vil && q.id === 'ngoc')); W.zones = W.zones.filter(z => z.t > 0);
  if (W.boss && W.k.gold && !W.over && (W.pickT = (W.pickT ?? 1) - dt) <= 0) { W.pickT = .8; const e = W.foes.find(e => e.f.boss && !e.dead); if (e) { const a = Math.atan2(p.y - e.y, p.x - e.x), l = Math.min(700, hyp(p.x - e.x, p.y - e.y) * 3.2); W.drops.push({ id: 'ngoc', x: e.x, y: e.y, v: 2.2, vx: Math.cos(a) * l, vy: Math.sin(a) * l, t: 0 }); } }
  if (!W.boss && !W.over && !isStory(run)) { const o = Math.ceil(W.t); W.t -= dt; const n = Math.ceil(W.t); if (n !== o && n <= 5 && n > 0) sfx(600, 600, .07, 'square', .04); if (W.t <= 0) endWave(); }
}
function collect(q, k = 1) { if (q.id === 'steak') { if (k === 1) eatSteak(q); return; } if (q.id === 'timmau') { if (k === 1) G.run.hearts = (G.run.hearts || 0) + 1; if (k === 1 && !(W.k.noHeart === 1)) heal(Number.isFinite(q.v) ? q.v : CFG.heartHp); if (!W.k.noHeart) return; q = { id: 'ngoc', v: 4 + G.run.wave * .5 }; } if (k === 1) gearGem(q.v); const v = q.v * W.s.cash * k * (W.omen?.gem || 1); S.coin(); G.run.cash += v; W.got += v; if (k === 1 && hasRelic('r_hoard')) { const p = W.p, e = nearest(p.x, p.y, 420); if (e) { W.fx.push({ k: 'zap', pts: [[p.x, p.y - 20], [e.x, e.y]], x: p.x, y: p.y, t: .16, T: .16 }); hurtFoe(e, 15 * ultD(), 0, 0, { dot: 1, c: '#8ff0d0' }); } }
  if (W.k.gold && k === 1) { W.gold += q.v; while (W.gold >= W.k.gold) { W.gold -= W.k.gold; const p = W.p, e = nearest(p.x, p.y, 700); if (!e) break; tally('arrows'); const a = Math.atan2(e.y - p.y, e.x - p.x); for (const b of W.k.split3 ? [0, -.2, .2] : [0]) shot({ id: 'ten', x: p.x, y: p.y, vx: Math.cos(a + b) * 760, vy: Math.sin(a + b) * 760, rot: a + b, t: 1, dmg: W.k.goldDmg * ultD() * (b ? W.k.split3 : 1), size: b ? 38 : 50, r: 16, pierce: 99, hi: 1 }); act(p, 'iai', .2); } } }
function endWave() {
  luckyCredit(G.run);
  for (const q of W.drops) collect(q, .5); nemLeave(); W.drops = []; W.bad = []; W.shots = []; W.toys = []; W.marks = []; W.zones = []; W.haz = []; crewHush(); for (const e of W.foes) { if (e.dead) continue; e.dead = true; if (G.run.vil && e.f.folk) fleeAway(e); else puff(e.x, e.y, '#fff3da', 3); } W.over = 1.1; skyDone(); secretWave(); const won = settleDare(), job = settleJob(); toast(job ? job[1] + '!' : won ? `Dare won! +${won} gems` : 'Wave clear!'); S.win();
}
function finishFight() {
  if (W.gym) return gymGo(); badgeRest();
  G.run.juice = W.juice; if (W.lost) return showEnd('lost'); if (W.won && G.run.rush) { if (G.run.rush.n < RUSH.length - 1) return rushNext(); rushWon(); } if (W.won && !G.run.endless) return showEnd('won'); if (isTall(G.run) && G.run.wave >= tallEnd(G.run) || isStory(G.run) && storyLast(G.run)) return showEnd('won');
  if(G.run.endless) pearlPay(G.run);
  if (W.won) { earn(40); G.run.cash += 60; } else earn(4 + (isElite(G.run.wave) ? 5 : 0)); if (G.run.endless && (G.run.wave + 1) % 5 === 0) { const c = 10 + G.run.wave; earn(c); toast(`Wave ${G.run.wave + 1}! +${c} coins`); } nextWave();
}
function goEndless() { G.run.endless = true; G.run.cash += 60; nextWave(); }
function nextWave() {
  tally('waves'); if (!G.run.vil) countWave(G.run.char); badgeWave(G.run); if (!isTale(G.run) && !isTour(G.run)) peak('best', G.run.wave + 1); if (!W.hits && G.run.wave >= 2) peak('clean', 1); if (W.p.hp <= 5 && !hasTwist('paper')) peak('thread', 1); if (G.run.wave >= LAST) peak('deep', G.run.wave + 1); saveMeta(); checkAch();
  const run = G.run; if (W.s.pig) { const n = Math.min(20 * run.items.heo, Math.floor(run.cash * W.s.pig)); run.cash += n; run.pig = n; } if (hasRelic('r_goose')) run.cash += 45; fitPay(run); for (let i = 0; i < W.s.cookie; i++) openCookie(run); if (W.s.dough) { run.boon ||= {}; run.boon.hp = (run.boon.hp || 0) + W.s.dough; } buddyHome(run); run.hp = Math.max(1, Math.ceil(W.p.hp)); run.max = W.s.hp; run.wave++; if (run.wave > LAST && !isBoss(run.wave) && !isElite(run.wave) && !forkAt(run.wave) && Math.random() < .6) (run.omens ||= {})[run.wave] = pick(Object.keys(OMENS)); if (run.wave > LAST && !isBoss(run.wave) && Math.random() < .3) (run.meets ||= {})[run.wave] = pick(Object.keys(MEETS)); run.cash = Math.floor(run.cash); run.rerolls = 0; run.bought = 0; run.patches = 0; run.spent = 0; potLuck(run); syncHp(run); if (W.sk.medic) mend(run, W.sk.medic); pinMend(run); campRest(run); if (run.vil) vilRest(run); rollOffers(run); dealHeir(run); dealNem(run);
  run.pick = run.vil || CFG.talentAt.includes(run.wave) || run.wave > LAST && run.talents.length < 3 ? 'talent' : 'skill'; if (run.pick === 'skill') { rollSkills(run); if (!run.choices.length) run.pick = 0; } if (run.pick) openTalent(); else moveOn();
}

/* ---------- vẽ ---------- */
let floor;
function makeFloor() { // mặt trống đồng Đông Sơn
  const B = 70, c = document.createElement('canvas'); c.width = c.height = 2 * (R + B); const x = c.getContext('2d'); x.translate(R + B, R + B); x.lineJoin = 'round';
  const disc = (r, f) => { x.fillStyle = f; x.beginPath(); x.arc(0, 0, r, 0, TAU); x.fill(); }, line = (r, w = 3, s = '#a87840') => { x.strokeStyle = s; x.lineWidth = w; x.beginPath(); x.arc(0, 0, r, 0, TAU); x.stroke(); };
  disc(R + 44, '#1b0d0b'); disc(R + 34, '#8a5a26'); disc(R + 22, '#a9742f'); disc(R + 6, INK); disc(R, '#c99a5c'); disc(R * .82, '#c39153'); disc(R * .56, '#c99a5c'); disc(R * .3, '#bf8d4e');
  const around = (n, r, f) => { for (let i = 0; i < n; i++) { x.save(); x.rotate(i / n * TAU); x.translate(r, 0); f(i); x.restore(); } };
  for (const r of [R * .97, R * .9, R * .82, R * .8, R * .58, R * .56, R * .33, R * .3]) line(r);
  x.fillStyle = '#b58348'; around(90, R * .9, () => { x.beginPath(); x.moveTo(0, -13); x.lineTo(R * .065, 0); x.lineTo(0, 13); x.fill(); });
  around(60, R * .86, () => { x.strokeStyle = '#a87840'; x.lineWidth = 3; x.beginPath(); x.arc(0, 0, 10, 0, TAU); x.stroke(); x.beginPath(); x.arc(0, 0, 3, 0, TAU); x.fill(); });
  x.fillStyle = '#b07d42'; around(14, R * .69, () => { x.rotate(Math.PI / 2); x.scale(1.25, 1.25); x.fill(new Path2D('M-46 4L-20 -2Q-14 -14 -6 -12L-26 -34Q0 -30 12 -10Q26 -8 34 -16Q38 -24 46 -20L66 -16L46 -12Q42 2 24 8Q14 26 -10 34Q0 18 -2 10Q-24 14 -46 4Z')); });
  around(28, R * .44, i => { x.fillStyle = '#b58348'; x.beginPath(); if (i % 2) { x.moveTo(-38, 0); x.lineTo(0, -16); x.lineTo(38, 0); x.lineTo(0, 16); } else x.arc(0, 0, 9, 0, TAU); x.fill(); });
  x.fillStyle = '#e0b469'; x.fill(new Path2D(star(14, R * .27, R * .09))); disc(R * .075, '#ecc67f'); x.strokeStyle = '#a87840'; x.lineWidth = 3; x.stroke(new Path2D(star(14, R * .27, R * .09)));
  x.fillStyle = '#f2b33d'; around(36, R + 28, () => { x.beginPath(); x.arc(0, 0, 5, 0, TAU); x.fill(); }); // thu nhỏ rồi phóng lại cho ra chất pixel
  const n = Math.round(c.width / 2.4), k = document.createElement('canvas'); k.width = k.height = n; k.getContext('2d').drawImage(c, 0, 0, n, n); return blow(k, 2);
}
const put = (id, size, x, y, { rot = 0, flip = 1, fy = 1, sx = 1, sy = 1, white = 0, a = 1 } = {}) => { const hero = isHero(id), beast = isBeast(id), im = sprite(id, size, white, 1); if (!im) return; cx.save(); cx.translate(x, y); if (rot) cx.rotate(rot); cx.scale(flip * sx, fy * sy); cx.globalAlpha = a; if (beast) { const n = id.split('@')[0], b = BEAST[n], f = FOES[b.as || n] || { size: 38, k: 1.1 }, k = (f.k || 1.2) * size / f.size; cx.drawImage(im, -b.w / 2 * k, size * .46 - b.foot * k, b.w * k, b.h * k); } else if (hero) { const k = size / 58; cx.drawImage(im, -HW / 2 * k, size * .5 - 61 * k, HW * k, HH * k); } else cx.drawImage(im, -size * .62, -size * .62, size * 1.24, size * 1.24); cx.restore(); };
// Khung hình của nhân vật: bước đi, thở, chớp mắt
const gait = (id, o, t) => id + (o.moving ? '@w' + Math.floor(t * 9) % 4 : t % 3.4 < .12 ? '@b' : Math.floor(t * 2.4) % 2 ? '@i1' : '');
const shadow = (x, y, r) => { if (r > 0) cx.drawImage(stamp('~shade', 48, 17, c => { c.fillStyle = '#4a240f55'; c.beginPath(); c.ellipse(24, 8.5, 23.5, 8, 0, 0, TAU); c.fill(); }), x - r, y - r * .35, r * 2, r * .7); };
const AIM = new Set(['katana', 'riu', 'tre', 'gay', 'banhmi', 'sung', 'no', 'bua', 'bohung', 'dan', 'slashlight', 'bamboom', 'monkey', 'zeppelin', 'newyear', 'guong', 'lao', 'sauce', 'brolly', 'runmill', 'backpay', 'rubberstamp']), SPINNER = new Set(['tre', 'bamboom']);

const BURST = new Path2D(star(6, 1, .38));
const auraAt = (x, y, r, t) => { const p = new Path2D(); for (let i = 0; i <= 18; i++) { const a = i / 18 * TAU, up = Math.max(0, -Math.sin(a)), q = r * (1 + (i % 2 ? .16 : 0) + up * (.25 + Math.sin(t * 18 + i * 2) * .14)); p.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } return p; };
const hand = (x, y, al, who = G.run.char) => { cx.globalAlpha = al; cx.drawImage(stamp('~hand' + SKIN[who], 15, 15, c => { c.fillStyle = SKIN[who]; c.strokeStyle = INK; c.lineWidth = 2.5; c.beginPath(); c.arc(7.5, 7.5, 5.5, 0, TAU); c.fill(); c.stroke(); }), x - 7.5, y - 7.5, 15, 15); cx.globalAlpha = 1; };
function drawGuns(o, guns, al = 1) {
  for (const g of withSubs(guns)) {
    if (!o.guns && hydRest(g)) { hydGunRest(g, o, al); continue; } if (g.away) continue; if (struck(g.host || g)) { if (g.host) continue; const [x, y] = gunPos(g, o); put('x_cut', 26, x, y); continue; } const w = WEAPONS[g.id], [x, y] = gunPos(g, o), left = Math.cos(g.a) < 0, q = g.swing ? 1 - g.swing / g.T : 0, rg = o.hp0 ? Math.min(150, w.range) : w.range * W.s.range * (1 + (stickSt(g).range || 0)) * reachOf(g) * (g.ra ? quirkRg(g) : 1), who = o.hp0 ? o.hero : G.run.char;
    if(g.soul?.bond===3)put("blackpearl",19,x,y-17);
    if (g.swing && w.melee) {
      if (g.id === 'gay') { const l = rg * Math.sin(q * Math.PI), up = g.lv >= 3; put(gunPic(g), 200, o.x + Math.cos(g.a) * l * (up ? .1 : .5), o.y + Math.sin(g.a) * l * (up ? .1 : .5), { rot: g.a, sx: Math.max(.18, l * (up ? 1.8 : 1) / 200), sy: up ? .5 : .3, a: al }); }
      else { const a = SPINNER.has(g.id) ? g.a + q * TAU : g.a + (q - .5) * 2.2;
        if (SPINNER.has(g.id)) { cx.globalAlpha = .5 * al * (1 - q * .5); cx.strokeStyle = g.id === 'bamboom' ? '#8fdcff' : g.lv >= 3 ? '#ff9a3d' : '#dff0b8'; cx.lineWidth = rg * .34; cx.lineCap = 'butt'; cx.beginPath(); cx.arc(o.x, o.y, rg * .8, a - Math.min(1.7, q * TAU), a); cx.stroke(); cx.lineCap = 'round'; cx.globalAlpha = 1; } put(gunPic(g), rg * .8, o.x + Math.cos(a) * rg * .58, o.y + Math.sin(a) * rg * .58, { rot: a, a: al }); who && hand(o.x + Math.cos(a) * rg * .27, o.y + Math.sin(a) * rg * .27, al, who); }
      continue;
    }
    const kb = (g.kick || 0) * (w.melee ? 0 : 11), gx = x - Math.cos(g.a) * kb, gy = y - Math.sin(g.a) * kb;
    if (g.lv >= 3 || g.ra > 2) { cx.globalAlpha = al * (.42 + Math.sin(W.time * 5 + g.i) * .14); cx.fillStyle = g.ra > 2 ? '#ff6a4a' : '#ffe15a'; cx.beginPath(); cx.arc(gx, gy, 21, 0, TAU); cx.fill(); cx.globalAlpha = 1; } // hào quang tuyệt kỹ; Myth thì đỏ, từ cấp 1
    put(o === W.p ? luckyGunPic(g) : gunPic(g), (32 + g.lv * 2) * (g.host ? .8 : 1), gx, gy, AIM.has(g.id) ? { rot: g.a + (g.id === 'bua' && g.swing ? Math.sin(q * 3) * .9 : 0), fy: left ? -1 : 1, a: al } : { a: al }); if (g.sub) put('tapeon', 20, gx - Math.cos(g.a) * 6, gy + 7, { rot: -.5, a: al }); if (g.st) drawStick(g, gx + Math.cos(g.a) * 5, gy + Math.sin(g.a) * 5 + 3, al);
    if (who && AIM.has(g.id) && g.id !== 'bohung') hand(gx - Math.cos(g.a) * 9, gy - Math.sin(g.a) * 9 + (g.id === 'sung' || g.id === 'newyear' ? 5 : 0), al, who);
  }
}
const zoomOf = (w, h) => clamp(Math.min(w, h) / 640, .74, 1.5), camAt = (q, v) => { const M = R + 60; return v >= 2 * M ? -v / 2 : clamp(q - v / 2, -M, M - v); }; // góc trái trên của khung nhìn khi người chơi đứng ở q, khung rộng v
function draw() {
  const dpr = Math.min(G.sharp || 2, devicePixelRatio || 1), w = cv.clientWidth, h = cv.clientHeight; if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
  if (!W || G.phase !== 'fight') return; if (W.room) return drawRoom(w, h, dpr); floor = floorOf(G.run.map); SHELF.fresh = 2;
  const p = W.p, run = G.run, live = !calm && !G.still, z = zoomOf(w, h) * (live ? 1 + W.punch * .05 : 1), vw = w / z, vh = h / z;
  const gl = glideOf(); let ox = camAt(p.x + gl[0], vw), oy = camAt(p.y + gl[1], vh); if (live) { ox += W.kx + rnd(-1, 1) * W.shake; oy += W.ky + rnd(-1, 1) * W.shake; }
  cx.setTransform(1, 0, 0, 1, 0, 0); cx.fillStyle = MAPS[run.map].out; cx.fillRect(0, 0, cv.width, cv.height); cx.setTransform(z * dpr, 0, 0, z * dpr, -ox * z * dpr, -oy * z * dpr); cx.drawImage(floor, -R - 70, -R - 70, 2 * R + 140, 2 * R + 140); cx.lineCap = 'round'; drawPale(); drawTerra(); drawSkyLow(); drawFinLow(); drawSurf(); drawDark(); if (!run.vil) { drawWind(); drawShroom(); drawBoats(); drawGates(); } drawHaz();

  drawBoard(); drawWalls(ox, oy, vw, vh); drawCrewLow(); drawTeleLow(); drawShowLow(); drawTales(); drawTreeArea(); drawHist(); drawPads(); drawCue(); drawJobLow(); drawEdLow(); drawHolLow(); drawCrowdLow(); drawRankLow(); drawClassLow(); drawFitLow(); drawGearLow(); drawHandcraft(false); drawTrade(false); drawLootLow(); drawCookLow(); drawBuddyLow(); drawEvoLow(); drawSplitLow(); drawGangLow(); drawNemLow(); drawShrine(); drawCryLow(); drawDoorLow(); drawToys(); drawKnots(); drawJars(); drawSilk(); drawRocks(); drawBamboo(); drawMoonLow(); drawHeartsLow(); if (W.hyd) drawHydLow(); if (run.vil) drawVilLow(); if (W.ult) ultOf(run).under?.(W.ult);
  for (const q of W.zones) if (q.psn) { // vũng thuốc của Baba Yoga
    cx.globalAlpha = Math.min(.7, q.t * 1.5); for (const [c, m] of [['#2f6a34', 1], ['#5fb03a', .9], ['#a8e05a', .6]]) { cx.fillStyle = c; cx.beginPath(); for (let i = 0; i <= 24; i++) { const a = i / 24 * TAU, r = q.r * m * (1 + Math.sin(a * 5 + q.x + (calm ? 0 : W.time * 2)) * .05); cx.lineTo(q.x + Math.cos(a) * r, q.y + Math.sin(a) * r); } cx.fill(); }
    cx.fillStyle = '#e4ff9a'; for (let i = 0; i < 6; i++) { const u = (W.time * .8 + i * .37) % 1, a = i * 2.4 + q.y; cx.globalAlpha = Math.min(1, q.t) * (1 - u); cx.beginPath(); cx.arc(q.x + Math.cos(a) * q.r * .6, q.y + Math.sin(a) * q.r * .6 - u * 14, 3 + u * 5, 0, TAU); cx.fill(); } cx.globalAlpha = 1;
  } else drawEmber(q);
  for (const k of W.marks) { const r = FOES[k.id].elite ? 24 : 13; cx.globalAlpha = .5 + .5 * Math.sin(k.t * 22); cx.strokeStyle = '#a3140c'; cx.lineWidth = 7; cx.beginPath(); cx.moveTo(k.x - r, k.y - r); cx.lineTo(k.x + r, k.y + r); cx.moveTo(k.x + r, k.y - r); cx.lineTo(k.x - r, k.y + r); cx.stroke(); } cx.globalAlpha = 1;
  for (const q of W.drops) { shadow(q.x, q.y + 11, 8); put(q.look || q.id, q.look ? 28 : q.id === 'ngoc' ? 20 + q.v * 2 : 28, q.x, q.y + Math.sin(W.time * 6 + q.x) * 2); }
  for (const e of W.foes) if (e.st === 1) { cx.strokeStyle = '#c8281e66'; cx.lineWidth = e.r * 1.6; cx.beginPath(); cx.moveTo(e.x, e.y); const L = e.f.dash ? e.f.dash[2] * e.f.dash[3] : e.f.tell || 390; cx.lineTo(e.x + e.vx * L, e.y + e.vy * L); cx.stroke(); }

  const look = ultLook(), big = (W.k.grow ? 1 + Math.min(.45, run.wave * .05) : W.k.tiny || 1) * dishBig() * look.size * riderBig(), list = W.foes.map(e => [e.y + e.r, 0, e]); if (!W.lost) list.push([p.y + 22, 1]); for (const c of W.clones) list.push([c.y + 22, 2, c]); for (const r of W.rats || []) list.push([r.y + 10, 3, r]); for (const e of W.pals || []) list.push([e.y + e.r, 6, e]); for (const t of W.trees || []) list.push([t.y + 20, 5, t]); if (W.pet && !W.lost) list.push([W.pet.y + (run.pet === 'raven' ? 60 : 14), 4]); jobList(list); lootList(list); buddyList(list); crewList(list); list.sort((a, b) => a[0] - b[0]);
  dimUlt(vw, vh, p.x, p.y); drawRelics(); drawMark(); for (const [, kind, e] of list) {
    if (kind === 6) { drawPal(e); continue; } if (kind === 7) { drawJob(e); continue; } if (kind === 8) { drawDoll(e); continue; } if (kind === 9) { drawBuddy(e); continue; } if (kind === 10) { drawSeg(e); continue; }
    if (kind === 0 && e.f.cast) { drawCast(e); continue; } if (kind === 1 && run.vil) { drawVil(p); continue; } if (kind === 0 && e.hero) { drawPast(e); continue; }
    if (kind === 0) {
      if (e.under) continue; if (e.tp) { drawTele(e); drawEggLink(e); continue; } if (e.down > 0 && e.f.dip) { drawDip(e); continue; } if (e.down > 0) { shadow(e.x, e.y + e.f.size * .4, e.f.size * .42); put(e.look || e.id, e.f.size, e.x, e.y + e.f.size * .28, { flip: e.face, rot: -1.45 * e.face + (e.down < .35 ? rnd(-.08, .08) : 0), a: .85 }); continue; }
      const fr = e.ice > 0, boss = e.f.boss, pace = W.time * (e.st === 2 ? 13 : Math.max(3.2, e.f.spd / 15)) + e.wob, hot = e.st === 1 || e.st === 2 || e.cast > 0 || e.t < .3 && (e.f.shoot || e.f.spit || e.f.heals), id = !isBeast(e.id) ? e.id : `${e.look || e.id}@${fr || calm || e.st === 1 ? 0 : Math.floor(pace) % 4}${hot ? 'a' : ''}`, j = e.st === 1 ? rnd(-2, 2) : 0, sq = calm || fr ? 0 : Math.sin(pace * Math.PI / 2) * .03;
      const hop = e.id === 'cuongthi' ? Math.max(0, Math.sin(W.time * 6 + e.wob)) * 13 : e.f.prize ? Math.max(0, Math.sin(W.time * 9 + e.wob)) * 26 : e.id === 'matroi' ? 7 + Math.sin(W.time * 5 + e.wob) * 4 : e.id === 'duyeu' ? Math.abs(Math.sin(pace * .8)) * 7 : e.id === 'dragon' && e.st === 2 ? 26 : crewHop(e);
      if (e.mut) drawMutUnder(e); if (e.f.tale) drawInk(e, 0); shadow(e.x, e.y + e.f.size * .44, e.f.size * (boss ? .46 : .38)); const hp = Math.sin((e.pop || 0) / .16 * Math.PI) * (boss ? .04 : .22), o = { flip: e.face, sx: (1 + sq) * (1 + hp), sy: (1 - sq) * (1 - hp), rot: -1.3 * e.face * finDown(e) || e.spin || (fr ? 0 : e.st === 2 ? .1 * e.face : 0) }, y = e.y - (fr ? 0 : hop) - hoist(e); if (e.shield > 0) drawShield(e, false); put(id, e.f.size, e.x + j, y, o); if (e.draft) put(id, e.f.size, e.x + j, y, { ...o, white: '#fffaf0', a: .74 }); if (e.flash > 0) put(id, e.f.size, e.x + j, y, { ...o, white: 1, a: boss ? .22 : .8 });
      if (fr && e.stone) put(id, e.f.size, e.x + j, y, { ...o, white: '#a8a4b4', a: .82 });
      if (fr && e.star) for (let i = 0; i < 3; i++) { const b = W.time * 5 + i * TAU / 3; put('e_stun', 14, e.x + Math.cos(b) * e.r * .9, e.y - e.f.size * .5 + Math.sin(b) * 5); }
      else if (fr && e.gold || e.shine > W.time) put(id, e.f.size, e.x + j, y, { ...o, white: '#ffc21a', a: fr ? .72 : .35 });
      else if (fr && !e.stone) { cx.strokeStyle = '#ffd23f'; cx.lineWidth = 3; cx.beginPath(); cx.ellipse(e.x, e.y - e.f.size * .5, 15, 5, 0, 0, TAU); cx.stroke(); }
      const tint = e.shk > 0 && Math.sin(W.time * 30 + e.wob) > .2 ? '#8fdcff' : e.psn > 0 ? '#5fc22e' : e.burn > 0 ? '#ff7a1f' : e.slow > 0 ? '#b57ad6' : 0; if (tint && e.flash <= 0) put(id, e.f.size, e.x + j, y, { ...o, white: tint, a: e.f.boss ? .18 : .34 });
      drawEggLink(e); drawHair(e); drawNeck(e); drawCrewOver(e); if (e.f.tale) drawInk(e, 1); if (e.dazed > 0) for (let i = 0; i < 4; i++) { const b = W.time * 5 + i * TAU / 4; put('e_stun', 24, e.x + Math.cos(b) * 50, e.y - e.f.size * .48 + Math.sin(b) * 12); }
      const top = e.y - e.f.size * .52;
      if (e.paint > W.time) drawPaint(e); if (e.burn > 0) put('hoama', e.f.elite || e.f.boss ? 34 : 24, e.x + 9, e.y - e.r * .6 + Math.sin(W.time * 20) * 2);
      if (e.pins) drawPins(e);
      if (e.rubberUntil > W.time) put('rubberseal', 23, e.x + e.r * .48, top - 8);
      if (e.psn > 0) { cx.fillStyle = '#7fd14a'; cx.strokeStyle = INK; cx.lineWidth = 2; for (let i = 0; i < Math.min(4, e.psn); i++) { const q = (W.time * .9 + i * .27 + e.wob) % 1; cx.globalAlpha = 1 - q; cx.beginPath(); cx.arc(e.x + Math.sin(i * 2.4 + e.wob) * e.r * .8, e.y - q * e.r * 2, 3 + i % 2 * 2, 0, TAU); cx.fill(); cx.stroke(); } cx.globalAlpha = 1; }
      if (e.bld > 0) for (let i = 0; i < e.bld; i++) put('e_bleed', 13, e.x - (e.bld - 1) * 6 + i * 12, top - 4); drawRx(e, top);
      if (e.shk > 0) { cx.strokeStyle = '#e2f6ff'; cx.lineWidth = 2.5; cx.beginPath(); for (let i = 0; i < 2; i++) { const b = Math.floor(W.time * 14) * 2.1 + i * 3; let u = e.x + Math.cos(b) * e.r, v = e.y + Math.sin(b) * e.r; cx.moveTo(u, v); for (let m = 1; m < 4; m++) cx.lineTo(u + Math.cos(b + 2) * m * 8 + Math.sin(b * m * 7) * 6, v + Math.sin(b + 2) * m * 8 + Math.cos(b * m * 5) * 6); } cx.stroke(); }
      if (e.guns) drawArmed(e); if (e.mut) drawMutOver(e); if (e.hat) drawHat(e, hop); if (e.shield > 0) drawShield(e, true); if (e.f.champ && !e.nem) { cx.fillStyle = INK; cx.fillRect(e.x - 42, e.y - 92, 84, 10); cx.fillStyle = '#e03a34'; cx.fillRect(e.x - 40, e.y - 90, 80 * clamp(e.hp / e.hp0, 0, 1), 6); }
    } else if (kind === 1) {
      const up = perch(p); shadow(p.x, p.y + 28 * big, 24 * big); drawEvoBack(p); if (up) { drawPerch(p); cx.save(); cx.translate(0, -up); } if (W.k.iai > 0 && p.still >= W.k.still) { cx.strokeStyle = '#fff'; cx.lineWidth = 3; cx.beginPath(); cx.ellipse(p.x, p.y + 28, 32, 12, 0, 0, TAU); cx.stroke(); }
const q = pose(p), hop = p.moving ? Math.abs(Math.sin(p.walk)) * 6 : 0, rage = (W.k.rage || 0) * wounded(), cr = W.k.still ? clamp(p.still / W.k.still, 0, 1) * .1 : 0;
      if (W.k.ram && p.ramT >= W.k.ram) { cx.globalAlpha = .35; cx.fillStyle = '#ffd75e'; cx.fill(auraAt(p.x, p.y, 38, W.time)); cx.globalAlpha = 1; }
      if (rage > .2) { cx.globalAlpha = Math.min(.55, rage * .6) * (.8 + Math.sin(W.time * 16) * .2); cx.fillStyle = '#e5391f'; cx.fill(auraAt(p.x, p.y, 40 * big + rage * 12, W.time)); cx.globalAlpha = 1; }
      if (p.atk?.k === 'cast') { cx.globalAlpha = p.atk.t / p.atk.T * .8; cx.strokeStyle = '#d9b8ff'; cx.lineWidth = 4; cx.beginPath(); cx.ellipse(p.x, p.y + 28 * big, 40 - p.atk.t / p.atk.T * 16, 14, 0, 0, TAU); cx.stroke(); cx.globalAlpha = 1; }
      if (p.act?.k === 'rise') { cx.globalAlpha = p.act.t / p.act.T * .7; cx.fillStyle = '#ffe9a0'; cx.fillRect(p.x - 34, p.y - 300, 68, 330); cx.globalAlpha = 1; }
      if (ultHas()) { cx.globalAlpha = .55; cx.strokeStyle = '#ffd23f'; cx.lineWidth = 4; cx.beginPath(); cx.ellipse(p.x, p.y + 28 * big, 34 + (calm ? 0 : Math.sin(W.time * 6) * 4), 13, 0, 0, TAU); cx.stroke(); cx.globalAlpha = 1; }
      if (!look.hide) put(dress(W.nap > 0 ? run.char + '@b' : gait(lookOf(run), p, W.time)), 68 * big, p.x + q.x + (rage > .5 ? rnd(-1, 1) : 0), p.y + q.y - hop - hopLift(p) - look.lift - (look.size - 1) * 30, { flip: p.face, sx: q.sx * (1 + p.pop * 1.4 + cr), sy: q.sy * (1 - p.pop * 1.2 - cr), rot: q.rot + (p.moving ? Math.sin(p.walk) * .07 : 0), a: p.inv > 0 && !W.ult && !(W.hop > 0) && !p.climb && Math.sin(W.time * 40) > 0 ? .4 : 1 });
      if (p.act?.k === 'song') put('dan', 50, p.x + p.face * 8, p.y + 8 + q.y, { rot: -.45 * p.face + Math.sin(W.time * 22) * .06, flip: p.face });
      if (!look.lift && !look.hide) drawGuns(p, W.guns);
      if (p.guard) { cx.globalAlpha = .1 + (calm ? 0 : Math.sin(W.time * 4) * .04); cx.fillStyle = '#8fd8ff'; cx.beginPath(); cx.arc(p.x, p.y - 4, 45 * big, 0, TAU); cx.fill(); cx.globalAlpha = .9; cx.strokeStyle = '#d8f4ff'; cx.lineWidth = 3; cx.stroke(); cx.globalAlpha = 1; }
      if (W.eye > 0) put('matxanh', 20, p.x + 24, p.y - 40 * big + Math.sin(W.time * 3) * 3);
      if (W.sk.wisp) for (let i = 0; i < W.sk.wisp; i++) { const [x, y] = wispAt(i); shadow(x, y + 16, 9); put('hoama', 34, x, y + Math.sin(W.time * 9 + i) * 3); }
      if (up) cx.restore();
    } else if (kind === 5) drawTree(e); else if (kind === 4) drawPet(); else if (kind === 3) { shadow(e.x, e.y + 11, 13); const u = e.run && !calm ? Math.abs(Math.sin(W.time * 18 + e.w)) * 5 : 0; put('rat', 34, e.x + (e.hop > 0 ? e.face * 7 : 0), e.y - u, { flip: e.face, rot: e.run && !calm ? Math.sin(W.time * 18 + e.w) * .12 : 0 }); }
    else { shadow(e.x, e.y + 28, 22); const q = pose(e); put(dress(gait(e.clay ? run.char : lookOf(run), { moving: 1 }, W.time + e.a), e.clay ? '@c@clay,clay,clay' : W.wear), 64, e.x + q.x, e.y + q.y - Math.abs(Math.sin(W.time * 12 + e.a)) * 5, { flip: e.face, sx: q.sx, sy: q.sy, rot: q.rot, a: e.clay ? 1 : .6 }); drawGuns(e, e.guns, e.clay ? .85 : .6); }
  }
  if(run.black) blackDraw(run.black);
  if (W.s.stink && !W.lost) for (let i = 0; i < 5; i++) { const b = W.time * .7 + i * TAU / 5, l = (80 + 25 * W.s.stink) * .8; cx.globalAlpha = .3; cx.fillStyle = '#b57ad6'; cx.beginPath(); cx.arc(p.x + Math.cos(b) * l, p.y + Math.sin(b) * l, 9 + Math.sin(W.time * 4 + i) * 3, 0, TAU); cx.fill(); cx.globalAlpha = 1; }
  for (const s of W.shots) { // vệt bay
    if (s.rope) { cx.strokeStyle = '#e9dcc0'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(s.rope.x, s.rope.y); cx.lineTo(s.x, s.y); cx.stroke(); }
    if (s.kite) { shadow(s.x, s.y + 74, 14); continue; } if (s.lob || s.home || s.orb || s.sway || s.hide || s.low || s.r < 0) continue; const v = hyp(s.vx, s.vy) || 1, c = s.hi ? '#ffd23f' : s.id === 'dan1' ? '#ffe15a' : '#fff8ea';
    if (s.spin) { if (v > 60) for (const q of s.hi ? [.03, .06, .09] : [.035, .07]) put(s.pic || s.id, s.size, s.x - s.vx * q, s.y - s.vy * q, { rot: (W.time - q) * s.spin, a: .34 - q * 3 }); }
    else { const l = Math.min(v * .07, s.hi ? 60 : 42); cx.globalAlpha = .6; cx.strokeStyle = c; cx.lineWidth = s.size * .22; cx.beginPath(); cx.moveTo(s.x, s.y); cx.lineTo(s.x - s.vx / v * l, s.y - s.vy / v * l); cx.stroke(); cx.globalAlpha = 1; }
  }
  drawCrewTop(); drawCryTop(); drawWanted(); drawWish(); drawJobTop(); drawEdTop(); drawHolTop(); drawCrowdTop(); drawRookRun(); drawShowTop(); drawWallsTop(); drawToysTop(); drawStalls(); drawTrade(true); drawTurnWork(); drawHem(); drawTroy(); drawGearTop(); drawHandcraft(true); drawLootTop(); drawBuddyTop(); drawEvoTop(); drawGangTop(); drawNemTop(); drawFinTop(); drawMeteors(); drawStory(); drawNap(vw, vh); drawGold(); drawNose(); drawFan(); if (W.k.sew) drawFrank(); drawHearts(); drawCookTop(); drawMoonTop(); if (run.vil) drawVilTop(); drawDoorTop(); if (W.ult) ultOf(run).draw?.(W.ult); for (const s of W.shots) { const up = s.lob ? Math.sin(clamp(s.t / s.T, 0, 1) * Math.PI) * 70 : 0; if (s.hide || s.low) continue; if (s.lob) shadow(s.x, s.y, 11); put(s.pic || s.id, s.size, s.x, s.y - up, { sx: s.sx, sy: s.sy, rot: s.run || s.sway || s.kite ? Math.sin(W.time * (s.run ? 18 : s.sway ? 14 : 4) + s.y * (s.run ? 1 : 0)) * .12 : s.spin ? W.time * s.spin : s.rot || 0, flip: s.flip || 1 }); }
  for (const b of W.bad) if (b.old) { cx.globalAlpha = .75; cx.fillStyle = '#6a3ad0'; cx.beginPath(); cx.arc(b.x, b.y, 18, 0, TAU); cx.fill(); cx.globalAlpha = 1; cx.strokeStyle = '#ffb0e0'; cx.lineWidth = 3; cx.stroke(); }
  for (const b of W.bad) put(b.id, b.sz || (b.old ? 26 : 30), b.x, b.y, b.aim ? { rot: Math.atan2(b.vy, b.vx) } : b.id === 'luama' || b.id === 'hoama' || b.id === 'p_note' || b.id === 'p_q' ? {} : { rot: W.time * 5 });
  drawFx(); drawSkyTop(ox, oy, vw, vh); drawHolSky(ox, oy, vw, vh); drawTxt(ox,oy,vw,vh);
  const low = p.hp < W.s.hp * .3 && !W.lost ? .22 + (calm ? 0 : Math.sin(W.time * 6) * .08) : 0, red = Math.max(low, W.hurtT * 1.3);
  if (red > 0) { cx.setTransform(dpr, 0, 0, dpr, 0, 0); const g = cx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * .32, w / 2, h / 2, hyp(w, h) * .55); g.addColorStop(0, 'rgba(200,20,10,0)'); g.addColorStop(1, `rgba(200,20,10,${red})`); cx.fillStyle = g; cx.fillRect(0, 0, w, h); }
  if (W.omen || hasTwist('dark')) { // sương mù và trăng máu phủ lên sân
    cx.setTransform(dpr, 0, 0, dpr, 0, 0); const X = (p.x - ox) * z, Y = (p.y - oy) * z;
    if (hasTwist('dark')) { const g = cx.createRadialGradient(X, Y, 120 * z, X, Y, 340 * z); g.addColorStop(0, '#120c2400'); g.addColorStop(.6, '#120c24a0'); g.addColorStop(1, '#120c24ee'); cx.fillStyle = g; cx.fillRect(0, 0, w, h); }
    if (omenIs('fog') && !hasTwist('dark')) { const sm = Math.min(w, h) < 600, g = cx.createRadialGradient(X, Y, (sm ? 170 : 130) * z, X, Y, (sm ? 520 : 330) * z); g.addColorStop(0, '#c3d2da00'); g.addColorStop(1, sm ? '#c3d2dab8' : '#c3d2dae2'); cx.fillStyle = g; cx.fillRect(0, 0, w, h); }
    else if (omenIs('moon')) { cx.fillStyle = '#b0101a2b'; cx.fillRect(0, 0, w, h); }
  }
  if (W.fin?.bow > 0) { cx.setTransform(dpr, 0, 0, dpr, 0, 0); drawCurtain(w, h); }
  drawIris(w, h, dpr, (p.x - ox) * z, (p.y - oy) * z); drawThumb(dpr);
}
function drawFx() { // hạt, tia, vòng sáng
  for (const f of W.fx) {
    if (f.k === 'dot') { const r = f.r * Math.min(1, f.t * 4), u = r * .55; cx.fillStyle = f.c; cx.fillRect(f.x - r, f.y - u, r * 2, u * 2); if (r > 2.5) cx.fillRect(f.x - u, f.y - r, u * 2, r * 2); continue; } // hạt vuông vát góc: hợp hình pixel, nhẹ hơn hình tròn nhiều
    const q = 1 - f.t / f.T; if (f.k === 'bit') { drawBit(f, q); continue; }
    if (f.k === 'line') { cx.strokeStyle = f.c; cx.lineWidth = 4 * (1 - q) + 1; cx.beginPath(); cx.moveTo(f.x, f.y); cx.lineTo(f.x - f.vx * .045, f.y - f.vy * .045); cx.stroke(); continue; }
    if (f.k === 'luckyStar') { const scale = .7 + q; put('lucky_curtain', 96, f.x, f.y - q * 32, { a: 1 - q, sx: scale, sy: scale }); continue; }
    if (f.k === 'beam') { cx.save(); cx.translate(f.x, f.y); cx.rotate(f.a); for (const [c, m] of [[f.c, 1], ['#ffffff', .45]]) { cx.fillStyle = c; cx.fillRect(0, -f.r * m * (1 - q), f.l, f.r * 2 * m * (1 - q)); } cx.restore(); continue; }
    if (f.k === 'slit') { cx.save(); cx.translate(f.x, f.y); cx.rotate(f.a); const l = f.r * Math.min(1, .3 + q * 2.4), m = f.r * .1 * (1 - q); for (const [c, u] of [[f.c, 1], ['#fff', .45]]) { cx.fillStyle = c; cx.beginPath(); cx.moveTo(-l, 0); cx.quadraticCurveTo(0, -m * u * 2, l, 0); cx.quadraticCurveTo(0, m * u * 2, -l, 0); cx.fill(); } cx.restore(); continue; }
    if (f.k === 'aim') { const m = f.r * (1.9 - Math.min(1, q * 2.5) * .9); cx.globalAlpha = 1 - q * q; cx.strokeStyle = '#ff3b2e'; cx.lineWidth = 4; cx.beginPath(); cx.arc(f.x, f.y, m, 0, TAU); for (let i = 0; i < 4; i++) { const b = i * Math.PI / 2; cx.moveTo(f.x + Math.cos(b) * m * .55, f.y + Math.sin(b) * m * .55); cx.lineTo(f.x + Math.cos(b) * m * 1.35, f.y + Math.sin(b) * m * 1.35); } cx.stroke(); cx.globalAlpha = 1; continue; }
    if (f.k === 'flee') { fleeFx(f); continue; }
    if (f.k === 'corpse') { const m = f.size > 150 ? 1 - q * .7 : 1.12 - q * .8; put(f.id, f.size, f.x, f.y - Math.sin(q * Math.PI) * 22, { flip: f.flip, rot: f.vr * q * .34, sx: m, sy: m, a: 1 - q * q }); if (q < .3) put(f.id, f.size, f.x, f.y - Math.sin(q * Math.PI) * 22, { flip: f.flip, rot: f.vr * q * .34, sx: m, sy: m, white: 1, a: .7 }); continue; }
    if (f.k === 'star' || f.k === 'muz') { cx.save(); cx.translate(f.x, f.y); cx.rotate(f.a); const m = f.r * (f.k === 'star' ? .6 + q * .6 : 1 - q * .4); cx.scale(f.k === 'muz' ? m * 1.5 : m, m); cx.globalAlpha = 1 - q * .6; cx.fillStyle = '#ffe15a'; cx.fill(BURST); cx.scale(.55, .55); cx.fillStyle = '#fff'; cx.fill(BURST); cx.restore(); continue; }
    if (f.k === 'flash') { cx.globalAlpha = .7 * (1 - q); cx.fillStyle = '#fff3c4'; cx.beginPath(); cx.arc(f.x, f.y, f.r * (.7 + q * .3), 0, TAU); cx.fill(); cx.globalAlpha = 1; continue; }
    cx.globalAlpha = 1 - q; cx.lineWidth = 9 * (1 - q) + 2;
    if (f.k === 'ring') { cx.strokeStyle = f.c; cx.beginPath(); cx.arc(f.x, f.y, f.r * (.35 + .65 * q), 0, TAU); cx.stroke(); }
    else if (f.k === 'zap') { for (const [c, l] of [[f.c || '#2f6fd0', 10], ['#e8f6ff', 4]]) { cx.strokeStyle = c; cx.lineWidth = l; cx.beginPath(); f.pts.forEach(([a, b], i) => { if (!i) return cx.moveTo(a, b); const [u, v] = f.pts[i - 1]; cx.lineTo((u + a) / 2 + Math.sin(i * 9) * 16, (v + b) / 2 + Math.cos(i * 7) * 16); cx.lineTo(a, b); }); cx.stroke(); } }
    else { const e2 = f.a - f.h + 2 * f.h * Math.min(1, q * 1.6); cx.fillStyle = f.c || (f.hi ? '#ffd23fb0' : '#fff8eaaa'); cx.beginPath(); cx.arc(f.x, f.y, f.r, f.a - f.h, e2); cx.arc(f.x + Math.cos(f.a) * f.r * .2, f.y + Math.sin(f.a) * f.r * .2, f.r * .62, e2, f.a - f.h, true); cx.fill(); cx.strokeStyle = '#fff'; cx.lineWidth = 4; cx.beginPath(); cx.arc(f.x, f.y, f.r, f.a - f.h, e2); cx.stroke(); } cx.globalAlpha = 1;
  }
}
function drawTxt(ox,oy,vw,vh) { // số sát thương và chữ nổi
  cx.textAlign = 'center'; cx.lineJoin = 'round';
  for (const t of W.txt) {
    if(t.banter){
      const x=clamp(t.x,ox+104,ox+vw-104),y=clamp(t.y,oy+45,oy+vh-35),l=t.s.length*5+16;
      cx.globalAlpha=Math.min(1,t.t*3);cx.fillStyle='#2b1a42';cx.fillRect(x-l,y-17,l*2,33);
      cx.fillRect(x-6,y+16,12,5);word(t.s,25,18,x,y,t.c);continue;
    }
    const age = t.T - t.t, pop = age < .1 ? 1 + (t.big ? .9 : .45) * (1 - age / .1) : 1; cx.globalAlpha = Math.min(1, t.t * 3); if (inkDry()) { word(t.s, t.big ? 36 : 25, (t.big ? 36 : 25) * pop, t.x, t.y, t.c); continue; } lettering(cx, Math.round((t.big ? 36 : 25) * pop)); cx.strokeStyle = INK; cx.strokeText(t.s, t.x, t.y); cx.fillStyle = t.c; cx.fillText(t.s, t.x, t.y); } cx.globalAlpha = 1;
}
function drawThumb(dpr) { // cần điều khiển trên điện thoại
  if (input.stick) { const s = input.stick; cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.fillStyle = '#fff3'; cx.beginPath(); cx.arc(s.x, s.y, 52, 0, TAU); cx.fill(); cx.fillStyle = '#fffb'; cx.beginPath(); cx.arc(s.x + s.dx * 42, s.y + s.dy * 42, 22, 0, TAU); cx.fill(); }
}
let prev = 0;
// Máy yếu: đang đánh mà khung hình cứ chậm thì vẽ sân ở độ phân giải thấp hơn (2 → 1.5 → 1)
let lagN = 0, lagS = 0, lagWas = 0, lagOff = 0;
function easeOff(ms) {
  if (ms > 200 || lagOff) return; lagN++; lagS += ms; if (lagN < 90) return; const avg = lagS / lagN, now = G.sharp || Math.min(2, devicePixelRatio || 1); lagN = lagS = 0;
  if (lagWas && avg > lagWas * .85) { G.sharp = 0; lagOff = 1; return; } // hạ rồi mà không nhanh hơn: máy đang khoá 30 hình/giây chứ không yếu, trả lại nét như cũ
  lagWas = 0; if (avg > 24 && now > 1) { lagWas = avg; G.sharp = Math.max(1, now - .5); }
}
// Một khung hình lỗi thì bỏ khung đó, đặt lại mặt vẽ rồi chạy tiếp. Lỗi vẫn hiện ở console, mỗi lỗi một lần.
const slips = new Set();
function slip(e) { cv.width = cv.width; const s = String(e?.stack || e); if (slips.has(s)) return; slips.add(s); setTimeout(() => { throw e; }); }
function frame(t) {
  requestAnimationFrame(frame); try { turn(t); } catch (e) { slip(e); } try { tendShelf(t); draw(); if (G.phase === 'fight') hud(); } catch (e) { slip(e); }
}
// Nhịp thời gian của trận: vừa trúng đòn nặng thì chậm sâu, sau đó nhanh dần về bình thường, không nhảy cóc
function tempo(dt) { if (W.stop > 0) { W.stop -= dt; return .16; } if (!(W.slowT > 0)) return 1; const k = Math.max(.35, 1 - W.slowT * 2.4); W.slowT -= dt; return k; }
// Khung hình bỗng chậm hẳn so với lúc bình thường (hay tụt dưới 26 hình một giây) thì bớt hạt và chữ bay, máy khoẻ lại thì trả về
const LITE = { ms: 16, base: 34, k: 1 };
function feelLag(dt) { if (dt > .2) return; LITE.ms += (dt * 1000 - LITE.ms) * .08; LITE.base = Math.max(8, Math.min(LITE.base, LITE.ms)); const slow = LITE.ms > Math.min(38, LITE.base * 1.45); if (slow) LITE.k = Math.max(.35, LITE.k - dt * 2); else LITE.k = Math.min(1, LITE.k + dt * .4); }
function turn(t) {
  pollPad(t);
  stageFrame(t); if (G.phase === 'fight' && !G.paused && !G.manual) easeOff(t - prev); else lagN = lagS = 0;
  if (G.phase === 'fight' && !G.paused && !G.manual) feelLag((t - prev) / 1000 || 0); const dt = Math.min(.05, (t - prev) / 1000 || 0); prev = t;
  if (G.phase === 'fight' && !G.paused && !G.manual) { const q = dt * tempo(dt); step(q / 2); if (G.phase === 'fight') step(q / 2); }
  if (G.phase === 'fight' && !G.paused && t - savedAt > (W.ult ? 2500 : 1000)) keepFight(true);
}
