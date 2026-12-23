// book monsters
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];const bad=(n,c,x='')=>{if(!c)console.log('SAI',n,JSON.stringify(x))};
for(const [k,w,h] of [['d',1280,720],['m',390,844],['l',844,390]]){const p=await b.newPage({viewport:{width:w,height:h}});p.setDefaultTimeout(6000);p.on('pageerror',e=>errs.push(e.stack.slice(0,300)));await p.goto(process.env.GAME_URL);await p.waitForTimeout(400);
await p.evaluate(()=>{META.st.boss={holy:1};newRun('giong','drum');G.run.omens={};W.p.inv=99;for(const id of ['terra','cuongthi','rider']){spawnFoe(id,300,0);const e=W.foes.at(-1);e.guard=0;killFoe(e)}META.st.foes.cuongthi=240;openStart()});await p.waitForTimeout(100);if(k!='l')await p.screenshot({path:`zo_${k}0.png`});
await p.click('[data-act=book]');await p.click('[data-page=foe]');await p.waitForTimeout(200);await p.screenshot({path:`zo_${k}1.png`});
const o=await p.evaluate(()=>({n:slain('terra')+slain('cuongthi')+slain('rider')+slain('holy'),over:document.documentElement.scrollWidth>innerWidth||$('ach').scrollWidth>$('ach').clientWidth,cards:document.querySelectorAll('.foe').length,noTip:PAGES.filter(k=>!FOES[k].s)}));bad(k,o.n>=243&&!o.over&&o.cards===53&&!o.noTip.length,o);await p.close()}
console.log(errs);await b.close()})()
