// Màn chọn tướng không chớp: bấm đổi tướng thì hình cũ ở nguyên, mở màn ra là đủ hình, hình bị trình duyệt xoá trắng thì tự vẽ lại
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];const p=await b.newPage({viewport:{width:414,height:794}});p.on('pageerror',e=>errs.push(e.stack.slice(0,300)));await p.goto(process.env.GAME_URL);
await p.waitForFunction(()=>stage.mode==='start'&&early?.length===0,null,{timeout:20000}).catch(()=>console.log('SAI ve san'));
const bad=await p.evaluate(async()=>{const L=[],ok=(n,c,x='')=>{if(!c)L.push(n+' '+JSON.stringify(x))},wait=t=>new Promise(r=>setTimeout(r,t));for(const a of ACH)META.seen[a.id]=1;META.st.earned=9e4;for(const c in CHARS)META.own[c]=1;chosen='giong';openMenu();
const cards=()=>[...document.querySelectorAll('.char img')],A=cards(),src=A.map(e=>e.src),miss=src.filter(s=>s.startsWith(LATER)).length;ok('o trong',miss===0,miss);
for(const id of ['tam','zade','hyde','giong']){document.querySelector(`[data-char=${id}]`).click();const B=cards();ok('giu hinh '+id,A.every((e,i)=>e===B[i]&&e.src===src[i]));const on=[...document.querySelectorAll('.char[aria-pressed=true]')];ok('dung con '+id,on.length===1&&on[0].dataset.char===id&&document.querySelector('.hero h2').textContent===CHARS[id].name&&document.activeElement===on[0])}
// vẽ lại từ đầu phải ra đúng y như vá
const norm=()=>{const t=$('menu').cloneNode(true);return t.innerHTML};for(const k of ['',...Object.keys(CLASSES)]){takeCls(k);const x=norm();$('menu').innerHTML='';drawMenu();ok('va '+k,norm()===x)}takeCls('');
// khói không che mặt
setStage('pick','zade');await wait(120);ok('khoi sau lung',stage.fx.filter(q=>q.once).every(q=>q.back===1));
// trình duyệt xoá trắng hình
await wait(400);const wipe=c=>c.getContext('2d').clearRect(0,0,c.width,c.height);wipe(stage.base);for(const k in heroCache)wipe(heroCache[k]);await wait(1100);ok('nen ve lai',!blank(stage.base));ok('tuong ve lai',Object.values(heroCache).every(c=>!blank(c)));
const t0=performance.now();stageCheck();ok('soi nhanh',performance.now()-t0<60,performance.now()-t0);ok('kho nen',grounds.size<=8);return L});
for(const x of bad)console.log('SAI',x);console.log(errs);await b.close()})()
