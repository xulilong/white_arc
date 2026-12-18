'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const {createService}=require('../build/multiplayer.cjs');
const source=file=>fs.readFileSync('src/'+file+'.js','utf8');
function rider(data){
 const storage={value:JSON.stringify(data||null),getItem(){return this.value},setItem(_,v){this.value=v}};
 const sandbox=vm.createContext({localStorage:storage});
 vm.runInContext(source('motion')+'\n'+source('game')+'\n'+source('race').split('let raceTrack=')[1].split('function moveRivals')[0].replace(/^\[\],/,'let raceTrack=[],'),sandbox);
 return query=>vm.runInContext(query,sandbox)
}
const ridgeSave=rider({joined:true,avatar:'man',surfaceVersion:1,stars:[1,0,0,0,0,3,7,0],times:{'5-free-0':99,'1-free-0':58},splits:{5:[9,22]}});
assert(ridgeSave("save.priorTimes['5-free-0']===99&&!save.times['5-free-0']&&save.times['1-free-0']===58&&save.stars[6]===7&&!save.splits[5]"));
const evaluate=rider();
assert.equal(evaluate('openStations().join()'),'1,8,16,24');
assert.equal(evaluate('nextStation(1)'),8);
assert.equal(evaluate('mapID=1;nextChapter()'),8);
for(const [lv,count] of [[1,4],[2,7],[3,11],[5,24],[7,38],[10,53],[13,67],[16,79],[20,89],[30,110],[40,123],[50,128]]){
 assert.equal(evaluate('save.xp=xpAt('+lv+');openStations().length'),count);
 assert(evaluate('openStations().every(i=>canRide(nextStation(i))&&canRide(nextStation(i,-1)))'));
 assert(evaluate('openStations().every((id,i,ids)=>{mapID=id;return nextChapter()===(ids[i+1]??null)})'))
}
assert(evaluate('districts.length===16&&new Set(districts.flat()).size===128&&new Set(MAPS.map(m=>m.name)).size===128'));
assert(evaluate("districts.every(ids=>ids.map(i=>MAPS[i].grade).join()==='初级道,初级道,中级道,中级道,高级道,高级道,黑道,黑道')"));
assert(evaluate('stations.every(id=>sectorOf(transferFrom(id))!==sectorOf(id)&&canRide(transferFrom(id)))'));
const legacy=rider({joined:true,avatar:'woman',total:2732,times:{'2-race-0':91},stars:[4,3,0],xp:10});
assert.equal(legacy('openStations().join()'),'1,8,16,24,0,2');
assert.equal(legacy('save.stars.slice(0,8).join()'),'4,3,0,0,0,0,0,0');
assert.equal(legacy('odometer()'),'2.73 km');assert.equal(legacy('snowTime()'),'00:00:00');
assert.equal(legacy('save.priorTimes["2-race-0"]'),91);
const migrated=rider(JSON.parse(legacy('commit();localStorage.value')));
assert.equal(migrated('openStations().join()'),'1,8,16,24,0,2');
assert.equal(migrated('save.total'),2732);
assert.equal(evaluate('save.snowTicks=120*3661;snowTime()'),'01:01:01');
evaluate('save.snowTicks=0;matchType="free";setTrack(1);let s=fresh();s.d=starts[2];s.x=centerAt(s.d);for(let i=0;i<120;i++)step(s,{...blank(),x:.2,edge:true});logSnow(s.snowTicks,s.snowMeters);flushSnow()');
assert.equal(evaluate('snowTime()'),'00:00:01');assert(evaluate('save.total>8&&save.total<12&&save.total>s.d-starts[2]'));
assert(evaluate('s.fall=1;step(s,blank());s.fall=0;s.speed=0;s.stop=true;step(s,blank());s.snowTicks===120&&save.total===s.snowMeters'));
evaluate('save.total=0;save.snowTicks=0;let room={id:"a",me:"p",round:1,self:{snowTicks:120,snowMeters:8}};recordRoomSnow(room);recordRoomSnow(room);room.self.snowTicks=80;recordRoomSnow(room);flushSnow()');
const resumed=rider(JSON.parse(evaluate('localStorage.value')));
resumed('const r={id:"a",me:"p",round:1,self:{snowTicks:120,snowMeters:8}};recordRoomSnow(r);r.round=2;recordRoomSnow(r)');
assert.equal(resumed('save.total'),16);assert.equal(resumed('save.snowTicks'),240);
for(let i=0;i<8;i++){
 evaluate('matchType="race";setTrack('+i+');makeRivals()');
 assert(evaluate('raceTrack.every(b=>b.time<216&&b.track.at(-1).d===TOTAL&&b.pass>=gates.length*.65)'));
 assert(evaluate('gates.every((g,i)=>g.d<TOTAL&&(!i||gates[i-1].d<g.d)&&Math.abs(g.x-centerAt(g.d))+g.r<halfAt(g.d)&&(!g.gold||Math.abs(g.gold-centerAt(g.d))+3.5<halfAt(g.d)))'));
 assert(evaluate('starts.every((v,i)=>v<TOTAL&&(!i||v>starts[i-1]))&&Math.abs(elevation(course,TOTAL)+course.drop)<.001'));
 evaluate('matchType="career";setTrack('+i+');s={...fresh(),finished:true,t:80,pass:course.ng,turns:12,bestArc:28,flips:1,cleanAir:2}');
 assert(evaluate('objectives(s).every(g=>g.done)'))
}
let now=0;
const service=createService(()=>now),send=data=>service.dispatch(data),host=(map,riderLevel)=>send({op:'create',map,riderLevel});
const act=(p,op,props)=>send({id:p.id,token:p.token,op,...props});
for(const map of [0,2,3,4,5,6,7,9,127,128,-1])assert.throws(()=>host(map,1),/解锁/);
const h=host(1,50),g=send({op:'join',id:h.id,riderLevel:1});
for(let i=0;i<128;i++){act(h,'map',{map:i});assert.equal(act(g,'sync').map,i)}
assert.throws(()=>act(g,'map',{map:6}),/房主/);
act(h,'leave');assert.equal(act(g,'sync').map,1);
assert.throws(()=>act(g,'map',{map:7}),/解锁/);
console.log('128 host maps, 24 classic CPU finishes, levels, career goals, saves, telemetry and room access OK')

