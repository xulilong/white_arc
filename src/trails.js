const atlasColors=['#74ffcf','#69d7ff','#ffae5b','#d9acff'];
const atlasMarks=['●','■','▲','◆'];
// Surveyed control points in image percentages (XXYY). The short paths
// converge at the lift bases. Each row follows that district's own terrain.
const atlasPhotos=@@ATLAS_PHOTOS@@;
const atlasPlaces=['月牙港湾','跨河石桥','海角石峰','海岸雪槽','红缆冰川','蓝冰洞','樱花鸟居','松林双桥','天池雪碗','云端飞台','深峡吊桥','极光天文台','货港吊塔','红钢栈桥','温泉地谷','钢厂夜场'];
const skiLines=[
 '2853366145735275 1942185717722182 4625483658466856 15252132194314531473 36243441435451586464 25153022283630485364 3007261623231525 35134323463252526464',
 '4953465942653166 7965686959876897 67175428373829423665 8119923290507965 76226331473845534362 8327753876526368 6908541827332942 6908712572295645',
 '0248135329624177 1556326447745789 1534354849566084 07211734224735525472 11203532494755596774 5520755079579480 30104531483853645979 38174525513065448066',
 '2836205317661080 5159586976768785 46265237504457706282 50326343565471769182 36293444396139704487 45276141725685709383 2714222811390248 48195130563667488466',
 '26392451386627791791 415632692596 49194636324721510774 85376742494841565067 84257242565443645581 6932674760664797 25093019313525423247 68167623563238413556',
 '3659486759826989 73276936974786586765 16302941445258596978 31235334604177598178 70097021533646544267 06172233374752797294 38084616432230294342 78126027534666528460',
 '1661267235805289 78508063687077798194 38072327143207451462 91187830734479516275 49235345415031664577 73085429414330462858 59096220634249526767 41083721433424543166',
 '14502066277635774481 86557964817391899596 19252734214513531459 54224840365136574576 92547559726776778790 20303738384944545156 200720182236 9413882699438655',
 '2754316344753891 5632625661695490 36172335293839483463 80097620512739583380 32163528293541563676 45223533454859695985 24081421202922383646 34104715402046263235',
 '3015563533421455 607956834697 65195433464129481259 84197332574052846487 8010682157333450 9118764476645090 11092137284338713294 88139322773880666189',
 '35216238415041596577 29501956277138724288 49225631514035515068 71146138555353663788 55094424223321393950 61114527373851454562 23084128473541583664 32143926563358455670',
 '4260457352816592 7745666070697895 43223139154405522181 48233736323920453072 64196526683859534275 81197235694664517581 48185222453350394749 58176032684270605473',
 '3666367242785084 615049656378 63424652475935652978 73457652635956725184 63177228723662695378 76227634605152625477 70215130554433503966 92087726674162645477',
 '4358556972736995 715478737894 22204944545354747893 58336147685775657891 38165429484549575362 65157733744662706472 40094424443851435255 57085122542857455762',
 '4264557163787995 6655526871788094 47164733424952606278 87276843624961776888 48335846505557696572 72095126423240455063 37153129283939485466 55155323513247365542',
 '2957466656725190 4638695568615372 43346143635647576285 77526868637645914696 82127832624556625570 87187233714757545160 39093118433149455550 58124924583465485365'
];
// XY control points stay monotone downhill where possible. Small procedural
// bends come from the same centreline used by the camera and course survey.
function atlasPath(code,id){
 const anchors=code.match(/..../g).map(v=>[+v.slice(0,2)*10,+v.slice(2)*5]);
 const points=[],m=MAPS[id],end=anchors.length-1;
 for(let j=0;j<=80;j++){
  const t=j/80,k=Math.min(end-1,Math.floor(t*end)),u=t*end-k;
  const [a,b,c,d]=[-1,0,1,2].map(i=>anchors[clamp(k+i,0,end)]);
  const coord=i=>b[i]+.5*u*(c[i]-a[i]+u*(2*a[i]-5*b[i]+4*c[i]-d[i]+u*(3*(b[i]-c[i])+d[i]-a[i])));
  points.push([Math.round(coord(0)+centerAt(t*m.len,id)*.36*Math.sin(t*PI)),Math.round(coord(1))])
 }
 return points
}
function localAtlas(){
 const used=[],lines=[];
 const tall=atlasTall.matches;
 const box=atlasPan.getBoundingClientRect(),ww=box.width||innerWidth,hh=box.height||innerHeight;
 const width=tall?Math.min(355,123000/ww):Math.max(119,111000/ww),height=Math.max(40,23500/hh);
 const minY=tall?43:114,maxY=tall?441:310;
 // Reserve the lower left for the player’s selection, and distribute pins
 // along their own runs before drawing a leader out to the label.
 skiLines[areaIndex].split(' ').forEach((code,i)=>{
  const route=atlasPath(code,atlasIds()[i]);
  let choice=null,best=Infinity;
  for(let k=6;k<=76;k+=5){
   const [u,v]=route[k];
   for(let dy=-5;dy<=5;dy++)for(let dx=-7;dx<=7;dx++){
    const x=clamp(u+dx*width*.36,width*.71,1000-width*.71),y=clamp(v-height*.5+dy*height*.55,minY,maxY);
    if(used.some(([l,t])=>abs(l-x)<width&&abs(t-y)<height))continue;
    const loss=Math.hypot(x-u,2*(y+height*.47-v))+abs(43-k)*.93;
    if(loss<best){choice=[x,y,u,v];best=loss}
   }
  }
  const [x,y,u,v]=choice||[i%2?745:255,minY+Math.floor(i/2)*(maxY-minY)/3,...route[42]];
  used.push([x,y]);lines.push([x,y,'M'+route.join(' L'),u,v])
 });
 return lines
}

