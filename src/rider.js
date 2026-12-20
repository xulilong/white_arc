let riderPanels,count,idxN,gearBytes,hairLimit,keyframes,riderGeo,xyz,clrs,vertBuf,colorBuf,regionID;
let headBegin,headEnd;
function installRider({rig,gear,shape,prefix}){
 const [vertices,indices,nposes]=new Uint32Array(rig,0,3);
 if(gear.length!==vertices||shape.length!==nposes*6*vertices)throw Error('装备网格不匹配');
 count=vertices;idxN=indices;gearBytes=gear;keyframes=[];
 let addr=12+2*idxN;
 for(let i=0;i<nposes*2;i++){
  const p=new Int16Array(rig,addr,count*3);addr+=count*6;
  const c=new Uint8Array(rig,addr,count*3);addr+=count*3+count%2;
  if(prefix&&!arcFiles.first.includes(i)){keyframes.push(null);continue}
  const alternate=new Int16Array(p.length),start=i*p.length;
  for(let j=0;j<p.length;j++)alternate[j]=Math.round(p[j]+shape[start+j]*(14000/900));
  keyframes.push({p,c,original:p,alternate})
 }
 // Unused poses (including the zero-weight switch blend) share the
 // neutral frame until the complete action set replaces this preview.
 if(prefix)keyframes=keyframes.map(frame=>frame||keyframes[4]);
 riderGeo=new T.BufferGeometry();xyz=new Float32Array(count*3);clrs=new Uint8Array(count*3);
 riderGeo.setIndex(new T.BufferAttribute(new Uint16Array(rig,12,idxN),1));
 vertBuf=new T.BufferAttribute(xyz,3).setUsage(T.DynamicDrawUsage);
 colorBuf=new T.BufferAttribute(clrs,3,true).setUsage(T.DynamicDrawUsage);
 // Tag the original seal and buckles as part of the low-detail head.
 // Keep the motion stream intact for head tracking and remote riders.
 const regions=gearBytes.slice();
 riderPanels=suitPanels(count);
 // Separate sleeves from torso panels so harnesses never paint onto a bent arm.
 for(let i=riderPanels[2];i<riderPanels[6];i++)if(gear[i]===1)regions[i]=10;
 for(let i=gear.indexOf(4);i<=gear.lastIndexOf(8);i++)if(regions[i]===0)regions[i]=9;
 regionID=new T.BufferAttribute(regions,1);
 riderGeo.setAttribute('position',vertBuf);riderGeo.setAttribute('shade',colorBuf);riderGeo.setAttribute('regionID',regionID);
 riderGeo.setAttribute('restPose',new T.BufferAttribute(keyframes[4].original,3));
 // The helmet pole is the neck pivot. Include the frame, seal, face and lens
 // in one contiguous span, excluding the cords attached to the jacket.
 headBegin=gear.indexOf(4)*3;headEnd=(gear.lastIndexOf(8)+1)*3;
 hairLimit=riderGeo.index.array.findIndex(i=>gearBytes[i]===6);
 if(hairLimit<0)hairLimit=idxN;
 riderGeo.setDrawRange(0,hairLimit)
}
installRider(initialRig);
let rideMat=shader(`attribute vec3 shade;varying vec3 c;varying vec3 vpos;uniform float lumi;
void main(){vec4 p=modelViewMatrix*vec4(position,1.);vpos=p.xyz*mat3(viewMatrix);
 c=(shade*vec3(.96,.998,1.05))*lumi;
 gl_Position=projectionMatrix*p;}`,`
 uniform vec4 arcAir;varying vec3 c;varying vec3 vpos;
 void main(){vec3 n=normalize(cross(dFdx(vpos),dFdy(vpos)));vec3 e=normalize(-vpos);
 float rim=pow(max(0.,1.-abs(dot(n,e))),2.4);
 vec3 z=c+vec3(.049,.091,.12)*rim*max(0.,dot(n,vec3(.31,.78,-.49)));
 float key=clamp(dot(n,vec3(.50,.65,-.57)),0.,1.);
 z*=vec3(.98,.993,1.)+.085*key;
 z+=rim*(.34+.66*key)*mix(vec3(.078,.145,.19),vec3(.66,.31,.106),arcAir.x);
 z+=z*vec3(.21,.054,-.069)*arcAir.x*key;
 z*=1.-arcAir.y*.076;
 float sunlit=max(0.,dot(n,vec3(-.52,.63,-.57)));
 z+=arcAir.w*(z*vec3(.235,.186,.113)*sunlit+rim*sunlit*vec3(.34,.296,.21));
 z+=vec3(.061,.089,.142)*max(0.,-n.y)*(.43+.57*arcAir.w);
 z+=vec3(.264,.132,.046)*arcAir.x*rim*key;
 // Keep bright seams in a white jacket readable against the lit slope.
 vec3 shoulder=max(z-.814,vec3(0.));
 z+=shoulder/(1.+3.45*shoulder)-shoulder;
 gl_FragColor=vec4(z,1.);}`,{lumi:1});
const mount=new T.Group(),actor=new T.Mesh(riderGeo,rideMat);
actor.rotation.order='YXZ';actor.frustumCulled=false;mount.add(actor);scene.add(mount);
const shTarget=new T.WebGLRenderTarget(smallDevice?192:320,smallDevice?192:320,{depthBuffer:false}),shScene=new T.Scene(),shCam=new T.Camera();
const shActor=new T.Mesh(riderGeo,shader(`uniform vec4 arcAir;void main(){vec3 d=(modelMatrix*vec4(position,1.)).xyz;
 gl_Position=vec4((d.xz+mix(vec2(.89,.52),vec2(-1.2,.96),arcAir.x)*d.y)*.38,0.,1.);}`,`
 void main(){gl_FragColor=vec4(1.);}`,{},{depthTest:false,depthWrite:false}));
shActor.frustumCulled=false;shActor.matrixAutoUpdate=false;shScene.add(shActor);
snowMat.uniforms.mask={value:shTarget.texture};
snowMat.fragmentShader=snowMat.fragmentShader.replace('uniform sampler2D grain;','uniform sampler2D grain;uniform sampler2D mask;').replace('c=mix(c,vec3(.29',`
 vec2 sampleAt=rel*.19+.5;
 if(max(abs(rel.x),abs(rel.y))<2.61){
 float m=0.;for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)m+=texture2D(mask,sampleAt+vec2(float(i),float(j))*.0055).r;
 c*=vec3(1.)-vec3(.038,.031,.022)*m*(.56+.44*rider.y);
 }
 c=mix(c,vec3(.29`);
