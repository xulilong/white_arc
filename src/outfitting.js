// Bind in jacket coordinates (right, up, back), in metres from the pelvis.
// Four points on the non-stretch back panel survive arm swings and ski retargeting.
// Calibrate on each actual bind mesh, so the tiny start-up mesh has the same fit.
function packAngle(){return (alpineMode?-Math.PI-.04:-Math.PI+.05)*leadSign}
function backFrame(coords,scale,indices){
 readPins(coords,scale,indices);
 pinY.subVectors(pinB,pinA).normalize();
 pinZ.crossVectors(pinX.subVectors(pinD,pinC),pinY).normalize();
 pinX.crossVectors(pinY,pinZ);
 return pinBasis.makeBasis(pinX,pinY,pinZ).setPosition(pinA)
}
function mountPack(pack,coords,scale,look){
 const anchors=bodyPins(),ref=keyframes[4];
 const fitted=look.avatar==='woman';
 if(!anchors.back){
  const r=new V(.33755,.00424,-.9413),u=new V(-.15009,.98744,-.04937),z=new V().crossVectors(r,u);
  const bind=new T.Matrix4().makeBasis(r,u,z).setPosition(.115,.9,-.034);
  const point=(x,y,d)=>{
   const q=new V(x,y,d).applyMatrix4(bind);
   return anchors.pick(1,q.x,q.y,q.z)
  };
  anchors.back=[point(0,.152,.183),point(0,.372,.187),point(-.146,.31,.124),point(.146,.31,.124)];
  anchors.fit=[false,true].map(female=>{
   const frame=female&&ref.alternate||ref.original;
   const rest=bind.clone().setPosition(.115,female?.867:.9,-.034);
   if(female)rest.scale(new V(.891,.951,.869));
   return backFrame(frame,1/14000,anchors.back).clone().invert().multiply(rest)
  })
 }
 pack.matrixAutoUpdate=false;
 pack.matrix.copy(backFrame(coords,scale,anchors.back)).multiply(anchors.fit[+fitted]);
 pack.matrixWorldNeedsUpdate=true
}

