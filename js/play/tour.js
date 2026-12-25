// Home and Away: chuyến lưu diễn năm chặng, mỗi tướng có map sân nhà (được cộng chỉ số) và map sân khách (bị trừ chỉ số).
// Chế độ riêng: Danger thường, Endless, Daily, Boss Rush, Tall Tales và truyện không dính gì tới bảng này.
// Mỗi chặng hai wave, chặng cuối là trùm. Trước mỗi chặng chọn 1 trong 3 map; sân càng khó chịu càng nhiều xu và sao.
// Sân khách có khán giả ném cà chua. Hạ đủ quái thì họ đổi phe: hết bị trừ chỉ số và quay ra ném quà.
// run.tour = { L: các map đã chọn, ask: ba map đang chờ chọn, fan, love }. W.crowd là đám đông trong trận, chỉ có dữ liệu thuần, nằm trong FROZEN.
const UPS = { hp: [.2, '+20% max HP'], dmg: [.18, '+18% damage'], as: [.18, '+18% attack speed'], armor: [3, '+3 armor'], spd: [.12, '+12% move speed'], crit: [.15, '+15% crit chance'], range: [.2, '+20% range'], regen: [.6, '+0.6 HP per second'], cash: [.3, '+30% gems'] };
const DOWNS = { hp: [-.2, '−20% max HP'], dmg: [-.2, '−20% damage'], as: [-.2, '−20% attack speed'], armor: [-3, '−3 armor'], spd: [-.12, '−12% move speed'], range: [-.2, '−20% range'] }, SHARE = ['hp', 'dmg', 'as', 'spd', 'range']; // SHARE: nhân theo phần trăm, còn lại thì cộng thẳng
// Mỗi tướng hai dòng: sân nhà, rồi sân khách. Mỗi mục là "map chỉ-số lý do".
const FEEL = Object.fromEntries(Object.entries({
  giong: ['drum hp Grew up here|market regen Rice for days|splash dmg Front row seat|lagoon armor Hometown bay', 'crater armor Bamboo burns|sands hp Nothing grows here|torii spd No horses past the gate|court spd Too many rules'],
  tam: ['market hp Fish friends everywhere|lagoon regen Waters herself|splash crit Loves a comeback story|torii spd Reborn at every gate', 'crater hp Wilts in the heat|fjord spd Lost a slipper in the snow|sands armor Petals drying out|vault range Flowers need light'],
  thachsanh: ['woods dmg Plenty of firewood|drum as Finally, a beat|splash range Perfect acoustics|vault crit Good with caves', 'lagoon as Soggy strings|sky dmg The wind steals the tune|sands spd Sand in the lute|court armor Framed again'],
  samurai: ['torii dmg Home turf|fjord crit Cold and calm|court armor Respects the rules|drum range Room to swing', 'lagoon as Cannot stand still|sky dmg Focus blown away|loa spd Refuses to go around|woods range Bouncy ground, bad form'],
  viking: ['fjord armor Home ice|lagoon spd Born on a boat|woods regen Mushroom stew|crater dmg Basically a forge', 'loa hp Horns stuck in every gate|vault spd Helmet hits the ceiling|court as Hates waiting his turn|torii dmg Shoes off, axe off'],
  caoboi: ['sands crit Dust and duels|crater dmg Hot lead weather|vault cash Bank job|drum spd Open range', 'lagoon dmg Wet gunpowder|fjord as Frozen trigger finger|market spd The horse will not board|splash range Shot the wrong puppet'],
  xacuop: ['sands hp Welcome home, Your Highness|vault armor Cozy as a tomb|crater regen A nice dry heat|loa range Loves a good tomb maze', 'woods armor Mold, mold everywhere|splash armor Coming unwrapped|market hp Soggy all day|fjord as Stiff as a board'],
  ngokhong: ['sky spd Rides clouds for fun|woods as Trees to swing on|crater armor Survived the furnace|market regen Peaches everywhere', 'lagoon dmg Never liked swimming|court as Grounded for cheating|vault range Stuck under a rock again|torii armor The guards remember him'],
  lucha: ['sky dmg Hometown crowd|splash hp Born for the stage|lagoon spd Cannonball off the top rope|crater crit Hotter than salsa', 'fjord spd Slips off the ropes|sands dmg Sand in the mask|court armor No masks allowed|torii as The crowd is too polite'],
  robin: ['woods crit Knows every tree|vault cash So much to redistribute|loa dmg Finally, a bigger bow|torii range Clean archery lanes', 'lagoon range Arrows drift|sky dmg Crosswind|sands hp No shade, no trees|crater armor Tights do melt'],
  gorgon: ['court crit Everybody stares|sands range Snakes love the sun|torii armor Collects statues|drum dmg Clear line of sight', 'loa spd Keeps petrifying the gates|splash dmg Puppets cannot see her|vault range Too dark for eye contact|lagoon as Frizzy snakes'],
  dracula: ['vault armor Nice and dark|torii spd Perfect for night walks|woods hp Smells like home|fjord dmg The days are short', 'sands hp Way too much sun|sky armor Even closer to the sun|market as Right by the garlic stall|drum range Nowhere to lurk'],
  piper: ['splash as Joined the orchestra|woods regen Hills like home|market cash Fat, happy rats|court range Everyone follows along', 'loa as The tune goes in circles|sky range The tune blows away|lagoon hp Rats abandon ship|drum as Drummed out of town'],
  baba: ['woods dmg Her own backyard|fjord regen Good soup weather|crater as Free fire for the pot|court crit Flamingo pose', 'drum spd No herbs in sight|splash as Too loud to meditate|sky armor Her hut gets airsick|market dmg Everyone wants the recipe'],
  anansi: ['splash crit He pulls the strings|sands dmg Warm like home|vault range Great corners for webs|loa as The whole fort is a web', 'fjord as Frozen silk|woods spd Birds, so many birds|sky range Webs blow away|court hp The Queen hates spiders'],
  cuoi: ['drum regen Good soil|sky range Closer to the moon|woods hp Staff meeting|market cash Sells fruit on the side', 'sands hp Nothing takes root|crater dmg The office is on fire|vault as Plants need light|fjord spd Frozen branches'],
  sisy: ['crater dmg Uphill both ways|vault armor Used to rock bottom|sky crit Finally, the top|loa spd Finally rolls in circles', 'sands spd The boulder keeps sinking|market hp A boulder on a boat|fjord as It just slides back|woods dmg Rolling stone, all moss'],
  pino: ['splash hp Cousins on strings|court crit Everybody lies here|woods armor Family reunion|drum range Room for the nose', 'crater hp Made of firewood|lagoon as Bad whale memories|market spd The nose bumps every boat|loa dmg The nose hits every wall'],
  charm: ['sands dmg Snakes love it here|vault range The echo helps|market as Street show crowd|sky armor Met a feathered cousin', 'fjord spd Snakes hibernate|splash as Double booked|drum dmg The drums drown the flute|torii dmg Quiet hours'],
  rip: ['woods regen Best nap ever|torii hp Tatami for one|sky armor Pillow clouds|fjord crit Long winter sleep', 'splash spd Too loud to nap|crater armor The blanket is on fire|market as Opens at 4 a.m.|drum dmg Someone keeps drumming'],
  midas: ['vault cash Kid in a gold shop|loa dmg A golden turtle? Dibs|court armor The crown fits|sands hp Golden sands', 'market hp Cannot eat gold fruit|torii spd Gold shoes, polished floors|crater armor Gold melts|woods as Golden mushrooms, no dinner'],
  bom: ['market cash Trades his way up|lagoon spd Fans his own sail|sky range The wind is on his side|crater armor Keeps himself cool', 'fjord hp Fanning in the snow|vault dmg No breeze at all|court as Rich folks everywhere|torii spd Blew out the candles'],
  cupid: ['court hp The Queen loves hearts too|splash crit A puppet romance? Yes please|market regen Honeymoon on the river|sky range Finally, room to fly', 'vault dmg Love is blind, not a bat|crater as The arrows melt|fjord spd Bare legs, deep snow|woods range Toadstools catch every arrow'],
  hem: ['court crit Velvet is worth the trip|splash armor Handy with puppet strings|woods hp Caught a giant here once|torii range Silk from a faraway loom', 'fjord spd Fingers too numb to sew|lagoon hp Salt ruins the good thread|market as The thimbles keep sinking|crater dmg Hemp is rather flammable'],
  bamboo: ['drum hp Bamboo grows by the drum|market spd Plenty of room on the bank|woods range The forest lends a hand|loa armor A golden turtle knows a trick', 'fjord spd The bamboo freezes solid|crater hp Dry bamboo catches fire|splash as The joints are waterlogged|court range Too many rules for a pole'],
  hyde: ['vault armor Nobody can see the change|loa crit Great walls to hide behind|fjord as Foggy and cold, like Edinburgh|court dmg Late for a very odd date', 'sands range Too bright to hide|torii armor Too polite for Mr Hyde|lagoon spd The coat is soaking wet|drum as The beat gives him a headache'],
  frank: ['fjord hp Retired to the Arctic once|sky dmg Right next to the lightning|splash armor Held together by strings|vault regen Dark and dusty, like the lab', 'crater as Fire bad|lagoon hp Stitches hate salt water|market spd Those crowds with torches again|court range Tiny cups, big hands'],
  son: ['drum armor His own backyard peak|sky dmg Peak performance|crater hp Still a mountain|torii regen Fuji says hi', 'lagoon hp The old flood rival|market spd Too much water|splash dmg Heckled by the Water God|sands armor The hills keep moving'],
  thumb: ['court spd Everyone is a giant here|woods crit Left breadcrumbs|splash dmg Exactly puppet sized|torii range Little gates, big steps', 'drum as Every beat knocks him over|sands hp Sinks right in|sky armor Blown off his feet|loa spd The gates close too fast'],
  curu: ['woods spd Nobody can track him|market regen River life|sky crit Jungle temple|lagoon hp Loves the rain', 'vault spd No trees underground|fjord dmg Barefoot in the snow|crater hp Smells like forest fire|court armor Those poor hedges'],
  seoul: ['splash as Live on stage|drum dmg The biggest drum ever|torii crit Fan meeting|fjord spd Ice dance champion', 'loa spd The stage will not hold still|lagoon as The stage got soaked|woods range No signal|vault dmg The lights went out'],
  zade: ['vault crit She wrote this cave|sands regen Nights like home|lagoon range Sinbad left a map|loa dmg A love story with a traitor', 'fjord as The ink froze|sky range Lost her page|crater armor Paper and lava|market dmg Too noisy for a story'],
}).map(([id, L]) => [id, Object.fromEntries(L.flatMap((s, away) => s.split('|').map(q => { const [m, k, ...w] = q.split(' '); return [m, { away, k, why: w.join(' ') }]; })))]));
// Độ khó theo chặng, thay cho số nhân riêng của map: chặng nào cũng vừa sức dù map mở muộn hay sớm
const STOPS = [{ hp: 1, dmg: .9 }, { hp: 1.12, dmg: .98 }, { hp: 1.24, dmg: 1.06 }, { hp: 1.34, dmg: 1.12 }, { hp: 1.3, dmg: 1.08 }];
const GRADE = { home: { star: 1, coin: 1.5, ic: 'g_up', name: 'Home' }, even: { star: 2, coin: 2, ic: '', name: 'Neutral' }, away: { star: 3, coin: 3, ic: 'g_down', name: 'Away' } };
const isTour = r => !!r?.tour, feelOf = (id, map) => FEEL[id]?.[map], gradeOf = (id, map) => { const f = feelOf(id, map); return f ? f.away ? 'away' : 'home' : 'even'; };
const stopAt = r => Math.min(STOPS.length - 1, r.wave >> 1), stopDue = r => isTour(r) && r.tour.L.length <= stopAt(r);
const tourStars = r => r.tour.L.reduce((n, m) => n + GRADE[gradeOf(r.char, m)].star, 0), tourBest = id => META.st.tour?.[id] || 0, tourDone = () => Object.keys(CHARS).filter(tourBest).length;
const FAN_NEED = [46, 110, 175, 280, 40], fanNeed = r => FAN_NEED[stopAt(r)], // khoảng 70% số quái của hai wave
  booed = r => isTour(r) && !r.tour.love && r.tour.L.length > stopAt(r) && gradeOf(r.char, r.map) === 'away';
