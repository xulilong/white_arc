'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const file=f=>path.join(__dirname,'..',f),read=f=>fs.readFileSync(file(f),'utf8');
const T=new Function(read('vendor/three.arc.min.js')+';return THREE')();
const rider=read('src/rider.js'),terrain=read('src/terrain.js');
// Drive the actual shared geometry without a GPU or an instrumented app.
const math=new Function(read('src/motion.js')+';return {mix,smooth}')();
const make=new Function('T','lowQuality','alpineMode','math',[
 'const scene=new T.Scene(),dust=null,heightAt=d=>-d*.19;',
 'const {mix,smooth}=math;',
 terrain.slice(terrain.indexOf('function attr('),terrain.indexOf('const sky=new T.Mesh')),
 rider.slice(rider.indexOf('function makeSnowFan('),rider.indexOf('const snowFan=makeSnowFan()')),
 'const fan=makeSnowFan();return {fan,mesh:scene.children[0]}'
].join('\n'));
for(const mobile of [false,true])for(const ski of [false,true]){
 const {fan,mesh}=make(T,mobile,ski,math),geo=mesh.geometry;
 const {position,plume}=geo.attributes;
 const run=(fps,dir,landing=0)=>{
  fan.reset();assert(!mesh.visible);
  for(let i=0;i<=fps;i++){
   fan.update({speed:20,t:i/fps,landing},1/fps,0,20*i/fps,0,dir,true,.92);
   assert(geo.drawRange.count<=geo.index.count);
   assert.equal(geo.attributes.position,position)
  }
  assert(mesh.visible&&geo.drawRange.count>0);
  assert(position.array.every(Number.isFinite)&&plume.array.every(Number.isFinite));
  const sides=new Set();
  for(let i=0;i<geo.drawRange.count/6;i++)sides.add(Math.sign(position.getX(i*4)));
  assert.deepEqual(sides,landing?new Set([-1,1]):new Set([dir]));
  return geo.drawRange.count
 };
 const left=run(30,-1),right=run(60,1);
 assert(Math.abs(left-right)<=6,'frame rate must not change spray density');
 run(30,1,1);
 const paused=position.array.slice();
 fan.update({},0,0,20,0,1,true,1);
 assert.deepEqual(position.array,paused);
 for(let i=0;i<24;i++)fan.update({},1/30,0,21+i/2,0,1,false,0);
 assert(!mesh.visible,'a jump must let the previous plume dissipate');
 fan.reset();fan.update({},1/30,0,87,0,1,true,1);
 fan.update({},1/30,0,106,0,1,true,1);
 assert(!mesh.visible,'never draw a plume across a seek')
}
console.log('Single and twin tracks, 30/60 fps spray, impact, freeze, air and seek OK');

// Read back the actual cross-sections, including widths on either side of
// a carve-to-skid transition. The trailing half must keep its old profile.
const cuts=new Function('T',[
 read('src/motion.js'),
 'const scene=new T.Scene(),dust=null,pxh=720,glowMat={uniforms:{pixel:{}}},lowQuality=true,rand=()=>.4;let pivotX,pivotZ;',
 terrain.slice(terrain.indexOf('function attr('),terrain.indexOf('const sky=new T.Mesh')),
 rider.slice(rider.indexOf('const snowN='),rider.indexOf('const aim=new V()')),
 `matchType='free';setTrack(1);
 return (ski,options={},fps=60)=>{
  clearParticles();alpineMode=ski;
  const s=Object.assign(fresh(),{speed:18,d:16,edge:.97,slip:.026,yaw:.3},options);
  snowFX(s,1/fps,false);
  s.d+=s.speed/fps;snowFX(s,1/fps,false);
  const width=j=>Math.hypot(ribbon[j]-ribbon[j+3],ribbon[j+2]-ribbon[j+5]);
  const result={width:width(0),exitWidth:width(6),count:trackN,profile:scuff[0]};
  s.d+=s.speed/fps;s.slip=1.23;snowFX(s,1/fps,false);
  result.transition=[width(12),width(18),scuff[4],scuff[6]];
  const n=trackN;s.air=.2;s.d+=.2;snowFX(s,1/fps,false);
  s.air=0;s.d+=.2;snowFX(s,1/fps,false);result.airGap=trackN-n;
  return result
 }`
].join('\n'))(T);
for(const fps of [30,60]){
 const arc=cuts(false,{},fps),fast=cuts(false,{boostFX:1},fps);
 assert.equal(arc.count,1);assert.equal(arc.airGap,0);
 assert(arc.width>.035&&arc.width<.06);assert.equal(fast.width,arc.width);
 assert(cuts(false,{powder:true},fps).width<.075);
 assert(cuts(false,{ice:true},fps).width<arc.width);
 assert.equal(arc.transition[0],arc.exitWidth);assert(arc.transition[1]>arc.width*3);
 assert.deepEqual(arc.transition.slice(2),[0,1]);
 const skis=cuts(true,{},fps);
 assert.equal(skis.count,2);assert.equal(skis.profile,-1);assert.equal(skis.airGap,0)
}
console.log('Board cut, powder and ice, boost, skidding, lift-off and unchanged twin grooves OK');
