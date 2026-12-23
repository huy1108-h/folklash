// Ngã ba: hiện đúng lúc, ba đường khác nhau, bốn việc làm được và hỏng được, lưu giữa chừng, bấm được trên mọi cỡ máy
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[],bad=[];const p=await b.newPage({viewport:{width:1280,height:720}});p.on('pageerror',e=>errs.push(e.message));
await p.route(/googleapis|gstatic/,r=>r.abort());await p.goto(process.env.GAME_URL);await p.waitForTimeout(400);
const o=await p.evaluate(()=>{G.manual=true;const R={},say=(k,v)=>{if(!v)(R.sai||=[]).push(k)};META.past=null;
 // đi trọn các wave: ngã ba chỉ ở wave 3, 6, 8
 const at=[];for(let w=1;w<=16;w++){newRun('tam','drum',0);const r=G.run;r.meets={};r.wave=w;r.relK=99;r.pick=0;r.endless=w>8;r.omens={4:'moon'};toShop();if(r.pick==='road'){at.push(w);say('ba duong '+w,r.road.length===3&&new Set(r.road).size===3&&JOBS[r.road[1]]&&r.road[2]==='calm'&&!JOBS[r.road[0]]&&OMENS[r.road[0]]);say('trung diem cu',!r.road.includes('moon'))}else say('vao shop '+w,G.phase==='shop')}
 say('wave '+at,at.join()==='2,5,7,10,15');
 // các chế độ khác thì không có
 newRun('tam','drum',0);G.run.wave=2;G.run.rush={n:0,t:0};say('rush',!forkDue(G.run));playTall(0);G.run.wave=2;say('tall',!forkDue(G.run));
 newRun('tam','drum',0);G.run.wave=2;G.run.omens[2]='past';say('bong ma',!forkDue(G.run));
 // luật lạ thu nhỏ sân thì không giao việc phải đi xa
 for(let i=0;i<40;i++){newRun('tam','drum',0);const r=G.run;r.wave=2;r.tw=['ring'];rollRoads(r);say('ring '+r.road[1],['fire','duel'].includes(r.road[1]));r.tw=['spot'];rollRoads(r);say('spot '+r.road[1],r.road[1]==='duel')}
 // đường yên: hồi máu, không có điềm. Đường khác: ghi điềm, vào shop, không hỏi lại
 newRun('tam','drum',0);let r=G.run;r.wave=2;r.hp=10;rollRoads(r);openRoads();const h=r.hp;takeRoad('calm');say('calm hoi mau',r.hp>h&&!r.omens[2]&&G.phase==='shop'&&!r.pick&&!forkDue(r));
 rollRoads(r);const k0=r.road[0];takeRoad('khong co');say('duong la',r.pick==='road');takeRoad(k0);say('ghi diem',r.omens[2]===k0&&!r.road&&G.phase==='shop');
 // lưu ở ngã ba rồi mở lại
 newRun('tam','drum',0);r=G.run;r.wave=5;rollOffers(r);rollRoads(r);const L=r.road.join();enterRun(goodRun(r));say('mo lai nga ba',G.run.road?.join()===L&&G.run.pick==='road'&&document.querySelectorAll('.road .tals button').length===3);r=JSON.parse(JSON.stringify(G.run));r.road=['x','y','z'];const g=goodRun(r);say('duong hong',g&&g.pick!=='road');
 // bốn việc
 const play=(k,mode)=>{newRun('giong','drum',0);const r=G.run;r.wave=5;r.omens={5:k};r.weapons=[{id:'tre',lv:2}];startFight();const cash=r.cash,items=JSON.stringify(r.items),hp=r.boon?.hp||0,j0=META.st.jobs||0,j=W.job;say(k+' bat dau',j&&j.k===k&&W.wantN===9);
  for(let i=0;i<4000&&!W.over;i++){W.p.hp=W.s.hp;const q=W.job;if(i===60){const f=freezeFight();const n=W.foes.length;startFight();thawFight(f);say(k+' song sot',JSON.stringify(W.job)===JSON.stringify(f.job)&&W.foes.length===n)}
   if(mode){if(k==='cargo'&&!q.end){const o=cartAt(q);W.p.x=o.x;W.p.y=o.y}else if(k==='fire'){W.p.x=q.x+60;W.p.y=q.y}else for(const e of W.foes)if(e.id==='nest0'||e.f.champ)hurtFoe(e,60,0,0,{})}
   else{W.p.x=0;W.p.y=0;if(k==='cargo'){const o=cartAt(q);W.p.x=-o.x*.5||400;W.p.y=-o.y||400;if(hyp(o.x-W.p.x,o.y-W.p.y)<200){W.p.x+=400}}if(k==='fire'){W.p.x=-Math.sign(q.x||1)*400;W.p.y=0}for(const e of W.foes)if(e.id==='nest0'||e.f.champ)e.hp=e.hp0}step(1/40);if(i%50===0){hud();draw()}}
  return{end:W.job.end||0,over:!!W.over,t:Math.round(W.t),cash:r.cash-cash,item:JSON.stringify(r.items)!==items,hp:(r.boon?.hp||0)-hp,lv:r.weapons[0].lv,jobs:(META.st.jobs||0)-j0}};
 const w={};for(const k in JOBS){w[k]=[play(k,1),play(k,0)];say(k+' thang',w[k][0].end>0&&w[k][0].over&&w[k][0].jobs===1);say(k+' thua',!(w[k][1].end>0)&&w[k][1].jobs===0&&w[k][1].over)}
 say('cargo thuong',w.cargo[0].item&&!w.cargo[1].item);say('fire thuong',w.fire[0].hp===10&&!w.fire[1].hp);say('duel thuong',w.duel[0].lv===3&&w.duel[1].lv===2&&w.duel[0].t>5);say('nests thuong',w.nests[0].t>5&&w.nests[0].cash>=nestPay({wave:5}));say('fire tat',w.fire[1].end===-1);
 // quái không tự kéo tới trong hai việc này
 newRun('giong','drum',0);G.run.wave=5;G.run.omens={5:'duel'};startFight();for(let i=0;i<200;i++){W.p.hp=W.s.hp;for(const e of W.foes)e.hp=e.hp0;step(1/40)}say('duel chi mot con '+W.foes.length,W.foes.filter(e=>!e.dead&&!e.f.split).length===1);
 say('thanh tuu',ACH.find(a=>a.id==='jobk').val(META.st)===4&&!PAGES.includes('nest0'));R.w=w;return R});