const harsh = (m, k) => ({ ...m, hp: m.hp * k, dmg: m.dmg * k, bhp: m.bhp * k }); // map dễ (mild) thì khó dần theo Danger, để Danger 5 ở đó vẫn đáng gờm
function mapOf(run, id = run.map) { // số nhân của map, đã tính theo chặng nếu đang lưu diễn
  const m = MAPS[id]; if (!isTour(run)) return m.mild && run.danger > 1 ? harsh(m, 1 + m.mild * (run.danger - 1)) : m; const s = STOPS[stopAt(run)]; return { ...m, hp: s.hp, dmg: s.dmg, bhp: .55 * m.bhp + .5, bdmg: .5 * m.bdmg + .52, coin: GRADE[gradeOf(run.char, run.map)].coin };
}
function tourAdd(run, s) { const f = isTour(run) && run.tour.L.length > stopAt(run) && feelOf(run.char, run.map); if (!f || f.away && run.tour.love) return; const v = (f.away ? DOWNS : UPS)[f.k][0]; if (SHARE.includes(f.k)) s[f.k] *= 1 + v; else s[f.k] += v; }

/* ---------- chọn chặng ---------- */
function rollStops(r) { // cố cho đủ ba loại sân, không lặp lại map đã tới
  const free = shuffled(Object.keys(MAPS).filter(m => !r.tour.L.includes(m))), L = ['home', 'even', 'away'].map(g => free.find(m => gradeOf(r.char, m) === g)).filter(Boolean); for (const m of free) if (L.length < 3 && !L.includes(m)) L.push(m);
  r.tour.ask = L.sort((a, b) => GRADE[gradeOf(r.char, a)].star - GRADE[gradeOf(r.char, b)].star); r.pick = 'stop';
}
function newTour(char) {
  newRun(char, 'drum', Math.min(dangerMax(), store.get().danger || 0), null, { n: 0, t: 0 }); const r = G.run; delete r.rush; r.tour = { L: [], ask: [], fan: 0, love: 0 }; rollStops(r); openStops();
}
const effect = f => f ? `<span class="eff ${f.away ? 'bad' : 'good'}">${(f.away ? DOWNS : UPS)[f.k][1]}</span>` : '<span class="eff">No effect</span>', gradeMark = g => GRADE[g].ic ? `<i class="gm ${g}">${ic(GRADE[g].ic, GRADE[g].name)}</i>` : '';
const starRow = (n, label = 'Stars') => `<span class="stz" role="img" aria-label="${label}: ${n}">${ic('g_star').repeat(n)}</span>`;
function tourLine(r) { const at = stopAt(r); return `<div class="route tourl" role="img" aria-label="Stop ${at + 1} of ${STOPS.length}">${STOPS.map((_, i) => { const m = r.tour.L[i], g = m && gradeOf(r.char, m); return `<i class="${i < at ? 'past' : i === at ? 'now' : ''} ${m ? g : 'dot'}">${i === at ? img(lookOf(r), 64) : m ? img(MAPS[m].boss, 64) : ''}</i>`; }).join('')}</div>`; }
function openStops() {
  const r = G.run, at = stopAt(r), last = at === STOPS.length - 1; G.phase = 'talent'; $('toast').classList.remove('on'); syncHp(r);
  $('talent').innerHTML = `${homeBtn()}<div class="tal-wrap stops"><h2>${last ? 'The final stop' : `Stop ${at + 1} of ${STOPS.length}`}</h2>${tourLine(r)}${r.wave ? lifeHTML('') : ''}<div class="tals">${r.tour.ask.map((m, i) => { const g = gradeOf(r.char, m), f = feelOf(r.char, m), q = GRADE[g]; return `<button data-stop="${m}" class="${g}" aria-label="${MAPS[m].name}, ${q.name}${f ? ': ' + (f.away ? DOWNS : UPS)[f.k][1] : ''}"><span class="pic"><img class="view" src="${mapThumb(m)}" alt="">${gradeMark(g)}</span><b>${MAPS[m].name}</b>${f ? `<span class="why">${f.why}</span>` : `<span class="why">${MAPS[m].s}</span>`}${effect(f)}<em>${starRow(q.star)}<span>${ic('coin', 'Coins')}×${q.coin}</span></em><kbd>${i + 1}</kbd></button>`; }).join('')}</div></div>`;
  show('talent'); $('talent').scrollTop = 0; keepSave();
}
function takeStop(m) {
  const r = G.run; if (r.pick !== 'stop' || !r.tour?.ask.includes(m)) return; r.pick = 0; r.map = m; r.tour.L.push(m); r.tour.ask = []; r.tour.fan = r.tour.love = 0; syncHp(r); S.up(); if (r.wave) openShop(); else go();
}
function goodTour(r) { // ván lưu: số chặng đã chọn phải khớp với wave đang đứng
  const t = r.tour, ok = L => Array.isArray(L) && L.every(m => MAPS[m]) && new Set(L).size === L.length; if (!t || !ok(t.L) || !ok(t.ask) || !nums(t, 'fan love') || r.endless || r.rush || r.daily || !(r.wave >= 0 && r.wave <= LAST)) return false;
  const at = stopAt(r), n = t.L.length; if (r.pick === 'stop') return n === at && t.ask.length === 3 && !r.fight; return n === at + 1 ? t.L[at] === r.map : n === at && r.wave > 0 && !r.fight;
}

