const boards=[['全能板','适合初次试滑，标准转向与回弹。'],['刻滑板','转弯响应增强 10.5%，滞空缩短 0.025 秒。'],['平花板','回弹滞空增加 0.058 秒，转向响应降低 9%。']];
function switchBody(code,hair){
 for(let frame of keyframes)frame.p=code==='woman'?frame.alternate:frame.original;
 riderGeo.setDrawRange(0,hair?idxN:hairLimit);
}
// Use fixed body coordinates so the panels stay on the fabric during tricks.
const colorsGL=`
attribute float regionID;
attribute vec3 restPose;
uniform float cut;
vec3 tailored(vec3 pos){
 if(regionID!=1.||cut<.5)return pos;
 vec3 p=restPose/14000.-vec3(0.,.15,0.);
 float waist=1.-smoothstep(.0,.29,abs(p.y-.92));
 float hem=1.-smoothstep(.67,.86,p.y);
 float body=1.-smoothstep(.23,.34,abs(p.z+.04));
 float loft=cut==6.?.10+.032*cos((p.y-.86)*56.):cut==2.||cut==5.||cut==7.?.084:cut==4.?-.044*waist:.014;
 pos.xz*=1.+loft*body;
 pos.y-=smoothstep(.035,.18,pos.y)*hem*body*(cut==10.?.089:cut==4.?.075:cut==2.||cut==5.?.04:0.);
 if(cut==3.||cut==4.||cut==10.)pos.y+=smoothstep(1.24,1.38,p.y)*.026;
 return pos;
}
`;
const dyeGL=`
uniform vec3 coat,trouser,plate,helmetTone,visorTone,coatTrim,legTrim,deckTrim;
uniform float shellOn,visorOn,outerDye,legDye,panelDye;
vec3 recolor(vec3 z,vec3 p,float regionID){
 if(regionID==4. && shellOn>.5) return min(vec3(1.),helmetTone*(.31+z.g*2.5)+z*.16);
 if(regionID==5. && visorOn>.5) return min(vec3(1.),visorTone*(.26+z.g*.95)+z*z*.18);
 if(regionID==1. && outerDye>.5){
  // The baked jacket has a dark zipper down the front. Half zips stop at the chest.
  if((cut==2.||cut==7.||cut==11.)&&p.x<0.&&abs(p.z+.11)<.028&&p.y<1.04&&z.g<.43)
   z=vec3(.60,.65,.71);
  float mark=0.;
  if(cut==1.)mark=step(1.13-.22*abs(p.z),p.y);
  if(cut==2.)mark=step(p.y,.91)+step(1.25,p.y);
  if(cut==3.)mark=.49*step(.25,abs(p.z+.045))*step(1.,p.y);
  if(cut==4.)mark=.8*step(p.y,.78);
  if(cut==5.)mark=step(.24,abs(p.z+.04))*step(p.y,1.07);
  if(cut==6.)mark=step(1.17,p.y);
  if(cut==7.)mark=1.-step(.083,abs(p.y+.37*p.z-1.05));
  if(cut==8.)mark=.42*step(1.24,p.y);
  if(cut==9.)mark=1.-step(.057,abs(p.y-1.025-.46*abs(p.z+.04)));
  if(cut==10.)mark=step(p.y,.82)+step(1.245,p.y);
  if(cut==11.)mark=step(p.y+.55*p.z,1.);
  return z*mix(coat,coatTrim,mark);
 }
 if(regionID==2. && legDye>.5){
  float mark=legDye<4.5?0.:mod(legDye,2.)<.5?step(p.y,.32):1.-step(.045,abs(p.y-.42));
  return mix(trouser,legTrim,mark)*(z.g*1.84)+.039*z;
 }
 if(regionID==3. && panelDye>.5){
  float value=dot(z,vec3(.25,.5,.25));
  float mark=panelDye<2.5?0.:step(.58,fract((p.z+.57*p.x)*2.9));
  return mix(mix(plate,deckTrim,mark)*(.40+value*1.26),vec3(.93,.96,.98),smoothstep(.38,.68,value));
 }
 return z;
}`;
function uniformLook(id,legs=gearSets[id]?.[0].set||0,deck=0,helm=0,lensID=0){
 const tone=(row,col,legacy)=>new V(...(legacy[row]||gearRGB((gearSets[row]?.[col]||gearSets[0][col]).color)));
 const trim=row=>new V(...gearRGB((gearSets[row]||gearSets[0])[0].accent));
 return {
  helmetTone:tone(helm,3,[[1,1,1],[.98,.96,.94],[.25,.59,.84],[.9,.33,.28]]),
  visorTone:tone(lensID,4,[[1,1,1],[1,.5,.075],[.055,.97,.9],[.95,.31,.85]]),
  coat:tone(id,0,[[1,1,1],[1.15,.45,.13],[.19,.78,1.16],[.76,.46,1.19],[1.17,.16,.285]]),
  trouser:tone(legs,1,[[1,1,1],[.18,.26,.34],[.10,.25,.48],[.23,.14,.39],[.15,.16,.22]]),
  plate:tone(deck,2,[[1,1,1],[.15,.46,1.],[.96,.33,.09]]),
  cut:jacketDesigns[id]?.[0]||0,coatTrim:new V(...gearRGB((jacketDesigns[id]||jacketDesigns[0])[1])),legTrim:trim(legs),deckTrim:trim(deck),
  shellOn:helm,visorOn:lensID,outerDye:id,legDye:legs,panelDye:deck
 }
}
function changeSuit(id,legs=id,deck=0,helm=0,lensID=0){selectedSuit=id;let un=uniformLook(id,legs,deck,helm,lensID);for(let k in un)rideMat.uniforms[k].value=un[k]}
for(let [k,v] of Object.entries(uniformLook(0)))rideMat.uniforms[k]={value:v};
// Put zips, flap pockets and quilting in cloth space, not screen space.
const panelGL=`
varying vec4 cloth;
uniform float cut;
float stitch(float d){return 1.-smoothstep(.003,.003+max(.002,fwidth(d)),abs(d));}
vec3 seams(vec3 c){
 if(abs(cloth.w-1.)>.01||cut<.5)return c;
 vec3 p=cloth.xyz;
 float y=p.y,u=p.z+.11+(y-1.)*.043,x=abs(u);
 if(cut==6.&&y<1.17)c*=.94+.06*cos((y-.86)*56.)-.24*stitch(mod(y-.804,.112)-.056);
 if(p.x>-.034||x>.22)return c;
 float ink=0.;
 if(cut==11.)ink=stitch(u-.56*(y-1.23))*step(1.,y);
 if(cut==2.||cut==7.||cut==11.){
   if(x<.153&&y>.8&&y<1.01){c*=.83;ink=max(ink,stitch(y-.978));}
   if(y>.826&&y<.95)ink=max(ink,stitch(x+.38*(y-.95)-.108));
 }else if(cut==5.){
   if(x>.035&&x<.161&&(abs(y-.88)<.075||abs(y-1.097)<.066)){
     c*=.76;ink=max(ink,stitch(abs(y-.934)<.08?y-.934:y-1.136));
   }
 }else{
   if(y>.83&&y<1.)ink=max(ink,stitch(x+.24*(y-.97)-.121));
   if(y>1.045&&y<1.19&&u>0.)ink=max(ink,stitch(u-.085));
 }
 return mix(c,vec3(.025,.047,.075),.82*ink);
}`;
rideMat.vertexShader=colorsGL+'varying vec4 cloth;'+rideMat.vertexShader
 .replace('vec4(position,','vec4(tailored(position),')
 .replace('vpos=p.xyz;','vpos=p.xyz;cloth=vec4(restPose/14000.-vec3(0.,.15,0.),regionID);');
