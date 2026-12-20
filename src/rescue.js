// A non-interactive route marker above the action row. Draw in a fixed
// coordinate system so the browser and the game canvas use the same artwork.
function paintRescueGoal(ctx,plan,x,y,width){
 const {kind,prefix,accent,suffix,detail,progress}=plan;
 const cyan='#79fff0',white='#f4fbff',bright=kind==='kit'?'#ffdb77':'#dfff46';
 const tint=kind==='kit'?'#ffdb77':cyan;
 ctx.save();
 ctx.translate(x,y);ctx.scale(width/420,width/420);
 ctx.lineJoin='round';ctx.lineCap='round';
 function stroke(points,color=tint,weight=2.5,fill=false){
  ctx.beginPath();ctx.moveTo(points[0],points[1]);
  for(let i=2;i<points.length;i+=2)ctx.lineTo(points[i],points[i+1]);
  if(fill){ctx.closePath();ctx.fillStyle=color;ctx.fill()}
  else{ctx.strokeStyle=color;ctx.lineWidth=weight;ctx.stroke()}
 }
 function shape(points,color){stroke(points,color,0,true)}
 const band=ctx.createLinearGradient(0,0,420,0);
 band.addColorStop(0,'rgba(7,44,69,.05)');band.addColorStop(.18,'rgba(5,36,60,.94)');
 band.addColorStop(.65,'rgba(4,25,49,.94)');band.addColorStop(1,'rgba(4,20,43,.52)');
 shape([14,0,420,0,406,76,0,76],band);
 shape([16,5,77,5,64,68,3,68],'rgba(34,125,147,.45)');
 shape([12,5,16,5,3,68,-1,68],tint);
 shape([18,5,42,5,35,7,17,7],white);
 ctx.save();ctx.translate(40,36);ctx.transform(1,0,-.09,1,0,0);
 if(kind==='record'){
  stroke([-10,17,-10,-16],white,3);
  shape([-8,-15,15,-15,10,-7,15,1,-8,1],bright);
  stroke([-17,17,-4,17],white)
 }else if(kind==='jump'){
  stroke([-19,13,-10,11,0,6,6,0,6,13,-19,13],white);
  stroke([-16,2,-6,-2,2,-9,8,-12,17,-12],tint,3);
  stroke([11,-18,17,-12,11,-6],bright,3)
 }else if(kind==='train'){
  stroke([-12,6,-12,-10,-9,-14,9,-14,12,-10,12,6,9,9,-9,9,-12,6],white);
  shape([-8,-9,8,-9,8,-2,-8,-2],tint);
  stroke([-8,4,-6,4],bright,3);stroke([6,4,8,4],bright,3);
  stroke([-8,10,-14,17]);stroke([8,10,14,17]);stroke([-10,14,10,14])
 }else if(kind==='fork'){
  stroke([0,16,0,3,-13,-10],white,3);stroke([-13,0,-13,-10,-3,-10],white,3);
  stroke([0,3,14,-11],bright,3);stroke([3,-11,14,-11,14,0],bright,3)
 }else if(kind==='kit'){
  stroke([-6,-10,-6,-15,6,-15,6,-10]);
  stroke([-13,14,-13,-5,-9,-10,9,-10,13,-5,13,14,-13,14],white);
  stroke([-8,10,-8,2,8,2,8,10]);stroke([-4,-4,4,-4],tint,3)
 }else if(kind==='safe'){
  stroke([0,-17,15,-11,13,4,9,11,0,17,-9,11,-13,4,-15,-11,0,-17],tint);
  stroke([-7,0,-1,6,8,-5],white,3.5)
 }else{
  stroke([-19,13,-5,-11,1,-1,7,-7,20,13,-19,13],white);
  stroke([-10,-2,-5,1,-1,-3]);stroke([-16,-9,-12,-9],bright,3);
  stroke([9,-15,15,-15],bright,2);stroke([12,-18,12,-12],bright,2)
 }
 ctx.restore();
 function row(parts,y,max){
  ctx.save();ctx.translate(87,y);ctx.transform(1,0,-.12,1,0,0);
  ctx.textAlign='left';ctx.textBaseline='middle';
  const widths=parts.map(([str,size])=>{ctx.font='bold '+size+'px sans-serif';return ctx.measureText(str).width});
  const scale=Math.min(1,max/(widths.reduce((a,b)=>a+b,0)||1));
  ctx.scale(scale,1);
  parts.forEach(([str,size,color],i)=>{
   ctx.font='bold '+size+'px sans-serif';ctx.fillStyle=color;ctx.fillText(str,0,0);
   if(size>=22&&ctx.strokeText){ctx.strokeStyle=color;ctx.lineWidth=.65;ctx.strokeText(str,0,0)}
   ctx.translate(widths[i],0)
  });
  ctx.restore()
 }
 row([[prefix,23,white],[accent,28,bright],[suffix,23,white]],22,309);
 row([[detail,16,'#bde9fa']],51,305);
 if(progress!=null){
  const end=390,at=85+(end-85)*Math.min(1,Math.max(0,progress));
  stroke([85,69,end,69],'#42657f',3);
  stroke([85,69,at,69],tint,3);
  shape([at-5,69,at+1,64,at+5,69,at-1,74],bright);
 }else stroke([85,69,130,69],tint,2.5);
 ctx.restore()
}
