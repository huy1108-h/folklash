// Under the Weather: dự báo, Cóc đổi trời, sáu kiểu trời trong trận, hai món đồ, lưu giữa trận
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];const p=await b.newPage({viewport:{width:1280,height:720}});p.on('pageerror',e=>errs.push(e.stack.slice(0,400)));await p.goto(process.env.GAME_URL);await p.waitForTimeout(400);
const r=await p.evaluate(()=>{G.manual=true;const bad=[];const is=(n,c,x)=>c||bad.push(n+' '+JSON.stringify(x??''));
 // dữ liệu
 const rx=Object.values(WX).flatMap(q=>q.rx);is('chia deu phan ung',rx.length===15&&new Set(rx).size===15&&rx.every(k=>REACT[k]),rx);for(const k in WX){const q=WX[k];is('hinh '+k,ART[q.ic]&&ART[q.ic].length);is('co loi '+k,q.up.length);for(const [i] of [...q.up,...q.down])is('hinh dong '+i,ART[i],i)}
 for(const m in MAPS){const C=CLIMATE[m];is('khi hau '+m,C&&C.length>1&&C.every(o=>WX[o[0]]&&o[0]!=='bow'&&o[1]>0),C)}
 // người mới chưa có trời; các chế độ có đề thì không
 META.st.waves=3;newRun('robin','drum',0);is('nguoi moi',!G.run.sky);META.st.waves=20;newRun('robin','drum',0);is('van thuong',G.run.sky?.s>0);const keep=G.run;newRush('robin');is('rush',!G.run.sky);playTall(0);is('tall',!G.run.sky);G.run=keep;
 // dự báo: hỏi mấy lần cũng một câu, không lặp hai wave liền, trùm và điềm trên trời thì quang, cầu vồng chỉ sau mưa
 const seen={};for(let s=1;s<400;s++){const r={map:'drum',sky:{s,x:{}},omens:{3:'moon',5:'cargo'}};const L=[];for(let w=0;w<30;w++){const k=skyAt(r,w);L.push(k);seen[k]=(seen[k]||0)+1;is('trum quang',!(k&&isBoss(w)));is('lap',!k||k!==L[w-1],L);if(k==='bow')is('cau vong sau mua',WX[L[w-1]]?.wet,L)}is('wave dau quang',L[0]==='');is('diem tren troi',L[3]==='');is('on dinh',JSON.stringify(L)===JSON.stringify(L.map((_,w)=>skyAt(r,w))))}
 is('du kieu troi cua map',['rain','heat','storm','wind','bow',''].every(k=>seen[k]>50)&&!seen.snow,seen);
 // Cóc
 {newRun('robin','drum',0);const g=G.run;g.wave=2;g.omens={};g.sky={s:9,x:{2:'rain'}};g.cash=5;is('thieu tien',croak()===false&&skyOf(g)===WX.rain);g.cash=100;const c=croakCost(g);is('doi troi',croak()===true&&g.cash===100-c&&skyOf(g)!==WX.rain&&g.sky.n===2,[g.cash,g.sky]);is('mot shop mot lan',croak()===false);g.wave=3;is('shop sau lai nho duoc',croakOk(g));g.wave=8;is('trum thi thoi',!croakOk(g))}
 // trong trận
 const arena=(k,o={})=>{newRun(o.ch||'samurai','drum',0);const g=G.run;g.wave=o.w??3;g.omens={};g.sky={s:9,x:{[g.wave]:k}};g.items=o.items||{};g.weapons=[];go();W.foes.length=0;W.lineup=[];W.next=1e9;W.t=60;W.p.x=W.p.y=0;W.p.inv=1e9;stats&&(W.s.regen=0);return W.sky},run=(t,x=0,y=0)=>{input.x=x;input.y=y;for(let i=0;i<t*60;i++){W.foes=W.foes.filter(e=>e.mine1);step(1/60)}},
  foe=(x,y,hp=1e6,id='cuongthi')=>{spawnFoe(id,W.p.x+x,W.p.y+y);const e=W.foes.at(-1);e.hp=e.hp0=hp;e.spd=0;e.mine1=1;e.down=0;return e};
 is('troi quang',arena('clear')===null);is('wave trum',arena('rain',{w:8})===null);
 {arena('rain');const a=foe(200,0),e=foe(260,0),c=foe(260,60),d=foe(200,80);afflict(a,'shock',20);is('set lan 2 con',[e,c,d].filter(q=>q.shk>0).length===2,[e.shk,c.shk,d.shk]);afflict(a,'burn',20);is('mua dap lua',a.burn<=1,a.burn)}
 {arena('rain');const e=foe(120,0);run(5);is('meo cho roi trung',e.hp<1e6,e.hp)}
 {arena('heat');const a=foe(200,0),e=foe(260,0),c=foe(260,60);afflict(a,'burn',20);is('lua lan 1 con',[e,c].filter(q=>q.burn>0).length===1);is('nong hon',Math.abs(a.burnD-7*1.3)<1e-9,a.burnD);const f=foe(-200,0);afflict(f,'slow',1);is('cham tan nhanh',f.slow===.6,f.slow)}
 {arena('snow');const a=foe(200,0);afflict(a,'slow',1);is('cham lau gap doi',a.slow===2.4,a.slow);const f=foe(-200,0);afflict(f,'stun',1);const i0=f.ice;afflict(f,'stun',1);is('choang lau hon, khong cong don',Math.abs(i0-1.2)<.01&&f.ice===i0,[i0,f.ice]);run(1,1,0);const x=W.p.x;run(.2,0,0);is('truot',W.p.x-x>8,W.p.x-x)}
 {arena('snow',{items:{rcoat:1}});foe(300,300);run(1,1,0);run(.1,0,0);const x=W.p.x;run(.2);is('ao mua khong truot',W.p.x-x<1,W.p.x-x)}
 {arena('wind');W.sky.a=0;W.sky.n=1e9;foe(-400,-400);run(1,1,0);const x1=W.p.x;W.p.x=0;run(1,-1,0);is('xuoi gio nhanh hon',x1>-W.p.x*1.15,[x1,W.p.x]);W.p.x=W.p.y=0;const o=shot({id:'p_ten',x:0,y:0,vx:0,vy:-400,r:6,dmg:1,t:2});const s=W.shots.at(-1);step(1/60);const v0=s.vx;for(let i=0;i<20;i++)step(1/60);is('dan cong',s.vx>v0+60,[v0,s.vx]);is('duoi gio',skyTail({vx:400,vy:0,r:5})===1.3&&skyTail({vx:-400,vy:0,r:5})===1)}
 {arena('wind');const a=foe(200,0),e=foe(260,0);afflict(a,'poison',20);is('doc lan',e.psn>0,e.psn)}
 {arena('storm');const e=foe(60,0);W.p.inv=0;W.p.hp=W.s.hp;run(6);is('set danh nguoi dung im',W.p.hp<W.s.hp,W.p.hp);is('set danh quai',e.hp<1e6&&W.haz.length<9)}
 {arena('storm',{items:{rcoat:1}});const e=foe(60,0);W.p.inv=0;W.p.hp=W.s.hp;const hm=hurtMe,by=[];hurtMe=(d,b)=>{by.push(b);hm(d,b)};run(6);hurtMe=hm;is('ao mua che set',!by.some(q=>q[0]==='wx_storm')&&e.hp<1e6,[by,e.hp])}
 {arena('storm');const n=META.st.bolts||0;for(let i=0;i<6;i++)foe(70+i*4,0,1);strikeAt(80,0);run(1.4);is('dem quai bi set',(META.st.bolts||0)>=n+4,META.st.bolts)}
 {const q=arena('bow');foe(-500,0);run(1.8);is('co hu vang',!!q.pot,q);const n=META.st.pots||0,c=G.run.cash;W.p.x=q.pot.x;W.p.y=q.pot.y;run(1.3);is('lay duoc',q.got===1&&META.st.pots===n+1&&!q.pot,q);run(2);is('ngoc roi',G.run.cash>=c+8,[c,G.run.cash])}
 for(const k of ['rain','snow','wind','heat','storm']){arena(k,{items:{nimbus:1}});const e=foe(200,0),h=e.hp;W.sky.f=.1;W.sky.n=1e9;run(1.2);is('may nho '+k,e.hp<h,e.hp)}
 // phản ứng được trời nâng cấp
 {arena('heat');META.st.rxn={};const a=rxLv('tar'),c=rxLv('wire');is('nang cap',a===2&&c===1,[a,c]);W.over=1;is('het wave thi thoi',rxLv('tar')===1);W.over=0;META.st.rxn={tar:1e5};is('khong qua 3',rxLv('tar')===3)}
 // qua wave thì ghi sổ, lưu giữa trận
 {arena('wind');foe(300,0);run(.5);G.run.weapons=[{id:'no',lv:1}];rollOffers(G.run);const o=JSON.parse(JSON.stringify(freezeFight()));is('luu duoc',o.sky?.k==='wind',Object.keys(o).length);const g=goodRun({...JSON.parse(JSON.stringify(G.run))});is('goodRun',g&&g.sky.x[3]==='wind',g?.sky);G.run=g;startFight();thawFight(o);is('mo lai',W.sky.k==='wind'&&isFinite(W.sky.a));o.sky={k:'lung tung'};startFight();thawFight(o);is('hong thi tinh lai',W.sky?.k==='wind',W.sky);META.st.wx={};endWave();is('ghi so',META.st.wx.wind,META.st.wx)}
 is('trang luu hong',!goodRun({...JSON.parse(JSON.stringify(G.run)),sky:{s:'x'}})?.sky);
 // vẽ mọi kiểu trời ở mọi map không lỗi, sân tập đổi được trời
 for(const k in WX)for(const m in MAPS){newRun('robin',m,0);G.run.wave=3;G.run.omens={};G.run.sky={s:3,x:{3:k}};go();for(let i=0;i<20;i++)step(1/60);draw();hud()}
 return bad});
