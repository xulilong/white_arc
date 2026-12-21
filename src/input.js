const $=id=>document.getElementById(id),pressed=new Set(),hands=new Map();
let state=fresh(),mode='ready',previous='ready',clockT=0,acc=0,prior=0,lastGate=0,best=null,lost=false,readyTime=0,holdSpin=null,drawNow=true;
let panelOpen=false,slowTime=0,rushTap=false;
let startID=0,gateOffset=0;
function setupCourse(){
 const s=fresh();s.d=starts[startID];s.x=centerAt(s.d);s.section=startID;
 if(mapID===0&&startID===2)s.x+=.2;
 gateOffset=s.checked=gates.filter(g=>g.d<s.d).length;
 s.yaw=startID?Math.atan((centerAt(s.d+12)-centerAt(s.d))/12):0;
 if(mapID===0&&startID===2)note(s,'镜湖练习','中间是冰带，外侧压雪适合平花',2.7);
 return s
}
for(let b of document.querySelectorAll('#feelbar button'))b.onclick=()=>{feel=save.feel=Number(b.dataset.feel);commit();for(let a of document.querySelectorAll('#feelbar button'))a.classList.toggle('sel',a===b)};
let touchUI=smallDevice||innerWidth<=670;
document.body.classList.toggle('touch',touchUI);$('touch').hidden=!touchUI;
const key=k=>+pressed.has(k),strtime=t=>{
 const cs=Math.round(t*100+1e-8);
 if(cs<360000)return String(Math.floor(cs/6000)).padStart(2,'0')+':'+((cs%6000)/100).toFixed(2).padStart(5,'0');
 const h=Math.floor(cs/360000),days=Math.floor(h/24);
 return (days?days+' 天 ':'')+[h%24,Math.floor(cs/6000)%60,Math.floor(cs/100)%60].map(n=>String(n).padStart(2,'0')).join(':')
};
const ui=(id,text)=>{let el=$(id);if(el.textContent!==String(text))el.textContent=text};
const vis=(id,show)=>{if($(id).hidden===!!show)$(id).hidden=!show};
// Build these adventure controls with the engine, off the boot page.
$('run').insertAdjacentHTML('beforeend','<button id="roadStop" type="button" hidden><canvas id="roadSign" width="408" height="126"></canvas></button>');
document.body.insertAdjacentHTML('beforeend',`<div id="visitScene" tabindex="-1" role="dialog" aria-modal="true" hidden>
 <canvas id="visitPlate" aria-hidden="true"></canvas><div id="visitTargets"></div>
</div>`);
// HTML buttons own focus, keyboard activation and accessible names. The
// two editions draw their lettering and hit areas from the same layout.
let roadOffer='',lastRoadInk='';
function promptVisit(s){
 const p=waysidePrompt(s),el=$('roadStop');
 vis('roadStop',!!p);roadOffer=p?.[0]||'';
 if(!p)return '';
 const id=p.join('|')+touchUI;
 if(lastRoadInk!==id){
  const canvas=$('roadSign'),c=canvas.getContext('2d');
  c.setTransform(2,0,0,2,0,0);c.clearRect(0,0,204,63);paintRoadSign(c,p,touchUI);
  el.setAttribute('aria-label',p[1]+' '+p[2]+(p[3]>0?' '+p[3]+' 米':'')+(touchUI?'':'，回车键'));
  lastRoadInk=id
 }
 return roadDirection(p)
}
function roadTap(){
 if(mode!=='run'||!roadOffer||!visitAction(state,roadOffer))return;
 if(state.visit)openVisit();
 else{clearKeys();state.charging=0;promptVisit(state)}
}
$('roadStop').onclick=roadTap;
function openVisit(){
 if(!state.visit)return;
 flushSnow();previous='run';clearKeys();clearHeldTricks();
 mode='pause';acc=0;drawNow=true;heads();drawVisitPanel()
}
function visitSelect(key){
 if(mode!=='pause'||!state.visit)return;
 const action=visitChoice(state,key);
 if(action==='ride'){resume();return}
 if(action==='home'){leaveRun('home');return}
 if(action==='fresh'){rideStats.leave();startAdventure({fresh:true,fromSolo:state.fromSolo});return}
 drawNow=true;drawVisitPanel()
}
function drawVisitPanel(){
 const el=$('visitScene'),cv=$('visitPlate'),w=innerWidth,h=innerHeight,r=Math.min(devicePixelRatio||1,2);
 cv.width=Math.round(w*r);cv.height=Math.round(h*r);
 const g=cv.getContext('2d');g.scale(r,r);
 const safe=getComputedStyle(el),controls=$('visitTargets'),focus=document.activeElement?.id;
 controls.replaceChildren();
 const details=visitDetails(state);
 el.setAttribute('aria-label',[details.title,details.line,details.goal,details.route,details.prize].filter(Boolean).join('，'));
 paintVisitMenu(g,state,w,h,{left:Math.max(12,parseFloat(safe.paddingLeft)),top:Math.max(9,parseFloat(safe.paddingTop)),bottom:Math.max(11,parseFloat(safe.paddingBottom))},(key,label,x,y,width,height)=>{
  const btn=document.createElement('button');
  btn.type='button';btn.id='visit-'+key;btn.setAttribute('aria-label',label);
  btn.style.cssText='left:'+x+'px;top:'+y+'px;width:'+width+'px;height:'+height+'px';
  btn.onclick=()=>visitSelect(key);controls.append(btn)
 });
 if(focus?.startsWith('visit-')&&$(focus))$(focus).focus({preventScroll:true});
 else el.focus({preventScroll:true})
}
function visitKeys(e){
 if(e.metaKey||e.ctrlKey||e.altKey)return;
 const k=e.code,v=state.visit;
 if(k==='Tab'){
  e.preventDefault();const a=[...$('visitTargets').children],i=a.indexOf(document.activeElement);
  a[i<0?0:(i+a.length+(e.shiftKey?-1:1))%a.length]?.focus();return
 }
 if((k==='Enter'||k==='Space')&&$('visitTargets').contains(e.target)&&!e.repeat)return;
 e.preventDefault();if(e.repeat)return;
 if(k==='Escape'||k==='KeyP')visitSelect(v.kind==='talk'?'skip':v.returning?'save':'depart');
 if(k==='Enter')visitSelect(v.kind==='talk'?'accept':v.kind==='door'?'enter':'depart');
 if(k==='ArrowLeft'||k==='ArrowRight')visitSelect(k==='ArrowLeft'?'person0':'person1')
}
let tapBalance=null,trickTap=0;
const pressKeys=new Map();
function clearKeys(){
 rushTap=false;trickTap=0;pressed.clear();hands.clear();pressKeys.clear();tapBalance=popTap=null;holdSpin=null
}
// Only infer edges from the steering thumb. Keyboard and classic controls
// keep independent steering and edge inputs, including simultaneous touches.
function steerThumb(u,k,s){
 steerPad(u,k,save.manualEdge?null:s.t);
 if(save.manualEdge)return;
 const side=sg(u.x),a=abs(u.x);
 k.skid=k.y>(k.skid?.25:.36+.07*a);
 k.side=!k.braking&&!k.skid&&a>(k.side===side?.135:.265)?side:0;
 if(s.air&&!s.glide){
  // An approach turn is not a second spin command. Re-centering, crossing
  // over or deliberately changing pressure gives the thumb control again.
  if(k.approachX && (u.x*k.approachX<=0||a<.12||abs(u.x-k.approachX)>.25))k.approachX=0;
  if(k.approachX)u.x=0;
 }else k.approachX=a>.14?u.x:0;
 if(k.side&&!s.air&&!s.foot&&!s.onBox&&!s.delay&&!s.impact&&!s.fall&&!s.blocked&&!s.stop&&!s.autoTurn)u.edge=true
}
// The same thumb travel selects a trick regardless of the displayed button size.
// Crossing a notch deliberately sets the rotation. Small tremors cannot undo it.
const spinStops=[.22,.73,1.19,1.62,2.28],spinTurns=[0,.5,1,1.5,2,3];
// Match a marker to each real drag interval. The last interval has no
// outer edge. Its marker sits just past the final notch, clear of jitter.
function turnPath(s,k,i,demo){
 if((i!==8&&i!==5)||s.drillMiss||s.drillWon!=null||s.fall)return;
 const ramp=i===8,goal=ramp?spinTarget:1;
 const j=spinTurns.indexOf(goal),a=spinStops[j-1],reach=(a+(spinStops[j]??a+.42))*.5;
 const direction=k&&abs(k.x)>.1?sg(k.x):save.swap?1:-1;
 const age=s.airtime-s.air,off=s.air>0;
 if(off&&(!ramp||!s.spinLock||(!demo&&!k)||demo&&age>.8))return;
 if(!off&&(ramp&&(s.airs||!s.charging&&s.d<14&&!demo)||!ramp&&s.airs&&!s.charging))return;
 const t=s.t-(ramp?1.15:0);
 const dist=demo?reach*smooth(0,ramp?.64:.36,t):k?abs(k.x):0;
 const picked=off?spinTurns.indexOf(abs(s.spin)):demo?spinStops.filter(v=>dist>=v).length:k?.notch||0;
 const ready=picked===j&&!k?.flip;
 const release=off||(!ramp&&ready&&s.charging>=.599);
 const msg=release?'现在松手！':k?.flip?'保持水平横拖':ready?(ramp?'停在这里 · 别松手':'停住 · 等蓄满'):
  picked>j?'拖过了 · 往回收':(direction<0?'← ':'→ ')+(picked?'继续横拖':'按住跳，拖到黄圈');
 return {reach,direction,dist,picked,ready,release,msg,j}
}
function aimJump(k){
 const a=abs(k.x);
 let i=k.notch||0;
 while(i<5&&a>=spinStops[i])i++;
 while(i&&a<spinStops[i-1]-.07)i--;
 k.notch=i;k.spin=spinTurns[i]*sg(k.x);
 k.flip=abs(k.y)>(k.flip?.55:.68)?sg(k.y):0
}
let popTap=null;
function releaseJump(k){
 if(state.air||state.fall||state.stop||state.blocked||state.jumpLatch||state.impact||state.onBox||state.delay||state.speed<=1.7)return;
 // Keep a down/up pair between two frames. A tap only gets minimum pop,
 // never a full charge. Holding and releasing stays frame accurate.
 popTap=k
}
function readJump(u,s){
 if(!popTap)return;
 if(u.jump||u.load||u.y>=.6||s.fall||s.air||s.stop||s.blocked||s.impact||s.jumpLatch||s.onBox||s.delay||s.speed<=1.7){
  popTap=null;return
 }
 u.spin=popTap.spin;u.invert=popTap.flip;
 u.jump=s.charging<.15||s.spin!==u.spin
}
function edgeCaption(s){
 const label=alpineMode?(s.edge<0?'右外板 ':'左外板 '):(s.edge*leadSign*(s.stance%2?-1:1)<0?'前刃 ':'后刃 ');
 return label+Math.round(abs(s.edge)*63)+'°'
}
function ridingCue(s,u){
 if(s.air||s.foot||s.charging||s.fall||s.impact||s.onBox||s.stop||s.glide)return '';
 if(u.y>=.6)return alpineMode&&skiWedge(s)>.5?'犁式制动':'刹停';
 if(s.beats>=3&&s.t-s.beatAt<.79)return (s.rhythm===1?'滚刃':'搓雪小回转')+' ×'+s.beats;
 if(u.edge&&abs(s.edge)>.12)return edgeCaption(s);
 return !u.edge&&abs(s.slip)>.27?'搓雪':''
}
function jumpReadout(s,u){
 if((s.bellGate||s.fieldActive)&&s.charging&&!s.air){
  const cue=trailStories?.jumpCue(s);
  if(cue)return cue
 }
 if(s.air){
  if(s.takeoff>.05&&s.spinLock&&u.jump&&s.air>.4)return '已飞出 · 现在松手';
  const miss=abs(s.angle);
  if(miss>15)return (s.angle>0?'← 左修 ':'右修 → ')+Math.round(miss)+'°';
  if(u.grab)return s.air<=.32?'松开抓板':s.grabTime>.23?'抓板完成':'抓板中';
  if(s.air<.29)return '对准落点';
  const target=Math.round(abs(s.yawSpin+s.rate*s.air-s.spinStart)/PI)*180;
  return (s.somersault?flipName(s.somersault)+' ':'')+(target?target+'°':s.somersault?'':'按住花式抓板')
 }
 const spin=abs(u.spin),dir=u.spin<0?'←':'→';
 const type=u.invert?flipName(u.invert):'';
 const turn=spin?dir+spin*360+'°':'';
 if(!type){
  if(matchType==='adventure'&&boardCue(s)==='release')return '现在松手跳过';
  const ramp=features.find(f=>f.kind==='jump'&&f.d>=s.d&&f.d-s.d<Math.max(22,s.speed*1.8)&&abs(f.x-s.x)<f.r);
  if(ramp||s.lipLift||s.firstSlide?.lip)return (turn?turn+' · ':'')+(spin>1.5&&ramp?.height<=1.4?'小台最多 540°':'按住到飞出');
  if(spin&&spin<=1)return turn+(s.charging>=.599?' · 现在松手':' · 蓄满再松')
 }
 if(type||turn)return type+turn+((type||spin>1.5)&&s.lipLift<=1.4?' · 大跳台':spin>1&&!s.lipLift?' · 跳台':'');
 return s.charging>=.599?'蓄满 · 松手跳':'蓄力 '+Math.round(s.charging/.6*100)+'%'
}
function pressUnavailable(s,u){
 if(s.fall)return '起身后再压板';
 if(s.air)return '落稳后再压板';
 if(s.speed<=1.8||s.stop)return '先起滑，再压板';
 if(u.y>=.6)return '先松开刹车';
 if(u.jump||s.charging)return '先结束起跳';
 if(s.blocked)return '松开动作键，再压板';
 return ''
}
function beginBalance(dir){
 tapBalance=null;
 const warning=pressUnavailable(state,input());
 if(warning&&!state.fall)note(state,'暂时无法压板',warning,.9);
 return {dir,began:state.t,warning}
}
function endBalance(k){
 if(mode!=='run'||k.grab||k.warning||state.fall||state.air||state.flipHold||state.speed<=1.8)return;
 // A single tap should show a whole balance pose, even between render frames.
 const active=state.foot===k.dir?state.pressT:0;
 if(state.t-k.began<.40&&active<.40){
  tapBalance={dir:k.dir,until:state.t+.81-active};
 }
}
// Decide once per contact. Vertical presses can still be steered sideways
// after planting. A horizontal flick commits exactly one directed half-turn.
function startStyle(k){
 tapBalance=null;k.began=state.t;k.aerial=state.air>0
}
function steerStyle(k){
 if(k.turn||k.dir||k.grab||state.fall)return;
 const x=abs(k.x),y=abs(k.y);
 if(Math.max(x,y)<.17)return;
 if(x>y){
  k.turn=sg(k.x);trickTap=k.turn
 }else if(k.aerial||state.air)k.grab=true;
 else Object.assign(k,beginBalance(k.y<0?1:-1))
}
function styleGrab(k){
 return state.air>0&&!k.turn&&!k.dir&&(k.grab||k.aerial&&state.t-k.began>=.12)
}
function finishStyle(k){
 if(k.dir){endBalance(k);return}
 if(k.turn||k.grab||mode!=='run'||state.fall||!!state.air!==k.aerial)return;
 if(state.t-k.began<(k.aerial?.12:.42))trickTap=sg([...hands.values()].find(h=>h.id==='pad')?.x||1)
}
function styleLabel(s,held){
 const turn=held?.turn||s.autoTurn;
 if(turn)return turn<0?'左转':'右转';
 if(s.air)return '抓板';
 const foot=held?.dir||s.foot;
 return foot>0?'板头':foot<0?'板尾':'花式'
}
// Clamp the visible cap only. The finger can keep travelling past the rim
// for multi-turn jumps or cross over a neighbour without transferring input.
function trickCap(held,demo,jump){
 let x=0,y=0;
 if(held){x=held.x;y=held.y}
 else if(demo){
  if(jump&&demo.jump){x=demo.spin;y=demo.invert}
  if(!jump&&demo.load){x=demo.x;y=x?0:-demo.load}
 }
 const reach=.4/Math.max(jump?.74:.43,Math.hypot(x,y));
 return {x:x*reach,y:y*reach}
}
function jumpLabel(s,down,cue){
 if(cue==='release')return '松手';
 if(!s.air&&(down||cue==='hold'))return s.charging>=.599?'蓄满':'蓄力';
 return '跳'
}
function input(){
 let u=blank();u.boost=rushTap;u.trick=trickTap;
 u.x=(key('KeyD')||key('ArrowRight'))-(key('KeyA')||key('ArrowLeft'));
 u.y=(key('KeyS')||key('ArrowDown'))-(key('KeyW')||key('ArrowUp'));
 u.load=(key('KeyV')-key('KeyB'))*(key('KeyF')?1:.72);
 u.edge=!!(key('ShiftLeft')||key('ShiftRight'));u.jump=!!key('Space');u.grab=!!key('KeyG');
 if(key('KeyX'))u.x*=.36;
 u.spin=clamp(key('KeyC')-key('KeyZ')+.5*(key('KeyE')-key('KeyQ')),-1,1);
 if(u.edge&&u.spin)u.spin+=sg(u.spin)*(key('KeyE')&&key('KeyC')||key('KeyQ')&&key('KeyZ')?2:1);
 u.invert=key('KeyO')-key('KeyI');
 let swipe=0;
 for(let k of hands.values()){
  if(k.id==='pad')steerThumb(u,k,state);
  // Sliding the edge thumb onto the charged button releases the edge for one tick.
  if(k.id==='edge')u.edge=!(rushTap&&k.boostSent&&state.releaseTime>0);
  if(k.id==='butter'){
   if(styleGrab(k))u.grab=true;
   else if(k.dir&&!k.warning){u.load=k.dir*.72;if(abs(k.x)>.42)swipe=sg(k.x)}
  }
  if(k.id==='jump'){u.jump=true;u.spin=k.spin||0;u.invert=k.flip||0}
 }
 if(swipe&&!u.x)u.x=swipe;
 if(tapBalance){
  if(state.t>=tapBalance.until||u.load||u.jump||u.boost||pressUnavailable(state,u))tapBalance=null;
  else{u.load=tapBalance.dir*.72;u.balanceOnly=true}
 }
 readJump(u,state);
 if(u.jump||u.load||u.trick||u.grab||u.y>=.6)u.edge=false;
 return u;
}
function finger(e){
 let id=e.currentTarget.id;if(mode!=='run'||e.button>0)return;
 e.preventDefault();if([...hands.values()].some(k=>k.id===id))return;
 if(id==='edge')tapBalance=null;
 // Preserve the original swipe lengths as the two caps now share a base size.
 const b=e.currentTarget.getBoundingClientRect();
 const r=b.width*(id==='pad'?.38:id==='jump'?(save.manualEdge?.655:.553):id==='butter'?.76:.85);
 let k={id,x0:id==='pad'?b.x+b.width/2:e.clientX,y0:id==='pad'?b.y+b.height/2:e.clientY,r,x:0,y:0};
 if(id==='jump')k.start=(k.x0-b.x)/b.width-.5;
 if(id==='butter')startStyle(k);
 hands.set(e.pointerId,k);
 if(e.currentTarget.setPointerCapture)e.currentTarget.setPointerCapture(e.pointerId);
 drag(e)
}
function drag(e){
 let k=hands.get(e.pointerId);if(!k)return;
 k.x=k.id==='jump'?(e.clientX-k.x0)/k.r:clamp((e.clientX-k.x0)/k.r,-1,1);k.y=clamp((e.clientY-k.y0)/k.r,-1,1);
 // Pointer capture keeps a thumb moving from the edge button on this handler.
 if(k.id==='edge'&&!k.boostSent&&state.energy===100&&(e.type==='pointermove'||e.type==='pointerup')){
  const b=$('charge').getBoundingClientRect();
  if(Math.hypot(e.clientX-b.x-b.width/2,e.clientY-b.y-b.height/2)<=b.width*.52){
   requestBoost();k.boostSent=rushTap
  }
 }
 if(k.id==='jump')aimJump(k);
 if(k.id==='butter')steerStyle(k)
}
function release(e){
 if(e.type==='lostpointercapture'&&e.target!==e.currentTarget)return;
 let k=hands.get(e.pointerId);if(!k)return;
 if(e.type==='pointercancel'||e.type==='lostpointercapture'){
  if(k.id==='jump'){state.charging=0;popTap=null}
  if(k.id==='butter'){tapBalance=null;if(k.turn)trickTap=0;state.foot=0;state.plant=0;state.pivot=0;state.flipHold=false}
 }else{
  drag(e);
  if(k.id==='jump')releaseJump(k);
  if(k.id==='butter')finishStyle(k)
 }
 hands.delete(e.pointerId)
}
for(let id of ['pad','edge','jump','butter']){let e=$(id);e.onpointerdown=finger;e.onpointermove=drag;e.onpointerup=release;e.onpointercancel=release;e.onlostpointercapture=release;e.oncontextmenu=()=>false}
function balanceDown(code){pressKeys.set(code,beginBalance(code==='KeyV'?1:-1))}
function balanceUp(code){const k=pressKeys.get(code);if(k){pressKeys.delete(code);endBalance(k)}pressed.delete(code)}
function heads(){
 vis('visitScene',mode==='pause'&&!!state.visit);
 if(mode!=='run'||matchType!=='adventure'){roadOffer='';vis('roadStop',false)}
 document.body.classList.toggle('hunting',mode==='run'&&matchType==='adventure');vis('netNames',mode==='run'&&isRace());
 const ready=mode==='ready',preview=mode==='help';
 document.body.classList.toggle('practicing',mode==='run'&&state.practiceIndex!=null);
 vis('drillGo',false);
 const first=mode==='run'&&!!state.firstSlide;
 document.body.classList.toggle('firstRide',first);document.body.classList.toggle('firstJump',first&&!!state.firstSlide.lip);vis('skipFirst',first);
 if(ready)touchUI=smallDevice||innerWidth<=670;
 document.body.classList.toggle('teaching',preview);
 document.body.classList.remove('coaching');
 pointHands(null);vis('coachLive',false);showHands(preview?coach.touch:touchUI);
 if(ready)useHD();
 vis('hub',ready&&screenMode==='home');vis('boutique',ready&&screenMode==='shop');vis('fitting',ready&&screenMode==='fit');
 vis('prefs',ready&&screenMode!=='fit');vis('phone',ready&&canScan());vis('run',mode==='run'||preview);vis('race',mode==='run');vis('veil',mode==='pause'&&!state.visit);vis('academy',mode==='help');
 vis('finishScreen',mode==='finish'||mode==='netwait');
 vis('lastHit',mode==='lastHit');
 document.body.classList.toggle('racing',mode==='run'&&isRace());vis('help',!(online()&&mode==='run'));vis('pause',mode==='run');$('pause').setAttribute('aria-label',online()?'退出比赛':'暂停');vis('view',mode==='run');vis('hud',mode==='run'||preview||(ready&&screenMode!=='shop'));syncAudio();
}
// Keep one pose per physics tick, including both ends of the 20 s interval.
let clip=[],clipHead=0,replayMode='pause',cursor=0,rolling=false,repaint=false,reviewRate=1;
const clipCapacity=Math.round(20/DT)+1;
const poseKeys='t d x yaw yawSpin slip edge skiArc drive speed jolt boostFX grab loft lipLift rampPitch low danger railBalance switchF tuck turnLoad rollOver press pivot stumble angle landing'.split(' ');
const poseFlags='trailMemory starVisit foxVisit branch bellStage bellGate bellPaid fieldStage fieldActive fieldHits fieldPaid postFlight reunion week air airtime spinStart takeoff stance fall fallDir fallSide charging foot onBox impact heat yieldAt yieldSide powder ice warning tactic why somersault flipAt gap hunt retreat exitAt glide eagle freeze rockD rockDone stop wave onTrain visitor classOrigin classAt classPace rideLift releaseAt releaseX trainPass sightStage sightStart sight chime towing thermal foxSaved debris fracture monkey pbFlash shutter waveTime soundKey soundAt howlStage previousBest'.split(' ');
// A marked pose stays immutable while the ring wraps. Only one winning
// sequence and its local course features survive, even on an endless ride.
let focusReel=null,tailReel=null;
// Wait for the landing/runout before pinning the ring. Early moments
// borrow more footage after the event, late ones borrow from the approach.
function pinHighlight(){
 const shot=focusReel;
 if(!shot||shot.frames)return;
 shot.frames=Array.from({length:clip.length},(_,i)=>atPose(i));
 for(const pose of shot.frames)pose.protectedAt=shot.at;
 shot.terrain=features.slice()
}
function keepHighlight(s){
 if(s.starAt!==focusReel?.at){
  focusReel={at:s.starAt,d:s.d,title:s.starName,shot:s.starShot,until:s.starAt+(s.starShot==='jump'?11:8)}
 }
 if(s.finished||clip.length===clipCapacity&&s.t+DT*.5>=focusReel.until)pinHighlight()
}
// A rescue starts a new continuous recording. Prefer the longer ending
// when the saved highlight from before the rescue is shorter than 15 s.
function preferHighlight(){
 const n=focusReel?.frames?.length;
 return !!focusReel&&(!n||(n-1)*DT>=15||n>=clip.length)
}
function chooseHighlight(enabled){
 if(enabled&&!tailReel&&focusReel){
  pinHighlight();
  tailReel={clip,head:clipHead,terrain:features};
  clip=focusReel.frames;clipHead=0;features=focusReel.terrain;
 }else if(!enabled&&tailReel){
  clip=tailReel.clip;clipHead=tailReel.head;features=tailReel.terrain;tailReel=null
 }else return;
 // Recreate the same streamed section when the moment is kilometres behind.
 cursor=0;rolling=true;reviewRate=1;clearParticles();rebuild()
}
function remember(s){
 if(online())return;
 if(s.rescueReady||s.firstSlide&&(!s.t||clip[(clipHead+clipCapacity-1)%clipCapacity]?.t===s.t))return;
 if(!clip.length&&!s.rescueLedger)focusReel=tailReel=null;
 if(focusReel&&clip[clipHead]?.protectedAt===focusReel.at)clip[clipHead]=null;
 const f=clip[clipHead]??(clip[clipHead]={});
 for(const k of poseKeys)f[k]=s[k];
 for(const k of poseFlags)f[k]=s[k];
 f.carryingMail=!!s.errand;
 clipHead=(clipHead+1)%clipCapacity;
 if(s.speed>7&&clipHead%30===0)scenicMoment(s);
 if(s.starAt)keepHighlight(s)
}
const atPose=i=>clip[(clipHead+i)%clip.length];
function replayPose(pos){
 const i=Math.floor(pos),a=atPose(i),b=atPose(Math.min(i+1,clip.length-1)),f=pos-i;
 const s={...(f<.5?a:b)};
 for(const k of poseKeys)s[k]=mix(a[k],b[k],f);
 // A fresh edge starts a countdown. Interpolating up to its start
 // would play a whole compression in the gap between two ticks.
 if(b.rollOver>a.rollOver)s.rollOver=a.rollOver;
 if(a.air&&b.air)s.air=mix(a.air,b.air,f);
 if(a.fall&&b.fall)s.fall=mix(a.fall,b.fall,f);
 return s
}
function watch(){
 if(!clip.length)return;
 replayMode=mode;mode='review';hideOpponents();cursor=0;rolling=true;repaint=true;clearParticles();heads();vis('review',true);
 const highlights=!!focusReel&&(replayMode==='finish'||!!focusReel.frames&&preferHighlight());
 vis('bestMoment',highlights);vis('lastPart',highlights);vis('ordinaryReview',!highlights);
 if(highlights)selectClip(preferHighlight());
 ui('revStatus','');
 vis('saveClip',!!(renderer.domElement?.captureStream&&globalThis.MediaRecorder));
 prior=0;reviewRate=1;ui('reviewRate','1×');ui('playback','暂停');
}
function selectClip(star){
 if(webVideo)return;
 chooseHighlight(star);repaint=true;prior=0;
 $('bestMoment').classList.toggle('current',star);$('lastPart').classList.toggle('current',!star);
 ui('bestMoment','★ '+focusReel.title);ui('playback','暂停');ui('reviewRate','1×');syncAudio()
}
$('bestMoment').onclick=()=>selectClip(true);
$('lastPart').onclick=()=>selectClip(false);
function leaveReview(){
 finishVideo(true);chooseHighlight(false);
 vis('review',false);mode=replayMode;heads();drawNow=true;clearParticles()
}
$('live').onclick=leaveReview;$('reviewBtn').onclick=watch;
$('reviewRate').onclick=()=>{if(webVideo)return;reviewRate=reviewRate===.25?1:reviewRate/2;ui('reviewRate',reviewRate+'×')};
$('playback').onclick=()=>{if(webVideo)return;if(cursor>=clip.length-1){cursor=0;repaint=true;clearParticles()}rolling=!rolling;ui('playback',rolling?'暂停':'播放');syncAudio()};
$('rewind').onclick=()=>{if(webVideo)return;cursor=0;rolling=true;repaint=true;clearParticles();ui('playback','暂停');syncAudio()};
$('scrub').oninput=e=>{if(webVideo)return;cursor=+e.target.value/1000*(clip.length-1);rolling=false;repaint=true;ui('playback','播放');clearParticles();syncAudio()};
// Browser recording is opt-in. Capture just the renderer and the game's
// audio bus, with no microphone, UI, network transfer or automatic sharing.
let webVideo=null;
function finishVideo(cancel){
 const r=webVideo;if(!r)return;
 r.cancel=r.cancel||cancel;
 if(r.stopping)return;
 r.stopping=true;
 if(r.recorder?.state==='recording'){try{r.recorder.stop()}catch{r.error=true;r.release()}}
 else r.release()
}
$('saveClip').onclick=()=>{
 if(webVideo){finishVideo(true);return}
 if((clip.length-1)*DT<1){ui('revStatus','片段不足 1 秒');return}
 const r=webVideo={pieces:[],label:tailReel?focusReel.title:'动作回看'};
 r.release=()=>{
  if(r.released)return;
  r.released=true;clearTimeout(r.deadline);
  if(r.dest){
   audio.output.disconnect(r.dest);
   for(const track of r.dest.stream.getTracks())track.stop()
  }
  for(const track of r.stream?.getTracks()||[])track.stop();
  if(webVideo!==r)return;
  webVideo=null;ui('saveClip','保存视频');$('review').classList.remove('recording');
  ui('revStatus',r.error?'录制未完成':r.cancel?'已取消':'已生成 · 查看浏览器下载')
 };
 try{
  const fmt=['video/mp4;codecs=avc1.42E01E,mp4a.40.2','video/mp4','video/webm;codecs=vp8,opus','video/webm'].find(t=>MediaRecorder.isTypeSupported(t));
  r.stream=renderer.domElement.captureStream(30);
  if(save.audio&&audio?.output&&audio.c.createMediaStreamDestination){
   r.dest=audio.c.createMediaStreamDestination();audio.output.connect(r.dest);
   r.stream.addTrack(r.dest.stream.getAudioTracks()[0])
  }
  const rec=r.recorder=new MediaRecorder(r.stream,{...(fmt?{mimeType:fmt}:{}),videoBitsPerSecond:6000000});
  rec.ondataavailable=e=>{if(e.data.size)r.pieces.push(e.data)};
  rec.onerror=()=>{r.error=true;finishVideo(true)};
  rec.onstop=()=>{
   if(!r.cancel&&!r.error&&r.pieces.length){
    const type=rec.mimeType||fmt||'video/webm',link=document.createElement('a');
    link.download='白弧-'+r.label+'-'+Date.now()+(type.includes('mp4')?'.mp4':'.webm');
    link.href=URL.createObjectURL(new Blob(r.pieces,{type}));link.click();
    setTimeout(()=>URL.revokeObjectURL(link.href),30000)
   }else if(!r.cancel)r.error=true;
   r.release()
  };
  reviewRate=1;cursor=0;rolling=repaint=true;prior=0;clearParticles();syncAudio();
  ui('saveClip','取消录制');ui('revStatus','录制中');ui('reviewRate','1×');ui('playback','暂停');
  $('review').classList.add('recording');rec.start();
  r.deadline=setTimeout(()=>{r.error=true;finishVideo(true)},45000)
 }catch{r.error=true;r.release()}
};
function adaptQuality(dt){
 if(save.detail!=='auto'||resolution<=.64)return;
 slowTime=Math.max(0,slowTime+(dt>.029?dt:-dt*.72));
 if(slowTime>1.12){slowTime=0;resolution=Math.max(.63,resolution-.125);resize()}
}
function drawReview(dt){
 if(!rolling&&!repaint)return;
 if(rolling&&!repaint&&!webVideo)adaptQuality(dt);
 const last=clip.length-1,elapsed=rolling&&!repaint?dt*reviewRate:0;
 cursor=Math.min(last,cursor+elapsed/DT);
 const s=replayPose(cursor);
 if(cursor>=last){rolling=false;ui('playback','播放');syncAudio()}else if(rolling)updateAudio(s);
 $('scrub').value=1000*cursor/(last||1);
 $('scrub').style.setProperty('--played',100*cursor/(last||1)+'%');
 ui('revTime',(cursor*DT).toFixed(1)+' / '+(last*DT).toFixed(1)+' s');
 if(webVideo)ui('revStatus','录制中 · '+Math.ceil((last-cursor)*DT)+' s');
 if(!webVideo)ui('revStatus',s.fall?s.why:s.impact?'松刃回中 · 救回平衡':s.warning||s.tactic);
 clockT+=elapsed;
 cameraFollow(s,elapsed,'review',repaint);animatePlayer(s,repaint?.28:elapsed,false);snowFX(s,elapsed,false);
 renderer.render(scene,cam);repaint=false;
 if(webVideo&&cursor>=last)finishVideo(false)
}
function play(computer=false,introRace=false,drillIndex=null){
 if(!online()&&!canRide(mapID))return;
 flushSnow();
 if(matchType==='race'&&computer!==true){menuSolo();return}
 if(online()&&!multi.room)return;
 if(waitForMoves(()=>play(computer,introRace,drillIndex)))return;
 let stay=null;
 if(matchType==='adventure'){
  const choice=adventureChoice;
  if(choice.resumeBreak&&!choice.weekly)stay=savedLodge();
  choice.resumeBreak=false;
  choice.week=choice.weekly?snowWeek():null;
  choice.best=choice.weekly?weeklyResults(choice.week).best?.d||0:save.bestAdventure||0;
  journeySeed=stay?stay.seed:choice.weekly?weekSeed(choice.week):Math.floor(Math.random()*4294967296);
  setTrack(1);
  journeyFlag=choice.best;
  if(journeyFlag&&journeyFlag<=600)plantFlag();
  if(!stay)rebuild();refreshCourseHUD()
 }
 practiceDrill=null;settled=null;runStartXP=save.xp;lesson=matchType==='school'?save.checkpoint:0;lessonEnd=0;lessonPhase=0;gatePenalty=0;ranking=1;rivals=[];hideOpponents();
 if(matchType==='race')makeRivals(++raceHeat,introRace);vis('charge',true);vis('gateCue',isRace());vis('rushFX',false);
 if(matchType==='school'&&features.length&&lesson!==4){setTrack(1);rebuild()}
 clip=[];clipHead=0;initAudio();clearKeys();state=setupCourse();
 if(matchType==='adventure'){
  const {week,best}=adventureChoice;
  Object.assign(state,{week,previousBest:best,fromSolo:!!adventureChoice.fromSolo});
  if(stay){state=restoreBreak(stay,adventureChoice.fromSolo);rebuild(false,false,state.d)}
  else trailStories?.begin(state,save.expedition);
  ui('runBest',bestText(state))
 }

 if(matchType==='clinic'||(matchType==='free'&&drillIndex!=null)){
  prepareDrill(state,drillIndex??(bigLesson?9:8));
 }
 if(matchType==='school')prepareSchool(state);
 if(matchType==='race'){state.heat=raceHeat;state.introRace=introRace;state.splits=[]}
 if(matchType!=='adventure')changeHorizon(sectorOf(mapID));
 rideStats.start(state,matchType,mapID);
 clearParticles();drawNow=true;mode='run';acc=0;prior=performance.now();lastGate=0;navTo('slope');if(stay)openVisit();else pulse(450,.18,.056)}
