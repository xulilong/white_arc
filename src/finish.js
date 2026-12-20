// Normalise CPU times (seconds) and authoritative room ticks without re-ranking a race.
function finishRace(s,room){
 if(!room){
  const r=settled.result;
  return {...r,complete:true,done:true,miss:s.checked-s.pass,rows:r.rows.map(a=>({
   ...a,done:true,suit:a.player?save.worn:a.suit,lens:a.player?save.lensID:0,name:a.player?save.nick:a.name
  }))}
 }
 const complete=room.phase==='complete';
 const rows=room.players.map(p=>({
  team:p.team,racePoints:p.racePoints,name:p.nick,player:p.id===room.me,suit:p.suit,lens:p.lens,done:p.done,out:p.out,
  rank:complete?Number(p.rank)||null:null,lineRank:Number(p.line)||null,d:p.d,miss:p.checked-p.pass,
  time:p.tick/120,penalty:(p.checked-p.pass)*1.5,final:p.done?p.score/120:Infinity
 })).sort((a,b)=>a.final-b.final||(a.done?a.time-b.time:Number(a.out)-Number(b.out)||b.d-a.d));
 const me=rows.find(a=>a.player);
 return {...me,total:me.final,complete,rows}
}
function finishGap(r){
 if(!r.complete)return r.rows.filter(a=>a.done).length+' / '+r.rows.length+' 人冲线';
 if(!r.done)return '';
 const best=r.rows[0].final,next=r.rows[1];
 if(r.rank===1&&next?.rank===1)return '并列冠军';
 if(r.rank===1&&!next?.done)return '冠军';
 const diff=r.rank===1?next.final-best:r.total-best;
 return (r.rank===1?'领先 ':'距冠军 ')+(diff<.01?'不足 0.01':diff.toFixed(2))+' 秒'
}
function finishRows(r){
 const labels=['名次','滑手','冲线用时','罚时','总成绩'];
 return '<div class="finishList" role="table" aria-label="竞速成绩" style="--entries:'+r.rows.length+'">'+
  '<div class="finishColumns" role="row">'+labels.map(k=>'<span role="columnheader">'+k+'</span>').join('')+'</div>'+
  r.rows.map((a,i)=>{
   const rank=a.rank||'–';
   return '<div class="finishEntry'+(a.player?' mine':'')+'" role="row" style="--order:'+i+'">'+
    '<b role="cell" data-rank="'+rank+'">'+rank+'</b>'+
    '<div role="cell" class="finishName">'+(a.team==null?helmetArt(a.suit,a.lens):'<b style="color:'+teamTint(a.team)+'">'+teamName(a.team)[0]+(a.racePoints==null?'':' '+a.racePoints)+'</b>')+'<span>'+safeName(a.name)+'</span>'+(a.player?'<small>你</small>':'')+'</div>'+
    (a.done?'<span role="cell">'+strtime(a.time)+'</span><span role="cell" class="timePenalty">+'+a.penalty.toFixed(1)+'</span><strong role="cell">'+strtime(a.final)+'</strong>':
     '<span role="cell" aria-colspan="3" class="finishPending">'+(a.out?'未完赛':'滑行中…')+'</span>')+'</div>'
  }).join('')+'</div>'
}
function finishStats(s,unlock){
 if(matchType==='adventure'){
  const report=adventureReport(s,settled);
  if(unlock)report[2][2].push(['升级奖励',unlock]);
  return '<div class="rideReport">'+report.map(([title,value,rows])=>
   '<section><h3>'+title+'</h3><strong>'+safeName(value)+'</strong>'+
   rows.map(([label,n])=>'<div>'+label+'<b>'+safeName(n)+'</b></div>').join('')+'</section>'
  ).join('')+'</div>'
 }
 const values=[['技巧与旗门',(s.points+s.chain).toLocaleString('en-US')],['通过旗门',s.pass+' / '+(gates.length-gateOffset)],['最高连门','×'+s.bestStreak],
  ['干净换刃',s.turns],['最长刻滑',s.bestArc.toFixed(1)+' m'],s.carveGates?['紫门提速',s.carveGates]:['出弯回弹',s.bonus],
  ['花式完成',s.tricks],['花式金门',s.goldCount],['冲刺次数',s.boosts],
  ['最高时速',(s.peak*3.6).toFixed(1)+' km/h'],['摔倒次数',s.fails],['滑行距离',Math.round(s.snowMeters)+' m']];
 if(s.chases)values.push(['连门追击',s.chases]);
 if(s.jumps)values.push(['跳台落稳',s.rampLands+' / '+s.jumps]);
 if(s.contacts||s.savedHits)values.push(['滑手接触',s.contacts],['碰撞救回',s.savedHits]);
 if(matchType==='race'||matchType==='lan')values.push(['回弹连冲',s.links],['借风超越',s.windPasses+' / '+s.slings],['落地加速',s.pumps],['花式提速',s.styleCount]);
 return '<div class="finishMetrics">'+values.map(([n,v])=>'<div>'+n+'<b>'+safeName(v)+'</b></div>').join('')+'</div>'
}
let hitElapsed=0;
function showLastHit(s){
 hitElapsed=0;
 ui('hitStatus',canRescue(s)?'♡ ♡ ♡　可呼叫救援':'♡ ♡ ♡　冒险结束');
 if(canRescue(s)&&audio&&save.audio&&save.snowVolume)loadTheme('rotor');
 ui('hitReason',s.why);
 ui('hitAdvice',s.advice);
 clearKeys();mode='lastHit';heads()
}
function finishSolo(s){
 const story=matchType==='career',school=matchType==='school',z=settled;
 if(matchType==='adventure'){
  const weekly=s.week!=null,pb=z.score>z.old;
  // The stylesheet lives in static/, while the atlas URLs are relative to the game.
  const photo=new URL(atlasPhotos[adventureVista(s.d)],document.baseURI).href;
  $('finishScreen').style.setProperty('--recapPhoto','url("'+photo+'")');
  ui('finishCourse',journeyZone(s.d));ui('resultLabel','返回成绩');ui('finishMode',weekly?'每周挑战':'雪道冒险');
  ui('finishTitle',s.retired?'顺利收板':s.why||'本次冒险');
  const [digits,unit]=distanceText(z.score).split(' ');
  $('finishTime').innerHTML=digits+' <small>'+unit+'</small>';
  $('finishTime').style.setProperty('--digits',Math.max(5,digits.length));
  const best=pb?(z.old?(weekly?'本周新纪录':'个人新纪录')+'　+'+distanceText(z.score-z.old):'首次纪录'):(weekly?'本周最佳 ':'历史最佳 ')+distanceText(z.old);
  $('finishDelta').classList.toggle('record',pb);
  $('finishDelta').innerHTML='<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M8 4h16v9a8 8 0 0 1-16 0ZM8 7H2q0 10 7 10M24 7h6q0 10-7 10M16 21v7m-7 0h14"/></svg>'+best;
  ui('finishAdvice',s.advice||'');
  const goal=canRescue(s)?rescueGoal(s,z):null;
  ui('finishLine',s.retired?(valleyRecap(s)||'雪迹已记录'):pb||goal?'':resultChase(z));
  if(goal){
   const marker=$('finishObjective');
   marker.setAttribute('aria-label',goal.prefix+goal.accent+goal.suffix+'，'+goal.detail);
   const ctx=marker.getContext('2d');
   ctx.clearRect(0,0,marker.width,marker.height);
   paintRescueGoal(ctx,goal,0,0,marker.width)
  }
  $('finishPlace').innerHTML='';$('resultView').innerHTML='';
  return
 }
 const first=!!s.firstSlide&&lesson===firstMoves.length;
 const title=story?'生涯挑战':s.advanced?'进阶练习':school?'新手课程':'自由滑行';
 let items,headline,delta;
 if(story){
  headline='挑战完成';delta=z.earned?'新获 '+z.earned+' 颗星':'本站 '+starCount(save.stars[mapID])+' / 3 星';
  items=z.goals.map(g=>[g.name,g.done?'★ 已达成':'☆ 未达成',g.done])
 }else if(first){
  headline='首滑完成';delta='基础动作已掌握';
  items=[[firstMoves[0],'✓ 已掌握',true],[firstMoves.slice(1,3).join(' · '),'✓ 已掌握',true],[firstMoves.slice(3).join(' · '),'✓ 已掌握',true]]
 }else if(school){
  const offset=s.advanced?firstMoves.length:0;
  headline=lesson===lessons.length?(s.advanced?'进阶完成':'课程通过'):'继续练习';delta=(lesson-offset)+' / '+(lessons.length-offset)+' 项';
  items=[['已学动作',(lesson-offset)+' 项'],['下一步',lessons[lesson]||(s.advanced?'雪道冒险':'首场竞速')],['技巧得分',z.score]]
 }else{
  if(!startID)s.transfer=transferFrom(mapID,contact(s)>0);
  headline='顺利抵达';delta=z.old&&z.score>z.old?'个人新高':SECTIONS[3];
  items=[['技巧与旗门',z.score.toLocaleString('en-US')+' 分',true],s.transfer!=null?['换乘 · '+ranges[sectorOf(s.transfer)],MAPS[s.transfer].name]:['本项最高',Math.max(z.score,z.old).toLocaleString('en-US')+' 分'],['最快用时',strtime(Math.min(z.actual,z.bestT))]]
 }
 ui('resultLabel',story?'章节目标':school?'训练进度':'滑行成绩');
 ui('finishMode',title);ui('finishTitle',headline);ui('finishTime',first?'4 / 4':strtime(s.t));ui('finishDelta',delta);
 ui('finishLine',first?'进阶练习　·　'+lessons[5]+'、起跳和冲刺':school?(s.firstLessonClear?'首次通关　共获 200 雪币':lesson===lessons.length?'已掌握全部基础动作':'已学动作将从下一项继续'):'通过 '+s.pass+' 道旗门　·　干净换刃 '+s.turns+' 次');
 $('finishPlace').innerHTML='<span class="finishWord">'+(school?'SKILL':story?'STORY':'FREE')+'<br>'+(school?'LAB':story?'RUN':'RIDE')+'</span>';
 $('resultView').innerHTML='<div class="finishGoals">'+items.map(([n,v,ok])=>'<div'+(ok?' class="met"':'')+'><span>'+n+'</span><b>'+v+'</b></div>').join('')+'</div>'
}
function selectFinishTab(details){
 const moveFocus=matchType==='adventure'&&document.activeElement===$(details?'detailTab':'resultTab');
 $('finishScreen').classList.toggle('showStats',details);
 $('resultTab').setAttribute('aria-pressed',String(!details));$('detailTab').setAttribute('aria-pressed',String(details));
 vis('resultView',!details);vis('detailView',details);
 if(moveFocus)$(details?'resultTab':'detailTab').focus({preventScroll:true})
}
function showFinish(s,room=null,updating=false){
 const race=(room||matchType==='race')?finishRace(s,room):null;
 const complete=!race||race.complete,awarded=complete&&(!race||race.done);
 const screen=$('finishScreen'),rescue=!room&&canRescue(s),wild=!room&&matchType==='adventure';
 screen.classList.toggle('wildRecap',wild);
 screen.classList.toggle('rescuable',rescue);
 vis('finishObjective',rescue);vis('finishRescue',rescue);if(rescue){drawNow=true;rideStats.offer(s)}
 $('finishRescue').onclick=rescue?()=>requestRescue(()=>{
  if(mode!=='finish'||s!==state||!resumeAdventure(s))return;
  rideStats.rescue(s);clearKeys();clearParticles();clip=[];clipHead=0;
  mode='run';drawNow=true;acc=0;prior=performance.now();heads();initAudio()
 }):null;
 screen.classList.toggle('hitResult',matchType==='adventure'&&!!s.why);
 screen.classList.toggle('officialTime',!!race&&awarded);
 if(!updating){
  selectFinishTab(false);vis('finishError',false);
  screen.dataset.course=mapID;
  drawFinishArt();
 }
 ui('finishCourse',course.name);
 if(race){
  const r=race,place=r.rank,ordinal=['','ST','ND','RD'][place]||'TH';
  ui('finishMode',room?room.ranked?(room.team?'团队排位':'个人排位')+' · 雪峰分 '+save.summit:'真人联机':'电脑竞速');
  ui('resultLabel',complete?'竞速排名':'冲线进度');
  ui('finishTitle',!r.done?'未完赛':!complete?'已冲线 · 暂计用时':'最终第 '+place+' 名');
  $('finishPlace').innerHTML=place?'<div class="placeNumber p'+place+'"><b>'+place+'</b><i>'+ordinal+'</i></div>':
   '<span class="finishWord">'+(r.done?'FINISH':'DNF')+'</span>';
  ui('finishTime',r.done?strtime(r.total):'—');
  const personal=!room&&settled.bestT<1e8&&r.total<settled.bestT;
  ui('finishDelta',personal?'个人纪录 −'+(settled.bestT-r.total).toFixed(2)+' s':finishGap(r));
  $('finishLine').innerHTML=r.done?((r.lineRank?'冲线第 <b>'+r.lineRank+'</b> 名　·　':'')+(r.miss?'漏 '+r.miss+' 门　罚时 <b>+'+r.penalty.toFixed(1)+' 秒</b>':'全部过门　零罚时')):'本局未计入成绩';
  if(room?.ranked&&complete){
   const valid=room.players.some(p=>p.done&&!p.out);
   const delta=valid?summitChange(room):0;
   if(room.team)ui('finishTitle',teamName(r.team)+' · '+(room.totals[r.team]>room.totals[1-r.team]?'获胜':room.totals[0]===room.totals[1]?'平局':'惜败'));
   ui('finishDelta',valid?'雪峰分 '+(delta>0?'+':'')+delta+'　·　'+grade():'全员未完赛 · 不计分');
   if(room.team)ui('finishLine','冰川队　'+room.totals[0]+'　∶　'+room.totals[1]+'　焰峰队')
  }
  $('resultView').innerHTML=finishRows(r);
  screen.classList.toggle('fullGrid',r.rows.length>4)
 }else{screen.classList.remove('fullGrid');finishSolo(s)}
 const xp=awarded?settled.xp:0,progress=level()===50?100:xpPercent();
 const previousLevel=level(save.xp-xp);
 const opened=stations.filter(i=>canRide(i)&&MAPS[i].unlock>previousLevel&&!(i<3&&save.legacyTracks));
 if(!room&&matchType==='race'&&s.introRace&&opened.length)s.nextTrack=opened[0];
 const unlock=opened.length?'解锁 '+MAPS[opened[0]].name+(opened.length>1?' 等 '+opened.length+' 条':''):level()>previousLevel?'升级':'';
 $('detailView').innerHTML=finishStats(s,unlock);
 if(wild){
  $('detailView').scrollTop=0;
  const reward=discoveryText(settled);
  $('finishProgress').innerHTML='<div class="wildXP"><b>Lv.'+level()+'</b><strong>+'+xp+' XP</strong><div class="finishTrack"><i style="width:'+progress+'%"></i></div></div>'+
   '<strong class="wildCoins" aria-label="雪币增加'+settled.coins+'">+'+settled.coins+'</strong><b class="wildLoot"></b>';
  $('finishProgress').querySelector('.wildLoot').textContent=stored?(reward||unlock):'进度未保存';
 }else $('finishProgress').innerHTML=awarded?
  '<div class="xpLabel"><strong>LV.'+level()+'</strong> '+grade()+'<b>'+(unlock?unlock+' · ':'')+'+'+xp+' XP　+'+(settled.coins||0)+' 雪币</b></div>'+
  '<div class="finishTrack"><i style="width:'+progress+'%"></i></div><span>'+(stored?(level()===50?'MAX':xpText()):'未能保存进度')+'</span>':
  '<div class="finishWait">'+(complete?'本局未获得经验':'等待其余滑手冲线')+'</div>';
 const next=$('finishNext'),back=$('finishBack');
 back.querySelector('span').textContent=room?'退出房间':returnLabels[runDestination(s)];
 back.onclick=room?()=>exitRoom():()=>leaveRun();
 const first=!!s.firstSlide&&lesson===firstMoves.length;
 vis('finishReplay',!first&&!room&&clip.length>6);
 vis('finishLearn',first);$('finishLearn').onclick=()=>play(true);
 const moment=wild&&focusReel;
 vis('finishMoment',!!moment);
 if(moment)ui('finishMoment',moment.title+' · '+distanceText(moment.d));
 $('finishReplay').onclick=watch;
 next.disabled=!!room&&(!complete||!room.ranked&&!isHost(room));
 next.querySelector('span').textContent=matchType==='adventure'?'再来一局':room?(!complete?'等待结算':room.ranked?'返回联机竞技':isHost(room)?'回到房间':'等待房主返回'):matchType==='career'?(nextChapter()===null?'再战本关':'下一站'):matchType==='school'?(lesson===lessons.length?'首场竞速':'继续练习'):s.nextTrack!=null?'挑战新道':s.transfer!=null?'跨区接滑':'再滑一趟';
 if(first||s.advanced&&lesson===lessons.length)next.querySelector('span').textContent='雪道冒险';
 next.onclick=room?room.ranked?()=>exitRoom():()=>roomAction('again'):resume;
 $('resultTab').onclick=()=>selectFinishTab(false);$('detailTab').onclick=()=>selectFinishTab(true)
}

