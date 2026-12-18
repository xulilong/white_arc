const $=id=>document.getElementById(id),pressed=new Set(),hands=new Map();
let state=fresh(),mode='ready',previous='ready',clockT=0,acc=0,prior=0,lastGate=0,soundOn=true,audio=null,best=null,lost=false,readyTime=0,holdSpin=null,drawNow=true;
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
const key=k=>+pressed.has(k),strtime=t=>{const cs=Math.round(t*100+1e-8);return String(Math.floor(cs/6000)).padStart(2,'0')+':'+((cs%6000)/100).toFixed(2).padStart(5,'0')};
const ui=(id,text)=>{let el=$(id);if(el.textContent!==String(text))el.textContent=text};
const vis=(id,show)=>{if($(id).hidden===!!show)$(id).hidden=!show};
function initAudio(){
 if(!soundOn)return;
 try{
 if(audio){audio.c.resume();return}
 const c=new (window.AudioContext||window.webkitAudioContext)();
 const size=c.sampleRate*3,b=c.createBuffer(1,size,c.sampleRate),data=b.getChannelData(0);
 for(let i=0;i<size;i++)data[i]=Math.random()*2-1;
 const channel=(type,f,q)=>{
  let noise=c.createBufferSource(),filter=c.createBiquadFilter(),gain=c.createGain();
  filter.type=type;filter.frequency.value=f;filter.Q.value=q;gain.gain.value=0;noise.buffer=b;noise.loop=true;noise.connect(filter);filter.connect(gain);gain.connect(c.destination);noise.start();
  return {f:filter.frequency,g:gain.gain}
 };
 audio={c,wind:channel('lowpass',430,.73),hiss:channel('bandpass',1900,.57),snow:channel('bandpass',650,1.32)};
 c.resume();
 }catch(e){}
}
function pulse(f,d,v,end=f*1.5){
 if(!soundOn||!audio)return;
 let c=audio.c,o=c.createOscillator(),g=c.createGain(),t=c.currentTime;
 o.type='sine';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(end,t+d);g.gain.value=v;g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(c.destination);o.start();o.stop(t+d+.03)
}
function updateAudio(s){
 if(!audio)return;let a=audio,c=a.c,v=s.speed/14,run=mode==='run'&&soundOn?1:0,grip=run*v*(s.air?0:1),f=s.fall>0?1:0;
 let set=(p,val)=>p.setTargetAtTime(val,c.currentTime,.065);
 set(a.wind.g,.21*run*v);set(a.wind.f,240+275*v);
 set(a.hiss.g,grip*(.023+.07*abs(s.edge)+.11*abs(s.slip)));set(a.hiss.f,900+1380*abs(s.edge));
 set(a.snow.g,grip*(.044+abs(s.slip)*.15+.32*f+.10*s.landing));set(a.snow.f,430+95*Math.sin(s.d*2.5))
}
let tapBalance=null,trickTap=0;
const pressKeys=new Map();
function clearKeys(){
 rushTap=false;trickTap=0;pressed.clear();hands.clear();pressKeys.clear();tapBalance=null;holdSpin=null
}
const spinSnap=x=>abs(x)<.22?0:sg(x)*(abs(x)<.73?.5:abs(x)<1.19?1:abs(x)<1.62?1.5:abs(x)<2.28?2:3);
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
  if(k.id==='pad'){u.x=abs(k.x)>.12?k.x:0;u.y=k.y}
  // Sliding the edge thumb onto the charged button releases the edge for one tick.
  if(k.id==='edge')u.edge=!(rushTap&&k.boostSent&&state.releaseTime>0);
  if(k.id==='load'){
   if(k.grab)u.grab=true;
   else {u.load=k.dir*.72;if(abs(k.x)>.51)swipe=sg(k.x)}
  }
  if(k.id==='jump'){u.jump=true;u.spin=spinSnap(k.x);u.invert=abs(k.y)>.68?sg(k.y):0}
 }
 if(swipe&&!u.x)u.x=swipe;
 if(tapBalance){
  if(state.t>=tapBalance.until||u.load||u.jump||u.boost||pressUnavailable(state,u))tapBalance=null;
  else{u.load=tapBalance.dir*.72;u.balanceOnly=true}
 }
 if(u.jump||u.load)u.edge=false;
 return u;
}
function finger(e){
 let id=e.currentTarget.id;if(mode!=='run'||e.button>0)return;
 e.preventDefault();if([...hands.values()].some(k=>k.id===id))return;
 if(id==='edge')tapBalance=null;
 let b=e.currentTarget.getBoundingClientRect(),r=b.width*(id==='pad'?.38:.85);
 let k={id,split:b.top+b.height/2,grab:id==='load'&&state.air>0,x0:id==='pad'?b.x+b.width/2:e.clientX,y0:id==='pad'?b.y+b.height/2:e.clientY,r,x:0,y:0};
 if(id==='load'&&!k.grab)Object.assign(k,beginBalance(e.clientY<=b.top+b.height/2?1:-1));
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
 if(k.id==='load'&&!k.grab){
  const dx=abs(e.clientX-k.x0),dy=abs(e.clientY-k.y0);
  if(dx>12&&dx>dy*1.2)k.turning=true;
  if(!k.turning&&dy>=8&&abs(e.clientY-k.split)>5)k.dir=e.clientY<k.split?1:-1
 }
}
function release(e){
 if(e.type==='lostpointercapture'&&e.target!==e.currentTarget)return;
 let k=hands.get(e.pointerId);if(!k)return;
 if(e.type==='pointercancel'||e.type==='lostpointercapture'){
  if(k.id==='jump')state.charging=0;
  if(k.id==='load'){tapBalance=null;state.foot=0;state.plant=0;state.pivot=0;state.flipHold=false}
 }else{
  drag(e);
  if(k.id==='jump'&&state.charging>0)state.spin=spinSnap(k.x);
  if(k.id==='load')endBalance(k)
 }
 hands.delete(e.pointerId)
}
for(let id of ['pad','edge','jump','load']){let e=$(id);e.onpointerdown=finger;e.onpointermove=drag;e.onpointerup=release;e.onpointercancel=release;e.onlostpointercapture=release;e.oncontextmenu=()=>false}
for(let id of ['lh','lt'])$(id).onclick=e=>{
 if(e.detail===0&&mode==='run'&&!state.air)endBalance(beginBalance(id==='lh'?1:-1))
};
function balanceDown(code){pressKeys.set(code,beginBalance(code==='KeyV'?1:-1))}
function balanceUp(code){const k=pressKeys.get(code);if(k){pressKeys.delete(code);endBalance(k)}pressed.delete(code)}
function heads(){document.body.classList.toggle('hunting',mode==='run'&&matchType==='adventure');vis('netNames',mode==='run'&&isRace());
 const ready=mode==='ready';
 if(ready)useHD();
 vis('hub',ready&&screenMode==='home');vis('boutique',ready&&screenMode==='shop');vis('fitting',ready&&screenMode==='fit');
 vis('prefs',ready&&screenMode!=='fit');vis('phone',ready&&canScan());vis('run',mode==='run');vis('race',mode==='run');vis('veil',mode==='pause');vis('academy',mode==='help');
 vis('finishScreen',mode==='finish'||mode==='netwait');
 document.body.classList.toggle('training',mode==='run'&&matchType==='school');
 document.body.classList.toggle('racing',mode==='run'&&isRace());vis('help',!(online()&&mode==='run'));vis('pause',mode==='run');$('pause').setAttribute('aria-label',online()?'退出比赛':'暂停');vis('view',mode==='run');vis('hud',mode==='run'||(ready&&screenMode!=='shop'));updateAudio(state);
}
// Last eight seconds, one pose per physics tick. Reuse the ring on long runs.
let clip=[],clipHead=0,replayMode='pause',cursor=0,rolling=false,repaint=false,reviewRate=1;
const poseKeys='t d x yaw yawSpin slip edge speed jolt boostFX grab loft lipLift rampPitch low danger railBalance switchF tuck turnLoad rollOver press pivot stumble angle landing'.split(' ');
const poseFlags='air airtime spinStart takeoff stance fall fallDir fallSide charging foot onBox impact heat yieldAt yieldSide powder warning tactic why somersault flipAt gap hunt retreat exitAt glide eagle freeze rockD rockDone stop wave onTrain'.split(' ');
function remember(s){
 if(online())return;
 const f=clip[clipHead]??(clip[clipHead]={});
 for(const k of poseKeys)f[k]=s[k];
 for(const k of poseFlags)f[k]=s[k];
 clipHead=(clipHead+1)%960
}
const atPose=i=>clip[(clipHead+i)%clip.length];
function replayPose(pos){
 const i=Math.floor(pos),a=atPose(i),b=atPose(Math.min(i+1,clip.length-1)),f=pos-i;
 const s={...(f<.5?a:b)};
 for(const k of poseKeys)s[k]=mix(a[k],b[k],f);
 if(a.air&&b.air)s.air=mix(a.air,b.air,f);
 if(a.fall&&b.fall)s.fall=mix(a.fall,b.fall,f);
 return s
}
function watch(){
 if(!clip.length)return;
 replayMode=mode;mode='review';hideOpponents();cursor=0;rolling=true;repaint=true;clearParticles();heads();vis('review',true);
 prior=0;reviewRate=1;ui('reviewRate','1×');ui('playback','暂停');
}
function leaveReview(){
 vis('review',false);mode=replayMode;heads();drawNow=true;clearParticles()
}
$('live').onclick=leaveReview;$('reviewBtn').onclick=watch;
$('reviewRate').onclick=()=>{reviewRate=reviewRate===.25?1:reviewRate/2;ui('reviewRate',reviewRate+'×')};
$('playback').onclick=()=>{if(cursor>=clip.length-1){cursor=0;repaint=true;clearParticles()}rolling=!rolling;ui('playback',rolling?'暂停':'播放')};
$('rewind').onclick=()=>{cursor=0;rolling=true;repaint=true;clearParticles();ui('playback','暂停')};
$('scrub').oninput=e=>{cursor=+e.target.value/1000*(clip.length-1);rolling=false;repaint=true;ui('playback','播放');clearParticles()};
function adaptQuality(dt){
 if(save.detail!=='auto'||resolution<=.64)return;
 slowTime=Math.max(0,slowTime+(dt>.029?dt:-dt*.72));
 if(slowTime>1.12){slowTime=0;resolution=Math.max(.63,resolution-.125);resize()}
}
function drawReview(dt){
 if(!rolling&&!repaint)return;
 if(rolling&&!repaint)adaptQuality(dt);
 const last=clip.length-1,elapsed=rolling&&!repaint?dt*reviewRate:0;
 cursor=Math.min(last,cursor+elapsed/DT);
 const s=replayPose(cursor);
 if(cursor>=last){rolling=false;ui('playback','播放')}
 $('scrub').value=1000*cursor/(last||1);
 $('scrub').style.setProperty('--played',100*cursor/(last||1)+'%');
 ui('revTime',(s.t-atPose(0).t).toFixed(1)+' s');
 ui('revStatus',s.fall?s.why:s.impact?'松刃回中 · 救回平衡':s.warning||s.tactic);
 clockT+=elapsed;
 cameraFollow(s,elapsed,'review',repaint);animatePlayer(s,repaint?.28:elapsed,false);snowFX(s,elapsed,false);
 renderer.render(scene,cam);repaint=false
}
function play(computer=false,introRace=false,drillIndex=null){
 if(!online()&&!canRide(mapID))return;
 flushSnow();
 if(matchType==='race'&&computer!==true){menuSolo();return}
 if(online()&&!multi.room)return;
 if(waitForMoves(()=>play(computer,introRace,drillIndex)))return;
 if(matchType==='adventure'){
  const choice=adventureChoice,trial=choice.trial;
  choice.week=choice.weekly?snowWeek():null;
  choice.best=trial?0:choice.weekly?weeklyResults(choice.week).best?.d||0:save.bestAdventure||0;
  journeySeed=trial?trial.seed:choice.weekly?weekSeed(choice.week):Math.floor(Math.random()*4294967296);
  setTrack(1);
  if(trial){
   // Only build the nearby sectors, even for a practice run many km in.
   journeyNext=Math.max(0,journeyStage(trial.start)-1);features=[];extendJourney(trial.start)
  }
  journeyFlag=choice.best;
  if(journeyFlag&&journeyFlag<=600)plantFlag();
  rebuild();refreshCourseHUD()
 }
 practiceDrill=null;settled=null;runStartXP=save.xp;lesson=matchType==='school'?save.checkpoint:0;lessonEnd=0;lessonPhase=0;gatePenalty=0;ranking=1;rivals=[];hideOpponents();
 if(matchType==='race')makeRivals(++raceHeat,introRace);vis('charge',true);vis('gateCue',isRace());vis('rushFX',false);
 clip=[];clipHead=0;initAudio();clearKeys();state=setupCourse();
 if(matchType==='adventure'){
  const {trial,week,best}=adventureChoice;
  Object.assign(state,{trial,week,previousBest:best});
  if(trial){
   state.d=trial.start;state.x=trial.name==='山口岔路'?0:centerAt(state.d);state.speed=14;
   state.huntStage=journeyStage(state.d);note(state,trial.name,'练习　·　不计纪录',1.35)
  }
 }

 if(matchType==='clinic'||(matchType==='free'&&drillIndex!=null)){
  // Keep the source chapter after the success cue clears practiceDrill.
  const index=matchType==='clinic'?(bigLesson?9:8):drillIndex;
  state.practiceIndex=index;practiceDrill={index,lens};
  if(matchType==='clinic'){
   state.speed=14;note(state,drills[index].title,practiceCue(state),2.15)
  }else{
   const [,,key,mobile]=drills[index].steps[0];
   note(state,drills[index].title+'练习',touchUI?mobile:key,2.4)
  }
 }
 if(matchType==='school'){
  if(lesson===1){state.speed=0;state.stop=true}
  if(lesson===6)gain(state,75);
  if(lesson)note(state,'接上次进度',lessons[lesson][0],1.2)
 }
 if(matchType==='race'){state.heat=raceHeat;state.introRace=introRace;state.splits=[]}
 if(matchType!=='adventure')changeHorizon(sectorOf(mapID));
 clearParticles();drawNow=true;mode='run';acc=0;prior=performance.now();lastGate=0;navTo('slope');pulse(450,.18,.056)}
