const assert=require('node:assert/strict'),startID=0;
const followers=Array.from({length:3},()=>({root:{position:{set(){}},rotation:{}},body:{userData:{},rotation:{},scale:{}},dark:{rotation:{}},mat:{}}));
const botGeos=[0,1,2],uniformLook=()=>({});
const localBoard={},$=id=>localBoard[id]??={};
const ui=(id,text)=>$(id).textContent=text,vis=(id,visible)=>$(id).hidden=!visible;
const strtime=t=>t.toFixed(2);
matchType='race';
const leader={...fresh(),d:360,checked:7,pass:4,t:21.42};
const behind=[{d:312},{d:306},{d:264}];
assert.deepEqual(roadPosition(leader,behind),{rank:1,label:'领先 48 m'});
assert.equal(roadPosition({...leader,pass:7},behind).rank,1);
assert.equal(roadPosition(leader,[{d:361,checked:8,pass:1}]).rank,2);
const outOfSight=roadPosition(leader,[{d:640},{d:490},{d:359}]);
assert.deepEqual(outOfSight,{rank:3,label:'距前一名 130 m'});
assert.deepEqual(roadPosition(leader,[{d:610,t:18,done:true},{d:322}]),{rank:2,label:'1 人已冲线'});
assert.equal(roadPosition(leader,[{d:360}]).rank,1);
const sprint=(t,miss=0)=>({t,final:t+miss*1.5,name:'NPC',d:TOTAL,done:t<=60});
const fin={...fresh(),d:TOTAL,t:60,checked:12,pass:10,finished:true};
rivals=[sprint(61),sprint(62,1),sprint(65)];
const z=settle(fin);
assert.equal(z.result.lineRank,1);assert.equal(z.result.rank,2);assert.equal(z.actual,63);
assert.equal(z.xp,100);assert.equal(save.times['0-race-0'],63);
podium(fin);assert.equal($('title').textContent,'最终第 2 名');assert($('intro').textContent.includes('冲线第 1 名'));assert($('standings').innerHTML.includes('class="personal"><td>2</td>'));
settled=null;rivals=[sprint(59,2),sprint(62),sprint(70)];
const win=settle({...fin,pass:12});
assert.equal(win.result.lineRank,2);assert.equal(win.result.rank,1);assert.equal(win.xp,160);assert.equal(win.actual,60);
assert.equal(raceResults(fin,[sprint(63)]).rank,1);
for(const id of [0,1,2]){
 setTrack(id);makeRivals();
 assert(getBots(0).every(op=>op.d===0&&!op.done));
 for(let i=0;i<3;i++){
  const bot=raceTrack[i];const last=getBots(bot.time)[i];
  assert.equal(last.d,TOTAL);assert(last.done);assert.equal(last.pass,bot.pass);
  assert.equal(bot.final,bot.time+(gates.length-bot.pass)*1.5);
  assert(!getBots(bot.time-DT)[i].done);
 }
 let count=0,leadWithMisses=0;
 for(const style of ['straight','slow','carving']){
  const s=fresh();let checkedExample=false;
  while(!s.finished&&s.t<260){
   const u=blank();
   if(style==='straight')u.y=-1;
   if(style==='carving'){
    const g=gates[s.checked]||{x:centerAt(TOTAL),d:TOTAL+10};
    u.x=clamp((Math.atan2(g.x-s.x,Math.max(5,g.d-s.d))-s.yaw)*4,-.85,.85);
    u.edge=abs(u.x)>.1;u.y=abs(u.x)>.3?0:-1;
    u.boost=s.energy>=100&&Math.abs(s.yaw)<.21&&g.d-s.d>19;
   }
   step(s,u);moveRivals(s);count++;
   assert.equal(ranking,1+rivals.filter(op=>op.d>s.d||s.finished&&op.t<s.t).length);
   assert.equal(gatePenalty,(s.checked-s.pass)*1.5);
   if(ranking===1&&gatePenalty)leadWithMisses++;
   if(id===0&&style==='straight'&&s.t>=21.42&&!checkedExample){
    checkedExample=true;console.log('蓝调湾 21.42 s',s.d.toFixed(1),liveRaceText(),rivals.map(o=>o.d.toFixed(1)));
    assert.equal(ranking,1);assert(gatePenalty>0)
   }
  }
  assert(s.finished);const result=raceResults(s,rivals);
  assert.equal(result.lineRank,ranking);
  assert.equal(result.rank,1+raceTrack.filter(b=>b.final<s.t+gatePenalty-1e-8).length);
  assert.equal(result.rows.length,4);assert(result.rows.every((r,i,a)=>!i||r.final>=a[i-1].final))
 }
 assert(leadWithMisses>0);console.log(course.name,count,'position checks OK, leading with penalties:',leadWithMisses)
}
