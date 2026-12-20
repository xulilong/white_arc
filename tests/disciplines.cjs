'use strict';
// Exercise the shipped save, catalogue and solver together, without a renderer.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const source=['motion','catalog','game'].map(name=>fs.readFileSync('src/'+name+'.js','utf8')).join('\n');
function load(initial){
 let data=JSON.stringify(initial??null),failed=false;
 const read=()=>JSON.parse(data);
 function write(k,v){if(failed)throw Error('quota');if(!k.endsWith('-progress'))data=v}
 const context=vm.createContext({localStorage:{getItem:()=>data,setItem:write}});
 vm.runInContext(source+'\ninitInventory()',context);
 return {read,run:cmd=>vm.runInContext(cmd,context),fail:()=>failed=true}
}
const kitSave=load({joined:true,stars:[1,0,0],nick:'山风',avatar:'man',pad:6,owned:['pad-6'],coins:800});
assert.equal(kitSave.run('save.pack'),6);
assert(kitSave.run("changeDiscipline('ski')"));
assert(kitSave.run("buyGear(getPiece('pack',3))"));
kitSave.run('save.pack=3;save.pad=1;save.cover=7;commit()');
assert(kitSave.run("changeDiscipline('snowboard')"));
assert.deepEqual([kitSave.read().pack,kitSave.read().pad,kitSave.read().coins],[6,0,520]);
assert(kitSave.run("hasGear(getPiece('pack',3))"));
const reloaded=load(kitSave.read());
assert(reloaded.run("changeDiscipline('ski')"));
assert.deepEqual([reloaded.read().pack,reloaded.read().pad,reloaded.read().cover],[3,1,7]);
const newRider=load();
assert(newRider.run("createIdentity({nick:'白雪',avatar:'woman',sport:'ski'})"));
assert.equal(newRider.run('firstMoves[0]'),'蹬杖');
assert(newRider.run("changeDiscipline('snowboard')"));
assert.equal(newRider.read().reserve.sport,'ski');
assert.equal(newRider.run("changeDiscipline('sled')"),false);
// Migrate a real legacy layout with no sport or reserve and preserve the old rider.
const old={joined:true,avatar:'man',nick:'雪山',xp:700,stars:[1,2,7],checkpoint:3,firstRight:true,coins:982,
 snowTicks:3600,total:782,board:1,lead:'right',records:{1:903},bestAdventure:1600,stamps:7,owned:['board-4'],summit:9};
let app=load(old);
assert.equal(app.run('save.xp'),800);
assert.equal(app.run("getPiece('board',1).sport"),'snowboard');
assert(app.run("changeDiscipline('ski')"));
let a=app.read();
assert.equal(a.nick,'雪山');assert.equal(a.avatar,'man');assert.equal(a.coins,982);
assert.deepEqual([a.xp,a.board,a.checkpoint,a.total,a.snowTicks,a.stars[2],a.summit],[0,0,0,0,0,0,0]);
assert(a.firstSlide&&!a.firstRight&&!a.bestAdventure&&!a.stamps&&!a.records[1]);
assert.equal(app.run("getPiece('board',1).sport"),'ski');
assert.equal(app.run("hasGear(getPiece('board',4))"),false);
assert.equal(app.run("hasGear(getPiece('worn',2))"),true);
assert(app.run("buyGear(getPiece('board',4))"));
assert.equal(app.run("rewardCode('board-6')"),'ski-6');
app.run('Object.assign(save,{xp:385,checkpoint:1,board:4,bestAdventure:682,snowTicks:95,total:91});save.stars[1]=7;commit()');
app.run("recordDuel({id:'t',me:'a',round:1,phase:'complete',ranked:true,players:[{id:'a',done:true,rank:1,score:120},{id:'b',done:true,rank:2,score:130}]})");
assert.equal(app.read().summit,1);
const ski=app.read();
assert(ski.coins<982&&ski.owned.includes('ski-4'));
app=load(ski);
assert.equal(app.run('save.sport'),'ski');
assert(app.run("changeDiscipline('snowboard')"));
a=app.read();
assert.deepEqual([a.xp,a.board,a.checkpoint,a.total,a.snowTicks,a.stars[2],a.priorRecords[1],a.bestAdventure,a.coins,a.lead],
 [800,1,3,782,3600,7,903,1600,ski.coins,'right']);
assert(a.firstRight);assert.equal(a.reserve.xp,385);
assert.equal(app.run("getPiece('board',4).sport"),'snowboard');
assert.equal(a.summit,9);assert.equal(a.reserve.summit,1);assert.equal(a.reserve.rankedWins,1);
for(let i=0;i<12;i++){
 app=load(app.read());
 assert(app.run("changeDiscipline('ski')"));
 const s=app.read();
 assert.deepEqual([s.xp,s.checkpoint,s.board,s.stars[1],s.bestAdventure,s.snowTicks,s.total],[385,1,4,7,682,95,91]);
 assert(!s.reserve.reserve);
 assert(app.run("changeDiscipline('snowboard')"))
}
app.fail();const before=app.read();
assert(!app.run("changeDiscipline('ski')"));assert.deepEqual(app.read(),before);
assert.equal(app.run('save.sport'),'snowboard');assert.equal(app.run('save.reserve.xp'),385);
// Compare identical inputs at 120 Hz, including the air, boost and brake transitions.
const simulation=load();
simulation.run(`
 function trace(sport,mode,board){
  alpineMode=sport==='ski';boardID=baseBoard(board);matchType=mode;journeySeed=47;setTrack(1);
  const s=fresh(),samples=[];s.energy=100;
  for(let i=0;i<1200&&!s.finished;i++){
   const input={...blank(),x:i<112?-.8:i<227?.83:0,edge:i<227,y:i<850?0:i<1030?1:-1,
    jump:i>=319&&i<402,spin:i>=319&&i<402?1:0,grab:i>=404&&i<444,boost:i===624};
   step(s,input);
   samples.push(s.d,s.x,s.speed,s.yaw,s.edge,s.energy,s.air,s.fall,s.pass,s.hearts,s.points)
  }
  return samples
 }
`);
for(const mode of ['free','school','career','adventure','race','lan','clinic']){
 for(const board of [0,1,2]){
  const sample=sport=>simulation.run('trace("'+sport+'","'+mode+'",'+board+')');
  const regular=sample('snowboard');
  assert(regular.length>1100&&regular[2]>0);
  assert.deepEqual(sample('ski'),regular,mode+' / '+board)
 }
}
console.log('Independent careers, upgrades, equipment, rollback and 21 paired physics traces OK');
