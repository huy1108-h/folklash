// Bad Chemistry: đủ 15 cặp, cú nổ lớn, cấp, lưu giữa trận, bảng ghép trong Book
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];const bad=(n,c,x='')=>{if(!c)console.log('SAI',n,JSON.stringify(x))};const p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',e=>errs.push(e.stack.slice(0,300)));await p.goto(process.env.GAME_URL);await p.waitForTimeout(400);
await p.evaluate(()=>{G.manual=true;
  window.st=(n=6,hp=1e5,id='cuongthi',gap=50)=>{META.st.react={};META.st.rxn={};newRun('giong','drum');G.run.omens={};G.run.weapons=[];G.run.wave=4;rollOffers(G.run);startFight();W.foes=[];W.marks=[];W.jars=[];W.drops=[];W.shrine=null;W.shrineN=9;W.jarT=1e9;W.spawnT=1e9;W.gangAt=1e9;W.t=500;W.p.x=-300;W.p.y=300;W.p.inv=1e9;W.time+=20;for(let i=0;i<n;i++){spawnFoe(id,100+i*gap,0);const e=W.foes.at(-1);e.hp=e.hp0=hp;e.t=99}return W.foes[0]};
  window.put2=(e,q)=>{for(let i=q==='poison'||q==='bleed'?2:1;i--;)afflict(e,q,10)};window.run=s=>{for(let i=0;i<Math.round(s*60);i++)step(1/60)};window.pair=(e,k)=>{put2(e,REACT[k].a);put2(e,REACT[k].b)};window.keys=()=>Object.keys(META.st.react).join();
  window.boss=()=>{st(3);spawnFoe('holy',0,-100);const e=W.foes.at(-1);e.hp=e.hp0=1e6;W.bossHp=1e6;e.t=99;return e}});
