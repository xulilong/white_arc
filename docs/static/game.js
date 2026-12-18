
function runWhiteArc(initialRig){
'use strict';
document.head.appendChild(document.createElement('style')).textContent="\nheader{position:absolute;inset:max(23px,env(safe-area-inset-top)) var(--m) auto;display:flex;justify-content:space-between;align-items:center}#logo{display:flex;align-items:center;gap:10px;font:italic 950 19px/1 Arial,sans-serif;letter-spacing:.5px}#logo svg{width:40px;height:30px}#logo em{font:700 17px/1 'PingFang SC',sans-serif;letter-spacing:2px;padding-left:14px;margin-left:4px;border-left:1px solid #faffff5c}nav{display:flex;gap:8px;pointer-events:auto}nav button,.close{background:#071b329e;border:1px solid #ddf8ff40;width:42px;height:42px;border-radius:50%;display:grid;place-items:center;backdrop-filter:blur(10px);padding:0}nav button:hover,.close:hover{background:#153f5c}nav button svg,.close svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round}#mute{display:none}#sound.off #mute{display:block}#sound.off #waves{display:none}#sound.off{color:#cce1ec}.kicker{color:var(--sea);font:bold 13px/1.3 Arial,sans-serif;letter-spacing:3.3px;display:flex;align-items:center;gap:11px}.kicker:before{content:'';display:inline-block;width:25px;height:2px;background:currentColor}h1{font-family:'PingFang SC','Microsoft YaHei',sans-serif;font-size:clamp(58px,6.45vw,108px);line-height:1.3;font-weight:900;margin:14px 0 12px;letter-spacing:.04em;font-style:italic}.go{background:var(--sea);border:1px solid #c7fff5;color:#062138;border-radius:6px;min-width:206px;font-size:18px;display:flex;gap:32px;justify-content:space-between;align-items:center;padding:16px 23px;box-shadow:0 7px 24px #00263225;font-weight:800}.go:hover{background:#bcfff4}.go svg{width:30px;height:20px;fill:none;stroke:currentColor;stroke-width:2.4}kbd{font:700 12px/1.2 Arial,sans-serif;background:#0c294581;border:1px solid #daebfb7a;border-bottom-width:2px;display:inline-flex;justify-content:center;align-items:center;min-width:25px;height:24px;padding:1px 6px;border-radius:5px;color:white;text-shadow:none}.link{display:flex;align-items:center;gap:10px;color:#fff;border-bottom:1px solid #c7ffeea6;padding:0 0 5px;font-size:14px}.link:hover{color:var(--sea)}#race{position:absolute;left:50%;top:max(24px,env(safe-area-inset-top));transform:translateX(-50%);width:min(35%,475px);text-shadow:0 2px 8px #071a2cbd}.timebar{display:flex;justify-content:space-between;align-items:baseline;white-space:nowrap;font-size:14px;gap:9px;color:#cedfeb}.timebar b{font-size:16px;color:#fff}.timebar span{font:italic 700 23px Arial,sans-serif;color:#fff;font-variant-numeric:tabular-nums}.meter{height:4px;position:relative;border-radius:4px;background:#c6e7ff4a;margin:12px 0}.meter em{width:0;position:absolute;left:0;top:0;height:100%;background:var(--sea);border-radius:3px;box-shadow:0 0 8px #5affe289}.meter i{background:#edfaff;position:absolute;top:-1.5px;width:7px;height:7px;border-radius:1.5px;transform:rotate(45deg)}#status{position:absolute;left:var(--m);bottom:5.8%;text-shadow:0 3px 18px #0a163e67}#velocity{font:italic 900 clamp(46px,5.1vw,89px)/.95 Arial;letter-spacing:-4px}#status small{font:bold italic 14px Arial;margin-left:10px}#tech{display:flex;align-items:center;gap:11px;font-size:15px;font-weight:650;margin-top:13px}#tech b{color:#06203a;background:var(--sea);font-size:13px;padding:4px 11px;min-width:50px;border-radius:4px;text-shadow:none;text-align:center}#tech span{padding:4px 10px;background:#0a243fbf;border-radius:4px}#scorebox{position:absolute;right:var(--m);bottom:5.8%;text-align:right;text-shadow:0 3px 18px #0718328a}#scorebox .pts{font:italic 900 36px/1 Arial}#scorebox .stat{font-weight:650;font-size:14px;margin-top:13px;border-radius:4px;background:#0a243fbf;display:flex;gap:18px;padding:6px 12px}#scorebox .stat b{color:var(--sea)}#call{position:absolute;top:17%;left:50%;transform:translateX(-50%);text-align:center;text-shadow:0 2px 8px #07254bbf;white-space:nowrap;max-width:100%}#call b{display:block;font-size:clamp(23px,2.15vw,34px);font-weight:800;font-style:italic;letter-spacing:1px}#call span{font-size:15px;color:#dafdfb;font-weight:600}#panic{position:absolute;left:50%;transform:translateX(-50%);top:18%;padding:10px 21px 9px;background:#361a13e8;border-radius:9px;min-width:229px;text-align:center;font-weight:720;letter-spacing:.6px;color:#ffd5a2;font-size:17px}#panic small{display:block;font-weight:500;font-size:14px;color:white}#panic .meter{margin:7px 0 2px;height:3px}#panic .meter em{background:#ff935c;box-shadow:none}#hint{position:absolute;left:50%;transform:translateX(-50%);bottom:5.8%;white-space:nowrap;display:flex;gap:7px;align-items:center;padding:9px 16px;background:#071d35c4;border-radius:8px;color:white;font-size:14px;font-weight:560}#guideMeter{width:min(290px,32%);position:absolute;bottom:13%;left:50%;transform:translateX(-50%);font-weight:700;text-align:center;text-shadow:1px 1px 5px #0c2945;background:#091d34ad;border-radius:8px;padding:7px 13px 1px}#guideMeter .meter{margin-top:7px}#touch{position:absolute;inset:0;pointer-events:none}#pad,.action{border-radius:50%;border:1.5px solid #f9ffffbf;background:#0c223b6b;pointer-events:auto;position:absolute;touch-action:none;backdrop-filter:blur(4px)}#pad{width:var(--d);height:var(--d);bottom:6.3%;left:5%;display:flex;justify-content:space-between;align-items:center;flex-direction:column;padding:8px 0;font-size:12px;font-weight:600}#knob{position:absolute;top:50%;left:50%;width:42%;height:42%;transform:translate(-50%,-50%);background:#d7fffdc9;border-radius:50%;box-shadow:0 4px 9px #14355644;border:1px solid white}.action{width:var(--b);height:var(--b);font-size:23px;font-weight:800;bottom:7%;right:5.4%;display:grid;align-content:center;padding:0;line-height:1.25}.action small{font-size:10px;font-weight:500;letter-spacing:.5px}.action.on{background:#9afbeb;color:#042039}#edge{right:calc(5.4% + var(--b)*1.31);bottom:10%;width:calc(1.12*var(--b));height:calc(1.12*var(--b))}#load{bottom:calc(9% + 1.18*var(--b));right:calc(5.4% + var(--b)*.33)}#veil{z-index:8;display:grid;place-items:center;background:#021020a6;backdrop-filter:blur(13px);padding:15px;pointer-events:auto}.sheet{background:linear-gradient(133deg,#112e47f9,#071b30fd);padding:27px 31px;border-radius:19px;width:min(680px,94vw);border:1px solid #6f9abb70;max-height:92dvh;overflow:auto;touch-action:pan-y;box-shadow:0 20px 90px #00122566}.sheet .head,.tail{display:flex;align-items:center;justify-content:space-between;gap:13px}.sheet h2{margin:0;font-size:26px}.sheet small{letter-spacing:1px;color:var(--sea)}.sheet p{line-height:1.7;color:#c9deee;margin:10px 0 12px}#hotkeys{display:flex;flex-direction:column;margin:15px 0 18px}.line{padding:12px 0;border-bottom:1px solid #bfe2f523;display:grid;grid-template-columns:112px 165px auto;gap:10px;align-items:center;font-size:14px}.line b{color:var(--sea)}.line div{color:#cde0ef}.line kbd{margin-right:3px}.tail .go{padding:12px 22px;font-size:16px;min-width:143px}.other{color:#c4d6ec;padding:10px 0}#stats{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin:28px 0}#stats div{border-top:1px solid #7298b7;padding:10px 0;font-size:14px;color:#bbcada}#stats b{display:block;font:bold italic 30px/1.6 Arial;color:white}body.touch #status,body.touch #scorebox{bottom:auto;top:17%}body.touch #velocity{font-size:36px;letter-spacing:-1px}body.touch #scorebox .pts{font-size:22px}body.touch #tech,body.touch #scorebox .stat{font-size:11px;margin-top:6px;gap:5px}body.touch #tech b,body.touch #tech span{font-size:11px;padding:3px 7px}body.touch #scorebox .stat{padding:5px}@media(max-width:950px){#logo em{display:none}#logo{font-size:15px;gap:5px}#logo svg{width:31px}nav{gap:5px}nav button{width:34px;height:34px}nav button svg{width:17px;height:17px}.timebar{font-size:12px}.timebar b{font-size:14px}.timebar span{font-size:18px}#hint{font-size:12px;gap:4px;padding:7px 9px}#scorebox .pts{font-size:25px}#scorebox .stat{gap:9px}#race{width:32%}.go{padding:12px 18px;min-width:162px}.sheet{padding:18px 23px}}@media(max-height:560px) and (orientation:landscape){header,#race{top:max(10px,env(safe-area-inset-top))}#logo{font-size:14px}h1{font-size:48px;margin:5px 0}.kicker{font-size:10px}.go{font-size:16px;padding:11px 16px}body{--b:clamp(48px,15.9vh,79px);--d:clamp(100px,31vh,145px)}.action{font-size:19px}#pad{font-size:11px;padding:5px 0}.timebar{font-size:11px}#race{width:31%}#hint{bottom:4.7%;max-width:44%;white-space:normal;text-align:center}#call b{font-size:19px}#call span{font-size:12px}#panic{font-size:14px;padding:5px 9px;min-width:180px}#panic small{font-size:12px}#guideMeter{font-size:12px;bottom:15%;padding:4px 9px 1px}.sheet{font-size:14px}.line{padding:8px 0}#stats{margin:10px 0}#stats b{font-size:23px}}@media(max-width:640px) and (orientation:portrait){h1{font-size:55px;margin:4px 0 8px}#logo em{display:none}.kicker{font-size:11px}.go{min-width:150px;padding:13px 19px;font-size:16px}#race{top:82px;width:86%}body.touch #status,body.touch #scorebox{top:20%}#call,#panic{top:29%}#guideMeter,#hint{bottom:30%;width:78%;font-size:12px;text-align:center;justify-content:center;white-space:normal}.sheet{padding:17px}.sheet h2{font-size:22px}.line{grid-template-columns:91px auto;gap:5px}.line div{grid-column:1/3}.tail .go{min-width:112px}#stats{gap:10px}#stats b{font-size:20px}body{--d:124px;--b:57px}#film{background:linear-gradient(#06182766,transparent 43%,#02172d55)}}#feelbar{display:flex;align-items:center;gap:8px;margin:0 0 20px;padding-top:12px;border-top:1px solid #7298b74d}#feelbar strong{margin-right:auto}#feelbar button{border-radius:6px;padding:7px 14px;border:1px solid #7197b0;background:#0b2138}#feelbar .sel{color:#071c30;background:var(--sea);border-color:var(--sea)}@media(max-height:560px) and (orientation:landscape){#feelbar{padding-top:6px;margin-bottom:9px}#stats{margin:7px 0;gap:5px 12px}#stats div{padding:2px 0}}@media(max-width:640px) and (orientation:portrait){#feelbar{gap:5px}#feelbar button{padding:5px 10px}}#review{position:fixed;inset:0;z-index:6;pointer-events:none}.replaytop,.revrow{position:absolute;display:flex;align-items:center;gap:18px;padding:12px 18px;border-radius:8px;background:#06162cce;left:50%;transform:translateX(-50%);white-space:nowrap}.replaytop{top:6%}.replaytop b{color:var(--sea)}.revrow{bottom:5%;pointer-events:auto;width:min(740px,94vw)}#scrub{flex:1;min-width:34px;accent-color:var(--sea)}#live,#reviewBtn{color:var(--sea)}#reviewBtn{padding:11px 13px;border:1px solid #8effef75;border-radius:7px}#reviewBtn:hover{background:#4c8baa42}.revrow button{padding:7px 2px}#revTime{min-width:54px;text-align:center;font-variant-numeric:tabular-nums}@media(max-width:650px){.revrow{font-size:12px;gap:7px;padding:10px}.tail{gap:6px}.tail button,.tail .go{font-size:13px;padding:9px 7px}.tail .go{min-width:0}.replaytop{font-size:13px}#reviewBtn{padding:9px 5px}}body{--m:max(clamp(19px,3.3vw,62px),env(safe-area-inset-left),env(safe-area-inset-right));--floor:max(5.5%,env(safe-area-inset-bottom));--col:#102c45ab}.actions svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-linejoin:round;stroke-linecap:round;stroke-width:1.75}.actions button:hover{background:#35688091;color:var(--sea)}#panel{position:fixed;z-index:9;inset:0;display:grid;place-items:center;background:#03152a8c;backdrop-filter:blur(9px)}#panel .sheet{width:min(520px,93vw)}.sheet{max-height:min(92dvh,calc(100% - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 14px));overscroll-behavior:contain}.sheet button{touch-action:pan-y}#panel.gear{justify-items:end;background:linear-gradient(90deg,transparent 42%,#0211216a);backdrop-filter:none;padding:0 var(--m)}#panel.gear .sheet{width:min(418px,42vw);padding:23px}#details .go{margin-top:15px;font-size:15px;padding:11px 17px;min-width:150px}.garments,.boardlist,.resultline,.options{display:flex;gap:7px}.garments button,.boardlist button,.options button{background:#162f47;border-radius:9px;padding:8px 4px;border:1px solid #698eac52;font-size:14px;flex:1}.garments button i{display:block;width:34px;height:34px;border-radius:50%;margin:0 auto 6px;border:1px solid #e5edfa7a}.garments small{display:block;min-height:16px;font-size:10px;letter-spacing:0}.garments button:disabled{cursor:default;opacity:.7}.garments button:disabled small{color:#fed293}.boardlist{flex-direction:column}.boardlist button{display:flex;align-items:center;gap:12px;text-align:left;padding:12px 10px}.boardlist b{white-space:nowrap}.boardlist span{font-size:12px;color:#c9deee}#panel .chosen{border-color:var(--sea);background:#104255;color:var(--sea)}.options{align-items:center;margin-top:14px}.options b{flex-basis:96px}.mission p{border-bottom:1px solid #6389a24a;padding:6px 0;margin:6px 0}.reward,.won,.mission b,#details .won,#details .reward{color:var(--sea)}.resultline{flex-wrap:wrap;margin:10px 0 16px}.resultline span{background:#ffffff0d;border:1px solid #ffffff1a;border-radius:6px;font-size:13px;padding:6px 9px}.qrcode{display:block;width:min(252px,57vw,52vh);margin:12px auto;border-radius:9px}#objective{position:absolute;top:max(81px,calc(env(safe-area-inset-top) + 58px));left:50%;transform:translateX(-50%);border-radius:6px;background:#05203cbc;padding:6px 14px;font-size:14px;color:#b1fff4;font-weight:650;white-space:nowrap}#pad{left:max(5%,env(safe-area-inset-left));bottom:max(6.3%,env(safe-area-inset-bottom))}body.flip #touch,body.flip #pad,body.flip .action{transform:scaleX(-1)}body.large{--b:clamp(63px,min(9vw,18vh),104px);--d:clamp(125px,min(20vw,36vh),190px)}body.touch .line{grid-template-columns:110px 1fr}body.touch .line>span{display:none}body.touch .line>div{grid-column:auto}@media(max-width:1000px){#logo em{display:block;font-size:15px;padding-left:9px}}@media(max-width:850px){#logo{font-size:0;gap:0}#logo em{border:0;padding-left:2px}#panel.gear .sheet{padding:16px;width:min(355px,52vw)}}@media(max-height:560px) and (orientation:landscape){nav button{height:36px;width:36px}#race{width:33%}#race .meter{margin:6px 0}#objective{top:calc(max(10px,env(safe-area-inset-top)) + 35px);font-size:11px;padding:4px 9px}#call,#panic{top:21%}#status small{font-size:11px}.sheet{padding:14px 19px}.sheet h2{font-size:20px}.sheet p{margin:6px 0;font-size:13px}.sheet .close{width:33px;height:33px}.options{margin-top:9px}.boardlist button{padding:7px}.garments button{padding:4px 2px;font-size:12px}.garments button i{width:23px;height:23px}.resultline{margin:6px 0}.tail button{font-size:13px}.garments{gap:4px}#scorebox .stat{flex-wrap:wrap;max-width:145px}}@media(max-width:660px) and (orientation:landscape){nav{gap:3px}#logo em{display:none}#panel.gear .sheet{width:56vw}#race{left:43%;width:35%}.timebar b{font-size:12px}.timebar span{font-size:16px}.timebar{gap:3px}#call span{font-size:11px}}@media(orientation:portrait) and (max-width:730px){#logo em{display:block}header{top:max(14px,env(safe-area-inset-top))}nav button{width:36px;height:36px}.kicker{font-size:10px}#race{top:calc(max(14px,env(safe-area-inset-top)) + 48px);width:86%}#race .meter{margin:8px 0}#objective{top:calc(max(14px,env(safe-area-inset-top)) + 85px);font-size:12px;padding:4px 8px}body.touch #status,body.touch #scorebox{top:calc(max(14px,env(safe-area-inset-top)) + 115px)}#call,#panic{top:calc(max(14px,env(safe-area-inset-top)) + 185px)}#call b{font-size:19px}#call span{font-size:13px}#panel.gear{align-items:end;justify-items:center;padding:0 0 max(9px,env(safe-area-inset-bottom))}#panel.gear .sheet{width:96vw;max-height:48dvh}body.large{--b:min(17vw,69px);--d:min(36vw,155px)}#pad{bottom:var(--floor)}.action{bottom:var(--floor)}#hint,#guideMeter{width:86%;bottom:calc(var(--floor) + 2.5 * var(--b) + 12px);text-align:center;white-space:normal;justify-content:center}.sheet .line{font-size:13px}.options b{flex-basis:78px}.options button{font-size:13px}.sheet p{font-size:14px}}@media(orientation:portrait) and (max-height:710px){#call,#panic{top:calc(max(14px,env(safe-area-inset-top)) + 170px)}#call span{font-size:11px}#call b{font-size:16px}#panic{font-size:13px;padding:4px 10px}#panic small{font-size:12px}body{--b:51px;--d:106px}#tech span{max-width:88px}}#charge{position:absolute;bottom:5.7%;left:calc(50% + min(22vw,275px));pointer-events:auto;display:flex;flex-direction:column;justify-content:center;align-items:center;width:72px;height:72px;background:radial-gradient(closest-side,#072442 86%,transparent 88%),conic-gradient(var(--sea) var(--fill,0deg),#163354a6 0);border-radius:50%;box-shadow:0 3px 16px #07203e63;border:1px solid #edfffe96;padding:0;line-height:1.18;z-index:3}#charge.ready{background:#83ffeb;color:#0e243b;box-shadow:0 0 0 5px #8effef48,0 0 28px #85ffeeab;animation:popglow 1.1s ease-in-out infinite alternate}#charge.flying{background:radial-gradient(closest-side,#774313 85%,transparent 89%),conic-gradient(#ffcf61 var(--fill),#193e64ba 0)}@keyframes popglow{to{box-shadow:0 0 0 2px #8effefc9,0 0 21px #85ffee70}}#spark{font-size:22px;font-weight:850;font-style:italic}#boostName{font-size:11px;font-weight:650}#gateCue{position:absolute;top:max(83px,calc(env(safe-area-inset-top) + 59px));right:var(--m);background:#032749ce;color:#a4f9ff;padding:6px 12px;border-radius:7px;font-size:14px;font-weight:650;white-space:nowrap}#gateCue.double{color:#ffd287}#rushFX{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 9vw #38f7ff88;background:repeating-conic-gradient(from 1deg at 50% 48%,#a3ffff77 0 .13deg,transparent .22deg 8.18deg);mask-image:radial-gradient(ellipse 76% 88%,transparent 53%,#fff 91%);-webkit-mask-image:radial-gradient(ellipse 76% 88%,transparent 53%,#fff 91%)}.racing #call,.racing #panic{top:22%}body.touch #gateCue{top:calc(17% + 77px);font-size:12px}body.touch #spark{font-size:19px}body.touch #boostName{font-size:10px}@media(orientation:landscape) and (max-height:560px){body.touch #gateCue{top:calc(17% + 69px);padding:3px 7px;font-size:11px}.racing #call,.racing #panic{top:23%}.racing #hint{max-width:39%;font-size:11px}}@media(orientation:portrait) and (max-width:730px){body.touch #gateCue{top:calc(max(14px,env(safe-area-inset-top)) + 186px);left:50%;right:auto;transform:translateX(-50%);padding:4px 10px}.racing #call,.racing #panic{top:calc(max(14px,env(safe-area-inset-top)) + 218px)}.racing #call b{font-size:16px}.racing #call span{font-size:11px}.racing #hint{font-size:12px;width:auto;max-width:82%;white-space:nowrap}.racing #guideMeter{font-size:11px}}@media(orientation:portrait) and (max-height:720px){.racing #call,.racing #panic{top:calc(max(14px,env(safe-area-inset-top)) + 178px)}body.touch #gateCue{top:auto;bottom:calc(var(--floor) + 2.5*var(--b) + 47px);font-size:11px}.racing #hint{font-size:10px}.racing #panic{min-width:140px}body.touch.large{--b:min(16vw,60px);--d:31vw}}body.touch{--unit:min(var(--b),9.6vw,18vh);--inset:max(5.2vw,calc(env(safe-area-inset-right) + 10px));--lift:max(7.4vh,calc(env(safe-area-inset-bottom) + 12px));--boostInset:calc(var(--inset) + var(--unit)*.24);--pressW:calc(var(--unit)*1.15);--pressH:max(84px,calc(var(--unit)*1.44));--pressBase:calc(var(--lift) + var(--unit)*1.26);}body.touch.flip{--inset:max(5.2vw,calc(env(safe-area-inset-left) + 10px))}body.touch #pad{bottom:var(--lift);left:max(5.2vw,calc(env(safe-area-inset-left) + 10px))}body.touch.flip #pad{left:max(5.2vw,calc(env(safe-area-inset-right) + 10px))}body.touch #edge,body.touch #jump,body.touch #load,body.touch #charge{-webkit-touch-callout:none;touch-action:none;pointer-events:auto;font-variant-numeric:tabular-nums;}body.touch .action{background:#0b2748a6;box-shadow:0 4px 14px #04162c30,inset 0 0 12px #d0f3ff0f;border:1.5px solid #e3faffb5}body.touch #edge{bottom:var(--lift);right:var(--inset);height:calc(1.34*var(--unit));width:calc(1.34*var(--unit));background:#0a425bc4;border:2px solid #a5fff2;box-shadow:inset 0 0 0 4px #1637546b,0 3px 17px #05345370;font-size:clamp(21px,calc(var(--unit)*.42),34px);line-height:1.2;gap:2px}body.touch #edge small{font-size:clamp(10px,calc(var(--unit)*.17),14px);letter-spacing:.1px;font-weight:650;color:#c1fff6}body.touch #edge.on,body.touch #jump.on{background:var(--sea);color:#06243e;box-shadow:0 0 0 5px #91fff045,0 0 23px #65ffe771}body.touch #edge.on small{color:inherit}body.touch #charge{left:auto;right:var(--boostInset);bottom:calc(var(--lift) + 1.56*var(--unit));width:calc(1.08*var(--unit));height:calc(1.08*var(--unit))}body.touch.flip #charge{left:var(--boostInset);right:auto}#charge.filling{color:var(--sea);box-shadow:0 0 14px #7affe852;border-color:#98fff3}body.touch #charge.ready #spark{font-size:clamp(20px,calc(.39*var(--unit)),32px);font-style:normal}body.touch #jump{width:var(--unit);height:var(--unit);bottom:calc(var(--lift) + .025*var(--unit));right:calc(var(--inset) + 1.57*var(--unit))}body.touch #load{display:flex;flex-direction:column;align-items:stretch;justify-content:center;overflow:hidden;width:var(--pressW);height:var(--pressH);border-radius:calc(var(--unit)*.36);right:calc(var(--inset) + 1.64*var(--unit));bottom:var(--pressBase);background:#09243ebd}#load button{font-size:clamp(11px,calc(var(--unit)*.205),16px);font-weight:750;white-space:nowrap;line-height:1;color:white;padding:0;flex:1;pointer-events:auto;touch-action:none;transform:none}#load #lt{border-top:1px solid #ddf7ffaa}#load button.held,#load button:active{background:var(--sea);color:#062138}body.touch #load.inAir{height:var(--pressW);border-radius:50%;bottom:calc(var(--pressBase) + (var(--pressH) - var(--pressW))*.5)}@media(orientation:landscape){body.touch #hint,body.touch #guideMeter{max-width:calc(100vw - 2*var(--inset) - 5.7*var(--unit));text-align:center;justify-content:center;white-space:normal}}@media(orientation:landscape) and (max-height:360px){body.touch{--lift:max(5.4vh,calc(env(safe-area-inset-bottom) + 6px));--unit:min(var(--b),9.5vw,16vh);--pressH:max(78px,calc(var(--unit)*1.44))}body.touch #gateCue{top:calc(17% + 65px)}body.touch #hint,body.touch #guideMeter{font-size:10px;padding:5px 7px}}@media(orientation:portrait){body.touch{--unit:min(var(--b),15.5vw,12vh);--lift:max(7vh,calc(env(safe-area-inset-bottom) + 15px))}body.touch #pad{width:min(var(--d),35vw);height:min(var(--d),35vw)}body.touch #hint,body.touch #guideMeter{bottom:calc(var(--pressBase) + var(--pressH) + 13px);white-space:normal;text-align:center;justify-content:center}}@media(orientation:portrait) and (max-height:720px){body.touch #gateCue{bottom:calc(var(--pressBase) + var(--pressH) + 58px)}}.raceDot{display:none}.racing .raceDot,.racing #progress::after{display:block;position:absolute;top:50%;width:8px;height:8px;border-radius:50%;transform:translate(-50%,-50%);border:1px solid #08213b;box-shadow:0 0 3px #0313207d;z-index:1}.racing #progress::after{content:\"\";left:100%;width:7px;height:7px;border:2px solid white;background:#13657a;z-index:2}.racing .raceDot{width:6px;height:6px}#pos0{background:#ff903e;top:calc(50% - 4px)}#pos1{background:#4bd5ff;top:calc(50% + 4px)}#pos2{background:#ff4962}.racing #objective{max-width:94vw;text-align:center}@media(orientation:landscape) and (max-width:670px){.racing #objective{max-width:60vw}}.racing #objective{font-variant-numeric:tabular-nums}.racing #scorebox .pts{font-size:clamp(16px,2.2vw,29px)}@media(orientation:landscape) and (max-width:670px){.racing #objective{font-size:10px;padding:3px 6px}}@media(orientation:portrait) and (max-width:390px){.racing #objective{font-size:10px;max-width:97vw;padding:4px 6px}}body #charge.ready.linked{background:radial-gradient(closest-side,#eaff65 82%,transparent 84%),conic-gradient(white var(--link),#3b5e313d 0);animation:none;box-shadow:0 0 6px 2px #c3ff62,0 0 32px #b8fa4990}body #charge.linked #spark{font-size:1.16em;line-height:1.4}#run #hint.wake{background:linear-gradient(to right,#72fff5 var(--wake),transparent var(--wake)) bottom/100% 3px no-repeat,#051e38da;box-shadow:none;min-width:9em;justify-content:center;color:#adfff5;font-style:italic;font-weight:850;letter-spacing:.1em}#run #hint.wake.peel{color:#edff56;background:linear-gradient(to right,#e8ff55 var(--wake),transparent var(--wake)) bottom/100% 3px no-repeat,#081d37e6}body.touch #butter{pointer-events:auto;touch-action:none;bottom:var(--lift);right:calc(var(--inset) + 2.89*var(--unit));width:var(--unit);height:var(--unit);color:#fff4aa;border-color:#ffe389;background:#352f55c9;font-size:calc(var(--unit)*.36);font-weight:900}body.touch #butter small{font-size:clamp(9px,calc(var(--unit)*.17),13px)}body.touch #butter:active{background:#ffee83;color:#182744}@media(orientation:portrait){body.touch #butter{left:calc(max(5.2vw,env(safe-area-inset-left)) + min(var(--d),35vw)*.5 - var(--unit)*.5);bottom:calc(var(--lift) + min(var(--d),35vw) + 8px);right:auto}}#fitting,#hub{position:fixed;z-index:2;inset:0;pointer-events:none;background:linear-gradient(90deg,#04182c88,transparent 44%),linear-gradient(0deg,#03142d9c,transparent 36%)}#fitting{background:linear-gradient(270deg,#03152996,transparent 66%)}#build{pointer-events:auto}#build{display:flex;flex-direction:column;position:absolute;right:var(--m);width:min(408px,43vw);max-height:calc(100% - 2 * max(22px,env(safe-area-inset-top),env(safe-area-inset-bottom)));top:50%;transform:translateY(-50%);background:linear-gradient(145deg,#122c46f5,#061931f2);border:1px solid #a9dbf443;padding:21px 23px 18px;border-radius:20px;box-shadow:0 14px 60px #00142765;backdrop-filter:blur(16px)}#settingsBody{overflow:auto;touch-action:pan-y;scrollbar-width:thin;scrollbar-color:#69829b88 transparent;overscroll-behavior:contain}#settingsBody button{touch-action:pan-y}.frontal{position:absolute;left:calc(var(--m) + 1.3vw);top:max(10%,env(safe-area-inset-top));text-shadow:0 3px 14px #041938a8}.frontal h2{font-size:clamp(37px,4vw,61px);line-height:1.32;font-weight:850;font-style:italic;letter-spacing:1px;margin:12px 0}.sethead,.fitFoot,.pair,.dyes,#decks{display:flex;align-items:center;gap:8px}.sethead{justify-content:space-between;margin:13px 0 7px;font-size:14px}.sethead:first-child{margin:0 0 12px}#alias{background:#05142670;border:1px solid #c3e7ff42;padding:7px 11px;border-radius:7px;font:inherit;font-size:16px;width:65%;color:white;outline-color:var(--sea);pointer-events:auto;user-select:text;-webkit-user-select:text}#alias::placeholder{color:#aec4d8}.sethead label{font-weight:700}.sethead small,#deckDesc,#storageHint{font-size:12px;color:#b3c8df}.sethead small{color:#9aeadd}.pair button,.dyes button,#decks button{flex:1;min-width:0;background:#102e49;border:1px solid #94c9f039;border-radius:8px;font-size:13px;padding:10px 1px;display:flex;align-items:center;justify-content:center;gap:6px;white-space:nowrap}.pair button i{font:italic 600 12px Arial;color:#b4cbda}#build .chosen{background:#124651;border-color:#8effef;color:#9effec}.dyes button{flex-direction:column;gap:3px;font-size:11px;padding:5px 0}.dyes button i{width:29px;height:19px;border:1px solid #e7eff675;background:var(--swatch);border-radius:5px;transform:skew(-10deg)}.dyes button:disabled{opacity:.7;color:#ffcb84;cursor:default}#decks button{flex-direction:column;padding:12px 0 6px;font-size:12px}.artboard{display:block;width:min(65px,84%);height:12px;background:linear-gradient(105deg,#0d1e30 43%,#42e7c6 44% 52%,#101e2d 53% 80%,#95fff4 81% 85%,#0c1723 86%);transform:rotate(-7deg);border:1px solid #cdf9ff9e;border-radius:50px;margin-bottom:1px}.d1{background:linear-gradient(112deg,#12328b 16%,#d0edff 17% 25%,#247bfc 26% 68%,#192e87 69%)}.d2{background:linear-gradient(110deg,#e55530 25%,#ffd28b 25% 38%,#ff8b41 39% 65%,#a43315 66%)}#deckDesc{margin:9px 0 3px;color:#deeffa}#storageHint{padding:3px 0}#build .go{font-size:15px;min-width:0;justify-content:center;flex:1;padding:12px 10px}#build .go:disabled{background:#93aaba3b;border-color:#a9c8d836;color:#a6bcd1;cursor:default}.fitFoot{border-top:1px solid #b5e2ff2a;padding-top:13px;margin-top:11px}.subact{padding:10px 16px;font-weight:600;color:#eef9ff;font-size:15px}@media(max-height:645px) and (orientation:landscape){#build{max-height:calc(100% - 18px);padding:12px 14px;border-radius:13px;width:46vw}#settingsBody{padding-right:4px}.sethead{margin:8px 0 5px;font-size:13px}.fitFoot{padding-top:8px;margin-top:7px}#build .go{font-size:14px;padding:8px}#alias{padding:4px 9px}.pair button{padding:8px 0}.dyes button{padding:5px 0}#decks button{padding:8px 0 5px}#decks .artboard{height:11px}.frontal h2{font-size:31px;margin:5px 0}.frontal{top:7%;left:var(--m)}.frontal .kicker{font-size:10px;letter-spacing:1.6px}}@media(orientation:portrait) and (max-width:840px){#build{top:auto;left:3%;right:3%;width:94%;bottom:max(9px,env(safe-area-inset-bottom));transform:none;max-height:55%;padding:13px 16px 11px;border-radius:16px}#settingsBody{padding:0 3px 4px}.sethead,.sethead:first-child{margin:9px 0 5px;font-size:13px}.sethead:first-child{margin-top:0}#alias{font-size:16px;padding:4px 8px}.sethead small{font-size:11px}.dyes,.pair,#decks{gap:6px}.dyes button{padding:4px 0;gap:1px}.dyes button i{height:17px}.pair button{padding:9px 0;font-size:12px}.pair button i{font-size:11px}#decks button{padding:8px 0 5px;font-size:11px}.fitFoot{margin-top:6px;padding-top:9px}#build .go{padding:10px 0}#deckDesc,#storageHint{font-size:11px}.frontal{top:max(4%,env(safe-area-inset-top));left:7%}.frontal h2{font-size:28px;margin:5px 0}.frontal .kicker{font-size:10px;letter-spacing:2px}}@media(orientation:portrait) and (max-height:715px){.frontal h2{font-size:22px}}body.fitting header{top:max(13px,env(safe-area-inset-top));justify-content:flex-end}body.fitting #logo,body.fitting #sound,body.fitting #help{display:none}body.fitting nav{position:fixed;left:var(--m);bottom:max(6%,env(safe-area-inset-bottom))}@media(orientation:portrait) and (max-width:840px){body.fitting nav{left:auto;right:6%;top:max(19px,env(safe-area-inset-top));bottom:auto}#hint,#guideMeter{bottom:calc(max(9%,env(safe-area-inset-bottom)) + 2.34*var(--b) + 14px)}}@media(min-width:671px) and (max-width:950px) and (min-height:561px){body:not(.touch) #charge{bottom:16%;left:calc(50% + 17vw)}}#fitTabs{display:flex;gap:7px;border-bottom:1px solid #b5e2ff36;margin:0 0 15px;padding:0 0 9px}#fitTabs button{flex:1;position:relative;line-height:34px;font-weight:680;color:#b9c8d8;letter-spacing:2px}#fitTabs .selected{color:#92ffef}#fitTabs .selected:after{content:'';position:absolute;height:3px;bottom:-10px;left:15%;right:15%;background:#8effef;border-radius:3px;box-shadow:0 0 8px #57fbeb7a}#fitTabs button:disabled{opacity:.48;cursor:default}#settingsBody{scrollbar-width:thin}#gender button,#braid button{font-size:14px;letter-spacing:1px}#build .fitNote{margin:14px 0 1px;color:#afcadf;font-size:12px;line-height:1.7}#build .subact{padding-left:4px;padding-right:10px;font-size:14px}.fitGroup>.sethead:first-child{margin-top:0}#helmText,#lensText{font-size:12px}#lenses i{width:34px;height:16px;border-radius:4px 4px 10px 10px}#shells i{border-radius:17px 17px 3px 3px}#build{min-height:min(410px,86%)}#build #settingsBody{flex:1}@media(max-height:540px) and (orientation:landscape){#fitTabs{margin-bottom:10px;padding-bottom:4px}#fitTabs button{font-size:13px;line-height:26px}#fitTabs .selected:after{bottom:-5px}.fitFoot{margin-top:7px}#build{min-height:0;max-height:calc(100% - max(11px,env(safe-area-inset-top)) - max(11px,env(safe-area-inset-bottom)))}#build .fitNote{margin-top:6px;font-size:11px}.dyes button{flex-direction:row;gap:5px}#build .dyes button i{width:16px;height:14px}#build .dyes button{height:35px}.pair button{height:36px}.sethead{margin:6px 0 4px}#settingsBody #alias{font-size:14px}.sethead:first-child{margin-bottom:5px}.frontal{max-width:41%}}@media(max-width:840px) and (orientation:portrait){#build{min-height:min(390px,51%);max-height:55%}#fitTabs{margin-bottom:14px;padding-bottom:5px}#fitTabs .selected:after{bottom:-6px}#fitTabs button{line-height:29px;font-size:14px}}@media(orientation:portrait) and (max-width:380px){#build .sethead small{font-size:10px}#build .pair button i{font-size:10px}}";
const netSkin=document.createElement('link');netSkin.rel='stylesheet';netSkin.fetchPriority='low';netSkin.href="static/net.css?v=8e5e923c3b8055";netSkin.onerror=()=>{netSkin.onerror=null;netSkin.href+='&retry=1'};document.head.appendChild(netSkin);
document.head.appendChild(document.createElement('style')).textContent="\n.iconArt{width:32px;height:32px;display:block}#fitting:before{content:'';position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(116deg,transparent 0 13px,#b2f5ff0c 13px 14px);mask-image:linear-gradient(90deg,black,transparent 30%,transparent 77%,black)}body.fitting nav button,#panel .close,#veil .close{border-radius:0;clip-path:polygon(20% 0,100% 0,100% 80%,80% 100%,0 100%,0 20%);border:0;background:linear-gradient(120deg,#183a55ee,#09233ed9);box-shadow:inset 0 -2px #87eaff8c}.helmetArt{width:100%;display:block}.go:not(:disabled):hover,#panel.online #details button:not(:disabled):hover{filter:brightness(1.13);translate:0 -2px}.go,#panel.online button{transition:translate .12s,filter .12s}#fitTitle{font-style:italic;font-weight:950;text-shadow:2px 4px #153e5a,0 6px 26px #0619316e}.frontal .kicker{color:var(--lime)}#build,#panel .sheet,#veil .sheet,#panel.online .sheet{border-radius:0;clip-path:var(--corner);border:0;background:linear-gradient(110deg,#113754f7,#071e37fa 54%,#071a31fa);box-shadow:inset 0 3px var(--aqua),inset 0 -2px #46a3be}#build{padding-top:clamp(13px,2vw,25px)}#build :is(.pair button,.dyes button,#decks button),#alias{border-radius:3px}#fitTabs button.selected{color:var(--lime);font-weight:900;font-style:italic}#fitTabs .selected:after{background:var(--lime);box-shadow:none;transform:skewX(-22deg)}#fitTabs button:before{content:'0' attr(data-tab);font:italic 900 11px Arial;letter-spacing:0;margin-right:5px;color:#84b4d1}#fitTabs button:nth-child(1):before{content:'01'}#fitTabs button:nth-child(2):before{content:'02'}#fitTabs button:nth-child(3):before{content:'03'}#build .chosen{border-color:var(--aqua);background:linear-gradient(125deg,#15616b,#14445c);box-shadow:inset 0 -3px var(--aqua);color:#cbfffb}#build .go,#veil .go,#panel .go,#panel.online #details button.primary{border-radius:0;clip-path:var(--slant);border:0;font-weight:900;font-style:italic;background:linear-gradient(115deg,#e6ff68,#cbff32);color:#101f27;box-shadow:inset 0 -4px #99c43f}#build .go:disabled,#panel.online #details button.primary:disabled{background:#264153;color:#83a6b9;box-shadow:none}#build .pair button:before{content:'';width:8px;height:8px;transform:skewX(-16deg);background:#b4e9ff3d;margin-right:3px}#build .pair button.chosen:before{background:var(--lime);box-shadow:3px 0 #4bdacf}#gender .helmetArt{width:34px;margin-right:3px}#gender [data-avatar]:before{display:none!important}#stance [data-foot]:before{border-radius:50% / 15%;height:21px;width:7px;rotate:22deg}#stance [data-foot=right]:before{rotate:-22deg}#build #coats button i,#build #pants button i{border-radius:0;border:none;background:linear-gradient(105deg,#0004,transparent 47%,#fff3 50%,transparent 57%,#0006),var(--swatch);filter:drop-shadow(0 1px 2px #0006)}#coats i{clip-path:polygon(9% 21%,31% 11%,35% 0,65% 0,70% 11%,92% 21%,100% 79%,80% 85%,72% 48%,78% 100%,21% 100%,27% 48%,20% 85%,0 79%)}#pants i{clip-path:polygon(20% 2%,80% 2%,95% 97%,58% 97%,50% 40%,42% 97%,5% 97%)}#build #shells i{border-radius:50% 50% 25% 20%;clip-path:polygon(0 0,100% 0,100% 66%,58% 58%,49% 95%,18% 99%,0 86%)}#build #lenses i{border-radius:8px 8px 48% 48%;aspect-ratio:1.6;height:auto;align-self:center}#panel.online{background:linear-gradient(107deg,#001431c7,#021d3b64),repeating-linear-gradient(120deg,transparent 0 13px,#b2d9ff12 13px 14px);backdrop-filter:blur(4px)}#panel.online .sheet{width:min(720px,94vw);padding:23px 28px;background:radial-gradient(ellipse at 90% 0%,#214768c9,transparent 46%),linear-gradient(113deg,#0a2945fb,#04182ef5);border:0}#panel.online .head h2,#veil .head h2{font-size:clamp(23px,3vw,34px);font-weight:950;font-style:italic;position:relative;padding-left:24px}#panel.online .head h2:before,#veil .head h2:before{content:'';position:absolute;left:3px;top:16%;bottom:14%;width:6px;background:var(--lime);box-shadow:8px 0 var(--aqua);transform:skew(-16deg)}#panel.online .head:after{content:'WHITE ARC   /   VS';font:italic 800 12px Arial;letter-spacing:1.5px;color:#81c3d4;order:-1;position:absolute;right:100px;pointer-events:none;opacity:0}#panel.online #details button,#panel.online input{border-radius:3px}#panel .roomMaps button{position:relative;overflow:hidden;text-align:left;isolation:isolate;padding:11px 14px;display:flex;align-items:flex-start;justify-content:flex-end;flex-direction:column;height:clamp(100px,16vh,149px);gap:0;background:#0c2b48;border:2px solid #537792;clip-path:polygon(0 0,calc(100% - 13px) 0,100% 13px,100% 100%,0 100%);transition:filter .16s}#panel .roomMaps button:after{position:absolute;content:'';inset:0;z-index:-1;background:linear-gradient(0deg,#00142efa,transparent 77%)}.courseArt{position:absolute;width:100%;height:100%;inset:0;z-index:-2}#panel .roomMaps button[aria-pressed=true]{border-color:var(--lime);box-shadow:inset 0 -3px var(--lime);color:white}#panel .roomMaps button[aria-pressed=true]:before{content:'✓';position:absolute;top:-1px;left:-1px;background:var(--lime);color:#122635;font-size:16px;padding:2px 10px 2px 6px;clip-path:polygon(0 0,100% 0,80% 100%,0 100%);font-weight:1000}#panel .roomMaps button span{color:white;font-weight:950;font-style:italic;font-size:clamp(18px,2.1vw,25px);text-shadow:0 2px 4px #03172d}#panel .roomMaps small{font-size:12px;color:#d1f3fd}#panel .netChoices button{padding-left:68px;box-shadow:inset 0 -3px #3d839f;clip-path:var(--slant);background:linear-gradient(107deg,#235579,#18354e)}.netChoices .iconArt{position:absolute;left:21px;top:50%;transform:translateY(-50%);width:36px;height:36px}.netChoices b{font-style:italic;font-weight:950;font-size:22px}#panel.online .seat{border-radius:1px;position:relative;overflow:hidden;background:linear-gradient(115deg,#215070,#0c2945);border:none;padding:6px 10px;gap:9px;border-left:3px solid var(--aqua)}#panel.online .empty{color:#93b4c7;background:#091d34;border:1px dashed #47708d}.seat .helmetArt{width:45px;flex-shrink:0}.seat .iconArt{position:absolute;right:8px;top:6px;width:17px;height:17px;color:var(--lime)}#panel.online .seat:not(.empty) i{position:absolute;bottom:0;left:0;width:18px;height:15px;border-radius:0;font-size:10px}#panel.online .seat span{margin-right:13px}#panel .listedRoom{border:0!important;border-left:3px solid var(--aqua)!important}body.racing #objective{background:linear-gradient(100deg,#082136e8,#0d354fec);border-radius:0;clip-path:var(--slant);padding-inline:19px;color:white;font-weight:800}body.racing #objective:before{display:inline-block;content:'';width:5px;height:.9em;background:var(--lime);transform:skew(-15deg);vertical-align:-.05em;margin-right:7px}#gateCue,#hint,#guideMeter,#scorebox .stat{border-radius:3px}#status #velocity{font-weight:1000;text-shadow:2px 3px #123355}#netDigit{color:var(--lime);font-style:italic}@media(orientation:landscape) and (max-height:565px){.frontal h2{font-size:28px}#gender .helmetArt{width:24px}#panel.online .sheet{padding:11px 18px;width:min(700px,94vw)}#panel.online .head h2,#veil .head h2{font-size:21px}#panel .roomMaps button{height:clamp(62px,20vh,98px);padding:5px 9px}#panel .roomMaps button span{font-size:16px}#panel .roomMaps small{font-size:10px}#panel .roomMaps button[aria-pressed=true]:before{font-size:12px}#panel .netChoices button{padding:5px 10px 5px 55px}#panel .netChoices b{font-size:16px}.netChoices .iconArt{left:14px;width:30px;height:30px}.seat .helmetArt{width:32px}#panel.online .seat{padding:3px 8px}.roomHead b{font-size:13px}#panel .roomRow input,#panel .roomRow button{padding:5px 10px}#panel .roomCaption{margin:1px 0 4px;font-size:11px}#panel .roomHead button{padding:1px 0}}@media(orientation:landscape) and (max-width:715px){#panel.online .roomMaps button{height:61px}#panel .roomCaption{display:none}}@media(orientation:portrait) and (max-width:840px){#panel.online .sheet{width:94vw;padding:16px 12px}#panel .roomMaps button{padding:8px 5px;height:116px}#panel .roomMaps button span{font-size:16px}#panel .roomMaps small{font-size:10px}#panel .netChoices button{padding:11px 8px 11px 16px}#panel .netChoices b{font-size:17px}.netChoices .iconArt{width:24px;height:24px;left:auto;right:12px;top:24px}.netChoices button:after{display:none}#panel.online .seat{gap:4px;padding:4px 6px}.seat .helmetArt{width:33px}.seat .iconArt{right:4px;width:13px;height:13px}.seat b{font-size:12px}#panel .roomActions button{padding:10px 13px}}@media(max-width:355px) and (orientation:portrait){.netChoices .iconArt{display:none}.seat small{font-size:9px}#panel .roomMaps small{font-size:9px}}@media(prefers-reduced-motion:no-preference){#panel.online .sheet,#build{animation:garageIn .22s ease-out}@keyframes garageIn{from{opacity:0;translate:15px 0}}}#panel .roomHead .peerBadge{font-size:12px;color:var(--aqua);display:inline-flex;gap:6px;align-items:center}.peerBadge:before{content:'';display:inline-block;width:6px;height:6px;transform:skew(-16deg);background:var(--lime)}.peerHint{font-size:12px;line-height:1.6;letter-spacing:.1px;color:#b7cfe3}#panel.online #copyInvite{border:none;color:var(--aqua);padding:6px 8px;background:#64ebff12}#panel.online #roomForm button:disabled,#panel.online #findRoom button:disabled{white-space:nowrap}#panel .roomActions .primary{color:#0c2530}#panel.online #details .netChoices #makeRoom{color:#edfcff}#panel.online #details .netChoices button{justify-items:center;text-align:center;padding:9px 6px;align-content:center;gap:.34em}#panel.online #details .netChoices .iconArt{position:static;transform:none;width:1.34em;height:1.34em}#panel.online #details .netChoices button:after{display:none}#panel.online #details .netChoices b{font-size:clamp(13px,min(3.7vw,2.9vh),20px);line-height:1.24;white-space:nowrap}#panel.online #details .netChoices span{font-size:clamp(10px,1.05vw,14px);white-space:normal;line-height:1.24}@media(max-height:530px),(max-width:355px){#panel.online #details .netChoices .iconArt{display:none}#panel.online #details .netChoices button{padding:6px 4px}}#inviteBox input{font-size:13px}@media(orientation:landscape) and (max-height:500px){.peerHint{font-size:10.5px;line-height:1.4}.raceMenu #roomList{margin-top:-3px}}#lastHit{position:fixed;inset:0;z-index:9;overflow:hidden;pointer-events:auto;background:linear-gradient(180deg,#031126d9,transparent 58%,#04122863),\n radial-gradient(ellipse,transparent 45%,#95e7ff42);text-align:center}.hitBanner{position:absolute;top:14%;width:100%;padding:1.15em .6em 1.28em;font-size:clamp(14px,min(2.05vw,3.7vh),28px);font-weight:850;line-height:1.3;background:linear-gradient(90deg,transparent,#03172fec 34% 66%,transparent);transform:rotate(-2deg);font-style:italic;text-shadow:0 .16em #002138}#hitStatus{display:flex;align-items:center;justify-content:center;gap:.9em;color:#ffa39a;letter-spacing:.09em}#hitStatus:before,#hitStatus:after{content:\"\";height:.17em;width:3em;background:#ff9389;transform:skew(-27deg)}#hitReason{display:block;margin:.08em 0 .17em;font-size:2.65em;line-height:1.15;text-shadow:0 .06em #146384,0 .12em #03152c;transform:skew(-4deg)}#hitAdvice{color:var(--aqua)}#finishScreen.hitResult #finishTitle{color:#ffa39a;letter-spacing:.035em}#finishScreen.hitResult #finishTitle:before{content:\"!\";width:1.28em;height:1.18em;line-height:1.18em;background:#ffa39a;color:#071a31;text-align:center;transform:skew(-10deg)}@media(prefers-reduced-motion:no-preference){.hitBanner{animation:hitIn .18s ease-out both}@keyframes hitIn{from{transform:translateX(6%) rotate(-2deg);opacity:.2}}}#finishScreen{--left:max(4.6vw,env(safe-area-inset-left));--right:max(5.2vw,env(safe-area-inset-right));--bottom:max(3.9vh,env(safe-area-inset-bottom));--bar:clamp(54px,8.4vh,84px);--ui:clamp(12px,min(1.27vw,2.3vh),22px);position:fixed;inset:0;z-index:8;isolation:isolate;overflow:hidden;background:radial-gradient(ellipse at 74% 6%,#153457 0,transparent 55%),linear-gradient(149deg,#0a2243,#040f23 78%);font-size:var(--ui);font-variant-numeric:tabular-nums;color:#f3faff}#finishScreen:before{content:\"\";position:absolute;inset:0;z-index:-1;opacity:.5;background:repeating-linear-gradient(117deg,#94c6ff09 0 1px,transparent 1px 10px);mask-image:linear-gradient(140deg,#000 25%,transparent 59%,#000 114%)}.finishArt{position:absolute;inset:0 45% 0 0;container-type:size;pointer-events:none;z-index:-1}.finishSky,.finishGlow,.finishTrails,#finishSpray{position:absolute;inset:0;width:100%;height:100%}.finishSky{width:128%;background-position:45% 50%;background-size:cover;filter:saturate(1.32) brightness(1.48);mask-image:linear-gradient(90deg,black 49%,transparent 96%)}#finishScreen[data-course=\"1\"] .finishSky{filter:hue-rotate(39deg) saturate(1.2) brightness(1.48)}#finishScreen[data-course=\"2\"] .finishSky{filter:hue-rotate(133deg) saturate(1.4) brightness(1.55)}.finishGlow{width:126%;background:radial-gradient(ellipse 43% 38% at 39% 52%,#269aff75,transparent 96%),\n radial-gradient(ellipse 38% 27% at 38% 61%,#a4faff70,#0876b53d 59%,transparent),\n linear-gradient(0deg,#031026 2%,#031127d6 18%,transparent 42%,transparent 76%,#0719367a);mask-image:linear-gradient(90deg,black 57%,transparent)}.finishTrails,#finishSpray{mask-image:linear-gradient(90deg,#000 58%,transparent 98%);opacity:.82}.finishTrails{filter:drop-shadow(0 0 6px #25d6ff)}#finishSpray{mask-image:linear-gradient(0deg,transparent 9%,#000 36%,#000 58%,transparent 98%);opacity:.78}#finishRider{position:absolute;top:42%;left:68%;width:min(72cqw,79cqh);height:auto;translate:-50% -50%;transform:scaleY(-1);filter:drop-shadow(-5px -15px 18px #01123447)}.finishPlace{position:absolute;left:8.8%;top:22%;font-size:min(38cqw,38cqh);line-height:.82;font-family:Arial,Helvetica,sans-serif;font-weight:1000;transform:skewX(-11deg) rotate(-3deg);filter:drop-shadow(-.012em .024em 0 #0b5c93) drop-shadow(0 .03em .08em #01225078)}.placeNumber{display:flex;align-items:start;gap:.025em}.placeNumber b{display:block;letter-spacing:-.035em;line-height:.8;padding:0 .04em .035em 0;background:linear-gradient(172deg,#fff 12%,#f1ffff 47%,#b4e6fc 48%,#ecfeff 70%,#7bd7f1);background-clip:text;-webkit-background-clip:text;color:transparent;-webkit-text-stroke:.011em #ecfcff}.placeNumber.p1 b{background-image:linear-gradient(172deg,#fff6be 0%,#fff370 42%,#ffbd30 43%,#fff791 89%);-webkit-text-stroke-color:#fff7b2}.placeNumber i{display:block;font-size:.19em;line-height:1.04;font-style:normal;letter-spacing:-.07em;color:var(--lime);border-bottom:.1em solid currentColor;margin:.12em 0 0 .04em}.finishWord{display:block;font-size:.257em;letter-spacing:-.055em;line-height:.9;color:#efffff}.finishEvent{position:absolute;top:max(env(safe-area-inset-top),6vh);left:var(--left);display:flex;align-items:center;gap:.7em;line-height:1.2;white-space:nowrap}.finishEvent svg{width:2.1em}.finishEvent b{font:italic 950 1.25em Arial,sans-serif;letter-spacing:.015em}.finishEvent i{height:1em;border-left:1px solid #b2e5ff63;transform:skew(-17deg);margin:0 .55em}.finishEvent span{font-size:.94em;font-weight:680;letter-spacing:.08em}#finishMode{color:#b6d5eb;font-size:.83em;font-weight:500}.finishCaption{position:absolute;bottom:calc(var(--bar) + var(--bottom) + 8vh);left:var(--left);text-shadow:0 3px 15px #05132c}#finishTitle{margin:0;display:flex;align-items:center;gap:.5em;font-size:1.05em;line-height:1.25;color:var(--aqua);font-style:italic;font-weight:860;letter-spacing:.085em}#finishTitle:before{content:\"\";display:block;width:1.67em;height:1em;transform:skewX(-18deg);background:conic-gradient(#a5fff7 25%,transparent 0 50%,#a5fff7 0 75%,transparent 0) 0 0/.67em .67em}@media(min-height:561px){.officialTime #finishTitle:after{content:\" /　总成绩\";margin-left:.5em}}.finishClock{display:flex;align-items:center;gap:1.15em;white-space:nowrap;margin:.23em 0 .34em}#finishTime{font:italic 950 clamp(32px,min(5.15vw,8.4vh),106px)/1.09 Arial,Helvetica,sans-serif;letter-spacing:-.052em}#finishDelta{position:relative;display:block;color:var(--lime);font-size:1em;font-weight:780;white-space:nowrap;margin-top:.65em;text-shadow:0 1px 5px #001027,0 0 16px #041125}#finishLine{font-size:.94em;color:#cce4fc;font-weight:550;white-space:nowrap}#finishLine b{color:#fff;font-weight:800}.finishBoard{position:absolute;top:max(14.5vh,env(safe-area-inset-top));left:51%;right:var(--right);bottom:calc(var(--bar) + var(--bottom) + 8vh);display:flex;flex-direction:column;gap:2.3vh}.finishTabs{display:flex;align-items:stretch;gap:2.2em;box-shadow:inset 0 -1px #8aaacf48}.finishTabs button{position:relative;display:flex;align-items:center;gap:.35em;font-size:1.32em;font-weight:800;font-style:italic;padding:.26em .18em .59em 0;color:#94aec6;letter-spacing:.03em;white-space:nowrap}.finishTabs svg{fill:currentColor;width:1.12em;height:1.1em;transform:skew(-10deg)}.finishTabs button[aria-pressed=\"true\"]{color:white}.finishTabs button[aria-pressed=\"true\"] svg{color:var(--lime)}.finishTabs button[aria-pressed=\"true\"]:after{content:\"\";position:absolute;bottom:0;left:0;right:0;background:var(--lime);height:3px;transform:skewX(-20deg);box-shadow:0 0 16px #daff4536}.finishContent{min-height:0;flex:1;display:flex}#resultView,#detailView{flex:1;min-width:0}.finishList{height:100%;display:grid;grid-template-rows:1.5em repeat(var(--entries),minmax(0,1fr));gap:clamp(4px,1.1vh,12px);max-height:calc(var(--entries)*10.6vh + 1.5em)}.finishColumns,.finishEntry{display:grid;grid-template-columns:10% minmax(0,1fr) 20% 15% 23%;align-items:center;padding:0 3.4% 0 1%;text-align:right;white-space:nowrap;position:relative}.finishColumns{color:#c1d5e3;font-size:.8em;font-weight:550;letter-spacing:.015em}.finishColumns>:first-child,.finishEntry>b{text-align:center}.finishColumns>:nth-child(2){text-align:left;padding-left:.97em}.finishEntry{isolation:isolate;font-family:Arial,'PingFang SC','Microsoft YaHei',sans-serif;color:#c4daed}.finishEntry:before{content:\"\";position:absolute;inset:0;z-index:-1;background:linear-gradient(104deg,#284968c9,#102c4cbd 52%,#1d38549c);clip-path:polygon(.77em 0,100% 0,calc(100% - .77em) 100%,0 100%);box-shadow:inset 0 1px #c3f0ff22,inset 0 -1px #769bc121}.finishEntry.mine{color:#0a2c39}.finishEntry.mine:before{inset:0 -.38em;background:linear-gradient(110deg,#edff90 0,#d6ff3e 35%,#bbf536);box-shadow:inset 0 1px #fff99c,inset 0 -3px #a0d32b}.finishEntry>b{font:bold italic 1.48em/1 Arial,sans-serif;color:white;letter-spacing:-.04em}.finishEntry>b[data-rank=\"1\"]{color:#ffe177}.finishEntry>b[data-rank=\"2\"]{color:#d7e6ff}.finishEntry>b[data-rank=\"3\"]{color:#fca882}.finishEntry>strong{font:bold italic 1.24em/1 Arial,sans-serif;letter-spacing:-.03em;color:white}.finishEntry .timePenalty{font-size:.94em}.timePenalty:after{content:\" s\";font-size:.86em}.finishName{display:flex;align-items:center;gap:.54em;min-width:0;text-align:left;margin-left:.46em;font-size:1.03em;font-weight:750;color:white}.finishName .helmetArt{width:min(2.1em,5.1vh);flex:none;clip-path:polygon(0 0,100% 0,100% 89%,83% 100%,17% 100%,0 89%)}.finishName span{overflow:hidden;text-overflow:ellipsis}.finishName small{flex:none}.finishName small{font-size:.69em;padding:.05em .3em;background:#10273a;color:#dfff50;transform:skew(-7deg)}.finishEntry.mine :is(b,strong,.finishName){color:#091d32}.finishPending{grid-column:3/-1;font-size:.9em}#finishProgress{display:grid;grid-template-columns:1fr auto;align-items:center;gap:.26em 1em}.xpLabel{grid-column:1/-1;display:flex;align-items:baseline;gap:.55em;font-weight:700;color:#c2dbed;font-size:.91em}.xpLabel strong{font:bold italic 1.34em Arial,sans-serif;color:white}.xpLabel b{margin-left:auto;color:var(--aqua);font:bold italic 1.14em Arial,sans-serif}.finishTrack{height:.38em;transform:skewX(-19deg);background:#43617f70;grid-row:2}.finishTrack i{display:block;height:100%;background:var(--aqua);box-shadow:0 0 10px #5bfce775;transform-origin:left}#finishProgress>span{grid-row:2;font:600 .72em Arial,sans-serif;color:#abc7e1}.finishWait{color:var(--aqua);font-size:.9em}#finishError{color:#ffd09d;font-size:.88em}.finishActions{display:flex;position:absolute;bottom:var(--bottom);left:var(--left);right:var(--right);height:var(--bar);gap:.53em}.finishActions button{display:flex;align-items:center;justify-content:center;gap:.57em;font-size:1.11em;font-weight:790;white-space:nowrap;line-height:1.18}.finishActions svg{width:1.24em;height:1.24em;stroke:currentColor;stroke-width:2.2;fill:none}#finishBack{margin-right:auto;color:#d8edff;padding:0 .4em 0 0;font-size:1em}#finishReplay,#finishNext{padding:0 1.86em;clip-path:polygon(.74em 0,100% 0,calc(100% - .74em) 100%,0 100%);font-style:italic;background:linear-gradient(110deg,#254a68,#142f50);box-shadow:inset 0 1px #9fcfec55,inset 0 -3px #11253c}#finishReplay small{color:var(--aqua);font:italic bold .91em Arial}#finishNext{color:#0a2430;background:linear-gradient(105deg,#edff77 0%,#ceff38 67%,#b7f834 100%);font-size:1.4em;font-weight:950;min-width:10.6em;letter-spacing:.03em;box-shadow:inset 0 -4px #95c335,inset 0 2px #faffb6}#finishNext svg{width:1.08em}#finishNext:disabled{background:#193951;color:#b7cdde;box-shadow:none;cursor:default;font-size:1.14em}#finishNext:disabled svg{display:none}#finishScreen button:not(:disabled):hover{filter:brightness(1.15);color:var(--aqua)}#finishScreen #finishNext:not(:disabled):hover{color:#0a2430;filter:brightness(1.1)}.finishMetrics,.finishGoals{height:100%;display:grid;gap:.45em;grid-template-columns:repeat(3,1fr)}.finishMetrics>div,.finishGoals>div{display:flex;flex-direction:column;align-items:flex-start;justify-content:center;background:linear-gradient(110deg,#254664aa,#122f48aa);color:#b2cce3;padding:0 1.05em;font-size:.85em;min-height:0}.finishMetrics b,.finishGoals b{font:italic 800 1.45em Arial,'PingFang SC',sans-serif;color:#fff;margin-top:.15em}.finishGoals{grid-template-columns:1fr;max-height:31vh}.finishGoals>div{font-size:1.03em;flex-direction:row;align-items:center;justify-content:space-between;clip-path:var(--slant);padding:0 1.6em}.finishGoals b{font-size:1.18em;margin:0}.finishGoals .met b{color:var(--lime)}@media(min-aspect-ratio:12/5){.finishBoard{left:48%;right:8%}.finishArt{right:51%}#finishRider{left:64%}.finishPlace{left:15%}}@media (max-height:560px) and (orientation:landscape){#finishScreen{--bar:clamp(38px,11.6vh,54px);--ui:clamp(10.5px,min(1.55vw,3.25vh),15px);--bottom:max(3.1vh,env(safe-area-inset-bottom));--right:max(3.6vw,env(safe-area-inset-right))}.finishBoard{top:max(7vh,env(safe-area-inset-top));left:48%;gap:1.9vh;bottom:calc(var(--bar) + var(--bottom) + 4.5vh)}.finishArt{right:48%}.finishCaption{bottom:calc(var(--bar) + var(--bottom) + 4vh)}#finishTime{font-size:min(5.1vw,9.6vh)}.finishClock{gap:.85em}.finishList{gap:1vh;max-height:calc(var(--entries)*11.6vh + 1.5em)}.finishName{gap:.35em}.finishName .helmetArt{width:1.62em}.finishMetrics>div{padding:0 .75em}#finishScreen.fullGrid .finishBoard{top:max(3.2vh,env(safe-area-inset-top));gap:1.3vh}.fullGrid .finishList{gap:.62vh}.fullGrid .finishTabs button{font-size:1.12em;padding-bottom:.38em}.fullGrid .finishName .helmetArt{width:1.48em}.finishWord{font-size:.23em}}@media (max-aspect-ratio:6/5){#finishScreen{--bar:clamp(42px,6.7vh,72px);--left:max(5vw,env(safe-area-inset-left));--right:max(5vw,env(safe-area-inset-right));--bottom:max(2.5vh,env(safe-area-inset-bottom));--ui:clamp(11px,min(3.42vw,1.87vh),21px)}.finishArt{inset:0 0 49% 0}.finishArt:after{content:\"\";position:absolute;inset:60% 0 0;background:linear-gradient(transparent,#081a31 86%,transparent)}.finishSky,.finishGlow{width:100%;mask-image:linear-gradient(#000 64%,transparent)}.finishEvent{top:max(3.3vh,env(safe-area-inset-top));gap:.55em;font-size:.93em}.finishEvent i{margin:0 .28em}.finishPlace{top:23%;left:8%;font-size:min(38cqw,38cqh)}#finishRider{top:41%;left:69%;width:min(69cqw,77cqh)}.finishCaption{bottom:auto;top:31%}#finishTitle{font-size:.93em}.finishClock{gap:1em;margin:.17em 0}#finishTime{font-size:min(9vw,5.2vh)}#finishLine{font-size:.91em}#finishDelta{font-size:.91em;margin-top:.29em}.finishBoard{top:44.4%;left:var(--left);bottom:calc(var(--bottom) + var(--bar) + 2.9vh);gap:1.45vh}.finishTabs button{font-size:1.18em;padding:.25em .3em .52em 0}.finishTabs{gap:2.05em}.finishList{gap:.72vh;max-height:calc(var(--entries)*7.3vh + 1.4em);grid-template-rows:1.4em repeat(var(--entries),minmax(0,1fr))}.finishEntry,.finishColumns{grid-template-columns:10% minmax(0,1fr) 20% 14% 22.5%;padding:0 3.5% 0 1.2%}.finishEntry>strong{font-size:1.09em}.finishEntry>b{font-size:1.28em}.finishEntry>span{font-size:.91em}.finishColumns{font-size:.84em}.finishName{gap:.34em;font-size:.94em;margin-left:.33em}.finishName .helmetArt{width:1.85em}.finishName small{padding:.1em .24em}.finishEntry.mine:before{inset:0 -.27em}.finishActions{gap:.3em}#finishNext,#finishReplay{padding:0 1.13em;min-width:0}#finishNext{font-size:1.2em;flex:1.16}#finishReplay{font-size:1em;flex:1}#finishBack{font-size:.94em;margin-right:.3em}#finishNext:only-child,#finishReplay[hidden]+#finishNext{flex:none;margin-left:auto;min-width:10em}#finishReplay small{display:none}.finishActions button{gap:.29em}.finishMetrics{gap:.43em}.finishMetrics>div{padding:0 .81em}.finishMetrics b{font-size:1.3em}.fullGrid .finishList{gap:.42vh}.fullGrid .finishName .helmetArt{width:min(1.62em,3.17vh)}.fullGrid .finishBoard{top:42.6%;gap:1.15vh}.fullGrid .finishCaption{top:30.1%}}@media (max-width:365px) and (orientation:portrait),(max-width:720px) and (orientation:landscape){.finishName .helmetArt{display:none}#finishReplay small{display:none}}@media(max-width:365px),(max-width:785px) and (orientation:landscape){.finishEntry .timePenalty{font-size:.85em}#finishDelta,#finishLine{font-size:.86em}.finishClock{gap:.64em}}@media (prefers-reduced-motion:no-preference){#finishScreen{animation:resultFade .27s ease-out}.finishPlace{animation:placeIn .45s cubic-bezier(.22,.85,.3,1.16) both}#finishRider{animation:grabIn .6s cubic-bezier(.18,.81,.29,1) both}#finishSpray{animation:powderIn .82s ease-out both}.finishEntry{animation:rowIn .34s calc(.14s + .055s * var(--order)) ease-out both}.finishCaption,.finishActions,.finishMetrics,.finishGoals{animation:finishUp .34s ease-out both}.finishTrack i{animation:gainXP .75s .37s ease-out both}.finishActions button{transition:filter .15s,transform .14s}@keyframes resultFade{from{opacity:0}}@keyframes placeIn{from{translate:-11% 3%;opacity:0;scale:1.6}}@keyframes grabIn{from{translate:-36% -43%;scale:.78;opacity:0}}@keyframes powderIn{from{scale:.8;opacity:0}}@keyframes rowIn{from{translate:11% 0;opacity:0}}@keyframes finishUp{from{translate:0 10px;opacity:0}}@keyframes gainXP{from{transform:scaleX(0)}}}#menuBackdrop{display:none;position:fixed;inset:0;z-index:7;pointer-events:none;isolation:isolate;background:linear-gradient(90deg,transparent 9%,#03152b30 21%,#06172eea 44%,#06172e 65%),\n linear-gradient(0deg,#031127e8,transparent 28%,transparent 70%,#021632ab)}#menuBackdrop:before{content:\"\";position:absolute;inset:0;z-index:-1;background:radial-gradient(ellipse at 78% 6%,#27609836,transparent 49%),\n repeating-linear-gradient(117deg,#94c6ff08 0 1px,transparent 1px 10px);mask-image:linear-gradient(90deg,transparent 24%,black 80%)}.menuBrand,.menuStatus{position:absolute;left:max(5vw,env(safe-area-inset-left));display:flex;align-items:center;font-size:clamp(13px,1.48vw,24px);gap:.5em;text-shadow:0 3px 14px #02132ed9}.menuBrand{top:max(6vh,env(safe-area-inset-top));font-family:Arial,sans-serif;font-weight:950;font-style:italic}.menuBrand svg{width:1.85em}.menuStatus{bottom:max(7vh,env(safe-area-inset-bottom));gap:.9em;max-width:33vw}.menuStatus strong{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-style:italic;font-weight:850}.menuStatus:before{content:\"\";width:5px;height:1.1em;background:var(--lime);transform:skew(-18deg);flex:none}.menuStatus span{font-size:.7em;color:var(--aqua);font-weight:750;white-space:nowrap}body:has(#panel:not([hidden])) :is(#hud,#hub){visibility:hidden}body:has(#panel:not([hidden])) #menuBackdrop{display:block}body:has(#panel:not([hidden])) #viewport{translate:-28vw 0}@media(min-aspect-ratio:6/5) and (min-width:701px){body:has(#panel:not([hidden])) #plazaStage{left:50%}}body #panel,body #panel.online{background:none;backdrop-filter:none;display:flex;justify-content:flex-end;align-items:center;padding:0 max(6vw,env(safe-area-inset-right)) 0 max(42vw,env(safe-area-inset-left))}body #panel .sheet,body #panel.online .sheet{width:100%;max-width:920px;max-height:calc(100dvh - max(2vh,env(safe-area-inset-top)) - max(2vh,env(safe-area-inset-bottom)));margin-inline:auto;background:none;border:0;clip-path:none;box-shadow:none;padding:2.6vh .45em;scrollbar-width:thin;scrollbar-color:#6894ad55 transparent}body #panel .head{margin-bottom:clamp(10px,2.7vh,28px)}body #panel .head h2,body #panel.online .head h2{position:relative;font-size:clamp(26px,min(3.55vw,6.2vh),62px);line-height:1.24;letter-spacing:.035em;font-weight:950;font-style:italic;padding:0}body #panel .head h2:before,body #panel.online .head h2:before{display:none}body #panel .head h2:after{content:\"\";display:block;margin-top:.23em;width:1.74em;height:4px;background:linear-gradient(90deg,var(--lime) 68%,transparent 68% 74%,var(--aqua) 74% 84%,transparent 84% 90%,var(--aqua) 90%);transform:skew(-25deg)}body #panel .close{background:#30537877;box-shadow:none;color:#c6e7ff;clip-path:var(--corner)}body #panel .close:hover{background:#366486;color:white}#panel #details .options button,#panel #details .roomActions button,#panel #details .roomRow button{border:none;border-radius:0;clip-path:polygon(8px 0,100% 0,calc(100% - 8px) 100%,0 100%);background:linear-gradient(112deg,#234765,#142f50);box-shadow:inset 0 1px #9fdcff36;color:#cbe4fa;font-weight:680}#panel #details .options button.chosen,#panel.online #details .roomActions .primary{color:#0a2331;background:linear-gradient(110deg,#e5ff72,#bdff32);box-shadow:inset 0 -3px #8cae32}#panel #details .options button{min-height:42px}#panel .roomMaps button{height:clamp(110px,19vh,214px)}#panel #details .netChoices button{min-height:clamp(80px,11vh,120px)}#panel #details .roomActions .primary:disabled{color:#c2d8eb;background:#1d3a56;box-shadow:none}#panel .roomMaps button:not(:disabled):hover{filter:brightness(1.2)}#panel.online .peerHint{color:#acc5da;line-height:1.65}@media (max-aspect-ratio:8/5){body #panel,body #panel.online{padding-right:max(4vw,env(safe-area-inset-right));padding-left:36vw}#menuBackdrop{background:linear-gradient(90deg,#03152b20 6%,#06172eeb 36%,#06172e 62%),linear-gradient(0deg,#031127da,transparent 28%)}body:has(#panel:not([hidden])) #viewport{translate:-32vw 0}.menuStatus,.menuBrand{left:max(3.5vw,env(safe-area-inset-left))}}@media(orientation:landscape) and (max-height:560px){body #panel,body #panel.online{padding-left:32vw;padding-right:max(3.6vw,env(safe-area-inset-right))}body:has(#panel:not([hidden])) #viewport{translate:-34vw 0}#menuBackdrop{background:linear-gradient(90deg,#03152b30 12%,#06172ee8 32%,#06172e 60%),linear-gradient(0deg,#031127da,transparent 28%)}.menuStatus,.menuBrand{left:max(3.5vw,env(safe-area-inset-left));max-width:26vw}body #panel .sheet,body #panel.online .sheet{padding:1.5vh .35em}body #panel .head{margin-bottom:1.8vh}body #panel .head h2,body #panel.online .head h2{font-size:clamp(20px,5.9vh,30px)}#panel .roomMaps button{height:clamp(60px,20vh,112px)}#panel #details .netChoices button{min-height:0}#panel #details .options button{min-height:34px}#panel #details .peerHint{font-size:10px;line-height:1.45}#panel .netChoices b{font-size:16px}#panel .netChoices span{font-size:10px}}@media(max-aspect-ratio:6/5),(max-width:700px){body #panel,body #panel.online{padding:0 max(5vw,env(safe-area-inset-right)) 0 max(5vw,env(safe-area-inset-left))}body:has(#panel:not([hidden])) #viewport{translate:0 0}#menuBackdrop{background:linear-gradient(150deg,#071d3abf,#03142aee 49%,#06172e 92%);backdrop-filter:blur(3px)}.menuBrand,.menuStatus{display:none}body #panel .sheet,body #panel.online .sheet{padding-inline:0}}@media(orientation:portrait) and (max-width:550px){#panel .roomMaps button{height:clamp(92px,16vh,158px)}#panel #details .netChoices button{min-height:73px}#panel .netChoices .iconArt{top:24px;width:20px;height:20px}#panel .netChoices b{font-size:16px}#panel .netChoices button:after{display:none}#panel .roomMaps button span{font-size:15px}#panel #details .options b{flex-basis:74px}}@media (max-aspect-ratio:4/5) and (min-height:610px){body #panel,body #panel.online{padding-top:25dvh;padding-bottom:env(safe-area-inset-bottom)}body #panel .sheet,body #panel.online .sheet{max-height:calc(74dvh - env(safe-area-inset-bottom))}body:has(#panel:not([hidden])) #viewport{translate:0 -24vh}body:has(#panel:not([hidden])) #plazaStage{left:53%;bottom:38%;height:35vh;width:min(76vw,58vh)}#menuBackdrop{background:linear-gradient(180deg,#03122a57,transparent 10%,#071a3196 21%,#06172e 31%);backdrop-filter:none}.menuBrand{display:flex;top:max(3.7vh,env(safe-area-inset-top));left:5vw;font-size:12px}body #panel .head{margin-bottom:1.6vh}}@media (prefers-reduced-motion:no-preference){body #panel .sheet,body #panel.online .sheet{animation:rowIn .23s ease-out both}}#netExit{background:linear-gradient(transparent,#031329d4 32%,#031329ed 68%,transparent);backdrop-filter:blur(4px)}#netExit section{width:min(92vw,520px);text-align:center;box-shadow:none;background:none;border:0;padding:1em 0}#netExit h2{font-size:clamp(23px,4.2vw,40px);font-weight:900;font-style:italic}#netExit .roomActions{border:none;justify-content:center}#netExit .roomActions button{clip-path:var(--slant);background:#234362;border:0;border-radius:0;min-width:42%;padding:.85em 1.5em;font-weight:800;font-style:italic}#netExit .roomActions .primary{background:var(--lime);color:#081f27}.summitRules{font-size:clamp(11px,1.5vw,14px);color:#99fff4;font-weight:700;margin-bottom:1em}.directNotice{display:flex;gap:.9em;align-items:center;line-height:1.5;font-size:clamp(13px,min(1.3vw,2.18vh),21px);padding:.59em 1.05em;background:linear-gradient(108deg,#1764759e,#18588333 85%,transparent);box-shadow:inset .24em 0 var(--aqua)}.directNotice svg{width:2em;flex:none;fill:none;stroke:var(--aqua);stroke-width:2.3;stroke-linecap:round}.directNotice b{color:var(--lime);font-weight:900}.directNotice span{display:block;color:#d2e8f8;font-size:.9em}@media(orientation:landscape) and (max-height:560px){.directNotice{font-size:clamp(11px,2.94vh,14px);padding:.36em .75em;gap:.54em}.directNotice svg{width:1.54em}.directNotice span{display:inline;margin-left:.9em}#panel.raceMenu #details .summitRules{margin-bottom:.3em}}.teaching #hud header,.teaching #run>:not(#touch,#charge),.coaching #race,.coaching #scorebox,.touch .coachKeysNow{display:none}.teaching #film{background:linear-gradient(#02112ce8,transparent 36%,transparent 58%,#03152ab8),linear-gradient(104deg,#03152a70,transparent 55%)}#academy{--gl:max(3.6vw,env(safe-area-inset-left));--gr:max(3.6vw,env(safe-area-inset-right));--gt:max(3.4vh,env(safe-area-inset-top));--gb:max(4.6vh,env(safe-area-inset-bottom));position:fixed;inset:0;z-index:8;pointer-events:none;font-size:clamp(12px,min(1.4vw,3vh),24px);color:var(--ice);font-weight:800;line-height:1.2}#academy button,#coachSeek,#coachLibrary{pointer-events:auto}#academy button{padding:0;display:flex;align-items:center;justify-content:center;gap:.32em;font-weight:800;white-space:nowrap}#academy button:focus-visible{outline:2px solid white;outline-offset:-3px}#academy button:hover{color:var(--aqua)}#academy svg{width:1.32em;height:1.32em;fill:none;stroke:currentColor;stroke-width:2;stroke-linejoin:round;stroke-linecap:round;flex:none}.coachBar,.coachDevice,.coachIndex,.coachTimeline,.coachRead,.coachKeysNow,#coachLive>div{display:flex;align-items:center}.coachBar{position:absolute;inset:var(--gt) var(--gr) auto var(--gl);gap:.46em}.coachBar button,#coachClose{height:max(32px,2.65em);min-width:3.3em;background:#102b49d9;transform:skew(-10deg)}#academy #coachBack{font-size:1.28em;height:2.2em;background:none;gap:.12em;margin-right:.65em}#academy #coachBack svg{stroke-width:3}#academy #coachList,.coachDevice button{min-width:5.6em}.coachDevice{margin-left:auto;gap:2px}#academy [aria-pressed=true]{background:var(--aqua);color:#05182e}.coachLesson{position:absolute;top:calc(var(--gt) + max(32px,2.8em) + 3.4vh);left:var(--gl);width:max(21.5em,31vw);max-width:32em}.flip.touch .coachLesson{left:auto;right:var(--gr)}.coachIndex{margin-bottom:.5em;background:linear-gradient(100deg,#00182e0a,#02122e8f);height:max(34px,3.55em)}#coachTitle{font-size:1.85em;letter-spacing:.025em;font-style:italic;margin:0;text-shadow:0 .1em #13516a,0 2px 12px #04152e;outline:none}#coachNumber{font:italic 900 .97em Arial;margin-left:auto;white-space:nowrap;color:var(--aqua)}.coachIndex button{height:100%;width:1.8em;font-size:1.55em}#coachSteps{display:grid;gap:.23em}#academy #coachSteps button{height:max(29px,3.08em);background:linear-gradient(110deg,#041831da,#0d26439e);padding:0 1.05em;position:relative;justify-content:flex-start;gap:.8em;transform:skew(-7deg);color:#cbdfee}#coachSteps button>*{transform:skew(7deg)}#coachSteps i{font:italic 900 .93em Arial}#academy #coachSteps [aria-current=true]{background:linear-gradient(105deg,#04192ffa,#10334ef2);color:white}#coachSteps [aria-current=true] i{color:var(--key,var(--lime))}#coachSteps [aria-current=true]:after,#coachLive:after{position:absolute;content:\"\";inset:auto 0 0;height:3px;transform:scaleX(var(--part));transform-origin:left;background:var(--key,var(--lime))}#academy strong,#liveKeys{display:flex;align-items:center;gap:.27em}#academy kbd,#liveKeys kbd{display:inline-block;text-align:center;height:auto;border:0;min-width:1.7em;padding:.33em .42em;font:900 1em/1.1 Arial,sans-serif;color:#ebf7ff;background:#33526e;box-shadow:inset 0 -.16em #01183255;border-radius:.12em}#academy .lift,#coachLive.lift{--key:var(--aqua)}#academy [aria-current=true] kbd,#academy #coachChord kbd,#liveKeys kbd{background:var(--key,var(--lime));color:#08203a}#academy em,#liveKeys em{font:900 1em Arial}.coachKeysNow{position:absolute;right:var(--gr);bottom:11%;gap:.76em;text-shadow:0 .1em .55em #012}#coachChord{font-size:1.65em;text-shadow:none}#coachChord:empty,.coachKeysNow:has(#coachChord:empty){display:none}.coachDemo{position:absolute;bottom:var(--gb);left:50%;transform:translateX(-50%);width:clamp(146px,23vw,340px)}.coachRead{justify-content:center;gap:.58em;line-height:1.15;color:white;text-shadow:0 1px 7px #041322,0 1px 3px #071931}#coachValue{font-size:1.35em;font-style:italic}.coachRead small{font-size:.91em}.coachTimeline{background:#021830bd;clip-path:var(--slant);gap:.25em;padding:0 1.5em 0 .6em;margin:.32em 0 .48em}#coachPlay{width:2.65em;height:max(30px,2.22em)}#coachPlay.stopped svg:first-child,#coachPlay:not(.stopped) svg:last-child{display:none}#academy #coachPractice{color:#051b2d;font-size:1.47em;height:max(39px,2.5em);width:100%;gap:.75em;background:linear-gradient(105deg,#f7ff73,#ccff27);box-shadow:inset 0 -.18em #7c9d29;clip-path:polygon(5% 3%,100% 0,98% 28%,100% 26%,94% 100%,1% 100%,3% 81%,0 82%,5% 18%,1% 20%);font-style:italic}#coachPractice svg{stroke-width:3}#coachLibrary{inset:0;margin:auto;padding:0;background:none;color:#fff;border:0;width:min(89vw,46em);font-size:inherit}#coachLibrary::backdrop{background:#00112ade;backdrop-filter:blur(6px)}#coachLibrary>div:first-child{display:flex;align-items:center;justify-content:space-between;font-size:1.45em;font-style:italic;padding:0 .35em .55em}#coachTabs{display:grid;grid-template-columns:repeat(5,1fr);gap:.42em}#coachTabs button{flex-direction:column;background:linear-gradient(120deg,#234667,#0a2542);height:min(23vh,7.3em);clip-path:var(--slant);border-bottom:3px solid #4c91a8;font-size:1.2em}#coachTabs button svg{width:2em;height:2em;stroke-width:1.7}#coachTabs button[aria-pressed=true]{background:var(--lime);border-color:white}#scrub,#coachSeek{margin:0;border:none;border-radius:0;appearance:none;-webkit-appearance:none;padding:0;min-width:0;flex:1;height:2em;cursor:pointer;background:linear-gradient(to right,var(--aqua) var(--played),#dcf3ff70 var(--played)) center/100% .25em no-repeat;touch-action:none}#scrub::-webkit-slider-thumb,#coachSeek::-webkit-slider-thumb{width:12px;height:12px;appearance:none;-webkit-appearance:none;background:white;box-shadow:0 0 9px #73fff3;transform:rotate(45deg)}#scrub::-moz-range-thumb,#coachSeek::-moz-range-thumb{width:12px;height:12px;border:none;background:white;transform:rotate(45deg);border-radius:0}#hud [data-gesture],#coachCam[data-gesture]{outline:2px solid var(--lime);outline-offset:3px;z-index:4;box-shadow:0 0 1em #d8ff4470}#hud #load:has([data-gesture]){overflow:visible;z-index:5}#hud #load [data-gesture]{position:relative;border-radius:10px}#hud [data-gesture]:after,#coachCam[data-gesture]:after{content:attr(data-gesture);position:absolute;right:-.25em;top:-.45em;background:var(--lime);color:#052139;min-width:1.7em;height:1.7em;line-height:1.7em;text-align:center;border-radius:50%;font-size:clamp(12px,2.75vh,19px);font-weight:1000;pointer-events:none;box-shadow:0 .1em .35em #001327aa}#hud [data-gesture=\"松\"]{outline-color:var(--aqua)}#hud [data-gesture=\"松\"]:after{background:var(--aqua)}#hud [data-gesture=\"\"]:after,#coachCam[data-gesture]:after{min-width:.85em;height:.85em;background:#fff;outline:2px solid #112641;top:4%;right:5%}#hud [data-gesture=\"→\"]{--dx:.83;--dy:0}#hud [data-gesture=\"←\"]{--dx:-1;--dy:0}#hud [data-gesture=\"↓\"]{--dx:0;--dy:.72}#hud [data-gesture=\"↑\"]{--dx:0;--dy:-1}#hud :is([data-gesture=\"→\"],[data-gesture=\"←\"],[data-gesture=\"↓\"],[data-gesture=\"↑\"]):after{top:50%;left:50%;right:auto;transform:translate(-50%,-50%) translate(calc(var(--dx)*var(--reach)),calc(var(--dy)*var(--reach)));--reach:var(--unit);font-size:clamp(15px,3.7vh,26px);line-height:1.54em;height:1.54em;min-width:1.54em}#hud #pad[data-gesture]:after{--reach:calc(var(--d)*.39)}#hud #lh[data-gesture]:after{--reach:calc(var(--unit)*.71)}@media(prefers-reduced-motion:no-preference){.teaching #hud :is([data-gesture=\"→\"],[data-gesture=\"←\"],[data-gesture=\"↓\"],[data-gesture=\"↑\"]):after{animation:teachSwipe 1.1s ease-out infinite}@keyframes teachSwipe{0%{transform:translate(-50%,-50%);opacity:.5}52%,89%{opacity:1}100%{opacity:.25}}}#coachLive{position:absolute;left:50%;top:max(2.6vh,env(safe-area-inset-top));transform:translateX(-50%);font-size:clamp(12px,min(1.4vw,3.1vh),21px);background:linear-gradient(107deg,#05142dea,#0e2c49e6);text-align:center;clip-path:var(--slant);padding:.55em 1.6em .68em;font-weight:800;min-width:17em;white-space:nowrap}#liveTitle{font-size:.83em;letter-spacing:.07em;color:var(--aqua);font-style:italic}#coachLive>div{justify-content:center;gap:.72em;margin-top:.22em;min-height:1.94em}#liveKeys:empty{display:none}#liveKeys kbd.down{box-shadow:0 0 0 2px #f9ffff;background:var(--aqua);transform:translateY(2px)}#coachLive.won{color:var(--lime)}@media(min-aspect-ratio:1.04){.touch .coachDemo{--offset:max(0px,calc(var(--inset) + 3.89*var(--unit) + 12px + max(73px,11.5vw) - 50vw));left:calc(50% - var(--offset))}.touch.flip .coachDemo{left:calc(50% + var(--offset))}}@media(max-aspect-ratio:1.04){#academy{font-size:clamp(12px,min(3.35vw,2.1vh),21px);--gt:max(1.7vh,env(safe-area-inset-top));--deck:calc(var(--gt) + max(33px,2.8em) + 1.2vh)}.coachBar{gap:.26em}.coachDevice button svg,#coachList svg{display:none}#academy .coachBar button{min-width:2.5em;font-size:.95em;padding:0 .62em}#academy #coachBack{font-size:1.12em;margin-right:0;padding:0}#academy #coachList{min-width:3.6em}.coachLesson,.touch.flip .coachLesson{top:var(--deck);width:min(92vw,28em);left:50%;transform:translateX(-50%);right:auto}.coachIndex{height:max(31px,4.7vh);margin-bottom:.45vh}#coachTitle{font-size:1.55em}#academy #coachSteps button{height:max(29px,4.7vh);gap:.7em}.coachDemo{display:flex;align-items:center;gap:2vw;bottom:auto;top:calc(var(--deck) + max(31px,4.7vh) + 3*max(29px,4.7vh) + 1.6vh + .46em);width:min(90vw,28em)}.coachDemo>*{flex:1}.coachTimeline{margin:0;min-width:0}.coachDemo #coachPractice{font-size:1.22em;height:max(33px,4.7vh)}.coachRead{position:absolute;top:100%;left:0;margin-top:.55em}.coachKeysNow{right:50%;transform:translateX(50%);bottom:8%}#coachTabs{grid-template-columns:repeat(2,1fr)}#coachTabs button{height:11vh;flex-direction:row}#coachLive{top:max(9vh,calc(env(safe-area-inset-top) + 54px));font-size:clamp(12px,3.5vw,18px)}.coaching.touch #status{top:max(18vh,calc(env(safe-area-inset-top) + 123px))}}@media(max-height:470px) and (min-aspect-ratio:1.04){.coachLesson{top:calc(var(--gt) + 37px)}.coachIndex{height:8.9vh;margin-bottom:1vh}#coachTitle{font-size:1.46em}#academy #coachSteps button{height:max(27px,8.3vh);gap:.54em}}@media(max-width:705px) and (min-aspect-ratio:1.04){.coachLesson{width:20.9em}#academy #coachSteps button{padding:0 .76em;gap:.46em}.coaching #logo{visibility:hidden}}body #veil{--px:max(6.5vw,env(safe-area-inset-left));--pr:max(5vw,env(safe-area-inset-right));--pt:max(5vh,env(safe-area-inset-top));--pb:max(6vh,env(safe-area-inset-bottom));font-size:clamp(12px,min(1.52vw,2.63vh),29px);display:block;padding:0;isolation:isolate;overflow:hidden;backdrop-filter:none;-webkit-backdrop-filter:none;background:linear-gradient(104deg,#04162eff 0%,#04162ef2 19%,#061d38c7 31%,#061d3800 56%),\n linear-gradient(0deg,#011228f5 0%,#031a3899 16%,transparent 34%,transparent 76%,#02152a8c)}#veil:before{content:\"\";position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(114deg,#a6e7ff0a 0 1px,transparent 1px 13px);mask-image:linear-gradient(90deg,black,transparent 48%)}#veil .pauseStack{position:absolute;left:var(--px);top:var(--pt);bottom:var(--pb);width:29%;display:flex;flex-direction:column;justify-content:center}.pauseTag{color:#adf8f5;letter-spacing:.18em;font:italic 900 .75em/1.4 Arial;display:flex;align-items:center;gap:1.1em}.pauseTag i{height:1.15em;width:.39em;background:var(--lime);box-shadow:.64em 0 var(--aqua);margin:0 .36em;transform:skew(-20deg)}.pauseTag span{opacity:.6}#veil #title{font:italic 950 3.7em/1.2 'PingFang SC','Microsoft YaHei',sans-serif;margin:.08em 0 .52em;letter-spacing:.03em;text-shadow:.05em .065em #1b4e70;white-space:nowrap}.pauseMenu{display:grid;gap:.42em;transform:skew(-9deg);margin-left:.52em}#veil .pauseMenu button{display:flex;text-align:left;align-items:center;gap:1em;padding:0 1.3em;border:none;font-size:1em;font-weight:800;letter-spacing:.04em;min-height:2.86em;border-radius:0;box-shadow:none;background:linear-gradient(102deg,#2b507bd9,#163859aa 78%,#14355790);color:#e6f5ff;white-space:nowrap;transition:translate .17s,filter .17s}#veil .pauseMenu button:focus-visible,#veil .pauseMenu button:hover{outline:none;translate:4%;box-shadow:inset .24em 0 var(--aqua);filter:brightness(1.23)}#veil .pauseMenu #continue{background:linear-gradient(104deg,#e9ff79,#cdff33);color:#081e2e;font-size:1.27em;font-weight:950;min-height:2.82em;box-shadow:inset 0 -.16em #9ab738;margin-bottom:.15em;filter:none}#veil .pauseMenu #continue:focus-visible{box-shadow:inset 0 -.16em #9ab738,inset .25em 0 #fff}#veil .pauseMenu small,#veil .pauseMenu span{margin-left:auto}#veil .pauseMenu small{color:var(--aqua);font-family:Arial;font-weight:900}#veil .pauseMenu span{font:900 1.58em/.8 Arial}#veil svg{fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:2}.pauseMenu svg{width:1.23em;height:1.23em;color:var(--aqua);transform:skew(9deg)}#continue svg,#back svg{color:inherit}#veil #close{position:absolute;right:var(--pr);top:var(--pt);background:#102c4bb3;clip-path:var(--slant);padding:.53em 1.04em}#veil #close svg{display:block;width:1.55em;height:1.55em}.pauseRoute{position:absolute;bottom:var(--pb);right:var(--pr);width:34%;font-size:.89em;text-align:right;text-shadow:0 .12em .55em #03182fe0}#pauseMode{font-size:.93em;font-weight:750;color:#e2f6ff;letter-spacing:.06em}#pauseMap{font-weight:950;font-size:2.15em;font-style:italic;line-height:1.42}#pauseSegment{display:inline-block;margin-left:1.25em;font-weight:750}.pauseTrack{position:relative;margin:.58em .2em .95em;background:#cddffe4a;height:.28em;transform:skew(-10deg)}.pauseTrack i,.pauseTrack:before,.pauseTrack:after{position:absolute;height:.58em;width:.2em;background:#f4ffff;top:-.15em}.pauseTrack:before,.pauseTrack:after{content:\"\";left:0}.pauseTrack:after{left:auto;right:0}#pauseFill{height:100%;background:var(--aqua);position:relative}#pauseFill:after{content:\"\";position:absolute;right:-.36em;top:-.22em;width:.73em;height:.73em;transform:rotate(45deg);background:var(--lime);box-shadow:0 0 .9em #dfff68}#veil #intro{color:#e4f4ff;font-size:.94em;font-weight:650;white-space:nowrap;margin:0}#veil.showData .pauseStack{width:39%}#veil.showData #title{font-size:2.7em}#veil #stats{margin:0 0 1.15em;gap:.55em;grid-template-columns:repeat(3,minmax(0,1fr))}#veil #stats div{border:none;font-size:.81em;background:#173c61c9;padding:.7em .9em;color:#b5d5eb}#veil #stats b{font-size:1.58em;white-space:nowrap}#veil #feelbar{margin:0;padding:0;border:none;gap:.32em;font-size:.87em}#veil #feelbar button{border:0;border-radius:0;clip-path:var(--slant);background:#1c4263;padding:.65em 1.32em;white-space:nowrap}#veil #feelbar .sel{background:var(--aqua);color:#061b2c}#dataBack{margin:1.4em 0 0;background:var(--lime);padding:.75em 1.7em;color:#05223b;font-weight:900;clip-path:var(--slant);font-style:italic}#review .replaytop,#review .revrow{border:0;border-radius:0;clip-path:var(--corner);background:linear-gradient(110deg,#09223bf7,#081e39e0);box-shadow:inset 0 -2px #79eaff77}#review .replaytop{top:max(4vh,env(safe-area-inset-top));font-style:italic;font-weight:850}#review .revrow{bottom:max(4vh,env(safe-area-inset-bottom));padding:9px 15px}#review #live{background:var(--lime);color:#071c32;clip-path:var(--slant);padding:.62em 1.55em;font-weight:900}#scrub{cursor:pointer;touch-action:none}@media(max-height:530px) and (min-aspect-ratio:104/100){body #veil{font-size:clamp(11px,min(1.83vw,3.58vh),18px);--pt:max(3.5vh,env(safe-area-inset-top));--pb:max(3.5vh,env(safe-area-inset-bottom))}#veil #title{font-size:2.46em;margin:.06em 0 .31em}#veil .pauseStack{width:32%}#veil .pauseMenu button{min-height:2.57em}#veil .pauseMenu #continue{min-height:2.36em}#veil.showData .pauseStack{width:43%}#veil .pauseMenu{gap:.28em}#veil #stats div{padding:.56em}#veil #feelbar button{padding:.65em 1.14em}#veil #intro{font-size:1em}}@media(max-aspect-ratio:104/100){body #veil{--px:max(5vw,env(safe-area-inset-left));--pt:max(2.8vh,env(safe-area-inset-top));--pb:max(3.5vh,env(safe-area-inset-bottom));font-size:clamp(12px,min(4.1vw,2vh),24px);background:linear-gradient(0deg,#061b33 0%,#061c36 46%,#07192fd1 57%,transparent 71%,#03162a7d)}#veil .pauseStack,#veil.showData .pauseStack{left:var(--px);right:var(--pr);width:auto;top:47%;bottom:var(--pb)}#veil #title,#veil.showData #title{font-size:2.12em;margin:0 0 .4em}#veil .pauseMenu{transform:none;grid-template-columns:1fr 1fr;gap:.43em;margin:0}#veil .pauseMenu button{clip-path:polygon(.63em 0,100% 0,calc(100% - .63em) 100%,0 100%);gap:.6em;justify-content:center;font-size:.93em;min-height:3.5em;padding:0 .85em}#veil .pauseMenu button:focus-visible,#veil .pauseMenu button:hover{translate:0}#veil .pauseMenu #continue{grid-column:1/-1}#veil .pauseMenu #continue{padding:0 1.45em;min-height:2.85em}#veil .pauseMenu button small{display:none}.pauseRoute{left:var(--px);right:var(--pr);width:auto;bottom:54%}.pauseTag{position:fixed;top:var(--pt);left:var(--px);line-height:2.6em}#pauseMap{font-size:1.7em}#pauseMode{float:left;line-height:2.4em}.pauseTrack{margin:.45em .22em .62em}#veil #stats{margin-bottom:.7em}#veil #stats div{padding:.52em .7em}#veil #dataBack{margin-top:.76em}#review .revrow{gap:.2em;padding:.45em .6em}}@media(prefers-reduced-motion:no-preference){#veil{animation:resultFade .18s ease-out}#veil .pauseMenu button{animation:rowIn .21s ease-out backwards}#veil .pauseMenu button:nth-child(2){animation-delay:.035s}#veil .pauseMenu button:nth-child(3){animation-delay:.07s}#veil .pauseMenu button:nth-child(4){animation-delay:.105s}#veil .pauseMenu button:nth-child(5){animation-delay:.14s}#veil .pauseMenu button:nth-child(6){animation-delay:.175s}}.pauseExits{display:flex;gap:.35em;grid-column:1/-1}#veil .pauseExits button{flex:1;min-width:0;justify-content:center;gap:.52em;font-size:.9em;min-height:3.02em;padding:0 .42em}#veil .pauseExits #back{flex:1.35;color:#ccf9ff;background:linear-gradient(105deg,#177081af,#1c4b6499);box-shadow:inset 0 -.13em #60d3da}#veil .pauseExits #pauseHome{background:#1b385677;color:#c2d9ec}#veil .pauseExits button:focus-visible{outline:2px solid var(--aqua);outline-offset:-2px}#veil .pauseExits button:hover,#veil .pauseExits button:focus-visible{translate:0}#veil .pauseExits svg{color:inherit;flex:none}@media(max-width:630px) and (orientation:landscape){#veil .pauseExits button{font-size:.96em;gap:.3em}#veil .pauseExits svg{display:none}}#reviewRate{color:var(--sea);min-width:4.1em;font-variant-numeric:tabular-nums}#revTime{min-width:3.4em;font-variant-numeric:tabular-nums}@media(max-width:500px){#review .revrow button{font-size:12px;padding:.65em .48em}#reviewRate{min-width:3.65em}#review #revTime{display:none}}#build .chosen:after{content:\"✓\";position:absolute;width:1.6em;height:1.38em;top:0;right:0;font-size:1em;font-weight:950;text-align:center;line-height:1.24;background:var(--lime);color:#0a2134;clip-path:polygon(0 0,100% 0,100% 100%,20% 100%)}#fitting{background:linear-gradient(102deg,#03142a44,transparent 28%,#061a314d 41%,#03172ee8 57%,#04162ef7 83%),\n linear-gradient(0deg,#01122996,transparent 29%,transparent 80%,#02132a77)}#fitting #build{background:none;border:0;box-shadow:none;clip-path:none;padding:1vw;right:max(5vw,env(safe-area-inset-right));width:min(44vw,710px);max-height:calc(100% - max(6vh,env(safe-area-inset-top)) - max(5vh,env(safe-area-inset-bottom)))}#fitting #fitTabs{border:0;padding:0;display:flex;gap:.28em;transform:skew(-10deg);margin:0 .5em 1.55em}#fitTabs button{font-size:clamp(14px,1.27vw,23px);line-height:2.78;background:#25486d9c;color:#d5e5f5}#fitTabs button.selected{background:var(--aqua);color:#032437}#fitTabs button.selected:before{color:#0f5366}#fitTabs .selected:after{display:none}#fitTabs [disabled]{opacity:.49}#build #settingsBody{padding:0 3px}#build .sethead{font-size:clamp(14px,1.22vw,22px);font-weight:800}#build .sethead small{color:#9ad2eb;font-size:.82em}#build #alias{border:none;border-bottom:2px solid #80afcc8c;border-radius:0;background:#234c7291;outline:none;padding:.65em 1em;color:#effcff;font-weight:780;caret-color:var(--lime)}#build #alias:focus{border-color:var(--aqua)}#build #alias::placeholder{color:#b0cadc}#build :is(.pair button,.dyes button,#decks button){position:relative;border-radius:0;border:0;clip-path:polygon(7px 0,100% 0,calc(100% - 7px) 100%,0 100%);background:linear-gradient(120deg,#234669ce,#102e4ce6);box-shadow:inset 0 -2px #59779385;color:#e3f3ff;font-size:clamp(13px,1.09vw,20px);font-weight:750}#build :is(.pair button,.dyes button,#decks button).chosen{background:linear-gradient(110deg,#20727bba,#0e4155ee);box-shadow:inset 0 -3px var(--aqua);color:#c3fff7}#build .chosen:after{font-size:.8em;right:0;padding-right:.22em}#build .dyes button:disabled{opacity:.65;background:repeating-linear-gradient(118deg,#30537a4a 0 3px,#30537a23 3px 7px);color:#ffe18d}#build .dyes button:disabled i{opacity:.55}#build .fitFoot{border:0;gap:1em;padding:0;margin-top:1.45em}#build .fitFoot button{height:3em;font-size:clamp(15px,1.3vw,24px);padding:0 1.42em;clip-path:var(--slant);font-style:italic;font-weight:900}#build .fitFoot .subact{background:#28496a97;color:#deebf7}#build #apply[disabled]{color:#bdd7e9;background:linear-gradient(110deg,#254460,#1c354d)}#build .fitNote,#build #deckDesc{font-size:clamp(12px,1.01vw,18px);color:#c7dcec}#fitSpin{position:absolute;bottom:max(6vh,env(safe-area-inset-bottom));left:30%;transform:translateX(-50%);font-weight:700;color:#e6f9ff;text-shadow:0 2px 7px #021b36;letter-spacing:1px;font-size:clamp(11px,1vw,19px);white-space:nowrap}#fitSpin:before,#fitSpin:after{content:\"\";display:inline-block;height:2px;width:2.7em;background:linear-gradient(90deg,transparent,#a6e2fe);vertical-align:middle;margin:0 .68em}#fitSpin:after{transform:scaleX(-1)}@media(min-height:620px) and (min-width:950px) and (orientation:landscape){#build .pair button,#build #decks button,#build .dyes button{min-height:clamp(54px,8.6vh,108px)}#build .dyes button i{width:clamp(24px,2.45vw,52px);height:clamp(24px,2.45vw,52px)}#build #gender .helmetArt{width:2.9em}#build .artboard{width:6em;height:1.07em}#build .sethead{margin:1.22em 0 .56em}#build .sethead:first-child{margin:0 0 .66em}}@media(orientation:landscape) and (max-height:540px){#fitting #build{width:47%;right:max(3vw,env(safe-area-inset-right));padding:1vh 0;max-height:calc(100% - max(2vh,env(safe-area-inset-top)) - max(2vh,env(safe-area-inset-bottom)))}#fitting #fitTabs{margin:0 .4em .75em}#build #fitTabs button{font-size:13px;line-height:2.35}#build #alias{padding:.29em .72em}#build .sethead{font-size:13px}#build .fitFoot{margin:.49em 0 0}#build .fitFoot button{font-size:14px;height:2.63em}#build .fitNote,#build #deckDesc{font-size:11.5px}#fitSpin{bottom:max(3vh,env(safe-area-inset-bottom))}}@media(orientation:portrait) and (max-width:1000px){#fitting{background:linear-gradient(0deg,#04162f 0%,#051a36 47%,#061831c9 55%,transparent 65%,transparent 80%,#00132b80)}#fitting #build{position:absolute;left:4.6%;right:4.6%;width:auto;top:auto;bottom:max(2.6vh,env(safe-area-inset-bottom));transform:none;padding:0;max-height:calc(55% - env(safe-area-inset-bottom))}#fitting #fitTabs{margin:0 .43em .8em}#build #fitTabs button{line-height:2.45}#build #alias{padding:.3em .66em}#build .fitFoot{margin-top:.58em}#build .fitFoot button{font-size:15px;height:2.93em}#fitSpin{display:none}#build .chosen:after{font-size:9px}}body:not(.inHub) #hud nav button{border-radius:0;clip-path:polygon(20% 0,100% 0,100% 80%,80% 100%,0 100%,0 20%);border:0;background:linear-gradient(120deg,#183a55e6,#09233ec9);box-shadow:inset 0 -2px #78eaff73}#run #hint{border-radius:0;border:0;box-shadow:inset .23em 0 var(--aqua);padding:.65em 1.4em;background:linear-gradient(105deg,#041e39e6,#071d34ca);font-weight:750}#run #score,#run #velocity{font-style:italic;font-weight:950;text-shadow:.05em .07em #0d3954,0 .1em .34em #001d34}#run #move,#run #edgeRead,#run .stat{border-radius:0}#run #edgeRead{transform:skew(-9deg)}#run #call b{font-style:italic;text-shadow:.045em .06em #074862,0 2px 12px #051935}#touch #pad{border-color:#d7efff8c;box-shadow:inset 0 0 0 4px #09244342,inset 0 0 24px #05243f6e}#touch #knob{background:radial-gradient(circle at 46% 27%,#e7fbff,#89d9e9);border:2px solid #d8ffff;box-shadow:0 2px 9px #001b387d}#touch #edge{box-shadow:0 0 0 3px #72fff33a,inset 0 0 1em #24a9bf33}#touch #edge.on{box-shadow:0 0 0 4px #72fff380,inset 0 0 1em #24a9bf55}@media(orientation:portrait) and (max-width:600px){#run #hint{white-space:normal;text-wrap:balance;width:max-content;max-width:83%;padding:.5em 1em}#run #guideMeter{max-width:80%}}#panel:is(.profilePage,.setupPage) #details{font-size:clamp(13px,min(1.25vw,2.34vh),21px)}#panel .riderCard{display:flex;align-items:center;padding:.65em 1.4em;gap:1em;background:linear-gradient(105deg,#276179a8,#163d63ab);clip-path:var(--corner)}.riderCard .helmetArt{width:4em}.riderCard>div{flex:1;min-width:0}.riderCard b{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:950;font-size:1.4em;font-style:italic}.riderCard small{display:block;color:#bde6ff;font:italic 750 .84em/1.6 Arial}.riderCard .meter{height:4px;margin:.36em 0}.riderCard strong{font-style:italic;text-align:right;font-size:1.6em;font-weight:950;color:var(--lime)}.riderCard strong small{font-size:.56em;color:white}.rankTrail,.passStats{display:flex;margin:1.15em 0;justify-content:space-between;gap:.25em}.rankTrail{position:relative;isolation:isolate}.rankTrail:before{position:absolute;content:\"\";left:8%;right:8%;top:.47em;height:2px;background:#7aacd46e;z-index:-1}.rankTrail span{flex:1;display:grid;justify-items:center;font-size:.91em;font-weight:720;color:#b2c9dd}.rankTrail i{display:block;width:1em;height:1em;transform:rotate(45deg);margin:0 0 .57em;background:#122e4d;border:2px solid #6a94b8}.rankTrail .passed i{background:var(--aqua);border-color:var(--aqua)}.rankTrail .now i{background:var(--lime);border-color:var(--lime);box-shadow:0 0 .7em #baff55a8}.rankTrail .now{color:var(--lime)}.passStats{padding:1em 0;border-block:1px solid #6b9fcc33;gap:.45em}.passStats>div{font-size:.82em;color:#b2c9dd}.passStats b{display:block;color:#fff;font:italic 900 1.34em/1.65 Arial;white-space:nowrap}.recordTitle{font-weight:750;color:#c5e3f9;font-size:.9em;margin-bottom:.7em}.records{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.65em}.records>div{position:relative;isolation:isolate;overflow:hidden;clip-path:var(--corner);background:#17395b;text-shadow:0 1px 4px #00162c;padding:1em;min-height:7.3em;display:flex;flex-direction:column;justify-content:flex-end}.records>div:after{content:\"\";position:absolute;inset:0;z-index:-1;background:linear-gradient(14deg,#02152f 6%,#021a3299 54%,transparent)}.records strong{font-size:1.2em;font-style:italic;font-weight:900}.records span{font-weight:900;color:var(--lime);line-height:1.6}.records b{font-size:.87em}#panel .localHint{display:block;color:#93b9d3;margin-top:1em;font-size:.8em}#panel #details #settingsDone{display:flex;margin:.9em 0 0 auto;font-weight:900;justify-content:center;width:38%;font-size:1.14em;padding:.72em .92em}#panel.setupPage #details .options{gap:.46em;margin:0 0 .84em;align-items:center}#panel.setupPage #details .options b{display:flex;align-items:center;gap:.7em;flex:0 0 27%;font-size:.97em;font-weight:780}.setupPage .options b svg{width:1.55em;stroke:var(--aqua);fill:none;stroke-width:1.7;stroke-linejoin:round;stroke-linecap:round}#panel.setupPage #details .options button{font-size:1em;min-height:3.12em}#panel #details #settingHint{font-size:.94em;min-height:3em;color:#b5d8f0;margin:1.1em 0 0;line-height:1.58}#panel.online #details :is(#roomNumber,#roomPwd){border:0;border-radius:0;box-shadow:inset 0 -2px #6194ae;background:linear-gradient(120deg,#173758cd,#1634548c);padding-inline:1.05em;color:white;outline:none;letter-spacing:.14em}#panel.online #details :is(#roomNumber,#roomPwd):focus{box-shadow:inset 0 -2px var(--aqua);background:#1f4766}#panel.online #details input::placeholder{font-size:.9em;letter-spacing:.04em}#panel #details .roomRow button{width:24%;letter-spacing:.04em;font-weight:900;font-style:italic}#panel #details .roomRow.complete button{background:var(--lime);color:#05192d}#roomAccess{color:var(--aqua);float:right;font-style:italic}#roomAccess.locked{color:var(--lime)}#panel .roomMaps button{clip-path:polygon(0 0,calc(100% - 12px) 0,100% 12px,100% 100%,0 100%)}#panel.online #details .roomMaps button{border:0;border-radius:0}#panel.online #details .roomMaps button[aria-pressed=true]{box-shadow:inset 0 0 0 3px var(--lime)}#panel .seats .seat{border:0;box-shadow:inset 0 -2px #74dceb4d;border-radius:0;clip-path:polygon(8px 0,100% 0,calc(100% - 8px) 100%,0 100%)}#panel .seats .empty{box-shadow:none;background:repeating-linear-gradient(110deg,#26496945 0 2px,#30527724 2px 8px)}@media(orientation:landscape) and (max-height:565px){#panel:is(.profilePage,.setupPage) #details{font-size:clamp(11px,3.15vh,15px)}#panel .riderCard{padding:.42em 1em}.riderCard .helmetArt{width:3.04em}.rankTrail,.passStats{margin:.81em 0}.passStats{padding:.45em 0}.records>div{min-height:5.5em;padding:.56em .98em}#panel.setupPage #details .options{margin-bottom:.48em}#panel #details #settingHint{margin:.66em 0;min-height:1.8em}#panel #details #settingsDone{margin-top:.66em}}@media(orientation:portrait) and (max-width:840px){#panel.setupPage #details .options b{font-size:.89em;gap:.4em;white-space:nowrap}.setupPage .options b svg{width:1.15em}.records>div{padding:.65em;min-height:7.5em}.records strong{font-size:1.08em}.passStats>div{font-size:.75em}.passStats b{font-size:1.21em}}@media(max-width:360px){.passStats{flex-wrap:wrap}#panel.setupPage #details .options b svg{display:none}#panel.setupPage #details .options button{font-size:.92em}}#panel #details .roomRow button{white-space:nowrap;padding-inline:1em}@media(max-height:345px) and (orientation:landscape){#fitting #fitTabs{margin-bottom:.45em}#build .fitNote,#build #deckDesc{font-size:10px;line-height:1.3}#build .sethead{margin:4px 0}#build #settingsBody .pair button{padding-block:4px}#build .fitFoot button{height:2.32em}#panel .roomMaps button{height:17.5vh}#panel .roomCaption,#panel .netEyebrow,#panel.online label{margin-block:4px}#panel.online #roomForm p{font-size:11px}}@media(prefers-reduced-motion:no-preference){#build button.chosen{animation:arcPick .19s ease-out}@keyframes arcPick{from{translate:0 4px;filter:brightness(1.48)}}}@media(orientation:portrait) and (max-height:700px){#fitting #fitTabs{margin-bottom:.5em}#build #fitTabs button{font-size:13px;line-height:2.5}#build #settingsBody{padding-bottom:0}#build .sethead,#build .sethead:first-child{font-size:12px;margin:4px 0}#build .sethead:first-child{margin-top:0}#build #alias{padding:.14em .5em}#build .fitFoot{margin-top:.4em}#build .fitFoot button{height:2.66em;font-size:14px}#build :is(.pair button,.dyes button,#decks button){padding-block:4px;font-size:12px;min-height:37px;gap:1px}#build .pair button{gap:.28em}#build #gender .helmetArt{width:26px}#build .dyes i{width:17px;height:17px}#build #deckDesc,#build .fitNote{line-height:1.34;margin:6px 0 0;font-size:11px}#build #storageHint{padding:0}}@media(min-width:671px) and (max-width:1000px) and (max-height:560px){body:not(.touch) #charge{left:calc(50% + 15.5vw);width:64px;height:64px}body:not(.touch) #scorebox .stat{font-size:12px;min-width:0;max-width:134px}}#fitting.browsing{background:linear-gradient(99deg,#04142a49,transparent 25%,#04193156 36%,#041930ee 50%,#071d39f9 78%,#06172d),\n linear-gradient(0deg,#011229b0,transparent 29%,transparent 75%,#02132a77)}#fitting.browsing .frontal{top:max(6vh,env(safe-area-inset-top));left:var(--m)}#fitting.browsing #fitTitle{margin:.14em 0 .25em;font-size:clamp(29px,min(4vw,7.3vh),82px)}#fitting.browsing #fitSpin{left:23%;white-space:nowrap}#fitting.browsing #fitTabs,#fitting.browsing #settingsBody{display:none}#fitting.browsing #build{--gap:clamp(5px,min(.73vw,1.24vh),16px);position:absolute;top:max(4.6vh,env(safe-area-inset-top));right:max(4.5vw,env(safe-area-inset-right));bottom:max(4.7vh,env(safe-area-inset-bottom));width:51%;transform:none;max-height:none;min-height:0;padding:0;backdrop-filter:none;-webkit-backdrop-filter:none;gap:var(--gap);font-size:clamp(13px,min(1.21vw,2.15vh),24px)}#gearTools,#wornSlots{display:flex;align-items:flex-start;gap:.42em;pointer-events:auto}#gearTools button,.inspection button{font-size:clamp(12px,1vw,20px);color:#e3f4ff;background:linear-gradient(110deg,#204769eb,#123456ce);box-shadow:inset 0 -2px #91dbfa61;font-weight:700;padding:.7em 1.2em;clip-path:var(--slant);white-space:nowrap}#wornSlots{position:absolute;left:var(--m);top:55%;transform:translateY(-50%);flex-direction:column;gap:clamp(4px,.9vh,13px)}#wornSlots button{width:clamp(38px,min(5.2vw,8.7vh),105px);aspect-ratio:1;position:relative;background:linear-gradient(130deg,#1a4164e3,#09233eda);border:1px solid #b0ddfa50;box-shadow:inset 3px 0 #91c9f4ab;padding:6%}#wornSlots button[aria-pressed=true]{border-color:var(--aqua);background:#146477cf;box-shadow:inset 3px 0 var(--aqua)}.kitArt{display:block;width:100%;height:100%;min-height:0;pointer-events:none;filter:drop-shadow(0 3px 2px #0006)}#rack{display:flex;flex-direction:column;flex:1;min-height:0}#rackTabs{display:flex;gap:.27em;transform:skew(-9deg);margin:0 .28em}#rackTabs button{font-weight:850;flex:1;color:#c5d8ee;background:linear-gradient(120deg,#2a5279ae,#203d60aa);padding:0;height:2.84em;letter-spacing:.06em;white-space:nowrap}#rackTabs [aria-pressed=true]{color:#05233b;background:var(--aqua);box-shadow:inset 0 -3px #30b2c2}.rackBar,.inspection,#gearPages{display:flex;align-items:center}.rackBar{font-size:.88em;gap:1.34em;color:#c7dcf1;height:3.62em;flex-shrink:0}#collectionCount{font-variant-numeric:tabular-nums;letter-spacing:.08em;color:var(--aqua);font-weight:740}#gearPages{margin-left:auto;gap:.75em;height:100%}#gearPages button{font:bold 1.92em/.85 Arial;width:1.4em;color:var(--aqua);padding:0;height:100%}#gearIndex{font:italic 800 1.06em Arial;color:#e2f6ff;letter-spacing:.06em}#gearGrid{flex:1;min-height:0;touch-action:none;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));grid-template-rows:repeat(3,minmax(0,1fr));gap:var(--gap)}#gearGrid .piece{overflow:hidden;isolation:isolate;display:flex;position:relative;flex-direction:column;justify-content:center;align-items:center;padding:.39em .17em .41em;font-size:.9em;min-height:0;min-width:0;background:linear-gradient(125deg,#284969ae,#132f4ce6 76%);border:1px solid #92cfff38;box-shadow:inset 0 -2px #63a7d152;clip-path:polygon(0 0,93% 0,100% 8%,100% 100%,0 100%)}#gearGrid .piece:before{content:'';position:absolute;inset:0;z-index:-1;background:radial-gradient(ellipse at 50% 50%,var(--dye),transparent 74%);opacity:.29}#gearGrid .piece[aria-pressed=true]{background:linear-gradient(130deg,#226375,#103d51);border-color:#6fe1df80;box-shadow:inset 0 -2px var(--aqua)}#gearGrid .piece[aria-pressed=true]:after{content:\"✓\";position:absolute;top:0;right:0;background:var(--lime);font:bold .88em/1.44 Arial;color:#071f33;width:2.25em;padding-left:.16em;clip-path:polygon(20% 0,100% 0,100% 100%,0 100%)}#gearGrid .piece.examined{border-color:var(--aqua);box-shadow:inset 0 0 0 1px var(--aqua),inset 0 -16px 35px #1fffe322}#gearGrid .piece span{line-height:1.42;font-weight:700;letter-spacing:.05em;color:#e3f1ff}#gearGrid .piece[aria-pressed=true] span{color:#b7fff8}#gearGrid .kitArt{flex:1;height:0;width:94%;margin:.08em auto .26em}#gearGrid .piece[data-field=board] .kitArt{width:99%}#gearGrid .piece:focus-visible{outline-offset:-3px}.inspection{gap:.56em;margin-top:var(--gap);min-height:4.2em;background:linear-gradient(98deg,#1742638c,transparent);padding:0 0 0 1em;border-left:3px solid var(--aqua)}#gearInfo{flex:1;min-width:0;line-height:1.4}#gearInfo strong,#gearInfo span{display:block}#gearInfo strong{font-size:1.08em;font-weight:900}#gearInfo span{font-size:.8em;color:#b6d4eb}.inspection button{font-size:.9em;height:2.9em;padding:0 1.24em}#trySet{background:#1f505f;color:var(--aqua);box-shadow:inset 0 -2px #4acecf}#restoreKit:disabled{opacity:.55}#fitting.browsing .fitFoot{margin:0;gap:.64em}#fitting.browsing .fitFoot button{font-size:1.13em;height:2.92em;line-height:1.2;padding:0 1.88em}@media(hover:hover){#gearGrid .piece:hover,.inspection button:enabled:hover,#wornSlots button:hover,#gearTools button:hover,#rackTabs button:not([aria-pressed=true]):hover{background-color:#286d87;border-color:var(--aqua);filter:brightness(1.23)}#gearGrid .kitArt{transition:transform .14s ease-out}#gearGrid .piece:hover .kitArt{transform:translateY(-2%) scale(1.06)}}@media(max-height:600px) and (orientation:landscape){#fitting.browsing #build{--gap:clamp(3px,.95vh,6px);top:max(2.6vh,env(safe-area-inset-top));bottom:max(2.6vh,env(safe-area-inset-bottom));right:max(2.7vw,env(safe-area-inset-right));width:53%;font-size:clamp(11px,3.2vh,14px)}#fitting.browsing .frontal{top:max(4vh,env(safe-area-inset-top))}#fitting.browsing #fitTitle{font-size:clamp(21px,7vh,34px)}#fitting.browsing #fitType{font-size:9px;letter-spacing:1px}#gearTools{flex-direction:column;font-size:10px}#gearTools button{font-size:11px;padding:.47em .9em}#wornSlots{left:auto;right:58%;top:49%;gap:1.1vh}#wornSlots button{width:clamp(32px,10.7vh,53px)}#rackTabs button{height:2.46em}.rackBar{height:2.97em;gap:1.1em}#gearPages{gap:.23em}#gearGrid .piece{padding:.15em .08em .18em;font-size:max(10px,.84em)}#gearGrid .kitArt{margin:0}.inspection{min-height:3.36em;gap:.35em;padding-left:.6em}.inspection button{padding:0 .83em}#gearInfo span{font-size:max(10px,.8em)}#fitting.browsing .fitFoot button{height:2.67em}}@media(max-width:840px) and (orientation:portrait){#fitting.browsing{background:linear-gradient(0deg,#03162b 0%,#051a36 52%,#071b37eb 58%,transparent 69%,transparent 85%,#00132b94)}#fitting.browsing #build{--gap:clamp(4px,1.42vw,11px);left:4%;right:4%;top:39.8%;bottom:max(2vh,env(safe-area-inset-bottom));width:auto;font-size:clamp(12px,min(3.67vw,1.78vh),21px)}#fitting.browsing .frontal{top:max(4.5vh,env(safe-area-inset-top));left:5%}#fitting.browsing #fitType{font-size:clamp(9px,2.3vw,13px);letter-spacing:.08em;gap:.45em}#fitting.browsing #fitType:before{width:1.4em}#fitting.browsing #fitTitle{font-size:clamp(21px,6.4vw,38px);margin:.25em 0 .47em}#gearTools{flex-direction:column;font-size:11px;gap:.54em}#gearTools button{font-size:clamp(11px,2.94vw,17px);padding:.72em .9em}#wornSlots{top:20%;left:auto;right:4%;gap:clamp(3px,.65vh,7px)}#wornSlots button{width:clamp(34px,min(11.8vw,6.2vh),68px)}#rackTabs button{height:2.76em}.rackBar{height:3.27em;gap:1em}#gearPages{gap:.26em}#gearPages button{width:1.48em}#gearGrid .piece{font-size:clamp(10px,2.84vw,15px);padding:.24em .1em .23em}#gearGrid .kitArt{margin:.07em 0 .09em}#gearGrid .piece[aria-pressed=true]:after{font-size:.81em;width:1.95em}.inspection{padding-left:.6em;min-height:3.75em;gap:.36em}.inspection button{padding:0 .84em}#gearInfo span{font-size:max(.79em,10px)}#fitting.browsing .fitFoot button{height:2.94em}#fitting:not(.browsing) #build .fitFoot button{padding-inline:.85em}}@media(max-height:685px) and (orientation:portrait){#fitting.browsing #build{top:38%;bottom:max(1.5vh,env(safe-area-inset-bottom));--gap:4px}.inspection{min-height:3.36em}#rackTabs button{height:2.53em}.rackBar{height:2.9em}#gearGrid .kitArt{margin:0}#fitting.browsing .fitFoot button{height:2.6em}}#swapShop{color:#ffe592;background:linear-gradient(110deg,#584526de,#463b29bb);box-shadow:inset 0 -2px #f4c55b;clip-path:var(--slant)}#swapShop{height:2.32em;padding:0 1.19em;font-size:1em;white-space:nowrap}#gearGrid[data-rows=\"1\"]{grid-template-rows:minmax(0,1fr)}#gearGrid[data-rows=\"2\"]{grid-template-rows:repeat(2,minmax(0,1fr))}#gearGrid[data-rows=\"1\"]:not([data-size=\"0\"]){grid-template-columns:repeat(3,minmax(0,1fr));align-content:center}#gearGrid[data-rows=\"1\"]:is([data-size=\"4\"],[data-size=\"5\"]){grid-template-columns:repeat(5,minmax(0,1fr))}#gearGrid[data-rows=\"1\"] .piece{height:auto;aspect-ratio:.96;max-height:90%;align-self:center;width:100%}#gearGrid[data-rows=\"1\"] .kitArt,#gearGrid[data-rows=\"2\"] .kitArt{flex:0 1 auto;height:auto;max-height:80%}#gearGrid[data-rows=\"1\"] .piece span{margin-top:.7em}.emptyGear{grid-column:1/-1;display:grid;justify-items:center;align-self:center;text-align:center;color:#bbd6ea;font-weight:700;line-height:2}.emptyGear svg{width:3.8em;height:3.8em;opacity:.62;margin-bottom:.42em}.emptyGear strong{font-size:1.15em;color:white}.emptyGear span{font-size:.92em;font-weight:500}#wornSlots button{color:#bee2fd;font-size:clamp(10px,1vw,16px);white-space:nowrap}#gearTools [aria-pressed=true]{color:var(--aqua)}#fitting.browsing #fitType{letter-spacing:.08em}@media(max-height:600px) and (orientation:landscape){#gearTools button{padding:.45em .8em}#gearTools{gap:.3em}#rackTabs{gap:.19em}.rackBar{gap:.57em}#collectionCount{letter-spacing:0}#gearIndex{font-size:1em}#swapShop{padding:0 .91em;clip-path:polygon(6px 0,100% 0,calc(100% - 6px) 100%,0 100%)}}@media(max-width:840px) and (orientation:portrait){#rackTabs{gap:.19em}#rackTabs button{font-size:.94em;letter-spacing:0}.rackBar{gap:.64em;font-size:.83em}#collectionCount{letter-spacing:0}#swapShop{padding:0 1em;clip-path:polygon(6px 0,100% 0,calc(100% - 6px) 100%,0 100%)}#gearPages{gap:.1em}#gearPages button{width:1.22em}#fitting.browsing #fitType{letter-spacing:0}#fitting.browsing #fitType:before{display:none}#gearInfo strong{font-size:1em}}@media(max-width:355px) and (orientation:portrait),(max-width:625px) and (orientation:landscape){#gearIndex{font-size:.92em;letter-spacing:0}.rackBar{gap:.45em}#gearPages button{width:1.1em}#gearPages{gap:0}#gearTools button{padding:.56em .69em}#fitting.browsing #fitType{font-size:8px}}#gearGrid[data-size=\"6\"]{grid-template-columns:repeat(3,minmax(0,1fr))}#gearGrid:is([data-size=\"7\"],[data-size=\"8\"]){grid-template-columns:repeat(4,minmax(0,1fr))}#gearGrid[data-size=\"6\"] .kitArt{max-width:77%}#fitting:not(.browsing) #build{font-size:clamp(14px,min(1.25vw,2.3vh),22px);backdrop-filter:none}#fitting:not(.browsing) #fitTabs{margin-bottom:1em}#fitting:not(.browsing) #build .sethead{margin:.8em 0 .38em;line-height:1.28}#build #riderChoices .sethead:first-child{margin-top:0}#fitting:not(.browsing) #build .pair button{min-height:3.2em;padding:.38em .2em}#build #alias{width:71%;padding:.52em .8em;font-size:max(16px,1em)}#build #disciplines button:before{display:none}#fitting #build #disciplines button{gap:4%;padding:.36em .25em;min-height:4.5em}#build #disciplines button>svg:first-child{width:37%;max-height:4.45em;filter:drop-shadow(0 .23em .16em #03132672)}#build #disciplines button span{display:grid;text-align:left;gap:.2em;line-height:1.2;font-size:1.22em;font-weight:900}#build #disciplines small{font:italic 800 max(9px,.55em) Arial;letter-spacing:.055em;color:var(--aqua)}#build [data-sport]{cursor:default;opacity:1}#build #disciplines [data-sport=ski]{background:linear-gradient(115deg,#1d3a59 10%,#142d49f7 72%,#10274188 72%),repeating-linear-gradient(115deg,#335172 0 2px,#16304b 2px 6px);color:#d0dfef;cursor:not-allowed}#build #disciplines [data-sport=ski] small{color:#ffe093;font-weight:800;line-height:1.25;letter-spacing:.08em;font-family:inherit;font-size:max(11px,.66em);font-style:normal}#build .skiLock,.identityLock svg{width:1em;height:1.1em;fill:none;stroke:currentColor;stroke-width:2;stroke-linejoin:round;flex:none}#build .skiLock{position:absolute;right:.82em;top:.56em;color:#9bb1c6;font-size:.85em}.identityLock{display:flex;align-items:center;gap:.5em;font-weight:650;font-size:max(12px,.85em);line-height:1.4;color:#bfd6e9;margin:1em 0 .15em}.identityLock svg{color:#ffdf87}#fitting:not(.browsing) #build .fitFoot{margin-top:.85em;gap:.6em}#riderIdentity{position:relative;isolation:isolate;padding:1.12em 1.55em 1.25em;overflow:hidden;clip-path:polygon(0 0,calc(100% - 1.4em) 0,100% 1.4em,100% 100%,1.2em 100%,0 calc(100% - 1.2em));background:linear-gradient(110deg,#1a5a74,#10385d 57%,#1b4c72);box-shadow:inset 0 .15em var(--aqua)}#riderIdentity:before{content:'';position:absolute;inset:0;z-index:-1;background:repeating-linear-gradient(118deg,transparent 0 1em,#a6f3ff16 1em 1.08em),linear-gradient(118deg,transparent 65%,#65e6ed18 65% 72%,transparent 72% 75%,#65e6ed14 75% 78%,transparent 78%);mask-image:linear-gradient(90deg,transparent 12%,black)}.identityStripe,.identityMeta{display:flex;align-items:center}.identityStripe{font:italic 900 max(11px,.8em)/1 Arial;color:var(--aqua);letter-spacing:.15em;gap:.55em}.identityStripe svg{height:1.55em;width:2.1em;fill:currentColor}.identityStripe i{flex:1;height:1px;background:#a0f6ff55;margin:0 .4em}#idName{display:block;font-size:1.52em;font-style:italic;font-weight:950;line-height:1.27;margin:.45em 0;overflow-wrap:anywhere}.identityMeta{font-size:.94em;font-weight:700;gap:.84em;color:#d5eafb}.identityMeta>*+*{border-left:1px solid #7ecde177;padding-left:.84em}#fitting.checking #build #settingsBody{display:flex;flex-direction:column}#fitting.checking .fitGroup{margin:auto 0}#fitting.checking #riderIdentity{padding:1.7em 1.8em 2em}#fitting.checking #idName{font-size:2.45em;margin:.65em 0 .48em}#fitting.checking .identityLock{color:#ffe39a;font-size:max(13px,.94em)}@media(orientation:portrait) and (max-width:1000px){#fitting:not(.browsing) #build{font-size:clamp(13px,3.6vw,20px)}#fitting:not(.browsing) #build .sethead{margin:.52em 0 .25em}#fitting:not(.browsing) #fitTabs{margin-bottom:.7em}#build #alias{padding:.35em .6em}#build .identityLock{margin-top:.7em}#fitting:not(.browsing) #build .fitFoot button{padding-inline:.75em;white-space:nowrap}}@media(orientation:landscape) and (max-height:620px),(orientation:portrait) and (max-height:810px){#fitting:not(.browsing) #fitTabs{margin-bottom:.55em}#riderChoices,#riderOptions{display:grid;grid-template-columns:4.9em minmax(0,1fr);align-items:center;row-gap:.47em}#riderChoices .sethead:first-child{grid-column:1/-1}#riderOptions{margin-top:.47em}#fitting:not(.browsing) #build .sethead{margin:0;font-size:13px}#riderOptions .pair i,#stanceNote{display:none}#fitting:not(.browsing) #build .pair button{min-height:3.1em;padding:.24em .15em;gap:.22em}#fitting #build #disciplines button{min-height:3.84em;padding:.16em}#build #disciplines button span{font-size:1.04em}#build .skiLock{font-size:.72em;right:.78em;top:.48em}#build #riderIdentity{padding:.75em 1.1em}#idName{margin:.22em 0}#build .identityLock{margin-top:.55em}#fitting:not(.browsing) #build .fitFoot{margin-top:.5em}#fitting:not(.browsing) #build .fitFoot button{padding-inline:.76em;white-space:nowrap}}@media(orientation:landscape) and (max-width:700px),(orientation:portrait) and (max-width:365px){#fitting:not(.browsing) #build{font-size:12px}#build #disciplines [data-sport=snowboard] small{display:none}#build #disciplines .skiLock,#build #stance button:before{display:none}#build #gender .helmetArt{width:1.6em;margin:0}#build #riderOptions button,#build #gender button{font-size:12px}#riderChoices,#riderOptions{grid-template-columns:4.65em minmax(0,1fr)}#riderOptions .pair,#riderChoices .pair{gap:3px}#fitting:not(.browsing) #build .fitFoot button{font-size:13px;padding-inline:.68em}}";
const shopSkin=document.createElement('link');shopSkin.rel='stylesheet';shopSkin.fetchPriority='low';shopSkin.href="static/shop.css?v=961faceb406e59";shopSkin.onerror=()=>{shopSkin.onerror=null;shopSkin.href+='&retry=1'};document.head.appendChild(shopSkin);
document.head.appendChild(document.createElement('style')).textContent="\n#trailMap{--inset:max(4.3vw,env(safe-area-inset-left),env(safe-area-inset-right));--floor:max(5.6vh,env(safe-area-inset-bottom));border:0;margin:0;padding:0;width:100%;max-width:none;height:100%;max-height:none;max-block-size:none;background:#07172a;color:#f5fbff;overflow:hidden}#trailMap:not([open]){display:none}#trailMap::backdrop{background:#07172a}.atlasWorld,#atlasPan,#atlasArt,#atlasPins,.atlasWorld:after{position:absolute;inset:0;width:100%;height:100%}.atlasWorld{isolation:isolate;overflow:hidden}#atlasPan{background-position:center;background-size:100% 100%;transform:scale(1.045);transition:transform-origin .66s cubic-bezier(.24,.84,.3,1);isolation:isolate}#atlasPan:before,.atlasWorld:after{content:\"\";position:absolute;inset:0;pointer-events:none}#atlasPan:before{background:linear-gradient(180deg,#10318308,#06193630 47%,transparent 74%)}.atlasWorld:after{background:linear-gradient(0deg,#010d20f7,rgba(2,16,39,.74) 13%,transparent 35%),linear-gradient(110deg,#03132995,transparent 25%,transparent 72%,#02153370),linear-gradient(180deg,#00143278,transparent 19%);z-index:1}#atlasArt{overflow:visible;fill:none;stroke-linecap:round;stroke-linejoin:round;pointer-events:none}#atlasArt path{vector-effect:non-scaling-stroke}#atlasArt .hit{stroke:transparent;stroke-width:20;pointer-events:stroke;cursor:pointer}#atlasArt .bed{stroke:#0c203ac9;stroke-width:4.6}#atlasArt .line{stroke:var(--trail);stroke-width:2.5}#atlasArt .locked:not(.lit) .line{stroke-dasharray:2 6;opacity:.92}#atlasArt .locked:not(.lit) .bed{stroke:#06173b6e;stroke-width:3.5}#atlasArt .lit .bed{stroke:#0a213e;stroke-width:7.8}#atlasArt .lit .line{stroke:var(--lime);stroke-width:4.8;filter:drop-shadow(0 0 5px #ccff67)}#atlasArt .sparkle{display:none}#atlasArt .lit .sparkle{display:block;stroke:#fff;stroke-width:3.5;stroke-dasharray:7 93;animation:raceDown 2.15s linear infinite}@keyframes raceDown{from{stroke-dashoffset:7}to{stroke-dashoffset:-93}}#atlasPins{pointer-events:none}#atlasPins button{font:850 clamp(12px,min(1.24vw,2.5vh),22px)/1.22 'PingFang SC','Microsoft YaHei',sans-serif;display:grid;place-items:center;position:absolute;transform:translate(-50%,-50%);min-height:43px;padding:0;white-space:nowrap;pointer-events:auto;filter:drop-shadow(0 3px 4px #0615346b)}#atlasPins span{display:flex;align-items:center;gap:.44em;background:linear-gradient(105deg,#031833ee,#0d223fcf);padding:.51em .88em .51em .83em;clip-path:polygon(.46em 0,100% 0,calc(100% - .46em) 100%,0 100%);transition:transform .17s;box-shadow:inset 0 1px #ecffff56}#atlasPins button b{color:var(--trail);font-size:.83em}#atlasPins button i{height:.42em;width:.42em;position:absolute;top:calc(50% + 1.35em);border-radius:50%;background:var(--trail);box-shadow:0 0 0 2px #132944,0 0 .36em var(--trail)}#atlasPins .iconArt{width:.92em;height:.92em;color:#cbd8ec}#atlasPins button[aria-pressed=true]{z-index:1}#atlasPins button[aria-pressed=true] span{background:var(--lime);box-shadow:inset 0 2px #ffffdb;transform:scale(1.16);color:#0b253b;font-style:italic}#atlasPins button[aria-pressed=true] b,#atlasPins button[aria-pressed=true] .iconArt{color:inherit}#atlasPins button[aria-pressed=true] i{background:var(--lime);top:calc(50% + 1.65em);box-shadow:0 0 0 2px #0d2d44,0 0 .55em var(--lime)}#atlasPins button[aria-pressed=true] i:after{content:\"\";position:absolute;inset:-.42em;border:1.5px solid var(--lime);border-radius:50%;animation:routePulse 1.75s ease-out infinite}@keyframes routePulse{from{opacity:1;transform:scale(.55)}to{opacity:0;transform:scale(1.7)}}@media(hover:hover){#atlasPins button[aria-pressed=false]:hover span{transform:scale(1.1);background:#042544;color:var(--trail)}#trailMap .atlasActions button:not(:disabled):hover,#atlasClose:hover{filter:brightness(1.2)}}.atlasHead,.atlasPassport,.atlasLegend,.atlasData,.atlasLaunch,#flightHUD{position:absolute;z-index:2;text-shadow:0 2px 8px #00102d;white-space:nowrap}.atlasHead,.atlasPassport{top:max(3.8vh,env(safe-area-inset-top))}.atlasHead{left:var(--inset);display:flex;align-items:center;gap:1em}.atlasHead h2{margin:0;font-size:clamp(18px,min(2.24vw,4.2vh),38px);font-weight:950;letter-spacing:.035em;font-style:italic}#atlasClose{display:grid;place-items:center;background:#081c3aba;width:clamp(45px,4.6vw,75px);height:clamp(42px,3.8vw,63px);clip-path:var(--slant);padding:0}.atlasPassport{right:var(--inset);display:grid;justify-items:end;gap:.42em;font:italic 800 clamp(13px,1.3vw,21px)/1.2 Arial,sans-serif}#atlasSeals{display:flex;gap:3px;transform:skewX(-19deg)}#atlasSeals i{width:1em;height:.28em;background:#cfe6ff50}#atlasSeals .earned{background:var(--lime);box-shadow:0 0 .44em #d9ff77b0}.atlasLegend{right:var(--inset);top:calc(max(3.8vh,env(safe-area-inset-top)) + 3.2em);font-size:clamp(12px,1.06vw,18px);display:flex;gap:1.15em;font-weight:750;line-height:1.8;color:#fcffff;text-shadow:0 1px 4px #00142e,0 0 10px #00142e}.atlasLegend span:first-letter{color:#74ffcf}.atlasLegend span:nth-child(2):first-letter{color:#69d7ff}.atlasLegend span:nth-child(3):first-letter{color:#ffae5b}.atlasLegend span:nth-child(4):first-letter{color:#d9acff}.atlasData{left:var(--inset);bottom:var(--floor);pointer-events:none}#atlasGrade{display:flex;gap:1em;align-items:center;width:max-content;font-size:clamp(12px,min(1.2vw,2.3vh),20px);font-weight:750;letter-spacing:.08em}#atlasGrade b{color:var(--trail);font-style:italic}#atlasGrade span{border-left:1px solid #e2efff77;padding-left:1em;line-height:1}.atlasTitle{display:flex;align-items:center;gap:1.8vw;margin:.35em 0 .98em}#atlasName{margin:0;line-height:1.22;font-size:clamp(32px,min(5.5vw,8.6vh),95px);font-weight:1000;font-style:italic;letter-spacing:.045em;text-shadow:0 .045em #144776,0 4px 18px #0010249e}#atlasProfile{color:var(--trail);width:min(11.5vw,20vh);filter:drop-shadow(0 1px 3px #042042)}#atlasProfile svg{display:block;width:100%;overflow:visible}#atlasMeta{display:flex;align-items:end;font-size:clamp(11px,min(1.1vw,2.1vh),18px);font-weight:650;color:#c1daef;gap:1.8vw;line-height:1.1}#atlasMeta b{display:block;color:#fff;margin-top:.24em;font:italic 850 1.68em/1 Arial,sans-serif}#atlasMeta em{margin-left:.16em;font-size:.71em;color:#d0e4f5}.atlasLaunch{right:var(--inset);bottom:var(--floor);text-align:right}#atlasRecord{font-size:clamp(12px,min(1.18vw,2.15vh),19px);color:#e0f6ff;font-weight:740;margin:0 .65em .88em 0}.atlasActions{display:flex;align-items:center;gap:.38em}.atlasActions button{clip-path:var(--slant);font-weight:850;display:flex;justify-content:center;align-items:center;gap:.43em;font-size:clamp(13px,min(1.24vw,2.35vh),22px);height:clamp(44px,6.6vh,84px);min-width:6em;padding:0 1.3em;background:linear-gradient(112deg,#2c5477d1,#0b2947c9);box-shadow:inset 0 1px #bbd9fc82;font-style:italic}#atlasWatch svg{width:1.25em;height:1.25em;stroke:var(--sea);fill:none;stroke-width:2}#atlasGo{min-width:9.3em;gap:1.08em;background:linear-gradient(112deg,#f4ff82,#c6ff38);color:#07213b;height:clamp(50px,8.3vh,100px);font-size:clamp(18px,min(2vw,3.6vh),36px);font-weight:1000;box-shadow:inset 0 -4px #90bf34,inset 0 2px #ffffc0}#atlasGo svg{width:1.14em;height:1.14em}#atlasGo:disabled{color:#e6f2ff;background:linear-gradient(110deg,#355575,#192e4c);box-shadow:inset 0 2px #b2cee680,inset 0 -4px #04132b91;gap:.4em;cursor:default}body.scouting>:not(#trailMap):not(#viewport):not(#boot){visibility:hidden}body.scouting #trailMap,body.scouting #trailMap::backdrop{background:transparent}body.scouting .atlasWorld>:not(.atlasHead):not(#flightHUD){display:none}body.scouting .atlasWorld:after{background:linear-gradient(0deg,#020f29b8,transparent 23%,transparent 80%,#05193984)}#flightHUD{left:var(--inset);right:var(--inset);bottom:max(2vh,env(safe-area-inset-bottom));font-size:clamp(15px,1.6vw,27px)}#flightHUD>div{display:flex;justify-content:space-between;font-weight:900;font-style:italic}#flightBar{appearance:none;-webkit-appearance:none;display:block;height:44px;width:100%;margin:0;cursor:ew-resize;touch-action:none;background:linear-gradient(to right,var(--lime) var(--at,0%),#c5e1ec84 var(--at,0%)) center/100% 5px no-repeat}#flightBar::-webkit-slider-thumb{appearance:none;width:17px;height:17px;border:3px solid white;transform:rotate(45deg);background:#133659}@media (max-width:1000px),(max-height:540px){#trailMap{--floor:max(4.2vh,env(safe-area-inset-bottom));--inset:max(3.4vw,env(safe-area-inset-left),env(safe-area-inset-right))}.atlasHead,.atlasPassport{top:max(2.4vh,env(safe-area-inset-top))}.atlasHead{gap:.45em}.atlasLegend{font-size:11px;gap:.75em;top:calc(max(2.4vh,env(safe-area-inset-top)) + 2.8em)}.atlasTitle{margin:.22em 0 .56em}.atlasActions{gap:2px}.atlasActions button{padding:0 1em;font-size:12px}#atlasGo{min-width:8.3em;gap:.65em;font-size:17px}#atlasMeta{gap:1.5vw}#atlasMeta b{font-size:1.43em}#atlasRecord{margin-bottom:.4em}}@media (min-aspect-ratio:9/10) and (max-width:735px),(max-height:365px) and (orientation:landscape){#atlasPins button{font-size:11px;min-height:40px}.atlasHead{top:max(2px,env(safe-area-inset-top))}.atlasHead h2{font-size:16px}#atlasMeta{font-size:10px;gap:1.45vw}#atlasMeta b{font-size:1.28em}#atlasName{font-size:27px}.atlasTitle{margin:2px 0 6px}#atlasGrade{font-size:11px}#atlasRecord{display:none}.atlasActions{display:grid;grid-template-columns:auto auto;justify-items:stretch;gap:0}.atlasActions button{min-width:0;height:39px;padding:0 1em}#atlasGo{min-width:9em;grid-column:1/-1;height:41px;font-size:16px}#atlasWatch:has(+[hidden]){grid-column:1/-1}.atlasLegend{font-size:10px;gap:.55em;top:calc(max(2.4vh,env(safe-area-inset-top)) + 2.6em)}.atlasPassport{top:max(1.7vh,env(safe-area-inset-top))}}@media(max-aspect-ratio:9/10){#trailMap{--floor:max(4.7vh,env(safe-area-inset-bottom));--inset:max(5vw,env(safe-area-inset-left),env(safe-area-inset-right))}.atlasHead,.atlasPassport{top:max(3.7vh,env(safe-area-inset-top))}.atlasPassport{font-size:clamp(12px,2.5vw,18px);margin-top:5px}.atlasLegend{top:max(12vh,calc(env(safe-area-inset-top) + 54px));right:50%;transform:translateX(50%);gap:2.8vw;font-size:clamp(11px,3.1vw,18px)}.atlasHead h2{font-size:clamp(17px,4vw,30px)}#atlasPins button{font-size:clamp(11px,3.1vw,20px)}#atlasPins span{gap:.34em;padding:.5em .68em}#atlasPan{transform:scale(1.02)}.atlasData{bottom:calc(var(--floor) + clamp(48px,7.6vh,82px) + 2.8vh);right:var(--inset)}.atlasLaunch{left:var(--inset);right:var(--inset)}.atlasActions{gap:2px;display:flex}.atlasActions button{font-size:clamp(12px,3.3vw,22px);height:clamp(44px,6.3vh,74px);padding:0 .8em;min-width:0;flex:auto}#atlasWatch{flex:0 1 23%}#atlasGo{height:clamp(48px,7.6vh,82px);font-size:clamp(16px,4.5vw,30px);gap:.4em;min-width:0;flex:1 1 45%}#atlasRecord{position:absolute;bottom:calc(100% + 2.8vh + clamp(45px,7.9vh,94px));right:0;font-size:clamp(11px,2.7vw,17px);margin:0}#atlasName{font-size:clamp(32px,8vw,64px)}#atlasProfile{width:19vw;margin-left:.4em}#atlasGrade{font-size:clamp(12px,3.35vw,19px)}#atlasMeta{justify-content:space-between;gap:0;font-size:clamp(10px,2.8vw,18px)}#atlasMeta b{font-size:1.5em}.atlasTitle{margin:.18em 0 1.5vh}}@media(max-width:370px) and (orientation:portrait){#atlasRecord{display:none}#atlasMeta b{font-size:1.4em}#atlasName{font-size:29px}}@media (max-width:625px) and (min-aspect-ratio:9/10){.atlasLegend{right:var(--inset);top:calc(max(2vh,env(safe-area-inset-top)) + 3.2em);display:grid;grid-template-columns:1fr 1fr;gap:0 .7em;line-height:1.5}}@media(prefers-reduced-motion:reduce){#atlasPan,#atlasPins span{transition:none}#atlasArt .lit .sparkle,#atlasPins button[aria-pressed=true] i:after{animation:none}}#panel .roomMaps.guestMap{grid-template-columns:1fr}#panel .roomMaps:not(.guestMap):has(button:nth-child(2):last-child){grid-template-columns:1.4fr 1fr}#panel .roomMaps .allTrails{font-size:14px}#panel .roomMaps .allTrails{justify-content:flex-end;background:linear-gradient(125deg,#235074,#0a203c);color:#a7fff0}#panel .roomMaps .allTrails .iconArt{position:absolute;inset:auto -3% 0 auto;width:75%;height:90%;color:#63dce848;z-index:-1}#panel .roomMaps .allTrails strong{font-size:1.14em;font-style:italic}#panel .passStats{display:grid;grid-template-columns:repeat(4,1fr);row-gap:8px}#panel .passStats div:nth-child(-n+2) b{color:var(--aqua)}@media(max-width:690px){#panel .passStats{grid-template-columns:repeat(3,1fr)}#panel .roomMaps strong{font-size:13px}#panel .roomMaps small{font-size:9px;letter-spacing:0}}#gateCue.outer{color:#f2caff;background:#341858e8}#trailBrief{color:#f5fbff;background:transparent;border:0;outline:0;padding:0;overflow:auto;font-size:clamp(14px,min(1.42vw,2.68vh),25px);width:min(92vw,26em);max-width:none;margin:auto max(4.6vw,env(safe-area-inset-right)) auto auto;max-height:94vh}#trailBrief::backdrop{background:linear-gradient(100deg,#03142e21,#03142e96 50%,#041832eb)}.briefRail{background:linear-gradient(110deg,#0c3c61ed,#051831f7 84%);padding:1.7em 1.6em;position:relative;clip-path:polygon(0 0,calc(100% - 1.4em) 0,100% 1.4em,100% 100%,1.4em 100%,0 calc(100% - 1.4em));box-shadow:inset 0 .19em var(--aqua)}#briefClose{position:absolute;right:1em;top:1.06em;display:grid;place-items:center;width:3em;height:2.75em;clip-path:var(--slant);background:#24547aa1}#briefKicker{color:var(--aqua);font-size:.8em;font-weight:900;letter-spacing:.08em;font-style:italic}#briefHeading{font-size:2.5em;font-weight:950;font-style:italic;margin:.16em 0 .45em;line-height:1.21}#briefStory{margin:-.4em 0 1em;color:#cfdfed;font-size:.9em;line-height:1.55}#briefRoutes{display:grid;gap:.42em}.briefRow{display:flex;align-items:center;gap:1em;min-height:3.36em;clip-path:var(--slant);background:linear-gradient(112deg,#255374dc,#143553bc);padding:0 1.25em;text-align:left;font-weight:850}.briefRow strong,.briefRow b{color:var(--aqua);font:italic 950 1.24em Arial}.briefRow b{font-size:1.7em}.briefRow small{margin-left:auto;font-size:.8em;color:#ccdeef}.briefRow.achieved :is(strong,small){color:#ffe171}#briefPlay{display:block;width:100%;margin:1em 0 0;min-height:3em;clip-path:var(--slant);font:italic 950 1.16em sans-serif;color:#081e2e;box-shadow:inset 0 -.16em #97c440;background:linear-gradient(114deg,#effe85,var(--lime))}#trailBrief button:focus-visible,#trailBrief button:hover{box-shadow:inset .4em 0 var(--aqua);filter:brightness(1.25)}@media (max-aspect-ratio:9/10){#trailBrief{margin:auto auto max(3.2vh,env(safe-area-inset-bottom));width:92vw;font-size:clamp(13px,3.95vw,23px)}#trailBrief::backdrop{background:linear-gradient(#04183236,#041832d9)}}@media (max-height:480px){#trailBrief{font-size:clamp(12px,3.5vh,15px);width:min(54vw,27em)}.briefRail{padding:1.1em 1.25em}#briefHeading{font-size:2em;margin-bottom:.38em}.briefRow{min-height:2.94em}#briefPlay{margin-top:.55em}}@media(prefers-reduced-motion:no-preference){#trailBrief[open] .briefRail{animation:rowIn .19s ease-out}}#mountainNav{position:absolute;z-index:3;top:max(1.7vh,env(safe-area-inset-top));left:50%;translate:-50%;width:min(42vw,528px);font-size:clamp(12px,1.12vw,18px);background:linear-gradient(118deg,#00162cc9,#122b4fd9);clip-path:polygon(3% 0,100% 0,97% 100%,0 100%);padding:0 1%;text-shadow:0 2px 3px #031e34}#mountainNav div{display:grid;grid-template-columns:repeat(4,1fr)}#mountainNav button{position:relative;background:none;color:#daf2ff;font-weight:850;white-space:nowrap;line-height:1.15;padding:0;min-height:clamp(32px,4.3vh,48px);font-style:italic}#mountainNav svg.iconArt{position:static;display:inline-block;vertical-align:baseline;height:.84em;width:.84em;opacity:.72;margin-left:.19em}#basinTabs button{letter-spacing:.24em}#basinTabs button[aria-pressed=true]{color:#06223f;background:var(--lime);clip-path:polygon(7% 0,100% 0,93% 100%,0 100%)}#peakTabs{border-top:1px solid #a2ccef52;font-size:.9em}#peakTabs button[aria-pressed=true]{color:#79fff7;box-shadow:inset 0 -3px #72faea;background:linear-gradient(0deg,#29dec739,transparent)}#mountainNav button:focus-visible{outline:2px solid white;outline-offset:-3px}@media(max-aspect-ratio:9/10){#mountainNav{top:max(10.3vh,calc(env(safe-area-inset-top) + 58px));width:min(94vw,520px);font-size:clamp(13px,3.65vw,21px);padding-inline:2vw}#mountainNav button{min-height:clamp(32px,4.7vh,49px)}#trailMap .atlasLegend{display:none}}@media(min-aspect-ratio:9/10) and (max-height:560px){#mountainNav{width:42vw;top:max(3px,env(safe-area-inset-top));font-size:11px}#mountainNav button{min-height:27px}.atlasHead h2{font-size:clamp(12px,1.85vw,17px)}#trailMap .atlasLegend{display:none}}#atlasPins .airPin{font-size:.84em;color:#ffda65;font-style:normal}#atlasPins [aria-pressed=true] .airPin{color:inherit}#atlasArt line,#atlasArt circle{pointer-events:none;vector-effect:non-scaling-stroke}#atlasArt line{stroke:#f3fbffca;stroke-width:1.3;filter:drop-shadow(0 1px 1px #03132f)}#atlasArt circle{fill:var(--trail);stroke:#081831;stroke-width:1.6}#atlasArt .lit line{stroke:var(--lime);stroke-width:2}#atlasArt .lit circle{fill:var(--lime)}#atlasPins button i{display:none}@media(max-aspect-ratio:9/10){#atlasPan{top:19%;height:53%;mask-image:linear-gradient(transparent,black 10%,black 88%,transparent)}#atlasPins button{font-size:clamp(10px,2.85vw,17px)}#atlasGrade span{font-size:.91em}}#plazaCurrency,body.inHub #logo,body.inHub #help{display:none}body.inHub{--pl: max(env(safe-area-inset-left),3.6vw);--pr:max(env(safe-area-inset-right),3.6vw);--pt:max(env(safe-area-inset-top),4.2vh);--pb:max(env(safe-area-inset-bottom),4.8vh)}body.inHub #viewport{cursor:grab}body.inHub #viewport:active{cursor:grabbing}#hub{--teal:#69ffed;--ink:#091937;--shade:#091a3fe8;background:linear-gradient(90deg,#020e2d97,transparent 21%,transparent 60%,#021538ab),\n  linear-gradient(0deg,#05194280,transparent 30%,transparent 79%,#010e2e77);text-shadow:0 .1em .35em #001438}#hub button{pointer-events:auto;display:flex;align-items:center;position:relative;padding:0;white-space:nowrap;line-height:1.2;text-shadow:inherit;transition:translate .18s,scale .15s,color .15s,filter .2s}#hub button:active{scale:.96;transform:none}#hub button:focus-visible{outline-color:var(--teal)}body.inHub #hud header{justify-content:flex-end;inset:var(--pt) var(--pr) auto auto}body.inHub #hud nav{display:flex;align-items:center;gap:clamp(5px,.9vw,16px)}body.inHub #hud nav button{border:0;border-radius:0;background:none;width:clamp(38px,3.6vw,58px);height:clamp(40px,3.6vw,58px);backdrop-filter:none;filter:drop-shadow(0 2px 3px #001335a8)}body.inHub #hud nav button svg{width:57%;height:57%;stroke-width:2}body.inHub #hud nav button:hover{color:var(--sea)}body.inHub #plazaCurrency{display:flex;align-items:center;gap:.6em;padding-right:1.55em;color:#fff;font:italic 900 clamp(16px,1.5vw,28px)/1 Arial;text-shadow:0 .1em .4em #00133f;border-right:1px solid #bfdcff63}body.inHub #hud #plazaCurrency svg{width:1.38em;height:1.38em;filter:drop-shadow(0 1px 3px #00064580)}#hub #achieve{position:absolute;top:var(--pt);left:var(--pl);gap:.84em;font-size:clamp(13px,min(1.35vw,2.3vh),24px)}#portraitBadge{width:4.3em;aspect-ratio:1;position:relative;display:block;flex:none;background:linear-gradient(150deg,#fcffff,#63fce8 58%,#2588d7);clip-path:polygon(25% 0,100% 0,100% 75%,75% 100%,0 100%,0 25%)}#portraitBadge :is(svg,canvas){display:block;width:92%;margin:4%;clip-path:inherit;background:linear-gradient(130deg,#152747,#368aac)}.cardInfo{display:flex;flex-direction:column;width:11.2em;gap:.37em}.plazaName,.plazaLevel{display:flex;align-items:center;justify-content:space-between;gap:.35em}#nickname{font-size:1.34em;letter-spacing:.04em;overflow:hidden;text-overflow:ellipsis;font-weight:950}#medal{font:italic 950 .91em/1.3 Arial;color:var(--ink);text-shadow:none;padding:0 .65em;background:var(--teal);clip-path:polygon(9% 0,100% 0,91% 100%,0 100%)}.xpTrack{height:3px;display:block;background:#baccee59;transform:skew(-16deg)}#levelProgress{background:var(--teal);height:100%;display:block;box-shadow:0 0 10px #77edff6e}.plazaLevel{font-size:.82em;font-weight:750;color:#c7f9ff}#experience{font:italic 700 .91em/1 Arial;color:#e0efff}#plazaStage{position:absolute;left:40%;width:min(46vw,78vh);height:71%;bottom:16%;transform:translateX(-50%);}#plazaStage svg{position:absolute;top:101%;width:100%;left:0;color:#e8fcffb8;filter:drop-shadow(0 1px 3px #003177)}#plazaSign{position:absolute;bottom:var(--pb);left:var(--pl);display:flex;align-items:center;gap:.5em;font-size:clamp(13px,1.4vw,24px);transform:skewX(-10deg);white-space:nowrap}#plazaSign svg{width:2.05em;transform:skewX(10deg)}#plazaSign b{font-size:1.36em;font-weight:950;letter-spacing:.03em}#plazaSign em{font:950 .77em/1 Arial;letter-spacing:.1em}#hubRecord{font-size:.72em;color:#e2f6ff;font-weight:650;border-left:1px solid #cde6ff80;margin-left:.6em;padding-left:1.25em}#plazaTools{position:absolute;left:var(--pl);top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:clamp(4px,1.7vh,28px);font-size:clamp(12px,min(1.19vw,2.03vh),22px)}#plazaTools button{flex-direction:column;justify-content:center;gap:.35em;width:5.4em;min-height:4.7em;font-weight:800;letter-spacing:.05em;text-shadow:0 .08em .15em #00153c,0 .1em .5em #00153c}#plazaTools svg,.plazaMode svg{stroke:currentColor;fill:none;stroke-width:3;stroke-linecap:round;stroke-linejoin:round;width:2.55em;filter:drop-shadow(0 .1em .17em #001943)}#hub .mint{fill:var(--teal);stroke:none}#hub #plazaModes{position:absolute;right:max(var(--pr),4.6vw);top:53%;transform:translateY(-50%);width:clamp(240px,min(34vw,64vh),640px);font-size:clamp(15px,min(2.22vw,4.16vh),42px);display:flex;flex-direction:column;align-items:flex-start;gap:.48em}#hub #hubQuickRace{text-shadow:none;color:var(--ink);width:100%;aspect-ratio:3.41;justify-content:center;gap:.53em;padding-left:.55em;rotate:-1.5deg;filter:drop-shadow(0 .2em .3em #03133b61);margin-bottom:.26em}.raceStroke{position:absolute;inset:0;width:100%;height:100%;z-index:-1}#hubRace .iconArt{width:2.13em;height:2.13em}.raceWords{display:flex;flex-direction:column;align-items:flex-start;transform:skewX(-9deg) rotate(-.65deg);gap:.16em}.raceWords strong{font-size:1.59em;font-weight:1000;letter-spacing:.02em;-webkit-text-stroke:.03em}.raceWords small{font-size:max(.46em,10px);letter-spacing:.14em;font-weight:900;padding-left:.1em}.fastArrows{width:1.14em;margin-left:.64em}#hub .plazaMode{color:#f8fcff;gap:.72em;margin-left:12%;width:80%;height:3.16em;text-align:left;background:linear-gradient(102deg,transparent 5%,#0b235049 22%,#05194294 57%,#11255148 81%,transparent);transform:skewX(-7deg);text-shadow:0 .07em .13em #10214d,0 .1em .37em #031c47}#hub .plazaMode:after{content:\"\";position:absolute;inset:auto 0 0 -4%;height:1px;background:linear-gradient(90deg,transparent,#d3eaff96 25%,#cce4ff5c 70%,transparent)}#hub #hubSolo{margin-left:9%}#hub .plazaMode svg{width:1.66em;margin-left:.7em;flex:none}.plazaMode strong{font-size:1.01em;letter-spacing:.08em;font-weight:950;-webkit-text-stroke:.018em}.plazaMode small{display:block;font-size:max(.45em,11px);font-weight:670;letter-spacing:.045em;line-height:1.5;color:#deedff;margin-top:.34em}.plazaMode b{font-family:Arial,sans-serif;margin-left:.65em;color:var(--teal)}#hubSolo b{color:#ffdd83}.plazaMode i{width:.4em;height:.4em;border:solid var(--teal);border-width:.095em .095em 0 0;transform:rotate(45deg);margin-left:auto;margin-right:1.4em}@media(hover:hover){#plazaTools button:hover,#hub #achieve:hover{color:var(--teal);translate:5px 0}#hub .plazaMode:hover{color:var(--teal);translate:-.3em 0}#hub #hubQuickRace:hover{scale:1.045;filter:drop-shadow(0 .18em .4em #a9fe3045) brightness(1.04)}}@media (orientation:landscape) and (max-height:560px){body.inHub{--pt:max(env(safe-area-inset-top),2.7vh);--pb:max(env(safe-area-inset-bottom),3.6vh)}#hub #achieve{font-size:clamp(10px,2.9vh,13px)}#plazaTools{gap:.35em;font-size:clamp(10px,3vh,13px);top:51%}#plazaTools button{min-height:4.4em;gap:.15em}#plazaTools svg{width:2.32em}#plazaSign{font-size:clamp(10px,2.88vh,14px)}#hub #experience{font-size:9px}#hubRecord{font-size:10px}#hub #plazaModes{right:var(--pr);width:min(38vw,72vh);font-size:min(2.41vw,4.55vh)}#hub .plazaMode{height:3.35em}.plazaMode small{margin-top:.18em;font-size:10px}.raceWords small{font-size:9px;letter-spacing:.06em}#plazaStage{height:69%;bottom:16%;left:39%}}@media (orientation:portrait){body.inHub{--pt:max(env(safe-area-inset-top),2.4vh);--pb:max(env(safe-area-inset-bottom),2.5vh);--pl:4.5vw;--pr:4.5vw}#hub{background:linear-gradient(0deg,#031036e6,transparent 42%,transparent 73%,#051337a6),linear-gradient(90deg,#06153263,transparent 30%)}#hub #achieve{font-size:clamp(9px,2.85vw,16px);gap:.55em}#experience,.plazaLevel{font-size:max(9px,.85em)}body.inHub #hud nav{gap:0}body.inHub #hud nav button{width:clamp(33px,9vw,48px)}body.inHub #plazaCurrency{font-size:clamp(12px,3.3vw,19px);padding-right:.7em;margin-right:.4em;gap:.32em}#plazaStage{left:55%;bottom:34%;width:84vw;height:46%}#plazaSign{bottom:auto;top:calc(var(--pt) + clamp(52px,14vw,82px));font-size:clamp(11px,2.8vw,17px)}#hubRecord{font-size:10px}#plazaTools{top:40%;left:2.5%;font-size:clamp(11px,min(3.06vw,1.73vh),17px);gap:1.1vh}#plazaTools button{gap:.23em;min-height:4.45em}#hub #plazaModes{top:auto;bottom:var(--pb);right:5%;width:90%;transform:none;display:grid;grid-template-columns:1fr 1fr;gap:1.4vh .7em;font-size:clamp(16px,min(4.5vw,2.3vh),28px)}#hub #hubQuickRace{grid-column:1/-1;grid-row:2;width:min(85vw,48vh);justify-self:center;font-size:1.14em;margin:0}#hub #plazaModes .plazaMode{width:100%;margin:0;height:3.5em;gap:.5em}#hub .plazaMode svg{width:1.58em;margin-left:.2em}.plazaMode small{font-size:max(.55em,10px);margin-top:.26em}.plazaMode i{margin-right:.65em}.raceWords small{letter-spacing:.05em}}@media (max-height:660px) and (orientation:portrait){#plazaTools{gap:0;top:40%;font-size:10px}#plazaStage{bottom:35%;height:45%}#hub #plazaModes .plazaMode{height:3em}}@media (max-width:370px) and (orientation:portrait){#hub .cardInfo{width:10.2em}body.inHub #plazaCurrency{gap:.15em;font-size:11px;padding-right:.4em;margin-right:.22em}#hub #experience{font-size:8px}}@media (prefers-reduced-motion:no-preference){#hub:not([hidden]) #plazaStage svg{animation:plazaTurn 4.4s ease both}@keyframes plazaTurn{0%,100%{opacity:0}20%,69%{opacity:.88}}#hub:not([hidden]) #plazaModes{animation:plazaIn .36s ease-out}#hub:not([hidden]) #plazaTools{animation:plazaIn .32s ease-out}@keyframes plazaIn{from{opacity:0;translate:0 .72em}}}#hub #classroom.recommended{color:#e9ff62;position:relative}#classroom.recommended:after{content:\"\";position:absolute;width:.59em;height:.59em;background:#dfff37;top:9%;right:11%;rotate:45deg;box-shadow:0 0 .67em #ebff57}#quickFit:disabled{opacity:.45}#quickFit:not(:disabled){color:#a5fff9;background:linear-gradient(110deg,#11515e,#113552)}#arcLine{height:3px;width:100%;margin-top:6px;transform:skewX(-16deg);background:#001a37aa;overflow:hidden}#arcLine i{display:block;height:100%;background:#74fff0;transform:scaleX(var(--arc,0));transform-origin:left}#arcLine.release i{background:#e4ff41}#run #hint.routeAlert{color:#fff4cf;border-left:3px solid #ffcc58;background:linear-gradient(112deg,#122744fa,#163c56e0);font-weight:850;box-shadow:0 .22em .5em #00203550}#run #hint.chasing{background:linear-gradient(to right,#08736f var(--chase),transparent var(--chase)) bottom/100% 3px no-repeat,#dfff51;color:#08213b;border-color:#fafeda;box-shadow:0 0 13px #defe5254}#runMetrics,body.hunting #race>.timebar,body.hunting #race>.meter,#wildName:empty{display:none}body.hunting #runMetrics{display:flex;align-items:baseline;justify-content:center;gap:.65em;white-space:nowrap;font-size:clamp(11px,1.17vw,17px);font-weight:800;font-variant-numeric:tabular-nums}#runDistance{font:italic 950 1.6em/1.1 Arial,sans-serif}#runBest{color:var(--aqua);border-left:1px solid #cef5ff77;padding-left:.75em}@media(orientation:landscape) and (max-width:675px){body.hunting #runMetrics>span:first-child{display:none}}body.hunting #objective{display:flex;align-items:center;gap:.8em;border-radius:0;clip-path:var(--slant);padding:.33em 1.26em;background:linear-gradient(105deg,#081a35ed,#103150df);line-height:1.1;font-weight:850;color:white;font-variant-numeric:tabular-nums}#huntLife{color:#ff6775;font-size:1.42em;letter-spacing:.09em;text-shadow:0 0 .37em #ff586960}#pursuit{width:4.8em;height:.46em;transform:skew(-23deg);background:#254660;overflow:hidden}#pursuit:before{content:'';display:block;height:100%;background:#78ffea;transform-origin:left;transform:scaleX(var(--gap))}.near #pursuit:before{background:#ff5351}body.hunting #run #hint.hold{background:#ab2b19ed;box-shadow:inset .32em 0 #ffb338;color:white}body.hunting #run #hint.cleared{background:#70ffcc;color:#071c33}body.hunting #run #hint.routeAlert{font-weight:900;font-variant-numeric:tabular-nums}body.hunting #run:is(.gliding,.rockStop) :is(.action,#charge){opacity:0;pointer-events:none}body.hunting #run.gliding #pad span{visibility:hidden}body.hunting #run.gliding #pad:after{content:\"‹　　　›\";position:absolute;top:50%;left:50%;transform:translate(-50%,-55%);font-size:calc(var(--d) * .21);letter-spacing:.03em;white-space:nowrap;color:#a9fff2}body.hunting #run.gliding #guideMeter{bottom:9%;width:min(62vw,350px);font-size:clamp(12px,1.4vw,18px);background:#062339de;clip-path:var(--slant);padding:.7em 1.6em}@media(orientation:portrait){body.hunting #run.gliding #guideMeter{bottom:28%;width:min(78vw,350px)}}#run #tech,#run #scorebox,#run #arcLine{transition:opacity .58s ease}#run.quietGlide #tech,#run.quietGlide #scorebox,#run.quietGlide #arcLine{opacity:0}body #panel.soloMenu,body #panel.soloMenu .sheet{position:fixed;inset:0;width:100%;height:100%;max-height:none;max-width:none;padding:0;margin:0;border:0;overflow:hidden;touch-action:none;animation:none}body #panel.soloMenu .head,body:has(#panel.soloMenu:not([hidden])) #menuBackdrop{display:none}:is(#soloScene,#briefScene){--key:#dcff3c;--gutter:max(5.7vw,env(safe-area-inset-left));--right:max(5vw,env(safe-area-inset-right));--base:max(7vh,calc(env(safe-area-inset-bottom) + 10px));--height:min(15.4vh,8.6vw);--artX:56%;position:absolute;inset:0;isolation:isolate;overflow:hidden;user-select:none;touch-action:none;background:#041429;color:white;font-weight:900}@media(min-aspect-ratio:3/2){#soloScene[data-scene=\"0\"]{--artX:100%}}#soloScene[data-scene=\"1\"]{--key:#ffcf68;--artX:61%}#soloScene[data-scene=\"2\"]{--key:#61ffe9;--artX:59%}.sceneFrame,.sceneShade,.snowDust{position:absolute;inset:0;pointer-events:none}.sceneFrame{background-position:var(--artX) 0%;background-size:cover;background-repeat:no-repeat;opacity:0;transition:opacity .32s ease;transform-origin:66% 33%}.sceneFrame.on{opacity:1}.sceneShade{background:linear-gradient(90deg,#020e25ad,transparent 59%),\n linear-gradient(0deg,#031127fc 0%,#0213289c 19%,transparent 46%),\n linear-gradient(152deg,#020b20a8,transparent 31%)}.snowDust{inset:-70px;background:radial-gradient(ellipse 2px 1.3px at 12% 29%,#fff9 40%,transparent),\n radial-gradient(ellipse 1.3px 1px at 61% 81%,#fffb,transparent),radial-gradient(ellipse 3px 1.6px at 14% 69%,#fff7,transparent);background-size:197px 161px,109px 123px,309px 249px;mask-image:linear-gradient(95deg,#000,transparent 87%)}#panel.soloMenu #details button{color:inherit;background:none;border:0;border-radius:0;box-shadow:none;padding:0;font-weight:900;font-style:italic;cursor:pointer;outline-offset:4px;touch-action:manipulation}#panel.soloMenu #details button:focus-visible{outline:2px solid white}#panel.soloMenu #details :is(#soloBack,#confirmPlay),#panel.soloMenu #details #soloRules{position:absolute;top:max(5.3vh,calc(env(safe-area-inset-top) + 6px));height:max(40px,6vh);display:flex;align-items:center;gap:.6em;line-height:1;text-shadow:0 2px 8px #011020;font-size:clamp(17px,min(2vw,4.1vh),34px);letter-spacing:.04em}:is(#soloBack,#confirmPlay){left:var(--gutter)}:is(#soloBack,#confirmPlay) svg{width:.92em;transform:rotate(180deg);filter:drop-shadow(0 1px 3px #052337)}#panel.soloMenu #details #soloRules{right:var(--right);font-size:clamp(13px,min(1.17vw,2.8vh),21px);clip-path:var(--slant);background:#0118329c;height:max(38px,5.5vh);padding:0 1.45em}#soloFocus{position:absolute;left:calc(var(--gutter) + .3vw);bottom:calc(var(--base) + var(--height) + 12vh);text-shadow:0 3px 14px #04152ec9;pointer-events:none;transform:rotate(-3deg);transform-origin:left bottom}.sceneType,.soloMeta,.supplyKey{display:flex;align-items:center;font-size:clamp(13px,min(1.53vw,3.42vh),26px)}.sceneType{color:var(--key);font:italic 1000 clamp(14px,min(1.7vw,3.8vh),32px)/1 Arial,sans-serif;letter-spacing:.18em;gap:.72em}.sceneType em{font-size:1.47em;letter-spacing:-.035em}.sceneType i{width:2.4em;height:.15em;background:currentColor;transform:skewX(-22deg)}#soloFocus strong{display:block;position:relative;font-size:min(8.05vw,16.4vh);line-height:1.24;font-weight:1000;font-style:normal;letter-spacing:-.04em;transform:skewX(-12deg);margin:.04em 0 .24em -.055em;-webkit-text-stroke:.018em white;text-shadow:.03em .045em 0 #16385b,.045em .085em 0 #02132c70,0 .08em .21em #0317377a}#soloFocus strong:after{content:'';position:absolute;bottom:-.078em;left:0;width:102%;height:.09em;background:var(--key);clip-path:polygon(0 47%,17% 34%,8% 31%,92% 0,90% 26%,100% 20%,72% 65%,79% 74%,4% 100%,11% 67%)}.soloMeta{gap:.52em;font-weight:850;margin-top:.3em;line-height:1.15}.soloMeta .iconArt{width:1.36em;height:1.36em;color:var(--key)}.supplyKey{margin-top:.65em;font-size:clamp(12px,min(1.24vw,2.9vh),22px);color:#ecf9ff}.supplyKey b{color:#ff747b;margin-right:.28em}.supplyKey b:nth-of-type(2){color:#51fffa}.supplyKey b:last-child{color:#ffda52;font-size:1.2em}#soloStrip{position:absolute;display:flex;height:var(--height);bottom:var(--base);left:var(--gutter);width:min(54vw,101vh);transform:skewX(-10deg);gap:max(5px,.58vw)}#panel.soloMenu #details #soloStrip button{position:relative;isolation:isolate;overflow:hidden;flex:1;min-width:0;background:#0a1d35;box-shadow:inset 0 0 0 1px #b2d7f580;transition:transform .2s ease}#soloStrip span{position:absolute;inset:0 -12%;transform:skewX(10deg);background-size:cover;background-position:62% 32%;z-index:-2;opacity:.75}#soloStrip button:before{content:'';position:absolute;inset:0;z-index:-1;background:linear-gradient(0deg,#011027e0 0%,#05193355 52%,transparent)}#soloStrip b{position:absolute;left:9%;bottom:10%;font-size:clamp(13px,min(1.66vw,3.7vh),30px);text-shadow:0 2px 6px #010715;white-space:nowrap;font-weight:950;line-height:1.3;font-style:normal}#panel.soloMenu #details #soloStrip button[aria-pressed=true]{transform:translateY(-8%);box-shadow:0 0 16px #07182abc;color:var(--key)}#soloStrip button[aria-pressed=true] span{opacity:1}#soloStrip button:after{content:'';position:absolute;inset:0;border:1px solid #b5dbff70}#soloStrip button[aria-pressed=true]:after{border:clamp(2px,.26vw,5px) solid currentColor;border-bottom-width:clamp(4px,.48vw,9px)}#panel.soloMenu #details :is(#soloGo,#briefNext){position:absolute;right:var(--right);bottom:calc(var(--base) + var(--height)*.06);height:calc(var(--height)*.8);min-height:47px;width:min(26vw,47vh);display:flex;align-items:center;justify-content:center;color:#06152a;font-size:clamp(18px,min(2.73vw,6.3vh),56px);letter-spacing:.03em;transform:rotate(-2deg);filter:drop-shadow(0 4px 0 #00102ebb)}#panel.soloMenu #details :is(#soloGo,#briefNext):focus-visible{outline:none;filter:drop-shadow(0 0 7px #dbff6488)}:is(#soloGo,#briefNext):before{content:'';position:absolute;inset:0;z-index:-1;background:linear-gradient(110deg,#ffffff4d,transparent 61%),var(--key);clip-path:polygon(3% 13%,23% 9%,14% 7%,85% 1%,80% 5%,100% 4%,96% 42%,98% 36%,92% 93%,99% 93%,75% 99%,81% 94%,2% 96%,6% 76%,0 85%,7% 24%,0 26%)}:is(#soloGo,#briefNext) b{font-weight:1000;-webkit-text-stroke:.02em;margin-right:.55em}:is(#soloGo,#briefNext) svg{width:.82em;margin-left:-.25em}@media(hover:hover){#soloStrip button:hover span{opacity:1}#panel.soloMenu #details :is(#soloGo,#briefNext):hover{scale:1.045}}@media(max-aspect-ratio:1/1){#soloScene{--height:min(17.2vw,10.5vh);--base:max(4.4vh,calc(env(safe-area-inset-bottom) + 9px));--artX:68%}#soloScene[data-scene=\"1\"]{--artX:73%}#soloScene[data-scene=\"2\"]{--artX:65%}.sceneFrame{height:65%;background-position:var(--artX) 18%}.sceneShade{background:linear-gradient(0deg,#041429 33%,#03132b9e 48%,transparent 66%,#03132d58 100%)}#panel.soloMenu #details :is(#soloBack,#confirmPlay),#panel.soloMenu #details #soloRules{top:max(2.6vh,env(safe-area-inset-top))}#soloFocus{bottom:calc(var(--base) + var(--height)*2 + 8.4vh);left:7vw}#soloFocus strong{font-size:min(14.4vw,8.9vh)}.sceneType,.soloMeta{font-size:clamp(13px,3.4vw,23px)}#soloStrip{bottom:calc(var(--base) + var(--height) + 3vh);width:87vw;left:6.5vw}#soloStrip b{font-size:clamp(13px,3.7vw,24px)}#panel.soloMenu #details :is(#soloGo,#briefNext){bottom:var(--base);right:6.5vw;width:87vw;height:var(--height);font-size:min(6.6vw,4.2vh);transform:rotate(-1deg)}}@media(prefers-reduced-motion:no-preference){.sceneFrame.on{animation:sceneArrival .54s cubic-bezier(.17,.79,.29,1) both}#soloFocus>*{animation:sceneTitle .32s ease-out both}.snowDust{animation:soloPowder 8s ease-in-out infinite alternate}@keyframes sceneTitle{from{opacity:0;translate:-4vw 0}to{opacity:1;translate:0 0}}@keyframes sceneArrival{from{transform:scale(1.045)}to{transform:scale(1)}}@keyframes soloPowder{to{transform:translate(-42px,46px)}}}@media(prefers-reduced-motion:reduce){.sceneFrame,#panel.soloMenu #details #soloStrip button{transition:none}}#journeyLinks{position:absolute;right:var(--right);top:max(5vh,env(safe-area-inset-top));display:flex;gap:.4em}#panel.soloMenu #details #journeyLinks button,#journeyDesk button{color:#f1faff;background:#061e38d9;font:italic 900 clamp(13px,min(1.4vw,3.2vh),24px) 'PingFang SC',sans-serif;padding:.65em 1.2em;border:0;clip-path:var(--slant);min-height:40px}#journeyDesk{padding:0;border:0;color:white;background:radial-gradient(ellipse at 70% 5%,#24557b80,#021127dd);width:100%;height:100%;max-width:none;max-height:none;overflow:auto}#journeyDesk::backdrop{background:#02162bbb;backdrop-filter:blur(6px)}#trekBack{position:absolute;top:max(5vh,env(safe-area-inset-top))}#trekBack{left:5vw}#weekTrack{display:grid;position:absolute;inset:23% 6% 18%;grid-template-columns:1fr 1.2fr;gap:5vw;font-size:clamp(12px,min(1.4vw,3.1vh),24px);align-items:center}#weekTrack em{color:var(--lime);letter-spacing:.26em;font-weight:900}#weekTrack h2{font-size:3.3em;font-style:italic;margin:0}#journeyDesk #weekPlay{display:block;margin-top:.7em;font-size:1.36em;background:var(--lime);color:#031630}#weekTrack h3 small,#weekTrack .own{color:var(--aqua)}.weekRanks{max-height:32vh;overflow:auto;touch-action:pan-y}.weekRanks p{display:flex;align-items:center;gap:1em;background:#05223dcc;clip-path:var(--slant);margin:.3em 0;padding:.75em 1em}.weekRanks b{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#weekTrack input{pointer-events:auto;user-select:text}#journeyDesk button:hover{filter:brightness(1.23)}@media(max-aspect-ratio:9/10){#journeyDesk button,#panel.soloMenu #details #journeyLinks button{padding:.54em .8em;font-size:clamp(12px,3.4vw,18px)}#weekTrack{inset:15% 5% 14%;grid-template-columns:1fr 1fr;gap:2.5vw}#weekTrack{grid-template-columns:1fr;align-content:center}#weekTrack h2{font-size:2.72em}.weekRanks{max-height:22vh}}.snowBook{min-height:100%;background:center/cover #071b34}.trailBook{width:min(82vw,1100px);margin:0 auto;padding:max(15vh,calc(env(safe-area-inset-top) + 60px)) 0 3vh;font:italic 900 clamp(14px,min(1.7vw,3.4vh),24px) 'PingFang SC',sans-serif}.trailBook .bookTitle,.trailBook .bookFoot{display:flex;align-items:center;gap:1em}.trailBook .bookTitle h2{font-size:1.95em;margin:0 auto 0 0;transform:skewX(-8deg)}.trailBook .bookTitle em{color:var(--lime);font-size:1.3em}.trailBook .bookFoot span{color:var(--aqua);margin-right:auto}.stampField{display:grid;grid-template-columns:repeat(4,1fr);gap:.5em;margin:1em 0}.imprint{height:min(21vh,192px);position:relative;display:flex;align-items:center;justify-content:center;gap:.4em;flex-direction:column;background:linear-gradient(140deg,#305472cf,#082440db);color:#a3bed2;clip-path:var(--slant)}.imprint small{position:absolute;top:9%;left:12%;font-size:.68em}.imprint svg{width:1.7em;height:1.7em;fill:none;stroke:currentColor;stroke-linejoin:round;stroke-linecap:round;stroke-width:1.6}.imprint.found{color:var(--lime);background:linear-gradient(145deg,#208b98,#08415e);border-bottom:3px solid var(--aqua)}.imprint.found b{color:white}.imprint.found svg{opacity:1}@media(max-aspect-ratio:1/1){#panel.soloMenu #details #journeyLinks button{padding:.45em .73em}.trailBook{width:88vw;padding-top:max(12vh,calc(env(safe-area-inset-top) + 60px));font-size:clamp(12px,3.45vw,20px)}.stampField{grid-template-columns:repeat(2,1fr)}.imprint{height:14vh}.trailBook .bookFoot{gap:.44em}}#panel #details button.raceEntry{display:flex;align-items:center;gap:.55em;font-weight:850;font-style:italic;white-space:nowrap}.raceEntry svg{height:1.32em;width:1.32em;color:var(--lime)}#panel.soloMenu #details #soloRules{background:linear-gradient(122deg,#011834ed,#061b39bc);font-size:clamp(14px,min(1.35vw,3.5vh),24px);min-height:40px}#briefScene{--key:#e1ff45;--ice:#75fff4;--title:min(6.65vw,13vh)}#briefScene[data-chapter=air]{--key:#ffd563}#briefScene[data-chapter=chase],#briefScene[data-chapter=rank]{--key:#79ffef}#briefScene[data-chapter=line]{--key:#dab3ff}.briefHill,.briefHill:after{position:absolute;inset:0;pointer-events:none}.briefHill{z-index:-1;background-size:cover;background-position:55% 22%;background-color:#092546}.briefHill:after{content:\"\";background:linear-gradient(90deg,#01122dfc 0%,#031833e8 30%,#0820436b 61%,#0317333d),\n linear-gradient(0deg,#010c20 0%,#041633ab 23%,#09285066 50%,#02235130 80%,#04163099)}#briefCount{position:absolute;right:var(--right);top:max(5.3vh,calc(env(safe-area-inset-top) + 6px));height:max(40px,6vh);display:flex;gap:.6em;align-items:center;color:#e4f8ff;font:italic 900 clamp(15px,1.6vw,32px)/1 Arial,sans-serif;letter-spacing:.06em;text-shadow:0 2px 6px #00132a}#briefCount b{font-size:1.52em;color:var(--key)}#briefCard{pointer-events:none}.briefCopy{position:absolute;left:calc(var(--gutter) + .45vw);top:45%;transform:translateY(-50%);text-shadow:0 .13em .5em #001026}.briefCopy .sceneType{margin-left:.45em;letter-spacing:.2em}.briefCopy>strong{position:relative;display:block;width:max-content;transform:rotate(-3deg) skewX(-12deg);font-size:var(--title);font-weight:1000;line-height:1.26;margin:.13em 0 .48em;letter-spacing:-.02em;-webkit-text-stroke:.015em;text-shadow:.03em .05em #165285,.06em .1em #011226}.briefCopy>strong:after{content:'';position:absolute;bottom:-.095em;left:0;width:106%;height:.12em;background:var(--key);clip-path:polygon(0 52%,18% 25%,11% 22%,96% 1%,87% 19%,100% 22%,74% 58%,84% 69%,3% 100%,10% 69%)}.briefLine{font-size:clamp(13px,min(1.72vw,3.76vh),29px);font-weight:750;line-height:1.58;color:#f0f8ff;margin:.35em 0}.briefLine b,.briefLine strong{color:var(--key);font-size:1.16em;font-weight:950}.briefLine strong{color:#ff989c}.briefVisual{position:absolute;right:var(--right);top:44%;transform:translateY(-50%);width:min(48vw,99vh);aspect-ratio:1.4;display:grid;place-items:center}.raceLines{display:block;width:100%;height:100%;filter:drop-shadow(0 4px 7px #03162b99)}#briefNav{position:absolute;display:flex;align-items:stretch;bottom:var(--base);height:max(44px,var(--height));width:55vw;left:var(--gutter);gap:.5vw;transform:skewX(-11deg)}#panel.soloMenu #briefNav button{flex:1 1 0;display:flex;align-items:center;justify-content:center;gap:.48em;background:linear-gradient(115deg,#1b466ded,#0b2545e0);color:#d3ebff;box-shadow:inset 0 1px #86c4ea77,inset 0 -2px #5ebaff44;font-size:clamp(13px,min(1.63vw,3.5vh),30px);font-style:normal;min-width:0;}#briefNav svg{width:1.56em;height:1.56em;transform:skewX(10deg)}#briefNav span{white-space:nowrap;transform:skewX(4deg)}#panel.soloMenu #details #briefNav [aria-pressed=true]{color:#041833;background:var(--key);box-shadow:inset 0 -4px #15303740;transform:translateY(-7%)}#panel.soloMenu #details #briefNext{font-size:clamp(17px,min(2.34vw,5.25vh),48px);height:var(--height);bottom:var(--base);white-space:nowrap}.briefTeams{width:88%;font-size:clamp(13px,min(1.8vw,4vh),32px);font-style:italic;transform:rotate(-3deg);text-shadow:1px 2px 5px #011129}.briefTeams small,.briefTeams em{display:block;margin:.6em .5em;color:white;font-size:1em}.briefTeams small:last-child{color:#d4eaff;font-size:.82em}.briefTeams div{display:flex;align-items:center;justify-content:space-between;color:#76fff0;clip-path:var(--slant);background:linear-gradient(100deg,#154564,#092042ed);margin-bottom:.26em;padding:.25em 1.6em}.briefTeams div+div{background:linear-gradient(100deg,#7d3240,#2a1736ed);color:#ffaf75}.briefTeams span{color:white}.briefTeams b{font:italic 1000 2.25em/1.25 Arial,sans-serif}@media(max-aspect-ratio:1/1){#briefScene{--title:min(11.6vw,6.2vh);--base:max(3.5vh,calc(env(safe-area-inset-bottom) + 9px));--height:max(42px,min(14vw,7.8vh))}#briefCount{top:max(2.6vh,env(safe-area-inset-top));font-size:clamp(14px,3.6vw,24px)}.briefHill:after{background:linear-gradient(0deg,#020d20 1%,#031631f2 35%,#05234f61 65%,#07193566 85%,#031736bb)}.briefVisual{right:50%;top:28%;transform:translate(50%,-50%);width:min(89vw,51vh)}.briefCopy{top:60%;left:7vw}.briefCopy .sceneType{font-size:min(3.35vw,2vh)}.briefLine{font-size:clamp(12px,min(3.82vw,2vh),25px)}.briefTeams{font-size:min(4.2vw,2.64vh)}#briefNav{bottom:calc(var(--base) + var(--height) + 2.4vh);width:87vw;left:6.5vw;gap:1vw}#panel.soloMenu #briefNav button{flex-direction:column;gap:.17em;font-size:clamp(12px,min(3.5vw,1.85vh),24px)}#briefNav svg{width:1.46em;height:1.46em}#panel.soloMenu #details #briefNext{font-size:min(6.6vw,4vh);width:87vw}}@media(min-aspect-ratio:1/1) and (max-width:760px){.briefLine{font-size:min(1.87vw,3.85vh)}#panel.soloMenu #briefNav button{gap:.2em}#briefNav svg{width:1.23em}}@media(prefers-reduced-motion:no-preference){.butterDeck{animation:pressSpin 3s ease-in-out infinite}@keyframes pressSpin{0%,12%{transform:rotate(0)}43%,54%{transform:rotate(180deg)}88%,100%{transform:rotate(360deg)}}.briefVisual,.briefCopy>*{animation:sceneTitle .26s ease-out both}#briefNav button{transition:transform .14s}}@media(prefers-reduced-motion:reduce){.lineRider{display:none}}.mixControls{display:grid;gap:.24em;--mixLabel:27%}.mixControls label{display:grid;align-items:center;grid-template-columns:var(--mixLabel) 1fr 2.75em;gap:.46em;--tone:var(--lime)}.mixControls label+label{--tone:var(--aqua)}.mixControls b{font-size:.97em;white-space:nowrap}.mixControls span{text-align:right;color:var(--tone);font-weight:850;font-style:italic;font-variant-numeric:tabular-nums}.mixControls input{appearance:none;-webkit-appearance:none;touch-action:none;cursor:pointer;transform:skewX(-10deg);font:inherit;border:0;border-radius:0;width:100%;margin:0;min-width:0;height:max(32px,2.4em);padding:0;background:repeating-linear-gradient(to right,transparent 0 calc(10% - 3px),#09213a calc(10% - 3px) 10%) center/100% .72em no-repeat,\n linear-gradient(to right,var(--tone) var(--mix),#395777 var(--mix)) center/100% .72em no-repeat}.mixControls input:focus-visible{outline:2px solid var(--tone);outline-offset:2px}.mixControls input::-webkit-slider-thumb{appearance:none;-webkit-appearance:none;width:.42em;height:1.3em;background:white;box-shadow:0 0 .55em #90eeffd0}.mixControls input::-moz-range-thumb{width:.42em;height:1.3em;border:0;border-radius:0;background:white;box-shadow:0 0 .55em #90eeffd0}#pauseMix{font-size:.88em;--mixLabel:5em;margin-top:.54em}#veil.showData #dataBack{margin-top:.68em}@media(orientation:landscape) and (max-height:565px){#lobbyMix{grid-template-columns:1fr 1fr;gap:1.45em;--mixLabel:3.45em}#panel.setupPage #details .options button{min-height:2.62em}#panel.setupPage #details #settingHint{margin:.28em 0;min-height:1.48em}#veil.showData #title{font-size:2.02em;margin-bottom:.2em}#veil.showData #stats{margin-bottom:.48em;gap:.3em}#veil.showData #stats div{padding:.3em .59em}#pauseMix{margin-top:.23em;gap:0}#veil.showData #dataBack{margin-top:.27em;padding-block:.54em}}@media(max-aspect-ratio:104/100){#veil.showData .pauseStack{top:41%;justify-content:safe center;overflow:auto;touch-action:pan-y}#veil.showData .pauseRoute{bottom:60%}#veil.showData #title{font-size:1.86em}#veil.showData #stats{margin-bottom:.6em}}@media(max-height:340px) and (orientation:landscape){#veil.showData .pauseStack{justify-content:safe center;overflow:auto;touch-action:pan-y}#veil.showData .pauseTag{display:none}}";

const uiTemplate=document.getElementById('gameInterface');
uiTemplate.replaceWith(uiTemplate.content);
const PI=Math.PI,TWO=2*PI,rad=PI/180,clamp=(x,l=0,h=1)=>Math.min(h,Math.max(l,x)),mix=(a,b,v)=>a+(b-a)*v,soft=(x)=>clamp(x)**2*(3-2*clamp(x)),smooth=(a,b,t)=>soft((t-a)/(b-a)),approach=(a,b,k,dt)=>mix(a,b,1-Math.exp(-k*dt)),sg=Math.sign,abs=Math.abs;
let feel=1;
const DT=1/120;
const MAPS=[
{name:'蓝调湾',en:'BLUE HOUR',theme:'月光冰湖',grade:'中级道',unlock:3,len:1680,drop:365,ng:22,start:[0,323,852,1276],sections:['月台','双月弯','镜湖','蓝屋码头'],goals:['穿过 12 道旗门','完成 4 次换刃','压转 180° 滑出'],req:[12,4,1],par:125,tip:'镜湖中央较滑，保持小角度或绕到外侧。',story:'在月光下穿过镜湖。小满想拍一条由两道刻滑弧线接入平花的长镜头。'},
{name:'松灯里',en:'LANTERN RUN',theme:'暮色松林',grade:'初级道',unlock:1,len:920,drop:95,ng:13,start:[0,190,420,680],sections:['老缆车','教练坡','灯塔弯','放映场'],goals:['穿过 6 道旗门','完成 2 次换刃','完成 1 次起跳并落稳'],req:[6,2,1],par:80,tip:'缓坡上练习换刃，接近旗门再开始下一个弯。',story:'老雪场的灯重新亮了。先跟着灯带学会连弯，再为雪场电影拍下第一次腾空。'},
{name:'铸火厂',en:'FOUNDRY 07',theme:'工业夜场',grade:'高级道',unlock:7,len:1440,drop:534,ng:23,start:[0,310,718,1090],sections:['冷却塔','钢架桥','运煤槽','机修库'],goals:['穿过 14 道旗门','完成 5 次换刃','115 秒内完赛'],req:[14,5,115],par:115,tip:'在收窄处先搓雪控速，穿过钢梁再收身提速。',story:'最后一卷胶片要在熔炉熄灭前送到机修库。钢梁下面的窄弯考验你的入弯时机。'},
{name:'雾凇溪',en:'FROST BROOK',theme:'薄雾杉林',grade:'初级道',unlock:2,len:1080,drop:144,ng:15,start:[0,260,550,830],sections:['杉林站','双溪弯','白桦坡','木栈桥'],goals:['穿过 9 道旗门','完成 3 次换刃','一次刻滑 12 米'],req:[9,3,12],goal:'arc',par:95,tip:'拉长弧线，出弯时回中。',story:'跟着溪流转两个长弯，留下一条完整的雪痕。',width:21,spread:1.4,raceGates:20,radius:5.9,shift:6.4,waves:[.8,1.1],bends:[[12,92],[6,52]],tint:0x8bffe1},
{name:'晴雪坪',en:'SUNLIT GLADE',theme:'玫瑰晨光',grade:'中级道',unlock:5,len:1260,drop:323,ng:19,start:[0,290,600,970],sections:['晨光台','花坡','日晕弯','红顶屋'],goals:['穿过 12 道旗门','完成 4 次换刃','完成 2 次起跳并落稳'],req:[12,4,2],goal:'air',par:106,tip:'宽缓区蓄力，直跳落稳。',story:'晨光掠过山腰，趁雪道开阔拍下两次直跳。',width:18.9,spread:2.5,raceGates:25,radius:5.1,shift:7.2,waves:[1.75,1.3],bends:[[14,72],[7,42],[4,94]],tint:0xffaacf},
{name:'长风岭',en:'WIND RIDGE',theme:'云海风脊',grade:'高级道',unlock:10,len:1580,drop:626,ng:25,start:[0,360,730,1190],sections:['风车站','回风谷','鹰嘴弯','山脊站'],goals:['穿过 16 道旗门','完成 6 次换刃','一次刻滑 22 米'],req:[16,6,22],goal:'arc',par:123,tip:'弯前收速，贴内线换刃。',story:'顺着风向旗，在山脊划出一条干净的长弧。',width:19.5,spread:2.8,raceGates:32,radius:4.35,shift:7.5,waves:[3.6,1.6],bends:[[18,71],[9,40],[4,28]],tint:0xffe585},
{name:'极夜北壁',en:'POLAR FACE',theme:'极光陡壁',grade:'黑道',unlock:13,len:1720,drop:798,ng:29,start:[0,387,830,1260],sections:['极光站','折刃坡','鸦翼弯','北岩湾'],goals:['穿过 20 道旗门','完成 8 次换刃','125 秒内完赛'],req:[20,8,125],goal:'time',par:125,tip:'陡坡前减速，短弧过弯。',story:'北壁极光亮起，赶在最后一班缆车前下山。',width:18.4,spread:2.4,raceGates:36,radius:4,shift:6.7,waves:[6.55,3.8],bends:[[16,52],[11,43],[5,28]],tint:0xa595ff},
{name:'逐星线',en:'STAR CHASER',theme:'星轨竞速',grade:'黑道',unlock:16,len:1960,drop:1015,ng:33,start:[0,430,940,1480],sections:['星门','银河弯','星陨坡','终夜台'],goals:['穿过 24 道旗门','完成 9 次换刃','135 秒内完赛'],req:[24,9,135],goal:'time',par:135,tip:'收住连续弯，出口冲刺。',story:'沿着星轨穿过最后的连续弯，在终夜台冲线。',width:21.8,spread:2.8,raceGates:41,radius:4.1,shift:7.1,waves:[8.4,4.8],bends:[[19,63],[10,36],[7,32]],tint:0xff81f1},
];
const ranges=['主峰','林海','野雪','公园'];
const chapters=[
['鹿铃径',1,840,78,1,'疏林寻踪','tTjtl','woods',2,'绕过铃铛树，循着雪兔的脚印找到第一座林间小屋。'],
['白桦窗',3,1030,129,3,'双排白桦','TtTJtT','woods',3,'日落前送到木屋的胶片，藏在白桦间的绿旗后。'],
['栖雀谷',5,1190,237,4,'鸟鸣急弯','tTjTtJt','arc',13,'追随山雀的飞行线，用一个长弯穿过整片雾林。'],
['苔原灯',7,1360,305,5,'林间飞台','tJtTjTjt','ramp',2,'沿灯串飞过林隙，在两座小跳台上收稳雪板。'],
['风穿杉',10,1460,489,6,'窄线连弯','TttJTtTjt','woods',5,'一道横风掠过杉林。连续穿过林隙，追上先行的巡山队。'],
['鸦羽沟',14,1570,582,3,'暗林折返','ttJTtTjTtT','flip',2,'跟上忽左忽右的黑羽，在两处空地压转换向。'],
['月蚀林',19,1720,778,6,'月影回廊','TtTjTttJTtT','woods',7,'月光只够照亮下一个树口，找出通往林线的捷径。'],
['狼牙隘',25,1900,918,7,'林线陡降','tTtJTtTtJtTt','time',147,'守林人的末班缆车就要出发，沿狼牙岭冲回车站。'],
['云绒坡',1,880,92,4,'浅粉初体验','pPjpP','powder',32,'跟随第一道雪痕，在柔软粉雪里画出一条新弧。'],
['风积丘',4,1050,146,5,'风吹雪包','pJpPjP','ramp',1,'风把雪堆成了浪。借浪尖离地，把雪板平放回雪面。'],
['银碗湾',6,1270,272,3,'宽碗浮雪','PpjPpJP','powder',58,'越过山口，沿碗壁漂过没被踩过的粉雪。'],
['碎玉川',9,1410,367,0,'冰雪交界','pijPpIjP','arc',17,'蓝冰和新雪交替，找到最适合拉长弧线的雪面。'],
['鲸背岭',12,1530,530,5,'天然脊跳','pjPJpJpPj','spin',360,'从鲸背高处跃出，把一整圈转体留在镜头里。'],
['听雪坳',16,1690,626,4,'深雪沟槽','PpjPpJPipP','powder',86,'在日出前的最后一场大雪里，让雪板一直浮在雪上。'],
['冰瀑口',22,1820,839,0,'冰壁飞降','IppJpIiPJp','ramp',2,'冰瀑已封住直线，沿粉雪侧坡跳出冰谷。'],
['无迹峰',29,2080,1010,6,'深雪绝壁','pPjPpJPpIjPp','powder',118,'山顶没有别人的足迹。请给后来者留下一条漂亮的线。'],
['弹簧街',1,900,98,4,'宽箱入门','bjBAb','box',1,'第一次拍公园片，沿黄色箭头滑完整个宽箱。'],
['汽水台',2,1060,138,1,'小台连跳','jbJbjBJ','ramp',2,'连续跳过两座汽水色小台，把落地的雪雾连成一线。'],
['霓虹桥',5,1210,248,7,'桥箱组合','BjbRjBr','box',2,'滑过灯带桥，保持平衡直到桥尾亮起。'],
['反脚巷',8,1290,317,2,'平花串联','bjBrJbjB','combo',1,'在工厂后巷完成压转，再借板尾回弹起跳。'],
['失重港',11,1480,506,5,'大跳台','jABaJbAa','spin',360,'越过港湾的风口，在空中认准回来的方向。'],
['钢索厂',15,1570,575,2,'窄轨换线','brJRBjrARb','rail',2,'老工厂的输送线重新开动。稳稳地从两根窄轨滑出。'],
['天外廊',20,1750,774,6,'飞台抓板','ABaRjAbaJA','grab',2,'在天光下两次抓住板沿，触雪前松开。'],
['零重力',30,2020,954,7,'终极大台','AbRaBAjraABa','spin',720,'终场镜头只拍一次。大台蓄满，转过两周再落地。']
];
const challengeGoal=(key,n)=>({woods:'安全穿林 '+n+' 次',powder:'粉雪走刃 '+n+' 米',ramp:'跳台落稳 '+n+' 次',box:'滑完 '+n+' 段道具',rail:'滑完 '+n+' 根窄轨',spin:'落稳 '+n+'° 转体',combo:'压转接跳并落稳',grab:'抓板落稳 '+n+' 次',arc:'单次刻滑 '+n+' 米',flip:'完成 '+n+' 次压转',time:n+' 秒内冲线'})[key];
const challengeLabels={woods:'穿林',powder:'浮雪',ramp:'跳台',box:'滑箱',rail:'滑轨',spin:'转体',combo:'接跳',grab:'抓板',arc:'刻滑',flip:'平花',time:'冲线',air:'落地'};
const valleys=['月港','霜河','天际','焰城'];
const satellites=[
['鹿角岭',1,3,19.6,83,'林海慢车','木铃岗 苔桥 岩松坡 林场','风铃木 斑鹿涧 双木桥 长耳坡 追萤谷 枯木海 鹰爪沟 暗涌林','tTlTj tlTtJt tTTjtlT tTlpTtJT tPttJTtTj TtTltTTtJt ttTJTttTtJT TtjTttiTTtJt'],
['雾河源',2,0,23,103,'冰河吊厢','白雾站 河床 冰桥 渡口','白汽滩 青瓷湖 云河湾 碎镜泊 霜花港 薄冰沟 断河口 玄冰渊','pPjpP piPPjp pPIpjpP pjpIPpPj lPpIPjpiP PPjIpPpiJP PPjIPaPpjIP pPpIiPPaJPjP'],
['樱丘',3,4,20,72,'花见线','粉云台 石灯巷 双跳台 花见里','初樱台 花筏街 风车坂 草莓坡 绯云廊 花火町 朱雀台 满开祭','bJbjB bJbBjb bBjRjBj bJAjBaBj bBRrBjAbj AbBjRaJbjB bRBarjAbRbA rBaBRjAjaRBa'],
['松鸦山',1,1,20.4,65,'巡山索道','瞭望塔 黑鸦林 伐木场 驿站','雏鸟路 果松岗 橡果弯 松鼠径 飞羽峡 火狐坡 暮鸦林 狼烟道','tljTt lTttJl TjtTlTj tTljLtTj tTjTttTjL TlTjtLtttJ tTiTlTJtTti TtlTjTtiTtJT'],
['晴空碗',2,5,24,120,'云顶快线','天池 大雪碗 白浪口 风港','乳白坡 奶盖山 雪浪湾 风筝口 翻云脊 白鲸湾 涡流道 逆风壁','pPpPj pJPpPp PPjppJP pPjPjPpP pjPApPjpP PPjpaPppJP PPjAPppApjP pjPpPaPpJpPA'],
['银翼台',3,5,21.5,89,'飞行吊厢','发射站 预备区 航道 机坪','纸飞机 滑翔课 翼尖台 蓝天线 音爆坡 银翼跳 破云梭 空中走廊','jbjJb jbJjBJ jBJjbJj jJAJbjAj jAbJARbaJ AjAJbAjAjb aAjAaJbJaJA jAjAjAbAaJAa'],
['风暴眼',2,6,21.8,66,'极光索道','云眼台 龙卷岭 雪舌 气象站','风语道 软糖坡 风刃谷 孤帆岭 冰旋台 雪崩槽 裂空坡 白夜风暴','pJpPj pPjpPt tPpJpPt pJPtPpjT PtiPjPpTP PpTijPjPpT PpTiPjaPpJT tPipTjaPpTAP'],
['北斗峰',1,7,19,55,'观星缆车','观星台 彗星尾 天河谷 星海湖','天枢径 天璇路 天玑道 天权林 玉衡沟 开阳岭 摇光谷 北极星','TtJtT tTJttJ tTJTjTt TtJTtJtJ tTjtTtJTT TjtTTjtJtT ttJTtTtTjTJ tTjtTJTjTttJ'],
['铁港',3,2,20.2,64,'港务列车','起重机 集装箱 钢桥 船坞','零号码头 蓝箱街 滑轮巷 起重桥 黑铁路 弹射塔 货运线 重金属','bBbJb BbJBbb bbRjBbJ bRjBbrBj rBbJrbRjb RjBRbrJRbA bRrbJRbRaBRa rbjBRrjaRbAR'],
['红岩城',1,2,18.8,77,'矿山吊厢','红岩岗 矿井口 冷杉带 炉街','铜铃巷 红叶坡 枕木线 铁杉弯 赤铜谷 焦糖岭 矿灯路 火山口','jTtJt TjtTtJ tJtbtTj TbtJtTjB tTjtTjbtT TtTbtJtTBj tTjBTttJtTj TjTTtbJttBTj'],
['霞湾',2,4,23.8,96,'落日快线','日轮台 橙海湾 晚风坡 霞湾村','曙光湾 一线橙 灯塔湾 落日帆 逐浪坡 黄昏岭 熔金道 最后一束光','pJPjP pPjLPp lPjpPpJ PPjpJppJ pJpPlPpJp pPjaPjppJP pAjPPjpajPp PpjaPJPppAJp'],
['极限城',3,7,21.4,61,'霓光环线','聚光台 练习场 主舞台 观众席','彩虹箱 闪灯台 节拍街 霓光塔 反拍巷 重低音 冠军台 压轴秀','BbJbj jBJbJb bJbRjjB BrJAjbrJ rJbAbjRBj RbJrAbJajB bAjRrAbAJRa ArBJraBRaAjR']
];
const dispatches=[
'小鹿先一步钻进白桦。|溪面倒映着第一盏山灯。|桥头的摄影师要拍一次换脚。|山屋顶上还有昨夜的新雪。|沿一串荧光脚印赶往苔桥。|老林场的木桩也能当跳台。|向鹰爪沟的救援队报个平安。|天黑前把走失的小鹿带回牧场。',
'水汽刚离开冰面，河谷还没人来过。|冻湖边的雪浪正适合练习腾空。|跟着蓝色倒影走一个长弯。|穿过浮冰，在粉雪里留下环线。|冰港码头需要一张空中封面。|小满想要近距离拍下抓板。|从冰川落差里跃过薄雾。|渡船就快离岸，收起最后的底片。',
'花见节开幕，先找节拍。|樱花吹落时越过双台。|相机沿桥滑行，别掉出镜头。|草莓色的天空在身后旋转。|整座廊桥都在等这一杆。|从巷口压转，顺势起跳。|在朱雀门的灯火前抓板。|用两周转体点亮祭典的焰火。',
'巡山员托你带回一片羽毛。|用一道弧线绕过橡树。|枝头的松鸦跟着你转了个身。|越过溪谷，飞进松鼠的小径。|峡谷回声里有三声哨响。|跟着狐狸的影子压转接跳。|逆着归巢的鸦群冲进暮色。|赶在瞭望塔收灯前送回羽毛。',
'第一班快线把你送到云顶。|越过天池的白色浪头。|在雪碗内侧画一条弧线。|顺着风筝的影子找到新雪。|驯服雪脊，转身面对云海。|让板底的颜色映在云层上。|穿过最后一片无人滑过的雪浪。|风港的最后一盏信号灯亮了。',
'机坪上，试飞员交给你一张纸飞机。|风向袋垂下时跃起。|沿机翼表面滑到末端。|让蓝天在身边旋转一圈。|沿引航轨道校正航向。|银翼队要看一次压转接跳。|越过云顶，抓住板沿。|落地前转满两周，为试飞收尾。',
'气象站报告山腰还有好雪。|从雪丘起跳，给探空仪让路。|侧风正好，绕过冰带。|沿着背风面寻找粉雪。|在冰面和雪面交界处转体。|风口上方，短暂地抓住板沿。|越过雪舌，滑向最后的补给点。|暴风雪来临之前冲进气象站。',
'沿两棵树的缺口寻找北极星。|把星光连成一条弧线。|向身后的观星台挥手。|从树梢之间跃进夜空。|在星河下挑选最窄的林隙。|压转起跳，追赶一颗流星。|最后一片森林映出紫光。|日出前把星轨带回星海湖。',
'货轮刚到，滑上第一只集装箱。|从箱顶跳进装卸区。|用两段滑箱接通流水线。|起重桥转向了，跟着它转。|沿旧铁轨滑到尽头。|蓄力，接住弹射塔的回弹。|在货运线交叉口抓板起飞。|汽笛响起前完成港口压轴动作。',
'铜铃响过三次，矿场开门。|红叶铺满雪边，留出长弧。|换脚滑过一排旧枕木。|跃过杉林，看见第一抹炉火。|寻找峡谷里的铜色标记。|在焦糖色的雪里连起两个动作。|追随头灯穿过最后一片树林。|在炉门关闭之前回到镇上。',
'村里人请你为清晨的粉雪开道。|踏着第一缕橙光起跳。|对准灯塔，画一道海湾。|随帆影滑进避风处的积雪。|浪头翻起时转满一圈。|山影落下前再拍一张抓板。|跟随最后的光带浮滑。|把日落的最后一束光送回霞湾。',
'预赛开始，滑过彩色灯箱。|踩着闪光灯的节奏起跳。|跟上鼓点，连续滑箱。|在霓光塔前完成规定转体。|用一道滑轨回应反拍。|压转接跳，让欢呼声再响一点。|决赛只剩最后一组抓板。|在全场的倒数声中，用两周转体谢幕。'
].map(row=>row.split('|'));
for(const [j,[area,zone,sky,width,wave,lift,section,names,lines]] of satellites.entries()){
ranges.push(area);
names.split(' ').forEach((name,slot)=>{
const tier=slot>>1,line=lines.split(' ')[slot];
const len=[890,1030,1190,1360,1480,1620,1800,2010][slot]+(j*67+slot*41)%213;
const drop=Math.round(len*([.093,.125,.205,.251,.336,.378,.448,.49][slot]+.009*Math.sin(j+slot)));
const byZone=[[],['woods','arc','flip','ramp','woods','combo','woods','time'],['powder','ramp','arc','powder','spin','grab','powder','time'],['box','ramp','box','spin','rail','combo','grab','spin']];
let goal=byZone[zone][slot],n=({woods:2+tier,powder:24+tier*19,ramp:1+tier,arc:11+tier*3,spin:slot===7?720:slot>=4?360:180,grab:2,box:1+tier,rail:1,combo:1,flip:1,time:Math.round(len/12.2)})[goal];
if(goal==='ramp')n=Math.min(n,line.match(/[aj]/gi).length);
const unlock=[2,4,6,9,13,18,25,34][slot]+j%4+(j>>2)*(1+tier);
const theme=[null,'林间','野雪','公园'][zone]+' · '+challengeLabels[goal];
chapters.push([name,unlock,len,drop,sky,theme,line,goal,n,dispatches[j][slot],{zone,width,wave,lift,section}])
})
}
for(const [i,row] of chapters.entries()){
const [name,unlock,len,drop,sky,theme,line,goal,n,story,peak]=row,zone=peak?.zone??1+(i>>3),slot=i%8,tier=slot>>1;
const ng=Math.round(len/64),pass=Math.ceil(ng*(.37+tier*.08)),turns=2+slot;
const sections=peak?peak.section.split(' '):[[],['守林站','杉木门','溪谷','林线小屋'],['雪檐口','浮雪碗','落日脊','冰河营地'],['试滑区','连招街','飞台区','落地区']][zone];
MAPS.push({name,unlock,len,drop,sky,theme,line,goal,story,zone,slot,sections,lift:peak?.lift||['','森林快线','云上吊厢','公园专线'][zone],en:['','GLADES','BACKCOUNTRY','PARK'][zone]+' / '+(slot+1),
grade:['初级道','中级道','高级道','黑道'][tier],start:[0,.24,.51,.765].map(v=>Math.round(v*len)),
goals:['穿过 '+pass+' 道旗门','干净换刃 '+turns+' 次',challengeGoal(goal,n)],req:[pass,turns,n],ng,par:Math.round(len/13),
width:(peak?.width||[0,18.8,23.4,21][zone])-.24*tier,spread:1.6+(i%3)*.32,raceGates:Math.round(len/(52-tier*1.9)),radius:5.7-tier*.48,shift:6.8+tier*.35,
bends:[[9+(i*7)%8,(peak?.wave||78)+(i*11)%37],[5+tier*1.25,42+(i*5)%17],[2.5+tier*.64,25+i%14]],
waves:[.68+tier*.8+zone*.21,.4+tier*.41],tint:[0,0xffb659,0xffa277,0x65ffd2,0xff88b6,0x88ccff,0x67ffdc,0xc297ff][sky]||0x7bddff,
tip:['','在树干间留出转弯空间','入粉雪后轻压刃走大弧','对准道具，滑上后回中'][zone]})
}
const skiTheme=id=>MAPS[id].sky??id;
const districts=[[1,3,0,4,2,5,6,7],...ranges.slice(1).map((_,area)=>(area+1)*8).map(first=>Array.from({length:8},(_,i)=>first+i))];
const sectorOf=id=>id>>3;
const stations=MAPS.map((_,id)=>id).sort((a,b)=>MAPS[a].unlock-MAPS[b].unlock);
const goalType=id=>MAPS[id].goal||['flip','air','time'][id];
let mapID=0,course=MAPS[0],TOTAL=0,SECTIONS=[],starts=[],gates=[],boardID=0,matchType='free',selectedSuit=0;
const part=d=>d<starts[1]?0:d<starts[2]?1:d<starts[3]?2:3;
for(const [id,side,width,a,period,phase] of [
[16,1,21,18,353,.45],[17,-1,19,21,321,1.6],[5,1,13,35,376,1.8],[6,-1,11,36,310,2.6],
[19,-1,16,26,330,2.5],[20,1,14,33,392,1.2],[22,1,12,32,308,2],[23,-1,10,36,349,.1],
[40,-1,20,18,302,1.1],[42,1,16,24,272,2.4],[45,-1,13,32,329,3.6],
[65,1,19,20,280,2.7],[67,-1,15,27,323,1.2],[80,1,20,18,264,2.1],
[113,-1,18,22,324,3.1],[114,1,16,26,343,1.6],[115,1,15,26,284,.4],[116,-1,13,32,327,1.1]
]){
const m=MAPS[id],grade=m.drop/m.len;
m.ridge={side,width,a,w:TWO/period,phase,q:TWO*Math.round(m.len/(period*.72))/m.len,amp:Math.min(grade*.79,.68-grade)};
}
function ridgeHeight(m,d){
const {q,phase,amp}=m.ridge;
return -m.drop*d/m.len+amp/q*(.74*(Math.sin(q*d+phase)-Math.sin(phase))+.13*Math.sin(2*q*d))
}
const elevation=(course,d)=>course.ridge?ridgeHeight(course,d):course.waves? -course.drop/course.len*d+course.waves[0]*Math.sin(PI*10*d/course.len)+course.waves[1]*Math.sin(PI*6*d/course.len)+.10*Math.sin(PI*40*d/course.len):-course.drop/course.len*d+(course===MAPS[1]?.82:1.58)*Math.sin(PI*12*d/course.len)+1.34*Math.sin(PI*6*d/course.len)+.112*Math.sin(PI*(course===MAPS[1]?38:70)*d/course.len);
const heightAt=d=>matchType==='adventure'?wildElevation(d):elevation(course,d);
const slopeAt=d=>(heightAt(d+.15)-heightAt(d-.15))/.3;
function centerAt(d,id=mapID){
if(matchType==='adventure'&&id===mapID)return wildLine(d);
const course=MAPS[id];
if(course.ridge){
const {a,w,phase}=course.ridge;
return a*smooth(40,156,d)*(Math.sin(d*w+phase)+.21*Math.sin(d*w*1.94-phase)+.37*Math.sin(d*w*.45))
}
if(course.bends){
let x=0;for(const [a,b] of course.bends)x+=a*Math.sin(d/b);
return x*smooth(-10,180,d)
}
if(id===1)return 7.2*Math.sin(d/84)+3.7*Math.sin(d/51)+7*Math.sin(d/43)*smooth(210,460,d);
if(id===2)return 12*Math.sin(d/67)+5.3*Math.sin(d/37)+14*Math.sin(d/56)*smooth(100,292,d)*smooth(1130,920,d)+10*Math.sin(d/32)*smooth(920,1190,d);
return 8*Math.sin(d/95)+2.8*Math.sin(d/53)+29*Math.sin((d-290)/77)*smooth(267,399,d)*smooth(843,714,d)-14*Math.sin((d-1090)/97)*smooth(1070,1310,d)
}
function ridgeHalf(m,d){
const t=d/m.len,{width,phase}=m.ridge;
const choke=Math.max(smooth(.076,.013,abs(t-.143)),smooth(.083,.017,abs(t-.49)),smooth(.071,.01,abs(t-.886)));
return mix(21,mix(16.4+2.25*Math.sin(d/61+phase)+1.5*Math.cos(d/31),width*.5,choke),smooth(67,110,d))
}
const halfAt=(d,id=mapID)=>matchType==='adventure'&&id===mapID?wildWidth(d):MAPS[id].ridge?ridgeHalf(MAPS[id],d):MAPS[id].width?MAPS[id].width+MAPS[id].spread*Math.sin(d/69):id===1?19.9+1.7*Math.sin(d/62):id===2?18.2+2.65*Math.sin(d/65):20.4+3.2*Math.sin(d/88)+3.6*smooth(810,900,d)*smooth(1240,1160,d);
const trailSurvey=[];
function survey(id=mapID){
if(trailSurvey[id])return trailSurvey[id];
const m=MAPS[id],chain=new Float64Array(m.len+1);
let narrow=Infinity,wide=0,maximum=0,steepAt=0;
for(let d=0;d<=m.len;d++){
const width=2*halfAt(d,id);
narrow=Math.min(narrow,width);wide=Math.max(wide,width);
if(!d)continue;
const dx=centerAt(d,id)-centerAt(d-1,id),dy=elevation(m,d-1)-elevation(m,d);
chain[d]=chain[d-1]+Math.hypot(1,dx,dy);
const angle=Math.atan2(dy,Math.hypot(1,dx))/rad;
if(angle>maximum){maximum=angle;steepAt=d}
}
const length=chain[m.len],avg=Math.asin(m.drop/length)/rad;
return trailSurvey[id]={chain,length,narrow,wide,avg,maximum,steepAt}
}
function mileage(d){
if(matchType==='adventure')return d;
const a=survey().chain,t=clamp(d,0,TOTAL),i=Math.floor(t);
return i===TOTAL?a[i]:mix(a[i],a[i+1],t-i)
}
const remainingMetres=d=>Math.round(survey().length-mileage(d));
const terrainPlans=[
[['jump',.23,1],['fox',.39,-1],['jump',.79,-1]],
[['hare',.22,1],['jump',.43,-1],['hare',.74,-1]],
[['pad',.15,1],['jump',.32,-1],['pad',.49,-1],['ice',.65,1],['jump',.81,1]],
[['fox',.16,-1],['ice',.33,1],['jump',.55,1],['pad',.76,-1]],
[['jump',.18,-1],['hare',.34,1],['jump',.53,1],['fox',.78,-1]],
[['ice',.14,-1],['jump',.30,1],['pad',.47,1],['fox',.6,1],['jump',.8,-1]],
[['pad',.14,-1],['ice',.27,1],['jump',.44,-1],['ice',.63,-1],['pad',.82,1]],
[['jump',.12,1],['ice',.27,-1],['pad',.4,1],['jump',.52,-1],['pad',.67,-1],['jump',.83,1]]
];
for(const c of MAPS.slice(8)){
const keys={t:'tree',l:'hare',p:'powder',b:'box',r:'rail',i:'ice',j:'jump',a:'big'};
terrainPlans.push([...c.line].map((letter,i)=>[keys[letter.toLowerCase()],(.12+.76*i/(c.line.length-1)),letter.toLowerCase()===letter?1:-1]))
}
let features=[],courseStyle='';
const styleKey=()=>['school','adventure','clinic'].includes(matchType)?matchType:matchType==='race'||matchType==='lan'?'race':matchType==='career'?'career':'ride';
function placeFeatures(){
courseStyle=styleKey();features=[];
if(courseStyle==='school')return;
const plan=terrainPlans[mapID];
const priority=k=>k==='jump'?2:k==='powder'?0:1;
for(const [kind,fraction,side] of course.ridge?[...plan].sort((a,b)=>priority(b[0])-priority(a[0])):plan){
if(!course.zone&&kind!=='jump'&&courseStyle!=='race')continue;
const big=kind==='big',jump=kind==='jump'||big,park=kind==='rail'||kind==='box',ice=kind==='ice',animal=kind==='hare'||kind==='fox';
let d=0,best=Infinity,launch;
for(let i=1;i<gates.length;i++){
const a=gates[i-1],b=gates[i],mid=Math.round(mix(a.d,b.d,jump?.43:.5));
if(starts.some(v=>abs(mid-v)<22)||features.some(e=>abs(e.d-mid)<(course.zone?56:85)))continue;
let landing;
if(course.ridge){
if((ice||kind==='pad'||animal)&&halfAt(mid)<9)continue;
if(jump){
let lo=-Infinity,hi=Infinity;
for(let n=-10;n<=40;n+=5){
const center=centerAt(mid+n),gap=halfAt(mid+n)-(n<=0?4.6:2.1);
lo=Math.max(lo,center-gap);hi=Math.min(hi,center+gap)
}
if(lo>hi)continue;
landing=clamp(centerAt(mid)+side*2.5,lo,hi)-centerAt(mid)
}
}
const cost=abs(mid-TOTAL*fraction)+(b.carve!=null||a.carve!=null?22:0);
if(cost<best){best=cost;d=mid;launch=landing}
}
if(!d)throw Error('地形间距不足 '+course.name);
const off=launch??side*(kind==='powder'&&course.ridge?Math.min(2.8,halfAt(d)*.27):big?1.7:jump?course.ridge?2.5:4.4:park?2.65:kind==='tree'?2+2.4*Math.sin(.13*d):ice?3:2.8),x=centerAt(d)+off;
if(course.zone){
const r=({box:1.68,rail:.64,tree:.87,powder:Math.min(7.5,halfAt(d)-abs(off)-1.1),big:4.8})[kind];
if(r){
const trunks=kind==='tree'?[x,...[-1,1].map(v=>centerAt(d)+v*(halfAt(d)-5.7+1.2*Math.sin(d*.14+v)))]:null;
features.push({kind:big?'jump':kind,d,x,side,off,r,park,big,trunks,animal:false,len:big?14:park?14:kind==='powder'?72:0,
height:big?2.45:kind==='rail'?.64:.42});
continue
}
}
features.push({kind,d,x,side:sg(off)||side,off,animal,r:jump?3:ice?4.2:animal?1.3:1.95,
height:jump?(mapID===1||mapID===3?.78:1.12):.97,len:ice?36:jump?9:0})
}
features.sort((a,b)=>a.d-b.d)
}
function crossingX(f,t,heat=0){
const phase=t*(f.kind==='hare'?.48:.39)+f.d*.27+heat*1.74;
return centerAt(f.d)+f.side*(halfAt(f.d)-1.8)*Math.sin(phase)
}
const icePatch=(f,d,x)=>f.kind==='ice'&&abs(d-f.d)<=f.len/2&&abs(x-centerAt(d)-f.off)<f.r;
const icy=(x,d)=>(mapID===0&&d>=870&&d<=1170&&abs(x-centerAt(d))<4.85)||features.some(f=>icePatch(f,d,x));
function rampRise(f,d,x){
return f.height*clamp(1+(d-f.d)/f.len)**1.75*smooth(f.r+.7,f.r-.2,abs(x-f.x))
}
const flipName=dir=>dir<0?'前空翻':'后空翻';
function flipAngle(s){
if(!s.somersault||!s.air)return 0;
const p=1-s.air/s.flipAt;
return s.somersault*(TWO*p-.64*Math.sin(TWO*p))
}
const spinLimit=(lip,t)=>lip<=1.4?1.5:t>=1.48?3:2;
function startAir(s,power,lip=0){
const flat=.36+.60*power;
let air=flat;
if(matchType==='free'||matchType==='career'){
if(boardID===2&&s.chargeType)air+=.058;
if(boardID===1)air-=.025
}
if(lip){
const forward=s.speed*Math.cos(s.yaw)/Math.hypot(1,slopeAt(s.d));
const v=clamp(forward*.17*lip+power*3.25,1.4,lip>1.4?7.55:5.55);
const rate=slopeAt(s.d)*forward;
air=(v+Math.sqrt(v*v+19.62*lip))/9.81;
for(let i=0;i<3;i++){
const diff=rate*air+heightAt(s.d)-heightAt(s.d+forward*air);
air=clamp((v+Math.sqrt(Math.max(0,v*v+19.62*(lip+diff))))/9.81,.46,lip>1.4?1.92:1.48)
}
}
if(matchType==='adventure')s.popPower=power;
s.onBox=0;s.air=s.airtime=air;s.takeoff=lip;s.loft=lip;s.lipLift=s.rampPitch=0;
s.autoTurn=0;s.fromButter=s.t-s.lastButter<1.55;s.lastButter=-10;
s.somersault=0;s.flipAt=0;s.spinLock=!!s.spin;
const cap=spinLimit(lip,air);
if(lip)s.spin=clamp(s.spin,-cap,cap);
else s.spin=clamp(s.spin,-1,1);
s.rate=s.spin*(lip?TWO:500*rad*flat)/air;s.spinStart=s.stance*PI;s.yawSpin=s.spinStart;s.grabTime=0;s.half=0;
s.airName=lip?'跳台':s.chargeType>0?'Nollie':s.chargeType<0?'Ollie':'Pop';
s.charging=0;s.jumpLatch=true;s.pivot=s.plant=s.foot=0;s.flipHold=false
}
const HIT_WINDOW=.45;
function impact(s,hard,what,sign){
s.contactLock=1.45;s.jolt=hard?.83:.4;s.stumble=hard?1:.52;
s.speed*=hard?.66:.92;s.yaw=clamp(s.yaw+sign*(hard?.19:.08),-.98,.98);
if(hard){
resetSurges(s);s.styleTime=0;s.charging=s.boost=s.lineBoost=s.burst=0;s.impact=HIT_WINDOW;s.impactName=what;s.impactSide=sign;
s.releaseTime=0
}else note(s,what,'稳住方向',.62)
}
function raceContact(s,pack){
if(!pack||s.d<38||s.safe||s.contactLock||s.air||s.lipLift||s.speed<3||s.impact)return;
for(const p of pack){
const a=p.state||p;
if(a===s||p.out||a.done||a.finished||a.fall||a.safe||a.air||a.lipLift||a.speed<3)continue;
const lag=p.tick==null?0:s.t-p.tick*DT;
if(abs(lag)>.23)continue;
const yaw=a.yaw??a.y,vx=Math.sin(yaw)*a.speed,vz=Math.cos(yaw)*a.speed;
const dx=a.x+vx*lag-s.x,dz=a.d+vz*lag-s.d;
if(abs(dz)>1.28||abs(dx)>.86||dx*dx+.45*dz*dz>.81)continue;
const across=s.speed*Math.sin(s.yaw)-vx,closing=s.speed*Math.cos(s.yaw)-vz;
if(dx*across+dz*closing<.06)continue;
const into=abs(Math.sin(s.yaw)*s.speed)>abs(vx)+.8&&dx*across>0;
const hard=s.speed>8&&((dz>.26&&closing>6.2)||(into&&abs(across)>7&&dz>-.22));
if(!hard&&dz<-.24&&!into)continue;
const side=-sg(dx||s.yaw||1);s.contacts++;
impact(s,hard,hard?'碰撞失衡':'擦肩',side);break
}
}
const closestTree=(f,x)=>f.trunks.reduce((a,b)=>abs(x-a)<abs(x-b)?a:b);
const parkRise=(f,d)=>f.height*smooth(7,4,abs(d-f.d));
function terrainContact(s,f,prev,dx,u){
if(f.kind==='tree'&&prev<f.d&&s.d>=f.d){
dx=s.x-closestTree(f,s.x);
if(abs(dx)<f.r+.28&&!s.safe){
if(s.speed>8){crash(s,'撞到松树','提前选线，从树干两侧穿过',sg(dx||1));return}
impact(s,false,'擦过树枝',sg(dx||1))
}else if(abs(dx)<7.5&&!s.fall&&!s.safe){
s.woods++;gain(s,9);add(s,'穿林 ×'+s.woods,110,'贴树通过 · 能量 +9',.82)
}
}
if(!f.park||s.air||s.fall)return;
if(prev<f.d-7&&s.d>=f.d-7&&abs(dx)<f.r+.27&&abs(s.yaw)<.46&&!s.impact&&!s.foot){
s.onBox=f.d;s.railBalance=dx/(f.r+.27)*.46;s.yaw*=.32
}
if(abs(s.d-f.d)<7&&abs(dx)<f.r+.25)s.lipLift=parkRise(f,s.d);
if(s.onBox!==f.d)return;
const rail=f.kind==='rail';
s.railBalance+=DT*(u.x*(rail?2.75:1.84)+.36*Math.sin(s.d*1.32)+.38*s.railBalance);
if(abs(s.railBalance)>1||u.y>.6||s.foot){
s.onBox=0;s.speed*=.84;s.stumble=.48;note(s,'提前下杆','方向回中，轻推修正',.84);return
}
s.x=mix(s.x,f.x+s.railBalance*f.r*.56,.12);s.yaw*=.86;s.lipLift=parkRise(f,s.d);
s.tactic=rail?'窄轨平衡':'宽箱滑行';
if(s.d>=f.d+7){
s.onBox=0;s.boxes++;if(rail)s.rails++;
gain(s,rail?32:20);s.burst=.86;
add(s,rail?'滑轨出杆':'滑箱完成',rail?470:260,'出杆提速',.96)
}
}
const journeyNames=['极光猎场','滚雪球谷','断云崖','赤狐林','裂镜湖','鹰栖岭'];
const supplyName={wing:'极光翼',eagle:'雪鹰',freeze:'冰封',rush:'闪电',spark:'雪星'};
const sector=360,journeyStage=d=>Math.floor(d/sector);
const itineraries=new Map(),wildWidths=[16,18,12,11,19,13],drops=[64,72,85,56,26,83];
function routePlan(block){
if(itineraries.has(block))return itineraries.get(block);
const order=[0,1,2,3,4,5],height=[0];
if(block){
let hash=(journeySeed^Math.imul(block,2654435761))>>>0;
for(let i=5;i>1;i--){
hash=(Math.imul(hash,1664525)+1013904223)>>>0;
const j=1+hash%i;
[order[i],order[j]]=[order[j],order[i]]
}
const cliff=order.indexOf(2);[order[cliff],order[2]]=[order[2],2];
if(order[1]===1)[order[1],order[5]]=[order[5],order[1]]
}
for(const k of order)height.push(height[height.length-1]+drops[k]);
if(itineraries.size>=4)itineraries.delete(itineraries.keys().next().value);
const plan={order,height,layouts:order.map((_,i)=>wildLayout(block*6+i))};itineraries.set(block,plan);return plan
}
function wildZone(d){
const stage=journeyStage(Math.max(0,d));
return routePlan(Math.floor(stage/6)).order[stage%6]
}
const wildPowder=d=>wildZone(d)===1&&d%sector>109||wildZone(d)===5&&d%sector>127;
function wildWidth(d){
const k=wildZone(d),z=d%sector;
const shape=stretch(journeyStage(d));
const contour=shape.width*smooth(0,92,z)*smooth(315,244,z);
const w=contour+mix(wildWidths[k],wildWidths[wildZone(d+sector)],smooth(315,360,z))-2.1*smooth(76,35,abs(z-212))-.8*smooth(400,3100,d)
return shape.place<0?w:mix(w,Math.max(10.6,w),smooth(0,52,z)*smooth(300,240,z))
}
const wildGrade=drops.map((drop,k)=>((k===4?2.8:7.49)*TWO-drop)/sector);
function wildElevation(d){
const stage=journeyStage(Math.max(0,d)),block=Math.floor(stage/6),plan=routePlan(block);
const k=plan.order[stage%6],z=d%sector,w=TWO*z/sector;
const undulation=k===4?2.8*Math.sin(w):2.2*Math.sin(2*w)+1.03*Math.sin(3*w);
let y=-block*386-plan.height[stage%6]-drops[k]*z/sector+undulation;
const offset=z<sector/2?z:z-sector;
if(abs(offset)<32&&d>offset){
const other=wildZone(d-offset+(offset>=0?-1:0));
y+=(wildGrade[other]-wildGrade[k])*.5*offset*(1-abs(offset)/32)**2
}
return y
}
const events=['夜行列车','冰河破晓','山谷救援'];
const expeditionAt=lap=>lap*sector*6+5*sector-62;
const expeditionType=lap=>(journeySeed%3+lap)%3;
const trainGaps=[57,96],iceGaps=[64,103],iceBeds=[[29,62],[66,101],[105,135]];
const trainShift=(p,t)=>clamp(p-22,0,130)*.19+1.4*Math.sin(t*.68);
const floeX=(i,t)=>[.8,3.8,.8][i]+1.6*Math.sin(i*2.4+t*1.26);
const forking=d=>d>=0&&d%(6*sector)>=680&&d%(6*sector)<816;
function expedition(d){
const lap=Math.floor(d/(sector*6)),p=d-expeditionAt(lap);
return p>=-28&&p<166?{p,lap,type:expeditionType(lap)}:null
}
function winEvent(s,i){
discover(s,8+i);s.eventWins++;s.souvenirs|=1<<i;gain(s,40);s.boost=s.boostTotal=1.35;
add(s,events[i],650,'纪念章　·　雪币 +25',1.45)
}
function eventStep(s,prev){
const e=expedition(s.d);
if(!e)return;
const {lap,p,type}=e,old=p-(s.d-prev);
if(s.eventLap!==lap){
s.eventLap=lap;s.eventMiss=s.onTrain=s.beacon=0;s.crossed=0;s.rescueBy=0
}
if(s.eventMiss){
if(type===0&&p<152&&s.x>.55){s.x=.55;s.yaw=Math.min(0,s.yaw)}
if(type===1&&p<135&&s.x> -4.7){s.x=-4.7;s.yaw=Math.min(0,s.yaw)}
return
}
if(p<0)return;
function miss(why,hint){
s.eventMiss=1;s.onTrain=0;
if(why){
crash(s,why,hint);
if(!s.finished){s.rejoin=-7;s.bridge=s.d+3}
}else note(s,'沿岸滑行','前方汇合',.92)
}
if(type===0){
const q=p-trainShift(p,s.t);
if(!s.onTrain&&q>=14&&q<24&&abs(s.x-4)<2.2&&!s.air)s.onTrain=1;
if(!s.onTrain){
if(q>=24){s.eventMiss=1;s.x=Math.min(.55,s.x);note(s,'沿线滑行','前方汇合',.92)}
return
}
if(abs(s.x-4)>2.65){
if(q>27&&q<108)miss('滑出车顶','站稳中线再跳');
else if(q<28)miss();
else {s.onTrain=0;s.eventMiss=1;if(s.crossed===2)winEvent(s,type)}
return
}
s.lipLift=3.05*smooth(14,30,q)*smooth(132,113,q);
for(const gap of trainGaps){
if(abs(q-gap)<1.6&&s.loft<.08){miss('踩空车厢','接缝前蓄力松跳');return}
}
if(q>=trainGaps[s.crossed]+1.6)s.crossed++;
if(q>=132){s.onTrain=0;s.eventMiss=1;if(s.crossed===2)winEvent(s,type)}
}else if(type===1){
if(p<29)return;
if(s.x< -4.5){miss();return}
if(p>=135){s.eventMiss=1;if(s.crossed===2)winEvent(s,type);return}
const i=iceBeds.findIndex(([a,b])=>p>=a&&p<=b);
if(!s.air&&(i<0||abs(s.x-floeX(i,s.t))>3.8)){
miss('落入冰河','看准浮冰，提前松跳');return
}
if(i>s.crossed&&!s.air)s.crossed=i
}else{
if(old<35&&p>=35){
if(abs(s.x+3)>3){s.eventMiss=1;note(s,'错过信标','继续滑行');return}
s.beacon=1;s.rescueBy=s.t+11.5;note(s,'接到信标','跟随橙烟',1.1)
}
if(s.beacon&&s.t>s.rescueBy){s.eventMiss=1;note(s,'救援超时','巡逻队已接手');return}
if(old<91&&p>=91&&s.beacon&&abs(s.x-4)<3.2){s.beacon=2;gain(s,25);note(s,'定位成功','左侧接应',1)}
if(old<142&&p>=142){
s.eventMiss=1;
if(s.beacon===2&&abs(s.x+3)<3.8&&s.loft<1.5)winEvent(s,type);
else note(s,'错过救援','下次跟紧橙烟')
}
}
}
const sightTasks=['接住吊索','超越飞机','避开矿车','追上浪脊','踩亮三拍','敲响古钟','接住温泉橘','越过热泉','跃上云环','飞越脚印','跟紧狐迹','穿过鹿群'];
const sightMarks=[96,151,206];
function sightLane(id,j,t){
if(id===2||id===11)return 3.5+3.25*Math.sin(t*(id===2?1.2:.86)+j*2.4);
if(id===3)return 1+4*Math.sin(t*.65+j);
if(id===6)return 2+Math.sin(t*.96+j*PI)*3.6;
return (j===1?-2.4:3.6)
}
function winSight(s,id){
if(s.sight!==1)return;
s.sight=2;discover(s,11+id);s.sightWins++;s.travelBonus+=30;gain(s,30);
s.burst=1.15;add(s,wildPlaces[id],520,'雪币 +30',1.2)
}
const jetTime=d=>stretch(journeyStage(d)).storm===4?12.4:wildZone(d)===1?11.3:10.2;
function sightStep(s,prev){
const stage=journeyStage(s.d),id=stretch(stage).place;
if(id<0)return;
const z=s.d-stage*sector,passed=m=>z>=m&&prev<stage*sector+m;
if(s.sightStage!==stage){
s.sightStage=stage;s.sight=0;s.sightCount=0;s.sightStart=0;s.releaseAt=0;s.releaseX=0
}
if(passed(58)){
s.sight=abs(contact(s)-3.6)<3.25&&!s.air?1:-1;
s.sightStart=s.t;
if(s.sight===1&&id===0){
s.rideLift=1;s.air=s.airtime=8;s.speed=20;s.tactic='直升机吊运';
s.angle=s.yaw=s.edge=s.slip=s.charging=s.spin=s.rate=s.pivot=s.plant=s.foot=s.somersault=s.grab=s.takeoff=s.turnLoad=0;
s.yawSpin=s.spinStart=s.stance*PI;s.jumpLatch=true
}
}
if(s.sight!==1||id===0)return;
if(id===1){
if(passed(224)){if(s.t-s.sightStart<=jetTime(s.d))winSight(s,id);else s.sight=-1}
}else if(id===8||id===9){
if(passed(126)){
if(s.air&&s.takeoff>1.4&&s.loft>1.4&&abs(s.x-2)<3.6&&(id===9||s.popPower>.18))s.sightCount++;
else s.sight=-1
}
if(s.sightCount&&!s.air)winSight(s,id)
}else if(id===10){
if(passed(218)){if(s.foxRun===3)winSight(s,id);else s.sight=-1}
}else{
for(let j=0;j<3;j++){
if(!passed(sightMarks[j]))continue;
const dx=abs(s.x-sightLane(id,j,s.t));
if(id===2&&dx<1.83&&s.loft<1.42){
crash(s,'擦到矿车','看轨道，绕到矿车后面');s.sight=-1;return
}
if(id===11&&dx<2.2){s.sight=-1;note(s,'鹿群先行','减速让行',1);return}
const hit=id===11||id===2?s.x> -2.8:id===7?dx<3.25&&s.loft>.14:dx<(id===5?2.5:3.05)&&s.loft<1.8;
if(hit){s.sightCount++;gain(s,9);s.chime=(s.chime||0)+1;
if(j<2)note(s,sightTasks[id],s.sightCount+' / 3',.68)
}
if(j===2){if(s.sightCount===3)winSight(s,id);else s.sight=-1}
}
}
}
function ropeStep(s,u,dt){
const z=s.d%sector;
if(!s.releaseAt&&(z>=207||z>94&&u.jump&&!s.old.jump)){s.releaseAt=z;s.releaseX=s.x}
s.yaw=approach(s.yaw,u.x*.41,6,dt);
s.x=clamp(s.x+Math.sin(s.yaw)*20*dt,-7,7);
s.d+=20*dt;s.snowTicks++;s.snowMeters+=20*dt;s.peak=Math.max(s.peak,20);
s.loft=8.2*smooth(58,91,z)*(s.releaseAt?smooth(24,0,z-s.releaseAt):1);
s.air=Math.max(.01,s.air-dt);
if(s.releaseAt&&z>=s.releaseAt+24){
s.rideLift=s.loft=s.air=s.airtime=s.yaw=0;s.landing=1;s.speed=15;s.tactic='着陆';
if(abs(s.x+2)<3.5&&abs(z-197)<13)winSight(s,0);
else{s.sight=-1;note(s,'平稳着陆','继续滑行',.85)}
}
s.old={...u};return true
}
function rotorGain(s){
const i=journeyStage(s.d),id=stretch(i).place,z=s.d%sector;
if(id!==0&&id!==1)return 0;
const on=s.sightStage===i&&s.sight>0;
const end=on?id===1?224:s.releaseAt||207:58;
return smooth(2,55,z)*smooth(end+44,end,z)*(id===1?.65:1)
}
function sightCue(s,jump){
const stage=journeyStage(s.d),id=stretch(stage).place,z=s.d%sector;
if(id<0||z>236)return '';
if(z<58)return '← 缓坡　/　'+sightTasks[id]+' →';
if(s.sight!==1)return '';
if(id===0)return s.releaseAt?'看准落点':z<160?'← 对准金色雪圈':jump+'　·　松索降落';
if(id===1)return '收身轻摆　'+Math.max(0,jetTime(s.d)-(s.t-s.sightStart)).toFixed(1)+' s';
if(id===8||id===9)return z<115?'对准跳台　·　按住'+jump:'稳住落地';
if(id===10)return '';
const i=sightMarks.findIndex(m=>m>=z);
if(i===-1)return '';
const dx=sightLane(id,i,s.t)-s.x,avoid=id===2||id===11;
return sightTasks[id]+'　'+(avoid?(abs(dx)>2.4?'↑':dx>0?'←':'→'):abs(dx)>2?(dx>0?'→':'←'):id===7?jump:'↑')+'　'+Math.ceil(sightMarks[i]-z)+' m'
}

function forkStep(s,prev){
const z=s.d%(6*sector);
if(!forking(s.d))return;
if(z-(s.d-prev)<680||!s.branch){s.branch=s.x>=3?'high':'low';s.branchClean=true}
if(z>=680&&z<802){
if(s.branch==='low'&&z<718&&!s.air){s.x=mix(s.x,-2.3,.009);s.yaw*=.965}
const sign=s.branch==='high'?1:-1;
if((s.x-2)*sign<.65){s.x=2+.65*sign;s.yaw=sign*.06}
}
if(s.branch==='low'){
if(z>710&&z<800)s.powder=true;
for(const [gate,x] of [[723,-2.1],[774,-3.6]]){
if(z>=gate&&z-(s.d-prev)<gate&&abs(s.x-x)>3.65&&s.loft<2){
crash(s,'擦到林口','贴着绿灯穿林');return
}
}
}
if(z>=806&&z-(s.d-prev)<806){
if(s.branch==='high'&&s.clearLap===Math.floor(s.d/(6*sector))&&abs(s.x-6)<3.6){
s.souvenirs|=8;collectSupply(s,'rush');gain(s,30);note(s,'峡谷飞越','补给到手')
}else if(s.branch==='low'&&s.branchClean){discover(s,1);s.forestRuns++;gain(s,18);note(s,'穿过林场','能量 +18')}
}
}

const journeyZone=d=>d<sector?'初雪缓坡':journeyNames[wildZone(d)];
const distanceText=d=>Math.floor(d).toLocaleString('en-US')+' m';
function bestText(s){
const gap=(s.previousBest||0)-Math.floor(s.d);
if(s.previousBest&&gap>=0&&gap<80&&!quietSlope(s.d))return '距新纪录  '+distanceText(gap+1);
return (s.week!=null?'本周最佳':'历史最佳')+'  '+(s.previousBest?distanceText(s.previousBest):'—')
}
const wolves=d=>journeyStage(d)%2===0;
const rollerX=(f,t)=>f.x+f.side*f.swing*Math.sin(f.phase+t*f.rate);
let journeySeed=1,journeyNext=0,journeyFlag=0;
function plantFlag(){
features.push({kind:'personal',x:centerAt(journeyFlag),d:journeyFlag,r:0});
features.sort((a,b)=>a.d-b.d);journeyFlag=0
}
const middleBend=stage=>stage<2?212:[204,212,220][((journeySeed>>>4)+stage*7)%3];
const journeySign=stage=>((journeySeed>>>(stage%24))&1)?1:-1;
function snowHash(i,salt=0){
let h=journeySeed^Math.imul(i+37,0x9e3779b1)^Math.imul(salt+5,0x85ebca6b);
h=Math.imul(h^(h>>>16),0x7feb352d);
h=Math.imul(h^(h>>>15),0x846ca68b);
return (h^(h>>>16))>>>0
}
const wildPlaces=['云端索降','疾风跑道','蓝冰矿洞','雪浪追光','雪夜电音节','冰封钟楼','向阳温泉','熔岩雪脊','云海浮岛','雪怪脚印','月光粉雪谷','鹿群迁徙'];
const logLabels=['飞越峡谷','穿过林场','雪狐领跑','逃离雪崩','甩开狼群','雪鹰带飞','三环全中','黄金捷径',...events,...wildPlaces,'初雪腾空'];
const surveyBit=i=>1<<i;
function discover(s,id){
const bit=surveyBit(id);
if(!(s.seen&bit)){s.seen|=bit;s.finds++;s.lastFind=id}
}
function wildLayout(stage){
const h=snowHash(stage),lap=Math.floor(stage/6),slot=stage%6;
const visit=lap>0&&(slot===(lap===1?1:snowHash(lap,74)%2)||slot===3&&lap%2===1);
const serial=lap-1+Math.floor(lap/2)+Number(slot===3);
const place=visit?(snowHash(0,7)%12+serial*[1,5,7,11][snowHash(0,9)%4])%12:-1;
const rest=slot===4&&lap%2===0;
const n=visit||rest?0:slot===3?2:stage<6?3:2+(h&1);
const end=slot===3?223:stage<6?260:248+(h>>>5)%15;
const start=stage<6?164:157+(h>>>10)%13;
const mid=stage<6?middleBend(stage):Math.round((start+end)/2)+(h>>>15)%9-4;
const turns=stage===1?[123,164,212,260]:!n?[]:n===2?[start+5,end-5]:[start,mid,end];
return {place,rest,turns,swing:stage<6?6.8:6+(h>>>20)%22*.1,
width:stage<6?0:((h>>>12)%7-3)*.55,sign:journeySign(stage)*(stage===1?-1:1),
storm:stage<5||rest?0:slot===3?1:1+snowHash(stage,43)%5}
}
function stretch(stage){
const i=Math.max(0,stage);
return routePlan(Math.floor(i/6)).layouts[i%6]
}
const ridgePeriod=12*sector;
const quietSlope=d=>d%ridgePeriod>=1304&&d%ridgePeriod<1710;
const eveningLight=d=>smooth(1285,1430,d%ridgePeriod)*smooth(1840,1655,d%ridgePeriod);
function skyWeather(d){
const i=journeyStage(d),a=stretch(i),z=d-i*sector;
const force=smooth(0,66,z)*smooth(340,256,z);
const day=a.place===6||a.place===8||a.place===11?force:0;
const sunset=a.place===7?.82*force:eveningLight(d);
const dusk=(1-Math.cos(Math.max(0,d-1580)*TWO/6120))*.5*(1-sunset)*(1-day);
const storm=a.storm,wind=(storm===3?1:storm===1?.44:0)*force*a.sign;
return {storm,wind,dusk,sunset,day,mist:(storm===2?.87:storm===1?.42:0)*force,
flakes:(storm===1?1:storm===4?.62:storm===3?.2:0)*force,force}
}
function wildLine(d){
if(d<=0)return 0;
const {turns,swing,sign,rest}=stretch(journeyStage(d)),z=d%sector;
if(!turns.length)return rest?sign*4*Math.sin(PI*z/sector)**2:0;
const start=turns[0],end=turns[turns.length-1];
const lead=start<130?40:50;
if(z<start-lead||z>end+50)return 0;
if(z<=start)return sign*swing*smooth(start-lead,start,z);
if(z>=end)return sign*swing*(turns.length%2?1:-1)*smooth(end+50,end,z);
let k=0;while(z>=turns[k+1])k++;
return sign*swing*Math.cos(PI*(k+(z-turns[k])/(turns[k+1]-turns[k])))
}
function nextBend(d){
const z=d%sector;
if(z<83||z>=264)return;
return features.find(f=>f.kind==='bend'&&f.d>d&&f.d-d<=f.span)
}
function bendGuide(s,f,steer,dt,manual){
const left=f.d-s.d;
if(s.arcLen>=1.6&&s.arcSide===f.side&&s.edge*f.side>.24&&abs(s.slip)<.14&&steer*f.side>.15){s.carveSeal=f.d;if(manual)s.manualSeal=f.d}
if(s.edge*f.side<.1||steer*f.side<.15)return;
const wanted=clamp(Math.atan2(f.x-s.x,Math.max(7,left)),-.8,.8);
s.yaw=approach(s.yaw,wanted,8,dt)
}

function extendJourney(d){
if(journeyFlag&&journeyFlag<=d+600)plantFlag();
if(journeyNext*sector>d+780)return;
features=features.filter(f=>f.d>d-540);
while(journeyNext*sector<=d+780){
const stage=journeyNext++,base=stage*sector,zone=wildZone(base),shape=stretch(stage);
let hash=(journeySeed+Math.imul(stage,2654435761))>>>0;
const draw=()=>((hash=(Math.imul(hash,1664525)+1013904223)>>>0)/4294967296);
const side=draw()<.5?-1:1;
function place(at,kind,r,off=0,extra={}){
const d=base+at;
const room=halfAt(d)-r-.24;
if(kind==='ring'||kind==='paw')off=clamp(off,-room,room);
const x=centerAt(d)+off;
features.push({kind,r,d,x,off,side,...extra})
}
const item=(at,type,off,drop=false)=>place(at,'item',type==='wing'||type==='eagle'?2.8:2.25,off,{type,drop});
const guest=(at,role)=>place(at,'guest',role==='dash'?1.12:role==='spill'?1.93:1.65,side*.65,{role});
function wing(at,lane){
item(at,zone===5||stage===6&&(journeySeed&2)?'eagle':'wing',lane);
for(let j=0;j<3;j++)place(at+23+21*j,'ring',3.4,lane+(j===1?side*3.95:0),{n:j,y:j===1?8.95:8.2})
}
function obstacle(at,kind,sign=side){
const w=halfAt(base+at),off=sign*(2.1+draw()*2);
if(kind==='ball')place(at,kind,2.32,0,{swing:w-2.7,phase:draw()*TWO,rate:.74+Math.min(.48,stage*.045)});
if(kind==='wall')place(at,kind,Math.max(3.7,5.3-stage*.16),sign*(3+draw()*2));
if(kind==='tree'){
const mid=centerAt(base+at);
place(at,kind,1,off,{trunks:[mid+off,mid-sign*5.4,...(stage>=5?[mid+sign*8.3]:[])]})
}
if(kind==='ice')place(at,kind,4.2,off,{len:36});
if(kind==='pad')place(at,kind,2.1,off,{height:.97});
if(kind==='fox'||kind==='hare')place(at,kind,1.3,0,{animal:true});
if(kind==='jump')place(at,kind,4.5,off*.4,{big:true,height:2.45,len:14})
}
if(stage===0){
for(let i=0;i<3;i++)item(28+28*i,'spark',journeySign(0)*[0,-2.6,2.6][i])
place(109,'fox',1.3,0,{animal:true,guide:true});
place(308,'jump',5,0,{len:12,height:1.08,first:true})
}else if(shape.place>=0){
place(147,'vista',0,0,{id:shape.place});
if(shape.place===9||shape.place===8)place(115,'jump',4.1,2,{len:14,height:2.12,big:true});
if(shape.place===10)for(let i=0;i<3;i++)place(78+i*68,'paw',2.9,i===1?-2.5:3.6,{n:i})
}else if(shape.rest){
place(277,'viaduct',0);
}else if(stage===1){
guest(15,'board');
guest(74,'selfie')
}else if(stage%6===4){
for(let j=0;j<2;j++)place(51+j*53,'lake',Math.min(6.4,halfAt(base+51+j*53)-3.3),side*(j?-3.1:3.1),{side:j?-side:side})
}else if(stage%6===5){
place(15,'expedition',0,0,{typeID:expeditionType(Math.floor(stage/6))})
}else if(zone===0||zone===5){
wing(30,side*3.8);if(stage!==6)obstacle(79,'ball')
}else if(zone===2){
place(49,'jump',3.2,6,{big:true,height:2.6,len:15,chasm:13,branch:true});
place(70,'arch',0,6)
}else if(zone===3){
for(let j=0;j<3;j++)place(32+32*j,'paw',2.5,(1-j)*side*4,{n:j});
place(63,'tree',1,5,{trunks:[-6.2,5.3,8]})
}else if(zone===4){
for(let j=0;j<2;j++)place(51+j*53,'lake',Math.min(6.4,halfAt(base+51+j*53)-3.3),side*(j?-3.1:3.1),{side:j?-side:side})
}else{
obstacle(42,'ball');item(70,'freeze',side*2.8,true);
obstacle(100,'pad',-side)
}
for(const [i,at] of shape.turns.entries()){
const span=i?at-shape.turns[i-1]:stage===1?40:48;
const r=stage===0?7:Math.max(3.95,5.6-stage*.16);
place(at,'bend',r,0,{side:shape.sign*(i%2?-1:1),span,warmup:stage===0})
}
if(stage===0||stage%6===3||shape.rest||(shape.place>=0&&stage%6!==1))continue;
if(stage===2||stage===6||stage===8){
guest(320,stage===2?'spill':stage===8?'dash':'duck');continue
}
if(stage%6===4)continue;
if(stage>6&&stage%6!==1&&draw()<.38){
guest(320,['selfie','spill','dash','duck'][Math.floor(draw()*4)]);continue
}
if(stage%6===1){
place(295,'fork',0);place(320,'split',1.82,6);continue
}
if(stage%6===0&&stage>0){
obstacle(43,'ice',-side);
}
if(stage===5||stage%3===2&&draw()<.85||stage%5===4){
place(320,'rock',0,0,{duration:3.3+draw()*1.1});continue
}
if(draw()<.42){
place(320,'split',1.82,side*6.5);continue
}
item(298,'rush',-journeySign(stage)*3,stage%2===0);
const choices=[['ball','ball'],['hare','pad'],['wall','tree'],['fox','jump'],['ball','pad'],['wall','hare']][zone];
obstacle(322,choices[draw()<.5?0:1])
}
features.sort((a,b)=>a.d-b.d)
}
function collectSupply(s,type){
s.supplies++;
if(type==='spark'){
const full=++s.sparks===3,charge=Math.min(100-s.energy,full?100:25);
gain(s,charge);
note(s,full?'雪星集齐':'雪星　'+s.sparks+' / 3',s.energy===100?'冲刺已就绪':'冲刺能量 +'+charge,full?1.2:.78);
return
}
if(type==='wing'||type==='eagle'){
s.eagle=type==='eagle';if(s.eagle)discover(s,5);
s.glide=4.4;s.flightLane=contact(s);s.flights++;s.ringRun=0;
s.air=s.airtime=s.glide;s.somersault=s.spin=s.rate=s.angle=s.pivot=s.foot=s.autoTurn=s.charging=s.press=s.edge=s.slip=s.lipLift=s.rampPitch=s.takeoff=s.impact=0;
s.spinStart=s.yawSpin=s.stance*PI;s.airName=supplyName[type];s.jumpLatch=true;s.delay=s.grab=s.pressT=s.chargeType=s.bank=s.rollOver=0;
s.speed=20;s.flatRun=s.danger=0;s.hazard=s.warning='';return
}
if(type==='freeze')s.freeze=2.6;
else{s.boost=Math.max(s.boost,2.35);s.boostTotal=2.35;s.boosts++}
note(s,supplyName[type],type==='rush'?'自动加速':'暂停追击 2.6 秒',1.05)
}
function rockTick(s,u,dt){
if(!s.rockD){
const f=features.find(f=>f.kind==='rock'&&f.d>s.rockDone&&f.d-s.d<=52&&f.d>=s.d);
if(!f)return false;
s.rockD=f.d;s.wave=f.duration;s.tipT=0;s.hunt='';
}
if(!s.stop||s.air)return false;
s.yaw=approach(s.yaw,0,7,dt);s.slip=approach(s.slip,1.35,8,dt);
s.low=.42;s.speed=s.drive=s.edge=s.turnLoad=s.foot=s.charging=s.pivot=0;
s.old={...u};s.tactic='等待落石';
if(s.wave>0){s.wave=Math.max(0,s.wave-dt);return true}
s.tactic='可以通行';
if(u.y>=-.3)return true;
s.rockDone=s.rockD;s.rockD=0;s.stop=false;s.slip=0;s.speed=7;
s.blocked=true;s.landing=.65;return false
}
function endHunt(s){
s.retreat=s.hunt;s.exitAt=s.t;s.hunt='';discover(s,s.retreat==='wolf'?4:3);s.escapes++;
note(s,s.retreat==='wolf'?'甩开狼群':'雪崩已停','安全脱险',.95)
}
const pursuitStart=stage=>stage<3||stretch(stage).rest||stretch(stage).place>=0||stage===6||stage%6===5||stage%6===2||stage%6===1?Infinity:
stage===3||stage===4?112:36+(stage*17)%60;
function pursuitTick(s,dt){
const stage=journeyStage(s.d),z=s.d%sector;
if(s.huntStage!==stage&&z>=pursuitStart(stage)&&z<130){
s.huntStage=stage;
s.hunt=wolves(s.d)?'wolf':'slide';s.gap=28;s.huntTime=10.5;
note(s,s.hunt==='wolf'?'狼群出没':'雪崩来袭','穿弯门拉开距离',1.45)
}
if(!s.hunt)return;
s.huntTime-=dt;
if(s.gap>=36||s.huntTime<=0||z>=(stage%6===3?223:258)){endHunt(s);return}
if(s.freeze<=0)s.gap-=(14.5+Math.min(5,stage*.45))*dt;
if(s.gap<=0&&!s.safe&&!s.glide){
const wolf=s.hunt==='wolf';
s.retreat=s.hunt;s.exitAt=s.t;s.hunt='';
crash(s,wolf?'被狼群追上':'被雪崩卷入','压刃穿过弯门，攒满能量冲刺')
}
}
function chaseTick(s,u,dt){
if(rockTick(s,u,dt))return true;
if(s.rideLift&&ropeStep(s,u,dt))return true;
if(!s.rockD)pursuitTick(s,dt);
if(s.fall||s.finished)return true;
s.freeze=Math.max(0,s.freeze-dt);
if(!s.glide)return false;
const prev=s.d,z=Math.min(dt,s.glide);
s.d+=20*z;s.gap=Math.min(60,s.gap+20*z);s.glide=s.air=Math.max(0,s.glide-dt);
s.snowTicks++;s.snowMeters+=20*z;s.peak=Math.max(s.peak,20);
s.yaw=approach(s.yaw,u.x*.48,7,dt);s.flightLane=clamp(s.flightLane+Math.sin(s.yaw)*20*z,-8,8);
s.x=centerAt(s.d)+s.flightLane;
s.loft=8*smooth(4.4,3.05,s.glide)*smooth(0,1.35,s.glide);s.tactic=s.eagle?'雪鹰带飞':'极光滑翔';
slopeEvents(s,u,prev);
if(!s.glide){
s.yaw=Math.atan((centerAt(s.d+14)-centerAt(s.d))/14)-s.flightLane*.035;
s.landing=1;s.safe=.6;s.speed=16.5;s.airtime=0;s.old={...u};
if(s.ringRun===3){discover(s,6);s.triples++;s.boost=s.boostTotal=1.8;add(s,'三环全中',500,'落地喷射')}
else note(s,'滑翔落地','穿环 '+s.ringRun+' / 3',.85)
}
return true
}
const guestLabels={
board:['雪板滑落','被滑落的雪板绊倒','向两边绕，或点跳跨过去'],
selfie:['前方自拍','撞上自拍滑手','留出自拍杆的距离，提前绕行'],
spill:['新手失衡','撞上摔倒的滑手','看准横过来的雪板，从侧面绕行'],
dash:['双板直冲','与双板滑手相撞','让两人先过，从队尾绕行'],
duck:['雪圈横穿','撞上鸭鸭雪圈','减速，等雪圈滑过再出发']
};
function guestPose(f,s,i=0){
const v=s.visitor,p=v?.d===f.d?Math.max(0,(s.t-v.t)*v.pace):0;
let x=f.x,d=f.d,fall=0,out=false;
if(f.role==='board'){
x+=f.side*(1.8*Math.sin(p*.048)-1.1);
d+=clamp((p-47)*.18,-7,9)
}else if(f.role==='dash'){
const q=p-i*6;
d+=q*.46-24;
x+=f.side*(8.1-8.1*smooth(1,46,q)+(i?1.15:-1.15)+12*smooth(63,107,q));
out=q>107
}else if(f.role==='spill'){
fall=smooth(13,26,p);
x+=f.side*3.6*(1-smooth(4,32,p));
d-=10*(1-smooth(-4,35,p))
}else if(f.role==='duck'){
x+=f.side*(54-p)*.33;d+=(p-54)*.15;
out=abs(x-centerAt(d))>halfAt(d)+1
}
return {x,d,fall,out,p}
}
function guestStep(s,f){
if(s.visitor?.d!==f.d)s.visitor={d:f.d,t:s.t,pace:clamp(s.speed,11,24),role:f.role,side:f.side};
let clear=true;
for(let i=0;i<(f.role==='dash'?2:1);i++){
const a=guestPose(f,s,i),dz=a.d-s.d;
if(a.out&&a.p>54||dz< -2.4)continue;
clear=false;
if(a.out||abs(dz)>2||s.loft>(f.role==='board'?.16:f.role==='duck'?1.35:1.95-a.fall*.8))continue;
if(((a.x-s.x)/f.r)**2+(dz/1.66)**2<1){
const [,why,tip]=guestLabels[f.role];
s.passedGuest=f.d;crash(s,why,tip,sg(s.x-a.x));return
}
}
if(clear){
s.passedGuest=f.d;
if(!s.safe){gain(s,8);note(s,'安全避让','能量 +8',.82)}
}
}
function guestCue(s){
const v=s.visitor;
if(!v||s.passedGuest===v.d||s.d>v.d+36)return '';
const {role,d,side}=v,p=(s.t-v.t)*v.pace;
if(role==='board')return '雪板滑落　·　绕开或轻跳';
if(role==='duck')return '雪圈横穿　·　减速让行';
const label=role==='spill'&&p>=20?'前方有人摔倒':guestLabels[role][0];
const left=d-s.d+(role==='dash'?p*.46-24:role==='spill'?-10*(1-smooth(-4,35,p)):0);
const dir=role==='dash'?-side:abs(s.x)>.9?sg(s.x):-side;
return label+'　'+Math.max(1,Math.ceil(left))+' m　'+(dir<0?'← 左绕':'右绕 →')
}
function slopeEvents(s,u,prev){
s.lipLift=s.rampPitch=0;
if(matchType==='adventure'){
forkStep(s,prev);eventStep(s,prev);if(!s.fall)sightStep(s,prev);
if(s.fall||s.finished)return;
}
for(const f of features){
if(f.kind==='guest'){
if(f.d-s.d<=54&&f.d-s.d>=-36&&s.passedGuest!==f.d)guestStep(s,f);
if(s.fall)return;
continue
}
if(f.d<prev-(f.chasm||8)||f.d>s.d+15)continue;
const dx=s.x-f.x;
if(f.kind==='rock'&&s.rockD===f.d&&s.d>=f.d-9){
s.d=f.d-9;s.safe=s.speed=0;s.stop=true;
crash(s,'闯入落石区','红线前刹停，绿灯后出发');return
}
if(f.kind==='ring'){
if(prev<f.d&&s.d>=f.d&&s.glide&&Math.hypot(dx,s.loft+.9-f.y)<f.r){
s.rings++;s.ringRun++;gain(s,20);add(s,'穿环 ×'+s.ringRun,150,'能量 +20')
}
continue
}
if(s.glide)continue;
if(f.kind==='paw'&&prev<f.d&&s.d>=f.d){
if(!f.n)s.foxRun=0;
if(abs(dx)<f.r&&s.loft<1){
s.foxRun++;gain(s,12);
if(s.foxRun===3){
discover(s,2);s.foxWins++;s.boost=s.boostTotal=1.7;add(s,'雪狐领跑',480,'追踪成功 · 加速')
}else note(s,'狐迹 '+s.foxRun+' / 3','能量 +12',.7)
}
continue
}
if(f.kind==='split'&&prev<f.d&&s.d>=f.d){
if(abs(dx)<f.r&&s.loft<1.1){
discover(s,7);s.goldPass++;s.boost=s.boostTotal=1.55;add(s,'黄金捷径',300,'雪币 +12')
}else if(abs(abs(dx)-f.r)<.87&&s.loft<2.2)crash(s,'擦到金门','走宽线，或瞄准金门中央');
continue
}
if(f.kind==='lake'&&s.d>=f.d&&s.d<f.d+7&&abs(dx)<f.r&&s.loft<.22&&!s.safe){
crash(s,'冰面塌陷','在裂缝前换线或跳过去',f.side);return
}
if(f.kind==='bend'&&prev<f.d&&s.d>=f.d){
if(abs(dx)>f.r||s.carveSeal!==f.d||s.air||s.foot){
if(f.warmup){if(f.d===164)note(s,'看箭头换刃','前三道弯门不扣心',1.1);continue}
crash(s,abs(dx)>f.r?'冲出弯门':'换刃未完成',f.side<0?'提前向左带弯，穿过蓝门':'提前向右带弯，穿过橙门',f.side);return
}
const pro=s.manualSeal===f.d;
if(pro)s.manualBends++;
s.bends++;s.gap=Math.min(60,s.gap+(pro?6:5));gain(s,pro?24:12);
add(s,(pro?'精准换刃':'弧门')+' ×'+s.bends,pro?300:160,s.hunt?(pro?'甩开 6 米':'甩开 5 米'):pro?'能量 +24':'能量 +12',.78);continue
}
if(f.kind==='ball'&&abs(s.d-f.d)<f.r+1&&
Math.hypot(s.x-rollerX(f,s.t),s.d-f.d,Math.max(0,s.loft-f.r))<f.r+.32){
crash(s,'被巨雪球撞倒','看滚动方向，绕到雪球身后',f.side);return
}
if(f.kind==='wall'&&prev<f.d&&s.d>=f.d&&abs(dx)>f.r&&s.loft<4.3){
crash(s,'撞上冰棱','对准两根发光的冰柱',sg(dx));return
}
if(f.kind==='item'){
if(prev<f.d&&s.d>=f.d&&abs(dx)<=f.r&&s.loft<2.6)collectSupply(s,f.type);
continue
}
if(f.park||f.kind==='tree'){
terrainContact(s,f,prev,dx,u);if(s.fall)return;continue
}
if(f.branch&&s.branch==='low')continue;
if(f.kind==='jump'&&!s.air&&!s.fall&&abs(dx)<f.r+.7&&s.d>=f.d-f.len&&prev<f.d){
s.lipLift=rampRise(f,s.d,s.x);
s.rampPitch=s.lipLift*1.75/Math.max(.25,s.d-f.d+f.len);
if(s.d>=f.d){
if(s.lipLift>.05){
if(!s.charging){s.spin=0;s.chargeType=0}
startAir(s,s.charging,s.lipLift);s.jumps++
}else s.lipLift=s.rampPitch=0
}
}
if(f.chasm&&s.d>=f.d&&prev<f.d+f.chasm){
if(!s.air||s.takeoff<.95||s.popPower<.18){
if(!s.safe)crash(s,'没越过断崖','对准跳台，按住跳直到飞出');
if(!s.finished)s.bridge=f.d+f.chasm+1;
return
}
if(s.d>=f.d+f.chasm){s.clearLap=Math.floor(s.d/(6*sector));discover(s,0);s.clears++;gain(s,30);add(s,'飞越断崖',450,'能量 +30')}
}else if(f.animal&&prev<f.d-7&&s.d>=f.d-7&&!s.air){
const at=crossingX(f,s.t+7/Math.max(5,s.speed),s.heat);
const path=s.x+7*Math.tan(s.yaw);
if(abs(path-at)<2.15){
s.yieldAt=f.d;s.yieldSide=sg(at-path)||f.side;
if(abs(path-centerAt(f.d)+s.yieldSide*2.5)>halfAt(f.d)-1)s.yieldSide*=-1;
s.speed*=.81;s.stumble=.24;note(s,'礼让穿行','稍收速度',.82)
}else if(abs(path-at)<6){gain(s,8);note(s,'安全避让','能量 +8',.72)}
}else if(f.kind==='pad'&&prev<f.d&&s.d>=f.d&&abs(dx)<f.r+.34&&s.loft<f.height&&!s.safe){
const hard=abs(dx)<f.r-.28&&s.speed>10;
if(s.air){crash(s,'跳跃过低','提前绕行缓冲垫',sg(dx||1));return}
impact(s,hard,hard?'撞上缓冲垫':'轻擦缓冲垫',sg(dx||1))
}
}
}

const carveRadius=3.6;
function setPassingLines(){
for(const [lo,hi] of [[.16,.46],[.56,.87]]){
let best=null;
for(let i=1;i<gates.length-1;i++){
const g=gates[i],a=gates[i-1],b=gates[i+1],mid=centerAt(g.d);
if(g.gold!=null||g.d<lo*TOTAL||g.d>hi*TOTAL||halfAt(g.d)<13.2)continue;
const t=(g.d-a.d)/(b.d-a.d),bend=mix(centerAt(a.d),centerAt(b.d),t)-mid;
const chord=mix(a.x,b.x,t)-mid;
if(bend*chord<=0)continue;
const inward=sg(bend),inside=mid+inward*clamp(abs(chord),3.2,5.4);
const outside=mid-inward*Math.min(9.2,halfAt(g.d)-carveRadius-1.5);
if(course.ridge&&[-10,-5,5,10].some(n=>Math.max(abs(outside-centerAt(g.d+n)),abs(inside-centerAt(g.d+n)))>halfAt(g.d+n)-2.2))continue;
const via=x=>Math.hypot(x-a.x,g.d-a.d)+Math.hypot(b.x-x,b.d-g.d);
const cost=via(outside)-via(inside);
if(cost<.55)continue;
const merit=Math.min(abs(bend),6)-abs(cost-3.2)*.8;
if(!best||merit>best.merit)best={g,inside,outside,inward,merit}
}
if(best)Object.assign(best.g,{x:best.inside,carve:best.outside,inward:best.inward})
}
}
let bigLesson=false;
function setTrack(id){
mapID=id;course=MAPS[id];TOTAL=course.len;starts=course.start;SECTIONS=course.sections;
if(matchType==='adventure'){
courseStyle='adventure';TOTAL=Infinity;starts=[0,Infinity,Infinity,Infinity];SECTIONS=['冒险'];
features=[];gates=[];journeyNext=journeyFlag=0;itineraries.clear();extendJourney(0);return
}
if(matchType==='clinic'){
courseStyle='clinic';gates=[];starts=[0,Infinity,Infinity,Infinity];SECTIONS=[bigLesson?'空翻训练':'跳台训练'];
features=[{kind:'jump',big:bigLesson,x:0,d:36,side:1,len:bigLesson?14:9,r:bigLesson?4.8:3.5,height:bigLesson?2.45:.95}];return
}
if(matchType==='race'||matchType==='lan'){
let count=course.raceGates||[34,18,31][id];
gates=Array.from({length:count},(_,i)=>{
let d=32+Math.round((TOTAL-90)*i/(count-1)+5.4*Math.sin(i*1.6));
let side=i%2?1:-1,mid=centerAt(d),space=halfAt(d),r=course.radius||[4.9,5.8,4.2][id];
if(course.ridge)r=Math.min(r,space*.55);
let off=Math.min(space-r-1.5,course.shift||[7.4,6.8,7.3][id]+Math.sin(i*.92)*1.1);
let g={d,x:mid+(i?side*off:0),r,racing:true};
if(i%5===3&&space>11)g.gold=mid-side*Math.min(space-4.6,off+1.6);
return g
});setPassingLines();
if(id===3||course.zone)for(let i=2;i<gates.length;i++){
const g=gates[i];
if(g.gold!=null||g.carve!=null||abs(g.x)>g.r+.8||gates[i-1]?.carve!=null||gates[i+1]?.carve!=null)continue;
const mid=centerAt(g.d),side=sg(g.x||mid||1);
g.x=mid+clamp(side*(g.r+1)-mid,-halfAt(g.d)+g.r+1.6,halfAt(g.d)-g.r-1.6)
}
placeFeatures();return
}
gates=Array.from({length:course.ng},(_,i)=>{
let d=34+Math.round((TOTAL-95)*i/(course.ng-1)+4.6*Math.sin(i*1.4));
if(course.ridge){
const half=halfAt(d),r=Math.min(course.radius+.6,half*.61);
return {d,x:centerAt(d)+(i?(i%2?1:-1)*Math.min(course.shift*.78,half-r-1):0),r}
}
if(course.width)return {d,x:centerAt(d)+(i?(i%2?1:-1)*course.shift*.78:0),r:course.radius+.6};
return {d,x:centerAt(d)+(i===0?0:(i%2===1?1:-1)*(mapID===1?4.4:mapID===2?5.65:i<4?5.1:7.1)),r:mapID===1?6.8:mapID===2?4.7:i<4?5.8:5.3}
})
placeFeatures()
}
setTrack(0);
const blank=()=>({x:0,y:0,edge:false,jump:false,spin:0,invert:0,load:0,grab:false,trick:0});
function fresh(){return {
...(matchType==='adventure'?{seen:0,chime:0,finds:0,lastFind:-1,manualBends:0,manualSeal:-1,sightWins:0,rideLift:0,travelBonus:0,eventWins:0,souvenirs:0,forestRuns:0,hearts:3,gap:28,foxRun:0,foxWins:0,goldPass:0,clears:0,bridge:0,hunt:'',huntTime:0,huntStage:-1,escapes:0,retreat:'',exitAt:-10,rockD:0,rockDone:0,wave:0,freeze:0,glide:0,rings:0,triples:0,ringRun:0,flights:0,bends:0,carveSeal:-1,sparks:0,supplies:0}:{}),
styleTime:0,styleCap:0,styleCount:0,lastStyle:-100,flatRun:0,somersault:0,flipAt:0,inversions:0,autoTurn:0,pivotGoal:1,lastButter:-10,fromButter:false,woods:0,powder:false,powderLine:0,onBox:0,railBalance:0,boxes:0,rails:0,maxSpin:0,grabs:0,butterAir:0,
chaseHits:0,chaseWindow:0,chaseLock:0,chases:0,pursuing:false,
heat:0,yieldAt:-100,yieldSide:0,contacts:0,contactLock:0,impact:0,impactName:'',impactSide:1,savedHits:0,jumps:0,rampLands:0,lipLift:0,rampPitch:0,takeoff:0,jumpLatch:false,rollOver:0,turnLoad:0,
windId:null,windTime:0,windYaw:0,windReady:0,windLock:0,passId:null,passTime:0,windPasses:0,linkTime:0,pumpTime:0,tuckTap:0,surge:0,surgeCap:0,
boostTotal:2.35,slings:0,links:0,pumps:0,snowTicks:0,snowMeters:0,carveGates:0,lineBoost:0,t:0,x:0,d:0,energy:0,boost:0,boosts:0,burst:0,boostFX:0,streak:0,bestStreak:0,bonus:0,goldCount:0,flowRate:0,energyRemainder:0,releaseTime:0,cleanAt:-100,
speed:8.7,yaw:0,slip:0,edge:0,drive:0,stance:0,switchF:0,
points:0,arc:0,turns:0,bestArc:0,arcSide:0,arcLen:0,arcHelp:0,turnGate:0,turnTime:-9,
fall:0,fallDir:0,fallSide:1,fails:0,why:'',rescue:'',safe:0,jolt:0,delay:0,
air:0,airtime:0,loft:0,yawSpin:0,rate:0,spinStart:0,airGoal:0,angle:0,grab:0,grabTime:0,
charging:0,spin:0,landing:0,press:0,pressT:0,foot:0,rebound:0,stash:0,pivot:0,pivotV:0,half:0,plant:0,
warning:'',danger:0,hazard:'',blocked:false,stop:false,low:0,skid:0,err:0,old:blank(),ice:false,
chain:0,combo:0,maxCombo:0,ttl:0,pass:0,checked:0,section:0,tip:'',tipDesc:'',tipT:0,tipLimit:1,
tactic:'直滑',tuck:0,finished:false,tricks:0,airs:0,peak:0,lastArc:0,flipHold:false,bank:0,wallLock:0,stumble:0,flips:0,prevIce:false}
}
function note(s,a,b='',dur=1.12){s.tip=a;s.tipDesc=b;s.tipT=s.tipLimit=dur}
function add(s,name,n,desc='',life=1.3){
if(s.fall||s.finished)return;
s.chain+=n;s.combo++;s.ttl=2.35;s.maxCombo=Math.max(s.combo,s.maxCombo);
note(s,name,desc+(desc?'　':'')+'+'+n,life);
}
function bank(s){s.points+=s.chain;s.chain=s.combo=s.ttl=0}
const CHARGE={glide:6,carve:18,change:20};
function gain(s,n){
s.energy=Math.min(100,s.energy+n);
if(s.energy===100)s.energyRemainder=s.flowRate=0
}
function edgeCharge(s,rate,dt){
if(!rate||s.energy===100)return;
s.flowRate=rate;
s.energyRemainder+=rate*dt;
const whole=Math.floor(s.energyRemainder+1e-9);
if(whole>0){
s.energyRemainder=Math.max(0,s.energyRemainder-whole);
gain(s,whole)
}
}
function gateResult(s,g,gx,prev){
let gold=g.gold!=null&&abs(gx-g.gold)<=3.05;
let blue=abs(gx-g.x)<=g.r,outer=g.carve!=null&&abs(gx-g.carve)<=carveRadius;
if(prev>g.d||(!blue&&!gold&&!outer)){
s.turnGate=-1;
if(g.racing){s.streak=s.chaseHits=0;note(s,'漏门 +1.5 s','下一道重新连门',.89)}
return
}
s.pass++;s.points+=100;s.turnGate=1;

s.streak++;s.bestStreak=Math.max(s.bestStreak,s.streak);
let stunt=gold&&s.d-s.cleanAt<=28,precise=abs(gx-(gold?g.gold:outer?g.carve:g.x))<1.95;
if(g.racing&&s.pursuing&&!s.chaseLock&&!s.chaseWindow&&!s.fall&&!s.impact){
if(++s.chaseHits===2){s.chaseHits=0;s.chaseWindow=2.6}
}
const income=stunt?100:(precise?30:19)+Math.min(s.streak-1,3)*5;
gain(s,income);
if(outer){
if(s.edge*g.inward>.27&&s.arcSide===g.inward&&abs(s.slip)<.14&&s.arcLen>=3.5&&!s.charging&&!s.air&&!s.foot&&!s.fall&&!s.delay){
s.carveGates++;s.lineBoost=1.1;note(s,'外线出弯','刻滑提速',.95)
}else note(s,'紫门通过','向弯内刻滑可提速',.8)
}else if(stunt){s.goldCount++;s.burst=1.05;note(s,'金门飞跃','冲刺充满 · 立即提速',1.02)}
else note(s,(precise?'精准穿门':'穿门')+(s.streak>1?' ×'+s.streak:''),'能量 +'+income+(s.energy>=100?'　可冲刺':''),.82)
}
function crash(s,why,advice,sign=1){
if(s.safe>0||s.fall||s.finished)return;
if(matchType==='adventure'){
if(s.sight===1)s.sight=-1;
s.branchClean=false;s.onTrain=0;s.advice=advice;
if(expedition(s.d))s.eventMiss=1;
if(--s.hearts===0){s.finished=true;bank(s)}
s.hunt='';s.freeze=s.glide=s.carveSeal=s.manualSeal=s.rideLift=0;
if(!s.finished)advice='剩余 '+s.hearts+' 颗心　·　'+advice
}
resetSurges(s);s.styleTime=0;s.passTime=0;s.flowRate=s.boost=s.burst=s.lineBoost=s.streak=s.releaseTime=s.lastArc=0;s.cleanAt=-100;
s.lastButter=-10;s.autoTurn=s.onBox=s.impact=s.lipLift=s.rampPitch=s.takeoff=s.turnLoad=0;s.fall=1.38;s.fallDir=sign||1;s.fallSide=sg(s.slip||s.yaw||s.edge||1);s.fails++;
s.flatRun=0;s.why=why;s.rescue=advice;s.jolt=1;s.tipT=0;s.danger=0;s.warning='';s.hazard='';s.bank=0;s.delay=0;
s.foot=0;s.plant=0;s.pivot=s.charging=s.air=0;s.grab=s.press=s.rebound=s.loft=s.rate=0;s.arcLen=0;s.arcSide=0;s.blocked=true;s.stance=Math.round(s.yawSpin/PI);s.spinStart=s.yawSpin;
s.chain=s.combo=s.ttl=0;
}
function contact(s){return s.x-centerAt(s.d)}
function boostBlock(s,u){
if(s.impact>0)return '先稳住';
if(s.boost>0)return '冲刺中';
if(s.fall>0)return '起身后';
if(s.energy<100)return '蓄能';
if(s.air>0||s.charging>0||u.jump)return '落地后';
if(u.y>=.6)return '松刹车';
if(s.foot||u.load)return '松压板';
if(s.speed<=1.8||s.stop)return '先起滑';
return '';
}
function wakeTarget(s,pack){
let best=null,nearest=Infinity;
for(const rider of pack||[]){
const a=rider.state||rider;
if(a===s||rider.out||a.done||a.finished||a.fall||a.air||a.speed<6)continue;
const lag=s.t-(rider.tick==null?s.t:rider.tick/120);
if(abs(lag)>.32)continue;
const yaw=a.yaw??a.y,dx=a.x-s.x+Math.sin(yaw)*a.speed*lag,
dz=a.d-s.d+Math.cos(yaw)*a.speed*lag;
if(dz<=0||dz>17||abs(s.yaw-yaw)>.48)continue;
const gap=dz*Math.cos(yaw)+dx*Math.sin(yaw);
if(gap<1.6||gap>16||gap>=nearest||abs(dx*Math.cos(yaw)-dz*Math.sin(yaw))>1.8+.035*gap)continue;
nearest=gap;best={id:rider.id??rider.idBot}
}
return best
}
function clearWake(s){
s.windId=null;s.windTime=s.windReady=0
}
function resetSurges(s,keepChase=false){
if(!keepChase)s.chaseHits=s.chaseWindow=0;
clearWake(s);s.linkTime=s.pumpTime=s.tuckTap=s.surge=s.surgeCap=0
}
const WIND_TIME=.8;
function trackChase(s,u,dt,pack,engaged){
s.chaseLock=Math.max(0,s.chaseLock-dt);s.chaseWindow=Math.max(0,s.chaseWindow-dt);
if(pack&&Math.round(s.t*120)%6===0){
let gap=Infinity;
for(const p of pack){
const a=p.state||p;
if(a===s||p.out||a.done||a.finished)continue;
const lag=p.tick==null?0:s.t-p.tick*DT;
if(abs(lag)>.32)continue;
const diff=a.d+Math.cos(a.yaw??a.y??0)*a.speed*lag-s.d;
if(diff>0)gap=Math.min(gap,diff)
}
s.pursuing=Number.isFinite(gap)&&gap>=16;
if(!s.pursuing)s.chaseHits=0;
if(!Number.isFinite(gap))s.chaseWindow=0
}
if(s.chaseWindow>0&&engaged&&s.tuckTap>0&&u.y<-.62&&abs(u.x)<.34&&!s.bank&&!s.impact&&!s.stop&&s.speed>5){
s.chases++;s.chaseHits=s.chaseWindow=s.tuckTap=0;s.chaseLock=8;
if(s.boost){s.boost+=.52;s.boostTotal+=.52}
else{s.surge=1.48;s.surgeCap=23.5}
clearWake(s);note(s,'连门追击','收身提速',.88)
}
}
function raceMoves(s,u,dt,pack,engaged){
trackChase(s,u,dt,pack,engaged);
s.windLock=Math.max(0,s.windLock-dt);
if(s.passTime>0){
s.passTime=Math.max(0,s.passTime-dt);
if(pack&&Math.round(s.t*120)%6===0){
const rider=pack.find(p=>(p.id??p.idBot)===s.passId),a=rider?.state||rider;
if(!rider||rider.out||a.finished||a.done)s.passTime=0;
else{
const lag=rider.tick==null?0:s.t-rider.tick/120;
if(abs(lag)<=.32&&s.d>a.d+Math.cos(a.yaw??a.y)*a.speed*lag+.65){
s.windPasses++;s.passTime=0;note(s,'借风超越','完成超车',.92)
}
}
}
}
if(!engaged||s.stop||s.bank||s.speed<6||s.boost||s.danger>.35){
clearWake(s);return
}
if(s.pumpTime>0&&s.tuckTap>0&&u.y<-.62&&abs(u.x)<.34){
s.pumpTime=s.tuckTap=0;s.pumps++;s.surge=Math.max(s.surge,.9);clearWake(s);
s.surgeCap=Math.min(23.5,s.speed+4.5);
note(s,'落地加速','收身滑出',.82)
}
if(s.windLock>0||s.surge>0)return;
if(s.windReady>0){
s.windReady=Math.max(0,s.windReady-dt);
if(abs(u.x)>.32&&(s.yaw-s.windYaw)*sg(u.x)>.13){
s.slings++;s.surge=1.38;s.surgeCap=Math.min(24.1,s.speed+7.4);s.windLock=4;s.passTime=2.6;s.passId=s.windId;
note(s,'借风提速','变线加速',.85);clearWake(s)
}else if(!s.windReady)clearWake(s);
return
}
if(Math.round(s.t*120)%6!==0)return;
const target=wakeTarget(s,pack);
if(!target){clearWake(s);return}
if(target.id!==s.windId){clearWake(s);s.windId=target.id}
s.windTime=Math.min(WIND_TIME,s.windTime+6*DT);
if(s.windTime>=WIND_TIME){
s.windReady=1.4;s.windYaw=s.yaw
}
}
function styleRush(s,ramp,degree){
if(matchType!=='race'&&matchType!=='lan'&&matchType!=='adventure')return;
if(!ramp&&s.d-s.lastStyle<85)return;
const high=degree>=360,charge=ramp?35:high?30:20;
if(!ramp)s.lastStyle=s.d;
s.styleCount++;s.styleTime=ramp?2.2:high?1.85:1.36;
s.styleCap=ramp?26:high?25:23.4;
s.speed=Math.min(26,Math.max(s.speed,Math.min(s.styleCap,s.speed+(ramp?6:high?5:4))));
gain(s,charge);
note(s,ramp?'跳台喷射':degree+'° 平花提速','能量 +'+charge+'　·　'+s.styleTime.toFixed(1)+' s',1.12)
}
function step(s,u,dt=DT,pack=null){
const racing=matchType==='race'||matchType==='lan';
s.flowRate=0;
if(s.finished)return;
if(matchType==='adventure')extendJourney(s.d);

s.styleTime=Math.max(0,s.styleTime-dt);
s.linkTime=Math.max(0,s.linkTime-dt);s.pumpTime=Math.max(0,s.pumpTime-dt);s.surge=Math.max(0,s.surge-dt);
s.lineBoost=Math.max(0,s.lineBoost-dt);s.boost=Math.max(0,s.boost-dt);s.burst=Math.max(0,s.burst-dt);s.releaseTime-=dt;
s.boostFX=approach(s.boostFX,s.boost?1:s.styleTime?.94:s.surge?.87:s.lineBoost?.72:s.burst?.51:0,7,dt);
s.contactLock=Math.max(0,s.contactLock-dt);s.rollOver=Math.max(0,s.rollOver-dt);
s.t+=dt;s.safe=Math.max(0,s.safe-dt);s.tipT-=dt;s.ttl-=dt;s.jolt=Math.max(0,s.jolt-4.2*dt);s.landing=Math.max(0,s.landing-2*dt);s.rebound-=dt;s.err=Math.max(0,s.err-2.85*dt);s.stumble=approach(s.stumble,0,12,dt);
if(s.bridge&&!s.fall){s.d=s.bridge;s.bridge=0}
if(s.fall){
s.fall=Math.max(0,s.fall-dt);
s.speed*=Math.exp(-4.5*dt);s.d=Math.min(TOTAL-.01,s.d+s.speed*.53*dt);s.yaw=approach(s.yaw,0,5,dt);s.edge=approach(s.edge,0,14,dt);s.slip=approach(s.slip,0,11,dt);
s.yawSpin=mix(s.spinStart,s.stance*PI,smooth(1.38,.49,s.fall));s.switchF=mix(s.switchF,abs(s.stance%2),.11);
s.x=mix(s.x,centerAt(s.d)+clamp(contact(s),-halfAt(s.d)+4.3,halfAt(s.d)-4.3),.082);
if(!s.fall){if(s.bridge){s.d=s.bridge;s.bridge=0}
if(s.rejoin){s.x=s.rejoin;s.rejoin=0}
s.safe=1.15;s.speed=5.4;
if(matchType==='adventure'){s.safe=1.6;s.speed=11.5;s.wallLock=0}
const inside=sg(contact(s)),tangent=Math.atan((centerAt(s.d+12)-centerAt(s.d))/12);
s.wallLock=abs(contact(s))>halfAt(s.d)-6.3?1.44:0;
s.yaw=s.wallLock?tangent-inside*.53:tangent;s.drive=0;s.tuck=0;s.low=0;s.pivotV=s.pivot=0;s.foot=s.plant=0;s.angle=0;s.stop=!!s.rockD;s.half=0;
if(s.stop)s.speed=0;else note(s,'重新起滑',s.rescue,1.6)}
s.old={...u};return
}
if(matchType==='adventure'&&chaseTick(s,u,dt))return;
if(s.blocked&&!(u.jump||u.load))s.blocked=false;
if(!u.jump)s.jumpLatch=false;
let x=clamp(u.x,-1,1),y=u.y,brake=y>=.6&&!s.air,ax=abs(x),edge=u.edge&&!s.blocked&&!brake,jump=u.jump&&!s.blocked&&!brake&&!s.jumpLatch,load=s.blocked||brake||jump?0:u.load;
if(brake||jump||s.impact||s.blocked||s.onBox)s.autoTurn=0;
else if(!s.air&&s.speed>1.8){
if(u.trick&&!s.autoTurn&&!s.foot){s.autoTurn=sg(u.trick);s.pivotGoal=1}
else if(u.trick&&s.autoTurn&&!s.half)s.pivotGoal=2;
if(s.autoTurn){
if(s.half){load=0;s.autoTurn=0}
else load=.72*s.autoTurn;
edge=false;x=0;ax=0
}
}
s.tuckTap=(y<-.62&&s.old.y>=-.62) ? .15 : Math.max(0,s.tuckTap-dt);
s.ice=icy(s.x,s.d)||matchType==='adventure'&&!expedition(s.d)&&!quietSlope(s.d)&&wildZone(s.d)===4&&s.d%sector<114;
s.powder=matchType==='adventure'?!s.air&&wildPowder(s.d):course.zone>0&&!s.air&&features.some(f=>f.kind==='powder'&&abs(s.d-f.d)<=36&&abs(contact(s)-f.off)<f.r);
if(matchType==='adventure'&&s.d>=1440&&!quietSlope(s.d)){
const {storm,wind,force}=skyWeather(s.d);
if(s.air&&!s.glide)s.x+=wind*dt*1.65;
if(force>.52&&!s.air){
if(storm===4||stretch(journeyStage(s.d)).place===10)s.powder=true;
if(storm===5&&s.d%sector<110)s.ice=true
}
}
if(s.impact>0){
s.impact=Math.max(0,s.impact-dt);
if(s.impact<HIT_WINDOW-.06&&(!edge&&ax<.3||brake)){
s.impact=0;s.savedHits++;s.stumble=.42;note(s,'稳住了','重新压刃',.85)
}else if(!s.impact){crash(s,s.impactName,'碰撞时松刃回中或刹车',s.impactSide);return}
}
{
if(brake){resetSurges(s);s.styleTime=0;s.passTime=0;s.boost=s.burst=s.releaseTime=s.lineBoost=0}
if(s.releaseTime>0&&!edge&&abs(x)<.4&&!brake&&!s.air&&!load&&!jump){
s.burst=Math.max(s.burst,.78);s.releaseTime=0;s.bonus++;
if(!s.boost)s.linkTime=.65;
note(s,'出弯回弹',s.energy===100&&s.linkTime?'接冲刺':'松刃提速',.72)
}
if(u.boost&&!s.old.boost&&!boostBlock(s,u)){
const linked=s.linkTime>0;
s.energy=s.energyRemainder=0;s.boost=s.boostTotal=linked?2.8:2.35;s.boosts++;s.boostLinked=linked;
resetSurges(s,true);
if(linked){s.links++;note(s,'回弹连冲','冲刺 +0.45 s',.9)}
else note(s,'冲刺','直线提速 · 刹车可中断',.9)
}
}
let risk='',limit=1,advice='',why='',fallDir=1;
function flag(code,w,l,loss,help,side=1){if(!risk&&s.safe<=0){risk=code;limit=l;advice=help;why=loss;s.warning=w;fallDir=side}}
if(mapID===0&&s.d>=810&&s.d<870&&abs(contact(s))<7&&!s.prevIce){note(s,'前方冰带','减小转向，或走两侧压雪道',2.3);s.prevIce=true}
if(s.ttl<=0&&s.combo&&!s.air&&!s.foot&&!s.charging)bank(s);
if(brake){s.charging=0;s.rebound=0}
s.drive=approach(s.drive,brake?0:x,abs(x)>.08?9.3*feel:12.2,dt);
let go=s.drive;
if(!s.air&&s.delay<=0){
if(!s.impact&&!s.foot&&abs(load)>.32&&s.speed>1.8){
if(!s.autoTurn)s.pivotGoal=1;
s.foot=sg(load);s.pressT=s.pivot=0;s.pivotV=0;s.plant=s.foot*(s.stance%2?-1:1);s.flipHold=false;s.spinStart=s.stance*PI;
}
if(s.foot&&s.foot*load>.17){
s.pressT+=dt;s.press=approach(s.press,s.plant*abs(load)/.72,10,dt);
if(abs(load)>.9)flag('tip','减小压板幅度',.4,'压板过头','把板端压力收回到七成',s.plant);
if((s.autoTurn||!u.balanceOnly&&(ax>.32||u.spin))&&s.pressT>.29&&!s.flipHold){if(!s.autoTurn&&abs(u.spin)>=1)s.pivotGoal=2;s.pivotV=sg(s.autoTurn||u.spin||x)*PI;s.pivotT=0;s.flipHold=true}
if(s.flipHold){
s.pivotT=Math.min(s.pivotGoal,s.pivotT+dt*(s.pivotGoal===2?1.34:1));
const next=s.pivotV*(s.pivotT-.085*Math.sin(2*PI*s.pivotT));
if(!s.half&&s.pivotT>=s.pivotGoal){s.half=1;note(s,'压转 '+s.pivotGoal*180+'°',s.autoTurn?'接起跳 · 连招':'松压滑出，或接回弹',.75)}
s.pivot=next;s.yawSpin=s.spinStart+s.pivot
}
s.tactic=s.foot>0?'板头平衡':'板尾平衡';
if(s.flipHold)s.tactic='平花压转';
s.speed=approach(s.speed,6,.28,dt);
}else if(s.foot){
let err=abs(s.pivot/rad-Math.round(s.pivot/PI)*180),side=s.plant,wasNose=s.foot>0;
s.stance=Math.round(s.yawSpin/PI);s.stash=s.foot;s.foot=0;s.half=0;s.flipHold=false;s.pivotV=0;
if(err>55){crash(s,'压转失衡','旋转接近半圈时再松开压板',side);if(s.fall)return}
if(err>15){s.speed*=.75;s.stumble=1;note(s,'横滑卸力','太早松压，接近半圈再松手')}
else if(abs(s.pivot)>PI*.7){const deg=Math.round(abs(s.pivot)/PI)*180;s.lastButter=s.t;add(s,(wasNose?'板头':'板尾')+'压转 '+deg+'°',deg,abs(s.stance%2)?'反脚滑出':'正脚滑出');s.tricks++;s.flips++;s.cleanAt=s.d;styleRush(s,false,deg)}
else if(s.pressT>=.72){add(s,s.stash>0?'板头平衡':'板尾平衡',90,s.pressT.toFixed(1)+' 秒');s.tricks++}
if(s.pressT>=.35&&!brake)s.rebound=.22;
s.pivot=0;s.plant=0;s.pressT=0
}
if(jump&&!s.foot&&!s.impact){
if(!s.old.jump){s.chargeType=s.rebound>0?s.stash:0;s.charging=0}
s.charging=Math.min(.60,s.charging+dt);s.spin=u.spin
}else if(s.charging>0){
if(s.charging>=.15&&!brake&&s.speed>1.7){
startAir(s,s.charging,s.onTrain?0:s.lipLift);if(s.takeoff>.05)s.jumps++;
}else if(!brake)note(s,'起跳未蓄足','按住至少 0.15 秒再松手',.8);
s.charging=0;
}
}
if(!s.foot)s.press=approach(s.press,0,15,dt);
if(s.air>0){
if(s.takeoff>.05&&!s.spinLock&&s.airtime-s.air<Math.min(.34,s.airtime*.42)&&(u.spin||u.trick)){
const cap=spinLimit(s.takeoff,s.air);
s.spin=clamp(u.spin||sg(u.trick)*.5,-cap,cap);
s.rate=(s.spinStart+s.spin*TWO-s.yawSpin)/s.air;s.spinLock=true
}
if(u.invert&&!s.somersault&&s.takeoff>1.4&&s.air>=1.08&&s.airtime-s.air<.34){
s.somersault=sg(u.invert);s.flipAt=s.air;s.airName=flipName(s.somersault)
}
let del=Math.min(s.air,dt);s.air=Math.max(0,s.air-dt);
s.yawSpin+=(s.rate+x*(matchType==='adventure'&&s.d<350?32:90)*rad)*del;
let a=1-s.air/s.airtime;s.loft=s.takeoff*(1-a)+4*a*(1-a)*(1.226*s.airtime*s.airtime);
s.grab=approach(s.grab,u.grab?1:0,18,dt);if(u.grab)s.grabTime+=del;
let pred=s.yawSpin+s.rate*s.air;s.angle=(pred-Math.round(pred/PI)*PI)/rad;
s.tactic=s.airName+(s.somersault&&!s.spin?'':'  '+Math.round(abs(s.yawSpin-s.spinStart)/rad)+'°');
if(!s.air){
let angle=abs(s.angle),n=Math.round((s.yawSpin-s.spinStart)/PI);
s.stance=Math.round(s.yawSpin/PI);s.jolt=.41;s.landing=1;s.grab=0;s.airs++;
if(angle>55){crash(s,'横板落地','腾空时向反方向修正，落地前回中',sg(s.angle));if(s.fall)return}
if(angle>35){s.delay=.24;s.chain=s.combo=0}
else{
let imperfect=angle>15||u.grab,grab=s.grabTime>.23;
if(imperfect){s.speed*=.78;s.stumble=.7;s.chain=Math.round(s.chain*.7)}
add(s,s.airName+(n?' '+abs(n)*180+'°':'')+(grab?' · 抓板':''),Math.round((80+(s.somersault?420:0)+abs(n)*110+(grab?120:0)+(s.chargeType?50:0))*(imperfect?.7:1)),imperfect?'侧滑落地':'稳稳落地');s.tricks++;if(abs(n)>=1&&angle<=15&&!u.grab){s.cleanAt=s.d;if(racing&&!s.boost)s.pumpTime=.55}if(!imperfect){
s.cleanAir=(s.cleanAir||0)+1;if(s.somersault)s.inversions++;
s.maxSpin=Math.max(s.maxSpin,abs(n)*180);if(grab)s.grabs++;
if(s.fromButter){s.butterAir++;add(s,'压转接跳',240,'组合落稳',1.12)}
if(matchType==='adventure'&&s.d<350&&s.takeoff>.05){discover(s,23);s.burst=.72;note(s,'轻盈落地','加速滑出',.9)}
if(s.takeoff>.05){s.rampLands++;gain(s,15);if(racing&&!s.boost)s.pumpTime=.55;if(matchType!=='adventure'||s.d>=350)note(s,s.airName+(n?' '+abs(n)*180+'°':'')+(grab?' 抓板':'')+'落稳','能量 +15',.92);if(n||grab||s.somersault)styleRush(s,true,abs(n)*180)}
}
}
}
}else if(s.delay>0){
s.delay-=dt;s.stumble=1;s.tactic='落地缓冲';
if(!edge&&ax<.25){s.delay=0;s.speed*=.65;note(s,'勉强救回','连招中断，继续滑行')}
else if(s.delay<=0){crash(s,'落地没站稳','落地时松刃，方向回中',sg(s.angle));if(s.fall)return}
}
const engaged=!s.air&&!s.foot&&!s.delay&&!s.charging;
if(!s.air&&!s.foot)s.yawSpin=approach(s.yawSpin,s.stance*PI,14,dt);
s.switchF=approach(s.switchF,abs(s.stance%2),10,dt);
const bend=matchType==='adventure'&&engaged?nextBend(s.d):null;
const assisted=bend&&!edge&&!brake&&!s.blocked&&!s.stop&&x*bend.side>.16;
if(assisted){edge=true;go=sg(x)*Math.max(.58,abs(go))}
let hard=edge&&engaged&&ax>.09;let desired=hard?go:0;
const roll=hard&&s.edge*go<-.034;
if(roll)s.rollOver=.26;
s.turnLoad=approach(s.turnLoad,hard?clamp(abs(s.edge)*s.speed/14):0,roll?13:6.8,dt);
const speedRatio=clamp(s.speed/7.2);
if(hard&&!assisted&&ax>.45&&s.speed>3.33&&s.slip*x<0&&abs(s.slip)>18*rad)s.bank=sg(x);
if(!hard||x*s.bank<.45)s.bank=0;
if(s.bank)flag('catch','松刃 · 方向回中',.24,'换刃卡雪','先松开旧刃，收住横滑再反向压刃',s.bank);
if(!s.bank)s.slip=approach(s.slip,!engaged?0:brake?(sg(s.slip||s.yaw||1)*1.23):hard?go*.026:go*.61,brake?7.3:9,dt);
s.edge=approach(s.edge,desired*speedRatio,roll?11.2:hard?8.65-.85*s.turnLoad:10.2,dt);
let gripSpeed=s.speed;
{
if(hard&&s.speed>16.8)s.speed=approach(s.speed,16.8,3.25*abs(s.edge),dt);
gripSpeed=Math.min(17.6,s.speed);
}
let strain=hard?(gripSpeed/(s.ice?14.5:16.65))**2*abs(go)*(s.ice?1.45:1):0;
if(strain>1){s.slip=approach(s.slip,.38*go,11,dt);s.stumble=.52}
if(strain>1.15)flag('grip','抓地不足 · 收小转向',.55,'高速失抓','入弯先控速，冰面减小转向幅度',sg(s.edge));
s.low=approach(s.low,brake?1:0,10,dt);
s.tuck=approach(s.tuck,engaged&&!brake&&(y<-.62||s.boost>0)&&ax<.34?1:0,6,dt);
let carving=hard&&abs(s.slip)<.14&&abs(s.edge)>.27&&strain<1.07,sign=sg(s.edge);
const flowing=edge&&engaged&&!jump&&!s.boost&&!s.stop&&s.speed>1.8&&!s.bank&&strain<1.07&&abs(s.slip)<.18;
if(flowing)edgeCharge(s,assisted?CHARGE.glide:carving?CHARGE.carve+(s.powder?10:0):CHARGE.glide,dt);
if(carving&&s.powder)s.powderLine+=s.speed*dt;
if(carving&&abs(s.edge)>.4){
if(sign!==s.arcSide){s.arcSide=sign;s.arcLen=0;s.arcHelp=0}
s.arcLen+=s.speed*dt;s.bestArc=Math.max(s.bestArc,s.arcLen);
if(!s.arcHelp&&s.arcLen>4.4){
if(s.lastArc&&s.lastArc!==sign&&s.t-s.turnTime<4.2){s.turns++;add(s,'干净换刃',130,'连续刻滑');
const awarded=Math.min(100-s.energy,CHARGE.change);
gain(s,awarded);s.releaseTime=1.18;
note(s,awarded?'换刃 +'+awarded:'干净换刃','松刃回中，触发回弹',1.14)
}
else add(s,'深弧刻滑',80,'走刃保速',.88);
s.lastArc=sign;s.turnTime=s.t;s.arcHelp=1;s.arc++;
}
}else if(!hard||abs(s.edge)<.14){s.arcLen=0;s.arcHelp=0;s.arcSide=0}
if(racing&&!brake)raceMoves(s,u,dt,pack,engaged);
if(engaged){
let turn=(hard?s.edge:go*.72)*speedRatio;
if(s.powder){
turn*=.81;
if(!carving)s.speed*=Math.exp(-dt*.19)
}
let damp=brake?2.25:abs(turn)<.1?1.39:hard?.87:1.6;
if(ax>.05||brake||s.foot||s.charging)s.wallLock=0;
let assist=s.wallLock>0?Math.atan((centerAt(s.d+12)-centerAt(s.d))/12)-sg(contact(s))*.43:0;
if(s.styleTime&&ax<.05&&!brake&&!s.wallLock){
const look=clamp(s.speed,14,25),ahead=s.d+look,dx=centerAt(ahead)-s.x;
const margin=halfAt(ahead)-abs(dx);
if(margin<7)assist=clamp(Math.atan2(dx,look)*smooth(7,1,margin)*1.35,-.68,.68)
}
s.wallLock=Math.max(0,s.wallLock-dt);
s.yaw=clamp(s.yaw+dt*(turn*feel*(hard&&(matchType==='free'||matchType==='career')?(boardID===1?1.105:boardID===2?.91:1):1)*(hard?(s.ice?.89:1.11+.11*s.turnLoad):1.49)-(s.yaw-assist)*damp),-1.06,1.06);
if(bend&&hard)bendGuide(s,bend,x,dt,!!u.edge)
s.speed=clamp(s.speed+dt*((2.67+(-slopeAt(s.d)-.125)*9.81)*Math.cos(s.yaw)-(.01305-.0056*s.tuck)*s.speed*s.speed-(brake?(s.rockD?13.5:10.4)+Math.max(0,-slopeAt(s.d)-.32)*12:abs(s.slip)*4.85)-abs(s.edge)*.36),0,26);
if((s.boost||s.burst||s.lineBoost||s.surge||s.styleTime)&&!brake){
const target=Math.max(s.styleTime?s.styleCap:0,s.boost?24.3:0,s.surge?s.surgeCap:0,s.lineBoost?22.8:0,s.burst?20.9:0);
const max=mix(target,Math.min(16.6,target),clamp(abs(s.edge)*1.18));
let drag=Math.max(.28,1-abs(s.edge)*.7-abs(s.slip)*.6);
if(s.speed<max)s.speed=approach(s.speed,max,(s.styleTime?2.4:s.boost?1.77:s.surge?1.9:1.49)*drag,dt)
}
if(brake&&s.speed<.2){s.stop=true;s.speed=0}
if(s.stop&&(s.rockD||!(y<-.3||ax>.12)))s.speed=0;else s.stop=false;
s.tactic=s.onBox?'道具平衡':s.powder&&carving?'粉雪浮滑':s.boost&&ax<.34?'收身冲刺':brake?'搓雪刹停':s.stop?'停稳':s.tuck>.4?'收身加速':carving?(abs(s.edge)>.73?'深弧刻滑':'走刃'):hard?'立刃':s.flowRate?'蓄能滑行':abs(go)>.14?'搓雪转弯':'顺坡直滑';
}else{
if(!s.air)s.yaw=approach(s.yaw,0,.8,dt);
s.edge=approach(s.edge,0,10,dt);if(s.charging)s.tactic='蓄力起跳';
}
const pitch=-slopeAt(s.d);
const flat=matchType!=='school'&&(matchType!=='adventure'||s.d>=sector&&!quietSlope(s.d))&&engaged&&!s.safe&&!brake&&!s.onBox&&!s.lipLift&&ax<.105&&abs(s.edge)<.1&&s.speed>17.6&&(pitch>.22||s.ice||s.tuck>.6);
s.flatRun=flat?Math.min(5,s.flatRun+dt*(.72+clamp(pitch)*1.4+(s.ice?.72:0)+clamp((s.speed-18)/10))):Math.max(0,s.flatRun-dt*(brake||ax>.14?6:2));
if(flat&&s.flatRun>2.8){
s.stumble=Math.max(s.stumble,.22+.18*Math.sin(31*s.t));
flag('flat','高速直板 · 轻转或刹车',1.35,'直板失稳','高速时轻推方向带刃，入陡坡前先减速',sg(Math.sin(s.d)))
}
const prev=s.d,oldX=s.x;
const cosYaw=Math.cos(s.yaw),run=s.speed*dt/Math.hypot(1,cosYaw*slopeAt(prev));
s.x+=Math.sin(s.yaw)*run;s.d+=cosYaw*run;s.peak=Math.max(s.peak,s.speed);
if(s.speed>.2&&!s.stop){
s.snowTicks++;
s.snowMeters+=s.speed*dt*Math.min(1,(TOTAL-prev)/(s.d-prev||1));
}
if(matchType==='adventure'){
s.gap=Math.min(60,s.gap+s.d-prev);
const earned=Math.floor(s.d/14.4)-Math.floor(prev/14.4);
if(earned>0)gain(s,earned)
}
if(features.length)slopeEvents(s,u,prev);
if(racing&&pack&&Math.round(s.t*120)%6===0)raceContact(s,pack);
if(s.fall)return;
const offset=contact(s),space=halfAt(s.d)-abs(offset);
const futureD=s.d+Math.cos(s.yaw)*s.speed*.64;
const nextSide=abs(s.x+Math.sin(s.yaw)*s.speed*.64-centerAt(futureD));
const closing=space-(halfAt(futureD)-nextSide);
if(space<Math.max(4.3,closing+1.3)&&closing>.02&&!risk&&s.safe<=0){risk='wall';s.warning='靠近护栏 · 向'+(offset>0?'左':'右')+'收线';s.danger=clamp(1-space/Math.max(4.3,closing+1.3))}
if(space<.32){
s.x=centerAt(s.d)+sg(offset)*(halfAt(s.d)-.33);
if(s.speed>5&&!s.safe){crash(s,'撞上护栏','提早刹车，沿亮蓝色标记回到雪道',sg(offset));return}
s.yaw=-sg(offset)*.33;s.speed*=.72;
}
if(risk){
if(s.hazard!==risk&&risk!=='wall')s.danger=0;
if(risk!=='wall')s.danger+=dt/limit;
s.hazard=risk;
if(s.danger>=1){crash(s,why||'冲出雪道',advice||'下拉制动，朝雪道内转向',fallDir);return}
}else {
if(s.danger>.42&&s.hazard!=='wall'&&!s.fall){note(s,'恢复平衡','重新找到了抓地',.72)}
s.danger=0;s.warning='';s.hazard='';
}
while(s.checked<gates.length&&s.d>=gates[s.checked].d){
let g=gates[s.checked++],gx=mix(oldX,s.x,clamp((g.d-prev)/(s.d-prev||1)));
gateResult(s,g,gx,prev);
}
s.turnGate=approach(s.turnGate,0,3,dt);
if(part(s.d)!==s.section){s.section=part(s.d);note(s,SECTIONS[s.section],s.section===1?'连续换刃，穿过两侧旗门':s.section===2?course.tip:'最后一段，向拱门冲线',2)}
if(s.d>=TOTAL){s.d=TOTAL;bank(s);s.finished=true}
s.old={...u};
}

setTrack(1);
bootProgress(92,'正在铺设雪道');
const smallDevice=matchMedia('(pointer: coarse)').matches||navigator.maxTouchPoints>0||Math.min(innerWidth,innerHeight)<560;
let resolution=smallDevice?.88:1,lowQuality=smallDevice;
const T=THREE,V=T.Vector3;
const host=document.querySelector('#viewport'),scene=new T.Scene(),cam=new T.PerspectiveCamera(49,innerWidth/innerHeight,.07,620);
const renderer=new T.WebGLRenderer({canvas:host,antialias:!smallDevice,alpha:false,powerPreference:'high-performance',preserveDrawingBuffer:false});
renderer.setClearColor(0x2d5688);renderer.autoClear=true;
let ratio=1,portrait=false,pxh=0;
const resize=()=>{
let w=innerWidth,h=innerHeight;portrait=w/h<.94;
ratio=Math.min(window.devicePixelRatio||1,1.8,Math.sqrt((smallDevice?1150000:2450000)/(w*h)));
ratio*=resolution;renderer.setPixelRatio(ratio);renderer.setSize(w,h,false);pxh=h*ratio;cam.aspect=w/h;cam.updateProjectionMatrix();
};
resize();window.addEventListener('resize',resize);
const loader=new T.TextureLoader();
const badTexture=()=>bootFailure('雪场贴图未能解码，请重试');
const skyImg=loader.load('data:image/webp;base64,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',undefined,undefined,badTexture);
const pineImg=loader.load('data:image/webp;base64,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',undefined,undefined,badTexture);
skyImg.wrapS=T.RepeatWrapping;skyImg.anisotropy=2;pineImg.anisotropy=4;
let seed=1141;function rand(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
const col=c=>[(c>>16&255)/255,(c>>8&255)/255,(c&255)/255],dim=(a,v)=>a.map(f=>f*v);
function attr(geo,key,a,n){geo.setAttribute(key,new T.Float32BufferAttribute(a,n))}
const uniforms=values=>Object.fromEntries(Object.entries(values).map(([k,v])=>[k,{value:v}]));
const mountainAir=new Float32Array(4);
const districtAir=[
[0,.12,0,0],[0,0,.34,.47],[.94,0,.07,0],[0,.32,0,0],
[0,0,.49,.82],[0,0,.45,.75],[.78,0,.03,0],[.23,0,.28,0],
[0,0,.08,1],[0,0,.12,1],[0,.82,.19,0],[0,.56,.03,0],
[.34,0,.11,0],[.67,0,.1,0],[1,0,.04,0],[0,.3,.02,0]
];
function shader(vertexShader,fragmentShader,vals={},options={}){return new T.ShaderMaterial({vertexShader,fragmentShader,uniforms:uniforms({arcAir:mountainAir,...vals}),side:T.DoubleSide,...options})}
const sky=new T.Mesh(new T.SphereGeometry(410,52,29),shader(`
varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,`
varying vec3 ray;uniform sampler2D pano;uniform sampler2D vista;uniform float horizon;uniform float resort;uniform float canyon;
uniform vec4 arcAir;uniform sampler2D previousVista;uniform float vistaMix,dayMix,dayNext,sunYaw;
vec3 skyLight(vec3 co,float resort,float low,float az,float alt){
if(resort>.5&&resort<1.5){co=mix(co,co*vec3(2.1,1.14,.93)+vec3(.45,.134,.028)*low*low,.83);co+=vec3(.17,.075,.04)*exp(-abs(alt-.11)*5.);}
if(resort>1.5&&resort<2.5){co=co*vec3(.9,.55,.52)+vec3(.41,.075,.01)*low*low;}
if(resort>2.5&&resort<3.5)co=mix(co*vec3(.74,1.24,1.12),vec3(.63,.86,.89),.38*low+.06);
if(resort>3.5&&resort<4.5)co=co*vec3(1.75,1.03,1.03)+vec3(.53,.16,.11)*low+vec3(.15,.05,.1);
if(resort>4.5&&resort<5.5)co=mix(co*vec3(1.,1.24,1.16),vec3(.85,.91,1.),.46*low+.16);
if(resort>5.5){
float stars=fract(sin(dot(floor(vec2(az*181.,alt*190.)),vec2(54.19,19.28)))*19357.13);
co=co*vec3(.68,.65,.89)+smoothstep(.996,1.,stars)*smoothstep(.12,.22,alt)*.74;
if(resort<6.5){
float a=alt-.23-.09*sin(az*6.)-.048*cos(az*13.);
co+=vec3(.02,.62,.38)*exp(-abs(a)*14.)*(.74+.19*cos(az*83.)+.07*cos(az*151.));
co+=vec3(.16,.02,.31)*exp(-abs(a-.102)*11.);
}else{
co+=vec3(.22,.02,.31)*exp(-abs(alt-.17-.18*sin(az*1.45))*5.);
co+=vec3(.24,.12,.27)*exp(-abs(fract((alt-.35*az)*6.)-.4)*160.)*pow(.5+.5*sin(az*24.),12.)*smoothstep(.12,.21,alt);
}
}
return co;
}
void main(){vec3 dir=normalize(ray);float az=atan(dir.x,-dir.z)-.48;float alt=asin(dir.y)+.116;
vec3 co=texture2D(pano,vec2(.5+az/6.283185,.39+alt*.82905)).rgb;
co=mix(co,vec3(.012,.033,.091),smoothstep(.64,1.20,alt));
float low=1.-smoothstep(-.16,.38,alt);
vec3 lit=skyLight(co,resort,low,az,alt);
if(dayMix>0.)lit=mix(lit,skyLight(co,dayNext,low,az,alt),dayMix);
co=lit;
if(canyon>.5){
float valley=alt+.126+.032*sin(az*9.)+.008*sin(az*62.);
float bank=smoothstep(-.23,.01,valley);
vec3 haze=mix(vec3(.074,.164,.302),vec3(.273,.46,.7),bank);
co=mix(haze,co,smoothstep(-.02,.11,valley));
}
if(horizon>0.){
float yaw=az+.48;
vec2 uv=vec2(.50+yaw*.29,.816+alt*.63);
float fade=(1.-smoothstep(1.28,1.72,abs(yaw)))*(1.-smoothstep(.832,.982,uv.y))*smoothstep(.43,.67,uv.y);
vec3 vistaRGB=texture2D(vista,uv).rgb;
if(vistaMix<1.)vistaRGB=mix(texture2D(previousVista,uv).rgb,vistaRGB,vistaMix);
co=mix(co,vistaRGB*.84+vec3(.045,.088,.143),horizon*fade);
}
float yaw=az+.48;
float aureole=exp(-5.*abs(alt-.045));
co+=vec3(.065,.049,.052)*aureole*(1.-smoothstep(.55,1.45,abs(yaw)));
if(arcAir.x>.001){
float h=alt-.167;
vec2 delta=vec2(yaw-sunYaw,h);
float r=length(delta);
vec3 burn=mix(vec3(1.,.622,.368),vec3(.326,.37,.648),smoothstep(.0,.43,h+.13));
burn=mix(burn,vec3(.076,.148,.367),smoothstep(.29,.82,alt));
float wisp=sin(49.*alt+1.7*sin(yaw*7.))+sin(92.*alt+3.5*yaw);
burn+=vec3(.14,.082,.06)*smoothstep(.26,1.66,wisp)*exp(-abs(h-.105)*9.);
burn+=vec3(1.,.705,.302)*(.46*exp(-r*10.)+1.-smoothstep(.030,.033,r));
float ridge=.059+.051*sin(yaw*9.)+.022*sin(yaw*23.+1.)+.006*sin(yaw*89.);
vec3 face=co*vec3(1.31,.89,.76)+vec3(.17,.063,.084);
face=mix(face,burn,.17+.26*exp(-r*2.));
co=mix(co,mix(face,burn,smoothstep(ridge-.04,ridge+.094,alt)),arcAir.x);
}
if(arcAir.y>.001){
float bow=alt-.38-.055*sin(az*5.)-.044*sin(az*11.+.7);
co*=mix(vec3(1.),vec3(.62,.73,.93),arcAir.y);
co+=arcAir.y*vec3(.065,.42,.335)*exp(-abs(bow)*13.)*(.78+.12*sin(az*147.)+.10*sin(az*71.));
}
if(arcAir.w>.001){
vec3 blue=mix(vec3(.902,.932,.976),vec3(.097,.42,.772),smoothstep(-.07,.59,alt));
float sun=length(vec2(yaw+sunYaw,alt-.251));
float cloud=sin(alt*38.+sin(yaw*6.))+sin(alt*83.+3.*cos(yaw*4.));
blue+=vec3(.147,.125,.105)*smoothstep(.53,1.76,cloud);
blue+=vec3(1.,.94,.83)*(.62*exp(-sun*8.)+1.-smoothstep(.022,.025,sun));
co=mix(co,blue,arcAir.w*smoothstep(-.14,.09,alt));
}
co=mix(co,vec3(.651,.768,.871),arcAir.z*.75*low);
gl_FragColor=vec4(co,1.);}`,{pano:skyImg,vista:skyImg,previousVista:skyImg,vistaMix:1,horizon:0,resort:0,dayMix:0,dayNext:0,sunYaw:.285,canyon:0},{depthWrite:false,side:T.BackSide}));
sky.renderOrder=-100;scene.add(sky);
let noiseBytes=new Uint8Array(1024*1024);for(let i=0;i<noiseBytes.length;i++)noiseBytes[i]=rand()*255;
const dust=new T.DataTexture(noiseBytes,1024,1024,T.RedFormat);dust.wrapS=dust.wrapT=T.RepeatWrapping;dust.magFilter=T.LinearFilter;dust.minFilter=T.LinearMipMapLinearFilter;dust.generateMipmaps=true;dust.needsUpdate=true;dust.anisotropy=4;
function makeRange(){
const grid=new T.BufferGeometry(),v=[],attrs=[],idx=[];
const columns=smallDevice?270:440,rows=smallDevice?12:17;
for(let layer=0;layer<2;layer++){
const offset=v.length/3;
for(let i=0;i<=columns;i++){
const a=i*TWO/columns,ca=Math.cos(a),sa=Math.sin(a);
const crag=(k,phase)=>1-abs(Math.sin(a*k+phase));
const notch=Math.max(0,Math.cos(a-.25))**18;
const ridge=.053+.102*crag(4,layer)+.07*crag(9,layer*2.9)+.024*crag(39,layer)+.009*Math.sin(117*a);
const h=ridge-.164*notch-layer*.117;
for(let j=0;j<=rows;j++){
const q=j/rows,r=318-layer*78-q*70+(9*Math.sin(22*a+layer)+5*Math.sin(59*a-q*2))*Math.sin(q*PI);
const seam=Math.sin(34*a+q*6+layer)+.64*Math.sin(87*a+q*9);
const ravine=.051*Math.sin(17*a+3*q)+.031*Math.sin(51*a-11*q)+.014*Math.cos(89*a+21*q);
const y=h*(1-.87*q)-q*(.52+.08*crag(4,layer))+Math.sin(PI*q)*(.022*seam+ravine);
v.push(r*sa,y*r,-r*ca);
attrs.push(q,layer,.5+.25*seam);
if(i&&j){const k=offset+i*(rows+1)+j;idx.push(k-rows-2,k-rows-1,k,k-rows-2,k,k-1)}
}
}
}
attr(grid,'position',v,3);attr(grid,'terrain',attrs,3);grid.setIndex(idx);
const mat=shader(`
attribute vec3 terrain;varying vec3 u,local;
void main(){u=terrain;local=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,`
varying vec3 u,local;uniform sampler2D grain;uniform vec4 arcAir;
void main(){
vec3 n=normalize(cross(dFdx(local),dFdy(local)));
vec2 p=vec2(local.x*.8+local.z*.61,local.y+.16*local.x+.13*local.z);
p.y+=1.23*sin(p.x*.8)+.57*sin(p.x*1.7+p.y*.25);
float gravel=texture2D(grain,p*vec2(.0048,.0033)).r-.5;
float rock=texture2D(grain,p*vec2(.00086,.00067)).r-.5;
float slope=abs(n.y)+gravel*.33+rock*.55+.14*u.z;
float snow=smoothstep(.36,.69,slope-.15*u.x);
float key=.55+.42*dot(n,normalize(vec3(.76,.45,-.17)));
float rim=(1.-smoothstep(.0,.32,u.x))*key;
vec3 face=mix(vec3(.067,.122,.226),vec3(.38,.55,.73),snow)*(.55+.6*key+gravel*.12);
face=mix(face,face*vec3(1.19,.85,.76)+vec3(.15,.075,.084)+rim*vec3(.38,.167,.037),arcAir.x);
vec3 haze=mix(vec3(.268,.427,.618),vec3(.984,.645,.507),arcAir.x);
face+=arcAir.w*(vec3(.13,.17,.188)+key*snow*.24);
haze=mix(haze,vec3(.71,.83,.96),arcAir.w);
float foggy=clamp(.48-.21*u.y+.74*smoothstep(.012,.62,u.x)+arcAir.z*.53,0.,1.);
gl_FragColor=vec4(mix(face,haze,foggy)*(1.-.24*arcAir.y),1.);
}`,{grain:dust},{depthWrite:false});
const peaks=new T.Mesh(grid,mat);peaks.renderOrder=-98;sky.add(peaks);return peaks
}
const farPeaks=makeRange();
const groundVS=`
attribute vec3 snowLight;attribute vec4 specs;varying vec3 wp,albedo;varying vec4 road;varying float dist;
void main(){wp=position;road=specs;albedo=snowLight;vec4 p=modelViewMatrix*vec4(position,1.);dist=-p.z;gl_Position=projectionMatrix*p;}`;
const groundFS=`
varying vec3 wp,albedo;varying vec4 road;varying float dist;
uniform vec4 arcAir,contactShade;uniform float gallery;uniform vec3 frostA,frostB;uniform float theme,palette;uniform sampler2D grain;uniform vec3 rider;uniform vec3 shadowAxis;
float noise2(vec2 p){return texture2D(grain,p/1024.).r-.5;}
void main(){
float x=wp.x,d=-wp.z,dx=x-road.x,ex=abs(dx)-road.y;
float near=1.-smoothstep(7.,54.,dist);
float left=abs(mod(d+14.,28.)-14.);
float off=mix(left,14.-left,smoothstep(-6.,6.,dx));
float pool=exp(-.0039*(off*off+pow(abs(ex+3.),2.)))+.29*exp(-.0014*(off*off+ex*ex));
float f=sin(.047*d)+.25*sin(.61*x+d*.18);
vec3 c=vec3(.469,.656,.819)+vec3(.237,.204,.135)*pool+f*vec3(.015,.014,.009);
c+=.039*exp(-abs(dx)*.15);
float vv=x+.011*sin(d*.74)+.026*sin(.3*d);
float h=noise2(vec2(vv*2.7,d*.72))*.042+noise2(vec2(vv*8.3+d*.37,d*2.8))*.053;
float n1=noise2(vec2(vv*42.5,d*7.)),n2=noise2(vec2(x*117.,d*57.));
float comb=(abs(fract(vv*16.7)-.5)-.25)*.075*(1.-smoothstep(.2,.7,fwidth(vv)*16.7));
float marks=0.;
for(int i=0;i<3;i++){float k=float(i);float v=x+2.4*sin(d*(.037+k*.018)+k*44.)+(k-1.)*d*.14+1.9*k;
float t=abs(fract(v*.16)-.5)*6.25;
marks+=(1.-smoothstep(.005,.027,abs(t-.03)))*-.09+(1.-smoothstep(.003,.026,abs(t-.074)))*.069;}
c+=(h+(n1*.089+n2*.078+comb+marks)*near)*(1.-smoothstep(40.,105.,dist));
if(road.w>.0){
float softEdge=abs(dx-road.z)+.33*sin(d*1.2)+h*12.;
float drift=1.-smoothstep(road.w-1.1,road.w+.4,softEdge);
float ridge=sin(d*1.36+x*.62+sin(x*.53)*2.+h*6.);
c=mix(c,vec3(.65,.72,.97)+.13*pool+ridge*.04+h*2.+.03*n1,drift);
}
float ice=(1.-step(.5,theme))*smoothstep(869.,871.,d)*(1.-smoothstep(1169.,1171.,d))*(1.-smoothstep(4.72,4.92,abs(dx)+h*4.));
vec2 band=vec2(abs(d-frostA.x),abs(d-frostB.x));
vec2 edgeIce=abs(dx-vec2(frostA.y,frostB.y))+.29*sin(d*.91)+h*6.;
vec2 coat=(1.-smoothstep(vec2(16.),vec2(18.6),band))*(1.-smoothstep(vec2(3.9),vec2(4.45),edgeIce));
ice=max(max(ice,-road.w),max(coat.x,coat.y));
vec3 ic=vec3(.23,.526,.734)+.54*h+.13*pool+.047*sin(1.5*dx+d*.03)+.025*n1;
ic+=vec3(.25,.27,.26)*exp(-abs(dx+2.+.62*sin(d*.12)+n1*.37)*2.3);
c=mix(c,ic,ice*.92);
c=mix(c,vec3(.213,.482,.676)+h*1.4,smoothstep(-.5,.28,ex)*.82);
c+=.11*(1.-smoothstep(.02,.11,abs(ex+.65)))*(1.-smoothstep(36.,100.,dist));
c*=1.-.53*smoothstep(.6,10.,ex);
vec2 rel=wp.xz-rider.xz;float proj=dot(rel,shadowAxis.xy);vec2 vv2=vec2(proj,dot(rel,vec2(-shadowAxis.y,shadowAxis.x)));
c*=1.-.36*exp(-dot(vv2*vec2(3.5,1.55),vv2*vec2(3.5,1.55)))*rider.y;
c=mix(c,vec3(.29,.52,.736),smoothstep(14.,211.,dist)*.9);
if(palette>.5&&palette<1.5)c=c*vec3(1.08,.969,.927)+vec3(.128,.02,0.)*pool;
if(palette>2.5&&palette<3.5)c=mix(c*vec3(.95,1.14,1.02),vec3(.71,.85,.89),.27*smoothstep(26.,144.,dist));
if(palette>3.5&&palette<4.5)c=c*vec3(1.13,.99,1.02)+vec3(.19,.045,.09)*pool;
if(palette>4.5&&palette<5.5)c=c*vec3(1.09,1.1,1.08)+vec3(.15,.10,.025)*pool;
if(palette>5.5&&palette<6.5)c=c*vec3(.75,.92,.95)+vec3(.06,.21,.16)*pool;
if(palette>6.5)c=c*vec3(.95,.77,1.)+vec3(.23,.028,.21)*pool;
if(palette>1.5&&palette<2.5){c=c*vec3(.93,.814,.82)+vec3(.295,.062,0.)*pool;c*=.86+.14*smoothstep(.0,1.45,abs(mod(d+24.,48.)-24.));}
vec3 snow=c*albedo;
float crystals=smoothstep(.355,.481,n2)*smoothstep(.13,.41,n1);
float sheen=clamp(.9-abs(dx*.065-.34),0.,1.);
snow+=vec3(.125,.149,.161)*crystals*near*sheen;
snow+=vec3(.024,.021,.015)*pool*near*(.5+h*6.);
if(arcAir.x>.001){
float across=wp.x+.57*d+2.1*sin(.16*d);
float shade=smoothstep(.36,.82,sin(across*.29)+.26*sin(across*.96)+.13*sin(1.9*across));
float glow=exp(-abs((wp.x-rider.x)-.28*dist)/max(2.,.19*dist));
vec3 lit=snow*vec3(1.05,.826,.727)+vec3(.223,.094,.025);
lit+=vec3(.23,.128,.046)*glow*(.53+crystals*2.+.15*n1);
lit=mix(lit,snow*vec3(.895,.79,.95)+vec3(.048,.012,.042),.47*shade*near);
float rim=smoothstep(-6.,.7,ex+h*10.+.45*sin(d*.59));
vec3 bank=vec3(.78,.703,.78)+.035*sin(.58*d+dx*.42)+h*.6;
lit=mix(lit,bank,.85*rim);
lit=mix(lit,vec3(.944,.698,.61),.44*smoothstep(42.,179.,dist));
snow=mix(snow,lit,arcAir.x);
}
if(arcAir.y>.001){
float cone=exp(-abs(rel.x)/max(2.3,-rel.y*.36))*(1.-smoothstep(9.,38.,dist));
snow*=mix(vec3(1.),vec3(.65,.75,.90)+vec3(.36,.32,.25)*cone,arcAir.y);
}
if(arcAir.w>.001){
float penumbra=smoothstep(.45,.84,sin(d*.16+dx*.29)+.37*sin(d*.53+dx));
vec3 light=snow*vec3(.86,.86,.82)+vec3(.14,.157,.18);
light*=1.-vec3(.105,.062,.014)*penumbra*near;
snow=mix(snow,light,arcAir.w);
}
snow=mix(snow,vec3(.658,.785,.89),arcAir.z*smoothstep(21.,122.,dist));
if(gallery>0.){
float m=d-gallery;
float roof=smoothstep(71.,88.,m)*(1.-smoothstep(212.,231.,m))*smoothstep(-4.,-2.,x);
float well=pow(abs(cos((m-96.)*.05712)),12.);
snow*=mix(vec3(1.),vec3(.39,.58,.78)+well*vec3(.18,.22,.2),roof);
}
if(contactShade.z>0.){
vec2 q=(wp.xz-contactShade.xy)*vec2(1.,1.62)/contactShade.z;
snow*=1.-contactShade.w*exp(-dot(q,q));
}
gl_FragColor=vec4(snow,1.);
}`;
const snowMat=shader(groundVS,groundFS,{theme:0,palette:0,contactShade:new Float32Array(4),gallery:0,frostA:new V(),frostB:new V(),grain:dust,rider:new V(),shadowAxis:new V()});
const sceneryVS=`attribute vec3 tint; varying vec3 c;varying float dist;varying vec2 tc;
void main(){c=tint;tc=uv;vec4 p=modelViewMatrix*vec4(position,1.);dist=-p.z;gl_Position=projectionMatrix*p;}`;
const fog=`uniform vec4 arcAir;
vec3 mist(vec3 c,float d){
float farFade=smoothstep(10.,196.,d);
float warm=arcAir.x;
vec3 haze=mix(vec3(.233,.397,.585),vec3(.966,.631,.517),warm);
vec3 lit=c*mix(vec3(1.),vec3(1.17,.902,.793),warm)+vec3(.062,.019,.027)*warm;
lit*=mix(vec3(1.),vec3(.71,.81,.95),arcAir.y);
lit+=arcAir.w*(vec3(.051,.068,.083)+lit*vec3(.34,.27,.16))*(1.-smoothstep(.27,.75,lit.b));
haze=mix(haze,vec3(.71,.83,.96),arcAir.w);
vec3 base=mix(lit,haze,farFade*(.68+.12*warm));
return mix(base,vec3(.658,.785,.89),arcAir.z*smoothstep(25.,133.,d));
}`;
const geoMat=shader('varying vec3 cliff;'+sceneryVS.replace('c=tint;', 'cliff=position;c=tint;'),`
varying vec3 c,cliff;varying float dist;varying vec2 tc;uniform sampler2D grain;`+fog+`
void main(){
vec3 albedo=c;
if(tc.x< -1.5){
vec2 line=cliff.xz*vec2(.63,.11);
float curl=texture2D(grain,line*.00084).r;
float flake=texture2D(grain,cliff.xz*.006).r;
albedo+=.095*(curl-.5)+.044*(flake-.5)+.03*sin(cliff.z*.29+curl*4.);
}else if(tc.x<0.){
vec2 p=vec2(cliff.z+.62*cliff.x,cliff.y+.31*cliff.x-.16*cliff.z);
float seam=texture2D(grain,p*vec2(.00068,.0024)).r;
float grit=texture2D(grain,p*.0073).r;
float schist=texture2D(grain,(p+seam)*vec2(.002,.011)).r;
albedo*=.65+.4*seam+.28*schist+.15*(grit-.5);
float frost=smoothstep(.65,.9,seam*.6+schist*.31+grit*.21);
albedo=mix(albedo,vec3(.65,.76,.84),frost*.66);
}
gl_FragColor=vec4(mist(albedo,dist),1.);
}`,{grain:dust});
function surface(tex,tree=false){
return shader(sceneryVS,`varying vec3 c;varying float dist;varying vec2 tc;uniform sampler2D pic;`+fog+`
void main(){vec4 tt=texture2D(pic,tc);if(tt.a<`+(tree?'.31':'.5')+`)discard;
gl_FragColor=vec4(mist(c*tt.rgb,dist),1.);}`,{pic:tex})
}
const pineMat=surface(pineImg,true);
const vapourMat=shader(`
attribute float radius;uniform float pixel,seconds;
varying float opacity;varying vec2 phase;
void main(){
vec3 p=position;
float height=fract(seconds*.32+fract(p.x*.427+p.z*.35));
float steam=step(radius,3.);
p.y+=steam*height*4.;
p.x+=steam*height*(.94+.76*sin(p.z+seconds*.73));
vec4 v=modelViewMatrix*vec4(p,1.);
gl_Position=projectionMatrix*v;
gl_PointSize=clamp(pixel*radius*(1.+height*steam)/max(1.,-v.z),1.,380.);
opacity=mix(.72,.31*sin(height*3.14159),steam)*smoothstep(1.,6.,-v.z);
phase=position.xz*.041+vec2(seconds*.001,-seconds*.003);
}`,`varying float opacity;varying vec2 phase;uniform sampler2D grain;
void main(){
vec2 p=gl_PointCoord-.5;
float r=dot(p,p);
if(r>.25)discard;
float n=texture2D(grain,phase+p*.008).r+.48*texture2D(grain,phase+p*.031).r;
float a=(1.-smoothstep(.013,.239,r))*(.45+.62*n);
vec3 c=mix(vec3(.62,.76,.92),vec3(1.),clamp(.42-p.y+n*.27,0.,1.));
gl_FragColor=vec4(c,opacity*a);
}`,{pixel:1,seconds:0,grain:dust},{transparent:true,depthWrite:false});
const netMat=shader(sceneryVS,`varying vec3 c;varying float dist;varying vec2 tc;`+fog+`
void main(){
vec2 k=abs(fract(tc*vec2(24.,9.))-.5);
float a=max(smoothstep(.433,.499,k.x),smoothstep(.445,.5,k.y));
gl_FragColor=vec4(mist(vec3(.043,.186,.281),dist),.34+.49*a*(1.-smoothstep(5.,32.,dist)));
}`,{},{transparent:true,depthWrite:false});
const glowMat=shader(`uniform vec4 arcAir;attribute vec3 tint;attribute float scale;varying vec3 c;uniform float pixel;
void main(){vec4 p=modelViewMatrix*vec4(position,1.);float d=-p.z;gl_Position=projectionMatrix*p;
gl_PointSize=clamp(pixel*scale/max(1.,d),3.,260.);c=tint*(1.-smoothstep(80.,230.,d))*(1.-.78*arcAir.w);}`,`
varying vec3 c;
void main(){vec2 a=gl_PointCoord-.5;float r=length(a);
float h=.23*exp(-r*r*15.)+.24*exp(-r*11.)+.49*exp(-r*r*193.)+1.2*exp(-r*r*1300.)+.19*exp(-abs(a.y)*150.-abs(a.x)*6.);
gl_FragColor=vec4(c*h*(1.-smoothstep(.33,.50,r)),1.);}`,{pixel:pxh},{transparent:true,depthWrite:false,blending:T.AdditiveBlending});
function labelTex(type){
const c=document.createElement('canvas');c.width=1024;c.height=256;
const g=c.getContext('2d');
g.fillStyle='#092139';g.fillRect(0,0,1024,256);
g.fillStyle='#46dedd';g.fillRect(0,2,1024,8);g.fillRect(0,246,1024,8);
g.fillStyle='#e4f9ff';g.textAlign='center';g.font='italic 900 118px Arial, sans-serif';g.fillText(type,512,165);
let tex=new T.CanvasTexture(c);tex.anisotropy=6;return surface(tex);
}
const logoMat=labelTex('WHITE  ARC'),endMat=labelTex('FINISH'),midMat=labelTex('WHITE  ARC');
class Batch{
constructor(){this.pos=[];this.rgb=[];this.uv=[];this.idx=[]}
q(a,b,c,d,t,u=0,k=1,bottom=0,top=1){
let off=this.pos.length/3;this.pos.push(...a,...b,...c,...d);this.uv.push(u,bottom,k,bottom,k,top,u,top);this.rgb.push(...t,...t,...t,...t);
this.idx.push(off,off+1,off+2,off,off+2,off+3);
}
box(x,y,z,w,h,b,c){
const l=x-w/2,r=x+w/2,n=z+b/2,f=z-b/2,t=y+h;
let a=[l,y,n],j=[r,y,n],k=[r,t,n],m=[l,t,n],a2=[l,y,f],j2=[r,y,f],k2=[r,t,f],m2=[l,t,f];
this.q(a,j,k,m,c);this.q(j,j2,k2,k,dim(c,.77));this.q(a,a2,m2,m,dim(c,.85));this.q(m,k,k2,m2,dim(c,1.21));this.q(a2,j2,k2,m2,c);this.q(a,j,j2,a2,dim(c,.64))
}
tube(a,b,w,c,depth=0){
let v=b.map((u,i)=>u-a[i]),n=Math.hypot(...v)||1;
let j=Math.hypot(v[0],v[1]);let dx=j<.001?[1,0,0]:[v[1]/j,-v[0]/j,0];
let dy=[v[2]*dx[1]/n,-v[2]*dx[0]/n,(v[1]*dx[0]-v[0]*dx[1])/n];
for(let d of (depth?[dx,dy]:[dx])){
let off=d.map(q=>q*w*.5);const f=(p,s)=>p.map((m,i)=>m+s*off[i]);
this.q(f(a,-1),f(b,-1),f(b,1),f(a,1),c)
}
}
build(mat,group){
if(!this.pos.length)return;
let g=new T.BufferGeometry();attr(g,'position',this.pos,3);attr(g,'tint',this.rgb,3);attr(g,'uv',this.uv,2);g.setIndex(this.idx);
let mesh=new T.Mesh(g,mat);group.add(mesh);return mesh;
}
}
const chunks=[],snowWhite=col(0xd5e9ff),white=[1,1,1],navy=col(0x0b2437),steel=col(0x33516c),amber=col(0xffaf60);let mint=col(0x68faff);
function rockFace(b,trees,from,to,edge,side,open,emit){
const rock=col(0x314968),ice=col(0xa4c9e9),dusk=col(0x233b5b);
const profile=d=>{
const x=edge(d),y=heightAt(d),v=1.7*Math.sin(.21*d)+.9*Math.cos(.39*d),h=18+6*Math.sin(d/18)+v;
const blend=courseStyle==='adventure'?smooth(0,54,Math.min(d%sector,sector-d%sector)):1;
const pt=(off,lift)=>[x+side*off,y+lift*blend,-d];
if(!open)return [pt(-.05,-.04),pt(2.6+v*.4,5+v),pt(4+v*.32,6+v),pt(6+v*.5,h),pt(10,h+1.8),pt(24,28)];
const az=side*(109+11*Math.sin(.032*d)),top=y-8+28*Math.sin(.017*d)+11*Math.sin(.052*d)+v;
return [pt(-.03,-.02),pt(6+v,-32),pt(21,-78),pt(52,-106),[az-side*12,top-17+v,-d],[az,top,-d],[az+side*58,top-36,-d]]
};
let a=profile(from);
for(let d=from+4;d<=to;d+=4){
const c=profile(d);
for(let i=1;i<c.length;i++){
const snow=open?i===5||i===6:i===2||i>3;
const tone=snow?ice:open?dusk:rock,w=.72+.28*rand();
b.q(a[i-1],a[i],c[i],c[i],dim(tone,w),-1,-1);
b.q(a[i-1],c[i],c[i-1],c[i-1],dim(tone,w*.83),-1,-1)
}
if(open){
const x=edge(d)+side*(37+8*Math.sin(d/38));
if(rand()<.78)emit(x,heightAt(d)-77,-d,3,[1,.58,.26])
}else if(d%8===0){
const [x,y,z]=c[4],k=Math.floor(rand()*4),h=5+rand()*9,r=h*.24;
trees.q([x-r,y-1,z],[x+r,y-1,z],[x+r,y+h,z],[x-r,y+h,z],dim(white,.77),k*.25+.002,k*.25+.248)
}
a=c
}
}

function districtArt(b,from,to,emit){
const id=sectorOf(mapID),coral=col(0xef4226),gold=col(0xffb845),glass=col(0x71c5ed),ink=col(0x111d33),pink=col(0xff91c1);
const post=(x,y,z,h,t=steel,w=.32)=>b.box(x,y-1,z,w,h+1,w,t);
const start=mapID%8*4+58;
const bank=(side,d,extra=0)=>centerAt(d)+side*(halfAt(d)+extra);
const light=(x,y,z,c=amber)=>{b.box(x,y,z,.47,.41,.46,c);emit(x,y+.18,z,4.8,c)};
if([0,5,7,8,12,14].includes(id)&&!course.ridge){
const k=id===7||id===12?-1:1;
for(let j=from;j<to;j+=4){
if(id===0&&j<course.len*.55)continue;
const p=(d,u)=>[bank(k,d,2+u),heightAt(d)+1.16+.04*u,-d];
const width=id===7?8:id===5?16:66;
b.q(p(j,0),p(j,width),p(j+4,width),p(j+4,0),col(id===7?0x298f9f:id===5?0x50a9e4:0x19466f));
const n=2+2*Math.sin(.26*j);
b.tube(p(j,n),p(j+4,n+1.4),.13,glass,true)
}
}
if([2,5,8,10,14].includes(id)){
for(const k of [-1,1]){
if(course.ridge?.side===k||k===1&&(id===8||id===14))continue;
const ice=id===5,wall=ice?glass:col(id===10?0x925e50:id===14?0x452f3d:0x375174);
const row=d=>{
const h=(ice?14:id===8?9:25)+5*Math.sin(.046*d+mapID)+3*Math.cos(d*.36);
const p=(r,u)=>[bank(k,d,r),heightAt(d)+u,-d];
return [p(3,-2),p(7,3),p(ice?9:16,h*.73),p(13+6*Math.cos(.21*d),h),p(29,h+3),p(61,h*.48)]
};
let a=row(from);
for(let d=from+4;d<=to;d+=4){
const c=row(d);
for(let j=1;j<a.length;j++){
const hue=j===1||j>3||id===8?snowWhite:wall;
b.q(a[j-1],a[j],c[j],c[j],dim(hue,.78+.17*Math.sin(j+d)),-1,-1);
b.q(a[j-1],c[j],c[j-1],c[j-1],dim(hue,.68+.19*Math.cos(d*.69)),-1,-1)
}
a=c
}
}
}
const spacing=[228,174,158,109,73,183,99,152,123,179,205,170,129,162,91,118][id];
for(let n=Math.max(0,Math.ceil((from-start)/spacing));start+n*spacing<to;n++){
const d=start+n*spacing,y=heightAt(d),z=-d,o=centerAt(d),r=halfAt(d)+1.8,k=course.ridge?-course.ridge.side:n%2?-1:1;
const p=o+k*(r+7);
if(id===0){
if(mapID===2)continue;
for(let j=0;j<5;j++)b.box(p,y-1+j*3,z,4-j*.38,3,4-j*.38,j%2?coral:snowWhite);
b.box(p,y+14,z,4,.45,4,navy);b.box(p,y+14.45,z,2.6,2.6,2.6,gold);
b.box(p,y+17,z,3.7,.55,3.7,coral);emit(p,y+15.4,z+1.5,11,[1,.79,.32])
}else if(id===1||id===7||id===10||id===13){
const high=id===10?17:id===7?8:11,truss=id===13,H=y+high,base=id===1?col(0x594d49):truss?col(0xa74628):steel;
const w=r+6;
b.box(o,H,z,w*2+18,.86,4.7,base);b.box(o,H+.86,z,2*w+18,.17,4.8,snowWhite);
for(const s of [-1,1]){
post(o+s*w,y-8,z,high+8+(id===10?10:0),base,id===10?.91:3);
light(o+s*w,H+1,z+2.4);
if(id===10)for(let j=1;j<=5;j++)b.tube([o+s*w,H+9,z+2],[o+s*w*(1-j/5),H+.9,z+2],.15,white,true)
}
for(let j=0;j<16;j++){
const x=o-w+w*j/8;
if(id===1||id===7){
const v=i=>[o-w*Math.cos(i*PI/16),H-4+4*Math.sin(i*PI/16),z+2];
b.q(v(j),v(j+1),[v(j+1)[0],H,z+2],[v(j)[0],H,z+2],dim(base,.9+.1*(j%2)))
}else if(truss)b.tube([x,H-(j%2)*3,z],[x+w/8,H-(1-j%2)*3,z],.37,base,true)
}
if((id===1||truss)&&n%2===0)for(let j=-2;j<=2;j++){
const x=o+8.4*j;
b.box(x,H+1.17,z,8,2.8,3,coral);b.box(x,H+3.97,z,8,.32,3.3,navy);
for(let u=-2;u<=2;u++)b.box(x+1.44*u,H+2.43,z+1.52,1.13,.92,.1,gold)
}
}else if(id===2){
b.box(p,y-2,z,5,5,5,coral);b.box(p,y+1,z+2.54,3,1,.12,gold);
for(const s of [-1,1])b.tube([p,y+5,z],[p+s*3.7,y+3,z],.4,white,true);
post(p+4,y,z,9);light(p+4,y+9,z,coral)
}else if(id===3||id===15){
const tone=id===3?glass:pink;
for(const s of [-1,1]){
const x=o+s*(r+2);
for(let j=0;j<5;j++)b.box(x+s*1.55*j,y-3,z,1.66,4.2+j*.96,23,j%2?tone:ink);
post(x+s*8,y,z,14);b.box(x+s*8,y+13,z,5,2,.56,white);
for(let i=-1;i<=1;i++)emit(x+s*8+i*2,y+14,z+.4,9,tone)
}
if(id===15)for(const s of [-1,1]){
b.tube([o+s*r,y,z],[o+s*(r-8),y+13,z],.56,pink,true);
b.tube([o+s*(r-8),y+13,z],[o,y+16,z],.36,mint,true)
}
}else if(id===4){
const x=o+r;
post(x,y,z,13,steel,.62);b.box(x,y+12.6,z,9,.55,.47,steel);
for(const s of [-1,1]){
const a=x+s*3.7;
b.tube([a,y+13,z],[bank(1,d+spacing,1.8)+s*3.7,heightAt(d+spacing)+13,z-spacing],.09,ink,true);
post(a,y+10.6,z,2.4,ink,.16);b.box(a,y+7.6,z,3.4,3,2.62,coral);
b.box(a,y+8.6,z,3.5,1.55,2.72,ink);b.box(a,y+10.27,z,3.6,.38,2.82,snowWhite)
}
}else if(id===6){
for(const s of [-1,1]){
const x=o+s*r;
post(x,y,z,11,coral,.78);b.box(x,y+9,z,2.15,.67,1,ink);
for(let j=0;j<4;j++){
const tx=x+s*(2+j*1.3),tz=z-j*5;
post(tx,y-2,tz,9,ink,.46);
for(const t of [-1,1])oval(b,tx+t*1.7,y+5+j%2,tz,3.6,2.6,2.9,t*.26,j%2?pink:col(0xffc1de))
}
}
b.box(o,y+8,z,2*r+2,.52,.6,coral);b.box(o,y+10,z,2*r+7,1,1.4,coral);b.box(o,y+11,z,2*r+9,.32,1.56,ink)
}else if(id===8||id===5){
post(p,y,z,8,steel,.15);
for(let i=0;i<5;i++)b.box(p+k*(i+.5)*.83,y+7-i*.15,z,.84,1.1-i*.13,.14,i%2?white:coral);
if(id===5)for(let i=0;i<5;i++)b.tube([p+i,y+12,z],[p+i,y+4+i%3,z],.65,glass,true)
}else if(id===9){
const x=o-r-7;
for(let j=0;j<24;j++){
const h=5+23*(1-j/24)**2;
b.box(x,y+h,z-2*j,8,.56,2.4,white);
for(const s of [-1,1]){
if(!(j%4))post(x+s*3.8,y-15,z-2*j,h+15,steel,.62);
b.box(x+s*4,y+h+.42,z-2*j,.3,1.25,2.4,gold)
}
}
}else if(id===11){
b.box(p,y-2,z,12,12,12,navy);b.box(p,y+8,z,12.3,1,12.3,gold);
oval(b,p,y+10,z,6,5.9,6,0,snowWhite);b.box(p,y+10,z+5.7,1.1,4.7,1.12,ink);
post(p+7,y,z,19,steel,.24);light(p+7,y+19,z,coral)
}else if(id===12){
const x=o+r+5;
for(const s of [-1,1]){
post(x+s*3,y,z,17,gold,1);b.tube([x+s*3,y+14,z],[x-17,y+17,z],.3,gold,true)
}
b.box(x-9,y+16,z,33,.93,1.42,gold);b.tube([x,y+22,z],[x-23,y+17,z],.17,steel,true);
post(x,y+16,z,6,steel);post(x-19,y+11,z,5,ink,.16);light(x-19,y+11,z);
for(let j=0;j<6;j++)b.box(x+3,y-2+(j%2)*3,z-10*Math.floor(j/2),4,3,9.8,[coral,glass,navy][j%3])
}else if(id===14){
for(let j=0;j<3;j++){
const x=bank(-1,d,4+j*2);
b.box(x,y-2,z,2,5+j,2,ink);light(x,y+3+j,z,coral);
for(let u=0;u<6;u++)emit(x+u*.5,y+u*1.5+4+j,z,6+u,[.36,.19,.09])
}
}
}
}

let horizonID=-1,viewVersion=0,vistaSince=null;
function settleVista(u){
if(u.previousVista.value!==skyImg)u.previousVista.value.dispose();
u.previousVista.value=skyImg;u.vistaMix.value=1;vistaSince=null;
u.horizon.value=u.vista.value===skyImg?0:.88
}
function changeHorizon(id,trail=false){
const u=sky.material.uniforms;
if(id===horizonID){if(!trail&&vistaSince!=null)settleVista(u);return}
const version=++viewVersion;
horizonID=id;
if(!trail||id<0){
settleVista(u);
if(u.vista.value!==skyImg)u.vista.value.dispose();
u.vista.value=skyImg;u.horizon.value=0
}
if(id<0)return;
loader.load(atlasPhotos[id],tex=>{
if(version!==viewVersion){tex.dispose();return}
settleVista(u);
if(trail){
u.previousVista.value=u.vista.value;vistaSince=clockT;
u.vistaMix.value=u.vista.value===skyImg?1:0
}else{u.horizon.value=.88;drawNow=true}
u.vista.value=tex
},undefined,()=>{if(version===viewVersion)horizonID=-1})
}
const wildSky=[6,5,7,4,3,0],wildLight=[[.84,1.02,1.04],[1.06,1.06,1.04],[.97,.9,1.08],[1.1,.98,1.02],[.94,1.09,1.04],[1,1,1]];
function trailSky(d){
const air=skyWeather(d);
farPeaks.rotation.y=.055*Math.sin(d*.00067);
mountainAir[0]=air.sunset;mountainAir[1]=air.dusk;mountainAir[2]=air.mist;mountainAir[3]=air.day;
const u=sky.material.uniforms,seam=Math.round(d/sector)*sector;

const a=wildZone(seam-1),b=wildZone(seam),t=smooth(-106,92,d-seam);
u.resort.value=wildSky[t>=1?b:a];u.dayNext.value=wildSky[b];
u.dayMix.value=t>=1||a===b?0:t;
if(vistaSince==null)return;
const first=u.previousVista.value===skyImg;
const fade=smooth(0,first?.75:4.2,clockT-vistaSince);
if(first)u.horizon.value=.88*fade;else u.vistaMix.value=fade;
if(fade>=1)settleVista(u)
}
function makeSection(from,to){
let group=new T.Group(),main=new Batch(),trees=new Batch(),net=new Batch(),brand=new Batch(),ends=new Batch(),shops=new Batch();
let lights=[],radiance=[],scl=[];const emit=(x,y,z,w,co)=>{lights.push(x,y,z);radiance.push(...co);scl.push(w)};
let grid=new T.BufferGeometry(),pos=[],spec=[],tints=[],idx=[];
const wild=courseStyle==='adventure';
const edges=(wild||course.ridge)?[-1,0,1]:[-110,-57,-26,-13,-6,-3,-1,0,1,3,6,13,26,57,110];
for(let j=from;j<=to;j++){
let ctr=centerAt(j),hw=halfAt(j),base=heightAt(j);
const ravine=wild&&features.find(f=>f.chasm&&j>f.d&&j<=f.d+f.chasm);
const event=wild&&expedition(j),river=event?.type===1&&event.p>=29&&event.p<=135;
const drift=features.find(f=>f.kind==='powder'&&abs(f.d-j)<=36);
const seam=Math.round(j/sector)*sector,t=smooth(-88,76,j-seam);
const fromLight=wild?wildLight[wildZone(seam-1)]:wildLight[5],toLight=wild?wildLight[wildZone(seam)]:fromLight;
const red=mix(fromLight[0],toLight[0],t),green=mix(fromLight[1],toLight[1],t),blue=mix(fromLight[2],toLight[2],t);
const z=j%sector,biome=wild?wildZone(j):0;
const weather=wild?stretch(journeyStage(j)).storm:0;
const frosty=(biome===4||weather===5)&&!quietSlope(j)&&!event;
const freshSnow=weather===4||wild&&stretch(journeyStage(j)).place===10;
const cover=frosty&&z<124?-smooth(weather===5&&biome!==4?16:0,42,z)*smooth(124,107,z):
freshSnow?hw*smooth(0,55,z)*smooth(340,268,z):
wild&&wildPowder(j)?hw*smooth(0,18,z-(biome===1?109:127))*smooth(sector,sector-23,z):drift?drift.r*smooth(36,33,abs(drift.d-j)):0;
for(let k=0;k<edges.length;k++){
tints.push(red,green,blue);
let u=edges[k],x=ctr+(Math.abs(u)>=1?sg(u)*(hw+(abs(u)-1)):0),y=base+smooth(1,6,abs(u))*(.86+.28*Math.sin(j*.19))+.037*Math.max(0,abs(u)-5);
if(wild&&!u)x=river?-4.5:forking(j)?2:x;
const voidBelow=ravine&&(!ravine.branch||k===2)||river&&event.p>29&&k===2;
let a=pos.length/3,b=a-edges.length;
pos.push(x,y,-j);spec.push(ctr,hw,drift?.off||0,cover);
if(k&&j>from&&!voidBelow)idx.push(b-1,a-1,a,b-1,a,b)
}
}
attr(grid,'position',pos,3);attr(grid,'specs',spec,4);attr(grid,'snowLight',tints,3);grid.setIndex(idx);group.add(new T.Mesh(grid,snowMat));
if(wild)wildBanks(main,trees,from,to,emit);
else buildResort();
function buildResort(){
const region=sectorOf(mapID),backcountry=course.zone===2;
districtArt(main,from,to,emit);
for(let side of [-1,1]){
const edgeX=d=>centerAt(d)+side*halfAt(d);
const cliff=course.ridge?.side===side;
if(course.ridge)rockFace(main,trees,from,to,edgeX,side,cliff,emit);
for(let d=from;d<to;d+=4){
let x=edgeX(d),y=heightAt(d),x2=edgeX(d+4),y2=heightAt(d+4);
if(cliff||backcountry){
main.box(x,y-.08,-d,.11,1.12,.11,navy);
main.box(x,y+.68,-d,.15,.31,.15,amber);
for(const h of [.44,.92])main.tube([x,y+h,-d],[x2,y2+h,-d-4],.034,h>.5?amber:steel,true);
if(d%12===0)emit(x,y+1,-d,1.22,[1,.43,.11]);
continue
}
main.box(x,y-.06,-d,.098,1.49,.098,navy);
main.box(x,y+1.28,-d,.11,.115,.116,mint);
net.q([x,y,-d],[x2,y2,-d-4],[x2,y2+1.23,-d-4],[x,y+1.23,-d],white);
for(let height of [.13,1.22])main.tube([x,y+height,-d],[x2,y2+height,-d-4],.045,height>1?mint:steel,true);
if((d+side*4)%24===0){
let z=-d;main.box(x,y,-d,.24,2.44,.22,navy);main.box(x,y+1.6,-d,.25,.63,.23,mint);
emit(x,y+2,-d+.15,1.5,col(0x5edfff))
}
if((d+800)%40===0)brand.q([x-side*.03,y+.14,-d],[x2-side*.03,y2+.14,-d-4],[x2-side*.03,y2+1.23,-d-4],[x-side*.03,y+1.23,-d],white,side>0?1:0,side>0?0:1);
}
if(cliff||backcountry)continue;
for(let d=Math.ceil((from-(side>0?14:0))/28)*28+(side>0?14:0);d<to;d+=28){
let x=edgeX(d)+side*.61,y=heightAt(d),z=-d,h=8.2,lx=x-side*1.46;
main.box(x,y,-d,.19,h,.2,steel);main.box(x,y,-d,.41,1.87,.4,navy);
main.tube([x,y+7.9,z],[lx,y+h,z],.15,steel,true);
main.box(lx,y+h-.23,z,1.36,.38,.54,navy);
for(let r of [-1,1]){main.box(lx+r*.34,y+h-.18,z+.18,.61,.28,.23,white);emit(lx+r*.34,y+h-.1,z+.38,5.4,(mapID===1?[1,.69,.28]:mapID===2?[1,.37,.11]:course.tint?mint:[.61,.82,1]))}
}
for(let n=0;n<(course.zone===1?2:mapID===2||mapID>=5?1:smallDevice?2:3);n++)for(let d=from+rand()*3;d<to;d+=1.45+rand()*2.7){
if(course.ridge||[3,6,9,12,15].includes(region)||region===7&&side<0||!region&&side>0&&d>course.len*.55)continue;
if((mapID===5&&side<0)||(mapID>=6&&course.zone!==1&&Math.sin(d/43+side)>.06))continue;
if(!mapID&&side<0&&d>835&&d<1190&&n!==2)continue;
let x=edgeX(d)+side*(course.zone===1?1.2+n*6+rand()*5:4.5+n*11+rand()*11),y=heightAt(d)+.05,z=-d,h=(6.1+rand()*13)*(1+n*.13),r=h*.206;
let k=Math.floor(rand()*4),c=dim([.74,.91,1.06],.64+rand()*.5);
for(let t of (smallDevice&&n?[0]:[0,1])){
let a=rand()*.58-.29+t*PI/2,u=r*Math.cos(a),v=r*Math.sin(a);
trees.q([x-u,y,z-v],[x+u,y,z+v],[x+u,y+h,z+v],[x-u,y+h,z-v],c,k*.25+.002,k*.25+.248)
}
}
if(course.zone===1||mapID!==2&&mapID<5)for(let d=from+16;d<to;d+=mapID===1?40:50){
if(side>0&&d<90||side<0&&d>820&&d<1250||d>1520)continue;
lodge(edgeX(d)+side*(8+rand()*8),heightAt(d)+.33,-d,6+rand()*5,side);
}
}
function lodge(x,y,z,w,side){
let h=4+rand()*2,b=7,mid=y+h,wood=col(0x263141);
main.box(x,y,z,w,h,b,wood);
const pine=col(0x704839),cedar=col(0x433748);
main.box(x,y+.46,z,w+.18,.3,b+.15,cedar);
main.box(x,mid-.37,z,w+.79,.29,b+1.13,cedar);
main.box(x,mid-.24,z,w+1.95,.19,b+1.56,snowWhite);
main.box(x+side*w*.24,mid+.51,z-1.64,.87,2.07,.83,steel);
main.box(x+side*w*.24,mid+2.55,z-1.64,1.05,.2,1.06,snowWhite);
main.box(x,y+2.34,z+4,w+.53,.18,1.33,pine);
main.box(x,y+3.11,z+4.64,w+.47,.087,.085,snowWhite);
for(let j=-4;j<=4;j++)main.box(x+j*w*.122,y+2.36,z+4.62,.086,.78,.07,cedar);
for(const k of [-1,1]){
main.box(x+k*(w*.5-.08),y,z+3.58,.2,h,.32,pine);
main.tube([x+k*w*.47,mid-.11,z+3.75],[x,mid+1.79,z+3.75],.189,pine,true)
}
for(let sg of [-1,1]){
let x1=x+sg*(w*.5+.9);main.q([x1,mid-.15,z+4.3],[x1,mid-.15,z-4.3],[x,mid+1.86,z-4.3],[x,mid+1.86,z+4.3],dim(snowWhite,sg>0?.77:.98));
main.q([x1,mid-.15,z+3.5],[x,mid+1.85,z+3.5],[x,mid,z+3.5],[x1,mid-.16,z+3.5],wood);
}
for(let k=0;k<2;k++)for(let n=-2;n<=2;n++){
let tx=x+n*1.32,ty=y+.72+k*2;
let tint=rand()>.24?col(0xffcc80):col(0x577896);
main.box(tx,ty,z+3.55,.79,1.11,.04,tint);
main.box(tx,ty,z+3.59,.07,1.11,.04,wood);
main.box(x-side*(w*.5+.05),ty,z+n*1.28,.05,1,.84,tint);
if(tint[0]>.9)emit(tx,ty+.58,z+3.62,2.5,[.52,.22,.08])
}
}
if(mapID>=3&&course.zone!==1&&!course.ridge&&!backcountry){
for(let d=Math.ceil(from/32)*32;d<to;d+=32){
const y=heightAt(d),z=-d;
for(const side of [-1,1]){
let x=centerAt(d)+side*(halfAt(d)+1.7);
if(mapID===3){
if(side>0)continue;
const bx=t=>centerAt(t)-halfAt(t)-2;
for(let a=d;a<d+32;a+=4){
const y0=heightAt(a)+.94,y1=heightAt(a+4)+.94;
main.q([bx(a),y0,-a],[bx(a)-5,y0,-a],[bx(a+4)-5,y1,-a-4],[bx(a+4),y1,-a-4],col(0x559fa8))
}
continue
}
if(mapID===4||mapID===5){
const h=mapID===4?3.9:5.4;
main.box(x,y,z,.105,h,.105,steel);
for(let k=0;k<4;k++)main.box(x+side*(k+.5)*.57,y+h-.59-.11*k,z,.58,.78-.125*k,.09,k%2?white:mint);
}else if(mapID===6||course.zone===2){
const rock=col(0x394e73),h=9+Math.sin(d/29+side)*4;
for(let j=0;j<3;j++){
const px=x+side*(9+3*j),pz=z-9*j,H=h+Math.sin(d/11+j)*4;
const a=[px-side*4,y-3,pz+7],b=[px-side*5,y-3,pz-7],c=[px+side*6,y-3,pz-6];
const summit=[px+side*3,y+H,pz-1],left=[px,y+H*.64,pz+4],right=[px+side*1.8,y+H*.55,pz-4];
main.q(a,b,right,left,dim(rock,.89+j*.08));main.q(b,c,summit,right,dim(rock,.61));
main.q(left,right,summit,[px+side*3,y+H*.83,pz+3],dim(snowWhite,.75));
main.q(a,left,summit,[px+side*4,y-2,pz+7],rock)
}
}else{
main.tube([x,y+.2,z],[x-side*2,y+5.8,z],.19,mint,true);
main.tube([x-side*2,y+5.8,z],[x-side*5,y+7.9,z],.19,mint,true);
emit(x-side*2,y+5.8,z,4,mint)
}
}
}
}
if(mapID!==2&&mapID<5)for(let d=Math.ceil((from-28)/60)*60+28;d<to;d+=60){
const setback=mapID===0?29:mapID>=3?27:23.1;let x=centerAt(d)-setback,y=heightAt(d),z=-d;
main.box(x,y,z,.47,12.4,.52,steel);main.box(x,y+11.83,z,6.9,.35,.31,navy);
for(let e of [-1,1]){
const cable=(t)=>[mix(x,centerAt(d+60)-setback,t)+e*2.99,mix(y,heightAt(d+60),t)+12-1.69*Math.sin(t*PI),z-60*t];
for(let i=0;i<10;i++)main.tube(cable(i/10),cable((i+1)/10),.046,navy,true);
for(let phase of [.23,.69]){
let [a,b,c]=cable(phase);
if(e===1&&phase===.23){
main.box(a,b-1.31,c,.12,1.3,.12,steel);
main.box(a,b-3.3,c,2.75,2.22,1.86,col(0xaf3f47));
main.box(a,b-2.78,c,2.81,1.38,1.94,navy);
main.box(a,b-2.71,c+1,2.49,1.18,.04,col(0x5f8eaa));
main.box(a,b-2.78,c+1.03,.11,1.42,.04,navy);
main.box(a,b-1.12,c,2.92,.24,2.03,snowWhite);
for(const k of [-1,1])main.box(a+k*1.29,b-2.78,c+.97,.1,1.42,.17,navy);
continue
}
main.box(a,b-1.93,c,.077,1.98,.071,navy);main.box(a,b-2.3,c,2.5,.19,.87,navy);
main.box(a,b-2.19,c-.35,2.49,.84,.12,steel);
for(let j of [-1,1])main.tube([a,b-1.47,c],[a+j*1.15,b-2.26,c],.064,navy,true)
}
}
}
if(mapID===1){
for(let d=Math.ceil(from/22)*22;d<to;d+=22){
for(let side of [-1,1]){
let x=centerAt(d)+side*(halfAt(d)-.55),y=heightAt(d),z=-d;
main.box(x,y,z,.155,3.25,.155,col(0x483027));
main.box(x,y+2.23,z,.55,.88,.56,col(0xfbb85c));
main.box(x,y+3.11,z,.79,.15,.77,navy);main.box(x,y+2.11,z,.72,.14,.73,navy);
emit(x,y+2.69,z+.38,4.9,[1,.53,.16])
}
if(d%66===0){
const cable=t=>[centerAt(d)+(2*t-1)*(halfAt(d)+.1),heightAt(d)+7.4-2.89*Math.sin(Math.PI*t),-d];
for(let k=0;k<24;k++){
let a=cable(k/24),b=cable((k+1)/24);
main.tube(a,b,.056,navy,true);main.box(a[0],a[1]-.28,a[2],.105,.22,.12,amber);emit(a[0],a[1]-.22,a[2]+.1,1.4,[1,.57,.18])
}
for(let x of [-1,1])main.box(centerAt(d)+x*(halfAt(d)+.1),heightAt(d),-d,.18,7.61,.2,navy)
}
}
}
if(mapID===2||course.sky===2&&region!==12){
for(let d=Math.ceil((from-18)/48)*48+18;d<to;d+=48){
const ox=centerAt(d),y=heightAt(d),z=-d,ext=halfAt(d)+.64,a=col(0x364254),b=col(0x985437),dark=col(0x162938);
for(let sign of [-1,1]){
let x=ox+sign*ext;
main.box(x,y,z,.66,10.2,.76,a);main.box(x,y,z+.41,.19,9,.048,b);main.box(x,y+1,z+.43,.44,.65,.066,amber);
main.tube([x,y+4.6,z],[x-sign*4,y+8.68,z],.32,a,true);
for(let i=0;i<2;i++){
let h=8+rand()*15,t=x+sign*(9+rand()*4),j=z+i*21;
main.box(t,y-1,j,11,h,18,dark);main.box(t,y+h-1,j,11.5,.36,18.3,a);
for(let row=0;row<3;row++){
for(let n=0;n<7;n++)main.box(t-sign*5.55,y+h-3.7-row*2.12,j+2.3*n-7,.09,1,1.6,rand()<.73?col(0xe5752d):a);
main.box(t,y+h-3.5-row*2.12,j+9.09,8.6,.7,.1,rand()>.35?amber:a)
}
main.box(t+1,y+h-1,j,1.79,8,1.86,a);
for(let k=0;k<3;k++)main.box(t+1,y+h+5.9-k*1.8,j,1.89,.84,1.94,b);
emit(t+1,y+h+7.18,j,5,[1,.12,.028])
}
}
main.box(ox,y+8.5,z,2*ext,.43,.76,dark);main.box(ox,y+10,z,2*ext,.36,.78,a);
for(let k=0;k<18;k++){
let p=ox-ext+2*ext*k/18;main.tube([p,y+(k%2?10:8.56),z],[p+ext/9,y+(k%2?8.56:10),z],.17,b,true)
}
for(let sign of [-1,1]){main.box(ox+sign*6.4,y+8.13,z+.3,2.6,.33,.33,amber);emit(ox+sign*6.4,y+8.31,z+.59,7.6,[1,.274,.053])}
}
}

for(let g of gates)if(g.racing&&g.d>=from&&g.d<to){
for(let [mid,r,gold,outer] of [[g.x,g.r,false],[g.gold,3.05,true],[g.carve,carveRadius,false,true]]){
if(mid==null)continue;
let hue=outer?col(0xe29aff):gold?col(0xffac28):col(0x2ae9ff),deep=outer?col(0x8534d5):gold?col(0xb15a0a):col(0x075eac),h=heightAt(g.d),z=-g.d;
if(outer){
for(let e of [-1,1]){
const x=mid+e*r;
main.box(x,h,z,.19,3.05,.19,deep);main.box(x,h+.85,z+.11,.2,2.19,.14,hue);
emit(x,h+3,z,3.3,[.8,.22,1]);
main.tube([mid+g.inward*.55,h+2.82,z],[mid-g.inward*.38,h+2.82+e*.62,z],.17,hue,true)
}
for(let j=-4;j<4;j++)main.tube([mid+j*.9,h+3.94-.06*j*j,z],[mid+(j+1)*.9,h+3.94-.06*(j+1)*(j+1),z],.14,hue,true)
}
if(gold)for(let e of [-1,1]){
let x=mid+e*r;
main.box(x,h,z,.18,3.04,.16,deep);main.box(x,h+1.1,z+.09,.2,1.95,.09,hue);
main.box(x+e*.4,h+.39,z,.74,2.08,.08,hue);
emit(x,h+3.01,z,3.4,[1,.58,.06]);
main.tube([mid,h+3.7,z],[mid+e*.8,h+2.9,z],.19,hue,true);
main.tube([mid+e*.8,h+2.9,z],[mid,h+2.1,z],.19,hue,true)
}
if(!outer)for(let e of [-1,1]){
main.tube([mid,h+3.02,z],[mid+e*.6,h+3.61,z],.127,gold?white:hue,true);
if(!gold)main.tube([mid,h+3.44,z],[mid+e*.6,h+4.03,z],.127,hue,true);
}
for(let k=0;k<3;k++){
let d=g.d-k*3.25-.63,y=heightAt(d)+.044;
for(let e of [-1,1]){
main.q([mid,y,-d],[mid+e*1.79,heightAt(d-1.43)+.044,-d+1.43],[mid+e*1.79,heightAt(d-1.99)+.044,-d+1.99],[mid,heightAt(d-.56)+.044,-d+.56],k===0?hue:deep)
}
}
main.box(mid,h+.027,z,r*2,.025,.27,hue)
}
}
for(let g of gates)if(g.d>=from&&g.d<to)for(let e of [-1,1]){
let x=g.x+e*g.r,z=-g.d,y=heightAt(g.d),k=col(g.racing?0x047bd2:0x0c789a);
main.box(x,y,z,.111,2.33,.11,navy);main.box(x,y+1.9,z,.143,.47,.14,mint);
main.box(x+e*.385,y+.44,z,.75,1.52,.065,k);
main.box(x+e*.385,y+.42,z+.046,.75,.095,.017,mint);
for(let m of [.88,1.42])for(let j of [-1,1])main.tube([x+e*.16,y+m,z+.069],[x+e*.568,y+m+j*.185,z+.069],.111,white);
emit(x,y+2.19,z+.14,2,[.28,.91,1]);
}
if(!mapID)for(let d=870;d<=1170;d+=12)if(d>=from&&d<to)for(let e of [-1,1]){
let x=centerAt(d)+e*4.85,y=heightAt(d);main.box(x,y,-d,.18,.51,.18,navy);main.box(x,y+.42,-d,.19,.12,.19,mint);emit(x,y+.58,-d,1.8,[.14,.76,1])
}
for(let d of [-8,...starts.slice(1).map(d=>d-9),TOTAL])if(d>=from&&d<to){
let y=heightAt(d),x=centerAt(d),w=halfAt(d)-.25,z=-d;
for(let e of [-1,1]){main.box(x+e*w,y,z,.65,6.14,.8,navy);main.box(x+e*w,y+.4,z+.43,.32,4.5,.06,mint);emit(x+e*w,y+4.9,z+.52,3,mint)}
main.box(x,y+5.33,z,2*w+.66,.92,.75,navy);main.box(x,y+5.27,z,2*w+.68,.075,.82,mint);
(d===TOTAL?ends:d===starts[2]-9?shops:brand).q([x-4.2,y+4.9,z+.445],[x+4.2,y+4.9,z+.445],[x+4.2,y+7,z+.445],[x-4.2,y+7,z+.445],white);
if(d===TOTAL)for(let i=-21;i<=21;i++)for(let j=0;j<2;j++)main.box(x+.74*i,y+.017+j*.08,z+.73*j,.74,.025,.74,(i+j)%2?navy:white)
}
if(from<=TOTAL&&to>TOTAL)for(let side of [-1,1])lodge(centerAt(TOTAL)+side*13,heightAt(TOTAL+17),-TOTAL-17,12,side);
if(courseStyle==='ride'&&matchType==='free')for(let d=TOTAL-55;d<TOTAL-5;d+=8){
if(d<from||d>=to)continue;
for(const side of [-1,1]){
const pt=(u,v)=>[centerAt(d+v)+side*u,heightAt(d+v)+.033,-d-v];
const hue=side===1?mint:col(0xffdf64);
for(const sign of [-1,1])main.q(pt(4,0),pt(2.5,sign*1.6),pt(1.85,sign*1.6),pt(3.35,0),hue)
}
}
}
buildCourseArt(main,group,from,to,emit,trees);
main.build(geoMat,group);trees.build(pineMat,group);net.build(netMat,group);brand.build(logoMat,group);ends.build(endMat,group);shops.build(midMat,group);
let gl=new T.BufferGeometry();attr(gl,'position',lights,3);attr(gl,'tint',radiance,3);attr(gl,'scale',scl,1);
group.add(new T.Points(gl,glowMat));scene.add(group);chunks.push({from,to:wild?to+103:to,group})
}

let sectionSeed=0,sectionStart=0,sectionMap=-1;
function buildThrough(distance){
if(sectionMap!==mapID||sectionStart>=distance||sectionStart>=TOTAL+140)return;
const fxSeed=seed;
seed=sectionSeed;
try{
while(sectionStart<distance&&sectionStart<TOTAL+140){
makeSection(sectionStart,sectionStart+80);
sectionStart+=80
}
}finally{sectionSeed=seed;seed=fxSeed}
}
function releaseSection(ch){
ch.group.traverse(o=>{if(o.geometry)o.geometry.dispose()});scene.remove(ch.group)
}
function showTerrain(d,scouting=false){
sky.material.uniforms.sunYaw.value=.285*Math.min(1,cam.aspect*1.34);
if(courseStyle!=='adventure'){
if(mode==='ready'&&!scouting)mountainAir.fill(0);
else{
mountainAir.set(districtAir[sectorOf(mapID)]);
mountainAir[2]*=.86+.14*Math.sin(d*.022)
}
}
if(courseStyle==='adventure'){
trailSky(d);
while(chunks[0]?.to<d-430)releaseSection(chunks.shift());
while(wildlife[0]?.f.d<d-540)wildlife.shift();
let i=0;
for(const f of features)if(f.kind==='ice'&&f.d>d-23){
snowMat.uniforms[i?'frostB':'frostA'].value.set(f.d,f.off,0);if(++i===2)break
}
if(i<2)snowMat.uniforms.frostB.value.set(-500,0,0);
if(!i)snowMat.uniforms.frostA.value.set(-500,0,0)
}
const far=d+(lowQuality?(scouting?160:155):225);
buildThrough(far+(scouting||d>0?80:0));
for(const ch of chunks)ch.group.visible=ch.from<far&&ch.to>d-(scouting?50:44)
}
function rebuild(whole=false,opening=false){
mountainAir.fill(0);
farPeaks.position.y=courseStyle==='adventure'?0:-64*smooth(.11,.44,course.drop/course.len);
farPeaks.rotation.y=courseStyle==='adventure'?0:(mapID-1)*2.4;
for(const ch of chunks)releaseSection(ch)
wildlife.length=0;const bands=features.filter(f=>f.kind==='ice');
for(const [i,key] of ['frostA','frostB'].entries())snowMat.uniforms[key].value.set(bands[i]?.d??-500,bands[i]?.off??0,0);
sky.material.uniforms.dayMix.value=0;
sky.material.uniforms.canyon.value=course.ridge?1:0;
chunks.length=0;sectionMap=mapID;sectionStart=-80;sectionSeed=11191+mapID*17;mint=col(course.tint||[0x68faff,0xffdc8a,0xff9729][mapID]);
sky.material.uniforms.resort.value=snowMat.uniforms.palette.value=courseStyle==='adventure'?0:skiTheme(mapID);snowMat.uniforms.theme.value=mapID;
if(courseStyle==='adventure'&&features.length)sectionStart=Math.max(-80,Math.floor(features[0].d/80)*80-80);
const ahead=opening&&lowQuality?235:305;
buildThrough(whole&&Number.isFinite(TOTAL)?TOTAL+140:sectionStart+ahead)
}

function oval(part,x,y,z,a,h,w,tilt,color){
const coord=(u,v)=>{
const p=a*Math.cos(v)*Math.cos(u),q=h*Math.sin(v);
return [x+p*Math.cos(tilt)-q*Math.sin(tilt),y+p*Math.sin(tilt)+q*Math.cos(tilt),z+w*Math.cos(v)*Math.sin(u)]
};
for(let j=-3;j<3;j++)for(let i=0;i<9;i++){
const t=i*TWO/9,t1=(i+1)*TWO/9,v=j*PI/6,v1=(j+1)*PI/6;
part.q(coord(t,v),coord(t1,v),coord(t1,v1),coord(t,v1),dim(color,.81+.19*Math.sin(v)+.09*Math.sin(t)))
}
}
const wildlife=[];
function buildCourseArt(b,group,from,to,emit,trees){
const cyan=col(0x29edfa),ink=col(0x103356),gold=col(0xffcc42),orange=col(0xff601c);
for(const f of features){
const {x,d,r,kind}=f;
if(d<from||d>=to)continue;
const y=heightAt(d),z=-d;
if(kind==='viaduct'){railBridge(b,group,f,emit);continue}
if(kind==='vista'){alpineVista(b,group,f,emit);continue}
if(kind==='guest'){buildGuest(group,f);continue}
if(kind==='expedition'){expeditionArt(b,group,f,emit);continue}
if(['personal','fork','arch'].includes(kind)){passArt(b,trees,f,emit);continue}
if(['bend','wall','ring','rock','ball','paw','lake','split'].includes(kind)){wildArt(b,group,f,emit,trees)}else if(kind==='item'){
if(f.drop||f.type==='eagle')airDelivery(group,f);
const tint=f.type==='spark'?mint:f.type==='eagle'?gold:f.type==='wing'?cyan:f.type==='rush'?gold:col(0xaf92ff);
const marker=new Batch(),vertex=([u,v],front=0)=>[u,v,front];
const diamond=[[0,1.19],[-1.04,0],[0,-1.19],[1.04,0]];
marker.q(...diamond.map(a=>vertex(a)),tint);
marker.q(...diamond.map(([u,v])=>vertex([u*.81,v*.81],.04)),ink);
const shapes={
spark:[[0,.72],[-.17,.18],[-.62,0],[-.17,-.18],[0,-.72],[.17,-.18],[.62,0],[.17,.18]],
wing:[[-.74,.43],[-.25,.31],[0,.04],[.25,.31],[.74,.43],[.48,.02],[.25,-.09],[.39,-.11],[0,-.52],[-.39,-.11],[-.25,-.09],[-.48,.02]],
freeze:[[0,.69],[.44,.1],[.28,-.39],[0,-.62],[-.28,-.39],[-.44,.1]],
rush:[[-.36,-.07],[.03,.62],[.35,.62],[.12,.14],[.4,.14],[-.23,-.62],[-.06,-.07]]
};
const glyph=shapes[f.type==='eagle'?'wing':f.type];
glyph.forEach((pt,i)=>marker.q(vertex([0,0],.08),vertex(pt,.08),vertex(glyph[(i+1)%glyph.length],.08),vertex([0,0],.08),tint));
const root=marker.build(geoMat,group),glow=new T.BufferGeometry();
attr(glow,'position',[-.98,0,0,.98,0,0],3);
attr(glow,'tint',[...tint,...tint],3);attr(glow,'scale',[2.1,2.1],1);
root.add(new T.Points(glow,glowMat));root.position.set(x,y+1.4,z);
wildlife.push({f,root,pickup:true})
}else if(kind==='tree'){
for(const x of f.trunks){
const h=8.7+3*Math.sin(x*.74)+d%5,k=d%4;
for(let i=0;i<3;i++){
const a=i*PI/3+.3,u=.195*h*Math.cos(a),v=.195*h*Math.sin(a);
trees.q([x-u,y+.62,z-v],[x+u,y+.62,z+v],[x+u,y+.62+h,z+v],[x-u,y+.62+h,z-v],dim(white,.92),k*.25+.002,k*.25+.248)
}
b.box(x,y-.1,z,.49,2.8,.49,steel);
b.box(x,y-.07,z,.95,1.07,.95,orange);
b.box(x,y+.65,z,.99,.16,.99,gold);
b.box(x,y+.97,z,1,.14,1,snowWhite)
}
}else if(f.park){
const rail=kind==='rail',deck=rail?col(0x274673):col(0x195371);
const pt=(u,l,h=0)=>[x+u,heightAt(l)+.018+parkRise(f,l)+h,-l];
for(let n=d-7;n<d+7;n+=.5){
const m=n+.5;
b.q(pt(-r,n),pt(r,n),pt(r,m),pt(-r,m),deck);
for(const side of [-1,1]){
const a=r*side,c=(r-.115)*side;
b.q(pt(a,n,.01),pt(c,n,.01),pt(c,m,.01),pt(a,m,.01),rail?gold:cyan);
b.q(pt(a,n),pt(a,m),pt(a,m,-.22),pt(a,n,-.22),n%2===0?gold:ink)
}
}
for(const n of [d-5,d-1,d+3,d+6]){
for(const side of [-1,1])b.q(pt(0,n,.025),pt(side*r*.58,n-.68,.025),pt(side*r*.58,n-.99,.025),pt(0,n-.31,.025),gold);
b.box(x,heightAt(n)-.06,-n,r*1.4,parkRise(f,n),.3,ink)
}
for(const side of [-1,1])emit(x+r*side,heightAt(d-7)+.15,z+7,1.88,[1,.83,.16])
}else if(kind==='powder'){
for(let n=d-36;n<=d+36;n+=12)for(const side of [-1,1]){
const a=centerAt(n)+f.off+r*side,h=heightAt(n);
b.box(a,h,-n,.06,.82,.06,ink);
b.box(a,h+.54,-n,.09,.3,.09,mint);
if(n===d-36)b.q([a,h+.82,-n],[a+side*.67,h+.78,-n],[a+side*.58,h+.38,-n],[a,h+.47,-n],mint)
}
}else if(kind==='jump'){
if(f.chasm)ravine(b,f,emit);
const pt=(u,l,h=0)=>[x+u,heightAt(l)+.009+rampRise(f,l,x+u)+h,-l];
const cols=[-r-.7,-r-.35,-r,-r+.21,-r+.35,0,r-.35,r-.21,r,r+.35,r+.7];
for(let i=1;i<cols.length;i++){
let a=cols[i-1],c=cols[i],k=Math.abs((a+c)/2);
for(let j=0;j<f.len*2;j++){
const n=d-f.len+j*.5,m=n+.5;
const hue=k>r?dim(snowWhite,.78):k>r-.21?cyan:k>r-.35?ink:j===f.len*2-1?gold:dim(snowWhite,.87+j*.009);
b.q(pt(a,n),pt(c,n),pt(c,m),pt(a,m),hue)
}
b.q(pt(a,d),pt(c,d),[x+c,y,z],[x+a,y,z],steel)
}
for(const side of [-1,1]){
for(const l of [d-2,d-4.1,d-6.2]){
b.q(pt(0,l,.025),pt(side*1.39,l-1,.025),pt(side*1.39,l-1.45,.025),pt(0,l-.45,.025),ink)
}
const ex=x+side*(r+.6);
b.box(ex,y,z,.095,2.04,.095,ink);
b.box(ex,y+1.48,z,.13,.61,.13,gold);
b.q([ex,y+1.93,z],[ex+side*.78,y+1.75,z],[ex+side*.78,y+1.45,z],[ex,y+1.31,z],gold);
emit(ex,y+2,z,2.9,[1,.82,.24]);
for(let i=0;i<4;i++){
const m=d+7+i*2.6;
b.q([ex-.08,heightAt(m)+.028,-m],[ex+.08,heightAt(m)+.028,-m],[ex+.08,heightAt(m+1.55)+.028,-m-1.55],[ex-.08,heightAt(m+1.55)+.028,-m-1.55],cyan)
}
}
}else if(kind==='pad'){
for(let i=-1;i<=1;i++){
const m=x+i*1.29;
b.box(m,y-.13,z,1.27,1.05,.83,orange);
b.box(m,y+.87,z,1.29,.11,.85,snowWhite);
b.box(m,y+.16,z+.423,1.28,.59,.04,ink);
for(let h of [-1,1])b.tube([m-.19*f.side,y+.46,z+.45],[m+.17*f.side,y+.46+h*.23,z+.45],.129,white);
}
for(const side of [-1,1]){
const m=x+side*1.93;
b.box(m,y,z,.09,1.65,.11,orange);b.box(m,y+1.48,z,.13,.19,.14,gold);
emit(m,y+1.61,z,2.6,[1,.31,.04])
}
}else if(kind==='ice'){
for(let l=d-18;l<=d+18;l+=6)for(let side of [-1,1]){
const m=centerAt(l)+f.off+side*r,h=heightAt(l);
b.box(m,h,-l,.096,.47,.096,ink);
b.box(m,h+.3,-l,.115,.18,.115,cyan);
emit(m,h+.48,-l,1.38,[.17,.77,1])
}
}else if(f.animal){
const body=new Batch(),legs=new Batch(),shadow=new Batch(),fox=kind==='fox';
const coat=fox?col(0xed7026):col(0xdae6ed),belly=fox?col(0xfff0d6):white,boot=fox?col(0x3e2526):col(0x91aac4);
oval(body,0,.39,0,fox?.47:.35,.246,.218,-.1,coat);
oval(body,.31,.54,0,.234,.21,.193,-.22,coat);
oval(body,.458,.475,0,.148,.104,.141,-.11,belly);
oval(body,.58,.49,0,.04,.037,.051,0,navy);
oval(body,fox?-.56:-.32,.416,0,fox?.36:.112,fox?.143:.112,.12,.25,fox?coat:belly);
if(fox)oval(body,-.85,.345,0,.12,.089,.095,.25,belly);
for(const side of [-1,1]){
const z=side*.123;
oval(body,.233,fox?.72:.83,z,fox?.085:.071,fox?.15:.29,.067,fox?.09:.34,fox?boot:coat);
if(!fox)oval(body,.202,.89,z*1.38,.041,.175,.025,.34,col(0xf2b1ad));
oval(body,.407,.576,z*1.38,.032,.034,.022,0,navy);
oval(body,.418,.59,z*1.52,.009,.009,.008,0,white);
oval(legs,-.215,.24,z,.125,.225,.102,.38,coat);
oval(legs,-.15,.072,z,.167,.067,.078,-.1,boot);
oval(legs,.238,.185,z,.061,.177,.067,.26,boot)
}
const root=new T.Group();group.add(root);
const feet=legs.build(geoMat,root);body.build(geoMat,root);
for(let i=0;i<12;i++){
const point=u=>[.52*Math.cos(u),.031,.24*Math.sin(u)];
shadow.q([0,.031,0],point(i*PI/6),point((i+1)*PI/6),[0,.031,0],col(0x6685a3))
}
const shade=shadow.build(geoMat,group);
wildlife.push({root,feet,shade,f});
root.position.set(crossingX(f,0),y,z);shade.position.copy(root.position);
shade.rotation.x=Math.atan(slopeAt(d));
for(let side of [-1,1]){
let m=centerAt(d)+side*(halfAt(d)-.65);
b.box(m,y,z,.094,2,.1,ink);
const diamond=k=>[[m-k,y+1.9,z+.05*k],[m,y+1.9+k,z+.05*k],[m+k,y+1.9,z+.05*k],[m,y+1.9-k,z+.05*k]];
b.q(...diamond(.78),gold);
b.box(m,y+1.61,z+.09,.42,.27,.06,ink);
for(let k=-1;k<=1;k++)b.box(m+k*.23,y+1.977-abs(k)*.09,z+.09,.14,.15,.06,ink)
}
}
}
}
function animateCrossings(s){
snowMat.uniforms.contactShade.value[2]=0;
snowMat.uniforms.gallery.value=0;
for(const entry of wildlife){
const {f,root,feet,shade}=entry;
if(entry.pickup){
const ahead=f.d-s.d;
root.visible=ahead>0&&ahead<134;
if(root.visible)root.scale.setScalar(.24+.76*smooth(0,5,ahead));
continue
}
if(entry.bridge){moveBridge(entry,s);continue}
if(entry.scenic){moveVista(entry,s);continue}
if(abs(s.d-f.d)>134)continue;
if(f.kind==='guest'){moveGuest(entry,s);continue}
if(entry.parts){moveExpedition(entry,s);continue}
if(!f.animal){moveWild(entry,s);continue}
let x=crossingX(f,s.t,s.heat);
const v=crossingX(f,s.t+.02,s.heat)-x;
if(s.yieldAt===f.d){
const side=s.yieldSide,room=halfAt(f.d)-.7,c=centerAt(f.d);
const clear=s.x+side*Math.max(2.45,side*(x-s.x));
x=mix(x,clamp(clear,c-room,c+room),smooth(7,1,abs(s.d-f.d)))
}
const gait=s.t*(f.kind==='fox'?14:18)+f.d,lift=Math.max(0,Math.sin(gait));
root.position.set(x,heightAt(f.d)+lift*.21,-f.d);
root.rotation.z=.16*Math.cos(gait);root.scale.x=v<0?-1:1;
feet.rotation.z=-.34*Math.cos(gait);
shade.position.x=x;shade.scale.setScalar(1-lift*.23)
}
}

function buildGuest(group,f){
const photo=f.role==='selfie',dash=f.role==='dash',duck=f.role==='duck';
const pink=col(0xff649d),lemon=col(0xffdf31),blue=col(0x14bef9),orange=col(0xff5925);
for(let i=0;i<(dash?2:1);i++){
const root=new T.Group(),pivot=new T.Group(),body=new Batch(),base=new Batch();
group.add(root);root.add(pivot);root.visible=false;
const lightSuit=photo&&f.side>0;
const coat=photo?(lightSuit?snowWhite:pink):dash?(i?blue:orange):lemon;
const shadow=col(0x6381a1);
let flash,spray,legs;
if(f.role==='board'){
oval(base,0,.022,0,1.19,.018,.29,0,shadow);
base.box(0,.048,0,2.12,.097,.42,navy);base.box(0,.142,0,2.12,.05,.424,orange);
for(const k of [-1,1]){
oval(base,k*1.04,.164,0,.22,.083,.218,k*.32,orange);
base.box(k*.42,.18,0,.26,.24,.34,steel);base.box(k*.42,.39,0,.29,.053,.36,lemon)
}
base.build(geoMat,root);wildlife.push({f,i,root,pivot});continue
}
if(duck){
const pt=(j,k)=>{
const a=j*PI/14,b=k*PI/5,r=.82+.39*Math.cos(b);
return [r*Math.cos(a),.38+.36*Math.sin(b),r*Math.sin(a)]
};
for(let j=0;j<28;j++)for(let k=0;k<10;k++)
body.q(pt(j,k),pt(j+1,k),pt(j+1,k+1),pt(j,k+1),dim(j%7===0?white:lemon,.8+.23*Math.sin(k*PI/5)));
oval(body,0,.9,-.79,.35,.54,.33,0,lemon);
oval(body,0,1.32,-.86,.48,.44,.45,0,lemon);
oval(body,0,1.21,-1.29,.31,.11,.26,0,orange);
for(const k of [-1,1]){
oval(body,k*.34,1.4,-1.13,.073,.089,.07,0,navy);
oval(body,k*.351,1.43,-1.16,.027,.027,.027,0,white)
}
}else{
const pants=photo||dash?body:new Batch();
const limb=(a,b,r,c,part=body)=>{
const [x,y,z]=a,[u,v,w]=b;
for(let j=0;j<3;j++){
const t=(j+.5)/3;
oval(part,mix(x,u,t),mix(y,v,t),mix(z,w,t),r,r*1.23,r,0,dim(c,1-j*.064))
}
};
for(const k of [-1,1]){
const x=k*.205;
if(!photo){
base.box(x,.024,0,.139,.054,1.87,navy);
base.box(x,.079,0,.14,.016,1.86,coat);
base.tube([x,.056,-.93],[x,.14,-1.08],.14,coat,true)
}
base.box(x,.092,-.04,.196,.15,.36,steel);
oval(pants,x,.24,0,.123,.18,.15,0,navy);
limb([x,.32,0],[x,.54,-.15],.135,photo?(lightSuit?navy:white):steel,pants);
limb([x,.57,-.16],[k*.14,.91,.07],.15,photo&&!lightSuit?snowWhite:navy,pants);
const hand=photo?(k>0?[.61,1.48,.27]:[-.56,1.84,.12]):[k*(dash?.52:.67),dash?.98:1.39,dash?-.14:.07];
const elbow=[k*.436,photo?1.37:1.09,.068];
limb([k*.24,1.36,0],elbow,.113,coat);
limb(elbow,hand,.092,photo?white:coat);
oval(body,...hand,.11,.129,.11,0,navy);
if(!photo){
const tip=[k*.86,.1,.91];
body.tube(hand,tip,.033,steel,true);
oval(body,...tip,.095,.026,.087,0,coat)
}
}
if(pants!==body)legs=pants.build(geoMat,root);
oval(body,0,1.16,.018,.338,.444,.272,0,coat);
oval(body,0,1.04,.014,.344,.091,.284,0,photo?(lightSuit?navy:white):white);
oval(body,0,1.44,0,.318,.138,.268,0,navy);
oval(body,0,1.695,0,.257,.286,.26,0,photo?white:navy);
oval(body,0,1.766,0,.271,.234,.27,0,photo?(lightSuit?navy:pink):coat);
oval(body,0,1.69,0,.277,.071,.279,0,white);
oval(body,0,1.705,-.206,.26,.127,.109,0,navy);
oval(body,0,1.71,-.237,.235,.093,.1,0,photo?col(0x53dcff):blue);
if(photo){
base.box(0,.025,0,1.71,.075,.33,navy);
base.box(0,.101,0,1.73,.014,.34,pink);
for(const k of [-1,1]){
oval(base,k*.836,.105,0,.118,.06,.177,0,pink);
limb([k*.213,1.61,-.096],[k*.256,1.18,-.242],.062,col(0x352438));
oval(body,k*.155,2.092,0,.093,.247,.08,-k*.23,white);
oval(body,k*.155,2.098,-.062,.054,.17,.031,-k*.23,pink)
}
body.tube([.55,1.42,.26],[1.22,2.03,-.48],.062,navy,true);
body.box(1.22,1.94,-.48,.26,.43,.062,navy);
body.box(1.22,1.97,-.446,.21,.37,.01,blue);
const light=new Batch();
for(let j=0;j<4;j++){
const a=j*PI/4,dx=Math.cos(a)*.34,dy=Math.sin(a)*.34;
light.tube([-dx,-dy,0],[dx,dy,0],.051,white,true)
}
flash=light.build(geoMat,pivot);flash.position.set(1.22,2.19,-.534)
}else{
const dust=new Batch();
for(let k=0;k<12;k++)oval(dust,Math.sin(k*67)*.79,.14+(k%4)*.106,.43+k*.121,.17,.1,.23,0,k%2?white:snowWhite);
spray=dust.build(geoMat,root)
}
}
oval(base,0,.022,.04,duck?1.17:photo?.91:.49,.014,photo?.32:1,0,shadow);
base.build(geoMat,root);body.build(geoMat,pivot);
wildlife.push({f,i,root,pivot,flash,spray,legs})
}
}
function moveGuest({f,i,root,pivot,flash,spray,legs},s){
const {d,x,p,fall,out}=guestPose(f,s,i),left=d-s.d;
root.visible=!out&&left> -6&&left<110;
if(!root.visible)return;
root.position.set(x,heightAt(d)+.02,-d);
root.rotation.x=Math.atan(slopeAt(d));
if(f.role==='board'){root.rotation.y=f.side*(.23+.49*Math.sin(p*.064));return}
const wobble=Math.sin(s.t*5+i);
if(f.role==='duck'){
pivot.rotation.y=f.side*1.22;
pivot.rotation.z=.12*wobble;pivot.position.y=.065*(1+wobble)
}else if(flash){
root.rotation.y=2.68;
pivot.rotation.z=.064*Math.sin(s.t*2.9);
flash.visible=left>4&&left<33&&s.t%1.36<.14
}else{
const dash=f.role==='dash';
root.rotation.y=f.side*(dash?.47*smooth(48,13,p)-.57*smooth(63,88,p):.24+fall*1.09);
pivot.rotation.z=(dash?.095:.24)*wobble*(1-fall);
if(legs){
legs.rotation.x=fall*1.3;legs.position.y=.086*fall;
const tilt=fall*(1.3-1.03*smooth(25,42,p));
pivot.rotation.x=tilt;
pivot.position.set(0,.086*fall+.87*(Math.cos(legs.rotation.x)-Math.cos(tilt)),.87*(Math.sin(legs.rotation.x)-Math.sin(tilt)))
}else pivot.rotation.x=-.23;
spray.visible=dash||fall>0&&fall<1;
spray.scale.setScalar(dash?.58+.14*wobble:Math.sin(PI*fall)*1.4)
}
}
function wildArt(b,group,f,emit,trees){
if(f.kind==='paw'||f.kind==='lake')return wildTrack(b,group,f);
const {x,d,r,kind,side}=f,y=heightAt(d),z=-d,w=halfAt(d);
const cyan=col(0x35fff1),red=col(0xff4a22),orange=col(0xffac39);
const paint=(x,n)=>[x,heightAt(n)+.053,-n];
if(kind==='split'){
for(const a of [-1,1]){
const m=x+a*(r+.36);
b.box(m,y-.12,z,.76,3.7,.74,navy);
for(let j=0;j<4;j++)b.box(m,y+.86*j,z,.79,.5,.77,orange);
emit(m,y+3.6,z,4.1,orange);
for(let n=d-19;n<d;n+=3)b.q(paint(m,n),paint(m+.22,n),paint(m+.22,n+1.8),paint(m,n+1.8),orange)
}
b.box(x,y+3.35,z,2*r+1.52,.32,.68,orange);
for(let k=0;k<12;k++){
const p=i=>[x+.75*Math.cos(i*PI/6),y+1.74+.75*Math.sin(i*PI/6),z];
b.tube(p(k),p(k+1),.23,orange,true)
}
return
}
if(kind==='ring'){
const rim=[cyan,col(0xff78d7),col(0xffdc47)][f.n];
const pt=(j,k=0)=>[x+(r+k)*Math.cos(j*PI/18),y+f.y+(r+k)*Math.sin(j*PI/18),z];
for(let j=0;j<36;j++){
b.tube(pt(j),pt(j+1),.32,rim,true);
b.tube(pt(j,-.11),pt(j+1,-.11),.083,white);
if(j%3===0)emit(...pt(j),3.6,rim);
if(j%9<6)b.tube(pt(j,.36),pt(j+1,.36),.09,rim)
}
return
}
if(kind==='bend'||kind==='wall'){
const gate=kind==='bend',tone=!gate?cyan:side<0?cyan:orange;
for(const dir of [-1,1]){
const m=x+dir*r,end=centerAt(d)+dir*(w+.9);
if(gate&&!f.warmup){
const n=Math.ceil(abs(end-m)/2.65);
for(let j=0;j<n;j++){
const pt=(k,h)=>[mix(m,end,k/n),y+h,z-.19*k];
b.tube(pt(j,0),pt(j,.96),.073,navy,true);
b.tube(pt(j,.92),pt(j+1,.92),.052,tone,true);
b.tube(pt(j,.18),pt(j+1,.18),.039,steel);
b.q(pt(j,.43),pt(j+1,.43),pt(j+1,.79),pt(j,.79),j%2?steel:navy);
for(let k=1;k<=3;k++)b.tube(pt(j+k*.24,.54),pt(j+k*.24+.08,.73),.083,tone)
}
}
for(let i=0;!gate&&i<abs(end-m);i+=1.65){
const a=m+i*dir,h=4.92+.54*Math.sin(i*4+d),t=a+dir*1.64;
const tip=[a+dir*.22,y+h,z-.32],base=[a,y-.22,z],front=[t,y-.22,z],edge=[t,y+h*.55,z-.02];
b.q(base,tip,edge,front,col(0x315977));b.q(base,tip,edge,edge,col(0x518ab2));
b.q(tip,[t,y+h*.55+.24,z-.5],edge,tip,snowWhite);
b.q(tip,[a,y+h*.91,z-1.4],[t,y+h*.55+.24,z-.5],edge,white);
b.tube([a,y+.65,z+.11],[t,y+.65,z+.11],.17,tone)
}
const h=gate?2.58:3.72,p=m+dir*.54;
b.tube([m,y-.06,z],[m,y+h,z],.104,navy,true);
b.tube([m,y+.05,z],[m,y+.83,z],.129,tone,true);
b.q([m,y+h,z],[m+dir*1.13,y+h-.1,z-.17],[m+dir*.975,y+h-1.33,z-.14],[m,y+h-1.15,z],navy);
b.tube([m,y+h,z],[m+dir*1.13,y+h-.1,z-.17],.085,tone,true);
for(const k of [-1,1]){
const face=gate?side:-dir;
b.tube([p+face*.21,y+h-.65,z+.036],[p-face*.17,y+h-.65+k*.354,z+.036],.122,tone,true)
}
emit(m,y+h,z,3.26,tone)
}
if(gate){
for(let n=d-f.span+1;n<d;n++){
const l=centerAt(n),m=centerAt(n+1);
for(const k of [-1,1]){
if((d-n)%6<4)b.q(paint(l+k*.18,n),paint(l+k*.32,n),paint(m+k*.32,n+1),paint(m+k*.18,n+1),tone);
if((d-n)%9===0)b.q(paint(l+k*.88,n),paint(l+k*.88,n+.28),paint(m,n+1.16),paint(m,n+.85),tone)
}
}
}
return
}
if(kind==='ball'){
const ball=new Batch();
oval(ball,0,0,0,r,r,r,0,snowWhite);
for(let j=0;j<12;j++){
const a=j*PI/6;
oval(ball,Math.cos(a)*r*.86,Math.sin(a)*r*.86,Math.sin(j*3)*.62,.55,.53,.74,a,j%2?white:col(0x91b6db))
}
const root=ball.build(geoMat,group);
for(let i=-w;i<w;i+=2)for(const e of [-1,1]){
b.q(paint(i,d+e*r),paint(i+1,d+e*r),paint(i+1.34,d+e*r+.35),paint(i+.34,d+e*r+.35),orange)
}
wildlife.push({root,f});return
}
const n=d-9,h=heightAt(n),stones=[],signal=[];
rockFace(b,trees,d-24,d+24,l=>centerAt(l)+side*(halfAt(l)+1.3),side,false,emit);
for(const color of [red,cyan]){
const light=new Batch();
for(let i=-w;i<w;i+=1.4){
light.q(paint(i,n),paint(i+1.4,n),paint(i+1.4,n+.78),paint(i,n+.78),color);
light.q(paint(i,n-.15),paint(i+.7,n-.15),paint(i+.22,n-.88),paint(i-.48,n-.88),navy)
}
for(const dir of [-1,1]){
const m=dir*(w-1);
light.box(m,h,-n,.29,5,.29,color);
light.box(m,h+2.42,-n,2.36,2.36,.3,navy);
light.box(m,h+2.59,-n+.1,2.03,2.03,.25,color);
for(const a of [-1,1])light.tube([m+a*.7,h+(color===red?3.61:3.04),-n+.28],[m,h+(color===red?3.61:4.02),-n+.28],.26,navy)
}
const mesh=light.build(geoMat,group);mesh.visible=false;signal.push(mesh)
}
for(let i=0;i<10;i++){
const r=i%3===0?1.96:i%3===1?.72:1.14,rock=new Batch();
for(let j=0;j<7;j++){
const pt=(k,h,l)=>[Math.cos(k*TWO/7)*l,h+.14*Math.sin(k*8),Math.sin(k*TWO/7)*l];
const a=pt(j,-.55,.89),c=pt(j+1,-.55,.89),v=pt(j,.41,1),q=pt(j+1,.41,1);
rock.q(a,c,q,v,dim(steel,.66+.27*Math.cos(j*3)));
rock.q(v,q,[.2,1,.06],v,j%3===2?snowWhite:dim(steel,1.08+j*.09));
rock.q(a,c,[0,-1,0],a,navy)
}
const stone=rock.build(geoMat,group);stone.scale.set(r,r,r*.92);stone.visible=false;stones.push(stone)
}
wildlife.push({f,stones,signal})
}
function moveWild(entry,s){
const {f,root,stones,signal}=entry;
if(!stones&&f.kind!=='ball')return moveEncounter(entry,s);
if(f.kind==='ball'){
const x=rollerX(f,s.t);
root.position.set(x,heightAt(f.d)+f.r,-f.d);root.rotation.z=-x/f.r;return
}
const live=s.rockD===f.d,open=s.rockDone>=f.d||live&&!s.wave;
signal[0].visible=!open;signal[1].visible=open;
for(let i=0;i<stones.length;i++){
const rock=stones[i],r=rock.scale.x;
const t=(s.t*(.41+i%3*.063)+i*.383)%1;
rock.visible=live&&s.wave>0&&s.wave>(1-t)/(.41+i%3*.063);
if(!rock.visible)continue;
const x=f.side*(1-2*t)*(halfAt(f.d)+4),n=f.d+i%5*1.8;
const lift=12*(1-smooth(0,.25,t))+abs(Math.sin((t-.25)*12.57))*(1-t)*3.8;
rock.position.set(x,heightAt(n)+r*.88+lift,-n);rock.rotation.set(t*6+i,2*t,-x/r)
}
}

function makeSlide(){
const geo=new T.BufferGeometry();
attr(geo,'position',[-1,-1,0,3,-1,0,-1,3,0],3);
const sheet=shader(`varying vec2 q;
void main(){q=position.xy;gl_Position=vec4(q,0.,1.);}`,`
varying vec2 q; uniform sampler2D grain;
uniform float tm,nearby,hit,width,opacity;
float n(vec2 p){return texture2D(grain,p/1024.).r-.5;}
void main(){
float edge=abs(q.x);
float front=max(.84*edge-.32*q.y,-.78*q.y+.25*edge*edge);
float depth=front-.96+.42*nearby+1.32*hit;
if(depth<-.43)discard;
vec2 p=q*vec2(6.*width,3.6);
p*=1.+.22*sin(tm*1.3+edge*3.);
p.y+=.52*cos(p.x*1.65+tm*1.48)-tm*1.73;
p.x+=.46*sin(p.y*1.45+tm*.9)+tm*1.13;
float bank=n(p*.98)+.55*n(p*2.14-tm*.42);
vec2 flow=p+vec2(bank*.44,bank*.53);
float plume=bank+.32*n(flow*4.6)+.21*n(flow*10.3+tm)+.13*n(flow*24.1)+.08*n(flow*56.);
float mass=depth+.29*plume;
float a=.76*smoothstep(-.12,.25,mass)+.23*smoothstep(-.34,.18,depth);
float light=clamp(.67-.26*depth+plume*.49-.16*sin(p.y*2.4+bank*4.-tm*1.2),0.,1.);
vec3 c=mix(vec3(.47,.66,.82),vec3(1.),light);
gl_FragColor=vec4(c,a*opacity);
}`,{grain:dust},{transparent:true,depthWrite:false,depthTest:false});
const snow=new T.Mesh(geo,sheet);snow.frustumCulled=false;snow.renderOrder=3;
const bits=new T.BufferGeometry(),spray=[];
for(let i=0;i<(smallDevice?610:1030);i++)spray.push(i*.618034%1,i*.732051%1,i*.414214%1);
attr(bits,'position',spray,3);
const flakes=shader(`
uniform float tm,nearby,hit,width,opacity,pixels;
varying float alpha;
void main(){
float life=fract(position.y+tm*(.56+position.z*.74));
float x=position.x*14.-7.;
float side=smoothstep(.34,4.1,abs(x));
float crest=.3+side*(.9+1.66*nearby)+hit*1.9;
float z=2.33-1.69*nearby-side*4.5-hit*1.9;
float y=crest*(position.z*.62+life*(2.6-2.72*life));
vec3 p=vec3((x+life*sin(x*9.)*.9)*width,y,z-life*(1.1+position.z*3.5));
vec4 v=modelViewMatrix*vec4(p,1.);
gl_Position=projectionMatrix*v;
gl_PointSize=clamp(pixels*(.013+.065*position.z)/max(1.,-v.z),1.,16.);
alpha=opacity*sin(life*3.14159);
}`,`varying float alpha;void main(){gl_FragColor=vec4(.93,.98,1.,alpha*(1.-smoothstep(.08,.5,length(gl_PointCoord-.5))));}`,
{pixels:1},{transparent:true,depthWrite:false});
for(const k of ['tm','nearby','hit','width','opacity'])sheet.uniforms[k]=flakes.uniforms[k]={value:0};
const sprayCloud=new T.Points(bits,flakes);sprayCloud.frustumCulled=false;sprayCloud.renderOrder=4;snow.add(sprayCloud);
scene.add(snow);return snow
}
let escapeRig;
function makeEscape(){
const pack=[],wings=new T.Group(),snow=makeSlide();
scene.add(wings);
for(const side of [-1,1]){
const group=new T.Group(),legs=[],body=new Batch(),tail=new Batch(),wing=new Batch();
scene.add(group);
const fur=col(side>0?0x536682:0x384966),dark=col(0x19283e),cream=col(0xbfccdb);
const shape=(...args)=>oval(body,...args);
shape(0,.78,0,.75,.33,.285,.08,fur);
shape(.38,.96,0,.42,.41,.34,.45,cream);
shape(.37,1.06,0,.47,.37,.34,.4,fur);
shape(.75,1.22,0,.326,.304,.284,-.17,fur);
shape(1.02,1.135,0,.27,.14,.165,-.13,cream);
shape(1.233,1.136,0,.077,.088,.116,0,dark);
shape(-.2,1.018,0,.53,.123,.19,.112,dark);
for(const k of [-1,1]){
const z=k*.192,tip=[.6,1.737,z*1.42],a=[.49,1.31,z],b=[.91,1.38,z],c=[.68,1.35,z*1.56];
body.q(a,tip,c,a,dark);body.q(c,tip,b,c,fur);body.q(b,tip,a,b,dark);
shape(.955,1.281,z*1.03,.082,.038,.047,-.25,col(0xffb33a));
for(const front of [-1,1]){
const leg=new Batch();
oval(leg,0,-.166,0,.164,.268,.134,-front*.17,fur);
oval(leg,-.03,-.477,0,.08,.224,.078,.23,cream);
oval(leg,.042,-.645,0,.153,.078,.08,0,dark);
const paw=leg.build(geoMat,group);paw.position.set(front*.43,.719,z);legs.push({paw,k,front})
}
}
body.build(geoMat,group);
oval(tail,-.32,-.09,0,.48,.168,.162,.28,fur);
oval(tail,-.669,-.201,0,.236,.124,.109,.37,cream);
const plume=tail.build(geoMat,group);plume.position.set(-.55,.83,0);
const shade=new Batch();oval(shade,0,.053,0,.32,.013,.91,0,col(0x7595af));
pack.push({group,plume,legs,side,shadow:shade.build(geoMat,scene)});
const ice=col(0x40fff3),blue=col(0x148fd5);
for(let j=0;j<7;j++){
const u=j/7,v=u+1/7;
const pt=k=>[side*(.17+1.04*k),1+.63*k,.24-.65*k];
const tip=[side*(1.35+2.04*v),1.15+1.19*v,1.65-1.8*v];
const mid=[side*(1.28+1.76*u),1.04+1.09*u,1.59-1.8*u];
wing.q(pt(u),pt(v),tip,mid,dim(blue,.52+v*.54));
wing.q(mid,tip,pt(v),mid,dim(ice,.44+.57*u));
wing.tube(pt(v),tip,.059,white,true)
}
wing.tube([side*.16,1,.24],[side*1.21,1.63,-.41],.149,navy,true);
wing.tube([side*1.21,1.63,-.41],[side*3.39,2.34,-.15],.098,ice,true);
wing.build(geoMat,wings);

}
return {pack,wings,snow}
}
const lastHitSeconds=1.08;
function lastHitPose(s,elapsed){
const phase=Math.min(elapsed,.52);
return {...s,t:s.t+elapsed,fall:1.38-phase*.72,speed:s.speed*Math.exp(-6*phase),
jolt:Math.max(0,1-5*phase),boostFX:0}
}
function animateEscape(s,ready){
const active=!ready&&matchType==='adventure'&&s.gap!=null&&mode!=='help'&&mode!=='finish';
if(!escapeRig){if(!active)return;escapeRig=makeEscape()}
const {pack,wings,snow}=escapeRig,fade=clamp((s.t-s.exitAt)/1.15);
const hunt=active&&(s.hunt||(fade<1?s.retreat:'')),exit=s.hunt?0:fade;
wings.visible=!!(active&&s.glide&&!s.eagle);snow.visible=hunt==='slide';
if(wings.visible){
wings.position.set(s.x,heightAt(s.d)+s.loft,-s.d);
wings.rotation.set(.045*Math.sin(s.t*6),-s.yaw,-s.yaw*.76);
wings.scale.x=(portrait?.58:1)*(.2+.8*smooth(0,.36,Math.min(4.4-s.glide,s.glide)))
}
if(snow.visible){
const u=snow.material.uniforms,hit=s.fall&&s.gap<=0?1:0;
snow.position.set(s.x,heightAt(s.d),-s.d);
snow.rotation.x=Math.atan(slopeAt(s.d));
u.tm.value=s.t%512;u.nearby.value=1-clamp(s.gap/36);
u.hit.value=hit*(1-smooth(.07,.72,exit));
u.width.value=clamp(cam.aspect/1.54,.36,1);
u.opacity.value=(1-smooth(hit?.24:0,1,exit))*(s.hunt?smooth(0,.36,10.5-s.huntTime):1);
snow.children[0].material.uniforms.pixels.value=pxh
}
for(const {group,legs,plume,side,shadow} of pack){
shadow.visible=group.visible=hunt==='wolf';if(!group.visible)continue;
const gait=(s.t+(s.freeze||0))*15+side,close=1-clamp(s.gap/36);
const x=s.x+side*((portrait?1.28:2.55)*(1.12-.43*close)+exit*exit*9);
const d=s.d-1.06+close*1.43+side*.42-exit*2.4+.28*Math.cos(gait*.18);
shadow.position.set(x,heightAt(d),-d);shadow.rotation.set(Math.atan(slopeAt(d)),side*.29,0);
group.scale.setScalar(.87);
group.position.set(x,heightAt(d)+.038+.155*(1+Math.cos(gait)), -d);
group.rotation.order='YXZ';group.rotation.set(0,PI/2+side*(.32-exit),-.11+.125*Math.sin(gait));
plume.rotation.z=.23*Math.sin(gait+.55);plume.rotation.y=.22*Math.cos(gait);
for(const {paw,k,front} of legs)paw.rotation.z=.83*front*Math.cos(gait+.37*k)+.14*front
}
}

function shoreWeight(d,zone){
const seam=Math.round(d/sector)*sector;
return mix(+(wildZone(seam-1)===zone),+(wildZone(seam)===zone),smooth(-52,52,d-seam))
}
function wildBanks(b,trees,from,to,emit){
for(let n=from;n<to;n+=20){
const zone=wildZone(n),forest=shoreWeight(n+10,3),lake=shoreWeight(n+10,4);
for(const side of [-1,1]){
const edge=d=>centerAt(d)+side*halfAt(d);
if((zone===2||zone===5)&&!quietSlope(n)){
const open=side===(zone===2?1:-1);
rockFace(b,trees,n,n+20,edge,side,open,emit);
if(open){
for(let k=n;k<n+20;k+=5){
const pt=d=>[edge(d),heightAt(d)+.83,-d];
b.box(edge(k),heightAt(k),-k,.16,1,.16,navy);
b.tube(pt(k),pt(k+5),.067,amber,true)
}
}
}else{
const pt=(k,h)=>{
const shore=shoreWeight(k,4),u=Math.min(1,h/10);
const drift=u*(.68*Math.sin(.16*k+side)+.32*Math.cos(.115*k+.76*h));
const hill=(h*.23+drift)*smooth(0,35,Math.min(k%sector,sector-k%sector));
const roll=u*shore*(.54+.36*Math.sin(.086*k+side)+.19*Math.cos(.196*k+.45*h))*smooth(46,10,h);
return [edge(k)+side*h,heightAt(k)+(1-shore)*hill-.052-.19*shore*u+roll,-k]
};
for(let j=n;j<n+20;j++){
const near=pt(j,0),next=pt(j+1,0);
near[1]+=.051;next[1]+=.051;
const tone=dim(col(0x9dbddd),.86+.071*Math.sin(.18*j+side));
b.q(near,next,pt(j+1,3),pt(j,3),tone,-2,-2)
}
for(let j=n;j<n+20;j+=4){
const tint=.92;
for(const [a,c] of [[3,11],[11,27],[27,95]]){
const water=shoreWeight(j,4)*smooth(2,21,a);
const ice=col(0x658da9),land=col(0x96b0ce);
b.q(pt(j,a),pt(j+4,a),pt(j+4,c),pt(j,c),land.map((v,i)=>mix(v*tint,ice[i],water)),-2,-2)
}
}
for(let i=0;i<Math.round(9+8*forest-6*lake);i++){
const d=n+20*rand(),x=edge(d)+side*(38*lake+rand()**1.85*31),y=heightAt(d)-.69;
const h=6+rand()*13+5*forest,w=h*.22,k=Math.floor(rand()*4);
for(const v of [-1,1]){
trees.q([x-w,y,-d+w*v*.65],[x+w,y,-d-w*v*.65],[x+w,y+h,-d-w*v*.65],[x-w,y+h,-d+w*v*.65],dim(snowWhite,.68+.33*rand()),k*.25+.002,k*.25+.248)
}
}
}
if(quietSlope(n)){
const a=snowHash(n,side+81);
if(lake>.63&&a%5<2&&abs(n%ridgePeriod-1717)>45){
for(let i=0;i<3;i++){
const d=n+3+i*5,x=edge(d)+side*(8+(a>>>(6*i))%17),y=heightAt(d)-.41;
const h=4.6+((a>>>(5*i))%9)*.88,w=h*.216;
for(const v of [-1,1])trees.q([x-w,y,-d+w*v*.62],[x+w,y,-d-w*v*.62],[x+w,y+h,-d-w*v*.62],[x-w,y+h,-d+w*v*.62],dim(snowWhite,.88+.045*i),i*.25+.002,i*.25+.248)
}
}
if(n%40===0){
const x=edge(n),y=heightAt(n);
b.box(x,y,-n,.19,1.25,.18,col(0x845847));b.box(x,y+1.14,-n,.23,.16,.23,snowWhite)
}
continue
}
for(let k=n;k<n+20;k+=10){
const x=edge(k),y=heightAt(k);
b.box(x,y,-k,.087,1.08,.087,navy);b.box(x,y+.9,-k,.15,.22,.15,mint);emit(x,y+1,-k,1.9,mint)
}
}
}
}
function ravine(b,f,emit){
const start=f.d,end=start+f.chasm;
for(const d of [start,end]){
const w=halfAt(d),y=heightAt(d);
for(let j=f.branch?2:-w;j<w;j+=2){
b.box(j+1,y-48,-d,2.02,48,.83,dim(steel,.5+.2*Math.sin(j*8)));
b.box(j+1,y-.3,-d,2.02,.32,.95,d===end?mint:amber);
if(d===end)emit(j,y,-d,2.1,mint)
}
}
b.box(0,heightAt(end)-30,-(start+end)/2,40,1,f.chasm,navy)
}
function wildTrack(b,group,f){
const {x,d,r}=f;
if(f.kind==='paw'){
const a=new Batch();
const pad=(u,v,w)=>oval(b,x+u,heightAt(d+v)+.1,-d-v,w,.052,w*.91,0,col(0xffb222));
pad(0,-.53,1.16);for(let i=-1.5;i<=1.5;i++)pad(i*.76,1.32-.36*abs(i),.36);
if(!f.n){
const rust=col(0xeb6429);
oval(a,0,.54,0,.5,.31,.29,0,rust);oval(a,.41,.82,0,.29,.29,.24,0,rust);
oval(a,.68,.76,0,.15,.12,.13,0,white);
oval(a,-.67,.47,0,.49,.19,.18,.21,rust);oval(a,-1.07,.38,0,.16,.12,.12,.21,white);
for(let k of [-1,1]){
a.q([.24,.97,k*.14],[.32,1.33,k*.19],[.57,.95,k*.19],[.24,.97,k*.14],navy);
for(let j of [-1,1])oval(a,k*.26,.23,j*.16,.075,.26,.086,k*.18,navy)
}
wildlife.push({f,root:a.build(geoMat,group)})
}
return
}
const ice=new Batch(),pt=(u,v)=>[x+u,heightAt(d+v)+.084,-d-v];
b.q(pt(-r,0),pt(r,0),pt(r,7),pt(-r,7),col(0x05233c));
for(let j=0;j<12;j++){
const a=-r+2*r*j/12,c=a+2*r/12;
ice.q(pt(a,0),pt(c,0),pt(c,7),pt(a,7),dim(col(0x54cde4),.83+.14*Math.sin(j*6.9)));
for(let k=0;k<8;k++){
const point=i=>pt(a+.36*Math.sin(i*7+j),i-.47);
b.tube(point(k),point(k+1),.18,white,true)
}
b.tube(pt(a,0),pt(c,0),.19,amber,true)
}
const root=ice.build(geoMat,group);wildlife.push({f,root})
}
function airDelivery(group,f){
const body=new Batch(),silk=new Batch(),gold=col(0xffbc40);
if(f.drop){
oval(body,0,0,0,3.9,.76,.88,0,white);
oval(body,2,.56,0,1.23,.48,.66,-.14,navy);
body.box(-.14,-.12,0,1.96,.23,10.9,gold);body.box(-3,.12,0,1.45,.18,4.5,gold);
body.q([-3,.1,0],[-3.84,2.27,0],[-2.93,2.27,0],[-1.75,.16,0],gold);
for(const k of [-1,1]){
oval(body,.58,-.46,k*2.85,1.19,.51,.5,0,steel);
body.box(1.56,-.61,k*2.85,.43,.26,.88,gold)
}
silk.box(0,0,0,1.5,1.2,1.48,navy);silk.box(0,.26,0,1.52,.38,1.5,gold);
for(let j=0;j<16;j++){
const rim=(i,t)=>[Math.cos(i*PI/8)*2.7*t,6.1-1.6*t*t,Math.sin(i*PI/8)*2.7*t];
silk.q(rim(j,1),rim(j+1,1),rim(j+1,.58),rim(j,.58),j%2?white:gold);
silk.q(rim(j,.58),rim(j+1,.58),rim(j,0),rim(j,0),j%2?white:gold);
if(!(j%2))silk.tube(rim(j,1),[0,.85,0],.047,white,true)
}
wildlife.push({f,root:body.build(geoMat,group),chute:silk.build(geoMat,group)});return
}
const brown=col(0x62412e),tips=col(0x291e24);
oval(body,0,0,0,.46,.54,1.15,0,brown);
oval(body,0,.25,-.95,.4,.45,.48,0,white);oval(body,0,.19,-1.4,.25,.16,.33,0,gold);
for(const side of [-1,1]){
for(let j=0;j<9;j++){
const p=k=>[side*(.23+.39*k),.52*Math.sin(k*.3),-.53+k*.05];
const tip=k=>[side*(.68+.45*k),-.36*Math.cos(k*.52),1.72-k*.11];
const a=p(j),c=p(j+1),l=tip(j),r=tip(j+1);
body.q(a,c,r,l,dim(brown,1+.28*Math.sin(j*3)));body.q(l,r,[r[0]+side*.24,r[1]-.2,r[2]+.63],l,tips)
}
body.q([0,0,.63],[side*.42,0,.55],[side*.72,.09,2],[0,.16,2.1],white);
body.tube([side*.22,0,0],[side*.27,-.87,.04],.098,gold,true)
}
wildlife.push({f,root:body.build(geoMat,group)})
}
function moveEncounter({f,root,chute},s){
const left=f.d-s.d;
if(f.kind==='paw'){
const p=clamp((17-left)/64),x=f.x*(1-2*p);
root.visible=left> -69&&left<53;
root.position.set(x,heightAt(f.d+64*p)+.25*abs(Math.sin(12*s.t)),-f.d-64*p);
root.rotation.set(0,PI/2+.36*f.side,.15*Math.sin(12*s.t));root.scale.setScalar(1.57);return
}
if(f.kind==='lake'){
root.visible=left>4;root.position.y=.046+.05*clamp(1-left/32)*Math.sin(25*s.t);return
}
if(f.drop){
const t=clamp((64-left)/49);
root.visible=left>8&&left<85;chute.visible=left>15&&left<=64;
root.position.set(f.x+f.side*((64-left)/49)*65,heightAt(f.d)+16,-f.d);
root.scale.x=f.side;root.rotation.z=.08;chute.position.set(f.x,heightAt(f.d)+14*(1-t),-f.d);return
}
const carrying=s.eagle&&s.glide&&left<=0&&left>=-89;
root.visible=!!carrying||left>=0;
if(!root.visible)return;
const p=clamp(left/30);
root.position.set(carrying?s.x:f.x+f.side*10*p,carrying?heightAt(s.d)+s.loft+2.42:heightAt(f.d)+2.52+7*p,carrying?-s.d:-f.d);
root.rotation.set(0,carrying?-s.yaw:p*.9*f.side,.12*Math.sin(5*s.t));
root.scale.y=.96+.25*Math.sin(s.t*6);root.scale.x=portrait?.55:.86
}

function passArt(b,trees,f,emit){
const {d,x,kind}=f,h=heightAt(d),leaf=col(0x53ffbc),fire=col(0xff8625);
function arch(n,c,r,t,colour){
const y=heightAt(n);
for(const k of [-1,1]){
b.box(c+k*r,y-.3,-n,.35,t+.3,.43,navy);
b.box(c+k*r,y+.4,-n+.22,.28,t*.65,.1,colour);
emit(c+k*r,y+t,-n,3,colour)
}
b.box(c,y+t,-n,2*r+.4,.32,.5,colour)
}
if(kind==='personal'){
const side=halfAt(d)-1.1,a=x-side;
b.box(a,h,-d,.13,5,.13,white);
b.q([a,h+5,-d],[a+3,h+4.28,-d],[a+2,h+3.8,-d],[a,h+3.4,-d],leaf);
for(let k=0;k<16;k+=2)b.box(a+side*(k+.5)/8,h+.018,-d,side/8,.025,.17,leaf);
emit(a,h+5,-d,4,leaf);return
}
if(kind==='arch'){
arch(d,6,4.45,7.5,fire);
for(const side of [-1,1])b.tube([6+side*4.4,h+4,-d],[6+side*2.3,h+7.5,-d],.48,steel,true);
for(const side of [-1,1])b.box(6,h+2.6+(side<0?-.8:0),-d+.15,side>0?2.3:.51,side>0?.51:2.1,.25,leaf);
emit(6,h+2.95,-d,5,leaf);return
}
for(const k of [-1,1]){
const c=k<0?-3.8:6,y=h+4.5,t=k<0?leaf:fire;
b.box(c+k*2.8,h,-d,.26,6.8,.28,steel);b.box(c,y,-d,6.2,3.32,.42,navy);b.box(c,y,-d+.23,6.2,.19,.08,t);
const v=(u,l)=>[c+u,y+l,-d+.28];
for(const dir of [-1,1])b.tube(v(k*2.5,1.63),v(k*.98,1.63+dir*.99),.39,t);
if(k<0)for(let i=0;i<2;i++)b.q(v(-.25,.7+i*.89),v(1.94,.7+i*.89),v(.86,2.19+i*.8),v(.86,2.19+i*.8),t);
else for(const dir of [-1,1])b.tube(v(-1.18,2.49),v(-1.18+dir*1.17,.72),.39,t);
emit(c+k*2.5,y+1.61,-d+.35,3,t)
}
for(let n=d+52;n<d+167;n+=4){
const a=j=>[2,heightAt(j)+.1,-j];
b.tube(a(n),a(n+4),.28,fire,true);
b.box(2,heightAt(n),-n,.12,.78,.12,steel)
}
for(const [n,c] of [[d+68,-2.1],[d+119,-3.6]]){
arch(n,c,3.85,4.8,leaf);
for(const k of [-1,1]){
const a=c+4.45*k,y=heightAt(n);
trees.q([a-2,y,-n],[a+2,y,-n],[a+2,y+11,-n],[a-2,y+11,-n],white,.002,.248)
}
}
}
function expeditionArt(b,group,f,emit){
const base=f.d-77,fire=col(0xff5722),gold=col(0xffce43),teal=col(0x40faff),parts=[];
const build=(batch,data)=>parts.push({root:batch.build(geoMat,group),...data});
const ground=(x,p,y=.075)=>[x,heightAt(base+p)+y,-base-p];
if(f.typeID===0){
for(let p=0;p<165;p+=3){
for(const x of [2.3,5.7])b.tube(ground(x,p),ground(x,p+3),.16,steel,true);
b.tube(ground(1.35,p,.03),ground(6.65,p,.03),.22,navy,true)
}
for(const [a,z] of [[14,30],[30,55.4],[58.6,94.4],[97.6,113],[113,132]]){
const span=z-a,mid=(a+z)*.5,ramp=a===14||z===132;
const car=new Batch(),deck=col(0x2676a1);
if(!ramp){
car.box(0,-.5,0,5.14,3.4,span,fire);
car.box(0,2.87,0,5.3,.18,span,deck);
car.box(0,1.54,0,5.19,.92,span-.45,navy);
for(let i=2;i<span;i+=2.8)car.box(0,1.67,span/2-i,5.21,.66,1.97,gold);
for(const k of [-1,1]){
car.box(k*2.48,3.05,0,.22,.04,span,teal);
car.box(0,3.05,k*(span/2-.31),5.3,.04,.52,gold)
}
for(let j=1;j<4;j++)for(const side of [-1,1])car.tube([0,3.11,-span/2+3*j],[side*1.34,3.11,-span/2+3*j+1],.32,white,true)
}else{
for(let i=0;i<span;i++){
const v=(x,j)=>[x,3.05*(a===14?smooth(0,span,j):smooth(span,0,j))+.06,span/2-j];
car.q(v(-2.65,i),v(2.65,i),v(2.65,i+1),v(-2.65,i+1),i%3?deck:teal)
}
}
build(car,{a,z,mid})
}
for(let p=156;p<166;p+=5){
for(const k of [-1,1])b.box(4+k*5,heightAt(base+p)-2,-base-p,1.5,10,3,steel);
b.box(4,heightAt(base+p)+7.3,-base-p,11,2,3,navy);
b.box(4,heightAt(base+p)+7.29,-base-p+1.53,9,.22,.1,gold)
}
}else if(f.typeID===1){
for(let i=29;i<135;i++){
const point=(u,v)=>ground(u,v,-.55+.06*Math.sin(v*.8));
b.q(point(-4.6,i),point(halfAt(base+i),i),point(halfAt(base+i+1),i+1),point(-4.6,i+1),col(i%3?0x075475:0x0c6182));
if(i%3===0)b.tube(point(-4.6,i),point(-4.6,i+2.7),.26,white,true)
}
iceBeds.forEach(([a,z],id)=>{
const ice=new Batch();
for(let i=a;i<z;i++){
const v=(x,j,y)=>ground(x,j,y);
ice.q(v(-3.8,i,.04),v(3.8,i,.04),v(3.8,i+1,.04),v(-3.8,i+1,.04),col(i>=z-1?0xefff5d:0xc5f5ff));
for(const k of [-1,1]){
const x=k*3.8;
ice.q(v(x,i,.05),v(x,i+1,.05),v(x,i+1,-.8),v(x,i,-.8),teal);
ice.tube(v(x,i,.06),v(x,i+1,.06),.17,teal,true);
if(i%7===0)ice.tube(v(x,i,.07),v(k*1.2,i+1,.07),.1,col(0x67c4f3),true)
}
}
build(ice,{id})
})
}else{
const heli=new Batch(),rotor=new Batch(),pod=new Batch();
oval(heli,0,0,0,1.78,1.45,2.2,0,fire);oval(heli,0,.18,.55,1.67,1.2,1.92,0,navy);
heli.tube([0,0,-1],[5.6,1,-2.9],.62,fire,true);heli.box(5.3,.9,-2.9,.55,1.61,.25,white);
heli.box(0,1.24,0,.2,.72,.2,steel);rotor.box(0,0,0,12,.11,.32,navy);rotor.box(0,0,0,.32,.11,12,navy);
for(const k of [-1,1]){
heli.box(k,-1.73,0,.15,.12,4,steel);heli.box(k,-1.7,0,.11,.84,.11,steel)
}
pod.box(0,0,0,1.2,1.28,1.2,fire);pod.box(0,.53,.63,.94,.24,.05,white);pod.box(0,.17,.63,.24,.94,.05,white);
build(heli,{heli:true});build(rotor,{rotor:true});build(pod,{pod:true});
for(const [x,p] of [[-3,35],[4,91],[-3,142]]){
const [a,y,z]=ground(x,p);
for(const k of [-1,1]){b.box(x+k*3,y,z,.18,3.4,.18,fire);emit(x+k*3,y+3.4,z,4,fire)}
if(p>35)for(let i=0;i<9;i++)emit(x+Math.sin(i*.5)*i*.27,y+1+i*.84,z,4+i*.64,[1,.18,.01]);
if(p===142){
b.box(a,y+.3,z,.91,1.17,.61,fire);oval(b,a,y+1.77,z,.43,.46,.44,0,gold);
for(const k of [-1,1])b.tube([x+k*.35,y+1.3,z],[x+k*.9,y+2,z],.21,fire,true);
b.box(a,y+.96,z+.33,.64,.16,.06,white);b.box(a,y+.7,z+.33,.16,.67,.06,white)
}
}
}
wildlife.push({f,parts,base})
}
function moveExpedition({f,parts,base},s){
const p=s.d-base,t=s.t;
for(const {root,id,mid,a,z,heli,rotor,pod} of parts){
if(f.typeID===0){
const l=base+trainShift(p,t),d=l+mid;
root.position.set(4,(heightAt(l+a)+heightAt(l+z))/2,-d);
root.rotation.x=Math.atan((heightAt(l+z)-heightAt(l+a))/(z-a));
root.scale.z=1/Math.cos(root.rotation.x)
}else if(f.typeID===1)root.position.x=floeX(id,t);
else{
const d=base+35,q=smooth(-15,20,p),y=heightAt(d);
if(pod){root.visible=p<36;root.position.set(-3,y+1+6.5*(1-q),-d)}
if(heli||rotor){
root.position.set(-3+22*smooth(6,61,p),y+8.7+1.96*Number(!!rotor)+.45*Math.sin(3*t),-d);
if(rotor)root.rotation.y=t*31
}
}
}
}

function railBridge(b,group,f,emit){
const z=-f.d,y=heightAt(f.d)+9.7,iron=col(0x344354),rust=col(0x8c4b49),gold=col(0xffca76);
b.box(0,y-.8,z,144,.74,4.4,iron);b.box(0,y-.06,z,144,.11,4.58,snowWhite);
for(let k=-72;k<72;k+=6){
if(k%24===0&&k!==0){
b.box(k,y-26,z,2.3,25.1,5,steel);b.box(k,y-3.6,z,3.7,2.74,5.8,iron);
b.box(k,y-1.12,z,4,.18,6,snowWhite)
}
for(const side of [-1,1]){
const p=z+side*2;
b.box(k+3,y-2.9,p,6,.23,.22,rust);
b.tube([k,y-.65,p],[k+3,y-2.8,p],.22,rust,true);
b.tube([k+3,y-2.8,p],[k+6,y-.65,p],.22,rust,true);
b.box(k,y,p,.084,1.05,.08,navy);b.box(k+3,y+1.03,p,6,.12,.07,navy)
}
if(k%18===0){
b.box(k,y,z-2,.17,5.8,.15,navy);b.box(k,y+5.65,z-1.1,.17,.11,2.1,navy);
b.box(k,y+5.19,z-.15,.58,.4,.52,gold);emit(k,y+5.38,z+.13,4.8,[1,.48,.16])
}
}
for(const side of [-1,1]){
b.box(side*119,y-1.5,z,94,1.41,4.4,iron);
b.box(side*119,y-.1,z,94,.13,4.6,snowWhite);
for(let k=96;k<160;k+=24)b.box(side*k,y-28,z,2.32,26.6,4.2,steel)
}
const train=new Batch(),red=col(0xc23835);
for(let i=0;i<6;i++){
const x=-i*10.8;
train.box(x,.31,0,10.2,2.8,3.25,red);train.box(x,1.12,0,10.25,1.54,3.3,col(0xffe1b0));
train.box(x,3.1,0,10.28,.29,3.38,snowWhite);train.box(x,.16,0,10.8,.45,2.7,navy);
for(let j=-3;j<=3;j++){
train.box(x+j*1.28,1.26,1.67,1.15,1.26,.06,navy);
const a=x+j*1.28;
train.box(a,1.35,1.71,.98,1.05,.052,(i*3+j)%5?gold:steel);
if((i*3+j)%3){
const h=(j+i)%2?.45:.29;
train.box(a,1.35,1.75,.46,h,.055,steel);
oval(train,a,1.35+h,1.75,.165,.19,.075,0,navy)
}
train.box(a,2.29,1.76,1,.063,.045,snowWhite)
}
for(const k of [-1,1])train.box(x+3*k,0,0,1.96,.51,3.12,navy)
}
train.box(5.14,1.47,0,.1,1.05,2.88,navy);
for(const k of [-1,1])train.box(5.25,.86,k,.12,.32,.5,white);
const root=train.build(geoMat,group);
root.position.set(-97,y+.07,z);
wildlife.push({f,root,bridge:true})
}
function moveBridge({f,root},s){
const a=s.d-f.d;
root.visible=a> -86&&a<13;
if(root.visible)root.position.x=-102+2.59*(a+86)
}
function alpineVista(b,group,f,emit){
const base=f.d-147,id=f.id,parts=[],gold=col(0xffcd54),red=col(0xef542e),blue=col(0x47cbea),pink=col(0xff638a);
const point=(x,p,h=0)=>[x,heightAt(base+p)+h,-base-p];
const prop=(model,kind,j=0)=>parts.push({root:model.build(geoMat,group),kind,j});
const steam=[],radii=[];
function plume(x,p,y,r){steam.push(...point(x,p,y));radii.push(r)}
function band(x,p,w,ds,c){
for(let i=-ds;i<ds;i++)b.q(point(x-w,p+i,.078),point(x+w,p+i,.078),point(x+w,p+i+1,.078),point(x-w,p+i+1,.078),c)
}
function hoop(x,p,y,r,c){
const v=i=>point(x+r*Math.cos(i*PI/20),p,y+r*Math.sin(i*PI/20));
for(let i=0;i<40;i++){
b.tube(v(i),v(i+1),.15,c,true);
if(i%5===0)emit(...v(i),2.2,c)
}
}
for(const x of [.35,6.85]){
b.box(...point(x,58),.16,2.47,.16,navy);b.box(...point(x,58,.81),.19,1.57,.19,gold);
emit(...point(x,58,2.39),3.6,gold)
}
for(const x of [-4.8,-4,-3.2])b.tube(point(x,50,.09),point(x-.84,52,.09),.25,mint,true);
band(3.6,58,3.25,1,gold);
if(id===0||id===1){
const hull=new Batch(),blades=new Batch();
oval(hull,0,0,0,id?1.12:1.66,1.22,id?4.52:2.35,0,red);
oval(hull,0,.23,-.18,id?1.1:1.68,.99,1.92,0,navy);
for(const k of [-1,1]){
hull.tube([k*.35,-.6,1.72],[k*(id?1.11:1.68),-.21,0],.22,white,true);
oval(hull,k*(id?.8:1.25),.34,.17,.47,.55,1.27,0,col(0x193951));
hull.box(k*(id?5.94:1.68),.03,0,.19,.18,.3,k<0?mint:gold)
}
if(id===0){
hull.tube([0,0,1],[0,1.2,6],.64,red,true);hull.box(0,1,5.9,.24,1.94,1.18,red);
hull.box(0,1.08,0,.24,.76,.24,steel);
for(const k of [-1,1]){
hull.box(k,-1.7,0,.14,.92,.14,navy);hull.box(k,-1.7,0,.16,.14,4,navy);
hull.tube([k,-1.66,-2],[k,-1.28,-2.58],.15,navy,true);
hull.box(k*1.62,-.37,.16,.16,.43,1.29,white);
hull.box(k*1.62,-.79,.16,.16,1.21,.41,white)
}
const line=new Batch();
line.box(0,-5.69,0,.063,4.64,.063,navy);
for(const k of [-1,1])line.tube([0,-5.69,0],[k*.22,-6.96,0],.065,gold,true);
hull.box(0,1.33,5.96,2.63,.15,.49,white);
oval(hull,0,-.36,-1.69,1.1,.76,.87,0,col(0x294564));
oval(hull,0,-.43,1.24,1.32,.62,.97,0,white);
hull.box(0,-1.17,0,1,.09,.94,navy);
for(let m=-1;m<=1;m++)hull.box(m*.23,-1.23,0,.12,.06,.73,gold);
hull.box(0,2.2,5.9,.29,.29,1.27,white);
prop(line,'rope');
for(const p of [184,210])band(-2,p,3.5,1,gold);
for(const x of [-5.5,1.5])band(x,197,.17,13,gold);
band(-2,197,.16,3,white);band(-2,197,3,1,white)
}else{
hull.box(0,-.12,.2,12,.22,1.65,white);hull.box(0,0,3.79,4.2,.18,.86,red);
hull.box(0,0,3.83,.23,1.85,.75,red);
for(const k of [-1,1]){
hull.box(k*5.4,.02,.22,.52,.12,1.6,red);
hull.tube([0,-.59,-.59],[k*1.23,-1.69,-.68],.12,steel,true);
oval(hull,k*1.23,-1.69,-.68,.15,.37,.37,0,navy);
hull.tube([k*.74,-.87,0],[k*3.5,0,0],.1,white,true)
}
hull.box(0,1.14,3.81,.26,.32,.83,white);
band(0,224,7,1,gold);
for(let p=65;p<225;p+=8)for(const x of [-6,6])emit(...point(x,p,.26),2.6,gold)
}
blades.box(0,0,0,id?4:12,.076,.24,navy);blades.box(0,0,0,.18,id?4:.09,id?.23:12,navy);
prop(hull,'aircraft');prop(blades,'rotor')
}else if(id===8||id===9){
if(id===8){
hoop(2,126,4.5,3.52,gold);
for(let k=0;k<54;k++){
const x=(k%2?1:-1)*(10.9+2.9*Math.sin(k*3.73)+k%4);
plume(x,95+k*1.44,3.1+1.75*Math.cos(k*.31)+Math.sin(k),5.44+1.64*Math.cos(k*1.3))
}
}else{
for(const k of [-1,1]){
const x=2+k*1.64,p=125+k*2.2;
oval(b,...point(x,p,.041),1.38,.093,2.81,0,col(0x527ca2));
for(let j=-2;j<3;j++)oval(b,...point(x+.55*j,p+3-.14*j*j,.073),.27,.098,.51,0,steel)
}
const giant=new Batch();
oval(giant,0,3,0,2.22,3,1.65,0,snowWhite);oval(giant,0,6,0,1.84,1.8,1.5,0,white);
oval(giant,0,6,1.2,1.38,1.18,.57,0,steel);
oval(giant,0,4.7,0,1.94,.31,1.59,0,col(0xb84b36));
giant.box(1.22,2.84,1.04,.58,1.82,.25,red);
for(const k of [-1,1]){
oval(giant,k*1.48,6.5,0,.72,.73,.77,0,snowWhite);
oval(giant,k*.98,.59,.38,1.04,.59,1.3,0,snowWhite);
oval(giant,2.44*k,3.24+k,0,.79,2.7,.84,k<0?-.3:-.71,snowWhite);
oval(giant,.58*k,6.14,1.68,.18,.18,.13,0,gold)
}
prop(giant,'yeti')
}
}else if(id!==10){
if(id===2){
const section=(z,k)=>{
const h=.46*Math.cos(z*.69+k)+.51*Math.sin(z*.18);
const bank=(x,y)=>point(3.5+k*x,z,y);
return [bank(8.4+h,-.5),bank(7.5+.36*h,4.24+h),bank(5.43+h,7.15+h),
bank(0,8.73+.71*Math.sin(z*.28)),bank(0,12.4+Math.sin(z*.67)),
bank(5.72+h,10.47+h),bank(9.36+.56*h,6.36+h),bank(9.64+h,-.5)]
};
const colours=[0x20608f,0x3192b1,0x32678e,0x9beaf9,0xc1efff,0x89bfd8,0x337399];
for(const k of [-1,1])for(const z of sightMarks){
let row=section(z-21,k);
for(let i=1;i<=14;i++){
const v=section(z-21+i*3,k);
for(let l=1;l<row.length;l++){
const c=dim(col(colours[l-1]),.82+.14*Math.cos(i+l));
b.q(row[l-1],v[l-1],v[l],row[l],c,-1,-1)
}
if(i===1||i===14){
const end=i===1?row:v;
for(let j=0;j<3;j++)b.q(end[j],end[j+1],end[6-j],end[7-j],dim(blue,.62+.16*j),-1,-1)
}
row=v
}
for(const n of [-15,15])emit(...point(3.5+k*6.51,z+n,3.66),7.7,blue)
}
}
sightMarks.forEach((p,j)=>{
const x=sightLane(id,j,0),a=new Batch();
if(id===2){
for(const k of [-1,1]){
const side=3.5+6.85*k;
b.box(...point(side,p,-1),1.1,7.65,1.42,col(0x527d99));
b.tube(point(side,p,4.2),point(side-2.25*k,p,6.5),.67,blue,true);
b.tube(point(-2.7,p+k*.63,.095),point(9.6,p+k*.63,.095),.094,steel,true)
}
b.box(...point(3.5,p,6.4),14.75,.88,1.98,steel);
for(let i=-5;i<=5;i++){
const top=point(3.5+i,p,6.48);
b.tube(top,point(3.5+i+.1,p,5.27+Math.sin(17*i+j)*.71),.16+.08*Math.cos(i),snowWhite,true);
if(i%4===0)emit(...point(3.5+i,p,6.08),4.4,blue)
}
for(const side of [-1,1]){
b.tube(point(3.5+side*6.85,p-14,6.36),point(3.5+side*6.85,p+14,6.36),.34,steel,true);
a.box(side*.91,.7,.92,.37,.26,.09,gold)
}
a.box(0,.32,0,2.44,1.03,1.83,navy);a.box(0,1.12,0,2.55,.24,1.96,amber);
for(const k of [-1,1])oval(a,k*.78,.29,.89,.28,.28,.12,0,steel)
}else if(id===3){
for(let k=-8;k<9;k++)oval(a,k*.68,-.14,.12*k,.66,.48+abs(k)*.11,.81,0,abs(k)<4?mint:blue);
a.box(0,1.03,0,.9,.9,.26,gold)
}else if(id===4||id===5){
const hue=id===5?gold:[pink,mint,gold][j];
for(const k of [-1,1]){
const h=id===4?4:8;
b.box(...point(x+3.26*k,p),.76,h,.84,navy);
for(let i=0;i<6;i++)b.box(...point(x+3.26*k,p,.25+i*.58),.63,.41,.9,hue);
emit(...point(x+3.26*k,p,3.38),4.25,hue)
}
if(id===4){
band(x,p,3,2,hue);
for(let i=-2;i<=2;i++)a.box(i,0,0,.42,1+Math.cos(i)*.62,.13,hue);
prop(a,'equalizer',j)
}else{
b.box(...point(x,p,6.3),8.8,1.05,2.13,steel);
b.box(...point(x,p,7.36),9.2,.41,2.29,snowWhite);
for(const h of [-1,1]){
b.tube(point(x,p,9.47),point(x+5*h,p,7.39),.43,snowWhite,true);
b.tube(point(x,p,9.18),point(x+3*h,p,7.3),.34,amber,true)
}
oval(b,...point(x,p,5.3),1,1.29,.94,0,gold);
oval(b,...point(x,p,4.35),.28,.3,.29,0,steel);
b.box(...point(x,p,4.43),2.31,.28,2.1,amber);band(x,p,2.46,1,gold)
}
return
}else if(id===6){
const fur=col(0x986553);
for(let n=0;n<12;n++)plume(7+Math.sin(n)*1.45,p+Math.cos(n)*1.31,.24,1.14);
for(const k of [-1,1])oval(b,...point(7+k*.6,p,1.87),.19,.23,.18,0,pink);
oval(b,...point(7,p-.66,1.68),.16,.076,.046,0,navy);
oval(b,...point(7,p,.34),2,.57,2,0,blue);
oval(b,...point(7,p,1.1),.86,.9,.74,0,fur);
oval(b,...point(7,p,1.86),.62,.58,.59,0,fur);oval(b,...point(7,p,1.8),.49,.42,.68,0,pink);
for(const k of [-1,1])oval(b,...point(7+k*.2,p-.63,1.9),.071,.082,.071,0,navy);
oval(a,0,.13,0,.46,.45,.45,0,col(0xff8228));a.box(.13,.56,0,.25,.09,.15,col(0x53c879))
}else if(id===7){
band(x,p,3.2,1,red);
for(const k of [-1,1]){
oval(b,...point(x+3.47*k,p),.98,.75,1.35,0,steel);
for(let n=0;n<9;n++)plume(x+k*(3.39+.41*Math.sin(n)),p+Math.cos(n),.7,1.67);
emit(...point(x+3*k,p,1.39),5.6,red)
}
thermalJet(a,red,gold)
}else{
const fur=col(0xb88761);
oval(a,0,1,0,.86,.44,.36,0,fur);
a.tube([.59,1.04,0],[.89,1.83,0],.32,fur,true);
oval(a,.97,1.81,0,.38,.23,.22,0,fur);oval(a,1.28,1.79,0,.14,.12,.16,0,navy);
oval(a,-.79,1.11,0,.26,.12,.12,-.5,snowWhite);
for(const k of [-1,1]){
oval(a,1.05,1.87,k*.216,.052,.052,.032,0,navy);
oval(a,.73,2,k*.17,.21,.09,.068,-.6,fur);
for(let n=0;n<4;n++)oval(a,n*.21-.48,1.12+.07*(n%2),k*.32,.048,.039,.04,0,white);
const leg=new Batch();
for(const l of [-1,1]){
leg.tube([l*.55,0,k*.17],[l*.62,-.41,k*.19],.14,fur,true);
leg.tube([l*.62,-.41,k*.19],[l*.54,-.91,k*.19],.085,steel,true)
}
prop(leg,k>0?'legsR':'legsL',j);
a.tube([.88,1.96,k*.09],[.57,2.53,k*.28],.066,amber,true);
a.tube([.69,2.32,k*.21],[.31,2.45,k*.31],.064,amber,true)
}
}
prop(a,'target',j)
})
}
if(radii.length){
const g=new T.BufferGeometry();
attr(g,'position',steam,3);attr(g,'radius',radii,1);
group.add(new T.Points(g,vapourMat))
}
wildlife.push({f,base,parts,scenic:true})
}
function thermalJet(a,red,gold){
for(let k=-3;k<=3;k++)a.box(k*.81,0,0,.075,.4+.32*Math.cos(k),.076,k%2?red:gold)
}
function moveVista({f,parts,base},s){
const p=s.d-base,id=f.id,t=s.t;
if(id===2&&p> -98&&p<270)snowMat.uniforms.gallery.value=base;
const shade=snowMat.uniforms.contactShade.value;
vapourMat.uniforms.seconds.value=t;vapourMat.uniforms.pixel.value=pxh;
for(const {root,kind,j} of parts){
root.visible=p> -98&&p<270;
if(!root.visible)continue;
if(kind==='aircraft'||kind==='rope'||kind==='rotor'){
const attached=s.rideLift&&s.sightStage===journeyStage(base)&&!s.releaseAt;
const rotor=kind==='rotor',release=s.sightStage===journeyStage(base)&&s.releaseAt;
const away=release||58,divert=!id&&!attached?smooth(away,away+48,p):0;
if(kind==='rope')root.visible=p<58||!!attached;
const progress=id===1&&s.sightStage===journeyStage(base)&&s.sightStart?(t-s.sightStart)*166/jetTime(base):0;
const d=base+(id===1?58+progress:attached?p:Math.max(58,p));
const x=id===1?-5:attached?s.x:(release?s.releaseX:3.6)+24*divert;
const y=heightAt(d)+(id===1?5.4:7.92+(attached?s.loft:release?8.2+divert*8:divert*15));
const tilt=attached?Math.atan(slopeAt(d)):0,offset=attached?s.loft+1.08:0;
root.position.set(x,y+(rotor&&!id?1.8:0)-offset*(1-Math.cos(tilt)),-d+offset*Math.sin(tilt)+(rotor&&id?-4.44:0));
if(kind==='aircraft'&&abs(x)<12){
shade[0]=x+1.15;shade[1]=-d;shade[2]=id?3.8:2.7;shade[3]=.18
}
if(kind==='rope')root.rotation.y=attached?-s.yaw:0;
if(rotor){if(id)root.rotation.z=t*36;else root.rotation.y=t*32}
}else if(kind==='yeti'){
root.position.set(-8,heightAt(base+133)+.15*Math.sin(t*2),-base-133);root.rotation.z=.06*Math.sin(t*1.8)
}else{
const m=sightMarks[j],x=sightLane(id,j,t);
root.position.set(x,heightAt(base+m)+(id===6?1.23+.61*Math.sin(t*3+j):id===4?4.28:id===11?.11*abs(Math.sin(t*5+j)):.04),-base-m);
if(kind==='target'&&(id===11||id===2||id===6)&&m-p> -14&&m-p<41){
shade[0]=x;shade[1]=-base-m;shade[2]=id===6?.61:id===2?1.73:1.13;shade[3]=.39
}
if(id===11){
const v=Math.cos(t*.86+j*2.4),ang=PI*smooth(.27,-.27,v);
root.rotation.y=ang;
if(kind!=='target'){
root.position.y+=.91;
root.rotation.order='YXZ';root.rotation.z=(kind==='legsR'?1:-1)*.23*Math.sin(t*5+j)*abs(v)
}
}
if(id===7||id===4)root.scale.y=1+.44*Math.sin(t*(id===4?10.89:6)+j)
}
}
}

rebuild(false,true);
bootProgress(96,'正在装配滑手');
let count,idxN,gearBytes,hairLimit,keyframes,riderGeo,xyz,clrs,vertBuf,colorBuf,regionID;
function installRider({rig,gear,shape,prefix}){
const [vertices,indices,nposes]=new Uint32Array(rig,0,3);
if(gear.length!==vertices||shape.length!==nposes*6*vertices)throw Error('装备网格不匹配');
count=vertices;idxN=indices;gearBytes=gear;keyframes=[];
let addr=12+2*idxN;
for(let i=0;i<nposes*2;i++){
const p=new Int16Array(rig,addr,count*3);addr+=count*6;
const c=new Uint8Array(rig,addr,count*3);addr+=count*3+count%2;
if(prefix&&!arcFiles.first.includes(i)){keyframes.push(null);continue}
const alternate=new Int16Array(p.length),start=i*p.length;
for(let j=0;j<p.length;j++)alternate[j]=Math.round(p[j]+shape[start+j]*(14000/900));
keyframes.push({p,c,original:p,alternate})
}
if(prefix)keyframes=keyframes.map(frame=>frame||keyframes[4]);
riderGeo=new T.BufferGeometry();xyz=new Float32Array(count*3);clrs=new Uint8Array(count*3);
riderGeo.setIndex(new T.BufferAttribute(new Uint16Array(rig,12,idxN),1));
vertBuf=new T.BufferAttribute(xyz,3).setUsage(T.DynamicDrawUsage);
colorBuf=new T.BufferAttribute(clrs,3,true).setUsage(T.DynamicDrawUsage);
regionID=new T.BufferAttribute(gearBytes,1);
riderGeo.setAttribute('position',vertBuf);riderGeo.setAttribute('shade',colorBuf);riderGeo.setAttribute('regionID',regionID);
riderGeo.setAttribute('restPose',new T.BufferAttribute(keyframes[4].original,3));
hairLimit=riderGeo.index.array.findIndex(i=>gearBytes[i]===6);
if(hairLimit<0)hairLimit=idxN;
riderGeo.setDrawRange(0,hairLimit)
}
installRider(initialRig);
let rideMat=shader(`attribute vec3 shade;varying vec3 c;varying vec3 vpos;uniform float lumi;
void main(){vec4 p=modelMatrix*vec4(position,1.);vpos=p.xyz;
c=(shade*vec3(.96,.998,1.05))*lumi;
gl_Position=projectionMatrix*viewMatrix*p;}`,`
uniform vec4 arcAir;varying vec3 c;varying vec3 vpos;
void main(){vec3 n=normalize(cross(dFdx(vpos),dFdy(vpos)));vec3 e=normalize(cameraPosition-vpos);
float rim=pow(max(0.,1.-abs(dot(n,e))),2.4);
vec3 z=c+vec3(.049,.091,.12)*rim*max(0.,dot(n,vec3(.31,.78,-.49)));
float key=clamp(dot(n,vec3(.50,.65,-.57)),0.,1.);
z*=vec3(.98,.993,1.)+.085*key;
z+=rim*(.34+.66*key)*mix(vec3(.078,.145,.19),vec3(.66,.31,.106),arcAir.x);
z+=c*vec3(.21,.054,-.069)*arcAir.x*key;
z*=1.-arcAir.y*.076;
z+=arcAir.w*(c*.083+rim*key*.22);
gl_FragColor=vec4(z,1.);}`,{lumi:1});
const mount=new T.Group(),actor=new T.Mesh(riderGeo,rideMat);
actor.rotation.order='YXZ';actor.frustumCulled=false;mount.add(actor);scene.add(mount);
const shTarget=new T.WebGLRenderTarget(smallDevice?192:320,smallDevice?192:320,{depthBuffer:false}),shScene=new T.Scene(),shCam=new T.Camera();
const shActor=new T.Mesh(riderGeo,shader(`uniform vec3 root;void main(){vec3 d=(modelMatrix*vec4(position,1.)).xyz-root;
gl_Position=vec4((d.xz+vec2(.89,.52)*d.y)*.38,0.,1.);}`,`
void main(){gl_FragColor=vec4(1.);}`,{root:new V()},{depthTest:false,depthWrite:false}));
shActor.frustumCulled=false;shActor.matrixAutoUpdate=false;shScene.add(shActor);
snowMat.uniforms.mask={value:shTarget.texture};
snowMat.fragmentShader=snowMat.fragmentShader.replace('uniform sampler2D grain;','uniform sampler2D grain;uniform sampler2D mask;').replace('c=mix(c,vec3(.29',`
vec2 sampleAt=rel*.19+.5;
if(max(abs(rel.x),abs(rel.y))<2.61){
float m=0.;for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)m+=texture2D(mask,sampleAt+vec2(float(i),float(j))*.0055).r;
c*=vec3(1.)-vec3(.038,.031,.022)*m*(.56+.44*rider.y);
}
c=mix(c,vec3(.29`);
const axisFlip=new V(),hip=new V(),flipRotation=new T.Quaternion();
function invertBody(mesh,angle,yaw){
if(!angle)return;
axisFlip.set(Math.cos(yaw),0,Math.sin(yaw));
flipRotation.setFromAxisAngle(axisFlip,angle);
mesh.quaternion.premultiply(flipRotation);
hip.set(0,.69,0).applyQuaternion(flipRotation);
mesh.position.sub(hip);mesh.position.y+=.69
}
let pivotX=0,pivotZ=0,lean=0,fallPos=0;
function animatePlayer(s,dt,ready){
animateCrossings(s);animateEscape(s,ready);
let direction=abs(s.stance%2)?-1:1,effEdge=s.edge*leadSign,crouch=s.tuck,fl=s.fall?1.658-s.fall:0;
let falling=s.fall?smooth(0,.44,fl)*(1-smooth(.78,1.38,fl)):0;
let prone=s.fall?smooth(.05,.38,fl)*(1-smooth(.72,1.29,fl)):0;
let home=ready&&screenMode==='home';
let e=ready?-.025:effEdge;
let weight=clamp(4-e*4*direction,0,8),a=Math.floor(weight),b=Math.min(8,a+1),k=weight-a;
let c=0,amt=0;
if(s.fall){c=s.fallDir*direction<0?16:17;amt=clamp(falling*1.38+.24*(1-fl/1.38))}
else if(s.air){
const p=1-s.air/s.airtime;
a=11;b=12;k=clamp(s.grab+(s.somersault?.78*Math.sin(PI*p):0));c=10;
amt=.42*(1-smooth(0,.16,p))+.48*smooth(.76,1,p)
}
else if(s.onBox){
c=10;amt=.51+.07*Math.sin(s.d*1.4)
}
else if(abs(s.press)>.033){c=s.press>0?13:14;amt=clamp(abs(s.press))*(1-.12*Math.sin(abs(s.pivot)))}
else if(s.charging||s.landing>.16||s.low>.15||s.lipLift){
c=10;amt=clamp(Math.max(s.charging/.60,s.landing*.88,s.low*.87,s.lipLift*.48))
}
else if(s.impact||s.stumble>.11||s.danger>.06){c=15;amt=clamp(Math.max(s.stumble,s.danger,s.impact/HIT_WINDOW))}
else if(crouch>.07){c=9;amt=crouch}
else if(s.rollOver||s.turnLoad>.45){c=10;amt=.11*s.turnLoad+.19*Math.sin(PI*s.rollOver/.26)}
else if(!s.edge||abs(s.edge)<.2){c=10;amt=ready?.07+.037*Math.sin(clockT*2):.06+.028*Math.sin(s.d*1.1)}
let alt=clamp(s.switchF);
if(s.foot||s.air)alt=abs(Math.round(s.spinStart/PI)%2);
let set=alt>.5?18:0,other=18-set,tip=Math.min(alt,1-alt);
let ka=keyframes[set+a],kb=keyframes[set+b],kc=keyframes[set+c],kd=keyframes[other+(amt>.55?c:a)];
let w0=(1-amt)*(1-k)*(1-tip),w1=(1-amt)*k*(1-tip),w2=amt*(1-tip),w3=tip;
for(let j=0;j<xyz.length;j++){
xyz[j]=(ka.p[j]*w0+kb.p[j]*w1+kc.p[j]*w2+kd.p[j]*w3)/14000;
clrs[j]=ka.c[j]*w0+kb.c[j]*w1+kc.c[j]*w2+kd.c[j]*w3;
}
vertBuf.needsUpdate=colorBuf.needsUpdate=true;
if(ready&&screenMode==='shop')return;
dressExtras(actor,screenMode==='fit'&&preview?preview:save,xyz,1,s.speed);
const sweep=s.foot?-.094*Math.sin(2*s.pivot):0;
actor.scale.x=leadSign;
let yaw=ready?-((home?2.41:2.29)*leadSign+spinPreview):s.yaw+s.slip+s.yawSpin+sweep+prone*.96*s.fallSide;
let tilt=(s.air?(.13*Math.sin(2*PI*s.air/s.airtime)+s.takeoff*.15*(s.air/s.airtime)**4):Math.atan(s.rampPitch))+.012*Math.sin(clockT*1.92)*(ready?1:0);
let roll=prone*(1.548+.068*Math.sin((fl-.37)*12)*Math.exp(-4.7*Math.max(0,fl-.37)))*s.fallDir*direction;
if(s.onBox)roll+=s.railBalance*.18;
actor.rotation.set(tilt,-yaw,roll,'YXZ');
let pivot=s.foot?s.foot*.51*clamp(abs(s.press)):0;
let px=pivot*(Math.sin(s.yaw)-Math.sin(s.yaw+s.pivot+sweep)),pz=pivot*(Math.cos(s.yaw+s.pivot+sweep)-Math.cos(s.yaw));
pivotX=approach(pivotX,px,s.foot?30:8,dt);pivotZ=approach(pivotZ,pz,s.foot?30:8,dt);
actor.position.set(pivotX,Math.max(.002,s.loft+s.lipLift)+prone*.114,pivotZ);
invertBody(actor,flipAngle(s),s.yaw);
if(prone>0){let min=0;
let m=new T.Matrix4().makeRotationFromEuler(actor.rotation).elements;
for(let i=0;i<xyz.length;i+=3)min=Math.min(min,xyz[i]*m[1]+xyz[i+1]*m[5]+xyz[i+2]*m[9]);
actor.position.y=Math.max(.002,-min+.007);
}
mount.rotation.x=Math.atan(slopeAt(s.d));mount.position.set(s.x,heightAt(s.d),-s.d);
mount.updateMatrixWorld(true);
rideMat.uniforms.lumi.value=1.05+.051*Math.sin(s.d*.224+s.x*.06)+.015*Math.sin(.67*s.d);
shActor.matrix.copy(actor.matrixWorld);shActor.matrixWorldNeedsUpdate=true;shActor.material.uniforms.root.value.copy(mount.position);
renderer.setRenderTarget(shTarget);renderer.setClearColor(0);renderer.render(shScene,shCam);renderer.setRenderTarget(null);
snowMat.uniforms.rider.value.set(s.x+pivotX,Math.exp(-s.loft*5),-s.d+pivotZ);snowMat.uniforms.shadowAxis.value.set(Math.cos(yaw),Math.sin(yaw),0);
}
const snowN=990,particleGeo=new T.BufferGeometry(),snowPts=new Float32Array(snowN*3),snowVers=new Float32Array(snowN*3),life=new Float32Array(snowN),sSize=new Float32Array(snowN);
let pIndex=0,emitAcc=0;
const snowSh=shader(`attribute float age;attribute float diam;uniform float pixel;varying float opacity;
void main(){vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;
gl_PointSize=clamp(pixel*diam/max(.28,-p.z),1.,60.);opacity=smoothstep(.0,.28,age)*(.29+.62*(1.-smoothstep(.004,.04,diam)));}`,`
varying float opacity;void main(){vec2 xy=gl_PointCoord-.5;float q=dot(xy,xy);gl_FragColor=vec4(.909,.966,1.,opacity*(1.-smoothstep(.001,.245,q)));}`,{pixel:pxh},{transparent:true,depthWrite:false});
particleGeo.setAttribute('position',new T.BufferAttribute(snowPts,3));particleGeo.setAttribute('age',new T.BufferAttribute(life,1));particleGeo.setAttribute('diam',new T.BufferAttribute(sSize,1));
const powder=new T.Points(particleGeo,snowSh);powder.frustumCulled=false;scene.add(powder);
const streakGeom=new T.BufferGeometry(),ns=420,ribbon=new Float32Array(3*4*ns),indices=[];
for(let j=0;j<ns;j++){let i=4*j;indices.push(i,i+1,i+2,i+2,i+1,i+3)}
streakGeom.setIndex(indices);streakGeom.setAttribute('position',new T.BufferAttribute(ribbon,3));
let markMat=shader(`varying vec3 world;void main(){world=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,`
varying vec3 world;void main(){gl_FragColor=vec4(.071,.247,.381,.37*(1.-smoothstep(5.,22.,length(cameraPosition-world))));}`,{},{transparent:true,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1,depthWrite:false});
let track=new T.Mesh(streakGeom,markMat);track.frustumCulled=false;scene.add(track);let oldTrack=null,trackN=0;
function clearParticles(){ribbon.fill(0);life.fill(0);oldTrack=null;pivotX=pivotZ=0;streakGeom.attributes.position.needsUpdate=true}
function snowFX(s,dt,ready){
let factor=s.fall?1.65:clamp((s.powder?.49:0)+abs(s.slip)*1.67+.26*abs(s.edge)+.22*s.rollOver+.47*s.landing+.22*abs(s.press),0,1.2),side=-sg(s.slip||s.edge||s.yaw||1);
const dir=s.yaw+s.slip,x=s.x-.46*Math.sin(dir)+.1*Math.tanh(4*s.edge),d=s.d-.46*Math.cos(dir);
if(!s.air&&!s.lipLift&&!ready&&s.speed>1.2){
let width=.009+.012*abs(s.edge)+.12*abs(s.slip)+s.boostFX*.05;
if(s.fall)oldTrack=null;
if(!oldTrack||Math.hypot(x-oldTrack[0],d-oldTrack[1])>.055){
if(oldTrack&&Math.hypot(x-oldTrack[0],d-oldTrack[1])<2.5){
let [xx,dd,ww]=oldTrack,zz=heightAt(dd)+.014,yy=heightAt(d)+.014;
ribbon.set([xx-ww,zz,-dd,xx+ww,zz,-dd,x-width,yy,-d,x+width,yy,-d],(trackN++%ns)*12);streakGeom.attributes.position.needsUpdate=true;
}oldTrack=[x,d,width]
}
emitAcc+=dt*(lowQuality?.64:1)*(24+1270*factor+410*s.boostFX)*clamp(s.speed/8);
while(emitAcc>=1){
emitAcc--;let i=(pIndex++%snowN),j=i*3;
snowPts[j]=x+(rand()-.5)*.16;snowPts[j+1]=heightAt(d)+.025;snowPts[j+2]=-d+rand()*.18;
snowVers[j]=side*(.3+factor*(rand()*3.9+.45))+(rand()-.5)*1.7;snowVers[j+1]=rand()*(1+3.55*factor);snowVers[j+2]=rand()*1.7-1.3;
life[i]=.26+rand()*.41;sSize[i]=rand()<.13?(.037+rand()*.13):(.003+rand()*.021)
}
}else oldTrack=null;
if(!ready&&dt>0&&(matchType==='adventure'||mountainAir[2]>.24)){
const {flakes,wind}=matchType==='adventure'?skyWeather(s.d):{flakes:mountainAir[2]*.68,wind:.22*Math.sin(s.d/58)};
const n=flakes*dt*(lowQuality?82:174);
for(let k=0;k<n&&k+rand()<n;k++){
const i=pIndex++%snowN,j=i*3,p=s.d+rand()*23;
snowPts[j]=s.x+(rand()-.5)*19;snowPts[j+1]=heightAt(p)+2.4+rand()*7;snowPts[j+2]=-p;
snowVers[j]=wind*7+rand()-.5;snowVers[j+1]=-rand()*.9;snowVers[j+2]=rand();
sSize[i]=.012+rand()*.035;life[i]=.55+rand()*.43
}
}
if(s.hunt==='slide'&&!ready&&dt>0){
for(let k=0;k<dt*(lowQuality?380:710);k++){
const i=pIndex++%snowN,j=i*3,sign=rand()<.5?-1:1;
snowPts[j]=s.x+sign*(.88+rand()*3);snowPts[j+1]=heightAt(s.d)+rand()*2.7;snowPts[j+2]=-s.d+rand()*3;
snowVers[j]=sign*rand()*3;snowVers[j+1]=rand()*5;snowVers[j+2]=-s.speed;
life[i]=.18+rand()*.31;sSize[i]=.03+rand()*.13
}
}
for(let i=0;i<snowN;i++)if(life[i]>0){
let j=i*3;life[i]-=dt;snowPts[j]+=snowVers[j]*dt;snowPts[j+1]+=snowVers[j+1]*dt;snowPts[j+2]+=snowVers[j+2]*dt;snowVers[j+1]-=dt*8.9;
}
for(let a of Object.values(particleGeo.attributes))a.needsUpdate=true;
snowSh.uniforms.pixel.value=glowMat.uniforms.pixel.value=pxh;
}
const aim=new V(),eye=new V(),spot=new V();let followHeading=0,viewRoll=0,lens=0;
function cameraFollow(s,dt,mode,instant){
let ready=mode==='ready',end=mode==='finish',y=heightAt(s.d),p=slopeAt(s.d),air=s.loft+s.lipLift,far=lens===1,low=lens===2;
let f=instant?1:1-Math.exp(-dt*5.4);
const upper=ready&&screenMode==='fit'&&kitTab&&rack?.zoom;
let heading=ready&&screenMode==='home'?(portrait?.114:0)+.021*Math.sin(clockT*.29):ready?.008+.055*Math.sin(clockT*.29):end?.83+clockT*.085:clamp(s.yaw*.48+s.edge*.085,-.67,.67);
if(!ready&&!end&&course.ridge)heading+=.37*Math.atan((centerAt(s.d+21)-s.x)/21);
if(mode==='review'){heading+=course.ridge?.31*course.ridge.side:.57;low=true;far=false}
const liftView=s.rideLift&&!ready&&!end?clamp(s.loft/8.2):0;
heading+=.73*liftView;
followHeading=mix(followHeading,heading,instant?1:1-Math.exp(-dt*4.4));
let l=(ready?(screenMode==='fit'?(portrait?(kitTab?5.05:3.9):4.08):3.64):far?6.5:low?3.91:4.55)+s.speed*.026+.41*air+(portrait?1.1:0);
let height=ready?1.19:low?.98:far?2.68:course.ridge?2.04:1.61;
const vistaView=!ready&&!end&&!low&&!far&&matchType==='adventure'?eveningLight(s.d):0;
l+=.94*vistaView+10.7*liftView;height+=.29*vistaView+5.7*liftView;
let targetX=s.x+.41*s.edge+(upper?-.07:.13*Math.sin(clockT*.39)*(ready?1:0));
let cx=s.x-Math.sin(followHeading)*l,cz=-s.d+Math.cos(followHeading)*l;
let cy=y-p*l*.94+height-.25*abs(s.edge)+ (s.glide?1.02:.54)*air+.016*Math.sin(clockT*13)*(ready?0:.33);
if(course.ridge&&!ready){
const gap=halfAt(-cz)-.6;
cx=centerAt(-cz)+clamp(cx-centerAt(-cz),-gap,gap);
cy=Math.max(cy,heightAt(-cz)+.78)
}
if(matchType==='adventure'){
const e=expedition(s.d);
if(e?.type===0&&e.p>=6&&e.p<165){
const lift=smooth(6,28,e.p)*smooth(165,144,e.p);
cy+=lift*(s.onTrain||s.lipLift>1?2.05:1.45);
if(!s.onTrain&&s.lipLift<1)cx=Math.min(.7,cx)
}
if(e?.type===1)cy+=1.25*smooth(-10,30,e.p)*smooth(160,135,e.p)
}
if(s.rockD&&s.stop){cy+=1.07;cx+=s.x<0?-1.28:1.28;targetX*=.82}
let d=clamp(s.jolt)*.058;
spot.set(cx,cy,cz);
eye.lerp(spot,instant?1:1-Math.exp(-dt*13));cam.position.copy(eye);
cam.position.y+=d*Math.sin(clockT*46);cam.position.x+=d*Math.sin(clockT*32);
let aimY=y+(upper?1.30:ready?.92:far?.95:low?.835:.90)+(s.glide?.94:.74)*air-.17*abs(s.edge)-.11*(s.fall?1:0);
if(!ready&&!end&&!low&&matchType!=='adventure')aimY+=.83*smooth(.12,.47,course.drop/course.len);
aimY+=.49*vistaView+5.21*liftView;
if(s.rockD&&s.stop)aimY+=.86;
aim.lerp(spot.set(targetX,aimY,-s.d-.31),instant?1:1-Math.exp(-dt*16));
const fitFov=kitTab?(preview?.cover?43:40):35;
cam.fov=mix(cam.fov,(upper?(portrait?32:24):portrait?58:ready&&screenMode==='fit'?fitFov:ready||low?43:46)+clamp(s.speed/17)*3.8+s.boostFX*6.5,f);cam.updateProjectionMatrix();
if(ready&&screenMode==='fit'){
if(innerWidth<=840&&innerHeight>=innerWidth){cam.projectionMatrix.elements[9]=kitTab?-.61:-.473}
else cam.projectionMatrix.elements[8]=upper&&innerHeight>600?.49:kitTab?.54:.39;
}
cam.lookAt(aim);
if(ready&&screenMode==='home'){
const box=$('plazaStage').getBoundingClientRect();
const scale=Math.min(box.width/1.73,box.height/(save.cover?2.14:1.98));
cam.fov=2*Math.atan(innerHeight/(2*l*scale))/rad;
cam.updateProjectionMatrix();cam.updateMatrixWorld();
const contact=spot.set(s.x,y,-s.d).project(cam);
cam.projectionMatrix.elements[8]=contact.x+1-(box.left+box.right)/innerWidth;
cam.projectionMatrix.elements[9]=contact.y-1+2*box.bottom/innerHeight
}
viewRoll=mix(viewRoll,-.046*s.edge,f);cam.rotateZ(viewRoll);sky.position.copy(cam.position);
if(matchType==='adventure'){
const ahead=s.d+54,e=expedition(ahead);
changeHorizon(e?[1,5,10][e.type]:[11,8,2,7,5,10][wildZone(ahead)],true)
}
showTerrain(s.d);
}

const collections=[
['初雪',0,'#41e4c4','雾白 e4f0fb','松绿 08765b','初雪 22364e','曜石黑 202f47','银灰 a6c7e2'],
['落日',0,'#ffdb82','橘焰 ff872f','炭灰 334354','疾电 3273ef','冰川白 edf4fc','琥珀 ffaa29'],
['冰川',1,'#f5fcff','冰蓝 4bd5ff','藏青 182f53','熔岩 ff7132','雾霾蓝 517ea8','青碧 4cfce0'],
['极光',4,'#fc9ada','极光紫 b587ff','午夜紫 483564','星轨 9955f6','珊瑚红 e76957','极光紫 f65feb'],
['绯焰',7,'#ffd99c','绯红 fc355c','曜黑 172130','赤隼 e33859','烈焰 c12b43','炽阳 ff5c49'],
['夜航',0,'#d9ff47','荧光柠 d6fb40','夜航蓝 284e7b','脉冲 184972','电光黄 d9f739','流光黄 eaff46'],
['潮汐',0,'#104374','薄荷 36e2ca','浅滩 85d3c6','碧浪 1adde3','湖水绿 2cd0b6','深海 0c9fe2'],
['日和',0,'#fff3dc','蜜桃 ff8ea2','莓果 ba4964','花信 fc84aa','樱粉 f58caf','玫粉 ff648f'],
['荒原',0,'#88482c','沙丘 e5ba7f','岩棕 895943','山脊 edbf8a','沙石 d8ae79','赤铜 eb7534'],
['霜夜',0,'#aacdff','墨蓝 253759','雪灰 c7d2e0','月影 4b62b4','钢蓝 344e7a','冰魄 6d8fff'],
['海拔',0,'#ff6832','晴空 2278e8','云白 eff5ff','信标 498fed','雪峰 7aaafe','钴蓝 265dff'],
['风切',2,'#dcff69','松石 158478','苔绿 456451','疾风 199974','墨绿 23675f','翡翠 00f292'],
['雷暴',3,'#6bf4ff','电紫 723bd7','靛青 393b89','闪电 6639cd','紫晶 714cca','幻紫 9358ff'],
['零界',6,'#ff4059','黑冰 232938','铁灰 424755','破晓 28283b','碳纤 444656','红移 ff2548'],
['巅峰',9,'#ffd05c','鎏金 fff7de','曜金 342e2c','日冕 f6ad37','金冠 e2b452','熔金 ffdc72']
];
const gearFields=['worn','legs','board','helm','lensID'],gearTypes=['雪服','雪裤','单板','头盔','雪镜'];
const gearOrder=[0,1,5,6,7,8,9,10,2,11,12,3,13,4,14];
const gearSets=collections.map(([series,stars,accent,...data],id)=>data.map((part,col)=>{
const [name,hex]=part.split(' ');
const need=(col>=3&&id<4)||(col===2&&id<3)?0:stars;
return {id,set:id,col,key:gearFields[col],type:gearTypes[col],series,name,need,accent,color:'#'+hex}
}));
const extraTops=[
['雾松',0,'#24504e',2,'#e6eadf'],['峡谷',8,'#c96a3f',5,'#523f3b'],['北境',9,'#3565ba',9,'#cfedff'],
['砂岩',8,'#d9d3c6',10,'#5a5147'],['暖阳',1,'#faaf24',3,'#b95727'],['藏锋',5,'#223554',1,'#88b0e0'],
['花雾',7,'#ffece4',11,'#d45678'],['海盐',6,'#e7f8ff',7,'#107e86'],['凛冬',9,'#44496d',6,'#bbb4d9'],
['橙海',10,'#ff7846',9,'#183866'],['云杉',0,'#4e7261',10,'#192f30'],['铅灰',9,'#727b85',8,'#232d38'],
['梅子',7,'#89486e',4,'#f3a2b8'],['青空',10,'#4eacda',11,'#173d77'],['墨浪',6,'#29303c',2,'#33caba']
];
for(const [name,set,color] of extraTops){
const id=gearSets.length;
gearSets.push([{...gearSets[set][0],id,name,color}])
}
const outfitCatalog=[...gearOrder.flatMap(i=>gearSets[i]),...gearSets.slice(collections.length).flat()];
const jacketNames=gearSets.map(set=>set[0].name);
const baseBoard=id=>id%3;

function normalizeGear(look){
gearFields.forEach((key,col)=>{
if(!Number.isInteger(look[key])||!gearSets[look[key]]?.[col])look[key]=0
});
for(const key of extras)if(!Number.isInteger(look[key])||look[key]<0||look[key]>5)look[key]=0;
return look
}
function gearRGB(color){return color.slice(1).match(/../g).map(hex=>parseInt(hex,16)/255)}
const jacketCuts=['经典连帽','拼肩机能壳','半拉链套头衫','高领硬壳','长款收腰壳','多袋工装','横绗羽绒服','撞色滑雪衫','轻量风壳','复古速降服','长款风雪衣','斜襟套头衫'];
const jacketDesigns=[
[0,'#c9dfec'],[1,'#47323c'],[3,'#1968a4'],[7,'#5d39a1'],[4,'#822f50'],
[2,'#1b304a'],[3,'#096978'],[4,'#f0d4cb'],[5,'#6a584c'],[6,'#151f35'],
[7,'#ff682e'],[8,'#133f41'],[1,'#3b265d'],[2,'#e73850'],[6,'#be8a37'],
...extraTops.map(([,,,cut,trim])=>[cut,trim])
];
const extras=['pad','ribbon','cover'],slotKeys=[...gearFields,...extras];
const addOns=[
[['小绿龟','#56cd8a','#ffdc82'],['蜜桃龟','#ff9cae','#ffe4bd'],['冰川龟','#55ccf7','#baf6ff'],['紫芋龟','#b995ff','#ffdbac'],['小企鹅','#294268','#f6fafb']],
[['流萤','#beff52','#54ffc7'],['晚霞','#ff616d','#ffca77'],['冰河','#72eaff','#4a8cff'],['樱吹雪','#ff8cca','#fff4eb'],['霓虹','#a787ff','#ff60ea']],
[['雪熊','#f9eedc','#835a4a'],['垂耳兔','#fff2f6','#f4a4bc'],['黑猫','#384462','#feb2c7'],['熊猫','#f3f9ff','#1b2538'],['小恐龙','#6adc9c','#ffd964']]
].flatMap((rows,i)=>rows.map(([name,color,accent],j)=>({
id:j+1,col:i+5,key:extras[i],type:['护臀','飘带','头盔套'][i],name,color,accent
})));
const gearCatalog=[...outfitCatalog,...addOns],byCode=new Map();
const unlockLevels={2:2,3:5,5:3,6:4,9:7,11:9,13:12,14:15,15:2,18:4,19:6,22:8,24:10,28:14};
for(const g of gearCatalog){
g.code=g.key+'-'+g.id;byCode.set(g.code,g);
g.sport=g.key==='board'?'snowboard':'shared';
if(g.col<5){
if(g.id<2||g.key==='board'&&g.id===2)g.level=1;
else if(unlockLevels[g.id])g.level=unlockLevels[g.id];
else g.price=[250,180,300,150,100][g.col]+(g.id%4)*50;
}else{
const unlock=[[1,4,0,0,9],[2,0,5,0,0],[3,0,0,7,0]][g.col-5][g.id-1];
if(unlock)g.level=unlock;else g.price=[180,100,220][g.col-5]+(g.id-2)*40
}
}
const getPiece=(key,id)=>byCode.get(key+'-'+id);
const hasGear=g=>!!g&&((g.level!=null&&level()>=g.level)||save.owned.includes(g.code));
const lockedParts=look=>slotKeys.map(key=>getPiece(key,look[key])).filter(g=>g&&!hasGear(g));
function categoryItems(category){
return gearCatalog.filter(g=>(g.sport==='shared'||g.sport===save.sport)&&
(category<0||(category===6?g.col>=6:g.col===category)))
}
const rackContents=category=>categoryItems(category).filter(hasGear);
const shopContents=(category,rewards)=>categoryItems(category).filter(g=>!hasGear(g)&&(rewards?!!g.level:!!g.price));
function ownedSet(g){
if(!g||g.col>=5)return null;
const matching=gearSets[g.set].map((part,i)=>i===0&&g.col===0?g:part);
return matching.every(hasGear)?matching:null
}
function initInventory(){
normalizeGear(save);
if(!Array.isArray(save.owned)){
const inherited=new Set();
if(save.joined){
for(const look of [save,...Object.values(save.looks)])for(const key of slotKeys){
const g=getPiece(key,look?.[key]);if(g)inherited.add(g.code)
}
for(const g of outfitCatalog)if(g.col<2&&g.id<5&&g.need<=allStars())inherited.add(g.code)
}
save.owned=[...inherited]
}
}
function buyGear(item){
if(!item?.price||!save.joined||hasGear(item)||save.coins<item.price)return false;
save.coins-=item.price;save.owned.push(item.code);
commit();
if(!stored){save.coins+=item.price;save.owned.pop();return false}
return true
}

let pins=null;
function bodyPins(){
if(pins?.geometry===riderGeo)return pins;
const p=keyframes[4].original;
function pick(region,x,y,z){
let best=Infinity,index=0;
for(let i=0;i<count;i++){
if(gearBytes[i]!==region)continue;
const j=i*3,d=(p[j]/14000-x)**2+(p[j+1]/14000-y)**2+(p[j+2]/14000-z)**2;
if(d<best){best=d;index=j}
}
return index
}
pins={geometry:riderGeo,hip:[pick(1,.33,.84,.042),pick(1,.24,1.20,.04),pick(1,.25,.88,-.19),pick(1,.24,.88,.19)],
head:[pick(4,-.0165,1.809,-.0814),pick(4,-.0031,1.544,-.0589),pick(5,-.069,1.644,-.232),pick(5,.043,1.687,.072)]};
return pins
}
const charmBall=new T.SphereGeometry(1,14,10),charmPeak=new T.ConeGeometry(1,2,12),charmCache=new Map(),clothMats=new Map();
function plushMat(color){
if(!clothMats.has(color))clothMats.set(color,shader(`
varying vec3 n;
void main(){n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
`varying vec3 n;uniform vec3 dye;
void main(){vec3 a=normalize(n);float l=.73+.32*dot(a,vec3(-.48,.76,.4));
gl_FragColor=vec4(dye*l+vec3(.09,.12,.17)*pow(1.-abs(a.z),3.),1.);}`,{dye:new V(...gearRGB(color))}));
return clothMats.get(color)
}
function charm(g){
if(charmCache.has(g.code))return charmCache.get(g.code).clone();
const root=new T.Group(),c=g.color,a=g.accent,ink='#192a43';
function part(color,x,y,z,w,h,d,tilt=0,geo=charmBall){
const m=new T.Mesh(geo,plushMat(color));
m.position.set(x,y,z);m.scale.set(w,h,d);m.rotation.x=tilt;root.add(m);return m
}
if(g.key==='pad'){
const penguin=g.id===5;
part(c,.021,-.035,0,.078,.167,.154);
part(a,.071,-.037,0,.048,.132,.131);
if(!penguin){
part(c,.092,-.038,0,.044,.116,.114);
part('#ecffd3',.133,-.037,0,.007,.044,.045);
for(let i=0;i<6;i++){
const phi=i*Math.PI/3;
part(a,.122,-.037+.077*Math.sin(phi),.076*Math.cos(phi),.006,.027,.026)
}
}
part(c,.053,.118,0,.082,.083,.093);
for(const side of [-1,1]){
part(c,.024,.032,side*.154,.043,.046,.083,side*.44);
part(penguin?'#ffb342':c,.04,-.165,side*.095,.047,.06,.05,-side*.5);
part(ink,.125,.128,side*.034,.011,.016,.012);
part('#ffffff',.134,.134,side*.034,.004,.005,.005)
}
part(penguin?'#ffa338':ink,.133,.095,0,.009,.006,.021)
}else if(g.key==='cover'){
part(c,-.002,.046,0,.173,.129,.169);
part(c,.077,.004,0,.112,.128,.144);
if(g.id===5){
for(let i=0;i<4;i++)part(a,-.069+i*.073,.19-i*i*.006,0,.041,.055,.033,0,charmPeak).rotation.z=-i*.21
}else for(const side of [-1,1]){
const rabbit=g.id===2,cat=g.id===3,ear=g.id===4?a:c;
const h=rabbit?.125:cat?.062:.057;
part(ear,.014,.146+(rabbit?.052:0),side*.105,.04,h,.05,side*(rabbit?.33:.24),cat?charmPeak:charmBall);
if(g.id!==4)part(a,-.02,.153+(rabbit?.052:0),side*.105,.012,h*.68,.026,side*.29,cat?charmPeak:charmBall)
}
for(const side of [-1,1]){
if(g.id===4)part(ink,-.128,.108,side*.052,.021,.035,.04,side*.39);
part(g.id===4?'#ffffff':ink,-.149,.112,side*.05,.011,.016,.012)
}
part(g.id===3?a:ink,-.165,.093,0,.01,.009,.017)
}else{
for(const side of [-1,1]){
const geo=new T.PlaneGeometry(1,1,12,1);
const mat=shader(`uniform float t;uniform float wind;uniform float side;varying float edge;
void main(){float u=uv.x;edge=uv.y;
vec3 q=vec3(.115+.47*u,.02+.045*position.y-.22*u*(1.-wind)+(.028+.04*wind)*sin(12.*u-t*6.+side)*u,
side*(.055+.091*u)+.22*u*wind+.035*u*cos(9.*u-t*4.));
gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);}`,
`uniform vec3 dye;varying float edge;void main(){gl_FragColor=vec4(mix(dye,vec3(.95),.65*step(.88,edge)),1.);}`,
{dye:new V(...gearRGB(side<0?c:a)),t:0,wind:0,side});
const strip=new T.Mesh(geo,mat);strip.frustumCulled=false;root.add(strip)
}
}
charmCache.set(g.code,root);return root.clone()
}
const pinA=new V(),pinB=new V(),pinC=new V(),pinD=new V(),pinX=new V(),pinY=new V(),pinZ=new V(),pinBasis=new T.Matrix4();
const attachments=new WeakMap();
function dressExtras(body,look,coords,scale,speed){
const last=attachments.get(body);
if(!last&&!look.pad&&!look.ribbon&&!look.cover)return;
const ids=(look.pad||0)*36+(look.ribbon||0)*6+(look.cover||0);
let parts=last?.parts;
if(ids!==last?.ids){
if(parts)for(const child of Object.values(parts))body.remove(child);
parts={};
for(const k of extras){
const g=getPiece(k,look[k]);if(!g)continue;
parts[k]=charm(g);body.add(parts[k])
}
if(ids===0){attachments.delete(body);return}
attachments.set(body,{ids,parts})
}
const {hip,head}=bodyPins();
function read(indices){
pinA.fromArray(coords,indices[0]).multiplyScalar(scale);pinB.fromArray(coords,indices[1]).multiplyScalar(scale);
pinC.fromArray(coords,indices[2]).multiplyScalar(scale);pinD.fromArray(coords,indices[3]).multiplyScalar(scale)
}
if(parts.pad){
read(hip);pinY.subVectors(pinB,pinA).normalize();pinZ.subVectors(pinD,pinC).normalize();
pinX.crossVectors(pinY,pinZ).normalize();pinZ.crossVectors(pinX,pinY);
parts.pad.position.copy(pinA);parts.pad.quaternion.setFromRotationMatrix(pinBasis.makeBasis(pinX,pinY,pinZ))
}
if(parts.cover||parts.ribbon){
read(head);pinX.subVectors(pinD,pinC).normalize();pinY.subVectors(pinA,pinB).normalize();
pinZ.crossVectors(pinX,pinY).normalize();pinY.crossVectors(pinZ,pinX);
pinBasis.makeBasis(pinX,pinY,pinZ);
for(const k of ['cover','ribbon'])if(parts[k]){
parts[k].position.copy(pinA).addScaledVector(pinY,-.145);
parts[k].quaternion.setFromRotationMatrix(pinBasis)
}
if(parts.ribbon)for(const mesh of parts.ribbon.children){
mesh.material.uniforms.t.value=clockT;mesh.material.uniforms.wind.value=Math.min(1,(speed||0)/15)
}
}
}
function accessoryArt({key,id,color:c,accent:a}){
const ellipse=(x,y,w,h,f)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+h+'" fill="'+f+'"/>';
const ink='#11243b';
let art='';
if(key==='pad'){
for(const x of [23,77])art+=ellipse(x,37,12,8,c)+ellipse(50+(x-50)*.61,64,9,9,id===5?'#ffb442':c);
art+=ellipse(50,44,27,27,c)+ellipse(50,44,22,23,a);
if(id!==5){
art+=ellipse(50,44,19,20,c)+ellipse(50,44,8,8,'#e5ffd3');
for(let i=0;i<6;i++)art+=ellipse(50+14*Math.cos(i*1.047),44+14*Math.sin(i*1.047),4,4,a)
}
art+=ellipse(50,16,17,14,c)+ellipse(44,14,2,3,ink)+ellipse(56,14,2,3,ink)+ellipse(50,21,4,1.5,id===5?'#ffb142':ink)
}else if(key==='ribbon'){
for(const [j,tone] of [a,c].entries())art+='<path fill="'+tone+'" d="M17 16 Q33 42 51 '+(22+j*14)+' T94 '+(40+j*25)+' L79 '+(36+j*23)+' L83 '+(47+j*24)+' Q71 '+(30+j*22)+' 53 '+(38+j*13)+' T17 16Z"/>';
art+=ellipse(18,20,8,8,a)
}else{
for(const x of [29,71]){
if(id===3)art+='<path d="M'+(x-11)+' 29l9 -24 14 22Z" fill="'+c+'" stroke="'+a+'" stroke-width="2"/>';
else if(id!==5)art+=ellipse(x,19,10,id===2?18:11,id===4?a:c)+ellipse(x,18,5,id===2?12:6,a)
}
if(id===5)art+='<path d="M25 24L35 6L47 21L53 4L65 23L73 11L79 35Z" fill="'+a+'"/>';
art+=ellipse(50,43,32,29,c)+ellipse(50,52,27,15,ink)+ellipse(50,47,23,7,'#739dc5')+ellipse(39,29,id===4?7:3,id===4?6:4,ink)+ellipse(61,29,id===4?7:3,id===4?6:4,ink)+ellipse(50,34,4,2,a)
}
return artSVG('0 0 100 80',art,'kitArt')
}

const boards=[['全能板','适合初次试滑，标准转向与回弹。'],['刻滑板','转弯响应增强 10.5%，滞空缩短 0.025 秒。'],['平花板','回弹滞空增加 0.058 秒，转向响应降低 9%。']];
function switchBody(code,hair){
for(let frame of keyframes)frame.p=code==='woman'?frame.alternate:frame.original;
riderGeo.setDrawRange(0,hair?idxN:hairLimit);
}
const colorsGL=`
attribute float regionID;
attribute vec3 restPose;
uniform float cut;
vec3 tailored(vec3 pos){
if(regionID!=1.||cut<.5)return pos;
vec3 p=restPose/14000.-vec3(0.,.15,0.);
float waist=1.-smoothstep(.0,.29,abs(p.y-.92));
float hem=1.-smoothstep(.67,.86,p.y);
float body=1.-smoothstep(.23,.34,abs(p.z+.04));
float loft=cut==6.?.10+.032*cos((p.y-.86)*56.):cut==2.||cut==5.||cut==7.?.084:cut==4.?-.044*waist:.014;
pos.xz*=1.+loft*body;
pos.y-=smoothstep(.035,.18,pos.y)*hem*body*(cut==10.?.089:cut==4.?.075:cut==2.||cut==5.?.04:0.);
if(cut==3.||cut==4.||cut==10.)pos.y+=smoothstep(1.24,1.38,p.y)*.026;
return pos;
}
`;
const dyeGL=`
uniform vec3 coat,trouser,plate,helmetTone,visorTone,coatTrim,legTrim,deckTrim;
uniform float shellOn,visorOn,outerDye,legDye,panelDye;
vec3 recolor(vec3 z,vec3 p,float regionID){
if(regionID==4. && shellOn>.5) return min(vec3(1.),helmetTone*(.31+z.g*2.5)+z*.16);
if(regionID==5. && visorOn>.5) return min(vec3(1.),visorTone*(.26+z.g*.95)+z*z*.18);
if(regionID==1. && outerDye>.5){
if((cut==2.||cut==7.||cut==11.)&&p.x<0.&&abs(p.z+.11)<.028&&p.y<1.04&&z.g<.43)
z=vec3(.60,.65,.71);
float mark=0.;
if(cut==1.)mark=step(1.13-.22*abs(p.z),p.y);
if(cut==2.)mark=step(p.y,.91)+step(1.25,p.y);
if(cut==3.)mark=.49*step(.25,abs(p.z+.045))*step(1.,p.y);
if(cut==4.)mark=.8*step(p.y,.78);
if(cut==5.)mark=step(.24,abs(p.z+.04))*step(p.y,1.07);
if(cut==6.)mark=step(1.17,p.y);
if(cut==7.)mark=1.-step(.083,abs(p.y+.37*p.z-1.05));
if(cut==8.)mark=.42*step(1.24,p.y);
if(cut==9.)mark=1.-step(.057,abs(p.y-1.025-.46*abs(p.z+.04)));
if(cut==10.)mark=step(p.y,.82)+step(1.245,p.y);
if(cut==11.)mark=step(p.y+.55*p.z,1.);
return z*mix(coat,coatTrim,mark);
}
if(regionID==2. && legDye>.5){
float mark=legDye<4.5?0.:mod(legDye,2.)<.5?step(p.y,.32):1.-step(.045,abs(p.y-.42));
return mix(trouser,legTrim,mark)*(z.g*1.84)+.039*z;
}
if(regionID==3. && panelDye>.5){
float value=dot(z,vec3(.25,.5,.25));
float mark=panelDye<2.5?0.:step(.58,fract((p.z+.57*p.x)*2.9));
return mix(mix(plate,deckTrim,mark)*(.40+value*1.26),vec3(.93,.96,.98),smoothstep(.38,.68,value));
}
return z;
}`;
function uniformLook(id,legs=gearSets[id]?.[0].set||0,deck=0,helm=0,lensID=0){
const tone=(row,col,legacy)=>new V(...(legacy[row]||gearRGB((gearSets[row]?.[col]||gearSets[0][col]).color)));
const trim=row=>new V(...gearRGB((gearSets[row]||gearSets[0])[0].accent));
return {
helmetTone:tone(helm,3,[[1,1,1],[.98,.96,.94],[.25,.59,.84],[.9,.33,.28]]),
visorTone:tone(lensID,4,[[1,1,1],[1,.5,.075],[.055,.97,.9],[.95,.31,.85]]),
coat:tone(id,0,[[1,1,1],[1.15,.45,.13],[.19,.78,1.16],[.76,.46,1.19],[1.17,.16,.285]]),
trouser:tone(legs,1,[[1,1,1],[.18,.26,.34],[.10,.25,.48],[.23,.14,.39],[.15,.16,.22]]),
plate:tone(deck,2,[[1,1,1],[.15,.46,1.],[.96,.33,.09]]),
cut:jacketDesigns[id]?.[0]||0,coatTrim:new V(...gearRGB((jacketDesigns[id]||jacketDesigns[0])[1])),legTrim:trim(legs),deckTrim:trim(deck),
shellOn:helm,visorOn:lensID,outerDye:id,legDye:legs,panelDye:deck
}
}
function changeSuit(id,legs=id,deck=0,helm=0,lensID=0){selectedSuit=id;let un=uniformLook(id,legs,deck,helm,lensID);for(let k in un)rideMat.uniforms[k].value=un[k]}
for(let [k,v] of Object.entries(uniformLook(0)))rideMat.uniforms[k]={value:v};
const panelGL=`
varying vec4 cloth;
uniform float cut;
float stitch(float d){return 1.-smoothstep(.003,.003+max(.002,fwidth(d)),abs(d));}
vec3 seams(vec3 c){
if(abs(cloth.w-1.)>.01||cut<.5)return c;
vec3 p=cloth.xyz;
float y=p.y,u=p.z+.11+(y-1.)*.043,x=abs(u);
if(cut==6.&&y<1.17)c*=.94+.06*cos((y-.86)*56.)-.24*stitch(mod(y-.804,.112)-.056);
if(p.x>-.034||x>.22)return c;
float ink=0.;
if(cut==11.)ink=stitch(u-.56*(y-1.23))*step(1.,y);
if(cut==2.||cut==7.||cut==11.){
if(x<.153&&y>.8&&y<1.01){c*=.83;ink=max(ink,stitch(y-.978));}
if(y>.826&&y<.95)ink=max(ink,stitch(x+.38*(y-.95)-.108));
}else if(cut==5.){
if(x>.035&&x<.161&&(abs(y-.88)<.075||abs(y-1.097)<.066)){
c*=.76;ink=max(ink,stitch(abs(y-.934)<.08?y-.934:y-1.136));
}
}else{
if(y>.83&&y<1.)ink=max(ink,stitch(x+.24*(y-.97)-.121));
if(y>1.045&&y<1.19&&u>0.)ink=max(ink,stitch(u-.085));
}
return mix(c,vec3(.025,.047,.075),.82*ink);
}`;
rideMat.vertexShader=colorsGL+'varying vec4 cloth;'+rideMat.vertexShader
.replace('vec4(position,','vec4(tailored(position),')
.replace('vpos=p.xyz;','vpos=p.xyz;cloth=vec4(restPose/14000.-vec3(0.,.15,0.),regionID);');
rideMat.fragmentShader=panelGL+dyeGL+rideMat.fragmentShader.replace('vec3 z=c+','vec3 z=seams(recolor(c,cloth.xyz,floor(cloth.w+.5)))+');
rideMat.needsUpdate=true;
const followers=[],botGeos=[];
function makeBotShapes(){
for(let i of [2,4,6,11]){
let geo=new T.BufferGeometry(),frame=keyframes[i];
geo.setAttribute('regionID',regionID).setAttribute('restPose',riderGeo.attributes.restPose);geo.setAttribute('position',new T.BufferAttribute(frame.original,3));geo.setAttribute('shade',new T.BufferAttribute(frame.c,3,true));geo.setIndex(riderGeo.index);geo.setDrawRange(0,hairLimit);botGeos.push(geo)
}
}
makeBotShapes();
for(let i=0;i<5;i++){
let mat=shader(colorsGL+dyeGL+`
attribute vec3 shade; varying vec3 tint;varying float dist;varying float side;
void main(){vec4 h=modelViewMatrix*vec4(tailored(position/14000.),1.);dist=-h.z;side=abs((modelViewMatrix*vec4(0.,0.,0.,1.)).x);gl_Position=projectionMatrix*h;tint=recolor(shade,restPose/14000.-vec3(0.,.15,0.),regionID);}
`,`varying vec3 tint;varying float dist;varying float side;
void main(){
float nearFade=mix(smoothstep(2.95,4.35,dist),smoothstep(.8,1.65,dist),smoothstep(.4,.84,side));
float coverage=nearFade*(1.-smoothstep(62.,108.,dist));
if(coverage<1. && coverage<=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584)))))discard;
gl_FragColor=vec4(mix(tint,vec3(.358,.545,.76),smoothstep(24.,98.,dist)),1.);
}`,uniformLook([1,2,4,3,0][i]));
let body=new T.Mesh(botGeos[1],mat),root=new T.Group();
let dark=new T.Mesh(new T.CircleGeometry(1,16),new T.MeshBasicMaterial({color:0x1c3851,transparent:true,opacity:.31,depthWrite:false}));
dark.rotation.x=-PI/2;dark.scale.set(.29,.92,1);dark.position.y=.021;body.frustumCulled=false;root.add(body,dark);root.visible=false;scene.add(root);
followers.push({root,body,dark,mat})
}
function hideOpponents(){for(const {root} of followers)root.visible=false}
let raceTrack=[],rivals=[],ranking=1,gatePenalty=0,raceGap="";
const botNames=['阿岚','小满','山雀'];
function makeRivals(heat=0,intro=false){
let save=feel;feel=1;
raceTrack=botNames.map((name,index)=>{
let s=fresh(),track=[];
s.heat=heat;s.x=[-3.65,3.65,6.8][index];s.speed=[8.3,8.1,7.8][index];
const sample=()=>track.push({x:s.x,d:s.d,v:s.speed,f:s.fall,y:s.yaw,e:s.edge,h:s.loft+s.lipLift,p:s.pass,g:s.checked,t:s.t});
sample();
const beginner=course.grade==='初级道';
const pace=(intro?[15.1,12.8,11.5]:beginner?[16.9,15.4,13.25]:[16.9,15.68,14.15])[index],lateral=[-.84,1.14,1.95][index],phase=(heat%9)*.76+index;
let prior=0;
for(let tick=0;tick<26000&&!s.finished;tick++){
const u=blank(),goal=gates[s.checked]||{x:centerAt(TOTAL),d:TOTAL+8},dp=Math.max(6,goal.d-s.d);
let target=(index===1&&goal.carve!=null?goal.carve:goal.x)+lateral+Math.sin(s.d*.044+phase)*.82;
let a0=Math.atan2(target-s.x,dp);
let predicted=centerAt(s.d+13)+lateral;
let blend=clamp((dp-13)/30)*[.22,.49,.61][index];
let targetYaw=mix(a0,Math.atan2(predicted-s.x,13),blend);
if(course.ridge){
const lead=clamp(s.speed*1.04,9,19),q=s.d+lead;
const half=halfAt(q),space=half-2.55;
const desired=clamp(s.x+Math.tan(targetYaw)*lead-centerAt(q),-space,space);
const tangent=(centerAt(q+4)-centerAt(q-4))/8;
targetYaw=Math.atan2(centerAt(q)+desired-s.x+4*tangent,lead+1.6);
if(half<10&&abs(s.yaw-targetYaw)>.22&&s.speed>14)u.y=1
}
for(const f of features){
const dist=f.d-s.d;
if(dist<1||dist>27||f.kind!=='pad'&&f.kind!=='tree')continue;
const projected=s.x+Math.tan(targetYaw)*dist;
const obstacle=f.trunks?closestTree(f,projected):f.x;
const side=sg(target-obstacle||1);
if(abs(projected-obstacle)<(f.trunks?1.85:2.9))targetYaw=Math.atan2(obstacle+side*(f.trunks?2.35:3.6)-s.x,dist)
}
u.x=clamp((targetYaw-s.yaw)*4.1,-.86,.86);u.edge=abs(u.x)>.1&&(!s.ice||abs(u.x)<.4);
if(s.impact){u.x=0;u.edge=false}
if(s.speed>pace&&!s.boost&&!s.burst)s.speed=Math.max(pace,s.speed-.026);
u.boost=s.energy>=100&&Math.abs(s.yaw)<.22&&dp>17+2*Math.sin(phase)&&index!==2;
if(index===2)u.boost=s.energy>=100&&dp>24&&s.checked%(beginner?3:2)===0;
if(intro&&index!==0&&s.checked%3!==index)u.boost=false;
if(!u.y)u.y=s.speed<pace-.3&&abs(u.x)<.25?-1:0;
step(s,u);
if((tick+1)%6===0||s.finished)sample();
}
return {track,name,time:s.t,pass:s.pass,final:s.t+missPenalty(s)}
});
feel=save;
}
function getBots(time){
return raceTrack.map((bot,i)=>{
const last=bot.track.length-1,j=time>=bot.time?last:clamp(Math.floor(time*20),0,last-1);
const a=bot.track[j],b=bot.track[Math.min(j+1,last)],q=a===b?0:clamp((time-a.t)/(b.t-a.t));
return {idBot:i+1,fall:a.f,air:mix(a.h,b.h,q),speed:mix(a.v,b.v,q),x:mix(a.x,b.x,q),d:mix(a.d,b.d,q),y:mix(a.y,b.y,q),e:mix(a.e,b.e,q),pass:a.p,checked:a.g,t:bot.time,name:bot.name,done:time>=bot.time,final:bot.final,suit:[1,2,4][i]}
})
}
function missPenalty(rider){return Math.max(0,rider.checked-rider.pass)*1.5}
function roadPosition(s,others){
let rank=1,finished=0,ahead=Infinity,behind=Infinity;
for(const op of others){
if(op.out)continue;
if(op.done){
if(!s.finished||op.t<s.t){rank++;finished++}
continue
}
const delta=op.d-s.d;
if(delta>0){rank++;ahead=Math.min(ahead,delta)}
else behind=Math.min(behind,-delta);
}
const gap=Number.isFinite(ahead)?ahead:behind;
let label=finished?finished+' 人已冲线':'';
if(!finished&&Number.isFinite(gap)){
const distance=gap<1?'不足 1 m':Math.round(gap)+' m';
label=(Number.isFinite(ahead)?'距前一名 ':gap?'领先 ':'')+(gap?distance:'并排');
}
return {rank,label}
}
function raceResults(s,others){
const penalty=missPenalty(s),me={name:'你',time:s.t,penalty,final:s.t+penalty,player:true};
const rows=[me,...others.map(op=>({name:op.name,suit:op.suit,time:op.t,penalty:op.final-op.t,final:op.final}))];
const lineRank=1+others.filter(op=>op.t<s.t).length;
rows.sort((a,b)=>a.final-b.final||a.time-b.time);
for(let i=0;i<rows.length;i++){
const a=rows[i],before=rows[i-1];
a.rank=before&&Math.abs(a.final-before.final)<1e-8?before.rank:i+1
}
return {lineRank,rank:me.rank,rows,penalty,total:me.final}
}
function liveRaceText(){
const squad=matchType==='lan'&&multi.room?.team?teamName(multi.room.players.find(p=>p.id===multi.room.me).team)+'　':'';
return squad+'第 '+ranking+' / '+(rivals.length+1)+' 名　'+raceGap+'　罚时 +'+gatePenalty.toFixed(1)+' s'
}
function moveRivals(s){
if(matchType!=='race'&&matchType!=='lan'){hideOpponents();return}
if(matchType==='race')rivals=getBots(s.t);
const position=roadPosition(s,rivals);
ranking=position.rank;raceGap=position.label;
gatePenalty=missPenalty(s);
for(let i=0;i<followers.length;i++){
let op=rivals[i],{root,body,mat,dark}=followers[i];
if(!op||op.out){root.visible=false;continue}
let close=Math.hypot(s.x-op.x,s.d-op.d);
root.visible=!op.done&&op.d-s.d>-6&&op.d-s.d<105&&close>.65;
if(!root.visible)continue;
const lookKey=op.id||op.suit;
if(body.userData.suit!==lookKey){body.userData.suit=lookKey;body.scale.x=op.lead||1;let un=uniformLook(op.suit,op.legs,op.board,op.helm,op.lens);for(let k in un)mat.uniforms[k].value=un[k]}
root.position.set(op.x,heightAt(op.d)+.014+(op.air||0),-op.d);
body.position.set(0,0,0);body.rotation.x=0;
root.rotation.x=Math.atan(slopeAt(op.d));body.rotation.order='YXZ';body.rotation.y=-op.y-(op.angle||0)-(op.slip||0);
let leanEdge=op.e*(op.lead||1),a=leanEdge>.37?0:leanEdge<-.37?2:1;
body.geometry=op.id?remotePose(op,a):botGeos[op.air>.045?3:a];
if(op.id||body.children?.length)dressExtras(body,op,body.geometry.attributes.position.array,1/14000,op.speed);
body.rotation.z=op.fall?(op.down||1)*Math.min(1,op.fall*2.5)*.9:-(op.e+(a-1)*.5*(op.lead||1))*.32;
if(op.somersault)invertBody(body,flipAngle({air:op.remaining,somersault:op.somersault,flipAt:op.flipAt}),op.y);
const lift=op.air||0;
dark.position.y=.021-lift*Math.cos(root.rotation.x);
dark.position.z=lift*Math.sin(root.rotation.x);
dark.material.opacity=.31/(1+lift*1.8);
dark.rotation.z=op.y;
}
}

const remoteGeos=new Map();
function remotePose(op,a){
const index=op.fall?16:op.air>.05?11:Math.abs(op.press)>.4?(op.press>0?13:14):op.tuck>.6?9:[2,4,6][a];
const female=op.avatar==='woman',id=index+'-'+female+'-'+op.hair;
if(!remoteGeos.has(id)){
const frame=keyframes[index],g=new T.BufferGeometry();
g.setAttribute('position',new T.BufferAttribute(female?frame.alternate:frame.original,3));
g.setAttribute('shade',new T.BufferAttribute(frame.c,3,true));g.setAttribute('regionID',regionID).setAttribute('restPose',riderGeo.attributes.restPose);
g.setIndex(riderGeo.index);g.setDrawRange(0,op.hair?idxN:hairLimit);
remoteGeos.set(id,g)
}
return remoteGeos.get(id)
}

const STORE='whitearc-save-1:'+location.pathname.replace(/index\.html$/,'');
let save={splits:{},checkpoint:0,schoolDone:false,pad:0,ribbon:0,cover:0,avatar:null,looks:{},helm:0,lensID:0,hair:0,joined:false,lead:'right',legs:0,nick:'初雪滑手',items:[],xp:0,runs:0,stars:MAPS.map(()=>0),snowTicks:0,legacyTracks:false,surfaceVersion:1,records:{},worn:0,board:0,times:{},total:0,skill:[0,0,0,0,0],audio:true,feel:1,detail:'auto',swap:false,buttons:1};
let stored=true;
try{const j=JSON.parse(localStorage.getItem(STORE)||'null');if(j&&Array.isArray(j.stars)&&j.stars.length>=3){
Object.assign(save,j);
save.legacyTracks=!!(j.legacyTracks||(j.joined&&j.stars.length===3));
save.stars=MAPS.map((_,i)=>(j.stars[i]||0)&7);
if(j.surfaceVersion===1){
for(const [key,archive] of [['times','priorTimes'],['records','priorRecords'],['splits','priorSplits']]){
for(const id of Object.keys(save[key]||{}))if(MAPS[parseInt(id,10)]?.ridge){
(save[archive]??={})[id]=save[key][id];delete save[key][id]
}
}
}
if(!j.surfaceVersion&&j.joined){
save.priorTimes={...save.times};save.priorRecords={...save.records};save.times={};save.records={}
}
}}catch(e){stored=false}
save.surfaceVersion=2;
if(typeof save.audio!=='boolean')save.audio=true;
for(const [channel,level] of [['music',4],['snowVolume',8]]){
if(!Number.isInteger(save[channel])||save[channel]<0||save[channel]>10)save[channel]=level
}
if(!Number.isInteger(save.checkpoint)||save.checkpoint<0||save.checkpoint>6)save.checkpoint=0;
if(!['man','woman'].includes(save.avatar))save.joined=false;
save.sport='snowboard';
if(save.joined&&(typeof save.nick!=='string'||!save.nick.trim()))save.nick='初雪滑手';
function createIdentity(identity){
if(save.joined||!identity||identity.sport!=='snowboard'||!['man','woman'].includes(identity.avatar))return false;
const nick=typeof identity.nick==='string'?identity.nick.trim():'';
if(!nick||nick.length>12)return false;
Object.assign(save,{joined:true,nick,avatar:identity.avatar,sport:identity.sport});
return true
}
if(!Number.isSafeInteger(save.coins)||save.coins<0)save.coins=Math.max(0,Math.floor(save.xp));
const starCount=n=>Number(!!(n&1))+Number(!!(n&2))+Number(!!(n&4)),allStars=()=>save.stars.reduce((n,s)=>n+starCount(s),0);
const levels=[[0,'未定级'],[1,'逐风'],[5,'破雪'],[15,'凌峰'],[40,'极光'],[100,'雪冠']];
for(const k of ['rankedWins','rankedRaces','xp','snowTicks'])if(!Number.isSafeInteger(save[k])||save[k]<0)save[k]=0;
if(!Array.isArray(save.rankedLog))save.rankedLog=[];
if(!Number.isSafeInteger(save.summit))save.summit=save.rankedWins;
const grade=()=>levels.filter(([n])=>Math.max(0,save.summit)>=n).pop()[1];
const teamName=id=>id===0?'冰川队':'焰峰队';
function summitChange(r){
const me=r.players.find(p=>p.id===r.me);
if(me&&r.team)return Math.sign(r.totals[me.team]-r.totals[1-me.team]);
if(!me||me.out||!me.done)return -1;
return me.rank!==1?-1:r.players.filter(p=>p.rank===1).length===1?1:0
}
function recordDuel(r,quit=false){
if(!r?.ranked||r.players.length!==(r.team?6:2))return;
const rider=r.players.find(p=>p.id===r.me),ticket=r.id+'-'+r.me+'-'+r.round;
if(!rider||save.rankedLog.includes(ticket))return;
if(quit){
if(r.phase!=='race'||r.now<r.start||rider.done)return
}else{
if(r.phase!=='complete'||!r.players.some(p=>p.done&&!p.out)||
!r.players.every(p=>p.out||p.done&&Number.isFinite(p.score)))return;
if(r.team&&(![0,1].includes(rider.team)||r.totals?.length!==2||!r.totals.every(Number.isFinite)))return
}
const delta=quit?-1:summitChange(r);
save.rankedLog=[ticket,...save.rankedLog.slice(0,63)];save.rankedRaces++;
save.summit+=delta;
if(delta>0)save.rankedWins++;
commit()
}
const xpAt=l=>(l-1)*(300+30*(l-2));
const level=(xp=save.xp)=>{let l=1;while(l<50&&xp>=xpAt(l+1))l++;return l};
if(!save.mileageXP){
const l=Math.min(50,1+Math.floor(save.xp/300));
save.xp=xpAt(l)+Math.floor((xpAt(l+1)-xpAt(l))*(save.xp%300)/300);
save.mileageXP=true
}
let runStartXP=save.xp;
const xpText=()=>level()===50?'MAX':(save.xp-xpAt(level()))+' / '+(xpAt(level()+1)-xpAt(level()))+' XP';
const xpPercent=()=>level()===50?100:(save.xp-xpAt(level()))*100/(xpAt(level()+1)-xpAt(level()));
const canRide=i=>!!MAPS[i]&&(level()>=MAPS[i].unlock||i<3&&save.legacyTracks);
const openStations=()=>stations.filter(canRide);
const firstStory=()=>openStations().find(i=>save.stars[i]!==7)??1;
const nextStation=(i,dir=1)=>{const ids=openStations();return ids[(ids.indexOf(i)+dir+ids.length)%ids.length]};
function transferFrom(id,express=false){
const source=sectorOf(id),difficulty=districts[source].indexOf(id)>>1;
for(let offset=1;offset<(express?valleys.length:districts.length);offset++){
const step=express?offset*4:offset;
const routes=districts[(source+step)%districts.length];
const open=routes.filter((n,i)=>canRide(n)&&(i>>1)<=difficulty);
if(open.length)return open.sort((a,b)=>Number(!!save.times[a+'-free-0'])-Number(!!save.times[b+'-free-0'])||routes.indexOf(b)-routes.indexOf(a))[0]
}
return express?transferFrom(id):id
}
function runDestination(s=state){return matchType==='free'&&s?.practiceIndex!=null?'clinic':matchType}
const returnLabels={free:'返回雪道图',career:'返回生涯',race:'返回单机模式',adventure:'返回单机模式',clinic:'返回教学',school:'返回主大厅'};
function nextChapter(){
const next=nextStation(mapID);
return stations.indexOf(next)>stations.indexOf(mapID)?next:null
}
const snowTime=()=>{
const s=Math.floor(save.snowTicks/120);
return [Math.floor(s/3600),Math.floor(s/60)%60,s%60].map(v=>String(v).padStart(2,'0')).join(':')
};
const odometer=()=>save.total<1000?Math.floor(save.total)+' m':(save.total/1000).toFixed(2)+' km';
let unflushedTicks=0;
function logSnow(ticks,meters){
if(!Number.isSafeInteger(ticks)||ticks<=0||!Number.isFinite(meters)||meters<0||meters>ticks*26/120+.01)return;
save.snowTicks+=ticks;save.total+=meters;
const credit=(save.remainder||0)+ticks*2.1/120+meters*.21;
save.xp+=Math.floor(credit);save.remainder=credit%1;
unflushedTicks+=ticks;if(unflushedTicks>=1200)commit()
}
function recordRoomSnow(r){
const s=r.self,id=r.id+'-'+r.me+'-'+r.round,old=save.meterRound;
const prev=old?.id===id?old:{ticks:0,meters:0};
if(!(s?.snowTicks>prev.ticks)||!Number.isFinite(s.snowMeters)||s.snowTicks>36000)return;
save.meterRound={id,ticks:s.snowTicks,meters:s.snowMeters};
logSnow(s.snowTicks-prev.ticks,s.snowMeters-prev.meters)
}
const snowWeek=(now=Date.now())=>Math.floor((now+8*3600000-4*86400000)/604800000);
const weekSeed=w=>Math.imul(w^0x7650a31,2654435761)>>>0;
const byAdventure=(a,b)=>b.d-a.d||b.bends-a.bends||b.air-a.air;
function weeklyResults(w){
const board=save.snowWeek;
return board?.week===w?board:{week:w,guests:[]}
}
function weeklyEntry(w,entry,own=false){
const board=weeklyResults(w);
if(board.week<(save.snowWeek?.week||0))return;
if(own){
if(!board.best||byAdventure(entry,board.best)<0)board.best=entry
}else{
const entries=board.guests.concat(entry).sort(byAdventure);
board.guests=entries.filter((a,i)=>entries.findIndex(b=>b.name===a.name)===i).slice(0,20)
}
save.snowWeek=board
}
function readChallenge(hash,w){
if(!hash.startsWith('#snow=')||hash.length>480)return;
try{
const [week,name,d,bends,air]=JSON.parse(decodeURIComponent(hash.slice(6)));
if(w===week&&typeof name==='string'&&name.trim()&&name.length<=12&&
[d,bends,air].every(n=>Number.isSafeInteger(n)&&n>=0&&n<=1e8)&&
bends<=3*(1+Math.floor(d/sector))+Number(d>=sector+260)&&air<=d+1)
return {name,d,bends,air}
}catch{}
}
const prizeCodes=['board-4','ribbon-5','cover-3','board-7'];
const logOrder=[23,1,0,2,3,4,5,6, 7,8,9,10,11,12,13,14, 15,16,17,18,19,20,21,22];
const trailPrizes=[[4,'board-6'],[10,'helm-8'],[18,'board-12'],[24,'board-14']];
function fieldMask(){
const stamps=save.stamps||0;
return ((save.discoveries||0)|((stamps&7)<<8)|((stamps&8)>>3))&0xffffff
}
function fieldBook(index=0){
const bits=fieldMask(),entries=logOrder.map(id=>({id,name:logLabels[id],own:!!(bits&surveyBit(id))}));
const total=entries.filter(a=>a.own).length,next=trailPrizes.find(([n])=>total<n);
const grant=next?getPiece(...next[1].split('-')):null;
return {total,cards:entries.slice(index*8,index*8+8),prize:next?'再发现 '+(next[0]-total)+' 处　·　'+grant.name+grant.type:'全图鉴收集完成'}
}
function saveDiscoveries(s){
save.owned??=[];
const old=fieldMask(),bits=old|s.seen;
save.discoveries=bits;
const additions=logOrder.filter(i=>((bits^old)&surveyBit(i)));
const number=logOrder.filter(i=>bits&surveyBit(i)).length;
const earned=[];
for(const [n,code] of trailPrizes){
if(number>=n&&!save.owned.includes(code)){save.owned.push(code);earned.push(code)}
}
return {additions,earned}
}
function resultChase(result){
const gap=result.score-result.old;
if(!result.old)return '首次留下雪迹';
return gap>0?'新纪录　+'+distanceText(gap):'再滑 '+distanceText(1-gap)+' 破纪录'
}
function discoveryText(result){
const {earned,additions}=result;
const prize=earned[0]||prizeCodes.find((_,i)=>result.won&(1<<i));
if(prize)return '获得　'+getPiece(...prize.split('-')).name;
if(!additions.length)return '';
return '新发现　'+logLabels[additions[0]]+(additions.length>1?' 等 '+additions.length+' 项':'')
}
function awardJourney(s){
const won=s.souvenirs&~(save.stamps||0);
save.stamps=(save.stamps||0)|s.souvenirs;
save.owned??=[];
prizeCodes.forEach((code,i)=>{if(won&(1<<i)&&!save.owned.includes(code))save.owned.push(code)});
return won
}
let adventureChoice={};

function flushSnow(){
if(matchType==='adventure'&&typeof state!=='undefined'&&state.hearts!=null&&state.week==null&&state.d>(save.bestAdventure||0)){
save.bestAdventure=Math.floor(state.d);commit()
}else if(unflushedTicks)commit()
}
function commit(){try{localStorage.setItem(STORE,JSON.stringify(save));unflushedTicks=0;stored=true}catch(e){stored=false}}
function objectives(s){
let o=[s.pass,s.turns,({air:s.cleanAir||0,time:s.t,arc:Math.floor(s.bestArc),flip:s.flips,woods:s.woods,powder:Math.floor(s.powderLine),ramp:s.rampLands,box:s.boxes,rail:s.rails,spin:s.maxSpin,combo:s.butterAir,grab:s.grabs})[goalType(mapID)]];
return o.map((a,i)=>({name:course.goals[i],done:i===2&&goalType(mapID)==='time'?s.finished&&a<=course.req[i]:a>=course.req[i],value:a,req:course.req[i]}))
}
let settled=null,lesson=0,lessonEnd=0,lessonPhase=0;
const lessons=['减速','出发','走刃','换刃','平花','起跳','冲刺'];
function trainingStep(s){
if(matchType!=='school')return;
let counters=[Number(s.stop),Number(s.speed>3),s.arc,s.turns,s.flips,s.cleanAir||0,s.boosts];
let ok=counters.map((v,i)=>v>(i<2?0:lessonPhase));
if(lesson<lessons.length&&ok[lesson]&&!s.fall){
const firstClear=!save.schoolDone;
if(firstClear){
save.checkpoint=(lesson+1)%lessons.length;
if(!save.checkpoint){save.schoolDone=true;s.firstLessonClear=true}
commit()
}
note(s,lessons[lesson]+'通过',lesson===lessons.length-1?'准备挑战首场竞速':'下一项 · '+lessons[lesson+1],1.25);
lesson++;lessonPhase=counters[lesson]||0;lessonEnd=s.t;
s.lessonsWon=(s.lessonsWon||0)+1;
if(lesson===6&&s.energy<75)gain(s,75-s.energy);
pulse(720,.16,.05,1020);if(lesson===lessons.length){s.finished=true;bank(s)}
}
}
function settle(s,official=null){
if(settled)return settled;
if(matchType==='adventure'){
const score=Math.floor(s.d),old=s.previousBest??(save.bestAdventure||0),coins=Math.floor(score/100)*8+s.bends*2+s.triples*12+s.foxWins*15+s.clears*15+s.goldPass*12+s.eventWins*25+(s.travelBonus||0);
if(s.week!=null)weeklyEntry(s.week,{name:save.nick,d:score,bends:s.bends,air:s.cleanAir||0},true);
else save.bestAdventure=Math.max(save.bestAdventure||0,old,score);
const discoveries=saveDiscoveries(s),won=awardJourney(s);
save.coins+=coins;save.runs++;
commit();return settled={score,old,coins,won,...discoveries,xp:save.xp-runStartXP}
}
const key=mapID+'-'+matchType+'-'+startID;
let score=s.points+s.chain,old=save.records[key]||0,prev=save.stars[mapID],earned=0;
save.records[key]=Math.max(score,old);
const result=matchType==='race'?raceResults(s,rivals):official;
let actual=result?result.total:s.t+(matchType==='lan'?gatePenalty:0);
let bestT=save.times[key]||1e9;save.times[key]=Math.min(actual,bestT);
const goals=objectives(s);
if(matchType==='career'){
let mask=goals.reduce((v,g,i)=>v|(g.done?(1<<i):0),0);save.stars[mapID]|=mask;earned=starCount(save.stars[mapID])-starCount(prev)
}
if(matchType==='race'&&s.splits?.length===gates.length&&actual<bestT)save.splits[mapID]=s.splits;
let coins=(matchType==='school'?lesson===lessons.length?(s.firstLessonClear?200:120):Math.min(40,(s.lessonsWon||0)*10):startID?40:100)+earned*100+(result?.rank===1?60:0);
const xp=save.xp-runStartXP;save.coins+=coins;
if(matchType!=='school'||lesson===lessons.length)save.runs++;
[s.arc,s.turns,s.flips,s.cleanAir||0,s.pass].forEach((n,i)=>save.skill[i]+=n);
commit();return settled={xp,coins,earned,goals,old,bestT,score,actual,result}
}

function finishRace(s,room){
if(!room){
const r=settled.result;
return {...r,complete:true,done:true,miss:s.checked-s.pass,rows:r.rows.map(a=>({
...a,done:true,suit:a.player?save.worn:a.suit,lens:a.player?save.lensID:0,name:a.player?save.nick:a.name
}))}
}
const complete=room.phase==='complete';
const rows=room.players.map(p=>({
team:p.team,racePoints:p.racePoints,name:p.nick,player:p.id===room.me,suit:p.suit,lens:p.lens,done:p.done,out:p.out,
rank:complete?Number(p.rank)||null:null,lineRank:Number(p.line)||null,d:p.d,miss:p.checked-p.pass,
time:p.tick/120,penalty:(p.checked-p.pass)*1.5,final:p.done?p.score/120:Infinity
})).sort((a,b)=>a.final-b.final||(a.done?a.time-b.time:Number(a.out)-Number(b.out)||b.d-a.d));
const me=rows.find(a=>a.player);
return {...me,total:me.final,complete,rows}
}
function finishGap(r){
if(!r.complete)return r.rows.filter(a=>a.done).length+' / '+r.rows.length+' 人冲线';
if(!r.done)return '';
const best=r.rows[0].final,next=r.rows[1];
if(r.rank===1&&next?.rank===1)return '并列冠军';
if(r.rank===1&&!next?.done)return '冠军';
const diff=r.rank===1?next.final-best:r.total-best;
return (r.rank===1?'领先 ':'距冠军 ')+(diff<.01?'不足 0.01':diff.toFixed(2))+' 秒'
}
function finishRows(r){
const labels=['名次','滑手','冲线用时','罚时','总成绩'];
return '<div class="finishList" role="table" aria-label="竞速成绩" style="--entries:'+r.rows.length+'">'+
'<div class="finishColumns" role="row">'+labels.map(k=>'<span role="columnheader">'+k+'</span>').join('')+'</div>'+
r.rows.map((a,i)=>{
const rank=a.rank||'–';
return '<div class="finishEntry'+(a.player?' mine':'')+'" role="row" style="--order:'+i+'">'+
'<b role="cell" data-rank="'+rank+'">'+rank+'</b>'+
'<div role="cell" class="finishName">'+(a.team==null?helmetArt(a.suit,a.lens):'<b style="color:'+teamTint(a.team)+'">'+teamName(a.team)[0]+(a.racePoints==null?'':' '+a.racePoints)+'</b>')+'<span>'+safeName(a.name)+'</span>'+(a.player?'<small>你</small>':'')+'</div>'+
(a.done?'<span role="cell">'+strtime(a.time)+'</span><span role="cell" class="timePenalty">+'+a.penalty.toFixed(1)+'</span><strong role="cell">'+strtime(a.final)+'</strong>':
'<span role="cell" aria-colspan="3" class="finishPending">'+(a.out?'未完赛':'滑行中…')+'</span>')+'</div>'
}).join('')+'</div>'
}
function finishStats(s){
const values=[['技巧与旗门',(s.points+s.chain).toLocaleString('en-US')],['通过旗门',s.pass+' / '+(gates.length-gateOffset)],['最高连门','×'+s.bestStreak],
['干净换刃',s.turns],['最长刻滑',s.bestArc.toFixed(1)+' m'],s.carveGates?['紫门提速',s.carveGates]:['出弯回弹',s.bonus],
['花式完成',s.tricks],['花式金门',s.goldCount],['冲刺次数',s.boosts],
['最高时速',(s.peak*3.6).toFixed(1)+' km/h'],['摔倒次数',s.fails],['滑行距离',Math.round(s.snowMeters)+' m']];
if(matchType==='adventure')values.splice(1,2,['飞行穿环',s.rings],['雪狐领跑',s.foxWins],['飞越断崖',s.clears],['黄金捷径',s.goldPass],['山谷奇遇',s.eventWins+s.sightWins],['手动压刃',s.manualBends],['穿过林场',s.forestRuns]);
if(s.chases)values.push(['连门追击',s.chases]);
if(s.jumps)values.push(['跳台落稳',s.rampLands+' / '+s.jumps]);
if(s.contacts||s.savedHits)values.push(['滑手接触',s.contacts],['碰撞救回',s.savedHits]);
if(matchType==='race'||matchType==='lan')values.push(['回弹连冲',s.links],['借风超越',s.windPasses+' / '+s.slings],['落地加速',s.pumps],['花式提速',s.styleCount]);
return '<div class="finishMetrics">'+values.map(([n,v])=>'<div>'+n+'<b>'+safeName(v)+'</b></div>').join('')+'</div>'
}
let hitElapsed=0;
function showLastHit(s){
hitElapsed=0;
ui('hitStatus','♡ ♡ ♡　冒险结束');
ui('hitReason',s.why);
ui('hitAdvice',s.advice);
clearKeys();mode='lastHit';heads()
}
function finishSolo(s){
const story=matchType==='career',school=matchType==='school',z=settled;
if(matchType==='adventure'){
const weekly=s.week!=null;
const won=z.won?prizeCodes.filter((_,i)=>z.won&(1<<i)).map(code=>getPiece(...code.split('-')).name).join(' / '):'';
ui('finishCourse',journeyZone(s.d));ui('resultLabel','冒险纪录');ui('finishMode',weekly?'每周挑战':'雪道冒险');
ui('finishTitle',s.why||'本次冒险');ui('finishTime',distanceText(z.score));
ui('finishDelta',(weekly?'本周最佳 ':'历史最佳 ')+distanceText(Math.max(z.old,z.score)));
const result=resultChase(z);
ui('finishLine',result+'　·　'+(won?'获得 '+won:discoveryText(z)||strtime(s.t)));
$('finishPlace').innerHTML='<span class="finishWord">WILD<br>RUN</span>';
$('resultView').innerHTML='<div class="finishGoals"><div><span>弧门 / 落稳</span><b>'+s.bends+' / '+(s.cleanAir||0)+'</b></div><div><span>新增图鉴</span><b>'+z.additions.length+' 项</b></div><div><span>成功脱险</span><b>'+s.escapes+' 次</b></div></div>';
return
}
const title=story?'生涯挑战':school?'新手课程':'自由滑行';
let items,headline,delta;
if(story){
headline='挑战完成';delta=z.earned?'新获 '+z.earned+' 颗星':'本站 '+starCount(save.stars[mapID])+' / 3 星';
items=z.goals.map(g=>[g.name,g.done?'★ 已达成':'☆ 未达成',g.done])
}else if(school){
headline=lesson===lessons.length?'课程通过':'继续练习';delta=lesson+' / '+lessons.length+' 项';
items=[['已学动作',lesson+' 项'],['下一步',lessons[lesson]||'首场竞速'],['技巧得分',z.score]]
}else{
if(!startID)s.transfer=transferFrom(mapID,contact(s)>0);
headline='顺利抵达';delta=z.old&&z.score>z.old?'个人新高':SECTIONS[3];
items=[['技巧与旗门',z.score.toLocaleString('en-US')+' 分',true],s.transfer!=null?['换乘 · '+ranges[sectorOf(s.transfer)],MAPS[s.transfer].name]:['本项最高',Math.max(z.score,z.old).toLocaleString('en-US')+' 分'],['最快用时',strtime(Math.min(z.actual,z.bestT))]]
}
ui('resultLabel',story?'章节目标':school?'训练进度':'滑行成绩');
ui('finishMode',title);ui('finishTitle',headline);ui('finishTime',strtime(s.t));ui('finishDelta',delta);
ui('finishLine',school?(s.firstLessonClear?'首次通关　共获 200 雪币':lesson===lessons.length?'已掌握全部基础动作':'已学动作将从下一项继续'):'通过 '+s.pass+' 道旗门　·　干净换刃 '+s.turns+' 次');
$('finishPlace').innerHTML='<span class="finishWord">'+(school?'SKILL':story?'STORY':'FREE')+'<br>'+(school?'LAB':story?'RUN':'RIDE')+'</span>';
$('resultView').innerHTML='<div class="finishGoals">'+items.map(([n,v,ok])=>'<div'+(ok?' class="met"':'')+'><span>'+n+'</span><b>'+v+'</b></div>').join('')+'</div>'
}
function selectFinishTab(details){
$('resultTab').setAttribute('aria-pressed',String(!details));$('detailTab').setAttribute('aria-pressed',String(details));
vis('resultView',!details);vis('detailView',details)
}
function showFinish(s,room=null,updating=false){
const race=(room||matchType==='race')?finishRace(s,room):null;
const complete=!race||race.complete,awarded=complete&&(!race||race.done);
const screen=$('finishScreen');
screen.classList.toggle('hitResult',matchType==='adventure'&&!!s.why);
screen.classList.toggle('officialTime',!!race&&awarded);
if(!updating){
selectFinishTab(false);vis('finishError',false);
screen.dataset.course=mapID;
drawFinishArt();
}
ui('finishCourse',course.name);
if(race){
const r=race,place=r.rank,ordinal=['','ST','ND','RD'][place]||'TH';
ui('finishMode',room?room.ranked?(room.team?'团队排位':'个人排位')+' · 雪峰分 '+save.summit:'真人联机':'电脑竞速');
ui('resultLabel',complete?'竞速排名':'冲线进度');
ui('finishTitle',!r.done?'未完赛':!complete?'已冲线 · 暂计用时':'最终第 '+place+' 名');
$('finishPlace').innerHTML=place?'<div class="placeNumber p'+place+'"><b>'+place+'</b><i>'+ordinal+'</i></div>':
'<span class="finishWord">'+(r.done?'FINISH':'DNF')+'</span>';
ui('finishTime',r.done?strtime(r.total):'—');
const personal=!room&&settled.bestT<1e8&&r.total<settled.bestT;
ui('finishDelta',personal?'个人纪录 −'+(settled.bestT-r.total).toFixed(2)+' s':finishGap(r));
$('finishLine').innerHTML=r.done?((r.lineRank?'冲线第 <b>'+r.lineRank+'</b> 名　·　':'')+(r.miss?'漏 '+r.miss+' 门　罚时 <b>+'+r.penalty.toFixed(1)+' 秒</b>':'全部过门　零罚时')):'本局未计入成绩';
if(room?.ranked&&complete){
const valid=room.players.some(p=>p.done&&!p.out);
const delta=valid?summitChange(room):0;
if(room.team)ui('finishTitle',teamName(r.team)+' · '+(room.totals[r.team]>room.totals[1-r.team]?'获胜':room.totals[0]===room.totals[1]?'平局':'惜败'));
ui('finishDelta',valid?'雪峰分 '+(delta>0?'+':'')+delta+'　·　'+grade():'全员未完赛 · 不计分');
if(room.team)ui('finishLine','冰川队　'+room.totals[0]+'　∶　'+room.totals[1]+'　焰峰队')
}
$('resultView').innerHTML=finishRows(r);
screen.classList.toggle('fullGrid',r.rows.length>4)
}else{screen.classList.remove('fullGrid');finishSolo(s)}
$('detailView').innerHTML=finishStats(s);
const xp=awarded?settled.xp:0,progress=level()===50?100:xpPercent();
const previousLevel=level(save.xp-xp);
const opened=stations.filter(i=>canRide(i)&&MAPS[i].unlock>previousLevel&&!(i<3&&save.legacyTracks));
if(!room&&matchType==='race'&&s.introRace&&opened.length)s.nextTrack=opened[0];
const earned=opened.length?'解锁 '+MAPS[opened[0]].name+(opened.length>1?' 等 '+opened.length+' 条':'')+' · ':level()>previousLevel?'升级 · ':'';
$('finishProgress').innerHTML=awarded?
'<div class="xpLabel"><strong>LV.'+level()+'</strong> '+grade()+'<b>'+earned+'+'+xp+' XP　+'+(settled.coins||0)+' 雪币</b></div>'+
'<div class="finishTrack"><i style="width:'+progress+'%"></i></div><span>'+(stored?(level()===50?'MAX':xpText()):'未能保存进度')+'</span>':
'<div class="finishWait">'+(complete?'本局未获得经验':'等待其余滑手冲线')+'</div>';
const next=$('finishNext'),back=$('finishBack');
back.querySelector('span').textContent=room?'退出房间':returnLabels[runDestination(s)];
back.onclick=room?()=>exitRoom():()=>leaveRun();
vis('finishReplay',!room&&clip.length>6);
$('finishReplay').onclick=watch;
next.disabled=!!room&&(!complete||!room.ranked&&!isHost(room));
next.querySelector('span').textContent=matchType==='adventure'?'再来一局':room?(!complete?'等待结算':room.ranked?'返回联机竞技':isHost(room)?'回到房间':'等待房主返回'):matchType==='career'?(nextChapter()===null?'再战本关':'下一站'):matchType==='school'?(lesson===lessons.length?'首场竞速':'继续练习'):s.nextTrack!=null?'挑战新道':s.transfer!=null?'跨区接滑':'再滑一趟';
next.onclick=room?room.ranked?()=>exitRoom():()=>roomAction('again'):resume;
$('resultTab').onclick=()=>selectFinishTab(false);$('detailTab').onclick=()=>selectFinishTab(true)
}

let finishOutfit='';
function drawFinishArt(){
const outfit=JSON.stringify([save.avatar,save.lead,...Object.values(savedLook(save))]);
if(finishOutfit===outfit)return;
const art=$('finishRider'),size=smallDevice?740:1080;
const frame=keyframes[12],geo=new T.BufferGeometry();
const portraitStage=new T.Scene(),camera=new T.PerspectiveCamera(42,1,.04,8);
const mat=rideMat.clone();
const rt=new T.WebGLRenderTarget(size,size,{samples:smallDevice?0:4});
const old=renderer.getRenderTarget(),color=renderer.getClearColor(new T.Color()),alpha=renderer.getClearAlpha();
try{
geo.setAttribute('position',new T.BufferAttribute(Float32Array.from(frame.p,x=>x/14000),3));
geo.setAttribute('shade',new T.BufferAttribute(frame.c,3,true));
geo.setAttribute('regionID',new T.BufferAttribute(gearBytes,1));
geo.setAttribute('restPose',new T.BufferAttribute(keyframes[4].original,3));
geo.setIndex(new T.BufferAttribute(riderGeo.index.array,1));geo.setDrawRange(0,riderGeo.drawRange.count);
mat.uniforms.lumi.value=1.13;
mat.fragmentShader=mat.fragmentShader.replace('gl_FragColor=vec4(z,1.);',`
z=mix(z,z*vec3(.88,.97,1.07),.58);
z+=vec3(.15,.36,.54)*pow(rim,.7)*(.46+.54*abs(n.y));
gl_FragColor=vec4(z,1.);`);
const hero=new T.Mesh(geo,mat);hero.scale.x=leadSign;portraitStage.add(hero);
dressExtras(hero,save,frame.p,1/14000,12);
const angle=leadSign===1?-2.34:-1.23;
camera.position.set(leadSign*Math.sin(angle)*2.47,.05,Math.cos(angle)*2.47);
camera.lookAt(0,.65,0);camera.rotateZ(.47);
renderer.setRenderTarget(rt);renderer.setClearColor(0,0);renderer.render(portraitStage,camera);
renderer.setRenderTarget(old);
const pixels=new Uint8Array(size*size*4);
renderer.readRenderTargetPixels(rt,0,0,size,size,pixels);
art.width=art.height=size;
art.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(pixels.buffer),size,size),0,0);
finishOutfit=outfit;
}catch(e){console.warn('未能绘制结算滑手',e)}
finally{
renderer.setRenderTarget(old);renderer.setClearColor(color,alpha);
rt.dispose();mat.dispose();geo.dispose()
}
if(!$('finishSpray').dataset.ready){
document.querySelector('.finishSky').style.backgroundImage='url("'+skyImg.image.src+'")';
finishSnow($('finishSpray'))
}
}
function finishSnow(canvas){
const c=canvas.getContext('2d'),w=canvas.width,h=canvas.height;
let seed=91;
const random=()=>((seed=1664525*seed+1013904223>>>0)/4294967296);
const gaussian=()=>random()+random()+random()+random()-2;
c.globalCompositeOperation='lighter';
for(let i=0;i<2800;i++){
const p=random(),u=gaussian(),v=gaussian(),x=p*w,y=(.81-.47*p**2+.076*u)*h;
const cloud=i<160,fleck=i>=2400;
const size=cloud?random()*94+8:random()**5*3.4+.45;
const a=cloud?.045:random()*.81;
c.save();c.translate(x,fleck?random()*h:y+v*(cloud?40:120));
c.rotate(-.08-p*.82);
if(cloud){
const grad=c.createRadialGradient(0,0,0,0,0,size);
grad.addColorStop(0,'rgba(135,204,255,'+a+')');grad.addColorStop(1,'rgba(76,166,255,0)');
c.scale(2.3,.63);c.fillStyle=grad;c.fillRect(-size,-size,2*size,2*size);
}else{
c.fillStyle='rgba(199,238,255,'+a+')';
c.beginPath();c.ellipse(0,0,size*(random()*2+1),size*.65,0,0,Math.PI*2);c.fill()
}
c.restore()
}
canvas.dataset.ready='true'
}

const drills=[
{tab:'刻滑',title:'连续换刃',end:3.55,
icon:'M8 28C30 22 1 13 23 4M15 28C37 22 8 13 30 4M3 8l5-4m-5 9 5-4',
steps:[[0,'left'],[1.22,'switchR'],[2.51,'release']],
input:t=>({x:t<1.22?-1:t<2.51?1:0,edge:t<2.51})},
{tab:'冲刺',title:'蓄能冲刺',end:3.9,
icon:'M18 3 7 18h9l-3 11 13-17h-9zM3 9h5M2 13h3m18 8h5m-8 4h5',
steps:[[0,'charge'],[0.88,'right'],[2,'boost']],
input:t=>({edge:t<1.91,x:t>=.88&&t<1.91?1:0,boost:t>=2&&t<2.05})},
{tab:'控速',title:'搓雪刹停',end:4.25,
icon:'M3 20l24 4c1 0 2-1 2-2M5 16l22 4M4 8l9 5M14 5l5 8m5-5-1 6M2 25h8',
steps:[[0,'skidL'],[0.93,'brake'],[2.94,'start']],
input:t=>({x:t<.93?-1:0,y:t<.93?0:t<2.94?1:-1})},
{tab:'平花',title:'平花压转',end:2.52,
icon:'M6 23 23 7q5-4 6 1L12 25q-6 5-6-2ZM4 16a12 12 0 0 1 12-12m-4-3 4 3-4 4m16 9a12 12 0 0 1-12 11m4-4-4 4 4 3',
steps:[[0,'nose'],[0.4,'pivot'],[1.56,'letGo']],
input:t=>({load:t<1.56?.72:0,x:t>=.4&&t<1.56?1:0})},
{tab:'起跳',title:'蓄力起跳',end:2.85,
icon:'M2 24q9 1 15-8v10H2m19 0h9M10 14 23 4m-8 0h8v8m-5 4 8-6',
steps:[[0,'tail'],[0.72,'ollie'],[1.4,'pop']],
input:t=>({load:t<.72?-.72:0,jump:t>=.72&&t<1.4})},
{tab:'转体',title:'空中转体 360°',end:2.32,
icon:'M6 12a12 8 0 1 0 5-3M5 6l1 6 6-1M16 3v11m-4-7 4-4 4 4M11 28h10',
steps:[[0,'spin'],[0.87,'grab'],[1.44,'ungrab']],
input:t=>({jump:t<.87,spin:t<.87?1:0,grab:t>=.87&&t<1.44})},
{tab:'防摔',title:'化解卡刃',end:3.05,
icon:'M16 3 4 7v8q0 9 12 14 12-5 12-14V7ZM10 15l4 5 8-9',
steps:[[0,'skidL'],[0.82,'center'],[1.63,'right']],
input:t=>({x:t<.82?-1:t<1.63?0:1,edge:t>=1.63})},
{tab:'镜头',title:'切换视角',end:5.4,
icon:'M3 10h6l3-5h8l3 5h6v16H3ZM21 17a5 5 0 1 1-10 0 5 5 0 1 1 10 0',
steps:[[0,'follow'],[1.8,'camera'],[3.6,'againCam']],
input:t=>({x:Math.sin(t*2.5)*.78,edge:true})},
{tab:'跳台',title:'跳台转体 360°',end:4.65,
icon:'M2 24h6q9 0 13-13v13z M11 13Q17 1 28 9m-1-5 1 5-5 1',
steps:[[0,'aim'],[1.15,'kicker'],[2.7,'releaseJump']],
input:t=>({jump:t>=1.15&&t<2.7,spin:t>=1.15&&t<2.7?1:0})},
{tab:'空翻',title:'大跳台后空翻',end:5.05,
icon:'M26 12a11 11 0 1 0 0 8m0-15v8h-8 M9 19l8-9m-4 10 6-3-2-5m4-5 2 1',
steps:[[0,'aim'],[1.1,'flip'],[2.78,'releaseJump']],
input:t=>({jump:t>=1.1&&t<2.78,invert:t>=1.1&&t<2.78?1:0})}
];
function demoClip(index){
const drill=drills[index],s=fresh(),samples=[];
s.d=5;s.x=centerAt(5)+(index===0?4:index===1?-4:0);
if(index>=8){s.d=s.x=0;s.speed=14}
if(index===1)s.energy=82; // Show the last stretch of charging and a complete boost trigger.
for(let frame=0;frame<Math.round(drill.end/DT);frame++){
step(s,{...blank(),...drill.input(frame*DT)});
if(frame%2===0)samples.push({...s})
}
return samples
}

let practiceDrill=null;
function checkPractice(s,u){
const p=practiceDrill;
if(s.fall){p.skid=p.neutral=p.skidded=p.stopped=p.retryUntil=0;return}
const landed=(s.cleanAir||0)>(p.lands||0);
p.lands=s.cleanAir||0;
if(p.index===2&&!u.edge&&abs(s.slip)>.33&&s.low<.1)p.skidded=true;
if(p.index===6){
if(!u.edge&&abs(s.slip)>.33&&s.low<.1){p.skid=sg(s.slip);p.neutral=0}
if(p.skid&&!u.edge&&abs(u.x)<.15&&abs(s.slip)<.15)p.neutral=p.skid;
}
let passed=false;
switch(p.index){
case 0:passed=s.bonus>0;break;
case 1:passed=s.boosts>0;break;
case 2:if(s.stop&&p.skidded)p.stopped=true;passed=p.stopped&&!s.stop&&u.y<-.3;break;
case 3:passed=s.flips>(p.flips||0);p.flips=s.flips;break;
case 4:passed=landed&&s.chargeType<0;break;
case 5:passed=landed&&s.d-s.cleanAt<.3&&abs(s.yawSpin-s.spinStart)>1.5*PI;break;
case 6:passed=p.neutral*s.edge<-.57&&abs(s.slip)<.14;break;
case 7:passed=lens!==p.lens;break;
case 8:passed=landed&&s.takeoff>.05&&abs(s.yawSpin-s.spinStart)>1.5*PI;break;
case 9:passed=landed&&s.takeoff>1.4&&s.somersault>0;break
}
if(!passed&&[4,5,8,9].includes(p.index)&&s.airs>(p.airs||0)){
const angle=Math.round(abs(s.yawSpin-s.spinStart)/PI)*180;
p.retry=u.grab?'落地前先松开抓板':p.index===9?'按住后空翻，离台后再松':p.index===4?'先压板尾，再蓄力起跳':
angle<360?'只转了 '+angle+'°，再试一次':'方向回中，稳稳落地';
p.retryUntil=s.t+1.15
}
p.airs=s.airs;
if(passed){
s.drillWon=p.index;s.wonAt=s.t;practiceDrill=null;note(s,drills[p.index].title+'完成',p.index>=8?'准备下一次试跳':'继续自由滑行',1.9);pulse(720,.16,.05,1020)
}
}

const cues={
left:['刃 ←','按住刃，左推约 1 秒','Shift A','一起按住约 1 秒'],
right:['刃 →','按住刃，右推摇杆','Shift D','一起按住向右刻滑'],
switchR:['刃 →','刃不松，换到右侧','Shift D','按住 Shift，改按 D'],
switchL:['刃 ←','刃不松，换到左侧','Shift A','按住 Shift，改按 A'],
release:['刃 摇杆','同时松开，回弹出弯','Shift D','同时松开，回弹出弯'],
charge:['刃','按住蓄能','Shift'],
boost:['冲','满 100，点一下','J','满 100，按一下'],
skidL:['←','松刃，左推搓雪','A','松开 Shift，按住 A'],
brake:['↓','下拉摇杆直到停稳','S','按住直到停稳'],
start:['↑','上推摇杆重新起滑','W','按住重新起滑'],
center:['摇杆','松手回中，等板滑正','A','松开，等板滑正'],
nose:['板头','按住 0.4 秒','V'],
pivot:['板头','不松手，向右拖住','V D','保持 V，再按住 D'],
letGo:['板头','转满 180° 后松手','V D','转满 180° 后全松'],
butter:['花','点一次转 180°','K','按一次转 180°'],
waitButter:['花','等转完再做下一步','K'],
tail:['板尾','按住至少 0.4 秒','B'],
ollie:['跳','按住跳，再松板尾','空格','按住空格，再松 B'],
hold:['跳','按住蓄力 0.6 秒','空格'],
pop:['跳','松开起跳，方向回中','空格','松开起跳，松方向键'],
spin:['跳','按住右拖至 360°，蓄满松手','空格 C','按住 0.6 秒后全松'],
grab:['抓板','松跳后按住抓板','G','松开空格和 C，按 G'],
ungrab:['抓板','落地前松手','G','落地前松开 G'],
follow:['相机','跟随视角','Tab'],
camera:['相机','点一下切远景','Tab','按一下切远景'],
againCam:['相机','再点切低机位','Tab','再按切低机位'],
aim:['摇杆','回中，对准跳台','','松开方向键，对准跳台'],
kicker:['跳','按住右拖至 360°，离台再松','空格 C','同时按住直到离台'],
flip:['跳','按住下拖，保持到离台','空格 O','同时按住直到离台'],
releaseJump:['跳','离台后松手，落稳','空格','离台后全松，落稳'],
fire:['跳','现在松手起跳','空格','现在松开起跳'],
land:['','方向回中，准备落地','','松开方向键，准备落地'],
recover:['','松开按键，等滑手站稳',''],
retry:['','这次没转够，准备再试','']
};
function describeCue(id,touch=touchUI,index){
const [pad,gesture,keys,action]=cues[id];
const buttons=(touch?pad:keys).split(' ').filter(Boolean);
if(!touch&&(id==='releaseJump'||id==='fire'&&index===5))buttons.push(index===9?'O':'C');
return {id,buttons,label:touch?gesture:action||gesture}
}
function liveCoach(s){
const school=matchType==='school',p=practiceDrill;
if(!school&&!p)return null;
const show=(id,progress=0,label='')=>{
const cue=describeCue(id,touchUI,p?.index);
cue.progress=clamp(progress);if(label)cue.label=label;
return cue
};
if(s.fall||s.blocked)return show('recover');
if(s.stop)return show('start');
if(!school&&s.t<p.retryUntil&&!s.charging&&!s.foot)return show('retry',0,p.retry);
const carve=()=>{
if(s.releaseTime>0&&!school){
const release=show('release',s.releaseTime/1.18);
if(!touchUI&&s.lastArc<0)release.buttons[1]='A';
return release
}
const change=s.lastArc&&s.t-s.turnTime<4.2;
const dir=change?-s.lastArc:s.arcSide||-1;
return show(change?dir<0?'switchL':'switchR':dir<0?'left':'right',s.arcSide===dir?s.arcLen/4.4:0)
};
const charge=()=>s.energy>=100?show('boost',1):show('charge',s.energy/100,'按住蓄能  '+s.energy+' / 100');
const turn=(id,ready)=>{
if(!s.charging)return show(id);
const amount=abs(s.spin)*360,down=id==='flip';
if(!ready)return show(id,0,down?(touchUI?'向下拖过半个键，别松手':'保持空格，加按 O'):
(touchUI?(amount>360?'往回收一点':'再向右拖一点')+'  '+amount+'° / 360°':'按住空格和 C 转一圈'));
return show(id,s.charging/.6,'保持  '+(down?'后空翻':'360°')+'  ·  '+(p.index===5?'蓄满再松':'离台再松'))
};
const jump=()=>s.air?show('land'):s.charging>=.599?show('fire',1):show('hold',s.charging/.6);
if(school){
switch(lesson){
case 0:return show('brake',1-s.speed/9);
case 1:return show('start',s.speed/3);
case 2:case 3:return carve();
case 4:return s.autoTurn?show('waitButter',s.pivotT/s.pivotGoal):show('butter');
case 5:return jump();
case 6:return charge();
default:return null
}
}
switch(p.index){
case 0:return carve();
case 1:return s.energy>=87&&s.energy<100?show('right',s.energy/100,'向右刻滑蓄能  '+s.energy+' / 100'):charge();
case 2:return p.stopped?show('start',s.speed/3):p.skidded?show('brake',1-s.speed/9):show('skidL',abs(s.slip)/.33);
case 3:
if(s.autoTurn)return show('waitButter',s.pivotT/s.pivotGoal);
if(s.half)return show('letGo',1);
if(s.flipHold)return show('pivot',s.pivotT/s.pivotGoal,'保持到 '+s.pivotGoal*180+'°   '+Math.round(abs(s.pivot)/rad)+'°');
return s.pressT>=.39?show('pivot'):show('nose',s.pressT/.4);
case 4:
if(s.air)return show('land');
if(s.charging&&s.chargeType!==-1)return show('pop',0,'先松开，再从压板尾开始');
if(s.charging)return jump();
return s.foot<0&&s.pressT>=.4||s.rebound>0&&s.stash<0?show('ollie'):show('tail',s.foot<0?s.pressT/.4:0);
case 5:
if(s.air)return s.air>.24?show('grab',s.grabTime/.24):show('ungrab');
if(s.charging>=.599&&abs(s.spin)>=1)return show('fire',1,touchUI?'松开跳键，转体起跳':'松开空格和 C 起跳');
return turn('spin',abs(s.spin)>=1);
case 6:return p.neutral?show(p.neutral<0?'right':'left',abs(s.edge)/.57):p.skid?show('center',1-abs(s.slip)/.4):show('skidL',abs(s.slip)/.33);
case 7:return show('camera',0,touchUI?'点右上角相机切换视角':'按一下切换视角');
case 8:case 9:{
const ramp=features.find(f=>f.kind==='jump');
if(s.air){
const elapsed=s.airtime-s.air;
if(elapsed<.30&&s.takeoff>.05){
if(p.index===8&&!s.spinLock)return show('kicker',0,touchUI?'跳键向右拖，补转一圈':'马上按 C 补转');
if(p.index===9&&!s.somersault)return show('flip',0,touchUI?'向下拖，完成后空翻':'马上按 O 后空翻')
}
return show('releaseJump',1-s.air/s.airtime)
}
if(!ramp||s.d>ramp.d)return show('retry');
const gap=ramp.d-s.d;
if(gap>22&&!s.charging)return show('aim',1-gap/ramp.d);
const flip=p.index===9;
return turn(flip?'flip':'kicker',flip?s.old.invert>0:abs(s.spin)===1)
}
}
}

const coach={index:0,time:0,rate:1,playing:true,dirty:true,step:-1,clip:[],origin:'ready',touch:false};
function restoreLessonTrack(){
const keep=coach.saved;if(!keep)return;
({mapID,course,TOTAL,starts,SECTIONS,gates,features,matchType,courseStyle,bigLesson}=keep);
coach.saved=null;rebuild()
}
function showChapter(index){
if(index>=8||['adventure','clinic'].includes(coach.saved?.matchType??matchType)){
coach.saved??={mapID,course,TOTAL,starts,SECTIONS,gates,features,matchType,courseStyle,bigLesson};
matchType=index>=8?'clinic':'free';bigLesson=index===9;setTrack(1);rebuild()
}else restoreLessonTrack();
const d=drills[index];
coach.index=index;coach.angle=0;coach.time=0;coach.step=-1;coach.clip=demoClip(index);
clearParticles();coach.dirty=true;
ui('coachNumber',String(index+1).padStart(2,'0')+' / '+String(drills.length).padStart(2,'0'));ui('coachTitle',d.title);
for(const [i,b] of Array.from($('coachTabs').children).entries())b.setAttribute('aria-pressed',String(i===index));
setGuideDevice(coach.touch);
setDemoPlaying(!matchMedia('(prefers-reduced-motion: reduce)').matches);
if(!coach.playing)coach.time=d.steps[1][0]*.72
}
const isRelease=id=>['release','center','letGo','pop','fire','ungrab','releaseJump','aim'].includes(id);
const keycaps=buttons=>buttons.map(k=>'<kbd>'+k+'</kbd>').join('<em>+</em>');
function showHands(touch){
document.body.classList.toggle('touch',touch);
vis('touch',touch);vis('charge',mode!=='help'||touch)
}
const handTargets={'刃':'edge','花':'butter','冲':'charge','跳':'jump','板头':'lh','板尾':'lt','抓板':'lh','相机':'view','摇杆':'pad','↑':'pad','↓':'pad','←':'pad','→':'pad'};
function pointHands(cue){
const id=cue?.id||'',signature=mode+id;
if(coach.pointing===signature)return;
coach.pointing=signature;
for(const el of document.querySelectorAll('[data-gesture]'))delete el.dataset.gesture;
if(!cue||id==='follow'||id==='waitButter')return;
for(const b of describeCue(id,true).buttons){
const key=handTargets[b];
const el=$(key==='view'&&mode==='help'?'coachCam':key);
el.dataset.gesture=isRelease(id)?'松':key==='pad'?b:['pivot','spin','kicker'].includes(id)?'→':id==='flip'?'↓':''
}
}
function setGuideDevice(touch){
coach.touch=touch;coach.step=-1;coach.dirty=true;
showHands(touch);pointHands(null);
$('coachKeys').setAttribute('aria-pressed',String(!touch));$('coachTouch').setAttribute('aria-pressed',String(touch));
const d=drills[coach.index];
$('coachSteps').innerHTML=d.steps.map(([,id],i)=>{
const {buttons,label}=describeCue(id,touch,coach.index);
return '<button class="'+(isRelease(id)?'lift':'')+'"><i>0'+(i+1)+'</i><strong>'+keycaps(buttons)+'</strong><span>'+label+'</span></button>'
}).join('');
Array.from($('coachSteps').children).forEach((button,i)=>button.onclick=()=>{
seekDemo(d.steps[i][0]);setDemoPlaying(true)
})
}
function setDemoPlaying(on){
coach.playing=on;
$('coachPlay').setAttribute('aria-label',on?'暂停示范':'播放示范');
$('coachPlay').classList.toggle('stopped',!on)
}
function seekDemo(t){coach.time=t;coach.dirty=true;clearParticles()}
function openGuide(){
if(online()||panelOpen||!['ready','run','pause'].includes(mode))return;
if(waitForMoves(openGuide))return;
coach.origin=mode;coach.touch=touchUI;coach.opponents=followers.map(op=>op.root.visible);
coach.focus=document.activeElement;coach.rate=1;ui('coachRate','1.0×');
if(mode==='run')clearHeldTricks();
let index=coach.index;
if(mode!=='ready')index=matchType==='school'?([2,2,0,0,3,4,1][lesson]??0):state.practiceIndex??index;
clearKeys();hideOpponents();mode='help';heads();
ui('coachAction',coach.origin==='ready'?'上雪练习':'继续滑行');
showChapter(index);$('coachTitle').focus({preventScroll:true})
}
function leaveGuide(practice=false){
restoreLessonTrack();
const origin=coach.origin;
mode=origin;coach.clip=[];clearParticles();clearKeys();drawNow=true;prior=performance.now();
followers.forEach((op,i)=>op.root.visible=coach.opponents[i]);
if(practice&&origin==='ready'){
touchUI=coach.touch;
if(coach.index>=8){bigLesson=coach.index===9;matchType='clinic';setMap(1);play();return}
matchType='free';setMap(mapID);play(false,false,coach.index);return
}
if(practice&&origin==='pause'){resume();return}
heads();
if(coach.focus?.isConnected)coach.focus.focus({preventScroll:true})
}
function nextDrill(delta){showChapter((coach.index+drills.length+delta)%drills.length)}
function guideKey(e){
if(e.metaKey||e.ctrlKey||e.altKey||$('coachLibrary').open)return;
if(e.code.startsWith('Shift'))coach.shift=e.code;
if(e.target===$('coachSeek')&&e.code.startsWith('Arrow'))return;
if(e.code==='Enter'&&e.target.tagName==='BUTTON')return;
const keys=drills[coach.index].steps.flatMap(([,id])=>describeCue(id,false,coach.index).buttons);
const jump=e.code==='Space'&&keys.includes('空格')&&!e.target.closest('.coachTimeline');
const move=e.code.startsWith('Key')&&(keys.includes(e.code.slice(3))||coach.index===3&&['KeyK','KeyL','KeyB'].includes(e.code));
if(!e.repeat&&coach.origin==='ready'&&(jump||move||coach.index===1&&e.code.startsWith('Shift'))){
coach.touch=false;leaveGuide(true);
if(e.shiftKey)pressed.add(coach.shift||'ShiftLeft');
return true
}
const actions={Escape:()=>leaveGuide(),KeyH:()=>leaveGuide(),KeyP:()=>leaveGuide(),
ArrowLeft:()=>nextDrill(-1),ArrowRight:()=>nextDrill(1),
Space:()=>setDemoPlaying(!coach.playing),Enter:()=>leaveGuide(true)};
const fn=actions[e.code];if(fn){e.preventDefault();if(!e.repeat)fn()}
}
function initGuide(){
const menu=$('coachLibrary');
$('coachTabs').innerHTML=drills.map(d=>'<button><svg aria-hidden="true" viewBox="0 0 32 32"><path d="'+d.icon+'"/></svg>'+d.tab+'</button>').join('');
Array.from($('coachTabs').children).forEach((b,i)=>b.onclick=()=>{menu.close();showChapter(i)});
$('coachList').onclick=()=>{menu.showModal();$('coachTabs').children[coach.index].focus()};
$('coachClose').onclick=()=>menu.close();
$('coachPrev').onclick=()=>nextDrill(-1);$('coachNext').onclick=()=>nextDrill(1);
$('coachBack').onclick=()=>leaveGuide();$('coachPractice').onclick=()=>leaveGuide(true);
$('coachKeys').onclick=()=>setGuideDevice(false);$('coachTouch').onclick=()=>setGuideDevice(true);
$('coachPlay').onclick=()=>setDemoPlaying(!coach.playing);
$('coachCam').innerHTML=$('view').innerHTML;
$('coachCam').onclick=()=>{
if(coach.index===7)seekDemo(drills[7].steps[(coach.step+1)%3][0]);
else coach.angle=(coach.angle+1)%3;
coach.dirty=true
};
$('coachRate').onclick=()=>{coach.rate=coach.rate===1?.5:coach.rate===.5?.25:1;ui('coachRate',coach.rate===1?'1.0×':coach.rate+'×')};
$('coachSeek').oninput=e=>{setDemoPlaying(false);seekDemo(+e.target.value/1000*drills[coach.index].end)};
$('run').addEventListener('pointerdown',e=>{
if(mode==='help'&&coach.origin==='ready'&&coach.touch&&e.button===0&&e.target.closest('#pad,.action,#charge'))leaveGuide(true)
},true)
}
function guideReadout(s,index){
const deg=n=>Math.round(Math.abs(n))+'°';
switch(index){
case 0:return s.burst?['回弹','出弯加速']:[deg(s.edge*63),'立刃角度'];
case 1:return s.boost?[s.boost.toFixed(1)+' s','冲刺剩余']:[s.energy+' / 100','冲刺能量'];
case 2:return [Math.round(s.speed*3.6),'KM/H'];
case 3:return [deg(s.yawSpin/rad),'平花压转'];
case 4:return s.t<1.4?[Math.round(s.charging/.6*100)+'%','起跳蓄力']:[s.loft.toFixed(2)+' m','腾空高度'];
case 5:return [deg(s.yawSpin/rad),'空中转体'];
case 6:return [deg(s.slip/rad),'横滑角度'];
case 8:return [deg(s.yawSpin/rad),'跳台转体'];
case 9:return [s.inversions?'360°':deg(flipAngle(s)/rad),'后空翻'];
default:return [['跟随','远景','低机位'][coach.step],'CAMERA']
}
}
const guideMatrix=new T.Matrix4();
function frameDemo(tall,paused=false){
cam.updateMatrixWorld();
const e=guideMatrix.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse).multiply(actor.matrixWorld).elements;
let left=Infinity,right=-Infinity,bottom=Infinity,top=-Infinity;
for(let j=0;j<xyz.length;j+=15){
const x=xyz[j],y=xyz[j+1],z=xyz[j+2],w=e[3]*x+e[7]*y+e[11]*z+e[15];
const a=(e[0]*x+e[4]*y+e[8]*z+e[12])/w,b=(e[1]*x+e[5]*y+e[9]*z+e[13])/w;
left=Math.min(left,a);right=Math.max(right,a);top=Math.max(top,b);bottom=Math.min(bottom,b)
}
const p=cam.projectionMatrix.elements;
if(!paused){
const fit=Math.min(1,(tall?1.52:.66)/(right-left),(tall?.46:1.04)/(top-bottom));
p[0]*=fit;p[5]*=fit;
p[8]=(left+right)*.5*fit+(tall?0:coach.touch&&document.body.classList.contains('flip')?.08:-.08);
p[9]=clamp((top+bottom)*.32*fit+(tall?.105:-.12),top*fit-(tall?.16:.75),bottom*fit+(tall?.36:.5));
return
}
const fit=Math.min(1,(tall?1.64:.83)/(right-left),(tall?.52:1.08)/(top-bottom));
p[0]*=fit;p[5]*=fit;
p[8]=(tall?0:-.35)+(left+right)*.5*fit;
const y=tall?.56:.16;
p[9]=clamp((top+bottom)*.28*fit-y,top*fit-(tall?.83:.78),bottom*fit-(tall?.3:-.39))
}
function renderGuide(dt){
if(!coach.playing&&!coach.dirty&&!drawNow)return;
const {index,clip,rate}=coach,d=drills[index];
if(coach.playing){
coach.time+=dt*rate;
if(coach.time>d.end)seekDemo(coach.time%d.end)
}
const time=coach.time,s=clip[Math.min(clip.length-1,Math.floor(time*60))];
const part=time<d.steps[1][0]?0:time<d.steps[2][0]?1:2;
if(part!==coach.step){
coach.step=part;
const cue=describeCue(d.steps[part][1],coach.touch,index);
pointHands(coach.touch?cue:null);
$('coachChord').innerHTML=keycaps(cue.buttons);
$('coachChord').classList.toggle('lift',isRelease(cue.id));
ui('coachHint',isRelease(cue.id)?'松开':cue.id==='follow'?'跟随视角':['camera','againCam','boost'].includes(cue.id)?'轻按':'按住');
Array.from($('coachSteps').children).forEach((b,i)=>b.setAttribute('aria-current',String(part===i)))
}
const start=d.steps[part][0],end=d.steps[part+1]?.[0]??d.end;
$('coachSteps').style.setProperty('--part',(time-start)/(end-start));
if(coach.touch){
if(index===5&&part===2&&!s.air)pointHands(null);
drawHands(s,s.old,index===3);drawCharge(s,s.old)
}
$('coachSeek').value=Math.round(time/d.end*1000);
$('coachSeek').style.setProperty('--played',time/d.end*100+'%');
const [value,unit]=guideReadout(s,index);ui('coachValue',value);ui('coachUnit',unit);
const tall=innerWidth<=innerHeight*1.04,angle=index===7?part:coach.angle,wideShot=angle===1,lowShot=angle===2;
const distance=(wideShot?6.4:index>=8?5.75:index===7?3.9:index===4||index===5?4.05:3.84)*(tall?2:Math.max(1,1.65/cam.aspect));
const heading=angle===2?-.8:wideShot||index===7?s.yaw*.48:((index===0?-.5:index===3?.88:.62)*leadSign+s.yaw*.65);
const floor=heightAt(s.d),dy=floor-slopeAt(s.d)*distance*Math.cos(heading);
cam.position.set(s.x-Math.sin(heading)*distance,dy+(lowShot?.72:wideShot?2.55:index>=8?1.7:1.11)+s.loft*.46,-s.d+Math.cos(heading)*distance);
cam.fov=(index===7?46:42)+s.boostFX*6;cam.updateProjectionMatrix();
animatePlayer(s,coach.dirty?.3:dt*rate,false);
cam.lookAt(s.x+pivotX*.65,floor+.71+s.loft*.65+s.lipLift*.65-abs(s.edge)*.19,-s.d);
cam.rotateZ(-.034*s.edge);frameDemo(tall);sky.position.copy(cam.position);
showTerrain(s.d);
snowFX(s,coach.playing?dt*rate:0,false);
renderer.render(scene,cam);coach.dirty=false;drawNow=false
}

const $=id=>document.getElementById(id),pressed=new Set(),hands=new Map();
let state=fresh(),mode='ready',previous='ready',clockT=0,acc=0,prior=0,lastGate=0,best=null,lost=false,readyTime=0,holdSpin=null,drawNow=true;
let panelOpen=false,slowTime=0,rushTap=false;
let startID=0,gateOffset=0;
function setupCourse(){
const s=fresh();s.d=starts[startID];s.x=centerAt(s.d);s.section=startID;
if(mapID===0&&startID===2)s.x+=.2;
gateOffset=s.checked=gates.filter(g=>g.d<s.d).length;
s.yaw=startID?Math.atan((centerAt(s.d+12)-centerAt(s.d))/12):0;
if(mapID===0&&startID===2)note(s,'镜湖练习','中间是冰带，外侧压雪适合平花',2.7);
return s
}
for(let b of document.querySelectorAll('#feelbar button'))b.onclick=()=>{feel=save.feel=Number(b.dataset.feel);commit();for(let a of document.querySelectorAll('#feelbar button'))a.classList.toggle('sel',a===b)};
let touchUI=smallDevice||innerWidth<=670;
document.body.classList.toggle('touch',touchUI);$('touch').hidden=!touchUI;
const key=k=>+pressed.has(k),strtime=t=>{const cs=Math.round(t*100+1e-8);return String(Math.floor(cs/6000)).padStart(2,'0')+':'+((cs%6000)/100).toFixed(2).padStart(5,'0')};
const ui=(id,text)=>{let el=$(id);if(el.textContent!==String(text))el.textContent=text};
const vis=(id,show)=>{if($(id).hidden===!!show)$(id).hidden=!show};
let tapBalance=null,trickTap=0;
const pressKeys=new Map();
function clearKeys(){
rushTap=false;trickTap=0;pressed.clear();hands.clear();pressKeys.clear();tapBalance=null;holdSpin=null
}
const spinSnap=x=>abs(x)<.22?0:sg(x)*(abs(x)<.73?.5:abs(x)<1.19?1:abs(x)<1.62?1.5:abs(x)<2.28?2:3);
function pressUnavailable(s,u){
if(s.fall)return '起身后再压板';
if(s.air)return '落稳后再压板';
if(s.speed<=1.8||s.stop)return '先起滑，再压板';
if(u.y>=.6)return '先松开刹车';
if(u.jump||s.charging)return '先结束起跳';
if(s.blocked)return '松开动作键，再压板';
return ''
}
function beginBalance(dir){
tapBalance=null;
const warning=pressUnavailable(state,input());
if(warning&&!state.fall)note(state,'暂时无法压板',warning,.9);
return {dir,began:state.t,warning}
}
function endBalance(k){
if(mode!=='run'||k.grab||k.warning||state.fall||state.air||state.flipHold||state.speed<=1.8)return;
const active=state.foot===k.dir?state.pressT:0;
if(state.t-k.began<.40&&active<.40){
tapBalance={dir:k.dir,until:state.t+.81-active};
}
}
function input(){
let u=blank();u.boost=rushTap;u.trick=trickTap;
u.x=(key('KeyD')||key('ArrowRight'))-(key('KeyA')||key('ArrowLeft'));
u.y=(key('KeyS')||key('ArrowDown'))-(key('KeyW')||key('ArrowUp'));
u.load=(key('KeyV')-key('KeyB'))*(key('KeyF')?1:.72);
u.edge=!!(key('ShiftLeft')||key('ShiftRight'));u.jump=!!key('Space');u.grab=!!key('KeyG');
if(key('KeyX'))u.x*=.36;
u.spin=clamp(key('KeyC')-key('KeyZ')+.5*(key('KeyE')-key('KeyQ')),-1,1);
if(u.edge&&u.spin)u.spin+=sg(u.spin)*(key('KeyE')&&key('KeyC')||key('KeyQ')&&key('KeyZ')?2:1);
u.invert=key('KeyO')-key('KeyI');
let swipe=0;
for(let k of hands.values()){
if(k.id==='pad'){u.x=abs(k.x)>.12?k.x:0;u.y=k.y}
if(k.id==='edge')u.edge=!(rushTap&&k.boostSent&&state.releaseTime>0);
if(k.id==='load'){
if(k.grab)u.grab=true;
else {u.load=k.dir*.72;if(abs(k.x)>.51)swipe=sg(k.x)}
}
if(k.id==='jump'){u.jump=true;u.spin=spinSnap(k.x);u.invert=abs(k.y)>.68?sg(k.y):0}
}
if(swipe&&!u.x)u.x=swipe;
if(tapBalance){
if(state.t>=tapBalance.until||u.load||u.jump||u.boost||pressUnavailable(state,u))tapBalance=null;
else{u.load=tapBalance.dir*.72;u.balanceOnly=true}
}
if(u.jump||u.load)u.edge=false;
return u;
}
function finger(e){
let id=e.currentTarget.id;if(mode!=='run'||e.button>0)return;
e.preventDefault();if([...hands.values()].some(k=>k.id===id))return;
if(id==='edge')tapBalance=null;
let b=e.currentTarget.getBoundingClientRect(),r=b.width*(id==='pad'?.38:.85);
let k={id,split:b.top+b.height/2,grab:id==='load'&&state.air>0,x0:id==='pad'?b.x+b.width/2:e.clientX,y0:id==='pad'?b.y+b.height/2:e.clientY,r,x:0,y:0};
if(id==='load'&&!k.grab)Object.assign(k,beginBalance(e.clientY<=b.top+b.height/2?1:-1));
hands.set(e.pointerId,k);
if(e.currentTarget.setPointerCapture)e.currentTarget.setPointerCapture(e.pointerId);
drag(e)
}
function drag(e){
let k=hands.get(e.pointerId);if(!k)return;
k.x=k.id==='jump'?(e.clientX-k.x0)/k.r:clamp((e.clientX-k.x0)/k.r,-1,1);k.y=clamp((e.clientY-k.y0)/k.r,-1,1);
if(k.id==='edge'&&!k.boostSent&&state.energy===100&&(e.type==='pointermove'||e.type==='pointerup')){
const b=$('charge').getBoundingClientRect();
if(Math.hypot(e.clientX-b.x-b.width/2,e.clientY-b.y-b.height/2)<=b.width*.52){
requestBoost();k.boostSent=rushTap
}
}
if(k.id==='load'&&!k.grab){
const dx=abs(e.clientX-k.x0),dy=abs(e.clientY-k.y0);
if(dx>12&&dx>dy*1.2)k.turning=true;
if(!k.turning&&dy>=8&&abs(e.clientY-k.split)>5)k.dir=e.clientY<k.split?1:-1
}
}
function release(e){
if(e.type==='lostpointercapture'&&e.target!==e.currentTarget)return;
let k=hands.get(e.pointerId);if(!k)return;
if(e.type==='pointercancel'||e.type==='lostpointercapture'){
if(k.id==='jump')state.charging=0;
if(k.id==='load'){tapBalance=null;state.foot=0;state.plant=0;state.pivot=0;state.flipHold=false}
}else{
drag(e);
if(k.id==='jump'&&state.charging>0)state.spin=spinSnap(k.x);
if(k.id==='load')endBalance(k)
}
hands.delete(e.pointerId)
}
for(let id of ['pad','edge','jump','load']){let e=$(id);e.onpointerdown=finger;e.onpointermove=drag;e.onpointerup=release;e.onpointercancel=release;e.onlostpointercapture=release;e.oncontextmenu=()=>false}
for(let id of ['lh','lt'])$(id).onclick=e=>{
if(e.detail===0&&mode==='run'&&!state.air)endBalance(beginBalance(id==='lh'?1:-1))
};
function balanceDown(code){pressKeys.set(code,beginBalance(code==='KeyV'?1:-1))}
function balanceUp(code){const k=pressKeys.get(code);if(k){pressKeys.delete(code);endBalance(k)}pressed.delete(code)}
function heads(){document.body.classList.toggle('hunting',mode==='run'&&matchType==='adventure');vis('netNames',mode==='run'&&isRace());
const ready=mode==='ready',preview=mode==='help';
if(ready)touchUI=smallDevice||innerWidth<=670;
document.body.classList.toggle('teaching',preview);
document.body.classList.remove('coaching');
pointHands(null);vis('coachLive',false);showHands(preview?coach.touch:touchUI);
if(ready)useHD();
vis('hub',ready&&screenMode==='home');vis('boutique',ready&&screenMode==='shop');vis('fitting',ready&&screenMode==='fit');
vis('prefs',ready&&screenMode!=='fit');vis('phone',ready&&canScan());vis('run',mode==='run'||preview);vis('race',mode==='run');vis('veil',mode==='pause');vis('academy',mode==='help');
vis('finishScreen',mode==='finish'||mode==='netwait');
vis('lastHit',mode==='lastHit');
document.body.classList.toggle('racing',mode==='run'&&isRace());vis('help',!(online()&&mode==='run'));vis('pause',mode==='run');$('pause').setAttribute('aria-label',online()?'退出比赛':'暂停');vis('view',mode==='run');vis('hud',mode==='run'||preview||(ready&&screenMode!=='shop'));syncAudio();
}
let clip=[],clipHead=0,replayMode='pause',cursor=0,rolling=false,repaint=false,reviewRate=1;
const poseKeys='t d x yaw yawSpin slip edge speed jolt boostFX grab loft lipLift rampPitch low danger railBalance switchF tuck turnLoad rollOver press pivot stumble angle landing'.split(' ');
const poseFlags='air airtime spinStart takeoff stance fall fallDir fallSide charging foot onBox impact heat yieldAt yieldSide powder warning tactic why somersault flipAt gap hunt retreat exitAt glide eagle freeze rockD rockDone stop wave onTrain visitor rideLift releaseAt releaseX sightStage sightStart sight chime'.split(' ');
function remember(s){
if(online())return;
const f=clip[clipHead]??(clip[clipHead]={});
for(const k of poseKeys)f[k]=s[k];
for(const k of poseFlags)f[k]=s[k];
clipHead=(clipHead+1)%960
}
const atPose=i=>clip[(clipHead+i)%clip.length];
function replayPose(pos){
const i=Math.floor(pos),a=atPose(i),b=atPose(Math.min(i+1,clip.length-1)),f=pos-i;
const s={...(f<.5?a:b)};
for(const k of poseKeys)s[k]=mix(a[k],b[k],f);
if(a.air&&b.air)s.air=mix(a.air,b.air,f);
if(a.fall&&b.fall)s.fall=mix(a.fall,b.fall,f);
return s
}
function watch(){
if(!clip.length)return;
replayMode=mode;mode='review';hideOpponents();cursor=0;rolling=true;repaint=true;clearParticles();heads();vis('review',true);
prior=0;reviewRate=1;ui('reviewRate','1×');ui('playback','暂停');
}
function leaveReview(){
vis('review',false);mode=replayMode;heads();drawNow=true;clearParticles()
}
$('live').onclick=leaveReview;$('reviewBtn').onclick=watch;
$('reviewRate').onclick=()=>{reviewRate=reviewRate===.25?1:reviewRate/2;ui('reviewRate',reviewRate+'×')};
$('playback').onclick=()=>{if(cursor>=clip.length-1){cursor=0;repaint=true;clearParticles()}rolling=!rolling;ui('playback',rolling?'暂停':'播放');syncAudio()};
$('rewind').onclick=()=>{cursor=0;rolling=true;repaint=true;clearParticles();ui('playback','暂停');syncAudio()};
$('scrub').oninput=e=>{cursor=+e.target.value/1000*(clip.length-1);rolling=false;repaint=true;ui('playback','播放');clearParticles();syncAudio()};
function adaptQuality(dt){
if(save.detail!=='auto'||resolution<=.64)return;
slowTime=Math.max(0,slowTime+(dt>.029?dt:-dt*.72));
if(slowTime>1.12){slowTime=0;resolution=Math.max(.63,resolution-.125);resize()}
}
function drawReview(dt){
if(!rolling&&!repaint)return;
if(rolling&&!repaint)adaptQuality(dt);
const last=clip.length-1,elapsed=rolling&&!repaint?dt*reviewRate:0;
cursor=Math.min(last,cursor+elapsed/DT);
const s=replayPose(cursor);
if(cursor>=last){rolling=false;ui('playback','播放');syncAudio()}else if(rolling)updateAudio(s);
$('scrub').value=1000*cursor/(last||1);
$('scrub').style.setProperty('--played',100*cursor/(last||1)+'%');
ui('revTime',(s.t-atPose(0).t).toFixed(1)+' s');
ui('revStatus',s.fall?s.why:s.impact?'松刃回中 · 救回平衡':s.warning||s.tactic);
clockT+=elapsed;
cameraFollow(s,elapsed,'review',repaint);animatePlayer(s,repaint?.28:elapsed,false);snowFX(s,elapsed,false);
renderer.render(scene,cam);repaint=false
}
function play(computer=false,introRace=false,drillIndex=null){
if(!online()&&!canRide(mapID))return;
flushSnow();
if(matchType==='race'&&computer!==true){menuSolo();return}
if(online()&&!multi.room)return;
if(waitForMoves(()=>play(computer,introRace,drillIndex)))return;
if(matchType==='adventure'){
const choice=adventureChoice;
choice.week=choice.weekly?snowWeek():null;
choice.best=choice.weekly?weeklyResults(choice.week).best?.d||0:save.bestAdventure||0;
journeySeed=choice.weekly?weekSeed(choice.week):Math.floor(Math.random()*4294967296);
setTrack(1);
journeyFlag=choice.best;
if(journeyFlag&&journeyFlag<=600)plantFlag();
rebuild();refreshCourseHUD()
}
practiceDrill=null;settled=null;runStartXP=save.xp;lesson=matchType==='school'?save.checkpoint:0;lessonEnd=0;lessonPhase=0;gatePenalty=0;ranking=1;rivals=[];hideOpponents();
if(matchType==='race')makeRivals(++raceHeat,introRace);vis('charge',true);vis('gateCue',isRace());vis('rushFX',false);
clip=[];clipHead=0;initAudio();clearKeys();state=setupCourse();
if(matchType==='adventure'){
const {week,best}=adventureChoice;
Object.assign(state,{week,previousBest:best});ui('runBest',bestText(state))
}

if(matchType==='clinic'||(matchType==='free'&&drillIndex!=null)){
const index=matchType==='clinic'?(bigLesson?9:8):drillIndex;
state.practiceIndex=index;practiceDrill={index,lens};
if(matchType==='clinic')state.speed=14;
if(index===1)state.energy=82;
}
if(matchType==='school'){
if(lesson===1){state.speed=0;state.stop=true}
if(lesson===6)gain(state,75);
}
if(matchType==='race'){state.heat=raceHeat;state.introRace=introRace;state.splits=[]}
if(matchType!=='adventure')changeHorizon(sectorOf(mapID));
clearParticles();drawNow=true;mode='run';acc=0;prior=performance.now();lastGate=0;navTo('slope');pulse(450,.18,.056)}
function leaveRun(target=runDestination(),id=mapID){
if(online())return;
if(target==='clinic'&&state?.practiceIndex!=null)coach.index=state.practiceIndex;
flushSnow();hideOpponents();clearKeys();clearParticles();
clip=[];clipHead=0;practiceDrill=null;pausedPose=null;rivals=[];
mode='ready';startID=0;
if(typeof changeHorizon==='function')changeHorizon(-1);
if(matchType==='school')matchType='free';
if(matchType==='clinic'||matchType==='adventure'){matchType='free';setMap(1)}
state=setupCourse();navTo('home');
if(target==='clinic')openGuide();
if(['race','career','adventure'].includes(target)){soloIndex=['race','career','adventure'].indexOf(target);menuSolo()}
if(target==='free'||target==='career')openTrails(target,id)
}
function restartRun(){play(true,mode!=='finish'&&!!state.introRace,state.practiceIndex)}
function resume(){
if(mode==='finish'){
if(matchType==='school'&&lesson===lessons.length){
matchType='race';setMap(1);play(true,true);return
}
if(matchType==='race'&&state.nextTrack!=null&&canRide(state.nextTrack)){
setMap(state.nextTrack);play(true);return
}
if(matchType==='free'&&state.transfer!=null){setMap(state.transfer);play(true);return}
const next=matchType==='career'?nextChapter():null;
if(next!==null)leaveRun('career',next);else play(true);
return
}
if(previous==='ready'){leaveRun('home');return}
clearKeys();mode='run';drawNow=true;acc=0;prior=performance.now();heads();initAudio()
}
function clearHeldTricks(){
state.autoTurn=state.half=0;state.yawSpin=state.stance*PI;state.charging=0;state.foot=0;state.pivot=0;state.plant=0;state.flipHold=false;state.old=blank()
}
function overlay(view){
flushSnow();
if(online()){if(mode==='run')netQuit(true);return}
if(mode!=='pause')previous=mode;
if(view==='pause')pausedPose={...state};
if(previous==='run')clearHeldTricks();
clearKeys();mode=view;heads();
if(view==='finish'){showFinish(state);return}
showPause(state)
}
function changeView(){lens=(lens+1)%3;note(state,['跟随视角','远景视角','低机位'][lens],'',.74)}
$('sound').onclick=toggleAudio;$('pause').onclick=()=>overlay('pause');$('help').onclick=$('pauseGuide').onclick=openGuide;$('view').onclick=changeView;
$('continue').onclick=resume;$('back').onclick=()=>leaveRun();$('pauseHome').onclick=()=>leaveRun('home');
const keysValid='Space Enter KeyJ KeyK KeyL KeyI KeyO ShiftLeft ShiftRight KeyA KeyD KeyW KeyS ArrowUp ArrowDown ArrowLeft ArrowRight KeyE KeyQ KeyC KeyZ KeyV KeyB KeyX KeyF KeyG KeyP KeyM KeyH KeyR Escape Tab'.split(' ');
window.addEventListener('keydown',e=>{
let k=e.code;
if(!$('boot').hidden)return;
if(k==='KeyM'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.target.matches?.('input:not([type="range"]),textarea,[contenteditable="true"]')){
e.preventDefault();if(!e.repeat)toggleAudio();return
}
if($('trailMap').open)return;
if(online()&&!$('netExit').hidden){if(k==='Escape'||k==='KeyP')netQuit(false);return}
if(screenMode==='shop'&&mode==='ready'){shopKey(e);return}
if(screenMode==='fit'&&mode==='ready'){if(k==='Escape'&&identityReview)openStep(0);else if(k==='Escape'&&save.joined)$('cancelFit').click();else if(kitTab)rackKey(e);return}
if(panelOpen){if(k==='Escape')backPanel();else if(multi.view==='solo')soloKey(e);else if(multi.view==='rules'||multi.view==='soloRules')briefKey(e);return}
if(mode==='help'&&!guideKey(e))return;
if(mode==='pause'){pauseKeys(e);return}
if(mode==='finish'||mode==='netwait'){
if(e.metaKey||e.ctrlKey||e.altKey||k==='Tab')return;
if(k==='Escape'){e.preventDefault();if(!$('detailView').hidden)selectFinishTab(false);else if(!online())leaveRun();return}
if(k==='ArrowLeft'||k==='ArrowRight'){e.preventDefault();selectFinishTab(k==='ArrowRight');return}
if(e.target.tagName==='BUTTON'&&$('finishScreen').contains(e.target)&&(k==='Space'||k==='Enter'))return;
if(!e.repeat&&['Enter','Space','KeyR'].includes(k)){e.preventDefault();$('finishNext').click()}
return
}
if(mode==='ready'&&screenMode==='home'&&!e.metaKey&&!e.ctrlKey&&!e.altKey){
if(e.target.tagName!=='BUTTON'&&(k==='Space'||k==='Enter')){
e.preventDefault();if(!e.repeat)$(k==='Space'?'fields':'hubQuickRace').click();return
}
if(k.startsWith('Arrow')){
e.preventDefault();
const tools=[...$('plazaTools').children],modes=[...$('plazaModes').children];
const group=k==='ArrowLeft'?tools:k==='ArrowRight'?modes:tools.includes(e.target)?tools:modes;
const index=group.indexOf(e.target);
const delta=k==='ArrowDown'?1:k==='ArrowUp'?-1:0;
group[index<0?0:(index+delta+group.length)%group.length].focus();return
}
}
if(mode==='ready'&&screenMode==='home'&&k!=='KeyH')return;
if(mode==='review'){
if(k==='Escape'||k==='KeyP'){e.preventDefault();leaveReview()}
if(k==='Space'&&!e.repeat){e.preventDefault();$('playback').click()}
return
}
if(e.target.tagName==='SELECT'||e.metaKey||e.ctrlKey||e.altKey||!keysValid.includes(k))return;
if(k==='Tab'&&mode!=='run')return;e.preventDefault();if(e.repeat)return;
if(k==='KeyH'){openGuide();return}
if(k==='KeyR'&&mode!=='ready'){if(!online())restartRun();return}
if(mode==='run'){
if(k==='KeyK'||k==='KeyL'){if(!e.repeat)trickTap=k==='KeyK'?1:-1;return}
if(k==='KeyJ'){requestBoost();return}
if(k==='ShiftLeft'||k==='ShiftRight')tapBalance=null;
if(k==='KeyV'||k==='KeyB')balanceDown(k);
if(k==='Escape'||k==='KeyP'){overlay('pause');return}
if(k==='Tab'){changeView();return}
pressed.add(k);return
}
if(mode!=='ready'&&['Space','Escape','KeyP','Enter'].includes(k))resume();
});
window.addEventListener('keyup',e=>balanceUp(e.code));
window.addEventListener('blur',()=>{if(mode==='run'&&!online())overlay('pause');clearKeys()});
window.addEventListener('pagehide',flushSnow);
document.addEventListener('visibilitychange',()=>{if(document.hidden)flushSnow();if(document.hidden&&mode==='run'){if(online())clearKeys();else overlay('pause')}});
host.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true;if(mode==='run')overlay('pause');$('boot').classList.remove('fade');vis('boot',true);bootInterrupted();syncAudio()});
host.addEventListener('webglcontextrestored',()=>{lost=false;bootRestored(launchDone);syncAudio();drawNow=true});
function coachHUD(s){
const cue=liveCoach(s),won=s.drillWon!=null&&s.t-s.wonAt<1.9;
const active=!!cue||won;
if(document.body.classList.contains('coaching')!==active)document.body.classList.toggle('coaching',active);
vis('coachLive',active);
pointHands(touchUI?cue:null);
if(!active)return;
vis('guideMeter',false);vis('hint',false);vis('call',false);
const box=$('coachLive');
if(matchType==='school'){
const stamp=s.lessonsWon&&s.t-lessonEnd<1?'✓ '+lessons[lesson-1]+'　›　':'新手课　';
ui('liveTitle',stamp+(lesson+1)+' / '+lessons.length+'　'+lessons[lesson])
}else ui('liveTitle',drills[s.practiceIndex].title);
const signature=cue?cue.id+cue.buttons.join():'won';
if(box.dataset.step!==signature){
box.dataset.step=signature;
$('liveKeys').innerHTML=cue?keycaps(cue.buttons):'';
box.classList.toggle('lift',!!cue&&isRelease(cue.id));
box.classList.toggle('won',won)
}
if(cue&&!touchUI){
for(const el of $('liveKeys').children){
if(el.tagName!=='KBD')continue;
const k=el.textContent;
const down=k==='Shift'?key('ShiftLeft')||key('ShiftRight'):key(k==='空格'?'Space':k==='Tab'?k:'Key'+k);
el.classList.toggle('down',!!down)
}
}
ui('liveHint',won?'✓  动作完成　'+(matchType==='clinic'?'准备下次试跳':'继续自由滑行'):cue.label);
box.style.setProperty('--part',won?1:cue.progress)
}
$('butter').onpointerdown=e=>{
if(mode!=='run'||e.button>0)return;
e.preventDefault();trickTap=sg([...hands.values()].find(k=>k.id==='pad')?.x||1)
};
function escapeCue(s){
if(s.rockD){
if(!s.stop)return '落石　'+Math.max(0,Math.ceil(s.rockD-s.d-9))+' m　'+(touchUI?'↓ 下拉刹停':'按住 S 刹停');
if(s.wave)return '落石通过中　'+s.wave.toFixed(1)+' s';
return '可以通行　'+(touchUI?'↑ 上推起滑':'按 W 起滑')
}
const placeCue=sightCue(s,touchUI?'跳':'空格');
if(placeCue)return placeCue;
if(s.d>267&&s.d<304)return '对准雪坡　·　自动起跳';
const bend=nextBend(s.d);
if(bend){
const dir=bend.side<0?'← 左':'右 →',key=touchUI?'顺箭头推杆':bend.side<0?'A':'D';
return (s.carveSeal===bend.d?'✓ 保持':key)+'　'+dir+'　'+Math.ceil(bend.d-s.d)+' m'
}
const guest=guestCue(s);
if(guest)return guest;
if(s.d<23)return touchUI?'左右推杆　·　3 颗雪星蓄满冲刺':'A / D　·　3 颗雪星蓄满冲刺';
if(s.d<116&&s.sparks===3&&s.energy===100&&!boostBlock(s,s.old))return touchUI?'点「冲」加速':'按 J 冲刺';
if(s.d>=98&&s.d<116&&!s.boost)return '前三道弯门　·　漏门不扣心';
if(s.d>=451&&s.d<476)return '顺箭头转弯　·　漏门扣心';
const z=s.d%(6*sector),e=expedition(s.d);
if(z>=621&&z<680)return '← 林场　/　峡谷跳台 →';
if(z>=680&&z<808&&s.branch==='low')return z<774?'穿绿灯　·　林场线':'前方汇合';
if(e&&(!s.eventMiss||s.eventLap!==e.lap)){
const {type,p}=e,button=touchUI?'跳':'空格';
if(type===2){
if(p<35)return '← 左侧接信标';
const time=Math.max(0,s.rescueBy-s.t).toFixed(1)+' s';
return p<91?'追橙烟 →　'+time:p<142?'← 接应巡逻员　'+time:''
}
const train=type===0,q=train?p-trainShift(p,s.t):p;
if(q<(train?24:29))return train?'← 绕行　/　右侧登车 →':'← 河岸　/　踏冰过河 →';
const gap=(train?trainGaps:iceGaps).find(x=>x>q);
if(!gap)return train?'前方下车　·　稳住中线':'靠中落冰　·　准备上岸';
const left=gap-q,launch=clamp(s.speed*(train?.31:.38),3.8,9);
return (train?'车厢':'冰隙')+' '+Math.ceil(left)+' m　'+(s.air?'看落点':left<launch?'松开'+button+'！':left<launch+s.speed*.7?'按住'+button+'蓄力':train?'保持中线':'看准浮冰')
}
const jump=features.find(f=>f.chasm&&f.d>=s.d&&f.d-s.d<51);
if(jump)return '断崖　'+(abs(jump.x-s.x)>jump.r?(s.x>jump.x?'← 左移':'右移 →'):touchUI?'按住跳到台沿':'按住空格到台沿')+'　'+Math.ceil(jump.d-s.d)+' m';
return ''
}
function escapeHUD(s){
const bar=$('objective');
$('run').classList.toggle('gliding',!!s.glide);
$('run').classList.toggle('rockStop',!!s.rockD);
if(!$('huntLife'))bar.innerHTML='<b id="huntLife"></b><span id="wildName"></span><i id="pursuit"></i>';
ui('huntLife','♥'.repeat(s.hearts)+'♡'.repeat(3-s.hearts));
ui('wildName',s.rockD?(s.wave?'落石封路':'道路已开'):s.freeze?'冰封 '+s.freeze.toFixed(1)+' s':s.hunt?(s.hunt==='wolf'?'狼群追击 ':'雪崩来袭 ')+Math.ceil(s.gap)+' m':'');
vis('pursuit',!!s.hunt);
if(s.hunt)$('pursuit').style.setProperty('--gap',clamp(s.gap/36));
bar.classList.toggle('near',!!s.hunt&&s.gap<10);
$('hint').classList.toggle('hold',!!s.rockD&&s.wave>0);
$('hint').classList.toggle('cleared',!!s.rockD&&!s.wave);
if(s.glide){
const ring=features.find(f=>f.kind==='ring'&&f.d>s.d&&f.d<s.d+20*s.glide);
ui('gText',(s.eagle?'雪鹰带飞':'极光翼')+'　'+('◆'.repeat(s.ringRun)+'◇'.repeat(3-s.ringRun))+'　'+(!ring?'准备落地':abs(ring.x-s.x)<2.2?'↑ 穿环':ring.x<s.x?'← 左移':'右移 →'));
$('gLength').style.width=s.glide/4.4*100+'%'
}
}
function trailCue(s){
if(matchType==='adventure'){
if(quietSlope(s.d))return '';
const must=escapeCue(s);if(must)return must
}
if(matchType==='free'&&!startID&&TOTAL-s.d<80){
const a=transferFrom(mapID),b=transferFrom(mapID,true);
return a===b?'换乘　'+MAPS[a].name:'← '+MAPS[a].name+'　换乘　'+MAPS[b].name+' →'
}
if(course.ridge&&s.d<TOTAL-80){
const width=Math.round(2*halfAt(s.d+24)),pitch=Math.round(Math.atan(-slopeAt(s.d+24))/rad);
const dx=centerAt(s.d+24)-s.x-24*Math.tan(s.yaw);
if(width<16||pitch>24)return (abs(dx)<3?'↑':dx<0?'↖':'↗')+'  '+(width<16?'窄道 '+width+' m':'陡坡 '+pitch+'°')+'　提前控速'
}
if(s.onBox)return '平衡　'+(s.railBalance>.34?'← 左修':s.railBalance<-.34?'右修 →':'◆　回中');
if(s.powder&&matchType!=='adventure')return '粉雪　·　走刃蓄能';
if(s.air&&s.takeoff>.05&&!s.spinLock&&s.airtime-s.air<.32)return touchUI?'点花转体':'Q / E　空中转体';
if(matchType==='school')return '';
for(const f of features){
const left=f.d-s.d;
if((left<0&&f.kind!=='ice')||left< -18)continue;
if(left>Math.max(39,s.speed*3.1)+(f.kind==='ice'?18:f.kind==='powder'?36:0))continue;
const gap=Math.ceil(left),dx=(f.trunks?closestTree(f,s.x):f.x)-s.x;
if(f.kind==='split')return (f.side>0?'← 宽道　金门 +12 →':'← 金门 +12　宽道 →');
if(f.kind==='paw')return '追踪狐迹　'+(abs(dx)<f.r?'↑':dx<0?'↖':'↗')+'　'+gap+' m';
if(f.kind==='lake')return '冰裂　'+gap+' m　'+(f.side>0?'← 左绕':'右绕 →');
if(f.kind==='ball')return '滚雪球　'+gap+' m　'+(rollerX(f,s.t+left/Math.max(6,s.speed))>s.x?'← 左绕':'右绕 →');
if(f.kind==='wall')return '冰棱　'+gap+' m　'+(abs(dx)<f.r?'↑ 穿过':dx<0?'← 左移':'右移 →');
if(f.kind==='item')return (f.drop?'空投 · ':'')+supplyName[f.type]+'　'+(abs(dx)<f.r?'↑':dx<0?'↖':'↗')+'　'+gap+' m';
if(f.park)return (f.kind==='rail'?'窄轨':'滑箱')+'　'+(abs(dx)<f.r?'↑':dx<0?'↖':'↗')+'　'+Math.max(0,gap-7)+' m';
if(f.kind==='tree')return '松树　'+gap+' m　'+(abs(dx)>2?'贴边穿过':dx>0?'← 左绕':'右绕 →');
if(f.kind==='powder'&&left>36)return '粉雪　'+(gap-36)+' m　'+(f.side>0?'↗':'↖');
if(f.kind==='jump'){
if(isRace()&&!s.air&&abs(dx)<f.r)return '跳台 '+gap+' m　'+(touchUI?'按跳横拖':'空格 + C')+'　落稳喷射';
if(f.big&&!s.air)return '大跳台　'+(abs(dx)<f.r?'↑':dx<0?'↖':'↗')+'　'+gap+' m　'+(touchUI?'跳键上下翻':'I / O 空翻');
if(s.air)return '';
if(abs(dx)<f.r-.1)return left<9?'顺坡上台　↑　落地收身':'跳台　'+gap+' m　·　按住蓄力';
return '跳台　'+(dx<0?'↖':'↗')+'　'+gap+' m'
}
if(f.kind==='pad'){
const side=sg(dx||f.side);
return '缓冲垫　'+gap+' m　'+(abs(dx)<4.3?(side>0?'← 左绕':'右绕 →'):'保持间距')
}
if(f.kind==='ice')return left<18?(s.ice?'冰面　·　小幅转向':'压雪侧线'):'冰带　'+(gap-18)+' m　·　减小转向';
if(f.animal){
const right=crossingX(f,s.t+.04,s.heat)>crossingX(f,s.t,s.heat);
return (f.kind==='fox'?'赤狐':'雪兔')+'穿行　'+(right?'→':'←')+'　'+gap+' m'
}
}
return ''
}
function update(s,u){
ui('velocity',Math.round(s.speed*3.6));ui('timer',strtime(s.t));const adventure=matchType==='adventure',clinic=matchType==='clinic';
if(adventure){ui('runDistance',distanceText(s.d));ui('runBest',bestText(s))}
else{
ui('remaining',(clinic?Math.max(0,Math.ceil(36-s.d)):remainingMetres(s.d)).toLocaleString('en-US')+' m');
ui('stage',SECTIONS[s.section]);
$('progress').style.width=(clinic?Math.min(100,s.d/96*100):mileage(s.d)/survey().length*100)+'%'
}
ui('score',(isRace()&&s.streak?'连门 ×'+s.streak+'　':'')+(s.points+s.chain).toLocaleString('en-US'));ui('gateLabel',adventure?'弧门':clinic?'落稳':'旗门');ui('gate',adventure?s.bends:clinic?s.rampLands:s.pass+' / '+(gates.length-gateOffset));ui('switches',s.turns);
ui('edgeRead',s.fall?'失衡':s.air?'腾空':s.ice?'冰面':abs(s.edge)<.12?(s.stance%2?'反脚':'平板'):(s.edge*leadSign*(s.stance%2?-1:1)<0?'前刃 ':'后刃 ')+Math.round(abs(s.edge)*63)+'°');ui('move',s.fall?'恢复中':s.tactic);
let danger=s.fall||s.impact||s.warning||s.delay||(s.air&&abs(s.angle)>35);
$('run').classList.toggle('quietGlide',!!(adventure&&quietSlope(s.d)&&!danger&&!s.stop&&!s.air));
vis('panic',danger&&(!s.air||s.impact||s.warning));vis('call',s.tipT>0&&!danger&&!s.air&&!(adventure&&quietSlope(s.d)));
if(danger){
ui('risk',s.fall?s.why:s.impact?'松刃回中 · 救回平衡':s.warning||(s.delay?'松刃回中':s.angle>0?'向左修角':'向右修角'));
ui('avoid',s.fall?s.rescue:s.impact?s.impactName:s.air?'落地偏差 '+Math.round(abs(s.angle))+'°':'');
$('riskbar').style.width=100*(s.fall?s.fall/1.38:s.impact?s.impact/HIT_WINDOW:s.delay?s.delay/.24:s.air?abs(s.angle)/90:s.danger)+'%';
}
if(s.tipT>0){ui('award',s.tip);ui('reason',s.tipDesc);$('call').style.opacity=clamp(s.tipT*4)}
let gauge=s.air||s.charging||s.foot;
vis('guideMeter',gauge&&!s.fall);if(gauge){
let width=s.air?abs(s.angle)/90:s.charging?s.charging/.6:s.flipHold?abs(s.pivot)/PI:clamp(s.pressT/.72);
ui('gText',s.air&&s.somersault?s.airName+(s.spin?' · '+Math.round(abs(s.spin)*360)+'°':''):(s.charging&&u.invert?flipName(u.invert)+' · 大跳台':s.air&&s.takeoff>.05&&!s.spinLock&&s.airtime-s.air<.32?trailCue(s):s.air?(abs(s.angle)>15?(s.angle>0?'← 向左修角 ':'向右修角 → '):s.grab>.5?'松抓板 ':'落点稳定 ')+Math.round(abs(s.angle))+'°':s.charging?'蓄力 '+Math.round(width*100)+'%　'+Math.round(s.lipLift||abs(s.spin)>1?abs(s.spin)*360:abs(s.spin)*500*(.36+.6*s.charging))+'°':(s.foot>0?'板头':'板尾')+(s.flipHold?'压转 '+Math.round(width*180)+'°'+(s.half?(s.autoTurn?' · 接跳':' · 松手'):''):u.balanceOnly?'平衡':s.pressT<.30?' · 保持压板':' · 横推转体')));
$('gLength').style.width=(clamp(width/(s.flipHold?s.pivotGoal:1))*100)+'%';$('gLength').style.background=s.air&&abs(s.angle)>35?'#ffae72':'#80ffea'
}
let txt='';
if(!danger&&!gauge){
if(mapID===0&&startID===2&&s.t<6)txt=touchUI?'轻推方向杆，避免冰面满舵':'按住 X 再转弯，冰面别满舵';
else if(s.stop)txt=touchUI?'上推方向杆重新起滑':'按 W 重新起滑';
else if(s.t<6&&s.turns<1)txt=touchUI?'按住「刃」，左右推杆连弯':'按住 Shift，A / D 交替刻滑';
else if(s.t>7&&s.t<13&&!s.tricks)txt=touchUI?'点「花」转半圈，连点转一圈':'K / L 压转，连按两次转一圈';
else if(s.t>16&&s.t<21&&!s.airs)txt=touchUI?'「跳」蓄满后横拖，松手转体':'空格蓄满，按住 E 再松空格转 180°';
else if(s.t>24&&s.t<28)txt=touchUI?'点右上角相机切换视角':'Tab 切换镜头　·　H 查看操作';
}
const flowHint=raceHUD(s,danger,gauge,u);
if(flowHint&&(s.releaseTime>0||s.energy===100||isRace()))txt=flowHint;
const duel=isRace(),story=matchType==='career';vis('objective',duel||story||adventure);
if(adventure){
escapeHUD(s);txt=s.stop&&!s.rockD?(touchUI?'上推起滑':'按 W 起滑'):s.powder&&!gauge&&!danger?'粉雪　·　走刃蓄能':'';
if(!s.glide&&s.charging&&!s.air&&escapeCue(s))ui('gText',escapeCue(s))
}
if(duel){ui('objective',liveRaceText());drawPlaces();txt=flowHint}
if(story)ui('objective',objectives(s).map((a,i)=>a.done?'★ '+['旗门','换刃',challengeLabels[goalType(mapID)]][i]:i===2&&goalType(mapID)==='time'?'剩余 '+Math.max(0,Math.ceil(a.req-a.value))+'s':['门','换刃',challengeLabels[goalType(mapID)]][i]+' '+a.value+'/'+a.req).join('　'));
const cue=trailCue(s);
const accent=adventure?!!cue&&!s.fall&&(!gauge||!!s.rockD):!!cue&&!danger&&!gauge&&!practiceDrill&&!s.windReady&&!s.pumpTime&&!s.chaseWindow;
if(adventure&&s.rockD)vis('guideMeter',false);
$('hint').classList.toggle('routeAlert',accent);
const meter=$('arcLine');
vis('arcLine',!s.fall&&!gauge&&!!(s.releaseTime>0||abs(s.edge)>.18));
if(!meter.hidden){
meter.classList.toggle('release',s.releaseTime>0);
meter.style.setProperty('--arc',clamp(s.releaseTime>0?s.releaseTime/1.18:s.arcLen/4.4))
}
if(accent)txt=cue;
if(adventure&&quietSlope(s.d)&&!danger&&!s.stop)txt='';
vis('hint',!!txt);if(txt)ui('hint',txt);
const chaseHint=s.chaseWindow>0&&!danger&&!gauge&&!(s.linkTime>0&&s.energy===100);
$('hint').classList.toggle('chasing',chaseHint);
if(chaseHint)$('hint').style.setProperty('--chase',100*s.chaseWindow/2.6+'%');
if(touchUI)drawHands(s,u);
if(practiceDrill||matchType==='school'||s.drillWon!=null&&(s.t-s.wonAt<1.9||!$('coachLive').hidden))coachHUD(s)
}
function drawHands(s,u,swipe=false){
$('knob').style.transform='translate('+(-50+(swipe?0:u.x*82))+'%,'+(-50+u.y*82)+'%)';
$('edge').classList.toggle('on',u.edge);$('load').classList.toggle('on',!!(u.load||u.grab));$('jump').classList.toggle('on',u.jump);
$('load').classList.toggle('inAir',!!s.air);
$('lh').classList.toggle('held',s.air?u.grab:s.foot>0);
$('lt').classList.toggle('held',!s.air&&s.foot<0);
ui('lh',s.air?'抓板':'↑ 板头');vis('lt',!s.air)
}
let launchDone=false,prevReady=0,raceHeat=0,paintAt=0,nextPaint=0;
function endBoot(){
if(launchDone||bootFailed||lost||!skyImg.image||!pineImg.image)return;
launchDone=true;if(arcContext)initAudio();bootProgress(100,'雪场已就绪');setTimeout(requestHD,650);
$('boot').classList.add('fade');
setTimeout(()=>{if(!lost){vis('boot',false);$('boot').classList.remove('fade')}},150)
}
function stepRace(s,u){
let pack=null;
if((Math.round(s.t*120)+1)%6===0){
if(matchType==='race')pack=getBots(s.t+DT);
if(online())pack=multi.room.players.filter(p=>p.id!==multi.room.me)
}
step(s,u,DT,pack)
}
function frame(now){
if(!launchDone&&(!skyImg.image||!pineImg.image)){requestAnimationFrame(frame);return}
if(atlasFlight&&!lost&&mode==='ready'){if(!document.hidden)drawFlight(now);requestAnimationFrame(frame);return}
if(launchDone&&((document.hidden&&!drawNow)||(mode==='ready'&&!drawNow&&(panelOpen||trailMap.open||now-prevReady<1000/(spinPointer?60:15))))){requestAnimationFrame(frame);return}
if(mode==='ready')prevReady=now;

let dt=prior?clamp((now-prior)/1000,0,.075):DT;prior=now;
if(!lost&&mode==='pause'){if(drawNow)drawPause(pausedPose||state);requestAnimationFrame(frame);return}
if(!lost&&mode==='help'){renderGuide(dt);requestAnimationFrame(frame);return}
if(!lost&&mode==='review'){drawReview(dt);requestAnimationFrame(frame);return}
if(!lost&&mode==='lastHit'&&!document.hidden){
hitElapsed+=dt;
if(hitElapsed>=lastHitSeconds)overlay('finish')
}
if(!lost&&(mode==='ready'||mode==='run'||mode==='lastHit'||drawNow)){
clockT+=dt;let u=input(),s=mode==='lastHit'?lastHitPose(state,hitElapsed):state;
if(mode==='run'){
if(online())acc=netDelta(now,s);else acc+=dt;let falls=s.fails,wasImpact=s.impact,saves=s.savedHits,oldRush=s.boosts,lastEnergy=s.energy,oldMoves=s.slings+s.links+s.pumps+s.chases,comb=s.combo,passed=s.pass,wasAir=s.air;
const hunt=s.hunt,rings=s.rings,rock=s.rockD,wave=s.wave,sparks=s.sparks;
const beforeTicks=s.snowTicks,beforeMeters=s.snowMeters;
while(acc>=DT&&!s.finished){if(online())queueInput(s,u);stepRace(s,u);if(practiceDrill)checkPractice(s,u);rushTap=false;u.boost=false;trickTap=u.trick=0;trainingStep(s);remember(s);acc-=DT}
if(matchType==='clinic'&&((s.d>96&&!s.air)||s.t>9||s.fall&&s.fall<.5)){
play(true);
requestAnimationFrame(frame);return
}
if(!online()&&matchType!=='clinic')logSnow(s.snowTicks-beforeTicks,s.snowMeters-beforeMeters);
if(s.fails!==falls)pulse(137,.41,.21,39);else if(s.impact&&!wasImpact)pulse(198,.19,.12,62);else if(s.savedHits>saves)pulse(386,.13,.05,710);else if(s.pass>passed)pulse(900,.19,.056,1340);else if(s.combo>comb&&!(matchType==='adventure'&&quietSlope(s.d)))pulse(610,.12,.035,844);
if(s.slings+s.links+s.pumps+s.chases>oldMoves){pulse(292,.27,.077,1170);pulse(112,.43,.083,432)}
else if(s.boosts>oldRush)pulse(126,.55,.105,820);else if(s.energy===100&&lastEnergy<100)pulse(670,.22,.053,1350);
if(matchType==='adventure'){
if(s.previousBest&&!s.rang&&s.d>s.previousBest&&!quietSlope(s.d)){s.rang=true;pulse(940,.24,.055,1480);pulse(1880,.32,.03,1780)}
if(!hunt&&s.hunt){if(s.hunt==='wolf'){pulse(352,1.32,.051,640);pulse(378,1.1,.033,601)}else pulse(114,2.6,.17,39)}
if(sparks<s.sparks)pulse(560+s.sparks*162,.17,.044,810+s.sparks*180);
if(rings<s.rings)pulse(520+s.ringRun*144,.33,.065,1650);
if(!rock&&s.rockD)pulse(274,.55,.14,96);
if(wave&&!s.wave)pulse(615,.36,.09,1220);
if(s.wave&&Math.floor(s.t*4)!==Math.floor((s.t-dt)*4))pulse(92,.26,.12,31)
}
if(wasAir&&!s.air)pulse(108,.16,.13,44);
if(s.introRace&&passed<3&&s.pass>=3)note(s,'首战过门　3 / 3',s.energy===100?(touchUI?'点「冲」加速':'按 J 冲刺'):'继续连门蓄能',1.25);
if(online())netOpponents(s,dt);
const oldRank=ranking;
moveRivals(s);
if(isRace()&&s.d>40&&ranking<oldRank&&s.t-(s.lastOvertake||0)>2&&!s.fall&&!s.impact){
s.lastOvertake=s.t;if(s.tipT<=0||s.tip.startsWith('穿门'))note(s,ranking===1?'夺回领先':'升至第 '+ranking+' 名','保持走线',.9)
}
if(matchType==='race'&&s.checked>s.splits.length){
const split=s.t+gatePenalty,last=save.splits?.[mapID]?.[s.checked-1];
s.splits.push(split);
if(Number.isFinite(last)){s.gapPB=split-last;s.pbUntil=s.t+1.36}
}
updateAudio(s);
adaptQuality(dt);
if(smallDevice&&dt<.0105&&!s.finished&&!drawNow&&now<nextPaint-1){
requestAnimationFrame(frame);return
}
nextPaint=smallDevice&&dt<.0105?Math.max(now-6,Math.min(now+6,nextPaint))+1000/60:0;
if(paintAt&&!drawNow)dt=clamp((now-paintAt)/1000,0,.075);
paintAt=now;update(s,u)
}
if(mode==='ready'&&screenMode==='shop'){
animatePlayer(s,dt,true);renderStudio();drawNow=false;requestAnimationFrame(frame);return
}
cameraFollow(s,dt,mode,drawNow);animatePlayer(s,dt,mode==='ready');snowFX(s,dt,mode==='ready');
if(mode==='ready'&&screenMode==='home'){
updateBadge();
sky.material.uniforms.resort.value=snowMat.uniforms.palette.value=snowMat.uniforms.theme.value=0;
renderer.render(scene,cam);
sky.material.uniforms.resort.value=snowMat.uniforms.palette.value=skiTheme(mapID);snowMat.uniforms.theme.value=mapID
}else renderer.render(scene,cam);
tagOpponents();drawNow=false;endBoot();
if(s.finished&&mode==='run'&&!online()){
settle(s);
if(matchType==='adventure'&&s.fall)showLastHit(s);
else{pulse(540,.5,.12,1080);overlay('finish')}
}
}
requestAnimationFrame(frame)
}
window.addEventListener('resize',()=>{if(state.practiceIndex==null)touchUI=smallDevice||innerWidth<=670;showHands(mode==='help'?coach.touch:touchUI);drawNow=true;repaint=true});
window.addEventListener('orientationchange',()=>{if(mode==='run'&&!online())overlay('pause');clearKeys()});

function requestBoost(){
if(mode!=='run'||state.finished)return;
const reason=boostBlock(state,input());
if(reason){
if(reason==='蓄能')note(state,'能量 '+state.energy+' / 100',(touchUI?'按住「刃」，刻滑蓄能更快':'按住 Shift，刻滑蓄能更快'),.95);
else if(reason!=='冲刺中'&&!state.fall)note(state,'暂时无法冲刺',{'先稳住':'松刃回中，稳住后再冲','落地后':'落稳后再点冲刺','松刹车':'先松开刹车','松压板':'先松开压板','先起滑':'先向前起滑'}[reason],.9);
return;
}
rushTap=true;
}
$('charge').onpointerdown=e=>{if(e.button!==0)return;e.preventDefault();requestBoost()};
$('charge').onclick=e=>{if(e.detail===0||!window.PointerEvent)requestBoost()};
function drawCharge(s,u){
const reason=boostBlock(s,u),can=!reason;
$('charge').style.setProperty('--fill',(s.boost?s.boost/s.boostTotal:(s.energy+s.energyRemainder)/100)*360+'deg');
$('charge').classList.toggle('ready',can);$('charge').classList.toggle('flying',!!s.boost);
$('charge').classList.toggle('filling',s.flowRate>0);
const link=can&&s.linkTime>0;
$('charge').classList.toggle('linked',link);
$('charge').style.setProperty('--link',s.linkTime/.65*360+'deg');
ui('spark',s.boost?s.boost.toFixed(1):link?'连冲':can?'冲':s.energy);
ui('boostName',s.boost?(s.boostLinked?'连冲中':'冲刺中'):link?'+0.45 s':can?(touchUI?'点击':'J 冲刺'):s.flowRate?'+'+s.flowRate+'/秒':reason==='蓄能'?'冲刺蓄能':reason);
if(touchUI||mode==='help')ui('edgeTip',can?'↑ 上滑冲刺':s.boost?'转向减速':'按住蓄能');
return {can,link}
}
function raceHUD(s,danger,gauge,u){
const next=gates[s.checked],d=next?next.d-s.d:TOTAL-s.d,hasGold=next?.gold!=null,outer=next?.carve!=null;
let arrow=x=>Math.abs(x-s.x)<1.9?'↑':x<s.x?'↖':'↗';
const {can,link}=drawCharge(s,u);
if(isRace())ui('gateCue',(next?'蓝 '+arrow(next.x)+(hasGold?'　金 '+arrow(next.gold):outer?'　紫 '+arrow(next.carve):''):'终点')+'　'+Math.ceil(mileage(next?.d??TOTAL)-mileage(s.d))+' m');
$('gateCue').classList.toggle('double',hasGold);$('gateCue').classList.toggle('outer',outer);
vis('rushFX',s.boostFX>.025);$('rushFX').style.opacity=s.boostFX*.88;
const wake=!danger&&!gauge&&!link&&!s.chaseWindow&&!s.pumpTime&&s.windTime>0;
$('hint').classList.toggle('wake',wake);
$('hint').classList.toggle('peel',wake&&s.windReady>0);
if(wake)$('hint').style.setProperty('--wake',(s.windReady?s.windReady/1.4:s.windTime/WIND_TIME)*100+'%');
if(danger||gauge)return '';
if(link)return touchUI?'点冲  »  回弹连冲':'J  »  回弹连冲';
if(s.chaseWindow>0)return u.y<-.62?(touchUI?'回中再上推　↑　追击':'松开再按 W　↑　追击'):(touchUI?'上推收身　↑　连门追击':'点按 W　↑　连门追击');
if(s.pumpTime>0)return touchUI?'上推一次  ↑  落地加速':'点按 W  ↑  落地加速';
if(wake)return s.windReady?'‹‹   变线超车   ››':'跟滑蓄势';
if(s.releaseTime>0&&!s.boost&&can)return touchUI?'回中  »  刃上滑连冲':'松刃回中  »  接冲刺';
if(s.stop)return touchUI?'上推方向杆重新起滑':'按 W 重新起滑';
if(s.introRace&&s.pass<3&&next&&!can&&!s.boost){
return '首战　'+arrow(next.x)+'　穿过蓝门　'+Math.min(s.pass,3)+' / 3'
}
if(outer&&d<65)return d>21?'蓝门抄近道　紫门刻滑提速':(next.inward<0?'紫门 ← 向左刻滑':'紫门 → 向右刻滑');
if(hasGold&&d>10)return next.d-s.cleanAt<=28?'金门已点亮':(touchUI?'点花':'K / L')+'  »  180° 点亮金门';
if(isRace()&&!s.air&&!s.boost&&s.d-s.lastStyle>=85&&d>20&&abs(s.edge)<.28&&s.speed>9)
return (touchUI?'点花':'K / L')+'  »  平花提速';
if(can)return touchUI?(u.edge?'向上滑到「冲」即可加速':'能量已满，点「冲」加速'):'能量已满，按 J 冲刺';
if(s.releaseTime>0&&!s.boost)return '松刃回中，出弯提速';

if(s.surge||s.boost)return '';
if(s.chaseHits&&!s.boost)return '再过一门　›　追击加速';
if(s.pbUntil>s.t)return '个人最佳　'+(s.gapPB<=0?'快 ':'慢 ')+abs(s.gapPB).toFixed(2)+' s';
if(isRace()&&s.t<4)return touchUI?'按住刃  ›  换刃  ›  冲':'Shift  ›  换刃  ›  J';
if(isRace()&&s.t>=4&&s.t<7&&ranking>1&&!s.boost)return '跟住前方滑手  ›  变线超车';
return ''
}

const musicTracks={"summit": "static/summit.mp3?v=d5732053cd1135", "descent": "static/descent.mp3?v=d79c07d16328c3", "valley": "static/valley.mp3?v=c0f7c94648ce87", "whistle": "static/whistle.mp3?v=c436e738e03144", "spindrift": "static/spindrift.mp3?v=eddbb3ae6af2c9", "rotor": "static/rotor.mp3?v=987bd0187fb073", "bronze": "static/bronze.mp3?v=4e7918d7274013"};
let audio=null,pageAway=false;
function audioPaused(){
return !save.audio||pageAway||document.hidden||lost||mode==='pause'||(mode==='review'&&!rolling)
}
function initAudio(){
if(audioPaused())return;
const c=unlockArcSound();
if(!c)return;
if(!audio){
const noise=c.createBuffer(1,c.sampleRate*3,c.sampleRate),data=noise.getChannelData(0);
for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
const channel=(type,f,q)=>{
const source=c.createBufferSource(),filter=c.createBiquadFilter(),gain=c.createGain();
filter.type=type;filter.frequency.value=f;filter.Q.value=q;gain.gain.value=0;
source.buffer=noise;source.loop=true;source.connect(filter);filter.connect(gain);gain.connect(c.destination);source.start();
return {f:filter.frequency,g:gain.gain}
};
const music=c.createGain();
music.gain.value=0;music.connect(c.destination);
audio={c,music,wind:channel('lowpass',430,.73),hiss:channel('bandpass',1900,.57),snow:channel('bandpass',650,1.32),
buffers:new Map(),pending:new Set(),track:null,choice:'',sleeping:false};
}
syncAudio()
}
function pulse(f,d,v,end=f*1.5){
if(!audio||audioPaused())return;
const c=audio.c,o=c.createOscillator(),g=c.createGain(),t=c.currentTime;
o.type='sine';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(end,t+d);g.gain.value=v;g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(c.destination);o.start();o.stop(t+d+.03)
}
function mountainMix(a,s,riding,board,focus){
const wild=riding&&typeof matchType!=='undefined'&&matchType==='adventure';
const c=a.c,t=c.currentTime,d=wild?s.d%ridgePeriod:0;
const hush=wild?eveningLight(s.d):0;
if(wild&&d>=870&&d<1720&&!a.warmed){
a.warmed=true;
for(const name of ['spindrift','valley','whistle'])loadTheme(name)
}
if(!riding)a.warmed=false;
function layer(name,target){
const buffer=a.buffers.get(name);
let v=a[name];
if(!v&&target>.001&&buffer){
const src=c.createBufferSource(),g=c.createGain();g.gain.value=0;
src.buffer=buffer;src.loop=true;src.connect(g);g.connect(c.destination);src.start();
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
const bell=wild&&board&&stretch(journeyStage(s.d)).place===5;
if(bell&&!a.atBelfry)loadTheme('bronze');
a.atBelfry=!!bell;
if(!bell&&a.bronze){a.bronze.stop();a.bronze=null}
const quiet=save.music&&a.buffers.has('valley')?hush:0;
layer('valley',quiet*save.music/10*.62*(1-.46*focus));
layer('spindrift',wild&&s.hunt==='slide'?.46*board*(.45+.55*clamp(1-s.gap/32)):0);
if(!wild||d<1620||d>1820||!board){
if(a.horn){a.horn.stop();a.horn=null}
}else if(d>=1644&&d<1668&&!a.horn&&a.buffers.has('whistle')){
const src=c.createBufferSource(),g=c.createGain();
src.buffer=a.buffers.get('whistle');src.connect(g);g.connect(c.destination);
g.gain.value=.49*board;src.start();a.horn=src
}
if(wild&&s.chime&&s.chime!==a.chime&&board){
if(bell&&a.buffers.has('bronze')){
const src=c.createBufferSource(),g=c.createGain();
src.buffer=a.buffers.get('bronze');src.connect(g);g.connect(c.destination);
g.gain.value=.62*board;src.start();a.bronze=src
}else pulse([587,740,880][(s.chime-1)%3],.36,.043*board,1046)
}
a.chime=s.chime;
return quiet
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
if(a.choice===name&&!audioPaused())startTheme()
}catch{
}finally{a.pending.delete(name)}
}
function startTheme(){
const {c,music,choice,buffers}=audio,buffer=buffers.get(choice);
if(!buffer||audio.track||audio.counting)return;
const source=c.createBufferSource(),level=c.createGain();
source.buffer=buffer;source.loop=true;
level.gain.value=0;level.gain.setTargetAtTime(1,c.currentTime,choice==='descent'?.025:.16);
source.connect(level);level.connect(music);source.start();
audio.track={source,level}
}
function syncAudio(){
if(!audio)return;
const a=audio,c=a.c,paused=audioPaused();
if(paused!==a.sleeping){
a.sleeping=paused;
(paused?c.suspend():c.resume()).catch(()=>{})
}
if(paused)return;
const choice=!save.music?'':mode==='run'||mode==='review'?'descent':'summit';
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
const v=riding&&!countdown?s.speed/14:0;
const board=save.snowVolume/8,grip=s.air?0:v*board;
const edge=abs(s.edge),slip=abs(s.slip),fall=s.fall>0?1:0;
const set=(param,value)=>param.setTargetAtTime(value,t,.065);
set(a.wind.g,.21*v);set(a.wind.f,240+275*v);
set(a.hiss.g,grip*(.023+.07*edge+.11*slip));set(a.hiss.f,900+1380*edge);
set(a.snow.g,grip*(.044+slip*.15+.32*fall+.10*s.landing));set(a.snow.f,430+95*Math.sin(s.d*2.5));
const focus=clamp(grip*Math.max(edge*.86,slip*1.5,s.low,fall,s.landing*3));
const quiet=mountainMix(a,s,riding,board,focus);
if(quiet)set(a.wind.g,.21*v*(1-.85*quiet));
const level=(1-quiet)* (countdown?0:save.music/10*(riding?.5:mode==='help'?.22:.42)*(1-.65*focus));
if(a.level!==level){
a.music.gain.setTargetAtTime(level,t,level<a.level?.022:.16);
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
function soundGesture(e){
if(!launchDone||e.target.closest?.('#sound')||e.code==='KeyM')return;
if(!audio||audio.c.state!=='running')initAudio()
}
for(const ev of ['pointerdown','pointerup','keydown','click'])window.addEventListener(ev,soundGesture,true);
document.addEventListener('visibilitychange',syncAudio);
window.addEventListener('pagehide',()=>{pageAway=true;syncAudio()});
window.addEventListener('pageshow',()=>{pageAway=false;syncAudio()});

let pausedPose=null;
function showPause(s){
const adventure=matchType==='adventure',clinic=matchType==='clinic';
ui('backLabel',returnLabels[runDestination(s)]);vis('pauseHome',matchType!=='school');
vis('reviewBtn',clip.length>6);
ui('pauseMode',({adventure:'雪道冒险',clinic:'动作练习',race:'电脑竞速',school:'新手课',free:'自由滑',career:'生涯赛'})[matchType]+'　/　'+strtime(s.t));
ui('pauseMap',adventure?journeyZone(s.d):course.name);ui('pauseSegment',adventure?bestText(s):SECTIONS[s.section]);
$('pauseFill').parentElement.hidden=adventure;
if(!adventure){
$('pauseFill').style.width=(clinic?Math.min(100,s.d/96*100):mileage(s.d)/survey().length*100)+'%';
all('.pauseTrack i',(b,i)=>b.style.left=(clinic?(i+1)*25:mileage(starts[i+1])/survey().length*100)+'%')
}
const extra=matchType==='race'?'第 '+ranking+' / '+(rivals.length+1)+' 名　·　罚时 +'+gatePenalty.toFixed(1)+' s':
matchType==='school'?'课程 '+Math.min(lesson+1,lessons.length)+' / '+lessons.length:'已滑 '+Math.round(s.snowMeters)+' m';
ui('intro',adventure?'已滑 '+Math.floor(s.d)+' m　·　剩余 '+s.hearts+' 颗心':clinic?'自动重复练习':extra+'　·　剩余 '+remainingMetres(s.d)+' m');
$('stats').innerHTML=[['技巧与旗门',s.points+s.chain],adventure?['补给',s.supplies]:clinic?['跳台落稳',s.rampLands]:['通过旗门',s.pass+' / '+(gates.length-gateOffset)],['干净换刃',s.turns],['花式完成',s.tricks],['最长刻滑',s.bestArc.toFixed(1)+' m'],['摔倒次数',s.fails]].map(([n,a])=>'<div>'+n+'<b>'+a+'</b></div>').join('');
pausePage(false);drawNow=true
}
function pausePage(data){
vis('pauseData',data);vis('pauseMain',!data);
ui('title',data?'本局数据':'已暂停');$('veil').classList.toggle('showData',data);
$(data?'dataBack':'continue').focus({preventScroll:true})
}
function pauseBack(){if(!$('pauseData').hidden)pausePage(false);else resume()}
function pauseKeys(e){
if(e.metaKey||e.ctrlKey||e.altKey)return;
const key=e.code;
if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(key)){
if(e.target.type==='range')return;
e.preventDefault();
const list=Array.from($('veil').querySelectorAll('.pauseStack button')).filter(b=>b.offsetWidth);
const i=list.indexOf(document.activeElement),dir=['ArrowDown','ArrowRight'].includes(key)?1:-1;
list[(i+dir+list.length)%list.length].focus();return
}
if(key==='Enter'&&e.target.tagName==='BUTTON')return;
const action={Escape:pauseBack,KeyP:resume,KeyH:openGuide,Space:resume,Enter:resume,KeyR:restartRun}[key];
if(action){e.preventDefault();if(!e.repeat)action()}
}
function drawPause(s){
const tall=innerWidth<=innerHeight*1.04;
hideOpponents();
const y=heightAt(s.d),heading=s.yaw*.62+.66*leadSign;
const r=tall?7.6:3.93*Math.max(1,1.42/cam.aspect);
cam.position.set(s.x-Math.sin(heading)*r,y-slopeAt(s.d)*r*Math.cos(heading)+1.1+s.loft*.73,-s.d+Math.cos(heading)*r);
cam.lookAt(s.x,y+.75+s.loft*.86,-s.d);
cam.fov=42;cam.updateProjectionMatrix();sky.position.copy(cam.position);
showTerrain(s.d);
animatePlayer(s,.24,false);frameDemo(tall,true);renderer.render(scene,cam);drawNow=false
}
$('pauseDetails').onclick=()=>pausePage(true);
$('dataBack').onclick=()=>pausePage(false);
$('pauseRestart').onclick=restartRun;
$('close').onclick=pauseBack;

function canScan(){return false}
function nearbyMaps(chosen){
const next=nextStation(chosen);
return next===chosen?[chosen]:[chosen,next]
}
function trailButton(){
return '<button type="button" class="allTrails">'+symbolArt('peaks')+'<strong>雪道图</strong><small>'+openStations().length+' / '+MAPS.length+' 已开</small></button>'
}
const starsFor=id=>[0,1,2].map(i=>save.stars[id]&(1<<i)?'★':'☆').join(' ');
const all=(query,fn)=>document.querySelectorAll(query).forEach(fn);
function refreshCourseHUD(){
all('#race i',(e,i)=>e.style.left=(Number.isFinite(starts[i+1])?mileage(starts[i+1])/survey().length*100:(i+1)*25)+'%')
}
function setMap(id){
if(!canRide(id)&&multi.room?.map!==id)id=1;
startID=0;if(id!==mapID||courseStyle!==styleKey()){setTrack(id);rebuild()}
clearParticles();state=setupCourse();drawNow=true;refreshCourseHUD()
}
function menuIdentity(){
ui('menuNick',save.nick);ui('menuLevel',grade()+'　LV.'+level())
}
function panel(title,html,type=''){
menuIdentity();
panelOpen=true;$('panel').className=type;ui('panelName',title);$('details').innerHTML=html;vis('panel',true);$('panel').firstElementChild.scrollTop=0;drawNow=true
}
function startAdventure(choice={}){
if(waitForMoves(()=>startAdventure(choice)))return;
adventureChoice=choice;closePanel();matchType='adventure';startID=0;play()
}
function weeklyLink(week,{name,d,bends,air}){
const base=location.protocol.startsWith('http')?location.origin+location.pathname:'https://xulilong.github.io/white_arc/';
return base+'#snow='+encodeURIComponent(JSON.stringify([week,name,d,bends,air]))
}
const trailSeals=[
'1 13 7 12 6 22M17 22 15 13 22 9M4 9 9 5 14 4 20 5 17 2M20 5 17 8',
'3 18 8 11 5 11 10 3 13 8M10 21 17 9 14 9 18 3 23 11 20 11 23 18 12 18M17 18 17 22',
'3 3 9 8 15 8 21 3 19 13 12 21 5 13 3 3M6 12 10 14M18 12 14 14M10 18 14 18',
'2 12 9 3 13 9 16 6 22 14M2 16 7 16 12 12 16 13 17 16 15 18 13 17M6 21 18 21 21 19 21 16',
'3 5 9 9 15 9 20 3 21 14 13 21 4 15 3 5M4 15 9 13 12 16 16 13 20 15M10 18 14 18',
'12 10 18 6 23 6 19 12 15 13 12 21 9 13 5 12 1 6 6 6 12 10M12 10 12 6 15 5',
'2 15 20 5M14 4 21 5 18 11M5 13 5 18 9 21 14 21 18 17 18 13 15 9 10 8 6 10',
'4 21 4 8 12 3 20 8 20 21M8 21 8 11 12 8 16 11 16 21M2 21 10 21M14 21 22 21',
'5 17 5 5 8 3 16 3 19 5 19 17 5 17M5 11 19 11M12 4 12 10M8 14 9 14M15 14 16 14M8 17 4 22M16 17 20 22M7 20 17 20',
'2 7 9 4 15 6 22 4 21 17 15 20 9 18 2 20 2 7M15 6 11 11 15 12 9 18',
'12 2 20 5 20 13 18 17 12 22 6 17 4 13 4 5 12 2M12 7 12 16M8 11 16 11',
'6 3 21 3M14 3 14 7M2 5 4 11 11 14 20 14 22 11 18 7 12 7 9 10 4 9M14 15 14 21 18 21',
'2 14 8 10 7 5 9 4 13 8 20 4 22 5 21 7 16 12 18 20 16 21 12 15 5 18 2 14',
'3 16 8 5 14 2 21 7 22 16 17 21 6 21 3 16M6 21 9 12 14 8 18 12 17 21M8 5 9 12M14 2 14 8',
'2 15 6 13 10 7 15 5 19 6 22 9 16 9 14 12 15 16 20 18M2 20 8 18 13 20 22 20',
'2 13 5 13 8 5 11 20 15 2 18 15 20 11 23 11',
'3 17 6 13 6 8 9 5 15 5 18 8 18 13 21 17 3 17M12 5 12 2M10 20 12 22 14 20',
'2 13 5 19 12 21 19 19 22 13 2 13M7 10 5 6 8 2M13 10 11 6 14 2M18 10 16 6 19 2',
'1 21 7 8 11 11 16 8 23 21 1 21M12 10 9 15 13 14 11 20M6 3 9 5M13 6 14 2M18 5 21 3',
'2 14 5 11 8 11 10 8 14 8 17 12 20 12 22 14 21 17 3 17 2 14M6 17 12 22 17 17M12 8 12 2M9 5 12 2 15 5',
'7 19 6 16 10 10 14 10 18 16 16 20 8 20 7 19M4 8 5 11M9 4 10 7M15 4 14 7M20 8 19 11',
'2 19 8 11 12 17 15 14 21 20 2 20M18 3 14 4 12 7 13 11 16 12 20 10 17 8 17 4',
'2 4 5 9 10 11M6 2 7 7 10 11 14 11 17 7 18 2M14 11 19 9 22 4M10 11 4 11 9 15 11 21 13 21 15 15 20 11 14 11',
'4 12 8 7 13 9 18 6M9 14 13 9 15 14 12 17M2 16 5 19 19 19 22 16M13 4 14 2 16 4 15 6 13 4'
];
function openBook(index=0){
const dlg=$('journeyDesk'),book=fieldBook(index);
const marks=book.cards.map(({id,name,own},j)=>{
const badge=artSVG('0 0 24 24','<path d="M'+trailSeals[id]+'"/>');
return '<div class="imprint'+(own?' found':'')+'"><small>'+(own?'✓':'◇')+'　'+('0'+(8*index+j+1)).slice(-2)+'</small>'+badge+'<b>'+name+'</b></div>'
});
dlg.innerHTML='<section class="snowBook"><button id="trekBack">‹　雪道冒险</button>'+
'<div class="trailBook"><div class="bookTitle"><h2>冒险图鉴</h2><em>'+book.total+' / '+logLabels.length+'</em></div>'+
'<div class="stampField">'+marks.join('')+'</div>'+
'<div class="bookFoot"><span>'+book.prize+'</span><button id="leafLeft" aria-label="上一页">‹</button><i>'+(index+1)+' / 3</i><button id="leafRight" aria-label="下一页">›</button></div></div></section>';
dlg.firstElementChild.style.backgroundImage='linear-gradient(#03132ccb,#05183093,#041127eb),url("'+atlasPhotos[[1,6,11][index]]+'")';
if(!dlg.open)dlg.showModal();
$('trekBack').onclick=()=>dlg.close();
$('leafLeft').onclick=()=>openBook((index+2)%3);
$('leafRight').onclick=()=>openBook((index+1)%3)
}
function openWeekly(){
const dlg=$('journeyDesk'),w=snowWeek(),board=weeklyResults(w);
const visitor=readChallenge(location.hash,w),canAdd=visitor&&!board.guests.some(g=>g.name===visitor.name&&byAdventure(g,visitor)<=0);
const ranks=[...(board.best?[{...board.best,me:true}]:[]),...board.guests].sort(byAdventure);
const date=new Date(w*604800000+4*86400000),period=(date.getUTCMonth()+1)+'月'+date.getUTCDate()+'日 起';
dlg.innerHTML='<button id="trekBack" aria-label="返回雪道冒险">‹　雪道冒险</button>'+
'<div id="weekTrack"><div><em>WEEK　'+period+'</em><h2>本周同线</h2><p>周一更新　·　距离 / 弧门 / 落稳</p>'+
(canAdd?'<button id="acceptRival">加入好友　'+safeName(visitor.name)+'　'+visitor.d+' m</button>':'')+
'<button id="weekPlay">开始挑战　»</button></div><div><h3>好友榜　<small>本机 · 分享链接比成绩</small></h3>'+
'<div class="weekRanks">'+(ranks.map((v,i)=>'<p class="'+(v.me?'own':'')+'"><i>'+(i+1)+'</i><b>'+safeName(v.name)+(v.me?' · 我':'')+'</b><strong>'+v.d+' m</strong><span>'+v.bends+' / '+v.air+'</span></p>').join('')||'<p>完成本周首滑，留下成绩</p>')+'</div>'+
(board.best?'<button id="shareBest">复制我的挑战链接　↗</button>':'')+'</div></div>';
if(!dlg.open)dlg.showModal();
$('trekBack').onclick=()=>dlg.close();
$('weekPlay').onclick=()=>{dlg.close();startAdventure({weekly:true})};
if(canAdd)$('acceptRival').onclick=()=>{weeklyEntry(w,visitor);commit();openWeekly()};
if(board.best)$('shareBest').onclick=async()=>{
const url=weeklyLink(w,board.best);
try{await navigator.clipboard.writeText(url);ui('shareBest','已复制　✓')}
catch{
const field=document.createElement('input');field.readOnly=true;field.value=url;
$('shareBest').replaceWith(field);field.select()
}
}
}
const soloArt=[["static/solo-sprint.webp?v=b824ae2709db24", "static/thumb-solo-sprint.webp?v=b061364255ff25"], ["static/solo-story.webp?v=9c01e2005dfe10", "static/thumb-solo-story.webp?v=73ec36585678c3"], ["static/solo-wild.webp?v=5720d172ce5c80", "static/thumb-solo-wild.webp?v=02ffacf8caf235"]];
let soloIndex=0;
const menuArrow='<svg aria-hidden="true" viewBox="0 0 30 40"><path d="M6 3h7l13 17-16 17H3l16-17Z" fill="currentColor"/></svg>';
const raceEntry=id=>'<button class="raceEntry" type="button" id="'+id+'">'+symbolArt('flag')+'竞速规则</button>';
function menuSolo(){
if(mode!=='ready'||multi.key)return;
multi.view='solo';
const stage=firstStory(),best=save.bestAdventure||0;
const options=[
['soloRace','电脑竞速','RACE','flag','3 名对手　/　自选赛道','选择赛道',()=>openTrails('cpu',canRide(mapID)?mapID:1)],
['hubStory','生涯模式','CAREER','crown',MAPS[stage].name+'　·　★ '+allStars()+' / '+MAPS.length*3,'选择章节',()=>openTrails('career',stage)],
['hubAdventure','雪道冒险','ENDLESS','peaks',best?'历史最佳　'+best.toLocaleString('en-US')+' m':'3 颗心　/　无限雪道','开始冒险',()=>startAdventure()]
];
const images=soloArt.map(layers=>layers.map(src=>'url('+src+')').join(','));
const arrow=menuArrow;
panel('单机模式',
'<div id="soloScene">'+options.map((o,i)=>'<div class="sceneFrame" style="background-image:'+images[i]+'"></div>').join('')+
'<div class="sceneShade"></div><div class="snowDust"></div>'+
'<button id="soloBack" aria-label="返回主大厅">'+arrow+'单机模式</button>'+
raceEntry('soloRules')+
'<div id="journeyLinks"><button id="trekBook">冒险图鉴</button><button id="trekWeek">每周挑战'+(readChallenge(location.hash,snowWeek())?' •':'')+'</button></div>'+
'<div id="soloFocus" aria-live="polite" aria-atomic="true"></div>'+
'<div id="soloStrip" role="group" aria-label="选择单机玩法">'+options.map(([id,name,en,icon],i)=>
'<button id="'+id+'" aria-pressed="false"><span style="background-image:'+images[i]+'"></span><b>'+name+'</b></button>'
).join('')+'</div>'+
'<button id="soloGo"><b></b>'+arrow+arrow+'</button></div>','soloMenu');
const screen=$('soloScene');
function focusMode(index){
soloIndex=(index+options.length)%options.length;
const [,title,en,icon,sub,action,launch]=options[soloIndex];
screen.dataset.scene=soloIndex;
all('.sceneFrame',(frame,i)=>frame.classList.toggle('on',i===soloIndex));
all('#soloStrip button',(b,i)=>b.setAttribute('aria-pressed',String(i===soloIndex)));
$('soloFocus').innerHTML='<div class="sceneType"><em>0'+(soloIndex+1)+'</em><i></i>'+en+'</div>'+
'<strong>'+title+'</strong><div class="soloMeta">'+symbolArt(icon)+sub+'</div>'+
(soloIndex===2?'<div class="supplyKey"><b>♥</b> 生存　<b>◆</b> 穿环　<b>ϟ</b> 加速</div>':'');
$('soloGo').firstElementChild.textContent=action;
$('soloGo').onclick=launch;vis('soloRules',!soloIndex);vis('journeyLinks',soloIndex===2)
}
$('trekBook').onclick=()=>openBook();
$('trekWeek').onclick=()=>openWeekly();
focusMode(soloIndex);
all('#soloStrip button',(b,i)=>b.onclick=()=>{
if(i===soloIndex)options[i][6]();
else{focusMode(i);pulse(455+i*86,.08,.03,750)}
});
swipeScene(screen,dir=>focusMode(soloIndex+dir));
$('soloBack').onclick=backPanel;$('soloRules').onclick=raceRules;
$('soloGo').focus({preventScroll:true})
}
function swipeScene(screen,turn){
let pointer=null;
screen.onpointerdown=e=>{
if(!e.isPrimary||e.button!==0||e.target.closest('button'))return;
pointer={x:e.clientX,y:e.clientY,id:e.pointerId};screen.setPointerCapture(e.pointerId)
};
screen.onpointerup=e=>{
if(e.pointerId!==pointer?.id)return;
const dx=e.clientX-pointer.x,dy=e.clientY-pointer.y;pointer=null;
if(abs(dx)>Math.max(36,abs(dy)*1.4))turn(dx<0?1:-1)
};
screen.onpointercancel=()=>{pointer=null};
}
function soloKey(e){
if(e.altKey||e.metaKey||e.ctrlKey)return;
if(e.code==='ArrowLeft'||e.code==='ArrowRight'){
e.preventDefault();
if(!e.repeat){
$('soloStrip').children[(soloIndex+(e.code==='ArrowLeft'?2:1))%3].click();
$('soloGo').focus({preventScroll:true})
}
}else if((e.code==='Space'||e.code==='Enter')&&!$('soloScene').contains(e.target)){
e.preventDefault();if(!e.repeat)$('soloGo').click()
}
}
function backPanel(){
if(multi.key)return;
if(multi.view==='soloRules'){menuSolo();return}
if(multi.view==='roomForm'||multi.view==='rules'){menuRaces();return}
closePanel()
}
function closePanel(){
if(multi.key)return;
if(multi.sending)friends?.close();
multi.view='';vis('dismiss',true);panelOpen=false;vis('panel',false);drawNow=true
}
function showProfile(){
const stars=allStars(),max=level()===50;
const track=levels.map(([points,title])=>'<span class="'+(points<=Math.max(0,save.summit)?'passed ':'')+(grade()===title?'now':'')+'"><i></i>'+title+'<small>'+points+' 分</small></span>').join('');
const records=openStations().filter(i=>save.stars[i]||save.times[i+'-race-0']||save.priorTimes?.[i+'-race-0']||i===mapID).map(i=>{
const best=save.times[i+'-race-0'],prior=save.priorTimes?.[i+'-race-0'];
return '<div>'+courseArt(i)+'<strong>'+MAPS[i].name+'</strong><span>'+starsFor(i)+'</span><b>'+(best?strtime(best):prior?'旧版 '+strtime(prior):'未完赛')+'</b></div>'
}).join('');
panel('滑手档案','<div class="riderCard">'+helmetArt(save.worn,save.lensID)+'<div><b>'+safeName(save.nick)+'</b><small>'+(save.avatar==='woman'?'女滑手':'男滑手')+' · 单板　LV. '+level()+'　'+(max?'MAX':xpText())+'</small>'+
'<div class="meter"><em style="width:'+(max?100:xpPercent())+'%"></em></div></div><strong>'+grade()+'<small>雪峰分 '+save.summit+' · '+save.rankedWins+' 胜</small></strong></div>'+
'<div class="rankTrail">'+track+'</div><div class="passStats">'+
[['累计雪时',snowTime()],['累计里程',odometer()],['完赛',save.runs],...['刻滑','换刃','压转','落地','旗门'].map((n,i)=>[n,save.skill[i]])].map(([n,v])=>'<div>'+n+'<b>'+v+'</b></div>').join('')+'</div>'+
'<div class="recordTitle">生涯 '+stars+' ★　/　竞速最佳成绩</div><div class="records">'+records+'</div>'+
'<small class="localHint">'+(stored?'进度保存在当前浏览器':'本机存储不可用，关闭后进度将丢失')+'</small>','profilePage')
}
function applySettings(){
showSound();
document.body.classList.toggle('flip',save.swap);document.body.classList.toggle('large',save.buttons>1);
lowQuality=save.detail==='low'||(smallDevice&&save.detail==='auto');
resolution=save.detail==='low'?.69:save.detail==='high'?1:smallDevice?.88:1;resize();drawNow=true;
feel=save.feel;all('[data-feel]',b=>b.classList.toggle('sel',+b.dataset.feel===feel))
}
function settings(){
let data=[['画面','detail',['流畅','自动','精细'],['low','auto','high']],['转向响应','feel',['柔和','标准','灵敏'],[.77,1,1.22]],['方向杆位置','swap',['左手','右手'],[false,true]],['触控尺寸','buttons',['标准','放大'],[1,1.15]]];
const icons=['M3 5h18v12H3zm5 15h8M12 17v3','M3 14q2-9 9-9t9 9M12 14l5-6M10 18h4','M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4','M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6M9 9h6v6H9z'];
panel('滑行设置',data.map(([t,id,names],j)=>'<div class="options"><b>'+artSVG('0 0 24 24','<path d="'+icons[j]+'"/>')+t+'</b>'+names.map((n,i)=>'<button data-opt="'+j+'" data-value="'+i+'">'+n+'</button>').join('')+'</div>').join('')+'<div id="lobbyMix" class="mixControls"></div><p id="settingHint" role="status"></p><div class="settingsActions"><button id="careOpen"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l9 4v6q0 6-9 10-9-4-9-10V6zM8 12l3 3 5-6"/></svg>健康与安全<b>›</b></button><button class="go" id="settingsDone">完成　✓</button></div>','setupPage');
volumeControls($('lobbyMix'));
function showOpt(last=0){
all('[data-opt]',b=>{
const [label,k,,v]=data[+b.dataset.opt],picked=save[k]===v[+b.dataset.value];
b.classList.toggle('chosen',picked);b.setAttribute('aria-pressed',String(picked));
b.setAttribute('aria-label',label+' · '+b.textContent);
b.onclick=()=>{save[k]=v[+b.dataset.value];commit();applySettings();requestHD();showOpt(+b.dataset.opt)}
});
ui('settingHint',[
{low:'优先保证帧率，适合性能有限的手机。',auto:'根据滑行帧率自动调整清晰度，旋转屏幕时会暂停单人滑行。',high:'优先显示雪面和装备细节，可能增加耗电。'}[save.detail],
'柔和适合长弯，灵敏适合快速连续换刃。',save.swap?'右手控制方向，左手做动作。':'左手控制方向，右手做动作。',
save.buttons>1?'手机动作键已放大，便于双手操作。':'使用标准尺寸，留出更多雪道视野。'
][last])
}
$('careOpen').onclick=()=>care.settings();
$('settingsDone').onclick=closePanel;
showOpt()
}
function initLobby(){
volumeControls($('pauseMix'));applySettings();applyKit(save);
$('prefs').onclick=settings;
$('dismiss').onclick=backPanel;$('panel').onclick=e=>{if(e.target===$('panel'))backPanel()};
$('phone').onclick=()=>panel('手机试玩','<img class="qrcode" src="/phone.png" alt="同一局域网试玩二维码"><p>手机连接这台电脑所在的 Wi-Fi，扫码后用浏览器打开。请保持电脑唤醒和试玩服务运行。</p>');
refreshCourseHUD()
}


function racePages(touch,ranked){
const tuck=touch?'上推收身':'按 W 收身';
const pages=[
['gate','旗门','精准过门','GATE RUN','flag','过门 <b>+100 分</b>，漏门罚 <strong>1.5 秒</strong>','冲线用时加上罚时，用时最短获胜'],
['line','换刃','回弹连冲','EDGE BOOST','edge','蓝门走内线，紫门向弯内刻滑 <b>3.5 米</b> 提速','换刃后松刃回中，满能'+(touch?'点「冲」':'按 J')+' 续冲 <b>0.45 秒</b>'],
['chase','追击','借风反超','SLIPSTREAM','slip','紧跟对手 <b>0.8 秒</b>，变线加速','落后 <b>16 米</b> 以上，连过两门再'+tuck],
['butter','平花','压转提速','BUTTER','turn',(touch?'点「花」':'按 K 或 L')+' 转 <b>180°</b>，连按两次转 <b>360°</b>','每 <b>85 米</b> 可提速一次，转一圈加速更久'],
['air','跳台','腾空喷射','BIG AIR','jump',(touch?'按住「跳」横拖':'按住空格 + C')+'，离台后松开，落稳加速 <b>2.2 秒</b>','转体落稳后'+tuck+'，<b>28 米</b> 内穿金门满能']
];
if(ranked)pages.push(['rank','排位','雪峰对决','RANKED','crown','<b>1v1</b> 比总用时，<b>3v3</b> 比全队总分','第 1 至 6 名得 <b>6 至 1 分</b>，未完赛得 0 分']);
return pages
}
function briefKey(e){
if(e.altKey||e.metaKey||e.ctrlKey)return;
const dir=e.code==='ArrowLeft'?-1:e.code==='ArrowRight'?1:0;
if(!dir)return;
e.preventDefault();
const tabs=Array.from($('briefNav').children);
if(!e.repeat){
const current=tabs.findIndex(btn=>btn.getAttribute('aria-pressed')==='true');
tabs[(current+dir+tabs.length)%tabs.length].click();
$('briefNext').focus({preventScroll:true})
}
}
function raceRules(){
const solo=multi.view==='solo',pages=racePages(touchUI,!solo);
multi.view=solo?'soloRules':'rules';
const icons={edge:drills[0].icon,turn:drills[3].icon,jump:drills[8].icon,slip:'M5 8h13l7 8-7 8H5m1-8h13M21 8l7 8-7 8'};
const icon=k=>icons[k]?artSVG('0 0 32 32','<path d="'+icons[k]+'" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>'):symbolArt(k);
const back=solo?'单机模式':'联机竞技';
panel('竞速规则',`<div id="briefScene">
<div class="briefHill"></div><div class="snowDust"></div>
<button id="confirmPlay" aria-label="返回${back}">${menuArrow}竞速规则</button>
<div id="briefCount"></div>
<div id="briefCard" aria-live="polite" aria-atomic="true"></div>
<div id="briefNav" role="group" aria-label="规则章节">${pages.map(([,label,,,key])=>`<button>${icon(key)}<span>${label}</span></button>`).join('')}</div>
<button id="briefNext"><b></b>${menuArrow+menuArrow}</button>
</div>`,'soloMenu');
const screen=$('briefScene');
screen.querySelector('.briefHill').style.backgroundImage=[atlasPhotos[sectorOf(mapID)]].map(src=>'url('+src+')').join(',');
let at=0;
function show(i){
at=(i+pages.length)%pages.length;
const [id,,title,en,,a,b]=pages[at];
screen.dataset.chapter=id;
$('briefCount').innerHTML=`<b>0${at+1}</b> / 0${pages.length}`;
$('briefCard').innerHTML=`<div class="briefCopy"><div class="sceneType"><i></i>${en}</div><strong>${title}</strong>
<div class="briefLine">${a}</div><div class="briefLine">${b}</div></div>
<div class="briefVisual">${id==='rank'?teamExample():raceDiagram(id)}</div>`;
all('#briefNav button',(btn,j)=>btn.setAttribute('aria-pressed',String(at===j)));
$('briefNext').firstElementChild.textContent=at===pages.length-1?'返回'+back:'下一项'
}
function select(i){show(i);pulse(540+at*48,.07,.026,780)}
all('#briefNav button',(btn,i)=>btn.onclick=()=>select(i));
$('confirmPlay').onclick=backPanel;
$('briefNext').onclick=()=>at===pages.length-1?backPanel():select(at+1);
swipeScene(screen,dir=>select(at+dir));show(0);
$('briefNext').focus({preventScroll:true})
}
function teamExample(){
const squad=(name,places)=>`<div><strong>${name}</strong><span>${places.map(p=>7-p).join(' + ')} = </span><b>${places.reduce((s,p)=>s+7-p,0)}</b></div>`;
return `<div class="briefTeams"><small>3v3　·　示例</small>${squad('冰川队',[1,3,5])}${squad('焰峰队',[2,4,6])}<em>雪峰分　胜 +1　负 −1　平 0</em><small>好友房不计分</small></div>`
}
function raceDiagram(id){
const cyan='#61faff',lime='#e1ff45',gold='#ffd653',violet='#cf91ff';
const gate=(x,y,scale,c=cyan)=>`<g transform="translate(${x} ${y}) scale(${scale})" color="${c}">
<path d="M-82 0H82" stroke="currentColor" stroke-width="6"/><path d="M-72 -90H72V0H-72Z" fill="url(#passRail)"/>
${[-1,1].map(n=>`<g transform="scale(${n} 1)">
<path d="M65 1 103 13H140L77 -2" fill="#092349" opacity=".4"/>
<path d="M67 0V-98H76V0Z" fill="#123457" stroke="currentColor" stroke-width="2"/>
<path fill="currentColor" d="M72-98h29v77H72Z"/><path fill="#06224e" d="M76-71l17-12v9l-10 7 10 7v9L76-63Zm0 21L93-62v9l-10 7 10 7v9L76-42Z"/>
<path stroke="white" d="M68-97v94M74-96h25" stroke-width="2"/>
</g>`).join('')}</g>`;
const badge=(x,y,text,c=lime,w=140)=>`<g transform="translate(${x} ${y}) rotate(-4)"><path d="M0 0h${w}l-11 42H-11Z" fill="#001733" stroke="${c}" stroke-width="1.6"/><text x="${w/2-5}" y="30" text-anchor="middle" font-size="25" font-weight="950" font-style="italic" fill="${c}">${text}</text></g>`;
const trail=(path,c=lime,secondary=false)=>`<g fill="none" stroke="${c}" stroke-linecap="round">
<path d="${path}" stroke-width="33" opacity=".12"/><path d="${path}" stroke-width="13" opacity=".35"/>
<path d="${path}" stroke-width="6" ${secondary?'stroke-dasharray="9 14"':''}/>
${secondary?'':`<path d="${path}" stroke="#fff" stroke-width="2"/><g class="lineRider">
<animateMotion path="${path}" dur="3.35s" rotate="auto" repeatCount="indefinite"/>
<circle r="23" fill="${c}" fill-opacity=".24" stroke-width="1"/>
<path d="M-16-14 20 0-16 14-9 0Z" fill="${c}" stroke="#062542" stroke-width="3"/>
</g>`}</g>`;
let action;
if(id==='gate'){
action=gate(326,106,.54)+gate(196,206,.81)+gate(282,327,1.07)+
'<path d="M286 319Q74 264 97 198L118 139" stroke="#ff969b" stroke-dasharray="7 9" stroke-width="5" fill="none"/><path d="m83 185 24 24m0-24-24 24" stroke="#ff969b" stroke-width="6"/>'+
trail('M207 376C258 352 337 344 282 301S112 237 196 186 394 146 302 80')+
badge(402,231,'+100 分')+badge(41,85,'漏门 +1.5 s','#ff989d',169)
}else if(id==='line'){
action=gate(193,206,.82)+gate(401,211,.83,violet)+
trail('M210 375Q132 280 193 193T299 68',cyan,true)+
trail('M210 375C225 315 424 273 401 200S270 170 299 68',violet)+
badge(38,72,'内线',cyan,100)+badge(375,77,'刻滑提速',violet,151)+badge(303,316,'+0.45 s')
}else if(id==='chase'){
action=gate(266,271,1.02)+gate(261,164,.66)+
'<path d="M267 98 187 334H349Z" fill="url(#slipCone)"/>'+
trail('M269 326 264 63','#ff9271',true)+trail('M269 359Q275 233 261 177C254 126 144 173 149 72')+
badge(343,94,'0.8 s 跟滑',gold,163)+badge(29,170,'变线',cyan,103)
}else if(id==='butter'){
action=trail('M283 375Q222 258 298 46',cyan,true)+
'<g transform="translate(271 218) scale(1 .72)"><path d="M143 8a143 111 0 1 1-63-101" fill="none" stroke="#e3ff57" stroke-width="8" stroke-linecap="round"/>'+
'<path d="M56-88 103-77 74-119Z" fill="#e3ff57"/><g class="butterDeck">'+
'<rect x="-22" y="-119" width="44" height="238" rx="21" fill="#072546" stroke="#e3f8ff" stroke-width="4"/>'+
'<path stroke="#6ffff9" stroke-width="9" d="M-19-88 19-98M-19-73 19-83M-19 91 19 81"/>'+
'<path d="m-20-52 40 8v21l-40-8Zm0 88 40-8v21l-40 8Z" stroke="white" stroke-width="3" fill="#659cbc"/></g></g>'+
badge(23,76,'180° 能量 +20',cyan,202)+badge(345,85,'360° 能量 +30',lime,205)+badge(320,319,'间隔 85 m',cyan,164)
}else{
action=gate(401,168,.76,gold)+
'<path fill="#173966" stroke="#9be7ff" stroke-width="2" d="M65 318H204L258 234V306L204 329H65Z"/><path fill="#c8efff" d="M65 318Q108 291 129 234H258Q243 280 204 318Z"/><path fill="#1394d8" d="M130 283l47-21 29 21-34-10Z"/>'+
trail('M60 359Q154 322 192 234Q289 -18 401 157L442 86')+
badge(71,91,'落稳 +2.2 s',lime,178)+badge(342,233,'28 m 金门',gold,166)
}
return artSVG('0 0 560 400',`<defs>
<linearGradient id="snowLane" x2="0" y2="1"><stop stop-color="white" stop-opacity="0"/><stop offset=".28" stop-color="#abe0ff" stop-opacity=".48"/><stop offset=".78" stop-color="#6ba2d1" stop-opacity=".51"/><stop offset="1" stop-color="#1f76ca" stop-opacity="0"/></linearGradient>
<linearGradient id="passRail" x2="0" y2="1"><stop stop-color="white" stop-opacity="0"/><stop offset="1" stop-color="white" stop-opacity=".36"/></linearGradient>
<linearGradient id="slipCone" x2="0" y2="1"><stop stop-color="#ffc498"/><stop offset="1" stop-color="#ff845e" stop-opacity="0"/></linearGradient>
</defs><path d="M156 0H386L559 400H1Z" fill="url(#snowLane)"/>
<path d="M145 50 18 351M401 50 543 351" stroke="#bcf7ff" stroke-width="2" opacity=".6" stroke-dasharray="12 10"/>
${action}`,'raceLines')
}

const atlasColors=['#74ffcf','#69d7ff','#ffae5b','#d9acff'];
const atlasMarks=['●','■','▲','◆'];
const atlasPhotos=["static/peak-0.webp?v=c905b67b130c8b", "static/peak-1.webp?v=76ca42f0ffb0c6", "static/peak-2.webp?v=dd42b23908aa81", "static/peak-3.webp?v=26c984c1e0694d", "static/peak-4.webp?v=a68bd708628ef6", "static/peak-5.webp?v=b287f492b12626", "static/peak-6.webp?v=63b0d5731f30ca", "static/peak-7.webp?v=d4c01506ea9548", "static/peak-8.webp?v=c518ef4abb589b", "static/peak-9.webp?v=06d18e9ea78dfe", "static/peak-10.webp?v=50f4d2b65143ea", "static/peak-11.webp?v=61ea8cec56a7b0", "static/peak-12.webp?v=ae1cb855273743", "static/peak-13.webp?v=9df29e32bfbb81", "static/peak-14.webp?v=3c746a57c253a1", "static/peak-15.webp?v=9ae5873bb5f2a6"];
const atlasPlaces=['月牙港湾','跨河石桥','海角石峰','海岸雪槽','红缆冰川','蓝冰洞','樱花鸟居','松林双桥','天池雪碗','云端飞台','深峡吊桥','极光天文台','货港吊塔','红钢栈桥','温泉地谷','钢厂夜场'];
const skiLines=[
'2853366145735275 1942185717722182 4625483658466856 15252132194314531473 36243441435451586464 25153022283630485364 3007261623231525 35134323463252526464',
'4953465942653166 7965686959876897 67175428373829423665 8119923290507965 76226331473845534362 8327753876526368 6908541827332942 6908712572295645',
'0248135329624177 1556326447745789 1534354849566084 07211734224735525472 11203532494755596774 5520755079579480 30104531483853645979 38174525513065448066',
'2836205317661080 5159586976768785 46265237504457706282 50326343565471769182 36293444396139704487 45276141725685709383 2714222811390248 48195130563667488466',
'26392451386627791791 415632692596 49194636324721510774 85376742494841565067 84257242565443645581 6932674760664797 25093019313525423247 68167623563238413556',
'3659486759826989 73276936974786586765 16302941445258596978 31235334604177598178 70097021533646544267 06172233374752797294 38084616432230294342 78126027534666528460',
'1661267235805289 78508063687077798194 38072327143207451462 91187830734479516275 49235345415031664577 73085429414330462858 59096220634249526767 41083721433424543166',
'14502066277635774481 86557964817391899596 19252734214513531459 54224840365136574576 92547559726776778790 20303738384944545156 200720182236 9413882699438655',
'2754316344753891 5632625661695490 36172335293839483463 80097620512739583380 32163528293541563676 45223533454859695985 24081421202922383646 34104715402046263235',
'3015563533421455 607956834697 65195433464129481259 84197332574052846487 8010682157333450 9118764476645090 11092137284338713294 88139322773880666189',
'35216238415041596577 29501956277138724288 49225631514035515068 71146138555353663788 55094424223321393950 61114527373851454562 23084128473541583664 32143926563358455670',
'4260457352816592 7745666070697895 43223139154405522181 48233736323920453072 64196526683859534275 81197235694664517581 48185222453350394749 58176032684270605473',
'3666367242785084 615049656378 63424652475935652978 73457652635956725184 63177228723662695378 76227634605152625477 70215130554433503966 92087726674162645477',
'4358556972736995 715478737894 22204944545354747893 58336147685775657891 38165429484549575362 65157733744662706472 40094424443851435255 57085122542857455762',
'4264557163787995 6655526871788094 47164733424952606278 87276843624961776888 48335846505557696572 72095126423240455063 37153129283939485466 55155323513247365542',
'2957466656725190 4638695568615372 43346143635647576285 77526868637645914696 82127832624556625570 87187233714757545160 39093118433149455550 58124924583465485365'
];
function atlasPath(code,id){
const anchors=code.match(/..../g).map(v=>[+v.slice(0,2)*10,+v.slice(2)*5]);
const points=[],m=MAPS[id],end=anchors.length-1;
for(let j=0;j<=80;j++){
const t=j/80,k=Math.min(end-1,Math.floor(t*end)),u=t*end-k;
const [a,b,c,d]=[-1,0,1,2].map(i=>anchors[clamp(k+i,0,end)]);
const coord=i=>b[i]+.5*u*(c[i]-a[i]+u*(2*a[i]-5*b[i]+4*c[i]-d[i]+u*(3*(b[i]-c[i])+d[i]-a[i])));
points.push([Math.round(coord(0)+centerAt(t*m.len,id)*.36*Math.sin(t*PI)),Math.round(coord(1))])
}
return points
}
function localAtlas(){
const used=[],lines=[];
const tall=atlasTall.matches;
const box=atlasPan.getBoundingClientRect(),ww=box.width||innerWidth,hh=box.height||innerHeight;
const width=tall?Math.min(355,123000/ww):Math.max(119,111000/ww),height=Math.max(40,23500/hh);
const minY=tall?43:114,maxY=tall?441:310;
skiLines[areaIndex].split(' ').forEach((code,i)=>{
const route=atlasPath(code,atlasIds()[i]);
let choice=null,best=Infinity;
for(let k=6;k<=76;k+=5){
const [u,v]=route[k];
for(let dy=-5;dy<=5;dy++)for(let dx=-7;dx<=7;dx++){
const x=clamp(u+dx*width*.36,width*.71,1000-width*.71),y=clamp(v-height*.5+dy*height*.55,minY,maxY);
if(used.some(([l,t])=>abs(l-x)<width&&abs(t-y)<height))continue;
const loss=Math.hypot(x-u,2*(y+height*.47-v))+abs(43-k)*.93;
if(loss<best){choice=[x,y,u,v];best=loss}
}
}
const [x,y,u,v]=choice||[i%2?745:255,minY+Math.floor(i/2)*(maxY-minY)/3,...route[42]];
used.push([x,y]);lines.push([x,y,'M'+route.join(' L'),u,v])
});
return lines
}

let atlasLines=[];
const trailMap=$('trailMap'),atlasPan=$('atlasPan'),atlasArt=$('atlasArt');
const atlasTall=window.matchMedia('(max-aspect-ratio: 9/10)');
const lowMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
let atlasMode='',atlasIndex=0,atlasFlight=null;
let areaIndex=0;
const atlasIds=()=>districts[areaIndex];
function mountainNav(){
const basin=areaIndex>>2;
const button=(k,i,name,active)=>'<button type="button" data-'+k+'="'+i+'" aria-pressed="'+active+'">'+name+'</button>';
$('basinTabs').innerHTML=valleys.map((name,i)=>button('basin',i,name,i===basin)).join('');
$('peakTabs').innerHTML=ranges.slice(basin*4,basin*4+4).map((name,i)=>{
const id=basin*4+i;
return button('peak',id,name+(districts[id].some(canRide)?'':symbolArt('lock')),id===areaIndex)
}).join('');
$('atlasSeals').innerHTML=atlasIds().map(id=>'<i class="'+(canRide(id)?'earned':'')+'"></i>').join('');
trailMap.dataset.basin=basin;
}
$('mountainNav').onclick=e=>{
const tab=e.target.closest('button');if(!tab||atlasFlight)return;
const basin=Number(tab.dataset.basin);
if(Number.isFinite(basin)&&basin===(areaIndex>>2))return;
areaIndex=Number.isFinite(basin)?basin*4:+tab.dataset.peak;
const list=atlasIds();
atlasIndex=Math.max(0,list.findIndex(i=>canRide(i)&&(atlasMode!=='career'||save.stars[i]!==7)));
drawAtlas();pulse(710,.12,.03,940)
};
function drawAtlas(){
if(!trailMap.open||atlasFlight)return;
mountainNav();
const width=1000,height=500,lines=atlasLines=localAtlas(),art=[atlasPhotos[areaIndex]];
atlasPan.style.backgroundImage=art.map(src=>'url("'+src+'")').join(',');
atlasArt.setAttribute('viewBox','0 0 '+width+' '+height);
atlasArt.innerHTML=lines.map(([x,y,d,u,v],i)=>{
const id=atlasIds()[i],tier=i>>1;
return '<g data-route="'+i+'" style="--trail:'+atlasColors[tier]+'" class="'+(canRide(id)?'open':'locked')+'">'+
'<path class="bed" d="'+d+'"/><path class="line" d="'+d+'"/><path class="sparkle" d="'+d+'" pathLength="100"/><path class="hit" d="'+d+'"/><line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'"/><circle cx="'+u+'" cy="'+v+'" r="3.8"/></g>'
}).join('');

$('atlasPins').innerHTML=lines.map(([x,y],i)=>{
const id=atlasIds()[i],m=MAPS[id],tier=i>>1,locked=!canRide(id);
const big=terrainPlans[id].some(([kind])=>kind==='big');
return '<button type="button" data-trail="'+id+'" style="left:'+100*x/width+'%;top:'+100*y/height+'%;--trail:'+atlasColors[tier]+'" aria-label="'+m.name+' '+m.grade+(big?' 大跳台':m.ridge?' 临崖':'')+(locked?' Lv.'+m.unlock+' 解锁':'')+'"><span><b>'+atlasMarks[tier]+'</b>'+m.name+(big?'<em class="airPin">↗</em>':'')+(locked?symbolArt('lock'):'')+'</span><i></i></button>'
}).join('');
all('#atlasPins button',(b,i)=>b.onclick=()=>selectTrail(i));
selectTrail(atlasIndex,true)
}
function selectTrail(index,initial=false){
if(atlasFlight)return;
atlasIndex=index;
const id=atlasIds()[index],m=MAPS[id],tier=index>>1,open=canRide(id),race=atlasMode==='cpu'||atlasMode==='race'||atlasMode==='host';
const time=save.times[id+'-'+(atlasMode==='host'?'lan':race?'race':atlasMode)+'-0'];
all('#atlasPins button',(el,i)=>el.setAttribute('aria-pressed',String(i===index)));
const width=1000,height=500,point=atlasLines[index];
all('#atlasArt g',(g,i)=>{
g.classList.toggle('lit',i===index);
const d=g.querySelector('.hit').getAttribute('d');
for(const path of g.querySelectorAll('path:not(.hit)'))path.setAttribute('d',d)
});
atlasPan.style.transformOrigin=(25+50*point[0]/width)+'% '+(25+50*point[1]/height)+'%';
trailMap.style.setProperty('--trail',atlasColors[tier]);
const kickers=terrainPlans[id].filter(([k])=>k==='big').length;
$('atlasGrade').innerHTML='<b>'+atlasMarks[tier]+' '+m.grade+'</b><span>'+atlasPlaces[areaIndex]+'　·　'+(m.ridge?'临崖山道':kickers?'大跳台 × '+kickers:m.theme)+'</span>';
ui('atlasName',m.name);
const info=survey(id);
$('atlasMeta').innerHTML=[['全长',Math.round(info.length),'m'],['道宽',Math.round(info.narrow)+'–'+Math.round(info.wide),'m'],['落差',m.drop,'m'],['平均坡度',info.avg.toFixed(1),'°'],['最大坡度',info.maximum.toFixed(1),'°']].map(([n,v,unit])=>'<span>'+n+'<b>'+v+'<em>'+unit+'</em></b></span>').join('');
const featuresAt=terrainPlans[id].filter(([kind])=>['big','jump','box','rail'].includes(kind));
const flags=featuresAt.map(([kind,t])=>{
const x=t*240,y=5-48*elevation(m,m.len*t)/m.drop;
return '<path d="M'+x+' '+y+'v-9h6l-2 4h-4" fill="#ffdb61" stroke="#ffdc6a" stroke-width="1.8"/>'
}).join('');
const marker=info.steepAt/m.len*240;
const markerY=5-48*elevation(m,info.steepAt)/m.drop;
ui('atlasRecord',!open?'还差 '+(xpAt(m.unlock)-save.xp)+' XP':time?'个人最佳　'+strtime(time):race?(m.raceGates||[34,18,31][id])+' 道旗门':(m.lift||m.sections[0])+'　→　'+m.sections[3]);
const dots=Array.from({length:81},(_,i)=>i*3+','+(5-48*elevation(m,m.len*i/80)/m.drop).toFixed(1)).join(' ');
$('atlasProfile').innerHTML=artSVG('0 0 240 60','<path d="M0 59H240" stroke="currentColor" opacity=".6" stroke-dasharray="4 4"/><polygon points="0,59 '+dots+' 240,59" fill="currentColor" opacity=".13"/><polyline points="'+dots+'" fill="none" stroke="currentColor" stroke-width="3"/>'+flags+'<circle cx="'+marker+'" cy="'+markerY+'" r="5" stroke="#10253c" fill="white"/>');
const go=$('atlasGo');go.disabled=!open;
go.innerHTML=!open?symbolArt('lock')+' Lv.'+m.unlock+' 解锁':(atlasMode==='cpu'?'开始竞速':race?'选为赛道':atlasMode==='career'?'开始挑战':'开始滑行')+'<svg viewBox="0 0 29 24"><path fill="currentColor" d="M2 3h7l6 9-10 9h-6l10-9zM14 3h7l6 9-10 9h-7l10-9z"/></svg>';
vis('atlasSection',!race&&open);
ui('atlasSection',atlasMode==='career'?'章节任务':'分段练习');
if(atlasMode==='career'&&open)ui('atlasRecord','第 '+(stations.indexOf(id)+1)+' 站　'+starsFor(id)+'　'+(m.goals.find((_,i)=>!(save.stars[id]&(1<<i)))||'三星达成'));
if(!initial){
pulse(540+index*32,.085,.025,870);
if(!lowMotion.matches)$('atlasName').animate?.([{opacity:0,transform:'translateX(-.24em)'},{opacity:1,transform:'none'}],{duration:210,easing:'ease-out'})
}
}
const trailBrief=$('trailBrief');
const atlasHeading=()=>atlasMode==='cpu'?'电脑竞速 · 选择赛道':atlasMode==='career'?'生涯 · 雪刃之上':atlasMode==='free'?'自由滑 · 雪道图':'选择赛道';
function openTrails(context,selected=mapID){
if(mode!=='ready'||trailMap.open)return;
atlasMode=context;areaIndex=sectorOf(selected);atlasIndex=atlasIds().indexOf(selected);
ui('trailHeading',atlasHeading());
ui('atlasCount',context==='career'?'★ '+allStars()+' / '+MAPS.length*3:'Lv.'+level()+'　'+openStations().length+' / '+MAPS.length);

trailMap.showModal();drawAtlas();
$('atlasPins').children[atlasIndex].focus({preventScroll:true})
}
function closeTrails(){
if(trailBrief.open)trailBrief.close();
if(atlasFlight)endFlight();
if(trailMap.open)trailMap.close()
}
function launchTrail(section=0){
const id=atlasIds()[atlasIndex];
if(!trailMap.open||!canRide(id)||mode!=='ready'||atlasFlight)return;
closeTrails();
if(atlasMode==='host'){if(multi.room?.phase==='waiting'&&isHost(multi.room))changeRoomTrail(id);return}
if(atlasMode==='race'){selectRoomMap(id);return}
if(panelOpen)closePanel();
matchType=atlasMode==='cpu'?'race':atlasMode;setMap(id);startID=section;play(atlasMode==='cpu')
}
function showTrailBrief(){
const id=atlasIds()[atlasIndex],m=MAPS[id],career=atlasMode==='career';
if(!canRide(id)||atlasFlight||(!career&&atlasMode!=='free'))return;
ui('briefKicker',career?'CHAPTER　'+String(stations.indexOf(id)+1).padStart(2,'0')+'　/　章节任务':'FREE RIDE　/　选择起滑点');
ui('briefHeading',m.name);
ui('briefStory',career?m.story:'');
vis('briefStory',career);vis('briefPlay',career);
const info=survey(id);
$('briefRoutes').innerHTML=career?m.goals.map((goal,i)=>{
const met=!!(save.stars[id]&(1<<i));
return '<div class="briefRow'+(met?' achieved':'')+'"><strong>'+(met?'★':'☆')+'</strong>'+goal+'<small>'+(met?'已达成':'待挑战')+'</small></div>'
}).join(''):m.sections.map((name,i)=>
'<button class="briefRow" data-section="'+i+'"><strong>0'+(i+1)+'</strong>'+name+'<small>'+(i?'剩余':'全程')+' '+Math.round(info.length-info.chain[m.start[i]])+' m</small><b>›</b></button>'
).join('');
trailBrief.showModal()
}
$('briefRoutes').onclick=e=>{
const button=e.target.closest('[data-section]');
if(button&&atlasMode==='free')launchTrail(+button.dataset.section)
};
$('briefPlay').onclick=()=>launchTrail();
$('briefClose').onclick=()=>trailBrief.close();
trailBrief.onclick=e=>{if(e.target===trailBrief)trailBrief.close()};

function beginFlight(){
if(atlasFlight||!trailMap.open||mode!=='ready'||lost)return;
const id=atlasIds()[atlasIndex],active=mapID;
if(id!==active){setTrack(id);try{rebuild(true)}finally{setTrack(active)}}
changeHorizon(sectorOf(id));
atlasFlight={id,progress:0,held:false,last:0};
mount.visible=false;clearParticles();document.body.classList.add('scouting');
vis('flightHUD',true);ui('trailHeading',MAPS[id].name);ui('flightName',MAPS[id].sections[0]);
$('flightBar').value=0;$('atlasClose').focus();drawFlight(performance.now())
}
function drawFlight(now){
const f=atlasFlight,m=MAPS[f.id],bar=$('flightBar');
if(!f.held&&f.last)f.progress=Math.min(1,f.progress+clamp((now-f.last)/1000,0,.09)*57/m.len);
f.last=now;
const d=f.progress*m.len,p=d-12,far=d+24;
const h=t=>elevation(m,t),c=t=>centerAt(t,f.id);
cam.position.set(c(p),h(p)+9.5,-p);
cam.fov=portrait?68:55;cam.updateProjectionMatrix();
cam.lookAt(c(far),h(far)+1.1,-far);sky.position.copy(cam.position);
showTerrain(d,true);
renderer.render(scene,cam);
if(!f.held)bar.value=Math.round(f.progress*1000);
bar.style.setProperty('--at',100*f.progress+'%');
const angle=Math.atan2(h(d-.5)-h(d+.5),Math.hypot(1,c(d+.5)-c(d-.5)))/rad;
ui('flightName',m.sections[m.start.filter(t=>t<=d).length-1]);
ui('flightRead',Math.round(survey(f.id).chain[Math.floor(d)])+' m　'+angle.toFixed(1)+'°');
if(f.progress>=1&&!f.held){if(!f.end)f.end=now;if(now-f.end>1300)endFlight()}else f.end=0
}
function endFlight(){
if(!atlasFlight)return;
const id=atlasFlight.id;atlasFlight=null;
changeHorizon(-1);
if(id!==mapID)rebuild();
mount.visible=true;document.body.classList.remove('scouting');
ui('trailHeading',atlasHeading());vis('flightHUD',false);drawAtlas();drawNow=true;
$('atlasWatch').focus({preventScroll:true})
}
const flightBar=$('flightBar');
flightBar.oninput=()=>{if(atlasFlight)atlasFlight.progress=+flightBar.value/1000};
flightBar.onpointerdown=e=>{if(atlasFlight){atlasFlight.held=true;flightBar.setPointerCapture(e.pointerId)}};
flightBar.onlostpointercapture=()=>{if(atlasFlight)atlasFlight.held=false};
$('atlasWatch').onclick=beginFlight;
$('atlasClose').onclick=()=>atlasFlight?endFlight():closeTrails();
$('atlasSection').onclick=showTrailBrief;
$('atlasGo').onclick=()=>launchTrail();
trailMap.addEventListener('cancel',e=>{e.preventDefault();$('atlasClose').click()});
trailMap.addEventListener('close',endFlight);
const cycleTrail=dir=>selectTrail((atlasIndex+dir+atlasIds().length)%atlasIds().length);
trailMap.addEventListener('keydown',e=>{
if(atlasFlight)return;
if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
e.preventDefault();cycleTrail(e.key==='ArrowRight'?1:-1);
$('atlasPins').children[atlasIndex].focus({preventScroll:true})
}else if((e.code==='Space'||e.code==='Enter')&&e.target.closest('#atlasPins')){
e.preventDefault();if(!e.repeat)launchTrail()
}
});
atlasArt.onclick=e=>{const g=e.target.closest('[data-route]');if(g)selectTrail(+g.dataset.route)};
let atlasSwipe=null;
atlasPan.addEventListener('pointerdown',e=>{if(e.isPrimary)atlasSwipe=[e.clientX,e.clientY]});
atlasPan.addEventListener('pointerup',e=>{
if(!atlasSwipe||!e.isPrimary)return;
const dx=e.clientX-atlasSwipe[0],dy=e.clientY-atlasSwipe[1];atlasSwipe=null;
if(abs(dx)>46&&abs(dx)>1.5*abs(dy)){
cycleTrail(dx<0?1:-1);
const swallow=ev=>{ev.preventDefault();ev.stopPropagation()};
atlasPan.addEventListener('click',swallow,{capture:true,once:true});
setTimeout(()=>atlasPan.removeEventListener('click',swallow,true),80)
}
});
atlasPan.addEventListener('pointercancel',()=>{atlasSwipe=null});
if(atlasTall.addEventListener)atlasTall.addEventListener('change',drawAtlas);
else atlasTall.addListener(drawAtlas);

let atlasResize=0;
window.addEventListener('resize',()=>{
clearTimeout(atlasResize);if(trailMap.open)atlasResize=setTimeout(drawAtlas,100)
});

let screenMode='home',originView='home',preview=null,leadSign=1,spinPreview=0,spinPointer=null;
let kitTab=0;
const savedLook=p=>Object.fromEntries([...slotKeys,'hair'].map(k=>[k,p[k]||0]));
const firstLook=code=>({worn:0,legs:0,board:0,helm:0,lensID:0,hair:code==='woman'?1:0});
const deckNames=['全能板','刻滑板','平花板'];
function applyKit(data){
boardID=baseBoard(data.board);leadSign=data.lead==='left'?-1:1;switchBody(data.avatar,data.hair);changeSuit(data.worn,data.legs,data.board,data.helm,data.lensID);drawNow=true
}
function navTo(dest){
screenMode=dest;spinPreview=0;spinPointer=null;drawNow=true;
document.body.classList.toggle('fitting',dest==='fit');document.body.classList.toggle('inHub',dest==='home');
if(dest==='home'){
gameLook();
$('classroom').classList.toggle('recommended',!save.schoolDone&&(!save.runs||save.checkpoint>0));
ui('classroomName',save.checkpoint?'继续首滑':'新手课');
ui('hubCoins',save.coins.toLocaleString('zh-CN'));ui('nickname',save.nick);ui('plazaGrade',grade()+' · '+save.summit+' 分');ui('medal','Lv.'+level());ui('experience',level()===50?'MAX':xpText());
ui('hubRecord','雪时 '+snowTime()+'　·　'+odometer());
$('levelProgress').style.width=(level()===50?100:xpPercent())+'%';
$('locker').title=(save.avatar==='woman'?'女滑手':'男滑手')+' · '+(leadSign===1?'右脚':'左脚')+'在前 · '+deckNames[baseBoard(save.board)];
}
heads()
}
let identityReview=null,quickRide=false;
function showGear(){
originView=screenMode;preview={...save,looks:{...save.looks}};
if(save.joined)preview.looks[save.avatar]=savedLook(save);
kitTab=save.joined?1:0;
if(!save.joined){preview.worn=0;preview.board=0;preview.legs=0;preview.lead=null;preview.avatar=null}
$('alias').value=save.joined?save.nick:'';
vis('cancelFit',save.joined);
resetRack();
navTo('fit');openStep(kitTab)
}
function openStep(n,review=false){
if(!preview||n<0||n>2)return;
if(!save.joined&&(n||review)&&missingRiderField())return;
identityReview=review&&!save.joined?{nick:$('alias').value.trim(),avatar:preview.avatar,sport:preview.sport}:null;
if(!review)quickRide=false;
kitTab=n;
const checking=!!identityReview,locked=save.joined||checking;
$('fitting').classList.toggle('browsing',n>0);
$('fitting').classList.toggle('checking',checking);
vis('rack',n>0);vis('gearTools',n>0);vis('wornSlots',n>0);
vis('editRider',save.joined);vis('toRack',save.joined&&!n);
vis('fitTabs',!checking);vis('quickFit',!save.joined&&!n&&!checking);
vis('riderIdentity',locked);vis('riderChoices',!locked);vis('riderOptions',!checking);
$('alias').disabled=locked;
all('[data-avatar],[data-sport="snowboard"]',b=>b.disabled=locked);
if(locked){
const identity=identityReview||save;
ui('idName',identity.nick);
ui('idGender',identity.avatar==='woman'?'女滑手':'男滑手');
ui('idLead',preview.lead==='left'?'左脚在前':'右脚在前');
vis('idLead',checking)
}
ui('lockNote',save.joined?'昵称、性别和滑雪项目已锁定':'创建后，昵称、性别和滑雪项目不可更改');
ui('priorTab',checking?'返回修改':'上一步');
$('fitTabs').firstElementChild.textContent=save.joined?'资料':'角色';
if(n>0)chooseCategory(n===2?3:-1);
ui('fitTitle',checking?'确认滑手':save.joined?(n?'装备箱':'滑手资料'):['创建滑手','选择穿搭','选择装饰'][n]);
all('[data-group]',g=>g.hidden=+g.dataset.group!==n);
all('[data-tab]',b=>{b.classList.toggle('selected',+b.dataset.tab===n);b.setAttribute('aria-pressed',String(+b.dataset.tab===n))});
vis('priorTab',checking||!save.joined&&kitTab>0);
spinPreview=0;
showKit();$('settingsBody').scrollTop=0
}
function startSchool(){matchType='school';setMap(1);play()}
function missingRiderField(){
if(!$('alias').value.trim())return '请输入昵称';
if(!preview.avatar)return '请选择性别';
if(preview.sport!=='snowboard')return '双板敬请期待';
return preview.lead?'':'请选择站姿'
}
function kitActions(){
const locked=lockedParts(preview).length;
const missing=save.joined||identityReview?'':missingRiderField();
all('[data-tab]',b=>b.disabled=!save.joined&&+b.dataset.tab>(missing?0:kitTab+1));
$('apply').disabled=!!missing||!!locked;$('quickFit').disabled=$('apply').disabled;
const action=save.joined?(kitTab?'保存装备　→':'保存调整　→'):identityReview?(quickRide?'确认并首滑　»':'确认创建　»'):['选择穿搭　→','选择装饰　→','核对资料　→'][kitTab];
ui('apply',locked?'有 '+locked+' 件未解锁':missing||action)
}
function showKit(){
function check(b,v){b.classList.toggle('chosen',v);b.setAttribute('aria-pressed',String(v))}
all('[data-avatar]',b=>check(b,preview.avatar===b.dataset.avatar));
all('[data-foot]',b=>check(b,preview.lead===b.dataset.foot));
ui('stanceNote',!preview.lead?'哪只脚在前？':preview.lead==='left'?'左转 · 后刃左手　右转 · 前刃右手':'左转 · 前刃左手　右转 · 后刃右手');
kitActions();
ui('fitType',identityReview?'WHITE ARC　/　RIDER ID':save.joined?'单板　/　'+allStars()+' ★':'WHITE ARC　/　0'+(kitTab+1)+' OF 03');
if(kitTab)renderRack();
applyKit(preview)
}
function saveOutfit(draft){
const look=savedLook(draft);
Object.assign(save,look,{looks:{...save.looks,[save.avatar]:look},lead:draft.lead});
commit()
}
function initPlayer(){
initInventory();initRack();initShop();
all('#gender button',b=>{
b.insertAdjacentHTML('afterbegin',b.dataset.avatar==='woman'?helmetArt(3,3):helmetArt(2,0));
b.onclick=()=>{
if(save.joined||identityReview||!preview||kitTab||b.dataset.avatar===preview.avatar)return;
if(preview.avatar&&!lockedParts(preview).length)preview.looks[preview.avatar]=savedLook(preview);
preview.avatar=b.dataset.avatar;Object.assign(preview,normalizeGear({...firstLook(preview.avatar),...preview.looks[preview.avatar]}));
showKit()
}
});
$('alias').oninput=()=>{if(preview&&!save.joined&&!identityReview)kitActions()};
all('[data-tab]',b=>b.onclick=()=>openStep(+b.dataset.tab));
$('priorTab').onclick=()=>openStep(identityReview?0:kitTab-1);
all('[data-foot]',b=>b.onclick=()=>{if(!preview||identityReview)return;preview.lead=b.dataset.foot;showKit()});
$('quickFit').onclick=()=>{
if(save.joined||missingRiderField())return;
Object.assign(preview,firstLook(preview.avatar));applyKit(preview);
quickRide=true;openStep(0,true)
};
$('build').onsubmit=e=>{
e.preventDefault();
if(screenMode!=='fit'||!preview?.lead||!preview.avatar||lockedParts(preview).length)return;
const first=!save.joined;
if(first){
if(!identityReview){openStep(kitTab===2?0:kitTab+1,kitTab===2);return}
if(!createIdentity(identityReview))return;
}
saveOutfit(preview);applyKit(save);preview=null;identityReview=null;navTo(first?'home':originView);checkInvitation();
if(first&&quickRide&&!panelOpen)startSchool();
quickRide=false
};
window.addEventListener('storage',e=>{
if(e.key!==STORE||save.joined||!e.newValue)return;
let profile;try{profile=JSON.parse(e.newValue)}catch{return}
if(profile?.joined)location.reload()
});
$('cancelFit').onclick=()=>{if(save.joined){preview=null;applyKit(save);navTo(originView)}};
$('fields').onclick=()=>openTrails('free');
$('classroom').onclick=startSchool;
$('hubShop').onclick=()=>openShop();$('locker').onclick=()=>showGear();$('achieve').onclick=showProfile;
host.addEventListener('pointerdown',e=>{
if(mode==='ready'&&!panelOpen&&spinPointer===null){spinPointer={id:e.pointerId,x:e.clientX,yaw:spinPreview};host.setPointerCapture(e.pointerId)}
});
host.addEventListener('pointermove',e=>{if(spinPointer?.id===e.pointerId)spinPreview=spinPointer.yaw+(e.clientX-spinPointer.x)*.014});
host.addEventListener('lostpointercapture',()=>spinPointer=null);
if(!save.joined)showGear();else{applyKit(save);navTo('home')}
}

function kitArt(item,slot=false){
if(item.col>=5)return accessoryArt(item);
const {col,id,color,accent}=item,uid=(slot==='shop'?'goods':slot?'slot':'tile')+col+'x'+id;
let body='',shape='',fill=color,trim=accent;
const path=(d,c,extra='')=>'<path d="'+d+'" fill="'+c+'" '+extra+'/>';
const line=(d,c='#0b1d32',w=1.45)=>path(d,'none','stroke="'+c+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round"');
const grad=(key,stops,x=1,y=0)=>'<linearGradient id="'+uid+key+'" x2="'+x+'" y2="'+y+'">'+stops.map(([t,c,o=1])=>'<stop offset="'+t+'" stop-color="'+c+'" stop-opacity="'+o+'"/>').join('')+'</linearGradient>';
const ink='#102238',shadow='#031326',white='#ffffff';
let defs=grad('shade',[[0,shadow,.4],[.14,white,.13],[.25,shadow,.16],[.34,white,.18],[.53,white,.02],[.7,shadow,.22],[.8,white,.04],[1,shadow,.56]],1,.22);
if(col===0){
const [cut,contrast]=jacketDesigns[id],long=cut===4||cut===10,wide=[2,5,6,7,11].includes(cut),pullover=[2,7,11].includes(cut);
const edge=wide?25:long?31:28,h=long?76:wide?71:70;
shape='M36 15 Q34 4 43 3 Q51 0 59 4 Q65 6 64 15 L77 21 Q83 23 84 33 L91 62 L79 66 L'+(99-edge)+' 40 L'+(100-edge)+' '+(h-1)+' Q50 '+(h+5)+' '+edge+' '+(h-1)+' L'+(edge+1)+' 40 L21 66 L9 62 L16 30 Q17 23 23 21 Z';
if(cut===1||cut===6)body+=path('M0 0H100V33L70 29L50 27L30 29L0 33Z',contrast);
if(cut===2)body+=path('M0 0H100V17H0ZM0 47H100V80H0Z',contrast);
if(cut===3)body+=path('M0 8L27 20L20 39L0 44ZM100 8L73 20L80 39L100 44Z',contrast,'opacity=".72"');
if(cut===4)body+=path('M0 62L50 65L100 62V80H0Z',contrast);
if(cut===5)body+=path('M0 33L24 36L21 67H0ZM100 33L76 36L79 67H100Z',contrast);
if(cut===7)body+=path('M0 51L100 22V37L0 66Z',contrast);
if(cut===9)body+=path('M0 20L50 36L100 20V31L50 47L0 31Z',contrast);
if(cut===10)body+=path('M0 0H100V20H0ZM0 58H100V78H0Z',contrast);
if(cut===11)body+=path('M0 64L100 23V80H0Z',contrast);
if(cut===8)body+=path('M0 0H100V18H0Z',contrast,'opacity=".56"');
body+=line('M24 21L29 34L27 56M76 21L71 34L73 56M14 49L21 52M80 52L87 49M29 '+(h-4)+'Q50 '+h+' 71 '+(h-4),shadow+'63',1.2);
body+=path('M8 58L22 62L21 67L7 63ZM78 62L92 58L93 63L79 67Z',ink);
if(cut===6)for(const y of [31,40,49,58])body+=line('M8 '+y+'Q20 '+(y+4)+' 27 '+y+'Q49 '+(y+4)+' 73 '+y+'Q81 '+(y+4)+' 92 '+y,shadow+'96',1.7)+line('M29 '+(y+2)+'L70 '+(y+2),white+'55',1);
body+=path('M37 12Q49 5 63 12L58 20H42Z',ink)+path('M34 12L50 18L66 12L63 23L50 25L37 23Z',cut===2?contrast:color)+line('M34 12L50 18L66 12M37 23L50 25L63 23',shadow+'85',1);
if(cut===11)body+=line('M50 18L38 36',ink,2);
else body+=line('M50 18V'+(pullover?36:h),ink,2)+line('M51.8 19V'+(pullover?36:h-1),white+'8c',.8);
if(pullover){
body+=path('M32 39H68L70 58L50 61L30 58Z',cut===2?contrast:color,'stroke="#091e3380" stroke-width="1"');
body+=line('M33 43H67M31 55L36 48M69 55L64 48',ink,1.75)+line('M38 41H65',white+'85',.9)
}else if(cut===5){
for(const x of [30,54])for(const y of [30,49])body+=path('M'+x+' '+y+'h16v13l-8 2-8-2Z',contrast,'opacity=".88"')+line('M'+x+' '+(y+3)+'h16',ink,1.5)
}else{
body+=line('M32 58L37 46M68 58L63 46',ink,1.6);
if(cut!==6)body+=line(cut===1?'M54 33H66V43':'M58 29L59 41',ink,1.55);
if(cut===3||cut===4)body+=line('M39 20L44 30L43 42M61 20L56 28',shadow+'65',.85)
}
body+=line('M49 21V25M16 33L19 25L30 20',white+'aa',1.26);
}else if(col===1){
shape='M30 6L70 6L76 36L81 72L57 74L50 34L43 74L19 72L24 36Z';
body+=path('M26 4H74V13H26ZM16 68H84V78H16Z',ink);
if(id>=5)body+=path(id%2?'M14 41L46 44V50L14 47ZM54 44L86 41V47L54 50Z':'M10 52H90V68H10Z',accent);
body+=line('M34 7V14M66 7V14M50 12V25M31 24L40 17M69 24L60 17M28 13L23 63M72 13L77 63',shadow+'bd',1.8);
body+=path('M23 28L40 29L38 43L22 41ZM60 29L77 28L78 41L62 43Z',shadow+'4d')+line('M24 30L39 31M61 31L76 30M44 10H54',white+'99',1.3);
body+=line('M21 60L31 57L40 59M79 60L69 57L60 59',shadow+'63',1.2);
}else if(col===2){
shape='M10 29Q50 33 90 29C103 29 103 51 90 51Q50 47 10 51C-3 51 -3 29 10 29Z';
body+=path('M-6 26H14L5 56H-6ZM38 54L51 26H61L48 54ZM68 54L81 26H86L73 54ZM76 54L89 26H98L85 54Z',trim);
body+=line('M4 32L95 32M15 48H92',white+'b4',1.25);
for(const x of [28,68])body+='<g transform="translate('+x+' 40) rotate('+(x===28?-14:14)+')"><rect x="-6" y="-10" width="12" height="20" rx="3" fill="'+shadow+'" stroke="#8094aa" stroke-width=".9"/>'+line('M-5 -4H5M-5 3H5','#7c93aa',2)+line('M-3 -4H1M-3 3H1',white,1)+'</g>';
}else if(col===3){
shape='M12 43Q11 10 44 8C66 6 79 17 83 31L91 37L67 42L57 53L49 69L33 70L30 57L17 56Z';
body+=path('M11 40L86 28L93 36L18 50Z',ink)+path('M12 42L75 32L80 35L13 47Z',id?accent:'#e4edf3');
body+=path('M27 50Q30 38 46 44Q59 48 52 63L49 71L32 70Z',shadow)+line('M33 54Q37 47 47 51M56 40L85 35','#6686a2',2.2);
body+=line('M19 30Q25 14 46 12M53 12L60 13',white+'91',2)+line('M33 24L40 22M46 21L53 19M60 19L66 19',shadow+'af',2.55);
}else{
shape='M6 26Q50 12 94 26L91 49Q89 61 67 61Q60 61 55 52Q50 46 45 52Q40 61 33 61Q11 61 9 49Z';
defs+=grad('glass',[[0,white],[.18,color],[.49,color],[.52,ink],[.82,color],[1,shadow]],.22,1);
fill='url(#'+uid+'glass)';
body+=path('M4 47L25 36L33 42L49 32L67 43L76 38L96 45V70H0Z',shadow+'64')+path('M22 15H41L25 63H14ZM46 13H52L37 62H31Z',white+'50')+line('M16 29Q46 20 84 28',white+'c2',1.7);
}
defs+='<clipPath id="'+uid+'clip">'+path(shape,'white')+'</clipPath>';
const frame=path(shape,fill,'stroke="'+(col===4?'#b6cdde':'#d6edff88')+'" stroke-width="'+(col===4?4:1.35)+'"');
const inside=frame+'<g clip-path="url(#'+uid+'clip)">'+body+path(shape,'url(#'+uid+'shade)')+'</g>';
return artSVG('0 0 100 80','<defs>'+defs+'</defs>'+(col===2?'<g transform="rotate(-32 50 40)">'+inside+'</g>':inside),'kitArt')
}
const rackSize=15;
let rack,swipe;
function originalLook(avatar){
return normalizeGear({...firstLook(avatar),...(avatar===save.avatar?save:save.looks[avatar])})
}
function resetRack(){
rack={zoom:false,category:-1,page:0,focus:null,signature:''};
swipe=null
}
function chooseCategory(col,focus=null){
rack.category=col;
if(col===1||col===2||col===5)rack.zoom=false;
const key=slotKeys[Math.max(0,col)],items=rackContents(col);
const current=getPiece(key,preview[key]);
rack.focus=items.includes(focus)?focus:items.includes(current)?current:items[0]||null;
rack.page=Math.max(0,Math.floor(items.indexOf(rack.focus)/rackSize));
if(kitTab)renderRack()
}
function turnRack(amount){
const items=rackContents(rack.category),pages=Math.ceil(items.length/rackSize);
if(pages>1){
rack.page=(rack.page+amount+pages)%pages;rack.focus=items[rack.page*rackSize];renderRack()
}
}
function rackKey(e){
if(e.altKey||e.ctrlKey||e.metaKey)return;
if(['ArrowLeft','ArrowRight','PageDown','PageUp'].includes(e.code)){
e.preventDefault();turnRack(e.code==='ArrowLeft'||e.code==='PageUp'?-1:1)
}
}
function pieceType(g){
return g.col===0?jacketCuts[jacketDesigns[g.id][0]]:g.col===2?deckNames[baseBoard(g.id)]:g.type
}
function renderRack(){
const {category,page,focus}=rack;
const items=rackContents(category),pages=Math.ceil(items.length/rackSize);
ui('fitTitle',save.joined?'装备箱':kitTab===1?'选择穿搭':'选择装饰');
ui('fitType','单板　/　LV.'+level()+'　/　'+(preview.lead==='left'?'左脚':'右脚')+'在前');
vis('swapShop',save.joined);
ui('collectionCount','已拥有　'+items.length+' 件');
ui('gearIndex',String(page+1).padStart(2,'0')+' / '+String(pages).padStart(2,'0'));
vis('gearPages',pages>1);
all('#rackTabs button',b=>b.setAttribute('aria-pressed',String(+b.dataset.col===category)));
const visible=items.slice(page*rackSize,(page+1)*rackSize);
const signature=category+'/'+visible.map(g=>g.code).join(',');
if(rack.signature!==signature){
rack.signature=signature;
$('gearGrid').dataset.size=visible.length;
$('gearGrid').dataset.rows=Math.max(1,Math.ceil(visible.length/5));
$('gearGrid').innerHTML=visible.map(g=>'<button type="button" class="piece" style="--dye:'+g.color+'" data-field="'+g.key+'" data-idx="'+g.id+'" aria-label="'+g.name+' '+pieceType(g)+'">'+
kitArt(g)+'<span>'+g.name+'</span></button>').join('')||
'<div class="emptyGear">'+symbolArt('bag')+'<strong>这里还没有装备</strong><span>'+(save.joined?'到雪具大厅挑一件吧':'完成滑行，升级解锁更多装备')+'</span></div>'
}
all('#gearGrid button',b=>{
const {field,idx}=b.dataset;
b.setAttribute('aria-pressed',String(preview[field]===+idx));
b.classList.toggle('examined',focus?.key===field&&+idx===focus.id)
});
all('#wornSlots button',b=>{
const col=+b.dataset.col,key=slotKeys[col],g=getPiece(key,preview[key]);
b.hidden=(col>=5)!==(category>=5||focus?.col>=5);
if(b.dataset.id!==String(preview[key])){
b.innerHTML=g&&hasGear(g)?kitArt(g,true):['护具','飘带','盔套'][col-5]||'';
b.dataset.id=preview[key];
b.setAttribute('aria-label',g?g.type+' · '+g.name:b.textContent)
}
b.setAttribute('aria-pressed',String(focus?.col===col))
});
ui('gearZoom',rack.zoom?'看全身':'看上身');
$('gearZoom').setAttribute('aria-pressed',String(rack.zoom));
ui('hairSwitch',preview.hair?'发型 · 编发':'发型 · 束发');
$('hairSwitch').setAttribute('aria-pressed',String(!!preview.hair));
$('restoreKit').disabled=Object.entries(originalLook(preview.avatar)).every(([key,value])=>preview[key]===value);
if(!focus){
ui('gearName',category===6?'饰品':'护具');ui('gearNote','尚未获得');
vis('trySet',false);return
}
const wearing=preview[focus.key]===focus.id;
ui('gearName',focus.name+'　'+pieceType(focus));
const state=!wearing?'已拥有':originalLook(preview.avatar)[focus.key]===focus.id?'已装备':'待保存';
ui('gearNote',focus.col===2?['均衡回弹','转向更快','滞空更久'][baseBoard(focus.id)]+' · 竞速统一性能':
focus.col>=5?state+' · 仅改变外观':focus.series+'系列　/　'+state);
vis('trySet',!wearing||focus.col>=5||!!ownedSet(focus));
ui('trySet',!wearing?'穿戴':focus.col<5?'穿戴整套':'卸下')
}
function turnToPiece(g){
if(g.col===5||g.col===6)return -Math.PI-.34;
return g.col===2?-.72:0
}
function wearPiece(g){
if(!hasGear(g))return;
if([1,2,5].includes(g.col))rack.zoom=false;
rack.focus=g;preview[g.key]=g.id;
spinPreview=turnToPiece(g)*leadSign;showKit()
}
function initRack(){
const tab=(name,col)=>'<button type="button" data-col="'+col+'">'+name+'</button>';
$('rackTabs').innerHTML=tab('全部',-1)+[...gearTypes,'护具','饰品'].map(tab).join('');
$('wornSlots').innerHTML=[...gearTypes,'护具','飘带','盔套'].map(tab).join('');
all('#rackTabs button',b=>b.onclick=()=>chooseCategory(+b.dataset.col));
all('#wornSlots button',b=>b.onclick=()=>{
const col=+b.dataset.col,k=slotKeys[col];
chooseCategory(Math.min(6,col),getPiece(k,preview[k]))
});
$('swapShop').onclick=()=>openShop(rack.category);
$('gearZoom').onclick=()=>{rack.zoom=!rack.zoom;drawNow=true;renderRack()};
$('editRider').onclick=()=>openStep(0);
$('toRack').onclick=()=>openStep(1);
$('hairSwitch').onclick=()=>{preview.hair=+!preview.hair;showKit()};
$('gearPrev').onclick=()=>turnRack(-1);
$('gearNext').onclick=()=>turnRack(1);
$('trySet').onclick=()=>{
const g=rack.focus;
if(!hasGear(g))return;
if(preview[g.key]!==g.id)return wearPiece(g);
if(g.col>=5)preview[g.key]=0;
else for(const item of ownedSet(g)||[])preview[item.key]=item.id;
showKit()
};
$('restoreKit').onclick=()=>{
Object.assign(preview,originalLook(preview.avatar));
chooseCategory(rack.category);showKit()
};
const grid=$('gearGrid');
grid.onclick=e=>{
const b=e.target.closest('button');
if(b&&preview)wearPiece(getPiece(b.dataset.field,+b.dataset.idx))
};
grid.onpointerdown=e=>{swipe={id:e.pointerId,x:e.clientX,y:e.clientY}};
grid.onpointercancel=()=>{swipe=null};
grid.onpointerup=e=>{
if(swipe?.id!==e.pointerId)return;
const dx=e.clientX-swipe.x,dy=e.clientY-swipe.y;swipe=null;
if(Math.abs(dx)>Math.max(36,1.5*Math.abs(dy))){
e.preventDefault();turnRack(dx>0?-1:1);
const prevent=event=>event.stopImmediatePropagation();
grid.addEventListener('click',prevent,{once:true,capture:true});
setTimeout(()=>grid.removeEventListener('click',prevent,true),0)
}
}
}

let storefront=null;
const shopSections=['全部',...gearTypes,'护具','饰品'];
const shopIcons=[
'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
'M8 5l2-2h4l2 2 4 2 2 10-4 1-2-6v9H8v-9l-2 6-4-1L4 7zM8 5l4 3 4-3m-4 3v13',
'M6 3h12l2 18h-6l-2-12-2 12H4zM6 6h12M5 12h4m6 0h4',
'M4 14 14 4C19-1 25 5 20 10L10 20C5 25-1 19 4 14ZM8 12l4 4m0-8 4 4',
'M3 14C1 2 19-2 21 11h-8v7l-4 3-6-4zM5 15h4m11-4v4h-7',
'M2 7q10-3 20 0l-1 8q-1 4-6 2l-3-3-3 3q-5 2-6-2zM6 10l3-1',
'M12 2 3 5v6q0 7 9 11 9-4 9-11V5zM8 12l3 3 5-6',
'M11 3q1 8 9 9-8 1-9 9-1-8-9-9 8-1 9-9ZM19 2v5m-2.5-2.5h5'
];
const featureOrder=['worn-10','cover-2','board-7','pad-3','worn-16','ribbon-2','lensID-12','helm-8','legs-4','worn-21'];
const coinMark='<i class="snowCoin"></i>';
function openShop(category=-1){
if(!save.joined||screenMode==='shop')return;
const from=screenMode,base={...(from==='fit'?preview:save)};
storefront={from,base,look:{...base},angle:spinPreview,zoom:false,category,rewards:false};
navTo('shop');
fillShelf(category,!shopContents(category,false).length&&!!shopContents(category,true).length)
}
function closeShop(locker=false,wear=null){
const shop=storefront;
if(!shop)return;
storefront=null;releaseStudio();
if(shop.from==='fit'){
navTo('fit');chooseCategory(rack.category,rack.focus);showKit();spinPreview=shop.angle
}else{
applyKit(save);navTo(shop.from);
if(locker)showGear()
}
if(locker&&hasGear(wear)){
chooseCategory(Math.min(6,wear.col),wear);wearPiece(wear)
}
if(screenMode==='home')checkInvitation()
}
function fillShelf(category,rewards){
const items=shopContents(category,rewards);
const rank=g=>{const n=featureOrder.indexOf(g.code);return n<0?featureOrder.length:n};
if(rewards)items.sort((a,b)=>a.level-b.level);
else items.sort((a,b)=>rank(a)-rank(b));
Object.assign(storefront,{category,rewards,items});
$('boutique').classList.toggle('rewardShop',rewards);
$('shopSale').setAttribute('aria-pressed',String(!rewards));
$('shopRewards').setAttribute('aria-pressed',String(rewards));
all('#shopCats button',b=>b.setAttribute('aria-pressed',String(+b.dataset.shopCol===category)));
ui('shelfLabel',category===-1?(rewards?'成长奖励':'精选单品'):shopSections[category+1]);
$('shopRail').innerHTML=items.map(g=>'<button type="button" class="goods" data-code="'+g.code+'" aria-label="试穿'+g.name+' '+pieceType(g)+'" style="--fabric:'+g.color+'">'+
kitArt(g,'shop')+'<span>'+g.name+'</span><b>'+(rewards?'LV.'+g.level:coinMark+g.price)+'</b></button>').join('')||
'<div class="railEmpty">'+(rewards?'本分类的等级奖励已全部解锁':'本分类的雪币单品已全部入库')+'</div>';
$('shopRail').scrollLeft=0;
tryGoods(items[0]||null)
}
function tryGoods(g){
const s=storefront;
if(g&&!s.items.includes(g))return;
Object.assign(s,{item:g,compare:false,confirm:false,error:false,receipt:false});
if(!g)s.zoom=false;
if(g)spinPreview=turnToPiece(g)*leadSign;
fitSample();showGoods();
if(g){
const rail=$('shopRail'),tile=rail.querySelector('[aria-pressed=true]');
const left=tile.offsetLeft,right=left+tile.offsetWidth;
if(left<rail.scrollLeft||right>rail.scrollLeft+rail.clientWidth)
rail.scrollLeft=left-(rail.clientWidth-tile.offsetWidth)/2
}
}
function fitSample(){
const s=storefront,g=s.item;
s.look={...s.base};
if(g&&!s.compare){
s.look[g.key]=g.id;
if(g.key==='helm')s.look.cover=0
}
applyKit(s.look)
}
function shopCaption(g){
if(g.col===0)return [
'宽松连帽剪裁，适合日常滑行。','对比色肩片，勾出利落肩线。','半拉链配宽松廓形，保留街头风格。','高领与侧身拼片，线条干净。','收腰长下摆，轮廓随转弯舒展。','立体口袋配撞色下摆，硬朗工装风。',
'横向绗缝，蓬松的复古轮廓。','斜向撞色拼接，灵感来自雪道上的弧线。','简洁短款，领口点缀对比色。','胸前折线拼色，致敬复古速降服。','加长下摆，拉出舒展的直线。','不对称拼色，斜襟延伸至下摆。'
][jacketDesigns[g.id][0]];
return ['', '宽松直筒裤型，搭配同系列雪服。','自由滑行可体验板型差异，竞速统一性能。','贴合式盔型，可搭配头盔套。','弧面镜片，搭配同系列头盔。','固定在身后的软萌护臀，摔倒判定不变。','随滑行速度飘动，转弯时拖出弧线。','套在头盔外，保留原有雪镜。'][g.col]
}
function showGoods(){
const s=storefront,g=s.item,n=s.items.indexOf(g),rewards=s.rewards;
$('boutique').classList.toggle('inspecting',s.zoom);
const cost=$('shopCost'),buy=$('shopBuy');
ui('shopBalance',save.coins);
ui('shelfCount',n<0?s.items.length+' 件':String(n+1).padStart(2,'0')+' / '+String(s.items.length).padStart(2,'0'));
all('#shopRail button',b=>b.setAttribute('aria-pressed',String(b.dataset.code===g?.code)));
$('shelfPrev').disabled=$('shelfNext').disabled=s.items.length<=(s.receipt?0:1);
for(const [id,on,labels] of [['shopCompare',s.compare,['对比原装','返回试穿']],['shopZoom',s.zoom,['看细节','看全身']]]){
const b=$(id);b.disabled=!g;b.setAttribute('aria-pressed',String(on));b.querySelector('span').textContent=labels[+on]
}
$('merch').classList.toggle('confirming',s.confirm);
vis('shopNo',s.confirm);vis('shopXP',!!g&&rewards);vis('shopCost',!!g&&!s.receipt);
buy.disabled=false;vis('shopBuy',!g||!rewards);
ui('shopSeries',g?(g.series?g.series+'系列':'雪趣系列')+'　/　'+(g.col>4?'配饰':g.type):shopSections[s.category+1]);
ui('shopName',g?g.name:'已集齐');
ui('shopType',g?(g.col!==1&&g.col!==3&&g.col!==4?pieceType(g):['','宽松雪裤','','一体式头盔','弧面雪镜'][g.col]):'');
ui('shopCaption',g?shopCaption(g):'可以到装备箱搭配已拥有的单品。');
if(!g){ui('shopMessage','');ui('shopBuy','打开装备箱');return}
if(s.receipt){ui('shopMessage','已放入装备箱');ui('shopBuy','去装备　→');return}
if(rewards){
const xp=xpAt(g.level);
cost.innerHTML='<b>LV.'+g.level+'</b> 自动解锁';
$('shopXP').firstElementChild.style.width=Math.min(100,save.xp/xp*100)+'%';
ui('shopMessage','当前 LV.'+level()+'　还差 '+(xp-save.xp)+' XP');return
}
cost.innerHTML=coinMark+'<b>'+g.price+'</b> 雪币';
const short=g.price-save.coins;
buy.disabled=short>0;
ui('shopMessage',s.error?'存档失败，雪币已退回':short>0?'还差 '+short+' 雪币，完赛可获得':s.confirm?'购买后剩余 '+(save.coins-g.price)+' 雪币':'');
ui('shopBuy',short>0?'雪币不足':s.confirm?'确认购买':'购买单品')
}
function shopPurchase(){
const s=storefront,g=s?.item;
if(!s)return;
if(!g||s.receipt)return closeShop(true,g);
if(s.rewards||!g.price||hasGear(g)||save.coins<g.price)return;
if(!s.confirm){
s.confirm=true;s.error=false;
if(s.compare){s.compare=false;fitSample()}
showGoods();return
}
s.confirm=false;
if(buyGear(g)){
s.receipt=true;s.items.splice(s.items.indexOf(g),1);
$('shopRail').querySelector('[aria-pressed=true]')?.remove();
if(!s.items.length)$('shopRail').innerHTML='<div class="railEmpty">本分类的雪币单品已全部入库</div>'
}else s.error=true;
showGoods()
}
function browseGoods(step){
const {items,item}=storefront,i=items.indexOf(item);
if(items.length)tryGoods(items[i<0?(step>0?0:items.length-1):(i+items.length+step)%items.length])
}
function shopKey(e){
if(e.altKey||e.ctrlKey||e.metaKey)return;
if(e.code==='Escape'){
if(storefront.confirm){storefront.confirm=false;showGoods()}else closeShop()
}else if(e.code==='ArrowLeft'||e.code==='ArrowRight'){
e.preventDefault();browseGoods(e.code==='ArrowLeft'?-1:1)
}
}
function initShop(){
$('shopCats').innerHTML=shopSections.map((name,i)=>'<button data-shop-col="'+(i-1)+'"><svg viewBox="0 0 24 24"><path d="'+shopIcons[i]+'"/></svg>'+name+'</button>').join('');
$('shopLocker').innerHTML=symbolArt('bag')+'<span>装备箱</span>';
$('shopBack').onclick=()=>closeShop();$('shopLocker').onclick=()=>closeShop(true);
$('shopSale').onclick=()=>fillShelf(storefront.category,false);
$('shopRewards').onclick=()=>fillShelf(storefront.category,true);
all('#shopCats button',b=>b.onclick=()=>fillShelf(+b.dataset.shopCol,storefront.rewards));
$('shopRail').onclick=e=>{
const b=e.target.closest('[data-code]');if(b)tryGoods(byCode.get(b.dataset.code))
};
$('shopRail').onwheel=e=>{
if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){e.preventDefault();$('shopRail').scrollLeft+=e.deltaY}
};
$('shelfPrev').onclick=()=>browseGoods(-1);$('shelfNext').onclick=()=>browseGoods(1);
$('shopCompare').onclick=()=>{
storefront.compare=!storefront.compare;storefront.confirm=false;fitSample();showGoods()
};
$('shopZoom').onclick=()=>{storefront.zoom=!storefront.zoom;drawNow=true;showGoods()};
$('shopBuy').onclick=shopPurchase;$('shopNo').onclick=()=>{storefront.confirm=false;showGoods()}
}

let studio=null;
function releaseStudio(){
if(!studio)return;
studio.world.background.dispose();studio=null
}
function showroomSky(w,h,cx,cy,unit,zoom){
const canvas=document.createElement('canvas'),scale=Math.min(2,devicePixelRatio||1,2350/Math.max(w,h));
canvas.width=Math.round(w*scale);canvas.height=Math.round(h*scale);
const ctx=canvas.getContext('2d',{alpha:false});ctx.scale(scale,scale);
let state=714;
const random=()=>((state=(Math.imul(1664525,state)+1013904223)>>>0)/4294967296);
const stops=(gradient,palette)=>{
for(const [at,color] of palette)gradient.addColorStop(at,color);
return gradient
};
function poly(color,...p){
ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(p[0],p[1]);
for(let j=2;j<p.length;j+=2)ctx.lineTo(p[j],p[j+1]);
ctx.closePath();ctx.fill()
}
function oval(x,y,rx,ry,fill,stroke,width=1){
ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);
if(fill){ctx.fillStyle=fill;ctx.fill()}
if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke()}
}
const ground=cy+.89*unit,sunY=cy-.2*unit,r=.477*unit;
ctx.fillStyle=stops(ctx.createLinearGradient(0,0,0,ground),[
[0,'#252955'],[.25,'#77598a'],[.49,'#ed8787'],[.68,'#ffbd83'],[.79,'#ffa075'],[1,'#30294a']
]);ctx.fillRect(0,0,w,h);
const glow=ctx.createRadialGradient(cx,sunY,r*.6,cx,sunY,2.12*unit);
ctx.fillStyle=stops(glow,[[0,'#ffefabde'],[.23,'#ffa4688a'],[.68,'#ff6d6c14'],[1,'#ff7a6000']]);
ctx.fillRect(0,0,w,h);
for(let i=0;i<120;i++){
const x=random()*w,y=random()*sunY;
oval(x,y,random()*.94+.16,.69,'#ffeed275')
}
const sun=stops(ctx.createLinearGradient(0,sunY-r,0,sunY+r),[[0,'#fffcda'],[.6,'#ffe4a2'],[1,'#ffab6b']]);
oval(cx,sunY,r,r,sun);oval(cx,sunY,r*1.115,r*1.115,null,'#ffe9c267');
for(let i=0;i<34;i++){
const x=random()*w,y=sunY+unit*(random()-.76),len=unit*(.14+random()*1.4);
poly(i%3?'#ffddbb40':'#6943691a',x-len,y+len*.054,x-len*.45,y+len*.011,x,y-len*.015,x+len*.34,y-len*.026,x-len*.29,y+len*.014)
}
function ridge(baseY,height,span,shade,light,snow){
const points=[];
function segment(x,y,b,d,depth){
if(!depth){points.push([x,y]);return}
const mx=x+(b-x)*(.39+.22*random()),my=(y+d)/2+(random()-.52)*(b-x)*.36;
segment(x,y,mx,my,depth-1);segment(mx,my,b,d,depth-1)
}
let x=-span,y=baseY;
while(x<w){
const mid=x+span*(.42+random()*.3),end=x+span*(.92+random()*.55);
const peak=baseY-height*(.48+.58*random())+Math.max(0,1-Math.abs(mid-cx)/unit)*height*.53;
const next=baseY-height*.13*random();
segment(x,y,mid,peak,5);segment(mid,peak,end,next,5);
y=next;x=end
}
poly(shade,-span,h,...points.flat(),w+span,h);
for(let j=1;j<points.length;j++){
const [ax,ay]=points[j-1],[bx,by]=points[j],dir=ax<cx?-1:1;
if(Math.max(ay,by)>baseY)continue;
const lit=(by-ay)*dir<0,reach=(.23+random()*.55)*(baseY-Math.min(ay,by));
poly(lit?light:'#3a275122',ax,ay,bx,by,bx+dir*reach*.4,by+reach);
if(Math.min(ay,by)<baseY-.32*height){
poly(lit?snow:'#f8c6ce48',ax,ay,bx,by,bx+(random()-.39)*reach*.45,by+reach*(lit?.62:.33))
}
}
}
ridge(cy+.33*unit,.61*unit,.91*unit,'#cb7078','#f19c8f','#ffdbb3');
ridge(cy+.49*unit,.7*unit,1.19*unit,'#744b75','#ac6581','#ffbdac');
ridge(cy+.65*unit,.64*unit,1.33*unit,'#433962','#75517b','#c084a4');
function forest(y,top,color){
for(let x=0;x<w;){
const line=y-unit*(Math.min(1,Math.abs(x-cx)/(unit*1.56))*.17+Math.sin(x*.013)*.03);
const size=unit*top*(.3+random()*.75);
poly(color,x-size*.17,line,x,line-size,x+size*.17,line,x+size*.24,h,x-size*.24,h);
for(let i=1;i<=4;i++){
const a=line-size+i*size*.2,b=size*(.037+i*.034);
poly(color,x-b,a,x,a-size*.35,x+b,a,x,a-b*.36)
}
x+=Math.max(1,size*(.14+random()*.28))
}
}
forest(cy+.69*unit,.23,'#352f54');forest(cy+.79*unit,.29,'#23233f');
const floor=stops(ctx.createLinearGradient(0,ground-unit*.23,0,ground+unit*.23),[[0,'#26294400'],[.45,'#272846'],[1,'#10152c']]);
ctx.fillStyle=floor;ctx.fillRect(0,ground-.23*unit,w,h);
if(!zoom){
const rx=unit*1.01,ry=unit*.127;
oval(cx,ground+.056*unit,rx,ry,'#11132c','#e1806670');
oval(cx,ground+.032*unit,rx,ry,'#bc675d','#ffc476');
const surface=stops(ctx.createLinearGradient(0,ground-ry,0,ground+ry),[[0,'#e19b8e'],[.22,'#925d73'],[.73,'#514261'],[1,'#302c4d']]);
oval(cx,ground,rx,ry,surface,'#ffd69e',1.4);
oval(cx,ground,rx*.93,ry*.9,null,'#ffcb957d');
for(let j=0;j<80;j++){
const theta=j*Math.PI/40,px=rx*Math.sin(theta),py=ry*Math.cos(theta);
poly('#ffdda97a',cx+px*.945,ground+py*.945,cx+px*.986,ground+py*.986,cx+px*.985+1.6,ground+py*.986)
}
ctx.save();ctx.translate(cx,ground);ctx.scale(1,.115);
ctx.fillStyle=stops(ctx.createRadialGradient(0,0,0,0,0,unit*.78),[[0,'#100b21ce'],[1,'#100b2100']]);
ctx.fillRect(-unit,-unit,2*unit,2*unit);ctx.restore();
}
const map=new T.CanvasTexture(canvas);
map.colorSpace=T.SRGBColorSpace;map.generateMipmaps=false;map.minFilter=T.LinearFilter;
return map
}
function renderStudio(){
const w=innerWidth,h=innerHeight,s=storefront;
if(!studio){
const world=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.1,30),body=new T.Mesh(riderGeo,rideMat);
body.frustumCulled=false;world.add(body);studio={world,camera,body}
}
const {world,camera,body}=studio;
const headroom=!s.zoom&&(s.look.cover||s.base.cover) ? .14 : 0;
if(studio.w!==w||studio.h!==h||studio.zoom!==s.zoom||studio.headroom!==headroom){
const rect=$('shopStage').getBoundingClientRect();
const x=rect.left+rect.width/2,unit=Math.min(rect.height/(1.98+headroom),rect.width/1.89);
const y=rect.top+rect.height/2+headroom*unit/2;
world.background?.dispose();
world.background=showroomSky(w,h,x,y,unit,s.zoom);
Object.assign(studio,{w,h,x,y,unit,rect,zoom:s.zoom,headroom})
}
const {x,y,unit,rect}=studio;
const col=s.item?.col;
const focus=[1.29,.54,.08,1.64,1.61,.92,1.4,1.64][col];
const factor=s.zoom?[1.78,1.55,1.26,2.55,2.65,1.95,1.86,2.32][col]:1;
const aim=s.zoom?focus:.91,ppm=Math.min(unit*factor,col===2?rect.width/1.67:Infinity);
camera.position.set(0,aim+(s.zoom&&col===2?4.4:.74),5);camera.lookAt(0,aim,0);
camera.left=-x/ppm;camera.right=(w-x)/ppm;camera.top=y/ppm;camera.bottom=-(h-y)/ppm;camera.updateProjectionMatrix();
body.geometry=riderGeo;body.scale.x=leadSign;body.rotation.y=2.29*leadSign+spinPreview;
rideMat.uniforms.lumi.value=1.12;
dressExtras(body,s.look,xyz,1,0);
if(!s.zoom){renderer.render(world,camera);return}
const bg=world.background;
body.visible=false;renderer.render(world,camera);
body.visible=true;world.background=null;renderer.autoClear=false;
renderer.setScissor(0,h-rect.bottom,w,rect.height);renderer.setScissorTest(true);
renderer.render(world,camera);
renderer.setScissorTest(false);renderer.autoClear=true;world.background=bg
}

const artSVG=(box,inside,cls='')=>'<svg class="'+cls+'" aria-hidden="true" viewBox="'+box+'" xmlns="http://www.w3.org/2000/svg">'+inside+'</svg>';
const glyphs={
team:'<g fill="none" stroke="currentColor" stroke-width="3.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="15" r="7"/><path d="M4 38v-3c0-6 6-10 14-10s14 4 14 10v3H4ZM30 9a7 7 0 0 1 0 13m6 5q8 2 8 10h-6"/></g>',
flag:'<path d="M6 39 15 5M13 9Q21 2 28 8T43 8L38 26Q30 31 24 26T9 26" fill="none" stroke="currentColor" stroke-width="3"/><path fill="currentColor" d="m15 9 6-2-1 6-6 2Zm10-1 6 2-1 6-6-2Zm11 3 6-1-2 6-5 1ZM13 20l6-1-2 6-6 1Zm10-1 6 2-1 6-6-2Zm11 3 6-1-2 5-5 1ZM20 13l4 1-1 6-5-1Zm10 3 5 1-1 5-5-1Z"/>',
bag:'<g stroke="currentColor" fill="none" stroke-width="2.7" stroke-linejoin="round"><path d="M5 17h37v22H5zM5 17l4-8h29l4 8M17 9V5h13v4M5 24h37"/><path d="M12 20v9m23-9v9M15 35h16"/></g>',
school:'<g stroke="currentColor" fill="none" stroke-width="2.7" stroke-linejoin="round"><path d="M3 17 24 6l21 11-21 10zM10 22v11q14 10 28 0V22M43 18v16"/></g>',
peaks:'<path fill="currentColor" fill-rule="evenodd" d="M1 37 21 7l8 12 6-7 12 25zm9-5 9-6 3 3 4-3-5-11zm20-7 5-6 5 8-5-3-2 3z"/>',
plus:'<path fill="none" stroke="currentColor" stroke-width="4" d="M24 7v34M7 24h34"/>',
cpu:'<g fill="none" stroke="currentColor" stroke-width="2.6"><path d="M7 15h34v23H7zM24 15V7M2 20v12m44-12v12M15 29v-6m18 0v6M19 33h10"/><circle cx="24" cy="5" r="3"/></g>',
crown:'<path fill="currentColor" d="m3 11 11 8 10-14 10 14 11-8-6 23H9zm7 26h28v4H10z"/>',
lock:'<path fill="none" stroke="currentColor" stroke-width="3.6" d="M9 20h30v21H9zM15 20V13a9 9 0 1 1 18 0v7M24 28v6"/>'
};
function symbolArt(name){return artSVG('0 0 48 48',glyphs[name],'iconArt')}
function helmetArt(suit=0,lens=0){
const tone=gearSets[suit]?.[0].color||'#e4f0fb',g=gearSets[lens]?.[4].color||'#91e7ff';
return artSVG('0 0 84 84','<path d="M2 84q2-13 22-20l6-10h26l7 11q17 7 21 19" fill="'+tone+'"/><path d="m26 59 16 14 18-14-6 21-25-3z" fill="#162b47"/><path d="M16 32Q16 5 42 4q26 0 27 28l-2 21-9 9-9 6H35L19 55z" fill="#091826" stroke="#a1d7ed" stroke-width="2"/><path d="M21 22Q28 4 47 8l13 7-18-1-7 5z" fill="#3c5677"/><path d="m13 28 21-5h19l18 5-4 18-12 5-12-7-10 7-15-5z" fill="'+g+'" stroke="#ebffff" stroke-width="3"/><path fill="#183050" opacity=".88" d="m17 40 9-3 5 1 8-7 7 5 9-4 6 5 7-3-3 10-10 4-12-7-10 7-12-4Z"/><path fill="#fff" opacity=".8" d="m23 29 11-2-10 9h-5zm17-2h6l-13 9h-4z"/><path fill="#33516a" d="m26 53 16 3 13-3-11 8Z"/>','helmetArt')
}
let artNo=0;
function courseArt(n){
const zone=MAPS[n]?.zone;
n=skiTheme(n);
const id='mountain'+(++artNo),colors=[['#052768','#408eef','#a3f1ff'],['#392951','#eb886c','#ffe4a2'],['#21182e','#9e4741','#ffc87c'],['#083657','#55b9b8','#c7ffef'],['#614484','#f493ae','#ffefd8'],['#244372','#83bbde','#feedbe'],['#100f44','#14677c','#79ffd5'],['#21113d','#7248be','#fcc6fd']][n];
let b='<defs><linearGradient id="'+id+'" x2="0%" y2="100%"><stop stop-color="'+colors[0]+'"/><stop offset=".65" stop-color="'+colors[1]+'"/><stop offset="1" stop-color="'+colors[2]+'"/></linearGradient><linearGradient id="'+id+'s" x2="0%" y2="100%"><stop stop-color="#deefff"/><stop offset="1" stop-color="#5185b3"/></linearGradient></defs>';
b+='<rect width="360" height="160" fill="url(#'+id+')"/>';
const x=[256,108,273,190,105,251,174,277][n];
for(let k=3;k>0;k--)b+='<circle cx="'+x+'" cy="47" r="'+(20+k*11)+'" fill="'+colors[2]+'" opacity=".072"/>';
b+='<circle cx="'+x+'" cy="47" r="19" fill="#fffcdc"/>';
for(let i=0;i<40;i++)b+='<circle cx="'+(i*137%360)+'" cy="'+(i*67%65)+'" r="'+(.4+i%3*.29)+'" fill="#fff" opacity=".6"/>';
b+='<path fill="#28466d" d="M0 77 42 38l20 14 12-5 55 40 47-58 29 26 8-3 24 24 68-40 55 49v75H0z"/><path fill="#e3f6ff" d="m0 77 42-39 20 14 12-5 20 15-21-8-9 8-25-16-6 13-8-1zm129 10 47-58 29 26 8-3 24 24-30-14-13 3-16-22-4 15-7-4-14 19zm108-11 68-40 55 49-55-36-12 14-8-5-15 11z"/>';
b+='<path fill="#142942" d="M0 44 76 81l78 15 99-8 107-41v113H0z"/><path fill="url(#'+id+'s)" d="m0 91 115 11 61-8 98-1 86-17v84H0z"/>';
if(n===6)b+='<path d="M0 52Q80 5 156 37T360 14" stroke="#82ffe5" opacity=".59" stroke-width="14" fill="none"/>';
if(n===7)b+='<path d="m23 45 57-27m16 38 53-28m81 3 50-23" stroke="#efceff" stroke-width="2"/>';
if(n===2){
b+='<g stroke="#151b2b" fill="#292332" stroke-width="4"><path d="M0 60h91v49H0zm283 9h77v29h-77zM30 12h10v55H30zM54 25h9v45h-9zM311 16h11v60h-11z"/><path fill="none" d="M0 57h360M0 68h360M103 53v55m157-56v54M90 68l57-11 23 11 29-11 28 11 38-11"/></g>';
for(let i=0;i<6;i++)b+='<path stroke="#ffc363" stroke-width="5" d="M'+(i*14)+' 79h8m-8 11h8M'+(279+i*14)+' 83h8"/>';
}else{
for(let j=0;j<2;j++)for(let i=0;i<24;i++){
const h=12+((i*29)%23)+(23-i)*1.1,px=j?360-i*5.4:i*5.4,py=110-i*.42;
b+='<g transform="translate('+px+' '+py+') scale('+(h/40)+')"><path fill="#0b233c" d="M0-42 -7-25 -4-25 -10-13 -6-14 -14 0H13L6-14 10-13 4-25 7-25Z"/><path d="m0-41-7 16 5-4-8 16 7-6-9 17 12-12z" fill="#6d98ba"/></g>'
}
if(n===1)b+='<path fill="#34273a" d="M65 80h46v23H65zm-8 0 30-19 33 19"/><path stroke="#ffde6e" stroke-width="7" d="M71 90h10m6 0h13"/>';
else b+='<path fill="none" stroke="#112d47" stroke-width="1.5" d="M0 6Q128 90 324 67M144 57v41m-11-42h23"/><path d="M63 38v9h13v-4M227 68v9h12v-5" stroke="#112d47" stroke-width="3" fill="none"/>';
}
b+='<path fill="none" stroke="#fbffff" opacity=".65" stroke-width="3" d="M192 98Q122 109 198 116T253 160M187 99Q118 111 192 119T227 160"/>';
for(let j=0;j<7;j++)for(let k of [-1,1])b+='<path d="M'+(180+k*(27+j*j*3.7))+' '+(98+j*j*.92)+' v-'+(6+j*2.4)+'" stroke="'+(n===0?'#4ae8ff':'#ffc560')+'" stroke-width="'+(1+j*.38)+'"/>';
if(zone===1)for(const x of [90,135,221,261])b+='<path fill="#122c42" d="M'+x+' 62l-13 33h5l-10 21h36l-10-21h5z"/><path fill="#abd5ed" d="M'+x+' 62l-9 22 9-7 6 3Z"/>';
if(zone===2)b+='<path fill="#d4e6ff" d="M82 113q45-19 95-2t145 4l42 46H110z"/><path d="M203 102q58 6-5 20t78 36" fill="none" stroke="#7095c7" stroke-width="3"/>';
if(zone===3)b+='<path fill="#dbedff" d="M102 135l87-28h41v16l-63 13z"/><path fill="#164263" d="M167 136l63-29v16z"/><path stroke="#ffcc40" stroke-width="3" d="M167 136l63-29m-41 0h41"/>';
return artSVG('0 0 360 160',b,'courseArt').replace('class="courseArt"','class="courseArt" preserveAspectRatio="xMidYMid slice"')
}
function gameLook(){
const badge=$('portraitBadge'),look=JSON.stringify([save.avatar,savedLook(save)]);
if(badge.dataset.look!==look){badge.dataset.look=look;badge.innerHTML=helmetArt(save.worn,save.lensID)}
$('hubRace').innerHTML=symbolArt('flag');
ui('hubOpen',openStations().length+' / '+MAPS.length);
$('hubGuide').onclick=openGuide;
$('hubQuickRace').onclick=menuRaces;
$('hubSolo').onclick=menuSolo;
}

let badgeMesh=null,badgeLook='';
function updateBadge(){
const badge=$('portraitBadge');
if(badgeMesh===riderGeo&&badgeLook===badge.dataset.look)return;
badgeMesh=riderGeo;badgeLook=badge.dataset.look;
const size=160,half=save.cover?.37:.268;
const camera=new T.OrthographicCamera(-half,half,half,-half,.01,5);
const world=new T.Scene(),hero=new T.Mesh(riderGeo,rideMat);
hero.frustumCulled=false;hero.rotation.y=2.37;world.add(hero);dressExtras(hero,save,xyz,1,0);
const eyeLine=new V().fromArray(xyz,bodyPins().head[0]).applyEuler(hero.rotation);
eyeLine.y-=save.cover?.143:.197;
camera.position.copy(eyeLine);camera.position.z+=2;
const rt=new T.WebGLRenderTarget(size,size),priorTarget=renderer.getRenderTarget();
const oldColor=renderer.getClearColor(new T.Color()),oldAlpha=renderer.getClearAlpha();
try{
renderer.setRenderTarget(rt);renderer.setClearColor(0,0);renderer.render(world,camera);
const pixels=new Uint8Array(size*size*4);
renderer.readRenderTargetPixels(rt,0,0,size,size,pixels);
const canvas=document.createElement('canvas');canvas.width=canvas.height=size;
const frame=canvas.getContext('2d'),img=frame.createImageData(size,size);
for(let row=0;row<size;row++){
const src=(size-row-1)*size*4;
img.data.set(pixels.subarray(src,src+4*size),row*4*size)
}
frame.putImageData(img,0,0);badge.replaceChildren(canvas)
}catch(e){console.warn('头像已切换到简版',e)}
finally{renderer.setRenderTarget(priorTarget);renderer.setClearColor(oldColor,oldAlpha);rt.dispose()}
}

const pagesHost=document.querySelector('meta[name="whitearc-server"]');
const pagesBase=pagesHost?.content.trim().replace(/\/+$/,'')||'';
const directMode=!!pagesHost&&!pagesBase;
const roomPath=location.pathname.replace(/index\.html$/,'');
const sessionKey=pagesHost?'wa-room:'+roomPath+'@'+pagesBase:'wa-room';
let friends=null;
async function prepareFriends(){
if(friends)return;
if(typeof makeDirectRooms!=='function'){
if(typeof arcFiles==='undefined'||!arcFiles.friends)throw Error('请刷新后再试。');
await new Promise((resolve,reject)=>{
const script=document.createElement('script');script.src=arcFiles.friends;
const timeout=setTimeout(()=>script.onerror(),15000);
script.onload=()=>{clearTimeout(timeout);resolve()};
script.onerror=()=>{clearTimeout(timeout);script.remove();reject(Error('联机组件未能加载，请重试。'))};
document.head.appendChild(script)
})
}
friends=makeDirectRooms({namespace:location.origin+roomPath,onEnd:reason=>{if(multi.key&&multi.room?.phase!=='complete')exitRoom(reason,false)}})
}
function inviteNumber(){return /^#room=([1-9]\d{5})$/.exec(location.hash)?.[1]||''}
function checkInvitation(){
if(!care.guarded&&save.joined&&!multi.key&&mode==='ready'&&!panelOpen&&screenMode==='home'&&readChallenge(location.hash,snowWeek())){
closeTrails();soloIndex=2;menuSolo();openWeekly();return
}
if(care.guarded||!pagesHost||!inviteNumber()||!save.joined||multi.key||mode!=='ready'||panelOpen||screenMode==='fit'||screenMode==='shop')return;
closeTrails();menuRaces()
}
function copyInvite(id){
const button=$('copyInvite'),box=$('inviteBox'),link=new URL(location.href);
link.search='';link.hash='room='+id;
const fallback=()=>{
box.hidden=false;
box.innerHTML='<input readonly aria-label="邀请链接">';
const el=box.firstChild;el.value=link.href;el.select();
};
if(!navigator.clipboard?.writeText)return fallback();
navigator.clipboard.writeText(link.href).then(()=>{button.textContent='已复制邀请链接';setTimeout(()=>button.textContent='复制邀请链接',2300)},fallback)
}
const multi={key:null,room:null,round:0,view:'',timer:0,rev:0,sending:false,stamp:'',queue:[],offset:0,latency:Infinity,settled:0,failSince:0};
const isRace=()=>matchType==='race'||matchType==='lan';
const online=()=>matchType==='lan';
const safeName=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const netProfile=()=>({riderLevel:level(),legacyTracks:save.legacyTracks,nick:save.nick,worn:save.worn,legs:save.legs,board:save.board,helm:save.helm,lensID:save.lensID,lead:save.lead,avatar:save.avatar,hair:save.hair,pad:save.pad,ribbon:save.ribbon,cover:save.cover,feel:save.feel});
const seatColors=['#fd9151','#69dcff','#ed94dc','#ffe386','#94f8c4','#beabff'];
const isHost=r=>r.me===r.host;
const badge=(locked)=>locked?'密码房':'公开房';
function onlineError(message){
const el=$(mode==='netwait'?'finishError':'netError');if(el){el.hidden=!message;el.textContent=message||''}
}
async function roomRequest(payload){
if(care.guarded)throw Error('青少年守护已开启，仅限单人游玩。');
const start=performance.now();
let data;
if(directMode)data=await friends.send(payload);
else{
if(!/^https?:$/.test(location.protocol))throw Error('请从游戏网址进入联机房间，打开本地文件可玩电脑竞速。');
const abort=new AbortController(),timeout=setTimeout(()=>abort.abort(),6500);
try{
let dest=new URL('api',location.href);
if(pagesBase){
dest=new URL(pagesBase+'/api');
if(dest.protocol!=='https:'&&!['127.0.0.1','localhost'].includes(dest.hostname))throw Error('房间服务需要 HTTPS 网址。')
}
const response=await fetch(dest,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),signal:abort.signal,cache:'no-store',credentials:'omit',redirect:'error',referrerPolicy:'no-referrer'});
if(!response.headers.get('content-type')?.includes('application/json'))throw Error('房间服务暂不可用，请确认服务器已启动。');
data=await response.json();
if(!response.ok||data.error)throw Object.assign(Error(data.error||'连接失败'),{code:data.code})
}catch(err){if(err instanceof TypeError||err.name==='AbortError')throw Error('无法连接房间服务，请检查网络后重试。');throw err}
finally{clearTimeout(timeout)}
}
if(data.now!=null){
const end=performance.now(),rtt=end-start,offset=data.now-(end+start)/2;
if(rtt<multi.latency||!Number.isFinite(multi.latency)){multi.offset=offset;multi.latency=rtt}
else if(rtt<multi.latency+35)multi.offset=mix(multi.offset,offset,.085)
}
return data
}
function sheetNet(view,title,body,locked=false){
multi.view=view;panel(title,body+'<p id="netError" role="alert" hidden></p>','online '+view);
vis('dismiss',!locked);
}
function mapList(chosen,disabled=false){
return '<div class="roomMaps'+(disabled?' guestMap':'')+'">'+(disabled?[chosen]:nearbyMaps(chosen)).map(i=>{const m=MAPS[i];return '<button type="button" data-course="'+i+'" aria-pressed="'+(i===chosen)+'" '+(disabled?'disabled':'')+'>'+courseArt(i)+'<span>'+m.name+'</span><small>'+m.grade+' · '+Math.round(survey(i).length)+' m</small></button>'}).join('')+(disabled?'':trailButton())+'</div>'
}
function selectRoomMap(id){
if(!canRide(id))return;
if(id!==mapID)setMap(id);
const block=document.querySelector('#details .roomMaps');
if(block){block.outerHTML=mapList(id);bindRoomMaps()}
}
function bindRoomMaps(){
const owner=!!multi.key;
all('#details [data-course]',b=>b.onclick=()=>owner?changeRoomTrail(+b.dataset.course):selectRoomMap(+b.dataset.course));
all('#details .allTrails',b=>b.onclick=()=>openTrails(owner?'host':'race'))
}
function changeRoomTrail(map){if(canRide(map))roomAction('map',{map,riderLevel:level(),legacyTracks:save.legacyTracks})}
function menuRaces(){
if(multi.key||mode!=='ready')return;
if(multi.sending)friends?.close();
if(matchType!=='race'){matchType='race';setMap(mapID)}
sheetNet('raceMenu','联机竞技',
(directMode&&!care.guarded?'<div class="directNotice"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 8Q12 0 22 8M5.5 12Q12 6.8 18.5 12M9 16Q12 13.6 15 16M12 20h.01"/></svg><div><b>请和好友连接同一 Wi-Fi</b><span>暂未部署专用服务器，房主请保持在线。</span></div></div>':'')+
'<div class="roomCaption raceCaption">雪峰分　'+save.summit+'　·　'+grade()+raceEntry('raceRules')+'</div>'+
'<div class="netChoices"><button class="primary" id="matchRace">'+symbolArt('crown')+'<b>个人排位</b><span>1v1　单挑</span></button><button id="teamRace">'+symbolArt('team')+'<b>团队排位</b><span>3v3　比总分</span></button><button id="makeRoom">'+symbolArt('plus')+'<b>好友建房</b><span>2–6 人　娱乐</span></button></div>'+
'<div class="summitRules">排位胜 +1　负 −1　平 0　·　好友房不计分</div>'+
'<div class="roomHead"><b>加入房间</b>'+(directMode?'<span class="peerBadge">好友直连</span>':'<button id="reloadList">刷新列表</button>')+'</div>'+
'<form id="findRoom" class="roomRow"><input id="roomNumber" inputmode="numeric" autocomplete="off" maxlength="6" aria-label="房间号" placeholder="输入 6 位房号"><button>加入</button></form>'+
'<div id="roomList" aria-live="polite"></div>');
$('raceRules').onclick=raceRules;
if(care.guarded){
$('teamRace').disabled=$('matchRace').disabled=$('makeRoom').disabled=true;
$('makeRoom').querySelector('span').textContent='青少年守护 · 仅限单人';
$('findRoom').hidden=true;$('findRoom').previousElementSibling.hidden=true;
$('roomList').innerHTML='<div class="peerHint">青少年守护已开启。请返回大厅选择单机模式。</div>';
return
}
$('matchRace').onclick=()=>enterRoom({op:'match'});
$('teamRace').onclick=()=>enterRoom({op:'match',team:true});
$('makeRoom').onclick=()=>joinForm(null);
if($('reloadList'))$('reloadList').onclick=roomList;
if(pagesHost&&inviteNumber()){
$('roomNumber').value=inviteNumber();
history.replaceState(null,'',location.pathname+location.search)
}
$('roomNumber').oninput=()=>{
const field=$('roomNumber');field.value=field.value.replace(/[^0-9]/g,'');
$('findRoom').classList.toggle('complete',field.value.length===6);onlineError('')
};
$('roomNumber').oninput();
$('findRoom').onsubmit=e=>{e.preventDefault();const id=$('roomNumber').value.trim();if(!/^\d{6}$/.test(id))return onlineError('请输入 6 位数字房间号');enterRoom({op:'join',id})};
if(directMode){
$('roomList').innerHTML='<div class="peerHint">好友直连时，双方可能看到彼此的网络地址。</div>'
}else roomList()
}
async function roomList(quiet=false){
clearTimeout(multi.listTimer);
const refresh=quiet===true;
const dest=$('roomList');if(!dest)return;
if(!refresh){dest.textContent='正在寻找房间…';onlineError('')}
try{
const {rooms}=await roomRequest({op:'list'});
if(dest!==$('roomList'))return;
const ticket=JSON.stringify(rooms);
if(refresh&&ticket===dest.dataset.snapshot)return;
dest.dataset.snapshot=ticket;
dest.innerHTML=rooms.length?rooms.map((r,i)=>'<button class="listedRoom" data-join="'+i+'" '+(r.count>=6?'disabled':'')+'><span><b>'+safeName(r.name)+'的房间</b><small>#'+r.id+' · '+MAPS[r.map].name+' · '+badge(r.locked)+'</small></span><strong>'+r.count+'/6　'+(r.count>=6?'已满':'加入 ›')+'</strong></button>').join(''):'<div class="noRooms">暂无等待中的房间，创建一间邀请朋友吧。</div>';
all('[data-join]',b=>b.onclick=()=>{const r=rooms[+b.dataset.join];if(r.locked)joinForm(r);else enterRoom({op:'join',id:r.id})})
}catch(e){if(dest===$('roomList')){dest.textContent=e.message;delete dest.dataset.snapshot}}
finally{
if(dest===$('roomList')&&panelOpen&&multi.view==='raceMenu'&&!multi.key&&/^https?:$/.test(location.protocol)){
clearTimeout(multi.listTimer);
multi.listTimer=setTimeout(()=>{if(dest===$('roomList')&&panelOpen&&multi.view==='raceMenu'&&!multi.key)roomList(true)},4000)
}
}
}
function joinForm(r,msg=''){
const create=!r;
sheetNet('roomForm',create?'创建房间':'加入房间',
(create?'<div class="roomCaption">房主选择雪道</div>'+mapList(mapID):'<div class="netEyebrow">房间 #'+r.id+(r.map!=null?'　·　'+MAPS[r.map].name:'')+'</div>')+
'<form id="roomForm"><label for="roomPwd">房间密码'+(create?'（选填）<strong id="roomAccess">公开房间</strong>':'')+'</label><input type="password" autocomplete="new-password" id="roomPwd" maxlength="32" placeholder="'+(create?'留空即为公开房间':'请输入房间密码')+'">'+
'<p>'+(create?(directMode?'同一 Wi-Fi 下邀请好友，房主退出或刷新即散房':'2–6 人 · 公开房间可自由加入'):'使用房主分享的临时口令')+'</p>'+
'<div class="roomActions"><button id="lobbyBack" type="button">返回大厅</button><button class="primary" type="submit">'+(create?'确认创建':'确认加入')+'</button></div></form>');
bindRoomMaps();
$('lobbyBack').onclick=menuRaces;
if(create)$('roomPwd').oninput=()=>{
const locked=$('roomPwd').value.length>0;
ui('roomAccess',locked?'已设密码':'公开房间');
$('roomAccess').classList.toggle('locked',locked)
};
$('roomForm').onsubmit=e=>{e.preventDefault();const password=$('roomPwd').value;
if(!create&&!password)return onlineError('请输入房间密码');
enterRoom(create?{op:'create',map:mapID,password}:{op:'join',id:r.id,password})};
onlineError(msg)
}
function rememberSession(key){
if(directMode)return;
try{if(key)sessionStorage.setItem(sessionKey,JSON.stringify(key));else sessionStorage.removeItem(sessionKey)}catch{}
}
async function enterRoom(action){
if(care.guarded||multi.sending||multi.key)return;
if(waitForMoves(()=>enterRoom(action)))return;
const current=$('details').firstElementChild;
multi.sending=true;onlineError('');multi.latency=Infinity;
const trigger=action.op==='match'?$(action.team?'teamRace':'matchRace').querySelector('b'):document.querySelector('#roomForm button[type=submit],#findRoom button');
const label=trigger?.textContent;
if(trigger){trigger.disabled=true;trigger.textContent='连接中…'}
if(directMode)onlineError(action.op==='match'?'正在寻找排位对手…':action.op==='create'?'正在建立好友房间…':'正在连接房主…');
try{
if(!await care.allowRoom(directMode,action.op==='match')){onlineError('');return}
if(directMode)await prepareFriends();
if(!panelOpen||$('details').firstElementChild!==current||care.guarded)return;
const data=await roomRequest({...netProfile(),...action});
if(!panelOpen||$('details').firstElementChild!==current){roomRequest({op:'leave',id:data.id,token:data.token}).catch(()=>{});return}
multi.key={id:data.id,token:data.token};multi.rev++;rememberSession(multi.key);acceptRoom(data);scheduleSync()
}catch(e){
if(current!==$('details').firstElementChild||!panelOpen)return;
if(e.code==='password'&&!$('roomPwd'))joinForm({id:action.id},'请输入房间密码');
else onlineError(e.message)
}finally{multi.sending=false;if(trigger){trigger.disabled=false;trigger.textContent=label}}
}
function roomSeats(r){
return Array.from({length:6},(_,i)=>{
const p=r.players[i];
return p?'<div class="seat"><i style="background:'+seatColors[i]+'">'+(i+1)+'</i>'+helmetArt(p.suit,p.lens)+(p.id===r.host?symbolArt('crown'):'')+'<span><b>'+safeName(p.nick)+(p.id===r.me?' · 你':'')+'</b><small>'+(p.id===r.host?'房主':'滑手')+' · '+jacketNames[p.suit]+'</small></span></div>':'<div class="seat empty"><i>'+(i+1)+'</i>等待加入</div>'
}).join('')
}
function showWaiting(r){
if(r.ranked){
sheetNet('waiting',r.team?'团队排位　3v3':'个人排位　1v1','<div class="duelQueue"><i></i><strong>匹配中　'+r.count+' / '+(r.team?6:2)+'</strong><span>'+grade()+'　·　雪峰分 '+save.summit+'</span><small>'+(r.team?'名次得分 6 → 1　未完赛 0　队伍总分决胜':'随机抽取双方已解锁的雪道')+'</small><button id="leaveRoom">取消匹配</button></div>',true);
$('leaveRoom').onclick=()=>exitRoom();return
}
const own=isHost(r);
sheetNet('waiting','房间 #'+r.id,
'<div class="roomHead"><b>'+badge(r.locked)+'　·　'+r.count+' / 6 人</b>'+(canScan()?'<button id="inviteQR">手机扫码</button>':pagesHost&&location.protocol!=='file:'?'<button id="copyInvite">复制邀请链接</button>':'<span>告诉朋友房间号即可加入</span>')+'</div>'+
'<div id="inviteBox" hidden></div><div class="roomCaption">'+(own?'选择比赛雪道':'房主选择的雪道')+'</div>'+mapList(r.map,!own)+
'<div class="seats">'+roomSeats(r)+'</div><div class="roomActions"><button id="leaveRoom">退出房间</button><button class="primary" id="launchRoom" '+(!own||r.count<2?'disabled':'')+'>'+(own?(r.count<2?'等待另一名滑手':'开始比赛 · '+r.count+' 人'):'等待房主开赛')+'</button></div>',true);
if($('copyInvite'))$('copyInvite').onclick=()=>copyInvite(r.id);
if($('inviteQR'))$('inviteQR').onclick=()=>{
const box=$('inviteBox');box.hidden=!box.hidden;
if(!box.hidden)box.innerHTML='<img class="qrcode" alt="手机加入游戏" src="/phone.png"><p>扫码进入游戏，在联机竞技加入 #'+r.id+'。</p>'
};
$('launchRoom').onclick=()=>roomAction('start');$('leaveRoom').onclick=()=>exitRoom();
if(own)bindRoomMaps()
}
function scheduleSync(){
clearTimeout(multi.timer);
if(!multi.key||multi.room?.ranked&&multi.room.phase==='complete')return;
const delay=multi.failSince?950:multi.room?.phase==='race'?(multi.room.self?.finished?280:48):multi.room?.phase==='complete'?700:420;
multi.timer=setTimeout(syncRoom,delay)
}
async function syncRoom(){
if(!multi.key||multi.sending)return;
const rev=multi.rev,frames=multi.queue.slice(-96);
try{
const r=await roomRequest({...multi.key,op:'sync',round:multi.round,frames});
if(multi.rev!==rev)return;
try{acceptRoom(r)}catch(problem){
console.error('比赛状态读取失败',problem);
return exitRoom('比赛数据异常，已返回大厅。请重新加入。')
}
}catch(e){
if(multi.rev!==rev)return;
if(e.code==='gone')return exitRoom(e.message,false);
if(!multi.failSince)multi.failSince=Date.now();
if(Date.now()-multi.failSince>(multi.room?.phase==='race'?24000:40000))return exitRoom('连接超时，请重新加入房间。',false);
onlineError('连接中断，正在重连…');vis('netWarning',true)
}finally{if(multi.rev===rev)scheduleSync()}
}
async function roomAction(op,extra={}){
if(!multi.key||multi.sending)return;
const rev=++multi.rev;clearTimeout(multi.timer);multi.sending=true;
try{const r=await roomRequest({...multi.key,op,...extra});if(multi.rev===rev)acceptRoom(r)}
catch(e){if(multi.rev===rev){if(e.code==='gone')exitRoom(e.message,false);else onlineError(e.message)}}
finally{multi.sending=false;if(multi.rev===rev)scheduleSync()}
}
function exitRoom(message='',notify=true){
closeTrails();flushSnow();
if(notify&&!message)recordDuel(multi.room,true);
const key=multi.key;if(key&&notify)roomRequest({...key,op:'leave'}).catch(()=>{});
if(!key||!notify)friends?.close();clearTimeout(multi.timer);rememberSession(null);multi.rev++;
Object.assign(multi,{room:null,key:null,stamp:'',round:0,failSince:0,queue:[],settled:0,sending:false,view:''});
for(const id of ['netWarning','netExit','netCount','netNames'])vis(id,false);
vis('dismiss',true);panelOpen=false;vis('panel',false);hideOpponents();clearKeys();
mode='ready';matchType='race';setMap(mapID);navTo('home');menuRaces();
if(message)onlineError(message)
}
function acceptRoom(r){
const old=multi.room;multi.room=r;if(multi.failSince)onlineError('');multi.failSince=0;vis('netWarning',false);
if(r.phase==='waiting'){
if(old?.phase!=='waiting'){
clearKeys();hideOpponents();mode='ready';matchType='race';multi.queue=[];multi.round=r.round;
setMap(r.map);navTo('home');
for(const id of ['netExit','netCount','netNames'])vis(id,false)
}else if(mapID!==r.map)setMap(r.map);
const stamp=JSON.stringify([r.id,r.phase,r.host,r.map,r.players.map(p=>p.id)]);
if(multi.stamp!==stamp){multi.stamp=stamp;showWaiting(r)}
return
}
recordRoomSnow(r);
if(!old||old.phase==='waiting'||multi.round!==r.round){
closeTrails();
multi.round=r.round;multi.queue=[];multi.stamp='';multi.view='run';panelOpen=false;
vis('panel',false);vis('dismiss',true);matchType='lan';setMap(r.map);play(true);
state=r.self;vis('netNames',true)
}
reconcileRace(r);
if(r.phase==='complete'||r.self.finished||r.players.find(p=>p.id===r.me).out)netFinish(r)
}
function netFinish(r){
const complete=r.phase==='complete',me=r.players.find(p=>p.id===r.me);
const stamp=JSON.stringify([r.phase,r.host,r.players.map(p=>[p.done,p.out,p.left,p.rank])]);
if(stamp===multi.stamp)return;multi.stamp=stamp;
const updating=mode==='netwait';
mode='netwait';multi.view='netResult';panelOpen=false;vis('panel',false);heads();clearKeys();hideOpponents();
for(const id of ['netCount','netExit','netNames'])vis(id,false);
if(complete)recordDuel(r);
if(complete&&me.done&&multi.settled!==r.round){
multi.settled=r.round;
const receipt=r.id+'-'+r.me+'-'+r.round;
if(save.latestRace?.receipt===receipt)settled={xp:save.latestRace.xp,coins:save.latestRace.coins};
else{
const result=settle(r.self,{rank:me.rank,total:me.score/120});
save.latestRace={receipt,xp:result.xp,coins:result.coins};commit();pulse(720,.3,.09,960)
}
}
showFinish(r.self,r,updating);
}
function queueInput(s,u){
const tick=Math.round(s.t*120),q=multi.queue,last=q[q.length-1];
const k={x:u.x,y:u.y,load:u.load,spin:u.spin,invert:u.invert||0,trick:u.trick||0,edge:!!u.edge,jump:!!u.jump,grab:!!u.grab,boost:!!u.boost,balanceOnly:!!u.balanceOnly};
if(last&&last[1]===tick&&Object.keys(k).every(key=>k[key]===last[2][key]))last[1]++;
else q.push([tick,tick+1,k]);
if(q.length>110)q.shift()
}
function reconcileRace(r){
const s={...r.self},ack=Math.round(s.t*120);let t=ack;
multi.queue=multi.queue.filter(a=>a[1]>ack);
for(const [from,to,keys] of multi.queue){
if(from>t||s.finished)break;
while(t<to&&!s.finished){stepRace(s,keys);t++}
}
state=s;
if(t===ack&&multi.queue.length&&multi.queue[0][0]>t)multi.queue=[];
}
function netDelta(now,s){
const r=multi.room,secs=(now+multi.offset-r.start)/1000;
const caption=secs<0?String(Math.min(3,Math.ceil(-secs))):'出发';
vis('netCount',secs<.56);
if(secs<.56){
if($('netDigit').textContent!==caption)pulse(secs<0?495:960,.12,.065,secs<0?420:1240);
ui('netDigit',caption);ui('netTrack',course.name+'　·　'+(r.team?teamName(r.players.find(p=>p.id===r.me).team):r.players.length+' 人竞速'))
}
if(secs<0)rushTap=false;
const max=Math.max(0,Math.floor(secs*120)-Math.round(s.t*120));
return (Math.min(36,max)+.0001)/120
}
function netOpponents(s,dt){
const r=multi.room;
const prev=rivals;
rivals=r.players.filter(p=>p.id!==r.me).map((p,i)=>{
const a=prev[i],extra=p.out||p.done?0:clamp(s.t-p.tick/120,0,.20);
const tx=p.x+Math.sin(p.y)*p.speed*extra,td=p.done?TOTAL:Math.min(TOTAL-.01,p.d+Math.cos(p.y)*p.speed*extra);
const k=!a||a.id!==p.id||abs(a.d-td)>4||p.done?1:1-Math.exp(-30*dt);
return {...p,x:mix(a?.x??tx,tx,k),d:mix(a?.d??td,td,k),t:p.tick/120,final:p.score/120,name:p.nick}
})
}
const teamTint=id=>id===0?'#60e8ff':'#ff9852';
const tagPos=new V();
function tagOpponents(){
const live=isRace()&&mode==='run';vis('netNames',live);
if(!live)return;
cam.updateMatrixWorld();
const occupied=[],edges=[0,0],compact=innerWidth<750||innerHeight<480;
const spacing=compact?20:24,tagHalf=innerWidth<550?40:52;
const near=rivals.map((op,i)=>({op,i,gap:op.d-state.d})).sort((a,b)=>a.gap-b.gap);
for(let i=0;i<5;i++)$('netName'+i).hidden=true;
for(const {op,i,gap} of near){
if(op.done||op.out||gap<-.8||gap>65)continue;
const el=$('netName'+i);
tagPos.set(op.x,heightAt(op.d)+2.02+(op.air||0),-op.d).project(cam);
const sx=(tagPos.x+1)*innerWidth/2,sy=(1-tagPos.y)*innerHeight/2;
if(tagPos.z>1||tagPos.z< -1||!Number.isFinite(sx+sy))continue;
const right=sx>innerWidth/2,side=right?1:0,outside=sx<tagHalf||sx>innerWidth-tagHalf||!followers[i].root.visible;
const tint=online()?multi.room.team?teamTint(op.team):seatColors[op.seat-1]:['#ff903e','#4bd5ff','#ff7489'][i];
let x=sx,y=sy,name=online()?op.nick:op.name;
if(outside){
if(gap<0||edges[side]>=2)continue;
x=right?innerWidth-tagHalf-7:tagHalf+7;
y=innerHeight*.44+edges[side]++*spacing;
const label=name.slice(0,4)+' '+(gap<1?'<1':Math.round(gap))+'m';
name=right?label+' ▸':'◂ '+label;
}else{
if(gap>43&&!online())continue;
if(online())name=(multi.room.team?teamName(op.team)[0]:op.seat)+' · '+name;
const top=innerHeight<500?72:innerWidth<650?143:109;
if(y<top||y>innerHeight*.8)continue;
for(let k=0;k<5&&occupied.some(a=>abs(a.x-x)<tagHalf*1.75&&abs(a.y-y)<spacing-1);k++)y-=spacing;
if(y<top)continue;
occupied.push({x,y})
}
const target=state.windTime>0&&state.windId===(op.id??op.idBot);
el.hidden=false;el.style.borderLeftColor=target?'#ecff55':tint;
el.style.color=target?'#ecff55':'';
el.textContent=target?'» '+name:name;
el.style.left=x+'px';el.style.top=y+'px'
}
}
function drawPlaces(){
for(let i=0;i<5;i++){
const op=rivals[i],dot=$('pos'+i);
dot.hidden=!op||!!op.out;
if(op&&!op.out){dot.style.left=100*op.d/TOTAL+'%';dot.style.backgroundColor=online()?multi.room.team?teamTint(op.team):seatColors[op.seat-1]:''}
}
}
function netQuit(show){
clearKeys();vis('netExit',show);
if(show)ui('exitMessage',(directMode&&multi.room&&isHost(multi.room)?'房主退出，全房散场。':'退出将记为未完赛。')+(multi.room?.ranked&&multi.room.now>=multi.room.start?'中途退出扣 1 雪峰分。':''))
}
function initOnline(){
$('stayNet').onclick=()=>netQuit(false);$('exitNet').onclick=()=>exitRoom();
for(let i=0;i<5;i++)$('netNames').insertAdjacentHTML('beforeend','<span id="netName'+i+'" hidden></span>');
if(pagesHost){
window.addEventListener('hashchange',checkInvitation);
if(directMode)window.addEventListener('pagehide',()=>{friends?.close();if(multi.key)exitRoom('房间已关闭，请重新加入。',false)})
}
if(care.guarded){rememberSession(null);return}
let saved;if(!directMode)try{saved=JSON.parse(sessionStorage.getItem(sessionKey)||'null')}catch{}
if(saved?.token&&save.joined){
const restore=()=>{
multi.key=saved;multi.rev++;
sheetNet('waiting','正在重连','<p>正在恢复房间 #'+safeName(saved.id)+'</p><button id="leaveRoom">退出房间</button>',true);
$('leaveRoom').onclick=()=>exitRoom();syncRoom()
};
if(!waitForMoves(restore))restore()
}else checkInvitation()
}

const plainMotion=!canUnzip||initialRig.plain;
let movesReady=!initialRig.prefix,loadingMoves=false,afterMoves=null;
const waitPanel=$('moveWait');
function waitForMoves(action){
if(movesReady)return false;
if(waitPanel.open)return true;
afterMoves=action;
waitPanel.showModal();
if(!loadingMoves)fetchMoves();
return true
}
waitPanel.oncancel=waitPanel.querySelector('button').onclick=()=>{
afterMoves=null;waitPanel.close()
};
waitPanel.addEventListener('keydown',e=>e.stopPropagation());
$('retryMoves').onclick=()=>fetchMoves();
async function fetchMoves(){
if(loadingMoves||movesReady)return;
loadingMoves=true;
const meter=$('moveMeter'),label=$('moveStatus');
const progress=(n,total)=>meter.style.width=Math.round(100*n/total)+'%';
label.textContent='正在装配动作';progress(0,1);$('retryMoves').hidden=true;
let data;
try{
if(plainMotion)data=await loadMotion(arcFiles.legacy,progress);
else data=await loadMotion(arcFiles.moves,progress,initialRig.prefix).catch(()=>{
label.textContent='正在恢复动作';progress(0,1);
return loadMotion(arcFiles.quick,progress)
})
}catch{
label.textContent='动作载入中断';$('retryMoves').hidden=false;
loadingMoves=false;return
}
swapRig(data);
initialRig=null;movesReady=true;loadingMoves=false;
const next=afterMoves;afterMoves=null;
if(waitPanel.open)waitPanel.close();
if(launchDone)setTimeout(requestHD,650);
if(next)next()
}
if(!movesReady)fetchMoves();

let hdStarted=false,hdPending=null;
const pendingTextures=[];
function requestHD(){
if(!movesReady||!launchDone||save.detail==='low'||plainMotion)return;
if(hdStarted){useHD();return}
if(save.detail!=='high'&&(navigator.connection?.saveData||/2g/.test(navigator.connection?.effectiveType)))return;
hdStarted=true;
const texture=(url,image)=>{
const next=new Image();
next.onload=()=>{
if(next.width>renderer.capabilities.maxTextureSize)return;
pendingTextures.push([image,next]);useHD()
};
next.src=url
};
if(renderer.capabilities.maxTextureSize>=7168)texture(arcFiles.sky,skyImg);
texture(arcFiles.pine,pineImg);
loadMotion(arcFiles.hd).then(data=>{hdPending=data;useHD()}).catch(()=>{hdStarted=false})
}
function useHD(){
if(mode!=='ready'||lost||save.detail==='low')return;
while(pendingTextures.length){
const [image,next]=pendingTextures.pop();
image.dispose();image.image=next;image.needsUpdate=true;drawNow=true;
if(image===skyImg&&$('finishSpray').dataset.ready)document.querySelector('.finishSky').style.backgroundImage='url("'+next.src+'")'
}
if(!hdPending)return;
const data=hdPending;hdPending=null;
swapRig(data)
}
function swapRig(data){
const old=riderGeo;
installRider(data);
actor.geometry=shActor.geometry=riderGeo;
for(const mesh of [...botGeos,...remoteGeos.values()])mesh.dispose();
remoteGeos.clear();botGeos.length=0;makeBotShapes();
for(const op of followers)op.body.geometry=botGeos[1];
old.dispose();
const look=screenMode==='shop'?storefront.look:screenMode==='fit'&&preview?preview:save;
switchBody(look.avatar,look.hair);
finishOutfit='';drawNow=true
}

initGuide();initLobby();initPlayer();initOnline();heads();
care.watch(()=>({paused:mode==='pause',defer:trailMap.open||mode==='run'&&isRace()}));
requestAnimationFrame(frame)
}
