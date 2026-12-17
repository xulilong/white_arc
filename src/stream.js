// The Pages edition downloads a complete playable rig first. The HD rig and
// textures are independent of the start screen and can fail without blocking it.
const arcFiles=@@MANIFEST@@;
const canUnzip=typeof DecompressionStream==='function'&&typeof Blob.prototype.stream==='function';
function loadMotion(file,progress){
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
    resolve(readMotion(data))
   }catch{reject(Error('动作资源解码失败，请重试'))}
  };
  ping();xhr.send()
 })
}
// Positions use a reversible difference along vertices and then along poses.
// Planar bytes let gzip compress nearby vertices even in the full precision rig.
function readMotion(data){
 const [count,indices,frames,step]=new Uint32Array(data,0,4);
 if(count>65535||!count||frames!==36||![1,16].includes(step)||
  16+2*indices+count+frames*12*count!==data.byteLength)throw Error('模型数据异常');
 const packed=new Uint8Array(data);
 const rig=new ArrayBuffer(12+indices*2+(9*count+(count%2))*frames);
 new Uint32Array(rig,0,3).set([count,indices,frames/2]);
 new Uint16Array(rig,12,indices).set(new Uint16Array(data,16,indices));
 const gear=new Uint8Array(data,16+indices*2,count).slice();
 const shape=new Int8Array(frames*count*3),prior=new Int16Array(count*3);
 let src=16+indices*2+count,dst=12+indices*2;
 for(let i=0;i<frames;i++){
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
  src+=count*3;dst+=count*3+count%2;
  for(let axis=0;axis<3;axis++){
   for(let j=0,k=i*count*3+axis;j<count;j++,k+=3)shape[k]=packed[src+j];
   src+=count
  }
 }
 return {rig,gear,shape}
}
async function startArc(){
 if(location.protocol==='file:')return bootFailure('请通过网站访问，离线请打开单文件版');
 if(!window.WebGL2RenderingContext)return bootFailure('浏览器未开启 WebGL 2，请用系统浏览器打开');
 let engine=false,received=0,total=canUnzip?arcFiles.quick.size:arcFiles.legacy.size;
 function report(){
  const pct=3+received/total*63+(engine?24:0);
  const text=received<total?'滑手动作　'+Math.round(received/1024)+' / '+Math.ceil(total/1024)+' KB':engine?'正在组装雪场':'正在载入 3D 引擎';
  bootProgress(pct,text)
 }
 report();
 const code=new Promise((resolve,reject)=>{
  const script=document.createElement('script');
  script.src=arcFiles.engine;
  script.onerror=()=>reject(Error('游戏程序下载中断，请重试'));
  script.onload=()=>{engine=true;report();resolve()};
  document.head.appendChild(script)
 });
 const download=file=>loadMotion(file,bytes=>{received=bytes;report()});
 const player=canUnzip?download(arcFiles.quick).catch(error=>{
  if(!error.message.includes('解码'))throw error;
  total=arcFiles.legacy.size;received=0;report();return download(arcFiles.legacy)
 }):download(arcFiles.legacy);
 const [,rig]=await Promise.all([code,player]);
 if(bootFailed)return;
 bootProgress(91,'正在铺设雪道');
 await new Promise(resolve=>requestAnimationFrame(()=>setTimeout(resolve,0)));
 runWhiteArc(rig)
}
startArc().catch(e=>bootFailure(/webgl/i.test(e.message)?'无法启动 WebGL 2，请切换系统浏览器后重试':e.message||'雪场启动失败，请重试'));
