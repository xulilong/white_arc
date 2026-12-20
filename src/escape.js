let wayside,buildGuest,moveGuest,moveTrailGuest,alpineVista,moveVista,buildEpisode,moveEpisode;
function installTrailArt(factory){
 ({wayside,buildGuest,moveGuest,moveTrailGuest,alpineVista,moveVista,buildEpisode,moveEpisode}=factory({T,Batch,geoMat,sculptHead,oval,joint,profileMesh,contactPatch,animalRig,runningRig,
  col,dim,snowWhite,white,navy,steel,amber,PI,TWO,mix,smooth,sg,abs,clamp,wildlife,
  snowHash,centerAt,heightAt,halfAt,slopeAt,legAt,chalet,crossingDeck,guestCount,guestPose,attr,sightMarks,sightLane,vapourMat,snowMat,swellHeight,journeyStage,jetTime,episodePos,fractureRate,classCount,quietSlope,
  appearance:{get mint(){return mint},get lowQuality(){return lowQuality},get pxh(){return pxh}}}))
}
// Avalanche country. All distances and openings use the collision features.
function wildArt(b,group,f,emit,trees){
 if(f.kind==='paw'||f.kind==='lake')return wildTrack(b,group,f,emit);
 const {x,d,r,kind,side}=f,y=heightAt(d),z=-d,w=halfAt(d);
 const cyan=col(0x35fff1),red=col(0xff4a22),orange=col(0xffac39);
 const paint=(x,n)=>[x,heightAt(n)+.053,-n];
 if(kind==='split'){
  for(const a of [-1,1]){
   const m=x+a*(r+.36);
   b.box(m,y-.12,z,.76,3.7,.74,navy);
   for(let j=0;j<4;j++)b.box(m,y+.86*j,z,.79,.5,.77,orange);
   emit(m,y+3.6,z,4.1,orange);
   for(let n=d-19;n<d;n+=3)b.q(paint(m,n),paint(m+.22,n),paint(m+.22,n+1.8),paint(m,n+1.8),orange)
  }
  b.box(x,y+3.35,z,2*r+1.52,.32,.68,orange);
  for(let k=0;k<12;k++){
   const p=i=>[x+.75*Math.cos(i*PI/6),y+1.74+.75*Math.sin(i*PI/6),z];
   b.tube(p(k),p(k+1),.23,orange,true)
  }
  return
 }
 if(kind==='ring'){
  const rim=[cyan,col(0xff78d7),col(0xffdc47)][f.n];
  const pt=(j,k=0)=>[x+(r+k)*Math.cos(j*PI/18),y+f.y+(r+k)*Math.sin(j*PI/18),z];
  for(let j=0;j<36;j++){
   b.tube(pt(j),pt(j+1),.32,rim,true);
   b.tube(pt(j,-.11),pt(j+1,-.11),.083,white);
   if(j%3===0)emit(...pt(j),3.6,rim);
   if(j%9<6)b.tube(pt(j,.36),pt(j+1,.36),.09,rim)
  }
  return
 }
 if(kind==='bend'||kind==='wall'){
  const gate=kind==='bend',tone=!gate?cyan:side<0?cyan:orange;
  for(const dir of [-1,1]){
   const m=x+dir*r,end=centerAt(d)+dir*(w+.9);
   // A low race fence leaves the exit visible, even under the low camera.
   if(gate&&!f.warmup){
    const n=Math.ceil(abs(end-m)/2.65);
    for(let j=0;j<n;j++){
     const pt=(k,h)=>[mix(m,end,k/n),y+h,z-.19*k];
     b.tube(pt(j,0),pt(j,.96),.073,navy,true);
     b.tube(pt(j,.92),pt(j+1,.92),.052,tone,true);
     b.tube(pt(j,.18),pt(j+1,.18),.039,steel);
     b.q(pt(j,.43),pt(j+1,.43),pt(j+1,.79),pt(j,.79),j%2?steel:navy);
     for(let k=1;k<=3;k++)b.tube(pt(j+k*.24,.54),pt(j+k*.24+.08,.73),.083,tone)
    }
   }
   for(let i=0;!gate&&i<abs(end-m);i+=1.65){
    const a=m+i*dir,h=4.92+.54*Math.sin(i*4+d),t=a+dir*1.64;
    const tip=[a+dir*.22,y+h,z-.32],base=[a,y-.22,z],front=[t,y-.22,z],edge=[t,y+h*.55,z-.02];
    b.q(base,tip,edge,front,col(0x315977));b.q(base,tip,edge,edge,col(0x518ab2));
    b.q(tip,[t,y+h*.55+.24,z-.5],edge,tip,snowWhite);
    b.q(tip,[a,y+h*.91,z-1.4],[t,y+h*.55+.24,z-.5],edge,white);
    b.tube([a,y+.65,z+.11],[t,y+.65,z+.11],.17,tone)
   }
   // Fabric streamers sit outside the opening and leave eye level clear.
   const h=gate?2.58:3.72,p=m+dir*.54;
   b.tube([m,y-.06,z],[m,y+h,z],.104,navy,true);
   b.tube([m,y+.05,z],[m,y+.83,z],.129,tone,true);
   b.q([m,y+h,z],[m+dir*1.13,y+h-.1,z-.17],[m+dir*.975,y+h-1.33,z-.14],[m,y+h-1.15,z],navy);
   b.tube([m,y+h,z],[m+dir*1.13,y+h-.1,z-.17],.085,tone,true);
   for(const k of [-1,1]){
    const face=gate?side:-dir;
    b.tube([p+face*.21,y+h-.65,z+.036],[p-face*.17,y+h-.65+k*.354,z+.036],.122,tone,true)
   }
   emit(m,y+h,z,3.26,tone)
  }
  if(gate){
   for(let n=d-f.span+1;n<d;n++){
    const l=centerAt(n),m=centerAt(n+1);
    for(const k of [-1,1]){
     if((d-n)%6<4)b.q(paint(l+k*.18,n),paint(l+k*.32,n),paint(m+k*.32,n+1),paint(m+k*.18,n+1),tone);
     if((d-n)%9===0)b.q(paint(l+k*.88,n),paint(l+k*.88,n+.28),paint(m,n+1.16),paint(m,n+.85),tone)
    }
   }
  }
  return
 }
 if(kind==='ball'){
  const ball=new Batch();
  const point=(j,i)=>{
   const t=i*PI/11,a=j*TWO/23,co=Math.cos(a),si=Math.sin(a);
   const scale=r*(1+.052*Math.sin(6*a+3*t)*Math.sin(t)+.048*Math.sin(7*t+co*2));
   return [co*Math.sin(t)*scale,Math.cos(t)*scale,si*Math.sin(t)*scale]
  };
  for(let j=0;j<23;j++)for(let i=0;i<11;i++){
   const tone=dim(snowWhite,.833+.095*Math.cos(i*2.4)+.076*Math.cos(i*.9+j*1.48));
   ball.q(point(j,i),point(j+1,i),point(j+1,i+1),point(j,i+1),tone,-2,-2)
  }
  const root=ball.build(geoMat,group);
  for(let i=-w;i<w;i+=2)for(const e of [-1,1]){
   b.q(paint(i,d+e*r),paint(i+1,d+e*r),paint(i+1.34,d+e*r+.35),paint(i+.34,d+e*r+.35),orange)
  }
  wildlife.push({root,f});return
 }
 // A red stop line spans the entire piste. The rock chute is 9 m beyond it.
 const n=d-9,h=heightAt(n),stones=[],signal=[];
 rockFace(b,trees,d-24,d+24,l=>centerAt(l)+side*(halfAt(l)+1.3),side,false,emit);
 for(const color of [red,cyan]){
  const light=new Batch();
  for(let i=-w;i<w;i+=1.4){
   light.q(paint(i,n),paint(i+1.4,n),paint(i+1.4,n+.78),paint(i,n+.78),color);
   light.q(paint(i,n-.15),paint(i+.7,n-.15),paint(i+.22,n-.88),paint(i-.48,n-.88),navy)
  }
  for(const dir of [-1,1]){
   const m=dir*(w-1);
   light.box(m,h,-n,.29,5,.29,color);
   light.box(m,h+2.42,-n,2.36,2.36,.3,navy);
   light.box(m,h+2.59,-n+.1,2.03,2.03,.25,color);
   for(const a of [-1,1])light.tube([m+a*.7,h+(color===red?3.61:3.04),-n+.28],[m,h+(color===red?3.61:4.02),-n+.28],.26,navy)
  }
  const mesh=light.build(geoMat,group);mesh.visible=false;signal.push(mesh)
 }
 for(let i=0;i<10;i++){
  const r=i%3===0?1.96:i%3===1?.72:1.14,rock=new Batch();
  for(let j=0;j<7;j++){
   const pt=(k,h,l)=>[Math.cos(k*TWO/7)*l,h+.14*Math.sin(k*8),Math.sin(k*TWO/7)*l];
   const a=pt(j,-.55,.89),c=pt(j+1,-.55,.89),v=pt(j,.41,1),q=pt(j+1,.41,1);
   rock.q(a,c,q,v,dim(steel,.89+.24*Math.cos(j*3)),-1,-1);
   rock.q(v,q,[.2,1,.06],v,j%3===2?snowWhite:dim(steel,1.08+j*.09),-1,-1);
   rock.q(a,c,[0,-1,0],a,navy)
  }
  const stone=rock.build(geoMat,group);stone.scale.set(r,r,r*.92);stone.visible=false;stones.push(stone)
 }
 wildlife.push({f,stones,signal})
}
function moveWild(entry,s){
 const {f,root,stones,signal}=entry;
 if(!stones&&f.kind!=='ball')return moveEncounter(entry,s);
 if(f.kind==='ball'){
  const x=rollerX(f,s.t);
  root.position.set(x,heightAt(f.d)+f.r,-f.d);root.rotation.z=-x/f.r;return
 }
 const live=s.rockD===f.d,open=s.rockDone>=f.d||live&&!s.wave;
 signal[0].visible=!open;signal[1].visible=open;
 for(let i=0;i<stones.length;i++){
  const rock=stones[i],r=rock.scale.x;
  const t=(s.t*(.41+i%3*.063)+i*.383)%1;
  // Drain moving rocks through the far edge before the signal changes.
  rock.visible=live&&s.wave>0&&s.wave>(1-t)/(.41+i%3*.063);
  if(!rock.visible)continue;
  const x=f.side*(1-2*t)*(halfAt(f.d)+4),n=f.d+i%5*1.8;
  const lift=12*(1-smooth(0,.25,t))+abs(Math.sin((t-.25)*12.57))*(1-t)*3.8;
  rock.position.set(x,heightAt(n)+r*.88+lift,-n);rock.rotation.set(t*6+i,2*t,-x/r)
 }
}

