const STORE='whitearc-save-1';
let save={splits:{},checkpoint:0,schoolDone:false,pad:0,ribbon:0,cover:0,avatar:null,looks:{},helm:0,lensID:0,hair:0,joined:false,lead:'right',legs:0,nick:'初雪滑手',items:[],xp:0,runs:0,stars:MAPS.map(()=>0),snowTicks:0,legacyTracks:false,surfaceVersion:1,records:{},worn:0,board:0,times:{},total:0,skill:[0,0,0,0,0],audio:true,feel:1,detail:'auto',swap:false,buttons:1};
let stored=true;
try{const j=JSON.parse(localStorage.getItem(STORE)||'null');if(j&&Array.isArray(j.stars)&&j.stars.length>=3){
 Object.assign(save,j);
 // The first three IDs always refer to the same resorts in old saves.
 save.legacyTracks=!!(j.legacyTracks||(j.joined&&j.stars.length===3));
 save.stars=MAPS.map((_,i)=>(j.stars[i]||0)&7);
 if(j.surfaceVersion===1){
  // Keep prior PBs available but do not compare times after regrading the two legacy ridges.
  for(const [key,archive] of [['times','priorTimes'],['records','priorRecords'],['splits','priorSplits']]){
   for(const id of Object.keys(save[key]||{}))if(MAPS[parseInt(id,10)]?.ridge){
    (save[archive]??={})[id]=save[key][id];delete save[key][id]
   }
  }
 }
 if(!j.surfaceVersion&&j.joined){
  save.priorTimes={...save.times};save.priorRecords={...save.records};save.times={};save.records={}
 }
}}catch(e){stored=false}
save.surfaceVersion=2;
if(typeof save.audio!=='boolean')save.audio=true;
for(const [channel,level] of [['music',4],['snowVolume',8]]){
 if(!Number.isInteger(save[channel])||save[channel]<0||save[channel]>10)save[channel]=level
}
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
const levels=[[0,'未定级'],[1,'逐风'],[5,'破雪'],[15,'凌峰'],[40,'极光'],[100,'雪冠']];
for(const k of ['rankedWins','rankedRaces','xp','snowTicks'])if(!Number.isSafeInteger(save[k])||save[k]<0)save[k]=0;
if(!Array.isArray(save.rankedLog))save.rankedLog=[];
// Preserve previously earned wins on the first upgrade. Only rated results
// move the score from here on. A defeat at zero still costs one point.
if(!Number.isSafeInteger(save.summit))save.summit=save.rankedWins;
const grade=()=>levels.filter(([n])=>Math.max(0,save.summit)>=n).pop()[1];
const teamName=id=>id===0?'冰川队':'焰峰队';
function summitChange(r){
 const me=r.players.find(p=>p.id===r.me);
 if(me&&r.team)return Math.sign(r.totals[me.team]-r.totals[1-me.team]);
 if(!me||me.out||!me.done)return -1;
 return me.rank!==1?-1:r.players.filter(p=>p.rank===1).length===1?1:0
}
function recordDuel(r,quit=false){
 if(!r?.ranked||r.players.length!==(r.team?6:2))return;
 const rider=r.players.find(p=>p.id===r.me),ticket=r.id+'-'+r.me+'-'+r.round;
 if(!rider||save.rankedLog.includes(ticket))return;
 if(quit){
  if(r.phase!=='race'||r.now<r.start||rider.done)return
 }else{
  if(r.phase!=='complete'||!r.players.some(p=>p.done&&!p.out)||
     !r.players.every(p=>p.out||p.done&&Number.isFinite(p.score)))return;
  if(r.team&&(![0,1].includes(rider.team)||r.totals?.length!==2||!r.totals.every(Number.isFinite)))return
 }
 const delta=quit?-1:summitChange(r);
 save.rankedLog=[ticket,...save.rankedLog.slice(0,63)];save.rankedRaces++;
 save.summit+=delta;
 if(delta>0)save.rankedWins++;
 commit()
}
const xpAt=l=>(l-1)*(300+30*(l-2));
const level=(xp=save.xp)=>{let l=1;while(l<50&&xp>=xpAt(l+1))l++;return l};
if(!save.mileageXP){
 // Preserve old equipment and access; convert the progress within the old level once.
 const l=Math.min(50,1+Math.floor(save.xp/300));
 save.xp=xpAt(l)+Math.floor((xpAt(l+1)-xpAt(l))*(save.xp%300)/300);
 save.mileageXP=true
}
let runStartXP=save.xp;
const xpText=()=>level()===50?'MAX':(save.xp-xpAt(level()))+' / '+(xpAt(level()+1)-xpAt(level()))+' XP';
const xpPercent=()=>level()===50?100:(save.xp-xpAt(level()))*100/(xpAt(level()+1)-xpAt(level()));
const canRide=i=>!!MAPS[i]&&(level()>=MAPS[i].unlock||i<3&&save.legacyTracks);
const openStations=()=>stations.filter(canRide);
const firstStory=()=>openStations().find(i=>save.stars[i]!==7)??1;
const nextStation=(i,dir=1)=>{const ids=openStations();return ids[(ids.indexOf(i)+dir+ids.length)%ids.length]};
// A mode owns its selection screen. The hub is always one level behind it.
// A transfer connects a finish to the next open sector, at or below the current grade.
function transferFrom(id,express=false){
 const source=sectorOf(id),difficulty=districts[source].indexOf(id)>>1;
 for(let offset=1;offset<(express?valleys.length:districts.length);offset++){
  const step=express?offset*4:offset;
  const routes=districts[(source+step)%districts.length];
  const open=routes.filter((n,i)=>canRide(n)&&(i>>1)<=difficulty);
  if(open.length)return open.sort((a,b)=>Number(!!save.times[a+'-free-0'])-Number(!!save.times[b+'-free-0'])||routes.indexOf(b)-routes.indexOf(a))[0]
 }
 return express?transferFrom(id):id
}
function runDestination(s=state){return matchType==='free'&&s?.practiceIndex!=null?'clinic':matchType}
const returnLabels={free:'返回雪道图',career:'返回生涯',race:'返回单机模式',adventure:'返回单机模式',clinic:'返回教学',school:'返回主大厅'};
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
 const credit=(save.remainder||0)+ticks*2.1/120+meters*.21;
 save.xp+=Math.floor(credit);save.remainder=credit%1;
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
// Monday 00:00 in the resort's UTC+8 timezone. Snapshot the week at launch.
const snowWeek=(now=Date.now())=>Math.floor((now+8*3600000-4*86400000)/604800000);
const weekSeed=w=>Math.imul(w^0x7650a31,2654435761)>>>0;
const byAdventure=(a,b)=>b.d-a.d||b.bends-a.bends||b.air-a.air;
function weeklyResults(w){
 const board=save.snowWeek;
 return board?.week===w?board:{week:w,guests:[]}
}
function weeklyEntry(w,entry,own=false){
 const board=weeklyResults(w);
 if(board.week<(save.snowWeek?.week||0))return;
 if(own){
  if(!board.best||byAdventure(entry,board.best)<0)board.best=entry
 }else{
  const entries=board.guests.concat(entry).sort(byAdventure);
  board.guests=entries.filter((a,i)=>entries.findIndex(b=>b.name===a.name)===i).slice(0,20)
 }
 save.snowWeek=board
}
function readChallenge(hash,w){
 if(!hash.startsWith('#snow=')||hash.length>480)return;
 try{
  const [week,name,d,bends,air]=JSON.parse(decodeURIComponent(hash.slice(6)));
  if(w===week&&typeof name==='string'&&name.trim()&&name.length<=12&&
     [d,bends,air].every(n=>Number.isSafeInteger(n)&&n>=0&&n<=1e8)&&bends<=3*(1+Math.floor(d/sector))&&air<=d+1)
   return {name,d,bends,air}
 }catch{}
}
const prizeCodes=['board-4','ribbon-5','cover-3','board-7'];
function awardJourney(s){
 const won=s.souvenirs&~(save.stamps||0);
 save.stamps=(save.stamps||0)|s.souvenirs;
 save.owned??=[];
 prizeCodes.forEach((code,i)=>{if(won&(1<<i)&&!save.owned.includes(code))save.owned.push(code)});
 return won
}
function trainingRoute(s){
 const stop=s.knockAt??s.d,lap=Math.floor(stop/(6*sector)),z=stop%sector;
 const e=expedition(stop);
 if(e)return {start:expeditionAt(lap)-19,end:expeditionAt(lap)+165,seed:journeySeed,name:events[e.type]};
 if(forking(stop))return {start:lap*6*sector+624,end:lap*6*sector+818,seed:journeySeed,name:'山口岔路'};
 if(s.why.includes('落石'))return {start:stop-z+264,end:stop-z+344,seed:journeySeed,name:'落石刹停'};
 if(z>=140&&z<=264)return {start:stop-z+116,end:stop-z+265,seed:journeySeed,name:'连续换刃'};
 return {start:Math.max(0,stop-46),end:stop+22,seed:journeySeed,name:'险段重试'}
}
let adventureChoice={};

