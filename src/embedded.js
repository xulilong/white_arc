// The single-file game carries the same lossless motion pack as the HD upgrade.
function motionBytes(text){
 if(Uint8Array.fromBase64)return Uint8Array.fromBase64(text);
 const binary=atob(text),bytes=new Uint8Array(binary.length);
 for(let i=0;i<bytes.length;i++)bytes[i]=binary.charCodeAt(i);
 return bytes
}
async function embeddedRider(){
 const bytes=motionBytes('@@PACKED@@');
 if(typeof DecompressionStream==='function'&&typeof Blob.prototype.stream==='function'){
  try{
   const stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
   return readMotion(await new Response(stream).arrayBuffer())
  }catch{} // Some embedded browsers expose the API without gzip support.
 }
 return readMotion(ArcZip.gunzipSync(bytes).buffer)
}
admitted.then(embeddedRider).then(runWhiteArc).catch(e=>bootFailure(e.message||'雪场启动失败，请重试'));