// mỗi cặp đúng một phản ứng, dính theo thứ tự nào cũng được
let o=await p.evaluate(()=>{const miss=[],wrong=[];for(let i=0;i<6;i++)for(let j=0;j<i;j++){const k=pairOf(RXQ[i],RXQ[j]);if(!k){miss.push(RXQ[i]+RXQ[j]);continue}for(const [a,c] of [[RXQ[i],RXQ[j]],[RXQ[j],RXQ[i]]]){const e=st();W.p.hp=20;put2(e,a);put2(e,c);if(keys()!==k)wrong.push([a,c,k,keys()])}}return{n:Object.keys(REACT).length,miss,wrong,ids:new Set(RXQ.flatMap(a=>RXQ.filter(c=>c!==a).map(c=>pairOf(a,c)))).size,art:Object.values(RXALL).filter(x=>!ART[x.ic]).map(x=>x.ic)}});
bad('đủ cặp',o.n===15&&o.ids===15&&!o.miss.length&&!o.wrong.length&&!o.art.length,o);
// từng cái làm đúng việc của nó
o=await p.evaluate(()=>{const o={};let e=st();pair(e,'fuse');run(1);o.fuse=[e.hp<1e5-10,W.foes.slice(1).filter(f=>f.fuse>0).length];run(1.2);o.fuse2=W.foes.some(f=>f.fuse>0);
  e=st();pair(e,'steak');const q=W.drops.find(q=>q.id==='steak');o.steak=!!q;const as0=rxAs();q.x=W.p.x;q.y=W.p.y;run(.4);o.meat=[as0,rxAs(),W.drops.length];hudIlls();o.hud=!document.querySelector('[data-ill=meat]').hidden;run(4.2);o.meat.push(rxAs());
  e=st();pair(e,'acid');let h=e.hp;hurtFoe(e,100,0,0,{dot:1});o.acid=Math.round(h-e.hp);h=W.foes[3].hp;hurtFoe(W.foes[3],100,0,0,{dot:1});o.acid0=Math.round(h-W.foes[3].hp);run(5.2);o.acidEnd=e.acid>W.time;
  e=st();pair(e,'link');const m=tieOf(e)?.q;h=m.hp;hurtFoe(e,100,0,0,{dot:1});o.link=Math.round(h-m.hp);h=e.hp;hurtFoe(m,100,0,0,{dot:1});o.back=Math.round(h-e.hp);run(4.2);o.untied=!tieOf(e)&&!W.ties.length;
  const poisonLoss=e=>{const h=e.hp;for(let i=0;i<60;i++){W.time+=1/60;stepFoe(e,1/60)}return h-e.hp};
  e=st(1);pair(e,'coma');const fast=poisonLoss(e);o.sleep=e.ice>0;e=st(1);put2(e,'poison');o.coma=fast/poisonLoss(e);
  e=st();e.x=-300;e.y=250;W.foes[1].x=-250;W.foes[1].y=250;W.p.inv=0;W.p.hp=60;pair(e,'rude');const d=W.foes.reduce((s,f)=>s+f.hp,0);run(1.5);o.rude=[W.foes.slice(1).some(f=>f.hp<1e5),e.rude>0];run(2);o.rude.push(e.rude>0);
  e=st();pair(e,'cuts');o.cut0=W.shots.length;run(.6);o.cuts=W.shots.filter(s=>s.id==='icecut').length;run(1);o.cutHit=W.foes.slice(1).filter(f=>f.hp<1e5).length;
  e=st(2,30);pair(e,'cuts');e.hp=5;hurtFoe(e,50);o.early=[e.dead,W.shots.filter(s=>s.id==='icecut').length];
  e=st();pair(e,'duck');h=e.hp;const c0=W.s.crit;W.s.crit=0;hurtFoe(e,100);o.duck=Math.round(h-e.hp);W.s.crit=c0;
  e=st(6,1e5,'cuongthi',60);W.p.x=0;W.p.y=0;pair(e,'frame');const x0=e.x;run(.2);o.still=Math.abs(e.x-x0)<1;hurtFoe(e,5);run(.5);o.slide=e.x-x0;o.bowl=W.foes.slice(1).filter(f=>f.hp<1e5).length;run(2.5);o.free=!(e.solid>0)&&!(e.sn>0)&&!(e.ice>0);return o});
bad('ngòi nổ',o.fuse[0]&&o.fuse[1]===1&&!o.fuse2,o);bad('miếng bò',o.steak&&o.meat[0]===0&&o.meat[1]===.2&&o.meat[2]===0&&o.meat[3]===0&&o.hud,o);bad('axit',o.acid===120&&o.acid0===100&&!o.acidEnd,o);bad('dây trói',o.link===40&&o.back===40&&o.untied,o);bad('ngủ',o.sleep&&o.coma>1.6,o.coma);bad('đánh nhầm',o.rude[0]&&o.rude[1]&&!o.rude[2],o.rude);
bad('lát băng',o.cut0===0&&o.cuts>=3&&o.cutHit>=1&&o.early[0]&&o.early[1]===5,o);bad('vịt',o.duck>=200,o.duck);bad('khối băng',o.still&&o.slide>60&&o.bowl>=1&&o.free,o);
// ba thứ cùng lúc, nghỉ, trùm, cấp
o=await p.evaluate(()=>{const o={};let e=st();put2(e,'burn');put2(e,'shock');put2(e,'slow');o.mass=!!META.st.react.mass;o.hit=W.foes.filter(f=>f.hp<1e5).length;o.all=W.foes.slice(0,3).every(f=>f.burn>0&&f.shk>0&&f.slow>0);const f=W.foes[4];run(.5);const n0=META.st.rxn.mass;put2(f,'burn');put2(f,'poison');put2(f,'bleed');o.rest=META.st.rxn.mass===n0;run(9);put2(f,'burn');put2(f,'poison');put2(f,'bleed');o.again=META.st.rxn.mass===n0+1;
  e=st();W.massT=1e9;for(const q of RXQ)put2(e,q);e.ice=1;e.star=1;W.massT=0;afflict(e,'burn',5);const big=W.fx.filter(f=>f.k==='ring'||f.k==='star');o.six=big.length>=12&&big.every(f=>f.r>0&&f.t>0);for(let i=0;i<40;i++){step(1/60);draw()}
  e=boss();put2(e,'shock');put2(e,'stun');o.bossStun=keys();e=boss();put2(e,'burn');put2(e,'stun');o.bossTar=keys();e=boss();pair(e,'acid');o.acidK=e.acidK;e=boss();pair(e,'cuts');o.bossIce=e.ice>0;run(.7);o.bossCut=W.shots.some(s=>s.id==='icecut');e=boss();put2(e,'burn');put2(e,'poison');put2(e,'bleed');o.bossMass=!!META.st.react.mass;
  st();const L=[];for(const n of [0,1,39,40,199,200]){META.st.rxn={fuse:n};META.st.react=n?{fuse:1}:{};L.push([rxRank('fuse'),rxLv('fuse')].join(''))}o.lv=L.join();G.run.daily='x';o.day=rxLv('fuse');delete G.run.daily;G.run.tall=0;o.tall=rxLv('fuse');delete G.run.tall;G.run.vil='x';o.vil=rxLv('fuse');delete G.run.vil;META.st.rxn={};META.st.react={boom:1};o.old=[rxN('boom'),rxRank('boom')];e=st();META.st.react={boom:1};META.st.rxn={};pair(e,'boom');o.old.push(rxN('boom'));return o});
