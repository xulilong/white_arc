// Static safety furniture is batched with the surrounding 80 m of trail.
// Dynamic pieces live as long as the surrounding section.
function oval(part,x,y,z,a,h,w,tilt,color){
 const coord=(u,v)=>{
  const p=a*Math.cos(v)*Math.cos(u),q=h*Math.sin(v);
  return [x+p*Math.cos(tilt)-q*Math.sin(tilt),y+p*Math.sin(tilt)+q*Math.cos(tilt),z+w*Math.cos(v)*Math.sin(u)]
 };
 for(let j=-3;j<3;j++)for(let i=0;i<9;i++){
  const t=i*TWO/9,t1=(i+1)*TWO/9,v=j*PI/6,v1=(j+1)*PI/6;
  part.q(coord(t,v),coord(t1,v),coord(t1,v1),coord(t,v1),dim(color,.81+.19*Math.sin(v)+.09*Math.sin(t)))
 }
}
// Connect elliptical cross-sections with shared vertices. Longitudinal
// profiles let the joints, fur markings and fabric hems follow the anatomy.
function profileMesh(b,axis,rows,tone,N=12,material=-9){
 let last=-1;
 for(const [x,y,z,u,v,colour=tone] of rows){
  const first=b.pos.length/3;
  for(let i=0;i<N;i++){
   const a=i*TWO/N,c=Math.cos(a),s=Math.sin(a);
   if(axis===0)b.pos.push(x,y+u*c,z+v*s);
   else if(axis===1)b.pos.push(x+u*c,y,z+v*s);
   else b.pos.push(x+u*c,y+v*s,z);
   const light=axis===0?.78+.29*c-.09*s:axis===1?.83-.145*c-.087*s:.84+.22*s-.12*c;
   const colr=axis===0&&c<-.4?dim(colour,.84):colour;
   b.rgb.push(colr[0]*light,colr[1]*light,colr[2]*light);b.uv.push(material,i/N);
   const j=(i+1)%N;
   if(last>=0)b.idx.push(last+i,last+j,first+j,last+i,first+j,first+i)
  }
  last=first
 }
}
function joint(b,a,e,r0,r1,tone,n=8,crease=false){
 const [x,y,z]=e.map((q,i)=>q-a[i]),length=Math.hypot(x,y,z)||1;
 const perp=Math.hypot(x,y),u=perp<.0001?1:y/perp,v=perp<.0001?0:-x/perp;
 const tx=-v*z/length,ty=u*z/length,tz=(v*x-u*y)/length;
 const row=crease?[[-.06,.41],[.04,.94],[.26,1.04],[.58,.97],[.63,.91],[.68,1.04],[.91,1],[1,.91],[1.03,.4]]:
  [[-.035,.26],[.03,.95],[.36,1.02],[.95,.94],[1.02,.24]];
 let last=-1;
 for(const [t,scale] of row){
  const first=b.pos.length/3;
  for(let i=0;i<n;i++){
   const angle=TWO*i/n,c=Math.cos(angle),s=Math.sin(angle),radius=mix(r0,r1,t)*scale;
   const nx=c*u+s*tx,ny=c*v+s*ty;
   b.pos.push(a[0]+t*x+nx*radius,a[1]+t*y+ny*radius,a[2]+t*z+s*tz*radius);
   const l=(.81+.24*ny-.12*nx)*(.51+.48*scale);
   b.rgb.push(tone[0]*l,tone[1]*l,tone[2]*l);b.uv.push(-9,t);
   const j=(i+1)%n;
   if(last>=0)b.idx.push(last+i,last+j,first+j,last+i,first+j,first+i)
  }
  last=first
 }
}
// Soft contact ellipses sit on the sampled snow plane. Vertex alpha
// falls off at the perimeter without sampling a separate texture.
const groundedMat=shader('varying vec2 local;void main(){local=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 'varying vec2 local;void main(){float q=clamp(1.-dot(local,local),0.,1.);gl_FragColor=vec4(.031,.09,.19,.49*q*q);}',
 {},{transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-3});
