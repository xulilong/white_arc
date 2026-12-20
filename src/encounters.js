// Optional things to notice on an existing descent. No new course, world
// clock or teleport. This factory travels with the adventure-only artwork.
function whiteArcEncounters({snowHash,legStart,legSpan,stretch,routeAt,journeyStage,centerAt,halfAt,
  sightTasks,markMoment,note,passageNames}){
 const LETTER=1,LENS=2,LIT=4,FOX=8,FAMILY=16,STARS=32;
 // A fork affects the next tune without advancing the terrain RNG. Longer
 // descents can chain the same familiar gestures in different orders.
 const tunes=[
  ['溪谷风铃',[-5.85,-2.12,-5.85],[0,0,0]],
  ['檐下灯火',[-2.6,-5.55,-5.55],[0,0,1]],
  ['摘一颗星',[-3,-4.9,-4.9],[0,0,2]],
  ['跃过晚风',[-2.9,-5.18,-5.18],[0,1,2]],
  ['弯月回廊',[-2.5,-6,-2.5],[1,0,1]],
  ['星落林梢',[-5.3,-5.3,-5.3],[2,0,1]],
  ['双星掠影',[-5.4,-3.08,-3.08],[2,1,2]],
  ['夜渡冰河',[-5.9,-2.22,-5.9],[1,0,2]]
 ];
 const lines=new Map();
 const releaseDistance=s=>Math.max(2.4,Math.min(12.5,s.speed*.5));
 function candidate(stage){
  const v=stretch(stage);
  // The three jump and fox vistas already use the left side.
  if(stage<7||v.place<0||[8,9,10].includes(v.place)||v.pass||v.rest||v.turns.length||legSpan(stage)<345)return null;
  const base=legStart(stage),path=routeAt(base),h=snowHash(stage,0x4668^(path?.key||0));
  if((stage===9&&candidate(7))||(stage>9&&h%10>=7))return null;
  return {stage,base,h}
 }
 function clearing(stage){
  // A choice replaces the path object on the far side of the fork.
  // Keep just a few recent lines independent of the terrain's short LRU.
  const path=routeAt(legStart(stage))||stretch(stage),known=lines.get(stage);
  if(known?.path===path)return known.line;
  if(lines.size>=12)lines.delete(lines.keys().next().value);
  const a=candidate(stage),entry={path,line:null};
  lines.set(stage,entry);
  if(!a)return null;
  const {base}=a;
  // Each opportunity has two possible patterns. Once the previous pair
  // cannot produce our first choice, earlier history cannot affect it.
  // Rebuild only the local sequence, never replay a full descent on seek.
  const choices=({base,h})=>{
   const pool=base<8000?3:base<18000?6:8,first=(h>>>9)%pool;
   return [first,(first+1+((h>>>17)%(pool-1)))%pool]
  };
  const recent=[choices(a)];
  for(let i=stage-1;i>=Math.max(7,stage-64);i--){
   const prev=candidate(i);
   if(!prev)continue;
   const pair=choices(prev);
   if(!pair.includes(recent[recent.length-1][0]))break;
   recent.push(pair)
  }
  let mode=-1;
  while(recent.length){
   const [first,other]=recent.pop();
   mode=mode===first?other:first
  }
  const [name,lanes,actions]=tunes[mode];
  // On the early descent the fork sign needs a clear approach at 212 m.
  const gates=(stage===7?[58,104,150,196]:[58,108,161,214]).map((p,j)=>{
   const d=base+p,x=centerAt(d)+(j?lanes[j-1]:-4.4);
   const r=!j?2.45:mode===0||mode===4||mode===7?1.6:2.16;
   return {d,x,r,action:j?actions[j-1]:0}
  });
  if(gates.some(m=>Math.abs(m.x-centerAt(m.d))+m.r>halfAt(m.d)-.5))return null;
  const line={stage,base,mode,gates,name};
  entry.line=line;return line
 }
 function begin(s,p){
  if(s.week!=null)return;
  s.trailMemory=((p?.trailMemory|0)&63)|(p?.locals?.[0]>0?LETTER:0)|(p?.rescues?FOX:0)|((p?.passMarks&1)?LENS:0);
  s.memoryStart=s.trailMemory;s.keepsake='';
  s.bellReceipt='';s.tunes=0;s.bellWins=0;s.bellStage=-1;s.bellGate=0;s.bellPaid=-1;
  s.postFlight=null;s.starVisit=-1;s.foxVisit=-1;s.bellRelay=0;s.relayWins=0
 }
 function settle(s,p){
  if(s.week!=null||s.trailMemory==null)return;
  p.trailMemory=(p.trailMemory|s.trailMemory)&63;
  p.tunes=(p.tunes|s.tunes)&255
 }
 function stamp(s,flag,name){
  if(s.trailMemory&flag)return;
  s.trailMemory|=flag;s.keepsake=name
 }
 // The ordinary charge meter would say to release as soon as full.
 // At a star the distance to the arch, not charge time, decides when.
 function jumpCue(s){
  if(!s.bellGate||s.air||s.bellStage!==journeyStage(s.d))return '';
  const g=clearing(s.bellStage)?.gates[s.bellGate];
  if(g?.action!==2||g.d<s.d)return '';
  const hold=Math.ceil(g.d-s.d-releaseDistance(s));
  return hold>0?'按住跳　·　再滑 '+hold+' m 松手':'现在松手！'
 }
 function resumeCue(s,jump,stage,z){
  if(s.trailMemory==null||s.week!=null||s.fall||s.rockD||s.hunt||s.rescueReady||s.rescueUntil>s.t)return '';
  const line=clearing(stage);
  if(!line||s.bellPaid>=stage)return '';
  if(z<58&&!s.errand&&!s.air)return '← '+line.name+(stage<=9?'　直行略过　':'　/　')+sightTasks[stretch(stage).place]+' →';
  if(s.bellStage!==stage||!s.bellGate)return '';
  const m=line.gates[s.bellGate],gap=Math.ceil(m.d-s.d),dx=m.x-s.x;
  if(gap<=0)return '';
  const aim=Math.abs(dx)>m.r*.77?(dx<0?'← ':'→ '):'';
  const step=m.action===1?(jump==='跳'?'↑ 上推收身':'按 W 收身'):m.action===2?
   (s.air?'接住星光':m.d-s.d>releaseDistance(s)?'按住'+jump+'蓄力':'松开'+jump+'！'):'穿风铃';
  return aim+step+'　'+gap+' m　'+(s.bellGate-1)+'/3'
 }
 function playLine(s,prev,stage){
  const a=clearing(stage);
  if(!a||s.bellPaid>=stage)return;
  if(s.bellStage!==stage){
   const m=a.gates[0];
   if(prev>=m.d||s.d<m.d||s.air||s.errand||s.sight===1||Math.abs(s.x-m.x)>m.r)return;
   s.bellStage=stage;s.bellGate=1;s.chime++
  }
  const g=a.gates[s.bellGate];
  if(!s.bellGate||s.d<g.d)return;
  if(prev>=g.d){s.bellGate=0;return}
  if(Math.abs(s.x-g.x)>g.r||g.action===1&&(s.tuck<.48||s.air)||g.action===2&&s.loft<.22){
   s.bellGate=0;
   note(s,'风铃渐远',Math.abs(s.x-g.x)>g.r?'对准两根青色标杆之间':g.action===2?'跳起来接住星光':g.action===1?'上推收身穿过矮门':'从铃穗中间滑过',1.4);
   return
  }
  s.chime++;
  if(++s.bellGate<=3)return;
  s.bellGate=0;s.bellPaid=stage;s.bellWins++;s.travelBonus+=25;
  s.bellRelay=stage;s.keepsake=a.name;s.tunes|=1<<a.mode;
  markMoment(s,7,a.name,'vista');
  // Successful take-offs still have a landing. Keep the receipt until
  // the landing scorer has finished writing its own feedback.
  if(s.air)s.bellReceipt=a.name;
  else note(s,a.name+'　✓','雪币 +25　·　带着铃音继续滑',1.7)
 }
 function step(s,prev){
  if(s.week!=null||s.trailMemory==null||s.d<=prev)return;
  if(s.fall||s.finished||s.hunt||s.rockD||s.rescueReady||s.rescueUntil>s.t){
   s.bellReceipt='';s.bellGate=0;return
  }
  if(s.bellReceipt&&!s.air){
   note(s,s.bellReceipt+'　✓','稳稳落地　·　雪币 +25',1.7);
   s.bellReceipt=''
  }
  const stage=journeyStage(s.d),v=stretch(stage);
  if(s.locals?.[0])stamp(s,LETTER,'小川的邮戳');
  if(s.foxSaved||s.foxWins)stamp(s,FOX,'白尾认得你了');
  const path=routeAt(s.d);
  if(path?.lane==='high'&&s.d>=path.at+2&&prev<path.at+2&&!(s.trailMemory&LENS)&&s.clearLap===Math.floor(stage/6)&&Math.abs(s.x-6)<3.6){
   stamp(s,LENS,'蓝冰透镜');note(s,'峡谷飞越','捡到蓝冰透镜　·　补给到手',1.65)
  }
  // Other legitimate discoveries can complete a story in either order.
  if(s.passMarks&1)stamp(s,LENS,'蓝冰透镜');
  if((s.trailMemory&(LETTER|LENS))===(LETTER|LENS)&&!s.postFlight&&s.trainPass&&s.d>=s.trainPass.bridge-35&&prev<s.trainPass.bridge-35){
   const {bridge,at,speed}=s.trainPass,x=-112+(s.t-at)*speed;
   if(x>=-76&&x<=106&&(!(s.memoryStart&LIT)||snowHash(stage,187)%4===0)){
    s.postFlight={bridge,x};stamp(s,LIT,'第三扇窗亮了');
    markMoment(s,8,'车窗飞来一封信','vista')
   }
  }
  if(v.place>=0)playLine(s,prev,stage);
  if(s.bellRelay&&stage>s.bellRelay&&s.passStage===stage&&s.passDone&&!s.passFailed&&s.passHits===v.pass?.marks.length){
   s.bellRelay=0;s.relayWins++;s.travelBonus+=40;
   s.keepsake='风铃回响 · '+passageNames[v.pass.id];
   note(s,passageNames[v.pass.id]+'　✓','风铃回响　·　额外 +40 雪币',1.65)
  }
  // No pop-up, sound or added hitboxes in the sunset. A completed errand
  // owns its own reunion. Never place a second performance on top of it.
  if(v.rest){
   const base=legStart(stage),at=base+35;
   if(prev>=at||s.d<at||Math.abs((s.reunion?.at??-999)-at)<=145)return;
   if(s.foxVisit<0&&(s.trailMemory&FOX)&&snowHash(stage,793)%5<3){
    s.foxVisit=stage;
    if(s.memoryStart&FOX)stamp(s,FAMILY,'白尾带来了幼狐');
    markMoment(s,8,s.trailMemory&FAMILY?'林间一家':'白尾同行','vista')
   }else if(s.starVisit<0&&(s.relayWins||(s.trailMemory&STARS)&&snowHash(stage,818)%5===0)){
    s.starVisit=stage;stamp(s,STARS,'风铃化成了星光');markMoment(s,8,'风铃星雨','vista')
   }
  }
 }
 function memory(s){
  if(s.trailMemory==null||s.week!=null)return '';
  if((s.trailMemory&LIT)&&!(s.memoryStart&LIT))return '第三扇窗亮了';
  if(s.keepsake)return s.keepsake;
  return ''
 }
 function journal(p){
  const m=p?.trailMemory||0,parts=[];
  if(m&LIT)parts.push('车窗回信');
  else if((m&(LETTER|LENS))===(LETTER|LENS))parts.push('邮戳和透镜');
  else if(m&LETTER)parts.push('山口邮戳');
  else if(m&LENS)parts.push('蓝冰透镜');
  if(m&FAMILY)parts.push('白尾一家');
  else if(m&FOX)parts.push('白尾同行');
  if(p?.tunes)parts.push((m&STARS?'星雨':'风铃')+' '+p.tunes.toString(2).replace(/0/g,'').length+'/8');
  return parts.join(' · ')
 }
 const lookout=i=>stretch(i).rest?legStart(i)+107:null;
 return {lookout,begin,step,settle,clearing,releaseDistance,jumpCue,resumeCue,memory,journal,marks:{LETTER,LENS,LIT,FOX,FAMILY,STARS}}
}
