// Đợt 135, Class Act: mỗi tướng đúng một lớp, kỹ năng của lớp chỉ ra đúng lớp, 15 kỹ năng chạy thật, lưu giữa trận, màn chọn tướng lọc được
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[],bad=(n,c,x='')=>{if(!c)console.log('SAI',n,JSON.stringify(x))};const p=await b.newPage({viewport:{width:1280,height:720}});p.on('pageerror',e=>errs.push(e.stack.slice(0,300)));await p.goto(process.env.GAME_URL);await p.waitForTimeout(400);
const r=await p.evaluate(()=>{G.manual=true;const o={};
o.one=Object.keys(CHARS).filter(h=>Object.values(CLASSES).filter(q=>q.L.includes(h)).length!==1);o.bring=[...CLASSES.squad.L].filter(h=>!BRING[h]);o.three=Object.keys(CLASSES).filter(k=>classSkills(k).length!==3);
// lần chọn đầu luôn có một kỹ năng của lớp, không bao giờ ra của lớp khác
o.roll=[];for(const h in CHARS)for(let i=0;i<30;i++){newRun(h,'drum');syncHp(G.run);rollSkills(G.run);const L=G.run.choices.map(k=>SKILLS[k].cl).filter(Boolean);if(!L.length||L.some(c=>c!==classOf(h))||new Set(G.run.choices).size!==3)o.roll.push(h)}
const fight=(h,sk,moon)=>{newRun(h,'drum');G.run.omens={};G.run.wave=2;if(moon)G.run.moon=1;G.run.skills=sk;startFight();W.guns=[];W.spawnT=1e9;W.t=1e9;W.terra=[];return W.p},foe=(x,y,id='cuongthi',hp=1e6)=>{spawnFoe(id,x,y);const e=W.foes.at(-1);e.hp=e.hp0=hp;e.sp=.0001;return e},run=t=>{for(let i=0;i<t*60;i++)step(1/60)};
// In Your Face
let q=fight('giong',{crowd:3});for(let i=0;i<4;i++)foe(100+i*8,30*i);run(.1);W.p.inv=0;let h0=W.p.hp;Math.random0=Math.random;hurtMe(20);o.crowd=[W.cls.near,h0-W.p.hp];q=fight('giong',{});for(let i=0;i<4;i++)foe(100+i*8,30*i);run(.1);W.p.inv=0;h0=W.p.hp;hurtMe(20);o.crowd.push(h0-W.p.hp);
q=fight('giong',{shove:2});W.p.inv=99;let E=[0,1,2].map(i=>foe(70*Math.cos(i),70*Math.sin(i)));step(1/60);o.shove=[E.every(e=>e.hp<1e6),W.cls.shove>4];
q=fight('giong',{hug:3});W.p.hp=10;for(let i=0;i<200;i++){const e=foe(60,0);killFoe(e);W.foes=[]}o.hug=W.p.hp;q=fight('giong',{hug:3});W.p.hp=10;for(let i=0;i<200;i++){const e=foe(400,0);killFoe(e);W.foes=[]}o.hugFar=W.p.hp;
// Long Shot
const hit=(sk,x)=>{fight('robin',sk);const e=foe(x,0);W.s.crit=-1;hurtFoe(e,100,0,0,{});return Math.round(1e6-e.hp)};o.far=[hit({far:3},400),hit({far:3},100),hit({},400)];
q=fight('robin',{room:3});step(1/60);o.room=[W.cls.room];foe(60,0);step(1/60);o.room.push(W.cls.room);
q=fight('robin',{exit:3});W.p.inv=99;const go=()=>{const x=W.p.x;input.x=1;run(.5);input.x=0;return W.p.x-x};const a=go();foe(W.p.x+50,0);step(1/60);const c=go();o.exit=[a,c];
// Spellbound: nội tại nào cũng gọi spellOn
o.spell={};for(const [h,m] of [['thachsanh'],['gorgon'],['baba'],['zade'],['baba',1]]){q=fight(h,{glow:2,side:3},m);W.p.inv=99;E=[0,1,2,3,4].map(i=>foe(150*Math.cos(i),150*Math.sin(i)));let g=0;for(let i=0;i<60*12;i++){step(1/60);g=Math.max(g,classDmg())}o.spell[h+(m||'')]=[g,E.some(e=>e.burn>0||e.psn||e.shk>0||e.slow>0||e.bld||e.hp<1e6)]}
newRun('thachsanh','drum');const k0=kit(G.run).song;G.run.skills={fast:3};o.fast=[k0,kit(G.run).song];
// Squad Goals
o.team={};for(const [h,f] of [['xacuop','swarmDmg'],['piper','ratDmg'],['cuoi','treeDmg'],['charm','palDmg'],['ngokhong','cloneUp']]){newRun(h,'drum');const a=kit(G.run)[f]||0;G.run.skills={team:3};o.team[h]=[a,kit(G.run)[f]]}
o.bringK={};for(const h of CLASSES.squad.L){newRun(h,'drum');const f=BRING[h][0],a=kit(G.run)[f]||0;G.run.skills={bring:2};o.bringK[h]=[a,kit(G.run)[f],SKILLS.bring.t(2)]}
q=fight('piper',{moral:3});step(1/60);W.p.inv=0;h0=W.p.hp;hurtMe(30);o.moral=[helperOut(),h0-W.p.hp];q=fight('piper',{});step(1/60);W.p.inv=0;h0=W.p.hp;hurtMe(30);o.moral.push(h0-W.p.hp);
// Perfect Timing
q=fight('samurai',{beat:3});W.s.crit=-1;let n=0;for(let i=0;i<60*8;i++){step(1/60);if(beatOn())n++}o.beat=n/60;
q=fight('samurai',{miss:2});W.p.inv=0;W.bad.push({by:'matroi',x:-200,y:48,vx:300,vy:0,id:'luama',dmg:9,r:11,t:6});run(1.4);o.miss=[W.cls.miss>0,classDmg(),W.hits];
q=fight('samurai',{clean:3});foe(600,0);W.p.hp=10;run(8.2);o.clean=W.p.hp;
// lưu giữa trận
q=fight('samurai',{beat:2,clean:1});foe(600,0);run(2);const f=freezeFight();startFight();thawFight(f);o.save=[W.cls.beat>1.9,W.cls.clean>1.9];
// tướng không thuộc lớp thì không nhận sức mạnh, mỗi kỹ năng có hình và ba cấp
o.art=Object.keys(SKILLS).filter(k=>SKILLS[k].cl&&(!ART[SKILLS[k].ic]||SKILLS[k].v.length!==3));o.txt=Object.keys(SKILLS).filter(k=>SKILLS[k].cl).flatMap(k=>SKILLS[k].v.map(v=>SKILLS[k].t(v))).filter(t=>/NaN|undefined/.test(t));return o});
bad('moi tuong mot lop',!r.one.length&&!r.bring.length&&!r.three.length,[r.one,r.bring,r.three]);bad('boc ky nang',!r.roll.length,r.roll);bad('crowd',r.crowd[0]===4&&r.crowd[1]<r.crowd[2],r.crowd);bad('shove',r.shove.every(Boolean),r.shove);bad('hug',r.hug>30&&r.hugFar===10,[r.hug,r.hugFar]);bad('far',r.far[0]===Math.round(r.far[2]*1.25)&&r.far[1]===r.far[2],r.far);bad('room',r.room[0]===1&&r.room[1]===0,r.room);bad('exit',r.exit[1]>r.exit[0]*1.4,r.exit);
for(const h in r.spell)bad('phep '+h,Math.abs(r.spell[h][0]-.25)<1e-6&&r.spell[h][1],r.spell[h]);bad('fast',Math.abs(r.fast[1]/r.fast[0]-.7)<1e-6,r.fast);for(const h in r.team)bad('team '+h,r.team[h][1]>r.team[h][0]*1.39,r.team[h]);for(const h in r.bringK)bad('bring '+h,r.bringK[h][1]>r.bringK[h][0],r.bringK[h]);bad('moral',r.moral[0]&&r.moral[1]<r.moral[2],r.moral);bad('beat',Math.abs(r.beat-2.2)<.1,r.beat);bad('miss',r.miss[0]&&r.miss[1]===.2&&!r.miss[2],r.miss);bad('clean',r.clean===14,r.clean);bad('luu',r.save.every(Boolean),r.save);bad('hinh chu',!r.art.length&&!r.txt.length,[r.art,r.txt]);
// màn chọn tướng: lọc ở mọi cỡ, phím mũi tên chỉ đi trong lớp
for(const [w,h] of [[1280,720],[390,844],[360,640],[844,390],[850,700]]){await p.setViewportSize({width:w,height:h});const s=await p.evaluate(async()=>{G.manual=false;for(const k in CHARS)META.own[k]=1;store.set({char:'giong'});clsOn='';openMenu();const vis=e=>e&&e.offsetParent!==null,o=[],nav=()=>vis($('menu').querySelector('.clsn'));const turn=()=>[...$('menu').querySelectorAll('[data-cls]')].filter(vis);o.push(turn().length);let all=0;for(const k of Object.keys(CLASSES)){const b=nav()?$('menu').querySelector(`.clsn [data-cls=${k}]`):$('menu').querySelector('.clsq');b.click();const L=[...$('menu').querySelectorAll('[data-char]')].map(e=>e.dataset.char);all+=L.length;if(clsOn!==k||!L.every(h=>classOf(h)===k)||!L.includes(chosen))o.push([k,clsOn,L])}
 dispatchEvent(new KeyboardEvent('keydown',{code:'ArrowRight'}));const c=classOf(chosen);openInfo('cl:'+c);const t=$('info').querySelectorAll('.tlist>div').length;closeInfo();const over=document.documentElement.scrollWidth>innerWidth||$('menu').scrollWidth>$('menu').clientWidth+1;return{o,all,c,t,over,n:Object.keys(CHARS).length}});bad('loc '+w,s.o.length===1&&s.all===s.n&&s.c==='time'&&s.t===3&&!s.over,s)}
if(errs.length)console.log('SAI loi',errs);console.log('xong');await b.close()})();
