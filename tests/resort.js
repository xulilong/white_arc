const assert=require('node:assert/strict');
function ride(s,n,input={}){
 const u={...blank(),...input};
 for(let tick=0;tick<n;tick++)step(s,u)
}
function approachItem(f,dist,x=f.x){
 const d=f.d-dist;
 return {...fresh(),d,x,speed:14,safe:0,section:part(d),checked:gates.filter(g=>g.d<d).length}
}
matchType='free';setTrack(1);
for(const sign of [-1,1])for(const turns of [1,2]){
 const s=fresh();
 ride(s,1,{trick:sign});ride(s,14);
 if(turns>1)ride(s,1,{trick:sign});
 ride(s,turns===2?220:150);
 assert.equal(s.flips,1);assert.equal(s.stance,sign*turns);assert(!s.autoTurn&&!s.foot);
 ride(s,76,{jump:true,spin:sign});ride(s,104);
 assert.equal(s.maxSpin,360);assert.equal(s.butterAir,1);assert.equal(s.fails,0)
}
const seen=new Set();
let big=0;
for(const id of stations){
 matchType='career';setTrack(id);
 const signature=[course.len,course.drop,course.bends,features.map(f=>[f.kind,f.d,f.side])].join('|');
 assert(!seen.has(signature));seen.add(signature);
 const target=course.req[2],count=k=>features.filter(f=>f.kind===k).length;
 assert(course.goals.every(Boolean)&&course.story&&course.sections.length===4);
 assert(course.req[0]<=gates.length);
 const limit={rail:count('rail'),box:count('box')+count('rail'),woods:count('tree'),powder:count('powder')*72,
  ramp:count('jump'),spin:features.some(f=>f.big)?720:540}[course.goal];
 if(limit!=null)assert(limit>=target,course.name+' unreachable '+course.goal);
 const gold={...fresh(),pass:course.ng,turns:15,t:72,finished:true,woods:20,boxes:12,rails:12,grabs:12,powderLine:255,rampLands:20,bestArc:50,flips:7,maxSpin:720,cleanAir:18,butterAir:3};
 assert(objectives(gold).every(g=>g.done),course.name);
 for(const f of features){
  if(f.big){
   big++;
   for(const invert of [-1,1]){
    const s=approachItem(f,12);
    for(let i=0;i<180&&!s.air;i++)ride(s,1,{jump:true,spin:3*invert,invert});
    ride(s,1,{invert});assert.equal(s.somersault,invert);assert(s.airtime>=1.48);
    const half={...s,air:s.flipAt/2};
    assert(abs(flipAngle(half)-invert*PI)<.001);
    ride(s,240);
    assert.equal(s.inversions,1);assert.equal(s.maxSpin,1080);assert.equal(flipAngle(s),0)
   }
   for(const spin of [-2,1.5,2]){
    const s=approachItem(f,12);
    for(let t=0;t<180&&!s.air;t++)ride(s,1,{jump:true,spin});
    assert(s.air>0&&s.takeoff>1.4);ride(s,34,{grab:true});ride(s,210);
    assert.equal(s.maxSpin,abs(spin)*360,course.name);assert.equal(s.grabs,1)
   }
  }
  if(f.park){
   const s=approachItem(f,8);ride(s,159);assert.equal(s.boxes,1,course.name);
   if(f.kind==='rail')assert.equal(s.rails,1);
   const fail=approachItem(f,8);ride(fail,18);ride(fail,122,{x:1});
   assert.equal(fail.boxes,0)
  }
  if(f.kind==='tree'){
   for(const x of f.trunks){
    const s=approachItem(f,.04,x);ride(s,1);assert.equal(s.fails,1)
   }
   const s=approachItem(f,.04,f.x+2.5);ride(s,1);assert.equal(s.woods,1)
  }
  if(f.kind==='powder'){
   const s=approachItem(f,1);ride(s,33,{edge:true,x:.61});assert(s.powder&&s.powderLine>0)
  }
 }
}
save.xp=xpAt(50);
for(const id of stations){
 assert.equal(sectorOf(transferFrom(id,true)),(sectorOf(id)+4)%16);
 assert.equal(sectorOf(transferFrom(id)),(sectorOf(id)+1)%16)
}
save.xp=0;
for(const id of openStations())assert(canRide(transferFrom(id,true)));
setTrack(24);assert(features.some(f=>f.big));
setTrack(25);
const ramp=features.find(f=>f.kind==='jump');
for(const timing of [10,50]){
 const s=approachItem(ramp,.03);ride(s,1);ride(s,timing);
 ride(s,1,{spin:-.5});ride(s,150);assert.equal(s.maxSpin,timing<30?180:0)
}
assert.equal(big,84);
const mountainIds=stations.filter(id=>MAPS[id].ridge);
assert.equal(mountainIds.length,18);
for(const id of mountainIds){
 setTrack(id);const stats=survey();
 assert(stats.narrow===course.ridge.width&&stats.wide>=40);
 let low=1,high=0,minX=0,maxX=0;
 for(let d=0;d<TOTAL;d+=2){
  const p=-slopeAt(d);assert(p>0);low=Math.min(p,low);high=Math.max(p,high);
  minX=Math.min(minX,centerAt(d));maxX=Math.max(maxX,centerAt(d))
 }
 assert(high-low>.1&&maxX-minX>32);
 for(const mode of ['free','career','race','lan']){
  matchType=mode;setTrack(id);
  for(const g of gates)assert(abs(g.x-centerAt(g.d))+g.r<halfAt(g.d));
 }
}
matchType='free';setTrack(0);
const fast=fresh();
for(let i=0;fast.hazard!=='flat'&&i<1800;i++)ride(fast,1,{y:-1});
assert(fast.warning&&fast.hazard==='flat'&&!fast.fall);
for(const controls of [{edge:true,x:.35},{y:1}]){
 const s={...fast};ride(s,44,controls);ride(s,130);assert(!s.fails&&!s.warning)
}
ride(fast,180,{y:-1});assert.equal(fast.why,'直板失稳');
setTrack(1);const calm=fresh();ride(calm,480);assert(!calm.fails&&!calm.hazard);
const small=approachItem(features.find(f=>f.kind==='jump'),7);
ride(small,180,{jump:true,invert:1});assert(small.jumps&&!small.inversions&&!small.somersault);
console.log('18 mountain runs, both 1080 flip directions, small ramp guard and two speed recoveries OK');
console.log(seen.size+' course signatures, '+big+' large kickers, both press directions, grab, late spin, combo, rail, grove and powder OK')
