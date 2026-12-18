// A course keeps the same save key across both panoramas. The paths follow
// the painted runs. The 3D flyover and metrics use the actual terrain sampler.
const atlasColors=['#74ffcf','#69d7ff','#ffae5b','#d9acff'];
const atlasMarks=['●','■','▲','◆'];
const atlasScenes=[
 {width:1672,height:941,art:@@ATLAS_WIDE@@,lines:[
  [730,545,'M696 482 C689 524 804 537 731 592 S643 665 664 687'],
  [291,540,'M230 220 C311 263 157 247 226 304 S336 328 284 410 S129 447 269 505 S444 613 657 690'],
  [1149,486,'M1251 395 C1148 424 1306 453 1141 516 S1081 595 977 647'],
  [503,318,'M679 209 C550 246 434 322 538 368 S574 428 692 492'],
  [1417,331,'M1461 300 C1346 343 1441 401 1344 473 S1235 500 1141 519'],
  [879,329,'M921 277 C815 322 920 365 788 433 S698 490 723 515'],
  [572,167,'M760 129 C704 151 710 189 640 213 S602 263 536 286'],
  [1031,174,'M851 145 C856 205 989 188 966 233 S950 263 926 278']
 ]},
 {width:941,height:1672,art:@@ATLAS_TALL@@,lines:[
  [383,888,'M377 820 C467 889 300 952 352 1009'],
  [150,767,'M93 560 C191 621 11 603 113 663 S125 743 80 781 S230 923 327 997'],
  [647,814,'M712 658 C718 715 571 715 641 780 S563 870 544 968'],
  [244,564,'M395 522 C291 563 178 593 267 645 S259 711 276 758 S349 814 376 843'],
  [794,628,'M854 606 C774 661 824 690 833 746 S775 814 721 844 S588 935 566 973'],
  [493,656,'M536 570 C451 629 526 669 418 734 S373 811 385 842'],
  [304,391,'M449 469 C414 486 452 512 398 526 S326 545 305 566'],
  [637,407,'M500 470 C485 510 595 496 565 540 S548 555 542 573']
 ]}
];
// Some lines merge into a shared runout. Only the active descent lights
// the entire runout; unselected routes retain their own hit targets.
const runouts=[
 ['','','',' Q707 500 723 515 C819 577 622 641 664 687',
 ' C1063 548 1077 604 977 647',' C819 577 622 641 664 687',
 ' C478 328 515 357 538 368 S574 428 692 492 C792 562 633 648 664 687',
 ' C815 322 920 365 788 433 S698 490 723 515 C819 577 622 641 664 687'],
 ['','','',' C459 914 309 962 352 1009','',' C463 916 309 962 352 1009',
 ' C234 584 227 614 267 645 S259 711 276 758 S349 814 376 843 C459 914 309 962 352 1009',
 ' C451 629 526 669 418 734 S373 811 385 842 C463 916 309 962 352 1009']
];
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
// Keep trailheads and shared runouts on their painted landmarks, but sample
// lateral movement from the playable descent for the local trail on each peak.
function plotDescent(g,i){
 const id=atlasIds()[i],m=MAPS[id],hit=g.querySelector('.hit');
 if(!m.zone&&!m.ridge)return;
 const length=hit.getTotalLength(),points=[];
 for(let j=0;j<=64;j++){
  const t=j/64,p=hit.getPointAtLength(length*t);
  const x=p.x+centerAt(t*m.len,id)*Math.sin(t*PI)*(atlasTall.matches?1.08:1.65);
  points.push(Math.round(x)+','+Math.round(p.y))
 }
 hit.setAttribute('d','M'+points.join(' L'))
}
function drawAtlas(){
 if(!trailMap.open||atlasFlight)return;
 mountainNav();
 const {width,height,art,lines}=atlasScenes[+atlasTall.matches];
 atlasPan.style.backgroundImage=art.map(src=>'url("'+src+'")').join(',');
 atlasArt.setAttribute('viewBox','0 0 '+width+' '+height);
 atlasArt.innerHTML=lines.map(([x,y,d],i)=>{
  const id=atlasIds()[i],tier=i>>1;
  return '<g data-route="'+i+'" style="--trail:'+atlasColors[tier]+'" class="'+(canRide(id)?'open':'locked')+'">'+
    '<path class="bed" d="'+d+'"/><path class="line" d="'+d+'"/><path class="sparkle" d="'+d+'" pathLength="100"/><path class="hit" d="'+d+'"/></g>'
 }).join('');
 all('#atlasArt g',plotDescent);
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
 const variant=+atlasTall.matches,{lines,width,height}=atlasScenes[variant],point=lines[index];
 all('#atlasArt g',(g,i)=>{
  g.classList.toggle('lit',i===index);
  const d=g.querySelector('.hit').getAttribute('d')+(i===index?runouts[variant][i]:'');
  for(const path of g.querySelectorAll('path:not(.hit)'))path.setAttribute('d',d)
 });
 atlasPan.style.transformOrigin=(25+50*point[0]/width)+'% '+(25+50*point[1]/height)+'%';
 trailMap.style.setProperty('--trail',atlasColors[tier]);
 const kickers=terrainPlans[id].filter(([k])=>k==='big').length;
 $('atlasGrade').innerHTML='<b>'+atlasMarks[tier]+' '+m.grade+'</b><span>'+(m.ridge?'临崖山道':kickers?'大跳台 × '+kickers:m.theme)+'</span>';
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
