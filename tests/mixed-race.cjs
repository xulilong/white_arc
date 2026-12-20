// A local-only match using the shipped client and authoritative room service.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const {endpoint}=require('../build/server.cjs');
(async()=>{
 const server=endpoint('');await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 let browser;
 try{
  browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader','--disable-background-timer-throttling']});
  const errors=[],url='http://127.0.0.1:'+server.address().port+'/';
  async function enter(sport){
   const page=await browser.newPage({viewport:{width:852,height:393},hasTouch:true});
   page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(16000);
   await page.addInitScript(sport=>localStorage.setItem('whitearc-save-1',JSON.stringify({sport,joined:true,stars:[0,0,0],schoolDone:true,
    avatar:sport==='ski'?'woman':'man',nick:sport==='ski'?'小雪':'白山',audio:false,board:2,lead:'left'})),sport);
   // Observe actual rival geometry, not just the waiting-room label.
   await page.route(url,async route=>{
    const response=await route.fetch();
    const body=(await response.text()).replace('initGuide();initLobby();',
     'window.rivalTest=()=>[mode,multi.room?.phase,rivals[0]?.sport,followers[0].root.visible,!!followers[0].body.geometry.userData.skiParts];initGuide();initLobby();');
    await route.fulfill({response,body})
   });
   await page.goto(url);
   for(const id of ['careAccept','hubQuickRace','matchRace','careYes'])await page.click('#'+id);
   return page
  }
  const players=await Promise.all(['snowboard','ski'].map(enter));
  await Promise.all(players.map(async(page,i)=>{
   await page.waitForFunction(()=>window.rivalTest?.()[3]);
   const [,phase,other,visible,skis]=await page.evaluate(()=>rivalTest());
   assert.deepEqual([phase,other,visible,skis],['race',i?'snowboard':'ski',true,!i])
  }));
  assert.deepEqual(errors,[]);console.log('Two live clients matched, raced and rendered each other with the correct equipment OK')
 }finally{await browser?.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
