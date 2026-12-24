// Đợt 127: phần khó thêm của map và Danger lớn dần theo wave; Boss Rush, truyện và Home and Away giữ thang riêng; số trong mô tả khớp số trong code
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.route(/googleapis/,r=>r.abort());await p.goto(process.env.GAME_URL);
const r=await p.evaluate(()=>{G.manual=true;const bad=[],ok=(v,t)=>{if(!v)bad.push(t)};
 const at=(w,f)=>{G.run.wave=w;return f()},near=(a,b)=>Math.abs(a-b)<1e-9;
 for(const d of [0,3,5]){newRun('giong','woods',d);const T=[0,1,2,3,4,5,6,7].map(w=>at(w,()=>{const t=tough(G.run);return [t.hp,t.dmg,t.crowd,mapUp(MAPS.woods.hp),mapUp(MAPS.woods.dmg)]}));
  for(let i=0;i<5;i++)for(let w=1;w<8;w++)ok(T[w][i]>=T[w-1][i]-1e-9,`danger ${d} cột ${i} giảm ở wave ${w+1}`);
  ok(T[7][3]>T[0][3]*1.2,'map khó phải nặng dần '+d);if(d>0)ok(T[7][0]>T[0][0]*1.1,'Danger phải nặng dần '+d);if(d===0)ok(T.every(t=>near(t[0],1)&&near(t[1],1)&&(t[2]===1||t[2]===1.2)),'Danger 0 không được cộng thêm');
  ok(near(at(7,()=>tough(G.run).crowd)/at(6,()=>tough(G.run).crowd),d<3?1.2:1.2*1.355/1.33),'wave 8 phải đông hơn '+at(7,()=>tough(G.run).crowd));ok(near(at(4,()=>tough(G.run).hp),d?1.2+.12*d:1),'wave 5 là mức gốc '+d)}
 newRun('giong','drum',0);ok(near(at(0,()=>mapUp(MAPS.drum.hp)),MAPS.drum.hp),'map dễ thì giữ nguyên');
 // chế độ khác không đổi theo wave
 newRush('giong');const q=G.run.wave;ok(!plain(G.run),'Boss Rush có thang riêng');G.run.wave=q;playTall(0);ok(!plain(G.run),'Tall Tales có thang riêng');newRun('giong','drum',0);ok(plain(G.run),'ván thường');
 // máu trùm
 newRun('giong','drum',0);G.run.wave=LAST;G.run.omens={};startFight();ok(W.boss&&near(W.bossHp,CFG.bossHp*1.3*MAPS.drum.bhp),'máu trùm '+W.bossHp);
 // quả bí nổ ra tia lửa: ít hơn ở đầu ván, và không có chỗ nào quanh nó luôn an toàn hay luôn dính
 const burst=w=>{newRun('giong','drum',0);G.run.wave=w;G.run.omens={};startFight();W.guns=[];W.foes=[];W.bad=[];spawnFoe('bingo',200,0);const e=W.foes[0];hurtFoe(e,1e6);return [W.bad.length,W.bad.map(s=>+Math.atan2(s.vy,s.vx).toFixed(3)).join(),W.bad[0]?.dmg/e.dmg]};
 const A=burst(2),A2=burst(2),B=burst(5);ok(A[0]===4,'bí đầu ván '+A[0]);ok(B[0]===6,'bí cuối ván '+B[0]);ok(A[1]!==A2[1],'hướng tia lửa phải đổi');ok(near(A[2],.5),'sát thương tia '+A[2]);
 newRun('thumb','drum',0);G.run.wave=5;G.run.omens={};startFight();W.guns=[];W.foes=[];W.bad=[];spawnFoe('cuongthi',W.p.x,W.p.y);hopOn(W.foes[0]);ok(!!W.ride,'Rule of Thumb phải cưỡi được');spawnFoe('bingo',W.p.x+40,W.p.y);hurtFoe(W.foes[0],1e6);ok(!W.bad.length,'bí bị giẫm vẫn nổ');spawnFoe('bingo',W.p.x+300,W.p.y);hurtFoe(W.foes.find(e=>!e.dead),1e6);ok(W.bad.length===6,'bí ở xa phải nổ '+W.bad.length);
 // wave 4 có tinh anh nên chưa ra Dokkaebi
 newRun('giong','drum',3);G.run.wave=3;G.run.omens={};startFight();W.guns=[];const seen=new Set();for(let i=0;i<2600;i++){W.p.hp=W.s.hp;W.t=9;W.spawnT=0;W.foes=W.foes.slice(-3);step(1/40);for(const m of W.marks)seen.add(m.id)}ok(!seen.has('dokk'),'Dokkaebi ra sớm');ok(seen.has('bingo'),'wave 4 vẫn có bí');
 // số trong câu mô tả
 const num=(id,re)=>+(CHARS[id].desc+' '+CHARS[id].bad).match(re)?.[1];
 ok(num('robin',/Every (\d+) gems/)===CHARS.robin.k.gold,'Robin: số ngọc');ok(+CHARS.robin.tal[0][1].match(/(\d+) gems/)[1]===CHARS.robin.k.gold+CHARS.robin.tal[0][2].k.gold,'Robin: tài năng');
 for(const id of Object.keys(CHARS)){const m=CHARS[id].bad.match(/−(\d+)% (weapon )?damage/);if(m)ok(near(+m[1]/100,-(CHARS[id].st.dmg||0)),'phần trăm sát thương của '+id);const h=CHARS[id].bad.match(/−(\d+) max HP/);if(h)ok(+h[1]===-(CHARS[id].st.hp||0),'máu của '+id);const s=CHARS[id].bad.match(/−(\d+)% (?:move )?speed/);if(s)ok(near(+s[1]/100,-(CHARS[id].st.spd||0)),'tốc độ của '+id)}
 return bad});
console.log(r.length||errs.length?'SAI '+JSON.stringify([r,errs]):'ok');await b.close()})();
