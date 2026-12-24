// trang phục: hạt và tính năng riêng của từng bộ, chỗ bật tắt, lưu giữa trận, sổ sticker đếm đủ 48
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];const p=await b.newPage({viewport:{width:900,height:700}});p.on('pageerror',e=>errs.push(e.stack.slice(0,300)));await p.goto(process.env.GAME_URL);await p.waitForTimeout(400);
const bad=await p.evaluate(()=>{const L=[],ok=(n,c,x='')=>{if(!c)L.push(n+' '+JSON.stringify(x))};G.manual=true;for(const a of ACH)META.seen[a.id]=1;META.st.hw={samurai:80};META.st.gold={samurai:1};for(const q of SKINS)if(q.gift)META.got['p_'+q.gift]=2;
const at=n=>SKINS.findIndex(q=>q.name===n),run=(n,f)=>{store.set({skin:{samurai:at(n)}});skinChanged('samurai');newRun('samurai','drum');G.run.weapons=[];if(f)f(G.run);startFight();fitIn(1);W.spawnT=1e9;W.marks=[];W.p.inv=0;W.time=2;return W},
 foe=(x,y,id='cuongthi')=>{spawnFoe(id,x,y);const e=W.foes.at(-1);e.hp=e.hp0=9999;return e},secs=t=>{for(let i=0;i<t*60;i++){W.spawnT=1e9;step(1/60)}};
for(const q of SKINS){ok('chu '+q.name,q.pk&&q.s&&(q.name==='Classic'||q.fx.c.length===3));run(q.name);ok('bat '+q.name,W.fp===SKINS.indexOf(q));secs(1)}
ok('ten trung',new Set(SKINS.map(q=>q.pk)).size===SKINS.length);
run('Remix');{const e=foe(100,0),h=e.hp;for(let i=0;i<29;i++)fitKill({x:0,y:0,f:{}});ok('chua drop',e.hp===h);fitKill({x:0,y:0,f:{}});ok('drop',e.hp<h&&e.kx>0,[e.hp,e.kx])}
run('Midnight');W.t=30;ok('chua khuya',fitPace()===1);W.t=9;ok('khuya',fitPace()===1.12);
run('Midnight',r=>r.wave=8);ok('trum',W.boss&&fitPace()===1);W.foes.find(e=>e.f.boss).hp*=.4;ok('trum yeu',fitPace()===1.12);
run('Golden');{const n=W.drops.length;fitKill({x:0,y:0,f:{}});ok('thuong',W.drops.length===n);fitKill({x:0,y:0,f:{elite:1}});ok('vang',W.drops.length===n+3)}
run('Mad Science');{const e=foe(60,0);for(let i=0;i<20;i++)fitKill({x:0,y:0,f:{}});ok('doc',e.psn===2,e.psn)}
run('Museum Piece');{const a=foe(60,0),c=foe(90,0),d=foe(200,0);hurtMe(3);ok('da',a.stone&&c.stone&&!d.stone);a.stone=0;W.p.inv=0;hurtMe(3);ok('cho hoi',!a.stone)}
run('Full Metal');{const e=foe(60,0);hurtMe(3);ok('giat',e.shk>0&&e.hp<9999)}
run('Bubblegum');{const e=foe(60,0);secs(.5);ok('keo',e.slow>1.5,e.slow)}
run('Postcard');fitGems(500,0,5);for(const o of W.drops)o.vx=o.vy=0;secs(.7);ok('thu',W.drops.every(o=>o.pull)||!W.drops.length);
run('Incognito');{const e=foe(200,0),z=foe(0,300);z.f={...z.f,elite:1};W.p.x=-300;ok('non',prey(e)===W.fs.hat&&prey(z)===W.p);secs(4.2);ok('het non',prey(e)===W.p)}
run('First Edition');{const n=W.drops.length;fitKill({x:0,y:0,f:{}});fitKill({x:0,y:0,f:{}});ok('mo dau',W.drops.length===n+3)}
run('Blueprint');secs(.1);ok('khu',W.fs.z&&fitBeat()===1.2);W.p.x=400;ok('ngoai',fitBeat()===1);W.p.x=0;W.fs.z.t=.05;secs(.2);ok('het khu',!W.fs.z);
run('Ghosted');hurtMe(3);ok('xuyen',Math.abs(W.p.inv-1)<.01,W.p.inv);
run('Business Casual');{const c=G.run.cash=10;nextWave();ok('luong',G.run.cash===14,G.run.cash)}
run('Blueprint');secs(.1);{const o=freezeFight();startFight();thawFight(o);ok('luu',W.fs.z&&W.fitQ===SKINS[at('Blueprint')].fx)}
run('Full Metal',r=>r.daily='x');ok('daily tat',W.fp===0&&W.fit>0&&!fitTile(G.run));
run('Full Metal');ok('o tam dung',fitTile(G.run).includes('Full Metal'));G.phase='shop';rollOffers(G.run);
// kẻ xấu trong truyện không mặc đồ
G.run.vil='goose';ok('phan dien',!fitTile(G.run));
META.st.stk={hot:1};META.st.sx={hot2:1,hot3:1};{const [n,all]=BOOK.stk[2]();ok('sticker 48',n===3&&all===48,[n,all])}for(const k in STICKS)(META.st.stk)[k]=1;ok('qua 12 loai',giftLv('stk')===2&&pageRate('stk')<1);ok('chu qua',giftInfo('stk',2).includes('Chew on This'));
// khung xem thử vẽ được mọi bộ
openMenu();chosen='samurai';openFits();for(let i=0;i<SKINS.length;i++){fitSee=i;fitLast=0;fitFrame(5000+i*700)}ok('xem thu',$('fitc').getContext('2d').getImageData(55,30,1,1).data[3]>0);closePets();return L});
for(const x of bad)console.log('SAI',x);
// đánh thật với bộ nhiều hạt: số hiệu ứng không phình
const n=await p.evaluate(async()=>{G.manual=false;store.set({skin:{samurai:1}});newRun('samurai','drum');G.run.wave=5;startFight();W.p.inv=99;let m=0;for(let i=0;i<40;i++){for(let j=0;j<4;j++)spawnFoe('cuongthi',rnd(-200,200),rnd(-200,200));for(const e of W.foes.slice(0,4))killFoe(e);await new Promise(r=>setTimeout(r,20));m=Math.max(m,W.fx.length)}return m});if(n>420)console.log('SAI nhieu hat',n);
console.log(errs);await b.close()})()