// Bake the layers, webbing and hardware into one indexed mesh per design.
// The last channel of the dye is the sheen, from ripstop nylon to metal.
let alpineFabric;
function kitMesh(item){
 const pos=[],dye=[],idx=[];
 function vert(v,c){
  pos.push(v.x,v.y,v.z);dye.push(...c)
 }
 function join(first,n){
  for(let i=0;i<n;i++){
   const a=first+i,b=first+(i+1)%n;
   idx.push(a,a+n,b,b,a+n,b+n)
  }
 }
 // Rounded horizontal sections. Top and bottom bevels keep the lid distinct
 // even at chase-camera distance.
 function loft(rows,c,power=.54,n=16){
  const f=v=>Math.sign(v)*Math.pow(Math.abs(v),power);
  let j=0;
  for(const [y,w,d,z,x=0] of rows){
   const start=pos.length/3;
   for(let i=0;i<n;i++){
    const a=i*2*Math.PI/n;
    vert(new V(x+w*f(Math.cos(a)),y,z+d*f(Math.sin(a))),c)
   }
   if(j++)join(start-n,n);
   if(j===1||j===rows.length)for(let i=1;i<n-1;i++){
    if(j===1)idx.push(start,start+i,start+i+1);
    else idx.push(start,start+i+1,start+i)
   }
  }
 }
 function pocket(x,y,z,w,h,d,c,b=.22,n=12){
  loft([[-1,.76],[-1+b,.99],[.18,1],[1-b,.98],[1,.76]].map(([v,s])=>[y+h*v,w*s,d*s,z,x]),c,.44,n)
 }
 // A single continuous rail with mitred bends. Flatten the cross section for straps.
 function rail(path,w,c,t=w,face=[0,0,1]){
  const n=t===w?7:8,guide=new V(...face),a=path.map(q=>new V(...q));
  for(let j=0;j<a.length;j++){
   const up=new V().subVectors(a[Math.min(j+1,a.length-1)],a[Math.max(0,j-1)]).normalize();
   const side=new V().crossVectors(up,guide);
   if(side.lengthSq()<.0001)side.crossVectors(up,new V(0,1,0));
   side.normalize();
   const dep=new V().crossVectors(side,up);
   const start=pos.length/3;
   for(let i=0;i<n;i++){
    const f=(i+.5)*Math.PI*2/n;
    const round=v=>t===w?v:Math.sign(v)*Math.pow(Math.abs(v),.285);
    vert(a[j].clone().addScaledVector(side,w*round(Math.cos(f))).addScaledVector(dep,t*round(Math.sin(f))),c)
   }
   if(j)join(start-n,n);
   if(!j||j===a.length-1)for(let i=1;i<n-1;i++){
    if(!j)idx.push(start,start+i,start+i+1);
    else idx.push(start,start+i+1,start+i)
   }
  }
 }
 const color=(hex,k=.07)=>[...gearRGB(hex),k],ink=color('#101b29'),rubber=color('#202d40'),slate=color('#445870'),
  alloy=color('#91aabb',.85),silver=color('#e1f3f7',.72),ice=color('#54f1df',.5),amber=color('#ff9b38',.45),
  main=color(item.color),trim=color(item.accent,.26),id=item.id;
 if(item.key==='cover'){
  // These devices use the helmet basis (back, up, across). A short saddle
  // is sunk into the helmet shell, leaving the goggles completely exposed.
  if(id===7){
   pocket(-.026,.172,0,.056,.014,.051,ink);
   pocket(-.026,.186,0,.034,.009,.037,slate);
   pocket(-.028,.201,0,.014,.017,.026,rubber);
   rail([[-.029,.199,-.034],[-.029,.199,.034]],.008,alloy,.008,[0,1,0]);
   pocket(-.031,.245,0,.027,.038,.052,ink);
   pocket(-.032,.247,0,.028,.034,.049,main);
   pocket(-.059,.247,-.021,.004,.019,.021,rubber);
   for(const [x,r,c] of [[-.062,.024,ink],[-.069,.020,alloy],[-.073,.017,ink],[-.076,.013,trim],[-.078,.01,color('#11537f',.83)]])
    rail([[x+.004,.252,.02],[x-.004,.252,.02]],r,c);
   pocket(-.085,.257,.015,.002,.004,.004,silver);
   pocket(-.002,.246,0,.003,.026,.041,ink);
   pocket(.002,.246,0,.002,.021,.035,color('#21667c',.6));
   pocket(.005,.257,.023,.002,.005,.006,color('#ff4839',.9));
   pocket(-.033,.284,.025,.009,.003,.01,trim)
  }else{
   const band=[];
   for(let i=0;i<=32;i++){
    const t=i*Math.PI/16;
    band.push([.008+.136*Math.cos(t),.102-.004*Math.cos(t),.118*Math.sin(t)])
   }
   rail(band,.005,ink,.014,[0,1,0]);
   rail(band,.006,main,.004,[0,1,0]);
   pocket(-.125,.115,0,.016,.031,.064,rubber);
   pocket(-.14,.115,0,.015,.028,.058,main);
   for(const side of [-1,1])for(const [x,r,c] of [[-.154,.021,ink],[-.16,.016,alloy],[-.167,.013,trim],[-.171,.009,silver]])
    rail([[x+.004,.115,.027*side],[x-.004,.115,.027*side]],r,c)
  }
 }else{
  const light=id===2,night=id===3,post=id===4,camp=id===5,high=id===6;
  const h=light?.392:camp||high?.482:post?.412:.446;
  const w=light?.14:post?.185:.167,d=light?.067:high||camp?.109:.088,z=.159+d;
  const front=z+d,edge=high?amber:trim;
  // Padded suspension plate, reinforced base, tapered body and lid.
  pocket(0,.247,.176,w*.94,.191,.043,ink);
  loft([[.048,w*.72,d*.69,z],[.072,w*.95,d*.93,z],[.114,w,d,z],
    [.23,w*.98,d,z+.006],[h-.068,w,.95*d,z+.007],[h-.022,w*.88,d*.83,z],[h,w*.65,d*.56,z]],main);
  loft([[.035,w*.69,d*.63,z],[.05,w*.91,d*.92,z],[.084,w*1.015,d*1.03,z],[.096,w*1.01,d*1.04,z]],ink);
  rail([[-.046,h-.024,z-.026],[-.045,h+.016,z-.028],[-.029,h+.035,z-.032],[.028,h+.035,z-.032],[.045,h+.016,z-.028],[.046,h-.024,z-.026]],.012,rubber,.006);
  for(const s of [-1,1]){
   // Webbing comes over the shoulder and meets the jacket's fitted straps.
   rail([[s*.107,h-.1,.236],[s*.113,.453,.19],[s*.124,.532,.121],[s*.136,.572,.045],[s*.125,.567,-.059],[s*.113,.519,-.117],[s*.105,.471,-.16]],.012,ink,.031,[1,0,0]);
   const x=w*s;
   rail([[x*.64,.089,front-.007],[x*.7,.24,front],[x*.74,h-.085,front-.012],[x*.51,h-.022,front-.032],[x*.33,h-.009,z+.027]],.006,ink);
   rail([[x*.65,.105,front-.004],[x*.7,.236,front+.003],[x*.75,h-.086,front-.008]],.0029,trim);
   // Gusseted side sleeve with a flask on the right and two compression bands.
   if(!light&&!post){
    if(s===1){
     loft([[.154,.032,.037,z,x],[.29,.032,.036,z,x],[.307,.022,.026,z,x],[.319,.021,.021,z,x]],slate,1,12);
     rail([[x,.306,z],[x,.337,z]],.023,edge);
     rail([[x,.334,z],[x,.342,z]],.019,ink)
    }
    pocket(x*.922,.165,z,.045,.08,.066,rubber);
    pocket(x*.929,.233,z,.046,.01,.067,ink)
   }
   for(const y of [.131,h-.111]){
    const outer=w+(!light&&!post?(y<.2?.035:.008):.003);
    rail([[s*w*.77,y,.165],[s*outer,y,z-.034],[s*outer,y,z+.032],[x*.9,y,front-.022],[x*.57,y-.016,front+.012]],.012,ink,.004,[0,1,0]);
    pocket(x*.74,y-.01,front-.004,.018,.016,.009,slate);
    pocket(x*.74,y-.01,front+.005,.009,.011,.004,edge)
   }
  }
  if(post||camp){
   // Roll top and twin cinch buckles. The camping pack carries a ribbed mat.
   const t=h-.05;
   pocket(0,t-.01,front-.016,w*.97,.065,.033,post?trim:main);
   rail([[-w-.008,h-.005,z+.036],[w+.008,h-.005,z+.036]],.034,post?main:ink);
   if(camp){
    rail([[-.219,h+.021,z],[.219,h+.021,z]],.058,trim);
    for(const s of [-1,1]){
     rail([[s*.119,h+.021,z],[s*.15,h+.021,z]],.061,ink);
     for(const [k,r,c] of [[.221,.048,rubber],[.223,.036,trim],[.225,.023,ink]])rail([[s*.218,h+.021,z],[s*k,h+.021,z]],r,c)
    }
   }
   pocket(0,.167,front+.012,w*.8,.071,.027,post?main:rubber);
   for(const s of [-1,1]){
    const x=s*.094;
    rail([[x,.193,front+.042],[x,t-.08,front+.034],[x,t,front+.028],[x,h+.015,z+.068]],.016,ink,.005);
    pocket(x,t-.066,front+.036,.022,.024,.009,slate);pocket(x,t-.063,front+.046,.014,.011,.003,silver)
   }
  }else{
   // A lighter aerodynamic shell or an independent shovel pocket.
   const face=front+.041;
   loft([[.085,.085,.013,front-.005],[.117,w*.72,.027,front+.004],[.218,w*.75,.037,front+.005],
    [h-.128,w*.708,.034,front+.005],[h-.09,w*.56,.013,front]],night?slate:main);
   rail([[-w*.72,.155,front+.01],[-w*.66,h-.126,front+.022],[0,h-.088,front+.026],[w*.66,h-.126,front+.022],[w*.72,.15,front+.011]],.006,ink);
   pocket(0,h-.052,front-.021,w*.76,.04,.022,light?trim:rubber);
   if(id>=7){
    const at=(x,y)=>[x,.226+y,face+.015];
    if(id===7){
     pocket(0,.23,face,.091,.057,.009,trim);
     rail([at(-.089,.056),at(0,-.007),at(.089,.056)],.008,ink);
     pocket(0,.225,face+.014,.018,.018,.008,main)
    }else if(id===8){
     for(let j=-1;j<=1;j++)rail([at(j*.057-.051,-.036),at(j*.057,.047-.027*Math.abs(j)),at(j*.057+.051,-.036)],.008,trim);
     rail([at(-.102,-.048),at(.102,-.048)],.006,trim)
    }else{
     const star=Array.from({length:9},(_,i)=>at(Math.cos(i*Math.PI/4)*(i%2?.023:.088),Math.sin(i*Math.PI/4)*(i%2?.023:.088)));
     rail(star,.009,trim);pocket(0,.226,face+.013,.013,.013,.007,silver)
    }
   }else if(light||night){
    for(const s of [-1,1]){
     rail([[s*.012,.117,face-.012],[s*.074,.221,face],[s*.084,h-.126,face-.006]],.013,trim,.004);
     rail([[s*.018,.148,face],[s*.044,.224,face+.003]],.004,silver)
    }
    rail([[0,.114,face-.007],[0,.224,face+.006],[0,h-.119,face]],.006,ink)
   }else{
    for(const s of [-1,1]){
     const cord=[[s*.084,.145,face-.006],[-s*.085,.211,face+.006],[s*.09,.27,face+.002]];
     rail(cord,.006,ink);
     for(const [x,y,z] of cord)pocket(x,y,z,.009,.014,.008,edge)
    }
    pocket(0,.209,face+.008,.018,.019,.008,ink);
    pocket(0,.209,face+.016,.01,.006,.003,silver);
    rail([[-.064,.121,face-.012],[.064,.121,face-.012]],.007,slate)
   }
  }
  // Dark patch with a split S in the team colours, visible from behind.
  const y=h-.052,f=front+(post||camp?.02:.002);
  pocket(0,y,f,.044,.031,.006,ink);
  rail([[.024,y+.021,f+.008],[-.006,y+.017,f+.008],[-.017,y+.009,f+.008],[-.009,y+.003,f+.008],[.002,y,f+.008]],.005,silver,.002);
  rail([[-.023,y-.021,f+.008],[.009,y-.016,f+.008],[.018,y-.009,f+.008],[.009,y-.002,f+.008],[-.002,y+.001,f+.008]],.005,ice,.002);
  if(night||high){
   const x=-w-.017;
   rail([[x,.076,z+.046],[x,.417,z+.054],[x+.013,.481,z+.04]],.011,alloy);
   rail([[x,.1,z+.047],[x,.211,z+.049]],.014,edge);
   rail([[x-.051,.45,z+.04],[x,.48,z+.04],[x+.073,.478,z+.04]],.013,slate,.009);
   for(const y of [.13,.329])pocket(x,y,z+.054,.018,.013,.018,ink)
  }
  if(high){
   for(const v of [.185,.394])rail([[.037,v,front+.027],[.059,v,front+.071],[.152,v,front+.071],[.158,v,front]],.014,ink,.005);
  }
  if(high)for(let i=0;i<3;i++){
   const cord=[];
   for(let j=0;j<=22;j++){
    const angle=j*2*Math.PI/22;
    cord.push([.09+.052*Math.cos(angle)+i*.009,.29+.132*Math.sin(angle),front+.044+i*.003])
   }
   rail(cord,.007,amber)
  }
 }
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.BufferAttribute(new Float32Array(pos),3));
 geo.setAttribute('clothDye',new T.BufferAttribute(new Float32Array(dye),4));
 geo.setIndex(idx);geo.computeVertexNormals();
 if(!alpineFabric)alpineFabric=shader(`
  attribute vec4 clothDye;varying vec4 fabric;varying vec3 face;varying vec3 grain;
  void main(){fabric=clothDye;face=normalMatrix*normal;grain=position;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,`
  varying vec4 fabric;varying vec3 face;varying vec3 grain;uniform vec4 arcAir;
  void main(){
   vec3 n=normalize(face);float rim=pow(1.-abs(n.z),3.);
   vec3 sun=normalize(vec3(-.54,.77,.41));float light=max(0.,dot(n,sun));
   float glint=pow(max(0.,dot(n,normalize(sun+vec3(0.,0.,1.)))),16.);
   vec3 key=mix(vec3(.26,.35,.47),vec3(.74,.38,.15),arcAir.x);
   vec3 c=fabric.rgb*(.71+.24*n.y+.19*n.z+light*key);
   float fade=1.-smoothstep(.002,.009,length(fwidth(grain)));
   c*=1.+fade*.048*sin(1260.*grain.x)*cos(1060.*(grain.y+grain.z));
   c+=rim*(.22+.27*fabric.a)*key+glint*fabric.a*vec3(.7,.84,.99);
   gl_FragColor=vec4(c*(1.-arcAir.y*.09),1.);
  }`,{});
 return new T.Mesh(geo,alpineFabric)
}
