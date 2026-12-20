// Play the published build with a fresh browser profile and no external traffic.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const path=require('node:path');
async function check(browser,touch,ski=false){
 const page=await browser.newPage({hasTouch:touch,viewport:touch?{width:667,height:375}:{width:1200,height:675}});
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.route('**/*',request=>{
  const u=new URL(request.request().url());
  if(u.hostname==='helper.test')return request.fulfill({contentType:'application/javascript',body:'throw Error("browser helper")'});
  const file=path.resolve('docs',u.pathname.slice(1)||'index.html');
  if(u.hostname!=='whitearc.test'||!file.startsWith(path.resolve('docs')+path.sep))return request.abort();
  return request.fulfill({path:file})
 });
 await page.goto('https://whitearc.test/');
 if(touch){
  // Exercise a real muted cross-origin error before the entry tap.
  const event=await page.evaluate(()=>new Promise(resolve=>{
   window.addEventListener('error',e=>resolve([e.message,e.filename,e.lineno]),{once:true});
   const script=document.createElement('script');
   script.src='https://helper.test/overlay.js';document.head.append(script)
  }));
  assert.deepEqual(event,['Script error.','',0]);
  assert.equal(errors.shift(),'browser helper')
 }
 const click=id=>page.click('#'+id),step=n=>page.waitForFunction(n=>
  document.querySelector('#liveTitle').textContent.includes(n+' / 5')&&!document.querySelector('#coachLive').hidden,n);
 await click('careAccept');await page.fill('#alias','雪里走');
 await page.click('[data-avatar=woman]');await page.click(ski?'[data-sport=ski]':'[data-foot=left]');
 if(touch)await click('quickFit');else for(let i=0;i<3;i++)await click('apply');
 await click('apply');await step(1);
 if(ski)assert.match(await page.innerText('#liveHint'),/蹬杖/);
 assert.equal(await page.locator('#jump:visible,#charge:visible,#butter:visible').count(),0);
 if(touch){
  const pad=await page.locator('#pad').boundingBox();
  const x=pad.x+pad.width/2,y=pad.y+pad.height/2,r=pad.width*.43;
  const push=async()=>{await page.mouse.move(x,y);await page.mouse.down();await page.mouse.move(x,y-r)};
  await push();await step(2);await page.mouse.move(x+r,y);await step(3);await page.mouse.up();
  await click('skipFirst');await page.waitForSelector('#hub');await page.reload();await page.waitForSelector('#hub');
  assert.equal(await page.innerText('#classroomName'),'继续首滑');
  if(ski){
   await page.click('[data-ride=snowboard]');await step(1);
   assert.doesNotMatch(await page.innerText('#liveHint'),/蹬杖/);
   await click('skipFirst');await page.click('[data-ride=ski]');
   await page.waitForSelector('[data-ride=ski][aria-pressed=true]');
   await click('locker');await page.click('#rackTabs [data-col="2"]');
   assert.match(await page.innerText('#gearGrid'),/公园双翘/);
   await page.click('#gearGrid button[data-idx="2"]');await click('apply');
   await page.reload();await page.waitForSelector('[data-ride=ski][aria-pressed=true]');
   assert.match(await page.getAttribute('#locker','title'),/公园双翘/)
  }
  await click('classroom');await step(3);await push();
  await page.waitForSelector('#pad[data-gesture="←"]');
  await page.mouse.move(x-r,y);await step(4);await page.mouse.move(x,y+r);
  await step(5);await page.mouse.up();
  await page.waitForSelector('#jump:visible');
  await push();await page.waitForSelector('#jump[data-gesture]');await page.mouse.up();
  const jump=await page.locator('#jump').boundingBox();
  await page.mouse.move(jump.x+jump.width/2,jump.y+jump.height/2);await page.mouse.down();
  await page.waitForFunction(()=>document.querySelector('#liveHint').textContent.includes('准备落地'));
  await page.mouse.up();await page.waitForSelector('#finishLearn')
 }else{
  const k=page.keyboard;
  await k.down('w');await step(2);await k.up('w');
  await k.down('Shift');await k.down('a');await step(3);await k.up('a');
  await k.down('d');await step(4);await k.up('d');await k.up('Shift');
  await k.down('s');await step(5);await k.up('s');
  await k.down('w');await page.waitForFunction(()=>document.querySelector('#liveHint').textContent.includes('蓄力'));await k.up('w');
  await k.down('Space');await page.waitForFunction(()=>document.querySelector('#liveHint').textContent.includes('飞出跳台'));
  await k.up('Space');await page.waitForSelector('#finishLearn')
 }
 assert.equal(await page.innerText('#finishTitle'),'首滑完成');
 if(touch){
  await click('finishLearn');await page.waitForSelector('#butter:visible');
  await page.waitForFunction(label=>document.querySelector('#liveTitle').textContent.includes(label),ski?'压转':'平花');
  assert.match(await page.innerText('#liveTitle'),/进阶练习.*1 \/ 3/);
  await click('pause');assert.equal(await page.innerText('#restartLabel'),'从头练习');
  await click('pauseRestart');await step(1);
  assert.equal(await page.locator('#jump:visible').count(),0)
 }else{
  await click('finishNext');await page.waitForSelector('body.hunting:not(.firstRide)')
 }
 assert.deepEqual(errors,[]);await page.close()
}
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader']});
 try{await check(browser,true);await check(browser,false);await check(browser,true,true)}finally{await browser.close()}
 console.log('First ride through both creation paths, saved turn, advanced practice and adventure OK')
})().catch(e=>{console.error(e);process.exitCode=1});
