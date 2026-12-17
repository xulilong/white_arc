const STORE='whitearc-save-1';
let save={splits:{},checkpoint:0,schoolDone:false,pad:0,ribbon:0,cover:0,avatar:null,looks:{},helm:0,lensID:0,hair:0,joined:false,lead:'right',legs:0,nick:'初雪滑手',items:[],xp:0,runs:0,stars:MAPS.map(()=>0),snowTicks:0,legacyTracks:false,surfaceVersion:1,records:{},worn:0,board:0,times:{},total:0,skill:[0,0,0,0,0],audio:true,feel:1,detail:'auto',swap:false,buttons:1};
let stored=true;
try{const j=JSON.parse(localStorage.getItem(STORE)||'null');if(j&&Array.isArray(j.stars)&&j.stars.length>=3){
 Object.assign(save,j);
 // The first three IDs always refer to the same resorts in old saves.
 save.legacyTracks=!!(j.legacyTracks||(j.joined&&j.stars.length===3));
 save.stars=MAPS.map((_,i)=>(j.stars[i]||0)&7);
 if(!j.surfaceVersion&&j.joined){
  save.priorTimes={...save.times};save.priorRecords={...save.records};save.times={};save.records={}
 }
}}catch(e){stored=false}
if(!Number.isInteger(save.checkpoint)||save.checkpoint<0||save.checkpoint>6)save.checkpoint=0;
if(!['man','woman'].includes(save.avatar))save.joined=false;
// Existing characters predate the discipline selector. Equipment IDs stay independent.
save.sport='snowboard';
if(save.joined&&(typeof save.nick!=='string'||!save.nick.trim()))save.nick='初雪滑手';
function createIdentity(identity){
 if(save.joined||!identity||identity.sport!=='snowboard'||!['man','woman'].includes(identity.avatar))return false;
 const nick=typeof identity.nick==='string'?identity.nick.trim():'';
 if(!nick||nick.length>12)return false;
 Object.assign(save,{joined:true,nick,avatar:identity.avatar,sport:identity.sport});
 return true
}
if(!Number.isSafeInteger(save.coins)||save.coins<0)save.coins=Math.max(0,Math.floor(save.xp));
const starCount=n=>Number(!!(n&1))+Number(!!(n&2))+Number(!!(n&4)),allStars=()=>save.stars.reduce((n,s)=>n+starCount(s),0);
const levels=[[0,'初雪'],[1,'林线'],[3,'雪脊'],[5,'云海'],[7,'极光'],[9,'雪冠']];
const grade=()=>levels.filter(([n])=>allStars()>=n).pop()[1];
const level=()=>1+Math.min(49,Math.floor(save.xp/300));
const canRide=i=>!!MAPS[i]&&(level()>=MAPS[i].unlock||i<3&&save.legacyTracks);
const openStations=()=>stations.filter(canRide);
const firstStory=()=>openStations().find(i=>save.stars[i]!==7)??1;
const nextStation=(i,dir=1)=>{const ids=openStations();return ids[(ids.indexOf(i)+dir+ids.length)%ids.length]};
// A mode owns its selection screen. The hub is always one level behind it.
const returnLabels={free:'返回雪道图',career:'返回生涯',race:'返回竞速大厅',school:'返回主大厅'};
function nextChapter(){
 const next=nextStation(mapID);
 return stations.indexOf(next)>stations.indexOf(mapID)?next:null
}
const snowTime=()=>{
 const s=Math.floor(save.snowTicks/120);
 return [Math.floor(s/3600),Math.floor(s/60)%60,s%60].map(v=>String(v).padStart(2,'0')).join(':')
};
const odometer=()=>save.total<1000?Math.floor(save.total)+' m':(save.total/1000).toFixed(2)+' km';
let unflushedTicks=0;
function logSnow(ticks,meters){
 if(!Number.isSafeInteger(ticks)||ticks<=0||!Number.isFinite(meters)||meters<0||meters>ticks*26/120+.01)return;
 save.snowTicks+=ticks;save.total+=meters;
 unflushedTicks+=ticks;if(unflushedTicks>=1200)commit()
}
// The server can resend or rewind a snapshot. Count only acknowledged motion once.
function recordRoomSnow(r){
 const s=r.self,id=r.id+'-'+r.me+'-'+r.round,old=save.meterRound;
 const prev=old?.id===id?old:{ticks:0,meters:0};
 if(!(s?.snowTicks>prev.ticks)||!Number.isFinite(s.snowMeters)||s.snowTicks>36000)return;
 save.meterRound={id,ticks:s.snowTicks,meters:s.snowMeters};
 logSnow(s.snowTicks-prev.ticks,s.snowMeters-prev.meters)
}
function flushSnow(){if(unflushedTicks)commit()}
function commit(){try{localStorage.setItem(STORE,JSON.stringify(save));unflushedTicks=0;stored=true}catch(e){stored=false}}
function objectives(s){
 let o=[s.pass,s.turns,({air:s.cleanAir||0,time:s.t,arc:Math.floor(s.bestArc),flip:s.flips})[goalType(mapID)]];
 return o.map((a,i)=>({name:course.goals[i],done:i===2&&goalType(mapID)==='time'?s.finished&&a<=course.req[i]:a>=course.req[i],value:a,req:course.req[i]}))
}
let settled=null,lesson=0,lessonEnd=0,lessonPhase=0;
const lessons=[['减速','下拉方向杆直到停稳','按住 S 停稳'],['出发','向上推杆重新起滑','按住 W 重新起滑'],['走刃','按住刃，向一侧推过半程','按住 Shift + A 或 D 约 1 秒'],['换刃','按住刃，换到另一侧','保持 Shift，换到另一方向'],['平花','按住板头，横拖到 180° 松手','按住 V 和 D 到 180° 后同时松手'],['起跳','长按跳约半秒，松手后平稳落地','按住空格约半秒，松开直跳并落稳'],['冲刺','能量满 100 后点「冲」','能量满 100 后按 J 冲刺']];
function trainingStep(s){
 if(matchType!=='school')return;
 let counters=[Number(s.stop),Number(s.speed>3),s.arc,s.turns,s.flips,s.cleanAir||0,s.boosts];
 let ok=counters.map((v,i)=>v>(i<2?0:lessonPhase));
 if(lesson<lessons.length&&ok[lesson]&&!s.fall){
  const firstClear=!save.schoolDone;
  if(firstClear){
   save.checkpoint=(lesson+1)%lessons.length;
   if(!save.checkpoint){save.schoolDone=true;s.firstLessonClear=true}
   commit()
  }
  note(s,lessons[lesson][0]+'通过',lesson===lessons.length-1?'准备挑战首场竞速':'下一项 · '+lessons[lesson+1][0],1.25);
  lesson++;lessonPhase=counters[lesson]||0;lessonEnd=s.t;
  s.lessonsWon=(s.lessonsWon||0)+1;
  if(lesson===6&&s.energy<75)gain(s,75-s.energy);
  pulse(720,.16,.05,1020);if(lesson===lessons.length){s.finished=true;bank(s)}
 }
}
function settle(s,official=null){
 if(settled)return settled;
 const key=mapID+'-'+matchType+'-'+startID;
 let score=s.points+s.chain,old=save.records[key]||0,prev=save.stars[mapID],earned=0;
 save.records[key]=Math.max(score,old);
 const result=matchType==='race'?raceResults(s,rivals):official;
 let actual=result?result.total:s.t+(matchType==='lan'?gatePenalty:0);
 let bestT=save.times[key]||1e9;save.times[key]=Math.min(actual,bestT);
 const goals=objectives(s);
 if(matchType==='career'){
  let mask=goals.reduce((v,g,i)=>v|(g.done?(1<<i):0),0);save.stars[mapID]|=mask;earned=starCount(save.stars[mapID])-starCount(prev)
 }
 if(matchType==='race'&&s.splits?.length===gates.length&&actual<bestT)save.splits[mapID]=s.splits;
 let xp=(matchType==='school'?lesson===lessons.length?(s.firstLessonClear?200:120):Math.min(40,(s.lessonsWon||0)*10):startID?40:100)+earned*100+(result?.rank===1?60:0);
 const coins=xp;save.coins+=coins;
 save.xp+=xp;if(matchType!=='school'||lesson===lessons.length)save.runs++;
 [s.arc,s.turns,s.flips,s.cleanAir||0,s.pass].forEach((n,i)=>save.skill[i]+=n);
 commit();return settled={xp,coins,earned,goals,old,bestT,score,actual,result}
}
