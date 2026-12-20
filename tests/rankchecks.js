const assert=require('node:assert/strict'),startID=0;
const followers=Array.from({length:3},()=>({root:{position:{set(){}},rotation:{}},body:{position:{set(){}},userData:{},rotation:{},scale:{}},dark:{rotation:{},position:{},material:{}},mat:{}}));
const botGeos=[0,1,2,3],uniformLook=()=>({});
const localBoard={},$=id=>localBoard[id]??={
 dataset:{},style:{setProperty(k,v){this[k]=v}},classList:{toggle(k,on){this[k]=on},remove(k){delete this[k]}},querySelector(){return this},
 setAttribute(name,value){this[name]=value}
};
const safeName=n=>String(n).replaceAll('<','&lt;'),helmetArt=()=>'',clip=[1,2,3,4,5,6,7],gateOffset=0;
let returned=null;
const leaveRun=()=>{returned=matchType},resume=()=>{},watch=()=>{},isHost=r=>r.host===r.me;
drawFinishArt=()=>{};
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
assert.equal(z.xp,0);assert.equal(z.coins,100);assert.equal(save.times['0-race-0'],63);
showFinish(fin);
assert.equal($('finishBack').textContent,'返回单人模式');
$('finishBack').onclick();
assert.equal(returned,'race');
assert($('finishTitle').textContent.includes('最终第 2 名'));
assert($('finishLine').innerHTML.includes('冲线第 <b>1</b> 名'));
assert($('finishLine').innerHTML.includes('漏 2 门'));
assert.equal($('finishDelta').textContent,'距冠军 2.00 秒');
assert($('resultView').innerHTML.includes('class="finishEntry mine"'));
assert.equal($('finishReplay').hidden,false);
$('detailTab').onclick();assert($('resultView').hidden);assert(!$('detailView').hidden);
assert($('detailView').innerHTML.includes('干净换刃'));
$('resultTab').onclick();assert(!$('resultView').hidden);
const shown={complete:true,done:true,rank:2,total:111.88,rows:[{final:111.62},{final:111.88}]};
assert.equal(finishGap(shown),'距冠军 0.26 秒');
const group={phase:'race',host:'u1',me:'u1',players:Array.from({length:6},(_,i)=>({
  id:'u'+i,nick:'<player>'+i,tick:(60+i)*120,score:(60+i)*120,done:i<3,out:i===5,d:TOTAL-i,checked:34,pass:34
}))};
showFinish(fin,group);
assert.equal($('finishDelta').textContent,'3 / 6 人冲线');
assert($('finishNext').disabled);assert($('finishReplay').hidden);
assert(!$('resultView').innerHTML.includes('<player>'));
assert($('resultView').innerHTML.includes('滑行中'));
assert($('resultView').innerHTML.includes('未完赛'));
assert(!/<b role="cell" data-rank="1"/.test($('resultView').innerHTML));
group.phase='complete';group.players.forEach((p,i)=>{p.done=i<5;p.rank=p.done?i+1:null;p.line=p.rank});
showFinish(fin,group,true);assert(!$('finishNext').disabled);
assert.equal($('finishDelta').textContent,'距冠军 1.00 秒');
group.me='u5';showFinish(fin,group,true);
assert.equal($('finishTitle').textContent,'未完赛');assert($('finishNext').disabled);
assert(!$('finishProgress').innerHTML.includes('XP'));
group.me='u1';group.players[1].rank=1;group.players[1].score=7200;
assert.equal(finishGap(finishRace(fin,group)),'并列冠军');
console.log('Post-race standings, penalty gap, tie, waiting, rematch, safe names and DNF OK');
settled=null;rivals=[sprint(59,2),sprint(62),sprint(70)];
const win=settle({...fin,pass:12});
assert.equal(win.result.lineRank,2);assert.equal(win.result.rank,1);assert.equal(win.xp,0);assert.equal(win.coins,160);assert.equal(win.actual,60);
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
    // A tucked straight run now loses its lead to the other three after an ignored warning.
    assert(s.fails>0&&rivals.every(op=>op.d>s.d));assert.equal(ranking,4);assert(gatePenalty>0)
   }
  }
  assert(s.finished);const result=raceResults(s,rivals);
  assert.equal(result.lineRank,ranking);
  assert.equal(result.rank,1+raceTrack.filter(b=>b.final<s.t+gatePenalty-1e-8).length);
  assert.equal(result.rows.length,4);assert(result.rows.every((r,i,a)=>!i||r.final>=a[i-1].final))
 }
 assert(leadWithMisses>0);console.log(course.name,count,'position checks OK, leading with penalties:',leadWithMisses)
}
// Sample the same contact/wake pack as the frame loop. Holding a straight
// line with automatic boosts must not beat gate-aware steering.
for(const id of [...stations,'first']){
 const intro=id==='first';
 setTrack(intro?1:id);makeRivals(1,intro);
 const runs=[];
 for(const aim of [false,true]){
  const s=fresh();s.heat=1;s.introRace=intro;
  for(let tick=1;tick<=120*300&&!s.finished;tick++){
   const u=blank(),g=gates[s.checked]||{x:centerAt(TOTAL),d:TOTAL+10};
   if(aim){
    const dist=g.d-s.d;
    u.x=clamp((Math.atan2(g.x-s.x,Math.max(5,dist))-s.yaw)*4,-.85,.85);
    u.edge=abs(u.x)>.1;u.y=abs(u.x)>.3?0:-1;
    u.boost=s.energy===100&&abs(s.yaw)<.21&&dist>19
   }else{u.y=-1;u.edge=true;u.boost=s.energy===100}
   step(s,u,DT,tick%6===0?getBots(tick*DT):null)
  }
  assert(s.finished);runs.push(raceResults(s,getBots(s.t)))
 }
 assert(runs[0].rank>1,course.name+' straight-line win');
 assert(runs[0].total>runs[1].total,course.name+' missing gate advantage');
 if(intro)assert.equal(runs[1].rank,1)
}
console.log('First race and all courses: gate-aware runs beat straight-line boost OK')

