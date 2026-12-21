// Exercise the same fixed-step simulation and local save adapters on both clients.
const assert=require('node:assert/strict');
initInventory();save.joined=true;
matchType='adventure';
trailStories=whiteArcEncounters({snowHash,legStart,legSpan,stretch,routeAt,journeyStage,centerAt,halfAt,sightTasks,fieldTasks,markMoment,note,passageNames});
installStops();
function outing(seed=514){
 journeySeed=seed;setTrack(1);const s=fresh();trailStories.begin(s,{});
 Object.assign(s,{week:null,speed:18,t:28,energy:18,hearts:2});
 return s
}
function approachAt(s,d,offset=0){
 extendJourney(d);s.d=d;s.x=centerAt(d)+offset;courierStep(s,d-.1);
 return s
}
function pickRoad(s,lap,side){
 const fork=routeDoor(lap);
 extendJourney(fork);s.d=fork+.02;s.x=side;forkStep(s,fork-.1)
}
function park(s){
 assert.equal(waysidePrompt(s)?.[0],'dock');
 assert(visitAction(s,'dock'));
 const at=s.parking.at;
 let n=0;
 for(;n<3200&&!s.visit;n++){
  const before=s.d,x=s.x;
  step(s,blank());
  assert(s.d>=before&&s.d-before<=.3&&Math.abs(s.x-x)<.25,'continuous path');
  assert(Math.abs(s.x-centerAt(s.d))<halfAt(s.d),'inside banks')
 }
 assert.equal(s.d,at);assert.equal(s.speed,0);assert(s.stop);
 assert.equal(s.visit.kind,'door');assert(settleAtRoadside(s));
 const frozen=JSON.stringify(s);
 step(s,{...blank(),y:-1,jump:true});assert.equal(JSON.stringify(s),frozen);
 return s
}
function visit(s){park(s);visitChoice(s,'enter');assert.equal(s.visit.kind,'hut');return s}
function firstStop(speed=18,offset=0,from=1448){
 const s=outing();pickRoad(s,0,-3);
 s.speed=speed;return approachAt(s,from,offset)
}
{
 const s=approachAt(outing(),253);
 assert(!waysidePrompt(s));
 approachAt(s,254);assert.equal(waysidePrompt(s)[0],'talk');
 for(const reason of ['fall','air','finished','rockD','hunt','rescueReady']){
  s[reason]=1;assert(!waysidePrompt(s));s[reason]=0
 }
 assert(visitAction(s,'talk'));assert.equal(s.visit.choices.length,2);
 const before=s.t;step(s,blank());assert.equal(s.t,before);
 visitChoice(s,'person1');assert.equal(visitChoice(s,'accept'),'ride');
 assert.equal(s.errand.id,1);assert.equal(s.errand.route,'R');
 const job=s.errand;s.d=354.1;s.x=centerAt(354)-5.1;courierStep(s,353.9);
 assert.equal(s.errand,job,'a second envelope cannot replace an accepted errand');
 assert(!waysidePrompt(s));
}
{
 const s=approachAt(outing(),343);s.stop=true;s.speed=0;
 assert(settleAtRoadside(s));assert.equal(visitChoice(s,'skip'),'ride');
 assert(!settleAtRoadside(s));assert(!waysidePrompt(s));
 s.d=354.1;s.x=centerAt(354)-5.1;courierStep(s,353.9);assert(!s.errand);
 for(const side of [-1,1]){
  const guest=approachAt(outing(),353.9,5.1*side);
  guest.d=354.1;courierStep(guest,353.9);assert.equal(guest.errand.id,side>0?1:0)
 }
 for(const wait of [31.8,32.1]){
  const late=approachAt(outing(),353.9);
  late.d=354.1;courierStep(late,353.9);late.d=354+wait;
  assert.equal(visitAction(late,'talk'),wait<32)
 }
}
{
 const s=firstStop();s.week=7;assert(!waysidePrompt(s));assert(!visitAction(s,'dock'));s.week=null;
 for(const type of ['free','race','career','lan','school']){
  matchType=type;assert(!waysidePrompt(s));assert(!visitAction(s,'dock'))
 }
 matchType='adventure';assert(visitAction(s,'dock'));step(s,blank());assert(s.parking);
 step(s,{...blank(),x:-1});assert(!s.parking&&!waysidePrompt(s));
 const pass=firstStop(17,0,1528);
 for(let i=0;i<1800&&pass.d<1610;i++)step(pass,blank());
 assert(pass.d>=1610&&!pass.visit&&!pass.parking,'straight through');
 const manual=firstStop(16,0,1545);manual.x=lodgeLane(manual.d);
 step(manual,blank());assert(!manual.parking);
 step(manual,{...blank(),x:.78});assert(manual.parking);
 for(let i=0;i<1600&&!manual.visit;i++)step(manual,blank());
 assert.equal(manual.visit.kind,'door');assert.equal(visitChoice(manual,'depart'),'ride');
 assert(!savedLodge()&&!manual.stop);assert(!visitAction(manual,'dock'));
}
for(const ski of [false,true]){
 alpineMode=ski;
 for(const speed of [0,12,19,26,32])for(const off of [-10,0,10]){
  const s=firstStop(speed,off,1391);s.stop=!speed;
  park(s);assert.equal(s.hearts,2);assert(!s.fails);
  visitChoice(s,'depart');
  for(let i=0;i<440;i++)step(s,blank());
  assert(s.d>1620&&!s.fall&&!s.visit)
 }
}
{
 const s=visit(firstStop());s.healed=medLimit;s.hearts=1;
 visitChoice(s,'bread');assert.equal(s.hearts,1);assert.equal(s.energy,58);
 visitChoice(s,'bread');assert.equal(s.energy,58)
}
{
 const s=visit(firstStop());
 const oldCoins=save.coins;
 visitChoice(s,'tea');visitChoice(s,'tea');assert.equal(s.energy,48);
 visitChoice(s,'bread');assert.equal(s.hearts,3);assert.equal(s.healed,1);
 s.rescueLedger={at:600,count:2};s.deliveryCoins=95;s.deliveries=1;
 s.errand={...trailJob(s,meeting(0),2),step:1};
 save.xp=185;runStartXP=120;
 const writer=commit;
 commit=()=>{stored=false};
 assert.equal(visitChoice(s,'save'),'redraw');assert.match(s.visit.message,/失败/);assert(!savedLodge());
 commit=writer;
 assert.equal(visitChoice(s,'save'),'home');assert.equal(save.coins,oldCoins);
 const reserved=JSON.stringify(savedLodge());assert(reserved.length<20000);
 assert(changeDiscipline('ski'));assert(!savedLodge());assert(changeDiscipline('snowboard'));
 assert.equal(JSON.stringify(savedLodge()),reserved);
 const slot=savedLodge();slot.ride.hearts=0;assert(!savedLodge());slot.ride.hearts=3;
 for(const field of ['energy','healed','stop','lastLodge','locals']){
  const keep=slot.ride[field];slot.ride[field]=undefined;assert(!savedLodge());slot.ride[field]=keep
 }
 const t=visit(firstStop());assert.equal(visitChoice(t,'save'),'redraw');
 assert.equal(JSON.stringify(savedLodge()),reserved,'replacing a trip takes a second tap');
 journeySeed=slot.seed;setTrack(1);
 const back=restoreBreak(slot,true);
 assert(back.fromSolo&&back.visit.returning);
 assert.equal(visitChoice(back,'fresh'),'fresh');assert(savedLodge());
 assert.equal(save.xp-runStartXP,65);assert.equal(back.rescueLedger.count,2);
 assert.deepEqual(back.errand,s.errand);assert.equal(back.deliveryCoins,95);
 visitChoice(back,'bread');visitChoice(back,'tea');
 assert.equal(back.healed,1);assert.equal(back.energy,48);
 commit=()=>{stored=false};
 assert.equal(visitChoice(back,'depart'),'redraw');assert(back.visit);assert(savedLodge());
 commit=writer;assert.equal(visitChoice(back,'depart'),'ride');
 assert(!savedLodge()&&!back.stop&&!back.visit&&back.speed>0);assert.equal(save.coins,oldCoins)
}
let countHuts=0,lowGap=Infinity,highGap=0;
for(let seed=1;seed<=12;seed++){
 let s=outing(seed);pickRoad(s,0,seed%2?6:-3);
 let prior=1600;
 for(let lap=1;lap<=20;lap++){
  const fork=routeDoor(lap),side=lap===1?6:[-7.8,6,-3][(lap+seed)%3];
  if(lap%2){pickRoad(s,lap,side);continue}
  const stage=lap*6+routePlan(lap).roles.indexOf(4),site=lodgeSite(stage);
  assert(site);assert(quietSlope(site.at));
  const delta=site.at-prior;prior=site.at;
  lowGap=Math.min(lowGap,delta);highGap=Math.max(highGap,delta);
  if(fork<site.at)pickRoad(s,lap,side);
  assert.equal(lodgeSite(stage).at,site.at);
  approachAt(s,site.at-156);s.speed=19;
  assert.equal(waysidePrompt(s)?.[0],'dock');
  if(lap===20){
   visit(s);
   const path=JSON.stringify(trailHistory);
   const terrain=()=>[0,30,130,250,500].map(m=>{
    const d=site.at+m;return [centerAt(d),halfAt(d),heightAt(d),mountainX(d),trailLand(d)]
   });
   const expected=terrain();
   assert.equal(visitChoice(s,'save'),'home');
   const stash=JSON.parse(JSON.stringify(savedLodge()));
   journeySeed=stash.seed;setTrack(1);s=restoreBreak(stash,false);
   assert.equal(s.d,site.at);assert.deepEqual(terrain(),expected);
   assert.equal(JSON.stringify(trailHistory),path);
   assert.equal(visitChoice(s,'depart'),'ride')
  }
  if(fork>site.at)pickRoad(s,lap,side);
  countHuts++
 }
}
// The third heart must be spendable after a save, never a fourth one.
{
 const s=visit(firstStop());
 takeKit(s,655);assert.equal(s.healed,1);
 takeKit(s,1000,true);assert.equal(s.healed,1,'full health');
 s.hearts=2;visitChoice(s,'bread');assert.equal(s.healed,2);assert.equal(s.hearts,3);
 visitChoice(s,'save');if(s.visit?.confirm)visitChoice(s,'save');
 const slot=JSON.parse(JSON.stringify(savedLodge()));
 journeySeed=slot.seed;setTrack(1);
 const back=restoreBreak(slot,false);visitChoice(back,'depart');
 assert.equal(back.healed,2);back.hearts=2;takeKit(back,1800,true);
 assert.equal(back.hearts,3);assert.equal(back.healed,3);
 const coins=back.travelBonus;
 back.hearts=1;takeKit(back,4000);assert.equal(back.hearts,1);
 assert.equal(back.travelBonus,coins+10);assert.equal(back.healed,3)
}
assert(lowGap>2400&&highGap<7900);
console.log('NPC pickup, stopping, assisted and manual docking, save rollback, careers and '+countHuts+' clearings through 50 km OK')
