const smallDevice=matchMedia('(pointer: coarse)').matches||navigator.maxTouchPoints>0||Math.min(innerWidth,innerHeight)<560;
let resolution=smallDevice?.88:1,lowQuality=smallDevice;
const T=THREE,V=T.Vector3;
const host=document.querySelector('#viewport'),scene=new T.Scene(),cam=new T.PerspectiveCamera(49,innerWidth/innerHeight,.07,620);
const renderer=new T.WebGLRenderer({canvas:host,antialias:!smallDevice,alpha:false,powerPreference:'high-performance',preserveDrawingBuffer:false});
renderer.setClearColor(0x2d5688);renderer.autoClear=true;
let ratio=1,portrait=false,pxh=0;
const resize=()=>{
 let w=innerWidth,h=innerHeight;portrait=w/h<.94;
 ratio=Math.min(window.devicePixelRatio||1,1.8,Math.sqrt((smallDevice?1150000:2450000)/(w*h)));
 ratio*=resolution;renderer.setPixelRatio(ratio);renderer.setSize(w,h,false);pxh=h*ratio;cam.aspect=w/h;cam.updateProjectionMatrix();
};
resize();window.addEventListener('resize',resize);
const loader=new T.TextureLoader();
const badTexture=()=>bootFailure('雪场贴图未能解码，请重试');
const skyImg=loader.load('data:image/@@SKYTYPE@@;base64,@@SKY@@',undefined,undefined,badTexture);
const pineImg=loader.load('data:image/webp;base64,@@TREE@@',undefined,undefined,badTexture);
skyImg.wrapS=T.RepeatWrapping;skyImg.anisotropy=2;pineImg.anisotropy=4;
let seed=1141;function rand(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
const col=c=>[(c>>16&255)/255,(c>>8&255)/255,(c&255)/255],dim=(a,v)=>a.map(f=>f*v);
function attr(geo,key,a,n){geo.setAttribute(key,new T.Float32BufferAttribute(a,n))}
const uniforms=values=>Object.fromEntries(Object.entries(values).map(([k,v])=>[k,{value:v}]));
// Shared by the sky, trees, distant rock, snow, equipment and the rider.
const mountainAir=new Float32Array(4);
// Alpenglow, aurora, ground fog and clear sky. The cable grid shares
// these values between the eight pistes in each district.
const districtAir=[
 [0,.12,0,0],[0,0,.34,.47],[.94,0,.07,0],[0,.32,0,0],
 [0,0,.49,.82],[0,0,.45,.75],[.78,0,.03,0],[.23,0,.28,0],
 [0,0,.08,1],[0,0,.12,1],[0,.82,.19,0],[0,.56,.03,0],
 [.34,0,.11,0],[.67,0,.1,0],[1,0,.04,0],[0,.3,.02,0]
];
function shader(vertexShader,fragmentShader,vals={},options={}){return new T.ShaderMaterial({vertexShader,fragmentShader,uniforms:uniforms({arcAir:mountainAir,...vals}),side:T.DoubleSide,...options})}
const sky=new T.Mesh(new T.SphereGeometry(410,52,29),shader(`
 varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,`
 varying vec3 ray;uniform sampler2D pano;uniform sampler2D vista;uniform float horizon;uniform float resort;uniform float canyon;
 uniform vec4 arcAir;uniform sampler2D previousVista;uniform float vistaMix,dayMix,dayNext,sunYaw;
 vec3 skyLight(vec3 co,float resort,float low,float az,float alt){
 if(resort>.5&&resort<1.5){co=mix(co,co*vec3(2.1,1.14,.93)+vec3(.45,.134,.028)*low*low,.83);co+=vec3(.17,.075,.04)*exp(-abs(alt-.11)*5.);}
 if(resort>1.5&&resort<2.5){co=co*vec3(.9,.55,.52)+vec3(.41,.075,.01)*low*low;}
 if(resort>2.5&&resort<3.5)co=mix(co*vec3(.74,1.24,1.12),vec3(.63,.86,.89),.38*low+.06);
 if(resort>3.5&&resort<4.5)co=co*vec3(1.75,1.03,1.03)+vec3(.53,.16,.11)*low+vec3(.15,.05,.1);
 if(resort>4.5&&resort<5.5)co=mix(co*vec3(1.,1.24,1.16),vec3(.85,.91,1.),.46*low+.16);
 if(resort>5.5){
  float stars=fract(sin(dot(floor(vec2(az*181.,alt*190.)),vec2(54.19,19.28)))*19357.13);
  co=co*vec3(.68,.65,.89)+smoothstep(.996,1.,stars)*smoothstep(.12,.22,alt)*.74;
  if(resort<6.5){
   float a=alt-.23-.09*sin(az*6.)-.048*cos(az*13.);
   co+=vec3(.02,.62,.38)*exp(-abs(a)*14.)*(.74+.19*cos(az*83.)+.07*cos(az*151.));
   co+=vec3(.16,.02,.31)*exp(-abs(a-.102)*11.);
  }else{
   co+=vec3(.22,.02,.31)*exp(-abs(alt-.17-.18*sin(az*1.45))*5.);
   co+=vec3(.24,.12,.27)*exp(-abs(fract((alt-.35*az)*6.)-.4)*160.)*pow(.5+.5*sin(az*24.),12.)*smoothstep(.12,.21,alt);
  }
 }
 return co;
 }
 void main(){vec3 dir=normalize(ray);float az=atan(dir.x,-dir.z)-.48;float alt=asin(dir.y)+.116;
 vec3 co=texture2D(pano,vec2(.5+az/6.283185,.39+alt*.82905)).rgb;
 co=mix(co,vec3(.012,.033,.091),smoothstep(.64,1.20,alt));
 float low=1.-smoothstep(-.16,.38,alt);
 vec3 lit=skyLight(co,resort,low,az,alt);
 if(dayMix>0.)lit=mix(lit,skyLight(co,dayNext,low,az,alt),dayMix);
 co=lit;
 if(canyon>.5){
  float valley=alt+.126+.032*sin(az*9.)+.008*sin(az*62.);
  float bank=smoothstep(-.23,.01,valley);
  vec3 haze=mix(vec3(.074,.164,.302),vec3(.273,.46,.7),bank);
  co=mix(haze,co,smoothstep(-.02,.11,valley));
 }
 if(horizon>0.){
  float yaw=az+.48;
  vec2 uv=vec2(.50+yaw*.29,.816+alt*.63);
  float fade=(1.-smoothstep(1.28,1.72,abs(yaw)))*(1.-smoothstep(.832,.982,uv.y))*smoothstep(.43,.67,uv.y);
  vec3 vistaRGB=texture2D(vista,uv).rgb;
  if(vistaMix<1.)vistaRGB=mix(texture2D(previousVista,uv).rgb,vistaRGB,vistaMix);
  co=mix(co,vistaRGB*.84+vec3(.045,.088,.143),horizon*fade);
 }
 // Scattered light at the ridge line and a low sun behind the valley.
 float yaw=az+.48;
 float aureole=exp(-5.*abs(alt-.045));
 co+=vec3(.065,.049,.052)*aureole*(1.-smoothstep(.55,1.45,abs(yaw)));
 if(arcAir.x>.001){
  float h=alt-.167;
  vec2 delta=vec2(yaw-sunYaw,h);
  float r=length(delta);
  vec3 burn=mix(vec3(1.,.622,.368),vec3(.326,.37,.648),smoothstep(.0,.43,h+.13));
  burn=mix(burn,vec3(.076,.148,.367),smoothstep(.29,.82,alt));
  float wisp=sin(49.*alt+1.7*sin(yaw*7.))+sin(92.*alt+3.5*yaw);
  burn+=vec3(.14,.082,.06)*smoothstep(.26,1.66,wisp)*exp(-abs(h-.105)*9.);
  burn+=vec3(1.,.705,.302)*(.46*exp(-r*10.)+1.-smoothstep(.030,.033,r));
  // Preserve the painted peaks below the skyline, including their shadows.
  float ridge=.059+.051*sin(yaw*9.)+.022*sin(yaw*23.+1.)+.006*sin(yaw*89.);
  vec3 face=co*vec3(1.31,.89,.76)+vec3(.17,.063,.084);
  face=mix(face,burn,.17+.26*exp(-r*2.));
  co=mix(co,mix(face,burn,smoothstep(ridge-.04,ridge+.094,alt)),arcAir.x);
 }
 if(arcAir.y>.001){
  float bow=alt-.38-.055*sin(az*5.)-.044*sin(az*11.+.7);
  co*=mix(vec3(1.),vec3(.62,.73,.93),arcAir.y);
  co+=arcAir.y*vec3(.065,.42,.335)*exp(-abs(bow)*13.)*(.78+.12*sin(az*147.)+.10*sin(az*71.));
 }
 if(arcAir.w>.001){
  vec3 blue=mix(vec3(.902,.932,.976),vec3(.097,.42,.772),smoothstep(-.07,.59,alt));
  float sun=length(vec2(yaw+sunYaw,alt-.251));
  float cloud=sin(alt*38.+sin(yaw*6.))+sin(alt*83.+3.*cos(yaw*4.));
  blue+=vec3(.147,.125,.105)*smoothstep(.53,1.76,cloud);
  blue+=vec3(1.,.94,.83)*(.62*exp(-sun*8.)+1.-smoothstep(.022,.025,sun));
  co=mix(co,blue,arcAir.w*smoothstep(-.14,.09,alt));
 }
 co=mix(co,vec3(.651,.768,.871),arcAir.z*.75*low);
 gl_FragColor=vec4(co,1.);}`,{pano:skyImg,vista:skyImg,previousVista:skyImg,vistaMix:1,horizon:0,resort:0,dayMix:0,dayNext:0,sunYaw:.285,canyon:0},{depthWrite:false,side:T.BackSide}));
sky.renderOrder=-100;scene.add(sky);
let noiseBytes=new Uint8Array(1024*1024);for(let i=0;i<noiseBytes.length;i++)noiseBytes[i]=rand()*255;
const dust=new T.DataTexture(noiseBytes,1024,1024,T.RedFormat);dust.wrapS=dust.wrapT=T.RepeatWrapping;dust.magFilter=T.LinearFilter;dust.minFilter=T.LinearMipMapLinearFilter;dust.generateMipmaps=true;dust.needsUpdate=true;dust.anisotropy=4;
// Two deliberately offset ridges. The upper edge, snow gullies and rock
// faces are actual triangles. One indexed mesh, no extra image at startup.
function makeRange(){
 const grid=new T.BufferGeometry(),v=[],attrs=[],idx=[];
 const columns=smallDevice?270:440,rows=smallDevice?12:17;
 for(let layer=0;layer<2;layer++){
  const offset=v.length/3;
  for(let i=0;i<=columns;i++){
   const a=i*TWO/columns,ca=Math.cos(a),sa=Math.sin(a);
   const crag=(k,phase)=>1-abs(Math.sin(a*k+phase));
   const notch=Math.max(0,Math.cos(a-.25))**18;
   const ridge=.053+.102*crag(4,layer)+.07*crag(9,layer*2.9)+.024*crag(39,layer)+.009*Math.sin(117*a);
   const h=ridge-.164*notch-layer*.117;
   for(let j=0;j<=rows;j++){
    const q=j/rows,r=318-layer*78-q*70+(9*Math.sin(22*a+layer)+5*Math.sin(59*a-q*2))*Math.sin(q*PI);
    const seam=Math.sin(34*a+q*6+layer)+.64*Math.sin(87*a+q*9);
    const ravine=.051*Math.sin(17*a+3*q)+.031*Math.sin(51*a-11*q)+.014*Math.cos(89*a+21*q);
    const y=h*(1-.87*q)-q*(.52+.08*crag(4,layer))+Math.sin(PI*q)*(.022*seam+ravine);
    v.push(r*sa,y*r,-r*ca);
    attrs.push(q,layer,.5+.25*seam);
    if(i&&j){const k=offset+i*(rows+1)+j;idx.push(k-rows-2,k-rows-1,k,k-rows-2,k,k-1)}
   }
  }
 }
 attr(grid,'position',v,3);attr(grid,'terrain',attrs,3);grid.setIndex(idx);
 const mat=shader(`
  attribute vec3 terrain;varying vec3 u,local;
  void main(){u=terrain;local=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,`
  varying vec3 u,local;uniform sampler2D grain;uniform vec4 arcAir;
  void main(){
   vec3 n=normalize(cross(dFdx(local),dFdy(local)));
   vec2 p=vec2(local.x*.8+local.z*.61,local.y+.16*local.x+.13*local.z);
   p.y+=1.23*sin(p.x*.8)+.57*sin(p.x*1.7+p.y*.25);
   float gravel=texture2D(grain,p*vec2(.0048,.0033)).r-.5;
   float rock=texture2D(grain,p*vec2(.00086,.00067)).r-.5;
   // Wind-scoured rock and snow chutes follow the actual ridge normals.
   float slope=abs(n.y)+gravel*.29+rock*.48+.17*u.z;
   slope+=.047*sin(.21*p.x+.039*p.y+rock*3.)-.04*u.y;
   float snow=smoothstep(.36,.69,slope-.15*u.x);
   float key=.55+.42*dot(n,normalize(vec3(.76,.45,-.17)));
   float rim=(1.-smoothstep(.0,.32,u.x))*key;
   vec3 face=mix(vec3(.067,.122,.226),vec3(.38,.55,.73),snow)*(.55+.6*key+gravel*.12);
   face=mix(face,face*vec3(1.19,.85,.76)+vec3(.15,.075,.084)+rim*vec3(.38,.167,.037),arcAir.x);
   vec3 haze=mix(vec3(.268,.427,.618),vec3(.984,.645,.507),arcAir.x);
   face+=arcAir.w*(vec3(.13,.17,.188)+key*snow*.24);
   haze=mix(haze,vec3(.71,.83,.96),arcAir.w);
   face+=rim*(.22+.78*snow)*mix(vec3(.065,.088,.111),vec3(.34,.182,.08),arcAir.x);
   // A softer second ridge and low, broken cloud between the two ridges.
   // Use world angles, so a turn or a camera cut never moves the cloud.
   float az=atan(local.x,-local.z),elev=local.y/length(local.xz);
   vec2 uv=vec2(az*.013,elev*.029);
   float wisp=texture2D(grain,uv).r+.37*texture2D(grain,uv*3.57).r;
   float shelf=elev+.036*sin(az*6.4)+.018*cos(az*13.)-.039*wisp;
   float bank=(1.-smoothstep(-.17,.022,shelf))*(1.-.76*u.y);
   float foggy=clamp(.44-.24*u.y+.69*smoothstep(.03,.61,u.x)+arcAir.z*.51+.24*bank,0.,1.);
   vec3 lit=mix(face,haze,foggy)*(1.-.24*arcAir.y);
   vec3 vapor=mix(vec3(.38,.525,.72),vec3(.93,.96,1.),arcAir.w);
   vapor=mix(vapor,vec3(1.,.82,.719),arcAir.x);
   gl_FragColor=vec4(mix(lit,vapor,bank*(.16+.26*wisp+.12*arcAir.z)),1.);
  }`,{grain:dust},{depthWrite:false});
 const peaks=new T.Mesh(grid,mat);peaks.renderOrder=-98;sky.add(peaks);return peaks
}
const farPeaks=makeRange();
const groundVS=`
 attribute vec3 snowLight;attribute vec4 specs;varying vec3 wp,albedo;varying vec4 road;varying float dist;
 void main(){wp=position;road=specs;albedo=snowLight;vec4 p=modelViewMatrix*vec4(position,1.);dist=-p.z;gl_Position=projectionMatrix*p;}`;
const groundFS=`
 varying vec3 wp,albedo;varying vec4 road;varying float dist;
 uniform vec4 arcAir,contactShade;uniform float gallery;uniform vec3 frostA,frostB;uniform float theme,palette;uniform sampler2D grain;uniform vec3 rider;uniform vec3 shadowAxis,headlamp;
 float noise2(vec2 p){return texture2D(grain,p/1024.).r-.5;}
 void main(){
 float x=wp.x,d=-wp.z,dx=x-road.x,ex=abs(dx)-road.y;
 float near=1.-smoothstep(7.,54.,dist);
 // Lights alternate on either side. Cross their falloff through the middle.
 float left=abs(mod(d+14.,28.)-14.);
 float off=mix(left,14.-left,smoothstep(-6.,6.,dx));
 float pool=exp(-.0039*(off*off+pow(abs(ex+3.),2.)))+.29*exp(-.0014*(off*off+ex*ex));
 float f=sin(.047*d)+.25*sin(.61*x+d*.18);
 vec3 c=vec3(.469,.656,.819)+vec3(.237,.204,.135)*pool+f*vec3(.015,.014,.009);
 c+=.039*exp(-abs(dx)*.15);
 // Lay grooves along the centre line, even where it winds across the hill.
 float vv=dx+.011*sin(d*.74)+.026*sin(.3*d);
 float h=noise2(vec2(vv*2.7,d*.72))*.042+noise2(vec2(vv*8.3+d*.37,d*2.8))*.053;
 float n1=noise2(vec2(vv*42.5,d*7.)),n2=noise2(vec2(x*117.,d*57.));
 float tooth=fract(vv*13.4);
 float comb=(.063*smoothstep(.48,.93,tooth)-.031)*(1.-smoothstep(.17,.74,fwidth(vv)*13.4));
 float relief=noise2(vec2(x*.64+d*.29,d*.41))+.45*noise2(vec2(x*1.8,d*.67));
 h+=.041*relief;
 float marks=0.;
 for(int i=0;i<3;i++){float k=float(i);float v=x+2.4*sin(d*(.037+k*.018)+k*44.)+(k-1.)*d*.14+1.9*k;
  float t=abs(fract(v*.16)-.5)*6.25;
  marks+=(1.-smoothstep(.005,.027,abs(t-.03)))*-.09+(1.-smoothstep(.003,.026,abs(t-.074)))*.069;}
 c+=(h+(n1*.089+n2*.078+comb+marks)*near)*(1.-smoothstep(40.,105.,dist));
 if(road.w>.0){
  float softEdge=abs(dx-road.z)+.33*sin(d*1.2)+h*12.;
  float drift=1.-smoothstep(road.w-1.1,road.w+.4,softEdge);
  float ridge=sin(d*1.36+x*.62+sin(x*.53)*2.+h*6.);
  vec3 powder=vec3(.65,.744,.905)+.114*pool+ridge*.034+h*1.42+.04*n1;
  powder+=vec3(.16,.13,.105)*smoothstep(.27,.69,relief+.12*ridge);
  c=mix(c,powder,drift);
 }
 float ice=(1.-step(.5,theme))*smoothstep(869.,871.,d)*(1.-smoothstep(1169.,1171.,d))*(1.-smoothstep(4.72,4.92,abs(dx)+h*4.));
 vec2 band=vec2(abs(d-frostA.x),abs(d-frostB.x));
 vec2 edgeIce=abs(dx-vec2(frostA.y,frostB.y))+.29*sin(d*.91)+h*6.;
 vec2 coat=(1.-smoothstep(vec2(16.),vec2(18.6),band))*(1.-smoothstep(vec2(3.9),vec2(4.45),edgeIce));
 float bank=road.z< -4.99?smoothstep(-5.7,-4.7,dx+.22*sin(d*.75)+h*3.):1.;
 ice=max(max(ice,-road.w*bank),max(coat.x,coat.y));
 vec3 ic=vec3(.23,.526,.734)+.54*h+.13*pool+.047*sin(1.5*dx+d*.03)+.025*n1;
 ic+=vec3(.25,.27,.26)*exp(-abs(dx+2.+.62*sin(d*.12)+n1*.37)*2.3);
 if(ice>.0){
  // Shallow reflections and fractured seams stay attached to the lake.
  vec3 eye=normalize(cameraPosition-wp);
  float grazing=1.-clamp(abs(eye.y)+h*.53,.0,1.);
  float seam=abs(fract((dx+d*.31+.29*relief)*.27)-.5);
  float fracture=(1.-smoothstep(.001,.009+fwidth(seam),seam))*near;
  float glint=smoothstep(.43,.89,grazing)*(.68+.43*relief);
  ic=mix(ic,vec3(.676,.875,.961),.51*glint);
  ic+=vec3(.14,.20,.23)*fracture*(.54+relief)+vec3(.068,.087,.101)*near*n2;
  c=mix(c,ic,ice*.97);
 }
 c=mix(c,vec3(.213,.482,.676)+h*1.4,smoothstep(-.5,.28,ex)*.82);
 c+=.11*(1.-smoothstep(.02,.11,abs(ex+.65)))*(1.-smoothstep(36.,100.,dist));
 c*=1.-.53*smoothstep(.6,10.,ex);
 vec2 rel=wp.xz-rider.xz;float proj=dot(rel,shadowAxis.xy);vec2 vv2=vec2(proj,dot(rel,vec2(-shadowAxis.y,shadowAxis.x)));
 c*=1.-.36*exp(-dot(vv2*vec2(3.5,1.55),vv2*vec2(3.5,1.55)))*rider.y;
 c=mix(c,vec3(.29,.52,.736),smoothstep(14.,211.,dist)*.9);
 if(palette>.5&&palette<1.5)c=c*vec3(1.08,.969,.927)+vec3(.128,.02,0.)*pool;
 if(palette>2.5&&palette<3.5)c=mix(c*vec3(.95,1.14,1.02),vec3(.71,.85,.89),.27*smoothstep(26.,144.,dist));
 if(palette>3.5&&palette<4.5)c=c*vec3(1.13,.99,1.02)+vec3(.19,.045,.09)*pool;
 if(palette>4.5&&palette<5.5)c=c*vec3(1.09,1.1,1.08)+vec3(.15,.10,.025)*pool;
 if(palette>5.5&&palette<6.5)c=c*vec3(.75,.92,.95)+vec3(.06,.21,.16)*pool;
 if(palette>6.5)c=c*vec3(.95,.77,1.)+vec3(.23,.028,.21)*pool;
 if(palette>1.5&&palette<2.5){c=c*vec3(.93,.814,.82)+vec3(.295,.062,0.)*pool;c*=.86+.14*smoothstep(.0,1.45,abs(mod(d+24.,48.)-24.));}
 // Tiny specular flashes are locked to world-space grains. Long shadows
 // sweep across the piste without any additional shadow-map passes.
 vec3 snow=c*albedo;
 float crystals=smoothstep(.355,.481,n2)*smoothstep(.13,.41,n1);
 float sheen=clamp(.9-abs(dx*.065-.34),0.,1.);
 snow+=vec3(.125,.149,.161)*crystals*near*sheen;
 snow+=vec3(.024,.021,.015)*pool*near*(.5+h*6.);
 if(arcAir.x>.001){
  float across=wp.x+.57*d+2.1*sin(.16*d);
  float shade=smoothstep(.36,.82,sin(across*.29)+.26*sin(across*.96)+.13*sin(1.9*across));
  float glow=exp(-abs((wp.x-rider.x)-.28*dist)/max(2.,.19*dist));
  vec3 lit=snow*vec3(1.05,.826,.727)+vec3(.223,.094,.025);
  lit+=vec3(.23,.128,.046)*glow*(.53+crystals*2.+.15*n1);
  lit=mix(lit,snow*vec3(.895,.79,.95)+vec3(.048,.012,.042),.47*shade*near);
  // Shallow wind drifts catch the low light, merging the groomed piste
  // into the snow fields. Keep the rider's line and the notch readable.
  float rim=smoothstep(-6.,.7,ex+h*10.+.45*sin(d*.59));
  vec3 bank=vec3(.78,.703,.78)+.035*sin(.58*d+dx*.42)+h*.6;
  lit=mix(lit,bank,.85*rim);
  lit=mix(lit,vec3(.944,.698,.61),.44*smoothstep(42.,179.,dist));
  snow=mix(snow,lit,arcAir.x);
 }
 float dark=1.-clamp(arcAir.x+arcAir.w+.35*arcAir.z,0.,1.);
 if(dark>.001){
  float along=dot(rel,headlamp.xy);
  float across=dot(rel,vec2(-headlamp.y,headlamp.x));
  float axis=across/max(1.5,1.18+.29*along);
  float beam=exp(-axis*axis)*smoothstep(-.35,4.,along)*(1.-smoothstep(8.,31.,along))*headlamp.z;
  snow*=1.-dark*vec3(.11,.088,.045)*(1.-.68*pool);
  snow*=mix(vec3(1.),vec3(.71,.78,.89),arcAir.y);
  snow+=dark*vec3(.135,.147,.146)*beam*(.74+.85*arcAir.y+crystals*.58);
 }
 if(arcAir.w>.001){
  float penumbra=smoothstep(.45,.84,sin(d*.16+dx*.29)+.37*sin(d*.53+dx));
  vec3 light=snow*vec3(.81,.799,.762)+vec3(.116,.136,.167);
  light+=vec3(.043,.041,.035)*relief*near;
  light*=1.-vec3(.105,.062,.014)*penumbra*near;
  snow=mix(snow,light,arcAir.w);
 }
 snow=mix(snow,vec3(.658,.785,.89),arcAir.z*smoothstep(21.,122.,dist));
 if(gallery>0.){
  float m=d-gallery;
  float roof=smoothstep(71.,88.,m)*(1.-smoothstep(212.,231.,m))*smoothstep(-4.,-2.,x);
  float well=pow(abs(cos((m-96.)*.05712)),12.);
  snow*=mix(vec3(1.),vec3(.39,.58,.78)+well*vec3(.18,.22,.2),roof);
 }
 if(contactShade.z>0.){
  vec2 q=(wp.xz-contactShade.xy)*vec2(1.,1.62)/contactShade.z;
  snow*=1.-contactShade.w*exp(-dot(q,q));
 }
 // Compress bright lamps and sunlit snow without clipping blue detail.
 vec3 shoulder=max(snow-vec3(.728),vec3(0.));
 snow+=shoulder/(1.+3.26*shoulder)-shoulder;
 gl_FragColor=vec4(snow,1.);
 }`;
const snowMat=shader(groundVS,groundFS,{theme:0,palette:0,contactShade:new Float32Array(4),gallery:0,frostA:new V(),frostB:new V(),grain:dust,rider:new V(),shadowAxis:new V(),headlamp:new V()});
const sceneryVS=`attribute vec3 tint; varying vec3 c;varying float dist;varying vec2 tc;
 void main(){c=tint;tc=uv;vec4 p=modelViewMatrix*vec4(position,1.);dist=-p.z;gl_Position=projectionMatrix*p;}`;
const fog=`uniform vec4 arcAir;
vec3 mist(vec3 c,float d){
 float farFade=smoothstep(10.,196.,d);
 float warm=arcAir.x;
 vec3 haze=mix(vec3(.233,.397,.585),vec3(.966,.631,.517),warm);
 vec3 lit=c*mix(vec3(1.),vec3(1.17,.902,.793),warm)+vec3(.062,.019,.027)*warm;
 lit*=mix(vec3(1.),vec3(.71,.81,.95),arcAir.y);
 lit+=arcAir.w*(vec3(.051,.068,.083)+lit*vec3(.34,.27,.16))*(1.-smoothstep(.27,.75,lit.b));
 haze=mix(haze,vec3(.71,.83,.96),arcAir.w);
 vec3 base=mix(lit,haze,farFade*(.68+.12*warm));
 return mix(base,vec3(.658,.785,.89),arcAir.z*smoothstep(25.,133.,d));
}`;
// Reuse the existing batch and noise texture. Negative UVs mark rock faces.
const geoMat=shader('varying vec3 cliff;'+sceneryVS.replace('c=tint;', 'cliff=position;c=tint;'),`
 varying vec3 c,cliff;varying float dist;varying vec2 tc;uniform sampler2D grain;`+fog+`
 void main(){
  vec3 albedo=c;
  if(tc.x< -1.5){
   vec2 line=cliff.xz*vec2(.63,.11);
   float curl=texture2D(grain,line*.00084).r;
   float flake=texture2D(grain,cliff.xz*.006).r;
   albedo+=.095*(curl-.5)+.044*(flake-.5)+.03*sin(cliff.z*.29+curl*4.);
  }else if(tc.x<0.){
   vec2 p=vec2(cliff.z+.62*cliff.x,cliff.y+.31*cliff.x-.16*cliff.z);
   float seam=texture2D(grain,p*vec2(.00068,.0024)).r;
   float grit=texture2D(grain,p*.0073).r;
   float schist=texture2D(grain,(p+seam)*vec2(.002,.011)).r;
   albedo*=.65+.4*seam+.28*schist+.15*(grit-.5);
   vec3 normal=normalize(cross(dFdx(cliff),dFdy(cliff)));
   float ledge=smoothstep(.12,.84,normal.y);
   float fissure=smoothstep(.61,.93,seam*.69+schist*.35+grit*.18);
   float frost=clamp(fissure*(.25+.5*ledge)+ledge*(.38+.44*schist),0.,1.);
   albedo*=.86+.23*abs(dot(normal,vec3(.53,.69,-.48)));
   albedo=mix(albedo,vec3(.62,.733,.855)+.085*(grit-.5),frost);
  }
  gl_FragColor=vec4(mist(albedo,dist),1.);
 }`,{grain:dust});
function surface(tex,tree=false){
 return shader(sceneryVS,`varying vec3 c;varying float dist;varying vec2 tc;uniform sampler2D pic;`+fog+`
 void main(){vec4 tt=texture2D(pic,tc);if(tt.a<`+(tree?'.31':'.5')+`)discard;
 vec3 tint=c*tt.rgb;`+(tree?`
 // Texture atlas holds four spruce silhouettes. Ground the lower boughs
 // and light the edge facing the sun without tinting signs or lodges.
 float side=fract(tc.x*4.)-.5;
 float cap=smoothstep(.14,.73,tt.g);
 float rim=smoothstep(.11,.48,abs(side))*smoothstep(.05,.6,tc.y+.26);
 tint*=.71+.32*smoothstep(.03,.58,tc.y)+.22*cap;
 tint+=mix(vec3(.04,.083,.121),vec3(.33,.186,.088),arcAir.x)*rim*(.4+.6*cap)*(1.-1.36*side);
 `:'')+`
 gl_FragColor=vec4(mist(tint,dist),1.);}`,{pic:tex})
}
const pineMat=surface(pineImg,true);
// Project nearby trees once, from the actual trunk and sprite variant.
// Each row follows the same one-metre height samples as the piste. No
// extra shadow camera, texture allocation or per-frame raycasts.
const boughMat=shader(sceneryVS,`
 varying float dist;varying vec2 tc;uniform vec4 arcAir;uniform sampler2D pic;
 void main(){
  float light=.055+.18*arcAir.w+.19*arcAir.x;
  float a=texture2D(pic,tc).a*light*(1.-smoothstep(23.,83.,dist))*(1.-.63*arcAir.z);
  gl_FragColor=vec4(.09,.18,.345,a);
 }`,{pic:pineImg},{transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});
function pineShadows(trees,group,wild){
 const shade=new Batch(),v=trees.pos;
 let last=-Infinity;
 for(let i=0;i<v.length;i+=12){
  const x=(v[i]+v[i+3])*.5,d=-(v[i+2]+v[i+5])*.5,h=v[i+7]-v[i+1];
  const start=centerAt(d)-halfAt(d),end=x+Math.min(29,h*1.47);
  if(x>start+1||end<start+1||abs(d-last)<4.5||abs(v[i+1]-heightAt(d))>2.2)continue;
  if(wild&&features.some(f=>f.chasm&&d>f.d-6&&d<f.d+f.chasm+6))continue;
  last=d;
  const u=trees.uv[i/12*8],r=Math.min(5,h*.22);
  const span=j=>{
   const a=Math.max(x,centerAt(j)-halfAt(j)),b=Math.min(end,centerAt(j)+halfAt(j));
   return [a,Math.max(a,b),heightAt(j),-j,clamp((j-d+r)/(2*r))*.246+u]
  };
  let a=span(Math.floor(d-r));
  for(let j=Math.floor(d-r)+1;j<=Math.ceil(d+r);j++){
   const b=span(j),k=shade.uv.length;
   shade.q([a[0],a[2],a[3]],[b[0],b[2],b[3]],[b[1],b[2],b[3]],[a[1],a[2],a[3]],white,a[4],b[4]);
   shade.uv[k+1]=(a[0]-x)/(end-x);shade.uv[k+3]=(b[0]-x)/(end-x);
   shade.uv[k+5]=(b[1]-x)/(end-x);shade.uv[k+7]=(a[1]-x)/(end-x);
   a=b
  }
 }
 shade.build(boughMat,group)
}
// A bank of snow clouds and three sizes of thermal plume share one draw
// per landmark. Sorting-independent, with no second scene render or image.
const vapourMat=shader(`
 attribute float radius;uniform float pixel,seconds;
 varying float opacity;varying vec2 phase;
 void main(){
  vec3 p=position;
  float height=fract(seconds*.32+fract(p.x*.427+p.z*.35));
  float steam=step(radius,3.);
  p.y+=steam*height*4.;
  p.x+=steam*height*(.94+.76*sin(p.z+seconds*.73));
  vec4 v=modelViewMatrix*vec4(p,1.);
  gl_Position=projectionMatrix*v;
  gl_PointSize=clamp(pixel*radius*(1.+height*steam)/max(1.,-v.z),1.,380.);
  opacity=mix(.72,.31*sin(height*3.14159),steam)*smoothstep(1.,6.,-v.z);
  phase=position.xz*.041+vec2(seconds*.001,-seconds*.003);
 }`,`varying float opacity;varying vec2 phase;uniform sampler2D grain;
 void main(){
  vec2 p=gl_PointCoord-.5;
  float r=dot(p,p);
  if(r>.25)discard;
  float n=texture2D(grain,phase+p*.008).r+.48*texture2D(grain,phase+p*.031).r;
  float a=(1.-smoothstep(.013,.239,r))*(.45+.62*n);
  vec3 c=mix(vec3(.62,.76,.92),vec3(1.),clamp(.42-p.y+n*.27,0.,1.));
  gl_FragColor=vec4(c,opacity*a);
 }`,{pixel:1,seconds:0,grain:dust},{transparent:true,depthWrite:false});
const netMat=shader(sceneryVS,`varying vec3 c;varying float dist;varying vec2 tc;`+fog+`
 void main(){
  vec2 k=abs(fract(tc*vec2(24.,9.))-.5);
  float a=max(smoothstep(.433,.499,k.x),smoothstep(.445,.5,k.y));
  gl_FragColor=vec4(mist(vec3(.043,.186,.281),dist),.34+.49*a*(1.-smoothstep(5.,32.,dist)));
 }`,{},{transparent:true,depthWrite:false});
const glowMat=shader(`uniform vec4 arcAir;attribute vec3 tint;attribute float scale;varying vec3 c;uniform float pixel;
 void main(){vec4 p=modelViewMatrix*vec4(position,1.);float d=-p.z;gl_Position=projectionMatrix*p;
 gl_PointSize=clamp(pixel*scale/max(1.,d),3.,260.);c=tint*(1.-smoothstep(80.,230.,d))*(1.-.78*arcAir.w);}`,`
 varying vec3 c;
 void main(){vec2 a=gl_PointCoord-.5;float r=length(a);
 float h=.23*exp(-r*r*15.)+.24*exp(-r*11.)+.49*exp(-r*r*193.)+1.2*exp(-r*r*1300.)+.19*exp(-abs(a.y)*150.-abs(a.x)*6.);
 gl_FragColor=vec4(c*h*(1.-smoothstep(.33,.50,r)),1.);}`,{pixel:pxh},{transparent:true,depthWrite:false,blending:T.AdditiveBlending});
function labelTex(type){
 const c=document.createElement('canvas');c.width=1024;c.height=256;
 const g=c.getContext('2d');
 g.fillStyle='#092139';g.fillRect(0,0,1024,256);
 g.fillStyle='#46dedd';g.fillRect(0,2,1024,8);g.fillRect(0,246,1024,8);
 g.fillStyle='#e4f9ff';g.textAlign='center';g.font='italic 900 118px Arial, sans-serif';g.fillText(type,512,165);
 let tex=new T.CanvasTexture(c);tex.anisotropy=6;return surface(tex);
}
const logoMat=labelTex('WHITE  ARC'),endMat=labelTex('FINISH'),midMat=labelTex('WHITE  ARC');
class Batch{
 constructor(){this.pos=[];this.rgb=[];this.uv=[];this.idx=[]}
 q(a,b,c,d,t,u=0,k=1,bottom=0,top=1){
  let off=this.pos.length/3;this.pos.push(...a,...b,...c,...d);this.uv.push(u,bottom,k,bottom,k,top,u,top);this.rgb.push(...t,...t,...t,...t);
  this.idx.push(off,off+1,off+2,off,off+2,off+3);
 }
 box(x,y,z,w,h,b,c){
  const l=x-w/2,r=x+w/2,n=z+b/2,f=z-b/2,t=y+h;
  let a=[l,y,n],j=[r,y,n],k=[r,t,n],m=[l,t,n],a2=[l,y,f],j2=[r,y,f],k2=[r,t,f],m2=[l,t,f];
  this.q(a,j,k,m,c);this.q(j,j2,k2,k,dim(c,.77));this.q(a,a2,m2,m,dim(c,.85));this.q(m,k,k2,m2,dim(c,1.21));this.q(a2,j2,k2,m2,c);this.q(a,j,j2,a2,dim(c,.64))
 }
 tube(a,b,w,c,depth=0){
  let v=b.map((u,i)=>u-a[i]),n=Math.hypot(...v)||1;
  let j=Math.hypot(v[0],v[1]);let dx=j<.001?[1,0,0]:[v[1]/j,-v[0]/j,0];
  let dy=[v[2]*dx[1]/n,-v[2]*dx[0]/n,(v[1]*dx[0]-v[0]*dx[1])/n];
  for(let d of (depth?[dx,dy]:[dx])){
   let off=d.map(q=>q*w*.5);const f=(p,s)=>p.map((m,i)=>m+s*off[i]);
   this.q(f(a,-1),f(b,-1),f(b,1),f(a,1),c)
  }
 }
 build(mat,group){
  if(!this.pos.length)return;
  let g=new T.BufferGeometry();attr(g,'position',this.pos,3);attr(g,'tint',this.rgb,3);attr(g,'uv',this.uv,2);g.setIndex(this.idx);
  let mesh=new T.Mesh(g,mat);group.add(mesh);return mesh;
 }
}
const chunks=[],snowWhite=col(0xd5e9ff),white=[1,1,1],navy=col(0x0b2437),steel=col(0x33516c),amber=col(0xffaf60);let mint=col(0x68faff);
// Continuous striated rock on the uphill side. On the exposed side the snow
// drops into a second valley, with a distant broken ridgeline and village lights.
function rockFace(b,trees,from,to,edge,side,open,emit){
 const rock=col(0x314968),ice=col(0xa4c9e9),dusk=col(0x233b5b);
 const profile=d=>{
  const x=edge(d),y=heightAt(d),v=1.7*Math.sin(.21*d)+.9*Math.cos(.39*d),h=18+6*Math.sin(d/18)+v;
  const blend=courseStyle==='adventure'?smooth(0,54,abs(d-trailSeam(d))):1;
  const pt=(off,lift)=>[x+side*off,y+lift*blend,-d];
  if(!open)return [pt(-.05,-.04),pt(2.6+v*.4,5+v),pt(4+v*.32,6+v),pt(6+v*.5,h),pt(10,h+1.8),pt(24,28)];
  const az=side*(109+11*Math.sin(.032*d)),top=y-8+28*Math.sin(.017*d)+11*Math.sin(.052*d)+v;
  return [pt(-.03,-.02),pt(6+v,-32),pt(21,-78),pt(52,-106),[az-side*12,top-17+v,-d],[az,top,-d],[az+side*58,top-36,-d]]
 };
 let a=profile(from);
 for(let d=from+4;d<=to;d+=4){
  const c=profile(d);
  for(let i=1;i<c.length;i++){
   const snow=open?i===5||i===6:i===2||i>3;
   const tone=snow?ice:open?dusk:rock,w=.72+.28*rand();
   b.q(a[i-1],a[i],c[i],c[i],dim(tone,w),-1,-1);
   b.q(a[i-1],c[i],c[i-1],c[i-1],dim(tone,w*.83),-1,-1)
  }
  if(open){
   const x=edge(d)+side*(37+8*Math.sin(d/38));
   if(rand()<.78)emit(x,heightAt(d)-77,-d,3,[1,.58,.26])
  }else if(d%8===0){
   const [x,y,z]=c[4],k=Math.floor(rand()*4),h=5+rand()*9,r=h*.24;
   trees.q([x-r,y-1,z],[x+r,y-1,z],[x+r,y+h,z],[x-r,y+h,z],dim(white,.77),k*.25+.002,k*.25+.248)
  }
  a=c
 }
}

// The atlas and mountain share permanent district IDs. Scenery attaches to
// the local snow edge, so a narrow traverse never runs through a building.
function districtArt(b,from,to,emit){
 const id=sectorOf(mapID),coral=col(0xef4226),gold=col(0xffb845),glass=col(0x71c5ed),ink=col(0x111d33),pink=col(0xff91c1);
 const post=(x,y,z,h,t=steel,w=.32)=>b.box(x,y-1,z,w,h+1,w,t);
 const start=mapID%8*4+58;
 const bank=(side,d,extra=0)=>centerAt(d)+side*(halfAt(d)+extra);
 const light=(x,y,z,c=amber)=>{b.box(x,y,z,.47,.41,.46,c);emit(x,y+.18,z,4.8,c)};
 if([0,5,7,8,12,14].includes(id)&&!course.ridge){
  const k=id===7||id===12?-1:1;
  for(let j=from;j<to;j+=4){
   if(id===0&&j<course.len*.55)continue;
   const p=(d,u)=>[bank(k,d,2+u),heightAt(d)+1.16+.04*u,-d];
   const width=id===7?8:id===5?16:66;
   b.q(p(j,0),p(j,width),p(j+4,width),p(j+4,0),col(id===7?0x298f9f:id===5?0x50a9e4:0x19466f));
   const n=2+2*Math.sin(.26*j);
   b.tube(p(j,n),p(j+4,n+1.4),.13,glass,true)
  }
 }
 // Off-piste bowls, shore cliffs and icefalls are built in strips.
 if([2,5,8,10,14].includes(id)){
  for(const k of [-1,1]){
   if(course.ridge?.side===k||k===1&&(id===8||id===14))continue;
   const ice=id===5,wall=ice?glass:col(id===10?0x925e50:id===14?0x452f3d:0x375174);
   const row=d=>{
    const h=(ice?14:id===8?9:25)+5*Math.sin(.046*d+mapID)+3*Math.cos(d*.36);
    const p=(r,u)=>[bank(k,d,r),heightAt(d)+u,-d];
    return [p(3,-2),p(7,3),p(ice?9:16,h*.73),p(13+6*Math.cos(.21*d),h),p(29,h+3),p(61,h*.48)]
   };
   let a=row(from);
   for(let d=from+4;d<=to;d+=4){
    const c=row(d);
    for(let j=1;j<a.length;j++){
     const hue=j===1||j>3||id===8?snowWhite:wall;
     b.q(a[j-1],a[j],c[j],c[j],dim(hue,.78+.17*Math.sin(j+d)),-1,-1);
     b.q(a[j-1],c[j],c[j-1],c[j-1],dim(hue,.68+.19*Math.cos(d*.69)),-1,-1)
    }
    a=c
   }
  }
 }
 const spacing=[228,174,158,109,73,183,99,152,123,179,205,170,129,162,91,118][id];
 for(let n=Math.max(0,Math.ceil((from-start)/spacing));start+n*spacing<to;n++){
  const d=start+n*spacing,y=heightAt(d),z=-d,o=centerAt(d),r=halfAt(d)+1.8,k=course.ridge?-course.ridge.side:n%2?-1:1;
  const p=o+k*(r+7);
  if(id===0){
   if(mapID===2)continue;
   // Striped harbour beacon and glazed lantern.
   for(let j=0;j<5;j++)b.box(p,y-1+j*3,z,4-j*.38,3,4-j*.38,j%2?coral:snowWhite);
   b.box(p,y+14,z,4,.45,4,navy);b.box(p,y+14.45,z,2.6,2.6,2.6,gold);
   b.box(p,y+17,z,3.7,.55,3.7,coral);emit(p,y+15.4,z+1.5,11,[1,.79,.32])
  }else if(id===1||id===7||id===10||id===13){
   const high=id===10?17:id===7?8:11,truss=id===13,H=y+high,base=id===1?col(0x594d49):truss?col(0xa74628):steel;
   const w=r+6;
   b.box(o,H,z,w*2+18,.86,4.7,base);b.box(o,H+.86,z,2*w+18,.17,4.8,snowWhite);
   for(const s of [-1,1]){
    post(o+s*w,y-8,z,high+8+(id===10?10:0),base,id===10?.91:3);
    light(o+s*w,H+1,z+2.4);
    if(id===10)for(let j=1;j<=5;j++)b.tube([o+s*w,H+9,z+2],[o+s*w*(1-j/5),H+.9,z+2],.15,white,true)
   }
   for(let j=0;j<16;j++){
    const x=o-w+w*j/8;
    if(id===1||id===7){
     const v=i=>[o-w*Math.cos(i*PI/16),H-4+4*Math.sin(i*PI/16),z+2];
     b.q(v(j),v(j+1),[v(j+1)[0],H,z+2],[v(j)[0],H,z+2],dim(base,.9+.1*(j%2)))
    }else if(truss)b.tube([x,H-(j%2)*3,z],[x+w/8,H-(1-j%2)*3,z],.37,base,true)
   }
   if((id===1||truss)&&n%2===0)for(let j=-2;j<=2;j++){
    const x=o+8.4*j;
    b.box(x,H+1.17,z,8,2.8,3,coral);b.box(x,H+3.97,z,8,.32,3.3,navy);
    for(let u=-2;u<=2;u++)b.box(x+1.44*u,H+2.43,z+1.52,1.13,.92,.1,gold)
   }
  }else if(id===2){
   b.box(p,y-2,z,5,5,5,coral);b.box(p,y+1,z+2.54,3,1,.12,gold);
   for(const s of [-1,1])b.tube([p,y+5,z],[p+s*3.7,y+3,z],.4,white,true);
   post(p+4,y,z,9);light(p+4,y+9,z,coral)
  }else if(id===3||id===15){
   const tone=id===3?glass:pink;
   for(const s of [-1,1]){
    const x=o+s*(r+2);
    for(let j=0;j<5;j++)b.box(x+s*1.55*j,y-3,z,1.66,4.2+j*.96,23,j%2?tone:ink);
    post(x+s*8,y,z,14);b.box(x+s*8,y+13,z,5,2,.56,white);
    for(let i=-1;i<=1;i++)emit(x+s*8+i*2,y+14,z+.4,9,tone)
   }
   if(id===15)for(const s of [-1,1]){
    b.tube([o+s*r,y,z],[o+s*(r-8),y+13,z],.56,pink,true);
    b.tube([o+s*(r-8),y+13,z],[o,y+16,z],.36,mint,true)
   }
  }else if(id===4){
   const x=o+r;
   post(x,y,z,13,steel,.62);b.box(x,y+12.6,z,9,.55,.47,steel);
   for(const s of [-1,1]){
    const a=x+s*3.7;
    b.tube([a,y+13,z],[bank(1,d+spacing,1.8)+s*3.7,heightAt(d+spacing)+13,z-spacing],.09,ink,true);
    post(a,y+10.6,z,2.4,ink,.16);b.box(a,y+7.6,z,3.4,3,2.62,coral);
    b.box(a,y+8.6,z,3.5,1.55,2.72,ink);b.box(a,y+10.27,z,3.6,.38,2.82,snowWhite)
   }
  }else if(id===6){
   for(const s of [-1,1]){
    const x=o+s*r;
    post(x,y,z,11,coral,.78);b.box(x,y+9,z,2.15,.67,1,ink);
    for(let j=0;j<4;j++){
     const tx=x+s*(2+j*1.3),tz=z-j*5;
     post(tx,y-2,tz,9,ink,.46);
     for(const t of [-1,1])oval(b,tx+t*1.7,y+5+j%2,tz,3.6,2.6,2.9,t*.26,j%2?pink:col(0xffc1de))
    }
   }
   b.box(o,y+8,z,2*r+2,.52,.6,coral);b.box(o,y+10,z,2*r+7,1,1.4,coral);b.box(o,y+11,z,2*r+9,.32,1.56,ink)
  }else if(id===8||id===5){
   post(p,y,z,8,steel,.15);
   for(let i=0;i<5;i++)b.box(p+k*(i+.5)*.83,y+7-i*.15,z,.84,1.1-i*.13,.14,i%2?white:coral);
   if(id===5)for(let i=0;i<5;i++)b.tube([p+i,y+12,z],[p+i,y+4+i%3,z],.65,glass,true)
  }else if(id===9){
   const x=o-r-7;
   for(let j=0;j<24;j++){
    const h=5+23*(1-j/24)**2;
    b.box(x,y+h,z-2*j,8,.56,2.4,white);
    for(const s of [-1,1]){
     if(!(j%4))post(x+s*3.8,y-15,z-2*j,h+15,steel,.62);
     b.box(x+s*4,y+h+.42,z-2*j,.3,1.25,2.4,gold)
    }
   }
  }else if(id===11){
   b.box(p,y-2,z,12,12,12,navy);b.box(p,y+8,z,12.3,1,12.3,gold);
   oval(b,p,y+10,z,6,5.9,6,0,snowWhite);b.box(p,y+10,z+5.7,1.1,4.7,1.12,ink);
   post(p+7,y,z,19,steel,.24);light(p+7,y+19,z,coral)
  }else if(id===12){
   const x=o+r+5;
   for(const s of [-1,1]){
    post(x+s*3,y,z,17,gold,1);b.tube([x+s*3,y+14,z],[x-17,y+17,z],.3,gold,true)
   }
   b.box(x-9,y+16,z,33,.93,1.42,gold);b.tube([x,y+22,z],[x-23,y+17,z],.17,steel,true);
   post(x,y+16,z,6,steel);post(x-19,y+11,z,5,ink,.16);light(x-19,y+11,z);
   for(let j=0;j<6;j++)b.box(x+3,y-2+(j%2)*3,z-10*Math.floor(j/2),4,3,9.8,[coral,glass,navy][j%3])
  }else if(id===14){
   for(let j=0;j<3;j++){
    const x=bank(-1,d,4+j*2);
    b.box(x,y-2,z,2,5+j,2,ink);light(x,y+3+j,z,coral);
    for(let u=0;u<6;u++)emit(x+u*.5,y+u*1.5+4+j,z,6+u,[.36,.19,.09])
   }
  }
 }
}

// Leave the current ridge in view while the next image is decoding.
// Only two panoramas are resident during the dissolve, including on replay.
let horizonID=-1,viewVersion=0,vistaSince=null;
function settleVista(u){
 if(u.previousVista.value!==skyImg)u.previousVista.value.dispose();
 u.previousVista.value=skyImg;u.vistaMix.value=1;vistaSince=null;
 u.horizon.value=u.vista.value===skyImg?0:.88
}
function changeHorizon(id,trail=false){
 const u=sky.material.uniforms;
 if(id===horizonID){if(!trail&&vistaSince!=null)settleVista(u);return}
 const version=++viewVersion;
 horizonID=id;
 if(!trail||id<0){
  settleVista(u);
  if(u.vista.value!==skyImg)u.vista.value.dispose();
  u.vista.value=skyImg;u.horizon.value=0
 }
 if(id<0)return;
 loader.load(atlasPhotos[id],tex=>{
  if(version!==viewVersion){tex.dispose();return}
  settleVista(u);
  if(trail){
   u.previousVista.value=u.vista.value;vistaSince=clockT;
   u.vistaMix.value=u.vista.value===skyImg?1:0
  }else{u.horizon.value=.88;drawNow=true}
  u.vista.value=tex
 },undefined,()=>{if(version===viewVersion)horizonID=-1})
}
const wildSky=[6,5,7,4,3,0],wildLight=[[.84,1.02,1.04],[1.06,1.06,1.04],[.97,.9,1.08],[1.1,.98,1.02],[.94,1.09,1.04],[1,1,1]];
function trailSky(d){
 const air=skyWeather(d);
 farPeaks.rotation.y=.055*Math.sin(d*.00067);
 mountainAir[0]=air.sunset;mountainAir[1]=air.dusk;mountainAir[2]=air.mist;mountainAir[3]=air.day;
 const u=sky.material.uniforms,seam=trailSeam(d);

 const a=wildZone(seam-1),b=wildZone(seam),t=smooth(-106,92,d-seam);
 u.resort.value=wildSky[t>=1?b:a];u.dayNext.value=wildSky[b];
 u.dayMix.value=t>=1||a===b?0:t;
 if(vistaSince==null)return;
 const first=u.previousVista.value===skyImg;
 const fade=smooth(0,first?.75:4.2,clockT-vistaSince);
 if(first)u.horizon.value=.88*fade;else u.vistaMix.value=fade;
 if(fade>=1)settleVista(u)
}
function makeSection(from,to){
 let group=new T.Group(),main=new Batch(),trees=new Batch(),net=new Batch(),brand=new Batch(),ends=new Batch(),shops=new Batch();
 let lights=[],radiance=[],scl=[];const emit=(x,y,z,w,co)=>{lights.push(x,y,z);radiance.push(...co);scl.push(w)};
 let grid=new T.BufferGeometry(),pos=[],spec=[],tints=[],idx=[];
 const wild=courseStyle==='adventure';
 const edges=(wild||course.ridge)?[-1,0,1]:[-110,-57,-26,-13,-6,-3,-1,0,1,3,6,13,26,57,110];
 for(let j=from;j<=to;j++){
  let ctr=centerAt(j),hw=halfAt(j),base=heightAt(j);
  const ravine=wild&&features.find(f=>f.chasm&&j>f.d&&j<=f.d+f.chasm);
  const event=wild&&expedition(j),river=event?.type===1&&event.p>=29&&event.p<=135;
  const drift=features.find(f=>f.kind==='powder'&&abs(f.d-j)<=36);
  // Bake light into the snow in world space. The next slope is visible
  // ahead, and the old one keeps its colour when looking back.
  const seam=wild?trailSeam(j):0,t=smooth(-88,76,j-seam);
  const fromLight=wild?wildLight[wildZone(seam-1)]:wildLight[5],toLight=wild?wildLight[wildZone(seam)]:fromLight;
  const red=mix(fromLight[0],toLight[0],t),green=mix(fromLight[1],toLight[1],t),blue=mix(fromLight[2],toLight[2],t);
  const z=wild?legAt(j):j%sector,biome=wild?wildZone(j):0;
  const weather=wild?stretch(journeyStage(j)).storm:0;
  const frosty=(biome===4||weather===5)&&!quietSlope(j)&&!event;
  const freshSnow=weather===4||wild&&stretch(journeyStage(j)).place===10;
  const frozenLake=wild&&stretch(journeyStage(j)).story===8;
  const cover=frozenLake?-smooth(46,62,z)*smooth(191,172,z):frosty&&z<124?-smooth(weather===5&&biome!==4?16:0,42,z)*smooth(124,107,z):
   freshSnow?hw*smooth(0,55,z)*smooth(340,268,z):
   wild&&wildPowder(j)?hw*smooth(0,18,z-(biome===1?109:127))*smooth(23,0,legStart(journeyStage(j)+1)-j):drift?drift.r*smooth(36,33,abs(drift.d-j)):0;
  for(let k=0;k<edges.length;k++){
    tints.push(red,green,blue);
    let u=edges[k],x=ctr+(Math.abs(u)>=1?sg(u)*(hw+(abs(u)-1)):0),y=base+smooth(1,6,abs(u))*(.86+.28*Math.sin(j*.19))+.037*Math.max(0,abs(u)-5);
    if(wild&&!u)x=river?-4.5:forking(j)?2:x;
    const voidBelow=ravine&&(!ravine.branch||k===2)||river&&event.p>29&&k===2;
    let a=pos.length/3,b=a-edges.length;
    pos.push(x,y,-j);spec.push(ctr,hw,frozenLake?-5:drift?.off||0,cover);
    if(k&&j>from&&!voidBelow)idx.push(b-1,a-1,a,b-1,a,b)
  }
 }
 attr(grid,'position',pos,3);attr(grid,'specs',spec,4);attr(grid,'snowLight',tints,3);grid.setIndex(idx);group.add(new T.Mesh(grid,snowMat));
 if(wild)wildBanks(main,trees,from,to,emit);
 else buildResort();
 function buildResort(){
 const region=sectorOf(mapID),backcountry=course.zone===2;
 districtArt(main,from,to,emit);
 for(let side of [-1,1]){
  const edgeX=d=>centerAt(d)+side*halfAt(d);
  const cliff=course.ridge?.side===side;
  if(course.ridge)rockFace(main,trees,from,to,edgeX,side,cliff,emit);
  for(let d=from;d<to;d+=4){
   let x=edgeX(d),y=heightAt(d),x2=edgeX(d+4),y2=heightAt(d+4);
   if(cliff||backcountry){
    main.box(x,y-.08,-d,.11,1.12,.11,navy);
    main.box(x,y+.68,-d,.15,.31,.15,amber);
    for(const h of [.44,.92])main.tube([x,y+h,-d],[x2,y2+h,-d-4],.034,h>.5?amber:steel,true);
    if(d%12===0)emit(x,y+1,-d,1.22,[1,.43,.11]);
    continue
   }
   main.box(x,y-.06,-d,.098,1.49,.098,navy);
   main.box(x,y+1.28,-d,.11,.115,.116,mint);
   net.q([x,y,-d],[x2,y2,-d-4],[x2,y2+1.23,-d-4],[x,y+1.23,-d],white);
   for(let height of [.13,1.22])main.tube([x,y+height,-d],[x2,y2+height,-d-4],.045,height>1?mint:steel,true);
   if((d+side*4)%24===0){
    let z=-d;main.box(x,y,-d,.24,2.44,.22,navy);main.box(x,y+1.6,-d,.25,.63,.23,mint);
    emit(x,y+2,-d+.15,1.5,col(0x5edfff))
   }
   if((d+800)%40===0)brand.q([x-side*.03,y+.14,-d],[x2-side*.03,y2+.14,-d-4],[x2-side*.03,y2+1.23,-d-4],[x-side*.03,y+1.23,-d],white,side>0?1:0,side>0?0:1);
  }
  if(cliff||backcountry)continue;
  for(let d=Math.ceil((from-(side>0?14:0))/28)*28+(side>0?14:0);d<to;d+=28){
   let x=edgeX(d)+side*.61,y=heightAt(d),z=-d,h=8.2,lx=x-side*1.46;
   main.box(x,y,-d,.19,h,.2,steel);main.box(x,y,-d,.41,1.87,.4,navy);
   main.tube([x,y+7.9,z],[lx,y+h,z],.15,steel,true);
   main.box(lx,y+h-.23,z,1.36,.38,.54,navy);
   for(let r of [-1,1]){main.box(lx+r*.34,y+h-.18,z+.18,.61,.28,.23,white);emit(lx+r*.34,y+h-.1,z+.38,5.4,(mapID===1?[1,.69,.28]:mapID===2?[1,.37,.11]:course.tint?mint:[.61,.82,1]))}
  }
  for(let n=0;n<(course.zone===1?2:mapID===2||mapID>=5?1:smallDevice?2:3);n++)for(let d=from+rand()*3;d<to;d+=1.45+rand()*2.7){
   if(course.ridge||[3,6,9,12,15].includes(region)||region===7&&side<0||!region&&side>0&&d>course.len*.55)continue;
   if((mapID===5&&side<0)||(mapID>=6&&course.zone!==1&&Math.sin(d/43+side)>.06))continue;
   if(!mapID&&side<0&&d>835&&d<1190&&n!==2)continue;
   let x=edgeX(d)+side*(course.zone===1?1.2+n*6+rand()*5:4.5+n*11+rand()*11),y=heightAt(d)+.05,z=-d,h=(6.1+rand()*13)*(1+n*.13),r=h*.206;
   let k=Math.floor(rand()*4),c=dim([.74,.91,1.06],.64+rand()*.5);
   for(let t of (smallDevice&&n?[0]:[0,1])){
    let a=rand()*.58-.29+t*PI/2,u=r*Math.cos(a),v=r*Math.sin(a);
    trees.q([x-u,y,z-v],[x+u,y,z+v],[x+u,y+h,z+v],[x-u,y+h,z-v],c,k*.25+.002,k*.25+.248)
   }
  }
  if(course.zone===1||mapID!==2&&mapID<5)for(let d=from+16;d<to;d+=mapID===1?40:50){
   if(side>0&&d<90||side<0&&d>820&&d<1250||d>1520)continue;
   lodge(edgeX(d)+side*(8+rand()*8),heightAt(d)+.33,-d,6+rand()*5,side);
  }
 }
 function lodge(x,y,z,w,side){
  let h=4+rand()*2,b=7,mid=y+h,wood=col(0x263141);
  main.box(x,y,z,w,h,b,wood);
  // Pine frames, snow-capped rafters and balcony rails on the valley side.
  const pine=col(0x704839),cedar=col(0x433748);
  main.box(x,y+.46,z,w+.18,.3,b+.15,cedar);
  main.box(x,mid-.37,z,w+.79,.29,b+1.13,cedar);
  main.box(x,mid-.24,z,w+1.95,.19,b+1.56,snowWhite);
  main.box(x+side*w*.24,mid+.51,z-1.64,.87,2.07,.83,steel);
  main.box(x+side*w*.24,mid+2.55,z-1.64,1.05,.2,1.06,snowWhite);
  main.box(x,y+2.34,z+4,w+.53,.18,1.33,pine);
  main.box(x,y+3.11,z+4.64,w+.47,.087,.085,snowWhite);
  for(let j=-4;j<=4;j++)main.box(x+j*w*.122,y+2.36,z+4.62,.086,.78,.07,cedar);
  for(const k of [-1,1]){
   main.box(x+k*(w*.5-.08),y,z+3.58,.2,h,.32,pine);
   main.tube([x+k*w*.47,mid-.11,z+3.75],[x,mid+1.79,z+3.75],.189,pine,true)
  }
  for(let sg of [-1,1]){
   let x1=x+sg*(w*.5+.9);main.q([x1,mid-.15,z+4.3],[x1,mid-.15,z-4.3],[x,mid+1.86,z-4.3],[x,mid+1.86,z+4.3],dim(snowWhite,sg>0?.77:.98));
   main.q([x1,mid-.15,z+3.5],[x,mid+1.85,z+3.5],[x,mid,z+3.5],[x1,mid-.16,z+3.5],wood);
  }
  for(let k=0;k<2;k++)for(let n=-2;n<=2;n++){
   let tx=x+n*1.32,ty=y+.72+k*2;
   let tint=rand()>.24?col(0xffcc80):col(0x577896);
   main.box(tx,ty,z+3.55,.79,1.11,.04,tint);
   main.box(tx,ty,z+3.59,.07,1.11,.04,wood);
   main.box(x-side*(w*.5+.05),ty,z+n*1.28,.05,1,.84,tint);
   if(tint[0]>.9)emit(tx,ty+.58,z+3.62,2.5,[.52,.22,.08])
  }
 }
 if(mapID>=3&&course.zone!==1&&!course.ridge&&!backcountry){
  for(let d=Math.ceil(from/32)*32;d<to;d+=32){
   const y=heightAt(d),z=-d;
   for(const side of [-1,1]){
    let x=centerAt(d)+side*(halfAt(d)+1.7);
    if(mapID===3){
     if(side>0)continue;
     // A frozen brook runs outside the marked trail.
     const bx=t=>centerAt(t)-halfAt(t)-2;
     for(let a=d;a<d+32;a+=4){
      const y0=heightAt(a)+.94,y1=heightAt(a+4)+.94;
      main.q([bx(a),y0,-a],[bx(a)-5,y0,-a],[bx(a+4)-5,y1,-a-4],[bx(a+4),y1,-a-4],col(0x559fa8))
     }
     continue
    }
    if(mapID===4||mapID===5){
     const h=mapID===4?3.9:5.4;
     main.box(x,y,z,.105,h,.105,steel);
     for(let k=0;k<4;k++)main.box(x+side*(k+.5)*.57,y+h-.59-.11*k,z,.58,.78-.125*k,.09,k%2?white:mint);
    }else if(mapID===6||course.zone===2){
     const rock=col(0x394e73),h=9+Math.sin(d/29+side)*4;
     for(let j=0;j<3;j++){
      const px=x+side*(9+3*j),pz=z-9*j,H=h+Math.sin(d/11+j)*4;
      const a=[px-side*4,y-3,pz+7],b=[px-side*5,y-3,pz-7],c=[px+side*6,y-3,pz-6];
      const summit=[px+side*3,y+H,pz-1],left=[px,y+H*.64,pz+4],right=[px+side*1.8,y+H*.55,pz-4];
      main.q(a,b,right,left,dim(rock,.89+j*.08));main.q(b,c,summit,right,dim(rock,.61));
      main.q(left,right,summit,[px+side*3,y+H*.83,pz+3],dim(snowWhite,.75));
      main.q(a,left,summit,[px+side*4,y-2,pz+7],rock)
     }
    }else{
     main.tube([x,y+.2,z],[x-side*2,y+5.8,z],.19,mint,true);
     main.tube([x-side*2,y+5.8,z],[x-side*5,y+7.9,z],.19,mint,true);
     emit(x-side*2,y+5.8,z,4,mint)
    }
   }
  }
 }
 if(mapID!==2&&mapID<5)for(let d=Math.ceil((from-28)/60)*60+28;d<to;d+=60){
  const setback=mapID===0?29:mapID>=3?27:23.1;let x=centerAt(d)-setback,y=heightAt(d),z=-d;
  main.box(x,y,z,.47,12.4,.52,steel);main.box(x,y+11.83,z,6.9,.35,.31,navy);
  for(let e of [-1,1]){
   const cable=(t)=>[mix(x,centerAt(d+60)-setback,t)+e*2.99,mix(y,heightAt(d+60),t)+12-1.69*Math.sin(t*PI),z-60*t];
   for(let i=0;i<10;i++)main.tube(cable(i/10),cable((i+1)/10),.046,navy,true);
   for(let phase of [.23,.69]){
    let [a,b,c]=cable(phase);
    if(e===1&&phase===.23){
     // An enclosed cabin on the return line.
     main.box(a,b-1.31,c,.12,1.3,.12,steel);
     main.box(a,b-3.3,c,2.75,2.22,1.86,col(0xaf3f47));
     main.box(a,b-2.78,c,2.81,1.38,1.94,navy);
     main.box(a,b-2.71,c+1,2.49,1.18,.04,col(0x5f8eaa));
     main.box(a,b-2.78,c+1.03,.11,1.42,.04,navy);
     main.box(a,b-1.12,c,2.92,.24,2.03,snowWhite);
     for(const k of [-1,1])main.box(a+k*1.29,b-2.78,c+.97,.1,1.42,.17,navy);
     continue
    }
    main.box(a,b-1.93,c,.077,1.98,.071,navy);main.box(a,b-2.3,c,2.5,.19,.87,navy);
    main.box(a,b-2.19,c-.35,2.49,.84,.12,steel);
    for(let j of [-1,1])main.tube([a,b-1.47,c],[a+j*1.15,b-2.26,c],.064,navy,true)
   }
  }
 }
  if(mapID===1){
  for(let d=Math.ceil(from/22)*22;d<to;d+=22){
   for(let side of [-1,1]){
    let x=centerAt(d)+side*(halfAt(d)-.55),y=heightAt(d),z=-d;
    main.box(x,y,z,.155,3.25,.155,col(0x483027));
    main.box(x,y+2.23,z,.55,.88,.56,col(0xfbb85c));
    main.box(x,y+3.11,z,.79,.15,.77,navy);main.box(x,y+2.11,z,.72,.14,.73,navy);
    emit(x,y+2.69,z+.38,4.9,[1,.53,.16])
   }
   if(d%66===0){
    const cable=t=>[centerAt(d)+(2*t-1)*(halfAt(d)+.1),heightAt(d)+7.4-2.89*Math.sin(Math.PI*t),-d];
    for(let k=0;k<24;k++){
     let a=cable(k/24),b=cable((k+1)/24);
     main.tube(a,b,.056,navy,true);main.box(a[0],a[1]-.28,a[2],.105,.22,.12,amber);emit(a[0],a[1]-.22,a[2]+.1,1.4,[1,.57,.18])
    }
    for(let x of [-1,1])main.box(centerAt(d)+x*(halfAt(d)+.1),heightAt(d),-d,.18,7.61,.2,navy)
   }
  }
 }
 if(mapID===2||course.sky===2&&region!==12){
  for(let d=Math.ceil((from-18)/48)*48+18;d<to;d+=48){
   const ox=centerAt(d),y=heightAt(d),z=-d,ext=halfAt(d)+.64,a=col(0x364254),b=col(0x985437),dark=col(0x162938);
   for(let sign of [-1,1]){
    let x=ox+sign*ext;
    main.box(x,y,z,.66,10.2,.76,a);main.box(x,y,z+.41,.19,9,.048,b);main.box(x,y+1,z+.43,.44,.65,.066,amber);
    main.tube([x,y+4.6,z],[x-sign*4,y+8.68,z],.32,a,true);
    for(let i=0;i<2;i++){
     let h=8+rand()*15,t=x+sign*(9+rand()*4),j=z+i*21;
     main.box(t,y-1,j,11,h,18,dark);main.box(t,y+h-1,j,11.5,.36,18.3,a);
     for(let row=0;row<3;row++){
      for(let n=0;n<7;n++)main.box(t-sign*5.55,y+h-3.7-row*2.12,j+2.3*n-7,.09,1,1.6,rand()<.73?col(0xe5752d):a);
      main.box(t,y+h-3.5-row*2.12,j+9.09,8.6,.7,.1,rand()>.35?amber:a)
     }
     main.box(t+1,y+h-1,j,1.79,8,1.86,a);
     for(let k=0;k<3;k++)main.box(t+1,y+h+5.9-k*1.8,j,1.89,.84,1.94,b);
     emit(t+1,y+h+7.18,j,5,[1,.12,.028])
    }
   }
   main.box(ox,y+8.5,z,2*ext,.43,.76,dark);main.box(ox,y+10,z,2*ext,.36,.78,a);
   for(let k=0;k<18;k++){
    let p=ox-ext+2*ext*k/18;main.tube([p,y+(k%2?10:8.56),z],[p+ext/9,y+(k%2?8.56:10),z],.17,b,true)
   }
   for(let sign of [-1,1]){main.box(ox+sign*6.4,y+8.13,z+.3,2.6,.33,.33,amber);emit(ox+sign*6.4,y+8.31,z+.59,7.6,[1,.274,.053])}
  }
 }

 for(let g of gates)if(g.racing&&g.d>=from&&g.d<to){
  for(let [mid,r,gold,outer] of [[g.x,g.r,false],[g.gold,3.05,true],[g.carve,carveRadius,false,true]]){
   if(mid==null)continue;
   let hue=outer?col(0xe29aff):gold?col(0xffac28):col(0x2ae9ff),deep=outer?col(0x8534d5):gold?col(0xb15a0a):col(0x075eac),h=heightAt(g.d),z=-g.d;
   if(outer){
    for(let e of [-1,1]){
     const x=mid+e*r;
     main.box(x,h,z,.19,3.05,.19,deep);main.box(x,h+.85,z+.11,.2,2.19,.14,hue);
     emit(x,h+3,z,3.3,[.8,.22,1]);
     main.tube([mid+g.inward*.55,h+2.82,z],[mid-g.inward*.38,h+2.82+e*.62,z],.17,hue,true)
    }
    for(let j=-4;j<4;j++)main.tube([mid+j*.9,h+3.94-.06*j*j,z],[mid+(j+1)*.9,h+3.94-.06*(j+1)*(j+1),z],.14,hue,true)
   }
   if(gold)for(let e of [-1,1]){
    let x=mid+e*r;
    main.box(x,h,z,.18,3.04,.16,deep);main.box(x,h+1.1,z+.09,.2,1.95,.09,hue);
    main.box(x+e*.4,h+.39,z,.74,2.08,.08,hue);
    emit(x,h+3.01,z,3.4,[1,.58,.06]);
    main.tube([mid,h+3.7,z],[mid+e*.8,h+2.9,z],.19,hue,true);
    main.tube([mid+e*.8,h+2.9,z],[mid,h+2.1,z],.19,hue,true)
   }
   if(!outer)for(let e of [-1,1]){
    main.tube([mid,h+3.02,z],[mid+e*.6,h+3.61,z],.127,gold?white:hue,true);
    if(!gold)main.tube([mid,h+3.44,z],[mid+e*.6,h+4.03,z],.127,hue,true);
   }
   for(let k=0;k<3;k++){
    let d=g.d-k*3.25-.63,y=heightAt(d)+.044;
    for(let e of [-1,1]){
     main.q([mid,y,-d],[mid+e*1.79,heightAt(d-1.43)+.044,-d+1.43],[mid+e*1.79,heightAt(d-1.99)+.044,-d+1.99],[mid,heightAt(d-.56)+.044,-d+.56],k===0?hue:deep)
    }
   }
   main.box(mid,h+.027,z,r*2,.025,.27,hue)
  }
 }
 for(let g of gates)if(g.d>=from&&g.d<to)for(let e of [-1,1]){
  let x=g.x+e*g.r,z=-g.d,y=heightAt(g.d),k=col(g.racing?0x047bd2:0x0c789a);
  main.box(x,y,z,.111,2.33,.11,navy);main.box(x,y+1.9,z,.143,.47,.14,mint);
  main.box(x+e*.385,y+.44,z,.75,1.52,.065,k);
  main.box(x+e*.385,y+.42,z+.046,.75,.095,.017,mint);
  for(let m of [.88,1.42])for(let j of [-1,1])main.tube([x+e*.16,y+m,z+.069],[x+e*.568,y+m+j*.185,z+.069],.111,white);
  emit(x,y+2.19,z+.14,2,[.28,.91,1]);
 }
 if(!mapID)for(let d=870;d<=1170;d+=12)if(d>=from&&d<to)for(let e of [-1,1]){
   let x=centerAt(d)+e*4.85,y=heightAt(d);main.box(x,y,-d,.18,.51,.18,navy);main.box(x,y+.42,-d,.19,.12,.19,mint);emit(x,y+.58,-d,1.8,[.14,.76,1])
 }
 for(let d of [-8,...starts.slice(1).map(d=>d-9),TOTAL])if(d>=from&&d<to){
  let y=heightAt(d),x=centerAt(d),w=halfAt(d)-.25,z=-d;
  for(let e of [-1,1]){main.box(x+e*w,y,z,.65,6.14,.8,navy);main.box(x+e*w,y+.4,z+.43,.32,4.5,.06,mint);emit(x+e*w,y+4.9,z+.52,3,mint)}
  main.box(x,y+5.33,z,2*w+.66,.92,.75,navy);main.box(x,y+5.27,z,2*w+.68,.075,.82,mint);
  (d===TOTAL?ends:d===starts[2]-9?shops:brand).q([x-4.2,y+4.9,z+.445],[x+4.2,y+4.9,z+.445],[x+4.2,y+7,z+.445],[x-4.2,y+7,z+.445],white);
  if(d===TOTAL)for(let i=-21;i<=21;i++)for(let j=0;j<2;j++)main.box(x+.74*i,y+.017+j*.08,z+.73*j,.74,.025,.74,(i+j)%2?navy:white)
 }
 if(from<=TOTAL&&to>TOTAL)for(let side of [-1,1])lodge(centerAt(TOTAL)+side*13,heightAt(TOTAL+17),-TOTAL-17,12,side);
 if(courseStyle==='ride'&&matchType==='free')for(let d=TOTAL-55;d<TOTAL-5;d+=8){
  if(d<from||d>=to)continue;
  for(const side of [-1,1]){
   const pt=(u,v)=>[centerAt(d+v)+side*u,heightAt(d+v)+.033,-d-v];
   const hue=side===1?mint:col(0xffdf64);
   for(const sign of [-1,1])main.q(pt(4,0),pt(2.5,sign*1.6),pt(1.85,sign*1.6),pt(3.35,0),hue)
  }
 }
 }
 buildCourseArt(main,group,from,to,emit,trees);
 pineShadows(trees,group,wild);
 main.build(geoMat,group);trees.build(pineMat,group);net.build(netMat,group);brand.build(logoMat,group);ends.build(endMat,group);shops.build(midMat,group);
 let gl=new T.BufferGeometry();attr(gl,'position',lights,3);attr(gl,'tint',radiance,3);attr(gl,'scale',scl,1);
 group.add(new T.Points(gl,glowMat));scene.add(group);chunks.push({from,to:wild?to+103:to,group})
}

// Keep the terrain random sequence independent of the rider's snow spray.
// A long run is built in order, at most a few bends ahead of the camera.
let sectionSeed=0,sectionStart=0,sectionMap=-1;
function buildThrough(distance){
 if(sectionMap!==mapID||sectionStart>=distance||sectionStart>=TOTAL+140)return;
 const fxSeed=seed;
 seed=sectionSeed;
 try{
  while(sectionStart<distance&&sectionStart<TOTAL+140){
   makeSection(sectionStart,sectionStart+80);
   sectionStart+=80
  }
 }finally{sectionSeed=seed;seed=fxSeed}
}
function releaseSection(ch){
 ch.group.traverse(o=>{if(o.geometry)o.geometry.dispose()});scene.remove(ch.group)
}
function showTerrain(d,scouting=false){
 sky.material.uniforms.sunYaw.value=.285*Math.min(1,cam.aspect*1.34);
 if(courseStyle!=='adventure'){
  if(mode==='ready'&&!scouting)mountainAir.fill(0);
  else{
   mountainAir.set(districtAir[sectorOf(mapID)]);
   mountainAir[2]*=.86+.14*Math.sin(d*.022)
  }
 }
 if(courseStyle==='adventure'){
  trailSky(d);
  // A 20 s replay can span 520 m at full speed. Keep its camera buffer
  // through the last frame so rewind and a second export still see snow.
  const oldest=clip.length?atPose(0).d:d;
  const keepFrom=Math.min(d-430,oldest-25);
  while(chunks[0]?.to<keepFrom)releaseSection(chunks.shift());
  while(wildlife[0]?.f.d<d-540)wildlife.shift();
  let i=0;
  for(const f of features)if(f.kind==='ice'&&f.d>d-23){
   snowMat.uniforms[i?'frostB':'frostA'].value.set(f.d,f.off,0);if(++i===2)break
  }
  if(i<2)snowMat.uniforms.frostB.value.set(-500,0,0);
  if(!i)snowMat.uniforms.frostA.value.set(-500,0,0)
 }
 const far=d+(lowQuality?(scouting?160:155):225);
 // Include a spare segment while moving, and handle jumps to distant
 // checkpoints or seeks before submitting the new camera view.
 buildThrough(far+(scouting||d>0?80:0));
 for(const ch of chunks)ch.group.visible=ch.from<far&&ch.to>d-(scouting?50:44)
}
function rebuild(whole=false,opening=false){
 mountainAir.fill(0);
 // Lower the apparent skyline on a steep descent. Keep it fixed to the
 // mountain grade, never the frame-to-frame pitch of a jump or a mogul.
 farPeaks.position.y=courseStyle==='adventure'?0:-64*smooth(.11,.44,course.drop/course.len);
 farPeaks.rotation.y=courseStyle==='adventure'?0:(mapID-1)*2.4;
 for(const ch of chunks)releaseSection(ch)
 wildlife.length=0;const bands=features.filter(f=>f.kind==='ice');
 for(const [i,key] of ['frostA','frostB'].entries())snowMat.uniforms[key].value.set(bands[i]?.d??-500,bands[i]?.off??0,0);
 sky.material.uniforms.dayMix.value=0;
 sky.material.uniforms.canyon.value=course.ridge?1:0;
 chunks.length=0;sectionMap=mapID;sectionStart=-80;sectionSeed=11191+mapID*17;mint=col(course.tint||[0x68faff,0xffdc8a,0xff9729][mapID]);
 sky.material.uniforms.resort.value=snowMat.uniforms.palette.value=courseStyle==='adventure'?0:skiTheme(mapID);snowMat.uniforms.theme.value=mapID;
 if(courseStyle==='adventure'&&features.length)sectionStart=Math.max(-80,Math.floor(features[0].d/80)*80-80);
 // The stationary mobile camera sees only up to 155 m. Build the spare
 // section with the first movement, keeping the same seeded sequence.
 const ahead=opening&&lowQuality?235:305;
 buildThrough(whole&&Number.isFinite(TOTAL)?TOTAL+140:sectionStart+ahead)
}
