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
 for(const speed of [9,16,23]){
  const r=at(0,0,speed),stars=features.filter(f=>f.type==='spark');
  while(r.d<85&&r.t<13){
   const next=stars.find(f=>f.d>r.d);
   run(r,1,{x:next?clamp((next.x-r.x)*.18-r.yaw*2.5,-1,1):0})
  }
  assert.equal(r.sparks,3);assert.equal(r.energy,100);assert.equal(r.boost,0);
  assert.equal(boostBlock(r,blank()),'');
  run(r,1,{boost:true});assert(r.boost>2&&r.energy===0&&r.hearts===3)
 }
 const opening=at(0,0,9);
 assert.deepEqual(features.filter(f=>f.d<sector).map(f=>f.type||f.kind),['spark','spark','spark','fox','bend','bend','bend','parade','jump']);
 for(let i=0;i<4800&&opening.d<sector;i++){
  run(opening,1,{y:-1});
  assert(!opening.hunt&&!opening.glide&&!opening.rockD&&!opening.fall)
 }
 assert(opening.d>=sector&&opening.hearts===3&&opening.supplies===1&&!opening.bends);
 assert.equal(opening.sparks,1);assert(opening.energy>=25&&opening.energy<100&&!opening.boost);
 assert(features.filter(f=>f.d<3*sector).every(f=>!['wing','eagle','freeze','rush'].includes(f.type)));
 const firstFlight=6*sector+30,rider=at(firstFlight-.04);
 const supply=features.find(f=>f.d===firstFlight);
 assert(Math.abs(supply.x)>supply.r);
 rider.x=supply.x;run(rider,1);
 assert.equal(rider.supplies,1);assert.equal(rider.eagle,!!(seed&2));
 for(let i=0;i<600&&rider.glide;i++){
  const ring=features.find(f=>f.kind==='ring'&&f.d>rider.d);
  run(rider,1,{x:ring?clamp((ring.x-rider.x)*.65,-1,1):0})
 }
 assert.equal(rider.rings,3);assert.equal(rider.triples,1);
 assert(!rider.air&&rider.loft===0&&rider.boost>0&&!rider.hunt);
 for(const frac of [1,.68]){
  const a=at(117);
  while(a.d<261&&!a.finished&&a.t<20){
   run(a,1,{x:(nextBend(a.d)?.side||0)*frac,edge:true})
  }
  assert.equal(a.bends,3);assert.equal(a.hearts,3);
  const turn=at(118),gate=nextBend(turn.d),direction=gate.side<0?'left':'right';
  assert.equal(padSignal(turn),direction);
  assert(bendCue(turn,gate,true).includes(gate.side<0?'向左推杆':'向右推杆'));
  assert(bendCue(turn,gate,false).includes(gate.side<0?'按住 A':'按住 D'));
  run(turn,72,{x:gate.side*frac});
  assert.equal(padSignal(turn),direction+'-held');
  assert.equal(padSignal({...turn,edge:0}),direction);
  assert.equal(padSignal({...turn,warning:'失衡'}),'');
  assert.equal(padSignal({...turn,rockD:171,wave:2}),'down');
  assert.equal(padSignal({...turn,rockD:171,wave:2,stop:true}),'');
  assert.equal(padSignal({...turn,rockD:171,wave:0,stop:true}),'up');
  assert.equal(padSignal({...turn,d:1450}),'');
  assert.equal(padSignal({...turn,d:1450,rescueReady:true}),'up')
 }
 const b=at(sector+163.94,journeySign(1)*6.8);
 run(b,2,{x:journeySign(1)});
 assert.equal(b.hearts,2);assert.equal(b.why,'换刃未完成');
}
for(const [d,role] of [[375,'board'],[434,'selfie'],[1040,'spill'],[3200,'dash'],[3560,'torpedo'],[2480,'duck']]){
 const hit=at(d-54,0,16),f=features.find(f=>f.d===d);
 assert.equal(f.role,role);
 run(hit,1);assert(guestCue(hit).length);
 if(role!=='board'&&role!=='duck'){
  const centre={...hit,x:f.x},clear={...hit,x:f.x-f.side*5};
  assert.equal(guestTurn(centre),-f.side);assert.equal(guestTurn(clear),0);
  assert.match(guestCue(clear),/保持路线/);
  if(!nextBend(hit.d))assert.equal(padSignal(centre),f.side>0?'left':'right')
 }
 for(let i=0;i<900&&!hit.fall;i++)run(hit,1);
 assert.equal(hit.hearts,2,role);assert.equal(hit.why,guestLabels[role][1]);
 assert(hit.t>1.75,'ample reaction time');
 run(hit,300);assert.equal(hit.hearts,2);
 for(const speed of [10,16,22]){
  const safe=at(d-54,centerAt(d-54),speed);
  if(role==='duck'||role==='dash'||role==='torpedo'){
   run(safe,900,{y:1});assert(safe.stop);run(safe,180,{y:-1})
  }
  while(safe.d<d+36&&safe.t<20&&!safe.fall)run(safe,1,{x:clamp((-f.side*4.6-safe.x)*.3-safe.yaw*2,-1,1)});
  assert(safe.hearts===3&&safe.d>=d+36,role+' avoid at '+speed);
  assert.equal(safe.passedGuest,d);if(role==='board')assert(guestCue(safe).includes('自拍'));else assert.equal(guestCue(safe),'')
 }
}
// A first-time rider can follow the displayed hold / release instructions,
// including a short human reaction delay. Straight coasting still hits it.
for(const speed of [10,16,22,26]){
 const s=at(321,0,speed);
 while(s.t<10&&s.d<376&&boardCue(s)!=='hold')run(s,1);
 assert.match(guestCue(s),/按住「跳」/);
 assert.match(guestCue(s,false),/按住空格/);
 assert.equal(boardCue({...s,x:7}),'');
 run(s,24);
 while(s.t<10&&s.d<376&&boardCue(s)!=='release')run(s,1,{jump:true});
 assert.match(guestCue(s),/松开「跳」/);
 run(s,18,{jump:true});run(s,1);
 assert(s.air>0);
 run(s,110);
 assert(!s.fall&&s.hearts===3&&s.d>377,'board jump '+speed);
 assert.equal(s.starName,'飞越雪板')
}
for(const d of [0,120,415,482,833,1160,1550,2196]){
 const s=at(d);run(s,2);assert.equal(s.hunt,'','unexpected hunt at '+d)
}
const wolf=at(3712,0,16);run(wolf,1);assert.equal(wolf.hunt,'wolf');
wolf.gap=36;run(wolf,4);assert(!wolf.hunt&&wolf.escapes===1&&wolf.hearts===3);
const slide=at(1192,0,16);run(slide,1);assert.equal(slide.hunt,'slide');
collectSupply(slide,'freeze');const gap=slide.gap;run(slide,52);assert(slide.gap>gap);
run(slide,220);assert(!slide.hunt&&slide.escapes===1);
const melt=at(1192);run(melt,1);melt.huntTime=.05;run(melt,10);
assert(!melt.hunt&&melt.escapes===1);run(melt,40);assert(!melt.hunt);
for(const [d,reason] of [[1192,'被雪崩卷入'],[3712,'被狼群追上']]){
 const caught=at(d);run(caught,380,{y:1});
 assert.equal(caught.hearts,2);assert(!caught.hunt&&!caught.finished&&caught.fall);
 assert.equal(caught.why,reason);assert.equal(caught.escapes,0);
 run(caught,180);assert(!caught.fall&&!caught.hunt&&caught.hearts===2);
 const last=at(d);last.hearts=1;run(last,420,{y:1});
 assert(last.finished&&last.fall&&last.hearts===0&&last.fails===1&&last.advice);
 assert.equal(last.why,reason);assert(!last.hunt&&!last.escapes);
 const frozen=[last.d,last.t,last.fails];step(last,blank());
 assert.deepEqual([last.d,last.t,last.fails],frozen);
}
const rock=5*sector+320;
for(const speed of [9,16,21,26]){
 const s=at(rock-51.9,0,speed);run(s,72);assert.equal(s.rockD,rock);
 run(s,350,{y:1});assert(s.stop&&s.d<rock-9&&s.wave>0,'full stop at '+speed);
 const wait=s.d,t=s.snowTicks;run(s,65,{y:-1});assert.equal(s.d,wait);assert.equal(s.snowTicks,t);
 run(s,560);assert(s.stop&&s.wave===0&&s.hearts===3&&!s.hunt);
 run(s,140,{y:-1});assert(s.d>wait&&s.rockDone===rock);
 run(s,380);assert(!s.rockD&&s.hearts===3)
}
const red=at(rock-15);
run(red,600);assert.equal(red.hearts,2);assert.equal(red.why,'闯入落石区');
assert(red.stop&&red.d<=rock-9);run(red,480,{y:-1});assert(red.d>rock-9&&red.hearts===2);
const ramp=at(744,6);run(ramp,480,{jump:true});assert.equal(ramp.clears,1);assert.equal(ramp.hearts,3);
const loss=at(743,6);run(loss,480);assert.equal(loss.clears,0);assert.equal(loss.hearts,2);
assert(loss.d>782&&loss.why==='没越过断崖');
const fox=at(1080);for(const f of features.filter(f=>f.kind==='paw'&&f.d<1200)){
 fox.d=f.d-.01;fox.x=f.x;run(fox,1)
}
assert(fox.foxWins===1&&fox.boost>0);
const lake=at(3649);run(lake,30);assert.equal(lake.hearts,2);
const safeLake=at(3649,-features.find(f=>f.kind==='lake'&&f.d===3651).side*8);
run(safeLake,100);assert.equal(safeLake.hearts,3);
const gold=at(679.94);const opt=features.find(f=>f.kind==='split');
gold.x=opt.x;run(gold,2);assert(gold.goldPass===1&&gold.boost>0);
const wide=at(679.94);run(wide,2);assert(!wide.goldPass&&wide.hearts===3);
const pole=at(679.94,opt.x+opt.r+.3);run(pole,2);assert.equal(pole.hearts,2);
for(let lap=0;lap<24;lap++){
 assert.equal(new Set(routePlan(lap).order).size,6);
 for(let j=0;j<6;j++){
  const d=legStart(lap*6+j);
  assert(Math.abs(wildElevation(d)-wildElevation(d-.001))<.001);
  assert(Math.abs(halfAt(d)-halfAt(d-.001))<.001);
  const before=(wildElevation(d)-wildElevation(d-.01))*100,after=(wildElevation(d+.01)-wildElevation(d))*100;
  assert(Math.abs(before-after)<.0002,'continuous pitch at '+d)
 }
}
for(const i of [1,2,3,4,5,7,8,11,12,68]){
 const d=legStart(i);
 const s=at(d+(i===1?83:118));s.huntStage=i;
 while(s.d<d+Math.max(261,...stretch(i).turns)+1&&!s.finished&&s.t<21){
  const bend=nextBend(s.d);run(s,1,{x:bend?.side||0,edge:true})
 }
 assert(s.bends===stretch(i).turns.length&&s.hearts===3,'controllable bends at '+i+' / '+s.bends+' / '+s.why)
}
const kinds=new Set();setTrack(1);
for(let d=0;d<=100000;d+=80){
 extendJourney(d);assert(features.length<62);assert(features.at(-1).d>d+480);
 assert(features.every(f=>Math.abs(f.x-centerAt(f.d))+f.r<halfAt(f.d)),d);
 for(const f of features){
  if(f.kind==='ice')assert(legAt(f.d)+18<116,'ice must end before the first required edge');
  kinds.add(f.type||f.kind)
 }
}
for(const k of ['tree','fox','hare','ice','pad','jump','wing','eagle','freeze','rush','bend','rock','lake','paw','ring','ball'])assert(kinds.has(k),k);
const far=fresh();far.d=100000;far.x=centerAt(far.d);run(far,5);
assert(far.d>100000&&!far.finished&&Number.isFinite(far.snowMeters));
setTrack(1);
const auto=run(fresh(),120*300);
assert(auto.finished&&auto.hearts===0&&auto.fails===3&&auto.bends===0);
assert(auto.t>=25&&auto.t<60&&auto.d>300&&auto.starAt>0&&auto.why&&auto.advice);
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
// The two cases share a one-heart limit. A patrol can fail afterwards
// without taking the recovered heart back. Misses, flyovers and retries
// must not grant anything. Late forks use the same sign-relative position.
{
 const previous=journeySeed,discipline=alpineMode;
 journeySeed=2;setTrack(1);
 const drop=expeditionAt(0)+airKit.p;
 for(alpineMode of [false,true])for(const [d,x] of [[655,-3.8],[drop,-3]]){
  for(const hearts of [1,2,3]){
   const rider=at(d-.04,x,24);
   rider.hearts=hearts;run(rider,2);
   assert.equal(rider.hearts,Math.min(3,hearts+1));
   assert.equal(rider.healed,Number(hearts<3));
   assert.equal(rider.travelBonus,hearts===3?10:0);
   assert.equal(rider.chime,1);assert.equal(rider.supplies,1);
   assert.equal(rider.tip,hearts===3?'雪币 +10':'生命 +1');
   assert.equal(!!rider.beacon,d===drop);
   const before=[rider.hearts,rider.travelBonus,rider.supplies];
   slopeEvents(rider,blank(),d-.05);
   assert.deepEqual([rider.hearts,rider.travelBonus,rider.supplies],before);
   if(d===drop){
    rider.t=rider.rescueBy+.1;run(rider,1);
    assert.equal(rider.eventMiss,1);assert.equal(rider.hearts,before[0])
   }
  }
  for(const props of [{x:4},{loft:3.5},{rescueLedger:{at:d+2}},{hearts:0,finished:true}]){
   const s=Object.assign(at(d-.1,x),{hearts:1,d},props);
   slopeEvents(s,blank(),d-.1);assert.equal(s.supplies,0);
   assert.equal(s.hearts,props.hearts??1);assert.equal(s.travelBonus,0)
  }
 }
 for(let lap=0;lap<18;lap++){
  const start=lap<2?lap*2160+655:legStart(lap*6+routePlan(lap).roles.indexOf(2))+44;
  const s=at(start-.05,-3.8);
  const f=features.find(f=>f.type==='aid'&&f.d===start);
  assert(f&&Math.abs(f.x-forestKit.x)<1e-6);
  assert.equal(forkMetre(f.d),forestKit.p);
  s.hearts=1;run(s,2);assert.equal(s.hearts,2)
 }
 alpineMode=discipline;journeySeed=previous;setTrack(1)
}
console.log('First aid, full-health bonus, missed and repeated drops, patrol timeout and 18 forest forks OK');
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
settled=null;
const again=settle({...result,week:null,previousBest:oldBest,d:oldBest-1});
assert.equal(again.old,oldBest);assert.equal(save.bestAdventure,oldBest);
assert.equal(bestText({previousBest:1846}),'历史最佳  1,846 m');
assert.equal(bestText({d:1888,previousBest:1846,t:14,pbFlash:10}),'历史最佳  1,888 m');
assert.equal(bestText({d:1470,previousBest:1466,t:2,pbFlash:1,week:w}),'本周最佳  1,470 m');
assert.equal(resultChase({score:987,old:1000}),'差 13 m 追平　14 m 刷新');
assert.equal(resultChase({score:1000,old:1000}),'追平纪录　再滑 1 m 刷新');
assert.equal(bestText({week:w,previousBest:1700}),'本周最佳  1,700 m');
setTrack(1);journeyFlag=17345;
for(let d=0;d<=17320;d+=125)extendJourney(d);
assert.equal(features.filter(f=>f.kind==='personal').length,1);
console.log('Both mountain passes, train and ice jumps, timed rescue, record isolation, flags, weekly ties and prizes OK')

