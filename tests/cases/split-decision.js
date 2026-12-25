// Split Decision: vũ khí cấp 4 chọn 1 trong 2 kiểu; đủ hình, chữ ngắn; kiểu nào cũng đánh khác hẳn; lưu ván; giao diện
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];const p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',e=>errs.push(e.stack.slice(0,300)));await p.goto(process.env.GAME_URL);await p.waitForTimeout(400);
const L=await p.evaluate(()=>{G.manual=true;G.mute=true;META.st.waves=99;const bad=[],ok=(c,m)=>{if(!c)bad.push(m)};
 const st=(id,sp,ch='gorgon')=>{newRun(ch,'drum');const r=G.run;r.omens={};r.meets={};r.wave=2;r.weapons=[{id,lv:4,...(sp?{sp}:{})}];rollOffers(r);syncHp(r);startFight();W.foes=[];W.marks=[];W.t=60;W.spawnT=1e9;W.jarT=99;W.wantN=W.shrineN=9;W.s.crit=0;W.p.inv=1e9;W.guns[0].t=0},foe=(x,y=0,hp=1e6,id='cuongthi')=>{spawnFoe(id,x,y);const e=W.foes.at(-1);e.hp=e.hp0=hp;e.sp=0;return e},run=(n,f)=>{for(let i=0;i<n;i++){f?.(i);step(1/60)}},lost=e=>e.hp0-e.hp;
 // dữ liệu
 const names=new Set(Object.values(WEAPONS).map(w=>w.name));ok(Object.keys(SPLIT).length===28,'khong du 28');
 for(const k in SPLIT){ok(WEAPONS[k]&&!WEAPONS[k].fuse&&SPLIT[k].length===2,'du lieu '+k);for(const q of SPLIT[k]){ok(q.name&&!names.has(q.name),'trung ten '+q.name);names.add(q.name);ok(q.s.length<=62&&!/[^\x20-\x7e]/.test(q.s),'chu dai '+q.name+q.s.length);for(let u=0;u<1;u+=.05)for(const o of q.demo(u))ok('o.~-=|'.includes(o[0])||ART[o[0]]||isBeast(o[0]),'hinh dien '+o[0]);ok(q.demo(.4).length+q.demo(.6).length>0,'dien trong '+q.name)}}
 for(const k of ['mang','dungball','crumb','nota','i_split'])ok(ART[k],'thieu hinh '+k);
 // kiểu nào cũng trúng quái, có sticker vẫn chạy, không hỏng số
 for(const k in SPLIT)for(const n of [1,2]){st(k,n);W.guns[0].st='hot';const q=[[95,0],[-95,10],[0,100],[130,30]].map(a=>foe(...a));run(300,()=>q.forEach(e=>{e.kx=e.ky=0}));draw();ok(q.some(e=>lost(e)>0),'khong trung ai '+k+n);ok(W.foes.every(e=>Number.isFinite(e.hp)&&Number.isFinite(e.x)),'hong so '+k+n);W.foes=[];run(420);ok(!W.shots.some(s=>!['dungball','slice'].includes(s.id)),'dan khong tan '+k+n+W.shots.map(s=>s.id))}
 // cơ chế riêng
 const fly=(k,n,id,f)=>{st(k,n);foe(150);let m=0;run(90,()=>{m=Math.max(m,f?f():W.shots.filter(s=>s.id===id).length)});return m};
 ok(fly('nonla',1,'nonla')>=4,'Brim Reaper khong tach '+fly('nonla',1,'nonla'));ok(fly('riu',1,'riu')===8,'Splitting Headache');ok(fly('phitieu',1,'phitieu')>=8,'All Star');ok(fly('dan',2,'nota')===6,'Noteworthy');ok(fly('tre',1,'mang')===22,'Shoot First');
 ok(fly('riu',2,'riu',()=>W.shots.find(s=>s.id==='riu')?.size||0)>85,'Axe-ponential khong to');
 {st('nonla',2);foe(200);run(60);ok(W.shots.length===3,'Hard Hat '+W.shots.length);let hit=0;for(let i=0;i<40;i++)W.bad.push({by:'duyeu',x:Math.cos(i)*260,y:Math.sin(i)*260,vx:-Math.cos(i)*90,vy:-Math.sin(i)*90,id:'loi',dmg:5,r:11,t:9});run(170);ok(W.bad.length<34,'non khong do dan '+W.bad.length);W.p.x=100;run(5);ok(W.shots.every(s=>hyp(s.x-W.p.x,s.y-W.p.y)<150),'non khong theo');ok(W.shots.length===3,'non chong len nhau')}
 {st('gay',1);const e=foe(300),q=foe(60);run(2);ok(lost(e)>0,'Stretch Goals ngan '+[lost(e),lost(q),WEAPONS.gay.range]);st('gay',2);const z=foe(70);run(40);ok(lost(z)>0&&(z.stun>0||z.daze>0||z.slow>0||z.dz>0||JSON.stringify(z).includes('"stun')),'Grand Slam '+JSON.stringify({s:z.stun,d:z.daze}))}
 {st('banhmi',2);const e=foe(80);run(30);ok(W.baits?.length===1,'khong co moi');e.x=W.baits[0].x+150;e.y=W.baits[0].y;ok(prey(e)===W.baits[0],'khong dinh moi');run(200);ok(!W.baits.length||W.baits[0].t>0,'moi khong het')}
 {st('bohung',1);const e=foe(120);run(20);const s=W.shots.find(s=>s.id==='dungball'),z=42;run(80);ok(s&&s.size>z,'phan khong to '+[z,s?.size]);run(300);ok(W.shots.filter(s=>s.id==='dungball').length<=2,'nhieu phan')}
 {st('phitieu',2);const e=foe(120);let m=0,h=0;run(400,()=>{m=Math.max(m,e.pins||0);if(m===3&&!e.pins)h=1});ok(m===3&&h,'Stick Around '+m)}
 {st('sung',2);const e=foe(120);run(1);W.guns[0].t=9;run(40);const d1=lost(e);st('sung',2);const f=foe(330);run(1);W.guns[0].t=9;run(40);ok(lost(f)>d1*1.12,'Far-Fetched '+[d1,lost(f)])}
 {st('katana',2,'samurai');W.p.hp=20;const h0=W.p.hp;for(let i=0;i<120;i++)foe(Math.cos(i)*80,Math.sin(i)*80,1);run(30);ok(W.p.hp>h0,'Slice of Life khong hoi mau')}
 // đợt 113
 const ring4=(r,hp=1e6)=>[0,1,2,3].map(i=>foe(Math.cos(i*TAU/4+.4)*r,Math.sin(i*TAU/4+.4)*r,hp)),all=L=>L.every(e=>lost(e)>0);
 {st('bua',2);const q=[foe(80),foe(150,60),foe(210,-40)];run(40,()=>q.forEach(e=>{e.kx=e.ky=0}));ok(all(q),'Current Affairs khong noi day')}
 {st('den',2);const q=[foe(90,0),foe(230,0),foe(230,90)];run(150);ok(all(q),'Firewall khong quet het')}
 {st('chakram',1);const L=[];for(let i=0;i<6;i++)L.push(foe(90+i*14,0,5));run(3);let m=0;run(120,()=>{m=Math.max(m,W.shots.find(s=>s.id==='chakram')?.size||0)});ok(m>80,'Buzz Kill khong to '+m)}
 {st('chakram',2);const q=ring4(150);run(120);ok(all(q),'Full Circle')}
 {st('durian',1);const e=foe(120);let mui=0,doc=0;run(260,()=>{mui+=W.zones.some(z=>z.stink);doc=Math.max(doc,e.psn||0)});ok(mui&&doc>0,'khong co mui '+[mui,doc]);run(900);ok(W.zones.filter(z=>z.stink).length<=3,'nhieu mui qua')}
 {st('durian',2);foe(80);foe(170,30);foe(170,-30);let m=0;run(70,()=>{m=Math.max(m,W.shots.filter(s=>s.id==='durian'&&!s.dead).length)});ok(m>=3,'Durian Durian khong tach '+m)}
 {st('dep',2);const e=foe(110);run(3);W.guns[0].t=99;run(80);ok(lost(e)>0&&W.shots.filter(s=>s.id==='dep').length===0,'Sole Mates')}
 {st('guong',1);const q=ring4(180);run(4);W.guns[0].t=99;run(60);ok(all(q)&&q.every(e=>Math.abs(lost(e)-lost(q[0]))<lost(q[0])*.6),'den bien khong quet du vong '+q.map(lost))}
 {st('guong',2);const q=[foe(100),foe(200,80),foe(290,-30),foe(360,80)];run(60);ok(all(q),'On Reflection khong doi')}
 {st('bumer',1);const q=[foe(180),foe(-180)];run(100);ok(all(q),'Figure of Hate')}
 {st('bumer',2);const q=[foe(180)];run(200);ok(lost(q[0])>0&&!W.shots.some(s=>s.size>66),'Return to Sender')}
 {st('lao',1);const q=[foe(160),foe(240,60),foe(240,-70)],d=()=>hyp(q[1].x-q[2].x,q[1].y-q[2].y),d0=d();run(60);ok(all(q)&&d()<d0*.6,'luoi khong gom '+[d0,d()])}
 {st('lao',2);const s=foe(120),b=foe(200,0,1e6,'golem');b.r=50;W.guns[0].t=0;run(40);ok(lost(b)>lost(s)*1.5,'Moby Thick '+[lost(s),lost(b)])}
 {st('bola',1);const q=[foe(100),foe(160,50),foe(160,-50)];run(30);W.guns[0].t=99;run(5);const a=lost(q[1]);ok(W.shots.some(s=>s.tie),'khong troi');draw();hurtFoe(q[0],1000);run(2);const got=lost(q[1])-a;ok(got>1&&got<=1000,'troi ma khong lan '+got);run(260);ok(!W.shots.length,'day khong tan')}
 {st('dieu',1);const q=[foe(100),foe(-120),foe(0,140)];run(130);ok(all(q),'Kite Club bo sot '+q.map(lost))}
 {st('dieu',2);const e=foe(140);run(3);W.guns[0].t=99;run(30);const a=lost(e);run(60);ok(a===0&&lost(e)>0,'Key Moment danh som')}
 {st('pizza',1);const e=foe(120);e.sp=.01;run(80,()=>{e.kx=e.ky=0});ok(W.shots.some(s=>s.id==='cheese')&&e.slow>0,'khong dinh pho mai');run(900);ok(W.shots.filter(s=>s.id==='cheese').length<=4,'nhieu pho mai qua')}
 {st('pizza',2);foe(120);run(30);W.guns[0].t=99;run(40);const n=W.shots.filter(s=>s.id==='slice').length;ok(n>=5,'khong rai mieng '+n);W.foes=[];const s=W.shots.find(s=>s.id==='slice'),e=foe(s.x,s.y);run(3);ok(lost(e)>0&&W.shots.filter(s=>s.id==='slice').length<n,'giam vao khong dau')}
 {st('globe',1);const e=foe(120,0,1);foe(130,60);run(3);W.guns[0].t=99;let m=0;run(80,()=>{m=Math.max(m,W.shots.filter(s=>s.id==='shard').length)});ok(m===6,'khong vo bang '+m)}
 {st('globe',2);const e=foe(80);let ice=0;run(240,()=>{ice=Math.max(ice,e.ice)});ok(lost(e)>0&&ice>0&&W.shots.filter(s=>s.frost).length===1,'Cold Shoulder '+[lost(e),ice])}
 // cấp thấp hoặc chưa chọn thì đánh như cũ
 st('nonla',0);foe(150);run(5);ok(W.shots.length===2,'chua chon phai nhu cu');ok(!splitOf({id:'nonla',lv:3,sp:1})&&!splitOf({id:'kiem',lv:4,sp:1})&&reachOf({id:'gay',lv:4,sp:1})===2.5,'splitOf');
 // chọn, đổi trong cùng shop, khoá khi sang wave
 {newRun('tam','drum');const r=G.run;r.weapons=[{id:'nonla',lv:4}];r.wave=3;G.phase='shop';META.st.split={};pickSplit(0,1);ok(r.weapons[0].sp===1&&META.st.split.nonla1,'chon');pickSplit(0,2);ok(r.weapons[0].sp===2,'doi');r.wave=4;pickSplit(0,1);ok(r.weapons[0].sp===2,'qua wave van doi');ok(splitPairs(META.st)===1,'dem cap');G.phase='fight';r.weapons=[{id:'tre',lv:4}];pickSplit(0,1);ok(!r.weapons[0].sp,'dang danh van chon')}
 // ván lưu bị sửa bậy
 for(const [w,v] of [[{id:'nonla',lv:4,sp:2,spw:1},2],[{id:'nonla',lv:3,sp:2},undefined],[{id:'nonla',lv:4,sp:9},undefined],[{id:'nonla',lv:4,sp:'1'},undefined],[{id:'hatnarok' in WEAPONS?'hatnarok':'chakram',lv:4,sp:1},undefined]]){const r={weapons:[w]};goodSplits(r);ok(r.weapons[0].sp===v,'luu '+JSON.stringify(w))}
 // hợp thể thì mất kiểu đã chọn
 {newRun('tam','drum');const r=G.run;r.weapons=[{id:'nonla',lv:4,sp:1},{id:'riu',lv:4,sp:2}];const g=fuse(r.weapons[0]);ok(g&&!g.sp,'hop the con kieu cu')}
 return bad});
