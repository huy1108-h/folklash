// sáu món đồ đợt 85
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];const p=await b.newPage({viewport:{width:800,height:300}});p.on('pageerror',e=>errs.push(e.stack.slice(0,300)));await p.goto(process.env.GAME_URL);await p.waitForTimeout(400);
const o=await p.evaluate(()=>{G.manual=true;const o={},st=it=>{newRun('giong','drum');G.run.omens={};G.run.items=it;G.run.wave=4;rollOffers(G.run);startFight();W.guns=[];W.foes=[];W.t=60;W.spawnT=1e9;W.jarT=99;W.wantN=W.shrineN=9;W.s.crit=0},foe=(x,hp)=>{spawnFoe('cuongthi',x,0);const e=W.foes.at(-1);e.hp=e.hp0=hp;return e};
st({domino:1});let a=foe(100,10),c=foe(160,20),d=foe(220,100);hurtFoe(a,50,0,0,{w:'katana'});o.dom=[a.dead,c.dead,Math.round(100-d.hp)];st({});a=foe(100,10);c=foe(160,20);hurtFoe(a,50);o.no=c.hp;
st({lixi:2});G.run.kills=29;a=foe(300,1);hurtFoe(a,5);o.lixi=W.drops.filter(q=>q.id==='ngoc').length;
st({dream:1});W.p.hp=10;W.juice=99;castUlt();o.dream=W.p.hp-10;o.max=W.s.hp;
st({medal:1});input.x=1;const m0=dmgOf({id:'katana',lv:1});for(let i=0;i<90;i++){W.p.x=0;step(1/40)}o.run=+(dmgOf({id:'katana',lv:1})/m0).toFixed(2);input.x=0;step(1/40);o.stop=dmgOf({id:'katana',lv:1})/m0;
st({sumo:1});a=foe(100,1e5);hurtFoe(a,1,100,0);const k1=a.kx;st({});a=foe(100,1e5);hurtFoe(a,1,100,0);o.push=+(k1/a.kx).toFixed(2);
st({dough:2});const h=W.s.hp;W.t=.01;W.p.inv=9;for(let i=0;i<200&&G.phase==='fight';i++)step(1/40);o.dough=stats(G.run).hp-h;o.good=!!goodRun({...G.run});return o});
console.log(JSON.stringify(o));if(!(o.dom[0]&&o.dom[1]&&o.dom[2]===20&&o.no===20&&o.lixi>=12&&o.dream===Math.round(o.max*.12)&&o.run>1.05&&o.stop===1&&o.push===1.6&&o.dough===9&&o.good))console.log('SAI do');
await p.evaluate(()=>{document.body.innerHTML='<div style="display:flex;gap:8px;background:#d9c9a8;padding:8px">'+['domino','lixi','dream','medal','dough','sumo'].map(k=>img(k,100)).join('')+'</div>';document.querySelectorAll('img').forEach(i=>i.style.cssText='width:110px;height:110px;image-rendering:pixelated')});await p.waitForTimeout(100);await p.screenshot({path:'do.png'});console.log(errs);await b.close()})()
