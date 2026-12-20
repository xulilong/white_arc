'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const script=fs.readFileSync('src/boot.js','utf8');
const ids=[...fs.readFileSync('src/ui/boot.html','utf8').matchAll(/id="([^"]+)"/g)].map(m=>m[1]);
function load(){
 const ui=Object.fromEntries(ids.map(id=>[id,{
  style:{},dataset:{},hidden:id==='bootAgain',textContent:'',
  setAttribute(k,v){this[k]=String(v)},hasAttribute(k){return k.slice(5) in this.dataset}
 }]));
 let timer=null;
 const listeners={};
 const env={
  document:{getElementById:id=>ui[id]},window:{addEventListener(name,fn){listeners[name]=fn}},performance:{now:()=>0},
  setTimeout(fn,ms){assert.equal(ms,12000);return timer=fn},
  clearTimeout(ref){if(ref===timer)timer=null}
 };
 vm.runInNewContext(script,env);
 return {ui,env,tick:()=>timer?.(),error:listeners.error}
}
const {ui,env,tick}=load();
env.bootProgress(42.7,'滑手');
assert.equal(ui.bootNumber.textContent,42);
assert.equal(ui.loadingBar.style.width,'42%');
assert.equal(ui.loadline['aria-valuenow'],'42');
tick();assert(!ui.bootAgain.hidden);
env.bootProgress(65,'滑手');assert(ui.bootAgain.hidden);
env.bootProgress(4,'兼容模式');assert.equal(ui.loadingBar.style.width,'65%');
env.bootProgress(100,'就绪');tick();assert(ui.bootAgain.hidden);
assert.equal(ui.loadingBar.style.width,'100%');assert.equal(ui.bootNumber.textContent,100);
env.bootInterrupted();assert(!ui.bootAgain.hidden);env.bootRestored(true);assert(ui.boot.hidden);
const failed=load();failed.env.bootFailure('连接中断');failed.env.bootProgress(100,'就绪');failed.tick();
assert.equal(failed.ui.boottext.textContent,'连接中断');assert(!failed.ui.bootAgain.hidden);
const opaque={message:'Script error.',filename:'',lineno:0,colno:0,error:null};
const mobile=load();
mobile.error(opaque);mobile.env.bootProgress(65,'滑手');mobile.error(opaque);
assert.equal(mobile.ui.bootNumber.textContent,65);assert(mobile.ui.bootAgain.hidden);
mobile.tick();assert(!mobile.ui.bootAgain.hidden);
mobile.env.bootProgress(100,'就绪');assert(mobile.ui.bootAgain.hidden);
for(const detail of [{filename:'static/game.js'},{lineno:1},{colno:8},{error:Error()},{message:'Unexpected token'}]){
 const game=load();game.error({...opaque,...detail});
 assert.match(game.ui.boottext.textContent,/启动失败/);assert(!game.ui.bootAgain.hidden)
}
console.log('Loading progress, stall recovery, context restoration and interrupted fetch OK');
