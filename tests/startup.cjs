'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const page=fs.readFileSync('docs/index.html','utf8');
const files=JSON.parse(page.match(/const arcFiles=(.+);/)[1]);
const stream=page.slice(page.indexOf('const arcFiles='),page.indexOf('</script>'));
const tick=()=>new Promise(resolve=>setImmediate(resolve));

function launch({gzip=true,local=false,three={}}={}){
 const requests=[],scripts=[],runs=[],errors=[],ticket={open:true,poster:false},timers={};
 const preload={href:files.engine,addEventListener(name,handler){this[name]=handler}};
 let admit;
 const context={
  location:{protocol:local?'file:':'https:'},window:{WebGL2RenderingContext:true},
  performance:{getEntriesByName:()=>[]},
  document:{getElementById:()=>ticket,querySelectorAll:()=>[preload],createElement:()=>({}),
   head:{appendChild(s){scripts.push(s.src);s.onload()}}},
  care:{enter(start){admit=()=>{ticket.open=false;return start()}}},
  bootFailed:false,bootProgress(){},bootFailure(message){errors.push(message)},
  THREE:three,runWhiteArc(rig){runs.push(rig)},revealPoster(){ticket.poster=true},
  Blob,Response,DecompressionStream:gzip?DecompressionStream:undefined,
  setTimeout(fn,ms){timers[ms]=fn},clearTimeout(){},
  XMLHttpRequest:class{
   open(method,url){assert.equal(method,'GET');this.url=url}
   send(){requests.push(this)}
   complete(broken=false){
    const bytes=fs.readFileSync('docs/'+this.url.split('?')[0]);
    this.response=bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length-(broken?1:0));
    this.status=200;this.onprogress({loaded:this.response.byteLength});this.onload();this.onloadend()
   }
  }
 };
 vm.runInNewContext(stream,context);
 return {requests,scripts,runs,errors,admit,preload,ticket,timers}
}
(async()=>{
 const reader=launch();
 reader.requests[0].complete();reader.timers[650]();await tick();
 assert(!reader.ticket.poster,'cover must not compete with the pending script');
 reader.preload.load();await tick();
 assert(reader.ticket.poster);assert.equal(reader.runs.length,0);
 for(const gzip of [true,false]){
  const a=launch({gzip});
  assert.deepEqual(a.requests.map(r=>r.url),[(gzip?files.lobby:files.plainLobby).url]);
  // Exercise both orderings of the tap and the response.
  if(gzip)a.requests[0].complete();
  await tick();
  assert.equal(a.scripts.length,0);assert.equal(a.runs.length,0);
  const entered=a.admit();
  if(!gzip)a.requests[0].complete();
  a.timers[650]();a.preload.load();
  await entered;
  assert(!a.ticket.poster,'quick entry must skip the HD cover');
  assert.equal(a.requests.length,1);assert.deepEqual(a.scripts,[files.three,files.engine]);
  assert.equal(a.runs.length,1);assert.equal(a.runs[0].plain,!gzip);
  assert.deepEqual(a.errors,[])
 }
 const retry=launch();
 retry.requests[0].onerror();await tick();
 const entered=retry.admit();
 assert.equal(retry.requests[1].url,files.lobby.url);
 retry.requests[1].complete(true);await tick();
 assert.equal(retry.requests[2].url,files.quick.url);
 retry.requests[2].complete();await entered;
 assert.equal(retry.runs.length,1);assert.equal(retry.runs[0].prefix,null);
 const local=launch({local:true});await local.admit();
 assert.equal(local.requests.length,0);assert.equal(local.errors.length,1);
 const missing=launch({three:false});
 const loading=missing.admit();missing.requests[0].complete();await loading;
 assert.equal(missing.runs.length,0);assert.match(missing.errors[0],/组件未就绪/);
 // Run the actual embedded fallback with neither native decoder available.
 const offline=fs.readFileSync('build/白弧-单文件.html','utf8');
 const source=offline.slice(offline.indexOf('var ArcZip='),offline.indexOf('admitted.then('));
 const rig=await vm.runInNewContext('Uint8Array.fromBase64=undefined;\n'+source+'\nembeddedRider()',{atob});
 for(const [part,name] of [['rig','rider'],['gear','gear'],['shape','shape']]){
  assert(Buffer.from(rig[part]).equals(fs.readFileSync('assets/'+name+'.bin')))
 }
 console.log('Ticket prefetch, compatibility, retry and lossless offline fallback OK')
})().catch(e=>{console.error(e);process.exitCode=1});
