// Each chapter drives a fresh, unscored rider through the same fixed-step simulation as a run.
// A step names the same input cue used by the live coach. All times are simulation seconds.
const drills=[
 {tab:'刻滑',title:'连续换刃',end:3.55,
  icon:'M8 28C30 22 1 13 23 4M15 28C37 22 8 13 30 4M3 8l5-4m-5 9 5-4',
  steps:[[0,'left'],[1.22,'switchR'],[2.51,'release']],
  input:t=>({x:t<1.22?-1:t<2.51?1:0,edge:t<2.51})},
 {tab:'冲刺',title:'蓄能冲刺',end:5.35,
  icon:'M18 3 7 18h9l-3 11 13-17h-9zM3 9h5M2 13h3m18 8h5m-8 4h5',
  steps:[[0,'charge'],[0.88,'right'],[2,'boost']],
  input:t=>({edge:t<1.91,x:t<.88?-.63:t<1.91?.76:0,boost:t>=2&&t<2.05})},
 {tab:'控速',title:'搓雪刹停',end:4.25,
  icon:'M3 20l24 4c1 0 2-1 2-2M5 16l22 4M4 8l9 5M14 5l5 8m5-5-1 6M2 25h8',
  steps:[[0,'skidL'],[0.93,'brake'],[2.94,'start']],
  input:t=>({x:t<.93?-.9:0,y:t<.93?.52:t<2.94?1:-1})},
 {tab:'平花',title:'平花压转',end:2.52,
  icon:'M6 23 23 7q5-4 6 1L12 25q-6 5-6-2ZM4 16a12 12 0 0 1 12-12m-4-3 4 3-4 4m16 9a12 12 0 0 1-12 11m4-4-4 4 4 3',
  steps:[[0,'nose'],[0.4,'pivot'],[1.56,'letGo']],
  input:t=>({load:t<1.56?.72:0,x:t>=.4&&t<1.56?1:0})},
 {tab:'起跳',title:'蓄力起跳',end:2.85,
  icon:'M2 24q9 1 15-8v10H2m19 0h9M10 14 23 4m-8 0h8v8m-5 4 8-6',
  steps:[[0,'tail'],[0.72,'ollie'],[1.4,'pop']],
  input:t=>({load:t<.72?-.72:0,jump:t>=.72&&t<1.4})},
 {tab:'转体',title:'空中转体 360°',end:2.32,
  icon:'M6 12a12 8 0 1 0 5-3M5 6l1 6 6-1M16 3v11m-4-7 4-4 4 4M11 28h10',
  steps:[[0,'spin'],[0.87,'grab'],[1.44,'ungrab']],
  input:t=>({jump:t<.87,spin:t<.87?1:0,grab:t>=.87&&t<1.44})},
 {tab:'防摔',title:'化解卡刃',end:3.05,
  icon:'M16 3 4 7v8q0 9 12 14 12-5 12-14V7ZM10 15l4 5 8-9',
  steps:[[0,'skidL'],[0.82,'center'],[1.63,'right']],
  input:t=>({x:t<.82?-.9:t<1.63?0:1,y:t<.82?.52:0,edge:t>=1.63})},
 {tab:'镜头',title:'切换视角',end:5.4,
  icon:'M3 10h6l3-5h8l3 5h6v16H3ZM21 17a5 5 0 1 1-10 0 5 5 0 1 1 10 0',
  steps:[[0,'follow'],[1.8,'camera'],[3.6,'againCam']],
  input:t=>({x:Math.sin(t*2.5)*.78,edge:true})},
 {tab:'跳台',title:'跳台转体 360°',end:5.35,
  icon:'M2 24h6q9 0 13-13v13z M11 13Q17 1 28 9m-1-5 1 5-5 1',
  steps:[[0,'aim'],[1.15,'kicker'],[2.69,'releaseJump']],
  input:t=>({jump:t>=1.15&&t<2.69,spin:t>=1.15&&t<2.69?spinTarget:0})},
 {tab:'空翻',title:'大跳台后空翻',end:5.05,
  icon:'M26 12a11 11 0 1 0 0 8m0-15v8h-8 M9 19l8-9m-4 10 6-3-2-5m4-5 2 1',
  steps:[[0,'aim'],[1.1,'flip'],[2.78,'releaseJump']],
  input:t=>({jump:t>=1.1&&t<2.78,invert:t>=1.1&&t<2.78?1:0})},
 {tab:'滚刃',title:'连续滚刃',icon:'M6 28C28 20 5 19 15 12S31 6 21 3M12 29C34 21 11 20 21 13',end:2.36,
  steps:[[0,'rollL'],[.65,'rollR'],[1.3,'rollBack']],
  input:t=>({x:t<.65?-.46:t<1.3?.46:t<1.95?-.46:0,edge:t<1.95})},
 {tab:'短弯',title:'搓雪小回转',icon:'M6 29L22 21 9 12 25 3M5 23l7-3M18 11l7-3M6 18l7-3',end:2.36,
  steps:[[0,'brushL'],[.65,'brushR'],[1.3,'brushBack']],
  input:t=>({x:t<.65?-.86:t<1.3?.86:t<1.95?-.86:0,y:t<1.95?.54:0})}
];
const rampDrill=index=>index===8||index===9;
// Give the full speed burst a gentle straight run-out, even when the player
// opened the coach from a steep or narrow mountain.
const dedicatedDrill=index=>index===1||rampDrill(index);
// The selected turn count determines the demonstration, the real ramp and the landing goal.
let spinTarget=1;
const bigDrill=i=>i===9||i===8&&spinTarget>1.5;
const nextSpin=n=>n>=2?3:n+.5;
const spinKeys=n=>({.5:'空格 E',1:'空格 C',1.5:'空格 Shift E',2:'空格 Shift C',3:'空格 Shift C E'})[n].split(' ');
// All lessons use the same recorded inputs and pass conditions as live runs.
const skiTopics=[
 ['平行弯','平行转弯'],['冲刺','压弯蓄能冲刺'],['制动','横滑与犁式制动'],
 ['压转','双板板头压转'],['起跳','双板弹跳'],['转体','转体 360° · 交叉抓板'],
 ['防摔','回正再入弯'],['镜头','切换视角'],['跳台','跳台转体'],['空翻','大跳台后空翻'],
 ['换刃','平行换刃'],['短弯','点杖小回转']
];
const drillTab=i=>alpineMode?skiTopics[i][0]:drills[i].tab;
const drillName=i=>i===8?'跳台转体 '+spinTarget*360+'°':alpineMode?skiTopics[i][1]:drills[i].title;
const nextGoal=s=>s.practiceIndex===8&&s.practiceTurns<3?'挑战 '+nextSpin(s.practiceTurns)*360+'°':s.practiceIndex===drills.length-1?'回到首招':'下一招';
function placeDrill(s,index){
 s.d=5;s.x=centerAt(5)+(index===0?4:index===1?-4:0);
 if(rampDrill(index)){s.d=s.x=0;s.speed=14}
 if(index===1)s.energy=82
}
function prepareDrill(s,index){
 placeDrill(s,index);s.practiceIndex=index;s.practiceTurns=index===8?spinTarget:0;
 practiceDrill={index,lens,waiting:true}
}
// Wait for the relevant control, not a timer. On the kicker the approach stops
// at the take-off cue. Holding jump straight from the example skips that stop.
function holdDrill(s,u){
 if(s.drillWon!=null)return s.t-s.wonAt>=.8;
 if(s.drillMiss)return true;
 const p=practiceDrill;
 if(!p?.waiting)return false;
 const i=p.index;
 if(rampDrill(i)&&s.d<14&&!u.jump)return false;
 const go=i===7?lens!==p.lens:i===3?u.load||u.trick:i===4?u.load||u.jump:
  i===5||rampDrill(i)?u.jump:abs(u.x)>.1||abs(u.y)>.1||u.edge||u.boost;
 if(go)p.waiting=false;
 return p.waiting
}
function practicePart(s,cue){
 if(!cue||s.drillMiss)return 2;
 const id=cue.id,i=s.practiceIndex;
 if(id==='glide'||id==='land'||i===4&&id==='fire')return 2;
 if(id==='switchL'||id==='waitButter'||i===4&&id==='hold')return 1;
 if(i===6&&id==='left')return 2;
 if(i===0&&id==='right')return 0;
 return Math.max(0,drills[i].steps.findIndex(([,name])=>name===id))
}
function landingTip(s,u,i){
 const angle=Math.round(abs(s.yawSpin-s.spinStart)/PI)*180;
 if(u.grab)return '落地前先松开抓板';
 if(i===4)return '先压板尾，再蓄力起跳';
 if(i===9)return s.takeoff<=1.4?'大台中央起跳，飞出后再松手':s.airtime<1.08?'滞空不足 1.08 秒，直滑蓄满':touchUI?'按住跳向下拖，飞出再松':'按住空格和 O，飞出再松';
 const target=i===8?spinTarget*360:360;
 if(i===8&&s.takeoff<=.05)return '起跳太早，按住跳直到飞出台沿';
 if(i===8&&angle<target&&spinLimit(s.takeoff,s.airtime)*360<target)
  return s.takeoff<=1.4?'从大台中央飞出，别提前松跳':'只转了 '+angle+'° · 滞空 '+(Math.floor(s.airtime*100)/100)+' 秒，直滑蓄满再离台';
 if(angle!==target&&!touchUI)return '转了 '+angle+'°，一起按住 '+spinKeys(target/360).join('+');
 if(angle!==target)return '转了 '+angle+'°，'+(angle<target?'多拖一点':'往回收一点')+'到 '+target+'°';
 return '方向回中，松开抓板再落地'
}
// These are game thresholds. Approach speed changes flight time but is not
// itself an unlock condition. Use the same boundary as the physics solver.
function flightTips(touch){
 return [
  ['先选角度',touch?'按住「跳」横拖，白点进黄圈就停住。手指留在原处，看到「现在松手」再抬手。':'按住空格，E 半圈，C 一圈。加 Shift 多转一圈，Shift + C + E 转三圈。'],
  ['选对跳台','平地蓄满就松，最多 360°。跳台飞出再松，小台最多 540°，720° 以上用大台。'],
  ['多转一圈','直滑保速，蓄力 0.6 秒，飞出再松。台沿高于 1.4 米且滞空至少 1.48 秒才能转满三圈。'],
  ['后空翻',(touch?'按住跳向下拖':'按住空格和 O')+'，从大台飞出。起翻时至少还要腾空 1.08 秒。落地前松手回中。']
 ]
}
function drillResult(s){
 return '✓  '+(s.practiceIndex===8?s.maxSpin+'° 落稳 · 滞空 '+s.airtime.toFixed(2)+' 秒':s.practiceIndex===9?'后空翻落稳 · 滞空 '+s.airtime.toFixed(2)+' 秒':'动作完成')
}
function sameDrill(s,i){
 return s&&i===s.practiceIndex&&(i!==8||spinTarget===s.practiceTurns)&&s.drillWon==null&&!s.drillMiss
}
function parkDrill(s){
 if(practiceDrill&&!s.air&&!s.boost&&s.boostEnd==null&&!s.releaseTime&&!s.half&&!s.autoTurn&&!s.fall)
  practiceDrill.waiting=true
}
function demoClip(index,inward=false){
 const drill=drills[index],s=fresh(),samples=[];
 placeDrill(s,index);
 for(let frame=0;frame<Math.round(drill.end/DT);frame++){
  const u={...blank(),...drill.input(frame*DT)};
  if((index===5||index===8)&&inward)u.spin*=-1;
  step(s,u);
  if(frame%2===0)samples.push({...s})
 }
 return samples
}

