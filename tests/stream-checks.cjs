'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),zlib=require('node:zlib'),crypto=require('node:crypto');
const page=fs.readFileSync('docs/index.html','utf8');
assert(page.length<150000);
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
// The splash may render before the engine, on a phone with no cached images.
const art=page.match(/<div class="bootArt".*?<\/div>/s)[0];
for(const name of ['carve.webp','carve-tall.webp']){
 const url=art.match(new RegExp('static/'+name+'[?]v=[a-f0-9]+'))[0];
 assert(resource(url).equals(fs.readFileSync('assets/'+name)));
 assert(art.includes(fs.readFileSync('assets/quick/'+name).toString('base64')))
}
assert(art.includes('fetchpriority="low"'));
const decode=vm.runInNewContext('('+page.slice(page.indexOf('function readMotion('),page.indexOf('async function startArc('))+')');
const unpack=file=>{
 const packed=resource(file.url);
 assert.equal(packed.length,file.size);
 const raw=file.gzip?zlib.gunzipSync(packed):packed;
 assert.equal(raw.length,file.raw);
 const data=raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.length);
 assert.throws(()=>decode(data.slice(0,-2)));
 return decode(data)
};
const hd=unpack(manifest.hd),quick=unpack(manifest.quick),legacy=unpack(manifest.legacy);
for(const [part,name] of [['rig','rider'],['gear','gear'],['shape','shape']]){
 assert(Buffer.from(hd[part]).equals(fs.readFileSync('assets/'+name+'.bin')),name+' high detail asset must be lossless');
 assert(Buffer.from(quick[part]).equals(Buffer.from(legacy[part])))
}
const [count,index,poses]=new Uint32Array(quick.rig,0,3);
assert.equal(poses,18);assert.equal(quick.gear.length,count);assert.equal(quick.shape.length,poses*6*count);
assert(new Uint16Array(quick.rig,12,index).every(v=>v<count));
const original=fs.readFileSync('assets/quick/rider.bin');
for(let i=0;i<poses*2;i++){
 const off=12+index*2+i*(9*count+count%2);
 const points=new Int16Array(quick.rig,off,3*count);
 assert(points.every((p,j)=>Math.abs(p-original.readInt16LE(off+2*j))<=8))
}
assert(resource(manifest.friends).includes('function makeDirectRooms('));
assert(!resource(manifest.engine).includes('function makeDirectRooms('));
const startup=zlib.gzipSync(page).length+zlib.gzipSync(resource(manifest.engine)).length+manifest.quick.size;
assert(startup<1100000);resource(manifest.sky);resource(manifest.pine);
console.log('Streaming model, legacy fallback, version hashes and HD round-trip OK, startup gzip estimate:',startup);
