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
function at(d,x=0,speed=14){
 setTrack(1);extendJourney(d);
 return Object.assign(fresh(),{d,x,speed})
}
for(const seed of [0,1,2,3]){
 journeySeed=seed;
 const rider=at(29.96);run(rider,1);
 assert.equal(rider.supplies,1);assert.equal(rider.eagle,!!(seed&2));
 for(let i=0;i<600&&rider.glide;i++){
  const ring=features.find(f=>f.kind==='ring'&&f.d>rider.d);
  run(rider,1,{x:ring?clamp((ring.x-rider.x)*.65,-1,1):0})
 }
 assert.equal(rider.rings,3);assert.equal(rider.triples,1);
 assert(!rider.air&&rider.loft===0&&rider.boost>0);
 for(const frac of [1,.68]){
  const a=at(117);
  while(a.d<261&&!a.finished&&a.t<20){
   run(a,1,{x:(nextBend(a.d)?.side||0)*frac,edge:true})
  }
  assert.equal(a.bends,3);assert.equal(a.hearts,3)
 }
 const b=at(163.94,journeySign(0)*6.8);
 run(b,2,{x:journeySign(0)});
 assert.equal(b.hearts,2);assert.equal(b.why,'换刃未完成');
}
const wolf=at(0,0,9);run(wolf,1);assert.equal(wolf.hunt,'wolf');
run(wolf,1110);assert(!wolf.hunt&&wolf.escapes===1&&wolf.hearts===3);
const slide=at(415,0,16);run(slide,1);assert.equal(slide.hunt,'slide');
collectSupply(slide,'freeze');const gap=slide.gap;run(slide,52);assert(slide.gap>gap);
run(slide,220);assert(!slide.hunt&&slide.escapes===1);
const melt=at(415);run(melt,1);melt.huntTime=.05;run(melt,10);
assert(!melt.hunt&&melt.escapes===1);run(melt,40);assert(!melt.hunt);
const caught=at(0);run(caught,421,{y:1});assert.equal(caught.hearts,2);assert(!caught.hunt);
for(const speed of [9,16,21,26]){
 const s=at(268.1,0,speed);run(s,72);assert.equal(s.rockD,320);
 run(s,350,{y:1});assert(s.stop&&s.d<311&&s.wave>0,'full stop at '+speed);
 const wait=s.d,t=s.snowTicks;run(s,65,{y:-1});assert.equal(s.d,wait);assert.equal(s.snowTicks,t);
 run(s,560);assert(s.stop&&s.wave===0&&s.hearts===3&&!s.hunt);
 run(s,140,{y:-1});assert(s.d>wait&&s.rockDone===320);
 run(s,380);assert(!s.rockD&&s.hearts===3)
}
const red=at(305);
run(red,600);assert.equal(red.hearts,2);assert.equal(red.why,'闯入落石区');
assert(red.stop&&red.d<=311);run(red,480,{y:-1});assert(red.d>311&&red.hearts===2);
const ramp=at(744,6);run(ramp,480,{jump:true});assert.equal(ramp.clears,1);assert.equal(ramp.hearts,3);
const loss=at(743,6);run(loss,480);assert.equal(loss.clears,0);assert.equal(loss.hearts,2);
assert(loss.d>782&&loss.why==='没越过断崖');
const fox=at(1080);for(const f of features.filter(f=>f.kind==='paw'&&f.d<1200)){
 fox.d=f.d-.01;fox.x=f.x;run(fox,1)
}
assert(fox.foxWins===1&&fox.boost>0);
const lake=at(1489);run(lake,30);assert.equal(lake.hearts,2);
const safeLake=at(1489,-features.find(f=>f.kind==='lake'&&f.d===1491).side*8);
run(safeLake,100);assert.equal(safeLake.hearts,3);
const gold=at(679.94);const opt=features.find(f=>f.kind==='split');
gold.x=opt.x;run(gold,2);assert(gold.goldPass===1&&gold.boost>0);
const wide=at(679.94);run(wide,2);assert(!wide.goldPass&&wide.hearts===3);
const pole=at(679.94,opt.x+opt.r+.3);run(pole,2);assert.equal(pole.hearts,2);
for(let lap=0;lap<24;lap++){
 const first=lap*6*sector;
 assert.equal(new Set(routePlan(lap).order).size,6);
 for(let j=0;j<6;j++){
  const d=first+j*sector;
  assert(Math.abs(wildElevation(d)-wildElevation(d-.001))<.001);
  assert(Math.abs(halfAt(d)-halfAt(d-.001))<.001)
 }
}
for(const i of [1,2,3,4,5,7,8,11,12,68]){
 const d=i*sector;
 const s=at(d+118);s.huntStage=i;
 while(s.d<d+261&&!s.finished&&s.t<21){
  const bend=nextBend(s.d);run(s,1,{x:bend?.side||0,edge:true})
 }
 assert(s.bends===3&&s.hearts===3,'three controllable bends at stage '+i)
}
const kinds=new Set();setTrack(1);
for(let d=0;d<=100000;d+=80){
 extendJourney(d);assert(features.length<62);assert(features.at(-1).d>d+480);
 assert(features.every(f=>Math.abs(f.x-centerAt(f.d))+f.r<halfAt(f.d)),d);
 for(const f of features){
  if(f.kind==='ice')assert(f.d%sector+18<116,'ice must end before the first required edge');
  kinds.add(f.type||f.kind)
 }
}
for(const k of ['tree','fox','hare','ice','pad','jump','wing','eagle','freeze','rush','bend','rock','lake','paw','ring','ball'])assert(kinds.has(k),k);
const far=fresh();far.d=100000;far.x=centerAt(far.d);run(far,5);
assert(far.d>100000&&!far.finished&&Number.isFinite(far.snowMeters));
setTrack(1);
const auto=run(fresh(),120*300);
assert(auto.finished&&auto.hearts===0&&auto.fails===3&&auto.bends===0);
const stars=allStars(),points=save.summit,total=save.coins;
const receipt=settle(auto);assert.equal(receipt.score,Math.floor(auto.d));
assert.equal(receipt,settle(auto));assert.equal(save.bestAdventure,receipt.score);
assert.equal(save.coins,total+Math.floor(auto.d/100)*8);
assert.equal(allStars(),stars);assert.equal(save.summit,points);
matchType='free';setTrack(1);assert.equal(TOTAL,920);assert(gates.length>0);
console.log('Short hunts, ring flight, alternating bends, stop and release, cliff jumps, tracks, lake and 100 km streaming OK');

