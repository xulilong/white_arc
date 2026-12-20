let screenMode='home',originView='home',preview=null,leadSign=1,spinPreview=0,spinPointer=null;
let kitTab=0;
const savedLook=p=>Object.fromEntries([...slotKeys,'hair'].map(k=>[k,p[k]||0]));
const firstLook=code=>({worn:0,legs:0,board:0,helm:0,lensID:0,pack:1,hair:code==='woman'?1:0});
const deckNames=['全能板','刻滑板','平花板'];
function applyKit(data){
 alpineMode=data.sport==='ski';selectRack(data.sport);
 boardID=baseBoard(data.board);leadSign=!alpineMode&&data.lead==='left'?-1:1;switchBody(data.avatar,data.hair);changeSuit(data.worn,data.legs,data.board,data.helm,data.lensID);drawNow=true
}
function navTo(dest){
 screenMode=dest;spinPreview=0;spinPointer=null;drawNow=true;
 document.body.classList.toggle('fitting',dest==='fit');document.body.classList.toggle('inHub',dest==='home');
 if(dest==='home'){
  gameLook();
  all('[data-ride]',b=>{
   const on=b.dataset.ride===save.sport;
   b.setAttribute('aria-pressed',String(on));
   b.querySelector('small').textContent=on?'Lv.'+level():save.reserve?'Lv.'+level(save.reserve.xp||0):'首滑';
   b.title=on?'当前项目':'切换至'+sportName(b.dataset.ride)+' · 等级和成绩独立'
  });
  $('classroom').classList.toggle('recommended',!save.schoolDone&&(!save.runs||save.checkpoint>0));
  ui('classroomName',save.checkpoint?(save.firstSlide?'继续首滑':'继续练习'):'新手课');
  ui('hubCoins',save.coins.toLocaleString('zh-CN'));ui('nickname',save.nick);ui('plazaGrade',grade()+' · '+save.summit+' 分');ui('medal','Lv.'+level());ui('experience',level()===50?'MAX':xpText());
  ui('hubRecord','雪时 '+snowTime()+'　·　'+odometer());
  $('levelProgress').style.width=(level()===50?100:xpPercent())+'%';
  $('locker').title=(save.avatar==='woman'?'女滑手':'男滑手')+' · '+(alpineMode?'双板 · '+skiTypes[skiShape(save.board)]:(leadSign===1?'右脚':'左脚')+'在前 · '+deckNames[baseBoard(save.board)]);
 }
 heads()
}
// A new rider can revise their draft until the final pass is confirmed.
// Once created, only equipment, hair and stance flow back from the preview.
let identityReview=null;
function showGear(){
 originView=screenMode;preview={...save,looks:{...save.looks}};
 if(save.joined)preview.looks[save.avatar]=savedLook(save);
 kitTab=save.joined?1:0;
 if(!save.joined){preview.worn=0;preview.board=0;preview.legs=0;preview.lead=null;preview.avatar=null}
 $('alias').value=save.joined?save.nick:'';
 vis('cancelFit',save.joined);
 resetRack();
 navTo('fit');openStep(kitTab)
}
function openStep(n,review=false){
 if(!preview||n<0||n>2)return;
 if(!save.joined&&(n||review)&&missingRiderField())return;
 identityReview=review&&!save.joined?{nick:$('alias').value.trim(),avatar:preview.avatar,sport:preview.sport}:null;
 kitTab=n;
 const checking=!!identityReview,locked=save.joined||checking;
 $('fitting').classList.toggle('browsing',n>0);
 $('fitting').classList.toggle('checking',checking);
 vis('rack',n>0);vis('gearTools',n>0);vis('wornSlots',n>0);
 vis('editRider',save.joined);vis('toRack',save.joined&&!n);
 vis('fitTabs',!checking);vis('quickFit',!save.joined&&!n&&!checking);
 vis('riderIdentity',locked);vis('riderChoices',!locked);vis('riderOptions',!checking);
 $('alias').disabled=locked;
 all('[data-avatar],[data-sport]',b=>b.disabled=locked);
 if(locked){
  const identity=identityReview||save;
  ui('idName',identity.nick);
  ui('idGender',identity.avatar==='woman'?'女滑手':'男滑手');
  ui('idSport',sportName(preview.sport));
  ui('idLead',preview.sport==='ski'?'平行站姿':preview.lead==='left'?'左脚在前':'右脚在前');
  vis('idLead',checking)
 }
 ui('lockNote',save.joined?'返回大厅可切换单双板，等级和成绩分开记录':'昵称、性别创建后固定，可在大厅切换单双板');
 ui('priorTab',checking?'返回修改':'上一步');
 $('fitTabs').firstElementChild.textContent=save.joined?'资料':'角色';
 if(n>0)chooseCategory(n===2?7:-1);
 ui('fitTitle',checking?'确认滑手':save.joined?(n?'装备箱':'滑手资料'):['创建滑手','选择穿搭','选择装饰'][n]);
 all('[data-group]',g=>g.hidden=+g.dataset.group!==n);
 all('[data-tab]',b=>{b.classList.toggle('selected',+b.dataset.tab===n);b.setAttribute('aria-pressed',String(+b.dataset.tab===n))});
 vis('priorTab',checking||!save.joined&&kitTab>0);
 spinPreview=n===2&&preview.pack?packAngle():0;
 showKit();$('settingsBody').scrollTop=0
}
function startSchool(){
 if(waitForMoves(startSchool))return;
 matchType='school';setMap(1);play()
}
function missingRiderField(){
 if(!$('alias').value.trim())return '请输入昵称';
 if(!preview.avatar)return '请选择性别';
 if(preview.sport==='ski')return '';
 return preview.lead?'':'请选择站姿'
}
function kitActions(){
 const locked=lockedParts(preview).length;
 const missing=save.joined||identityReview?'':missingRiderField();
 all('[data-tab]',b=>b.disabled=!save.joined&&+b.dataset.tab>(missing?0:kitTab+1));
 $('apply').disabled=!!missing||!!locked;$('quickFit').disabled=$('apply').disabled;
 const action=save.joined?(kitTab?'保存装备　→':'保存调整　→'):identityReview?'确认并开始首滑　»':['选择穿搭　→','选择装饰　→','核对资料　→'][kitTab];
 ui('apply',locked?'有 '+locked+' 件未解锁':missing||action)
}
function showKit(){
 function check(b,v){b.classList.toggle('chosen',v);b.setAttribute('aria-pressed',String(v))}
 const ski=preview.sport==='ski';selectRack(preview.sport);
 vis('stanceHead',!ski);vis('stance',!ski);vis('skiStarter',ski);
 ui('editRider',ski?'滑手资料':'资料与站姿');
 all('[data-sport]',b=>check(b,preview.sport===b.dataset.sport));
 all('[data-avatar]',b=>check(b,preview.avatar===b.dataset.avatar));
 all('[data-foot]',b=>check(b,preview.lead===b.dataset.foot));
 ui('stanceNote',!preview.lead?'哪只脚在前？':preview.lead==='left'?'左转 · 后刃左手　右转 · 前刃右手':'左转 · 前刃左手　右转 · 后刃右手');
 kitActions();
 ui('fitType',identityReview?'WHITE ARC　/　RIDER ID':save.joined?sportName(save.sport)+'　/　'+allStars()+' ★':'WHITE ARC　/　0'+(kitTab+1)+' OF 03');
 if(kitTab)renderRack();
 applyKit(preview)
}
function saveOutfit(draft){
 // Only copy wardrobe fields. Draft identity values never overwrite a created rider.
 const look=savedLook(draft);
 Object.assign(save,look,{looks:{...save.looks,[save.avatar]:look},lead:draft.lead||'left'});
 commit()
}
function initPlayer(){
 initInventory();initRack();initShop();
 all('[data-sport]',b=>b.onclick=()=>{
  if(save.joined||identityReview||!preview||kitTab||b.dataset.sport===preview.sport)return;
  preview.sport=b.dataset.sport;preview.board=0;spinPreview=0;showKit()
 });
 all('[data-ride]',b=>b.onclick=()=>{
  if(screenMode!=='home'||mode!=='ready'||panelOpen||multi.room||b.dataset.ride===save.sport)return;
  const first=!inactiveRide();flushSnow();
  if(!changeDiscipline(b.dataset.ride)){panel('切换未保存','存储空间不足，已保留当前项目。');return}
  matchType='free';practiceDrill=pausedPose=null;coach.index=0;clip=[];clipHead=0;settled=null;
  setMap(1);applyKit(save);navTo('home');
  if(first)startSchool()
 });
 all('#gender button',b=>{
  b.insertAdjacentHTML('afterbegin',b.dataset.avatar==='woman'?helmetArt(3,3):helmetArt(2,0));
  b.onclick=()=>{
   if(save.joined||identityReview||!preview||kitTab||b.dataset.avatar===preview.avatar)return;
   if(preview.avatar&&!lockedParts(preview).length)preview.looks[preview.avatar]=savedLook(preview);
   preview.avatar=b.dataset.avatar;Object.assign(preview,normalizeGear({...firstLook(preview.avatar),...preview.looks[preview.avatar]}));
   showKit()
  }
 });
 $('alias').oninput=()=>{if(preview&&!save.joined&&!identityReview)kitActions()};
 all('[data-tab]',b=>b.onclick=()=>openStep(+b.dataset.tab));
 $('priorTab').onclick=()=>openStep(identityReview?0:kitTab-1);
 all('[data-foot]',b=>b.onclick=()=>{if(!preview||identityReview)return;preview.lead=b.dataset.foot;showKit()});
 $('quickFit').onclick=()=>{
  if(save.joined||missingRiderField())return;
  Object.assign(preview,firstLook(preview.avatar));applyKit(preview);
  openStep(0,true)
 };
 $('build').onsubmit=e=>{
  e.preventDefault();
  if(screenMode!=='fit'||!preview||preview.sport!=='ski'&&!preview.lead||!preview.avatar||lockedParts(preview).length)return;
  const first=!save.joined;
  if(first){
   if(!identityReview){openStep(kitTab===2?0:kitTab+1,kitTab===2);return}
   if(!createIdentity(identityReview))return;
  }
  saveOutfit(preview);applyKit(save);preview=null;identityReview=null;navTo(first?'home':originView);checkInvitation();
  if(first&&!panelOpen)startSchool()
 };
 window.addEventListener('storage',e=>{
  if(e.key!==STORE||save.joined||!e.newValue)return;
  let profile;try{profile=JSON.parse(e.newValue)}catch{return}
  if(profile?.joined)location.reload()
 });
 $('cancelFit').onclick=()=>{if(save.joined){preview=null;applyKit(save);navTo(originView)}};
 $('classroom').onclick=startSchool;
 $('hubShop').onclick=()=>openShop();$('locker').onclick=()=>showGear();$('achieve').onclick=showProfile;
 host.addEventListener('pointerdown',e=>{
  if(mode==='ready'&&!panelOpen&&spinPointer===null){spinPointer={id:e.pointerId,x:e.clientX,yaw:spinPreview};host.setPointerCapture(e.pointerId)}
 });
 host.addEventListener('pointermove',e=>{if(spinPointer?.id===e.pointerId)spinPreview=spinPointer.yaw+(e.clientX-spinPointer.x)*.014});
 host.addEventListener('lostpointercapture',()=>spinPointer=null);
 if(!save.joined)showGear();else{applyKit(save);navTo('home')}
}
