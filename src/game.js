const sportKeys=('sport checkpoint schoolDone firstSlide firstRight lead board looks worn legs helm lensID hair pad ribbon cover pack xp remainder runs stars snowTicks legacyTracks total skill times records splits priorTimes priorRecords priorSplits raceDone latestRace rankedLog rankedWins rankedRaces summit meterRound bestAdventure snowWeek stamps discoveries expedition hutStay').split(' ');
const rideSnapshot=data=>Object.fromEntries(sportKeys.filter(k=>Object.prototype.hasOwnProperty.call(data,k)).map(k=>[k,data[k]]));
const STORE='whitearc-save-1';
let save={splits:{},checkpoint:0,schoolVersion:0,schoolDone:false,pad:0,ribbon:0,cover:0,pack:0,avatar:null,looks:{},helm:0,lensID:0,hair:0,joined:false,lead:'right',legs:0,nick:'初雪滑手',items:[],xp:0,runs:0,stars:MAPS.map(()=>0),snowTicks:0,legacyTracks:false,surfaceVersion:1,records:{},worn:0,board:0,times:{},total:0,skill:[0,0,0,0,0],audio:true,feel:1,detail:'auto',swap:false,buttons:1,manualEdge:false};
let stored=true;
try{const j=JSON.parse(localStorage.getItem(STORE)||'null');if(j&&Array.isArray(j.stars)&&j.stars.length>=3){
 Object.assign(save,j);
 // The first three IDs always refer to the same resorts in old saves.
 save.legacyTracks=!!(j.legacyTracks||(j.joined&&j.stars.length===3));
 save.stars=MAPS.map((_,i)=>(j.stars[i]||0)&7);
 if(j.surfaceVersion===1){
  // Keep prior PBs available but do not compare times after regrading the two legacy ridges.
  for(const [key,archive] of [['times','priorTimes'],['records','priorRecords'],['splits','priorSplits']]){
   for(const id of Object.keys(save[key]||{}))if(MAPS[parseInt(id,10)]?.ridge){
    (save[archive]??={})[id]=save[key][id];delete save[key][id]
   }
  }
 }
 if(!j.surfaceVersion&&j.joined){
  save.priorTimes={...save.times};save.priorRecords={...save.records};save.times={};save.records={}
 }
}}catch(e){stored=false}
save.surfaceVersion=2;
if(typeof save.audio!=='boolean')save.audio=true;
for(const [channel,level] of [['music',4],['snowVolume',8]]){
 if(!Number.isInteger(save[channel])||save[channel]<0||save[channel]>10)save[channel]=level
}
const firstMoves=['起滑','转弯','换刃','刹停','跳台'];
const lessons=[...firstMoves,'平花','起跳','冲刺'];
// In the old course 4..6 meant butter, pop and boost. Preserve those saves.
if(!Number.isInteger(save.checkpoint)||save.checkpoint<0||save.checkpoint>=lessons.length-(save.schoolVersion===2?0:1))save.checkpoint=0;
if(save.schoolVersion!==2&&save.checkpoint>=4)save.checkpoint++;
save.schoolVersion=2;
if(save.checkpoint)save.firstSlide=save.checkpoint<firstMoves.length;
if(!['man','woman'].includes(save.avatar))save.joined=false;
save.sport=save.sport==='ski'?'ski':'snowboard';
// Keep the active discipline in the original flat save, so old saves and
// every scoring path use the same fields. Only the inactive career is nested.
// Identity, preferences, wallet and ownership stay on the account.
const sportName=code=>code==='ski'?'双板':'单板';
function inactiveRide(){
 const p=save.reserve;
 return p&&p.sport===(save.sport==='ski'?'snowboard':'ski')&&Array.isArray(p.stars)&&p.stars.length>=3?rideSnapshot(p):null
}
function lessonNames(){
 const ski=save.sport==='ski';
 firstMoves.splice(0,5,...(ski?['蹬杖','平行弯','换外板','制动','跳台']:['起滑','转弯','换刃','刹停','跳台']));
 lessons.splice(0,8,...firstMoves,ski?'压转':'平花','起跳','冲刺')
}
lessonNames();
function changeDiscipline(next){
 if(!save.joined||!['snowboard','ski'].includes(next)||next===save.sport)return false;
 const prior=rideSnapshot(save),reserve=inactiveRide(),ticks=unflushedTicks;
 const fresh={sport:next,xp:0,total:0,snowTicks:0,runs:0,checkpoint:0,schoolDone:false,firstSlide:true,
  lead:'left',board:0,stars:MAPS.map(()=>0),times:{},records:{},splits:{},skill:[0,0,0,0,0],legacyTracks:false,
  rankedLog:[],rankedWins:0,rankedRaces:0,summit:0,looks:{}};
 // A new career can start in the rider's current outerwear.
 for(const k of ['worn','legs','helm','lensID','hair','pad','ribbon','cover','pack'])fresh[k]=save[k];
 const incoming={...fresh,...reserve};
 incoming.stars=MAPS.map((_,i)=>(incoming.stars[i]||0)&7);
 if(!Array.isArray(incoming.skill))incoming.skill=fresh.skill;
 if(!Number.isInteger(incoming.checkpoint)||incoming.checkpoint<0||incoming.checkpoint>=lessons.length)incoming.checkpoint=0;
 if(!Number.isSafeInteger(incoming.xp)||incoming.xp<0)incoming.xp=0;
 normalizeGear(incoming);
 function install(current,other){
  for(const k of sportKeys)delete save[k];
  Object.assign(save,current);if(other)save.reserve=other;else delete save.reserve
 }
 install(incoming,prior);
 commit();
 if(!stored){install(prior,reserve);unflushedTicks=ticks;return false}
 runStartXP=save.xp;lessonNames();selectRack(save.sport);
 return true
}
if(save.joined&&(typeof save.nick!=='string'||!save.nick.trim()))save.nick='初雪滑手';
function createIdentity(identity){
 if(save.joined||!identity||!['snowboard','ski'].includes(identity.sport)||!['man','woman'].includes(identity.avatar))return false;
 const nick=typeof identity.nick==='string'?identity.nick.trim():'';
 if(!nick||nick.length>12)return false;
 Object.assign(save,{joined:true,nick,avatar:identity.avatar,sport:identity.sport});
 lessonNames();selectRack(save.sport);
 save.firstSlide=!save.checkpoint&&!save.schoolDone;
 return true
}
if(!Number.isSafeInteger(save.coins)||save.coins<0)save.coins=Math.max(0,Math.floor(save.xp));
const starCount=n=>Number(!!(n&1))+Number(!!(n&2))+Number(!!(n&4)),allStars=()=>save.stars.reduce((n,s)=>n+starCount(s),0);
const levels=[[0,'未定级'],[1,'逐风'],[5,'破雪'],[15,'凌峰'],[40,'极光'],[100,'雪冠']];
for(const k of ['rankedWins','rankedRaces','xp','snowTicks'])if(!Number.isSafeInteger(save[k])||save[k]<0)save[k]=0;
if(!Array.isArray(save.rankedLog))save.rankedLog=[];
// Preserve previously earned wins on the first upgrade. Only rated results
// move the score from here on. A defeat at zero still costs one point.
if(!Number.isSafeInteger(save.summit))save.summit=save.rankedWins;
const grade=()=>levels.filter(([n])=>Math.max(0,save.summit)>=n).pop()[1];
const teamName=id=>id===0?'冰川队':'焰峰队';
function summitChange(r){
 const me=r.players.find(p=>p.id===r.me);
 if(me&&r.team)return Math.sign(r.totals[me.team]-r.totals[1-me.team]);
 if(!me||me.out||!me.done)return -1;
 return me.rank!==1?-1:r.players.filter(p=>p.rank===1).length===1?1:0
}
function recordDuel(r,quit=false){
 if(!r?.ranked||r.players.length!==(r.team?6:2))return;
 const rider=r.players.find(p=>p.id===r.me),ticket=r.id+'-'+r.me+'-'+r.round;
 if(!rider||save.rankedLog.includes(ticket))return;
 if(quit){
  if(r.phase!=='race'||r.now<r.start||rider.done)return
 }else{
  if(r.phase!=='complete'||!r.players.some(p=>p.done&&!p.out)||
     !r.players.every(p=>p.out||p.done&&Number.isFinite(p.score)))return;
  if(r.team&&(![0,1].includes(rider.team)||r.totals?.length!==2||!r.totals.every(Number.isFinite)))return
 }
 const delta=quit?-1:summitChange(r);
 save.rankedLog=[ticket,...save.rankedLog.slice(0,63)];save.rankedRaces++;
 save.summit+=delta;
 if(delta>0)save.rankedWins++;
 commit()
}
const xpAt=l=>(l-1)*(300+30*(l-2));
const level=(xp=save.xp)=>{let l=1;while(l<50&&xp>=xpAt(l+1))l++;return l};
if(!save.mileageXP){
 // Preserve old equipment and access; convert the progress within the old level once.
 const l=Math.min(50,1+Math.floor(save.xp/300));
 save.xp=xpAt(l)+Math.floor((xpAt(l+1)-xpAt(l))*(save.xp%300)/300);
 save.mileageXP=true
}
let runStartXP=save.xp;
const xpText=()=>level()===50?'MAX':(save.xp-xpAt(level()))+' / '+(xpAt(level()+1)-xpAt(level()))+' XP';
const xpPercent=()=>level()===50?100:(save.xp-xpAt(level()))*100/(xpAt(level()+1)-xpAt(level()));
const canRide=i=>!!MAPS[i]&&(level()>=MAPS[i].unlock||i<3&&save.legacyTracks);
const openStations=()=>stations.filter(canRide);
const firstStory=()=>openStations().find(i=>save.stars[i]!==7)??1;
const nextStation=(i,dir=1)=>{const ids=openStations();return ids[(ids.indexOf(i)+dir+ids.length)%ids.length]};
// A mode owns its selection screen. The hub is always one level behind it.
// A transfer connects a finish to the next open sector, at or below the current grade.
function transferFrom(id,express=false){
 const source=sectorOf(id),difficulty=districts[source].indexOf(id)>>1;
 for(let offset=1;offset<(express?valleys.length:districts.length);offset++){
  const step=express?offset*4:offset;
  const routes=districts[(source+step)%districts.length];
  const open=routes.filter((n,i)=>canRide(n)&&(i>>1)<=difficulty);
  if(open.length)return open.sort((a,b)=>Number(!!save.times[a+'-free-0'])-Number(!!save.times[b+'-free-0'])||routes.indexOf(b)-routes.indexOf(a))[0]
 }
 return express?transferFrom(id):id
}
function runDestination(s=state){
 if(matchType==='adventure'&&!s?.fromSolo)return 'home';
 return matchType==='free'&&s?.practiceIndex!=null?'clinic':matchType
}
const returnLabels={home:'返回主大厅',free:'返回雪道图',career:'返回生涯',race:'返回单人模式',adventure:'返回单人模式',clinic:'返回教学',school:'返回主大厅'};
function nextChapter(){
 const next=nextStation(mapID);
 return stations.indexOf(next)>stations.indexOf(mapID)?next:null
}
const snowTime=()=>{
 const s=Math.floor(save.snowTicks/120);
 return [Math.floor(s/3600),Math.floor(s/60)%60,s%60].map(v=>String(v).padStart(2,'0')).join(':')
};
const odometer=()=>save.total<1000?Math.floor(save.total)+' m':(save.total/1000).toFixed(2)+' km';
let unflushedTicks=0;
function logSnow(ticks,meters){
 if(!Number.isSafeInteger(ticks)||ticks<=0||!Number.isFinite(meters)||meters<0||meters>ticks*26/120+.01)return;
 save.snowTicks+=ticks;save.total+=meters;
 const credit=(save.remainder||0)+ticks*2.1/120+meters*.21;
 save.xp+=Math.floor(credit);save.remainder=credit%1;
 unflushedTicks+=ticks;if(unflushedTicks>=1200)commit()
}
// The server can resend or rewind a snapshot. Count only acknowledged motion once.
function recordRoomSnow(r){
 const s=r.self,id=r.id+'-'+r.me+'-'+r.round,old=save.meterRound;
 const prev=old?.id===id?old:{ticks:0,meters:0};
 if(!(s?.snowTicks>prev.ticks)||!Number.isFinite(s.snowMeters)||s.snowTicks>36000)return;
 save.meterRound={id,ticks:s.snowTicks,meters:s.snowMeters};
 logSnow(s.snowTicks-prev.ticks,s.snowMeters-prev.meters)
}
// Monday 00:00 in the resort's UTC+8 timezone. Snapshot the week at launch.
const snowWeek=(now=Date.now())=>Math.floor((now+8*3600000-4*86400000)/604800000);
const weekSeed=w=>Math.imul(w^0x7650a31,2654435761)>>>0;
const byAdventure=(a,b)=>b.d-a.d||b.bends-a.bends||b.air-a.air;
function weeklyResults(w){
 const board=save.snowWeek;
 return board?.week===w?board:{week:w,guests:[]}
}
function weeklyEntry(w,entry,own=false){
 const board=weeklyResults(w);
 if(board.week<(save.snowWeek?.week||0))return;
 if(own){
  if(!board.best||byAdventure(entry,board.best)<0)board.best=entry
 }else{
  const entries=board.guests.concat(entry).sort(byAdventure);
  board.guests=entries.filter((a,i)=>entries.findIndex(b=>b.name===a.name)===i).slice(0,20)
 }
 save.snowWeek=board
}
function readChallenge(hash,w){
 if(!hash.startsWith('#snow=')||hash.length>480)return;
 try{
  const [week,name,d,bends,air]=JSON.parse(decodeURIComponent(hash.slice(6)));
  if(w===week&&typeof name==='string'&&name.trim()&&name.length<=12&&
     [d,bends,air].every(n=>Number.isSafeInteger(n)&&n>=0)&&
     bends<=3*(1+Math.floor(d/sector))+Number(d>=sector+260)&&air<=d+1)
   return {name,d,bends,air}
 }catch{}
}
const prizeCodes=['board-4','ribbon-5','cover-3','board-7'];
// Shared local field book. Convert existing valley stamps once without
// changing any saved race times, weekly rankings or purchased equipment.
const logOrder=[23,1,0,2,3,4,5,6, 7,8,9,10,11,12,13,14, 15,16,17,18,19,20,21,22];
const trailPrizes=[[4,'board-6'],[10,'helm-8'],[18,'board-12'],[24,'board-14']];
function fieldMask(){
 const stamps=save.stamps||0;
 return ((save.discoveries||0)|((stamps&7)<<8)|((stamps&8)>>3))&0xffffff
}
// Adventure outfits are permanent and cosmetic. Only completed rides grant them.
const expeditionGoal=10000;
const expeditionKit=[
 ['飞越峡谷','飞行员雪镜',['lensID-30'],0],
 ['甩开狼群','狼耳头盔套',['cover-6'],4],
 ['雪鹰带飞','羽翼飘带',['ribbon-6'],5],
 ['逃离雪崩','幸存者雪服',['worn-30'],3],
 ['连续空翻','特技雪板',['board-30'],23],
 ['单局里程','远征背包',['pack-6'],1],
 ['集齐图鉴','探险家套装',['worn-31','legs-31','board-31','helm-31','lensID-31'],7]
];
function rewardCode(c){return save.sport==='ski'?c.replace(/^board-/,'ski-'):c}
// Settlement is monotonic. On a second settlement after a rescue only
// the new part of this same ride can extend the book or award equipment.
function recordMountain(s,p,earned){
 trailStories?.settle(s,p);
 p.passSeen=(p.passSeen|s.passSeen)&passageMask;
 p.passMarks=(p.passMarks|s.passMarks)&passageMask;
 p.bestSeries=Math.max(p.bestSeries||0,s.passBest||0);
 p.bestDelivery=Math.max(p.bestDelivery||0,s.friendBest||0);
 p.locals=mountainFolk.map((_,i)=>Math.max(0,p.locals?.[i]|0,s.locals?.[i]|0));
 const episodes=contactCount(p.locals);
 for(const [ok,code] of [[episodes>=3,'pack-7'],[episodes>=18,'pack-8'],[p.passMarks===passageMask,'pack-9']]){
  if(!ok||save.owned.includes(code))continue;
  save.owned.push(code);earned.push(code)
 }
}
function valleyBook(p){
 const list=p.locals||[],total=contactCount(list);
 const cards=mountainFolk.map(([name,,tasks],i)=>{
  const n=list[i]||0,detail=n>=3?'知己  ×'+n:tasks[n][0];
  return {id:passageIcons[i],name:name+' '+Math.min(n,3)+'/3',detail,own:n>=3}
 });
 cards.push({id:2,name:'雪山邮袋',detail:'完成 3 篇',kit:'pack-7',own:total>=3},
  {id:7,name:'群峰之约',detail:'完成 18 篇',kit:'pack-8',own:total>=18});
 return {title:'雪山故人',total,goal:18,cards,prize:total>=18?'故人仍会托你捎信　·　连续履约有额外雪币':'点「停下聊聊」或滑过金信封接委托　·　直行可略过'}
}
function passBook(p){
 const found=p.passMarks||0,total=passageCount(found);
 const cards=passageNames.map((name,i)=>{
  const own=!!(found&(1<<i));
  return {id:passageIcons[i],name,own,detail:own?'已盖章':passageSkills[i]}
 });
 return {title:'远征印记',goal:8,total,cards,prize:total===8?'星航背包已入箱　·　最长连胜 '+(p.bestSeries||0):'全中无伤得印记　·　跨局集齐 8 枚解锁星航背包'}
}
function canBankRide(s){
 return matchType==='adventure'&&!s.finished&&s.d>=300&&s.hearts>0&&!settled
}
function bankAdventure(s){
 if(!canBankRide(s))return false;
 s.retired=true;s.why='';s.advice='';s.fall=0;s.finished=true;
 bank(s);settle(s);return true
}
function valleyRecap(s){
 const memory=trailStories?.memory(s);
 if(memory)return memory;
 return (s.deliveries?'委托 '+s.deliveries+' 件　·　+'+s.deliveryCoins+' 雪币':'')+
  (s.passWins?(s.deliveries?'　/　':'')+'远征印记 '+passageCount(s.passMarks)+' 枚':'')
}

