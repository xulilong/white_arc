// Each chapter drives a fresh, unscored rider through the same fixed-step simulation as a run.
// Steps contain the starting time, instruction, keyboard chord and touch gesture.
const drills=[
 {tab:'刻滑',title:'连续换刃',en:'CARVING',end:3.55,
  icon:'M8 28C30 22 1 13 23 4M15 28C37 22 8 13 30 4M3 8l5-4m-5 9 5-4',
  steps:[[0,'向左立刃，稳住约一秒','Shift + A','刃 + 左推'],[1.22,'保持立刃，向右换边','Shift + D','刃 + 右推'],[2.51,'松刃回中，出弯提速','松开双键','松刃 + 回中']],
  tip:'干净换刃加 20 点能量。换刃后 1.18 秒内松刃回中，触发回弹。',
  input:t=>({x:t<1.22?-1:t<2.51?1:0,edge:t<2.51})},
 {tab:'冲刺',title:'蓄能冲刺',en:'BOOST',end:3.9,
  icon:'M18 3 7 18h9l-3 11 13-17h-9zM3 9h5M2 13h3m18 8h5m-8 4h5',
  steps:[[0,'按住刃，持续蓄能','Shift','按住刃'],[.88,'带方向刻滑，加快蓄能','Shift + D','刃 + 右推'],[2,'攒满 100，回正冲刺','J','点冲']],
  tip:'直滑蓄能每秒 6 点，刻滑每秒 18 点。冲刺持续 2.35 秒，刹车会打断冲刺。',
  mobileTip:'满能量后也可以从「刃」滑到「冲」。冲刺持续 2.35 秒，刹车会打断冲刺。',
  input:t=>({edge:t<1.91,x:t>=.88&&t<1.91?1:0,boost:t>=2&&t<2.05})},
 {tab:'控速',title:'搓雪刹停',en:'SPEED CONTROL',end:3.65,
  icon:'M3 20l24 4c1 0 2-1 2-2M5 16l22 4M4 8l9 5M14 5l5 8m5-5-1 6M2 25h8',
  steps:[[0,'松刃，向左搓雪','A','左推'],[.93,'横板减速，直到停稳','按住 S','下拉到底'],[2.34,'重新起滑，收身加速','W','向上推']],
  tip:'按住 X 配合方向键，可以小幅转向。冰面上提前减速，别把方向打满。',
  mobileTip:'冰面上提前减速，方向杆轻推小半格，给下一次转弯留出空间。',
  input:t=>({x:t<.93?-1:0,y:t<.93?0:t<2.34?1:-1})},
 {tab:'平花',title:'板头压转',en:'NOSE BUTTER',end:2.52,
  icon:'M6 23 23 7q5-4 6 1L12 25q-6 5-6-2ZM4 16a12 12 0 0 1 12-12m-4-3 4 3-4 4m16 9a12 12 0 0 1-12 11m4-4-4 4 4 3',
  steps:[[0,'压住板头约 0.35 秒','按住 V','按住板头'],[.4,'保持压力，向右旋转','V + D','向右拖动'],[1.56,'转满 180°，松手滑出','松开双键','松手']],
  tip:'换成 B 可练板尾压转。横板时松手容易失衡，等雪板对齐滑行方向。',
  mobileTip:'向下按住「板尾」可换另一端压转。轻点板头或板尾，可以单练平衡。',
  input:t=>({load:t<1.56?.72:0,x:t>=.4&&t<1.56?1:0})},
 {tab:'起跳',title:'蓄力起跳',en:'OLLIE',end:2.85,
  icon:'M2 24q9 1 15-8v10H2m19 0h9M10 14 23 4m-8 0h8v8m-5 4 8-6',
  steps:[[0,'先压板尾，准备回弹','按住 B','按住板尾'],[.72,'松压后迅速蓄力','按住 Space','按住跳'],[1.4,'松开起跳，顺坡落地','松开 Space','松开跳']],
  tip:'松开压板后 0.22 秒内开始蓄力。压板尾接 Ollie，压板头接 Nollie。',
  input:t=>({load:t<.67?-.72:0,jump:t>=.72&&t<1.4})},
 {tab:'转体',title:'空中转体',en:'AIR SPIN 360',end:2.32,
  icon:'M6 12a12 8 0 1 0 5-3M5 6l1 6 6-1M16 3v11m-4-7 4-4 4 4M11 28h10',
  steps:[[0,'蓄满 0.6 秒，选转向','Space + C','按跳右拖到底'],[.87,'松开起跳，空中抓板','松空格 按G','松跳 按抓板'],[1.44,'提前松手，修正落角','A / D','左右微调']],
  tip:'蓄满后按 Q 或 E 转半圈，Z 或 C 转一圈。落地偏角超过 55° 会摔倒。',
  mobileTip:'横拖半幅转 180°，拖到底转 360°。落地前松开抓板，偏角超过 55° 会摔倒。',
  input:t=>({jump:t<.87,spin:t<.87?1:0,grab:t>=.87&&t<1.44})},
 {tab:'防摔',title:'化解卡刃',en:'EDGE RECOVERY',end:3.05,
  icon:'M16 3 4 7v8q0 9 12 14 12-5 12-14V7ZM10 15l4 5 8-9',
  steps:[[0,'先向左搓雪','A','左推'],[.82,'松刃回中，收住横滑','松开 A','回中'],[1.63,'横滑结束，再压右刃','Shift + D','刃 + 右推']],
  tip:'逆着横滑方向猛压刃会摔倒，未结算的连招分也会丢失。压板时不要长按 F。',
  mobileTip:'逆着横滑方向猛压刃会摔倒，未结算的连招分也会丢失。看到警告就松刃回中。',
  input:t=>({x:t<.82?-1:t<1.63?0:1,edge:t>=1.63})},
 {tab:'镜头',title:'切换视角',en:'CAMERA',end:5.4,
  icon:'M3 10h6l3-5h8l3 5h6v16H3ZM21 17a5 5 0 1 1-10 0 5 5 0 1 1 10 0',
  steps:[[0,'跟随视角，观察板刃','默认','默认'],[1.8,'远景视角，预判旗门','Tab','点相机'],[3.6,'低机位，观察雪面','Tab','再点一次']],
  tip:'P 暂停，R 重新出发，H 查看教学。穿过旗门可得 100 分并补充能量。',
  mobileTip:'右上角可暂停或切换镜头。穿过旗门可得 100 分并补充能量。',
  input:t=>({x:Math.sin(t*2.5)*.78,edge:true})}
];
function demoClip(index){
 const drill=drills[index],s=fresh(),samples=[];
 s.d=5;s.x=centerAt(5)+(index===0?4:index===1?-4:0);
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
  case 3:passed=s.flips>(p.flips||0)&&s.stash>0;p.flips=s.flips;break;
  case 4:passed=landed&&s.chargeType<0;break;
  case 5:passed=landed&&s.d-s.cleanAt<.3&&abs(s.yawSpin-s.spinStart)>1.5*PI;break;
  case 6:passed=p.neutral*s.edge<-.57&&abs(s.slip)<.14;break;
  case 7:passed=lens!==p.lens;break
 }
 if(passed){
  practiceDrill=null;note(s,drills[p.index].title+'完成','继续自由滑行',1.9);pulse(720,.16,.05,1020)
 }
}
function practiceCue(s){
 const {index}=practiceDrill,drill=drills[index];
 const hints=[
  s.releaseTime>0?'松刃并回中，触发出弯回弹':s.arc?'保持立刃，换到另一侧':'向一侧立刃，稳住约一秒',
  s.energy===100?(touchUI?'点「冲」提速':'按 J 提速'):(touchUI?'按住「刃」蓄能　':'按住 Shift 蓄能　')+s.energy+' / 100',
  touchUI?'下拉方向杆直到停稳':'按住 S 直到停稳',
  touchUI?'按住板头，向右拖到 180° 再松手':'按住 V，稍等再按 D，转满 180° 松手',
  touchUI?'先压板尾，再长按跳，松手起跳':'先压 B，松开后立刻按住空格蓄力，松开起跳',
  touchUI?'按跳蓄满，向右拖到底再松手':'空格蓄满，按住 C 再松空格',
  touchUI?'搓雪后回中，再按刃换方向':'按 A 搓雪，松开回中，再按 Shift + D',
  touchUI?'点右上角相机切换镜头':'按 Tab 切换镜头'
 ];
 return drill.tab+'　·　'+hints[index]
}
const coach={index:0,time:0,rate:.5,playing:true,dirty:true,step:-1,clip:[],origin:'ready',touch:false};
function showChapter(index){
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
 coach.origin=mode;coach.touch=touchUI;coach.opponents=followers.map(op=>op.root.visible);
 coach.focus=document.activeElement;
 if(mode==='run')clearHeldTricks();
 clearKeys();hideOpponents();mode='help';heads();
 $('coachPractice').firstElementChild.textContent=coach.origin==='ready'?'去练习':'继续滑行';
 showChapter(coach.index);$('coachBack').focus({preventScroll:true})
}
function leaveGuide(practice=false){
 const origin=coach.origin;
 mode=origin;coach.clip=[];clearParticles();clearKeys();drawNow=true;prior=performance.now();
 followers.forEach((op,i)=>op.root.visible=coach.opponents[i]);
 if(practice&&origin==='ready'){
  matchType='free';navTo('maps');setMap(mapID);play();
  practiceDrill={index:coach.index,lens};
  const [,,key,mobile]=drills[coach.index].steps[0];
  note(state,drills[coach.index].title+'练习',touchUI?mobile:key,2.4);return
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
 const distance=(wideShot?5.9:index===7?3.9:index===4||index===5?4.05:3.84)*(tall?2:Math.max(1,1.65/cam.aspect));
 const heading=index===7?s.yaw*.48:((index===0?-.5:index===3?.88:.62)*leadSign+s.yaw*.65);
 const floor=heightAt(s.d),dy=floor-slopeAt(s.d)*distance*Math.cos(heading);
 cam.position.set(s.x-Math.sin(heading)*distance,dy+(lowShot?.72:wideShot?2.55:1.11)+s.loft*.46,-s.d+Math.cos(heading)*distance);
 cam.fov=(index===7?46:42)+s.boostFX*6;cam.updateProjectionMatrix();
 animatePlayer(s,coach.dirty?.3:dt*rate,false);
 cam.lookAt(s.x+pivotX*.65,floor+.71+s.loft*.65-abs(s.edge)*.19,-s.d);
 cam.rotateZ(-.034*s.edge);frameDemo(tall);sky.position.copy(cam.position);
 for(const ch of chunks)ch.group.visible=ch.from<s.d+(lowQuality?155:225)&&ch.to>s.d-44;
 snowFX(s,coach.playing?dt*rate:0,false);
 renderer.render(scene,cam);coach.dirty=false;drawNow=false
}
