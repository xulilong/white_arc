const assert=require('node:assert/strict');
const firstMoves=Array(5),lessons=Array(8);
let lens=0,touchUI=false,lesson=0;const save={manualEdge:false};
function pulse(){}
let tested=0;
assert.equal(drills.length,12);
assert.equal(coach.rate,1);
for(const d of drills){
 for(const [,id] of d.steps){
  const pad=describeCue(id,true),keys=describeCue(id,false);
  assert(pad.label&&keys.label);
  assert(pad.buttons.every(button=>handTargets[button]));
  assert(keys.buttons.every(button=>/^(Shift|Tab|空格|[A-Z])$/.test(button)));
 }
}
for(matchType of ['free','career','school','race']){
 for(const map of stations)for(boardID of [0,1,2])for(feel of [.77,1,1.22]){
  setTrack(map);
  const track=JSON.stringify(gates);
  for(const [index,d] of drills.entries()){
   if(rampDrill(index))continue; // The two jump drills use a dedicated lane below.
   if(dedicatedDrill(index))setTrack(1);
   const samples=demoClip(index),last=samples.at(-1);
   assert.equal(last.fails,0,d.tab+' on '+map);
   assert.equal(d.steps.length,3);
   for(const [t] of d.steps)assert(t>=0&&t<d.end);
   if(index===0)assert(last.turns&&last.bonus);
   if(index===1){assert.equal(last.boosts,1);assert(boostViewed(last))}
   if(index===2)assert(samples.some(s=>s.stop)&&!last.stop);
   if(index===3)assert.equal(last.flips,1);
   if(index===4)assert(last.cleanAir&&last.chargeType===-1);
   if(index===5)assert(last.cleanAir&&last.grabTime>.23&&last.stance===2);
   if(index===6)assert(last.arc);
   if(index===10||index===11){assert.equal(last.rhythm,index-9);assert.equal(last.beats,3)}
   if(matchType==='free'){
    const s=fresh();if(index===1)s.energy=82;
    practiceDrill={index,lens};
    for(let tick=0;practiceDrill&&tick<Math.round(d.end/DT);tick++){
     const u={...blank(),...d.input(tick*DT)};
     step(s,u);if(index===7&&s.t>1.8)lens=(lens+1)%3;
     checkPractice(s,u);
     if(index===1&&s.boost){assert(practiceDrill);assert.equal(liveCoach(s).id,'glide')}
    }
    assert.equal(practiceDrill,null,d.tab+' should complete');
   }
   if(dedicatedDrill(index))setTrack(map);
   tested++
  }
  assert.equal(JSON.stringify(gates),track);
 }
}
for(const index of [8,9]){
 matchType='clinic';bigLesson=index===9;setTrack(1);
 const last=demoClip(index).at(-1);
 assert.equal(last.rampLands,1);assert.equal(last.fails,0);
 assert(index===9?last.inversions===1:last.maxSpin===360);
 const rider=fresh();rider.speed=14;practiceDrill={index};
 for(let i=0;practiceDrill&&i<600;i++){
  const u={...blank(),...drills[index].input(i*DT)};
  step(rider,u);checkPractice(rider,u)
 }
 assert.equal(practiceDrill,null);tested++
}
matchType='free';setTrack(1);
const s=fresh();
for(const index of [3,4,5,6]){
 practiceDrill={index};
 for(let tick=0;tick<260;tick++){
  const u={...blank(),jump:tick<90};step(s,u);checkPractice(s,u)
 }
 assert(practiceDrill,'A straight jump cannot pass '+drills[index].tab)
}
// Follow actual physics, including an early release and a clean half-turn.
boardID=0;feel=1;
function attempt(index,inputs){
 matchType=rampDrill(index)?'clinic':'free';bigLesson=index===9;setTrack(1);
 const rider=fresh(),log=[];
 if(rampDrill(index))rider.speed=14;
 practiceDrill={index,lens};
 for(const [seconds,input] of inputs){
  const u={...blank(),...input};
  for(let i=0;i<Math.round(seconds/DT);i++){
   step(rider,u);if(practiceDrill)checkPractice(rider,u)
  }
  const cue=liveCoach(rider);
  if(cue)assert(cue.progress>=0&&cue.progress<=1,JSON.stringify(cue));
  log.push(cue?.id||rider.drillWon)
 }
 return log
}
for(touchUI of [false,true]){
 assert.deepEqual(attempt(0,[[.9,{edge:true,x:-1}],[1.05,{edge:true,x:1}],[.1,{}]]),['switchR','release',0]);
 assert.deepEqual(attempt(2,[[.6,{x:-1}],[2,{y:1}],[.25,{y:-1}]]),['brake','start',2]);
 assert.deepEqual(attempt(3,[[.45,{load:.72}],[1.1,{load:.72,x:1}],[.1,{}]]),['pivot','letGo',3]);
 assert.deepEqual(attempt(4,[[.46,{load:-.72}],[.7,{jump:true}],[.1,{}],[1,{}]]),['ollie','fire','land',4]);
 assert.deepEqual(attempt(5,[[.7,{jump:true,spin:.5}],[.12,{jump:true,spin:1}],[.1,{}],[.46,{grab:true}],[.43,{}]]),['spin','fire','grab','ungrab',5]);
 assert.deepEqual(attempt(8,[[1.1,{}],[1.8,{jump:true,spin:.5}],[1.4,{}]]),['kicker','releaseJump','retry']);
 assert.deepEqual(attempt(9,[[1.1,{}],[1.8,{jump:true,invert:-1}],[2,{}]]),['flip','releaseJump','retry']);
 assert.deepEqual(attempt(9,[[1.1,{}],[1.8,{jump:true,invert:1}],[2,{}]]),['flip','releaseJump',9]);
 practiceDrill=null;matchType='school';
 const beginner=fresh();
 for(lesson=0;lesson<5;lesson++){
  beginner.firstSlide={part:lesson,lip:lesson===4?34:0};
  assert.equal(liveCoach(beginner).id,['start','left','left','brake','hold'][lesson])
 }
 delete beginner.firstSlide;
 for(;lesson<8;lesson++)assert.equal(liveCoach(beginner).id,['butter','hold','charge'][lesson-5]);
 assert.equal(liveCoach(beginner),null)
}
console.log(tested+' in-game demos and targeted practice checks OK');