console.log(r.length?'SAI '+r.slice(0,12).join('\n'):'ok');
// giao diện: ô dự báo trong shop, bảng, nút Cóc
const u=await p.evaluate(async()=>{const bad=[];const is=(n,c,x)=>c||bad.push(n+' '+JSON.stringify(x??''));newRun('robin','drum',0);const g=G.run;g.wave=2;g.cash=500;g.omens={};g.sky={s:9,x:{2:'storm'}};rollOffers(g);openShop();const t=document.querySelector('#shop [data-k=sky]');is('o du bao',t&&t.title.includes('Bolt from the Blue'),t?.title);t.click();const q=document.getElementById('info');is('bang mo',q.textContent.includes('Bolt from the Blue')&&q.querySelectorAll('.rxb').length===3);q.querySelector('[data-act=croak]').click();is('doi xong bang con mo',!q.hidden&&!q.textContent.includes('Bolt from the Blue')&&q.querySelector('[data-act=croak]').disabled,q.textContent.slice(0,80));g.sky=undefined;closeInfo();drawShop();is('khong co du bao',!document.querySelector('#shop [data-k=sky]'));return bad});
console.log(u.length?'SAI '+u.join('\n'):'ok ui');console.log(errs.length?'SAI '+errs[0]:'[]');await b.close()})();
