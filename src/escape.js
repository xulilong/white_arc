// Each group is owned and disposed by its terrain section. Steering,
// animation, replays and contact all sample the same guest trajectory.
function buildGuest(group,f){
 const photo=f.role==='selfie',dash=f.role==='dash',duck=f.role==='duck';
 const pink=col(0xff649d),lemon=col(0xffdf31),blue=col(0x14bef9),orange=col(0xff5925);
 for(let i=0;i<(dash?2:1);i++){
  const root=new T.Group(),pivot=new T.Group(),body=new Batch(),base=new Batch();
  group.add(root);root.add(pivot);root.visible=false;
  const lightSuit=photo&&f.side>0;
  const coat=photo?(lightSuit?snowWhite:pink):dash?(i?blue:orange):lemon;
  const shadow=col(0x6381a1);
  let flash,spray,legs;
  if(duck){
   // Striped inflatable with an open centre and a raised duck head.
   const pt=(j,k)=>{
    const a=j*PI/14,b=k*PI/5,r=.82+.39*Math.cos(b);
    return [r*Math.cos(a),.38+.36*Math.sin(b),r*Math.sin(a)]
   };
   for(let j=0;j<28;j++)for(let k=0;k<10;k++)
    body.q(pt(j,k),pt(j+1,k),pt(j+1,k+1),pt(j,k+1),dim(j%7===0?white:lemon,.8+.23*Math.sin(k*PI/5)));
   oval(body,0,.9,-.79,.35,.54,.33,0,lemon);
   oval(body,0,1.32,-.86,.48,.44,.45,0,lemon);
   oval(body,0,1.21,-1.29,.31,.11,.26,0,orange);
   for(const k of [-1,1]){
    oval(body,k*.34,1.4,-1.13,.073,.089,.07,0,navy);
    oval(body,k*.351,1.43,-1.16,.027,.027,.027,0,white)
   }
  }else{
   // Padded, tapered limbs, fitted boots, poles, helmet and mirrored lens.
   const pants=photo||dash?body:new Batch();
   const limb=(a,b,r,c,part=body)=>{
    const [x,y,z]=a,[u,v,w]=b;
    for(let j=0;j<3;j++){
     const t=(j+.5)/3;
     oval(part,mix(x,u,t),mix(y,v,t),mix(z,w,t),r,r*1.23,r,0,dim(c,1-j*.064))
    }
   };
   for(const k of [-1,1]){
    const x=k*.205;
    if(!photo){
     base.box(x,.024,0,.139,.054,1.87,navy);
     base.box(x,.079,0,.14,.016,1.86,coat);
     base.tube([x,.056,-.93],[x,.14,-1.08],.14,coat,true)
    }
    base.box(x,.092,-.04,.196,.15,.36,steel);
    oval(pants,x,.24,0,.123,.18,.15,0,navy);
    limb([x,.32,0],[x,.54,-.15],.135,photo?(lightSuit?navy:white):steel,pants);
    limb([x,.57,-.16],[k*.14,.91,.07],.15,photo&&!lightSuit?snowWhite:navy,pants);
    const hand=photo?(k>0?[.61,1.48,.27]:[-.56,1.84,.12]):[k*(dash?.52:.67),dash?.98:1.39,dash?-.14:.07];
    const elbow=[k*.436,photo?1.37:1.09,.068];
    limb([k*.24,1.36,0],elbow,.113,coat);
    limb(elbow,hand,.092,photo?white:coat);
    oval(body,...hand,.11,.129,.11,0,navy);
    if(!photo){
     const tip=[k*.86,.1,.91];
     body.tube(hand,tip,.033,steel,true);
     oval(body,...tip,.095,.026,.087,0,coat)
    }
   }
   if(pants!==body)legs=pants.build(geoMat,root);
   oval(body,0,1.16,.018,.338,.444,.272,0,coat);
   oval(body,0,1.04,.014,.344,.091,.284,0,photo?(lightSuit?navy:white):white);
   oval(body,0,1.44,0,.318,.138,.268,0,navy);
   oval(body,0,1.695,0,.257,.286,.26,0,photo?white:navy);
   oval(body,0,1.766,0,.271,.234,.27,0,photo?(lightSuit?navy:pink):coat);
   oval(body,0,1.69,0,.277,.071,.279,0,white);
   oval(body,0,1.705,-.206,.26,.127,.109,0,navy);
   oval(body,0,1.71,-.237,.235,.093,.1,0,photo?col(0x53dcff):blue);
   if(photo){
    base.box(0,.025,0,1.71,.075,.33,navy);
    base.box(0,.101,0,1.73,.014,.34,pink);
    for(const k of [-1,1]){
     oval(base,k*.836,.105,0,.118,.06,.177,0,pink);
     limb([k*.213,1.61,-.096],[k*.256,1.18,-.242],.062,col(0x352438));
     oval(body,k*.155,2.092,0,.093,.247,.08,-k*.23,white);
     oval(body,k*.155,2.098,-.062,.054,.17,.031,-k*.23,pink)
    }
    body.tube([.55,1.42,.26],[1.22,2.03,-.48],.062,navy,true);
    body.box(1.22,1.94,-.48,.26,.43,.062,navy);
    body.box(1.22,1.97,-.446,.21,.37,.01,blue);
    const light=new Batch();
    for(let j=0;j<4;j++){
     const a=j*PI/4,dx=Math.cos(a)*.34,dy=Math.sin(a)*.34;
     light.tube([-dx,-dy,0],[dx,dy,0],.051,white,true)
    }
    flash=light.build(geoMat,pivot);flash.position.set(1.22,2.19,-.534)
   }else{
    const dust=new Batch();
    for(let k=0;k<12;k++)oval(dust,Math.sin(k*67)*.79,.14+(k%4)*.106,.43+k*.121,.17,.1,.23,0,k%2?white:snowWhite);
    spray=dust.build(geoMat,root)
   }
  }
  oval(base,0,.022,.04,duck?1.17:photo?.91:.49,.014,photo?.32:1,0,shadow);
  base.build(geoMat,root);body.build(geoMat,pivot);
  wildlife.push({f,i,root,pivot,flash,spray,legs})
 }
}
function moveGuest({f,i,root,pivot,flash,spray,legs},s){
 const {d,x,p,fall,out}=guestPose(f,s,i),left=d-s.d;
 root.visible=!out&&left> -6&&left<110;
 if(!root.visible)return;
 root.position.set(x,heightAt(d)+.02,-d);
 root.rotation.x=Math.atan(slopeAt(d));
 const wobble=Math.sin(s.t*5+i);
 if(f.role==='duck'){
  pivot.rotation.y=f.side*1.22;
  pivot.rotation.z=.12*wobble;pivot.position.y=.065*(1+wobble)
 }else if(flash){
  root.rotation.y=2.68;
  pivot.rotation.z=.064*Math.sin(s.t*2.9);
  flash.visible=left>4&&left<33&&s.t%1.36<.14
 }else{
  const dash=f.role==='dash';
  root.rotation.y=f.side*(dash?.47*smooth(48,13,p)-.57*smooth(63,88,p):.24+fall*1.09);
  pivot.rotation.z=(dash?.095:.24)*wobble*(1-fall);
  if(legs){
   legs.rotation.x=fall*1.3;legs.position.y=.086*fall;
   const tilt=fall*(1.3-1.03*smooth(25,42,p));
   pivot.rotation.x=tilt;
   pivot.position.set(0,.086*fall+.87*(Math.cos(legs.rotation.x)-Math.cos(tilt)),.87*(Math.sin(legs.rotation.x)-Math.sin(tilt)))
  }else pivot.rotation.x=-.23;
  spray.visible=dash||fall>0&&fall<1;
  spray.scale.setScalar(dash?.58+.14*wobble:Math.sin(PI*fall)*1.4)
 }
}
// Avalanche country. All distances and openings use the collision features.
function wildArt(b,group,f,emit,trees){
 if(f.kind==='paw'||f.kind==='lake')return wildTrack(b,group,f);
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
   for(let i=0;!f.warmup&&i<abs(end-m);i+=1.65){
    const a=m+i*dir,h=(gate?1.58:4.92)+.54*Math.sin(i*4+d),t=a+dir*1.64;
    const tip=[a+dir*.22,y+h,z-.32],base=[a,y-.22,z],front=[t,y-.22,z],edge=[t,y+h*.55,z-.02];
    b.q(base,tip,edge,front,col(0x315977));b.q(base,tip,edge,edge,col(0x518ab2));
    b.q(tip,[t,y+h*.55+.24,z-.5],edge,tip,snowWhite);
    b.q(tip,[a,y+h*.91,z-1.4],[t,y+h*.55+.24,z-.5],edge,white);
    b.tube([a,y+.65,z+.11],[t,y+.65,z+.11],.17,tone)
   }
   b.box(m,y-.14,z,.2,4.05,.21,tone);
   const p=m+dir*.93;
   b.box(p,y+.88,z,1.84,2.78,.26,navy);
   b.box(p,y+3.53,z,1.86,.19,.28,tone);
   for(const a of [-1,1])for(const k of [-.36,.36]){
    const face=gate?side:-dir;
    b.tube([p+face*(k+.2),y+2.24,z+.19],[p+face*(k-.27),y+2.24+a*.62,z+.19],.21,tone)
   }
   emit(m,y+3.82,z,5.6,tone)
  }
  if(gate){
   for(let n=d-Math.floor((f.span-1)/3)*3;n<d;n+=3){
    const l=centerAt(n),m=centerAt(n+3);
    for(const k of [-1,1]){
     b.q(paint(l+k*.23,n),paint(l+k*.44,n),paint(m+k*.44,n+3),paint(m+k*.23,n+3),tone);
     if((d-n)%9===0)b.q(paint(l+k*1.6,n),paint(l+k*1.6,n+.65),paint(m,n+3),paint(m,n+2.35),navy)
    }
   }
  }
  return
 }
 if(kind==='ball'){
  const ball=new Batch();
  oval(ball,0,0,0,r,r,r,0,snowWhite);
  for(let j=0;j<12;j++){
   const a=j*PI/6;
   oval(ball,Math.cos(a)*r*.86,Math.sin(a)*r*.86,Math.sin(j*3)*.62,.55,.53,.74,a,j%2?white:col(0x91b6db))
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
   rock.q(a,c,q,v,dim(steel,.66+.27*Math.cos(j*3)));
   rock.q(v,q,[.2,1,.06],v,j%3===2?snowWhite:dim(steel,1.08+j*.09));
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
  float depth=front-.96+.42*nearby+1.32*hit;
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
 scene.add(snow);return snow
}
// One pack and one pair of wings per scene, shared across runs.
let escapeRig;
function makeEscape(){
 const pack=[],wings=new T.Group(),snow=makeSlide();
 scene.add(wings);
 for(const side of [-1,1]){
  const group=new T.Group(),legs=[],body=new Batch(),tail=new Batch(),wing=new Batch();
  scene.add(group);
  const fur=col(side>0?0x536682:0x384966),dark=col(0x19283e),cream=col(0xbfccdb);
  const shape=(...args)=>oval(body,...args);
  shape(0,.78,0,.75,.33,.285,.08,fur);
  shape(.38,.96,0,.42,.41,.34,.45,cream);
  shape(.37,1.06,0,.47,.37,.34,.4,fur);
  shape(.75,1.22,0,.326,.304,.284,-.17,fur);
  shape(1.02,1.135,0,.27,.14,.165,-.13,cream);
  shape(1.233,1.136,0,.077,.088,.116,0,dark);
  shape(-.2,1.018,0,.53,.123,.19,.112,dark);
  for(const k of [-1,1]){
   const z=k*.192,tip=[.6,1.737,z*1.42],a=[.49,1.31,z],b=[.91,1.38,z],c=[.68,1.35,z*1.56];
   body.q(a,tip,c,a,dark);body.q(c,tip,b,c,fur);body.q(b,tip,a,b,dark);
   shape(.955,1.281,z*1.03,.082,.038,.047,-.25,col(0xffb33a));
   for(const front of [-1,1]){
    const leg=new Batch();
    oval(leg,0,-.166,0,.164,.268,.134,-front*.17,fur);
    oval(leg,-.03,-.477,0,.08,.224,.078,.23,cream);
    oval(leg,.042,-.645,0,.153,.078,.08,0,dark);
    const paw=leg.build(geoMat,group);paw.position.set(front*.43,.719,z);legs.push({paw,k,front})
   }
  }
  body.build(geoMat,group);
  oval(tail,-.32,-.09,0,.48,.168,.162,.28,fur);
  oval(tail,-.669,-.201,0,.236,.124,.109,.37,cream);
  const plume=tail.build(geoMat,group);plume.position.set(-.55,.83,0);
  const shade=new Batch();oval(shade,0,.053,0,.32,.013,.91,0,col(0x7595af));
  pack.push({group,plume,legs,side,shadow:shade.build(geoMat,scene)});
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
// A short visual coda only. The simulation, distance and replay stop on impact.
const lastHitSeconds=1.55;
function lastHitPose(s,elapsed){
 const phase=Math.min(elapsed,.52);
 return {...s,t:s.t+elapsed,fall:1.38-phase*.72,speed:s.speed*Math.exp(-6*phase),
  jolt:Math.max(0,1-5*phase),boostFX:0}
}
function animateEscape(s,ready){
 const active=!ready&&matchType==='adventure'&&s.gap!=null&&mode!=='help'&&mode!=='finish';
 if(!escapeRig){if(!active)return;escapeRig=makeEscape()}
 const {pack,wings,snow}=escapeRig,fade=clamp((s.t-s.exitAt)/1.15);
 const hunt=active&&(s.hunt||(fade<1?s.retreat:'')),exit=s.hunt?0:fade;
 wings.visible=!!(active&&s.glide&&!s.eagle);snow.visible=hunt==='slide';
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
  snow.children[0].material.uniforms.pixels.value=pxh
 }
 for(const {group,legs,plume,side,shadow} of pack){
  shadow.visible=group.visible=hunt==='wolf';if(!group.visible)continue;
  const gait=(s.t+(s.freeze||0))*15+side,close=1-clamp(s.gap/36);
  const x=s.x+side*((portrait?1.28:2.55)*(1.12-.43*close)+exit*exit*9);
  const d=s.d-1.06+close*1.43+side*.42-exit*2.4+.28*Math.cos(gait*.18);
  shadow.position.set(x,heightAt(d),-d);shadow.rotation.set(Math.atan(slopeAt(d)),side*.29,0);
  group.scale.setScalar(.87);
  group.position.set(x,heightAt(d)+.038+.155*(1+Math.cos(gait)), -d);
  group.rotation.order='YXZ';group.rotation.set(0,PI/2+side*(.32-exit),-.11+.125*Math.sin(gait));
  plume.rotation.z=.23*Math.sin(gait+.55);plume.rotation.y=.22*Math.cos(gait);
  for(const {paw,k,front} of legs)paw.rotation.z=.83*front*Math.cos(gait+.37*k)+.14*front
 }
}

// Terrain is continuous at sector boundaries. Only the exposed side drops
// away on the ridge. The lake and the forest use different shore profiles.
function shoreWeight(d,zone){
 const seam=Math.round(d/sector)*sector;
 return mix(+(wildZone(seam-1)===zone),+(wildZone(seam)===zone),smooth(-52,52,d-seam))
}
function wildBanks(b,trees,from,to,emit){
 for(let n=from;n<to;n+=20){
  const zone=wildZone(n),forest=shoreWeight(n+10,3),lake=shoreWeight(n+10,4);
  for(const side of [-1,1]){
   const edge=d=>centerAt(d)+side*halfAt(d);
   if(zone===2||zone===5){
    const open=side===(zone===2?1:-1);
    rockFace(b,trees,n,n+20,edge,side,open,emit);
    if(open){
     for(let k=n;k<n+20;k+=5){
      const pt=d=>[edge(d),heightAt(d)+.83,-d];
      b.box(edge(k),heightAt(k),-k,.16,1,.16,navy);
      b.tube(pt(k),pt(k+5),.067,amber,true)
     }
    }
   }else{
    const pt=(k,h)=>[edge(k)+side*h,heightAt(k)+h*.24*(1-shoreWeight(k,4))*smooth(0,48,Math.min(k%sector,sector-k%sector)),-k];
    b.q(pt(n,0),pt(n+20,0),pt(n+20,95),pt(n,95),dim(col(0x88aace),1-.16*lake));
    for(let i=0;i<Math.round(9+8*forest-6*lake);i++){
     const d=n+20*rand(),x=edge(d)+side*(38*lake+rand()**1.85*31),y=heightAt(d)-.69;
     const h=6+rand()*13+5*forest,w=h*.22,k=Math.floor(rand()*4);
     for(const v of [-1,1]){
      trees.q([x-w,y,-d+w*v*.65],[x+w,y,-d-w*v*.65],[x+w,y+h,-d-w*v*.65],[x-w,y+h,-d+w*v*.65],dim(snowWhite,.68+.33*rand()),k*.25+.002,k*.25+.248)
     }
    }
   }
   if(n%60===0&&zone!==2&&zone!==5){
    const a=edge(n)+side*86,y=heightAt(n),top=[a,y+27+rand()*43,-n-24];
    for(let j=0;j<9;j++){
     const foot=k=>[a+side*(23*Math.sin(k*7)-12),y-15,-n-13*k+50];
     const low=foot(j),high=foot(j+1),snow=(p,k)=>p.map((v,i)=>mix(top[i],v,.32+.12*Math.cos(k*4)));
     const l=snow(low,j),r=snow(high,j+1);
     b.q(low,high,r,l,dim(steel,.68+.38*rand()));b.q(l,r,top,l,dim(snowWhite,.58+rand()*.43))
    }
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
 for(const d of [start,end]){
  const w=halfAt(d),y=heightAt(d);
  for(let j=f.branch?2:-w;j<w;j+=2){
   b.box(j+1,y-48,-d,2.02,48,.83,dim(steel,.5+.2*Math.sin(j*8)));
   b.box(j+1,y-.3,-d,2.02,.32,.95,d===end?mint:amber);
   if(d===end)emit(j,y,-d,2.1,mint)
  }
 }
 b.box(0,heightAt(end)-30,-(start+end)/2,40,1,f.chasm,navy)
}
function wildTrack(b,group,f){
 const {x,d,r}=f;
 if(f.kind==='paw'){
  const a=new Batch();
  const pad=(u,v,w)=>oval(b,x+u,heightAt(d+v)+.1,-d-v,w,.052,w*.91,0,col(0xffb222));
  pad(0,-.53,1.16);for(let i=-1.5;i<=1.5;i++)pad(i*.76,1.32-.36*abs(i),.36);
  if(!f.n){
   const rust=col(0xeb6429);
   oval(a,0,.54,0,.5,.31,.29,0,rust);oval(a,.41,.82,0,.29,.29,.24,0,rust);
   oval(a,.68,.76,0,.15,.12,.13,0,white);
   oval(a,-.67,.47,0,.49,.19,.18,.21,rust);oval(a,-1.07,.38,0,.16,.12,.12,.21,white);
   for(let k of [-1,1]){
    a.q([.24,.97,k*.14],[.32,1.33,k*.19],[.57,.95,k*.19],[.24,.97,k*.14],navy);
    for(let j of [-1,1])oval(a,k*.26,.23,j*.16,.075,.26,.086,k*.18,navy)
   }
   wildlife.push({f,root:a.build(geoMat,group)})
  }
  return
 }
 const ice=new Batch(),pt=(u,v)=>[x+u,heightAt(d+v)+.084,-d-v];
 b.q(pt(-r,0),pt(r,0),pt(r,7),pt(-r,7),col(0x05233c));
 for(let j=0;j<12;j++){
  const a=-r+2*r*j/12,c=a+2*r/12;
  ice.q(pt(a,0),pt(c,0),pt(c,7),pt(a,7),dim(col(0x54cde4),.83+.14*Math.sin(j*6.9)));
  for(let k=0;k<8;k++){
   const point=i=>pt(a+.36*Math.sin(i*7+j),i-.47);
   b.tube(point(k),point(k+1),.18,white,true)
  }
  b.tube(pt(a,0),pt(c,0),.19,amber,true)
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
function moveEncounter({f,root,chute},s){
 const left=f.d-s.d;
 if(f.kind==='paw'){
  const p=clamp((17-left)/64),x=f.x*(1-2*p);
  root.visible=left> -69&&left<53;
  root.position.set(x,heightAt(f.d+64*p)+.25*abs(Math.sin(12*s.t)),-f.d-64*p);
  root.rotation.set(0,PI/2+.36*f.side,.15*Math.sin(12*s.t));root.scale.setScalar(1.57);return
 }
 if(f.kind==='lake'){
  root.visible=left>4;root.position.y=.046+.05*clamp(1-left/32)*Math.sin(25*s.t);return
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
  arch(d,6,4.45,7.5,fire);
  for(const side of [-1,1])b.tube([6+side*4.4,h+4,-d],[6+side*2.3,h+7.5,-d],.48,steel,true);
  for(const side of [-1,1])b.box(6,h+2.6+(side<0?-.8:0),-d+.15,side>0?2.3:.51,side>0?.51:2.1,.25,leaf);
  emit(6,h+2.95,-d,5,leaf);return
 }
 for(const k of [-1,1]){
  const c=k<0?-3.8:6,y=h+4.5,t=k<0?leaf:fire;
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
  const heli=new Batch(),rotor=new Batch(),pod=new Batch();
  oval(heli,0,0,0,1.78,1.45,2.2,0,fire);oval(heli,0,.18,.55,1.67,1.2,1.92,0,navy);
  heli.tube([0,0,-1],[5.6,1,-2.9],.62,fire,true);heli.box(5.3,.9,-2.9,.55,1.61,.25,white);
  heli.box(0,1.24,0,.2,.72,.2,steel);rotor.box(0,0,0,12,.11,.32,navy);rotor.box(0,0,0,.32,.11,12,navy);
  for(const k of [-1,1]){
   heli.box(k,-1.73,0,.15,.12,4,steel);heli.box(k,-1.7,0,.11,.84,.11,steel)
  }
  pod.box(0,0,0,1.2,1.28,1.2,fire);pod.box(0,.53,.63,.94,.24,.05,white);pod.box(0,.17,.63,.24,.94,.05,white);
  build(heli,{heli:true});build(rotor,{rotor:true});build(pod,{pod:true});
  for(const [x,p] of [[-3,35],[4,91],[-3,142]]){
   const [a,y,z]=ground(x,p);
   for(const k of [-1,1]){b.box(x+k*3,y,z,.18,3.4,.18,fire);emit(x+k*3,y+3.4,z,4,fire)}
   if(p>35)for(let i=0;i<9;i++)emit(x+Math.sin(i*.5)*i*.27,y+1+i*.84,z,4+i*.64,[1,.18,.01]);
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
   const d=base+35,q=smooth(-15,20,p),y=heightAt(d);
   if(pod){root.visible=p<36;root.position.set(-3,y+1+6.5*(1-q),-d)}
   if(heli||rotor){
    root.position.set(-3+22*smooth(6,61,p),y+8.7+1.96*Number(!!rotor)+.45*Math.sin(3*t),-d);
    if(rotor)root.rotation.y=t*31
   }
  }
 }
}
