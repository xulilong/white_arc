'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');

// The camera must be able to skip to any segment, scrub backward and return
// from a flyover. Snow spray cannot change the random sequence for the trees.
const terrain=fs.readFileSync('src/terrain.js','utf8');
const stages=vm.createContext({
 courseStyle:"ride",mapID:1,TOTAL:930,seed:15,chunks:[],lowQuality:true,
 mode:'run',cam:{aspect:2},sky:{material:{uniforms:{sunYaw:{value:0}}}},sectorOf:id=>id>>3,
 makeSection(from,to){
  stages.seed=(1664525*stages.seed+1013904223)>>>0;
  stages.chunks.push({from,to,group:{},layout:stages.seed})
 }
});
const run=code=>vm.runInContext(code,stages);
run(terrain.slice(terrain.indexOf('const mountainAir='),terrain.indexOf('function shader(')));
run(terrain.slice(terrain.indexOf('let sectionSeed='),terrain.indexOf('function rebuild(')));
run('sectionMap=mapID;sectionStart=-80;sectionSeed=123;buildThrough(225);showTerrain(0)');
assert.equal(stages.chunks.length,4);
assert.equal(stages.seed,15);
run('seed=999;showTerrain(740)');
assert.equal(stages.seed,999);
assert(stages.chunks.some(ch=>ch.from===880&&ch.group.visible));
run('showTerrain(0)');
assert.equal(stages.chunks.filter(ch=>ch.group.visible).length,3);
run('showTerrain(930,true)');
const layout=stages.chunks.map(ch=>ch.layout);
run('sectionStart=-80;sectionSeed=123;chunks.length=0;buildThrough(TOTAL+140)');
assert.deepEqual(stages.chunks.map(ch=>ch.layout),layout);
run('sectionStart=-80;chunks.length=0;mapID=2;showTerrain(740,true)');
assert.equal(stages.chunks.length,0);
// Every district has a complete lighting profile. Framing a tall screen
// moves the sun toward the centre and the lobby clears the last slope.
assert.equal(run('districtAir.length'),16);
for(let id=0;id<128;id++){
 stages.mapID=id;
 assert(run('showTerrain(95,true);mountainAir.every(t=>Number.isFinite(t)&&t>=0&&t<=1)'));
}
run("cam.aspect=.47;mapID=70;showTerrain(84)");
assert(run("mountainAir[3]===1&&sky.material.uniforms.sunYaw.value<.2"));
assert(run("mode='ready';showTerrain(0);mountainAir.every(t=>t===0)"));

// Simulate a slow connection, a failed response and an HD image overtaking
// the preview. These images must never become required launch dependencies.
{
 const timers=new Map(),images=[];
 const env=vm.createContext({
  PI:Math.PI,T:{CanvasTexture:class{dispose(){this.disposed=true}}},
  Image:class{constructor(){images.push(this)}},
  setTimeout(fn,ms){timers.set(ms,fn);return ms},clearTimeout(ms){timers.delete(ms)},
  document:{createElement(){return {toDataURL:()=>'data:sky',getContext:()=>({
   fillRect(){},createLinearGradient:()=>({addColorStop(){}})
  })}}}
 });
 vm.runInContext(terrain.slice(terrain.indexOf('function openingTexture('),terrain.indexOf('const skyImg=')),env);
 const sky=env.openingTexture('sky?v=x',false);
 timers.get(1800)();
 assert.equal(sky.image.src,'data:sky');
 images[0].onload();assert.equal(sky.image,images[0]);assert(sky.disposed);
 const tree=env.openingTexture('tree?v=x',true);
 images[1].onerror();assert(tree.image);assert(!timers.has(1800));
 const retry=timers.get(1200);timers.clear();retry();
 assert.equal(images[1].src,'tree?v=x&retry=1');
 images[1].onerror();assert.equal(timers.size,0);
 const original=env.openingTexture('pine?v=y',true);
 timers.get(1800)();original.image='HD';images[2].onload();assert.equal(original.image,'HD');
 console.log('Delayed and missing textures, bounded retry and late HD ordering OK')
}

