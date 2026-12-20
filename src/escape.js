// Each group is owned and disposed by its terrain section. Steering,
// animation, replays and contact all sample the same guest trajectory.
function buildGuest(group,f){
 const single=f.role==='torpedo',photo=f.role==='selfie',dash=f.role==='dash',duck=f.role==='duck';
 const pink=col(0xff649d),lemon=col(0xffdf31),blue=col(0x14bef9),orange=col(0xff5925);
 for(let i=0;i<(dash?2:1);i++){
  const root=new T.Group(),pivot=new T.Group(),body=new Batch(),base=new Batch();
  group.add(root);root.add(pivot);root.visible=false;
  const lightSuit=photo&&f.side>0;
  const coat=single?col(0xae55f6):photo?(lightSuit?snowWhite:pink):dash?(i?blue:orange):lemon;
  const shadow=col(0x6381a1);
  let flash,spray,legs;
  if(f.role==='board'){
   oval(base,0,.022,0,1.19,.018,.29,0,shadow);
   base.box(0,.048,0,2.12,.097,.42,navy);base.box(0,.142,0,2.12,.05,.424,orange);
   for(const k of [-1,1]){
    oval(base,k*1.04,.164,0,.22,.083,.218,k*.32,orange);
    base.box(k*.42,.18,0,.26,.24,.34,steel);base.box(k*.42,.39,0,.29,.053,.36,lemon)
   }
   base.build(geoMat,root);wildlife.push({f,i,root,pivot});continue
  }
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
   const pants=photo||dash||single?body:new Batch();
   const limb=(a,b,r,c,part=body)=>{
    const [x,y,z]=a,[u,v,w]=b;
    for(let j=0;j<3;j++){
     const t=(j+.5)/3;
     oval(part,mix(x,u,t),mix(y,v,t),mix(z,w,t),r,r*1.23,r,0,dim(c,1-j*.064))
    }
   };
   for(const k of [-1,1]){
    const x=k*.205;
    if(!photo&&!single){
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
    if(!photo&&!single){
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
    if(single){
     base.box(0,.025,0,1.66,.074,.33,navy);
     base.box(0,.1,0,1.69,.017,.34,lemon);
     for(const k of [-1,1]){
      oval(base,k*.83,.127,0,.155,.075,.17,k*.33,lemon);
      base.box(k*.54,.115,0,.093,.018,.34,coat)
     }
     for(let j=0;j<4;j++)oval(body,.33+j*.155,1.48-j*.055,.08,.17,.092,.068,.2,j%2?lemon:orange)
    }
    const dust=new Batch();
    for(let k=0;k<12;k++)oval(dust,Math.sin(k*67)*.79,.14+(k%4)*.106,.43+k*.121,.17,.1,.23,0,k%2?white:snowWhite);
    spray=dust.build(geoMat,root)
   }
  }
  oval(base,0,.022,.04,duck?1.17:photo||single?.91:.49,.014,photo||single?.32:1,0,shadow);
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
 if(f.role==='board'){root.rotation.y=f.side*(.23+.49*Math.sin(p*.064));return}
 const wobble=Math.sin(s.t*5+i);
 if(f.role==='duck'){
  pivot.rotation.y=f.side*1.22;
  pivot.rotation.z=.12*wobble;pivot.position.y=.065*(1+wobble)
 }else if(f.role==='torpedo'){
  root.rotation.y=1.51+f.side*(.52*smooth(45,9,p)-.42*smooth(64,86,p));
  pivot.scale.y=.8+.025*wobble;
  pivot.rotation.x=-.19;pivot.rotation.z=.13;
  spray.rotation.y=-1.52;spray.scale.z=.83+.17*wobble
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
  shadow.position.set(x,heightAt(d),-d);shadow.rotation.set(Math.atan(slopeAt(d)),side*.29,0);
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
 const seam=trailSeam(d);
 return mix(+(wildZone(seam-1)===zone),+(wildZone(seam)===zone),smooth(-52,52,d-seam))
}
function wildBanks(b,trees,from,to,emit){
 for(let n=from;n<to;n+=20){
  const zone=wildZone(n),forest=shoreWeight(n+10,3),lake=shoreWeight(n+10,4);
  for(const side of [-1,1]){
   const edge=d=>centerAt(d)+side*halfAt(d);
   if((zone===2||zone===5)&&!quietSlope(n)){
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
    if(lake<.34&&!quietSlope(n)&&!(n>=20&&n<=40&&side>0)){
     for(let j=0;j<2;j++){
      const d=n+5+j*10+3.35*Math.sin(n+j*16.16+side),u=2.42+1.11*Math.cos(.82*d);
      const [x,y]=pt(d,u);
      treeLine(b,trees,x,y,d,side,(n+7*j)*side)
     }
    }
    for(let i=0;i<Math.round(9+8*forest-6*lake);i++){
     const d=n+20*rand(),u=rand(),clearing=side>0&&d>28&&d<51;
     const away=38*lake+(clearing?16:1.1)+u**1.88*30;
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
function alpineVista(b,group,f,emit){
 const base=f.d-147,id=f.id,parts=[],gold=col(0xffcd54),red=col(0xef542e),blue=col(0x47cbea),pink=col(0xff638a);
 const point=(x,p,h=0)=>[x,heightAt(base+p)+h,-base-p];
 const prop=(model,kind,j=0)=>parts.push({root:model.build(geoMat,group),kind,j});
 const steam=[],radii=[];
 function plume(x,p,y,r){steam.push(...point(x,p,y));radii.push(r)}
 function band(x,p,w,ds,c){
  for(let i=-ds;i<ds;i++)b.q(point(x-w,p+i,.078),point(x+w,p+i,.078),point(x+w,p+i+1,.078),point(x-w,p+i+1,.078),c)
 }
 function hoop(x,p,y,r,c){
  const v=i=>point(x+r*Math.cos(i*PI/20),p,y+r*Math.sin(i*PI/20));
  for(let i=0;i<40;i++){
   b.tube(v(i),v(i+1),.15,c,true);
   if(i%5===0)emit(...v(i),2.2,c)
  }
 }
 // Approach beacons are the same width as the entry test.
 for(const x of [.35,6.85]){
  b.box(...point(x,58),.16,2.47,.16,navy);b.box(...point(x,58,.81),.19,1.57,.19,gold);
  emit(...point(x,58,2.39),3.6,gold)
 }
 for(const x of [-4.8,-4,-3.2])b.tube(point(x,50,.09),point(x-.84,52,.09),.25,mint,true);
 band(3.6,58,3.25,1,gold);
 if(id===0||id===1){
  const hull=new Batch(),blades=new Batch();
  oval(hull,0,0,0,id?1.12:1.66,1.22,id?4.52:2.35,0,red);
  oval(hull,0,.23,-.18,id?1.1:1.68,.99,1.92,0,navy);
  for(const k of [-1,1]){
   hull.tube([k*.35,-.6,1.72],[k*(id?1.11:1.68),-.21,0],.22,white,true);
   oval(hull,k*(id?.8:1.25),.34,.17,.47,.55,1.27,0,col(0x193951));
   hull.box(k*(id?5.94:1.68),.03,0,.19,.18,.3,k<0?mint:gold)
  }
  if(id===0){
   hull.tube([0,0,1],[0,1.2,6],.64,red,true);hull.box(0,1,5.9,.24,1.94,1.18,red);
   hull.box(0,1.08,0,.24,.76,.24,steel);
   for(const k of [-1,1]){
    hull.box(k,-1.7,0,.14,.92,.14,navy);hull.box(k,-1.7,0,.16,.14,4,navy);
    hull.tube([k,-1.66,-2],[k,-1.28,-2.58],.15,navy,true);
    hull.box(k*1.62,-.37,.16,.16,.43,1.29,white);
    hull.box(k*1.62,-.79,.16,.16,1.21,.41,white)
   }
   const line=new Batch();
   line.box(0,-5.69,0,.063,4.64,.063,navy);
   for(const k of [-1,1])line.tube([0,-5.69,0],[k*.22,-6.96,0],.065,gold,true);
   hull.box(0,1.33,5.96,2.63,.15,.49,white);
   oval(hull,0,-.36,-1.69,1.1,.76,.87,0,col(0x294564));
   oval(hull,0,-.43,1.24,1.32,.62,.97,0,white);
   hull.box(0,-1.17,0,1,.09,.94,navy);
   for(let m=-1;m<=1;m++)hull.box(m*.23,-1.23,0,.12,.06,.73,gold);
   hull.box(0,2.2,5.9,.29,.29,1.27,white);
   prop(line,'rope');
   for(const p of [184,210])band(-2,p,3.5,1,gold);
   for(const x of [-5.5,1.5])band(x,197,.17,13,gold);
   band(-2,197,.16,3,white);band(-2,197,3,1,white)
  }else{
   hull.box(0,-.12,.2,12,.22,1.65,white);hull.box(0,0,3.79,4.2,.18,.86,red);
   hull.box(0,0,3.83,.23,1.85,.75,red);
   for(const k of [-1,1]){
    hull.box(k*5.4,.02,.22,.52,.12,1.6,red);
    hull.tube([0,-.59,-.59],[k*1.23,-1.69,-.68],.12,steel,true);
    oval(hull,k*1.23,-1.69,-.68,.15,.37,.37,0,navy);
    hull.tube([k*.74,-.87,0],[k*3.5,0,0],.1,white,true)
   }
   hull.box(0,1.14,3.81,.26,.32,.83,white);
   band(0,224,7,1,gold);
   for(let p=65;p<225;p+=8)for(const x of [-6,6])emit(...point(x,p,.26),2.6,gold)
  }
  blades.box(0,0,0,id?4:12,.076,.24,navy);blades.box(0,0,0,.18,id?4:.09,id?.23:12,navy);
  prop(hull,'aircraft');prop(blades,'rotor')
 }else if(id===8||id===9){
  if(id===8){
   hoop(2,126,4.5,3.52,gold);
   for(let k=0;k<54;k++){
    const x=(k%2?1:-1)*(10.9+2.9*Math.sin(k*3.73)+k%4);
    plume(x,95+k*1.44,3.1+1.75*Math.cos(k*.31)+Math.sin(k),5.44+1.64*Math.cos(k*1.3))
   }
  }else{
   for(const k of [-1,1]){
    const x=2+k*1.64,p=125+k*2.2;
    oval(b,...point(x,p,.041),1.38,.093,2.81,0,col(0x527ca2));
    for(let j=-2;j<3;j++)oval(b,...point(x+.55*j,p+3-.14*j*j,.073),.27,.098,.51,0,steel)
   }
   const giant=new Batch();
   oval(giant,0,3,0,2.22,3,1.65,0,snowWhite);oval(giant,0,6,0,1.84,1.8,1.5,0,white);
   oval(giant,0,6,1.2,1.38,1.18,.57,0,steel);
   oval(giant,0,4.7,0,1.94,.31,1.59,0,col(0xb84b36));
   giant.box(1.22,2.84,1.04,.58,1.82,.25,red);
   for(const k of [-1,1]){
    oval(giant,k*1.48,6.5,0,.72,.73,.77,0,snowWhite);
    oval(giant,k*.98,.59,.38,1.04,.59,1.3,0,snowWhite);
    oval(giant,2.44*k,3.24+k,0,.79,2.7,.84,k<0?-.3:-.71,snowWhite);
    oval(giant,.58*k,6.14,1.68,.18,.18,.13,0,gold)
   }
   prop(giant,'yeti')
  }
 }else if(id!==10){
  if(id===2){
   // Carve three galleries through the glacier. Sky breaks between them
   // light the next cart. The entire route left of the pylons stays open.
   const section=(z,k)=>{
    const h=.46*Math.cos(z*.69+k)+.51*Math.sin(z*.18);
    const bank=(x,y)=>point(3.5+k*x,z,y);
    return [bank(8.4+h,-.5),bank(7.5+.36*h,4.24+h),bank(5.43+h,7.15+h),
     bank(0,8.73+.71*Math.sin(z*.28)),bank(0,12.4+Math.sin(z*.67)),
     bank(5.72+h,10.47+h),bank(9.36+.56*h,6.36+h),bank(9.64+h,-.5)]
   };
   const colours=[0x20608f,0x3192b1,0x32678e,0x9beaf9,0xc1efff,0x89bfd8,0x337399];
   for(const k of [-1,1])for(const z of sightMarks){
    let row=section(z-21,k);
    for(let i=1;i<=14;i++){
     const v=section(z-21+i*3,k);
     for(let l=1;l<row.length;l++){
      const c=dim(col(colours[l-1]),.82+.14*Math.cos(i+l));
      b.q(row[l-1],v[l-1],v[l],row[l],c,-1,-1)
     }
     if(i===1||i===14){
      const end=i===1?row:v;
      for(let j=0;j<3;j++)b.q(end[j],end[j+1],end[6-j],end[7-j],dim(blue,.62+.16*j),-1,-1)
     }
     row=v
    }
    for(const n of [-15,15])emit(...point(3.5+k*6.51,z+n,3.66),7.7,blue)
   }
  }
  sightMarks.forEach((p,j)=>{
   const x=sightLane(id,j,0),a=new Batch();
   if(id===2){
    for(const k of [-1,1]){
     const side=3.5+6.85*k;
     b.box(...point(side,p,-1),1.1,7.65,1.42,col(0x527d99));
     b.tube(point(side,p,4.2),point(side-2.25*k,p,6.5),.67,blue,true);
     b.tube(point(-2.7,p+k*.63,.095),point(9.6,p+k*.63,.095),.094,steel,true)
    }
    b.box(...point(3.5,p,6.4),14.75,.88,1.98,steel);
    for(let i=-5;i<=5;i++){
     const top=point(3.5+i,p,6.48);
     b.tube(top,point(3.5+i+.1,p,5.27+Math.sin(17*i+j)*.71),.16+.08*Math.cos(i),snowWhite,true);
     if(i%4===0)emit(...point(3.5+i,p,6.08),4.4,blue)
    }
    for(const side of [-1,1]){
     b.tube(point(3.5+side*6.85,p-14,6.36),point(3.5+side*6.85,p+14,6.36),.34,steel,true);
     a.box(side*.91,.7,.92,.37,.26,.09,gold)
    }
    a.box(0,.32,0,2.44,1.03,1.83,navy);a.box(0,1.12,0,2.55,.24,1.96,amber);
    for(const k of [-1,1])oval(a,k*.78,.29,.89,.28,.28,.12,0,steel)
   }else if(id===3){
    // One continuous moving snow swell. Reuse the same height function as
    // the contact solver and preserve the untouched bypass to the left.
    if(j)return;
    const geo=new T.BufferGeometry(),pos=[],tint=[],uv=[],idx=[];
    const slices=lowQuality?40:80,columns=17;
    for(let i=0;i<=slices;i++){
     const m=64+i*160/slices;
     for(let n=0;n<columns;n++){
      const off=(n-8)*.75,k=i*columns+n;
      pos.push(off,heightAt(base+m),-base-m);uv.push(-1,-1);
      const lip=abs(off)<1.2+.45*Math.cos(m*1.7),rim=abs(off)>4.3;
      const c=lip||rim?snowWhite:abs(off)<2.7?col(0x75ddec):col(0x479bcc);
      tint.push(...dim(c,.91+.083*Math.sin(n*11+m*3.9)));
      if(i&&n)idx.push(k-columns-1,k-columns,k,k-columns-1,k,k-1)
     }
    }
    attr(geo,'position',pos,3);attr(geo,'tint',tint,3);attr(geo,'uv',uv,2);geo.setIndex(idx);
    const root=new T.Mesh(geo,geoMat);root.frustumCulled=false;group.add(root);
    parts.push({root,kind:'swell',j:pos});
    for(let m=68;m<=224;m+=4){
     const x=sightLane(3,0,m*.007);
     if(m%16===4)for(const k of [-1,1])emit(...point(k*8.1,m,.56),3.5,mint);
     plume(x,m,.94,.41)
    }
    return
   }else if(id===4||id===5){
    const hue=id===5?gold:[pink,mint,gold][j];
    for(const k of [-1,1]){
     const h=id===4?4:8;
     b.box(...point(x+3.26*k,p),.76,h,.84,navy);
     for(let i=0;i<6;i++)b.box(...point(x+3.26*k,p,.25+i*.58),.63,.41,.9,hue);
     emit(...point(x+3.26*k,p,3.38),4.25,hue)
    }
    if(id===4){
     band(x,p,3,2,hue);
     for(let i=-2;i<=2;i++)a.box(i,0,0,.42,1+Math.cos(i)*.62,.13,hue);
     prop(a,'equalizer',j)
    }else{
     b.box(...point(x,p,6.3),8.8,1.05,2.13,steel);
     b.box(...point(x,p,7.36),9.2,.41,2.29,snowWhite);
     for(const h of [-1,1]){
      b.tube(point(x,p,9.47),point(x+5*h,p,7.39),.43,snowWhite,true);
      b.tube(point(x,p,9.18),point(x+3*h,p,7.3),.34,amber,true)
     }
     oval(b,...point(x,p,5.3),1,1.29,.94,0,gold);
     oval(b,...point(x,p,4.35),.28,.3,.29,0,steel);
     b.box(...point(x,p,4.43),2.31,.28,2.1,amber);band(x,p,2.46,1,gold)
    }
    return
   }else if(id===6){
    const fur=col(0x986553);
    for(let n=0;n<12;n++)plume(7+Math.sin(n)*1.45,p+Math.cos(n)*1.31,.24,1.14);
    for(const k of [-1,1])oval(b,...point(7+k*.6,p,1.87),.19,.23,.18,0,pink);
    oval(b,...point(7,p-.66,1.68),.16,.076,.046,0,navy);
    oval(b,...point(7,p,.34),2,.57,2,0,blue);
    oval(b,...point(7,p,1.1),.86,.9,.74,0,fur);
    oval(b,...point(7,p,1.86),.62,.58,.59,0,fur);oval(b,...point(7,p,1.8),.49,.42,.68,0,pink);
    for(const k of [-1,1])oval(b,...point(7+k*.2,p-.63,1.9),.071,.082,.071,0,navy);
    oval(a,0,.13,0,.46,.45,.45,0,col(0xff8228));a.box(.13,.56,0,.25,.09,.15,col(0x53c879))
   }else if(id===7){
    band(x,p,3.2,1,red);
    for(const k of [-1,1]){
     oval(b,...point(x+3.47*k,p),.98,.75,1.35,0,steel);
     for(let n=0;n<9;n++)plume(x+k*(3.39+.41*Math.sin(n)),p+Math.cos(n),.7,1.67);
     emit(...point(x+3*k,p,1.39),5.6,red)
    }
    thermalJet(a,red,gold)
   }else{
    const fur=col(0xb88761);
    oval(a,0,1,0,.86,.44,.36,0,fur);
    a.tube([.59,1.04,0],[.89,1.83,0],.32,fur,true);
    oval(a,.97,1.81,0,.38,.23,.22,0,fur);oval(a,1.28,1.79,0,.14,.12,.16,0,navy);
    oval(a,-.79,1.11,0,.26,.12,.12,-.5,snowWhite);
    for(const k of [-1,1]){
     oval(a,1.05,1.87,k*.216,.052,.052,.032,0,navy);
     oval(a,.73,2,k*.17,.21,.09,.068,-.6,fur);
     for(let n=0;n<4;n++)oval(a,n*.21-.48,1.12+.07*(n%2),k*.32,.048,.039,.04,0,white);
     const leg=new Batch();
     for(const l of [-1,1]){
      leg.tube([l*.55,0,k*.17],[l*.62,-.41,k*.19],.14,fur,true);
      leg.tube([l*.62,-.41,k*.19],[l*.54,-.91,k*.19],.085,steel,true)
     }
     prop(leg,k>0?'legsR':'legsL',j);
     a.tube([.88,1.96,k*.09],[.57,2.53,k*.28],.066,amber,true);
     a.tube([.69,2.32,k*.21],[.31,2.45,k*.31],.064,amber,true)
    }
   }
   prop(a,'target',j)
  })
 }
 if(id===6){
  const a=new Batch(),fur=col(0x915440),face=col(0xffb4a0);
  oval(a,0,.04,0,.17,.216,.138,0,fur);
  for(const k of [-1,1]){
   oval(a,.152*k,.258,0,.063,.063,.052,0,face);
   oval(a,k*.131,-.096,.068,.075,.095,.092,0,fur);
   a.tube([k*.125,.156,0],[k*.21,.082,-.15],.077,fur,true)
  }
  oval(a,0,.266,0,.165,.16,.15,0,fur);oval(a,0,.242,.068,.144,.128,.107,0,face);
  for(const k of [-1,1])oval(a,k*.052,.263,.17,.016,.019,.017,0,navy);
  oval(a,0,.202,.179,.027,.011,.009,0,navy);
  oval(a,0,.433,0,.086,.071,.078,0,amber);
  prop(a,'hitchhiker')
 }
 if(radii.length){
  const g=new T.BufferGeometry();
  attr(g,'position',steam,3);attr(g,'radius',radii,1);
  group.add(new T.Points(g,vapourMat))
 }
 wildlife.push({f,base,parts,scenic:true})
}
function thermalJet(a,red,gold){
 for(let k=-3;k<=3;k++)a.box(k*.81,0,0,.075,.4+.32*Math.cos(k),.076,k%2?red:gold)
}
function moveVista({f,parts,base},s){
 const p=s.d-base,id=f.id,t=s.t;
 if(id===2&&p> -98&&p<270)snowMat.uniforms.gallery.value=base;
 const shade=snowMat.uniforms.contactShade.value;
 vapourMat.uniforms.seconds.value=t;vapourMat.uniforms.pixel.value=pxh;
 for(const {root,kind,j} of parts){
  root.visible=p> -98&&p<270;
  if(!root.visible)continue;
  if(kind==='swell'){
   const attr=root.geometry.attributes.position,v=attr.array;
   for(let i=0;i<v.length;i+=51){
    const z=-j[i+2]-base,x=sightLane(3,0,t+z*.007),amplitude=swellHeight(t,z);
    for(let n=i;n<i+51;n+=3){
     const distance=abs(j[n]),crest=smooth(6,.6,distance);
     v[n]=x+j[n];v[n+1]=j[n+1]+amplitude*crest+.032-.065*smooth(5,6,distance)
    }
   }
   attr.needsUpdate=true
  }else if(kind==='hitchhiker'){
   root.visible=!!s.monkey;
   if(root.visible){
    root.position.set(s.x+.24,heightAt(s.d)+s.loft+.89+.028*Math.cos(t*6),-s.d+.25);
    root.rotation.y=.35*Math.sin(t*2);root.rotation.z=-.2-.23*s.edge
   }
  }else if(kind==='aircraft'||kind==='rope'||kind==='rotor'){
   const attached=s.rideLift&&s.sightStage===journeyStage(base)&&!s.releaseAt;
   const rotor=kind==='rotor',release=s.sightStage===journeyStage(base)&&s.releaseAt;
   const away=release||58,divert=!id&&!attached?smooth(away,away+48,p):0;
   if(kind==='rope')root.visible=p<58||!!attached;
   const progress=id===1&&s.sightStage===journeyStage(base)&&s.sightStart?(t-s.sightStart)*166/jetTime(base):0;
   const d=base+(id===1?58+progress:attached?p:Math.max(58,p));
   const x=id===1?-5:attached?s.x:(release?s.releaseX:3.6)+24*divert;
   const y=heightAt(d)+(id===1?5.4:7.92+(attached?s.loft:release?8.2+divert*8:divert*15));
   // The board and its harness rotate with the tangent of the slope.
   // Apply the same transform to the suspension point on the aircraft.
   const tilt=attached?Math.atan(slopeAt(d)):0,offset=attached?s.loft+1.08:0;
   root.position.set(x,y+(rotor&&!id?1.8:0)-offset*(1-Math.cos(tilt)),-d+offset*Math.sin(tilt)+(rotor&&id?-4.44:0));
   if(kind==='aircraft'&&abs(x)<12){
    shade[0]=x+1.15;shade[1]=-d;shade[2]=id?3.8:2.7;shade[3]=.18
   }
   if(kind==='rope')root.rotation.y=attached?-s.yaw:0;
   if(rotor){if(id)root.rotation.z=t*36;else root.rotation.y=t*32}
  }else if(kind==='yeti'){
   root.position.set(-8,heightAt(base+133)+.15*Math.sin(t*2),-base-133);root.rotation.z=.06*Math.sin(t*1.8)
  }else{
   const m=sightMarks[j],x=sightLane(id,j,t+(id===3?m*.007:0));
   root.position.set(x,heightAt(base+m)+(id===6?1.23+.61*Math.sin(t*3+j):id===4?4.28:id===11?.11*abs(Math.sin(t*5+j)):.04),-base-m);
   if(kind==='target'&&(id===11||id===2||id===6)&&m-p> -14&&m-p<41){
    shade[0]=x;shade[1]=-base-m;shade[2]=id===6?.61:id===2?1.73:1.13;shade[3]=.39
   }
   if(id===11){
    const v=Math.cos(t*.86+j*2.4),ang=PI*smooth(.27,-.27,v);
    root.rotation.y=ang;
    if(kind!=='target'){
     root.position.y+=.91;
     root.rotation.order='YXZ';root.rotation.z=(kind==='legsR'?1:-1)*.23*Math.sin(t*5+j)*abs(v)
    }
   }
   if(id===7||id===4)root.scale.y=1+.44*Math.sin(t*(id===4?10.89:6)+j)
  }
 }
}

// A moving prop is local to its section. Only the moving pieces get a mesh.
// Static lights, piles, ramps and rails go into the existing terrain batches.
function buildEpisode(b,group,f,emit){
 const parts=[],h=f.act,base=f.kind==='personal'?f.d:f.kind==='secret'?f.d-106:f.kind==='wake'?f.d-265:f.origin;
 const short=base===252,at=short?56:124;
 const violet=col(0xbc79ff),fire=col(0xff5d32),gold=col(0xffcf43),ice=col(0x5ccaff),wood=col(0x90503c);
 const pt=(x,p,y=0)=>[x,heightAt(base+p)+y,-base-p];
 const prop=(a,k,j=0)=>parts.push({root:a.build(geoMat,group),k,j});
 const sides=[-1,1];
 function track(x,w,start,end,c){
  for(let z=start;z<end;z+=2)b.q(pt(x-w,z,.067),pt(x+w,z,.067),pt(x+w,z+2,.067),pt(x-w,z+2,.067),c)
 }
 function fox(){
  const a=new Batch();
  oval(a,0,.42,0,.47,.26,.23,0,fire);
  oval(a,.38,.69,0,.29,.26,.27,-.19,fire);
  oval(a,.58,.6,0,.23,.14,.15,0,white);
  oval(a,.77,.63,0,.06,.05,.068,0,navy);
  oval(a,-.6,.5,0,.43,.16,.16,-.28,fire);oval(a,-.92,.6,0,.21,.13,.14,-.28,white);
  for(const k of sides){
   oval(a,.52,.72,.185*k,.043,.053,.048,0,navy);
   oval(a,.29,.9,.17*k,.096,.2,.085,.25,wood);
   for(const l of sides)oval(a,k*.25,.2,l*.13,.07,.23,.07,k*.17,wood)
  }
  prop(a,'fox')
 }
 function crystal(a,x,y,z,r,H,c,down=1){
  const v=(k,t)=>[x+r*(t===2?.02:1)*Math.cos(k*PI/3),y+[0,.62,1][t]*H*down,z+r*(t===2?.02:1)*Math.sin(k*PI/3)];
  for(let k=0;k<6;k++)for(let t=0;t<2;t++)a.q(v(k,t),v(k+1,t),v(k+1,t+1),v(k,t+1),dim(c,.65+.33*t+.21*Math.cos(k*2.1)), -1,-1)
 }
 function hoop(x,p,y,r){
  const at=i=>pt(x+r*Math.cos(i*PI/20),p,y+r*Math.sin(i*PI/20));
  for(let i=0;i<40;i++){
   b.tube(at(i),at(i+1),.23,i%10<2?white:gold,true);
   if(i%5===0)emit(...at(i),3.4,gold)
  }
 }
 if(f.kind==='personal'){
  for(const side of sides){
   const spray=new Batch();
   for(let n=0;n<44;n++){
    const x=side*(.34+Math.sin(n*13.5)*2.67),y=1.23+Math.sin(n*8.6)*1.74+n*.081,z=2.1*Math.cos(n*14.63);
    spray.tube([x,y,z],[x+.124*Math.cos(n),y+.18,z+.077],.09,n%3?side<0?mint:gold:white,true)
   }
   prop(spray,'confetti',side)
  }
 }else if(f.kind==='secret'){
  // Amethyst tube with open skylights, suspended shards and a paw trail.
  for(let n=0;n<25;n++){
   const z=71+n*4;
   for(let i=0;i<8;i++){
    const v=(k,m)=>{
     const a=k*PI/8,r=4.3+.39*Math.sin(k*18+m*4.8);
     return pt(-9+r*Math.cos(a),71+4*m,1.4*r*Math.sin(a)-.38)
    };
    if(n%6!==2||i<3||i>4)b.q(v(i,n),v(i,n+1),v(i+1,n+1),v(i+1,n),dim(i===3||i===4?ice:violet,.39+.14*Math.cos(n*17+i*6)), -1,-1)
   }
   const side=n%2?1:-1;
   crystal(b,...pt(-9+side*3.66,z,-.22),.43,1.22+Math.cos(n*4)*.52,n%3?violet:ice);
   if(n%3===0)emit(...pt(-9+side*3.57,z,1.03),5.4,violet)
  }
  for(let n=0;n<42;n++){
   const x=-8.8+.31*Math.sin(n*1.19),z=43+3.4*n;
   b.box(...pt(x,z,.1),.31,.043,.52,n%3?violet:white)
  }
  hoop(-9,70,3,3.5);fox()
 }else if(f.kind==='wake'){
  if(f.wolf){
   track(7,5.37,266,274,navy);
   for(let n=0;n<15;n++){
    b.box(...pt(-2,262+n,-.03),6.55,.15,.92,dim(wood,n%2?1:.76));
    for(const k of sides)b.box(...pt(-2+k*3.15,262+n,.12),.13,.12,1,gold)
   }
   for(let n=0;n<8;n++)crystal(b,...pt(2+n*1.54,274,-.25),.81,.9+.62*Math.sin(n*4),ice)
  }else{
   const a=new Batch();
   // The leading edge is flush with the slope and the lip points downhill.
   // Snow over two fallen trunks, irregular flanks and a rolled-off crown.
   const bed=(x,n)=>[x,1.55*smooth(20,0,n)-.32*smooth(2.92,4.16,abs(x))+.026,n];
   for(let n=0;n<20;n++){
    for(const x of [-4,-3,-2,-1,0,1,2,3])
     a.q(bed(x,n+1),bed(x+1,n+1),bed(x+1,n),bed(x,n),dim(snowWhite,.94+.035*Math.sin(n*5+x)));
    if(n%3===0)for(const k of sides){
     const q=bed(k*3.42,n);
     oval(a,q[0],q[1]-.052,n,.63,.37,1.9,.1*k,snowWhite)
    }
   }
   for(const k of sides){
    a.tube(bed(k*3.65,0),bed(k*3.86,19),.49,wood,true);
    for(let n=2;n<17;n+=5)a.tube(bed(k*3.69,n),bed(k*4.27,n+1),.17,wood,true);
    for(const n of [4,10,16]){
     const q=bed(k*.93,n+1);
     a.tube(q,bed(0,n),.16,col(0x2e8ea9),true)
    }
   }
   a.q(bed(-4,0),bed(4,0),[4,-.35,0],[-4,-.35,0],col(0xaed5ec));
   prop(a,'drift')
  }
 }else if(h===0||h===2){
  const a=new Batch(),cat=h===2,r=cat?1.8:.73;
  const paint=cat?fire:gold;
  for(const k of sides){
   const x=k*r*.76;
   track(x,cat?.21:.096,9,at-9,col(0xb1cde1));
   if(cat)for(let n=9;n<at-9;n+=.81)b.tube(pt(x-.35,n,.069),pt(x+.35,n+.07,.069),.078,col(0x86a4bd),true);
   a.box(x,.06,0,.51*r,.49*r,2.66*r,navy);
   for(let n=-6;n<=6;n++)a.box(x,.093,r*n*.204,.54*r,.26*r,.083*r,steel);
   a.box(x,.58*r,.55*r,.5*r,.17*r,1.78*r,paint);
   if(!cat){
    a.box(x,.046,-1.34,.18,.081,1.2,navy);a.tube([x,.08,-1.92],[x,.23,-2.16],.184,paint,true)
   }
  }
  a.box(0,.34*r,0,1.31*r,.47*r,2.21*r,paint);
  a.box(0,.69*r,-.2*r,1.08*r,.73*r,1.29*r,col(0x32628a));
  a.box(0,1.39*r,-.21*r,1.24*r,.088*r,1.42*r,paint);
  for(let i=0;i<3;i++)a.box((i-1)*r*.54,.81*r,.462*r,.068*r,.61*r,.074*r,navy);
  for(const k of sides)a.box(k*.46*r,.56*r,1.12*r,.21*r,.15*r,.03,fire);
  if(cat){
   a.box(0,.08,2.55,4.9,.58,.42,steel);
   for(let i=-7;i<=7;i++)a.box(.31*i,.12,2.78,.26,.36,.07,i%2?gold:navy);
   for(const k of sides)oval(a,k*.79,2.81,-.41,.17,.22,.17,0,gold)
  }else{
   oval(a,0,1.07,.16,.37,.44,.32,0,fire);oval(a,0,1.58,.17,.28,.27,.26,0,navy);
   a.box(0,1.59,.41,.51,.087,.05,white);
   const line=new Batch();line.box(0,0,.5,.058,.058,1,gold);line.box(0,0,.94,.85,.075,.08,fire);prop(line,'tow')
  }
  prop(a,'vehicle')
 }else if(h===1){
  const a=new Batch(),lime=col(0x6fdf57);
  oval(a,0,0,0,1.45,1.48,1.04,0,lime);
  oval(a,-.21,-.26,.45,1.14,1.23,.74,0,col(0xffe792));
  oval(a,-.61,1.44,0,1.12,.99,.93,.2,lime);
  oval(a,-1.44,1.21,.02,.91,.54,.9,0,lime);
  for(let i=0;i<6;i++)oval(a,1.21*Math.cos(i*.38),.18+2.01*Math.sin(i*.38),-.31,.33,.48,.27,-i*.23,fire);
  for(const k of sides){
   oval(a,-1,1.87,.68*k,.26,.32,.17,0,white);
   oval(a,-1.09,1.9,.82*k,.12,.19,.074,0,navy);
   oval(a,-1.81,1.58,.49*k,.107,.081,.11,0,navy);
   oval(a,-.99,.1,.89*k,.66,.24,.23,.32,lime);
   oval(a,.05,-1.18,.69*k,.62,.44,.42,.2,lime)
  }
  oval(a,1.45,-.46,0,1.29,.47,.51,.11,lime);prop(a,'dino')
 }else if(h===3||h===6){
  for(let j=0;j<(h===6?classCount:4);j++){
   const a=new Batch(),c=[fire,gold,violet,mint,col(0x64fa9c)][j];
   for(const k of sides){
    a.box(k*.205,.037,0,.139,.067,1.79,c);
    a.tube([k*.21,.13,0],[k*.14,.95,.04],.22,navy,true);
    const hand=[k*.57,h===6?1.03:1.6+.33*Math.sin(j+2*k),.14];
    a.tube([k*.18,1.31,0],hand,.164,c,true);oval(a,...hand,.11,.11,.13,0,steel);
    if(h===6)a.tube(hand,[k*.72,.07,.76],.036,steel,true);
    else if(k===1)a.box(hand[0],hand[1],.14,.16,.28,.069,navy)
   }
   oval(a,0,1.13,0,.37,.48,.31,0,c);oval(a,0,1.76,0,.277,.306,.272,0,navy);
   oval(a,0,1.96,0,.29,.18,.28,0,c);oval(a,0,1.76,.18,.258,.111,.13,0,mint);
   // The instructor carries a high, two-sided pennant above the helmets.
   if(h===6&&j===0){
    a.tube([0,1.18,.31],[0,2.88,.39],.034,steel,true);
    for(const dir of sides)a.q([0,2.88,.39],[0,2.67+dir*.21,.39],[.11,2.59,1.31],[0,2.67-dir*.21,.39],fire)
   }
   prop(a,'crowd',j)
  }
 }else if(h===4){
  // Segmented silks catch the light differently on the two sides of a gore.
  for(let j=0;j<3;j++){
   const a=new Batch(),c=[fire,violet,ice][j];
   const skin=(i,k)=>{
    const t=k*.28-1.25,v=i*PI/16,r=4.82*Math.cos(t)*(1+.19*Math.sin(t))*(i%2?.98:1);
    return [r*Math.cos(v),9.51+6.33*Math.sin(t),r*Math.sin(v)]
   };
   for(let n=0;n<10;n++)for(let i=0;i<32;i++)a.q(skin(i,n),skin(i+1,n),skin(i+1,n+1),skin(i,n+1),
    dim(n===3||n===7?white:i%8<4?c:gold,.81+.17*Math.cos(i*.196)+.11*(i%2)), -1,-1);
   for(const k of sides)for(const l of sides)a.tube([k*.69,1,l*.58],[k*1.26,3.68,l*1.26],.052,steel,true);
   a.box(0,0,0,1.49,1.1,1.33,wood);a.box(0,1,0,1.61,.16,1.43,amber);
   oval(a,0,2.77,0,.31,.99,.31,0,gold);prop(a,'balloon',j)
  }
  hoop(short?1:-1.6,at+(short?6:41),short?2.44:8.8,short?3.21:4.43)
 }else if(h===5){
  fox();
  for(let i=0;i<12;i++){
   const r=i*PI/6;
   oval(b,...pt(2.25+1.45*Math.sin(r),at-14+Math.cos(r),.03),.57,.38,.43,0,snowWhite);
  }
  emit(...pt(2.25,at-14,1.3),4.4,gold)
 }else if(h===7){
  // The snow lip joins a gabled mountain hut. Its left shoulder remains open.
  for(let n=0;n<14;n++){
   const x=9.8+n*.53;
   b.box(...pt(x,at-6,-2),.54,6.48-abs(n-7)*.35,13,wood);
   b.box(...pt(x,at-6,4.45-abs(n-7)*.35),.57,.47,14.3,white);
   if(n%3===1){
    b.box(...pt(x,at-12.52,.69),1.16,1.12,.056,gold);
    b.box(...pt(x,at-12.57,.69),.1,1.12,.046,wood);
    emit(...pt(x,at-12.8,1.33),3.5,amber)
   }
  }
  b.box(...pt(15.43,at-7,3),.79,3.12,.81,steel);
  for(const k of sides)b.tube(pt(4+k*4.11,at-16,.17),pt(4+k*4.11,at,2.74),.22,fire,true);
  hoop(4,at+12,4,3.84)
 }else if(h===8){
  // The ice is part of the snow shader. Forked hairline cracks and
  // snow on the safe bank are batched into the same terrain section.
  for(let j=0;j<28;j++){
   const x=-3.8+14.4*(.5+.5*Math.sin(49*j)),z=31+j*3.92;
   const v=i=>pt(x+.94*Math.sin(j*3+i*.91)+i*.19,z+.98*i,.064);
   for(let n=0;n<5;n++)b.tube(v(n),v(n+1),n===0?.061:.034,n%3?white:ice,true);
   b.tube(v(2),pt(x-1.96,z+3.75,.064),.04,white,true);
   if(j%2)oval(b,...pt(-5.51+.32*Math.sin(j),z,-.17),.81,.35,4.4,.02,snowWhite)
  }
  const a=new Batch();
  for(let n=0;n<24;n++){
   const v=i=>[i*.66-5,.024,.56*Math.sin(i*54)];
   a.tube(v(n),v(n+1),.19,navy,true);
   if(n%3===0)a.tube(v(n),[n*.66-4.32,.06,-1.57],.11,white,true)
  }
  prop(a,'crack')
 }else if(h===9){
  for(let j=0;j<3;j++){
   const a=new Batch(),x=j%2?-1.5:4,z=66+48*j;
   for(const k of sides){
    crystal(b,...pt(k*10,z,-.7),3.7,14,ice);
    for(let n=2;n<=6;n++)crystal(b,...pt(x+k*n*1.21,z,10.6),.58,1.25+Math.cos(3*n)*.81,mint,-1)
   }
   b.box(...pt(0,z,10.07),20,1.95,3.1,ice);
   crystal(a,0,4.57,0,1.23,4.75,mint,-1);prop(a,'shard',j);
   track(x,1.65,z-2,z+2,fire);
   emit(...pt(x,z,1.12),4.6,amber)
  }
 }else if(h===10){
  const pine=col(0x124f4a);
  for(const z of [87,145]){
   b.tube(pt(9,z,-.47),pt(8.21,z,10),.83,wood,true);
   b.tube(pt(-4.52,z,1.73),pt(9,z,1.89),.42,wood,true);
   for(let n=0;n<18;n++){
    const x=8.71-.75*n;
    oval(b,...pt(x,z,2.18),.96,.53,.81,.06,pine);
    oval(b,...pt(x,z,2.56),.88,.4,.77,.09,white)
   }
   for(const k of sides)b.tube(pt(k*.85,z-1,4.68),pt(0,z-1,3.9),.24,gold,true);
   emit(...pt(0,z-1,4.02),3.3,gold)
  }
 }else if(h===11){
  track(5.35,5.84,at+6,at+14,navy);
  for(let i=0;i<14;i++){
   const x=i*.81-.23;
   crystal(b,...pt(x,at+14,-.11),.58,.7+.27*Math.cos(i*18),ice);
   b.box(...pt(x,at+6,.04),.64,.095,.48,fire)
  }
  hoop(1,at+11,3.9,3.5)
 }
 if(parts.length)wildlife.push({episode:true,f,base,parts})
}
function moveEpisode({f,base,parts},s){
 const p=s.d-base,t=s.t,short=base===252,at=short?56:124;
 for(const {root,k,j} of parts){
  root.visible=p> -145&&p<(f.kind==='wake'?294:at+101);
  if(!root.visible)continue;
  const pos=(x,z,y=0)=>{
   root.position.set(x,heightAt(base+z)+y,-base-z);
   root.rotation.x=Math.atan(slopeAt(base+z))
  };
  if(k==='confetti'){
   const age=t-s.pbFlash;
   root.visible=!!s.pbFlash&&age>=0&&age<1.55&&!quietSlope(s.d);
   if(root.visible){
    const spread=1-Math.exp(-age*6),rise=4.8*age-3.8*age*age;
    root.position.set(f.x+j*(4.15+1.7*age),heightAt(s.d)+rise,-s.d-6+age*4);
    root.rotation.y=j*age*2.5;root.scale.setScalar(spread*smooth(1.55,1.1,age))
   }
  }else if(k==='drift'){
   root.visible=s.debris===journeyStage(base)||s.hunt==='slide'&&p>191;
   pos(3,273);root.scale.y=smooth(191,247,p)
  }else if(k==='crack'){
   const z=s.fracture?clamp(8+(t-s.fracture)*fractureRate(journeyStage(base)),8,137):8;
   root.visible=p>=24&&p<145;pos(0,z,.129)
  }else if(k==='fox'){
   const guide=f.kind==='secret',passed=s.foxSaved&&p>at-14;
   root.visible=guide?!!s.foxSaved&&p<175:p<at+35;
   const z=guide?clamp(p+10,60,179):passed?Math.max(at-14,p+1):at-14;
   pos(guide?-8.7+.76*Math.cos(z*.13):2.25+(passed?7*smooth(at-14,at+18,p):0),z,.22*abs(Math.sin(8*t)));
   root.rotation.y=guide?1.55:passed?.44:-1.16;root.rotation.z=.1*Math.sin(t*9)
  }else if(k==='balloon'){
   pos([11,-18,24][j]+1.7*Math.sin(t*.43+j),at+8+j*29,[8,14,21][j]+.8*Math.sin(t*1.12+j));
   root.rotation.set(0,t*.15,.036*Math.sin(t+j))
  }else{
   const [x,z,y,out]=episodePos(f,s,j);
   if(out||f.act===6&&x<centerAt(base+z)-halfAt(base+z)-1){root.visible=false;continue}
   if(k==='tow'){
    root.visible=p<at-15;
    pos(x,z-1,.52);
    if(s.towing){
     const v=root.position,dx=s.x-v.x,dz=z-p-1,dy=heightAt(s.d)+1.21-v.y;
     root.scale.z=Math.hypot(dx,dy,dz);root.rotation.set(-Math.atan2(dy,dz),Math.atan2(dx,dz),0)
    }else root.scale.z=6.6
   }else{
    pos(x,z,y);
    if(k==='dino'){
     root.position.y+=1.52;root.rotation.z=.16*Math.sin(t*5)+smooth(14,59,p)*TWO;
     root.rotation.y=.4;root.scale.y=1-.09*abs(Math.cos(t*4))
    }else if(k==='crowd'){
     root.rotation.y=f.act===3?(j<2?-.36:.36):1.14;
     if(f.act===6)root.scale.setScalar(smooth(-14.65,-12.3,x))
     root.rotation.z=.12*Math.sin(t*4+j)
    }else if(k==='vehicle'){
     // Finish the departure off the line before the follow camera catches
     // the rear of the groomer. Towing has already ended at this point.
     const depart=smooth(at,at+27,p);
     root.position.x+=depart*(halfAt(base+z)+4-x);
     root.rotation.y=-.46*smooth(at-25,at,p)-.38*depart;
     root.visible=p<at+33
    }
    else if(k==='shard')root.rotation.z=.055*Math.sin(11*t+j)
   }
  }
 }
}
