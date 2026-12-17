const assert=require('node:assert/strict');
const drive=(s,ticks,u={},pack=null)=>{
 for(let n=0;n<ticks;n++)step(s,{...blank(),...u},DT,pack);
 return s
};
const leader={d:14,x:0,y:0,id:'front',speed:10};
for(const kind of ['free','career','race','lan']){
 matchType=kind;setTrack(1);
 const s=fresh();s.energy=70;
 drive(s,110,{edge:true,x:1});drive(s,125,{edge:true,x:-1});
 assert.equal(s.turns,1);assert(s.releaseTime>0&&s.energy===100);
 drive(s,1);assert.equal(s.bonus,1);
 const late={...s};drive(late,81);drive(late,1,{boost:true});assert.equal(late.links,0);assert.equal(late.boostTotal,2.35);
 drive(s,25);drive(s,1,{boost:true});assert.equal(s.links,1);assert.equal(s.boostTotal,2.8);assert.equal(s.energy,0);
 drive(s,1,{y:1});assert(!s.boost&&!s.linkTime&&!s.surge);
 const rider=drive(fresh(),96,{},[leader]);
 const race=kind==='race'||kind==='lan';
 assert.equal(!!rider.windReady,race);
 drive(rider,43,{x:1},[leader]);
 assert.equal(rider.slings,Number(race));assert.equal(rider.windPasses,0);
 assert.equal(!!rider.surge,race);
 crash(rider,'撞护栏','');assert(!rider.windTime&&!rider.surge&&!rider.passTime);
 const air=fresh();drive(air,73,{jump:true,spin:.5});drive(air,88);
 assert(air.airs===1&&!air.fall&&air.cleanAt>0);
 const slow={...air};drive(slow,70);drive(slow,1,{y:-1});assert.equal(slow.pumps,0);
 drive(air,4,{y:-1});assert.equal(air.pumps,Number(race));assert.equal(!!air.surge,race);
 drive(air,1,{y:1});assert(!air.surge)
}
matchType='race';setTrack(1);
for(const bad of [{d:31},{x:3.4},{fall:.6},{air:.5},{out:true},{done:true},{speed:3},{y:1.1},{d:-10}]){
 const s=drive(fresh(),100,{},[{...leader,...bad}]);assert(!s.windTime&&!s.windReady)
}
const swap=drive(fresh(),54,{},[leader]);drive(swap,42,{},[{...leader,id:'other'}]);assert(!swap.windReady);
const expired=drive(fresh(),96,{},[leader]);drive(expired,172);drive(expired,50,{x:1});assert.equal(expired.slings,0);
for(const [spin,tuck,grab,success] of [[0,false,false,false],[.5,true,false,false],[.5,false,true,false],[1,false,false,true]]){
 const s=drive(fresh(),73,{jump:true,spin,y:tuck?-1:0});drive(s,80,{y:tuck?-1:0,grab});
 drive(s,13,{y:-1,grab});assert.equal(s.pumps,Number(success))
}
console.log('Linked boosts, steering window, interrupted wakes, 180/360 landing timing and held-input checks OK');
