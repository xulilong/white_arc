const assert=require('node:assert/strict');const startID=0;
let ranking=1,gatePenalty=0;
function pulse(){}
function follow(s,seconds,c={},teach=false){
 for(let k=0;k<Math.round(seconds/DT);k++){
  step(s,{...blank(),...c});if(teach)trainingStep(s)
 }
 return s
}
for(let m of ['free','school','career','race']){
 matchType=m;setTrack(1);
 const straight=fresh();follow(straight,1,{edge:true});assert.equal(straight.energy,6);
 follow(straight,1.5,{edge:true});assert.equal(straight.energy,15);assert.equal(straight.checked,0);
 follow(straight,.3,{});assert.equal(straight.flowRate,0);assert.equal(straight.energy,15);
 const same=fresh();follow(same,1,{x:.74,edge:true});const part=same.energy;
 follow(same,1,{x:.74,edge:true});assert.equal(same.energy-part,18);assert.equal(same.checked,0);
 const s=fresh();follow(s,.92,{x:1,edge:true});follow(s,1.04,{x:-1,edge:true});
 assert.equal(s.turns,1);assert(s.energy>48&&s.energy<56);assert(s.releaseTime>0);
 const again={...s};follow(again,.94,{x:1,edge:true});
 assert.equal(again.turns,2);assert.equal(again.checked,0);assert(again.energy-s.energy>=32);
 for(const [initial,buttons] of [[{},{y:1}],[{speed:0,stop:true},{}],[{air:1,airtime:1},{}],[{fall:1},{}],[{},{jump:true}],[{},{load:.72}],[{boost:1},{}]]){
  const n=Object.assign(fresh(),initial);
  follow(n,.45,{edge:true,...buttons});assert.equal(n.energy,0);assert.equal(n.flowRate,0)
 }
 follow(s,.06);assert.equal(s.bonus,1);assert(s.burst>0);
 const g=gates[0],before=s.energy;gateResult(s,g,g.x,g.d-.3);
 assert.equal(s.energy,before+30);gateResult(s,gates[1],gates[1].x,gates[1].d-.15);
 assert.equal(s.energy,100);follow(s,.02,{boost:true});assert(s.boost>2.3);assert.equal(s.boosts,1);assert.equal(s.energy,0);follow(s,.1,{y:1});assert.equal(s.boost,0);
 console.log(m,'edge / release / charge / boost passed')
}
matchType='school';setTrack(1);
const first=fresh();prepareSchool(first);
for(const [duration,buttons] of [[.8,{y:-1}],[1.6,{edge:true,x:1}],[1.9,{edge:true,x:-1}],[2,{y:1}],[.8,{y:-1}],[4,{}],[1.5,{jump:true}],[2,{}]])follow(first,duration,buttons,true);
assert.equal(lesson,5);assert.equal(first.rampLands,1);assert(first.finished);
setTrack(1);
const train=fresh();prepareSchool(train);
for(const [duration,buttons] of [[.36,{load:.72}],[1.01,{x:1,load:.72}],[.24,{}],[.66,{jump:true}],[1,{}]])follow(train,duration,buttons,true);
for(let k=0;k<10&&lesson===7&&train.energy<100;k++){
 follow(train,.95,{edge:true,x:k%2?-1:1},true);follow(train,.04,{},true)
}
follow(train,.15,{boost:true},true);
assert.equal(lesson,7);assert(train.boost>2);assert(!train.finished);
follow(train,.4,{y:1},true);follow(train,3,{},true);assert(!train.finished,'canceled burst');
train.energy=100;follow(train,.1,{boost:true},true);follow(train,2.2,{},true);
assert(!train.finished);follow(train,1.1,{},true);
assert.equal(lesson,8);assert(train.finished);console.log('8 lessons passed',train.fails,'falls');
let t=settle(train);assert.equal(save.runs,1);assert.equal(settle(train),t);assert.equal(save.runs,1);
matchType='race';setTrack(0);
for(let offset of [15,33]){
 const p=fresh(),g=gates[3];Object.assign(p,{d:g.d,cleanAt:g.d-offset});
 gateResult(p,g,g.gold,g.d-.01);assert.equal(p.pass,1);assert.equal(p.goldCount,offset<28?1:0);assert.equal(p.energy,offset<28?100:30)
}
console.log('gold routes passed')
matchType='career';
for(let id of [0,1,2]){
 setTrack(id);let s=fresh();settled=null;Object.assign(s,{pass:course.req[0],turns:course.req[1],cleanAir:1,flips:1,finished:true,d:TOTAL,t:112});let z=settle(s);assert.equal(z.earned,3);assert.equal(save.stars[id],7);settled=null;assert.equal(settle(s).earned,0)
}
assert.equal(allStars(),9);assert.equal(grade(),'未定级');console.log('9 stars, repeat rewards, and rank passed')
