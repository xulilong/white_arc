// Layered vector course illustrations stay sharp even on small map cards.
const artSVG=(box,inside,cls='')=>'<svg class="'+cls+'" aria-hidden="true" viewBox="'+box+'" xmlns="http://www.w3.org/2000/svg">'+inside+'</svg>';
const glyphs={
 team:'<g fill="none" stroke="currentColor" stroke-width="3.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="15" r="7"/><path d="M4 38v-3c0-6 6-10 14-10s14 4 14 10v3H4ZM30 9a7 7 0 0 1 0 13m6 5q8 2 8 10h-6"/></g>',
 flag:'<path d="M6 39 15 5M13 9Q21 2 28 8T43 8L38 26Q30 31 24 26T9 26" fill="none" stroke="currentColor" stroke-width="3"/><path fill="currentColor" d="m15 9 6-2-1 6-6 2Zm10-1 6 2-1 6-6-2Zm11 3 6-1-2 6-5 1ZM13 20l6-1-2 6-6 1Zm10-1 6 2-1 6-6-2Zm11 3 6-1-2 5-5 1ZM20 13l4 1-1 6-5-1Zm10 3 5 1-1 5-5-1Z"/>',
 bag:'<g stroke="currentColor" fill="none" stroke-width="2.7" stroke-linejoin="round"><path d="M5 17h37v22H5zM5 17l4-8h29l4 8M17 9V5h13v4M5 24h37"/><path d="M12 20v9m23-9v9M15 35h16"/></g>',
 school:'<g stroke="currentColor" fill="none" stroke-width="2.7" stroke-linejoin="round"><path d="M3 17 24 6l21 11-21 10zM10 22v11q14 10 28 0V22M43 18v16"/></g>',
 peaks:'<path fill="currentColor" fill-rule="evenodd" d="M1 37 21 7l8 12 6-7 12 25zm9-5 9-6 3 3 4-3-5-11zm20-7 5-6 5 8-5-3-2 3z"/>',
 plus:'<path fill="none" stroke="currentColor" stroke-width="4" d="M24 7v34M7 24h34"/>',
 cpu:'<g fill="none" stroke="currentColor" stroke-width="2.6"><path d="M7 15h34v23H7zM24 15V7M2 20v12m44-12v12M15 29v-6m18 0v6M19 33h10"/><circle cx="24" cy="5" r="3"/></g>',
 crown:'<path fill="currentColor" d="m3 11 11 8 10-14 10 14 11-8-6 23H9zm7 26h28v4H10z"/>',
 lock:'<path fill="none" stroke="currentColor" stroke-width="3.6" d="M9 20h30v21H9zM15 20V13a9 9 0 1 1 18 0v7M24 28v6"/>'
};
function symbolArt(name){return artSVG('0 0 48 48',glyphs[name],'iconArt')}
function helmetArt(suit=0,lens=0){
 const tone=gearSets[suit]?.[0].color||'#e4f0fb',g=gearSets[lens]?.[4].color||'#91e7ff';
 return artSVG('0 0 84 84','<path d="M2 84q2-13 22-20l6-10h26l7 11q17 7 21 19" fill="'+tone+'"/><path d="m26 59 16 14 18-14-6 21-25-3z" fill="#162b47"/><path d="M16 32Q16 5 42 4q26 0 27 28l-2 21-9 9-9 6H35L19 55z" fill="#091826" stroke="#a1d7ed" stroke-width="2"/><path d="M21 22Q28 4 47 8l13 7-18-1-7 5z" fill="#3c5677"/><path d="m13 28 21-5h19l18 5-4 18-12 5-12-7-10 7-15-5z" fill="'+g+'" stroke="#ebffff" stroke-width="3"/><path fill="#183050" opacity=".88" d="m17 40 9-3 5 1 8-7 7 5 9-4 6 5 7-3-3 10-10 4-12-7-10 7-12-4Z"/><path fill="#fff" opacity=".8" d="m23 29 11-2-10 9h-5zm17-2h6l-13 9h-4z"/><path fill="#33516a" d="m26 53 16 3 13-3-11 8Z"/>','helmetArt')
}
let artNo=0;
function courseArt(n){
 const zone=MAPS[n]?.zone;
 n=skiTheme(n);
 const id='mountain'+(++artNo),colors=[['#052768','#408eef','#a3f1ff'],['#392951','#eb886c','#ffe4a2'],['#21182e','#9e4741','#ffc87c'],['#083657','#55b9b8','#c7ffef'],['#614484','#f493ae','#ffefd8'],['#244372','#83bbde','#feedbe'],['#100f44','#14677c','#79ffd5'],['#21113d','#7248be','#fcc6fd']][n];
 let b='<defs><linearGradient id="'+id+'" x2="0%" y2="100%"><stop stop-color="'+colors[0]+'"/><stop offset=".65" stop-color="'+colors[1]+'"/><stop offset="1" stop-color="'+colors[2]+'"/></linearGradient><linearGradient id="'+id+'s" x2="0%" y2="100%"><stop stop-color="#deefff"/><stop offset="1" stop-color="#5185b3"/></linearGradient></defs>';
 b+='<rect width="360" height="160" fill="url(#'+id+')"/>';
 const x=[256,108,273,190,105,251,174,277][n];
 for(let k=3;k>0;k--)b+='<circle cx="'+x+'" cy="47" r="'+(20+k*11)+'" fill="'+colors[2]+'" opacity=".072"/>';
 b+='<circle cx="'+x+'" cy="47" r="19" fill="#fffcdc"/>';
 for(let i=0;i<40;i++)b+='<circle cx="'+(i*137%360)+'" cy="'+(i*67%65)+'" r="'+(.4+i%3*.29)+'" fill="#fff" opacity=".6"/>';
 b+='<path fill="#28466d" d="M0 77 42 38l20 14 12-5 55 40 47-58 29 26 8-3 24 24 68-40 55 49v75H0z"/><path fill="#e3f6ff" d="m0 77 42-39 20 14 12-5 20 15-21-8-9 8-25-16-6 13-8-1zm129 10 47-58 29 26 8-3 24 24-30-14-13 3-16-22-4 15-7-4-14 19zm108-11 68-40 55 49-55-36-12 14-8-5-15 11z"/>';
 b+='<path fill="#142942" d="M0 44 76 81l78 15 99-8 107-41v113H0z"/><path fill="url(#'+id+'s)" d="m0 91 115 11 61-8 98-1 86-17v84H0z"/>';
 if(n===6)b+='<path d="M0 52Q80 5 156 37T360 14" stroke="#82ffe5" opacity=".59" stroke-width="14" fill="none"/>';
 if(n===7)b+='<path d="m23 45 57-27m16 38 53-28m81 3 50-23" stroke="#efceff" stroke-width="2"/>';
 if(n===2){
  b+='<g stroke="#151b2b" fill="#292332" stroke-width="4"><path d="M0 60h91v49H0zm283 9h77v29h-77zM30 12h10v55H30zM54 25h9v45h-9zM311 16h11v60h-11z"/><path fill="none" d="M0 57h360M0 68h360M103 53v55m157-56v54M90 68l57-11 23 11 29-11 28 11 38-11"/></g>';
  for(let i=0;i<6;i++)b+='<path stroke="#ffc363" stroke-width="5" d="M'+(i*14)+' 79h8m-8 11h8M'+(279+i*14)+' 83h8"/>';
 }else{
  for(let j=0;j<2;j++)for(let i=0;i<24;i++){
   const h=12+((i*29)%23)+(23-i)*1.1,px=j?360-i*5.4:i*5.4,py=110-i*.42;
   b+='<g transform="translate('+px+' '+py+') scale('+(h/40)+')"><path fill="#0b233c" d="M0-42 -7-25 -4-25 -10-13 -6-14 -14 0H13L6-14 10-13 4-25 7-25Z"/><path d="m0-41-7 16 5-4-8 16 7-6-9 17 12-12z" fill="#6d98ba"/></g>'
  }
  if(n===1)b+='<path fill="#34273a" d="M65 80h46v23H65zm-8 0 30-19 33 19"/><path stroke="#ffde6e" stroke-width="7" d="M71 90h10m6 0h13"/>';
  else b+='<path fill="none" stroke="#112d47" stroke-width="1.5" d="M0 6Q128 90 324 67M144 57v41m-11-42h23"/><path d="M63 38v9h13v-4M227 68v9h12v-5" stroke="#112d47" stroke-width="3" fill="none"/>';
 }
 b+='<path fill="none" stroke="#fbffff" opacity=".65" stroke-width="3" d="M192 98Q122 109 198 116T253 160M187 99Q118 111 192 119T227 160"/>';
 for(let j=0;j<7;j++)for(let k of [-1,1])b+='<path d="M'+(180+k*(27+j*j*3.7))+' '+(98+j*j*.92)+' v-'+(6+j*2.4)+'" stroke="'+(n===0?'#4ae8ff':'#ffc560')+'" stroke-width="'+(1+j*.38)+'"/>';
 if(zone===1)for(const x of [90,135,221,261])b+='<path fill="#122c42" d="M'+x+' 62l-13 33h5l-10 21h36l-10-21h5z"/><path fill="#abd5ed" d="M'+x+' 62l-9 22 9-7 6 3Z"/>';
 if(zone===2)b+='<path fill="#d4e6ff" d="M82 113q45-19 95-2t145 4l42 46H110z"/><path d="M203 102q58 6-5 20t78 36" fill="none" stroke="#7095c7" stroke-width="3"/>';
 if(zone===3)b+='<path fill="#dbedff" d="M102 135l87-28h41v16l-63 13z"/><path fill="#164263" d="M167 136l63-29v16z"/><path stroke="#ffcc40" stroke-width="3" d="M167 136l63-29m-41 0h41"/>';
 return artSVG('0 0 360 160',b,'courseArt').replace('class="courseArt"','class="courseArt" preserveAspectRatio="xMidYMid slice"')
}
let adventureHintShown=false;
function gameLook(){
 const badge=$('portraitBadge'),look=JSON.stringify([save.avatar,savedLook(save)]);
 if(badge.dataset.look!==look){badge.dataset.look=look;badge.innerHTML=helmetArt(save.worn,save.lensID)}
 $('wildMark').innerHTML=symbolArt('peaks');
 ui('wildBest',save.bestAdventure?'历史最佳  '+Math.floor(save.bestAdventure).toLocaleString('en-US')+' m':'无限雪道');
 const launch=$('hubAdventure');
 launch.classList.toggle('showTap',!save.adventureTapped&&!adventureHintShown);
 adventureHintShown=true;
 launch.onclick=()=>{
  launch.classList.remove('showTap');
  if(!save.adventureTapped){save.adventureTapped=true;commit()}
  startAdventure()
 };
 $('hubRace').innerHTML=symbolArt('flag');
 $('hubQuickRace').onclick=menuRaces;
 $('hubGuide').onclick=openGuide;
 $('hubSolo').onclick=()=>{soloIndex=0;menuSolo()};
}