// Exercise real touch values through the physics step. A novice can steer
// without the edge button. Trying to coast through every bend still costs hearts.
for(const seed of [0,1,478,0xffffffff]){
 journeySeed=seed;
 const coast=run(at(0),120*60);
 assert(coast.t>=30&&coast.t<60&&coast.finished&&coast.fails===3);
 for(const manual of [true,false]){
  const s=at(110);
  while(s.d<265&&s.t<20)run(s,1,{x:(nextBend(s.d)?.side||0)*.72,edge:manual});
  assert.deepEqual([s.hearts,s.bends,s.manualBends],[3,3,manual?3:0])
 }
 const s=at(1304,0,15);
 let whistleAt=0;
 while(s.d<1710&&s.t<45){
  step(s,blank());
  assert(!s.hunt&&!s.rockD&&!nextBend(s.d)&&!s.fall);
  if(s.trainPass&&!whistleAt)whistleAt=s.trainPass.at
 }
 assert(s.hearts===3&&whistleAt>20&&whistleAt<30&&s.t<31);
 assert(features.some(f=>f.kind==='viaduct'&&f.d===1717));
 assert.equal(skyWeather(1499).sunset,1);assert.equal(skyWeather(1850).sunset,0);
 assert.equal(quietSlope(1200),false);
 // The trees open before the first gate. Check the actual snow surface,
 // not the mesh: braking and the launch solver use this grade as well.
 assert(wildWidth(104)>=10&&wildWidth(104)<wildWidth(25)-4&&wildWidth(151)>15&&wildWidth(164)-stretch(0).swing>7);
 assert(slopeAt(325)<slopeAt(303)-.12);
 for(let d=1;d<1080;d++){
  const grade=slopeAt(d);
  assert(grade<0&&grade>-.46&&Math.abs(grade-slopeAt(d+1))<.03);
  assert(Math.abs(skyWeather(d).day-skyWeather(d-1).day)<.008)
 }
 assert(skyWeather(790).day>.9&&skyWeather(1060).day===0);
 const places=[];
 for(let n=0;n<110;n++){
  const a=stretch(n);
  if(a.place<0)continue;
  assert(n>=7&&!a.turns.length&&pursuitStart(n)===Infinity);
  // An optional detour cannot put the outside line in the snow bank.
  for(let z=58;z<=232;z+=5){
   const d=legStart(n)+z;
   assert(halfAt(d)-abs(centerAt(d)+6)>3.5);
  }
  places.push(a.place)
 }
 for(let n=0;n+12<=places.length;n+=12)assert.equal(new Set(places.slice(n,n+12)).size,12);
}
journeySeed=378;setTrack(1);
// Each optional line must be completable, and there must be an undamaged
// bypass. Include the release, the three jumps and the moving targets.
const visits=[];
for(let i=7;i<60&&visits.length<12;i++)if(stretch(i).place>=0)visits.push([stretch(i).place,i]);
assert.equal(visits.length,12);
for(const [id,i] of visits)for(const skip of [false,true]){
 const base=legStart(i),s=at(base+57.94,skip?-6:3.6,15);
 assert.equal(skyWeather(base+120).day,[6,8,11].includes(id)?1:0);
 assert.equal(rotorGain({d:base+25})>0,id===0||id===1);
 assert.equal(rotorGain({d:base+305}),0);
 if(id===0||id===1){
  const flight={d:base+134,sightStage:i,sight:1};
  assert(rotorGain(flight)>.5&&rotorGain({...flight,sight:-1})===0)
 }
 s.energy=100;
 const paws=features.filter(f=>f.kind==='paw'&&f.d>=base&&f.d<base+sector);
 while(s.d<base+232&&s.t<25&&!s.finished){
  const z=s.d-base,j=sightMarks.findIndex(m=>m>z);
  const target=id===0?-2:id===2||id===11?-2.35:id===8||id===9?2:
   id===10?paws.find(f=>f.d>s.d)?.x||0:sightLane(id,Math.max(j,0),s.t+.4);
  const x=skip?0:id===1?.16*Math.sign(Math.sin(s.t*4)):s.air&&!s.rideLift?0:clamp((target-s.x)*.38-s.yaw*2.35,-.95,.95);
  const jump=!skip&&(id===0?z>172:id===8||id===9?z>99&&z<118:id===7&&j>=0&&sightMarks[j]-z<15&&sightMarks[j]-z>6);
  run(s,1,{x,jump,boost:!skip&&id===1&&z>64,y:!skip&&id===1?-1:0})
 }
 assert(s.d>=base+232&&s.hearts===3&&!s.rideLift,wildPlaces[id]+' '+s.why);
 assert.equal(s.sightWins,skip?0:1,wildPlaces[id]);
 assert.equal(!!(s.seen&surveyBit(id+11)),!skip);
 assert.equal(s.travelBonus,skip?0:30)
}
save.stamps=1;save.discoveries=0;save.owned=[];settled=null;
const journey=at(1500);
journey.souvenirs=2;
for(const id of [8,9,1,23])discover(journey,id);
const collected=settle(journey);
assert.deepEqual(collected.additions,[23,1,9]);
assert.deepEqual(collected.earned,['board-6']);
const duplicate=saveDiscoveries(journey);
assert.deepEqual(duplicate,{additions:[],earned:[]});
assert.equal(logLabels.length,24);assert.equal(new Set(logOrder).size,24);
const full=saveDiscoveries({seen:0xffffff});
assert.deepEqual(full.earned,['helm-8','board-12','board-14']);
assert.equal(fieldMask(),0xffffff);
console.log('Three hearts, assisted and manual edges, sunset timing, 12 scenic challenges, bypasses and 24 discoveries OK')
assert(readChallenge('#snow='+encodeURIComponent(JSON.stringify([w,'小雪',629,7,0])),w));

