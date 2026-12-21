let projectSlope,updateEscape,renderWayside,paintVisitMenu,paintRoadSign,visitDetails,wayside,buildGuest,moveGuest,moveTrailGuest,alpineVista,moveVista,buildEpisode,moveEpisode,buildMeetings,moveMeeting,crossingArt,moveCrossing,splitSnow,divideMountain,passArt,ravine,expeditionArt,moveExpedition,railBridge,moveBridge,wildArt,wildBanks,moveWild,airDelivery;
function installTrailArt(factory){
 trailStories=whiteArcEncounters({snowHash,legStart,legSpan,stretch,routeAt,journeyStage,centerAt,halfAt,sightTasks,fieldTasks,markMoment,note,passageNames});
 installStops();
 ({projectSlope,updateEscape,renderWayside,paintVisitMenu,paintRoadSign,visitDetails,wayside,buildGuest,moveGuest,moveTrailGuest,alpineVista,moveVista,buildEpisode,moveEpisode,buildMeetings,moveMeeting,crossingArt,moveCrossing,splitSnow,divideMountain,passArt,ravine,expeditionArt,moveExpedition,railBridge,moveBridge,wildArt,wildBanks,moveWild,airDelivery}=factory({T,Batch,geoMat,sculptHead,oval,joint,profileMesh,contactPatch,animalRig,runningRig,
  col,dim,snowWhite,white,navy,steel,amber,PI,TWO,mix,smooth,sg,abs,clamp,wildlife,
  snowHash,centerAt,heightAt,halfAt,slopeAt,legAt,chalet,crossingDeck,guestCount,guestPose,attr,sightMarks,sightLane,vapourMat,snowMat,swellHeight,journeyStage,jetTime,episodePos,fractureRate,classCount,quietSlope,
  scene,shader,cam,dust,smallDevice,depthBase,pursuitStart,trailStories,mountainGroup,mountainX,meeting,lodgeSite,lodgeLane,lodgePorch,distanceText,missionRules,routeHint,hutMenu,replyAt,passTarget,passTide,forkFan,fanOf,forkChoice,forkSpan,forkRun,forestKit,trainShift,floeX,iceBeds,airKit,medLimit,aidCase,
  activePass,basinOpening,expedition,rand,rockFace,rollerX,scenerySeam,snowSpur,sunsetMetre,trailLand,trailSeam,treeLine,localFeatures:()=>features,
  appearance:{get portrait(){return portrait},get mint(){return mint},get lowQuality(){return lowQuality},get pxh(){return pxh}}}))
}
// A short visual coda only. The simulation, distance and replay stop on impact.
const lastHitSeconds=1.08;
function lastHitPose(s,elapsed){
 const phase=Math.min(elapsed,.52);
 // Keep the fallen mesh on the approach side of solid scenery. This is
 // visual recoil only. Both the result and the next push-off use the hit metre.
 const barrier=features.some(f=>abs(f.d-s.d)<.5&&(f.kind==='bend'||f.kind==='wall'||f.kind==='tree'));
 const d=barrier?s.d-1.65*smooth(0,.42,phase):s.d;
 return {...s,d,t:s.t+elapsed,fall:1.38-phase*.72,speed:s.speed*Math.exp(-6*phase),
  jolt:Math.max(0,1-5*phase),boostFX:0}
}
function animateEscape(s,ready){
 if(updateEscape)updateEscape(s,!ready&&matchType==='adventure'&&s.gap!=null&&mode!=='help'&&mode!=='finish')
}
// Terrain is continuous at sector boundaries. Only the exposed side drops
// away on the ridge. The lake and the forest use different shore profiles.
// Sign symbols stay visible from the last required bend. The cliff is only
// on the right-hand track, leaving a continuous snow shelf on the left.
// Shared by the helicopter and forest turnoff. The white cross stays
// readable through snow glare, and the handle distinguishes it from a gate.
function aidCase(gold=false){
 const b=new Batch(),red=col(gold?0xffbf21:0xff3848),bright=col(gold?0xffed81:0xff7681);
 b.box(0,-.62,0,1.65,1.26,.84,navy);
 b.box(0,-.56,0,1.53,1.14,.91,red);
 for(const k of [-1,1]){
  b.box(k*.63,-.56,.46,.10,1.14,.05,bright);
  b.box(k*.32,.61,0,.11,.19,.16,navy)
 }
 b.box(0,.78,0,.75,.11,.16,navy);
 if(gold){
  b.q([-.43,0,.49],[0,.43,.49],[.43,0,.49],[0,-.43,.49],navy);return b
 }
 b.box(0,-.135,.49,.90,.27,.04,white);
 b.box(0,-.45,.50,.27,.90,.04,white);
 return b
}
