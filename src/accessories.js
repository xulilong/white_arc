// Keep attachment points on the same material vertices through pose blends and LOD swaps.
let pins=null;
function bodyPins(){
 if(pins?.geometry===riderGeo)return pins;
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
 pins={geometry:riderGeo,hip:[pick(1,.33,.84,.042),pick(1,.24,1.20,.04),pick(1,.25,.88,-.19),pick(1,.24,.88,.19)],
  // Shell poles define up. Lens and rear strap centres follow the head turn.
  head:[pick(4,-.0165,1.809,-.0814),pick(4,-.0031,1.544,-.0589),pick(5,-.069,1.644,-.232),pick(5,.043,1.687,.072)]};
 return pins
}
const charmBall=new T.SphereGeometry(1,14,10),charmPeak=new T.ConeGeometry(1,2,12),charmCache=new Map(),clothMats=new Map();
function plushMat(color){
 if(!clothMats.has(color))clothMats.set(color,shader(`
  varying vec3 n;
  void main(){n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  `varying vec3 n;uniform vec3 dye;
  void main(){vec3 a=normalize(n);float l=.73+.32*dot(a,vec3(-.48,.76,.4));
   gl_FragColor=vec4(dye*l+vec3(.09,.12,.17)*pow(1.-abs(a.z),3.),1.);}`,{dye:new V(...gearRGB(color))}));
 return clothMats.get(color)
}
function charm(g){
 if(charmCache.has(g.code))return charmCache.get(g.code).clone();
 const root=new T.Group(),c=g.color,a=g.accent,ink='#192a43';
 function part(color,x,y,z,w,h,d,tilt=0,geo=charmBall){
  const m=new T.Mesh(geo,plushMat(color));
  m.position.set(x,y,z);m.scale.set(w,h,d);m.rotation.x=tilt;root.add(m);return m
 }
 if(g.key==='pad'&&g.id===6){
  part(c,.072,.302,0,.123,.246,.177);
  part(a,.151,.225,0,.065,.123,.149);
  part(c,.171,.231,0,.057,.096,.134);
  part(a,.083,.487,0,.107,.065,.169);
  for(const side of [-1,1]){
   part(a,.181,.332,side*.089,.017,.162,.017);
   part('#fce7a1',.193,.356,side*.089,.016,.025,.02)
  }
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
  part(c,-.002,.046,0,.173,.129,.169);
  part(c,.077,.004,0,.112,.128,.144);
  if(g.id===5){
   for(let i=0;i<4;i++)part(a,-.069+i*.073,.19-i*i*.006,0,.041,.055,.033,0,charmPeak).rotation.z=-i*.21
  }else for(const side of [-1,1]){
   const rabbit=g.id===2,cat=g.id===3||g.id===6,ear=g.id===4?a:c;
   const h=rabbit?.125:g.id===6?.094:cat?.062:.057;
   part(ear,.014,.146+(rabbit?.052:0),side*.105,.04,h,.05,side*(rabbit?.33:.24),cat?charmPeak:charmBall);
   if(g.id!==4)part(a,-.02,.153+(rabbit?.052:0),side*.105,.012,h*.68,.026,side*.29,cat?charmPeak:charmBall)
  }
  for(const side of [-1,1]){
   if(g.id===4)part(ink,-.128,.108,side*.052,.021,.035,.04,side*.39);
   part(g.id===4?'#ffffff':ink,-.149,.112,side*.05,.011,.016,.012)
  }
  part(g.id===3?a:ink,-.165,.093,0,.01,.009,.017)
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
const attachments=new WeakMap();
function dressExtras(body,look,coords,scale,speed){
 const last=attachments.get(body);
 if(!last&&!look.pad&&!look.ribbon&&!look.cover)return;
 const ids=(look.pad||0)*49+(look.ribbon||0)*7+(look.cover||0);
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
 const {hip,head}=bodyPins();
 function read(indices){
  pinA.fromArray(coords,indices[0]).multiplyScalar(scale);pinB.fromArray(coords,indices[1]).multiplyScalar(scale);
  pinC.fromArray(coords,indices[2]).multiplyScalar(scale);pinD.fromArray(coords,indices[3]).multiplyScalar(scale)
 }
 if(parts.pad){
  read(hip);pinY.subVectors(pinB,pinA).normalize();pinZ.subVectors(pinD,pinC).normalize();
  pinX.crossVectors(pinY,pinZ).normalize();pinZ.crossVectors(pinX,pinY);
  parts.pad.position.copy(pinA);parts.pad.quaternion.setFromRotationMatrix(pinBasis.makeBasis(pinX,pinY,pinZ))
 }
 if(parts.cover||parts.ribbon){
  read(head);pinX.subVectors(pinD,pinC).normalize();pinY.subVectors(pinA,pinB).normalize();
  pinZ.crossVectors(pinX,pinY).normalize();pinY.crossVectors(pinZ,pinX);
  pinBasis.makeBasis(pinX,pinY,pinZ);
  for(const k of ['cover','ribbon'])if(parts[k]){
   parts[k].position.copy(pinA).addScaledVector(pinY,-.145);
   parts[k].quaternion.setFromRotationMatrix(pinBasis)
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
 if(key==='pad'&&id===6){
  art='<rect x="28" y="10" width="44" height="61" rx="14" fill="'+c+'"/><path d="M31 24H69M39 10V68M61 10V68" stroke="'+a+'" stroke-width="5"/><rect x="34" y="38" width="32" height="25" rx="6" fill="'+a+'"/><path d="M41 54L48 44L53 50L56 47L61 54Z" fill="#fff"/>'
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
