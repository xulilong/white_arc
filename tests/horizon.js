// Seeks use the same window as a lodge, including a real chain of recent
// choices. Exercise metre precision at large distances and both integer wraps.
{
 assert.equal(worldSpan,1_000_000_000);
 assert.equal(distanceText(999_999),'999,999 m');
 assert.equal(distanceText(worldSpan),'1,000,000 km');
 assert.equal(distanceText(worldSpan+1),'1,000,000.001 km');
 assert.equal(worldMix(worldSpan-1),0);
 assert.notEqual(worldMix(worldSpan),worldMix(2*worldSpan));
 assert.notEqual(snowHash(7),snowHash(2**32+7));
 if(typeof readChallenge==='function'){
  const link='#snow='+encodeURIComponent(JSON.stringify([12,'远山',worldSpan+9,22,27]));
  assert.equal(readChallenge(link,12).d,worldSpan+9)
 }
 const crossings=[50_000_000,worldSpan,worldSpan*2,2**31,2**32,10*worldSpan,1000*worldSpan];
 // Every four-character station name in a full rotation is distinct.
 const names=new Set();
 for(let i=6;i<198;i++){
  const stage=i*12+routePlan(i*2).roles.indexOf(4);
  const {name}=lodgeSite(stage);
  assert.equal(name.length,4);names.add(name)
 }
 assert.equal(names.size,192);
 let peak=0;
 for(const metre of crossings){
  const s=outing(1468563),at=journeyStage(metre),block=Math.floor(at/6);
  pickRoad(s,0,-3);
  for(let lap=block-roadWindow-5;routeDoor(lap)<metre-.2;lap++)pickRoad(s,lap,lap%3?-3:6);
  assert.equal(trailHistory.length,roadWindow+1);
  assert.equal(trailHistory[0].at,804);
  approachAt(s,metre-.1);s.t=metre/17;s.speed=19;s.safe=1;
  const start=s.d;
  for(let n=0;n<8;n++)step(s,blank());
  assert(s.d>metre&&s.d<metre+2&&!s.finished&&s.t>metre/17);
  assert(Math.abs(heightAt(start)-heightAt(s.d))<2);
  const lap=block+(block%2?1:2);
  for(let i=block;i<lap;i++)if(routeDoor(i)>start)pickRoad(s,i,5);
  const stage=lap*6+routePlan(lap).roles.indexOf(4),site=lodgeSite(stage);
  if(routeDoor(lap)<site.at)pickRoad(s,lap,-3);
  s.speed=18;approachAt(s,site.at-120);visit(s);
  const profileAt=d=>[centerAt(d),halfAt(d),heightAt(d),mountainX(d),trailLand(d),stretch(journeyStage(d)).role];
  const path=()=>[-50,0,12,98,222,370,480].map(n=>profileAt(site.at+n));
  const before=path();
  assert.equal(visitChoice(s,'save'),'home');
  const text=JSON.stringify(savedLodge()),slot=JSON.parse(text);
  peak=Math.max(peak,Buffer.byteLength(text));
  assert.equal(slot.roads.length,roadWindow+1);
  assert.equal(slot.ride.d,site.at);
  // Earlier versions wrote every fork. Ignore middle history while
  // retaining the original story choice and the latest chain.
  if(metre===worldSpan){
   const old={...slot.roads[0],at:slot.roads[0].at+3000,stage:9};
   slot.roads.splice(1,0,old)
  }
  journeySeed=slot.seed;setTrack(1);
  const back=restoreBreak(slot,false);
  assert.equal(trailHistory.length,roadWindow+1);
  assert.deepEqual(path(),before);
  assert.equal(lodgeSite(stage).name,back.visit.name);
  assert(features.length<150&&itineraries.size<=4);
  assert.equal(visitChoice(back,'depart'),'ride');
  for(let i=0;i<32;i++)step(back,blank());
  assert(back.d>site.at&&!back.finished&&!savedLodge())
 }
 assert(peak<12000);
 console.log('Distance boundaries, docking and exact continuation through '+crossings.at(-1)/1000+' km OK, peak save '+peak+' bytes')
}
// Optional coverage sweep. Follow one connected route, checking every fork,
// all six terrain profiles per mountain and every rest area. This advances
// by terrain features, not by individual 1/120 s physics frames.
if(process.env.ARC_LONG_TEST==='1'){
 const run=outing(1468563),last=journeyStage(worldSpan)+12;
 let forks=0,lodges=0,prior=0,maxGap=0,minGap=Infinity,maxItems=0;
 for(let i=0;i<=last;i++){
  const start=legStart(i),end=legStart(i+1);
  if(journeyStage(start)!==i||journeyStage(end-.01)!==i||end<=start)throw Error('Leg lookup '+i);
  const a=stretch(i),m=(start+end)*.5;
  if(a.role===2){
   forks++;
   const lap=Math.floor(i/6),exit=routeDoor(lap)+124;
   pickRoad(run,lap,lap>1&&lap%7===0?-8:lap%4?5:-2);
   if(trailHistory.at(-1).at!==exit||trailHistory.length>roadWindow+1)throw Error('Fork '+i)
  }
  extendJourney(m);
  if(!Number.isFinite(heightAt(m)+centerAt(m)+slopeAt(m)+mountainX(m))||!(halfAt(m)>=6))throw Error('Terrain '+i);
  if(a.rest){
   const {at}=lodgeSite(i);
   if(at<=prior||!quietSlope(at)||!(at>start&&at<end))throw Error('Lodge '+i);
   if(prior){minGap=Math.min(minGap,at-prior);maxGap=Math.max(maxGap,at-prior)}
   lodges++;prior=at
  }
  maxItems=Math.max(maxItems,features.length);
  if(i%250000===0)console.log('scanned km',Math.floor(m/1000),'lodges',lodges,'peak items',maxItems)
 }
 assert(maxItems<150);assert(prior>=worldSpan-8000);
 console.log(JSON.stringify({legs:last+1,forks,lodges,minGap,maxGap,maxItems,through:legStart(last+1)}))
}