bad('nổ lớn',o.mass&&o.hit>=4&&o.all&&o.rest&&o.again&&o.six,o);bad('trùm',o.bossStun==='cling'&&o.bossTar==='tar'&&o.acidK===.1&&!o.bossIce&&o.bossCut&&o.bossMass,o);bad('cấp',o.lv==='01,11,11,22,22,33'&&o.day===1&&o.tall===1&&o.vil===1&&o.old.join()==='1,1,2',o);
// lưu giữa trận rồi vào lại
o=await p.evaluate(()=>{const o={};let e=st(8);pair(e,'fuse');pair(W.foes[2],'frame');hurtFoe(W.foes[2],5);pair(W.foes[4],'link');pair(W.foes[6],'steak');pair(W.foes[7],'rude');run(.2);const z=JSON.parse(JSON.stringify(freezeFight()));startFight();thawFight(z);W.p.inv=1e9;W.spawnT=1e9;o.keep=[W.foes[0].fuse>0,W.foes.some(f=>f.sn>0),W.foes.some(f=>f.rude>0),W.drops.some(q=>q.id==='steak')];run(3);o.ok=W.foes.every(f=>isFinite(f.x+f.y+f.hp));
  e=st();pair(e,'steak');for(const q of W.drops)collect(q,.5);o.end=rxAs();
  st(1);pair(W.foes[0],'link');o.alone=keys();st(12,40);for(const f of W.foes)pair(f,'fuse');run(3);o.chain=W.foes.every(f=>isFinite(f.hp));return o});
