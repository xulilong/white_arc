const assert=require('node:assert/strict'),startID=0;
initInventory();
const ownedCount=()=>rackContents(-1).length;
assert.equal(save.sport,'snowboard');
assert.equal(gearCatalog.length,126);
assert.equal(byCode.size,gearCatalog.length);
assert.equal(ownedCount(),14);
assert.equal(gearCatalog.filter(g=>g.level>1).length,54);
assert.equal(shopContents(-1,false).length,44);
assert.deepEqual(gearFields.map((_,i)=>categoryItems(i).length),[30,15,15,15,15]);
assert.equal(categoryItems(5).length,5);
assert.equal(categoryItems(6).length,12);
function separateCollections(){
 for(let i=-1;i<=7;i++){
  const owned=rackContents(i),goods=shopContents(i,false),prizes=shopContents(i,true);
  assert(owned.every(hasGear));assert(goods.every(g=>g.price&&!hasGear(g)));assert(prizes.every(g=>g.level&&!hasGear(g)));
  assert.equal(new Set([...owned,...goods,...prizes]).size,categoryItems(i).length);
  assert.equal(owned.length+goods.length+prizes.length,categoryItems(i).length)
 }
}
separateCollections();
assert.equal(shopContents(-1,true).length,54);
assert.equal(ownedSet(getPiece('board',2)),null);
assert.equal(ownedSet(getPiece('board',1)).length,5);
assert.deepEqual(rackContents(6).map(g=>g.code),['cover-7']);
assert.deepEqual(rackContents(7).map(g=>g.code),['pack-1']);
assert.deepEqual(shopContents(7,true).map(g=>g.id),[2,5]);
assert.deepEqual(shopContents(7,false).map(g=>g.id),[3,4]);
assert.deepEqual(lockedParts({cover:7,pack:1,pad:1}),[]);
for(const g of gearCatalog){
 assert.equal(!!g.price,!g.level&&!g.trophy);
 assert.equal(getPiece(g.key,g.id),g);
 assert.equal(g.sport,g.key==='board'?'snowboard':'shared');
 if(g.key==='board')assert([0,1,2].includes(baseBoard(g.id)));
 if(g.key==='worn')assert(jacketCuts[jacketDesigns[g.id][0]]);
}
const oldSave={...save,joined:true,stars:[7,1,0],avatar:'man',looks:{woman:{worn:12,pad:4}},helm:3,lensID:3,worn:2};
const prize=getPiece('ribbon',1),sale=getPiece('ribbon',2);
assert(!hasGear(prize));assert(!hasGear(sale));assert.equal(buyGear(sale),false);
assert.deepEqual(lockedParts({...save,pad:1,cover:5,ribbon:1}),[prize,getPiece('cover',5)]);
save.joined=true;save.avatar='man';
assert.equal(buyGear(sale),false);
matchType='free';setTrack(1);
for(let n=1;n<=3;n++){
 settled=null;runStartXP=save.xp;logSnow(3600,177);const s=fresh();s.d=TOTAL;s.finished=true;s.t=100;
 const reward=settle(s);assert.equal(reward.coins,100);assert.equal(settle(s),reward);
 assert.equal(save.coins,n*100);assert.equal(save.xp,n*100)
}
assert(hasGear(prize));assert(!buyGear(prize));assert.equal(save.coins,300);
assert(buyGear(sale));assert(hasGear(sale));assert(!buyGear(sale));assert.equal(save.coins,200);
separateCollections();
assert(rackContents(6).includes(sale));assert(rackContents(6).includes(prize));
assert(!shopContents(6,false).includes(sale));assert(!shopContents(6,true).includes(prize));
assert.equal(JSON.parse(localStorage.getItem(STORE)).coins,200);
const write=localStorage.setItem;
localStorage.setItem=()=>{throw Error('storage full')};
assert(!buyGear(getPiece('ribbon',4)));assert.equal(save.coins,200);assert(!hasGear(getPiece('ribbon',4)));
localStorage.setItem=write;
save.xp=xpAt(50);
assert.equal(ownedCount(),categoryItems(-1).length-shopContents(-1,false).length);
assert(!hasGear(getPiece('cover',5)));
separateCollections();assert.equal(shopContents(-1,true).length,0);
save=oldSave;delete save.owned;initInventory();
assert.equal(lockedParts(save).length,0);assert(hasGear(getPiece('worn',12)));
assert(hasGear(getPiece('worn',3)));assert(!hasGear(getPiece('worn',4)));
assert(hasGear(getPiece('pad',4)));
assert.deepEqual(normalizeGear({legs:29,worn:-1,cover:9,board:20,pack:10}),{legs:0,worn:0,board:0,helm:0,lensID:0,pad:0,ribbon:0,cover:0,pack:0});
console.log('126 items, 14 starter pieces, earning, level, unique purchase, rollback and legacy loadouts OK')

