// mình và trùm chết cùng lúc thì tính là thắng với 1 máu
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];const p=await b.newPage();p.on('pageerror',e=>errs.push(e.stack.slice(0,300)));await p.goto(process.env.GAME_URL);await p.waitForTimeout(400);
const r=await p.evaluate(()=>{const o={};G.manual=true;const st=rush=>{if(rush){newRush('robin')}else{newRun('samurai','drum');G.run.wave=8}G.run.omens={};G.run.pick=0;rollOffers(G.run);startFight();W.guns=[];W.k={...W.k,lives:0,undo:0};W.p.hp=1;W.p.inv=0;W.p.guard=0;W.sk={};const e=W.foes.find(e=>e.f.boss);e.hp=1;e.guard=0;e.bub=0;return e},end=()=>{for(let i=0;i<200&&G.phase==='fight';i++)step(1/60);return [G.phase,!!W.lost,!!W.won,G.run.hp,$('end').textContent.includes('Victory')]};
let e=st();W.sk={thorn:99};e.x=W.p.x+40;e.y=W.p.y;hurtMe(999,e.id);o.thorn=end();
e=st();hurtMe(999,e.id);hurtFoe(e,99);o.shot=end();
e=st(1);W.sk={thorn:99};e.x=W.p.x+40;e.y=W.p.y;hurtMe(999,e.id);o.rush=[...end(),G.run.rush.n];
e=st();hurtMe(999,e.id);o.lose=end();return o});console.log(JSON.stringify(r));
const ok=q=>!q[1]&&q[2];if(!(ok(r.thorn)&&r.thorn[4]&&ok(r.shot)&&r.shot[4]&&ok(r.rush)&&r.rush[5]===1&&r.rush[3]>0&&r.lose[1]&&!r.lose[2]&&!r.lose[4]))console.log('SAI');console.log(errs);await b.close()})()
