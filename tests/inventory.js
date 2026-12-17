const assert=require('node:assert/strict'),startID=0;
initInventory();
const ownedCount=()=>rackContents(-1,true,false).length;
assert.equal(save.sport,'snowboard');
assert.equal(gearCatalog.length,105);
assert.equal(byCode.size,gearCatalog.length);
assert.equal(ownedCount(),12);
assert.equal(gearCatalog.filter(g=>g.level>1).length,51);
assert.equal(rackContents(-1,false,true).length,42);
assert.deepEqual(gearFields.map((_,i)=>rackContents(i,false,false).length),[30,15,15,15,15]);
assert.equal(rackContents(5,false,false).length,5);
assert.equal(rackContents(6,false,false).length,10);
for(const g of gearCatalog){
 assert.equal(!!g.price,!g.level);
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
 settled=null;const s=fresh();s.d=TOTAL;s.finished=true;s.t=100;
 const reward=settle(s);assert.equal(reward.coins,100);assert.equal(settle(s),reward);
 assert.equal(save.coins,n*100);assert.equal(save.xp,n*100)
}
assert(hasGear(prize));assert(!buyGear(prize));assert.equal(save.coins,300);
assert(buyGear(sale));assert(hasGear(sale));assert(!buyGear(sale));assert.equal(save.coins,200);
assert.equal(JSON.parse(localStorage.getItem(STORE)).coins,200);
const write=localStorage.setItem;
localStorage.setItem=()=>{throw Error('storage full')};
assert(!buyGear(getPiece('ribbon',4)));assert.equal(save.coins,200);assert(!hasGear(getPiece('ribbon',4)));
localStorage.setItem=write;
save.xp=49*300;
assert.equal(ownedCount(),gearCatalog.length-rackContents(-1,false,true).length+1);
assert(!hasGear(getPiece('cover',5)));
save=oldSave;delete save.owned;initInventory();
assert.equal(lockedParts(save).length,0);assert(hasGear(getPiece('worn',12)));
assert(hasGear(getPiece('worn',3)));assert(!hasGear(getPiece('worn',4)));
assert(hasGear(getPiece('pad',4)));
assert.deepEqual(normalizeGear({legs:29,worn:-1,cover:6,board:20}),{legs:0,worn:0,board:0,helm:0,lensID:0,pad:0,ribbon:0,cover:0});
console.log('105 items, 12 starter pieces, earning, level, unique purchase, rollback and legacy loadouts OK')
