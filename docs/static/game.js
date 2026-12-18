function runWhiteArc(initialRig){
'use strict';
document.head.appendChild(document.createElement('style')).textContent="/* Results use the whole display. Keep all three actions clear of touch safe areas. */\n#finishScreen{\n --left:max(4.6vw,env(safe-area-inset-left));--right:max(5.2vw,env(safe-area-inset-right));\n --bottom:max(3.9vh,env(safe-area-inset-bottom));--bar:clamp(54px,8.4vh,84px);\n --ui:clamp(12px,min(1.27vw,2.3vh),22px);\n position:fixed;inset:0;z-index:8;isolation:isolate;overflow:hidden;\n background:radial-gradient(ellipse at 74% 6%,#153457 0,transparent 55%),linear-gradient(149deg,#0a2243,#040f23 78%);\n font-size:var(--ui);font-variant-numeric:tabular-nums;color:#f3faff\n}\n#finishScreen:before{content:\"\";position:absolute;inset:0;z-index:-1;opacity:.5;\n background:repeating-linear-gradient(117deg,#94c6ff09 0 1px,transparent 1px 10px);\n mask-image:linear-gradient(140deg,#000 25%,transparent 59%,#000 114%)}\n.finishArt{position:absolute;inset:0 45% 0 0;container-type:size;pointer-events:none;z-index:-1}\n.finishSky,.finishGlow,.finishTrails,#finishSpray{position:absolute;inset:0;width:100%;height:100%}\n.finishSky{width:128%;background-position:45% 50%;background-size:cover;filter:saturate(1.32) brightness(1.48);\n mask-image:linear-gradient(90deg,black 49%,transparent 96%)}\n#finishScreen[data-course=\"1\"] .finishSky{filter:hue-rotate(39deg) saturate(1.2) brightness(1.48)}\n#finishScreen[data-course=\"2\"] .finishSky{filter:hue-rotate(133deg) saturate(1.4) brightness(1.55)}\n.finishGlow{width:126%;background:radial-gradient(ellipse 43% 38% at 39% 52%,#269aff75,transparent 96%),\n radial-gradient(ellipse 38% 27% at 38% 61%,#a4faff70,#0876b53d 59%,transparent),\n linear-gradient(0deg,#031026 2%,#031127d6 18%,transparent 42%,transparent 76%,#0719367a);\n mask-image:linear-gradient(90deg,black 57%,transparent)}\n.finishTrails,#finishSpray{mask-image:linear-gradient(90deg,#000 58%,transparent 98%);opacity:.82}\n.finishTrails{filter:drop-shadow(0 0 6px #25d6ff)}\n#finishSpray{mask-image:linear-gradient(0deg,transparent 9%,#000 36%,#000 58%,transparent 98%);opacity:.78}\n#finishRider{position:absolute;top:42%;left:68%;width:min(72cqw,79cqh);height:auto;translate:-50% -50%;\n transform:scaleY(-1);filter:drop-shadow(-5px -15px 18px #01123447)}\n.finishPlace{position:absolute;left:8.8%;top:22%;font-size:min(38cqw,38cqh);line-height:.82;font-family:Arial,Helvetica,sans-serif;\n font-weight:1000;transform:skewX(-11deg) rotate(-3deg);filter:drop-shadow(-.012em .024em 0 #0b5c93) drop-shadow(0 .03em .08em #01225078)}\n.placeNumber{display:flex;align-items:start;gap:.025em}\n.placeNumber b{display:block;letter-spacing:-.035em;line-height:.8;padding:0 .04em .035em 0;\n background:linear-gradient(172deg,#fff 12%,#f1ffff 47%,#b4e6fc 48%,#ecfeff 70%,#7bd7f1);\n background-clip:text;-webkit-background-clip:text;color:transparent;-webkit-text-stroke:.011em #ecfcff}\n.placeNumber.p1 b{background-image:linear-gradient(172deg,#fff6be 0%,#fff370 42%,#ffbd30 43%,#fff791 89%);-webkit-text-stroke-color:#fff7b2}\n.placeNumber i{display:block;font-size:.19em;line-height:1.04;font-style:normal;letter-spacing:-.07em;\n color:var(--lime);border-bottom:.1em solid currentColor;margin:.12em 0 0 .04em}\n.finishWord{display:block;font-size:.257em;letter-spacing:-.055em;line-height:.9;color:#efffff}\n.finishEvent{position:absolute;top:max(env(safe-area-inset-top),6vh);left:var(--left);display:flex;align-items:center;gap:.7em;line-height:1.2;white-space:nowrap}\n.finishEvent svg{width:2.1em}\n.finishEvent b{font:italic 950 1.25em Arial,sans-serif;letter-spacing:.015em}\n.finishEvent i{height:1em;border-left:1px solid #b2e5ff63;transform:skew(-17deg);margin:0 .55em}\n.finishEvent span{font-size:.94em;font-weight:680;letter-spacing:.08em}\n#finishMode{color:#b6d5eb;font-size:.83em;font-weight:500}\n.finishCaption{position:absolute;bottom:calc(var(--bar) + var(--bottom) + 8vh);left:var(--left);text-shadow:0 3px 15px #05132c}\n#finishTitle{margin:0;display:flex;align-items:center;gap:.5em;font-size:1.05em;line-height:1.25;color:var(--aqua);font-style:italic;font-weight:860;letter-spacing:.085em}\n#finishTitle:before{content:\"\";display:block;width:1.67em;height:1em;transform:skewX(-18deg);background:conic-gradient(#a5fff7 25%,transparent 0 50%,#a5fff7 0 75%,transparent 0) 0 0/.67em .67em}\n@media(min-height:561px){\n .officialTime #finishTitle:after{content:\" /　总成绩\";margin-left:.5em}\n}\n.finishClock{display:flex;align-items:center;gap:1.15em;white-space:nowrap;margin:.23em 0 .34em}\n#finishTime{font:italic 950 clamp(32px,min(5.15vw,8.4vh),106px)/1.09 Arial,Helvetica,sans-serif;letter-spacing:-.052em}\n#finishDelta{position:relative;display:block;color:var(--lime);font-size:1em;font-weight:780;white-space:nowrap;margin-top:.65em;text-shadow:0 1px 5px #001027,0 0 16px #041125}\n#finishLine{font-size:.94em;color:#cce4fc;font-weight:550;white-space:nowrap}\n#finishLine b{color:#fff;font-weight:800}\n.finishBoard{position:absolute;top:max(14.5vh,env(safe-area-inset-top));left:51%;right:var(--right);\n bottom:calc(var(--bar) + var(--bottom) + 8vh);display:flex;flex-direction:column;gap:2.3vh}\n.finishTabs{display:flex;align-items:stretch;gap:2.2em;box-shadow:inset 0 -1px #8aaacf48}\n.finishTabs button{position:relative;display:flex;align-items:center;gap:.35em;font-size:1.32em;font-weight:800;\n font-style:italic;padding:.26em .18em .59em 0;color:#94aec6;letter-spacing:.03em;white-space:nowrap}\n.finishTabs svg{fill:currentColor;width:1.12em;height:1.1em;transform:skew(-10deg)}\n.finishTabs button[aria-pressed=\"true\"]{color:white}\n.finishTabs button[aria-pressed=\"true\"] svg{color:var(--lime)}\n.finishTabs button[aria-pressed=\"true\"]:after{content:\"\";position:absolute;bottom:0;left:0;right:0;background:var(--lime);height:3px;transform:skewX(-20deg);box-shadow:0 0 16px #daff4536}\n.finishContent{min-height:0;flex:1;display:flex}\n#resultView,#detailView{flex:1;min-width:0}\n.finishList{height:100%;display:grid;grid-template-rows:1.5em repeat(var(--entries),minmax(0,1fr));gap:clamp(4px,1.1vh,12px);\n max-height:calc(var(--entries)*10.6vh + 1.5em)}\n.finishColumns,.finishEntry{display:grid;grid-template-columns:10% minmax(0,1fr) 20% 15% 23%;align-items:center;padding:0 3.4% 0 1%;\n text-align:right;white-space:nowrap;position:relative}\n.finishColumns{color:#c1d5e3;font-size:.8em;font-weight:550;letter-spacing:.015em}\n.finishColumns>:first-child,.finishEntry>b{text-align:center}\n.finishColumns>:nth-child(2){text-align:left;padding-left:.97em}\n.finishEntry{isolation:isolate;font-family:Arial,'PingFang SC','Microsoft YaHei',sans-serif;color:#c4daed}\n.finishEntry:before{content:\"\";position:absolute;inset:0;z-index:-1;\n background:linear-gradient(104deg,#284968c9,#102c4cbd 52%,#1d38549c);\n clip-path:polygon(.77em 0,100% 0,calc(100% - .77em) 100%,0 100%);\n box-shadow:inset 0 1px #c3f0ff22,inset 0 -1px #769bc121}\n.finishEntry.mine{color:#0a2c39}\n.finishEntry.mine:before{inset:0 -.38em;background:linear-gradient(110deg,#edff90 0,#d6ff3e 35%,#bbf536);\n box-shadow:inset 0 1px #fff99c,inset 0 -3px #a0d32b}\n.finishEntry>b{font:bold italic 1.48em/1 Arial,sans-serif;color:white;letter-spacing:-.04em}\n.finishEntry>b[data-rank=\"1\"]{color:#ffe177}\n.finishEntry>b[data-rank=\"2\"]{color:#d7e6ff}\n.finishEntry>b[data-rank=\"3\"]{color:#fca882}\n.finishEntry>strong{font:bold italic 1.24em/1 Arial,sans-serif;letter-spacing:-.03em;color:white}\n.finishEntry .timePenalty{font-size:.94em}.timePenalty:after{content:\" s\";font-size:.86em}\n.finishName{display:flex;align-items:center;gap:.54em;min-width:0;text-align:left;margin-left:.46em;font-size:1.03em;font-weight:750;color:white}\n.finishName .helmetArt{width:min(2.1em,5.1vh);flex:none;clip-path:polygon(0 0,100% 0,100% 89%,83% 100%,17% 100%,0 89%)}\n.finishName span{overflow:hidden;text-overflow:ellipsis}.finishName small{flex:none}\n.finishName small{font-size:.69em;padding:.05em .3em;background:#10273a;color:#dfff50;transform:skew(-7deg)}\n.finishEntry.mine :is(b,strong,.finishName){color:#091d32}\n.finishPending{grid-column:3/-1;font-size:.9em}\n#finishProgress{display:grid;grid-template-columns:1fr auto;align-items:center;gap:.26em 1em}\n.xpLabel{grid-column:1/-1;display:flex;align-items:baseline;gap:.55em;font-weight:700;color:#c2dbed;font-size:.91em}\n.xpLabel strong{font:bold italic 1.34em Arial,sans-serif;color:white}\n.xpLabel b{margin-left:auto;color:var(--aqua);font:bold italic 1.14em Arial,sans-serif}\n.finishTrack{height:.38em;transform:skewX(-19deg);background:#43617f70;grid-row:2}\n.finishTrack i{display:block;height:100%;background:var(--aqua);box-shadow:0 0 10px #5bfce775;transform-origin:left}\n#finishProgress>span{grid-row:2;font:600 .72em Arial,sans-serif;color:#abc7e1}\n.finishWait{color:var(--aqua);font-size:.9em}\n#finishError{color:#ffd09d;font-size:.88em}\n.finishActions{display:flex;position:absolute;bottom:var(--bottom);left:var(--left);right:var(--right);height:var(--bar);gap:.53em}\n.finishActions button{display:flex;align-items:center;justify-content:center;gap:.57em;font-size:1.11em;font-weight:790;white-space:nowrap;line-height:1.18}\n.finishActions svg{width:1.24em;height:1.24em;stroke:currentColor;stroke-width:2.2;fill:none}\n#finishBack{margin-right:auto;color:#d8edff;padding:0 .4em 0 0;font-size:1em}\n#finishReplay,#finishNext{padding:0 1.86em;clip-path:polygon(.74em 0,100% 0,calc(100% - .74em) 100%,0 100%);font-style:italic;background:linear-gradient(110deg,#254a68,#142f50);box-shadow:inset 0 1px #9fcfec55,inset 0 -3px #11253c}\n#finishReplay small{color:var(--aqua);font:italic bold .91em Arial}\n#finishNext{color:#0a2430;background:linear-gradient(105deg,#edff77 0%,#ceff38 67%,#b7f834 100%);\n font-size:1.4em;font-weight:950;min-width:10.6em;letter-spacing:.03em;box-shadow:inset 0 -4px #95c335,inset 0 2px #faffb6}\n#finishNext svg{width:1.08em}\n#finishNext:disabled{background:#193951;color:#b7cdde;box-shadow:none;cursor:default;font-size:1.14em}\n#finishNext:disabled svg{display:none}\n#finishScreen button:not(:disabled):hover{filter:brightness(1.15);color:var(--aqua)}\n#finishScreen #finishNext:not(:disabled):hover{color:#0a2430;filter:brightness(1.1)}\n.finishMetrics,.finishGoals{height:100%;display:grid;gap:.45em;grid-template-columns:repeat(3,1fr)}\n.finishMetrics>div,.finishGoals>div{display:flex;flex-direction:column;align-items:flex-start;justify-content:center;\n background:linear-gradient(110deg,#254664aa,#122f48aa);color:#b2cce3;padding:0 1.05em;font-size:.85em;min-height:0}\n.finishMetrics b,.finishGoals b{font:italic 800 1.45em Arial,'PingFang SC',sans-serif;color:#fff;margin-top:.15em}\n.finishGoals{grid-template-columns:1fr;max-height:31vh}\n.finishGoals>div{font-size:1.03em;flex-direction:row;align-items:center;justify-content:space-between;clip-path:var(--slant);padding:0 1.6em}\n.finishGoals b{font-size:1.18em;margin:0}\n.finishGoals .met b{color:var(--lime)}\n@media(min-aspect-ratio:12/5){\n .finishBoard{left:48%;right:8%}\n .finishArt{right:51%}\n #finishRider{left:64%}\n .finishPlace{left:15%}\n}\n@media (max-height:560px) and (orientation:landscape){\n #finishScreen{--bar:clamp(38px,11.6vh,54px);--ui:clamp(10.5px,min(1.55vw,3.25vh),15px);--bottom:max(3.1vh,env(safe-area-inset-bottom));--right:max(3.6vw,env(safe-area-inset-right))}\n .finishBoard{top:max(7vh,env(safe-area-inset-top));left:48%;gap:1.9vh;bottom:calc(var(--bar) + var(--bottom) + 4.5vh)}\n .finishArt{right:48%}\n .finishCaption{bottom:calc(var(--bar) + var(--bottom) + 4vh)}\n #finishTime{font-size:min(5.1vw,9.6vh)}\n .finishClock{gap:.85em}\n .finishList{gap:1vh;max-height:calc(var(--entries)*11.6vh + 1.5em)}\n .finishName{gap:.35em}.finishName .helmetArt{width:1.62em}\n .finishMetrics>div{padding:0 .75em}\n #finishScreen.fullGrid .finishBoard{top:max(3.2vh,env(safe-area-inset-top));gap:1.3vh}\n .fullGrid .finishList{gap:.62vh}\n .fullGrid .finishTabs button{font-size:1.12em;padding-bottom:.38em}\n .fullGrid .finishName .helmetArt{width:1.48em}\n .finishWord{font-size:.23em}\n}\n@media (max-aspect-ratio:6/5){\n #finishScreen{--bar:clamp(42px,6.7vh,72px);--left:max(5vw,env(safe-area-inset-left));--right:max(5vw,env(safe-area-inset-right));--bottom:max(2.5vh,env(safe-area-inset-bottom));--ui:clamp(11px,min(3.42vw,1.87vh),21px)}\n .finishArt{inset:0 0 49% 0}\n .finishArt:after{content:\"\";position:absolute;inset:60% 0 0;background:linear-gradient(transparent,#081a31 86%,transparent)}\n .finishSky,.finishGlow{width:100%;mask-image:linear-gradient(#000 64%,transparent)}\n .finishEvent{top:max(3.3vh,env(safe-area-inset-top));gap:.55em;font-size:.93em}\n .finishEvent i{margin:0 .28em}\n .finishPlace{top:23%;left:8%;font-size:min(38cqw,38cqh)}\n #finishRider{top:41%;left:69%;width:min(69cqw,77cqh)}\n .finishCaption{bottom:auto;top:31%}\n #finishTitle{font-size:.93em}\n .finishClock{gap:1em;margin:.17em 0}\n #finishTime{font-size:min(9vw,5.2vh)}\n #finishLine{font-size:.91em}\n #finishDelta{font-size:.91em;margin-top:.29em}\n .finishBoard{top:44.4%;left:var(--left);bottom:calc(var(--bottom) + var(--bar) + 2.9vh);gap:1.45vh}\n .finishTabs button{font-size:1.18em;padding:.25em .3em .52em 0}\n .finishTabs{gap:2.05em}\n .finishList{gap:.72vh;max-height:calc(var(--entries)*7.3vh + 1.4em);grid-template-rows:1.4em repeat(var(--entries),minmax(0,1fr))}\n .finishEntry,.finishColumns{grid-template-columns:10% minmax(0,1fr) 20% 14% 22.5%;padding:0 3.5% 0 1.2%}\n .finishEntry>strong{font-size:1.09em}\n .finishEntry>b{font-size:1.28em}\n .finishEntry>span{font-size:.91em}\n .finishColumns{font-size:.84em}\n .finishName{gap:.34em;font-size:.94em;margin-left:.33em}\n .finishName .helmetArt{width:1.85em}\n .finishName small{padding:.1em .24em}\n .finishEntry.mine:before{inset:0 -.27em}\n .finishActions{gap:.3em}\n #finishNext,#finishReplay{padding:0 1.13em;min-width:0}\n #finishNext{font-size:1.2em;flex:1.16}\n #finishReplay{font-size:1em;flex:1}\n #finishBack{font-size:.94em;margin-right:.3em}\n #finishNext:only-child,#finishReplay[hidden]+#finishNext{flex:none;margin-left:auto;min-width:10em}\n #finishReplay small{display:none}\n .finishActions button{gap:.29em}\n .finishMetrics{gap:.43em}\n .finishMetrics>div{padding:0 .81em}\n .finishMetrics b{font-size:1.3em}\n .fullGrid .finishList{gap:.42vh}\n .fullGrid .finishName .helmetArt{width:min(1.62em,3.17vh)}\n .fullGrid .finishBoard{top:42.6%;gap:1.15vh}\n .fullGrid .finishCaption{top:30.1%}\n}\n@media (max-width:365px) and (orientation:portrait),(max-width:720px) and (orientation:landscape){\n .finishName .helmetArt{display:none}\n #finishReplay small{display:none}\n}\n@media(max-width:365px),(max-width:785px) and (orientation:landscape){\n .finishEntry .timePenalty{font-size:.85em}\n #finishDelta,#finishLine{font-size:.86em}\n .finishClock{gap:.64em}\n}\n@media (prefers-reduced-motion:no-preference){\n #finishScreen{animation:resultFade .27s ease-out}\n .finishPlace{animation:placeIn .45s cubic-bezier(.22,.85,.3,1.16) both}\n #finishRider{animation:grabIn .6s cubic-bezier(.18,.81,.29,1) both}\n #finishSpray{animation:powderIn .82s ease-out both}\n .finishEntry{animation:rowIn .34s calc(.14s + .055s * var(--order)) ease-out both}\n .finishCaption,.finishActions,.finishMetrics,.finishGoals{animation:finishUp .34s ease-out both}\n .finishTrack i{animation:gainXP .75s .37s ease-out both}\n .finishActions button{transition:filter .15s,transform .14s}\n @keyframes resultFade{from{opacity:0}}\n @keyframes placeIn{from{translate:-11% 3%;opacity:0;scale:1.6}}\n @keyframes grabIn{from{translate:-36% -43%;scale:.78;opacity:0}}\n @keyframes powderIn{from{scale:.8;opacity:0}}\n @keyframes rowIn{from{translate:11% 0;opacity:0}}\n @keyframes finishUp{from{translate:0 10px;opacity:0}}\n @keyframes gainXP{from{transform:scaleX(0)}}\n}\n/* In-game menus frame the existing 3D scene, including the live track preview. */\n#menuBackdrop{display:none;position:fixed;inset:0;z-index:7;pointer-events:none;isolation:isolate;\n background:linear-gradient(90deg,transparent 9%,#03152b30 21%,#06172eea 44%,#06172e 65%),\n linear-gradient(0deg,#031127e8,transparent 28%,transparent 70%,#021632ab)}\n#menuBackdrop:before{content:\"\";position:absolute;inset:0;z-index:-1;\n background:radial-gradient(ellipse at 78% 6%,#27609836,transparent 49%),\n repeating-linear-gradient(117deg,#94c6ff08 0 1px,transparent 1px 10px);mask-image:linear-gradient(90deg,transparent 24%,black 80%)}\n.menuBrand,.menuStatus{position:absolute;left:max(5vw,env(safe-area-inset-left));display:flex;align-items:center;\n font-size:clamp(13px,1.48vw,24px);gap:.5em;text-shadow:0 3px 14px #02132ed9}\n.menuBrand{top:max(6vh,env(safe-area-inset-top));font-family:Arial,sans-serif;font-weight:950;font-style:italic}\n.menuBrand svg{width:1.85em}\n.menuStatus{bottom:max(7vh,env(safe-area-inset-bottom));gap:.9em;max-width:33vw}\n.menuStatus strong{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-style:italic;font-weight:850}\n.menuStatus:before{content:\"\";width:5px;height:1.1em;background:var(--lime);transform:skew(-18deg);flex:none}\n.menuStatus span{font-size:.7em;color:var(--aqua);font-weight:750;white-space:nowrap}\nbody:has(#panel:not([hidden])) :is(#hud,#hub){visibility:hidden}\nbody:has(#panel:not([hidden])) #menuBackdrop{display:block}\nbody:has(#panel:not([hidden])) #viewport{translate:-28vw 0}\n@media(min-aspect-ratio:6/5) and (min-width:701px){\n body:has(#panel:not([hidden])) #plazaStage{left:50%}\n}\nbody #panel,body #panel.online{background:none;backdrop-filter:none;display:flex;justify-content:flex-end;align-items:center;\n padding:0 max(6vw,env(safe-area-inset-right)) 0 max(42vw,env(safe-area-inset-left))}\nbody #panel .sheet,body #panel.online .sheet{width:100%;max-width:920px;\n max-height:calc(100dvh - max(2vh,env(safe-area-inset-top)) - max(2vh,env(safe-area-inset-bottom)));\n margin-inline:auto;background:none;border:0;clip-path:none;box-shadow:none;padding:2.6vh .45em;\n scrollbar-width:thin;scrollbar-color:#6894ad55 transparent}\nbody #panel .head{margin-bottom:clamp(10px,2.7vh,28px)}\nbody #panel .head h2,body #panel.online .head h2{position:relative;font-size:clamp(26px,min(3.55vw,6.2vh),62px);\n line-height:1.24;letter-spacing:.035em;font-weight:950;font-style:italic;padding:0}\nbody #panel .head h2:before,body #panel.online .head h2:before{display:none}\nbody #panel .head h2:after{content:\"\";display:block;margin-top:.23em;width:1.74em;height:4px;\n background:linear-gradient(90deg,var(--lime) 68%,transparent 68% 74%,var(--aqua) 74% 84%,transparent 84% 90%,var(--aqua) 90%);transform:skew(-25deg)}\nbody #panel .close{background:#30537877;box-shadow:none;color:#c6e7ff;clip-path:var(--corner)}\nbody #panel .close:hover{background:#366486;color:white}\n#panel #details .options button,#panel #details .roomActions button,#panel #details .roomRow button{\n border:none;border-radius:0;clip-path:polygon(8px 0,100% 0,calc(100% - 8px) 100%,0 100%);\n background:linear-gradient(112deg,#234765,#142f50);box-shadow:inset 0 1px #9fdcff36;color:#cbe4fa;font-weight:680}\n#panel #details .options button.chosen,#panel.online #details .roomActions .primary{\n color:#0a2331;background:linear-gradient(110deg,#e5ff72,#bdff32);box-shadow:inset 0 -3px #8cae32}\n#panel #details .options button{min-height:42px}\n#panel .roomMaps button{height:clamp(110px,19vh,214px)}\n#panel #details .netChoices button{min-height:clamp(80px,11vh,120px)}\n#panel #details .roomActions .primary:disabled{color:#c2d8eb;background:#1d3a56;box-shadow:none}\n#panel .roomMaps button:not(:disabled):hover{filter:brightness(1.2)}\n#panel.online .peerHint{color:#acc5da;line-height:1.65}\n@media (max-aspect-ratio:8/5){\n body #panel,body #panel.online{padding-right:max(4vw,env(safe-area-inset-right));padding-left:36vw}\n #menuBackdrop{background:linear-gradient(90deg,#03152b20 6%,#06172eeb 36%,#06172e 62%),linear-gradient(0deg,#031127da,transparent 28%)}\n body:has(#panel:not([hidden])) #viewport{translate:-32vw 0}\n .menuStatus,.menuBrand{left:max(3.5vw,env(safe-area-inset-left))}\n}\n@media(orientation:landscape) and (max-height:560px){\n body #panel,body #panel.online{padding-left:32vw;padding-right:max(3.6vw,env(safe-area-inset-right))}\n body:has(#panel:not([hidden])) #viewport{translate:-34vw 0}\n #menuBackdrop{background:linear-gradient(90deg,#03152b30 12%,#06172ee8 32%,#06172e 60%),linear-gradient(0deg,#031127da,transparent 28%)}\n .menuStatus,.menuBrand{left:max(3.5vw,env(safe-area-inset-left));max-width:26vw}\n body #panel .sheet,body #panel.online .sheet{padding:1.5vh .35em}\n body #panel .head{margin-bottom:1.8vh}\n body #panel .head h2,body #panel.online .head h2{font-size:clamp(20px,5.9vh,30px)}\n #panel .roomMaps button{height:clamp(60px,20vh,112px)}\n #panel #details .netChoices button{min-height:0}\n #panel #details .options button{min-height:34px}\n #panel #details .peerHint{font-size:10px;line-height:1.45}\n #panel .netChoices b{font-size:16px}\n #panel .netChoices span{font-size:10px}\n}\n@media(max-aspect-ratio:6/5),(max-width:700px){\n body #panel,body #panel.online{padding:0 max(5vw,env(safe-area-inset-right)) 0 max(5vw,env(safe-area-inset-left))}\n body:has(#panel:not([hidden])) #viewport{translate:0 0}\n #menuBackdrop{background:linear-gradient(150deg,#071d3abf,#03142aee 49%,#06172e 92%);backdrop-filter:blur(3px)}\n .menuBrand,.menuStatus{display:none}\n body #panel .sheet,body #panel.online .sheet{padding-inline:0}\n}\n@media(orientation:portrait) and (max-width:550px){\n #panel .roomMaps button{height:clamp(92px,16vh,158px)}\n #panel #details .netChoices button{min-height:73px}\n #panel .netChoices .iconArt{top:24px;width:20px;height:20px}\n #panel .netChoices b{font-size:16px}\n #panel .netChoices button:after{display:none}\n #panel .roomMaps button span{font-size:15px}\n #panel #details .options b{flex-basis:74px}\n}\n@media (max-aspect-ratio:4/5) and (min-height:610px){\n body #panel,body #panel.online{padding-top:25dvh;padding-bottom:env(safe-area-inset-bottom)}\n body #panel .sheet,body #panel.online .sheet{max-height:calc(74dvh - env(safe-area-inset-bottom))}\n body:has(#panel:not([hidden])) #viewport{translate:0 -24vh}\n body:has(#panel:not([hidden])) #plazaStage{left:53%;bottom:38%;height:35vh;width:min(76vw,58vh)}\n #menuBackdrop{background:linear-gradient(180deg,#03122a57,transparent 10%,#071a3196 21%,#06172e 31%);backdrop-filter:none}\n .menuBrand{display:flex;top:max(3.7vh,env(safe-area-inset-top));left:5vw;font-size:12px}\n body #panel .head{margin-bottom:1.6vh}\n}\n@media (prefers-reduced-motion:no-preference){\n body #panel .sheet,body #panel.online .sheet{animation:rowIn .23s ease-out both}\n}\n\n/* A live race keeps moving during the exit confirmation. */\n#netExit{background:linear-gradient(transparent,#031329d4 32%,#031329ed 68%,transparent);backdrop-filter:blur(4px)}\n#netExit section{width:min(92vw,520px);text-align:center;box-shadow:none;background:none;border:0;padding:1em 0}\n#netExit h2{font-size:clamp(23px,4.2vw,40px);font-weight:900;font-style:italic}\n#netExit .roomActions{border:none;justify-content:center}\n#netExit .roomActions button{clip-path:var(--slant);background:#234362;border:0;border-radius:0;\n min-width:42%;padding:.85em 1.5em;font-weight:800;font-style:italic}\n#netExit .roomActions .primary{background:var(--lime);color:#081f27}\n.summitRules{font-size:clamp(11px,1.5vw,14px);color:#99fff4;font-weight:700;margin-bottom:1em}\n.directNotice{display:flex;gap:.9em;align-items:center;line-height:1.5;font-size:clamp(13px,min(1.3vw,2.18vh),21px);\n padding:.59em 1.05em;background:linear-gradient(108deg,#1764759e,#18588333 85%,transparent);box-shadow:inset .24em 0 var(--aqua)}\n.directNotice svg{width:2em;flex:none;fill:none;stroke:var(--aqua);stroke-width:2.3;stroke-linecap:round}\n.directNotice b{color:var(--lime);font-weight:900}\n.directNotice span{display:block;color:#d2e8f8;font-size:.9em}\n@media(orientation:landscape) and (max-height:560px){\n .directNotice{font-size:clamp(11px,2.94vh,14px);padding:.36em .75em;gap:.54em}\n .directNotice svg{width:1.54em}\n .directNotice span{display:inline;margin-left:.9em}\n #panel.raceMenu #details .summitRules{margin-bottom:.3em}\n}\n/* The slope itself is the tutorial stage. Keep all the controls within the safe area. */\n#academy{\n --gl:max(4vw,env(safe-area-inset-left));--gr:max(4vw,env(safe-area-inset-right));\n --gt:max(4vh,env(safe-area-inset-top));--gb:max(4vh,env(safe-area-inset-bottom));\n --strip:clamp(53px,11.5vh,120px);--type:clamp(13px,min(1.32vw,2.34vh),25px);\n position:fixed;inset:0;isolation:isolate;z-index:8;font-size:var(--type);overflow:hidden;\n background:linear-gradient(100deg,transparent 30%,#04173233 39%,#04162ee6 52%,#04172ef7 63%,#081d36 100%),\n linear-gradient(0deg,#021228 0%,#00112ae8 10%,#01163284 24%,transparent 39%,transparent 73%,#031127b0)}\n#academy:before{content:\"\";position:absolute;inset:0;z-index:-1;pointer-events:none;\n background:radial-gradient(ellipse at 89% 15%,#2273b534,transparent 50%),\n repeating-linear-gradient(114deg,#a0d6ff07 0 1px,transparent 1px 13px);\n mask-image:linear-gradient(90deg,transparent 38%,black 85%)}\n#academy button{color:inherit;font-size:inherit;line-height:1.2;font-weight:800;margin:0;padding:0;border:0;box-shadow:none;\n border-radius:0;display:flex;align-items:center;justify-content:center;white-space:nowrap;transition:color .16s,background-color .16s}\n#academy button:focus-visible{outline:2px solid white;outline-offset:-3px}\n#academy svg{display:block;fill:none;stroke:currentColor;stroke-width:2;stroke-linejoin:round;stroke-linecap:round;flex:none}\n.coachBar,.coachBottom{display:flex;position:absolute;left:var(--gl);right:var(--gr);align-items:center}\n.coachBar{top:var(--gt);gap:.9em}\n.coachBar>strong{font-size:1.4em;letter-spacing:.06em;font-weight:950;transform:skew(-10deg);text-shadow:0 2px 8px #001f3c}\n#academy #coachBack{height:2.65em;width:3.3em;background:#badbff28;clip-path:polygon(19% 0,100% 0,81% 100%,0 100%)}\n#coachBack svg{width:1.52em;stroke-width:3}\n.coachDevice{display:flex;gap:3px;margin-left:auto;transform:skew(-12deg)}\n#academy .coachDevice button{height:2.8em;gap:.55em;padding:0 1.4em;font-size:.86em;background:#35557787;color:#cfe1f5}\n.coachDevice svg{width:1.39em;stroke-width:1.8;transform:skew(12deg)}\n#academy .coachDevice button[aria-pressed=true]{background:var(--aqua);color:#021d2b}\n.coachLesson{position:absolute;left:55%;right:calc(var(--gr) + 1vw);top:calc(var(--gt) + 3em);bottom:calc(var(--gb) + var(--strip) + 1em);\n display:flex;flex-direction:column;justify-content:center}\n.coachIndex{color:var(--aqua);font:italic 900 .9em/1.1 Arial,sans-serif;letter-spacing:.09em;display:flex;align-items:center;gap:1em}\n.coachIndex i{width:.44em;height:1.14em;background:var(--lime);transform:skew(-20deg);box-shadow:.64em 0 var(--aqua);margin-right:.2em}\n#coachEn{letter-spacing:.23em;color:#a6c4df}\n#academy #coachTitle{font-size:3.42em;line-height:1.18;letter-spacing:.035em;font-weight:950;margin:.17em 0 .48em;\n font-style:normal;transform:skew(-10deg);text-shadow:.055em .07em #124466}\n#coachSteps{display:grid;gap:.4em}\n#academy #coachSteps button{background:linear-gradient(100deg,#3d66814f,#37689510);padding:0 1.45em 0 1.25em;min-height:3.9em;\n position:relative;justify-content:flex-start;color:#e8f4ff;clip-path:polygon(.9em 0,100% 0,calc(100% - .9em) 100%,0 100%);gap:.9em}\n#coachSteps button i{font:italic 900 1.08em Arial;color:#80a3c6}\n#coachSteps button span{font-weight:750}\n#coachSteps button strong{margin-left:auto;display:flex;align-items:center;gap:.4em;font-size:.9em}\n#coachSteps kbd{border:0;background:#4172985c;box-shadow:inset 0 -2px #92bbd170;min-width:2.06em;height:auto;line-height:2.05em;\n display:block;padding:0 .62em;font-family:inherit;font-weight:850;font-size:1em;color:inherit;border-radius:.25em}\n#academy #coachSteps button[aria-current=true]{background:linear-gradient(100deg,#4cf9ec38,#24899b33);color:var(--aqua)}\n#coachSteps [aria-current=true] i{color:var(--aqua)}\n#coachSteps [aria-current=true] kbd{background:var(--aqua);box-shadow:inset 0 -2px #45b7b7;color:#07283a}\n#coachSteps [aria-current=true]:before{position:absolute;content:\"\";left:.39em;top:0;bottom:0;width:.34em;transform:skew(-13deg);background:var(--aqua)}\n.coachTip{margin:1.55em 1.05em 0 .4em;display:flex;align-items:flex-start;gap:.7em;line-height:1.64;color:#bbd2e8;font-size:.89em;min-height:3.28em;font-weight:550}\n.coachTip svg{width:1.32em;color:var(--lime);margin-top:.13em}\n.coachDemo{position:absolute;left:var(--gl);width:41%;bottom:calc(var(--gb) + var(--strip) + 4.4vh);color:white}\n.coachRead{display:flex;align-items:baseline;gap:.7em;margin-bottom:.5em;text-shadow:0 2px 8px #011935b8}\n#coachValue{font-size:2em;font-style:italic;font-weight:950;line-height:1.2;font-variant-numeric:tabular-nums}\n#coachUnit{font-weight:800;letter-spacing:.09em}\n.coachTimeline{display:flex;gap:1em;align-items:center}\n#academy .coachTimeline button{height:2.5em;min-width:2.5em;background:#051d3a96;border:1px solid #caf0ff66;border-radius:50%}\n#coachPlay svg{width:1.2em}\n#coachPlay:is(.stopped) svg:first-child,#coachPlay:not(.stopped) svg:last-child{display:none}\n#academy #coachRate{border-radius:.22em;min-width:3.6em;height:2.25em;font-style:italic}\n#scrub,#coachSeek{margin:0;border:none;border-radius:0;appearance:none;-webkit-appearance:none;padding:0;min-width:0;flex:1;height:2em;cursor:pointer;\n background:linear-gradient(to right,var(--aqua) var(--played),#dcf3ff70 var(--played)) center/100% .25em no-repeat;touch-action:none}\n#scrub::-webkit-slider-thumb,#coachSeek::-webkit-slider-thumb{width:12px;height:12px;appearance:none;-webkit-appearance:none;background:white;box-shadow:0 0 9px #73fff3;transform:rotate(45deg)}\n#scrub::-moz-range-thumb,#coachSeek::-moz-range-thumb{width:12px;height:12px;border:none;background:white;transform:rotate(45deg);border-radius:0}\n.coachBottom{bottom:var(--gb);height:var(--strip);gap:2vw}\n#coachTabs{display:flex;transform:skew(-9deg);flex:1;height:100%;gap:.24em}\n#academy #coachTabs button{flex:1;flex-direction:column;gap:.46em;color:#c3d7eb;background:linear-gradient(#264869db,#152e49e6);\n font-size:.9em;letter-spacing:.07em;border-bottom:3px solid #335875}\n#coachTabs svg{width:2.12em;height:2.12em;transform:skew(9deg);stroke-width:2.35}\n#academy #coachTabs [aria-pressed=true]{color:#052437;background:var(--aqua);border-bottom-color:#2f9fb1}\n#academy #coachPractice{flex:none;align-self:stretch;width:19%;gap:.55em;clip-path:polygon(.58em 0,100% 0,calc(100% - .58em) 100%,0 100%);\n font-size:1.36em;font-style:italic;font-weight:950;color:#09202e;background:linear-gradient(130deg,#e7ff67,#caff27);box-shadow:inset 0 -.2em #8bb843}\n#coachPractice svg{width:1.16em;stroke-width:4}\n@media(hover:hover){#academy #coachBack:hover,#academy #coachTabs button:hover,#academy .coachDevice button:hover,#academy #coachSteps button:hover{filter:brightness(1.2)}}\n#academy #coachPractice:hover{filter:brightness(1.1)}\n#pauseGuide{color:#a5e4ff;min-height:2.5em;white-space:nowrap}\n@media(max-height:565px) and (min-aspect-ratio:104/100){\n #academy{--gt:max(3.1vh,env(safe-area-inset-top));--gb:max(3.4vh,env(safe-area-inset-bottom));\n  --gl:max(3.5vw,env(safe-area-inset-left));--gr:max(3.5vw,env(safe-area-inset-right));--type:clamp(11px,min(1.63vw,3.25vh),17px);--strip:15vh}\n .coachLesson{left:50.5%;right:var(--gr);top:calc(var(--gt) + 2.25em);bottom:calc(var(--gb) + var(--strip) + .4em)}\n #academy #coachTitle{font-size:2.25em;margin:.15em 0 .29em}\n .coachIndex{font-size:.83em}\n #academy #coachSteps button{min-height:3.04em;padding-inline:1em 1.22em;gap:.58em}\n #coachSteps{gap:.22em}\n .coachTip{margin-top:.72em;line-height:1.4;min-height:2.8em;font-size:.94em}\n .coachDemo{bottom:calc(var(--gb) + var(--strip) + 3vh)}\n #coachValue{font-size:1.65em}\n .coachRead{margin-bottom:.16em}\n .coachDevice{font-size:.94em}\n #academy #coachPractice{width:17.5%;font-size:1.2em}\n #coachTabs svg{width:1.75em;height:1.75em}\n #academy #coachTabs button{gap:.25em;border-bottom-width:2px}\n}\n@media(max-aspect-ratio:104/100){\n #academy{--gt:max(2.5vh,env(safe-area-inset-top));--gb:max(2.4vh,env(safe-area-inset-bottom));--type:clamp(11px,min(3.5vw,1.73vh),21px);--strip:13vh;\n  background:linear-gradient(0deg,#04162f 0%,#051e38 52%,#04182eeb 58%,#03152d88 66%,transparent 77%,#01163680)}\n #academy:before{mask-image:linear-gradient(0deg,black,transparent 64%)}\n #academy .coachDevice button{padding:0 .86em;font-size:.92em}\n .coachBar{gap:.5em}\n .coachBar>strong{font-size:1.21em}\n .coachDemo{bottom:58.4%;width:auto;right:var(--gr)}\n .coachRead{margin-bottom:0}\n #coachValue{font-size:1.65em}\n .coachTimeline{gap:.86em}\n .coachLesson{top:42%;left:var(--gl);right:var(--gr);bottom:calc(var(--gb) + var(--strip) + .45em)}\n #academy #coachTitle{font-size:2.45em;margin:.15em 0 .4em}\n #coachSteps{gap:.35em}\n #academy #coachSteps button{min-height:3.45em;gap:.7em;padding-inline:1em 1.3em}\n .coachTip{margin:.9em .28em 0;line-height:1.5;min-height:3em;font-size:.96em}\n .coachBottom{gap:2.4vw}\n #coachTabs{display:grid;grid-template-columns:repeat(5,1fr);transform:skew(-6deg)}\n #academy #coachTabs button{flex-direction:row;border-bottom-width:2px;gap:.24em;letter-spacing:0;font-size:.92em}\n #coachTabs svg{width:1.1em;height:1.1em;transform:skew(6deg)}\n #academy #coachPractice{font-size:1.12em;flex-direction:column;gap:.4em;width:22%;clip-path:polygon(.34em 0,100% 0,calc(100% - .34em) 100%,0 100%)}\n}\n@media(max-aspect-ratio:104/100) and (max-height:700px){\n #academy #coachSteps button{min-height:3.1em}\n #academy #coachTitle{font-size:2.1em;margin:.12em 0 .26em}\n .coachTip{margin-top:.64em}\n}\n@media(prefers-reduced-motion:no-preference){\n #academy{animation:resultFade .22s ease-out}\n #coachTabs [aria-pressed=true]{animation:coachSelect .2s ease-out}\n @keyframes coachSelect{from{transform:translateY(6px)}}\n}\n/* In-run controls live on the snow, separate from the lobby and results. */\nbody #veil{--px:max(6.5vw,env(safe-area-inset-left));--pr:max(5vw,env(safe-area-inset-right));--pt:max(5vh,env(safe-area-inset-top));\n --pb:max(6vh,env(safe-area-inset-bottom));font-size:clamp(12px,min(1.52vw,2.63vh),29px);\n display:block;padding:0;isolation:isolate;overflow:hidden;backdrop-filter:none;-webkit-backdrop-filter:none;\n background:linear-gradient(104deg,#04162eff 0%,#04162ef2 19%,#061d38c7 31%,#061d3800 56%),\n linear-gradient(0deg,#011228f5 0%,#031a3899 16%,transparent 34%,transparent 76%,#02152a8c)}\n#veil:before{content:\"\";position:absolute;inset:0;pointer-events:none;\n background:repeating-linear-gradient(114deg,#a6e7ff0a 0 1px,transparent 1px 13px);mask-image:linear-gradient(90deg,black,transparent 48%)}\n#veil .pauseStack{position:absolute;left:var(--px);top:var(--pt);bottom:var(--pb);width:29%;display:flex;flex-direction:column;justify-content:center}\n.pauseTag{color:#adf8f5;letter-spacing:.18em;font:italic 900 .75em/1.4 Arial;display:flex;align-items:center;gap:1.1em}\n.pauseTag i{height:1.15em;width:.39em;background:var(--lime);box-shadow:.64em 0 var(--aqua);margin:0 .36em;transform:skew(-20deg)}\n.pauseTag span{opacity:.6}\n#veil #title{font:italic 950 3.7em/1.2 'PingFang SC','Microsoft YaHei',sans-serif;margin:.08em 0 .52em;\n letter-spacing:.03em;text-shadow:.05em .065em #1b4e70;white-space:nowrap}\n.pauseMenu{display:grid;gap:.42em;transform:skew(-9deg);margin-left:.52em}\n#veil .pauseMenu button{display:flex;text-align:left;align-items:center;gap:1em;padding:0 1.3em;border:none;\n font-size:1em;font-weight:800;letter-spacing:.04em;min-height:2.86em;border-radius:0;box-shadow:none;\n background:linear-gradient(102deg,#2b507bd9,#163859aa 78%,#14355790);color:#e6f5ff;white-space:nowrap;transition:translate .17s,filter .17s}\n#veil .pauseMenu button:focus-visible,#veil .pauseMenu button:hover{outline:none;translate:4%;box-shadow:inset .24em 0 var(--aqua);filter:brightness(1.23)}\n#veil .pauseMenu #continue{background:linear-gradient(104deg,#e9ff79,#cdff33);color:#081e2e;font-size:1.27em;\n font-weight:950;min-height:2.82em;box-shadow:inset 0 -.16em #9ab738;margin-bottom:.15em;filter:none}\n#veil .pauseMenu #continue:focus-visible{box-shadow:inset 0 -.16em #9ab738,inset .25em 0 #fff}\n#veil .pauseMenu small,#veil .pauseMenu span{margin-left:auto}\n#veil .pauseMenu small{color:var(--aqua);font-family:Arial;font-weight:900}\n#veil .pauseMenu span{font:900 1.58em/.8 Arial}\n#veil svg{fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:2}\n.pauseMenu svg{width:1.23em;height:1.23em;color:var(--aqua);transform:skew(9deg)}\n#continue svg,#back svg{color:inherit}\n#veil #close{position:absolute;right:var(--pr);top:var(--pt);background:#102c4bb3;clip-path:var(--slant);padding:.53em 1.04em}\n#veil #close svg{display:block;width:1.55em;height:1.55em}\n.pauseRoute{position:absolute;bottom:var(--pb);right:var(--pr);width:34%;font-size:.89em;text-align:right;text-shadow:0 .12em .55em #03182fe0}\n#pauseMode{font-size:.93em;font-weight:750;color:#e2f6ff;letter-spacing:.06em}\n#pauseMap{font-weight:950;font-size:2.15em;font-style:italic;line-height:1.42}\n#pauseSegment{display:inline-block;margin-left:1.25em;font-weight:750}\n.pauseTrack{position:relative;margin:.58em .2em .95em;background:#cddffe4a;height:.28em;transform:skew(-10deg)}\n.pauseTrack i,.pauseTrack:before,.pauseTrack:after{position:absolute;height:.58em;width:.2em;background:#f4ffff;top:-.15em}\n.pauseTrack:before,.pauseTrack:after{content:\"\";left:0}.pauseTrack:after{left:auto;right:0}\n#pauseFill{height:100%;background:var(--aqua);position:relative}\n#pauseFill:after{content:\"\";position:absolute;right:-.36em;top:-.22em;width:.73em;height:.73em;transform:rotate(45deg);background:var(--lime);box-shadow:0 0 .9em #dfff68}\n#veil #intro{color:#e4f4ff;font-size:.94em;font-weight:650;white-space:nowrap;margin:0}\n#veil.showData .pauseStack{width:39%}\n#veil.showData #title{font-size:2.7em}\n#veil #stats{margin:0 0 1.15em;gap:.55em;grid-template-columns:repeat(3,minmax(0,1fr))}\n#veil #stats div{border:none;font-size:.81em;background:#173c61c9;padding:.7em .9em;color:#b5d5eb}\n#veil #stats b{font-size:1.58em;white-space:nowrap}\n#veil #feelbar{margin:0;padding:0;border:none;gap:.32em;font-size:.87em}\n#veil #feelbar button{border:0;border-radius:0;clip-path:var(--slant);background:#1c4263;padding:.65em 1.32em;white-space:nowrap}\n#veil #feelbar .sel{background:var(--aqua);color:#061b2c}\n#dataBack{margin:1.4em 0 0;background:var(--lime);padding:.75em 1.7em;color:#05223b;font-weight:900;clip-path:var(--slant);font-style:italic}\n#review .replaytop,#review .revrow{border:0;border-radius:0;clip-path:var(--corner);background:linear-gradient(110deg,#09223bf7,#081e39e0);box-shadow:inset 0 -2px #79eaff77}\n#review .replaytop{top:max(4vh,env(safe-area-inset-top));font-style:italic;font-weight:850}\n#review .revrow{bottom:max(4vh,env(safe-area-inset-bottom));padding:9px 15px}\n#review #live{background:var(--lime);color:#071c32;clip-path:var(--slant);padding:.62em 1.55em;font-weight:900}\n#scrub{cursor:pointer;touch-action:none}\n@media(max-height:530px) and (min-aspect-ratio:104/100){\n body #veil{font-size:clamp(11px,min(1.83vw,3.58vh),18px);--pt:max(3.5vh,env(safe-area-inset-top));--pb:max(3.5vh,env(safe-area-inset-bottom))}\n #veil #title{font-size:2.46em;margin:.06em 0 .31em}\n #veil .pauseStack{width:32%}\n #veil .pauseMenu button{min-height:2.57em}\n #veil .pauseMenu #continue{min-height:2.36em}\n #veil.showData .pauseStack{width:43%}\n #veil .pauseMenu{gap:.28em}\n #veil #stats div{padding:.56em}\n #veil #feelbar button{padding:.65em 1.14em}\n #veil #intro{font-size:1em}\n}\n@media(max-aspect-ratio:104/100){\n body #veil{--px:max(5vw,env(safe-area-inset-left));--pt:max(2.8vh,env(safe-area-inset-top));--pb:max(3.5vh,env(safe-area-inset-bottom));font-size:clamp(12px,min(4.1vw,2vh),24px);\n  background:linear-gradient(0deg,#061b33 0%,#061c36 46%,#07192fd1 57%,transparent 71%,#03162a7d)}\n #veil .pauseStack,#veil.showData .pauseStack{left:var(--px);right:var(--pr);width:auto;top:47%;bottom:var(--pb)}\n #veil #title,#veil.showData #title{font-size:2.12em;margin:0 0 .4em}\n #veil .pauseMenu{transform:none;grid-template-columns:1fr 1fr;gap:.43em;margin:0}\n #veil .pauseMenu button{clip-path:polygon(.63em 0,100% 0,calc(100% - .63em) 100%,0 100%);gap:.6em;justify-content:center;\n  font-size:.93em;min-height:3.5em;padding:0 .85em}\n #veil .pauseMenu button:focus-visible,#veil .pauseMenu button:hover{translate:0}\n #veil .pauseMenu #continue{grid-column:1/-1}\n #veil .pauseMenu #continue{padding:0 1.45em;min-height:2.85em}\n #veil .pauseMenu button small{display:none}\n .pauseRoute{left:var(--px);right:var(--pr);width:auto;bottom:54%}\n .pauseTag{position:fixed;top:var(--pt);left:var(--px);line-height:2.6em}\n #pauseMap{font-size:1.7em}\n #pauseMode{float:left;line-height:2.4em}\n .pauseTrack{margin:.45em .22em .62em}\n #veil #stats{margin-bottom:.7em}\n #veil #stats div{padding:.52em .7em}\n #veil #dataBack{margin-top:.76em}\n #review .revrow{gap:.2em;padding:.45em .6em}\n}\n@media(prefers-reduced-motion:no-preference){\n #veil{animation:resultFade .18s ease-out}\n #veil .pauseMenu button{animation:rowIn .21s ease-out backwards}\n #veil .pauseMenu button:nth-child(2){animation-delay:.035s}\n #veil .pauseMenu button:nth-child(3){animation-delay:.07s}\n #veil .pauseMenu button:nth-child(4){animation-delay:.105s}\n #veil .pauseMenu button:nth-child(5){animation-delay:.14s}\n #veil .pauseMenu button:nth-child(6){animation-delay:.175s}\n}\n/* Keep mode return and home distinct from retry. */\n.pauseExits{display:flex;gap:.35em;grid-column:1/-1}\n#veil .pauseExits button{flex:1;min-width:0;justify-content:center;gap:.52em;font-size:.9em;min-height:3.02em;padding:0 .42em}\n#veil .pauseExits #back{flex:1.35;color:#ccf9ff;background:linear-gradient(105deg,#177081af,#1c4b6499);box-shadow:inset 0 -.13em #60d3da}\n#veil .pauseExits #pauseHome{background:#1b385677;color:#c2d9ec}\n#veil .pauseExits button:focus-visible{outline:2px solid var(--aqua);outline-offset:-2px}\n#veil .pauseExits button:hover,#veil .pauseExits button:focus-visible{translate:0}\n#veil .pauseExits svg{color:inherit;flex:none}\n@media(max-width:630px) and (orientation:landscape){#veil .pauseExits button{font-size:.96em;gap:.3em}#veil .pauseExits svg{display:none}}\n\n#reviewRate{color:var(--sea);min-width:4.1em;font-variant-numeric:tabular-nums}\n#revTime{min-width:3.4em;font-variant-numeric:tabular-nums}\n@media(max-width:500px){#review .revrow button{font-size:12px;padding:.65em .48em}#reviewRate{min-width:3.65em}#review #revTime{display:none}}\n#build .chosen:after{content:\"✓\";position:absolute;width:1.6em;height:1.38em;top:0;right:0;\n font-size:1em;font-weight:950;text-align:center;line-height:1.24;background:var(--lime);color:#0a2134;clip-path:polygon(0 0,100% 0,100% 100%,20% 100%)}\n\n/* Equipment selections are laid out next to the live, rotatable rider. */\n#fitting{background:linear-gradient(102deg,#03142a44,transparent 28%,#061a314d 41%,#03172ee8 57%,#04162ef7 83%),\n linear-gradient(0deg,#01122996,transparent 29%,transparent 80%,#02132a77)}\n#fitting #build{background:none;border:0;box-shadow:none;clip-path:none;padding:1vw;right:max(5vw,env(safe-area-inset-right));width:min(44vw,710px);\n max-height:calc(100% - max(6vh,env(safe-area-inset-top)) - max(5vh,env(safe-area-inset-bottom)))}\n#fitting #fitTabs{border:0;padding:0;display:flex;gap:.28em;transform:skew(-10deg);margin:0 .5em 1.55em}\n#fitTabs button{font-size:clamp(14px,1.27vw,23px);line-height:2.78;background:#25486d9c;color:#d5e5f5}\n#fitTabs button.selected{background:var(--aqua);color:#032437}\n#fitTabs button.selected:before{color:#0f5366}\n#fitTabs .selected:after{display:none}\n#fitTabs [disabled]{opacity:.49}\n#build #settingsBody{padding:0 3px}\n#build .sethead{font-size:clamp(14px,1.22vw,22px);font-weight:800}\n#build .sethead small{color:#9ad2eb;font-size:.82em}\n#build #alias{border:none;border-bottom:2px solid #80afcc8c;border-radius:0;background:#234c7291;outline:none;padding:.65em 1em;\n color:#effcff;font-weight:780;caret-color:var(--lime)}\n#build #alias:focus{border-color:var(--aqua)}\n#build #alias::placeholder{color:#b0cadc}\n#build :is(.pair button,.dyes button,#decks button){position:relative;border-radius:0;border:0;clip-path:polygon(7px 0,100% 0,calc(100% - 7px) 100%,0 100%);\n background:linear-gradient(120deg,#234669ce,#102e4ce6);box-shadow:inset 0 -2px #59779385;color:#e3f3ff;\n font-size:clamp(13px,1.09vw,20px);font-weight:750}\n#build :is(.pair button,.dyes button,#decks button).chosen{background:linear-gradient(110deg,#20727bba,#0e4155ee);box-shadow:inset 0 -3px var(--aqua);color:#c3fff7}\n#build .chosen:after{font-size:.8em;right:0;padding-right:.22em}\n#build .dyes button:disabled{opacity:.65;background:repeating-linear-gradient(118deg,#30537a4a 0 3px,#30537a23 3px 7px);color:#ffe18d}\n#build .dyes button:disabled i{opacity:.55}\n#build .fitFoot{border:0;gap:1em;padding:0;margin-top:1.45em}\n#build .fitFoot button{height:3em;font-size:clamp(15px,1.3vw,24px);padding:0 1.42em;clip-path:var(--slant);font-style:italic;font-weight:900}\n#build .fitFoot .subact{background:#28496a97;color:#deebf7}\n#build #apply[disabled]{color:#bdd7e9;background:linear-gradient(110deg,#254460,#1c354d)}\n#build .fitNote,#build #deckDesc{font-size:clamp(12px,1.01vw,18px);color:#c7dcec}\n#fitSpin{position:absolute;bottom:max(6vh,env(safe-area-inset-bottom));left:30%;transform:translateX(-50%);\n font-weight:700;color:#e6f9ff;text-shadow:0 2px 7px #021b36;letter-spacing:1px;font-size:clamp(11px,1vw,19px);white-space:nowrap}\n#fitSpin:before,#fitSpin:after{content:\"\";display:inline-block;height:2px;width:2.7em;background:linear-gradient(90deg,transparent,#a6e2fe);vertical-align:middle;margin:0 .68em}\n#fitSpin:after{transform:scaleX(-1)}\n@media(min-height:620px) and (min-width:950px) and (orientation:landscape){\n #build .pair button,#build #decks button,#build .dyes button{min-height:clamp(54px,8.6vh,108px)}\n #build .dyes button i{width:clamp(24px,2.45vw,52px);height:clamp(24px,2.45vw,52px)}\n #build #gender .helmetArt{width:2.9em}\n #build .artboard{width:6em;height:1.07em}\n #build .sethead{margin:1.22em 0 .56em}\n #build .sethead:first-child{margin:0 0 .66em}\n}\n@media(orientation:landscape) and (max-height:540px){\n #fitting #build{width:47%;right:max(3vw,env(safe-area-inset-right));padding:1vh 0;max-height:calc(100% - max(2vh,env(safe-area-inset-top)) - max(2vh,env(safe-area-inset-bottom)))}\n #fitting #fitTabs{margin:0 .4em .75em}\n #build #fitTabs button{font-size:13px;line-height:2.35}\n #build #alias{padding:.29em .72em}\n #build .sethead{font-size:13px}\n #build .fitFoot{margin:.49em 0 0}\n #build .fitFoot button{font-size:14px;height:2.63em}\n #build .fitNote,#build #deckDesc{font-size:11.5px}\n #fitSpin{bottom:max(3vh,env(safe-area-inset-bottom))}\n}\n@media(orientation:portrait) and (max-width:1000px){\n #fitting{background:linear-gradient(0deg,#04162f 0%,#051a36 47%,#061831c9 55%,transparent 65%,transparent 80%,#00132b80)}\n #fitting #build{position:absolute;left:4.6%;right:4.6%;width:auto;top:auto;bottom:max(2.6vh,env(safe-area-inset-bottom));transform:none;\n  padding:0;max-height:calc(55% - env(safe-area-inset-bottom))}\n #fitting #fitTabs{margin:0 .43em .8em}\n #build #fitTabs button{line-height:2.45}\n #build #alias{padding:.3em .66em}\n #build .fitFoot{margin-top:.58em}\n #build .fitFoot button{font-size:15px;height:2.93em}\n #fitSpin{display:none}\n #build .chosen:after{font-size:9px}\n}\n\n/* Common visual language for lobby, in-run HUD and touch controls. */\nbody:not(.inHub) #hud nav button{border-radius:0;clip-path:polygon(20% 0,100% 0,100% 80%,80% 100%,0 100%,0 20%);border:0;background:linear-gradient(120deg,#183a55e6,#09233ec9);box-shadow:inset 0 -2px #78eaff73}\n\n#run #hint{border-radius:0;border:0;box-shadow:inset .23em 0 var(--aqua);padding:.65em 1.4em;\n background:linear-gradient(105deg,#041e39e6,#071d34ca);font-weight:750}\n#run #score,#run #velocity{font-style:italic;font-weight:950;text-shadow:.05em .07em #0d3954,0 .1em .34em #001d34}\n#run #move,#run #edgeRead,#run .stat{border-radius:0}\n#run #edgeRead{transform:skew(-9deg)}\n#run #call b{font-style:italic;text-shadow:.045em .06em #074862,0 2px 12px #051935}\n#touch #pad{border-color:#d7efff8c;box-shadow:inset 0 0 0 4px #09244342,inset 0 0 24px #05243f6e}\n#touch #knob{background:radial-gradient(circle at 46% 27%,#e7fbff,#89d9e9);border:2px solid #d8ffff;box-shadow:0 2px 9px #001b387d}\n#touch #edge{box-shadow:0 0 0 3px #72fff33a,inset 0 0 1em #24a9bf33}\n#touch #edge.on{box-shadow:0 0 0 4px #72fff380,inset 0 0 1em #24a9bf55}\n@media(orientation:portrait) and (max-width:600px){\n #run #hint{white-space:normal;text-wrap:balance;width:max-content;max-width:83%;padding:.5em 1em}\n #run #guideMeter{max-width:80%}\n}\n/* Career pass, chapter goals and settings use the same course colors as the lobby. */\n#panel:is(.profilePage,.setupPage) #details{font-size:clamp(13px,min(1.25vw,2.34vh),21px)}\n#panel .riderCard{display:flex;align-items:center;padding:.65em 1.4em;gap:1em;\n background:linear-gradient(105deg,#276179a8,#163d63ab);clip-path:var(--corner)}\n.riderCard .helmetArt{width:4em}\n.riderCard>div{flex:1;min-width:0}\n.riderCard b{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:950;font-size:1.4em;font-style:italic}\n.riderCard small{display:block;color:#bde6ff;font:italic 750 .84em/1.6 Arial}\n.riderCard .meter{height:4px;margin:.36em 0}\n.riderCard strong{font-style:italic;text-align:right;font-size:1.6em;font-weight:950;color:var(--lime)}\n.riderCard strong small{font-size:.56em;color:white}\n.rankTrail,.passStats{display:flex;margin:1.15em 0;justify-content:space-between;gap:.25em}\n.rankTrail{position:relative;isolation:isolate}\n.rankTrail:before{position:absolute;content:\"\";left:8%;right:8%;top:.47em;height:2px;background:#7aacd46e;z-index:-1}\n.rankTrail span{flex:1;display:grid;justify-items:center;font-size:.91em;font-weight:720;color:#b2c9dd}\n.rankTrail i{display:block;width:1em;height:1em;transform:rotate(45deg);margin:0 0 .57em;background:#122e4d;border:2px solid #6a94b8}\n.rankTrail .passed i{background:var(--aqua);border-color:var(--aqua)}\n.rankTrail .now i{background:var(--lime);border-color:var(--lime);box-shadow:0 0 .7em #baff55a8}\n.rankTrail .now{color:var(--lime)}\n.passStats{padding:1em 0;border-block:1px solid #6b9fcc33;gap:.45em}\n.passStats>div{font-size:.82em;color:#b2c9dd}\n.passStats b{display:block;color:#fff;font:italic 900 1.34em/1.65 Arial;white-space:nowrap}\n.recordTitle{font-weight:750;color:#c5e3f9;font-size:.9em;margin-bottom:.7em}\n.records{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.65em}\n.records>div{position:relative;isolation:isolate;overflow:hidden;clip-path:var(--corner);background:#17395b;\n text-shadow:0 1px 4px #00162c;padding:1em;min-height:7.3em;display:flex;flex-direction:column;justify-content:flex-end}\n.records>div:after{content:\"\";position:absolute;inset:0;z-index:-1;background:linear-gradient(14deg,#02152f 6%,#021a3299 54%,transparent)}\n.records strong{font-size:1.2em;font-style:italic;font-weight:900}\n.records span{font-weight:900;color:var(--lime);line-height:1.6}\n.records b{font-size:.87em}\n#panel .localHint{display:block;color:#93b9d3;margin-top:1em;font-size:.8em}\n#panel #details #settingsDone{display:flex;margin:.9em 0 0 auto;font-weight:900;justify-content:center;width:38%;font-size:1.14em;padding:.72em .92em}\n#panel.setupPage #details .options{gap:.46em;margin:0 0 .84em;align-items:center}\n#panel.setupPage #details .options b{display:flex;align-items:center;gap:.7em;flex:0 0 27%;font-size:.97em;font-weight:780}\n.setupPage .options b svg{width:1.55em;stroke:var(--aqua);fill:none;stroke-width:1.7;stroke-linejoin:round;stroke-linecap:round}\n#panel.setupPage #details .options button{font-size:1em;min-height:3.12em}\n#panel #details #settingHint{font-size:.94em;min-height:3em;color:#b5d8f0;margin:1.1em 0 0;line-height:1.58}\n#panel.online #details :is(#roomNumber,#roomPwd){border:0;border-radius:0;box-shadow:inset 0 -2px #6194ae;\n background:linear-gradient(120deg,#173758cd,#1634548c);padding-inline:1.05em;color:white;outline:none;letter-spacing:.14em}\n#panel.online #details :is(#roomNumber,#roomPwd):focus{box-shadow:inset 0 -2px var(--aqua);background:#1f4766}\n#panel.online #details input::placeholder{font-size:.9em;letter-spacing:.04em}\n#panel #details .roomRow button{width:24%;letter-spacing:.04em;font-weight:900;font-style:italic}\n#panel #details .roomRow.complete button{background:var(--lime);color:#05192d}\n#roomAccess{color:var(--aqua);float:right;font-style:italic}\n#roomAccess.locked{color:var(--lime)}\n#panel .roomMaps button{clip-path:polygon(0 0,calc(100% - 12px) 0,100% 12px,100% 100%,0 100%)}\n#panel.online #details .roomMaps button{border:0;border-radius:0}\n#panel.online #details .roomMaps button[aria-pressed=true]{box-shadow:inset 0 0 0 3px var(--lime)}\n#panel .seats .seat{border:0;box-shadow:inset 0 -2px #74dceb4d;border-radius:0;clip-path:polygon(8px 0,100% 0,calc(100% - 8px) 100%,0 100%)}\n#panel .seats .empty{box-shadow:none;background:repeating-linear-gradient(110deg,#26496945 0 2px,#30527724 2px 8px)}\n@media(orientation:landscape) and (max-height:565px){\n\n #panel:is(.profilePage,.setupPage) #details{font-size:clamp(11px,3.15vh,15px)}\n #panel .riderCard{padding:.42em 1em}\n .riderCard .helmetArt{width:3.04em}\n .rankTrail,.passStats{margin:.81em 0}\n .passStats{padding:.45em 0}\n .records>div{min-height:5.5em;padding:.56em .98em}\n #panel.setupPage #details .options{margin-bottom:.48em}\n #panel #details #settingHint{margin:.66em 0;min-height:1.8em}\n #panel #details #settingsDone{margin-top:.66em}\n}\n\n@media(orientation:portrait) and (max-width:840px){\n #panel.setupPage #details .options b{font-size:.89em;gap:.4em;white-space:nowrap}\n .setupPage .options b svg{width:1.15em}\n .records>div{padding:.65em;min-height:7.5em}\n .records strong{font-size:1.08em}\n .passStats>div{font-size:.75em}\n .passStats b{font-size:1.21em}\n}\n@media(max-width:360px){\n\n .passStats{flex-wrap:wrap}\n #panel.setupPage #details .options b svg{display:none}\n #panel.setupPage #details .options button{font-size:.92em}\n}\n#panel #details .roomRow button{white-space:nowrap;padding-inline:1em}\n\n@media(max-height:345px) and (orientation:landscape){\n #fitting #fitTabs{margin-bottom:.45em}\n #build .fitNote,#build #deckDesc{font-size:10px;line-height:1.3}\n #build .sethead{margin:4px 0}\n #build #settingsBody .pair button{padding-block:4px}\n #build .fitFoot button{height:2.32em}\n #panel .roomMaps button{height:17.5vh}\n #panel .roomCaption,#panel .netEyebrow,#panel.online label{margin-block:4px}\n #panel.online #roomForm p{font-size:11px}\n}\n\n@media(prefers-reduced-motion:no-preference){\n #build button.chosen{animation:arcPick .19s ease-out}\n @keyframes arcPick{from{translate:0 4px;filter:brightness(1.48)}}\n}\n@media(orientation:portrait) and (max-height:700px){\n\n #fitting #fitTabs{margin-bottom:.5em}\n #build #fitTabs button{font-size:13px;line-height:2.5}\n #build #settingsBody{padding-bottom:0}\n #build .sethead,#build .sethead:first-child{font-size:12px;margin:4px 0}\n #build .sethead:first-child{margin-top:0}\n #build #alias{padding:.14em .5em}\n #build .fitFoot{margin-top:.4em}\n #build .fitFoot button{height:2.66em;font-size:14px}\n #build :is(.pair button,.dyes button,#decks button){padding-block:4px;font-size:12px;min-height:37px;gap:1px}\n #build .pair button{gap:.28em}\n #build #gender .helmetArt{width:26px}\n #build .dyes i{width:17px;height:17px}\n #build #deckDesc,#build .fitNote{line-height:1.34;margin:6px 0 0;font-size:11px}\n #build #storageHint{padding:0}\n}\n@media(min-width:671px) and (max-width:1000px) and (max-height:560px){\n body:not(.touch) #charge{left:calc(50% + 15.5vw);width:64px;height:64px}\n body:not(.touch) #scorebox .stat{font-size:12px;min-width:0;max-width:134px}\n}\n/* Owned equipment and saved outfit slots. */\n#fitting.browsing{background:linear-gradient(99deg,#04142a49,transparent 25%,#04193156 36%,#041930ee 50%,#071d39f9 78%,#06172d),\n linear-gradient(0deg,#011229b0,transparent 29%,transparent 75%,#02132a77)}\n#fitting.browsing .frontal{top:max(6vh,env(safe-area-inset-top));left:var(--m)}\n#fitting.browsing #fitTitle{margin:.14em 0 .25em;font-size:clamp(29px,min(4vw,7.3vh),82px)}\n#fitting.browsing #fitSpin{left:23%;white-space:nowrap}\n#fitting.browsing #fitTabs,#fitting.browsing #settingsBody{display:none}\n#fitting.browsing #build{\n --gap:clamp(5px,min(.73vw,1.24vh),16px);\n position:absolute;top:max(4.6vh,env(safe-area-inset-top));right:max(4.5vw,env(safe-area-inset-right));\n bottom:max(4.7vh,env(safe-area-inset-bottom));width:51%;transform:none;max-height:none;min-height:0;\n padding:0;backdrop-filter:none;-webkit-backdrop-filter:none;gap:var(--gap);\n font-size:clamp(13px,min(1.21vw,2.15vh),24px)\n}\n#gearTools,#wornSlots{display:flex;align-items:flex-start;gap:.42em;pointer-events:auto}\n#gearTools button,.inspection button{\n font-size:clamp(12px,1vw,20px);color:#e3f4ff;background:linear-gradient(110deg,#204769eb,#123456ce);\n box-shadow:inset 0 -2px #91dbfa61;font-weight:700;padding:.7em 1.2em;clip-path:var(--slant);white-space:nowrap\n}\n#wornSlots{position:absolute;left:var(--m);top:55%;transform:translateY(-50%);flex-direction:column;gap:clamp(4px,.9vh,13px)}\n#wornSlots button{width:clamp(38px,min(5.2vw,8.7vh),105px);aspect-ratio:1;position:relative;background:linear-gradient(130deg,#1a4164e3,#09233eda);\n border:1px solid #b0ddfa50;box-shadow:inset 3px 0 #91c9f4ab;padding:6%}\n#wornSlots button[aria-pressed=true]{border-color:var(--aqua);background:#146477cf;box-shadow:inset 3px 0 var(--aqua)}\n.kitArt{display:block;width:100%;height:100%;min-height:0;pointer-events:none;filter:drop-shadow(0 3px 2px #0006)}\n#rack{display:flex;flex-direction:column;flex:1;min-height:0}\n#rackTabs{display:flex;gap:.27em;transform:skew(-9deg);margin:0 .28em}\n#rackTabs button{font-weight:850;flex:1;color:#c5d8ee;background:linear-gradient(120deg,#2a5279ae,#203d60aa);\n padding:0;height:2.84em;letter-spacing:.06em;white-space:nowrap}\n#rackTabs [aria-pressed=true]{color:#05233b;background:var(--aqua);box-shadow:inset 0 -3px #30b2c2}\n.rackBar,.inspection,#gearPages{display:flex;align-items:center}\n.rackBar{font-size:.88em;gap:1.34em;color:#c7dcf1;height:3.62em;flex-shrink:0}\n#collectionCount{font-variant-numeric:tabular-nums;letter-spacing:.08em;color:var(--aqua);font-weight:740}\n#gearPages{margin-left:auto;gap:.75em;height:100%}\n#gearPages button{font:bold 1.92em/.85 Arial;width:1.4em;color:var(--aqua);padding:0;height:100%}\n#gearIndex{font:italic 800 1.06em Arial;color:#e2f6ff;letter-spacing:.06em}\n#gearGrid{flex:1;min-height:0;touch-action:none;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));grid-template-rows:repeat(3,minmax(0,1fr));gap:var(--gap)}\n#gearGrid .piece{\n overflow:hidden;isolation:isolate;display:flex;position:relative;flex-direction:column;justify-content:center;align-items:center;\n padding:.39em .17em .41em;font-size:.9em;min-height:0;min-width:0;\n background:linear-gradient(125deg,#284969ae,#132f4ce6 76%);border:1px solid #92cfff38;\n box-shadow:inset 0 -2px #63a7d152;clip-path:polygon(0 0,93% 0,100% 8%,100% 100%,0 100%)\n}\n#gearGrid .piece:before{content:'';position:absolute;inset:0;z-index:-1;background:radial-gradient(ellipse at 50% 50%,var(--dye),transparent 74%);opacity:.29}\n#gearGrid .piece[aria-pressed=true]{background:linear-gradient(130deg,#226375,#103d51);border-color:#6fe1df80;box-shadow:inset 0 -2px var(--aqua)}\n#gearGrid .piece[aria-pressed=true]:after{content:\"✓\";position:absolute;top:0;right:0;background:var(--lime);font:bold .88em/1.44 Arial;color:#071f33;width:2.25em;padding-left:.16em;clip-path:polygon(20% 0,100% 0,100% 100%,0 100%)}\n#gearGrid .piece.examined{border-color:var(--aqua);box-shadow:inset 0 0 0 1px var(--aqua),inset 0 -16px 35px #1fffe322}\n#gearGrid .piece span{line-height:1.42;font-weight:700;letter-spacing:.05em;color:#e3f1ff}\n#gearGrid .piece[aria-pressed=true] span{color:#b7fff8}\n#gearGrid .kitArt{flex:1;height:0;width:94%;margin:.08em auto .26em}\n#gearGrid .piece[data-field=board] .kitArt{width:99%}\n#gearGrid .piece:focus-visible{outline-offset:-3px}\n.inspection{gap:.56em;margin-top:var(--gap);min-height:4.2em;background:linear-gradient(98deg,#1742638c,transparent);padding:0 0 0 1em;border-left:3px solid var(--aqua)}\n#gearInfo{flex:1;min-width:0;line-height:1.4}\n#gearInfo strong,#gearInfo span{display:block}\n#gearInfo strong{font-size:1.08em;font-weight:900}\n#gearInfo span{font-size:.8em;color:#b6d4eb}\n.inspection button{font-size:.9em;height:2.9em;padding:0 1.24em}\n#trySet{background:#1f505f;color:var(--aqua);box-shadow:inset 0 -2px #4acecf}\n#restoreKit:disabled{opacity:.55}\n#fitting.browsing .fitFoot{margin:0;gap:.64em}\n#fitting.browsing .fitFoot button{font-size:1.13em;height:2.92em;line-height:1.2;padding:0 1.88em}\n@media(hover:hover){\n #gearGrid .piece:hover,.inspection button:enabled:hover,#wornSlots button:hover,#gearTools button:hover,#rackTabs button:not([aria-pressed=true]):hover{background-color:#286d87;border-color:var(--aqua);filter:brightness(1.23)}\n #gearGrid .kitArt{transition:transform .14s ease-out}\n #gearGrid .piece:hover .kitArt{transform:translateY(-2%) scale(1.06)}\n}\n@media(max-height:600px) and (orientation:landscape){\n #fitting.browsing #build{--gap:clamp(3px,.95vh,6px);top:max(2.6vh,env(safe-area-inset-top));bottom:max(2.6vh,env(safe-area-inset-bottom));right:max(2.7vw,env(safe-area-inset-right));width:53%;font-size:clamp(11px,3.2vh,14px)}\n #fitting.browsing .frontal{top:max(4vh,env(safe-area-inset-top))}\n #fitting.browsing #fitTitle{font-size:clamp(21px,7vh,34px)}\n #fitting.browsing #fitType{font-size:9px;letter-spacing:1px}\n #gearTools{flex-direction:column;font-size:10px}\n #gearTools button{font-size:11px;padding:.47em .9em}\n #wornSlots{left:auto;right:58%;top:49%;gap:1.1vh}\n #wornSlots button{width:clamp(32px,10.7vh,53px)}\n #rackTabs button{height:2.46em}\n .rackBar{height:2.97em;gap:1.1em}\n #gearPages{gap:.23em}\n #gearGrid .piece{padding:.15em .08em .18em;font-size:max(10px,.84em)}\n #gearGrid .kitArt{margin:0}\n .inspection{min-height:3.36em;gap:.35em;padding-left:.6em}\n .inspection button{padding:0 .83em}\n #gearInfo span{font-size:max(10px,.8em)}\n #fitting.browsing .fitFoot button{height:2.67em}\n}\n@media(max-width:840px) and (orientation:portrait){\n #fitting.browsing{background:linear-gradient(0deg,#03162b 0%,#051a36 52%,#071b37eb 58%,transparent 69%,transparent 85%,#00132b94)}\n #fitting.browsing #build{--gap:clamp(4px,1.42vw,11px);left:4%;right:4%;top:39.8%;bottom:max(2vh,env(safe-area-inset-bottom));width:auto;font-size:clamp(12px,min(3.67vw,1.78vh),21px)}\n #fitting.browsing .frontal{top:max(4.5vh,env(safe-area-inset-top));left:5%}\n #fitting.browsing #fitType{font-size:clamp(9px,2.3vw,13px);letter-spacing:.08em;gap:.45em}\n #fitting.browsing #fitType:before{width:1.4em}\n #fitting.browsing #fitTitle{font-size:clamp(21px,6.4vw,38px);margin:.25em 0 .47em}\n #gearTools{flex-direction:column;font-size:11px;gap:.54em}\n #gearTools button{font-size:clamp(11px,2.94vw,17px);padding:.72em .9em}\n #wornSlots{top:20%;left:auto;right:4%;gap:clamp(3px,.65vh,7px)}\n #wornSlots button{width:clamp(34px,min(11.8vw,6.2vh),68px)}\n #rackTabs button{height:2.76em}\n .rackBar{height:3.27em;gap:1em}\n #gearPages{gap:.26em}\n #gearPages button{width:1.48em}\n #gearGrid .piece{font-size:clamp(10px,2.84vw,15px);padding:.24em .1em .23em}\n #gearGrid .kitArt{margin:.07em 0 .09em}\n #gearGrid .piece[aria-pressed=true]:after{font-size:.81em;width:1.95em}\n .inspection{padding-left:.6em;min-height:3.75em;gap:.36em}\n .inspection button{padding:0 .84em}\n #gearInfo span{font-size:max(.79em,10px)}\n #fitting.browsing .fitFoot button{height:2.94em}\n #fitting:not(.browsing) #build .fitFoot button{padding-inline:.85em}\n}\n@media(max-height:685px) and (orientation:portrait){\n #fitting.browsing #build{top:38%;bottom:max(1.5vh,env(safe-area-inset-bottom));--gap:4px}\n .inspection{min-height:3.36em}\n #rackTabs button{height:2.53em}\n .rackBar{height:2.9em}\n #gearGrid .kitArt{margin:0}\n #fitting.browsing .fitFoot button{height:2.6em}\n}\n\n#swapShop{color:#ffe592;background:linear-gradient(110deg,#584526de,#463b29bb);box-shadow:inset 0 -2px #f4c55b;clip-path:var(--slant)}\n#swapShop{height:2.32em;padding:0 1.19em;font-size:1em;white-space:nowrap}\n#gearGrid[data-rows=\"1\"]{grid-template-rows:minmax(0,1fr)}\n#gearGrid[data-rows=\"2\"]{grid-template-rows:repeat(2,minmax(0,1fr))}\n#gearGrid[data-rows=\"1\"]:not([data-size=\"0\"]){grid-template-columns:repeat(3,minmax(0,1fr));align-content:center}\n#gearGrid[data-rows=\"1\"]:is([data-size=\"4\"],[data-size=\"5\"]){grid-template-columns:repeat(5,minmax(0,1fr))}\n#gearGrid[data-rows=\"1\"] .piece{height:auto;aspect-ratio:.96;max-height:90%;align-self:center;width:100%}\n#gearGrid[data-rows=\"1\"] .kitArt,#gearGrid[data-rows=\"2\"] .kitArt{flex:0 1 auto;height:auto;max-height:80%}\n#gearGrid[data-rows=\"1\"] .piece span{margin-top:.7em}\n.emptyGear{grid-column:1/-1;display:grid;justify-items:center;align-self:center;text-align:center;color:#bbd6ea;font-weight:700;line-height:2}\n.emptyGear svg{width:3.8em;height:3.8em;opacity:.62;margin-bottom:.42em}\n.emptyGear strong{font-size:1.15em;color:white}\n.emptyGear span{font-size:.92em;font-weight:500}\n#wornSlots button{color:#bee2fd;font-size:clamp(10px,1vw,16px);white-space:nowrap}\n#gearTools [aria-pressed=true]{color:var(--aqua)}\n#fitting.browsing #fitType{letter-spacing:.08em}\n@media(max-height:600px) and (orientation:landscape){\n\n #gearTools button{padding:.45em .8em}\n #gearTools{gap:.3em}\n #rackTabs{gap:.19em}\n .rackBar{gap:.57em}\n #collectionCount{letter-spacing:0}\n #gearIndex{font-size:1em}\n #swapShop{padding:0 .91em;clip-path:polygon(6px 0,100% 0,calc(100% - 6px) 100%,0 100%)}\n}\n@media(max-width:840px) and (orientation:portrait){\n\n #rackTabs{gap:.19em}\n #rackTabs button{font-size:.94em;letter-spacing:0}\n .rackBar{gap:.64em;font-size:.83em}\n #collectionCount{letter-spacing:0}\n #swapShop{padding:0 1em;clip-path:polygon(6px 0,100% 0,calc(100% - 6px) 100%,0 100%)}\n #gearPages{gap:.1em}\n #gearPages button{width:1.22em}\n #fitting.browsing #fitType{letter-spacing:0}\n #fitting.browsing #fitType:before{display:none}\n #gearInfo strong{font-size:1em}\n}\n@media(max-width:355px) and (orientation:portrait),(max-width:625px) and (orientation:landscape){\n #gearIndex{font-size:.92em;letter-spacing:0}\n .rackBar{gap:.45em}\n #gearPages button{width:1.1em}\n #gearPages{gap:0}\n #gearTools button{padding:.56em .69em}\n #fitting.browsing #fitType{font-size:8px}\n}\n\n#gearGrid[data-size=\"6\"]{grid-template-columns:repeat(3,minmax(0,1fr))}\n#gearGrid:is([data-size=\"7\"],[data-size=\"8\"]){grid-template-columns:repeat(4,minmax(0,1fr))}\n#gearGrid[data-size=\"6\"] .kitArt{max-width:77%}\n\n/* Rider setup and the pass shown before committing a new identity. */\n#fitting:not(.browsing) #build{font-size:clamp(14px,min(1.25vw,2.3vh),22px);backdrop-filter:none}\n#fitting:not(.browsing) #fitTabs{margin-bottom:1em}\n#fitting:not(.browsing) #build .sethead{margin:.8em 0 .38em;line-height:1.28}\n#build #riderChoices .sethead:first-child{margin-top:0}\n#fitting:not(.browsing) #build .pair button{min-height:3.2em;padding:.38em .2em}\n#build #alias{width:71%;padding:.52em .8em;font-size:max(16px,1em)}\n#build #disciplines button:before{display:none}\n#fitting #build #disciplines button{gap:4%;padding:.36em .25em;min-height:4.5em}\n#build #disciplines button>svg:first-child{width:37%;max-height:4.45em;filter:drop-shadow(0 .23em .16em #03132672)}\n#build #disciplines button span{display:grid;text-align:left;gap:.2em;line-height:1.2;font-size:1.22em;font-weight:900}\n#build #disciplines small{font:italic 800 max(9px,.55em) Arial;letter-spacing:.055em;color:var(--aqua)}\n#build [data-sport]{cursor:default;opacity:1}\n#build #disciplines [data-sport=ski]{background:linear-gradient(115deg,#1d3a59 10%,#142d49f7 72%,#10274188 72%),repeating-linear-gradient(115deg,#335172 0 2px,#16304b 2px 6px);color:#d0dfef;cursor:not-allowed}\n#build #disciplines [data-sport=ski] small{color:#ffe093;font-weight:800;line-height:1.25;letter-spacing:.08em;font-family:inherit;font-size:max(11px,.66em);font-style:normal}\n#build .skiLock,.identityLock svg{width:1em;height:1.1em;fill:none;stroke:currentColor;stroke-width:2;stroke-linejoin:round;flex:none}\n#build .skiLock{position:absolute;right:.82em;top:.56em;color:#9bb1c6;font-size:.85em}\n.identityLock{display:flex;align-items:center;gap:.5em;font-weight:650;font-size:max(12px,.85em);line-height:1.4;color:#bfd6e9;margin:1em 0 .15em}\n.identityLock svg{color:#ffdf87}\n#fitting:not(.browsing) #build .fitFoot{margin-top:.85em;gap:.6em}\n#riderIdentity{position:relative;isolation:isolate;padding:1.12em 1.55em 1.25em;overflow:hidden;\n clip-path:polygon(0 0,calc(100% - 1.4em) 0,100% 1.4em,100% 100%,1.2em 100%,0 calc(100% - 1.2em));\n background:linear-gradient(110deg,#1a5a74,#10385d 57%,#1b4c72);box-shadow:inset 0 .15em var(--aqua)}\n#riderIdentity:before{content:'';position:absolute;inset:0;z-index:-1;background:repeating-linear-gradient(118deg,transparent 0 1em,#a6f3ff16 1em 1.08em),linear-gradient(118deg,transparent 65%,#65e6ed18 65% 72%,transparent 72% 75%,#65e6ed14 75% 78%,transparent 78%);mask-image:linear-gradient(90deg,transparent 12%,black)}\n.identityStripe,.identityMeta{display:flex;align-items:center}\n.identityStripe{font:italic 900 max(11px,.8em)/1 Arial;color:var(--aqua);letter-spacing:.15em;gap:.55em}\n.identityStripe svg{height:1.55em;width:2.1em;fill:currentColor}\n.identityStripe i{flex:1;height:1px;background:#a0f6ff55;margin:0 .4em}\n#idName{display:block;font-size:1.52em;font-style:italic;font-weight:950;line-height:1.27;margin:.45em 0;overflow-wrap:anywhere}\n.identityMeta{font-size:.94em;font-weight:700;gap:.84em;color:#d5eafb}\n.identityMeta>*+*{border-left:1px solid #7ecde177;padding-left:.84em}\n#fitting.checking #build #settingsBody{display:flex;flex-direction:column}\n#fitting.checking .fitGroup{margin:auto 0}\n#fitting.checking #riderIdentity{padding:1.7em 1.8em 2em}\n#fitting.checking #idName{font-size:2.45em;margin:.65em 0 .48em}\n#fitting.checking .identityLock{color:#ffe39a;font-size:max(13px,.94em)}\n@media(orientation:portrait) and (max-width:1000px){\n #fitting:not(.browsing) #build{font-size:clamp(13px,3.6vw,20px)}\n #fitting:not(.browsing) #build .sethead{margin:.52em 0 .25em}\n #fitting:not(.browsing) #fitTabs{margin-bottom:.7em}\n #build #alias{padding:.35em .6em}\n #build .identityLock{margin-top:.7em}\n #fitting:not(.browsing) #build .fitFoot button{padding-inline:.75em;white-space:nowrap}\n}\n@media(orientation:landscape) and (max-height:620px),(orientation:portrait) and (max-height:810px){\n #fitting:not(.browsing) #fitTabs{margin-bottom:.55em}\n #riderChoices,#riderOptions{display:grid;grid-template-columns:4.9em minmax(0,1fr);align-items:center;row-gap:.47em}\n #riderChoices .sethead:first-child{grid-column:1/-1}\n #riderOptions{margin-top:.47em}\n #fitting:not(.browsing) #build .sethead{margin:0;font-size:13px}\n #riderOptions .pair i,#stanceNote{display:none}\n #fitting:not(.browsing) #build .pair button{min-height:3.1em;padding:.24em .15em;gap:.22em}\n #fitting #build #disciplines button{min-height:3.84em;padding:.16em}\n #build #disciplines button span{font-size:1.04em}\n #build .skiLock{font-size:.72em;right:.78em;top:.48em}\n #build #riderIdentity{padding:.75em 1.1em}\n #idName{margin:.22em 0}\n #build .identityLock{margin-top:.55em}\n #fitting:not(.browsing) #build .fitFoot{margin-top:.5em}\n #fitting:not(.browsing) #build .fitFoot button{padding-inline:.76em;white-space:nowrap}\n}\n@media(orientation:landscape) and (max-width:700px),(orientation:portrait) and (max-width:365px){\n #fitting:not(.browsing) #build{font-size:12px}\n #build #disciplines [data-sport=snowboard] small{display:none}\n #build #disciplines .skiLock,#build #stance button:before{display:none}\n #build #gender .helmetArt{width:1.6em;margin:0}\n #build #riderOptions button,#build #gender button{font-size:12px}\n #riderChoices,#riderOptions{grid-template-columns:4.65em minmax(0,1fr)}\n #riderOptions .pair,#riderChoices .pair{gap:3px}\n #fitting:not(.browsing) #build .fitFoot button{font-size:13px;padding-inline:.68em}\n}\n/* Sunset showroom. Leave the middle transparent to pointer events for 3D rotation. */\n#boutique{\n --gold:#ffda89;--hot:#ffa269;--edge:max(3.4vw,env(safe-area-inset-left),env(safe-area-inset-right));\n --rider:42%;--gutter:clamp(6px,.86vw,20px);\n position:fixed;inset:0;z-index:4;pointer-events:none;isolation:isolate;\n font-size:clamp(13px,min(1.24vw,2.32vh),26px);\n background:linear-gradient(90deg,#0c102676,transparent 24%,transparent 54%,#111328b8 77%,#10122acf),\n linear-gradient(0deg,#101329 0%,#11132bef 19%,transparent 36%,transparent 75%,#11122c9e 96%,#101229de)\n}\n#boutique.rewardShop{--gold:#b4f9f4;--hot:#6ce1eb}\n#boutique button{pointer-events:auto;padding:0;white-space:nowrap;transition:background .15s,color .15s}\n#boutique button:focus-visible{outline:2px solid var(--gold);outline-offset:-3px}\n#boutique button:disabled{cursor:default}\n.shopTop,.shopPurse,.shopModes,#shopLocker,#shopCats button,.studioControls,.studioControls button,.shopSpin,#shopCost,.shopButtons,.shelfTitle,.shelfRow,.goods b{display:flex;align-items:center}\n.shopTop{position:absolute;top:max(2.8%,env(safe-area-inset-top));height:6.4%;left:var(--edge);right:var(--edge);gap:1.1em}\n.shopTop strong{font-size:1.7em;font-weight:950;letter-spacing:.045em;font-style:italic;white-space:nowrap;text-shadow:0 2px 9px #08102669}\n#shopBack,.shelfRow>button{height:100%;display:grid;place-items:center;width:2.6em;color:#fff4df}\n#shopBack{background:linear-gradient(100deg,#ffecd326,#ffc69809);clip-path:var(--slant);min-width:42px}\n#shopBack svg,.shelfRow>button svg,.studioControls svg,#shopCats svg{fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;width:1.52em;height:1.52em}\n.shopModes{position:absolute;left:50%;transform:translateX(-50%);height:100%;gap:2em}\n#boutique .shopModes button{height:100%;position:relative;color:#d8d2e1;font-weight:800;font-size:1.08em;padding:0 .68em;letter-spacing:.08em}\n#boutique .shopModes button[aria-pressed=true]{color:var(--gold);background:linear-gradient(transparent 42%,#ffe1a41c)}\n.shopModes button[aria-pressed=true]:after{content:'';position:absolute;bottom:0;left:10%;width:80%;height:3px;transform:skew(-35deg);background:var(--gold);box-shadow:0 0 14px var(--hot)}\n.shopPurse{margin-left:auto;gap:.58em;white-space:nowrap}\n.shopPurse b{font:bold italic 1.26em Arial;color:#fff3d4}\n.shopPurse span{font-size:.85em;color:#ffe6bd}\n.snowCoin{display:inline-grid;place-items:center;width:1.18em;height:1.18em;flex:none;border-radius:50%;background:linear-gradient(145deg,#fff4a3 15%,#ffbf45 55%,#f08a28);box-shadow:inset 0 0 0 .08em #ffe38e,0 .09em #a96527}\n.snowCoin:after{content:'';width:38%;height:52%;clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%);background:#ad582a}\n#boutique #shopLocker{gap:.5em;height:100%;padding:0 .95em;border-left:1px solid #fff3ce47;font-size:.92em}\n#shopLocker .iconArt{height:1.55em;width:1.55em}\n#shopCats{position:absolute;top:14.8%;bottom:31%;left:var(--edge);display:flex;flex-direction:column;justify-content:space-between;min-width:7.5em;width:11%;gap:.33vh}\n#boutique #shopCats button{gap:1.05em;flex:1;padding:0 0 0 1.25em;letter-spacing:.14em;font-weight:750;clip-path:polygon(7% 0,100% 0,93% 100%,0 100%);text-shadow:0 1px 6px #0e102c75}\n#shopCats svg{width:1.24em;height:1.24em;stroke-width:1.8}\n#boutique #shopCats [aria-pressed=true]{background:linear-gradient(110deg,var(--hot),var(--gold) 70%,#fff1d9);color:#241b2d;text-shadow:none;font-weight:900}\n#shopStage{position:absolute;left:var(--rider);top:12%;width:43%;height:49%;transform:translateX(-50%)}\n.studioControls{position:absolute;left:var(--rider);top:68%;transform:translate(-50%,-50%);gap:1.4em;font-size:.8em;white-space:nowrap}\n#boutique .studioControls button{border:1px solid #fff1dd4a;border-radius:2em;padding:.55em 1.12em;gap:.5em;background:#171a33b3}\n#boutique .studioControls button[aria-pressed=true]{color:var(--gold);border-color:var(--gold)}\n.studioControls svg{height:1.25em;width:1.25em;stroke-width:1.75}\n.shopSpin{gap:.54em;color:#fae2d2}\n.shopSpin svg{width:2.32em}\n#merch{position:absolute;left:68%;right:var(--edge);top:41.5%;transform:translateY(-50%);text-shadow:0 2px 8px #17163147}\n#shopSeries{color:var(--gold);font-size:.85em;letter-spacing:.12em;font-weight:800;display:flex;align-items:center;gap:.75em}\n#shopSeries:before,.shelfTitle:before{content:'';display:block;transform:skew(-20deg);background:currentColor;width:.31em;box-shadow:.48em 0 currentColor;height:1em;margin-right:.5em}\n#shopName{display:block;font-size:clamp(36px,min(5.15vw,8.9vh),115px);font-weight:1000;letter-spacing:.06em;line-height:1.22;transform:skew(-10deg);width:max-content;margin:.08em 0 .08em -.01em;-webkit-text-stroke:.017em}\n#shopType{font-size:1.08em;font-weight:750;letter-spacing:.12em}\n#shopCaption{font-size:.9em;color:#e3dce9;max-width:19em;line-height:1.7;margin-top:.6em;min-height:3.4em}\n.merchActions{margin-top:1.45em;width:min(100%,18em)}\n#shopCost{color:var(--gold);gap:.52em;font-size:.9em;font-weight:700}\n#shopCost b{font:italic 900 2.15em/1.2 Arial;letter-spacing:.02em}\n#shopCost .snowCoin{font-size:1.45em}\n#shopMessage{font-size:.85em;color:#ffe4be;min-height:1.6em;margin-top:.29em}\n#shopMessage:empty{display:none}\n#shopXP{margin:.7em 0 .5em;height:.31em;width:100%;background:#c4d5f638;transform:skew(-18deg)}\n#shopXP i{display:block;height:100%;background:var(--gold);box-shadow:0 0 10px var(--hot)}\n.shopButtons{margin-top:.95em;gap:.5em}\n#boutique #shopBuy{flex:1;clip-path:var(--slant);font-style:italic;font-size:1.18em;font-weight:950;letter-spacing:.11em;color:#2c1d2e;padding:.6em 1em .7em;background:linear-gradient(115deg,var(--hot),var(--gold));box-shadow:inset 0 -.2em #bc4b311f}\n#boutique #shopBuy:disabled{color:#e8d9dd;background:linear-gradient(115deg,#544054,#523f52d6);box-shadow:inset 0 -.15em #b681714d}\n#boutique #shopNo{padding:.68em 1em;background:#ffe3d129;clip-path:var(--slant)}\n#shelf{position:absolute;left:var(--edge);right:var(--edge);top:73%;bottom:max(3.7%,env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:1.5vh}\n.shelfTitle{gap:.72em;letter-spacing:.09em;font-weight:800}\n.shelfTitle:before{color:var(--gold)}\n.shelfTitle i{flex:1;height:1px;background:linear-gradient(90deg,#ffdbb568,#d7d4fc19);margin-left:.55em}\n#shelfCount{font:italic 700 .86em Arial;color:var(--gold)}\n.shelfRow{min-height:0;flex:1;gap:var(--gutter)}\n.shelfRow>button{width:2.6%;min-width:26px}\n.shelfRow>button:disabled{opacity:.3}\n#shopRail{--cols:7;position:relative;flex:1;height:100%;min-width:0;display:flex;align-items:stretch;gap:var(--gutter);overflow-x:auto;scrollbar-width:none;touch-action:pan-x;pointer-events:auto;overscroll-behavior:contain}\n#shopRail::-webkit-scrollbar{display:none}\n#boutique .goods{position:relative;isolation:isolate;flex:0 0 calc((100% + var(--gutter))/var(--cols) - var(--gutter));background:linear-gradient(115deg,#55506a,#282a46 80%);touch-action:pan-x;overflow:hidden;clip-path:polygon(0 0,calc(100% - .82em) 0,100% .82em,100% 100%,0 100%);display:flex;align-items:end;justify-content:space-between;gap:2px;padding:.66em .82em;font-size:.86em;box-shadow:inset 0 1px #fff4ff42}\n.goods:before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at 49% 32%,var(--fabric),transparent 72%);opacity:.4;z-index:-1}\n.goods .kitArt{position:absolute;left:10%;width:80%;height:65%;top:6%;filter:drop-shadow(0 5px 4px #0c101f66);transition:transform .18s}\n.goods b{font:italic bold 1.05em/1.4 Arial;gap:.35em;color:var(--gold)}\n.goods b .snowCoin{font-size:.79em}\n#boutique .goods[aria-pressed=true]{background:linear-gradient(145deg,#c87c49,#694346 70%);box-shadow:inset 0 0 0 .18em var(--gold)}\n#boutique.rewardShop .goods[aria-pressed=true]{background:linear-gradient(145deg,#3c868a,#334767)}\n.goods[aria-pressed=true]:after{content:'';position:absolute;right:0;top:0;width:1.6em;height:1.6em;background:var(--gold);clip-path:polygon(0 0,100% 0,100% 100%)}\n.railEmpty{margin:auto;color:#e5dae0}\n@media(hover:hover){\n #boutique button:enabled:hover{color:var(--gold)}\n #boutique #shopBuy:enabled:hover{filter:brightness(1.12)}\n .goods:hover .kitArt{transform:translateY(-3%) scale(1.06)}\n}\n@media(max-width:1080px){#shopRail{--cols:6}}\n@media(max-width:780px){#shopRail{--cols:5}}\n@media(orientation:landscape) and (max-height:560px){\n #boutique{font-size:clamp(11px,min(1.8vw,3.2vh),16px);--edge:max(2.5vw,env(safe-area-inset-left),env(safe-area-inset-right))}\n .shopTop{top:max(1.5%,env(safe-area-inset-top));height:9%;gap:.7em}\n .shopModes{gap:1em}\n #boutique #shopCats button{gap:.66em;padding-left:1.3em}\n #shopCats{top:13%;bottom:30%}\n #shopStage{top:12%;height:48%}\n #shopName{font-size:8.8vh}\n #shopCaption{font-size:.92em;margin-top:.27em;line-height:1.48;min-height:0}\n .merchActions{margin-top:1.8vh}\n #shopCost b{font-size:1.76em}\n #shopMessage{margin:0}\n .shopButtons{margin-top:1.2vh}\n #boutique #shopBuy{font-size:1.12em;padding:.47em .8em}\n #boutique #shopNo{padding:.5em .9em}\n #merch{left:67%}\n .studioControls{gap:.8em;font-size:.9em}\n #shelf{top:73.6%;gap:.8vh;bottom:max(1.8%,env(safe-area-inset-bottom))}\n .shelfTitle{font-size:.91em}\n #boutique .goods{padding:.22em .55em;font-size:max(10px,.91em)}\n .goods .kitArt{top:3%;height:64%}\n}\n@media(orientation:landscape) and (max-height:370px){\n #shopCaption,.shopSpin,.shelfTitle{display:none}\n #shopCats{bottom:28%}\n .studioControls{top:69%}\n #shelf{top:76%}\n}\n@media(orientation:portrait){\n #boutique{--rider:50%;--edge:4.2vw;font-size:clamp(12px,min(3.6vw,1.92vh),21px);\n background:linear-gradient(0deg,#101329 18%,#171632ef 36%,transparent 48%,transparent 72%,#17172b40 81%,#17172ba8 86%,#101229 100%)}\n .shopTop{top:max(1.55%,env(safe-area-inset-top));height:5.7%;gap:.74em}\n .shopTop strong{font-size:1.48em}\n #shopBack{min-width:32px}\n #boutique #shopLocker{padding:0 0 0 .78em}\n #shopLocker span,.shopPurse span,.shopSpin{display:none}\n .shopModes{top:100%;height:100%;gap:2em;font-size:.97em}\n #shopCats{top:14.2%;left:var(--edge);right:var(--edge);bottom:auto;width:auto;height:4.8%;flex-direction:row;gap:0;background:#15152b4d}\n #shopCats svg{display:none}\n #boutique #shopCats button{justify-content:center;padding:0;font-size:.92em;letter-spacing:0}\n #shopStage{top:20%;height:33%;width:84%}\n .studioControls{top:56.7%;gap:2.6em;font-size:.9em}\n #merch{left:var(--edge);right:var(--edge);top:60.4%;height:16%;transform:none;display:flex;align-items:center;justify-content:space-between;gap:1em}\n .merchInfo{flex:1}\n #shopName{font-size:min(8.6vw,5.55vh);letter-spacing:.02em}\n #shopCaption{display:none}\n #shopType{font-size:.97em}\n .merchActions{margin-top:0;width:50%}\n #shopCost{font-size:.93em}\n #shopMessage{font-size:.81em;line-height:1.3;min-height:0}\n .shopButtons{margin-top:.6em;gap:.16em}\n #boutique #shopBuy{padding:.53em .68em;font-size:1.1em;letter-spacing:.04em}\n #boutique #shopNo{padding:.56em .75em}\n #shelf{top:77.5%;gap:.92vh;bottom:max(2.7%,env(safe-area-inset-bottom))}\n #shopRail{--cols:3}\n .shelfRow>button{min-width:20px}\n #boutique .goods{padding:.67em .49em;font-size:clamp(10px,2.94vw,16px)}\n .goods .kitArt{top:5%;height:63%}\n}\n@media(orientation:portrait) and (min-width:620px){\n #shopRail{--cols:5}\n .shelfRow>button{min-width:1.65em}\n #boutique .goods{font-size:1.64vw}\n #shopLocker span,.shopPurse span{display:block}\n #shopCats svg{display:block}\n #boutique #shopCats button{gap:.4em}\n}\n@media(orientation:portrait) and (max-height:660px){\n #shopCost b{font-size:1.69em}\n #shopSeries{font-size:.8em;letter-spacing:0}\n #shopMessage{margin-top:.1em}\n #shopBuy{min-height:32px}\n #boutique .goods{padding:.45em .33em}\n .shelfRow>button{min-width:16px}\n}\n@media(orientation:portrait) and (min-height:720px){\n .shopModes{top:106%}\n #shopCats{top:max(14.2%,calc(env(safe-area-inset-top) + 11.9vh))}\n #shopStage{top:max(20%,calc(env(safe-area-inset-top) + 16.8vh));height:min(33%,calc(36.2vh - env(safe-area-inset-top)))}\n}\n/* Soft falloff at the two edges of the close-up viewport. */\n.inspecting #shopStage:before,.inspecting #shopStage:after{content:'';position:absolute;left:50%;transform:translateX(-50%);width:134%;pointer-events:none;mask-image:linear-gradient(90deg,transparent,#000 16%,#000 84%,transparent);-webkit-mask-image:linear-gradient(90deg,transparent,#000 16%,#000 84%,transparent)}\n.inspecting #shopStage:before{top:-3%;height:13%;background:linear-gradient(transparent,#322c4dd9 23%,transparent)}\n.inspecting #shopStage:after{bottom:-6%;height:26%;background:linear-gradient(transparent,#191b35 77%,transparent)}\n.shopTop,#shopCats{z-index:1}\n/* The panorama, paths and touch markers share one camera. */\n#trailMap{--inset:max(4.3vw,env(safe-area-inset-left),env(safe-area-inset-right));--floor:max(5.6vh,env(safe-area-inset-bottom));border:0;margin:0;padding:0;width:100%;max-width:none;height:100%;max-height:none;max-block-size:none;background:#07172a;color:#f5fbff;overflow:hidden}\n#trailMap:not([open]){display:none}\n#trailMap::backdrop{background:#07172a}\n.atlasWorld,#atlasPan,#atlasArt,#atlasPins,.atlasWorld:after{position:absolute;inset:0;width:100%;height:100%}\n.atlasWorld{isolation:isolate;overflow:hidden}\n#atlasPan{background-position:center;background-size:100% 100%;transform:scale(1.045);transition:transform-origin .66s cubic-bezier(.24,.84,.3,1);isolation:isolate}\n#atlasPan:before,.atlasWorld:after{content:\"\";position:absolute;inset:0;pointer-events:none}\n#atlasPan:before{background:linear-gradient(180deg,#10318308,#06193630 47%,transparent 74%)}\n.atlasWorld:after{background:linear-gradient(0deg,#010d20f7,rgba(2,16,39,.74) 13%,transparent 35%),linear-gradient(110deg,#03132995,transparent 25%,transparent 72%,#02153370),linear-gradient(180deg,#00143278,transparent 19%);z-index:1}\n#atlasArt{overflow:visible;fill:none;stroke-linecap:round;stroke-linejoin:round;pointer-events:none}\n#atlasArt path{vector-effect:non-scaling-stroke}\n#atlasArt .hit{stroke:transparent;stroke-width:20;pointer-events:stroke;cursor:pointer}\n#atlasArt .bed{stroke:#0c203ac9;stroke-width:4.6}\n#atlasArt .line{stroke:var(--trail);stroke-width:2.5}\n#atlasArt .locked:not(.lit) .line{stroke-dasharray:2 6;opacity:.92}\n#atlasArt .locked:not(.lit) .bed{stroke:#06173b6e;stroke-width:3.5}\n#atlasArt .lit .bed{stroke:#0a213e;stroke-width:7.8}\n#atlasArt .lit .line{stroke:var(--lime);stroke-width:4.8;filter:drop-shadow(0 0 5px #ccff67)}\n#atlasArt .sparkle{display:none}\n#atlasArt .lit .sparkle{display:block;stroke:#fff;stroke-width:3.5;stroke-dasharray:7 93;animation:raceDown 2.15s linear infinite}\n@keyframes raceDown{from{stroke-dashoffset:7}to{stroke-dashoffset:-93}}\n#atlasPins{pointer-events:none}\n#atlasPins button{font:850 clamp(12px,min(1.24vw,2.5vh),22px)/1.22 'PingFang SC','Microsoft YaHei',sans-serif;display:grid;place-items:center;position:absolute;transform:translate(-50%,-50%);min-height:43px;padding:0;white-space:nowrap;pointer-events:auto;filter:drop-shadow(0 3px 4px #0615346b)}\n#atlasPins span{display:flex;align-items:center;gap:.44em;background:linear-gradient(105deg,#031833ee,#0d223fcf);padding:.51em .88em .51em .83em;clip-path:polygon(.46em 0,100% 0,calc(100% - .46em) 100%,0 100%);transition:transform .17s;box-shadow:inset 0 1px #ecffff56}\n#atlasPins button b{color:var(--trail);font-size:.83em}\n#atlasPins button i{height:.42em;width:.42em;position:absolute;top:calc(50% + 1.35em);border-radius:50%;background:var(--trail);box-shadow:0 0 0 2px #132944,0 0 .36em var(--trail)}\n#atlasPins .iconArt{width:.92em;height:.92em;color:#cbd8ec}\n#atlasPins button[aria-pressed=true]{z-index:1}\n#atlasPins button[aria-pressed=true] span{background:var(--lime);box-shadow:inset 0 2px #ffffdb;transform:scale(1.16);color:#0b253b;font-style:italic}\n#atlasPins button[aria-pressed=true] b,#atlasPins button[aria-pressed=true] .iconArt{color:inherit}\n#atlasPins button[aria-pressed=true] i{background:var(--lime);top:calc(50% + 1.65em);box-shadow:0 0 0 2px #0d2d44,0 0 .55em var(--lime)}\n#atlasPins button[aria-pressed=true] i:after{content:\"\";position:absolute;inset:-.42em;border:1.5px solid var(--lime);border-radius:50%;animation:routePulse 1.75s ease-out infinite}\n@keyframes routePulse{from{opacity:1;transform:scale(.55)}to{opacity:0;transform:scale(1.7)}}\n@media(hover:hover){#atlasPins button[aria-pressed=false]:hover span{transform:scale(1.1);background:#042544;color:var(--trail)}#trailMap .atlasActions button:not(:disabled):hover,#atlasClose:hover{filter:brightness(1.2)}}\n.atlasHead,.atlasPassport,.atlasLegend,.atlasData,.atlasLaunch,#flightHUD{position:absolute;z-index:2;text-shadow:0 2px 8px #00102d;white-space:nowrap}\n.atlasHead,.atlasPassport{top:max(3.8vh,env(safe-area-inset-top))}\n.atlasHead{left:var(--inset);display:flex;align-items:center;gap:1em}\n.atlasHead h2{margin:0;font-size:clamp(18px,min(2.24vw,4.2vh),38px);font-weight:950;letter-spacing:.035em;font-style:italic}\n#atlasClose{display:grid;place-items:center;background:#081c3aba;width:clamp(45px,4.6vw,75px);height:clamp(42px,3.8vw,63px);clip-path:var(--slant);padding:0}\n.atlasPassport{right:var(--inset);display:grid;justify-items:end;gap:.42em;font:italic 800 clamp(13px,1.3vw,21px)/1.2 Arial,sans-serif}\n#atlasSeals{display:flex;gap:3px;transform:skewX(-19deg)}\n#atlasSeals i{width:1em;height:.28em;background:#cfe6ff50}\n#atlasSeals .earned{background:var(--lime);box-shadow:0 0 .44em #d9ff77b0}\n.atlasLegend{right:var(--inset);top:calc(max(3.8vh,env(safe-area-inset-top)) + 3.2em);font-size:clamp(12px,1.06vw,18px);display:flex;gap:1.15em;font-weight:750;line-height:1.8;color:#fcffff;text-shadow:0 1px 4px #00142e,0 0 10px #00142e}\n.atlasLegend span:first-letter{color:#74ffcf}.atlasLegend span:nth-child(2):first-letter{color:#69d7ff}.atlasLegend span:nth-child(3):first-letter{color:#ffae5b}.atlasLegend span:nth-child(4):first-letter{color:#d9acff}\n.atlasData{left:var(--inset);bottom:var(--floor);pointer-events:none}\n#atlasGrade{display:flex;gap:1em;align-items:center;width:max-content;font-size:clamp(12px,min(1.2vw,2.3vh),20px);font-weight:750;letter-spacing:.08em}\n#atlasGrade b{color:var(--trail);font-style:italic}\n#atlasGrade span{border-left:1px solid #e2efff77;padding-left:1em;line-height:1}\n.atlasTitle{display:flex;align-items:center;gap:1.8vw;margin:.35em 0 .98em}\n#atlasName{margin:0;line-height:1.22;font-size:clamp(32px,min(5.5vw,8.6vh),95px);font-weight:1000;font-style:italic;letter-spacing:.045em;text-shadow:0 .045em #144776,0 4px 18px #0010249e}\n#atlasProfile{color:var(--trail);width:min(11.5vw,20vh);filter:drop-shadow(0 1px 3px #042042)}\n#atlasProfile svg{display:block;width:100%;overflow:visible}\n#atlasMeta{display:flex;align-items:end;font-size:clamp(11px,min(1.1vw,2.1vh),18px);font-weight:650;color:#c1daef;gap:1.8vw;line-height:1.1}\n#atlasMeta b{display:block;color:#fff;margin-top:.24em;font:italic 850 1.68em/1 Arial,sans-serif}\n#atlasMeta em{margin-left:.16em;font-size:.71em;color:#d0e4f5}\n.atlasLaunch{right:var(--inset);bottom:var(--floor);text-align:right}\n#atlasRecord{font-size:clamp(12px,min(1.18vw,2.15vh),19px);color:#e0f6ff;font-weight:740;margin:0 .65em .88em 0}\n.atlasActions{display:flex;align-items:center;gap:.38em}\n.atlasActions button{clip-path:var(--slant);font-weight:850;display:flex;justify-content:center;align-items:center;gap:.43em;font-size:clamp(13px,min(1.24vw,2.35vh),22px);height:clamp(44px,6.6vh,84px);min-width:6em;padding:0 1.3em;background:linear-gradient(112deg,#2c5477d1,#0b2947c9);box-shadow:inset 0 1px #bbd9fc82;font-style:italic}\n#atlasWatch svg{width:1.25em;height:1.25em;stroke:var(--sea);fill:none;stroke-width:2}\n#atlasGo{min-width:9.3em;gap:1.08em;background:linear-gradient(112deg,#f4ff82,#c6ff38);color:#07213b;height:clamp(50px,8.3vh,100px);font-size:clamp(18px,min(2vw,3.6vh),36px);font-weight:1000;box-shadow:inset 0 -4px #90bf34,inset 0 2px #ffffc0}\n#atlasGo svg{width:1.14em;height:1.14em}\n#atlasGo:disabled{color:#e6f2ff;background:linear-gradient(110deg,#355575,#192e4c);box-shadow:inset 0 2px #b2cee680,inset 0 -4px #04132b91;gap:.4em;cursor:default}\nbody.scouting>:not(#trailMap):not(#viewport):not(#boot){visibility:hidden}\nbody.scouting #trailMap,body.scouting #trailMap::backdrop{background:transparent}\nbody.scouting .atlasWorld>:not(.atlasHead):not(#flightHUD){display:none}\nbody.scouting .atlasWorld:after{background:linear-gradient(0deg,#020f29b8,transparent 23%,transparent 80%,#05193984)}\n#flightHUD{left:var(--inset);right:var(--inset);bottom:max(2vh,env(safe-area-inset-bottom));font-size:clamp(15px,1.6vw,27px)}\n#flightHUD>div{display:flex;justify-content:space-between;font-weight:900;font-style:italic}\n#flightBar{appearance:none;-webkit-appearance:none;display:block;height:44px;width:100%;margin:0;cursor:ew-resize;touch-action:none;background:linear-gradient(to right,var(--lime) var(--at,0%),#c5e1ec84 var(--at,0%)) center/100% 5px no-repeat}\n#flightBar::-webkit-slider-thumb{appearance:none;width:17px;height:17px;border:3px solid white;transform:rotate(45deg);background:#133659}\n@media (max-width:1000px),(max-height:540px){\n #trailMap{--floor:max(4.2vh,env(safe-area-inset-bottom));--inset:max(3.4vw,env(safe-area-inset-left),env(safe-area-inset-right))}\n .atlasHead,.atlasPassport{top:max(2.4vh,env(safe-area-inset-top))}\n .atlasHead{gap:.45em}.atlasLegend{font-size:11px;gap:.75em;top:calc(max(2.4vh,env(safe-area-inset-top)) + 2.8em)}\n .atlasTitle{margin:.22em 0 .56em}\n .atlasActions{gap:2px}.atlasActions button{padding:0 1em;font-size:12px}\n #atlasGo{min-width:8.3em;gap:.65em;font-size:17px}\n #atlasMeta{gap:1.5vw}#atlasMeta b{font-size:1.43em}\n #atlasRecord{margin-bottom:.4em}\n}\n@media (min-aspect-ratio:9/10) and (max-width:735px),(max-height:365px) and (orientation:landscape){\n #atlasPins button{font-size:11px;min-height:40px}\n .atlasHead{top:max(2px,env(safe-area-inset-top))}.atlasHead h2{font-size:16px}\n #atlasMeta{font-size:10px;gap:1.45vw}#atlasMeta b{font-size:1.28em}\n #atlasName{font-size:27px}.atlasTitle{margin:2px 0 6px}\n #atlasGrade{font-size:11px}#atlasRecord{display:none}\n .atlasActions{display:grid;grid-template-columns:auto auto;justify-items:stretch;gap:0}\n .atlasActions button{min-width:0;height:39px;padding:0 1em}\n #atlasGo{min-width:9em;grid-column:1/-1;height:41px;font-size:16px}\n #atlasWatch:has(+[hidden]){grid-column:1/-1}\n .atlasLegend{font-size:10px;gap:.55em;top:calc(max(2.4vh,env(safe-area-inset-top)) + 2.6em)}\n .atlasPassport{top:max(1.7vh,env(safe-area-inset-top))}\n}\n@media(max-aspect-ratio:9/10){\n #trailMap{--floor:max(4.7vh,env(safe-area-inset-bottom));--inset:max(5vw,env(safe-area-inset-left),env(safe-area-inset-right))}\n .atlasHead,.atlasPassport{top:max(3.7vh,env(safe-area-inset-top))}\n .atlasPassport{font-size:clamp(12px,2.5vw,18px);margin-top:5px}\n .atlasLegend{top:max(12vh,calc(env(safe-area-inset-top) + 54px));right:50%;transform:translateX(50%);gap:2.8vw;font-size:clamp(11px,3.1vw,18px)}\n .atlasHead h2{font-size:clamp(17px,4vw,30px)}\n #atlasPins button{font-size:clamp(11px,3.1vw,20px)}\n #atlasPins span{gap:.34em;padding:.5em .68em}\n #atlasPan{transform:scale(1.02)}\n .atlasData{bottom:calc(var(--floor) + clamp(48px,7.6vh,82px) + 2.8vh);right:var(--inset)}\n .atlasLaunch{left:var(--inset);right:var(--inset)}\n .atlasActions{gap:2px;display:flex}\n .atlasActions button{font-size:clamp(12px,3.3vw,22px);height:clamp(44px,6.3vh,74px);padding:0 .8em;min-width:0;flex:auto}\n #atlasWatch{flex:0 1 23%}\n #atlasGo{height:clamp(48px,7.6vh,82px);font-size:clamp(16px,4.5vw,30px);gap:.4em;min-width:0;flex:1 1 45%}\n #atlasRecord{position:absolute;bottom:calc(100% + 2.8vh + clamp(45px,7.9vh,94px));right:0;font-size:clamp(11px,2.7vw,17px);margin:0}\n #atlasName{font-size:clamp(32px,8vw,64px)}\n #atlasProfile{width:19vw;margin-left:.4em}\n #atlasGrade{font-size:clamp(12px,3.35vw,19px)}\n #atlasMeta{justify-content:space-between;gap:0;font-size:clamp(10px,2.8vw,18px)}\n #atlasMeta b{font-size:1.5em}\n .atlasTitle{margin:.18em 0 1.5vh}\n}\n@media(max-width:370px) and (orientation:portrait){#atlasRecord{display:none}#atlasMeta b{font-size:1.4em}#atlasName{font-size:29px}}\n@media (max-width:625px) and (min-aspect-ratio:9/10){\n .atlasLegend{right:var(--inset);top:calc(max(2vh,env(safe-area-inset-top)) + 3.2em);display:grid;grid-template-columns:1fr 1fr;gap:0 .7em;line-height:1.5}\n}\n@media(prefers-reduced-motion:reduce){#atlasPan,#atlasPins span{transition:none}#atlasArt .lit .sparkle,#atlasPins button[aria-pressed=true] i:after{animation:none}}\n\n#panel .roomMaps.guestMap{grid-template-columns:1fr}\n#panel .roomMaps:not(.guestMap):has(button:nth-child(2):last-child){grid-template-columns:1.4fr 1fr}\n#panel .roomMaps .allTrails{font-size:14px}\n#panel .roomMaps .allTrails{justify-content:flex-end;background:linear-gradient(125deg,#235074,#0a203c);color:#a7fff0}\n#panel .roomMaps .allTrails .iconArt{position:absolute;inset:auto -3% 0 auto;width:75%;height:90%;color:#63dce848;z-index:-1}\n#panel .roomMaps .allTrails strong{font-size:1.14em;font-style:italic}\n#panel .passStats{display:grid;grid-template-columns:repeat(4,1fr);row-gap:8px}\n#panel .passStats div:nth-child(-n+2) b{color:var(--aqua)}\n@media(max-width:690px){\n\n #panel .passStats{grid-template-columns:repeat(3,1fr)}\n #panel .roomMaps strong{font-size:13px}\n #panel .roomMaps small{font-size:9px;letter-spacing:0}\n}\n\n#gateCue.outer{color:#f2caff;background:#341858e8}\n\n/* Route-specific launch controls stay on the mountain map. */\n#trailBrief{color:#f5fbff;background:transparent;border:0;outline:0;padding:0;overflow:auto;\n font-size:clamp(14px,min(1.42vw,2.68vh),25px);width:min(92vw,26em);max-width:none;\n margin:auto max(4.6vw,env(safe-area-inset-right)) auto auto;max-height:94vh}\n#trailBrief::backdrop{background:linear-gradient(100deg,#03142e21,#03142e96 50%,#041832eb)}\n.briefRail{background:linear-gradient(110deg,#0c3c61ed,#051831f7 84%);padding:1.7em 1.6em;position:relative;\n clip-path:polygon(0 0,calc(100% - 1.4em) 0,100% 1.4em,100% 100%,1.4em 100%,0 calc(100% - 1.4em));box-shadow:inset 0 .19em var(--aqua)}\n#briefClose{position:absolute;right:1em;top:1.06em;display:grid;place-items:center;width:3em;height:2.75em;clip-path:var(--slant);background:#24547aa1}\n#briefKicker{color:var(--aqua);font-size:.8em;font-weight:900;letter-spacing:.08em;font-style:italic}\n#briefHeading{font-size:2.5em;font-weight:950;font-style:italic;margin:.16em 0 .45em;line-height:1.21}\n#briefStory{margin:-.4em 0 1em;color:#cfdfed;font-size:.9em;line-height:1.55}\n#briefRoutes{display:grid;gap:.42em}\n.briefRow{display:flex;align-items:center;gap:1em;min-height:3.36em;clip-path:var(--slant);background:linear-gradient(112deg,#255374dc,#143553bc);padding:0 1.25em;text-align:left;font-weight:850}\n.briefRow strong,.briefRow b{color:var(--aqua);font:italic 950 1.24em Arial}\n.briefRow b{font-size:1.7em}\n.briefRow small{margin-left:auto;font-size:.8em;color:#ccdeef}\n.briefRow.achieved :is(strong,small){color:#ffe171}\n#briefPlay{display:block;width:100%;margin:1em 0 0;min-height:3em;clip-path:var(--slant);font:italic 950 1.16em sans-serif;color:#081e2e;box-shadow:inset 0 -.16em #97c440;background:linear-gradient(114deg,#effe85,var(--lime))}\n#trailBrief button:focus-visible,#trailBrief button:hover{box-shadow:inset .4em 0 var(--aqua);filter:brightness(1.25)}\n@media (max-aspect-ratio:9/10){\n #trailBrief{margin:auto auto max(3.2vh,env(safe-area-inset-bottom));width:92vw;font-size:clamp(13px,3.95vw,23px)}\n #trailBrief::backdrop{background:linear-gradient(#04183236,#041832d9)}\n}\n@media (max-height:480px){\n #trailBrief{font-size:clamp(12px,3.5vh,15px);width:min(54vw,27em)}\n .briefRail{padding:1.1em 1.25em}\n #briefHeading{font-size:2em;margin-bottom:.38em}\n .briefRow{min-height:2.94em}\n #briefPlay{margin-top:.55em}\n}\n@media(prefers-reduced-motion:no-preference){\n #trailBrief[open] .briefRail{animation:rowIn .19s ease-out}\n}\n\n/* Valley line at the top, four local lift stops underneath. */\n#mountainNav{position:absolute;z-index:3;top:max(1.7vh,env(safe-area-inset-top));left:50%;translate:-50%;width:min(42vw,528px);font-size:clamp(12px,1.12vw,18px);background:linear-gradient(118deg,#00162cc9,#122b4fd9);clip-path:polygon(3% 0,100% 0,97% 100%,0 100%);padding:0 1%;text-shadow:0 2px 3px #031e34}\n#mountainNav div{display:grid;grid-template-columns:repeat(4,1fr)}\n#mountainNav button{position:relative;background:none;color:#daf2ff;font-weight:850;white-space:nowrap;line-height:1.15;padding:0;min-height:clamp(32px,4.3vh,48px);font-style:italic}\n#mountainNav svg.iconArt{position:static;display:inline-block;vertical-align:baseline;height:.84em;width:.84em;opacity:.72;margin-left:.19em}\n#basinTabs button{letter-spacing:.24em}\n#basinTabs button[aria-pressed=true]{color:#06223f;background:var(--lime);clip-path:polygon(7% 0,100% 0,93% 100%,0 100%)}\n#peakTabs{border-top:1px solid #a2ccef52;font-size:.9em}\n#peakTabs button[aria-pressed=true]{color:#79fff7;box-shadow:inset 0 -3px #72faea;background:linear-gradient(0deg,#29dec739,transparent)}\n#mountainNav button:focus-visible{outline:2px solid white;outline-offset:-3px}\n@media(max-aspect-ratio:9/10){\n #mountainNav{top:max(10.3vh,calc(env(safe-area-inset-top) + 58px));width:min(94vw,520px);font-size:clamp(13px,3.65vw,21px);padding-inline:2vw}\n #mountainNav button{min-height:clamp(32px,4.7vh,49px)}\n #trailMap .atlasLegend{display:none}\n}\n@media(min-aspect-ratio:9/10) and (max-height:560px){\n #mountainNav{width:42vw;top:max(3px,env(safe-area-inset-top));font-size:11px}\n #mountainNav button{min-height:27px}\n .atlasHead h2{font-size:clamp(12px,1.85vw,17px)}\n #trailMap .atlasLegend{display:none}\n}\n\n#atlasPins .airPin{font-size:.84em;color:#ffda65;font-style:normal}#atlasPins [aria-pressed=true] .airPin{color:inherit}\n\n#atlasArt line,#atlasArt circle{pointer-events:none;vector-effect:non-scaling-stroke}\n#atlasArt line{stroke:#f3fbffca;stroke-width:1.3;filter:drop-shadow(0 1px 1px #03132f)}\n#atlasArt circle{fill:var(--trail);stroke:#081831;stroke-width:1.6}\n#atlasArt .lit line{stroke:var(--lime);stroke-width:2}\n#atlasArt .lit circle{fill:var(--lime)}\n#atlasPins button i{display:none}\n@media(max-aspect-ratio:9/10){\n #atlasPan{top:19%;height:53%;mask-image:linear-gradient(transparent,black 10%,black 88%,transparent)}\n #atlasPins button{font-size:clamp(10px,2.85vw,17px)}\n #atlasGrade span{font-size:.91em}\n}\n/* At the top station the only opaque surface is the race marker. */\n#plazaCurrency,body.inHub #logo,body.inHub #help{display:none}\nbody.inHub{\n --pl: max(env(safe-area-inset-left),3.6vw);--pr:max(env(safe-area-inset-right),3.6vw);\n --pt:max(env(safe-area-inset-top),4.2vh);--pb:max(env(safe-area-inset-bottom),4.8vh)\n}\nbody.inHub #viewport{cursor:grab}\nbody.inHub #viewport:active{cursor:grabbing}\n#hub{\n --teal:#69ffed;--ink:#091937;--shade:#091a3fe8;\n background:linear-gradient(90deg,#020e2d97,transparent 21%,transparent 60%,#021538ab),\n  linear-gradient(0deg,#05194280,transparent 30%,transparent 79%,#010e2e77);\n text-shadow:0 .1em .35em #001438\n}\n#hub button{pointer-events:auto;display:flex;align-items:center;position:relative;padding:0;white-space:nowrap;line-height:1.2;\n text-shadow:inherit;transition:translate .18s,scale .15s,color .15s,filter .2s}\n#hub button:active{scale:.96;transform:none}\n#hub button:focus-visible{outline-color:var(--teal)}\nbody.inHub #hud header{justify-content:flex-end;inset:var(--pt) var(--pr) auto auto}\nbody.inHub #hud nav{display:flex;align-items:center;gap:clamp(5px,.9vw,16px)}\nbody.inHub #hud nav button{\n border:0;border-radius:0;background:none;width:clamp(38px,3.6vw,58px);height:clamp(40px,3.6vw,58px);backdrop-filter:none;\n filter:drop-shadow(0 2px 3px #001335a8)\n}\nbody.inHub #hud nav button svg{width:57%;height:57%;stroke-width:2}\nbody.inHub #hud nav button:hover{color:var(--sea)}\nbody.inHub #plazaCurrency{display:flex;align-items:center;gap:.6em;padding-right:1.55em;color:#fff;\n font:italic 900 clamp(16px,1.5vw,28px)/1 Arial;text-shadow:0 .1em .4em #00133f;border-right:1px solid #bfdcff63}\nbody.inHub #hud #plazaCurrency svg{width:1.38em;height:1.38em;filter:drop-shadow(0 1px 3px #00064580)}\n#hub #achieve{position:absolute;top:var(--pt);left:var(--pl);gap:.84em;font-size:clamp(13px,min(1.35vw,2.3vh),24px)}\n#portraitBadge{width:4.3em;aspect-ratio:1;position:relative;display:block;flex:none;\n background:linear-gradient(150deg,#fcffff,#63fce8 58%,#2588d7);clip-path:polygon(25% 0,100% 0,100% 75%,75% 100%,0 100%,0 25%)}\n#portraitBadge :is(svg,canvas){display:block;width:92%;margin:4%;clip-path:inherit;background:linear-gradient(130deg,#152747,#368aac)}\n.cardInfo{display:flex;flex-direction:column;width:11.2em;gap:.37em}\n.plazaName,.plazaLevel{display:flex;align-items:center;justify-content:space-between;gap:.35em}\n#nickname{font-size:1.34em;letter-spacing:.04em;overflow:hidden;text-overflow:ellipsis;font-weight:950}\n#medal{font:italic 950 .91em/1.3 Arial;color:var(--ink);text-shadow:none;padding:0 .65em;background:var(--teal);clip-path:polygon(9% 0,100% 0,91% 100%,0 100%)}\n.xpTrack{height:3px;display:block;background:#baccee59;transform:skew(-16deg)}\n#levelProgress{background:var(--teal);height:100%;display:block;box-shadow:0 0 10px #77edff6e}\n.plazaLevel{font-size:.82em;font-weight:750;color:#c7f9ff}\n#experience{font:italic 700 .91em/1 Arial;color:#e0efff}\n#plazaStage{\n position:absolute;left:40%;width:min(46vw,78vh);height:71%;bottom:16%;transform:translateX(-50%);\n}\n#plazaStage svg{position:absolute;top:101%;width:100%;left:0;color:#e8fcffb8;filter:drop-shadow(0 1px 3px #003177)}\n#plazaSign{position:absolute;bottom:var(--pb);left:var(--pl);display:flex;align-items:center;gap:.5em;\n font-size:clamp(13px,1.4vw,24px);transform:skewX(-10deg);white-space:nowrap}\n#plazaSign svg{width:2.05em;transform:skewX(10deg)}\n#plazaSign b{font-size:1.36em;font-weight:950;letter-spacing:.03em}\n#plazaSign em{font:950 .77em/1 Arial;letter-spacing:.1em}\n#hubRecord{font-size:.72em;color:#e2f6ff;font-weight:650;border-left:1px solid #cde6ff80;margin-left:.6em;padding-left:1.25em}\n#plazaTools{position:absolute;left:var(--pl);top:50%;transform:translateY(-50%);display:flex;flex-direction:column;\n gap:clamp(4px,1.7vh,28px);font-size:clamp(12px,min(1.19vw,2.03vh),22px)}\n#plazaTools button{flex-direction:column;justify-content:center;gap:.35em;width:5.4em;min-height:4.7em;\n font-weight:800;letter-spacing:.05em;text-shadow:0 .08em .15em #00153c,0 .1em .5em #00153c}\n#plazaTools svg,.plazaMode svg{stroke:currentColor;fill:none;stroke-width:3;stroke-linecap:round;stroke-linejoin:round;\n width:2.55em;filter:drop-shadow(0 .1em .17em #001943)}\n#hub .mint{fill:var(--teal);stroke:none}\n#hub #plazaModes{\n position:absolute;right:max(var(--pr),4.6vw);top:53%;transform:translateY(-50%);\n width:clamp(240px,min(34vw,64vh),640px);font-size:clamp(15px,min(2.22vw,4.16vh),42px);\n display:flex;flex-direction:column;align-items:flex-start;gap:.48em\n}\n#hub #hubQuickRace{\n text-shadow:none;color:var(--ink);width:100%;aspect-ratio:3.41;justify-content:center;gap:.53em;\n padding-left:.55em;rotate:-1.5deg;filter:drop-shadow(0 .2em .3em #03133b61);margin-bottom:.26em\n}\n.raceStroke{position:absolute;inset:0;width:100%;height:100%;z-index:-1}\n#hubRace .iconArt{width:2.13em;height:2.13em}\n.raceWords{display:flex;flex-direction:column;align-items:flex-start;transform:skewX(-9deg) rotate(-.65deg);gap:.16em}\n.raceWords strong{font-size:1.59em;font-weight:1000;letter-spacing:.02em;-webkit-text-stroke:.03em}\n.raceWords small{font-size:max(.46em,10px);letter-spacing:.14em;font-weight:900;padding-left:.1em}\n.fastArrows{width:1.14em;margin-left:.64em}\n#hub .plazaMode{\n color:#f8fcff;gap:.72em;margin-left:12%;width:80%;height:3.16em;text-align:left;\n background:linear-gradient(102deg,transparent 5%,#0b235049 22%,#05194294 57%,#11255148 81%,transparent);\n transform:skewX(-7deg);text-shadow:0 .07em .13em #10214d,0 .1em .37em #031c47\n}\n#hub .plazaMode:after{content:\"\";position:absolute;inset:auto 0 0 -4%;height:1px;\n background:linear-gradient(90deg,transparent,#d3eaff96 25%,#cce4ff5c 70%,transparent)}\n#hub #hubSolo{margin-left:9%}\n#hub .plazaMode svg{width:1.66em;margin-left:.7em;flex:none}\n.plazaMode strong{font-size:1.01em;letter-spacing:.08em;font-weight:950;-webkit-text-stroke:.018em}\n.plazaMode small{display:block;font-size:max(.45em,11px);font-weight:670;letter-spacing:.045em;line-height:1.5;color:#deedff;margin-top:.34em}\n.plazaMode b{font-family:Arial,sans-serif;margin-left:.65em;color:var(--teal)}\n#hubSolo b{color:#ffdd83}\n.plazaMode i{width:.4em;height:.4em;border:solid var(--teal);border-width:.095em .095em 0 0;transform:rotate(45deg);margin-left:auto;margin-right:1.4em}\n@media(hover:hover){\n #plazaTools button:hover,#hub #achieve:hover{color:var(--teal);translate:5px 0}\n #hub .plazaMode:hover{color:var(--teal);translate:-.3em 0}\n #hub #hubQuickRace:hover{scale:1.045;filter:drop-shadow(0 .18em .4em #a9fe3045) brightness(1.04)}\n}\n@media (orientation:landscape) and (max-height:560px){\n body.inHub{--pt:max(env(safe-area-inset-top),2.7vh);--pb:max(env(safe-area-inset-bottom),3.6vh)}\n #hub #achieve{font-size:clamp(10px,2.9vh,13px)}\n #plazaTools{gap:.35em;font-size:clamp(10px,3vh,13px);top:51%}\n #plazaTools button{min-height:4.4em;gap:.15em}\n #plazaTools svg{width:2.32em}\n #plazaSign{font-size:clamp(10px,2.88vh,14px)}\n #hub #experience{font-size:9px}\n #hubRecord{font-size:10px}\n #hub #plazaModes{right:var(--pr);width:min(38vw,72vh);font-size:min(2.41vw,4.55vh)}\n #hub .plazaMode{height:3.35em}\n .plazaMode small{margin-top:.18em;font-size:10px}\n .raceWords small{font-size:9px;letter-spacing:.06em}\n #plazaStage{height:69%;bottom:16%;left:39%}\n}\n@media (orientation:portrait){\n body.inHub{--pt:max(env(safe-area-inset-top),2.4vh);--pb:max(env(safe-area-inset-bottom),2.5vh);--pl:4.5vw;--pr:4.5vw}\n #hub{background:linear-gradient(0deg,#031036e6,transparent 42%,transparent 73%,#051337a6),linear-gradient(90deg,#06153263,transparent 30%)}\n #hub #achieve{font-size:clamp(9px,2.85vw,16px);gap:.55em}\n #experience,.plazaLevel{font-size:max(9px,.85em)}\n body.inHub #hud nav{gap:0}\n body.inHub #hud nav button{width:clamp(33px,9vw,48px)}\n body.inHub #plazaCurrency{font-size:clamp(12px,3.3vw,19px);padding-right:.7em;margin-right:.4em;gap:.32em}\n #plazaStage{left:55%;bottom:34%;width:84vw;height:46%}\n #plazaSign{bottom:auto;top:calc(var(--pt) + clamp(52px,14vw,82px));font-size:clamp(11px,2.8vw,17px)}\n #hubRecord{font-size:10px}\n #plazaTools{top:40%;left:2.5%;font-size:clamp(11px,min(3.06vw,1.73vh),17px);gap:1.1vh}\n #plazaTools button{gap:.23em;min-height:4.45em}\n #hub #plazaModes{top:auto;bottom:var(--pb);right:5%;width:90%;transform:none;\n  display:grid;grid-template-columns:1fr 1fr;gap:1.4vh .7em;font-size:clamp(16px,min(4.5vw,2.3vh),28px)}\n #hub #hubQuickRace{grid-column:1/-1;grid-row:2;width:min(85vw,48vh);justify-self:center;font-size:1.14em;margin:0}\n #hub #plazaModes .plazaMode{width:100%;margin:0;height:3.5em;gap:.5em}\n #hub .plazaMode svg{width:1.58em;margin-left:.2em}\n .plazaMode small{font-size:max(.55em,10px);margin-top:.26em}\n .plazaMode i{margin-right:.65em}\n .raceWords small{letter-spacing:.05em}\n}\n@media (max-height:660px) and (orientation:portrait){\n #plazaTools{gap:0;top:40%;font-size:10px}\n #plazaStage{bottom:35%;height:45%}\n #hub #plazaModes .plazaMode{height:3em}\n}\n@media (max-width:370px) and (orientation:portrait){\n #hub .cardInfo{width:10.2em}\n body.inHub #plazaCurrency{gap:.15em;font-size:11px;padding-right:.4em;margin-right:.22em}\n #hub #experience{font-size:8px}\n}\n@media (prefers-reduced-motion:no-preference){\n #hub:not([hidden]) #plazaStage svg{animation:plazaTurn 4.4s ease both}\n @keyframes plazaTurn{0%,100%{opacity:0}20%,69%{opacity:.88}}\n #hub:not([hidden]) #plazaModes{animation:plazaIn .36s ease-out}\n #hub:not([hidden]) #plazaTools{animation:plazaIn .32s ease-out}\n @keyframes plazaIn{from{opacity:0;translate:0 .72em}}\n}\n#hub #classroom.recommended{color:#e9ff62;position:relative}\n#classroom.recommended:after{content:\"\";position:absolute;width:.59em;height:.59em;background:#dfff37;top:9%;right:11%;rotate:45deg;box-shadow:0 0 .67em #ebff57}\n#quickFit:disabled{opacity:.45}\n#quickFit:not(:disabled){color:#a5fff9;background:linear-gradient(110deg,#11515e,#113552)}\n#arcLine{height:3px;width:100%;margin-top:6px;transform:skewX(-16deg);background:#001a37aa;overflow:hidden}\n#arcLine i{display:block;height:100%;background:#74fff0;transform:scaleX(var(--arc,0));transform-origin:left}\n#arcLine.release i{background:#e4ff41}\n#lessonCard{display:none}\nbody.training #scorebox>:not(#lessonCard){display:none}\nbody.training #lessonCard{display:grid;grid-template-columns:1fr auto;gap:.36em .84em;min-width:8.4em;align-items:center;line-height:1.1;transform:skewX(-8deg);font-size:clamp(12px,1.18vw,18px);padding:.68em .95em;background:linear-gradient(112deg,#041932cf,#123450eb);color:#fff}\n#lessonCard b{font-size:1.26em;font-weight:950}\n#lessonCard span{font:bold italic .92em Arial;color:#c8fffe}\n#lessonCard i{grid-column:1/-1;height:.37em;background:linear-gradient(to right,#e0ff44 var(--learn),#47708e var(--learn));mask:repeating-linear-gradient(to right,black 0 12.2%,transparent 12.2% 14.2857%)}\nbody.training.touch #run .lessonKey{outline:2px solid #e2ff5f;outline-offset:3px;box-shadow:0 0 22px #bafb5294}\nbody.training #pad.lessonKey:after{content:attr(data-cue);position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-size:clamp(23px,4vh,39px);font-weight:1000;line-height:1;color:#153047;text-shadow:0 1px #b6ffff;pointer-events:none}\nbody.training #jump:not(.lessonKey),body.training #load:not(.lessonKey),body.training #charge:not(.lessonKey),body.training #edge:not(.lessonKey){opacity:.6}\n#run #hint.routeAlert{color:#fff4cf;border-left:3px solid #ffcc58;background:linear-gradient(112deg,#122744fa,#163c56e0);font-weight:850;box-shadow:0 .22em .5em #00203550}\n@media (orientation:landscape) and (max-height:400px){\n body.training #lessonCard{font-size:10px;padding:.52em .81em}\n}\n@media (orientation:portrait) and (max-width:360px){\n body.training #lessonCard{font-size:10.5px}\n}\n#run #hint.chasing{background:linear-gradient(to right,#08736f var(--chase),transparent var(--chase)) bottom/100% 3px no-repeat,#dfff51;color:#08213b;border-color:#fafeda;box-shadow:0 0 13px #defe5254}\nbody.hunting #objective{display:flex;align-items:center;gap:.8em;border-radius:0;clip-path:var(--slant);padding:.33em 1.26em;background:linear-gradient(105deg,#081a35ed,#103150df);line-height:1.1;font-weight:850;color:white;font-variant-numeric:tabular-nums}\n#huntLife{color:#ff6775;font-size:1.42em;letter-spacing:.09em;text-shadow:0 0 .37em #ff586960}\n#pursuit{width:4.8em;height:.46em;transform:skew(-23deg);background:#254660;overflow:hidden}\n#pursuit:before{content:'';display:block;height:100%;background:#78ffea;transform-origin:left;transform:scaleX(var(--gap))}\n.near #pursuit:before{background:#ff5351}\nbody.hunting #run #hint.hold{background:#ab2b19ed;box-shadow:inset .32em 0 #ffb338;color:white}\nbody.hunting #run #hint.cleared{background:#70ffcc;color:#071c33}\nbody.hunting #run #hint.routeAlert{font-weight:900;font-variant-numeric:tabular-nums}\nbody.hunting #run:is(.gliding,.rockStop) :is(.action,#charge){opacity:0;pointer-events:none}\nbody.hunting #run.gliding #pad span{visibility:hidden}\nbody.hunting #run.gliding #pad:after{content:\"‹　　　›\";position:absolute;top:50%;left:50%;transform:translate(-50%,-55%);font-size:calc(var(--d) * .21);letter-spacing:.03em;white-space:nowrap;color:#a9fff2}\nbody.hunting #run.gliding #guideMeter{bottom:9%;width:min(62vw,350px);font-size:clamp(12px,1.4vw,18px);background:#062339de;clip-path:var(--slant);padding:.7em 1.6em}\n@media(orientation:portrait){body.hunting #run.gliding #guideMeter{bottom:28%;width:min(78vw,350px)}}\n/* The artwork and the strip share one selection. The board stays full bleed\n   even in a short landscape viewport with safe-area insets. */\nbody #panel.soloMenu,body #panel.soloMenu .sheet{\n position:fixed;inset:0;width:100%;height:100%;max-height:none;max-width:none;\n padding:0;margin:0;border:0;overflow:hidden;touch-action:none;animation:none\n}\nbody #panel.soloMenu .head,body:has(#panel.soloMenu:not([hidden])) #menuBackdrop{display:none}\n:is(#soloScene,#briefScene){\n --key:#dcff3c;--gutter:max(5.7vw,env(safe-area-inset-left));--right:max(5vw,env(safe-area-inset-right));\n --base:max(7vh,calc(env(safe-area-inset-bottom) + 10px));\n --height:min(15.4vh,8.6vw);--artX:56%;\n position:absolute;inset:0;isolation:isolate;overflow:hidden;user-select:none;touch-action:none;\n background:#041429;color:white;font-weight:900\n}\n@media(min-aspect-ratio:3/2){#soloScene[data-scene=\"0\"]{--artX:100%}}\n#soloScene[data-scene=\"1\"]{--key:#ffcf68;--artX:61%}\n#soloScene[data-scene=\"2\"]{--key:#61ffe9;--artX:59%}\n.sceneFrame,.sceneShade,.snowDust{position:absolute;inset:0;pointer-events:none}\n.sceneFrame{\n background-position:var(--artX) 0%;background-size:cover;background-repeat:no-repeat;\n opacity:0;transition:opacity .32s ease;transform-origin:66% 33%\n}\n.sceneFrame.on{opacity:1}\n.sceneShade{\n background:linear-gradient(90deg,#020e25ad,transparent 59%),\n linear-gradient(0deg,#031127fc 0%,#0213289c 19%,transparent 46%),\n linear-gradient(152deg,#020b20a8,transparent 31%)\n}\n.snowDust{\n inset:-70px;background:radial-gradient(ellipse 2px 1.3px at 12% 29%,#fff9 40%,transparent),\n radial-gradient(ellipse 1.3px 1px at 61% 81%,#fffb,transparent),radial-gradient(ellipse 3px 1.6px at 14% 69%,#fff7,transparent);\n background-size:197px 161px,109px 123px,309px 249px;mask-image:linear-gradient(95deg,#000,transparent 87%)\n}\n#panel.soloMenu #details button{\n color:inherit;background:none;border:0;border-radius:0;box-shadow:none;padding:0;font-weight:900;\n font-style:italic;cursor:pointer;outline-offset:4px;touch-action:manipulation\n}\n#panel.soloMenu #details button:focus-visible{outline:2px solid white}\n#panel.soloMenu #details :is(#soloBack,#confirmPlay),#panel.soloMenu #details #soloRules{\n position:absolute;top:max(5.3vh,calc(env(safe-area-inset-top) + 6px));height:max(40px,6vh);\n display:flex;align-items:center;gap:.6em;line-height:1;text-shadow:0 2px 8px #011020;\n font-size:clamp(17px,min(2vw,4.1vh),34px);letter-spacing:.04em\n}\n:is(#soloBack,#confirmPlay){left:var(--gutter)}\n:is(#soloBack,#confirmPlay) svg{width:.92em;transform:rotate(180deg);filter:drop-shadow(0 1px 3px #052337)}\n#panel.soloMenu #details #soloRules{\n right:var(--right);font-size:clamp(13px,min(1.17vw,2.8vh),21px);\n clip-path:var(--slant);background:#0118329c;height:max(38px,5.5vh);padding:0 1.45em\n}\n#soloFocus{\n position:absolute;left:calc(var(--gutter) + .3vw);bottom:calc(var(--base) + var(--height) + 12vh);\n text-shadow:0 3px 14px #04152ec9;pointer-events:none;transform:rotate(-3deg);transform-origin:left bottom\n}\n.sceneType,.soloMeta,.supplyKey{display:flex;align-items:center;font-size:clamp(13px,min(1.53vw,3.42vh),26px)}\n.sceneType{color:var(--key);font:italic 1000 clamp(14px,min(1.7vw,3.8vh),32px)/1 Arial,sans-serif;letter-spacing:.18em;gap:.72em}\n.sceneType em{font-size:1.47em;letter-spacing:-.035em}\n.sceneType i{width:2.4em;height:.15em;background:currentColor;transform:skewX(-22deg)}\n#soloFocus strong{\n display:block;position:relative;font-size:min(8.05vw,16.4vh);line-height:1.24;font-weight:1000;\n font-style:normal;letter-spacing:-.04em;transform:skewX(-12deg);margin:.04em 0 .24em -.055em;\n -webkit-text-stroke:.018em white;text-shadow:.03em .045em 0 #16385b,.045em .085em 0 #02132c70,0 .08em .21em #0317377a\n}\n#soloFocus strong:after{\n content:'';position:absolute;bottom:-.078em;left:0;width:102%;height:.09em;background:var(--key);\n clip-path:polygon(0 47%,17% 34%,8% 31%,92% 0,90% 26%,100% 20%,72% 65%,79% 74%,4% 100%,11% 67%)\n}\n.soloMeta{gap:.52em;font-weight:850;margin-top:.3em;line-height:1.15}\n.soloMeta .iconArt{width:1.36em;height:1.36em;color:var(--key)}\n.supplyKey{margin-top:.65em;font-size:clamp(12px,min(1.24vw,2.9vh),22px);color:#ecf9ff}\n.supplyKey b{color:#ff747b;margin-right:.28em}.supplyKey b:nth-of-type(2){color:#51fffa}.supplyKey b:last-child{color:#ffda52;font-size:1.2em}\n#soloStrip{\n position:absolute;display:flex;height:var(--height);bottom:var(--base);left:var(--gutter);\n width:min(54vw,101vh);transform:skewX(-10deg);gap:max(5px,.58vw)\n}\n#panel.soloMenu #details #soloStrip button{\n position:relative;isolation:isolate;overflow:hidden;flex:1;min-width:0;\n background:#0a1d35;box-shadow:inset 0 0 0 1px #b2d7f580;transition:transform .2s ease\n}\n#soloStrip span{position:absolute;inset:0 -12%;transform:skewX(10deg);background-size:cover;background-position:62% 32%;z-index:-2;opacity:.75}\n#soloStrip button:before{content:'';position:absolute;inset:0;z-index:-1;background:linear-gradient(0deg,#011027e0 0%,#05193355 52%,transparent)}\n#soloStrip b{position:absolute;left:9%;bottom:10%;font-size:clamp(13px,min(1.66vw,3.7vh),30px);text-shadow:0 2px 6px #010715;white-space:nowrap;font-weight:950;line-height:1.3;font-style:normal}\n#panel.soloMenu #details #soloStrip button[aria-pressed=true]{\n transform:translateY(-8%);box-shadow:0 0 16px #07182abc;color:var(--key)\n}\n#soloStrip button[aria-pressed=true] span{opacity:1}\n#soloStrip button:after{content:'';position:absolute;inset:0;border:1px solid #b5dbff70}\n#soloStrip button[aria-pressed=true]:after{border:clamp(2px,.26vw,5px) solid currentColor;border-bottom-width:clamp(4px,.48vw,9px)}\n#panel.soloMenu #details :is(#soloGo,#briefNext){\n position:absolute;right:var(--right);bottom:calc(var(--base) + var(--height)*.06);\n height:calc(var(--height)*.8);min-height:47px;width:min(26vw,47vh);display:flex;align-items:center;justify-content:center;\n color:#06152a;font-size:clamp(18px,min(2.73vw,6.3vh),56px);letter-spacing:.03em;\n transform:rotate(-2deg);filter:drop-shadow(0 4px 0 #00102ebb)\n}\n#panel.soloMenu #details :is(#soloGo,#briefNext):focus-visible{outline:none;filter:drop-shadow(0 0 7px #dbff6488)}\n:is(#soloGo,#briefNext):before{\n content:'';position:absolute;inset:0;z-index:-1;background:linear-gradient(110deg,#ffffff4d,transparent 61%),var(--key);\n clip-path:polygon(3% 13%,23% 9%,14% 7%,85% 1%,80% 5%,100% 4%,96% 42%,98% 36%,92% 93%,99% 93%,75% 99%,81% 94%,2% 96%,6% 76%,0 85%,7% 24%,0 26%)\n}\n:is(#soloGo,#briefNext) b{font-weight:1000;-webkit-text-stroke:.02em;margin-right:.55em}\n:is(#soloGo,#briefNext) svg{width:.82em;margin-left:-.25em}\n@media(hover:hover){#soloStrip button:hover span{opacity:1}#panel.soloMenu #details :is(#soloGo,#briefNext):hover{scale:1.045}}\n@media(max-aspect-ratio:1/1){\n #soloScene{--height:min(17.2vw,10.5vh);--base:max(4.4vh,calc(env(safe-area-inset-bottom) + 9px));--artX:68%}\n #soloScene[data-scene=\"1\"]{--artX:73%}\n #soloScene[data-scene=\"2\"]{--artX:65%}\n .sceneFrame{height:65%;background-position:var(--artX) 18%}\n .sceneShade{background:linear-gradient(0deg,#041429 33%,#03132b9e 48%,transparent 66%,#03132d58 100%)}\n #panel.soloMenu #details :is(#soloBack,#confirmPlay),#panel.soloMenu #details #soloRules{top:max(2.6vh,env(safe-area-inset-top))}\n #soloFocus{bottom:calc(var(--base) + var(--height)*2 + 8.4vh);left:7vw}\n #soloFocus strong{font-size:min(14.4vw,8.9vh)}\n .sceneType,.soloMeta{font-size:clamp(13px,3.4vw,23px)}\n #soloStrip{bottom:calc(var(--base) + var(--height) + 3vh);width:87vw;left:6.5vw}\n #soloStrip b{font-size:clamp(13px,3.7vw,24px)}\n #panel.soloMenu #details :is(#soloGo,#briefNext){bottom:var(--base);right:6.5vw;width:87vw;height:var(--height);font-size:min(6.6vw,4.2vh);transform:rotate(-1deg)}\n}\n@media(prefers-reduced-motion:no-preference){\n .sceneFrame.on{animation:sceneArrival .54s cubic-bezier(.17,.79,.29,1) both}\n #soloFocus>*{animation:sceneTitle .32s ease-out both}\n .snowDust{animation:soloPowder 8s ease-in-out infinite alternate}\n @keyframes sceneTitle{from{opacity:0;translate:-4vw 0}to{opacity:1;translate:0 0}}\n @keyframes sceneArrival{from{transform:scale(1.045)}to{transform:scale(1)}}\n @keyframes soloPowder{to{transform:translate(-42px,46px)}}\n}\n@media(prefers-reduced-motion:reduce){.sceneFrame,#panel.soloMenu #details #soloStrip button{transition:none}}\n#journeyLinks{position:absolute;right:var(--right);top:max(5vh,env(safe-area-inset-top));display:flex;gap:.4em}\n#panel.soloMenu #details #journeyLinks button,#retryPass,#journeyDesk button{color:#f1faff;background:#061e38d9;font:italic 900 clamp(13px,min(1.4vw,3.2vh),24px) 'PingFang SC',sans-serif;padding:.65em 1.2em;border:0;clip-path:var(--slant);min-height:40px}\n#panel.soloMenu #details #journeyLinks button+button,#retryPass,#journeyDesk button[aria-pressed=true]{background:var(--aqua);color:#05263d}\n#journeyDesk{padding:0;border:0;color:white;background:radial-gradient(ellipse at 70% 5%,#24557b80,#021127dd);width:100%;height:100%;max-width:none;max-height:none;overflow:auto}\n#journeyDesk::backdrop{background:#02162bbb;backdrop-filter:blur(6px)}\n#trekBack,#trekTabs{position:absolute;top:max(5vh,env(safe-area-inset-top))}\n#trekBack{left:5vw}#trekTabs{right:5vw;display:flex}\n#trekGrid,#weekTrack{display:grid;position:absolute;inset:23% 6% 18%;grid-template-columns:repeat(4,1fr);gap:1.2vw}\n#journeyDesk #trekGrid button{display:flex;flex-direction:column;justify-content:flex-end;text-align:left;align-items:flex-start;clip-path:polygon(8% 0,100% 0,92% 100%,0 100%);padding:1.6em 1.5em;background:linear-gradient(#031630c9,transparent 34%,#04112d 99%),var(--plate) center/cover;box-shadow:inset 0 -4px var(--aqua);transition:transform .2s}\n#journeyDesk #trekGrid button:is(:hover,:focus-visible){transform:translateY(-2%);box-shadow:inset 0 -6px var(--lime)}\n#trekGrid small{margin-bottom:auto;color:var(--aqua);text-shadow:1px 2px 4px #08233a}\n#trekGrid b{font-size:1.67em;font-weight:1000}\n#trekGrid span{color:var(--lime);margin-top:.35em}\n.stampNote{position:absolute;bottom:5%;width:100%;text-align:center;color:#c5e0ef;font-size:clamp(11px,1.2vw,19px)}\n#weekTrack{grid-template-columns:1fr 1.2fr;gap:5vw;font-size:clamp(12px,min(1.4vw,3.1vh),24px);align-items:center}\n#weekTrack em{color:var(--lime);letter-spacing:.26em;font-weight:900}\n#weekTrack h2{font-size:3.3em;font-style:italic;margin:0}\n#journeyDesk #weekPlay{display:block;margin-top:.7em;font-size:1.36em;background:var(--lime);color:#031630}\n#weekTrack h3 small,#weekTrack .own{color:var(--aqua)}\n.weekRanks{max-height:32vh;overflow:auto;touch-action:pan-y}\n.weekRanks p{display:flex;align-items:center;gap:1em;background:#05223dcc;clip-path:var(--slant);margin:.3em 0;padding:.75em 1em}\n.weekRanks b{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n#weekTrack input{pointer-events:auto;user-select:text}\n#journeyDesk button:hover{filter:brightness(1.23)}\n@media(max-aspect-ratio:9/10){\n #journeyDesk button,#panel.soloMenu #details #journeyLinks button{padding:.54em .8em;font-size:clamp(12px,3.4vw,18px)}\n #trekGrid,#weekTrack{inset:15% 5% 14%;grid-template-columns:1fr 1fr;gap:2.5vw}\n #journeyDesk #trekGrid button{padding:1.3em 1em}\n #weekTrack{grid-template-columns:1fr;align-content:center}\n #weekTrack h2{font-size:2.72em}\n .weekRanks{max-height:22vh}\n}\n/* Same back, chapter title and launch geometry as the mode selector. */\n#panel #details button.raceEntry{display:flex;align-items:center;gap:.55em;font-weight:850;font-style:italic;white-space:nowrap}\n.raceEntry svg{height:1.32em;width:1.32em;color:var(--lime)}\n#panel.soloMenu #details #soloRules{background:linear-gradient(122deg,#011834ed,#061b39bc);font-size:clamp(14px,min(1.35vw,3.5vh),24px);min-height:40px}\n#briefScene{--key:#e1ff45;--ice:#75fff4;--title:min(6.65vw,13vh)}\n#briefScene[data-chapter=air]{--key:#ffd563}\n#briefScene[data-chapter=chase],#briefScene[data-chapter=rank]{--key:#79ffef}\n#briefScene[data-chapter=line]{--key:#dab3ff}\n.briefHill,.briefHill:after{position:absolute;inset:0;pointer-events:none}\n.briefHill{z-index:-1;background-size:cover;background-position:55% 22%;background-color:#092546}\n.briefHill:after{\n content:\"\";background:linear-gradient(90deg,#01122dfc 0%,#031833e8 30%,#0820436b 61%,#0317333d),\n linear-gradient(0deg,#010c20 0%,#041633ab 23%,#09285066 50%,#02235130 80%,#04163099)\n}\n#briefCount{position:absolute;right:var(--right);top:max(5.3vh,calc(env(safe-area-inset-top) + 6px));height:max(40px,6vh);\n display:flex;gap:.6em;align-items:center;color:#e4f8ff;font:italic 900 clamp(15px,1.6vw,32px)/1 Arial,sans-serif;letter-spacing:.06em;text-shadow:0 2px 6px #00132a}\n#briefCount b{font-size:1.52em;color:var(--key)}\n#briefCard{pointer-events:none}\n.briefCopy{position:absolute;left:calc(var(--gutter) + .45vw);top:45%;transform:translateY(-50%);text-shadow:0 .13em .5em #001026}\n.briefCopy .sceneType{margin-left:.45em;letter-spacing:.2em}\n.briefCopy>strong{\n position:relative;display:block;width:max-content;transform:rotate(-3deg) skewX(-12deg);font-size:var(--title);\n font-weight:1000;line-height:1.26;margin:.13em 0 .48em;letter-spacing:-.02em;\n -webkit-text-stroke:.015em;text-shadow:.03em .05em #165285,.06em .1em #011226\n}\n.briefCopy>strong:after{\n content:'';position:absolute;bottom:-.095em;left:0;width:106%;height:.12em;background:var(--key);\n clip-path:polygon(0 52%,18% 25%,11% 22%,96% 1%,87% 19%,100% 22%,74% 58%,84% 69%,3% 100%,10% 69%)\n}\n.briefLine{font-size:clamp(13px,min(1.72vw,3.76vh),29px);font-weight:750;line-height:1.58;color:#f0f8ff;margin:.35em 0}\n.briefLine b,.briefLine strong{color:var(--key);font-size:1.16em;font-weight:950}\n.briefLine strong{color:#ff989c}\n.briefVisual{position:absolute;right:var(--right);top:44%;transform:translateY(-50%);width:min(48vw,99vh);aspect-ratio:1.4;display:grid;place-items:center}\n.raceLines{display:block;width:100%;height:100%;filter:drop-shadow(0 4px 7px #03162b99)}\n#briefNav{position:absolute;display:flex;align-items:stretch;bottom:var(--base);height:max(44px,var(--height));width:55vw;left:var(--gutter);gap:.5vw;transform:skewX(-11deg)}\n#panel.soloMenu #briefNav button{\n flex:1 1 0;display:flex;align-items:center;justify-content:center;gap:.48em;\n background:linear-gradient(115deg,#1b466ded,#0b2545e0);color:#d3ebff;box-shadow:inset 0 1px #86c4ea77,inset 0 -2px #5ebaff44;\n font-size:clamp(13px,min(1.63vw,3.5vh),30px);font-style:normal;min-width:0;\n}\n#briefNav svg{width:1.56em;height:1.56em;transform:skewX(10deg)}\n#briefNav span{white-space:nowrap;transform:skewX(4deg)}\n#panel.soloMenu #details #briefNav [aria-pressed=true]{color:#041833;background:var(--key);box-shadow:inset 0 -4px #15303740;transform:translateY(-7%)}\n#panel.soloMenu #details #briefNext{font-size:clamp(17px,min(2.34vw,5.25vh),48px);height:var(--height);bottom:var(--base);white-space:nowrap}\n.briefTeams{width:88%;font-size:clamp(13px,min(1.8vw,4vh),32px);font-style:italic;transform:rotate(-3deg);text-shadow:1px 2px 5px #011129}\n.briefTeams small,.briefTeams em{display:block;margin:.6em .5em;color:white;font-size:1em}\n.briefTeams small:last-child{color:#d4eaff;font-size:.82em}\n.briefTeams div{display:flex;align-items:center;justify-content:space-between;color:#76fff0;clip-path:var(--slant);background:linear-gradient(100deg,#154564,#092042ed);margin-bottom:.26em;padding:.25em 1.6em}\n.briefTeams div+div{background:linear-gradient(100deg,#7d3240,#2a1736ed);color:#ffaf75}\n.briefTeams span{color:white}\n.briefTeams b{font:italic 1000 2.25em/1.25 Arial,sans-serif}\n@media(max-aspect-ratio:1/1){\n #briefScene{--title:min(11.6vw,6.2vh);--base:max(3.5vh,calc(env(safe-area-inset-bottom) + 9px));--height:max(42px,min(14vw,7.8vh))}\n #briefCount{top:max(2.6vh,env(safe-area-inset-top));font-size:clamp(14px,3.6vw,24px)}\n .briefHill:after{background:linear-gradient(0deg,#020d20 1%,#031631f2 35%,#05234f61 65%,#07193566 85%,#031736bb)}\n .briefVisual{right:50%;top:28%;transform:translate(50%,-50%);width:min(89vw,51vh)}\n .briefCopy{top:60%;left:7vw}\n .briefCopy .sceneType{font-size:min(3.35vw,2vh)}\n .briefLine{font-size:clamp(12px,min(3.82vw,2vh),25px)}\n .briefTeams{font-size:min(4.2vw,2.64vh)}\n #briefNav{bottom:calc(var(--base) + var(--height) + 2.4vh);width:87vw;left:6.5vw;gap:1vw}\n #panel.soloMenu #briefNav button{flex-direction:column;gap:.17em;font-size:clamp(12px,min(3.5vw,1.85vh),24px)}\n #briefNav svg{width:1.46em;height:1.46em}\n #panel.soloMenu #details #briefNext{font-size:min(6.6vw,4vh);width:87vw}\n}\n@media(min-aspect-ratio:1/1) and (max-width:760px){\n .briefLine{font-size:min(1.87vw,3.85vh)}\n #panel.soloMenu #briefNav button{gap:.2em}\n #briefNav svg{width:1.23em}\n}\n@media(prefers-reduced-motion:no-preference){\n .butterDeck{animation:pressSpin 3s ease-in-out infinite}\n @keyframes pressSpin{0%,12%{transform:rotate(0)}43%,54%{transform:rotate(180deg)}88%,100%{transform:rotate(360deg)}}\n .briefVisual,.briefCopy>*{animation:sceneTitle .26s ease-out both}\n #briefNav button{transition:transform .14s}\n}\n@media(prefers-reduced-motion:reduce){.lineRider{display:none}}\n/* Keep the native range hit area and keyboard behavior over a ten-step meter. */\n.mixControls{display:grid;gap:.24em;--mixLabel:27%}\n.mixControls label{display:grid;align-items:center;grid-template-columns:var(--mixLabel) 1fr 2.75em;gap:.46em;--tone:var(--lime)}\n.mixControls label+label{--tone:var(--aqua)}\n.mixControls b{font-size:.97em;white-space:nowrap}\n.mixControls span{text-align:right;color:var(--tone);font-weight:850;font-style:italic;font-variant-numeric:tabular-nums}\n.mixControls input{\n appearance:none;-webkit-appearance:none;touch-action:none;cursor:pointer;transform:skewX(-10deg);\n font:inherit;border:0;border-radius:0;width:100%;margin:0;min-width:0;height:max(32px,2.4em);padding:0;\n background:repeating-linear-gradient(to right,transparent 0 calc(10% - 3px),#09213a calc(10% - 3px) 10%) center/100% .72em no-repeat,\n linear-gradient(to right,var(--tone) var(--mix),#395777 var(--mix)) center/100% .72em no-repeat\n}\n.mixControls input:focus-visible{outline:2px solid var(--tone);outline-offset:2px}\n.mixControls input::-webkit-slider-thumb{appearance:none;-webkit-appearance:none;width:.42em;height:1.3em;background:white;box-shadow:0 0 .55em #90eeffd0}\n.mixControls input::-moz-range-thumb{width:.42em;height:1.3em;border:0;border-radius:0;background:white;box-shadow:0 0 .55em #90eeffd0}\n#pauseMix{font-size:.88em;--mixLabel:5em;margin-top:.54em}\n#veil.showData #dataBack{margin-top:.68em}\n@media(orientation:landscape) and (max-height:565px){\n #lobbyMix{grid-template-columns:1fr 1fr;gap:1.45em;--mixLabel:3.45em}\n #panel.setupPage #details .options button{min-height:2.62em}\n #panel.setupPage #details #settingHint{margin:.28em 0;min-height:1.48em}\n #veil.showData #title{font-size:2.02em;margin-bottom:.2em}\n #veil.showData #stats{margin-bottom:.48em;gap:.3em}\n #veil.showData #stats div{padding:.3em .59em}\n #pauseMix{margin-top:.23em;gap:0}\n #veil.showData #dataBack{margin-top:.27em;padding-block:.54em}\n}\n@media(max-aspect-ratio:104/100){\n #veil.showData .pauseStack{top:41%;justify-content:safe center;overflow:auto;touch-action:pan-y}\n #veil.showData .pauseRoute{bottom:60%}\n #veil.showData #title{font-size:1.86em}\n #veil.showData #stats{margin-bottom:.6em}\n}\n@media(max-height:340px) and (orientation:landscape){\n #veil.showData .pauseStack{justify-content:safe center;overflow:auto;touch-action:pan-y}\n #veil.showData .pauseTag{display:none}\n}\n";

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
const supplyName={wing:'极光翼',eagle:'雪鹰',freeze:'冰封',rush:'闪电'};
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
 const plan={order,height};itineraries.set(block,plan);return plan
}
function wildZone(d){
 const stage=journeyStage(Math.max(0,d));
 return routePlan(Math.floor(stage/6)).order[stage%6]
}
const wildPowder=d=>wildZone(d)===1&&d%sector>109||wildZone(d)===5&&d%sector>127;
function wildWidth(d){
 const k=wildZone(d),z=d%sector;
 return mix(wildWidths[k],wildWidths[wildZone(d+sector)],smooth(315,360,z))-2.1*smooth(76,35,abs(z-212))-.8*smooth(400,3100,d)
}
function wildElevation(d){
 const stage=journeyStage(Math.max(0,d)),block=Math.floor(stage/6),plan=routePlan(block);
 const k=plan.order[stage%6],z=d%sector,w=TWO*z/sector;
 const undulation=k===4?2.8*Math.sin(w):2.2*Math.sin(2*w)+1.03*Math.sin(3*w);
 return -block*386-plan.height[stage%6]-drops[k]*z/sector+undulation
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
 s.eventWins++;s.souvenirs|=1<<i;gain(s,40);s.boost=s.boostTotal=1.35;
 add(s,events[i],650,s.trial?'练习成功':'纪念章　·　雪币 +25',1.45)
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
  }else if(s.branch==='low'&&s.branchClean){s.forestRuns++;gain(s,18);note(s,'穿过林场','能量 +18')}
 }
}

