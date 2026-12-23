// Holiday Spirits: lịch tám dịp lễ, tám trò đều thắng được và thua được, lưu giữa trò, mũ, đặt tiệc, và không lẫn vào chế độ khác
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[],bad=[];
const open=async(day,w=1280,h=720,still)=>{const p=await b.newPage({viewport:{width:w,height:h},reducedMotion:still?'reduce':'no-preference'});p.setDefaultTimeout(20000);p.on('pageerror',e=>errs.push(e.stack.slice(0,300)));await p.route(/googleapis|gstatic/,r=>r.abort());if(day)await p.clock.setFixedTime(new Date(day+'T10:00:00'));await p.goto(process.env.GAME_URL);await p.waitForTimeout(400);return p};
const LIB=()=>{G.manual=true;G.mute=true;window.bad=[];window.ok=(c,m)=>{if(!c)bad.push(m)};
 window.party=(k,c='giong',wave=4)=>{newRun(c,'drum',0);const r=G.run;r.hol=k;r.wave=wave;rollOffers(r);r.omens=[];let n=0;do{go()}while(!W.hol&&n++<60);ok(W.hol,'khong co tro '+k);W.job=null;return W.hol};
 window.run1=(t,f)=>{for(let i=0;i<t*60&&G.phase==='fight';i++){W.p.hp=W.s.hp;W.p.inv=9;W.t=Math.max(W.t,20);if(f?.(i)===false)break;step(1/60)}};
 window.reload1=()=>{const r=goodRun(JSON.parse(JSON.stringify({...G.run,fight:freezeFight()})));if(!r||!r.fight)return 0;enterRun(r);return G.phase==='fight'};
 // đứng vào đúng chỗ trò đang chờ
 window.play1=()=>{const q=W.hol,p=W.p;if(!q.on||q.end)return;if(q.k==='tet'){p.x=q.x;p.y=q.y;return}if(q.k==='hallow'){const e=nearest(q.x,q.y,900);if(hyp(q.vx,q.vy)<200&&e){const d=hyp(e.x-q.x,e.y-q.y)||1;p.x=q.x-(e.x-q.x)/d*(q.r+10);p.y=q.y-(e.y-q.y)/d*(q.r+10)}return}const o=q.k==='moon'?q.L.find(o=>!o.got&&o.ic===q.ask):HOLS[q.k].aim(q);if(o){p.x=o.x;p.y=o.y}}};