let atlasLines=[];
const trailMap=$('trailMap'),atlasPan=$('atlasPan'),atlasArt=$('atlasArt');
const atlasTall=window.matchMedia('(max-aspect-ratio: 9/10)');
const lowMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
let atlasMode='',atlasIndex=0,atlasFlight=null;
let areaIndex=0;
const atlasIds=()=>districts[areaIndex];
function mountainNav(){
 const basin=areaIndex>>2;
 const button=(k,i,name,active)=>'<button type="button" data-'+k+'="'+i+'" aria-pressed="'+active+'">'+name+'</button>';
 $('basinTabs').innerHTML=valleys.map((name,i)=>button('basin',i,name,i===basin)).join('');
 $('peakTabs').innerHTML=ranges.slice(basin*4,basin*4+4).map((name,i)=>{
  const id=basin*4+i;
  return button('peak',id,name+(districts[id].some(canRide)?'':symbolArt('lock')),id===areaIndex)
 }).join('');
 $('atlasSeals').innerHTML=atlasIds().map(id=>'<i class="'+(canRide(id)?'earned':'')+'"></i>').join('');
 trailMap.dataset.basin=basin;
}
$('mountainNav').onclick=e=>{
 const tab=e.target.closest('button');if(!tab||atlasFlight)return;
 const basin=Number(tab.dataset.basin);
 if(Number.isFinite(basin)&&basin===(areaIndex>>2))return;
 areaIndex=Number.isFinite(basin)?basin*4:+tab.dataset.peak;
 const list=atlasIds();
 atlasIndex=Math.max(0,list.findIndex(i=>canRide(i)&&(atlasMode!=='career'||save.stars[i]!==7)));
 drawAtlas();pulse(710,.12,.03,940)
};
function drawAtlas(){
 if(!trailMap.open||atlasFlight)return;
 mountainNav();
 const width=1000,height=500,lines=atlasLines=localAtlas(),art=[atlasPhotos[areaIndex]];
 atlasPan.style.backgroundImage=art.map(src=>'url("'+src+'")').join(',');
 atlasArt.setAttribute('viewBox','0 0 '+width+' '+height);
 atlasArt.innerHTML=lines.map(([x,y,d,u,v],i)=>{
  const id=atlasIds()[i],tier=i>>1;
  return '<g data-route="'+i+'" style="--trail:'+atlasColors[tier]+'" class="'+(canRide(id)?'open':'locked')+'">'+
    '<path class="bed" d="'+d+'"/><path class="line" d="'+d+'"/><path class="sparkle" d="'+d+'" pathLength="100"/><path class="hit" d="'+d+'"/><line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'"/><circle cx="'+u+'" cy="'+v+'" r="3.8"/></g>'
 }).join('');

 $('atlasPins').innerHTML=lines.map(([x,y],i)=>{
  const id=atlasIds()[i],m=MAPS[id],tier=i>>1,locked=!canRide(id);
  const big=terrainPlans[id].some(([kind])=>kind==='big');
  return '<button type="button" data-trail="'+id+'" style="left:'+100*x/width+'%;top:'+100*y/height+'%;--trail:'+atlasColors[tier]+'" aria-label="'+m.name+' '+m.grade+(big?' 大跳台':m.ridge?' 临崖':'')+(locked?' Lv.'+m.unlock+' 解锁':'')+'"><span><b>'+atlasMarks[tier]+'</b>'+m.name+(big?'<em class="airPin">↗</em>':'')+(locked?symbolArt('lock'):'')+'</span><i></i></button>'
 }).join('');
 all('#atlasPins button',(b,i)=>b.onclick=()=>selectTrail(i));
 selectTrail(atlasIndex,true)
}
function selectTrail(index,initial=false){
 if(atlasFlight)return;
 atlasIndex=index;
 const id=atlasIds()[index],m=MAPS[id],tier=index>>1,open=canRide(id),race=atlasMode==='cpu'||atlasMode==='race'||atlasMode==='host';
 const time=save.times[id+'-'+(atlasMode==='host'?'lan':race?'race':atlasMode)+'-0'];
 all('#atlasPins button',(el,i)=>el.setAttribute('aria-pressed',String(i===index)));
 const width=1000,height=500,point=atlasLines[index];
 all('#atlasArt g',(g,i)=>{
  g.classList.toggle('lit',i===index);
  const d=g.querySelector('.hit').getAttribute('d');
  for(const path of g.querySelectorAll('path:not(.hit)'))path.setAttribute('d',d)
 });
 atlasPan.style.transformOrigin=(25+50*point[0]/width)+'% '+(25+50*point[1]/height)+'%';
 trailMap.style.setProperty('--trail',atlasColors[tier]);
 const kickers=terrainPlans[id].filter(([k])=>k==='big').length;
 $('atlasGrade').innerHTML='<b>'+atlasMarks[tier]+' '+m.grade+'</b><span>'+atlasPlaces[areaIndex]+'　·　'+(m.ridge?'临崖山道':kickers?'大跳台 × '+kickers:m.theme)+'</span>';
 ui('atlasName',m.name);
 const info=survey(id);
 $('atlasMeta').innerHTML=[['全长',Math.round(info.length),'m'],['道宽',Math.round(info.narrow)+'–'+Math.round(info.wide),'m'],['落差',m.drop,'m'],['平均坡度',info.avg.toFixed(1),'°'],['最大坡度',info.maximum.toFixed(1),'°']].map(([n,v,unit])=>'<span>'+n+'<b>'+v+'<em>'+unit+'</em></b></span>').join('');
 const featuresAt=terrainPlans[id].filter(([kind])=>['big','jump','box','rail'].includes(kind));
 const flags=featuresAt.map(([kind,t])=>{
  const x=t*240,y=5-48*elevation(m,m.len*t)/m.drop;
  return '<path d="M'+x+' '+y+'v-9h6l-2 4h-4" fill="#ffdb61" stroke="#ffdc6a" stroke-width="1.8"/>'
 }).join('');
 const marker=info.steepAt/m.len*240;
 const markerY=5-48*elevation(m,info.steepAt)/m.drop;
 ui('atlasRecord',!open?'还差 '+(xpAt(m.unlock)-save.xp)+' XP':time?'个人最佳　'+strtime(time):race?(m.raceGates||[34,18,31][id])+' 道旗门':(m.lift||m.sections[0])+'　→　'+m.sections[3]);
 const dots=Array.from({length:81},(_,i)=>i*3+','+(5-48*elevation(m,m.len*i/80)/m.drop).toFixed(1)).join(' ');
 $('atlasProfile').innerHTML=artSVG('0 0 240 60','<path d="M0 59H240" stroke="currentColor" opacity=".6" stroke-dasharray="4 4"/><polygon points="0,59 '+dots+' 240,59" fill="currentColor" opacity=".13"/><polyline points="'+dots+'" fill="none" stroke="currentColor" stroke-width="3"/>'+flags+'<circle cx="'+marker+'" cy="'+markerY+'" r="5" stroke="#10253c" fill="white"/>');
 const go=$('atlasGo');go.disabled=!open;
 go.innerHTML=!open?symbolArt('lock')+' Lv.'+m.unlock+' 解锁':(atlasMode==='cpu'?'开始竞速':race?'选为赛道':atlasMode==='career'?'开始挑战':'开始滑行')+'<svg viewBox="0 0 29 24"><path fill="currentColor" d="M2 3h7l6 9-10 9h-6l10-9zM14 3h7l6 9-10 9h-7l10-9z"/></svg>';
 vis('atlasSection',!race&&open);
 ui('atlasSection',atlasMode==='career'?'章节任务':'分段练习');
 if(atlasMode==='career'&&open)ui('atlasRecord','第 '+(stations.indexOf(id)+1)+' 站　'+starsFor(id)+'　'+(m.goals.find((_,i)=>!(save.stars[id]&(1<<i)))||'三星达成'));
 if(!initial){
  pulse(540+index*32,.085,.025,870);
  if(!lowMotion.matches)$('atlasName').animate?.([{opacity:0,transform:'translateX(-.24em)'},{opacity:1,transform:'none'}],{duration:210,easing:'ease-out'})
 }
}
const trailBrief=$('trailBrief');
const atlasHeading=()=>atlasMode==='cpu'?'电脑竞速 · 选择赛道':atlasMode==='career'?'生涯 · 雪刃之上':atlasMode==='free'?'自由滑 · 雪道图':'选择赛道';
function openTrails(context,selected=mapID){
 if(mode!=='ready'||trailMap.open)return;
 atlasMode=context;areaIndex=sectorOf(selected);atlasIndex=atlasIds().indexOf(selected);
 ui('trailHeading',atlasHeading());
 ui('atlasCount',context==='career'?'★ '+allStars()+' / '+MAPS.length*3:'Lv.'+level()+'　'+openStations().length+' / '+MAPS.length);

 trailMap.showModal();drawAtlas();
 $('atlasPins').children[atlasIndex].focus({preventScroll:true})
}
function closeTrails(){
 if(trailBrief.open)trailBrief.close();
 if(atlasFlight)endFlight();
 if(trailMap.open)trailMap.close()
}
function launchTrail(section=0){
 const id=atlasIds()[atlasIndex];
 if(!trailMap.open||!canRide(id)||mode!=='ready'||atlasFlight)return;
 closeTrails();
 if(atlasMode==='host'){if(multi.room?.phase==='waiting'&&isHost(multi.room))changeRoomTrail(id);return}
 if(atlasMode==='race'){selectRoomMap(id);return}
 if(panelOpen)closePanel();
 matchType=atlasMode==='cpu'?'race':atlasMode;setMap(id);startID=section;play(atlasMode==='cpu')
}
function showTrailBrief(){
 const id=atlasIds()[atlasIndex],m=MAPS[id],career=atlasMode==='career';
 if(!canRide(id)||atlasFlight||(!career&&atlasMode!=='free'))return;
 ui('briefKicker',career?'CHAPTER　'+String(stations.indexOf(id)+1).padStart(2,'0')+'　/　章节任务':'FREE RIDE　/　选择起滑点');
 ui('briefHeading',m.name);
 ui('briefStory',career?m.story:'');
 vis('briefStory',career);vis('briefPlay',career);
 const info=survey(id);
 $('briefRoutes').innerHTML=career?m.goals.map((goal,i)=>{
  const met=!!(save.stars[id]&(1<<i));
  return '<div class="briefRow'+(met?' achieved':'')+'"><strong>'+(met?'★':'☆')+'</strong>'+goal+'<small>'+(met?'已达成':'待挑战')+'</small></div>'
 }).join(''):m.sections.map((name,i)=>
  '<button class="briefRow" data-section="'+i+'"><strong>0'+(i+1)+'</strong>'+name+'<small>'+(i?'剩余':'全程')+' '+Math.round(info.length-info.chain[m.start[i]])+' m</small><b>›</b></button>'
 ).join('');
 trailBrief.showModal()
}
$('briefRoutes').onclick=e=>{
 const button=e.target.closest('[data-section]');
 if(button&&atlasMode==='free')launchTrail(+button.dataset.section)
};
$('briefPlay').onclick=()=>launchTrail();
$('briefClose').onclick=()=>trailBrief.close();
trailBrief.onclick=e=>{if(e.target===trailBrief)trailBrief.close()};

