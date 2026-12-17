const PI=Math.PI,TWO=2*PI,rad=PI/180,clamp=(x,l=0,h=1)=>Math.min(h,Math.max(l,x)),mix=(a,b,v)=>a+(b-a)*v,soft=(x)=>clamp(x)**2*(3-2*clamp(x)),smooth=(a,b,t)=>soft((t-a)/(b-a)),approach=(a,b,k,dt)=>mix(a,b,1-Math.exp(-k*dt)),sg=Math.sign,abs=Math.abs;
let feel=1;
const DT=1/120;
const MAPS=[
 {name:'蓝调湾',en:'BLUE HOUR',theme:'月光冰湖',grade:'中级道',unlock:3,len:1680,drop:365,ng:22,start:[0,323,852,1276],sections:['月台','双月弯','镜湖','蓝屋码头'],goals:['穿过 12 道旗门','完成 4 次换刃','压转 180° 滑出'],req:[12,4,1],par:125,tip:'镜湖中央较滑，保持小角度或绕到外侧。',story:'在月光下穿过镜湖。小满想拍一条由两道刻滑弧线接入平花的长镜头。'},
 {name:'松灯里',en:'LANTERN RUN',theme:'暮色松林',grade:'初级道',unlock:1,len:920,drop:95,ng:13,start:[0,190,420,680],sections:['老缆车','教练坡','灯塔弯','放映场'],goals:['穿过 6 道旗门','完成 2 次换刃','完成 1 次起跳并落稳'],req:[6,2,1],par:80,tip:'缓坡上练习换刃，接近旗门再开始下一个弯。',story:'老雪场的灯重新亮了。先跟着灯带学会连弯，再为雪场电影拍下第一次腾空。'},
 {name:'铸火厂',en:'FOUNDRY 07',theme:'工业夜场',grade:'高级道',unlock:7,len:1440,drop:534,ng:23,start:[0,310,718,1090],sections:['冷却塔','钢架桥','运煤槽','机修库'],goals:['穿过 14 道旗门','完成 5 次换刃','115 秒内完赛'],req:[14,5,115],par:115,tip:'在收窄处先搓雪控速，穿过钢梁再收身提速。',story:'最后一卷胶片要在熔炉熄灭前送到机修库。钢梁下面的窄弯考验你的入弯时机。'},
 {name:'雾凇溪',en:'FROST BROOK',theme:'薄雾杉林',grade:'初级道',unlock:2,len:1080,drop:144,ng:15,start:[0,260,550,830],sections:['杉林站','双溪弯','白桦坡','木栈桥'],goals:['穿过 9 道旗门','完成 3 次换刃','一次刻滑 12 米'],req:[9,3,12],goal:'arc',par:95,tip:'拉长弧线，出弯时回中。',story:'跟着溪流转两个长弯，留下一条完整的雪痕。',width:21,spread:1.4,raceGates:20,radius:5.9,shift:6.4,waves:[.8,1.1],bends:[[12,92],[6,52]],tint:0x8bffe1},
 {name:'晴雪坪',en:'SUNLIT GLADE',theme:'玫瑰晨光',grade:'中级道',unlock:5,len:1260,drop:323,ng:19,start:[0,290,600,970],sections:['晨光台','花坡','日晕弯','红顶屋'],goals:['穿过 12 道旗门','完成 4 次换刃','完成 2 次起跳并落稳'],req:[12,4,2],goal:'air',par:106,tip:'宽缓区蓄力，直跳落稳。',story:'晨光掠过山腰，趁雪道开阔拍下两次直跳。',width:18.9,spread:2.5,raceGates:25,radius:5.1,shift:7.2,waves:[1.75,1.3],bends:[[14,72],[7,42],[4,94]],tint:0xffaacf},
 {name:'长风岭',en:'WIND RIDGE',theme:'云海风脊',grade:'高级道',unlock:10,len:1580,drop:626,ng:25,start:[0,360,730,1190],sections:['风车站','回风谷','鹰嘴弯','山脊站'],goals:['穿过 16 道旗门','完成 6 次换刃','一次刻滑 22 米'],req:[16,6,22],goal:'arc',par:123,tip:'弯前收速，贴内线换刃。',story:'顺着风向旗，在山脊划出一条干净的长弧。',width:19.5,spread:2.8,raceGates:32,radius:4.35,shift:7.5,waves:[3.6,1.6],bends:[[18,71],[9,40],[4,28]],tint:0xffe585},
 {name:'极夜北壁',en:'POLAR FACE',theme:'极光陡壁',grade:'黑道',unlock:13,len:1720,drop:798,ng:29,start:[0,387,830,1260],sections:['极光站','折刃坡','鸦翼弯','北岩湾'],goals:['穿过 20 道旗门','完成 8 次换刃','125 秒内完赛'],req:[20,8,125],goal:'time',par:125,tip:'陡坡前减速，短弧过弯。',story:'北壁极光亮起，赶在最后一班缆车前下山。',width:18.4,spread:2.4,raceGates:36,radius:4,shift:6.7,waves:[6.55,3.8],bends:[[16,52],[11,43],[5,28]],tint:0xa595ff},
 {name:'逐星线',en:'STAR CHASER',theme:'星轨竞速',grade:'黑道',unlock:16,len:1960,drop:1015,ng:33,start:[0,430,940,1480],sections:['星门','银河弯','星陨坡','终夜台'],goals:['穿过 24 道旗门','完成 9 次换刃','135 秒内完赛'],req:[24,9,135],goal:'time',par:135,tip:'收住连续弯，出口冲刺。',story:'沿着星轨穿过最后的连续弯，在终夜台冲线。',width:21.8,spread:2.8,raceGates:41,radius:4.1,shift:7.1,waves:[8.4,4.8],bends:[[19,63],[10,36],[7,32]],tint:0xff81f1},
];
const stations=MAPS.map((_,id)=>id).sort((a,b)=>MAPS[a].unlock-MAPS[b].unlock);
const goalType=id=>MAPS[id].goal||['flip','air','time'][id];
let mapID=0,course=MAPS[0],TOTAL=0,SECTIONS=[],starts=[],gates=[],boardID=0,matchType='free',selectedSuit=0;
const part=d=>d<starts[1]?0:d<starts[2]?1:d<starts[3]?2:3;
const elevation=(course,d)=>course.waves? -course.drop/course.len*d+course.waves[0]*Math.sin(PI*10*d/course.len)+course.waves[1]*Math.sin(PI*6*d/course.len)+.10*Math.sin(PI*40*d/course.len):-course.drop/course.len*d+(course===MAPS[1]?.82:1.58)*Math.sin(PI*12*d/course.len)+1.34*Math.sin(PI*6*d/course.len)+.112*Math.sin(PI*(course===MAPS[1]?38:70)*d/course.len);
const heightAt=d=>elevation(course,d);
const slopeAt=d=>(heightAt(d+.15)-heightAt(d-.15))/.3;
function centerAt(d,id=mapID){
 const course=MAPS[id];
 if(course.bends){
  let x=0;for(const [a,b] of course.bends)x+=a*Math.sin(d/b);
  return x*smooth(-10,180,d)
 }
 if(id===1)return 7.2*Math.sin(d/84)+3.7*Math.sin(d/51)+7*Math.sin(d/43)*smooth(210,460,d);
 if(id===2)return 12*Math.sin(d/67)+5.3*Math.sin(d/37)+14*Math.sin(d/56)*smooth(100,292,d)*smooth(1130,920,d)+10*Math.sin(d/32)*smooth(920,1190,d);
 return 8*Math.sin(d/95)+2.8*Math.sin(d/53)+29*Math.sin((d-290)/77)*smooth(267,399,d)*smooth(843,714,d)-14*Math.sin((d-1090)/97)*smooth(1070,1310,d)
}
const halfAt=(d,id=mapID)=>MAPS[id].width?MAPS[id].width+MAPS[id].spread*Math.sin(d/69):id===1?19.9+1.7*Math.sin(d/62):id===2?18.2+2.65*Math.sin(d/65):20.4+3.2*Math.sin(d/88)+3.6*smooth(810,900,d)*smooth(1240,1160,d);
// Sample the same world-space centreline used to render the snow. d is the
// longitudinal coordinate, not the length travelled along a winding descent.
const trailSurvey=[];
function survey(id=mapID){
 if(trailSurvey[id])return trailSurvey[id];
 const m=MAPS[id],chain=new Float64Array(m.len+1);
 let narrow=Infinity,wide=0,maximum=0,steepAt=0;
 for(let d=0;d<=m.len;d++){
  const width=2*halfAt(d,id);
  narrow=Math.min(narrow,width);wide=Math.max(wide,width);
  if(!d)continue;
  const dx=centerAt(d,id)-centerAt(d-1,id),dy=elevation(m,d-1)-elevation(m,d);
  chain[d]=chain[d-1]+Math.hypot(1,dx,dy);
  const angle=Math.atan2(dy,Math.hypot(1,dx))/rad;
  if(angle>maximum){maximum=angle;steepAt=d}
 }
 const length=chain[m.len],avg=Math.asin(m.drop/length)/rad;
 return trailSurvey[id]={chain,length,narrow,wide,avg,maximum,steepAt}
}
function mileage(d){
 const a=survey().chain,t=clamp(d,0,TOTAL),i=Math.floor(t);
 return i===TOTAL?a[i]:mix(a[i],a[i+1],t-i)
}
const remainingMetres=d=>Math.round(survey().length-mileage(d));
// World-space features. All room clients and the host build the same lines.
const terrainPlans=[
 [['jump',.23,1],['fox',.39,-1],['jump',.79,-1]],
 [['hare',.22,1],['jump',.43,-1],['hare',.74,-1]],
 [['pad',.15,1],['jump',.32,-1],['pad',.49,-1],['ice',.65,1],['jump',.81,1]],
 [['fox',.16,-1],['ice',.33,1],['jump',.55,1],['pad',.76,-1]],
 [['jump',.18,-1],['hare',.34,1],['jump',.53,1],['fox',.78,-1]],
 [['ice',.14,-1],['jump',.30,1],['pad',.47,1],['fox',.6,1],['jump',.8,-1]],
 [['pad',.14,-1],['ice',.27,1],['jump',.44,-1],['ice',.63,-1],['pad',.82,1]],
 [['jump',.12,1],['ice',.27,-1],['pad',.4,1],['jump',.52,-1],['pad',.67,-1],['jump',.83,1]]
];
let features=[],courseStyle='';
const styleKey=()=>matchType==='school'?'school':matchType==='race'||matchType==='lan'?'race':'ride';
function placeFeatures(){
 courseStyle=styleKey();features=[];
 if(courseStyle==='school')return;
 for(const [kind,fraction,side] of terrainPlans[mapID]){
  if(kind!=='jump'&&courseStyle!=='race')continue;
  const jump=kind==='jump',ice=kind==='ice',animal=kind==='hare'||kind==='fox';
  let d=0,best=Infinity;
  for(let i=1;i<gates.length;i++){
   const a=gates[i-1],b=gates[i],mid=Math.round(mix(a.d,b.d,jump?.43:.5));
   if(starts.some(v=>abs(mid-v)<22)||features.some(e=>abs(e.d-mid)<85))continue;
   const cost=abs(mid-TOTAL*fraction)+(b.carve!=null||a.carve!=null?22:0);
   if(cost<best){best=cost;d=mid}
  }
  const off=side*(jump?4.4:ice?3:2.8),x=centerAt(d)+off;
  features.push({kind,d,x,side,off,animal,r:jump?3:ice?4.2:animal?1.3:1.95,
    height:jump?(mapID===1||mapID===3?.78:1.12):.97,len:ice?36:jump?9:0})
 }
 features.sort((a,b)=>a.d-b.d)
}
function crossingX(f,t,heat=0){
 const phase=t*(f.kind==='hare'?.48:.39)+f.d*.27+heat*1.74;
 return centerAt(f.d)+f.side*(halfAt(f.d)-1.8)*Math.sin(phase)
}
const icePatch=(f,d,x)=>f.kind==='ice'&&abs(d-f.d)<=f.len/2&&abs(x-centerAt(d)-f.off)<f.r;
const icy=(x,d)=>(mapID===0&&d>=870&&d<=1170&&abs(x-centerAt(d))<4.85)||features.some(f=>icePatch(f,d,x));
function rampRise(f,d,x){
 return f.height*clamp(1+(d-f.d)/f.len)**1.75*smooth(f.r+.7,f.r-.2,abs(x-f.x))
}
function startAir(s,power,lip=0){
 const flat=.36+.60*power;
 let air=flat;
 if(matchType==='free'||matchType==='career'){
  if(boardID===2&&s.chargeType)air+=.058;
  if(boardID===1)air-=.025
 }
 if(lip){
  // Lip tangent and pop determine takeoff velocity. Solve the intersection
  // with the downslope and refine it for the actual landing pitch.
  const forward=s.speed*Math.cos(s.yaw)/Math.hypot(1,slopeAt(s.d));
  const v=clamp(forward*.17*lip+power*3.25,1.4,5.55);
  const rate=slopeAt(s.d)*forward;
  air=(v+Math.sqrt(v*v+19.62*lip))/9.81;
  for(let i=0;i<3;i++){
   const diff=rate*air+heightAt(s.d)-heightAt(s.d+forward*air);
   air=clamp((v+Math.sqrt(Math.max(0,v*v+19.62*(lip+diff))))/9.81,.46,1.48)
  }
 }
 s.air=s.airtime=air;s.takeoff=lip;s.loft=lip;s.lipLift=s.rampPitch=0;
 s.rate=s.spin*500*rad*flat/air;s.spinStart=s.stance*PI;s.yawSpin=s.spinStart;s.grabTime=0;s.half=0;
 s.airName=lip?'跳台':s.chargeType>0?'Nollie':s.chargeType<0?'Ollie':'Pop';
 s.charging=0;s.jumpLatch=true;s.pivot=s.plant=s.foot=0;s.flipHold=false
}
const HIT_WINDOW=.45;
function impact(s,hard,what,sign){
 s.contactLock=1.45;s.jolt=hard?.83:.4;s.stumble=hard?1:.52;
 s.speed*=hard?.66:.92;s.yaw=clamp(s.yaw+sign*(hard?.19:.08),-.98,.98);
 if(hard){
  resetSurges(s);s.charging=s.boost=s.lineBoost=s.burst=0;s.impact=HIT_WINDOW;s.impactName=what;s.impactSide=sign;
  s.releaseTime=0
 }else note(s,what,'稳住方向',.62)
}
function raceContact(s,pack){
 if(!pack||s.d<38||s.safe||s.contactLock||s.air||s.lipLift||s.speed<3||s.impact)return;
 for(const p of pack){
  const a=p.state||p;
  if(a===s||p.out||a.done||a.finished||a.fall||a.safe||a.air||a.lipLift||a.speed<3)continue;
  const lag=p.tick==null?0:s.t-p.tick*DT;
  if(abs(lag)>.23)continue;
  const yaw=a.yaw??a.y,vx=Math.sin(yaw)*a.speed,vz=Math.cos(yaw)*a.speed;
  const dx=a.x+vx*lag-s.x,dz=a.d+vz*lag-s.d;
  if(abs(dz)>1.28||abs(dx)>.86||dx*dx+.45*dz*dz>.81)continue;
  const across=s.speed*Math.sin(s.yaw)-vx,closing=s.speed*Math.cos(s.yaw)-vz;
  // Only the rider closing the gap can take a heavy hit. A rider ahead
  // cannot be knocked down from behind, even by a boosted attacker.
  if(dx*across+dz*closing<.06)continue;
  const into=abs(Math.sin(s.yaw)*s.speed)>abs(vx)+.8&&dx*across>0;
  const hard=s.speed>8&&((dz>.26&&closing>6.2)||(into&&abs(across)>7&&dz>-.22));
  if(!hard&&dz<-.24&&!into)continue;
  const side=-sg(dx||s.yaw||1);s.contacts++;
  impact(s,hard,hard?'碰撞失衡':'擦肩',side);break
 }
}
function slopeEvents(s,u,prev){
 s.lipLift=s.rampPitch=0;
 for(const f of features){
  if(f.d<prev-1||f.d>s.d+11)continue;
  const dx=s.x-f.x;
  if(f.kind==='jump'&&!s.air&&!s.fall&&abs(dx)<f.r+.7&&s.d>=f.d-f.len&&prev<f.d){
   s.lipLift=rampRise(f,s.d,s.x);
   s.rampPitch=s.lipLift*1.75/Math.max(.25,s.d-f.d+f.len);
   if(s.d>=f.d){
    if(s.lipLift>.05){
     if(!s.charging){s.spin=0;s.chargeType=0}
     startAir(s,s.charging,s.lipLift);s.jumps++
    }else s.lipLift=s.rampPitch=0
   }
  }else if(f.animal&&prev<f.d-7&&s.d>=f.d-7&&!s.air){
   const at=crossingX(f,s.t+7/Math.max(5,s.speed),s.heat);
   const path=s.x+7*Math.tan(s.yaw);
   if(abs(path-at)<2.15){
    s.yieldAt=f.d;s.yieldSide=sg(at-path)||f.side;
    if(abs(path-centerAt(f.d)+s.yieldSide*2.5)>halfAt(f.d)-1)s.yieldSide*=-1;
    s.speed*=.81;s.stumble=.24;note(s,'礼让穿行','稍收速度',.82)
   }else if(abs(path-at)<6){gain(s,8);note(s,'安全避让','能量 +8',.72)}
  }else if(f.kind==='pad'&&prev<f.d&&s.d>=f.d&&abs(dx)<f.r+.34&&s.loft<f.height&&!s.safe){
   const hard=abs(dx)<f.r-.28&&s.speed>10;
   if(s.air){crash(s,'跳跃过低','提前绕行缓冲垫',sg(dx||1));return}
   impact(s,hard,hard?'撞上缓冲垫':'轻擦缓冲垫',sg(dx||1))
  }
 }
}