// All twelve mid-ride encounters must have a clean line. Run the actual
// steering and landing solver, with no edits after the initial conditions.
{
matchType='adventure';
for(let k=0;k<8;k++){
 journeySeed=(Math.imul(k,2654435761)+378)>>>0;setTrack(1);
 const stages=[];
 for(let i=12;i<100&&stages.length<12;i++)if(stretch(i).story>=0)stages.push(i);
 assert.equal(new Set(stages.map(i=>stretch(i).story)).size,12);
 for(const i of stages){
  const h=stretch(i).story,base=legStart(i)+32;
  if(h===6){
   const wait=at(base+42,0,15),f=activeStory(wait);
   run(wait,360,{y:1});assert(wait.stop&&classPassing(wait));assert.equal(padSignal(wait),'');
   const d=wait.d,lead=episodePos(f,wait)[0];
   run(wait,210,{y:1});assert.equal(wait.d,d);assert(episodePos(f,wait)[0]<lead);
   run(wait,1950,{y:1});assert(!classPassing(wait));assert.equal(padSignal(wait),'up');
   assert.equal(taleCue(wait,'跳'),'');run(wait,180,{y:-1});
   assert(!wait.stop&&wait.d>d&&wait.hearts===3)
  }
  for(const speed of [11,19]){
   const lane=[1,5,1,0,1,2.25,-5,4,-3,-5.5,0,1][h];
   const s=at(base+3,lane,speed);s.t=10;s.energy=100;
   while(s.d<base+183&&s.t<38&&s.hearts===3){
    const z=s.d-base,target=h===4&&z>128?-1.6:lane;
    const steer=z<91||![0,2,4,7,11].includes(h)?.18*Math.sign(Math.sin(s.t*4)):0;
    const x=s.air&&!s.thermal?0:clamp((target-s.x)*.33-s.yaw*2.4+steer,-1,1);
    run(s,1,{x,y:h===10||h===8?-1:0,jump:[2,4,7,11].includes(h)&&z>101&&z<125,boost:h===8&&z>30&&z<32})
   }
   assert(s.tales&1<<h,trailActs[h]+' unavailable at seed '+k);
   assert.equal(s.hearts,3,trailActs[h]+' '+s.why);
   assert(s.d>=base+183)
  }
 }
}
}
// Revisit a distant route without depending on the preceding simulation.
{
for(let k=1;k<=36;k++){
 journeySeed=k*31;setTrack(1);
 const seen=new Set();
 for(let i=12;i<1800;i++){
  const start=legStart(i),a=stretch(i);
  assert.equal(journeyStage(start-1e-6),i-1);
  assert.equal(journeyStage(start),i);
  assert.equal(journeyStage(start+legSpan(i)-.001),i);
  assert(legSpan(i)>=324&&legSpan(i)<=548);
  if(a.place>=0)seen.add(a.place);
  if(a.rest)assert(!a.turns.length&&pursuitStart(i)===Infinity&&a.place===-1&&a.story<0);
  if(a.role===3)assert(!a.rest&&a.story<0);
 }
 assert.equal(seen.size,12);
 const s=at(509207),q=JSON.stringify(features);assert(features.length<130);
 at(509207);assert.equal(JSON.stringify(features),q)
}
}
console.log('192 clean encounter routes, 36 long expeditions, deterministic seeking and quiet valleys OK')

