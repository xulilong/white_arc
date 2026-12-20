// Positions use a reversible difference along vertices and then along poses.
// Planar bytes let gzip compress nearby vertices even in the full precision rig.
function readMotion(data,first=[],preview=false){
 const [count,indices,frames,step]=new Uint32Array(data,0,4);
 const order=first.concat(Array.from({length:36},(_,i)=>i).filter(i=>!first.includes(i)));
 const rows=preview?first.length:frames;
 if(!rows||order.length!==36||count>65535||!count||frames!==36||![1,16].includes(step)||
  16+2*indices+count+rows*12*count!==data.byteLength)throw Error('模型数据异常');
 const packed=new Uint8Array(data);
 const rig=new ArrayBuffer(12+indices*2+(9*count+(count%2))*frames);
 new Uint32Array(rig,0,3).set([count,indices,frames/2]);
 const faces=new Uint16Array(rig,12,indices);
 faces.set(new Uint16Array(data,16,indices));
 if(first.length)for(let j=1;j<indices;j++)faces[j]+=faces[j-1];
 const gear=new Uint8Array(data,16+indices*2,count).slice();
 const shape=new Int8Array(frames*count*3),prior=new Int16Array(count*3);
 let src=16+indices*2+count;
 for(let row=0;row<rows;row++){
  const i=order[row];
  let dst=12+indices*2+i*(9*count+count%2);
  const points=new Int16Array(rig,dst,count*3);dst+=count*6;
  for(let axis=0;axis<3;axis++){
   let p=0;
   for(let j=0,k=axis;j<count;j++,k+=3){
    prior[k]+=packed[src+j]|(packed[src+count+j]<<8);
    p+=prior[k];points[k]=p*step
   }
   src+=count*2;
  }
  const color=new Uint8Array(rig,dst,count*3);
  color.set(packed.subarray(src,src+count*3));
  src+=count*3;
  for(let axis=0;axis<3;axis++){
   for(let j=0,k=i*count*3+axis;j<count;j++,k+=3)shape[k]=packed[src+j];
   src+=count
  }
  // Leave the encoded lobby prefix intact for retries.
  if(first.length&&row){
   const delta=i-order[row-1],last=new Uint8Array(rig,dst-delta*(9*count+count%2),count*3);
   for(let j=0,k=i*count*3;j<3*count;j++,k++){
    color[j]+=last[j];shape[k]+=shape[k-delta*count*3]
   }
  }
 }
 return {rig,gear,shape,prefix:preview?data:null}
}
