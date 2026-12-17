function bench(courseID,control) {
 matchType='race';setTrack(courseID);let s=fresh(),lastCombo=0;
 for(let j=0;j<42000&&!s.finished;j++){
  const u=blank(),g=gates[s.checked]||{x:centerAt(TOTAL),d:TOTAL+10};
  if(control){
   let a=Math.atan2(g.x-s.x,Math.max(5,g.d-s.d)),steer=clamp((a-s.yaw)*4,-.85,.85);
   u.x=steer;u.edge=abs(u.x)>.1;
   if(control===2||control===3)u.boost=s.energy>=100&&Math.abs(s.yaw)<.21&&g.d-s.d>19;
   if(control>=1&&abs(u.x)>.3)u.y=0;else u.y=-1;
   if(control===3&&Math.abs(steer)>.17){u.x=sg(steer)*(s.speed>15.3?.36:1)}
  }else u.y=-1;
  step(s,u)
 }
 if(!s.finished)throw Error('超时')
 return [+(s.t+(s.checked-s.pass)*1.5).toFixed(2),+s.t.toFixed(2),s.pass,s.fails,s.boosts,s.turns,s.bonus]
}
for(let i of [1,0,2]){let rows=[0,1,2,3].map(x=>bench(i,x));makeRivals();console.log(course.name,gates.length,JSON.stringify(rows),'bots',raceTrack.map(r=>[r.final.toFixed(1),r.pass,r.track.at(-1).d]));}