// Fine windblown powder at the lens and a sloped, three-dimensional
// moving front of spindrift share the same clock, pressure and fade.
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
function shoreWeight(d,zone){
 const seam=scenerySeam(d);
 const match=k=>+(k===zone||zone===3&&k===9||zone===4&&k===10);
 return mix(match(trailLand(seam-1)),match(trailLand(seam)),smooth(-52,52,d-seam))
}
function wildBanks(b,trees,from,to,emit,group){
 for(let n=from;n<to;n+=20){
  const zone=trailLand(n+10),forest=shoreWeight(n+10,3),lake=shoreWeight(n+10,4);
  if(zone>=6&&!quietSlope(n)&&!expedition(n+10))wayside(b,group,n,zone,emit);
  for(const side of [-1,1]){
   const edge=d=>centerAt(d)+side*halfAt(d);
   if((zone===2||zone===5||zone===8||zone===11)&&!quietSlope(n)&&!expedition(n+10)){
    const open=zone===11||side===(zone===2?1:zone===5?-1:0);
    rockFace(b,trees,n,n+20,edge,side,open,emit);
    if(open){
     for(let k=n;k<n+20;k+=5){
      const pt=d=>[edge(d),heightAt(d)+.83,-d];
      b.box(edge(k),heightAt(k),-k,.16,1,.16,navy);
      b.tube(pt(k),pt(k+5),.067,amber,true)
     }
    }
   }else{
    if((zone===0||zone===1||zone===3)&&!quietSlope(n)&&!expedition(n+10))snowSpur(b,n,n+20,side,true);
    // Follow the intervening piste samples, including the concave
    // edges of sharp S turns. An old 20 m chord left black cracks here.
    const pt=(k,h)=>{
     const shore=shoreWeight(k,4),u=Math.min(1,h/10);
     const drift=u*(.92*Math.sin(.16*k+side)+.46*Math.cos(.115*k+.76*h))
      +smooth(0,3,h)*(.38+.31*Math.sin(.71*k+side)+.16*Math.cos(.82*k-.51*h));
     const hill=(h*.23+drift)*smooth(0,35,abs(k-trailSeam(k)));
     const roll=u*shore*(.54+.36*Math.sin(.086*k+side)+.19*Math.cos(.196*k+.45*h))*smooth(46,10,h);
     const basin=basinOpening(k)*smooth(0,25,h);
     const base=heightAt(k)+(1-shore)*hill-.052-.19*shore*u+roll-basin*(16+h*.24);
     const shelf=side>0&&k>25&&k<55?smooth(0,3,h)*smooth(20,12,h)*smooth(25,35,k)*smooth(55,46,k):0;
     return [edge(k)+side*h,shelf?mix(base,heightAt(42)+.88,shelf):base,-k]
    };
    for(let j=n;j<n+20;j++){
     const near=pt(j,0),next=pt(j+1,0);
     near[1]+=.051;next[1]+=.051;
     const tone=dim(col(0xa8c6e3),.94+.046*Math.sin(.18*j+side));
     // Connect every one-metre sample to the same four-metre strip.
     // Two independent edge curves used to expose slivers of the sky.
     const k=n+4*Math.floor((j-n)/4),a=pt(k,3),c=pt(k+4,3);
     const at=d=>[mix(a[0],c[0],(d-k)/4),mix(a[1],c[1],(d-k)/4),-d];
     b.q(near,next,at(j+1),at(j),tone,-2,-2)
    }
    for(let j=n;j<n+20;j+=4){
     const tint=.92;
     for(const [a,c] of [[3,11],[11,27],[27,95]]){
      const water=shoreWeight(j,4)*smooth(2,21,a);
      const ice=col(0x658da9),land=col(0x96b0ce);
      b.q(pt(j,a),pt(j+4,a),pt(j+4,c),pt(j,c),land.map((v,i)=>mix(v*tint,ice[i],water)),-2,-2)
     }
    }
    if(zone<6&&lake<.34&&!quietSlope(n)&&!(n>=20&&n<=40&&side>0)){
     for(let j=0;j<2;j++){
      const d=n+5+j*10+3.35*Math.sin(n+j*16.16+side),u=2.42+1.11*Math.cos(.82*d);
      const [x,y]=pt(d,u);
      treeLine(b,trees,x,y,d,side,(n+7*j)*side)
     }
    }
    for(let i=0;i<(zone===6?3:zone===7?1:zone===9?5:zone===10?2:Math.round(9+8*forest-6*lake));i++){
     const d=n+20*rand(),u=rand(),clearing=side>0&&d>28&&d<51;
     const away=38*lake+(zone===6||zone===7?17:zone===9?8:clearing?16:1.1)+u**1.88*30;
     const [x,ground]=pt(d,away),y=ground-.82;
     const scale=rand(),h=(4.1+scale*14.8+5*forest)*(.74+.26*smooth(1,11,away))*(1-.76*basinOpening(d));
     const k=Math.floor(rand()*4),w=h*(.225+.051*Math.sin(d*.91+k));
     const slant=.024*h*Math.sin(.31*d),az=d*.45+k;
     for(const v of [0,1]){
      const a=az+v*PI/2,r=w*Math.cos(a),t=w*Math.sin(a);
      const tint=dim(snowWhite,.71+.32*rand());
      trees.q([x-r,y,-d-t],[x+r,y,-d+t],[x+r+slant,y+h,-d+t],[x-r+slant,y+h,-d-t],tint,k*.25+.002,k*.25+.248)
     }
    }
   }
   if(quietSlope(n)){
    // Isolated clumps of spruce on the near shore. Keep the sun and
    // the railway in view. Placement is stable on a replay or a return trip.
    const a=snowHash(n,side+81);
    if(lake>.63&&a%5<2&&abs(sunsetMetre(n)-1717)>45){
     for(let i=0;i<3;i++){
      const d=n+3+i*5,x=edge(d)+side*(8+(a>>>(6*i))%17),y=heightAt(d)-.41;
      const h=4.6+((a>>>(5*i))%9)*.88,w=h*.216;
      for(const v of [-1,1])trees.q([x-w,y,-d+w*v*.62],[x+w,y,-d-w*v*.62],[x+w,y+h,-d-w*v*.62],[x-w,y+h,-d+w*v*.62],dim(snowWhite,.88+.045*i),i*.25+.002,i*.25+.248)
     }
    }
    // Trade the fluorescent boundary stakes for a few timber trail posts.
    if(n%40===0){
     const x=edge(n),y=heightAt(n);
     b.box(x,y,-n,.19,1.25,.18,col(0x845847));b.box(x,y+1.14,-n,.23,.16,.23,snowWhite)
    }
    continue
   }
   for(let k=n;k<n+20;k+=10){
    const x=edge(k),y=heightAt(k);
    b.box(x,y,-k,.087,1.08,.087,navy);b.box(x,y+.9,-k,.15,.22,.15,mint);emit(x,y+1,-k,1.9,mint)
   }
  }
 }
}
function ravine(b,f,emit){
 const start=f.d,end=start+f.chasm;
 // The slab ends at the exact physics lip, with broken rock and bands
 // of blue ice underneath. The bypass on the left keeps its whole width.
 for(const d of [start,end]){
  const y=heightAt(d),side=d===end?-1:1;
  const left=f.branch?2:centerAt(d)-halfAt(d),right=centerAt(d)+halfAt(d);
  const n=Math.ceil((right-left)/.77);
  const profile=i=>{
   const x=mix(left,right,i/n),k=.5+.28*Math.sin(x*.92+d)+.22*Math.cos(4.6*x-.51*d);
   const bed=2.81+.39*Math.cos(.61*x+d)+.27*Math.sin(x+1.56*d)+.25*k;
   const shelf=.6+.67*k+.32*Math.cos(4.64*x);
   const at=(h,u)=>[x,y-h,-d-side*u];
   return [at(-.016,0),at(.18+.18*k,.068),at(shelf,-.18),
    at(bed,.53*k),at(bed+.08+.31*k,.12+.76*k),at(7.2+k*3,-.8),at(35,.7)]
  };
  let prior=profile(0);
  const snow=col(0xa8c5dc),ice=col(0x6993ae);
  for(let i=1;i<=n;i++){
   const row=profile(i);
   for(let j=1;j<row.length;j++){
    const cap=j===1||j===4&&Math.sin(i*.4+d)>.28;
    const c=j===1?snow:cap||j===2?ice:steel;
    b.q(prior[j-1],row[j-1],row[j],prior[j],dim(c,.89+.11*Math.sin(i*8+j)),cap?-2:-1,cap?-2:-1)
   }
   if(i%4===2){
    const x=(prior[0][0]+row[0][0])*.5;
    b.box(x,y+.012,-d+side*.21,.69,.016,.23,d===end?mint:amber);
    if(d===end)emit(x,y,-d,1.7,mint)
   }
   prior=row
  }
 }
 if(f.branch){
  // Expose the rock under the snow on the route around the jump.
  for(let d=start;d<end;d++){
   const at=(k,h)=>[2+.13*Math.sin(2.3*k)*smooth(0,2,h),heightAt(k)-h,-k];
   for(const [a,c] of [[0,.24],[.24,4],[4,34]]){
    const t=a?-1:-2;
    b.q(at(d,a),at(d+1,a),at(d+1,c),at(d,c),a?steel:snowWhite,t,t)
   }
  }
 }
 b.box(0,heightAt(end)-30,-(start+end)/2,40,1,f.chasm,navy)
}
function wildTrack(b,group,f,emit){
 const {x,d,r}=f;
 if(f.kind==='paw'){
  const a=new Batch();
  const pad=(u,v,w)=>oval(b,x+u,heightAt(d+v)+.1,-d-v,w,.052,w*.91,0,col(0xffb222));
  pad(0,-.53,1.16);for(let i=-1.5;i<=1.5;i++)pad(i*.76,1.32-.36*abs(i),.36);
  if(!f.n){
   wildlife.push({f,...animalRig(group,'fox')})
  }
  return
 }
 const ice=new Batch(),pt=(u,v,h=.063)=>[x+u,heightAt(d+v)+h,-d-v];
 const red=col(0xff4327),water=col(0x092236);
 for(let j=0;j<7;j++)b.q(pt(-r,j),pt(r,j),pt(r,j+1),pt(-r,j+1),water);
 const count=Math.ceil(r*2.3);
 for(let j=0;j<count;j++){
  const a=mix(-r,r,j/count),c=mix(-r,r,(j+1)/count);
  const serrated=.54+.32*Math.sin(j*3.4);
  const slab=[pt(a,0),pt(c,.16),pt(c-.02,serrated+2),pt(a+.09,2.24+.39*Math.cos(j))];
  ice.q(...slab,dim(col(0x6097ac),.85+.21*Math.sin(j*6.9)));
  ice.q(pt(a+.098,2.47),pt(c,2.41+serrated),pt(c,6.76),pt(a,7),dim(col(0x406d89),.84+.19*Math.sin(j*2.9)));
  for(let k=0;k<6;k++){
   const point=i=>pt(a+.26*Math.sin(i*7+j),i+.07,.108);
   ice.tube(point(k),point(k+1),.061,white,true)
  }
  for(const v of [0,7])b.q(pt(a,v-.41,.09),pt(c,v-.41,.09),pt(c+.2,v,.09),pt(a+.2,v,.09),j%2?red:white)
 }
 for(const s of [-1,1]){
  const X=x+s*r;
  for(const v of [0,7]){
   const y=heightAt(d+v),z=-d-v;
   b.box(X,y-.08,z,.121,1.72,.121,red);
   for(let j=0;j<3;j++)b.box(X,y+.21+j*.39,z,.129,.19,.129,white);
   b.q([X,y+1.58,z],[X-s*.88,y+1.38,z-.21],[X,y+.93,z],[X,y+.93,z],red);
   emit(X,y+1.62,z,3.21,[1,.087,.018])
  }
  for(let j=0;j<7;j++)b.tube(pt(s*r,j,.13),pt(s*r,j+1,.13),.125,j%2?white:red,true)
 }
 // Put the chevrons in the actual safe lane, clear of the red strip.
 const sign=sg(centerAt(d)-x)||-f.side,safe=x+sign*(r+1.83);
 for(let j=0;j<3;j++)for(const s of [-1,1]){
  const v=-13+j*4;
  b.tube(pt(safe-x+s*.84,v,.073),pt(safe-x,v+1.07,.073),.235,col(0x1ce4b4),true)
 }
 const root=ice.build(geoMat,group);wildlife.push({f,root})
}
function airDelivery(group,f){
 const body=new Batch(),silk=new Batch(),gold=col(0xffbc40);
 if(f.drop){
  oval(body,0,0,0,3.9,.76,.88,0,white);
  oval(body,2,.56,0,1.23,.48,.66,-.14,navy);
  body.box(-.14,-.12,0,1.96,.23,10.9,gold);body.box(-3,.12,0,1.45,.18,4.5,gold);
  body.q([-3,.1,0],[-3.84,2.27,0],[-2.93,2.27,0],[-1.75,.16,0],gold);
  for(const k of [-1,1]){
   oval(body,.58,-.46,k*2.85,1.19,.51,.5,0,steel);
   body.box(1.56,-.61,k*2.85,.43,.26,.88,gold)
  }
  silk.box(0,0,0,1.5,1.2,1.48,navy);silk.box(0,.26,0,1.52,.38,1.5,gold);
  for(let j=0;j<16;j++){
   const rim=(i,t)=>[Math.cos(i*PI/8)*2.7*t,6.1-1.6*t*t,Math.sin(i*PI/8)*2.7*t];
   silk.q(rim(j,1),rim(j+1,1),rim(j+1,.58),rim(j,.58),j%2?white:gold);
   silk.q(rim(j,.58),rim(j+1,.58),rim(j,0),rim(j,0),j%2?white:gold);
   if(!(j%2))silk.tube(rim(j,1),[0,.85,0],.047,white,true)
  }
  wildlife.push({f,root:body.build(geoMat,group),chute:silk.build(geoMat,group)});return
 }
 const brown=col(0x62412e),tips=col(0x291e24);
 oval(body,0,0,0,.46,.54,1.15,0,brown);
 oval(body,0,.25,-.95,.4,.45,.48,0,white);oval(body,0,.19,-1.4,.25,.16,.33,0,gold);
 for(const side of [-1,1]){
  for(let j=0;j<9;j++){
   const p=k=>[side*(.23+.39*k),.52*Math.sin(k*.3),-.53+k*.05];
   const tip=k=>[side*(.68+.45*k),-.36*Math.cos(k*.52),1.72-k*.11];
   const a=p(j),c=p(j+1),l=tip(j),r=tip(j+1);
   body.q(a,c,r,l,dim(brown,1+.28*Math.sin(j*3)));body.q(l,r,[r[0]+side*.24,r[1]-.2,r[2]+.63],l,tips)
  }
  body.q([0,0,.63],[side*.42,0,.55],[side*.72,.09,2],[0,.16,2.1],white);
  body.tube([side*.22,0,0],[side*.27,-.87,.04],.098,gold,true)
 }
 wildlife.push({f,root:body.build(geoMat,group)})
}
function moveEncounter(entry,s){
 const {f,root,chute}=entry;
 const left=f.d-s.d;
 if(f.kind==='paw'){
  const p=clamp((17-left)/64),x=f.x*(1-2*p);
  root.visible=left> -69&&left<53;
  root.position.set(x,heightAt(f.d+64*p)+.25*abs(Math.sin(12*s.t)),-f.d-64*p);
  root.rotation.set(0,PI/2+.36*f.side,.08*Math.sin(12*s.t));root.scale.setScalar(1.35);runningRig(entry,12*s.t,.67);return
 }
 if(f.kind==='lake'){
  root.visible=left>11;root.position.y=.04+.034*clamp(1-left/32)*Math.sin(17*s.t);return
 }
 if(f.drop){
  const t=clamp((64-left)/49);
  root.visible=left>8&&left<85;chute.visible=left>15&&left<=64;
  root.position.set(f.x+f.side*((64-left)/49)*65,heightAt(f.d)+16,-f.d);
  root.scale.x=f.side;root.rotation.z=.08;chute.position.set(f.x,heightAt(f.d)+14*(1-t),-f.d);return
 }
 const carrying=s.eagle&&s.glide&&left<=0&&left>=-89;
 root.visible=!!carrying||left>=0;
 if(!root.visible)return;
 const p=clamp(left/30);
 root.position.set(carrying?s.x:f.x+f.side*10*p,carrying?heightAt(s.d)+s.loft+2.42:heightAt(f.d)+2.52+7*p,carrying?-s.d:-f.d);
 root.rotation.set(0,carrying?-s.yaw:p*.9*f.side,.12*Math.sin(5*s.t));
 root.scale.y=.96+.25*Math.sin(s.t*6);root.scale.x=portrait?.55:.86
}