/* ---------- khán giả trong trận ---------- */
function startCrowd(run) { W.crowd = isTour(run) ? { cd: 5, fly: [], pop: 0 } : null; if (W.crowd && !G.manual && booed(run) && !store.get().booed) { store.set({ booed: 1 }); news.push({ ic: 'tomato', name: 'Tough crowd', s: 'Beat monsters to win them over' }); checkAch(); } }
const fanMood = r => gradeOf(r.char, r.map) === 'even' ? 'even' : booed(r) ? 'away' : 'home';
function tourKill(e) { const r = G.run; if (!booed(r) || W.over || e.pal) return; r.tour.fan += e.f.champ ? 8 : e.f.elite ? 4 : 1; if (r.tour.fan >= fanNeed(r)) winCrowd(); }
function winCrowd() { // khán giả đổi phe
  const r = G.run, p = W.p; r.tour.love = 1; r.tour.fan = fanNeed(r); evoPower(); W.crowd.cd = 1.2; W.crowd.pop = 1.4; W.haz = W.haz.filter(h => !h.tom); W.crowd.fly = []; heal(Math.round(W.s.hp * .15)); earn(4); tally('crowds'); toast('They love you!'); act(p, 'grow', .7); for (const l of [130, 260]) ring(p.x, p.y, l, l > 200 ? '#ff8fd0' : '#ffd23f', .5); for (let i = 0; i < 16; i++) puff(p.x + rnd(-190, 190), p.y + rnd(-150, 150), pick(['#ffd23f', '#ff6ab8', '#8fe0ff', '#8ff0a0']), 2); if (!G.manual) { S.win(); checkAch(); }
}
function stepCrowd(dt) {
  const c = W.crowd, r = G.run, p = W.p; if (!c || W.over) return; const mood = fanMood(r); c.pop = Math.max(0, c.pop - dt);
  if (W.boss && booed(r)) { const e = W.foes.find(q => q.f.boss); if (e) { const n = fanNeed(r) * Math.min(1, (1 - e.hp / e.hp0) / .5); if (n > r.tour.fan) r.tour.fan = n; if (r.tour.fan >= fanNeed(r)) winCrowd(); } }
  if (mood !== 'even' && (c.cd -= dt) <= 0 && c.fly.length < 4) { // ném quà, hoặc ném cà chua chừa đường chạy
    const bad = mood === 'away', a = Math.atan2(p.y, p.x) + rnd(-.9, .9), o = bad ? { x: p.x + (p.vx || 0) * .45 + rnd(-40, 40), y: p.y + (p.vy || 0) * .45 + rnd(-40, 40) } : { x: p.x + rnd(-150, 150), y: p.y + rnd(-130, 130) }; keep(o, 50); c.cd = bad ? rnd(3.2, 4.4) : rnd(8, 10); c.fly.push({ x: o.x, y: o.y, a: Math.cos(a) * (R + 34), b: Math.sin(a) * (R + 34), t: 1.15, bad: bad ? 1 : 0, id: bad ? 'tomato' : Math.random() < .4 ? 'timmau' : 'ngoc' }); if (bad) danger(o.x, o.y, 58, 1.15, foeDmg(6), { c: '#ff5a3a', by: ['tomato', 'a rotten tomato'], tom: 1 });
  }
  for (const f of c.fly) if ((f.t -= dt) <= 0) { f.end = 1; if (f.bad) { for (let i = 0; i < 7; i++) puff(f.x + rnd(-26, 26), f.y + rnd(-20, 20), i % 2 ? '#ff4a3a' : '#ff8a5a', 2); if (!quiet('splat', .1)) noise(700, 200, .12, .12, 1.4); } else { puff(f.x, f.y, '#fff6df', 6); W.drops.push({ id: f.id, x: f.x, y: f.y, v: f.id === 'timmau' ? CFG.heartHp : 3 + G.run.wave * .5, vx: 0, vy: 0, t: 0 }); } } c.fly = c.fly.filter(f => !f.end);
}
const goodCrowd = f => { const c = f?.crowd; if (c && !(nums(c, 'cd pop') && Array.isArray(c.fly) && c.fly.length < 9 && c.fly.every(q => nums(q, 'x y a b t') && ART[q.id]))) f.crowd = { cd: 5, fly: [], pop: 0 }; };
const SEATS = 34;
function drawCrowdLow() { // khán giả đứng ngoài rìa sân
  const c = W.crowd; if (!c) return; const r = G.run, mood = fanMood(r), sign = mood === 'home' ? 'g_up' : mood === 'away' ? 'g_down' : '', p = W.p;
  for (let i = 0; i < SEATS; i++) { const a = (i + .3 * Math.sin(i * 7)) / SEATS * TAU, d = R + 46 + i % 3 * 11, x = Math.cos(a) * d, y = Math.sin(a) * d; if (Math.abs(x - p.x) > 760 || Math.abs(y - p.y) > 560) continue; const wild = mood === 'home' || c.pop > 0, h = calm ? 0 : Math.abs(Math.sin(W.time * (wild ? 7 : 3) + i * 1.7)) * (wild ? 13 : 3), f = calm ? 0 : Math.floor(W.time * (wild ? 7 : 2.5) + i) % 2; cx.fillStyle = INK; cx.fillRect(x - 21, y + 11, 42, 13); cx.fillStyle = '#a8713a'; cx.fillRect(x - 18, y + 14, 36, 7); cx.fillStyle = '#d09a55'; cx.fillRect(x - 18, y + 14, 36, 3); put(`fan${i % 4}@${f + (mood === 'away' ? 2 : 0)}`, 30, x, y - h, { flip: x > 0 ? -1 : 1 }); if (sign && i % 4 === 1) { cx.fillStyle = INK; cx.fillRect(x - 2, y - h - 34, 4, 22); cx.fillRect(x - 17, y - h - 62, 34, 32); cx.fillStyle = '#fff6df'; cx.fillRect(x - 14, y - h - 59, 28, 26); put(i % 8 === 1 && wild ? lookOf(r) : sign, 21, x, y - h - 46); } }
}
function drawCrowdTop() { const c = W.crowd; if (!c) return; for (const f of c.fly) { const u = 1 - clamp(f.t / 1.15, 0, 1), x = f.a + (f.x - f.a) * u, y = f.b + (f.y - f.b) * u; shadow(x, y + 12, 9); put(f.id, 32, x, y - Math.sin(u * Math.PI) * 150, { rot: calm ? 0 : u * 9 }); } }
function hudFans() { // icon nhỏ cạnh số ngọc: sân này hợp hay kỵ, khán giả đã đổi phe tới đâu
  const r = G.run, box = $('fans'), g = isTour(r) ? gradeOf(r.char, r.map) : 'even', f = g !== 'even' && feelOf(r.char, r.map), boo = booed(r), n = boo ? Math.floor(r.tour.fan) : 0, tip = illTip.k === 'fans', s = f ? `${r.map}${g}${n}${+boo}${+tip}` : ''; if (seen.fans === s) return; seen.fans = s; box.hidden = !f; if (!f) return;
  box.className = `${tip ? 'tip ' : ''}${boo ? 'bad' : 'on'}`; box.style.setProperty('--q', boo ? n / fanNeed(r) * 360 + 'deg' : '360deg'); const line = f.away ? boo ? `${DOWNS[f.k][1]}. Win the crowd over: ${n}/${fanNeed(r)}` : 'The crowd is on your side now' : UPS[f.k][1]; box.setAttribute('aria-label', `${GRADE[g].name}: ${line}`); box.innerHTML = `${ic(boo ? 'g_down' : 'g_up')}<em><b>${f.why}</b>${line}</em>`;
}
const tourFeel = r => { const g = gradeOf(r.char, r.map), f = feelOf(r.char, r.map); return isTour(r) && r.tour.L.length > stopAt(r) && f ? [g, f] : null; };
const tourTile = r => { const q = tourFeel(r); return q ? `<button class="it trv ${q[0]}" data-k="v" data-info="v:${r.map}" aria-label="${GRADE[q[0]].name}: ${MAPS[r.map].name}">${img(q[1].away ? 'g_down' : 'g_up', 100)}</button>` : ''; };
const tourInfo = r => { const [g, f] = tourFeel(r); return `<img class="view tview" src="${mapThumb(r.map)}" alt=""><h2>${MAPS[r.map].name}</h2><p>${f.why}</p><p class="tfx">${effect(f)}</p>${g === 'away' ? note('tomato', 'Tough crowd', r.tour.love ? 'They love you now, so nothing is taken away.' : `Beat ${fanNeed(r)} monsters here to win them over.`) : note('ngoc', 'Home crowd', 'They throw gems and hearts.')}`; };
const tourPips = r => `<div class="pips tourp" role="img" aria-label="Stop ${stopAt(r) + 1} of ${STOPS.length}">${STOPS.map((_, i) => { const m = r.tour.L[i]; return m ? `<img class="${gradeOf(r.char, m)} ${i === stopAt(r) ? 'now' : 'gone'}" src="${iconURL(MAPS[m].boss, 60)}" alt="">` : `<i class="${i === STOPS.length - 1 ? 'elite' : ''}"></i>`; }).join('')}</div>`;

