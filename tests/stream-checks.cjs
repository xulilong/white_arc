'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),zlib=require('node:zlib'),crypto=require('node:crypto');
const page=fs.readFileSync('docs/index.html','utf8');
assert(Buffer.byteLength(page)<100000);
// Splash, UI and tab icon share the same paths without waiting for an image request.
const badge=fs.readFileSync('assets/white-arc.svg','utf8').trim();
const turns=badge.match(/<svg[^>]*>([\s\S]+)<\/svg>/)[1].trim();
assert(page.match(/<h1 class="arcMark".*?<\/h1>/s)[0].includes(turns));
for(const anchor of ['class="menuBrand"','id="logo"','id="plazaSign"','class="finishEvent"']){
 assert(page.split(anchor+'>')[1]?.trimStart().startsWith(badge),anchor+' needs the shared mark')
}
const favicon=page.match(/<link rel="icon"[^>]*href="data:image\/svg\+xml,([^"]+)"/)[1];
assert(decodeURIComponent(favicon).includes(turns));
const manifest=JSON.parse(page.match(/const arcFiles=(.+);/)[1]);
function resource(url){
 const [path,hash]=url.split('?v=');
 const file=fs.readFileSync('docs/'+path);
 assert.equal(crypto.createHash('sha256').update(file).digest('hex').slice(0,14),hash);
 return file
}
// Area art is requested on demand. Eight independent downhill routes per panorama.
const engineCode=resource(manifest.engine).toString();
// A previously opened lobby must not fetch a possibly different generation
// of the trail when the player starts or resumes an adventure.
for(const factory of ['whiteArcEncounters','whiteArcWayside','whiteArcTrailArt']){
 assert(engineCode.includes('function '+factory+'('),factory+' must ship with the engine')
}
assert(!engineCode.includes('backcountry.js')&&!page.includes('backcountry.js'));
let textureBytes=0;
for(const name of ['sky','pine']){
 const url=engineCode.match(new RegExp('static/quick-'+name+'[.]webp[?]v=[a-f0-9]+'))[0];
 const image=resource(url);
 assert(image.equals(fs.readFileSync('assets/quick/'+name+'.webp')));
 assert(page.includes('rel="preload" as="image" href="'+url+'"'));
 textureBytes+=image.length
}
const tracks=JSON.parse(engineCode.match(/const musicTracks=(.*);/)[1]);
const standalone=fs.readFileSync('build/白弧-单文件.html','utf8');
// Clients unfurl links without running the game or accepting the entry ticket.
for(const html of [page,standalone,fs.readFileSync('build/白弧.html','utf8')]){
 const head=html.slice(0,html.indexOf('</head>'));
 const meta=Object.fromEntries([...head.matchAll(/<meta (?:name|property)="([^"]+)" content="([^"]*)"/g)].map(m=>[m[1],m[2]]));
 const title=head.match(/<title>([^<]+)<\/title>/)[1];
 assert.equal(title,'白弧 · WHITE ARC');
 assert.equal(meta['og:title'],title);assert.equal(meta['twitter:title'],title);
 for(const key of ['description','og:description','twitter:description'])assert.equal(meta[key],'快叫上你的滑雪搭子一起冒险吧！');
 assert.equal(meta['og:image'],meta['twitter:image']);
 assert.equal(meta['og:image'],new URL('static/carve.webp',meta['og:url']).href);
 assert(html.includes('<noscript><p>'+meta.description+'</p>'));
 assert(html.includes('<div data-nosnippet><section id="boot"'));
 assert(html.includes('健康游戏忠告')&&html.includes('抵制不良游戏，拒绝盗版游戏。'));
}
for(const name of ['summit','descent','valley','whistle','spindrift','rotor','bronze','howl','fracture','shutter','summitbell','blueice','pawsteps','rockfall']){
 const song=fs.readFileSync('assets/music/'+name+'.mp3');
 assert(resource(tracks[name]).equals(song));
 assert(!page.includes(tracks[name]),'soundtrack must not block first paint');
 assert(standalone.includes('data:audio/mpeg;base64,'+song.toString('base64')))
}
const roomCss=engineCode.match(/netSkin.href="([^"]+)"/)[1];
assert(resource(roomCss).includes('#panel.online'));
assert(!page.includes(roomCss)&&standalone.includes('.roomMaps'));
const storeCss=engineCode.match(/shopSkin.href="([^"]+)"/)[1];
assert(resource(storeCss).includes('#boutique{'));
assert(!page.includes(storeCss)&&standalone.includes('#boutique{'));
const plates=JSON.parse(engineCode.match(/const atlasPhotos=(.*);/)[1]);
assert.equal(plates.length,16);
assert.equal(new Set(plates.map((url,i)=>{
 assert(!page.includes(url),'area art should stay out of the startup page');
 const image=resource(url);
 assert(image.equals(fs.readFileSync('assets/atlas/peak-'+i+'.webp')));
 return crypto.createHash('sha256').update(image).digest('hex')
})).size,16);
const routes=vm.runInNewContext(engineCode.match(/const skiLines=(\[[\s\S]+?\]);/)[1]);
assert.equal(routes.length,16);
const pathSet=new Set();
for(const row of routes){
 const paths=row.split(' ');
 assert.equal(paths.length,8);
 for(const route of paths){
  assert(/^(?:\d{4}){3,}$/.test(route),route);
  let last=-1;
  for(const p of route.match(/\d{4}/g)){
   const y=Number(p.slice(2));
   assert(y>last,route+' must descend');
   last=y
  }
  pathSet.add(route)
 }
}
assert.equal(pathSet.size,128);
// The splash may render before the engine, on a phone with no cached images.
const art=page.match(/<div class="bootArt".*?<\/div>/s)[0];
for(const name of ['carve.webp','carve-tall.webp']){
 const url=art.match(new RegExp('static/'+name+'[?]v=[a-f0-9]+'))[0];
 assert(resource(url).equals(fs.readFileSync('assets/'+name)));
 assert(art.includes(fs.readFileSync('assets/quick/'+name).toString('base64')))
}
assert(art.includes('fetchpriority="low"'));
const reader=fs.readFileSync('src/unpack.js','utf8');
const compactReader=reader.replace(/^[ \t]*\/\/[^\n]*\n|^[ \t]+/gm,'');
assert(page.includes(compactReader)&&standalone.includes(reader));
const decode=vm.runInNewContext('('+compactReader+')');
function rawFile(file){
 const packed=resource(file.url);
 assert.equal(packed.length,file.size);
 const raw=file.gzip?zlib.gunzipSync(packed):packed;
 assert.equal(raw.length,file.raw);
 return raw
}
const asBuffer=raw=>raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.length);
const unpack=file=>{
 const data=asBuffer(rawFile(file));
 assert.throws(()=>decode(data.slice(0,-2)));
 return decode(data)
};
const hd=unpack(manifest.hd),quick=unpack(manifest.quick),legacy=unpack(manifest.legacy);
// Check the actual geometry, independent of the optional braids and clothing dyes.
function riderFit({rig,gear,shape}){
 const [n,indices,poses]=new Uint32Array(rig,0,3);
 const frame=new Int16Array(rig,12+2*indices+4*(9*n+n%2),3*n);
 const span=(region,axis,alternate)=>{
  let min=Infinity,max=-Infinity;
  for(let i=0;i<n;i++)if(gear[i]===region){
   const j=3*i+axis,p=frame[j]/14000+(alternate?shape[12*n+j]/900:0);
   min=Math.min(min,p);max=Math.max(max,p)
  }
  assert(max>min);
  return {max,width:max-min}
 };
 const male=span(4,1,false).max,female=span(4,1,true).max;
 assert(male>1.78&&female>1.7&&male-female>.06);
 assert(span(1,2,true).width<span(1,2,false).width*.91);
 assert(span(6,1,true).width>.45);
 for(let i=0;i<n;i++)if(gear[i]===3)for(let pose=0;pose<2*poses;pose++){
  const j=3*(n*pose+i);
  assert.equal(shape[j]|shape[j+1]|shape[j+2],0,'the board must remain fixed across body shapes')
 }
}
riderFit(quick);riderFit(hd);
const start=rawFile(manifest.lobby),tail=rawFile(manifest.moves);
assert.deepEqual(manifest.first,[4,5,10]);
assert(rawFile(manifest.plainLobby).equals(start));
assert(manifest.plainLobby.size<200000);
const preview=decode(asBuffer(start),manifest.first,true);
const combined=decode(asBuffer(Buffer.concat([start,tail])),manifest.first);
assert.throws(()=>decode(asBuffer(start),manifest.first));
assert.throws(()=>decode(asBuffer(start.subarray(0,-1)),manifest.first,true));
assert.throws(()=>decode(asBuffer(Buffer.concat([start,tail.subarray(0,-1)])),manifest.first));
for(const [part,name] of [['rig','rider'],['gear','gear'],['shape','shape']]){
 assert(Buffer.from(hd[part]).equals(fs.readFileSync('assets/'+name+'.bin')),name+' high detail asset must be lossless');
 assert(Buffer.from(quick[part]).equals(Buffer.from(legacy[part])));
 assert(Buffer.from(combined[part]).equals(Buffer.from(quick[part])),name+' must round-trip across the split')
}
const [count,index,poses]=new Uint32Array(quick.rig,0,3);
assert.equal(poses,18);assert.equal(quick.gear.length,count);assert.equal(quick.shape.length,poses*6*count);
assert(new Uint16Array(quick.rig,12,index).every(v=>v<count));
const original=fs.readFileSync('assets/quick/rider.bin');
for(let i=0;i<poses*2;i++){
 const off=12+index*2+i*(9*count+count%2);
 const points=new Int16Array(quick.rig,off,3*count);
 if(manifest.first.includes(i)){
  assert(Buffer.from(preview.rig,off,9*count).equals(Buffer.from(quick.rig,off,9*count)));
  assert(Buffer.from(preview.shape.buffer,i*3*count,3*count).equals(Buffer.from(quick.shape.buffer,i*3*count,3*count)))
 }
 assert(points.every((p,j)=>Math.abs(p-original.readInt16LE(off+2*j))<=8))
}
assert(resource(manifest.friends).includes('function makeDirectRooms('));
assert(!resource(manifest.engine).includes('function makeDirectRooms('));
const programs=[manifest.three,manifest.engine];
for(const file of programs)assert(page.includes('rel="preload" as="script" href="'+file+'"'));
assert(page.includes('care.enter(()=>startArc()'));
assert(!page.includes('whitearc-save-1:'),'game save should stay behind the ticket');
const startup=zlib.gzipSync(page).length+programs.reduce((sum,file)=>sum+zlib.gzipSync(resource(file)).length,0)+manifest.lobby.size;
assert(startup<540000);
// Count both optional image preloads as well. Previously the first descent
// needed the launch payload plus a separate ~76 kB gzip trail script.
assert(startup+textureBytes<610000);
assert(standalone.includes("motionBytes('"+resource(manifest.hd.url).toString('base64')+"')"));
assert(!standalone.includes('Array.from(atob('));
assert(standalone.indexOf('care.enter(')<standalone.indexOf('var THREE='));
assert(manifest.lobby.size+manifest.moves.size<manifest.quick.size*1.03,'no full rig duplication');
resource(manifest.sky);resource(manifest.pine);
console.log('Exact lobby poses, 36-pose continuation, compatibility and HD OK, startup gzip estimate:',startup);

