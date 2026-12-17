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
let tapBalance=null;
const pressKeys=new Map();
function clearKeys(){
 rushTap=false;pressed.clear();hands.clear();pressKeys.clear();tapBalance=null;holdSpin=null
}
const spinSnap=x=>abs(x)<.22?0:sg(x)*(abs(x)<.73?.5:1);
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
 let u=blank();u.boost=rushTap;
 u.x=(key('KeyD')||key('ArrowRight'))-(key('KeyA')||key('ArrowLeft'));
 u.y=(key('KeyS')||key('ArrowDown'))-(key('KeyW')||key('ArrowUp'));
 u.load=(key('KeyV')-key('KeyB'))*(key('KeyF')?1:.72);
 u.edge=!!(key('ShiftLeft')||key('ShiftRight'));u.jump=!!key('Space');u.grab=!!key('KeyG');
 if(key('KeyX'))u.x*=.36;
 u.spin=clamp(key('KeyC')-key('KeyZ')+.5*(key('KeyE')-key('KeyQ')),-1,1);
 let swipe=0;
 for(let k of hands.values()){
  if(k.id==='pad'){u.x=abs(k.x)>.12?k.x:0;u.y=k.y}
  // Sliding the edge thumb onto the charged button releases the edge for one tick.
  if(k.id==='edge')u.edge=!(rushTap&&k.boostSent&&state.releaseTime>0);
  if(k.id==='load'){
   if(k.grab)u.grab=true;
   else {u.load=k.dir*.72;if(abs(k.x)>.51)swipe=sg(k.x)}
  }
  if(k.id==='jump'){u.jump=true;u.spin=spinSnap(k.x)}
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
 let k={id,grab:id==='load'&&state.air>0,x0:id==='pad'?b.x+b.width/2:e.clientX,y0:id==='pad'?b.y+b.height/2:e.clientY,r,x:0,y:0};
 if(id==='load'&&!k.grab)Object.assign(k,beginBalance(e.clientY<=b.top+b.height/2?1:-1));
 hands.set(e.pointerId,k);
 if(e.currentTarget.setPointerCapture)e.currentTarget.setPointerCapture(e.pointerId);
 drag(e)
}
function drag(e){
 let k=hands.get(e.pointerId);if(!k)return;
 k.x=clamp((e.clientX-k.x0)/k.r,-1,1);k.y=clamp((e.clientY-k.y0)/k.r,-1,1);
 // Pointer capture keeps a thumb moving from the edge button on this handler.
 if(k.id==='edge'&&!k.boostSent&&state.energy===100&&(e.type==='pointermove'||e.type==='pointerup')){
  const b=$('charge').getBoundingClientRect();
  if(Math.hypot(e.clientX-b.x-b.width/2,e.clientY-b.y-b.height/2)<=b.width*.52){
   requestBoost();k.boostSent=rushTap
  }
 }
 if(k.id==='load'&&!k.grab&&Math.abs(e.clientY-k.y0)>=8)k.dir=e.clientY<k.y0?1:-1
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
function heads(){vis('netNames',mode==='run'&&isRace());
 const ready=mode==='ready';
 if(ready)useHD();
 vis('start',ready&&screenMode==='maps');vis('hub',ready&&screenMode==='home');vis('boutique',ready&&screenMode==='shop');vis('fitting',ready&&screenMode==='fit');
 vis('prefs',ready&&screenMode!=='fit');vis('phone',ready&&canScan());vis('run',mode==='run');vis('race',mode==='run');vis('veil',mode==='pause');vis('academy',mode==='help');
 vis('finishScreen',mode==='finish'||mode==='netwait');
 document.body.classList.toggle('racing',mode==='run'&&isRace());vis('help',!(online()&&mode==='run'));vis('pause',mode==='run');$('pause').setAttribute('aria-label',online()?'退出比赛':'暂停');vis('view',mode==='run');vis('hud',mode==='run'||(ready&&screenMode!=='shop'));updateAudio(state);
}
let clip=[],clipClock=0,replayMode='pause',cursor=0,rolling=false,repaint=false;
function remember(s){
 if(s.t-clipClock>=.0166){
  clipClock=s.t;
  clip.push({...s});if(clip.length>480)clip.shift()
 }
}
function watch(){
 if(!clip.length)return;
 replayMode=mode;mode='review';hideOpponents();cursor=0;rolling=true;repaint=true;clearParticles();heads();vis('review',true);
 ui('playback','暂停');
}
function leaveReview(){
 vis('review',false);mode=replayMode;heads();drawNow=true;clearParticles()
}
$('live').onclick=leaveReview;$('reviewBtn').onclick=watch;
$('playback').onclick=()=>{if(cursor>=clip.length-1)cursor=0;rolling=!rolling;ui('playback',rolling?'暂停':'播放')};
$('rewind').onclick=()=>{cursor=0;rolling=true;repaint=true;clearParticles();ui('playback','暂停')};
$('scrub').oninput=e=>{cursor=+e.target.value/1000*(clip.length-1);rolling=false;repaint=true;ui('playback','播放');clearParticles()};
function drawReview(dt){
 if(!rolling&&!repaint)return;
 const last=clip.length-1;
 if(rolling)cursor=Math.min(last,cursor+dt*30);
 let i=Math.floor(cursor),s=clip[i];if(!s)return;
 if(cursor>=last){rolling=false;ui('playback','播放')}
 $('scrub').value=1000*cursor/(last||1);
 $('scrub').style.setProperty('--played',100*cursor/(last||1)+'%');
 ui('revTime',(s.t-clip[0].t).toFixed(1)+' s');
 ui('revStatus',s.fall?s.why:s.warning||s.tactic+(s.air?'　偏角 '+Math.round(abs(s.angle))+'°':''));
 cameraFollow(s,dt*.5,'review',repaint);animatePlayer(s,repaint?.28:dt*.5,false);snowFX(s,rolling?dt*.5:0,false);
 renderer.render(scene,cam);repaint=false
}
function play(computer=false){
 if(!online()&&!canRide(mapID))return;
 flushSnow();
 if(matchType==='race'&&computer!==true){menuRaces();return}
 if(online()&&!multi.room)return;
 practiceDrill=null;settled=null;lesson=0;lessonEnd=0;lessonPhase=0;gatePenalty=0;ranking=1;rivals=[];hideOpponents();
 if(matchType==='race')makeRivals();vis('charge',true);vis('gateCue',isRace());vis('rushFX',false);
 clip=[];clipClock=0;initAudio();clearKeys();state=setupCourse();clearParticles();drawNow=true;mode='run';acc=0;prior=performance.now();lastGate=0;heads();pulse(450,.18,.056)}
function reset(){flushSnow();hideOpponents();if(matchType==='school')matchType='free';refreshHome();clip=[];clipClock=0;clearKeys();state=setupCourse();clearParticles();mode='ready';drawNow=true;heads()}
function resume(){
 if(mode==='finish'){if(matchType==='career'){setMap(nextStation(mapID));reset()}else if(matchType==='school'){reset()}else play(true);return}
 if(previous==='ready'){reset();return}
 clearKeys();mode='run';drawNow=true;acc=0;prior=performance.now();heads();initAudio()
}
function clearHeldTricks(){
 state.charging=0;state.foot=0;state.pivot=0;state.plant=0;state.flipHold=false;state.old=blank()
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
$('go').onclick=play;$('sound').onclick=toggleAudio;$('pause').onclick=()=>overlay('pause');$('help').onclick=$('openHelp').onclick=$('pauseGuide').onclick=openGuide;$('view').onclick=changeView;
$('continue').onclick=resume;$('back').onclick=reset;
const keysValid='Space Enter KeyJ ShiftLeft ShiftRight KeyA KeyD KeyW KeyS ArrowUp ArrowDown ArrowLeft ArrowRight KeyE KeyQ KeyC KeyZ KeyV KeyB KeyX KeyF KeyG KeyP KeyM KeyH KeyR Escape Tab'.split(' ');
window.addEventListener('keydown',e=>{
 let k=e.code;
 if(!$('boot').hidden||$('trailMap').open)return;
 if(online()&&!$('netExit').hidden){if(k==='Escape'||k==='KeyP')netQuit(false);return}
 if(screenMode==='shop'&&mode==='ready'){shopKey(e);return}
 if(screenMode==='fit'&&mode==='ready'){if(k==='Escape'&&identityReview)openStep(0);else if(k==='Escape'&&save.joined)$('cancelFit').click();else if(kitTab)rackKey(e);return}
 if(panelOpen){if(k==='Escape')backPanel();return}
 if(mode==='help'){guideKey(e);return}
 if(mode==='pause'){pauseKeys(e);return}
 if(mode==='finish'||mode==='netwait'){
  if(e.metaKey||e.ctrlKey||e.altKey||k==='Tab')return;
  if(k==='Escape'){e.preventDefault();if(!$('detailView').hidden)selectFinishTab(false);else if(!online())reset();return}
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
 if(mode==='ready'&&screenMode==='maps'&&!e.metaKey&&!e.altKey&&!e.ctrlKey&&['ArrowLeft','ArrowRight'].includes(k)){
  e.preventDefault();if(!e.repeat)choose(k==='ArrowLeft'?-1:1);return
 }
 if(mode==='ready'&&k==='Escape'){navTo('home');return}
 if(mode==='ready'&&e.target.tagName==='BUTTON'&&k==='Enter')return;
 if(mode==='review'){
  if(k==='Escape'||k==='KeyP'){e.preventDefault();leaveReview()}
  if(k==='Space'&&!e.repeat){e.preventDefault();$('playback').click()}
  return
 }
 if(e.target.tagName==='SELECT'||e.metaKey||e.ctrlKey||e.altKey||!keysValid.includes(k))return;
 if(k==='Tab'&&mode!=='run')return;e.preventDefault();if(e.repeat)return;
 if(k==='KeyM'){toggleAudio();return}
 if(k==='KeyH'){openGuide();return}
 if(k==='KeyR'&&mode!=='ready'){if(!online())play(true);return}
 if(mode==='ready'&&['Space','Enter','KeyW','ArrowUp'].includes(k)){play();if(k==='Space'||k==='Enter')return}
 if(mode==='run'){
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
function update(s,u){
 ui('velocity',Math.round(s.speed*3.6));ui('timer',strtime(s.t));ui('remaining',remainingMetres(s.d).toLocaleString('en-US')+' m');ui('stage',SECTIONS[s.section]);$('progress').style.width=(mileage(s.d)/survey().length*100)+'%';
 ui('score',(isRace()&&s.streak?'连门 ×'+s.streak+'　':'')+(s.points+s.chain).toLocaleString('en-US'));ui('gate',s.pass+' / '+(gates.length-gateOffset));ui('switches',s.turns);
 ui('edgeRead',s.fall?'失衡':s.air?'腾空':s.ice?'冰面':abs(s.edge)<.12?(s.stance%2?'反脚':'平板'):(s.edge*leadSign*(s.stance%2?-1:1)<0?'前刃 ':'后刃 ')+Math.round(abs(s.edge)*63)+'°');ui('move',s.fall?'恢复中':s.tactic);
 let danger=s.fall||s.warning||s.delay||(s.air&&abs(s.angle)>35);
 vis('panic',danger);vis('call',s.tipT>0&&!danger);
 if(danger){
  ui('risk',s.fall?s.why:s.warning||(s.delay?'松刃回中':s.angle>0?'向左修角':'向右修角'));
  ui('avoid',s.fall?s.rescue:s.air?'落地偏差 '+Math.round(abs(s.angle))+'°':'');
  $('riskbar').style.width=100*(s.fall?s.fall/1.38:s.delay?s.delay/.24:s.air?abs(s.angle)/90:s.danger)+'%';
 }
 if(s.tipT>0){ui('award',s.tip);ui('reason',s.tipDesc);$('call').style.opacity=clamp(s.tipT*4)}
 let gauge=s.air||s.charging||s.foot;
 vis('guideMeter',gauge&&!s.fall);if(gauge){
  let width=s.air?abs(s.angle)/90:s.charging?s.charging/.6:s.flipHold?abs(s.pivot)/PI:clamp(s.pressT/.72);
  ui('gText',s.air?'预计偏角  '+Math.round(abs(s.angle))+'°':s.charging?'蓄力 '+Math.round(width*100)+'%　'+Math.round(abs(s.spin)*500*(.36+.6*s.charging))+'°':(s.foot>0?'板头':'板尾')+(s.flipHold?'压转 '+Math.round(width*180)+'°'+(width>=.99?' · 松手':''):u.balanceOnly?'平衡':s.pressT<.30?' · 保持压板':' · 横推转体'));
  $('gLength').style.width=(width*100)+'%';$('gLength').style.background=s.air&&abs(s.angle)>35?'#ffae72':'#80ffea'
 }
 let txt='';
 if(!danger&&!gauge){
  if(mapID===0&&startID===2&&s.t<6)txt=touchUI?'轻推方向杆，避免冰面满舵':'按住 X 再转弯，冰面别满舵';
  else if(s.stop)txt=touchUI?'上推方向杆重新起滑':'按 W 重新起滑';
  else if(s.t<6&&s.turns<1)txt=touchUI?'按住「刃」，左右推杆连弯':'按住 Shift，A / D 交替刻滑';
  else if(s.t>7&&s.t<13&&!s.tricks)txt=touchUI?'长按板头或板尾，横推转体':'按住 V，稍等再按 D，转到 180° 松手';
  else if(s.t>16&&s.t<21&&!s.airs)txt=touchUI?'「跳」蓄满后横拖，松手转体':'空格蓄满，按住 E 再松空格转 180°';
  else if(s.t>24&&s.t<28)txt=touchUI?'点右上角相机切换视角':'Tab 切换镜头　·　H 查看操作';
 }
 const flowHint=raceHUD(s,danger,gauge,u);
 if(matchType==='school'&&lesson<lessons.length&&!danger&&!gauge){
  let tip=lessons[lesson][touchUI?1:2];
  if(lesson===6&&s.energy<100)tip=(touchUI?'按住「刃」蓄能　':'按住 Shift 蓄能　')+s.energy+' / 100';
  txt=(lesson+1)+'/'+lessons.length+'  '+tip;
 }else if(flowHint&&(s.releaseTime>0||s.energy===100||isRace()))txt=flowHint;
 const duel=isRace(),story=matchType==='career';vis('objective',duel||story);
 if(duel){ui('objective',liveRaceText());drawPlaces();txt=flowHint}
 if(story)ui('objective',objectives(s).map((a,i)=>a.done?'★ '+['旗门','换刃',({flip:'平花',air:'落地',time:'冲线',arc:'刻滑'})[goalType(mapID)]][i]:i===2&&goalType(mapID)==='time'?'剩余 '+Math.max(0,Math.ceil(a.req-a.value))+'s':['门','换刃',({flip:'平花',air:'落地',arc:'刻滑 m'})[goalType(mapID)]][i]+' '+a.value+'/'+a.req).join('　'));
 if(practiceDrill&&!danger&&!gauge)txt=practiceCue(s);
 vis('hint',!!txt);if(txt)ui('hint',txt);
 if(touchUI){
  $('knob').style.transform='translate('+(-50+u.x*82)+'%,'+(-50+u.y*82)+'%)';
  $('edge').classList.toggle('on',u.edge);$('load').classList.toggle('on',!!(u.load||u.grab));$('jump').classList.toggle('on',u.jump);
  $('load').classList.toggle('inAir',!!s.air);
  $('lh').classList.toggle('held',s.air?u.grab:s.foot>0);
  $('lt').classList.toggle('held',!s.air&&s.foot<0);
  ui('lh',s.air?'抓板':'↑ 板头');vis('lt',!s.air)
 }
}
let launchDone=false,prevReady=0,prevNetDraw=0;
function endBoot(){
 if(launchDone||bootFailed||lost||!skyImg.image||!pineImg.image)return;
 launchDone=true;bootProgress(100,'雪场已就绪');setTimeout(requestHD,650);
 setTimeout(()=>{if(!lost){$('boot').classList.add('fade');setTimeout(()=>{if(!lost){vis('boot',false);$('boot').classList.remove('fade')}},300)}},Math.max(80,550-(performance.now()-startLoad)))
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
 if(atlasFlight&&!lost&&mode==='ready'){if(!document.hidden)drawFlight(now);requestAnimationFrame(frame);return}
 if(launchDone&&((document.hidden&&!drawNow)||(mode==='ready'&&!drawNow&&(panelOpen||trailMap.open||now-prevReady<1000/(spinPointer?60:15)))||(online()&&mode==='run'&&now-prevNetDraw<1000/52))){requestAnimationFrame(frame);return}
 if(mode==='ready')prevReady=now;prevNetDraw=now;

 let dt=prior?clamp((now-prior)/1000,0,.075):DT;prior=now;
 if(!lost&&mode==='pause'){if(drawNow)drawPause(pausedPose||state);requestAnimationFrame(frame);return}
 if(!lost&&mode==='help'){renderGuide(dt);requestAnimationFrame(frame);return}
 if(!lost&&mode==='review'){drawReview(dt);requestAnimationFrame(frame);return}
 if(!lost&&(mode==='ready'||mode==='run'||drawNow)){
  clockT+=dt;let u=input(),s=state;
  if(mode==='run'){
   if(online())acc=netDelta(now,s);else acc+=dt;let falls=s.fails,oldRush=s.boosts,lastEnergy=s.energy,oldMoves=s.slings+s.links+s.pumps,comb=s.combo,passed=s.pass,wasAir=s.air;
   const beforeTicks=s.snowTicks,beforeMeters=s.snowMeters;
   while(acc>=DT&&!s.finished){if(online())queueInput(s,u);stepRace(s,u);if(practiceDrill)checkPractice(s,u);rushTap=false;u.boost=false;trainingStep(s);remember(s);acc-=DT}
   if(!online())logSnow(s.snowTicks-beforeTicks,s.snowMeters-beforeMeters);
   if(s.fails!==falls)pulse(137,.41,.21,39);else if(s.pass>passed)pulse(900,.19,.056,1340);else if(s.combo>comb)pulse(610,.12,.035,844);
   if(s.slings+s.links+s.pumps>oldMoves){pulse(292,.27,.077,1170);pulse(112,.43,.083,432)}
   else if(s.boosts>oldRush)pulse(126,.55,.105,820);else if(s.energy===100&&lastEnergy<100)pulse(670,.22,.053,1350);
   if(wasAir&&!s.air)pulse(108,.16,.13,44);
   if(online())netOpponents(s,dt);moveRivals(s);updateAudio(s);update(s,u);
   if(save.detail==='auto'&&resolution>.64){slowTime=Math.max(0,slowTime+(dt>.036?dt:-dt*.55));if(slowTime>1.35){slowTime=0;resolution=Math.max(.63,resolution-.125);resize()}}
  }
  if(mode==='ready'&&screenMode==='shop'){
   animatePlayer(s,dt,true);renderStudio();drawNow=false;requestAnimationFrame(frame);return
  }
  cameraFollow(s,dt,mode,drawNow);animatePlayer(s,dt,mode==='ready');snowFX(s,dt,mode==='ready');
  if(mode==='ready'&&screenMode==='home'){
   // The lobby always has night lighting, even when a sunset run is selected.
   updateBadge();
   sky.material.uniforms.resort.value=snowMat.uniforms.theme.value=0;
   renderer.render(scene,cam);
   sky.material.uniforms.resort.value=snowMat.uniforms.theme.value=mapID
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
  else if(reason!=='冲刺中'&&!state.fall)note(state,'暂时无法冲刺',{'落地后':'落稳后再点冲刺','松刹车':'先松开刹车','松压板':'先松开压板','先起滑':'先向前起滑'}[reason],.9);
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
 ui('boostName',s.boost?(s.boostTotal>2.35?'连冲中':'冲刺中'):link?'+0.45 s':can?(touchUI?'点击':'J 冲刺'):s.flowRate?'+'+s.flowRate+'/秒':reason==='蓄能'?'冲刺蓄能':reason);
 if(touchUI)ui('edgeTip',can?'↑ 上滑冲刺':s.boost?'转向减速':'按住蓄能');
 ui('gateCue',(next?'蓝 '+arrow(next.x)+(hasGold?'　金 '+arrow(next.gold):outer?'　紫 '+arrow(next.carve):''):'终点')+'　'+Math.ceil(mileage(next?.d??TOTAL)-mileage(s.d))+' m');
 $('gateCue').classList.toggle('double',hasGold);$('gateCue').classList.toggle('outer',outer);
 vis('rushFX',s.boostFX>.025);$('rushFX').style.opacity=s.boostFX*.88;
 const wake=!danger&&!gauge&&!link&&s.windTime>0;
 $('hint').classList.toggle('wake',wake);
 $('hint').classList.toggle('peel',wake&&s.windReady>0);
 if(wake)$('hint').style.setProperty('--wake',(s.windReady?s.windReady/1.4:s.windTime/WIND_TIME)*100+'%');
 if(danger||gauge)return '';
 if(link)return touchUI?'点冲  »  回弹连冲':'J  »  回弹连冲';
 if(s.pumpTime>0)return touchUI?'上推一次  ↑  落地加速':'点按 W  ↑  落地加速';
 if(wake)return s.windReady?'‹‹   变线超车   ››':'跟滑蓄势';
 if(s.releaseTime>0&&!s.boost&&can)return touchUI?'回中  »  刃上滑连冲':'松刃回中  »  接冲刺';
 if(s.stop)return touchUI?'上推方向杆重新起滑':'按 W 重新起滑';
 if(outer&&d<65)return d>21?'蓝门抄近道　紫门刻滑提速':(next.inward<0?'紫门 ← 向左刻滑':'紫门 → 向右刻滑');
 if(hasGold&&d>10)return next.d-s.cleanAt<=28?'金门已点亮':'蓝门稳过　金门前转体 180°';
 if(can)return touchUI?(u.edge?'向上滑到「冲」即可加速':'能量已满，点「冲」加速'):'能量已满，按 J 冲刺';
 if(s.releaseTime>0&&!s.boost)return '松刃回中，出弯提速';

 if(s.surge||s.boost)return '';
 if(isRace()&&s.t<4)return touchUI?'按住刃  ›  换刃  ›  冲':'Shift  ›  换刃  ›  J';
 if(isRace()&&s.t>=4&&s.t<7&&ranking>1&&!s.boost)return '跟住前方滑手  ›  变线超车';
 return ''
}