// Render a small portrait after the outfit is posed, once per appearance or
// mesh upgrade. The vector badge remains available if readback is unavailable.
let badgeMesh=null,badgeLook='';
function updateBadge(){
 const badge=$('portraitBadge');
 if(badgeMesh===riderGeo&&badgeLook===badge.dataset.look)return;
 badgeMesh=riderGeo;badgeLook=badge.dataset.look;
 const size=160,half=save.cover?.37:.268;
 const camera=new T.OrthographicCamera(-half,half,half,-half,.01,5);
 const world=new T.Scene(),hero=new T.Mesh(riderGeo,rideMat);
 hero.frustumCulled=false;hero.rotation.y=2.37;world.add(hero);dressExtras(hero,save,xyz,1,0);
 const eyeLine=new V().fromArray(xyz,bodyPins().head[0]).applyEuler(hero.rotation);
 eyeLine.y-=save.cover?.143:.197;
 camera.position.copy(eyeLine);camera.position.z+=2;
 const rt=new T.WebGLRenderTarget(size,size),priorTarget=renderer.getRenderTarget();
 const oldColor=renderer.getClearColor(new T.Color()),oldAlpha=renderer.getClearAlpha();
 try{
  renderer.setRenderTarget(rt);renderer.setClearColor(0,0);renderer.render(world,camera);
  const pixels=new Uint8Array(size*size*4);
  renderer.readRenderTargetPixels(rt,0,0,size,size,pixels);
  const canvas=document.createElement('canvas');canvas.width=canvas.height=size;
  const frame=canvas.getContext('2d'),img=frame.createImageData(size,size);
  for(let row=0;row<size;row++){
   const src=(size-row-1)*size*4;
   img.data.set(pixels.subarray(src,src+4*size),row*4*size)
  }
  frame.putImageData(img,0,0);badge.replaceChildren(canvas)
 }catch(e){console.warn('头像已切换到简版',e)}
 finally{renderer.setRenderTarget(priorTarget);renderer.setClearColor(oldColor,oldAlpha);rt.dispose()}
}
