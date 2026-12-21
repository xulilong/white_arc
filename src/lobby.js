function canScan(){return location.hostname==='127.0.0.1'&&location.port==='39931'&&location.pathname==='/'}
function nearbyMaps(chosen){
 const next=nextStation(chosen);
 return next===chosen?[chosen]:[chosen,next]
}
function trailButton(){
 return '<button type="button" class="allTrails">'+symbolArt('peaks')+'<strong>雪道图</strong><small>'+openStations().length+' / '+MAPS.length+' 已开</small></button>'
}
const starsFor=id=>[0,1,2].map(i=>save.stars[id]&(1<<i)?'★':'☆').join(' ');
const all=(query,fn)=>document.querySelectorAll(query).forEach(fn);
function refreshCourseHUD(){
 all('#race i',(e,i)=>e.style.left=(Number.isFinite(starts[i+1])?mileage(starts[i+1])/survey().length*100:(i+1)*25)+'%')
}
function setMap(id){
 if(!canRide(id)&&multi.room?.map!==id)id=1;
 startID=0;if(id!==mapID||courseStyle!==styleKey()){setTrack(id);rebuild()}
 clearParticles();state=setupCourse();drawNow=true;refreshCourseHUD()
}
function menuIdentity(){
 ui('menuNick',save.nick);ui('menuLevel',grade()+'　LV.'+level())
}
function panel(title,html,type=''){
 menuIdentity();
 panelOpen=true;$('panel').className=type;ui('panelName',title);$('details').innerHTML=html;vis('panel',true);$('panel').firstElementChild.scrollTop=0;drawNow=true
}
function startAdventure(choice={}){
 const begin=()=>startAdventure(choice);
 if(waitForMoves(begin)||waitForTrail(begin))return;
 adventureChoice={...choice,resumeBreak:!choice.weekly&&!choice.fresh};closePanel();matchType='adventure';startID=0;play()
}
function weeklyLink(week,{name,d,bends,air}){
 const base=location.protocol.startsWith('http')?location.origin+location.pathname:'https://xulilong.github.io/white_arc/';
 return base+'#snow='+encodeURIComponent(JSON.stringify([week,name,d,bends,air]))
}
// Polylines on a 24-unit grid, in the same order as logLabels.
const trailSeals=[
 '1 13 7 12 6 22M17 22 15 13 22 9M4 9 9 5 14 4 20 5 17 2M20 5 17 8',
 '3 18 8 11 5 11 10 3 13 8M10 21 17 9 14 9 18 3 23 11 20 11 23 18 12 18M17 18 17 22',
 '3 3 9 8 15 8 21 3 19 13 12 21 5 13 3 3M6 12 10 14M18 12 14 14M10 18 14 18',
 '2 12 9 3 13 9 16 6 22 14M2 16 7 16 12 12 16 13 17 16 15 18 13 17M6 21 18 21 21 19 21 16',
 '3 5 9 9 15 9 20 3 21 14 13 21 4 15 3 5M4 15 9 13 12 16 16 13 20 15M10 18 14 18',
 '12 10 18 6 23 6 19 12 15 13 12 21 9 13 5 12 1 6 6 6 12 10M12 10 12 6 15 5',
 '2 15 20 5M14 4 21 5 18 11M5 13 5 18 9 21 14 21 18 17 18 13 15 9 10 8 6 10',
 '4 21 4 8 12 3 20 8 20 21M8 21 8 11 12 8 16 11 16 21M2 21 10 21M14 21 22 21',
 '5 17 5 5 8 3 16 3 19 5 19 17 5 17M5 11 19 11M12 4 12 10M8 14 9 14M15 14 16 14M8 17 4 22M16 17 20 22M7 20 17 20',
 '2 7 9 4 15 6 22 4 21 17 15 20 9 18 2 20 2 7M15 6 11 11 15 12 9 18',
 '12 2 20 5 20 13 18 17 12 22 6 17 4 13 4 5 12 2M12 7 12 16M8 11 16 11',
 '6 3 21 3M14 3 14 7M2 5 4 11 11 14 20 14 22 11 18 7 12 7 9 10 4 9M14 15 14 21 18 21',
 '2 14 8 10 7 5 9 4 13 8 20 4 22 5 21 7 16 12 18 20 16 21 12 15 5 18 2 14',
 '3 16 8 5 14 2 21 7 22 16 17 21 6 21 3 16M6 21 9 12 14 8 18 12 17 21M8 5 9 12M14 2 14 8',
 '2 15 6 13 10 7 15 5 19 6 22 9 16 9 14 12 15 16 20 18M2 20 8 18 13 20 22 20',
 '2 13 5 13 8 5 11 20 15 2 18 15 20 11 23 11',
 '3 17 6 13 6 8 9 5 15 5 18 8 18 13 21 17 3 17M12 5 12 2M10 20 12 22 14 20',
 '2 13 5 19 12 21 19 19 22 13 2 13M7 10 5 6 8 2M13 10 11 6 14 2M18 10 16 6 19 2',
 '1 21 7 8 11 11 16 8 23 21 1 21M12 10 9 15 13 14 11 20M6 3 9 5M13 6 14 2M18 5 21 3',
 '2 14 5 11 8 11 10 8 14 8 17 12 20 12 22 14 21 17 3 17 2 14M6 17 12 22 17 17M12 8 12 2M9 5 12 2 15 5',
 '7 19 6 16 10 10 14 10 18 16 16 20 8 20 7 19M4 8 5 11M9 4 10 7M15 4 14 7M20 8 19 11',
 '2 19 8 11 12 17 15 14 21 20 2 20M18 3 14 4 12 7 13 11 16 12 20 10 17 8 17 4',
 '2 4 5 9 10 11M6 2 7 7 10 11 14 11 17 7 18 2M14 11 19 9 22 4M10 11 4 11 9 15 11 21 13 21 15 15 20 11 14 11',
 '4 12 8 7 13 9 18 6M9 14 13 9 15 14 12 17M2 16 5 19 19 19 22 16M13 4 14 2 16 4 15 6 13 4'
];
function openBook(index=0){
 const dlg=$('journeyDesk'),book=fieldBook(index);
 const marks=book.cards.map(({id,name,own,detail,kit},j)=>{
  const badge=artSVG('0 0 24 24','<path d="M'+trailSeals[id]+'"/>');
  return '<div class="imprint'+(own?' found':'')+(kit?' award':'')+'"><small>'+(own?'✓':'◇')+'　'+(detail?'':('0'+(8*(index%3)+j+1)).slice(-2))+'</small>'+(kit?kitArt(localItem(byCode.get(kit)),'medal'):'')+(detail?'<em>'+detail+'</em>':badge)+'<b>'+name+'</b></div>'
 });
 dlg.innerHTML='<section class="snowBook"><button id="trekBack">‹　冒险模式</button>'+
  '<div class="trailBook"><div class="bookTitle"><h2>'+book.title+'</h2><em>'+book.total+(book.goal?' / '+book.goal:' 次完滑')+'</em></div>'+
  '<div class="stampField">'+marks.join('')+'</div>'+
  '<div class="bookFoot"><span>'+book.prize+'</span><button id="leafLeft" aria-label="上一页">‹</button><i>'+(index+1)+' / '+bookPages+'</i><button id="leafRight" aria-label="下一页">›</button></div></div></section>';
 dlg.firstElementChild.style.backgroundImage='linear-gradient(#03132ccb,#05183093,#041127eb),url("'+atlasPhotos[[1,6,11,3,9,5,8,11,3,6][index]]+'")';
 if(!dlg.open)dlg.showModal();
 $('trekBack').onclick=()=>dlg.close();
 $('leafLeft').onclick=()=>openBook((index+bookPages-1)%bookPages);
 $('leafRight').onclick=()=>openBook((index+1)%bookPages)
}
function openWeekly(){
 const dlg=$('journeyDesk'),w=snowWeek(),board=weeklyResults(w);
 const visitor=readChallenge(location.hash,w),canAdd=visitor&&!board.guests.some(g=>g.name===visitor.name&&byAdventure(g,visitor)<=0);
 const ranks=[...(board.best?[{...board.best,me:true}]:[]),...board.guests].sort(byAdventure);
 const date=new Date(w*604800000+4*86400000),period=(date.getUTCMonth()+1)+'月'+date.getUTCDate()+'日 起';
 dlg.innerHTML='<button id="trekBack" aria-label="返回冒险模式">‹　冒险模式</button>'+
 '<div id="weekTrack"><div><em>WEEK　'+period+'</em><h2>本周同线</h2><p>周一更新　·　距离 / 弧门 / 落稳</p>'+
 (canAdd?'<button id="acceptRival">加入好友　'+safeName(visitor.name)+'　'+visitor.d+' m</button>':'')+
 '<button id="weekPlay">开始挑战　»</button></div><div><h3>好友榜　<small>本机 · 分享链接比成绩</small></h3>'+
 '<div class="weekRanks">'+(ranks.map((v,i)=>'<p class="'+(v.me?'own':'')+'"><i>'+(i+1)+'</i><b>'+safeName(v.name)+(v.me?' · 我':'')+'</b><strong>'+v.d+' m</strong><span>'+v.bends+' / '+v.air+'</span></p>').join('')||'<p>完成本周首滑，留下成绩</p>')+'</div>'+
 (board.best?'<button id="shareBest">复制我的挑战链接　↗</button>':'')+'</div></div>';
 if(!dlg.open)dlg.showModal();
 $('trekBack').onclick=()=>dlg.close();
 $('weekPlay').onclick=()=>{dlg.close();startAdventure({weekly:true,fromSolo:true})};
 if(canAdd)$('acceptRival').onclick=()=>{weeklyEntry(w,visitor);commit();openWeekly()};
 if(board.best)$('shareBest').onclick=async()=>{
  const url=weeklyLink(w,board.best);
  try{await navigator.clipboard.writeText(url);ui('shareBest','已复制　✓')}
  catch{
   const field=document.createElement('input');field.readOnly=true;field.value=url;
   $('shareBest').replaceWith(field);field.select()
  }
 }
}
const soloArt=@@SOLO_ART@@;
let soloIndex=0;
const menuArrow='<svg aria-hidden="true" viewBox="0 0 30 40"><path d="M6 3h7l13 17-16 17H3l16-17Z" fill="currentColor"/></svg>';
const raceEntry=id=>'<button class="raceEntry" type="button" id="'+id+'">'+symbolArt('flag')+'竞速规则</button>';
function menuSolo(){
 if(mode!=='ready'||multi.key)return;
 multi.view='solo';
 const stage=firstStory(),best=save.bestAdventure||0;
 const options=[
  ['soloRace','电脑竞速','RACE','flag','3 名对手　/　自选赛道','选择赛道',()=>openTrails('cpu',canRide(mapID)?mapID:1)],
  ['hubStory','生涯模式','CAREER','crown',MAPS[stage].name+'　·　★ '+allStars()+' / '+MAPS.length*3,'选择章节',()=>openTrails('career',stage)],
  ['soloAdventure','冒险模式','ENDLESS','peaks',best?'历史最佳　'+distanceText(best):'3 颗心　/　无限雪道','开始冒险',()=>startAdventure({fromSolo:true})]
 ];
 const images=soloArt.map(layers=>layers.map(src=>'url('+src+')').join(','));
 const arrow=menuArrow;
 panel('单人模式',
  '<div id="soloScene">'+options.map((o,i)=>'<div class="sceneFrame" style="background-image:'+images[i]+'"></div>').join('')+
  '<div class="sceneShade"></div><div class="snowDust"></div>'+
  '<button id="soloBack" aria-label="返回主大厅">'+arrow+'单人模式</button>'+
  '<div id="journeyLinks"><button id="fields" aria-label="雪道图，进入自由滑">雪道图</button>'+raceEntry('soloRules')+
  '<button id="trekBook">冒险图鉴</button><button id="trekWeek">每周挑战'+(readChallenge(location.hash,snowWeek())?' •':'')+'</button></div>'+
  '<div id="soloFocus" aria-live="polite" aria-atomic="true"></div>'+
  '<div id="soloStrip" role="group" aria-label="选择单人玩法">'+options.map(([id,name,en,icon],i)=>
   '<button id="'+id+'" aria-pressed="false"><span style="background-image:'+images[i]+'"></span><b>'+name+'</b></button>'
  ).join('')+'</div>'+
  '<button id="soloGo"><b></b>'+arrow+arrow+'</button></div>','soloMenu');
 const screen=$('soloScene');
 function focusMode(index){
  soloIndex=(index+options.length)%options.length;
  const [,title,en,icon,sub,action,launch]=options[soloIndex];
  screen.dataset.scene=soloIndex;
  all('.sceneFrame',(frame,i)=>frame.classList.toggle('on',i===soloIndex));
  all('#soloStrip button',(b,i)=>b.setAttribute('aria-pressed',String(i===soloIndex)));
  $('soloFocus').innerHTML='<div class="sceneType"><em>0'+(soloIndex+1)+'</em><i></i>'+en+'</div>'+
   '<strong>'+title+'</strong><div class="soloMeta">'+symbolArt(icon)+sub+'</div>'+
   (soloIndex===2?'<div class="supplyKey"><b>♥</b> 驿站和沿途共补血 '+medLimit+' 次　<b>◆</b> 穿环　<b>ϟ</b> 加速　满 300 m 可救援一次</div>':'');
  $('soloGo').firstElementChild.textContent=action;
  $('soloGo').onclick=launch;vis('soloRules',!soloIndex);vis('fields',soloIndex!==2);
  vis('trekBook',soloIndex===2);vis('trekWeek',soloIndex===2)
 }
 $('fields').onclick=()=>openTrails('free',canRide(mapID)?mapID:1);
 $('trekBook').onclick=()=>openBook(8);
 $('trekWeek').onclick=()=>openWeekly();
 focusMode(soloIndex);
 all('#soloStrip button',(b,i)=>b.onclick=()=>{
  if(i===soloIndex)options[i][6]();
  else{focusMode(i);pulse(455+i*86,.08,.03,750)}
 });
 swipeScene(screen,dir=>focusMode(soloIndex+dir));
 $('soloBack').onclick=backPanel;$('soloRules').onclick=raceRules;
 $('soloGo').focus({preventScroll:true})
}
function swipeScene(screen,turn){
 let pointer=null;
 screen.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0||e.target.closest('button'))return;
  pointer={x:e.clientX,y:e.clientY,id:e.pointerId};screen.setPointerCapture(e.pointerId)
 };
 screen.onpointerup=e=>{
  if(e.pointerId!==pointer?.id)return;
  const dx=e.clientX-pointer.x,dy=e.clientY-pointer.y;pointer=null;
  if(abs(dx)>Math.max(36,abs(dy)*1.4))turn(dx<0?1:-1)
 };
 screen.onpointercancel=()=>{pointer=null};
}
function soloKey(e){
 if(e.altKey||e.metaKey||e.ctrlKey)return;
 if(e.code==='ArrowLeft'||e.code==='ArrowRight'){
  e.preventDefault();
  if(!e.repeat){
   $('soloStrip').children[(soloIndex+(e.code==='ArrowLeft'?2:1))%3].click();
   $('soloGo').focus({preventScroll:true})
  }
 }else if((e.code==='Space'||e.code==='Enter')&&!$('soloScene').contains(e.target)){
  e.preventDefault();if(!e.repeat)$('soloGo').click()
 }
}
function backPanel(){
 if(multi.key)return;
 if(multi.view==='soloRules'){menuSolo();return}
 if(multi.view==='roomForm'||multi.view==='rules'){menuRaces();return}
 closePanel()
}
function closePanel(){
 if(multi.key)return;
 if(multi.sending)friends?.close();
 multi.view='';vis('dismiss',true);panelOpen=false;vis('panel',false);drawNow=true
}
function showProfile(){
 const stars=allStars(),max=level()===50;
 const track=levels.map(([points,title])=>'<span class="'+(points<=Math.max(0,save.summit)?'passed ':'')+(grade()===title?'now':'')+'"><i></i>'+title+'<small>'+points+' 分</small></span>').join('');
 const records=openStations().filter(i=>save.stars[i]||save.times[i+'-race-0']||save.priorTimes?.[i+'-race-0']||i===mapID).map(i=>{
  const best=save.times[i+'-race-0'],prior=save.priorTimes?.[i+'-race-0'];
  return '<div>'+courseArt(i)+'<strong>'+MAPS[i].name+'</strong><span>'+starsFor(i)+'</span><b>'+(best?strtime(best):prior?'旧版 '+strtime(prior):'未完赛')+'</b></div>'
 }).join('');
 panel('滑手档案','<div class="riderCard">'+helmetArt(save.worn,save.lensID)+'<div><b>'+safeName(save.nick)+'</b><small>'+(save.avatar==='woman'?'女滑手':'男滑手')+' · '+sportName(save.sport)+'　LV. '+level()+'　'+(max?'MAX':xpText())+'</small>'+
  '<div class="meter"><em style="width:'+(max?100:xpPercent())+'%"></em></div></div><strong>'+grade()+'<small>雪峰分 '+save.summit+' · '+save.rankedWins+' 胜</small></strong></div>'+
  '<div class="rankTrail">'+track+'</div><div class="passStats">'+
  [['累计雪时',snowTime()],['累计里程',odometer()],['完赛',save.runs],...['刻滑','换刃','压转','落地','旗门'].map((n,i)=>[n,save.skill[i]])].map(([n,v])=>'<div>'+n+'<b>'+v+'</b></div>').join('')+'</div>'+
  '<div class="recordTitle">生涯 '+stars+' ★　/　竞速最佳成绩</div><div class="records">'+records+'</div>'+
  '<small class="localHint">'+(stored?'单双板成绩分开记录，雪币共用 · 存于当前浏览器':'本机存储不可用，关闭后进度将丢失')+'</small>','profilePage')
}
function applySettings(){
 showSound();
 document.body.classList.toggle('flip',save.swap);document.body.classList.toggle('large',save.buttons>1);
 lowQuality=save.detail==='low'||(smallDevice&&save.detail==='auto');
 resolution=save.detail==='low'?.69:save.detail==='high'?1:smallDevice?.88:1;resize();drawNow=true;
 feel=save.feel;all('[data-feel]',b=>b.classList.toggle('sel',+b.dataset.feel===feel))
}
function settings(){
 let data=[['画面','detail',['流畅','自动','精细'],['low','auto','high']],['转向响应','feel',['柔和','标准','灵敏'],[.77,1,1.22]],['方向杆位置','swap',['左手','右手'],[false,true]],['触控尺寸','buttons',['标准','放大'],[1,1.15]],['触屏控刃','manualEdge',['摇杆立刃','经典按键'],[false,true]]];
 const icons=['M3 5h18v12H3zm5 15h8M12 17v3','M3 14q2-9 9-9t9 9M12 14l5-6M10 18h4','M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4','M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6M9 9h6v6H9z','M3 20Q22 16 11 12T21 4M6 21Q25 17 14 13T22 6'];
 panel('滑行设置',data.map(([t,id,names],j)=>'<div class="options"><b>'+artSVG('0 0 24 24','<path d="'+icons[j]+'"/>')+t+'</b>'+names.map((n,i)=>'<button data-opt="'+j+'" data-value="'+i+'">'+n+'</button>').join('')+'</div>').join('')+'<div id="lobbyMix" class="mixControls"></div><p id="settingHint" role="status"></p><div class="settingsActions"><button id="careOpen"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l9 4v6q0 6-9 10-9-4-9-10V6zM8 12l3 3 5-6"/></svg>健康与安全<b>›</b></button>'+(webStats.available&&!care.guarded?'<button id="statsOpen">体验改进 · '+(webStats.enabled()?'开':'关')+'</button>':'')+'<button class="go" id="settingsDone">完成　✓</button></div>','setupPage');
 volumeControls($('lobbyMix'));
 function showOpt(last=0){
  all('[data-opt]',b=>{
   const [label,k,,v]=data[+b.dataset.opt],picked=save[k]===v[+b.dataset.value];
   b.classList.toggle('chosen',picked);b.setAttribute('aria-pressed',String(picked));
   b.setAttribute('aria-label',label+' · '+b.textContent);
   b.onclick=()=>{save[k]=v[+b.dataset.value];commit();applySettings();requestHD();showOpt(+b.dataset.opt)}
  });
  ui('settingHint',[
   {low:'优先保证帧率，适合性能有限的手机。',auto:'根据滑行帧率自动调整清晰度，旋转屏幕时会暂停单人滑行。',high:'优先显示雪面和装备细节，可能增加耗电。'}[save.detail],
   '柔和适合长弯，灵敏适合快速连续换刃。',save.swap?'右手控制方向，左手做动作。':'左手控制方向，右手做动作。',
   save.buttons>1?'手机动作键已放大，便于双手操作。':'使用标准尺寸，留出更多雪道视野。',edgeHelp()
  ][last])
 }
 $('careOpen').onclick=()=>{
  if(webStats.available)$('snowCare').addEventListener('close',settings,{once:true});
  care.settings()
 };
 if($('statsOpen'))$('statsOpen').onclick=ridePrivacy;
 $('settingsDone').onclick=closePanel;
 showOpt()
}
function initLobby(){
 volumeControls($('pauseMix'));applySettings();applyKit(save);
 $('prefs').onclick=settings;
 $('dismiss').onclick=backPanel;$('panel').onclick=e=>{if(e.target===$('panel'))backPanel()};
 $('phone').onclick=()=>panel('手机试玩','<img class="qrcode" src="/phone.png" alt="同一局域网试玩二维码"><p>手机连接这台电脑所在的 Wi-Fi，扫码后用浏览器打开。请保持电脑唤醒和试玩服务运行。</p>');
 refreshCourseHUD()
}

