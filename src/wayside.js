function whiteArcWayside({inAdventure,trailStories,mountainFolk,meeting,trailJob,takeErrand,journeyStage,quietSlope,stretch,legStart,legSpan,
  centerAt,halfAt,slopeAt,clamp,abs,smooth,approach,mix,resetSurges,bank,note,blank,
  courierStep,trekStep,canHeal,gain,departLodge,saveBreak}){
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
// One safe valley in each group of twelve legs. This is deliberately
// independent of travelling guests, and always upstream of the train cue.
function lodgeSite(stage){
 if(stage<0||!stretch(stage).rest)return null;
 const span=legSpan(stage),at=legStart(stage)+(stage===4?160:Math.min(span-142,Math.round(span*.54)));
 return {stage,at,name:lodgeNames[Math.floor(stage/12)%lodgeNames.length]}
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
  foodNote:v.bread?'下站再补给':canHeal(s)?'恢复 1 颗心':s.energy<100?'冲刺能量 +40':'体力已满'}
}
function haveSnack(s,food){
 const v=s.visit;
 if(v?.kind!=='hut'||!['tea','bread'].includes(food)||v[food])return;
 v[food]=true;v.confirm=false;
 if(food==='bread'&&canHeal(s)){
  s.hearts++;s.healed++;s.heartAt=s.t;v.message='刚出炉的面包，恢复了 1 颗心'
 }else{
  const old=s.energy;
  gain(s,food==='tea'?30:40);
  v.message=(food==='tea'?'喝了杯热水':'吃了块面包')+(old===s.energy?'，歇一会儿吧':'　·　冲刺能量 +'+(s.energy-old))
 }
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
