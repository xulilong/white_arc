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
// A delayed or missing panorama should not strand the player on the
// loading screen. Keep the texture object shared by all terrain materials.
function openingTexture(url,trees){
 const texture=new T.CanvasTexture(null),image=new Image();
 let preview,retried=false;
 function fallback(){
  clearTimeout(timer);
  if(texture.image)return;
  const c=document.createElement('canvas');
  c.width=512;c.height=128;
  const p=c.getContext('2d');
  if(trees){
   // Four cells for the spruce and its shadow. Use a private seed so that
   // a failed image never changes the race or the generated terrain.
   let n=771;
   const noise=()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296);
   for(let j=0;j<4;j++){
    const x=64+128*j;
    p.fillStyle='#21384c';p.fillRect(x-2,5,4,123);
    for(let y=105;y>0;y-=2){
     const side=noise()<.5?-1:1,w=side*(3+Math.pow(y/105,.8)*(33+j*6))*(.5+.5*noise());
     for(let k=0;k<24;k++){
      const a=k/24,X=x+w*a,Y=y+(3+noise()*4+10*a)*a;
      p.fillStyle=k%3?'#20374a':'#375568';
      p.fillRect(X-2,Y,5,3+noise()*6);
      p.fillStyle=noise()<.35?'#b6cedf':'#6e8fab';
      p.fillRect(X-2,Y-1,4,1+noise()*3)
     }
    }
   }
  }else{
   const sky=p.createLinearGradient(0,0,0,95);
   sky.addColorStop(0,'#031333');sky.addColorStop(.75,'#6c82a3');sky.addColorStop(1,'#facaaa');
   p.fillStyle=sky;p.fillRect(0,0,c.width,c.height);
   p.fillStyle='#304869';
   for(let x=0;x<512;x++)p.fillRect(x,69+9*Math.sin(x*PI/32)+4*Math.cos(x*PI/8),1,80);
   c.src=c.toDataURL()
  }
  preview=c;texture.image=c;texture.needsUpdate=true
 }
 const timer=setTimeout(fallback,1800);
 image.onerror=()=>{
  fallback();
  if(retried||url.startsWith('data:'))return;
  retried=true;
  setTimeout(()=>{if(texture.image===preview)image.src=url+'&retry=1'},1200)
 };
 image.onload=()=>{
  clearTimeout(timer);
  // A later HD replacement always wins, even if the preview request hung.
  if(texture.image&&texture.image!==preview)return;
  if(preview)texture.dispose();
  preview=null;texture.image=image;texture.needsUpdate=true
 };
 image.src=url;
 return texture
}
const skyImg=openingTexture('@@SKY@@',false);
const pineImg=openingTexture('@@TREE@@',true);
skyImg.wrapS=T.RepeatWrapping;skyImg.anisotropy=2;pineImg.anisotropy=4;
let seed=1141;function rand(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
const col=c=>[(c>>16&255)/255,(c>>8&255)/255,(c&255)/255],dim=(a,v)=>a.map(f=>f*v);
function attr(geo,key,a,n){geo.setAttribute(key,new T.Float32BufferAttribute(a,n))}
const uniforms=values=>Object.fromEntries(Object.entries(values).map(([k,v])=>[k,{value:v}]));
// Shared by the sky, trees, distant rock, snow, equipment and the rider.
const mountainAir=new Float32Array(4);
// One recorded clock moves high cloud, valley mist and their shadows.
// The rider can stop or rewind without the sky jumping to wall time.
const mountainFlow=new Float32Array(2);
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
 uniform vec4 arcAir;uniform vec2 drift;uniform sampler2D grain,previousVista;uniform float vistaMix,dayMix,dayNext,sunYaw;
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
 // Three scales of wind-stretched cirrus. Sampling the direction vector
 // keeps the atmosphere continuous on the yaw seam and in replay.
 float fleece=0.;
 if(arcAir.x+arcAir.w>.001){
  vec2 uv=vec2(dir.x+.42*dir.z,dir.y*3.8+.28*dir.x-.16*dir.z);
  uv.x-=drift.x*.0049;
  float vapor=texture2D(grain,uv*.0041).r;
  uv.y+=vapor*.077;
  float wisps=texture2D(grain,uv*.014).r+.54*texture2D(grain,uv*.041).r;
  fleece=smoothstep(.65,1.32,vapor*.79+wisps*.62)*smoothstep(.055,.26,alt);
 }
 if(arcAir.x>.001){
  float h=alt-.167;
  vec2 delta=vec2(yaw-sunYaw,h);
  float r=length(delta);
  vec3 burn=mix(vec3(1.,.622,.368),vec3(.326,.37,.648),smoothstep(.0,.43,h+.13));
  burn=mix(burn,vec3(.076,.148,.367),smoothstep(.29,.82,alt));
  burn=mix(burn,vec3(1.,.66,.465),fleece*.76*exp(-abs(h-.105)*3.));
  burn+=vec3(.24,.081,.023)*exp(-abs(h)*9.);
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
  vec3 blue=mix(vec3(.994,.852,.668),vec3(.109,.348,.623),smoothstep(.086,.506,alt));
  blue=mix(blue,vec3(.095,.194,.362),smoothstep(.47,.88,alt));
  float sun=length(vec2(yaw+sunYaw,alt-.243));
  blue=mix(blue,vec3(.995,.913,.847),fleece*.65);
  blue=mix(blue,vec3(1.,.762,.462),.52*exp(-sun*4.8));
  blue+=vec3(1.,.894,.729)*(.39*exp(-sun*14.)+.068*exp(-sun*3.3)+1.-smoothstep(.019,.022,sun));
  co=mix(co,blue,arcAir.w*smoothstep(-.14,.09,alt));
 }
 co=mix(co,vec3(.651,.768,.871),arcAir.z*.75*low);
 gl_FragColor=vec4(co,1.);}`,{drift:mountainFlow,pano:skyImg,vista:skyImg,previousVista:skyImg,vistaMix:1,horizon:0,resort:0,dayMix:0,dayNext:0,sunYaw:.285,canyon:0},{depthWrite:false,side:T.BackSide}));
sky.renderOrder=-100;scene.add(sky);
let noiseBytes=new Uint8Array(1024*1024);for(let i=0;i<noiseBytes.length;i++)noiseBytes[i]=rand()*255;
const dust=new T.DataTexture(noiseBytes,1024,1024,T.RedFormat);dust.wrapS=dust.wrapT=T.RepeatWrapping;dust.magFilter=T.LinearFilter;dust.minFilter=T.LinearMipMapLinearFilter;dust.generateMipmaps=true;dust.needsUpdate=true;dust.anisotropy=4;
sky.material.uniforms.grain={value:dust};
// Two deliberately offset ridges. The upper edge, snow gullies and rock
// faces are actual triangles. One indexed mesh, no extra image at startup.
function makeRange(){
 const grid=new T.BufferGeometry(),v=[],attrs=[],idx=[];
 const columns=smallDevice?320:544,rows=smallDevice?10:16;
 // A broken horn, a hanging cirque and the lower spur. The spurs fan
 // out downhill, with long fluted gullies following the direction of fall.
 for(let layer=0;layer<2;layer++){
  const offset=v.length/3;
  for(let i=0;i<=columns;i++){
   // Spend more of the mobile vertex budget looking downhill.
   const theta=i*TWO/columns,a=smallDevice?theta-.213*Math.sin(theta):theta,w=a+layer*.73;
   const crag=(k,phase)=>1-abs(Math.sin(w*k+phase));
   const pass=Math.max(0,Math.cos(a-.288))**36;
   const sun=Math.max(0,Math.cos(a+.285))**68;
   const spine=.083+.101*crag(2,.18)+.064*crag(5,.36)+.031*crag(15,1.22)+.028*crag(28,.44)+.013*crag(58,.6);
   const gap=Math.max(0,Math.cos(a+2.36))**16;
   // Separate the serrated high divide and a darker, lower spur. A low
   // pass on the left lets the light through when looking down the valley.
   const horn=crag(9,1.3)*.081+crag(25,.51)*.029+crag(65,2.17)*.019;
   const h=.75*spine+horn-.024+.011*Math.sin(86*w)+.007*Math.cos(151*w)
    -.128*pass-.137*sun-.143*gap-layer*.143;
   for(let j=0;j<=rows;j++){
    const t=j/rows,q=t*(.45+.55*t),flare=Math.sin(q*PI);
    const fork=w+.036*Math.sin(12*w+2*q)*q+.009*Math.cos(24*w+q*13);
    const flute=Math.sin(23*fork+3*q)+.52*Math.cos(51*fork-5*q)+.22*Math.sin(93*fork+4*q);
    const spur=flute*flare;
    const r=327-layer*87-q*126+5*Math.cos(8*w)+3*Math.sin(19*w)-spur*9;
    const y=h*(1-q)-q*.51-1.28*smooth(.79,1,q)+flare*.042*Math.sin(11*w+2*q)+spur*.042;
    // Displace the projected flank as it descends without stretching
    // the skyline or moving the summit when the camera changes slope.
    const sweep=.076*q*Math.sin(7*w)+.021*flare*Math.sin(13*w+3*q);
    v.push(r*Math.sin(a+sweep),y*r,-r*Math.cos(a+sweep));
    attrs.push(q,layer,.5+.29*flute);
    if(i&&j){const k=offset+i*(rows+1)+j;idx.push(k-rows-2,k-rows-1,k,k-rows-2,k,k-1)}
   }
  }
 }
 attr(grid,'position',v,3);attr(grid,'terrain',attrs,3);grid.setIndex(idx);grid.computeVertexNormals();
 const mat=shader(`
  attribute vec3 terrain;varying vec3 u,local,rockN;
  void main(){u=terrain;local=position;rockN=normal*sign(dot(normal,-position));gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,`
  varying vec3 u,local,rockN;uniform sampler2D grain;uniform vec4 arcAir;uniform vec2 drift;
  void main(){
   vec3 plane=normalize(cross(dFdx(local),dFdy(local)));
   vec3 n=normalize(mix(plane,rockN,.63));
   float az=atan(local.x,-local.z),elev=local.y/length(local.xz);
   vec2 p=vec2(az*272.+23.*u.y,elev*252.);
   p.y+=.23*p.x+1.42*sin(p.x*.47+p.y*.26)+.72*sin(p.y*.81-.73*p.x);
   float shoulder=texture2D(grain,p*.00034).r-.5;
   p.x+=local.y*.18+shoulder*1.62;
   p.y+=shoulder*2.2;
   float bed=texture2D(grain,p*vec2(.00072,.0021)).r-.5;
   float crags=texture2D(grain,p*vec2(.0024,.00085)).r-.5;
   float flint=texture2D(grain,p*.007).r-.5;
   float slope=.73*abs(n.y)+.235*shoulder+.25*bed+.33*crags+.165*flint;
   float snow=smoothstep(.322,.516,slope+.157*(1.-u.z)-.067*u.x+.112*(1.-smoothstep(.02,.23,u.x)));
   float sun=dot(n,normalize(vec3(-.92,.52,.08)))+.32*bed+.18*crags;
   float key=smoothstep(-.235,.71,sun);
   float rim=1.-smoothstep(.015,.42,u.x);
   vec3 stone=mix(vec3(.036,.079,.154),vec3(.193,.282,.37),key);
   vec3 coat=mix(vec3(.248,.403,.612),vec3(.62,.765,.925),key);
   vec3 daylight=mix(vec3(.267,.385,.566),vec3(1.045,.922,.806),key);
   coat=mix(coat,daylight,arcAir.w);
   stone=mix(stone,mix(vec3(.081,.126,.206),vec3(.439,.354,.318),key),arcAir.w);
   vec3 face=mix(stone,coat,snow)*(.83+.21*u.z+.29*flint+.16*bed);
   float fire=smoothstep(-.12,.39,sun-.58+.59*rim);
   vec3 alpine=mix(vec3(.181,.165,.292),vec3(.71,.343,.187),fire);
   alpine+=mix(vec3(.305,.273,.334),vec3(.492,.425,.332),fire)*snow;
   face=mix(face,alpine*(.74+.31*u.z+.16*bed+.13*flint),arcAir.x);
   vec3 haze=mix(vec3(.203,.341,.54),vec3(.98,.593,.455),arcAir.x);
   haze=mix(haze,vec3(.745,.848,.961),arcAir.w);
   // A softer second ridge and low, broken cloud between the two ridges.
   // Use world angles, so a turn or a camera cut never moves the cloud.
   vec2 uv=vec2((az-drift.x*.008)*.013,elev*.029);
   float wisp=texture2D(grain,uv).r+.37*texture2D(grain,uv*3.57).r;
   float shelf=elev+.036*sin(az*6.4)+.018*cos(az*13.)-.039*wisp;
   float bank=(1.-smoothstep(-.17,.022,shelf))*(1.-.76*u.y);
   float foggy=clamp(.258-.157*u.y+.116*arcAir.w+.665*smoothstep(.082,.56,u.x)+arcAir.z*.51+.14*bank,0.,1.);
   float glimmer=exp(-length(vec2(az+.285,elev-.127))*4.5)*arcAir.w;
   haze=mix(haze,vec3(1.,.81,.635),glimmer);
   face+=vec3(.53,.317,.14)*glimmer*(.75+.33*key);
   vec3 lit=mix(face,haze,foggy)*(1.-.24*arcAir.y);
   vec3 vapor=mix(vec3(.38,.525,.72),vec3(.93,.96,1.),arcAir.w);
   vapor=mix(vapor,vec3(1.,.82,.719),arcAir.x);
   vapor=mix(vapor,vec3(1.,.849,.725),glimmer);
   gl_FragColor=vec4(mix(lit,vapor,mix(bank*(.19+.33*wisp+.12*arcAir.z),.87,smoothstep(.37,.95,-elev))),1.);
  }`,{grain:dust,drift:mountainFlow},{depthWrite:false});
 const peaks=new T.Mesh(grid,mat);peaks.renderOrder=-98;sky.add(peaks);return peaks
}
const farPeaks=makeRange();
const groundVS=`
 attribute vec3 snowLight;attribute vec4 specs;varying vec3 wp,albedo;varying vec4 road;varying float dist;
 void main(){wp=position;road=specs;wp.x+=modelMatrix[3].x;road.x+=modelMatrix[3].x;albedo=snowLight;vec4 p=modelViewMatrix*vec4(position,1.);wp.y=abs(dot(p.xyz,viewMatrix[1].xyz))/max(.001,length(p.xyz));dist=-p.z;gl_Position=projectionMatrix*p;}`;
