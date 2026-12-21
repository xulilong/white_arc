const assert=require('node:assert/strict');
const stories=whiteArcEncounters({snowHash,legStart,legSpan,stretch,routeAt,journeyStage,centerAt,halfAt,sightTasks,fieldTasks,markMoment,note,passageNames});
trailStories=stories;
matchType='adventure';
function trip(seed,week,p){
 journeySeed=seed;setTrack(1);
 const s=fresh();s.week=week;stories.begin(s,p);return s
}
function findLine(seed,mode){
 trip(seed);
 for(let i=7;i<440;i++){
  const a=stories.clearing(i);if(a&&a.mode===mode)return a
 }
}
function ride(seed,mode,speed,ski){
 alpineMode=ski;
 const a=findLine(seed,mode);if(!a)return false;
 const s=trip(seed),b=a.base;
 extendJourney(b);
 Object.assign(s,{d:b+1,x:-4.4,speed,stop:false});
 while(s.d<b+229&&s.t<44&&!s.finished){
  const g=a.gates.find(m=>m.d>s.d)||a.gates[3];
  const aim=g.x;
  const x=s.air?0:clamp((aim-s.x)*.32-s.yaw*2.25,-.83,.83);
  const left=g.d-s.d,jump=g.action===2&&left>stories.releaseDistance(s)&&left<32;
  if(g.action===2&&s.bellGate&&!s.air&&left>0){
   const cue=stories.jumpCue(s);
   assert.equal(cue==='现在松手！',left<=stories.releaseDistance(s))
  }
  step(s,{...blank(),x,jump,y:g.action===1&&left<29?-1:0})
 }
 assert.ok(!s.bellReceipt);
 if(a.gates[3].action===2&&s.bellWins)assert.match(s.tipDesc,/雪币 \+25/);
 return {d:s.d-b,stage:a.stage,place:stretch(a.stage).place,win:s.bellWins,hearts:s.hearts,gold:s.travelBonus,tip:s.tip,air:s.air,completed:s.d>b+227,why:s.why,aim:a.gates.map(m=>m.x)}
}
const {LETTER,LENS,LIT,FOX,FAMILY,STARS}=stories.marks;
const modes=[0,1,2,3,4,5,6,7];
let attempts=0;
for(const seed of [0,1,4])for(const mode of modes)for(const ski of [false,true])for(const speed of [10,17,23]){
 const r=ride(seed,mode,speed,ski);
 assert.ok(r&&r.completed&&r.win===1&&r.gold===25&&r.hearts===3,JSON.stringify({seed,mode,ski,speed,r}));
 attempts++
}
// No autopilot through the weaving gates. No penalty for ignoring a bell,
// missing a jump, choosing the original activity, carrying mail or rewinding.
for(const mode of modes){
 const a=findLine(1,mode),s=trip(1),[entry,...rest]=a.gates;
 assert.deepEqual(stories.clearing(a.stage),a);
 function cross(m,x=m.x,tuck=1,loft=.36){
  Object.assign(s,{x,d:m.d+.01,tuck,loft,air:0});
  sightStep(s,m.d-.01);stories.step(s,m.d-.01)
 }
 cross(entry,0);assert.equal(s.bellGate,0);assert.equal(s.sight,-1);
 cross(entry,3.6);assert.equal(s.sight,1);assert.equal(s.bellGate,0);
 s.errand={id:1};s.rideLift=0;cross(entry);assert.equal(s.bellGate,0);
 assert.equal(s.hearts,3);assert.equal(s.travelBonus,0);
 s.errand=null;cross(entry);assert.equal(s.bellGate,1);
 cross(rest[0],0);assert.equal(s.bellGate,0);assert.equal(s.hearts,3);assert.equal(s.travelBonus,0);
 s.bellStage=-1;cross(entry);for(const m of rest)cross(m);
 assert.equal(s.bellWins,1);assert.equal(s.travelBonus,25);
 for(const m of a.gates)cross(m);assert.equal(s.travelBonus,25);
 const p={};stories.settle(s,p);stories.settle(s,p);
 assert.equal(p.tunes,1<<mode);assert.match(stories.journal(p),/1\/8/);
 if(mode===0)assert.ok(rest[0].x+rest[0].r<rest[1].x-rest[1].r);
 const quiet=trip(1,123,p);Object.assign(quiet,{d:entry.d+.01,x:entry.x});
 stories.step(quiet,entry.d-.01);assert.equal(quiet.trailMemory,undefined);
 assert.equal(stories.resumeCue(quiet,'跳',a.stage,39),'');
 const old=JSON.stringify(p);stories.settle(quiet,p);assert.equal(JSON.stringify(p),old);
}
// Existing profile progress is sufficient. A left-hand delivery and a clean
// right-hand lip can be ridden in either order, on two separate outings.
function collect(s,high){
 if(!high){
  const a=meeting(0);
  s.d=a.at+.05;s.x=centerAt(a.at)+a.offers.find(o=>o.id===0).side*5.1;
  courierStep(s,a.at-.05);assert.equal(s.errand.id,0)
 }
 s.d=680.05;s.x=high?6:-3;forkStep(s,679.95);
 assert.equal(s.branch,high?'high':'low');
 if(high){
  s.clearLap=0;s.d=806.05;forkStep(s,805.95);stories.step(s,805.95)
 }else{
  courierStep(s,679.95);assert.equal(s.errand.target,846);
  s.x=s.errand.x;s.d=846.05;courierStep(s,845.95);stories.step(s,845.95);assert.equal(s.deliveries,1)
 }
}
function train(s){
 Object.assign(s,{d:1644.1,speed:15,t:90});trekStep(s,1643.9,blank());
 assert.equal(s.trainPass.bridge,1717);
 s.d=1681.99;s.t+=2.5;stories.step(s,1681);assert.ok(!s.postFlight);
 s.d=1682.01;stories.step(s,1681.99);return s.postFlight
}
for(const high of [false,true]){
 const p={};const a=trip(731,null,p);collect(a,high);assert.equal(a.trailMemory,high?LENS:LETTER);
 assert.equal(train(a),null);stories.settle(a,p);
 const b=trip(731,null,p);collect(b,!high);assert.equal(b.trailMemory,LENS|LETTER);
 const flight=train(b);assert.equal(flight.bridge,1717);assert.equal(b.trailMemory,LETTER|LENS|LIT);
 assert.equal(b.postFlight,flight);stories.settle(b,p);
 const c=trip(731,null,p);assert.equal(c.memoryStart,7);assert.equal(c.d,0);
 assert.equal(stories.memory(c),'')
}
{
 const s=trip(731,null,{locals:[1],passMarks:1,rescues:1});assert.equal(s.trailMemory,LETTER|LENS|FOX);
 s.d=1475.1;stories.step(s,1474.9);assert.ok(s.trailMemory&FAMILY);assert.equal(s.foxVisit,4);
 const r=trip(731);Object.assign(r,{d:1475.1,foxSaved:true});
 stories.step(r,1474.9);assert.equal(r.trailMemory,FOX);assert.equal(r.foxVisit,4);
 const busy=trip(731,null,{rescues:1});Object.assign(busy,{d:1475.1,reunion:{at:1480}});
 stories.step(busy,1474.9);assert.equal(busy.foxVisit,-1);
}
{
 const s=trip(7);s.bellRelay=7;
 let i=12;while(!stretch(i).pass)i++;
 const a=stretch(i).pass;
 Object.assign(s,{passStage:i,d:legStart(i)+a.exit+.01,passDone:true,passHits:a.marks.length,passFailed:true});
 stories.step(s,s.d-.04);assert.equal(s.travelBonus,0);assert.equal(s.bellRelay,7);
 s.passFailed=false;stories.step(s,s.d-.04);stories.step(s,s.d-.04);
 assert.equal(s.travelBonus,40);assert.equal(s.trailMemory&STARS,0);assert.equal(s.bellRelay,0);
 while(!stretch(++i).rest)continue;
 s.d=legStart(i)+35.01;stories.step(s,s.d-.02);
 assert.equal(s.starVisit,i);assert.equal(s.trailMemory&STARS,STARS);
 const visit=s.starVisit;
 while(!stretch(++i).rest)continue;
 s.d=legStart(i)+35.01;stories.step(s,s.d-.02);assert.equal(s.starVisit,visit);
}
// Visit old crossroads, taking low, high and secret lines. The resulting
// opportunities must be reproducible even after the terrain LRU evicts them.
{
 const found=new Set();
 for(let seed=0;seed<48;seed++){
  const s=trip(seed),seen=[];let n=0;
  for(let i=0;legStart(i)<50000;i++){
   const start=legStart(i);
   while(routeDoor(n)<start){
    const d=routeDoor(n);
    s.d=d+.01;s.x=seed%3===1?6:seed%3===0?-3:[-3,6,-9][snowHash(n,423)%3];
    extendJourney(s.d);forkStep(s,d-.01);n++
   }
   const line=stories.clearing(i);
   if(!line)continue;
   const v=stretch(i);
   assert.ok(!v.pass&&!v.rest&&!v.turns.length&&v.place>=0);
   for(const m of line.gates)assert.ok(m.x+m.r<centerAt(m.d)&&Math.abs(m.x-centerAt(m.d))+m.r<=halfAt(m.d)-.5);
   assert.notEqual(line.mode,seen.at(-1)?.mode);
   found.add(line.mode);seen.push(line)
  }
  for(const line of seen.reverse())assert.deepEqual(stories.clearing(line.stage),line)
 }
 assert.equal(found.size,8)
}
console.log(attempts+' bell lines, original bypass and vistas, post, fox, replay, relay and weekly isolation OK');