const journeyTitle=d=>'第 '+(journeyStage(d)+1)+' 关 · '+journeyNames[wildZone(d)];
const wolves=d=>journeyStage(d)%2===0;
const rollerX=(f,t)=>f.x+f.side*f.swing*Math.sin(f.phase+t*f.rate);
let journeySeed=1,journeyNext=0,journeyFlag=0;
function plantFlag(){
 features.push({kind:'personal',x:centerAt(journeyFlag),d:journeyFlag,r:0});
 features.sort((a,b)=>a.d-b.d);journeyFlag=0
}
const middleBend=stage=>stage<2?212:[204,212,220][((journeySeed>>>4)+stage*7)%3];
const journeySign=stage=>((journeySeed>>>(stage%24))&1)?1:-1;
function wildLine(d){
 const stage=journeyStage(d),z=d%sector,m=middleBend(stage);
 const phase=z<=m?(z-164)/(m-164):1+(z-m)/(260-m);
 return journeySign(stage)*6.8*Math.cos(phase*PI)*smooth(114,164,z)*smooth(310,260,z)
}
function nextBend(d){
 const z=d%sector;
 if(z<116||z>=260)return;
 return features.find(f=>f.kind==='bend'&&f.d>d&&f.d-d<=56)
}
function bendGuide(s,f,steer,dt){
 const left=f.d-s.d;
 if(s.arcLen>=1.6&&s.arcSide===f.side&&s.edge*f.side>.24&&abs(s.slip)<.14&&steer*f.side>.15)s.carveSeal=f.d;
 if(s.edge*f.side<.1||steer*f.side<.15)return;
 const wanted=clamp(Math.atan2(f.x-s.x,Math.max(7,left)),-.8,.8);
 s.yaw=approach(s.yaw,wanted,8,dt)
}

