// Foreground time is separate from simulated time spent moving on the board.
function makePlayClock(record,day){
 const safe=(n,max)=>Number.isFinite(n)&&n>=0&&n<max?n:0;
 const meter={day,used:record?.day===day?safe(record.used,86400000):0,
  elapsed:safe(record?.elapsed,1800000),pending:record?.pending===true};
 let prior=null;
 function advance(now,today,active,minutes){
  const dt=prior===null?0:Math.max(0,now-prior);
  prior=active?now:null;
  if(today!==meter.day){meter.day=today;meter.used=0}
  meter.used+=dt;meter.elapsed+=dt;
  const interval=minutes*60000;
  if(meter.elapsed>=interval){meter.elapsed%=interval;meter.pending=true}
  return meter
 }
 return {meter,advance}
}

function makeSnowCare(){
 const el=id=>document.getElementById(id),dialog=el('snowCare'),boot=el('boot');
 const version='2026-12-19.2',key='wa-care:'+location.pathname.replace(/index\.html$/,'');
 const today=()=>new Date().toDateString();
 const timeKey=key+':time';
 let saved=null,usage=null,canSave=true;
 try{
  saved=JSON.parse(localStorage.getItem(key));
  usage=JSON.parse(localStorage.getItem(timeKey))
 }catch{canSave=false}
 let agreed=saved?.version===version,guard=saved?.guard===true;
 const clock=makePlayClock(usage,today());
 let screen='',returnButton,choice,launch,inspect,onRestrict;
 let sheets=[],leaf=0,swipe=null;
 let lastWrite=0,hideTimer,roomOK=false,duelOK=false,leaving=false;
 const minutes=()=>guard?15:30;
 function persist(preferences=false){
  try{
   // A background tab flushing play time must never restore withdrawn consent.
   if(preferences)localStorage.setItem(key,JSON.stringify({version:agreed?version:null,guard}));
   if(agreed)localStorage.setItem(timeKey,JSON.stringify(clock.meter));
   lastWrite=performance.now();canSave=true
  }catch{canSave=false}
  el('careStorage').hidden=canSave
 }
 function tick(flush=false){
  if(!agreed||!inspect)return;
  const now=performance.now(),state=inspect();
  const active=!leaving&&!document.hidden&&!dialog.open&&boot.hidden&&!state.paused;
  const meter=clock.advance(now,today(),active,minutes());
  if(active&&meter.pending&&!state.defer){
   meter.pending=false;flush=true;
   el('careBreak').textContent='已游玩 '+minutes()+' 分钟，喝口水，休息一下吧。';
   el('careRadio').hidden=false;clearTimeout(hideTimer);
   hideTimer=setTimeout(()=>el('careRadio').hidden=true,7000)
  }
  if(flush||active&&now-lastWrite>=15000)persist()
 }
 function show(part,title,back){
  dialog.dataset.part=part;
  for(const id of ['careHome','careDoc','careChoice'])el(id).hidden=id!==part;
  el('careTitle').textContent=title;el('careBack').hidden=!back;
  boot.dataset.care='';el('careRadio').hidden=true;
  if(!dialog.open)dialog.showModal();
  dialog.scrollTop=0;el('careTitle').focus({preventScroll:true})
 }
 function close(){
  dialog.close();delete boot.dataset.care;tick()
 }
 function showPrefs(){
  el('careGuard').setAttribute('aria-checked',String(guard));
  el('careGuard').lastElementChild.textContent=guard?'已开启':'未开启';
  el('careExplain').textContent=guard?'已限单人 · 每 15 分钟提醒休息':'开启后仅限单人 · 15 分钟提醒';
  el('careStorage').hidden=canSave;
  const {used,elapsed,pending}=clock.meter;
  el('careToday').textContent=Math.floor(used/3600000)+' 小时 '+Math.floor(used/60000)%60+' 分';
  el('careNext').textContent=pending?'即将提醒':Math.ceil((minutes()*60000-elapsed)/60000)+' 分钟后'
 }
 function home(){
  screen=agreed?'settings':'entry';
  el('careEntry').hidden=el('careIntro').hidden=agreed;
  el('careSettings').hidden=el('careStats').hidden=!agreed;
  el('passName').textContent=agreed?'健康与安全':'雪场通行证';
  showPrefs();show('careHome',el('passName').textContent,false)
 }
 function prompt(title,message,no,yes,done){
  screen='choice';choice=done;
  el('careMessage').textContent=message;
  el('careNo').hidden=!no;el('careNo').textContent=no;el('careYes').textContent=yes;
  show('careChoice',title,false)
 }
 function back(){
  if(screen==='doc'){home();returnButton.focus({preventScroll:true});return}
  if(screen==='settings')close();
  else if(screen==='choice')choice(false);
  else el('careDecline').click()
 }
 el('careBack').onclick=el('careReadBack').onclick=back;
 dialog.addEventListener('cancel',e=>{e.preventDefault();back()});
 dialog.addEventListener('keydown',e=>{
  e.stopPropagation();
  if(screen==='doc'&&['ArrowLeft','ArrowRight'].includes(e.key)){
   e.preventDefault();readPage(leaf+(e.key==='ArrowLeft'?-1:1))
  }
  if(e.key==='Escape'){e.preventDefault();if(!e.repeat)back()}
 });
 function readPage(n){
  leaf=Math.max(0,Math.min(n,sheets.length-1));
  sheets.forEach((s,i)=>s.hidden=i!==leaf);
  el('carePrev').disabled=leaf===0;el('careNextPage').disabled=leaf===sheets.length-1;
  const onRoute=el('careRoute').contains(document.activeElement);
  el('careRoute').replaceChildren(...sheets.map((s,i)=>{
   const btn=document.createElement('button');
   btn.setAttribute('aria-label',s.querySelector('h3').textContent);
   btn.setAttribute('aria-current',String(i===leaf));
   btn.textContent=String(i+1).padStart(2,'0');btn.onclick=()=>readPage(i);
   return btn
  }));
  if(onRoute)el('careRoute').children[leaf].focus({preventScroll:true});
  dialog.scrollTop=0
 }
 el('careNextPage').onclick=()=>readPage(leaf+1);el('carePrev').onclick=()=>readPage(leaf-1);
 el('careDoc').addEventListener('pointerdown',e=>{swipe=e});
 el('careDoc').addEventListener('pointerup',e=>{
  if(!swipe||swipe.pointerId!==e.pointerId)return;
  const dx=e.clientX-swipe.clientX,dy=e.clientY-swipe.clientY;swipe=null;
  if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.5)readPage(leaf-Math.sign(dx))
 });
 dialog.querySelectorAll('[data-care-doc]').forEach(button=>button.onclick=()=>{
  returnButton=button;screen='doc';
  for(const article of dialog.querySelectorAll('article'))article.hidden=article.id!==button.dataset.careDoc;
  sheets=[...el(button.dataset.careDoc).querySelectorAll('section')];readPage(0);
  el('careReadBack').firstChild.textContent=agreed?'返回安全中心 ':'返回雪票 ';
  show('careDoc',button.textContent,true)
 });
 el('careNo').onclick=()=>choice(false);el('careYes').onclick=()=>choice(true);
 el('careGuard').onclick=()=>{
  guard=!guard;duelOK=roomOK=false;if(guard)onRestrict?.();
  if(agreed){clock.advance(performance.now(),today(),false,minutes());persist(true)}
  showPrefs()
 };
 el('careDecline').onclick=()=>{
  prompt('尚未入场','你可以关闭此页面，或返回查看通行证及条款。',null,'返回雪票',home)
 };
 el('careAccept').onclick=()=>{
  if(agreed||screen!=='entry')return;
  agreed=true;persist(true);close();watchDownload();launch()
 };
 el('careDone').onclick=close;
 el('careWithdraw').onclick=()=>prompt('撤回同意','将退出游戏并返回雪票。本机滑手存档会保留。','取消','撤回并退出',yes=>{
  if(!yes)return home();
  agreed=false;duelOK=roomOK=false;onRestrict?.();persist(true);location.reload()
 });
 return {
  enter(start){
   launch=start;
   if(agreed)return launch();
   clearTimeout(bootTimer);home()
  },
  watch(read,restrict){
   onRestrict=restrict;
   inspect=read;
   window.addEventListener('storage',e=>{
    if(e.key===timeKey&&e.newValue&&document.hidden){
     try{Object.assign(clock.meter,makePlayClock(JSON.parse(e.newValue),today()).meter)}catch{}
    }
    if(e.key!==key&&e.key!==null)return;
    let value;
    try{value=JSON.parse(e.newValue)}catch{return}
    if(value?.version!==version||guard!==!!value.guard){
     // Re-enter through the same gate, including active rooms and invitation links.
     agreed=false;location.reload()
    }
   });
   setInterval(()=>tick(),1000);
   document.addEventListener('visibilitychange',()=>tick(true));
   window.addEventListener('pagehide',()=>{leaving=true;tick(true)});
   window.addEventListener('pageshow',()=>{leaving=false;tick()})
  },
  settings(){home();tick(true);showPrefs()},
  get guarded(){return guard},
  get canRecord(){return agreed&&!guard},
  async allowRoom(direct,duel=false){
   if(!agreed||guard)return false;
   if(duel?duelOK:roomOK)return true;
   return new Promise(resolve=>{
    prompt(duel?'真人排位':'联机须知',(duel?'将匹配陌生滑手，对方可见昵称、穿搭和成绩。':'房内玩家可见你的昵称、穿搭和成绩。')+(direct?
     duel?'直连时对手可能看到你的 IP。':'好友直连可能暴露双方 IP，请只邀请熟人。':
     '房间服务器将处理你的滑手资料和操作数据，用于同步比赛。')+(duel?'请使用化名。':'请使用化名和临时口令。'),'返回',duel?'同意并匹配':'同意并联机',yes=>{
      if(duel)duelOK=yes;else roomOK=yes;close();resolve(yes)
    })
   })
  }
 }
}
