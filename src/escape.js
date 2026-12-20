let wayside,buildGuest,moveGuest,moveTrailGuest,alpineVista,moveVista,buildEpisode,moveEpisode,buildMeetings,moveMeeting,crossingArt,moveCrossing,splitSnow,divideMountain,passArt,ravine,expeditionArt,moveExpedition,railBridge,moveBridge,wildArt,wildBanks,moveWild,airDelivery;
function installTrailArt(factory){
 trailStories=whiteArcEncounters({snowHash,legStart,legSpan,stretch,routeAt,journeyStage,centerAt,halfAt,sightTasks,markMoment,note,passageNames});
 ({wayside,buildGuest,moveGuest,moveTrailGuest,alpineVista,moveVista,buildEpisode,moveEpisode,buildMeetings,moveMeeting,crossingArt,moveCrossing,splitSnow,divideMountain,passArt,ravine,expeditionArt,moveExpedition,railBridge,moveBridge,wildArt,wildBanks,moveWild,airDelivery}=factory({T,Batch,geoMat,sculptHead,oval,joint,profileMesh,contactPatch,animalRig,runningRig,
  col,dim,snowWhite,white,navy,steel,amber,PI,TWO,mix,smooth,sg,abs,clamp,wildlife,
  snowHash,centerAt,heightAt,halfAt,slopeAt,legAt,chalet,crossingDeck,guestCount,guestPose,attr,sightMarks,sightLane,vapourMat,snowMat,swellHeight,journeyStage,jetTime,episodePos,fractureRate,classCount,quietSlope,
  trailStories,mountainGroup,mountainX,meeting,replyAt,passTarget,passTide,forkFan,fanOf,forkChoice,forkSpan,forkRun,forestKit,trainShift,floeX,iceBeds,airKit,medLimit,aidCase,
  activePass,basinOpening,expedition,rand,rockFace,rollerX,scenerySeam,snowSpur,sunsetMetre,trailLand,trailSeam,treeLine,localFeatures:()=>features,
  appearance:{get portrait(){return portrait},get mint(){return mint},get lowQuality(){return lowQuality},get pxh(){return pxh}}}))
}
// Avalanche country. All distances and openings use the collision features.
function makeSlide(){
 const geo=new T.BufferGeometry();
 attr(geo,'position',[-1,-1,0,3,-1,0,-1,3,0],3);
 const sheet=shader(`varying vec2 q;
 void main(){q=position.xy;gl_Position=vec4(q,0.,1.);}`,`
 varying vec2 q; uniform sampler2D grain;
 uniform float tm,nearby,hit,width,opacity;
 float n(vec2 p){return texture2D(grain,p/1024.).r-.5;}
 void main(){
  float edge=abs(q.x);
  float front=max(.84*edge-.32*q.y,-.78*q.y+.25*edge*edge);
  float depth=front-.895+.36*nearby+1.32*hit;
  if(depth<-.43)discard;
  vec2 p=q*vec2(6.*width,3.6);
  p*=1.+.22*sin(tm*1.3+edge*3.);
  p.y+=.52*cos(p.x*1.65+tm*1.48)-tm*1.73;
  p.x+=.46*sin(p.y*1.45+tm*.9)+tm*1.13;
  float bank=n(p*.98)+.55*n(p*2.14-tm*.42);
  vec2 flow=p+vec2(bank*.44,bank*.53);
  float plume=bank+.32*n(flow*4.6)+.21*n(flow*10.3+tm)+.13*n(flow*24.1)+.08*n(flow*56.);
  float mass=depth+.29*plume;
  float a=.76*smoothstep(-.12,.25,mass)+.23*smoothstep(-.34,.18,depth);
  float light=clamp(.67-.26*depth+plume*.49-.16*sin(p.y*2.4+bank*4.-tm*1.2),0.,1.);
  vec3 c=mix(vec3(.47,.66,.82),vec3(1.),light);
  gl_FragColor=vec4(c,a*opacity);
 }`,{grain:dust},{transparent:true,depthWrite:false,depthTest:false});
 const snow=new T.Mesh(geo,sheet);snow.frustumCulled=false;snow.renderOrder=3;
 const bits=new T.BufferGeometry(),spray=[];
 for(let i=0;i<(smallDevice?610:1030);i++)spray.push(i*.618034%1,i*.732051%1,i*.414214%1);
 attr(bits,'position',spray,3);
 const flakes=shader(`
 uniform float tm,nearby,hit,width,opacity,pixels;
 varying float alpha;
 void main(){
  float life=fract(position.y+tm*(.56+position.z*.74));
  float x=position.x*14.-7.;
  float side=smoothstep(.34,4.1,abs(x));
  float crest=.3+side*(.9+1.66*nearby)+hit*1.9;
  float z=2.33-1.69*nearby-side*4.5-hit*1.9;
  float y=crest*(position.z*.62+life*(2.6-2.72*life));
  vec3 p=vec3((x+life*sin(x*9.)*.9)*width,y,z-life*(1.1+position.z*3.5));
  vec4 v=modelViewMatrix*vec4(p,1.);
  gl_Position=projectionMatrix*v;
  gl_PointSize=clamp(pixels*(.013+.065*position.z)/max(1.,-v.z),1.,16.);
  alpha=opacity*sin(life*3.14159);
 }`,`varying float alpha;void main(){gl_FragColor=vec4(.93,.98,1.,alpha*(1.-smoothstep(.08,.5,length(gl_PointCoord-.5))));}`,
 {pixels:1},{transparent:true,depthWrite:false});
 for(const k of ['tm','nearby','hit','width','opacity'])sheet.uniforms[k]=flakes.uniforms[k]={value:0};
 const sprayCloud=new T.Points(bits,flakes);sprayCloud.frustumCulled=false;sprayCloud.renderOrder=4;snow.add(sprayCloud);
 // Roll the two lateral fronts through the trees in world space. Ground
 // occlusion and parallax distinguish the avalanche from lens snow. Reserve
 // the centre for the next gate and the rider, even on a hard edge.
 const rims=new T.BufferGeometry(),verts=[];
 for(const side of [-1,1])for(let i=1;i<=4;i++)
  for(const [x,y] of [[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])verts.push(x,y,side*i);
 attr(rims,'position',verts,3);
 const rolls=shader(`
 uniform float tm,nearby,width;
 varying vec2 uvRim;varying vec3 motion;varying vec2 viewX;
 void main(){
  float id=abs(position.z),side=sign(position.z);
  float life=fract(.41*tm+.25*id+.07*side);
  float range=life*(6.+nearby*3.)+.34;
  float surge=.5+.5*sin(tm*1.63+id*.71+side*1.57);
  float radius=(1.42+life*1.69+nearby*.9)*(.91+.53*surge);
  float offset=(3.74+range*.65-nearby-.34*surge)*width;
  vec3 centre=vec3(side*offset,.21+radius*.16,-range);
  vec4 v=modelViewMatrix*vec4(centre,1.);
  v.xy+=position.xy*radius*vec2(1.32*width,1.);
  gl_Position=projectionMatrix*v;
  uvRim=position.xy;
  motion=vec3(position.z*9.63,life,sin(life*3.14159));
  viewX=gl_Position.xw;
 }`,`
 uniform float tm,nearby,opacity;uniform sampler2D grain;
 varying vec2 uvRim;varying vec3 motion;varying vec2 viewX;
 float drift(vec2 q){return texture2D(grain,q/1024.).r-.5;}
 void main(){
  float x=abs(viewX.x/max(viewX.y,.01));
  float r=dot(uvRim,uvRim);
  if(x<.24||r>1.05)discard;
  vec2 p=uvRim*3.6+vec2(motion.x,-motion.y*4.);
  float n=drift(p)+.5*drift(p*2.53+.67*tm);
  n+=.27*drift(p*6.8+n)+.16*drift(p*15.7-tm);
  float a=1.-smoothstep(.13,1.,r+.41*n);
  a*=smoothstep(.25,.69,x)*motion.z*opacity*(.76+.2*nearby);
  float light=clamp(.54+.31*uvRim.y+.52*n+.19*r,0.,1.);
  gl_FragColor=vec4(mix(vec3(.40,.56,.74),vec3(.99,1.,1.),light),a);
 }`,{grain:dust},{transparent:true,depthWrite:false});
 for(const k of ['tm','nearby','width','opacity'])rolls.uniforms[k]=sheet.uniforms[k];
 const bank=new T.Mesh(rims,rolls);bank.frustumCulled=false;bank.renderOrder=2;snow.add(bank);
 scene.add(snow);return snow
}
// One pack and one pair of wings per scene, shared across runs.
let escapeRig;
function makeEscape(){
 const pack=[],wings=new T.Group(),snow=makeSlide();
 scene.add(wings);
 for(const side of [-1,1]){
  const {root:group,plume,legs}=animalRig(scene,'wolf',side>0?1:.78),wing=new Batch();
  pack.push({group,plume,legs,side,shadow:contactPatch(scene,.61,1.43)});
  const ice=col(0x40fff3),blue=col(0x148fd5);
  for(let j=0;j<7;j++){
   const u=j/7,v=u+1/7;
   const pt=k=>[side*(.17+1.04*k),1+.63*k,.24-.65*k];
   const tip=[side*(1.35+2.04*v),1.15+1.19*v,1.65-1.8*v];
   const mid=[side*(1.28+1.76*u),1.04+1.09*u,1.59-1.8*u];
   wing.q(pt(u),pt(v),tip,mid,dim(blue,.52+v*.54));
   wing.q(mid,tip,pt(v),mid,dim(ice,.44+.57*u));
   wing.tube(pt(v),tip,.059,white,true)
  }
  wing.tube([side*.16,1,.24],[side*1.21,1.63,-.41],.149,navy,true);
  wing.tube([side*1.21,1.63,-.41],[side*3.39,2.34,-.15],.098,ice,true);
  wing.build(geoMat,wings);

 }
 return {pack,wings,snow}
}
// One reusable airframe. Assemble it only on the first call for help.
function makeRescueFlight(){
 const group=new T.Group(),hull=new Batch(),blades=new Batch(),tail=new Batch();
 const fire=col(0xff4721),lemon=col(0xffcd45),glass=col(0x163859);
 oval(hull,0,0,0,2.34,1.18,1.13,0,fire);
 oval(hull,1.06,.18,0,1.36,.89,1.06,-.16,glass);
 oval(hull,-.38,.97,0,1.01,.4,.7,0,white);
 hull.box(0,1.18,0,.2,.52,.2,steel);
 hull.tube([-1,0,0],[-6.1,.86,0],.56,fire,true);
 hull.tube([-5.86,.68,0],[-6.29,2.08,0],.58,lemon,true);
 hull.box(-5.37,.78,0,.56,.1,2.76,white);
 for(const sign of [-1,1]){
  const side=sign*1.14;
  hull.box(-.98,-.52,side,1.08,1.12,.05,fire);
  hull.box(-.98,-.09,side*1.03,.9,.28,.04,white);
  hull.box(-.98,-.4,side*1.03,.28,.9,.04,white);
  hull.box(.19,.05,side,.7,.64,.06,glass);
  hull.box(.19,.58,side*1.01,.66,.09,.04,steel);
  hull.tube([-1.8,-1.57,side],[1.69,-1.57,side],.115,navy,true);
  hull.tube([1.69,-1.57,side],[2,-1.34,side],.115,navy,true);
  for(const x of [-.98,.98])hull.tube([x,-.8,side*.63],[x,-1.57,side],.12,steel,true);
  for(const [dx,dz] of [[sign,0],[0,sign]]){
   blades.tube([0,0,0],[dx*5.45,0,dz*5.45],.22,navy,true);
   blades.tube([dx*5.45,0,dz*5.45],[dx*5.84,0,dz*5.84],.22,lemon,true)
  }
 }
 tail.box(0,-.84,0,.1,1.68,.08,navy);tail.box(0,-.05,0,1.68,.1,.08,navy);
 hull.build(geoMat,group);
 const main=blades.build(geoMat,group),fin=tail.build(geoMat,group);
 main.position.y=1.72;fin.position.set(-6.09,1.28,.23);scene.add(group);
 return {group,main,fin}
}
function rescueFlyby(s,active){
 const t=s.rescueAge,visible=active&&t>=0&&t<3;
 if(visible&&!escapeRig.flight)escapeRig.flight=makeRescueFlight();
 if(!escapeRig.flight)return;
 const {group,main,fin}=escapeRig.flight;
 group.visible=visible;if(!visible)return;
 // Sweep over the trail, bank toward the valley and climb out of frame.
 const p=t-1.35,lift=p*p,d=s.d+14+4*lift;
 group.position.set(s.x+12*p+8*p*lift,heightAt(d)+5.6+3.2*lift,-d);
 group.rotation.set(.08,-.39*p,-.06+.12*p);
 main.rotation.y=t*32;fin.rotation.z=-t*46
}
// A short visual coda only. The simulation, distance and replay stop on impact.
const lastHitSeconds=1.08;
function lastHitPose(s,elapsed){
 const phase=Math.min(elapsed,.52);
 // Keep the fallen mesh on the approach side of solid scenery. This is
 // visual recoil only. Both the result and the next push-off use the hit metre.
 const barrier=features.some(f=>abs(f.d-s.d)<.5&&(f.kind==='bend'||f.kind==='wall'||f.kind==='tree'));
 const d=barrier?s.d-1.65*smooth(0,.42,phase):s.d;
 return {...s,d,t:s.t+elapsed,fall:1.38-phase*.72,speed:s.speed*Math.exp(-6*phase),
  jolt:Math.max(0,1-5*phase),boostFX:0}
}
function animateEscape(s,ready){
 const active=!ready&&matchType==='adventure'&&s.gap!=null&&mode!=='help'&&mode!=='finish';
 if(!escapeRig){if(!active)return;escapeRig=makeEscape()}
 const {pack,wings,snow}=escapeRig,fade=clamp((s.t-s.exitAt)/1.15);
 const hunt=active&&(s.hunt||(fade<1?s.retreat:'')),exit=s.hunt?0:fade;
 rescueFlyby(s,active);
 const wash=active&&s.rescueAge<1.55;
 wings.visible=!!(active&&s.glide&&!s.eagle);snow.visible=hunt==='slide'||wash;
 if(wings.visible){
  wings.position.set(s.x,heightAt(s.d)+s.loft,-s.d);
  wings.rotation.set(.045*Math.sin(s.t*6),-s.yaw,-s.yaw*.76);
  wings.scale.x=(portrait?.58:1)*(.2+.8*smooth(0,.36,Math.min(4.4-s.glide,s.glide)))
 }
 if(snow.visible){
  const u=snow.material.uniforms,hit=s.fall&&s.gap<=0?1:0;
  snow.position.set(s.x,heightAt(s.d),-s.d);
  snow.rotation.x=Math.atan(slopeAt(s.d));
  u.tm.value=s.t%512;u.nearby.value=1-clamp(s.gap/36);
  u.hit.value=hit*(1-smooth(.07,.72,exit));
  u.width.value=clamp(cam.aspect/1.54,.36,1);
  u.opacity.value=(1-smooth(hit?.24:0,1,exit))*(s.hunt?smooth(0,.36,10.5-s.huntTime):1);
  if(wash){
   u.tm.value=s.rescueAge;u.nearby.value=.82;
   u.hit.value=.59*smooth(.94,0,s.rescueAge);
   u.opacity.value=.78*smooth(1.55,.2,s.rescueAge)
  }
  snow.children[0].material.uniforms.pixels.value=pxh
 }
 const incoming=active&&!hunt&&s.howlStage===journeyStage(s.d)?pursuitStart(s.howlStage)-legAt(s.d):Infinity;
 const approach=incoming>0&&incoming<43;
 for(const {group,legs,plume,side,shadow} of pack){
  shadow.visible=group.visible=hunt==='wolf'||approach;if(!group.visible)continue;
  const gait=(s.t+(s.freeze||0))*15+side,close=1-clamp(s.gap/36);
  const closing=approach?smooth(0,43,incoming):0;
  const x=s.x+side*(closing*10+(portrait?1.28:2.55)*(1.12-.43*close)+exit*exit*9);
  const d=s.d+closing*19-1.06+close*1.43+side*.42-exit*2.4+.28*Math.cos(gait*.18);
  shadow.position.set(x,heightAt(d)+.048,-d);shadow.rotation.set(Math.atan(slopeAt(d)),side*.29,0);
  group.scale.setScalar(.87*(approach?smooth(43,32,incoming):1));
  group.position.set(x,heightAt(d)+.038+.155*(1+Math.cos(gait)), -d);
  group.rotation.order='YXZ';group.rotation.set(0,PI/2+side*(.32-exit),-.11+.125*Math.sin(gait));
  plume.rotation.z=.23*Math.sin(gait+.55);plume.rotation.y=.22*Math.cos(gait);
  for(const {paw,k,front} of legs)paw.rotation.z=.83*front*Math.cos(gait+.37*k)+.14*front
 }
}

// Terrain is continuous at sector boundaries. Only the exposed side drops
// away on the ridge. The lake and the forest use different shore profiles.
// Sign symbols stay visible from the last required bend. The cliff is only
// on the right-hand track, leaving a continuous snow shelf on the left.
// Shared by the helicopter and forest turnoff. The white cross stays
// readable through snow glare, and the handle distinguishes it from a gate.
function aidCase(gold=false){
 const b=new Batch(),red=col(gold?0xffbf21:0xff3848),bright=col(gold?0xffed81:0xff7681);
 b.box(0,-.62,0,1.65,1.26,.84,navy);
 b.box(0,-.56,0,1.53,1.14,.91,red);
 for(const k of [-1,1]){
  b.box(k*.63,-.56,.46,.10,1.14,.05,bright);
  b.box(k*.32,.61,0,.11,.19,.16,navy)
 }
 b.box(0,.78,0,.75,.11,.16,navy);
 if(gold){
  b.q([-.43,0,.49],[0,.43,.49],[.43,0,.49],[0,-.43,.49],navy);return b
 }
 b.box(0,-.135,.49,.90,.27,.04,white);
 b.box(0,-.45,.50,.27,.90,.04,white);
 return b
}
