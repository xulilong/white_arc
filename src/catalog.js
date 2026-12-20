// The row index is a persistent inventory ID shared by saves, replays and peers.
// Series, career stars, accent, then jacket, pants, deck, helmet and goggles.
const collections=[
 ['初雪',0,'#41e4c4','雾白 e4f0fb','松绿 08765b','初雪 22364e','曜石黑 202f47','银灰 a6c7e2'],
 ['落日',0,'#ffdb82','橘焰 ff872f','炭灰 334354','疾电 3273ef','冰川白 edf4fc','琥珀 ffaa29'],
 ['冰川',1,'#f5fcff','冰蓝 4bd5ff','藏青 182f53','熔岩 ff7132','雾霾蓝 517ea8','青碧 4cfce0'],
 ['极光',4,'#fc9ada','极光紫 b587ff','午夜紫 483564','星轨 9955f6','珊瑚红 e76957','极光紫 f65feb'],
 ['绯焰',7,'#ffd99c','绯红 fc355c','曜黑 172130','赤隼 e33859','烈焰 c12b43','炽阳 ff5c49'],
 ['夜航',0,'#d9ff47','荧光柠 d6fb40','夜航蓝 284e7b','脉冲 184972','电光黄 d9f739','流光黄 eaff46'],
 ['潮汐',0,'#104374','薄荷 36e2ca','浅滩 85d3c6','碧浪 1adde3','湖水绿 2cd0b6','深海 0c9fe2'],
 ['日和',0,'#fff3dc','蜜桃 ff8ea2','莓果 ba4964','花信 fc84aa','樱粉 f58caf','玫粉 ff648f'],
 ['荒原',0,'#88482c','沙丘 e5ba7f','岩棕 895943','山脊 edbf8a','沙石 d8ae79','赤铜 eb7534'],
 ['霜夜',0,'#aacdff','墨蓝 253759','雪灰 c7d2e0','月影 4b62b4','钢蓝 344e7a','冰魄 6d8fff'],
 ['海拔',0,'#ff6832','晴空 2278e8','云白 eff5ff','信标 498fed','雪峰 7aaafe','钴蓝 265dff'],
 ['风切',2,'#dcff69','松石 158478','苔绿 456451','疾风 199974','墨绿 23675f','翡翠 00f292'],
 ['雷暴',3,'#6bf4ff','电紫 723bd7','靛青 393b89','闪电 6639cd','紫晶 714cca','幻紫 9358ff'],
 ['零界',6,'#ff4059','黑冰 232938','铁灰 424755','破晓 28283b','碳纤 444656','红移 ff2548'],
 ['巅峰',9,'#ffd05c','鎏金 fff7de','曜金 342e2c','日冕 f6ad37','金冠 e2b452','熔金 ffdc72']
];
const gearFields=['worn','legs','board','helm','lensID'],gearTypes=['雪服','雪裤','单板','头盔','雪镜'];
const gearOrder=[0,1,5,6,7,8,9,10,2,11,12,3,13,4,14];
const gearSets=collections.map(([series,stars,accent,...data],id)=>data.map((part,col)=>{
 const [name,hex]=part.split(' ');
 // Original helmets, lenses and three base decks remain starter equipment.
 const need=(col>=3&&id<4)||(col===2&&id<3)?0:stars;
 return {id,set:id,col,key:gearFields[col],type:gearTypes[col],series,name,need,accent,color:'#'+hex}
}));
// Alternate tops match existing outfits without changing the board or its handling.
const extraTops=[
 ['雾松',0,'#24504e',2,'#e6eadf'],['峡谷',8,'#c96a3f',5,'#523f3b'],['北境',9,'#3565ba',9,'#cfedff'],
 ['砂岩',8,'#d9d3c6',10,'#5a5147'],['暖阳',1,'#faaf24',3,'#b95727'],['藏锋',5,'#223554',1,'#88b0e0'],
 ['花雾',7,'#ffece4',11,'#d45678'],['海盐',6,'#e7f8ff',7,'#107e86'],['凛冬',9,'#44496d',6,'#bbb4d9'],
 ['橙海',10,'#ff7846',9,'#183866'],['云杉',0,'#4e7261',10,'#192f30'],['铅灰',9,'#727b85',8,'#232d38'],
 ['梅子',7,'#89486e',4,'#f3a2b8'],['青空',10,'#4eacda',11,'#173d77'],['墨浪',6,'#29303c',2,'#33caba']
];
for(const [name,set,color] of extraTops){
 const id=gearSets.length;
 gearSets.push([{...gearSets[set][0],id,name,color}])
}
// Sparse row 30 contains individual awards. Row 31 is a complete set.
for(const [id,spec] of [
 [30,[['雪崩幸存者','#ff592d'],,['特技雪板','#553bcd'],,['飞行员雪镜','#ffa433']]],
 [31,[['探险家','#159b88'],['极地远征','#193a53'],['极夜航线','#10bfd3'],['极地星光','#f9ba3c'],['日落冰川','#f97350']]]
]){
 gearSets[id]=spec.map(([name,color],col)=>({...gearSets[0][col],id,set:id,name,color,
  series:'远征',accent:id===31?'#ffcb58':'#5ef4e7',trophy:true}))
}
const outfitCatalog=[...gearOrder.flatMap(i=>gearSets[i]),...gearSets.slice(collections.length).flat()];
const jacketNames=gearSets.map(set=>set[0].name);
const baseBoard=id=>id%3;