// Sign symbols stay visible from the last required bend. The cliff is only
// on the right-hand track, leaving a continuous snow shelf on the left.
function passArt(b,trees,f,emit){
 const {d,x,kind}=f,h=heightAt(d),leaf=col(0x53ffbc),fire=col(0xff8625);
 function arch(n,c,r,t,colour){
  const y=heightAt(n);
  for(const k of [-1,1]){
   b.box(c+k*r,y-.3,-n,.35,t+.3,.43,navy);
   b.box(c+k*r,y+.4,-n+.22,.28,t*.65,.1,colour);
   emit(c+k*r,y+t,-n,3,colour)
  }
  b.box(c,y+t,-n,2*r+.4,.32,.5,colour)
 }
 if(kind==='personal'){
  const side=halfAt(d)-1.1,a=x-side;
  b.box(a,h,-d,.13,5,.13,white);
  b.q([a,h+5,-d],[a+3,h+4.28,-d],[a+2,h+3.8,-d],[a,h+3.4,-d],leaf);
  for(let k=0;k<16;k+=2)b.box(a+side*(k+.5)/8,h+.018,-d,side/8,.025,.17,leaf);
  emit(a,h+5,-d,4,leaf);return
 }
 if(kind==='arch'){
  // Split windsocks frame the landing. A lintel or floating marker here
  // intersects a fully loaded jump and hides the rider at the apex.
  for(const side of [-1,1]){
   const px=x+side*4.43;
   b.tube([px,h,-d],[px,h+5.66,-d],.137,navy,true);
   for(let j=0;j<3;j++){
    const point=(i,y)=>[px+side*i*.48,h+5.58-y-.11*i,-d-.18*i+.13*Math.sin(i*2)];
    b.q(point(j,0),point(j+1,0),point(j+1,.87-.16*j),point(j,1.03-.16*j),j===1?white:fire)
   }
   b.box(px,h+.11,-d,.22,1.5,.22,leaf);emit(px,h+1.65,-d,3,leaf)
  }
  return
 }
 for(const k of [-1,1]){
  const c=k<0?forestKit.x:6,y=h+4.5,t=k<0?leaf:fire;
  b.box(c+k*2.8,h,-d,.26,6.8,.28,steel);b.box(c,y,-d,6.2,3.32,.42,navy);b.box(c,y,-d+.23,6.2,.19,.08,t);
  const v=(u,l)=>[c+u,y+l,-d+.28];
  for(const dir of [-1,1])b.tube(v(k*2.5,1.63),v(k*.98,1.63+dir*.99),.39,t);
  if(k<0)for(let i=0;i<2;i++)b.q(v(-.25,.7+i*.89),v(1.94,.7+i*.89),v(.86,2.19+i*.8),v(.86,2.19+i*.8),t);
  else for(const dir of [-1,1])b.tube(v(-1.18,2.49),v(-1.18+dir*1.17,.72),.39,t);
  emit(c+k*2.5,y+1.61,-d+.35,3,t)
 }
 for(let n=d+52;n<d+167;n+=4){
  const a=j=>[2,heightAt(j)+.1,-j];
  b.tube(a(n),a(n+4),.28,fire,true);
  b.box(2,heightAt(n),-n,.12,.78,.12,steel)
 }
 for(const [n,c] of [[d+68,-2.1],[d+119,-3.6]]){
  arch(n,c,3.85,4.8,leaf);
  for(const k of [-1,1]){
   const a=c+4.45*k,y=heightAt(n);
   trees.q([a-2,y,-n],[a+2,y,-n],[a+2,y+11,-n],[a-2,y+11,-n],white,.002,.248)
  }
 }
}
// Shared by the helicopter and forest turnoff. The white cross stays
// readable through snow glare, and the handle distinguishes it from a gate.
function aidCase(){
 const b=new Batch(),red=col(0xff3848),bright=col(0xff7681);
 b.box(0,-.62,0,1.65,1.26,.84,navy);
 b.box(0,-.56,0,1.53,1.14,.91,red);
 for(const k of [-1,1]){
  b.box(k*.63,-.56,.46,.10,1.14,.05,bright);
  b.box(k*.32,.61,0,.11,.19,.16,navy)
 }
 b.box(0,.78,0,.75,.11,.16,navy);
 b.box(0,-.135,.49,.90,.27,.04,white);
 b.box(0,-.45,.50,.27,.90,.04,white);
 return b
}
function expeditionArt(b,group,f,emit){
 const base=f.d-77,fire=col(0xff5722),gold=col(0xffce43),teal=col(0x40faff),parts=[];
 const build=(batch,data)=>parts.push({root:batch.build(geoMat,group),...data});
 const ground=(x,p,y=.075)=>[x,heightAt(base+p)+y,-base-p];
 if(f.typeID===0){
  for(let p=0;p<165;p+=3){
   for(const x of [2.3,5.7])b.tube(ground(x,p),ground(x,p+3),.16,steel,true);
   b.tube(ground(1.35,p,.03),ground(6.65,p,.03),.22,navy,true)
  }
  for(const [a,z] of [[14,30],[30,55.4],[58.6,94.4],[97.6,113],[113,132]]){
   const span=z-a,mid=(a+z)*.5,ramp=a===14||z===132;
   const car=new Batch(),deck=col(0x2676a1);
   if(!ramp){
    car.box(0,-.5,0,5.14,3.4,span,fire);
    car.box(0,2.87,0,5.3,.18,span,deck);
    car.box(0,1.54,0,5.19,.92,span-.45,navy);
    for(let i=2;i<span;i+=2.8)car.box(0,1.67,span/2-i,5.21,.66,1.97,gold);
    for(const k of [-1,1]){
     car.box(k*2.48,3.05,0,.22,.04,span,teal);
     car.box(0,3.05,k*(span/2-.31),5.3,.04,.52,gold)
    }
    for(let j=1;j<4;j++)for(const side of [-1,1])car.tube([0,3.11,-span/2+3*j],[side*1.34,3.11,-span/2+3*j+1],.32,white,true)
   }else{
    for(let i=0;i<span;i++){
     const v=(x,j)=>[x,3.05*(a===14?smooth(0,span,j):smooth(span,0,j))+.06,span/2-j];
     car.q(v(-2.65,i),v(2.65,i),v(2.65,i+1),v(-2.65,i+1),i%3?deck:teal)
    }
   }
   build(car,{a,z,mid})
  }
  for(let p=156;p<166;p+=5){
   for(const k of [-1,1])b.box(4+k*5,heightAt(base+p)-2,-base-p,1.5,10,3,steel);
   b.box(4,heightAt(base+p)+7.3,-base-p,11,2,3,navy);
   b.box(4,heightAt(base+p)+7.29,-base-p+1.53,9,.22,.1,gold)
  }
 }else if(f.typeID===1){
  for(let i=29;i<135;i++){
   const point=(u,v)=>ground(u,v,-.55+.06*Math.sin(v*.8));
   b.q(point(-4.6,i),point(halfAt(base+i),i),point(halfAt(base+i+1),i+1),point(-4.6,i+1),col(i%3?0x075475:0x0c6182));
   if(i%3===0)b.tube(point(-4.6,i),point(-4.6,i+2.7),.26,white,true)
  }
  iceBeds.forEach(([a,z],id)=>{
   const ice=new Batch();
   for(let i=a;i<z;i++){
    const v=(x,j,y)=>ground(x,j,y);
    ice.q(v(-3.8,i,.04),v(3.8,i,.04),v(3.8,i+1,.04),v(-3.8,i+1,.04),col(i>=z-1?0xefff5d:0xc5f5ff));
    for(const k of [-1,1]){
     const x=k*3.8;
     ice.q(v(x,i,.05),v(x,i+1,.05),v(x,i+1,-.8),v(x,i,-.8),teal);
     ice.tube(v(x,i,.06),v(x,i+1,.06),.17,teal,true);
     if(i%7===0)ice.tube(v(x,i,.07),v(k*1.2,i+1,.07),.1,col(0x67c4f3),true)
    }
   }
   build(ice,{id})
  })
 }else{
  const heli=new Batch(),rotor=new Batch();
  oval(heli,0,0,0,1.78,1.45,2.2,0,fire);oval(heli,0,.18,.55,1.67,1.2,1.92,0,navy);
  heli.tube([0,0,-1],[5.6,1,-2.9],.62,fire,true);heli.box(5.3,.9,-2.9,.55,1.61,.25,white);
  heli.box(0,1.24,0,.2,.72,.2,steel);rotor.box(0,0,0,12,.11,.32,navy);rotor.box(0,0,0,.32,.11,12,navy);
  for(const k of [-1,1]){
   heli.box(k,-1.73,0,.15,.12,4,steel);heli.box(k,-1.7,0,.11,.84,.11,steel)
  }
  build(heli,{heli:true});build(rotor,{rotor:true});build(aidCase(),{pod:true});
  for(const [x,p] of [[airKit.x,airKit.p],[4,91],[-3,142]]){
   const [a,y,z]=ground(x,p);
   for(const k of [-1,1]){b.box(x+k*3,y,z,.18,3.4,.18,fire);emit(x+k*3,y+3.4,z,4,fire)}
   if(p>airKit.p)for(let i=0;i<9;i++)emit(x+Math.sin(i*.5)*i*.27,y+1+i*.84,z,4+i*.64,[1,.18,.01]);
   if(p===142){
    b.box(a,y+.3,z,.91,1.17,.61,fire);oval(b,a,y+1.77,z,.43,.46,.44,0,gold);
    for(const k of [-1,1])b.tube([x+k*.35,y+1.3,z],[x+k*.9,y+2,z],.21,fire,true);
    b.box(a,y+.96,z+.33,.64,.16,.06,white);b.box(a,y+.7,z+.33,.16,.67,.06,white)
   }
  }
 }
 wildlife.push({f,parts,base})
}
function moveExpedition({f,parts,base},s){
 const p=s.d-base,t=s.t;
 for(const {root,id,mid,a,z,heli,rotor,pod} of parts){
  if(f.typeID===0){
   const l=base+trainShift(p,t),d=l+mid;
   root.position.set(4,(heightAt(l+a)+heightAt(l+z))/2,-d);
   root.rotation.x=Math.atan((heightAt(l+z)-heightAt(l+a))/(z-a));
   root.scale.z=1/Math.cos(root.rotation.x)
  }else if(f.typeID===1)root.position.x=floeX(id,t);
  else{
   const d=base+airKit.p,q=smooth(-15,20,p),y=heightAt(d);
   if(pod){
    root.visible=p<airKit.p;root.scale.setScalar(.32+.68*smooth(0,3,airKit.p-p));
    root.position.set(airKit.x,y+1.25+6.5*(1-q),-d)
   }
   if(heli||rotor){
    root.position.set(airKit.x+22*smooth(6,61,p),y+8.7+1.96*Number(!!rotor)+.45*Math.sin(3*t),-d);
    if(rotor)root.rotation.y=t*31
   }
  }
 }
}

