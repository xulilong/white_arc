// Exercise the shipped Pages UI and storage in an isolated browser. The two
// test-only helpers skip the long slopes, not the HUD or the parking logic.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:844,height:390},hasTouch:true});
  p.setDefaultTimeout(20000);
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.route('**/*',r=>{
   const u=new URL(r.request().url());
   if(u.hostname!=='xulilong.github.io'||!u.pathname.startsWith('/white_arc/'))return r.abort();
   const file=path.resolve('docs',u.pathname.slice('/white_arc/'.length)||'index.html');
   if(!file.startsWith(path.resolve('docs')+path.sep)||!fs.existsSync(file))return r.abort();
   if(!file.endsWith('/game.js'))return r.fulfill({path:file});
   const js=fs.readFileSync(file,'utf8').replace('care.watch(()=>',`globalThis.rideQA={
    get s(){return state},get mode(){return mode},get stay(){return savedLodge()},
    approach(d){
     extendJourney(d);
     Object.assign(state,{d,x:centerAt(d),t:26,locals:[0,0,0,0,0,0],speed:14,hearts:2,energy:20,stop:false});
     rebuild();drawNow=true
    },
    dock(){
     for(let i=0;i<2400&&state.parking;i++)step(state,blank(),DT)
    }
   };care.watch(()=>`);
   return r.fulfill({contentType:'application/javascript',body:js})
  });
  await p.addInitScript(()=>{
   const k='whitearc-save-1:/white_arc/';
   if(!localStorage.getItem(k))localStorage.setItem(k,JSON.stringify({joined:true,stars:[0,0,0],avatar:'woman',nick:'test',audio:false}))
  });
  const tap=id=>p.locator('#'+id).tap();
  await p.goto('https://xulilong.github.io/white_arc/?test');
  await tap('careAccept');await tap('hubAdventure');
  await p.waitForFunction(()=>globalThis.rideQA?.mode==='run');
  await p.evaluate(()=>rideQA.approach(301));
  await p.waitForSelector('#roadStop:visible');await p.keyboard.press('Enter');
  await p.waitForSelector('#visit-person1:visible');await p.keyboard.press('ArrowRight');await p.keyboard.press('Enter');
  assert.equal(await p.evaluate(()=>rideQA.s.errand?.id),1);
  await p.evaluate(()=>rideQA.approach(1490));
  await tap('roadStop');await p.waitForFunction(()=>rideQA.s.parking);
  await p.evaluate(()=>rideQA.dock());await tap('visit-enter');
  await tap('visit-tea');await tap('visit-bread');
  const read=()=>p.evaluate(()=>{const s=rideQA.s;return [s.d,s.speed,s.hearts,s.healed,s.energy,s.errand?.id]});
  const stay=await read();assert.deepEqual(stay.slice(0,4),[1600,0,3,1]);assert(stay[4]>=50);
  await tap('visit-save');await p.waitForSelector('#hubAdventure:visible');await p.reload();
  await p.waitForSelector('#hubAdventure:visible,#careAccept:visible');
  if(await p.locator('#careAccept').isVisible())await tap('careAccept');
  await tap('hubAdventure');await p.waitForSelector('#visit-depart:visible');
  assert.deepEqual(await read(),stay);assert(await p.evaluate(()=>rideQA.s.visit.returning));
  await tap('visit-depart');await p.waitForFunction(()=>rideQA.s.d>1600&&!rideQA.stay);
  assert.deepEqual(errors,[]);console.log('Pages keyboard, touch, pause, save, reload and departure OK')
 }finally{await browser.close()}
})().catch(e=>{console.error(e.stack);process.exitCode=1})