rideMat.fragmentShader=panelGL+dyeGL+rideMat.fragmentShader.replace('vec3 z=c+','vec3 z=seams(recolor(c,cloth.xyz,floor(cloth.w+.5)))+');
rideMat.needsUpdate=true;
const followers=[],botGeos=[];
function makeBotShapes(){
for(let i of [2,4,6,11]){
 let geo=new T.BufferGeometry(),frame=keyframes[i];
 geo.setAttribute('regionID',regionID).setAttribute('restPose',riderGeo.attributes.restPose);geo.setAttribute('position',new T.BufferAttribute(frame.original,3));geo.setAttribute('shade',new T.BufferAttribute(frame.c,3,true));geo.setIndex(riderGeo.index);geo.setDrawRange(0,hairLimit);botGeos.push(geo)
}
}
makeBotShapes();
for(let i=0;i<5;i++){
 let mat=shader(colorsGL+dyeGL+`
  attribute vec3 shade; varying vec3 tint;varying float dist;varying float side;
  void main(){vec4 h=modelViewMatrix*vec4(tailored(position/14000.),1.);dist=-h.z;side=abs((modelViewMatrix*vec4(0.,0.,0.,1.)).x);gl_Position=projectionMatrix*h;tint=recolor(shade,restPose/14000.-vec3(0.,.15,0.),regionID);}
 `,`varying vec3 tint;varying float dist;varying float side;
 // Use one coverage mask across both sides of every triangle. Layered
 // transparent jacket/boot faces used to obscure the rider during a pass.
 void main(){
  // Side-by-side rivals stay opaque. Fade only a rider blocking the camera.
  float nearFade=mix(smoothstep(2.95,4.35,dist),smoothstep(.8,1.65,dist),smoothstep(.4,.84,side));
  float coverage=nearFade*(1.-smoothstep(62.,108.,dist));
  if(coverage<1. && coverage<=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584)))))discard;
  gl_FragColor=vec4(mix(tint,vec3(.358,.545,.76),smoothstep(24.,98.,dist)),1.);
 }`,uniformLook([1,2,4,3,0][i]));
 let body=new T.Mesh(botGeos[1],mat),root=new T.Group();
 let dark=new T.Mesh(new T.CircleGeometry(1,16),new T.MeshBasicMaterial({color:0x1c3851,transparent:true,opacity:.31,depthWrite:false}));
 dark.rotation.x=-PI/2;dark.scale.set(.29,.92,1);dark.position.y=.021;body.frustumCulled=false;root.add(body,dark);root.visible=false;scene.add(root);
 followers.push({root,body,dark,mat})
}
function hideOpponents(){for(const {root} of followers)root.visible=false}
let raceTrack=[],rivals=[],ranking=1,gatePenalty=0,raceGap="";
const botNames=['阿岚','小满','山雀'];
function makeRivals(heat=0,intro=false){
 let save=feel;feel=1;
 raceTrack=botNames.map((name,index)=>{
  let s=fresh(),track=[];
  s.heat=heat;s.x=[-3.65,3.65,6.8][index];s.speed=[8.3,8.1,7.8][index];
  const sample=()=>track.push({x:s.x,d:s.d,v:s.speed,f:s.fall,y:s.yaw,e:s.edge,h:s.loft+s.lipLift,p:s.pass,g:s.checked,t:s.t});
  sample();
  const beginner=course.grade==='初级道';
  const pace=(intro?[15.1,12.8,11.5]:beginner?[16.9,15.4,13.25]:[16.9,15.68,14.15])[index],lateral=[-.84,1.14,1.95][index],phase=(heat%9)*.76+index;
  let prior=0;
  for(let tick=0;tick<26000&&!s.finished;tick++){
    const u=blank(),goal=gates[s.checked]||{x:centerAt(TOTAL),d:TOTAL+8},dp=Math.max(6,goal.d-s.d);
    let target=(index===1&&goal.carve!=null?goal.carve:goal.x)+lateral+Math.sin(s.d*.044+phase)*.82;
    let a0=Math.atan2(target-s.x,dp);
    let predicted=centerAt(s.d+13)+lateral;
    let blend=clamp((dp-13)/30)*[.22,.49,.61][index];
    let targetYaw=mix(a0,Math.atan2(predicted-s.x,13),blend);
    if(course.ridge){
     // Look through a narrow bend instead of cutting the chord across its outside fence.
     const lead=clamp(s.speed*1.04,9,19),q=s.d+lead;
     const half=halfAt(q),space=half-2.55;
     const desired=clamp(s.x+Math.tan(targetYaw)*lead-centerAt(q),-space,space);
     const tangent=(centerAt(q+4)-centerAt(q-4))/8;
     targetYaw=Math.atan2(centerAt(q)+desired-s.x+4*tangent,lead+1.6);
     if(half<10&&abs(s.yaw-targetYaw)>.22&&s.speed>14)u.y=1
    }
    for(const f of features){
     const dist=f.d-s.d;
     if(dist<1||dist>27||f.kind!=='pad'&&f.kind!=='tree')continue;
     const projected=s.x+Math.tan(targetYaw)*dist;
     const obstacle=f.trunks?closestTree(f,projected):f.x;
     const side=sg(target-obstacle||1);
     if(abs(projected-obstacle)<(f.trunks?1.85:2.9))targetYaw=Math.atan2(obstacle+side*(f.trunks?2.35:3.6)-s.x,dist)
    }
    u.x=clamp((targetYaw-s.yaw)*4.1,-.86,.86);u.edge=abs(u.x)>.1&&(!s.ice||abs(u.x)<.4);
    if(s.impact){u.x=0;u.edge=false}
    if(s.speed>pace&&!s.boost&&!s.burst)s.speed=Math.max(pace,s.speed-.026);
    u.boost=s.energy>=100&&Math.abs(s.yaw)<.22&&dp>17+2*Math.sin(phase)&&index!==2;
    if(index===2)u.boost=s.energy>=100&&dp>24&&s.checked%(beginner?3:2)===0;
    if(intro&&index!==0&&s.checked%3!==index)u.boost=false;
    if(!u.y)u.y=s.speed<pace-.3&&abs(u.x)<.25?-1:0;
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
  return {idBot:i+1,fall:a.f,air:mix(a.h,b.h,q),speed:mix(a.v,b.v,q),x:mix(a.x,b.x,q),d:mix(a.d,b.d,q),y:mix(a.y,b.y,q),e:mix(a.e,b.e,q),pass:a.p,checked:a.g,t:bot.time,name:bot.name,done:time>=bot.time,final:bot.final,suit:[1,2,4][i]}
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
 const squad=matchType==='lan'&&multi.room?.team?teamName(multi.room.players.find(p=>p.id===multi.room.me).team)+'　':'';
 return squad+'第 '+ranking+' / '+(rivals.length+1)+' 名　'+raceGap+'　罚时 +'+gatePenalty.toFixed(1)+' s'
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
  body.position.set(0,0,0);body.rotation.x=0;
  root.rotation.x=Math.atan(slopeAt(op.d));body.rotation.order='YXZ';body.rotation.y=-op.y-(op.angle||0)-(op.slip||0);
  let leanEdge=op.e*(op.lead||1),a=leanEdge>.37?0:leanEdge<-.37?2:1;
  body.geometry=op.id?remotePose(op,a):botGeos[op.air>.045?3:a];
  if(op.id||body.children?.length)dressExtras(body,op,body.geometry.attributes.position.array,1/14000,op.speed);
  body.rotation.z=op.fall?(op.down||1)*Math.min(1,op.fall*2.5)*.9:-(op.e+(a-1)*.5*(op.lead||1))*.32;
  if(op.somersault)invertBody(body,flipAngle({air:op.remaining,somersault:op.somersault,flipAt:op.flipAt}),op.y);
  const lift=op.air||0;
  dark.position.y=.021-lift*Math.cos(root.rotation.x);
  dark.position.z=lift*Math.sin(root.rotation.x);
  dark.material.opacity=.31/(1+lift*1.8);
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
  g.setAttribute('shade',new T.BufferAttribute(frame.c,3,true));g.setAttribute('regionID',regionID).setAttribute('restPose',riderGeo.attributes.restPose);
  g.setIndex(riderGeo.index);g.setDrawRange(0,op.hair?idxN:hairLimit);
  remoteGeos.set(id,g)
 }
 return remoteGeos.get(id)
}
