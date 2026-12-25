// Campfire: lửa lớn dần, món mang theo, bốn nâng cấp mới, chỗ bật tắt, lưu và nạp lại
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];const p=await b.newPage({viewport:{width:900,height:700}});p.on('pageerror',e=>errs.push(e.stack.slice(0,300)));await p.goto(process.env.GAME_URL);await p.waitForTimeout(400);
const bad=await p.evaluate(()=>{const L=[],ok=(n,c,x='')=>{if(!c)L.push(n+' '+JSON.stringify(x))};G.manual=true;for(const a of ACH)META.seen[a.id]=1;META.st.earned=9e4;
const I=Object.keys(CAMP),lv=n=>{for(const i of I)delete META.own['camp_'+i];for(let i=0;i<n;i++)META.own['camp_'+I[i%I.length]]=campLv(I[i%I.length])+1},secs=t=>{for(let i=0;i<t*60;i++){W.spawnT=1e9;step(1/60)}};
const go=(snk,f)=>{store.set({snk});newRun('giong','drum');if(f)f(G.run);startFight();W.spawnT=1e9;W.marks=[];W.p.inv=0;W.time=2};
ok('30',CAMP_ALL===30);[[0,0],[4,0],[5,1],[14,1],[15,2],[25,3],[29,3],[30,4]].forEach(([n,f])=>{lv(n);ok('lua '+n,campSum()===n&&fireLv()===f,[campSum(),fireLv()])});
lv(4);go(['cocoa']);ok('chua mo',!G.run.snk);lv(5);go(['cocoa','pie']);ok('mot mon',G.run.snk?.join()==='cocoa',G.run.snk);ok('mat xanh',W.eye===1);
{const h=W.p.hp;hurtMe(5);ok('chan',W.p.hp===h);W.p.inv=0;hurtMe(5);ok('het chan',W.p.hp<h)}
lv(30);go(['mix','burnt','pie']);ok('hai mon',G.run.snk.join()==='burnt,pie',G.run.snk);ok('sao',W.s.star>=.25);
go(['mix']);ok('hat',Object.keys(G.run.items).length===1&&common(Object.keys(G.run.items)[0]),G.run.items);
{go([]);const a=W.s;go(['burnt']);ok('chay',Math.abs(W.s.dmg-a.dmg)>.1&&W.s.hp===a.hp-15,[a.hp,W.s.hp])}
go(['beans']);ok('dau',W.beans);{const e=(spawnFoe('cuongthi',60,0),W.foes.at(-1));e.hp=e.hp0=9999;W.burpT=0;stepCamp(.01);ok('o',e.hp<9999&&e.kx>200&&W.burpT===7,[e.hp,e.kx])}
go(['second'],r=>r.wave=7);W.p.hp=10;nextWave();ok('no',G.run.wave===8&&G.run.hp===G.run.max,[G.run.hp,G.run.max]);
go([],r=>r.wave=2);W.p.hp=10;nextWave();ok('chan am',G.run.hp>=16,G.run.hp);
go([]);ok('ma',Math.abs(W.juice-ULT_NEED*.24)<.01,W.juice);
// Daily Tale: không có gì
store.set({snk:['cocoa','burnt']});playTale();ok('daily',!G.run.snk&&W.eye===0&&W.juice===0,[G.run.snk,W.eye,W.juice]);
{const r={snk:['x','cocoa','cocoa','pie','mix']};goodSnacks(r);ok('nap',r.snk.join()==='cocoa,pie',r);const q={snk:5};goodSnacks(q);ok('nap rac',!('snk' in q))}
go(['cocoa']);ok('o tam dung',snackTiles(G.run).includes('Hot Cocoa')&&snackInfo('pie').includes('Cornwall'));
// map dễ khó dần theo Danger, map khác thì không
const m=(id,d)=>mapOf({map:id,danger:d}).hp;ok('mild',m('drum',1)===MAPS.drum.hp&&m('drum',5)>m('drum',3)&&m('sky',5)===MAPS.sky.hp);
return L});for(const x of bad)console.log('SAI',x);
// bấm thật trên bảng
await p.evaluate(()=>{G.manual=false;for(const i in CAMP)delete META.own['camp_'+i];META.own.camp_hp=3;META.own.camp_dmg=1;store.set({snk:[]});chosen='giong';openMenu();setStage('pick','giong')});await p.click('[data-act=camp]');await p.click('[data-snack=cocoa]');let r=await p.evaluate(()=>[snacksNow().length,$('pets').querySelector('.snks').textContent]);if(r[0]||!r[1].includes('Kindling'))console.log('SAI khoa',r);
await p.click('[data-camp=jar]');await p.click('[data-snack=cocoa]');r=await p.evaluate(()=>[fireLv(),snacksNow().join(),document.activeElement.dataset.snack]);if(r.join()!=='1,cocoa,cocoa')console.log('SAI goi',r);await p.click('[data-snack=mix]');r=await p.evaluate(()=>snacksNow().join());if(r!=='mix')console.log('SAI doi',r);await p.click('[data-snack=mix]');r=await p.evaluate(()=>snacksNow().length);if(r)console.log('SAI bo',r);
await p.evaluate(()=>{store.set({snk:['mix']});openMenu()});await p.reload();await p.waitForTimeout(400);r=await p.evaluate(()=>[snacksNow().join(),campSum(),store.get().snk]);if(r[0]!=='mix')console.log('SAI nho',JSON.stringify(r));
// Mở từ màn chọn tướng phải tự vẽ khung xem trước, kể cả khi mở lại.
await p.evaluate(()=>{openMenu();chosen='hyde';drawMenu()});
const sizes=process.env.PICS?[[1280,720],[390,844],[360,640],[844,390],[850,700]]:[[1280,720]];
for(const [width,height] of sizes){
  await p.setViewportSize({width,height});
  for(const [button,id] of [['camp','campc'],['fits','fitc'],['camp','campc']]){
    await p.click(`#menu [data-act=${button}]`);
    await p.waitForFunction(id=>{
      const g=document.getElementById(id)?.getContext('2d');
      if(!g)return false;
      return id==='campc'
        ? g.getImageData(55,59,1,1).data[0]>150
        : g.getImageData(55,30,1,1).data[3]===255;
    },id,{timeout:3000});
    if(process.env.PICS)await p.screenshot({path:`preview-${id}-${width}.png`});
    await p.click('#pets [data-act=unpets]');
  }
}
console.log(errs);await b.close()})()