const one=async(f,day,still)=>{const p=await open(day,1280,720,still);await p.evaluate(LIB);const q=await p.evaluate(f).catch(e=>['vo '+e.message.slice(0,300)]);bad.push(...q);await p.close()};
await Promise.all([
 one(()=>{ // lịch
  const t=(y,m,d,k)=>{const g=holToday(new Date(y,m-1,d,23,50));ok(g===k,`${y}-${m}-${d}: ${g} thay vi ${k}`)};
  t(2026,12,17,'');t(2026,12,18,'xmas');t(2026,12,27,'xmas');t(2026,12,28,'');t(2026,12,30,'nye');t(2027,1,1,'nye');t(2027,1,2,'nye');t(2027,1,3,'');
  t(2027,2,2,'');t(2027,2,3,'tet');t(2027,2,6,'tet');t(2027,2,12,'tet');t(2026,2,14,'val');t(2026,2,17,'tet');t(2027,2,13,'val');t(2027,3,30,'');t(2027,3,31,'fool');t(2027,4,2,'fool');t(2027,4,3,'');
  t(2026,9,25,'moon');t(2026,9,20,'');t(2027,9,15,'moon');t(2027,9,17,'');t(2027,10,23,'');t(2027,10,31,'hallow');t(2027,11,1,'dead');t(2027,11,3,'dead');t(2027,11,4,'');t(2045,2,5,'tet');
  for(let i=0;i<4000;i+=3){const d=new Date(2026,0,1+i),k=holToday(d);for(const q of HOL_DAYS){const s=holSpan(q,d);ok(s[1]>=dayOf(d)&&s[1]-s[0]<11*864e5&&s[0]-d<400*864e5,'lich '+q+' '+d.toDateString())}}
  ok(HOL_DAYS.length===Object.keys(HOLS).length&&HOL_DAYS.every(k=>HOLS[k]&&HATS[k]&&ART['h_'+k]&&SUIT_ART['h_'+k]&&ART[HOLS[k].fall]&&ART[HOLS[k].look]),'thieu hinh');ok(LAMP_PICS.every(k=>ART[k]),'den thieu hinh');return bad}),
 one(()=>{ // thắng cả tám, có thưởng, lưu giữa trò vẫn chơi tiếp được
  for(const k of HOL_DAYS){for(let load of [0,1]){let q=party(k);ok(W.shrineN>0,'con den tho '+k);q.at=1;W.t=60;run1(1.3);q=W.hol;ok(q.on,'chua mo '+k);if(load){run1(k==='xmas'?2.4:.8,play1);if(W.hol.end){load=2;continue}ok(reload1(),'khong nap lai '+k);if(!W.hol){ok(0,'mat tro '+k+JSON.stringify(q));continue}ok(W.hol?.k===k&&W.hol.on,'mat tro sau khi nap '+k)}const c=G.run.coins||0,had=holDone(k);let look=0,n=0;run1(HOLS[k].T,i=>{if(!W.foes.length&&k==='hallow')spawnFoe('cuongthi',0,-200);play1();draw();look=look||W.drops.some(d=>d.look===HOLS[k].look);return !W.hol.end});ok(W.hol.end&&holDone(k)===had+1,`khong thang ${k} ${load} ${JSON.stringify(W.hol).slice(0,200)}`);run1(.1);ok(look||W.drops.some(d=>d.look),'khong co thuong '+k);ok((G.run.coins||0)>c,'khong co xu '+k);ok(Number.isFinite(W.p.x+W.p.hp),'NaN '+k)}
   META.st.hol[k]=3;ok(hatOwned(k),'chua co mu '+k)}
  return bad}),
 one(()=>{ // không làm gì thì hết giờ, wave vẫn đi tiếp; tắt hiệu ứng vẫn vẽ được
  for(const k of HOL_DAYS){const q=party(k);q.at=.5;W.t=60;run1(HOLS[k].T+2,()=>{const o=W.hol.L||[W.hol];const a=Math.atan2(W.p.y,W.p.x)||0;W.p.x=0;W.p.y=0;for(const e of o)if(hyp(e.x,e.y)<110&&!e.got){W.p.x=-e.x*2;W.p.y=-e.y*2}if(W.time%.5<.02)draw()});ok(W.hol.end,'khong dung '+k);ok(!W.over&&G.phase==='fight','vo tran '+k)}ok(calm,'phai chay o che do it chuyen dong');
  // mê hoặc của Cupid ở tướng khác không phá số liệu của Swarmhotep hay Piper
  for(const c of ['giong','piper','charm']){party('val',c);W.perkT=.7;const e=W.foes[0]||(run1(3),W.foes[0]);const t=foesIn(2000).filter(canCharm)[0];if(t){charm(t,5);const p0=W.perkT;run1(4);ok(W.foes.every(f=>Number.isFinite(f.hp)),'mau NaN '+c);if(c==='giong')ok(W.perkT===undefined||W.perkT<=p0,'dong ho noi tai bi doi')}}
  return bad},0,1),
 one(()=>{ // chỗ không được có, và bản lưu hỏng
  for(const [w,yes] of [[0,0],[3,0],[6,0],[8,0],[4,1],[9,1]]){newRun('giong','drum',0);G.run.hol='xmas';G.run.wave=w;G.run.endless=w>8;rollOffers(G.run);G.run.omens=[];let n=0;for(let i=0;i<25;i++){go();if(W.hol)n++}ok(yes?n>0:!n,`wave ${w}: ${n}`)}
  let q=party('moon');q.at=.5;run1(.8);const fr=()=>({...G.run,fight:freezeFight()}),bend=f=>{const r=JSON.parse(JSON.stringify(fr()));f(r);return goodRun(r)};
  ok(!bend(r=>r.hol='zz')?.hol,'dip la van con');for(const f of [r=>r.fight.hol.k='zz',r=>r.fight.hol.L=null,r=>r.fight.hol.L[0].x=null,r=>r.fight.hol.ask='zz',r=>r.fight.hol=5]){const r=bend(f);ok(r,'mat ca van');if(r?.fight)ok(!r.fight.hol,'ban hong van qua '+f)}
  for(const [k,f] of [['hallow',h=>h.r=null],['xmas',h=>h.sx=null],['dead',h=>h.i=null],['tet',h=>h.vx=null]]){q=party(k);q.at=.5;run1(.8);const r=bend(r=>f(r.fight.hol));ok(!r.fight||!r.fight.hol,'ban hong '+k)}
  // mũ quái còn sau khi nạp
  party('hallow');run1(6);const n=W.foes.filter(e=>e.hat==='h_hallow').length;reload1();ok(W.foes.filter(e=>e.hat==='h_hallow').length===n,'mat mu quai');return bad}),
 one(()=>{ // ngày thường: đặt tiệc, chế độ khác không có, mũ của mình
  ok(!holNow()&&!holPlan(),'10/6 khong co le');META.st.earned=100;holAt='hallow';takeHol('party');ok(coins()===60&&holPlan()==='hallow','dat tiec '+coins());takeHol('party');ok(coins()===60,'tru hai lan');holAt='tet';takeHol('party');ok(coins()===60&&holPlan()==='tet','doi tiec phai mien phi');
  G.manual=false;for(const f of [()=>newRun('giong','drum',0,'',1),()=>newRun('giong','drum',0,'2027-06-10'),()=>playStory(0),()=>playTall(0)]){f();ok(!G.run.hol,'che do khac co le '+f)}ok(holPlan()==='tet','mat ve tiec');newRun('giong','drum',0);ok(G.run.hol==='tet'&&!holPlan(),'khong vao tiec');newRun('giong','drum',0);ok(!G.run.hol,'tiec keo dai');G.manual=true;
  store.set({hat:'xmas'});ok(!hatNow(),'chua co ma doi duoc');META.st.hol={xmas:3};ok(hatNow()==='h_xmas','khong doi duoc');newRun('giong','drum',0);go();ok(W.wear.includes('h_xmas'),'vao tran mat mu '+W.wear);G.run.gear={hat:'gold'};go();ok(W.wear.includes('gold')&&!W.wear.includes('h_xmas'),'mu giap phai thang');
  for(const id in CHARS)for(const k of HOL_DAYS)if(!heroPix(hatKey(id,'','h_'+k)))ok(0,'hinh');return bad},'2027-06-10')]);
