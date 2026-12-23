// bạn đồng hành: lịch của Sir Plus, thuê, bốn vai, 13 cặp bạn thân, gục và đỡ dậy, lưu giữa trận
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];const p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',e=>errs.push(e.stack.slice(0,300)));await p.goto(process.env.GAME_URL);await p.waitForTimeout(400);
const L=await p.evaluate(()=>{G.manual=true;G.mute=true;META.st.waves=99;const bad=[],ok=(c,m)=>{if(!c)bad.push(m)};
 const st=(ch,id,wave=2)=>{newRun(ch,'drum');const r=G.run;r.omens={};r.meets={};r.wave=wave;r.relics=[];if(id)r.buddy={id};rollOffers(r);syncHp(r);startFight();W.guns=[];W.foes=[];W.marks=[];W.t=60;W.spawnT=1e9;W.jarT=99;W.wantN=W.shrineN=9;W.s.crit=0;W.p.inv=1e9;step(1/60)},foe=(x,hp,id='cuongthi',y=0)=>{spawnFoe(id,x,y);const e=W.foes.at(-1);e.hp=e.hp0=hp;return e},run=(n,f)=>{for(let i=0;i<n;i++){f?.(i);step(1/60)}};
 // dữ liệu: mỗi tướng đúng một vai, và ít nhất một bạn thân
 for(const id in CHARS){const n=Object.keys(ROLES).filter(k=>ROLES[k].who.includes(id)).length;ok(n===1,'vai cua '+id+' '+n);const q=bestie(id);ok(q&&CHARS[q.id]&&q.id!==id&&duoOf(id,q.id)===q.k&&duoOf(q.id,id)===q.k,'ban than cua '+id)}
 for(const k in DUOS)ok(DUOS[k].two.length===2&&DUOS[k].s.length<=62,'cap '+k);
 // lịch: ván thường gặp trước wave 2 và 5; Daily, Boss Rush, Tall Tales thì không
 {const at=[];for(let w=1;w<=18;w++){newRun('giong','drum');const r=G.run;r.wave=w;r.meets={};r.omens={};r.relK=99;r.endless=w>8;if(hireDue(r))at.push(w)}ok(at.join()==='1,4,11,16','lich '+at);newRun('giong','drum');G.run.wave=1;META.st.waves=1;ok(!hireDue(G.run),'van dau doi');META.st.waves=99;ok(hireDue(G.run),'van sau');for(const k of ['daily','rush','gym']){G.run[k]=k==='rush'?{n:0,t:0}:k==='daily'?'2026-01-01':1;ok(!hireDue(G.run),'khong gap khi '+k);delete G.run[k]}}
 for(const ch in CHARS)for(let i=0;i<6;i++){newRun(ch,'drum');const r=G.run;r.wave=1;if(i>3)r.buddy={id:bestie(ch).id};const q=hireList(r);ok(new Set(q).size===3&&!q.includes(ch)&&!q.includes(r.buddy?.id)&&new Set(q.map(roleOf)).size===3,'moi '+ch+' '+q);if(i<4)ok(q[0]===bestie(ch).id,'ban than dung dau '+ch)}
 // thuê: trừ tiền, không đủ tiền thì nút mờ
 {newRun('giong','drum');const r=G.run;r.wave=1;r.meets={};r.omens={};r.cash=0;moveOn();ok(r.pick==='meet'&&r.meet.id==='plus'&&document.querySelectorAll('[data-meet]:disabled').length===3,'het tien');takeMeet(0);ok(!r.buddy,'het tien ma van thue');r.cash=50;openMeet();const c=hirePrice(r,r.meet.L[0]);takeMeet(0);ok(r.buddy.id==='son'&&r.cash===50-c&&META.st.duos.hero,'thue '+JSON.stringify(r.buddy)+r.cash)}
 // đánh, đi theo, giữ khoảng cách
 st('samurai','gorgon');{const e=foe(260,400);run(500);ok(e.hp<400,'khong danh');ok(!W.gym&&W.buddy.id==='gorgon'&&hyp(W.buddy.x,W.buddy.y)<330,'di lac '+hyp(W.buddy.x,W.buddy.y));W.foes=[];W.p.x=500;run(240);ok(hyp(W.buddy.x-W.p.x,W.buddy.y-W.p.y)<230,'khong theo kip');}
 {newRun('samurai','drum');const r=G.run;r.wave=2;r.omens={};r.buddy={id:'gorgon'};r.dealt={};rollOffers(r);syncHp(r);startFight();W.guns=[];W.foes=[];W.marks=[];W.spawnT=1e9;W.p.inv=1e9;foe(200,400);run(400);const s=Object.values(r.dealt).reduce((a,b)=>a+b,0);ok(r.buddy.d>0&&s===0,'sat thuong cua ban tinh rieng '+[r.buddy.d,s]);ok(goodRun(r)?.buddy.d>0&&/100% of all damage/.test(buddyInfo(r)),'phan tram')}
 // vũng lửa đèn lồng của bạn cũng tính cho bạn
 {newRun('samurai','drum');const r=G.run;r.wave=2;r.omens={};r.buddy={id:'baba'};r.dealt={};rollOffers(r);syncHp(r);startFight();W.guns=[];W.foes=[];W.marks=[];W.spawnT=1e9;W.p.inv=1e9;const e=foe(200,1e5);run(500,()=>{e.x=200;e.y=0});ok(r.buddy.d>0&&!Object.keys(r.dealt).length,'vung lua cua ban '+[r.buddy.d,Object.keys(r.dealt)])}
 // vai
 st('samurai','piper');{W.p.x=-300;const c=G.run.cash;W.drops.push({id:'ngoc',x:-160,y:0,v:3,vx:0,vy:0,t:1},{id:'timmau',x:-180,y:40,v:3,vx:0,vy:0,t:1});W.s.pick=.01;run(400,()=>{W.p.x=-300;W.p.y=0});ok(G.run.cash>c&&W.drops.length===1,'Gofer '+[G.run.cash-c,W.drops.length])}
 st('samurai','tam');{W.p.hp=20;W.s.regen=0;W.sk={};run(500,()=>{W.p.x=W.p.y=0});ok(W.p.hp>20,'Medic')}
 st('samurai','viking');{const e=foe(200,1e5);W.buddy.x=60;W.buddy.y=0;ok(prey(e)===W.buddy,'Bodyguard');const q=foe(200,1e5,'holy');ok(prey(q)===W.p,'trum phai nham minh');W.buddy.x=-150;ok(prey(e)===W.p,'xa thi thoi');W.buddy.down=1;W.buddy.x=100;ok(prey(e)===W.p,'dang nam ma quai van danh')}
 // gục, đỡ dậy, bỏ mặc thì về nhà
 st('samurai','gorgon');{const q=W.buddy;const e=foe(q.x,1e5);q.inv=0;const h=q.hp;run(2,()=>{e.x=q.x;e.y=q.y;e.ice=0;e.t=9});ok(q.hp<h,'cham vao khong dau');W.foes=[];q.inv=0;W.bad.push({by:'duyeu',x:q.x,y:q.y,vx:0,vy:0,id:'loi',dmg:5,r:11,t:9});const h2=q.hp;run(1);ok(q.hp<h2&&!W.bad.length,'dan');q.inv=0;W.haz=[];danger(q.x,q.y,60,.01,7);const h3=q.hp;run(1);ok(q.hp<h3,'vung no');
  q.inv=0;hurtBuddy(q,1e4);ok(q.down&&q.hp===0,'khong guc');W.p.x=q.x+300;W.p.y=q.y;run(120);ok(q.down&&!q.rev,'xa ma van dau day');const n=META.st.helped||0;W.p.x=q.x+30;run(120,()=>{W.p.x=q.x+30;W.p.y=q.y});ok(!q.down&&q.hp>0&&META.st.helped===n+1,'do day '+[q.down,q.rev]);q.inv=0;hurtBuddy(q,1e4);buddyHome(G.run);ok(!G.run.buddy,'khong ve nha');st('samurai','gorgon');buddyHome(G.run);ok(G.run.buddy,'dung ma ve nha')}
 // từng cặp
 st('giong','son');{W.p.inv=0;W.p.hp=5;hurtMe(500,'cuongthi');ok(W.p.hp===5&&W.buddy.down,'Immortal Support');W.buddy.down=0;W.buddy.hp=50;W.p.inv=0;const l=W.lost,h=G.run.deaths;G.run.items.bupbe=0;hurtMe(500,'cuongthi');ok(W.p.hp<=0||W.lost||G.run.deaths>h,'chi mot lan moi wave')}
 st('tam','cuoi');{W.p.hp=20;W.buddy.job=1e9;W.s.regen=0;run(300,()=>{W.p.x=W.p.y=0});ok(W.p.hp>20,'Family Tree')}
 st('viking','thachsanh');{W.buddy.x=60;W.buddy.y=0;const a=dmgOf({id:'riu',lv:1});W.buddy.x=300;const c=dmgOf({id:'riu',lv:1});ok(a>c,'Axes to Grind')}
 {newRun('samurai','drum');const a=stats(G.run).crit;G.run.buddy={id:'caoboi'};ok(Math.abs(stats(G.run).crit-a-.15)<1e-9,'Crit Happens');newRun('robin','drum');const c=stats(G.run).cash;G.run.buddy={id:'midas'};ok(Math.abs(stats(G.run).cash-c-.2)<1e-9,'Gold Diggers')}
 st('dracula','xacuop');{W.p.hp=20;W.s.leech=0;W.k={...W.k,thirst:0};const h=W.p.hp;for(let i=0;i<15;i++)buddyKill();ok(W.p.hp>h,'Undead Heat')}
 st('lucha','thumb');{const e=foe(W.buddy.x+80,1e5,'cuongthi',W.buddy.y);hurtBuddy(Object.assign(W.buddy,{inv:0}),1e4);W.juice=99;castUlt();ok(!W.buddy.down&&e.hp<1e5&&e.ice>0,'Tag Team')}
 st('sisy','gorgon');{const e=foe(200,1e5);run(260,()=>{W.p.x=W.p.y=0});ok(e.stone||e.hp<1e5&&W.buddy.duo>0,'Rock Stars')}
 st('piper','seoul');{const e=foe(100,1e5);e.ice=1e9;W.rats=[];W.buddy.guns=[];W.buddy.guns.push({id:'bumer',lv:1,i:0,t:1e9,a:0,swing:0,away:0});run(260,()=>{W.rats=[];W.p.x=W.p.y=0});ok(e.hp<1e5,'Band Together')}
 st('zade','baba');{const e=foe(150,1e5);e.ice=1e9;run(300);ok(e.psn>0||W.zones.some(z=>z.psn),'Spelling Bee')}
 st('pino','anansi');{W.buddy.x=200;W.buddy.y=0;const e=foe(100,1e5);e.ice=1e9;W.buddy.guns[0].t=1e9;run(6,()=>{W.p.x=W.p.y=0;W.buddy.x=200;W.buddy.y=0;W.buddy.duo=0;W.buddy.guns[0].t=1e9});ok(e.hp<1e5&&e.slow>0,'Web of Lies')}
 st('curu','rip');{const e=foe(W.buddy.x+90,1e5,'cuongthi',W.buddy.y);W.buddy.duo=0;run(1);ok(e.slow>0,'Time Share')}
 st('charm','ngokhong');{const g=W.buddy.guns[0];foe(100,1e9);g.t=1;run(1);ok(Math.abs(1-g.t-1.5/60)<1e-6,'Signs of Trouble '+g.t)}
 // samurai đứng yên: bạn không được xài mất cú chém dồn lực
 st('samurai','caoboi');{const e=foe(300,1e9);W.p.still=99;W.p.iai=0;W.buddy.x=120;W.buddy.y=0;W.buddy.guns[0].t=0;stepGun(W.buddy.guns[0],.01,W.buddy,1);ok(W.p.iai===0&&W.p.still===99,'ban xai mat cu chem')}
 // hạ trùm cùng bạn, vũ khí lớn theo wave
 META.st.plus=0;st('giong','son',LAST);{const q=foe(200,9,'holy');killFoe(q);ok(META.st.plus===1,'Plus One')}ok([0,3,6,9,20].map(w=>buddyGun({buddy:{id:'son'},wave:w})[0].lv).join()==='1,2,3,4,4','cap vu khi');
 // lưu giữa trận, và ván lưu hỏng
 st('giong','son');{W.buddy.x=77;hurtBuddy(Object.assign(W.buddy,{inv:0}),9);const f=freezeFight(),q=goodRun({...G.run,fight:f});ok(q?.fight?.buddy?.id==='son','luu');G.run=q;const h=f.buddy.hp;startFight();thawFight(f);ok(W.buddy.x===77&&W.buddy.hp===h,'dung lai');run(5);for(const [n,v] of [['la',{id:'zzz'}],['chinh minh',{id:'giong'}]]){const z=goodRun({...G.run,fight:f,buddy:v});ok(z&&!z.buddy&&!z.fight?.buddy,'ban '+n)}const z=goodRun({...G.run,fight:{...f,buddy:{...f.buddy,x:null,guns:[{id:'x'}]}}});ok(z&&z.buddy&&!z.fight.buddy,'trang thai hong');ok(!goodMeet({id:'plus',q:0,ord:[1,2,3],L:['x']}),'danh sach hong')}
 G.phase='menu';return bad});