const axisFlip=new V(),hip=new V(),flipRotation=new T.Quaternion();
function invertBody(mesh,angle,yaw){
 if(!angle)return;
 // Keep the centre of rotation inside the tucked rider, with the axis across the fall line.
 axisFlip.set(Math.cos(yaw),0,Math.sin(yaw));
 flipRotation.setFromAxisAngle(axisFlip,angle);
 mesh.quaternion.premultiply(flipRotation);
 hip.set(0,.69,0).applyQuaternion(flipRotation);
 mesh.position.sub(hip);mesh.position.y+=.69
}
let pivotX=0,pivotZ=0,fallPos=0;
function blendRiderPose(s,ready,xyz,clrs){
 let direction=abs(s.stance%2)?-1:1,effEdge=s.edge*leadSign,crouch=s.tuck,fl=s.fall?1.658-s.fall:0;
 let falling=s.fall?smooth(0,.44,fl)*(1-smooth(.78,1.38,fl)):0;
 let e=ready?-.025:effEdge;
 let weight=clamp(4-e*4*direction,0,8),a=Math.floor(weight),b=Math.min(8,a+1),k=weight-a;
 let c=0,amt=0;
 if(s.fall){c=s.fallDir*direction<0?16:17;amt=clamp(falling*1.38+.24*(1-fl/1.38))}
 else if(s.air){
  // Extend off the lip, pull up the knees, then open to spot the landing.
  // Fractional flight time keeps short hops and large kickers in sync on replay.
  const p=clamp(1-s.air/Math.max(.001,s.airtime));
  const gather=smooth(.055,.29,p),open=smooth(.67,.94,p);
  a=11;b=12;c=10;
  k=gather*Math.max(smooth(.03,.91,s.grab),s.somersault?.74*(1-open):0);
  amt=.72*(1-smooth(0,.16,p))+.23*open*(1-k)+.14*gather*(1-open)*(1-k)
 }
 else if(s.onBox){
  c=10;amt=.51+.07*Math.sin(s.d*1.4)
 }
 else if(abs(s.press)>.033){c=s.press>0?13:14;amt=clamp(abs(s.press))*(1-.12*Math.sin(abs(s.pivot)))}
 else if(s.charging||s.landing>.03||s.low>.15||s.lipLift){
  // The board touches first. Knees absorb the impact over the following 110 ms.
  const absorb=smooth(.02,.76,s.landing)*(1-.77*smooth(.78,1,s.landing));
  c=10;amt=clamp(Math.max(smooth(0,.60,s.charging),absorb,s.low*.87,s.lipLift*.48))
 }
 else if(s.impact||s.stumble>.11||s.danger>.06){c=15;amt=clamp(Math.max(s.stumble,s.danger,s.impact/HIT_WINDOW))}
 else if(crouch>.07){c=9;amt=crouch}
 else{
  // Unweight at edge release. Keep the low hand planted through the apex.
  const flat=1-smooth(.08,.95,abs(e));
  c=10;amt=ready?.035+.022*Math.sin(clockT*1.76):
    flat*(.083+.103*s.turnLoad+.24*Math.sin(PI*s.rollOver/.26)*smooth(.06,.63,abs(s.drive))+.018*Math.sin(s.d*.57)
     +.33*smooth(.12,.72,abs(s.slip)))
 }
 let alt=clamp(s.switchF);
 if(s.foot||s.air)alt=abs(Math.round(s.spinStart/PI)%2);
 let set=alt>.5?18:0,other=18-set,tip=Math.min(alt,1-alt);
 let ka=keyframes[set+a],kb=keyframes[set+b],kc=keyframes[set+c],kd=keyframes[other+(amt>.55?c:a)];
 let w0=(1-amt)*(1-k)*(1-tip),w1=(1-amt)*k*(1-tip),w2=amt*(1-tip),w3=tip;
 for(let j=0;j<xyz.length;j++){
  xyz[j]=(ka.p[j]*w0+kb.p[j]*w1+kc.p[j]*w2+kd.p[j]*w3)/14000;
  clrs[j]=ka.c[j]*w0+kb.c[j]*w1+kc.c[j]*w2+kd.c[j]*w3;
 }
}
// Let the legs steer underneath a quieter torso on brushed short turns.
// Apply in board space before the helmet and live accessories are attached.
function separateTurns(s,v){
 if(s.fall||s.air||s.foot||s.onBox||s.low>.5||abs(s.slip)<.045)return;
 const a=-leadSign*s.slip*.56*smooth(.045,.36,abs(s.slip))*(1-smooth(.12,.5,s.low));
 const co=Math.cos(a)-1,si=Math.sin(a);
 for(let i=0;i<v.length;i+=3){
  const k=smooth(.55,1.09,v[i+1]);if(!k)continue;
  const x=v[i],z=v[i+2];
  v[i]+=k*(co*x-si*z);v[i+2]+=k*(si*x+co*z)
 }
}
// Orient the gaze towards the next arc before the board finishes rolling.
// All moving cues use recorded state, so a scrub and a live run agree.
function leadGaze(s,ready,v){
 if(headBegin<0||headEnd<=headBegin)return;
 if(s.switchF>.01&&s.switchF<.99&&!s.foot&&!s.air)steadyHead(v);
 if(s.fall)return;
 const angle=ready?.082*Math.sin(clockT*.91)+.025*Math.sin(clockT*1.71):
  leadSign*(s.stance%2?-1:1)*(.13*s.drive-.069*s.edge);
 if(!(abs(angle)>.001))return;
 const x=v[headBegin],z=v[headBegin+2],co=Math.cos(angle),si=Math.sin(angle);
 for(let i=headBegin;i<headEnd;i+=3){
  const a=v[i]-x,b=v[i+2]-z;
  v[i]=x+co*a-si*b;v[i+2]=z+si*a+co*b
 }
}
// Choose a real moment near the event. Do not seek, rotate the ring or advance physics.
function recapPose(){
 const frames=focusReel?.frames||clip;
 let pose=null,best=-Infinity;
 for(const f of frames){
  if(!f||f.fall||f.impact||f.danger>.4||f.stumble>.25||f.speed<1)continue;
  const away=focusReel?abs(f.t-focusReel.at):0;
  if(away>2.5)continue;
  const air=f.air&&f.airtime?Math.sin(PI*f.air/f.airtime):0;
  const score=air>0?1.8+2*air+f.grab*.72+(f.somersault?.3:0):
   Math.max(abs(f.edge),abs(f.press)*1.25,f.tuck*.7)+f.turnLoad*.12;
  const rank=score-.15*away+Math.min(25,f.speed)*.004;
  if(rank>best){best=rank;pose=f}
 }
 return pose
}
// Re-light the recorded stance in its own scene. Fit the visible silhouette
// (including the board) once, even for inverted, switch and deep carve poses.
function posePortrait(hero,camera,pose){
 const {position,shade}=hero.geometry.attributes;
 if(alpineMode)fitSkis(hero,poseSkier(pose,false,position.array,shade.array),save.board);
 else{fitSkis(hero,null);blendRiderPose(pose,false,position.array,shade.array);leadGaze(pose,false,position.array)}
 position.needsUpdate=shade.needsUpdate=true;
 hero.scale.x=leadSign;
 hero.position.set(0,0,0);
 hero.rotation.set(pose.air?.13*Math.sin(TWO*pose.air/pose.airtime):Math.atan(pose.rampPitch),0,0);
 invertBody(hero,flipAngle(pose),0);
 dressExtras(hero,save,position.array,1,pose.speed);
 const angle=leadSign===1?-2.34:-1.23;
 camera.position.set(leadSign*Math.sin(angle)*2.6,pose.air?-.44:.48,Math.cos(angle)*2.6);
 camera.lookAt(0,.75,0);camera.rotateZ(pose.air?.47:.22+.12*pose.edge);
 camera.zoom=1;camera.updateProjectionMatrix();camera.updateMatrixWorld();hero.updateMatrixWorld();
 const matrix=new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse).multiply(hero.matrixWorld);
 const v=new V(),min=new V(Infinity,Infinity,Infinity),max=new V(-Infinity,-Infinity,-Infinity);
 for(let i=0;i<position.count;i++){
  if(gearBytes[i]===6&&riderGeo.drawRange.count===hairLimit)continue;
  v.fromBufferAttribute(position,i).applyMatrix4(matrix);min.min(v);max.max(v)
 }
 // Include both tips and pole baskets when framing the ski portrait.
 if(alpineMode)for(const child of skiMounts.get(hero)||[]){
  const pos=child.geometry.attributes.position,m=matrix.clone().multiply(child.matrix);
  for(let i=0;i<pos.count;i++){
   v.fromBufferAttribute(pos,i).applyMatrix4(m);min.min(v);max.max(v)
  }
 }
 camera.zoom=1.56/Math.max(max.x-min.x,max.y-min.y);
 camera.updateProjectionMatrix();
 camera.projectionMatrix.elements[8]=(min.x+max.x)*.5*camera.zoom;
 camera.projectionMatrix.elements[9]=(min.y+max.y)*.5*camera.zoom
}
function animatePlayer(s,dt,ready){
 animateCrossings(s);animateEscape(s,ready);
 // Play the get-up portion visually, without starting a second physics fall.
 if(s.rescueReady&&s.rescueAge<.9)s={...s,fall:.99*smooth(.9,.22,s.rescueAge)};
 const direction=abs(s.stance%2)?-1:1,fl=s.fall?1.658-s.fall:0;
 let prone=s.fall?smooth(.05,.38,fl)*(1-smooth(.72,1.29,fl)):0;
 let home=ready&&screenMode==='home';
 const look=screenMode==='fit'&&preview?preview:save;
 if(alpineMode){
  const limbs=poseSkier(s,ready,xyz,clrs);
  fitSkis(actor,limbs,look.board);fitSkis(shActor,limbs,look.board,true)
 }else{
  fitSkis(actor,null);fitSkis(shActor,null);
  blendRiderPose(s,ready,xyz,clrs);if(!ready)separateTurns(s,xyz);leadGaze(s,ready,xyz)
 }
 vertBuf.needsUpdate=colorBuf.needsUpdate=true;
 if(ready&&screenMode==='shop')return;
 dressExtras(actor,look,xyz,1,s.speed);
 const sweep=s.foot?-.094*Math.sin(2*s.pivot):0;
 actor.scale.x=leadSign;
 let yaw=ready?-((home?2.41:2.29)*leadSign+spinPreview):s.yaw+s.slip+s.yawSpin+sweep+prone*.96*s.fallSide;
 if(alpineMode){
  // A slow snowplough points downhill, while the shared solver still uses
  // the same braking slip and stop distance as a snowboard.
  if(ready)yaw=-2.68-spinPreview;
  else yaw-=s.slip*skiWedge(s)
 }
 const slope=slopeAt(s.d);
 const tilt=s.air?.13*Math.sin(2*PI*s.air/s.airtime)+s.takeoff*.15*(s.air/s.airtime)**4:
  Math.atan(slope+s.rampPitch)-Math.atan(slope);
 let roll=prone*(1.548+.068*Math.sin((fl-.37)*12)*Math.exp(-4.7*Math.max(0,fl-.37)))*s.fallDir*direction;
 if(s.onBox)roll+=s.railBalance*.18;
 actor.rotation.set(tilt,-yaw,roll,'YXZ');
 let pivot=s.foot?s.foot*.51*clamp(abs(s.press)):0;
 let px=pivot*(Math.sin(s.yaw)-Math.sin(s.yaw+s.pivot+sweep)),pz=pivot*(Math.cos(s.yaw+s.pivot+sweep)-Math.cos(s.yaw));
 pivotX=approach(pivotX,px,s.foot?30:8,dt);pivotZ=approach(pivotZ,pz,s.foot?30:8,dt);
 // Lift is measured vertically, never along the pitched mount's normal.
 // A few millimetres of clearance account for the raised paint on takeoff.
 const lift=s.loft+s.lipLift;
 actor.position.set(pivotX,.002+.015*smooth(0,.035,s.lipLift)+prone*.114,pivotZ);
 // Retract the board towards the centre of mass, easing back onto the
 // solver trajectory at contact. Never lift the collision or scoring point.
 if(s.air&&s.airtime&&!s.glide&&!s.thermal){
  const phase=1-s.air/s.airtime;
  actor.position.y+=(.08+.16*s.grab)*smooth(.035,.30,phase)*(1-smooth(.69,.98,phase))
 }
 invertBody(actor,flipAngle(s),s.yaw);
 if(prone>0){let min=0;
  let m=new T.Matrix4().makeRotationFromEuler(actor.rotation).elements;
  for(let i=0;i<xyz.length;i+=3)min=Math.min(min,xyz[i]*m[1]+xyz[i+1]*m[5]+xyz[i+2]*m[9]);
  actor.position.y=Math.max(.002,-min+.007);
 }
 mount.rotation.x=Math.atan(slope);mount.position.set(s.x,heightAt(s.d)+lift,-s.d);
 mount.updateMatrixWorld(true);
 if(ready&&screenMode==='fit'&&kitTab&&rack?.zoom&&rack.face)framePortrait(portrait?0:.54);
 rideMat.uniforms.lumi.value=1.05+.051*Math.sin(s.d*.224+s.x*.06)+.015*Math.sin(.67*s.d);
 shActor.matrix.copy(actor.matrixWorld);
 const shPose=shActor.matrix.elements;
 shPose[12]-=mount.position.x;shPose[13]-=mount.position.y;shPose[14]-=mount.position.z;
 shActor.matrixWorldNeedsUpdate=true;
 renderer.setRenderTarget(shTarget);renderer.setClearColor(0);renderer.render(shScene,shCam);renderer.setRenderTarget(null);
 snowMat.uniforms.rider.value.set(s.x+pivotX,Math.exp(-s.loft*5),-s.d+pivotZ+(matchType==='adventure'?depthBase(s.d):0));snowMat.uniforms.shadowAxis.value.set(Math.cos(yaw),Math.sin(yaw),0);
 // The beam follows the rider's travel, never a spin of the board.
 snowMat.uniforms.headlamp.value.set(Math.sin(s.yaw),-Math.cos(s.yaw),ready||s.fall?0:Math.exp(-s.loft*.25));
}
const snowN=990,particleGeo=new T.BufferGeometry(),snowPts=new Float32Array(snowN*3),snowVers=new Float32Array(snowN*3),life=new Float32Array(snowN),sSize=new Float32Array(snowN);
let pIndex=0,emitAcc=0;
// Fine crystals and diffuse spindrift share one fixed-size point pool.
const snowSh=shader(`attribute float age;attribute float diam;uniform float pixel;varying float opacity,haze;
 void main(){
  vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;
  haze=smoothstep(.037,.105,diam);
  float stretch=1.+haze*(1.-smoothstep(.0,.65,age))*.83;
  gl_PointSize=clamp(pixel*diam*stretch/max(.28,-p.z),1.,88.);
  opacity=smoothstep(.0,.26,age)*mix(.84,.17,haze)*smoothstep(.24,1.4,-p.z);
 }`,`
 uniform vec4 arcAir;varying float opacity,haze;
 void main(){
  vec2 xy=gl_PointCoord-.5;float q=dot(xy,xy);
  vec3 flake=mix(vec3(.907,.967,1.),vec3(1.,.873,.742),arcAir.x);
  flake-=haze*vec3(.086,.059,.017);
  gl_FragColor=vec4(flake,opacity*(1.-smoothstep(.008,.246,q)));
 }`,{pixel:pxh},{transparent:true,depthWrite:false});