function stampPass(s,earned){
 const p=save.expedition??={};
 recordMountain(s,p,earned);
 p.tales=(p.tales|s.tales)&4095;
 p.visited=(p.visited|s.visited)&4095;p.animals=(p.animals|s.animals)&31;
 // The first result is saved even if the player leaves the rescue screen.
 const paid=s.rescueLedger;
 p.sunsets=Math.max(p.sunsets||0,s.sunsets||0);
 if(!paid)p.runs=(p.runs||0)+1;
 p.bends=(p.bends||0)+(s.manualBends||0)-(paid?.manualBends||0);
 p.rescues=(p.rescues||0)+Number(!!s.foxSaved&&!paid?.foxSaved);
 p.tour=(p.tour||0)+Math.max(0,Math.floor(s.d)-(paid?.score||0));
 p.slides=(p.slides||0)+(s.slideEscapes||0)-(paid?.slideEscapes||0);
 p.wolves=(p.wolves||0)+(s.wolfEscapes||0)-(paid?.wolfEscapes||0);
 p.caves=(p.caves||0)+(s.caves||0)-(paid?.caves||0);
 p.flight=Math.max(p.flight||0,Math.floor(s.longestFlight||0));
 p.chain=Math.max(p.chain||0,s.bestChain||0);
 p.distance=Math.max(p.distance||0,save.bestAdventure||0,Math.floor(s.d));
 const mask=fieldMask(),gates=[mask&1,mask&16,mask&32,p.slides>=10,p.chain>=3,p.distance>=expeditionGoal,mask===0xffffff];
 for(const [i,[,,codes]] of expeditionKit.entries()){
  if(!gates[i])continue;
  for(const reward of codes){const code=rewardCode(reward);if(save.owned.includes(code))continue;
   save.owned.push(code);earned.push(code)
  }
 }
}
const bookPages=10;
function trailAlbum(index){
 const p=save.expedition||{};
 if(index===6){
  const count=n=>((n||0)>>>0).toString(2).split('1').length-1;
  const items=[
   [22,'相遇动物',count(p.animals),'/ 5'],[11,'走过的秘境',count(p.visited),'/ 12'],
   [2,'救出雪狐',p.rescues,'次'],[15,'单局日落',p.sunsets,'次'],
   [23,'连续空翻',p.chain,'次'],[1,'手动换刃',p.bends,'次'],
   [0,'最远抵达',p.distance||save.bestAdventure,'m'],[7,'累计冒险',p.tour,'m']
  ];
  const cards=items.map(([id,name,value,unit])=>({id,name,own:!!value,detail:unit==='m'?distanceText(value||0):(value||0)+' '+unit}));
  return {title:'远征足迹',total:p.runs||0,goal:0,cards,prize:trailStories?.journal(p)||'每次完滑，留下一段雪迹'}
 }
 if(index===5){
  const progress=['飞越峡谷','甩开狼群','雪鹰带飞',(p.slides||0)+'/10 雪崩',(p.chain||0)+'/3 空翻',
   (Math.floor((p.distance||save.bestAdventure||0)/100)/10).toFixed(1)+'/10 km','集齐图鉴'];
  const cards=expeditionKit.map(([,name,codes,id],i)=>({id,name,kit:codes[0],own:codes.every(code=>save.owned?.includes(rewardCode(code))),detail:progress[i]}));
  const total=cards.filter(q=>q.own).length;
  cards.push({name:'远征纪念',detail:total+' / 7',own:total===7,id:6});
  return {title:'远征装备',total,goal:7,cards,prize:total===7?'全部入箱':'达成后自动放入装备箱'}
 }
 const cards=trailActs.map((name,j)=>({name,id:[2,22,0,23,5,2,1,8,9,12,15,7][j],own:!!(p.tales&1<<j)}));
 const total=cards.filter(q=>q.own).length;
 for(const [id,name,n,unit] of [[3,'逃离雪崩',p.slides,'次'],[4,'甩开狼群',p.wolves,'次'],[12,'穿越密洞',p.caves,'次'],[5,'最长飞行',p.flight,'m']]){
  cards.push({id,name,own:!!n,detail:(n||0)+' '+unit})
 }
 return {title:'雪场奇遇',total,goal:12,cards:cards.slice((index-3)*8,(index-2)*8),prize:'下一次转弯，还会遇见谁？'}
}
function fieldBook(index=0){
 if(index===9){
  const badges=save.expedition?.fieldBadges||0;
  const cards=fieldTasks.map(([name],i)=>({id:[5,11,15,23,1,7,12,0][i],name,own:!!(badges&1<<i)}));
  const total=cards.filter(c=>c.own).length;
  return {title:'山野印记',total,goal:8,cards,prize:total===8?'八枚印记全部点亮':'靠左穿过金色菱旗，完成沿途挑战'}
 }
 if(index===7)return passBook(save.expedition||{});
 if(index===8)return valleyBook(save.expedition||{});
 if(index>=3)return trailAlbum(index);
 const bits=fieldMask(),entries=logOrder.map(id=>({id,name:logLabels[id],own:!!(bits&surveyBit(id))}));
 const total=entries.filter(a=>a.own).length,next=trailPrizes.find(([n])=>total<n);
 const grant=next?getPiece(...next[1].split('-')):null;
 return {title:'冒险图鉴',goal:logLabels.length,total,cards:entries.slice(index*8,index*8+8),prize:next?'再发现 '+(next[0]-total)+' 处　·　'+grant.name+grant.type:'全图鉴收集完成'}
}
function saveDiscoveries(s){
 save.owned??=[];
 const old=fieldMask(),bits=old|s.seen;
 save.discoveries=bits;
 const additions=logOrder.filter(i=>((bits^old)&surveyBit(i)));
 const number=logOrder.filter(i=>bits&surveyBit(i)).length;
 const earned=[];
 for(const [n,code] of trailPrizes.map(([n,c])=>[n,rewardCode(c)])){
  if(number>=n&&!save.owned.includes(code)){save.owned.push(code);earned.push(code)}
 }
 return {additions,earned}
}
// The same three readouts on the end screen in either client. Omit
// encounters the rider never reached, but always show the route and time.
function adventureReport(s,result){
 const ride=[['到达',journeyZone(s.d)],['滑行时间',strtime(s.t)],['最高时速',(s.peak*3.6).toFixed(1)+' km/h'],
  ['摔倒次数',s.fails],['等级进度',xpText()]];
 const skill=[['弧门 / 落稳',s.bends+' / '+(s.cleanAir||0)],['干净换刃',s.turns]];
 if(s.bestArc>.05)skill.push(['最长刻滑',s.bestArc.toFixed(1)+' m']);
 if(s.jumps)skill.push(['跳台落稳',s.rampLands+' / '+s.jumps]);
 const finds=[['收集雪星',s.sparks],['成功脱险',s.escapes]];
 const memory=trailStories?.memory(s);
 if(memory)finds.unshift([memory,'✓']);
 if(s.bellWins)finds.unshift(['风铃 / 回响',s.bellWins+' / '+s.relayWins]);
 if(Number.isFinite(s.rescueLedger?.at))ride.push(['雪山救援',distanceText(s.rescueLedger.at)]);
 const add=(rows,pairs)=>{for(const pair of pairs)if(pair[1]>0)rows.push(pair)};
 add(ride,[['完成委托',s.deliveries],['委托雪币',s.deliveryCoins],['补血次数',s.healed],['冲刺次数',s.boosts],['出弯回弹',s.bonus]]);
 add(skill,[['远征印记',passageCount(s.passMarks)],['最佳连胜',s.passBest],['手动压刃',s.manualBends],['花式完成',s.tricks],['飞行穿环',s.rings]]);
 add(finds,[['雪狐领跑',s.foxWins],['飞越断崖',s.clears],['黄金捷径',s.goldPass],['山谷奇遇',s.eventWins+s.sightWins],['穿过林场',s.forestRuns]]);
 return [
  ['滑行距离',distanceText(result.score),ride],
  ['技巧得分',(s.points+s.chain).toLocaleString('en-US'),skill],
  ['新增图鉴',result.additions.length+' 项',finds]
 ]
}
function resultChase(result){
 const gap=result.score-result.old;
 if(!result.old)return '首次留下雪迹';
 if(gap===0)return '追平纪录　再滑 1 m 刷新';
 if(gap<0&&gap>=-100)return '差 '+distanceText(-gap)+' 追平　'+distanceText(1-gap)+' 刷新';
 return gap>0?'新纪录　+'+distanceText(gap):'再滑 '+distanceText(1-gap)+' 破纪录'
}
function canRescue(s){
 return matchType==='adventure'&&s.week==null&&s.finished&&s.hearts===0&&s.d>=300&&!s.rescueLedger
}
// Choose one reachable objective after settlement. The score can still be the
// high-water mark from a previous jump, so measure travel from the actual rider.
function rescueGoal(s,result){
 const ramp=rescueRamp(s),here=Math.floor(s.d),protect='起滑保护 '+rescueSeconds+' 秒';
 const gap=result.old+1-here;
 const cleared=s.why==='被雪崩卷入'?'本轮雪崩已停':s.why==='被狼群追上'?'狼群已撤离':
  s.why==='闯入落石区'?'落石已清除':'';
 function goal(kind,prefix,accent,suffix,detail,progress){
  return {kind,prefix,accent,suffix,detail,progress}
 }
 function ahead(kind,target,title,context){
  return goal(kind,'再滑 ',distanceText(target-here),title,(cleared||context)+'  ·  '+protect,here/target)
 }
 if(ramp)return goal('jump','回到','跳台前',' 再跳一次',
  distanceText(rescueApproach(ramp))+' 重新出发  ·  '+protect);
 if(result.old&&result.score<=result.old&&gap>0&&gap<=400)
  return ahead('record',result.old+1,' 刷新纪录','目标 '+distanceText(result.old+1));
 const q=s.errand;
 if(q?.target>here&&q.target<=here+300)return ahead('vista',q.target,' 抵达'+q.dest,q.name);
 if(here>=expeditionGoal-500&&result.score<expeditionGoal&&!save.owned.includes('pack-6'))
  return ahead('kit',expeditionGoal,' 解锁远征背包','单局 '+distanceText(expeditionGoal));
 // Fork signs precede the actual decision. Read the same generated course
 // that drives collision, and never forecast past an unresolved fork.
 const fork=features.find(f=>f.kind==='fork'&&f.d+forkChoice-forestKit.p>s.d);
 const split=fork?fork.d+forkChoice-forestKit.p:Infinity;
 const stage=journeyStage(s.d);
 for(let i=stage;i<=stage+2;i++){
  const a=stretch(i);
  if(a.pass&&!((save.expedition?.passMarks||0)&(1<<a.pass.id))){
   const target=legStart(i)+a.pass.marks[0].p;
   if(target>here&&target<split&&target<=here+500)return ahead('vista',target,' 挑战'+passageNames[a.pass.id],'全中无伤得印记')
  }
  if(!a.rest&&(a.place<0||(save.expedition?.visited||0)&(1<<a.place)))continue;
  const bridge=legStart(i)+viaductOffset(i);
  const target=a.rest?bridge-trainLead:legStart(i)+vistaMark;
  if(target<=s.d||target>=split||target>s.d+500||a.rest&&s.trainPass?.bridge===bridge)continue;
  if(a.rest){
   const sound=save.audio&&(save.snowVolume??save.snow);
   return ahead('train',target,sound?' 听山谷汽笛':' 看列车进谷','前方是铁路桥')
  }
  return ahead('vista',target,' 抵达'+wildPlaces[a.place],'未到访的雪境')
 }
 if(split-s.d<=200){
  const [left,right]=trailOptions(s.d).map(id=>itinerariesByName[id].name);
  return goal('fork','前方 ',distanceText(split-here),' 选路线',
   split>=4320?'左侧藏着紫晶秘径  ·  '+protect:'左  '+left+'    /    右  '+right,here/split)
 }
 if(cleared||s.why==='冰面失抓')return goal('safe','',cleared||'轻推方向过冰面','',
  distanceText(here)+' 重新出发  ·  '+protect);
 const mask=fieldMask(),count=logOrder.filter(i=>mask&surveyBit(i)).length;
 const prize=trailPrizes.find(([n])=>n===count+1);
 if(prize){
  const piece=getPiece(...rewardCode(prize[1]).split('-'));
  if(piece&&!hasGear(piece))return goal('kit','再集 ','1 项',' 解锁'+piece.name+piece.type,
   '冒险图鉴 '+count+' / '+prize[0]+' 项  ·  '+protect,count/prize[0])
 }
 const target=(Math.floor(result.score/500)+1)*500;
 return ahead('summit',target,' 抵达 '+distanceText(target),'从 '+distanceText(here)+' 继续')
}
// The browser offers a single free rescue. Revalidate before changing the run.
function requestRescue(grant){grant()}
function resumeAdventure(s){
 if(!canRescue(s)||!settled)return false;
 const {manualBends,foxSaved,slideEscapes,wolfEscapes,caves}=s;
 s.rescueLedger={...settled,at:s.d,manualBends,foxSaved,slideEscapes,wolfEscapes,caves};
 settled=null;rescueRider(s);return true
}
function discoveryText(result){
 const {earned,additions}=result;
 const prize=earned[0]||prizeCodes.find((_,i)=>result.won&(1<<i));
 if(earned.includes('worn-31'))return '获得　探险家套装';
 if(prize)return '获得　'+getPiece(...prize.split('-')).name+(earned.length>1?' 等 '+earned.length+' 件':'');
 if(!additions.length)return '';
 return '新发现　'+logLabels[additions[0]]+(additions.length>1?' 等 '+additions.length+' 项':'')
}
function awardJourney(s){
 const won=s.souvenirs&~(save.stamps||0);
 save.stamps=(save.stamps||0)|s.souvenirs;
 save.owned??=[];
 prizeCodes.forEach((reward,i)=>{const code=rewardCode(reward);if(won&(1<<i)&&!save.owned.includes(code))save.owned.push(code)});
 return won
}
let adventureChoice={};

