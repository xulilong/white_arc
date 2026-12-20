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
const {cuts,roll}=new Function('T','assert',[
 read('src/motion.js'),
 'const scene=new T.Scene(),dust=null,pxh=720,glowMat={uniforms:{pixel:{}}},lowQuality=true,rand=()=>.4;let pivotX,pivotZ;',
 terrain.slice(terrain.indexOf('function attr('),terrain.indexOf('const sky=new T.Mesh')),
 rider.slice(rider.indexOf('const snowN='),rider.indexOf('const aim=new V()')),
 `matchType='free';setTrack(1);
 const imprint=streakGeom.attributes.imprint;
 const width=j=>Math.hypot(ribbon[j]-ribbon[j+3],ribbon[j+2]-ribbon[j+5]);
 function cuts(ski,options={},fps=60){
  clearParticles();alpineMode=ski;
  const s=Object.assign(fresh(),{speed:18,d:16,edge:.97,turnLoad:.96,slip:.026,yaw:.3},options);
  snowFX(s,1/fps,false);
  s.d+=s.speed/fps;snowFX(s,1/fps,false);
  const result={width:width(0),exitWidth:width(6),count:trackN,profile:imprint.getX(0),pressure:imprint.getY(0)};
  s.d+=s.speed/fps;s.slip=1.23;snowFX(s,1/fps,false);
  result.transition=[width(12),width(18),imprint.getX(4),imprint.getX(6),imprint.getY(4),imprint.getY(6)];
  const n=trackN;s.air=.2;s.d+=.2;snowFX(s,1/fps,false);
  s.air=0;s.d+=.2;snowFX(s,1/fps,false);result.airGap=trackN-n;
  return result
 }
 // Sample the same physical turn at two render rates. Check every shared
 // endpoint, including a full reversal with no frame exactly on flat.
 function roll(fps){
  clearParticles();alpineMode=false;
  const s=Object.assign(fresh(),{d:16,x:centerAt(16),speed:13}),samples=[];
  snowFX(s,0,false);
  for(let i=0;i<312;i++){
   const x=i<108?.97:i<216?-.97:0;
   step(s,{...blank(),edge:!!x,x});
   if((i+1)%(120/fps))continue;
   snowFX(s,1/fps,false);
   const j=(trackN-1)*4;
   if(j>0){
    assert.deepEqual(imprint.array.slice(j*2-4,j*2),imprint.array.slice(j*2,j*2+4));
    assert.deepEqual(ribbon.slice(j*3-6,j*3),ribbon.slice(j*3,j*3+6))
   }
   if((i+1)%4===0)samples.push(imprint.getY(j+2))
  }
  assert(!s.fall);return samples
 }
 // Cut through a 256 m origin change at exactly one billion metres.
 // The previous edge sample must still meet the next one after shifting.
 matchType='adventure';setTrack(1);
 for(const ski of [false,true]){
  clearParticles();alpineMode=ski;
  const s=Object.assign(fresh(),{speed:18,d:worldSpan-.52,edge:.97,turnLoad:.96,slip:.026,yaw:.3});
  for(let i=0;i<3;i++){snowFX(s,1/60,false);s.d+=.3}
  const n=ski?2:1;
  assert.equal(trackN,n*2);
  for(let j=0;j<n;j++){
   assert(width(12*j)>.05);
   for(let k=0;k<6;k++)assert(Math.abs(ribbon[12*j+6+k]-ribbon[12*(n+j)+k])<.0001)
  }
  assert(Math.abs(ribbon[2]+track.position.z+worldSpan)<2);
  assert(Math.abs(ribbon[1]+track.position.y-heightAt(worldSpan))<1)
 }
 matchType='free';setTrack(1);clearParticles();
 return {cuts,roll}`
].join('\n'))(T,assert);
for(const fps of [30,60]){
 const arc=cuts(false,{},fps),fast=cuts(false,{boostFX:1},fps);
 assert.equal(arc.count,1);assert.equal(arc.airGap,0);
 const flat=cuts(false,{edge:0},fps),light=cuts(false,{edge:.27,turnLoad:.22},fps);
 const medium=cuts(false,{edge:.6,turnLoad:.5},fps),opposite=cuts(false,{edge:-.97},fps);
 assert.equal(flat.pressure,0,'flat base must not cut even with residual load');
 assert(light.pressure>0&&light.pressure<medium.pressure&&medium.pressure<arc.pressure);
 assert(light.width<medium.width&&medium.width<arc.width&&arc.width<.14);
 assert(arc.width>1.8*light.width&&arc.pressure>.9,'loaded groove must stand out');
 assert(cuts(false,{turnLoad:0},fps).pressure<arc.pressure);
 assert.equal(opposite.pressure,-arc.pressure);assert(Math.abs(opposite.width-arc.width)<1e-5);
 assert.deepEqual(fast,arc,'boost alone should not change a cut');
 const powder=cuts(false,{powder:true},fps),ice=cuts(false,{ice:true},fps);
 assert(powder.width>arc.width&&powder.width<.18);
 assert(ice.width<arc.width&&ice.pressure<arc.pressure);
 assert.equal(arc.transition[0],arc.exitWidth);assert(arc.transition[1]>arc.width*3);
 assert.deepEqual(arc.transition.slice(2),[0,1,arc.pressure,0]);
 const skis=cuts(true,{},fps);
 assert.equal(skis.count,2);assert.equal(skis.profile,-1);assert.equal(skis.airGap,0)
}
const trace=roll(30);
assert.deepEqual(roll(60),trace);
assert(trace[26]>.85&&trace[53]<-.85&&Math.abs(trace.at(-1))<.001);
assert(trace.slice(27,35).some(p=>Math.abs(p)<.16),'the groove must unload between edges');
console.log('Loaded cuts, edge reversal, powder and ice, skids, lift-off and twin grooves OK');

// Two vertices centimetres apart must not collapse into the same float
// when a whole range is millions of metres away from the original lodge.
const terrainFrame=new Function('T',[
 terrain.slice(terrain.indexOf('function attr('),terrain.indexOf('const sky=new T.Mesh')),
 terrain.slice(terrain.indexOf('const depthBase='),terrain.indexOf('const chunks=')),
 'return {Batch,depthBase}'
].join('\n'))(T);
for(const d of [1e9-80,1e9,2**32,1e12,Math.ceil(1e9/4480)*4480]){
 const x=2075218.0625,y=-d*.16+.011,z=-d-.21875;
 const original=[x,y,z,x+.027,y+.018,z-.035];
 for(const isRoad of [true,false]){
  const mesh=new T.Mesh(new T.BufferGeometry()),road=isRoad?[x,18,0,0,x,18,0,0]:null;
  terrainFrame.Batch.anchor(mesh,original.slice(),road);
  const pos=mesh.geometry.attributes.position.array;
  for(let i=0;i<6;i++)assert(Math.abs(pos[i]+mesh.position.getComponent(i%3)-original[i])<.001);
  if(isRoad){
   assert.equal(road[0]+mesh.position.x,x);
   for(const riderD of [d-42,d+42]){
    const riderZ=terrainFrame.depthBase(riderD)-riderD;
    const local=pos[2]+4480*Math.floor(.5+(riderZ-pos[2])/4480);
    assert(Math.abs(local-riderZ-(z+riderD))<.001)
   }
  }
 }
}
console.log('Distant snow, scenery, relative shadows and adjacent depth windows within 1 mm OK');
