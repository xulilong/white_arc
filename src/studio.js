// A separate showroom shares the skinned rider buffers, never the course camera.
let studio=null;
function releaseStudio(){
 if(!studio)return;
 studio.world.background.dispose();studio=null
}
function showroomSky(w,h,cx,cy,unit,zoom){
 const canvas=document.createElement('canvas'),scale=Math.min(2,devicePixelRatio||1,2350/Math.max(w,h));
 canvas.width=Math.round(w*scale);canvas.height=Math.round(h*scale);
 const ctx=canvas.getContext('2d',{alpha:false});ctx.scale(scale,scale);
 let state=714;
 const random=()=>((state=(Math.imul(1664525,state)+1013904223)>>>0)/4294967296);
 const stops=(gradient,palette)=>{
  for(const [at,color] of palette)gradient.addColorStop(at,color);
  return gradient
 };
 function poly(color,...p){
  ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(p[0],p[1]);
  for(let j=2;j<p.length;j+=2)ctx.lineTo(p[j],p[j+1]);
  ctx.closePath();ctx.fill()
 }
 function oval(x,y,rx,ry,fill,stroke,width=1){
  ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);
  if(fill){ctx.fillStyle=fill;ctx.fill()}
  if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke()}
 }
 const ground=cy+.89*unit,sunY=cy-.2*unit,r=.477*unit;
 ctx.fillStyle=stops(ctx.createLinearGradient(0,0,0,ground),[
  [0,'#252955'],[.25,'#77598a'],[.49,'#ed8787'],[.68,'#ffbd83'],[.79,'#ffa075'],[1,'#30294a']
 ]);ctx.fillRect(0,0,w,h);
 const glow=ctx.createRadialGradient(cx,sunY,r*.6,cx,sunY,2.12*unit);
 ctx.fillStyle=stops(glow,[[0,'#ffefabde'],[.23,'#ffa4688a'],[.68,'#ff6d6c14'],[1,'#ff7a6000']]);
 ctx.fillRect(0,0,w,h);
 for(let i=0;i<120;i++){
  const x=random()*w,y=random()*sunY;
  oval(x,y,random()*.94+.16,.69,'#ffeed275')
 }
 const sun=stops(ctx.createLinearGradient(0,sunY-r,0,sunY+r),[[0,'#fffcda'],[.6,'#ffe4a2'],[1,'#ffab6b']]);
 oval(cx,sunY,r,r,sun);oval(cx,sunY,r*1.115,r*1.115,null,'#ffe9c267');
 for(let i=0;i<34;i++){
  const x=random()*w,y=sunY+unit*(random()-.76),len=unit*(.14+random()*1.4);
  poly(i%3?'#ffddbb40':'#6943691a',x-len,y+len*.054,x-len*.45,y+len*.011,x,y-len*.015,x+len*.34,y-len*.026,x-len*.29,y+len*.014)
 }
 // Broken snow lines and sunlit facets on three successively darker ridges.
 function ridge(baseY,height,span,shade,light,snow){
  const points=[];
  function segment(x,y,b,d,depth){
   if(!depth){points.push([x,y]);return}
   const mx=x+(b-x)*(.39+.22*random()),my=(y+d)/2+(random()-.52)*(b-x)*.36;
   segment(x,y,mx,my,depth-1);segment(mx,my,b,d,depth-1)
  }
  let x=-span,y=baseY;
  while(x<w){
   const mid=x+span*(.42+random()*.3),end=x+span*(.92+random()*.55);
   const peak=baseY-height*(.48+.58*random())+Math.max(0,1-Math.abs(mid-cx)/unit)*height*.53;
   const next=baseY-height*.13*random();
   segment(x,y,mid,peak,5);segment(mid,peak,end,next,5);
   y=next;x=end
  }
  poly(shade,-span,h,...points.flat(),w+span,h);
  for(let j=1;j<points.length;j++){
   const [ax,ay]=points[j-1],[bx,by]=points[j],dir=ax<cx?-1:1;
   if(Math.max(ay,by)>baseY)continue;
   const lit=(by-ay)*dir<0,reach=(.23+random()*.55)*(baseY-Math.min(ay,by));
   poly(lit?light:'#3a275122',ax,ay,bx,by,bx+dir*reach*.4,by+reach);
   if(Math.min(ay,by)<baseY-.32*height){
    poly(lit?snow:'#f8c6ce48',ax,ay,bx,by,bx+(random()-.39)*reach*.45,by+reach*(lit?.62:.33))
   }
  }
 }
 ridge(cy+.33*unit,.61*unit,.91*unit,'#cb7078','#f19c8f','#ffdbb3');
 ridge(cy+.49*unit,.7*unit,1.19*unit,'#744b75','#ac6581','#ffbdac');
 ridge(cy+.65*unit,.64*unit,1.33*unit,'#433962','#75517b','#c084a4');
 function forest(y,top,color){
  for(let x=0;x<w;){
   const line=y-unit*(Math.min(1,Math.abs(x-cx)/(unit*1.56))*.17+Math.sin(x*.013)*.03);
   const size=unit*top*(.3+random()*.75);
   poly(color,x-size*.17,line,x,line-size,x+size*.17,line,x+size*.24,h,x-size*.24,h);
   for(let i=1;i<=4;i++){
    const a=line-size+i*size*.2,b=size*(.037+i*.034);
    poly(color,x-b,a,x,a-size*.35,x+b,a,x,a-b*.36)
   }
   x+=Math.max(1,size*(.14+random()*.28))
  }
 }
 forest(cy+.69*unit,.23,'#352f54');forest(cy+.79*unit,.29,'#23233f');
 const floor=stops(ctx.createLinearGradient(0,ground-unit*.23,0,ground+unit*.23),[[0,'#26294400'],[.45,'#272846'],[1,'#10152c']]);
 ctx.fillStyle=floor;ctx.fillRect(0,ground-.23*unit,w,h);
 if(!zoom){
  // A machined, elliptical podium with a narrow amber light around the rim.
  const rx=unit*1.01,ry=unit*.127;
  oval(cx,ground+.056*unit,rx,ry,'#11132c','#e1806670');
  oval(cx,ground+.032*unit,rx,ry,'#bc675d','#ffc476');
  const surface=stops(ctx.createLinearGradient(0,ground-ry,0,ground+ry),[[0,'#e19b8e'],[.22,'#925d73'],[.73,'#514261'],[1,'#302c4d']]);
  oval(cx,ground,rx,ry,surface,'#ffd69e',1.4);
  oval(cx,ground,rx*.93,ry*.9,null,'#ffcb957d');
  for(let j=0;j<80;j++){
   const theta=j*Math.PI/40,px=rx*Math.sin(theta),py=ry*Math.cos(theta);
   poly('#ffdda97a',cx+px*.945,ground+py*.945,cx+px*.986,ground+py*.986,cx+px*.985+1.6,ground+py*.986)
  }
  ctx.save();ctx.translate(cx,ground);ctx.scale(1,.115);
  ctx.fillStyle=stops(ctx.createRadialGradient(0,0,0,0,0,unit*.78),[[0,'#100b21ce'],[1,'#100b2100']]);
  ctx.fillRect(-unit,-unit,2*unit,2*unit);ctx.restore();
 }
 const map=new T.CanvasTexture(canvas);
 map.colorSpace=T.SRGBColorSpace;map.generateMipmaps=false;map.minFilter=T.LinearFilter;
 return map
}
function renderStudio(){
 const w=innerWidth,h=innerHeight,s=storefront;
 if(!studio){
  const world=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.1,30),body=new T.Mesh(riderGeo,rideMat);
  body.frustumCulled=false;world.add(body);studio={world,camera,body}
 }
 const {world,camera,body}=studio;
 const headroom=!s.zoom&&(s.look.cover||s.base.cover) ? .14 : 0;
 if(studio.w!==w||studio.h!==h||studio.zoom!==s.zoom||studio.headroom!==headroom){
  const rect=$('shopStage').getBoundingClientRect();
  const x=rect.left+rect.width/2,unit=Math.min(rect.height/(1.98+headroom),rect.width/1.89);
  const y=rect.top+rect.height/2+headroom*unit/2;
  world.background?.dispose();
  world.background=showroomSky(w,h,x,y,unit,s.zoom);
  Object.assign(studio,{w,h,x,y,unit,rect,zoom:s.zoom,headroom})
 }
 const {x,y,unit,rect}=studio;
 const col=s.item?.col;
 const focus=[1.29,.54,.08,1.64,1.61,.92,1.4,1.64,1.19][col];
 const factor=s.zoom?[1.78,1.55,1.26,2.55,2.65,1.95,1.86,2.32,2.05][col]:1;
 const aim=s.zoom?focus:.91,ppm=Math.min(unit*factor,col===2?rect.width/1.67:Infinity);
 camera.position.set(0,aim+(s.zoom&&col===2?4.4:.74),5);camera.lookAt(0,aim,0);
 camera.left=-x/ppm;camera.right=(w-x)/ppm;camera.top=y/ppm;camera.bottom=-(h-y)/ppm;camera.updateProjectionMatrix();
 body.geometry=riderGeo;body.scale.x=leadSign;body.rotation.y=(alpineMode?2.68:2.29*leadSign)+spinPreview;
 fitSkis(body,alpineMode?poseSkier(state,true,xyz,clrs):null,s.look.board);
 rideMat.uniforms.lumi.value=1.12;
 dressExtras(body,s.look,xyz,1,0);
 if(!s.zoom){renderer.render(world,camera);return}
 // Crop the enlarged avatar only, keeping the backdrop continuous behind the UI.
 const bg=world.background;
 body.visible=false;renderer.render(world,camera);
 body.visible=true;world.background=null;renderer.autoClear=false;
 renderer.setScissor(0,h-rect.bottom,w,rect.height);renderer.setScissorTest(true);
 renderer.render(world,camera);
 renderer.setScissorTest(false);renderer.autoClear=true;world.background=bg
}