/* ---------- bảng Tour và cuối chuyến ---------- */
let tourAs = '', tourMap = '';
const tourHero = () => [tourAs, chosen].find(k => CHARS[k] && ownsHero(k)) || 'giong';
function openTour(keep) {
  const me = tourHero(), top = dangerMax(), d = Math.min(top, store.get().danger || 0), at = keep ? $('daily').querySelector('.crew')?.scrollLeft : undefined, m = tourMap = MAPS[tourMap] ? tourMap : Object.keys(FEEL[me])[0], f = feelOf(me, m), best = tourBest(me);
  $('daily').innerHTML = `<div class="card tall tour"><button class="x" data-act="undaily" aria-label="Close">${XX}</button><h2 class="mid">Home and Away</h2>${crewRow('touras', me, k => tourBest(k) ? [tourBest(k), `best ${tourBest(k)} stars`] : 0)}
    <div class="tmaps">${Object.keys(MAPS).map(k => { const g = gradeOf(me, k); return `<button data-tourmap="${k}" class="${g} ${k === m ? 'on' : ''}" aria-pressed="${k === m}" aria-label="${MAPS[k].name}, ${GRADE[g].name}"><img src="${mapThumb(k)}" alt="">${gradeMark(g)}</button>`; }).join('')}</div>
    <p class="tline"><b>${MAPS[m].name}</b>${f ? `<span class="why">${f.why}</span>` : ''}${effect(f)}</p>${top ? `<div class="tdang" role="group" aria-label="Danger">${DANGER.map((q, i) => i > top ? '' : `<button data-tourd="${i}" class="${i === d ? 'on' : ''}" aria-pressed="${i === d}" aria-label="Danger ${i}: ${q[0]}">${i ? ic('i_skull') + i : ic('i_check')}</button>`).join('')}</div>` : ''}
    <button class="gold go" data-act="gotour">${PLAY}Tour as ${CHARS[me].name}</button>${best ? `<p class="prize">Best ${ic('g_star', 'stars')}${best}</p>` : ''}${RUN.run ? '<p class="warn">Your saved run will be replaced</p>' : ''}</div>`;
  veilOn(); crewSpot(at); if (keep) { $('daily').querySelector(keep)?.focus({ preventScroll: true }); } else $('daily').querySelector('.go').focus({ preventScroll: true });
}
function tourTap(d) { // các nút của chuyến lưu diễn. Trả về true nếu đã xử lý
  if (d.rushas) { const at = $('daily').querySelector('.crew').scrollLeft; tourAs = d.rushas; S.buy(); openRushes(at); return true; } if (d.touras) { tourAs = d.touras; tourMap = ''; S.buy(); openTour(`[data-touras=${tourAs}]`); return true; } if (d.tourmap) { tourMap = d.tourmap; S.buy(); openTour(`[data-tourmap=${tourMap}]`); return true; } if (d.tourd) { store.set({ danger: +d.tourd }); S.buy(); openTour(`[data-tourd="${d.tourd}"]`); return true; } if (d.stop) { takeStop(d.stop); return true; } return false;
}
function goTour() { chosen = tourHero(); $('daily').hidden = true; $('start').inert = false; newTour(chosen); }
function payTour(r) { // thắng cả chuyến: sao mới nào của tướng này cũng ra xu. Trả về [sao, xu, có phải kỷ lục]
  if (r.toured) return r.toured; const n = tourStars(r), was = tourBest(r.char), more = Math.max(0, n - was), c = more * 15; (META.st.tour ||= {})[r.char] = Math.max(was, n); tally('tours'); if (c) { tally('earned', c); r.coins += c; } return r.toured = [n, c, more > 0];
}
function tourOver(kind) { // cuối chuyến: năm chặng, mỗi chặng mấy sao
  const r = G.run, win = kind === 'won', at = win ? STOPS.length : stopAt(r); G.phase = 'end'; setRun(null); if (win) earn(20); const pay = win ? payTour(r) : 0; saveMeta(); checkAch(); const by = win || !r.by ? 0 : Array.isArray(r.by) ? r.by : FOES[r.by] ? [r.by, foeCalled(r.by)] : 0;
  $('end').innerHTML = `<div class="card trend ${win ? 'win' : ''}">${img(win ? meKey(r) : by ? by[0] : MAPS[r.map].foe || 'cuongthi', 130)}<h2>${win ? 'Tour complete!' : 'Tour cut short'}</h2>${by ? `<p class="byw">by ${by[1]}</p>` : ''}<ol class="stops5">${STOPS.map((_, i) => { const m = r.tour.L[i], g = m && gradeOf(r.char, m); return `<li class="${i < at ? 'seen ' + g : m ? 'fell' : ''}">${m ? `<img src="${mapThumb(m)}" alt="${MAPS[m].name}">` : ''}${i < at ? starRow(GRADE[g].star) : m ? ic('i_skull', 'Lost here') : ''}</li>`; }).join('')}</ol>${skulls(r.danger)}<p class="haul">${ic('coin', 'Coins')}+${r.coins}<span>${ic('i_dmg', 'Monsters defeated')}${r.kills}</span></p>${questRow()}
    <div class="ups">${mapUps(r)}${r.fresh?.length ? `<p class="up on">${r.fresh.slice(0, 4).map(k => ic(k, ITEMS[k].name)).join('')}<span>${r.fresh.length > 1 ? r.fresh.length + ' new trophies' : 'New trophy: ' + ITEMS[r.fresh[0]].name}</span></p>` : ''}${pay ? `<p class="up on">${ic('g_star')}<span>${pay[0]} stars${pay[2] ? `, new best: +${pay[1]} coins` : `, best ${tourBest(r.char)}`}</span></p>` : ''}</div><button class="gold" data-act="again">${PLAY}${win ? 'Tour again' : 'Try again'}</button><div class="row"><button data-act="tours">Heroes</button><button data-act="home">${HOME}Main menu</button></div></div>`; show('end'); $('end').querySelector('button').focus();
}
ACH.push({ id: 'tour', name: 'Frequent Flyer Smiles', s: 'Win a Home and Away tour', ic: 'g_up', need: 1, val: s => Math.min(1, s.tours || 0), coin: 80 }, { id: 'tour5', name: 'World Tour', s: 'Win tours with 5 heroes', ic: 'stamp', need: 5, val: s => Object.keys(s.tour || {}).length, coin: 200, gem: 5 }, { id: 'crowd', name: 'Tomato Harvest', s: 'Win over 10 away crowds', ic: 'tomato', need: 10, val: s => s.crowds || 0, coin: 120 });

