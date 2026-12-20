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
  source('motion').split('\n')[0],source('catalog'),source('accessories'),'return [dressExtras,steadyHead]'
 ].join('\n'))(T,count,gear,frames,shader);
 const group=new T.Group(),v=new T.Vector3(),inverse=new T.Matrix4();
 const coords=new Float32Array(3*count),first=gear.indexOf(4)*3,last=(gear.lastIndexOf(8)+1)*3;
 const lens=[];
 for(let i=first/3;i<last/3;i++)if(gear[i]===8&&frames[4].c[i*3+1]>=252)lens.push(i*3);
 assert.ok(lens.length>10);
 let error=0;
 const rest=frames[4];
 rest.alternate=rest.original.map((x,j)=>Math.round(x+shape[12*count+j]*(14000/900)));
 for(const shapeId of [0,1])for(let f=0;f<2*poses;f++){
  rest.p=shapeId?rest.alternate:rest.original;
  for(const blend of [0,.25,.5]){
   const other=(f+poses)%(2*poses);
   const pos=(i,j)=>frames[i].original[j]/14000+shapeId*shape[3*count*i+j]/900;
   for(let j=first;j<last;j++)coords[j]=(1-blend)*pos(f,j)+blend*pos(other,j);
   if(blend)steady(coords);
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
 assert.ok(error<.006,'goggle alignment error in metres: '+error);
 dress(group,{},coords,1,0);assert.equal(group.children.length,0);
 console.log('Six helmet covers, full and blended turns, max rim error '+(1000*error).toFixed(2)+' mm')
};
