const trials=[
 ['ice correction', 964,[[.76,{edge:true,x:1}],[.31,{}]],0],
 ['ice feather',964,[[1.04,{edge:true,x:.34}]],0],
 ['avoid catch',0,[[.7,{x:-1}],[.14,{edge:true,x:1}],[.4,{}],[.55,{edge:true,x:1}]],0],
 ['tip',0,[[.55,{load:1}]],1],
 ['safe tail',0,[[1.2,{load:-.72}],[.12,{}],[.65,{jump:true,spin:-.5}],[1,{}]],0],
 ['early release',0,[[.83,{load:-.72,x:-1}],[.3,{}]],1],
 ['stop',0,[[2,{y:1}],[.55,{}]],0],
 ['catch',0,[[1,{x:1}],[.3,{x:-1,edge:true}]],1],
 ['air trim',0,[[.62,{jump:true,spin:2/3}],[.55,{x:-1}],[.5,{}]],0],
 ['no trim',0,[[.62,{jump:true,spin:2/3}],[1,{}]],1],
 ['rail',0,[[3.8,{x:1,edge:true}]],1]
];
for(let [key,d,cmds,fails] of trials){
 const s=fresh();s.x=centerAt(d);s.speed=d?14.2:9.2;s.d=d;s.checked=gates.filter(g=>g.d<d).length;s.section=part(d);
 for(let [sec,cmd] of cmds)for(let i=0;i<Math.round(sec/DT);i++)step(s,{...blank(),...cmd});
 console.log(key,s.fails,s.why,s.tactic,s.tricks);
 if(s.fails!==fails){console.log('FAILED',key);process.exitCode=1}
 if(key==='stop'&&s.speed>.01)throw Error('brake')
}
for(let f of [.77,1,1.22]){
 feel=f;
 let s=fresh();let rng=1;
 for(let i=0;i<200000;i++){
  rng=(rng*1664525+1013904223)>>>0;
  if(i%91===0){var u={...blank(),x:rng%3-1,y:(rng>>>8)%5===0?1:0,edge:rng%5===3,load:(rng>>>8)%4===1?.72:0,jump:rng%7===2,spin:rng%2===0?1:.5}}
  step(s,u);
  if(!Number.isFinite(s.x+s.d+s.yaw+s.yawSpin+s.press+s.loft+s.speed+s.points))throw Error('nan');
  if(s.finished)s=fresh()
 }
}
console.log('stress test completed')
