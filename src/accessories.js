// Keep attachment points on the same material vertices through pose blends and LOD swaps.
let pins=null;
function bodyPins(){
 if(pins?.gear===gearBytes)return pins;
 const p=keyframes[4].original;
 function pick(region,x,y,z){
  let best=Infinity,index=0;
  for(let i=0;i<count;i++){
   if(gearBytes[i]!==region)continue;
   const j=i*3,d=(p[j]/14000-x)**2+(p[j+1]/14000-y)**2+(p[j+2]/14000-z)**2;
   if(d<best){best=d;index=j}
  }
  return index
 }
 // Region 8 stores the lens coordinates in the colour stream on every LOD.
 // Find the actual rim, independent of the neutral pose, gaze and vertex order.
 const lens=keyframes[4].c,head=[];
 for(let i=0;i<count;i++){
  if(gearBytes[i]!==8)continue;
  const j=i*3,u=lens[j],v=lens[j+1];
  // The fast-start model drops the two low colour bits.
  if(Math.abs(u-127)<=3&&(!v||v>=252))head[v?0:1]=j;
  if(v>=252&&(!u||u>=252))head[u?3:2]=j
 }
 pins={gear:gearBytes,pick,head,cheek:gearBytes.indexOf(7)*3+2,hip:[pick(1,.33,.84,.042),pick(1,.24,1.20,.04),pick(1,.25,.88,-.19),pick(1,.24,.88,.19)]};
 return pins
}
const charmBall=new T.SphereGeometry(1,14,10),charmPeak=new T.ConeGeometry(1,2,12),charmCache=new Map(),clothMats=new Map();
// A single fitted shell, open across the goggles, with a rolled edge and low nape.
let hoodShell;
function helmetCover(){
 if(hoodShell)return hoodShell;
 const positions=[],triangles=[],sides=48;
 const rows=[[0,1],[.13,1],[.25,1],[.37,1],[.49,1],[.61,1],[.73,1],[.85,1],
  [.91,1],[.93,.994],[.95,1.014],[.98,1.014],[1,1],[1,.94],[.98,.916]];
 for(const [row,[t,r]] of rows.entries())for(let i=0;i<sides;i++){
  const az=i*2*Math.PI/sides,front=Math.cos(az),side=Math.sin(az);
  const rim=-.055+(.143-.017*side*side)*smooth(-.46,.1,front);
  const polar=t*Math.acos((rim-.033)/.161),radius=r*Math.sin(polar);
  positions.push(.008-.174*radius*front,.033+.161*r*Math.cos(polar),.151*radius*side);
  if(row){
   const a=(row-1)*sides+i,b=(row-1)*sides+(i+1)%sides;
   if(row>1)triangles.push(a,a+sides,b);
   triangles.push(b,a+sides,b+sides)
  }
 }
 hoodShell=new T.BufferGeometry();
 hoodShell.setAttribute('position',new T.BufferAttribute(new Float32Array(positions),3));
 hoodShell.setIndex(triangles);hoodShell.computeVertexNormals();
 return hoodShell
}
// Bake rigid components once. Ears, embroidery and shell then cost a single draw.
function sewCover(root){
 const pos=[],norm=[],index=[],dye=[];
 for(const piece of root.children){
  piece.updateMatrix();
  const geo=piece.geometry.clone().applyMatrix4(piece.matrix),offset=pos.length/3;
  const rgb=piece.material.uniforms.dye.value;
  const {position,normal}=geo.attributes;
  pos.push(...position.array);norm.push(...normal.array);
  for(const i of geo.index.array)index.push(offset+i);
  for(let i=0;i<position.count;i++)dye.push(rgb.x,rgb.y,rgb.z)
 }
 const geo=new T.BufferGeometry();
 for(const [name,values] of [['position',pos],['normal',norm],['cloth',dye]])
  geo.setAttribute(name,new T.BufferAttribute(new Float32Array(values),3));
 geo.setIndex(index);
 root.clear();root.add(new T.Mesh(geo,plushMat(null)))
}
function plushMat(color){
 if(!clothMats.has(color))clothMats.set(color,shader(`
  varying vec3 n;varying vec3 pigment;${color?'uniform vec3 dye;':'attribute vec3 cloth;'}
  void main(){pigment=${color?'dye':'cloth'};n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  `varying vec3 n;varying vec3 pigment;
  void main(){vec3 a=normalize(n);float l=.73+.32*dot(a,vec3(-.48,.76,.4));
   gl_FragColor=vec4(pigment*l+vec3(.09,.12,.17)*pow(1.-abs(a.z),3.),1.);}`,color?{dye:new V(...gearRGB(color))}:{}));
 return clothMats.get(color)
}
function charm(g){
 if(charmCache.has(g.code))return charmCache.get(g.code).clone();
 const root=new T.Group(),c=g.color,a=g.accent,ink='#192a43';
 function part(color,x,y,z,w,h,d,tilt=0,geo=charmBall){
  const m=new T.Mesh(geo,plushMat(color));
  m.position.set(x,y,z);m.scale.set(w,h,d);m.rotation.x=tilt;root.add(m);return m
 }
 if(g.key==='pack'||g.key==='cover'&&g.id>=7){
  root.add(kitMesh(g))
 }else if(g.key==='pad'){
  const penguin=g.id===5;
  part(c,.021,-.035,0,.078,.167,.154);
  part(a,.071,-.037,0,.048,.132,.131);
  if(!penguin){
   part(c,.092,-.038,0,.044,.116,.114);
   part('#ecffd3',.133,-.037,0,.007,.044,.045);
   for(let i=0;i<6;i++){
    const phi=i*Math.PI/3;
    part(a,.122,-.037+.077*Math.sin(phi),.076*Math.cos(phi),.006,.027,.026)
   }
  }
  part(c,.053,.118,0,.082,.083,.093);
  for(const side of [-1,1]){
   part(c,.024,.032,side*.154,.043,.046,.083,side*.44);
   part(penguin?'#ffb342':c,.04,-.165,side*.095,.047,.06,.05,-side*.5);
   part(ink,.125,.128,side*.034,.011,.016,.012);
   part('#ffffff',.134,.134,side*.034,.004,.005,.005)
  }
  part(penguin?'#ffa338':ink,.133,.095,0,.009,.006,.021)
 }else if(g.key==='cover'){
  part(c,0,0,0,1,1,1,0,helmetCover());
  if(g.id===5){
   for(let i=0;i<4;i++){
    const angle=-.48+i*.49;
    part(a,.008+.174*Math.sin(angle),.033+.167*Math.cos(angle),0,.038,.052,.033,0,charmPeak).rotation.z=-angle
   }
  }else for(const side of [-1,1]){
   const rabbit=g.id===2,cat=g.id===3||g.id===6,ear=g.id===4?a:c;
   const h=rabbit?.104:g.id===6?.065:cat?.053:.045,tilt=side*(rabbit?.34:cat?.19:.26);
   const y=rabbit?.214:cat?.191:.166,z=side*(cat?.087:.1),geo=cat?charmPeak:charmBall;
   part(ear,-.009,y,z,.04,h,cat?.06:.049,tilt,geo);
   if(g.id!==4)part(a,cat?-.034:-.044,y-.004,z,.01,h*.7,cat?.036:.027,tilt,geo).rotation.z=cat?-.28:0
  }
  for(const side of [-1,1]){
   const panda=g.id===4;
   if(panda)part(ink,-.124,.12,side*.045,.017,.03,.033,side*.46).rotation.z=-.44;
   if(g.id===6)part(a,-.141,.106,side*.021,.01,.014,.029,side*.32).rotation.z=-.28;
   part(panda?'#0b1527':ink,panda?-.14:-.13,.126,side*.045,.009,.013,.01);
   part('#ffffff',panda?-.148:-.138,.13,side*.045,.0035,.0035,.0035)
  }
  part(g.id===3?a:ink,-.151,.106,0,.009,.008,.014);
  sewCover(root)
 }else{
  // Each strip bends in its own local frame as the rider picks up speed.
  for(const side of [-1,1]){
   const geo=new T.PlaneGeometry(1,1,12,1);
   const mat=shader(`uniform float t;uniform float wind;uniform float side;varying float edge;
    void main(){float u=uv.x;edge=uv.y;
    vec3 q=vec3(.115+.47*u,.02+.045*position.y-.22*u*(1.-wind)+(.028+.04*wind)*sin(12.*u-t*6.+side)*u,
     side*(.055+.091*u)+.22*u*wind+.035*u*cos(9.*u-t*4.));
    gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);}`,
    `uniform vec3 dye;varying float edge;void main(){gl_FragColor=vec4(mix(dye,vec3(.95),.65*step(.88,edge)),1.);}`,
    {dye:new V(...gearRGB(side<0?c:a)),t:0,wind:0,side});
   const strip=new T.Mesh(geo,mat);strip.frustumCulled=false;root.add(strip)
  }
 }
 charmCache.set(g.code,root);return root.clone()
}
const pinA=new V(),pinB=new V(),pinC=new V(),pinD=new V(),pinX=new V(),pinY=new V(),pinZ=new V(),pinBasis=new T.Matrix4();
const headFit=new V(.936,.942,.936),attachments=new WeakMap();
function readPins(coords,scale,indices){
 pinA.fromArray(coords,indices[0]).multiplyScalar(scale);pinB.fromArray(coords,indices[1]).multiplyScalar(scale);
 pinC.fromArray(coords,indices[2]).multiplyScalar(scale);pinD.fromArray(coords,indices[3]).multiplyScalar(scale)
}
// Invert the four landmarks from the goggle surface in scripts/rider/rig.h.
function headFrame(coords,scale){
 readPins(coords,scale,bodyPins().head);
 pinY.subVectors(pinA,pinB).multiplyScalar(1/.095);
 pinZ.subVectors(pinC,pinD).multiplyScalar(1/(.29*Math.sin(1.19)));
 pinX.addVectors(pinC,pinD).multiplyScalar(.5).sub(pinA).addScaledVector(pinY,.016)
  .multiplyScalar(1/(.15*(1-Math.cos(1.19))));
 pinA.addScaledVector(pinX,.161).addScaledVector(pinY,-.073);
 pinBasis.makeBasis(pinX,pinY,pinZ).setPosition(pinA)
}
// A vertex blend between opposite stances can almost flatten a helmet.
// Use the blended centre and gaze, but rotate the intact head in one piece.
const headTransform=new T.Matrix4(),headPoint=new V();
function steadyHead(v){
 const rest=keyframes[4],size=rest.p===rest.alternate?.92:.953;
 headFrame(v,1);
 pinY.normalize();pinZ.crossVectors(pinX,pinY).normalize();pinX.crossVectors(pinY,pinZ);
 headTransform.makeBasis(pinX.multiplyScalar(size),pinY.multiplyScalar(size),pinZ.multiplyScalar(size)).setPosition(pinA);
 headFrame(rest.p,1/14000);
 headTransform.multiply(pinBasis.invert());
 for(let j=headBegin;j<headEnd;j+=3)headPoint.fromArray(rest.p,j).multiplyScalar(1/14000).applyMatrix4(headTransform).toArray(v,j)
}
function dressExtras(body,look,coords,scale,speed){
 const last=attachments.get(body);
 const band=body.material?.uniforms?.webbing;
 if(band){
  headFrame(coords,scale);
  pinBasis.scale(headFit);
  fitPortrait(body,look,speed);
  const pack=look.pack&&getPiece('pack',look.pack);
  if(pack){
   if(!pack.webbing)pack.webbing=new V(...gearRGB(pack.accent));
   band.value.copy(pack.webbing)
  }else band.value.set(0,0,0)
 }
 if(!last&&!look.pad&&!look.ribbon&&!look.cover&&!look.pack)return;
 // A nibble per slot. Changing a helmet must never alias another ribbon or pack.
 const ids=(look.pad|0)|((look.ribbon|0)<<4)|((look.cover|0)<<8)|((look.pack|0)<<12);
 let parts=last?.parts;
 if(ids!==last?.ids){
  if(parts)for(const child of Object.values(parts))body.remove(child);
  parts={};
  for(const k of extras){
   const g=getPiece(k,look[k]);if(!g)continue;
   parts[k]=charm(g);body.add(parts[k])
  }
  if(ids===0){attachments.delete(body);return}
  attachments.set(body,{ids,parts})
 }
 if(parts.pack)mountPack(parts.pack,coords,scale,look);
 if(parts.pad){
  readPins(coords,scale,bodyPins().hip);pinY.subVectors(pinB,pinA).normalize();pinZ.subVectors(pinD,pinC).normalize();
  pinX.crossVectors(pinY,pinZ).normalize();pinZ.crossVectors(pinX,pinY);
  parts.pad.position.copy(pinA);if(parts.pack)parts.pad.position.addScaledVector(pinY,-.052).addScaledVector(pinX,.025);
  parts.pad.quaternion.setFromRotationMatrix(pinBasis.makeBasis(pinX,pinY,pinZ))
 }
 if(parts.cover||parts.ribbon){
  headFrame(coords,scale);if(band)pinBasis.scale(headFit);
  for(const k of ['cover','ribbon'])if(parts[k]){
   parts[k].matrixAutoUpdate=false;parts[k].matrix.copy(pinBasis);parts[k].matrixWorldNeedsUpdate=true
  }
  if(parts.ribbon)for(const mesh of parts.ribbon.children){
   mesh.material.uniforms.t.value=clockT;mesh.material.uniforms.wind.value=Math.min(1,(speed||0)/15)
  }
 }
}
function accessoryArt({key,id,color:c,accent:a}){
 const ellipse=(x,y,w,h,f)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+h+'" fill="'+f+'"/>';
 const ink='#11243b';
 let art='';
 if(key==='pack'){
  const roll=id===4||id===5,thin=id===2||id===3;
  const box=(x,y,w,h,r,f)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'"/>';
  const stroke=(d,f,w)=>'<path d="'+d+'" fill="none" stroke="'+f+'" stroke-width="'+w+'" stroke-linejoin="round"/>';
  art=stroke('M42 16V7H58V16M30 26H21V55H28M70 26H79V55H72','#7996ac',4)
   +box(23,11,54,63,13,ink)+box(25,10,50,60,13,c)+box(24,38,52,29,8,'#061d343d')
   +box(30,25,40,40,9,c)+stroke('M27 25L30 60M73 25L70 60','#0c223a',3)
   +stroke('M34 33L50 27L66 33M37 60H63',ink,2);
  if(roll)art+=box(24,12,52,21,5,id===4?a:c)+box(20,8,60,10,5,id===5?a:c)+stroke('M34 7V49M66 7V49',ink,5)+stroke('M30 37H38M62 37H70','#f8faf7',4);
  else if(thin)art+=stroke('M34 31L44 53L50 60L56 53L66 31',a,6)+stroke('M50 28V58',ink,2);
  else art+=stroke('M36 34L64 45L36 56M64 34L36 45L64 56',ink,2.6)+stroke('M33 33H39M61 33H67M33 56H39M61 56H67',id===6?'#ffdf76':a,4);
  if(id===6)art+=stroke('M58 48Q47 25 59 24Q71 25 62 48Z','#ffd671',4);
  art+=box(41,14,18,11,2,ink)+stroke('M55 16L46 18L54 21L45 23','#abfff3',1.9)
 }else if(key==='cover'&&id>=7){
  art=ellipse(50,50,31,21,ink)+ellipse(50,46,31,20,'#66839e')+ellipse(50,53,32,14,ink)+ellipse(50,52,28,9,'#32b9d5');
  if(id===7)art+='<path d="M40 32V22H60V32Z" fill="'+ink+'"/><rect x="27" y="3" width="46" height="25" rx="5" fill="'+c+'" stroke="#8aa7bb" stroke-width="2"/>'+ellipse(59,15,9,9,ink)+ellipse(59,15,6,6,a)+ellipse(59,15,3,3,ink)+ellipse(35,10,2,2,'#fe6f4e');
  else art+='<rect x="28" y="18" width="44" height="23" rx="5" fill="'+c+'"/>'+[40,60].map(x=>ellipse(x,29,9,9,ink)+ellipse(x,29,6,6,a)).join('')
 }else if(key==='pad'){
  for(const x of [23,77])art+=ellipse(x,37,12,8,c)+ellipse(50+(x-50)*.61,64,9,9,id===5?'#ffb442':c);
  art+=ellipse(50,44,27,27,c)+ellipse(50,44,22,23,a);
  if(id!==5){
   art+=ellipse(50,44,19,20,c)+ellipse(50,44,8,8,'#e5ffd3');
   for(let i=0;i<6;i++)art+=ellipse(50+14*Math.cos(i*1.047),44+14*Math.sin(i*1.047),4,4,a)
  }
  art+=ellipse(50,16,17,14,c)+ellipse(44,14,2,3,ink)+ellipse(56,14,2,3,ink)+ellipse(50,21,4,1.5,id===5?'#ffb142':ink)
 }else if(key==='ribbon'){
  for(const [j,tone] of [a,c].entries())art+='<path fill="'+tone+'" d="M17 16 Q33 42 51 '+(22+j*14)+' T94 '+(40+j*25)+' L79 '+(36+j*23)+' L83 '+(47+j*24)+' Q71 '+(30+j*22)+' 53 '+(38+j*13)+' T17 16Z"/>';
  art+=ellipse(18,20,8,8,a)
 }else{
  for(const x of [29,71]){
   if(id===3||id===6)art+='<path d="M'+(x-11)+' 29l9 -24 14 22Z" fill="'+c+'" stroke="'+a+'" stroke-width="2"/>';
   else if(id!==5)art+=ellipse(x,19,10,id===2?18:11,id===4?a:c)+ellipse(x,18,5,id===2?12:6,a)
  }
  if(id===5)art+='<path d="M25 24L35 6L47 21L53 4L65 23L73 11L79 35Z" fill="'+a+'"/>';
  art+=ellipse(50,43,32,29,c)+ellipse(50,52,27,15,ink)+ellipse(50,47,23,7,'#739dc5')+ellipse(39,29,id===4?7:3,id===4?6:4,ink)+ellipse(61,29,id===4?7:3,id===4?6:4,ink)+ellipse(50,34,4,2,a)
 }
 return artSVG('0 0 100 80',art,'kitArt')
}
