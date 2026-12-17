const PI=Math.PI,TWO=2*PI,rad=PI/180,clamp=(x,l=0,h=1)=>Math.min(h,Math.max(l,x)),mix=(a,b,v)=>a+(b-a)*v,soft=(x)=>clamp(x)**2*(3-2*clamp(x)),smooth=(a,b,t)=>soft((t-a)/(b-a)),approach=(a,b,k,dt)=>mix(a,b,1-Math.exp(-k*dt)),sg=Math.sign,abs=Math.abs;
let feel=1;
const DT=1/120;
const MAPS=[
 {name:'蓝调湾',en:'BLUE HOUR',theme:'月光冰湖',grade:'进阶',len:1680,drop:215,ng:22,start:[0,323,852,1276],sections:['月台','双月弯','镜湖','蓝屋码头'],goals:['穿过 12 道旗门','完成 4 次换刃','压转 180° 滑出'],req:[12,4,1],par:125,tip:'镜湖中央较滑，保持小角度或绕到外侧。',story:'在月光下穿过镜湖。小满想拍一条由两道刻滑弧线接入平花的长镜头。'},
 {name:'松灯里',en:'LANTERN RUN',theme:'暮色松林',grade:'入门',len:920,drop:95,ng:13,start:[0,190,420,680],sections:['老缆车','教练坡','灯塔弯','放映场'],goals:['穿过 6 道旗门','完成 2 次换刃','完成 1 次起跳并落稳'],req:[6,2,1],par:80,tip:'缓坡上练习换刃，接近旗门再开始下一个弯。',story:'老雪场的灯重新亮了。先跟着灯带学会连弯，再为雪场电影拍下第一次腾空。'},
 {name:'铸火厂',en:'FOUNDRY 07',theme:'工业夜场',grade:'挑战',len:1440,drop:242,ng:23,start:[0,310,718,1090],sections:['冷却塔','钢架桥','运煤槽','机修库'],goals:['穿过 14 道旗门','完成 5 次换刃','115 秒内完赛'],req:[14,5,115],par:115,tip:'在收窄处先搓雪控速，穿过钢梁再收身提速。',story:'最后一卷胶片要在熔炉熄灭前送到机修库。钢梁下面的窄弯考验你的入弯时机。'}
];
let mapID=0,course=MAPS[0],TOTAL=0,SECTIONS=[],starts=[],gates=[],boardID=0,matchType='free',selectedSuit=0;
const part=d=>d<starts[1]?0:d<starts[2]?1:d<starts[3]?2:3;
const heightAt=d=>-course.drop/TOTAL*d+(mapID===1?.82:1.58)*Math.sin(PI*12*d/TOTAL)+1.34*Math.sin(PI*6*d/TOTAL)+.112*Math.sin(PI*(mapID===1?38:70)*d/TOTAL);
const slopeAt=d=>(heightAt(d+.15)-heightAt(d-.15))/.3;
function centerAt(d){
 if(mapID===1)return 7.2*Math.sin(d/84)+3.7*Math.sin(d/51)+7*Math.sin(d/43)*smooth(210,460,d);
 if(mapID===2)return 12*Math.sin(d/67)+5.3*Math.sin(d/37)+14*Math.sin(d/56)*smooth(100,292,d)*smooth(1130,920,d)+10*Math.sin(d/32)*smooth(920,1190,d);
 return 8*Math.sin(d/95)+2.8*Math.sin(d/53)+29*Math.sin((d-290)/77)*smooth(267,399,d)*smooth(843,714,d)-14*Math.sin((d-1090)/97)*smooth(1070,1310,d)
}
const halfAt=d=>mapID===1?19.9+1.7*Math.sin(d/62):mapID===2?14.9+2.65*Math.sin(d/65):17.4+3.2*Math.sin(d/88)+3.6*smooth(810,900,d)*smooth(1240,1160,d);
const icy=(x,d)=>mapID===0&&d>=870&&d<=1170&&abs(x-centerAt(d))<4.85;
function setTrack(id){
 mapID=id;course=MAPS[id];TOTAL=course.len;starts=course.start;SECTIONS=course.sections;
 if(matchType==='race'||matchType==='lan'){
  let count=[34,18,31][id];
  gates=Array.from({length:count},(_,i)=>{
   let d=32+Math.round((TOTAL-90)*i/(count-1)+5.4*Math.sin(i*1.6));
   let side=i%2?1:-1,mid=centerAt(d),space=halfAt(d),r=[4.9,5.8,4.2][id];
   let off=Math.min(space-r-1.5,[7.4,6.8,7.3][id]+Math.sin(i*.92)*1.1);
   let g={d,x:mid+(i?side*off:0),r,racing:true};
   if(i%5===3)g.gold=mid-side*Math.min(space-4.6,off+1.6);
   return g
  });return
 }
 gates=Array.from({length:course.ng},(_,i)=>{
  let d=34+Math.round((TOTAL-95)*i/(course.ng-1)+4.6*Math.sin(i*1.4));
  return {d,x:centerAt(d)+(i===0?0:(i%2===1?1:-1)*(mapID===1?4.4:mapID===2?5.65:i<4?5.1:7.1)),r:mapID===1?6.8:mapID===2?4.7:i<4?5.8:5.3}
 })
}
setTrack(0);
const blank=()=>({x:0,y:0,edge:false,jump:false,spin:0,load:0,grab:false});
function fresh(){return {t:0,x:0,d:0,energy:0,boost:0,boosts:0,burst:0,boostFX:0,streak:0,bestStreak:0,bonus:0,goldCount:0,flowRate:0,energyRemainder:0,releaseTime:0,cleanAt:-100,
 speed:8.7,yaw:0,slip:0,edge:0,drive:0,stance:0,switchF:0,
    points:0,arc:0,turns:0,bestArc:0,arcSide:0,arcLen:0,arcHelp:0,turnGate:0,turnTime:-9,
    fall:0,fallDir:0,fallSide:1,fails:0,why:'',rescue:'',safe:0,jolt:0,delay:0,
    air:0,airtime:0,loft:0,yawSpin:0,rate:0,spinStart:0,airGoal:0,angle:0,grab:0,grabTime:0,
    charging:0,spin:0,landing:0,press:0,pressT:0,foot:0,rebound:0,stash:0,pivot:0,pivotV:0,half:0,plant:0,
    warning:'',danger:0,hazard:'',blocked:false,stop:false,low:0,skid:0,err:0,old:blank(),ice:false,
    chain:0,combo:0,maxCombo:0,ttl:0,pass:0,checked:0,section:0,tip:'',tipDesc:'',tipT:0,tipLimit:1,
    tactic:'直滑',tuck:0,finished:false,tricks:0,airs:0,peak:0,lastArc:0,flipHold:false,bank:0,wallLock:0,stumble:0,flips:0,prevIce:false}
}
function note(s,a,b='',dur=1.12){s.tip=a;s.tipDesc=b;s.tipT=s.tipLimit=dur}
function add(s,name,n,desc='',life=1.3){
 if(s.fall||s.finished)return;
 s.chain+=n;s.combo++;s.ttl=2.35;s.maxCombo=Math.max(s.combo,s.maxCombo);
 note(s,name,desc+(desc?'　':'')+'+'+n,life);
}
function bank(s){s.points+=s.chain;s.chain=s.combo=s.ttl=0}
const CHARGE={glide:6,carve:18,change:20};
function gain(s,n){
 s.energy=Math.min(100,s.energy+n);
 if(s.energy===100)s.energyRemainder=s.flowRate=0
}
function edgeCharge(s,rate,dt){
 if(!rate||s.energy===100)return;
 s.flowRate=rate;
 s.energyRemainder+=rate*dt;
 const whole=Math.floor(s.energyRemainder+1e-9);
 if(whole>0){
  s.energyRemainder=Math.max(0,s.energyRemainder-whole);
  gain(s,whole)
 }
}
function gateResult(s,g,gx,prev){
 let gold=g.gold!=null&&abs(gx-g.gold)<=3.05;
 let blue=abs(gx-g.x)<=g.r;
 if(prev>g.d||(!blue&&!gold)){
  s.turnGate=-1;
  if(g.racing){s.streak=0;note(s,'漏门 +1.5 s','下一道重新连门',.89)}
  return
 }
 s.pass++;s.points+=100;s.turnGate=1;

 s.streak++;s.bestStreak=Math.max(s.bestStreak,s.streak);
 let stunt=gold&&s.d-s.cleanAt<=28,precise=abs(gx-(gold?g.gold:g.x))<1.95;
 const income=stunt?100:(precise?30:19)+Math.min(s.streak-1,3)*5;
 gain(s,income);
 if(stunt){s.goldCount++;s.burst=1.05;note(s,'金门飞跃','冲刺充满 · 立即提速',1.02)}
 else note(s,(precise?'精准穿门':'穿门')+(s.streak>1?' ×'+s.streak:''),'能量 +'+income+(s.energy>=100?'　可冲刺':''),.82)
}
function crash(s,why,advice,sign=1){
 if(s.safe>0||s.fall)return;
 s.flowRate=s.boost=s.burst=s.streak=s.releaseTime=s.lastArc=0;s.cleanAt=-100;
 s.fall=1.38;s.fallDir=sign||1;s.fallSide=sg(s.slip||s.yaw||s.edge||1);s.fails++;
 s.why=why;s.rescue=advice;s.jolt=1;s.tipT=0;s.danger=0;s.warning='';s.hazard='';s.bank=0;s.delay=0;
 s.foot=0;s.plant=0;s.pivot=s.charging=s.air=0;s.grab=s.press=s.rebound=s.loft=s.rate=0;s.arcLen=0;s.arcSide=0;s.blocked=true;s.stance=Math.round(s.yawSpin/PI);s.spinStart=s.yawSpin;
 s.chain=s.combo=s.ttl=0;
}
function contact(s){return s.x-centerAt(s.d)}
function boostBlock(s,u){
 if(s.boost>0)return '冲刺中';
 if(s.fall>0)return '起身后';
 if(s.energy<100)return '蓄能';
 if(s.air>0||s.charging>0||u.jump)return '落地后';
 if(u.y>=.6)return '松刹车';
 if(s.foot||u.load)return '松压板';
 if(s.speed<=1.8||s.stop)return '先起滑';
 return '';
}
function step(s,u,dt=DT){
 s.flowRate=0;
 if(s.finished)return;

 s.boost=Math.max(0,s.boost-dt);s.burst=Math.max(0,s.burst-dt);s.releaseTime-=dt;
 s.boostFX=approach(s.boostFX,s.boost?1:s.burst?.51:0,7,dt);
 s.t+=dt;s.safe=Math.max(0,s.safe-dt);s.tipT-=dt;s.ttl-=dt;s.jolt=Math.max(0,s.jolt-4.2*dt);s.landing=Math.max(0,s.landing-2*dt);s.rebound-=dt;s.err=Math.max(0,s.err-2.85*dt);s.stumble=approach(s.stumble,0,12,dt);
 if(s.fall){
  s.fall=Math.max(0,s.fall-dt);
  s.speed*=Math.exp(-4.5*dt);s.d=Math.min(TOTAL-.01,s.d+s.speed*.53*dt);s.yaw=approach(s.yaw,0,5,dt);s.edge=approach(s.edge,0,14,dt);s.slip=approach(s.slip,0,11,dt);
  s.yawSpin=mix(s.spinStart,s.stance*PI,smooth(1.38,.49,s.fall));s.switchF=mix(s.switchF,abs(s.stance%2),.11);
  s.x=mix(s.x,centerAt(s.d)+clamp(contact(s),-halfAt(s.d)+4.3,halfAt(s.d)-4.3),.082);
  if(!s.fall){s.safe=1.15;s.speed=5.4;
   const inside=sg(contact(s)),tangent=Math.atan((centerAt(s.d+12)-centerAt(s.d))/12);
   s.wallLock=abs(contact(s))>halfAt(s.d)-6.3?1.44:0;
   s.yaw=s.wallLock?tangent-inside*.53:tangent;s.drive=0;s.tuck=0;s.low=0;s.pivotV=s.pivot=0;s.foot=s.plant=0;s.angle=0;s.stop=false;s.half=0;note(s,'重新起滑',s.rescue,1.6)}
  s.old={...u};return
 }
 // A sustained edge is safe to resume after getting up. Require a fresh
 // press only for held tricks, which would otherwise launch on recovery.
 if(s.blocked&&!(u.jump||u.load))s.blocked=false;
 let x=clamp(u.x,-1,1),y=u.y,brake=y>=.6&&!s.air,ax=abs(x),edge=u.edge&&!s.blocked&&!brake,jump=u.jump&&!s.blocked&&!brake,load=s.blocked||brake||jump?0:u.load;
 s.ice=icy(s.x,s.d);
 {
  if(brake){s.boost=s.burst=s.releaseTime=0}
  if(s.releaseTime>0&&!edge&&abs(x)<.4&&!brake&&!s.air&&!load&&!jump){
   s.burst=.78;s.releaseTime=0;s.bonus++;note(s,'出弯回弹','松刃提速',.72)
  }
  if(u.boost&&!s.old.boost&&!boostBlock(s,u)){
   s.energy=s.energyRemainder=0;s.boost=2.35;s.boosts++;note(s,'冲刺','直线提速 · 刹车可中断',.9)
  }
 }
 let risk='',limit=1,advice='',why='',fallDir=1;
 function flag(code,w,l,loss,help,side=1){if(!risk&&s.safe<=0){risk=code;limit=l;advice=help;why=loss;s.warning=w;fallDir=side}}
 if(mapID===0&&s.d>=810&&s.d<870&&abs(contact(s))<7&&!s.prevIce){note(s,'前方冰带','减小转向，或走两侧压雪道',2.3);s.prevIce=true}
 if(s.ttl<=0&&s.combo&&!s.air&&!s.foot&&!s.charging)bank(s);
 if(brake){s.charging=0;s.rebound=0}
 s.drive=approach(s.drive,brake?0:x,abs(x)>.08?9.3*feel:12.2,dt);
 let go=s.drive;
 if(!s.air&&s.delay<=0){
  if(!s.foot&&abs(load)>.32&&s.speed>1.8){
   s.foot=sg(load);s.pressT=s.pivot=0;s.pivotV=0;s.plant=s.foot*(s.stance%2?-1:1);s.flipHold=false;s.spinStart=s.stance*PI;
  }
  if(s.foot&&s.foot*load>.17){
   s.pressT+=dt;s.press=approach(s.press,s.plant*abs(load)/.72,10,dt);
   if(abs(load)>.9)flag('tip','减小压板幅度',.4,'压板过头','把板端压力收回到七成',s.plant);
   if(!u.balanceOnly&&s.pressT>.29&&ax>.32&&!s.flipHold){s.pivotV=sg(x)*PI;s.flipHold=true}
   if(s.flipHold){
    const next=clamp(s.pivot+s.pivotV*dt,-PI,PI);
    if(abs(next)>=PI-.00001&&abs(s.pivot)<PI-.00001){s.half=1;note(s,'压转 180°','松压滑出，或接回弹',.75)}
    s.pivot=next;s.yawSpin=s.spinStart+s.pivot
   }
   s.tactic=s.foot>0?'板头平衡':'板尾平衡';
   if(s.flipHold)s.tactic='平花压转';
   s.speed=approach(s.speed,6,.28,dt);
  }else if(s.foot){
   let err=abs(s.pivot/rad-Math.round(s.pivot/PI)*180),side=s.plant,wasNose=s.foot>0;
   s.stance=Math.round(s.yawSpin/PI);s.stash=s.foot;s.foot=0;s.half=0;s.flipHold=false;s.pivotV=0;
   if(err>55){crash(s,'压转失衡','旋转接近半圈时再松开压板',side);if(s.fall)return}
   if(err>15){s.speed*=.75;s.stumble=1;note(s,'横滑卸力','太早松压，接近半圈再松手')}
   else if(abs(s.pivot)>PI*.7){add(s,wasNose?'板头压转 180°':'板尾压转 180°',180,abs(s.stance%2)?'反脚滑出':'正脚滑出');s.tricks++;s.flips++;s.cleanAt=s.d}
   else if(s.pressT>=.72){add(s,s.stash>0?'板头平衡':'板尾平衡',90,s.pressT.toFixed(1)+' 秒');s.tricks++}
   if(s.pressT>=.35&&!brake)s.rebound=.22;
   s.pivot=0;s.plant=0;s.pressT=0
  }
  if(jump&&!s.foot){
   if(!s.old.jump){s.chargeType=s.rebound>0?s.stash:0;s.charging=0}
   s.charging=Math.min(.60,s.charging+dt);s.spin=u.spin
  }else if(s.charging>0){
   if(s.charging>=.15&&!brake&&s.speed>1.7){
    s.airtime=s.air=.36+.60*s.charging;
    if(matchType==='free'||matchType==='career'){if(boardID===2&&s.chargeType)s.airtime+=.058;if(boardID===1)s.airtime-=.025}s.rate=s.spin*500*rad*(.36+.60*s.charging)/s.airtime;s.spinStart=s.stance*PI;s.yawSpin=s.spinStart;s.grabTime=0;s.half=0;
    s.airName=s.chargeType>0?'Nollie':s.chargeType<0?'Ollie':'Pop';
   }else if(!brake)note(s,'起跳未蓄足','按住至少 0.15 秒再松手',.8);
   s.charging=0;
  }
 }
 if(!s.foot)s.press=approach(s.press,0,15,dt);
 if(s.air>0){
  let del=Math.min(s.air,dt);s.air=Math.max(0,s.air-dt);
  s.yawSpin+=(s.rate+x*90*rad)*del;
  let a=1-s.air/s.airtime;s.loft=4*a*(1-a)*(1.226*s.airtime*s.airtime);
  s.grab=approach(s.grab,u.grab?1:0,18,dt);if(u.grab)s.grabTime+=del;
  let pred=s.yawSpin+s.rate*s.air;s.angle=(pred-Math.round(pred/PI)*PI)/rad;
  s.tactic=s.airName+'  '+Math.round(abs(s.yawSpin-s.spinStart)/rad)+'°';
  if(!s.air){
   let angle=abs(s.angle),n=Math.round((s.yawSpin-s.spinStart)/PI);
   s.stance=Math.round(s.yawSpin/PI);s.jolt=.41;s.landing=1;s.grab=0;s.airs++;
   if(angle>55){crash(s,'横板落地','腾空时向反方向修正，落地前回中',sg(s.angle));if(s.fall)return}
   if(angle>35){s.delay=.24;s.chain=s.combo=0}
   else{
    let imperfect=angle>15||u.grab,grab=s.grabTime>.23;
    if(imperfect){s.speed*=.78;s.stumble=.7;s.chain=Math.round(s.chain*.7)}
    add(s,s.airName+(n?' '+abs(n)*180+'°':'')+(grab?' · 抓板':''),Math.round((80+abs(n)*110+(grab?120:0)+(s.chargeType?50:0))*(imperfect?.7:1)),imperfect?'侧滑落地':'稳稳落地');s.tricks++;if(abs(n)>=1&&angle<=15&&!u.grab)s.cleanAt=s.d;s.cleanAir=(s.cleanAir||0)+1;
   }
  }
 }else if(s.delay>0){
  s.delay-=dt;s.stumble=1;s.tactic='落地缓冲';
  if(!edge&&ax<.25){s.delay=0;s.speed*=.65;note(s,'勉强救回','连招中断，继续滑行')}
  else if(s.delay<=0){crash(s,'落地没站稳','落地时松刃，方向回中',sg(s.angle));if(s.fall)return}
 }
 const engaged=!s.air&&!s.foot&&!s.delay&&!s.charging;
 if(!s.air&&!s.foot)s.yawSpin=approach(s.yawSpin,s.stance*PI,14,dt);
 s.switchF=approach(s.switchF,abs(s.stance%2),10,dt);
 let hard=edge&&engaged&&ax>.09;let desired=hard?go:0;
 const speedRatio=clamp(s.speed/7.2);
 if(hard&&ax>.45&&s.speed>3.33&&s.slip*x<0&&abs(s.slip)>18*rad)s.bank=sg(x);
 if(!hard||x*s.bank<.45)s.bank=0;
 if(s.bank)flag('catch','松刃 · 方向回中',.24,'换刃卡雪','先松开旧刃，收住横滑再反向压刃',s.bank);
 if(!s.bank)s.slip=approach(s.slip,!engaged?0:brake?(sg(s.slip||s.yaw||1)*1.23):hard?go*.026:go*.61,brake?7.3:9,dt);
 s.edge=approach(s.edge,desired*speedRatio,hard?8.5:10.2,dt);
 let gripSpeed=s.speed;
 {
  if(hard&&s.speed>16.8)s.speed=approach(s.speed,16.8,4.6*abs(s.edge),dt);
  gripSpeed=Math.min(17.6,s.speed);
 }
 let strain=hard?(gripSpeed/(s.ice?14.5:16.65))**2*abs(go)*(s.ice?1.45:1):0;
 if(strain>1){s.slip=approach(s.slip,.38*go,11,dt);s.stumble=.52}
 if(strain>1.15)flag('grip','抓地不足 · 收小转向',.55,'高速失抓','入弯先控速，冰面减小转向幅度',sg(s.edge));
 s.low=approach(s.low,brake?1:0,10,dt);
 s.tuck=approach(s.tuck,engaged&&!brake&&(y<-.62||s.boost>0)&&ax<.34?1:0,6,dt);
 let carving=hard&&abs(s.slip)<.14&&abs(s.edge)>.27&&strain<1.07,sign=sg(s.edge);
 // Time on edge is independent of gate positions and the render frame rate.
 const flowing=edge&&engaged&&!jump&&!s.boost&&!s.stop&&s.speed>1.8&&!s.bank&&strain<1.07&&abs(s.slip)<.18;
 if(flowing)edgeCharge(s,carving?CHARGE.carve:CHARGE.glide,dt);
 if(carving&&abs(s.edge)>.57){
  if(sign!==s.arcSide){s.arcSide=sign;s.arcLen=0;s.arcHelp=0}
  s.arcLen+=s.speed*dt;s.bestArc=Math.max(s.bestArc,s.arcLen);
  if(!s.arcHelp&&s.arcLen>4.4){
   if(s.lastArc&&s.lastArc!==sign&&s.t-s.turnTime<4.2){s.turns++;add(s,'干净换刃',130,'连续刻滑');
    const awarded=Math.min(100-s.energy,CHARGE.change);
    gain(s,awarded);s.releaseTime=1.18;
    note(s,awarded?'换刃 +'+awarded:'干净换刃','松刃回中，触发回弹',1.14)
   }
   else add(s,'深弧刻滑',80,'走刃保速',.88);
   s.lastArc=sign;s.turnTime=s.t;s.arcHelp=1;s.arc++;
  }
 }else if(!hard||abs(s.edge)<.14){s.arcLen=0;s.arcHelp=0;s.arcSide=0}
 if(engaged){
  let turn=(hard?s.edge:go*.72)*speedRatio;
  let damp=brake?2.25:abs(turn)<.1?1.39:hard?.87:1.6;
  if(ax>.05||brake||s.foot||s.charging)s.wallLock=0;
  let assist=s.wallLock>0?Math.atan((centerAt(s.d+12)-centerAt(s.d))/12)-sg(contact(s))*.43:0;
  s.wallLock=Math.max(0,s.wallLock-dt);
  s.yaw=clamp(s.yaw+dt*(turn*feel*(hard&&(matchType==='free'||matchType==='career')?(boardID===1?1.105:boardID===2?.91:1):1)*(hard?(s.ice?.89:1.17):1.49)-(s.yaw-assist)*damp),-1.06,1.06);
  s.speed=clamp(s.speed+dt*((2.67+(-slopeAt(s.d)-.125)*9.81)*Math.cos(s.yaw)-(.01305-.0056*s.tuck)*s.speed*s.speed-(brake?10.4:abs(s.slip)*4.2)-abs(s.edge)*.36),0,26);
  if((s.boost||s.burst)&&!brake){
   let max=mix(s.boost?24.3:20.9,16.6,clamp(abs(s.edge)*1.18));
   let drag=Math.max(.28,1-abs(s.edge)*.7-abs(s.slip)*.6);
   s.speed=approach(s.speed,max,(s.boost?1.77:1.49)*drag,dt)
  }
  if(brake&&s.speed<.2){s.stop=true;s.speed=0}
  if(s.stop&&!(y<-.3||ax>.12))s.speed=0;else s.stop=false;
  s.tactic=s.boost&&ax<.34?'收身冲刺':brake?'搓雪刹停':s.stop?'停稳':s.tuck>.4?'收身加速':carving?(abs(s.edge)>.73?'深弧刻滑':'走刃'):hard?'立刃':s.flowRate?'蓄能滑行':abs(go)>.14?'搓雪转弯':'顺坡直滑';
 }else{
  if(!s.air)s.yaw=approach(s.yaw,0,.8,dt);
  s.edge=approach(s.edge,0,10,dt);if(s.charging)s.tactic='蓄力起跳';
 }
 const prev=s.d,oldX=s.x;
 s.x+=Math.sin(s.yaw)*s.speed*dt;s.d+=Math.cos(s.yaw)*s.speed*dt;s.peak=Math.max(s.peak,s.speed);
 const offset=contact(s),space=halfAt(s.d)-abs(offset);
 const futureD=s.d+Math.cos(s.yaw)*s.speed*.64;
 const nextSide=abs(s.x+Math.sin(s.yaw)*s.speed*.64-centerAt(futureD));
 const closing=space-(halfAt(futureD)-nextSide);
 if(space<Math.max(4.3,closing+1.3)&&closing>.02&&!risk&&s.safe<=0){risk='wall';s.warning='靠近护栏 · 向'+(offset>0?'左':'右')+'收线';s.danger=clamp(1-space/Math.max(4.3,closing+1.3))}
 if(space<.32){
  s.x=centerAt(s.d)+sg(offset)*(halfAt(s.d)-.33);
  if(s.speed>5&&!s.safe){crash(s,'撞上护栏','提早刹车，沿亮蓝色标记回到雪道',sg(offset));return}
  s.yaw=-sg(offset)*.33;s.speed*=.72;
 }
 if(risk){
  if(s.hazard!==risk&&risk!=='wall')s.danger=0;
  if(risk!=='wall')s.danger+=dt/limit;
  s.hazard=risk;
  if(s.danger>=1){crash(s,why||'冲出雪道',advice||'下拉制动，朝雪道内转向',fallDir);return}
 }else {
  if(s.danger>.42&&s.hazard!=='wall'&&!s.fall){note(s,'恢复平衡','重新找到了抓地',.72)}
  s.danger=0;s.warning='';s.hazard='';
 }
 while(s.checked<gates.length&&s.d>=gates[s.checked].d){
  let g=gates[s.checked++],gx=mix(oldX,s.x,clamp((g.d-prev)/(s.d-prev||1)));
  gateResult(s,g,gx,prev);
 }
 s.turnGate=approach(s.turnGate,0,3,dt);
 if(part(s.d)!==s.section){s.section=part(s.d);note(s,SECTIONS[s.section],s.section===1?'连续换刃，穿过两侧旗门':s.section===2?course.tip:'最后一段，向拱门冲线',2)}
 if(s.d>=TOTAL){s.d=TOTAL;bank(s);s.finished=true}
 s.old={...u};
}