bad('lưu',o.keep.every(Boolean)&&o.ok&&o.end===0&&o.alone===''&&o.chain,o);
// sổ, thẻ và huy hiệu
await p.evaluate(()=>{W=null;G.manual=false;G.phase='menu';setRun(null);META.st.react={boom:1,tar:1,mass:1};META.st.rxn={boom:120,tar:300,mass:2};openBook();page='mix';drawBook()});
const viewports = [[1280,720],[390,844],[360,640],[844,390],[850,700]];
for(const [w,h] of viewports){await p.setViewportSize({width:w,height:h});await p.waitForTimeout(120);const q=await p.evaluate(()=>{
  const cards=[...document.querySelectorAll('.rxtab .rxcard')], bounds=cards.map(e=>e.getBoundingClientRect());
  const ids=cards.map(btn=>btn.dataset.info.slice(3));
  const formulas=cards.slice(1).every(btn=>{
    const {a,b}=REACT[btn.dataset.info.slice(3)];
    const effects=[...btn.querySelectorAll('.rxformula span')].map(part=>part.title);
    return effects.join() === [RE_IC[a][1],RE_IC[b][1]].join();
  });
  return {
    complete: ids.length===Object.keys(RXALL).length&&new Set(ids).size===ids.length&&ids.every(id=>RXALL[id]),
    mass: cards[0].classList.contains('rxmass')&&cards[0].textContent.includes('Any 3 different effects'),
    formulas, dark:cards.filter(e=>e.classList.contains('new')).length,
    out:bounds.some(r=>r.left<0||r.right>innerWidth||r.width<44||r.height<44),
    over:bounds.some((a,i)=>bounds.some((c,j)=>j>i&&a.left<c.right-1&&c.left<a.right-1&&a.top<c.bottom-1&&c.top<a.bottom-1)),
    clipped:cards.some(e=>e.scrollWidth>e.clientWidth+1),
    pips:cards.map(e=>e.querySelectorAll('.rxp .on').length).filter(Boolean).sort().join(''),
    scroll:document.querySelector('#ach').scrollWidth>innerWidth
  };
});bad('bảng '+w,q.complete&&q.mass&&q.formulas&&q.dark===13&&!q.out&&!q.over&&!q.clipped&&!q.scroll&&q.pips==='123',q);
  const c=await p.evaluate(()=>Object.keys(RXALL).filter(k=>{closeInfo();openInfo('rx:'+k);const c=document.querySelector('#info .card'),r=c.getBoundingClientRect(),x=c.querySelector('.x').getBoundingClientRect(),t=c.querySelector('.rxt'),g=document.createRange();g.selectNodeContents(t);const hit=[...g.getClientRects()].some(q=>q.right>x.left&&q.left<x.right&&q.bottom>x.top&&q.top<x.bottom);return r.top<0||r.bottom>innerHeight+1||r.left<0||r.right>innerWidth+1||hit||!c.textContent.includes(RXALL[k].name)}));bad('thẻ '+w,!c.length,c);await p.evaluate(()=>closeInfo())}
const first = p.locator('.rxcard[data-info="rx:boom"]');
await first.press('Enter');
bad('mở bằng bàn phím', await p.locator('#info h2').innerText()==='Toxic Boom');
await p.locator('#info [data-act=close]').click();
bad('trả tiêu điểm', await first.evaluate(btn=>document.activeElement===btn));
if(process.env.PICS){
  await p.evaluate(()=>{
    Object.keys(REACT).slice(0,10).forEach((k,i)=>{META.st.react[k]=1;META.st.rxn[k]=[250,125,22][i%3]});
    drawBook();
  });
  for(const [width,height] of viewports){
    await p.setViewportSize({width,height});
    await p.evaluate(()=>$('ach').scrollTop=0);
    await p.waitForTimeout(180);
    await p.screenshot({path:`book-reactions-${width}.png`});
  }
}
o=await p.evaluate(()=>{const a=id=>ACH.find(q=>q.id===id);META.st.react={};META.st.rxn={};const n=[achTier(a('react')),achTier(a('fable'))];Object.keys(RXALL).forEach(k=>{META.st.react[k]=1;META.st.rxn[k]=250});return{n,m:['react','fable','cmass','rx3'].map(i=>achTier(a(i))),t:a('rx3').T.map(t=>t.s),pw:['fable','cmass','rx3'].map(i=>!!POWERS[a(i).pw])}});bad('huy hiệu',o.n.join()==='0,0'&&o.m.join()==='1,3,3,3'&&o.pw.every(Boolean),o);
console.log(errs);await b.close()})()