// A single offscreen portrait using the equipped mesh, the chosen pose and
// the same dye shader. Keep the live race geometry and replay camera untouched.
let finishOutfit='',finishPose=null;
function drawFinishArt(){
 const wild=matchType==='adventure'||alpineMode;
 const outfit=JSON.stringify([wild,save.sport,save.avatar,save.lead,...Object.values(savedLook(save))]);
 const pose=wild?recapPose()||fresh():null;
 if(finishOutfit===outfit&&pose===finishPose)return;
 const art=$('finishRider'),size=smallDevice?740:1080;
 const frame=keyframes[12],geo=new T.BufferGeometry();
 const portraitStage=new T.Scene(),camera=new T.PerspectiveCamera(42,1,.04,8);
 const mat=rideMat.clone();
 const rt=new T.WebGLRenderTarget(size,size,{samples:smallDevice?0:4});
 const old=renderer.getRenderTarget(),color=renderer.getClearColor(new T.Color()),alpha=renderer.getClearAlpha();
 try{
  geo.setAttribute('position',new T.BufferAttribute(wild?new Float32Array(xyz.length):Float32Array.from(frame.p,x=>x/14000),3));
  geo.setAttribute('shade',new T.BufferAttribute(wild?new Uint8Array(clrs.length):frame.c,3,true));
  geo.setAttribute('regionID',regionID);
  geo.setAttribute('restPose',new T.BufferAttribute(keyframes[4].original,3));
  geo.setIndex(new T.BufferAttribute(riderGeo.index.array,1));geo.setDrawRange(0,riderGeo.drawRange.count);
  mat.uniforms.lumi.value=1.13;
  mat.fragmentShader=mat.fragmentShader.replace('gl_FragColor=vec4(z,1.);',`
   z=mix(z,z*vec3(.88,.97,1.07),.58);
   z+=vec3(.15,.36,.54)*pow(rim,.7)*(.46+.54*abs(n.y));
   gl_FragColor=vec4(z,1.);`);
  const hero=new T.Mesh(geo,mat);hero.scale.x=leadSign;portraitStage.add(hero);
  if(wild)posePortrait(hero,camera,pose);
  else{
   dressExtras(hero,save,frame.p,1/14000,12);
   const angle=leadSign===1?-2.34:-1.23;
   camera.position.set(leadSign*Math.sin(angle)*2.47,.05,Math.cos(angle)*2.47);
   camera.lookAt(0,.65,0);camera.rotateZ(.47)
  }
  renderer.setRenderTarget(rt);renderer.setClearColor(0,0);renderer.render(portraitStage,camera);
  renderer.setRenderTarget(old);
  const pixels=new Uint8Array(size*size*4);
  renderer.readRenderTargetPixels(rt,0,0,size,size,pixels);
  art.width=art.height=size;
  art.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(pixels.buffer),size,size),0,0);
  finishOutfit=outfit;finishPose=pose;
 }catch(e){console.warn('未能绘制结算滑手',e)}
 finally{
  renderer.setRenderTarget(old);renderer.setClearColor(color,alpha);
  rt.dispose();mat.dispose();geo.dispose()
 }
 if(!$('finishSpray').dataset.ready){
  document.querySelector('.finishSky').style.backgroundImage='url("'+skyImg.image.src+'")';
  finishSnow($('finishSpray'))
 }
}
function finishSnow(canvas){
 const c=canvas.getContext('2d'),w=canvas.width,h=canvas.height;
 let seed=91;
 const random=()=>((seed=1664525*seed+1013904223>>>0)/4294967296);
 const gaussian=()=>random()+random()+random()+random()-2;
 c.globalCompositeOperation='lighter';
 for(let i=0;i<2800;i++){
  const p=random(),u=gaussian(),v=gaussian(),x=p*w,y=(.81-.47*p**2+.076*u)*h;
  const cloud=i<160,fleck=i>=2400;
  const size=cloud?random()*94+8:random()**5*3.4+.45;
  const a=cloud?.045:random()*.81;
  c.save();c.translate(x,fleck?random()*h:y+v*(cloud?40:120));
  c.rotate(-.08-p*.82);
  if(cloud){
   const grad=c.createRadialGradient(0,0,0,0,0,size);
   grad.addColorStop(0,'rgba(135,204,255,'+a+')');grad.addColorStop(1,'rgba(76,166,255,0)');
   c.scale(2.3,.63);c.fillStyle=grad;c.fillRect(-size,-size,2*size,2*size);
  }else{
   c.fillStyle='rgba(199,238,255,'+a+')';
   c.beginPath();c.ellipse(0,0,size*(random()*2+1),size*.65,0,0,Math.PI*2);c.fill()
  }
  c.restore()
 }
 canvas.dataset.ready='true'
}
