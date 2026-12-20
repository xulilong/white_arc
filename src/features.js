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
const wildlife=[];
function buildCourseArt(b,group,from,to,emit,trees){
 const cyan=col(0x29edfa),ink=col(0x103356),gold=col(0xffcc42),orange=col(0xff601c);
 for(const f of features){
  const {x,d,r,kind}=f;
  if(d<from||d>=to)continue;
  const y=heightAt(d),z=-d;
  if(kind==='parade'||kind==='secret'||kind==='wake'){buildEpisode(b,group,f,emit);continue}
  if(kind==='viaduct'){railBridge(b,group,f,emit);continue}
  if(kind==='vista'){alpineVista(b,group,f,emit);continue}
  if(kind==='guest'){buildGuest(group,f);continue}
  if(kind==='expedition'){expeditionArt(b,group,f,emit);continue}
  if(kind==='personal')buildEpisode(b,group,f,emit);
  if(['personal','fork','arch'].includes(kind)){passArt(b,trees,f,emit);continue}
  if(['bend','wall','ring','rock','ball','paw','lake','split'].includes(kind)){wildArt(b,group,f,emit,trees)}else if(kind==='item'){
   if(f.type==='aid'){
    const root=aidCase().build(geoMat,group);
    root.position.set(x,y+1.25,z);wildlife.push({f,root,pickup:true});continue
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
   for(let l=d-18;l<=d+18;l+=6)for(let side of [-1,1]){
    const m=centerAt(l)+f.off+side*r,h=heightAt(l);
    b.box(m,h,-l,.096,.47,.096,ink);
    b.box(m,h+.3,-l,.115,.18,.115,cyan);
    emit(m,h+.48,-l,1.38,[.17,.77,1])
   }
  }else if(f.animal){
   const body=new Batch(),legs=new Batch(),shadow=new Batch(),fox=kind==='fox';
   const coat=fox?col(0xed7026):col(0xdae6ed),belly=fox?col(0xfff0d6):white,boot=fox?col(0x3e2526):col(0x91aac4);
   // Low-poly fur, articulated hind legs, dark ear tips and an eye catchlight.
   oval(body,0,.39,0,fox?.47:.35,.246,.218,-.1,coat);
   oval(body,.31,.54,0,.234,.21,.193,-.22,coat);
   oval(body,.458,.475,0,.148,.104,.141,-.11,belly);
   oval(body,.58,.49,0,.04,.037,.051,0,navy);
   oval(body,fox?-.56:-.32,.416,0,fox?.36:.112,fox?.143:.112,.12,.25,fox?coat:belly);
   if(fox)oval(body,-.85,.345,0,.12,.089,.095,.25,belly);
   for(const side of [-1,1]){
    const z=side*.123;
    oval(body,.233,fox?.72:.83,z,fox?.085:.071,fox?.15:.29,.067,fox?.09:.34,fox?boot:coat);
    if(!fox)oval(body,.202,.89,z*1.38,.041,.175,.025,.34,col(0xf2b1ad));
    oval(body,.407,.576,z*1.38,.032,.034,.022,0,navy);
    oval(body,.418,.59,z*1.52,.009,.009,.008,0,white);
    oval(legs,-.215,.24,z,.125,.225,.102,.38,coat);
    oval(legs,-.15,.072,z,.167,.067,.078,-.1,boot);
    oval(legs,.238,.185,z,.061,.177,.067,.26,boot)
   }
   const root=new T.Group();group.add(root);
   const feet=legs.build(geoMat,root);body.build(geoMat,root);
   for(let i=0;i<12;i++){
    const point=u=>[.52*Math.cos(u),.031,.24*Math.sin(u)];
    shadow.q([0,.031,0],point(i*PI/6),point((i+1)*PI/6),[0,.031,0],col(0x6685a3))
   }
   const shade=shadow.build(geoMat,group);
   wildlife.push({root,feet,shade,f});
   root.position.set(crossingX(f,0),y,z);shade.position.copy(root.position);
   shade.rotation.x=Math.atan(slopeAt(d));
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
  const {f,root,feet,shade}=entry;
  if(entry.pickup){
   const ahead=f.d-s.d;
   root.visible=ahead>0&&ahead<134;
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
  root.position.set(x,heightAt(f.d)+lift*.21,-f.d);
  root.rotation.z=.16*Math.cos(gait);root.scale.x=v<0?-1:1;
  feet.rotation.z=-.34*Math.cos(gait);
  shade.position.x=x;shade.scale.setScalar(1-lift*.23)
 }
}