function flushSnow(){
 if(matchType==='adventure'&&typeof state!=='undefined'&&state.hearts!=null&&state.week==null&&state.d>(save.bestAdventure||0)){
  save.bestAdventure=Math.floor(state.d);commit()
 }else if(unflushedTicks)commit()
}
function commit(){try{localStorage.setItem(STORE,JSON.stringify(save));unflushedTicks=0;stored=true}catch(e){stored=false}}
function objectives(s){
 let o=[s.pass,s.turns,({air:s.cleanAir||0,time:s.t,arc:Math.floor(s.bestArc),flip:s.flips,woods:s.woods,powder:Math.floor(s.powderLine),ramp:s.rampLands,box:s.boxes,rail:s.rails,spin:s.maxSpin,combo:s.butterAir,grab:s.grabs})[goalType(mapID)]];
 return o.map((a,i)=>({name:course.goals[i],done:i===2&&goalType(mapID)==='time'?s.finished&&a<=course.req[i]:a>=course.req[i],value:a,req:course.req[i]}))
}
let settled=null,lesson=0,lessonEnd=0,lessonPhase=0;
function rewindSchool(){
 if(matchType!=='school')return;
 save.checkpoint=0;save.firstSlide=true;delete save.firstRight;commit()
}
function schoolJump(s){
 // Place a real kicker ahead of the braking point, including a checkpoint restart.
 const d=s.firstSlide.lip=s.d+34;
 const margin=halfAt(d)-5;
 s.x=clamp(s.x,centerAt(d)-margin,centerAt(d)+margin);
 s.yaw=s.edge=s.skiArc=s.drive=s.slip=0;
 gates=[];features=[{kind:'jump',x:s.x,d,side:1,len:9,r:4,height:.95}];
 if(typeof rebuild==='function')rebuild()
}
function prepareSchool(s){
 s.advanced=lesson>=firstMoves.length;
 if(!s.advanced){
  save.firstSlide=true;
  s.firstSlide={part:lesson,side:lesson>=2?(save.firstRight?1:-1):0,idle:0};
  s.speed=0;s.stop=true;
  if(lesson===4)schoolJump(s)
 }
 if(lesson===lessons.length-1)gain(s,82)
}
function firstSlideStep(s){
 const g=s.firstSlide;
 if(s.rampLands&&!g.landed)g.landed=s.t;
 const done=lesson===0?!s.stop&&s.d>=2:lesson===1?s.arc>0:
  lesson===2?s.lastArc===-g.side:lesson===3?s.stop&&s.old.y>=.6:
  g.landed&&s.t-g.landed>=.85;
 if(!done||s.finished)return;
 if(lesson===1){g.side=s.lastArc;save.firstRight=g.side>0}
 lesson++;g.part=lesson;g.idle=0;lessonEnd=s.t;
 save.checkpoint=lesson;s.lessonsWon=(s.lessonsWon||0)+1;
 if(lesson===4)schoolJump(s);
 if(lesson===firstMoves.length){
  delete save.firstSlide;delete save.firstRight;
  s.finished=true;bank(s)
 }
 commit();pulse(550+90*lesson,.17,.05,980+100*lesson)
}
function trainingStep(s){
 if(matchType!=='school'||s.finished)return;
 if(s.firstSlide){firstSlideStep(s);return}
 const phase=lesson-firstMoves.length;
 const done=phase===0?s.flips>lessonPhase:phase===1?s.cleanAir>lessonPhase:boostViewed(s);
 if(!done||s.fall)return;
 const name=lessons[lesson++];
 lessonEnd=s.t;lessonPhase=s.cleanAir||0;
 s.lessonsWon=(s.lessonsWon||0)+1;
 save.checkpoint=lesson%lessons.length;
 if(!save.checkpoint&&!save.schoolDone){save.schoolDone=true;s.firstLessonClear=true}
 if(lesson===lessons.length-1){
  delete s.boostEnd;
  if(s.energy<82)gain(s,82-s.energy)
 }
 commit();note(s,name+'通过',save.checkpoint?'下一项 · '+lessons[lesson]:'准备出发 · 雪道冒险',1.25);
 pulse(720,.16,.05,1020);if(!save.checkpoint){s.finished=true;bank(s)}
}
function settle(s,official=null){
 if(settled)return settled;
 if(matchType==='adventure'){
  const paid=s.rescueLedger,score=Math.max(paid?.score||0,Math.floor(s.d));
  const old=s.previousBest??paid?.old??(save.bestAdventure||0);
  const coins=Math.floor(score/100)*8+s.bends*2+s.triples*12+s.foxWins*15+s.clears*15+s.goldPass*12+s.eventWins*25+(s.travelBonus||0);
  if(s.week!=null)weeklyEntry(s.week,{name:save.nick,d:score,bends:s.bends,air:s.cleanAir||0},true);
  else save.bestAdventure=Math.max(save.bestAdventure||0,old,score);
  const discoveries=saveDiscoveries(s),won=awardJourney(s);
  stampPass(s,discoveries.earned);
  save.coins+=coins-(paid?.coins||0);
  if(!paid)save.runs++;
  else{
   discoveries.additions.unshift(...paid.additions);
   discoveries.earned.unshift(...paid.earned)
  }
  commit();return settled={score,old,coins,won:won|(paid?.won||0),...discoveries,xp:save.xp-runStartXP}
 }
 const key=mapID+'-'+matchType+'-'+startID;
 let score=s.points+s.chain,old=save.records[key]||0,prev=save.stars[mapID],earned=0;
 save.records[key]=Math.max(score,old);
 const result=matchType==='race'?raceResults(s,rivals):official;
 let actual=result?result.total:s.t+(matchType==='lan'?gatePenalty:0);
 let bestT=save.times[key]||1e9;save.times[key]=Math.min(actual,bestT);
 const goals=objectives(s);
 if(matchType==='career'){
  let mask=goals.reduce((v,g,i)=>v|(g.done?(1<<i):0),0);save.stars[mapID]|=mask;earned=starCount(save.stars[mapID])-starCount(prev)
 }
 if(matchType==='race'&&s.splits?.length===gates.length&&actual<bestT)save.splits[mapID]=s.splits;
 let coins=(matchType==='school'?lesson===lessons.length?(s.firstLessonClear?200:120):Math.min(40,(s.lessonsWon||0)*10):startID?40:100)+earned*100+(result?.rank===1?60:0);
 const xp=save.xp-runStartXP;save.coins+=coins;
 if(matchType!=='school'||lesson===lessons.length)save.runs++;
 [s.arc,s.turns,s.flips,s.cleanAir||0,s.pass].forEach((n,i)=>save.skill[i]+=n);
 commit();return settled={xp,coins,earned,goals,old,bestT,score,actual,result}
}
