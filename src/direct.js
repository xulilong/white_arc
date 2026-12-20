// WebRTC transport for the static edition. The owner runs the same 120 Hz
// authority as the Node edition. No public signaling on the single-player path.
function makeDirectRooms({PeerClass=window.Peer,options={secure:true,debug:0},onEnd=()=>{},namespace}={}){
 const hex=a=>Array.from(a,n=>n.toString(16).padStart(2,'0')).join('');
 const random=n=>crypto.getRandomValues(new Uint8Array(n));
 const bytes=s=>new TextEncoder().encode(s);
 const roomNumber=()=>String(100000+crypto.getRandomValues(new Uint32Array(1))[0]%900000);
 const disconnected=()=>Object.assign(Error('房主已离线或连接中断，请重新加入。'),{code:'gone'});
 const networkMessage=e=>({
  'peer-unavailable':'没有找到房间，请核对房间号并确认房主在线。',
  'unavailable-id':'房号已被占用，请再试一次。',
  'browser-incompatible':'当前浏览器不支持直连，请用 Safari 或 Chrome 打开。',
  'network':'无法连接联机服务，请更换网络再试。',
  'webrtc':'直连失败，请和好友连接同一 Wi-Fi，并确认房主在线。'
 }[e?.type]||'未能连接好友，请确认双方网络可用并重试。');
 let current=null;
 async function digest(s){
  return hex(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes(s))))
 }
 async function proof(value,scope){
  if(!value)return '';
  const k=await crypto.subtle.importKey('raw',bytes(value),'PBKDF2',false,['deriveBits']);
  return hex(new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:bytes(scope),iterations:100000},k,128)))
 }
 function end(s,announce=false){
  if(!s||s.closed)return;
  const notify=announce&&s===current&&s.accepted;
  s.closed=true;if(current===s)current=null;
  clearInterval(s.sweep);clearTimeout(s.retry);
  s.cancel?.(disconnected());
  for(const p of s.pending.values())p.reject(disconnected());
  s.pending.clear();
  try{s.peer?.destroy()}catch{}
  if(notify)onEnd(s.owner?'房间连接已关闭，请重新建房。':'房主已离线或连接中断，请重新加入。')
 }
 function connect(s,id){
  return new Promise((resolve,reject)=>{
   const peer=s.peer=new PeerClass(s.owner?id:'wa-player-'+hex(random(12)),options);
   let settled=false;
   function finish(problem){
    if(settled)return;
    settled=true;clearTimeout(timer);s.cancel=null;
    if(problem)reject(problem);else resolve()
   }
   const timer=setTimeout(()=>finish(Error('连接超时，请确认房主在线，或换个网络再试。')),16000);
   s.cancel=finish;
   peer.on('connection',conn=>{
    if(s.owner&&!s.closed&&s.service)serve(s,conn);
    else conn.close()
   });
   peer.on('error',err=>{
    if(s.closed)return;
    if(!settled)finish(Object.assign(Error(networkMessage(err)),{type:err.type}));
    else if(peer.destroyed)end(s,true)
   });
   // PeerJS emits error('unavailable-id') and close synchronously.
   // The open() catch owns cleanup until we have accepted the seat.
   peer.on('close',()=>{
    if(s.closed)return;
    if(!settled)finish(disconnected());
    else if(s.accepted)end(s,true)
   });
   peer.on('disconnected',()=>{
    if(s.closed||!settled||peer.destroyed)return;
    clearTimeout(s.retry);
    s.retry=setTimeout(()=>{if(!s.closed&&peer.disconnected&&!peer.destroyed)try{peer.reconnect()}catch{}},1800)
   });
   peer.on('open',()=>{
    if(s.closed||settled)return;
    if(s.owner)return finish();
    try{
     const conn=s.pipe=peer.connect(id,{serialization:'json',reliable:true,label:'whitearc-1'});
     if(!conn)return finish(Error('无法连接房主，请重试。'));
     conn.on('open',()=>finish());
     conn.on('close',()=>{if(!settled)finish(disconnected());else end(s,true)});
     conn.on('error',err=>{if(!settled)finish(Error(networkMessage(err)));else end(s,true)});
     conn.on('data',packet=>{
      const p=s.pending.get(packet?.seq);if(!p)return;
      if(packet.error)p.reject(Object.assign(Error(String(packet.error).slice(0,110)),{code:packet.code}));
      else p.resolve(packet.reply)
     })
    }catch(err){finish(Error(networkMessage(err)))}
   })
  })
 }
 function serve(s,conn){
  if(conn.label!=='whitearc-1'||conn.serialization!=='json'||s.count>=10){conn.close();return}
  s.count++;
  const idle=setTimeout(()=>{if(!token)conn.close()},22000);
  let token='',released=false,windowAt=0,sent=0;
  function release(){
   if(released)return;
   released=true;clearTimeout(idle);s.count--;
   if(token&&!s.closed)try{s.service.dispatch({op:'leave',id:s.id,token})}catch{}
   token=''
  }
  conn.on('close',release);conn.on('error',()=>{release();conn.close()});
  conn.on('data',packet=>{
   if(s.closed||released||!conn.open)return;
   const now=performance.now();if(now-windowAt>1000){windowAt=now;sent=0}
   if(++sent>60||!Number.isSafeInteger(packet?.seq)||JSON.stringify(packet).length>26000){release();conn.close();return}
   const {seq,body}=packet;
   try{
    if(body?.id!==s.id||(!token?body.op!=='join':!['sync','leave'].includes(body.op)||body.token!==token))throw Error('无效请求');
    // No remote operation may supply an owner token or create another room.
    const reply=s.service.dispatch({...body,op:s.ranked&&!token?'match':body.op,team:s.team,token},conn.peer);
    if(body.op==='join'){token=reply.token;clearTimeout(idle)}
    if(body.op==='leave'){token='';release()}
    conn.send({seq,reply})
   }catch(e){
    if(!conn.open)return;
    conn.send({seq,error:e.public?e.message:'房间请求无效',code:e.public?e.code:'invalid'})
   }
  })
 }
 function request(s,body){
  if(s.closed)return Promise.reject(disconnected());
  if(s.owner)return Promise.resolve(JSON.parse(JSON.stringify(s.service.dispatch(body))));
  if(!s.pipe?.open)return Promise.reject(disconnected());
  const seq=++s.seq;
  return new Promise((ok,bad)=>{
   const clear=()=>{clearTimeout(timer);s.pending.delete(seq)};
   const timer=setTimeout(()=>{clear();bad(Error('房主未响应，请检查网络。'))},5000);
   s.pending.set(seq,{resolve:r=>{clear();ok(r)},reject:e=>{clear();bad(e)}});
   // PeerJS JSON frames have a 16,300-byte ceiling.
   if(body.frames?.length>64)body={...body,frames:body.frames.slice(0,64)};
   try{s.pipe.send({seq,body})}catch{clear();bad(disconnected())}
  })
 }
 function check(r,s){
  const index=(x,max)=>Number.isInteger(x)&&x>=0&&x<=max;
  if(!r||r.id!==s.id||!!r.ranked!==!!s.ranked||!!r.team!==s.team||!index(r.map,127)||!Number.isFinite(r.now)||!Number.isFinite(r.start)||
   (s.team&&r.phase==='complete'&&(!Array.isArray(r.totals)||r.totals.length!==2||!r.totals.every(n=>index(n,18))))||
   !['waiting','race','complete'].includes(r.phase)||!index(r.count,6)||!Array.isArray(r.players)||r.players.length>6||
   !r.players.some(p=>p.id===r.me)||!r.players.every(p=>typeof p.nick==='string'&&p.nick.length<=24&&typeof p.id==='string'&&
    (p.sport==null||p.sport==='ski'||p.sport==='snowboard')&&[p.pad,p.ribbon,p.cover,p.pack].every((n,i)=>n===undefined||index(n,[5,6,8,6][i]))&&index(p.suit,29)&&[p.legs,p.board,p.helm,p.lens].every(n=>index(n,14))&&index(p.seat,6)&&p.seat>0&&
    (!s.team||index(p.team,1)&&(p.racePoints==null||index(p.racePoints,6)))&&
    (p.rank==null||index(p.rank,6))&&(p.line==null||index(p.line,6))&&
    (r.phase==='waiting'||[p.d,p.x,p.tick,p.pass,p.checked].every(Number.isFinite)))||
   (r.phase!=='waiting'&&![r.self?.t,r.self?.d,r.self?.x].every(Number.isFinite)))throw Error('房间数据异常，请核对游戏版本。');
  return r
 }
 async function open(data){
  if(!PeerClass||!window.RTCPeerConnection||!window.crypto?.subtle)throw Error('请从 HTTPS 游戏网址打开，并使用支持 WebRTC 的浏览器。');
  const ranked=data.op==='match',team=ranked&&data.team===true;
  if(!ranked&&data.op!=='create'&&!/^[1-9]\d{5}$/.test(data.id))throw Error('请输入有效的 6 位房间号。');
  end(current);
  for(let attempt=0;attempt<(ranked?24:3);attempt++){
   // Keep the two automatic queues separate from each other and private rooms.
   const owner=ranked?attempt%2===0:data.op==='create';
   const id=ranked?String((team?999700:999800)+(attempt>>1)):owner?roomNumber():data.id;
   const s=current={owner,id,ranked,team,pending:new Map(),count:0,seq:0};
   try{
    const peerID=(team?'whitearc-team-v2-':ranked?'whitearc-duel-v2-':'whitearc-v1-')+(await digest(namespace)).slice(0,14)+'-'+id;
    const password=await proof(data.password,peerID);
    if(s.closed)throw disconnected();
    if(owner){
     const service=browserRooms(id,()=>hex(random(18)));s.service=service;
     s.result=await request(s,{...data,password});
     s.sweep=setInterval(service.clean,300);
    }
    await connect(s,peerID);
    if(s.closed||s.peer.destroyed)throw disconnected();
    const result=owner?s.result:await request(s,{...data,op:'join',id,password});
    if(s.closed)throw disconnected();
    if(typeof result?.token!=='string'||!/^[a-f0-9]{36}$/.test(result.token))throw Error('加入失败，请确认游戏版本。');
    s.accepted=true;return check(result,s)
   }catch(e){
    const collision=!s.closed&&(ranked?(owner?e.type==='unavailable-id':e.code==='busy'||e.type==='peer-unavailable'):owner&&e.type==='unavailable-id'&&attempt<2);
    end(s);if(!collision)throw e
   }
  }
  throw Error('排位场暂满，请稍后重试。')
 }
 return {
  async send(data){
   if(data.op==='create'||data.op==='join'||data.op==='match')return open(data);
   const s=current;
   if(!s||s.id!==data.id)throw disconnected();
   if(data.op==='leave'){
    s.accepted=false;
    try{if(s.pipe?.open)await request(s,data)}finally{end(s)}
    return {left:true}
   }
   const reply=await request(s,data);
   return check(reply,s)
  },
  close:()=>end(current)
 }
}
