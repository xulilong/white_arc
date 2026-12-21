// The published game has a write-only address, never a report URL or an admin credential.
function makeWebStats(){
 const endpoint=document.querySelector('meta[name="whitearc-collector"]')?.content||'';
 const trustedPage=location.hostname==='xulilong.github.io'&&/^\/white_arc\/(?:index\.html)?$/.test(location.pathname);
 const selfHosted=location.origin===endpoint&&/^\/(?:index\.html)?$/.test(location.pathname);
 const available=location.protocol==='https:'&&(trustedPage||selfHosted)&&/^https:\/\/[a-z0-9.-]+$/.test(endpoint)&&
  navigator.doNotTrack!=='1'&&!navigator.globalPrivacyControl;
 const launchTag=()=>{
  const source=new URLSearchParams(location.search).get('wa_src');
  return ['wechat','xhs','qrcode','friend','douyin','bilibili','ad'].includes(source)?source:''
 };
 const key=STORE+':events-2',consent=key+':consent';
 const read=k=>{try{return localStorage.getItem(k)}catch{return null}};
 const write=(k,v)=>{try{if(v)localStorage.setItem(k,v);else localStorage.removeItem(k)}catch{}};
 const channel=makeStatsTransport({url:endpoint,platform:'html',read:()=>read(key),write:v=>write(key,v),
  post(url,payload,done){
   fetch(url,{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',keepalive:true,
    headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)}).then(r=>done(r.status),()=>done(0))
  }});
 function enabled(){return available&&care.canRecord&&channel.active()}
 function stopSharing(){write(consent,'');channel.disable()}
 function begin(){
  if(!available||!care.canRecord)return;
  channel.enable();write(consent,endpoint);
 }
 if(available&&care.canRecord&&(read(consent)===endpoint||document.getElementById('rideAgree')?.checked))begin();
 const flush=()=>{if(enabled())channel.flush()};
 window.addEventListener('pagehide',flush);
 window.addEventListener('online',flush);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)flush()});
 window.addEventListener('storage',e=>{
  if((e.key===consent||e.key===null)&&read(consent)!==endpoint)channel.disable()
 });
 return {available,enabled,begin,stopSharing,seen:channel.seen,send(name,data){if(enabled())channel.send(name,name==='wa_open'?{...data,detail:launchTag()}:data)}}
}
const webStats=makeWebStats(),rideStats=makeRideMetrics(webStats);
function ridePrivacy(){
 const on=webStats.enabled();
 panel('体验改进','<p>自愿向《白弧》开发者分享入口来源、玩法、用时、里程、掉心和救援记录，用随机标识统计回访。不会附带昵称、房间或录像。</p>'+
  '<p>关闭后停止发送并清除本机待发送记录，不影响滑行和存档。</p>'+
  '<div class="settingsActions"><button id="statsBack">返回设置</button><button id="statsChange" class="go">'+(on?'关闭分享':'同意分享')+'</button></div>','setupPage');
 $('statsBack').onclick=settings;
 $('statsChange').onclick=()=>{
  if(on){webStats.stopSharing();rideStats.reset()}
  else{webStats.begin();rideStats.open()}
  settings()
 }
}
