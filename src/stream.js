// The lobby uses three baked poses. The rest stream while the rider
// explores the menus. The compatibility pack still works without gzip.
const arcFiles=@@MANIFEST@@;
const canUnzip=typeof DecompressionStream==='function'&&typeof Blob.prototype.stream==='function';
function loadMotion(file,progress,prefix){
 return new Promise((resolve,reject)=>{
  const xhr=new XMLHttpRequest();let quiet;
  const ping=()=>{clearTimeout(quiet);quiet=setTimeout(()=>xhr.abort(),20000)};
  xhr.open('GET',file.url);xhr.responseType='arraybuffer';
  xhr.onprogress=e=>{ping();if(progress)progress(Math.min(e.loaded,file.size),file.size)};
  xhr.onloadend=()=>clearTimeout(quiet);
  xhr.onabort=xhr.onerror=()=>reject(Error('雪场资源连接中断，请重试'));
  xhr.onload=async()=>{
   if(xhr.status!==200||xhr.response?.byteLength!==file.size)return reject(Error('动作资源下载不完整，请重试'));
   try{
    let data=xhr.response;
    if(file.gzip){
     const decoded=new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip'));
     data=await new Response(decoded).arrayBuffer()
    }
    if(data.byteLength!==file.raw)throw Error();
    if(file===arcFiles.moves){
     const packed=new Uint8Array(prefix.byteLength+data.byteLength);
     packed.set(new Uint8Array(prefix));packed.set(new Uint8Array(data),prefix.byteLength);
     resolve(readMotion(packed.buffer,arcFiles.first))
    }else if(file===arcFiles.lobby||file===arcFiles.plainLobby){
     const preview=readMotion(data,arcFiles.first,true);
     preview.plain=!file.gzip;
     resolve(preview)
    }else resolve(readMotion(data))
   }catch{reject(Error('动作资源解码失败，请重试'))}
  };
  ping();xhr.send()
 })
}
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
 new Uint16Array(rig,12,indices).set(new Uint16Array(data,16,indices));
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
  new Uint8Array(rig,dst,count*3).set(packed.subarray(src,src+count*3));
  src+=count*3;
  for(let axis=0;axis<3;axis++){
   for(let j=0,k=i*count*3+axis;j<count;j++,k+=3)shape[k]=packed[src+j];
   src+=count
  }
 }
 return {rig,gear,shape,prefix:preview?data:null}
}
async function startArc(){
 if(location.protocol==='file:')return bootFailure('请通过网站访问，离线请打开单文件版');
 if(!window.WebGL2RenderingContext)return bootFailure('浏览器未开启 WebGL 2，请用系统浏览器打开');
 let loaded=0,received=0,total=canUnzip?arcFiles.lobby.size:arcFiles.plainLobby.size;
 function report(){
  const pct=3+received/total*27+loaded*30;
  bootProgress(pct,loaded<2?'正在载入雪场':'正在装配滑手')
 }
 report();
 const script=url=>new Promise((resolve,reject)=>{
  const el=document.createElement('script');
  el.src=url;el.fetchPriority='high';
  el.onerror=()=>reject(Error('游戏程序下载中断，请重试'));
  el.onload=()=>{loaded++;report();resolve()};
  document.head.appendChild(el)
 });
 const download=file=>loadMotion(file,bytes=>{received=bytes;report()});
 const compatibility=()=>{
  total=arcFiles.plainLobby.size;received=0;report();
  return download(arcFiles.plainLobby).catch(()=>{
   total=arcFiles.legacy.size;received=0;return download(arcFiles.legacy)
  })
 };
 const player=canUnzip?download(arcFiles.lobby).catch(error=>{
  if(error.message.includes('解码'))return compatibility();
  total=arcFiles.quick.size;received=0;
  return download(arcFiles.quick)
 }):compatibility();
 const [rig]=await Promise.all([player,script(arcFiles.three),script(arcFiles.engine)]);
 if(bootFailed)return;
 bootProgress(91,'正在铺设雪道');
 runWhiteArc(rig)
}
care.enter(()=>startArc().catch(e=>bootFailure(/webgl/i.test(e.message)?'无法启动 WebGL 2，请切换系统浏览器后重试':e.message||'雪场启动失败，请重试')));
// Reserve the full poster for the ticket. A slow connection needs the
// available bandwidth for the game the most, even on a long startup.
if(document.getElementById('snowCare').open)revealPoster();
