// quái crew: bánh xe, banshee, moai, sandman
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];const bad=(n,c,x='')=>{if(!c)console.log('SAI',n,JSON.stringify(x))};const p=await b.newPage({viewport:{width:1280,height:720}});p.on('pageerror',e=>errs.push(e.stack.slice(0,300)));
await p.goto(process.env.GAME_URL);await p.waitForTimeout(500);
// tờ hình
await p.evaluate(()=>{const c=document.createElement('canvas');c.id='sheet';c.width=1240;c.height=640;c.style.cssText='position:fixed;left:0;top:0;z-index:999;background:#c89a5a';document.body.append(c);const x=c.getContext('2d');x.imageSmoothingEnabled=false;window.__jobs=[];['wheel','banshee','moai'].forEach((id,r)=>['@0','@1','@2','@3','@0a'].forEach((s,i)=>{const im=new Image;im.onload=()=>x.drawImage(im,10+i*200,5+r*205,190,190);im.src=iconURL(id+s,190)}));const im=new Image;im.onload=()=>x.drawImage(im,1020,20,200,200);im.src=iconURL('m_sand',200)});await p.waitForTimeout(500);await p.screenshot({path:'cr0.png'});await p.evaluate(()=>document.getElementById('sheet').remove());
const r=await p.evaluate(()=>{const o={};newRun('giong','drum');G.manual=true;G.run.weapons=[];W.spawnT=1e9;
const one=(id,x)=>{W.foes.length=0;W.marks.length=0;W.haz.length=0;W.over=false;W.t=99;W.spawnT=1e9;W.guns.length=0;spawnFoe(id,x,0);const e=W.foes.at(-1);e.hp=e.hp0=1e6;e.t=.2;W.p.x=0;W.p.y=0;W.p.hp=1e5;return e};const go=(s,f)=>{for(let i=0;i<s*60;i++){step(1/60);W.p.hp=Math.max(W.p.hp,5e4);W.foes=W.foes.slice(0,1);f&&f()}};
let e=one('wheel',300),far=0,maxr=0;const h0=W.p.hp;let sts=new Set;go(9,()=>{sts.add(e.st);maxr=Math.max(maxr,Math.hypot(e.x,e.y))});o.wheel={sts:[...sts],maxr:Math.round(maxr),R,hurt:Math.round(h0-W.p.hp),spin:e.spin};
e=one('banshee',120);let cast=0,h1=W.p.hp;go(4,()=>{if(e.cast>0)cast++});o.ban={cast,hurt:Math.round(h1-W.p.hp)};
e=one('banshee',120);go(.5);const n1=W.haz.length;e.hp=1;hurtFoe(e,50,0,0,{});o.banKill={n1,n2:W.haz.length};
e=one('moai',300);let air=0,h2=W.p.hp,hz=0;go(5,()=>{if(e.air>0)air++;hz=Math.max(hz,W.haz.length)});o.moai={air,hz,hurt:Math.round(h2-W.p.hp)};
e=one('moai',300);go(.6);o.mid={air:e.air};const fz=freezeFight();thawFight(fz);const e2=W.foes[0];o.thaw={air:e2.air,bx:e2.bx,haz:W.haz.length};
o.nan=[e2.x,e2.y].some(Number.isNaN);return o});console.log(JSON.stringify(r));
await p.evaluate(()=>{G.manual=false;W.foes.length=0;W.haz.length=0;W.t=99;W.spawnT=1e9;G.run.wave=3;W.p.x=W.p.y=0;W.p.hp=1e4;spawnFoe('wheel',-190,-120);spawnFoe('banshee',-120,90);spawnFoe('moai',260,40);for(const e of W.foes){e.hp=e.hp0=1e5;e.t=0}});await p.waitForTimeout(520);await p.screenshot({path:'cr1.png'});await p.waitForTimeout(700);await p.screenshot({path:'cr2.png'});
await p.evaluate(()=>{G.run.meet={id:'sand',q:0,ord:[1,2,3]};G.run.pick='meet';G.run.cash=20;openMeet()});await p.waitForTimeout(250);await p.screenshot({path:'cr3.png'});const m=await p.evaluate(()=>{const n=G.run.relics.length;document.querySelector('[data-meet="0"]').click();return [n,G.run.relics.length,G.run.omens[G.run.wave]]});console.log('sand',m);
await p.evaluate(()=>{G.phase='menu';setRun(null);openBook();page='foe';drawAch()});await p.waitForTimeout(200);await p.evaluate(()=>$('ach').scrollTo(0,9999));await p.waitForTimeout(100);await p.screenshot({path:'cr4.png'});
console.log(errs);await b.close()})()
