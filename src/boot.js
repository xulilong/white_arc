// This small first script runs before the 3D engine or player data arrive.
const startLoad=performance.now();
let bootFailed=false;
function bootProgress(percent,label){
 if(bootFailed)return;
 document.getElementById('loadingBar').style.width=percent+'%';
 document.getElementById('boottext').textContent=label+'　'+Math.floor(percent)+'%';
}
function bootFailure(reason){
 const screen=document.getElementById('boot');
 if(screen.hidden||bootFailed)return;
 bootFailed=true;
 document.getElementById('bootHint').textContent='';
 document.getElementById('boottext').textContent=reason;
 document.getElementById('bootAgain').hidden=false;
}
document.getElementById('bootAgain').onclick=()=>{
 const url=new URL(location.href);url.searchParams.set('retry',Date.now());location.replace(url.href)
};
window.addEventListener('error',event=>{
 if(event.message)bootFailure('启动失败 · '+event.message.slice(0,110))
});
setTimeout(()=>{
 if(!document.getElementById('boot').hidden&&!bootFailed){
  document.getElementById('bootAgain').hidden=false;
  document.getElementById('bootHint').textContent='首次下载较慢，进度停住时可以重试';
 }
},12000);
