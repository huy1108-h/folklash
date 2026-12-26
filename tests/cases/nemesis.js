// đợt 134: Nothing Personal. Quái hạ được bạn (hoặc cắn đau rồi chạy) thành kẻ thù có tên, chức, đồ chống đòn; đấu lại, CEO, thuê, lưu, gộp hai máy
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];const bad=(n,c,x='')=>{if(!c)console.log('SAI',n,JSON.stringify(x))};const p=await b.newPage({viewport:{width:1280,height:720}});p.on('pageerror',e=>errs.push(e.stack.slice(0,400)));
await p.goto(process.env.GAME_URL);await p.waitForTimeout(400);
const r=await p.evaluate(()=>{const o={};G.manual=true;const K='cuongthi',calmField=()=>{W.jarT=W.spawnT=1e9;W.wantN=W.shrineN=9;W.foes=[];W.marks=[];W.guns=[];W.k={...W.k,lives:0,undo:0};W.sk={};input.x=input.y=0},go=(s,f)=>{for(let i=0;i<s*60&&G.phase==='fight';i++){if(f&&f(i))return i/60;step(1/60)}return -1};
const mk=(id,k,n,rk,map,x={})=>({id,t:1000+n,k,n,rk,up:1,dn:0,map,w:4,wear:'ben',st:0,...x}),set=(...L)=>{META.nem=joinNem({L})},L=()=>META.nem.L;
const meet=(rk,x,ch='samurai')=>{set(mk('aaa',K,0,rk,'drum',x));newRun(ch,'drum',0);const r=G.run;for(const w in r.omens)if(r.omens[w]!=='nem')delete r.omens[w];r.wave=r.nem.at;r.weapons=[{id:'katana',lv:2}];r.pick=0;syncHp(r);rollOffers(r);return r};
const duel=()=>{startFight();calmField();W.t=60;W.p.hp=W.s.hp=1e5;go(9,()=>W.foes.some(e=>e.nem));return W.foes.find(e=>e.nem)};
// loại nào làm kẻ thù được: có hình, có mũ, không phải trùm
o.kinds=Object.keys(FOES).filter(nemOk);o.boss=o.kinds.filter(k=>FOES[k].boss||FOES[k].tale);o.look=o.kinds.filter(k=>{for(const w in WEARS){const id=lookNem({k,wear:w});if(!BEAST[id]||!FOES[id])return true}return false}).length;o.hid=Object.keys(FOES).some(k=>k.includes('#'))||Object.keys(BEAST).some(k=>k.includes('#'));o.maps=Object.keys(CASTS).filter(m=>crewOf(m).men.filter(q=>nemOk(q[0])).length<2);
// thua thì đứa hạ mình thành kẻ thù, nhớ bạn đánh bằng gì
newRun('samurai','drum',0);G.run.wave=4;G.run.weapons=[{id:'den',lv:2}];G.run.dealt={den:900,katana:100};startFight();calmField();W.p.hp=1;W.p.inv=W.p.guard=0;hurtMe(999,K);go(3);o.lost=[G.phase,L().length,L()[0]?.k,L()[0]?.map,L()[0]?.wear,L()[0]?.rk,L()[0]?.up,$('end').textContent.includes(nemName(L()[0]))];
// thua lần nữa ở map đó: không thêm đứa thứ hai
newRun('samurai','drum',0);o.booked=[!!G.run.nem,G.run.omens[G.run.nem?.at]];takeNem(1);
// ván của chế độ khác không gặp, không thêm
set(mk('aaa',K,0,1,'drum'));o.modes=[()=>newRush('samurai'),()=>playTall(0),()=>{const t=taleOf(dayKey());newRun('samurai','drum',0,{...t,day:dayKey()})},()=>{store.set({danger:0});newTour('samurai')},()=>playStory(0),()=>{flag('story',0);META.own['flip_'+STORY.find(t=>t.vil).vil]=1;playFlip(STORY.findIndex(t=>t.vil))},()=>{chosen='samurai';openGym('katana')}].map(f=>{try{f()}catch(e){return 'loi '+e.message}const r=G.run;return [!!r?.nem,!!nemLost(r)]});leaveGym?.();
// màn chọn, né thì mất hẹn mà không mất gì
let R1=meet(1);toShop();o.ask=[R1.pick,$('talent').textContent.includes('Kevin'),$('talent').textContent.includes('Employee of the Month'),!!document.querySelector('[data-nem="0"]')];const hp=R1.hp,cash=R1.cash;takeNem(0);o.no=[R1.pick!=='nem',R1.nem===undefined,Object.values(R1.omens).includes('nem'),R1.hp===hp,R1.cash===cash,L()[0].st,L()[0].up];startFight();calmField();W.t=60;go(6);o.noShow=W.foes.some(e=>e.nem);
// đấu: có mặt, chống đúng loại đòn, đòn khác vẫn đủ
R1=meet(0);let e=duel();o.in=[!!e,e?.look,e?.f.champ,Math.round(e?.hp0)];const hit=w=>{e.ice=e.burn=e.poison=0;const a=e.hp;hurtFoe(e,10,0,0,{w});return Math.round(a-e.hp)};o.proof=[hit('katana'),hit('chuy'),hit('no')];
// đủ bốn chiêu ở chức CEO, không ra khỏi sân
R1=meet(3);e=duel();{const saw={},p=W.p;let out=0,slip=0,cup=0;go(24,()=>{p.x=p.y=0;p.inv=1;W.t=30;if(!e.dead){saw[e.nem.mv]=1;e.hp=e.hp0;if(hyp(e.x,e.y)>R+30)out++}slip=Math.max(slip,W.bad.filter(b=>b.id==='p_slip').length);cup+=W.haz.some(h=>h.fly==='p_coffee')?1:0});o.moves=[saw[0],saw[1],saw[2],saw[3],out,slip>=14,cup>0]}
// lưu giữa trận
{const f=freezeFight(),rr=JSON.parse(JSON.stringify(G.run));rr.fight=f;const g=goodRun(rr);o.save=[!!g?.fight,g?.nem?.id];startFight();thawFight(f);const q=W.foes.find(e=>e.nem);go(.4);draw();o.back=[q?.look,q?.f.champ,q?.nem.rk]}
// hết giờ mà nó còn đứng: đi mất, giữ chức
W.p.inv=1e9;W.t=.01;const n0=news.length;go(4);o.away=[L()[0].st,L()[0].rk,L()[0].up,G.run.nemGift===undefined];
// thắng nó: xu, giáp Legend miễn phí, nghỉ việc
R1=meet(1);e=duel();const c0=R1.coins, b0=nemTokens();{const a=e.hp;hurtFoe(e,1e7);o.cap=(a-e.hp)/e.hp0}killFoe(e);o.won=[L()[0].st,L()[0].dn,R1.coins===c0,nemTokens()-b0,R1.nemGift,META.st.nemw,META.st.nemr[1]];W.foes=[];W.t=.01;go(4);const h=G.run.offers.findIndex(q=>q.heir&&q.gear);o.gift=[h>=0,G.run.offers[h]?.price,G.run.offers[h]?.ra,G.run.offers[h]?.lock];G.run.pick=0;reroll();o.keep=!!G.run.offers.find(q=>q.heir&&q.gear);
// CEO: màn chọn, bỏ qua, lấy đồ, thuê
const ceo=()=>{const r=meet(3);const e=duel();killFoe(e);W.foes=[];W.t=.01;W.p.hp=50;W.s.hp=78;go(4);for(let i=0;i<4&&r.pick!=='ceo'&&G.phase==='talent';i++){r.pick=0;moveOn()}return r};
R1=ceo();o.ceo=[R1.pick,document.querySelectorAll('[data-ceo]').length,!!document.querySelector('#talent .skip'),PERKS.includes(R1.ceo?.it)];skipPick();o.skip=[R1.pick!=='ceo',R1.ceo===undefined,R1.hire===undefined];
R1=ceo();const it=R1.ceo.it;takeCeo('item');o.item=R1.items[it];
R1=ceo();takeCeo('hire');R1.pick=0;R1.weapons=[{id:'katana',lv:1}];const want=JSON.stringify(goodRun(JSON.parse(JSON.stringify(R1)))?.hire);startFight();calmField();W.t=60;W.p.hp=W.s.hp=1e5;for(let i=0;i<5;i++)spawnFoe(K,130+i*20,40);const sum=()=>W.foes.reduce((s,e)=>s+(e.dead?0:e.hp),0),s0=sum();go(5);draw();o.hire=[want===JSON.stringify(R1.hire),W.pals.filter(e=>e.hire).length,sum()<s0-60];{const f=freezeFight();startFight();thawFight(f);go(.5);o.hire.push(W.pals.filter(e=>e.hire).length)}
// bốn món CEO, không rơi trong shop thường
o.shopCeo=(()=>{newRun('samurai','drum',0);let n=0;for(let i=0;i<400;i++){G.run.wave=i%9;rollOffers(G.run);n+=G.run.offers.filter(q=>ITEMS[q.id]?.ceo).length;if(ITEMS[freeItem(G.run)]?.ceo)n++}return n})();
const has=k=>{newRun('samurai','drum',0);const r=G.run;r.items[k]=1;r.wave=3;r.omens={};r.weapons=[{id:'katana',lv:1}];syncHp(r);startFight();calmField();W.t=60;return r};
R1=has('n_para');W.p.inv=W.p.guard=0;W.p.hp=5;hurtMe(500,K);o.para=[W.p.hp,W.lost,R1.items.n_para===undefined,Math.round(W.s.hp*.4)];go(4);W.p.inv=W.p.guard=0;hurtMe(500,K);o.para.push(!!W.lost||W.p.hp<=0);
R1=has('n_office');W.p.x=W.p.y=0;const a0=officeUp();W.p.x=R;o.office=[a0,officeUp()];
R1=has('n_card');rollOffers(R1);const q0=R1.offers[0],pr=priceOf(R1,q0);delete R1.items.n_card;o.card=pr/priceOf(R1,q0);
R1=has('n_stapler');spawnFoe(K,150,0);const v=W.foes[0];const vh=v.hp;go(2.2);o.staple=vh-v.hp>0&&v.ice>0;
// cắn đau rồi chạy thoát lúc hết wave
META.nem={L:[]};newRun('samurai','fjord',0);G.run.wave=3;G.run.omens={};startFight();calmField();spawnFoe('chantinh',200,0);W.p.guard=0;for(let i=0;i<4;i++){W.p.inv=0;W.p.hp=W.s.hp;hurtMe(W.s.hp*.2,'chantinh')}W.p.inv=9;W.t=.01;go(4);o.flee=[L().length,L()[0]?.k,L()[0]?.map,L()[0]?.up];
newRun('samurai','sands',0);G.run.wave=3;G.run.omens={};startFight();calmField();spawnFoe('mummy',200,0);W.p.guard=0;W.p.inv=0;W.p.hp=W.s.hp;hurtMe(3,'mummy');W.p.inv=9;W.t=.01;go(4);o.fleeNo=L().length;
// nhiều nhất ba đứa, mỗi map một đứa; đầy thì đứa thấp chức nhất nghỉ
set(mk('aaa',K,0,2,'drum'),mk('bbb','chantinh',1,0,'fjord'),mk('ccc','mummy',2,1,'sands'));newRun('samurai','sky',0);const nw=hireNem(G.run,crewOf('sky').men.map(m=>m[0]).find(nemOk));o.full=[foesNow().length,!nemById('bbb'),!!nw,hireNem(G.run,K)===null];
// gộp hai máy: bản mới hơn thắng, đồ hỏng bị bỏ
set(mk('aaa',K,0,0,'drum',{t:5}));mergeMeta({nem:{L:[mk('aaa',K,0,2,'drum',{t:9}),mk('zzz','zzz',1,0,'fjord'),mk('yyy','mummy',99,0,'sands'),null,mk('xxx',K,3,0,'drum',{t:99}),mk('ddd','mummy',3,3,'sands',{st:1})]}});o.merge=L().map(q=>q.id+q.rk+q.st).sort();mergeMeta({nem:'abc'});mergeMeta({});o.merge2=L().length;
// ván lưu hỏng thì bỏ hẹn chứ không hỏng ván
R1=meet(2);const cp=x=>{const q=JSON.parse(JSON.stringify(R1));x(q);const g=goodRun(q);return g?[!!g.nem,!!g.hire,!!g.ceo,g.pick]:null};o.bad=[cp(q=>{q.nem.id='khong'}),cp(q=>{q.hire={k:'zzz',n:0}}),cp(q=>{q.ceo={k:K,n:0,it:'zzz'};q.pick='ceo'}),cp(q=>{q.nem=undefined;q.pick='nem'}),cp(q=>{q.pick='nem'})];
// mỗi đợt test để lại sổ có đủ hình
set(mk('aaa',K,0,1,'drum'),mk('bbb','chantinh',1,3,'fjord'),mk('ccc','mummy',2,0,'sands',{st:1,dn:1}));G.phase='menu';tab='book';page='nem';drawAch();show('ach');o.book=[document.querySelectorAll('.polas>*').length,$('ach').textContent.includes('Kevin')];openInfo('nem:bbb');o.info=$('info').textContent.includes('Brenda');closeInfo();o.pages=Object.keys(BOOK).length;openMaps();takeMap('drum');o.maps2=[document.querySelectorAll('.map .nfoe').length,document.querySelectorAll('.lives .nfoe').length,document.querySelector('.map .nfoe')?.title];G.manual=false;return o});
const eq=(n,v)=>bad(n,JSON.stringify(r[n])===JSON.stringify(v),r[n]);
bad('kinds',r.kinds.length>=60,r.kinds.length);eq('boss',[]);eq('look',0);eq('hid',false);eq('maps',[]);eq('lost',['end',1,'cuongthi','drum','fire',0,1,true]);eq('booked',[true,'nem']);bad('modes',r.modes.every(m=>Array.isArray(m)&&!m[0]&&!m[1]),r.modes);eq('ask',['nem',true,true,true]);eq('no',[true,true,false,true,true,0,1]);eq('noShow',false);
bad('in',r.in[0]&&r.in[1]==='cuongthi#ben'&&r.in[2]===1&&r.in[3]>350,r.in);bad('proof',r.proof[0]<=5&&r.proof[1]>=9&&r.proof[2]>=9,r.proof);eq('moves',[1,1,1,1,0,true,true]);eq('save',[true,'aaa']);eq('back',['cuongthi#ben',1,3]);eq('away',[0,3,1,true]);bad('cap',r.cap>0&&r.cap<=.061,r.cap);eq('won',[1,1,true,2,1,1,1]);eq('gift',[true,0,2,true]);eq('keep',true);
eq('ceo',['ceo',2,true,true]);eq('skip',[true,true,true]);eq('item',1);eq('hire',[true,1,true,1]);eq('shopCeo',0);bad('para',r.para[0]===r.para[3]&&!r.para[1]&&r.para[2]&&r.para[4],r.para);bad('office',r.office[0]===0&&Math.abs(r.office[1]-.35)<.01,r.office);bad('card',r.card<.8,r.card);eq('staple',true);
eq('flee',[1,'chantinh','fjord',0]);eq('fleeNo',1);eq('full',[3,true,true,true]);eq('merge',['aaa20','ddd31']);eq('merge2',2);eq('bad',[[false,false,false,0],[true,false,false,0],[true,false,false,0],[false,false,false,0],[true,false,false,'nem']]);eq('book',[3,true]);eq('info',true);eq('pages',15);eq('maps2',[2,1,'Kevin the Hopping Zombie, Employee of the Month']);
// chơi thật: bấm nút và phím trên màn chọn, thoát ra vào lại vẫn còn màn đó
await p.evaluate(()=>{META.nem=joinNem({L:[{id:'aaa',t:5,k:'cuongthi',n:0,rk:2,up:1,dn:0,map:'drum',w:4,wear:'phep',st:0}]});saveMeta();newRun('samurai','drum',0);const r=G.run;for(const w in r.omens)if(r.omens[w]!=='nem')delete r.omens[w];r.wave=r.nem.at;rollOffers(r);toShop()});await p.waitForTimeout(700);await p.reload();await p.waitForTimeout(700);
await p.click('[data-act="continue"]').catch(()=>console.log('SAI continue'));await p.waitForTimeout(500);bad('vào lại',await p.evaluate(()=>G.phase+G.run.pick)==='talentnem',await p.evaluate(()=>G.phase+G.run?.pick));
await p.click('[data-nem="1"]');await p.waitForTimeout(400);bad('bấm Settle it',await p.evaluate(()=>G.phase==='shop'&&G.run.nem.ok===1&&!!document.querySelector('#shop .nemt')));
for(const [w,h] of [[390,844],[360,640],[844,390],[1630,915]]){await p.setViewportSize({width:w,height:h});const x=await p.evaluate(()=>{const o=[];const r=G.run,out=(n,q)=>{for(const e of document.querySelectorAll(q)){const b=e.getBoundingClientRect();if(b.width&&(b.right>innerWidth+1||b.left<-1))o.push(n+' '+e.className+' '+Math.round(b.left)+'..'+Math.round(b.right))}};r.nem.ok=0;META.nem.L[0].rk=3;toShop();out('ask','#talent button,#talent .bub,#talent .nemf');r.ceo={k:'cuongthi',n:0,wear:'phep',it:'n_office'};openCeo();out('ceo','#talent button');delete r.ceo;r.pick=0;r.nem.ok=1;toShop();out('shop','#shop button');return o});bad('tràn '+w,!x.length,x.slice(0,4))}
if(errs.length)console.log('SAI pageerror',errs);await b.close()})()
