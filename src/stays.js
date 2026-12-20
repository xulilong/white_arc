// Install only with the terrain for adventure. The lobby needs to read a
// valid local reservation before it fetches those optional assets.
let lodgeSite,lodgeLane,lodgePorch,waysidePrompt,lodgeApproach,visitAction,visitChoice,settleAtRoadside,roadDirection,hutMenu;
function installStops(){
 ({lodgeSite,lodgeLane,lodgePorch,waysidePrompt,lodgeApproach,visitAction,visitChoice,settleAtRoadside,roadDirection,hutMenu}=whiteArcWayside({inAdventure:()=>matchType==='adventure',trailStories,
  mountainFolk,meeting,trailJob,takeErrand,journeyStage,quietSlope,stretch,legStart,legSpan,
  centerAt,halfAt,slopeAt,clamp,abs,smooth,approach,mix,resetSurges,bank,note,blank,
  courierStep,trekStep,canHeal,gain,departLodge,saveBreak}))
}
// Per-discipline suspend slot. Save the existing fork history and live
// timers, not scene meshes, input devices, the feature stream or a clip.
function savedLodge(){
 const p=save.hutStay,s=p?.ride,q=s?.errand;
 const count=n=>Number.isSafeInteger(n)&&n>=0;
 if(p?.version!==1||p.sport!==save.sport||!s||s.week!=null||s.finished||s.hearts<1||s.hearts>3||
  !Number.isInteger(s.hearts)||!count(p.seed)||p.seed>=4294967296||!count(s.d)||s.d<1600||
  s.speed!==0||s.stop!==true||s.lastLodge!==s.d||!count(s.healed)||s.healed>medLimit||
  !Number.isFinite(s.energy)||s.energy<0||s.energy>100||
  !Number.isFinite(p.xp)||!Number.isFinite(s.t)||!Number.isFinite(s.x)||s.visit?.kind!=='hut'||
  s.visit.at!==s.d||!count(s.visit.stage)||typeof s.visit.name!=='string'||!s.visit.name||
  !Array.isArray(p.residents)||!p.residents.every(count)||!Array.isArray(s.locals)||s.locals.length!==6||!s.locals.every(count)||
  q&&(!count(q.id)||q.id>=6||!count(q.lap)||!count(q.step)||typeof q.route!=='string'||!/^[LRS]+$/.test(q.route)||q.step>q.route.length)||
  !Array.isArray(p.roads)||!p.roads.every((r,i)=>r&&Number.isFinite(r.at)&&r.at<s.d&&
   (!i||r.at>p.roads[i-1].at)&&itinerariesByName[r.id]&&Array.isArray(r.land)&&r.land.length===6&&
   ['low','high','secret'].includes(r.lane)&&r.land.every(n=>count(n)&&n<12)&&
   [r.stage,r.key,r.grade,r.base,r.origin,r.drop].every(Number.isFinite)))return null;
 return p
}
function saveBreak(s){
 const v=s.visit;
 if(v?.kind!=='hut'||s.finished||s.week!=null||s.hearts<=0)return false;
 const replacing=!!savedLodge()&&!v.returning;
 if(replacing&&!v.confirm){
  v.confirm=true;v.message='已有另一趟存档，再点一次替换';return false
 }
 const prev=save.hutStay;
 const ride={...s,old:blank(),visit:{kind:'hut',stage:v.stage,at:v.at,name:v.name,tea:v.tea,bread:v.bread}};
 try{
  save.hutStay=JSON.parse(JSON.stringify({version:1,sport:save.sport,seed:journeySeed,
   residents:villageHistory,roads:trailHistory,xp:Math.max(0,save.xp-runStartXP),ride}));
  if(savedLodge()){commit();if(stored)return true}
 }catch{/* A corrupt snapshot must not destroy an earlier break. */}
 if(prev)save.hutStay=prev;else delete save.hutStay;
 v.message='保存失败，请检查本机空间后重试';v.confirm=false;return false
}
function restoreBreak(p,fromSolo){
 // Called after setTrack, before allocating terrain. Rebuild just the
 // current sliding window, even if the player stopped dozens of km out.
 const s=JSON.parse(JSON.stringify(p.ride));
 villageHistory=p.residents.slice();
 trailHistory.length=0;for(const r of p.roads)trailHistory.push(r);
 itineraries.clear();journeyNext=Math.max(0,journeyStage(s.d)-1);features=[];
 s.previousBest=Math.max(s.previousBest||0,save.bestAdventure||0);
 journeyFlag=s.previousBest>s.d?s.previousBest:0;
 extendJourney(s.d);
 s.fromSolo=!!fromSolo;s.visit.returning=true;s.old=blank();
 runStartXP=save.xp-p.xp;
 return s
}
function departLodge(s){
 const v=s.visit;
 if(!v||v.kind==='talk')return false;
 if(v.returning){
  // Consume on departure, not on preview or on coming back to the lobby.
  const previous=save.hutStay;
  delete save.hutStay;commit();
  if(!stored){
   save.hutStay=previous;v.message='无法写入存档，请检查空间后重试';return false
  }
 }
 s.visit=null;s.stop=false;s.speed=6;s.slip=0;s.yaw=-.13;s.old=blank();s.safe=Math.max(s.safe,1.1);
 note(s,'重新出发',s.errand?'继续委托　·　'+s.errand.name:'向左汇入主道',1.5);
 return true
}