// Check the exported buffers, not the pre-quantization rig. Gaze rotation
// requires one contiguous helmet-to-lens span and an independent jacket.
function checkRiderFit({rig,gear,shape}){
 const [n,indices,poses]=new Uint32Array(rig,0,3);
 const a=gear.indexOf(4),b=gear.lastIndexOf(8);
 assert(a>0&&a<gear.indexOf(7)&&gear.lastIndexOf(7)<b&&b<gear.indexOf(6));
 assert(!gear.subarray(a,b+1).some(r=>r===1||r===2||r===3||r===6));
 for(const lead of [0,poses])for(const profile of [0,1]){
  function each(f,visit){
   const frame=lead+f;
   const p=new Int16Array(rig,12+indices*2+frame*(9*n+n%2),3*n);
   const pos=j=>p[j]/14000+profile*shape[3*n*frame+j]/900;
   for(let j=0;j<n;j++)visit(gear[j],pos(3*j),pos(3*j+1),pos(3*j+2))
  }
  for(const f of [0,8]){
   let glove=Infinity,knee=Infinity;
   each(f,(zone,x,y)=>{
    if(!zone&&Math.abs(x)>.65)glove=Math.min(glove,y);
    if(zone===2)knee=Math.min(knee,y)
   });
   assert(Math.abs(glove)<.016&&knee>-.012,'carve must touch with glove, not sink a knee');
  }
  let gap=Infinity,rest=0,tuck=0;
  each(4,(zone,x,y)=>{if(zone===4)rest=Math.max(rest,y)});
  each(12,(zone,x,y,z)=>{
   if(zone===4)tuck=Math.max(tuck,y);
   // Toe edge between the bindings, on the trailing hand's side.
   const along=lead?-z:z;
   if(zone===0&&along>.03&&along<.15)gap=Math.min(gap,Math.hypot(x+.122,y-.02))
  });
  assert(gap<.015&&rest-tuck>.45,'Indy requires a real knee tuck and contact with the board');
 }
}

checkRiderFit(quick);checkRiderFit(hd);
console.log('Rider fit, both leads, toe-edge grab and snow contact OK');
const three=new Function(fs.readFileSync('vendor/three.arc.min.js','utf8')+'\nreturn THREE')();
for(const model of [quick,hd])require('./hood.cjs')(model,three);