function normalizeGear(look){
 gearFields.forEach((key,col)=>{
  if(!Number.isInteger(look[key])||!gearSets[look[key]]?.[col])look[key]=0
 });
 // Earlier versions stored the expedition pack in the hip protector slot.
 if(look.pad===6){look.pack=look.pack||6;look.pad=0}
 for(const key of extras)if(!Number.isInteger(look[key])||!byCode.has(key+'-'+look[key]))look[key]=0;
 return look
}
function gearRGB(color){return color.slice(1).match(/../g).map(hex=>parseInt(hex,16)/255)}
// Panel layout, cut and contrasting fabric. Shared by thumbnails and the rider.
const jacketCuts=['经典连帽','拼肩机能壳','半拉链套头衫','高领硬壳','长款收腰壳','多袋工装','横绗羽绒服','撞色滑雪衫','轻量风壳','复古速降服','长款风雪衣','斜襟套头衫'];
const jacketDesigns=[
 [0,'#c9dfec'],[1,'#47323c'],[3,'#1968a4'],[7,'#5d39a1'],[4,'#822f50'],
 [2,'#1b304a'],[3,'#096978'],[4,'#f0d4cb'],[5,'#6a584c'],[6,'#151f35'],
 [7,'#ff682e'],[8,'#133f41'],[1,'#3b265d'],[2,'#e73850'],[6,'#be8a37'],
 ...extraTops.map(([,,,cut,trim])=>[cut,trim]),[11,'#273955'],[8,'#ffd063']
];
// These attachment slots are independent of the board. ID 0 means unequipped.
const extras=['pad','ribbon','cover','pack'],slotKeys=[...gearFields,...extras];
const addOns=[
 [['小绿龟','#56cd8a','#ffdc82'],['蜜桃龟','#ff9cae','#ffe4bd'],['冰川龟','#55ccf7','#baf6ff'],['紫芋龟','#b995ff','#ffdbac'],['小企鹅','#294268','#f6fafb']],
 [['流萤','#beff52','#54ffc7'],['晚霞','#ff616d','#ffca77'],['冰河','#72eaff','#4a8cff'],['樱吹雪','#ff8cca','#fff4eb'],['霓虹','#a787ff','#ff60ea']],
 [['雪熊','#f9eedc','#835a4a'],['垂耳兔','#fff2f6','#f4a4bc'],['黑猫','#384462','#feb2c7'],['熊猫','#f3f9ff','#1b2538'],['小恐龙','#6adc9c','#ffd964']]
].flatMap((rows,i)=>rows.map(([name,color,accent],j)=>({
 id:j+1,col:i+5,key:extras[i],type:['护臀','飘带','头盔套'][i],name,color,accent
})));
addOns.push(
 {key:'ribbon',col:6,id:6,name:'羽翼',color:'#ffffff',accent:'#64d4ed',type:'飘带',trophy:true},
 {key:'cover',col:7,id:6,name:'狼耳',color:'#8192ae',accent:'#f2ebe4',type:'头盔套',trophy:true},
 {key:'cover',col:7,id:7,name:'雪线相机',color:'#283952',accent:'#48e5fb',type:'头饰',level:1},
 {key:'cover',col:7,id:8,name:'极光头灯',color:'#f88436',accent:'#ffedad',type:'头饰',level:4}
);
const packs=[
 ['山脊','#32455c','#ff7825',{level:1}],
 ['冰川轻行','#d6edf2','#0bcad3',{level:3}],
 ['夜航','#22293d','#d1fa36',{price:280}],
 ['落日邮差','#eb4939','#ffd79b',{price:340}],
 ['松林露营','#346456','#e8b868',{level:8}],
 ['远征背包','#fb7524','#243752',{trophy:true}],
 ['雪山邮袋','#af3022','#fce2a7',{trophy:true}],
 ['群峰之约','#16746c','#ffe596',{trophy:true}],
 ['星航背包','#172c55','#ffbd29',{trophy:true}]
];
packs.forEach(([name,color,accent,gate],i)=>addOns.push({key:'pack',col:8,id:i+1,type:'背包',name,color,accent,...gate}));
const gearCatalog=[...outfitCatalog,...addOns],byCode=new Map();
const unlockLevels={2:2,3:5,5:3,6:4,9:7,11:9,13:12,14:15,15:2,18:4,19:6,22:8,24:10,28:14};
for(const g of gearCatalog){
 g.code=g.key+'-'+g.id;byCode.set(g.code,g);
 g.sport=g.key==='board'?'snowboard':'shared';
 if(g.trophy||g.level||g.price)continue;
 // Starter selection, progression rewards and coin exclusives never overlap.
 if(g.col<5){
  if(g.id<2||g.key==='board'&&g.id===2)g.level=1;
  else if(unlockLevels[g.id])g.level=unlockLevels[g.id];
  else g.price=[250,180,300,150,100][g.col]+(g.id%4)*50;
 }else{
  const unlock=[[1,4,0,0,9],[2,0,5,0,0],[3,0,0,7,0]][g.col-5][g.id-1];
  if(unlock)g.level=unlock;else g.price=[180,100,220][g.col-5]+(g.id-2)*40
 }
}
// Matched equipment classes use the same baseBoard handling in both disciplines.
// The full set includes two bindings, hard-shell boots and a pair of poles.
const skiShape=id=>id===6||id===9||id===12?3:baseBoard(id);
const skiTypes=['全山板','雪道板','公园双翘','粉雪板'];
const skiBoards=new Map(gearCatalog.filter(g=>g.key==='board').map(g=>[g.id,
 {...g,sport:'ski',type:'双板',code:'ski-'+g.id,name:g.id<=2?skiTypes[g.id]:g.id===6?'碧浪粉雪':g.name}]));
