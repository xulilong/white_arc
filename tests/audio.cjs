'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
// Validate the actual assets too. The routing test below uses lightweight buffers.
const master=name=>fs.readFileSync('assets/music/'+name+'.mp3');
assert(!master('summit').equals(master('descent')), 'Lobby and ride must have separate scores');
const names=['summit','descent','valley','whistle','spindrift','rotor','bronze','howl','fracture','shutter','summitbell','blueice','pawsteps','rockfall'];
for(const name of names){
 assert(master(name).equals(fs.readFileSync('docs/static/'+name+'.mp3')), 'Published track is stale: '+name);
}
const events={},downloads=[],started=[],notes=[];
const listen=(type,handler)=>events[type]=handler;
const param=()=>({value:0,setValueAtTime(n){this.value=n},exponentialRampToValueAtTime(n){this.value=n},setTargetAtTime(n){assert(Number.isFinite(n));this.value=n}});
const context={
 sampleRate:100,currentTime:0,state:'running',
 createBuffer:(_,n)=>{const samples=new Float32Array(n);return {getChannelData:()=>samples}},
 createBufferSource:()=>({connect(){},start(){if(this.buffer.name)started.push(this)},stop(){this.stopped=true}}),
 createOscillator:()=>({frequency:param(),connect(){},start(){notes.push(this.frequency.value)},stop(){}}),
 createGain:()=>({gain:param(),connect(){}}),
 createStereoPanner:()=>({pan:param(),connect(){}}),
 createBiquadFilter:()=>({frequency:param(),Q:param(),connect(){}}),
 decodeAudioData:async name=>({name}),
 async suspend(){this.state='suspended'},async resume(){this.state='running'}
};
const state={t:0,speed:14,d:0,edge:0,slip:0,low:0,landing:0};
const env={
 window:{addEventListener:listen},document:{addEventListener:listen,hidden:false},
 save:{audio:true,music:4,snowVolume:8},mode:'ready',state,launchDone:true,lost:false,
 online:()=>env.net,unlockArcSound:()=>context,replayPose:()=>state,cursor:0,
 abs:Math.abs,clamp:v=>Math.max(0,Math.min(v,1)),
 fetch:name=>new Promise(resolve=>downloads.push({name,finish:(ok=true)=>resolve({ok,arrayBuffer:async()=>name})}))
};
const tracks=Object.fromEntries(names.map(k=>[k,k]));
const code=fs.readFileSync('src/audio.js','utf8').replace('@@TRACKS@@',JSON.stringify(tracks));
vm.runInNewContext(code+'\nthis.mix=()=>audio;',env);
const settle=()=>new Promise(resolve=>setImmediate(resolve));
(async()=>{
 env.syncAudio();assert.equal(downloads.length,0);
 events.pointerdown({target:{}});const mix=env.mix();
 assert.equal(downloads[0].name,'summit');
 env.mode='run';env.net=true;env.syncAudio();
 assert.equal(downloads[1].name,'descent');
 // Start a race before the lounge music has arrived.
 downloads[1].finish();downloads[0].finish();await settle();
 assert.equal(started.length,0);assert.equal(mix.level,0);
 state.t=.01;env.updateAudio(state);env.syncAudio();
 assert.equal(started.length,1);assert.equal(started[0].buffer.name,'descent');assert(started[0].loop);
 const full=mix.level,straight=mix.hiss.g.value;
 state.edge=.95;env.updateAudio(state);
 assert(mix.level<full);assert(mix.hiss.g.value>straight);
 assert(mix.hiss.pan.value>0&&mix.wind.pan.value<0);
 const carving=mix.hiss.g.value;
 state.turnLoad=1;env.updateAudio(state);assert(mix.hiss.g.value>carving);
 const surfaceWind=mix.wind.g.value;
 state.air=.4;env.updateAudio(state);
 assert(mix.wind.g.value>surfaceWind);
 env.save.snowVolume=0;env.updateAudio(state);assert.equal(mix.wind.g.value,0);
 env.save.snowVolume=8;
 assert.equal(mix.snow.g.value,0);assert.equal(mix.hiss.g.value,0);assert.equal(mix.level,full);
 state.t+=.034;state.air=0;state.edge=0;state.landing=.5;env.updateAudio(state);
 env.updateAudio(state);assert.deepEqual(notes,[43],'one impact per touchdown');
 state.air=.3;env.updateAudio(state);state.t+=2;state.air=0;env.updateAudio(state);
 assert.equal(notes.length,1,'a replay seek cannot trigger a landing');
 state.air=.2;env.updateAudio(state);env.save.snowVolume=0;state.t+=.04;state.air=0;env.updateAudio(state);
 assert.equal(notes.length,1,'muting the board also mutes its landing');
 env.save.snowVolume=8;env.updateAudio(state);
 assert(mix.level<full);assert(mix.snow.g.value>0);
 env.mode='pause';env.syncAudio();assert.equal(context.state,'suspended');
 env.mode='review';env.rolling=true;env.syncAudio();assert.equal(context.state,'running');
 assert.equal(started.length,1);
 env.rolling=false;env.syncAudio();assert.equal(context.state,'suspended');
 env.mode='ready';env.syncAudio();assert.equal(context.state,'running');
 assert(started[0].stopped);assert.equal(started[1].buffer.name,'summit');
 events.pagehide();assert.equal(context.state,'suspended');
 env.save.audio=false;events.pageshow();assert.equal(context.state,'suspended');
 env.save.audio=true;env.syncAudio();assert.equal(context.state,'running');
 assert.equal(downloads.length,2);assert.equal(started.length,2);
 env.save.music=0;env.syncAudio();assert(started[1].stopped);
 env.mode='run';env.syncAudio();assert(mix.hiss.g.value>0);assert.equal(mix.track,null);
 mix.buffers.clear();env.save.music=4;env.syncAudio();
 downloads[2].finish(false);await settle();
 for(let i=0;i<60;i++)env.updateAudio(state);
 assert.equal(downloads.length,3);assert(!mix.track);assert(mix.snow.g.value>0);
 // Enter and leave the snow cloud, valley and railway on the real mixer.
 Object.assign(env,{matchType:'adventure',sunsetMetre:d=>d,journeyStage:()=>0,rotorGain:()=>0,stretch:()=>({place:-1}),eveningLight:d=>d>=1430&&d<=1655?1:0});
 state.d=900;env.updateAudio(state);
 assert.deepEqual(downloads.slice(3).map(t=>t.name),['spindrift','valley','whistle','blueice','pawsteps','rockfall','howl','fracture','shutter','summitbell']);
 for(const t of downloads.slice(3))t.finish();
 await settle();
 Object.assign(state,{d:1200,hunt:'slide',gap:14,landing:0});
 env.updateAudio(state);assert(mix.spindrift.volume>0);
 const rush=mix.wind.g.value;
 Object.assign(state,{d:1499,hunt:'',edge:.63});env.updateAudio(state);
 assert(!mix.spindrift&&mix.valley.volume>0&&mix.level===0);
 assert(mix.wind.g.value<rush*.2&&mix.hiss.g.value>0);
 state.d=1645;env.updateAudio(state);
 assert.equal(started.filter(s=>s.buffer.name==='whistle').length,0);
 const trainPass={bridge:1717,at:state.t},beforeHorn=mix.valley.volume;
 state.trainPass=trainPass;env.updateAudio(state);env.updateAudio(state);
 assert(mix.valley.volume<beforeHorn*.65);
 assert.equal(started.filter(s=>s.buffer.name==='whistle').length,1);
 state.d=1855;state.trainPass=null;env.updateAudio(state);assert(!mix.valley&&!mix.horn&&mix.level>0);
 // Replaying across the marker rings once. Seeking into the middle stays quiet.
 state.d=1645;state.t=trainPass.at+2;state.trainPass=trainPass;env.updateAudio(state);
 assert.equal(started.filter(s=>s.buffer.name==='whistle').length,1);
 state.trainPass=null;env.updateAudio(state);
 state.t=trainPass.at;state.trainPass=trainPass;env.updateAudio(state);env.updateAudio(state);
 assert(mix.valley.volume<beforeHorn*.65);
 assert.equal(started.filter(s=>s.buffer.name==='whistle').length,2);
 state.d=1855;state.trainPass=null;env.updateAudio(state);
 // A slow/failed fetch must not drop the cue. A late decode must not double it.
 const recorded=mix.buffers.get('whistle');mix.buffers.delete('whistle');
 Object.assign(state,{d:1644.1,trainPass:{bridge:1717,at:state.t}});
 env.updateAudio(state);const fallback=mix.horn;assert.ok(fallback&&fallback.buffer===mix.railTone);
 assert.ok(fallback.buffer.getChannelData(0).some(x=>Math.abs(x)>.1));
 mix.buffers.set('whistle',recorded);env.updateAudio(state);
 assert.equal(mix.horn,fallback);assert.equal(started.filter(s=>s.buffer.name==='whistle').length,2);
 state.d=1855;state.trainPass=null;env.updateAudio(state);assert(fallback.stopped);
 env.save.snowVolume=0;state.trainPass={bridge:1717,at:state.t};env.updateAudio(state);assert(!mix.horn);
 env.save.snowVolume=8;env.updateAudio(state);assert(!mix.horn);state.trainPass=null;
 Object.assign(state,{hunt:'wolf',gap:29,ice:true,edge:.3});env.updateAudio(state);
 const distant=mix.pawsteps.volume;
 assert(mix.blueice.volume>0&&distant>0);
 state.gap=3;env.updateAudio(state);assert(mix.pawsteps.volume>distant*2);
 Object.assign(state,{air:.25,hunt:''});env.updateAudio(state);
 assert(!mix.blueice&&!mix.pawsteps);
 Object.assign(state,{air:0,ice:false,rockD:1900,wave:3});env.updateAudio(state);
 const groomed=mix.snow.g.value;assert(mix.rockfall.volume>0);
 Object.assign(state,{wave:0,powder:true});env.updateAudio(state);
 assert(!mix.rockfall&&mix.snow.g.value>groomed);
 env.rotorGain=()=>1;
 env.updateAudio(state);downloads.at(-1).finish();await settle();env.updateAudio(state);
 assert(mix.rotor.volume>0);
 env.rotorGain=()=>0;env.stretch=()=>({place:5});
 env.updateAudio(state);assert(!mix.rotor);
 downloads.at(-1).finish();await settle();state.chime=1;env.updateAudio(state);env.updateAudio(state);
 assert.equal(started.filter(s=>s.buffer.name==='bronze').length,1);
 env.mode='ready';env.updateAudio(state);assert(!mix.bronze);
 console.log('Music transitions, countdown, snow mix, replay, mute and download failure OK')
})().catch(e=>{console.error(e);process.exitCode=1});
