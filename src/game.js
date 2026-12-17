const STORE='whitearc-save-1';
let save={pad:0,ribbon:0,cover:0,avatar:null,looks:{},helm:0,lensID:0,hair:0,joined:false,lead:'right',legs:0,nick:'初雪滑手',items:[],xp:0,runs:0,stars:[0,0,0],records:{},worn:0,board:0,times:{},total:0,skill:[0,0,0,0,0],audio:true,feel:1,detail:'auto',swap:false,buttons:1};
let stored=true;
try{const j=JSON.parse(localStorage.getItem(STORE)||'null');if(j&&Array.isArray(j.stars)&&j.stars.length===3)Object.assign(save,j)}catch(e){stored=false}
if(!['man','woman'].includes(save.avatar))save.joined=false;
if(!Number.isSafeInteger(save.coins)||save.coins<0)save.coins=Math.max(0,Math.floor(save.xp));
const starCount=n=>Number(!!(n&1))+Number(!!(n&2))+Number(!!(n&4)),allStars=()=>save.stars.reduce((n,s)=>n+starCount(s),0);
const levels=[[0,'初雪'],[1,'林线'],[3,'雪脊'],[5,'云海'],[7,'极光'],[9,'雪冠']];
const grade=()=>levels.filter(([n])=>allStars()>=n).pop()[1];
const level=()=>1+Math.min(49,Math.floor(save.xp/300));
function commit(){try{localStorage.setItem(STORE,JSON.stringify(save));stored=true}catch(e){stored=false}}
function objectives(s){
 let o=[s.pass,s.turns,mapID===1?s.cleanAir||0:mapID===2?s.t:s.flips];
 return o.map((a,i)=>({name:course.goals[i],done:i===2&&mapID===2?s.finished&&a<=course.req[i]:a>=course.req[i],value:a,req:course.req[i]}))
}
let settled=null,lesson=0,lessonEnd=0,lessonPhase=0;
const lessons=[['减速','下拉方向杆直到停稳','按住 S 停稳'],['出发','向上推杆重新起滑','按住 W 重新起滑'],['走刃','按住刃，方向杆向一侧推约 1 秒','按住 Shift + A 或 D 约 1 秒'],['换刃','保持刃键，再推向另一侧','保持 Shift，换到另一方向'],['平花','长按板头，左右拖动，转满 180° 松手','按住 V 和 D 到 180° 后同时松手'],['起跳','长按跳约半秒，松手后平稳落地','按住空格约半秒，松开直跳并落稳'],['冲刺','能量满 100 后点「冲」','能量满 100 后按 J 冲刺']];
function trainingStep(s){
 if(matchType!=='school')return;
 let counters=[Number(s.stop),Number(s.speed>3),s.arc,s.turns,s.flips,s.cleanAir||0,s.boosts];
 let ok=counters.map((v,i)=>v>(i<2?0:lessonPhase));
 if(lesson<lessons.length&&ok[lesson]){
  note(s,lessons[lesson][0]+'通过',lesson===lessons.length-1?'现在可以自由练习':'下一项 · '+lessons[lesson+1][0],1.25);
  lesson++;lessonPhase=counters[lesson]||0;pulse(720,.16,.05,1020);if(lesson===lessons.length){s.finished=true;bank(s)}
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
 let xp=(matchType==='school'?lesson===lessons.length?120:40:startID?40:100)+earned*100+(result?.rank===1?60:0);
 const coins=xp;save.coins+=coins;
 save.xp+=xp;save.runs++;save.total+=Math.max(0,Math.round(s.d-starts[startID]));
 [s.arc,s.turns,s.flips,s.cleanAir||0,s.pass].forEach((n,i)=>save.skill[i]+=n);
 commit();return settled={xp,coins,earned,goals,old,bestT,score,actual,result}
}
