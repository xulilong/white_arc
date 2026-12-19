const assert=require('node:assert/strict'),pressed=new Set(),hands=new Map(),key=k=>+pressed.has(k);
const nodes={},$=id=>nodes[id]??={id,getBoundingClientRect:()=>({x:10,y:10,top:10,width:60,height:80}),setPointerCapture(id){}};
let state=fresh(),mode='run',rushTap=false,holdSpin=null;
const window={PointerEvent:true},touchUI=true,save={manualEdge:true};
function down(name,x,y,id=1){
 const target=$(name);
 target.onpointerdown({button:0,clientX:x,clientY:y,pointerId:id,currentTarget:target,preventDefault(){}})
}
function move(name,x,y,id=1){$(name).onpointermove({type:'pointermove',clientX:x,clientY:y,pointerId:id})}
function up(name,x,y,id=1){$(name).onpointerup({type:'pointerup',clientX:x,clientY:y,pointerId:id})}
function runTicks(t){
 for(let j=0;j<Math.round(120*t);j++){const u=input();step(state,u);if(!u.jump)popTap=null;rushTap=false;trickTap=0}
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
 // The new default must exercise the same pointer path as a phone.
 save.manualEdge=false;matchType='free';boardID=0;feel=1;setTrack(1);
 for(const side of [-1,1]){
  freshRun();down('pad',40+2*side,50);
  assert(!input().edge);
  move('pad',40+11*side,50);assert(input().edge);
  move('pad',40+5*side,50);assert(input().edge);
  move('pad',40+2*side,50);assert(!input().edge);
  for(const dir of [side,-side,side]){
   move('pad',40+11*dir,50);runTicks(.60);
   assert(input().edge&&abs(state.slip)<.05);
  }
  assert.equal(state.rhythm,1);assert.equal(state.beats,3);
  const speed=state.speed;
  assert.match(ridingCue(state,input()),/滚刃/);
  up('pad',40,50);runTicks(1.1);assert(!state.beats);
  freshRun();down('pad',40,50);
  for(const dir of [side,-side,side]){
   move('pad',40+19*dir,62);runTicks(.60);
   assert(!input().edge&&input().y<.6);
   assert(abs(state.slip)>.45&&abs(state.edge)<.08)
  }
  assert.equal(state.rhythm,2);assert.equal(state.beats,3);
  assert.match(ridingCue(state,input()),/搓雪小回转/);
  assert(state.speed>3&&state.speed<speed-2);
  move('pad',40,66);runTicks(.05);assert(input().y<.6);
  move('pad',40-17*side,66);runTicks(.12);assert(input().y<.6);
  move('pad',40,72);assert(input().y>=.6);runTicks(1);assert(state.stop);
  move('pad',40,26);runTicks(.3);assert(!state.stop);
  freshRun();down('pad',40,50);
  for(let i=0;i<16;i++){move('pad',40+side*(i%2?11:-11),50);runTicks(.05)}
  assert(!state.beats,'thumb jitter should not score');
  freshRun();down('pad',40,50);
  for(const dir of [side,-side,side]){move('pad',40+23*dir,50);runTicks(.6)}
  assert(!state.beats,'full-pressure carves should not count as shallow rolls');
  assert(state.bestArc>2);
  // Releasing a spin with the approach thumb still steering must land straight.
  freshRun();down('pad',40+side*16,50);runTicks(.3);
  down('jump',40,50,2);move('jump',40+side*35,50,2);runTicks(.68);
  assert.equal(input().spin,side);assert(!input().edge);
  up('jump',40+side*35,50,2);runTicks(.06);
  assert(state.air>0);assert.equal(input().x,0);
  down('butter',40,50,3);runTicks(.42);assert(input().grab);
  up('butter',40,50,3);runTicks(.32);
  assert.equal(state.grabs,1);assert.equal(state.maxSpin,360);assert.equal(state.fails,0);
  freshRun();down('pad',40+side*16,50);down('jump',40,50,2);
  runTicks(.6);up('jump',40,50,2);runTicks(.1);
  move('pad',40,50);runTicks(.04);move('pad',40-side*14,50);runTicks(.12);
  assert(input().x*side<-.45&&state.angle*side<-4);
 }
 freshRun();down('jump',40,50);up('jump',40,50);runTicks(.2);
 assert(state.air>0);runTicks(.9);assert.equal(state.airs,1);
 freshRun();down('jump',40,50);runTicks(.44);$('jump').onpointercancel({type:'pointercancel',pointerId:1});
 runTicks(.33);assert.equal(state.air,0);assert(!state.charging);
 freshRun();down('jump',40,50);up('jump',40,50);down('pad',40,71);runTicks(.4);
 assert.equal(state.air,0);
 // The cap follows the touch without clamping the actual jump input.
 for(const dir of [-1,1]){
  freshRun();state.energy=100;down('jump',40,50);
  move('jump',40+dir*92,50+dir*27);
  const k=hands.get(1),cap=trickCap(k,null,true);
  assert.equal(input().spin,dir*3);assert.equal(input().invert,dir);
  assert(cap.x*dir>0&&cap.y*dir>0&&Math.hypot(cap.x,cap.y)<=.40001);
  assert(!input().boost);$('jump').onpointercancel({type:'pointercancel',pointerId:1});
  assert.deepEqual(trickCap(hands.get(1),null,true),{x:0,y:0});
  down('butter',40,50);move('butter',40,50-dir*22);
  assert(trickCap(hands.get(1),null,false).y*dir<0);
  assert.equal(input().load,.72*dir);
 }
 freshRun();assert(trickCap(null,{jump:true,spin:1,invert:0},true).x>0);
 assert(trickCap(null,{load:.72,x:0},false).y<0);
 console.log('Thumb rolls, brushed short turns, brake intent, quick pop, spin, grab and landing correction OK')
}