// An integer PB is tied for the full metre. Crossing while on the rope
// must also mark a replay moment, exactly once.
{
 matchType='adventure';journeySeed=378;
 const s=at(80.98);s.t=6;s.previousBest=80;
 personalBestStep(s);assert(!s.pbFlash);
 ropeStep(s,blank(),DT);
 assert.equal(s.pbFlash,6);assert.equal(s.starName,'刷新纪录');
 s.t=7;personalBestStep(s);assert.equal(s.pbFlash,6);
 for(let k=0;k<24;k++){
  journeySeed=(k*0x9e3779b1)>>>0;
  for(const kind of [0,1]){
   let prior;
   for(let cycle=0;cycle<6;cycle++){
    const draw=i=>expeditionDraw(cycle*12+i,kind);
    const deck=Array.from({length:12},(_,i)=>draw(i));
    assert.equal(new Set(deck).size,12);
    assert.deepEqual(deck.slice().reverse(),deck.map((_,i)=>draw(11-i)));
    if(prior){assert.notEqual(deck[0],prior[11]);assert.notDeepEqual(deck,prior)}
    prior=deck
   }
  }
 }
}
// From the start, only use controls. Never move the rider by hand, clear
// a hazard or reset lives between the first stars and the railway.
for(const seed of [378,2654436139,1013904604,3668340365]){
 journeySeed=seed;setTrack(1);
 const s=fresh();let escaped,quiet,whistle,lives;
 while(!s.finished&&s.d<1710&&s.t<165){
  const u=blank(),bend=nextBend(s.d);
  if(!s.air){
   if(bend){u.x=bend.side*.78;u.edge=true}
   else {
    let x=0;
    if(s.d<91)x=features.find(f=>f.d>s.d&&f.type==='spark')?.x||0;
    if(s.d>=265&&s.d<312)x=.4;
    const guest=features.find(f=>f.kind==='guest'&&f.d+6>s.d&&f.d-s.d<56);
    if(guest)x=-guest.side*4.2;
    if(forkMetre(s.d)>=615&&forkMetre(s.d)<832)x=-3.5;
    if(s.d>=1070&&s.d<1170)x=-.3;
    if(quietSlope(s.d))x=s.d<1644?4.4*Math.sin((s.d-1304)*.067):-3.8;
    u.x=clamp((x-s.x)*.31-s.yaw*2.45,-.9,.9);
    if(s.speed>16&&Math.abs(u.x)<.16&&!quietSlope(s.d))u.x+=.2*Math.sign(Math.sin(s.t*4));
    if(s.hunt&&s.energy===100)u.boost=true
   }
  }
  step(s,u);
  if(!escaped&&s.escapes)escaped=s.t;
  if(!quiet&&s.d>=1304){quiet=s.t;lives=s.hearts}
  if(s.trainPass&&!whistle)whistle=s.trainPass.at
 }
 assert(s.d>=1710&&s.sparks>=3&&s.jumps&&s.bends&&escaped<quiet);
 assert.equal(s.hearts,lives);
 assert(whistle-quiet>20&&whistle-quiet<30&&whistle-escaped<30.5)
}
console.log('PB, multi-cycle draws and continuous opening to railway OK')

