// Vector kit illustrations. Each instance has its own paint and clipping IDs.
function kitArt(item,slot=false){
 if(item.col>=5)return accessoryArt(item);
 const {col,id,color,accent}=item,uid=(slot?'slot':'tile')+col+'x'+id;
 let body='',shape='',fill=color,trim=accent;
 const path=(d,c,extra='')=>'<path d="'+d+'" fill="'+c+'" '+extra+'/>';
 const line=(d,c='#0b1d32',w=1.45)=>path(d,'none','stroke="'+c+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round"');
 const grad=(key,stops,x=1,y=0)=>'<linearGradient id="'+uid+key+'" x2="'+x+'" y2="'+y+'">'+stops.map(([t,c,o=1])=>'<stop offset="'+t+'" stop-color="'+c+'" stop-opacity="'+o+'"/>').join('')+'</linearGradient>';
 const ink='#102238',shadow='#031326',white='#ffffff';
 let defs=grad('shade',[[0,shadow,.4],[.14,white,.13],[.25,shadow,.16],[.34,white,.18],[.53,white,.02],[.7,shadow,.22],[.8,white,.04],[1,shadow,.56]],1,.22);
 if(col===0){
  const [cut,contrast]=jacketDesigns[id],long=cut===4||cut===10,wide=[2,5,6,7,11].includes(cut),pullover=[2,7,11].includes(cut);
  const edge=wide?25:long?31:28,h=long?76:wide?71:70;
  shape='M36 15 Q34 4 43 3 Q51 0 59 4 Q65 6 64 15 L77 21 Q83 23 84 33 L91 62 L79 66 L'+(99-edge)+' 40 L'+(100-edge)+' '+(h-1)+' Q50 '+(h+5)+' '+edge+' '+(h-1)+' L'+(edge+1)+' 40 L21 66 L9 62 L16 30 Q17 23 23 21 Z';
  if(cut===1||cut===6)body+=path('M0 0H100V33L70 29L50 27L30 29L0 33Z',contrast);
  if(cut===2)body+=path('M0 0H100V17H0ZM0 47H100V80H0Z',contrast);
  if(cut===3)body+=path('M0 8L27 20L20 39L0 44ZM100 8L73 20L80 39L100 44Z',contrast,'opacity=".72"');
  if(cut===4)body+=path('M0 62L50 65L100 62V80H0Z',contrast);
  if(cut===5)body+=path('M0 33L24 36L21 67H0ZM100 33L76 36L79 67H100Z',contrast);
  if(cut===7)body+=path('M0 51L100 22V37L0 66Z',contrast);
  if(cut===9)body+=path('M0 20L50 36L100 20V31L50 47L0 31Z',contrast);
  if(cut===10)body+=path('M0 0H100V20H0ZM0 58H100V78H0Z',contrast);
  if(cut===11)body+=path('M0 64L100 23V80H0Z',contrast);
  if(cut===8)body+=path('M0 0H100V18H0Z',contrast,'opacity=".56"');
  body+=line('M24 21L29 34L27 56M76 21L71 34L73 56M14 49L21 52M80 52L87 49M29 '+(h-4)+'Q50 '+h+' 71 '+(h-4),shadow+'63',1.2);
  body+=path('M8 58L22 62L21 67L7 63ZM78 62L92 58L93 63L79 67Z',ink);
  if(cut===6)for(const y of [31,40,49,58])body+=line('M8 '+y+'Q20 '+(y+4)+' 27 '+y+'Q49 '+(y+4)+' 73 '+y+'Q81 '+(y+4)+' 92 '+y,shadow+'96',1.7)+line('M29 '+(y+2)+'L70 '+(y+2),white+'55',1);
  body+=path('M37 12Q49 5 63 12L58 20H42Z',ink)+path('M34 12L50 18L66 12L63 23L50 25L37 23Z',cut===2?contrast:color)+line('M34 12L50 18L66 12M37 23L50 25L63 23',shadow+'85',1);
  if(cut===11)body+=line('M50 18L38 36',ink,2);
  else body+=line('M50 18V'+(pullover?36:h),ink,2)+line('M51.8 19V'+(pullover?36:h-1),white+'8c',.8);
  if(pullover){
   body+=path('M32 39H68L70 58L50 61L30 58Z',cut===2?contrast:color,'stroke="#091e3380" stroke-width="1"');
   body+=line('M33 43H67M31 55L36 48M69 55L64 48',ink,1.75)+line('M38 41H65',white+'85',.9)
  }else if(cut===5){
   for(const x of [30,54])for(const y of [30,49])body+=path('M'+x+' '+y+'h16v13l-8 2-8-2Z',contrast,'opacity=".88"')+line('M'+x+' '+(y+3)+'h16',ink,1.5)
  }else{
   body+=line('M32 58L37 46M68 58L63 46',ink,1.6);
   if(cut!==6)body+=line(cut===1?'M54 33H66V43':'M58 29L59 41',ink,1.55);
   if(cut===3||cut===4)body+=line('M39 20L44 30L43 42M61 20L56 28',shadow+'65',.85)
  }
  body+=line('M49 21V25M16 33L19 25L30 20',white+'aa',1.26);
 }else if(col===1){
  shape='M30 6L70 6L76 36L81 72L57 74L50 34L43 74L19 72L24 36Z';
  body+=path('M26 4H74V13H26ZM16 68H84V78H16Z',ink);
  if(id>=5)body+=path(id%2?'M14 41L46 44V50L14 47ZM54 44L86 41V47L54 50Z':'M10 52H90V68H10Z',accent);
  body+=line('M34 7V14M66 7V14M50 12V25M31 24L40 17M69 24L60 17M28 13L23 63M72 13L77 63',shadow+'bd',1.8);
  body+=path('M23 28L40 29L38 43L22 41ZM60 29L77 28L78 41L62 43Z',shadow+'4d')+line('M24 30L39 31M61 31L76 30M44 10H54',white+'99',1.3);
  body+=line('M21 60L31 57L40 59M79 60L69 57L60 59',shadow+'63',1.2);
 }else if(col===2){
  shape='M10 29Q50 33 90 29C103 29 103 51 90 51Q50 47 10 51C-3 51 -3 29 10 29Z';
  body+=path('M-6 26H14L5 56H-6ZM38 54L51 26H61L48 54ZM68 54L81 26H86L73 54ZM76 54L89 26H98L85 54Z',trim);
  body+=line('M4 32L95 32M15 48H92',white+'b4',1.25);
  for(const x of [28,68])body+='<g transform="translate('+x+' 40) rotate('+(x===28?-14:14)+')"><rect x="-6" y="-10" width="12" height="20" rx="3" fill="'+shadow+'" stroke="#8094aa" stroke-width=".9"/>'+line('M-5 -4H5M-5 3H5','#7c93aa',2)+line('M-3 -4H1M-3 3H1',white,1)+'</g>';
 }else if(col===3){
  shape='M12 43Q11 10 44 8C66 6 79 17 83 31L91 37L67 42L57 53L49 69L33 70L30 57L17 56Z';
  body+=path('M11 40L86 28L93 36L18 50Z',ink)+path('M12 42L75 32L80 35L13 47Z',id?accent:'#e4edf3');
  body+=path('M27 50Q30 38 46 44Q59 48 52 63L49 71L32 70Z',shadow)+line('M33 54Q37 47 47 51M56 40L85 35','#6686a2',2.2);
  body+=line('M19 30Q25 14 46 12M53 12L60 13',white+'91',2)+line('M33 24L40 22M46 21L53 19M60 19L66 19',shadow+'af',2.55);
 }else{
  shape='M6 26Q50 12 94 26L91 49Q89 61 67 61Q60 61 55 52Q50 46 45 52Q40 61 33 61Q11 61 9 49Z';
  defs+=grad('glass',[[0,white],[.18,color],[.49,color],[.52,ink],[.82,color],[1,shadow]],.22,1);
  fill='url(#'+uid+'glass)';
  body+=path('M4 47L25 36L33 42L49 32L67 43L76 38L96 45V70H0Z',shadow+'64')+path('M22 15H41L25 63H14ZM46 13H52L37 62H31Z',white+'50')+line('M16 29Q46 20 84 28',white+'c2',1.7);
 }
 defs+='<clipPath id="'+uid+'clip">'+path(shape,'white')+'</clipPath>';
 const frame=path(shape,fill,'stroke="'+(col===4?'#b6cdde':'#d6edff88')+'" stroke-width="'+(col===4?4:1.35)+'"');
 const inside=frame+'<g clip-path="url(#'+uid+'clip)">'+body+path(shape,'url(#'+uid+'shade)')+'</g>';
 return artSVG('0 0 100 80','<defs>'+defs+'</defs>'+(col===2?'<g transform="rotate(-32 50 40)">'+inside+'</g>':inside),'kitArt')
}
const rackSize=15;
let rack,swipe;
function originalLook(avatar){
 return normalizeGear({...firstLook(avatar),...(avatar===save.avatar?save:save.looks[avatar])})
}
function resetRack(shop=false){
 rack={shop,zoom:false,category:-1,page:0,owned:false,focus:null,signature:'',confirm:null,message:''};
 swipe=null
}
function chooseCategory(col,focus=null){
 rack.category=col;rack.page=0;rack.confirm=null;rack.message='';
 if(col===1||col===2||col===5)rack.zoom=false;
 const key=slotKeys[Math.max(0,col)],items=rackContents(col,rack.owned,rack.shop);
 const current=getPiece(key,preview[key]);
 rack.focus=focus||(items.includes(current)?current:items[0]||current||rackContents(col,false,false)[0]);
 rack.page=Math.max(0,Math.floor(items.indexOf(rack.focus)/rackSize));
 if(kitTab)renderRack()
}
function turnRack(amount){
 const items=rackContents(rack.category,rack.owned,rack.shop),pages=Math.ceil(items.length/rackSize);
 if(pages>1){rack.page=(rack.page+amount+pages)%pages;rack.focus=items[rack.page*rackSize];rack.confirm=null;rack.message='';renderRack()}
}
function rackKey(e){
 if(e.altKey||e.ctrlKey||e.metaKey)return;
 if(['ArrowLeft','ArrowRight','PageDown','PageUp'].includes(e.code)){
  e.preventDefault();turnRack(e.code==='ArrowLeft'||e.code==='PageUp'?-1:1)
 }
}
function pieceType(g){
 return g.col===0?jacketCuts[jacketDesigns[g.id][0]]:g.col===2?deckNames[baseBoard(g.id)]:g.type
}
function renderRack(){
 const {category,owned,page,focus,shop}=rack;
 const full=rackContents(category,false,shop),have=full.filter(hasGear);
 const items=owned?have:full,pages=Math.ceil(items.length/rackSize);
 const wearing=preview[focus.key]===focus.id,locked=!hasGear(focus);
 ui('fitTitle',shop?'雪具大厅':save.joined?'装备箱':kitTab===1?'选择穿搭':'选择装饰');
 ui('fitType',shop?'单板　/　完赛赚雪币':'单板　/　LV.'+level()+'　/　'+save.coins+' 雪币');
 ui('swapShop',shop?'‹ 装备箱':'雪具大厅 ›');vis('swapShop',save.joined);
 ui('collectionCount',shop?'余额 '+save.coins+' 雪币':'已拥有 '+have.length+' / '+full.length);
 ui('gearIndex',String(page+1).padStart(2,'0')+' / '+String(pages).padStart(2,'0'));
 vis('gearPages',pages>1);vis('ownedOnly',!shop);
 $('ownedOnly').setAttribute('aria-pressed',String(owned));
 all('#rackTabs button',b=>b.setAttribute('aria-pressed',String(+b.dataset.col===category)));
 const signature=[category,owned,page,shop,level(),save.owned.length].join('/');
 if(rack.signature!==signature){
  rack.signature=signature;
  const visible=items.slice(page*rackSize,(page+1)*rackSize);
  $('gearGrid').dataset.size=visible.length;
  $('gearGrid').dataset.rows=Math.max(1,Math.ceil(visible.length/5));
  $('gearGrid').innerHTML=visible.map(g=>{
   const lock=!hasGear(g),badge=lock?(g.price?g.price+' 币':'Lv.'+g.level):'';
   return '<button type="button" class="piece" style="--dye:'+g.color+'" data-field="'+g.key+'" data-idx="'+g.id+'" aria-label="'+g.name+' '+pieceType(g)+(lock?'，'+badge+'，可试穿':'')+'">'+
    kitArt(g)+'<span>'+g.name+'</span>'+(badge?'<small class="'+(g.price?'price':'level')+'">'+badge+'</small>':'')+'</button>'
  }).join('')||'<div class="emptyGear">还没有这类装备<br>取消「只看已有」可以试穿</div>'
 }
 all('#gearGrid button',b=>{
  const {field,idx}=b.dataset;
  b.setAttribute('aria-pressed',String(preview[field]===+idx));
  b.classList.toggle('examined',focus.key===field&&+idx===focus.id)
 });
 all('#wornSlots button',b=>{
  const col=+b.dataset.col,key=slotKeys[col],g=getPiece(key,preview[key]);
  b.hidden=(col>=5)!==(category>=5||focus.col>=5);
  if(b.dataset.id!==String(preview[key])){
   b.innerHTML=g?kitArt(g,true):['护具','飘带','盔套'][col-5];b.dataset.id=preview[key];
   b.setAttribute('aria-label',g?g.type+' · '+g.name:b.textContent)
  }
  b.classList.toggle('trial',!!g&&!hasGear(g));b.setAttribute('aria-pressed',String(focus.col===col))
 });
 ui('gearZoom',rack.zoom?'看全身':'看上身');
 $('gearZoom').setAttribute('aria-pressed',String(rack.zoom));
 ui('hairSwitch',preview.hair?'发型 · 编发':'发型 · 束发');
 $('hairSwitch').setAttribute('aria-pressed',String(!!preview.hair));
 ui('gearName',focus.name+'　'+pieceType(focus));
 const other=lockedParts(preview).find(g=>g!==focus);
 const state=!wearing?'可试穿':originalLook(preview.avatar)[focus.key]===focus.id?'已装备':'试穿中';
 let note=focus.col===2?['均衡回弹','转向更快','滞空更久'][baseBoard(focus.id)]+' · 竞速统一性能':
  focus.col>=5?state+' · 仅改变外观':focus.series+'系列　/　'+state;
 if(locked)note=focus.price?(shop?(save.coins<focus.price?'完赛赚雪币 · 还差 '+(focus.price-save.coins):'售价 '+focus.price+' 雪币'):'雪具大厅 · '+focus.price+' 雪币'):'Lv.'+focus.level+' 解锁 · 差 '+Math.max(0,300*(focus.level-1)-save.xp)+' XP';
 else if(other)note=other.name+'尚未解锁';
 if(rack.confirm)note='购买后剩余 '+(save.coins-focus.price)+' 雪币';
 ui('gearNote',rack.message||note);
 $('gearNote').classList.toggle('trial',locked||!!other);
 const offer=save.joined&&locked&&focus.price&&wearing;
 vis('buyPiece',!!offer&&items.length>0);vis('trySet',!offer&&items.length>0);
 ui('trySet',!wearing?'试穿':focus.col<5?'试穿整套':'卸下');
 ui('buyPiece',!shop?'去购买':rack.confirm?'确认购买':save.coins<focus.price?'余额不足':'购买 '+focus.price);
 $('buyPiece').disabled=shop&&save.coins<focus.price;
 ui('restoreKit',rack.confirm?'取消':'还原');
 $('restoreKit').disabled=!rack.confirm&&Object.entries(originalLook(preview.avatar)).every(([key,value])=>preview[key]===value);
 ui('cancelFit',shop?'返回大厅':'取消');
 if(save.joined)ui('apply',lockedParts(preview).length?'试穿中 · 未解锁':'保存装备　→')
}
function tryPiece(g){
 rack.message='';rack.confirm=null;rack.focus=g;
 if(g.col===1||g.col===2||g.col===5)rack.zoom=false;
 preview[g.key]=g.id;
 if(g.col>=5)spinPreview=(g.col===7?-1.32:1.75)*leadSign;
 else if(g.col===0||g.col===3||g.col===4)spinPreview=-.75*leadSign;
 showKit()
}
function initRack(){
 const tab=(name,col)=>'<button type="button" data-col="'+col+'">'+name+'</button>';
 $('rackTabs').innerHTML=tab('全部',-1)+[...gearTypes,'护具','饰品'].map(tab).join('');
 $('wornSlots').innerHTML=[...gearTypes,'护具','飘带','盔套'].map(tab).join('');
 all('#rackTabs button',b=>b.onclick=()=>chooseCategory(+b.dataset.col));
 all('#wornSlots button',b=>b.onclick=()=>{
  const col=+b.dataset.col,k=slotKeys[col];
  if(rack.shop||rack.owned){rack.shop=false;rack.owned=false}
  chooseCategory(Math.min(6,col),getPiece(k,preview[k]))
 });
 $('swapShop').onclick=()=>{
  rack.shop=!rack.shop;rack.owned=false;
  chooseCategory(rack.category);showKit()
 };
 $('buyPiece').onclick=()=>{
  const g=rack.focus;
  if(!rack.shop){
   rack.shop=true;rack.owned=false;
   chooseCategory(Math.min(6,g.col),g);tryPiece(g);return
  }
  if(!hasGear(g)&&g.price&&save.coins>=g.price){
   if(rack.confirm!==g.code){rack.confirm=g.code;renderRack();return}
   rack.confirm=null;
   if(buyGear(g)){tryPiece(g);rack.message='已入库 · 剩余 '+save.coins+' 雪币'}
   else rack.message='未完成购买，雪币已保留';
   showKit()
  }
 };
 $('gearZoom').onclick=()=>{rack.zoom=!rack.zoom;drawNow=true;renderRack()};
 $('editRider').onclick=()=>openStep(0);
 $('toRack').onclick=()=>openStep(1);
 $('hairSwitch').onclick=()=>{preview.hair=+!preview.hair;showKit()};
 $('ownedOnly').onclick=()=>{rack.owned=!rack.owned;chooseCategory(rack.category)};
 $('gearPrev').onclick=()=>turnRack(-1);
 $('gearNext').onclick=()=>turnRack(1);
 $('trySet').onclick=()=>{
  const g=rack.focus;
  if(preview[g.key]!==g.id)return tryPiece(g);
  if(g.col>=5){
   preview[g.key]=0;rack.message='已卸下';showKit();return
  }
  for(const field of gearFields)preview[field]=g.set;
  if(g.col===0)preview.worn=g.id;
  rack.message='';showKit()
 };
 $('restoreKit').onclick=()=>{
  if(rack.confirm){rack.confirm=null;renderRack();return}
  Object.assign(preview,originalLook(preview.avatar));
  chooseCategory(rack.category);showKit()
 };
 const grid=$('gearGrid');
 grid.onclick=e=>{
  const b=e.target.closest('button');
  if(!b||!preview)return;
  const g=getPiece(b.dataset.field,+b.dataset.idx);
  if(g===rack.focus&&preview[g.key]===g.id&&!hasGear(g)){
   preview[g.key]=originalLook(preview.avatar)[g.key];rack.confirm=null;rack.message='已取消试穿';showKit();return
  }
  tryPiece(g)
 };
 grid.onpointerdown=e=>{swipe={id:e.pointerId,x:e.clientX,y:e.clientY}};
 grid.onpointercancel=()=>{swipe=null};
 grid.onpointerup=e=>{
  if(swipe?.id!==e.pointerId)return;
  const dx=e.clientX-swipe.x,dy=e.clientY-swipe.y;swipe=null;
  if(Math.abs(dx)>Math.max(36,1.5*Math.abs(dy))){
   e.preventDefault();turnRack(dx>0?-1:1);
   const prevent=event=>event.stopImmediatePropagation();
   grid.addEventListener('click',prevent,{once:true,capture:true});
   setTimeout(()=>grid.removeEventListener('click',prevent,true),0)
  }
 }
}
