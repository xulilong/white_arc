'use strict';
// Each room owns its simulation. Clients supply controls, never distance, time or scores.
const crypto=require('node:crypto');
const createCourse=require('./snow-motion.cjs');
const {performance}=require('node:perf_hooks');
const key=()=>crypto.randomBytes(18).toString('hex');
const password=(pwd,salt)=>crypto.scryptSync(pwd,salt,32,{N:8192,r:8,p:1});
function buildRoomEngine({createCourse,key,password,matchPassword,roomNumber}){
const trackLevels=createCourse(null);
const validMap=id=>Number.isInteger(id)&&id>=0&&id<trackLevels.length;
// Friend matches use the host's local progress. Previous clients only know the three original tracks.
const accessOf=data=>({lv:Number.isInteger(data.riderLevel)?Math.max(1,Math.min(50,data.riderLevel)):1,legacy:data.legacyTracks===true||data.riderLevel==null});
const canHost=(pass,id)=>validMap(id)&&(pass.lv>=trackLevels[id]||pass.legacy&&id<3);
const fail=(error,code='invalid')=>{throw Object.assign(new Error(error),{code,public:true})};
const num=(x,a,b)=>typeof x==='number'&&Number.isFinite(x)?Math.max(a,Math.min(b,x)):0;
function profile(data){
 const nick=String(data.nick||'').replace(/[<>&"'`\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g,'').trim().slice(0,12)||'初雪滑手';
 const opt=(x,b)=>Number.isInteger(x)&&x>=0&&x<=b?x:0;
 const sport=data.sport==='ski'?'ski':'snowboard';
 return {nick,sport,suit:opt(data.worn,29),legs:opt(data.legs,14),board:opt(data.board,14),helm:opt(data.helm,14),lens:opt(data.lensID,14),lead:sport==='snowboard'&&data.lead==='left'?-1:1,avatar:data.avatar==='woman'?'woman':'man',hair:!!data.hair,pad:opt(data.pad,5),ribbon:opt(data.ribbon,6),cover:opt(data.cover,8),pack:opt(data.pack,6)}
}
function controls(a){
 return {x:num(a.x,-1,1),y:num(a.y,-1,1),edge:a.edge===true,jump:a.jump===true,grab:a.grab===true,boost:a.boost===true,balanceOnly:a.balanceOnly===true,trick:Math.sign(num(a.trick,-1,1)),spin:num(a.spin,-3,3),invert:Math.sign(num(a.invert,-1,1)),load:num(a.load,-1,1)}
}
const frozen=(p)=>p.out||p.state.finished;
const elapsed=(r,now)=>Math.max(0,Math.floor((now-r.start)*.12));
function createService(clock=()=>performance.now()){
 const rooms=new Map(),attempts=new Map();
 function addPlayer(r,data,now){
  const p={id:key().slice(0,10),token:key(),seen:now,info:profile(data),pass:accessOf(data),feel:[.77,1,1.22].includes(data.feel)?data.feel:1};
  r.members.push(p);if(!r.host)r.host=p.id;return p
 }
 function roster(r){return r.members.filter(p=>!p.left)}
 function summary(r){
  return {id:r.id,ranked:!!r.ranked,team:r.team,totals:r.totals,host:r.host,name:r.members.find(p=>p.id===r.host)?.info.nick||'滑手',locked:!!r.hash,map:r.map,phase:r.phase,count:roster(r).length}
 }
 function checkHostTrail(r){
  const owner=r.members.find(p=>p.id===r.host);
  if(owner&&!canHost(owner.pass,r.map))r.map=trackLevels.indexOf(1)
 }
 function resetRoom(r){
  checkHostTrail(r);
  r.members=roster(r);
  for(const p of r.members){delete p.state;delete p.out;delete p.input;delete p.rank;delete p.line;delete p.score;p.tick=0}
  r.totals=null;r.phase='waiting';r.start=0;r.until=0;r.game=null;
 }
 function launch(r,now){
  if(r.members.length<2)fail('至少需要 2 名滑手才能开始');
  r.phase='race';r.round++;r.start=now+3600;r.until=r.start+300000;r.game=createCourse(r.map);
  r.members.forEach((p,i)=>{
   if(r.team)p.team=i%2;
   p.state=r.game.fresh();p.state.heat=r.round;p.state.x=(i-(r.members.length-1)/2)*1.85;
   p.tick=0;p.out=false;p.input=r.game.blank();p.inputAt=0
  })
 }
 function simulate(r,p,target,commands){
  if(frozen(p)||target<=p.tick)return;
  let j=0;
  while(p.tick<target&&!p.state.finished){
   while(j<commands.length&&commands[j][1]<=p.tick)j++;
   const next=commands[j];
   if(next&&next[0]<=p.tick){p.input=next[2];p.inputAt=p.tick}
   else if(p.tick-p.inputAt>24)p.input=r.game.blank();
   else if(p.input.boost||p.input.trick)p.input={...p.input,boost:false,trick:0};
   r.game.advance(p.state,p.input,p.feel,r.members);
   p.tick++;
  }
  if(p.state.finished)r.until=Math.min(r.until,r.start+p.tick/0.12+60000);
 }
 function packet(r,p,data,now){
  if(data.round!==r.round||r.phase!=='race'||now<r.start||frozen(p)||!Array.isArray(data.frames))return;
  const nowTick=elapsed(r,now),commands=[];
  for(const a of data.frames.slice(0,100)){
   if(!Array.isArray(a)||!Number.isInteger(a[0])||!Number.isInteger(a[1])||a[1]<=a[0]||a[1]>nowTick+48||!a[2]||typeof a[2]!=='object')continue;
   if(commands.length&&a[0]<commands[commands.length-1][1])continue;
   commands.push([a[0],a[1],controls(a[2])])
  }
  if(commands.length)simulate(r,p,Math.min(nowTick,elapsed(r,r.until),commands[commands.length-1][1]),commands)
 }
 function finish(r){
  r.phase='complete';
  const ordered=r.members.filter(p=>!p.out).sort((a,b)=>a.score-b.score||a.tick-b.tick);
  ordered.forEach((p,i)=>{p.rank=i&&p.score===ordered[i-1].score?ordered[i-1].rank:i+1;p.line=1+ordered.filter(a=>a.tick<p.tick).length});
  if(r.team){
   r.totals=[0,0];
   for(const p of r.members){
    p.racePoints=p.out?0:7-p.rank;
    r.totals[p.team]+=p.racePoints
   }
  }
 }
 function release(r,p){
  p.left=true;
  if(r.phase==='waiting')r.members=r.members.filter(x=>x!==p);
  else if(!p.state.finished)p.out=true;
  if(p.id===r.host){r.host=roster(r)[0]?.id;if(r.phase==='waiting')checkHostTrail(r)}
  if(!r.host)rooms.delete(r.id)
 }
 function advance(r,now){
  for(const p of [...r.members])if(!p.left&&now-p.seen>(r.phase==='race'?25000:45000))release(r,p);
  if(!r.host||r.phase!=='race')return;
  if(now<r.start&&roster(r).length<(r.team?6:2)){resetRoom(r);return}
  // Input jitter buffer. A hidden or slow browser cannot stop the race clock.
  const target=elapsed(r,Math.min(now-250,r.until));
  for(const p of r.members){
   if(!p.out)simulate(r,p,target,[]);
   if(now>r.until+250&&!p.state.finished)p.out=true;
   if(!p.out&&p.state.finished)p.score=p.tick+(p.state.checked-p.state.pass)*180
  }
  if(r.members.every(frozen))finish(r)
 }
 function snapshot(r,me,now){
  const players=r.members.map((p,i)=>{
   const a={id:p.id,seat:i+1,...p.info,team:r.team?i%2:undefined,racePoints:p.racePoints};
   if(r.phase==='waiting')return a;
   const s=p.state;
   return {...a,tick:p.tick,x:s.x,d:s.d,y:s.yaw,e:s.edge,slip:s.slip,angle:s.yawSpin,somersault:s.somersault,flipAt:s.flipAt,remaining:s.air,speed:s.speed,air:s.loft+s.lipLift,safe:s.safe,fall:s.fall,down:s.fallDir,press:s.press,tuck:s.tuck,
    pass:s.pass,checked:s.checked,done:s.finished,out:!!p.out,left:!!p.left,rank:p.rank,line:p.line,score:p.score}
  });
  return {...summary(r),round:r.round,now,me:me.id,players,start:r.start,until:r.until,self:me.state}
 }
 function dispatch(data,remote='local'){
  const now=clock(),op=data?.op;
  if(!data||typeof data!=='object')fail('请求格式有误');
  if(op==='list'){
   clean();
   return {rooms:[...rooms.values()].filter(r=>r.phase==='waiting'&&!r.ranked).map(summary).reverse()}
  }
  const pwd=typeof data.password==='string'?data.password:'';
  if(pwd.length>32)fail('密码最多 32 个字符');
  if(op==='match'){
   clean();
   const team=data.team===true,size=team?6:2;
   const waiting=[...rooms.values()].find(r=>r.ranked&&r.team===team&&r.phase==='waiting'&&r.members.length<size&&(!data.id||data.id===r.id));
   if(waiting){
    const p=addPlayer(waiting,data,now);
    if(waiting.members.length<size)return {...snapshot(waiting,p,now),token:p.token};
    const pool=trackLevels.map((_,i)=>i).filter(i=>waiting.members.every(player=>canHost(player.pass,i)));
    waiting.map=pool[parseInt(key().slice(0,6),16)%pool.length];
    launch(waiting,now);
    return {...snapshot(waiting,p,now),token:p.token}
   }
   if(data.id)fail('该场比赛已匹配','busy')
  }
  if(op==='create'||op==='match'){
   if(op==='match')data={...data,map:trackLevels.indexOf(1)};
   if(!canHost(accessOf(data),data.map))fail('请选择已解锁的雪道');
   if(rooms.size>=100)fail('房间已满，请稍后再试');
   let id;do{id=roomNumber()}while(rooms.has(id));
   const salt=key(),r={id,salt,ranked:op==='match',team:op==='match'&&data.team===true,hash:pwd&&op!=='match'?password(pwd,salt):null,map:data.map,members:[],round:0,phase:'waiting',start:0};
   const p=addPlayer(r,data,now);rooms.set(id,r);
   return {...snapshot(r,p,now),token:p.token}
  }
  const r=rooms.get(data.id);
  if(!r)fail('房间已关闭或房间号有误','gone');
  advance(r,now);
  if(!rooms.has(r.id))fail('房间已关闭','gone');
  if(op==='join'){
   if(r.ranked)fail('请从排位入口匹配');
   if(r.phase!=='waiting')fail('比赛已经开始，请等下一局');
   if(r.members.length>=6)fail('房间已满，最多 6 人');
   if(r.hash){
    const a=remote+'-'+r.id;
    let guard=attempts.get(a);
    if(!guard||now>=guard.until)guard={until:now+20000,count:0};
    if(guard.count>=8)fail('密码错误次数较多，请稍后重试');
    if(!matchPassword(password(pwd,r.salt),r.hash)){guard.count++;attempts.set(a,guard);fail('房间密码不正确，请重试','password')}
    attempts.delete(a)
   }
   const p=addPlayer(r,data,now);
   return {...snapshot(r,p,now),token:p.token}
  }
  const p=r.members.find(x=>x.token===data.token&&!x.left);
  if(!p)fail('已离开房间，请重新加入','gone');
  p.seen=now;
  if(op==='leave'){release(r,p);advance(r,now);return {left:true}}
  if(op==='sync'){packet(r,p,data,now);advance(r,now)}
  else{
   if(r.ranked)fail('排位赛自动选择雪道并开始');
   if(p.id!==r.host)fail('只有房主可以操作');
   if(op==='again'&&r.phase==='complete'){resetRoom(r)}
   else if(r.phase!=='waiting')fail('本局已经开始');
   else if(op==='map'&&validMap(data.map)){
    if(data.riderLevel!=null)p.pass=accessOf(data);
    if(!canHost(p.pass,data.map))fail('房主尚未解锁该雪道');
    r.map=data.map
   }
   else if(op==='start')launch(r,now);
   else fail('不支持的操作')
  }
  return snapshot(r,p,now)
 }
 function clean(){const now=clock();for(const r of rooms.values())advance(r,now);for(const [id,g] of attempts)if(g.until<=now)attempts.delete(id)}
 return {dispatch,clean}
}
return createService
}
// End of shared engine.
const createService=buildRoomEngine({createCourse,key,password,matchPassword:crypto.timingSafeEqual,roomNumber:()=>String(crypto.randomInt(100000,1000000))});
module.exports={createService};