// Drive real steering, jump hold/release, aerial and landing through both
// moving surfaces at several entry speeds. Never advance d by hand here.
matchType='adventure';
function valleyRun(type,speed,miss=false,bypass=false){
 journeySeed=type;setTrack(1);
 const start=expeditionAt(0),s=at(start-19,0,speed);
 for(let i=0;i<3000&&s.d<start+165&&!s.finished;i++){
  const p=s.d-start,train=type===0,q=train?p-trainShift(p,s.t):p;
  const target=bypass?-7:train?4:type===1?1.9:miss?8:p<35?-3:p<91?4:-3;
  const x=s.air?0:clamp((target-s.x)*.34-s.yaw*1.75,-1,1);
  const gap=(train?trainGaps:iceGaps).find(g=>g>q),launch=clamp(s.speed*(train?.31:.38),3.8,9);
  const jump=type<2&&!miss&&gap-q<launch+s.speed*.7&&gap-q>=launch;
  step(s,{...blank(),x,jump})
 }
 return s
}
for(let type=0;type<3;type++){
 for(const v of [10,14,21]){
  const s=valleyRun(type,v);
  assert.equal(s.hearts,3);assert.equal(s.eventWins,1);
  assert.equal(s.souvenirs,1<<type);
  if(type!==2)assert.equal(s.cleanAir,2);
  else assert.equal(s.beacon,2)
 }
 const miss=valleyRun(type,14,true);
 assert.equal(miss.hearts,type===2?3:2);assert.equal(miss.eventWins,0);
 const bypass=valleyRun(type,14,true,true);
 assert.equal(bypass.hearts,3);assert.equal(bypass.eventWins,0)
}
const forest=at(624);
while(forest.d<818&&forest.t<24)step(forest,blank());
assert.equal(forest.hearts,3);assert.equal(forest.forestRuns,1);assert.equal(forest.clears,0);
const flyer=at(676,6);
while(flyer.d<818&&flyer.t<24)step(flyer,{...blank(),jump:flyer.d>750});
assert.equal(flyer.hearts,3);assert.equal(flyer.clears,1);assert(flyer.souvenirs&8);
for(let j=0;j<45;j++)assert.equal(new Set([0,1,2].map(k=>expeditionType(j+k))).size,3);
const monday=Date.UTC(2026,11,13,16);
assert.equal(snowWeek(monday),snowWeek(monday-1)+1);
const w=snowWeek(monday);
assert.equal(weekSeed(w),weekSeed(snowWeek(monday+2e8)));
assert.notEqual(weekSeed(w),weekSeed(w+1));
const peer='#snow='+encodeURIComponent(JSON.stringify([w,'小雪',460,2,5]));
assert.equal(readChallenge(peer,w).name,'小雪');assert(!readChallenge(peer,w+1));assert(!readChallenge('#snow=%',w));
const result={...flyer,week:w,bends:3,d:1700,previousBest:0};
const oldBest=save.bestAdventure;
settled=null;settle(result);
assert.equal(save.bestAdventure,oldBest);assert.equal(save.snowWeek.best.d,1700);assert(save.owned.includes('board-7'));
for(const b of [3,2,4,1])weeklyEntry(w,{name:'小雪',d:1700,bends:b,air:0});
assert.equal(save.snowWeek.guests.length,1);assert.equal(save.snowWeek.guests[0].bends,4);
assert(byAdventure({d:1,bends:1,air:2},{d:1,bends:1,air:1})<0);
const saved=JSON.stringify(save);
settled=null;assert.equal(settle({...result,trial:{start:1500,end:1700}}).coins,0);
assert.equal(JSON.stringify(save),saved);
setTrack(1);journeyFlag=17345;
for(let d=0;d<=17320;d+=125)extendJourney(d);
assert.equal(features.filter(f=>f.kind==='personal').length,1);
console.log('Both mountain passes, train and ice jumps, timed rescue, practice isolation, flags, weekly ties and prizes OK')