// A record, a short fall and the weekly challenge share the same screen.
// Switching the stats must neither lose the rescue nor expose it twice.
const document={baseURI:'https://example.test/snow/'},atlasPhotos=['static/peak-1.webp'],adventureVista=()=>0;
let drawNow=false,focusReel={title:'山谷救援',d:1740.8};
matchType='adventure';setTrack(1);
const offers=[];
let goalDrawn;
$('finishObjective').getContext=()=>({clearRect(){}});
function paintRescueGoal(ctx,plan){goalDrawn=plan}
const rideStats={offer:s=>offers.push(s)};
const wild={...fresh(),finished:true,hearts:0,d:2926,why:'直板失稳',advice:'入陡坡前先减速'};
settled={score:2926,old:2710,coins:328,xp:0,additions:[],earned:[]};
showFinish(wild);
assert.equal($('finishScreen').style['--recapPhoto'],'url("https://example.test/snow/static/peak-1.webp")');
assert.match($('finishTime').innerHTML,/2,926/);
assert.match($('finishDelta').innerHTML,/个人新纪录.*216 m/);
assert.equal($('finishTitle').textContent,wild.why);
assert.equal($('finishMoment').textContent,'山谷救援 · 1,740 m');
assert.equal($('finishAdvice').textContent,wild.advice);
assert.equal($('finishRescue').hidden,false);
assert.equal($('finishObjective').hidden,false);
assert($('finishObjective')['aria-label'].includes(goalDrawn.accent));
assert.equal($('finishLine').textContent,'');
assert.equal($('finishScreen').classList.showStats,false);
$('detailTab').onclick();
assert.equal($('finishScreen').classList.showStats,true);
assert.match($('detailView').innerHTML,/弧门.*新增图鉴.*成功脱险/);
$('resultTab').onclick();
assert.equal($('finishRescue').hidden,false);
showFinish({...wild,rescueLedger:{}});
assert.equal($('finishRescue').hidden,true);
assert.equal($('finishRescue').onclick,null);
assert.equal($('finishObjective').hidden,true);
showFinish({...wild,week:0});
assert.equal($('finishRescue').hidden,true);
assert.match($('finishDelta').innerHTML,/本周新纪录/);
settled.score=217;showFinish({...wild,d:217});
assert.match($('finishDelta').innerHTML,/历史最佳 2,710 m/);
assert.equal($('finishRescue').hidden,true);
assert.deepEqual(offers,[wild]);
console.log('Adventure record, result actions, stats, weekly and short runs OK');