// Drive through every passing bend with identical initial speeds: inside,
// outside without carving, and a clean inward carve on the outside.
for(let id=0;id<128;id++){
 evaluate('matchType="race";setTrack('+id+')');
 const t=evaluate('survey()');
 assert(t.length>evaluate('TOTAL')&&t.maximum>t.avg&&t.maximum<36&&t.narrow>=evaluate('course.ridge?.width??30')&&t.wide<=55);
 assert(evaluate('remainingMetres(TOTAL)===0&&remainingMetres(0)===Math.round(survey().length)'));
 assert(evaluate('gates.filter(g=>g.carve!=null).length===2'));
 assert(evaluate(`gates.every((g,i)=>{
  if(g.carve==null)return true;
  const a=gates[i-1],b=gates[i+1],via=x=>Math.hypot(g.d-a.d,a.x-x)+Math.hypot(b.d-g.d,b.x-x);
  if(g.gold!=null||via(g.x)>=via(g.carve)||Math.abs(g.x-g.carve)<=g.r+carveRadius||Math.abs(g.carve-centerAt(g.d))+carveRadius>=halfAt(g.d))return false;
  const result=[];
  for(const route of ['blue','flat','arc']){
   const s=fresh();s.speed=14;s.d=g.d-10;s.x=route==='blue'?g.x:g.carve;s.checked=i;
   s.yaw=route==='arc'?-.2*g.inward:0;
   for(let tick=0;tick<260&&s.checked===i;tick++)step(s,{...blank(),edge:route==='arc',x:route==='arc'?g.inward*.96:0});
   for(let tick=0;tick<60;tick++)step(s,blank());
   if(s.pass!==1||s.checked!==i+1||s.fails||s.carveGates!==Number(route==='arc'))return false;
   result.push(s.speed);
   if(route==='arc'){step(s,{...blank(),y:1});if(s.lineBoost!==0)return false}
  }
  return result[2]>result[1]&&result[2]>result[0]
 })`));
}
console.log('3D trail surveys and 768 passes through 256 two-line bends OK');
