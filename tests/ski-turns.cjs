'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const file=f=>path.join(__dirname,'..',f),read=f=>fs.readFileSync(file(f),'utf8');
const T=new Function(read('vendor/three.arc.min.js')+';return THREE')();
const packed=fs.readFileSync(file('docs/static/compat.bin'));
const unpack=new Function(read('src/unpack.js')+';return readMotion')();
const rig=unpack(packed.buffer.slice(packed.byteOffset,packed.byteOffset+packed.length));
// Use the production mesh and solver without a GPU. Capture the actual joint
// endpoints at the IK boundary, without adding test data to the runtime rig.
const rider=read('src/rider.js').split('let rideMat=shader')[0];
const {pose,run}=new Function('T','initialRig',[
 read('src/motion.js'),rider,
 'const V=T.Vector3,actor=new T.Mesh(),clockT=0;',
 read('src/ski.js'),
 `const bend=skiBend,joints=[];
 skiBend=(a,b,...args)=>{const mid=bend(a,b,...args);joints.push({a,b,mid});return mid};
 function pose(s,woman){
  joints.length=0;
  const skis=poseSkier(s,false,xyz,clrs,woman);
  const hip=joints[0].b.clone().lerp(joints[2].b,.5);
  return {hip,skis,legs:[joints[0],joints[2]],xyz}
 }
 function run(steer){
  alpineMode=true;matchType='free';setTrack(1);
  const s=fresh();s.speed=15;s.d=8;s.x=centerAt(8)+4;
  const frames=[];
  for(let i=0;i<320;i++){
   const x=steer(i/120);
   step(s,{...blank(),x,edge:!!x});frames.push({...s})
  }
  return frames
 }
 return {pose,run}`
].join('\n'))(T,rig);
const long=run(t=>t<.95?-1:t<2.14?1:0);
const short=run(t=>Math.sign(Math.sin(t*6.6))*.52);
for(const woman of [false,true]){
 for(const frames of [long,short]){
  let prior;
  for(const s of frames){
   const {hip,legs,skis,xyz}=pose(s,woman);
   assert(Number.isFinite(hip.length())&&!s.fall);
   if(prior){
    assert(hip.distanceTo(prior)<.085,'pelvis snapped on edge change');
    assert(Math.abs(hip.y-prior.y)<.052,'vertical pop');
   }
   prior=hip;
   if(frames===short)assert(hip.y>.57,'short turns must stay compact');
   for(const {hand,pole,len,rotation} of skis){
    assert(hand.y+len*pole.y>=0,'pole tip below snow');
    assert(Math.abs(rotation.elements[0]-Math.cos(s.edge*63*Math.PI/180))<1e-6);
    for(const {mid} of legs){
     const v=mid.clone().sub(hand),t=Math.min(len,Math.max(0,v.dot(pole)));
     assert(v.addScaledVector(pole,-t).length()>.13,'pole hitting knee')
    }
   }
   if(s.t>.75&&Math.abs(s.skiArc)>.98){
    assert(hip.x*Math.sign(s.edge)>.59&&hip.y<.53,'missing deep carve');
    const outside=s.edge<0?1:0,extension=j=>legs[j].a.distanceTo(legs[j].b);
    assert(extension(outside)>extension(1-outside)+.12,'outside leg must extend');
    assert(xyz.every(Number.isFinite))
   }
  }
 }
 // A still from a replay must not depend on the preceding rendered pose.
 const a=pose(long[110],woman).xyz.slice();
 pose(long[231],woman);
 assert.deepEqual(pose(long[110],woman).xyz,a)
}
console.log('Both ski rigs: loaded arcs, compact crossovers, pole clearance and deterministic seeking OK');