if(L.length)console.log('SAI',L);
// giao diện: ghép lên cấp 4 thì hiện hai thẻ, chạm là chọn, đổi được, lưu lại được
await p.evaluate(()=>{G.manual=false;newRun('tam','drum',0);const r=G.run;r.wave=2;r.cash=0;r.weapons=[{id:'nonla',lv:3},{id:'nonla',lv:3},{id:'gay',lv:4}];rollOffers(r);openShop()});await p.waitForTimeout(150);
if(await p.locator('#shop .upb svg, #shop .upb img, #shop .upb canvas').count()<1)console.log('SAI thieu dau nhac o vu khi chua chon');
await p.click('[data-info="g:0"]');if(!/Split Decision/.test(await p.textContent('#info')))console.log('SAI cap 3 khong nhac truoc');await p.click('[data-merge]');await p.waitForTimeout(250);
const fk=p.locator('#info .fk');if(await fk.count()!==2)console.log('SAI so the',await fk.count());for(let i=0;i<2;i++){const q=await fk.nth(i).boundingBox();if(!q||q.y+q.height>844||q.x<0||q.x+q.width>390||q.width<120)console.log('SAI the ngoai man hinh',q)}
const shot=()=>p.evaluate(()=>[...document.querySelectorAll('#info canvas[data-demo]')].map(c=>c.toDataURL()).join());const a=await shot();await p.waitForTimeout(300);if(a===await shot())console.log('SAI canh dien dung im');
await p.click('[data-split$=":2"]');await p.waitForTimeout(100);if(!await p.evaluate(()=>G.run.weapons.some(w=>w.id==='nonla'&&w.sp===2)&&document.querySelectorAll('#info .fk.on').length===1))console.log('SAI cham khong chon');await p.click('[data-split$=":1"]');await p.waitForTimeout(100);if(!await p.evaluate(()=>G.run.weapons.some(w=>w.sp===1)))console.log('SAI khong doi duoc');await p.click('#info [data-act=close]');
await p.evaluate(()=>{const i=G.run.weapons.findIndex(w=>w.sp);window.WI=i;G.run.cash=0;go();W.p.inv=99});await p.waitForTimeout(200);await p.click('#pauseBtn');await p.waitForTimeout(150);await p.click('#pause [data-info^="g:"]');await p.waitForTimeout(100);
await p.evaluate(()=>openInfo('g:'+WI));if(await fk.count()!==1||await p.locator('[data-split]').count())console.log('SAI dang danh van cho doi');await p.click('#info [data-act=close]');await p.click('#pause [data-act=home]');await p.waitForTimeout(150);await p.click('.cont');await p.waitForTimeout(400);if(!await p.evaluate(()=>G.phase==='fight'&&G.run.weapons.some(w=>w.sp===1)&&W.guns.some(g=>g.sp===1)))console.log('SAI vao lai mat kieu');
await p.evaluate(()=>{G.run=null;G.phase='menu';openMenu();openGym();pauseGame(true)});await p.waitForTimeout(150);if(!await p.locator('[data-gsplit]').count())await p.evaluate(()=>{const q=G.run;});console.log(errs.length?errs:'ok');await b.close()})()
