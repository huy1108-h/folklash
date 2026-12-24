// Encore: trùm giả thua ở 25% máu rồi diễn màn cuối; khi nào có, khi nào không, đứng đâu đau, lưu giữa màn, ván lưu hỏng
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];const p=await b.newPage({viewport:{width:844,height:390}});p.on('pageerror',e=>errs.push(e.stack.slice(0,300)));await p.goto(process.env.GAME_URL);await p.waitForTimeout(400);
const L=await p.evaluate(()=>{G.manual=true;G.mute=true;META.st.waves=99;const bad=[],ok=(c,m)=>{if(!c)bad.push(m)};let hurt=0;const hm=hurtMe;hurtMe=(d,by)=>{hurt++;hm(d,by)};
 const st=(map,dg=4,f)=>{newRun('viking',map,dg);const r=G.run;r.omens={};r.meets={};r.wave=8;f?.(r);rollOffers(r);syncHp(r);startFight();W.guns=[];W.jarT=99;W.wantN=W.shrineN=9;W.pet=null;W.p.inv=1e9;W.s.crit=0;run(30)};
 const run=(n,f)=>{for(let i=0;i<n&&G.phase==='fight';i++){f?.(i);W.p.hp=W.s.hp;step(1/60)}},boss=()=>W.foes.filter(e=>e.f.boss&&!e.dead),fall=()=>hurtFoe(boss()[0],1e9);
 const maps=Object.keys(MAPS);
 for(const m of maps){st(m);const k=MAPS[m].boss,e=boss()[0];ok(e&&e.id===k&&FINALES[k],'thieu man '+k);shoot(e,0,100,'p_orb',5);danger(0,0,50,9,5);e.burn=5;e.burnD=9;hurtFoe(e,1e9);const q=W.fin;
  ok(q&&q.k===k&&!e.dead&&Math.abs(e.hp-e.hp0/4)<1,'khong dien '+k);ok(!W.bad.length&&!W.haz.length&&!e.burn,'chua don san '+k);const h=e.hp;hurtFoe(e,500);draw();ok(e.hp===h,'dang cui chao ma mat mau '+k);
  run(100);draw();ok(q.bow>0&&hyp(e.x,e.y)<R,'cui chao sai '+k);run(90);ok(q.bow===0&&q.t>0,'khong mo man '+k);hurtFoe(e,1000);ok(Math.abs(h-e.hp-1000*q.res*(k==='kosch'&&eggUp()?.25:1))<60,'giam don sai '+k+' '+(h-e.hp));
  const back=JSON.parse(JSON.stringify(q));ok(JSON.stringify(back)===JSON.stringify(q),'fin khong luu duoc '+k);
  G.manual=false;keepFight();const r=goodRun(RUN.run);ok(r?.fight?.fin?.k===k,'luu mat man '+k);enterRun(r);G.manual=true;W.p.inv=0;W.guns=[];ok(W.fin?.k===k&&boss().length,'vao lai mat man '+k);hurt=0;
  run(900,i=>{input.x=Math.cos(i/40);input.y=Math.sin(i/55);if(i%150===0)draw()});ok(W.fin&&hurt>0,'dien 15 giay khong dau ai '+k);ok([W.p.x,W.p.y,...W.foes.flatMap(e=>[e.x,e.y,e.hp]),...Object.values(W.fin).filter(v=>typeof v==='number')].every(Number.isFinite),'hong so '+k);
  input.x=input.y=0;W.p.inv=1e9;const n=META.st.encore||0,c=G.run.coins;if(!W.fin)continue;boss()[0].hp=1;W.fin.res=1;for(let i=0;i<20&&boss().length;i++)fall();ok(W.won&&!W.fin&&META.st.encore===n+1&&META.st.enc[k]&&G.run.coins>=c+15,'ha xong khong ghi '+k);draw();run(150);}
 ok(cnt(META.st.enc)===13,'so trum da dien '+cnt(META.st.enc));
 st('drum',3);fall();ok(W.won&&!W.fin,'Danger 3 cung dien');
 st('drum',5);ok(boss().length===2,'Danger 5 khong du hai trum');fall();ok(!W.fin&&boss().length===1,'dien khi con trum kia');W.p.inv=1e9;run(60);fall();ok(W.fin&&boss().length===1,'trum cuoi khong dien');
 newRush('viking');G.run.danger=4;ok(!finOn(G.run),'Boss Rush cung dien');
 // từng màn: chỗ an toàn thì không đau, chỗ nguy thì đau
 const open=(m,f)=>{st(m);fall();run(200);f?.(W.fin,W.foes.find(e=>e.f.boss),W.p);return W.fin},hit=(x,y)=>{const q=W.fin,F=FINALES[q.k];return !!(F.zone?.(q,x,y)||(F.hot?.(q)||[]).some(([a,b,r])=>hyp(x-a,y+4-b)<r+11))};
 {const q=open('sands');for(let i=0;i<300&&q.st!==1;i++)run(1);ok(q.st===1&&!hit(W.p.x,W.p.y),'phan xu khong bao truoc');const s=W.p.x*Math.cos(q.a)+W.p.y*Math.sin(q.a);ok(s-q.o<195,'cho an toan xa qua');for(let i=0;i<300&&q.st!==2;i++)run(1);const c=Math.cos(q.a),n=Math.sin(q.a);ok(hit(c*(q.o+40),n*(q.o+40))&&!hit(c*(q.o-40),n*(q.o-40)),'can sai ben')}
 {const q=open('market');for(let i=0;i<300&&q.st!==1;i++)run(1);const v=W.p.y*Math.cos(q.a)-W.p.x*Math.sin(q.a);ok(Math.abs(v-q.o)<560,'dai an toan xa qua');for(let i=0;i<300&&q.st!==2;i++)run(1);const x=-Math.sin(q.a)*q.o,y=Math.cos(q.a)*q.o;ok(!hit(x,y)&&hit(x-Math.sin(q.a)*130,y+Math.cos(q.a)*130),'ham rang sai cho')}
 {const q=open('sky');run(260);ok(q.r<170&&!hit(q.x,q.y)&&hit(q.x+(q.x>0?-300:300),q.y),'mat bao sai')}
 {const q=open('crater');run(900);ok(q.r===375&&hit(500,0)&&hyp(...['x','y'].map(k=>boss()[0][k]))<=375,'dung nham sai')}
 {const q=open('lagoon');W.p.x=400;W.p.y=0;run(200);ok(hyp(W.p.x,W.p.y)<330,'khong hut vao giua '+hyp(W.p.x,W.p.y));ok(Object.values(ILLS).some(q=>q.on(W.p)),'khong hien icon bi hut')}
 {open('fjord');ok(Object.values(ILLS).some(q=>q.on(W.p)&&q.ic==='j_ice'),'khong hien icon truot')}
 {const q=open('woods'),e=boss()[0];for(let i=0;i<900&&q.st!==3;i++)run(1);ok(q.st===3&&q.L.length===3,'khong toi luot chon trung');e.hp=e.hp0*.2;const h=e.hp,o=q.L[q.ok];W.p.x=o.x;W.p.y=o.y;W.haz=[];run(2);ok(e.dazed>2&&e.hp<h&&!W.haz.some(z=>z.by==='kosch'),'giam dung trung ma khong choang '+[e.dazed,h-e.hp,W.haz.map(z=>z.by+z.t.toFixed(2)),q.st,q.k]);for(let i=0;i<900&&q.st!==3;i++)run(1);const w=q.L[(q.ok+1)%3];W.p.x=w.x;W.p.y=w.y;W.haz=[];run(2);ok(W.haz.length>=1,'giam sai trung ma khong no')}
 {const q=open('drum');run(5);const f=W.foes.filter(e=>e.id==='fox0');ok(f.length===2,'khong du hai bong');W.haz=[];f.forEach(e=>hurtFoe(e,1e9));ok(W.haz.length>=2&&boss().length===1,'bong khong no');run(120);ok(!W.foes.some(e=>e.id==='fox0'),'bong hien lai lien')}
 // ván lưu có màn diễn hỏng thì bỏ, không làm hỏng trận
 open('court');G.manual=false;keepFight();G.manual=true;for(const f of [{k:'zzz',t:1,d:1,res:1},{k:'queen',t:'a',d:1,res:1},{k:'queen',t:1,d:1,res:0},{k:'teu',t:1,d:1,res:1}]){const r=JSON.parse(JSON.stringify(RUN.run));r.fight.fin=f;const g=goodRun(r);ok(g&&!(g.fight?.fin),'giu man hong '+JSON.stringify(f))}
 show('hud');hudBoss();ok(html(bossBars()).includes(' enc'),'thanh mau khong doi mau');return bad;
 function bossBars(){return document.querySelectorAll('.bb')}function html(L){return [...L].map(e=>e.outerHTML).join('')}});
console.log(L.length?'SAI':'ok',L);console.log(errs);await b.close()})()
