'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const source=['motion','catalog','game','player'].map(name=>fs.readFileSync('src/'+name+'.js','utf8')).join('\n');
function load(data){
 let record=JSON.stringify(data??null);
 const localStorage={getItem(){return record},setItem(_,value){record=value}};
 const rider=vm.runInNewContext(source+'\ninitInventory();({save,createIdentity,saveOutfit})',{localStorage});
 return {...rider,read:()=>JSON.parse(record)}
}

const initial=load(),id={nick:' 雪见 ',avatar:'woman',sport:'snowboard'};
for(const patch of [{nick:'   '},{nick:'1234567890123'},{avatar:''},{sport:'sled'},{sport:undefined}]){
 assert.equal(initial.createIdentity({...id,...patch}),false);
 assert.equal(initial.save.joined,false)
}
assert.equal(initial.createIdentity(id),true);
const other={nick:'峰顶',avatar:'man',sport:'snowboard'};
assert.equal(initial.createIdentity(other),false);
initial.saveOutfit({...initial.save,...other,sport:'ski',lead:'left',board:1,hair:0});
const reloaded=load(initial.read());
assert.equal(reloaded.createIdentity(other),false);
assert.equal(reloaded.save.nick,'雪见');
assert.equal(reloaded.save.avatar,'woman');
assert.equal(reloaded.save.sport,'snowboard');
assert.equal(reloaded.save.board,1);
assert.equal(reloaded.save.lead,'left');
assert.equal(reloaded.save.looks.woman.board,1);

const old=load({joined:true,nick:'林风',avatar:'man',xp:700,stars:[1,2,0],total:1980,
 looks:{woman:{worn:12}},owned:['worn-12'],lead:'left'});
assert.equal(old.createIdentity(id),false);
old.saveOutfit({...old.save,...id,lead:'right'});
const saved=old.read();
assert.deepEqual([saved.nick,saved.avatar,saved.sport,saved.lead],['林风','man','snowboard','right']);
assert.deepEqual([saved.xp,saved.total,saved.stars[1],saved.looks.woman.worn],[800,1980,2,12]);
assert.equal(saved.mileageXP,true);assert.equal(load(saved).save.xp,800);
assert.deepEqual(saved.owned,['worn-12']);
console.log('Rider creation, identity lock, gear changes and legacy saves OK');
