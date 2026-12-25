const {chromium}=require('playwright');
(async()=>{
  const b=await chromium.launch();
  try {
    const p=await b.newPage(), errors=[];
    p.on('pageerror',e=>errors.push(e.stack));
    await p.goto(process.env.GAME_URL);
    await p.waitForTimeout(400);
    await p.evaluate(()=>{
      G.manual=true;G.mute=true;
      const ok=(c,msg)=>{if(!c) throw Error(msg)};
      newRun('giong','drum',3);
      const r=G.run;
      const gun=id=>({id,lv:2});
      r.weapons=['katana','sung','phao','bumer','bua','dan'].map(gun);
      rollOffers(r);openShop();
      openInfo('g:0');
      document.querySelector('[data-info="blind:0"]').click();
      document.querySelector('[data-blind="0"][data-donor="1"]').click();
      ok(r.weapons[0].chain[0]==='sung','Blind Date');
      for(let n=0;n<3;n++) blindFuse(0,1);
      ok(!blindFuse(0,1)&&r.weapons[0].chain.length===4,'cap');
      const w=r.weapons[0];wildRoll(w,w,{},0);
      ok(w.mut.length===3&&gunCopy(w).chain.length===4,'abomination');
      ok(goodRun(JSON.parse(JSON.stringify(r))),'save');
      closeInfo();startFight();W.p.inv=999;
      spawnFoe('chantinh',60,0);
      for(const id of BASE_GUNS) echoChain([id],0,0,0,1,{dot:1});
      for(const [a,b] of WILD_SECRET) wildFire({...gun(a),chain:[b],t:1},W.foes.at(-1),0,0,0,10,{w:a});
      for(let n=0;n<150;n++)step(1/60);
      ok(Number.isFinite(W.p.hp)&&W.shots.length<190,'fight');
      const prev=pearls();pearlPay(r,true);pearlPay(r,true);ok(pearls()===prev+1,'double pay');
      tally('pearls',300);
      for(let i=0;i<8;i++){
        flag('bazaar',i);
        r.black={i,lv:1,n:0,bank:0,gold:0,mask:0,hand:[],beat:0,t:0};
        const q=r.black;
        spawnFoe('chantinh',90,0);W.foes.at(-1).hp=1e6;
        for(let j=0;j<120;j++){blackStep(q,.05);blackDraw(q)}
        for(let lv=q.lv;lv<4;lv++)blackProgress(q,blackTask(q)[0],9999);
        ok(q.lv===4&&blackRank(i)===1&&goodRun(r)?.black.lv===4,'rank '+i);
      }
      const daily=goodRun({...r,daily:'2026-12-25'});
      ok(!daily?.black,'daily');
      G.phase='start';show('start');drawStart();blackTrade(0,'base');
      const next={};packBlack(next);ok(next.black?.lv===1,'reset');
      closeInfo();
      r.weapons=[{...gun('gay'),tp:gun('sung')}];r.black.i=0;openShop();
      openInfo('forbidden:');document.querySelector('[data-info="feed:0"]').click();document.querySelector('[data-absorb="0"]').click();
      blackAbsorb(0);ok(r.weapons[0].id==='sung'&&goodRun(r).black.fed==='gay','absorb');
      closeInfo();startFight();spawnFoe('chantinh',20,0);
      for(const [i,fed] of [[0,'gay'],[2,'durian'],[3,'sung'],[5,'dan'],[6,'phao']]) blackEcho({i,fed,echo:2},W.foes.at(-1),4,{black:1,dot:1});
      for(let n=0;n<100;n++)step(1/60);
      for(let i=0;i<8;i++){
        const s=newSpirit(i);
        for(let k=0;k<80;k++)bondUp(s);
        ok(s.bond===3,'bond '+i);
        spawnFoe('chantinh',60,0);
        for(let k=0;k<12;k++)spiritPulse(s,W.foes.at(-1),1,'gay');
      }
      for(const key in TEMPER_PAIR){
        const [a,b]=key.split(',').map(Number),g=gun('katana');
        spiritMerge(g,{soul:newSpirit(a)},{soul:newSpirit(b)});
        ok(g.soul.pair===key&&gunCopy(g).soul!==g.soul,'pair '+key);
      }
      const x=gun('nonla');x.joins=1;spiritMerge(x,x,gun('gay'));ok(x.soul,'living weapon');
      r.weapons=[x];ok(goodRun(r).weapons[0].soul,'saved soul');
      // Đường đi thật từ quầy chợ tới một trận rồi tải lại.
      closeInfo();openStart();delete META.st.bazaar[0];const before=pearls();
      document.querySelector('#start [data-info="market"]').click();
      document.querySelector('#info [data-info="baz:0"]').click();
      document.querySelector('[data-order=buy]').click();
      ok(pearls()===before-15&&blackOwn(0),'price');
      blackTrade(0,'buy');ok(pearls()===before-15,'double purchase');
      closeInfo();newRun('giong','drum',3);
      const rr=G.run;ok(rr.black.i===0,'equipped');
      rr.weapons=[{...gun('katana'),chain:['sung','phao'],soul:newSpirit(0),mut:[3],spinCount:5}];
      startFight();W.p.inv=500;W.spawnT=999;spawnFoe('chantinh',66,0);W.foes.at(-1).hp=1e5;
      for(let i=0;i<100;i++){step(.02);if(i%4===0)draw()}
      const copy=goodRun({...rr,fight:freezeFight()});
      ok(copy?.fight?.time>0&&copy.black.n>0&&copy.weapons[0].soul.shot>0,'continue');
      G.run=copy;startFight();thawFight(copy.fight);step(.02);draw();
      ok(W.time>=2&&W.guns[0].soul.shot>0,'resume');
      const invalid=goodRun({...rr,black:{...rr.black,i:88}});
      ok(invalid&&!invalid.black,'bad save');
      const old=pearls();for(const [extra,day] of [[{daily:'2026-12-25'},1],[{rush:{}},0],[{endless:true,wave:LAST+5},0]]){const run={...extra,wave:extra.wave??8};pearlPay(run,true,day);pearlPay(run,true,day)}
      ok(pearls()===old+6,'payouts');
      for(let i=0;i<8;i++){
        const q=copy.black={...rr.black,i,lv:4,soul:newSpirit(spiritKind[i]),fed:BASE_GUNS[i],echo:2};
        q.t=0;spawnFoe('chantinh',88,0);W.foes.at(-1).hp=5000;
        for(let j=0;j<60;j++){step(.02);if(j%20===0)draw()}
        ok(Number.isFinite(W.p.hp+q.t),'living '+i);
      }
      // Mở rộng bài kiểm tra qua từng đợt
    });
    if(process.env.PICS) for(const [width,height] of [[1280,720],[390,844],[360,640],[844,390],[850,700]]) {
      await p.setViewportSize({width,height});
      await p.evaluate(()=>{G.run.weapons=['katana','sung','phao','bumer','bua','dan'].map(id=>({id,lv:2}));openShop();openInfo('blind:0')});
      await p.waitForTimeout(300);
      await p.screenshot({path:'wild'+width+'.png'});
      await p.evaluate(()=>{closeInfo();G.run.black={...G.run.black,i:4,lv:4,soul:newSpirit(3)};delete G.run.black.fed;drawShop();document.querySelector('#shop [data-info="forbidden:"]').click()});
      await p.waitForTimeout(200);await p.screenshot({path:'feed'+width+'.png'});
      for(const name of ['home','baz']){
        await p.evaluate(name=>{closeInfo();G.phase='start';show('start');drawStart();if(name==='baz') openInfo('baz:4')},name);
        await p.waitForTimeout(250);await p.screenshot({path:name+width+'.png'});
      }
    }
    if(errors.length)throw Error(errors.join('\n'));
  } finally {await b.close()}
})()
