// Run the real fixed-step jump solver, the scene selection and the ring
// together. A distant landing must still be viewable after the ring wraps.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const read=name=>fs.readFileSync(path.join(__dirname,'../src',name+'.js'),'utf8');
const ui=read(fs.existsSync(path.join(__dirname,'../src/controls.js'))?'controls':'input');
const ring=ui.slice(ui.indexOf('let clip=[]'),ui.indexOf('function replayPose('));
function test(){
 matchType='free';setTrack(0);
 const v=fresh();
 for(let i=0;i<7/DT;i++){
  Object.assign(v,{t:i*DT,d:i*DT*14,speed:14});
  remember(v)
 }
 assert.equal(focusReel.shot,'vista');assert.equal(focusReel.title,'蓝调时刻');
 markMoment(v,8,'小跳');
 assert.equal(v.starShot,'vista');
 setTrack(28);
 const jump=features.find(z=>z.kind==='jump'&&z.big);
 const s=Object.assign(fresh(),{d:jump.d-132,speed:16,starAt:v.starAt,starValue:v.starValue,starName:v.starName,starShot:v.starShot});
 s.x=centerAt(s.d);s.checked=s.pass=gates.filter(g=>g.d<s.d).length;s.section=part(s.d);
 clip=[];clipHead=0;
 for(let i=0;i<23/DT;i++){
  const u=blank(),ahead=jump.d-s.d;
  const target=ahead>14?mix(centerAt(s.d+14),jump.x,1-smooth(14,65,ahead)):ahead>-21?jump.x:centerAt(s.d+14);
  if(!s.air)u.x=clamp((Math.atan2(target-s.x,11)-s.yaw)*3.6,-.66,.66);
  if(!s.air&&ahead<16&&ahead>=0){u.jump=true;u.x=0;u.spin=3}
  if(s.air){u.invert=1;u.grab=s.air>.49&&s.airtime-s.air>.31}
  step(s,u);remember(s)
 }
 assert.equal(s.fails,0);assert.equal(s.jumps,1);
 assert.match(focusReel.title,/大跳台/);assert.equal(focusReel.shot,'jump');
 const best=focusReel.frames;
 assert.equal(best.length,clipCapacity);
 assert.ok(best.some(p=>p.loft>1&&p.air));
 assert.ok(best[0].t<focusReel.at-8&&best.at(-1).t>=focusReel.at+10);
 const start=best[0].t;
 for(let i=0;i<30/DT;i++){
  s.t+=DT;s.d+=.15;remember(s)
 }
 assert.equal(best[0].t,start);assert.ok(atPose(0).t>best.at(-1).t);
 assert.equal(preferHighlight(),true);
 console.log('Blue hour, landed big air, approach, runout and 20 s retained after wrap OK')
}
new Function('assert','const online=()=>false;'+read('motion')+'\n'+ring+'\n('+test.toString()+')()')(assert);