const source=fs.readFileSync('src/upgrade.js','utf8');
function launch(plain=false){
 const ui={},pending=[],installed=[];
 const $=id=>ui[id]??={style:{},parentElement:{},querySelector(){return $('cancel')},addEventListener(){},
  showModal(){this.open=true},close(){this.open=false}};
 const ctx=vm.createContext({$,initialRig:{prefix:{},plain},canUnzip:!plain,launchDone:false,
  arcFiles:{legacy:'legacy',moves:'moves',quick:'quick'},
  loadMotion(file){return new Promise((resolve,reject)=>pending.push({file,resolve,reject}))},
  swapRig(data){installed.push(data)}
 });
 vm.runInContext(source.slice(0,source.indexOf('// Keep downloading optional art')),ctx);
 return {ui,pending,installed,wait:ctx.waitForMoves,ctx}
}
// Exercise the real lobby entry point and the shipped factories. No document,
// network or script tag is available once the rider data has been delivered.
function adventure(){
 const game=launch(),{ctx}=game,runs=[],errors=[];
 const engine=fs.readFileSync('docs/static/game.js','utf8');
 vm.runInContext(engine.slice(engine.indexOf('function whiteArcEncounters('),engine.indexOf('const plainMotion=')),ctx);
 const lobby=fs.readFileSync('src/lobby.js','utf8');
 vm.runInContext(lobby.slice(lobby.indexOf('function startAdventure('),lobby.indexOf('function weeklyLink(')),ctx);
 Object.assign(ctx,{wayside:null,attempts:0,broken:false,console:{error:(msg,e)=>errors.push(e)},
  installTrailArt(factory){
   ctx.attempts++;
   if(ctx.broken)throw Error('terrain initialization');
   ctx.wayside=factory({}).wayside
  },closePanel(){},play(){runs.push(ctx.adventureChoice)}
 });
 return {...game,runs,errors}
}
const tick=()=>new Promise(resolve=>setImmediate(resolve));
(async()=>{
 const rider=launch();
 let started=0;
 const start=()=>started++;
 assert(rider.wait(start));assert(rider.wait(start));assert.equal(rider.pending.length,1);
 rider.ui.cancel.onclick();
 rider.pending.shift().resolve('full');await tick();
 assert.equal(started,0);assert(!rider.wait(start));assert.deepEqual(rider.installed,['full']);
 const reconnect=launch();
 assert(reconnect.wait(start));
 reconnect.pending.shift().reject();await tick();
 assert.equal(reconnect.pending[0].file,'quick');reconnect.pending.shift().reject();await tick();
 assert.equal(started,0);assert(!reconnect.ui.retryMoves.hidden);
 reconnect.ui.retryMoves.onclick();reconnect.ui.retryMoves.onclick();
 assert.equal(reconnect.pending.length,1);
 reconnect.pending.shift().resolve('retry');await tick();
 assert.equal(started,1);assert(!reconnect.ui.moveWait.open);
 assert.deepEqual(reconnect.installed,['retry']);
 const legacy=launch(true);assert(legacy.wait(start));assert.equal(legacy.pending[0].file,'legacy');
 legacy.pending.shift().resolve('plain');await tick();
 assert.equal(started,2);assert.deepEqual(legacy.installed,['plain']);
 const a=adventure();
 a.ctx.startAdventure();a.ctx.startAdventure();
 assert.equal(a.ctx.attempts,0);
 a.pending.shift().resolve('poses');await tick();
 assert.equal(a.runs.length,1);assert.equal(a.runs[0].resumeBreak,true);
 a.ctx.startAdventure({fresh:true});
 assert.equal(a.runs[1].resumeBreak,false);assert.equal(a.ctx.attempts,1);
 const b=adventure();
 b.ctx.broken=true;b.ctx.startAdventure({weekly:5});
 b.pending.shift().resolve('poses');await tick();
 assert.equal(b.runs.length,0);assert.equal(b.errors[0].message,'terrain initialization');
 assert.match(b.ui.moveStatus.textContent,/初始化失败/);assert(b.ui.moveMeter.parentElement.hidden);
 b.ui.cancel.onclick();b.ui.retryMoves.onclick();
 assert.equal(b.ctx.attempts,1);assert.equal(b.runs.length,0);
 b.ctx.startAdventure({weekly:7});b.ctx.broken=false;
 b.ui.retryMoves.onclick();b.ui.retryMoves.onclick();
 assert.equal(b.runs.length,1);assert.equal(b.runs[0].weekly,7);
 assert.equal(b.runs[0].resumeBreak,false);assert(!b.ui.moveWait.open);
 console.log('Bundled trail, lodge entry, fresh start, cancellation and weekly retry OK');
 console.log('Terrain streaming, view seeking, delayed start, cancellation, retry and legacy launch OK')
})().catch(error=>{console.error(error);process.exitCode=1});
