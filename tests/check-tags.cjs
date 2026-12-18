const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const src=fs.readFileSync('src/online.js','utf8');
const labels={},ctx={multi:{room:{team:false}},teamName:i=>i?'焰峰队':'冰川队',mode:'run',isRace:()=>true,online:()=>false,vis:(n,v)=>{ctx.$(n).hidden=!v},$:n=>labels[n]||={style:{}},cam:{updateMatrixWorld(){}},state:{d:54},innerWidth:844,innerHeight:390,
  followers:Array.from({length:5},()=>({root:{visible:true}})),heightAt:()=>0,abs:Math.abs,seatColors:['#fd9151','#69dcff'],tagPos:{set(x){this.x=x;this.y=.15;this.z=.7;return this},project(){}},
  rivals:[{x:1.4,d:54.7,name:'阿岚'},{x:-1.3,d:55.2,name:'小满'},{x:.55,d:65,name:'山雀'}]};
vm.createContext(ctx);vm.runInContext(src.slice(src.indexOf('const teamTint='),src.indexOf('const tagPos=')),ctx);vm.runInContext(src.slice(src.indexOf('function tagOpponents()'),src.indexOf('function drawPlaces()')),ctx);
ctx.tagOpponents();
assert.equal(labels.netName0.textContent,'阿岚 <1m ▸');assert.equal(labels.netName1.textContent,'◂ 小满 1m');assert.equal(labels.netName2.textContent,'山雀');
ctx.online=()=>true;ctx.rivals=[{x:.32,d:61,seat:2,nick:'北坡'},{x:.32,d:64,seat:1,nick:'松子'}];ctx.tagOpponents();
assert.equal(labels.netName0.textContent,'2 · 北坡');assert.notEqual(labels.netName0.style.top,labels.netName1.style.top);assert(labels.netName2.hidden);
ctx.multi.room.team=true;ctx.rivals.forEach((op,i)=>op.team=i);ctx.tagOpponents();
assert.equal(labels.netName0.textContent,'冰 · 北坡');assert.equal(labels.netName1.textContent,'焰 · 松子');
assert.notEqual(labels.netName0.style.borderLeftColor,labels.netName1.style.borderLeftColor);
ctx.mode='ready';ctx.tagOpponents();assert(labels.netNames.hidden);
console.log('Opponent arrows, near ties, stacked tags, offline/online switch and pause visibility OK')