const groundFS=`
 varying vec3 wp,albedo;varying vec4 road;varying float dist;
 uniform vec2 drift;uniform vec4 arcAir,contactShade;uniform float gallery,backcountry;uniform vec3 frostA,frostB;uniform float theme,palette;uniform sampler2D grain;uniform vec3 rider;uniform vec3 shadowAxis,headlamp;
 float noise2(vec2 p){return texture2D(grain,p/1024.).r-.5;}
 void main(){
 float x=wp.x,d=-wp.z,dx=x-road.x,ex=abs(dx)-road.y;
 // Resolve neighbouring depth windows against the player's current one.
 float localZ=wp.z+(backcountry>.99?4480.*floor(.5+(rider.z-wp.z)/4480.):0.);
 float near=1.-smoothstep(7.,54.,dist);
 // Lights alternate on either side. Cross their falloff through the middle.
 float left=abs(mod(d+14.,28.)-14.);
 float off=mix(left,14.-left,smoothstep(-6.,6.,dx));
 float pool=exp(-.0039*(off*off+pow(abs(ex+3.),2.)))+.29*exp(-.0014*(off*off+ex*ex));
 float f=sin(.047*d)+.25*sin(.61*x+d*.18);
 vec3 c=vec3(.493,.64,.817)+vec3(.228,.185,.115)*pool+f*vec3(.015,.014,.009);
 c+=.039*exp(-abs(dx)*.15);
 // Lay grooves along the centre line, even where it winds across the hill.
 float vv=dx+.011*sin(d*.74)+.026*sin(.3*d);
 float h=noise2(vec2(vv*2.7,d*.72))*.042+noise2(vec2(vv*8.3+d*.37,d*2.8))*.053;
 float n1=noise2(vec2(vv*42.5,d*7.)),n2=noise2(vec2(x*117.,d*57.));
 float rake=vv*15.2;
 float tooth=fract(rake);
 float comb=(.038*sin(6.283185*tooth)-.008*cos(12.56637*tooth))*(1.-smoothstep(.23,.62,fwidth(rake)));
 float lane=abs(fract((dx+.18*sin(d*.075))*.203)-.5);
 comb+=.018*exp(-lane*67.)-.022*exp(-abs(lane-.019)*79.);
 float relief=noise2(vec2(x*.64+d*.29,d*.41))+.45*noise2(vec2(x*1.8,d*.67));
 h+=.041*relief;
 // Use wind-scoured powder in the high country. These folds are in
 // metres, fixed to the slope, not to the rider or the screen.
 float drifted=clamp(backcountry+max(road.w,0.)*.1,0.,1.);
 float facets=0.;
 if(drifted>.0&&near>.0){
  vec2 grainUV=vec2(x+.24*d,d*.81-.43*x);
  float fold=noise2(grainUV*vec2(1.32,3.8)+relief*.67);
  float crust=noise2(grainUV*vec2(1.74,6.9)+fold*.97);
  float rim=smoothstep(.024,.29,fold+.49*crust+.21*relief);
  facets=(fold*.123+crust*.082+(rim-.34)*.067+n2*.049)*drifted;
 }
 float marks=0.;
 for(int i=0;i<3;i++){float k=float(i);float v=x+2.4*sin(d*(.037+k*.018)+k*44.)+(k-1.)*d*.14+1.9*k;
  float t=abs(fract(v*.16)-.5)*6.25;
  float spread=max(.007,.53*fwidth(v));
  float bite=(1.-smoothstep(.018,.145,spread))*(.53+.47*sin(k*5.+d*.094));
  marks+=bite*(.095*exp(-abs(t-.071)/(.01+spread))-.116*exp(-abs(t-.032)/(.013+spread)));}
 c+=(h+(n1*.089+n2*.078+(1.-drifted)*comb+marks*(1.-.65*drifted))*near)*(1.-smoothstep(40.,105.,dist));
 if(road.w>.0){
  float softEdge=abs(dx-road.z)+.33*sin(d*1.2)+h*12.;
  float drift=1.-smoothstep(road.w-1.1,road.w+.4,softEdge);
  float ridge=sin(d*1.36+x*.62+sin(x*.53)*2.+h*6.);
  vec3 powder=vec3(.65,.744,.905)+.114*pool+ridge*.034+h*1.42+.04*n1;
  powder+=vec3(.16,.13,.105)*smoothstep(.27,.69,relief+.12*ridge);
  c=mix(c,powder,drift);
 }
 float ice=(1.-step(.5,theme))*smoothstep(869.5,870.5,d)*(1.-smoothstep(1169.5,1170.5,d))*(1.-smoothstep(4.68,5.02,abs(dx)+h*1.9));
 vec2 band=vec2(abs(-localZ-frostA.x),abs(-localZ-frostB.x));
 vec2 edgeIce=abs(dx-vec2(frostA.y,frostB.y))+.081*sin(d*.91)+h*1.8;
 vec2 coat=(1.-smoothstep(vec2(17.68),vec2(18.32),band))*(1.-smoothstep(vec2(4.01),vec2(4.39),edgeIce));
 float bank=road.z< -4.99?smoothstep(-5.22,-4.78,dx+h*1.9):1.-smoothstep(-.22,.22,abs(dx)-road.y*${iceShoulder}+h*2.);
 ice=max(max(ice,-road.w*bank),max(coat.x,coat.y));
 if(ice>.0){
  // Clear glacial blue, deep vein networks and a thin rim of trapped air.
  // Keep the rough, white packed shoulders visible even under amber lamps.
  vec2 iceP=vec2(x,d);
  float ripple=noise2(iceP*.77)+.17*noise2(iceP*2.4);
  float cloud=noise2(iceP*1.23+.6*ripple);
  float grazing=1.-clamp(wp.y+h*.31,.0,1.);
  float vein=abs(ripple+.39*cloud-.078);
  float fissure=1.-smoothstep(.004,.014+min(.03,fwidth(vein)),vein);
  float fine=1.-smoothstep(.003,.016,abs(cloud+.085*ripple));
  float glint=exp(-abs(dx-1.92*sin(d*.063)+.21*cloud)*1.67)*(.52+.43*grazing);
  vec3 ic=mix(vec3(.025,.241,.395),vec3(.085,.657,.751),.54+.39*ripple+.17*cloud);
  ic+=vec3(.14,.17,.21)*grazing+vec3(.41,.42,.39)*glint;
  ic+=vec3(.27,.33,.34)*(fissure+.31*fine)*near+.037*n2;
  c=mix(c,ic,ice);
  c+=vec3(.41,.64,.63)*4.*ice*(1.-ice);
 }
 float windrow=ex+.47*sin(.81*d)+.28*sin(.47*x+.26*d)+1.23*relief;
 float piled=smoothstep(-2.65,.64,windrow);
 vec3 bankLight=vec3(.57,.69,.846)+.132*pool+relief*.094+h*1.15;
 c=mix(c,bankLight,piled);
 c+=.055*exp(-abs(windrow+1.15)*3.6)*near;
 c*=1.-.27*smoothstep(.6,13.,ex);
 vec2 rel=vec2(wp.x,localZ)-rider.xz;float proj=dot(rel,shadowAxis.xy);vec2 vv2=vec2(proj,dot(rel,vec2(-shadowAxis.y,shadowAxis.x)));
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
  float penumbra=smoothstep(.025,.35,noise2(vec2(.032*x+.027*d,.019*d))+.1*relief);
  float lee=smoothstep(-8.,.48,ex+1.19*relief+.63*sin(.28*d));
  penumbra=max(penumbra,.78*lee);
  vec3 light=snow*vec3(.916,.889,.843)+vec3(.183,.158,.156);
  light+=vec3(.055,.053,.051)*relief*near;
  light-=vec3(.155,.093,.021)*penumbra;
  light+=vec3(.152,.091,.022)*exp(-abs(rel.x+.29*dist)/max(2.,.21*dist))*(.38+crystals);
  light=mix(light,vec3(.702,.812,.953),smoothstep(31.,190.,dist)*.5);
  snow=mix(snow,light,arcAir.w);
 }
 snow=mix(snow,vec3(.658,.785,.89),arcAir.z*smoothstep(21.,122.,dist));
 if(gallery>0.){
  float m=-localZ-gallery;
  float roof=smoothstep(71.,88.,m)*(1.-smoothstep(212.,231.,m))*smoothstep(-4.,-2.,x);
  float well=pow(abs(cos((m-96.)*.05712)),12.);
  snow*=mix(vec3(1.),vec3(.39,.58,.78)+well*vec3(.18,.22,.2),roof);
 }
 if(contactShade.z>0.){
  vec2 q=(vec2(wp.x,localZ)-contactShade.xy)*vec2(1.,1.62)/contactShade.z;
  snow*=1.-contactShade.w*exp(-dot(q,q));
 }
 // Blue skylight in the hollows and warm glints on the windward crest.
 // The wide shadow bands project over the ground while the snow grains
 // remain still. Never cover a painted obstacle, exposed ice or landing.
 float openSky=arcAir.w+.58*arcAir.x;
 float drifts=drifted*(1.-ice);
 snow+=facets*(1.-ice)*near*(.88+openSky*.66);
 if(openSky>.001){
  vec2 sunward=vec2(x+.313*d-drift.y,d-.313*x);
  float valley=noise2(vec2(sunward.x*.068,sunward.y*.028)+.26*relief);
  float cloud=smoothstep(.017,.32,valley+.128*relief);
  float gleam=exp(-abs(rel.x+.285*dist)/max(1.9,.245*dist));
  float slopeLight=(1.-cloud)*openSky;
  vec3 blueShade=vec3(.247,.163,.079);
  snow-=blueShade*cloud*openSky*(.38+.51*drifts);
  snow+=vec3(.214,.107,.015)*slopeLight*(.12+.74*gleam)*arcAir.w;
  snow+=vec3(.905,.801,.585)*crystals*near*slopeLight*(.21+.65*gleam);
  snow+=vec3(.065,.031,.007)*smoothstep(.054,.129,facets+relief*.07)*slopeLight*near;
 }
 // Compress bright lamps and sunlit snow without clipping blue detail.
 vec3 shoulder=max(snow-vec3(.728),vec3(0.));
 snow+=shoulder/(1.+3.26*shoulder)-shoulder;
 gl_FragColor=vec4(snow,1.);
 }`;