// Only count a new landing from this attempt. Previous records cannot pass the current drill.
let practiceDrill=null;
function checkPractice(s,u){
 if(s.drillMiss)return;
 const p=practiceDrill;
 if(rampDrill(p.index)&&(s.fall||!s.air&&s.airs===(p.airs||0)&&(s.d>37||s.t>12))){
  s.drillMiss=s.fall?'落地前方向回中，松开抓板':'瞄准跳台中线，按住跳飞出';return
 }
 if(s.fall){p.skid=p.neutral=p.skidded=p.stopped=p.retryUntil=0;return}
 const landed=(s.cleanAir||0)>(p.lands||0);
 p.lands=s.cleanAir||0;
 if(p.index===2&&!u.edge&&abs(s.slip)>.33&&s.low<.1)p.skidded=true;
 if(p.index===6){
  if(!u.edge&&abs(s.slip)>.33&&s.low<.1){p.skid=sg(s.slip);p.neutral=0}
  if(p.skid&&!u.edge&&abs(u.x)<.15&&abs(s.slip)<.15)p.neutral=p.skid;
 }
 let passed=false;
 switch(p.index){
  case 0:passed=s.bonus>0;break;
  case 1:passed=boostViewed(s);break;
  case 2:if(s.stop&&p.skidded)p.stopped=true;passed=p.stopped&&!s.stop&&u.y<-.3;break;
  case 3:passed=s.flips>(p.flips||0);p.flips=s.flips;break;
  case 4:passed=landed&&s.chargeType<0;break;
  case 5:passed=landed&&s.d-s.cleanAt<.3&&abs(s.yawSpin-s.spinStart)>1.5*PI;break;
  case 6:passed=p.neutral*s.edge<-.57&&abs(s.slip)<.14;break;
  case 7:passed=lens!==p.lens;break;
  case 8:passed=landed&&s.takeoff>.05&&Math.round(abs(s.yawSpin-s.spinStart)/PI)===spinTarget*2;break;
  case 10:case 11:passed=s.rhythm===p.index-9&&s.beats>=3;break;
  case 9:passed=landed&&s.takeoff>1.4&&s.somersault>0;break
 }
 if(!passed&&[4,5,8,9].includes(p.index)&&s.airs>(p.airs||0)){
  p.retry=landingTip(s,u,p.index);
  if(rampDrill(p.index))s.drillMiss=p.retry;
  p.retryUntil=s.t+1.15
 }
 p.airs=s.airs;
 if(passed){
  s.drillWon=p.index;s.wonAt=s.t;practiceDrill=null;pulse(720,.16,.05,1020)
 }
}