particleGeo.setAttribute('position',new T.BufferAttribute(snowPts,3));particleGeo.setAttribute('age',new T.BufferAttribute(life,1));particleGeo.setAttribute('diam',new T.BufferAttribute(sSize,1));
const powder=new T.Points(particleGeo,snowSh);powder.frustumCulled=false;scene.add(powder);
const streakGeom=new T.BufferGeometry(),ns=420,ribbon=new Float32Array(3*4*ns),indices=[];
for(let j=0;j<ns;j++){let i=4*j;indices.push(i,i+1,i+2,i+2,i+1,i+3)}
streakGeom.setIndex(indices);streakGeom.setAttribute('position',new T.BufferAttribute(ribbon,3));
// Each end of a segment keeps its own slip and signed edge pressure. A
// negative slip selects the twin ski profile. No live rider uniforms here.
const trackProfile=new Float32Array(8*ns).fill(-1);
streakGeom.setAttribute('imprint',new T.BufferAttribute(trackProfile,2).setUsage(T.DynamicDrawUsage));
const furrow=new Float32Array(4*ns);
for(let i=0;i<ns;i++)furrow.set([-1,1,-1,1],i*4);
streakGeom.setAttribute('lip',new T.BufferAttribute(furrow,1));
let markMat=shader(`attribute float lip;attribute vec2 imprint;varying vec3 world,profile;
 void main(){profile=vec3(lip,imprint);vec4 p=modelViewMatrix*vec4(position,1.);world=vec3(position.x,p.z,position.z);gl_Position=projectionMatrix*p;}`,`
 uniform sampler2D grain;uniform vec4 arcAir;varying vec3 world,profile;
 void main(){
  float edge=profile.x,rub=profile.y,pressure=profile.z;
  float ridge=texture2D(grain,world.xz*.012).r-.5;
  float q=abs(edge);
  float fade=1.-smoothstep(6.,26.,abs(world.y));
  if(rub>=0.){
   // The base compresses a soft patch. Rolling onto steel deepens the
   // shaded cut and piles a little displaced snow outside the turn.
   float depth=abs(pressure),bite=smoothstep(.025,.21,depth)*(1.-rub);
   float bed=1.-smoothstep(.18,1.,abs(edge+ridge*(.13+.28*rub)));
   float e=-sign(pressure)*edge+ridge*(.07+.08*depth);
   float aa=min(.28,.42*fwidth(edge));
   float trough=1.-smoothstep(.0,.74+aa,abs(e+.15));
   float cut=1.-smoothstep(.02,.24+aa,abs(e+.055));
   float crest=1.-smoothstep(.03,.48+aa,abs(e-.42+ridge*.16));
   float shade=mix((.05+.103*rub)*bed,(.084+.13*depth)*trough+(.078+.124*depth)*cut,bite);
   float light=bite*crest*(.11+.36*depth)*(.92+.52*ridge);
   vec3 shadow=mix(vec3(.099,.201,.332),vec3(.224,.179,.31),arcAir.x);
   vec3 snow=vec3(.985,.995,1.)-arcAir.x*vec3(0.,.062,.14);
   float alpha=shade+light;
   vec3 ink=mix(shadow,snow,light/max(alpha,.0001));
   gl_FragColor=vec4(ink,fade*alpha*(1.-smoothstep(.76,1.,q)));
   return;
  }
  float lip=smoothstep(.23,.72,q+ridge*.55);
  vec3 c=mix(vec3(.052,.192,.349),vec3(.94,.977,1.),lip);
  gl_FragColor=vec4(c,fade*(.295+.22*lip)*(1.-smoothstep(.72,1.,q)));
 }`,{grain:dust},{transparent:true,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1,depthWrite:false});
