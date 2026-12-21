// Only included in the self-hosted HTTPS edition. No fetch on boot or in play.
function showProfile(){
 showLocalProfile();
 if(location.origin!=='__WA_CLOUD__'||!save.joined||!care.canRecord)return;
 const button=document.createElement('button');
 button.id='cloudOpen';button.textContent='云进度  ›';button.onclick=openCloud;
 const card=$('details').querySelector('.riderCard');
 card.after(button)
}
function openCloud(){
 const sport=save.sport;
 panel(sportName(sport)+' · 云进度','<div id="cloudDesk"><div id="cloudBody"></div><p id="cloudStatus" role="status"></p>'+
  '<div class="settingsActions"><button id="cloudBack">返回档案</button><button id="cloudReload">重新读取</button></div></div>','setupPage');
 const desk=$('cloudDesk'),box=$('cloudBody'),status=$('cloudStatus');
 const active=()=>desk.isConnected&&panelOpen&&save.joined&&save.sport===sport&&care.canRecord;
 const password='<input type="password" id="cloudPw" autocomplete="current-password" maxlength="96" placeholder="密码，10 至 96 位" aria-label="密码">';
 $('cloudBack').onclick=showProfile;$('cloudReload').onclick=openCloud;
 const progressNote='<p>只同步当前项目的经验、雪时、里程、场次、最远距离、动作数据和生涯星章。雪币、装备、排位和驿站留在本机。</p>';
 async function call(op,data={}){
  const stop=new AbortController(),timer=setTimeout(()=>stop.abort(),9500);
  try{
   const r=await fetch('/api/rider/'+op,{method:'POST',credentials:'same-origin',redirect:'error',
    headers:{'Content-Type':'application/json'},body:JSON.stringify(data),signal:stop.signal,cache:'no-store'});
   if(op==='me'&&r.status===401)return null;
   const json=await r.json();
   if(!r.ok)throw Error(json.error||'暂时无法同步');
   return json
  }catch(e){
   if(e.name==='Error')throw e;
   throw Error('连接中断，进度保留在本机。请重新读取后核对')
  }finally{clearTimeout(timer)}
 }
 let busy=false;
 async function act(fn){
  if(!active()||busy)return;
  busy=true;desk.setAttribute('aria-busy','true');status.textContent='连接中…';
  try{await fn()}
  catch(e){if(active())status.textContent=e.message||'请重新读取'}
  finally{busy=false;desk.removeAttribute('aria-busy')}
 }
 function login(note=''){
  if(!active())return;
  box.innerHTML='<p>无需登录即可游玩。注册后可在其他设备的网页版同步滑行纪录，登录有效期 7 天。</p>'+
   '<div class="cloudFields"><input id="cloudName" autocomplete="username" autocapitalize="off" spellcheck="false" maxlength="24" placeholder="账号，4 至 24 位字母、数字或下划线" aria-label="账号">'+password+'</div>'+
   '<div class="settingsActions"><button id="cloudRegister">注册并登录</button><button id="cloudLogin" class="go">登录</button></div>'+
   '<p>请使用独立密码，暂不支持找回。注册只创建云账号，同步需另行确认。</p>';
  status.textContent=note;
  for(const op of ['register','login']){
   const auth=()=>act(async()=>{
    const input=$('cloudPw'),name=$('cloudName').value.trim();
    if(!/^[a-z0-9_]{4,24}$/i.test(name)||input.value.length<10)throw Error('请按提示填写账号和密码');
    const payload={name,password:input.value};input.value='';
    await call(op,payload);if(active())await load()
   });
   $(op==='login'?'cloudLogin':'cloudRegister').onclick=auth;
   if(op==='login')$('cloudPw').onkeydown=e=>{if(e.key==='Enter')auth()}
  }
 }
 async function load(note=''){
  const auth=await call('me');
  if(!active())return;
  if(!auth)return login(note);
  const remote=await call('progress',{sport});
  if(!active())return;
  if(remote.player!==auth.player)throw Error('登录信息有变，请重新读取');
  box.innerHTML='<div class="cloudScores"><b id="cloudLocal"></b><b id="cloudRemote"></b></div>'+progressNote+
   '<p>两个设备的星章合并，其余各项保留较高值。请确认两份进度都属于你。</p>'+
   '<div class="settingsActions"><button id="cloudForget">注销账号</button><button id="cloudLogout">退出登录</button><button id="cloudSync" class="go">合并并同步</button></div>';
  $('cloudLocal').textContent='本机　'+cloudSummary(save);
  $('cloudRemote').textContent='云端　'+cloudSummary(remote.data);
  status.textContent=(note?note+'　':'')+'云账号 '+auth.player;
  $('cloudSync').onclick=()=>act(async()=>{
   if(!stored)throw Error('请先恢复本机存储后再同步');
   const result=await call('backup',{player:auth.player,sport,rev:remote.rev,data:cloudRecord()});
   if(!active())return;
   installRecord(sport,result.data);drawNow=true;
   await load('同步成功')
  });
  $('cloudLogout').onclick=()=>act(async()=>{await call('logout');login('已退出，设备上保留本机进度')});
  $('cloudForget').onclick=()=>{
   if(busy)return;
   box.innerHTML='<p>将永久删除这个账号的单板和双板云进度，所有设备都会退出。本机滑手不受影响。请输入密码确认。</p>'+password+
    '<div class="settingsActions"><button id="cloudCancel">取消</button><button id="cloudRemove">确认永久删除</button></div>';
   $('cloudCancel').onclick=openCloud;
   $('cloudRemove').onclick=()=>act(async()=>{
    const input=$('cloudPw'),payload={confirm:auth.player,password:input.value};input.value='';
    await call('delete',payload);login('云账号及云进度已删除')
   })
  }
 }
 act(()=>load())
}