function leaveRun(target=runDestination(),id=mapID){
 if(online())return;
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
function toggleAudio(){soundOn=save.audio=!soundOn;commit();$('sound').classList.toggle('off',!soundOn);if(soundOn)initAudio();updateAudio(state)}
$('sound').onclick=toggleAudio;$('pause').onclick=()=>overlay('pause');$('help').onclick=$('pauseGuide').onclick=openGuide;$('view').onclick=changeView;
$('continue').onclick=resume;$('back').onclick=()=>leaveRun();$('pauseHome').onclick=()=>leaveRun('home');
const keysValid='Space Enter KeyJ KeyK KeyL KeyI KeyO ShiftLeft ShiftRight KeyA KeyD KeyW KeyS ArrowUp ArrowDown ArrowLeft ArrowRight KeyE KeyQ KeyC KeyZ KeyV KeyB KeyX KeyF KeyG KeyP KeyM KeyH KeyR Escape Tab'.split(' ');
window.addEventListener('keydown',e=>{
 let k=e.code;
 if(!$('boot').hidden||$('trailMap').open)return;
 if(online()&&!$('netExit').hidden){if(k==='Escape'||k==='KeyP')netQuit(false);return}
 if(screenMode==='shop'&&mode==='ready'){shopKey(e);return}
 if(screenMode==='fit'&&mode==='ready'){if(k==='Escape'&&identityReview)openStep(0);else if(k==='Escape'&&save.joined)$('cancelFit').click();else if(kitTab)rackKey(e);return}
 if(panelOpen){if(k==='Escape')backPanel();else if(multi.view==='solo')soloKey(e);else if(multi.view==='rules'||multi.view==='soloRules')briefKey(e);return}
 if(mode==='help'){guideKey(e);return}
 if(mode==='pause'){pauseKeys(e);return}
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
   e.preventDefault();if(!e.repeat)$(k==='Space'?'fields':'hubQuickRace').click();return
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
 if(mode==='ready'&&screenMode==='home'&&!['KeyM','KeyH'].includes(k))return;
 if(mode==='review'){
  if(k==='Escape'||k==='KeyP'){e.preventDefault();leaveReview()}
  if(k==='Space'&&!e.repeat){e.preventDefault();$('playback').click()}
  return
 }
 if(e.target.tagName==='SELECT'||e.metaKey||e.ctrlKey||e.altKey||!keysValid.includes(k))return;
 if(k==='Tab'&&mode!=='run')return;e.preventDefault();if(e.repeat)return;
 if(k==='KeyM'){toggleAudio();return}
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
document.addEventListener('visibilitychange',()=>{if(document.hidden)flushSnow();if(document.hidden&&mode==='run'){if(online())clearKeys();else overlay('pause')}});
host.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true;if(mode==='run')overlay('pause');$('boot').classList.remove('fade');vis('boot',true);bootInterrupted()});
host.addEventListener('webglcontextrestored',()=>{lost=false;bootRestored(launchDone);drawNow=true});
function coachHUD(s,u){
 const phase=Math.min(lesson,lessons.length-1);
 const card=$('lessonCard');
 if(card.dataset.index!==String(phase)){
  card.dataset.index=phase;
  ui('skillName',lessons[phase][0]);ui('skillCount','0'+(phase+1)+' / 07');
  card.style.setProperty('--learn',((phase+1)/7)*100+'%')
 }
 const keys=s.stop||phase<2?'pad':phase<4?'pad edge':phase===4?'butter':phase===5?'jump':s.energy===100?'charge':'edge';
 if(card.dataset.controls!==keys){
  card.dataset.controls=keys;
  for(const id of ['pad','edge','load','jump','charge','butter'])$(id).classList.toggle('lessonKey',keys.includes(id))
 }
 if(touchUI){
  const dir=s.stop?'↑':phase===0?'↓':phase===1?'↑':phase===2?'↔':phase===3?(s.lastArc>0?'←':'→'):'';
  if($('pad').dataset.cue!==dir)$('pad').dataset.cue=dir
 }
}
$('butter').onpointerdown=e=>{
 if(mode!=='run'||e.button>0)return;
 e.preventDefault();trickTap=sg([...hands.values()].find(k=>k.id==='pad')?.x||1)
};
function escapeCue(s){
 if(s.rockD){
  if(!s.stop)return '落石　'+Math.max(0,Math.ceil(s.rockD-s.d-9))+' m　'+(touchUI?'↓ 下拉刹停':'按住 S 刹停');
  if(s.wave)return '落石通过中　'+s.wave.toFixed(1)+' s';
  return '可以通行　'+(touchUI?'↑ 上推起滑':'按 W 起滑')
 }
 const bend=nextBend(s.d);
 if(bend){
  const dir=bend.side<0?'← 左':'右 →',key=touchUI?'按住刃':bend.side<0?'Shift + A':'Shift + D';
  return (s.carveSeal===bend.d?'✓ 保持':key)+'　'+dir+'　'+Math.ceil(bend.d-s.d)+' m'
 }
 const z=s.d%(6*sector),e=expedition(s.d);
 if(z>=621&&z<680)return '← 林场　/　峡谷跳台 →';
 if(z>=680&&z<808&&s.branch==='low')return z<774?'穿绿灯　·　林场线':'前方汇合';
 if(e&&(!s.eventMiss||s.eventLap!==e.lap)){
  const {type,p}=e,button=touchUI?'跳':'空格';
  if(type===2){
   if(p<35)return '← 左侧接信标';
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
 const record=s.previousBest-Math.floor(s.d);
 const e=expedition(s.d),zone=e?events[e.type]:forking(s.d)?s.branch==='high'?'峡谷飞越':'林场穿行':journeyNames[wildZone(s.d)];
 const name=s.previousBest&&record<=55&&record>=-22?(record<0?'超出纪录 '+(-record)+' m':'距纪录 '+record+' m'):zone;
 if(!$('huntLife'))bar.innerHTML='<b id="huntLife"></b><span id="wildName"></span><i id="pursuit"></i>';
 ui('huntLife','♥'.repeat(s.hearts)+'♡'.repeat(3-s.hearts));
 ui('wildName',s.rockD?(s.wave?'落石封路':'道路已开'):s.freeze?'冰封 '+s.freeze.toFixed(1)+' s':s.hunt==='wolf'?'狼群追击':s.hunt?'雪崩来袭':name);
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
  const must=escapeCue(s);if(must)return must
 }
 if(matchType==='free'&&!startID&&TOTAL-s.d<80){
  const a=transferFrom(mapID),b=transferFrom(mapID,true);
  return a===b?'换乘　'+MAPS[a].name:'← '+MAPS[a].name+'　换乘　'+MAPS[b].name+' →'
 }
 if(course.ridge&&s.d<TOTAL-80){
  const width=Math.round(2*halfAt(s.d+24)),pitch=Math.round(Math.atan(-slopeAt(s.d+24))/rad);
  const dx=centerAt(s.d+24)-s.x-24*Math.tan(s.yaw);
  if(width<16||pitch>24)return (abs(dx)<3?'↑':dx<0?'↖':'↗')+'  '+(width<16?'窄道 '+width+' m':'陡坡 '+pitch+'°')+'　提前控速'
 }
 if(s.onBox)return '平衡　'+(s.railBalance>.34?'← 左修':s.railBalance<-.34?'右修 →':'◆　回中');
 if(s.powder&&matchType!=='adventure')return '粉雪　·　走刃蓄能';
 if(s.air&&s.takeoff>.05&&!s.spinLock&&s.airtime-s.air<.32)return touchUI?'点花转体':'Q / E　空中转体';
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
  if(f.kind==='ice')return left<18?(s.ice?'冰面　·　小幅转向':'压雪侧线'):'冰带　'+(gap-18)+' m　·　减小转向';
  if(f.animal){
   const right=crossingX(f,s.t+.04,s.heat)>crossingX(f,s.t,s.heat);
   return (f.kind==='fox'?'赤狐':'雪兔')+'穿行　'+(right?'→':'←')+'　'+gap+' m'
  }
 }
 return ''
}
function update(s,u){
 ui('velocity',Math.round(s.speed*3.6));ui('timer',strtime(s.t));const adventure=matchType==='adventure',clinic=matchType==='clinic';
 ui('remaining',(s.trial?Math.max(0,Math.ceil(s.trial.end-s.d)):adventure?Math.floor(s.d):clinic?Math.max(0,Math.ceil(36-s.d)):remainingMetres(s.d)).toLocaleString('en-US')+' m');
 ui('stage',s.trial?'练习':adventure?(s.week!=null?'周赛 ':'')+'第 '+(journeyStage(s.d)+1)+' 关':SECTIONS[s.section]);
 $('progress').style.width=(s.trial?clamp((s.d-s.trial.start)/(s.trial.end-s.trial.start))*100:adventure?s.d%sector/sector*100:clinic?Math.min(100,s.d/96*100):mileage(s.d)/survey().length*100)+'%';
 ui('score',(isRace()&&s.streak?'连门 ×'+s.streak+'　':'')+(s.points+s.chain).toLocaleString('en-US'));ui('gateLabel',adventure?'弧门':clinic?'落稳':'旗门');ui('gate',adventure?s.bends:clinic?s.rampLands:s.pass+' / '+(gates.length-gateOffset));ui('switches',s.turns);
 ui('edgeRead',s.fall?'失衡':s.air?'腾空':s.ice?'冰面':abs(s.edge)<.12?(s.stance%2?'反脚':'平板'):(s.edge*leadSign*(s.stance%2?-1:1)<0?'前刃 ':'后刃 ')+Math.round(abs(s.edge)*63)+'°');ui('move',s.fall?'恢复中':s.tactic);
 let danger=s.fall||s.impact||s.warning||s.delay||(s.air&&abs(s.angle)>35);
 vis('panic',danger&&(!s.air||s.impact||s.warning));vis('call',s.tipT>0&&!danger&&!s.air);
 if(danger){
  ui('risk',s.fall?s.why:s.impact?'松刃回中 · 救回平衡':s.warning||(s.delay?'松刃回中':s.angle>0?'向左修角':'向右修角'));
  ui('avoid',s.fall?s.rescue:s.impact?s.impactName:s.air?'落地偏差 '+Math.round(abs(s.angle))+'°':'');
  $('riskbar').style.width=100*(s.fall?s.fall/1.38:s.impact?s.impact/HIT_WINDOW:s.delay?s.delay/.24:s.air?abs(s.angle)/90:s.danger)+'%';
 }
 if(s.tipT>0){ui('award',s.tip);ui('reason',s.tipDesc);$('call').style.opacity=clamp(s.tipT*4)}
 let gauge=s.air||s.charging||s.foot;
 vis('guideMeter',gauge&&!s.fall);if(gauge){
  let width=s.air?abs(s.angle)/90:s.charging?s.charging/.6:s.flipHold?abs(s.pivot)/PI:clamp(s.pressT/.72);
  ui('gText',s.air&&s.somersault?s.airName+(s.spin?' · '+Math.round(abs(s.spin)*360)+'°':''):(s.charging&&u.invert?flipName(u.invert)+' · 大跳台':s.air&&s.takeoff>.05&&!s.spinLock&&s.airtime-s.air<.32?trailCue(s):s.air?(abs(s.angle)>15?(s.angle>0?'← 向左修角 ':'向右修角 → '):s.grab>.5?'松抓板 ':'落点稳定 ')+Math.round(abs(s.angle))+'°':s.charging?'蓄力 '+Math.round(width*100)+'%　'+Math.round(s.lipLift||abs(s.spin)>1?abs(s.spin)*360:abs(s.spin)*500*(.36+.6*s.charging))+'°':(s.foot>0?'板头':'板尾')+(s.flipHold?'压转 '+Math.round(width*180)+'°'+(s.half?(s.autoTurn?' · 接跳':' · 松手'):''):u.balanceOnly?'平衡':s.pressT<.30?' · 保持压板':' · 横推转体')));
  $('gLength').style.width=(clamp(width/(s.flipHold?s.pivotGoal:1))*100)+'%';$('gLength').style.background=s.air&&abs(s.angle)>35?'#ffae72':'#80ffea'
 }
 let txt='';
 if(!danger&&!gauge){
  if(mapID===0&&startID===2&&s.t<6)txt=touchUI?'轻推方向杆，避免冰面满舵':'按住 X 再转弯，冰面别满舵';
  else if(s.stop)txt=touchUI?'上推方向杆重新起滑':'按 W 重新起滑';
  else if(s.t<6&&s.turns<1)txt=touchUI?'按住「刃」，左右推杆连弯':'按住 Shift，A / D 交替刻滑';
  else if(s.t>7&&s.t<13&&!s.tricks)txt=touchUI?'点「花」转半圈，连点转一圈':'K / L 压转，连按两次转一圈';
  else if(s.t>16&&s.t<21&&!s.airs)txt=touchUI?'「跳」蓄满后横拖，松手转体':'空格蓄满，按住 E 再松空格转 180°';
  else if(s.t>24&&s.t<28)txt=touchUI?'点右上角相机切换视角':'Tab 切换镜头　·　H 查看操作';
 }
 const flowHint=raceHUD(s,danger,gauge,u);
 if(matchType==='school')coachHUD(s,u);
 if(matchType==='school'&&lesson<lessons.length&&!danger&&!gauge){
  let tip=lessons[lesson][touchUI?1:2];
  if(lesson===3)tip=s.arc===0?(touchUI?'先按刃向一侧推过半程':'Shift + A 或 D，先刻一个弯'):
   (touchUI?'按住刃　推向':'保持 Shift　按 ')+(s.lastArc>0?(touchUI?'← 左侧':'A'):(touchUI?'右侧 →':'D'));
  if((lesson===2||lesson===3)&&u.edge&&abs(u.x)>.1&&abs(u.x)<.46)tip=touchUI?'再向外推一点':'加大转向';
  if(lesson===6&&s.energy<100)tip=(touchUI?'按住「刃」蓄能　':'按住 Shift 蓄能　')+s.energy+' / 100';
  if(s.stop&&lesson!==1)tip=touchUI?'上推方向杆重新起滑':'按 W 重新起滑';
  txt=tip;
 }else if(flowHint&&(s.releaseTime>0||s.energy===100||isRace()))txt=flowHint;
 const duel=isRace(),story=matchType==='career';vis('objective',duel||story||adventure);
 if(adventure){
  escapeHUD(s);txt=s.stop&&!s.rockD?(touchUI?'上推起滑':'按 W 起滑'):s.powder&&!gauge&&!danger?'粉雪　·　走刃蓄能':'';
  if(!s.glide&&s.charging&&!s.air&&escapeCue(s))ui('gText',escapeCue(s))
 }
 if(duel){ui('objective',liveRaceText());drawPlaces();txt=flowHint}
 if(story)ui('objective',objectives(s).map((a,i)=>a.done?'★ '+['旗门','换刃',challengeLabels[goalType(mapID)]][i]:i===2&&goalType(mapID)==='time'?'剩余 '+Math.max(0,Math.ceil(a.req-a.value))+'s':['门','换刃',challengeLabels[goalType(mapID)]][i]+' '+a.value+'/'+a.req).join('　'));
 if(practiceDrill&&!danger&&!gauge)txt=practiceCue(s);
 const cue=trailCue(s);
 const accent=adventure?!!cue&&!s.fall&&(!gauge||!!s.rockD):!!cue&&!danger&&!gauge&&!practiceDrill&&!s.windReady&&!s.pumpTime&&!s.chaseWindow;
 if(adventure&&s.rockD)vis('guideMeter',false);
 $('hint').classList.toggle('routeAlert',accent);
 const meter=$('arcLine');
 vis('arcLine',!s.fall&&!gauge&&!!(s.releaseTime>0||abs(s.edge)>.18));
 if(!meter.hidden){
  meter.classList.toggle('release',s.releaseTime>0);
  meter.style.setProperty('--arc',clamp(s.releaseTime>0?s.releaseTime/1.18:s.arcLen/4.4))
 }
 if(accent)txt=cue;
 vis('hint',!!txt);if(txt)ui('hint',txt);
 const chaseHint=s.chaseWindow>0&&!danger&&!gauge&&!(s.linkTime>0&&s.energy===100);
 $('hint').classList.toggle('chasing',chaseHint);
 if(chaseHint)$('hint').style.setProperty('--chase',100*s.chaseWindow/2.6+'%');
 if(touchUI){
  $('knob').style.transform='translate('+(-50+u.x*82)+'%,'+(-50+u.y*82)+'%)';
  $('edge').classList.toggle('on',u.edge);$('load').classList.toggle('on',!!(u.load||u.grab));$('jump').classList.toggle('on',u.jump);
  $('load').classList.toggle('inAir',!!s.air);
  $('lh').classList.toggle('held',s.air?u.grab:s.foot>0);
  $('lt').classList.toggle('held',!s.air&&s.foot<0);
  ui('lh',s.air?'抓板':'↑ 板头');vis('lt',!s.air)
 }
}
let launchDone=false,prevReady=0,raceHeat=0,paintAt=0,nextPaint=0;
function endBoot(){
 if(launchDone||bootFailed||lost||!skyImg.image||!pineImg.image)return;
 launchDone=true;bootProgress(100,'雪场已就绪');setTimeout(requestHD,650);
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
 if(!lost&&mode==='pause'){if(drawNow)drawPause(pausedPose||state);requestAnimationFrame(frame);return}
 if(!lost&&mode==='help'){renderGuide(dt);requestAnimationFrame(frame);return}
 if(!lost&&mode==='review'){drawReview(dt);requestAnimationFrame(frame);return}
 if(!lost&&(mode==='ready'||mode==='run'||drawNow)){
  clockT+=dt;let u=input(),s=state;
  if(mode==='run'){
   if(online())acc=netDelta(now,s);else acc+=dt;let falls=s.fails,wasImpact=s.impact,saves=s.savedHits,oldRush=s.boosts,lastEnergy=s.energy,oldMoves=s.slings+s.links+s.pumps+s.chases,comb=s.combo,passed=s.pass,wasAir=s.air;
   const hunt=s.hunt,rings=s.rings,rock=s.rockD,wave=s.wave;
   const beforeTicks=s.snowTicks,beforeMeters=s.snowMeters;
   while(acc>=DT&&!s.finished){if(online())queueInput(s,u);stepRace(s,u);if(practiceDrill)checkPractice(s,u);rushTap=false;u.boost=false;trickTap=u.trick=0;trainingStep(s);remember(s);acc-=DT}
   if(matchType==='clinic'&&((s.d>96&&!s.air)||s.t>9||s.fall&&s.fall<.5)){
    const missed=!!practiceDrill;play(true);
    if(missed)note(state,'再试一次',practiceCue(state),1.7);
    requestAnimationFrame(frame);return
   }
   if(!online()&&matchType!=='clinic'&&!s.trial)logSnow(s.snowTicks-beforeTicks,s.snowMeters-beforeMeters);
   if(s.fails!==falls)pulse(137,.41,.21,39);else if(s.impact&&!wasImpact)pulse(198,.19,.12,62);else if(s.savedHits>saves)pulse(386,.13,.05,710);else if(s.pass>passed)pulse(900,.19,.056,1340);else if(s.combo>comb)pulse(610,.12,.035,844);
   if(s.slings+s.links+s.pumps+s.chases>oldMoves){pulse(292,.27,.077,1170);pulse(112,.43,.083,432)}
   else if(s.boosts>oldRush)pulse(126,.55,.105,820);else if(s.energy===100&&lastEnergy<100)pulse(670,.22,.053,1350);
   if(matchType==='adventure'){
    if(s.previousBest&&!s.rang&&s.d>s.previousBest){s.rang=true;pulse(940,.24,.055,1480);pulse(1880,.32,.03,1780)}
    if(!hunt&&s.hunt){if(s.hunt==='wolf'){pulse(352,1.32,.051,640);pulse(378,1.1,.033,601)}else pulse(114,2.6,.17,39)}
    if(rings<s.rings)pulse(520+s.ringRun*144,.33,.065,1650);
    if(!rock&&s.rockD)pulse(274,.55,.14,96);
    if(wave&&!s.wave)pulse(615,.36,.09,1220);
    if(s.wave&&Math.floor(s.t*4)!==Math.floor((s.t-dt)*4))pulse(92,.26,.12,31)
   }
   if(wasAir&&!s.air)pulse(108,.16,.13,44);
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
  if(s.finished&&mode==='run'&&!online()){pulse(540,.5,.12,1080);settle(s);overlay('finish')}
 }
 requestAnimationFrame(frame)
}
window.addEventListener('resize',()=>{touchUI=smallDevice||innerWidth<=670;document.body.classList.toggle('touch',touchUI);vis('touch',touchUI);drawNow=true;repaint=true});
window.addEventListener('orientationchange',()=>{if(mode==='run'&&!online())overlay('pause');clearKeys()});

// Screen, switch-control and keyboard all enqueue the same one-shot input.
function requestBoost(){
 if(mode!=='run'||state.finished)return;
 const reason=boostBlock(state,input());
 if(reason){
  if(reason==='蓄能')note(state,'能量 '+state.energy+' / 100',(touchUI?'按住「刃」，刻滑蓄能更快':'按住 Shift，刻滑蓄能更快'),.95);
  else if(reason!=='冲刺中'&&!state.fall)note(state,'暂时无法冲刺',{'先稳住':'松刃回中，稳住后再冲','落地后':'落稳后再点冲刺','松刹车':'先松开刹车','松压板':'先松开压板','先起滑':'先向前起滑'}[reason],.9);
  return;
 }
 rushTap=true;
}
$('charge').onpointerdown=e=>{if(e.button!==0)return;e.preventDefault();requestBoost()};
$('charge').onclick=e=>{if(e.detail===0||!window.PointerEvent)requestBoost()};
function raceHUD(s,danger,gauge,u){
 const next=gates[s.checked],d=next?next.d-s.d:TOTAL-s.d,hasGold=next?.gold!=null,outer=next?.carve!=null;
 let arrow=x=>Math.abs(x-s.x)<1.9?'↑':x<s.x?'↖':'↗';
 const reason=boostBlock(s,u),can=!reason;
 $('charge').style.setProperty('--fill',(s.boost?s.boost/s.boostTotal:(s.energy+s.energyRemainder)/100)*360+'deg');
 $('charge').classList.toggle('ready',can);$('charge').classList.toggle('flying',!!s.boost);
 $('charge').classList.toggle('filling',s.flowRate>0);
 const link=can&&s.linkTime>0;
 $('charge').classList.toggle('linked',link);
 $('charge').style.setProperty('--link',s.linkTime/.65*360+'deg');
 ui('spark',s.boost?s.boost.toFixed(1):link?'连冲':can?'冲':s.energy);
 ui('boostName',s.boost?(s.boostLinked?'连冲中':'冲刺中'):link?'+0.45 s':can?(touchUI?'点击':'J 冲刺'):s.flowRate?'+'+s.flowRate+'/秒':reason==='蓄能'?'冲刺蓄能':reason);
 if(touchUI)ui('edgeTip',can?'↑ 上滑冲刺':s.boost?'转向减速':'按住蓄能');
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
 if(s.releaseTime>0&&!s.boost&&can)return touchUI?'回中  »  刃上滑连冲':'松刃回中  »  接冲刺';
 if(s.stop)return touchUI?'上推方向杆重新起滑':'按 W 重新起滑';
 if(s.introRace&&s.pass<3&&next&&!can&&!s.boost){
  return '首战　'+arrow(next.x)+'　穿过蓝门　'+Math.min(s.pass,3)+' / 3'
 }
 if(outer&&d<65)return d>21?'蓝门抄近道　紫门刻滑提速':(next.inward<0?'紫门 ← 向左刻滑':'紫门 → 向右刻滑');
 if(hasGold&&d>10)return next.d-s.cleanAt<=28?'金门已点亮':(touchUI?'点花':'K / L')+'  »  180° 点亮金门';
 if(isRace()&&!s.air&&!s.boost&&s.d-s.lastStyle>=85&&d>20&&abs(s.edge)<.28&&s.speed>9)
  return (touchUI?'点花':'K / L')+'  »  平花提速';
 if(can)return touchUI?(u.edge?'向上滑到「冲」即可加速':'能量已满，点「冲」加速'):'能量已满，按 J 冲刺';
 if(s.releaseTime>0&&!s.boost)return '松刃回中，出弯提速';

 if(s.surge||s.boost)return '';
 if(s.chaseHits&&!s.boost)return '再过一门　›　追击加速';
 if(s.pbUntil>s.t)return '个人最佳　'+(s.gapPB<=0?'快 ':'慢 ')+abs(s.gapPB).toFixed(2)+' s';
 if(isRace()&&s.t<4)return touchUI?'按住刃  ›  换刃  ›  冲':'Shift  ›  换刃  ›  J';
 if(isRace()&&s.t>=4&&s.t<7&&ranking>1&&!s.boost)return '跟住前方滑手  ›  变线超车';
 return ''
}
