// The chase mesh carries inexpensive landmarks for poses and distant racers.
// Build the player's head once in goggle space so face detail does not depend
// on the resolution of the downloaded motion data. Dimensions below are mm.
const riderHeads=[],headInstances=new WeakMap();
function sculptHead(female,guest=null){
 const raised=!!guest?.raised;
 const pos=[],index=[],zone=[],f=Number(female);
 function patch(part,m,n,point,reverse=false){
  const start=pos.length/3;
  for(let j=0;j<=n;j++)for(let i=0;i<=m;i++){
   const u=i/m,v=j/n,[x,y,z,s=u,t=v]=point(u,v);
   pos.push(-z*.001,y*.001,x*.001);zone.push(s,t,part);
   if(!i||!j)continue;
   const a=start+(j-1)*(m+1)+i-1,b=a+m+1;
   if(reverse)index.push(a,b,a+1,a+1,b,b+1);
   else index.push(a,a+1,b,b,a+1,b+1)
  }
 }
 const bell=x=>Math.exp(-x*x);
 // Cross-sections from temple to chin. Keep individual cheek and jaw widths,
 // the angle of the mandible and the forward projection of the chin separate.
 const cuts=female?[
  ...(raised?[[-69,84,109],[-40,84,122]]:[]),
  [-18,82,122],[27,82,124],[48,82,125],[64,79,124],[80,74,126],
  [94,68,125],[105,62,121],[116,53,121],[126,42,119],[132,33,115],
  [136,24,107],[138,16,95],[139,4,69]
 ]:[
  [-18,90,128],[27,90,128],[48,89,129],[64,88,129],[79,85,131],
  [95,82,131],[106,79,127],[116,73,127],[125,64,127],[133,52,124],
  [138,39,119],[141,27,108],[143,17,91],[144,5,59]
 ];
 function profile(y,k){
  const i=Math.max(1,cuts.findIndex(c=>c[0]>=y)),a=cuts[i-1],b=cuts[i],l=cuts[i-2]||a,r=cuts[i+1]||b;
  const h=b[0]-a[0],t=clamp((y-a[0])/h),p=(b[k]-l[k])/(b[0]-l[0]),q=(r[k]-a[k])/(r[0]-a[0]);
  return mix(a[k],b[k],t*t*(3-2*t))+h*t*(1-t)*((1-t)*p-t*q)
 }
 // Concentrate samples around the nose and lips. A recessed philtrum,
 // nostril wings and two separate lip volumes are visible in profile.
 patch(52,50,raised?60:48,(u,v)=>{
  const t=u*2-1,a=t*(.89+1.12*t*t),y=mix(female?139:144,raised?-64:-13,.42*v+.58*v*v);
  const x=profile(y,1)*Math.sin(a),w=Math.abs(x),ca=Math.cos(a),fore=smooth(.01,.86,ca);
  const surface=profile(y,2);
  const nose=(26-5*f)*bell(x/(13-2*f))*bell((y-31)/26)+(20-3*f)*bell(x/(13-f))*bell((y-54+2*f)/10)
   +(11-2*f)*bell((w-15+2*f)/7)*bell((y-60+f)/7)-3.8*bell((w-10+f)/4.4)*bell((y-63+f)/3.8);
  const cheek=(6.6+2.6*f)*bell((w-46)/22)*bell((y-55-4*f)/(21+5*f))-(5-3*f)*bell((w-56)/18)*bell((y-85)/19);
  const mouth=87-2*f-(1.96+1.84*f)*(x/(30-4*f))**2-.68*x/30+(.8+.65*f)*bell(x/5);
  const ridge=(3.7+1.4*f)*bell((y-mouth+3.1)/3.8)+(4.9+1.1*f)*bell((y-mouth-4.3)/4.4);
  const lip=ridge*bell((w/(26-3*f))**2)-2.6*bell((y-102+2*f)/5.7)*bell(x/20)
    +1.5*bell((w-4)/2.6)*bell((y-73)/7)-1.8*bell(x/3.1)*bell((y-72)/7);
  const chin=(6-1.7*f)*bell(x/(30-8*f))*bell((y-121+3*f)/12);
  // The broader jaw turns into two planes, with a softer arc for the second profile.
  const jaw=(1-f)*(9*bell((w-59)/20)*bell((y-108)/21)-1.5*bell(x/4.5)*bell((y-122)/6));
  // A lifted visor reveals the brow and lid planes, ordinarily hidden
  // inside the lens. Preserve the player's original facial profile.
  const orbit=raised?bell((w-34)/21)*(-5*bell((y-10)/14)+4.6*bell((y-11)/7)+3*bell((y+6)/8)):0;
  const z=20+(surface-20)*ca+fore*((guest ? .79 : 1)*nose+cheek+lip+chin+jaw+orbit);
  return [guest?x*(1-.072*smooth(63,123,y)):x,-y*(1-.031*f)+(1-ca)*smooth(88,138,y)*(6+4*f),z,x,y]
 });
 // A thin, rolled gasket behind the panoramic lens. Curve the lower edge
 // over the cheekbones and raise it over the bridge of the nose.
 function visor(u,v,frame){
  const q=2*u-1,b=2*v-1;
  const a=q*(1.248+.035*frame-.089*Math.pow(Math.abs(b),6));
  const lower=-43+24*bell(q/.202)+15*q*q-4*frame;
  const upper=68-14*q*q+5*frame;
  const arc=frame?-.8:4.2*(1-b*b);
  const y=mix(lower,upper,v);
  if(raised)return [(144+frame*3)*Math.sin(a),81+.81*y,(148+arc-.17*y)*Math.cos(a)+10-6*frame,u,v];
  return [(145+frame*3)*Math.sin(a),y,(153+arc)*Math.cos(a)+10-6*frame,u,v]
 }
 patch(54,34,8,(u,v)=>visor(u,v,1));
 patch(55,40,12,(u,v)=>visor(u,v,0));
 for(const s of [0,1])patch(54,8,2,(u,v)=>{
  const [x,y,z]=visor(s,u,1);return [x*(1-.19*v),y,z-47*v]
 },!!s);
 // Shell, edge bead, retention strap and soft ear inserts.
 function helmet(u,v,bead){
  const a=(2*u-1)*Math.PI,c=Math.cos(a);
  const rim=-53+(114-11*Math.sin(a)**2)*smooth(-.48,.27,c);
  const angle=(1-v)*Math.acos((rim-32)/143);
  const r=Math.sin(angle)*(1+bead);
  return [r*135*Math.sin(a),32+143*Math.cos(angle),r*157*c-8,a,v]
 }
 patch(53,52,18,(u,v)=>helmet(u,v,0));
 patch(54,52,2,(u,v)=>helmet(u,v*.027,.012));
 patch(56,42,3,(u,v)=>{
  const a=1.155+u*(2*Math.PI-2.31);
  if(raised)return [(134-8*v)*Math.sin(a),53+40*v,(156-9*v)*Math.cos(a)-8,u,v];
  return [139*Math.sin(a),6+44*v,161*Math.cos(a)-8,u,v]
 });
 for(const s of [-1,1]){
  patch(57,18,11,(u,v)=>{
   const a=u*2*Math.PI,t=Math.PI*(v-.5),r=Math.cos(t);
   return [s*(108+26*r*Math.sin(a)),-42+81*Math.sin(t),-10+66*r*Math.cos(a)]
  },s<0);
  patch(58,22,7,(u,v)=>{
   const a=u*2*Math.PI,r=.001+v;
   return [s*(136.5-6*r*r),-48+34*r*Math.sin(a),-15+36*r*Math.cos(a),v,u]
  },s>0);
  patch(54,2,8,(u,v)=>{
   const k=1-v;
   return [s*(104-46*k*k),-50-81*k,27+4*k+(u-.5)*17]
  },s>0)
 }
 if(guest)guest.trim(patch);
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.BufferAttribute(new Float32Array(pos),3));
 geo.setAttribute('zone',new T.BufferAttribute(new Float32Array(zone),3));
 geo.setIndex(index);geo.computeVertexNormals();
 const mat=shader(`
  attribute vec3 zone;
  varying vec3 feature;varying vec3 eyeN;varying vec3 sight;varying vec3 local;
  uniform float effort;
  ${guest?'uniform vec3 expression;':''}
  void main(){
   feature=zone;local=position;
   vec3 p=position;
   if(zone.z<52.5){
    float chin=smoothstep(86.,96.,zone.y)*(1.-smoothstep(105.,138.,zone.y));
    p.y-=.003*effort*chin;
    ${guest?`
    float corner=abs(zone.x);
    float grin=smoothstep(1.,32.,corner)*(1.-smoothstep(32.,58.,corner));
    p.y+=grin*(.00084+.0031*expression.x)*exp(-pow(abs((zone.y-79.)/19.),2.));
    p.y+=.0015*expression.x*exp(-pow(abs((zone.y-54.)/19.),2.))*grin;
    `:''}
   }
   vec4 h=modelViewMatrix*vec4(p,1.);
   sight=-h.xyz;eyeN=normalMatrix*normal;
   gl_Position=projectionMatrix*h;
  }`,`
  varying vec3 feature;varying vec3 eyeN;varying vec3 sight;varying vec3 local;
  uniform float effort,fit,shellOn,visorOn;
  uniform vec3 helmetTone,visorTone;uniform vec4 arcAir;
  `+portraitGlass+`
  float bell(float d){return exp(-d*d);}
  float spot(vec2 d){return exp(-dot(d,d));}
  float grain(vec2 st){vec3 t=fract(st.xyx*vec3(.1031,.103,.0973));t+=dot(t,t.yzx+33.33);return fract((t.x+t.y)*t.z);}
  ${guest?.surface||''}
  vec3 skin(vec2 uv,vec3 n,vec3 e){
   float x=uv.x,y=uv.y,w=abs(x);
   float aa=clamp(.46*fwidth(x),.45,4.);
   float cheek=spot(vec2((w-46.)/22.,(y-59.)/18.));
   float bridge=spot(vec2(x/16.,(y-51.)/13.));
   float flush=clamp((.31+.15*fit)*cheek+.22*bridge+.15*effort,0.,1.);
   vec3 tone=mix(vec3(.874,.625,.505),vec3(.969,.718,.608),fit);
   tone=mix(tone,vec3(.987,.449,.384),flush);
   // Warm indirect light and cooler bounce, with contact shadows at the mask and jaw.
   vec3 l=normalize(vec3(-.52,.63,.57));
   float wrap=clamp((dot(l,n)+.39)/1.39,0.,1.);
   float mask=${raised? '1.-smoothstep(-56.,-12.,y)' : '1.-smoothstep(39.,67.,y+22.*bell(x/19.))'};
   vec3 c=tone*(vec3(.592,.576,.611)+vec3(.504,.478,.441)*wrap);
   c+=vec3(.036,.064,.086)*max(0.,-n.y);
   c*=1.-.51*mask-.24*smoothstep(54.,86.,w)-.26*smoothstep(117.,140.,y);
   ${guest?`
   c*=1.-.14*spot(vec2(x/17.,(y-65.)/5.))-.095*spot(vec2((w-17.)/4.,(y-58.)/5.5));
   c*=1.-.53*spot(vec2((w-9.)/3.72,(y-62.+.17*(w-9.))/1.54));
   c+=vec3(.037,.019,.008)*spot(vec2(x/21.,(y-54.)/13.));
   `:`
   c*=1.-.29*spot(vec2(x/18.,(y-65.+fit)/4.))-.14*spot(vec2((w-20.)/3.6,(y-59.)/5.5));
   c*=1.-.68*spot(vec2((w-10.+fit)/4.1,(y-62.6+fit+.18*(w-10.))/2.1));
   `}
   c+=.062*spot(vec2(x/8.,(y-50.)/4.));
   c*=1.-.13*spot(vec2(x/2.9,(y-71.)/6.))-.14*spot(vec2(x/14.,(y-100.)/4.7));
   float span=30.-${guest?"1.":"4."}*fit-2.*effort,t=min(1.,w/span),k=1.-t*t;
   float seam=87.-2.*fit+.9*effort-(1.96+1.84*fit-2.*effort)*t*t-.68*x/30.+(.8+.65*fit)*bell(x/5.);
   ${guest?'seam=85.55-3.3*t*t-.26*x/30.+.64*bell(x/6.);':''}
   float d=y-seam,part=(.73+1.85*effort)*k;
   float upper=(4.3+1.6*fit+1.6*bell((w-6.)/4.))*k;
   float lower=(6.1+1.75*fit)*k;
   ${guest?'upper+=.44*k;lower+=1.12*k;part*=.75;':''}
   float coverage=(1.-smoothstep(span-aa,span+aa,w))*(1.-smoothstep(-aa-1.1,aa+1.1,max(d-lower,-d-upper)));
   vec3 lip=mix(vec3(.49,.235,.215),vec3(.806,.429,.397),smoothstep(-2.,3.,d));
   lip+=vec3(.059,-.073,-.016)*fit;
   lip*=.91+.19*wrap;
   c=mix(c,lip,.875*coverage);
   c=mix(c,vec3(.18,.061,.061),k*(1.-smoothstep(max(0.,part-aa),part+aa,abs(d))));
   c+=vec3(.124,.103,.089)*(.71+.49*fit)*spot(vec2(x/13.,(d-3.7)/1.65));
   c*=1.-.26*spot(vec2((w-span)/2.8,d/2.6));
   ${guest?`
   c+=vec3(.076,.039,.037)*spot(vec2((x+5.)/12.,(d-4.)/2.2));
   c*=1.-.082*expression.x*spot(vec2((w-33.)/4.,(d-1.)/4.));
   `:''}
   float detail=1.-smoothstep(1.,3.8,fwidth(y));
   float pore=grain(floor(uv*1.83));
   float jaw=smoothstep(91.,111.,y+.27*w+9.*smoothstep(36.,65.,w));
   float shadow=spot(vec2((w-13.)/14.,(y-76.+.055*w)/4.7));
   float beard=(1.-fit)*max(jaw,.46*shadow)*(1.-coverage);
   c*=1.-beard*vec3(.158,.116,.081)+detail*(.037*(pore-.5)-.137*beard*step(.826,pore));
   c*=1.-.087*(1.-fit)*spot(vec2((w-54.)/15.,(y-84.)/16.));
   float gloss=pow(max(0.,dot(n,normalize(l+e))),23.);
   c+=vec3(.083,.069,.061)*gloss*(1.-mask);
   return c+vec3(.082,.029,.019)*arcAir.x*wrap;
  }
  void main(){
   vec3 e=normalize(sight),n=normalize(eyeN);
   if(dot(n,e)<0.)n=-n;
   vec2 uv=feature.xy;
   float part=floor(feature.z+.5);
   float edge=1.-max(0.,dot(n,e)),rim=edge*edge;
   vec3 light=normalize(vec3(-.48,.79,.45));
   float diffuse=clamp(dot(n,light),0.,1.);
   vec3 tint=mix(vec3(.32,.52,.69),vec3(.85,.48,.24),arcAir.x);
   float spec=pow(max(0.,dot(n,normalize(light+e))),26.);
   vec3 c=vec3(.048,.069,.096);
   if(part==52.){
    c=skin(uv,n,e);
    ${raised?'c=eyes(c,uv);':''}
   }${guest?'else if(part>=59.){c=trimColour(part,uv,n,e,diffuse,rim,spec);}':''}
   else if(part==53.){
    vec3 shell=shellOn>.5?helmetTone:vec3(.086,.123,.178);
    float a=abs(uv.x),v=uv.y;
    float vent=abs(a-.46-.2*v);
    float slots=min(vent,abs(vent-.256));
    float opening=(1.-smoothstep(.032,.068,slots))*smoothstep(.26,.30,v)*(1.-smoothstep(.455,.50,v));
    float seam=abs(v-.217-.033*cos(3.*a));
    float join=1.-smoothstep(.003,.013,seam);
    c=shell*(.60+.31*diffuse+.12*n.y);
    c+=tint*(.22*rim+.26*spec);
    c*=1.-.35*join-.74*opening;
    if(a>2.99&&v>.41&&v<.47)c=mix(c,vec3(.75,.89,.96),.7);
   }else if(part==55.){
    c=snowGlass(uv,e,arcAir.x);
    c+=tint*(.23*rim+.38*pow(spec,3.));
    c+=.18*bell((uv.y-.87+.09*cos(4.*uv.x))/.016);
   }else if(part==56.){
    c=vec3(.084,.123,.164)*(.55+.63*diffuse);
    c+=vec3(.18,.25,.30)*smoothstep(.364,.412,abs(uv.y-.5));
    if(abs(uv.x-.5)<.039&&abs(uv.y-.5)<.47)c*=.31;
    if(abs(uv.x-.5)<.021&&abs(uv.y-.47)<.18)c=vec3(.43,.86,.86);
    if(abs(uv.x-.5)>.415&&fract(uv.x*44.-uv.y*.55)<.38)c+=vec3(.42,.56,.63);
   }else{
    c*=.72+.55*diffuse;
    c+=tint*(.089*rim+.084*spec);
    if(part==58.){
     c*=1.62;
     c+=vec3(.18,.25,.29)*bell((uv.x-.87)/.052);
     if(uv.x<.15)c=vec3(.5,.83,.83);
    }
   }
   ${guest?'c=mix(c,vec3(.47,.62,.79),.56*smoothstep(12.,113.,length(sight)));':''}
   gl_FragColor=vec4(c*(1.-arcAir.y*.073),1.);
  }`,{fit:f,effort:0,helmetTone:new V(),visorTone:new V(),shellOn:0,visorOn:0});
 return new T.Mesh(geo,mat)
}
// Track the goggle pivot while the rider turns. This is a camera change
// in the equipment room only and never modifies the chase pose or lens.
function framePortrait(offset){
 const face=headInstances.get(actor);
 if(!face)return;
 spot.setFromMatrixPosition(face.matrixWorld);
 spot.y-=preview.cover?.026:.074;
 cam.position.copy(spot);cam.position.z+=2.1;cam.position.y+=.036;cam.lookAt(spot);
 const span=(preview.cover?1.02:.82)*(offset?Math.max(1,1.52/cam.aspect):2.36);
 cam.fov=2*Math.atan(span/4.2)/rad;cam.updateProjectionMatrix();
 cam.projectionMatrix.elements[8]=offset;
 cam.projectionMatrix.elements[9]=offset?0:-.605;
 sky.position.copy(cam.position)
}
function fitPortrait(body,look,speed){
 const shape=Number(look.avatar==='woman');
 let face=headInstances.get(body);
 if(!face||face.userData.shape!==shape){
  if(face)body.remove(face);
  const source=riderHeads[shape]??=sculptHead(!!shape);
  face=source.clone();face.userData.shape=shape;face.matrixAutoUpdate=false;
  headInstances.set(body,face);body.add(face)
 }
 const u=face.material.uniforms,m=body.material.uniforms;
 u.helmetTone.value.copy(m.helmetTone.value);u.visorTone.value.copy(m.visorTone.value);
 u.shellOn.value=m.shellOn.value;u.visorOn.value=m.visorOn.value;
 const shade=body.geometry.attributes.shade.array;
 u.effort.value=Math.max(shade[bodyPins().cheek]/255,smooth(10,27,speed||0)*.58);
 face.matrix.copy(pinBasis);face.matrixWorldNeedsUpdate=true
}
