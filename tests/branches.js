// Standalone physics regression. Run after src/motion.js on either platform.
{
 const assert=require('node:assert/strict');
 function start(seed){
  matchType='adventure';journeySeed=seed;setTrack(1);return fresh()
 }
 const choose=(s,lap,x)=>{
  const stage=lap*6+rolesFor(lap).indexOf(2);
  const d=lap<2?lap*2160+680:legStart(stage)+69;
  extendJourney(d);
  s.d=d+.01;s.x=x;
  const before=heightAt(d-50),from=trailOptions(d);
  assert.equal(forkMetre(d),680);
  forkStep(s,d-.01);
  const p=trailHistory.at(-1);
  assert.equal(p.at,d+124);
  assert.equal(p.id,x< -6?6:from[+(x>=3)]);
  assert.equal(s.routeName,itinerariesByName[p.id].name);
  assert.equal(heightAt(d-50),before);
  assert.equal(new Set(p.land).size,6);
  assert.ok(abs(heightAt(p.at-.01)-heightAt(p.at+.01))<.07);
  assert.ok(abs(halfAt(p.at-.01)-halfAt(p.at+.01))<.07);
  return p
 };
 const first=(seed,x)=>{
  const s=start(seed);
  assert.match(forkCue({d:623},623),/白桦灯谷.*蓝冰天脊/);
  const p=choose(s,0,x);
  const samples=[850,1200,1550,1920,2280,2630].map(d=>[trailLand(d),halfAt(d),heightAt(d)]);
  const guest=features.find(f=>f.d===1040&&f.kind==='guest')?.role;
  const id=p.id;
  s.x=x>0?-4:6;s.branch='';
  forkStep(s,679.96);
  assert.equal(trailHistory.length,1);
  assert.equal(trailHistory[0].id,id);
  assert.equal(s.branch,p.lane);
  return {samples,guest,next:trailOptions(2700),pass:expeditionType(0)}
 };
 const l=first(317,-3),r=first(317,6);
 assert.deepEqual(l,first(317,-3));
 assert.deepEqual(l.samples.slice(0,2).map(a=>a[0]),[9,6]);
 assert.deepEqual(r.samples.slice(0,2).map(a=>a[0]),[8,11]);
 for(let i=0;i<6;i++){
  assert.notEqual(l.samples[i][0],r.samples[i][0]);
  assert.notEqual(l.samples[i][2],r.samples[i][2])
 }
 assert.notDeepEqual(l.next,r.next);
 assert.deepEqual([l.guest,r.guest,l.pass,r.pass],['spill','plough',0,1]);
 const routes=new Set(),landforms=new Set(),variants=new Set();
 for(let seed=0;seed<12;seed++){
  const s=start(seed);let recorded;
  assert.equal(trailHistory.length,0);
  for(let lap=0;lap<42;lap++){
   const x=lap&&lap%7===6?-9:lap&&snowHash(lap,8)%2?6:-2;
   const p=choose(s,lap,x);
   if(!lap){recorded=heightAt(1190);variants.add(p.land.join())}
   routes.add(p.id);
   for(let d=p.at;d<p.at+680;d+=9){
    const land=trailLand(d);landforms.add(land);
    assert.ok(Number.isInteger(land)&&land>=0&&land<12);
    assert.ok(Number.isFinite(centerAt(d)+heightAt(d)+slopeAt(d))&&halfAt(d)>=6);
   }
   assert.ok(features.length<130);
   assert.equal(trailHistory.length,lap+1);
   assert.equal(heightAt(1190),recorded)
  }
 }
 assert.equal(landforms.size,12);
 assert.equal(routes.size,7);
 assert.ok(variants.size>3);
 const s=start(71);choose(s,0,-2);
 trailHistory[0].land[1]=10;
 const d=1130;
 assert.equal(naturalIce(d),1);
 for(const side of [-1,1]){
  assert.ok(onGlaze(centerAt(d)+side*halfAt(d)*.56,d));
  assert.ok(!onGlaze(centerAt(d)+side*halfAt(d)*.78,d))
 }
 assert.match(iceAdvice({d:1040,x:0,speed:18},true),/蓝冰.*40 m/);
 assert.match(iceAdvice({d,x:0,speed:18,ice:true},false),/按 S/);
 features=[{kind:'lake',x:-4,r:4,d:1150}];
 assert.match(iceAdvice({d,x:-5,speed:17},true),/右绕/);
 assert.match(iceAdvice({d,x:6,speed:17},true),/保持路线/);
 features=[];
 for(const role of ['selfie','herd','log','sled','plough']){
  const f={d:434,x:0,side:1,r:guestRadii[role]||1.65,role};
  const ride=(x,loft=0)=>{
   const v=Object.assign(fresh(),{d:f.d,x,speed:18,loft,t:3,visitor:{...f,t:0,pace:18}});
   guestStep(v,f);return v
  };
  assert.equal(ride(0).fails,1,role);
  assert.equal(ride(-9).fails,0,role);
  if(role==='log')assert.equal(ride(0,.8).jumpedBoard,f.d)
 }
 matchType='free';setTrack(0);
 for(const ski of [true,false]){
  alpineMode=ski;
  // Hold the line and velocity fixed to measure only the ice grip timer.
  const ride=(seconds,x,release)=>{
   const v=Object.assign(fresh(),{d:964,speed:18});
   for(let i=0;i<Math.round(seconds/DT)&&!v.fails;i++){
    v.x=centerAt(v.d);v.yaw=0;v.speed=18;
    step(v,{...blank(),edge:true,x:i*DT<release?x:0})
   }
   return v
  };
  assert.equal(ride(1.5,.32,2).fails,0);
  assert.equal(ride(1.4,1,.72).fails,0);
  const slipping=ride(.85,1,2);
  assert.equal(slipping.fails,0);assert.equal(slipping.hazard,'grip');
  assert.equal(ride(1.6,1,2).why,'冰面失抓')
 }
 console.log('504 persistent trail choices, 12 landforms, 7 routes, 5 guest encounters and both ice controls OK')
}