let rackSport='snowboard';
function selectRack(sport){
 rackSport=sport==='ski'?'ski':'snowboard';
 gearTypes[2]=rackSport==='ski'?'双板':'单板'
}
const localItem=g=>g?.key==='board'&&rackSport==='ski'?skiBoards.get(g.id):g;
const getPiece=(key,id)=>key==='ski'?skiBoards.get(+id):localItem(byCode.get(key+'-'+id));
const hasGear=g=>!!g&&((g.level!=null&&(g.sport==='shared'?Math.max(level(),level(save.reserve?.xp||0)):level())>=g.level)||save.owned.includes(g.code));
const lockedParts=look=>slotKeys.map(key=>getPiece(key,look[key])).filter(g=>g&&!hasGear(g));
function categoryItems(category){
 return gearCatalog.map(localItem).filter(g=>(!g.trophy||hasGear(g))&&
  (category<0||(category===6?g.col===6||g.col===7:category===7?g.key==='pack':g.col===category)))
}
const rackContents=category=>categoryItems(category).filter(hasGear);
const shopContents=(category,rewards)=>categoryItems(category).filter(g=>!hasGear(g)&&(rewards?!!g.level:!!g.price));
function ownedSet(g){
 if(!g||g.col>=5||g.set===30)return null;
 const matching=gearSets[g.set].map((part,i)=>i===0&&g.col===0?g:localItem(part));
 return matching.every(hasGear)?matching:null
}
function initInventory(){
 selectRack(save.sport);
 for(const career of [save,save.reserve]){
  if(!career||typeof career!=='object')continue;
  normalizeGear(career);
  for(const look of Object.values(career.looks||{}))if(look&&typeof look==='object')normalizeGear(look)
 }
 if(Array.isArray(save.owned)&&save.owned.includes('pad-6')){
  save.owned=[...new Set(save.owned.map(c=>c==='pad-6'?'pack-6':c))]
 }
 if(!Array.isArray(save.owned)){
  const inherited=new Set();
  if(save.joined){
   for(const look of [save,...Object.values(save.looks)])for(const key of slotKeys){
    const g=getPiece(key,look?.[key]);if(g)inherited.add(g.code)
   }
   for(const g of outfitCatalog)if(g.col<2&&g.id<5&&g.need<=allStars())inherited.add(g.code)
  }
  save.owned=[...inherited]
 }
}
function buyGear(item){
 if(!item?.price||item.key==='board'&&item.sport!==save.sport||!save.joined||hasGear(item)||save.coins<item.price)return false;
 save.coins-=item.price;save.owned.push(item.code);
 commit();
 if(!stored){save.coins+=item.price;save.owned.pop();return false}
 return true
}
