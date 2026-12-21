// Optional things to notice on an existing descent. No new course, world
// clock or teleport. This factory travels with the adventure-only artwork.
function whiteArcEncounters({snowHash,legStart,legSpan,stretch,routeAt,journeyStage,centerAt,halfAt,
  sightTasks,fieldTasks,markMoment,note,passageNames}){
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
 // Each eight-lap cycle deals every existing vista once. Nine have a
 // free left bank. Reserve three for the chimes and deal six different
 // field activities to the others, rotating the two missing ones in next.
 function sideSlot(stage,v){
  const cycle=Math.floor((Math.floor(stage/6)-1)/8);
  const slot=((v.place===11?8:v.place)*2+snowHash(0,761)%9+3*cycle)%9;
  return slot>=6?-1:(slot+6*cycle+snowHash(0,672)%8)%8
 }
 function candidate(stage){
  const v=stretch(stage);
  // The three jump and fox vistas already use the left side.
  if(stage<7||v.place<0||[8,9,10].includes(v.place)||v.pass||v.rest||v.turns.length||legSpan(stage)<345)return null;
  const base=legStart(stage),path=routeAt(base),h=snowHash(stage,0x4668^(path?.key||0));
  if(sideSlot(stage,v)>=0||stage===9&&candidate(7))return null;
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
 // A spur keeps its own skyline until the next fork. Alternate two pairs
 // per family, shuffling within each pair. No history, random draws or
 // absolute-world vertex coordinates are needed when resuming a long run.
 const ranges=[
  ['丹枫溪谷',1.7,.62],['灯笼山町',-.55,-.58],['白桦湿地',2.1,.46],['水轮磨坊',.9,-.84],
  ['玄武岩林',-1.2,1.04],['云间索道',.75,-1.12],['星野天文台',1.15,.86],['赤壁天桥',-1.1,-.94],
  ['蓝晶穹洞',-.85,.7],['星瀑冰窟',-.4,-.73],['月轮遗迹',.64,.97],['地热裂谷',-.65,-1.05]
 ].map(([name,width,lift],id)=>({id,name,width,lift}));
 const provinces=new WeakMap();
 function region(road){
  if(!road)return null;
  let known=provinces.get(road);
  if(known)return known;
  const family=road.lane==='low'?0:road.lane==='high'?1:2;
  const lap=Math.floor(road.stage/6),pair=(lap+snowHash(family,515))%2;
  const slot=(Math.floor(lap/2)+snowHash(Math.floor(lap/4),312+family*2+pair))%2;
  known=ranges[4*family+pair+2*slot];
  provinces.set(road,known);return known
 }
 function district(d){
  const road=routeAt(d);
  if(!road||d<road.at+22)return null;
  const v=stretch(journeyStage(d));
  // The quiet clearing and its station, the obstacle pass and the
  // purpose-built vista retain their original silhouettes.
  return v.rest||v.pass||v.place>=0&&d-legStart(journeyStage(d))<268?null:region(road)
 }

 // Optional gold trails. A player must deliberately enter to the left.
 // The normal line and the activity to the right remain independently playable.
 const trips=new WeakMap();
 function outing(stage){
  const site=stretch(stage);
  if(stage<7||site.place<0||[8,9,10].includes(site.place)||site.pass||site.rest||site.turns.length||legSpan(stage)<325)return null;
  if(trips.has(site))return trips.get(site);
  if(clearing(stage)){trips.set(site,null);return null}
  const base=legStart(stage),road=routeAt(base);
  const h=snowHash(stage,(road?.key||0)^3041);
  const slot=sideSlot(stage,site),id=slot>=0?slot:(h>>>10)%8;
  const [name,hint,coins]=fieldTasks[id],end=stage===7?193:211;
  // Beyond 20 km vary the space between jumps, turn direction, stop
  // point and line rhythm. The new pitch is worth ten extra coins.
  const remote=base>=20000,shift=remote?(h>>>13)%19-9:0;
  const a={stage,base,id,name,hint,coins:coins+(remote?10:0),end,sign:h&1?1:-1,
   tempo:remote?.82+((h>>>19)%38)/100:1,target:(id===7?80:65)+(remote?10:0)};
  // The avatar, ribbons and target all share local (metres from centre)
  // coordinates, even on a curved mountain and after a checkpoint restore.
  a.marks=({1:[[122,-5]],2:[[87,-6.7],[135,-2.4],[182,-6.7]],
    3:[[97,-4.8],[166,-4.8]],5:[[96,-6.7],[168,-2.4]],6:[[130,-5]]})[id]||[];
  if(remote)for(const [j,m] of a.marks.entries()){
   if(id!==6)m[0]+=(j%2?-1:1)*shift;
   if((id===2||id===5)&&a.sign===1)m[1]=-9.1-m[1]
  }
  trips.set(site,a);return a
 }
 function lineX(a,z){
  const t=(z-58)/(a.end-58)*a.tempo;
  return a.id===0?-4.7+a.sign*2.14*Math.sin(8.4*t):
    a.id===4?-4.7+a.sign*1.62*Math.sin(5.7*t):
    a.id===7?-4.7+a.sign*1.85*Math.sin(4.7*t):-4.8
 }
 const inField=(s,a)=>a&&s.fieldStage===a.stage&&s.fieldActive;
 function fieldCue(s,a,z,jump){
  if(!a||s.fieldPaid>=a.stage||s.rescueLedger?.at>=a.base+58||s.errand||s.carryingMail)return '';
  if(z<58&&!s.air)return '← '+a.name+'　/　'+sightTasks[stretch(a.stage).place]+' →';
  if(!inField(s,a))return '';
  const mark=a.marks[s.fieldHits];
  const dx=(mark?mark[1]:lineX(a,z))-s.x+centerAt(s.d),gap=mark?Math.ceil(mark[0]-z):0;
  const dir=Math.abs(dx)>1.55?(dx<0?'← ':'→ '):'';
  const metres='　'+Math.max(0,gap)+' m';
  switch(a.id){
   case 1:return dir+(gap>32?'前方金框，减速':'低于 36 km/h')+metres;
   case 2:return dir+'穿过灯柱'+metres+'　'+s.fieldHits+'/3';
   case 3:return dir+(s.air?'稳住落地':gap>releaseDistance(s)?'按住'+jump:'松开'+jump+'！')+metres+'　'+s.fieldHits+'/2';
   case 5:return dir+(s.fieldHits?'送还雪人':'捡起红围巾')+metres;
   case 6:{
    if(s.fieldHits)return '灯塔已亮　·　上推出发';
    const brake=Math.ceil(gap-s.speed*s.speed/15-2);
    return dir+(brake>0?'再滑 '+brake+' m 刹停':jump==='跳'?'↓ 下拉刹停':'按住 S 刹停')
   }
   default:{
    const target=a.target;
    const action=a.id===0?'跟紧雁阵':a.id===4?(jump==='跳'?'↑ 上推收身':'按 W 收身'):'灯带内低于 60 km/h';
    return dir+action+'　'+Math.min(target,Math.floor(s.fieldMetres))+'/'+target+' m'
   }
  }
 }
 function follow(s,prev,stage){
  const a=outing(stage);
  if(!a||s.fieldPaid>=stage||s.rescueLedger?.at>=a.base+58)return;
  const z=s.d-a.base,x=s.x-centerAt(s.d);
  if(prev<a.base+58&&z>=58&&!s.air&&!s.errand&&!s.carryingMail&&s.sight!==1&&Math.abs(x+4.8)<=2.35){
   s.fieldStage=stage;s.fieldActive=true;s.fieldHits=s.fieldMetres=0;s.chime++;
   note(s,a.name,a.hint,1.32)
  }
  if(!inField(s,a))return;
  function miss(){
   s.fieldActive=false;
   note(s,'错过了　·　'+a.name,a.hint+'，下次再试',1.36)
  }
  function win(){
   s.fieldActive=false;s.fieldPaid=stage;s.fieldBadges|=1<<a.id;
   s.travelBonus+=a.coins;s.chime++;s.keepsake=a.name;
   markMoment(s,8,a.name,'vista');note(s,a.name+'　✓','山野印记　·　雪币 +'+a.coins,1.8)
  }
  const mark=a.marks[s.fieldHits];
  if(!a.marks.length){
   const onLine=Math.abs(x-lineX(a,z))<=1.93;
   if(onLine&&!s.air&&(a.id===0||a.id===4&&s.tuck>=.48||a.id===7&&s.speed<60/3.6))
    s.fieldMetres+=Math.max(0,Math.min(z,a.end)-Math.max(58,prev-a.base));
   if(s.fieldMetres>=a.target)return win()
  }else if(!mark){
   // Double jump scores only after a safe landing. A brake check requires
   // a genuine restart, so simply coasting very slowly is insufficient.
   if(!s.air&&(a.id!==6||z>150&&s.speed>3))return win()
  }else{
   const [p,lane]=mark,window=a.id===6?15:a.id===1?9:0;
   if(z>p+window&&(window||prev>=a.base+p))return miss();
   if(z>=p-window&&Math.abs(x-lane)<=(a.id===3?2.42:2.1)&&
    (a.id===3?s.loft>.2:!s.air&&(a.id===6?s.stop:a.id!==1||s.speed<10))){
    s.chime++;s.fieldHits++;
    if(s.fieldHits===a.marks.length&&a.id!==3&&a.id!==6)return win()
   }
  }
  if(z>=a.end)return miss()
 }

 function begin(s,p){
  if(s.week!=null)return;
  s.trailMemory=((p?.trailMemory|0)&63)|(p?.locals?.[0]>0?LETTER:0)|(p?.rescues?FOX:0)|((p?.passMarks&1)?LENS:0);
  s.fieldBadges=(p?.fieldBadges|0)&255;s.fieldActive=false;s.fieldStage=s.fieldPaid=-1;
  s.memoryStart=s.trailMemory;s.keepsake='';
  s.bellReceipt='';s.tunes=0;s.bellWins=0;s.bellStage=-1;s.bellGate=0;s.bellPaid=-1;
  s.postFlight=null;s.starVisit=-1;s.foxVisit=-1;s.bellRelay=0;s.relayWins=0
 }
 function settle(s,p){
  if(s.week!=null||s.trailMemory==null)return;
  p.trailMemory=(p.trailMemory|s.trailMemory)&63;
  p.tunes=(p.tunes|s.tunes)&255;
  p.fieldBadges=(p.fieldBadges|s.fieldBadges)&255
 }
 function stamp(s,flag,name){
  if(s.trailMemory&flag)return;
  s.trailMemory|=flag;s.keepsake=name
 }
 // The ordinary charge meter would say to release as soon as full.
 // At a star the distance to the arch, not charge time, decides when.
 function jumpCue(s){
  if(s.fieldActive&&!s.air&&s.fieldStage===journeyStage(s.d)){
   const a=outing(s.fieldStage),mark=a?.marks[s.fieldHits];
   if(a?.id===3&&mark){
    const hold=Math.ceil(a.base+mark[0]-s.d-releaseDistance(s));
    return hold>0?'按住跳　·　再滑 '+hold+' m 松手':'现在松手！'
   }
  }
  if(!s.bellGate||s.air||s.bellStage!==journeyStage(s.d))return '';
  const g=clearing(s.bellStage)?.gates[s.bellGate];
  if(g?.action!==2||g.d<s.d)return '';
  const hold=Math.ceil(g.d-s.d-releaseDistance(s));
  return hold>0?'按住跳　·　再滑 '+hold+' m 松手':'现在松手！'
 }
 function resumeCue(s,jump,stage,z){
  if(s.trailMemory==null||s.week!=null||s.fall||s.rockD||s.hunt||s.rescueReady||s.rescueUntil>s.t)return '';
  const line=clearing(stage);
  if(!line)return fieldCue(s,outing(stage),z,jump);
  if(s.bellPaid>=stage)return '';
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
  if(s.week!=null||s.trailMemory==null||s.d<prev)return;
  // A stop is a valid input at the beacon, even without a distance tick.
  if(s.d===prev&&!(s.fieldActive&&s.stop))return;
  if(s.fall||s.finished||s.hunt||s.rockD||s.rescueReady||s.rescueUntil>s.t){
   s.bellReceipt='';s.bellGate=0;s.fieldActive=false;return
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
  if(s.fieldActive&&s.fieldStage!==stage)s.fieldActive=false;
  if(v.place>=0){
   if(clearing(stage))playLine(s,prev,stage);
   else follow(s,prev,stage)
  }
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
 return {region,district,outing,lineX,lookout,begin,step,settle,clearing,releaseDistance,jumpCue,resumeCue,memory,journal,marks:{LETTER,LENS,LIT,FOX,FAMILY,STARS}}
}
