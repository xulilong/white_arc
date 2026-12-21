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

function whiteArcWayside({inAdventure,trailStories,mountainFolk,meeting,trailJob,takeErrand,snowHash,journeyStage,quietSlope,stretch,legStart,legSpan,
  centerAt,halfAt,slopeAt,clamp,abs,smooth,approach,mix,resetSurges,bank,note,blank,
  courierStep,trekStep,canHeal,restoreHeart,gain,savedLodge,profile,store,journey}){
// Optional breaks on the same continuous run. No new terrain RNG, fast
// travel, wall clock timers or profile progression until the run is settled.
function roadsideClear(s){
 return inAdventure()&&!s.finished&&s.hearts>0&&!s.fall&&!s.air&&!s.onBox&&
  !s.hunt&&!s.rockD&&!s.glide&&!s.rideLift&&!s.impact&&!s.freeze&&!s.rescueReady&&!(s.rescueUntil>s.t)
}
function availablePost(s){
 if(!s.locals||s.errand||s.parking||s.visit||!roadsideClear(s)||quietSlope(s.d))return null;
 const a=meeting(Math.floor(journeyStage(s.d)/6)),gap=a.at-s.d;
 // A short grace strip after a missed pickup. Never invite a rider to
 // change their mind once they have committed to a road or passed a rescue.
 if(!a.offers.length||gap>100||gap< -32||s.d>a.fork-35||s.rescueLedger?.at>=a.at)return null;
 return (gap>=0&&s.lastPost<a.lap||gap<=0&&s.missedPost===a.lap)?a:null
}
function talkToPost(s,a=availablePost(s)){
 if(!a||a!==availablePost(s))return false;
 const choices=a.offers.slice().sort((l,r)=>l.side-r.side).map(o=>({...o,job:trailJob(s,a,o.id)}));
 const preferred=s.x>centerAt(s.d)+1?1:-1;
 s.visit={kind:'talk',at:a.at,choices,pick:Math.max(0,choices.findIndex(o=>o.side===preferred))};
 return true
}
function closePost(s,accept){
 const v=s.visit;
 if(v?.kind!=='talk')return false;
 const j=v.choices[v.pick].job;
 s.visit=null;s.lastPost=j.lap;s.missedPost=null;
 if(accept)takeErrand(s,j);
 else note(s,'下次见','顺坡继续滑行',1.1);
 s.old=blank();s.stop=false;
 return true
}
const lodgeNames=['松灯驿站','雾松木屋','云海驿站','听雪小屋','星火驿站','北风木屋'];
// Preserve the six original stops. After them each group of 24 visits
// uses each place once. All strides are coprime to 24, the even offset
// prevents adjacent repeats at group joins. No list of visited huts.
const hutPlaces='晚照 逐星 雪铃 听松 照夜 松岚 云杉 晨雾 月白 霜华 长风 鹿鸣 银枝 初晴 青松 云帆 晴川 飞羽 望月 萤火 望舒 新雪 落霞 追光'.split(' ');
const hutTypes='驿站 木屋 山舍 小屋 客栈 暖阁 旅舍 小筑'.split(' ');
function lodgeName(index){
 if(index<lodgeNames.length)return lodgeNames[index];
 const n=index-lodgeNames.length,group=Math.floor(n/24),key=snowHash(group,9121);
 const stride=[5,7,11,13,17,19][key%6];
 const place=((n%24)*stride+2*((key>>>8)%12))%24;
 return hutPlaces[place]+hutTypes[(group+snowHash(place,9591))%8]
}
// One safe valley in each group of twelve legs. This is deliberately
// independent of travelling guests, and always upstream of the train cue.
function lodgeSite(stage){
 if(stage<0||!stretch(stage).rest)return null;
 const span=legSpan(stage),at=legStart(stage)+(stage===4?160:Math.min(span-142,Math.round(span*.54)));
 return {stage,at,name:lodgeName(Math.floor(stage/12))}
}
function lodgeLane(d){return centerAt(d)+halfAt(d)-2.85}
function lodgePorch(d){
 // Leave room for both the board and the following camera, even when the
 // piste bends behind the entrance. The chalet starts beyond the bank.
 let bank=-Infinity;
 for(let i=0;i<=15;i+=3)bank=Math.max(bank,centerAt(d+i)+halfAt(d+i));
 return bank+2.4
}
function nearLodge(s){
 if(s.week!=null||s.visit||s.d<1380||s.finished||!inAdventure())return null;
 const stage=journeyStage(s.d);
 const site=lodgeSite(stage)||lodgeSite(stage+1);
 if(!site||!quietSlope(s.d)||site.at<=s.lastLodge||site.at<=s.rescueLedger?.at)return null;
 const left=site.at-s.d;
 // Do not offer a last-frame turn across the entire piste.
 return left>210||left<Math.max(6,s.speed*s.speed/18,Math.abs(s.x-lodgeLane(s.d))*2.1)?null:site
}
function pullOver(s,site=nearLodge(s)){
 if(!site||!roadsideClear(s)||s.parking||site.at!==nearLodge(s)?.at)return false;
 s.parking={...site};return true
}
function leaveLane(s){
 if(!s.parking)return;
 s.lastLodge=s.parking.at;s.parking=null;s.stop=false;s.old=blank();
 note(s,'继续滑行','已离开驿站引道',1.05)
}
function lodgeApproach(s,u,dt){
 if(s.visit)return true;
 if(s.week!=null||s.d<1380)return false;
 let p=s.parking;
 if(!p){
  // Deliberately steer into the blue lane. Drifting across an arbitrary
  // x coordinate, straight-lining and watching a replay never opt in.
  if(u.x<.32&&u.y<.6)return false;
  const a=nearLodge(s);
  if(!a||a.at-s.d>77||a.at-s.d<8||abs(s.x-lodgeLane(s.d))>1.78||!pullOver(s,a))return false;
  p=s.parking
 }
 if(!roadsideClear(s)||s.d>p.at){s.parking=null;return false}
 if(u.x<-.55){leaveLane(s);return false}
 const left=p.at-s.d;

 if(p.start==null){
  p.start=s.d;p.offset=s.x-centerAt(s.d);
  p.cruise=clamp(s.speed,15,21);
  p.brake=Math.max(4.35,s.speed*s.speed/(2*left));
  p.merge=Math.min(left,Math.max(54,Math.min(109,.59*left)));
  s.charging=s.foot=s.boost=s.lineBoost=s.burst=s.tuck=s.flatRun=s.danger=s.stumble=s.autoTurn=s.press=s.pivot=0;
  s.hazard=s.warning='';s.stop=false;resetSurges(s);bank(s)
 }
 // Follow a continuous easing curve and brake to zero at a fixed position.
 // Even a very late tap consumes the actual remaining metres, never a warp.
 const prev=s.d,x=s.x,v=s.speed;
 const fraction=clamp((s.d-p.start)/p.merge);
 const pace=Math.min(p.cruise,Math.sqrt(2*p.brake*left));
 s.speed=v<pace?Math.min(pace,v+dt*4.3):Math.max(pace,v-dt*Math.max(p.brake,v*v/Math.max(.1,2*left)));
 const advance=Math.min(left,dt*(s.speed+v)*.5/Math.hypot(1,slopeAt(s.d)));
 s.d+=advance;
 const lane=lodgeLane(s.d),offset=lane-centerAt(s.d);
 const k=smooth(0,.94,(s.d-p.start)/p.merge);
 s.x=centerAt(s.d)+clamp(mix(p.offset,offset,k),-halfAt(s.d)+1,halfAt(s.d)-1);
 s.yaw=approach(s.yaw,Math.atan2(s.x-x,Math.max(.001,advance)),10,dt);
 s.edge=approach(s.edge,(1-fraction)*.24,7,dt);
 s.low=approach(s.low,left<27?.85:.22,7,dt);
 s.slip=approach(s.slip,1.12*smooth(31,0,left),6,dt);
 s.tactic=left>50?'靠右进站':'靠站减速';s.old=blank();s.t+=dt;s.tipT-=dt;s.safe=Math.max(0,s.safe-dt);
 s.snowTicks++;s.snowMeters+=advance;s.gap=Math.min(60,s.gap+advance);
 if(s.d>prev){courierStep(s,prev);trekStep(s,prev,u);trailStories?.step(s,prev)}
 if(p.at-s.d<.018){
  s.snowMeters+=p.at-s.d;s.d=p.at;s.x=lodgeLane(p.at);s.speed=s.yaw=s.drive=s.rollOver=s.low=s.edge=s.boostFX=0;
  s.stop=true;s.slip=1.28;s.tactic='停稳';s.parking=null;s.lastLodge=p.at;
  s.visit={kind:'door',at:p.at,name:p.name,stage:p.stage,tea:false,bread:false}
 }
 return true
}
function waysidePrompt(s){
 if(s.parking)return ['cancel','取消靠站',s.parking.at-s.d>50?'沿引道进站':'正在减速',Math.ceil(s.parking.at-s.d)];
 const site=nearLodge(s);
 if(site&&roadsideClear(s)){
  const left=Math.ceil(site.at-s.d);
  return ['dock','靠右进站',site.name,left]
 }
 const a=availablePost(s);
 if(!a)return null;
 return ['talk','停下聊聊',a.offers.map(o=>mountainFolk[o.id][0].slice(-2)).join(' · '),Math.ceil(a.at-s.d)]
}
function visitAction(s,key){
 if(key==='talk')return talkToPost(s);
 if(key==='dock')return pullOver(s);
 if(key==='cancel'){leaveLane(s);return true}
 return false
}
function settleAtRoadside(s){
 if(s.visit)return true;
 if(!s.stop)return false;
 const a=availablePost(s);
 return a&&abs(s.d-a.at)<=24&&talkToPost(s,a)
}
function hutMenu(s){
 const v=s.visit;
 return {water:v.tea?'喝过了':'喝热水',food:v.bread?'吃过了':'吃面包',
  waterNote:v.tea?'热乎起来了':s.energy<100?'冲刺能量 +30':'冲刺能量已满',
  foodNote:v.bread?'每站一份':canHeal(s)?'恢复 1 颗心':s.energy<100?'冲刺能量 +40':'体力已满'}
}
function haveSnack(s,food){
 const v=s.visit;
 if(v?.kind!=='hut'||!['tea','bread'].includes(food)||v[food])return;
 v[food]=true;v.confirm=false;
 if(food==='bread'&&restoreHeart(s)){
  v.message='刚出炉的面包，恢复了 1 颗心'
 }else{
  const old=s.energy;
  gain(s,food==='tea'?30:40);
  v.message=(food==='tea'?'喝了杯热水':'吃了块面包')+(old===s.energy?'，歇一会儿吧':'　·　冲刺能量 +'+(s.energy-old))
 }
}

function saveBreak(s){
 const v=s.visit;
 if(v?.kind!=='hut'||s.finished||s.week!=null||s.hearts<=0)return false;
 const replacing=!!savedLodge()&&!v.returning;
 if(replacing&&!v.confirm){
  v.confirm=true;v.message='已有另一趟存档，再点一次替换';return false
 }
 const save=profile(),prev=save.hutStay;
 const ride={...s,old:blank(),visit:{kind:'hut',stage:v.stage,at:v.at,name:v.name,tea:v.tea,bread:v.bread}};
 try{
  save.hutStay=JSON.parse(JSON.stringify({version:1,sport:save.sport,...journey(),ride}));
  if(savedLodge()&&store())return true
 }catch{/* A corrupt snapshot must not destroy an earlier break. */}
 if(prev)save.hutStay=prev;else delete save.hutStay;
 v.message='保存失败，请检查本机空间后重试';v.confirm=false;return false
}
function departLodge(s){
 const v=s.visit;
 if(!v||v.kind==='talk')return false;
 if(v.returning){
  // Consume on departure, not on preview or on coming back to the lobby.
  const save=profile(),previous=save.hutStay;
  delete save.hutStay;
  if(!store()){
   save.hutStay=previous;v.message='无法写入存档，请检查空间后重试';return false
  }
 }
 s.visit=null;s.stop=false;s.speed=6;s.slip=0;s.yaw=-.13;s.old=blank();s.safe=Math.max(s.safe,1.1);
 note(s,'重新出发',s.errand?'继续委托　·　'+s.errand.name:'向左汇入主道',1.5);
 return true
}
function visitChoice(s,key){
 const v=s.visit;
 if(!v)return;
 if(v.kind==='talk'){
  if(key==='accept'||key==='skip'){closePost(s,key==='accept');return 'ride'}
  if(key==='person0'||key==='person1'&&v.choices.length>1)v.pick=Number(key.slice(-1));
 }else if(key==='enter'&&v.kind==='door')v.kind='hut';
 else if(key==='depart'){if(departLodge(s))return 'ride'}
 else if(v.kind==='hut'){
  if(key==='save'){if(saveBreak(s))return 'home'}
  else if(key==='fresh'&&v.returning)return 'fresh';
  else haveSnack(s,key)
 }
 return 'redraw'
}
function roadDirection(p){
 if(!p)return '';
 if(p[0]==='talk')return p[3]<=0?'刚刚路过　·　还可以聊聊':'滑过金信封也能接单　·　直行略过';
 if(p[0]==='cancel')return '自动靠站中　·　向左推杆取消';
 return p[3]>110?'前方驿站　·　休息 / 补给 / 存档':'滑入右侧蓝道　·　直行通过'
}
return {lodgeSite,lodgeLane,lodgePorch,waysidePrompt,lodgeApproach,visitAction,visitChoice,settleAtRoadside,roadDirection,hutMenu}
}