// The selected target must affect actual takeoff, not just the label. Hold
// the approach for longer than the old auto-restart guard, then try one jump.
function spinAttempt(target,turns,speed=14){
 spinTarget=target;matchType='clinic';bigLesson=bigDrill(8);setTrack(1);
 const clip=demoClip(8),demo=clip.at(-1);
 assert.equal(demo.maxSpin,360*target);assert.equal(demo.fails,0);
 const rider=fresh();prepareDrill(rider,8);rider.speed=speed;
 function tick(u){
  if(holdDrill(rider,u))return;
  step(rider,u);if(practiceDrill)checkPractice(rider,u)
 }
 for(let i=0;i<2400;i++)tick(blank());
 assert(rider.d>=14&&rider.d<14.2);assert(holdDrill(rider,blank()));
 const parked=rider.t;parkDrill(rider);
 assert(sameDrill(rider,8));assert(!sameDrill(rider,9));tick(blank());assert.equal(rider.t,parked);
 for(let n=0;n<1600;n++)tick({...blank(),jump:!rider.air,spin:turns});
 const time=rider.t;tick(blank());assert.equal(rider.t,time);
 assert(!sameDrill(rider,8));return rider
}
for(const n of [.5,1,1.5,2,3]){
 const rider=spinAttempt(n,-n);
 assert.equal(rider.drillWon,8);assert.equal(rider.maxSpin,n*360);
 assert.equal(rider.airs,1)
}
const slowJump=spinAttempt(3,3,4);
assert.equal(slowJump.maxSpin,720);assert(slowJump.airtime<1.48);
assert.match(slowJump.drillMiss,/滞空/);
const shortSwipe=spinAttempt(3,1);
assert.equal(shortSwipe.maxSpin,360);assert.match(shortSwipe.drillMiss,/360°/);
assert(shortSwipe.drillWon==null);assert.equal(spinLimit(1.4,2),1.5);
assert.equal(spinLimit(2,1.479),2);assert.equal(spinLimit(2,1.48),3);
const inwardClip=demoClip(8,true);
assert(inwardClip.some(s=>s.air&&s.spin<0));assert.equal(inwardClip.at(-1).maxSpin,1080);
const early=fresh();prepareDrill(early,8);
for(let n=0;n<450&&!early.drillMiss;n++){
 const u=n<83?{...blank(),jump:true,spin:3}:blank();
 if(!holdDrill(early,u)){step(early,u);checkPractice(early,u)}
}
assert.match(early.drillMiss,/起跳太早/);
spinTarget=1;practiceDrill=null;
console.log('Practice waits for input, resumes, and grades real 180/360/540/720/1080 landings and misses');
