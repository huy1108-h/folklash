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

// Đợt 146. Mỗi lần bắn chỉ khởi động một dây chuyền, mỗi mắt xích nối đúng một lần.
const WILD_TRAITS = [
  ['Twins', 'Two small echoes'], ['Backfire', 'Also fires behind you'],
  ['Overgrown', 'Triple reach on echoes, slower attacks'], ['Russian Roulette', 'Five weak hits, then ×10'],
  ['Unstable', 'A different trait each wave']
];
const WILD_SECRET = [
  ['gourd','sung','Black Hole-in-One','Pulls foes into a bullet','#ae87fa'],
  ['ink','voodoo','Terms and Conditions','A binding scroll','#ffc96c'],
  ['sauce','durian','Kitchen Nightmare','Drops a kitchen','#f37c70'],
  ['dan','phitieu','404: Weapon Not Found','Random extra shot','#65e9d4']
];
const wildSecret = w => WILD_SECRET.findIndex(([a,b]) => [w.id,...(w.chain || [])].includes(a) && [w.id,...(w.chain || [])].includes(b));
const wildPic = w => w.chain && wildSecret(w) >= 0 ? 'wild_' + wildSecret(w) : '';
WILD_SECRET.forEach((q,i) => {
  ART['wild_'+i] = [[q[4], ['M-40 0A40 40 0 1 0 40 0A40 40 0 1 0 -40 0','M-36 -42H36V28L20 44H-36Z','M-44 -24H44V40H-44ZM-35 -38H-8V-28H-35Z','M-44 -30H8V-42H40V4H22V36H-30V14H-44Z'][i],6],
    ['#241934', [el(0,0,22),'M-22 -23H22V-15H-22ZM-22 -4H12V4H-22ZM-22 15H21V22H-22Z','M-30 0H30V30H-30ZM-28 -18H-14V-6H-28Z','M-22 -20H18V0H4V9H-6V-8H8V-12H-22ZM-6 14H4V24H-6Z'][i],0]];
});
function checkWild(w) {
  if (!Array.isArray(w.chain) || !w.chain.length || w.chain.length>4 || !w.chain.every(id=>typeof id==='string' && Object.hasOwn(WEAPONS,id))) delete w.chain;
  if (!Array.isArray(w.mut) || ![1,3].includes(w.mut.length) || !w.mut.every(n=>Number.isInteger(n)&&n>=0&&n<5)) delete w.mut;
}
function wildRoll(g,a,b,roll=Math.random()) {
  const chain = [...(a.chain||[]), ...(b.chain||[])];
  if (chain.length) g.chain = chain.slice(0,4);
  if (roll < .01) {
    const pool=[0,1,2,3,4]; g.mut=Array.from({length:3},()=>pool.splice(Math.floor(rnd(pool.length)),1)[0]);
  } else if (a.mut || b.mut || roll < .26) g.mut = a.mut || b.mut || [Math.floor(rnd(5))];
}
function wildFits(a,b) {
  return a && b && a!==b && a.id!==b.id && (a.chain?.length||0)+(b.chain?.length||0)<4;
}
function blindFuse(i,j) {
  const r=G.run, a=r.weapons[i], b=r.weapons[j];
  if (G.phase!=='shop'||!wildFits(a,b)) return;
  const chain=[...(a.chain||[]),b.id,...(b.chain||[])];
  wildRoll(a,a,b); a.chain=chain;
  passSticker(a,b); r.weapons.splice(j,1); tally('fused'); syncHp(r); fresh='fuse'; S.up(); return a;
}
function wildNote(w) {
  return (w.chain||[]).map(id=>note(id,WEAPONS[id].name,WEAPONS[id].s)).join('') +
    (wildPic(w)?note(wildPic(w),WILD_SECRET[wildSecret(w)][2],WILD_SECRET[wildSecret(w)][3]):'') +
    (w.mut?.length===3?'<h3>Abomination</h3>':'') + (w.mut||[]).map(i=>note('i_fuse',...WILD_TRAITS[i])).join('');
}
function blindPanel(i) {
  const L=G.run.weapons, a=L[i];
  return '<h2>Blind Date</h2><p>Keep '+gunName(a)+'. Consume one weapon for its echo. Up to five parts.</p><div class="wildList">'+
    L.map((b,j)=>wildFits(a,b)?'<button data-blind="'+i+'" data-donor="'+j+'">'+ic(gunPic(b))+gunName(b)+' '+stars(b.lv)+'</button>':'').join('')+
    '</div><p>25% mutation · 1% Abomination</p><button data-info="g:'+i+'">Back</button>';
}
function echoChain(ids,x,y,a,d,op,size=1) {
  if (!ids.length || W.shots.length>180) return;
  const [id,...rest]=ids, w=WEAPONS[id], speed=id==='sung'?720:id==='durian'?310:490;
  let spent=false;
  const follow=(e,s)=>{
    if (spent) return; spent=true;
    if (id==='phao'||id==='den') boom(s.x,s.y,68,d,op);
    if (w.fx && !e.dead) afflict(e,w.fx[0],d);
    const next=nearest(s.x,s.y,520,s.hit);
    if (rest.length) echoChain(rest,s.x,s.y,next?Math.atan2(next.y-s.y,next.x-s.x):a,d*.85,op,size);
  };
  shot({id,x,y,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed,t:id==='bumer'?.42:1,dmg:d,o:op,r:13*size,size:31*size,
    rot:a,spin:w.set==='ban'?0:12,pierce:w.set==='ben'||id==='riu'||id==='bumer'?4:0,kb:w.set==='nang'?.8:.12,
    ret:id==='bumer'?W.p:null,bounce:id==='durian'?2:0,on:follow});
}
function wildFire(g,e,x,y,a,d,op) {
  const m=g.mut||[], has=n=>m.includes(n)||m.includes(4)&&G.run.wave%4===n;
  const o={...op,dot:1}, size=has(2)?3:1;
  if(has(2)) g.t*=1.28;
  if(has(3)) { g.roulette=(g.roulette||0)+1; d*=g.roulette%6?.35:10; }
  if(g.chain) echoChain(g.chain,x,y,a,d*.55,o,size);
  if(has(0)) for(const b of [-.22,.22]) echoChain([g.id],x,y,a+b,d*.35,o,.65*size);
  if(has(1)) echoChain([g.id],x,y,a+Math.PI,d*.75,o,size);
  if(has(2)&&!g.chain) echoChain([g.id],x,y,a,d*.8,o,size);
  const k=wildSecret(g);
  if(k===0) { for(const q of foesIn(145,e.x,e.y)) if(!q.f.boss) {q.x+=(e.x-q.x)*.45;q.y+=(e.y-q.y)*.45;} echoChain(['sung'],x,y,a,d,o); }
  if(k===1) for(const q of foesIn(130,e.x,e.y)) {afflict(q,'slow',d);ring(q.x,q.y,22,'#ffd480',.3);}
  if(k===2) shot({id:'wild_2',x:e.x,y:e.y,vx:0,vy:0,t:.4,T:.4,lob:1,size:78,dmg:d,o,fin:s=>boom(s.x,s.y,105,d*1.3,o)});
  if(k===3) echoChain([BASE_GUNS[Math.floor(rnd(BASE_GUNS.length))]],x,y,a,d,o);
  return d;
}
