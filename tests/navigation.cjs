'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const source=fs.readFileSync('src/input.js','utf8');
const calls=[];
const ctx={
 mapID:3,online:()=>ctx.matchType==='lan',
 flushSnow(){},hideOpponents(){},clearKeys(){},clearParticles(){},setupCourse(){},
 navTo:view=>calls.push(view),menuRaces:()=>calls.push('race'),
 openTrails:(view,id)=>calls.push([view,id])
};
vm.runInNewContext(source.slice(source.indexOf('function leaveRun('),source.indexOf('function resume(')),ctx);
for(const mode of ['pause','finish']){
 for(const [matchType,expected] of [
  ['free',['home',['free',3]]],['career',['home',['career',3]]],
  ['race',['home','race']],['school',['home']]
 ]){
  Object.assign(ctx,{matchType,mode,startID:2});
  ctx.leaveRun();
  assert.deepEqual(calls.splice(0),expected,mode+' / '+matchType);
  assert.equal(ctx.mode,'ready');
  assert.equal(ctx.startID,0);
 }
}
ctx.matchType='race';ctx.leaveRun('home');
assert.deepEqual(calls.splice(0),['home']);
ctx.matchType='lan';ctx.mode='run';ctx.leaveRun('home');
assert.equal(ctx.mode,'run');
assert.deepEqual(calls,[]);
console.log('Pause and finish destinations, direct home and online exit guard OK');