// Surviving an avalanche with one heart still leads to the train. This
// must not grant an escape reward or trigger a second time at the bridge.
{
 const caught=at(1192,0,12);
 Object.assign(caught,{huntStage:3,hunt:'slide',huntTime:8,gap:.01,hearts:2});
 run(caught,2);assert.equal(caught.why,'被雪崩卷入');
 assert.equal(caught.hearts,1);assert.equal(caught.escapes,0);
 const survivor=at(1643.94,0,18.6);survivor.hearts=caught.hearts;
 run(survivor,2);const train=survivor.trainPass;
 assert.equal(train?.bridge,1717);
 run(survivor,240);assert(survivor.d>1670&&survivor.trainPass===train);
 assert.equal(survivor.escapes,0);
 const recovering=at(1643.97);recovering.fall=.15;
 run(recovering,35);assert.equal(recovering.trainPass?.bridge,1717);
 const parked=at(1643.92,0,0);parked.stop=true;
 run(parked,120*90,{y:1});assert(!parked.trainPass&&parked.d<1644);
 run(parked,30,{y:-1});const pass=parked.trainPass;
 assert(pass&&pass.bridge===1717&&pass.at>90);
 run(parked,120*11,{y:1});
 assert(parked.stop&&parked.trainPass===pass&&parked.t-pass.at>10);
 assert(!fresh().trainPass);
 // Every later bridge uses its own actual location, not the opening's
 // distance, nor a repeated wall-clock alarm.
 for(let stage=12;stage<150;stage++)if(stretch(stage).rest){
  const base=legStart(stage),r=at(base);
  const bridge=features.find(f=>f.kind==='viaduct'&&f.d>base&&f.d<legStart(stage+1));
  assert(bridge);
  r.d=bridge.d-73.04;
  run(r,2);assert.equal(r.trainPass?.bridge,bridge.d)
 }
}
console.log('Railway approach with one heart, fall recovery, parked rider and later valleys OK')

