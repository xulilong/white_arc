let screenMode='home',originView='home',preview=null,leadSign=1,spinPreview=0,spinPointer=null;
const helmetNames=['曜石黑','冰川白','雾霾蓝','珊瑚红'],visorNames=['银灰','琥珀','青碧','极光紫'];
let kitTab=0;
const savedLook=p=>({worn:p.worn,legs:p.legs,board:p.board,helm:p.helm,lensID:p.lensID,hair:p.hair});
const firstLook=code=>({worn:0,legs:0,board:0,helm:0,lensID:0,hair:code==='woman'?1:0});
const jacketNames=['雾白','橘焰','冰蓝','极光紫','绯红'],legNames=['松绿','炭灰','藏青','午夜紫','曜黑'];
const deckNames=['全能板','刻滑板','平花板'];
const deckNotes=['均衡的转弯与回弹，适合熟悉雪道。','入弯更快，腾空时间略短。','压板后接起跳，回弹滞空更久，转弯稍缓。'];
function applyKit(data){
 boardID=data.board;leadSign=data.lead==='left'?-1:1;switchBody(data.avatar,data.hair);changeSuit(data.worn,data.legs,data.board,data.helm,data.lensID);drawNow=true
}
function navTo(dest){
 screenMode=dest;spinPreview=0;spinPointer=null;drawNow=true;
 document.body.classList.toggle('fitting',dest==='fit');document.body.classList.toggle('inHub',dest==='home');
 if(dest==='home'){
  gameLook();
  ui('nickname',save.nick);ui('medal',grade()+'　Lv.'+level());ui('experience',level()===50?'MAX':(save.xp%300)+' / 300 XP');
  ui('hubRecord',save.runs+' 次完赛　·　'+(save.total/1000).toFixed(2)+' km　·　'+allStars()+' / 9 ★');
  $('levelProgress').style.width=(level()===50?100:save.xp%300/3)+'%';
  ui('wearing',(save.avatar==='woman'?'女滑手':'男滑手')+' · '+(leadSign===1?'右脚':'左脚')+'在前 · '+deckNames[save.board]);
 }
 heads()
}
function showGear(){
 originView=screenMode;preview={...save,looks:{...save.looks}};kitTab=save.joined?1:0;
 if(!save.joined){preview.worn=0;preview.board=0;preview.legs=0;preview.lead=null;preview.avatar=null}
 $('alias').value=save.joined?save.nick:'';
 ui('fitTitle',save.joined?'装备箱':'创建滑手');ui('fitType',save.joined?'LOCKER　/　'+allStars()+' ★':'WHITE ARC　/　01');
 vis('cancelFit',save.joined);
 const palette=(key,names,col)=>suits.map((v,i)=>{
  let usable=v[6]<=allStars();
  return '<button type="button" data-field="'+key+'" data-idx="'+i+'" aria-label="'+names[i]+(usable?'':'，需要 '+v[6]+' 星')+'" '+(usable?'':'disabled')+' style="--swatch:'+v[col]+'"><i></i><span>'+(usable?names[i]:v[6]+' ★')+'</span></button>'
 }).join('');
 $('coats').innerHTML=palette('worn',jacketNames,4);$('pants').innerHTML=palette('legs',legNames,5);
 $('decks').innerHTML=deckNames.map((n,i)=>'<button type="button" data-field="board" data-idx="'+i+'"><i class="artboard d'+i+'"></i><span>'+n+'</span></button>').join('');
 const swatches=(key,names,colors)=>names.map((n,i)=>'<button type="button" data-field="'+key+'" data-idx="'+i+'" style="--swatch:'+colors[i]+'"><i></i><span>'+n+'</span></button>').join('');
 $('shells').innerHTML=swatches('helm',helmetNames,['#172332','#e9eef2','#517ea8','#e76957']);
 $('lenses').innerHTML=swatches('lensID',visorNames,['linear-gradient(120deg,#a6c7e2,#4b6584)','#ffab29','#4cfce0','#f65feb']);
 all('[data-avatar]',b=>b.onclick=()=>{
  if(preview.avatar)preview.looks[preview.avatar]=savedLook(preview);
  preview.avatar=b.dataset.avatar;Object.assign(preview,preview.looks[preview.avatar]||firstLook(preview.avatar));
  showKit()
 });
 all('[data-tab]',b=>b.onclick=()=>openStep(+b.dataset.tab));
 $('priorTab').onclick=()=>openStep(kitTab-1);
 all('[data-field]',b=>b.onclick=()=>{if(!b.disabled){preview[b.dataset.field]=Number(b.dataset.idx);showKit()}});
 all('[data-foot]',b=>b.onclick=()=>{preview.lead=b.dataset.foot;showKit()});
 navTo('fit');openStep(kitTab)
}
function openStep(n){
 kitTab=n;
 all('[data-group]',g=>g.hidden=+g.dataset.group!==n);
 all('[data-tab]',b=>{b.classList.toggle('selected',+b.dataset.tab===n);b.setAttribute('aria-pressed',String(+b.dataset.tab===n))});
 vis('priorTab',!save.joined&&kitTab>0);
 spinPreview=kitTab===2?-1.04*(preview.lead==='left'?-1:1):0;
 showKit();$('settingsBody').scrollTop=0
}
function showKit(){
 function check(b,v){b.classList.toggle('chosen',v);b.setAttribute('aria-pressed',String(v))}
 all('[data-field]',b=>check(b,preview[b.dataset.field]===Number(b.dataset.idx)));
 all('[data-avatar]',b=>check(b,preview.avatar===b.dataset.avatar));
 all('[data-foot]',b=>check(b,preview.lead===b.dataset.foot));
 ui('stanceNote',!preview.lead?'选择站姿后，前后刃方向和摸雪的手会跟着改变。':preview.lead==='left'?'左脚领滑时，向右转是前刃，右手掠雪。向左转是后刃，左手掠雪。':'右脚领滑时，向左转是前刃，左手掠雪。向右转是后刃，右手掠雪。');
 ui('coatText',jacketNames[preview.worn]);ui('legText',legNames[preview.legs]);
 ui('deckDesc',deckNotes[preview.board]);
 ui('helmText',helmetNames[preview.helm]);ui('lensText',visorNames[preview.lensID]);
 ui('storageHint',save.joined?'可用道具 '+save.items.length+' 件　·　配饰只改变外观。':'全部装饰免费试穿，可在装备箱里随时更换。');
 const incomplete=!preview.avatar||!preview.lead;
 all('[data-tab]',b=>b.disabled=!save.joined&&+b.dataset.tab>(incomplete?0:kitTab+1));
 $('apply').disabled=incomplete;
 ui('apply',!preview.avatar?'请选择滑手':!preview.lead?'请先选择站姿':save.joined?'保存装备　→':kitTab===0?'选择穿搭　→':kitTab===1?'选择装饰　→':'进入大厅　→');
 ui('fitType',save.joined?(preview.avatar==='woman'?'女滑手':'男滑手')+'　/　'+allStars()+' ★':'WHITE ARC　/　0'+(kitTab+1)+' OF 03');
 applyKit(preview)
}
function initPlayer(){
 all('#gender button',b=>b.insertAdjacentHTML('afterbegin',b.dataset.avatar==='woman'?helmetArt(3,3):helmetArt(2,0)));
 $('build').onsubmit=e=>{
  e.preventDefault();if(screenMode!=='fit'||!preview?.lead||!preview.avatar)return;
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
 $('locker').onclick=showGear;$('achieve').onclick=showProfile;$('myPage').onclick=()=>navTo('home');
 host.addEventListener('pointerdown',e=>{
  if(mode==='ready'&&screenMode!=='maps'&&!panelOpen&&spinPointer===null){spinPointer={id:e.pointerId,x:e.clientX,yaw:spinPreview};host.setPointerCapture(e.pointerId)}
 });
 host.addEventListener('pointermove',e=>{if(spinPointer?.id===e.pointerId)spinPreview=spinPointer.yaw+(e.clientX-spinPointer.x)*.014});
 host.addEventListener('lostpointercapture',()=>spinPointer=null);
 if(!save.joined)showGear();else{applyKit(save);navTo('home')}
}