// Touch chord, instruction, keyboard chord, optional keyboard-specific wording.
// The same labels describe the filmed input, the real control and a live retry.
// The third arc finishes in the same direction as the first. Allow
// either lead in practice and show the actual next movement, not a timer.
const stickCues={
 left:['←','向左横推约 1 秒'],right:['→','向右横推，稳住板刃'],
 switchR:['→','越过中心，压向右侧'],switchL:['←','越过中心，压向左侧'],
 release:['摇杆','松手回中，出弯提速'],charge:['←','横推摇杆，刻滑蓄能'],
 skidL:['↙','斜向左后，横板搓雪'],
 rollL:['←','轻压半杆，稳住左刃'],rollR:['→','过中线，轻压右侧'],rollBack:['←','同节奏换回左侧'],
 brushL:['↙','斜向左后，甩出板尾'],brushR:['↘','移向右后，保持搓雪'],brushBack:['↙','再转左后，控制速度']
};
const cues={
 rollL:['刃 ←','按刃轻推左侧','Shift X A','小幅左压，约半秒'],
 rollR:['刃 →','按刃轻推右侧','Shift X D','轻压换到右侧'],
 rollBack:['刃 ←','保持节奏，换回左侧','Shift X A','换回左侧，保持节奏'],
 brushL:['←','松刃左推，横板搓雪','A','松开 Shift，短按 A'],
 brushR:['→','松刃右推，扫向另一侧','D','短按 D 搓雪控速'],
 brushBack:['←','换回左侧，连续搓雪','A','再短按 A，保持节奏'],
 left:['刃 ←','按住刃，左推约 1 秒','Shift A','一起按住约 1 秒'],
 right:['刃 →','按住刃，右推摇杆','Shift D','一起按住向右刻滑'],
 switchR:['刃 →','刃不松，换到右侧','Shift D','按住 Shift，改按 D'],
 switchL:['刃 ←','刃不松，换到左侧','Shift A','按住 Shift，改按 A'],
 release:['刃 摇杆','同时松开，回弹出弯','Shift D','同时松开，回弹出弯'],
 charge:['刃','按住蓄能','Shift'],
 boost:['冲','满 100，点一下','J','满 100，按一下'],
 skidL:['←','松刃，左推搓雪','A','松开 Shift，按住 A'],
 brake:['↓','下拉摇杆直到停稳','S','按住直到停稳'],
 start:['↑','上推摇杆重新起滑','W','按住重新起滑'],
 center:['摇杆','松手回中，等板滑正','A','松开，等板滑正'],
 nose:['花式','上滑压板头，保持 0.4 秒','V','压板头，保持 0.4 秒'],
 pivot:['花式','不松手，向右拖住','V D','保持 V，再按住 D'],
 letGo:['花式','转满 180° 后松手','V D','转满 180° 后全松'],
 butter:['花式','轻点或左右滑转 180°','K','按一次转 180°'],
 waitButter:['花式','等转完再做下一步','K'],
 tail:['花式','下滑压板尾，保持 0.4 秒','B','压板尾，保持 0.4 秒'],
 ollie:['跳','松开花式，立即按跳','空格','按住空格，再松 B'],
 hold:['跳','按住蓄力 0.6 秒','空格'],
 pop:['跳','松开起跳，方向回中','空格','松开起跳，松方向键'],
 spin:['跳','横拖到黄圈，蓄满松手','空格 C','按住 0.6 秒后全松'],
 grab:['花式','起跳后按住抓板','G','松开空格和 C，按 G'],
 ungrab:['花式','落地前松手','G','落地前松开 G'],
 follow:['相机','跟随视角','Tab'],
 camera:['相机','点一下切远景','Tab','按一下切远景'],
 againCam:['相机','再点切低机位','Tab','再按切低机位'],
 aim:['摇杆','回中，对准跳台','','松开方向键，对准跳台'],
 kicker:['跳','按住横拖至 360°，离台再松','空格 C','同时按住直到离台'],
 flip:['跳','按住下拖，保持到离台','空格 O','同时按住直到离台'],
 releaseJump:['跳','飞出台沿再松手','空格','离台后全松，落稳'],
 fire:['跳','现在松手起跳','空格','现在松开起跳'],
 glide:['','稳住方向，感受加速',''],
 land:['','方向回中，准备落地','','松开方向键，准备落地'],
 recover:['','松开按键，等滑手站稳',''],
 retry:['','这次没转够，准备再试','']
};
// Override only the instruction. The input chords still reflect manual edge,
// stick or keyboard mode, including the selected rotation at a jump.
const parallelCues={
 left:'左推 1 秒，右腿承重',right:'向右推，左腿承重',
 switchR:'推过中线，换左腿压弯',switchL:'推过中线，换右腿压弯',
 release:'松手回中，双板平行',charge:'横推压弯，积攒能量',
 rollL:'左推半杆，右腿承重',rollR:'过中线，换左腿承重',rollBack:'左推半杆，换回右腿',
 skidL:'左下拉，双板横向搓雪',brushL:'左下拉，点杖带短弯',brushR:'右下拉，换边搓雪',brushBack:'再向左下，保持节奏'
};
const skiCues={
 start:['上推摇杆，蹬杖出发','按住 W，蹬杖出发'],brake:['下拉到底，犁式刹停','按住 S，犁式刹停'],
 center:['回中，等双板顺坡','松开方向键，双板回正'],
 nose:['上滑压双板头 0.4 秒','压双板头 0.4 秒'],letGo:['转到倒滑时松手','转到倒滑时全松'],
 land:['回中，并板落地','松方向键，并板落地'],grab:['空中按住，交叉抓板','松开起跳键，按 G 抓板'],
 ungrab:['落地前松开，双板回正','落地前松 G，双板回正']
};
function describeCue(id,touch=touchUI,index){
 if(index===8&&id==='kicker'){
  const buttons=touch?['跳']:spinKeys(spinTarget);
  return {id,buttons,label:touch?'拖到 '+spinTarget*360+'° 黄圈，按住':spinTarget>1?'一起按住':'一起按住直到离台'}
 }
 if(index===8&&id==='releaseJump')return {id,buttons:touch?['跳']:[],label:touch?'看到「现在松手」再抬手':'飞出台沿，松开所有键'};
 if(id==='aim'&&rampDrill(index)){
  const label=index===9?'大台直滑 · 起翻还需 1.08 秒':spinTarget===3?'大台保速 · 滞空至少 1.48 秒':(bigDrill(index)?'大跳台':'小跳台')+' · 直滑入台，别刹车';
  return {id,buttons:[],label}
 }
 const [pad,gesture,keys,action]=cues[id];
 if(touch&&!save.manualEdge&&stickCues[id]){
  const [button,label]=stickCues[id];
  return {id,buttons:[button],label:alpineMode?parallelCues[id]||label:label}
 }
 const buttons=(touch?pad:keys).split(' ').filter(Boolean);
 if(!touch&&id==='fire'&&index===5)buttons.push('C');
 return {id,buttons,label:alpineMode&&skiCues[id]?skiCues[id][touch?0:1]:touch?gesture:action||gesture}
}
function liveCoach(s){
 const school=matchType==='school',p=practiceDrill;
 if(!school&&!p)return null;
 const show=(id,progress=0,label='')=>{
  const cue=describeCue(id,touchUI,p?.index);
  cue.progress=clamp(progress);if(label)cue.label=label;
  return cue
 };
 if(s.drillMiss)return show('retry',0,s.drillMiss);
 if(s.fall||s.blocked)return show('recover');
 const g=s.firstSlide;
 if(g){
  if(g.part>=firstMoves.length)return null;
  if(g.lip){
   if(s.stop)return show('start',0,touchUI?'上推摇杆，滑向跳台':'按 W，滑向跳台');
   if(g.landed)return show('land',1,'落地成功，稳稳滑出');
   if(s.air)return s.airtime-s.air<.36?show('fire',.75,'飞出跳台 · 现在松手'):show('land',.9,alpineMode?'双板平行，准备落地':'方向回中，准备落地');
   return show('hold',s.charging/.6*.5,s.charging?'按住别松，等雪板飞出台沿':'按住蓄力，滑上跳台')
  }
  if(s.stop||!g.part)return show('start',s.stop?0:s.d/2,
   g.part||alpineMode?'':touchUI?'上推摇杆，开始滑行':'按住 W 键，开始滑行');
  if(g.part===3)return show('brake',1-s.speed/7.5);
  const dir=g.side?-g.side:s.arcSide||-1;
  const id=g.side?dir<0?'switchL':'switchR':dir<0?'left':'right';
  return show(id,s.arcSide===dir?s.arcLen/4.4:0)
 }
 if((school&&lesson===lessons.length-1||p?.index===1)&&(s.boost||s.boostEnd!=null))
  return show('glide',1-s.boost/s.boostTotal,s.boost?'冲刺中　'+Math.round(s.speed*3.6)+' km/h':'冲刺完成，保持滑行');
 if(s.stop)return show('start');
 if(!school&&s.t<p.retryUntil&&!s.charging&&!s.foot)return show('retry',0,p.retry);
 const carve=()=>{
  if(s.releaseTime>0&&!school){
   const release=show('release',s.releaseTime/1.18);
   if(!touchUI&&s.lastArc<0)release.buttons[1]='A';
   return release
  }
  const change=s.lastArc&&s.t-s.turnTime<4.2;
  const dir=change?-s.lastArc:s.arcSide||-1;
  return show(change?dir<0?'switchL':'switchR':dir<0?'left':'right',s.arcSide===dir?s.arcLen/4.4:0)
 };
 const charge=()=>s.energy>=100?show('boost',1):show('charge',s.energy/100,(touchUI&&!save.manualEdge?'横推蓄能  ':'按住蓄能  ')+s.energy+' / 100');
 const turn=(id,ready)=>{
  if(!s.charging)return show(id);
  const amount=abs(s.spin)*360,down=id==='flip',target=p.index===8?spinTarget*360:360;
  if(touchUI&&!down&&s.old.invert)return show(id,0,'手指回到和起点一样高');
  if(touchUI&&!down&&ready&&p.index===8)return show(id,s.charging/.6,target+'° 已选 · 离台再松');
  if(!ready)return show(id,0,down?(touchUI?'向下拖过半个键，别松手':'保持空格，加按 O'):
   (touchUI?(amount>target?'往回收一点':'继续横拖')+'  '+amount+'° / '+target+'°':'同时按住，转到 '+target+'°'));
  return show(id,s.charging/.6,(down?'后空翻':target+'°')+' · '+(p.index===5?'蓄满再松':Math.round(s.speed*3.6)+' km/h · 离台再松'))
 };
 const jump=()=>s.air?show('land'):s.charging>=.599?show('fire',1):show('hold',s.charging/.6);
 if(school){
  switch(lesson-firstMoves.length){
   case 0:return s.autoTurn?show('waitButter',s.pivotT/s.pivotGoal):show('butter');
   case 1:return jump();
   case 2:return charge();
   default:return null
  }
 }
 switch(p.index){
  case 0:return carve();
  case 1:return s.energy>=87&&s.energy<100?show('right',s.energy/100,'向右刻滑蓄能  '+s.energy+' / 100'):charge();
  case 2:return p.stopped?show('start',s.speed/3):p.skidded?show('brake',1-s.speed/9):show('skidL',abs(s.slip)/.33);
  case 3:
   if(s.autoTurn)return show('waitButter',s.pivotT/s.pivotGoal);
   if(s.half)return show('letGo',1);
   if(s.flipHold)return show('pivot',s.pivotT/s.pivotGoal,'保持到 '+s.pivotGoal*180+'°   '+Math.round(abs(s.pivot)/rad)+'°');
   return s.pressT>=.39?show('pivot'):show('nose',s.pressT/.4);
  case 4:
   if(s.air)return show('land');
   if(s.charging&&s.chargeType!==-1)return show('pop',0,'先松开，再从压板尾开始');
   if(s.charging)return jump();
   return s.foot<0&&s.pressT>=.4||s.rebound>0&&s.stash<0?show('ollie'):show('tail',s.foot<0?s.pressT/.4:0);
  case 5:
   if(s.air)return s.air>.24?show('grab',s.grabTime/.24):show('ungrab');
   if(s.charging>=.599&&abs(s.spin)===1&&!s.old.invert)return show('fire',1,touchUI?'松开跳键，转体起跳':'松开空格和 C 起跳');
   return turn('spin',abs(s.spin)===1);
  case 6:return p.neutral?show(p.neutral<0?'right':'left',abs(s.edge)/.57):p.skid?show('center',1-abs(s.slip)/.4):show('skidL',abs(s.slip)/.33);
  case 7:return show('camera',0,touchUI?'点右上角相机切换视角':'按一下切换视角');
  case 10:case 11:{
   const roll=p.index===10,count=s.rhythm===p.index-9?s.beats:0;
   const side=count?-s.beatSide:-1;
   const id=(roll?'roll':'brush')+(side>0?'R':count===2?'Back':'L');
   const text=roll?(touchUI?(abs(s.drive)>.78?'收小到半杆':'轻推半杆'):'按住 Shift 和 X'):(touchUI&&!save.manualEdge?'斜后搓雪':'松刃搓雪');
   return show(id,count/3,(s.rhythm&&s.beats&&!count?(roll?(touchUI?'少搓雪，横推半杆':'按住 Shift 和 X'):(touchUI&&!save.manualEdge?'斜后带板尾':'松刃搓雪')):text)+'  '+count+' / 3')
  }
  case 8:case 9:{
   const ramp=features.find(f=>f.kind==='jump');
   if(s.air){
    const elapsed=s.airtime-s.air;
    if(elapsed<.30&&s.takeoff>.05){
     if(p.index===8&&!s.spinLock)return show('kicker',0,touchUI?'马上横拖补转':'立即按组合键补转');
     if(p.index===9&&!s.somersault)return show('flip',0,touchUI?'向下拖，完成后空翻':'马上按 O 后空翻')
    }
    return show('releaseJump',1-s.air/s.airtime,s.old.jump?'已飞出 · 现在松手！':'方向回中 · 滞空 '+s.airtime.toFixed(2)+' 秒')
   }
   if(!ramp||s.d>ramp.d)return show('retry');
   const gap=ramp.d-s.d;
   if(gap>22&&!s.charging)return show('aim',1-gap/ramp.d);
   const flip=p.index===9;
   return turn(flip?'flip':'kicker',flip?s.old.invert>0:abs(s.spin)===spinTarget)
  }
 }
}