// A rescue continues the original run. A restart or weekly entry cannot claim it.
{
 matchType='adventure';journeySeed=378;
 const dead={finished:true,hearts:0,d:300};
 assert(canRescue(dead));
 for(const wrong of [{d:299.99},{week:0},{hearts:1},{finished:false},{rescueLedger:{}}])assert(!canRescue({...dead,...wrong}));
 for(matchType of ['career','race','lan','free','school'])assert(!canRescue(dead));
 matchType='adventure';
 for(const d of [1192,3712]){
  const s=at(d);
  s.hearts=1;run(s,420,{y:1});
  assert(canRescue(s));settled=null;const first=settle(s);
  const {d:here,t,snowTicks,snowMeters,energy}=s;
  if(d===1192){
   const plan=rescueGoal(s,{...first,old:8000});
   assert.equal(plan.kind,'train');assert.equal(plan.accent,distanceText(1644-Math.floor(here)));
   assert.match(plan.detail,/雪崩已停|狼群已撤离/)
  }
  assert(resumeAdventure(s)&&!resumeAdventure(s));
  assert.equal(settled,null);assert.equal(s.rescueLedger.score,first.score);
  assert.equal(s.hearts,1);assert(!s.retreat&&!s.hunt&&!s.escapes&&!s.fall&&!s.finished);
  run(s,140);assert(rotorGain(s)>.8);
  run(s,120*30,{x:1,y:1,jump:true});assert.equal(rotorGain(s),0);
  assert.deepEqual([s.d,s.t,s.snowTicks,s.snowMeters,s.energy],[here,t,snowTicks,snowMeters,energy]);
  assert(s.rescueReady&&!s.safe&&s.stop);
  run(s,1,{y:-1});assert(!s.rescueReady&&!s.stop&&s.d>here&&s.safe>4.98);
  run(s,595);crash(s,'保护中','');assert(!s.finished&&!s.hunt&&!s.escapes);
  run(s,7);assert.equal(s.safe,0);crash(s,'再次摔倒','');assert(s.finished&&!canRescue(s));
  const final=settle(s);assert(final.score>first.score);assert(!resumeAdventure(s))
 }
 // A crash in a gap must retry its real jump, not credit an escape or double-pay the approach.
 const cliff=at(743,6);cliff.hearts=1;run(cliff,480);
 assert.equal(cliff.why,'没越过断崖');const lip=rescueRamp(cliff);
 assert(lip&&lip.chasm);settled=null;const first=settle(cliff);
 const meters=cliff.snowMeters,energy=cliff.energy;
 const plan=rescueGoal(cliff,{...first,old:first.score+3});assert.equal(plan.kind,'jump');
 assert(resumeAdventure(cliff));assert(cliff.d<lip.d-lip.len&&cliff.x===lip.x&&!cliff.bridge);
 assert(plan.detail.includes(distanceText(cliff.d)));
 run(cliff,1,{y:-1});
 while(cliff.d<lip.d-4&&cliff.t<12)run(cliff,1,{jump:true});
 assert(cliff.d>lip.d-5);assert.equal(cliff.snowMeters,meters);assert.equal(cliff.energy,energy);
 run(cliff,260,{jump:true});assert.equal(cliff.clears,1);assert(cliff.d>first.score&&!cliff.finished);
 const red=at(rock-15);red.hearts=1;run(red,90);settled=null;settle(red);assert(resumeAdventure(red));
 assert(!red.rockD&&red.rockDone===rock);run(red,350,{y:-1});assert(red.d>rock&&!red.finished);
 // Both exits commit immediately. The second delta and the first cache sum to one run.
 const s=at(1192);Object.assign(s,{hearts:1,previousBest:1222,manualBends:4,bends:5,travelBonus:40,foxSaved:true,slideEscapes:2,wolfEscapes:1,caves:2,seen:1,souvenirs:1});
 Object.assign(save,{expedition:{},bestAdventure:1222,discoveries:0,stamps:0,owned:[]});
 const {coins,runs}=save;
 settled=null;crash(s,'摔倒','');const a=settle(s);
 assert.equal(save.coins,coins+a.coins);assert.equal(save.runs,runs+1);
 assert.equal(rescueGoal(s,a).accent,'31 m');assert(resumeAdventure(s));run(s,1,{y:-1});
 Object.assign(s,{safe:0,d:1452,bends:7,manualBends:6,travelBonus:80,slideEscapes:3,caves:4,seen:3,souvenirs:3});
 crash(s,'结束','');const b=settle(s);assert.equal(b,settle(s));
 assert.equal(b.coins,14*8+7*2+80);assert.equal(save.coins,coins+b.coins);
 assert.equal(b.won,3);assert.equal(new Set(b.additions).size,b.additions.length);
 assert.equal(save.runs,runs+1);assert.equal(save.bestAdventure,1452);assert.equal(b.old,1222);
 const p=save.expedition;
 assert.deepEqual([p.runs,p.tour,p.bends,p.rescues,p.slides,p.wolves,p.caves],[1,1452,6,1,3,1,4]);
 assert(!fresh().rescueLedger&&!fresh().rescueReady)
}
console.log('Single rescue, pursuit clearance, manual push-off, jump retry and incremental settlement OK')

// Forecasts follow the live route, active equipment and exact point of re-entry.
{
 matchType='adventure';journeySeed=378;
 Object.assign(save,{xp:0,sport:'snowboard',owned:[],expedition:{},stamps:0,discoveries:0});
 const plan=(d,old=0,why='')=>rescueGoal({...at(d),why},{score:Math.floor(d),old});
 assert.equal(plan(1878.9,1964).accent,'87 m');
 assert.equal(plan(1964,1964).accent,'1 m');
 assert.notEqual(plan(1965,1964).kind,'record');
 assert.equal(plan(620).kind,'fork');assert.equal(plan(620).accent,'60 m');
 assert.match(plan(620).detail,/白桦灯谷.*蓝冰天脊/);
 assert.notEqual(plan(680).kind,'fork');
 assert.match(plan(1195,1210,'被狼群追上').detail,/狼群已撤离/);
 save.audio=false;assert.match(plan(1643.8).suffix,/列车/);
 save.audio=true;assert.match(plan(1643.8).suffix,/汽笛/);
 assert.equal(plan(1643.8).accent,'1 m');assert.notEqual(plan(1644).kind,'train');
 assert.equal(plan(410,0,'冰面失抓').kind,'safe');
 assert.equal(plan(9999).kind,'kit');assert.equal(plan(9999).accent,'1 m');
 save.owned=['pack-6'];assert.notEqual(plan(9999).kind,'kit');
 save.discoveries=7;
 assert.match(plan(360).suffix,/碧浪单板/);
 save.sport='ski';selectRack('ski');
 assert.match(plan(360).suffix,/碧浪粉雪双板/);
 save.owned=['pack-6','ski-6'];assert.notEqual(plan(360).kind,'kit');
 save.discoveries=0;
 const landmark=legStart(7)+90;
 const vista=plan(landmark-60);assert.equal(vista.kind,'vista');assert.equal(vista.accent,'60 m');
 save.expedition.visited=1<<stretch(7).place;
 assert.notEqual(plan(landmark-60).kind,'vista');
 for(let i=12;i<72;i++){
  const stage=stretch(i);
  if(stage.rest){
   const edge=legStart(i)+viaductOffset(i)-73;
   const goal=plan(edge-53);assert.equal(goal.kind,'train');assert.equal(goal.accent,'53 m')
  }
  if(stage.role===2){
   const fork=plan(legStart(i)+12);assert.equal(fork.kind,'fork');
   assert.equal(fork.accent,'57 m');assert.match(fork.detail,/紫晶秘径/)
  }
 }
}
console.log('Contextual rescue: record ties, junctions, pursuit, train, owned gear, both disciplines and remote landmarks OK')

