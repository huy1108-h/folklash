// Hai con vừa yêu nhau vừa bị buộc với nhau: sát thương chia một lần rồi thôi, không dội qua dội lại
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];const p=await b.newPage();p.on('pageerror',e=>errs.push(e.stack.slice(0,300)));await p.goto(process.env.GAME_URL);await p.waitForTimeout(300);
const bad=await p.evaluate(()=>{const L=[];G.manual=true;newRun('cupid','drum');G.run.weapons=[];startFight();W.spawnT=1e9;W.foes=[];const mk=x=>{spawnFoe('cuongthi',x,200);const e=W.foes.at(-1);e.hp=e.hp0=1e7;e.x=x;e.y=200;return e},a=mk(-30),c=mk(30);
const n0=hurtFoe;let n=0;hurtFoe=(...q)=>{n++;return n0(...q)};hbTie([a,c],9);W.k.share=1;W.ties=[{a,b:c,t:1e9}];TIES.set(a,{q:c,t:1e9,k:.95});TIES.set(c,{q:a,t:1e9,k:.95});const g=()=>{n=0;a.hp=c.hp=1e7;try{hurtFoe(a,1000,0,0,{dot:1})}catch(e){L.push('tràn: '+e.message)}return[n,1e7-a.hp,1e7-c.hp]};
const r=g();if(r[0]>3||Math.abs(r[1]-1000)>1||!(r[2]>900))L.push('dội '+JSON.stringify(r));hurtFoe=n0;return L});
for(const x of bad)console.log('SAI',x);console.log(errs);await b.close()})()
