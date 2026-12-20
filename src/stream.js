// The lobby uses three baked poses. The rest stream while the rider
// explores the menus. The compatibility pack still works without gzip.
const arcFiles=@@MANIFEST@@;
const canUnzip=typeof DecompressionStream==='function'&&typeof Blob.prototype.stream==='function';
// Warm just the public lobby bytes during the ticket. Decoding and game
// initialization wait for entry. Use the same request even on a fast tap.
function requestMotion(file,progress){
 return new Promise((resolve,reject)=>{
  const xhr=new XMLHttpRequest();let quiet;
  const ping=()=>{clearTimeout(quiet);quiet=setTimeout(()=>xhr.abort(),20000)};
  xhr.open('GET',file.url);xhr.responseType='arraybuffer';
  xhr.onprogress=e=>{ping();if(progress)progress(Math.min(e.loaded,file.size),file.size)};
  xhr.onloadend=()=>clearTimeout(quiet);
  xhr.onabort=xhr.onerror=()=>reject(Error('雪场资源连接中断，请重试'));
  xhr.onload=()=>{
   if(xhr.status!==200||xhr.response?.byteLength!==file.size)return reject(Error('动作资源下载不完整，请重试'));
   resolve(xhr.response)
  };
  ping();xhr.send()
 })
}
const lobbyFile=canUnzip?arcFiles.lobby:arcFiles.plainLobby;
let pendingLobby,lobbyProgress;
if(location.protocol!=='file:'&&window.WebGL2RenderingContext){
 pendingLobby=requestMotion(lobbyFile,n=>lobbyProgress?.(n));
 // A failed speculative request should be retried normally on entry.
 pendingLobby.catch(()=>{pendingLobby=null})
}
async function loadMotion(file,progress,prefix){
 let data;
 if(file===lobbyFile&&pendingLobby){
  lobbyProgress=progress;
  try{data=await pendingLobby}finally{pendingLobby=lobbyProgress=null}
  progress?.(data.byteLength,file.size)
 }else data=await requestMotion(file,progress);
 try{
  if(file.gzip){
   const decoded=new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip'));
   data=await new Response(decoded).arrayBuffer()
  }
  if(data.byteLength!==file.raw)throw Error();
  if(file===arcFiles.moves){
   const packed=new Uint8Array(prefix.byteLength+data.byteLength);
   packed.set(new Uint8Array(prefix));packed.set(new Uint8Array(data),prefix.byteLength);
   return readMotion(packed.buffer,arcFiles.first)
  }
  if(file===arcFiles.lobby||file===arcFiles.plainLobby){
   const preview=readMotion(data,arcFiles.first,true);
   preview.plain=!file.gzip;
   return preview
  }
  return readMotion(data)
 }catch{throw Error('动作资源解码失败，请重试')}
}
@@UNPACK@@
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
 // A script load event alone doesn't guarantee that the file executed.
 if(typeof THREE!=='object'||typeof runWhiteArc!=='function')return bootFailure('游戏组件未就绪，请重新加载或用系统浏览器打开');
 bootProgress(91,'正在铺设雪道');
 runWhiteArc(rig)
}
care.enter(()=>startArc().catch(e=>bootFailure(/webgl/i.test(e.message)?'无法启动 WebGL 2，请切换系统浏览器后重试':e.message||'雪场启动失败，请重试')));
// A low priority alone doesn't stop the poster competing with the game on 4G.
// Wait for the script preloads, including any that finished before this script.
if(document.getElementById('snowCare').open){
 const scripts=[...document.querySelectorAll('link[rel="preload"][as="script"]')];
 const ready=scripts.map(link=>new Promise(resolve=>{
  if(performance.getEntriesByName?.(link.href).length)return resolve();
  link.addEventListener('load',resolve,{once:true});
  link.addEventListener('error',resolve,{once:true})
 }));
 const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
 // Browsers without preload events should still get the sharp ticket.
 Promise.race([Promise.all([...ready,pendingLobby,wait(650)]),wait(5000)]).then(()=>{
  if(document.getElementById('snowCare').open)revealPoster()
 }).catch(()=>{})
}