// Long-form adventure. Exercise the same boundary crossings as the simulation;
// use direct samples for the later valleys so this test can also seek backwards.
{
 matchType='adventure';save.expedition={};save.coins=0;save.owned=[];
 function outing(seed=731){
  settled=null;journeySeed=seed;setTrack(1);return fresh()
 }
 function chooseRoad(s,lap,code){
  const d=routeDoor(lap);
  extendJourney(d);
  Object.assign(s,{d:d+.01,x:{L:-3,R:6,S:-9}[code]});
  forkStep(s,d-.01);courierStep(s,d-.01)
 }
 const high=outing();chooseRoad(high,0,'R');
 const east=[680,700,750,804,970,1700,2700].map(mountainX);
 assert.equal(east[0],0);assert(east[1]>0&&east[2]>east[1]);
 assert.equal(east.at(-1),38);
 const summer=heightAt(2400),chase=wolves(1160);
 const low=outing();chooseRoad(low,0,'L');
 assert.equal(mountainX(2400),-38);assert.equal(mountainX(1700)-east[5],-76);
 assert.notEqual(heightAt(2400),summer);assert.notEqual(wolves(1160),chase);
 chooseRoad(low,1,'L');assert.equal(mountainX(3500),-76);
 assert.equal(mountainX(900),-38);assert.equal(mountainX(320),0);
 const s=outing();
 takeKit(s,655);assert.equal(s.healed,0);assert.equal(s.travelBonus,10);
 for(let i=1;i<=9;i++){
  s.hearts=1;
  takeKit(s,i*1300,i%2===1);takeKit(s,i*1300,true);
  assert.equal(s.hearts,i<=3?2:1)
 }
 assert.equal(s.healed,3);assert.equal(s.travelBonus,70);
 s.d=14435;s.hearts=0;s.finished=true;
 settle(s);assert(resumeAdventure(s));takeKit(s,14783,true);
 assert.equal(s.hearts,1);assert.equal(s.healed,3);
 let ignored=outing();ignored.d=355;courierStep(ignored,353);
 assert(!ignored.errand&&ignored.travelBonus===0);
 let wrong=outing();wrong.d=355;wrong.x=-5;courierStep(wrong,353);
 assert.equal(wrong.errand.id,0);chooseRoad(wrong,0,'R');assert(!wrong.errand);
 assert.equal(wrong.hearts,3);assert.equal(wrong.deliveries,0);
 // Start an actual moving run and cross the optional village pickup.
 const rider=outing();Object.assign(rider,{d:348,x:-5.1,speed:14,stop:false});
 run(rider,76);assert(rider.d>354);assert.equal(rider.errand?.name,'山口来信');
 chooseRoad(rider,0,'L');rider.d=rider.errand.target+.03;rider.x=rider.errand.x;
 courierStep(rider,rider.d-.07);
 assert.equal(rider.deliveries,1);assert.equal(rider.travelBonus,80);assert(rider.reunion.at>rider.d);
 const coins=save.coins;assert(bankAdventure(rider));assert(!bankAdventure(rider)&&!canRescue(rider));
 assert.equal(save.coins-coins,settled.coins);assert.equal(save.expedition.locals[0],1);
 const second=outing();second.x=-5;second.d=355;courierStep(second,353);assert.equal(second.errand.name,'未寄的回信');
 assert.match(postText({...second,d:600}),/跳台|蓝冰/);
 const welcome=outing();welcome.d=291;courierStep(welcome,290);
 assert.match(postText(welcome),/金信封/);
 const late=outing();late.d=354.01;late.x=5.1;courierStep(late,353.9);chooseRoad(late,0,'R');
 Object.assign(late,{d:late.errand.target-12,x:late.errand.x,speed:9});
 assert.match(postText(late),/50 km/);late.d+=12.01;courierStep(late,late.d-.1);
 assert.equal(late.deliveries,0);assert(!late.errand);
 const cache=outing();cache.x=5;cache.d=2514.1;courierStep(cache,2513);
 assert.equal(cache.errand.route,'RS');chooseRoad(cache,1,'R');assert.equal(cache.errand.step,1);
 assert(!cache.errand.target);chooseRoad(cache,2,'S');assert(cache.errand.target);
 cache.d=cache.errand.target+.01;cache.x=cache.errand.x;
 courierStep(cache,cache.d-.05);courierStep(cache,cache.d-.05);
 assert.equal(cache.deliveries,1);assert.equal(cache.travelBonus,240);
 // Check all story chains and their action requirements, not just the rewards.
 for(let id=0;id<6;id++)for(let chapter=0;chapter<3;chapter++){
  const local=outing(111+id*3+chapter);local.locals=Array(6).fill(chapter);
  const j=local.errand=trailJob(local,meeting(2),id);
  for(const [i,c] of [...j.route].entries())chooseRoad(local,2+i,c);
  Object.assign(local,{x:j.x,d:j.target+.01,clearLap:j.landing,forestRuns:1,tuck:1,speed:j.skill==='slow'?7:16});
  courierStep(local,j.target-.02);
  assert.equal(local.locals[id],chapter+1,j.name);assert.equal(local.deliveryCoins,j.prize)
 }
 save.expedition.locals=[3,3,0,0,0,0];outing();
 const visiting=meeting(0).offers;
 assert(visiting.every(o=>o.id>=3));assert.notEqual(visiting[0].id,visiting[1].id);
 for(const seed of [11,77,316]){
  const motor=outing(seed);let previous=-1,count=0,unique=new Set(),mixed=false;
  for(let i=12;i<226;i++){
   const a=stretch(i).pass;
   if(!a)continue;
   assert.equal(a.serial,count++);assert.notEqual(a.id,previous);
   previous=a.id;unique.add(a.id);
   if(count%8===0){assert.equal(unique.size,8);unique.clear()}
   const base=legStart(i);extendJourney(base+2);
   for(const m of a.marks){
    if(m.k!==a.id)mixed=true;
    motor.d=base+m.p+.013;
    Object.assign(motor,{x:m.k===7?-7*sg(passTarget(m,4)||1):m.k===5?-m.x:passTarget(m,4),t:4,tuck:1,air:+[3,6].includes(m.k),loft:2});
    passStep(motor,base+m.p-.012);assert(!motor.fall);
    assert.equal(motor.passHits,m.j+1,a.id+' / '+m.k)
   }
   motor.d=base+a.exit+.01;passStep(motor,motor.d-.02);
   const credit=motor.travelBonus;
   passStep(motor,motor.d-.02);
   assert.equal(motor.passWins,count);assert.equal(motor.travelBonus,credit)
  }
  assert(mixed&&count>24);assert.equal(motor.passMarks,255)
 }
 // An encounter may take place far above its fork. It must remain
 // reachable, cannot cut through the sunset or vanish on cache eviction.
 for(const seed of [12,73,305]){
  outing(seed);let roaming=0,still=0;
  for(let lap=2;lap<54;lap++){
   const a=meeting(lap);
   assert(a.at<a.fork-42&&a.at>=legStart(lap*6)&&!quietSlope(a.at));
   assert.equal(nearMeeting(a.at-.01).lap,lap);
   if(a.offers.length&&a.at<a.fork-300){roaming++;assert(stretch(journeyStage(a.at)).place>=0)}
   if(!a.offers.length)still++;
   itineraries.clear();assert.deepEqual(meeting(lap),a)
  }
  assert(roaming>0&&still>0)
 }
 const novice=outing();
 assert(!canBankRide(novice));
 for(let i=12;i<100;i++){
  const a=stretch(i).pass;
  if(a?.id!==0)continue;
  const m=a.marks[0];
  Object.assign(novice,{d:legStart(i)+m.p+.04,x:-7*m.side,safe:0});
  passStep(novice,novice.d-.06);
  assert.equal(novice.hearts,2);assert.equal(novice.why,'擦到冰壁');break
 }
}
console.log('Permanent valleys, three shared heals across rescue, bank once, 18 errands, route-locked treasure and shuffled 90 km stamp runs OK')
trailStories=whiteArcEncounters({snowHash,legStart,legSpan,stretch,routeAt,journeyStage,centerAt,halfAt,sightTasks,fieldTasks,markMoment,note,passageNames});
// Full village approach on both disciplines. No position teleports,
// invulnerability or direct objective calls once the run starts.
{
 const oldSport=alpineMode;
 save.expedition={};
 for(const seed of [12,64,15,731,18,274])for(const ski of [false,true])for(const side of [-1,1]){
  journeySeed=seed;alpineMode=ski;setTrack(1);
  const s=Object.assign(fresh(),{d:0,x:0,speed:10,stop:false});
  trailStories.begin(s,save.expedition);
  const aim=x=>clamp(.145*(x-s.x)-s.yaw*1.45,-.85,.85);
  while(s.d<858&&!s.finished&&s.t<120){
   const u=blank(),d=s.d,f=nextBend(d);
   if(f)u.x=f.side*.63;
   else if(d>266&&d<393)u.x=aim(side*5.1);
   else if(d>393&&d<443)u.x=aim(side*6.65);
   else if(d>617&&d<818)u.x=aim(side<0?-2.8:6);
   else if(s.errand?.target)u.x=aim(s.errand.x);
   u.jump=side>0&&d>742&&d<773;
   if(s.stop)u.y=-1;
   step(s,u)
  }
  assert.equal(s.hearts,3);assert.equal(s.deliveries,1);
  assert.equal(s.deliveryCoins,side<0?80:100);
  assert.equal(s.trailMemory&3,side<0?1:2);
  assert.equal(s.reunion.variant,side<0?0:2)
 }
 alpineMode=oldSport
}
console.log('Village to recipient, 24 continuous descents on both disciplines and both branches OK')

