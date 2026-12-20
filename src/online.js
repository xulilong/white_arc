// Pages uses friend rooms unless an operator has configured a dedicated host.
const pagesHost=document.querySelector('meta[name="whitearc-server"]');
const pagesBase=pagesHost?.content.trim().replace(/\/+$/,'')||'';
const directMode=!!pagesHost&&!pagesBase;
const roomPath=location.pathname.replace(/index\.html$/,'');
const sessionKey=pagesHost?'wa-room:'+roomPath+'@'+pagesBase:'wa-room';
let friends=null;
async function prepareFriends(){
 if(friends)return;
 if(typeof makeDirectRooms!=='function'){
  if(typeof arcFiles==='undefined'||!arcFiles.friends)throw Error('请刷新后再试。');
  await new Promise((resolve,reject)=>{
   const script=document.createElement('script');script.src=arcFiles.friends;
   const timeout=setTimeout(()=>script.onerror(),15000);
   script.onload=()=>{clearTimeout(timeout);resolve()};
   script.onerror=()=>{clearTimeout(timeout);script.remove();reject(Error('联机组件未能加载，请重试。'))};
   document.head.appendChild(script)
  })
 }
 friends=makeDirectRooms({namespace:location.origin+roomPath,onEnd:reason=>{if(multi.key&&multi.room?.phase!=='complete')exitRoom(reason,false)}})
}
function inviteNumber(){return /^#room=([1-9]\d{5})$/.exec(location.hash)?.[1]||''}
function checkInvitation(){
 if(!care.guarded&&save.joined&&!multi.key&&mode==='ready'&&!panelOpen&&screenMode==='home'&&readChallenge(location.hash,snowWeek())){
  closeTrails();soloIndex=2;menuSolo();openWeekly();return
 }
 if(care.guarded||!pagesHost||!inviteNumber()||!save.joined||multi.key||mode!=='ready'||panelOpen||screenMode==='fit'||screenMode==='shop')return;
 closeTrails();menuRaces()
}
function copyInvite(id){
 const button=$('copyInvite'),box=$('inviteBox'),link=new URL(location.href);
 link.search='';link.hash='room='+id;
 const fallback=()=>{
  box.hidden=false;
  box.innerHTML='<input readonly aria-label="邀请链接">';
  const el=box.firstChild;el.value=link.href;el.select();
 };
 if(!navigator.clipboard?.writeText)return fallback();
 navigator.clipboard.writeText(link.href).then(()=>{button.textContent='已复制邀请链接';setTimeout(()=>button.textContent='复制邀请链接',2300)},fallback)
}
const multi={key:null,room:null,round:0,view:'',timer:0,rev:0,sending:false,stamp:'',queue:[],offset:0,latency:Infinity,settled:0,failSince:0};
const isRace=()=>matchType==='race'||matchType==='lan';
const online=()=>matchType==='lan';
const safeName=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const netProfile=()=>({sport:save.sport,riderLevel:level(),legacyTracks:save.legacyTracks,nick:save.nick,worn:save.worn,legs:save.legs,board:save.board,helm:save.helm,lensID:save.lensID,lead:save.lead,avatar:save.avatar,hair:save.hair,pad:save.pad,ribbon:save.ribbon,cover:save.cover,pack:save.pack,feel:save.feel});
const seatColors=['#fd9151','#69dcff','#ed94dc','#ffe386','#94f8c4','#beabff'];
const isHost=r=>r.me===r.host;
const badge=(locked)=>locked?'密码房':'公开房';
function onlineError(message){
 const el=$(mode==='netwait'?'finishError':'netError');if(el){el.hidden=!message;el.textContent=message||''}
}
async function roomRequest(payload){
 if(care.guarded)throw Error('青少年守护已开启，仅限单人游玩。');
 const start=performance.now();
 let data;
 if(directMode)data=await friends.send(payload);
 else{
  if(!/^https?:$/.test(location.protocol))throw Error('请从游戏网址进入联机房间，打开本地文件可玩电脑竞速。');
  const abort=new AbortController(),timeout=setTimeout(()=>abort.abort(),6500);
  try{
   let dest=new URL('api',location.href);
   if(pagesBase){
    dest=new URL(pagesBase+'/api');
    if(dest.protocol!=='https:'&&!['127.0.0.1','localhost'].includes(dest.hostname))throw Error('房间服务需要 HTTPS 网址。')
   }
   const response=await fetch(dest,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),signal:abort.signal,cache:'no-store',credentials:'omit',redirect:'error',referrerPolicy:'no-referrer'});
   if(!response.headers.get('content-type')?.includes('application/json'))throw Error('房间服务暂不可用，请确认服务器已启动。');
   data=await response.json();
   if(!response.ok||data.error)throw Object.assign(Error(data.error||'连接失败'),{code:data.code})
  }catch(err){if(err instanceof TypeError||err.name==='AbortError')throw Error('无法连接房间服务，请检查网络后重试。');throw err}
  finally{clearTimeout(timeout)}
 }
 if(data.now!=null){
  const end=performance.now(),rtt=end-start,offset=data.now-(end+start)/2;
  if(rtt<multi.latency||!Number.isFinite(multi.latency)){multi.offset=offset;multi.latency=rtt}
  else if(rtt<multi.latency+35)multi.offset=mix(multi.offset,offset,.085)
 }
 return data
}
function sheetNet(view,title,body,locked=false){
 multi.view=view;panel(title,body+'<p id="netError" role="alert" hidden></p>','online '+view);
 vis('dismiss',!locked);
}
function mapList(chosen,disabled=false){
 return '<div class="roomMaps'+(disabled?' guestMap':'')+'">'+(disabled?[chosen]:nearbyMaps(chosen)).map(i=>{const m=MAPS[i];return '<button type="button" data-course="'+i+'" aria-pressed="'+(i===chosen)+'" '+(disabled?'disabled':'')+'>'+courseArt(i)+'<span>'+m.name+'</span><small>'+m.grade+' · '+Math.round(survey(i).length)+' m</small></button>'}).join('')+(disabled?'':trailButton())+'</div>'
}
function selectRoomMap(id){
 if(!canRide(id))return;
 if(id!==mapID)setMap(id);
 const block=document.querySelector('#details .roomMaps');
 if(block){block.outerHTML=mapList(id);bindRoomMaps()}
}
function bindRoomMaps(){
 const owner=!!multi.key;
 all('#details [data-course]',b=>b.onclick=()=>owner?changeRoomTrail(+b.dataset.course):selectRoomMap(+b.dataset.course));
 all('#details .allTrails',b=>b.onclick=()=>openTrails(owner?'host':'race'))
}
function changeRoomTrail(map){if(canRide(map))roomAction('map',{map,riderLevel:level(),legacyTracks:save.legacyTracks})}
function menuRaces(){
 if(multi.key||mode!=='ready')return;
 if(multi.sending)friends?.close();
 if(matchType!=='race'){matchType='race';setMap(mapID)}
 sheetNet('raceMenu','竞速大厅',
  (directMode&&!care.guarded?'<div class="directNotice"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 8Q12 0 22 8M5.5 12Q12 6.8 18.5 12M9 16Q12 13.6 15 16M12 20h.01"/></svg><div><b>请和好友连接同一 Wi-Fi</b><span>暂未部署专用服务器，房主请保持在线。</span></div></div>':'')+
  '<div class="roomCaption raceCaption">雪峰分　'+save.summit+'　·　'+grade()+raceEntry('raceRules')+'</div>'+
  '<div class="netChoices"><button class="primary" id="matchRace">'+symbolArt('crown')+'<b>个人排位</b><span>1v1　单挑</span></button><button id="teamRace">'+symbolArt('team')+'<b>团队排位</b><span>3v3　比总分</span></button><button id="makeRoom">'+symbolArt('plus')+'<b>好友建房</b><span>2–6 人　娱乐</span></button></div>'+
  '<div class="summitRules">排位胜 +1　负 −1　平 0　·　好友房不计分</div>'+
  '<div class="roomHead"><b>加入房间</b>'+(directMode?'<span class="peerBadge">好友直连</span>':'<button id="reloadList">刷新列表</button>')+'</div>'+
  '<form id="findRoom" class="roomRow"><input id="roomNumber" inputmode="numeric" autocomplete="off" maxlength="6" aria-label="房间号" placeholder="输入 6 位房号"><button>加入</button></form>'+
  '<div id="roomList" aria-live="polite"></div>');
 $('raceRules').onclick=raceRules;
 if(care.guarded){
  $('teamRace').disabled=$('matchRace').disabled=$('makeRoom').disabled=true;
  $('makeRoom').querySelector('span').textContent='青少年守护 · 仅限单人';
  $('findRoom').hidden=true;$('findRoom').previousElementSibling.hidden=true;
  $('roomList').innerHTML='<div class="peerHint">青少年守护已开启。请返回大厅选择单人模式。</div>';
  return
 }
 $('matchRace').onclick=()=>enterRoom({op:'match'});
 $('teamRace').onclick=()=>enterRoom({op:'match',team:true});
 $('makeRoom').onclick=()=>joinForm(null);
 if($('reloadList'))$('reloadList').onclick=roomList;
 if(pagesHost&&inviteNumber()){
  $('roomNumber').value=inviteNumber();
  history.replaceState(null,'',location.pathname+location.search)
 }
 $('roomNumber').oninput=()=>{
  const field=$('roomNumber');field.value=field.value.replace(/[^0-9]/g,'');
  $('findRoom').classList.toggle('complete',field.value.length===6);onlineError('')
 };
 $('roomNumber').oninput();
 $('findRoom').onsubmit=e=>{e.preventDefault();const id=$('roomNumber').value.trim();if(!/^\d{6}$/.test(id))return onlineError('请输入 6 位数字房间号');enterRoom({op:'join',id})};
 if(directMode){
  $('roomList').innerHTML='<div class="peerHint">好友直连时，双方可能看到彼此的网络地址。</div>'
 }else roomList()
}
async function roomList(quiet=false){
 clearTimeout(multi.listTimer);
 const refresh=quiet===true;
 const dest=$('roomList');if(!dest)return;
 if(!refresh){dest.textContent='正在寻找房间…';onlineError('')}
 try{
  const {rooms}=await roomRequest({op:'list'});
  if(dest!==$('roomList'))return;
  const ticket=JSON.stringify(rooms);
  if(refresh&&ticket===dest.dataset.snapshot)return;
  dest.dataset.snapshot=ticket;
  dest.innerHTML=rooms.length?rooms.map((r,i)=>'<button class="listedRoom" data-join="'+i+'" '+(r.count>=6?'disabled':'')+'><span><b>'+safeName(r.name)+'的房间</b><small>#'+r.id+' · '+MAPS[r.map].name+' · '+badge(r.locked)+'</small></span><strong>'+r.count+'/6　'+(r.count>=6?'已满':'加入 ›')+'</strong></button>').join(''):'<div class="noRooms">暂无等待中的房间，创建一间邀请朋友吧。</div>';
  all('[data-join]',b=>b.onclick=()=>{const r=rooms[+b.dataset.join];if(r.locked)joinForm(r);else enterRoom({op:'join',id:r.id})})
 }catch(e){if(dest===$('roomList')){dest.textContent=e.message;delete dest.dataset.snapshot}}
 finally{
  if(dest===$('roomList')&&panelOpen&&multi.view==='raceMenu'&&!multi.key&&/^https?:$/.test(location.protocol)){
   clearTimeout(multi.listTimer);
   multi.listTimer=setTimeout(()=>{if(dest===$('roomList')&&panelOpen&&multi.view==='raceMenu'&&!multi.key)roomList(true)},4000)
  }
 }
}
function joinForm(r,msg=''){
 const create=!r;
 sheetNet('roomForm',create?'创建房间':'加入房间',
  (create?'<div class="roomCaption">房主选择雪道</div>'+mapList(mapID):'<div class="netEyebrow">房间 #'+r.id+(r.map!=null?'　·　'+MAPS[r.map].name:'')+'</div>')+
  '<form id="roomForm"><label for="roomPwd">房间密码'+(create?'（选填）<strong id="roomAccess">公开房间</strong>':'')+'</label><input type="password" autocomplete="new-password" id="roomPwd" maxlength="32" placeholder="'+(create?'留空即为公开房间':'请输入房间密码')+'">'+
  '<p>'+(create?(directMode?'同一 Wi-Fi 下邀请好友，房主退出或刷新即散房':'2–6 人 · 公开房间可自由加入'):'使用房主分享的临时口令')+'</p>'+
  '<div class="roomActions"><button id="lobbyBack" type="button">返回大厅</button><button class="primary" type="submit">'+(create?'确认创建':'确认加入')+'</button></div></form>');
 bindRoomMaps();
 $('lobbyBack').onclick=menuRaces;
 if(create)$('roomPwd').oninput=()=>{
  const locked=$('roomPwd').value.length>0;
  ui('roomAccess',locked?'已设密码':'公开房间');
  $('roomAccess').classList.toggle('locked',locked)
 };
 $('roomForm').onsubmit=e=>{e.preventDefault();const password=$('roomPwd').value;
  if(!create&&!password)return onlineError('请输入房间密码');
  enterRoom(create?{op:'create',map:mapID,password}:{op:'join',id:r.id,password})};
 onlineError(msg)
}
function rememberSession(key){
 if(directMode)return;
 try{if(key)sessionStorage.setItem(sessionKey,JSON.stringify(key));else sessionStorage.removeItem(sessionKey)}catch{}
}
async function enterRoom(action){
 if(care.guarded||multi.sending||multi.key)return;
 if(waitForMoves(()=>enterRoom(action)))return;
 const current=$('details').firstElementChild;
 multi.sending=true;onlineError('');multi.latency=Infinity;
 const trigger=action.op==='match'?$(action.team?'teamRace':'matchRace').querySelector('b'):document.querySelector('#roomForm button[type=submit],#findRoom button');
 const label=trigger?.textContent;
 if(trigger){trigger.disabled=true;trigger.textContent='连接中…'}
 if(directMode)onlineError(action.op==='match'?'正在寻找排位对手…':action.op==='create'?'正在建立好友房间…':'正在连接房主…');
 try{
  if(!await care.allowRoom(directMode,action.op==='match')){onlineError('');return}
  if(directMode)await prepareFriends();
  if(!panelOpen||$('details').firstElementChild!==current||care.guarded)return;
  const data=await roomRequest({...netProfile(),...action});
  if(!panelOpen||$('details').firstElementChild!==current){roomRequest({op:'leave',id:data.id,token:data.token}).catch(()=>{});return}
  multi.key={id:data.id,token:data.token};multi.rev++;rememberSession(multi.key);acceptRoom(data);scheduleSync()
 }catch(e){
  if(current!==$('details').firstElementChild||!panelOpen)return;
  if(e.code==='password'&&!$('roomPwd'))joinForm({id:action.id},'请输入房间密码');
  else onlineError(e.message)
 }finally{multi.sending=false;if(trigger){trigger.disabled=false;trigger.textContent=label}}
}
function roomSeats(r){
 return Array.from({length:6},(_,i)=>{
  const p=r.players[i];
  return p?'<div class="seat"><i style="background:'+seatColors[i]+'">'+(i+1)+'</i>'+helmetArt(p.suit,p.lens)+(p.id===r.host?symbolArt('crown'):'')+'<span><b>'+safeName(p.nick)+(p.id===r.me?' · 你':'')+'</b><small>'+(p.id===r.host?'房主':'滑手')+' · '+jacketNames[p.suit]+'</small></span></div>':'<div class="seat empty"><i>'+(i+1)+'</i>等待加入</div>'
 }).join('')
}
function showWaiting(r){
 if(r.ranked){
  sheetNet('waiting',r.team?'团队排位　3v3':'个人排位　1v1','<div class="duelQueue"><i></i><strong>匹配中　'+r.count+' / '+(r.team?6:2)+'</strong><span>'+grade()+'　·　雪峰分 '+save.summit+'</span><small>'+(r.team?'名次得分 6 → 1　未完赛 0　队伍总分决胜':'随机抽取双方已解锁的雪道')+'</small><button id="leaveRoom">取消匹配</button></div>',true);
  $('leaveRoom').onclick=()=>exitRoom();return
 }
 const own=isHost(r);
 sheetNet('waiting','房间 #'+r.id,
  '<div class="roomHead"><b>'+badge(r.locked)+'　·　'+r.count+' / 6 人</b>'+(canScan()?'<button id="inviteQR">手机扫码</button>':pagesHost&&location.protocol!=='file:'?'<button id="copyInvite">复制邀请链接</button>':'<span>告诉朋友房间号即可加入</span>')+'</div>'+
  '<div id="inviteBox" hidden></div><div class="roomCaption">'+(own?'选择比赛雪道':'房主选择的雪道')+'</div>'+mapList(r.map,!own)+
  '<div class="seats">'+roomSeats(r)+'</div><div class="roomActions"><button id="leaveRoom">退出房间</button><button class="primary" id="launchRoom" '+(!own||r.count<2?'disabled':'')+'>'+(own?(r.count<2?'等待另一名滑手':'开始比赛 · '+r.count+' 人'):'等待房主开赛')+'</button></div>',true);
 if($('copyInvite'))$('copyInvite').onclick=()=>copyInvite(r.id);
 if($('inviteQR'))$('inviteQR').onclick=()=>{
  const box=$('inviteBox');box.hidden=!box.hidden;
  if(!box.hidden)box.innerHTML='<img class="qrcode" alt="手机加入游戏" src="/phone.png"><p>扫码进入游戏，在联机竞技加入 #'+r.id+'。</p>'
 };
 $('launchRoom').onclick=()=>roomAction('start');$('leaveRoom').onclick=()=>exitRoom();
 if(own)bindRoomMaps()
}
function scheduleSync(){
 clearTimeout(multi.timer);
 if(!multi.key||multi.room?.ranked&&multi.room.phase==='complete')return;
 const delay=multi.failSince?950:multi.room?.phase==='race'?(multi.room.self?.finished?280:48):multi.room?.phase==='complete'?700:420;
 multi.timer=setTimeout(syncRoom,delay)
}
async function syncRoom(){
 if(!multi.key||multi.sending)return;
 const rev=multi.rev,frames=multi.queue.slice(-96);
 try{
  const r=await roomRequest({...multi.key,op:'sync',round:multi.round,frames});
  if(multi.rev!==rev)return;
  try{acceptRoom(r)}catch(problem){
   console.error('比赛状态读取失败',problem);
   return exitRoom('比赛数据异常，已返回大厅。请重新加入。')
  }
 }catch(e){
  if(multi.rev!==rev)return;
  if(e.code==='gone')return exitRoom(e.message,false);
  if(!multi.failSince)multi.failSince=Date.now();
  if(Date.now()-multi.failSince>(multi.room?.phase==='race'?24000:40000))return exitRoom('连接超时，请重新加入房间。',false);
  onlineError('连接中断，正在重连…');vis('netWarning',true)
 }finally{if(multi.rev===rev)scheduleSync()}
}
async function roomAction(op,extra={}){
 if(!multi.key||multi.sending)return;
 const rev=++multi.rev;clearTimeout(multi.timer);multi.sending=true;
 try{const r=await roomRequest({...multi.key,op,...extra});if(multi.rev===rev)acceptRoom(r)}
 catch(e){if(multi.rev===rev){if(e.code==='gone')exitRoom(e.message,false);else onlineError(e.message)}}
 finally{multi.sending=false;if(multi.rev===rev)scheduleSync()}
}
function exitRoom(message='',notify=true){
 closeTrails();flushSnow();
 if(notify&&!message)recordDuel(multi.room,true);
 const key=multi.key;if(key&&notify)roomRequest({...key,op:'leave'}).catch(()=>{});
 if(!key||!notify)friends?.close();clearTimeout(multi.timer);rememberSession(null);multi.rev++;
 Object.assign(multi,{room:null,key:null,stamp:'',round:0,failSince:0,queue:[],settled:0,sending:false,view:''});
 for(const id of ['netWarning','netExit','netCount','netNames'])vis(id,false);
 vis('dismiss',true);panelOpen=false;vis('panel',false);hideOpponents();clearKeys();
 mode='ready';matchType='race';setMap(mapID);navTo('home');menuRaces();
 if(message)onlineError(message)
}
function acceptRoom(r){
 const old=multi.room;multi.room=r;if(multi.failSince)onlineError('');multi.failSince=0;vis('netWarning',false);
 if(r.phase==='waiting'){
  if(old?.phase!=='waiting'){
   clearKeys();hideOpponents();mode='ready';matchType='race';multi.queue=[];multi.round=r.round;
   setMap(r.map);navTo('home');
   for(const id of ['netExit','netCount','netNames'])vis(id,false)
  }else if(mapID!==r.map)setMap(r.map);
  const stamp=JSON.stringify([r.id,r.phase,r.host,r.map,r.players.map(p=>p.id)]);
  if(multi.stamp!==stamp){multi.stamp=stamp;showWaiting(r)}
  return
 }
 recordRoomSnow(r);
 if(!old||old.phase==='waiting'||multi.round!==r.round){
  closeTrails();
  multi.round=r.round;multi.queue=[];multi.stamp='';multi.view='run';panelOpen=false;
  vis('panel',false);vis('dismiss',true);matchType='lan';setMap(r.map);play(true);
  state=r.self;vis('netNames',true)
 }
 reconcileRace(r);
 if(r.phase==='complete'||r.self.finished||r.players.find(p=>p.id===r.me).out)netFinish(r)
}
function netFinish(r){
 const complete=r.phase==='complete',me=r.players.find(p=>p.id===r.me);
 const stamp=JSON.stringify([r.phase,r.host,r.players.map(p=>[p.done,p.out,p.left,p.rank])]);
 if(stamp===multi.stamp)return;multi.stamp=stamp;
 const updating=mode==='netwait';
 mode='netwait';multi.view='netResult';panelOpen=false;vis('panel',false);heads();clearKeys();hideOpponents();
 for(const id of ['netCount','netExit','netNames'])vis(id,false);
 if(complete)recordDuel(r);
 if(complete&&me.done&&multi.settled!==r.round){
  multi.settled=r.round;
  const receipt=r.id+'-'+r.me+'-'+r.round;
  if(save.latestRace?.receipt===receipt)settled={xp:save.latestRace.xp,coins:save.latestRace.coins};
  else{
   const result=settle(r.self,{rank:me.rank,total:me.score/120});
   save.latestRace={receipt,xp:result.xp,coins:result.coins};commit();pulse(720,.3,.09,960)
  }
 }
 showFinish(r.self,r,updating);
}
// Predict locally at the same 120 Hz as the server. Reapply unacknowledged inputs
// over authoritative snapshots, including momentary jump, press and boost actions.
function queueInput(s,u){
 const tick=Math.round(s.t*120),q=multi.queue,last=q[q.length-1];
 const k={x:u.x,y:u.y,load:u.load,spin:u.spin,invert:u.invert||0,trick:u.trick||0,edge:!!u.edge,jump:!!u.jump,grab:!!u.grab,boost:!!u.boost,balanceOnly:!!u.balanceOnly};
 if(last&&last[1]===tick&&Object.keys(k).every(key=>k[key]===last[2][key]))last[1]++;
 else q.push([tick,tick+1,k]);
 if(q.length>110)q.shift()
}
function reconcileRace(r){
 const s={...r.self},ack=Math.round(s.t*120);let t=ack;
 multi.queue=multi.queue.filter(a=>a[1]>ack);
 for(const [from,to,keys] of multi.queue){
  if(from>t||s.finished)break;
  while(t<to&&!s.finished){stepRace(s,keys);t++}
 }
 state=s;
 if(t===ack&&multi.queue.length&&multi.queue[0][0]>t)multi.queue=[];
}
function netDelta(now,s){
 const r=multi.room,secs=(now+multi.offset-r.start)/1000;
 const caption=secs<0?String(Math.min(3,Math.ceil(-secs))):'出发';
 vis('netCount',secs<.56);
 if(secs<.56){
  if($('netDigit').textContent!==caption)pulse(secs<0?495:960,.12,.065,secs<0?420:1240);
  ui('netDigit',caption);ui('netTrack',course.name+'　·　'+(r.team?teamName(r.players.find(p=>p.id===r.me).team):r.players.length+' 人竞速'))
 }
 if(secs<0)rushTap=false;
 const max=Math.max(0,Math.floor(secs*120)-Math.round(s.t*120));
 return (Math.min(36,max)+.0001)/120
}
function netOpponents(s,dt){
 const r=multi.room;
 const prev=rivals;
 rivals=r.players.filter(p=>p.id!==r.me).map((p,i)=>{
  const a=prev[i],extra=p.out||p.done?0:clamp(s.t-p.tick/120,0,.20);
  const tx=p.x+Math.sin(p.y)*p.speed*extra,td=p.done?TOTAL:Math.min(TOTAL-.01,p.d+Math.cos(p.y)*p.speed*extra);
  const k=!a||a.id!==p.id||abs(a.d-td)>4||p.done?1:1-Math.exp(-30*dt);
  return {...p,x:mix(a?.x??tx,tx,k),d:mix(a?.d??td,td,k),t:p.tick/120,final:p.score/120,name:p.nick}
 })
}
const teamTint=id=>id===0?'#60e8ff':'#ff9852';
const tagPos=new V();
function tagOpponents(){
 const live=isRace()&&mode==='run';vis('netNames',live);
 if(!live)return;
 cam.updateMatrixWorld();
 const occupied=[],edges=[0,0],compact=innerWidth<750||innerHeight<480;
 const spacing=compact?20:24,tagHalf=innerWidth<550?40:52;
 const near=rivals.map((op,i)=>({op,i,gap:op.d-state.d})).sort((a,b)=>a.gap-b.gap);
 for(let i=0;i<5;i++)$('netName'+i).hidden=true;
 for(const {op,i,gap} of near){
  if(op.done||op.out||gap<-.8||gap>65)continue;
  const el=$('netName'+i);
  tagPos.set(op.x,heightAt(op.d)+2.02+(op.air||0),-op.d).project(cam);
  const sx=(tagPos.x+1)*innerWidth/2,sy=(1-tagPos.y)*innerHeight/2;
  if(tagPos.z>1||tagPos.z< -1||!Number.isFinite(sx+sy))continue;
  const right=sx>innerWidth/2,side=right?1:0,outside=sx<tagHalf||sx>innerWidth-tagHalf||!followers[i].root.visible;
  const tint=online()?multi.room.team?teamTint(op.team):seatColors[op.seat-1]:['#ff903e','#4bd5ff','#ff7489'][i];
  let x=sx,y=sy,name=online()?op.nick:op.name;
  if(outside){
   if(gap<0||edges[side]>=2)continue;
   x=right?innerWidth-tagHalf-7:tagHalf+7;
   y=innerHeight*.44+edges[side]++*spacing;
   const label=name.slice(0,4)+' '+(gap<1?'<1':Math.round(gap))+'m';
   name=right?label+' ▸':'◂ '+label;
  }else{
   if(gap>43&&!online())continue;
   if(online())name=(multi.room.team?teamName(op.team)[0]:op.seat)+' · '+name;
   const top=innerHeight<500?72:innerWidth<650?143:109;
   if(y<top||y>innerHeight*.8)continue;
   for(let k=0;k<5&&occupied.some(a=>abs(a.x-x)<tagHalf*1.75&&abs(a.y-y)<spacing-1);k++)y-=spacing;
   if(y<top)continue;
   occupied.push({x,y})
  }
  const target=state.windTime>0&&state.windId===(op.id??op.idBot);
  el.hidden=false;el.style.borderLeftColor=target?'#ecff55':tint;
  el.style.color=target?'#ecff55':'';
  el.textContent=target?'» '+name:name;
  el.style.left=x+'px';el.style.top=y+'px'
 }
}
function drawPlaces(){
 for(let i=0;i<5;i++){
  const op=rivals[i],dot=$('pos'+i);
  dot.hidden=!op||!!op.out;
  if(op&&!op.out){dot.style.left=100*op.d/TOTAL+'%';dot.style.backgroundColor=online()?multi.room.team?teamTint(op.team):seatColors[op.seat-1]:''}
 }
}
function netQuit(show){
 clearKeys();vis('netExit',show);
 if(show)ui('exitMessage',(directMode&&multi.room&&isHost(multi.room)?'房主退出，全房散场。':'退出将记为未完赛。')+(multi.room?.ranked&&multi.room.now>=multi.room.start?'中途退出扣 1 雪峰分。':''))
}
function initOnline(){
 $('stayNet').onclick=()=>netQuit(false);$('exitNet').onclick=()=>exitRoom();
 for(let i=0;i<5;i++)$('netNames').insertAdjacentHTML('beforeend','<span id="netName'+i+'" hidden></span>');
 if(pagesHost){
  window.addEventListener('hashchange',checkInvitation);
  if(directMode)window.addEventListener('pagehide',()=>{friends?.close();if(multi.key)exitRoom('房间已关闭，请重新加入。',false)})
 }
 if(care.guarded){rememberSession(null);return}
 let saved;if(!directMode)try{saved=JSON.parse(sessionStorage.getItem(sessionKey)||'null')}catch{}
 if(saved?.token&&save.joined){
  const restore=()=>{
   multi.key=saved;multi.rev++;
   sheetNet('waiting','正在重连','<p>正在恢复房间 #'+safeName(saved.id)+'</p><button id="leaveRoom">退出房间</button>',true);
   $('leaveRoom').onclick=()=>exitRoom();syncRoom()
  };
  if(!waitForMoves(restore))restore()
 }else checkInvitation()
}