for(const x of L)console.log('SAI',x);
// chơi thật bằng nút bấm: thuê, vào shop thấy ô nhỏ, xem chi tiết, thoát ra vào lại vẫn còn
await p.evaluate(()=>{G.manual=false;G.mute=true;for(const a of ACH)META.seen[a.id]=1;newRun('anansi','drum');const r=G.run;r.wave=1;r.meets={};r.omens={};r.cash=90;rollOffers(r);r.pick=0;moveOn()});await p.waitForTimeout(150);
await p.reload();await p.waitForTimeout(400);await p.click('.cont');await p.waitForTimeout(150);if(await p.evaluate(()=>document.querySelectorAll('[data-meet]').length)!==3)console.log('SAI luu man thue');
await p.click('[data-meet="0"]');await p.click('[data-act=on]');await p.waitForTimeout(150);if(!await p.$('#shop .it.pal'))console.log('SAI o ban dong hanh o shop');await p.click('#shop .it.pal');if(!(await p.textContent('#info')).includes('Web of Lies'))console.log('SAI chi tiet');await p.click('#info [data-act=close]');
await p.click('[data-k=go]');await p.waitForTimeout(900);await p.click('#pauseBtn');await p.waitForTimeout(150);if(!await p.$('#pause .it.pal'))console.log('SAI o ban dong hanh luc dung');await p.click('#pause [data-act=home]');await p.waitForTimeout(150);await p.click('.cont');await p.waitForTimeout(500);if(!await p.evaluate(()=>G.phase==='fight'&&W.buddy?.id==='pino'))console.log('SAI vao lai mat ban');
console.log(errs.length?errs:'ok');await b.close()})()
