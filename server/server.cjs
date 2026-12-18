'use strict';
const http=require('node:http'),path=require('node:path'),fs=require('node:fs'),zlib=require('node:zlib');
const {createService}=require('./multiplayer.cjs');
const root=__dirname,read=f=>fs.readFileSync(path.join(root,f));
const app=createService(),local=process.env.SNOW_LOCAL==='1',cache={},limits=new Map();
// Cross-origin access is opt-in for an operator's specific Pages origin.
const allowed=new Set((local?'':process.env.SNOW_ORIGINS||'').split(',').map(it=>it.trim()).filter(Boolean).map(raw=>{
 const u=new URL(raw);
 if(u.origin!==raw.replace(/\/$/,'')||u.username||u.password||u.hostname.includes('*')||
   (u.protocol!=='https:'&&!(u.protocol==='http:'&&['localhost','127.0.0.1'].includes(u.hostname))))throw Error('SNOW_ORIGINS 需要精确的 HTTPS 来源，不含路径');
 return u.origin
}));
let last=Date.now();
function page(){
 const m=fs.statSync(path.join(root,'白弧.html')).mtimeMs;
 if(m!==cache.m){cache.html=read('白弧.html');cache.gz=zlib.gzipSync(cache.html,{level:3});cache.m=m}
 return cache
}
function endpoint(prefix='',allowQR=false,expected=''){
 return http.createServer((req,res)=>{
  res.setHeader('X-White-Arc','room-1');
  res.setHeader('Cache-Control','no-store');res.setHeader('Referrer-Policy','no-referrer');
  res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('X-Frame-Options','DENY');
  res.setHeader('Content-Security-Policy',"default-src 'none'; img-src 'self' data: blob:; style-src 'unsafe-inline'; script-src 'unsafe-inline'; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'");
  const send=(status,type,body)=>{
   res.writeHead(status,{'Content-Type':type,'Content-Length':Buffer.byteLength(body)});
   res.end(req.method==='HEAD'?undefined:body)
  };
  const json=(status,data)=>send(status,'application/json; charset=utf-8',JSON.stringify(data));
  if(expected&&req.headers.host!==expected)return json(403,{error:'地址无效'});
  if(req.method==='GET'||req.method==='HEAD'){
   if(allowQR&&req.url==='/phone.png'){
    try{return send(200,'image/png',read('手机试玩.png'))}
    catch{return json(404,{error:'请重新启动手机试玩以生成二维码'})}
   }
   if(req.url!==prefix+'/')return json(404,{error:'地址无效'});
   const gz=/\bgzip\b/.test(req.headers['accept-encoding']||'');if(gz)res.setHeader('Content-Encoding','gzip');
   last=Date.now();return send(200,'text/html; charset=utf-8',page()[gz?'gz':'html'])
  }
  if(req.url!==prefix+'/api')return json(404,{error:'地址无效'});
  const origin=req.headers.origin;
  const trusted=!!origin&&allowed.has(origin);
  const same=origin==='http://'+req.headers.host||origin==='https://'+req.headers.host;
  if((origin&&!same&&!trusted)||(!trusted&&req.headers['sec-fetch-site']==='cross-site'))return json(403,{error:'来源未授权'});
  if(trusted){
   res.setHeader('Vary','Origin');
   res.setHeader('Access-Control-Allow-Origin',origin);
   if(req.method==='OPTIONS'&&req.headers['access-control-request-method']==='POST'){
    res.setHeader('Access-Control-Allow-Methods','POST');
    res.setHeader('Access-Control-Allow-Headers','Content-Type, Cache-Control, Pragma');
    res.setHeader('Access-Control-Max-Age','600');res.writeHead(204);return res.end()
   }
  }
  if(req.method!=='POST'||!/^application\/json\b/i.test(req.headers['content-type']||''))return json(403,{error:'请在游戏内操作'});
  let raw='',bad=false;req.setEncoding('utf8');
  req.on('data',chunk=>{if(!bad){raw+=chunk;if(raw.length>24576)bad=true}});
  req.on('end',()=>{
   if(bad)return json(413,{error:'请求过大'});
   let data;try{data=JSON.parse(raw)}catch{return json(400,{error:'数据格式有误'})}
   const address=req.socket.remoteAddress;
   if(data?.op==='create'||data?.op==='join'||data?.op==='match'){
    let item=limits.get(address);
    if(!item||Date.now()>=item.until){item={count:0,until:Date.now()+10000};limits.set(address,item)}
    if(++item.count>32)return json(429,{error:'操作过快，请稍后重试'})
   }
   try{const reply=app.dispatch(data,address);last=Date.now();json(200,reply)}
   catch(e){if(!e.public)console.error(e);json(e.public?400:500,{error:e.public?e.message:'服务器繁忙',code:e.public?e.code:'server'})}
  });
  req.on('error',()=>{})
 })
}
const port=Number(process.env.PORT||39931);
function listen(server,host){
 server.requestTimeout=12000;server.headersTimeout=12000;
 server.on('error',err=>{console.error('服务启动失败',err.message);process.exit(1)});
 return server.listen(port,host)
}
if(require.main===module){
 page();
 const bind=local?'127.0.0.1':process.env.HOST||'127.0.0.1';
 const lan=local&&process.env.SNOW_LAN,cap=process.env.SNOW_PATH;
 const primary=listen(endpoint('',!!lan,local?bind+':'+port:''),bind);
 primary.on('listening',()=>{
  const url='http://'+bind+':'+port+'/';console.log('白弧 · 竞速服务',url);
  if(local&&process.argv.includes('--open'))require('node:child_process').execFile('/usr/bin/open',[url]);
 });
 if(lan&&cap)listen(endpoint('/'+cap,false,lan+':'+port),lan);
 setInterval(()=>{app.clean();for(const [ip,v] of limits)if(Date.now()>v.until)limits.delete(ip);
  if(local&&Date.now()-last>7200000)process.exit(0)
 },250).unref()
}
module.exports={endpoint};