function extendJourney(d){
 if(journeyFlag&&journeyFlag<=d+600)plantFlag();
 if(journeyNext*sector>d+600)return;
 features=features.filter(f=>f.d>d-540);
 while(journeyNext*sector<=d+600){
  const stage=journeyNext++,base=stage*sector,zone=wildZone(base);
  let hash=(journeySeed+Math.imul(stage,2654435761))>>>0;
  const draw=()=>((hash=(Math.imul(hash,1664525)+1013904223)>>>0)/4294967296);
  const side=draw()<.5?-1:1;
  function place(at,kind,r,off=0,extra={}){
   const d=base+at,x=centerAt(d)+off;
   features.push({kind,r,d,x,off,side,...extra})
  }
  const item=(at,type,off,drop=false)=>place(at,'item',type==='wing'||type==='eagle'?2.8:2.25,off,{type,drop});
  function wing(at,lane){
   item(at,zone===5||!stage&&(journeySeed&2)?'eagle':'wing',lane);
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
  if(stage%6===5){
   place(15,'expedition',0,0,{typeID:expeditionType(Math.floor(stage/6))})
  }else if(zone===0||zone===5){
   wing(30,stage?side*3:0);obstacle(79,stage?'ball':'wall')
  }else if(zone===2){
   place(49,'jump',3.2,6,{big:true,height:2.6,len:15,chasm:13,branch:true});
   place(70,'arch',0,6)
  }else if(zone===3){
   for(let j=0;j<3;j++)place(32+32*j,'paw',2.5,(1-j)*side*4,{n:j});
   place(63,'tree',1,5,{trunks:[-6.2,5.3,8]})
  }else if(zone===4){
   for(let j=0;j<2;j++)place(51+j*53,'lake',6.4,side*(j?-3.1:3.1),{side:j?-side:side})
  }else{
   obstacle(42,'ball');item(70,'freeze',side*2.8,true);
   obstacle(100,stage>1?'pad':draw()<.6?'ball':'tree',-side)
  }
  for(let i=0;i<3;i++){
   const at=i===1?middleBend(stage):164+48*i,sign=journeySign(stage)*(i===1?-1:1);
   const span=i===0?48:i===1?at-164:260-middleBend(stage);
   place(at,'bend',Math.max(3.8,5.6-stage*.18),0,{side:sign,span})
  }
  if(stage%6===4)continue;
  if(stage%6===3){
   if(stage%12===3)obstacle(318,'fox');else obstacle(318,'hare');
   continue
  }
  if(stage%6===1){
   place(295,'fork',0);place(320,'split',1.82,6);continue
  }
  if(stage%6===0&&stage>0){
   obstacle(43,'ice',-side);
  }
  if(stage===0||stage%3===2&&draw()<.85||stage%5===4){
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
 if(type==='wing'||type==='eagle'){
  s.eagle=type==='eagle';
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
 s.retreat=s.hunt;s.exitAt=s.t;s.hunt='';s.escapes++;
 note(s,s.retreat==='wolf'?'甩开狼群':'雪崩已停','安全脱险',.95)
}
function pursuitTick(s,dt){
 const stage=journeyStage(s.d),z=s.d%sector;
 if(stage%6===5||stage%6===2)return;
 if(s.huntStage!==stage&&z>=(stage===0?0:36+(stage*17)%60)&&z<130){
  s.huntStage=stage;
  if(stage<2||stage%3!==2){
   s.hunt=wolves(s.d)?'wolf':'slide';s.gap=28;s.huntTime=stage?10.5:9;
   note(s,s.hunt==='wolf'?'狼群出没':'雪崩来袭',stage?'穿弯门拉开距离':'瞄准'+(supplyName[features.find(f=>f.kind==='item')?.type]||'飞行补给'),1.45)
  }
 }
 if(!s.hunt)return;
 s.huntTime-=dt;
 if(s.gap>=36||s.huntTime<=0||z>=258){endHunt(s);return}
 if(s.freeze<=0)s.gap-=(14.5+Math.min(5,stage*.45))*dt;
 if(s.gap<=0&&!s.safe&&!s.glide){
  const wolf=s.hunt==='wolf';s.hunt='';
  crash(s,wolf?'被狼群追上':'被雪崩卷入','用冲刺或飞翼拉开距离')
 }
}
function chaseTick(s,u,dt){
 if(rockTick(s,u,dt))return true;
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
  if(s.ringRun===3){s.triples++;s.boost=s.boostTotal=1.8;add(s,'三环全中',500,'落地喷射')}
  else note(s,'滑翔落地','穿环 '+s.ringRun+' / 3',.85)
 }
 return true
}
function slopeEvents(s,u,prev){
 s.lipLift=s.rampPitch=0;
 if(matchType==='adventure'){
  forkStep(s,prev);eventStep(s,prev);
  if(s.fall||s.finished)return;
 }
 for(const f of features){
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
     s.foxWins++;s.boost=s.boostTotal=1.7;add(s,'雪狐领跑',480,'追踪成功 · 加速')
    }else note(s,'狐迹 '+s.foxRun+' / 3','能量 +12',.7)
   }
   continue
  }
  if(f.kind==='split'&&prev<f.d&&s.d>=f.d){
   if(abs(dx)<f.r&&s.loft<1.1){
    s.goldPass++;s.boost=s.boostTotal=1.55;add(s,'黄金捷径',300,s.trial?'峡谷线':'雪币 +12')
   }else if(abs(abs(dx)-f.r)<.87&&s.loft<2.2)crash(s,'擦到金门','走宽线，或瞄准金门中央');
   continue
  }
  if(f.kind==='lake'&&s.d>=f.d&&s.d<f.d+7&&abs(dx)<f.r&&s.loft<.22&&!s.safe){
   crash(s,'冰面塌陷','在裂缝前换线或跳过去',f.side);return
  }
  if(f.kind==='bend'&&prev<f.d&&s.d>=f.d){
   if(abs(dx)>f.r||s.carveSeal!==f.d||s.air||s.foot){
    crash(s,abs(dx)>f.r?'冲出弯门':'换刃未完成','按住刃，顺箭头转向',f.side);return
   }
   s.bends++;s.gap=Math.min(60,s.gap+5);gain(s,18);
   add(s,'弧门 ×'+s.bends,200,s.hunt?'甩开 5 米':'能量 +18',.78);continue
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
   if(s.d>=f.d+f.chasm){s.clearLap=Math.floor(s.d/(6*sector));s.clears++;gain(s,30);add(s,'飞越断崖',450,'能量 +30')}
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
 ...(matchType==='adventure'?{eventWins:0,souvenirs:0,forestRuns:0,hearts:3,gap:28,foxRun:0,foxWins:0,goldPass:0,clears:0,bridge:0,hunt:'',huntTime:0,huntStage:-1,escapes:0,retreat:'',exitAt:-10,rockD:0,rockDone:0,wave:0,freeze:0,glide:0,rings:0,triples:0,ringRun:0,flights:0,bends:0,carveSeal:-1,supplies:0}:{}),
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
  s.branchClean=false;s.onTrain=0;s.knockAt=s.d;s.advice=advice;
  if(expedition(s.d))s.eventMiss=1;
  if(--s.hearts===0||s.trial){s.fails++;s.why=why;s.finished=true;bank(s);return}
  s.hunt='';s.freeze=s.glide=s.carveSeal=0;
  advice='剩余 '+s.hearts+' 颗心　·　'+advice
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
 if(matchType==='adventure'){
  extendJourney(s.d);
  if(s.trial&&s.d>=s.trial.end&&!s.fall){s.finished=true;bank(s);return}
 }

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
 s.ice=icy(s.x,s.d)||matchType==='adventure'&&!expedition(s.d)&&wildZone(s.d)===4&&s.d%sector<114;
 s.powder=matchType==='adventure'?!s.air&&wildPowder(s.d):course.zone>0&&!s.air&&features.some(f=>f.kind==='powder'&&abs(s.d-f.d)<=36&&abs(contact(s)-f.off)<f.r);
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
  s.yawSpin+=(s.rate+x*90*rad)*del;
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
     if(s.takeoff>.05){s.rampLands++;gain(s,15);if(racing&&!s.boost)s.pumpTime=.55;note(s,s.airName+(n?' '+abs(n)*180+'°':'')+(grab?' 抓板':'')+'落稳','能量 +15',.92);if(n||grab||s.somersault)styleRush(s,true,abs(n)*180)}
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
 let hard=edge&&engaged&&ax>.09;let desired=hard?go:0;
 const roll=hard&&s.edge*go<-.034;
 if(roll)s.rollOver=.26;
 s.turnLoad=approach(s.turnLoad,hard?clamp(abs(s.edge)*s.speed/14):0,roll?13:6.8,dt);
 const speedRatio=clamp(s.speed/7.2);
 if(hard&&ax>.45&&s.speed>3.33&&s.slip*x<0&&abs(s.slip)>18*rad)s.bank=sg(x);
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
 if(flowing)edgeCharge(s,carving?CHARGE.carve+(s.powder?10:0):CHARGE.glide,dt);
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
  if(matchType==='adventure'&&hard){
   const bend=nextBend(s.d);if(bend)bendGuide(s,bend,x,dt)
  }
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
 const flat=matchType!=='school'&&engaged&&!s.safe&&!brake&&!s.onBox&&!s.lipLift&&ax<.105&&abs(s.edge)<.1&&s.speed>17.6&&(pitch>.22||s.ice||s.tuck>.6);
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
 if(matchType==='adventure')s.gap=Math.min(60,s.gap+s.d-prev);
 if(matchType==='adventure'&&journeyStage(prev)!==journeyStage(s.d)){
  gain(s,25);note(s,journeyTitle(s.d),'能量 +25',1.2)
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
function shader(vertexShader,fragmentShader,vals={},options={}){return new T.ShaderMaterial({vertexShader,fragmentShader,uniforms:uniforms(vals),side:T.DoubleSide,...options})}
const sky=new T.Mesh(new T.SphereGeometry(410,52,29),shader(`
 varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,`
 varying vec3 ray;uniform sampler2D pano;uniform sampler2D vista;uniform float horizon;uniform float resort;uniform float canyon;
 void main(){vec3 dir=normalize(ray);float az=atan(dir.x,-dir.z)-.48;float alt=asin(dir.y)+.116;
 vec3 co=texture2D(pano,vec2(.5+az/6.283185,.39+alt*.82905)).rgb;
 co=mix(co,vec3(.012,.033,.091),smoothstep(.64,1.20,alt));
 float low=1.-smoothstep(-.16,.38,alt);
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
 if(canyon>.5){
  float valley=alt+.126+.032*sin(az*9.)+.008*sin(az*62.);
  float bank=smoothstep(-.23,.01,valley);
  vec3 haze=mix(vec3(.074,.164,.302),vec3(.273,.46,.7),bank);
  co=mix(haze,co,smoothstep(-.02,.11,valley));
 }
 if(horizon>0.){
  float yaw=az+.48;
  vec2 uv=vec2(.50+yaw*.29,.703+alt*.75);
  float fade=(1.-smoothstep(1.28,1.72,abs(yaw)))*(1.-smoothstep(.82,.995,uv.y))*smoothstep(.0,.26,uv.y);
  vec3 vistaRGB=texture2D(vista,uv).rgb;
  co=mix(co,vistaRGB*.84+vec3(.045,.088,.143),horizon*fade);
 }
 gl_FragColor=vec4(co,1.);}`,{pano:skyImg,vista:skyImg,horizon:0,resort:0,canyon:0},{depthWrite:false,side:T.BackSide}));
sky.renderOrder=-100;scene.add(sky);
let noiseBytes=new Uint8Array(1024*1024);for(let i=0;i<noiseBytes.length;i++)noiseBytes[i]=rand()*255;
const dust=new T.DataTexture(noiseBytes,1024,1024,T.RedFormat);dust.wrapS=dust.wrapT=T.RepeatWrapping;dust.magFilter=T.LinearFilter;dust.minFilter=T.LinearMipMapLinearFilter;dust.generateMipmaps=true;dust.needsUpdate=true;dust.anisotropy=4;
const groundVS=`
 attribute vec4 specs;varying vec3 wp;varying vec4 road;varying float dist;
 void main(){wp=position;road=specs;vec4 p=modelViewMatrix*vec4(position,1.);dist=-p.z;gl_Position=projectionMatrix*p;}`;
const groundFS=`
 varying vec3 wp;varying vec4 road;varying float dist;
 uniform vec3 frostA,frostB;uniform float theme,palette;uniform sampler2D grain;uniform vec3 rider;uniform vec3 shadowAxis;
 float noise2(vec2 p){return texture2D(grain,p/1024.).r-.5;}
 void main(){
 float x=wp.x,d=-wp.z,dx=x-road.x,ex=abs(dx)-road.y;
 float near=1.-smoothstep(7.,54.,dist);
 float off=mod(d+14.+(dx<0.?0.:14.),28.)-14.;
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
 gl_FragColor=vec4(c,1.);
 }`;
const snowMat=shader(groundVS,groundFS,{theme:0,palette:0,frostA:new V(),frostB:new V(),grain:dust,rider:new V(),shadowAxis:new V()});
const sceneryVS=`attribute vec3 tint; varying vec3 c;varying float dist;varying vec2 tc;
 void main(){c=tint;tc=uv;vec4 p=modelViewMatrix*vec4(position,1.);dist=-p.z;gl_Position=projectionMatrix*p;}`;
const fog=`vec3 mist(vec3 c,float d){return mix(c,vec3(.218,.401,.607),.68*smoothstep(10.,196.,d));}`;
const geoMat=shader(sceneryVS,`varying vec3 c;varying float dist;`+fog+`
 void main(){gl_FragColor=vec4(mist(c,dist),1.);}`);
function surface(tex,tree=false){
 return shader(sceneryVS,`varying vec3 c;varying float dist;varying vec2 tc;uniform sampler2D pic;`+fog+`
 void main(){vec4 tt=texture2D(pic,tc);if(tt.a<`+(tree?'.31':'.5')+`)discard;
 gl_FragColor=vec4(mist(c*tt.rgb,dist),1.);}`,{pic:tex})
}
const pineMat=surface(pineImg,true);
const netMat=shader(sceneryVS,`varying vec3 c;varying float dist;varying vec2 tc;`+fog+`
 void main(){
  vec2 k=abs(fract(tc*vec2(24.,9.))-.5);
  float a=max(smoothstep(.433,.499,k.x),smoothstep(.445,.5,k.y));
  gl_FragColor=vec4(mist(vec3(.043,.186,.281),dist),.34+.49*a*(1.-smoothstep(5.,32.,dist)));
 }`,{},{transparent:true,depthWrite:false});
const glowMat=shader(`attribute vec3 tint;attribute float scale;varying vec3 c;uniform float pixel;
 void main(){vec4 p=modelViewMatrix*vec4(position,1.);float d=-p.z;gl_Position=projectionMatrix*p;
 gl_PointSize=clamp(pixel*scale/max(1.,d),3.,260.);c=tint*(1.-smoothstep(80.,230.,d));}`,`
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
   b.q(a[i-1],a[i],c[i],c[i],dim(tone,w));
   b.q(a[i-1],c[i],c[i-1],c[i-1],dim(tone,w*.83))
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
     b.q(a[j-1],a[j],c[j],c[j],dim(hue,.78+.17*Math.sin(j+d)));
     b.q(a[j-1],c[j],c[j-1],c[j-1],dim(hue,.68+.19*Math.cos(d*.69)))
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

let horizonID=-1,viewVersion=0;
function changeHorizon(id){
 if(id===horizonID)return;
 const u=sky.material.uniforms,version=++viewVersion;
 horizonID=id;
 if(u.vista.value!==skyImg)u.vista.value.dispose();
 u.vista.value=skyImg;u.horizon.value=0;
 if(id<0)return;
 loader.load(atlasPhotos[id],tex=>{
  if(version!==viewVersion){tex.dispose();return}
  u.vista.value=tex;u.horizon.value=.88;drawNow=true
 },undefined,()=>{if(version===viewVersion)horizonID=-1})
}
function makeSection(from,to){
 let group=new T.Group(),main=new Batch(),trees=new Batch(),net=new Batch(),brand=new Batch(),ends=new Batch(),shops=new Batch();
 let lights=[],radiance=[],scl=[];const emit=(x,y,z,w,co)=>{lights.push(x,y,z);radiance.push(...co);scl.push(w)};
 let grid=new T.BufferGeometry(),pos=[],spec=[],idx=[];
 const wild=courseStyle==='adventure';
 const edges=(wild||course.ridge)?[-1,0,1]:[-110,-57,-26,-13,-6,-3,-1,0,1,3,6,13,26,57,110];
 for(let j=from;j<=to;j++){
  let ctr=centerAt(j),hw=halfAt(j),base=heightAt(j);
  const ravine=wild&&features.find(f=>f.chasm&&j>f.d&&j<=f.d+f.chasm);
  const event=wild&&expedition(j),river=event?.type===1&&event.p>=29&&event.p<=135;
  const drift=features.find(f=>f.kind==='powder'&&abs(f.d-j)<=36);
  for(let k=0;k<edges.length;k++){
    let u=edges[k],x=ctr+(Math.abs(u)>=1?sg(u)*(hw+(abs(u)-1)):0),y=base+smooth(1,6,abs(u))*(.86+.28*Math.sin(j*.19))+.037*Math.max(0,abs(u)-5);
    if(wild&&!u)x=river?-4.5:forking(j)?2:x;
    const voidBelow=ravine&&(!ravine.branch||k===2)||river&&event.p>29&&k===2;
    let a=pos.length/3,b=a-edges.length;
    pos.push(x,y,-j);spec.push(ctr,hw,drift?.off||0,wild&&wildZone(j)===4?-1:wild&&wildPowder(j)?hw:drift?drift.r*smooth(36,33,abs(drift.d-j)):0);
    if(k&&j>from&&!voidBelow)idx.push(b-1,a-1,a,b-1,a,b)
  }
 }
 attr(grid,'position',pos,3);attr(grid,'specs',spec,4);grid.setIndex(idx);group.add(new T.Mesh(grid,snowMat));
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
 if(courseStyle==='adventure'){
  sky.material.uniforms.resort.value=snowMat.uniforms.palette.value=[6,5,7,4,3,0][wildZone(d)];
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
function rebuild(whole=false){
 for(const ch of chunks)releaseSection(ch)
 wildlife.length=0;const bands=features.filter(f=>f.kind==='ice');
 for(const [i,key] of ['frostA','frostB'].entries())snowMat.uniforms[key].value.set(bands[i]?.d??-500,bands[i]?.off??0,0);
 sky.material.uniforms.canyon.value=course.ridge?1:0;
 chunks.length=0;sectionMap=mapID;sectionStart=-80;sectionSeed=11191+mapID*17;mint=col(course.tint||[0x68faff,0xffdc8a,0xff9729][mapID]);
 sky.material.uniforms.resort.value=snowMat.uniforms.palette.value=skiTheme(mapID);snowMat.uniforms.theme.value=mapID;
 if(courseStyle==='adventure'&&features.length)sectionStart=Math.max(-80,Math.floor(features[0].d/80)*80-80);
 buildThrough(whole&&Number.isFinite(TOTAL)?TOTAL+140:sectionStart+305)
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
  if(kind==='expedition'){expeditionArt(b,group,f,emit);continue}
  if(['personal','fork','arch'].includes(kind)){passArt(b,trees,f,emit);continue}
  if(['bend','wall','ring','rock','ball','paw','lake','split'].includes(kind)){wildArt(b,group,f,emit,trees)}else if(kind==='item'){
   if(f.drop||f.type==='eagle')airDelivery(group,f);
   const tint=f.type==='eagle'?gold:f.type==='wing'?cyan:f.type==='rush'?gold:col(0xaf92ff);
   const vertex=([u,v],front=0)=>[x+u,y+1.4+v,z+front];
   const diamond=[[0,1.19],[-1.04,0],[0,-1.19],[1.04,0]];
   b.q(...diamond.map(a=>vertex(a)),tint);
   b.q(...diamond.map(([u,v])=>vertex([u*.81,v*.81],.04)),ink);
   const shapes={
    wing:[[-.74,.43],[-.25,.31],[0,.04],[.25,.31],[.74,.43],[.48,.02],[.25,-.09],[.39,-.11],[0,-.52],[-.39,-.11],[-.25,-.09],[-.48,.02]],
    freeze:[[0,.69],[.44,.1],[.28,-.39],[0,-.62],[-.28,-.39],[-.44,.1]],
    rush:[[-.36,-.07],[.03,.62],[.35,.62],[.12,.14],[.4,.14],[-.23,-.62],[-.06,-.07]]
   };
   const glyph=shapes[f.type==='eagle'?'wing':f.type];
   glyph.forEach((pt,i)=>b.q(vertex([0,0],.08),vertex(pt,.08),vertex(glyph[(i+1)%glyph.length],.08),vertex([0,0],.08),tint));
   for(const side of [-1,1])emit(x+side*.98,y+1.4,z,2.1,tint)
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
 for(const entry of wildlife){
  const {f,root,feet,shade}=entry;
  if(abs(s.d-f.d)>134)continue;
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
   for(let i=0;i<abs(end-m);i+=1.65){
    const a=m+i*dir,h=(gate?1.58:4.92)+.54*Math.sin(i*4+d),t=a+dir*1.64;
    const tip=[a+dir*.22,y+h,z-.32],base=[a,y-.22,z],front=[t,y-.22,z],edge=[t,y+h*.55,z-.02];
    b.q(base,tip,edge,front,col(0x315977));b.q(base,tip,edge,edge,col(0x518ab2));
    b.q(tip,[t,y+h*.55+.24,z-.5],edge,tip,snowWhite);
    b.q(tip,[a,y+h*.91,z-1.4],[t,y+h*.55+.24,z-.5],edge,white);
    b.tube([a,y+.65,z+.11],[t,y+.65,z+.11],.17,tone)
   }
   b.box(m,y-.14,z,.2,4.05,.21,tone);
   const p=m+dir*.93;
   b.box(p,y+.88,z,1.84,2.78,.26,navy);
   b.box(p,y+3.53,z,1.86,.19,.28,tone);
   for(const a of [-1,1])for(const k of [-.36,.36]){
    const face=gate?side:-dir;
    b.tube([p+face*(k+.2),y+2.24,z+.19],[p+face*(k-.27),y+2.24+a*.62,z+.19],.21,tone)
   }
   emit(m,y+3.82,z,5.6,tone)
  }
  if(gate){
   for(let n=d-Math.floor((f.span-1)/3)*3;n<d;n+=3){
    const l=centerAt(n),m=centerAt(n+3);
    for(const k of [-1,1]){
     b.q(paint(l+k*.23,n),paint(l+k*.44,n),paint(m+k*.44,n+3),paint(m+k*.23,n+3),tone);
     if((d-n)%9===0)b.q(paint(l+k*1.6,n),paint(l+k*1.6,n+.65),paint(m,n+3),paint(m,n+2.35),navy)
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

let escapeRig;
function makeEscape(){
 const pack=[],wings=new T.Group(),snow=new T.Group();
 scene.add(wings,snow);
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
  const cloud=new Batch();
  for(let j=0;j<15;j++){
   const size=.84+1.52*Math.sin(j*.69)**2;
   oval(cloud,side*(3.4+1.44*j),.51+.57*Math.cos(j*4),1-j*1.06,size*1.36,size,size,0,dim(snowWhite,1+j%4*.054))
  }
  cloud.build(geoMat,snow)
 }
 return {pack,wings,snow}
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
  const lift=1-exit;
  snow.position.set(s.x,heightAt(s.d)+.16+Math.sin(s.t*6)*.24,-s.d+.37+s.gap*.021+9*exit);
  snow.rotation.y=.07*Math.sin(s.t*2);
  snow.scale.set((portrait?.54:1)*(.86+.011*s.gap+exit),lift*(1.58-s.gap*.024),1)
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

function wildBanks(b,trees,from,to,emit){
 for(let n=from;n<to;n+=20){
  const zone=wildZone(n),forest=zone===3,lake=zone===4;
  for(const side of [-1,1]){
   const edge=d=>centerAt(d)+side*halfAt(d);
   if(zone===2||zone===5){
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
    const pt=(k,h)=>[edge(k)+side*h,heightAt(k)+(lake?0:h*.24),-k];
    b.q(pt(n,0),pt(n+20,0),pt(n+20,95),pt(n,95),lake?col(0x6693be):col(0x88aace));
    for(let i=0;i<(lake?3:forest?17:9);i++){
     const d=n+20*rand(),x=edge(d)+side*((lake?38:0)+rand()**1.85*31),y=heightAt(d)-.69;
     const h=6+rand()*13+(forest?5:0),w=h*.22,k=Math.floor(rand()*4);
     for(const v of [-1,1]){
      trees.q([x-w,y,-d+w*v*.65],[x+w,y,-d-w*v*.65],[x+w,y+h,-d-w*v*.65],[x-w,y+h,-d+w*v*.65],dim(snowWhite,.68+.33*rand()),k*.25+.002,k*.25+.248)
     }
    }
   }
   if(n%60===0&&zone!==2&&zone!==5){
    const a=edge(n)+side*86,y=heightAt(n),top=[a,y+27+rand()*43,-n-24];
    for(let j=0;j<9;j++){
     const foot=k=>[a+side*(23*Math.sin(k*7)-12),y-15,-n-13*k+50];
     const low=foot(j),high=foot(j+1),snow=(p,k)=>p.map((v,i)=>mix(top[i],v,.32+.12*Math.cos(k*4)));
     const l=snow(low,j),r=snow(high,j+1);
     b.q(low,high,r,l,dim(steel,.68+.38*rand()));b.q(l,r,top,l,dim(snowWhite,.58+rand()*.43))
    }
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

rebuild();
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
 varying vec3 c;varying vec3 vpos;
 void main(){vec3 n=normalize(cross(dFdx(vpos),dFdy(vpos)));vec3 e=normalize(cameraPosition-vpos);
 float rim=pow(1.-abs(dot(n,e)),3.);
 vec3 z=c+vec3(.049,.091,.12)*rim*max(0.,dot(n,vec3(.31,.78,-.49)));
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
 gl_PointSize=clamp(pixel*diam/max(.28,-p.z),1.,60.);opacity=smoothstep(.0,.28,age)*(.26+.65*smoothstep(.04,.004,diam));}`,`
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
 let factor=s.fall?1.65:clamp((s.powder?.49:0)+abs(s.slip)*1.67+.16*abs(s.edge)+.22*s.rollOver+.47*s.landing+.22*abs(s.press),0,1.2),side=-sg(s.slip||s.edge||s.yaw||1);
 const dir=s.yaw+s.slip,x=s.x-.46*Math.sin(dir)+.1*sg(s.edge),d=s.d-.46*Math.cos(dir);
 if(!s.air&&!s.lipLift&&!ready&&s.speed>1.2){
  let width=.015+.12*abs(s.slip)+s.boostFX*.05;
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
 followHeading=mix(followHeading,heading,instant?1:1-Math.exp(-dt*4.4));
 let l=(ready?(screenMode==='fit'?(portrait?(kitTab?5.05:3.9):4.08):3.64):far?6.5:low?3.91:4.55)+s.speed*.026+.41*air+(portrait?1.1:0);
 let height=ready?1.19:low?.98:far?2.68:course.ridge?2.04:1.61;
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
  const e=expedition(s.d);
  changeHorizon(e?[1,5,10][e.type]:[11,8,2,7,5,10][wildZone(s.d)])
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
     [d,bends,air].every(n=>Number.isSafeInteger(n)&&n>=0&&n<=1e8)&&bends<=3*(1+Math.floor(d/sector))&&air<=d+1)
   return {name,d,bends,air}
 }catch{}
}
const prizeCodes=['board-4','ribbon-5','cover-3','board-7'];
function awardJourney(s){
 const won=s.souvenirs&~(save.stamps||0);
 save.stamps=(save.stamps||0)|s.souvenirs;
 save.owned??=[];
 prizeCodes.forEach((code,i)=>{if(won&(1<<i)&&!save.owned.includes(code))save.owned.push(code)});
 return won
}
function trainingRoute(s){
 const stop=s.knockAt??s.d,lap=Math.floor(stop/(6*sector)),z=stop%sector;
 const e=expedition(stop);
 if(e)return {start:expeditionAt(lap)-19,end:expeditionAt(lap)+165,seed:journeySeed,name:events[e.type]};
 if(forking(stop))return {start:lap*6*sector+624,end:lap*6*sector+818,seed:journeySeed,name:'山口岔路'};
 if(s.why.includes('落石'))return {start:stop-z+264,end:stop-z+344,seed:journeySeed,name:'落石刹停'};
 if(z>=140&&z<=264)return {start:stop-z+116,end:stop-z+265,seed:journeySeed,name:'连续换刃'};
 return {start:Math.max(0,stop-46),end:stop+22,seed:journeySeed,name:'险段重试'}
}
let adventureChoice={};

function flushSnow(){
 if(matchType==='adventure'&&typeof state!=='undefined'&&state.hearts!=null&&!state.trial&&state.week==null&&state.d>(save.bestAdventure||0)){
  save.bestAdventure=Math.floor(state.d);commit()
 }else if(unflushedTicks)commit()
}
function commit(){try{localStorage.setItem(STORE,JSON.stringify(save));unflushedTicks=0;stored=true}catch(e){stored=false}}
function objectives(s){
 let o=[s.pass,s.turns,({air:s.cleanAir||0,time:s.t,arc:Math.floor(s.bestArc),flip:s.flips,woods:s.woods,powder:Math.floor(s.powderLine),ramp:s.rampLands,box:s.boxes,rail:s.rails,spin:s.maxSpin,combo:s.butterAir,grab:s.grabs})[goalType(mapID)]];
 return o.map((a,i)=>({name:course.goals[i],done:i===2&&goalType(mapID)==='time'?s.finished&&a<=course.req[i]:a>=course.req[i],value:a,req:course.req[i]}))
}
let settled=null,lesson=0,lessonEnd=0,lessonPhase=0;
const lessons=[['减速','下拉方向杆直到停稳','按住 S 停稳'],['出发','向上推杆重新起滑','按住 W 重新起滑'],['走刃','按住刃，向一侧推过半程','按住 Shift + A 或 D 约 1 秒'],['换刃','按住刃，换到另一侧','保持 Shift，换到另一方向'],['平花','轻点「花」，转满半圈','按 K 完成板头压转'],['起跳','长按跳约半秒，松手后平稳落地','按住空格约半秒，松开直跳并落稳'],['冲刺','能量满 100 后点「冲」','能量满 100 后按 J 冲刺']];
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
  note(s,lessons[lesson][0]+'通过',lesson===lessons.length-1?'准备挑战首场竞速':'下一项 · '+lessons[lesson+1][0],1.25);
  lesson++;lessonPhase=counters[lesson]||0;lessonEnd=s.t;
  s.lessonsWon=(s.lessonsWon||0)+1;
  if(lesson===6&&s.energy<75)gain(s,75-s.energy);
  pulse(720,.16,.05,1020);if(lesson===lessons.length){s.finished=true;bank(s)}
 }
}
function settle(s,official=null){
 if(settled)return settled;
 if(matchType==='adventure'){
  if(s.trial)return settled={score:Math.floor(Math.min(s.d,s.trial.end)-s.trial.start),old:0,coins:0,xp:0};
  const score=Math.floor(s.d),old=s.previousBest??(save.bestAdventure||0),coins=Math.floor(score/100)*8+s.bends*2+s.triples*12+s.foxWins*15+s.clears*15+s.goldPass*12+s.eventWins*25;
  if(s.week!=null)weeklyEntry(s.week,{name:save.nick,d:score,bends:s.bends,air:s.cleanAir||0},true);
  else save.bestAdventure=Math.max(save.bestAdventure||0,old,score);
  const won=awardJourney(s);
  save.coins+=coins;save.runs++;
  commit();return settled={score,old,coins,won,xp:save.xp-runStartXP}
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
 if(matchType==='adventure')values.splice(1,2,['飞行穿环',s.rings],['雪狐领跑',s.foxWins],['飞越断崖',s.clears],['黄金捷径',s.goldPass],['山谷奇遇',s.eventWins],['穿过林场',s.forestRuns]);
 if(s.chases)values.push(['连门追击',s.chases]);
 if(s.jumps)values.push(['跳台落稳',s.rampLands+' / '+s.jumps]);
 if(s.contacts||s.savedHits)values.push(['滑手接触',s.contacts],['碰撞救回',s.savedHits]);
 if(matchType==='race'||matchType==='lan')values.push(['回弹连冲',s.links],['借风超越',s.windPasses+' / '+s.slings],['落地加速',s.pumps],['花式提速',s.styleCount]);
 return '<div class="finishMetrics">'+values.map(([n,v])=>'<div>'+n+'<b>'+safeName(v)+'</b></div>').join('')+'</div>'
}
function finishSolo(s){
 const story=matchType==='career',school=matchType==='school',z=settled;
 if(matchType==='adventure'){
  const trial=s.trial,weekly=s.week!=null,lesson=trial||trainingRoute(s);
  const won=z.won?prizeCodes.filter((_,i)=>z.won&(1<<i)).map(code=>getPiece(...code.split('-')).name).join(' / '):'';
  const complete=trial&&!s.why&&(!events.includes(trial.name)||s.eventWins);
  ui('finishCourse',trial?trial.name:journeyTitle(s.d));ui('resultLabel',trial?'专项练习':'冒险纪录');ui('finishMode',weekly?'每周挑战':'雪道冒险');
  ui('finishTitle',trial?(complete?'练习完成':'再试一次'):z.score>z.old?'刷新纪录':'本次冒险');ui('finishTime',z.score.toLocaleString('en-US')+' m');
  ui('finishDelta',trial?'不计纪录':(weekly?'本周 ':'最远 ')+Math.max(z.old,z.score)+' m');
  ui('finishLine',won?'获得　'+won:(s.why||(!complete?'未完成奇遇':'顺利滑出'))+'　·　'+strtime(s.t));
  $('finishPlace').innerHTML='<span class="finishWord">WILD<br>RUN</span>';
  $('resultView').innerHTML='<div class="finishGoals"><div><span>弧门 / 落稳</span><b>'+s.bends+' / '+(s.cleanAir||0)+'</b></div><div><span>山谷奇遇</span><b>'+s.eventWins+' 次</b></div><button id="retryPass">'+(trial?'返回奇遇练习':'练习 · '+lesson.name)+'　»</button></div>';
  $('retryPass').onclick=()=>{
   if(trial){leaveRun();openExpeditions();return}
   adventureChoice={trial:lesson};play(true)
  };
  return
 }
 const title=story?'生涯挑战':school?'新手课程':'自由滑行';
 let items,headline,delta;
 if(story){
  headline='挑战完成';delta=z.earned?'新获 '+z.earned+' 颗星':'本站 '+starCount(save.stars[mapID])+' / 3 星';
  items=z.goals.map(g=>[g.name,g.done?'★ 已达成':'☆ 未达成',g.done])
 }else if(school){
  headline=lesson===lessons.length?'课程通过':'继续练习';delta=lesson+' / '+lessons.length+' 项';
  items=[['已学动作',lesson+' 项'],['下一步',lessons[lesson]?.[0]||'首场竞速'],['技巧得分',z.score]]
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
 next.querySelector('span').textContent=room?(!complete?'等待结算':room.ranked?'返回联机竞技':isHost(room)?'回到房间':'等待房主返回'):matchType==='career'?(nextChapter()===null?'再战本关':'下一站'):matchType==='school'?(lesson===lessons.length?'首场竞速':'继续练习'):s.nextTrack!=null?'挑战新道':s.transfer!=null?'跨区接滑':'再滑一趟';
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
 {tab:'刻滑',title:'连续换刃',en:'CARVING',end:3.55,
  icon:'M8 28C30 22 1 13 23 4M15 28C37 22 8 13 30 4M3 8l5-4m-5 9 5-4',
  steps:[[0,'向左立刃，稳住约一秒','Shift + A','刃 + 左推'],[1.22,'保持立刃，向右换边','Shift + D','刃 + 右推'],[2.51,'松刃回中，出弯提速','松开双键','松刃 + 回中']],
  tip:'干净换刃 +20　1.18 秒内松刃回中可回弹',
  input:t=>({x:t<1.22?-1:t<2.51?1:0,edge:t<2.51})},
 {tab:'冲刺',title:'蓄能冲刺',en:'BOOST',end:3.9,
  icon:'M18 3 7 18h9l-3 11 13-17h-9zM3 9h5M2 13h3m18 8h5m-8 4h5',
  steps:[[0,'按住刃，持续蓄能','Shift','按住刃'],[.88,'带方向刻滑，加快蓄能','Shift + D','刃 + 右推'],[2,'攒满 100，回正冲刺','J','点冲']],
  tip:'直滑 +6/秒　刻滑 +18/秒　冲刺 2.35 秒',
  mobileTip:'刃 ↑ 冲　加速 2.35 秒，刹车中断',
  input:t=>({edge:t<1.91,x:t>=.88&&t<1.91?1:0,boost:t>=2&&t<2.05})},
 {tab:'控速',title:'搓雪刹停',en:'SPEED CONTROL',end:4.25,
  icon:'M3 20l24 4c1 0 2-1 2-2M5 16l22 4M4 8l9 5M14 5l5 8m5-5-1 6M2 25h8',
  steps:[[0,'松刃，向左搓雪','A','左推'],[.93,'横板减速，直到停稳','按住 S','下拉到底'],[2.94,'重新起滑，收身加速','W','向上推']],
  tip:'X + 方向键微调　冰面提前减速',
  mobileTip:'冰面提前减速，轻推方向杆',
  input:t=>({x:t<.93?-1:0,y:t<.93?0:t<2.94?1:-1})},
 {tab:'平花',title:'平花压转',en:'NOSE BUTTER',end:2.52,
  icon:'M6 23 23 7q5-4 6 1L12 25q-6 5-6-2ZM4 16a12 12 0 0 1 12-12m-4-3 4 3-4 4m16 9a12 12 0 0 1-12 11m4-4-4 4 4 3',
  steps:[[0,'压住板头约 0.35 秒','按住 V','按住板头'],[.4,'保持压力，向右旋转','V + D','向右拖动'],[1.56,'转满 180°，松手滑出','松开双键','松手']],
  tip:'K / L 一键正反压转　连按两次 360°',
  mobileTip:'点花 180°　连点 360°　接跳连招',
  input:t=>({load:t<1.56?.72:0,x:t>=.4&&t<1.56?1:0})},
 {tab:'起跳',title:'蓄力起跳',en:'OLLIE',end:2.85,
  icon:'M2 24q9 1 15-8v10H2m19 0h9M10 14 23 4m-8 0h8v8m-5 4 8-6',
  steps:[[0,'先压板尾，准备回弹','按住 B','按住板尾'],[.72,'松压后迅速蓄力','按住 Space','按住跳'],[1.4,'松开起跳，顺坡落地','松开 Space','松开跳']],
  tip:'松压后 0.22 秒内蓄力　板尾 Ollie · 板头 Nollie',
  input:t=>({load:t<.67?-.72:0,jump:t>=.72&&t<1.4})},
 {tab:'转体',title:'空中转体',en:'AIR SPIN 360',end:2.32,
  icon:'M6 12a12 8 0 1 0 5-3M5 6l1 6 6-1M16 3v11m-4-7 4-4 4 4M11 28h10',
  steps:[[0,'蓄满 0.6 秒，选转向','Space + C','按跳右拖到底'],[.87,'松开起跳，空中抓板','松空格 按G','松跳 按抓板'],[1.44,'提前松手，修正落角','A / D','左右微调']],
  tip:'Q/E 半圈　Z/C 一圈　大台 I / O 空翻　Shift + C + E 转三圈',
  mobileTip:'跳键横拖 180° / 360°　大台长拖转多圈，上下拖空翻',
  input:t=>({jump:t<.87,spin:t<.87?1:0,grab:t>=.87&&t<1.44})},
 {tab:'防摔',title:'化解卡刃',en:'EDGE RECOVERY',end:3.05,
  icon:'M16 3 4 7v8q0 9 12 14 12-5 12-14V7ZM10 15l4 5 8-9',
  steps:[[0,'先向左搓雪','A','左推'],[.82,'松刃回中，收住横滑','松开 A','回中'],[1.63,'横滑结束，再压右刃','Shift + D','刃 + 右推']],
  tip:'横滑时别反压刃，压板时别长按 F',
  mobileTip:'失衡警告 → 松刃、方向回中',
  input:t=>({x:t<.82?-1:t<1.63?0:1,edge:t>=1.63})},
 {tab:'镜头',title:'切换视角',en:'CAMERA',end:5.4,
  icon:'M3 10h6l3-5h8l3 5h6v16H3ZM21 17a5 5 0 1 1-10 0 5 5 0 1 1 10 0',
  steps:[[0,'跟随视角，观察板刃','默认','默认'],[1.8,'远景视角，预判旗门','Tab','点相机'],[3.6,'低机位，观察雪面','Tab','再点一次']],
  tip:'P 暂停　R 重滑　H 教学',
  mobileTip:'右上角切镜头或暂停　过门 +100 分',
  input:t=>({x:Math.sin(t*2.5)*.78,edge:true})},
 {tab:'跳台',title:'跳台转体',en:'KICKER 360',end:4.65,
  icon:'M2 24h6q9 0 13-13v13z M11 13Q17 1 28 9m-1-5 1 5-5 1',
  steps:[[0,'对准台面，直线接近','方向回中','松开方向杆'],[1.15,'按住到离台，自动起跳','空格 + C','按住跳向右拖'],[2.7,'松手，顺坡落地','松开双键','松开跳']],
  tip:'小跳台也能转体　Q / E 半圈　Z / C 一圈',
  mobileTip:'按住跳横拖，离台后松开　方向杆修角',
  input:t=>({jump:t>=1.15&&t<2.7,spin:t>=1.15&&t<2.7?1:0})},
 {tab:'空翻',title:'大跳台空翻',en:'BACKFLIP',end:5.05,
  icon:'M26 12a11 11 0 1 0 0 8m0-15v8h-8 M9 19l8-9m-4 10 6-3-2-5m4-5 2 1',
  steps:[[0,'对准大跳台正中','方向回中','松开方向杆'],[1.1,'蓄力，保持到离台','空格 + O','按跳向下拖'],[2.78,'松手，等雪板转正','松开双键','松开跳']],
  tip:'I 前翻　O 后翻　大跳台才有足够腾空时间',
  mobileTip:'向上拖跳键前翻，向下拖后翻　离台再松手',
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
 if(s.fall){p.skid=p.neutral=0;return}
 const landed=(s.cleanAir||0)>(p.lands||0);
 p.lands=s.cleanAir||0;
 if(p.index===6){
  if(!u.edge&&abs(s.slip)>.33&&s.low<.1){p.skid=sg(s.slip);p.neutral=0}
  if(p.skid&&!u.edge&&abs(u.x)<.15&&abs(s.slip)<.15)p.neutral=p.skid;
 }
 let passed=false;
 switch(p.index){
  case 0:passed=s.bonus>0;break;
  case 1:passed=s.boosts>0;break;
  case 2:passed=s.stop;break;
  case 3:passed=s.flips>(p.flips||0);p.flips=s.flips;break;
  case 4:passed=landed&&s.chargeType<0;break;
  case 5:passed=landed&&s.d-s.cleanAt<.3&&abs(s.yawSpin-s.spinStart)>1.5*PI;break;
  case 6:passed=p.neutral*s.edge<-.57&&abs(s.slip)<.14;break;
  case 7:passed=lens!==p.lens;break;
  case 8:passed=landed&&s.rampLands&&s.maxSpin>=180;break;
  case 9:passed=landed&&s.inversions>0;break
 }
 if(passed){
  practiceDrill=null;note(s,drills[p.index].title+'完成',p.index>=8?'准备下一次试跳':'继续自由滑行',1.9);pulse(720,.16,.05,1020)
 }
}
function practiceCue(s){
 const {index}=practiceDrill,drill=drills[index];
 const hints=[
  s.releaseTime>0?'松刃并回中，触发出弯回弹':s.arc?'保持立刃，换到另一侧':'向一侧立刃，稳住约一秒',
  s.energy===100?(touchUI?'点「冲」提速':'按 J 提速'):(touchUI?'按住「刃」蓄能　':'按住 Shift 蓄能　')+s.energy+' / 100',
  touchUI?'下拉方向杆直到停稳':'按住 S 直到停稳',
  touchUI?'点花半圈 · 连点一圈':'K / L 半圈 · 连按两次一圈',
  touchUI?'先压板尾，再长按跳，松手起跳':'先压 B，松开后立刻按住空格蓄力，松开起跳',
  touchUI?'按跳蓄满，向右拖到底再松手':'空格蓄满，按住 C 再松空格',
  touchUI?'搓雪后回中，再按刃换方向':'按 A 搓雪，松开回中，再按 Shift + D',
  touchUI?'点右上角相机切换镜头':'按 Tab 切换镜头',
  touchUI?'按住跳横拖，离台再松开':'按住空格 + C，离台再松开',
  touchUI?'按住跳下拖，离台再松开':'按住空格 + O，离台再松开'
 ];
 return drill.tab+'　·　'+hints[index]
}
const coach={index:0,time:0,rate:.5,playing:true,dirty:true,step:-1,clip:[],origin:'ready',touch:false};
function restoreLessonTrack(){
 const keep=coach.saved;if(!keep)return;
 ({mapID,course,TOTAL,starts,SECTIONS,gates,features,matchType,courseStyle,bigLesson}=keep);
 coach.saved=null;rebuild()
}
function showChapter(index){
 if(index>=8||coach.saved?.matchType==='adventure'||matchType==='adventure'){
  coach.saved??={mapID,course,TOTAL,starts,SECTIONS,gates,features,matchType,courseStyle,bigLesson};
  matchType=index>=8?'clinic':'free';bigLesson=index===9;setTrack(1);rebuild()
 }else restoreLessonTrack();
 const d=drills[index];
 coach.index=index;coach.time=0;coach.step=-1;coach.clip=demoClip(index);
 clearParticles();coach.dirty=true;
 ui('coachNumber',String(index+1).padStart(2,'0')+' / '+String(drills.length).padStart(2,'0'));ui('coachEn',d.en);ui('coachTitle',d.title);
 for(const [i,b] of Array.from($('coachTabs').children).entries())b.setAttribute('aria-pressed',String(i===index));
 setGuideDevice(coach.touch);
 setDemoPlaying(!matchMedia('(prefers-reduced-motion: reduce)').matches);
 if(!coach.playing)coach.time=d.steps[1][0]*.72
}
function setGuideDevice(touch){
 coach.touch=touch;coach.step=-1;coach.dirty=true;
 $('coachKeys').setAttribute('aria-pressed',String(!touch));$('coachTouch').setAttribute('aria-pressed',String(touch));
 const d=drills[coach.index];
 ui('coachNote',touch&&d.mobileTip||d.tip);
 $('coachSteps').innerHTML=d.steps.map(([,label,k,m],i)=>{
  const keys=(touch?m:k).split(' ').map(c=>['+','/'].includes(c)?c:'<kbd>'+c+'</kbd>').join(' ');
  return '<button><i>0'+(i+1)+'</i><span>'+label+'</span><strong>'+keys+'</strong></button>'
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
 coach.focus=document.activeElement;
 if(mode==='run')clearHeldTricks();
 clearKeys();hideOpponents();mode='help';heads();
 $('coachPractice').firstElementChild.textContent=coach.origin==='ready'?'去练习':'继续滑行';
 showChapter(coach.index);$('coachBack').focus({preventScroll:true})
}
function leaveGuide(practice=false){
 restoreLessonTrack();
 const origin=coach.origin;
 mode=origin;coach.clip=[];clearParticles();clearKeys();drawNow=true;prior=performance.now();
 followers.forEach((op,i)=>op.root.visible=coach.opponents[i]);
 if(practice&&origin==='ready'){
  if(coach.index>=8){bigLesson=coach.index===9;matchType='clinic';setMap(1);play();return}
  matchType='free';setMap(mapID);play(false,false,coach.index);return
 }
 if(practice&&origin==='pause'){resume();return}
 heads();
 if(coach.focus?.isConnected)coach.focus.focus({preventScroll:true})
}
function guideKey(e){
 if(e.metaKey||e.ctrlKey||e.altKey)return;
 if(e.target===$('coachSeek')&&e.code.startsWith('Arrow'))return;
 if(e.code==='Enter'&&e.target.tagName==='BUTTON')return;
 const actions={Escape:()=>leaveGuide(),KeyH:()=>leaveGuide(),KeyP:()=>leaveGuide(),
  ArrowLeft:()=>showChapter((coach.index+drills.length-1)%drills.length),
  ArrowRight:()=>showChapter((coach.index+1)%drills.length),
  Space:()=>setDemoPlaying(!coach.playing),Enter:()=>leaveGuide(true)};
 const fn=actions[e.code];if(fn){e.preventDefault();if(!e.repeat)fn()}
}
function initGuide(){
 $('coachTabs').innerHTML=drills.map(d=>'<button><svg aria-hidden="true" viewBox="0 0 32 32"><path d="'+d.icon+'"/></svg>'+d.tab+'</button>').join('');
 Array.from($('coachTabs').children).forEach((b,i)=>b.onclick=()=>showChapter(i));
 $('coachBack').onclick=()=>leaveGuide();$('coachPractice').onclick=()=>leaveGuide(true);
 $('coachKeys').onclick=()=>setGuideDevice(false);$('coachTouch').onclick=()=>setGuideDevice(true);
 $('coachPlay').onclick=()=>setDemoPlaying(!coach.playing);
 $('coachRate').onclick=()=>{coach.rate=coach.rate===.5?1:coach.rate===1?.25:.5;ui('coachRate',coach.rate+'×')};
 $('coachSeek').oninput=e=>{setDemoPlaying(false);seekDemo(+e.target.value/1000*drills[coach.index].end)}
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
 const fit=Math.min(1,(tall?1.64:.83)/(right-left),(tall?.52:1.08)/(top-bottom));
 p[0]*=fit;p[5]*=fit;
 p[8]=(tall?0:paused?-.35:.5)+(left+right)*.5*fit;
 const y=tall?.56:paused?.16:.17;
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
  Array.from($('coachSteps').children).forEach((b,i)=>b.setAttribute('aria-current',String(part===i)))
 }
 $('coachSeek').value=Math.round(time/d.end*1000);
 $('coachSeek').style.setProperty('--played',time/d.end*100+'%');
 const [value,unit]=guideReadout(s,index);ui('coachValue',value);ui('coachUnit',unit);
 const tall=innerWidth<=innerHeight*1.04,wideShot=index===7&&part===1,lowShot=index===7&&part===2;
 const distance=(index>=8?5.75:wideShot?5.9:index===7?3.9:index===4||index===5?4.05:3.84)*(tall?2:Math.max(1,1.65/cam.aspect));
 const heading=index===7?s.yaw*.48:((index===0?-.5:index===3?.88:.62)*leadSign+s.yaw*.65);
 const floor=heightAt(s.d),dy=floor-slopeAt(s.d)*distance*Math.cos(heading);
 cam.position.set(s.x-Math.sin(heading)*distance,dy+(index>=8?1.7:lowShot?.72:wideShot?2.55:1.11)+s.loft*.46,-s.d+Math.cos(heading)*distance);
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
 const ready=mode==='ready';
 if(ready)useHD();
 vis('hub',ready&&screenMode==='home');vis('boutique',ready&&screenMode==='shop');vis('fitting',ready&&screenMode==='fit');
 vis('prefs',ready&&screenMode!=='fit');vis('phone',ready&&canScan());vis('run',mode==='run');vis('race',mode==='run');vis('veil',mode==='pause');vis('academy',mode==='help');
 vis('finishScreen',mode==='finish'||mode==='netwait');
 document.body.classList.toggle('training',mode==='run'&&matchType==='school');
 document.body.classList.toggle('racing',mode==='run'&&isRace());vis('help',!(online()&&mode==='run'));vis('pause',mode==='run');$('pause').setAttribute('aria-label',online()?'退出比赛':'暂停');vis('view',mode==='run');vis('hud',mode==='run'||(ready&&screenMode!=='shop'));syncAudio();
}
let clip=[],clipHead=0,replayMode='pause',cursor=0,rolling=false,repaint=false,reviewRate=1;
const poseKeys='t d x yaw yawSpin slip edge speed jolt boostFX grab loft lipLift rampPitch low danger railBalance switchF tuck turnLoad rollOver press pivot stumble angle landing'.split(' ');
const poseFlags='air airtime spinStart takeoff stance fall fallDir fallSide charging foot onBox impact heat yieldAt yieldSide powder warning tactic why somersault flipAt gap hunt retreat exitAt glide eagle freeze rockD rockDone stop wave onTrain'.split(' ');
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
  const choice=adventureChoice,trial=choice.trial;
  choice.week=choice.weekly?snowWeek():null;
  choice.best=trial?0:choice.weekly?weeklyResults(choice.week).best?.d||0:save.bestAdventure||0;
  journeySeed=trial?trial.seed:choice.weekly?weekSeed(choice.week):Math.floor(Math.random()*4294967296);
  setTrack(1);
  if(trial){
   journeyNext=Math.max(0,journeyStage(trial.start)-1);features=[];extendJourney(trial.start)
  }
  journeyFlag=choice.best;
  if(journeyFlag&&journeyFlag<=600)plantFlag();
  rebuild();refreshCourseHUD()
 }
 practiceDrill=null;settled=null;runStartXP=save.xp;lesson=matchType==='school'?save.checkpoint:0;lessonEnd=0;lessonPhase=0;gatePenalty=0;ranking=1;rivals=[];hideOpponents();
 if(matchType==='race')makeRivals(++raceHeat,introRace);vis('charge',true);vis('gateCue',isRace());vis('rushFX',false);
 clip=[];clipHead=0;initAudio();clearKeys();state=setupCourse();
 if(matchType==='adventure'){
  const {trial,week,best}=adventureChoice;
  Object.assign(state,{trial,week,previousBest:best});
  if(trial){
   state.d=trial.start;state.x=trial.name==='山口岔路'?0:centerAt(state.d);state.speed=14;
   state.huntStage=journeyStage(state.d);note(state,trial.name,'练习　·　不计纪录',1.35)
  }
 }

 if(matchType==='clinic'||(matchType==='free'&&drillIndex!=null)){
  const index=matchType==='clinic'?(bigLesson?9:8):drillIndex;
  state.practiceIndex=index;practiceDrill={index,lens};
  if(matchType==='clinic'){
   state.speed=14;note(state,drills[index].title,practiceCue(state),2.15)
  }else{
   const [,,key,mobile]=drills[index].steps[0];
   note(state,drills[index].title+'练习',touchUI?mobile:key,2.4)
  }
 }
 if(matchType==='school'){
  if(lesson===1){state.speed=0;state.stop=true}
  if(lesson===6)gain(state,75);
  if(lesson)note(state,'接上次进度',lessons[lesson][0],1.2)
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
 if(mode==='help'){guideKey(e);return}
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
function coachHUD(s,u){
 const phase=Math.min(lesson,lessons.length-1);
 const card=$('lessonCard');
 if(card.dataset.index!==String(phase)){
  card.dataset.index=phase;
  ui('skillName',lessons[phase][0]);ui('skillCount','0'+(phase+1)+' / 07');
  card.style.setProperty('--learn',((phase+1)/7)*100+'%')
 }
 const keys=s.stop||phase<2?'pad':phase<4?'pad edge':phase===4?'butter':phase===5?'jump':s.energy===100?'charge':'edge';
 if(card.dataset.controls!==keys){
  card.dataset.controls=keys;
  for(const id of ['pad','edge','load','jump','charge','butter'])$(id).classList.toggle('lessonKey',keys.includes(id))
 }
 if(touchUI){
  const dir=s.stop?'↑':phase===0?'↓':phase===1?'↑':phase===2?'↔':phase===3?(s.lastArc>0?'←':'→'):'';
  if($('pad').dataset.cue!==dir)$('pad').dataset.cue=dir
 }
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
 const bend=nextBend(s.d);
 if(bend){
  const dir=bend.side<0?'← 左':'右 →',key=touchUI?'按住刃':bend.side<0?'Shift + A':'Shift + D';
  return (s.carveSeal===bend.d?'✓ 保持':key)+'　'+dir+'　'+Math.ceil(bend.d-s.d)+' m'
 }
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
 const record=s.previousBest-Math.floor(s.d);
 const e=expedition(s.d),zone=e?events[e.type]:forking(s.d)?s.branch==='high'?'峡谷飞越':'林场穿行':journeyNames[wildZone(s.d)];
 const name=s.previousBest&&record<=55&&record>=-22?(record<0?'超出纪录 '+(-record)+' m':'距纪录 '+record+' m'):zone;
 if(!$('huntLife'))bar.innerHTML='<b id="huntLife"></b><span id="wildName"></span><i id="pursuit"></i>';
 ui('huntLife','♥'.repeat(s.hearts)+'♡'.repeat(3-s.hearts));
 ui('wildName',s.rockD?(s.wave?'落石封路':'道路已开'):s.freeze?'冰封 '+s.freeze.toFixed(1)+' s':s.hunt==='wolf'?'狼群追击':s.hunt?'雪崩来袭':name);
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
 ui('remaining',(s.trial?Math.max(0,Math.ceil(s.trial.end-s.d)):adventure?Math.floor(s.d):clinic?Math.max(0,Math.ceil(36-s.d)):remainingMetres(s.d)).toLocaleString('en-US')+' m');
 ui('stage',s.trial?'练习':adventure?(s.week!=null?'周赛 ':'')+'第 '+(journeyStage(s.d)+1)+' 关':SECTIONS[s.section]);
 $('progress').style.width=(s.trial?clamp((s.d-s.trial.start)/(s.trial.end-s.trial.start))*100:adventure?s.d%sector/sector*100:clinic?Math.min(100,s.d/96*100):mileage(s.d)/survey().length*100)+'%';
 ui('score',(isRace()&&s.streak?'连门 ×'+s.streak+'　':'')+(s.points+s.chain).toLocaleString('en-US'));ui('gateLabel',adventure?'弧门':clinic?'落稳':'旗门');ui('gate',adventure?s.bends:clinic?s.rampLands:s.pass+' / '+(gates.length-gateOffset));ui('switches',s.turns);
 ui('edgeRead',s.fall?'失衡':s.air?'腾空':s.ice?'冰面':abs(s.edge)<.12?(s.stance%2?'反脚':'平板'):(s.edge*leadSign*(s.stance%2?-1:1)<0?'前刃 ':'后刃 ')+Math.round(abs(s.edge)*63)+'°');ui('move',s.fall?'恢复中':s.tactic);
 let danger=s.fall||s.impact||s.warning||s.delay||(s.air&&abs(s.angle)>35);
 vis('panic',danger&&(!s.air||s.impact||s.warning));vis('call',s.tipT>0&&!danger&&!s.air);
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
 if(matchType==='school')coachHUD(s,u);
 if(matchType==='school'&&lesson<lessons.length&&!danger&&!gauge){
  let tip=lessons[lesson][touchUI?1:2];
  if(lesson===3)tip=s.arc===0?(touchUI?'先按刃向一侧推过半程':'Shift + A 或 D，先刻一个弯'):
   (touchUI?'按住刃　推向':'保持 Shift　按 ')+(s.lastArc>0?(touchUI?'← 左侧':'A'):(touchUI?'右侧 →':'D'));
  if((lesson===2||lesson===3)&&u.edge&&abs(u.x)>.1&&abs(u.x)<.46)tip=touchUI?'再向外推一点':'加大转向';
  if(lesson===6&&s.energy<100)tip=(touchUI?'按住「刃」蓄能　':'按住 Shift 蓄能　')+s.energy+' / 100';
  if(s.stop&&lesson!==1)tip=touchUI?'上推方向杆重新起滑':'按 W 重新起滑';
  txt=tip;
 }else if(flowHint&&(s.releaseTime>0||s.energy===100||isRace()))txt=flowHint;
 const duel=isRace(),story=matchType==='career';vis('objective',duel||story||adventure);
 if(adventure){
  escapeHUD(s);txt=s.stop&&!s.rockD?(touchUI?'上推起滑':'按 W 起滑'):s.powder&&!gauge&&!danger?'粉雪　·　走刃蓄能':'';
  if(!s.glide&&s.charging&&!s.air&&escapeCue(s))ui('gText',escapeCue(s))
 }
 if(duel){ui('objective',liveRaceText());drawPlaces();txt=flowHint}
 if(story)ui('objective',objectives(s).map((a,i)=>a.done?'★ '+['旗门','换刃',challengeLabels[goalType(mapID)]][i]:i===2&&goalType(mapID)==='time'?'剩余 '+Math.max(0,Math.ceil(a.req-a.value))+'s':['门','换刃',challengeLabels[goalType(mapID)]][i]+' '+a.value+'/'+a.req).join('　'));
 if(practiceDrill&&!danger&&!gauge)txt=practiceCue(s);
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
 vis('hint',!!txt);if(txt)ui('hint',txt);
 const chaseHint=s.chaseWindow>0&&!danger&&!gauge&&!(s.linkTime>0&&s.energy===100);
 $('hint').classList.toggle('chasing',chaseHint);
 if(chaseHint)$('hint').style.setProperty('--chase',100*s.chaseWindow/2.6+'%');
 if(touchUI){
  $('knob').style.transform='translate('+(-50+u.x*82)+'%,'+(-50+u.y*82)+'%)';
  $('edge').classList.toggle('on',u.edge);$('load').classList.toggle('on',!!(u.load||u.grab));$('jump').classList.toggle('on',u.jump);
  $('load').classList.toggle('inAir',!!s.air);
  $('lh').classList.toggle('held',s.air?u.grab:s.foot>0);
  $('lt').classList.toggle('held',!s.air&&s.foot<0);
  ui('lh',s.air?'抓板':'↑ 板头');vis('lt',!s.air)
 }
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
 if(!lost&&(mode==='ready'||mode==='run'||drawNow)){
  clockT+=dt;let u=input(),s=state;
  if(mode==='run'){
   if(online())acc=netDelta(now,s);else acc+=dt;let falls=s.fails,wasImpact=s.impact,saves=s.savedHits,oldRush=s.boosts,lastEnergy=s.energy,oldMoves=s.slings+s.links+s.pumps+s.chases,comb=s.combo,passed=s.pass,wasAir=s.air;
   const hunt=s.hunt,rings=s.rings,rock=s.rockD,wave=s.wave;
   const beforeTicks=s.snowTicks,beforeMeters=s.snowMeters;
   while(acc>=DT&&!s.finished){if(online())queueInput(s,u);stepRace(s,u);if(practiceDrill)checkPractice(s,u);rushTap=false;u.boost=false;trickTap=u.trick=0;trainingStep(s);remember(s);acc-=DT}
   if(matchType==='clinic'&&((s.d>96&&!s.air)||s.t>9||s.fall&&s.fall<.5)){
    const missed=!!practiceDrill;play(true);
    if(missed)note(state,'再试一次',practiceCue(state),1.7);
    requestAnimationFrame(frame);return
   }
   if(!online()&&matchType!=='clinic'&&!s.trial)logSnow(s.snowTicks-beforeTicks,s.snowMeters-beforeMeters);
   if(s.fails!==falls)pulse(137,.41,.21,39);else if(s.impact&&!wasImpact)pulse(198,.19,.12,62);else if(s.savedHits>saves)pulse(386,.13,.05,710);else if(s.pass>passed)pulse(900,.19,.056,1340);else if(s.combo>comb)pulse(610,.12,.035,844);
   if(s.slings+s.links+s.pumps+s.chases>oldMoves){pulse(292,.27,.077,1170);pulse(112,.43,.083,432)}
   else if(s.boosts>oldRush)pulse(126,.55,.105,820);else if(s.energy===100&&lastEnergy<100)pulse(670,.22,.053,1350);
   if(matchType==='adventure'){
    if(s.previousBest&&!s.rang&&s.d>s.previousBest){s.rang=true;pulse(940,.24,.055,1480);pulse(1880,.32,.03,1780)}
    if(!hunt&&s.hunt){if(s.hunt==='wolf'){pulse(352,1.32,.051,640);pulse(378,1.1,.033,601)}else pulse(114,2.6,.17,39)}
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
  if(s.finished&&mode==='run'&&!online()){pulse(540,.5,.12,1080);settle(s);overlay('finish')}
 }
 requestAnimationFrame(frame)
}
window.addEventListener('resize',()=>{touchUI=smallDevice||innerWidth<=670;document.body.classList.toggle('touch',touchUI);vis('touch',touchUI);drawNow=true;repaint=true});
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
function raceHUD(s,danger,gauge,u){
 const next=gates[s.checked],d=next?next.d-s.d:TOTAL-s.d,hasGold=next?.gold!=null,outer=next?.carve!=null;
 let arrow=x=>Math.abs(x-s.x)<1.9?'↑':x<s.x?'↖':'↗';
 const reason=boostBlock(s,u),can=!reason;
 $('charge').style.setProperty('--fill',(s.boost?s.boost/s.boostTotal:(s.energy+s.energyRemainder)/100)*360+'deg');
 $('charge').classList.toggle('ready',can);$('charge').classList.toggle('flying',!!s.boost);
 $('charge').classList.toggle('filling',s.flowRate>0);
 const link=can&&s.linkTime>0;
 $('charge').classList.toggle('linked',link);
 $('charge').style.setProperty('--link',s.linkTime/.65*360+'deg');
 ui('spark',s.boost?s.boost.toFixed(1):link?'连冲':can?'冲':s.energy);
 ui('boostName',s.boost?(s.boostLinked?'连冲中':'冲刺中'):link?'+0.45 s':can?(touchUI?'点击':'J 冲刺'):s.flowRate?'+'+s.flowRate+'/秒':reason==='蓄能'?'冲刺蓄能':reason);
 if(touchUI)ui('edgeTip',can?'↑ 上滑冲刺':s.boost?'转向减速':'按住蓄能');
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

const musicTracks={"summit": "static/summit.mp3?v=a17bcb938ba162", "descent": "static/descent.mp3?v=b513fd4f8d4dab"};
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
 const level=countdown?0:save.music/10*(riding?.5:mode==='help'?.22:.42)*(1-.65*focus);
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
 ui('pauseMap',adventure?journeyNames[wildZone(s.d)]:course.name);ui('pauseSegment',adventure?'第 '+(journeyStage(s.d)+1)+' 关':SECTIONS[s.section]);
 $('pauseFill').style.width=(adventure?s.d%sector/sector*100:clinic?Math.min(100,s.d/96*100):mileage(s.d)/survey().length*100)+'%';
 all('.pauseTrack i',(b,i)=>b.style.left=(adventure||clinic?(i+1)*25:mileage(starts[i+1])/survey().length*100)+'%');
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
function openExpeditions(weekly=false){
 const dlg=$('journeyDesk'),w=snowWeek(),board=weeklyResults(w);
 const visitor=readChallenge(location.hash,w),canAdd=visitor&&!board.guests.some(g=>g.name===visitor.name&&byAdventure(g,visitor)<=0);
 const ranks=[...(board.best?[{...board.best,me:true}]:[]),...board.guests].sort(byAdventure);
 const date=new Date(w*604800000+4*86400000),period=(date.getUTCMonth()+1)+'月'+date.getUTCDate()+'日 起';
 const mark=(i)=>save.stamps&(1<<i)?'✦ '+getPiece(...prizeCodes[i].split('-')).name:'◇ '+getPiece(...prizeCodes[i].split('-')).name;
 dlg.dataset.week=weekly?'on':'off';
 dlg.innerHTML='<button id="trekBack" aria-label="返回雪道冒险">‹　雪道冒险</button>'+
 '<div id="trekTabs"><button aria-pressed="'+!weekly+'">奇遇练习</button><button aria-pressed="'+weekly+'">每周挑战</button></div>'+
 (weekly?'<div id="weekTrack"><div><em>WEEK　'+period+'</em><h2>本周同线</h2><p>周一更新　·　距离 / 弧门 / 落稳</p>'+
 (canAdd?'<button id="acceptRival">加入好友　'+safeName(visitor.name)+'　'+visitor.d+' m</button>':'')+
 '<button id="weekPlay">开始挑战　»</button></div><div><h3>好友榜　<small>本机 · 分享链接比成绩</small></h3>'+
 '<div class="weekRanks">'+(ranks.map((v,i)=>'<p class="'+(v.me?'own':'')+'"><i>'+(i+1)+'</i><b>'+safeName(v.name)+(v.me?' · 我':'')+'</b><strong>'+v.d+' m</strong><span>'+v.bends+' / '+v.air+'</span></p>').join('')||'<p>完成本周首滑，留下成绩</p>')+'</div>'+
 (board.best?'<button id="shareBest">复制我的挑战链接　↗</button>':'')+'</div></div>':
 '<div id="trekGrid">'+[3,0,1,2].map((i,k)=>'<button data-trial="'+i+'" style="--plate:url('+atlasPhotos[[2,1,5,10][k]]+')"><small>0'+(k+1)+'　/　'+mark(i)+'</small><b>'+[...events,'山口岔路'][i]+'</b><span>'+['选线过山口','登车连跳','踏冰过河','循烟接应'][k]+'　»</span></button>').join('')+'</div><p class="stampNote">练习不计成绩　·　在正式冒险中收集纪念章，领取装备</p>');
 if(!dlg.open)dlg.showModal();
 $('trekBack').onclick=()=>dlg.close();
 all('#trekTabs button',(b,i)=>b.onclick=()=>openExpeditions(!!i));
 all('#trekGrid button',b=>b.onclick=()=>{
  const i=+b.dataset.trial;
  dlg.close();startAdventure({trial:i===3?{start:624,end:818,seed:7,name:'山口岔路'}:{start:expeditionAt(0)-19,end:expeditionAt(0)+165,seed:i,name:events[i]}})
 });
 if(!weekly)return;
 $('weekPlay').onclick=()=>{dlg.close();startAdventure({weekly:true})};
 if(canAdd)$('acceptRival').onclick=()=>{weeklyEntry(w,visitor);commit();openExpeditions(true)};
 if(board.best)$('shareBest').onclick=async()=>{
  const url=weeklyLink(w,board.best);
  try{await navigator.clipboard.writeText(url);ui('shareBest','已复制　✓')}
  catch{
   const field=document.createElement('input');field.readOnly=true;field.value=url;
   $('shareBest').replaceWith(field);field.select()
  }
 }
}
const soloArt=[["static/solo-sprint.webp?v=b824ae2709db24", "data:image/webp;base64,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"], ["static/solo-story.webp?v=9c01e2005dfe10", "data:image/webp;base64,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"], ["static/solo-wild.webp?v=5720d172ce5c80", "data:image/webp;base64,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"]];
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
  ['hubAdventure','雪道冒险','ENDLESS','peaks',best?'最远纪录　'+best.toLocaleString('en-US')+' m':'3 颗心　/　穿越六大雪域','开始冒险',()=>startAdventure()]
 ];
 const images=soloArt.map(layers=>layers.map(src=>'url('+src+')').join(','));
 const arrow=menuArrow;
 panel('单机模式',
  '<div id="soloScene">'+options.map((o,i)=>'<div class="sceneFrame" style="background-image:'+images[i]+'"></div>').join('')+
  '<div class="sceneShade"></div><div class="snowDust"></div>'+
  '<button id="soloBack" aria-label="返回主大厅">'+arrow+'单机模式</button>'+
  raceEntry('soloRules')+
  '<div id="journeyLinks"><button id="trekTrain">奇遇练习</button><button id="trekWeek">每周挑战'+(readChallenge(location.hash,snowWeek())?' •':'')+'</button></div>'+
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
 $('trekTrain').onclick=()=>openExpeditions();
 $('trekWeek').onclick=()=>openExpeditions(true);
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
  closeTrails();soloIndex=2;menuSolo();openExpeditions(true);return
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
