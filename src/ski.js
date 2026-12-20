// Retarget the neutral suit, face and gloves to a forward-facing skeleton.
// Ranges are the boundaries of thigh, sleeve and collar panels in scripts/rider.
// Three levels of detail share the same bind joints, measured in metres.
function suitPanels(n){
 switch(n){
  case 3549:return [719,1250,1955,2126,2296,2467,2637];
  case 6040:return [1309,2057,3167,3393,3621,3847,4075];
  case 20092:return [4351,7378,11127,12135,13092,14100,15057];
  default:throw Error('无法匹配滑手骨架')
 }
}
const skiBind=[[[0.0,0.02597,0.275],[-0.98331,-0.0,0.18191],[0.03147,0.13797,0.26918],[-0.05163,0.53035,0.18908],[0.121,0.9,0.07],[0.0,0.02597,-0.275],[-0.94238,0.0,-0.33454],[0.03016,0.13797,-0.26429],[-0.05645,0.53763,-0.2715],[0.121,0.9,-0.138],[-0.02771,1.40276,0.12531],[-0.05043,1.102,0.19265],[-0.09234,0.82418,0.23445],[0.10461,1.40443,-0.24367],[0.18223,1.12283,-0.34448],[0.01158,0.90679,-0.4142],[0.115,0.9,-0.034],[0.33755,0.00424,-0.9413],[-0.15009,0.98744,-0.04937],[-0.028,1.64079,-0.08486],[0.90843,0.01665,-0.4177],[-0.03831,0.99832,-0.04354]],[[0.0,0.02597,0.275],[-0.98331,-0.0,0.18191],[0.03147,0.13797,0.26918],[-0.05984,0.5147,0.19326],[0.121,0.867,0.076],[0.0,0.02597,-0.275],[-0.94238,0.0,-0.33454],[0.03016,0.13797,-0.26429],[-0.06216,0.5218,-0.27763],[0.121,0.867,-0.144],[-0.01417,1.3452,0.09925],[-0.01384,1.06188,0.17393],[-0.06976,0.79909,0.18717],[0.09858,1.34662,-0.21514],[0.17455,1.07807,-0.30435],[0.00534,0.87678,-0.36101],[0.115,0.867,-0.034],[0.33755,0.00424,-0.9413],[-0.15009,0.98744,-0.04937],[-0.02229,1.57027,-0.08298],[0.90843,0.01665,-0.4177],[-0.03831,0.99832,-0.04354]]].map(body=>body.map(v=>new V(...v)));
const skiBasis=(x,y)=>new T.Matrix4().makeBasis(x,y,new V().crossVectors(x,y));
const skiRotate=(v,m)=>v.clone().applyMatrix4(m);
const skiOffset=(origin,axis,d)=>origin.clone().addScaledVector(axis,d);
function skiBend(a,b,pole,l,r){
 const dir=b.clone().sub(a),dist=Math.max(.001,dir.length());dir.multiplyScalar(1/dist);
 const along=clamp((l*l-r*r+dist*dist)/(2*dist),0,dist);
 const out=pole.addScaledVector(dir,-dir.dot(pole)).normalize();
 return skiOffset(a,dir,along).addScaledVector(out,Math.sqrt(Math.max(.001,l*l-along*along)))
}
// Use a rigid frame for each panel with a small longitudinal correction at
// the joints. No pose, collision or input data is written back to the solver.
function skiWedge(s){
 if(s.air||s.fall||s.stance%2)return 0;
 return clamp((s.old?.y||0)*1.25)*(1-smooth(4,10,s.speed))
}
function poseSkier(s,ready,out,colors,female=keyframes[4].p===keyframes[4].alternate){
 const rest=keyframes[4],p=female?rest.alternate:rest.original;
 colors.set(rest.c);
 const b=skiBind[+female],panels=riderPanels,boot=gearBytes.indexOf(0),shin=gearBytes.indexOf(2);
 const boot2=gearBytes.indexOf(0,shin),shin2=gearBytes.indexOf(2,boot2),jacket=gearBytes.indexOf(1,shin2);
 const [thigh,thigh2,sleeve,cuff,sleeve2,cuff2,neck]=panels;
 out.fill(0,0,boot*3);
 const X=new V(1,0,0),Y=new V(0,1,0);
 function bind(from,to,origin,target,matrix){
  const e=matrix.elements,tx=target.x,ty=target.y,tz=target.z;
  for(let i=3*from;i<3*to;i+=3){
   const x=p[i]/14000-origin.x,y=p[i+1]/14000-origin.y,z=p[i+2]/14000-origin.z;
   out[i]=tx+x*e[0]+y*e[4]+z*e[8];
   out[i+1]=ty+x*e[1]+y*e[5]+z*e[9];
   out[i+2]=tz+x*e[2]+y*e[6]+z*e[10]
  }
 }
 function bone(from,to,a,c,u,v){
  const d=c.clone().sub(a),f=v.clone().sub(u),k=f.length()/d.length();
  d.normalize();f.normalize();
  const m=new T.Matrix4().makeRotationFromQuaternion(new T.Quaternion().setFromUnitVectors(d,f));
  const e=m.elements;
  for(let j=0;j<3;j++)for(let i=0;i<3;i++)e[i+4*j]+=(k-1)*f.getComponent(i)*d.getComponent(j);
  bind(from,to,a,u,m)
 }
 const fall=!!s.fall,flight=!ready&&s.air>0,phase=flight?clamp(1-s.air/s.airtime):0;
 const fold=smooth(0,.32,phase)*(1-smooth(.64,.98,phase)),grab=fold*clamp(s.grab||0);
 const sw=s.stance%2?-1:1;
 const t=ready?clockT:s.t,breath=Math.sin(t*1.9);
 const edge=ready||flight||fall?0:clamp(s.edge*sw,-1,1);
 const e=ready||flight||fall?0:clamp((s.skiArc??s.edge)*sw,-1,1);
 const bite=abs(e),brake=ready||flight||fall?0:clamp((s.old?.y||0)*1.25);
 const wedge=ready?0:skiWedge(s);
 const tuck=ready||flight?0:clamp(s.tuck||0);
 const press=ready?0:clamp(s.press||0,-1,1);
 const load=ready?0:clamp(Math.max((s.charging||0)/.6,s.landing||0,brake*.76,tuck*.93,fold,fall?.67:0));
 // Feet lead the edge change. Only a sustained, loaded arc brings the
 // pelvis all the way inside. On release retract the legs under the jacket.
 const travel=ready||flight||fall?0:smooth(1,8,s.speed)*(1-wedge);
 const pressure=ready||flight||fall?0:clamp(s.turnLoad??bite);
 const release=travel*(1-smooth(.06,.94,bite))*clamp(1.62*pressure+
  smooth(0,.13,s.rollOver||0)*smooth(.08,.72,abs((s.drive||0)-e*sw)));
 const carve=bite*(.64+.24*travel+.12*smooth(.12,.82,pressure));
 const side=sg(e),incline=carve*63*rad,ankleRoll=-edge*63*rad;
 const cant=Math.sin(abs(ankleRoll)),rise=.062*cant-.024*(1-Math.cos(ankleRoll));
 // Swing about the outside binding. The extended leg supports the arc,
 // the inside knee folds forward. Keep the upper body quieter than the legs.
 const reach=(female?.828:.863)-.196*load-.104*grab+.009*breath-
  travel*.085*(1-.7*load)-.166*release+.112*carve;
 const lean=ready?.027*breath:side*(reach*Math.sin(incline)-.10*carve);
 const cy=.037+rise+reach*Math.cos(incline)-.042*carve;
 const hips=new V(lean,cy,.046+.123*load-.208*press+.055*travel+.048*carve+.060*release);
 const roll=-side*carve*(.57-.13*carve);
 const tilt=-.16-.27*load-.30*tuck-.40*grab-travel*.17*(1-.7*load)-.19*release-.18*carve;
 const yaw=ready?.10+.049*breath:(s.slip||0)*(1-wedge)*.63+e*.19;
 const body=new T.Matrix4().makeRotationFromEuler(new actor.rotation.constructor(tilt,yaw,roll,'YZX'));
 const core=body.clone().multiply(skiBasis(b[17],b[18]).transpose());
 bind(jacket,sleeve,b[16],hips,core);
 const joint=j=>skiRotate(b[j].clone().sub(b[16]),core).add(hips);
 const head=joint(19),look=ready?-.08+.045*breath:-(s.drive||0)*.22+e*.18+(sw<0&&!flight?.99:0);
 const gaze=new T.Matrix4().makeRotationFromEuler(new actor.rotation.constructor(-.055-.18*tuck,look,roll*.45,'YXZ'));
 bind(neck,count,b[19],head,gaze.multiply(skiBasis(b[20],b[21]).transpose()));
 const parts=[];
 for(let i=0;i<2;i++){
  const k=2*i-1,h=i*5,a=10+3*i;
  const inner=Math.max(0,e*k),spread=.164+.038*bite+.103*wedge+.022*load;
  const tip=k*(.246*wedge+.47*grab-.063*fold);
  const pitch=.21*fold+.25*grab*k-.27*press;
  const rotation=new T.Matrix4().makeRotationFromEuler(new actor.rotation.constructor(pitch,tip,ankleRoll,'YXZ'));
  const foot=new V(k*spread,.037+rise+.77*abs(Math.sin(.27*press))+.12*grab*(1+k),-.139*inner+.047*k*fold);
  const ank=skiRotate(new V(0,.112,.032),rotation).add(foot);
  // The source suit is side-on, so use symmetric pelvis sockets rather
  // than inheriting the snowboarder's staggered front and rear hips.
  const hip=skiRotate(new V(k*(female?.11:.104),0,0),body).add(hips);
  if(carve<.36)hip.lerp(joint(h+4),1-smooth(0,.36,carve));
  const knee=skiBend(ank,hip,new V(.07*e+.05*k*(1-bite),.06,-1),female?.395:.409,female?.413:.425);
  const shoe=rotation.clone().multiply(skiBasis(new V().crossVectors(b[h+1],Y),Y).transpose());
  bind(i?boot2:boot,i?shin2:shin,b[h],foot,shoe);
  bone(i?shin2:shin,i?thigh2:thigh,b[h+2],b[h+3],ank,knee);
  bone(i?thigh2:thigh,i?jacket:boot2,b[h+3],b[h+4],knee,hip);
  const shoulder=joint(a);
  const short=s.rhythm===2&&s.beats&&s.beatSide===k?1-smooth(.04,.32,s.t-s.beatAt):0;
  const plant=ready||flight?0:Math.max(short,clamp((s.rollOver||0)/.24)*Math.max(0,k*(s.drive||0)));
  const push=ready||s.stop||flight?0:clamp(1-s.d/4);
  const outside=bite-inner;
  const wrist=shoulder.clone().add(new V(k*(.188+.208*outside+.034*inner+.22*fold-.27*tuck),
   -.326+.17*tuck+.115*fold-.129*inner+.098*outside,-.31-.12*tuck+.59*push-.074*plant+.095*inner));
  if(!i&&grab)wrist.lerp(new V(-.095,foot.y+.09,-.26),grab);
  const elbow=skiBend(shoulder,wrist,new V(k*.73,-.83,.67),female?.293:.309,female?.269:.284);
  const upper=i?sleeve2:sleeve,lower=i?cuff2:cuff;
  bone(upper,lower,b[a],b[a+1],shoulder,elbow);
  bone(lower,i?neck:sleeve2,b[a+1],b[a+2],elbow,wrist);
  const hand=wrist.clone().lerp(elbow,-.24);
  const len=female?1.104:1.17;
  // Sweep the outside pole clear of the loaded knee instead of dropping
  // its basket between the skis. The downhill hand can still plant.
  const sweep=outside*travel*(1-plant);
  const down=Math.min(.99,Math.max(.08,(hand.y-.012)/len))*(1-.43*tuck-.41*fold-.11*bite-.38*sweep);
  const lateral=k*(.146+.15*inner+.07*fold+.46*sweep),trail=Math.sqrt(Math.max(0,1-down*down-lateral*lateral));
  const pole=new V(lateral,-down,trail*(1-.93*plant)).normalize();
  if(!flight&&-pole.y*len>hand.y){pole.y=-(hand.y-.008)/len;pole.z=Math.sqrt(Math.max(0,1-pole.y*pole.y-lateral*lateral))}
  parts.push({foot,rotation,hand,pole,len})
 }
 return parts
}
// Four board profiles share a compact mesh. The narrow waist, lifted tips,
// metal edges, toe and heel pieces and boot catches move with each foot.
const skiCache=new Map(),skiMounts=new WeakMap();
function skiHardware(id,pole){
 const key=id*2+Number(pole);
 if(skiCache.has(key))return skiCache.get(key);
 const g=skiBoards.get(id)||skiBoards.get(0),shape=skiShape(id);
 const coat=gearRGB(g.color),flash=gearRGB(g.accent),steel=[.62,.75,.84],boot=[.048,.077,.104],ice=[.86,.96,1];
 const points=[],paint=[];
 function quad(a,b,c,d,color){
  for(const v of [a,b,c,c,d,a]){points.push(...v);paint.push(...color)}
 }
 function connect(a,b,color){
  for(let j=0;j<a.length;j++){const n=(j+1)%a.length;quad(a[j],a[n],b[n],b[j],color)}
 }
 function block(x,y,z,w,h,d,color){
  const ring=v=>[[x-w,v,z-d],[x+w,v,z-d],[x+w,v,z+d],[x-w,v,z+d]];
  const a=ring(y-h),b=ring(y+h);connect(a,b,color);quad(...a,color);quad(...b,color)
 }
 if(pole){
  function shaft(y,h,r,q,color){
   const ring=(t,r)=>Array.from({length:8},(_,j)=>[r*Math.cos(j*PI/4),t,r*Math.sin(j*PI/4)]);
   connect(ring(y,r),ring(h,q),color)
  }
  shaft(.069,-.101,.02,.017,boot);shaft(.078,.063,.024,.024,flash);
  shaft(-.10,-.51,.012,.011,flash);shaft(-.51,-.9,.011,.009,boot);
  shaft(-.9,-1,.009,.006,boot);shaft(-.924,-.936,.046,.046,boot);
  shaft(-.916,-.924,.006,.046,flash);shaft(-.936,-.942,.046,.006,boot)
 }else{
  const length=[.899,.862,.85,.943][shape],waist=[.046,.039,.047,.061][shape];
  let previous;
  for(const t of [-1,-.988,-.97,-.94,-.89,-.82,-.73,-.65,-.61,-.57,-.52,-.48,-.44,-.34,-.18,0,.19,.37,.56,.64,.70,.75,.87,.92,.97,.99,1]){
   const a=abs(t),tip=smooth(.78,1,a),wide=waist+(.022*a*a);
   const w=wide*(1-.76*smooth(.955,1,a)),z=length*t-.034;
   const y=-.024+tip*(t<0?(shape===3?.127:.09):shape===2?.092:.038);
   const next=[[-w,y,z],[w,y,z],[w,y+.017,z],[-w,y+.017,z]];
   if(previous){
    const c=a>.97?ice:t<-.89||t>0&&a>.7&&a<=.75||t<-.46&&t>-.63?flash:a>.645||a<.25?coat:boot;
    quad(previous[0],next[0],next[1],previous[1],a>.78?flash:coat);
    quad(previous[3],next[3],next[2],previous[2],c);
    for(const j of [0,1])quad(previous[j],previous[3-j],next[3-j],next[j],steel)
   }else quad(...next,steel);
   previous=next
  }
  quad(...previous,steel);
  block(0,-.004,0,.048,.009,.203,boot);
  for(const k of [-1,1]){
   block(0,.018,k*.168,.052,.02,.03,steel);
   block(0,.045,k*.164,.047,.013,.027,coat);
   block(0,.06,k*.162,.031,.006,.018,flash);
   for(let j=0;j<3;j++)block(k*.066,.098+.029*j,.012,.009,.009,.047,j===2?flash:steel)
  }
 }
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.BufferAttribute(Float32Array.from(points),3));
 geo.setAttribute('pigment',new T.BufferAttribute(Float32Array.from(paint),3));
 skiCache.set(key,geo);return geo
}
let skiMaterial;
function fitSkis(mesh,parts,board,shadow=false){
 let rig=skiMounts.get(mesh);
 if(!parts&&!rig)return;
 if(!rig){
  skiMaterial??=shader('attribute vec3 pigment;varying vec3 color;void main(){color=pigment;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   'varying vec3 color;void main(){gl_FragColor=vec4(color,1.);}');
  rig=Array.from({length:4},(_,i)=>{
   const m=new T.Mesh(skiHardware(board,i>=2),shadow?shActor.material:skiMaterial);
   m.frustumCulled=false;mesh.add(m);return m
  });
  skiMounts.set(mesh,rig)
 }
 for(let i=0;i<4;i++){
  const m=rig[i];m.visible=!!parts;if(!parts)continue;
  const {foot,rotation,hand,pole,len}=parts[i%2];
  m.geometry=skiHardware(board,i>=2);
  if(i<2){m.position.copy(foot);m.quaternion.setFromRotationMatrix(rotation)}
  else{m.position.copy(hand);m.quaternion.setFromUnitVectors(new V(0,-1,0),pole);m.scale.y=len}
 }
}
