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

const source=fs.readFileSync('src/upgrade.js','utf8');
function launch(plain=false){
 const ui={},pending=[],installed=[];
 const $=id=>ui[id]??={style:{},querySelector(){return $('cancel')},addEventListener(){},
  showModal(){this.open=true},close(){this.open=false}};
 const ctx=vm.createContext({$,initialRig:{prefix:{},plain},canUnzip:!plain,launchDone:false,
  arcFiles:{legacy:'legacy',moves:'moves',quick:'quick'},
  loadMotion(file){return new Promise((resolve,reject)=>pending.push({file,resolve,reject}))},
  swapRig(data){installed.push(data)}
 });
 vm.runInContext(source.slice(0,source.indexOf('// Keep downloading optional art')),ctx);
 return {ui,pending,installed,wait:ctx.waitForMoves}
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
 console.log('Terrain streaming, view seeking, delayed start, cancellation, retry and legacy launch OK')
})().catch(error=>{console.error(error);process.exitCode=1});
