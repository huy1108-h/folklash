// starting weapons
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];const bad=(n,c,x='')=>{if(!c)console.log('SAI',n,JSON.stringify(x))};
for(const [k,w,h] of [['d',1280,720],['m',390,844],['l',844,390],['s',360,640]]){const p=await b.newPage({viewport:{width:w,height:h}});p.setDefaultTimeout(6000);p.on('pageerror',e=>errs.push(e.stack.slice(0,300)));await p.goto(process.env.GAME_URL);await p.waitForTimeout(400);
bad('bang '+k,await p.evaluate(()=>Object.keys(CHARS).every(c=>STARTERS[c]?.length===3&&STARTERS[c][0]===CHARS[c].gun&&STARTERS[c].every(g=>WEAPONS[g]&&!WEAPONS[g].fuse))));
await p.evaluate(()=>{META.st.hw={giong:7};chosen='giong';openMenu()});await p.click('[data-start=katana]');await p.waitForTimeout(150);if(k!='s')await p.screenshot({path:`sg_${k}0.png`});bad('khoa '+k,await p.evaluate(()=>!$('info').hidden&&/7\/8/.test($('info').textContent)));await p.keyboard.press('Escape');
await p.evaluate(()=>{countWave('giong');checkAch();drawMenu()});await p.click('[data-start=katana]');await p.waitForTimeout(1500);await p.screenshot({path:`sg_${k}1.png`});
bad('chon '+k,await p.evaluate(()=>startGun('giong')==='katana'&&$('menu').querySelector('[data-start=katana]').getAttribute('aria-pressed')==='true'));
bad('vua '+k,await p.evaluate(()=>{const t=document.querySelector('.tx').getBoundingClientRect(),h=document.querySelector('#menu header').getBoundingClientRect(),c=document.querySelector('.chars').getBoundingClientRect();return t.bottom<=c.top+1&&t.top>=h.bottom-1&&$('menu').scrollWidth<=innerWidth}),await p.evaluate(()=>['.tx','#menu header','.chars'].map(q=>{const r=document.querySelector(q).getBoundingClientRect();return [r.top|0,r.bottom|0]})));
await p.evaluate(()=>newRun('giong','drum'));bad('vao '+k,await p.evaluate(()=>G.run.weapons[0].id==='katana'));await p.close()}
console.log(errs);await b.close()})()
