function sim(seq,show=true){let s=fresh();for(let [time,u] of seq){for(let i=0;i<Math.round(time*120);i++)step(s,{...blank(),...u});if(show)console.log(s.d.toFixed(1),s.x.toFixed(1),s.speed.toFixed(2),s.yaw.toFixed(2),s.fall.toFixed(2),s.tactic,s.arc,s.turns,s.tricks,s.why,s.stance,s.angle.toFixed(3),s.tip)}return s}
function verify(condition,name){if(!condition)throw Error(name);console.log('OK',name)}
let edgeRun=sim([[1.2,{x:-1,edge:true}],[1.5,{x:1,edge:true}],[1.5,{x:-1,edge:true}],[1,{x:1,edge:true}],[1,{}]]);
verify(edgeRun.turns>=3&&!edgeRun.fails,'linked turns')
let pop=sim([[.4,{load:.72}],[1.04,{load:.72,x:1}],[.1,{}],[.62,{jump:true,spin:1}],[1.5,{}]]);
verify(pop.stance===3&&pop.tricks===2&&!pop.fails,'press + nollie');
let catchEdge=sim([[1,{x:-1}],[.35,{x:1,edge:true}],[2,{}]]);
verify(catchEdge.fails===1&&catchEdge.fall===0,'catch and recover');
let late=sim([[.38,{jump:true,spin:1}],[.8,{}]]);
verify(late.fails===1,'bad landing');
let spr=sim([[360,{}]],false);
console.log('idle',spr.finished,spr.d,spr.fails,spr.pass,spr.t);
let guided=fresh();for(let j=0;j<120*240&&!guided.finished;j++){
 let s=guided,goal=gates[s.checked]||{x:centerAt(s.d),d:TOTAL+10};
 let delta=goal.x-s.x,angle=Math.atan2(delta,Math.max(6,goal.d-s.d));
 let x=clamp(4*(angle-s.yaw),-.82,.82);
 step(s,{...blank(),x,edge:true});
}
console.log('guided',guided.finished,guided.fails,guided.pass,guided.t);verify(guided.finished&&guided.pass===22,'complete run')