function leaveRun(target=runDestination(),id=mapID){
 if(online())return;
 rideStats.leave();
 if(target==='clinic'&&state?.practiceIndex!=null)coach.index=state.practiceIndex;
 flushSnow();hideOpponents();clearKeys();clearParticles();
 clip=[];clipHead=0;practiceDrill=null;pausedPose=null;rivals=[];
 mode='ready';startID=0;
 if(typeof changeHorizon==='function')changeHorizon(-1);
 if(matchType==='school')matchType='free';
 if(matchType==='clinic'||matchType==='adventure'){matchType='free';setMap(1)}
 state=setupCourse();navTo('home');
 if(target==='clinic')openGuide();
 if(['race','career','adventure'].includes(target)){soloIndex=['race','career','adventure'].indexOf(target);menuSolo()}
 if(target==='free'||target==='career')openTrails(target,id)
}
function restartRun(){play(true,mode!=='finish'&&!!state.introRace,state.practiceIndex)}
function resume(){
 if(mode==='finish'){
  if(state.firstSlide&&lesson===firstMoves.length||state.advanced&&lesson===lessons.length){startAdventure();return}
  if(matchType==='school'&&lesson===lessons.length){
   matchType='race';setMap(1);play(true,true);return
  }
  if(matchType==='race'&&state.nextTrack!=null&&canRide(state.nextTrack)){
   setMap(state.nextTrack);play(true);return
  }
  if(matchType==='free'&&state.transfer!=null){setMap(state.transfer);play(true);return}
  const next=matchType==='career'?nextChapter():null;
  if(next!==null)leaveRun('career',next);else play(true);
  return
 }
 if(previous==='ready'){leaveRun('home');return}
 clearKeys();mode='run';drawNow=true;acc=0;prior=performance.now();heads();initAudio()
}
function clearHeldTricks(){
 state.autoTurn=state.half=0;state.yawSpin=state.stance*PI;state.charging=0;state.foot=0;state.pivot=0;state.plant=0;state.flipHold=false;state.old=blank()
}
function overlay(view){
 flushSnow();
 if(online()){if(mode==='run')netQuit(true);return}
 if(mode!=='pause')previous=mode;
 if(view==='pause')pausedPose={...state};
 if(previous==='run')clearHeldTricks();
 clearKeys();mode=view;heads();
 if(view==='finish'){showFinish(state);return}
 showPause(state)
}
function changeView(){lens=(lens+1)%3;note(state,['跟随视角','远景视角','低机位'][lens],'',.74)}
$('skipFirst').onclick=()=>leaveRun('home');
$('sound').onclick=toggleAudio;$('pause').onclick=()=>overlay('pause');$('help').onclick=$('pauseGuide').onclick=openGuide;$('view').onclick=changeView;
$('continue').onclick=resume;$('back').onclick=()=>leaveRun();$('pauseHome').onclick=()=>leaveRun('home');
const keysValid='Space Enter KeyJ KeyK KeyL KeyI KeyO ShiftLeft ShiftRight KeyA KeyD KeyW KeyS ArrowUp ArrowDown ArrowLeft ArrowRight KeyE KeyQ KeyC KeyZ KeyV KeyB KeyX KeyF KeyG KeyP KeyM KeyH KeyR Escape Tab'.split(' ');
window.addEventListener('keydown',e=>{
 let k=e.code;
 if(!$('boot').hidden)return;
 if(e.target===$('skipFirst')&&(k==='Space'||k==='Enter'))return;
 if(k==='KeyM'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.target.matches?.('input:not([type="range"]),textarea,[contenteditable="true"]')){
  e.preventDefault();if(!e.repeat)toggleAudio();return
 }
 if($('trailMap').open||$('journeyDesk').open)return;
 if(online()&&!$('netExit').hidden){if(k==='Escape'||k==='KeyP')netQuit(false);return}
 if(screenMode==='shop'&&mode==='ready'){shopKey(e);return}
 if(screenMode==='fit'&&mode==='ready'){if(k==='Escape'&&identityReview)openStep(0);else if(k==='Escape'&&save.joined)$('cancelFit').click();else if(kitTab)rackKey(e);return}
 if(panelOpen){if(k==='Escape')backPanel();else if(multi.view==='solo')soloKey(e);else if(multi.view==='rules'||multi.view==='soloRules')briefKey(e);return}
 if(mode==='help'&&!guideKey(e))return;
 if(mode==='pause'){if(state.visit)visitKeys(e);else pauseKeys(e);return}
 if(mode==='finish'||mode==='netwait'){
  if(e.metaKey||e.ctrlKey||e.altKey||k==='Tab')return;
  if(k==='Escape'){e.preventDefault();if(!$('detailView').hidden)selectFinishTab(false);else if(!online())leaveRun();return}
  if(k==='ArrowLeft'||k==='ArrowRight'){e.preventDefault();selectFinishTab(k==='ArrowRight');return}
  if(e.target.tagName==='BUTTON'&&$('finishScreen').contains(e.target)&&(k==='Space'||k==='Enter'))return;
  if(!e.repeat&&['Enter','Space','KeyR'].includes(k)){e.preventDefault();$('finishNext').click()}
  return
 }
 if(mode==='ready'&&screenMode==='home'&&!e.metaKey&&!e.ctrlKey&&!e.altKey){
  if(e.target.tagName!=='BUTTON'&&(k==='Space'||k==='Enter')){
   e.preventDefault();if(!e.repeat)$('hubAdventure').click();return
  }
  if(k.startsWith('Arrow')){
   e.preventDefault();
   const tools=[...$('plazaTools').children],modes=[...$('plazaModes').children];
   const group=k==='ArrowLeft'?tools:k==='ArrowRight'?modes:tools.includes(e.target)?tools:modes;
   const index=group.indexOf(e.target);
   const delta=k==='ArrowDown'?1:k==='ArrowUp'?-1:0;
   group[index<0?0:(index+delta+group.length)%group.length].focus();return
  }
 }
 if(mode==='ready'&&screenMode==='home'&&k!=='KeyH')return;
 if(mode==='review'){
  if(k==='Escape'||k==='KeyP'){e.preventDefault();leaveReview()}
  if(k==='Space'&&!e.repeat){e.preventDefault();$('playback').click()}
  return
 }
 if(e.target.tagName==='SELECT'||e.metaKey||e.ctrlKey||e.altKey||!keysValid.includes(k))return;
 if(k==='Tab'&&mode!=='run')return;e.preventDefault();if(e.repeat)return;
 if(mode==='run'&&k==='Enter'&&roadOffer){roadTap();return}
 if(mode==='run'&&k==='Enter'&&!$('drillGo').hidden){$('drillGo').click();return}
 if(k==='KeyH'){openGuide();return}
 if(k==='KeyR'&&mode!=='ready'){if(!online())restartRun();return}
 if(mode==='run'){
  if(k==='KeyK'||k==='KeyL'){if(!e.repeat)trickTap=k==='KeyK'?1:-1;return}
  if(k==='KeyJ'){requestBoost();return}
  if(k==='ShiftLeft'||k==='ShiftRight')tapBalance=null;
  if(k==='KeyV'||k==='KeyB')balanceDown(k);
  if(k==='Escape'||k==='KeyP'){overlay('pause');return}
  if(k==='Tab'){changeView();return}
  pressed.add(k);return
 }
 if(mode!=='ready'&&['Space','Escape','KeyP','Enter'].includes(k))resume();
});
window.addEventListener('keyup',e=>balanceUp(e.code));
window.addEventListener('blur',()=>{if(mode==='run'&&!online())overlay('pause');clearKeys()});
window.addEventListener('pagehide',flushSnow);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&webVideo)finishVideo(true);if(document.hidden)flushSnow();if(document.hidden&&mode==='run'){if(online())clearKeys();else overlay('pause')}});
host.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true;if(mode==='run')overlay('pause');$('boot').classList.remove('fade');vis('boot',true);bootInterrupted();syncAudio()});
host.addEventListener('webglcontextrestored',()=>{lost=false;bootRestored(launchDone);syncAudio();drawNow=true});
function coachHUD(s){
 const cue=liveCoach(s),won=s.drillWon!=null;
 const active=!!cue||won;
 if(document.body.classList.contains('coaching')!==active)document.body.classList.toggle('coaching',active);
 vis('coachLive',active);
 pointHands(touchUI?cue:null);
 if(!active)return;
 // Keep a single goal visible through charging, takeoff and landing.
 vis('guideMeter',false);vis('hint',false);vis('call',false);
 const box=$('coachLive');
 if(matchType==='school'){
  const moves=s.firstSlide?firstMoves:lessons;
  const offset=s.advanced?firstMoves.length:0;
  const stamp=s.lessonsWon&&s.t-lessonEnd<1?'✓ '+moves[lesson-1]+'　›　':s.firstSlide?'首滑　':s.advanced?'进阶练习　':'新手课　';
  ui('liveTitle',stamp+(lesson+1-offset)+' / '+(moves.length-offset)+'　'+moves[lesson]);
  if(s.firstSlide&&box.dataset.part!==String(lesson)){
   box.dataset.part=lesson;document.body.classList.toggle('firstJump',!!s.firstSlide.lip)
  }
 }else{
  const done=won||!!s.drillMiss,part=practicePart(s,cue);
  ui('liveTitle',drillName(s.practiceIndex)+'　'+(won?'已掌握':s.drillMiss?'再试试':(s.drillHeld?'轮到你 ':'跟练 ')+(part+1)+' / 3'));
  box.style.setProperty('--stage',part);
  vis('drillGo',done);
  if(done)ui('drillGo',s.drillMiss?'再练一次　›':nextGoal(s)+'　›')
 }
 const signature=cue?cue.id+cue.buttons.join():'won';
 if(box.dataset.step!==signature){
  box.dataset.step=signature;
  $('liveKeys').innerHTML=cue?keycaps(cue.buttons):'';
  box.classList.toggle('lift',!!cue&&isRelease(cue.id));
  box.classList.toggle('won',won)
 }
 if(cue&&!touchUI){
  for(const el of $('liveKeys').children){
   if(el.tagName!=='KBD')continue;
   const k=el.textContent;
   const down=k==='Shift'?key('ShiftLeft')||key('ShiftRight'):key(k==='空格'?'Space':k==='Tab'?k:'Key'+k);
   el.classList.toggle('down',!!down)
  }
 }
 ui('liveHint',won?drillResult(s):cue.label);
 box.style.setProperty('--part',won?1:cue.progress)
}
function escapeCue(s){
 if(s.rockD){
  if(!s.stop)return '落石　'+Math.max(0,Math.ceil(s.rockD-s.d-9))+' m　'+(touchUI?'↓ 下拉刹停':'按住 S 刹停');
  if(s.wave)return '落石通过中　'+s.wave.toFixed(1)+' s';
  return '可以通行　'+(touchUI?'↑ 上推起滑':'按 W 起滑')
 }
 if(s.stop&&classPassing(s))return '双板教学队　·　等待队尾通过';
 if(s.stop)return touchUI?'↑ 上推摇杆起滑':'按 W 起滑';
 const crack=features.find(f=>f.kind==='lake'&&f.d>=s.d-7&&f.d<s.d+clamp(s.speed*2.8,36,74));
 if(crack&&!s.air)return iceAdvice(s,touchUI);
 const crossing=passCue(s,touchUI);if(crossing)return crossing;
 const placeCue=sightCue(s,touchUI?'跳':'空格');
 if(placeCue)return placeCue;
 if(s.d>285&&s.d<304&&!s.towing)return '对准雪坡　·　自动起跳';
 const bend=nextBend(s.d);
 if(bend)return bendCue(s,bend,touchUI);
 const guest=guestCue(s,touchUI);
 if(guest)return guest;
 const tale=taleCue(s,touchUI?'跳':'空格');if(tale)return tale;
 if(s.d<23)return touchUI?'左右推杆　·　3 颗雪星蓄满冲刺':'A / D　·　3 颗雪星蓄满冲刺';
 if(s.d<116&&s.sparks===3&&s.energy===100&&!boostBlock(s,s.old))return touchUI?'点「冲」加速':'按 J 冲刺';
 if(s.d>=98&&s.d<116&&!s.boost)return '前三道弯门　·　漏门不扣心';
 if(s.d>=451&&s.d<476)return '顺箭头转弯　·　漏门扣心';
 const z=forkMetre(s.d),e=expedition(s.d);
 const direction=forkCue(s,z);if(direction)return direction;
 if(e&&(!s.eventMiss||s.eventLap!==e.lap)){
  const {type,p}=e,button=touchUI?'跳':'空格';
  if(type===2){
   if(p<airKit.p)return kitCue(s,airKit,p);
   const time=Math.max(0,s.rescueBy-s.t).toFixed(1)+' s';
   return p<91?'追橙烟 →　'+time:p<142?'← 接应巡逻员　'+time:''
  }
  const train=type===0,q=train?p-trainShift(p,s.t):p;
  if(q<(train?24:29))return train?'← 绕行　/　右侧登车 →':'← 河岸　/　踏冰过河 →';
  const gap=(train?trainGaps:iceGaps).find(x=>x>q);
  if(!gap)return train?'前方下车　·　稳住中线':'靠中落冰　·　准备上岸';
  const left=gap-q,launch=clamp(s.speed*(train?.31:.38),3.8,9);
  return (train?'车厢':'冰隙')+' '+Math.ceil(left)+' m　'+(s.air?'看落点':left<launch?'松开'+button+'！':left<launch+s.speed*.7?'按住'+button+'蓄力':train?'保持中线':'看准浮冰')
 }
 const jump=features.find(f=>f.chasm&&f.d>=s.d&&f.d-s.d<51);
 if(jump)return '断崖　'+(abs(jump.x-s.x)>jump.r?(s.x>jump.x?'← 左移':'右移 →'):touchUI?'按住跳到台沿':'按住空格到台沿')+'　'+Math.ceil(jump.d-s.d)+' m';
 return ''
}
function escapeHUD(s){
 const bar=$('objective');
 $('run').classList.toggle('gliding',!!s.glide);
 $('run').classList.toggle('rockStop',!!s.rockD);
 if(!$('huntLife'))bar.innerHTML='<b id="huntLife"></b><span id="wildName"></span><i id="pursuit"></i>';
 ui('huntLife','♥'.repeat(s.hearts)+'♡'.repeat(3-s.hearts));
 $('huntLife').classList.toggle('healing',s.t-s.heartAt<1.3&&!s.fall);
 const post=roadOffer==='talk'?'':postText(s);
 bar.classList.toggle('posting',!!post);
 ui('wildName',post|| (s.rescueReady?'救援成功':s.rescueUntil>s.t?'保护 '+Math.ceil(s.rescueUntil-s.t)+' s':s.rockD?(s.wave?'落石封路':'道路已开'):s.freeze?'冰封 '+s.freeze.toFixed(1)+' s':s.hunt?(s.hunt==='wolf'?'狼群追击 ':'雪崩来袭 ')+Math.ceil(s.gap)+' m':''));
 vis('pursuit',!!s.hunt);
 if(s.hunt)$('pursuit').style.setProperty('--gap',clamp(s.gap/36));
 bar.classList.toggle('near',!!s.hunt&&s.gap<10);
 $('hint').classList.toggle('hold',!!s.rockD&&s.wave>0);
 $('hint').classList.toggle('cleared',!!s.rockD&&!s.wave);
 if(s.glide){
  const ring=features.find(f=>f.kind==='ring'&&f.d>s.d&&f.d<s.d+20*s.glide);
  ui('gText',(s.eagle?'雪鹰带飞':'极光翼')+'　'+('◆'.repeat(s.ringRun)+'◇'.repeat(3-s.ringRun))+'　'+(!ring?'准备落地':abs(ring.x-s.x)<2.2?'↑ 穿环':ring.x<s.x?'← 左移':'右移 →'));
  $('gLength').style.width=s.glide/4.4*100+'%'
 }
}
function trailCue(s){
 if(matchType==='adventure'){
  if(quietSlope(s.d))return '';
  const must=escapeCue(s);if(must)return must
 }
 if(matchType==='free'&&!startID&&TOTAL-s.d<80){
  const a=transferFrom(mapID),b=transferFrom(mapID,true);
  return a===b?'换乘　'+MAPS[a].name:'← '+MAPS[a].name+'　换乘　'+MAPS[b].name+' →'
 }
 const iceTip=iceAdvice(s,touchUI);
 if(iceTip)return iceTip;
 if(course.ridge&&s.d<TOTAL-80){
  const width=Math.round(2*halfAt(s.d+24)),pitch=Math.round(Math.atan(-slopeAt(s.d+24))/rad);
  const dx=centerAt(s.d+24)-s.x-24*Math.tan(s.yaw);
  if(width<16||pitch>24)return (abs(dx)<3?'↑':dx<0?'↖':'↗')+'  '+(width<16?'窄道 '+width+' m':'陡坡 '+pitch+'°')+'　提前控速'
 }
 if(s.onBox)return '平衡　'+(s.railBalance>.34?'← 左修':s.railBalance<-.34?'右修 →':'◆　回中');
 if(s.powder&&matchType!=='adventure')return '粉雪　·　走刃蓄能';
 if(s.air&&s.takeoff>.05&&!s.spinLock&&s.airtime-s.air<.32)return touchUI?'点花式转体':'Q / E　空中转体';
 if(matchType==='school')return '';
 for(const f of features){
  const left=f.d-s.d;
  if((left<0&&f.kind!=='ice')||left< -18)continue;
  if(left>Math.max(39,s.speed*3.1)+(f.kind==='ice'?18:f.kind==='powder'?36:0))continue;
  const gap=Math.ceil(left),dx=(f.trunks?closestTree(f,s.x):f.x)-s.x;
  if(f.kind==='split')return (f.side>0?'← 宽道　金门 +12 →':'← 金门 +12　宽道 →');
  if(f.kind==='paw')return '追踪狐迹　'+(abs(dx)<f.r?'↑':dx<0?'↖':'↗')+'　'+gap+' m';
  if(f.kind==='lake')return '冰裂　'+gap+' m　'+(f.side>0?'← 左绕':'右绕 →');
  if(f.kind==='ball')return '滚雪球　'+gap+' m　'+(rollerX(f,s.t+left/Math.max(6,s.speed))>s.x?'← 左绕':'右绕 →');
  if(f.kind==='wall')return '冰棱　'+gap+' m　'+(abs(dx)<f.r?'↑ 穿过':dx<0?'← 左移':'右移 →');
  if(f.kind==='item')return (f.drop?'空投 · ':'')+supplyName[f.type]+'　'+(abs(dx)<f.r?'↑':dx<0?'↖':'↗')+'　'+gap+' m';
  if(f.park)return (f.kind==='rail'?'窄轨':'滑箱')+'　'+(abs(dx)<f.r?'↑':dx<0?'↖':'↗')+'　'+Math.max(0,gap-7)+' m';
  if(f.kind==='tree')return '松树　'+gap+' m　'+(abs(dx)>2?'贴边穿过':dx>0?'← 左绕':'右绕 →');
  if(f.kind==='powder'&&left>36)return '粉雪　'+(gap-36)+' m　'+(f.side>0?'↗':'↖');
  if(f.kind==='jump'){
   if(isRace()&&!s.air&&abs(dx)<f.r)return '跳台 '+gap+' m　'+(touchUI?'按跳横拖':'空格 + C')+'　落稳喷射';
   if(f.big&&!s.air)return '大跳台　'+(abs(dx)<f.r?'↑':dx<0?'↖':'↗')+'　'+gap+' m　'+(touchUI?'跳键上下翻':'I / O 空翻');
   if(s.air)return '';
   if(abs(dx)<f.r-.1)return left<9?'顺坡上台　↑　落地收身':'跳台　'+gap+' m　·　按住蓄力';
   return '跳台　'+(dx<0?'↖':'↗')+'　'+gap+' m'
  }
  if(f.kind==='pad'){
   const side=sg(dx||f.side);
   return '缓冲垫　'+gap+' m　'+(abs(dx)<4.3?(side>0?'← 左绕':'右绕 →'):'保持间距')
  }
  if(f.kind==='ice')continue;
  if(f.animal){
   const right=crossingX(f,s.t+.04,s.heat)>crossingX(f,s.t,s.heat);
   return (f.kind==='fox'?'赤狐':'雪兔')+'穿行　'+(right?'→':'←')+'　'+gap+' m'
  }
 }
 return ''
}
function update(s,u){
 ui('velocity',Math.round(s.speed*3.6));ui('timer',strtime(s.t));const adventure=matchType==='adventure',clinic=matchType==='clinic';
 if(adventure){ui('runDistance',distanceText(s.d));ui('runBest',bestText(s))}
 else{
  ui('remaining',(clinic?Math.max(0,Math.ceil(36-s.d)):remainingMetres(s.d)).toLocaleString('en-US')+' m');
  ui('stage',SECTIONS[s.section]);
  $('progress').style.width=(clinic?Math.min(100,s.d/96*100):mileage(s.d)/survey().length*100)+'%'
 }
 ui('score',(isRace()&&s.streak?'连门 ×'+s.streak+'　':'')+(s.points+s.chain).toLocaleString('en-US'));ui('gateLabel',adventure?'弧门':clinic?'落稳':'旗门');ui('gate',adventure?s.bends:clinic?s.rampLands:s.pass+' / '+(gates.length-gateOffset));ui('switches',s.turns);
 ui('edgeRead',s.fall?'失衡':s.air?'腾空':s.ice?'冰面':abs(s.edge)<.12?(s.stance%2?alpineMode?'倒滑':'反脚':alpineMode?'平行':'平板'):edgeCaption(s));ui('move',s.fall?'恢复中':s.beats>=3&&s.t-s.beatAt<.76?ridingCue(s,u)||s.tactic:s.tactic);
 let danger=s.fall||s.impact||s.warning||s.delay||(s.air&&abs(s.angle)>35);
 $('run').classList.toggle('quietGlide',!!(adventure&&quietSlope(s.d)&&!danger&&!s.stop&&!s.air));
 vis('panic',danger&&(!s.air||s.impact||s.warning));vis('call',s.tipT>0&&!danger&&!s.air&&!(adventure&&(quietSlope(s.d)||s.rockD||s.rescueReady)));
 if(danger){
  const warning=adventure&&s.hazard==='flat'?(touchUI?'直板不稳 · 轻转或下拉刹车':'直板不稳 · 轻转或按 S 刹车'):s.warning;
  ui('risk',s.fall?s.why:s.impact?'松刃回中 · 救回平衡':warning||(s.delay?'松刃回中':s.angle>0?'向左修角':'向右修角'));
  ui('avoid',s.fall?s.rescue:s.impact?s.impactName:s.air?'落地偏差 '+Math.round(abs(s.angle))+'°':'');
  $('riskbar').style.width=100*(s.fall?s.fall/1.38:s.impact?s.impact/HIT_WINDOW:s.delay?s.delay/.24:s.air?abs(s.angle)/90:s.danger)+'%';
 }
 if(s.tipT>0){ui('award',s.tip);ui('reason',s.tipDesc);$('call').style.opacity=clamp(s.tipT*4)}
 let gauge=s.air||s.charging||s.foot;
 vis('guideMeter',gauge&&!s.fall);if(gauge){
  let width=s.air?abs(s.angle)/90:s.charging?s.charging/.6:s.flipHold?abs(s.pivot)/PI:clamp(s.pressT/.72);
  ui('gText',(touchUI||s.bellGate||s.fieldActive)&&(s.air||s.charging)?jumpReadout(s,u):s.air&&s.somersault?s.airName+(s.spin?' · '+Math.round(abs(s.spin)*360)+'°':''):(s.charging&&u.invert?flipName(u.invert)+' · 大跳台':s.air&&s.takeoff>.05&&!s.spinLock&&s.airtime-s.air<.32?trailCue(s):s.air?(abs(s.angle)>15?(s.angle>0?'← 向左修角 ':'向右修角 → '):s.grab>.5?'松抓板 ':'落点稳定 ')+Math.round(abs(s.angle))+'°':s.charging?'蓄力 '+Math.round(width*100)+'%　'+Math.round(s.lipLift||abs(s.spin)>1?abs(s.spin)*360:abs(s.spin)*500*(.36+.6*s.charging))+'°':(s.foot>0?'板头':'板尾')+(s.flipHold?'压转 '+Math.round(width*180)+'°'+(s.half?(s.autoTurn?' · 接跳':' · 松手'):''):u.balanceOnly?'平衡':s.pressT<.30?' · 保持压板':' · 横推转体')));
  $('gLength').style.width=(clamp(width/(s.flipHold?s.pivotGoal:1))*100)+'%';$('gLength').style.background=s.air&&abs(s.angle)>35?'#ffae72':'#80ffea'
 }
 let txt='';
 if(!danger&&!gauge){
  if(mapID===0&&startID===2&&s.t<6)txt=touchUI?'轻推方向杆，避免冰面满舵':'按住 X 再转弯，冰面别满舵';
  else if(s.stop)txt=touchUI?'上推方向杆重新起滑':'按 W 重新起滑';
  else if(s.t<6&&s.turns<1)txt=touchUI?(save.manualEdge?'按住「刃」，左右推杆连弯':'横推刻滑 · 回中松刃 · 斜后搓雪'):'按住 Shift，A / D 交替刻滑';
  else if(s.t>7&&s.t<13&&!s.tricks)txt=touchUI?'花式左右滑转半圈，连点转一圈':'K / L 压转，连按两次转一圈';
  else if(s.t>16&&s.t<21&&!s.airs)txt=touchUI?'「跳」蓄满后横拖，松手转体':'空格蓄满，按住 E 再松空格转 180°';
  else if(s.t>24&&s.t<28)txt=touchUI?'点右上角相机切换视角':'Tab 切换镜头　·　H 查看操作';
 }
 const flowHint=raceHUD(s,danger,gauge,u);
 if(flowHint&&(s.releaseTime>0||s.energy===100||isRace()))txt=flowHint;
 const duel=isRace(),story=matchType==='career';vis('objective',duel||story||adventure);
 const roadside=adventure?promptVisit(s):'';
 if(adventure){
  escapeHUD(s);txt=s.stop&&!s.rockD?(touchUI?'上推起滑':'按 W 起滑'):s.powder&&!gauge&&!danger?'粉雪　·　走刃蓄能':'';
  if(!s.glide&&s.charging&&!s.air&&!u.spin&&!u.invert&&escapeCue(s))ui('gText',escapeCue(s))
 }
 if(duel){ui('objective',liveRaceText());drawPlaces();txt=flowHint}
 if(story)ui('objective',objectives(s).map((a,i)=>a.done?'★ '+['旗门','换刃',challengeLabels[goalType(mapID)]][i]:i===2&&goalType(mapID)==='time'?'剩余 '+Math.max(0,Math.ceil(a.req-a.value))+'s':['门','换刃',challengeLabels[goalType(mapID)]][i]+' '+a.value+'/'+a.req).join('　'));
 const cue=s.rescueReady?(touchUI?'↑ 上推摇杆起滑':'↑ 或 W 起滑')+'　·　保护 5 秒':trailCue(s);
 const accent=adventure?!!cue&&!s.fall&&(!(danger||gauge)||!!s.rockD):!!cue&&!danger&&!gauge&&!practiceDrill&&!s.windReady&&!s.pumpTime&&!s.chaseWindow;
 if(adventure&&s.rockD)vis('guideMeter',false);
 $('hint').classList.toggle('routeAlert',accent);
 const meter=$('arcLine');
 vis('arcLine',!s.fall&&!gauge&&!!(s.releaseTime>0||abs(s.edge)>.18));
 if(!meter.hidden){
  meter.classList.toggle('release',s.releaseTime>0);
  meter.style.setProperty('--arc',clamp(s.releaseTime>0?s.releaseTime/1.18:s.arcLen/4.4))
 }
 if(accent)txt=cue;
 if(adventure&&!s.rockD&&(danger||quietSlope(s.d)&&!s.stop))txt='';
 if(roadside&&!danger&&!gauge&&(!cue||s.parking))txt=roadside;
 vis('hint',!!txt);if(txt)ui('hint',txt);
 const chaseHint=s.chaseWindow>0&&!danger&&!gauge&&!(s.linkTime>0&&s.energy===100);
 $('hint').classList.toggle('chasing',chaseHint);
 if(chaseHint)$('hint').style.setProperty('--chase',100*s.chaseWindow/2.6+'%');
 if(touchUI)drawHands(s,u);
 if(s.practiceIndex!=null||matchType==='school')coachHUD(s)
}
function moveTrickCap(id,cap){
 const el=$(id);
 // Caps are 56% of the base diameter. Use the base radius for travel.
 const position=cap.x||cap.y?'translate('+(cap.x*50/.56)+'%, '+(cap.y*50/.56)+'%)':'';
 if(el.style.transform!==position)el.style.transform=position
}
// The guide floats above the thumb. All distances are measured from
// pointer-down, even when the press began off-centre or hands are swapped.
function paintTurn(s,k,demo){
 const v=turnPath(s,k,demo?coach.index:s.practiceIndex,demo);
 const track=$('turnTrack'),card=$('turnCard');
 vis('turnCard',!!v);vis('turnTrack',!!v&&!v.release);
 if(!v)return;
 const {direction,dist,reach,j,picked,ready,release,msg}=v;
 const dial=card.lastElementChild;
 dial.classList.toggle('towardLeft',direction<0);
 ui('turnMsg',msg);
 card.classList.toggle('letGo',release);
 for(let n=1;n<spinTurns.length;n++){
  const b=dial.children[n-1];
  b.classList.toggle('aim',n===j);b.classList.toggle('picked',n===picked)
 }
 if(release)return;
 const unit=save.manualEdge?.655:.553;
 const width=reach*unit*100;
 track.style.left=50+(k?.start||0)*100+'%';
 track.style.width=width+'%';
 track.style.transform='scaleX('+direction+')';
 track.classList.toggle('ready',ready);
 track.firstElementChild.style.left=100*(ready?1:Math.min(dist/reach,1+.48/reach))+'%'
}
function drawHands(s,u,swipe=false){
  const pad=$('pad'),signal=matchType==='adventure'?padSignal(s):s.firstSlide&&s.stop?'up':'';
  if(pad.dataset.signal!==signal){pad.dataset.signal=signal;ui('padLift',signal==='up'?'起滑':'收身')}
  const jump=$('jump'),cue=matchType==='adventure'&&!s.warning?boardCue(s):'';
  pad.classList.toggle('engaged',!!u.edge);
  pad.classList.toggle('scrub',!u.edge&&!s.air&&!s.fall&&(u.y>=.6||abs(s.slip)>.20));
  if(jump.dataset.cue!==cue)jump.dataset.cue=cue;
  let knob,style,leap;
  const demo=mode==='help'?u:null;
  if(!demo)for(const k of hands.values()){
   if(k.id==='pad')knob=k;
   if(k.id==='butter')style=k;
   if(k.id==='jump')leap=k
  }
  // A sideways press on the style stick must not move the steering cap.
  if(!knob)knob=u.load?{x:0,y:0}:u;
  const reach=82/Math.max(1,Math.hypot(knob.x,knob.y));
  $('knob').style.transform='translate('+(-50+(swipe?0:knob.x*reach))+'%,'+(-50+knob.y*reach)+'%)';
  $('edge').classList.toggle('on',u.edge);
  $('butter').classList.toggle('on',!!(style||u.load||u.grab||s.autoTurn));
  jump.classList.toggle('on',!!leap||u.jump);
  ui('styleName',styleLabel(s,style));
  ui('jumpTip',jumpLabel(s,!!leap||u.jump,cue));
  const fill=$('jumpFill'),charge=Math.round(clamp(s.charging/.6)*100)+' 101';
  if(fill.getAttribute('stroke-dasharray')!==charge)fill.setAttribute('stroke-dasharray',charge);
  moveTrickCap('styleName',trickCap(style,demo,false));
  moveTrickCap('jumpTip',trickCap(leap,demo,true));
  paintTurn(s,leap,!!demo)
}
let launchDone=false,prevReady=0,raceHeat=0,paintAt=0,nextPaint=0;
function endBoot(){
 if(launchDone||bootFailed||lost||!skyImg.image||!pineImg.image)return;
 launchDone=true;if(arcContext)initAudio();bootProgress(100,'雪场已就绪');setTimeout(requestHD,650);
 // Fade as soon as the first textured frame is submitted, even on cache hits.
 $('boot').classList.add('fade');
 setTimeout(()=>{if(!lost){vis('boot',false);$('boot').classList.remove('fade')}},150)
}
// Sample the same CPU trajectories used by the on-screen riders. The
// authoritative server recomputes wake eligibility; no client reward is sent.
function stepRace(s,u){
 let pack=null;
 if((Math.round(s.t*120)+1)%6===0){
  if(matchType==='race')pack=getBots(s.t+DT);
  if(online())pack=multi.room.players.filter(p=>p.id!==multi.room.me)
 }
 step(s,u,DT,pack)
}
function frame(now){
 // Avoid compiling and drawing a textureless scene that the boot screen hides.
 if(!launchDone&&(!skyImg.image||!pineImg.image)){requestAnimationFrame(frame);return}
 if(atlasFlight&&!lost&&mode==='ready'){if(!document.hidden)drawFlight(now);requestAnimationFrame(frame);return}
 if(launchDone&&((document.hidden&&!drawNow)||(mode==='ready'&&!drawNow&&(panelOpen||trailMap.open||now-prevReady<1000/(spinPointer?60:15))))){requestAnimationFrame(frame);return}
 if(mode==='ready')prevReady=now;

 let dt=prior?clamp((now-prior)/1000,0,.075):DT;prior=now;
 if(!lost&&mode==='pause'){
  if(drawNow&&state.visit){drawVisitPanel();renderWayside(state,()=>renderer.render(scene,cam),{showTerrain,changeHorizon,adventureVista,animateCrossings,mount,powder,sky});drawNow=false}
  else if(drawNow)drawPause(pausedPose||state);
  requestAnimationFrame(frame);return
 }
 if(!lost&&mode==='help'){renderGuide(dt);requestAnimationFrame(frame);return}
 if(!lost&&mode==='review'){drawReview(dt);requestAnimationFrame(frame);return}
 if(!lost&&mode==='lastHit'&&!document.hidden){
  hitElapsed+=dt;
  if(hitElapsed>=lastHitSeconds)overlay('finish')
 }
 if(!lost&&(mode==='ready'||mode==='run'||mode==='lastHit'||drawNow)){
  clockT+=dt;let u=input(),s=mode==='lastHit'||mode==='finish'&&canRescue(state)?lastHitPose(state,hitElapsed):state;
  if(mode==='run'){
   if(online())acc=netDelta(now,s);else acc+=dt;let falls=s.fails,wasImpact=s.impact,saves=s.savedHits,oldRush=s.boosts,lastEnergy=s.energy,oldMoves=s.slings+s.links+s.pumps+s.chases,comb=s.combo,passed=s.pass;
   const hunt=s.hunt,rings=s.rings,rock=s.rockD,wave=s.wave,sparks=s.sparks;
   const beforeTicks=s.snowTicks,beforeMeters=s.snowMeters;
   while(acc>=DT&&!s.finished){
    if(s.practiceIndex!=null&&(s.drillHeld=holdDrill(s,u))){acc=0;break}
    if(online())queueInput(s,u);
    stepRace(s,u);
    if(practiceDrill)checkPractice(s,u);
    if(!u.jump)popTap=null;
    rushTap=false;u.boost=false;trickTap=u.trick=0;
    trainingStep(s);remember(s);acc-=DT;
    // A single display frame can contain both the lip and the first air tick.
    if(acc>=DT&&(hands.size||popTap))u=input()
   }
   if(!online()&&matchType!=='clinic')logSnow(s.snowTicks-beforeTicks,s.snowMeters-beforeMeters);
   if(s.fails!==falls)pulse(137,.41,.21,39);else if(s.impact&&!wasImpact)pulse(198,.19,.12,62);else if(s.savedHits>saves)pulse(386,.13,.05,710);else if(s.pass>passed)pulse(900,.19,.056,1340);else if(s.combo>comb&&!(matchType==='adventure'&&quietSlope(s.d)))pulse(610,.12,.035,844);
   if(s.slings+s.links+s.pumps+s.chases>oldMoves){pulse(292,.27,.077,1170);pulse(112,.43,.083,432)}
   else if(s.boosts>oldRush)pulse(126,.55,.105,820);else if(s.energy===100&&lastEnergy<100)pulse(670,.22,.053,1350);
   if(matchType==='adventure'){
    rideStats.sample(s);
    if(!hunt&&s.hunt){if(s.hunt==='wolf'){pulse(352,1.32,.051,640);pulse(378,1.1,.033,601)}else pulse(114,2.6,.17,39)}
    if(sparks<s.sparks)pulse(560+s.sparks*162,.17,.044,810+s.sparks*180);
    if(rings<s.rings)pulse(520+s.ringRun*144,.33,.065,1650);
    if(!rock&&s.rockD)pulse(274,.55,.14,96);
    if(wave&&!s.wave)pulse(615,.36,.09,1220);
    if(s.wave&&Math.floor(s.t*4)!==Math.floor((s.t-dt)*4))pulse(92,.26,.12,31)
   }
   if(s.introRace&&passed<3&&s.pass>=3)note(s,'首战过门　3 / 3',s.energy===100?(touchUI?'点「冲」加速':'按 J 冲刺'):'继续连门蓄能',1.25);
   if(online())netOpponents(s,dt);
   const oldRank=ranking;
   moveRivals(s);
   if(isRace()&&s.d>40&&ranking<oldRank&&s.t-(s.lastOvertake||0)>2&&!s.fall&&!s.impact){
    s.lastOvertake=s.t;if(s.tipT<=0||s.tip.startsWith('穿门'))note(s,ranking===1?'夺回领先':'升至第 '+ranking+' 名','保持走线',.9)
   }
   if(matchType==='race'&&s.checked>s.splits.length){
    const split=s.t+gatePenalty,last=save.splits?.[mapID]?.[s.checked-1];
    s.splits.push(split);
    if(Number.isFinite(last)){s.gapPB=split-last;s.pbUntil=s.t+1.36}
   }
   if(matchType==='adventure'&&settleAtRoadside(s)){openVisit();requestAnimationFrame(frame);return}
   updateAudio(s);
   adaptQuality(dt);
   // Keep sampling input and stepping the simulation at every refresh.
   // Only skip a GPU pass on high-refresh phones, never on 60/90 Hz panels.
   if(smallDevice&&dt<.0105&&!s.finished&&!drawNow&&now<nextPaint-1){
    requestAnimationFrame(frame);return
   }
   nextPaint=smallDevice&&dt<.0105?Math.max(now-6,Math.min(now+6,nextPaint))+1000/60:0;
   if(paintAt&&!drawNow)dt=clamp((now-paintAt)/1000,0,.075);
   paintAt=now;update(s,u)
  }
  if(mode==='ready'&&screenMode==='shop'){
   animatePlayer(s,dt,true);renderStudio();drawNow=false;requestAnimationFrame(frame);return
  }
  cameraFollow(s,dt,mode,drawNow);animatePlayer(s,dt,mode==='ready');snowFX(s,dt,mode==='ready');
  if(mode==='ready'&&screenMode==='home'){
   // The lobby always has night lighting, even when a sunset run is selected.
   updateBadge();
   sky.material.uniforms.resort.value=snowMat.uniforms.palette.value=snowMat.uniforms.theme.value=0;
   renderer.render(scene,cam);
   sky.material.uniforms.resort.value=snowMat.uniforms.palette.value=skiTheme(mapID);snowMat.uniforms.theme.value=mapID
  }else renderer.render(scene,cam);
  tagOpponents();drawNow=false;endBoot();
  if(s.finished&&mode==='run'&&!online()){
   settle(s);rideStats.finish(s);
   if(matchType==='adventure'&&s.fall)showLastHit(s);
   else{pulse(540,.5,.12,1080);overlay('finish')}
  }
 }
 requestAnimationFrame(frame)
}
window.addEventListener('resize',()=>{if(state.practiceIndex==null)touchUI=smallDevice||innerWidth<=670;showHands(mode==='help'?coach.touch:touchUI);drawNow=true;repaint=true});
window.addEventListener('orientationchange',()=>{if(mode==='run'&&!online())overlay('pause');clearKeys()});