// Reuse the actual meshes, camera and renderer. Restore the active course key
// immediately: scouting a locked run never changes the lobby, room or save.
function beginFlight(){
 if(atlasFlight||!trailMap.open||mode!=='ready'||lost)return;
 const id=atlasIds()[atlasIndex],active=mapID;
 // Scouting a different course temporarily borrows the active sampler.
 // Finish its geometry before restoring the actual rider's track.
 if(id!==active){setTrack(id);try{rebuild(true)}finally{setTrack(active)}}
 changeHorizon(sectorOf(id));
 atlasFlight={id,progress:0,held:false,last:0};
 mount.visible=false;clearParticles();document.body.classList.add('scouting');
 vis('flightHUD',true);ui('trailHeading',MAPS[id].name);ui('flightName',MAPS[id].sections[0]);
 $('flightBar').value=0;$('atlasClose').focus();drawFlight(performance.now())
}
function drawFlight(now){
 const f=atlasFlight,m=MAPS[f.id],bar=$('flightBar');
 if(!f.held&&f.last)f.progress=Math.min(1,f.progress+clamp((now-f.last)/1000,0,.09)*57/m.len);
 f.last=now;
 const d=f.progress*m.len,p=d-12,far=d+24;
 const h=t=>elevation(m,t),c=t=>centerAt(t,f.id);
 cam.position.set(c(p),h(p)+9.5,-p);
 cam.fov=portrait?68:55;cam.updateProjectionMatrix();
 cam.lookAt(c(far),h(far)+1.1,-far);sky.position.copy(cam.position);
 showTerrain(d,true);
 renderer.render(scene,cam);
 if(!f.held)bar.value=Math.round(f.progress*1000);
 bar.style.setProperty('--at',100*f.progress+'%');
 const angle=Math.atan2(h(d-.5)-h(d+.5),Math.hypot(1,c(d+.5)-c(d-.5)))/rad;
 ui('flightName',m.sections[m.start.filter(t=>t<=d).length-1]);
 ui('flightRead',Math.round(survey(f.id).chain[Math.floor(d)])+' m　'+angle.toFixed(1)+'°');
 if(f.progress>=1&&!f.held){if(!f.end)f.end=now;if(now-f.end>1300)endFlight()}else f.end=0
}
function endFlight(){
 if(!atlasFlight)return;
 const id=atlasFlight.id;atlasFlight=null;
 changeHorizon(-1);
 if(id!==mapID)rebuild();
 mount.visible=true;document.body.classList.remove('scouting');
 ui('trailHeading',atlasHeading());vis('flightHUD',false);drawAtlas();drawNow=true;
 $('atlasWatch').focus({preventScroll:true})
}
const flightBar=$('flightBar');
flightBar.oninput=()=>{if(atlasFlight)atlasFlight.progress=+flightBar.value/1000};
flightBar.onpointerdown=e=>{if(atlasFlight){atlasFlight.held=true;flightBar.setPointerCapture(e.pointerId)}};
flightBar.onlostpointercapture=()=>{if(atlasFlight)atlasFlight.held=false};
$('atlasWatch').onclick=beginFlight;
$('atlasClose').onclick=()=>atlasFlight?endFlight():closeTrails();
$('atlasSection').onclick=showTrailBrief;
$('atlasGo').onclick=()=>launchTrail();
trailMap.addEventListener('cancel',e=>{e.preventDefault();$('atlasClose').click()});
trailMap.addEventListener('close',endFlight);
const cycleTrail=dir=>selectTrail((atlasIndex+dir+atlasIds().length)%atlasIds().length);
trailMap.addEventListener('keydown',e=>{
 if(atlasFlight)return;
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
  e.preventDefault();cycleTrail(e.key==='ArrowRight'?1:-1);
  $('atlasPins').children[atlasIndex].focus({preventScroll:true})
 }else if((e.code==='Space'||e.code==='Enter')&&e.target.closest('#atlasPins')){
  e.preventDefault();if(!e.repeat)launchTrail()
 }
});
atlasArt.onclick=e=>{const g=e.target.closest('[data-route]');if(g)selectTrail(+g.dataset.route)};
let atlasSwipe=null;
atlasPan.addEventListener('pointerdown',e=>{if(e.isPrimary)atlasSwipe=[e.clientX,e.clientY]});
atlasPan.addEventListener('pointerup',e=>{
 if(!atlasSwipe||!e.isPrimary)return;
 const dx=e.clientX-atlasSwipe[0],dy=e.clientY-atlasSwipe[1];atlasSwipe=null;
 if(abs(dx)>46&&abs(dx)>1.5*abs(dy)){
  cycleTrail(dx<0?1:-1);
  // Ignore the synthetic tap produced at the end of a horizontal swipe.
  const swallow=ev=>{ev.preventDefault();ev.stopPropagation()};
  atlasPan.addEventListener('click',swallow,{capture:true,once:true});
  setTimeout(()=>atlasPan.removeEventListener('click',swallow,true),80)
 }
});
atlasPan.addEventListener('pointercancel',()=>{atlasSwipe=null});
if(atlasTall.addEventListener)atlasTall.addEventListener('change',drawAtlas);
else atlasTall.addListener(drawAtlas);

let atlasResize=0;
window.addEventListener('resize',()=>{
 clearTimeout(atlasResize);if(trailMap.open)atlasResize=setTimeout(drawAtlas,100)
});