// Two lines through the same timed gate. Choose bends where the direct chord
// between adjacent blue gates sits on the inside of the centreline curve.
const carveRadius=3.6;
function setPassingLines(){
 for(const [lo,hi] of [[.16,.46],[.56,.87]]){
  let best=null;
  for(let i=1;i<gates.length-1;i++){
   const g=gates[i],a=gates[i-1],b=gates[i+1],mid=centerAt(g.d);
   if(g.gold!=null||g.d<lo*TOTAL||g.d>hi*TOTAL)continue;
   const t=(g.d-a.d)/(b.d-a.d),bend=mix(centerAt(a.d),centerAt(b.d),t)-mid;
   const chord=mix(a.x,b.x,t)-mid;
   if(bend*chord<=0)continue;
   const inward=sg(bend),inside=mid+inward*clamp(abs(chord),3.2,5.4);
   const outside=mid-inward*Math.min(9.2,halfAt(g.d)-carveRadius-1.5);
   const via=x=>Math.hypot(x-a.x,g.d-a.d)+Math.hypot(b.x-x,b.d-g.d);
   const cost=via(outside)-via(inside);
   if(cost<.55)continue;
   const merit=Math.min(abs(bend),6)-abs(cost-3.2)*.8;
   if(!best||merit>best.merit)best={g,inside,outside,inward,merit}
  }
  if(best)Object.assign(best.g,{x:best.inside,carve:best.outside,inward:best.inward})
 }
}
function setTrack(id){
 mapID=id;course=MAPS[id];TOTAL=course.len;starts=course.start;SECTIONS=course.sections;
 if(matchType==='race'||matchType==='lan'){
  let count=course.raceGates||[34,18,31][id];
  gates=Array.from({length:count},(_,i)=>{
   let d=32+Math.round((TOTAL-90)*i/(count-1)+5.4*Math.sin(i*1.6));
   let side=i%2?1:-1,mid=centerAt(d),space=halfAt(d),r=course.radius||[4.9,5.8,4.2][id];
   let off=Math.min(space-r-1.5,course.shift||[7.4,6.8,7.3][id]+Math.sin(i*.92)*1.1);
   let g={d,x:mid+(i?side*off:0),r,racing:true};
   if(i%5===3)g.gold=mid-side*Math.min(space-4.6,off+1.6);
   return g
  });setPassingLines();
  // Alternate sides without leaving a straight corridor through the whole race.
  if(id===3)for(let i=2;i<gates.length;i++){
   const g=gates[i];
   if(g.gold!=null||g.carve!=null||abs(g.x)>g.r+.8)continue;
   const mid=centerAt(g.d),side=sg(g.x||mid||1);
   g.x=mid+clamp(side*(g.r+1)-mid,-halfAt(g.d)+g.r+1.6,halfAt(g.d)-g.r-1.6)
  }
  placeFeatures();return
 }
 gates=Array.from({length:course.ng},(_,i)=>{
  let d=34+Math.round((TOTAL-95)*i/(course.ng-1)+4.6*Math.sin(i*1.4));
  if(course.width)return {d,x:centerAt(d)+(i?(i%2?1:-1)*course.shift*.78:0),r:course.radius+.6};
  return {d,x:centerAt(d)+(i===0?0:(i%2===1?1:-1)*(mapID===1?4.4:mapID===2?5.65:i<4?5.1:7.1)),r:mapID===1?6.8:mapID===2?4.7:i<4?5.8:5.3}
 })
 placeFeatures()
}
setTrack(0);
const blank=()=>({x:0,y:0,edge:false,jump:false,spin:0,load:0,grab:false});
function fresh(){return {
 chaseHits:0,chaseWindow:0,chaseLock:0,chases:0,pursuing:false,
 heat:0,yieldAt:-100,yieldSide:0,contacts:0,contactLock:0,impact:0,impactName:'',impactSide:1,savedHits:0,jumps:0,rampLands:0,lipLift:0,rampPitch:0,takeoff:0,jumpLatch:false,rollOver:0,turnLoad:0,
 windId:null,windTime:0,windYaw:0,windReady:0,windLock:0,passId:null,passTime:0,windPasses:0,linkTime:0,pumpTime:0,tuckTap:0,surge:0,surgeCap:0,
 boostTotal:2.35,slings:0,links:0,pumps:0,snowTicks:0,snowMeters:0,carveGates:0,lineBoost:0,t:0,x:0,d:0,energy:0,boost:0,boosts:0,burst:0,boostFX:0,streak:0,bestStreak:0,bonus:0,goldCount:0,flowRate:0,energyRemainder:0,releaseTime:0,cleanAt:-100,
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
 let blue=abs(gx-g.x)<=g.r,outer=g.carve!=null&&abs(gx-g.carve)<=carveRadius;
 if(prev>g.d||(!blue&&!gold&&!outer)){
  s.turnGate=-1;
  if(g.racing){s.streak=s.chaseHits=0;note(s,'漏门 +1.5 s','下一道重新连门',.89)}
  return
 }
 s.pass++;s.points+=100;s.turnGate=1;

 s.streak++;s.bestStreak=Math.max(s.bestStreak,s.streak);
 let stunt=gold&&s.d-s.cleanAt<=28,precise=abs(gx-(gold?g.gold:outer?g.carve:g.x))<1.95;
 if(g.racing&&s.pursuing&&!s.chaseLock&&!s.chaseWindow&&!s.fall&&!s.impact){
  if(++s.chaseHits===2){s.chaseHits=0;s.chaseWindow=2.6}
 }
 const income=stunt?100:(precise?30:19)+Math.min(s.streak-1,3)*5;
 gain(s,income);
 if(outer){
  if(s.edge*g.inward>.27&&s.arcSide===g.inward&&abs(s.slip)<.14&&s.arcLen>=3.5&&!s.charging&&!s.air&&!s.foot&&!s.fall&&!s.delay){
   s.carveGates++;s.lineBoost=1.1;note(s,'外线出弯','刻滑提速',.95)
  }else note(s,'紫门通过','向弯内刻滑可提速',.8)
 }else if(stunt){s.goldCount++;s.burst=1.05;note(s,'金门飞跃','冲刺充满 · 立即提速',1.02)}
 else note(s,(precise?'精准穿门':'穿门')+(s.streak>1?' ×'+s.streak:''),'能量 +'+income+(s.energy>=100?'　可冲刺':''),.82)
}
function crash(s,why,advice,sign=1){
 if(s.safe>0||s.fall)return;
 resetSurges(s);s.passTime=0;s.flowRate=s.boost=s.burst=s.lineBoost=s.streak=s.releaseTime=s.lastArc=0;s.cleanAt=-100;
 s.impact=s.lipLift=s.rampPitch=s.takeoff=s.turnLoad=0;s.fall=1.38;s.fallDir=sign||1;s.fallSide=sg(s.slip||s.yaw||s.edge||1);s.fails++;
 s.why=why;s.rescue=advice;s.jolt=1;s.tipT=0;s.danger=0;s.warning='';s.hazard='';s.bank=0;s.delay=0;
 s.foot=0;s.plant=0;s.pivot=s.charging=s.air=0;s.grab=s.press=s.rebound=s.loft=s.rate=0;s.arcLen=0;s.arcSide=0;s.blocked=true;s.stance=Math.round(s.yawSpin/PI);s.spinStart=s.yawSpin;
 s.chain=s.combo=s.ttl=0;
}
function contact(s){return s.x-centerAt(s.d)}
function boostBlock(s,u){
 if(s.impact>0)return '先稳住';
 if(s.boost>0)return '冲刺中';
 if(s.fall>0)return '起身后';
 if(s.energy<100)return '蓄能';
 if(s.air>0||s.charging>0||u.jump)return '落地后';
 if(u.y>=.6)return '松刹车';
 if(s.foot||u.load)return '松压板';
 if(s.speed<=1.8||s.stop)return '先起滑';
 return '';
}
// Authoritative room physics and the predicted client both use rider positions.
// Test in the leader's frame so following a curved line still works. At 20 Hz
// project the last snapshot only over the room's short input jitter buffer.
function wakeTarget(s,pack){
 let best=null,nearest=Infinity;
 for(const rider of pack||[]){
  const a=rider.state||rider;
  if(a===s||rider.out||a.done||a.finished||a.fall||a.air||a.speed<6)continue;
  const lag=s.t-(rider.tick==null?s.t:rider.tick/120);
  if(abs(lag)>.32)continue;
  const yaw=a.yaw??a.y,dx=a.x-s.x+Math.sin(yaw)*a.speed*lag,
        dz=a.d-s.d+Math.cos(yaw)*a.speed*lag;
  if(dz<=0||dz>17||abs(s.yaw-yaw)>.48)continue;
  const gap=dz*Math.cos(yaw)+dx*Math.sin(yaw);
  if(gap<1.6||gap>16||gap>=nearest||abs(dx*Math.cos(yaw)-dz*Math.sin(yaw))>1.8+.035*gap)continue;
  nearest=gap;best={id:rider.id??rider.idBot}
 }
 return best
}
function clearWake(s){
 s.windId=null;s.windTime=s.windReady=0
}
function resetSurges(s,keepChase=false){
 if(!keepChase)s.chaseHits=s.chaseWindow=0;
 clearWake(s);s.linkTime=s.pumpTime=s.tuckTap=s.surge=s.surgeCap=0
}
const WIND_TIME=.8;
// Uses the same snapshot time as drafting. The boost must be earned on snow.
function trackChase(s,u,dt,pack,engaged){
 s.chaseLock=Math.max(0,s.chaseLock-dt);s.chaseWindow=Math.max(0,s.chaseWindow-dt);
 if(pack&&Math.round(s.t*120)%6===0){
  let gap=Infinity;
  for(const p of pack){
   const a=p.state||p;
   if(a===s||p.out||a.done||a.finished)continue;
   const lag=p.tick==null?0:s.t-p.tick*DT;
   if(abs(lag)>.32)continue;
   const diff=a.d+Math.cos(a.yaw??a.y??0)*a.speed*lag-s.d;
   if(diff>0)gap=Math.min(gap,diff)
  }
  s.pursuing=Number.isFinite(gap)&&gap>=16;
  if(!s.pursuing)s.chaseHits=0;
  if(!Number.isFinite(gap))s.chaseWindow=0
 }
 if(s.chaseWindow>0&&engaged&&s.tuckTap>0&&u.y<-.62&&abs(u.x)<.34&&!s.bank&&!s.impact&&!s.stop&&s.speed>5){
  s.chases++;s.chaseHits=s.chaseWindow=s.tuckTap=0;s.chaseLock=8;
  if(s.boost){s.boost+=.52;s.boostTotal+=.52}
  else{s.surge=1.48;s.surgeCap=23.5}
  clearWake(s);note(s,'连门追击','收身提速',.88)
 }
}
function raceMoves(s,u,dt,pack,engaged){
 trackChase(s,u,dt,pack,engaged);
 s.windLock=Math.max(0,s.windLock-dt);
 // A burst is an opportunity. Only award the pass after crossing the
 // drafted rider's longitudinal position, with a small margin for jitter.
 if(s.passTime>0){
  s.passTime=Math.max(0,s.passTime-dt);
  if(pack&&Math.round(s.t*120)%6===0){
   const rider=pack.find(p=>(p.id??p.idBot)===s.passId),a=rider?.state||rider;
   if(!rider||rider.out||a.finished||a.done)s.passTime=0;
   else{
    const lag=rider.tick==null?0:s.t-rider.tick/120;
    if(abs(lag)<=.32&&s.d>a.d+Math.cos(a.yaw??a.y)*a.speed*lag+.65){
     s.windPasses++;s.passTime=0;note(s,'借风超越','完成超车',.92)
    }
   }
  }
 }
 if(!engaged||s.stop||s.bank||s.speed<6||s.boost||s.danger>.35){
  clearWake(s);return
 }
 if(s.pumpTime>0&&s.tuckTap>0&&u.y<-.62&&abs(u.x)<.34){
  s.pumpTime=s.tuckTap=0;s.pumps++;s.surge=Math.max(s.surge,.9);clearWake(s);
  s.surgeCap=Math.min(23.5,s.speed+4.5);
  note(s,'落地加速','收身滑出',.82)
 }
 if(s.windLock>0||s.surge>0)return;
 if(s.windReady>0){
  s.windReady=Math.max(0,s.windReady-dt);
  if(abs(u.x)>.32&&(s.yaw-s.windYaw)*sg(u.x)>.13){
   s.slings++;s.surge=1.38;s.surgeCap=Math.min(24.1,s.speed+7.4);s.windLock=4;s.passTime=2.6;s.passId=s.windId;
   note(s,'借风提速','变线加速',.85);clearWake(s)
  }else if(!s.windReady)clearWake(s);
  return
 }
 if(Math.round(s.t*120)%6!==0)return;
 const target=wakeTarget(s,pack);
 if(!target){clearWake(s);return}
 if(target.id!==s.windId){clearWake(s);s.windId=target.id}
 s.windTime=Math.min(WIND_TIME,s.windTime+6*DT);
 if(s.windTime>=WIND_TIME){
  s.windReady=1.4;s.windYaw=s.yaw
 }
}
function step(s,u,dt=DT,pack=null){
 const racing=matchType==='race'||matchType==='lan';
 s.flowRate=0;
 if(s.finished)return;

 s.linkTime=Math.max(0,s.linkTime-dt);s.pumpTime=Math.max(0,s.pumpTime-dt);s.surge=Math.max(0,s.surge-dt);
 s.lineBoost=Math.max(0,s.lineBoost-dt);s.boost=Math.max(0,s.boost-dt);s.burst=Math.max(0,s.burst-dt);s.releaseTime-=dt;
 s.boostFX=approach(s.boostFX,s.boost?1:s.surge?.87:s.lineBoost?.72:s.burst?.51:0,7,dt);
 s.contactLock=Math.max(0,s.contactLock-dt);s.rollOver=Math.max(0,s.rollOver-dt);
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
 if(!u.jump)s.jumpLatch=false;
 let x=clamp(u.x,-1,1),y=u.y,brake=y>=.6&&!s.air,ax=abs(x),edge=u.edge&&!s.blocked&&!brake,jump=u.jump&&!s.blocked&&!brake&&!s.jumpLatch,load=s.blocked||brake||jump?0:u.load;
 // Buffer a deliberate tuck for the last 0.15 s before landing. Holding
 // straight through the whole jump cannot repeatedly trigger a pump.
 s.tuckTap=(y<-.62&&s.old.y>=-.62) ? .15 : Math.max(0,s.tuckTap-dt);
 s.ice=icy(s.x,s.d);
 if(s.impact>0){
  s.impact=Math.max(0,s.impact-dt);
  if(s.impact<HIT_WINDOW-.06&&(!edge&&ax<.3||brake)){
   s.impact=0;s.savedHits++;s.stumble=.42;note(s,'稳住了','重新压刃',.85)
  }else if(!s.impact){crash(s,s.impactName,'碰撞时松刃回中或刹车',s.impactSide);return}
 }
 {
  if(brake){resetSurges(s);s.passTime=0;s.boost=s.burst=s.releaseTime=s.lineBoost=0}
  if(s.releaseTime>0&&!edge&&abs(x)<.4&&!brake&&!s.air&&!load&&!jump){
   s.burst=Math.max(s.burst,.78);s.releaseTime=0;s.bonus++;
   if(!s.boost)s.linkTime=.65;
   note(s,'出弯回弹',s.energy===100&&s.linkTime?'接冲刺':'松刃提速',.72)
  }
  if(u.boost&&!s.old.boost&&!boostBlock(s,u)){
   const linked=s.linkTime>0;
   s.energy=s.energyRemainder=0;s.boost=s.boostTotal=linked?2.8:2.35;s.boosts++;s.boostLinked=linked;
   resetSurges(s,true);
   if(linked){s.links++;note(s,'回弹连冲','冲刺 +0.45 s',.9)}
   else note(s,'冲刺','直线提速 · 刹车可中断',.9)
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
  if(!s.impact&&!s.foot&&abs(load)>.32&&s.speed>1.8){
   s.foot=sg(load);s.pressT=s.pivot=0;s.pivotV=0;s.plant=s.foot*(s.stance%2?-1:1);s.flipHold=false;s.spinStart=s.stance*PI;
  }
  if(s.foot&&s.foot*load>.17){
   s.pressT+=dt;s.press=approach(s.press,s.plant*abs(load)/.72,10,dt);
   if(abs(load)>.9)flag('tip','减小压板幅度',.4,'压板过头','把板端压力收回到七成',s.plant);
   if(!u.balanceOnly&&s.pressT>.29&&ax>.32&&!s.flipHold){s.pivotV=sg(x)*PI;s.pivotT=0;s.flipHold=true}
   if(s.flipHold){
    s.pivotT=Math.min(1,s.pivotT+dt);
    const next=s.pivotV*(s.pivotT-.085*Math.sin(2*PI*s.pivotT));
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
  if(jump&&!s.foot&&!s.impact){
   if(!s.old.jump){s.chargeType=s.rebound>0?s.stash:0;s.charging=0}
   s.charging=Math.min(.60,s.charging+dt);s.spin=u.spin
  }else if(s.charging>0){
   if(s.charging>=.15&&!brake&&s.speed>1.7){
    startAir(s,s.charging,s.lipLift);if(s.takeoff>.05)s.jumps++;
   }else if(!brake)note(s,'起跳未蓄足','按住至少 0.15 秒再松手',.8);
   s.charging=0;
  }
 }
 if(!s.foot)s.press=approach(s.press,0,15,dt);
 if(s.air>0){
  let del=Math.min(s.air,dt);s.air=Math.max(0,s.air-dt);
  s.yawSpin+=(s.rate+x*90*rad)*del;
  let a=1-s.air/s.airtime;s.loft=s.takeoff*(1-a)+4*a*(1-a)*(1.226*s.airtime*s.airtime);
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
    add(s,s.airName+(n?' '+abs(n)*180+'°':'')+(grab?' · 抓板':''),Math.round((80+abs(n)*110+(grab?120:0)+(s.chargeType?50:0))*(imperfect?.7:1)),imperfect?'侧滑落地':'稳稳落地');s.tricks++;if(abs(n)>=1&&angle<=15&&!u.grab){s.cleanAt=s.d;if(racing&&!s.boost)s.pumpTime=.55}if(!imperfect){
     s.cleanAir=(s.cleanAir||0)+1;
     if(s.takeoff>.05){s.rampLands++;gain(s,15);if(racing&&!s.boost)s.pumpTime=.55;note(s,'跳台落稳','能量 +15',.72)}
    }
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
 const roll=hard&&s.edge*go<-.034;
 if(roll)s.rollOver=.26;
 s.turnLoad=approach(s.turnLoad,hard?clamp(abs(s.edge)*s.speed/14):0,roll?13:6.8,dt);
 const speedRatio=clamp(s.speed/7.2);
 if(hard&&ax>.45&&s.speed>3.33&&s.slip*x<0&&abs(s.slip)>18*rad)s.bank=sg(x);
 if(!hard||x*s.bank<.45)s.bank=0;
 if(s.bank)flag('catch','松刃 · 方向回中',.24,'换刃卡雪','先松开旧刃，收住横滑再反向压刃',s.bank);
 if(!s.bank)s.slip=approach(s.slip,!engaged?0:brake?(sg(s.slip||s.yaw||1)*1.23):hard?go*.026:go*.61,brake?7.3:9,dt);
 s.edge=approach(s.edge,desired*speedRatio,roll?11.2:hard?8.65-.85*s.turnLoad:10.2,dt);
 let gripSpeed=s.speed;
 {
  if(hard&&s.speed>16.8)s.speed=approach(s.speed,16.8,3.25*abs(s.edge),dt);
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
 if(carving&&abs(s.edge)>.4){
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
 if(racing&&!brake)raceMoves(s,u,dt,pack,engaged);
 if(engaged){
  let turn=(hard?s.edge:go*.72)*speedRatio;
  let damp=brake?2.25:abs(turn)<.1?1.39:hard?.87:1.6;
  if(ax>.05||brake||s.foot||s.charging)s.wallLock=0;
  let assist=s.wallLock>0?Math.atan((centerAt(s.d+12)-centerAt(s.d))/12)-sg(contact(s))*.43:0;
  s.wallLock=Math.max(0,s.wallLock-dt);
  s.yaw=clamp(s.yaw+dt*(turn*feel*(hard&&(matchType==='free'||matchType==='career')?(boardID===1?1.105:boardID===2?.91:1):1)*(hard?(s.ice?.89:1.11+.11*s.turnLoad):1.49)-(s.yaw-assist)*damp),-1.06,1.06);
  s.speed=clamp(s.speed+dt*((2.67+(-slopeAt(s.d)-.125)*9.81)*Math.cos(s.yaw)-(.01305-.0056*s.tuck)*s.speed*s.speed-(brake?10.4:abs(s.slip)*4.85)-abs(s.edge)*.36),0,26);
  if((s.boost||s.burst||s.lineBoost||s.surge)&&!brake){
   const target=s.boost?24.3:Math.max(s.surge?s.surgeCap:0,s.lineBoost?22.8:0,s.burst?20.9:0);
   const max=mix(target,Math.min(16.6,target),clamp(abs(s.edge)*1.18));
   let drag=Math.max(.28,1-abs(s.edge)*.7-abs(s.slip)*.6);
   if(s.speed<max)s.speed=approach(s.speed,max,(s.boost?1.77:s.surge?1.9:1.49)*drag,dt)
  }
  if(brake&&s.speed<.2){s.stop=true;s.speed=0}
  if(s.stop&&!(y<-.3||ax>.12))s.speed=0;else s.stop=false;
  s.tactic=s.boost&&ax<.34?'收身冲刺':brake?'搓雪刹停':s.stop?'停稳':s.tuck>.4?'收身加速':carving?(abs(s.edge)>.73?'深弧刻滑':'走刃'):hard?'立刃':s.flowRate?'蓄能滑行':abs(go)>.14?'搓雪转弯':'顺坡直滑';
 }else{
  if(!s.air)s.yaw=approach(s.yaw,0,.8,dt);
  s.edge=approach(s.edge,0,10,dt);if(s.charging)s.tactic='蓄力起跳';
 }
 const prev=s.d,oldX=s.x;
 const cosYaw=Math.cos(s.yaw),run=s.speed*dt/Math.hypot(1,cosYaw*slopeAt(prev));
 s.x+=Math.sin(s.yaw)*run;s.d+=cosYaw*run;s.peak=Math.max(s.peak,s.speed);
 // Do not count recovery movement or correction after hitting a rail.
 if(s.speed>.2&&!s.stop){
  s.snowTicks++;
  s.snowMeters+=s.speed*dt*Math.min(1,(TOTAL-prev)/(s.d-prev||1));
 }
 if(features.length)slopeEvents(s,u,prev);
 if(racing&&pack&&Math.round(s.t*120)%6===0)raceContact(s,pack);
 if(s.fall)return;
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
