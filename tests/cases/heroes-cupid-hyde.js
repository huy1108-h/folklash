// Stupid Cupid và Hyde and Seek: ghép đôi, chia đau, vỡ tim, đổi vai, chia vũ khí hai bên, tài năng, tuyệt chiêu, lưu giữa trận, tuyệt chiêu đôi
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];const p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',e=>errs.push(e.stack.slice(0,300)));await p.goto(process.env.GAME_URL);await p.waitForTimeout(400);
const L=await p.evaluate(()=>{G.manual=true;G.mute=true;const bad=[],ok=(c,m)=>{if(!c)bad.push(m)};
 const st=(c,tal=[],guns=[],wave=2)=>{newRun(c,'drum');const r=G.run;r.omens={};r.meets={};r.wave=wave;r.relics=[];r.talents=tal;if(guns.length)r.weapons=guns;rollOffers(r);syncHp(r);startFight();W.foes=[];W.marks=[];W.t=60;W.spawnT=1e9;W.jarT=99;W.wantN=W.shrineN=9;W.s.crit=0;W.p.inv=1e9;if(!guns.length)W.guns=[]},foe=(x,y=0,hp=1e5,id='cuongthi')=>{spawnFoe(id,x,y);const e=W.foes.at(-1);e.hp=e.hp0=hp;return e},run=(n,f)=>{for(let i=0;i<n;i++){f?.(i);step(1/60)}};
 ok(Object.keys(CHARS)[28]==='cupid'&&Object.keys(CHARS)[29]==='hyde','dung cho cu');
 // Cupid: ghép hai con, hai con chạy lại nhau và không đuổi người chơi
 st('cupid');{const a=foe(200,-120),c=foe(200,120);run(50);ok(a.hb&&a.hb===c.hb&&META.st.couples>0,'khong ghep doi');const l=hyp(a.x-c.x,a.y-c.y);run(30);ok(hyp(a.x-c.x,a.y-c.y)<l-40,'khong chay lai nhau');ok(W.perkT>0,'hoi chieu')}
 // đánh một con, con kia chịu một nửa; dây không tự dội lại
 st('cupid');{const a=foe(200,-120),c=foe(200,120);hbTie([a,c],0);hurtFoe(a,100,0,0);ok(a.hp===1e5-100&&Math.abs(c.hp-(1e5-50))<1,'chia dau '+[a.hp,c.hp]);const d=foe(-200);ok(d.hp===1e5,'con ngoai')}
 // một con gục thì con kia mất 40% máu và được tự do; Heartbreaker nổ; Plenty of Fish yêu lại ngay
 st('cupid');{const a=foe(200,-120,1000),c=foe(200,120,1000);hbTie([a,c],1);killFoe(a,1,0);ok(c.hp<=600&&c.hp>520&&!c.hb,'vo tim '+c.hp);ok(META.st.broke>0,'dem vo tim')}
 st('cupid',[1]);{const a=foe(200,-120,1000),c=foe(200,120,1000),d=foe(250,120);hbTie([a,c],1);killFoe(a,1,0);ok(d.hp<1e5,'Heartbreaker')}
 st('cupid',[3]);{const a=foe(200,-120,1000),c=foe(200,120,1000),d=foe(250,120);W.perkT=9;hbTie([a,c],1);killFoe(a,1,0);ok(c.hb&&c.hb===d.hb,'Plenty of Fish')}
 st('cupid',[2]);{const a=foe(200,-120),c=foe(200,120);hbTie([a,c],0);hurtFoe(a,100,0,0);ok(Math.abs(1e5-c.hp-85)<1.5,'Till Death '+(1e5-c.hp))}
 st('cupid',[0]);{const T=[foe(200,-120),foe(200,120),foe(260,0)];run(50);ok(T.every(e=>e.hb===T[0].hb&&e.hb),'Love Triangle')}
 // trùm dính tim nhưng vẫn đánh; một con lẻ thì không bắn phí
 st('cupid');{const a=foe(240,0,1e5,'holy'),c=foe(200,120);run(50);ok(a.hb&&a.hb===c.hb&&!(a.hbT>0)&&c.hbT>0,'trum biet yeu')}
 st('cupid');{const a=foe(200);run(60);ok(!a.hb&&W.perkT<.3,'mot con thi doi')}
 // tuyệt chiêu: đổi đôi liên tục, ai cũng đau
 st('cupid');{const T=Array.from({length:7},(_,i)=>foe(Math.cos(i)*180,Math.sin(i)*150));W.juice=99;ok(castUlt(),'tung cupid');run(20);const id=T.map(e=>e.hb).join();ok(T.every(e=>e.hp<1e5)&&T.filter(e=>e.hb).length===6,'Bell of the Ball '+id);run(60);ok(T.map(e=>e.hb).join()!==id,'khong doi doi');run(240);ok(!W.ult,'het chieu')}
 // lưu giữa trận
 st('cupid');{const a=foe(200,-120),c=foe(200,120);hbTie([a,c],1);const f=freezeFight();G.run=goodRun({...G.run,fight:f});startFight();thawFight(f);const q=W.foes.filter(e=>e.hb);ok(q.length===2&&q[0].hb===q[1].hb&&W.hearts.n>=1,'luu doi');W.hearts={n:'x'};const g=freezeFight();startFight();thawFight(g);ok(goodHearts(W.hearts),'hong thi dung lai');run(30)}
 // Hyde: chia hai bên ba món một, đổi vai sau bảy giây, đúng lúc đổi thì cả sáu cùng đánh
 const six=()=>[{id:'katana',lv:2},{id:'katana',lv:2},{id:'katana',lv:2},{id:'riu',lv:2},{id:'riu',lv:2},{id:'riu',lv:2}];
 st('hyde',[],six());{ok(G.run.weapons.map(w=>w.hy).join()==='0,1,0,1,0,1','chia doi '+G.run.weapons.map(w=>w.hy));ok(hydSlots(G.run).join()==='0,2,4,1,3,5','o '+hydSlots(G.run));run(2);const on=()=>W.guns.filter(g=>!hydRest(g)).length;ok(W.hyd.f===0&&on()===3,'Jekyll ba mon');const m=hydMul(W.guns[0]);ok(Math.abs(m-1.85)<.01,'gop suc '+m);const v=hydPace();run(60*7);ok(W.hyd.f===1&&on()===6&&hydPace()>v&&hydTake()<1,'doi vai');run(80);ok(on()===3&&W.guns.filter(g=>!hydRest(g)).every(g=>g.hy===1),'Hyde ba mon')}
 // về lại Jekyll: quái đuổi theo áo choàng; Doctor’s Orders hồi máu; Bad Influence làm choáng
 st('hyde',[1]);{const e=foe(150);run(1);W.hyd.f=1;W.hyd.t=.01;W.p.hp=10;run(1);ok(W.hyd.f===0&&W.hyd.dec>1&&W.p.hp===13,'ao choang '+[W.hyd.f,W.hyd.dec,W.p.hp]);W.p.x=-300;const x=e.x;run(30);ok(e.x>-20&&e.x<x&&coated(e),'duoi theo ao');run(90);ok(!coated(e),'het lua')}
 st('hyde',[2]);{const e=foe(150);run(1);W.hyd.t=.01;run(1);ok(W.hyd.f===1&&e.ice>0&&hydMul({hy:1})>=1,'Bad Influence')}
 st('hyde',[0],six());ok(Math.abs(W.k.mid-2.2)<.01,'Past Midnight');st('hyde',[3],six());run(2);ok(W.guns.filter(g=>!hydRest(g)).length===4,'Beside Himself');
 // một món: mặt kia mượn; đưa qua lại; bên kia đầy thì đổi chỗ
 st('hyde',[],[{id:'katana',lv:1}]);{run(2);W.hyd.f=1;W.hyd.mid=0;ok(!hydRest(W.guns[0])&&hydMul(W.guns[0])===1.2,'muon do')}
 {newRun('hyde','drum');const r=G.run;r.weapons=six();hydSort(r);hydMove(0);ok(r.weapons[0].hy===1&&r.weapons.filter(w=>w.hy===1).length===3,'doi cho');r.weapons=[{id:'katana',lv:1,hy:0}];hydMove(0);ok(r.weapons[0].hy===1,'dua qua');ok(goodRun({...r,weapons:[{id:'katana',lv:1,hy:9}]})?.weapons[0].hy===0,'hy bay');ok(goodRun({...r,char:'viking',weapons:[{id:'katana',lv:1,hy:1}]})?.weapons[0].hy===undefined,'tuong khac');ok(gunCopy({id:'katana',lv:1,hy:1}).hy===undefined,'ban sao')}
 // tuyệt chiêu, lưu giữa lúc là Hyde
 st('hyde',[],six());{const e=foe(200),c=foe(-160,60);W.juice=99;ok(castUlt(),'tung hyde');run(60);ok(e.hp<1e5&&c.hp<1e5&&hydAll()&&lookOf(G.run)==='hyde','Two’s a Crowd');run(400);ok(!W.ult,'het chieu 2')}
 st('hyde',[],six());{W.hyd=hydNew();W.hyd.f=1;W.hyd.t=3;ok(lookOf(G.run)==='hyde#h','hinh Hyde');const f=freezeFight();G.run=goodRun({...G.run,fight:f});startFight();thawFight(f);ok(W.hyd.f===1&&W.hyd.t===3&&W.guns.every(g=>g.hy===0||g.hy===1),'luu hyde');W.hyd={f:7};const g=freezeFight();startFight();thawFight(g);ok(goodHyd(W.hyd),'hong');run(30)}
 // bạn thân: húc đầu nhau, Heartbreak Hotel
 newRun('hyde','drum');G.run.buddy={id:'cupid'};G.run.wave=2;G.run.omens={};startFight();W.foes=[];W.marks=[];W.spawnT=1e9;W.guns=[];W.p.inv=1e9;{const a=foe(90,-60),c=foe(90,60);W.buddy=null;stepBuddy(1/60);W.buddy.guns[0].t=1e9;W.buddy.duo=0;stepBuddy(1/60);ok(a.hp<1e5&&c.hp<1e5&&hyp(a.x-c.x,a.y-c.y)<90,'Love-Hate');const d=foe(300,200);d.hp=d.hp0=1e5;W.buddy.guns[0].t=1e9;W.buddy.show={k:'love',t:3.3,n:0,tick:.3,x:0,y:0};DUETS.love.on(W.buddy.show,W.buddy);run(150,i=>{if(i%30===0)draw()});ok(d.hp<1e5-80,'Heartbreak Hotel '+d.hp)}
 for(const c of['cupid','hyde'])for(let i=0;i<3;i++){st(c,[i],six());for(let j=0;j<8;j++)foe(Math.cos(j)*170,Math.sin(j)*150,300);run(60);draw();W.juice=99;castUlt();run(30);draw()}G.phase='menu';return bad});
for(const x of L)console.log('SAI',x);
// bấm thật: nút đưa qua mặt kia trong bảng vũ khí
await p.evaluate(()=>{G.manual=false;G.mute=true;for(const a of ACH)META.seen[a.id]=9;newRun('hyde','drum');const r=G.run;r.wave=2;r.meets={};r.omens={};r.weapons=[{id:'katana',lv:1},{id:'riu',lv:1}];rollOffers(r);openShop();openInfo('g:0')});await p.waitForTimeout(150);
if(await p.locator('.slots.hyd .hyf').count()!==2||await p.locator('.slot.hy0').count()!==3)console.log('SAI hai hang o');await p.click('[data-hyde="0"]');await p.waitForTimeout(100);if(!await p.evaluate(()=>G.run.weapons[0].hy===1&&document.querySelector('[data-hyde]').textContent.includes('Jekyll')))console.log('SAI nut dua qua');
console.log(errs.length?errs:'ok');await b.close()})()
