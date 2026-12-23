// slow frames
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];const c=await b.newContext({viewport:{width:844,height:390},deviceScaleFactor:3});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto(process.env.GAME_URL);await p.waitForTimeout(400);
const o=await p.evaluate(()=>{G.manual=true;newRun('tam','drum');draw();const w=[cv.width],f=ms=>{for(let i=0;i<90;i++)easeOff(ms);draw();w.push(cv.width)};f(16);f(50);f(34);f(20);G.sharp=0;lagWas=0;f(33.3);f(33.3);f(33.3);return w});
if(o.join()!=='1688,1688,1266,844,844,1266,1688,1688')console.log('SAI',o);console.log(o.join(),errs);await b.close()})()
