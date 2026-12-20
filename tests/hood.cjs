// Measure the shipped vertices, including compression and both body shapes.
const fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path');
const source=name=>fs.readFileSync(path.join(__dirname,'../src',name+'.js'),'utf8');
module.exports=function checkCover({rig,gear,shape},T){
 const [count,index,poses]=new Uint32Array(rig,0,3);
 const frames=Array.from({length:poses*2},(_,i)=>{
  const off=12+2*index+i*(9*count+count%2);
  return {original:new Int16Array(rig,off,3*count),c:new Uint8Array(rig,off+6*count,3*count)}
 });
 const shader=(vs,fs,values)=>new T.ShaderMaterial({uniforms:Object.fromEntries(Object.entries(values).map(([k,value])=>[k,{value}]))});
 const [dress,steady]=new Function('T','count','gearBytes','keyframes','shader',[
  'const V=T.Vector3,headBegin=gearBytes.indexOf(4)*3,headEnd=(gearBytes.lastIndexOf(8)+1)*3;',
  source('motion').split('\n')[0],source('catalog'),source('outfitting'),"const portraitGlass='';",source('portrait'),source('accessories'),'return [dressExtras,steadyHead]'
 ].join('\n'))(T,count,gear,frames,shader);
 const group=new T.Group(),v=new T.Vector3(),inverse=new T.Matrix4();
 const coords=new Float32Array(3*count),first=gear.indexOf(4)*3,last=(gear.lastIndexOf(8)+1)*3;
 const lens=[];
 for(let i=first/3;i<last/3;i++)if(gear[i]===8&&frames[4].c[i*3+1]>=252)lens.push(i*3);
 assert.ok(lens.length>10);
 // The main rider has an articulated portrait. Test the actual mesh with
 // identical goggles and no hair, independently from the low-cost NPCs.
 const rider=new T.Group(),widths=[],tips=[];
 rider.geometry={attributes:{shade:{array:frames[4].c}}};
 rider.material=shader('','',{webbing:new T.Vector3(),helmetTone:new T.Vector3(),visorTone:new T.Vector3(),shellOn:0,visorOn:0});
 let error=0;
 const rest=frames[4];
 rest.alternate=rest.original.map((x,j)=>Math.round(x+shape[12*count+j]*(14000/900)));
 for(const shapeId of [0,1])for(let f=0;f<2*poses;f++){
  rest.p=shapeId?rest.alternate:rest.original;
  for(const blend of [0,.25,.5]){
   const other=(f+poses)%(2*poses);
   const pos=(i,j)=>frames[i].original[j]/14000+shapeId*shape[3*count*i+j]/900;
   for(let j=0;j<coords.length;j++)coords[j]=(1-blend)*pos(f,j)+blend*pos(other,j);
   if(blend)steady(coords);
   const look={avatar:shapeId?'woman':'man',pack:1+f%9,cover:7+f%2,pad:1};
   dress(group,look,coords,1,22);
   dress(rider,{...look,hair:0,pad:0},coords,1,22);
   assert.equal(rider.children.length,3,'one portrait, camera or lamp and pack');
   const head=rider.children.find(child=>child.isMesh);
   assert.equal(head.userData.shape,shapeId);
   assert.ok(head.matrix.elements.every(Number.isFinite)&&head.matrix.determinant()>.53);
   assert.ok(rider.children.some(child=>child!==head&&head.matrix.equals(child.matrix)),'headgear must follow the face');
   if(f===0&&!blend){
    const {position,zone,normal}=head.geometry.attributes;
    assert.ok(position.count<6000&&position.array.every(Number.isFinite)&&normal.array.every(Number.isFinite));
    let jaw=0,tip=0;
    for(let j=0;j<position.count;j++){
     if(zone.getZ(j)!==52)continue;
     if(Math.abs(zone.getY(j)-110)<3)jaw=Math.max(jaw,Math.abs(position.getZ(j)));
     tip=Math.max(tip,-position.getX(j))
    }
    widths.push(jaw);tips.push(tip)
   }
   assert.equal(group.children.length,3);
   const bag=group.children[2],matrix=bag.matrix;
   assert.equal(bag.children.length,1,'pack must batch into one mesh');
   assert(matrix.elements.every(Number.isFinite)&&matrix.determinant()>.69,'collapsed pack '+[f,shapeId,blend]);
   const mesh=bag.children[0].geometry;
   assert(mesh.index.count<30000&&mesh.attributes.position.array.every(Number.isFinite));
   // A tracker on the rear panel must stay within a few cm of the suspension.
   const mid=v.set(0,.25,.183).applyMatrix4(matrix).clone();
   let nearest=Infinity;
   for(let j=0;j<count;j++)if(gear[j]===1)nearest=Math.min(nearest,v.fromArray(coords,j*3).distanceTo(mid));
   assert(nearest<.073,'detached pack '+[f,shapeId,blend,nearest]);
   // Rotate the whole head and translate it away from the neutral bind pose.
   for(let j=first;j<last;j+=3){
    const x=coords[j],z=coords[j+2];
    coords[j]=.8*x-.6*z+.1;coords[j+2]=.6*x+.8*z-.05
   }
   dress(group,{cover:1+f%6},coords,1,0);
   const cover=group.children[0];
   assert.equal(cover.children.length,1,'one draw per cover');
   assert.ok(cover.matrix.determinant()>.68,'mirrored or collapsed attachment '+[f,shapeId,blend,cover.matrix.determinant()]);
   inverse.copy(cover.matrix).invert();
   for(const j of lens){
    v.fromArray(coords,j).applyMatrix4(inverse);
    const u=2*Math.round(rest.c[j]*(lens.length-1)/255)/(lens.length-1)-1;
    error=Math.max(error,Math.abs(v.y-(.073-.016*u*u)),Math.abs(v.z+.145*Math.sin(u*1.19)))
   }
  }
 }
 assert.ok(widths[0]-widths[1]>.012&&tips[0]-tips[1]>.004,'jaw and nose must differ without styling');
 dress(rider,{avatar:'man'},coords,1,0);
 assert.equal(rider.children.length,1);assert.equal(rider.material.uniforms.webbing.value.lengthSq(),0);
 assert.ok(error<.006,'goggle alignment error in metres: '+error);
 dress(group,{},coords,1,0);assert.equal(group.children.length,0);
 console.log('Two portraits, nine backpacks, headlamp, camera and six helmet covers, full and blended turns, max rim error '+(1000*error).toFixed(2)+' mm')
};