if(o.sai)bad.push(...new Set(o.sai));
for(const [n,w,h] of [['pc',1280,720],['ph',390,844],['sm',360,640],['ls',844,390]]){await p.setViewportSize({width:w,height:h});
 for(const wv of [2,7,10]){const q=await p.evaluate(wv=>{newRun('rip','vault',0);const r=G.run;r.wave=wv;r.endless=wv>8;rollOffers(r);rollRoads(r);r.road=['moon',wv===2?'duel':'fire','calm'];openRoads();const t=document.getElementById('talent'),B=[...t.querySelectorAll('.tals button')].map(b=>b.getBoundingClientRect());return{over:t.scrollWidth>t.clientWidth+1,low:t.scrollHeight-t.clientHeight,h:Math.min(...B.map(r=>r.height)),cut:[...t.querySelectorAll('.tals button,.tals b,.tals span')].filter(e=>e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).display!=='inline').length,im:[...t.querySelectorAll('img')].filter(i=>!i.getAttribute('src')).length,route:t.querySelectorAll('.route i').length}},wv);
  if(q.over||q.low>2||q.h<44||q.cut||q.im||q.route<5)bad.push(n+' w'+wv+' '+JSON.stringify(q))}
 if(n==='pc')await p.keyboard.press('2');else await p.click('[data-road=fire]');await p.waitForTimeout(150);const s=await p.evaluate(()=>[G.phase,G.run.omens[10]]);if(s.join()!=='shop,fire')bad.push(n+' bam '+s)}
console.log(bad.length||errs.length?'SAI '+bad.join('\n')+errs.slice(0,3):'nga ba ok',JSON.stringify(o.w));await b.close()})()