// Reach every new activity using real input at the fixed simulation rate.
function scoutTrip(seed,id){
 trip(seed);
 for(let i=7;i<330;i++){
  const a=stories.outing(i);if(a?.id===id)return a
 }
 throw Error('missing field event '+id)
}
function skiField(seed,id,ski,speed){
 alpineMode=ski;
 const a=scoutTrip(seed,id),s=trip(seed),b=a.base;
 extendJourney(b);
 Object.assign(s,{d:b+1,x:-4.8,speed,stop:false});
 let brakeAt=0;
 while(s.d<b+222&&s.t<42&&!s.finished&&s.fieldPaid!==a.stage){
  const z=s.d-b,g=a.marks[s.fieldHits||0];
  const target=z<58?-4.8:g?g[1]:stories.lineX(a,z+3);
  const x=s.air?0:clamp((target-s.x)*.32-s.yaw*2.25,-.83,.83);
  const left=g?.[0]-z;
  const jump=id===3&&g&&left>stories.releaseDistance(s)&&left<32;
  let y=id===4&&z>62?-1:0;
  if(id===1&&z>65&&s.speed>8.9||id===7&&s.speed>15.6)y=1;
  if(id===6&&g&&z>60&&(brakeAt||left<s.speed*s.speed/15+2)){
   if(!brakeAt)brakeAt=z;
   y=s.stop?-1:1
  }
  if(id===6&&s.fieldHits)y=-1;
  step(s,{...blank(),x,jump:!!jump,y})
 }
 return {ok:s.fieldPaid===a.stage,coins:s.travelBonus,hearts:s.hearts,badges:s.fieldBadges,z:s.d-b,stage:a.stage,site:stretch(a.stage).place,why:s.why,t:s.t,hit:s.fieldHits,why2:s.tip,brakeAt,stopped:s.stop}
}
{
 let runs=0;
 for(const seed of [3,5,25])for(let id=0;id<8;id++)for(const ski of [false,true])for(const speed of [10,18,24]){
  const r=skiField(seed,id,ski,speed);runs++;
  assert(r.ok&&r.hearts===3&&r.badges===1<<id&&r.coins===scoutTrip(seed,id).coins,
   JSON.stringify({seed,id,ski,speed,r}))
 }
 console.log(runs+' side activities at three approach speeds, including double jumps, full stops and restarts OK')
}
// Arrival is optional. Rewinding, an active delivery, a weekly attempt or
// an earlier rescue must not create another award.
for(let id=0;id<8;id++){
 const seed=9,a=scoutTrip(seed,id),s=trip(seed),enter=a.base+58;
 function cross(x){
  Object.assign(s,{d:enter+.01,x,air:0,sight:-1});
  stories.step(s,enter-.1)
 }
 cross(0);assert(!s.fieldActive);
 s.errand={id:1};cross(-4.8);assert(!s.fieldActive);
 s.errand=null;s.week=1;cross(-4.8);assert(!s.fieldActive);
 s.week=null;s.rescueLedger={at:enter+1};cross(-4.8);assert(!s.fieldActive);
 s.rescueLedger=null;s.sight=1;s.d=enter+.01;s.x=-4.8;
 stories.step(s,enter-.1);assert(!s.fieldActive);
 cross(-4.8);assert(s.fieldActive);
 s.x=0;
 for(let z=59;z<223;z++){
  s.d=a.base+z;stories.step(s,s.d-1)
 }
 assert(!s.fieldActive);assert.equal(s.travelBonus,0);assert.equal(s.hearts,3);
 s.fieldPaid=a.stage;cross(-4.8);assert(!s.fieldActive)
}
{
 const areas=new Set(),actions=new Set();
 for(let seed=0;seed<12;seed++){
  const s=trip(seed),sample=[];
  for(let lap=0;lap<24;lap++){
   const d=routeDoor(lap);extendJourney(d);s.d=d+.01;s.x=[-2,6,-9][seed%3];forkStep(s,d-.02);
   const road=routeAt(d+125),area=stories.region(road);
   assert.equal(Math.floor(area.id/4),road.lane==='low'?0:road.lane==='high'?1:2);
   const previous=sample.at(-1);
   if(previous)assert.notEqual(area.id,previous[1]);
   areas.add(area.name);sample.push([road.at,area.id])
  }
  for(const [d,id] of sample.reverse())assert.equal(stories.region(routeAt(d)).id,id);
  for(let deck=0;deck<3;deck++){
   const seen=[];
   for(let i=6+deck*48;i<54+deck*48;i++){
    const a=stories.outing(i);
    if(!a)continue;
    assert(!stories.clearing(i));
    assert.equal(a.coins,fieldTasks[a.id][2]+(a.base>=20000?10:0));
    for(const [p,x] of a.marks)assert(x+2.1<0&&p>58&&p<a.end&&Math.abs(x)+2.1<halfAt(a.base+p));
    seen.push(a.id);actions.add(a.id)
   }
   assert(new Set(seen).size>=6,'not enough different side choices '+JSON.stringify({seed,deck,seen}))
  }
 }
 assert.equal(areas.size,12);assert.equal(actions.size,8)
}