for(const [w,h,day] of [[390,844,'2026-12-23'],[844,390,'2027-06-10']]){const p=await open(day,w,h);await p.evaluate(()=>{G.mute=true;META.st.earned=900;META.st.hol={xmas:3};$('news').style.display='none';openStart()});await p.waitForTimeout(200);await p.click('.holb');for(const k of ['nye','val','tet','fool','moon','hallow','dead','xmas']){await p.click(`[data-hol=${k}]`);const o=await p.evaluate(()=>{const c=document.querySelector('.hols');return [c.scrollHeight-c.clientHeight,c.scrollWidth-c.clientWidth,Math.round(c.getBoundingClientRect().bottom-innerHeight)]});if(o[0]>1||o[1]>1||o[2]>0)bad.push(`tran ${w} ${k} ${o}`)}
 await p.click('[data-act=hat]');const r=await p.evaluate(()=>[store.get().hat,document.querySelectorAll('.holb.live').length]);if(r[0]!=='xmas'||r[1]!==(w===390?1:0))bad.push('nut mu '+r);if(w===390){await p.click('[data-act=holoff]');if(await p.evaluate(()=>holNow()!==''))bad.push('khong tat duoc');await p.click('[data-act=holoff]')}await p.click('#daily [data-act=undaily]');await p.close()}
console.log(bad.length||errs.length?'SAI':'',[...new Set(bad)].slice(0,12),errs.slice(0,3));await b.close()})();
