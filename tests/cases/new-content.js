// new content
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];const ok=(n,c,x='')=>console.log(c?'ok  ':'SAI ',n,c?'':JSON.stringify(x));
const p=await b.newPage({viewport:{width:1000,height:640}});p.setDefaultTimeout(7000);p.on('pageerror',e=>errs.push(e.stack.slice(0,300)));await p.goto(process.env.GAME_URL);await p.waitForTimeout(400);
const I=['hai','banhchung','canoc','heo','matxanh','meo','matna','mamtom'],G2=['chakram','durian','dep','guong'];
for(let i=0;i<3;i++){await p.evaluate(([I,G2,i])=>{newRun('giong','drum');G.run.wave=3;G.run.cash=300;rollOffers(G.run);G.run.offers=(i<2?I.slice(i*4,i*4+4):G2).map(id=>({id,gun:i===2,lv:1,price:20}));G.run.weapons=i===2?[{id:'duriangray',lv:2},{id:'soleflare',lv:3},{id:'dep',lv:2},{id:'guong',lv:2}]:G.run.weapons;openShop()},[I,G2,i]);await p.waitForTimeout(200);await p.screenshot({path:`nw_s${i}.png`})}
for(const g of ['chakram','durian','dep','guong','duriangray','soleflare']){await p.evaluate(g=>{newRun('giong','drum');G.run.wave=4;G.run.omens={};G.run.weapons=[{id:g,lv:3}];G.run.items={matxanh:1,mamtom:2};startFight();show('');W.p.inv=99;W.spawnT=99;$('news').style.display='none';for(let i=0;i<14;i++)mark('chantinh',.1)},g);await p.waitForTimeout(g.startsWith('du')?2400:1500);await p.screenshot({path:`nw_${g}.png`})}
const r=await p.evaluate(()=>{G.manual=true;const o={};const st=(it,ws=[{id:'dep',lv:1}])=>{newRun('giong','drum');G.run.wave=3;G.run.omens={};G.run.items=it;G.run.weapons=ws;startFight();W.guns=[];W.spawnT=99;W.k={};W.p.inv=0};
st({matxanh:1});let h=W.p.hp;hurtMe(5);o.eye1=W.p.hp===h;const f=freezeFight();W.p.inv=0;hurtMe(5);o.eye2=W.p.hp<h;o.eyeSaved=f.eye===1||f.eye===0;
st({canoc:1});spawnFoe('chantinh',60,0);const e=W.foes[0],eh=e.hp;hurtMe(5);o.puff=e.hp<eh;
st({mamtom:1});spawnFoe('chantinh',60,0);W.foes[0].f={...W.foes[0].f,spd:0};for(let i=0;i<60;i++){W.p.inv=9;step(1/40)}o.stink=W.foes[0].psn>0;
const a=stats({...G.run,items:{}}).dmg,z=stats({...G.run,items:{matna:1}}).dmg;o.lone=Math.round((z-a)*100)===45;
st({heo:1});G.run.cash=100;nextWave();o.pig=G.run.cash===112;G.run.pick=0;G.run.items={meo:1};openShop();o.free=rerollCost()===0;reroll();o.paid=rerollCost()===3+G.run.wave;
st({},[{id:'durian',lv:1}]);const s=shot({id:'durian',x:R-40,y:0,vx:290,vy:0,t:2,roll:1,pierce:99,size:46,r:23});for(let i=0;i<20;i++)step(1/40);o.roll=s.vx<0;
o.fuse=fusionOf('chakram','durian')==='duriangray'&&fusionOf('dep','guong')==='soleflare';const paired=BASE_GUNS.filter(k=>!tuneOnly(k));o.cnt=[...new Set(paired.map(fusionWith))].length===PAIRS.length&&paired.every(fusionWith);o.art=Object.keys({...WEAPONS,...ITEMS}).filter(k=>!ART[k]);o.snd=Object.keys(WEAPONS).filter(k=>!FIRE[k]||!POSE[k]);return o});
ok('do moi',Object.entries(r).every(([k,v])=>v===true||Array.isArray(v)&&!v.length),r);console.log(errs);await b.close()})()
