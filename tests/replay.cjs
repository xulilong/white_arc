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
run('remember({drive:.7,skiArc:.6,turnLoad:.35,rollOver:0});remember({drive:-.1,skiArc:-.2,turnLoad:.3,rollOver:.26})');
assert(Math.abs(run('replayPose(.5).drive')-.3)<1e-8);
assert.equal(run('replayPose(.5).rollOver'),0);
assert(Math.abs(run('replayPose(.5).skiArc')-.2)<1e-8);
run('clip=[];clipHead=0');
run('for(let i=0;i<120*180;i++)remember({t:i*DT,d:i/8,x:2,yawSpin:i*.05,air:0,fall:0})');
assert.equal(run('clip.length'),2401);
const start=run('atPose(0).d');
assert.equal(start,(21600-2401)/8);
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
assert.equal(poses.at(-1).d,start+2400/16);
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
assert.equal(run('atPose(0).t'),0);
assert.equal(run('atPose(clip.length-1).t'),20);
assert.equal(run('features[0].kind'),'viaduct');
run('chooseHighlight(false)');
assert.equal(run('features[0].kind'),'guest');
assert.equal(run('atPose(clip.length-1).d'),14399/8);
run('chooseHighlight(true);chooseHighlight(false);clip=[];clipHead=0;remember({t:0,d:0})');
assert.equal(run('focusReel'),null);
assert.equal(run('rebuilt'),4);
console.log('Protected highlight, two-minute wrap, scene restore, switching and new ride OK')

for(const [event,end,first] of [[4,39,0],[30,100,18],[32,33,13],[4,9,0]]){
 run(`clip=[];clipHead=0;
 for(let i=0;i<=${end*120};i++)remember({t:i*DT,d:i*.2,starAt:i>=${event*120}?${event}:0,starName:'落稳',finished:i===${end*120}});
 chooseHighlight(true)`);
 assert.equal(run('atPose(0).t'),first);
 assert.equal(run('atPose(clip.length-1).t'),first+Math.min(20,end));
 assert(run('clip.every((f,i)=>!i||Math.abs(f.t-clip[i-1].t-DT)<1e-6)'));
 run('chooseHighlight(false)');
 assert.equal(run('atPose(clip.length-1).t'),end)
}
console.log('20 s early, centred and late highlights, short ride and final frame OK');

// A short pre-rescue star can still be selected, but it should not replace
// the full 20 s ending as the default export.
run('clip=[];clipHead=0;for(let i=0;i<=2400;i++)remember({rescueLedger:{at:80},t:11+i*DT,d:80+i/10})');
assert.equal(run('preferHighlight()'),false);
run('chooseHighlight(true)');assert.equal(run('atPose(clip.length-1).t'),9);
run('chooseHighlight(false)');assert.equal(run('atPose(clip.length-1).t'),31);

let downloads=0,released=0;
Object.assign(context,{
 Blob,clearTimeout(){},setTimeout(){},URL:{createObjectURL(){return 'blob:replay'}},
 document:{createElement(){return {click(){downloads++}}}},
 MediaRecorder:class{
  static isTypeSupported(){return true}
  start(){this.state='recording'}
  stop(){this.state='inactive';this.ondataavailable({data:new Blob(['test'])});this.onstop()}
 }
});
context.renderer.domElement={captureStream(){return {getTracks:()=>[{stop(){released++}}]}}};
run("$('review').classList={add(){},remove(){}};mode='pause';watch();reviewRate=.25");
nodes.saveClip.onclick();nodes.reviewRate.onclick();nodes.scrub.oninput({target:{value:990}});nodes.playback.onclick();
assert(run('rolling&&reviewRate===1&&cursor===0'));
run('drawReview(0);for(let i=0;i<599;i++)drawReview(1/30)');
assert.equal(downloads,0);
run('drawReview(1/30)');
assert.equal(downloads,1);assert.equal(poses.at(-1).d,320);
nodes.saveClip.onclick();nodes.saveClip.onclick();
assert.equal(downloads,1);assert.equal(released,2);assert.equal(run('webVideo'),null);
console.log('Post-rescue selection, original-speed recording through final pose, cancellation and release OK');