const coach={index:0,time:0,rate:1,playing:true,dirty:true,step:-1,clip:[],origin:'ready',touch:false};
// Temporarily borrow a separate piste for coaching. Preserve generated adventure
// segments and the paused run's exact course, even if the player changes lessons.
function restoreLessonTrack(){
 const keep=coach.saved;if(!keep)return;
 ({mapID,course,TOTAL,starts,SECTIONS,gates,features,matchType,courseStyle,bigLesson}=keep);
 coach.saved=null;rebuild()
}
function showChapter(index){
 if(coach.origin==='ready'||coach.live||dedicatedDrill(index)||['adventure','clinic','school'].includes(coach.saved?.matchType??matchType)){
  coach.saved??={mapID,course,TOTAL,starts,SECTIONS,gates,features,matchType,courseStyle,bigLesson};
  matchType=rampDrill(index)?'clinic':'free';bigLesson=bigDrill(index);setTrack(1);rebuild()
 }else restoreLessonTrack();
 const d=drills[index];
 coach.index=index;coach.angle=0;coach.time=0;coach.step=-1;coach.clip=demoClip(index,coach.touch&&!save.swap);
 clearParticles();coach.dirty=true;
 ui('coachNumber',String(index+1).padStart(2,'0')+' / '+String(drills.length).padStart(2,'0'));ui('coachTitle',index===8?'跳台':drillName(index));
 vis('spinPick',index===8);vis('coachNumber',index!==8);
 all('#spinPick button',(b,j)=>b.setAttribute('aria-pressed',String(spinTurns[j+1]===spinTarget)));
 vis('airHelp',[4,5,8,9].includes(index));
 ui('coachAction',coach.live&&sameDrill(state,index)?'接着练':coach.live||coach.origin==='ready'?'跟着练':'继续滑行');
 for(const [i,b] of Array.from($('coachTabs').children).entries()){b.setAttribute('aria-pressed',String(i===index));b.lastChild.textContent=drillTab(i)}
 setGuideDevice(coach.touch);
 setDemoPlaying(!matchMedia('(prefers-reduced-motion: reduce)').matches);
 if(!coach.playing)coach.time=d.steps[1][0]*.72
}
const isRelease=id=>['release','center','letGo','pop','fire','ungrab','releaseJump','aim'].includes(id);
const keycaps=buttons=>buttons.map(k=>'<kbd>'+k+'</kbd>').join('<em>+</em>');
function edgeHelp(){return save.manualEdge?'按住刃刻滑 · 松刃搓雪 · 上滑接冲刺':'横推刻滑 · 回中松刃 · 斜后搓雪'}
function showHands(touch){
 document.body.classList.toggle('arcStick',!save.manualEdge);
 vis('edge',save.manualEdge);
 $('arcSide').setAttribute('aria-pressed',String(!save.manualEdge));
 $('arcKey').setAttribute('aria-pressed',String(save.manualEdge));
 ui('arcTip',edgeHelp());
 document.body.classList.toggle('touch',touch);
 vis('touch',touch);vis('charge',mode!=='help'||touch)
}
// Highlight the actual controls, with a shorter stroke for shallow rolls.
// Both the demonstration and the live hint use these same physical targets.
const handTargets={'刃':'edge','花式':'butter','冲':'charge','跳':'jump','相机':'view','摇杆':'pad','↑':'pad','↓':'pad','←':'pad','→':'pad','↙':'pad','↘':'pad'};
function pointHands(cue){
 const id=cue?.id||'',signature=mode+id+save.manualEdge+save.swap+spinTarget;
 if(coach.pointing===signature)return;
 coach.pointing=signature;
 $('pad').classList.toggle('halfRoll',id.startsWith('roll'));
 for(const el of document.querySelectorAll('[data-gesture]'))delete el.dataset.gesture;
 if(!cue||id==='follow'||id==='waitButter')return;
 for(const b of cue.buttons){
  const key=handTargets[b];
  const el=$(key==='view'&&mode==='help'?'coachCam':key);
  el.dataset.gesture=isRelease(id)?'松':key==='pad'?b:id==='spin'||id==='kicker'?'':id==='pivot'?'→':id==='nose'?'↑':id==='flip'||id==='tail'?'↓':''
 }
}
function setGuideDevice(touch){
 if((coach.index===5||coach.index===8)&&coach.touch!==touch)coach.clip=demoClip(coach.index,touch&&!save.swap);
 coach.touch=touch;coach.step=-1;coach.dirty=true;
 showHands(touch);pointHands(null);
 $('coachKeys').setAttribute('aria-pressed',String(!touch));$('coachTouch').setAttribute('aria-pressed',String(touch));
 const d=drills[coach.index];
 $('coachSteps').innerHTML=d.steps.map(([,id],i)=>{
  const {buttons,label}=describeCue(id,touch,coach.index);
  return '<button class="'+(isRelease(id)?'lift':'')+'"><i>0'+(i+1)+'</i><strong>'+keycaps(buttons)+'</strong><span>'+label+'</span></button>'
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
 coach.focus=document.activeElement;coach.rate=1;ui('coachRate','1.0×');
 coach.live=mode==='run'&&state.practiceIndex!=null;
 if(coach.live){parkDrill(state);if(state.practiceTurns)spinTarget=state.practiceTurns}
 else if(mode==='run')clearHeldTricks();
 let index=coach.index;
 if(mode!=='ready')index=matchType==='school'?([2,0,0,2,8,3,4,1][lesson]??0):state.practiceIndex??index;
 clearKeys();hideOpponents();mode='help';heads();
 const back=coach.live||coach.origin==='ready'?'返回大厅':coach.origin==='pause'?'返回暂停':'返回滑行';
 $('coachBack').lastChild.textContent=back;
 showChapter(index);$('coachTitle').focus({preventScroll:true})
}
function leaveGuide(practice=false){
 const origin=coach.origin;
 // A fresh attempt can reuse the exact track already shown in the example.
 // In particular, 360° and 1080° use different lips on the same map.
 const freshRun=practice&&(origin==='ready'||coach.live&&!sameDrill(state,coach.index));
 if(freshRun)coach.saved=null;else restoreLessonTrack();
 mode=origin;coach.clip=[];clearParticles();clearKeys();drawNow=true;prior=performance.now();
 followers.forEach((op,i)=>op.root.visible=coach.opponents[i]);
 if(practice&&(origin==='ready'||coach.live)){
  touchUI=coach.touch;
  if(freshRun){
   if(coach.live)rideStats.leave();
   setMap(1);play(false,false,coach.index);return
  }
 }
 if(state.practiceTurns)spinTarget=state.practiceTurns;
 if(practice&&origin==='pause'){resume();return}
 heads();
 if(coach.focus?.isConnected)coach.focus.focus({preventScroll:true})
}
function advanceDrill(){
 const i=state.practiceIndex;
 openGuide();
 if(i===8&&state.practiceTurns<3){spinTarget=nextSpin(state.practiceTurns);showChapter(i)}
 else nextDrill(1)
}
function nextDrill(delta){showChapter((coach.index+drills.length+delta)%drills.length)}
function guideKey(e){
 if(e.metaKey||e.ctrlKey||e.altKey||$('coachLibrary').open||$('flightCard').open)return;
 if(e.code.startsWith('Shift'))coach.shift=e.code;
 if(e.target===$('coachSeek')&&e.code.startsWith('Arrow'))return;
 if(e.code==='Enter'&&e.target.tagName==='BUTTON')return;
 // Hand the very first gameplay key to the regular handler. A reference opened
 // from a paused run can never replace that run or start a different exercise.
 const keys=drills[coach.index].steps.flatMap(([,id])=>describeCue(id,false,coach.index).buttons);
 const jump=e.code==='Space'&&keys.includes('空格')&&!e.target.closest('.coachTimeline');
 const move=e.code.startsWith('Key')&&(keys.includes(e.code.slice(3))||coach.index===3&&['KeyK','KeyL','KeyB'].includes(e.code));
 if(!e.repeat&&(coach.origin==='ready'||coach.live)&&(jump||move||coach.index===1&&e.code.startsWith('Shift'))){
  coach.touch=false;leaveGuide(true);
  if(e.shiftKey)pressed.add(coach.shift||'ShiftLeft');
  return true
 }
 const actions={Escape:()=>leaveGuide(),KeyH:()=>leaveGuide(),KeyP:()=>leaveGuide(),
  ArrowLeft:()=>nextDrill(-1),ArrowRight:()=>nextDrill(1),
  Space:()=>setDemoPlaying(!coach.playing),Enter:()=>leaveGuide(true)};
 const fn=actions[e.code];if(fn){e.preventDefault();if(!e.repeat)fn()}
}
function initGuide(){
 $('spinPick').innerHTML=spinTurns.slice(1).map(n=>'<button>'+n*360+'°</button>').join('');
 $('jump').insertAdjacentHTML('beforeend','<i id="turnTrack" hidden><i></i></i>');
 $('touch').insertAdjacentHTML('beforeend','<div id="turnCard" hidden><b id="turnMsg"></b><div>'+spinTurns.slice(1).map(n=>'<i>'+n*360+'°</i>').join('')+'</div></div>');
 $('watchMove').onclick=openGuide;$('repeatMove').onclick=restartRun;
 $('drillGo').onclick=()=>state.drillMiss?restartRun():advanceDrill();
 all('#spinPick button',(b,j)=>b.onclick=()=>{spinTarget=spinTurns[j+1];showChapter(8)});
 const card=$('flightCard');
 $('airHelp').onclick=()=>{
  coach.wasPlaying=coach.playing;setDemoPlaying(false);
  card.firstElementChild.innerHTML=flightTips(coach.touch).map(([head,line])=>'<p><b>'+head+'</b>'+line+'</p>').join('');
  card.showModal()
 };
 card.onclose=()=>setDemoPlaying(coach.wasPlaying);
 $('airClose').onclick=()=>card.close();
 const menu=$('coachLibrary');
 $('coachTabs').innerHTML=drills.map((d,i)=>'<button><svg aria-hidden="true" viewBox="0 0 32 32"><path d="'+d.icon+'"/></svg>'+drillTab(i)+'</button>').join('');
 Array.from($('coachTabs').children).forEach((b,i)=>b.onclick=()=>{menu.close();showChapter(i)});
 $('coachList').onclick=()=>{menu.showModal();$('coachTabs').children[coach.index].focus()};
 $('coachClose').onclick=()=>menu.close();
 $('coachPrev').onclick=()=>nextDrill(-1);$('coachNext').onclick=()=>nextDrill(1);
 $('coachBack').onclick=()=>{leaveGuide();if(coach.live)leaveRun('home')};$('coachPractice').onclick=()=>leaveGuide(true);
 $('coachKeys').onclick=()=>setGuideDevice(false);$('coachTouch').onclick=()=>setGuideDevice(true);
 $('coachPlay').onclick=()=>setDemoPlaying(!coach.playing);
 $('coachCam').innerHTML=$('view').innerHTML;
 $('coachCam').onclick=()=>{
  if(coach.index===7)seekDemo(drills[7].steps[(coach.step+1)%3][0]);
  else coach.angle=(coach.angle+1)%3;
  coach.dirty=true
 };
 $('coachRate').onclick=()=>{coach.rate=coach.rate===1?.5:coach.rate===.5?.25:1;ui('coachRate',coach.rate===1?'1.0×':coach.rate+'×')};
 $('coachSeek').oninput=e=>{setDemoPlaying(false);seekDemo(+e.target.value/1000*drills[coach.index].end)};
 $('run').addEventListener('pointerdown',e=>{
  if(mode==='help'&&(coach.origin==='ready'||coach.live)&&coach.touch&&e.button===0&&e.target.closest('#pad,.action,#charge'))leaveGuide(true)
 },true)
}
function guideReadout(s,index){
 const deg=n=>Math.round(Math.abs(n))+'°';
 switch(index){
  case 0:
   if(alpineMode)return [deg(s.edge*63),abs(s.edge)<.05?'双板回平':s.edge<0?'右外板承重':'左外板承重'];
   return s.burst?['回弹','出弯加速']:[deg(s.edge*63),'立刃角度'];
  case 1:return s.boosts?[Math.round(s.speed*3.6)+' km/h',s.boost?'冲刺中':'滑出速度']:[s.energy+' / 100','冲刺能量'];
  case 2:return [Math.round(s.speed*3.6),'KM/H'];
  case 3:return [deg(s.yawSpin/rad),drillName(3)];
  case 4:return s.t<1.4?[Math.round(s.charging/.6*100)+'%','起跳蓄力']:[s.loft.toFixed(2)+' m','腾空高度'];
  case 5:return [deg(s.yawSpin/rad),'空中转体'];
  case 6:return [deg(s.slip/rad),'横滑角度'];
  case 10:case 11:return [s.beats+' / 3',index===10?'滚刃':'搓雪短弯'];
  case 8:return [deg(s.yawSpin/rad),s.airtime?'滞空 '+s.airtime.toFixed(2)+' 秒':Math.round(s.speed*3.6)+' km/h'];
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
 if(!paused){
  const fit=Math.min(1,(tall?1.52:.66)/(right-left),(tall?.46:1.04)/(top-bottom));
  p[0]*=fit;p[5]*=fit;
  p[8]=(left+right)*.5*fit+(tall?0:coach.touch&&document.body.classList.contains('flip')?.08:-.08);
  p[9]=clamp((top+bottom)*.32*fit+(tall?.105:-.12),top*fit-(tall?.16:.75),bottom*fit+(tall?.36:.5));
  return
 }
 const fit=Math.min(1,(tall?1.64:.83)/(right-left),(tall?.52:1.08)/(top-bottom));
 p[0]*=fit;p[5]*=fit;
 p[8]=(tall?0:-.35)+(left+right)*.5*fit;
 const y=tall?.56:.16;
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
 const cruising=index===1&&s.boosts&&time>2.25;
 if(part!==coach.step||coach.cruising!==cruising){
  coach.step=part;coach.cruising=cruising;
  const cue=describeCue(cruising?'glide':d.steps[part][1],coach.touch,index);
  pointHands(coach.touch?cue:null);
  $('coachChord').innerHTML=keycaps(cue.buttons);
  $('coachChord').classList.toggle('lift',isRelease(cue.id));
  ui('coachHint',cruising?'稳住方向':isRelease(cue.id)?'松开':cue.id==='follow'?'跟随视角':['camera','againCam','boost'].includes(cue.id)?'轻按':'按住');
  Array.from($('coachSteps').children).forEach((b,i)=>b.setAttribute('aria-current',String(part===i)))
 }
 const start=d.steps[part][0],end=d.steps[part+1]?.[0]??d.end;
 $('coachSteps').style.setProperty('--part',(time-start)/(end-start));
 if(coach.touch){
  if(index===5&&part===2&&!s.air)pointHands(null);
  drawHands(s,s.old,index===3);drawCharge(s,s.old)
 }
 $('coachSeek').value=Math.round(time/d.end*1000);
 $('coachSeek').style.setProperty('--played',time/d.end*100+'%');
 const [value,unit]=guideReadout(s,index);ui('coachValue',value);ui('coachUnit',unit);
 // Offset the projection instead of cropping the canvas so both the board and the landing stay in frame.
 const tall=innerWidth<=innerHeight*1.04,angle=index===7?part:coach.angle,wideShot=angle===1,lowShot=angle===2;
 const distance=(wideShot?6.4:rampDrill(index)?5.75:index===7?3.9:index===4||index===5?4.05:3.84)*(tall?2:Math.max(1,1.65/cam.aspect));
 const heading=angle===2?-.8:wideShot||index===7?s.yaw*.48:((index===0?-.5:index===3?.88:.62)*leadSign+s.yaw*.65);
 const floor=heightAt(s.d),dy=floor-slopeAt(s.d)*distance*Math.cos(heading);
 cam.position.set(s.x-Math.sin(heading)*distance,dy+(lowShot?.72:wideShot?2.55:rampDrill(index)?1.7:1.11)+s.loft*.46,-s.d+Math.cos(heading)*distance);
 cam.fov=(index===7?46:42)+s.boostFX*6;cam.updateProjectionMatrix();
 animatePlayer(s,coach.dirty?.3:dt*rate,false);
 cam.lookAt(s.x+pivotX*.65,floor+.71+s.loft*.65+s.lipLift*.65-abs(s.edge)*.19,-s.d);
 cam.rotateZ(-.034*s.edge);frameDemo(tall);sky.position.copy(cam.position);
 showTerrain(s.d);
 snowFX(s,coach.playing?dt*rate:0,false);
 renderer.render(scene,cam);coach.dirty=false;drawNow=false
}
