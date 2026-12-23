// tình huống chồng nhau của đợt 73-77
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];const bad=(n,c,x='')=>{if(!c)console.log('SAI',n,JSON.stringify(x))};const p=await b.newPage({viewport:{width:1000,height:700}});p.on('pageerror',e=>errs.push(e.stack.slice(0,300)));await p.goto(process.env.GAME_URL);await p.waitForTimeout(400);
const o=await p.evaluate(()=>{G.manual=true;const o={};
// lời chúc còn sau khi lưu
newRun('giong','drum');G.run.boon=Object.fromEntries(WISHES.map(w=>[w[0],w[1]]));o.boon=Object.keys(goodRun(JSON.parse(JSON.stringify(G.run))).boon).length===WISHES.length;
// miếu không đè cổng, nấm
o.far=['torii','woods'].every(m=>{newRun('giong',m);G.run.omens={};G.run.wave=3;rollOffers(G.run);startFight();for(let i=0;i<150;i++){W.p.x=rnd(-400,400);W.p.y=rnd(-400,400);W.shrine=null;raiseShrine();if(W.shrine&&shrineBusy(W.shrine.x,W.shrine.y))return false}return true});
// cả 20 tướng, mọi vũ khí đồ chơi, qua cổng lúc tung tuyệt chiêu, lưu giữa chừng
const L=[];for(const h in CHARS){newRun(h,'torii');G.run.omens={};G.run.wave=5;G.run.pet='lake'in PETS?'lake':'';G.run.weapons=['sticky','tiki','anvil','yoyo','acme','tikitaka'].map((id,i)=>({id,lv:1+i%4}));rollOffers(G.run);startFight();for(let i=0;i<700;i++){W.p.inv=9;W.t=Math.max(W.t,20);if(i%120===0){const q=GATES[(i/120)%4];W.gateCd=[0,0];W.p.x=q.x;W.p.y=q.y-10}if(i%150===20){W.juice=ULT_NEED;castUlt()}if(i===300){const z=freezeFight();thawFight(JSON.parse(JSON.stringify(z)))}step(1/40);if(i%25===0)draw();if(!isFinite(W.p.x+W.p.y+W.p.hp)||hyp(W.p.x,W.p.y)>R+5||(W.toys||[]).length>60){L.push(h+i);break}}W.t=0;for(let i=0;i<200&&G.phase==='fight';i++){W.p.inv=9;step(1/40)}if(G.phase==='fight')L.push(h+' ket')}o.hero=L;
// trùm map mới ở Danger 5, Endless
newRun('giong','torii',5);G.run.omens={};G.run.wave=8;rollOffers(G.run);startFight();o.two=W.foes.filter(e=>e.f.boss).length;for(let i=0;i<800;i++){W.p.inv=9;W.p.hp=99;step(1/40);if(i%20===0)draw()}
newRun('tam','torii');G.run.endless=1;G.run.omens={};G.run.wave=24;rollOffers(G.run);startFight();for(let i=0;i<600;i++){W.p.inv=9;step(1/40);if(i%20===0)draw()}o.foes=W.foes.length;
// thảm lật khi đang đứng trong miếu, bay bằng nấm
newRun('tam','vault');G.run.omens={};G.run.wave=4;rollOffers(G.run);startFight();W.guns=[];W.p.x=W.p.y=0;W.shrineN=1;raiseShrine();W.p.x=W.shrine.x;W.p.y=W.shrine.y;for(let i=0;i<9;i++)spawnFoe('carpet',W.p.x+200*Math.cos(i),W.p.y+200*Math.sin(i));let mx=0;for(let i=0;i<400;i++){W.p.hp=999;step(1/40);mx=Math.max(mx,hyp(W.p.x,W.p.y))}o.rug=mx<=R;return o});console.log(JSON.stringify(o));bad('chong',o.boon&&o.far&&!o.hero.length&&o.two===2&&o.rug,o);console.log(errs);await b.close()})()
