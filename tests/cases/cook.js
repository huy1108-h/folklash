// Too Many Cooks: công thức, nấu trong shop, từng món trong trận, lưu giữa trận, sổ công thức
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];const p=await b.newPage({viewport:{width:1280,height:720}});p.on('pageerror',e=>errs.push(e.stack.slice(0,400)));await p.goto(process.env.GAME_URL);await p.waitForTimeout(300);
const r=await p.evaluate(()=>{G.manual=true;const bad=[];const is=(n,c,x)=>c||bad.push(n+' '+JSON.stringify(x??''));
 // dữ liệu
 for(const k in ITEMS)if(common(k)&&k!=='bupbe')is('mon chua co vi '+k,TASTE[k]);for(const k in TASTE)is('vi cua mon la '+k,ITEMS[k]&&common(k)&&FLAVOR[TASTE[k]]);
 const used={};for(const k in DISH){const d=DISH[k];is('hinh '+k,ART[dishPic(k)]);is('ba cap '+k,d.v.length===3);is('chi so mon '+k,Object.keys(d.st).length&&Object.keys(d.st).every(q=>STAT[q]));is('cau dai '+k,d.t(d.v[0]).length<95,d.t(d.v[0]).length);for(const q of d.mix||[]){is('nguyen lieu '+q,TASTE[q]);is('dung hai lan '+q,!used[q]);used[q]=1}}
 for(const f in FLAVOR)is('vi '+f,BASIC.filter(k=>DISH[k].fl===f).length===1&&Object.values(TASTE).filter(q=>q===f).length>7);
 // công thức
 is('hai cay',JSON.stringify(dishOf(['ta','gang','cafe']))==='{"k":"hotpot","lv":1}',dishOf(['ta','gang','cafe']));is('ba cay',dishOf(['ta','gang','mong']).lv===2);is('ba vi',dishOf(['ta','pho','cafe']).k==='potluck');is('dac biet',dishOf(['ot','cafe','pho']).k==='phoreal');is('trung mon',dishOf(['ta','ta','pho']).k==='hotpot');
 // nấu
 META.st.dish={};newRun('samurai','drum',0);const g=G.run;g.wave=3;g.items={ta:3,gang:1,pho:2,ot:1,cafe:1,bupbe:1,c_card:1};syncHp(g);is('dem mon',potN(g)===8,potN(g));is('thieu mon',cookUp(g,['mong','ta','ta'])===undefined&&cookUp(g,['gang','gang','ta'])===undefined&&cookUp(g,['bupbe','ta','ta'])===undefined&&cookUp(g,['ta','ta'])===undefined&&g.items.ta===3);
 const m0=g.max;is('nau',cookUp(g,['ta','ta','pho'])===0&&g.items.ta===1&&g.items.pho===1&&g.dish[0].k==='hotpot'&&META.st.dish.hotpot&&META.st.cooked===1,g.dish);is('chi so doi theo mon',g.max===m0-8&&Math.abs(stats(g).dmg-stats({...g,dish:[]}).dmg-.1)<1e-9,[g.max,m0]);is('moi shop mot noi',cookUp(g,['ta','gang','cafe'])===undefined&&potDone(g));
 g.wave=4;is('dac biet len ban',cookUp(g,['pho','ot','gang'])===1&&g.dish[1].k==='phoreal'&&!g.items.pho,g.dish);g.wave=5;g.items={ta:5,cafe:2,hia:1};is('len cap',cookUp(g,['ta','ta','cafe'])===0&&g.dish[0].lv===2&&g.dish.length===2,g.dish);
 g.wave=6;is('mon ba',cookUp(g,['cafe','hia','ta'])===2);g.wave=7;g.items={khien:1,meo:1,mamtom:1};is('het cho thi thay mon yeu nhat',cookUp(g,['khien','meo','mamtom'])===1&&g.dish.length===3&&!g.dish.some(q=>q.k==='phoreal')&&g.dish[1].lv===2,g.dish);
 g.dish=[{k:'hotpot',lv:3}];g.wave=8;g.items={ta:3};is('da cap 3',cookUp(g,['ta','ta','ta'])===undefined&&g.items.ta===3);
 // trong trận: từng món phải có tác dụng
 const foe=(x,y,hp=1e6,id='chantinh')=>{spawnFoe(FOES[id]?id:'cuongthi',W.p.x+x,W.p.y+y);const e=W.foes.at(-1);e.hp=e.hp0=hp;e.spd=0;return e},arena=(k,lv=1,ch='samurai')=>{newRun(ch,'drum',0);const q=G.run;q.wave=2;q.weapons=[];q.dish=[{k,lv}];q.cash=80;q.offers=[];rollOffers(q);startFight();W.spawnT=1e9;W.foes=[];W.t=60;q.omens={};return q},run=t=>{for(let i=0;i<t*60&&!W.over;i++){W.p.inv=9;step(1/60)}};
 const hurt=(k,t=9,f)=>{const a={};for(const lv of [1,3]){arena(k,lv);const e=foe(30,0);f?.(e);const h=e.hp;run(t);a[lv]=h-e.hp}return a};
 for(const k of ['hotpot','fishy','knuckle','ships','lettuce','whey']){const d=hurt(k);is(k+' phai dau',d[1]>0&&d[3]>d[1]*1.5,d)}
 {arena('winging');const e=foe(160,0);input.x=0;input.y=1;run(2);input.y=0;is('winging',e.hp<1e6,e.hp)}
 {arena('desserts',1);foe(600,0);W.p.hp=20;W.p.inv=0;hurtMe(10,'cuongthi');const c=W.dish.cake,h=W.p.hp;is('banh vang ra',c&&c.v===Math.max(1,Math.round((20-h)*.5)),[c,h]);run(.8);W.p.x=c.x;W.p.y=c.y;run(.1);is('nhat banh',W.p.hp===h+c.v&&!W.dish.cake,[W.p.hp,h,c.v])}
 {arena('fastfood',2);const s0=dishPace();for(let i=0;i<15;i++)killFoe(foe(200,0,1),{});is('fast food',s0===1&&dishPace()===1.5&&dishAs()===.5,[dishPace(),dishAs(),W.dish.n]);run(4.2);is('het gio',dishPace()===1)}
 {arena('phoreal');const e=foe(60,0);W.p.hp=20;heal(3);is('phoreal',e.hp<1e6);const h=e.hp;heal(3);is('phoreal nghi',e.hp===h)}
 {arena('espresso');W.juice=ULT_NEED;castUlt();is('espresso',dishAs()===.6,dishAs())}{arena('snack',3);W.juice=ULT_NEED;const n=W.drops.length;castUlt();is('snack',W.drops.length===n+4,W.drops.length)}
 {const q=arena('smore',1);const d0=dishDmg();for(let i=0;i<50;i++)killFoe(foe(200,0,1),{});is('smore',d0===0&&Math.abs(dishDmg()-.04)<1e-9&&q.smore.up===2,q.smore);for(let i=0;i<400;i++)killFoe(foe(200,0,1),{});is('smore co tran',Math.abs(dishDmg()-.16)<1e-9,[dishDmg(),q.smore])}
 {const q=arena('nuggets');is('nuggets',Math.abs(dishDmg()-.1)<1e-9,dishDmg());q.cash=9999;is('nuggets tran',dishDmg()===.2)}
 {arena('humble');W.p.hp=W.s.hp;const a=dishTake(100);W.p.hp=W.s.hp/2;is('humble',a===100&&Math.abs(dishTake(100)-82.5)<.01,dishTake(100))}
 {arena('acquired');const a=foe(200,0,5),e=foe(230,0);a.psn=2;killFoe(a,{});is('acquired',e.hp<1e6&&e.psn>0,[e.hp,e.psn])}
 {const seen=new Set();for(let i=0;i<40;i++){arena('potluck',2);seen.add(W.dish.luck);is('potluck cap',W.dish.on[W.dish.luck]===2)}is('potluck du mon',seen.size===4,[...seen])}
 // lưu giữa trận
 for(const k in DISH){const q=arena(k,2);foe(40,0);foe(-80,30);W.p.hp=20;W.p.inv=0;hurtMe(5,'cuongthi');run(3);const f=freezeFight(),z=JSON.parse(JSON.stringify({...q,fight:f}));const o=goodRun(z);is('goodRun '+k,o?.fight?.dish&&o.dish?.[0].k===k,o?.dish);startFight();thawFight(f);run(1);is('sau khi mo lai '+k,isFinite(W.p.hp)&&JSON.stringify(Object.keys(W.dish.on))===JSON.stringify(Object.keys(f.dish.on)))}
 {const q=arena('hotpot');const z=JSON.parse(JSON.stringify({...q,dish:[{k:'x',lv:1},{k:'hotpot',lv:9},{k:'fishy',lv:2},{k:'fishy',lv:1}],smore:{n:'a',up:1},fight:{...freezeFight(),dish:{on:{x:1}}}})),o=goodRun(z);is('ban luu hong',o&&o.dish.length===1&&!o.smore&&!o.fight.dish,[o?.dish,o?.smore])}
 return bad});
