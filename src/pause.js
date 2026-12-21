let pausedPose=null;
// Pause is a frozen snapshot. Use the existing camera and meshes, without stepping the race.
function setEdgeChoice(manual){
 save.manualEdge=manual;commit();showHands(touchUI);
}
$('arcSide').onclick=()=>setEdgeChoice(false);
$('arcKey').onclick=()=>setEdgeChoice(true);
// Adventure-only actions are part of the engine, not the first-paint ticket.
const rideActions=document.createElement('div');
rideActions.className='rideActions';
$('pauseRestart').before(rideActions);
rideActions.append($('pauseRestart'));
rideActions.insertAdjacentHTML('beforeend','<button id="bankRun" hidden><svg viewBox="0 0 24 24"><path d="M5 21V4m0 1q4-3 8 0t7 0v9q-4 3-7 0t-8 0"/></svg><b id="bankLabel">收板结算</b></button>');
function showPause(s){
 vis('bankRun',canBankRide(s));
 $('bankRun').classList.remove('confirm');ui('bankLabel','收板结算');
 const adventure=matchType==='adventure',clinic=matchType==='clinic';
 ui('backLabel',returnLabels[runDestination(s)]);vis('pauseHome',matchType!=='school'&&runDestination(s)!=='home');
 vis('reviewBtn',clip.length>6);
 ui('restartLabel',s.practiceIndex!=null?'重新跟练':matchType==='school'?'从头练习':'重新出发');
 ui('pauseMode',({adventure:'雪道冒险',clinic:'动作练习',race:'电脑竞速',school:'新手课',free:'自由滑',career:'生涯赛'})[matchType]+'　/　'+strtime(s.t));
 ui('pauseMap',s.practiceIndex!=null?drillName(s.practiceIndex):adventure?journeyZone(s.d):course.name);ui('pauseSegment',adventure?bestText(s):SECTIONS[s.section]);
 $('pauseFill').parentElement.hidden=adventure;
 if(!adventure){
  $('pauseFill').style.width=(clinic?Math.min(100,s.d/96*100):mileage(s.d)/survey().length*100)+'%';
  all('.pauseTrack i',(b,i)=>b.style.left=(clinic?(i+1)*25:mileage(starts[i+1])/survey().length*100)+'%')
 }
 const extra=matchType==='race'?'第 '+ranking+' / '+(rivals.length+1)+' 名　·　罚时 +'+gatePenalty.toFixed(1)+' s':
  matchType==='school'?(s.firstSlide?'首滑 '+(lesson+1)+' / '+firstMoves.length:'进阶练习 '+(lesson+1-firstMoves.length)+' / '+(lessons.length-firstMoves.length)):'已滑 '+Math.round(s.snowMeters)+' m';
 ui('intro',adventure?(postText(s,true)||'已滑 '+distanceText(s.d)+'　·　剩余 '+s.hearts+' 颗心')+'　·　已补血 '+s.healed+'/'+medLimit:clinic?'看示范或重练本次起跳':extra+'　·　剩余 '+remainingMetres(s.d)+' m');
 $('stats').innerHTML=[['技巧与旗门',s.points+s.chain],adventure?['补给',s.supplies]:clinic?['跳台落稳',s.rampLands]:['通过旗门',s.pass+' / '+(gates.length-gateOffset)],['干净换刃',s.turns],['花式完成',s.tricks],['最长刻滑',s.bestArc.toFixed(1)+' m'],['摔倒次数',s.fails]].map(([n,a])=>'<div>'+n+'<b>'+a+'</b></div>').join('');
 pausePage(false);drawNow=true
}
function pausePage(data){
 vis('pauseData',data);vis('pauseMain',!data);
 ui('title',data?'本局数据':'已暂停');$('veil').classList.toggle('showData',data);
 $(data?'dataBack':'continue').focus({preventScroll:true})
}
function pauseBack(){if(!$('pauseData').hidden)pausePage(false);else resume()}
function pauseKeys(e){
 if(e.metaKey||e.ctrlKey||e.altKey)return;
 const key=e.code;
 if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(key)){
  if(e.target.type==='range')return;
  e.preventDefault();
  const list=Array.from($('veil').querySelectorAll('.pauseStack button')).filter(b=>b.offsetWidth);
  const i=list.indexOf(document.activeElement),dir=['ArrowDown','ArrowRight'].includes(key)?1:-1;
  list[(i+dir+list.length)%list.length].focus();return
 }
 if(key==='Enter'&&e.target.tagName==='BUTTON')return;
 const action={Escape:pauseBack,KeyP:resume,KeyH:openGuide,Space:resume,Enter:resume,KeyR:restartRun}[key];
 if(action){e.preventDefault();if(!e.repeat)action()}
}
function drawPause(s){
 const tall=innerWidth<=innerHeight*1.04;
 hideOpponents();
 const y=heightAt(s.d),heading=s.yaw*.62+.66*leadSign;
 const r=tall?7.6:3.93*Math.max(1,1.42/cam.aspect);
 cam.position.set(s.x-Math.sin(heading)*r,y-slopeAt(s.d)*r*Math.cos(heading)+1.1+s.loft*.73,-s.d+Math.cos(heading)*r);
 cam.lookAt(s.x,y+.75+s.loft*.86,-s.d);
 cam.fov=42;cam.updateProjectionMatrix();sky.position.copy(cam.position);
 showTerrain(s.d);
 animatePlayer(s,.24,false);frameDemo(tall,true);renderer.render(scene,cam);drawNow=false
}
$('pauseDetails').onclick=()=>pausePage(true);
$('dataBack').onclick=()=>pausePage(false);
$('bankRun').onclick=()=>{
 if(mode!=='pause'||!canBankRide(state))return;
 if(!$('bankRun').classList.contains('confirm')){
  $('bankRun').classList.add('confirm');ui('bankLabel','确认收板');return
 }
 if(bankAdventure(state)){rideStats.finish(state);pulse(540,.5,.12,1080);overlay('finish')}
};
$('pauseRestart').onclick=()=>{rewindSchool();restartRun()};
$('close').onclick=pauseBack;
