let pausedPose=null;
// Pause is a frozen snapshot. Use the existing camera and meshes, without stepping the race.
function showPause(s){
 ui('backLabel',returnLabels[matchType]);vis('pauseHome',matchType!=='school');
 vis('reviewBtn',clip.length>6);
 ui('pauseMode',({race:'电脑竞速',school:'新手课',free:'自由滑',career:'生涯赛'})[matchType]+'　/　'+strtime(s.t));
 ui('pauseMap',course.name);ui('pauseSegment',SECTIONS[s.section]);
 $('pauseFill').style.width=(mileage(s.d)/survey().length*100)+'%';
 all('.pauseTrack i',(b,i)=>b.style.left=mileage(starts[i+1])/survey().length*100+'%');
 const extra=matchType==='race'?'第 '+ranking+' / '+(rivals.length+1)+' 名　·　罚时 +'+gatePenalty.toFixed(1)+' s':
  matchType==='school'?'课程 '+Math.min(lesson+1,lessons.length)+' / '+lessons.length:'已滑 '+Math.round(s.snowMeters)+' m';
 ui('intro',extra+'　·　剩余 '+remainingMetres(s.d)+' m');
 $('stats').innerHTML=[['技巧与旗门',s.points+s.chain],['通过旗门',s.pass+' / '+(gates.length-gateOffset)],['干净换刃',s.turns],['花式完成',s.tricks],['最长刻滑',s.bestArc.toFixed(1)+' m'],['摔倒次数',s.fails]].map(([n,a])=>'<div>'+n+'<b>'+a+'</b></div>').join('');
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
  e.preventDefault();
  const list=Array.from($('veil').querySelectorAll('.pauseStack button')).filter(b=>b.offsetWidth);
  const i=list.indexOf(document.activeElement),dir=['ArrowDown','ArrowRight'].includes(key)?1:-1;
  list[(i+dir+list.length)%list.length].focus();return
 }
 if(key==='Enter'&&e.target.tagName==='BUTTON')return;
 const action={Escape:pauseBack,KeyP:resume,KeyH:openGuide,KeyM:toggleAudio,Space:resume,Enter:resume,KeyR:()=>play(true,!!state.introRace)}[key];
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
 for(const ch of chunks)ch.group.visible=ch.from<s.d+(lowQuality?155:225)&&ch.to>s.d-44;
 animatePlayer(s,.24,false);frameDemo(tall,true);renderer.render(scene,cam);drawNow=false
}
$('pauseDetails').onclick=()=>pausePage(true);
$('dataBack').onclick=()=>pausePage(false);
$('pauseRestart').onclick=()=>play(true,!!state.introRace);
$('close').onclick=pauseBack;
