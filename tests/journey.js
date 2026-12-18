const assert=require('node:assert/strict');
const run=(s,n,u={})=>{for(let i=0;i<n&&!s.finished;i++)step(s,{...blank(),...u});return s};
for(matchType of ['free','career','race','lan']){
 setTrack(1);
 const competitive=matchType==='race'||matchType==='lan';
 const s=run(fresh(),1,{trick:-1});
 run(s,240);
 assert.equal(s.flips,1);assert.equal(s.styleCount,Number(competitive));
 if(competitive){
  assert(s.styleTime>0&&s.speed>16);
  styleRush(s,false,180);assert.equal(s.styleCount,1);
  s.d=s.lastStyle+86;styleRush(s,false,360);assert.equal(s.styleCount,2);
  crash(s,'fall','test');assert.equal(s.styleTime,0);
 }
 const ramp=features.find(f=>f.kind==='jump');
 for(const spin of [0,1]){
  const j=fresh();j.x=ramp.x;j.d=ramp.d-18;j.speed=14;j.checked=gates.filter(g=>g.d<j.d).length;
  run(j,370,{jump:true,spin});
  assert.equal(j.rampLands,1);assert.equal(j.styleCount,Number(competitive&&spin===1))
 }
}
matchType='adventure';journeySeed=378;setTrack(1);
const front=JSON.stringify(features);
setTrack(1);assert.equal(JSON.stringify(features),front);
journeySeed++;setTrack(1);assert.notEqual(JSON.stringify(features),front);
assert.equal(gates.length,0);assert.equal(TOTAL,Infinity);
const supply=features.find(f=>f.kind==='item');
const rider=fresh();rider.d=supply.d-.01;rider.x=supply.x;
run(rider,12);assert.equal(rider.supplies,1);assert(rider.shield);
crash(rider,'shield','');assert(!rider.shield&&rider.hearts===3&&!rider.fall);
rider.safe=0;crash(rider,'tree','');assert.equal(rider.hearts,2);
collectSupply(rider,'heart');assert.equal(rider.hearts,3);
collectSupply(rider,'rush');assert(rider.boost>0);
const kinds=new Set();
for(let d=0;d<=100000;d+=80){
 extendJourney(d);
 assert(features.length<58);assert(features.at(-1).d>d+480);
 assert(features.every(f=>Math.abs(f.x-centerAt(f.d))+f.r<halfAt(f.d)));
 for(const f of features)kinds.add(f.type||f.kind);
}
for(const k of ['tree','fox','hare','ice','pad','jump','shield','heart','rush'])assert(kinds.has(k));
const far=fresh();far.d=100000;far.x=centerAt(far.d);run(far,5);
assert(far.d>100000&&!far.finished&&Number.isFinite(far.snowMeters));
setTrack(1);
const auto=run(fresh(),120*300);
assert(auto.finished&&auto.hearts===0&&auto.fails===3);
const stars=allStars(),points=save.summit,total=save.coins;
const receipt=settle(auto);assert.equal(receipt.score,Math.floor(auto.d));
assert.equal(receipt,settle(auto));assert.equal(save.bestAdventure,receipt.score);
assert.equal(save.coins,total+Math.floor(auto.d/100)*8);
assert.equal(allStars(),stars);assert.equal(save.summit,points);
matchType='free';setTrack(1);assert.equal(TOTAL,920);assert(gates.length>0);
console.log('Clean tricks and race-only bursts, adventure supplies, 100 km generation, life loss and records OK');
