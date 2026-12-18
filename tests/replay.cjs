'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const code=fs.readFileSync('src/input.js','utf8'),nodes={},poses=[];
const context=vm.createContext({
 online:()=>false,DT:1/120,mix:(a,b,u)=>a+(b-a)*u,clockT:0,
 mode:'pause',prior:0,save:{detail:'low'},$:(id)=>nodes[id]??={style:{setProperty(){}}},
 heads(){},syncAudio(){},updateAudio(){},ui(){},vis(){},clearParticles(){},hideOpponents(){},cameraFollow(s){poses.push(s)},
 animatePlayer(){},snowFX(){},renderer:{render(){}},scene:{},cam:{}
});
const run=c=>vm.runInContext(c,context);
run(code.slice(code.indexOf('let clip=[]'),code.indexOf('function play(computer=')));
run('for(let i=0;i<120*180;i++)remember({t:i*DT,d:i/8,x:2,yawSpin:i*.05,air:0,fall:0})');
assert.equal(run('clip.length'),960);
const start=run('atPose(0).d');
assert.equal(start,(21600-960)/8);
for(const hz of [30,60,90,120,144])for(const rate of [1,.5,.25]){
 run('watch();reviewRate='+rate+';drawReview(0)');
 const past=poses.length;
 run('for(let i=0;i<'+hz+';i++)drawReview(1/'+hz+')');
 assert.equal(poses.length-past,hz);
 for(let i=0;i<hz;i++){
  const s=poses[past+i];
  assert(Math.abs(s.d-start-(i+1)*15*rate/hz)<1e-8);
  assert(Math.abs(s.yawSpin-.4*s.d)<1e-8)
 }
}
nodes.scrub.oninput({target:{value:500}});run('drawReview(.02)');
assert.equal(poses.at(-1).d,start+959/16);
const before=poses.length;
run('drawReview(.03)');assert.equal(poses.length,before);
nodes.rewind.onclick();run('drawReview(.02)');assert.equal(poses.at(-1).d,start);
console.log('3-minute replay ring, subframe motion at 30–144 Hz, three speeds, seek, pause and rewind OK')
// An old star remains valid after many overwrites. Switching to it may not
// steal the end of the ride, replace the seed, or corrupt a later recording.
run(`let features=[{kind:'viaduct',d:72}],rebuilt=0,drawNow=false;
function rebuild(){rebuilt++}
clip=[];clipHead=0;
for(let i=0;i<14400;i++)remember({t:i*DT,d:i/8,starAt:i>=720?6:0,starName:'雪浪追光'});
features=[{kind:'guest',d:1800}];chooseHighlight(true)`);
assert.equal(run('atPose(0).t'),1);
assert.equal(run('atPose(clip.length-1).t'),8.5);
assert.equal(run('features[0].kind'),'viaduct');
run('chooseHighlight(false)');
assert.equal(run('features[0].kind'),'guest');
assert.equal(run('atPose(clip.length-1).d'),14399/8);
run('chooseHighlight(true);chooseHighlight(false);clip=[];clipHead=0;remember({t:0,d:0})');
assert.equal(run('focusReel'),null);
assert.equal(run('rebuilt'),4);
console.log('Protected highlight, two-minute wrap, scene restore, switching and new ride OK')
