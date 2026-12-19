// Consent, offline queue and delivery are independent of the rider save.
// The IDs deduplicate installs and retries, never grant read access.
function makeStatsTransport({platform,url,read,write,post}){
 let profile=null,sequence=0,session='',started=0,timer=null,busy=false,retry=0;
 const now=()=>Math.floor(Date.now()/1000);
 const randomID=()=>{
  const bytes=new Uint8Array(12);
  try{globalThis.crypto.getRandomValues(bytes)}catch{for(let i=0;i<12;i++)bytes[i]=Math.random()*256}
  return Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('')
 };
 function persist(){try{write(profile?JSON.stringify(profile):'')}catch{}}
 function schedule(ms){
  if(!timer&&profile?.pending.length&&url)timer=setTimeout(()=>{timer=null;flush()},ms)
 }
 function enable(){
  if(profile)return;
  let saved;
  try{saved=JSON.parse(read())}catch{}
  session=url?randomID():'';sequence=0;
  if(saved&&saved.url===url&&(!url||/^[a-f0-9]{24}$/.test(saved.device))&&Array.isArray(saved.pending)&&Array.isArray(saved.seen)){
   profile=saved;profile.pending=profile.pending.filter(e=>e&&e.at>now()-86400).slice(-96)
  }else profile={device:url?randomID():'',url,seen:[],pending:[]};
  persist();schedule(900)
 }
 function disable(){
  clearTimeout(timer);timer=null;profile=null;busy=false;retry=started=0;persist()
 }
 function send(event,fields){
  if(!profile)return;
  const at=now();
  if(event==='wa_start'){
   started=at;
   if(!profile.seen.includes(fields.mode))profile.seen.push(fields.mode)
  }
  if(!url){if(event==='wa_start')persist();return}
  const q=profile.pending;
  if(q.length>=96)q.shift();
  q.push({session,n:++sequence,at,started:started||at,event,...fields});
  persist();schedule(1000)
 }
 function flush(){
  if(!url||!profile||busy||!profile.pending.length)return;
  const owner=profile;
  owner.pending=owner.pending.filter(e=>e.at>now()-86400);
  if(!owner.pending.length){persist();return}
  clearTimeout(timer);timer=null;busy=true;
  const events=owner.pending.slice(0,16);
  let finished=false;
  function done(status){
   if(finished||owner!==profile)return;
   finished=true;busy=false;
   const accepted=status===204;
   if(accepted||[400,413,415].includes(status)){
    owner.pending=owner.pending.filter(e=>!events.includes(e));
    persist();retry=0;schedule(200)
   }else schedule(Math.min(60000,2500*2**Math.min(5,retry++)))
  }
  try{post(url+'/api/collect',{v:1,platform,device:owner.device,events},done)}catch{done(0)}
 }
 return {enable,disable,flush,send,seen:mode=>!!profile?.seen.includes(mode),active:()=>!!profile}
}
