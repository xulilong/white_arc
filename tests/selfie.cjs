'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const file=f=>path.join(__dirname,'..',f),read=f=>fs.readFileSync(file(f),'utf8');
const T=new Function(read('vendor/three.arc.min.js')+';return THREE')();
// Load the real meshes and replay poses without starting the device UI.
const terrain=read('src/terrain.js'),features=read('src/features.js'),race=read('src/race.js');
const {guest,pose,rider}=new Function('T',[
 'const V=T.Vector3,wildlife=[];',
 read('src/motion.js'),
 terrain.slice(terrain.indexOf('const col=c=>'),terrain.indexOf('const sky=new T.Mesh')),
 terrain.slice(terrain.indexOf('class Batch{'),terrain.indexOf('function treeLine(')),
 features.slice(0,features.indexOf('const groundedMat=')),
 race.slice(race.indexOf('const portraitGlass='),race.indexOf('rideMat.uniforms.webbing=')),
 read('src/portrait.js'),read('src/backcountry.js'),
 `const art=whiteArcTrailArt({T,Batch,geoMat:new T.ShaderMaterial(),sculptHead,
   oval,joint,profileMesh,col,dim,white,navy,steel,PI,TWO,mix,smooth,abs,wildlife,
   crossingDeck,guestPose,contactPatch(){},heightAt:()=>0,slopeAt:()=>.13});
  function guest(side){
   art.buildGuest(new T.Group(),{d:440,x:1,side,role:'selfie'});
   return wildlife.at(-1)
  }
  return {guest,pose:art.moveGuest,rider:sculptHead(true)}`
].join('\n'))(T);
const a=guest(-1),b=guest(-1),c=guest(1),mesh=g=>g.look.children[0];
assert.equal(mesh(a).material,mesh(b).material);
assert.notEqual(mesh(a).geometry,mesh(b).geometry,'section-local buffers');
assert.notEqual(mesh(a).material,rider.material,'NPC expressions must not affect the player');
assert.ok(!rider.material.uniforms.expression);
for(const g of [a,c]){
 assert.equal(g.look.children.length,1,'one draw for the head, hair, helmet and goggles');
 g.root.traverse(o=>{
  if(!o.geometry)return;
  for(const attr of Object.values(o.geometry.attributes))assert.ok(attr.array.every(Number.isFinite));
  assert.ok(o.geometry.index.array.every(i=>i<o.geometry.attributes.position.count))
 })
}
function sample(g,tick){
 pose(g,{d:426,t:tick/16,visitor:{d:440,t:0,pace:16}});
 mesh(g).onBeforeRender();
 return [g.flash.visible,mesh(g).material.uniforms.expression.value.toArray(),g.look.rotation.toArray()]
}
const shutter=sample(a,34);
assert.equal(shutter[0],true);
assert.deepEqual(shutter[1],[1,0,1]);
assert.deepEqual(sample(b,0)[1],[0,0,0]);
assert.deepEqual(sample(b,12.5)[1],[0,1,0]);
assert.deepEqual(sample(a,70)[1],[0,0,0]);
assert.deepEqual(sample(a,34),shutter,'seeking back restores the face and flash');
assert.notDeepEqual(sample(c,34)[2],shutter[2],'different selfie poses');
console.log('Both selfie rigs, player isolation, blink, smile and shutter seek OK')
