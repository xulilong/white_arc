const assert=require('node:assert/strict'),pressed=new Set(),hands=new Map(),key=k=>+pressed.has(k);
const nodes={},$=id=>nodes[id]??={id,getBoundingClientRect:()=>({x:10,y:10,top:10,width:60,height:80}),setPointerCapture(id){}};
let state=fresh(),mode='run',rushTap=false,holdSpin=null;
const window={PointerEvent:true},touchUI=true;
function down(name,x,y,id=1){
 const target=$(name);
 target.onpointerdown({button:0,clientX:x,clientY:y,pointerId:id,currentTarget:target,preventDefault(){}})
}
function move(name,x,y,id=1){$(name).onpointermove({type:'pointermove',clientX:x,clientY:y,pointerId:id})}
function up(name,x,y,id=1){$(name).onpointerup({type:'pointerup',clientX:x,clientY:y,pointerId:id})}
function runTicks(t){
 for(let j=0;j<Math.round(120*t);j++){step(state,input());rushTap=false;trickTap=0}
}
function freshRun(){clearKeys();state=fresh()}
function checks(){
 for(let kind of ['free','career','race','school']){
  matchType=kind;setTrack(1);freshRun();state.energy=100;
  state.energy=0;down('edge',40,145);runTicks(2);assert.equal(state.energy,12);assert.equal(state.flowRate,6);
  move('edge',40,50);runTicks(.05);assert.equal(state.boosts,0);move('edge',40,145);
  gain(state,100);move('edge',40,50);runTicks(.1);assert.equal(state.boosts,1);
  assert.equal(state.energy,0);assert(input().edge);up('edge',40,50);assert(!input().edge);assert(!rushTap);
  freshRun();down('edge',40,145);runTicks(.4);
  crash(state,'test','test');const previousEnergy=state.energy;
  runTicks(1);assert.equal(state.energy,previousEnergy);runTicks(1.4);
  assert(!state.fall);assert(!state.blocked);assert(state.energy>=previousEnergy+5);
  down('butter',40,50,2);up('butter',40,25,2);runTicks(.33);assert.equal(state.foot,1);
  runTicks(.65);assert.equal(state.foot,0);assert.equal(state.flowRate,6);up('edge',40,145);
  freshRun();down('butter',40,50);up('butter',40,75);runTicks(.1);assert.equal(state.foot,-1);
  down('edge',40,145);runTicks(.15);assert.equal(state.foot,0);assert.equal(state.flowRate,6);
  freshRun();state.energy=100;
  down('charge',4,4);runTicks(.1);assert.equal(state.boosts,1);assert.equal(state.energy,0);
  assert(state.boost>2);assert(state.speed>8.7);
  for(let dir of [1,-1]){
   freshRun();down('butter',40,50);move('butter',40+dir*22,48);
   assert.equal(input().trick,dir);runTicks(.08);up('butter',40+dir*22,48);
   assert.equal(input().trick,0);runTicks(1.5);assert.equal(state.flips,1);assert.equal(state.tricks,1);
   freshRun();down('butter',40,50);up('butter',42,52);runTicks(.12);
   down('butter',40,50);up('butter',40,50);runTicks(2);assert.equal(state.stance,2);assert.equal(state.flips,1);
   freshRun();state.air=.8;down('butter',40,50);state.t+=.14;assert(input().grab);
   up('butter',40,50);assert(!input().grab);assert.equal(input().trick,0);
   let y=50-dir*17;
   freshRun();down('butter',40,50);move('butter',40,y);up('butter',40,y);runTicks(.29);
   assert.equal(state.foot,dir);assert(Math.abs(state.press)>.85);runTicks(.60);
   assert.equal(state.foot,0);assert.equal(state.tricks,1);assert.equal(state.flips,0);
   freshRun();down('butter',40,50);move('butter',40,50-dir*14);up('butter',40,50-dir*14);runTicks(.21);
   assert.equal(state.foot,dir);assert.equal(Math.sign(state.press),dir);
   for(const drift of [0,8,-8]){
    freshRun();down('butter',40,50);move('butter',40,y);runTicks(.36);move('butter',80,y+drift);runTicks(1.05);
    assert.equal(state.foot,dir);assert(Math.abs(Math.abs(state.pivot)-PI)<.01);
    up('butter',80,y+drift);runTicks(.12);assert.equal(state.flips,1);assert.equal(state.fails,0)
   }
   freshRun();down('butter',40,50);move('butter',40,y);runTicks(.35);down('pad',12,50,2);runTicks(1.07);up('butter',40,y);up('pad',12,50,2);runTicks(.1);
   assert.equal(state.flips,1);assert.equal(state.fails,0);
   freshRun();down('butter',40,50);move('butter',40,y);runTicks(.1);$('butter').onpointercancel({type:'pointercancel',pointerId:1});runTicks(.25);assert.equal(state.foot,0);assert(!tapBalance);
   const code=dir===1?'KeyV':'KeyB';freshRun();balanceDown(code);pressed.add(code);balanceUp(code);runTicks(.2);assert.equal(state.foot,dir);
  }
  console.log(kind,'button boost, four-way style flicks, double tap, aerial grab, 180° by single and dual pointer, cancel, V/B passed')
 }
 freshRun();matchType='race';setTrack(1);state.energy=100;state.releaseTime=1;
 down('edge',40,145);move('edge',40,50);runTicks(.04);
 assert.equal(state.links,1);assert.equal(state.boostTotal,2.8);assert.equal(state.boosts,1);up('edge',40,50);
 freshRun();state.energy=99;down('charge',4,4);runTicks(.05);assert.equal(state.boosts,0);assert(state.tip.includes('99'));
 state.energy=100;pressed.add('KeyS');down('charge',4,4);runTicks(.06);assert.equal(state.boosts,0);assert.equal(state.energy,100);pressed.delete('KeyS');down('charge',4,4);runTicks(.08);assert.equal(state.boosts,1);
}
