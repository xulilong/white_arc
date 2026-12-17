const STORE='whitearc-save-1';
let save={avatar:null,looks:{},helm:0,lensID:0,hair:0,joined:false,lead:'right',legs:0,nick:'初雪滑手',items:[],xp:0,runs:0,stars:[0,0,0],records:{},worn:0,board:0,times:{},total:0,skill:[0,0,0,0,0],audio:true,feel:1,detail:'auto',swap:false,buttons:1};
let stored=true;
try{const j=JSON.parse(localStorage.getItem(STORE)||'null');if(j&&Array.isArray(j.stars)&&j.stars.length===3)Object.assign(save,j)}catch(e){stored=false}
if(!['man','woman'].includes(save.avatar))save.joined=false;
const starCount=n=>Number(!!(n&1))+Number(!!(n&2))+Number(!!(n&4)),allStars=()=>save.stars.reduce((n,s)=>n+starCount(s),0);
const grade=()=>['初雪','林线','雪脊','云海','极光','雪冠'][[0,1,3,5,7,9].filter(x=>allStars()>=x).length-1];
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
 save.xp+=xp;save.runs++;save.total+=Math.max(0,Math.round(s.d-starts[startID]));
 [s.arc,s.turns,s.flips,s.cleanAir||0,s.pass].forEach((n,i)=>save.skill[i]+=n);
 commit();return settled={xp,earned,goals,old,bestT,score,actual,result}
}
function podium(s){
 if(!settled)return;
 const z=settled,duel=matchType==='race'||matchType==='lan';
 let head=matchType==='career'?'雪刃之上　·　'+course.name:matchType==='school'?(lesson===lessons.length?'新手课通过':'还差 '+(lessons.length-lesson)+' 个动作'):z.result?'最终第 '+z.result.rank+' 名':duel?'完赛 · 第 '+ranking+' 名':'抵达'+SECTIONS[3];
 ui('title',head);
 let lines='<div class="reward">LV.'+level()+'　+'+z.xp+' 经验　·　'+grade()+'　'+(stored?'本机已保存':'本次进度仅在当前页保留')+'</div>';
 if(matchType==='career')lines+='<div class="tasks">'+z.goals.map((g,i)=>'<div class="'+(g.done?'won':'')+'">'+(g.done?'★ ':'☆ ')+g.name+'</div>').join('')+'</div>';
 if(duel){
  lines+='<div class="tasks"><div>最高连门 ×'+s.bestStreak+'</div><div>出弯回弹 '+s.bonus+'</div><div>冲刺 '+s.boosts+'</div><div>花式金门 '+s.goldCount+'</div></div>';
  if(z.result){
   const r=z.result;
   ui('intro',course.name+' · 冲线第 '+r.lineRank+' 名 · 漏 '+(s.checked-s.pass)+' 门，罚时 +'+r.penalty.toFixed(1)+' 秒');
   $('standings').innerHTML='<thead><tr><th>名次</th><th>滑手</th><th>冲线用时</th><th>罚时</th><th>总成绩</th></tr></thead><tbody>'+
    r.rows.map(a=>'<tr'+(a.player?' class="personal"':'')+'><td>'+a.rank+'</td><td>'+a.name+'</td><td>'+strtime(a.time)+'</td><td>+'+a.penalty.toFixed(1)+' s</td><td>'+strtime(a.final)+'</td></tr>').join('')+'</tbody>';
   vis('standings',true);
   if(rivals.some(op=>!op.done))lines+='<p>电脑滑手的成绩按完整赛程模拟计算。</p>'
  }else{
   lines+='<p>用时 '+strtime(s.t)+'　漏门加时 '+gatePenalty.toFixed(1)+' 秒　合计 '+strtime(z.actual)+'</p>';
  }
 }
 if(!duel)lines+='<p>出弯回弹 '+s.bonus+' 次　·　冲刺 '+s.boosts+' 次</p><p>本项最高 '+Math.max(z.old,z.score)+' 分　·　最高时速 '+(s.peak*3.6).toFixed(1)+' km/h</p>';
 $('record').innerHTML=lines;ui('continue',matchType==='career'?'下一站':matchType==='school'?'回到雪场':'再滑一趟');
}