// Leave the actual result, revive, collect new memories and finish again.
// The reward on the first result cannot be duplicated by the second one.
{
 save.expedition={};save.coins=0;settled=null;
 const s=at(3320);trailStories.begin(s,save.expedition);
 const {LETTER,LENS}=trailStories.marks;
 Object.assign(s,{trailMemory:LETTER,bellWins:1,hearts:1,tunes:4,travelBonus:25});
 crash(s,'摔倒','');const first=settle(s);
 assert.equal(save.expedition.trailMemory,LETTER);assert.equal(save.expedition.tunes,4);
 assert.equal(fieldBook(9).total,0);
 trailStories.settle({trailMemory:0,fieldBadges:0x41},save.expedition);
 trailStories.settle({trailMemory:0,fieldBadges:0x40},save.expedition);
 assert.equal(fieldBook(9).total,2);assert(fieldBook(9).cards[0].own);
 assert(fieldBook(9).cards[6].own);assert.equal(fieldBook(9).cards.length,8);
 const wallet=save.coins;
 assert(resumeAdventure(s));assert.equal(s.travelBonus,25);
 Object.assign(s,{trailMemory:LETTER|LENS,hearts:0,finished:true});
 const again=settle(s);assert.equal(again.coins,first.coins);
 assert.equal(save.coins,wallet);assert.equal(save.expedition.trailMemory,LETTER|LENS);
 assert.match(trailAlbum(6).prize,/1\/8/);
 assert.equal(save.expedition.runs,1)
}
console.log('Original village routes with trail memories active, single payout after rescue OK')
