// Plot Twist: 8 tướng đầu có việc riêng, làm xong thì đổi dạng; chiêu của từng dạng; lưu giữa trận; giao diện
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];const p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',e=>errs.push(e.stack.slice(0,300)));await p.goto(process.env.GAME_URL);await p.waitForTimeout(400);
const L=await p.evaluate(()=>{G.manual=true;G.mute=true;META.st.waves=99;const bad=[],ok=(c,m)=>{if(!c)bad.push(m)};
 const st=(ch,evo,wave=2,k)=>{newRun(ch,'drum');const r=G.run;if(k)Object.assign(r,k);r.omens={};r.meets={};r.wave=wave;if(evo)r.evo={n:evo===1?0:evo.n,on:evo===1?1:0};rollOffers(r);syncHp(r);startFight();W.guns=[];W.foes=[];W.marks=[];W.t=60;W.spawnT=1e9;W.jarT=99;W.wantN=W.shrineN=9;W.s.crit=0;W.p.inv=1e9;step(1/60)},foe=(x,hp,y=0,id='cuongthi')=>{spawnFoe(id,x,y);const e=W.foes.at(-1);e.hp=e.hp0=hp;return e},run=(n,f)=>{for(let i=0;i<n;i++){f?.(i);step(1/60)}};
 // dữ liệu: đúng 8 tướng có sẵn từ đầu, đủ hình, icon, chữ ngắn; tướng mua thì không
 {const free=Object.keys(CHARS).filter(k=>!HERO_PRICE[k]);ok(Object.keys(EVO).sort().join()===free.sort().join(),'sai danh sach '+free);for(const k in EVO){const q=EVO[k];ok(HERO[k+'+']&&ART[q.ic]&&q.s.length<=60&&q.w.length<=92,'thieu '+k+' '+[q.s.length,q.w.length]);ok(heroPix(k+'+').width===heroPix(k).width&&heroPix(k+'+')!==heroPix(k),'hinh '+k)}
  newRun('gorgon','drum');ok(!evoOf(G.run)&&!evoTile(G.run)&&!evoRow('gorgon'),'tuong mua van co');evoTick('gorgon');ok(!G.run.evo,'dem cho tuong mua')}
 // từng việc
 st('giong',0);{const D=[];for(let i=0;i<3;i++){if(i)st('giong',{n:i});W.time=3.9;run(90);ok(W.iron&&W.iron.i===i,'khong roi mon '+i);if(!W.iron)break;run(70);D.push(W.iron.t<=0);W.p.x=W.iron.x;W.p.y=W.iron.y;run(2);ok(!W.iron&&G.run.evo.n===i+1,'nhat mon '+i)}ok(evoOn(G.run)&&W.k.mount&&lookOf(G.run)==='giong+'&&META.st.evo.giong,'giong khong doi dang');run(300);ok(!W.iron,'doi dang roi van roi do')}
 st('giong',0,0);W.time=3.9;run(120);ok(!W.iron,'wave dau da roi');
 st('tam',0);{W.p.inv=0;W.p.hp=1;hurtMe(999,'cuongthi');ok(G.run.evo?.n===1&&!evoOn(G.run),'tam 1 '+JSON.stringify(G.run.evo));W.p.inv=0;hurtMe(9999,'cuongthi');ok(evoOn(G.run)&&W.p.hp>1&&!W.lost,'tam 2')}
 st('thachsanh',{n:119});{const e=foe(150,5);killFoe(e,{});ok(G.run.evo.n===119,'chua dong bang ma dem');const q=foe(150,5);q.ice=2;killFoe(q,{});ok(evoOn(G.run),'thachsanh')}
 st('samurai',{n:59});{killFoe(foe(150,5),{});ok(!evoOn(G.run),'khong don luc');W.p.iai=.2;killFoe(foe(150,5),{});ok(evoOn(G.run),'samurai')}
 st('viking',{n:79});{killFoe(foe(150,5),{});ok(!evoOn(G.run),'day mau');W.p.hp=5;killFoe(foe(150,5),{});ok(evoOn(G.run)&&W.p.hp>5,'viking')}
 st('caoboi',{n:39});{killFoe(foe(150,5),{});ok(!evoOn(G.run),'phat thuong');killFoe(foe(150,5),{hot:1});ok(evoOn(G.run),'caoboi')}
 st('xacuop',{n:119});{evoSwarm();ok(evoOn(G.run),'xacuop')}
 st('ngokhong',{n:80});{killFoe(foe(150,5),{});ok(!evoOn(G.run),'chinh minh ha');killFoe(foe(150,5),{cl:1});ok(evoOn(G.run),'ngokhong')}
 // cờ truyền đúng từ vũ khí thật
 st('caoboi',{n:0});{W.guns=[{id:'sung',lv:4,i:0,t:0,a:0,swing:0,away:0}];run(1200,()=>{while(W.foes.length<4)foe(130+W.foes.length*20,3)});ok(G.run.evo.n>0,'phat thu sau khong dem')}
 st('samurai',{n:0});{W.guns=[{id:'katana',lv:1,i:0,t:0,a:0,swing:0,away:0}];run(900,()=>{W.p.x=W.p.y=0;while(W.foes.length<4)foe(90+W.foes.length*9,3)});ok(G.run.evo.n>0,'chem don luc khong dem')}
 st('ngokhong',{n:0});{W.guns=[{id:CHARS.ngokhong.gun,lv:2,i:0,t:0,a:0,swing:0,away:0}];run(1500,()=>{while(W.foes.length<6)foe(100+W.foes.length*14,3)});ok(G.run.evo.n>0,'phan than ha khong dem')}
 // sức mạnh
 st('giong',1);{const e=foe(140,1e6);e.ice=1e9;run(150);ok(e.hp<1e6&&perch(W.p)>30,'ngua khong phun lua');W.zones=[];run(60,()=>{input.x=1});input.x=0;ok(W.zones.some(z=>z.r===44),'vet lua')}
 st('tam',1);{const e=foe(120,1e6);e.ice=1e9;const h=e.hp;run(120,()=>{W.p.x=W.p.y=0;e.x=120;e.y=0});ok(e.hp<h,'canh hoa')}
 st('thachsanh',1);{const a=foe(150,1e6),c=foe(-160,1e6),d=foe(0,1e6,200);a.ice=c.ice=9;hurtFoe(a,5,0,0,{});ok(c.hp<1e6,'day dan');ok(d.hp===1e6,'con khong dong bang');const h=c.hp;hurtFoe(a,5,0,0,{});ok(c.hp===h,'thieu nhip nghi');W.pluckT=0;hurtFoe(a,5,0,0,{dot:1});ok(c.hp===h,'don dot cung rung')}
 st('samurai',1);{const e=foe(500,1e6),q=foe(-500,1e6),o=foe(0,1e6,300);evoCut(0);run(30);ok(e.hp<1e6&&q.hp<1e6&&o.hp===1e6&&!W.cuts.length,'cat san')}
 st('viking',1);{W.p.inv=0;W.p.hp=9;hurtMe(999,'cuongthi');ok(W.p.hp===1&&W.odin>0&&!W.lost,'Valhalla');W.p.inv=0;hurtMe(999,'cuongthi');ok(W.p.hp>=1,'dang bat tu van mat mau');const h=W.p.hp;killFoe(foe(150,5),{});ok(W.p.hp>h,'ha quai hoi mau');run(260);ok(!W.odin,'khong het');W.p.inv=0;W.p.hp=5;G.run.items.bupbe=0;hurtMe(999,'cuongthi');ok(W.lost||W.p.hp<=0,'cuu hai lan')}
 st('caoboi',1);{const l=[1,2,3,4,5,6,7].map(i=>foe(100+i*20,1e6));W.shots=[];evoSix(W.p,10,{},l[0]);ok(W.shots.length===5,'nam vien '+W.shots.length)}
 st('xacuop',1);{foe(200,1e6);W.shots=[];for(let i=0;i<16;i++)evoSwarm();ok(W.shots.filter(s=>s.id==='ev_scarab').length===1&&W.bugN===0,'bo hung vang');const e=W.foes[0];run(90);ok(e.hp<1e6,'bo hung khong can')}
 st('ngokhong',1);{const e=foe(200,1e6);e.ice=1e9;evoStaff({x:100,y:0});ok(W.staffs.length===1,'gay khong roi');run(40);ok(e.hp<1e6,'gay khong dap');run(60);ok(!W.staffs.length,'gay nam lai')}
 // hết wave, Tall Tales, Boss Rush, phòng tập
 newRun('tam','drum');G.run.tall=Object.keys(typeof TALL==='object'?TALL:{a:1})[0];ok(!isTall(G.run)||!evoOf(G.run),'Tall Tales van co');
 newRush('viking');{ok(evoTask(G.run)===EVO_RUSH,'viec trong Boss Rush');rollOffers(G.run);startFight();W.p.hp=1;evoTick('viking');ok(!G.run.evo?.n,'Boss Rush dem viec thuong');for(let i=0;i<4;i++){ok(!evoOn(G.run),'Boss Rush doi dang som');evoBoss()}ok(evoOn(G.run)&&evoTask(G.run).n===4,'ha 4 trum');st('xacuop',0);W.k.swarm=.3;{const e=foe(90,1e6,0,MAPS.drum.boss);W.shots=[];hurtFoe(e,5);ok(W.shots.some(s=>s.id==='bohung'),'danh trum khong no bo hung')}newRush('viking');rollOffers(G.run);startFight();}
 // lưu: giữa trận, ván hỏng, ván cũ
 st('viking',1);{W.p.inv=0;W.p.hp=9;hurtMe(999,'cuongthi');run(30);const f=JSON.parse(JSON.stringify(freezeFight())),q=goodRun({...JSON.parse(JSON.stringify(G.run)),fight:f});ok(q?.evo?.on===1&&q.fight,'luu');G.run=q;startFight();thawFight(f);ok(W.odin>3&&W.odinN===1&&W.k.valhalla,'dung lai '+W.odin);run(5);draw()}
 st('giong',{n:1});{W.time=3.9;run(10);const f=JSON.parse(JSON.stringify(freezeFight()));startFight();thawFight(f);ok(W.iron?.i===1&&W.ironN,'mon do sat')}
 {st('tam',0);const r=JSON.parse(JSON.stringify(G.run)),g=v=>goodRun({...r,evo:v})?.evo;ok(g({n:'x',on:1})===undefined,'evo hong');ok(g({n:1.6,on:0}).n===1,'so le');delete r.evo;ok(goodRun({...r,deaths:1}).evo.n===1,'van cu cua Rebloom');const z=goodRun({...r,char:'gorgon',evo:{n:9,on:1}});ok(z&&!z.evo,'tuong mua giu evo')}
 // bóng ma của ván thua đã đổi dạng
 {st('viking',1,4);G.run.weapons=[{id:'riu',lv:2}];const m=JSON.parse(JSON.stringify(META));leaveGhost(G.run);const h=META.past;ok(goodPast(h)&&evoOn(h),'bong ma mat dang');st('giong',0,3,{haunt:{...h,at:3}});const e=foe(200,500,0,'past0');run(90);draw();ok(e.evo?.on,'bong ma khong doi dang');META=m}
 // đổi dạng giữa lúc đang có đồ, thú cưng, bạn
 st('caoboi',{n:39},4,{gear:{hat:'metal',top:'metal',boot:'metal'},buddy:{id:'lucha'}});{for(let i=0;i<9;i++)foe(200+i*9,500);evoTick('caoboi');run(60);draw();hud();ok(evoOn(G.run)&&W.wear&&W.buddy,'doi dang co giap')}
 G.phase='menu';return bad});
