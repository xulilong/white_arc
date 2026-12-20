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
