'use strict';
const assert=require('node:assert/strict');
const allowed='https://snow-demo.github.io';
process.env.SNOW_ORIGINS=allowed;
const srv=require('../build/server.cjs').endpoint();
srv.listen(0,'127.0.0.1',async()=>{
 try{
  const url='http://127.0.0.1:'+srv.address().port+'/api';
  const call=(method,origin,payload)=>fetch(url,{method,headers:{'Content-Type':'application/json','Origin':origin,'Access-Control-Request-Method':'POST','Access-Control-Request-Headers':'content-type'},body:payload&&JSON.stringify(payload)});
  for(const method of ['POST','OPTIONS']){
   const res=await call(method,allowed+'.invalid',method==='POST'?{op:'list'}:undefined);
   assert.equal(res.status,403);assert(!res.headers.has('access-control-allow-origin'))
  }
  const pre=await call('OPTIONS',allowed);
  assert.equal(pre.status,204);assert.equal(pre.headers.get('access-control-allow-origin'),allowed);
  const send=async payload=>{const r=await call('POST',allowed,payload);assert.equal(r.headers.get('access-control-allow-origin'),allowed);return r.json()};
  const host=await send({op:'create',map:2,password:'tmp'});
  const guest=await send({op:'join',id:host.id,password:'tmp'});
  assert.equal(guest.count,2);
  assert.equal((await send({op:'start',id:host.id,token:host.token})).phase,'race');
  assert.equal((await send({op:'sync',id:guest.id,token:guest.token})).map,2);
  console.log('HTTPS Pages origin preflight, protected join, start and untrusted-origin rejection OK')
 }catch(e){console.error(e);process.exitCode=1}finally{srv.close();srv.closeAllConnections()}
})
