'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const script=fs.readFileSync('src/care.js','utf8'),minute=60000;
const makeClock=vm.runInNewContext(script+'\nmakePlayClock');
const clock=makeClock(null,'day1');
clock.advance(0,'day1',true,30);
clock.advance(12*minute,'day1',false,30);
clock.advance(57*minute,'day1',true,30);
assert.equal(clock.meter.used,12*minute);
clock.advance(75*minute,'day1',true,30);
assert.equal(clock.meter.used,30*minute);
assert(clock.meter.pending);
const restored=makeClock(clock.meter,'day2');
assert.equal(restored.meter.used,0);
assert(restored.meter.pending);
restored.meter.pending=false;
restored.advance(10,'day2',true,15);
restored.advance(15*minute+9,'day2',true,15);
assert(!restored.meter.pending);
restored.advance(15*minute+10,'day2',true,15);
assert(restored.meter.pending);
assert.equal(makeClock({day:'day1',used:-1,elapsed:Infinity},'day1').meter.elapsed,0);

const db=new Map(),store={getItem:k=>db.get(k)||null,setItem:(k,v)=>db.set(k,v)};
function session(storage=store){
 const ui={},events={},state={paused:false,defer:false};
 let now=0,running=false,interval;
 function el(id){
  return ui[id]??={id,hidden:true,dataset:{},lastElementChild:{},setAttribute(k,v){this[k]=v},
   showModal(){this.open=true},close(){this.open=false},focus(){},querySelectorAll(){return []},addEventListener(){}}
 }
 el('careRadio');
 const env={document:{hidden:false,getElementById:el,addEventListener:(k,f)=>events[k]=f},
  window:{addEventListener:(k,f)=>events[k]=f},location:{pathname:'/white_arc/index.html',reload(){}},
  localStorage:storage,performance:{now:()=>now},bootTimer:0,watchDownload(){},clearTimeout(){},
  setInterval(f){interval=f},setTimeout(){}};
 const care=vm.runInNewContext(script+'\nmakeSnowCare()',env);
 care.enter(()=>{running=true;care.watch(()=>state);interval()});
 return {ui,care,state,events,env,get running(){return running},tick(ms){now+=ms;interval()}}
}
(async()=>{
 const one=session();assert(!one.running);assert(!db.size);
 one.ui.careDecline.onclick();assert(!one.running);assert(!db.size);
 one.ui.careYes.onclick();one.ui.careGuard.onclick();assert(!db.size);
 one.ui.careAccept.onclick();assert(one.running);assert(one.care.guarded);
 assert.equal(await one.care.allowRoom(true),false);
 const two=session();assert(two.running);assert(two.care.guarded);
 two.state.defer=true;two.tick(15*minute);assert(two.ui.careRadio.hidden);
 two.state.defer=false;two.tick(1);assert(!two.ui.careRadio.hidden);
 two.care.settings();two.ui.careGuard.onclick();two.ui.careDone.onclick();
 const refused=two.care.allowRoom(true);two.ui.careNo.onclick();assert(!await refused);
 const joined=two.care.allowRoom(true);two.ui.careYes.onclick();assert(await joined);
 const solo=two.care.allowRoom(true,true);two.ui.careNo.onclick();assert(!await solo);
 assert(await two.care.allowRoom(true));
 const pair=two.care.allowRoom(true,true);two.ui.careYes.onclick();assert(await pair);
 two.care.settings();two.ui.careWithdraw.onclick();two.ui.careYes.onclick();
 assert(!session().running);
 one.tick(minute);assert(!session().running,'clock must not re-consent');
 const blocked=session({getItem(){throw Error()},setItem(){throw Error()}});
 blocked.ui.careAccept.onclick();assert(blocked.running);assert(!blocked.ui.careStorage.hidden);
 console.log('Entry, refusal, guard, clock, race deferral, networking consent and withdrawal OK')
})().catch(e=>{console.error(e);process.exitCode=1});
