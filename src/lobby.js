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
 if(waitForMoves(()=>startAdventure(choice)))return;
 adventureChoice=choice;closePanel();matchType='adventure';startID=0;play()
}
function weeklyLink(week,{name,d,bends,air}){
 const base=location.protocol.startsWith('http')?location.origin+location.pathname:'https://xulilong.github.io/white_arc/';
 return base+'#snow='+encodeURIComponent(JSON.stringify([week,name,d,bends,air]))
}
function openExpeditions(weekly=false){
 const dlg=$('journeyDesk'),w=snowWeek(),board=weeklyResults(w);
 const visitor=readChallenge(location.hash,w),canAdd=visitor&&!board.guests.some(g=>g.name===visitor.name&&byAdventure(g,visitor)<=0);
 const ranks=[...(board.best?[{...board.best,me:true}]:[]),...board.guests].sort(byAdventure);
 const date=new Date(w*604800000+4*86400000),period=(date.getUTCMonth()+1)+'月'+date.getUTCDate()+'日 起';
 const mark=(i)=>save.stamps&(1<<i)?'✦ '+getPiece(...prizeCodes[i].split('-')).name:'◇ '+getPiece(...prizeCodes[i].split('-')).name;
 dlg.dataset.week=weekly?'on':'off';
 dlg.innerHTML='<button id="trekBack" aria-label="返回雪道冒险">‹　雪道冒险</button>'+
 '<div id="trekTabs"><button aria-pressed="'+!weekly+'">奇遇练习</button><button aria-pressed="'+weekly+'">每周挑战</button></div>'+
 (weekly?'<div id="weekTrack"><div><em>WEEK　'+period+'</em><h2>本周同线</h2><p>周一更新　·　距离 / 弧门 / 落稳</p>'+
 (canAdd?'<button id="acceptRival">加入好友　'+safeName(visitor.name)+'　'+visitor.d+' m</button>':'')+
 '<button id="weekPlay">开始挑战　»</button></div><div><h3>好友榜　<small>本机 · 分享链接比成绩</small></h3>'+
 '<div class="weekRanks">'+(ranks.map((v,i)=>'<p class="'+(v.me?'own':'')+'"><i>'+(i+1)+'</i><b>'+safeName(v.name)+(v.me?' · 我':'')+'</b><strong>'+v.d+' m</strong><span>'+v.bends+' / '+v.air+'</span></p>').join('')||'<p>完成本周首滑，留下成绩</p>')+'</div>'+
 (board.best?'<button id="shareBest">复制我的挑战链接　↗</button>':'')+'</div></div>':
 '<div id="trekGrid">'+[3,0,1,2].map((i,k)=>'<button data-trial="'+i+'" style="--plate:url('+atlasPhotos[[2,1,5,10][k]]+')"><small>0'+(k+1)+'　/　'+mark(i)+'</small><b>'+[...events,'山口岔路'][i]+'</b><span>'+['选线过山口','登车连跳','踏冰过河','循烟接应'][k]+'　»</span></button>').join('')+'</div><p class="stampNote">练习不计成绩　·　在正式冒险中收集纪念章，领取装备</p>');
 if(!dlg.open)dlg.showModal();
 $('trekBack').onclick=()=>dlg.close();
 all('#trekTabs button',(b,i)=>b.onclick=()=>openExpeditions(!!i));
 all('#trekGrid button',b=>b.onclick=()=>{
  const i=+b.dataset.trial;
  dlg.close();startAdventure({trial:i===3?{start:624,end:818,seed:7,name:'山口岔路'}:{start:expeditionAt(0)-19,end:expeditionAt(0)+165,seed:i,name:events[i]}})
 });
 if(!weekly)return;
 $('weekPlay').onclick=()=>{dlg.close();startAdventure({weekly:true})};
 if(canAdd)$('acceptRival').onclick=()=>{weeklyEntry(w,visitor);commit();openExpeditions(true)};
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
  ['hubAdventure','雪道冒险','ENDLESS','peaks',best?'最远纪录　'+best.toLocaleString('en-US')+' m':'3 颗心　/　穿越六大雪域','开始冒险',()=>startAdventure()]
 ];
 const images=soloArt.map(layers=>layers.map(src=>'url('+src+')').join(','));
 const arrow=menuArrow;
 panel('单机模式',
  '<div id="soloScene">'+options.map((o,i)=>'<div class="sceneFrame" style="background-image:'+images[i]+'"></div>').join('')+
  '<div class="sceneShade"></div><div class="snowDust"></div>'+
  '<button id="soloBack" aria-label="返回主大厅">'+arrow+'单机模式</button>'+
  raceEntry('soloRules')+
  '<div id="journeyLinks"><button id="trekTrain">奇遇练习</button><button id="trekWeek">每周挑战'+(readChallenge(location.hash,snowWeek())?' •':'')+'</button></div>'+
  '<div id="soloFocus" aria-live="polite" aria-atomic="true"></div>'+
  '<div id="soloStrip" role="group" aria-label="选择单机玩法">'+options.map(([id,name,en,icon],i)=>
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
   (soloIndex===2?'<div class="supplyKey"><b>♥</b> 生存　<b>◆</b> 穿环　<b>ϟ</b> 加速</div>':'');
  $('soloGo').firstElementChild.textContent=action;
  $('soloGo').onclick=launch;vis('soloRules',!soloIndex);vis('journeyLinks',soloIndex===2)
 }
 $('trekTrain').onclick=()=>openExpeditions();
 $('trekWeek').onclick=()=>openExpeditions(true);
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
 panel('滑手档案','<div class="riderCard">'+helmetArt(save.worn,save.lensID)+'<div><b>'+safeName(save.nick)+'</b><small>'+(save.avatar==='woman'?'女滑手':'男滑手')+' · 单板　LV. '+level()+'　'+(max?'MAX':xpText())+'</small>'+
  '<div class="meter"><em style="width:'+(max?100:xpPercent())+'%"></em></div></div><strong>'+grade()+'<small>雪峰分 '+save.summit+' · '+save.rankedWins+' 胜</small></strong></div>'+
  '<div class="rankTrail">'+track+'</div><div class="passStats">'+
  [['累计雪时',snowTime()],['累计里程',odometer()],['完赛',save.runs],...['刻滑','换刃','压转','落地','旗门'].map((n,i)=>[n,save.skill[i]])].map(([n,v])=>'<div>'+n+'<b>'+v+'</b></div>').join('')+'</div>'+
  '<div class="recordTitle">生涯 '+stars+' ★　/　竞速最佳成绩</div><div class="records">'+records+'</div>'+
  '<small class="localHint">'+(stored?'进度保存在当前浏览器':'本机存储不可用，关闭后进度将丢失')+'</small>','profilePage')
}
function applySettings(){
 showSound();
 document.body.classList.toggle('flip',save.swap);document.body.classList.toggle('large',save.buttons>1);
 lowQuality=save.detail==='low'||(smallDevice&&save.detail==='auto');
 resolution=save.detail==='low'?.69:save.detail==='high'?1:smallDevice?.88:1;resize();drawNow=true;
 feel=save.feel;all('[data-feel]',b=>b.classList.toggle('sel',+b.dataset.feel===feel))
}
function settings(){
 let data=[['画面','detail',['流畅','自动','精细'],['low','auto','high']],['转向响应','feel',['柔和','标准','灵敏'],[.77,1,1.22]],['方向杆位置','swap',['左手','右手'],[false,true]],['触控尺寸','buttons',['标准','放大'],[1,1.15]]];
 const icons=['M3 5h18v12H3zm5 15h8M12 17v3','M3 14q2-9 9-9t9 9M12 14l5-6M10 18h4','M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4','M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6M9 9h6v6H9z'];
 panel('滑行设置',data.map(([t,id,names],j)=>'<div class="options"><b>'+artSVG('0 0 24 24','<path d="'+icons[j]+'"/>')+t+'</b>'+names.map((n,i)=>'<button data-opt="'+j+'" data-value="'+i+'">'+n+'</button>').join('')+'</div>').join('')+'<div id="lobbyMix" class="mixControls"></div><p id="settingHint" role="status"></p><div class="settingsActions"><button id="careOpen"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l9 4v6q0 6-9 10-9-4-9-10V6zM8 12l3 3 5-6"/></svg>健康与安全<b>›</b></button><button class="go" id="settingsDone">完成　✓</button></div>','setupPage');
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
   save.buttons>1?'手机动作键已放大，便于双手操作。':'使用标准尺寸，留出更多雪道视野。'
  ][last])
 }
 $('careOpen').onclick=()=>care.settings();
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

