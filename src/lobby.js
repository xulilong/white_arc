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
function refreshHome(){
 let fr=matchType==='free',cr=matchType==='career',idx=stations.indexOf(mapID)+1;
 all('#modes button',b=>{b.classList.toggle('active',b.dataset.type===matchType);b.setAttribute('aria-pressed',b.dataset.type===matchType)});
 ui('subname',cr?'雪刃之上　/　0'+idx:course.en+'　/　0'+idx);
 ui('mapName',course.name);ui('rankName',grade()+' Lv.'+level());
 $('terrainInfo').innerHTML=course.grade+'<i></i>'+(survey().length/1000).toFixed(2)+' km<i></i>落差 '+course.drop+' m<i></i>'+course.theme;
 vis('launchSpots',fr);vis('chapter',!fr);
 ui('spotLength',startID?'剩余 '+remainingMetres(starts[startID])+' m':'全程');
 const spots=$('where');
 if(spots.dataset.map!==String(mapID)){
  spots.dataset.map=mapID;
  spots.innerHTML=SECTIONS.map((p,i)=>'<button data-spot="'+i+'"><i></i>'+p+'</button>').join('');
 }
 all('#where button',(b,i)=>b.setAttribute('aria-pressed',String(i===startID)));
 const order=nearbyMaps(mapID);
 const stamp=order.join(',')+'@'+openStations().length;
 if($('mountains').dataset.order!==stamp){
  $('mountains').dataset.order=stamp;
  $('mountains').innerHTML=order.map(i=>'<button data-slope="'+i+'">'+courseArt(i)+'<strong>'+MAPS[i].name+'</strong><small></small></button>').join('')+trailButton()
 }
 all('#mountains [data-slope]',b=>{
  const i=+b.dataset.slope;
  b.setAttribute('aria-pressed',String(i===mapID));
  b.querySelector('small').textContent=cr?starsFor(i):MAPS[i].grade+'　'+(survey(i).length/1000).toFixed(2)+' km'
 });
 ui('chapter',cr?starsFor(mapID)+'　章节任务　›':'弧线竞速　·　玩法　›');
 ui('goal',fr?'穿过 '+(gates.length-gates.filter(g=>g.d<starts[startID]).length)+' 道旗门，滑向'+SECTIONS[3]:cr?course.goals.find((_,i)=>!(save.stars[mapID]&(1<<i)))||'本站已获三星，挑战更高分':'跟滑借风　·　换刃连冲　·　落地加速');
 ui('launchText',fr?'开始滑行':cr?'开始挑战':'竞速大厅');
 all('#race i',(e,i)=>e.style.left=mileage(starts[i+1])/survey().length*100+'%')
}
function setMap(id){
 if(!canRide(id)&&multi.room?.map!==id)id=1;
 startID=0;if(id!==mapID||!!gates[0]?.racing!==isRace()){setTrack(id);rebuild()}
 clearParticles();state=setupCourse();drawNow=true;refreshHome()
}
function choose(delta){setMap(nextStation(mapID,delta))}
function menuIdentity(){
 ui('menuNick',save.nick);ui('menuLevel',grade()+'　LV.'+level())
}
function panel(title,html,type=''){
 menuIdentity();
 panelOpen=true;$('panel').className=type;ui('panelName',title);$('details').innerHTML=html;vis('panel',true);$('panel').firstElementChild.scrollTop=0
}
let raceReturn=null;
function backPanel(){
 if(multi.view==='roomForm'&&!multi.key){menuRaces();return}
 if(multi.key)return;
 const from=raceReturn;
 closePanel();
 if(from){
  matchType=from.matchType;setMap(from.mapID);
  startID=from.startID;state=setupCourse();refreshHome();navTo('home')
 }
}
function closePanel(){if(multi.key)return;raceReturn=null;if(multi.sending)friends?.close();multi.view='';vis('dismiss',true);panelOpen=false;vis('panel',false);refreshHome();drawNow=true}
function overview(){
 const cr=matchType==='career';
 const quests=course.goals.map((t,i)=>{
  const met=save.stars[mapID]&(1<<i);
  return '<div class="quest'+(met?' met':'')+'"><i>'+(met?'★':'☆')+'</i><b>'+t+'</b><small>'+(met?'已达成':('0'+(i+1)))+'</small></div>'
 }).join('');
 const rules=[
  ['flag','抢线过门','过门 +100 分　漏门 +1.5 秒　按含罚用时排名'],
  ['peaks','回弹连冲','换刃 → 松刃回中 → 满能'+(touchUI?'点冲':'按 J')+'　+0.45 秒'],
  ['plus','借风超越','跟滑 0.8 秒 → 左右变线'],
  ['peaks','双线出弯','蓝门抄近道　紫门向弯内刻滑 3.5 米提速'],
  ['crown','花式金门','180° 落稳 → 收身提速 → 28 米内穿金门满能']
 ];
 panel(cr?'雪刃之上':'竞速规则',cr?
  '<div class="chapterArt">'+courseArt(mapID)+'<div><small>CHAPTER　0'+(stations.indexOf(mapID)+1)+'</small><b>'+course.name+'</b></div><em>'+starsFor(mapID)+'</em></div>'+
  '<p class="chapterStory">'+course.story+'</p>'+quests+'<p class="chapterTip">每项 1 ★　可分次完成</p>':
  '<div class="briefIntro">真人 2–6 人　 /　电脑 3 名对手　 /　标准板</div>'+
  rules.map(([icon,name,text])=>'<div class="raceRule">'+symbolArt(icon)+'<div><b>'+name+'</b><p>'+text+'</p></div></div>').join(''),
  'brief');
 $('details').insertAdjacentHTML('beforeend','<button id="confirmPlay" class="go">'+(cr?'开始挑战':'竞速大厅')+'　»</button>');
 $('confirmPlay').onclick=()=>{closePanel();play()}
}
function showProfile(){
 const stars=allStars(),max=level()===50;
 const track=levels.map(([points,title])=>'<span class="'+(points<=stars?'passed ':'')+(grade()===title?'now':'')+'"><i></i>'+title+'<small>'+points+' ★</small></span>').join('');
 const records=openStations().map(i=>{
  const best=save.times[i+'-race-0'],prior=save.priorTimes?.[i+'-race-0'];
  return '<div>'+courseArt(i)+'<strong>'+MAPS[i].name+'</strong><span>'+starsFor(i)+'</span><b>'+(best?strtime(best):prior?'旧版 '+strtime(prior):'未完赛')+'</b></div>'
 }).join('');
 panel('滑手档案','<div class="riderCard">'+helmetArt(save.worn,save.lensID)+'<div><b>'+safeName(save.nick)+'</b><small>'+(save.avatar==='woman'?'女滑手':'男滑手')+' · 单板　LV. '+level()+'　'+(max?'MAX':save.xp%300+' / 300 XP')+'</small>'+
  '<div class="meter"><em style="width:'+(max?100:save.xp%300/3)+'%"></em></div></div><strong>'+grade()+'<small>★ '+stars+' / '+MAPS.length*3+'</small></strong></div>'+
  '<div class="rankTrail">'+track+'</div><div class="passStats">'+
  [['累计雪时',snowTime()],['累计里程',odometer()],['完赛',save.runs],...['刻滑','换刃','压转','落地','旗门'].map((n,i)=>[n,save.skill[i]])].map(([n,v])=>'<div>'+n+'<b>'+v+'</b></div>').join('')+'</div>'+
  '<div class="recordTitle">生涯星数　/　竞速最佳成绩</div><div class="records">'+records+'</div>'+
  '<small class="localHint">'+(stored?'进度保存在当前浏览器':'本机存储不可用，关闭后进度将丢失')+'</small>','profilePage')
}
function applySettings(){
 soundOn=save.audio;$('sound').classList.toggle('off',!soundOn);
 document.body.classList.toggle('flip',save.swap);document.body.classList.toggle('large',save.buttons>1);
 lowQuality=save.detail==='low'||(smallDevice&&save.detail==='auto');
 resolution=save.detail==='low'?.69:save.detail==='high'?1:smallDevice?.88:1;resize();drawNow=true;
 feel=save.feel;all('[data-feel]',b=>b.classList.toggle('sel',+b.dataset.feel===feel))
}
function settings(){
 let data=[['画面','detail',['流畅','自动','精细'],['low','auto','high']],['转向响应','feel',['柔和','标准','灵敏'],[.77,1,1.22]],['方向杆位置','swap',['左手','右手'],[false,true]],['触控尺寸','buttons',['标准','放大'],[1,1.15]]];
 const icons=['M3 5h18v12H3zm5 15h8M12 17v3','M3 14q2-9 9-9t9 9M12 14l5-6M10 18h4','M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4','M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6M9 9h6v6H9z'];
 panel('滑行设置',data.map(([t,id,names],j)=>'<div class="options"><b>'+artSVG('0 0 24 24','<path d="'+icons[j]+'"/>')+t+'</b>'+names.map((n,i)=>'<button data-opt="'+j+'" data-value="'+i+'">'+n+'</button>').join('')+'</div>').join('')+'<p id="settingHint" role="status"></p><div class="settingsActions"><button id="careOpen"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l9 4v6q0 6-9 10-9-4-9-10V6zM8 12l3 3 5-6"/></svg>健康与安全<b>›</b></button><button class="go" id="settingsDone">完成　✓</button></div>','setupPage');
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
 applySettings();applyKit(save);
 $('where').onclick=e=>{
  const b=e.target.closest('[data-spot]');if(!b)return;
  startID=Number(b.dataset.spot);state=setupCourse();drawNow=true;clearParticles();refreshHome()
 };
 $('mountains').onclick=e=>{if(e.target.closest('.allTrails'))return openTrails('choose');const b=e.target.closest('[data-slope]');if(b&&+b.dataset.slope!==mapID)setMap(+b.dataset.slope)};
 $('prev').onclick=()=>choose(-1);$('next').onclick=()=>choose(1);
 all('#modes button',btn=>btn.onclick=()=>{if(btn.dataset.type==='race'){menuRaces();return}if(matchType===btn.dataset.type)return;matchType=btn.dataset.type;setMap(matchType==='career'?firstStory():mapID)});
 $('chapter').onclick=overview;$('prefs').onclick=settings;$('profile').onclick=showProfile;$('closet').onclick=showGear;
 $('dismiss').onclick=backPanel;$('panel').onclick=e=>{if(e.target===$('panel'))backPanel()};
 $('phone').onclick=()=>panel('手机试玩','<img class="qrcode" src="/phone.png" alt="同一局域网试玩二维码"><p>手机连接这台电脑所在的 Wi-Fi，扫码后用浏览器打开。请保持电脑唤醒和试玩服务运行。</p>');
 $('school').onclick=()=>{matchType='school';setMap(1);play()};
 refreshHome()
}

