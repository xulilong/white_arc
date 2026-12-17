// Keep downloading optional art off the critical path. Swap only between runs.
let hdStarted=false,hdPending=null;
const pendingTextures=[];
function requestHD(){
 if(!launchDone||save.detail==='low'||!canUnzip)return;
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
