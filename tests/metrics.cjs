'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const code=['metrics','transport','webstats'].map(file=>fs.readFileSync('src/'+file+'.js','utf8')).join('\n');
function client(options={}){
 const requests=[],storage=options.storage||new Map(),hooks={},care={canRecord:!options.blocked};
 const env={URLSearchParams,STORE:'unit',care,document:{querySelector(){return {content:options.site??'https://events.example.org'}},
  getElementById:()=>({checked:!!options.agree}),addEventListener(n,f){hooks[n]=f}},
  location:new URL(options.url||'https://xulilong.github.io/white_arc/?token=secret#snow=nickname'),
  navigator:{globalPrivacyControl:options.gpc,doNotTrack:options.dnt},window:{addEventListener(n,f){hooks[n]=f}},
  localStorage:{getItem:k=>storage.get(k)??null,removeItem:k=>storage.delete(k),
   setItem(k,v){if(options.full)throw Error('quota');storage.set(k,v)}},
  setTimeout(){return 1},clearTimeout(){},fetch(url,req){requests.push({url,req});return Promise.resolve({status:options.status||204})}};
 const [track,stats]=vm.runInNewContext(code+'\n;[rideStats,webStats]',env);
 return {track,stats,storage,requests,hooks}
}
const init=()=>({hearts:3,d:0,t:0,nick:'secret',x:42,password:'password',why:'',week:null});
(async()=>{
 for(const o of [{blocked:true},{site:''},{site:'https://a.b/unsafe'},{dnt:'1'},{gpc:true},{url:'file:///game.html'},{url:'https://different.github.io/white_arc/'},{url:'https://xulilong.github.io/other/'}]){
  const c=client({...o,agree:true});c.stats.begin();c.track.open();c.track.start(init(),'adventure',1);c.hooks.pagehide();
  assert(!c.stats.enabled());assert.equal(c.storage.size+c.requests.length,0);
 }
 const {track,stats,storage,requests,hooks}=client({status:503});
 track.open();track.start(init(),'adventure',1);hooks.pagehide();assert.equal(storage.size+requests.length,0);
 stats.begin();track.open();track.open();
 const s=init();track.start(s,'adventure',1);track.start(s,'adventure',1);
 Object.assign(s,{d:301,t:20.7,sparks:1,jumps:1,turns:1});
 for(let i=0;i<1200;i++)track.sample(s);
 for(const why of ['被滑落的雪板绊倒','撞上自拍滑手','冲出弯门']){
  Object.assign(s,{why,hearts:s.hearts-1,d:s.d+52,t:s.t+4.1});track.sample(s);track.sample(s)
 }
 track.finish(s);track.finish(s);track.offer(s);track.offer(s);
 s.rescueLedger={at:s.d};s.hearts=1;track.rescue(s);track.rescue(s);
 Object.assign(s,{hearts:0,d:900,why:'secret'});track.finish(s);track.offer(s);
 track.start(init(),'adventure',1);track.start(init(),'adventure',1);track.leave();track.leave();
 track.start({...init(),week:27},'adventure',1);track.leave();
 for(const type of ['lan','clinic','free'])track.start({...init(),practiceIndex:type==='free'?0:null},type,1);
 hooks.pagehide();await Promise.resolve();hooks.online();await Promise.resolve();
 assert.equal(requests.length,2);assert.equal(requests[0].req.body,requests[1].req.body);
 const retry=client({storage});assert(retry.stats.enabled());
 for(let i=0;i<3;i++){retry.hooks.online();await Promise.resolve()}
 assert.equal(retry.requests.length,2);assert.equal(requests[0].req.body,retry.requests[0].req.body);
 const sent=retry.requests.flatMap(({url,req})=>{
  assert.equal(url,'https://events.example.org/api/collect');assert.equal(req.credentials,'omit');assert.equal(req.referrerPolicy,'no-referrer');
  assert(!/secret|nickname|password/.test(req.body));return JSON.parse(req.body).events
 });
 const by=k=>sent.filter(x=>x.event===k);
 assert.deepEqual(by('wa_start').map(x=>x.first),[1,0,0,1]);assert.equal(by('wa_start').at(-1).mode,'weekly');
 assert.deepEqual(by('wa_result').map(x=>[x.meters,x.seconds,x.rescued]),[[457,33,0],[900,33,1]]);
 assert.deepEqual(by('wa_loss').map(x=>x.detail),['被滑落的雪板绊倒','撞上自拍滑手','冲出弯门','其他']);
 assert.deepEqual(['wa_open','wa_mark','wa_offer','wa_rescue','wa_again','wa_exit'].map(k=>by(k).length),[1,4,1,1,1,3]);
 assert.equal(new Set(sent.map(x=>x.session+x.n)).size,sent.length);
 assert(!client({storage,site:'https://changed.org'}).stats.enabled());
 retry.stats.stopSharing();assert.equal(storage.size,0);retry.track.start(init(),'race',3);retry.hooks.online();assert.equal(retry.requests.length,2);
 for(const [url,detail] of [['https://events.example.org/?wa_src=xhs&auth=hidden','xhs'],['https://events.example.org/?wa_src=private-id','']]){
  const entry=client({url,agree:true});entry.track.open();entry.hooks.pagehide();await Promise.resolve();
  const payload=entry.requests[0].req.body;assert(!/hidden|private-id/.test(payload));assert.equal(JSON.parse(payload).events[0].detail,detail)
 }
 const noQuota=client({agree:true,full:true});noQuota.track.open();noQuota.hooks.pagehide();assert.equal(noQuota.requests.length,1);
 const full=client({agree:true});
 for(let i=0;i<120;i++)full.track.start(init(),'adventure',1);
 assert.equal(JSON.parse(full.storage.get('unit:events-2')).pending.length,96);
 console.log('Metrics: consent, payload allowlist, rescue, retry identity, opt-out and bounded queue OK')
})().catch(e=>{console.error(e);process.exitCode=1})