// giao diện
await p.evaluate(()=>{G.manual=false;G.mute=true;META.st.dish={};newRun('samurai','drum',0);const r=G.run;r.wave=4;r.items={pho:2,ot:1,ta:2,gang:1,cafe:1};r.cash=50;syncHp(r);rollOffers(r);r.offers[3]={id:'spritz',gun:false,lv:1,price:30};openShop()});
const bad=r,ok=(n,c,x)=>c||bad.push(n+' '+JSON.stringify(x??''));ok('dau hieu cong thuc',await p.evaluate(()=>!!$('shop').querySelectorAll('.offer')[3].querySelector('[alt="Completes a recipe"]')));
await p.click('[data-info=pot]');ok('nut nau tat',await p.evaluate(()=>$('info').querySelector('[data-act=cook]').disabled));await p.click('[data-pot=pho]');await p.click('[data-pot=ot]');ok('goi y cong thuc',await p.evaluate(()=>/Secret recipe/.test($('info').textContent)));await p.click('[data-pot=ta]');ok('mon an giau ten',await p.evaluate(()=>/\?\?\?/.test($('info').textContent)));await p.click('[data-unpot="2"]');await p.click('[data-pot=pho]');await p.click('[data-act=cook]');
const u=await p.evaluate(()=>[$('info').textContent.includes('Order up!')&&$('info').textContent.includes('Pho Real'),G.run.dish,G.run.items]);ok('nau bang nut',u[0]&&u[1][0].k==='phoreal'&&!u[2].pho&&!u[2].ot&&u[2].ta===2,u);await p.keyboard.press('Escape');await p.click('[data-info=pot]');ok('noi nguoi',await p.evaluate(()=>[...$('info').querySelectorAll('[data-pot]')].every(b=>b.disabled)));await p.keyboard.press('Escape');
await p.evaluate(()=>{openBook();page='mix';drawBook()});ok('so mon an',await p.evaluate(()=>$('ach').querySelectorAll('.dishr').length===Object.keys(DISH).length&&$('ach').querySelectorAll('.dishr:not(.dark)').length===1));await p.click('[data-info="dk:phoreal"]');ok('trang mon an',await p.evaluate(()=>$('info').textContent.includes('Pho Real')));
console.log(bad.length||errs.length?'SAI '+bad.slice(0,14).join('\n'):'ok',errs.slice(0,3));await b.close()})()
