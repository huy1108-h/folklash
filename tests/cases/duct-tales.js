// Đợt 141: ghép ba, băng keo và món phụ, mười vũ khí mới, ba bộ giáp mới, lưu giữa trận
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];const p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',e=>errs.push(e.stack.slice(0,300)));await p.goto(process.env.GAME_URL);await p.waitForTimeout(400);
const L=await p.evaluate(()=>{G.manual=true;G.mute=true;const bad=[],ok=(c,m)=>{if(!c)bad.push(m)},NEW=['whip','chop','top','gourd','spin','takeout','lash','overtop','scones','bugout'];
 const shop=(guns,o={})=>{newRun('giong','drum');const r=G.run;r.omens={};r.meets={};r.wave=3;r.cash=999;r.weapons=guns;Object.assign(r,o);rollOffers(r);syncHp(r);openShop();return r},W1=(id,lv=2,o={})=>({id,lv,...o});
 const st=(guns,o={})=>{const r=shop(guns,o);startFight();W.foes=[];W.marks=[];W.t=60;W.spawnT=1e9;W.jarT=99;W.wantN=W.shrineN=9;W.p.inv=1e9;return r},foe=(x,y=0,hp=1e5,id='chantinh')=>{spawnFoe(id,x,y);const e=W.foes.at(-1);e.hp=e.hp0=hp;return e},run=(n,f)=>{for(let i=0;i<n;i++){f?.(i);step(1/60)}};
 // công thức
 ok(TRIPLES.length===8&&PAIRS.length===24&&BASE_GUNS.length===51,'so mon '+[TRIPLES.length,PAIRS.length,BASE_GUNS.length]);ok(BASE_GUNS.every(k=>PAIRS.filter(f=>WEAPONS[f].fuse.includes(k)).length===(tuneOnly(k)?0:1)),'cong thuc doi cua mon goc');
 ok(TRIPLES.every(f=>partsOf(f).length===4),'ghep ba co bon nguyen lieu '+TRIPLES.map(f=>partsOf(f)));ok(setsOf('overtop').length===3,'ba he');for(const k of NEW)ok(ART[k]&&MORE[k]&&POSE[k]&&FIRE[k],'thieu '+k);
 // chọn được món ra lò khi có hai công thức
 {const r=shop([W1('top'),W1('whip'),W1('hatnarok')]);openInfo('g:0');const B=[...document.querySelectorAll('#info [data-fuse]')].map(x=>x.dataset.into);ok(B.includes('spin')&&B.includes('overtop'),'hai nut Fuse '+B);document.querySelector('#info [data-into=spin]').click();ok(r.weapons.length===2&&r.weapons.some(w=>w.id==='spin')&&r.weapons.some(w=>w.id==='hatnarok'),'chon spin '+r.weapons.map(w=>w.id))}
 {const r=shop([W1('top',3),W1('hatnarok')]);const g=fuse(r.weapons[0]);ok(g?.id==='overtop'&&META.st.fuse.overtop,'ra overtop');ok(setCount(r).ben===1&&setCount(r).nang===1&&setCount(r).ban===1,'tinh ba he')}
 // món ghép ba ăn cả bốn nguyên liệu
 for(const k of ['slashlight','whip','katana','den','lash']){const r=shop([W1('lash'),W1(k)]);ok(mate(r.weapons[0])===r.weapons[1],'lash an '+k);merge(r.weapons[0]);ok(r.weapons.length===1&&r.weapons[0].lv===3,'len cap bang '+k)}
 {const r=shop([W1('lash'),W1('top')]);ok(!mate(r.weapons[0]),'khong an mon la')}
 // băng keo: tinh anh cho, dán qua giao diện
 {const r=shop([W1('katana'),W1('no')]);winTape(r);ok(r.tape===1,'duoc bang keo');drawShop();document.querySelector('.it.tape').click();ok(document.querySelector('.tapem'),'bang chon');document.querySelectorAll('#info .slots [data-info]')[0].click();document.querySelectorAll('#info .slots [data-info]')[0].click();document.querySelector('[data-tape]').click();ok(r.weapons.length===1&&r.weapons[0].id==='katana'&&r.weapons[0].tp?.id==='no'&&!r.tape,'dan '+JSON.stringify(r.weapons));ok(META.st.taped===1,'dem');ok(setCount(r).ben===1&&setCount(r).ban===1,'mon phu tinh vao he');ok(document.querySelector('.sidebox [data-untape]'),'nut Untape');document.querySelector('[data-untape]').click();ok(r.weapons.length===2&&!r.weapons[0].tp,'go ra')}
 {const r=shop([W1('katana',2,{tp:W1('no')}),W1('riu'),W1('dan')],{tape:2});tapeUp(1,0);ok(r.weapons.length===3,'mon da dan khong dan tiep');tapeUp(1,1);ok(r.tape===2,'khong tu dan minh')}
 {const r=shop(Array.from({length:6},(_,i)=>i?W1('riu',1+i%3):W1('katana',2,{tp:W1('no')})));tapeOff(0);ok(r.weapons[0].tp,'het o thi khong go')}
 // món phụ lên cấp bằng bản sao, kể cả lúc mua khi túi đầy
 {const r=shop([W1('katana',2,{tp:W1('no')}),W1('no')]);const t=r.weapons[0].tp;ok(mate(t)===r.weapons[1]&&eater(r.weapons[1])===t,'mon phu cho an');openInfo('g:0');document.querySelector('.sidebox [data-merge]').click();ok(t.lv===3&&r.weapons.length===1,'mon phu len cap')}
 {const r=shop([W1('katana',2,{tp:W1('no',1)}),...['riu','tre','gay','dan','bua'].map(k=>W1(k,3))]);r.offers[0]={id:'no',gun:true,lv:1,price:1};ok(canHold(r.offers[0]),'tui day van mua duoc');buy(0);ok(r.weapons[0].tp.lv===2&&r.weapons.length===6,'mua cho mon phu an')}
 // món mang băng keo bị ăn hay hợp thể: món phụ đi theo, dư thì rơi về túi
 {const r=shop([W1('katana',2,{tp:W1('no')}),W1('den',2,{tp:W1('riu')})]);const g=fuse(r.weapons[0]);ok(g.id==='slashlight'&&g.tp?.id==='no'&&r.weapons.some(w=>w.id==='riu')&&r.weapons.length===2,'hop the giu mon phu '+JSON.stringify(r.weapons))}
 {const r=shop([W1('katana'),W1('katana',2,{tp:W1('no')})]);merge(r.weapons[0]);ok(r.weapons.length===1&&r.weapons[0].tp?.id==='no'&&r.weapons[0].lv===3,'ghep giu mon phu')}
 {const r=shop([W1('katana',2,{tp:W1('no')})]);ok(sellPrice(r.weapons[0])===sellPrice(W1('katana'))+sellPrice(W1('no')),'gia ban')}
 // ván lưu: món phụ lạ thì bỏ, món phụ tốt thì giữ
 {const r=shop([W1('katana'),W1('riu')]);r.weapons[0].tp={id:'xxx',lv:2};r.weapons[1].tp=W1('no',2,{ra:1,q:'hop',tp:W1('dan')});r.tape=-3;goodRares(r);ok(!r.weapons[0].tp&&r.weapons[1].tp?.ra===1&&!r.weapons[1].tp.tp&&r.tape===undefined,'loc ban luu')}
 // món phụ đánh thật, yếu hơn món chính
 {const D=g=>{st([g]);const e=foe(120);W.s.crit=0;let s=0;Math.random=()=>.99;run(600,()=>{e.x=120;e.y=0;e.kx=e.ky=0});return 1e5-e.hp};const R0=Math.random,a=D(W1('no')),c=D(W1('no',2,{tp:W1('no')}));Math.random=R0;ok(c>a*1.35&&c<a*1.95,'mon phu danh '+[Math.round(a),Math.round(c)])}
 // mười món mới đều gây sát thương, không để lại thứ gì hỏng
 for(const k of NEW)for(const lv of [1,4]){st([W1(k,lv)]);const T=Array.from({length:8},(_,i)=>foe(Math.cos(i)*(80+i*14),Math.sin(i)*(80+i*14),i%2?1e5:40,i%2?'chantinh':'matroi'));foe(150,0,1e5,'golem');run(300);ok(T.some(e=>e.dead||e.hp<e.hp0),k+lv+' khong dau');ok(W.foes.every(e=>isFinite(e.x+e.y+e.hp)),k+' NaN');draw()}
 // giáp
 for(const s of ['weld','straw','thorn'])ok(ARMOR[s]&&LEGEND_SUIT[s]&&GEAR_SLOTS.every(k=>SUIT_ART[s][k]),'giap '+s);
 const suit=s=>({gear:{hat:s,top:s,boot:s}});
 {st([W1('katana'),W1('no')],suit('weld'));foe(120);W.gearT=.01;W.guns.forEach(g=>g.t=9);step(1/60);ok(W.guns.every(g=>g.t<.2&&g.forge===1.5),'Weld '+W.guns.map(g=>[g.t,g.forge]));run(20);ok(W.guns.every(g=>!g.forge),'danh xong thi het')}
 {st([W1('no')],suit('straw'));const e=foe(300,0,1e5);W.p.inv=0;hurtMe(5,'chantinh');ok(W.straw&&prey(e)===W.straw,'bu nhin');W.p.x=-200;W.p.inv=1e9;const z=JSON.parse(JSON.stringify(freezeFight()));ok(z.straw,'luu bu nhin');e.x=W.straw.x+40;e.y=W.straw.y;const h=e.hp;run(160,()=>{if(W.straw){e.x=W.straw.x+40;e.y=W.straw.y}});ok(!W.straw&&e.hp<h,'bu nhin no');const boss=foe(100,0,1e5,'holy');W.straw={x:0,y:0,t:2};ok(prey(boss)!==W.straw,'trum khong bi lua')}
 {st([W1('no')],suit('thorn'));W.guns=[];const e=foe(30);run(40,()=>{e.x=W.p.x+30;e.y=W.p.y;e.kx=e.ky=0});ok(e.hp<1e5,'gai');W.shots=[];W.p.inv=0;hurtMe(5,'chantinh');ok(W.shots.filter(s=>s.id==='quill').length===12,'12 kim '+W.shots.length)}
 // Book, Practice, lưu mã
 openBook?.();return bad}).catch(e=>['LOI '+e.message.slice(0,400)]);
 console.log(L.length?'SAI':'ok',JSON.stringify(L),errs);await b.close();if(L.length||errs.length)process.exitCode=1})()
