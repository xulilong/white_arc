// One audio clock keeps the score, wind, board and short cues together on pause.
const musicTracks=@@TRACKS@@;
let audio=null,pageAway=false;
function audioPaused(){
 return !save.audio||pageAway||document.hidden||lost||mode==='pause'||(mode==='review'&&!rolling)
}
function initAudio(){
 if(audioPaused())return;
 const c=unlockArcSound();
 if(!c)return;
 if(!audio){
  const output=c.createGain();output.connect(c.destination);
  const noise=c.createBuffer(1,c.sampleRate*3,c.sampleRate),data=noise.getChannelData(0);
  for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
  const channel=(type,f,q)=>{
   const source=c.createBufferSource(),filter=c.createBiquadFilter(),gain=c.createGain();
   filter.type=type;filter.frequency.value=f;filter.Q.value=q;gain.gain.value=0;
   source.buffer=noise;source.loop=true;source.connect(filter);filter.connect(gain);
   const stereo=c.createStereoPanner?.();
   if(stereo){gain.connect(stereo);stereo.connect(output)}else gain.connect(output);
   source.start();
   return {f:filter.frequency,g:gain.gain,pan:stereo?.pan}
  };
  const music=c.createGain();
  music.gain.value=0;music.connect(output);
  audio={c,output,music,wind:channel('lowpass',430,.73),hiss:channel('bandpass',1900,.57),snow:channel('bandpass',650,1.32),
   buffers:new Map(),pending:new Set(),track:null,choice:'',sleeping:false};
 }
 syncAudio()
}
function pulse(f,d,v,end=f*1.5){
 if(!audio||audioPaused())return;
 const c=audio.c,o=c.createOscillator(),g=c.createGain(),t=c.currentTime;
 o.type='sine';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(end,t+d);g.gain.value=v;g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(audio.output);o.start();o.stop(t+d+.03)
}
// If the MP3 is late or unavailable, a short two-breath chime is built
// locally. Keep it off the startup path and reuse it on later passes.
function spareWhistle(a){
 if(a.railTone)return a.railTone;
 const rate=16000,b=a.c.createBuffer(1,rate*3.6,rate),samples=b.getChannelData(0);
 for(let i=0;i<samples.length;i++){
  const t=i/rate,p=2*Math.PI*t*(1.012-.005*t);
  const note=(Math.sin(294*p)+.85*Math.sin(371*p)+.69*Math.sin(441*p)+.48*Math.sin(586*p))*.13;
  const amp=clamp(t*12)*clamp((1.23-t)*5)+clamp((t-1.38)*14)*clamp((2.23-t)*4);
  samples[i]=note*amp+(i>=6240?.34*samples[i-6240]:0)
 }
 return a.railTone=b
}
// A separate gain stage fades the interlude over the ongoing descent. The
// transport stays in sync when the rider stops, pauses or seeks a replay.
function mountainMix(a,s,riding,board,focus){
 const wild=riding&&typeof matchType!=='undefined'&&matchType==='adventure';
 const c=a.c,t=c.currentTime;
 const hush=wild?eveningLight(s.d):0;
 if(wild&&s.d>=870&&!a.warmed){
  a.warmed=true;
  for(const name of ['spindrift','valley','whistle','blueice','pawsteps','rockfall'])loadTheme(name)
 }
 if(!riding)a.warmed=false;
 function layer(name,target){
  const buffer=a.buffers.get(name);
  let v=a[name];
  if(!v&&target>.001&&buffer){
   const src=c.createBufferSource(),g=c.createGain();g.gain.value=0;
   src.buffer=buffer;src.loop=true;src.connect(g);g.connect(audio.output);src.start();
   v=a[name]={src,g}
  }
  if(!v)return;
  if(target!==v.volume){v.g.gain.setTargetAtTime(target,t,.16);v.volume=target}
  if(!target){v.src.stop(t+.77);a[name]=null}
 }
 const rotor=wild&&board?rotorGain(s):0;
 if(rotor&&!a.rotorNear)loadTheme('rotor');
 a.rotorNear=!!rotor;
 layer('rotor',rotor*board*.35);
 const bell=wild&&board&&(stretch(journeyStage(s.d)).place===5||s.bellStage===journeyStage(s.d));
 if(bell&&!a.atBelfry)loadTheme('bronze');
 a.atBelfry=!!bell;
 if(!bell&&a.bronze){a.bronze.stop();a.bronze=null}
 // Terrain and approach cues follow the playhead, including during a replay.
 const onIce=riding&&s.ice&&board;
 if(onIce&&!a.onIce)loadTheme('blueice');
 a.onIce=!!onIce;
 const blades=onIce&&!s.air&&!s.fall?clamp(s.speed/14)*(.11+.25*abs(s.edge)+.12*abs(s.slip)):0;
 layer('blueice',board*blades);
 layer('pawsteps',wild&&s.hunt==='wolf'?board*(.13+.35*clamp(1-s.gap/34)):0);
 layer('rockfall',wild&&s.rockD&&s.wave>0?board*(.24+.25*clamp(1-(s.rockD-s.d)/52)):0);
 const pass=wild?s.trainPass:null;
 const bed=pass&&board ? .58+.42*clamp((s.t-pass.at-2.2)/1.2) : 1;
 const quiet=save.music&&a.buffers.has('valley')?hush:0;
 layer('valley',quiet*save.music/10*.62*(1-.46*focus)*bed);
 layer('spindrift',wild&&s.hunt==='slide'?.46*board*(.45+.55*clamp(1-s.gap/32)):0);
 // A late buffer or a seek into an already passing train must not
 // re-fire the horn. Rewinding across the approach re-arms it.
 if(!pass||!board||a.heardTrain&&a.heardTrain!==pass){
  if(a.horn){a.horn.stop();a.horn=null}
  a.heardTrain=board?null:pass
 }
 if(pass&&board&&a.heardTrain!==pass&&s.t-pass.at<.65){
  a.heardTrain=pass;
  const src=c.createBufferSource(),g=c.createGain();
  src.buffer=a.buffers.get('whistle')||spareWhistle(a);src.connect(g);g.connect(audio.output);
  g.gain.value=.76*board;src.start();a.horn=src
 }
 if(!wild){a.soundStamp=-1;a.signals=false}
 if(wild&&board&&!a.signals){
  a.signals=true;
  for(const name of ['howl','fracture','shutter','summitbell'])loadTheme(name)
 }
 if(wild&&s.soundKey&&s.soundAt!==a.soundStamp&&s.t-s.soundAt<.32&&a.buffers.has(s.soundKey)&&board){
  const src=c.createBufferSource(),g=c.createGain();
  a.soundStamp=s.soundAt;src.buffer=a.buffers.get(s.soundKey);
  src.connect(g);g.connect(a.output);g.gain.value=(s.soundKey==='shutter'?.22:.47)*board;src.start()
 }
 if(wild&&s.chime&&s.chime!==a.chime&&board&&s.soundAt!==s.t){
  if(bell&&a.buffers.has('bronze')){
   const src=c.createBufferSource(),g=c.createGain();
   src.buffer=a.buffers.get('bronze');src.connect(g);g.connect(audio.output);
   g.gain.value=.62*board;src.start();a.bronze=src
  }else pulse([587,740,880][(s.chime-1)%3],.36,.043*board,1046)
 }
 a.chime=s.chime;
 return (1-quiet)*bed
}
async function loadTheme(name){
 const a=audio;
 if(a.pending.has(name)||a.buffers.has(name))return;
 a.pending.add(name);
 try{
  const response=await fetch(musicTracks[name],{priority:'low'});
  if(!response.ok)return;
  const buffer=await a.c.decodeAudioData(await response.arrayBuffer());
  a.buffers.set(name,buffer);
  // A late download must never take over from the current scene.
  if(a.choice===name&&!audioPaused())startTheme()
 }catch{
  // Music is optional. Retry on the next visit, never in the frame loop.
 }finally{a.pending.delete(name)}
}
function startTheme(){
 const {c,music,choice,buffers}=audio,buffer=buffers.get(choice);
 if(!buffer||audio.track||audio.counting)return;
 const source=c.createBufferSource(),level=c.createGain();
 source.buffer=buffer;source.loop=true;
 level.gain.value=0;level.gain.setTargetAtTime(1,c.currentTime,choice==='descent'?.012:.03);
 source.connect(level);level.connect(music);source.start();
 audio.track={source,level}
}
function awaitingRescue(){
 return (mode==='lastHit'||mode==='finish')&&canRescue(state)
}
function syncAudio(){
 if(!audio)return;
 const a=audio,c=a.c,paused=audioPaused();
 if(paused!==a.sleeping){
  a.sleeping=paused;
  (paused?c.suspend():c.resume()).catch(()=>{})
 }
 if(paused)return;
 const choice=!save.music?'':mode==='run'||mode==='review'||awaitingRescue()?'descent':'summit';
 if(choice!==a.choice){
  if(a.track){
   a.track.level.gain.setTargetAtTime(0,c.currentTime,.065);
   a.track.source.stop(c.currentTime+.38);
   a.track=null
  }
  a.choice=choice;
  if(choice)loadTheme(choice)
 }
 updateAudio(mode==='review'?replayPose(cursor):state);
 startTheme()
}
function updateAudio(s){
 if(!audio||audio.sleeping)return;
 const a=audio,c=a.c,t=c.currentTime,riding=mode==='run'||mode==='review';
 const countdown=mode==='run'&&online()&&s.t===0;
 if(a.counting&&!countdown){a.counting=false;startTheme()}
 a.counting=countdown;
 const v=riding&&!countdown&&!s.drillHeld?s.speed/14:0;
 const board=save.snowVolume/8,grip=s.air?0:v*board;
 const edge=abs(s.edge),slip=abs(s.slip),fall=s.fall>0?1:0;
 // Air cuts the contact layers immediately. The deep part of the
 // landing dies away first, then the edge comes back under load.
 const load=edge*clamp(s.turnLoad||0),touch=fall?0:(s.landing||0)**4;
 const set=(param,value,rate=.065)=>param.setTargetAtTime(value,t,rate);
 const contactRate=s.air?.012:touch>.1?.017:.046;
 const airborne=!!s.air;
 if(riding&&a.wasAir&&!airborne&&touch&&board&&s.t>a.lastPose&&s.t-a.lastPose<.22){
  pulse(104,.18,board*(.074+.058*clamp(s.airtime||0)),43)
 }
 a.lastPose=s.t;a.wasAir=riding&&airborne;
 // Shift the snow subtly to the loaded side. Zero snow volume mutes
 // airflow as well, even during a jump when the board has left the ground.
 const pan=Math.tanh(s.edge*.92+s.slip*.53);
 if(a.hiss.pan){set(a.hiss.pan,pan*.39);set(a.snow.pan,pan*.24);set(a.wind.pan,-pan*.14)}
 const hush=riding&&typeof matchType!=='undefined'&&matchType==='adventure'?eveningLight(s.d):0;
 const flow=s.stop||fall?0:clamp((v*14-3)/20);
 const lift=airborne?clamp((s.loft||0)/4):0;
 const rush=flow*(.18+.161*flow+(airborne?.105+.071*lift:0))*(1-.85*hush)*(1-.24*edge);
 set(a.wind.g,rush*board);set(a.wind.f,230+390*flow+(airborne?115+167*lift:0));
 const softSnow=s.powder&&!s.ice;
 set(a.hiss.g,grip*(.023+.067*edge+.046*load+.11*slip)*(softSnow?.61:1),contactRate);
 set(a.hiss.f,(softSnow?645:s.ice?1440:900)+1180*edge+425*load);
 set(a.snow.g,grip*((softSnow?.091:s.ice?.028:.044)+slip*.15+.32*fall+.069*s.landing+.15*touch+.052*load),contactRate);
 set(a.snow.f,(softSnow?304:416)+69*Math.sin(s.d*2.5)-121*touch,contactRate);
 // Quick attack on edge changes and impacts, gentler recovery out of a turn.
 const focus=clamp(grip*Math.max(edge*.82+.17*load,slip*1.5,s.low,fall,s.landing*3));
 const scoreGain=mountainMix(a,s,riding,board,focus);
 const record=riding&&s.previousBest>s.d?clamp(1-(s.previousBest-s.d)/100):0;
 const level=scoreGain*(countdown?0:save.music/10*(riding?.5+.094*clamp((s.speed-8)/12)+.05*(s.boostFX||0)+.075*record:awaitingRescue()?.15:mode==='help'?.22:.42)*(1-.65*focus));
 if(a.level!==level){
  a.music.gain.setTargetAtTime(level,t,a.level===0?.019:level<a.level?.022:.16);
  a.level=level
 }
}
function showSound(){
 $('sound').classList.toggle('off',!save.audio);
 $('sound').setAttribute('aria-pressed',String(save.audio));
 for(const slider of document.querySelectorAll('[data-volume]')){
  const n=save[slider.dataset.volume];
  slider.value=n;slider.style.setProperty('--mix',n*10+'%');
  slider.nextElementSibling.textContent=save.audio?n:'静音';
  slider.setAttribute('aria-valuetext',save.audio?n+' / 10':'已静音')
 }
}
function toggleAudio(){
 save.audio=!save.audio;commit();showSound();
 if(save.audio)initAudio();else syncAudio()
}
function volumeControls(box){
 box.innerHTML=[['music','音乐'],['snowVolume','雪板声']].map(([key,title])=>
  '<label><b>'+title+'</b><input type="range" aria-label="'+title+'" data-volume="'+key+'" min="0" max="10" step="1"><span aria-hidden="true"></span></label>'
 ).join('');
 box.oninput=e=>{
  save[e.target.dataset.volume]=Number(e.target.value);
  if(+e.target.value)save.audio=true;
  showSound();
  if(!audio)initAudio();else syncAudio()
 };
 box.onchange=commit;
 showSound()
}
// Returning players may skip the ticket. Wait for their first real gesture.
function soundGesture(e){
 if(!launchDone||e.target.closest?.('#sound')||e.code==='KeyM')return;
 if(!audio||audio.c.state!=='running')initAudio()
}
for(const ev of ['pointerdown','pointerup','keydown','click'])window.addEventListener(ev,soundGesture,true);
document.addEventListener('visibilitychange',syncAudio);
window.addEventListener('pagehide',()=>{pageAway=true;syncAudio()});
window.addEventListener('pageshow',()=>{pageAway=false;syncAudio()});
