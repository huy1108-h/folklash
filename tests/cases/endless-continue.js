// endless continue
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];
await Promise.all([[1100,720,'d'],[390,740,'m'],[844,390,'l']].map(async([w,h,n])=>{const p=await b.newPage({viewport:{width:w,height:h}});p.setDefaultTimeout(8000);p.on('pageerror',e=>errs.push(n+e.stack.slice(0,300)));await p.goto(process.env.GAME_URL);await p.waitForTimeout(500);
await p.evaluate(()=>{newRun('gorgon','crater');G.run.wave=8;startFight();W.s.hp=W.p.hp=999});await p.waitForTimeout(1500);await p.screenshot({path:`e_${n}_f.png`});
await p.evaluate(()=>{const e=W.foes.find(e=>e.f.boss);e.hp=1;hurtFoe(e,10,0,0,{})});await p.waitForFunction(()=>G.phase==='end');await p.waitForTimeout(700);await p.screenshot({path:`e_${n}_e.png`});console.log(n,await p.evaluate(()=>[$('modal')?.scrollHeight,innerHeight,document.querySelector('.haul').textContent,document.querySelector('.haul').getBoundingClientRect().bottom]));
await p.keyboard.press('Enter');await p.waitForTimeout(300);console.log(await p.evaluate(()=>[G.phase,G.run.map,G.run.wave,G.run.coins]));
await p.evaluate(()=>{G.run.wave=8;G.run.cash=60;G.run.talents=[0,1];G.phase='shop';openShop()});await p.waitForTimeout(300);await p.screenshot({path:`e_${n}_s.png`});
}));console.log(errs);await b.close()})()
