const assert=require('node:assert/strict');
let lens=0;
function pulse(){}
let tested=0;
assert.equal(drills.length,10);
for(matchType of ['free','career','school','race']){
 for(const map of stations)for(boardID of [0,1,2])for(feel of [.77,1,1.22]){
  setTrack(map);
  const track=JSON.stringify(gates);
  for(const [index,d] of drills.entries()){
   if(index>=8)continue; // The two jump drills use a dedicated lane below.
   const samples=demoClip(index),last=samples.at(-1);
   assert.equal(last.fails,0,d.tab+' on '+map);
   assert.equal(d.steps.length,3);
   for(const [t] of d.steps)assert(t>=0&&t<d.end);
   if(index===0)assert(last.turns&&last.bonus);
   if(index===1)assert.equal(last.boosts,1);
   if(index===2)assert(samples.some(s=>s.stop)&&!last.stop);
   if(index===3)assert.equal(last.flips,1);
   if(index===4)assert(last.cleanAir&&last.chargeType===-1);
   if(index===5)assert(last.cleanAir&&last.grabTime>.23&&last.stance===2);
   if(index===6)assert(last.arc);
   if(matchType==='free'){
    const s=fresh();if(index===1)s.energy=82;
    practiceDrill={index,lens};
    for(let tick=0;practiceDrill&&tick<Math.round(d.end/DT);tick++){
     const u={...blank(),...d.input(tick*DT)};
     step(s,u);if(index===7&&s.t>1.8)lens=(lens+1)%3;
     checkPractice(s,u)
    }
    assert.equal(practiceDrill,null,d.tab+' should complete');
   }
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
console.log(tested+' in-game demos and targeted practice checks OK');