const snowMat=shader(groundVS,groundFS,{drift:mountainFlow,backcountry:0,theme:0,palette:0,contactShade:new Float32Array(4),gallery:0,frostA:new V(),frostB:new V(),grain:dust,rider:new V(),shadowAxis:new V(),headlamp:new V()});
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
  if(tc.x< -8.5){
   vec2 local=vec2(cliff.x+.61*cliff.z,cliff.y+.18*cliff.x);
   float nap=texture2D(grain,local*vec2(.19,.043)).r;
   float thread=texture2D(grain,local*vec2(.054,.22)).r;
   vec3 normal=normalize(cross(dFdx(cliff),dFdy(cliff)));
   float key=clamp(dot(normal,vec3(-.39,.76,.37)),0.,1.);
   albedo*=.85+.25*key+(.125*(nap-.5)+.087*(thread-.5))*(1.-smoothstep(6.,25.,dist));
   albedo+=vec3(.039,.061,.072)*pow(1.-abs(normal.z),3.);
  }else if(tc.x< -7.5){
   vec2 ice=vec2(cliff.z+.27*cliff.x,cliff.y+.124*cliff.z);
   float swell=texture2D(grain,ice*.00035).r;
   ice.y+=1.64*swell+.31*sin(ice.x*.47);
   float rift=texture2D(grain,ice*vec2(.0034,.00091)).r;
   float stratum=texture2D(grain,ice*vec2(.00091,.0068)).r;
   float frost=texture2D(grain,ice*.012).r;
   float line=abs(rift+.152*frost-.58);
   vec3 n=normalize(cross(dFdx(cliff),dFdy(cliff)));
   float rim=pow(1.-abs(n.z),3.);
   albedo*=.51+.28*swell+.37*rift+.19*stratum+.13*frost;
   albedo+=vec3(.082,.133,.151)*rim+.064*(1.-smoothstep(.009,.055,line));
   albedo=mix(albedo,vec3(.77,.885,.971),.55*smoothstep(.61,.89,.6*stratum+.4*frost));
  }else if(tc.x< -6.5){
   // Smoked cabin glass reflects the snow line and the sky above it.
   float line=smoothstep(.33,.4,tc.y+.045*sin(cliff.x*9.+cliff.z*.69));
   albedo=mix(vec3(.05,.108,.176),c*(.55+.57*tc.y),line);
   albedo+=.15*smoothstep(.83,.98,tc.y);
  }else if(tc.x< -5.5){
   vec2 p=vec2(cliff.x+cliff.z,cliff.y)*vec2(1.23,3.04);
   p.x+=.39*floor(p.y);
   float grit=texture2D(grain,p*.0049).r;
   vec2 edge=abs(fract(p)-.5);
   albedo*=.76+.21*grit+.18*texture2D(grain,(floor(p)+.5)/1024.).r;
   albedo*=1.-.41*smoothstep(.388,.49,max(edge.x,edge.y))*(1.-smoothstep(12.,48.,dist));
  }else if(tc.x< -4.5){
   float curl=texture2D(grain,cliff.xz*vec2(.0008,.0021)).r;
   albedo*=.93+.121*curl;
  }else if(tc.x< -3.5){
   vec2 pane=vec2((tc.x+4.4)*1.25,tc.y);
   vec2 bar=abs(pane-.5);
   float brace=min(bar.x,abs(pane.y-.65));
   float frame=max(.92*smoothstep(.405,.487,max(bar.x,bar.y)),.77*(1.-smoothstep(.015,.046,brace)));
   vec3 glass=c*(.74+.38*pane.y+.17*sin(10.*pane.x+2.*pane.y));
   glass+=vec3(.32,.209,.058)*smoothstep(.08,.42,pane.y)*step(.8,c.r);
   albedo=mix(glass,vec3(.12,.099,.115),frame*(1.-smoothstep(18.,66.,dist)));
  }else if(tc.x< -2.5){
   vec2 p=vec2(cliff.x+.81*cliff.z,cliff.y);
   float planks=p.y*4.1;
   float grainLine=texture2D(grain,p*vec2(.0013,.016)).r;
   float bark=texture2D(grain,vec2(floor(p.x*.3),floor(planks))/1024.).r;
   float joint=smoothstep(.41,.492,abs(fract(planks)-.5));
   albedo*=.786+.24*grainLine+.18*bark;
   albedo*=1.-.46*joint*(1.-smoothstep(16.,47.,dist));
  }else if(tc.x< -1.5){
   vec2 line=cliff.xz*vec2(.57,.21);
   float curl=texture2D(grain,line*.00117).r;
   float flake=texture2D(grain,cliff.xz*.0036).r;
   vec3 n=normalize(cross(dFdx(cliff),dFdy(cliff)));
   float slope=clamp(.71*n.y-.52*n.x+.15*n.z,0.,1.);
   albedo*=.85+.18*slope+.12*arcAir.w;
   albedo+=.134*(curl-.5)+.057*(flake-.5)+.035*sin(cliff.z*.31+curl*4.);
   albedo+=vec3(.102,.079,.049)*arcAir.w*slope;
  }else if(tc.x<0.){
   vec2 p=vec2(cliff.z+.38*cliff.x,cliff.y+.24*cliff.x-.14*cliff.z);
   float vein=texture2D(grain,p*.00054).r;
   p+=vec2(1.7*vein+.14*p.y,vein+.31*sin(p.x*.93+.27*p.y));
   float seam=texture2D(grain,p*vec2(.0011,.0037)).r;
   float grit=texture2D(grain,p*.014).r;
   float schist=texture2D(grain,(p+seam*.26)*vec2(.003,.0084)).r;
   float dark=smoothstep(.33,.66,.53*vein+.32*seam+.15*schist);
   albedo*=.46+.17*seam+.48*dark+.23*schist+.18*(grit-.5);
   vec3 normal=normalize(cross(dFdx(cliff),dFdy(cliff)));
   float ledge=max(0.,normal.y);
   float fissure=(seam-.5)*.46+(vein-.5)*.74+(schist-.5)*.27+(grit-.5)*.16;
   float frost=smoothstep(.44,.73,ledge+fissure+.13*dark);
   albedo*=.76+.41*abs(dot(normal,vec3(.53,.69,-.48)));
   vec3 coat=mix(vec3(.426,.568,.734),vec3(.749,.824,.945),ledge);
   vec3 shadow=vec3(.119,.174,.269);
   float key=clamp(dot(normal,vec3(-.84,.56,-.23))+.21*vein,0.,1.);
   vec3 granite=mix(shadow,vec3(.531,.457,.417),key)*(.62+.61*dark+.25*grit);
   granite*=.75+.38*seam+.23*schist;
   coat+=arcAir.w*vec3(.29,.193,.068)*key;
   albedo=mix(mix(albedo,granite,arcAir.w*.82),coat+.087*fissure,frost);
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
 float cap=smoothstep(.255,.54,tt.g+.095*(c.b-.7)+.049*tc.y);
 float sideLight=smoothstep(-.33,.37,-side);
 float top=smoothstep(.012,.79,tc.y);
 float rim=smoothstep(.11,.47,abs(side))*smoothstep(.05,.6,tc.y+.26);
 vec3 needles=mix(vec3(.017,.048,.063),vec3(.133,.293,.26),smoothstep(.074,.4,tt.g));
 vec3 frost=mix(vec3(.32,.466,.61),vec3(.931,.969,.976),sideLight*.56+.44*top);
 vec3 spruce=mix(needles*(.56+.49*sideLight),frost,cap);
 tint=mix(tint,spruce*(.61+.43*c.b),arcAir.w+.37*arcAir.x);
 tint*=.57+.47*top+.18*cap;
 tint+=mix(vec3(.03,.063,.107),vec3(.45,.201,.057),arcAir.x)*rim*(.4+.6*cap)*(1.-1.36*side);
 tint+=vec3(1.,.823,.526)*arcAir.w*sideLight*rim*(.16+.27*cap);
 // Snow-loaded tips glow against the sun. Leave the trunk and lee side cool.
 tint+=vec3(.195,.098,.022)*arcAir.w*sideLight*cap*top;
 tint*=1.-.11*(1.-sideLight)*arcAir.w;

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
  float light=.067+.255*arcAir.w+.179*arcAir.x;
  float a=texture2D(pic,tc).a*light*(1.-smoothstep(23.,83.,dist))*(1.-.63*arcAir.z);
  gl_FragColor=vec4(.107,.212,.4,a);
 }`,{pic:pineImg},{transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});
function pineShadows(trees,group,wild){
 const shade=new Batch(),v=trees.pos;
 let last=-Infinity;
 for(let i=0;i<v.length;i+=12){
  const x=(v[i]+v[i+3])*.5,d=-(v[i+2]+v[i+5])*.5,h=v[i+7]-v[i+1];
  const shift=wild?mountainX(d):0;
  if(wild&&fanOf(d))continue;
  const start=shift+centerAt(d)-halfAt(d),end=x+Math.min(32,h*1.71);
  if(x>start+1||end<start+1||abs(d-last)<4.5||abs(v[i+1]-heightAt(d))>2.2)continue;
  if(wild&&features.some(f=>f.chasm&&d>f.d-6&&d<f.d+f.chasm+6))continue;
  last=d;
  const u=trees.uv[i/12*8],r=Math.min(5,h*.22);
  const span=j=>{
   const a=Math.max(x,shift+centerAt(j)-halfAt(j)),b=Math.min(end,shift+centerAt(j)+halfAt(j));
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
// Keep 80 m sections and the 28 m lamp rhythm aligned. Only the
// GPU sees this short depth range. The simulation always uses metres.
const depthBase=d=>d>=8960?(Math.floor(d/4480)-1)*4480:0;
class Batch{
 // Three composes modelView in doubles. Move absolute metres onto the
 // node BEFORE converting the vertex buffer to single precision.
 static anchor(node,points,road){
  if(points[2]<-4096&&road!==false){
   const x=Math.trunc(points[0]/128)*128,y=Math.trunc(points[1]/128)*128;
   const z=road?-depthBase(-points[2]):Math.trunc(points[2]/128)*128;
   for(let i=0;i<points.length;i+=3){
    points[i]-=x;points[i+1]-=y;points[i+2]-=z;
    if(road)road[i/3*4]-=x
   }
   node.position.set(x,y,z)
  }
  attr(node.geometry,'position',points,3);return node
 }
 constructor(){this.pos=[];this.rgb=[];this.uv=[];this.idx=[]}
 q(a,b,c,d,t,u=0,k=1,bottom=0,top=1){
  let off=this.pos.length/3;this.pos.push(...a,...b,...c,...d);this.uv.push(u,bottom,k,bottom,k,top,u,top);this.rgb.push(...t,...t,...t,...t);
  this.idx.push(off,off+1,off+2,off,off+2,off+3);
 }
 box(x,y,z,w,h,b,c,material=0){
  const l=x-w/2,r=x+w/2,n=z+b/2,f=z-b/2,t=y+h;
  let a=[l,y,n],j=[r,y,n],k=[r,t,n],m=[l,t,n],a2=[l,y,f],j2=[r,y,f],k2=[r,t,f],m2=[l,t,f];
  this.q(a,j,k,m,c);this.q(j,j2,k2,k,dim(c,.77));this.q(a,a2,m2,m,dim(c,.85));this.q(m,k,k2,m2,dim(c,1.21));this.q(a2,j2,k2,m2,c);this.q(a,j,j2,a2,dim(c,.64));
  if(material)for(let i=this.uv.length-48;i<this.uv.length;i+=2)this.uv[i]=material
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
  let g=new T.BufferGeometry();attr(g,'tint',this.rgb,3);attr(g,'uv',this.uv,2);g.setIndex(this.idx);
  let mesh=Batch.anchor(new T.Mesh(g,mat),this.pos);group.add(mesh);return mesh;
 }
}
const chunks=[],snowWhite=col(0xd5e9ff),white=[1,1,1],navy=col(0x0b2437),steel=col(0x33516c),amber=col(0xffaf60);let mint=col(0x68faff);
// Fill the gap between groomed snow and the tall canopy. Each clump has
// a stable location and shape, independent of camera, quality and particles.
function treeLine(b,trees,x,y,d,side,key){
 const tag=Math.imul(key+101,0x45d9f3b)>>>0;
 const lean=((tag>>>7)%23-11)*.008,variant=tag>>>30;
 if((tag&7)<5){
  // Pairs of young firs grow in the shelter of a taller one. Deeper
  // branches are slightly darker than the tips facing the open piste.
  const count=1+((tag>>>26)%3);
  for(let j=0;j<count;j++){
   const h=1.24+((tag>>>(3*j))%25)*.181,r=h*(.28+.027*j);
   const X=x+.86*side*j,z=-d+(j===1?-1.34:j*1.15),Y=y-.29+.14*j;
   const u=((j+variant)%4)*.25;
   for(let n=0;n<2;n++){
    const a=.21*key+n*1.57,l=r*Math.cos(a),v=r*Math.sin(a);
    trees.q([X-l,Y,z+v],[X+l,Y,z-v],[X+l+lean*h,Y+h,z-v],[X-l+lean*h,Y+h,z+v],
     n?[.75,.927,.96]:[.65,.776,.84],u+.002,u+.248)
   }
  }
 }
 if(tag%3===0||variant===2){
  // A partly buried, snow-capped granite outcrop.
  const r=.68+(tag%18)*.063,H=r*(.63+variant*.12),stone=col(0x344960);
  const point=(i,f,v)=>{
   const a=i*TWO/6+.037*key,h=1+.16*Math.cos(2*a+key);
   return [x+side*(.57+f*h*r*Math.sin(a)),y+H*(v+.11*Math.sin(a*3+key)),-d+1.63+f*r*Math.cos(a)]
  };
  for(let i=0;i<6;i++){
   const a=point(i,.71,.57),m=point(i+1,.71,.57);
   b.q(point(i,1,-.73),point(i+1,1,-.73),m,a,stone,-1,-1);
   b.q(a,m,point(i+1,.41,.93),point(i,.41,.93),dim(snowWhite,.85+.07*Math.sin(i)),-2,-2)
  }
  b.q(point(0,.41,.93),point(1,.41,.93),point(2,.41,.93),point(3,.41,.93),snowWhite,-2,-2);
  b.q(point(3,.41,.93),point(4,.41,.93),point(5,.41,.93),point(0,.41,.93),snowWhite,-2,-2)
 }else if(variant!==3){
  // A few exposed twigs above the wind crust, never on the riding line.
  for(let i=-2;i<=2;i++){
   const t=i*.21+.04*variant,X=x+side*.25,Z=-d+t*.4;
   const mid=[X+t,y+.33+.09*variant,Z+t],tip=[X+t*1.43,y+.62+.126*variant-.24*abs(i),Z+1.21*t];
   b.tube([X,y-.23,Z],mid,.046,steel,true);
   b.tube(mid,tip,.026,col(0x674948));
   b.tube(mid,[X+t+.22,mid[1]+.11,Z+t],.028,snowWhite)
  }
 }
}
// Built once per streamed section. A single batch carries timber, window
// panes, snow lips, masonry and the rest of the local scenery.
function chalet(main,emit,x,y,z,w,side,h,lit){
 const half=w*.5,top=y+h,peak=top+1.47+.1*w,door=x-side*w*.366;
 const wood=col(0x643d30),timber=col(0x352836),trim=col(0x915942),stone=col(0x46536a);
 const cap=col(0xe4efff),under=col(0x29374c);
 const frame=(a,b,width=.13,c=timber)=>main.tube(a,b,width,c,true);
 const beam=(off,lift,deep)=>[x+off,y+lift,z+deep];
 // A deep stone foundation follows the fall of the hill.
 main.box(x,y-2.45,z,w+.19,3.06,7.15,stone,-6);
 main.box(x,y+.57,z,w,h-.58,7,wood,-3);
 main.box(x,y+2.43,z,w+.12,.15,7.14,timber);
 main.box(x,top-.3,z,w+.48,.27,7.63,under);
 const chim=x+side*w*.295;
 main.box(chim,top+.2,z-1.7,.72,peak-top+1.06,.69,stone,-6);
 main.box(chim,peak+1.16,z-1.7,.92,.14,.94,under);
 main.box(chim,peak+1.3,z-1.7,.88,.13,.88,cap);
 for(const s of [-1,1]){
  const edge=x+s*(half+1),front=z+4.5,back=z-4.5;
  const roof=(dy,co,tx=0)=>main.q([edge,top-.17+dy,front],[edge,top-.17+dy,back],[x,peak+dy,back],[x,peak+dy,front],co,tx,tx);
  roof(-.22,timber);roof(.12,dim(cap,s>0?.77:.98),-5);
  main.box(edge,top-.39,z,.13,.24,9.03,trim);
  main.box(edge,top-.16,z,.18,.135,9.05,snowWhite);
  for(const j of [-1,1]){
   const depth=z+j*3.51;
   main.q([x+s*half,top-.19,depth],[x,peak-.23,depth],[x,top-.27,depth],[x+s*half,top-.27,depth],wood,-3,-3);
   frame([edge,top-.31,z+j*4.5],[x,peak-.11,z+j*4.5],.28,trim);
   frame([edge,top-.08,z+j*4.51],[x,peak+.11,z+j*4.51],.19,snowWhite);
   main.box(x+s*(half-.09),y+.48,z+j*3.55,.19,h-.45,.29,timber);
  }
  const loft=z+3.54;
  main.q([x+s*w*.234,top+.06,loft],[x+s*.1,top+.06,loft],[x+s*.1,peak-.63,loft],[x+s*w*.234,top+.29,loft],col(0xffb353),-4.4,-3.6);
  frame([x+s*half,top-.25,z+3.59],[x,peak-.25,z+3.59],.155,timber);
  frame(beam(s*half,h-1.31,3.66),beam(s*(half+.82),h-.26,3.66),.15,trim);
 }
 // Recessed warm glazing, drawn in one quad per opening. The mullions
 // disappear at a distance to keep the chalet lights from shimmering.
 for(let floor=0;floor<2;floor++)for(let i=-2;i<=2;i++){
  const on=lit[floor*5+i+2],g=on?col(i%2?0xffc174:0xffdb8f):col(0x527194);
  const xx=x+w*.183*i,yy=y+.79+floor*1.99,ww=w*.063,zh=z+1.29*i,X=x-side*(half+.025);
  const high=yy+1.24;
  if(floor||i!==-side*2){
   main.q([xx-ww,yy,z+3.53],[xx+ww,yy,z+3.53],[xx+ww,high,z+3.53],[xx-ww,high,z+3.53],g,-4.4,-3.6);
   main.q([xx-ww-.07,yy-.055,z+3.51],[xx+ww+.07,yy-.055,z+3.51],[xx+ww+.07,yy-.044,z+3.74],[xx-ww-.07,yy-.044,z+3.74],snowWhite)
  }
  main.q([X,yy,zh-.47],[X,yy,zh+.47],[X,high,zh+.47],[X,high,zh-.47],dim(g,.93),-4.4,-3.6);
  if(on){
   emit(xx,yy+.57,z+3.6,2.58,[.56,.22,.059]);
   if(i%2===0)emit(X-side*.05,yy+.59,zh,2.12,[.55,.224,.056])
  }
 }
 // Recess the entrance under the gallery and join it to the bank.
 main.box(door,y+.08,z+3.56,1.32,2.25,.145,timber);
 main.box(door,y+.1,z+3.65,1.08,2.08,.08,trim,-3);
 main.q([door-.41,y+.95,z+3.71],[door+.41,y+.95,z+3.71],[door+.41,y+2.1,z+3.71],[door-.41,y+2.1,z+3.71],amber,-4.4,-3.6);
 main.box(door+.41,y+.77,z+3.73,.078,.22,.095,amber);
 main.box(door,y-.45,z+4.07,1.89,.61,1.3,timber);
 main.box(door,y+.12,z+4.07,1.89,.087,1.3,snowWhite);
 for(const j of [-1,1]){
  const xx=door+j*.87;
  frame([xx,y-.22,z+4.54],[xx,y+1.14,z+4.54],.09,trim);
  frame([xx,y+1.14,z+4.54],[xx,y+.27,z+6.41],.089,timber)
 }
 for(let i=0;i<5;i++){
  const zz=z+4.81+i*.376;
  main.box(door,y-1.56,zz,1.82,1.55-.201*i,.4,timber);
  main.box(door,y-.055-.201*i,zz,1.88,.086,.415,cap)
 }
 // Wraparound deck. Open rails let the interior show through in parallax.
 for(const run of [false,true]){
  const len=run?8:w+.52,axis=run?half+1.15:4.64;
  const point=(t,up,extra=0)=>run?[x-side*(axis+extra),y+up,z+t]:[x+t,y+up,z+axis+extra];
  const r=len*.5;
  frame(point(-r,2.42,-.55),point(r,2.42,-.55),.12,trim);
  main.q(point(-r,2.48),point(r,2.48),point(r,2.48,-1.18),point(-r,2.48,-1.18),wood,-3,-3);
  for(const up of [2.43,2.77,3.27,3.34])frame(point(-r,up),point(r,up),up===2.43?.2:.067,up===3.34?cap:timber);
  for(let j=0;j<=8;j++)frame(point(-r+j*len/8,j%4?2.46:-1.35),point(-r+j*len/8,3.32),j%4?.062:.149,trim);
 }
}
// Faceted circular gallery with a tapered shaft and an enclosed lantern.
function harbourLight(b,emit,x,y,z){
 const n=14,paint=col(0xc93926),rail=col(0x25354a);
 const at=(r,v,i)=>[x+r*Math.sin(TWO*i/n),y+v,z+r*Math.cos(TWO*i/n)];
 const ring=(lo,hi,r1,r2,c,tex=0)=>{
  for(let i=0;i<n;i++){
   const light=.69+.32*Math.cos(TWO*(i+.5)/n+.83);
   b.q(at(r1,lo,i),at(r1,lo,i+1),at(r2,hi,i+1),at(r2,hi,i),dim(c,tex===-4.4?1:light),tex,tex===-4.4?-3.6:tex)
  }
 };
 ring(-2,1,2.94,2.56,steel,-6);
 for(let j=0;j<5;j++)ring(1+j*2.6,3.6+j*2.6,2.51-j*.211,2.30-j*.211,j%2?paint:snowWhite);
 ring(13.5,14,1.43,2.14,rail);ring(14,14.16,2.19,2.19,snowWhite);
 ring(14.16,14.58,1.34,1.31,rail);
 ring(14.58,16.6,1.29,1.29,col(0xffcf69),-4.4);
 for(let i=0;i<n;i++){
  b.tube(at(2.07,14.16,i),at(2.07,15.17,i),.072,rail,true);
  b.tube(at(2.07,15.17,i),at(2.07,15.17,i+1),.086,rail,true);
  b.tube(at(1.32,14.44,i),at(1.32,16.71,i),.098,rail,true)
 }
 ring(16.59,16.81,1.67,1.67,rail);
 ring(16.8,17.93,1.77,.16,paint);ring(17.64,18.03,.61,.12,snowWhite);
 b.tube(at(0,17.92,0),at(0,18.88,0),.116,rail,true);
 for(let i=0;i<4;i++){
  const r=2.38-i*.426,a=2+i*2.63;
  b.q([x-.28,y+a,z+r],[x+.28,y+a,z+r],[x+.28,y+a+1.1,z+r-.056],[x-.28,y+a+1.1,z+r-.056],rail)
 }
 emit(x,y+15.51,z+1.46,12,[1,.75,.26])
}
function cableCar(b,x,y,z){
 const claret=col(0xbb303a),rim=col(0x152437),glass=col(0x6a94a6);
 const hull=[[-.94,1],[.94,1],[1.38,.58],[1.38,-.58],[.94,-1],[-.94,-1],[-1.38,-.58],[-1.38,.58]];
 const p=(i,h,k=1)=>[x+hull[i%8][0]*k,y+h,z+hull[i%8][1]*k];
 for(let i=0;i<8;i++){
  const shell=(a,k,c,r,t,tx=0)=>b.q(p(i,a,k),p(i+1,a,k),p(i+1,c,r),p(i,c,r),dim(t,.82+.16*Math.cos(i*.78)),tx,tx);
  shell(-3.38,.8,-3.26,.96,rim);shell(-3.26,.96,-2.77,1,claret);
  shell(-2.77,1,-2.71,1,snowWhite);shell(-2.71,1,-1.34,.91,glass,-7);
  shell(-1.34,.91,-1.19,.93,claret);shell(-1.19,.93,-1.07,.84,snowWhite);
  b.tube(p(i,-2.8,1.007),p(i,-1.32,.92),.079,rim,true);
  if(i%2===0){
   const x1=p(i,-2.71),x2=p(i+1,-2.71);
   b.tube([(x1[0]+x2[0])*.5,y-2.71,(x1[2]+x2[2])*.5],[x+(x1[0]+x2[0]-2*x)*.455,y-1.32,z+(x1[2]+x2[2]-2*z)*.455],.041,rim,true)
  }
  b.q(p(i,-3.38,.8),p(i+1,-3.38,.8),[x,y-3.38,z],[x,y-3.38,z],rim);
  b.q(p(i,-1.07,.84),p(i+1,-1.07,.84),[x,y-1.07,z],[x,y-1.07,z],snowWhite);
 }
 b.box(x,y-1.15,z,.126,1.15,.13,steel);
 b.box(x,y-.14,z,.24,.31,1.03,rim)
}

// The two sides of a chute rise on different beats. The apron and every
// ledge are sampled in world metres, so neighbouring streamed sections meet.
function snowSpur(b,from,to,side,wild){
 const stone=col(0x48566b),cap=col(0xb6cce2),shade=col(0x293d54);
 const profile=d=>{
  const edge=centerAt(d)+side*halfAt(d),y=heightAt(d);
  const arc=(mid,w)=>smooth(w,.14*w,abs(d-mid));
  const seam=wild?smooth(0,33,abs(d-trailSeam(d))):1;
  const phase=d+side*21+(wild?0:mapID*43);
  let lift=wild?(side<0?7*arc(62,29)+13*arc(168,47)+17*arc(259,46):
    12*arc(110,42)+9*arc(192,34)+17*arc(278,42)):0;
  if(!wild||d>360){
   const spur=soft(.16+.71*Math.sin(phase*.046)+.27*Math.sin(phase*.103));
   lift=(wild?14:10)*spur*seam;
   if(wild&&lift){
    const i=journeyStage(d),p=d-expeditionAt(Math.floor(i/6));
    // Fade out before crossings and rest valleys rather than cutting
    // through a rock wall when the next 20 m patch changes biome.
    const q=sunsetMetre(d);
    lift*=smooth(6,42,abs(d-trailSeam(d)))*smooth(117,153,abs(p-69))*smooth(223,258,abs(q-1507))
   }
  }
  if(lift<=.03)return null;
  const r=Math.sin(phase*.68)+.61*Math.sin(phase*1.83)+.28*Math.cos(phase*3.43);
  const f=Math.sin(phase*.24)+.59*Math.cos(phase*.56);
  const e=smooth(0,5,lift),out=1.3+.55*r+.45*f;
  const top=lift*(.89+.15*f)+1.05*e*r;
  const at=(x,h)=>[edge+side*x,y-1.2+h,-d];
  return [at(.41,-.21),at(2.8+.74*out,.87+.21*lift+.24*r),
   at(3.6+.67*out,.51*top),at(5.48+1.12*out,.60*top+.27*e),
   at(5.21+1.03*out,.88*top),at(6.17+1.2*out,top+.77*e),
   at(9.4+.96*f,top+e*(1.25+.33*r)),at(17+f,.14*lift-1)]
 };
 let a=profile(from);
 for(let d=from+2;d<=to;d+=2){
  const c=profile(d);
  if(!a||!c){a=c;continue}
  for(let j=1;j<c.length;j++){
   const covered=j===1||j===3||j>=6;
   const tint=covered?cap:j===4?shade:stone;
   const light=.86+.114*Math.sin(d*.182+j*.87)+.057*Math.sin(d*1.59+side);
   b.q(a[j-1],a[j],c[j],c[j-1],dim(tint,light),covered?-2:-1,covered?-2:-1)
  }
  a=c
 }
}
// A long shoulder drops away from the first takeoff. Open the sight line to
// the basin at the same rate as the snow, before the spruce close back in.
const basinOpening=d=>smooth(267,305,d)*smooth(431,357,d);
// Continuous striated rock on the uphill side. On the exposed side the snow
// drops into a second valley, with a distant broken ridgeline and village lights.
function rockFace(b,trees,from,to,edge,side,open,emit){
 const rock=col(0x314968),ice=col(0xa4c9e9),dusk=col(0x233b5b);
 const profile=d=>{
  const x=edge(d),y=heightAt(d),v=1.7*Math.sin(.21*d)+.9*Math.cos(.39*d),h=18+6*Math.sin(d/18)+v;
  const blend=courseStyle==='adventure'?smooth(0,54,abs(d-trailSeam(d))):1;
  const pt=(off,lift)=>[x+side*off,y+lift*blend,-d];
  if(!open){
   const fiss=.57*Math.sin(.63*d)+.45*Math.sin(.86*d+side),drift=Math.sin(d*.082+3*side);
   const shelf=4+1.24*v+fiss+1.64*drift;
   return [pt(-.05,-.04),pt(2.7+.58*fiss,2+.61*fiss),pt(3.23+.4*v+.32*fiss,Math.max(2.5,shelf)),
    pt(4.75+.57*v,.63*h+1.06*fiss),pt(6.3+.66*fiss,.63*h+.58+fiss),
    pt(7.59+.84*v+.7*fiss,h+fiss),pt(10.6+drift,h+2.38+fiss),pt(24,28)]
  }
  const az=side*(109+11*Math.sin(.032*d)),top=y-8+28*Math.sin(.017*d)+11*Math.sin(.052*d)+v;
  return [pt(-.03,-.02),pt(6+v,-32),pt(21,-78),pt(52,-106),[az-side*12,top-17+v,-d],[az,top,-d],[az+side*58,top-36,-d]]
 };
 let a=profile(from);
 const interval=open?4:2;
 for(let d=from+interval;d<=to;d+=interval){
  const c=profile(d);
  for(let i=1;i<c.length;i++){
   const snow=open?i===5||i===6:i===1||i===7;
   const tone=snow?ice:open?dusk:rock;
   // Preserve the old random stream for all subsequent landmarks.
   const w=(open||d%4===0&&i<=5)?.82+.18*rand():.86+.08*Math.sin(i*31+d*1.7);
   b.q(a[i-1],a[i],c[i],c[i-1],dim(tone,w),-1,-1)
  }
  if(open){
   const x=edge(d)+side*(37+8*Math.sin(d/38));
   if(rand()<.78)emit(x,heightAt(d)-77,-d,3,[1,.58,.26])
  }else if(d%8===0){
   const [x,y,z]=c[6],k=Math.floor(rand()*4),h=5+rand()*9,r=h*.24;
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
   harbourLight(b,emit,p,y,z)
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
const wildSky=[6,5,7,4,3,0,1,5,0,3,7,4],wildLight=[[.984,1.,1.028],[1.06,1.06,1.04],[.97,.9,1.08],[1.1,.98,1.02],[.94,1.09,1.04],[1,1,1],[1.11,1.03,.97],[1.04,1.06,1.09],[.82,1.04,1.18],[1.02,1.06,1.08],[.87,1.04,1.14],[.94,.97,1.13]];
function trailSky(d){
 const air=skyWeather(d);
 farPeaks.rotation.y=.055*Math.sin(d*.00067);
 mountainAir[0]=air.sunset;mountainAir[1]=air.dusk;mountainAir[2]=air.mist;mountainAir[3]=air.day;
 const u=sky.material.uniforms,seam=scenerySeam(d);

 const a=trailLand(seam-1),b=trailLand(seam),t=smooth(-106,92,d-seam);
 u.resort.value=wildSky[t>=1?b:a];u.dayNext.value=wildSky[b];
 u.dayMix.value=t>=1||a===b?0:t;
 if(vistaSince==null)return;
 const first=u.previousVista.value===skyImg;
 const fade=smooth(0,first?.75:4.2,clockT-vistaSince);
 if(first)u.horizon.value=.88*fade;else u.vistaMix.value=fade;
 if(fade>=1)settleVista(u)
}
// Each terrain chunk is baked in mountain coordinates. At draw time subtract
// only the rider's origin. Props, photo mode and rewind use the same chart.
function fanOf(d){
 const z=forkMetre(d);
 return z>forkChoice&&z<=forkChoice+forkRun?z:0
}
function mountainGroup(parent,d){
 const shift=matchType==='adventure'?mountainX(d):0;
 if(!shift)return parent;
 const node=new T.Group();node.position.x=shift;parent.add(node);return node
}
function makeSection(from,to){
 let group=new T.Group(),main=new Batch(),trees=new Batch(),net=new Batch(),brand=new Batch(),ends=new Batch(),shops=new Batch();
 let lights=[],radiance=[],scl=[];const emit=(x,y,z,w,co)=>{lights.push(x,y,z);radiance.push(...co);scl.push(w)};
 let grid=new T.BufferGeometry(),pos=[],spec=[],tints=[],idx=[];
 const wild=courseStyle==='adventure';
 const edges=(wild||course.ridge)?[-1,0,1]:[-110,-57,-26,-13,-6,-3,-1,0,1,3,6,13,26,57,110];
 for(let j=from;j<=to;j++){
  let ctr=centerAt(j),hw=halfAt(j),base=heightAt(j);
  const shift=wild?mountainX(j):0;
  const ravine=wild&&features.find(f=>f.chasm&&j>f.d&&j<=f.d+f.chasm);
  const event=wild&&expedition(j),river=event?.type===1&&event.p>=29&&event.p<=135;
  const drift=features.find(f=>f.kind==='powder'&&abs(f.d-j)<=36);
  // Bake light into the snow in world space. The next slope is visible
  // ahead, and the old one keeps its colour when looking back.
  const seam=wild?scenerySeam(j):0,t=smooth(-88,76,j-seam);
  const fromLight=wild?wildLight[trailLand(seam-1)]:wildLight[5],toLight=wild?wildLight[trailLand(seam)]:fromLight;
  const red=mix(fromLight[0],toLight[0],t),green=mix(fromLight[1],toLight[1],t),blue=mix(fromLight[2],toLight[2],t);
  const z=wild?legAt(j):j%sector,biome=wild?trailLand(j):0;
  const weather=wild?stretch(journeyStage(j)).storm:0;
  const glaze=wild?naturalIce(j):0;
  const freshSnow=weather===4||wild&&stretch(journeyStage(j)).place===10;
  const frozenLake=glaze===2;
  const cover=glaze?-1:
   freshSnow?hw*smooth(0,55,z)*smooth(340,268,z):
   wild&&wildPowder(j)?hw*smooth(0,18,z-(biome===1||biome===7?109:127))*smooth(23,0,legStart(journeyStage(j)+1)-j):drift?drift.r*smooth(36,33,abs(drift.d-j)):0;
  for(let k=0;k<edges.length;k++){
    tints.push(red,green,blue);
    let u=edges[k],x=ctr+(Math.abs(u)>=1?sg(u)*(hw+(abs(u)-1)):0),y=base+smooth(1,6,abs(u))*(.86+.28*Math.sin(j*.19))+.037*Math.max(0,abs(u)-5);
    if(wild&&!u)x=river?-4.5:forking(j)?2:x;
    const voidBelow=ravine&&(!ravine.branch||k===2)||river&&event.p>29&&k===2;
    let a=pos.length/3,b=a-edges.length;
    pos.push(x+shift,y,-j);spec.push(ctr+shift,hw,frozenLake?-5:drift?.off||0,cover);
    if(k&&j>from&&!voidBelow&&!(wild&&fanOf(j)))idx.push(b-1,a-1,a,b-1,a,b)
  }
 }
 if(wild)splitSnow(from,to,pos,spec,tints,idx);
 const sheetMesh=Batch.anchor(new T.Mesh(grid,snowMat),pos,wild?spec:false);attr(grid,'specs',spec,4);attr(grid,'snowLight',tints,3);grid.setIndex(idx);group.add(sheetMesh);
 if(wild){
  wildBanks(main,trees,from,to,emit,group);
  // A familiar departure point before the valley turns wild. No objects
  // or collisions inside the skiable width and no calls to course RNG.
  if(from===0){
   const d=42,x=centerAt(d)+halfAt(d)+7.1,y=heightAt(d)+1.46;
   chalet(main,emit,x,y,-d,9.22,1,5.4,[true,true,false,true,false,false,true,true,true,true]);
   const p=x-5.82;
   main.box(p,y-.8,-d+6,.135,4.16,.135,steel);
   main.box(p,y+2.64,-d+6,.39,.65,.39,amber);
   main.box(p,y+3.29,-d+6,.57,.19,.57,navy);
   emit(p,y+2.95,-d+6,4.25,[1,.57,.18])
  }
 }
 else buildResort();
 function buildResort(){
 const region=sectorOf(mapID),backcountry=course.zone===2;
 districtArt(main,from,to,emit);
 for(let side of [-1,1]){
  const edgeX=d=>centerAt(d)+side*halfAt(d);
  const cliff=course.ridge?.side===side;
  if(course.ridge)rockFace(main,trees,from,to,edgeX,side,cliff,emit);
  else if(backcountry)snowSpur(main,from,to,side,false);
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
  if(!course.ridge&&![3,6,9,12,15].includes(region)){
   for(let j=from+9;j<to;j+=16){
    const d=j+4*Math.sin(j*.93+side),u=3.76+.83*Math.cos(j*.65);
    if(!region&&side>0&&d>course.len*.55||region===7&&side<0)continue;
    const y=heightAt(d)+smooth(0,5,u)*(.86+.28*Math.sin(d*.19));
    treeLine(main,trees,edgeX(d)+side*u,y,d,side,j*side+mapID)
   }
  }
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
  const height=4.82+rand()*1.24,lit=Array.from({length:10},()=>rand()>.24);
  chalet(main,emit,x,y,z,w,side,height,lit)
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
     cableCar(main,a,b,c);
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
 if(wild){
  projectSlope(main.pos,from,to);projectSlope(trees.pos,from,to);projectSlope(lights,from,to,3);
  divideMountain(main,trees,from,to,emit)
 }
 pineShadows(trees,group,wild);
 main.build(geoMat,group);trees.build(pineMat,group);net.build(netMat,group);brand.build(logoMat,group);ends.build(endMat,group);shops.build(midMat,group);
 let gl=new T.BufferGeometry();attr(gl,'tint',radiance,3);attr(gl,'scale',scl,1);
 group.add(Batch.anchor(new T.Points(gl,glowMat),lights));scene.add(group);chunks.push({from,to:wild?to+103:to,group})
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
   if(courseStyle==='adventure')seed=snowHash(sectionStart,534);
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
  // Sections ahead of a fork were built for the approach. Forget only
  // those meshes and their animation handles when the skier commits.
  if(Number.isFinite(terrainDirtyFrom)){
   const cut=terrainDirtyFrom;
   while(chunks.length&&chunks[chunks.length-1].from>=cut)releaseSection(chunks.pop());
   for(let i=wildlife.length-1;i>=0;i--)if(wildlife[i].f.d>=cut)wildlife.splice(i,1);
   sectionStart=Math.min(cut,sectionStart);terrainDirtyFrom=Infinity
  }
  trailSky(d);
  // A 20 s replay can span 520 m at full speed. Keep its camera buffer
  // through the last frame so rewind and a second export still see snow.
  const oldest=clip.length?atPose(0).d:d;
  const keepFrom=Math.min(d-430,oldest-25);
  while(chunks[0]?.to<keepFrom)releaseSection(chunks.shift());
  while(wildlife[0]?.f.d<d-540)wildlife.shift();
  let i=0;
  for(const f of features)if(f.kind==='ice'&&f.d>d-23){
   snowMat.uniforms[i?'frostB':'frostA'].value.set(f.d-depthBase(d),f.off,0);if(++i===2)break
  }
  if(i<2)snowMat.uniforms.frostB.value.set(-500,0,0);
  if(!i)snowMat.uniforms.frostA.value.set(-500,0,0)
 }
 const far=d+(lowQuality?(scouting?160:155):225);
 // Include a spare segment while moving, and handle jumps to distant
 // checkpoints or seeks before submitting the new camera view.
 buildThrough(far+(scouting||d>0?80:0));
 const origin=courseStyle==='adventure'?mountainX(d):0;
 for(const ch of chunks){
  ch.group.visible=ch.from<far&&ch.to>d-(scouting?50:44);
  if(ch.group.visible&&courseStyle==='adventure')ch.group.position.x=-origin
 }
}
function rebuild(whole=false,opening=false,resumeAt){
 terrainDirtyFrom=Infinity;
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
 snowMat.uniforms.backcountry.value=courseStyle==='adventure'?1:course.zone===2?.94:course.zone===1?.34:0;
 chunks.length=0;sectionMap=mapID;sectionStart=-80;sectionSeed=11191+mapID*17;mint=col(course.tint||[0x68faff,0xffdc8a,0xff9729][mapID]);
 sky.material.uniforms.resort.value=snowMat.uniforms.palette.value=courseStyle==='adventure'?0:skiTheme(mapID);snowMat.uniforms.theme.value=mapID;
 // A quiet valley can have no features at all before the bridge.
 if(resumeAt!=null)sectionStart=Math.max(-80,Math.floor(resumeAt/80)*80-80);
 else if(courseStyle==='adventure'&&features.length)sectionStart=Math.max(-80,Math.floor(features[0].d/80)*80-80);
 // The stationary mobile camera sees only up to 155 m. Build the spare
 // section with the first movement, keeping the same seeded sequence.
 const ahead=opening&&lowQuality?235:305;
 buildThrough(whole&&Number.isFinite(TOTAL)?TOTAL+140:sectionStart+ahead)
}
