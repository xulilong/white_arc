function racePages(touch,ranked){
 const tuck=touch?'上推收身':'按 W 收身';
 const pages=[
  ['gate','旗门','精准过门','GATE RUN','flag','过门 <b>+100 分</b>，漏门罚 <strong>1.5 秒</strong>','冲线用时加上罚时，用时最短获胜'],
  ['line','换刃','回弹连冲','EDGE BOOST','edge','蓝门走内线，紫门向弯内刻滑 <b>3.5 米</b> 提速','换刃后松刃回中，满能'+(touch?'点「冲」':'按 J')+' 续冲 <b>0.45 秒</b>'],
  ['chase','追击','借风反超','SLIPSTREAM','slip','紧跟对手 <b>0.8 秒</b>，变线加速','落后 <b>16 米</b> 以上，连过两门再'+tuck],
  ['butter','平花','压转提速','BUTTER','turn',(touch?'左右滑「花式」':'按 K 或 L')+' 转 <b>180°</b>，连按两次转 <b>360°</b>','每 <b>85 米</b> 可提速一次，转一圈加速更久'],
  ['air','跳台','腾空喷射','BIG AIR','jump',(touch?'按住「跳」横拖':'按住空格 + C')+'，离台后松开，落稳加速 <b>2.2 秒</b>','转体落稳后'+tuck+'，<b>28 米</b> 内穿金门满能']
 ];
 if(ranked)pages.push(['rank','排位','雪峰对决','RANKED','crown','<b>1v1</b> 比总用时，<b>3v3</b> 比全队总分','第 1 至 6 名得 <b>6 至 1 分</b>，未完赛得 0 分']);
 return pages
}
function briefKey(e){
 if(e.altKey||e.metaKey||e.ctrlKey)return;
 const dir=e.code==='ArrowLeft'?-1:e.code==='ArrowRight'?1:0;
 if(!dir)return;
 e.preventDefault();
 const tabs=Array.from($('briefNav').children);
 if(!e.repeat){
  const current=tabs.findIndex(btn=>btn.getAttribute('aria-pressed')==='true');
  tabs[(current+dir+tabs.length)%tabs.length].click();
  $('briefNext').focus({preventScroll:true})
 }
}
function raceRules(){
 const solo=multi.view==='solo',pages=racePages(touchUI,!solo);
 multi.view=solo?'soloRules':'rules';
 const icons={edge:drills[0].icon,turn:drills[3].icon,jump:drills[8].icon,slip:'M5 8h13l7 8-7 8H5m1-8h13M21 8l7 8-7 8'};
 const icon=k=>icons[k]?artSVG('0 0 32 32','<path d="'+icons[k]+'" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>'):symbolArt(k);
 const back=solo?'单人模式':'竞速大厅';
 panel('竞速规则',`<div id="briefScene">
   <div class="briefHill"></div><div class="snowDust"></div>
   <button id="confirmPlay" aria-label="返回${back}">${menuArrow}竞速规则</button>
   <div id="briefCount"></div>
   <div id="briefCard" aria-live="polite" aria-atomic="true"></div>
   <div id="briefNav" role="group" aria-label="规则章节">${pages.map(([,label,,,key])=>`<button>${icon(key)}<span>${label}</span></button>`).join('')}</div>
   <button id="briefNext"><b></b>${menuArrow+menuArrow}</button>
  </div>`,'soloMenu');
 const screen=$('briefScene');
 screen.querySelector('.briefHill').style.backgroundImage=[atlasPhotos[sectorOf(mapID)]].map(src=>'url('+src+')').join(',');
 let at=0;
 function show(i){
  at=(i+pages.length)%pages.length;
  const [id,,title,en,,a,b]=pages[at];
  screen.dataset.chapter=id;
  $('briefCount').innerHTML=`<b>0${at+1}</b> / 0${pages.length}`;
  $('briefCard').innerHTML=`<div class="briefCopy"><div class="sceneType"><i></i>${en}</div><strong>${title}</strong>
   <div class="briefLine">${a}</div><div class="briefLine">${b}</div></div>
   <div class="briefVisual">${id==='rank'?teamExample():raceDiagram(id)}</div>`;
  all('#briefNav button',(btn,j)=>btn.setAttribute('aria-pressed',String(at===j)));
  $('briefNext').firstElementChild.textContent=at===pages.length-1?'返回'+back:'下一项'
 }
 function select(i){show(i);pulse(540+at*48,.07,.026,780)}
 all('#briefNav button',(btn,i)=>btn.onclick=()=>select(i));
 $('confirmPlay').onclick=backPanel;
 $('briefNext').onclick=()=>at===pages.length-1?backPanel():select(at+1);
 swipeScene(screen,dir=>select(at+dir));show(0);
 $('briefNext').focus({preventScroll:true})
}
function teamExample(){
 const squad=(name,places)=>`<div><strong>${name}</strong><span>${places.map(p=>7-p).join(' + ')} = </span><b>${places.reduce((s,p)=>s+7-p,0)}</b></div>`;
 return `<div class="briefTeams"><small>3v3　·　示例</small>${squad('冰川队',[1,3,5])}${squad('焰峰队',[2,4,6])}<em>雪峰分　胜 +1　负 −1　平 0</em><small>好友房不计分</small></div>`
}
// Each frame shows the intended line even with animation disabled. The moving
// cursor is illustrative and never touches the rider, map or race clock.
function raceDiagram(id){
 const cyan='#61faff',lime='#e1ff45',gold='#ffd653',violet='#cf91ff';
 const gate=(x,y,scale,c=cyan)=>`<g transform="translate(${x} ${y}) scale(${scale})" color="${c}">
  <path d="M-82 0H82" stroke="currentColor" stroke-width="6"/><path d="M-72 -90H72V0H-72Z" fill="url(#passRail)"/>
  ${[-1,1].map(n=>`<g transform="scale(${n} 1)">
   <path d="M65 1 103 13H140L77 -2" fill="#092349" opacity=".4"/>
   <path d="M67 0V-98H76V0Z" fill="#123457" stroke="currentColor" stroke-width="2"/>
   <path fill="currentColor" d="M72-98h29v77H72Z"/><path fill="#06224e" d="M76-71l17-12v9l-10 7 10 7v9L76-63Zm0 21L93-62v9l-10 7 10 7v9L76-42Z"/>
   <path stroke="white" d="M68-97v94M74-96h25" stroke-width="2"/>
  </g>`).join('')}</g>`;
 const badge=(x,y,text,c=lime,w=140)=>`<g transform="translate(${x} ${y}) rotate(-4)"><path d="M0 0h${w}l-11 42H-11Z" fill="#001733" stroke="${c}" stroke-width="1.6"/><text x="${w/2-5}" y="30" text-anchor="middle" font-size="25" font-weight="950" font-style="italic" fill="${c}">${text}</text></g>`;
 const trail=(path,c=lime,secondary=false)=>`<g fill="none" stroke="${c}" stroke-linecap="round">
   <path d="${path}" stroke-width="33" opacity=".12"/><path d="${path}" stroke-width="13" opacity=".35"/>
   <path d="${path}" stroke-width="6" ${secondary?'stroke-dasharray="9 14"':''}/>
   ${secondary?'':`<path d="${path}" stroke="#fff" stroke-width="2"/><g class="lineRider">
    <animateMotion path="${path}" dur="3.35s" rotate="auto" repeatCount="indefinite"/>
    <circle r="23" fill="${c}" fill-opacity=".24" stroke-width="1"/>
    <path d="M-16-14 20 0-16 14-9 0Z" fill="${c}" stroke="#062542" stroke-width="3"/>
   </g>`}</g>`;
 let action;
 if(id==='gate'){
  action=gate(326,106,.54)+gate(196,206,.81)+gate(282,327,1.07)+
   '<path d="M286 319Q74 264 97 198L118 139" stroke="#ff969b" stroke-dasharray="7 9" stroke-width="5" fill="none"/><path d="m83 185 24 24m0-24-24 24" stroke="#ff969b" stroke-width="6"/>'+
   trail('M207 376C258 352 337 344 282 301S112 237 196 186 394 146 302 80')+
   badge(402,231,'+100 分')+badge(41,85,'漏门 +1.5 s','#ff989d',169)
 }else if(id==='line'){
  action=gate(193,206,.82)+gate(401,211,.83,violet)+
   trail('M210 375Q132 280 193 193T299 68',cyan,true)+
   trail('M210 375C225 315 424 273 401 200S270 170 299 68',violet)+
   badge(38,72,'内线',cyan,100)+badge(375,77,'刻滑提速',violet,151)+badge(303,316,'+0.45 s')
 }else if(id==='chase'){
  action=gate(266,271,1.02)+gate(261,164,.66)+
   '<path d="M267 98 187 334H349Z" fill="url(#slipCone)"/>'+
   trail('M269 326 264 63','#ff9271',true)+trail('M269 359Q275 233 261 177C254 126 144 173 149 72')+
   badge(343,94,'0.8 s 跟滑',gold,163)+badge(29,170,'变线',cyan,103)
 }else if(id==='butter'){
  action=trail('M283 375Q222 258 298 46',cyan,true)+
    '<g transform="translate(271 218) scale(1 .72)"><path d="M143 8a143 111 0 1 1-63-101" fill="none" stroke="#e3ff57" stroke-width="8" stroke-linecap="round"/>'+
    '<path d="M56-88 103-77 74-119Z" fill="#e3ff57"/><g class="butterDeck">'+
    '<rect x="-22" y="-119" width="44" height="238" rx="21" fill="#072546" stroke="#e3f8ff" stroke-width="4"/>'+
    '<path stroke="#6ffff9" stroke-width="9" d="M-19-88 19-98M-19-73 19-83M-19 91 19 81"/>'+
    '<path d="m-20-52 40 8v21l-40-8Zm0 88 40-8v21l-40 8Z" stroke="white" stroke-width="3" fill="#659cbc"/></g></g>'+
    badge(23,76,'180° 能量 +20',cyan,202)+badge(345,85,'360° 能量 +30',lime,205)+badge(320,319,'间隔 85 m',cyan,164)
 }else{
  action=gate(401,168,.76,gold)+
   '<path fill="#173966" stroke="#9be7ff" stroke-width="2" d="M65 318H204L258 234V306L204 329H65Z"/><path fill="#c8efff" d="M65 318Q108 291 129 234H258Q243 280 204 318Z"/><path fill="#1394d8" d="M130 283l47-21 29 21-34-10Z"/>'+
   trail('M60 359Q154 322 192 234Q289 -18 401 157L442 86')+
   badge(71,91,'落稳 +2.2 s',lime,178)+badge(342,233,'28 m 金门',gold,166)
 }
 return artSVG('0 0 560 400',`<defs>
  <linearGradient id="snowLane" x2="0" y2="1"><stop stop-color="white" stop-opacity="0"/><stop offset=".28" stop-color="#abe0ff" stop-opacity=".48"/><stop offset=".78" stop-color="#6ba2d1" stop-opacity=".51"/><stop offset="1" stop-color="#1f76ca" stop-opacity="0"/></linearGradient>
  <linearGradient id="passRail" x2="0" y2="1"><stop stop-color="white" stop-opacity="0"/><stop offset="1" stop-color="white" stop-opacity=".36"/></linearGradient>
  <linearGradient id="slipCone" x2="0" y2="1"><stop stop-color="#ffc498"/><stop offset="1" stop-color="#ff845e" stop-opacity="0"/></linearGradient>
 </defs><path d="M156 0H386L559 400H1Z" fill="url(#snowLane)"/>
 <path d="M145 50 18 351M401 50 543 351" stroke="#bcf7ff" stroke-width="2" opacity=".6" stroke-dasharray="12 10"/>
 ${action}`,'raceLines')
}
