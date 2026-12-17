let screenMode='home',originView='home',preview=null,leadSign=1,spinPreview=0,spinPointer=null;
let kitTab=0;
const savedLook=p=>Object.fromEntries([...slotKeys,'hair'].map(k=>[k,p[k]||0]));
const firstLook=code=>({worn:0,legs:0,board:0,helm:0,lensID:0,hair:code==='woman'?1:0});
const deckNames=['全能板','刻滑板','平花板'];
function applyKit(data){
 boardID=baseBoard(data.board);leadSign=data.lead==='left'?-1:1;switchBody(data.avatar,data.hair);changeSuit(data.worn,data.legs,data.board,data.helm,data.lensID);drawNow=true
}
function navTo(dest){
 screenMode=dest;spinPreview=0;spinPointer=null;drawNow=true;
 document.body.classList.toggle('fitting',dest==='fit');document.body.classList.toggle('inHub',dest==='home');
 if(dest==='home'){
  gameLook();
  ui('hubCoins',save.coins+' 雪币');ui('nickname',save.nick);ui('medal',grade()+'　Lv.'+level());ui('experience',level()===50?'MAX':(save.xp%300)+' / 300 XP');
  ui('hubRecord',save.runs+' 次完赛　·　'+(save.total/1000).toFixed(2)+' km　·　'+allStars()+' / 9 ★');
  $('levelProgress').style.width=(level()===50?100:save.xp%300/3)+'%';
  ui('wearing',(save.avatar==='woman'?'女滑手':'男滑手')+' · '+(leadSign===1?'右脚':'左脚')+'在前 · '+deckNames[baseBoard(save.board)]);
 }
 heads()
}
function showGear(shop=false){
 originView=screenMode;preview={...save,looks:{...save.looks}};
 if(save.joined)preview.looks[save.avatar]=savedLook(save);
 kitTab=save.joined?1:0;
 if(!save.joined){preview.worn=0;preview.board=0;preview.legs=0;preview.lead=null;preview.avatar=null}
 $('alias').value=save.joined?save.nick:'';
 vis('cancelFit',save.joined);
 resetRack(shop===true&&save.joined);
 all('[data-avatar]',b=>b.onclick=()=>{
  if(preview.avatar&&!lockedParts(preview).length)preview.looks[preview.avatar]=savedLook(preview);
  preview.avatar=b.dataset.avatar;Object.assign(preview,normalizeGear({...firstLook(preview.avatar),...preview.looks[preview.avatar]}));
  showKit()
 });
 all('[data-tab]',b=>b.onclick=()=>openStep(+b.dataset.tab));
 $('priorTab').onclick=()=>openStep(kitTab-1);
 all('[data-foot]',b=>b.onclick=()=>{preview.lead=b.dataset.foot;showKit()});
 navTo('fit');openStep(kitTab)
}
function openStep(n){
 kitTab=n;
 if(!n){rack.shop=false;rack.confirm=null;ui('cancelFit','取消')}
 $('fitting').classList.toggle('browsing',n>0);
 vis('rack',n>0);vis('gearTools',n>0);vis('wornSlots',n>0);
 vis('editRider',save.joined);vis('toRack',save.joined&&!n);
 if(n>0)chooseCategory(n===2?3:-1);
 ui('fitTitle',save.joined?(n?'装备箱':'滑手设置'):['创建滑手','选择穿搭','选择装饰'][n]);
 all('[data-group]',g=>g.hidden=+g.dataset.group!==n);
 all('[data-tab]',b=>{b.classList.toggle('selected',+b.dataset.tab===n);b.setAttribute('aria-pressed',String(+b.dataset.tab===n))});
 vis('priorTab',!save.joined&&kitTab>0);
 spinPreview=kitTab?-.75*(preview.lead==='left'?-1:1):0;
 showKit();$('settingsBody').scrollTop=0
}
function showKit(){
 function check(b,v){b.classList.toggle('chosen',v);b.setAttribute('aria-pressed',String(v))}
 all('[data-avatar]',b=>check(b,preview.avatar===b.dataset.avatar));
 all('[data-foot]',b=>check(b,preview.lead===b.dataset.foot));
 ui('stanceNote',!preview.lead?'选择站姿后，前后刃方向和摸雪的手会跟着改变。':preview.lead==='left'?'左脚领滑时，向右转是前刃，右手掠雪。向左转是后刃，左手掠雪。':'右脚领滑时，向左转是前刃，左手掠雪。向右转是后刃，右手掠雪。');
 const locked=lockedParts(preview).length;
 const incomplete=!preview.avatar||!preview.lead;
 all('[data-tab]',b=>b.disabled=!save.joined&&+b.dataset.tab>(incomplete?0:kitTab+1));
 $('apply').disabled=incomplete||locked;
 ui('apply',locked?'有 '+locked+' 件未解锁':!preview.avatar?'请选择滑手':!preview.lead?'请先选择站姿':save.joined?'保存装备　→':kitTab===0?'选择穿搭　→':kitTab===1?'选择装饰　→':'进入大厅　→');
 ui('fitType',save.joined?(preview.avatar==='woman'?'女滑手':'男滑手')+'　/　'+allStars()+' ★':'WHITE ARC　/　0'+(kitTab+1)+' OF 03');
 if(kitTab)renderRack();
 applyKit(preview)
}
function initPlayer(){
 initInventory();initRack();
 all('#gender button',b=>b.insertAdjacentHTML('afterbegin',b.dataset.avatar==='woman'?helmetArt(3,3):helmetArt(2,0)));
 $('build').onsubmit=e=>{
  e.preventDefault();if(screenMode!=='fit'||!preview?.lead||!preview.avatar||lockedParts(preview).length)return;
  if(!save.joined&&kitTab<2){openStep(kitTab+1);return}
  preview.looks[preview.avatar]=savedLook(preview);
  Object.assign(save,savedLook(preview),{avatar:preview.avatar,looks:preview.looks});
  const first=!save.joined;
  Object.assign(save,{joined:true,nick:$('alias').value.trim().slice(0,12)||'初雪滑手',lead:preview.lead,worn:preview.worn,legs:preview.legs,board:preview.board});
  commit();applyKit(save);preview=null;refreshHome();navTo(first?'home':originView);checkInvitation()
 };
 $('cancelFit').onclick=()=>{if(save.joined){preview=null;applyKit(save);navTo(originView)}};
 $('fields').onclick=()=>navTo('maps');
 $('classroom').onclick=()=>{navTo('maps');$('school').click()};
 $('hubShop').onclick=()=>showGear(true);$('locker').onclick=()=>showGear();$('achieve').onclick=showProfile;$('myPage').onclick=()=>navTo('home');
 host.addEventListener('pointerdown',e=>{
  if(mode==='ready'&&screenMode!=='maps'&&!panelOpen&&spinPointer===null){spinPointer={id:e.pointerId,x:e.clientX,yaw:spinPreview};host.setPointerCapture(e.pointerId)}
 });
 host.addEventListener('pointermove',e=>{if(spinPointer?.id===e.pointerId)spinPreview=spinPointer.yaw+(e.clientX-spinPointer.x)*.014});
 host.addEventListener('lostpointercapture',()=>spinPointer=null);
 if(!save.joined)showGear();else{applyKit(save);navTo('home')}
}