function whiteArcTrailArt({T,Batch,geoMat,sculptHead,oval,joint,profileMesh,contactPatch,animalRig,runningRig,
  col,dim,snowWhite,white,navy,steel,amber,PI,TWO,mix,smooth,sg,abs,clamp,wildlife,
  snowHash,centerAt,heightAt,halfAt,slopeAt,legAt,chalet,crossingDeck,guestCount,guestPose,attr,sightMarks,sightLane,vapourMat,snowMat,swellHeight,journeyStage,jetTime,episodePos,fractureRate,classCount,quietSlope,appearance,
  scene,shader,cam,dust,smallDevice,depthBase,pursuitStart,trailStories,mountainGroup,mountainX,meeting,lodgeSite,lodgeLane,lodgePorch,distanceText,missionRules,routeHint,hutMenu,replyAt,passTarget,passTide,forkFan,fanOf,forkChoice,forkSpan,forkRun,forestKit,trainShift,floeX,iceBeds,airKit,medLimit,aidCase,
  activePass,basinOpening,expedition,rand,rockFace,rollerX,scenerySeam,snowSpur,sunsetMetre,trailLand,trailSeam,treeLine,localFeatures}){
// Each group is owned and disposed by its terrain section. Steering,
// animation, replays and contact all sample the same guest trajectory.
// Accessory patches share the player head's goggle-space coordinates
// in millimetres, continuous skin, normals, lighting and glass shader.
function selfieTrim(patch){
 function lock(x,y,z,r,n=14,m=7){
  patch(59,m,n,(u,t)=>{
   const a=u*TWO,w=r(t);
   return [x(t)+w*Math.sin(a),y(t),z(t)+w*.81*Math.cos(a),u,t]
  })
 }
 // Hair tucked into the helmet, a loose pony and swept temple locks.
 lock(()=>0,t=>71-188*t,t=>-18-19*t,t=>101-29*t**5,10,24);
 // Soft side part swept under the rim and a curl over the shoulder.
 lock(()=>0,t=>79-49*t,t=>-7+4*t,t=>120-t*21,6,24);
 // Close the liner under the rolled helmet rim and behind the temples.
 patch(59,32,3,(u,v)=>{
  const a=u*TWO,r=1-.29*v;
  return [131*r*Math.sin(a),66-22*v-4*Math.sin(a)**2,154*r*Math.cos(a)-8,u,v]
 });
 for(let i=0;i<5;i++){
  const phase=i*1.26;
  lock(t=>64+99*smooth(.04,.63,t)+13*Math.sin(t*11+phase*.28)+10*Math.cos(phase),
   t=>-39-t*(371+24*Math.cos(phase)),
   t=>2+77*smooth(.02,.48,t)+18*smooth(.52,.8,t)+9*Math.cos(10*t+phase)+8*Math.sin(phase),
   t=>(i===0?23:17)*(1-t**3),19,7)
 }
 for(let i=0;i<6;i++){
  const a=i*TWO/6;
  lock(t=>19+30*t+22*Math.sin(a+1.3*t)+t*19*Math.sin(t*6+a),
   t=>-44-t*(345+34*Math.sin(a)),
   t=>-66-110*smooth(0,.53,t)+18*Math.cos(a+1.4*t)+19*Math.sin(t*5),
   t=>(23+8*Math.cos(6*t+a))*(1-t**3),18,8)
 }
 for(const s of [-1,1]){
  lock(t=>s*(62+18*Math.sin(PI*t*.82)),t=>66-199*t,
   t=>83-74*t,t=>26-9*t-17*t**5,13,10);
  for(let i=0;i<4;i++){
   const offset=4*i+(s<0?2:0);
   lock(t=>s*(37+39*Math.sin(2.94*t)+21*t-5*t*t+offset),
    t=>64-(211-i*20+7*s)*t,
    t=>118-44*Math.sin(2.98*t)-offset*.74,
    t=>(i===0?8:i===1?5:2.6)*(1-t*t),18,6)
  }
  // Velvet shell with a recessed pink lining. One ear folds outwards.
  patch(60,20,17,(u,t)=>{
   const a=u*TWO,fold=s>0?smooth(.38,1,t):0;
   const w=Math.sqrt(1-t*t)*(29+19*Math.sin(t*2.86));
   return [s*(51+47*t+34*fold)+w*Math.sin(a),142+207*t-39*fold,
    -20-18*Math.sin(t*3.7)+37*fold+w*.68*Math.cos(a),Math.cos(a),t]
  });
  patch(61,12,8,(u,t)=>{
   const a=u*TWO,r=7*Math.sin(t*PI);
   return [s*102+r*Math.cos(a),-93-17*t,44+r*Math.sin(a)]
  })
 }
}
const selfieSurface=`
 uniform vec3 expression;
 vec3 trimColour(float part,vec2 uv,vec3 n,vec3 e,float diffuse,float rim,float spec){
  if(part==59.){
   float f=uv.x*6.283185;
   float fine=1.-smoothstep(.013,.09,fwidth(uv.x));
   float fibre=.63+.19*sin(26.*f+uv.y*5.)+.18*sin(47.*f-uv.y*8.);
   float sheen=pow(clamp(dot(n,normalize(vec3(-.31,.65,.68))),0.,1.),6.);
   vec3 espresso=vec3(.156,.082,.084)*(.61+.73*diffuse);
   espresso+=vec3(.17,.091,.056)*sheen+vec3(.081,.095,.115)*rim;
   return espresso*(1.+.42*fine*(fibre-.43))+.105*spec;
  }
  if(part==60.){
   float velvet=smoothstep(.625,.74,uv.x)*smoothstep(.14,.23,uv.y)*(1.-smoothstep(.89,.965,uv.y));
   vec3 felt=mix(vec3(1.,.935,.956),vec3(1.,.27,.52),velvet);
   return felt*(.72+.31*diffuse-.12*velvet)+.11*rim+.05*spec;
  }
  return vec3(1.,.81,.76)*(.43+.52*diffuse+.38*rim)+1.2*spec;
 }
 // The same diffuse light falls across the cheek, lower lid and brow.
 vec3 eyes(vec3 skin,vec2 uv){
  float x=abs(uv.x),y=uv.y,side=sign(uv.x);
  float aa=clamp(.5*fwidth(y),.32,3.5);
  float wink=max(expression.y,expression.z*step(0.,uv.x));
  float a=(x-33.)/18.8,b=y-11.5+1.55*a;
  float k=max(0.,1.-a*a),outer=1.-smoothstep(.85,1.08,abs(a));
  float upper=-7.36*pow(k,.74),lower=(5.57-.96*expression.x)*pow(k,.82);
  float crease=1.6-4.3*k;
  lower=mix(lower,crease,wink);upper=mix(upper,crease,wink);
  float lid=(1.-smoothstep(-aa,aa,max(upper-b,b-lower)))*outer*(1.-wink);
  vec3 ink=vec3(.125,.056,.079);
  float shadow=spot(vec2((x-36.)/20.,(b+4.)/10.));
  vec3 c=skin*mix(vec3(1.),vec3(.886,.647,.627),shadow);
  float line=bell((b-lower-.66)/(aa+.87));
  c*=1.-outer*(.22*line+.14*bell((b-lower-4.7)/1.9));
  c+=vec3(.108,.062,.056)*spot(vec2((x-32.)/14.,(b-lower-2.6)/2.4));
  float browT=(x-34.)/24.,brow=y+10.4-3.9*browT*browT+1.7*browT+1.9*expression.x;
  float width=(.98+1.4*bell((browT+.26)/.72))*(1.-smoothstep(.49,1.07,browT));
  float arch=(1.-smoothstep(width-aa,width+aa,abs(brow)))*smoothstep(-1.1,-.59,browT)*(1.-smoothstep(.82,1.06,browT));
  c=mix(c,vec3(.20,.092,.08),.89*arch);
  vec2 eye=vec2(x-31.9,y-10.67);
  float radius=length(eye);
  vec3 white=vec3(.903,.824,.805)*(.69+.31*smoothstep(-6.,3.,b));
  vec3 iris=mix(vec3(.087,.032,.054),vec3(.44,.224,.132),smoothstep(-3.,5.,b));
  iris*=1.-.69*smoothstep(5.0,7.35,radius);
  iris=mix(iris,vec3(.049,.022,.037),1.-smoothstep(3.,4.3,radius));
  vec3 ball=mix(iris,white,smoothstep(7.36-aa,7.36+aa,radius));
  ball+=.97*spot((eye+vec2(2.4*side,2.25))/1.68)+.61*spot((eye-vec2(3.9*side,1.7))/.88);
  c=mix(c,ball,lid);
  c*=1.-.21*outer*bell((b-upper+3.5)/1.14);
  float lash=b-upper+.38+max(a-.84,0.)*14.;
  float stroke=mix(.51,1.27,smoothstep(-.95,.54,a))*(1.-smoothstep(.87,1.26,a));
  c=mix(c,ink,(1.-smoothstep(stroke-aa,stroke+aa,abs(lash)))*smoothstep(-1.03,-.69,a)*(1.-smoothstep(1.1,1.27,a)));
  // A few tapered outer lashes and a soft lower lash line.
  float lashes=0.;
  for(int i=0;i<3;i++){
   float j=float(i);
   float t=(a-.51-.133*j)/.155;
   float browEdge=lash-.68-2.3*t;
   lashes+=smoothstep(-.25,.26,t)*(1.-smoothstep(.61,1.,t))*bell(browEdge/(.48+aa));
  }
  c=mix(c,ink,.63*min(lashes,1.)*(1.-smoothstep(.5,2.,aa)));
  return c;
 }
`;
const selfieHeads=[];
function portraitHead(pivot,raised){
 // Cache the sculpt and shader. Each section disposes its own buffers.
 const i=Number(raised);
 if(!selfieHeads[i]){
  const model=selfieHeads[i]=sculptHead(true,{raised,trim:selfieTrim,surface:selfieSurface});
  const u=model.material.uniforms;
  u.expression={value:new T.Vector3()};
  u.helmetTone.value.set(.994,.848,.912);u.shellOn.value=1;
  u.visorTone.value.set(1.,.238,.43);u.visorOn.value=1
 }
 const model=selfieHeads[i],head=new T.Mesh(model.geometry.clone(),model.material);
 const look=new T.Group();pivot.add(look);look.position.y=1.54;
 head.position.set(0,.102,-.014);head.rotation.y=-PI*.5;
 // Uniforms belong to the shared material. Set them per draw so two
 // guests at different phases can share it without sharing a smile.
 look.userData.expression=new T.Vector3();
 head.onBeforeRender=()=>{
  head.material.uniforms.expression.value.copy(look.userData.expression);head.material.uniformsNeedUpdate=true
 };
 look.add(head);
 return look
}
// Shared shoulder, elbow and wrist rings keep the arm continuous in
// both selfie poses. Bake the soft skin light without the fabric pass.
function portraitArm(b,shoulder,elbow,hand,skin){
 const a=new T.Vector3(...shoulder),e=new T.Vector3(...elbow);
 const first=e.clone().sub(a),next=new T.Vector3(...hand).sub(e);
 const u=first.clone().normalize(),v=next.clone().normalize();
 const side=new T.Vector3().crossVectors(u,v).normalize();
 const normal=new T.Vector3(),n=16;
 let prev=-1;
 function ring(origin,tangent,r){
  const across=new T.Vector3().crossVectors(tangent,side);
  const start=b.pos.length/3;
  for(let j=0;j<n;j++){
   const angle=TWO*j/n;
   normal.copy(side).multiplyScalar(Math.cos(angle)).addScaledVector(across,Math.sin(angle));
   b.pos.push(origin.x+r*normal.x,origin.y+r*normal.y,origin.z+r*normal.z);
   const l=.845+.167*normal.y+.087*normal.x-.076*normal.z;
   b.rgb.push(skin[0]*l,skin[1]*l,skin[2]*l);b.uv.push(0,0);
   const k=(j+1)%n;
   if(prev>=0)b.idx.push(prev+j,prev+k,start+k,prev+j,start+k,start+j)
  }
  prev=start
 }
 for(const [t,r] of [[-.23,.008],[-.19,.041],[-.11,.059],[0,.068],[.13,.065],
  [.31,.055],[.54,.052],[.73,.047],[.84,.044]])ring(a.clone().addScaledVector(first,t),u,r);
 for(const t of [.18,.39,.61,.82]){
  const o=e.clone().addScaledVector(u,-.043*(1-t)**2).addScaledVector(v,.043*t*t);
  ring(o,u.clone().lerp(v,t).normalize(),.045)
 }
 for(const [t,r] of [[.17,.044],[.29,.045],[.47,.041],[.62,.035],[.83,.031]])ring(e.clone().addScaledVector(next,t),v,r)
}
// Adult snowboarder holding a phone on a short extension pole.
function portraitRider(b,f,pivot,rose){
 const ink=col(0x291f33),shell=col(0xffeff5),blush=col(0xffaccc),plum=col(0x89375f);
 const skin=col(0xffbda4),shadow=col(0xcb806d),chrome=col(0xeabca0);
 const ring=(rows,tone,n=16)=>profileMesh(b,1,rows,tone,n);
 const line=(pts,w,c)=>{for(let i=1;i<pts.length;i++)b.tube(pts[i-1],pts[i],w,c,true)};
 const snowPants=f.side>0?col(0xf8c5d5):col(0xf58cb2);
 const band=dim(rose,.71),phoneArm=new Batch(),wave=f.side>0;
 const armOrigin=[.161,1.402,-.012];
 // One leg carries her weight. Continue the trouser panels up past
 // both hips into a single high waistband, with darts and a webbing belt.
 for(const a of [-1,1]){
  const x=a*.244,k=a>0?.186:-.197,z=a>0?-.056:-.181;
  const rows=[[x,.278,0,.104,.124,band],[x,.332,-.002,.104,.117],[x,.36,-.006,.111,.123],
   [x-.005,.401,z*.31,.095,.104],[mix(x,k,.68),.536,z*.81,.085,.099],
   [k,.597,z,.082,.098],[k,.629,z,.084,.101],[k,.649,z+.002,.083,.096],
   [mix(k,a*.109+.039,.49),.791,z*.45,.097,.12],[a*.105+.039,.917,.008,.109,.141],
   [a*.098+.039,.967,.008,.105,.127],[a*.096+.039,1.01,.008,.085,.099]];
  ring(rows,snowPants);
  const welt=rows.map(([u,v,w,h,r])=>[u+a*h*.92,v,w-r*.41]);
  line(welt,.019,shell);line(welt.map(([u,v,w])=>[u-a*.009,v,w-.015]),.009,band);
  line([[x-.067,.369,-.108],[x+.056,.357,-.109]],.009,dim(snowPants,.68));
 }
 ring([[.039,.868,.006,.11,.11],[.039,.917,.008,.205,.142],[.039,.966,.008,.211,.144],
  [.038,1.022,.008,.184,.134],[.033,1.081,.008,.153,.112]],snowPants,20);
 ring([[.035,1.036,.008,.181,.134],[.032,1.066,.008,.168,.123],[.032,1.079,.008,.163,.119,shell]],plum,20);
 b.box(.032,1.041,-.125,.06,.034,.014,chrome);
 b.box(.032,1.049,-.133,.036,.017,.008,ink);
 for(const a of [-1,1])line([[.032+a*.094,1.02,-.108],[.036+a*.173,.948,-.079]],.011,band);
 // Contoured sleeveless racing top. Contrasting panels follow the cut
 // of the fabric rather than floating in front of the torso.
 const top=[[.032,1.064,.008,.16,.118],[.028,1.116,.007,.145,.109],[.023,1.16,.003,.143,.108],
  [.015,1.219,-.008,.155,.114],[.009,1.27,-.015,.172,.13],[.004,1.319,-.024,.182,.144],
  [.002,1.352,-.021,.181,.14],[0,1.39,-.018,.166,.118],[0,1.44,-.01,.157,.098],[0,1.465,-.009,.096,.085]];
 ring(top,rose,24);
 ring([[.03,1.078,.008,.16,.119],[.029,1.097,.007,.154,.116]],blush,20);
 profileMesh(b,1,[[0,1.446,.007,.071,.073],[0,1.49,.009,.053,.056,dim(skin,.89)],
  [0,1.516,.009,.048,.053,dim(skin,.68)],[0,1.565,.01,.052,.055,dim(shadow,.65)]],skin,20,0);
 ring([[0,1.441,-.006,.10,.091],[0,1.464,-.006,.084,.081],[0,1.477,-.006,.082,.08,shell]],plum);
 line(top.map(([x,y,z,u,v])=>[x,y,z-v-.003]),.006,blush);
 b.box(.001,1.405,-.138,.01,.025,.009,chrome);
 for(const a of [-1,1]){
  const panel=top.slice(0,-1).map(([x,y,z,u,v],i)=>{
   const t=.57+.018*i+.087*Math.cos(.87*i);
   return [x+a*u*t,y,z-v*Math.sqrt(1-t*t)-.002]
  });
  line(panel,.021,plum);line(panel.map(([x,y,z])=>[x-a*.012,y,z-.01]),.008,shell);
  const limb=a>0?phoneArm:b;
  const shoulder=a>0?armOrigin:[-.161,1.402,-.012];
  const elbow=a>0?[.369,1.247,-.199]:wave?[-.382,1.295,-.134]:[-.341,1.2,.016];
  const hand=a>0?[.495,1.386,-.464]:wave?[-.273,1.505,-.241]:[-.159,1.058,-.103];
  const arm=t=>hand.map((v,k)=>mix(elbow[k],v,t));
  portraitArm(limb,shoulder,elbow,hand,skin);
  joint(limb,arm(.72),arm(.91),.046,.043,plum,10);
  joint(limb,arm(.77),arm(.81),.047,.044,shell,10);
  joint(limb,arm(.88),arm(1.19),.04,.043,ink,12);
  joint(limb,arm(.98),[hand[0]-a*.038,hand[1]+.019,hand[2]-.042],.02,.016,ink,9);
  if(a<0&&wave){
   const tip=arm(1.14);
   for(let j=0;j<2;j++){
    const x=tip[0]-.033+j*.021;
    joint(b,[x,tip[1]+.004,tip[2]],[x+.005,tip[1]-.005,tip[2]-.049],.014,.011,ink,9)
   }
   for(const sign of [-1,1]){
    const u=[tip[0]+.014*sign+.013,tip[1],tip[2]];
    joint(b,u,[u[0]+sign*.026+.006,u[1]+.085+sign*.004,u[2]-.012],.013,.011,ink,7)
   }
  }
  line([[a*.158,1.374,-.093],[a*.13,1.425,-.082],[a*.12,1.455,-.058]],.015,shell)
 }
 const look=portraitHead(pivot,!wave);
 // Match the phone's normal to the line of sight, including the flash.
 const phone=[.926,1.717,-1.092];
 phoneArm.tube([.451,1.349,-.405],phone,.018,ink,true);
 joint(phoneArm,[.46,1.36,-.421],[.60,1.468,-.622],.018,.014,plum);
 const p=(x,y,z)=>[phone[0]+.75*x-.66*z,phone[1]+y,phone[2]+.66*x+.75*z];
 const screen=(w,h,z,tone)=>phoneArm.q(p(-w,-h,z),p(w,-h,z),p(w,h,z),p(-w,h,z),tone);
 screen(.06,.111,0,plum);screen(.055,.105,-.004,blush);screen(.054,.101,.004,ink);
 for(let j=0;j<2;j++)oval(phoneArm,...p(.032,.08-.033*j,-.008),.013,.013,.013,0,ink);
 // Keep the pole, lens and shutter on the same shoulder transform.
 const reach=new T.Group();pivot.add(reach);reach.position.set(...armOrigin);
 const raised=phoneArm.build(geoMat,reach);raised.position.set(...armOrigin.map(x=>-x));
 const light=new Batch();
 for(let j=0;j<4;j++){
  const a=j*PI/4,x=Math.cos(a)*.102,y=Math.sin(a)*.102;
  light.tube([-x,-y,.004],[x,y,.004],.014,white,true)
 }
 const flash=light.build(geoMat,raised);flash.position.set(...p(-.024,.077,-.015));
 return {flash,reach,look}
}

// Route guests are posed in metres. The shell, cuffs, bib, goggle lens,
// bindings and ski edges share a batch, except the falling skier's hips.
function dressGuest(base,body,pivot,root,f,i){
 const photo=f.role==='selfie',single=f.role==='torpedo',dash=f.role==='dash',board=photo||single;
 const ivory=col(0xe2e0d9),black=col(0x141b27),rubber=col(0x273141),silver=col(0xb9c6c7);
 const coat=photo?col(f.side>0?0xf13483:0xff549c):single?col(0x575081):dash?col(i?0x1984a9:0xca4228):col(0xe09826);
 const trousers=single?col(0x223844):col(0x36405a);
 const trim=col(0xffb046),pants=board||dash?body:new Batch();
 const zip=ivory;
 let flash,reach,look,spray,legs;
 for(const side of [-1,1]){
  const x=side*(board?.244:.196);
  if(!board){
   base.box(x,.037,0,.12,.048,1.67,black);
   base.box(x,.078,0,.116,.018,1.67,coat);
   base.tube([x,.08,-.825],[x,.162,-.997],.126,coat,true)
  }
  const toe=[x,.147,-.103];
  base.box(x,.094,-.025,.183,.068,.374,black);
  base.box(x,.167,-.027,.17,.026,.35,silver);
  profileMesh(pants,1,[[x,.16,-.04,.079,.175],[x,.2,-.04,.086,.176],[x,.239,-.028,.089,.143],[x,.36,.004,.085,.111]],rubber,11);
  for(let b=0;b<2;b++)pants.box(x,.226+b*.046,-.117+b*.023,.172,.021,.036,b?silver:black);
  if(board){
   base.box(x,.141,.15,.175,.198,.032,black);
   base.tube(toe,[x,.27,.14],.029,black,true)
  }
  if(photo)continue;
  const knee=[x+side*.022,.596,-.165],hip=[side*.126,.926,.025];
  joint(pants,[x,.271,0],knee,.115,.105,trousers,11,true);
  joint(pants,knee,hip,.116,.14,trousers,11,true);
  joint(pants,[x,.283,0],[x,.347,-.029],.119,.116,dim(trousers,.76),10);
  joint(pants,[x+side*.101,.724,-.086],[x+side*.048,.84,-.025],.02,.017,dim(trousers,.66),7);
  const shoulder=[side*.189,1.361,-.011],elbow=[side*.357,1.11,.041];
  const hand=single?[side*.307,.903,-.21]:[side*(dash?.453:.568),dash?1.013:1.29,-.196];
  joint(body,shoulder,elbow,.107,.094,coat,11,true);joint(body,elbow,hand,.096,.07,coat,11,true);
  const between=t=>hand.map((v,j)=>mix(elbow[j],v,t));
  joint(body,between(.71),between(.78),.086,.082,trim,10);
  joint(body,between(.93),between(1.03),.081,.078,black,10);
  joint(body,between(.994),between(1.38),.069,.062,rubber,9);
  joint(body,between(1.073),[hand[0]-side*.058,hand[1]+.017,hand[2]-.043],.038,.033,black,7);
  if(!board){
   const tip=[side*.793,.14,.918];
   body.tube(hand,tip,.022,black,true);oval(body,...tip,.064,.015,.063,0,coat)
  }
 }
 if(photo)({flash,reach,look}=portraitRider(body,f,pivot,coat));
 else{
  if(pants!==body)legs=pants.build(geoMat,root);
  profileMesh(body,1,[[0,.817,.025,.213,.149],[0,.875,.041,.248,.188],[0,.921,.045,.245,.192],
   [0,.946,.036,.242,.183],[0,1.012,.031,.235,.197],[0,1.072,.023,.219,.165],[0,1.119,.016,.216,.168],
   [0,1.268,-.018,.237,.181],[0,1.34,-.016,.245,.183],[0,1.39,-.016,.234,.167],[0,1.44,-.02,.153,.143],[0,1.456,-.02,.087,.12]],coat,17);
  profileMesh(body,1,[[0,.845,.04,.24,.179],[0,.874,.04,.252,.19],[0,.882,.04,.251,.193,black]],dim(coat,.7),16);
  profileMesh(body,1,[[0,1.309,.028,.206,.143],[0,1.386,.055,.256,.21],[0,1.444,.071,.212,.19],[0,1.472,.093,.173,.156]],dim(coat,.8),14);
  profileMesh(body,1,[[0,1.383,-.025,.139,.14],[0,1.452,-.045,.162,.158],[0,1.492,-.042,.142,.141]],rubber,14);
  const seam=[[0,.86,-.151],[0,1.01,-.17],[0,1.072,-.147],[0,1.27,-.203],[0,1.45,-.211]];
  for(let j=1;j<seam.length;j++)body.tube(seam[j-1],seam[j],.017,zip,true);
  for(const side of [-1,1]){
   body.tube([side*.137,.923,-.131],[side*.092,1.068,-.141],.014,rubber,true);
   body.tube([side*.106,1.218,-.177],[side*.143,1.351,-.169],.009,zip,true)
  }
  const hat=black;
  profileMesh(body,1,[[0,1.468,-.057,.081,.09],[0,1.508,-.066,.109,.124],[0,1.61,-.065,.135,.149],[0,1.719,-.05,.125,.125],[0,1.762,-.04,.04,.063]],black,16);
  profileMesh(body,1,[[0,1.579,-.025,.152,.165],[0,1.636,-.027,.16,.178],[0,1.679,-.03,.162,.196],
   [0,1.722,-.035,.151,.177],[0,1.772,-.036,.122,.146],[0,1.8,-.038,.086,.104],[0,1.818,-.039,.003,.004]],hat,18);
  profileMesh(body,1,[[0,1.609,-.03,.16,.189],[0,1.655,-.03,.165,.188]],ivory,16);
  for(const side of [-1,1]){
   oval(body,side*.136,1.563,-.027,.033,.084,.066,0,black);
   body.tube([side*.061,1.779,-.15],[side*.101,1.755,-.133],.017,rubber,true)
  }
  // Curved mirror with a reflected dark horizon, sun glint and a nose cutout.
  const lens=(j,t,offset=0)=>{
   const a=j/8-1;
   return [.154*a,1.627+.06*t-.017*a*a+.025*Math.exp(-a*a*21)*(1-t)*.5,-.239+.088*a*a+.018*t*t-offset]
  };
  for(let j=0;j<16;j++)for(let k=0;k<6;k++){
   const u=k/3-1,v=(k+1)/3-1;
   const tone=col([0x101b28,0x134e6d,0x1fa0bf,0x73daf0,0x3077a5,0x141f32][k]);
   body.q(lens(j,u),lens(j+1,u),lens(j+1,v),lens(j,v),dim(tone,.8+.26*Math.cos(j*.43)))
  }
  body.tube(lens(4,.16,.005),lens(7,.18,.005),.009,white,true);
 }
 if(board){
  base.box(0,.042,0,1.5,.052,.297,black);base.box(0,.092,0,1.505,.015,.296,coat);
  for(const k of [-1,1]){
   for(let i=0;i<5;i++){
    const p=(j,s)=>[k*(.747+j*.028),.097+j*j*.0036,s*.148*Math.sqrt(1-(j/5)**2)];
    base.q(p(i,-1),p(i,1),p(i+1,1),p(i+1,-1),i===4?black:coat)
   }
   base.box(k*.57,.104,0,.086,.009,.298,ivory)
  }
 }
 if(!photo){
  const dust=new Batch();
  for(let k=0;k<17;k++){
   const x=Math.sin(k*67)*.51,v=k*.069,t=k%4*.029+.055;
   dust.q([x-.029,.027,v],[x+.032,.038,v],[x+.018,t,v+.072],[x,t+.014,v+.084],k%2?snowWhite:col(0xb9d1e3),-2,-2)
  }
  spray=dust.build(geoMat,root)
 }
 return {flash,reach,look,spray,legs}
}
// Static and crossing hazards share the collision clock. The clear width
// is based on the plough blade, the full trunk and each deer's body.
function trailGuest(group,f){
 const orange=col(0xcf431e),ink=col(0x162432),grey=col(0x617383),gold=col(0xffb93a);
 const {role}=f;
 for(let i=0;i<guestCount(f);i++){
  const root=new T.Group(),b=new Batch();
  group.add(root);root.visible=false;
  const entry={root,i,f,trailGuest:true};
  wildlife.push(entry);
  if(role==='herd'){
   entry.animal=animalRig(root,role,i===1?1:.82);
   entry.animal.root.scale.setScalar(i===1?1:.845);
   contactPatch(root,1.42,.64);continue
  }
  if(role==='log'){
   const bark=col(0x5b4230),wood=col(0xe1ac71);
   profileMesh(b,0,[[-2.82,.29,.042,.22,.233],[-2.25,.26,0,.23,.251],[-1,.26,.04,.237,.278],
    [.32,.254,.018,.226,.228],[1.72,.279,-.04,.196,.193],[2.62,.27,.037,.139,.152]],bark,12,-3);
   for(const [x,r] of [[-2.82,.221],[2.62,.133]]){
    profileMesh(b,0,[[x,.28,.04,r,r],[x+sg(x)*.007,.28,.04,.002,.002]],wood,14);
    for(let j=1;j<=3;j++)for(let k=0;k<13;k++){
     const end=t=>[x+sg(x)*.01,.28+.249*j*r*Math.cos(t*TWO/13),.04+.249*j*r*Math.sin(t*TWO/13)];
     b.tube(end(k),end(k+1),.007,bark)
    }
   }
   profileMesh(b,0,[[-2.79,.46,.021,.018,.123],[-1.92,.474,0,.091,.157],[-1.5,.479,0,.08,.14],[.13,.468,0,.059,.201],[2.59,.393,.017,.022,.074]],snowWhite,10,-2);
   for(const side of [-1,1]){
    const p=[side*1.71,.67,side*.33];
    joint(b,[side*1.47,.31,0],p,.067,.035,bark);
    joint(b,p,[side*2.02,.73,side*.48],.034,.006,bark);
    joint(b,p,[side*1.62,.82,side*.46],.028,.004,bark)
   }
   contactPatch(root,3.47,.61)
  }else if(role==='plough'){
   for(const s of [-1,1]){
    const x=1.37*s;
    b.box(x,.143,0,1.08,.859,4.23,ink);b.box(x,.07,0,1.24,.091,4.32,grey);
    for(let j=0;j<5;j++)b.box(x,.159+.18*j,2.17,1.11,.063,.085,grey);
    for(let j=0;j<19;j++)b.box(x,.973,j*.225-2,1.13,.106,.088,grey);
    for(let i=0;i<6;i++)oval(b,1.842*s,.56,-1.74+i*.697,.123,.348,.358,0,col(0x303c46));
    b.box(s*.916,1.37,1.62,.82,.26,.26,ink);
    b.box(s*.916,1.408,1.76,.67,.18,.048,col(0xfff1b8));
    joint(b,[s*.842,.79,.64],[s*1.46,.48,2.36],.094,.111,grey);
    b.box(s*2.38,.17,2.53,.141,1.19,.58,orange)
   }
   b.box(0,.77,0,2.56,.84,3.44,orange);
   b.box(0,1.42,.4,2.37,1.52,2.17,ink);b.box(0,1.71,.46,2.43,1.09,2.19,col(0x4a7291),-7);
   b.box(0,2.83,.43,2.73,.206,2.49,orange);b.box(0,3.023,.37,2.45,.117,2.31,snowWhite,-2);
   for(let j=-1;j<=1;j++)b.box(1.174*j,1.67,1.576,.103,1.194,.092,ink);
   b.box(0,1.04,-1.321,2.18,.53,1.63,ink);
   b.tube([-.83,1.27,-1.17],[-.83,2.72,-1.17],.166,grey,true);
   b.box(0,.124,2.49,4.83,1.069,.16,col(0x677b8b),-5);
   for(let k=0;k<9;k++)b.box(-2.32+k*.58,.173,2.588,.031,.8,.048,dim(grey,1.31));
   for(const k of [-1,1]){
    b.tube([k*.86,1.739,1.63],[k*.03,2.38,1.63],.037,ink,true);
    b.box(k*1.48,2.22,.92,.304,.62,.227,ink);
    b.tube([k*1.47,2.73,.87],[k*1.18,2.86,.84],.063,grey,true)
   }
   for(let j=0;j<17;j++)b.box(-2.26+j*.283,1.004,2.59,.285,.22,.04,j%2?ink:gold);
   b.box(0,.113,2.66,4.91,.138,.29,col(0xc0cbd6));
   const warn=new Batch();
   b.box(.79,3.07,.51,.323,.17,.31,ink);warn.box(.79,3.23,.51,.221,.26,.221,gold);
   entry.beacon=warn.build(geoMat,root);contactPatch(root,3.11,3.71)
  }else{
   for(const s of [-1,1]){
    b.box(0,.061,s*.37,2.42,.115,.09,steel);
    b.tube([1.19,.106,s*.37],[1.42,.312,s*.341],.087,grey,true);
    for(const k of [-1,1])b.box(k*.81,.125,s*.355,.11,.211,.084,grey);
    b.tube([-1.12,.447,s*.46],[1.17,.447,s*.46],.068,ink,true)
   }
   profileMesh(b,0,[[-1.26,.39,0,.128,.38],[-1.07,.334,0,.157,.504],[.94,.333,0,.16,.52],[1.43,.463,0,.094,.291]],orange,10);
   b.box(0,.431,0,1.71,.25,.78,col(0xb8322f));
   for(const x of [-.62,.62])b.box(x,.424,0,.112,.286,.795,ink);
   b.box(0,.681,0,.493,.016,.138,white);b.box(0,.683,0,.137,.015,.51,white);
   for(const s of [-1,1]){
    b.box(0,.467,s*.398,.37,.075,.019,white);b.box(0,.405,s*.398,.08,.216,.019,white)
   }
   contactPatch(root,2.02,.839)
  }
  b.build(geoMat,root)
 }
}
function moveTrailGuest(entry,s){
 const {f,i,root,animal,beacon}=entry;
 const {d,x,out}=guestPose(f,s,i);
 root.visible=!out&&d>s.d-8&&d<s.d+132;
 if(!root.visible)return;
 root.position.set(x,heightAt(d)+.016,-d);root.rotation.x=Math.atan(slopeAt(d));
 if(animal){
  const gait=s.t*11.6+2.32*i;
  animal.root.rotation.y=f.side>0?PI-.19:.19;
  animal.root.position.y=.105*Math.max(0,Math.sin(gait));
  runningRig(animal,gait,.51)
 }else if(beacon)beacon.visible=Math.cos(s.t*11)>.03;
 else if(f.role==='sled')root.rotation.y=f.side>0?PI-.484:.484
}
function buildGuest(group,f){
 if(crossingDeck.includes(f.role))return trailGuest(group,f);
 const single=f.role==='torpedo',photo=f.role==='selfie',dash=f.role==='dash',duck=f.role==='duck';
 const lemon=col(0xffdf31),orange=col(0xff5925);
 for(let i=0;i<(dash?2:1);i++){
  const root=new T.Group(),pivot=new T.Group(),body=new Batch(),base=new Batch();
  group.add(root);root.add(pivot);root.visible=false;
  const shadow=col(0x6381a1);
  let flash,reach,look,spray,legs;
  if(f.role==='board'){
   oval(base,0,.022,0,1.19,.018,.29,0,shadow);
   base.box(0,.048,0,2.12,.097,.42,navy);base.box(0,.142,0,2.12,.05,.424,orange);
   for(const k of [-1,1]){
    oval(base,k*1.04,.164,0,.22,.083,.218,k*.32,orange);
    base.box(k*.42,.18,0,.26,.24,.34,steel);base.box(k*.42,.39,0,.29,.053,.36,lemon)
   }
   base.build(geoMat,root);wildlife.push({f,i,root,pivot});continue
  }
  if(duck){
   // Striped inflatable with an open centre and a raised duck head.
   const pt=(j,k)=>{
    const a=j*PI/14,b=k*PI/5,r=.82+.39*Math.cos(b);
    return [r*Math.cos(a),.38+.36*Math.sin(b),r*Math.sin(a)]
   };
   for(let j=0;j<28;j++)for(let k=0;k<10;k++)
    body.q(pt(j,k),pt(j+1,k),pt(j+1,k+1),pt(j,k+1),dim(j%7===0?white:lemon,.8+.23*Math.sin(k*PI/5)));
   oval(body,0,.9,-.79,.35,.54,.33,0,lemon);
   oval(body,0,1.32,-.86,.48,.44,.45,0,lemon);
   oval(body,0,1.21,-1.29,.31,.11,.26,0,orange);
   for(const k of [-1,1]){
    oval(body,k*.34,1.4,-1.13,.073,.089,.07,0,navy);
    oval(body,k*.351,1.43,-1.16,.027,.027,.027,0,white)
   }
  }else{
   ({legs,flash,reach,look,spray}=dressGuest(base,body,pivot,root,f,i))
  }
  contactPatch(root,duck?1.52:photo||single?1.32:.76,photo||single?.531:1.48);
  base.build(geoMat,root);body.build(geoMat,pivot);
  wildlife.push({f,i,root,pivot,flash,reach,look,spray,legs})
 }
}
function moveGuest({f,i,root,pivot,flash,reach,look,spray,legs},s){
 const {d,x,p,fall,out}=guestPose(f,s,i),left=d-s.d;
 root.visible=!out&&left> -6&&left<110;
 if(!root.visible)return;
 root.position.set(x,heightAt(d)+.02,-d);
 root.rotation.x=Math.atan(slopeAt(d));
 if(f.role==='board'){root.rotation.y=f.side*(.23+.49*Math.sin(p*.064));return}
 const wobble=Math.sin(s.t*5+i);
 if(f.role==='duck'){
  pivot.rotation.y=f.side*1.22;
  pivot.rotation.z=.12*wobble;pivot.position.y=.065*(1+wobble)
 }else if(f.role==='torpedo'){
  root.rotation.y=1.51+f.side*(.52*smooth(45,9,p)-.42*smooth(64,86,p));
  pivot.scale.y=.87+.022*wobble;
  pivot.rotation.x=-.064;pivot.rotation.z=.052;
  spray.rotation.y=-1.52;spray.scale.z=.83+.17*wobble
 }else if(flash){
  root.rotation.y=3.09;
  pivot.rotation.z=.008*Math.sin(s.t*2.9);pivot.rotation.y=.045*Math.sin(s.t*1.93);
  // Time the photo to this encounter, including when the replay seeks.
  const ready=smooth(3,24,p),relax=smooth(57,74,p);
  reach.rotation.x=-.27*(1-ready)-.19*relax+.014*Math.sin(s.t*2.7);
  reach.rotation.y=.052*Math.sin(s.t*1.8);
  // Follow the lifted phone, then tilt into the shutter. The encounter
  // clock makes the pose identical when seeking or replaying a clip.
  const pose=smooth(17,30,p)*(1-smooth(44,61,p));
  const blink=smooth(11,12.4,p)*(1-smooth(12.6,14.2,p));
  const wink=smooth(27,32,p)*(1-smooth(36,40,p));
  look.userData.expression.set(pose,blink,wink);
  look.rotation.set(-.01+.74*reach.rotation.x-.013*pose,
   -.669+reach.rotation.y+.035*(1-ready),f.side*(.047+.089*pose),'YXZ');
  flash.visible=left>4&&p>=33&&p<35
 }else{
  const dash=f.role==='dash';
  root.rotation.y=f.side*(dash?.47*smooth(48,13,p)-.57*smooth(63,88,p):.24+fall*1.09);
  pivot.rotation.z=(dash?.095:.24)*wobble*(1-fall);
  if(legs){
   legs.rotation.x=fall*1.3;legs.position.y=.086*fall;
   const tilt=fall*(1.3-1.03*smooth(25,42,p));
   pivot.rotation.x=tilt;
   pivot.position.set(0,.086*fall+.87*(Math.cos(legs.rotation.x)-Math.cos(tilt)),.87*(Math.sin(legs.rotation.x)-Math.sin(tilt)))
  }else pivot.rotation.x=-.124;
  spray.visible=dash||fall>0&&fall<1;
  spray.scale.setScalar(dash?.58+.14*wobble:Math.sin(PI*fall)*1.4)
 }
}
// Six recognisable silhouettes beyond the original forest, powder, cliff,
// glade, lake and ridge. Everything is sampled relative to the live banks.
function wayside(b,group,n,k,emit){
 const d=n+10,h=heightAt(d),z=-d,hash=snowHash(n,59);
 const at=(s,v,u=d)=>centerAt(u)+s*(halfAt(u)+v);
 const lamp=col(0xffc078),rust=col(0xb73f27),dark=col(0x263749),wood=col(0x6d4937);
 const side=hash&1?1:-1;
 const post=(x,y,z,H)=>{
  b.box(x,y-.5,z,.16,H+.5,.17,dark);
  b.box(x,y+H,z,.34,.52,.34,lamp);
  b.box(x,y+H+.52,z,.51,.13,.51,dark);
  emit(x,y+H+.19,z,3.1,[1,.49,.18])
 };
 if(k===9){
  // Silver birch: split white bark, forked limbs and a cap on the leeward side.
  for(const s of [-1,1]){
   for(let j=0;j<5;j++){
    const seed=snowHash(n+j,s+58),u=n+j*4+.018*(seed%150),v=1.3+(seed>>>15)%57*.13;
    const H=8.3+(seed>>>9)%80*.092,x=at(s,v,u),y=heightAt(u)+.15*v-.76;
    const pt=(a,w=0,zz=0)=>[x+w+s*a*(.47+.79*Math.sin(j+u)),y+H*a,-u+zz];
    const r=.29+H*.010;
    b.tube(pt(0),pt(1),r,col(0xe1e5e0),true);
    b.tube(pt(0,s*.083),pt(.89,s*.083),r*.8,col(0x8095a9),true);
    for(let i=0;i<9;i++){
     const a=.08*i+.036*Math.cos(13*i+j),t=(i%2?1:-1);
     b.tube(pt(a,t*.11,.084),pt(a+.008,t*.11,.206),r*.57,dark);
     if(i<4)continue;
     const w=(1.9+Math.sin(i*23+u))*t,zz=1.7*Math.cos(i+j*2);
     const fork=pt(a+.089,w*.68,zz*.69),tip=pt(a+.28,w,zz);
     b.tube(pt(a),fork,.154,col(0x798797),true);b.tube(fork,tip,.075,dark,true);
     b.tube(pt(a+.01),pt(a+.101,w*.68,zz*.69),.133,snowWhite,true);
     b.tube(fork,pt(a+.2,w*1.55,zz-.7),.059,col(0xb8c8cd),true)
    }
   }
   if((n/20+s)%3===0)post(at(s,.71),h,z,2.35)
  }
 }else if(k===6){
  const s=n%40?1:-1,X=at(s,9),y=h+1.18;
  chalet(b,emit,X,y,z,8.6+(hash%5),s,5+.65*(hash%3),Array.from({length:16},(_,i)=>(hash>>>i)%4!==0));
  for(const dir of [-1,1])post(at(dir,1),h,z,3.25);
  // The valley cable follows the piste above the highest flight lane.
  const cable=u=>[at(1,3,u),heightAt(u)+17,-u];
  const a=cable(n),c=cable(n+20);
  b.tube(a,c,.123,dark,true);
  if(n%60===0){
   b.box(a[0]+1.86,a[1]-18,-n,.53,18,.65,steel);
   b.box(a[0]+1,a[1],-n,4.5,.49,.6,dark)
  }else if(n%60===20){
   const x=(a[0]+c[0])*.5,Y=(a[1]+c[1])*.5;
   b.tube([x,Y,z],[x,Y-2,z],.148,dark,true);
   b.box(x,Y-4.71,z,3.18,2.77,2.77,rust);b.box(x,Y-3.97,z,3.27,1.46,2.85,col(0x45819b),-7);
   b.box(x,Y-2.08,z,3.4,.26,2.94,snowWhite);
   for(const dir of [-1,1])b.box(x+dir*1.43,Y-4,z+1.43,.19,1.62,.12,dark)
  }
 }else if(k===7){
  // Wind-scoured dunes, survey streamers and slowly rotating turbines.
  const X=at(side,1.07);
  b.box(X,h-.51,z,.103,3.98,.1,steel);
  const p=(i,a)=>[X+.82*i,h+3.43-.22*i+.28*Math.sin(i*1.7+d)-a*(.83-.14*i),z+.27*i];
  for(let i=0;i<5;i++)b.q(p(i,0),p(i+1,0),p(i+1,1),p(i,1),i%2?snowWhite:rust);
  if(n%60!==0)return;
  const x=at(side,21),Y=h+22;
  b.tube([x,h-5,z],[x,Y,z],1.46,snowWhite,true);
  b.box(x-.3,Y-1,z,1.87,2,3.5,white);
  const rotor=new Batch();
  for(let i=0;i<3;i++){
   const a=i*TWO/3,p=(u,v)=>[u*Math.cos(a)-v*Math.sin(a),u*Math.sin(a)+v*Math.cos(a),0];
   rotor.q(p(0,.34),p(2.76,.73),p(11.64,-.226),p(0,-.32),white);
   rotor.q(p(10,-.018),p(11.64,-.226),p(11.64,-.286),p(10,-.31),rust)
  }
  oval(rotor,0,0,0,.96,.96,.76,0,col(0xc8d9e3));
  const root=rotor.build(geoMat,group);root.position.set(x,Y,z+1.85);
  wildlife.push({root,f:{d},rotor:true})
 }else if(k===8){
  // Blue seracs are cut into narrow, fractured strata, with bridges
  // of old ice high above the line. No protrusion into the skiable width.
  for(const dir of [-1,1]){
   const point=(u,i)=>{
    const a=Math.sin(.54*u+dir*3+i*.75),v=Math.cos(.16*u-i);
    const depth=[.12,1.4,1.62,2.04,1.51,4.96][i]+.37*a+.32*v;
    const height=[-.12,2.18,5.74,6.05,13.58,18.7][i]*(1+.128*a+.12*v+.23*Math.sin(.098*u+dir)+.14*Math.sin(.35*u+dir));
    return [at(dir,Math.max(.04,depth),u),heightAt(u)+height,-u]
   };
   for(let j=n;j<n+20;j+=2){
    for(let i=0;i<5;i++){
     const colour=[0x97bdd4,0x377596,0x75b9d9,0x396f95,0x91bcda][i];
     const a=point(j,i),b1=point(j+2,i),c=point(j+2,i+1),e=point(j,i+1);
     const t=.82+.18*Math.sin(4.71*j+i+dir);
     b.q(a,b1,c,a,dim(col(colour),t),-8,-8);b.q(a,c,e,e,dim(col(colour),t+.12),-8,-8)
    }
    if((j%6)===0)b.tube(point(j,4),point(j+2,1),.061,col(0xc2fdff),true)
   }
  }
  if(n%160===0){
   const a=at(-1,3.2),c=at(1,3.2);
   b.box((a+c)/2,h+15.7,z,c-a,4.8,6.2,col(0x7bb3ce),-2);
   b.box((a+c)/2,h+20.32,z,c-a,.73,6.64,snowWhite,-2);
   for(let j=0;j<22;j++){
    const x=mix(a,c,j/22),t=h+15.88;
    b.q([x,t,z+2.8],[x+.79,t,z+2.8],[x+.38,t-.25-2.33*Math.sin(1.48*j+.37*n)**4,z+2.7],[x,t,z+2.8],col(0x97dfed))
   }
  }
 }else if(k===10){
  const s=n%40?1:-1,x=at(s,5);
  b.box(x,h+.16,z,10.1,.51,3.25,wood,-3);b.box(x,h+.67,z,10.2,.163,3.36,snowWhite,-2);
  for(const dir of [-1,1]){
   post(x+dir*4.4,h,z+1.32,2.32);
   b.box(x+dir*4.4,h-3,z-1,.44,4.63,.43,wood,-3)
  }
  if(legAt(d)>=120&&legAt(d)<140){
   const X=at(-s,15);
   for(let i=0;i<6;i++){
    const r=5.12-i*.39;
    b.box(X,h-1+i*2.66,z,r,2.71,r,i%2?rust:snowWhite)
   }
   b.box(X,h+14.9,z,5.2,.36,5.2,dark);b.box(X,h+15.26,z,3.23,2.89,3.23,lamp);
   b.box(X,h+18.12,z,4.6,.54,4.6,rust);b.box(X,h+18.65,z,4.31,.29,4.31,white);
   for(const a of [-1,1])b.box(X+a*1.56,h+15,z+1.63,.18,3.13,.15,dark);
   emit(X,h+16.8,z+1.8,12,[1,.64,.21])
  }else{
   const x=at(s,8.5,d+6),y=heightAt(d+6);
   b.box(x,y-.42,z-5.97,3.22,1.55,5.82,dim(rust,.88));
   b.box(x,y+1.09,z-6,3.44,.21,6,snowWhite);
   for(const dir of [-1,1]){
    b.q([x+dir*1.62,y-.24,z-3.08],[x+dir*1.62,y+1.21,z-3.08],[x,y+1.42,z-.84],[x,y+.13,z-1.31],rust)
   }
   b.box(x,y+1.23,z-6,2.38,1.56,2.01,white);b.box(x,y+1.81,z-6,2.42,.85,2.06,steel,-7);
   b.box(x,y+2.78,z-6,2.81,.22,2.47,navy);b.tube([x,y+2,z-6],[x,y+6.1,z-6],.11,steel,true)
  }
 }else if(k===11){
  // Trestles span both sides of a deep open gorge. The suspension wires
  // track the real turns, so that they never cross through the rider.
  for(const s of [-1,1]){
   const pt=(u,t,v=.45)=>[at(s,v,u),heightAt(u)+t,-u];
   const cable=u=>pt(u,4.3+9.4*Math.pow(Math.cos(PI*u/60),2));
   if(n%60===0){
    const [x,y]=pt(n,0);
    b.box(x,y-11,-n,1.06,25,1.58,rust);b.box(x,y+13.4,-n,1.44,.73,1.75,white);
    b.box(x,y+14.17,-n,.35,.76,.37,lamp);emit(x,y+14.94,-n,5,[1,.31,.065])
   }
   for(let j=n;j<n+20;j+=4){
    b.tube(cable(j),cable(j+4),.233,dark,true);
    b.tube(cable(j),pt(j,.7),.108,steel,true);
    b.tube(pt(j,-.16),pt(j+4,-.16),.66,rust,true);
    b.tube(pt(j,.98),pt(j+4,.98),.137,col(0xffb645),true);
    b.tube(pt(j+2,-4.4),pt(j,-.03),.32,rust,true);b.tube(pt(j+2,-4.4),pt(j+4,-.03),.32,rust,true)
   }
  }
 }
}
// The left edge is an opt-in line. Brass bells hang on bent birch poles,
// with a split, teal streamer. No invisible colliders or extra road mesh.
// These side encounters have no collision bodies. All of their markers
// use the same metre and centreline as the simulation, including in replays.
function fieldArt(group,a){
 if(!a)return null;
 const {id,base,end}=a,gold=col(0xffbc36),glow=col(0xffef92),red=col(0xf64629),ink=col(0x19263b),teal=col(0x007879);
 const world=new T.Group();group.add(world);world.visible=false;
 function marker(p,lane){
  const root=new T.Group(),d=base+p;
  world.add(root);root.position.set(centerAt(d)+lane,heightAt(d),-d);
  return root
 }
 const entrance=marker(58,-4.8),gate=new Batch();
 for(const k of [-1,1]){
  const x=k*2.35;
  gate.tube([x,-.12,0],[x,3.95,0],.11,ink,true);
  gate.box(x,1.5,0,.16,2.6,.17,gold);
  gate.box(x+k*.48,2.18,0,1,1.74,.1,teal);
  for(const j of [-1,1])gate.tube([x+k*.48,3.66,.08],[x+k*.48+j*.37,3.1,.08],.15,gold,true);
  for(const j of [-1,1])gate.tube([x+k*.48,2.54,.08],[x+k*.48+j*.37,3.1,.08],.15,glow,true);
  for(let j=1;j<4;j++){
   const p=-2.65*j;
   gate.tube([k*1.7,heightAt(base+58+p)-heightAt(base+58)+.07,-p],
    [k*.88,heightAt(base+59.5+p)-heightAt(base+58)+.07,-p-1.5],.22,gold,true)
  }
 }
 gate.build(geoMat,entrance);
 const course=new T.Group();world.add(course);
 const road=new Batch(),mobile=new Batch(),wings=[],targets=[];
 const P=(p,l,h=.085)=>[centerAt(base+p)+l,heightAt(base+p)+h,-base-p];
 function stripe(l,r,p,q,c){
  for(let t=p;t<q;t++)road.q(P(t,l),P(t,r),P(t+1,r),P(t+1,l),c)
 }
 for(const [j,[p,lane]] of a.marks.entries()){
  const root=marker(p,lane),prop=new Batch();
  targets.push(root);
  const pad=id===6?15:id===1?9:2;
  for(const m of [-1,1]){
   stripe(lane+m*2.1-.1,lane+m*2.1+.1,p-pad,p+pad,gold);
   if(id===1||id===6){
    stripe(lane-2.15,lane+2.15,p+m*pad,p+m*pad+1,glow);
    for(let k=-pad;k<=pad;k+=3){
     const u=lane+m*2.33;
     road.tube(P(p+k,u,0),P(p+k,u,.7),.12,ink,true);
     road.tube(P(p+k,u,.66),P(p+k,u,1.06),.18,gold,true)
    }
   }
  }
  if(id===1){
   // Camera, tripod and four gold corners of the viewfinder.
   for(const m of [-1,1]){
    prop.box(m*2.8,-.2,0,.14,4.66,.14,ink);
    for(const h of [.46,4.41]){
     prop.box(m*2.21,h,0,1.31,.16,.22,gold);
     prop.box(m*2.79,h===.46?h:h-1,0,.18,1.13,.22,gold)
    }
    prop.tube([-3.63+m*.71,0,0],[-3.63,2,0],.13,ink,true)
   }
   prop.box(-3.63,1.88,0,1.43,.92,.63,ink);
   prop.box(-3.42,2.78,0,.61,.23,.34,steel);
   oval(prop,-3.63,2.31,.42,.44,.44,.27,0,gold);
   oval(prop,-3.63,2.31,.59,.31,.31,.21,0,teal)
  }else if(id===2||id===3){
   for(const m of [-1,1]){
    const x=m*(id===2?2.1:2.42);
    prop.box(x,-.18,0,.16,2.88,.15,ink);
    prop.box(x,1.94,0,.24,.89,.18,gold);
    if(id===2){
     prop.box(x,2.31,0,.74,.96,.74,red);
     prop.box(x,2.55,0,.78,.54,.78,glow);
     prop.box(x,3.28,0,.94,.16,.94,ink)
    }else{
     prop.tube([x*.38,.96,.06],[0,1.68,.06],.25,glow,true);
     for(let k=0;k<5;k++)prop.box(m*(k+.5)*.482,.47+.012*k*k,0,.484,.41,.085,k%2?red:gold)
    }
   }
  }else if(id===5){
   if(!j){
    prop.box(0,-.18,0,.16,2.84,.17,ink);
    for(let k=0;k<10;k++){
     const scarf=(t,h)=>[t*.28-.3,2.4-.08*t+.24*Math.sin(.8*t)+h,.28*Math.cos(.73*t)];
     prop.q(scarf(k,0),scarf(k,.64),scarf(k+1,.64),scarf(k+1,0),k===1||k===8?white:red)
    }
    prop.box(0,1.95,.03,.42,.65,.34,red)
   }else{
    // The bright circle lies alongside the snowman, out of the rider's path.
    const u=-2.55;
    oval(prop,u,.93,0,1.14,1.15,1.1,0,snowWhite);oval(prop,u,2.45,0,.85,.81,.84,0,white);
    for(const m of [-1,1]){
     oval(prop,u+.28*m,2.58,.77,.083,.083,.11,0,ink);
     prop.tube([u+m*.62,1.32,0],[u+m*1.72,2.04,0],.11,ink,true)
    }
    prop.tube([u,2.39,.72],[u-.23,2.2,1.47],.24,gold,true);
    prop.box(u,3.04,0,1.85,.16,1.85,ink);prop.box(u,3.17,0,1.16,.8,1.16,teal);
    for(let i=0;i<3;i++)oval(prop,u,.75+.37*i,1.05,.082,.082,.12,0,ink)
   }
  }else if(id===6){
   const u=-4.5;
   prop.box(u,-.54,0,2.34,8.9,2.34,white,-6);
   for(const h of [1,4,7])prop.box(u,h,0,2.39,1.29,2.39,red);
   prop.box(u,8.29,0,3.59,.47,3.59,ink);
   prop.box(u,8.76,0,2.28,1.97,2.28,gold);
   prop.box(u,10.74,0,3.45,.32,3.45,ink);
   for(const m of [-1,1])prop.box(u+m,8.74,1.17,.14,2,.14,ink);
   mobile.box(u,9.08,1.22,1.86,1.23,.18,glow);
   for(const m of [-1,1])mobile.tube([u,9.6,1.39],[u+m*6.8,11.93,1.29],.35,glow,true)
  }
  prop.build(geoMat,root)
 }
 if(!a.marks.length){
  for(let p=59;p<end;p+=2){
   const l=trailStories.lineX(a,p),r=trailStories.lineX(a,p+2);
   for(const m of [-1,1]){
    const x=l+m*1.95,u=r+m*1.95;
    road.q(P(p,x),P(p,x+.14),P(p+2,u+.14),P(p+2,u),p%10===1?white:gold);
    if(p%14===3){
     road.tube(P(p,x),P(p,x,1.19),.077,ink,true);
     road.tube(P(p,x,.8),P(p,x,1.32),.15,gold,true);
     if(id===4)for(let i=0;i<5;i++){
      const sock=(t,h)=>P(p+t*.55,x+.28*Math.sin(t),1.2+h*(1-.105*t));
      road.q(sock(i,0),sock(i,.56),sock(i+1,.56),sock(i+1,0),i%2?white:red)
     }
    }
   }
  }
  if(id===0){
   for(let j=-2;j<=2;j++){
    const x=1.8*j,y=Math.abs(j)*.41,z=Math.abs(j)*1.26;
    oval(mobile,x,y,z,.23,.21,.68,0,ink);
    mobile.tube([x,y,z-.44],[x,y+.36,z-1.04],.15,white,true);
    for(const sign of [-1,1]){
     const wing=new Batch();
     wing.q([0,0,-.41],[.68*sign,.18,-.41],[1.32*sign,0,.36],[0,0,.36],white);
     wing.q([1.32*sign,0,.36],[.68*sign,.18,-.41],[1.62*sign,.2,.19],[1.76*sign,.02,.58],ink);
     wings.push({wing,sign,x,y,z})
    }
   }
  }else if(id===7){
   mobile.box(0,-.48,0,.85,.99,.85,gold);
   mobile.box(0,-.23,0,.89,.52,.89,glow);
   for(const k of [-1,1])mobile.box(0,k*.52,0,1,.13,1,ink)
  }
 }
 road.build(geoMat,course);
 const actor=new T.Group();course.add(actor);
 mobile.build(geoMat,actor);
 for(const w of wings){
  w.mesh=w.wing.build(geoMat,actor);w.mesh.position.set(w.x,w.y,w.z)
 }
 return {world,entrance,course,actor,targets,wings,a}
}
function moveField({world,entrance,course,actor,targets,wings,a},s){
 const z=s.d-a.base,chosen=s.fieldStage===a.stage&&(s.fieldActive||s.fieldPaid===a.stage);
 world.visible=s.week==null&&s.trailMemory!=null&&!s.errand&&!s.carryingMail&&z> -44&&z<a.end+18;
 if(!world.visible)return;
 entrance.visible=z<65&&(chosen||z<58&&!s.air&&!(s.fieldPaid>=a.stage));
 course.visible=!!chosen;
 for(let j=0;j<targets.length;j++)targets[j].visible=!!chosen&&!(a.id===5&&!j&&s.fieldHits>0);
 if(!chosen)return;
 if(a.id===6){
  const d=a.base+130;actor.visible=!!s.fieldHits;actor.position.set(centerAt(d)-5,heightAt(d),-d)
 }else if(a.id===0||a.id===7){
  const p=z+(a.id===0?15:7),d=a.base+p,t=s.t;
  actor.position.set(centerAt(d)+trailStories.lineX(a,p),heightAt(d)+(a.id===0?4.1:1.89)+.21*Math.sin(t*3),-d);
  for(const {mesh,x,sign} of wings)mesh.rotation.z=sign*.4*Math.sin(6.5*t+x);
  if(a.id===7){actor.rotation.z=.12*Math.sin(3*t);actor.rotation.y=t}
 }
}

function installBells(group,a){
 if(!a)return null;
 const copper=col(0xa45323),brass=col(0xffc550),jade=col(0x037871),mint=col(0x62ffdc);
 return a.gates.map(({x,d,r,action},i)=>{
  const root=new T.Group();root.position.set(x,heightAt(d),-d);root.visible=false;group.add(root);
  const wood=new Batch(),metal=new Batch(),level=i===0?3.45:action===1?2.05:action===2?3.66:3.14;
  for(const k of [-1,1]){
   const u=k*r,foot=[u,0,0],top=[u*.91,level+.16,.05];
   wood.tube([u,-.23,0],top,.094,navy,true);
   wood.tube(foot,[u*.972,.73,.02],.123,jade,true);
   wood.tube([u*.94,level-.55,.03],top,.115,mint,true);
   wood.box(u*.91,level+.16,.05,.25,.17,.25,white);
   // Bright outward pennants read past the rider's shoulders. Their
   // chevrons indicate duck or spring even if the centre is obscured.
   const up=action===1?-1:1,sx=u*.92+k*.43,sy=level-.2;
   wood.box(sx,sy-.58,.03,.94,1.18,.075,action===2?copper:jade);
   wood.box(sx,sy-.54,.09,.93,.12,.075,brass);
   for(const q of [-1,1])wood.tube([sx+q*.32,sy-up*.09,.1],[sx,sy+up*.21,.1],.128,action?white:mint,true);
   if(action===1)wood.box(u*.94,level+.58,.03,.12,1,.12,brass);
   const y=level-.16;
   wood.q([u*.92,y,0],[u*.92,y-.46,0],[u*.82,y-.52,-.94],[u*.72,y-.06,-.71],jade);
   wood.q([u*.92,y-.16,.01],[u*.92,y-.28,.01],[u*.82,y-.34,-.94],[u*.72,y-.22,-.71],mint);
   for(let j=0;j<3;j++){
    const xs=k*(1.1+j*.32),f=d-3.5-j*2.5,lo=heightAt(f)-heightAt(d)+.07;
    wood.tube([xs,lo,d-f],[xs-k*.54,heightAt(f+1.08)-heightAt(d)+.07,d-f-1.08],.093,jade,true)
   }
  }
  for(let j=-6;j<6;j++){
   const rope=k=>[r*.91*k/6,level+.145*(k/6)**2,.04];
   wood.tube(rope(j),rope(j+1),.039,copper,true)
  }
  if(action===2){
   for(let j=0;j<10;j++){
    const tip=n=>{const t=n*PI/5,w=n%2?.25:.6;return [Math.sin(t)*w,Math.cos(t)*w-.51,.13]};
    metal.q([0,-.51,0],tip(j),tip(j+1),[0,-.51,0],j%2?brass:col(0xfff7ac))
   }
  }else for(const k of [-1,0,1]){
   const scale=k?.8:1,x=k*r*.62,y=k?.04:0;
   metal.tube([x,0,0],[x,y-.18,0],.04,copper,true);
   const ring=(n,r,h)=>[x+scale*r*Math.sin(n*PI/6),y-h*scale,scale*r*Math.cos(n*PI/6)];
   for(let j=0;j<12;j++){
    metal.q(ring(j,.08,.12),ring(j+1,.08,.12),ring(j+1,.19,.21),ring(j,.19,.21),brass);
    metal.q(ring(j,.19,.21),ring(j+1,.19,.21),ring(j+1,.29,.49),ring(j,.29,.49),j%3?brass:copper);
    metal.q(ring(j,.29,.49),ring(j+1,.29,.49),ring(j+1,.285,.54),ring(j,.285,.54),col(0xffec92))
   }
   oval(metal,x,y-.56*scale,0,.069*scale,.083*scale,.069*scale,0,copper)
  }
  wood.build(geoMat,root);
  const bell=metal.build(geoMat,root);bell.position.y=level;
  return {root,bell,d,i}
 })
}
function moveBells(a,s){
 for(const {root,bell,d,i} of a){
  const ahead=d-s.d,chosen=s.bellStage===journeyStage(d);
  root.visible=s.trailMemory!=null&&s.week==null&&ahead<96&&ahead> -12&&
   (i===0?!s.errand&&!s.carryingMail&&!(s.air&&ahead>0)&&s.bellPaid<journeyStage(d):chosen&&(s.bellGate>0||s.bellPaid===s.bellStage));
  if(!root.visible)continue;
  const swing=chosen&&ahead<0?Math.max(0,1+ahead/14):0;
  bell.rotation.z=.089*Math.sin(s.t*2.45+i)+swing*.87*Math.sin(-ahead*.86)
 }
}
// One family runs along the bank, never through a player's collision lane.
// Legs, tails and shadows follow the same local metre used by a replay.
function hillside(group,f){
 const base=f.d-legAt(f.d),stage=journeyStage(f.d);
 // Build in the chunk close to the skier, not on the viaduct 300 m
 // later, so lower draw distances and replays see the same arc.
 const sky=new Batch();
 for(let j=0;j<17;j++){
  const x=39*Math.sin(5.137*j),h=6.5+10*Math.sin(j*.91),dz=-22-j*1.76;
  const p=(t,w)=>[x+t*6,h+t*3.6+w,dz+t];
  sky.q(p(0,-.24),p(0,.24),p(1,.012),p(1,-.012),j%3?col(0xfff4bd):col(0x84fff1));
  oval(sky,x,h,dz,.34,.34,.26,0,white)
 }
 const root=sky.build(geoMat,group);root.visible=false;
 wildlife.push({f,root,story:true,sky:true,stage,base});
 foxTracks(group,f)
}
function foxTracks(group,f){
 const base=f.d-legAt(f.d),stage=journeyStage(f.d);
 if(snowHash(stage,793)%5>=3)return;
 const root=new T.Group();root.visible=false;group.add(root);
 const family=[];
 for(let i=0;i<3;i++){
  const fox=animalRig(root,'fox',i===2?1.23:1.06);
  fox.root.scale.setScalar(!i?1.24:i===1?.82:.71);
  const shade=contactPatch(root,!i?.94:.58,.32);
  const bands=new Batch();
  for(const u of [.345,.458])oval(bands,-u,-.09,0,.043,.123,.106,0,snowWhite);
  bands.build(geoMat,fox.plume);
  family.push({fox,shade})
 }
 wildlife.push({story:true,f,root,family,stage,base})
}
function moveFamily(o,s){
 const z=s.d-o.base;
 if(o.sky){
  o.root.visible=s.starVisit===o.stage&&z>35&&z<171;
  if(o.root.visible){
   const t=(z-35)/136;
   o.root.position.set(68-t*138,heightAt(o.base+151)+32-14*t,-o.base-181)
  }
  return
 }
 o.root.visible=s.foxVisit===o.stage&&z>=35&&z<184;
 if(!o.root.visible)return;
 const side=snowHash(o.stage,166)&1?1:-1;
 o.family.forEach(({fox,shade},i)=>{
  fox.root.visible=shade.visible=!i||!!(s.trailMemory&trailStories.marks.FAMILY);
  if(!fox.root.visible)return;
  const stride=s.t*(i?13.4:10.1)-i*2.17;
  const p=Math.min(1,Math.max(0,(z-35-i*4)/142));
  const d=o.base+57+(z-35)*.86-i*2.5;
  const x=centerAt(d)+side*(5.5+i*.83+1.2*Math.sin(6*p+i*.58)+13*(1-smooth(0,.24,p))+16*smooth(.69,1,p));
  const y=heightAt(d);
  fox.root.position.set(x,y+.045+.069*Math.abs(Math.sin(stride)),-d);
  fox.root.rotation.y=PI/2+side*((1-smooth(0,.22,p))*.78-.16*Math.cos(6*p)-smooth(.75,1,p));
  fox.root.rotation.z=Math.atan(slopeAt(d));
  runningRig(fox,stride,.57);
  shade.position.set(x,y+.045,-d);shade.rotation.x=Math.atan(slopeAt(d))
 })
}

function alpineVista(b,group,f,emit){
 const base=f.d-147,id=f.id,parts=[],gold=col(0xffcd54),red=col(0xef542e),blue=col(0x47cbea),pink=col(0xff638a);
 const point=(x,p,h=0)=>[x,heightAt(base+p)+h,-base-p];
 const prop=(model,kind,j=0)=>parts.push({root:model.build(geoMat,group),kind,j});
 const steam=[],radii=[];
 function plume(x,p,y,r){steam.push(...point(x,p,y));radii.push(r)}
 function band(x,p,w,ds,c){
  for(let i=-ds;i<ds;i++)b.q(point(x-w,p+i,.078),point(x+w,p+i,.078),point(x+w,p+i+1,.078),point(x-w,p+i+1,.078),c)
 }
 function hoop(x,p,y,r,c){
  const v=i=>point(x+r*Math.cos(i*PI/20),p,y+r*Math.sin(i*PI/20));
  for(let i=0;i<40;i++){
   b.tube(v(i),v(i+1),.15,c,true);
   if(i%5===0)emit(...v(i),2.2,c)
  }
 }
 // Approach beacons are the same width as the entry test.
 for(const x of [.35,6.85]){
  b.box(...point(x,58),.16,2.47,.16,navy);b.box(...point(x,58,.81),.19,1.57,.19,gold);
  emit(...point(x,58,2.39),3.6,gold)
 }
 for(const x of [-4.8,-4,-3.2])b.tube(point(x,50,.09),point(x-.84,52,.09),.25,appearance.mint,true);
 band(3.6,58,3.25,1,gold);
 if(id===0||id===1){
  const hull=new Batch(),blades=new Batch();
  oval(hull,0,0,0,id?1.12:1.66,1.22,id?4.52:2.35,0,red);
  oval(hull,0,.23,-.18,id?1.1:1.68,.99,1.92,0,navy);
  for(const k of [-1,1]){
   hull.tube([k*.35,-.6,1.72],[k*(id?1.11:1.68),-.21,0],.22,white,true);
   oval(hull,k*(id?.8:1.25),.34,.17,.47,.55,1.27,0,col(0x193951));
   hull.box(k*(id?5.94:1.68),.03,0,.19,.18,.3,k<0?appearance.mint:gold)
  }
  if(id===0){
   hull.tube([0,0,1],[0,1.2,6],.64,red,true);hull.box(0,1,5.9,.24,1.94,1.18,red);
   hull.box(0,1.08,0,.24,.76,.24,steel);
   for(const k of [-1,1]){
    hull.box(k,-1.7,0,.14,.92,.14,navy);hull.box(k,-1.7,0,.16,.14,4,navy);
    hull.tube([k,-1.66,-2],[k,-1.28,-2.58],.15,navy,true);
    hull.box(k*1.62,-.37,.16,.16,.43,1.29,white);
    hull.box(k*1.62,-.79,.16,.16,1.21,.41,white)
   }
   const line=new Batch();
   line.box(0,-5.69,0,.063,4.64,.063,navy);
   for(const k of [-1,1])line.tube([0,-5.69,0],[k*.22,-6.96,0],.065,gold,true);
   hull.box(0,1.33,5.96,2.63,.15,.49,white);
   oval(hull,0,-.36,-1.69,1.1,.76,.87,0,col(0x294564));
   oval(hull,0,-.43,1.24,1.32,.62,.97,0,white);
   hull.box(0,-1.17,0,1,.09,.94,navy);
   for(let m=-1;m<=1;m++)hull.box(m*.23,-1.23,0,.12,.06,.73,gold);
   hull.box(0,2.2,5.9,.29,.29,1.27,white);
   prop(line,'rope');
   for(const p of [184,210])band(-2,p,3.5,1,gold);
   for(const x of [-5.5,1.5])band(x,197,.17,13,gold);
   band(-2,197,.16,3,white);band(-2,197,3,1,white)
  }else{
   hull.box(0,-.12,.2,12,.22,1.65,white);hull.box(0,0,3.79,4.2,.18,.86,red);
   hull.box(0,0,3.83,.23,1.85,.75,red);
   for(const k of [-1,1]){
    hull.box(k*5.4,.02,.22,.52,.12,1.6,red);
    hull.tube([0,-.59,-.59],[k*1.23,-1.69,-.68],.12,steel,true);
    oval(hull,k*1.23,-1.69,-.68,.15,.37,.37,0,navy);
    hull.tube([k*.74,-.87,0],[k*3.5,0,0],.1,white,true)
   }
   hull.box(0,1.14,3.81,.26,.32,.83,white);
   band(0,224,7,1,gold);
   for(let p=65;p<225;p+=8)for(const x of [-6,6])emit(...point(x,p,.26),2.6,gold)
  }
  blades.box(0,0,0,id?4:12,.076,.24,navy);blades.box(0,0,0,.18,id?4:.09,id?.23:12,navy);
  prop(hull,'aircraft');prop(blades,'rotor')
 }else if(id===8||id===9){
  if(id===8){
   hoop(2,126,4.5,3.52,gold);
   for(let k=0;k<54;k++){
    const x=(k%2?1:-1)*(10.9+2.9*Math.sin(k*3.73)+k%4);
    plume(x,95+k*1.44,3.1+1.75*Math.cos(k*.31)+Math.sin(k),5.44+1.64*Math.cos(k*1.3))
   }
  }else{
   for(const k of [-1,1]){
    const x=2+k*1.64,p=125+k*2.2;
    oval(b,...point(x,p,.041),1.38,.093,2.81,0,col(0x527ca2));
    for(let j=-2;j<3;j++)oval(b,...point(x+.55*j,p+3-.14*j*j,.073),.27,.098,.51,0,steel)
   }
   const giant=new Batch();
   oval(giant,0,3,0,2.22,3,1.65,0,snowWhite);oval(giant,0,6,0,1.84,1.8,1.5,0,white);
   oval(giant,0,6,1.2,1.38,1.18,.57,0,steel);
   oval(giant,0,4.7,0,1.94,.31,1.59,0,col(0xb84b36));
   giant.box(1.22,2.84,1.04,.58,1.82,.25,red);
   for(const k of [-1,1]){
    oval(giant,k*1.48,6.5,0,.72,.73,.77,0,snowWhite);
    oval(giant,k*.98,.59,.38,1.04,.59,1.3,0,snowWhite);
    oval(giant,2.44*k,3.24+k,0,.79,2.7,.84,k<0?-.3:-.71,snowWhite);
    oval(giant,.58*k,6.14,1.68,.18,.18,.13,0,gold)
   }
   prop(giant,'yeti')
  }
 }else if(id!==10){
  if(id===2){
   // Carve three galleries through the glacier. Sky breaks between them
   // light the next cart. The entire route left of the pylons stays open.
   const section=(z,k)=>{
    const h=.46*Math.cos(z*.69+k)+.51*Math.sin(z*.18);
    const bank=(x,y)=>point(3.5+(k<0?-1.87:1)*x,z,y);
    return [bank(8.4+h,-.5),bank(7.5+.36*h,4.24+h),bank(5.43+h,7.15+h),
     bank(0,8.73+.71*Math.sin(z*.28)),bank(0,12.4+Math.sin(z*.67)),
     bank(5.72+h,10.47+h),bank(9.36+.56*h,6.36+h),bank(9.64+h,-.5)]
   };
   const colours=[0x20608f,0x3192b1,0x32678e,0x9beaf9,0xc1efff,0x89bfd8,0x337399];
   for(const k of [-1,1])for(const z of sightMarks){
    let row=section(z-21,k);
    for(let i=1;i<=14;i++){
     const v=section(z-21+i*3,k);
     for(let l=1;l<row.length;l++){
      const c=dim(col(colours[l-1]),.82+.14*Math.cos(i+l));
      b.q(row[l-1],v[l-1],v[l],row[l],c,-1,-1)
     }
     if(i===1||i===14){
      const end=i===1?row:v;
      for(let j=0;j<3;j++)b.q(end[j],end[j+1],end[6-j],end[7-j],dim(blue,.62+.16*j),-1,-1)
     }
     row=v
    }
    for(const n of [-15,15])emit(...point(3.5+k*6.51,z+n,3.66),7.7,blue)
   }
  }
  sightMarks.forEach((p,j)=>{
   const x=sightLane(id,j,0),a=new Batch();
   if(id===2){
    for(const k of [-1,1]){
     const side=k<0?-10.3:10.35;
     b.box(...point(side,p,-1),1.1,7.65,1.42,col(0x527d99));
     b.tube(point(side,p,4.2),point(side-2.25*k,p,6.5),.67,blue,true);
     b.tube(point(-2.7,p+k*.63,.095),point(9.6,p+k*.63,.095),.094,steel,true)
    }
    b.box(...point(0,p,6.4),21.5,.88,1.98,steel);
    for(let i=-5;i<=5;i++){
     const top=point(3.5+i,p,6.48);
     b.tube(top,point(3.5+i+.1,p,5.27+Math.sin(17*i+j)*.71),.16+.08*Math.cos(i),snowWhite,true);
     if(i%4===0)emit(...point(3.5+i,p,6.08),4.4,blue)
    }
    for(const side of [-1,1]){
     b.tube(point(3.5+side*6.85,p-14,6.36),point(3.5+side*6.85,p+14,6.36),.34,steel,true);
     a.box(side*.91,.7,.92,.37,.26,.09,gold)
    }
    a.box(0,.32,0,2.44,1.03,1.83,navy);a.box(0,1.12,0,2.55,.24,1.96,amber);
    for(const k of [-1,1])oval(a,k*.78,.29,.89,.28,.28,.12,0,steel)
   }else if(id===3){
    // One continuous moving snow swell. Reuse the same height function as
    // the contact solver and preserve the untouched bypass to the left.
    if(j)return;
    const geo=new T.BufferGeometry(),pos=[],tint=[],uv=[],idx=[];
    const slices=appearance.lowQuality?40:80,columns=17;
    for(let i=0;i<=slices;i++){
     const m=64+i*160/slices;
     for(let n=0;n<columns;n++){
      const off=(n-8)*.75,k=i*columns+n;
      pos.push(off,heightAt(base+m),-base-m);uv.push(-1,-1);
      const lip=abs(off)<1.2+.45*Math.cos(m*1.7),rim=abs(off)>4.3;
      const c=lip||rim?snowWhite:abs(off)<2.7?col(0x75ddec):col(0x479bcc);
      tint.push(...dim(c,.91+.083*Math.sin(n*11+m*3.9)));
      if(i&&n)idx.push(k-columns-1,k-columns,k,k-columns-1,k,k-1)
     }
    }
    attr(geo,'tint',tint,3);attr(geo,'uv',uv,2);geo.setIndex(idx);
    const root=Batch.anchor(new T.Mesh(geo,geoMat),pos);root.frustumCulled=false;group.add(root);
    parts.push({root,kind:'swell',j:pos});
    for(let m=68;m<=224;m+=4){
     const x=sightLane(3,0,m*.007);
     if(m%16===4)for(const k of [-1,1])emit(...point(k*8.1,m,.56),3.5,appearance.mint);
     plume(x,m,.94,.41)
    }
    return
   }else if(id===4||id===5){
    const hue=id===5?gold:[pink,appearance.mint,gold][j];
    for(const k of [-1,1]){
     const h=id===4?4:8,post=j===1&&k<0?-9.6:x+3.26*k;
     b.box(...point(post,p),.76,h,.84,navy);
     for(let i=0;i<6;i++)b.box(...point(post,p,.25+i*.58),.63,.41,.9,hue);
     emit(...point(post,p,3.38),4.25,hue)
    }
    if(id===4){
     band(x,p,3,2,hue);
     for(let i=-2;i<=2;i++)a.box(i,0,0,.42,1+Math.cos(i)*.62,.13,hue);
     prop(a,'equalizer',j)
    }else{
     if(j===1)b.tube(point(-9.6,p,6.3),point(x-3.26,p,6.3),.8,steel,true);
     b.box(...point(x,p,6.3),8.8,1.05,2.13,steel);
     b.box(...point(x,p,7.36),9.2,.41,2.29,snowWhite);
     for(const h of [-1,1]){
      b.tube(point(x,p,9.47),point(x+5*h,p,7.39),.43,snowWhite,true);
      b.tube(point(x,p,9.18),point(x+3*h,p,7.3),.34,amber,true)
     }
     oval(b,...point(x,p,5.3),1,1.29,.94,0,gold);
     oval(b,...point(x,p,4.35),.28,.3,.29,0,steel);
     b.box(...point(x,p,4.43),2.31,.28,2.1,amber);band(x,p,2.46,1,gold)
    }
    return
   }else if(id===6){
    const fur=col(0x986553);
    for(let n=0;n<12;n++)plume(7+Math.sin(n)*1.45,p+Math.cos(n)*1.31,.24,1.14);
    for(const k of [-1,1])oval(b,...point(7+k*.6,p,1.87),.19,.23,.18,0,pink);
    oval(b,...point(7,p-.66,1.68),.16,.076,.046,0,navy);
    oval(b,...point(7,p,.34),2,.57,2,0,blue);
    oval(b,...point(7,p,1.1),.86,.9,.74,0,fur);
    oval(b,...point(7,p,1.86),.62,.58,.59,0,fur);oval(b,...point(7,p,1.8),.49,.42,.68,0,pink);
    for(const k of [-1,1])oval(b,...point(7+k*.2,p-.63,1.9),.071,.082,.071,0,navy);
    oval(a,0,.13,0,.46,.45,.45,0,col(0xff8228));a.box(.13,.56,0,.25,.09,.15,col(0x53c879))
   }else if(id===7){
    band(x,p,3.2,1,red);
    for(const k of [-1,1]){
     oval(b,...point(x+3.47*k,p),.98,.75,1.35,0,steel);
     for(let n=0;n<9;n++)plume(x+k*(3.39+.41*Math.sin(n)),p+Math.cos(n),.7,1.67);
     emit(...point(x+3*k,p,1.39),5.6,red)
    }
    thermalJet(a,red,gold)
   }else{
    const fur=col(0xb88761);
    oval(a,0,1,0,.86,.44,.36,0,fur);
    a.tube([.59,1.04,0],[.89,1.83,0],.32,fur,true);
    oval(a,.97,1.81,0,.38,.23,.22,0,fur);oval(a,1.28,1.79,0,.14,.12,.16,0,navy);
    oval(a,-.79,1.11,0,.26,.12,.12,-.5,snowWhite);
    for(const k of [-1,1]){
     oval(a,1.05,1.87,k*.216,.052,.052,.032,0,navy);
     oval(a,.73,2,k*.17,.21,.09,.068,-.6,fur);
     for(let n=0;n<4;n++)oval(a,n*.21-.48,1.12+.07*(n%2),k*.32,.048,.039,.04,0,white);
     const leg=new Batch();
     for(const l of [-1,1]){
      leg.tube([l*.55,0,k*.17],[l*.62,-.41,k*.19],.14,fur,true);
      leg.tube([l*.62,-.41,k*.19],[l*.54,-.91,k*.19],.085,steel,true)
     }
     prop(leg,k>0?'legsR':'legsL',j);
     a.tube([.88,1.96,k*.09],[.57,2.53,k*.28],.066,amber,true);
     a.tube([.69,2.32,k*.21],[.31,2.45,k*.31],.064,amber,true)
    }
   }
   prop(a,'target',j)
  })
 }
 if(id===6){
  const a=new Batch(),fur=col(0x915440),face=col(0xffb4a0);
  oval(a,0,.04,0,.17,.216,.138,0,fur);
  for(const k of [-1,1]){
   oval(a,.152*k,.258,0,.063,.063,.052,0,face);
   oval(a,k*.131,-.096,.068,.075,.095,.092,0,fur);
   a.tube([k*.125,.156,0],[k*.21,.082,-.15],.077,fur,true)
  }
  oval(a,0,.266,0,.165,.16,.15,0,fur);oval(a,0,.242,.068,.144,.128,.107,0,face);
  for(const k of [-1,1])oval(a,k*.052,.263,.17,.016,.019,.017,0,navy);
  oval(a,0,.202,.179,.027,.011,.009,0,navy);
  oval(a,0,.433,0,.086,.071,.078,0,amber);
  prop(a,'hitchhiker')
 }
 if(radii.length){
  const g=new T.BufferGeometry();
  attr(g,'radius',radii,1);
  group.add(Batch.anchor(new T.Points(g,vapourMat),steam))
 }
 const bells=installBells(group,trailStories?.clearing(journeyStage(f.d)));
 const field=fieldArt(group,trailStories?.outing(journeyStage(f.d)));
 wildlife.push({f,base,parts,bells,field,scenic:true})
}
function thermalJet(a,red,gold){
 for(let k=-3;k<=3;k++)a.box(k*.81,0,0,.075,.4+.32*Math.cos(k),.076,k%2?red:gold)
}
function moveVista({f,parts,base,bells,field,car,root,mid},s){
 if(field)moveField(field,s);
 if(car){
  root.position.x=mid+car*((s.t*4.85+f.d*.47+car*32)%128-64);
  root.rotation.z=.028*Math.sin(s.t*1.33);
  root.scale.setScalar(smooth(64,48,abs(root.position.x-mid)));
  return
 }
 if(bells)moveBells(bells,s);
 const p=s.d-base,id=f.id,t=s.t;
 if(id===2&&p> -98&&p<270)snowMat.uniforms.gallery.value=base-depthBase(s.d);
 const shade=snowMat.uniforms.contactShade.value;
 vapourMat.uniforms.seconds.value=t%1000;vapourMat.uniforms.pixel.value=appearance.pxh;
 for(const {root,kind,j} of parts){
  root.visible=p> -98&&p<270;
  if(!root.visible)continue;
  if(kind==='swell'){
   const attr=root.geometry.attributes.position,v=attr.array;
   for(let i=0;i<v.length;i+=51){
    const z=-j[i+2]-base-root.position.z,track=sightLane(3,0,t+z*.007);
    // The wave only carries a rider who entered on the right. Keep the
    // bypass clear when the left trail or the centre was chosen.
    const x=p>=58&&s.sightStage===journeyStage(base)&&s.sight!==1?5.41+.27*track:track;
    const amplitude=swellHeight(t,z);
    for(let n=i;n<i+51;n+=3){
     const distance=abs(j[n]),crest=smooth(6,.6,distance);
     v[n]=x+j[n];v[n+1]=j[n+1]+amplitude*crest+.032-.065*smooth(5,6,distance)
    }
   }
   attr.needsUpdate=true
  }else if(kind==='hitchhiker'){
   root.visible=!!s.monkey;
   if(root.visible){
    root.position.set(s.x+.24,heightAt(s.d)+s.loft+.89+.028*Math.cos(t*6),-s.d+.25);
    root.rotation.y=.35*Math.sin(t*2);root.rotation.z=-.2-.23*s.edge
   }
  }else if(kind==='aircraft'||kind==='rope'||kind==='rotor'){
   const attached=s.rideLift&&s.sightStage===journeyStage(base)&&!s.releaseAt;
   const rotor=kind==='rotor',release=s.sightStage===journeyStage(base)&&s.releaseAt;
   const away=release||58,divert=!id&&!attached?smooth(away,away+48,p):0;
   if(kind==='rope')root.visible=p<58||!!attached;
   const progress=id===1&&s.sightStage===journeyStage(base)&&s.sightStart?(t-s.sightStart)*166/jetTime(base):0;
   const d=base+(id===1?58+progress:attached?p:Math.max(58,p));
   const x=id===1?-5:attached?s.x:(release?s.releaseX:3.6)+24*divert;
   const y=heightAt(d)+(id===1?5.4:7.92+(attached?s.loft:release?8.2+divert*8:divert*15));
   // The board and its harness rotate with the tangent of the slope.
   // Apply the same transform to the suspension point on the aircraft.
   const tilt=attached?Math.atan(slopeAt(d)):0,offset=attached?s.loft+1.08:0;
   root.position.set(x,y+(rotor&&!id?1.8:0)-offset*(1-Math.cos(tilt)),-d+offset*Math.sin(tilt)+(rotor&&id?-4.44:0));
   if(kind==='aircraft'&&abs(x)<12){
    shade[0]=x+1.15;shade[1]=depthBase(s.d)-d;shade[2]=id?3.8:2.7;shade[3]=.18
   }
   if(kind==='rope')root.rotation.y=attached?-s.yaw:0;
   if(rotor){if(id)root.rotation.z=t*36;else root.rotation.y=t*32}
  }else if(kind==='yeti'){
   root.position.set(-8,heightAt(base+133)+.15*Math.sin(t*2),-base-133);root.rotation.z=.06*Math.sin(t*1.8)
  }else{
   const m=sightMarks[j],x=sightLane(id,j,t+(id===3?m*.007:0));
   root.position.set(x,heightAt(base+m)+(id===6?1.23+.61*Math.sin(t*3+j):id===4?4.28:id===11?.11*abs(Math.sin(t*5+j)):.04),-base-m);
   if(kind==='target'&&(id===11||id===2||id===6)&&m-p> -14&&m-p<41){
    shade[0]=x;shade[1]=depthBase(s.d)-base-m;shade[2]=id===6?.61:id===2?1.73:1.13;shade[3]=.39
   }
   if(id===11){
    const v=Math.cos(t*.86+j*2.4),ang=PI*smooth(.27,-.27,v);
    root.rotation.y=ang;
    if(kind!=='target'){
     root.position.y+=.91;
     root.rotation.order='YXZ';root.rotation.z=(kind==='legsR'?1:-1)*.23*Math.sin(t*5+j)*abs(v)
    }
   }
   if(id===7||id===4)root.scale.y=1+.44*Math.sin(t*(id===4?10.89:6)+j)
  }
 }
}

// A moving prop is local to its section. Only the moving pieces get a mesh.
// Static lights, piles, ramps and rails go into the existing terrain batches.
function buildEpisode(b,group,f,emit){
 const parts=[],h=f.act,base=f.kind==='personal'?f.d:f.kind==='secret'?f.d-106:f.kind==='wake'?f.d-265:f.origin;
 const short=base===252,at=short?56:124;
 const violet=col(0xbc79ff),fire=col(0xff5d32),gold=col(0xffcf43),ice=col(0x5ccaff),wood=col(0x90503c);
 const pt=(x,p,y=0)=>[x,heightAt(base+p)+y,-base-p];
 const prop=(a,k,j=0)=>parts.push({root:a.build(geoMat,group),k,j});
 const sides=[-1,1];
 function track(x,w,start,end,c){
  for(let z=start;z<end;z+=2)b.q(pt(x-w,z,.067),pt(x+w,z,.067),pt(x+w,z+2,.067),pt(x-w,z+2,.067),c)
 }
 function fox(){
  const a=new Batch();
  oval(a,0,.42,0,.47,.26,.23,0,fire);
  oval(a,.38,.69,0,.29,.26,.27,-.19,fire);
  oval(a,.58,.6,0,.23,.14,.15,0,white);
  oval(a,.77,.63,0,.06,.05,.068,0,navy);
  oval(a,-.6,.5,0,.43,.16,.16,-.28,fire);oval(a,-.92,.6,0,.21,.13,.14,-.28,white);
  for(const k of sides){
   oval(a,.52,.72,.185*k,.043,.053,.048,0,navy);
   oval(a,.29,.9,.17*k,.096,.2,.085,.25,wood);
   for(const l of sides)oval(a,k*.25,.2,l*.13,.07,.23,.07,k*.17,wood)
  }
  prop(a,'fox')
 }
 function crystal(a,x,y,z,r,H,c,down=1){
  const v=(k,t)=>[x+r*(t===2?.02:1)*Math.cos(k*PI/3),y+[0,.62,1][t]*H*down,z+r*(t===2?.02:1)*Math.sin(k*PI/3)];
  for(let k=0;k<6;k++)for(let t=0;t<2;t++)a.q(v(k,t),v(k+1,t),v(k+1,t+1),v(k,t+1),dim(c,.65+.33*t+.21*Math.cos(k*2.1)), -1,-1)
 }
 function hoop(x,p,y,r){
  const at=i=>pt(x+r*Math.cos(i*PI/20),p,y+r*Math.sin(i*PI/20));
  for(let i=0;i<40;i++){
   b.tube(at(i),at(i+1),.23,i%10<2?white:gold,true);
   if(i%5===0)emit(...at(i),3.4,gold)
  }
 }
 if(f.kind==='personal'){
  for(const side of sides){
   const spray=new Batch();
   for(let n=0;n<44;n++){
    const x=side*(.34+Math.sin(n*13.5)*2.67),y=1.23+Math.sin(n*8.6)*1.74+n*.081,z=2.1*Math.cos(n*14.63);
    spray.tube([x,y,z],[x+.124*Math.cos(n),y+.18,z+.077],.09,n%3?side<0?appearance.mint:gold:white,true)
   }
   prop(spray,'confetti',side)
  }
 }else if(f.kind==='secret'){
  // Amethyst tube with open skylights, suspended shards and a paw trail.
  for(let n=0;n<25;n++){
   const z=71+n*4;
   for(let i=0;i<8;i++){
    const v=(k,m)=>{
     const a=k*PI/8,r=4.3+.39*Math.sin(k*18+m*4.8);
     return pt(-9+r*Math.cos(a),71+4*m,1.4*r*Math.sin(a)-.38)
    };
    if(n%6!==2||i<3||i>4)b.q(v(i,n),v(i,n+1),v(i+1,n+1),v(i+1,n),dim(i===3||i===4?ice:violet,.39+.14*Math.cos(n*17+i*6)), -1,-1)
   }
   const side=n%2?1:-1;
   crystal(b,...pt(-9+side*3.66,z,-.22),.43,1.22+Math.cos(n*4)*.52,n%3?violet:ice);
   if(n%3===0)emit(...pt(-9+side*3.57,z,1.03),5.4,violet)
  }
  for(let n=0;n<42;n++){
   const x=-8.8+.31*Math.sin(n*1.19),z=43+3.4*n;
   b.box(...pt(x,z,.1),.31,.043,.52,n%3?violet:white)
  }
  hoop(-9,70,3,3.5);fox()
 }else if(f.kind==='wake'){
  if(f.wolf){
   track(7,5.37,266,274,navy);
   for(let n=0;n<15;n++){
    b.box(...pt(-2,262+n,-.03),6.55,.15,.92,dim(wood,n%2?1:.76));
    for(const k of sides)b.box(...pt(-2+k*3.15,262+n,.12),.13,.12,1,gold)
   }
   for(let n=0;n<8;n++)crystal(b,...pt(2+n*1.54,274,-.25),.81,.9+.62*Math.sin(n*4),ice)
  }else{
   const a=new Batch();
   // The leading edge is flush with the slope and the lip points downhill.
   // Snow over two fallen trunks, irregular flanks and a rolled-off crown.
   const bed=(x,n)=>[x,1.55*smooth(20,0,n)-.32*smooth(2.92,4.16,abs(x))+.026,n];
   for(let n=0;n<20;n++){
    for(const x of [-4,-3,-2,-1,0,1,2,3])
     a.q(bed(x,n+1),bed(x+1,n+1),bed(x+1,n),bed(x,n),dim(snowWhite,.94+.035*Math.sin(n*5+x)));
    if(n%3===0)for(const k of sides){
     const q=bed(k*3.42,n);
     oval(a,q[0],q[1]-.052,n,.63,.37,1.9,.1*k,snowWhite)
    }
   }
   for(const k of sides){
    a.tube(bed(k*3.65,0),bed(k*3.86,19),.49,wood,true);
    for(let n=2;n<17;n+=5)a.tube(bed(k*3.69,n),bed(k*4.27,n+1),.17,wood,true);
    for(const n of [4,10,16]){
     const q=bed(k*.93,n+1);
     a.tube(q,bed(0,n),.16,col(0x2e8ea9),true)
    }
   }
   a.q(bed(-4,0),bed(4,0),[4,-.35,0],[-4,-.35,0],col(0xaed5ec));
   prop(a,'drift')
  }
 }else if(h===0||h===2){
  const a=new Batch(),cat=h===2,r=cat?1.8:.73;
  const paint=cat?fire:gold;
  for(const k of sides){
   const x=k*r*.76;
   track(x,cat?.21:.096,9,at-9,col(0xb1cde1));
   if(cat)for(let n=9;n<at-9;n+=.81)b.tube(pt(x-.35,n,.069),pt(x+.35,n+.07,.069),.078,col(0x86a4bd),true);
   a.box(x,.06,0,.51*r,.49*r,2.66*r,navy);
   for(let n=-6;n<=6;n++)a.box(x,.093,r*n*.204,.54*r,.26*r,.083*r,steel);
   a.box(x,.58*r,.55*r,.5*r,.17*r,1.78*r,paint);
   if(!cat){
    a.box(x,.046,-1.34,.18,.081,1.2,navy);a.tube([x,.08,-1.92],[x,.23,-2.16],.184,paint,true)
   }
  }
  a.box(0,.34*r,0,1.31*r,.47*r,2.21*r,paint);
  a.box(0,.69*r,-.2*r,1.08*r,.73*r,1.29*r,col(0x32628a));
  a.box(0,1.39*r,-.21*r,1.24*r,.088*r,1.42*r,paint);
  for(let i=0;i<3;i++)a.box((i-1)*r*.54,.81*r,.462*r,.068*r,.61*r,.074*r,navy);
  for(const k of sides)a.box(k*.46*r,.56*r,1.12*r,.21*r,.15*r,.03,fire);
  if(cat){
   a.box(0,.08,2.55,4.9,.58,.42,steel);
   for(let i=-7;i<=7;i++)a.box(.31*i,.12,2.78,.26,.36,.07,i%2?gold:navy);
   for(const k of sides)oval(a,k*.79,2.81,-.41,.17,.22,.17,0,gold)
  }else{
   oval(a,0,1.07,.16,.37,.44,.32,0,fire);oval(a,0,1.58,.17,.28,.27,.26,0,navy);
   a.box(0,1.59,.41,.51,.087,.05,white);
   const line=new Batch();line.box(0,0,.5,.058,.058,1,gold);line.box(0,0,.94,.85,.075,.08,fire);prop(line,'tow')
  }
  prop(a,'vehicle')
 }else if(h===1){
  const a=new Batch(),lime=col(0x6fdf57);
  oval(a,0,0,0,1.45,1.48,1.04,0,lime);
  oval(a,-.21,-.26,.45,1.14,1.23,.74,0,col(0xffe792));
  oval(a,-.61,1.44,0,1.12,.99,.93,.2,lime);
  oval(a,-1.44,1.21,.02,.91,.54,.9,0,lime);
  for(let i=0;i<6;i++)oval(a,1.21*Math.cos(i*.38),.18+2.01*Math.sin(i*.38),-.31,.33,.48,.27,-i*.23,fire);
  for(const k of sides){
   oval(a,-1,1.87,.68*k,.26,.32,.17,0,white);
   oval(a,-1.09,1.9,.82*k,.12,.19,.074,0,navy);
   oval(a,-1.81,1.58,.49*k,.107,.081,.11,0,navy);
   oval(a,-.99,.1,.89*k,.66,.24,.23,.32,lime);
   oval(a,.05,-1.18,.69*k,.62,.44,.42,.2,lime)
  }
  oval(a,1.45,-.46,0,1.29,.47,.51,.11,lime);prop(a,'dino')
 }else if(h===3||h===6){
  for(let j=0;j<(h===6?classCount:4);j++){
   const a=new Batch(),c=[fire,gold,violet,appearance.mint,col(0x64fa9c)][j];
   for(const k of sides){
    a.box(k*.205,.037,0,.139,.067,1.79,c);
    a.tube([k*.21,.13,0],[k*.14,.95,.04],.22,navy,true);
    const hand=[k*.57,h===6?1.03:1.6+.33*Math.sin(j+2*k),.14];
    a.tube([k*.18,1.31,0],hand,.164,c,true);oval(a,...hand,.11,.11,.13,0,steel);
    if(h===6)a.tube(hand,[k*.72,.07,.76],.036,steel,true);
    else if(k===1)a.box(hand[0],hand[1],.14,.16,.28,.069,navy)
   }
   oval(a,0,1.13,0,.37,.48,.31,0,c);oval(a,0,1.76,0,.277,.306,.272,0,navy);
   oval(a,0,1.96,0,.29,.18,.28,0,c);oval(a,0,1.76,.18,.258,.111,.13,0,appearance.mint);
   // The instructor carries a high, two-sided pennant above the helmets.
   if(h===6&&j===0){
    a.tube([0,1.18,.31],[0,2.88,.39],.034,steel,true);
    for(const dir of sides)a.q([0,2.88,.39],[0,2.67+dir*.21,.39],[.11,2.59,1.31],[0,2.67-dir*.21,.39],fire)
   }
   prop(a,'crowd',j)
  }
 }else if(h===4){
  // Segmented silks catch the light differently on the two sides of a gore.
  for(let j=0;j<3;j++){
   const a=new Batch(),c=[fire,violet,ice][j];
   const skin=(i,k)=>{
    const t=k*.28-1.25,v=i*PI/16,r=4.82*Math.cos(t)*(1+.19*Math.sin(t))*(i%2?.98:1);
    return [r*Math.cos(v),9.51+6.33*Math.sin(t),r*Math.sin(v)]
   };
   for(let n=0;n<10;n++)for(let i=0;i<32;i++)a.q(skin(i,n),skin(i+1,n),skin(i+1,n+1),skin(i,n+1),
    dim(n===3||n===7?white:i%8<4?c:gold,.81+.17*Math.cos(i*.196)+.11*(i%2)), -1,-1);
   for(const k of sides)for(const l of sides)a.tube([k*.69,1,l*.58],[k*1.26,3.68,l*1.26],.052,steel,true);
   a.box(0,0,0,1.49,1.1,1.33,wood);a.box(0,1,0,1.61,.16,1.43,amber);
   oval(a,0,2.77,0,.31,.99,.31,0,gold);prop(a,'balloon',j)
  }
  hoop(short?1:-1.6,at+(short?6:41),short?2.44:8.8,short?3.21:4.43)
 }else if(h===5){
  fox();
  for(let i=0;i<12;i++){
   const r=i*PI/6;
   oval(b,...pt(2.25+1.45*Math.sin(r),at-14+Math.cos(r),.03),.57,.38,.43,0,snowWhite);
  }
  emit(...pt(2.25,at-14,1.3),4.4,gold)
 }else if(h===7){
  // The snow lip joins a gabled mountain hut. Its left shoulder remains open.
  for(let n=0;n<14;n++){
   const x=9.8+n*.53;
   b.box(...pt(x,at-6,-2),.54,6.48-abs(n-7)*.35,13,wood);
   b.box(...pt(x,at-6,4.45-abs(n-7)*.35),.57,.47,14.3,white);
   if(n%3===1){
    b.box(...pt(x,at-12.52,.69),1.16,1.12,.056,gold);
    b.box(...pt(x,at-12.57,.69),.1,1.12,.046,wood);
    emit(...pt(x,at-12.8,1.33),3.5,amber)
   }
  }
  b.box(...pt(15.43,at-7,3),.79,3.12,.81,steel);
  for(const k of sides)b.tube(pt(4+k*4.11,at-16,.17),pt(4+k*4.11,at,2.74),.22,fire,true);
  hoop(4,at+12,4,3.84)
 }else if(h===8){
  // The ice is part of the snow shader. Forked hairline cracks and
  // snow on the safe bank are batched into the same terrain section.
  for(let j=0;j<28;j++){
   const x=-3.8+14.4*(.5+.5*Math.sin(49*j)),z=31+j*3.92;
   const v=i=>pt(x+.94*Math.sin(j*3+i*.91)+i*.19,z+.98*i,.064);
   for(let n=0;n<5;n++)b.tube(v(n),v(n+1),n===0?.061:.034,n%3?white:ice,true);
   b.tube(v(2),pt(x-1.96,z+3.75,.064),.04,white,true);
   if(j%2)oval(b,...pt(-5.51+.32*Math.sin(j),z,-.17),.81,.35,4.4,.02,snowWhite)
  }
  const a=new Batch();
  for(let n=0;n<24;n++){
   const v=i=>[i*.66-5,.024,.56*Math.sin(i*54)];
   a.tube(v(n),v(n+1),.19,navy,true);
   if(n%3===0)a.tube(v(n),[n*.66-4.32,.06,-1.57],.11,white,true)
  }
  prop(a,'crack')
 }else if(h===9){
  for(let j=0;j<3;j++){
   const a=new Batch(),x=j%2?-1.5:4,z=66+48*j;
   for(const k of sides){
    crystal(b,...pt(k*10,z,-.7),3.7,14,ice);
    for(let n=2;n<=6;n++)crystal(b,...pt(x+k*n*1.21,z,10.6),.58,1.25+Math.cos(3*n)*.81,appearance.mint,-1)
   }
   b.box(...pt(0,z,10.07),20,1.95,3.1,ice);
   crystal(a,0,4.57,0,1.23,4.75,appearance.mint,-1);prop(a,'shard',j);
   track(x,1.65,z-2,z+2,fire);
   emit(...pt(x,z,1.12),4.6,amber)
  }
 }else if(h===10){
  const pine=col(0x124f4a);
  for(const z of [87,145]){
   b.tube(pt(9,z,-.47),pt(8.21,z,10),.83,wood,true);
   b.tube(pt(-4.52,z,1.73),pt(9,z,1.89),.42,wood,true);
   for(let n=0;n<18;n++){
    const x=8.71-.75*n;
    oval(b,...pt(x,z,2.18),.96,.53,.81,.06,pine);
    oval(b,...pt(x,z,2.56),.88,.4,.77,.09,white)
   }
   for(const k of sides)b.tube(pt(k*.85,z-1,4.68),pt(0,z-1,3.9),.24,gold,true);
   emit(...pt(0,z-1,4.02),3.3,gold)
  }
 }else if(h===11){
  track(5.35,5.84,at+6,at+14,navy);
  for(let i=0;i<14;i++){
   const x=i*.81-.23;
   crystal(b,...pt(x,at+14,-.11),.58,.7+.27*Math.cos(i*18),ice);
   b.box(...pt(x,at+6,.04),.64,.095,.48,fire)
  }
  hoop(1,at+11,3.9,3.5)
 }
 if(parts.length)wildlife.push({episode:true,f,base,parts})
}
function moveEpisode({f,base,parts},s){
 const p=s.d-base,t=s.t,short=base===252,at=short?56:124;
 for(const {root,k,j} of parts){
  root.visible=p> -145&&p<(f.kind==='wake'?294:at+101);
  if(!root.visible)continue;
  const pos=(x,z,y=0)=>{
   root.position.set(x,heightAt(base+z)+y,-base-z);
   root.rotation.x=Math.atan(slopeAt(base+z))
  };
  if(k==='confetti'){
   const age=t-s.pbFlash;
   root.visible=!!s.pbFlash&&age>=0&&age<1.55&&!quietSlope(s.d);
   if(root.visible){
    const spread=1-Math.exp(-age*6),rise=4.8*age-3.8*age*age;
    root.position.set(f.x+j*(4.15+1.7*age),heightAt(s.d)+rise,-s.d-6+age*4);
    root.rotation.y=j*age*2.5;root.scale.setScalar(spread*smooth(1.55,1.1,age))
   }
  }else if(k==='drift'){
   root.visible=s.debris===journeyStage(base)||s.hunt==='slide'&&p>191;
   pos(3,273);root.scale.y=smooth(191,247,p)
  }else if(k==='crack'){
   const z=s.fracture?clamp(8+(t-s.fracture)*fractureRate(journeyStage(base)),8,137):8;
   root.visible=p>=24&&p<145;pos(0,z,.129)
  }else if(k==='fox'){
   const guide=f.kind==='secret',passed=s.foxSaved&&p>at-14;
   root.visible=guide?!!s.foxSaved&&p<175:p<at+35;
   const z=guide?clamp(p+10,60,179):passed?Math.max(at-14,p+1):at-14;
   pos(guide?-8.7+.76*Math.cos(z*.13):2.25+(passed?7*smooth(at-14,at+18,p):0),z,.22*abs(Math.sin(8*t)));
   root.rotation.y=guide?1.55:passed?.44:-1.16;root.rotation.z=.1*Math.sin(t*9)
  }else if(k==='balloon'){
   pos([11,-18,24][j]+1.7*Math.sin(t*.43+j),at+8+j*29,[8,14,21][j]+.8*Math.sin(t*1.12+j));
   root.rotation.set(0,t*.15,.036*Math.sin(t+j))
  }else{
   const [x,z,y,out]=episodePos(f,s,j);
   if(out||f.act===6&&x<centerAt(base+z)-halfAt(base+z)-1){root.visible=false;continue}
   if(k==='tow'){
    root.visible=p<at-15;
    pos(x,z-1,.52);
    if(s.towing){
     const v=root.position,dx=s.x-v.x,dz=z-p-1,dy=heightAt(s.d)+1.21-v.y;
     root.scale.z=Math.hypot(dx,dy,dz);root.rotation.set(-Math.atan2(dy,dz),Math.atan2(dx,dz),0)
    }else root.scale.z=6.6
   }else{
    pos(x,z,y);
    if(k==='dino'){
     root.position.y+=1.52;root.rotation.z=.16*Math.sin(t*5)+smooth(14,59,p)*TWO;
     root.rotation.y=.4;root.scale.y=1-.09*abs(Math.cos(t*4))
    }else if(k==='crowd'){
     root.rotation.y=f.act===3?(j<2?-.36:.36):1.14;
     if(f.act===6)root.scale.setScalar(smooth(-14.65,-12.3,x))
     root.rotation.z=.12*Math.sin(t*4+j)
    }else if(k==='vehicle'){
     // Finish the departure off the line before the follow camera catches
     // the rear of the groomer. Towing has already ended at this point.
     const depart=smooth(at,at+27,p);
     root.position.x+=depart*(halfAt(base+z)+4-x);
     root.rotation.y=-.46*smooth(at-25,at,p)-.38*depart;
     root.visible=p<at+33
    }
    else if(k==='shard')root.rotation.z=.055*Math.sin(11*t+j)
   }
  }
 }
}

// Huts, the people outside them and their parcels are deliberately in
// separate local frames. They can wave, change a flag, or vanish on delivery
// without invalidating the terrain the player is standing on.
// At talking distance use the rider face rig. Keep only two head meshes
// and one uniform set per host, detached from streamed chunks after a draw.
const guestPortraits=[],hosts=new Map();
function meetHost(id,side){
 const key=id*2+Number(side===1);
 if(!hosts.has(key)){
  const host=new T.Group(),wave=resident(host,id,side,true);
  wave.rotation.z=-side*.24;hosts.set(key,host)
 }
 return hosts.get(key)
}
function resident(group,id,side,close=false){
 const body=new Batch(),hand=new Batch(),coat=col([0xdb5039,0x398ad9,0xe09122,0x318c6e,0xe62e40,0x663ba4][id]);
 const boot=col(0x142435),face=col(0xb57253),lens=col(0x2fcede);
 for(const j of [-1,1]){
  const foot=[.21*j,.13,.02];
  body.box(foot[0],0,.055,.21,.18,.43,boot);
  joint(body,foot,[.14*j,.96,0],.134,.16,steel,8,true)
 }
 profileMesh(body,1,[[0,.78,0,.28,.19],[0,.96,0,.31,.21],[0,1.21,0,.26,.2],
  [0,1.47,0,.352,.221],[0,1.59,0,.22,.178]],coat);
 body.box(0,.88,.205,.56,.057,.022,snowWhite);
 body.box(0,.91,.208,.022,.59,.018,navy);
 body.box(-side*.17,1.28,.212,.18,.099,.025,amber);
 oval(body,0,1.57,0,.284,.136,.244,0,boot);
 if(close){
  const shape=Number([1,3,5].includes(id));
  const base=guestPortraits[shape]??=sculptHead(!!shape);
  const head=new T.Mesh(base.geometry,base.material.clone());
  const u=head.material.uniforms;
  u.helmetTone.value.set(...coat);u.shellOn.value=1;
  u.visorTone.value.set(.11,.75,.91);u.visorOn.value=1;
  head.position.set(0,1.849,.042);head.scale.setScalar(1.46);head.rotation.y=PI*.5;
  group.add(head);
  // Reflective vest piping, radio cord, ID badge and boot fasteners.
  const trim=dim(coat,.56);
  for(const k of [-1,1]){
   body.tube([.245*k,1.494,.146],[.053*k,1.44,.225],.018,snowWhite,true);
   body.tube([.244*k,1.11,.144],[.131*k,.958,.208],.028,trim,true);
   body.box(.211*k,.058,.271,.202,.035,.015,steel);
   body.box(.207*k,.192,.147,.17,.037,.045,boot);
   body.box(.207*k,.206,.175,.078,.017,.024,snowWhite)
  }
  body.box(-side*.17,1.307,.229,.12,.015,.012,navy);
  body.box(-side*.20,1.333,.229,.058,.013,.012,navy);
  body.box(side*.176,1.254,.197,.093,.132,.045,navy);
  body.box(side*.176,1.326,.225,.063,.039,.017,lens);
  body.tube([side*.196,1.367,.209],[side*.231,1.515,.147],.022,navy,true);
  body.box(0,1.447,.224,.039,.055,.029,snowWhite)
 }else{
  oval(body,0,1.806,0,.218,.256,.22,0,face);
  oval(body,0,1.938,-.015,.252,.215,.235,0,coat);
  oval(body,0,2.121,-.016,.085,.086,.085,0,snowWhite);
  oval(body,0,1.827,.141,.257,.119,.126,0,boot);
  oval(body,0,1.83,.154,.225,.081,.126,0,lens);
  body.box(-.068,1.863,.274,.133,.014,.016,white);
 }
 for(const k of [-1,1]){
  const arm=k===side?body:hand,a=k===side?[k*.29,1.423,0]:[0,0,0];
  const to=(x,y,z)=>[a[0]+k*x,a[1]+y,a[2]+z];
  const mid=to(.179,k===side?-.33:.19,.023),end=to(.22,k===side?-.54:.46,.18);
  joint(arm,a,mid,.136,.116,coat,8,true);joint(arm,mid,end,.106,.085,coat);
  oval(arm,...end,.107,.13,.105,.07,boot);
  if(close){
   oval(arm,end[0]-k*.078,end[1]-.012,end[2]+.067,.052,.077,.05,.29*k,boot);
   joint(arm,end,end.map((v,i)=>v*.68+mid[i]*.32),.089,.103,boot,10)
  }
 }
 body.build(geoMat,group);const wave=hand.build(geoMat,group);wave.position.set(-side*.292,1.423,0);return wave
}
function trailPost(section,d,a,offer){
 const group=mountainGroup(section,d),root=new T.Group(),side=offer?.side||1;
 group.add(root);root.position.set(0,heightAt(d),-d);root.visible=false;
 const gold=col(0xffbf29),ivory=col(0xffefb5),wood=col(0x644638),mint=col(0x5affc8);
 const hut=new Batch(),local=new T.Group(),marker=new Batch(),parcel=new Batch();
 const x=centerAt(d)+side*5.1,c=side*3.96;
 root.add(local);local.position.set(side*2.86,0,.13);local.rotation.y=-side*.45;
 const wave=resident(local,offer?.id??0,side);
 // A postbox, a wind vane and an instrument tripod read differently at
 // speed. Only the small golden letter is common to every meeting.
 const post=new Batch();
 if(!offer||offer.id===0){
  post.box(0,-.2,0,.21,1.37,.24,wood);
  post.box(0,.81,0,.82,.77,.56,col(0xbf3126),-3);
  post.box(0,1.53,0,.95,.13,.69,snowWhite);
  post.box(0,1.28,.296,.51,.078,.055,navy);
  post.box(0,1.03,.296,.26,.13,.055,ivory)
 }
 const letter=post.build(geoMat,root);
 if(letter)letter.position.set(side*3.72,0,.55);
 const calf=!offer&&animalRig(root,'herd',1.1);
 if(calf)calf.root.scale.setScalar(.77);
 let wind;
 if(offer){
  if(offer.id===1||offer.id===5){
   const h=c+side*1.26;
   for(const s of [-1,1]){
    hut.tube([h+s*1.53,-.3,-1.2],[h,3.85,-1.2],.132,steel,true);
    hut.tube([h,2.95,-1.2],[h+s*1.21,1.03,-1.2],.075,white,true)
   }
   hut.box(h,-.31,-1.2,.18,6.8,.18,steel);
   for(let i=0;i<6;i++)hut.box(h,3.4+i*.46,-1.2,.205,.225,.206,i%2?white:col(0xf26736));
   hut.box(h,6.5,-1.2,.23,.25,.22,gold);
   const cone=new Batch();
   for(let j=0;j<5;j++){
    const v=j=>[side*j*.63,-j*.082,.04*j*j];
    joint(cone,v(j),v(j+1),.54-j*.066,.474-j*.066,j%2?white:col(0xff5328),12,true)
   }
   wind=cone.build(geoMat,root);wind.position.set(h,5.77,-1.2);
   for(let j=0;j<3;j++){
    const x=h+side*(2.1+j*.82);
    hut.box(x,-.2,-1,.11,2.14,.11,steel);
    for(let row=0;row<4;row++){
     const panel=(l,r)=>[x+l,1.38+.27*r,-.61-.28*r];
     hut.q(panel(-.388,row),panel(.388,row),panel(.388,row+.92),panel(-.388,row+.92),col(0x235791))
    }
   }
  }else if(a.lap<2||a.h%3===0){
   const h=c+side*2.31;
   hut.box(h,-1.5,-1.6,4.2,4.41,3.4,wood,-3);
   hut.box(h+1.3,2.97,-1.69,.56,1.63,.56,steel);
   hut.box(h+1.3,4.56,-1.69,.72,.13,.72,snowWhite);
   for(let j=0;j<6;j++){
    const x=h-1.77+j*.707,y=2.51+.063*(j-2.5)**2;
    hut.box(x,y,.31,.059,.44,.054,wood);
    hut.box(x,y-.08,.31,.124,.158,.12,j%2?gold:ivory)
   }
   for(let j=0;j<3;j++){
    hut.box(h+1.25*(j-1),1.36,.13,1.1,1.03,.12,navy);
    hut.box(h+1.25*(j-1),1.46,.2,.95,.85,.04,ivory);
    hut.box(h+1.25*(j-1),1.44,.24,.063,.91,.06,wood)
   }
   for(const k of [-1,1]){
    hut.q([h,4.02,.65],[h+k*2.65,2.81,.65],[h+k*2.65,2.81,-3.8],[h,4.02,-3.8],white,-2,-2);
    hut.tube([h,3.99,.65],[h+k*2.65,2.75,.65],.2,wood,true);
    hut.box(h+k*2,0,.28,.19,2.95,.22,wood)
   }
   hut.q([h-2.21,2.86,.12],[h+2.21,2.86,.12],[h,3.98,.12],[h,3.98,.12],wood,-3,-3)
  }else{
   hut.box(c,0,-.6,.14,4.43,.14,steel);
   hut.q([c,4.29,-.6],[c+side*2.34,3.91,-.51],[c+side*1.61,3.6,-.52],[c,3.03,-.6],gold)
  }
  hut.box(side*2.85,2.52,0,.13,.63,.12,gold);
  hut.box(side*2.85,2.26,0,.14,.14,.14,gold)
 }
 hut.build(geoMat,root);
 const tone=offer?gold:mint;
 for(const k of [-1,1]){
  const u=k*(offer?2.52:3.04);
  marker.box(u,0,0,.12,1.19,.12,navy);marker.box(u,.72,0,.18,.52,.18,tone);
  marker.tube([k*.02,2.56,0],[k*.75,3.24,0],.193,tone,true);
  marker.tube([k*.02,3.09,0],[k*.75,3.77,0],.131,ivory,true)
 }
 const flag=marker.build(geoMat,root);
 if(offer){
  parcel.box(0,-.42,0,1.3,.86,.15,ivory);
  for(const k of [-1,1])parcel.tube([0,-.114,.098],[.615*k,.39,.098],.087,wood);
  parcel.box(0,-.22,.104,.24,.24,.087,col(0xf04324))
 }else{
  parcel.box(0,0,0,1.65,.85,1.07,wood,-3);parcel.box(0,.64,0,1.79,.5,1.21,gold);
  for(const k of [-1,1])parcel.box(k*.59,0,0,.114,1.15,1.23,navy);
  parcel.box(0,.42,.622,.28,.34,.066,ivory)
 }
 const gift=parcel.build(geoMat,root);
 root.position.x=x;
 wildlife.push({f:{d},root,post:true,a,offer,local,flag,gift,wave,letter,calf,wind})
}
// A little piece of polished blue glass hangs over the existing supply
// line. Its trigger is shared with the clean landing at the canyon exit.
function iceLens(group,d){
 const b=new Batch();
 const ring=(i,r,y=0)=>[Math.cos(i*PI/10)*r,Math.sin(i*PI/10)*r,y];
 for(let i=0;i<20;i++){
  b.q(ring(i,.82),ring(i+1,.82),ring(i+1,.69),ring(i,.69),i%2?col(0xffc161):white);
  b.q(ring(i,.69),ring(i+1,.69),[0,0,.19],[0,0,.19],i<6?col(0x9ffaff):i%4?col(0x1593db):col(0x0d73be))
 }
 b.tube([-.44,.09,.2],[-.1,.51,.2],.084,white,true);
 const root=b.build(geoMat,group);root.visible=false;
 wildlife.push({story:true,lens:true,f:{d},root})
}
// Blue service signs face uphill. Nothing here is a collision object.
// The parking stripe follows the same centreline as the physics assist.
function buildLodge(section,site,from,to){
 const {at}=site;
 if(at<from||at-176>=to)return;
 const b=new Batch(),blue=col(0x095596),cyan=col(0x20eef4),gold=col(0xffc458);
 // Wayfinding stays blue. Window lights, porch trim and the roofline
 // belong to this particular stop even when rebuilt on a resumed run.
 const variant=site.stage<72?0:snowHash(site.stage,7819);
 const wood=col([0x64392c,0x753830,0x334953,0x885734][variant%4]),pine=col(0x132538);
 function sign(d,x,lift,r,exit){
  const y=heightAt(d)+lift,z=-d;
  b.box(x,y-4,z,.15,4.2,.15,pine);
  b.box(x,y,z,3.6*r,1.85*r,.19,white);
  b.box(x,y+.085*r,z+.104,3.44*r,1.68*r,.045,blue);
  const point=(u,h)=>[x+u*r,y+h*r,z+.15];
  const stroke=(u,v,i,j,w=.1)=>b.tube(point(u,v),point(i,j),w*r,white);
  // A steaming cup and the turn arrow read even without the HUD.
  b.q(point(-1.34,1.03),point(-.27,1.03),point(-.41,.51),point(-1.19,.51),white);
  stroke(-1.43,.35,-.19,.35,.09);
  stroke(-.32,.96,-.07,.92);stroke(-.07,.92,-.11,.72);stroke(-.11,.72,-.42,.66);
  for(const u of [-1,-.66]){stroke(u,1.15,u+.075,1.34,.067);stroke(u+.075,1.34,u,1.53,.065)}
  const tip=exit?1.35:.96;
  stroke(.41,.49,tip,1.34,.15);stroke(tip-.67,1.31,tip+.075,1.31,.15);
  stroke(tip,1.38,tip,.64,.15);
  b.box(x,y+1.85*r,z,3.7*r,.105,.31,snowWhite)
 }
 for(const off of [176,86,32]){
  const d=at-off;
  if(d>=from&&d<to)sign(d,lodgeLane(d)+2.36,1.15,off===176?1.1:.83,true)
 }
 for(let j=0;j<=108;j+=3){
  const d=at-j;
  if(d<from||d>=to)continue;
  const x=lodgeLane(d),z=-d,y=heightAt(d);
  const stripe=(a,h=.062)=>[lodgeLane(a)-1.94,heightAt(a)+h,-a];
  const p=stripe(d),q=stripe(d+2.97);
  if(j>0)b.q(p,q,[q[0]+.29,q[1],q[2]],[p[0]+.29,p[1],p[2]],blue);
  if(j>0&&j%12===0){
   b.box(x+2.13,y-.23,z,.15,1.18,.15,blue);
   b.box(x+2.13,y+.87,z,.195,.41,.195,cyan);
   b.box(x+2.13,y+1.27,z,.24,.07,.22,snowWhite)
  }
  if(j%12===6){
   for(const k of [-1,1])b.tube([x+k*1.16,y+.1,z+.57],[x,heightAt(d+1.1)+.1,z-1.1],.28,cyan,true)
  }
 }
 if(at>=from&&at<to){
  const x=lodgePorch(at),y=heightAt(at),z=-at;
  const lamps=Array.from({length:16},(_,i)=>i%3===0||!(variant&(1<<(i+5))));
  chalet(b,()=>{},x+4.15,y-.21,z-9,9.25,1,4.91+(variant>>>2)%4*.51,lamps);
  for(let j=0;j<4;j++)b.box(x+.76,y-.33+j*.118,z-4.94+j*.39,3,.45,.52,wood,-3);
  for(const k of [-1,1]){
   b.box(x+.76+k*1.55,y-.4,z-3.76,.19,2.94,.19,wood);
   b.box(x+.76+k*1.55,y+1.6,z-3.6,.29,.45,.28,gold);
   b.box(x+.76+k*1.55,y+2,z-3.6,.38,.095,.35,pine)
  }
  b.box(x+.76,y+2.51,z-4,4.04,.32,2.43,wood,-3);
  b.box(x+.76,y+2.83,z-4,4.13,.18,2.52,snowWhite);
  for(let i=0;i<3;i++){
   const u=x+3.65+.37*i;
   b.tube([u,y,z-3.1],[u+.26,y+2.24-i*.12,z-3.5],.22,[cyan,gold,col(0xc63029)][i],true)
  }
  for(let i=0;i<16;i++){
   b.box(x+2.5+i*.52,y+2.83-.44*Math.sin(i*PI/15),z-5.12,.123,.2,.12,i%3===0?cyan:gold)
  }
 }
 if(b.pos.length){
  const root=b.build(geoMat,mountainGroup(section,at));
  wildlife.push({f:{d:from},root,lodge:true})
 }
}
function buildMeetings(section,from,to){
 for(let i=journeyStage(Math.max(0,from));i<=journeyStage(to+176);i++){
  const site=lodgeSite(i);
  if(site)buildLodge(section,site,from,to)
 }
 for(let i=journeyStage(Math.max(0,from));i<=journeyStage(to);i++){
  const d=trailStories.lookout(i);
  if(d!=null&&d>=from&&d<to)hillside(mountainGroup(section,d),{d})
 }
 for(let lap=Math.max(0,Math.floor(journeyStage(from)/6));lap<=Math.floor(journeyStage(to)/6);lap++){
  const a=meeting(lap);
  if(a.at>=from&&a.at<to)for(const o of a.offers)trailPost(section,a.at,a,o);
  const lip=a.fork+forkRun+2;
  if(lip>=from&&lip<to)iceLens(mountainGroup(section,lip),lip);
  const d=a.fork+166;
  if(d>=from&&d<to)trailPost(section,d,a,null);
  const n=replyAt(lap);
  if(n>=from&&n<to)thankYou(section,n,a)
 }
}
// Wildlife, the postman's lanterns and the observatory's meteor shower
// appear out on the snow. No checkpoint, dialogue or pickup.
function thankYou(section,n,a){
 const group=mountainGroup(section,n),root=new T.Group();group.add(root);root.visible=false;
 root.position.set(centerAt(n),heightAt(n),-n);
 const b=new Batch(),glow=col(0xffd784),fire=col(0xf26a2c);
 for(let j=0;j<17;j++){
  const x=(j%2?1:-1)*(5+Math.sin(j*1.47)*4+j*.68),y=j*.76,z=-j*1.84;
  b.box(x,y,z,.79,1.13,.79,fire);b.box(x,y+.12,z,.82,.78,.82,glow);
  b.box(x,y-.17,z,.51,.18,.51,navy)
 }
 const lights=b.build(geoMat,root);
 const pet=animalRig(root,'herd');
 const wing=new Batch();
 for(let j=0;j<6;j++){
  const x=j*3.23-9.4,y=1.9*Math.sin(.93*j),z=-j*1.4;
  for(const k of [-1,1]){
   const v=(u,w)=>[x+k*u,y+.32*Math.sin(PI*u/1.7),z-u*.33-w];
   wing.q(v(0,0),v(1.45,0),v(1.98,.45),v(0,.72),j%2?glow:white)
  }
  oval(wing,x,y,z-.26,.22,.196,.72,0,steel)
 }
 const birds=wing.build(geoMat,root);
 const visitor=new T.Group();root.add(visitor);
 const wave=resident(visitor,0,1),young=animalRig(root,'herd',1.15);young.root.scale.setScalar(.64);
 const shower=new Batch();
 for(let j=0;j<8;j++){
  const x=8.5*j-36,y=Math.sin(j*7.417)*7,z=-4.7*j;
  const p=(t,k=0)=>[x+t*11,y+t*3.9+k,z-2*t];
  shower.q(p(0,-.094),p(0,.094),p(1,.012),p(1,-.012),j%2?glow:white);
  oval(shower,x,y,z,.19,.18,.19,0,white)
 }
 const stars=shower.build(geoMat,root);
 wildlife.push({root,f:{d:n},thanks:true,pet,lights,birds,young,stars,visitor,wave,seed:a.h})
}
function moveMeeting(o,s){
 if(o.lens){
  const d=o.f.d,gap=d-s.d;
  o.root.visible=gap>0&&gap<81&&s.trailMemory!=null&&!(s.trailMemory&trailStories.marks.LENS)&&s.branch==='high';
  if(o.root.visible){
   o.root.position.set(6,heightAt(d)+1.34+.13*Math.sin(s.t*3),-d);
   o.root.rotation.y=.58*Math.sin(s.t*2.1)
  }
  return
 }
 if(o.story)return moveFamily(o,s);
 const {root,f}=o,delta=f.d-s.d;
 if(o.thanks){
  const r=s.reunion;
  // The return visit is earned. On a later run a familiar face can turn
  // up even when no letter was picked up. Leave most empty valleys quiet.
  const reply=r?.at===f.d;
  const variant=reply?r.variant:o.seed%11===3&&s.locals?.[0]?0:o.seed%9===4&&s.locals?.[3]?1:o.seed%13===2?3:-1;
  root.visible=variant>=0&&delta<99&&delta> -42;
  if(!root.visible)return;
  o.lights.visible=variant===0;o.pet.root.visible=o.young.root.visible=variant===1;
  o.birds.visible=variant===2;o.stars.visible=variant===3;
  o.visitor.visible=variant===0;
  const t=smooth(90,-31,delta),w=Math.min(8.1,halfAt(f.d)-1.6);
  if(variant===0){
   o.lights.position.set(Math.sin(s.t*.66)*1.1,1.37+t*7.4,0);
   o.visitor.position.set(w,0,.2);o.visitor.rotation.y=-.64;
   o.wave.rotation.z=.61*Math.sin(s.t*6)
  }else if(variant===1){
   // Run alongside the skier. Keep the pair safely off the racing line.
   for(const [j,deer] of [o.pet,o.young].entries()){
    const v=clamp(31-delta*.59-j*3.1,0,50);
    deer.root.position.set(w-1.61*j+.47*Math.sin(v*.25),heightAt(f.d+v)-heightAt(f.d)+.1+.069*Math.sin(s.t*10+j),-v);
    deer.root.rotation.y=PI*.5;runningRig(deer,s.t*10+j,.48)
   }
  }else if(variant===2)o.birds.position.set(25-52*t,7+1.7*Math.sin(s.t*1.8),-8+t*8);
  else o.stars.position.set(41-t*106,19-11*t,-23)
  return
 }
 const q=s.errand;
 root.visible=delta<113&&delta> -18&&(o.offer?(!q||q.lap===o.a.lap):q?.target===f.d||s.lastDrop===f.d);
 if(!root.visible)return;
 const box=!o.offer&&(q?.skill==='chest'||s.lastDrop===f.d&&s.lastChest);
 if(!o.offer)root.position.x=q?.target===f.d?q.x:s.dropX;
 const receiver=q?.target===f.d?q.id:s.lastRecipient;
 const deer=!o.offer&&!box&&receiver===3;
 if(o.wind){o.wind.rotation.y=.24*Math.sin(2.15*s.t);o.wind.rotation.z=.07*Math.sin(4.7*s.t)}
 if(o.letter){
  o.letter.visible=!!o.offer||receiver===0;
  o.letter.position.x=Math.sign(root.position.x)*3.72
 }
 if(o.calf){
  o.calf.root.visible=deer;
  o.calf.root.position.set(-2.99,.032,0);o.calf.root.rotation.y=-.65
 }
 o.local.visible=!box&&!deer;o.gift.visible=delta>0&&(!!o.offer||box);
 o.gift.position.y=o.offer?1.28+.14*Math.sin(3*s.t):0;
 o.gift.rotation.y=.21*Math.sin(2*s.t);
 o.flag.position.y=.05*Math.sin(4*s.t);o.wave.rotation.z=.48*Math.sin(6*s.t);
 if(!o.offer){
  const side=Math.sign(root.position.x);
  o.local.position.x=side*2.91;o.local.rotation.y=-side*.45
 }
}

// Geometry and adjudication share m.x/r/side and passTarget. Only animated
// pieces get an extra mesh. Signs and scenery share the terrain draw calls.
function crossingArt(b,group,f,emit){
 const {d,m}=f,{k,x,side,r}=m,y=heightAt(d),z=-d,w=halfAt(d);
 const fire=col(0xff5f25),gold=col(0xffce37),teal=col(0x24ffd2),ice=col(0x4edaff),pine=col(0x8c4c28);
 const point=(a,t,h=.064)=>[a,heightAt(d+t)+h,z-t];
 function post(a,h,c){
  b.box(a,y-.42,z,.19,h+.42,.18,navy);b.box(a,y+.13,z+.1,.16,h-.16,.075,c);
  emit(a,y+h,z,3.3,c)
 }
 function arc(mesh,a,v,t,radius,width,c){
  const pt=j=>[a+radius*Math.cos(j*PI/16),v+radius*Math.sin(j*PI/16),t];
  for(let i=0;i<32;i++)mesh.tube(pt(i),pt(i+1),width,i%8===0?white:c,true)
 }
 function moving(mesh,a,h,t=0){
  const root=mesh.build(geoMat,group);root.position.set(a,y+h,z+t);
  wildlife.push({f,root,passage:true})
 }
 function paint(a,l,c){
  for(let i=1;i<=4;i++)for(const sign of [-1,1]){
   b.tube(point(a,-3.7*i),point(a+l*sign,-3.7*i-1.24),.29,c,true)
  }
 }
 if(k===0){
  for(const s of [-1,1]){
   const inner=x+s*r,outer=s*(w+5);
   post(inner,3.8,teal);
   for(let j=0;j<5;j++){
    const q=(j+.56)/5,a=mix(inner,outer,q),h=(.8+q*1.16)*(5.3+2.25*Math.sin(5*j+m.phase));
    const crystal=(i,u)=>[a+Math.cos(i*PI/3)*abs(outer-inner)*(.146-.05*u)+s*u*.48,
     y-.6+u*(h+.96*Math.cos(i*PI/3)),z-2.14+Math.sin(i*PI/3)*(2.7-u*.63)];
    for(let i=0;i<6;i++){
     const tip=[a+.22*s,y+h+1.3,z-2.5];
     b.q(crystal(i,0),crystal(i+1,0),crystal(i+1,1),crystal(i,1),dim(col(0x3b92ba),.76+.31*Math.cos(i*2.4+j)),-4,-4);
     b.q(crystal(i,1),crystal(i+1,1),tip,tip,snowWhite,-2,-2)
    }
   }
  }
  paint(x,1.12,teal)
 }else if(k===1){
  const l=-side*(w+.26),a=4.25*side,top=5.9;
  for(const u of [l,a,side*(w+.26)]){
   b.box(u,y-.46,z,.56,top+.4,.73,pine,-3);
   for(const n of [.18,4.1])b.box(u,y+n,z,.64,.42,.79,steel);
   b.tube([u,y+3.7,z],[u-side*1.9,y+top,z],.26,pine,true)
  }
  for(let n=0;n<2;n++)b.box(0,y+top+n*.34,z,2*w+2,.39,2.6,n?snowWhite:pine,n?-2:-3);
  b.box((l+a)/2,y+1.43,z,abs(a-l),.62,.81,pine,-3);
  for(let n=0;n<=5;n++){
   const u=mix(l,a,n/5);
   b.tube([u,y+2,z],[u,y+top,z],.095,steel,true);
   b.box(u,y+1.5,z+.436,.46,.31,.03,gold)
  }
  for(let j=0;j<3;j++){
   const c=(l+a)/2+(j-1)*2.06;
   for(const s of [-1,1])b.tube([c,y+2.5,z],[c+.73*s,y+3.28,z],.27,gold,true)
  }
  post(a+.35*side,4,teal);paint(side*(w+4.25)/2,.9,teal)
 }else if(k===2){
  for(const dir of [-1,1]){
   const a=x+dir*r;post(a,4.5,teal);
   for(let i=0;i<4;i++){
    const v=(j,u)=>[a-side*j*.91,y+4.51-.14*j+.23*Math.sin(j*2)-u*(1-j*.15),z-.31*j];
    b.q(v(i,0),v(i+1,0),v(i+1,1),v(i,1),i%2?white:fire)
   }
  }
  const a=side*(w+8),h=18.6;
  joint(b,[a,y-2,z],[a,y+h,z],1,.36,white,9);
  const rotor=new Batch();
  oval(rotor,0,0,0,.96,.96,1.01,0,fire);
  for(let i=0;i<3;i++){
   const p=i*TWO/3,v=(u,l)=>[u*Math.cos(p)-l*Math.sin(p),u*Math.sin(p)+l*Math.cos(p),u*.061];
   rotor.q(v(.42,-.3),v(2.2,-.77),v(10,-.093),v(10,.17),snowWhite);
   rotor.q(v(8.61,-.22),v(9.5,-.15),v(9.5,.18),v(8.61,.23),fire)
  }
  moving(rotor,a,h,1.1);paint(x,.95,ice)
 }else if(k===3){
  // A broken deck on one side and an intact narrow bypass on the other.
  const a=-side*2.7;
  b.q(point(a,-1.32),point(w*side,-1.32),point(w*side,1.45),point(a,1.45),navy);
  for(const s of [-1,1]){
   const t=s*w;
   b.box(t,y-9,z,.72,21,.93,steel);b.box(t,y+11,z,.79,.85,1,fire);
   for(let j=0;j<6;j++){
    const cable=n=>point(t,n*5,11.7-1.47*n+.12*n*n);
    b.tube(cable(j),cable(j+1),.18,steel,true);
    b.tube(cable(j),point(t,j*5),.072,navy,true);
    b.tube([t,y+10.82,z],[t*.62,y+12,z],.28,steel,true)
   }
   for(let j=0;j<12;j++){
    const k=n=>point(mix(a,w*side,n/12),s*1.38,.092);
    b.tube(k(j),k(j+1),.31,j%2?navy:fire,true)
   }
   emit(t,y+11.7,z,3,fire)
  }
  b.box(0,y+11.9,z,2*w,.73,.83,steel);post(a,.88,teal);
  paint(-side*(w+2.7)/2,1.19,teal)
 }else if(k===4){
  // Dish with an open parabolic shell, receiver and support struts.
  const a=(w+7)*side;
  b.box(a,y-3,z,4,9,4,steel,-6);
  const dish=(j,u)=>[a+Math.cos(j*PI/12)*u*8+side*u*u*1.35,
   y+6.3+u*u*3-side*2.2*u*Math.cos(j*PI/12),z+Math.sin(j*PI/12)*u*7.6];
  for(let i=0;i<24;i++){
   for(let j=0;j<3;j++)b.q(dish(i,j/3),dish(i+1,j/3),dish(i+1,(j+1)/3),dish(i,(j+1)/3),i%2?white:snowWhite);
   b.tube(dish(i,1),dish(i+1,1),.31,steel,true);
   if(i%6===0)b.tube(dish(i,1),[a+2*side,y+15,z],.2,steel,true)
  }
  emit(a+2*side,y+15,z,4,ice);
  const halo=new Batch();arc(halo,0,r-.47,0,r-.36,.23,gold);
  for(let j=0;j<8;j++){
   const v=n=>[Math.cos(n*PI/4)*(n%2?.36:1.49),2.21+Math.sin(n*PI/4)*(n%2?.36:1.49),.12];
   halo.q([0,2.21,.12],v(j),v(j+1),[0,2.21,.12],gold)
  }
  moving(halo,0,0)
 }else if(k===5){
  const jet=new Batch();
  for(let j=0;j<18;j++){
   const rim=i=>point(x+3.15*Math.cos(i*PI/9),2.2*Math.sin(i*PI/9),.09);
   b.q(point(x,0),rim(j),rim(j+1),point(x,0),col(0x1469a3));b.tube(rim(j),rim(j+1),.25,ice,true);
   const p=PI*j/9,u=Math.cos(p),v=Math.sin(p),h=3.4+2*Math.sin(3.28*j+m.phase);
   const spout=(i,l)=>[u*(.48+i*i*1.69)+v*l,h*i*(1.74-i*.85),v*(.46+i*i*1.4)-u*l];
   for(let i=0;i<3;i++)jet.q(spout(i/3,-.23),spout((i+1)/3,-.18),spout((i+1)/3,.23),spout(i/3,.26),i===2?white:j%2?ice:col(0x228ee4));
   const [px,py,pz]=spout(1.17,0);jet.box(px,py,pz,.101,.31,.11,snowWhite)
  }
  for(let j=0;j<6;j++){
   const v=side*(w+.68+j*1.7),h=2.9+1.26*Math.cos(j*1.62);
   joint(b,[v,y-2,z],[v+.43,y+h,z],1.89,1.58,steel,6)
  }
  moving(jet,x,.11);emit(x,y+.35,z,5,ice)
 }else if(k===6){
  arc(b,x,y+3.32,z,3.55,.33,gold);
  for(const dir of [-1,1])emit(x+dir*3.55,y+3.32,z,3,gold);
  const a=-side*(w+4.6);
  oval(b,a,y+15,z,10,3.9,4,.09,fire);oval(b,a,y+15,z,4.3,4.01,4.13,.09,white);
  b.box(a,y+9.4,z,4.1,1.53,1.93,navy);
  for(const j of [-1,0,1])b.box(a+j*1.28,y+10.11,z+1,.97,.53,.06,ice);
  for(const j of [-1,1])b.tube([a+2*j,y+10,z],[a+3.6*j,y+12,z],.19,steel,true);
  paint(x,1.1,gold)
 }else{
  for(const s of [-1,1]){
   const u=(w+1)*s;
   b.box(u,y-1,z,.85,14.1,1,fire);b.box(u,y+2,z,1.14,.46,1.1,navy);
   b.tube([u,y+7,z],[u*.64,y+12,z],.41,fire,true);emit(u,y+13,z,3,fire)
  }
  for(let j=0;j<2;j++)b.box(0,y+11.86+j*1.25,z,2*w+5,.46,1.27,fire);
  for(let j=0;j<14;j++){
   const pt=i=>[mix(-w-2,w+2,i/14),y+12.01+1.26*(i%2),z];
   b.tube(pt(j),pt(j+1),.24,amber,true)
  }
  const box=new Batch();box.box(0,.14,0,6.46,3.16,2.48,fire,-6);
  for(let j=-7;j<=7;j++)box.box(j*.416,.29,1.25,.124,2.85,.126,dim(fire,.69));
  for(const j of [-1,1]){
   box.tube([j*2.98,3.25,0],[j*1.02,11.94,0],.094,navy,true);
   box.box(j*3.12,.14,1.26,.23,3.12,.16,gold)
  }
  box.box(0,11.48,0,2.46,.63,1.56,steel);
  moving(box,0,0)
 }
}
function moveCrossing({root,f},s){
 const m=f.m,t=s.t;
 if(m.k===2)root.rotation.z=m.side*t*1.12+m.phase;
 else if(m.k===5)root.scale.y=.028+.972*smooth(-.32,.28,passTide(m,t));
 else root.position.x=passTarget(m,t)
}

// Independent snow surfaces on either side of the rock spine. Their far
// ends are 76 m apart. Only the selected one leads into the next valley.
function projectSlope(points,from,to,stride=12){
 if(!localFeatures().some(f=>f.kind==='fork'&&f.d+25<to+96&&f.d+25+forkRun>from-90)){
  const delta=mountainX(from);
  if(delta)for(let i=0;i<points.length;i+=3)points[i]+=delta;
  return
 }
 // Indexed surfaces (round pylons, rocks) can end on any vertex.
 if(points.length%stride)stride=3;
 // Classify complete quads, so a trunk or the rim of a jump never straddles
 // two charts. Outside the short fork, a whole buffer is a rigid translation.
 for(let i=0;i<points.length;i+=stride){
  const d=-points[i+2],z=fanOf(d);
  let lane=0;
  if(z||stride>3&&fanOf(-points[i+5])){
   const x=stride===3?points[i]:(points[i]+points[i+3]+points[i+6]+points[i+9])*.25;
   lane=x>2?1:d>=4320&&x< -6?-2:-1
  }
  for(let j=i;j<i+stride;j+=3){
   const u=-points[j+2],v=fanOf(u);
   points[j]+=v?mountainX(u-v+forkChoice-1)+(lane||-1)*forkFan(v):mountainX(u)
  }
 }
}
function splitSnow(from,to,pos,spec,tints,idx){
 const features=localFeatures();
 for(let d=from+1;d<=to;d++){
  const z=fanOf(d);
  if(!z)continue;
  const origin=mountainX(d-z+forkChoice-1),secret=d>=4320;
  const chasm=features.some(f=>f.chasm&&d>f.d&&d<=f.d+f.chasm);
  for(const lane of secret?[-2,-1,1]:[-1,1]){
   if(lane===1&&chasm)continue;
   const a=pos.length/3;
   for(const j of [d-1,d]){
    const u=z+j-d,shift=origin+lane*forkFan(u),w=halfAt(j),c=centerAt(j);
    const release=smooth(779,804,u);
    const l=mix(lane===1?2:lane===-1&&secret?-6:c-w,c-w,release);
    const r=mix(lane===-2?-6:lane===-1?2:c+w,c+w,release);
    for(const x of [l,r]){
     pos.push(x+shift,heightAt(j),-j);spec.push(shift+(l+r)*.5,(r-l)*.5,0,0);
     if(lane===1)tints.push(.86,1.02,1.16);
     else if(lane===-2)tints.push(.98,.91,1.17);
     else tints.push(1.08,1.04,.96)
    }
   }
   idx.push(a,a+2,a+3,a,a+3,a+1)
  }
 }
}
function divideMountain(b,trees,from,to,emit){
 for(const f of localFeatures()){
  if(f.kind!=='fork')continue;
  const start=f.d+forkChoice-forestKit.p;
  if(start>to+40||start+forkRun+36<from)continue;
  const origin=mountainX(start-1);
  const pos=(k,n,x,h=0)=>[origin+x+k*forkFan(forkChoice+n),heightAt(start+n)+h,-start-n];
  // Direction painted directly on the snow, beyond the downhill signs.
  if(start>=from&&start<to)for(const k of start>=4320?[-2,-1,1]:[-1,1]){
   const tint=k===1?col(0xffa446):k===-2?col(0xe4a1ff):col(0x43fbd1);
   for(let j=0;j<5;j++){
    const n=-19+7*j,x=k===1?6:k===-2?-9:-2.4;
    for(const side of [-1,1])b.tube(pos(k,n,x+.57*k,.061),pos(k,n-1.6,x+side*1.19-.49*k,.061),.33,tint,true)
   }
  }
  for(let n=0;n<forkRun;n+=2){
   if(start+n<from||start+n>=to)continue;
   // Fill the opening between the cave and the central piste. Follow
   // both actual snow edges as they widen again at the two exits.
   if(start>=4320){
    const crystal=(v,side,u)=>{
     const d=start+v,fan=forkFan(forkChoice+v),release=smooth(99,124,v);
     const edge=origin-6+(side<0?-2:-1)*fan+(centerAt(d)+6-side*halfAt(d))*release;
     const spine=origin-6-1.5*fan;
     const scale=smooth(0,24,v),h=(10.8+Math.sin(v*.61)+.85*Math.cos(v*.29))*scale;
     return [mix(edge,spine,u)+.37*scale*Math.sin(v*.62+2*u)*Math.sin(PI*u),heightAt(d)-.15+u*h,-d]
    };
    for(const side of [-1,1])for(const [l,r] of [[0,.27],[.27,.71],[.71,.9],[.9,1]]){
     const c=l>=.9?snowWhite:col(side<0?l<.27?0x9271c5:0x694795:0x567695);
     b.q(crystal(n,side,l),crystal(n+2,side,l),crystal(n+2,side,r),crystal(n,side,r),dim(c,.94+.14*Math.sin(.61*n+r)),l>=.9?-2:-1,l>=.9?-2:-1)
    }
   }
   const pt=(v,s,u)=>{
    const fan=forkFan(forkChoice+v);
    const profile=smooth(2,40,v),end=smooth(75,118,v);
    const edge=2+s*(fan-end*17);
    const peak=1.6*Math.sin(v*.26)*profile;
    const h=profile*(16.7+2.9*Math.sin(.19*v)+1.15*Math.cos(.52*v))*(1-.3*end);
    const x=mix(edge,2+peak,u)+s*.4*Math.sin(v*.49+u*13)*profile*Math.sin(PI*u);
    return [origin+x,heightAt(start+v)-.17+(u*h),-start-v]
   };
   for(const side of [-1,1]){
    for(const [l,r] of [[0,.15],[.15,.51],[.51,.82],[.82,1]]){
     const c=l>=.82?snowWhite:l===0?col(0x92aac3):side>0?col(0x4f7e99):col(0x344359);
     b.q(pt(n,side,l),pt(n+2,side,l),pt(n+2,side,r),pt(n,side,r),dim(c,.92+.14*Math.sin(.8*n)),l>=.82?-2:-1,l>=.82?-2:-1)
    }
    if(n>8&&n<109&&n%6===0){
     const p=pos(side,n,2-side*.38,.06),t=side<0?col(0x4fffc8):col(0xff9328);
     b.box(...p,.17,1.35,.17,navy);b.box(p[0],p[1]+1,p[2],.22,.44,.22,t);
     emit(p[0],p[1]+1.4,p[2],2.36,t)
    }
   }
   if(n>=22&&n<108&&n%4===0){
    const [x,y,z]=pt(n,-1,.14),h=6+3*Math.sin(n*.72),v=(n%3)*.25;
    for(const k of [-1,1])trees.q([x-2,y-.8,z-k],[x+2,y-.8,z+k],[x+2,y+h,z+k],[x-2,y+h,z-k],snowWhite,v+.001,v+.249)
   }
  }
  // Distant exits disappear around their own shoulder, never into a
  // shared central road. They remain visible in a backwards replay shot.
  if(start+forkRun>=from&&start+forkRun<to){
   const end=start+forkRun;
   for(const lane of start>=4320?[-2,-1,1]:[-1,1]){
    if(mountainX(end)===origin+lane*forkSpan)continue;
    const pavement=(j,k)=>[origin+lane*forkSpan+lane*.43*j+k*halfAt(end),heightAt(end)-j*.22,-end-j];
    for(let j=0;j<74;j+=4){
     b.q(pavement(j,-1),pavement(j,1),pavement(j+4,1),pavement(j+4,-1),snowWhite,-2,-2);
     for(const side of [-1,1]){
      const [x,y,z]=pavement(j,side);
      b.box(x,y-.1,z,.17,1.3,.17,navy);
      if(j%12===0)emit(x,y+1.15,z,1.7,appearance.mint)
     }
    }
   }
  }
 }
}

function passArt(b,trees,f,emit){
 const {d,x,kind}=f,h=heightAt(d),leaf=col(0x53ffbc),fire=col(0xff8625);
 function arch(n,c,r,t,colour){
  const y=heightAt(n);
  for(const k of [-1,1]){
   b.box(c+k*r,y-.3,-n,.35,t+.3,.43,navy);
   b.box(c+k*r,y+.4,-n+.22,.28,t*.65,.1,colour);
   emit(c+k*r,y+t,-n,3,colour)
  }
  b.box(c,y+t,-n,2*r+.4,.32,.5,colour)
 }
 if(kind==='personal'){
  const side=halfAt(d)-1.1,a=x-side;
  b.box(a,h,-d,.13,5,.13,white);
  b.q([a,h+5,-d],[a+3,h+4.28,-d],[a+2,h+3.8,-d],[a,h+3.4,-d],leaf);
  for(let k=0;k<16;k+=2)b.box(a+side*(k+.5)/8,h+.018,-d,side/8,.025,.17,leaf);
  emit(a,h+5,-d,4,leaf);return
 }
 if(kind==='arch'){
  // Split windsocks frame the landing. A lintel or floating marker here
  // intersects a fully loaded jump and hides the rider at the apex.
  for(const side of [-1,1]){
   const px=x+side*4.43;
   b.tube([px,h,-d],[px,h+5.66,-d],.137,navy,true);
   for(let j=0;j<3;j++){
    const point=(i,y)=>[px+side*i*.48,h+5.58-y-.11*i,-d-.18*i+.13*Math.sin(i*2)];
    b.q(point(j,0),point(j+1,0),point(j+1,.87-.16*j),point(j,1.03-.16*j),j===1?white:fire)
   }
   b.box(px,h+.11,-d,.22,1.5,.22,leaf);emit(px,h+1.65,-d,3,leaf)
  }
  return
 }
 for(const k of [-1,1]){
  const c=k<0?forestKit.x:6,y=h+4.5,t=k<0?leaf:fire;
  b.box(c+k*2.8,h,-d,.26,6.8,.28,steel);b.box(c,y,-d,6.2,3.32,.42,navy);b.box(c,y,-d+.23,6.2,.19,.08,t);
  const v=(u,l)=>[c+u,y+l,-d+.28];
  for(const dir of [-1,1])b.tube(v(k*2.5,1.63),v(k*.98,1.63+dir*.99),.39,t);
  if(k<0)for(let i=0;i<2;i++)b.q(v(-.25,.7+i*.89),v(1.94,.7+i*.89),v(.86,2.19+i*.8),v(.86,2.19+i*.8),t);
  else for(const dir of [-1,1])b.tube(v(-1.18,2.49),v(-1.18+dir*1.17,.72),.39,t);
  emit(c+k*2.5,y+1.61,-d+.35,3,t)
 }
 for(const [n,c] of [[d+68,-2.1],[d+119,-3.6]]){
  arch(n,c,3.85,4.8,leaf);
  for(const k of [-1,1]){
   const a=c+4.45*k,y=heightAt(n);
   trees.q([a-2,y,-n],[a+2,y,-n],[a+2,y+11,-n],[a-2,y+11,-n],white,.002,.248)
  }
 }
}
function ravine(b,f,emit){
 const start=f.d,end=start+f.chasm;
 // The slab ends at the exact physics lip, with broken rock and bands
 // of blue ice underneath. The bypass on the left keeps its whole width.
 for(const d of [start,end]){
  const y=heightAt(d),side=d===end?-1:1;
  const left=f.branch?2:centerAt(d)-halfAt(d),right=centerAt(d)+halfAt(d);
  const n=Math.ceil((right-left)/.77);
  const profile=i=>{
   const x=mix(left,right,i/n),k=.5+.28*Math.sin(x*.92+d)+.22*Math.cos(4.6*x-.51*d);
   const bed=2.81+.39*Math.cos(.61*x+d)+.27*Math.sin(x+1.56*d)+.25*k;
   const shelf=.6+.67*k+.32*Math.cos(4.64*x);
   const at=(h,u)=>[x,y-h,-d-side*u];
   return [at(-.016,0),at(.18+.18*k,.068),at(shelf,-.18),
    at(bed,.53*k),at(bed+.08+.31*k,.12+.76*k),at(7.2+k*3,-.8),at(35,.7)]
  };
  let prior=profile(0);
  const snow=col(0xa8c5dc),ice=col(0x6993ae);
  for(let i=1;i<=n;i++){
   const row=profile(i);
   for(let j=1;j<row.length;j++){
    const cap=j===1||j===4&&Math.sin(i*.4+d)>.28;
    const c=j===1?snow:cap||j===2?ice:steel;
    b.q(prior[j-1],row[j-1],row[j],prior[j],dim(c,.89+.11*Math.sin(i*8+j)),cap?-2:-1,cap?-2:-1)
   }
   if(i%4===2){
    const x=(prior[0][0]+row[0][0])*.5;
    b.box(x,y+.012,-d+side*.21,.69,.016,.23,d===end?appearance.mint:amber);
    if(d===end)emit(x,y,-d,1.7,appearance.mint)
   }
   prior=row
  }
 }
 if(f.branch){
  // Expose the rock under the snow on the route around the jump.
  for(let d=start;d<end;d++){
   const at=(k,h)=>[2+.13*Math.sin(2.3*k)*smooth(0,2,h),heightAt(k)-h,-k];
   for(const [a,c] of [[0,.24],[.24,4],[4,34]]){
    const t=a?-1:-2;
    b.q(at(d,a),at(d+1,a),at(d+1,c),at(d,c),a?steel:snowWhite,t,t)
   }
  }
 }
 b.box(0,heightAt(end)-30,-(start+end)/2,40,1,f.chasm,navy)
}
function expeditionArt(b,group,f,emit){
 const base=f.d-77,fire=col(0xff5722),gold=col(0xffce43),teal=col(0x40faff),parts=[];
 const build=(batch,data)=>parts.push({root:batch.build(geoMat,group),...data});
 const ground=(x,p,y=.075)=>[x,heightAt(base+p)+y,-base-p];
 if(f.typeID===0){
  for(let p=0;p<165;p+=3){
   for(const x of [2.3,5.7])b.tube(ground(x,p),ground(x,p+3),.16,steel,true);
   b.tube(ground(1.35,p,.03),ground(6.65,p,.03),.22,navy,true)
  }
  for(const [a,z] of [[14,30],[30,55.4],[58.6,94.4],[97.6,113],[113,132]]){
   const span=z-a,mid=(a+z)*.5,ramp=a===14||z===132;
   const car=new Batch(),deck=col(0x2676a1);
   if(!ramp){
    car.box(0,-.5,0,5.14,3.4,span,fire);
    car.box(0,2.87,0,5.3,.18,span,deck);
    car.box(0,1.54,0,5.19,.92,span-.45,navy);
    for(let i=2;i<span;i+=2.8)car.box(0,1.67,span/2-i,5.21,.66,1.97,gold);
    for(const k of [-1,1]){
     car.box(k*2.48,3.05,0,.22,.04,span,teal);
     car.box(0,3.05,k*(span/2-.31),5.3,.04,.52,gold)
    }
    for(let j=1;j<4;j++)for(const side of [-1,1])car.tube([0,3.11,-span/2+3*j],[side*1.34,3.11,-span/2+3*j+1],.32,white,true)
   }else{
    for(let i=0;i<span;i++){
     const v=(x,j)=>[x,3.05*(a===14?smooth(0,span,j):smooth(span,0,j))+.06,span/2-j];
     car.q(v(-2.65,i),v(2.65,i),v(2.65,i+1),v(-2.65,i+1),i%3?deck:teal)
    }
   }
   build(car,{a,z,mid})
  }
  for(let p=156;p<166;p+=5){
   for(const k of [-1,1])b.box(4+k*5,heightAt(base+p)-2,-base-p,1.5,10,3,steel);
   b.box(4,heightAt(base+p)+7.3,-base-p,11,2,3,navy);
   b.box(4,heightAt(base+p)+7.29,-base-p+1.53,9,.22,.1,gold)
  }
 }else if(f.typeID===1){
  for(let i=29;i<135;i++){
   const point=(u,v)=>ground(u,v,-.55+.06*Math.sin(v*.8));
   b.q(point(-4.6,i),point(halfAt(base+i),i),point(halfAt(base+i+1),i+1),point(-4.6,i+1),col(i%3?0x075475:0x0c6182));
   if(i%3===0)b.tube(point(-4.6,i),point(-4.6,i+2.7),.26,white,true)
  }
  iceBeds.forEach(([a,z],id)=>{
   const ice=new Batch();
   for(let i=a;i<z;i++){
    const v=(x,j,y)=>ground(x,j,y);
    ice.q(v(-3.8,i,.04),v(3.8,i,.04),v(3.8,i+1,.04),v(-3.8,i+1,.04),col(i>=z-1?0xefff5d:0xc5f5ff));
    for(const k of [-1,1]){
     const x=k*3.8;
     ice.q(v(x,i,.05),v(x,i+1,.05),v(x,i+1,-.8),v(x,i,-.8),teal);
     ice.tube(v(x,i,.06),v(x,i+1,.06),.17,teal,true);
     if(i%7===0)ice.tube(v(x,i,.07),v(k*1.2,i+1,.07),.1,col(0x67c4f3),true)
    }
   }
   build(ice,{id})
  })
 }else{
  const heli=new Batch(),rotor=new Batch();
  oval(heli,0,0,0,1.78,1.45,2.2,0,fire);oval(heli,0,.18,.55,1.67,1.2,1.92,0,navy);
  heli.tube([0,0,-1],[5.6,1,-2.9],.62,fire,true);heli.box(5.3,.9,-2.9,.55,1.61,.25,white);
  heli.box(0,1.24,0,.2,.72,.2,steel);rotor.box(0,0,0,12,.11,.32,navy);rotor.box(0,0,0,.32,.11,12,navy);
  for(const k of [-1,1]){
   heli.box(k,-1.73,0,.15,.12,4,steel);heli.box(k,-1.7,0,.11,.84,.11,steel)
  }
  build(heli,{heli:true});build(rotor,{rotor:true});for(const gold of [false,true])build(aidCase(gold),{pod:true,gold});
  for(const [x,p] of [[airKit.x,airKit.p],[4,91],[-3,142]]){
   const [a,y,z]=ground(x,p);
   for(const k of [-1,1]){b.box(x+k*3,y,z,.18,3.4,.18,fire);emit(x+k*3,y+3.4,z,4,fire)}
   if(p>airKit.p)for(let i=0;i<9;i++)emit(x+Math.sin(i*.5)*i*.27,y+1+i*.84,z,4+i*.64,[1,.18,.01]);
   if(p===142){
    b.box(a,y+.3,z,.91,1.17,.61,fire);oval(b,a,y+1.77,z,.43,.46,.44,0,gold);
    for(const k of [-1,1])b.tube([x+k*.35,y+1.3,z],[x+k*.9,y+2,z],.21,fire,true);
    b.box(a,y+.96,z+.33,.64,.16,.06,white);b.box(a,y+.7,z+.33,.16,.67,.06,white)
   }
  }
 }
 wildlife.push({f,parts,base})
}
function moveExpedition({f,parts,base},s){
 const p=s.d-base,t=s.t;
 for(const {root,id,mid,a,z,heli,rotor,pod,gold} of parts){
  if(f.typeID===0){
   const l=base+trainShift(p,t),d=l+mid;
   root.position.set(4,(heightAt(l+a)+heightAt(l+z))/2,-d);
   root.rotation.x=Math.atan((heightAt(l+z)-heightAt(l+a))/(z-a));
   root.scale.z=1/Math.cos(root.rotation.x)
  }else if(f.typeID===1)root.position.x=floeX(id,t);
  else{
   const d=base+airKit.p,q=smooth(-15,20,p),y=heightAt(d);
   if(pod){
    root.visible=p<airKit.p&&gold===(s.healed>=medLimit);root.scale.setScalar(.32+.68*smooth(0,3,airKit.p-p));
    root.position.set(airKit.x,y+1.25+6.5*(1-q),-d)
   }
   if(heli||rotor){
    root.position.set(airKit.x+22*smooth(6,61,p),y+8.7+1.96*Number(!!rotor)+.45*Math.sin(3*t),-d);
    if(rotor)root.rotation.y=t*31
   }
  }
 }
}

// The bridge, lights and passing train belong to a streamed terrain chunk.
// The wheelbase is measured in metres so a camera cut never restarts the pass.
function railBridge(b,group,f,emit){
 const z=-f.d,y=heightAt(f.d)+9.7,iron=col(0x344354),rust=col(0x8c4b49),gold=col(0xffca76);
 b.box(0,y-.8,z,144,.74,4.4,iron);b.box(0,y-.06,z,144,.11,4.58,snowWhite);
 for(let k=-72;k<72;k+=6){
  if(k%24===0&&k!==0){
   b.box(k,y-26,z,2.3,25.1,5,steel);b.box(k,y-3.6,z,3.7,2.74,5.8,iron);
   b.box(k,y-1.12,z,4,.18,6,snowWhite)
  }
  for(const side of [-1,1]){
   const p=z+side*2;
   b.box(k+3,y-2.9,p,6,.23,.22,rust);
   b.tube([k,y-.65,p],[k+3,y-2.8,p],.22,rust,true);
   b.tube([k+3,y-2.8,p],[k+6,y-.65,p],.22,rust,true);
   b.box(k,y,p,.084,1.05,.08,navy);b.box(k+3,y+1.03,p,6,.12,.07,navy)
  }
  if(k%18===0){
   b.box(k,y,z-2,.17,5.8,.15,navy);b.box(k,y+5.65,z-1.1,.17,.11,2.1,navy);
   b.box(k,y+5.19,z-.15,.58,.4,.52,gold);emit(k,y+5.38,z+.13,4.8,[1,.48,.16])
  }
 }
 // Carry the line past the valley instead of leaving the last carriage
 // hanging at either end when the rider takes a wide turn.
 for(const side of [-1,1]){
  b.box(side*119,y-1.5,z,94,1.41,4.4,iron);
  b.box(side*119,y-.1,z,94,.13,4.6,snowWhite);
  for(let k=96;k<160;k+=24)b.box(side*k,y-28,z,2.32,26.6,4.2,steel)
 }
 const train=new Batch(),red=col(0xc23835);
 for(let i=0;i<6;i++){
  const x=-i*10.8;
  train.box(x,.31,0,10.2,2.8,3.25,red);train.box(x,1.12,0,10.25,1.54,3.3,col(0xffe1b0));
  train.box(x,3.1,0,10.28,.29,3.38,snowWhite);train.box(x,.16,0,10.8,.45,2.7,navy);
  for(let j=-3;j<=3;j++){
   train.box(x+j*1.28,1.26,1.67,1.15,1.26,.06,navy);
   const a=x+j*1.28;
   train.box(a,1.35,1.71,.98,1.05,.052,(i*3+j)%5?gold:steel);
   if((i*3+j)%3){
    const h=(j+i)%2?.45:.29;
    train.box(a,1.35,1.75,.46,h,.055,steel);
    oval(train,a,1.35+h,1.75,.165,.19,.075,0,navy)
   }
   train.box(a,2.29,1.76,1,.063,.045,snowWhite)
  }
  for(const k of [-1,1])train.box(x+3*k,0,0,1.96,.51,3.12,navy)
 }
 train.box(5.14,1.47,0,.1,1.05,2.88,navy);
 for(const k of [-1,1])train.box(5.25,.86,k,.12,.32,.5,white);
 const root=train.build(geoMat,group);
 root.visible=false;root.position.set(-112,y+.07,z);
 // The old postal coach: three windows catch the sunset one by one.
 // They move with the train. The final window carries a folded envelope.
 const panes=[];
 for(let k=0;k<3;k++){
  const pane=new Batch(),x=(k-1)*1.28;
  pane.box(x,1.33,1.82,1.02,1.06,.051,col(0xffed95));
  pane.box(x,1.69,1.86,.98,.25,.04,col(0xffae47));
  pane.box(x,1.28,1.88,.75,.48,.033,white);
  for(const dir of [-1,1])pane.tube([x+dir*.38,1.51,1.91],[x,1.24,1.91],.05,rust,true);
  panes.push(pane.build(geoMat,root))
 }
 // Folded paper, a red seal and a contrasting underside. Its launch is
 // recorded once in the simulation and follows the same arc when scrubbing.
 const fold=new Batch(),seal=col(0xee4227);
 for(const side of [-1,1]){
  const nose=[0,0,1.32],wing=[side*1.06,.13,-.79],tail=[side*.18,0,-.46],spine=[0,-.38,-.64];
  fold.q(nose,wing,tail,nose,snowWhite);
  fold.q(nose,tail,spine,nose,side===1?red:rust);
  fold.q([side*.31,.09,.77],[side*.44,.11,.53],[side*.2,.056,-.45],[side*.15,.05,-.36],seal)
 }
 const letter=fold.build(geoMat,group);letter.visible=false;
 wildlife.push({f,root,bridge:true,panes,letter})
}
function moveBridge({f,root,panes,letter},s){
 const gap=f.d-s.d,mem=trailStories.marks;
 for(let k=0;k<3;k++){
  panes[k].visible=gap<64-k*14&&!!(s.trailMemory&[mem.LETTER,mem.LENS,mem.LIT][k])
 }
 const flight=s.postFlight;
 letter.visible=flight?.bridge===f.d&&gap<35&&gap> -61;
 if(letter.visible){
  const p=(35-gap)/96,u=smooth(0,.42,p),v=smooth(.65,1,p);
  const bank=Math.sin(p*PI*3.4);
  const depth=mix(f.d-2,s.d+7+v*15,u);
  letter.position.set(mix(flight.x,3.15+bank*1.65-22*v,u),
   mix(heightAt(f.d)+11.2,heightAt(depth)+1.95+bank*.45+6*v,u)+Math.sin(p*PI*2)*1.24*(1-u),-depth);
  letter.rotation.set(-.31+.23*bank,PI*u*.84+v*.78,.59*bank+.16)
 }
 // After the horn the locomotive can pass even if the rider brakes.
 // A paused game or a replay uses the exact same recorded simulation time.
 const pass=s.trainPass;
 if(!pass||pass.bridge!==f.d){root.visible=false;return}
 const lead=-112+(s.t-pass.at)*pass.speed;
 root.visible=lead>=-112&&lead<184&&s.d<f.d+13;
 if(root.visible)root.position.x=lead
}

function wildArt(b,group,f,emit,trees){
 if(f.kind==='paw'||f.kind==='lake')return wildTrack(b,group,f,emit);
 const {x,d,r,kind,side}=f,y=heightAt(d),z=-d,w=halfAt(d);
 const cyan=col(0x35fff1),red=col(0xff4a22),orange=col(0xffac39);
 const paint=(x,n)=>[x,heightAt(n)+.053,-n];
 if(kind==='split'){
  for(const a of [-1,1]){
   const m=x+a*(r+.36);
   b.box(m,y-.12,z,.76,3.7,.74,navy);
   for(let j=0;j<4;j++)b.box(m,y+.86*j,z,.79,.5,.77,orange);
   emit(m,y+3.6,z,4.1,orange);
   for(let n=d-19;n<d;n+=3)b.q(paint(m,n),paint(m+.22,n),paint(m+.22,n+1.8),paint(m,n+1.8),orange)
  }
  b.box(x,y+3.35,z,2*r+1.52,.32,.68,orange);
  for(let k=0;k<12;k++){
   const p=i=>[x+.75*Math.cos(i*PI/6),y+1.74+.75*Math.sin(i*PI/6),z];
   b.tube(p(k),p(k+1),.23,orange,true)
  }
  return
 }
 if(kind==='ring'){
  const rim=[cyan,col(0xff78d7),col(0xffdc47)][f.n];
  const pt=(j,k=0)=>[x+(r+k)*Math.cos(j*PI/18),y+f.y+(r+k)*Math.sin(j*PI/18),z];
  for(let j=0;j<36;j++){
   b.tube(pt(j),pt(j+1),.32,rim,true);
   b.tube(pt(j,-.11),pt(j+1,-.11),.083,white);
   if(j%3===0)emit(...pt(j),3.6,rim);
   if(j%9<6)b.tube(pt(j,.36),pt(j+1,.36),.09,rim)
  }
  return
 }
 if(kind==='bend'||kind==='wall'){
  const gate=kind==='bend',tone=!gate?cyan:side<0?cyan:orange;
  for(const dir of [-1,1]){
   const m=x+dir*r,end=centerAt(d)+dir*(w+.9);
   // A low race fence leaves the exit visible, even under the low camera.
   if(gate&&!f.warmup){
    const n=Math.ceil(abs(end-m)/2.65);
    for(let j=0;j<n;j++){
     const pt=(k,h)=>[mix(m,end,k/n),y+h,z-.19*k];
     b.tube(pt(j,0),pt(j,.96),.073,navy,true);
     b.tube(pt(j,.92),pt(j+1,.92),.052,tone,true);
     b.tube(pt(j,.18),pt(j+1,.18),.039,steel);
     b.q(pt(j,.43),pt(j+1,.43),pt(j+1,.79),pt(j,.79),j%2?steel:navy);
     for(let k=1;k<=3;k++)b.tube(pt(j+k*.24,.54),pt(j+k*.24+.08,.73),.083,tone)
    }
   }
   for(let i=0;!gate&&i<abs(end-m);i+=1.65){
    const a=m+i*dir,h=4.92+.54*Math.sin(i*4+d),t=a+dir*1.64;
    const tip=[a+dir*.22,y+h,z-.32],base=[a,y-.22,z],front=[t,y-.22,z],edge=[t,y+h*.55,z-.02];
    b.q(base,tip,edge,front,col(0x315977));b.q(base,tip,edge,edge,col(0x518ab2));
    b.q(tip,[t,y+h*.55+.24,z-.5],edge,tip,snowWhite);
    b.q(tip,[a,y+h*.91,z-1.4],[t,y+h*.55+.24,z-.5],edge,white);
    b.tube([a,y+.65,z+.11],[t,y+.65,z+.11],.17,tone)
   }
   // Fabric streamers sit outside the opening and leave eye level clear.
   const h=gate?2.58:3.72,p=m+dir*.54;
   b.tube([m,y-.06,z],[m,y+h,z],.104,navy,true);
   b.tube([m,y+.05,z],[m,y+.83,z],.129,tone,true);
   b.q([m,y+h,z],[m+dir*1.13,y+h-.1,z-.17],[m+dir*.975,y+h-1.33,z-.14],[m,y+h-1.15,z],navy);
   b.tube([m,y+h,z],[m+dir*1.13,y+h-.1,z-.17],.085,tone,true);
   for(const k of [-1,1]){
    const face=gate?side:-dir;
    b.tube([p+face*.21,y+h-.65,z+.036],[p-face*.17,y+h-.65+k*.354,z+.036],.122,tone,true)
   }
   emit(m,y+h,z,3.26,tone)
  }
  if(gate){
   for(let n=d-f.span+1;n<d;n++){
    const l=centerAt(n),m=centerAt(n+1);
    for(const k of [-1,1]){
     if((d-n)%6<4)b.q(paint(l+k*.18,n),paint(l+k*.32,n),paint(m+k*.32,n+1),paint(m+k*.18,n+1),tone);
     if((d-n)%9===0)b.q(paint(l+k*.88,n),paint(l+k*.88,n+.28),paint(m,n+1.16),paint(m,n+.85),tone)
    }
   }
  }
  return
 }
 if(kind==='ball'){
  const ball=new Batch();
  const point=(j,i)=>{
   const t=i*PI/11,a=j*TWO/23,co=Math.cos(a),si=Math.sin(a);
   const scale=r*(1+.052*Math.sin(6*a+3*t)*Math.sin(t)+.048*Math.sin(7*t+co*2));
   return [co*Math.sin(t)*scale,Math.cos(t)*scale,si*Math.sin(t)*scale]
  };
  for(let j=0;j<23;j++)for(let i=0;i<11;i++){
   const tone=dim(snowWhite,.833+.095*Math.cos(i*2.4)+.076*Math.cos(i*.9+j*1.48));
   ball.q(point(j,i),point(j+1,i),point(j+1,i+1),point(j,i+1),tone,-2,-2)
  }
  const root=ball.build(geoMat,group);
  for(let i=-w;i<w;i+=2)for(const e of [-1,1]){
   b.q(paint(i,d+e*r),paint(i+1,d+e*r),paint(i+1.34,d+e*r+.35),paint(i+.34,d+e*r+.35),orange)
  }
  wildlife.push({root,f});return
 }
 // A red stop line spans the entire piste. The rock chute is 9 m beyond it.
 const n=d-9,h=heightAt(n),stones=[],signal=[];
 rockFace(b,trees,d-24,d+24,l=>centerAt(l)+side*(halfAt(l)+1.3),side,false,emit);
 for(const color of [red,cyan]){
  const light=new Batch();
  for(let i=-w;i<w;i+=1.4){
   light.q(paint(i,n),paint(i+1.4,n),paint(i+1.4,n+.78),paint(i,n+.78),color);
   light.q(paint(i,n-.15),paint(i+.7,n-.15),paint(i+.22,n-.88),paint(i-.48,n-.88),navy)
  }
  for(const dir of [-1,1]){
   const m=dir*(w-1);
   light.box(m,h,-n,.29,5,.29,color);
   light.box(m,h+2.42,-n,2.36,2.36,.3,navy);
   light.box(m,h+2.59,-n+.1,2.03,2.03,.25,color);
   for(const a of [-1,1])light.tube([m+a*.7,h+(color===red?3.61:3.04),-n+.28],[m,h+(color===red?3.61:4.02),-n+.28],.26,navy)
  }
  const mesh=light.build(geoMat,group);mesh.visible=false;signal.push(mesh)
 }
 for(let i=0;i<10;i++){
  const r=i%3===0?1.96:i%3===1?.72:1.14,rock=new Batch();
  for(let j=0;j<7;j++){
   const pt=(k,h,l)=>[Math.cos(k*TWO/7)*l,h+.14*Math.sin(k*8),Math.sin(k*TWO/7)*l];
   const a=pt(j,-.55,.89),c=pt(j+1,-.55,.89),v=pt(j,.41,1),q=pt(j+1,.41,1);
   rock.q(a,c,q,v,dim(steel,.89+.24*Math.cos(j*3)),-1,-1);
   rock.q(v,q,[.2,1,.06],v,j%3===2?snowWhite:dim(steel,1.08+j*.09),-1,-1);
   rock.q(a,c,[0,-1,0],a,navy)
  }
  const stone=rock.build(geoMat,group);stone.scale.set(r,r,r*.92);stone.visible=false;stones.push(stone)
 }
 wildlife.push({f,stones,signal})
}
function moveWild(entry,s){
 const {f,root,stones,signal}=entry;
 if(!stones&&f.kind!=='ball')return moveEncounter(entry,s);
 if(f.kind==='ball'){
  const x=rollerX(f,s.t);
  root.position.set(x,heightAt(f.d)+f.r,-f.d);root.rotation.z=-x/f.r;return
 }
 const live=s.rockD===f.d,open=s.rockDone>=f.d||live&&!s.wave;
 signal[0].visible=!open;signal[1].visible=open;
 for(let i=0;i<stones.length;i++){
  const rock=stones[i],r=rock.scale.x;
  const t=(s.t*(.41+i%3*.063)+i*.383)%1;
  // Drain moving rocks through the far edge before the signal changes.
  rock.visible=live&&s.wave>0&&s.wave>(1-t)/(.41+i%3*.063);
  if(!rock.visible)continue;
  const x=f.side*(1-2*t)*(halfAt(f.d)+4),n=f.d+i%5*1.8;
  const lift=12*(1-smooth(0,.25,t))+abs(Math.sin((t-.25)*12.57))*(1-t)*3.8;
  rock.position.set(x,heightAt(n)+r*.88+lift,-n);rock.rotation.set(t*6+i,2*t,-x/r)
 }
}

// Fine windblown powder at the lens and a sloped, three-dimensional
// moving front of spindrift share the same clock, pressure and fade.
function shoreWeight(d,zone){
 const seam=scenerySeam(d);
 const match=k=>+(k===zone||zone===3&&k===9||zone===4&&k===10);
 return mix(match(trailLand(seam-1)),match(trailLand(seam)),smooth(-52,52,d-seam))
}
// Keep new landmarks in the same streamed terrain batches as the bank.
// Distances here are local to a route. projectSlope applies its easting once.
function provinceAt(n){
 const d=n+10;
 return !fanOf(d)&&!quietSlope(d)&&!expedition(d)&&!activePass(d)&&trailStories?.district(d)
}
function provinceBank(b,trees,emit,group,n,edge,side,area,joins){
 const {id}=area,d=n+10,z=-d,key=snowHash(n,side*53+id),cycle=Math.floor(n/20);
 const high=heightAt(d),x=edge(d),at=r=>x+side*r;
 const wood=col(0x61392b),stone=col(0x34455d),gold=col(0xffbc54),scarlet=col(0xd13822),aqua=col(0x75f5ff);
 const cliff=id>=4&&id<=7&&side===(id===4?-1:1);
 const creek=id===0&&side===-1||id===2||id===3&&side===1||id===11;
 // Near strip matches each metre of the ski surface. Fade the difference
 // at the boundary with an older type of bank, including across chunks.
 function land(p,r){
  const w=(joins[0]?1:smooth(0,16,p-n))*(joins[1]?1:smooth(20,4,p-n));
  const sway=Math.sin(.113*p+side)*.38+Math.sin(.187*p)*.32;
  const level=cliff?-Math.min(44,Math.max(0,r-1.2)*1.4):
   creek&&r>=4&&r<=12?-.64:Math.min(14,r*.16)+sway;
  return [edge(p)+side*r,heightAt(p)-.003+smooth(0,2,r)*mix(.21*r,level,w),-p]
 }
 const ice=id===11?col(0xcb4824):id===2?col(0x497c99):col(0x2f99b2);
 const distances=[0,2,4,12,16,36,96];
 for(let k=1;k<distances.length;k++){
  const l=distances[k-1],r=distances[k],channel=creek&&l===4;
  const texture=channel?(id===11?-5:-8):cliff&&l>=2?-1:-2;
  const tint=channel?ice:cliff&&l>=2?stone:snowWhite;
  for(let p=n;p<n+20;p+=k===1?1:4){
   const end=p+(k===1?1:4);
   b.q(land(p,l),land(end,l),land(end,r),land(p,r),dim(tint,.86+.08*Math.sin(.28*p)),texture,texture);
   if(channel){
    for(const off of [4.2,10+.63*Math.sin(p)]){
     const glint=v=>{const a=land(v,off);a[1]+=.092;return a};
     b.tube(glint(p),glint(end),off<5?.21:.081,id===11?gold:col(0x9ae3ef),true)
    }
   }
  }
 }
 // Snow cornice, a paired cable and reflective studs mark a real drop.
 if(cliff){
  for(let p=n;p<n+20;p+=5){
   const post=k=>[edge(k)+side*.65,heightAt(k)+.94,-k];
   const [u,h,v]=post(p);
   b.box(u,h-1.1,v,.17,1.23,.17,navy);
   b.box(u,h,v,.2,.2,.2,gold);
   b.tube(post(p),post(p+5),.078,amber,true)
  }
 }
 function pin(u,y,v,c,k=2.7){
  b.box(u-.12,y,v-.11,.24,.36,.22,c);emit(u,y+.17,v,k,c)
 }
 function pine(p,off,h){
  const [u,y,v]=land(p,off),w=h*.32;
  for(const r of [-1,1])trees.q([u-w,y-.69,v-r*w*.59],[u+w,y-.69,v+r*w*.59],
   [u+w,y+h,v+r*w*.59],[u-w,y+h,v-r*w*.59],dim(snowWhite,.85),.003,.248)
 }
 if(!cliff&&id<8)for(let j=0;j<6;j++)pine(n+1+j*3.32,18+snowHash(n+j,side)%23,7+snowHash(n+j,51)%13);
 // One prismatic stone, with a snow cap or a cut crystal point.
 function rock(u,v,y,r,h,c,point=0){
  const N=point?5:7;
  const ring=(j,t)=>[u+Math.cos(TWO*j/N)*r*(1-.14*t)+side*point*t*.25,y+t*h,v+Math.sin(TWO*j/N)*r*(1-.14*t)];
  for(let j=0;j<N;j++){
   const a=ring(j,1),e=ring(j+1,1),tip=[u+side*point*.33,y+h+(point||.24),v];
   const tex=point?-8:-1;
   b.q(ring(j,0),ring(j+1,0),e,a,dim(c,.77+.22*Math.sin(j*1.83)),tex,tex);
   b.q(a,e,tip,tip,point?dim(aqua,.71+.22*Math.cos(j)):snowWhite,tex,tex)
  }
 }
 function hoop(part,u,y,v,r,w,c,N=16){
  const dot=(j,l)=>[u+l*Math.cos(TWO*j/N),y+l*Math.sin(TWO*j/N),v];
  for(let j=0;j<N;j++)part.q(dot(j,r),dot(j+1,r),dot(j+1,r-w),dot(j,r-w),dim(c,.84+.16*Math.sin(j*TWO/N)))
 }
 function wheel(u,y,v){
  const rotor=new Batch();
  for(const a of [-.7,.7])hoop(rotor,0,0,a,3.3,.33,wood,24);
  for(let i=0;i<12;i++){
   const t=i*PI/6,l=3.08*Math.cos(t),h=3.08*Math.sin(t);
   rotor.tube([0,0,0],[l,h,0],.19,wood,true);rotor.box(l-.3,h-.17,0,.6,.34,1.76,i%3?wood:snowWhite)
  }
  rotor.box(0,-.39,0,.78,.78,2.5,stone);
  const root=rotor.build(geoMat,mountainGroup(group,d));root.position.set(u,y,v);
  wildlife.push({f:{d},root,rotor:true})
 }
 if(id===0||id===2){
  // Buried winter roots, dark bark scars, bare twigs and late copper leaves.
  const birch=id===2;
  for(let j=0;j<3;j++){
   const p=n+3+j*6+(key>>>(3*j))%3,[u,y,v]=land(p,j===1?14:2.5),h=5+((key>>>(j*5))%6);
   const trunk=birch?col(0xe0d9cc):wood,lean=.18*side*(j-1);
   b.tube([u,y-.66,v],[u+lean,y+h,v],.34,trunk,true);
   for(let i=0;i<7;i++){
    const a=i*2.4+j,l=u+lean*i/7,h0=y+h*(.32+i*.088),u1=l+Math.cos(a)*(2.7-.21*i),v1=v+2.4*Math.sin(a);
    const tip=[u1,h0+1.7,v1];
    b.tube([l,h0,v],tip,.13,trunk,true);
    b.tube(tip,[u1+.63*Math.sin(a),h0+2.94,v1-.42],.058,trunk,true);
    if(birch)b.tube([l-.16,h0-.39,v+.12],[l+.19,h0-.33,v+.12],.09,navy,true);
    else{
     const colour=[0x9d241b,0xcd421f,0xe8822a,0xc83828][(j+key)%4];
     for(let m=0;m<9;m++){
      const q=m*2.39+i*.71,r=.31+1.1*(m%4)/3;
      const l=u1+r*Math.cos(q),v2=v1+r*Math.sin(q),h1=h0+1.53+.32*Math.sin(7*q)+.39*Math.cos(i);
      const w=.64+.26*Math.sin(q*5),t=.49*Math.cos(q*3);
      const c=dim(col(colour),.76+.21*Math.sin(m+i*.5));
      b.q([l-w,h1-.14,v2-t],[l-.18,h1-.51,v2+.39],[l+w,h1+.17,v2+t],[l+.08,h1+.49,v2-.26],c,-3,-3);
      if(m%3===0)b.tube([l-.51,h1+.29,v2],[l+.24,h1+.42,v2+.36],.124,snowWhite,true)
     }
    }
   }
  }
  if(birch)for(let i=0;i<36;i++){
   const [l,h,v]=land(n+i*.55,2.8+.63*Math.sin(i*.6));
   b.tube([l,h-.52,v],[l+.36*Math.cos(i),h+.84+.32*Math.sin(i),v-.3],.077,col(0xba9056),true)
  }
 }
 if(id===1||id===3){
  if((cycle+side+1)%3!==1&&(id===1||creek||key%3===1)){
   const mill=id===3&&creek,u=at(mill?16:8+key%4),h=high+1;
   chalet(b,emit,u,h,z,9,side,4.8+key%3,true);
   if(mill)wheel(at(8),high+2.24,z);
   if(id===1){
    // Stacked upturned eaves and lattice trim along the lantern street.
    for(const y of [h+3.1,h+6.05]){
     const pt=(a,v)=>[u+5.75*a,y+Math.abs(a)**3*.76,v];
     for(let j=-2;j<2;j++){
      const a=pt(j/2,z+4.55),e=pt((j+1)/2,z+4.55);
      b.q(a,e,[e[0],y+.68,z+2.6],[a[0],y+.68,z+2.6],snowWhite,-2,-2);
      b.tube(a,e,.23,scarlet,true)
     }
    }
   }
  }
  if(id===1||side<0){
   const pole=k=>[edge(k)+side*2.12,heightAt(k)+5.4,-k];
   const [l,h,v]=pole(n);b.box(l,h-5.67,v,.21,5.94,.21,wood);
   for(let j=0;j<4;j++){
    const point=i=>[mix(l,pole(n+20)[0],i/4),mix(h,pole(n+20)[1],i/4)-1.06*Math.sin(i*PI/4),v-i*5];
    const p=point(j);b.tube(p,point(j+1),.064,navy,true);
    const pointOnLamp=(i,r,h)=>[p[0]+r*Math.sin(i*PI/4),p[1]-h,p[2]+r*Math.cos(i*PI/4)];
    for(let k=0;k<8;k++)for(const [a,c,l0,l1] of [[.17,.43,.08,.36],[.43,.43,.36,.78],[.43,.19,.78,1.03]])
     b.q(pointOnLamp(k,a,l0),pointOnLamp(k+1,a,l0),pointOnLamp(k+1,c,l1),pointOnLamp(k,c,l1),dim(l0===.36?col(0xff7028):scarlet,.84+.16*Math.cos(.78*k)));
    b.tube(pointOnLamp(0,0,1.02),pointOnLamp(0,0,1.43),.095,gold,true);
    emit(p[0],p[1]-.46,p[2],4,[1,.42,.09])
   }
  }
 }
 if(id===4||id===7||id===11){
  const red=id===7;
  for(let k=0;k<8;k++){
   const p=n+2+2.32*k,off=cliff?32+(k%3)*5:creek?15+k%3:5+k%3*3.2;
   const h=cliff?-49:-3,r=red?3.88:2.3;
   rock(edge(p)+side*off,-p,heightAt(p)+h,r,cliff?33+key%19:9+snowHash(n+k,side)%17,red?col(0xa84e35):id===11?col(0x312636):col(0x3e526d))
  }
  if(id===11){
   // Bright fissures cascade down the dark rock wall. Foam and steam
   // stay on the bank and never imply an obstacle in the middle of the run.
   const hot=col(0xff6521);
   for(let k=0;k<4;k++){
    const p=d-6+k*4,u=edge(p)+side*(12.6+Math.sin(k)),v=-p,y=heightAt(p);
    const point=(i,w)=>[u+side*(.71*i-.9*Math.cos(i*1.9+k)),y-.7+2.5*i,v+.47*Math.sin(i+k)+w];
    for(let t=0;t<4;t++){
     const r=.34+.16*Math.sin(t*2.74+k);
     b.q(point(t,-r),point(t+1,-r),point(t+1,r),point(t,r),hot,-5,-5);
     b.tube(point(t,0),point(t+1,0),.21,gold,true)
    }
    emit(u,y+2.75,v,7.6,[1,.28,.06])
   }
   const steam=new T.BufferGeometry(),points=[],sizes=[];
   for(let k=0;k<10;k++){
    const p=d+Math.sin(k*4.1)*3.6;
    points.push(edge(p)+side*(4.7+(k%3)*.6),heightAt(p)+.2,-p);sizes.push(.8+.7*Math.cos(k))
   }
   attr(steam,'radius',sizes,1);
   mountainGroup(group,d).add(Batch.anchor(new T.Points(steam,vapourMat),points))
  }
  if(red&&side===-1&&cycle%4===1){
   const mid=centerAt(d),r=halfAt(d)+4;
   for(const sign of [-1,1])rock(mid+sign*r,z,high-9,3.78,21,col(0x983d29));
   // The thickness and contour follow the span, leaving 10 m headroom.
   function arch(j,top,front){
    const t=PI*j/18,h=Math.sin(t);
    return [mid+(r+top*1.9)*Math.cos(t),high+6.5+7.6*h+top*3.54+.42*Math.cos(j*2.6),
     z+front*(3.1+.41*Math.sin(j*1.9))+.32*Math.sin(j)]
   }
   for(let j=0;j<18;j++){
    for(const k of [-1,1])b.q(arch(j,0,k),arch(j+1,0,k),arch(j+1,1,k),arch(j,1,k),dim(col(0xb85a35),.86+.11*Math.sin(j)), -1,-1);
    for(const top of [0,1])b.q(arch(j,top,-1),arch(j+1,top,-1),arch(j+1,top,1),arch(j,top,1),top?snowWhite:col(0x814034),top?-2:-1,top?-2:-1)
   }
  }
 }
 if(id===5&&side<0&&cycle%2===0){
  // A line crosses over the descent. An orange cabin moves on each cable.
  const mid=centerAt(d),reach=halfAt(d)+5;
  for(const m of [-1,1]){
   const u=mid+m*reach;
   for(const a of [-1,1])b.tube([u+1.92*a,high-10,z],[u+.66*a,high+14,z],.38,steel,true);
   for(let k=0;k<6;k++)b.tube([u-1.4,high+2*k,z],[u+1.4,high+2*k+2,z],.18,stone,true);
   b.box(u,high+13.9,z,2,.57,7.6,stone);pin(u,high+14.5,z,scarlet);
   b.tube([mid-83,high+14.26,z+m*3],[mid+83,high+14.26,z+m*3],.13,navy,true);
   const cab=new Batch();
   cab.box(0,0,0,3.22,2.8,2.32,scarlet);cab.box(0,.79,0,3.31,1.6,2.4,navy);
   cab.box(0,2.72,0,3.43,.23,2.51,snowWhite);
   for(const j of [-1,0,1])cab.box(j*1.41,.75,1.22,.11,1.65,.12,steel);
   cab.tube([0,2.91,0],[0,4.26,0],.22,navy,true);
   const root=cab.build(geoMat,mountainGroup(group,d));root.position.set(mid,high+10,z+m*3);
   wildlife.push({f:{d},car:m,root,mid,scenic:true})
  }
 }
 if(id===6&&!cliff&&cycle%3!==1){
  const u=at(13),r=5+key%4;
  b.box(u,high-2,z,2*r,7,2*r,stone,-6);
  for(let k=-3;k<=3;k++)b.box(u+1.3*k,high+2.7,z+r+.1,.87,1.3,.13,k%3?aqua:gold);
  for(let j=0;j<16;j++){
   const point=(k,h)=>[u+r*Math.cos(k*PI/8)*Math.cos(h),high+5+r*Math.sin(h),z+r*Math.sin(k*PI/8)*Math.cos(h)];
   for(let t=0;t<5;t++){
    const a=t*PI/10,e=(t+1)*PI/10;
    b.q(point(j,a),point(j+1,a),point(j+1,e),point(j,e),j===3?navy:dim(snowWhite,.74+.14*Math.sin(j*.39)+t*.042))
   }
  }
  const end=[u+r*.71,high+r+7,z+4];
  b.tube([u,high+6,z],end,1.43,navy,true);pin(end[0],end[1],end[2],aqua,4.4)
 }
 if(id===8||id===9){
  const frost=id===9;
  for(let j=0;j<8;j++){
   const p=n+j*2.5,scale=snowHash(p*2,side)%7;
   rock(edge(p)+side*(frost?6:4.7+j%3),-p,heightAt(p)-1.3,2.34,(frost?10:2)+scale,frost?col(0x497ebb):col(0x1994bd),frost?1.5:3.5);
   if(j%3===1)pin(edge(p)+side*2.75,heightAt(p)+2+scale*.6,-p,aqua,4)
  }
  if(!frost||cycle%3===1){
   // Vaults clear the piste. Leave sky between the frozen waterfalls.
   const pt=(p,k)=>[mix(edge(p)+side*5,centerAt(p),k),heightAt(p)+12+8*k+Math.sin(.32*p+side),-p];
   for(let j=n;j<n+20;j+=4){
    b.q(pt(j,0),pt(j+4,0),pt(j+4,1),pt(j,1),frost?col(0x75accb):col(0x245f9b),-8,-8);
    const [u,y,v]=pt(j,.62+.23*Math.cos(j));
    rock(u,v,y,.83,-2-(j%3),aqua,-1.3)
   }
  }
 }
 if(id===10){
  const u=at(4.9);
  b.box(u,high-2,z,3.5,11,3.5,stone,-6);
  for(const i of [0,4.2,8.35])b.box(u,high+i,z,4,.42,4,dim(steel,1.8),-6);
  b.box(u,high+9,z,4.2,.41,4.1,white);pin(u,high+9.4,z,gold);
  if(side<0&&cycle%3===0){
   const mid=centerAt(d),r=halfAt(d)+5;
   b.box(mid,high+8.6,z,r*2,1.61,3.16,stone,-6);
   b.box(mid,high+10.2,z,r*2,.34,3.43,white);
   hoop(b,mid,high+13.4,z,4.43,.71,gold,32);hoop(b,mid,high+13.4,z,3.37,.14,aqua,32);
   pin(mid,high+13.4,z,gold,7)
  }
 }
}

function wildBanks(b,trees,from,to,emit,group){
 const mint=appearance.mint;
 for(let n=from;n<to;n+=20){
  const zone=trailLand(n+10),forest=shoreWeight(n+10,3),lake=shoreWeight(n+10,4);
  const crossing=activePass(n+10),bridge=crossing?.id===3;
  const hut=quietSlope(n)&&lodgeSite(journeyStage(n+10));
  const area=provinceAt(n),joins=area&&[provinceAt(n-20)===area,provinceAt(n+20)===area];
  if(!area&&!crossing&&zone>=6&&!quietSlope(n)&&!expedition(n+10))wayside(b,mountainGroup(group,n+10),n,zone,emit);
  for(const side of [-1,1]){
   const edge=d=>centerAt(d)+side*halfAt(d);
   if(area){provinceBank(b,trees,emit,group,n,edge,side,area,joins);continue}
   const porch=hut&&side>0&&n<hut.at+31&&n+20>hut.at-16;
   if(bridge||!crossing&&(zone===2||zone===5||zone===8||zone===11)&&!quietSlope(n)&&!expedition(n+10)){
    const open=bridge||zone===11||side===(zone===2?1:zone===5?-1:0);
    rockFace(b,trees,n,n+20,edge,side,open,emit);
    if(open){
     for(let k=n;k<n+20;k+=5){
      const pt=d=>[edge(d),heightAt(d)+.83,-d];
      b.box(edge(k),heightAt(k),-k,.16,1,.16,navy);
      b.tube(pt(k),pt(k+5),.067,amber,true)
     }
    }
   }else{
    if((zone===0||zone===1||zone===3)&&!quietSlope(n)&&!expedition(n+10))snowSpur(b,n,n+20,side,true);
    // Follow the intervening piste samples, including the concave
    // edges of sharp S turns. An old 20 m chord left black cracks here.
    const pt=(k,h)=>{
     const shore=shoreWeight(k,4),u=Math.min(1,h/10);
     const drift=u*(.92*Math.sin(.16*k+side)+.46*Math.cos(.115*k+.76*h))
      +smooth(0,3,h)*(.38+.31*Math.sin(.71*k+side)+.16*Math.cos(.82*k-.51*h));
     const hill=(h*.23+drift)*smooth(0,35,abs(k-trailSeam(k)));
     const roll=u*shore*(.54+.36*Math.sin(.086*k+side)+.19*Math.cos(.196*k+.45*h))*smooth(46,10,h);
     const basin=basinOpening(k)*smooth(0,25,h);
     const base=heightAt(k)+(1-shore)*hill-.052-.19*shore*u+roll-basin*(16+h*.24);
     if(porch){
      const apron=smooth(0,3,h)*smooth(27,14,h)*smooth(21,9,abs(k-hut.at-6));
      return [edge(k)+h,mix(base,heightAt(hut.at)-.12,apron),-k]
     }
     const shelf=side>0&&k>25&&k<55?smooth(0,3,h)*smooth(20,12,h)*smooth(25,35,k)*smooth(55,46,k):0;
     return [edge(k)+side*h,shelf?mix(base,heightAt(42)+.88,shelf):base,-k]
    };
    for(let j=n;j<n+20;j++){
     const near=pt(j,0),next=pt(j+1,0);
     near[1]+=.051;next[1]+=.051;
     const tone=dim(col(0xa8c6e3),.94+.046*Math.sin(.18*j+side));
     // Connect every one-metre sample to the same four-metre strip.
     // Two independent edge curves used to expose slivers of the sky.
     const k=n+4*Math.floor((j-n)/4),a=pt(k,3),c=pt(k+4,3);
     const at=d=>[mix(a[0],c[0],(d-k)/4),mix(a[1],c[1],(d-k)/4),-d];
     b.q(near,next,at(j+1),at(j),tone,-2,-2)
    }
    for(let j=n;j<n+20;j+=4){
     const tint=.92;
     for(const [a,c] of [[3,11],[11,27],[27,95]]){
      const water=shoreWeight(j,4)*smooth(2,21,a);
      const ice=col(0x658da9),land=col(0x96b0ce);
      b.q(pt(j,a),pt(j+4,a),pt(j+4,c),pt(j,c),land.map((v,i)=>mix(v*tint,ice[i],water)),-2,-2)
     }
    }
    if(zone<6&&lake<.34&&!quietSlope(n)&&!(n>=20&&n<=40&&side>0)){
     for(let j=0;j<2;j++){
      const d=n+5+j*10+3.35*Math.sin(n+j*16.16+side),u=2.42+1.11*Math.cos(.82*d);
      const [x,y]=pt(d,u);
      treeLine(b,trees,x,y,d,side,(n+7*j)*side)
     }
    }
    for(let i=0;i<(zone===6?3:zone===7?1:zone===9?5:zone===10?2:Math.round(9+8*forest-6*lake));i++){
     const d=n+20*rand(),u=rand(),clearing=side>0&&d>28&&d<51;
     const away=38*lake+(zone===6||zone===7?17:zone===9?8:clearing?16:1.1)+u**1.88*30;
     const [x,ground]=pt(d,porch?away+18:away),y=ground-.82;
     const scale=rand(),h=(4.1+scale*14.8+5*forest)*(.74+.26*smooth(1,11,away))*(1-.76*basinOpening(d));
     const k=Math.floor(rand()*4),w=h*(.225+.051*Math.sin(d*.91+k));
     const slant=.024*h*Math.sin(.31*d),az=d*.45+k;
     for(const v of [0,1]){
      const a=az+v*PI/2,r=w*Math.cos(a),t=w*Math.sin(a);
      const tint=dim(snowWhite,.71+.32*rand());
      trees.q([x-r,y,-d-t],[x+r,y,-d+t],[x+r+slant,y+h,-d+t],[x-r+slant,y+h,-d-t],tint,k*.25+.002,k*.25+.248)
     }
    }
   }
   if(quietSlope(n)){
    // Isolated clumps of spruce on the near shore. Keep the sun and
    // the railway in view. Placement is stable on a replay or a return trip.
    const a=snowHash(n,side+81);
    if(!porch&&lake>.63&&a%5<2&&abs(sunsetMetre(n)-1717)>45){
     for(let i=0;i<3;i++){
      const d=n+3+i*5,x=edge(d)+side*(8+(a>>>(6*i))%17),y=heightAt(d)-.41;
      const h=4.6+((a>>>(5*i))%9)*.88,w=h*.216;
      for(const v of [-1,1])trees.q([x-w,y,-d+w*v*.62],[x+w,y,-d-w*v*.62],[x+w,y+h,-d-w*v*.62],[x-w,y+h,-d+w*v*.62],dim(snowWhite,.88+.045*i),i*.25+.002,i*.25+.248)
     }
    }
    // Trade the fluorescent boundary stakes for a few timber trail posts.
    if(!porch&&n%40===0){
     const x=edge(n),y=heightAt(n);
     b.box(x,y,-n,.19,1.25,.18,col(0x845847));b.box(x,y+1.14,-n,.23,.16,.23,snowWhite)
    }
    continue
   }
   for(let k=n;k<n+20;k+=10){
    const x=edge(k),y=heightAt(k);
    b.box(x,y,-k,.087,1.08,.087,navy);b.box(x,y+.9,-k,.15,.22,.15,mint);emit(x,y+1,-k,1.9,mint)
   }
  }
 }
}
function wildTrack(b,group,f,emit){
 const {x,d,r}=f;
 if(f.kind==='paw'){
  const a=new Batch();
  const pad=(u,v,w)=>oval(b,x+u,heightAt(d+v)+.1,-d-v,w,.052,w*.91,0,col(0xffb222));
  pad(0,-.53,1.16);for(let i=-1.5;i<=1.5;i++)pad(i*.76,1.32-.36*abs(i),.36);
  if(!f.n){
   wildlife.push({f,...animalRig(group,'fox')})
  }
  return
 }
 const ice=new Batch(),pt=(u,v,h=.063)=>[x+u,heightAt(d+v)+h,-d-v];
 const red=col(0xff4327),water=col(0x092236);
 for(let j=0;j<7;j++)b.q(pt(-r,j),pt(r,j),pt(r,j+1),pt(-r,j+1),water);
 const count=Math.ceil(r*2.3);
 for(let j=0;j<count;j++){
  const a=mix(-r,r,j/count),c=mix(-r,r,(j+1)/count);
  const serrated=.54+.32*Math.sin(j*3.4);
  const slab=[pt(a,0),pt(c,.16),pt(c-.02,serrated+2),pt(a+.09,2.24+.39*Math.cos(j))];
  ice.q(...slab,dim(col(0x6097ac),.85+.21*Math.sin(j*6.9)));
  ice.q(pt(a+.098,2.47),pt(c,2.41+serrated),pt(c,6.76),pt(a,7),dim(col(0x406d89),.84+.19*Math.sin(j*2.9)));
  for(let k=0;k<6;k++){
   const point=i=>pt(a+.26*Math.sin(i*7+j),i+.07,.108);
   ice.tube(point(k),point(k+1),.061,white,true)
  }
  for(const v of [0,7])b.q(pt(a,v-.41,.09),pt(c,v-.41,.09),pt(c+.2,v,.09),pt(a+.2,v,.09),j%2?red:white)
 }
 for(const s of [-1,1]){
  const X=x+s*r;
  for(const v of [0,7]){
   const y=heightAt(d+v),z=-d-v;
   b.box(X,y-.08,z,.121,1.72,.121,red);
   for(let j=0;j<3;j++)b.box(X,y+.21+j*.39,z,.129,.19,.129,white);
   b.q([X,y+1.58,z],[X-s*.88,y+1.38,z-.21],[X,y+.93,z],[X,y+.93,z],red);
   emit(X,y+1.62,z,3.21,[1,.087,.018])
  }
  for(let j=0;j<7;j++)b.tube(pt(s*r,j,.13),pt(s*r,j+1,.13),.125,j%2?white:red,true)
 }
 // Put the chevrons in the actual safe lane, clear of the red strip.
 const sign=sg(centerAt(d)-x)||-f.side,safe=x+sign*(r+1.83);
 for(let j=0;j<3;j++)for(const s of [-1,1]){
  const v=-13+j*4;
  b.tube(pt(safe-x+s*.84,v,.073),pt(safe-x,v+1.07,.073),.235,col(0x1ce4b4),true)
 }
 const root=ice.build(geoMat,group);wildlife.push({f,root})
}
function airDelivery(group,f){
 const body=new Batch(),silk=new Batch(),gold=col(0xffbc40);
 if(f.drop){
  oval(body,0,0,0,3.9,.76,.88,0,white);
  oval(body,2,.56,0,1.23,.48,.66,-.14,navy);
  body.box(-.14,-.12,0,1.96,.23,10.9,gold);body.box(-3,.12,0,1.45,.18,4.5,gold);
  body.q([-3,.1,0],[-3.84,2.27,0],[-2.93,2.27,0],[-1.75,.16,0],gold);
  for(const k of [-1,1]){
   oval(body,.58,-.46,k*2.85,1.19,.51,.5,0,steel);
   body.box(1.56,-.61,k*2.85,.43,.26,.88,gold)
  }
  silk.box(0,0,0,1.5,1.2,1.48,navy);silk.box(0,.26,0,1.52,.38,1.5,gold);
  for(let j=0;j<16;j++){
   const rim=(i,t)=>[Math.cos(i*PI/8)*2.7*t,6.1-1.6*t*t,Math.sin(i*PI/8)*2.7*t];
   silk.q(rim(j,1),rim(j+1,1),rim(j+1,.58),rim(j,.58),j%2?white:gold);
   silk.q(rim(j,.58),rim(j+1,.58),rim(j,0),rim(j,0),j%2?white:gold);
   if(!(j%2))silk.tube(rim(j,1),[0,.85,0],.047,white,true)
  }
  wildlife.push({f,root:body.build(geoMat,group),chute:silk.build(geoMat,group)});return
 }
 const brown=col(0x62412e),tips=col(0x291e24);
 oval(body,0,0,0,.46,.54,1.15,0,brown);
 oval(body,0,.25,-.95,.4,.45,.48,0,white);oval(body,0,.19,-1.4,.25,.16,.33,0,gold);
 for(const side of [-1,1]){
  for(let j=0;j<9;j++){
   const p=k=>[side*(.23+.39*k),.52*Math.sin(k*.3),-.53+k*.05];
   const tip=k=>[side*(.68+.45*k),-.36*Math.cos(k*.52),1.72-k*.11];
   const a=p(j),c=p(j+1),l=tip(j),r=tip(j+1);
   body.q(a,c,r,l,dim(brown,1+.28*Math.sin(j*3)));body.q(l,r,[r[0]+side*.24,r[1]-.2,r[2]+.63],l,tips)
  }
  body.q([0,0,.63],[side*.42,0,.55],[side*.72,.09,2],[0,.16,2.1],white);
  body.tube([side*.22,0,0],[side*.27,-.87,.04],.098,gold,true)
 }
 wildlife.push({f,root:body.build(geoMat,group)})
}
function moveEncounter(entry,s){
 const {f,root,chute}=entry;
 const left=f.d-s.d;
 if(f.kind==='paw'){
  const p=clamp((17-left)/64),x=f.x*(1-2*p);
  root.visible=left> -69&&left<53;
  root.position.set(x,heightAt(f.d+64*p)+.25*abs(Math.sin(12*s.t)),-f.d-64*p);
  root.rotation.set(0,PI/2+.36*f.side,.08*Math.sin(12*s.t));root.scale.setScalar(1.35);runningRig(entry,12*s.t,.67);return
 }
 if(f.kind==='lake'){
  root.visible=left>11;root.position.y=.04+.034*clamp(1-left/32)*Math.sin(17*s.t);return
 }
 if(f.drop){
  const t=clamp((64-left)/49);
  root.visible=left>8&&left<85;chute.visible=left>15&&left<=64;
  root.position.set(f.x+f.side*((64-left)/49)*65,heightAt(f.d)+16,-f.d);
  root.scale.x=f.side;root.rotation.z=.08;chute.position.set(f.x,heightAt(f.d)+14*(1-t),-f.d);return
 }
 const carrying=s.eagle&&s.glide&&left<=0&&left>=-89;
 root.visible=!!carrying||left>=0;
 if(!root.visible)return;
 const p=clamp(left/30);
 root.position.set(carrying?s.x:f.x+f.side*10*p,carrying?heightAt(s.d)+s.loft+2.42:heightAt(f.d)+2.52+7*p,carrying?-s.d:-f.d);
 root.rotation.set(0,carrying?-s.yaw:p*.9*f.side,.12*Math.sin(5*s.t));
 root.scale.y=.96+.25*Math.sin(s.t*6);root.scale.x=appearance.portrait?.55:.86
}


function makeLodgeRoom(){
 const room=new T.Group(),b=new Batch(),timber=col(0x693c25),coal=col(0x18202a),rim=col(0xad6436),sun=col(0xffcc75),birch=col(0xf4cc8f);
 const box=(...a)=>b.box(...a);
 for(let i=0;i<16;i++)box(0,-.06,i*.42-2.85,16,.06,.407,dim(timber,.88+(i%4)*.08),-3);
 // A real opening looking downhill. No billboard or duplicate world.
 const glass=new Batch();
 for(let i=0;i<3;i++)glass.box(0,.25*i,-1.91,15,.255,.36,timber,-3);
 for(let w=-4;w<=4;w++){
  const x=w*1.97;
  glass.box(x,.5,-1.93,.16,2.9,.26,timber,-3);
  glass.box(x,.5,-1.78,.13,2.9,.09,rim,-3);
  glass.box(x+.98,2.24,-1.96,1.9,.058,.07,coal);
  glass.box(x+.98,2.92,-1.92,1.93,.66,.24,timber,-3);
  glass.box(x+.98,.71,-1.78,2,.095,.58,rim,-3)
 }
 glass.box(0,3.19,-1.82,16,.33,.57,timber,-3);
 glass.box(0,3.44,0,16,.15,7,timber,-3);
 glass.build(geoMat,room);
 // Countertop and bench.
 for(let i=0;i<6;i++)box(.2,.72,.65+.31*i,7,.14,.304,dim(rim,.87+.072*(i%3)),-3);
 box(0,.45,-1.1,8,.17,.48,timber,-3);
 for(let i=-6;i<=6;i++){
  const x=i*.45,h=2.75-.18*Math.cos(x*1.9);
  if(i<6)b.tube([x,h,-1.34],[x+.45,2.75-.18*Math.cos((x+.45)*1.9),-1.34],.019,coal,true);
  b.tube([x,h,-1.34],[x,h-.1,-1.34],.028,coal,true);
  oval(b,x,h-.15,-1.34,.055,.078,.055,0,sun)
 }
 // Cast iron stove, brass trim, stacked logs and orange firelight.
 box(1.34,0,-.52,1.04,.19,.79,coal);box(1.34,.16,-.52,.95,1.04,.63,coal);
 box(1.34,.34,-.186,.79,.65,.063,rim);box(1.34,.38,-.14,.71,.57,.06,col(0x6b2218));
 for(let i=0;i<12;i++){
  const x=1.04+i*.054,y=.68+.23*Math.sin(2.72*i);
  b.tube([x,.43,-.091],[x+.04,y,-.091],.087,col(0xf45014));
  b.tube([x,.43,-.077],[x-.02,.77*y,-.077],.057,sun)
 }
 box(1.34,1.17,-.52,1.06,.09,.78,coal);box(1.34,1.26,-.52,.235,2.23,.24,coal);
 for(const h of [1.43,2.78])box(1.34,h,-.52,.27,.07,.27,rim);
 for(let i=0;i<5;i++){
  const x=2.03+.202*(i%3)+(i>2?.1:0),y=.1+.18*(i>2);
  joint(b,[x,y,-.99],[x,y,-.17],.098,.105,timber,9);oval(b,x,y,-.169,.088,.09,.014,0,birch)
 }
 // Restock the mug and board only at the next stop.
 const tea=new Batch(),loaf=new Batch();
 box(-.29,.866,1.33,1.22,.012,.79,col(0x994137));
 for(let i=0;i<4;i++)box(-.8+i*.31,.878,1.33,.018,.009,.77,birch);
 joint(b,[-.38,.88,1.37],[-.38,1.245,1.37],.149,.189,col(0x166e72),22);
 for(const [h,r,c] of [[1.234,.192,birch],[1.24,.163,col(0x352123)],[.908,.157,coal]]){
  oval(b,-.38,h,1.37,r,.013,r,0,c)
 }
 for(let i=0;i<12;i++){
  const pt=j=>[-.54-.137*Math.sin(j*PI/12),1.069+.108*Math.cos(j*PI/12),1.37];
  joint(b,pt(i),pt(i+1),.022,.022,col(0x219e98),6)
 }
 oval(tea,-.38,1.25,1.37,.159,.01,.159,0,col(0x89cade));
 const peak=(x,y)=>[-.38+x,1.04+y,1.546-.05*Math.abs(x)];
 for(const [x,h,u,a] of [[-.091,0,-.024,.093],[-.024,.093,.048,0],[.008,.04,.049,.079],[.049,.079,.103,0],[-.085,-.025,.084,-.025]]){
  b.tube(peak(x,h),peak(u,a),.016,birch,true)
 }
 box(.41,.867,1.48,.97,.057,.58,birch,-3);
 for(let i=0;i<13;i++){
  const z=1.28+.37*(.5+.5*Math.sin(i*17));
  oval(b,.072+.058*i,.929,z,.013,.009,.014,0,rim)
 }
 for(let i=0;i<6;i++){
  const x=.115+.119*i,h=.092+.056*Math.sin(PI*i/5);
  oval(loaf,x,.961,1.45,.109,h,.173,0,i%2?col(0xb45318):col(0xdb8021));
  loaf.tube([x-.034,.954+h,1.42],[x+.031,.932+h,1.55],.023,sun,true)
 }
 room.userData.loaf=loaf.build(geoMat,room);room.userData.tea=tea.build(geoMat,room);
 b.build(geoMat,room);room.visible=false;return room
}
function visitDetails(s){
 const v=s.visit;
 if(v.kind==='talk'){
  const q=v.choices[v.pick].job,first=routeHint(q);
  const line=[
   ['顺路的话，能帮我把这封信捎给小川吗？','小川回信了！能帮忙送到山顶报亭吗？','灯塔那儿，有人在等这两封家书。'],
   ['风正好！帮我去前面的塔测个风速吧。','想把昨夜的霜，留在山下的冰芯箱里。','风停之前，帮我穿过两道绿门吧。'],
   ['地图上只有两道弯。你能找到宝箱吗？','慢些滑，冰壁下还藏着半张图。','两张图合起来，指向了旧矿道。'],
   ['小鹿跟丢了鹿群，帮我找找它吧。','那只小鹿还记得你，给它捎点草料吧。','带它回家吧，别惊动林子里的鹿群。'],
   ['巡逻站还等着这箱药，路上别摔了。','断崖那边的救援队还缺绷带。','天黑前，帮我点亮最后一盏灯吧。'],
   ['前面有颗星落进林子了，想去找找吗？','把这点星光带去照亮下一座信标吧。','穿过绿门，帮我把底片带回暗房。']
  ][q.id][q.index];
  const next=q.route[1],later=next==='S'?'最左秘径':next==='R'?'右线跳台':q.lap>=1?'中线':'左侧林道';
  return {title:q.name,line,route:first+(next?'　›　'+later:''),goal:missionRules[q.skill],prize:'雪币 +'+q.prize}
 }
 return {title:v.name,line:(v.returning?'上次停在这里':'靠站休息')+'　/　'+distanceText(s.d),goal:v.message||(s.errand?'带着委托　·　'+s.errand.name:v.returning?'出发后，本次存档将清除。':'保存后，下次从这间木屋继续。')}
}

// The same art, affordances and type hierarchy are used on both clients.
// All coordinates below are local to this sign or to the left-hand menu.
function roadPaint(g){
 function shape(ps,c){
  g.beginPath();g.moveTo(ps[0],ps[1]);for(let i=2;i<ps.length;i+=2)g.lineTo(ps[i],ps[i+1]);
  g.closePath();g.fillStyle=c;g.fill()
 }
 function slant(x,y,w,h,c,d=8){shape([x+d,y,x+w,y,x+w-d,y+h,x,y+h],c)}
 function line(ps,c,size=2){
  g.lineWidth=size;g.lineCap=g.lineJoin='round';g.beginPath();g.moveTo(ps[0],ps[1]);
  for(let i=2;i<ps.length;i+=2)g.lineTo(ps[i],ps[i+1]);
  g.strokeStyle=c;g.stroke()
 }
 function word(t,x,y,size,c,max=400,align='left',slant=.1){
  g.save();g.translate(x,y);g.transform(1,0,-slant,1,0,0);
  g.font='bold '+size+'px sans-serif';g.fillStyle=c;g.textAlign=align;g.textBaseline='middle';
  const width=g.measureText(t).width;if(width>max)g.scale(max/width,1);
  if(size>20&&g.strokeText){g.strokeStyle=c;g.lineWidth=size*.022;g.strokeText(t,0,0)}
  g.fillText(t,0,0);g.restore()
 }
 function icon(type,x,y,c,k=1){
  g.save();g.translate(x,y);g.scale(k,k);
  if(type==='bread'){
   line([-15,6,-14,-1,-9,-7,0,-9,9,-7,14,-1,15,6,10,9,-10,9,-15,6],c,2.4);
   for(const d of [-6,0,6])line([d-1,-5,d+1,0],c,2.1)
  }else if(type==='talk'){
   line([-13,-9,13,-9,13,9,-13,9,-13,-9,0,1,13,-9],c,2.5)
  }else if(type==='save'){
   line([-12,-12,7,-12,12,-7,12,12,-12,12,-12,-12,-6,-12,-6,-4,5,-4,5,-12],c,2.3);
   line([-6,11,-6,3,6,3,6,11],c,2.3)
  }else{
   line([-12,-4,8,-4,7,4,4,8,-7,8,-11,4,-12,-4],c,2.4);line([9,-3,14,-2,14,2,8,4],c,2.2);
   line([-13,12,11,12],c,2.5);
   for(const dx of [-6,1])line([dx,-8,dx+1,-11,dx,-14],c,2)
  }
  g.restore()
 }
 return {shape,slant,line,word,icon}
}
function paintRoadSign(g,p,touch){
 const {slant,word,icon,line}=roadPaint(g);
 const [kind,title,place,left]=p,talk=kind==='talk',cancel=kind==='cancel';
 const c=talk?'#ffdc77':cancel?'#e7f6ff':'#74fff0';
 slant(0,0,204,63,'rgba(3,19,40,.96)',11);
 slant(0,0,10,63,c,11);slant(12,60,180,3,c,1);
 icon(kind,33,30,c,.94);
 word(title,55,20,21,c,101);
 word(place+(left<=0?'　刚路过':'　'+left+' m'),55,43,14,'#fff',130);
 if(!touch)word('↵',177,19,20,c,24,'center');
 else if(cancel)word('×',177,19,25,c,24,'center');
 else if(talk)line([171,14,178,21,171,28],c,3);
 else{line([169,26,181,14],c,3);line([170,14,181,14,181,25],c,3)}
}
function paintVisitMenu(g,s,w,h,bounds,add){
 const v=s.visit,info=visitDetails(s),talk=v.kind==='talk',hut=v.kind==='hut',tall=w<h*1.1;
 const {slant,line,word,icon,shape}=roadPaint(g);
 const lime='#dcff39',aqua='#78ffef',gold='#ffda78',white='#f5fbff',navy='#061e37',ice='#cce3f7',glass='rgba(25,61,98,.94)';
 const {left,top,bottom}=bounds;
 const scale=Math.min((w-(left*2))/(tall?456:808),(h-top-bottom)/(tall?694:418));
 const x=tall?(w-424*scale)/2:Math.max(left,w*.058),y=tall?h-bottom-387*scale:top+(h-top-bottom-383*scale)*.5;
 const grad=tall?g.createLinearGradient(0,h,0,0):g.createLinearGradient(0,0,w,0);
 grad.addColorStop(0,'rgba(3,15,37,.99)');grad.addColorStop(tall?.45:.29,'rgba(4,23,49,.91)');
 grad.addColorStop(tall?.7:.64,'rgba(4,24,48,0)');
 g.fillStyle=grad;g.fillRect(0,0,w,h);g.save();g.translate(x,y);g.scale(scale,scale);
 function hit(key,label,a,b,c,d){add(key,label,x+a*scale,y+b*scale,c*scale,d*scale)}
 function action(key,label,a,b,width,primary=false){
  const h=63,c=primary?navy:white;
  slant(a,b+4,width,h,primary?'#8ca826':'#102840',12);
  slant(a,b,width,h,primary?lime:glass,12);
  if(primary){
   shape([a-5,b+7,a+32,b-2,a+width*.67,b-3,a+width*.56,b+5],lime);
   for(const n of [0,10])line([a+width-50+n,b+22,a+width-41+n,b+31,a+width-50+n,b+40],c,4)
  }
  if(key==='save')icon('save',a+29,b+31,aqua,.83);
  const dx=primary?-11:key==='save'?14:0;
  word(label,a+width/2+dx,b+32,primary?25:20,c,width-(primary?75:key==='save'?63:26),'center',.16);
  hit(key,label,a,b,width,h)
 }
 slant(4,7,18,13,lime,5);slant(24,7,8,13,aqua,5);
 word(talk?'雪山故人    /    沿途委托':hut?(v.returning?'驿站续滑':'山间小憩')+'    /    '+distanceText(s.d):'已停稳    /    '+distanceText(s.d),44,13,16,aqua,348);
 if(talk){
  v.choices.forEach(({job},i)=>{
   const a=i*186,on=i===v.pick;
   slant(a,44,181,48,on?aqua:glass);
   word(job.who,a+90,68,20,on?navy:ice,157,'center');
   if(v.choices.length>1)hit('person'+i,job.who,a,44,181,48)
  });
  word(info.title,0,136,44,white,396);
  word('“'+info.line+'”',3,188,18,white,416,'left',0);
  slant(2,219,5,65,aqua,0);
  word(info.route,21,235,21,aqua,385);
  word(info.goal,21,269,18,ice,235);word(info.prize,410,269,19,gold,139,'right');
  action('skip','继续滑行',0,316,168);action('accept','接下委托',175,316,246,true)
 }else{
  word(info.title,1,69,47,white,404,'left',.16);
  slant(2,106,129,4,aqua,3);
  if(!hut){
   word('雪板就放在门口，进来暖暖吧。',2,163,24,white,415);
   word('热水　/　面包　/　保存进度',3,211,19,gold,413);
   word('进屋保存，下次从这里出发。',3,263,17,ice,418);
   action('depart','继续滑行',0,316,164);action('enter','进入驿站',171,316,251,true)
  }else{
   const items=hutMenu(s);
   word('♥ '.repeat(s.hearts)+'♡ '.repeat(3-s.hearts),1,136,23,'#ff8891',97);
   word('冲刺 '+s.energy+'%',109,137,17,aqua,105);
   word(s.healed>=medLimit?'本局补血已用完':'补血共享 · 余 '+(medLimit-s.healed)+' 次',235,137,16,ice,168);
   for(const i of [0,1]){
    const key=i?'bread':'tea',a=i*215,used=v[key],c=used?ice:gold;
    const label=i?items.food:items.water;
    slant(a,165,206,68,used?'rgba(25,54,79,.75)':glass,11);
    icon(key,a+33,198,c);
    word(label,a+62,186,21,c,134);
    word(i?items.foodNote:items.waterNote,a+62,213,15,ice,127);
    if(!used)hit(key,label,a,165,206,68)
   }
   word(info.goal,2,259,17,v.message?gold:ice,414);
   if(v.returning){
    word('另开一局，保留存档  ›',3,291,15,aqua,198);
    hit('fresh','另开一局，保留存档',0,271,210,40)
   }
   action('save',v.confirm?'确认替换':'保存回大厅',0,316,197);
   action('depart','继续滑行',204,316,218,true)
  }
 }
 g.restore()
}

// Avalanche country. All distances and openings use the collision features.
function makeSlide({shader,scene,dust,smallDevice}){
 const geo=new T.BufferGeometry();
 attr(geo,'position',[-1,-1,0,3,-1,0,-1,3,0],3);
 const sheet=shader(`varying vec2 q;
 void main(){q=position.xy;gl_Position=vec4(q,0.,1.);}`,`
 varying vec2 q; uniform sampler2D grain;
 uniform float tm,nearby,hit,width,opacity;
 float n(vec2 p){return texture2D(grain,p/1024.).r-.5;}
 void main(){
  float edge=abs(q.x);
  float front=max(.84*edge-.32*q.y,-.78*q.y+.25*edge*edge);
  float depth=front-.895+.36*nearby+1.32*hit;
  if(depth<-.43)discard;
  vec2 p=q*vec2(6.*width,3.6);
  p*=1.+.22*sin(tm*1.3+edge*3.);
  p.y+=.52*cos(p.x*1.65+tm*1.48)-tm*1.73;
  p.x+=.46*sin(p.y*1.45+tm*.9)+tm*1.13;
  float bank=n(p*.98)+.55*n(p*2.14-tm*.42);
  vec2 flow=p+vec2(bank*.44,bank*.53);
  float plume=bank+.32*n(flow*4.6)+.21*n(flow*10.3+tm)+.13*n(flow*24.1)+.08*n(flow*56.);
  float mass=depth+.29*plume;
  float a=.76*smoothstep(-.12,.25,mass)+.23*smoothstep(-.34,.18,depth);
  float light=clamp(.67-.26*depth+plume*.49-.16*sin(p.y*2.4+bank*4.-tm*1.2),0.,1.);
  vec3 c=mix(vec3(.47,.66,.82),vec3(1.),light);
  gl_FragColor=vec4(c,a*opacity);
 }`,{grain:dust},{transparent:true,depthWrite:false,depthTest:false});
 const snow=new T.Mesh(geo,sheet);snow.frustumCulled=false;snow.renderOrder=3;
 const bits=new T.BufferGeometry(),spray=[];
 for(let i=0;i<(smallDevice?610:1030);i++)spray.push(i*.618034%1,i*.732051%1,i*.414214%1);
 attr(bits,'position',spray,3);
 const flakes=shader(`
 uniform float tm,nearby,hit,width,opacity,pixels;
 varying float alpha;
 void main(){
  float life=fract(position.y+tm*(.56+position.z*.74));
  float x=position.x*14.-7.;
  float side=smoothstep(.34,4.1,abs(x));
  float crest=.3+side*(.9+1.66*nearby)+hit*1.9;
  float z=2.33-1.69*nearby-side*4.5-hit*1.9;
  float y=crest*(position.z*.62+life*(2.6-2.72*life));
  vec3 p=vec3((x+life*sin(x*9.)*.9)*width,y,z-life*(1.1+position.z*3.5));
  vec4 v=modelViewMatrix*vec4(p,1.);
  gl_Position=projectionMatrix*v;
  gl_PointSize=clamp(pixels*(.013+.065*position.z)/max(1.,-v.z),1.,16.);
  alpha=opacity*sin(life*3.14159);
 }`,`varying float alpha;void main(){gl_FragColor=vec4(.93,.98,1.,alpha*(1.-smoothstep(.08,.5,length(gl_PointCoord-.5))));}`,
 {pixels:1},{transparent:true,depthWrite:false});
 for(const k of ['tm','nearby','hit','width','opacity'])sheet.uniforms[k]=flakes.uniforms[k]={value:0};
 const sprayCloud=new T.Points(bits,flakes);sprayCloud.frustumCulled=false;sprayCloud.renderOrder=4;snow.add(sprayCloud);
 // Roll the two lateral fronts through the trees in world space. Ground
 // occlusion and parallax distinguish the avalanche from lens snow. Reserve
 // the centre for the next gate and the rider, even on a hard edge.
 const rims=new T.BufferGeometry(),verts=[];
 for(const side of [-1,1])for(let i=1;i<=4;i++)
  for(const [x,y] of [[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])verts.push(x,y,side*i);
 attr(rims,'position',verts,3);
 const rolls=shader(`
 uniform float tm,nearby,width;
 varying vec2 uvRim;varying vec3 motion;varying vec2 viewX;
 void main(){
  float id=abs(position.z),side=sign(position.z);
  float life=fract(.41*tm+.25*id+.07*side);
  float range=life*(6.+nearby*3.)+.34;
  float surge=.5+.5*sin(tm*1.63+id*.71+side*1.57);
  float radius=(1.42+life*1.69+nearby*.9)*(.91+.53*surge);
  float offset=(3.74+range*.65-nearby-.34*surge)*width;
  vec3 centre=vec3(side*offset,.21+radius*.16,-range);
  vec4 v=modelViewMatrix*vec4(centre,1.);
  v.xy+=position.xy*radius*vec2(1.32*width,1.);
  gl_Position=projectionMatrix*v;
  uvRim=position.xy;
  motion=vec3(position.z*9.63,life,sin(life*3.14159));
  viewX=gl_Position.xw;
 }`,`
 uniform float tm,nearby,opacity;uniform sampler2D grain;
 varying vec2 uvRim;varying vec3 motion;varying vec2 viewX;
 float drift(vec2 q){return texture2D(grain,q/1024.).r-.5;}
 void main(){
  float x=abs(viewX.x/max(viewX.y,.01));
  float r=dot(uvRim,uvRim);
  if(x<.24||r>1.05)discard;
  vec2 p=uvRim*3.6+vec2(motion.x,-motion.y*4.);
  float n=drift(p)+.5*drift(p*2.53+.67*tm);
  n+=.27*drift(p*6.8+n)+.16*drift(p*15.7-tm);
  float a=1.-smoothstep(.13,1.,r+.41*n);
  a*=smoothstep(.25,.69,x)*motion.z*opacity*(.76+.2*nearby);
  float light=clamp(.54+.31*uvRim.y+.52*n+.19*r,0.,1.);
  gl_FragColor=vec4(mix(vec3(.40,.56,.74),vec3(.99,1.,1.),light),a);
 }`,{grain:dust},{transparent:true,depthWrite:false});
 for(const k of ['tm','nearby','width','opacity'])rolls.uniforms[k]=sheet.uniforms[k];
 const bank=new T.Mesh(rims,rolls);bank.frustumCulled=false;bank.renderOrder=2;snow.add(bank);
 scene.add(snow);return snow
}
function makeEscape({scene,shader,dust,smallDevice}){
 const pack=[],wings=new T.Group(),snow=makeSlide({shader,scene,dust,smallDevice});
 scene.add(wings);
 for(const side of [-1,1]){
  const {root:group,plume,legs}=animalRig(scene,'wolf',side>0?1:.78),wing=new Batch();
  pack.push({group,plume,legs,side,shadow:contactPatch(scene,.61,1.43)});
  const ice=col(0x40fff3),blue=col(0x148fd5);
  for(let j=0;j<7;j++){
   const u=j/7,v=u+1/7;
   const pt=k=>[side*(.17+1.04*k),1+.63*k,.24-.65*k];
   const tip=[side*(1.35+2.04*v),1.15+1.19*v,1.65-1.8*v];
   const mid=[side*(1.28+1.76*u),1.04+1.09*u,1.59-1.8*u];
   wing.q(pt(u),pt(v),tip,mid,dim(blue,.52+v*.54));
   wing.q(mid,tip,pt(v),mid,dim(ice,.44+.57*u));
   wing.tube(pt(v),tip,.059,white,true)
  }
  wing.tube([side*.16,1,.24],[side*1.21,1.63,-.41],.149,navy,true);
  wing.tube([side*1.21,1.63,-.41],[side*3.39,2.34,-.15],.098,ice,true);
  wing.build(geoMat,wings);

 }
 return {pack,wings,snow}
}
// One reusable airframe. Assemble it only on the first call for help.
function makeRescueFlight(scene){
 const group=new T.Group(),hull=new Batch(),blades=new Batch(),tail=new Batch();
 const fire=col(0xff4721),lemon=col(0xffcd45),glass=col(0x163859);
 oval(hull,0,0,0,2.34,1.18,1.13,0,fire);
 oval(hull,1.06,.18,0,1.36,.89,1.06,-.16,glass);
 oval(hull,-.38,.97,0,1.01,.4,.7,0,white);
 hull.box(0,1.18,0,.2,.52,.2,steel);
 hull.tube([-1,0,0],[-6.1,.86,0],.56,fire,true);
 hull.tube([-5.86,.68,0],[-6.29,2.08,0],.58,lemon,true);
 hull.box(-5.37,.78,0,.56,.1,2.76,white);
 for(const sign of [-1,1]){
  const side=sign*1.14;
  hull.box(-.98,-.52,side,1.08,1.12,.05,fire);
  hull.box(-.98,-.09,side*1.03,.9,.28,.04,white);
  hull.box(-.98,-.4,side*1.03,.28,.9,.04,white);
  hull.box(.19,.05,side,.7,.64,.06,glass);
  hull.box(.19,.58,side*1.01,.66,.09,.04,steel);
  hull.tube([-1.8,-1.57,side],[1.69,-1.57,side],.115,navy,true);
  hull.tube([1.69,-1.57,side],[2,-1.34,side],.115,navy,true);
  for(const x of [-.98,.98])hull.tube([x,-.8,side*.63],[x,-1.57,side],.12,steel,true);
  for(const [dx,dz] of [[sign,0],[0,sign]]){
   blades.tube([0,0,0],[dx*5.45,0,dz*5.45],.22,navy,true);
   blades.tube([dx*5.45,0,dz*5.45],[dx*5.84,0,dz*5.84],.22,lemon,true)
  }
 }
 tail.box(0,-.84,0,.1,1.68,.08,navy);tail.box(0,-.05,0,1.68,.1,.08,navy);
 hull.build(geoMat,group);
 const main=blades.build(geoMat,group),fin=tail.build(geoMat,group);
 main.position.y=1.72;fin.position.set(-6.09,1.28,.23);scene.add(group);
 return {group,main,fin}
}
// One pack and one pair of wings per scene, shared across runs.
let escapeRig;
function rescueFlyby(s,active){
 const t=s.rescueAge,visible=active&&t>=0&&t<3;
 if(visible&&!escapeRig.flight)escapeRig.flight=makeRescueFlight(scene);
 if(!escapeRig.flight)return;
 const {group,main,fin}=escapeRig.flight;
 group.visible=visible;if(!visible)return;
 // Sweep over the trail, bank toward the valley and climb out of frame.
 const p=t-1.35,lift=p*p,d=s.d+14+4*lift;
 group.position.set(s.x+12*p+8*p*lift,heightAt(d)+5.6+3.2*lift,-d);
 group.rotation.set(.08,-.39*p,-.06+.12*p);
 main.rotation.y=t*32;fin.rotation.z=-t*46
}
function updateEscape(s,active){
 const {pxh,portrait}=appearance;
 if(!escapeRig){if(!active)return;escapeRig=makeEscape({scene,shader,dust,smallDevice})}
 const {pack,wings,snow}=escapeRig,fade=clamp((s.t-s.exitAt)/1.15);
 const hunt=active&&(s.hunt||(fade<1?s.retreat:'')),exit=s.hunt?0:fade;
 rescueFlyby(s,active);
 const wash=active&&s.rescueAge<1.55;
 wings.visible=!!(active&&s.glide&&!s.eagle);snow.visible=hunt==='slide'||wash;
 if(wings.visible){
  wings.position.set(s.x,heightAt(s.d)+s.loft,-s.d);
  wings.rotation.set(.045*Math.sin(s.t*6),-s.yaw,-s.yaw*.76);
  wings.scale.x=(portrait?.58:1)*(.2+.8*smooth(0,.36,Math.min(4.4-s.glide,s.glide)))
 }
 if(snow.visible){
  const u=snow.material.uniforms,hit=s.fall&&s.gap<=0?1:0;
  snow.position.set(s.x,heightAt(s.d),-s.d);
  snow.rotation.x=Math.atan(slopeAt(s.d));
  u.tm.value=s.t%512;u.nearby.value=1-clamp(s.gap/36);
  u.hit.value=hit*(1-smooth(.07,.72,exit));
  u.width.value=clamp(cam.aspect/1.54,.36,1);
  u.opacity.value=(1-smooth(hit?.24:0,1,exit))*(s.hunt?smooth(0,.36,10.5-s.huntTime):1);
  if(wash){
   u.tm.value=s.rescueAge;u.nearby.value=.82;
   u.hit.value=.59*smooth(.94,0,s.rescueAge);
   u.opacity.value=.78*smooth(1.55,.2,s.rescueAge)
  }
  snow.children[0].material.uniforms.pixels.value=pxh
 }
 const incoming=active&&!hunt&&s.howlStage===journeyStage(s.d)?pursuitStart(s.howlStage)-legAt(s.d):Infinity;
 const approach=incoming>0&&incoming<43;
 for(const {group,legs,plume,side,shadow} of pack){
  shadow.visible=group.visible=hunt==='wolf'||approach;if(!group.visible)continue;
  const gait=(s.t+(s.freeze||0))*15+side,close=1-clamp(s.gap/36);
  const closing=approach?smooth(0,43,incoming):0;
  const x=s.x+side*(closing*10+(portrait?1.28:2.55)*(1.12-.43*close)+exit*exit*9);
  const d=s.d+closing*19-1.06+close*1.43+side*.42-exit*2.4+.28*Math.cos(gait*.18);
  shadow.position.set(x,heightAt(d)+.048,-d);shadow.rotation.set(Math.atan(slopeAt(d)),side*.29,0);
  group.scale.setScalar(.87*(approach?smooth(43,32,incoming):1));
  group.position.set(x,heightAt(d)+.038+.155*(1+Math.cos(gait)), -d);
  group.rotation.order='YXZ';group.rotation.set(0,PI/2+side*(.32-exit),-.11+.125*Math.sin(gait));
  plume.rotation.z=.23*Math.sin(gait+.55);plume.rotation.y=.22*Math.cos(gait);
  for(const {paw,k,front} of legs)paw.rotation.z=.83*front*Math.cos(gait+.37*k)+.14*front
 }
}

// Small interior set built once, only after the first actual visit. The
// windows look straight through to the current valley and the same sky.
let lodgeRoom;
function renderWayside(s,render,{showTerrain,changeHorizon,adventureVista,animateCrossings,mount,powder,sky}){
 const v=s.visit,tall=cam.aspect<1.1;
 showTerrain(s.d);changeHorizon(adventureVista(s.d),true);
 animateCrossings(s);
 const hidden=[];
 const hide=o=>{if(o?.visible){hidden.push(o);o.visible=false}};
 hide(mount);hide(powder);
 let focus,host,x,y,z;
 if(v.kind==='talk'){
  const {id,side}=v.choices[v.pick],d=v.at;
  focus=wildlife.find(o=>o.offer?.id===id&&o.f.d===d);
  if(focus){
   moveMeeting(focus,{...s,d:d-.1});
   hide(focus.flag);hide(focus.gift);hide(focus.local);
   host=meetHost(id,side);
   host.position.copy(focus.local.position);host.rotation.copy(focus.local.rotation);
   focus.root.add(host)
  }
  x=centerAt(d)+side*7.96+mountainX(d)-mountainX(s.d);y=heightAt(d);z=-d;
  cam.position.set(x-side*1.43,y+1.69,z+3.07);cam.lookAt(x,y+1.19,z);
  cam.fov=tall?67:43
 }else if(v.kind==='door'){
  x=lodgePorch(v.at);y=heightAt(v.at);z=-v.at;
  cam.position.set(x-5.55,y+2.19,z+4.91);
  cam.lookAt(x+1.7,y+2.08,z-6.1);cam.fov=tall?77:41
 }else{
  if(!lodgeRoom){lodgeRoom=makeLodgeRoom();scene.add(lodgeRoom)}
  for(const n of wildlife)if(n.lodge)hide(n.root);
  lodgeRoom.userData.loaf.visible=!v.bread;lodgeRoom.userData.tea.visible=!v.tea;
  x=s.x-6.7;y=heightAt(s.d)+3.15;z=-s.d+5;
  lodgeRoom.position.set(x,y,z);lodgeRoom.visible=true;
  const shift=tall?0:clamp((1.96-cam.aspect)*.43,0,.19);
  cam.position.set(x+.16-shift,y+1.69,z+3.35);cam.lookAt(x+.22-shift,y+1.39,z+1.4);cam.fov=tall?76:48
 }
 cam.updateProjectionMatrix();
 cam.projectionMatrix.elements[8]=tall?0:-.445;
 if(tall)cam.projectionMatrix.elements[9]=-.45;
 sky.position.copy(cam.position);
 try{render()}finally{
  if(host)focus.root.remove(host);
  if(lodgeRoom)lodgeRoom.visible=false;
  for(const o of hidden)o.visible=true
 }
}

return {projectSlope,updateEscape,renderWayside,paintVisitMenu,paintRoadSign,visitDetails,wayside,buildGuest,moveGuest,moveTrailGuest,alpineVista,moveVista,buildEpisode,moveEpisode,buildMeetings,moveMeeting,crossingArt,moveCrossing,splitSnow,divideMountain,passArt,ravine,expeditionArt,moveExpedition,railBridge,moveBridge,wildArt,wildBanks,moveWild,airDelivery}
}