// Screen, switch-control and keyboard all enqueue the same one-shot input.
function requestBoost(){
 if(mode!=='run'||state.finished)return;
 const reason=boostBlock(state,input());
 if(reason){
  if(reason==='蓄能')note(state,'能量 '+state.energy+' / 100',(touchUI?(save.manualEdge?'按住「刃」，刻滑蓄能更快':'左右换刃，刻滑蓄能更快'):'按住 Shift，刻滑蓄能更快'),.95);
  else if(reason!=='冲刺中'&&!state.fall)note(state,'暂时无法冲刺',{'先稳住':'松刃回中，稳住后再冲','落地后':'落稳后再点冲刺','松刹车':'先松开刹车','松压板':'先松开压板','先起滑':'先向前起滑'}[reason],.9);
  return;
 }
 rushTap=true;
}
$('charge').onpointerdown=e=>{if(e.button!==0)return;e.preventDefault();requestBoost()};
$('charge').onclick=e=>{if(e.detail===0||!window.PointerEvent)requestBoost()};
function drawCharge(s,u){
 const reason=boostBlock(s,u),can=!reason;
 $('charge').style.setProperty('--fill',(s.boost?s.boost/s.boostTotal:(s.energy+s.energyRemainder)/100)*360+'deg');
 $('charge').classList.toggle('ready',can);$('charge').classList.toggle('flying',!!s.boost);
 $('charge').classList.toggle('filling',s.flowRate>0);
 const link=can&&s.linkTime>0;
 $('charge').classList.toggle('linked',link);
 $('charge').style.setProperty('--link',s.linkTime/.65*360+'deg');
 const mobile=touchUI||mode==='help'&&coach.touch;
 ui('spark',s.boost?s.boost.toFixed(1):link?'连冲':can?'冲':mobile?'冲刺':s.energy);
 ui('boostName',s.boost?(s.boostLinked?'连冲中':'冲刺中'):link?'+0.45 s':can?(mobile?'点击':'J 冲刺'):mobile&&reason==='蓄能'?s.energy+'%':s.flowRate?'+'+s.flowRate+'/秒':reason==='蓄能'?'冲刺蓄能':reason);
 if(touchUI||mode==='help')ui('edgeTip',can?'↑ 上滑冲刺':s.boost?'转向减速':'按住蓄能');
 return {can,link}
}
function raceHUD(s,danger,gauge,u){
 const next=gates[s.checked],d=next?next.d-s.d:TOTAL-s.d,hasGold=next?.gold!=null,outer=next?.carve!=null;
 let arrow=x=>Math.abs(x-s.x)<1.9?'↑':x<s.x?'↖':'↗';
 const {can,link}=drawCharge(s,u);
 if(isRace())ui('gateCue',(next?'蓝 '+arrow(next.x)+(hasGold?'　金 '+arrow(next.gold):outer?'　紫 '+arrow(next.carve):''):'终点')+'　'+Math.ceil(mileage(next?.d??TOTAL)-mileage(s.d))+' m');
 $('gateCue').classList.toggle('double',hasGold);$('gateCue').classList.toggle('outer',outer);
 vis('rushFX',s.boostFX>.025);$('rushFX').style.opacity=s.boostFX*.88;
 const wake=!danger&&!gauge&&!link&&!s.chaseWindow&&!s.pumpTime&&s.windTime>0;
 $('hint').classList.toggle('wake',wake);
 $('hint').classList.toggle('peel',wake&&s.windReady>0);
 if(wake)$('hint').style.setProperty('--wake',(s.windReady?s.windReady/1.4:s.windTime/WIND_TIME)*100+'%');
 if(danger||gauge)return '';
 if(link)return touchUI?'点冲  »  回弹连冲':'J  »  回弹连冲';
 if(s.chaseWindow>0)return u.y<-.62?(touchUI?'回中再上推　↑　追击':'松开再按 W　↑　追击'):(touchUI?'上推收身　↑　连门追击':'点按 W　↑　连门追击');
 if(s.pumpTime>0)return touchUI?'上推一次  ↑  落地加速':'点按 W  ↑  落地加速';
 if(wake)return s.windReady?'‹‹   变线超车   ››':'跟滑蓄势';
 if(s.releaseTime>0&&!s.boost&&can)return touchUI?(save.manualEdge?'回中  »  刃上滑连冲':'回中提速  »  点冲'):'松刃回中  »  接冲刺';
 if(s.stop)return touchUI?'上推方向杆重新起滑':'按 W 重新起滑';
 if(s.introRace&&s.pass<3&&next&&!can&&!s.boost){
  return '首战　'+arrow(next.x)+'　穿过蓝门　'+Math.min(s.pass,3)+' / 3'
 }
 if(outer&&d<65)return d>21?'蓝门抄近道　紫门刻滑提速':(next.inward<0?'紫门 ← 向左刻滑':'紫门 → 向右刻滑');
 if(hasGold&&d>10)return next.d-s.cleanAt<=28?'金门已点亮':(touchUI?'点花式':'K / L')+'  »  180° 点亮金门';
 if(isRace()&&!s.air&&!s.boost&&s.d-s.lastStyle>=85&&d>20&&abs(s.edge)<.28&&s.speed>9)
  return (touchUI?'点花式':'K / L')+'  »  平花提速';
 if(can)return touchUI?(u.edge?(save.manualEdge?'向上滑到「冲」即可加速':'点「冲」即可加速'):'能量已满，点「冲」加速'):'能量已满，按 J 冲刺';
 if(s.releaseTime>0&&!s.boost)return '松刃回中，出弯提速';

 if(s.surge||s.boost)return '';
 if(s.chaseHits&&!s.boost)return '再过一门　›　追击加速';
 if(s.pbUntil>s.t)return '个人最佳　'+(s.gapPB<=0?'快 ':'慢 ')+abs(s.gapPB).toFixed(2)+' s';
 if(isRace()&&s.t<4)return touchUI?(save.manualEdge?'按住刃  ›  换刃  ›  冲':'横推  ›  回中  ›  点冲'):'Shift  ›  换刃  ›  J';
 if(isRace()&&s.t>=4&&s.t<7&&ranking>1&&!s.boost)return '跟住前方滑手  ›  变线超车';
 return ''
}
