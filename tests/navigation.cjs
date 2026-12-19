'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const source=fs.readFileSync('src/input.js','utf8');
const hub=fs.readFileSync('src/ui/player.html','utf8').split('</section>')[0];
assert.deepEqual([...hub.matchAll(/<strong>([^<]+)<\/strong>/g)].map(m=>m[1]),['雪道冒险','单人模式','竞速大厅']);
assert.doesNotMatch(hub,/冒险手册|雪道图|id="(?:fields|trekBook|trekWeek)"/);
const calls=[];
const ctx={
 rideStats:{leave(){}},state:{},coach:{},openGuide:()=>calls.push(['guide',ctx.coach.index]),soloIndex:0,mapID:3,online:()=>ctx.matchType==='lan',
 setMap(){},flushSnow(){},hideOpponents(){},clearKeys(){},clearParticles(){},setupCourse(){},
 navTo:view=>calls.push(view),menuSolo:()=>calls.push('solo'),
 openTrails:(view,id)=>calls.push([view,id])
};
vm.runInNewContext(fs.readFileSync('src/game.js','utf8').match(/^function runDestination[^]*?^}/m)[0],ctx);
vm.runInNewContext(source.slice(source.indexOf('function leaveRun('),source.indexOf('function resume(')),ctx);
for(const mode of ['pause','finish']){
 for(const [matchType,expected] of [
  ['free',['home',['free',3]]],['career',['home','solo',['career',3]]],
  ['race',['home','solo']],['adventure',['home']],['school',['home']]
 ]){
  Object.assign(ctx,{matchType,mode,startID:2});
  ctx.leaveRun();
  assert.deepEqual(calls.splice(0),expected,mode+' / '+matchType);
  assert.equal(ctx.mode,'ready');
  assert.equal(ctx.startID,0);
 }
}
for(const mode of ['pause','finish']){
 Object.assign(ctx,{mode,matchType:'adventure',state:{fromSolo:true}});
 ctx.leaveRun();assert.deepEqual(calls.splice(0),['home','solo']);assert.equal(ctx.soloIndex,2)
}
for(const index of [0,3,8,9]){
 ctx.mode='pause';ctx.matchType=index>=8?'clinic':'free';ctx.state={practiceIndex:index};
 ctx.leaveRun();assert.deepEqual(calls.splice(0),['home',['guide',index]]);
}
ctx.matchType='race';ctx.leaveRun('home');
assert.deepEqual(calls.splice(0),['home']);
ctx.matchType='lan';ctx.mode='run';ctx.leaveRun('home');
assert.equal(ctx.mode,'run');
assert.deepEqual(calls,[]);
console.log('Pause and finish destinations, direct home and online exit guard OK');

// Both lobbies share the same slides, with the ranked example shown online only.
const lobby=fs.readFileSync('src/lobby.js','utf8');
const screen={setPointerCapture(){},dataset:{}},turns=[];
Object.assign(ctx,{abs:Math.abs,artSVG:(box,body)=>body,multi:{view:'soloRules'},menuRaces:()=>calls.push('online')});
vm.runInNewContext(lobby.slice(lobby.indexOf('function swipeScene('),lobby.indexOf('function closePanel(')),ctx);
vm.runInNewContext(fs.readFileSync('src/briefing.js','utf8'),ctx);
for(const touch of [true,false]){
 const solo=ctx.racePages(touch,false),net=ctx.racePages(touch,true);
 assert.deepEqual(Array.from(solo,r=>r[0]),['gate','line','chase','butter','air']);
 assert.deepEqual(net.slice(0,-1),solo);assert.equal(net.at(-1)[0],'rank');
 assert.match(solo[3][5],touch?/左右滑「花式」/:/K 或 L/);assert.match(solo[4][5],touch?/「跳」/:/空格/);
 for(const [id] of solo)assert.doesNotMatch(ctx.raceDiagram(id),/undefined|NaN/);
}
ctx.swipeScene(screen,d=>turns.push(d));
const start={isPrimary:true,pointerId:1,button:0,clientX:150,clientY:60,target:{closest:()=>null}};
for(const [x,y] of [[50,72],[240,60],[180,62],[220,155]]){
 screen.onpointerdown(start);screen.onpointerup({...start,clientX:x,clientY:y})
}
screen.onpointerdown(start);screen.onpointercancel();screen.onpointerup({...start,clientX:20});
assert.deepEqual(turns,[1,-1]);
ctx.backPanel();ctx.multi.view='rules';ctx.backPanel();
assert.deepEqual(calls,['solo','online']);
console.log('Race briefing chapters, controls, directional swipes, cancellation and lobby return OK');