/* ---------- hình ---------- */
Object.assign(ART, {
  g_star: [['#ffc93a', 'M0 -46L13 -15L46 -13L20 8L30 42L0 22L-30 42L-20 8L-46 -13L-13 -15Z', 7], ['#fff0a0', 'M-2 -30L6 -9L-8 -4L-26 -7L-10 -9Z', 0]],
  g_up: [['#3f9a58', 'M-40 -6H-18V38H-40Z', 6], ['#5fd07a', 'M-14 -6L2 -40Q18 -44 18 -26L14 -10H34Q44 -8 42 4L36 30Q33 40 22 40H-14Z', 7], ['#a8f0b4', 'M-6 0H30V6H-6Z', 0]],
  g_down: [['#b83224', 'M-40 6H-18V-38H-40Z', 6], ['#ff6a52', 'M-14 6L2 40Q18 44 18 26L14 10H34Q44 8 42 -4L36 -30Q33 -40 22 -40H-14Z', 7], ['#ffb09c', 'M-6 -6H30V0H-6Z', 0]],
  tomato: [['#e8402c', 'M0 -26Q30 -36 42 -8Q46 34 8 40Q-40 44 -44 4Q-42 -34 0 -26Z', 7], ['#ff8a6e', 'M-32 -8Q-28 -20 -14 -20Q-22 -8 -26 6Z', 0], ['#4f9a3a', 'M0 -22L-22 -34L-8 -34L0 -46L8 -34L24 -34L6 -22L10 -8Z', 5], ['#8a5a1a', el(14, 14, 6, 5) + el(-10, 22, 4), 0]],
});
const fanArt = (c, d, skin, hair) => ({ w: 40, h: 50, foot: 46, draw(p, o) { // khán giả: hai khung reo hò, hai khung la ó
  const boo = o.f > 1, u = o.f % 2, D = '#2a1c34'; for (const x of [14, 22]) p.fill('#4a3a5a', P(x, 36, x + 6, 36, x + 6, 46, x, 46)); p.dy = u ? -1 : 0; p.fill(c, C(12, 26, 28, 26, 31, 39, 9, 39), { soft: 1 }); p.row(d, 11, 34, 19, 2);
  if (boo) { for (const m of [-1, 1]) { p.fill(c, C(20 + m * 8, 27, 20 + m * 15, 22 - u * 2, 20 + m * 16, 26, 20 + m * 10, 33)); p.fill(skin, E(20 + m * 15, 21 - u * 2, 3)); } } else for (const m of [-1, 1]) { p.fill(c, C(20 + m * 8, 27, 20 + m * 14, 14 - u * 3, 20 + m * 17, 16 - u * 3, 20 + m * 11, 32)); p.fill(skin, E(20 + m * 16, 11 - u * 3, 3.2)); }
  p.fill(skin, E(20, 16, 9.5, 9), { soft: 1 }); p.fill(hair, C(10, 16, 11, 7, 20, 5, 29, 7, 30, 16, 25, 10, 15, 10)); if (boo) { p.dot(D, 15, 14, 16, 15, 17, 16, 25, 14, 24, 15, 23, 16); p.fill('#7a1420', E(20, 21, 3, 2 + u)); } else { p.row(D, 15, 15, 3); p.dot(D, 14, 16, 18, 16, 22, 16, 26, 16); p.row(D, 23, 15, 3); p.fill('#7a1420', C(15, 19, 25, 19, 23, 23, 17, 23)); p.row('#ffffff', 16, 19, 8); } p.dy = 0; } });
Object.assign(BEAST, { fan0: fanArt('#4f9ad8', '#2f6ab0', '#ffcfae', '#5a3420'), fan1: fanArt('#e86a4a', '#b0422a', '#c88a5a', '#2a1c24'), fan2: fanArt('#5fb870', '#3a8a4a', '#f0b890', '#d8a03a'), fan3: fanArt('#a878e0', '#7a4ab8', '#8a5a3a', '#1c1420') });
