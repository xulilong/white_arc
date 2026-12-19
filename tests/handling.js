// Fixed-step response checks. These measure the simulated board, not phone latency.
{
 const assert=require('node:assert/strict');
 matchType='free';setTrack(1);
 const raw={x:0,y:0},touch=blank();
 const thumb=(x,y)=>{Object.assign(raw,{x,y});steerPad(touch,raw);return touch};
 assert.equal(Math.abs(thumb(.055,0).x),0);
 assert.equal(Math.abs(thumb(.12,-1).x),0);
 let prior=0;
 for(let i=1;i<=200;i++){
  const x=thumb(i/200,0).x;
  assert(x>=prior&&x-prior<.007&&Math.abs(x+thumb(-i/200,0).x)<1e-8);
  prior=x
 }
 assert.equal(prior,1);
 assert(thumb(.89,.62).y<.6);
 for(const y of [.71,.58,.55,.59])assert(thumb(.1,y).y>=.6);
 assert(thumb(.1,.48).y<.6);
 const sweep=(side,speed,release=false)=>{
  const s=fresh(),u=blank();s.speed=speed;
  u.edge=true;u.x=side;
  for(let i=0;i<80;i++)step(s,u);
  let start=s.x,prior=s.edge,slide=abs(s.slip),cross=0,travel=0,aligned=0;
  u.x=release?0:-side;u.edge=!release;
  for(let i=1;i<=120;i++){
   step(s,u);
   if(release)assert(abs(s.slip)<=slide+.000001,'releasing the stick should not create a skid');
   if(!cross&&s.edge*side<0)cross=i;
   if(!aligned&&s.yaw*side<=0)aligned=i;
   assert(abs(s.edge-prior)<.15,'abrupt board roll');
   travel=Math.max(travel,(s.x-start)*side);slide=abs(s.slip);prior=s.edge
  }
  assert(!s.fails);
  if(!release){
   assert(cross>=6&&cross<=12,'edge transition outside 50–100 ms');
   assert(aligned>cross&&aligned<=60,'slow change of heading');
   assert(travel<(speed>16?2.1:1.65),'excess lateral drift')
  }
  return travel
 };
 for(const speed of [9,13,19])assert(abs(sweep(1,speed)-sweep(-1,speed))<.02);
 sweep(1,13,true);sweep(-1,13,true);
 // Trace the same 10 seconds of linked turns at phone input rates. Compare
 // endpoints before braking, then brake with the edge finger still down.
 for(const response of [.77,1,1.22])for(const speed of [9,13,19])for(const side of [-1,1]){
  const ends=[];feel=response;
  for(const hz of [120,90,60,45,30]){
   const s=fresh(),pad={y:0},u=blank();s.speed=speed;u.edge=true;
   let last=-1;
   for(let tick=0;tick<1200;tick++){
    const frame=Math.floor(tick*hz/120);
    if(frame!==last){
     const ahead=centerAt(s.d+Math.cos(s.yaw)*s.speed*.74);
     const correction=.195*(ahead-s.x-Math.sin(s.yaw)*s.speed*.74);
     pad.x=clamp(side*.935*Math.sin(4.75*frame/hz-.58)+correction,-1,1);
     steerPad(u,pad);last=frame
    }
    step(s,u)
   }
   assert(!s.fails&&s.turns>=2);
   for(const point of ends)assert(abs(s.d-point.d)<.8&&abs(s.x-point.x)<.25,'touch cadence drift');
   ends.push({x:s.x,d:s.d});
   steerPad(u,{x:.03,y:.85});
   for(let t=0;t<210&&!s.stop;t++)step(s,u);
   assert(s.stop&&!s.speed&&!s.fails,'unable to brake after linked turns')
  }
 }
 feel=1;
 // A fast gate-to-gate sweep can briefly pass through straight down.
 const rawStick={x:.75,y:.7},padOut=blank();
 steerPad(padOut,rawStick,0);assert(padOut.y<.6);
 rawStick.x=0;steerPad(padOut,rawStick,.075);assert(padOut.y<.6);
 steerPad(padOut,rawStick,.11);assert(padOut.y>=.6);
 rawStick.x=-.7;steerPad(padOut,rawStick,.15);assert(padOut.y<.6);
 rawStick.y=.95;steerPad(padOut,rawStick,.17);assert(padOut.y>=.6);
 for(const direction of [-1,1])for(feel of [.77,1,1.22]){
  const train=(x,y,edge)=>{
   const s=fresh();
   for(const sign of [1,-1,1,-1,1]){
    const u={...blank(),x:x*sign*direction,y,edge};
    for(let t=0;t<72;t++)step(s,u)
   }
   assert.equal(s.fails,0);return s
  };
  const roll=train(.46,0,true),brush=train(.86,.54,false);
  assert.equal(roll.beats,5);assert.equal(roll.rhythm,1);
  assert.equal(brush.beats,5);assert.equal(brush.rhythm,2);
  assert(brush.speed<roll.speed-2&&brush.speed>2&&abs(brush.slip)>.45);
  assert.equal(train(1,0,true).beats,0);
  assert.equal(train(.36,0,true).beats,5);
  assert.equal(train(1,0,false).rhythm,2);
 }
 feel=1;
 // Recover from a glancing low-speed hit in two hairpins with opposite slopes.
 setTrack(6);
 for(const [side,d] of [[-1,200],[1,1260]]){
  const s=fresh();s.d=d;s.speed=3;s.x=centerAt(d)+side*(halfAt(d)-.31);
  const u=blank();
  for(let i=0;i<180;i++)step(s,u);
  assert(!s.fails&&s.d>d+3&&halfAt(s.d)-abs(contact(s))>1,'caught on guardrail');
 }
 console.log('OK symmetric edge transitions, unloading, continuous thumb travel, braking hysteresis and rail deflection')
}
