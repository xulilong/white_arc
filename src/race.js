const suits=[
 ['初雪','白色雪服 · 松绿雪裤',[1,1,1],[1,1,1],'#e4f0fb','#08765b',0],
 ['落日','橙色雪服 · 炭灰雪裤',[1.15,.45,.13],[.18,.26,.34],'#ff872f','#2b3946',0],
 ['冰川','湖蓝雪服 · 藏青雪裤',[.19,.78,1.16],[.10,.25,.48],'#4bd5ff','#182f53',1],
 ['紫极光','紫色雪服 · 午夜雪裤',[.76,.46,1.19],[.23,.14,.39],'#b587ff','#342844',4],
 ['绯焰','红色雪服 · 黑色雪裤',[1.17,.16,.285],[.15,.16,.22],'#fc355c','#102331',7]
];
const boards=[['全能板','适合初次试滑，标准转向与回弹。'],['刻滑板','转弯响应增强 10.5%，滞空缩短 0.025 秒。'],['平花板','回弹滞空增加 0.058 秒，转向响应降低 9%。']];
const gearBytes=Uint8Array.from(atob('@@GEAR@@'),c=>c.charCodeAt(0));
if(gearBytes.length!==count)throw Error('装备网格不匹配');
const bodyOffsets=Int8Array.from(atob('@@SHAPE@@'),c=>c.charCodeAt(0));
if(bodyOffsets.length!==keyframes.length*3*count)throw Error('角色网格不匹配');
let hairLimit=riderGeo.index.array.findIndex(i=>gearBytes[i]===6);
if(hairLimit<0)hairLimit=idxN;
riderGeo.setDrawRange(0,hairLimit);
for(let i=0;i<keyframes.length;i++){
 let f=keyframes[i];f.original=f.p;
 f.alternate=new Int16Array(f.p.length);
 for(let j=0;j<f.p.length;j++)f.alternate[j]=Math.round(f.p[j]+bodyOffsets[i*f.p.length+j]*(14000/900))
}
function switchBody(code,hair){
 for(let frame of keyframes)frame.p=code==='woman'?frame.alternate:frame.original;
 riderGeo.setDrawRange(0,hair?idxN:hairLimit);
}
const regionID=new T.BufferAttribute(gearBytes,1);
riderGeo.setAttribute('regionID',regionID);
const colorsGL=`
attribute float regionID;
uniform vec3 coat;uniform vec3 trouser;uniform vec3 plate;
uniform vec3 helmetTone;uniform vec3 visorTone;uniform float shellOn;uniform float visorOn;
uniform float outerDye;uniform float legDye;uniform float panelDye;
vec3 recolor(vec3 z){
 if(regionID==4. && shellOn>.5) return min(vec3(1.),helmetTone*(.31+z.g*2.5)+z*.16);
 if(regionID==5. && visorOn>.5) return min(vec3(1.),visorTone*(.26+z.g*.95)+z*z*.18);
 if(regionID==1. && outerDye>.5)return z*coat;
 if(regionID==2. && legDye>.5)return trouser*(z.g*1.84)+.039*z;
 if(regionID==3. && panelDye>.5){
  float value=dot(z,vec3(.25,.5,.25));
  return mix(plate*(.40+value*1.26),vec3(.93,.96,.98),smoothstep(.38,.68,value));
 }
 return z;
}`;
const deckColors=[[1,1,1],[.15,.46,1.],[.96,.33,.09]];
const hTones=[[1,1,1],[.98,.96,.94],[.25,.59,.84],[.9,.33,.28]],vTones=[[1,1,1],[1,.5,.075],[.055,.97,.9],[.95,.31,.85]];
function uniformLook(id,legs=id,deck=0,helm=0,lensID=0){return {helmetTone:new V(...hTones[helm]),visorTone:new V(...vTones[lensID]),shellOn:helm?1:0,visorOn:lensID?1:0,coat:new V(...suits[id][2]),trouser:new V(...suits[legs][3]),outerDye:id?1:0,legDye:legs?1:0,plate:new V(...deckColors[deck]),panelDye:deck?1:0}}
function changeSuit(id,legs=id,deck=0,helm=0,lensID=0){selectedSuit=id;let un=uniformLook(id,legs,deck,helm,lensID);for(let k in un)rideMat.uniforms[k].value=un[k]}
for(let [k,v] of Object.entries(uniformLook(0)))rideMat.uniforms[k]={value:v};
rideMat.vertexShader=colorsGL+rideMat.vertexShader.replace('shade*vec3','recolor(shade)*vec3');rideMat.needsUpdate=true;
const followers=[],botGeos=[];
for(let i of [2,4,6]){
 let geo=new T.BufferGeometry(),frame=keyframes[i];
 geo.setAttribute('regionID',regionID);geo.setAttribute('position',new T.BufferAttribute(frame.p,3));geo.setAttribute('shade',new T.BufferAttribute(frame.c,3,true));geo.setIndex(riderGeo.index);geo.setDrawRange(0,hairLimit);botGeos.push(geo)
}
for(let i=0;i<5;i++){
 let mat=shader(colorsGL+`
  attribute vec3 shade; varying vec3 tint;varying float dist;
  void main(){vec4 h=modelViewMatrix*vec4(position/14000.,1.);dist=-h.z;gl_Position=projectionMatrix*h;tint=recolor(shade);}
 `,`varying vec3 tint;varying float dist;
 void main(){gl_FragColor=vec4(mix(tint,vec3(.358,.545,.76),smoothstep(24.,98.,dist)),smoothstep(1.4,3.7,dist)*(1.-smoothstep(62.,108.,dist)));}`,uniformLook([1,2,4,3,0][i]),{transparent:true});
 let body=new T.Mesh(botGeos[1],mat),root=new T.Group();
 let dark=new T.Mesh(new T.CircleGeometry(1,16),new T.MeshBasicMaterial({color:0x1c3851,transparent:true,opacity:.31,depthWrite:false}));
 dark.rotation.x=-PI/2;dark.scale.set(.29,.92,1);dark.position.y=.021;body.frustumCulled=false;root.add(body,dark);root.visible=false;scene.add(root);
 followers.push({root,body,dark,mat})
}
function hideOpponents(){for(const {root} of followers)root.visible=false}
let raceTrack=[],rivals=[],ranking=1,gatePenalty=0,raceGap="";
const botNames=['阿岚','小满','山雀'];
function makeRivals(){
 let save=feel;feel=1;
 raceTrack=botNames.map((name,index)=>{
  let s=fresh(),track=[],g=0;
  s.x=[-3.65,3.65,6.8][index];s.speed=[8.3,8.1,7.8][index];
  const sample=()=>track.push({x:s.x,d:s.d,y:s.yaw,e:s.edge,p:s.pass,g:s.checked,t:s.t});
  sample();
  const pace=[14.95,13.5,12.25][index],lateral=[-1.38,1.38,2.56][index];let prior=0;
  for(let tick=0;tick<26000&&!s.finished;tick++){
    const u=blank(),goal=gates[s.checked]||{x:centerAt(TOTAL),d:TOTAL+8},dp=Math.max(6,goal.d-s.d);
    let target=goal.x+lateral+Math.sin(s.d*.044+index)*.55;
    let a0=Math.atan2(target-s.x,dp);
    let predicted=centerAt(s.d+13)+lateral;
    let blend=clamp((dp-13)/30)*.69;
    let targetYaw=mix(a0,Math.atan2(predicted-s.x,13),blend);
    u.x=clamp((targetYaw-s.yaw)*4.1,-.86,.86);u.edge=abs(u.x)>.1&&(!s.ice||abs(u.x)<.4);
    if(s.speed>pace&&!s.boost&&!s.burst)s.speed=Math.max(pace,s.speed-.036);
    u.boost=s.energy>=100&&Math.abs(s.yaw)<.22&&dp>19&&index!==2;
    if(index===2)u.boost=s.energy>=100&&dp>28&&s.checked%3===0;
    u.y=s.speed<pace-.3&&abs(u.x)<.25?-1:0;
    step(s,u);
    if((tick+1)%6===0||s.finished)sample();
  }
  return {track,name,time:s.t,pass:s.pass,final:s.t+missPenalty(s)}
 });
 feel=save;
}
function getBots(time){
 return raceTrack.map((bot,i)=>{
  const last=bot.track.length-1,j=time>=bot.time?last:clamp(Math.floor(time*20),0,last-1);
  const a=bot.track[j],b=bot.track[Math.min(j+1,last)],q=a===b?0:clamp((time-a.t)/(b.t-a.t));
  return {x:mix(a.x,b.x,q),d:mix(a.d,b.d,q),y:mix(a.y,b.y,q),e:mix(a.e,b.e,q),pass:a.p,checked:a.g,t:bot.time,name:bot.name,done:time>=bot.time,final:bot.final,suit:[1,2,4][i]}
 })
}
// Keep visible positions and live standings on the exact same simulation clock.
function missPenalty(rider){return Math.max(0,rider.checked-rider.pass)*1.5}
function roadPosition(s,others){
 let rank=1,finished=0,ahead=Infinity,behind=Infinity;
 for(const op of others){
  if(op.out)continue;
  if(op.done){
   if(!s.finished||op.t<s.t){rank++;finished++}
   continue
  }
  const delta=op.d-s.d;
  if(delta>0){rank++;ahead=Math.min(ahead,delta)}
  else behind=Math.min(behind,-delta);
 }
 const gap=Number.isFinite(ahead)?ahead:behind;
 let label=finished?finished+' 人已冲线':'';
 if(!finished&&Number.isFinite(gap)){
  const distance=gap<1?'不足 1 m':Math.round(gap)+' m';
  label=(Number.isFinite(ahead)?'距前一名 ':gap?'领先 ':'')+(gap?distance:'并排');
 }
 return {rank,label}
}
// All CPU runs are simulated to the finish. Only use their finish times at settlement.
function raceResults(s,others){
 const penalty=missPenalty(s),me={name:'你',time:s.t,penalty,final:s.t+penalty,player:true};
 const rows=[me,...others.map(op=>({name:op.name,suit:op.suit,time:op.t,penalty:op.final-op.t,final:op.final}))];
 const lineRank=1+others.filter(op=>op.t<s.t).length;
 rows.sort((a,b)=>a.final-b.final||a.time-b.time);
 for(let i=0;i<rows.length;i++){
  const a=rows[i],before=rows[i-1];
  a.rank=before&&Math.abs(a.final-before.final)<1e-8?before.rank:i+1
 }
 return {lineRank,rank:me.rank,rows,penalty,total:me.final}
}
function liveRaceText(){
 return '第 '+ranking+' / '+(rivals.length+1)+' 名　'+raceGap+'　罚时 +'+gatePenalty.toFixed(1)+' s'
}
function moveRivals(s){
 if(matchType!=='race'&&matchType!=='lan'){hideOpponents();return}
 if(matchType==='race')rivals=getBots(s.t);
 const position=roadPosition(s,rivals);
 ranking=position.rank;raceGap=position.label;
 gatePenalty=missPenalty(s);
 for(let i=0;i<followers.length;i++){
  let op=rivals[i],{root,body,mat,dark}=followers[i];
  if(!op||op.out){root.visible=false;continue}
  let close=Math.hypot(s.x-op.x,s.d-op.d);
  root.visible=!op.done&&op.d-s.d>-6&&op.d-s.d<105&&close>.65;
  if(!root.visible)continue;
  const lookKey=op.id||op.suit;
  if(body.userData.suit!==lookKey){body.userData.suit=lookKey;body.scale.x=op.lead||1;let un=uniformLook(op.suit,op.legs,op.board,op.helm,op.lens);for(let k in un)mat.uniforms[k].value=un[k]}
  root.position.set(op.x,heightAt(op.d)+.014+(op.air||0),-op.d);
  root.rotation.x=Math.atan(slopeAt(op.d));body.rotation.order='YXZ';body.rotation.y=-op.y-(op.angle||0)-(op.slip||0);
  let leanEdge=op.e*(op.lead||1),a=leanEdge>.37?0:leanEdge<-.37?2:1;
  body.geometry=op.id?remotePose(op,a):botGeos[a];
  body.rotation.z=op.fall?(op.down||1)*Math.min(1,op.fall*2.5)*.9:-(op.e+(a-1)*.5*(op.lead||1))*.32;
  dark.rotation.z=op.y;
 }
}

const remoteGeos=new Map();
function remotePose(op,a){
 const index=op.fall?16:op.air>.05?11:Math.abs(op.press)>.4?(op.press>0?13:14):op.tuck>.6?9:[2,4,6][a];
 const female=op.avatar==='woman',id=index+'-'+female+'-'+op.hair;
 if(!remoteGeos.has(id)){
  const frame=keyframes[index],g=new T.BufferGeometry();
  g.setAttribute('position',new T.BufferAttribute(female?frame.alternate:frame.original,3));
  g.setAttribute('shade',new T.BufferAttribute(frame.c,3,true));g.setAttribute('regionID',regionID);
  g.setIndex(riderGeo.index);g.setDrawRange(0,op.hair?idxN:hairLimit);
  remoteGeos.set(id,g)
 }
 return remoteGeos.get(id)
}
