// The store borrows a copy of the current look. Only a confirmed sale changes inventory.
let storefront=null;
const shopSections=['全部',...gearTypes,'护具','饰品','背包'];
const shopIcons=[
 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
 'M8 5l2-2h4l2 2 4 2 2 10-4 1-2-6v9H8v-9l-2 6-4-1L4 7zM8 5l4 3 4-3m-4 3v13',
 'M6 3h12l2 18h-6l-2-12-2 12H4zM6 6h12M5 12h4m6 0h4',
 'M4 14 14 4C19-1 25 5 20 10L10 20C5 25-1 19 4 14ZM8 12l4 4m0-8 4 4',
 'M3 14C1 2 19-2 21 11h-8v7l-4 3-6-4zM5 15h4m11-4v4h-7',
 'M2 7q10-3 20 0l-1 8q-1 4-6 2l-3-3-3 3q-5 2-6-2zM6 10l3-1',
 'M12 2 3 5v6q0 7 9 11 9-4 9-11V5zM8 12l3 3 5-6',
 'M11 3q1 8 9 9-8 1-9 9-1-8-9-9 8-1 9-9ZM19 2v5m-2.5-2.5h5',
 'M9 5V2h6v3M5 10Q5 5 10 5h4q5 0 5 5v11H5zM5 13h14M9 13v3m6-3v3M2 13v5m20-5v5'
];
const featureOrder=['worn-10','pack-3','cover-2','board-7','pad-3','worn-16','ribbon-2','lensID-12','helm-8','legs-4','worn-21'];
const coinMark='<i class="snowCoin"></i>';
function openShop(category=-1){
 if(!save.joined||screenMode==='shop')return;
 shopSections[3]=gearTypes[2];
 const tab=$('shopCats').querySelector('[data-shop-col="2"]');
 tab.lastChild.textContent=gearTypes[2];
 tab.querySelector('path').setAttribute('d',alpineMode?'M2 16 16 2l2 2L4 18Zm5 4L21 6l2 2L9 22Z':shopIcons[3]);
 const from=screenMode,base={...(from==='fit'?preview:save)};
 storefront={from,base,look:{...base},angle:spinPreview,zoom:false,category,rewards:false};
 navTo('shop');
 fillShelf(category,!shopContents(category,false).length&&!!shopContents(category,true).length)
}
function closeShop(locker=false,wear=null){
 const shop=storefront;
 if(!shop)return;
 storefront=null;releaseStudio();
 if(shop.from==='fit'){
  navTo('fit');chooseCategory(rack.category,rack.focus);showKit();spinPreview=shop.angle
 }else{
  applyKit(save);navTo(shop.from);
  if(locker)showGear()
 }
 if(locker&&hasGear(wear)){
  chooseCategory(wear.col===8?7:Math.min(6,wear.col),wear);wearPiece(wear)
 }
 if(screenMode==='home')checkInvitation()
}
function fillShelf(category,rewards){
 const items=shopContents(category,rewards);
 const rank=g=>{const n=featureOrder.indexOf(g.code);return n<0?featureOrder.length:n};
 if(rewards)items.sort((a,b)=>a.level-b.level);
 else items.sort((a,b)=>rank(a)-rank(b));
 Object.assign(storefront,{category,rewards,items});
 $('boutique').classList.toggle('rewardShop',rewards);
 $('shopSale').setAttribute('aria-pressed',String(!rewards));
 $('shopRewards').setAttribute('aria-pressed',String(rewards));
 all('#shopCats button',b=>b.setAttribute('aria-pressed',String(+b.dataset.shopCol===category)));
 ui('shelfLabel',category===-1?(rewards?'成长奖励':'精选单品'):shopSections[category+1]);
 $('shopRail').innerHTML=items.map(g=>'<button type="button" class="goods" data-code="'+g.code+'" aria-label="试穿'+g.name+' '+pieceType(g)+'" style="--fabric:'+g.color+'">'+
   kitArt(g,'shop')+'<span>'+g.name+'</span><b>'+(rewards?'LV.'+g.level:coinMark+g.price)+'</b></button>').join('')||
   '<div class="railEmpty">'+(rewards?'本分类的等级奖励已全部解锁':'本分类的雪币单品已全部入库')+'</div>';
 $('shopRail').scrollLeft=0;
 tryGoods(items[0]||null)
}
function tryGoods(g){
 const s=storefront;
 if(g&&!s.items.includes(g))return;
 Object.assign(s,{item:g,compare:false,confirm:false,error:false,receipt:false});
 if(!g)s.zoom=false;
 if(g)spinPreview=turnToPiece(g)*leadSign;
 fitSample();showGoods();
 if(g){
  const rail=$('shopRail'),tile=rail.querySelector('[aria-pressed=true]');
  const left=tile.offsetLeft,right=left+tile.offsetWidth;
  if(left<rail.scrollLeft||right>rail.scrollLeft+rail.clientWidth)
   rail.scrollLeft=left-(rail.clientWidth-tile.offsetWidth)/2
 }
}
function fitSample(){
 const s=storefront,g=s.item;
 s.look={...s.base};
 if(g&&!s.compare){
  s.look[g.key]=g.id;
  if(g.key==='helm')s.look.cover=0
 }
 applyKit(s.look)
}
function shopCaption(g){
 if(g.key==='pack')return ['双扣压缩带，背负水壶与交叉弹力绳。','轻量窄背板，冰蓝反光条。','夜光织带和侧挂冰镐。','卷口翻盖，配双排快扣。','顶绑防潮垫，配松绿双层袋。','冰镐和攀登绳随行。','完成三篇雪山委托的信使邮袋。','六位故人共同缝制的群峰纪念包。','集齐八枚远征印记的星芒纪念包。'][g.id-1];
 if(g.key==='cover'&&g.id>=7)return g.id===7?'头盔顶置运动相机，仅改变外观。':'琥珀色双灯，固定在雪镜上方。';
 if(g.col===0)return [
  '宽松连帽剪裁，适合日常滑行。','对比色肩片，勾出利落肩线。','半拉链配宽松廓形，保留街头风格。','高领与侧身拼片，线条干净。','收腰长下摆，轮廓随转弯舒展。','立体口袋配撞色下摆，硬朗工装风。',
  '横向绗缝，蓬松的复古轮廓。','斜向撞色拼接，灵感来自雪道上的弧线。','简洁短款，领口点缀对比色。','胸前折线拼色，致敬复古速降服。','加长下摆，拉出舒展的直线。','不对称拼色，斜襟延伸至下摆。'
 ][jacketDesigns[g.id][0]];
 return ['', '宽松直筒裤型，搭配同系列雪服。','自由滑行可体验板型差异，竞速统一性能。','贴合式盔型，可搭配头盔套。','弧面镜片，搭配同系列头盔。','固定在身后的软萌护臀，摔倒判定不变。','随滑行速度飘动，转弯时拖出弧线。','套在头盔外，保留原有雪镜。'][g.col]
}
function showGoods(){
 const s=storefront,g=s.item,n=s.items.indexOf(g),rewards=s.rewards;
 $('boutique').classList.toggle('inspecting',s.zoom);
 const cost=$('shopCost'),buy=$('shopBuy');
 ui('shopBalance',save.coins);
 ui('shelfCount',n<0?s.items.length+' 件':String(n+1).padStart(2,'0')+' / '+String(s.items.length).padStart(2,'0'));
 all('#shopRail button',b=>b.setAttribute('aria-pressed',String(b.dataset.code===g?.code)));
 $('shelfPrev').disabled=$('shelfNext').disabled=s.items.length<=(s.receipt?0:1);
 for(const [id,on,labels] of [['shopCompare',s.compare,['对比原装','返回试穿']],['shopZoom',s.zoom,['看细节','看全身']]]){
  const b=$(id);b.disabled=!g;b.setAttribute('aria-pressed',String(on));b.querySelector('span').textContent=labels[+on]
 }
 $('merch').classList.toggle('confirming',s.confirm);
 vis('shopNo',s.confirm);vis('shopXP',!!g&&rewards);vis('shopCost',!!g&&!s.receipt);
 buy.disabled=false;vis('shopBuy',!g||!rewards);
 ui('shopSeries',g?(g.series?g.series+'系列':'雪趣系列')+'　/　'+(g.col>4?'配饰':g.type):shopSections[s.category+1]);
 ui('shopName',g?g.name:'已集齐');
 ui('shopType',g?(g.col!==1&&g.col!==3&&g.col!==4?pieceType(g):['','宽松雪裤','','一体式头盔','弧面雪镜'][g.col]):'');
 ui('shopCaption',g?shopCaption(g):'可以到装备箱搭配已拥有的单品。');
 if(!g){ui('shopMessage','');ui('shopBuy','打开装备箱');return}
 if(s.receipt){ui('shopMessage','已放入装备箱');ui('shopBuy','去装备　→');return}
 if(rewards){
  const xp=xpAt(g.level);
  cost.innerHTML='<b>LV.'+g.level+'</b> 自动解锁';
  $('shopXP').firstElementChild.style.width=Math.min(100,save.xp/xp*100)+'%';
  ui('shopMessage','当前 LV.'+level()+'　还差 '+(xp-save.xp)+' XP');return
 }
 cost.innerHTML=coinMark+'<b>'+g.price+'</b> 雪币';
 const short=g.price-save.coins;
 buy.disabled=short>0;
 ui('shopMessage',s.error?'存档失败，雪币已退回':short>0?'还差 '+short+' 雪币，完赛可获得':s.confirm?'购买后剩余 '+(save.coins-g.price)+' 雪币':'');
 ui('shopBuy',short>0?'雪币不足':s.confirm?'确认购买':'购买单品')
}
function shopPurchase(){
 const s=storefront,g=s?.item;
 if(!s)return;
 if(!g||s.receipt)return closeShop(true,g);
 if(s.rewards||!g.price||hasGear(g)||save.coins<g.price)return;
 if(!s.confirm){
  s.confirm=true;s.error=false;
  if(s.compare){s.compare=false;fitSample()}
  showGoods();return
 }
 s.confirm=false;
 if(buyGear(g)){
  s.receipt=true;s.items.splice(s.items.indexOf(g),1);
  $('shopRail').querySelector('[aria-pressed=true]')?.remove();
  if(!s.items.length)$('shopRail').innerHTML='<div class="railEmpty">本分类的雪币单品已全部入库</div>'
 }else s.error=true;
 showGoods()
}
function browseGoods(step){
 const {items,item}=storefront,i=items.indexOf(item);
 if(items.length)tryGoods(items[i<0?(step>0?0:items.length-1):(i+items.length+step)%items.length])
}
function shopKey(e){
 if(e.altKey||e.ctrlKey||e.metaKey)return;
 if(e.code==='Escape'){
  if(storefront.confirm){storefront.confirm=false;showGoods()}else closeShop()
 }else if(e.code==='ArrowLeft'||e.code==='ArrowRight'){
  e.preventDefault();browseGoods(e.code==='ArrowLeft'?-1:1)
 }
}
function initShop(){
 $('shopCats').innerHTML=shopSections.map((name,i)=>'<button data-shop-col="'+(i-1)+'"><svg viewBox="0 0 24 24"><path d="'+shopIcons[i]+'"/></svg>'+name+'</button>').join('');
 $('shopLocker').innerHTML=symbolArt('bag')+'<span>装备箱</span>';
 $('shopBack').onclick=()=>closeShop();$('shopLocker').onclick=()=>closeShop(true);
 $('shopSale').onclick=()=>fillShelf(storefront.category,false);
 $('shopRewards').onclick=()=>fillShelf(storefront.category,true);
 all('#shopCats button',b=>b.onclick=()=>fillShelf(+b.dataset.shopCol,storefront.rewards));
 $('shopRail').onclick=e=>{
  const b=e.target.closest('[data-code]');if(b)tryGoods(storefront.items.find(g=>g.code===b.dataset.code))
 };
 $('shopRail').onwheel=e=>{
  if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){e.preventDefault();$('shopRail').scrollLeft+=e.deltaY}
 };
 $('shelfPrev').onclick=()=>browseGoods(-1);$('shelfNext').onclick=()=>browseGoods(1);
 $('shopCompare').onclick=()=>{
  storefront.compare=!storefront.compare;storefront.confirm=false;fitSample();showGoods()
 };
 $('shopZoom').onclick=()=>{storefront.zoom=!storefront.zoom;drawNow=true;showGoods()};
 $('shopBuy').onclick=shopPurchase;$('shopNo').onclick=()=>{storefront.confirm=false;showGoods()}
}