function flushSnow(){
 if(matchType==='adventure'&&typeof state!=='undefined'&&state.hearts!=null&&!state.trial&&state.week==null&&state.d>(save.bestAdventure||0)){
  save.bestAdventure=Math.floor(state.d);commit()
 }else if(unflushedTicks)commit()
}
function commit(){try{localStorage.setItem(STORE,JSON.stringify(save));unflushedTicks=0;stored=true}catch(e){stored=false}}
function objectives(s){
 let o=[s.pass,s.turns,({air:s.cleanAir||0,time:s.t,arc:Math.floor(s.bestArc),flip:s.flips,woods:s.woods,powder:Math.floor(s.powderLine),ramp:s.rampLands,box:s.boxes,rail:s.rails,spin:s.maxSpin,combo:s.butterAir,grab:s.grabs})[goalType(mapID)]];
 return o.map((a,i)=>({name:course.goals[i],done:i===2&&goalType(mapID)==='time'?s.finished&&a<=course.req[i]:a>=course.req[i],value:a,req:course.req[i]}))
}
let settled=null,lesson=0,lessonEnd=0,lessonPhase=0;
const lessons=[['减速','下拉方向杆直到停稳','按住 S 停稳'],['出发','向上推杆重新起滑','按住 W 重新起滑'],['走刃','按住刃，向一侧推过半程','按住 Shift + A 或 D 约 1 秒'],['换刃','按住刃，换到另一侧','保持 Shift，换到另一方向'],['平花','轻点「花」，转满半圈','按 K 完成板头压转'],['起跳','长按跳约半秒，松手后平稳落地','按住空格约半秒，松开直跳并落稳'],['冲刺','能量满 100 后点「冲」','能量满 100 后按 J 冲刺']];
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
 if(matchType==='adventure'){
  if(s.trial)return settled={score:Math.floor(Math.min(s.d,s.trial.end)-s.trial.start),old:0,coins:0,xp:0};
  const score=Math.floor(s.d),old=s.previousBest??(save.bestAdventure||0),coins=Math.floor(score/100)*8+s.bends*2+s.triples*12+s.foxWins*15+s.clears*15+s.goldPass*12+s.eventWins*25;
  if(s.week!=null)weeklyEntry(s.week,{name:save.nick,d:score,bends:s.bends,air:s.cleanAir||0},true);
  else save.bestAdventure=Math.max(save.bestAdventure||0,old,score);
  const won=awardJourney(s);
  save.coins+=coins;save.runs++;
  commit();return settled={score,old,coins,won,xp:save.xp-runStartXP}
 }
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
 let coins=(matchType==='school'?lesson===lessons.length?(s.firstLessonClear?200:120):Math.min(40,(s.lessonsWon||0)*10):startID?40:100)+earned*100+(result?.rank===1?60:0);
 const xp=save.xp-runStartXP;save.coins+=coins;
 if(matchType!=='school'||lesson===lessons.length)save.runs++;
 [s.arc,s.turns,s.flips,s.cleanAir||0,s.pass].forEach((n,i)=>save.skill[i]+=n);
 commit();return settled={xp,coins,earned,goals,old,bestT,score,actual,result}
}
