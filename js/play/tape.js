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
  const L = {}; if (!canCombineGun(w) || w.lv < 2 || !G.run.weapons.includes(w)) return []; for (const o of G.run.weapons) { const id = o !== w && canCombineGun(o) && o.lv >= 2 && fusionOf(w.id, o.id); if (id && !(L[id]?.o.lv >= o.lv)) L[id] = { id, o }; } return Object.values(L).sort((a, b) => b.o.lv - a.o.lv || (WEAPONS[b.id].tri || 0) - (WEAPONS[a.id].tri || 0));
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
  const t = w?.tp; if (t === undefined) return; if (!goodGunLv(t)) return void delete w.tp; delete t.tp; delete t.hy; goodRa(t); if (t.st && !Object.hasOwn(STICKERS, t.st)) delete t.st; if (t.sp !== undefined && !(splits(t) && [1, 2].includes(t.sp))) { delete t.sp; delete t.spw; }
}

/* ---------- trong trận ---------- */
const newGun = (w, i, more) => ({ ...w, lv: isMythWeapon(w) ? MYTH_LV : w.lv, i, t: rnd(.2, .8), a: 0, swing: 0, away: 0, ...more });
const makeGuns = run => run.weapons.map((w, i) => { const g = newGun(w, i); if (w.tp) g.sub = newGun(w.tp, i, { hy: w.hy, host: g }); return g; });
function fireGun(g, dt, o, mul = 1) { stepGun(g, dt, o, mul); if (g.sub) stepGun(g.sub, dt, o, mul * SIDE); }
const withSubs = L => L.some(g => g.sub) ? L.flatMap(g => g.sub ? [g.sub, g] : [g]) : L; // món phụ vẽ trước, nằm sau lưng món chính
const subPos = (g, o) => { const [x, y] = gunPos(g.host, o), s = Math.cos(g.host.a) < 0 ? 1 : -1; return [x + s * 9, y + 13]; };
// Đòn kéo dài lưu vị trí của vũ khí để vào lại vẫn cộng Bond cho đúng cây.
const spiritSlot = c => c.op.spirit && Number.isInteger(c.g.i) ? [c.g.i, c.g.host ? 1 : 0] : undefined;
function resumeShotSpirit(q) {
  if (!q.op.spirit) return;
  const guns = q.op.pal ? W.buddy?.guns || [] : W.guns;
  if (Array.isArray(q.slot)) {
    const [i, sub] = q.slot, g = guns[i], w = sub ? g?.sub : g;
    if (w?.id === q.op.w && w.soul) q.op.spirit = w.soul;
    else delete q.op.spirit;
    return;
  }
  // Bản cũ chưa lưu ô. Chỉ nối lại khi có đúng một cây cùng loại và tính cách.
  const match = withSubs(guns).filter(w => w.id === q.op.w && w.soul?.i === q.op.spirit.i);
  if (match.length === 1) q.op.spirit = match[0].soul;
}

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
  return `<div class="sidebox"><span class="slot lv${t.lv}${rarCls(t)}">${gunFace(t)}</span><span class="sdn"><b>ft. ${gunName(t)}</b><small>Sidekick, ${Math.round(SIDE * 100)}% power</small></span>${shop ? `<span class="sdb">${m ? eatBtn(t, m, { gold: 1 }) : tuneBtn(r, t)}<button data-untape="${r.weapons.indexOf(w)}" ${room ? '' : 'disabled'} title="${room ? 'The tape is used up' : 'Needs a free slot'}">Untape</button></span>` : ''}</div>${isMythWeapon(t) ? mythMasteryHTML(t.q, t) : ''}`;
}
function tapeInfo(r, a, b) { // chọn món chính, chọn món phụ, rồi dán
  const [i, j] = [a, b].map(k => k === '' || k === undefined || !canTape(r, r.weapons[+k]) ? -1 : +k), A = r.weapons[i], B = i === j ? null : r.weapons[j], key = (x, y) => `T:${x < 0 ? '' : x}:${y < 0 ? '' : y}`;
  const cell = (w, k, s) => `<span class="${w ? 'on' : ''}"><em>${s}</em>${w ? `<button class="slot lv${w.lv}${rarCls(w)}" data-info="${k}" aria-label="Put ${gunName(w)} back">${gunFace(w)}</button>` : '<i class="slot empty"></i>'}<small>${w ? gunName(w) : ''}</small></span>`;
  return `<div class="tpic">${img('i_tape', 130)}</div><h2>Duct Tape</h2><p>Two weapons, one slot. The sidekick fights at ${Math.round(SIDE * 100)}% power.</p><div class="recipe tapem">${cell(A, key(-1, j), 'Main')}<i>+</i>${cell(B, key(i, -1), 'Sidekick')}</div>
  <div class="slots">${r.weapons.map((w, n) => n === i || n === j ? '' : `<button class="slot lv${w.lv}${rarCls(w)}" ${canTape(r, w) ? `data-info="${A ? key(i, n) : key(n, j)}"` : 'disabled'} aria-label="${gunName(w)} ${weaponRank(w)}">${gunFace(w)}</button>`).join('')}</div>
  <div class="row"><button class="gold" data-tape="${i},${j}" ${A && B ? '' : 'disabled'}>${ic('i_tape')}Tape it</button></div>`;
}
const recipeRow = f => { const [a, b] = WEAPONS[f].fuse, has = k => G.run?.weapons.some(w => w.id === k && canCombineGun(w) && w.lv >= 2) ? 'on' : '', cell = (k, c = '') => `<span class="${c}">${img(k, 100)}<small>${WEAPONS[k].name}</small></span>`; return `<div class="recipe">${cell(a, has(a))}<i>+</i>${cell(b, has(b))}<i>=</i>${cell(f, 'out')}</div>`; };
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
function recordWildRecipe(w) {
  if (!w?.chain?.length || gymHeld) return;
  const i = wildSecret(w);
  if (i < 0 || META.st.wildRecipes?.[i]) return;
  flag('wildRecipes', i);
  saveMeta();
}
function recordRunWildRecipes(r) {
  if (!r || gymHeld || !plainRun(r)) return;
  for (const w of [...arms(r), ...(r.buddy?.g || []), ...(r.sold || []), ...(r.haunt?.guns || []), r.heir]) recordWildRecipe(w);
}
WILD_SECRET.forEach((q,i) => {
  ART['wild_'+i] = [[q[4], ['M-40 0A40 40 0 1 0 40 0A40 40 0 1 0 -40 0','M-36 -42H36V28L20 44H-36Z','M-44 -24H44V40H-44ZM-35 -38H-8V-28H-35Z','M-44 -30H8V-42H40V4H22V36H-30V14H-44Z'][i],6],
    ['#241934', [el(0,0,22),'M-22 -23H22V-15H-22ZM-22 -4H12V4H-22ZM-22 15H21V22H-22Z','M-30 0H30V30H-30ZM-28 -18H-14V-6H-28Z','M-22 -20H18V0H4V9H-6V-8H8V-12H-22ZM-6 14H4V24H-6Z'][i],0]];
});
// Merge giữ đặc tính kể cả khi bấm từ phía món thường.
function inheritWild(to,w){
  if(!w.chain&&!w.mut&&!w.soul&&!w.joins)return;
  if(w.chain)to.chain=[...(to.chain||[]),...w.chain].slice(0,4);
  if(w.mut&&w.mut.length>(to.mut?.length||0))to.mut=w.mut;
  if(w.soul&&(!to.soul||w.soul.bond>to.soul.bond))to.soul=w.soul;
  to.joins=Math.max(to.joins||0,w.joins||0);
}
function checkWild(w) {
  checkSpirit(w);
  if(!Number.isInteger(w.spinCount)||w.spinCount<0||w.spinCount>5)delete w.spinCount;
  if (!Array.isArray(w.chain) || !w.chain.length || w.chain.length>4 || !w.chain.every(id=>typeof id==='string' && Object.hasOwn(WEAPONS,id))) delete w.chain;
  if (!Array.isArray(w.mut) || ![1,3].includes(w.mut.length) || !w.mut.every(n=>Number.isInteger(n)&&n>=0&&n<5)) delete w.mut;
}
function wildRoll(g,a,b,roll) {
  spiritMerge(g,a,b);
  const chain = [...(a.chain||[]), ...(b.chain||[])];
  if (chain.length) g.chain = chain.slice(0,4);
  if(!plainRun(G.run))return;
  roll??=Math.random();
  if (roll < .01) {
    const pool=[0,1,2,3,4]; g.mut=Array.from({length:3},()=>pool.splice(Math.floor(rnd(pool.length)),1)[0]);
  } else if (a.mut || b.mut || roll < .26) g.mut = a.mut || b.mut || [Math.floor(rnd(5))];
}
function wildFits(a,b) {
  return plainRun(G.run) && a && b && a!==b && a.id!==b.id && canCombineGun(a) && canCombineGun(b) && (a.chain?.length||0)+(b.chain?.length||0)<4;
}
function blindFuse(i,j) {
  const r=G.run, a=r.weapons[i], b=r.weapons[j];
  if (G.phase!=='shop'||!wildFits(a,b)) return;
  const chain=[...(a.chain||[]),b.id,...(b.chain||[])];
  wildRoll(a,a,b); a.chain=chain; recordWildRecipe(a);
  passSticker(a,b); r.weapons.splice(j,1); tally('fused'); syncHp(r); fresh='fuse'; S.up(); return a;
}
function wildNote(w) {
  return spiritNote(w)+(w.chain||[]).map(id=>note(id,WEAPONS[id].name,WEAPONS[id].s)).join('') +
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
  const returning=['bumer','nonla','yoyo','pizza'].includes(id);
  const heavy=['anvil','gay','tre','chop'].includes(id);
  if(id==='voodoo'){
    const t=foesIn(480,x,y).sort((p,q)=>q.hp-p.hp)[0];if(t)a=Math.atan2(t.y-y,t.x-x);
  }
  let spent=false;
  const follow=(e,s)=>{
    if (spent) return; spent=true;
    if (id==='phao'||id==='den'||id==='anvil') boom(s.x,s.y,68,d,op);
    if(id==='bua'||id==='dieu'){
      const t=nearest(s.x,s.y,190,s.hit);if(t)bolt(s.x,s.y,t,d*.7,op);
    }
    if(id==='den'||id==='sauce'||id==='ink')W.zones.push({x:s.x,y:s.y,t:1.3,tick:0,r:46,dmg:d*.26,psn:id==='ink',fx:1,w:op.w});
    if(id==='gourd'||id==='reel'||id==='lao')for(const t of foesIn(110,s.x,s.y))if(!t.f.boss&&!t.f.champ){t.kx=(W.p.x-t.x)*1.7;t.ky=(W.p.y-t.y)*1.7;}
    if(id==='dan'||id==='tre'||id==='brolly'){ring(s.x,s.y,88,'#9ddbff',.25);boom(s.x,s.y,88,d*.5,op);}
    if(id==='globe')snowburst(s.x,s.y,62,d*.5,op,.45);
    if (w.fx && !e.dead) afflict(e,w.fx[0],d);
    const next=nearest(s.x,s.y,520,s.hit);
    if (rest.length) echoChain(rest,s.x,s.y,next?Math.atan2(next.y-s.y,next.x-s.x):a,d*.85,op,size);
  };
  shot({id,x,y,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed,t:returning ? .42 : 1,dmg:d,o:op,r:(heavy?20:13)*size,size:(heavy?43:31)*size,
    wrap:id==='bola',flare:id==='guong',
    rot:a,spin:w.set==='ban'?0:12,pierce:w.set==='ben'||id==='riu'||id==='bumer'?4:0,kb:w.set==='nang'?.8:.12,
    ret:returning?W.p:null,bounce:['durian','dep','top','cards','phitieu'].includes(id)?2:0,on:follow});
}
function wildFire(g,e,x,y,a,d,op) {
  const m=g.mut||[], has=n=>m.includes(n)||m.includes(4)&&G.run.wave%4===n;
  const o={...op,dot:1}, size=has(2)?3:1;
  if(has(2)) g.t*=1.28;
  if(has(3)) {
    const h=G.run.weapons[g.i], w=g.host?h?.tp:h;
    if(w){w.spinCount=((w.spinCount||0)+1)%6;d*=w.spinCount ? .35 : 10;}
  }
  if(g.chain) echoChain(g.chain,x,y,a,d*.36,o,size);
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

// Đợt 149. Lưu ý thức ngay trên món trong túi, bản trong trận dùng chung đối tượng này.
const TEMPER = [
 ['Bloodthirsty','Chain kills for speed','Slay foes',20,'More!'],
 ['Coward','Retreats and shoots from cover','Fire from afar',12,'Too close!'],
 ['Jealous','Hits harder when another weapon leads','Win damage races',12,'Watch ME!'],
 ['Glutton','Grows stronger after a fusion','Fuse another weapon',1,'Feed me!'],
 ['Guardian','Blocks hits at low health','Fight below half HP',10,'Behind me!'],
 ['Gambler','Bets damage on a coin toss','Win bets',10,'Double or nothing!'],
 ['Drama Queen','Plays dead, then strikes back','Stage comebacks',3,'My big scene!'],
 ['Pacifist','Slows foes and spares them','Fire into crowds',10,'Easy now.']
];
const TEMPER_PAIR={'0,4':'Bodyguard With Benefits','1,3':'Eat and Run','5,6':'Oscar or Nothing','0,7':'Identity Crisis'};
const spiritKind=[4,1,3,5,6,2,7,0];
const bondName=['Stranger','Acquaintance','Besties','Soulbound'];
const newSpirit=i=>({i,n:0,bond:0,shot:0,heat:0,guard:0,food:0});
function checkSpirit(w){
  const s=w.soul;
  if(!s||!Number.isInteger(s.i)||!TEMPER[s.i]||![0,1,2,3].includes(s.bond)||![s.n,s.shot,s.heat,s.guard,s.food].every(v=>Number.isFinite(v)&&v>=0)||s.pair&&(typeof s.pair!=='string'||!Object.hasOwn(TEMPER_PAIR,s.pair)))delete w.soul;
  if(!Number.isInteger(w.joins)||w.joins<1)delete w.joins;
}
function spiritMerge(g,a,b){
  const r=G.run;if(!plainRun(r))return;
  g.joins=(a.joins||0)+(b.joins||0)+1;
  const x=a.soul,y=b.soul;
  if(x||y||g.joins>=2){
    g.soul=x||y||newSpirit(Math.floor(rnd(8)));
    const pair=[x?.i,y?.i].sort().join(',');
    if(x&&y&&TEMPER_PAIR[pair])g.soul.pair=pair;
  }
  for(const s of new Set([...arms(r),r.black,g].map(w=>w?.soul).filter(Boolean)))if(s.i===3){s.food=Math.min(4,s.food+1);bondUp(s);}
}
function bondUp(s){
  if(s.bond===3||++s.n<TEMPER[s.i][3])return;
  s.bond++;s.n=0;
  if(G.phase==='fight')say(W.p.x,W.p.y-92,bondName[s.bond],'#f79cff',1);
  else toast(bondName[s.bond]);
}
function spiritNote(w){
  const s=w.soul;if(!s)return '';
  const [name,pow,task,goal]=TEMPER[s.i];
  return note('blackpearl',TEMPER_PAIR[s.pair]||name,bondName[s.bond]+' · '+pow+'. '+(s.bond===3?'Soul burst every 12 shots.':task+' '+s.n+'/'+goal));
}
function spiritPulse(s,e,d,id){
  const p=W.p,i=s.i; s.shot++;
  const far=hyp(e.x-p.x,e.y-p.y)>150,win=i===5&&Math.random()<.5;
  const dealt=G.run.dealt||{},lead=i===2&&(dealt[id]||0)>=Math.max(0,...Object.values(dealt));
  if(i===1&&far||i===2&&lead||i===4&&p.hp<W.s.hp/2||win||i===6&&s.shot%8===0||i===7&&foesIn(175).length>=3)bondUp(s);
  if(!G.noBanter&&!calm&&W.time>=(W.talkAt||0)&&(s.shot===1||s.shot%16===0)){
    W.talkAt=W.time+8;
    const line=W.boss?'That one is mine!':p.hp<W.s.hp*.25?'Stay with me!':TEMPER[i][4];
    const bubble=say(p.x,p.y-80,line,'#ffe6ff');if(bubble){bubble.banter=1;bubble.t=bubble.T=1.4;}
  }
  if(i===7&&s.pair!=='0,7')afflict(e,'slow',d);
  const brutal=s.pair==='0,7'&&s.shot%2===0;
  if(s.pair==='0,7'&&!brutal)afflict(e,'slow',d);
  if(s.pair==='1,3'&&s.shot%5===0&&!e.f.boss&&!e.f.champ&&e.hp<d*3)hurtFoe(e,d*4,0,0,{dot:1});
  if(s.pair==='0,4'&&s.shot%4===0)boom(p.x,p.y,100,d,{dot:1});
  if(s.bond>=2&&s.shot%6===0)echoChain(['phitieu'],p.x,p.y,Math.atan2(e.y-p.y,e.x-p.x),d*.6,{dot:1});
  if(s.bond===3&&s.shot%12===0){ring(e.x,e.y,150,'#eb9eff',.35);boom(e.x,e.y,150,d*1.8,{dot:1});}
  let m=1;
  if(i===1&&far)m=1.15;
  if(i===2&&!lead)m=1.32;
  if(i===3)m=1+.1*s.food;
  if(i===5)m=win?1.8:.35;
  if(i===6)m=s.shot%8===0?3:s.shot%8===7?0:1;
  if(s.pair==='5,6')m=Math.random()<.25?4:.25;
  if(brutal)m=2;
  return m*(s.bond?1.1:1);
}
function spiritBlock(){
  if(W.p.hp>W.s.hp*.45)return false;
  for(const w of [...arms(G.run),G.run.black]){
    const s=w?.soul;
    if(s&&(s.i===4||s.pair==='0,4')&&!s.guard){
      s.guard=1; W.p.inv=.65;ring(W.p.x,W.p.y,60,'#ffc5ff',.4);return true;
    }
  }
  return false;
}
function spiritStep(dt){
  for(const g of W.guns){
    if(!g.soul&&!g.sub?.soul)continue;
    for(const w of g.sub?[g,g.sub]:[g])if(w.soul){
      const s=w.soul;s.heat=Math.max(0,s.heat-dt);
      if(s.i===0&&s.heat>0)w.t-=dt*.18;
    }
  }
}
