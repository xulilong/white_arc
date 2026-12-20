const assert=require('node:assert/strict'),startID=0;
function pulse(){}
function ride(s,seconds,keys={}){
 const u={...blank(),...keys};
 for(let i=0;i<Math.round(seconds*120)&&!s.finished;i++)step(s,u)
}
function approachFeature(f,from=10,offset=0){
 const d=f.d-from,s={...fresh(),d,x:f.x+offset,speed:14,safe:0,section:part(d)};
 s.checked=s.pass=gates.filter(g=>g.d<=d).length;
 return s
}
// A thumb travelling a little over half the radius must be able to chain a turn.
matchType='free';setTrack(1);
for(const dir of [1,-1]){
 const s=fresh();
 ride(s,1,{edge:true,x:dir*.55});ride(s,1,{edge:true,x:-dir*.55});ride(s,.12);
 assert.equal(s.arc,2);assert.equal(s.turns,1);assert.equal(s.bonus,1);assert(s.bestArc>4)
}
for(matchType of ['free','career','race'])for(boardID of [0,1,2])for(const dir of [-1,1]){
 setTrack(1);const s=fresh();
 ride(s,.68,{load:-.72});ride(s,.05);ride(s,.66,{jump:true,spin:dir});
 let frames=0,peak=0;
 do{step(s,blank());peak=Math.max(peak,s.loft);frames++}while(s.air&&frames<160);
 assert(abs(frames*DT-s.airtime)<=DT);assert(peak>.53);
 assert.equal(s.stance,dir*2);assert(abs(s.angle)<.01);assert.equal(s.cleanAir,1);assert.equal(s.fails,0)
}
boardID=0;
let jumpCount=0;
for(const id of stations){
 matchType='school';setTrack(id);assert.equal(features.length,0);
 matchType='free';setTrack(id);assert(features.length&&features.every(f=>f.kind==='jump'||course.zone>0));
 matchType='race';setTrack(id);
 const plan=JSON.stringify(features);
 matchType='lan';setTrack(id);assert.equal(JSON.stringify(features),plan);
 assert.equal(features.length,terrainPlans[id].length);
 for(const f of features){
  assert(f.d>40&&f.d<TOTAL-35&&starts.every(v=>abs(v-f.d)>=22));
  assert(abs(f.off)+f.r<halfAt(f.d)-1);
  assert(gates.every(g=>abs(g.d-f.d)>10));
  if(f.kind==='ice'){
   assert(icy(f.x,f.d));assert(!icy(f.x-2*f.off,f.d));assert(!icePatch(f,f.d+19,f.x))
  }else if(f.kind==='jump'){
   jumpCount++;
   const ramp=approachFeature(f),bypass=approachFeature(f,10,-f.side*(f.r+2));
   ride(ramp,2.5);ride(bypass,2.5);
   assert.equal(ramp.jumps,1);assert.equal(ramp.rampLands,1);assert.equal(bypass.jumps,0);
   assert.equal(ramp.loft,0);assert(!ramp.fall);
   const held=approachFeature(f);
   ride(held,2.6,{jump:true,spin:.5});ride(held,.5);
   assert.equal(held.stance,1);assert.equal(held.rampLands,1);assert.equal(held.airs,1);
   assert.equal(held.jumps,1);assert(!held.fall);assert(held.airtime>ramp.airtime)
  }else if(f.kind==='pad'){
   for(const [keys,falls] of [[{edge:true},1],[{},0],[{y:1,edge:true},0]]){
    const s=approachFeature(f,.06);step(s,blank());assert(s.impact>0);
    ride(s,.5,keys);assert.equal(s.fails,falls);assert.equal(s.savedHits,1-falls)
   }
   const side=approachFeature(f,.06,f.r);step(side,blank());assert(!side.impact&&side.contactLock)
  }else if(f.animal){
   const s=approachFeature(f,7.02);s.heat=3;s.t=5;
   s.x=crossingX(f,s.t+.5,3);step(s,blank());
   assert.equal(s.yieldAt,f.d);assert(s.speed<12&&!s.fall);
   assert.notEqual(crossingX(f,1,1),crossingX(f,1,2))
  }
 }
}
matchType='race';setTrack(1);
const rider=()=>({...fresh(),x:centerAt(120),d:120,speed:18,safe:0});
const front=s=>({id:8,d:s.d+.75,x:s.x,speed:8,y:0});
for(const mod of [{done:true},{out:true},{air:1},{fall:1},{safe:1},{tick:100},{d:118}]){
 const s=rider();raceContact(s,[{...front(s),...mod}]);assert(!s.contacts)
}
for(const mod of [{air:1},{safe:1},{d:30},{speed:2}]){
 const s={...rider(),...mod};raceContact(s,[front(s)]);assert(!s.contacts)
}
{
 const leader=rider(),chaser=rider();leader.speed=8;leader.d+=.75;
 raceContact(leader,[{state:chaser}]);assert(!leader.contacts);
 raceContact(chaser,[{state:leader}]);assert(chaser.impact);
 raceContact(chaser,[{state:leader}]);assert.equal(chaser.contacts,1);
 ride(chaser,.35,{edge:true});ride(chaser,.15);assert.equal(chaser.savedHits,1);assert(!chaser.fall);
 const cut=rider();cut.yaw=.61;
 raceContact(cut,[{...front(cut),x:cut.x+.58,d:cut.d,speed:14}]);assert(cut.impact);
 ride(cut,.5,{edge:true,x:.7});assert.equal(cut.fails,1);
 const brush=rider();raceContact(brush,[{...front(brush),speed:17}]);assert(brush.contacts&&!brush.impact)
}
for(const gap of [-6,10,24]){
 const s=rider(),pack=[{...front(s),d:s.d+gap}],g={x:s.x,d:s.d,r:4,racing:true};
 trackChase(s,blank(),DT,pack,true);
 const hit=()=>gateResult(s,g,g.x,s.d-1);
 hit();gateResult(s,g,g.x+10,s.d-1);hit();assert(!s.chaseWindow);
 hit();assert.equal(!!s.chaseWindow,gap>=16);
 s.energy=100;step(s,{...blank(),boost:true});step(s,{...blank(),y:-1});
 assert.equal(s.chases,Number(gap>=16));
 if(s.chases){assert(s.chaseLock&&s.boost>2.8);hit();hit();assert(!s.chaseWindow)}
}
matchType='school';setTrack(1);
{
 const idle=fresh();ride(idle,120);assert(idle.finished);assert.equal(settle(idle).xp,0);assert(!save.runs);
 settled=null;
 lesson=save.checkpoint=5;
 const s=fresh();prepareSchool(s);
 for(let i=0;i<120*120&&!s.finished;i++){
  const u=[{load:.72,x:1},{jump:s.t-lessonEnd<.58},{edge:true,boost:s.energy===100}][lesson-5];
  if(lesson===5&&s.half)Object.assign(u,{x:0,load:0});
  step(s,{...blank(),...u});trainingStep(s);assert.equal(save.checkpoint,lesson%8)
 }
 assert.equal(lesson,8);assert(save.schoolDone);assert.equal(settle(s).coins,200);assert.equal(save.xp,0);assert.equal(save.runs,1);
}
console.log('S-turns, 18 deck/spin combinations, '+jumpCount+' jumps, alternate lines, crossings, contacts, chase and advanced lessons OK')
// Even a graduate reopening the course starts with the same five guided moves.
lesson=save.checkpoint;
const repeat=fresh();prepareSchool(repeat);assert(repeat.stop&&repeat.firstSlide.part===0);
save.schoolDone=false;
for(const dir of [-1,1]){
 save.checkpoint=lesson=0;save.firstSlide=true;
 let s=fresh();prepareSchool(s);
 const run=(seconds,keys={})=>{
  const u={...blank(),...keys};
  for(let i=0;i<seconds*120&&!s.finished;i++){step(s,u);trainingStep(s)}
 };
 run(7,{jump:true,x:dir,edge:true});assert.equal(s.d,0);assert.equal(lesson,0);
 run(.65,{y:-1});assert.equal(lesson,1);
 run(10);const atRest=s.d;run(5);assert.equal(s.d,atRest);assert.equal(lesson,1);
 run(2.4,{edge:true,x:dir*.32});assert.equal(lesson,2);assert.equal(save.firstRight,dir>0);
 run(7,{edge:true,x:dir});assert.equal(lesson,2);
 if(dir>0){
  s=fresh();prepareSchool(s);assert(s.stop);assert.equal(s.firstSlide.side,dir);
  run(.55,{y:-1})
 }
 run(2.4,{edge:true,x:-dir*.63});assert.equal(lesson,3);assert(!s.finished);
 run(1.8,{y:1});assert(!s.finished&&s.stop);assert.equal(save.checkpoint,4);
 if(dir>0){s=fresh();prepareSchool(s);assert(s.stop&&s.firstSlide.lip===34)}
 run(.6,{y:-1});run(.2,{jump:true});run(12);
 assert.equal(s.jumps,0);assert.equal(lesson,4);assert(s.firstSlide.lip>s.d);
 run(.8,{jump:true});if(dir>0)run(.7,{jump:true});
 run(.4);assert(!s.finished);run(2.4);
 assert.equal(s.fails,0);assert.equal(s.rampLands,1);assert(s.finished);
 assert.equal(save.checkpoint,5);assert.equal(save.schoolDone,false);assert(!save.firstSlide);
 setTrack(1);const more=fresh();prepareSchool(more);assert(!more.firstSlide);assert.equal(lessons[lesson],'平花')
}
console.log('First ride: real arcs in either order, idle protection, save, brake and advanced handoff OK')
