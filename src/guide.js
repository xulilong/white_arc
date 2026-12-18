// Each chapter drives a fresh, unscored rider through the same fixed-step simulation as a run.
// Steps contain the starting time, instruction, keyboard chord and touch gesture.
const drills=[
 {tab:'刻滑',title:'连续换刃',en:'CARVING',end:3.55,
  icon:'M8 28C30 22 1 13 23 4M15 28C37 22 8 13 30 4M3 8l5-4m-5 9 5-4',
  steps:[[0,'向左立刃，稳住约一秒','Shift + A','刃 + 左推'],[1.22,'保持立刃，向右换边','Shift + D','刃 + 右推'],[2.51,'松刃回中，出弯提速','松开双键','松刃 + 回中']],
  tip:'干净换刃 +20　1.18 秒内松刃回中可回弹',
  input:t=>({x:t<1.22?-1:t<2.51?1:0,edge:t<2.51})},
 {tab:'冲刺',title:'蓄能冲刺',en:'BOOST',end:3.9,
  icon:'M18 3 7 18h9l-3 11 13-17h-9zM3 9h5M2 13h3m18 8h5m-8 4h5',
  steps:[[0,'按住刃，持续蓄能','Shift','按住刃'],[.88,'带方向刻滑，加快蓄能','Shift + D','刃 + 右推'],[2,'攒满 100，回正冲刺','J','点冲']],
  tip:'直滑 +6/秒　刻滑 +18/秒　冲刺 2.35 秒',
  mobileTip:'刃 ↑ 冲　加速 2.35 秒，刹车中断',
  input:t=>({edge:t<1.91,x:t>=.88&&t<1.91?1:0,boost:t>=2&&t<2.05})},
 {tab:'控速',title:'搓雪刹停',en:'SPEED CONTROL',end:4.25,
  icon:'M3 20l24 4c1 0 2-1 2-2M5 16l22 4M4 8l9 5M14 5l5 8m5-5-1 6M2 25h8',
  steps:[[0,'松刃，向左搓雪','A','左推'],[.93,'横板减速，直到停稳','按住 S','下拉到底'],[2.94,'重新起滑，收身加速','W','向上推']],
  tip:'X + 方向键微调　冰面提前减速',
  mobileTip:'冰面提前减速，轻推方向杆',
  input:t=>({x:t<.93?-1:0,y:t<.93?0:t<2.94?1:-1})},
 {tab:'平花',title:'平花压转',en:'NOSE BUTTER',end:2.52,
  icon:'M6 23 23 7q5-4 6 1L12 25q-6 5-6-2ZM4 16a12 12 0 0 1 12-12m-4-3 4 3-4 4m16 9a12 12 0 0 1-12 11m4-4-4 4 4 3',
  steps:[[0,'压住板头约 0.35 秒','按住 V','按住板头'],[.4,'保持压力，向右旋转','V + D','向右拖动'],[1.56,'转满 180°，松手滑出','松开双键','松手']],
  tip:'K / L 一键正反压转　连按两次 360°',
  mobileTip:'点花 180°　连点 360°　接跳连招',
  input:t=>({load:t<1.56?.72:0,x:t>=.4&&t<1.56?1:0})},
 {tab:'起跳',title:'蓄力起跳',en:'OLLIE',end:2.85,
  icon:'M2 24q9 1 15-8v10H2m19 0h9M10 14 23 4m-8 0h8v8m-5 4 8-6',
  steps:[[0,'先压板尾，准备回弹','按住 B','按住板尾'],[.72,'松压后迅速蓄力','按住 Space','按住跳'],[1.4,'松开起跳，顺坡落地','松开 Space','松开跳']],
  tip:'松压后 0.22 秒内蓄力　板尾 Ollie · 板头 Nollie',
  input:t=>({load:t<.67?-.72:0,jump:t>=.72&&t<1.4})},
 {tab:'转体',title:'空中转体',en:'AIR SPIN 360',end:2.32,
  icon:'M6 12a12 8 0 1 0 5-3M5 6l1 6 6-1M16 3v11m-4-7 4-4 4 4M11 28h10',
  steps:[[0,'蓄满 0.6 秒，选转向','Space + C','按跳右拖到底'],[.87,'松开起跳，空中抓板','松空格 按G','松跳 按抓板'],[1.44,'提前松手，修正落角','A / D','左右微调']],
  tip:'Q/E 半圈　Z/C 一圈　大台 I / O 空翻　Shift + C + E 转三圈',
  mobileTip:'跳键横拖 180° / 360°　大台长拖转多圈，上下拖空翻',
  input:t=>({jump:t<.87,spin:t<.87?1:0,grab:t>=.87&&t<1.44})},
 {tab:'防摔',title:'化解卡刃',en:'EDGE RECOVERY',end:3.05,
  icon:'M16 3 4 7v8q0 9 12 14 12-5 12-14V7ZM10 15l4 5 8-9',
  steps:[[0,'先向左搓雪','A','左推'],[.82,'松刃回中，收住横滑','松开 A','回中'],[1.63,'横滑结束，再压右刃','Shift + D','刃 + 右推']],
  tip:'横滑时别反压刃，压板时别长按 F',
  mobileTip:'失衡警告 → 松刃、方向回中',
  input:t=>({x:t<.82?-1:t<1.63?0:1,edge:t>=1.63})},
 {tab:'镜头',title:'切换视角',en:'CAMERA',end:5.4,
  icon:'M3 10h6l3-5h8l3 5h6v16H3ZM21 17a5 5 0 1 1-10 0 5 5 0 1 1 10 0',
  steps:[[0,'跟随视角，观察板刃','默认','默认'],[1.8,'远景视角，预判旗门','Tab','点相机'],[3.6,'低机位，观察雪面','Tab','再点一次']],
  tip:'P 暂停　R 重滑　H 教学',
  mobileTip:'右上角切镜头或暂停　过门 +100 分',
  input:t=>({x:Math.sin(t*2.5)*.78,edge:true})},
 {tab:'跳台',title:'跳台转体',en:'KICKER 360',end:4.65,
  icon:'M2 24h6q9 0 13-13v13z M11 13Q17 1 28 9m-1-5 1 5-5 1',
  steps:[[0,'对准台面，直线接近','方向回中','松开方向杆'],[1.15,'按住到离台，自动起跳','空格 + C','按住跳向右拖'],[2.7,'松手，顺坡落地','松开双键','松开跳']],
  tip:'小跳台也能转体　Q / E 半圈　Z / C 一圈',
  mobileTip:'按住跳横拖，离台后松开　方向杆修角',
  input:t=>({jump:t>=1.15&&t<2.7,spin:t>=1.15&&t<2.7?1:0})},
 {tab:'空翻',title:'大跳台空翻',en:'BACKFLIP',end:5.05,
  icon:'M26 12a11 11 0 1 0 0 8m0-15v8h-8 M9 19l8-9m-4 10 6-3-2-5m4-5 2 1',
  steps:[[0,'对准大跳台正中','方向回中','松开方向杆'],[1.1,'蓄力，保持到离台','空格 + O','按跳向下拖'],[2.78,'松手，等雪板转正','松开双键','松开跳']],
  tip:'I 前翻　O 后翻　大跳台才有足够腾空时间',
  mobileTip:'向上拖跳键前翻，向下拖后翻　离台再松手',
  input:t=>({jump:t>=1.1&&t<2.78,invert:t>=1.1&&t<2.78?1:0})}
];
function demoClip(index){
 const drill=drills[index],s=fresh(),samples=[];
 s.d=5;s.x=centerAt(5)+(index===0?4:index===1?-4:0);
 if(index>=8){s.d=s.x=0;s.speed=14}
 if(index===1)s.energy=82; // Show the last stretch of charging and a complete boost trigger.
 for(let frame=0;frame<Math.round(drill.end/DT);frame++){
  step(s,{...blank(),...drill.input(frame*DT)});
  if(frame%2===0)samples.push({...s})
 }
 return samples
}