let track=new T.Mesh(streakGeom,markMat);track.frustumCulled=false;scene.add(track);let oldTrack=null,trackN=0;
// Soft snow lifted by the edge moves more slowly than the visible crystals.
// Emit by travelled distance so the fan stays continuous at 30 and 60 fps.
// All quads share a fixed buffer, a single draw and the terrain's grain map.
function makeSnowFan(){
 const capacity=48,geometry=new T.BufferGeometry(),uv=[],tri=[];
 const xyz=new Float32Array(capacity*12),shape=new Float32Array(capacity*16);
 const slots=Array.from({length:capacity},()=>({age:1}));
 for(let i=0;i<capacity;i++){
  const j=4*i;tri.push(j,j+1,j+2,j+2,j+1,j+3);uv.push(-1,-1,1,-1,-1,1,1,1)
 }
 geometry.setIndex(tri);attr(geometry,'uv',uv,2);
 const centers=new T.BufferAttribute(xyz,3).setUsage(T.DynamicDrawUsage);
 const sizes=new T.BufferAttribute(shape,4).setUsage(T.DynamicDrawUsage);
 geometry.setAttribute('position',centers);geometry.setAttribute('plume',sizes);
 const mat=shader(`
  attribute vec4 plume;varying vec2 q,grainAt;varying float strength;
  void main(){
   vec4 p=modelViewMatrix*vec4(position,1.);
   q=uv;grainAt=vec2(plume.w,plume.w*.41)+uv*(.0025+.002*plume.x);
   strength=plume.y*smoothstep(.76,2.54,-p.z);
   p.xy+=vec2(uv.x+uv.y*plume.z,uv.y*.84)*plume.x;
   gl_Position=projectionMatrix*p;
  }`,`
  uniform sampler2D grain;uniform vec4 arcAir;
  varying vec2 q,grainAt;varying float strength;
  void main(){
   float n=texture2D(grain,grainAt).r+.46*texture2D(grain,grainAt*3.7).r;
   float loft=clamp(.46+.52*q.y+.36*(n-.68),0.,1.);
   float cloud=1.-smoothstep(.025,.98,dot(q,q)+.52*(n-.68));
   vec3 cold=mix(vec3(.434,.582,.778),vec3(.963,.984,1.),loft);
   vec3 warm=mix(vec3(.61,.626,.808),vec3(1.,.953,.846),loft);
   vec3 c=mix(cold,warm,arcAir.x)+(.11+.12*arcAir.w)*loft;
   gl_FragColor=vec4(c,cloud*strength*(.79+.32*n));
  }`,{grain:dust},{transparent:true,depthWrite:false});
 const mesh=new T.Mesh(geometry,mat);mesh.frustumCulled=false;mesh.visible=false;scene.add(mesh);
 let head=0,carry=0,priorX=0,priorD=0,linked=false;
 function reset(){
  mesh.visible=linked=false;head=carry=0;
  for(const v of slots)v.age=1
 }
 function update(s,dt,x,d,dir,side,contact,load,origin=0,base={x:0,y:0,z:0}){
  mesh.position.set(base.x-origin,base.y,base.z);
  if(dt<=0)return;
  const length=linked?Math.hypot(x-priorX,d-priorD):0;
  if(!contact||length>3.8||d<priorD-.25)carry=0;
  else if(length>0&&load>.055){
   const stride=lowQuality?.31:.235;
   for(let l=stride-carry;l<=length;l+=stride){
    const t=l/length,at=mix(priorD,d,t),p=mix(priorX,x,t);
    const burst=s.landing>.45||s.fall;
    for(let i=0;i<(burst?2:1);i++){
     const v=slots[head++%capacity],sign=i?-side:side;
     const salt=(Math.sin(at*7.19+sign)+1)*.5;
     v.age=(1-t)*dt;v.load=load;v.side=sign;v.salt=salt;
     v.x=p+sign*(alpineMode?.20:.075);v.y=heightAt(at)+.042;v.d=at;
     const out=sign*(.83+load*(2.14+salt*2.61));
     v.dx=out*Math.cos(dir)+.45+.26*Math.cos(.28*(s.t||0));v.dz=out*Math.sin(dir)-s.speed*.069;
     v.up=(.76+load*(2.47+.98*salt));v.span=.29+.25*load
    }
   }
   carry=(carry+length)%stride
  }
  priorX=x;priorD=d;linked=contact;
  let n=0;
  for(const v of slots){
   if(v.age>=1||v.age>=v.span)continue;
   const a=v.age,t=a/v.span;
   v.age+=dt;
   const r=(.115+(1.42+.65*v.salt)*a)*(.62+.92*v.load);
   const alpha=(.17+.49*v.load)*(1-smooth(.11,1,t))*smooth(0,.072,t);
   const px=v.x+a*v.dx,py=v.y+a*(v.up-4.95*a),pz=-v.d+a*v.dz;
   for(let j=4*n;j<4*n+4;j++){
    xyz[3*j]=px-base.x;xyz[3*j+1]=py-base.y;xyz[3*j+2]=pz-base.z;
    shape[4*j]=r;shape[4*j+1]=alpha;shape[4*j+2]=v.side*.41;shape[4*j+3]=v.salt
   }
   n++
  }
  mesh.visible=n>0;geometry.setDrawRange(0,n*6);
  if(n)centers.needsUpdate=sizes.needsUpdate=true
 }
 return {reset,update}
}
const snowFan=makeSnowFan(),sprayBase={x:0,y:0,z:0};
// Move surviving particle and edge samples together on a window change.
// OldTrack remains in doubles so a turn can straddle two windows.
function pinSpray(d,origin){
 const z=d>4096?-Math.floor(d/256)*256:0;
 if(z===sprayBase.z)return;
 const x=z?Math.trunc(origin/128)*128:0,y=z?Math.trunc(heightAt(d)/128)*128:0;
 for(const a of [ribbon,snowPts])for(let i=0;i<a.length;i+=3){
  a[i]+=sprayBase.x-x;a[i+1]+=sprayBase.y-y;a[i+2]+=sprayBase.z-z
 }
 Object.assign(sprayBase,{x,y,z});streakGeom.attributes.position.needsUpdate=true
}
function deposit(points,i){
 for(let j=0;j<points.length;j+=3){
  points[j]-=sprayBase.x;points[j+1]-=sprayBase.y;points[j+2]-=sprayBase.z
 }
 ribbon.set(points,i)
}
function clearParticles(){
 sprayBase.x=sprayBase.y=sprayBase.z=0;
 snowFan.reset();ribbon.fill(0);trackProfile.fill(-1);life.fill(0);
 oldTrack=null;emitAcc=trackN=pIndex=0;pivotX=pivotZ=0;
 streakGeom.attributes.imprint.needsUpdate=streakGeom.attributes.position.needsUpdate=true
}
function snowFX(s,dt,ready){
 // Throw the accumulated crest towards the outside of the turn. The
 // direction is taken from the loaded edge, even with a trace of old slip.
 const bite=abs(s.edge)*(.26+.35*(s.turnLoad||0));
 const unload=.19*Math.sin(PI*s.rollOver/.26);
 let factor=s.fall?1.65:clamp((s.powder?.49:0)+abs(s.slip)*1.67+bite+unload+.47*s.landing+.22*abs(s.press),0,1.2);
 const side=-sg((abs(s.slip)>.15?s.slip:s.edge)||s.slip||s.yaw||1);
 const dir=s.yaw+s.slip,sinDir=Math.sin(dir),cosDir=Math.cos(dir);
 // Project the 13 cm half-base onto the slope. Its contact point moves
 // back towards the board centre as the rider rolls high on edge.
 const offset=alpineMode?.1*Math.tanh(4*s.edge):.13*Math.tanh(3.2*s.edge)*Math.cos(1.1*s.edge);
 // Imprints and spray are deposited in mountain coordinates. Match the
 // terrain's floating origin, including when a replay seeks to another fork.
 const origin=matchType==='adventure'?mountainX(s.d):0;
 pinSpray(s.d,origin);
 track.position.set(sprayBase.x-origin,sprayBase.y,sprayBase.z);powder.position.copy(track.position);
 const x=s.x+origin-.46*sinDir+offset*(alpineMode?1:cosDir);
 const d=s.d-.46*cosDir-(alpineMode?0:offset*sinDir);
 const contact=!s.air&&!s.lipLift&&!s.onBox&&!ready&&s.speed>1.2;
 const soft=s.powder&&!s.ice,load=clamp((factor+.13*bite+.44*s.landing)*(soft?1.12:s.ice?.16:1))*smooth(2,15,s.speed);
 snowFan.update(s,dt,x,d,dir,side,contact,load,origin,sprayBase);
 if(contact){
  if(s.fall)oldTrack=null;
  if(!oldTrack||Math.hypot(x-oldTrack[0],d-oldTrack[1])>.055){
   // Use the solver's filtered roll and load, also present in replays.
   // Half-width includes the displaced lip, not just the steel incision.
   const rub=alpineMode?-1:smooth(.065,1.06,abs(s.slip));
   const pressure=alpineMode?0:s.edge*(.64+.36*clamp(s.turnLoad||0))*(s.ice?.68:1)*(1-rub);
   const depth=abs(pressure);
   const width=alpineMode?(.029+.058*abs(s.edge)+.178*abs(s.slip)+s.boostFX*.038)*(soft?1.61:s.ice?.66:1)*.66:
    (mix(.106,.024+.042*depth,smooth(0,.17,depth))+.103*rub)*(soft?1.28:s.ice?.8:1);
   const heading=alpineMode?dir:s.yaw;
   const ex=width*Math.cos(heading),ez=width*Math.sin(heading);
   const left=heightAt(d+ez)+.014,right=heightAt(d-ez)+.014;
   if(oldTrack&&Math.hypot(x-oldTrack[0],d-oldTrack[1])<2.5){
    const [xx,dd,wx,wz,yl,yr]=oldTrack;
    if(alpineMode){
     const spacing=.16+.038*abs(s.edge)+.103*clamp(s.old?.y||0)*(1-smooth(4,10,s.speed));
     for(const side of [-1,1]){
      const dx=side*spacing*cosDir,dz=side*spacing*sinDir,dy=-dz*slopeAt(d);
      deposit([xx-wx+dx,yl+dy,-dd-wz+dz,xx+wx+dx,yr+dy,-dd+wz+dz,x-ex+dx,left+dy,-d-ez+dz,x+ex+dx,right+dy,-d+ez+dz],(trackN++%ns)*12)
     }
    }else{
     const i=trackN++%ns,j=i*8;
     deposit([xx-wx,yl,-dd-wz,xx+wx,yr,-dd+wz,x-ex,left,-d-ez,x+ex,right,-d+ez],i*12);
     trackProfile[j]=trackProfile[j+2]=oldTrack[6];
     trackProfile[j+1]=trackProfile[j+3]=oldTrack[7];
     trackProfile[j+4]=trackProfile[j+6]=rub;
     trackProfile[j+5]=trackProfile[j+7]=pressure;
     streakGeom.attributes.imprint.needsUpdate=true
    }
    streakGeom.attributes.position.needsUpdate=true;
   }
   oldTrack=[x,d,ex,ez,left,right,rub,pressure]
  }
  const plume=clamp(factor*(s.powder?1.19:s.ice?.59:1)+.32*s.landing);
  emitAcc+=dt*(lowQuality?.64:1)*(27+1220*plume+410*s.boostFX)*clamp(s.speed/8);
  while(emitAcc>=1){
   emitAcc--;let i=(pIndex++%snowN),j=i*3;
   snowPts[j]=x-sprayBase.x+(rand()-.5)*.16;snowPts[j+1]=-sprayBase.y+heightAt(d)+.025;snowPts[j+2]=-sprayBase.z-d+rand()*.18;
   if(alpineMode){
    const track=(i%2?1:-1)*(.16+.038*bite);
    snowPts[j]+=track*cosDir;snowPts[j+2]+=track*sinDir
   }
   const mist=rand()<(s.powder?.34:s.ice?.044:.17+.093*bite);
   const bank=s.landing>.16&&i%2?-side:side;
   const kick=bank*(.23+plume*(rand()*4.5+.63)+load*.88)+(rand()-.5)*1.22;
   snowVers[j]=kick*cosDir;
   snowVers[j+1]=rand()*(.86+3.34*plume+load*1.29)*(mist?.76:1);
   snowVers[j+2]=kick*sinDir+rand()*1.27-.76;
   life[i]=.26+rand()*.41;sSize[i]=mist?.056+rand()*(.091+.104*plume):.003+rand()*.019
  }
 }else oldTrack=null;
 if(!ready&&dt>0&&(matchType==='adventure'||mountainAir[2]>.24)){
  const {flakes,wind}=matchType==='adventure'?skyWeather(s.d):{flakes:mountainAir[2]*.68,wind:.22*Math.sin(s.d/58)};
  const n=flakes*dt*(lowQuality?82:174);
  for(let k=0;k<n&&k+rand()<n;k++){
   const i=pIndex++%snowN,j=i*3,p=s.d+rand()*23;
   snowPts[j]=s.x+origin-sprayBase.x+(rand()-.5)*19;snowPts[j+1]=-sprayBase.y+heightAt(p)+2.4+rand()*7;snowPts[j+2]=-sprayBase.z-p;
   snowVers[j]=wind*7+rand()-.5;snowVers[j+1]=-rand()*.9;snowVers[j+2]=rand();
   sSize[i]=.012+rand()*.035;life[i]=.55+rand()*.43
  }
 }
 if(s.hunt==='slide'&&!ready&&dt>0){
  for(let k=0;k<dt*(lowQuality?380:710);k++){
   const i=pIndex++%snowN,j=i*3,sign=rand()<.5?-1:1;
   snowPts[j]=s.x+origin-sprayBase.x+sign*(.88+rand()*3);snowPts[j+1]=-sprayBase.y+heightAt(s.d)+rand()*2.7;snowPts[j+2]=-sprayBase.z-s.d+rand()*3;
   snowVers[j]=sign*rand()*3;snowVers[j+1]=rand()*5;snowVers[j+2]=-s.speed;
   life[i]=.18+rand()*.31;sSize[i]=.03+rand()*.13
  }
 }
 for(let i=0;i<snowN;i++)if(life[i]>0){
  let j=i*3;life[i]-=dt;snowPts[j]+=snowVers[j]*dt;snowPts[j+1]+=snowVers[j+1]*dt;snowPts[j+2]+=snowVers[j+2]*dt;snowVers[j+1]-=dt*8.9;
 }
 for(let a of Object.values(particleGeo.attributes))a.needsUpdate=true;
 snowSh.uniforms.pixel.value=glowMat.uniforms.pixel.value=pxh;
}
const aim=new V(),eye=new V(),spot=new V();let followHeading=0,viewRoll=0,lens=0;
function adventureVista(d){
 const ahead=d+54,e=expedition(ahead);
 return e?[1,5,10][e.type]:[11,8,2,7,5,10,0,9,12,4,13,14][trailLand(ahead)]
}
function cameraFollow(s,dt,mode,instant){
 let ready=mode==='ready',end=mode==='finish',y=heightAt(s.d),p=slopeAt(s.d),air=s.loft+s.lipLift,far=lens===1,low=lens===2;
 let f=instant?1:1-Math.exp(-dt*5.4);
 const upper=ready&&screenMode==='fit'&&kitTab&&rack?.zoom;
 let heading=ready&&screenMode==='home'?(portrait?.114:0)+.021*Math.sin(clockT*.29):ready?.008+.055*Math.sin(clockT*.29):end&&canRescue(s)?.39:end?.83+clockT*.085:clamp(s.yaw*.48+s.edge*.085,-.67,.67);
 if(!ready&&!end&&course.ridge)heading+=.37*Math.atan((centerAt(s.d+21)-s.x)/21);
 // A gentle continuous tracking shot, deterministic on seek and export.
 const review=mode==='review',arc=review?Math.sin(PI*cursor/Math.max(1,clip.length-1)):0;
 const shot=review&&tailReel?focusReel:null;
 const panorama=shot?.shot==='vista'?.55+.45*arc:0;
 const kicker=shot?.shot==='jump'?smooth(4,.85,abs(s.t-shot.at+.72)):0;
 if(review){
  // Follow the fall line for scenic shots. On a kicker move towards a
  // three-quarter side view before take-off, then ease behind the landing.
  heading=heading*(1-.5*panorama)+(course.ridge?(.16+.17*arc)*course.ridge.side:.2+.51*arc+.38*kicker)*(1-.92*panorama);
  low=true;far=false
 }
 const flow=!ready&&!end&&!low&&!far?smooth(10,25,s.speed):0;
 // Track the sling and the landing target together at full extension.
 const liftView=s.rideLift&&!ready&&!end?clamp(s.loft/8.2):0;
 heading+=.73*liftView;
 const tracking=!ready&&!end&&!review&&mode!=='help';
 // The following lens can skim a clear run. Ease back to the wide,
 // steady framing for traffic, guides and a forced stop. A roll-over uses
 // the real grade under the camera and the grade downhill of the board.
 const follow=tracking&&!low&&!far&&matchType!=='school'&&matchType!=='clinic';
 const runIn=follow?smooth(5,18,s.speed)*(portrait?.57:1):0;
 const descent=runIn*(matchType==='adventure'?1:.73);
 const flight=s.air&&!s.glide&&!s.thermal&&!s.rideLift&&s.airtime?
  smooth(0,.26,1-s.air/s.airtime)*smooth(0,.30,s.air/s.airtime)*smooth(.35,2.8,s.loft):0;
 const compress=s.landing?smooth(.12,.81,s.landing)*smooth(1,.8,s.landing):0;
 // Look into the selected valley rather than back at the dividing ridge.
 if(matchType==='adventure'&&!ready&&!end){
  const yaw=Math.atan((mountainX(s.d+7)-mountainX(s.d-6))/13);
  heading+=yaw*.85
 }
 const catchUp=tracking?5.25+1.9*smooth(.08,.46,abs(heading-followHeading)):4.4;
 followHeading=mix(followHeading,heading,instant?1:1-Math.exp(-dt*catchUp));
 let l=(ready?(screenMode==='fit'?(portrait?(kitTab?5.05:3.9):4.08):3.64):far?6.5:low?3.91:4.55)+s.speed*.026+.41*air+(portrait?1.1:0);
 // Pull back just enough to keep both the board and the rescue aircraft in shot.
 const flyby=s.rescueAge<3?smooth(0,.55,s.rescueAge)*smooth(2.8,1.65,s.rescueAge):0;
 l+=flyby*2.45+.17*flow+(review?.47*(1.-arc):0);
 let height=ready?1.19:low?.98:far?2.68:course.ridge?2.04:1.61;
 // Let the rider sit lower in the frame when the valley opens. Leave
 // first-person, trick, race and dressing-room cameras alone.
 const vistaView=panorama||(!ready&&!end&&!low&&!far&&matchType==='adventure'?eveningLight(s.d):0);
 // See over the helmet on the approach to other skiers. Blend neighboring
 // encounters into a single camera move and keep the manual lenses untouched.
 let lookout=0;
 if(matchType==='adventure'&&!ready&&!end&&!low&&!far){
  for(const f of features){
   if(f.d>s.d+60)break;
   if(f.kind!=='guest'||f.d<s.d-31)continue;
   lookout+=smooth(60,29,f.d-s.d)*smooth(-31,0,f.d-s.d)
  }
  lookout=clamp(lookout)
 }
 l+=.94*vistaView+10.7*liftView+.52*lookout;
 height+=.29*vistaView+5.7*liftView+1.16*lookout;
 height+=(review?.29*(1-arc):.115*flow)+.64*panorama+.26*kicker;
 l+=.84*panorama+.41*kicker;
 const freeView=descent*(1-lookout)*(1-vistaView)*(1-liftView)*(1-flyby);
 const bank=freeView*smooth(.12,.93,abs(s.edge))*(.45+.55*(s.turnLoad||0));
 const skim=freeView*(1-smooth(0,1.55,air));
 const reveal=freeView?freeView*smooth(.035,.19,p-(heightAt(s.d+24)-y)/24):0;
 l-=.82*skim+.19*bank+.77*flight*descent;
 height-=skim*(.32+.08*abs(s.edge))+.12*reveal;
 // Float above the landing zone, then absorb the touchdown. Never use a
 // shake timer: the recorded knee compression drives the same camera on seek.
 height+=flight*((1.09+.37*Math.min(6,s.loft))*descent+(review?.74:0))
  -.18*compress*(descent+(review?.66:0));
 const lean=tracking?s.edge*(.42+.58*abs(s.edge)):s.edge;
 let targetX=s.x+.41*lean+(upper?-.07:.13*Math.sin(clockT*.39)*(ready?1:0));
 targetX+=.24*bank*lean;
 // A wider shot shows both valley mouths before the rider commits.
 const junction=tracking&&matchType==='adventure'&&!low?features.find(q=>q.kind==='fork'&&q.d-s.d<99&&q.d-s.d> -62):null;
 const forkView=junction?smooth(99,50,junction.d-s.d)*smooth(-62,-25,junction.d-s.d):0;
 l+=3.15*forkView;height+=1.46*forkView;
 let cx=s.x-Math.sin(followHeading)*l,cz=-s.d+Math.cos(followHeading)*l;
 // Sample the actual grade under the trailing camera on convex lips. Keep
 // a steady horizon during quick linked turns instead of bobbing at neutral.
 const ground=tracking?mix(y-p*l*.94,heightAt(Math.max(0,-cz)),.7):y-p*l*.94;
 let cy=ground+height-(tracking?.16:.25)*abs(lean)+(s.glide?1.02:.54)*air;
 if(course.ridge&&!ready){
  const gap=halfAt(-cz)-.6;
  cx=centerAt(-cz)+clamp(cx-centerAt(-cz),-gap,gap);
  cy=Math.max(cy,heightAt(-cz)+.78)
 }
 if(matchType==='adventure'){
  const e=expedition(s.d);
  if(e?.type===0&&e.p>=6&&e.p<165){
   const lift=smooth(6,28,e.p)*smooth(165,144,e.p);
   cy+=lift*(s.onTrain||s.lipLift>1?2.05:1.45);
   if(!s.onTrain&&s.lipLift<1)cx=Math.min(.7,cx)
  }
  if(e?.type===1)cy+=1.25*smooth(-10,30,e.p)*smooth(160,135,e.p)
 }
 if(s.rockD&&s.stop){cy+=1.07;cx+=s.x<0?-1.28:1.28;targetX*=.82}
 let d=clamp(s.jolt)*.058;
 spot.set(cx,cy,cz);
 eye.lerp(spot,instant?1:1-Math.exp(-dt*13));cam.position.copy(eye);
 cam.position.y+=d*Math.sin(clockT*46);cam.position.x+=d*Math.sin(clockT*32);
 let aimY=y+(upper?1.30:ready?.92:far?.95:low?.835:.90)+(s.glide?.94:.74)*air-(tracking?.11:.17)*abs(lean)-.11*(s.fall?1:0);
 if(!ready&&!end&&!low&&matchType!=='adventure')aimY+=.83*smooth(.12,.47,course.drop/course.len);
 aimY+=1.11*forkView;
 aimY+=.49*vistaView+5.21*liftView+.76*lookout;
 aimY+=.16*flow-.09*skim+.097*reveal-.082*compress*(descent+(review?.66:0));
 aimY+=.33*flight*(descent+(review?.47:0));
 aimY+=flyby*(far?1.52:low?.86:1.08);
 if(s.rockD&&s.stop)aimY+=.86;
 aim.lerp(spot.set(targetX,aimY,-s.d-.31),instant?1:1-Math.exp(-dt*16));
 const fitFov=kitTab?(preview?.cover?43:40):35;
 cam.fov=mix(cam.fov,(upper?(portrait?32:24):portrait?58:ready&&screenMode==='fit'?fitFov:ready||low?43:46)+clamp(s.speed/17)*3.8+flow*2.48+s.boostFX*5.8+descent*(2.1+2.45*flight)-.97*compress*descent,f);cam.updateProjectionMatrix();
 if(ready&&screenMode==='fit'){
  if(innerWidth<=840&&innerHeight>=innerWidth){cam.projectionMatrix.elements[9]=kitTab?-.61:-.473}
  else cam.projectionMatrix.elements[8]=upper&&innerHeight>600?.49:kitTab?.54:.39;
 }
 cam.lookAt(aim);
 if(end&&canRescue(s)){
  cam.projectionMatrix.elements[8]=portrait?-.32:.34;
  cam.projectionMatrix.elements[9]=portrait?-.62:-.4
 }
 if(ready&&screenMode==='home'){
  // Frame the board on the actual piste. The reserved stage stays clear
  // of the gear rail and of the bottom controls on upright screens.
  const box=$('plazaStage').getBoundingClientRect();
  const scale=Math.min(box.width/1.73,box.height/(save.cover?2.14:1.98));
  cam.fov=2*Math.atan(innerHeight/(2*l*scale))/rad;
  cam.updateProjectionMatrix();cam.updateMatrixWorld();
  const contact=spot.set(s.x,y,-s.d).project(cam);
  cam.projectionMatrix.elements[8]=contact.x+1-(box.left+box.right)/innerWidth;
  cam.projectionMatrix.elements[9]=contact.y-1+2*box.bottom/innerHeight
 }
 viewRoll=mix(viewRoll,-(.046+.027*bank)*s.edge,instant?1:f);cam.rotateZ(viewRoll);sky.position.copy(cam.position);
 mountainFlow[0]=(s.t||0)%10000;
 mountainFlow[1]=1.18*mountainFlow[0]+1.6*Math.sin(mountainFlow[0]*.28);
 if(matchType==='adventure')changeHorizon(adventureVista(s.d),true);
 showTerrain(s.d);
}
