// Opt-in record transfer. Intentionally excludes identity, spendable balances,
// ratings, replays, rescue counters and in-progress adventures.
const recordFields=['xp','total','snowTicks','runs','bestAdventure'];
function cloudRecord(source=save){
 const metric=n=>Number.isFinite(n)&&n>=0&&n<=Number.MAX_SAFE_INTEGER;
 const data={};
 for(const key of recordFields){
  const n=source[key]??(source===save?0:NaN);
  if(!metric(n)||(key!=='total'&&!Number.isSafeInteger(n)))throw Error('滑行数据异常，未同步');
  data[key]=n
 }
 if(!Array.isArray(source.stars)||source.stars.length!==128||!source.stars.every(n=>Number.isInteger(n)&&n>=0&&n<=7)||
    !Array.isArray(source.skill)||source.skill.length!==5||!source.skill.every(metric))throw Error('请更新游戏后再同步');
 data.stars=source.stars.slice();data.skill=source.skill.slice();
 return data
}
function cloudSummary(record){
 if(!record)return '暂无备份';
 const data=cloudRecord(record);
 return data.xp+' XP · '+(data.total/1000).toFixed(2)+' km · '+data.stars.reduce((s,n)=>s+starCount(n),0)+' ★'
}
function installRecord(sport,source){
 if(!save.joined||save.sport!==sport||!stored)throw Error('本机状态已改变，请重新打开云进度');
 const current=cloudRecord(),incoming=cloudRecord(source);
 for(const key of recordFields)incoming[key]=Math.max(current[key],incoming[key]);
 incoming.stars=incoming.stars.map((mask,i)=>mask|current.stars[i]);
 incoming.skill=incoming.skill.map((v,i)=>Math.max(v,current.skill[i]));
 Object.assign(save,incoming);commit();
 if(!stored){Object.assign(save,current);throw Error('云端已保存，本机空间不足，请清理后重试')}
 runStartXP=save.xp
}
