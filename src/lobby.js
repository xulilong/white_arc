function canScan(){return location.hostname==='127.0.0.1'&&location.port==='39931'&&location.pathname==='/'}
const stations=[1,0,2];
const starsFor=id=>[0,1,2].map(i=>save.stars[id]&(1<<i)?'★':'☆').join(' ');
const all=(query,fn)=>document.querySelectorAll(query).forEach(fn);
function refreshHome(){
 let fr=matchType==='free',cr=matchType==='career',idx=stations.indexOf(mapID)+1;
 all('#modes button',b=>{b.classList.toggle('active',b.dataset.type===matchType);b.setAttribute('aria-pressed',b.dataset.type===matchType)});
 ui('subname',cr?'雪刃之上　/　0'+idx:course.en+'　/　0'+(mapID+1));
 ui('mapName',course.name);ui('rankName',grade()+' Lv.'+level());
 $('terrainInfo').innerHTML=course.grade+'<i></i>'+(TOTAL/1000).toFixed(2)+' km<i></i>落差 '+course.drop+' m<i></i>'+course.theme;
 vis('launchSpots',fr);vis('chapter',!fr);
 $('where').innerHTML=SECTIONS.map((p,i)=>'<option value="'+i+'">'+p+' · '+(i?(TOTAL-starts[i])+' m':'全程')+'</option>').join('');$('where').value=String(startID);
 ui('chapter',cr?starsFor(mapID)+'　章节任务　›':'弧线竞速　·　玩法　›');
 ui('goal',fr?'穿过 '+(gates.length-gates.filter(g=>g.d<starts[startID]).length)+' 道旗门，滑向'+SECTIONS[3]:cr?course.goals.find((_,i)=>!(save.stars[mapID]&(1<<i)))||'本站已获三星，挑战更高分':'按住蓄能，换刃加成，穿金门抢先');
 ui('launchText',fr?'开始滑行':cr?'开始挑战':'竞速大厅');
 all('#race i',(e,i)=>e.style.left=starts[i+1]/TOTAL*100+'%')
}
function setMap(id){
 startID=0;if(id!==mapID||!!gates[0]?.racing!==isRace()){setTrack(id);rebuild()}
 clearParticles();state=setupCourse();drawNow=true;refreshHome()
}
function choose(delta){let order=matchType==='career'?stations:[0,1,2];setMap(order[(order.indexOf(mapID)+delta+3)%3])}
function menuIdentity(){
 ui('menuNick',save.nick);ui('menuLevel',grade()+'　LV.'+level())
}
function panel(title,html,type=''){
 menuIdentity();
 panelOpen=true;$('panel').className=type;ui('panelName',title);$('details').innerHTML=html;vis('panel',true);$('panel').firstElementChild.scrollTop=0
}
function closePanel(){if(multi.key)return;if(multi.sending)friends?.close();multi.view='';vis('dismiss',true);panelOpen=false;vis('panel',false);refreshHome();drawNow=true}
function overview(){
 let cr=matchType==='career';
 panel(cr?'雪刃之上　·　'+course.name:'竞速规则',cr?
 '<p>'+course.story+'</p><div class="mission">'+course.goals.map((t,i)=>'<p class="'+(save.stars[mapID]&(1<<i)?'won':'')+'">'+(save.stars[mapID]&(1<<i)?'★':'☆')+'　'+t+'</p>').join('')+'</div><p>每完成一个目标就能获得一颗星。三站共九星，可以多次完赛分别收集。</p>':
 '<p>联机房间支持 2–6 人，电脑竞速有 3 名电脑对手。两种比赛统一使用标准板。赛中按赛道位置排名，进度条上的白圈代表你，彩色圆点代表对手。每漏一道门加 1.5 秒，冲线后按用时加罚时排出最终名次。</p><div class="mission"><p><b>走蓝门</b>　从两旗中间穿过。连门和贴近中心都能多蓄能。</p><p><b>出弯回弹</b>　按住'+(touchUI?'「刃」':' Shift ')+'直滑每秒蓄 6 点，稳定刻滑每秒蓄 18 点。干净换刃再加 20 点，松刃回中可获得短加速。</p><p><b>冲刺</b>　能量满 100，直线上'+(touchUI?'点「冲」或从「刃」上滑到「冲」':'按 J')+'提速 2.35 秒。立刃收速，刹车中断。</p><p><b>抢金门</b>　金门和蓝门二选一。金门前 28 米内完成平花压转或空转至少 180° 并落稳，过金门即刻提速并充满能量。</p></div>',
 'brief');
 $('details').insertAdjacentHTML('beforeend','<button id="confirmPlay" class="go">'+(cr?'开始挑战':'竞速大厅')+'　→</button>');
 $('confirmPlay').onclick=()=>{closePanel();play()}
}
function showProfile(){
 panel('滑手档案','<p class="reward">'+grade()+'　LV.'+level()+'　·　'+save.xp+' XP　·　'+allStars()+' / 9 ★</p><div class="meter"><em style="width:'+(level()===50?100:save.xp%300/3)+'%"></em></div><p>完赛 '+save.runs+' 次　累计 '+(save.total/1000).toFixed(2)+' km　'+(level()<50?'升级还需 '+(300-save.xp%300)+' XP':'已达满级')+'</p><div class="resultline">'+['刻滑','换刃','压转','腾空落地','旗门'].map((n,i)=>'<span>'+n+'　'+save.skill[i]+'</span>').join('')+'</div><p>雪刃之上　·　生涯星数 / 竞速最佳总用时</p><div class="mission">'+stations.map(i=>'<p>'+MAPS[i].name+'　　 <b>'+starsFor(i)+'</b>　　 '+(save.times[i+'-race-0']?strtime(save.times[i+'-race-0']):'未完赛')+'</p>').join('')+'</div><p>初雪 0 ★　林线 1 ★　雪脊 3 ★　云海 5 ★　极光 7 ★　雪冠 9 ★</p><small>'+(stored?'进度保存在当前浏览器，换设备不会同步。':'当前无法写入存档，关闭页面后进度将丢失。')+'</small>')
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
 panel('滑行设置',data.map(([t,id,names],j)=>'<div class="options"><b>'+t+'</b>'+names.map((n,i)=>'<button data-opt="'+j+'" data-value="'+i+'">'+n+'</button>').join('')+'</div>').join('')+'<p>自动画质会根据滑行时的帧率调整清晰度。触控支持横竖屏，旋转屏幕时会暂停。</p>');
 function showOpt(){all('[data-opt]',b=>{let [,k,,v]=data[+b.dataset.opt];b.classList.toggle('chosen',save[k]===v[+b.dataset.value]);b.onclick=()=>{save[k]=v[+b.dataset.value];commit();applySettings();requestHD();showOpt()}})}
 showOpt()
}
function initLobby(){
 applySettings();applyKit(save);
 $('where').onchange=e=>{startID=Number(e.target.value);state=setupCourse();drawNow=true;clearParticles();refreshHome();$('where').blur()};
 $('prev').onclick=()=>choose(-1);$('next').onclick=()=>choose(1);
 all('#modes button',btn=>btn.onclick=()=>{if(btn.dataset.type==='race'){menuRaces();return}if(matchType===btn.dataset.type)return;matchType=btn.dataset.type;setMap(matchType==='career'?(stations.find(m=>save.stars[m]!==7)??1):mapID)});
 $('chapter').onclick=overview;$('prefs').onclick=settings;$('profile').onclick=showProfile;$('closet').onclick=showGear;
 $('dismiss').onclick=closePanel;$('panel').onclick=e=>{if(e.target===$('panel'))closePanel()};
 $('phone').onclick=()=>panel('手机试玩','<img class="qrcode" src="/phone.png" alt="同一局域网试玩二维码"><p>手机连接这台电脑所在的 Wi-Fi，扫码后用浏览器打开。请保持电脑唤醒和试玩服务运行。</p>');
 $('school').onclick=()=>{matchType='school';setMap(1);play()};
 refreshHome()
}