for(const x of L)console.log('SAI',x);
// giao diện: icon nhỏ, chạm mới hiện chữ; ô ở shop và lúc dừng; bảng tướng; phòng tập
await p.evaluate(()=>{G.manual=false;G.mute=true;for(const a of ACH)META.seen[a.id]=1;newRun('samurai','drum');const r=G.run;r.omens={};r.evo={n:22,on:0};rollOffers(r);go()});await p.waitForTimeout(500);
{const q=await p.$('#evo'),a=await q.boundingBox();if(!a||a.width>34||a.height>34)console.log('SAI icon to qua',a);if(await p.isVisible('#evo em'))console.log('SAI chu hien san');await p.mouse.move(a.x+15,a.y+15);await p.waitForTimeout(150);const t=await p.textContent('#evo em');if(!await p.isVisible('#evo em')||!/22\/60/.test(t))console.log('SAI chu khi tro chuot',t);const e=await (await p.$('#evo em')).boundingBox();if(e.x<0||e.x+e.width>390)console.log('SAI chu tran man hinh',e);await p.mouse.move(200,600)}
await p.click('#pauseBtn');await p.waitForTimeout(150);if(!await p.$('#pause .it.evo'))console.log('SAI o luc dung');await p.click('#pause .it.evo');if(!/Plot Twist[\s\S]*22\/60[\s\S]*Final Cut/.test(await p.textContent('#info')))console.log('SAI bang chi tiet');await p.click('#info [data-act=close]');await p.click('#pause [data-act=home]');await p.waitForTimeout(150);await p.click('.cont');await p.waitForTimeout(400);if(!await p.evaluate(()=>G.phase==='fight'&&G.run.evo.n===22))console.log('SAI vao lai mat tien do');
await p.evaluate(()=>{G.run=null;G.phase='menu';openMenu();chosen='viking';drawMenu?.();openInfo('c:viking')});await p.waitForTimeout(100);if(!/Valhalla Back/.test(await p.textContent('#info')))console.log('SAI bang tuong');
await p.evaluate(()=>{closeInfo();const n=JSON.stringify(META.st.evo||{});openGym();window.N0=n;pauseGame(true)});await p.waitForTimeout(150);await p.click('[data-gevo]');await p.waitForTimeout(100);if(await p.getAttribute('[data-gevo]','aria-pressed')!=='true')console.log('SAI nut phong tap');await p.click('#pause [data-act=resume]');await p.waitForTimeout(300);if(!await p.evaluate(()=>evoOn(G.run)&&W.k.valhalla))console.log('SAI phong tap khong doi dang');await p.evaluate(()=>{leaveGym();if(JSON.stringify(META.st.evo||{})!==N0)console.error('x')});
console.log(errs.length?errs:'ok');await b.close()})()
