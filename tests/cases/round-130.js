// Đợt 130: tủ huy hiệu nhiều bậc, bảng ghim, trang bìa Book, sổ quái có cấp, quà trọn trang
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),errs=[],bad=(n,c,x='')=>{if(!c)console.log('SAI',n,JSON.stringify(x))};
const open=async(w,h)=>{const p=await b.newPage({viewport:{width:w,height:h}});p.setDefaultTimeout(15000);p.on('pageerror',e=>errs.push(e.stack.slice(0,300)));await p.goto(process.env.GAME_URL);await p.waitForTimeout(400);return p};
const luat=async()=>{const p=await open(1280,720);
/* dữ liệu: không thiếu, không thừa */
const d=await p.evaluate(()=>{const L=Object.values(SHELVES).flatMap(q=>q[2]),S=new Set(L);return {ke:L.length===ACH.length&&S.size===ACH.length&&ACH.every(a=>S.has(a)),suc:ACH.filter(a=>!POWERS[a.pw]).map(a=>a.id),bac:ACH.filter(a=>a.T.some(t=>!t.s||!(t.need>=1)||!(t.coin>0)||typeof t.val(META.st)!=='number'&&typeof t.val(META.st)!=='undefined'&&typeof t.val(META.st)!=='boolean')).map(a=>a.id),quai:PAGES.filter(k=>!LORE[k]||LORE[k].length!==2).concat(Object.keys(LORE).filter(k=>!PAGES.includes(k))),tuong:Object.keys(CHARS).filter(k=>!LEGENDS[k]),la:Object.keys(MEETS).filter(k=>!WHO[k]),qua:Object.keys(BOOK).filter(k=>k==='limited'?giftLv(k)!==0:!GIFTS[k]||!giftName(k)||GIFTS[k]==='skin'&&giftSkin(k)<4),pct:Object.keys(BOOK).map(pageRate).every(r=>r>=0&&r<=1)}});
bad('ke du',d.ke);bad('suc manh',!d.suc.length,d.suc);bad('bac',!d.bac.length,d.bac);bad('chuyen quai',!d.quai.length,d.quai);bad('chuyen tuong',!d.tuong.length,d.tuong);bad('nguoi la',!d.la.length,d.la);bad('qua',!d.qua.length,d.qua);bad('ti le',d.pct);
/* huy hiệu nhiều bậc: nhận từng bậc, xu cộng đúng phần chênh, đạt không theo thứ tự vẫn được */
const t=await p.evaluate(()=>{const o={},a=achOf.fox;META.st.boss={holy:1};META.st.earned=0;const c0=coins();o.b1=[achTier(a),gotTier(a),claim('fox'),coins()-c0===a.T[0].coin,claim('fox')];META.st.bc={holy:1};o.b2=[achTier(a),metalOf(a,achTier(a)),claim('fox'),coins()-c0===a.T[0].coin+a.T[1].coin];META.st.bd={holy:4};o.b3=[achTier(a),claim('fox'),coins()-c0===a.T.reduce((s,t)=>s+t.coin,0),gotMetal(a)];return o});
bad('bac 1',JSON.stringify(t.b1)==='[1,0,true,true,false]',t.b1);bad('bac 2',JSON.stringify(t.b2)==='[2,2,true,true]',t.b2);bad('bac 3',JSON.stringify(t.b3)==='[3,true,true,3]',t.b3);
/* ghim: tối đa ba, trùng sức mạnh thì thay, chưa nhận thì không ghim được, vàng mạnh hơn đồng */
const g=await p.evaluate(()=>{G.manual=true;const o={},by={};for(const a of ACH)(by[a.pw]=by[a.pw]||[]).push(a);const pick=k=>by[k][0],A=['dmg','hp','crit','spd'].map(pick);store.set({pins:[]});META.got={};o.chua=setPin(A[0].id);META.got={};for(const a of A)META.got[a.id]=1;const two=by.dmg[1];META.got[two.id]=1;for(const a of A.slice(0,3))setPin(a.id);o.ba=pinList().length;o.tu=setPin(A[3].id);o.thay=setPin(A[3].id,A[1].id);o.sau=pinList().includes(A[3].id)&&!pinList().includes(A[1].id)&&pinList().length;setPin(two.id);o.trung=pinList().includes(two.id)&&!pinList().includes(A[0].id)&&pinList().length;
const dmg=()=>{newRun('samurai','drum');return stats(G.run).dmg};store.set({pins:[]});const d0=dmg(),multi=by.dmg.find(a=>a.T.length>2);META.got[multi.id]=1;store.set({pins:[multi.id]});const d1=dmg();META.got[multi.id]=3;const d3=dmg();o.manh=[+(d1-d0).toFixed(3),+(d3-d0).toFixed(3)];
/* ván đang chơi giữ ghim lúc bắt đầu; ghim bịa trong bản lưu bị bỏ */
const n=G.run.pins.length;store.set({pins:[]});o.giu=n===1&&G.run.pins.length===1;const r={...G.run,pins:[[multi.id,3],['khongco',3],[two.id,9],'x',[two.id,3]]};goodPins(r);o.loc=r.pins;store.set({pins:[multi.id]});newRun('giong','drum',0,taleOf('2026-01-02'));o.daily=(G.run.pins||[]).length;return o});
bad('chua nhan',g.chua===false,g);bad('du ba',g.ba===3&&g.tu===false&&g.sau===3,g);bad('trung suc manh',g.trung===3,g);bad('vang manh hon',g.manh[0]===.02&&g.manh[1]===.04,g.manh);bad('giu ghim',g.giu);bad('loc ghim',g.loc.length===1,g.loc);bad('daily tat ghim',g.daily===0,g.daily);
/* sổ quái: 10, 100, 1000 con; trùm ít hơn */
const f=await p.evaluate(()=>{const o=[];META.st.foes={};for(const n of[9,10,99,100,999,1000]){META.st.foes.cuongthi=n;o.push(foeLv('cuongthi'))}META.st.foes.holy=1;o.push(foeLv('holy'));META.st.foes.cuongthi=100;const h=foeInfo('cuongthi');return {o,h:h.includes(LORE.cuongthi[1])&&!h.includes('Gold card')}});
bad('cap quai',f.o.join()==='0,1,1,2,2,3,1',f.o);bad('chuyen mo dung cap',f.h);
/* quà: nửa trang được xu một lần, trọn trang mở trang phục và thú cưng */
const q=await p.evaluate(()=>{const o={};META.got={};META.st.met={};const K=Object.keys(MEETS);for(const k of K.slice(0,10))META.st.met[k]=1;const c=coins();o.nua=[giftLv('npc'),claimGift('npc'),coins()-c,claimGift('npc'),skinOpen('giong',giftSkin('npc'))];for(const k of K)META.st.met[k]=1;o.tron=[claimGift('npc'),coins()-c,skinOpen('giong',giftSkin('npc')),skinOpen('robin',giftSkin('npc'))];chosen='giong';useGift('npc');o.mac=skinNow('giong')===giftSkin('npc');o.pet0=[petOwned('zombie'),buyPet('zombie')];META.got.p_foe=2;o.pet=petOwned('zombie');useGift('foe');o.dat=petNow();return o});
bad('nua trang',JSON.stringify(q.nua)==='[1,1,60,0,false]',q.nua);bad('tron trang',JSON.stringify(q.tron)==='[2,60,true,true]',q.tron);bad('mac qua',q.mac);bad('pet qua',!q.pet0[0]&&!q.pet0[1]&&q.pet&&q.dat==='zombie',q);
// Tiến độ Strangers phải khớp với các ô và quà, kể cả khi bản lưu có khóa thừa.
const strangers = await p.evaluate(() => {
  const ids = Object.keys(MEETS), unseen = ids.at(-2);
  META.got.p_npc = 1;
  META.st.met = { ...Object.fromEntries(ids.filter(id => id !== unseen).map(id => [id, 1])), toString: 1, valueOf: 1, retired_stranger: 1 };
  page = 'npc';
  openBook();
  const progress = () => [
    $('ach').querySelector('h1 small').textContent,
    $('ach').querySelectorAll('[data-info^="s:"]:not(.dark)').length,
    $('ach').querySelector('[role="progressbar"]').getAttribute('aria-valuenow'),
    giftLv('npc'),
  ];
  const missing = progress();
  const blocked = claimGift('npc') === 0;
  META.st.met[unseen] = 0;
  drawBook();
  const zero = progress();
  flag('met', unseen);
  drawBook();
  const full = progress();
  const claimed = claimGift('npc') === 2;
  META.st.met[unseen] = 0;
  drawBook();
  return { missing, blocked, zero, full, claimed, kept: giftGot('npc'), total: ids.length };
});
const {missing, blocked, zero, full, claimed, kept, total} = strangers;
const partial = [`${total - 1}/${total}`, total - 1, String(Math.round((total - 1) * 100 / total)), 1];
bad('dem Strangers',JSON.stringify(missing)===JSON.stringify(partial)&&JSON.stringify(zero)===JSON.stringify(partial),strangers);
bad('qua Strangers',blocked&&claimed&&kept===2&&JSON.stringify(full)===JSON.stringify([`${total}/${total}`,total,'100',2]),strangers);
if (process.env.PICS) {
  for (const [width,height] of [[1280,720],[390,844],[360,640],[844,390],[850,700]]) {
    await p.setViewportSize({width,height});
    await p.evaluate(() => turnPage());
    await p.waitForFunction(() => [...$('ach').querySelectorAll('.tiles img')].every(img => !img.getAttribute('src').startsWith(LATER)));
    await p.screenshot({path:`book-strangers-${width}x${height}.png`});
  }
}
/* bộ đếm trong trận: đứng cách xa quái, đi bộ, vũ khí hạ quái; lưu giữa trận vẫn còn */
const w=await p.evaluate(()=>{const o={};META.st.gk={};META.st.metres=0;store.set({pet:'',pins:[]});newRun('samurai','drum');G.run.omens={};G.run.wave=3;startFight();W.spawnT=99;W.marks=[];W.foes=[];W.p.inv=99;const e=spawnFoe('cuongthi',300,0)||W.foes[0];for(let i=0;i<30;i++)step(1/60);o.xa=!W.near;W.foes[0].x=W.p.x+20;W.foes[0].y=W.p.y;step(1/60);o.gan=!!W.near;input.x=1;for(let i=0;i<60;i++)step(1/60);input.x=0;o.di=W.road>0;o.luu=['near','idle','road','smack'].every(k=>FROZEN.includes(k));for(let i=0;i<9;i++)spawnFoe('matroi',60,i*4);for(let i=0;i<400;i++){W.p.inv=9;step(1/60)}o.gk=Object.values(META.st.gk).reduce((a,b)=>a+b,0);return o});
bad('xa quai',w.xa&&w.gan,w);bad('di bo',w.di&&w.luu,w);bad('vu khi ha quai',w.gk>0,w);
/* Practice không được cộng vào huy hiệu */
const y=await p.evaluate(()=>{const k=META.st.kills,j=JSON.stringify(META.st.gk);chosen='samurai';openGym('katana');for(let i=0;i<300;i++)step(1/60);const pin=(G.run.pins||[]).length;leaveGym();return [META.st.kills===k,JSON.stringify(META.st.gk)===j,pin]}).catch(e=>['bo qua',e.message.slice(0,80)]);bad('practice',y[0]===true&&y[1]===true,y);
await p.close()};
const bam=async(k,w,h)=>{const p=await open(w,h),here=s=>p.evaluate(s=>{const e=document.querySelector(s);if(!e)return 0;const r=e.getBoundingClientRect();return r.left>=-1&&r.right<=innerWidth+1&&r.width>=40&&r.height>=40},s);
await p.evaluate(()=>{for(const a of ACH)META.seen[a.id]=3;for(const k in BOOK)META.seen['p_'+k]=2;META.st.kills=5000;META.st.boss={holy:1};META.st.foes={cuongthi:1200,matroi:40};META.st.hw={giong:9};META.st.met=Object.fromEntries(Object.keys(MEETS).slice(0,10).map(k=>[k,1]));META.st.it={pho:2};META.st.gk={katana:700};META.st.gl={katana:4};saveMeta();openStart()});
bad(k+' nut Book co so',await p.evaluate(()=>/1/.test($('start').querySelector('[data-act=book] b')?.textContent||'')));
await p.click('[data-act=ach]');await p.click('[data-info="a:fox"]');await p.waitForTimeout(80);bad(k+' bang huy hieu',await p.evaluate(()=>$('info').querySelectorAll('.trs>div').length===3&&!!$('info').querySelector('[data-claim=fox]')));const c0=await p.evaluate(()=>coins());await p.click('#info [data-claim=fox]');bad(k+' nhan trong bang',await p.evaluate(c=>coins()>c&&!$('info').hidden&&gotTier(achOf.fox)===1,c0));
await p.click('#info [data-pin=fox]');bad(k+' ghim trong bang',await p.evaluate(()=>pinList()[0]==='fox'&&!!$('ach').querySelector('.pinrow .med:not(.hole)')));await p.keyboard.press('Escape');await p.waitForTimeout(60);bad(k+' ve dung cho',await p.evaluate(()=>$('info').hidden&&!$('ach').hidden&&document.activeElement.dataset.k==='afox'),await p.evaluate(()=>document.activeElement.outerHTML.slice(0,90)));
await p.click('[data-claim="*"]');bad(k+' nhan het',await p.evaluate(()=>claimable()===0&&!$('ach').querySelector('[data-claim="*"]')));
await p.click('.pinrow');await p.waitForTimeout(80);bad(k+' bang ghim',await p.evaluate(()=>!$('pets').hidden&&$('ach').inert&&$('pets').querySelectorAll('.petl button').length>2&&$('pets').querySelector('.card').getBoundingClientRect().right<=innerWidth));await p.click('.petl button:not([aria-pressed=true])');bad(k+' ghim them',await p.evaluate(()=>pinList().length===2));await p.keyboard.press('Escape');await p.waitForTimeout(60);bad(k+' dong bang ghim',await p.evaluate(()=>$('pets').hidden&&!$('ach').inert&&!$('ach').hidden));
/* Book: bìa, từng trang, quà, quay lại bìa rồi ra màn chính */
await p.keyboard.press('Escape');await p.click('#start [data-act=book]');bad(k+' bia',await p.evaluate(()=>page==='top'&&$('ach').querySelectorAll('.bpages [data-page]').length===Object.keys(BOOK).length));
for(const q of await p.evaluate(()=>Object.keys(BOOK))){await p.click(`#ach [data-page=${q}]`);const r=await p.evaluate(()=>({p:page,over:$('ach').scrollWidth>innerWidth+1,n:/undefined|NaN/.test($('ach').innerHTML.replace(/data:[^"]+/g,''))}));bad(k+' trang '+q,r.p===q&&!r.over&&!r.n,r);bad(k+' tab nam trong man '+q,await here('.tabs [aria-pressed=true]'))}
await p.click('#ach [data-page=npc]');
const purseBefore=await p.evaluate(()=>coins());
const coinReward=p.locator('.pageCoins[data-gift=npc]');
const [coinBox,progressBox]=await Promise.all([coinReward.boundingBox(),p.locator('.pageProgress').boundingBox()]);
bad(k+' nut xu ben phai',coinBox?.x>=progressBox?.x+progressBox?.width&&coinBox.x+coinBox.width<=w);
if(process.env.PICS)await p.screenshot({path:`book-coins-${k}.png`});
await coinReward.click();
await p.waitForTimeout(60);
bad(k+' qua nua trang',await p.evaluate(before=>giftGot('npc')===1&&coins()-before===PAGE_COIN&&!$('info').hidden&&!$('ach').querySelector('.pageCoins[data-gift=npc]'),purseBefore));
await p.keyboard.press('Escape');
for(const [q,i] of [['foe','x:cuongthi'],['foe','x:kappa'],['hero','h:giong'],['hero','h:cuoi'],['gun','w:katana'],['item','i:pho'],['item','u:ta'],['npc','s:genie'],['mix','f:mix:2']]){const c=await p.evaluate(([q,i])=>{page=q;openBook();const e=$('ach').querySelector(`[data-info="${i}"]`);if(!e)return i==='u:ta'?1:0;e.click();const r=$('info').querySelector('.card').getBoundingClientRect(),t=$('info').innerHTML.replace(/data:[^"]+/g,''),ok=!$('info').hidden&&t.length>120&&!t.includes('undefined')&&!t.includes('NaN')&&r.right<=innerWidth+1&&r.left>=-1;closeInfo();return ok?1:t.slice(0,200)},[q,i]);bad(k+' bang '+i,c===1,c)}
await p.keyboard.press('Escape');bad(k+' ve bia',await p.evaluate(()=>page==='top'&&!$('ach').hidden));await p.keyboard.press('Escape');bad(k+' ve man chinh',await p.evaluate(()=>!$('start').hidden));
/* tạm dừng: thấy ghim, bấm vào chỉ xem được, không có nút */
await p.evaluate(()=>{G.manual=true;newRun('giong','drum');startFight();for(let i=0;i<30;i++)step(1/60);pauseGame(true)});await p.click('#pause [data-info="a:fox"]');bad(k+' ghim luc tam dung',await p.evaluate(()=>!$('info').hidden&&!$('info').querySelector('[data-pin],[data-claim]')));await p.close()};
await Promise.all([luat(),bam('may',1280,720),bam('dt',390,844),bam('ngang',844,390),bam('nho',360,640)]);console.log(errs);await b.close()})()
