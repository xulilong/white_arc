// The menu is interactive while the rest of the poses arrive. Never
// advance a race clock, practice drill or network join on a partial rig.
const plainMotion=!canUnzip||initialRig.plain;
let movesReady=!initialRig.prefix,loadingMoves=false,afterMoves=null;
const waitPanel=$('moveWait');
function waitForMoves(action){
 if(movesReady)return false;
 if(waitPanel.open)return true;
 afterMoves=action;
 waitPanel.showModal();
 if(!loadingMoves)fetchMoves();
 return true
}
waitPanel.oncancel=waitPanel.querySelector('button').onclick=()=>{
 afterMoves=null;waitPanel.close()
};
waitPanel.addEventListener('keydown',e=>e.stopPropagation());
$('retryMoves').onclick=()=>fetchMoves();
async function fetchMoves(){
 if(loadingMoves||movesReady)return;
 loadingMoves=true;
 const meter=$('moveMeter'),label=$('moveStatus');
 const progress=(n,total)=>meter.style.width=Math.round(100*n/total)+'%';
 label.textContent='正在装配动作';progress(0,1);$('retryMoves').hidden=true;
 let data;
 try{
  if(plainMotion)data=await loadMotion(arcFiles.legacy,progress);
  else data=await loadMotion(arcFiles.moves,progress,initialRig.prefix).catch(()=>{
   // Recover a missing or corrupt continuation using the complete pack.
   label.textContent='正在恢复动作';progress(0,1);
   return loadMotion(arcFiles.quick,progress)
  })
 }catch{
  label.textContent='动作载入中断';$('retryMoves').hidden=false;
  loadingMoves=false;return
 }
 swapRig(data);
 initialRig=null;movesReady=true;loadingMoves=false;
 const next=afterMoves;afterMoves=null;
 if(waitPanel.open)waitPanel.close();
 if(launchDone)setTimeout(requestHD,650);
 if(next)next()
}
if(!movesReady)fetchMoves();

// The factories ship with the engine, but only adventure needs their state.
// Keep the selected start (including a weekly challenge or lodge) on retry.
function waitForTrail(action){
 if(typeof wayside==='function')return false;
 if(waitPanel.open)return true;
 try{
  installTrailArt(whiteArcTrailArt);
  if(typeof wayside!=='function')throw Error('Missing wayside renderer');
  return false
 }catch(error){
  wayside=null;
  console.error('Adventure setup failed',error);
  afterMoves=action;
  $('moveStatus').textContent='雪道初始化失败，请重试';
  $('moveMeter').parentElement.hidden=true;
  const retry=$('retryMoves');
  retry.hidden=false;
  retry.onclick=()=>{
   const next=afterMoves;afterMoves=null;
   waitPanel.close();
   if(next)next()
  };
  waitPanel.showModal();
  return true
 }
}

// Keep downloading optional art off the critical path. Swap only between runs.
let hdStarted=false,hdPending=null;
const pendingTextures=[];
function requestHD(){
 if(!movesReady||!launchDone||save.detail==='low'||plainMotion)return;
 if(hdStarted){useHD();return}
 if(save.detail!=='high'&&(navigator.connection?.saveData||/2g/.test(navigator.connection?.effectiveType)))return;
 hdStarted=true;
 const texture=(url,image)=>{
  const next=new Image();
  next.onload=()=>{
   if(next.width>renderer.capabilities.maxTextureSize)return;
   pendingTextures.push([image,next]);useHD()
  };
  next.src=url
 };
 if(renderer.capabilities.maxTextureSize>=7168)texture(arcFiles.sky,skyImg);
 texture(arcFiles.pine,pineImg);
 loadMotion(arcFiles.hd).then(data=>{hdPending=data;useHD()}).catch(()=>{hdStarted=false})
}
function useHD(){
 if(mode!=='ready'||lost||save.detail==='low')return;
 while(pendingTextures.length){
  const [image,next]=pendingTextures.pop();
  image.dispose();image.image=next;image.needsUpdate=true;drawNow=true;
  if(image===skyImg&&$('finishSpray').dataset.ready)document.querySelector('.finishSky').style.backgroundImage='url("'+next.src+'")'
 }
 if(!hdPending)return;
 const data=hdPending;hdPending=null;
 swapRig(data)
}
function swapRig(data){
 const old=riderGeo;
 installRider(data);
 actor.geometry=shActor.geometry=riderGeo;
 for(const mesh of [...botGeos,...remoteGeos.values()])mesh.dispose();
 remoteGeos.clear();botGeos.length=0;makeBotShapes();
 for(const op of followers)op.body.geometry=botGeos[1];
 old.dispose();
 const look=screenMode==='shop'?storefront.look:screenMode==='fit'&&preview?preview:save;
 switchBody(look.avatar,look.hair);
 finishOutfit='';drawNow=true
}