// The bridge, lights and passing train belong to a streamed terrain chunk.
// The wheelbase is measured in metres so a camera cut never restarts the pass.
function railBridge(b,group,f,emit){
 const z=-f.d,y=heightAt(f.d)+9.7,iron=col(0x344354),rust=col(0x8c4b49),gold=col(0xffca76);
 b.box(0,y-.8,z,144,.74,4.4,iron);b.box(0,y-.06,z,144,.11,4.58,snowWhite);
 for(let k=-72;k<72;k+=6){
  if(k%24===0&&k!==0){
   b.box(k,y-26,z,2.3,25.1,5,steel);b.box(k,y-3.6,z,3.7,2.74,5.8,iron);
   b.box(k,y-1.12,z,4,.18,6,snowWhite)
  }
  for(const side of [-1,1]){
   const p=z+side*2;
   b.box(k+3,y-2.9,p,6,.23,.22,rust);
   b.tube([k,y-.65,p],[k+3,y-2.8,p],.22,rust,true);
   b.tube([k+3,y-2.8,p],[k+6,y-.65,p],.22,rust,true);
   b.box(k,y,p,.084,1.05,.08,navy);b.box(k+3,y+1.03,p,6,.12,.07,navy)
  }
  if(k%18===0){
   b.box(k,y,z-2,.17,5.8,.15,navy);b.box(k,y+5.65,z-1.1,.17,.11,2.1,navy);
   b.box(k,y+5.19,z-.15,.58,.4,.52,gold);emit(k,y+5.38,z+.13,4.8,[1,.48,.16])
  }
 }
 // Carry the line past the valley instead of leaving the last carriage
 // hanging at either end when the rider takes a wide turn.
 for(const side of [-1,1]){
  b.box(side*119,y-1.5,z,94,1.41,4.4,iron);
  b.box(side*119,y-.1,z,94,.13,4.6,snowWhite);
  for(let k=96;k<160;k+=24)b.box(side*k,y-28,z,2.32,26.6,4.2,steel)
 }
 const train=new Batch(),red=col(0xc23835);
 for(let i=0;i<6;i++){
  const x=-i*10.8;
  train.box(x,.31,0,10.2,2.8,3.25,red);train.box(x,1.12,0,10.25,1.54,3.3,col(0xffe1b0));
  train.box(x,3.1,0,10.28,.29,3.38,snowWhite);train.box(x,.16,0,10.8,.45,2.7,navy);
  for(let j=-3;j<=3;j++){
   train.box(x+j*1.28,1.26,1.67,1.15,1.26,.06,navy);
   const a=x+j*1.28;
   train.box(a,1.35,1.71,.98,1.05,.052,(i*3+j)%5?gold:steel);
   if((i*3+j)%3){
    const h=(j+i)%2?.45:.29;
    train.box(a,1.35,1.75,.46,h,.055,steel);
    oval(train,a,1.35+h,1.75,.165,.19,.075,0,navy)
   }
   train.box(a,2.29,1.76,1,.063,.045,snowWhite)
  }
  for(const k of [-1,1])train.box(x+3*k,0,0,1.96,.51,3.12,navy)
 }
 train.box(5.14,1.47,0,.1,1.05,2.88,navy);
 for(const k of [-1,1])train.box(5.25,.86,k,.12,.32,.5,white);
 const root=train.build(geoMat,group);
 root.visible=false;root.position.set(-112,y+.07,z);
 wildlife.push({f,root,bridge:true})
}
function moveBridge({f,root},s){
 // After the horn the locomotive can pass even if the rider brakes.
 // A paused game or a replay uses the exact same recorded simulation time.
 const pass=s.trainPass;
 if(!pass||pass.bridge!==f.d){root.visible=false;return}
 const lead=-112+(s.t-pass.at)*pass.speed;
 root.visible=lead>=-112&&lead<184&&s.d<f.d+13;
 if(root.visible)root.position.x=lead
}
