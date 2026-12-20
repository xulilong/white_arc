// Exercise the same touch and keyboard controls as the player in the published build.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
async function check(browser,touch){
 const p=await browser.newPage({hasTouch:touch,viewport:touch?{width:852,height:393}:{width:1200,height:675}});
 const errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 await p.route('**/*',r=>{
  const u=new URL(r.request().url()),file=path.resolve('docs',u.pathname.slice(1)||'index.html');
  return u.hostname==='whitearc.test'&&file.startsWith(path.resolve('docs')+path.sep)?r.fulfill({path:file}):r.abort()
 });
 await p.addInitScript(sport=>localStorage.setItem('whitearc-save-1:'+location.pathname,JSON.stringify({sport,joined:true,stars:[0,0,0],avatar:'man',nick:'小雪',audio:false,schoolDone:true})),process.argv.includes('--ski')?'ski':'snowboard');
 const tap=id=>p.locator('#'+id).click(),hint=text=>p.waitForFunction(t=>document.querySelector('#liveHint').textContent.includes(t),text);
 const ready=()=>p.waitForFunction(()=>document.querySelector('#liveTitle').textContent.includes('轮到你'));
 async function jump(n){
  const keys=['Space',...({.5:['e'],1:['c'],1.5:['Shift','e'],2:['Shift','c'],3:['Shift','c','e']})[n]];
  if(touch){
   const j=await p.locator('#jump').boundingBox();
   await p.mouse.move(j.x+j.width/2,j.y+j.height/2);await p.mouse.down();
   await p.waitForSelector('#turnTrack');
   const rail=await p.locator('#turnTrack').boundingBox();
   const goal=await p.innerText('#turnCard .aim');
   const dx=goal===n*360+'°'?rail.width:j.width*.53;
   await p.mouse.move(j.x+j.width/2+(n===.5?dx:-dx),j.y+j.height/2);
   await p.waitForFunction(n=>document.querySelector('#turnCard .picked')?.innerText===n*360+'°',n)
  }else for(const key of keys)await p.keyboard.down(key);
  await hint('现在松手');
  if(touch)assert.match(await p.innerText('#turnMsg'),/现在松手/);
  if(touch)await p.mouse.up();else for(const key of keys)await p.keyboard.up(key);
  await p.waitForSelector('#drillGo')
 }
 await p.goto('https://whitearc.test/');await tap('careAccept');await tap('hubGuide');
 await tap('coachPractice');await ready();await tap('watchMove');
 assert.equal(await p.innerText('#coachAction'),'接着练');
 await tap('coachList');await tap('coachTabs button:nth-child(9)');await tap('airHelp');
 assert.match(await p.innerText('#flightCard'),/1.48 秒/);await tap('airClose');await tap('spinPick button:first-child');
 await tap('coachPractice');await ready();await tap('watchMove');await tap('coachPractice');await ready();
 for(const n of [.5,1,1.5,2,3]){
  if(touch&&n===3){
   await jump(1);assert.match(await p.innerText('#liveHint'),/转了 360°/);
   await tap('drillGo');await ready()
  }
  await jump(n);assert((await p.innerText('#liveHint')).includes(n*360+'° 落稳'));
  await tap('drillGo');await p.waitForSelector('#academy');
  if(n<3){await tap('coachPractice');await ready()}
 }
 assert.match(await p.innerText('#coachTitle'),/后空翻/);
 await tap('coachBack');await p.waitForSelector('#hub');assert.deepEqual(errors,[]);await p.close()
}
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader']});
 try{for(const touch of [true,false])await check(browser,touch);console.log('Guided practice, replay, tier changes, touch and keyboard landings OK')}
 finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