save.owned=[];save.discoveries=save.stamps=save.bestAdventure=0;delete save.expedition;
const kit=gearCatalog.filter(q=>q.trophy);
assert.equal(kit.length,14);assert(kit.every(g=>!buyGear(g)&&!hasGear(g)));
matchType='adventure';
function crossFinish(slides,seen,chain,d){
 settled=null;
 const run=Object.assign(fresh(),{d,slideEscapes:slides,seen,tales:4095,bestChain:chain,finished:true});
 const reward=settle(run);assert.equal(settle(run),reward);
 return reward.earned.filter(code=>byCode.get(code).trophy)
}
assert.deepEqual(crossFinish(9,1|16|32,2,9999),['lensID-30','cover-6','ribbon-6']);
assert.equal(save.expedition.slides,9);
assert.equal(fieldBook(5).total,3);
assert.equal(crossFinish(1,0xffffff,3,10000).length,8);
assert.equal(crossFinish(0,0xffffff,4,10500).length,0);
assert.equal(fieldBook(5).total,7);assert.equal(fieldBook(4).total,12);
for(let i=0;i<bookPages;i++)assert.equal(fieldBook(i).cards.length,8);
assert.equal(fieldBook(8).total,0);assert(!hasGear(getPiece('pack',9)));
settled=null;
const summit=settle(Object.assign(fresh(),{locals:[3,3,3,3,3,3],passMarks:255,passSeen:255,d:21000,finished:true}));
assert.deepEqual(summit.earned.sort(),['pack-7','pack-8','pack-9']);
assert.equal(fieldBook(7).total,8);assert.equal(fieldBook(8).total,18);
assert.deepEqual(crossFinish(0,0xffffff,4,10500),[]);
assert(kit.every(g=>rackContents(-1).includes(g)&&!shopContents(-1,false).includes(g)));
assert.equal(ownedSet(getPiece('worn',30)),null);
assert.equal(ownedSet(getPiece('worn',31)).length,5);
const k=normalizeGear({worn:31,legs:31,board:30,lensID:30,cover:6,ribbon:6,pad:6});
assert.equal(k.pack,6);assert.equal(k.pad,0);assert.equal(k.helm,0);assert.equal(lockedParts(k).length,0);
console.log('Seven expedition awards, 12 encounters, seven album pages, no duplicate grants or shop leaks OK')

save.owned=['pad-6'];save.pad=6;delete save.pack;
save.reserve={pad:6,looks:{man:{pad:6}}};
initInventory();initInventory();
assert.deepEqual(save.owned,['pack-6']);
for(const look of [save,save.reserve,save.reserve.looks.man])assert.deepEqual([look.pad,look.pack],[0,6]);
assert(hasGear(getPiece('pack',6)));assert(!getPiece('pad',6));
assert.deepEqual(lockedParts({pad:1,pack:6,cover:7}),[]);
console.log('Legacy expedition pack migrated once, with independent head and hip slots OK');