// Practice starts a regular free run. Only the prompt is specific to the chosen chapter.
let practiceDrill=null;
function checkPractice(s,u){
 const p=practiceDrill;
 if(s.fall){p.skid=p.neutral=0;return}
 const landed=(s.cleanAir||0)>(p.lands||0);
 p.lands=s.cleanAir||0;
 if(p.index===6){
  if(!u.edge&&abs(s.slip)>.33&&s.low<.1){p.skid=sg(s.slip);p.neutral=0}
  if(p.skid&&!u.edge&&abs(u.x)<.15&&abs(s.slip)<.15)p.neutral=p.skid;
 }
 let passed=false;
 switch(p.index){
  case 0:passed=s.bonus>0;break;
  case 1:passed=s.boosts>0;break;
  case 2:passed=s.stop;break;
  case 3:passed=s.flips>(p.flips||0);p.flips=s.flips;break;
  case 4:passed=landed&&s.chargeType<0;break;
  case 5:passed=landed&&s.d-s.cleanAt<.3&&abs(s.yawSpin-s.spinStart)>1.5*PI;break;
  case 6:passed=p.neutral*s.edge<-.57&&abs(s.slip)<.14;break;
  case 7:passed=lens!==p.lens;break;
  case 8:passed=landed&&s.rampLands&&s.maxSpin>=180;break;
  case 9:passed=landed&&s.inversions>0;break
 }
 if(passed){
  practiceDrill=null;note(s,drills[p.index].title+'完成',p.index>=8?'准备下一次试跳':'继续自由滑行',1.9);pulse(720,.16,.05,1020)
 }
}
function practiceCue(s){
 const {index}=practiceDrill,drill=drills[index];
 const hints=[
  s.releaseTime>0?'松刃并回中，触发出弯回弹':s.arc?'保持立刃，换到另一侧':'向一侧立刃，稳住约一秒',
  s.energy===100?(touchUI?'点「冲」提速':'按 J 提速'):(touchUI?'按住「刃」蓄能　':'按住 Shift 蓄能　')+s.energy+' / 100',
  touchUI?'下拉方向杆直到停稳':'按住 S 直到停稳',
  touchUI?'点花半圈 · 连点一圈':'K / L 半圈 · 连按两次一圈',
  touchUI?'先压板尾，再长按跳，松手起跳':'先压 B，松开后立刻按住空格蓄力，松开起跳',
  touchUI?'按跳蓄满，向右拖到底再松手':'空格蓄满，按住 C 再松空格',
  touchUI?'搓雪后回中，再按刃换方向':'按 A 搓雪，松开回中，再按 Shift + D',
  touchUI?'点右上角相机切换镜头':'按 Tab 切换镜头',
  touchUI?'按住跳横拖，离台再松开':'按住空格 + C，离台再松开',
  touchUI?'按住跳下拖，离台再松开':'按住空格 + O，离台再松开'
 ];
 return drill.tab+'　·　'+hints[index]
}
const coach={index:0,time:0,rate:.5,playing:true,dirty:true,step:-1,clip:[],origin:'ready',touch:false};
// Temporarily borrow a separate piste for coaching. Preserve generated adventure
// segments and the paused run's exact course, even if the player changes lessons.
function restoreLessonTrack(){
 const keep=coach.saved;if(!keep)return;
 ({mapID,course,TOTAL,starts,SECTIONS,gates,features,matchType,courseStyle,bigLesson}=keep);
 coach.saved=null;rebuild()
}
function showChapter(index){
 if(index>=8||coach.saved?.matchType==='adventure'||matchType==='adventure'){
  coach.saved??={mapID,course,TOTAL,starts,SECTIONS,gates,features,matchType,courseStyle,bigLesson};
  matchType=index>=8?'clinic':'free';bigLesson=index===9;setTrack(1);rebuild()
 }else restoreLessonTrack();
 const d=drills[index];
 coach.index=index;coach.time=0;coach.step=-1;coach.clip=demoClip(index);
 clearParticles();coach.dirty=true;
 ui('coachNumber',String(index+1).padStart(2,'0')+' / '+String(drills.length).padStart(2,'0'));ui('coachEn',d.en);ui('coachTitle',d.title);
 for(const [i,b] of Array.from($('coachTabs').children).entries())b.setAttribute('aria-pressed',String(i===index));
 setGuideDevice(coach.touch);
 setDemoPlaying(!matchMedia('(prefers-reduced-motion: reduce)').matches);
 if(!coach.playing)coach.time=d.steps[1][0]*.72
}
function setGuideDevice(touch){
 coach.touch=touch;coach.step=-1;coach.dirty=true;
 $('coachKeys').setAttribute('aria-pressed',String(!touch));$('coachTouch').setAttribute('aria-pressed',String(touch));
 const d=drills[coach.index];
 ui('coachNote',touch&&d.mobileTip||d.tip);
 $('coachSteps').innerHTML=d.steps.map(([,label,k,m],i)=>{
  const keys=(touch?m:k).split(' ').map(c=>['+','/'].includes(c)?c:'<kbd>'+c+'</kbd>').join(' ');
  return '<button><i>0'+(i+1)+'</i><span>'+label+'</span><strong>'+keys+'</strong></button>'
 }).join('');
 Array.from($('coachSteps').children).forEach((button,i)=>button.onclick=()=>{
  seekDemo(d.steps[i][0]);setDemoPlaying(true)
 })
}
function setDemoPlaying(on){
 coach.playing=on;
 $('coachPlay').setAttribute('aria-label',on?'暂停示范':'播放示范');
 $('coachPlay').classList.toggle('stopped',!on)
}
function seekDemo(t){coach.time=t;coach.dirty=true;clearParticles()}
function openGuide(){
 if(online()||panelOpen||!['ready','run','pause'].includes(mode))return;
 if(waitForMoves(openGuide))return;
 coach.origin=mode;coach.touch=touchUI;coach.opponents=followers.map(op=>op.root.visible);
 coach.focus=document.activeElement;
 if(mode==='run')clearHeldTricks();
 clearKeys();hideOpponents();mode='help';heads();
 $('coachPractice').firstElementChild.textContent=coach.origin==='ready'?'去练习':'继续滑行';
 showChapter(coach.index);$('coachBack').focus({preventScroll:true})
}
function leaveGuide(practice=false){
 restoreLessonTrack();
 const origin=coach.origin;
 mode=origin;coach.clip=[];clearParticles();clearKeys();drawNow=true;prior=performance.now();
 followers.forEach((op,i)=>op.root.visible=coach.opponents[i]);
 if(practice&&origin==='ready'){
  if(coach.index>=8){bigLesson=coach.index===9;matchType='clinic';setMap(1);play();return}
  matchType='free';setMap(mapID);play(false,false,coach.index);return
 }
 if(practice&&origin==='pause'){resume();return}
 heads();
 if(coach.focus?.isConnected)coach.focus.focus({preventScroll:true})
}
function guideKey(e){
 if(e.metaKey||e.ctrlKey||e.altKey)return;
 if(e.target===$('coachSeek')&&e.code.startsWith('Arrow'))return;
 if(e.code==='Enter'&&e.target.tagName==='BUTTON')return;
 const actions={Escape:()=>leaveGuide(),KeyH:()=>leaveGuide(),KeyP:()=>leaveGuide(),
  ArrowLeft:()=>showChapter((coach.index+drills.length-1)%drills.length),
  ArrowRight:()=>showChapter((coach.index+1)%drills.length),
  Space:()=>setDemoPlaying(!coach.playing),Enter:()=>leaveGuide(true)};
 const fn=actions[e.code];if(fn){e.preventDefault();if(!e.repeat)fn()}
}
function initGuide(){
 $('coachTabs').innerHTML=drills.map(d=>'<button><svg aria-hidden="true" viewBox="0 0 32 32"><path d="'+d.icon+'"/></svg>'+d.tab+'</button>').join('');
 Array.from($('coachTabs').children).forEach((b,i)=>b.onclick=()=>showChapter(i));
 $('coachBack').onclick=()=>leaveGuide();$('coachPractice').onclick=()=>leaveGuide(true);
 $('coachKeys').onclick=()=>setGuideDevice(false);$('coachTouch').onclick=()=>setGuideDevice(true);
 $('coachPlay').onclick=()=>setDemoPlaying(!coach.playing);
 $('coachRate').onclick=()=>{coach.rate=coach.rate===.5?1:coach.rate===1?.25:.5;ui('coachRate',coach.rate+'×')};
 $('coachSeek').oninput=e=>{setDemoPlaying(false);seekDemo(+e.target.value/1000*drills[coach.index].end)}
}
function guideReadout(s,index){
 const deg=n=>Math.round(Math.abs(n))+'°';
 switch(index){
  case 0:return s.burst?['回弹','出弯加速']:[deg(s.edge*63),'立刃角度'];
  case 1:return s.boost?[s.boost.toFixed(1)+' s','冲刺剩余']:[s.energy+' / 100','冲刺能量'];
  case 2:return [Math.round(s.speed*3.6),'KM/H'];
  case 3:return [deg(s.yawSpin/rad),'平花压转'];
  case 4:return s.t<1.4?[Math.round(s.charging/.6*100)+'%','起跳蓄力']:[s.loft.toFixed(2)+' m','腾空高度'];
  case 5:return [deg(s.yawSpin/rad),'空中转体'];
  case 6:return [deg(s.slip/rad),'横滑角度'];
  case 8:return [deg(s.yawSpin/rad),'跳台转体'];
  case 9:return [s.inversions?'360°':deg(flipAngle(s)/rad),'后空翻'];
  default:return [['跟随','远景','低机位'][coach.step],'CAMERA']
 }
}
// A carve can move the hands well over a metre to either side of the board.
// Frame the animated mesh, including the board, in the unobscured part of the piste.
const guideMatrix=new T.Matrix4();
function frameDemo(tall,paused=false){
 cam.updateMatrixWorld();
 const e=guideMatrix.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse).multiply(actor.matrixWorld).elements;
 let left=Infinity,right=-Infinity,bottom=Infinity,top=-Infinity;
 for(let j=0;j<xyz.length;j+=15){
  const x=xyz[j],y=xyz[j+1],z=xyz[j+2],w=e[3]*x+e[7]*y+e[11]*z+e[15];
  const a=(e[0]*x+e[4]*y+e[8]*z+e[12])/w,b=(e[1]*x+e[5]*y+e[9]*z+e[13])/w;
  left=Math.min(left,a);right=Math.max(right,a);top=Math.max(top,b);bottom=Math.min(bottom,b)
 }
 const p=cam.projectionMatrix.elements;
 const fit=Math.min(1,(tall?1.64:.83)/(right-left),(tall?.52:1.08)/(top-bottom));
 p[0]*=fit;p[5]*=fit;
 p[8]=(tall?0:paused?-.35:.5)+(left+right)*.5*fit;
 const y=tall?.56:paused?.16:.17;
 p[9]=clamp((top+bottom)*.28*fit-y,top*fit-(tall?.83:.78),bottom*fit-(tall?.3:-.39))
}
function renderGuide(dt){
 if(!coach.playing&&!coach.dirty&&!drawNow)return;
 const {index,clip,rate}=coach,d=drills[index];
 if(coach.playing){
  coach.time+=dt*rate;
  if(coach.time>d.end)seekDemo(coach.time%d.end)
 }
 const time=coach.time,s=clip[Math.min(clip.length-1,Math.floor(time*60))];
 const part=time<d.steps[1][0]?0:time<d.steps[2][0]?1:2;
 if(part!==coach.step){
  coach.step=part;
  Array.from($('coachSteps').children).forEach((b,i)=>b.setAttribute('aria-current',String(part===i)))
 }
 $('coachSeek').value=Math.round(time/d.end*1000);
 $('coachSeek').style.setProperty('--played',time/d.end*100+'%');
 const [value,unit]=guideReadout(s,index);ui('coachValue',value);ui('coachUnit',unit);
 // Offset the projection instead of cropping the canvas so both the board and the landing stay in frame.
 const tall=innerWidth<=innerHeight*1.04,wideShot=index===7&&part===1,lowShot=index===7&&part===2;
 const distance=(index>=8?5.75:wideShot?5.9:index===7?3.9:index===4||index===5?4.05:3.84)*(tall?2:Math.max(1,1.65/cam.aspect));
 const heading=index===7?s.yaw*.48:((index===0?-.5:index===3?.88:.62)*leadSign+s.yaw*.65);
 const floor=heightAt(s.d),dy=floor-slopeAt(s.d)*distance*Math.cos(heading);
 cam.position.set(s.x-Math.sin(heading)*distance,dy+(index>=8?1.7:lowShot?.72:wideShot?2.55:1.11)+s.loft*.46,-s.d+Math.cos(heading)*distance);
 cam.fov=(index===7?46:42)+s.boostFX*6;cam.updateProjectionMatrix();
 animatePlayer(s,coach.dirty?.3:dt*rate,false);
 cam.lookAt(s.x+pivotX*.65,floor+.71+s.loft*.65+s.lipLift*.65-abs(s.edge)*.19,-s.d);
 cam.rotateZ(-.034*s.edge);frameDemo(tall);sky.position.copy(cam.position);
 showTerrain(s.d);
 snowFX(s,coach.playing?dt*rate:0,false);
 renderer.render(scene,cam);coach.dirty=false;drawNow=false
}
