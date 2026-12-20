const assert=require('node:assert/strict');
const {createService}=require('../build/multiplayer.cjs');
let now=0;
const service=createService(()=>now),call=q=>JSON.parse(JSON.stringify(service.dispatch(q)));
const go=(v,op='sync',data={})=>call({op,id:v.id,token:v.token,...data});
function create(map=1,password=''){return call({op:'create',map,password,nick:'山风',riderLevel:16})}
function join(r,password='',i=0){return call({op:'join',id:r.id,password,nick:'小雪'+i,worn:i%4})}
const gear=call({op:'create',map:0,worn:29,legs:11,board:14,helm:10,lensID:12,pad:4,ribbon:6,cover:8,pack:6});
const guest=call({op:'join',id:gear.id,sport:'ski',lead:'left',worn:30,legs:22,board:-1,helm:15,lensID:25,pad:6,ribbon:1.2,cover:-2,pack:10});
const look=p=>[p.suit,p.legs,p.board,p.helm,p.lens,p.pad,p.ribbon,p.cover,p.pack];
assert.deepEqual(look(guest.players[0]),[29,11,14,10,12,4,6,8,6]);
assert.deepEqual(look(guest.players[1]),Array(9).fill(0));
assert.deepEqual(guest.players.map(p=>p.sport),['snowboard','ski']);
assert.equal(guest.players[1].lead,1);
go(guest,'leave');go(gear,'leave');
const h=create(1,'alpha'),list=JSON.stringify(call({op:'list'}));
assert(!list.includes(h.token)&&!list.includes('alpha'));assert.throws(()=>go(h,'start'),/至少/);
assert.throws(()=>join(h),/密码/);assert.throws(()=>join(h,'wrong'),/密码/);
const v=join(h,'alpha');assert(!JSON.stringify(v).includes(h.token));assert.throws(()=>go(v,'map',{map:2}),/房主/);
assert.throws(()=>go(v,'start'),/房主/);assert.throws(()=>go({...h,token:'other'}),/离开/);
go(h,'map',{map:2});assert.equal(go(v).map,2);go(h,'leave');assert.equal(go(v).host,v.me);go(v,'leave');
for(const [count,id] of [[2,0],[6,1],[3,2],[2,3],[3,4],[2,5],[4,6],[6,7]]){
 const room=create(id),clients=[room];for(let i=1;i<count;i++)clients.push(join(room,'',i));
 if(count===6)assert.throws(()=>join(room),/已满/);
 const launch=go(room,'start');
 assert.throws(()=>join(room),/开始/);assert.throws(()=>go(room,'map',{map:1}),/开始/);
 assert.equal(go(room,'sync',{d:9000,finished:true}).self.d,0);
 const start=launch.start;now=start;
 let result,active=true;
 for(let i=1;i<4200&&active;i++){
  now=start+i*100;
  for(let j=0;j<count;j++){
   const state=go(clients[j],'sync',{round:launch.round,frames:[[(i-1)*12,i*12,{y:j%2?-1:0,edge:!!j,x:.20*Math.sin(i*.25+j)}]]});
   if(i===30){assert(state.self.d>20&&state.self.d<60);assert.equal(state.players.length,count)}
   if(state.phase==='complete'){result=state;active=false;break}
  }
 }
 assert(result);assert(result.players.every(p=>p.done&&!p.out));
 const rows=result.players.map(p=>[p.rank,p.line,p.score,p.checked-p.pass]);
 for(const c of clients)assert.deepEqual(go(c).players.map(p=>[p.rank,p.line,p.score,p.checked-p.pass]),rows);
 console.log('map',id,'players',count,'rank/line/score/misses',JSON.stringify(rows));
 assert.equal(go(room,'again').phase,'waiting');assert.equal(go(room,'map',{map:1}).map,1);
 const next=go(room,'start');assert.equal(next.round,2);assert(next.self.d===0);assert(next.players.every(p=>p.score==null&&p.rank==null&&p.line==null));for(const c of clients)go(c,'leave')
}
const quit=create(),survive=join(quit);go(quit,'start');go(quit,'leave');assert.equal(go(survive).phase,'waiting');assert.equal(go(survive).host,survive.me);
const q=join(survive);go(survive,'start');now+=5000;go(q,'leave');assert(go(survive).players.find(p=>p.id===q.me).out);
now+=50000;service.clean();assert.equal(call({op:'list'}).rooms.length,0);
console.log('access, public, password, privacy, 2–6 players, map change, host transfer, cancellation, disconnect, rematch and expiry OK')
// Two real control streams. The chaser steers into line and then peels out.
// Changing packet order must not turn an acceleration into an instant pass.
for(const first of [false,true]){
 const front=create(),chaser=join(front),launch=go(front,'start');
 for(let i=0;i<50;i++){
  now=launch.start+(i+1)*100;
  for(const client of first?[front,chaser]:[chaser,front]){
   const keys=client===front?{}:{y:i<1?1:-1,x:i>=4&&i<9?-.47:i>=22&&i<26?1:0};
   const r=go(client,'sync',{round:launch.round,frames:[[i*12,i*12+12,keys]],slings:9,windPasses:9});
   if(client===front){assert.equal(r.self.slings,0);continue}
   if(i===20)assert(r.self.windReady>0);
   if(i===25){assert.equal(r.self.slings,1);assert.equal(r.self.windPasses,0)}
   if(i===45){assert.equal(r.self.windPasses,1);assert(r.self.d>r.players[0].d)}
  }
 }
 go(front,'leave');go(chaser,'leave')
}
console.log('Room wake and actual overtake in both packet orders OK')
// The trailing rider catches a braking rider. Send only genuine controls
// and reverse packet ordering. The leader must never be knocked down.
for(const reverse of [false,true])for(const release of [false,true]){
 const leader=create(),tail=join(leader),heat=go(leader,'start');
 let hit=false,back,ahead;
 for(let i=0;i<52;i++){
  now=heat.start+(i+1)*100;
  for(const client of reverse?[tail,leader]:[leader,tail]){
   const input=client===leader?{y:i>=38&&i<44?1:0}:
    {y:i<1?1:-1,x:i>=4&&i<9?-.47:0,edge:i>26&&!(release&&hit)};
   const r=go(client,'sync',{round:heat.round,frames:[[i*12,i*12+12,input]],contacts:9,savedHits:9});
   assert.equal(r.self.heat,heat.round);
   if(client===leader)ahead=r.self;
   else{back=r.self;if(back.impact)hit=true}
  }
 }
 assert(hit);assert.equal(ahead.fails,0);assert.equal(back.contacts,1);
 assert.equal(back.savedHits,Number(release));assert.equal(back.fails,Number(!release));
 go(leader,'leave');go(tail,'leave')
}
console.log('Room rear impact, leader protection, save and fall in both packet orders OK')
