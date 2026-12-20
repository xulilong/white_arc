// This script also runs before the 3D engine or player data arrive.
const bootScreen=document.getElementById('boot');
const bootLabel=document.getElementById('boottext'),bootRetry=document.getElementById('bootAgain');
function revealPoster(){
 const template=document.getElementById('posterArt');
 if(!template||bootScreen.hidden||bootValue===100)return;
 template.replaceWith(template.content);
 const bootPoster=document.getElementById('bootHD');
 const reveal=()=>bootPoster.classList.toggle('sharp',bootPoster.naturalWidth>0);
 bootPoster.addEventListener('load',reveal);
 bootPoster.addEventListener('error',()=>bootPoster.classList.remove('sharp'));
 if(bootPoster.complete)reveal()
}
let bootFailed=false,bootValue=0,bootTimer;
function watchDownload(){
 clearTimeout(bootTimer);
 bootTimer=setTimeout(()=>{
  if(!bootScreen.hidden&&!bootFailed&&bootValue<100&&!bootScreen.hasAttribute('data-error'))
   bootRecovery('进度已停留一段时间，可重试')
 },12000)
}
function bootProgress(percent,label){
 if(bootFailed)return;
 const next=Math.max(bootValue,Math.min(100,Math.floor(percent)));
 if(next!==bootValue||bootLabel.textContent!==label){
  if(next<100)watchDownload();else clearTimeout(bootTimer);
  if(!bootScreen.hasAttribute('data-error')){
   bootRetry.hidden=true;delete bootScreen.dataset.recovery;
   document.getElementById('bootHint').textContent=''
  }
 }
 bootValue=next;
 document.getElementById('loadingBar').style.width=bootValue+'%';
 document.getElementById('loadline').setAttribute('aria-valuenow',bootValue);
 document.getElementById('bootNumber').textContent=bootValue;
 if(bootLabel.textContent!==label)bootLabel.textContent=label;
 if(bootValue===100)bootScreen.dataset.ready=''
}
function bootRecovery(hint=''){
 bootScreen.dataset.recovery='';
 document.getElementById('bootHint').textContent=hint;
 bootRetry.hidden=false
}
function bootFailure(reason){
 if(bootScreen.hidden||bootFailed)return;
 bootFailed=true;bootScreen.dataset.error='';
 bootLabel.textContent=reason;bootRecovery()
}
function bootInterrupted(){
 bootScreen.dataset.error='';
 bootLabel.textContent='图形设备已暂停，正在等待恢复';bootRecovery()
}
function bootRestored(done){
 if(bootFailed)return;
 delete bootScreen.dataset.error;delete bootScreen.dataset.recovery;
 bootRetry.hidden=true;bootScreen.hidden=done;
 if(!done)bootProgress(bootValue,'正在准备雪场')
}
bootRetry.onclick=()=>{
 const url=new URL(location.href);url.searchParams.set('retry',Date.now());location.replace(url.href)
};
window.addEventListener('error',event=>{
 // In-app browsers can inject scripts whose cross-origin exceptions arrive
 // with no source or error object. They say nothing about our own loader.
 // Keep the event visible to developer tools and the stall timer running.
 if(/^Script error\.?$/i.test(event.message)&&!event.filename&&!event.lineno&&!event.colno&&!event.error)return;
 if(event.message)bootFailure('启动失败 · '+event.message.slice(0,110))
});
watchDownload();