function contactPatch(group,w,l){
 const b=new Batch();
 b.q([-1,0,-1],[1,0,-1],[1,0,1],[-1,0,1],white);
 const o=b.build(groundedMat,group);o.scale.set(w,1,l);o.position.y=.042;return o
}
function animalRig(group,species,tint=1){
 const root=new T.Group(),body=new Batch(),tail=new Batch(),legs=[];
 group.add(root);
 const deer=species==='herd',wolf=species==='wolf',fox=species==='fox',hare=species==='hare';
 const fur=dim(col(deer?0xa5714a:wolf?0x677386:fox?0xc86128:0xd5dee5),tint);
 const cream=col(wolf?0xc9d4d6:hare?0xfbfaf5:0xf1debf),dark=col(wolf?0x273344:0x312526),boot=hare?col(0x93a3b5):dark;
 const spine=deer?1.05:wolf?.78:fox?.51:.31;
 const L=deer?.7:wolf?.64:fox?.4:.255,H=deer?.332:wolf?.29:fox?.165:.164;
 const mark=dim(fur,.71),u=deer?1.13:wolf?1:fox?.66:.51;
 const back=(a,b,h,w,c=fur)=>[a*L,spine+H*b,0,h*H,w*H,c];
 profileMesh(body,0,[back(-1.07,.1,.1,.13),back(-.88,.04,.81,.71),back(-.57,.06,.97,.78),back(-.24,.12,.82,.71),
  back(.2,.02,.94,.85),back(.58,0,1.08,.81),back(.84,.14,.9,.64),back(1,.39,.51,.44)],fur);
 profileMesh(body,0,[back(-.9,.65,.07,.08),back(-.6,.84,.21,.41),back(.03,.89,.132,.35),back(.55,.91,.23,.48),back(.91,.79,.1,.18)],hare?cream:mark,9);
 const X=deer?.88:wolf?.92:fox?.58:.275,Y=deer?1.79:wolf?1.146:fox?.75:.52;
 const head=(a,b,h,w,c=fur)=>[X+a*u,Y+b*u,0,h*u,w*u,c];
 const chest=[L*.63,spine+.16*H,0];
 joint(body,chest,[X-.04*u,Y,0],H*.87,.144*u,fur,11);
 joint(body,[L*.82,spine-.42*H,0],[X+.012*u,Y-.04*u,0],H*.47,.112*u,deer?dim(fur,1.18):cream,10);
 profileMesh(body,0,[head(-.26,.06,.05,.041),head(-.16,.025,.19,.172),head(-.04,0,.216,.175),
  head(.11,-.02,.178,.146),head(.2,-.066,.117,.106),head(hare?.243:.368,-.121,.062,.064)],fur,12);
 const snout=hare?.236:.357;
 profileMesh(body,0,[head(.05,-.098,.073,.138),head(.21,-.143,.063,.106),head(snout,-.16,.034,.059)],cream,10);
 profileMesh(body,0,[head(snout-.027,-.094,.048,.061),head(snout+.019,-.091,.046,.056),head(snout+.038,-.1,.021,.024)],boot,8);
 for(const s of [-1,1]){
  const eye=[X+.115*u,Y+.023*u,s*.142*u];
  oval(body,...eye,.034*u,.023*u,.018*u,.21,navy);
  oval(body,eye[0]+.012*u,eye[1]+.007*u,eye[2]+s*.014*u,.009*u,.008*u,.008*u,0,white);
  const ear=hare?.69:deer?.273:.245;
  const pt=(t,x,w)=>[X+u*(-.062+x-.14*t),Y+u*(.109+t*ear),s*u*(.097+w+t*(deer?.186:.082))];
  profileMesh(body,1,[[...pt(0,0,0),.103*u,.074*u],[...pt(.33,0,0),.091*u,.06*u],
   [...pt(.82,0,0),.04*u,.03*u,hare?mark:dark],[...pt(1,0,0),.003,.002,dark]],hare?fur:mark,8);
  body.q(pt(.17,.073,-.038),pt(.22,.072,.048),pt(.93,.018,0),pt(.17,.073,-.038),hare?col(0xd7a6a2):dim(dark,1.3));
  if(deer&&tint>.84){
   let antler=[X-.06,Y+.17,s*.09];
   for(let j=0;j<4;j++){
    const tip=[X-.12-j*.065,Y+.36+j*.108,s*(.14+j*.09)];
    joint(body,antler,tip,.033-.005*j,.029-.005*j,dark,6);
    if(j)joint(body,antler,[tip[0]+.152,tip[1]+.09,tip[2]-.05*s],.019,.004,dark,5);
    antler=tip
   }
  }
  for(const front of [-1,1]){
   const piece=new Batch(),hip=spine-H*.19;
   const knee=[(front>0?-.028:.13)*u,-hip*.44,0],ankle=[(front>0?-.01:-.125)*u,-hip*.74,0],toe=[0,-hip+.044*u,0];
   joint(piece,[0,0,0],knee,H*(front===1?.42:.59),H*(deer?.17:.31),fur);
   joint(piece,knee,ankle,H*(front===1?.19:.29),.043*u,deer?mark:fox?dark:fur);
   joint(piece,ankle,toe,.043*u,.034*u,deer?dark:fox?dark:cream);
   oval(piece,.032*u,-hip+.058*u,0,(deer?.068:hare?.145:.096)*u,.056*u,.056*u,.015,boot);
   const paw=piece.build(geoMat,root);paw.position.set(L*(front>0?.64:-.659),hip,H*.45*s);legs.push({paw,k:s,front})
  }
 }
 profileMesh(tail,0,deer||hare?[[.05,.06,0,.045,.047],[-.07,.028,0,.09,.076],[-.18,-.1,0,.025,.035]]:
  [[0,0,0,.08*u,.08*u],[-.33*u,-.09*u,0,.147*u,.113*u],[-.54*u,-.14*u,0,.178*u,.144*u],[-.81*u,-.201*u,0,.135*u,.11*u],[-.89*u,-.216*u,0,.121*u,.094*u,fox?cream:dark],[-1.11*u,-.199*u,0,.003,.003,fox?cream:dark]],deer||hare?cream:fur,10);
 const plume=tail.build(geoMat,root);plume.position.set(-.94*L,spine+.53*H,0);
 body.build(geoMat,root);
 return {root,legs,plume}
}
function runningRig(rig,gait,gain){
 const {plume,legs}=rig;
 plume.rotation.z=.22*Math.sin(gait+.55);plume.rotation.y=.19*Math.cos(gait);
 for(const {paw,k,front} of legs)paw.rotation.z=gain*front*Math.cos(gait+.38*k)+.081*front
}
const wildlife=[];
// White snowflakes mark a rideable ice sheet. Only open fractures use
// red and white streamers and a striped lip that stays put as it breaks.
function iceMark(b,emit,d,x,side){
 const y=heightAt(d),z=-d;
 const cyan=col(0x32ebff),ink=col(0x063a58);
 b.box(x,y-.28,z,.075,1.41,.067,steel);
 const p=(a,h,v=0)=>[x+a,y+1.09+h,z+v];
 const diamond=(r,v,c)=>b.q(p(-r,0,v),p(0,r,v),p(r,0,v),p(0,-r,v),c);
 diamond(.57,0,cyan);diamond(.51,.024,ink);
 for(let j=0;j<6;j++){
  const co=Math.cos(PI*j/3),si=Math.sin(PI*j/3);
  const tip=(r,u=0)=>p(co*r-si*u,si*r+co*u,.051);
  b.tube(tip(0),tip(.34),.051,white,true);
  for(const s of [-1,1])b.tube(tip(.185),tip(.258,.079*s),.035,white,true)
 }
 emit(x,y+.33,z,2.2,[.025,.8,1]);
 for(let i=0;i<2;i++){
  const a=side*(.6+i*.58),pos=(u,m)=>[x+u,heightAt(m)+.055,-m];
  for(const t of [-1,1])b.tube(pos(a,d+t*.5),pos(a+side*.43,d),.149,cyan,true)
 }
}
function buildCourseArt(b,section,from,to,emit,trees){
 if(matchType==='adventure')buildMeetings(section,from,to);
 const cyan=col(0x29edfa),ink=col(0x103356),gold=col(0xffcc42),orange=col(0xff601c);
 if(matchType==='adventure'||mapID===0){
  for(let m=from;m<to;m++){
   const k=mapID===0&&matchType!=='adventure'?+(m>=870&&m<1170)*3:naturalIce(m);
   if(!k)continue;
   const start=k===3?m===870:naturalIce(m-1)!==k;
   if(!start&&m%9!==0)continue;
   for(const side of [-1,1]){
    if(k===2&&side>0)continue;
    const x=centerAt(m)+side*(k===3?4.85:k===2?5:halfAt(m)*iceShoulder),y=heightAt(m);
    if(start)iceMark(b,emit,m,x,side);
    else{
     b.box(x,y-.04,-m,.065,.32,.07,navy);b.box(x,y+.24,-m,.086,.14,.09,cyan);
     emit(x,y+.39,-m,1.26,[.065,.76,.92])
    }
   }
  }
 }
 for(const f of features){
  const {x,d,r,kind}=f;
  if(d<from||d>=to)continue;
  const y=heightAt(d),z=-d,group=mountainGroup(section,d);
  if(kind==='crossing'){crossingArt(b,group,f,emit);continue}
  if(kind==='parade'||kind==='secret'||kind==='wake'){buildEpisode(b,group,f,emit);continue}
  if(kind==='viaduct'){railBridge(b,group,f,emit);continue}
  if(kind==='vista'){alpineVista(b,group,f,emit);continue}
  if(kind==='guest'){buildGuest(group,f);continue}
  if(kind==='expedition'){expeditionArt(b,group,f,emit);continue}
  if(kind==='personal')buildEpisode(b,group,f,emit);
  if(['personal','fork','arch'].includes(kind)){passArt(b,trees,f,emit);continue}
  if(['bend','wall','ring','rock','ball','paw','lake','split'].includes(kind)){wildArt(b,group,f,emit,trees)}else if(kind==='item'){
   if(f.type==='aid'){
    for(const gold of [false,true]){
     const root=aidCase(gold).build(geoMat,group);
     root.position.set(x,y+1.25,z);wildlife.push({f,root,pickup:true,gold})
    }
    continue
   }
   if(f.drop||f.type==='eagle')airDelivery(group,f);
   const spark=f.type==='spark',tint=spark?gold:f.type==='eagle'?gold:f.type==='wing'?cyan:f.type==='rush'?gold:col(0xaf92ff);
   const marker=new Batch(),vertex=([u,v],front=0)=>[u,v,front];
   const diamond=[[0,1.19],[-1.04,0],[0,-1.19],[1.04,0]];
   if(!spark){
    marker.q(...diamond.map(a=>vertex(a)),tint);
    marker.q(...diamond.map(([u,v])=>vertex([u*.81,v*.81],.04)),ink)
   }
   const shapes={
    spark:[[0,.72],[-.17,.18],[-.62,0],[-.17,-.18],[0,-.72],[.17,-.18],[.62,0],[.17,.18]],
    wing:[[-.74,.43],[-.25,.31],[0,.04],[.25,.31],[.74,.43],[.48,.02],[.25,-.09],[.39,-.11],[0,-.52],[-.39,-.11],[-.25,-.09],[-.48,.02]],
    freeze:[[0,.69],[.44,.1],[.28,-.39],[0,-.62],[-.28,-.39],[-.44,.1]],
    rush:[[-.36,-.07],[.03,.62],[.35,.62],[.12,.14],[.4,.14],[-.23,-.62],[-.06,-.07]]
   };
   const glyph=shapes[f.type==='eagle'?'wing':f.type];
   const tip=[0,0,spark?.23:.08],rim=spark?0:.08;
   glyph.forEach((pt,i)=>{
    const a=vertex(pt,rim),b=vertex(glyph[(i+1)%glyph.length],rim);
    marker.q(tip,a,b,tip,spark?col([0xfff8da,0xffb725,0xd27115,0xffe16a][i%4]):tint);
    if(spark)marker.q(a,[a[0]*1.08,a[1]*1.08,-.06],[b[0]*1.08,b[1]*1.08,-.06],b,col(0xab5717))
   });
   // The pickup and its glow leave the camera together, even during replay.
   const root=marker.build(geoMat,group),glow=new T.BufferGeometry();
   attr(glow,'position',spark?[0,.47,0,0,-.47,0]:[-.98,0,0,.98,0,0],3);
   attr(glow,'tint',[...tint,...tint],3);attr(glow,'scale',[2.1,2.1],1);
   root.add(new T.Points(glow,glowMat));root.position.set(x,y+1.4,z);
   wildlife.push({f,root,pickup:true})
  }else if(kind==='tree'){
   for(const x of f.trunks){
   const h=8.7+3*Math.sin(x*.74)+d%5,k=d%4;
   for(let i=0;i<3;i++){
    const a=i*PI/3+.3,u=.195*h*Math.cos(a),v=.195*h*Math.sin(a);
    trees.q([x-u,y+.62,z-v],[x+u,y+.62,z+v],[x+u,y+.62+h,z+v],[x-u,y+.62+h,z-v],dim(white,.92),k*.25+.002,k*.25+.248)
   }
   b.box(x,y-.1,z,.49,2.8,.49,steel);
   b.box(x,y-.07,z,.95,1.07,.95,orange);
   b.box(x,y+.65,z,.99,.16,.99,gold);
   b.box(x,y+.97,z,1,.14,1,snowWhite)
   }
  }else if(f.park){
   const rail=kind==='rail',deck=rail?col(0x274673):col(0x195371);
   const pt=(u,l,h=0)=>[x+u,heightAt(l)+.018+parkRise(f,l)+h,-l];
   for(let n=d-7;n<d+7;n+=.5){
    const m=n+.5;
    b.q(pt(-r,n),pt(r,n),pt(r,m),pt(-r,m),deck);
    for(const side of [-1,1]){
     const a=r*side,c=(r-.115)*side;
     b.q(pt(a,n,.01),pt(c,n,.01),pt(c,m,.01),pt(a,m,.01),rail?gold:cyan);
     b.q(pt(a,n),pt(a,m),pt(a,m,-.22),pt(a,n,-.22),n%2===0?gold:ink)
    }
   }
   for(const n of [d-5,d-1,d+3,d+6]){
    for(const side of [-1,1])b.q(pt(0,n,.025),pt(side*r*.58,n-.68,.025),pt(side*r*.58,n-.99,.025),pt(0,n-.31,.025),gold);
    b.box(x,heightAt(n)-.06,-n,r*1.4,parkRise(f,n),.3,ink)
   }
   for(const side of [-1,1])emit(x+r*side,heightAt(d-7)+.15,z+7,1.88,[1,.83,.16])
  }else if(kind==='powder'){
   for(let n=d-36;n<=d+36;n+=12)for(const side of [-1,1]){
    const a=centerAt(n)+f.off+r*side,h=heightAt(n);
    b.box(a,h,-n,.06,.82,.06,ink);
    b.box(a,h+.54,-n,.09,.3,.09,mint);
    if(n===d-36)b.q([a,h+.82,-n],[a+side*.67,h+.78,-n],[a+side*.58,h+.38,-n],[a,h+.47,-n],mint)
   }
  }else if(kind==='jump'){
   if(f.chasm)ravine(b,f,emit);
   // Use the exact same curved profile and bevel as the board contact solver.
   const pt=(u,l,h=0)=>[x+u,heightAt(l)+.009+rampRise(f,l,x+u)+h,-l];
   const cols=[-r-.7,-r-.35,-r,-r+.21,-r+.35,0,r-.35,r-.21,r,r+.35,r+.7];
   for(let i=1;i<cols.length;i++){
    let a=cols[i-1],c=cols[i],k=Math.abs((a+c)/2);
    for(let j=0;j<f.len*2;j++){
     const n=d-f.len+j*.5,m=n+.5;
     const hue=k>r?dim(snowWhite,.78):k>r-.21?cyan:k>r-.35?ink:j===f.len*2-1?gold:dim(snowWhite,.785+.076*j/(2*f.len));
     // Give the unpainted face the same textured snow as the shoulders.
     const snow=k>r||k<=r-.35&&j<f.len*2-1;
     b.q(pt(a,n),pt(c,n),pt(c,m),pt(a,m),hue,snow?-2:0,snow?-2:1)
    }
    b.q(pt(a,d),pt(c,d),[x+c,y,z],[x+a,y,z],dim(snowWhite,.72),-2,-2)
   }
   for(const side of [-1,1]){
    for(const l of [d-2,d-4.1,d-6.2]){
     b.q(pt(0,l,.005),pt(side*1.39,l-1,.005),pt(side*1.39,l-1.45,.005),pt(0,l-.45,.005),ink)
    }
    const ex=x+side*(r+.6);
    b.box(ex,y,z,.095,2.04,.095,ink);
    b.box(ex,y+1.48,z,.13,.61,.13,gold);
    b.q([ex,y+1.93,z],[ex+side*.78,y+1.75,z],[ex+side*.78,y+1.45,z],[ex,y+1.31,z],gold);
    emit(ex,y+2,z,2.9,[1,.82,.24]);
    for(let i=0;i<4;i++){
     const m=d+Math.max(7,(f.chasm||0)+.65)+i*2.6;
     b.q([ex-.08,heightAt(m)+.028,-m],[ex+.08,heightAt(m)+.028,-m],[ex+.08,heightAt(m+1.55)+.028,-m-1.55],[ex-.08,heightAt(m+1.55)+.028,-m-1.55],cyan)
    }
   }
  }else if(kind==='pad'){
   for(let i=-1;i<=1;i++){
    const m=x+i*1.29;
    b.box(m,y-.13,z,1.27,1.05,.83,orange);
    b.box(m,y+.87,z,1.29,.11,.85,snowWhite);
    b.box(m,y+.16,z+.423,1.28,.59,.04,ink);
    for(let h of [-1,1])b.tube([m-.19*f.side,y+.46,z+.45],[m+.17*f.side,y+.46+h*.23,z+.45],.129,white);
   }
   for(const side of [-1,1]){
    const m=x+side*1.93;
    b.box(m,y,z,.09,1.65,.11,orange);b.box(m,y+1.48,z,.13,.19,.14,gold);
    emit(m,y+1.61,z,2.6,[1,.31,.04])
   }
  }else if(kind==='ice'){
   for(const side of [-1,1])iceMark(b,emit,d-18,centerAt(d-18)+f.off+side*r,side);
   for(let l=d-18;l<=d+18;l+=6)for(let side of [-1,1]){
    const m=centerAt(l)+f.off+side*r,h=heightAt(l);
    b.box(m,h,-l,.096,.47,.096,ink);
    b.box(m,h+.3,-l,.115,.18,.115,cyan);
    emit(m,h+.48,-l,1.38,[.17,.77,1])
   }
  }else if(f.animal){
   const rig=animalRig(group,kind),shade=contactPatch(group,kind==='fox'?.96:.62,.365);
   wildlife.push({...rig,shade,f});
   rig.root.position.set(crossingX(f,0),y,z);shade.position.copy(rig.root.position);
   shade.position.y+=.047;shade.rotation.x=Math.atan(slopeAt(d));
   for(let side of [-1,1]){
    let m=centerAt(d)+side*(halfAt(d)-.65);
    b.box(m,y,z,.094,2,.1,ink);
    const diamond=k=>[[m-k,y+1.9,z+.05*k],[m,y+1.9+k,z+.05*k],[m+k,y+1.9,z+.05*k],[m,y+1.9-k,z+.05*k]];
    b.q(...diamond(.78),gold);
    b.box(m,y+1.61,z+.09,.42,.27,.06,ink);
    for(let k=-1;k<=1;k++)b.box(m+k*.23,y+1.977-abs(k)*.09,z+.09,.14,.15,.06,ink)
   }
  }
 }
}
function animateCrossings(s){
 snowMat.uniforms.contactShade.value[2]=0;
 snowMat.uniforms.gallery.value=0;
 for(const entry of wildlife){
  const {f,root,shade}=entry;
  if(entry.lodge){entry.root.visible=s.week==null;continue}
  if(entry.post||entry.thanks||entry.story){moveMeeting(entry,s);continue}
  if(entry.passage){moveCrossing(entry,s);continue}
  if(entry.trailGuest){moveTrailGuest(entry,s);continue}
  if(entry.rotor){root.rotation.z=f.d*.41+s.t*.54;continue}
  if(entry.pickup){
   const ahead=f.d-s.d;
   root.visible=ahead>0&&ahead<134&&(f.type!=='aid'||entry.gold===(s.healed>=medLimit));
   if(root.visible){
    root.scale.setScalar(.24+.76*smooth(0,5,ahead));
    if(f.type==='aid')root.position.y=heightAt(f.d)+1.25+.09*Math.sin(s.t*3);
    if(f.type==='spark'){
     const phase=s.t*3+f.d;
     root.rotation.y=.48*Math.sin(phase);root.rotation.z=.1*Math.cos(phase);
     root.position.y=heightAt(f.d)+1.29+.1*Math.sin(phase)
    }
   }
   continue
  }
  if(entry.episode){moveEpisode(entry,s);continue}
  if(entry.bridge){moveBridge(entry,s);continue}
  if(entry.scenic){moveVista(entry,s);continue}
  if(abs(s.d-f.d)>134)continue;
  if(f.kind==='guest'){moveGuest(entry,s);continue}
  if(entry.parts){moveExpedition(entry,s);continue}
  if(!f.animal){moveWild(entry,s);continue}
  let x=crossingX(f,s.t,s.heat);
  const v=crossingX(f,s.t+.02,s.heat)-x;
  // The intercept only slows the board. Show the animal darting clear.
  if(s.yieldAt===f.d){
   const side=s.yieldSide,room=halfAt(f.d)-.7,c=centerAt(f.d);
   const clear=s.x+side*Math.max(2.45,side*(x-s.x));
   x=mix(x,clamp(clear,c-room,c+room),smooth(7,1,abs(s.d-f.d)))
  }
  const gait=s.t*(f.kind==='fox'?14:18)+f.d,lift=Math.max(0,Math.sin(gait));
  root.position.set(x,heightAt(f.d)+lift*(f.kind==='fox'?.086:.174)+.021,-f.d);
  root.rotation.z=.082*Math.cos(gait);root.scale.x=v<0?-1:1;
  runningRig(entry,gait,.65);shade.position.x=x;shade.scale.z=.365-lift*.069
 }
}
