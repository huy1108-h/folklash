// tình huống chéo đợt 48-53
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];const bad=(n,c,x='')=>{if(!c)console.log('SAI',n,JSON.stringify(x))};const p=await b.newPage({viewport:{width:1280,height:720}});p.on('pageerror',e=>errs.push(e.stack.slice(0,300)));await p.goto(process.env.GAME_URL);await p.waitForTimeout(400);
const o=await p.evaluate(()=>{G.manual=true;const o={};const st=(h,m,w=4,d=0)=>{newRun(h,m,d);G.run.omens={};G.run.wave=w;rollOffers(G.run);startFight();W.guns=[]};const run=(s,f)=>{for(let i=0;i<s*40&&G.phase==='fight';i++){f&&f(i);step(1/40)}};
for(const id of ['bingo','imp','puffy','mochi','magpie','mummy','banshee','wheel','tho','terra','jarman','dokk']){st('charm','drum');W.foes=[];spawnFoe(id,80,0);const e=W.foes[0];W.haz=[];W.bad=[];charm(e,.05);W.perkT=99;W.spawnT=1e9;W.marks=[];step(1/40);step(1/40);step(1/40);const x=[W.haz.length,W.bad.length,W.foes.filter(q=>q.id.startsWith('mochi')).length,W.pals.length];if(x.some(Boolean))(o.pal||=[]).push([id,x])}
// Rewilder trên nấm, Danger 5 hai trùm trong rừng, Endless rừng
st('curu','woods',8,5);o.two=W.foes.filter(e=>e.f.boss).map(e=>e.id);W.p.hp=1e5;let bad=0;run(40,i=>{W.p.hp=Math.max(W.p.hp,5e4);if(i%50===0){const s=SHROOMS[i/50%5];W.p.x=s.x+20;W.p.y=s.y}const k=W.foes.find(e=>e.id==='kosch');if(k&&i===200)k.hp=k.hp0*.5;if(i%40===0)W.p.inv=0;if(!isFinite(W.p.x+W.p.y+W.p.hp))bad++});o.nan=bad;
const k=W.foes.find(e=>e.id==='kosch');if(k){k.hp=1;const g=W.foes.find(e=>e.f.egg);if(!g)layEgg(k);hurtFoe(k,1e9,0,0,{});o.dead=k.dead;run(3)}o.phase=[G.phase,W?.foes?.length];
// chết giữa lúc bay
st('giong','woods',4);W.hop=.3;W.toss={x:100,y:0,t:.3};W.p.inv=0;W.p.hp=1;hurtMe(99,'puffy');run(4);o.lost=G.phase;
// hết wave giữa lúc bay
st('giong','woods',4);W.t=.1;W.hop=.4;W.toss={x:100,y:0,t:.4};run(4);o.wave=[G.phase,G.run.wave];return o});console.log(JSON.stringify(o));bad('cheo',!o.pal&&o.two.length===2&&!o.nan&&o.dead!==false&&o.lost==='end'&&o.wave[1]===5,o);console.log(errs);await b.close()})()
