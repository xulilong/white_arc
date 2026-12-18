'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),{EventEmitter}=require('node:events');
const crypto=require('node:crypto').webcrypto;
const {createService}=require('../build/multiplayer.cjs');
let now=0;
const service=createService(()=>now);
const send=q=>service.dispatch(q);
const act=(p,op='sync',extra={})=>send({op,id:p.id,token:p.token,...extra});
const match={op:'match',nick:'杉',riderLevel:1};
const host=send(match);
assert(host.ranked&&host.phase==='waiting');
assert.equal(send({op:'list'}).rooms.length,0);
assert.throws(()=>send({op:'join',id:host.id}),/排位/);
assert.throws(()=>act(host,'map',{map:1}),/排位/);
assert.throws(()=>act(host,'start'),/排位/);
const guest=send({...match,nick:'云',riderLevel:50});
assert(guest.ranked&&guest.id===host.id&&guest.phase==='race'&&guest.count===2);
assert([1,8,16,24].includes(guest.map));
const next=send(match);assert.notEqual(next.id,host.id);act(next,'leave');
now=guest.start;
for(let j=0;j<2800;j++){
 now+=100;
 for(const [i,p] of [host,guest].entries()){
  act(p,'sync',{round:1,frames:[[j*12,j*12+12,{y:i?-1:0,trick:!j&&!i?1:0}]]})
 }
 if(act(host).phase==='complete')break
}
const r=act(host);assert.equal(r.phase,'complete');
assert(r.players.every(p=>p.done&&!p.out));assert.equal(r.self.flips,1);
assert.throws(()=>act(host,'again'),/排位/);
const ctx=vm.createContext({localStorage:{getItem(){},setItem(){}}});
vm.runInContext(['motion','game'].map(f=>fs.readFileSync('src/'+f+'.js','utf8')).join('\n')+
 '\nObject.assign(globalThis,{recordDuel,level,grade,logSnow,save});',ctx);
const win={...r,me:r.players.find(p=>p.rank===1).id};
ctx.save.stars.fill(7);assert.equal(ctx.grade(),'未定级');
ctx.recordDuel({...win,ranked:false});
ctx.recordDuel({...win,players:win.players.map(p=>({...p,out:true}))});
ctx.recordDuel({...win,phase:'race'});
assert.equal(ctx.save.rankedRaces,0);
ctx.recordDuel(win);ctx.recordDuel(win);
assert.equal(ctx.save.rankedWins,1);assert.equal(ctx.grade(),'逐风');
ctx.recordDuel({...win,round:2,players:win.players.map(p=>({...p,rank:1}))});
ctx.recordDuel({...win,round:3,me:win.players.find(p=>p.rank!==1).id});
assert.equal(ctx.save.rankedWins,1);assert.equal(ctx.save.rankedRaces,3);
assert.equal(ctx.level(),1);ctx.logSnow(120*70,940);assert.equal(ctx.level(),2);
assert.equal(ctx.save.summit,0);assert.equal(ctx.grade(),'未定级');
console.log('Ranked queue, two finishes, wins, duplicate, draw, DNF and mileage-only progression OK');

