// Headless Pages build. No request leaves the browser's local test harness.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:844,height:390},hasTouch:true});
  const errors=[],external=[],sent=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.route('**/*',r=>{
   const u=new URL(r.request().url());
   if(u.href==='https://events.example.org/api/collect'){
    if(r.request().method()==='POST')sent.push(r.request().postDataJSON());
    return r.fulfill({status:204,headers:{'access-control-allow-origin':'*','access-control-allow-headers':'content-type','access-control-allow-methods':'POST'}})
   }
   if(u.hostname!=='xulilong.github.io'||!u.pathname.startsWith('/white_arc/')){external.push(u.href);return r.abort()}
   const file=path.resolve('docs',u.pathname.substring('/white_arc/'.length)||'index.html');
   if(!file.startsWith(path.resolve('docs')+path.sep)||!fs.existsSync(file))return r.abort();
   if(file.endsWith('/index.html')){
    const html=fs.readFileSync(file,'utf8').replace(/<meta name="whitearc-collector"[^>]*>/,'');
    return r.fulfill({contentType:'text/html',body:html.replace('</title>','</title><meta name="whitearc-collector" content="https://events.example.org">')})
   }
   if(file.endsWith('/game.js')){
    const js=fs.readFileSync(file,'utf8').replace('care.watch(()=>','globalThis.rideQA={get s(){return state},get mode(){return mode},stats:webStats};care.watch(()=>');
    return r.fulfill({contentType:'application/javascript',body:js})
   }
   return r.fulfill({path:file})
  });
  await p.addInitScript(()=>localStorage.setItem('whitearc-save-1:/white_arc/',JSON.stringify({joined:true,stars:[0,0,0],avatar:'man',nick:'private-name',audio:false})));
  const tap=id=>p.locator('#'+id).tap({timeout:20000});
  await p.goto('https://xulilong.github.io/white_arc/?test=private-query');
  if(await p.locator('#rideAgree').count())assert(!await p.locator('#rideAgree').isChecked());
  await tap('careAccept');await p.waitForSelector('#hubAdventure.showTap');
  assert.equal(await p.innerText('#hubAdventure .launchTag'),'开滑');
  const modes=await p.locator('#plazaModes button').evaluateAll(btns=>btns.map(b=>b.offsetWidth));
  assert.equal(modes.length,3);assert.equal(new Set(modes).size,1);
  await p.locator('#hubAdventure .launchTag').tap();await p.waitForFunction(()=>rideQA.mode==='run');
  await tap('pause');await tap('back');await p.waitForSelector('#hubAdventure');
  assert.equal(await p.locator('#hubAdventure.showTap').count(),0);
  await tap('prefs');await tap('statsOpen');
  assert.equal(sent.length,0);assert.equal(await p.locator('#statsExport').count(),0);
  await tap('statsChange');await tap('settingsDone');await tap('hubAdventure');
  const crash=async(hearts,d)=>p.evaluate(d=>{
   Object.assign(rideQA.s,{d,x:0,stop:false,rescueReady:false,fall:0,safe:0,speed:10,hunt:'slide',huntStage:3,gap:.01,huntTime:8});
  },d).then(()=>p.waitForFunction(n=>rideQA.s.hearts===n,hearts));
  if(process.env.WA_QA_OUT)await p.locator('#finishNext').waitFor({state:'visible',timeout:160000});
  else {await crash(2,1192);await crash(1,1193);await crash(0,1194)}
  await tap('finishReplay');await tap('live');await tap('finishRescue');
  await crash(0,1195);await tap('finishNext');await tap('pause');await tap('back');
  await p.waitForTimeout(1600);
  const rows=sent.flatMap(b=>b.events);
  assert(sent.length&&sent.every(b=>b.platform==='html'&&b.events.length<=16));
  const count=key=>rows.filter(r=>r.event===key).length;
  for(const key of ['wa_open','wa_offer','wa_rescue','wa_again','wa_exit'])assert.equal(count(key),1,key);
  assert.deepEqual(rows.filter(r=>r.event==='wa_result').map(r=>r.rescued),[0,1]);
  assert.deepEqual(rows.filter(r=>r.event==='wa_start').map(r=>r.first),[1,0]);
  assert.equal(count('wa_loss'),4);
  assert(!/private-name|private-query/.test(JSON.stringify(sent)));
  const n=sent.length;
  await tap('prefs');await tap('careOpen');await tap('careGuard');await tap('careDone');
  await p.locator('#statsOpen').waitFor({state:'detached',timeout:3000});
  await tap('settingsDone');await tap('hubAdventure');await tap('pause');await tap('back');
  await p.waitForTimeout(1200);assert.equal(sent.length,n);
  assert(!await p.evaluate(()=>Object.keys(localStorage).some(k=>k.includes(':events-2'))));
  assert.deepEqual(external,[]);assert.deepEqual(errors,[]);
  if(process.env.WA_QA_OUT)fs.writeFileSync(process.env.WA_QA_OUT,JSON.stringify(sent));
  console.log('Mobile Pages opt-in, anonymous events, replay, rescue, restart, guard and opt-out OK',rows.length)
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
