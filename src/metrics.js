// Observe real runs only. Never send a save, the input stream, or display/user text.
const rideCauses=new Set(('撞到松树 滑出车顶 踩空车厢 落入冰河 冰河断裂 蹭到充气恐龙 撞上双板队伍 雪桥断裂 裂纹追上了你 冰柱坠落 碰到低枝 擦到矿车 擦到洞壁 擦到林口 被狼群追上 被雪崩卷入 闯入落石区 擦到金门 冰面塌陷 冲出弯门 换刃未完成 被巨雪球撞倒 撞上冰棱 没越过断崖 跳跃过低 压转失衡 横板落地 落地没站稳 撞上护栏 冲出雪道 压板过头 换刃卡雪 高速失抓 冰面失抓 被倒木绊倒 碰到压雪铲 避让鹿群不及 撞上滑动的雪橇 直板失稳 碰撞失衡 撞上缓冲垫 被滑落的雪板绊倒 撞上自拍滑手 撞上摔倒的滑手 与单板滑手相撞 与双板滑手相撞 撞上鸭鸭雪圈').split(' '));
const rideModes=['adventure','weekly','race','career','free','school'];
function makeRideMetrics(sink){
 let run=null,opened=false;
 function report(name,detail=''){
  const s=run?.state;
  const data={
   mode:run?.mode||'entry',track:run?.track??-1,first:run?.first||0,detail,
   meters:Math.floor(s?.d||0),seconds:Math.floor(s?.t||0),
   hearts:s?.hearts??-1,rescued:Number(!!s?.rescueLedger)
  };
  try{sink.send(name,data)}catch{} // Analytics must never interrupt the game.
 }
 function open(){
  if(!opened&&sink.enabled()){opened=true;report('wa_open')}
 }
 function leave(){
  if(run&&!run.result)report('wa_exit','menu');
  run=null
 }
 function start(s,type,id){
  const mode=type==='adventure'&&s.week!=null?'weekly':type;
  if(!sink.enabled()||!rideModes.includes(mode)||s.practiceIndex!=null){run=null;return}
  if(run?.state===s)return;
  const wild=type==='adventure',track=wild?-1:id;
  const again=run&&run.result&&run.mode===mode&&run.track===track;
  if(again)report('wa_again');
  else if(run&&!run.result)report('wa_exit','restart');
  run={state:s,mode,track,wild,first:Number(!sink.seen(mode)),marks:new Set(),hearts:s.hearts,result:false,offered:false};
  report('wa_start',again?'again':s.week!=null?'weekly':wild&&!s.fromSolo?'home':'menu')
 }
 function mark(key){
  if(run.marks.has(key))return;
  run.marks.add(key);report('wa_mark',key)
 }
 function sample(s){
  if(!run||!run.wild||run.state!==s||run.result)return;
  if(s.hearts<run.hearts)report('wa_loss',rideCauses.has(s.why)?s.why:'其他');
  run.hearts=s.hearts;
  if(s.sparks)mark('star');
  if(s.turns)mark('edge');
  if(s.manualBends)mark('gate');
  if(s.jumps)mark('ramp');
  if(s.boosts)mark('boost');
  if(s.d>=300)mark('300m');
  if(s.d>=1000)mark('1000m');
  if(s.hunt==='wolf')mark('wolf');
  if(s.hunt==='slide')mark('avalanche');
  if(s.sunsets)mark('sunset');
  if(s.trainPass)mark('train')
 }
 function finish(s){
  if(!run||run.state!==s||run.result)return;
  sample(s);run.result=true;
  report('wa_result',run.wild&&!s.retired?(rideCauses.has(s.why)?s.why:'其他'):'finish')
 }
 function offer(s){
  if(!run||run.state!==s||!run.result||run.offered||run.mode!=='adventure'||s.rescueLedger)return;
  run.offered=true;report('wa_offer')
 }
 function rescue(s){
  if(!run||run.state!==s||!run.result||!run.offered||!s.rescueLedger)return;
  run.result=false;run.hearts=s.hearts;report('wa_rescue')
 }
 return {open,start,sample,finish,offer,rescue,leave,reset(){run=null;opened=false}}
}