// Fill a six-seat queue, replace a rider during countdown, then simulate the
// complete run. A team is scored by all three places, not its fastest rider.
const team=Array.from({length:6},(_,i)=>send({...match,team:true,nick:'队员'+i}));
assert.equal(new Set(team.map(p=>p.id)).size,1);
assert(team.slice(0,-1).every(p=>p.phase==='waiting'));
assert.equal(team[5].phase,'race');act(team.pop(),'leave');
assert.equal(act(team[0]).phase,'waiting');
const duel=send(match);assert.notEqual(duel.id,team[0].id);act(duel,'leave');
team.push(send({...match,team:true}));
const race=act(team[0]);assert.equal(race.count,6);assert.equal(race.round,2);
assert.deepEqual(race.players.map(p=>p.team),[0,1,0,1,0,1]);
now=race.start;
for(let i=0;i<2400;i++){
 now+=150;
 for(const [j,p] of team.entries())act(p,'sync',{round:2,frames:[[i*18,i*18+18,{y:i<j*20?1:-1}]]});
 if(act(team[0]).phase==='complete')break
}
const result=act(team[0]);assert.equal(result.phase,'complete');
const sums=[0,0];
for(const p of result.players){
 assert.equal(p.racePoints,p.out?0:7-p.rank);
 sums[p.team]+=p.racePoints
}
assert.deepEqual(result.totals,sums);
for(const [i,p] of result.players.entries()){
 const before=ctx.save.summit;
 ctx.recordDuel({...result,me:p.id});ctx.recordDuel({...result,me:p.id});
 assert.equal(ctx.save.summit,before+Math.sign(sums[i%2]-sums[1-i%2]))
}
const previous=ctx.save.summit;
ctx.recordDuel({...result,round:7,totals:[10,10]});assert.equal(ctx.save.summit,previous);
ctx.recordDuel({...race,now:race.start-1},true);assert.equal(ctx.save.summit,previous);
ctx.recordDuel({...race,round:8,now:race.start},true);assert.equal(ctx.save.summit,previous-1);
console.log('3v3 match, countdown replacement, place scoring, draw and quit OK',sums);

// Test the shipped Pages room code in memory. No network connection or public opponent.
const registry=new Map();
class Peer extends EventEmitter{
 constructor(id){
  super();this.id=id;
  const occupied=registry.has(id);
  if(!occupied)registry.set(id,this);
  queueMicrotask(()=>occupied?(this.emit('error',{type:'unavailable-id'}),this.destroy(),this.emit('close')):this.emit('open',id))
 }
 connect(id,opts){
  const a=new EventEmitter(),b=new EventEmitter();
  for(const [here,there] of [[a,b],[b,a]])Object.assign(here,opts,{peer:this.id,open:true,
    send:q=>queueMicrotask(()=>there.emit('data',JSON.parse(JSON.stringify(q)))),
    close:()=>{here.open=there.open=false;here.emit('close');there.emit('close')}});
  this.conn=a;
  queueMicrotask(()=>{registry.get(id).emit('connection',b);a.emit('open')});return a
 }
 destroy(){if(registry.get(this.id)===this)registry.delete(this.id);this.conn?.close()}
}
const code=fs.readFileSync('docs/static/friends.js','utf8');
const context=vm.createContext({window:{crypto,RTCPeerConnection:class{}},crypto,performance,TextEncoder,setInterval,clearInterval,setTimeout,clearTimeout});
vm.runInContext(code.slice(code.indexOf('function buildRoomEngine(')),context);
async function test(){
 const clients=Array.from({length:6},()=>context.makeDirectRooms({PeerClass:Peer,namespace:'test'}));
 try{
  const [a,b,c,d]=clients;
  const h=await a.send(match),g=await b.send(match);
  assert.equal(h.id,g.id);assert.equal(g.phase,'race');
  const two=await c.send(match);assert.notEqual(two.id,h.id);
  assert.equal((await d.send(match)).id,two.id);
  const status=await a.send({op:'sync',id:h.id,token:h.token});
  assert(status.ranked&&status.count===2&&status.phase==='race');
  c.close();d.close();
  const friend=await c.send({op:'create',riderLevel:50,map:127});
  const guest=await d.send({op:'join',id:friend.id});
  assert(!guest.ranked);assert.equal(guest.map,127);
  clients.forEach(c=>c.close());
  const entries=await Promise.all(clients.map(c=>c.send({...match,team:true})));
  assert.equal(new Set(entries.map(e=>e.id)).size,1);
  const full=await clients[0].send({op:'sync',id:entries[0].id,token:entries[0].token});
  assert(full.team&&full.count===6&&full.phase==='race');
  console.log('Pages 3v3 simultaneous clients OK');
  console.log('Pages signaling simulation, two simultaneous duels and unranked course 128 OK')
 }finally{clients.forEach(c=>c.close())}
}
test().catch(e=>{console.error(e);process.exitCode=1});
