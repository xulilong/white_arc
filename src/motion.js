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
// Permanent course IDs are also used by saves, race snapshots and the atlas.
const ranges=['主峰','林海','野雪','公园'];
const chapters=[
 // name, unlock, length, drop, sky, signature, feature order, challenge, requirement, story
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
// Permanent IDs follow the cable network, four sectors in each valley.
// Each line is authored from top to bottom. Upper case means rider's left.
const valleys=['月港','霜河','天际','焰城'];
const satellites=[
 // sector, terrain family, palette, width, centreline wavelength, transit, stations, eight descents, eight lines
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
// Eight short scenes per lift. Riders can collect the three goals over separate runs.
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
// Presentation and coaching only. Equipment never changes the discipline physics.
let alpineMode=false;
let mapID=0,course=MAPS[0],TOTAL=0,SECTIONS=[],starts=[],gates=[],boardID=0,matchType='free',selectedSuit=0;
const part=d=>d<starts[1]?0:d<starts[2]?1:d<starts[3]?2:3;
// Mountain traverses. The same profile drives geometry, gravity, surveys and race hosts.
// ID, exposed side, minimum width, main bend amplitude and wavelength, phase.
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
// Sample the same world-space centreline used to render the snow. d is the
// longitudinal coordinate, not the length travelled along a winding descent.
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
// World-space features. All room clients and the host build the same lines.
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
// Natural ice leaves two packed shoulders. Only the river crossing has
// a single (left) bank. Use these same boundaries for snow, hints and grip.
function naturalIce(d){
 if(matchType!=='adventure'||d<0||quietSlope(d)||expedition(d))return 0;
 const i=journeyStage(d),z=d-legStart(i),shape=stretch(i);
 if(shape.story===8)return z>=56&&z<181?2:0;
 if(shape.pass||z>=114)return 0;
 const k=trailLand(d);
 return k===4||k===10||d>=1440&&shape.storm===5&&z>=34&&z<110?1:0
}
const iceShoulder=.62;
function onGlaze(x,d){
 const type=naturalIce(d);
 return type===2?x-centerAt(d)>-5:type===1&&abs(x-centerAt(d))<halfAt(d)*iceShoulder
}
function iceAdvice(s,touch){
 if(s.stop||s.air||s.fall||s.rockD||matchType==='school'||matchType==='clinic')return '';
 // Red fractures require a line change. Never suggest riding through them
 // or point at a packed bank that lies beyond the opposite side of a hole.
 const look=clamp(s.speed*2.8,36,74),x=s.x,d=s.d;
 const gap=features.find(f=>f.kind==='lake'&&f.d>=d-7&&f.d<d+look);
 if(gap){
  const clear=abs(x-gap.x)>gap.r+.55;
  const side=gap.x>centerAt(gap.d)?'← 左绕':'右绕 →';
  return '红色冰裂　'+Math.max(0,Math.ceil(gap.d-d))+' m　'+(clear?'保持路线':side)
 }
 if(s.ice)return touch?'蓝冰　·　轻推转向，下拉减速':'蓝冰　·　轻转，按 S 减速';
 const patch=features.find(f=>f.kind==='ice'&&f.d+f.len/2>d&&f.d-f.len/2<d+look);
 let start=patch?patch.d-patch.len/2:Infinity;
 const natural=matchType==='adventure';
 let off=patch?.off||0,r=patch?.r||4.85,river=false;
 if(natural){
  const stage=journeyStage(d);
  for(let i=stage;i<=stage+1;i++){
   const a=legStart(i),profile=stretch(i),k=trailLand(a);
   const n=profile.story===8?a+56:k===4||k===10?a:profile.storm===5?a+34:Infinity;
   if(n>d+look||n>=start)continue;
   const type=naturalIce(Math.max(d,n));
   if(!type||journeyStage(Math.max(d,n))!==i)continue;
   start=n;river=type===2;off=0;r=halfAt(Math.max(d,n))*iceShoulder
  }
 }else if(mapID===0&&d<1170&&870<start){start=870;off=0;r=4.85}
 if(start>d+look)return '';
 const u=x-centerAt(Math.max(start,d))-off;
 if(river?u< -5.2:abs(u)>r+.3)return '压雪带　·　保持路线';
 const dir=river||u< -1.1||abs(u)<=1.1&&off>0?'← 左侧走雪':'右侧走雪 →';
 return '蓝冰　'+Math.max(1,Math.ceil(start-d))+' m　'+dir
}
function rampRise(f,d,x){
 return f.height*clamp(1+(d-f.d)/f.len)**1.75*smooth(f.r+.7,f.r-.2,abs(x-f.x))
}
// One end-over-end rotation around the centre of mass, with a brief extension on each end.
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
  // Lip tangent and pop determine takeoff velocity. Solve the intersection
  // with the downslope and refine it for the actual landing pitch.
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
  // Only the rider closing the gap can take a heavy hit. A rider ahead
  // cannot be knocked down from behind, even by a boosted attacker.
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
// The first two views of each run are landmarks. After that, shuffle the
// remaining four without replacement. Coordinates stay local to the piste,
// but each turn carries its own descent, snow, skyline and encounter seed.
const itinerariesByName=[
 {name:'白桦灯谷',land:[9,6,4,10,3,0],next:[2,3]},
 {name:'蓝冰天脊',land:[8,11,5,7,2,1],next:[4,5]},
 {name:'渔火冰港',land:[10,4,6,9,0,3],next:[0,3]},
 {name:'雾杉深谷',land:[3,9,0,6,4,10],next:[2,0]},
 {name:'风蚀雪丘',land:[7,1,2,8,11,5],next:[1,5]},
 {name:'云海悬道',land:[11,5,8,1,7,2],next:[4,1]},
 {name:'极光秘境',land:[0,2,9,10,8,7],next:[2,5]}
];
// The first choice keys the story decks. Each later fork contains its own
// absolute origin, drop and chained seed. Keep 48 recent forks so even a
// 50 km reverse seek can reconstruct its 64-leg chime history.
const trailHistory=[],roadWindow=48;
function rememberRoad(road){
 trailHistory.push(road);
 if(trailHistory.length>roadWindow+1)trailHistory.splice(1,trailHistory.length-roadWindow-1)
}
let villageHistory=[],trailStories;
let terrainDirtyFrom=Infinity;
function routeAt(d){
 let lo=0,hi=trailHistory.length;
 while(lo<hi){
  const mid=(lo+hi)>>1;
  if(trailHistory[mid].at<=d)lo=mid+1;else hi=mid
 }
 return trailHistory[lo-1]
}
function trailLand(d){
 const branch=routeAt(d),i=journeyStage(Math.max(0,d));
 if(!branch)return i===1?7:wildZone(d);
 return branch.land[(i-branch.stage)%6]
}
// Scenery blends at the actual lip as well as at the regular terrain seams.
function scenerySeam(d){
 const seam=trailSeam(d),lip=routeAt(d+110)?.at;
 return lip!=null&&abs(lip-d)<abs(seam-d)?lip:seam
}
// Physics uses metres across a piste (s.x). Each junction has its own
// origin in the mountain. Keep both roads in view while the rider chooses,
// then carry the chosen road's new easting into every subsequent valley.
const forkRun=124, forkSpan=38, forkLanes={low:-1,high:1,secret:-2};
function forkFan(z){
 // Split early enough to see the island before the decision, then straighten
 // for the landing. The derivative is zero at both ends.
 return forkSpan*smooth(0,forkRun,z-forkChoice)
}
function mountainX(d){
 const path=routeAt(d+forkRun);
 if(!path)return 0;
 return path.origin+forkLanes[path.lane]*forkFan(d-path.at+forkChoice+forkRun)
}
function routeDrop(path,d){
 const run=Math.max(0,d-path.at);
 // A different sustained grade, with a gentle vertical transition at the lip.
 return path.base+path.drop*smooth(0,300,run)+path.grade*(run>70?run-35:run*run/140)
}
function trailOptions(d){
 const prior=routeAt(d);
 if(!prior)return [0,1];
 if(d<4320)return itinerariesByName[prior.id].next;
 // Escape the old closed loops of three related runs. Always offer a
 // wooded/lakeside line and an exposed alpine line, neither the last ride.
 const pair=[[0,2,3],[1,4,5]];
 return pair.map((ids,i)=>{
  const options=ids.filter(id=>id!==prior.id);
  return options[snowHash(journeyStage(d),prior.key+i*121)%options.length]
 })
}
function forkCue(s,z){
 if(z<572||z>=812)return '';
 if(z>=forkChoice){
  if(s.branch==='secret')return '跟紧紫晶　·　极光秘境';
  if(s.branch==='low')return z<774?'穿绿灯　·　'+s.routeName:'进入'+s.routeName;
  if(s.branch==='high'&&(z<718||z>=779))return z<718?'靠右上跳台　·　'+s.routeName:'进入'+s.routeName;
  return ''
 }
 const [l,r]=trailOptions(s.d).map(i=>itinerariesByName[i].name);
 if(s.d>=4320)return '← 秘径　·　中 '+l+'　·　'+r+' →';
 return '← '+l+(z<655&&canHeal(s)?' ✚':'')+'　/　'+r+' 飞台 →'
}
function chooseTrail(s,z){
 // The choice is immutable, including if a rescue rewinds across the lip.
 const at=Math.round(s.d+forkChoice+forkRun-z);
 const existing=routeAt(at);
 if(existing?.at===at){s.branch=existing.lane;s.routeName=itinerariesByName[existing.id].name;return}
 const id=s.branch==='secret'?6:trailOptions(s.d)[+(s.branch==='high')];
 const card=itinerariesByName[id],stage=journeyStage(at);
 const key=snowHash(stage,(existing?.key||0)^Math.imul(id+1,13501));
 const land=card.land.slice();
 for(let i=5;i>2;i--){
  const j=2+snowHash(i,key)%(i-1);
  [land[i],land[j]]=[land[j],land[i]]
 }
 s.routeName=card.name;
 const grade=[-.009,.017,-.012,.002,.012,.022,.007][id];
 const drop=[-3,8,-2,3,6,8,4][id];
 const origin=mountainX(at-forkRun),base=existing?routeDrop(existing,at):0;
 rememberRoad({at,id,stage,key,land,lane:s.branch,drop,grade,base,origin});
 // Invalidate only unseen geometry beyond the entrance. Do not reseed
 // history or move objects the rider is already approaching.
 terrainDirtyFrom=Math.min(terrainDirtyFrom,Math.floor(at/80)*80);
 const resume=legStart(stage+1);
 // The first two forks span a section boundary. Redirect the exit
 // in that already queued section without changing the jump or gates.
 if(stage===2||stage===8){
  const exit=legStart(stage)+320;
  features=features.map(f=>{
   if(f.d!==exit||f.kind!=='guest')return f;
   const role=stage===2?(id===1?'plough':'spill'):[2,5].includes(id)?'sled':'log';
   const off=f.side*(role==='plough'?1.55:role==='log'?1.2:.65);
   return {...f,role,off,r:guestRadii[role],x:centerAt(f.d)+off}
  })
 }
 itineraries.clear();
 features=features.filter(f=>f.d<resume||f.kind==='personal');
 journeyNext=stage+1;extendJourney(s.d)
}
const terrainWidths=[16,18,12,11,19,13,14,20,10,10.4,15,10.6];
// A fork can land midway down a leg. Ease the outgoing cross-section
// back to the common landing profile before either exit starts to rise.
function forkBlend(d,path){
 const u=forkMetre(d);
 return u>=600&&u<804?smooth(747,670,u):smooth(0,58,d-path.at)
}
function trailRelief(d,z,len){
 const fork=routeAt(d);
 if(!fork)return 0;
 const k=trailLand(d),u=z/len;
 const roll=forkBlend(d,fork)*smooth(0,.17,u)*smooth(1,.79,u);
 const lift=k===7?1.29*Math.sin(5*TWO*u):k===8?-2.2*Math.sin(1.5*TWO*u):
  k===11?1.95*Math.sin(TWO*u):k===6?.92*Math.sin(3*TWO*u):k===9?.76*Math.sin(2*TWO*u):0;
 return roll*(lift+(trailStories?.region(fork).lift||0)*Math.sin(TWO*u))-routeDrop(fork,d)
}
// Six residents remember individual riders across outings. Their stories
// progress only on delivery. The direct pickup remains available at speed.
// [title, branches, skill on the final leg, destination, base coins]
const mountainFolk=[
 ['门卫松叔','把信捎给小川',[
  ['山口来信','L','post','邮差小川',80],
  ['未寄的回信','R','air','山顶报亭',125,'小川回信了，能捎上山吗'],
  ['两座山的约定','LR','clean','灯塔守夜人',220,'这次，带去两封家书']]],
 ['气象员阿岚','帮我测山口风速',[
  ['追风仪','R','speed','测风塔',100],
  ['霜冻样本','L','tuck','冰芯箱',125,'把昨夜的霜送进冰芯箱'],
  ['云上的回声','RL','gates','谷底气象站',215,'风停之前，穿过两道绿门']]],
 ['测绘师北斗','藏宝图只画了两道弯',[
  ['遗失的藏宝图','RS','chest','紫晶宝箱',240],
  ['冰壁暗格','L','slow','崖下暗格',145,'慢点，壁下还藏着半张图'],
  ['旧矿道的金库','LS','chest','矿工宝库',275,'两张图合起来，指向旧矿道']]],
 ['林场青禾','帮我找迷路的小鹿',[
  ['雪地蹄印','L','gates','小鹿',95],
  ['越岭送草料','R','air','林场饲养员',130,'那只小鹿还记得你'],
  ['回家的路','LL','clean','鹿群栖地',235,'带它回家，别惊动鹿群']]],
 ['巡逻员阿澈','前哨站等着这箱药',[
  ['穿林送药','L','clean','巡逻站',100],
  ['断崖急件','R','air','山脊救援队',135,'断崖那边还缺绷带'],
  ['最后一盏灯','SR','speed','前哨营地',245,'天黑前，去点亮最后一盏灯']]],
 ['观星人小满','借你的雪板追一颗星',[
  ['星落林海','L','slow','陨星碎片',105],
  ['逆光穿行','R','tuck','星光信标',135,'让那颗星带你去找信标'],
  ['极光底片','SL','gates','山谷暗房',240,'穿过绿门，带回整卷极光']]]
];
const missionRules={post:'把信交给小川',speed:'到达时 ≥ 50 km/h',slow:'减速至 38 km/h 以下',air:'飞越断崖',gates:'穿过两道绿门',clean:'接单后不摔倒',tuck:'上推收身抵达',chest:'触碰金色宝箱'};
const contactCount=(list=[])=>list.reduce((a,n)=>a+Math.min(3,n),0);
const routeCode={low:'L',high:'R',secret:'S'};
function routeDoor(lap){
 return lap<2?680+2160*lap:legStart(lap*6+routePlan(lap).roles.indexOf(2))+69
}
function replyAt(lap){
 const start=routeDoor(lap)+166;
 // Stay inside this mountain even if its fork is the last descent.
 return Math.min(legStart(6*lap+6)-19,start+495+snowHash(lap,191)%212)
}
function meeting(lap){
 const plan=routePlan(lap);
 if(plan.meet)return plan.meet;
 const fork=routeDoor(lap),road=routeAt(legStart(lap*6)),h=snowHash(lap,(road?.key||0)^7149);
 // Familiar first village. After that, tracks, riders and empty passes
 // vary with the descent. A meeting cannot displace a quiet panorama.
 let at=lap<2?354+lap*2160:fork-44-(h>>>11)%19;
 // Some residents are travelling. Find them near the end of a real
 // lookout, after its activity but well before the downhill traffic.
 if(lap>=2&&h%3!==1){
  for(let j=plan.roles.indexOf(2)-1;j>=0;j--){
   const stage=lap*6+j;
   if(plan.layouts[j].place<0||legSpan(stage)<436)continue;
   at=legStart(stage+1)-145-(h>>>15)%18;break
  }
 }
 // Returning visitors find travelling guests in the village after finishing
 // a local story. Keep the postman and his next letter together until then.
 const visits=villageHistory;
 const guests=[3,4,5].filter(i=>(visits[i]||0)<(i===3?3:2));
 const visitor=(id,avoid)=>{const free=guests.filter(i=>i!==avoid);
  return visits[id]>=3&&free.length?free[(h>>>8)%free.length]:id};
 const id=lap===0?visitor(0):lap===1?2:lap===2?3:lap===3?4:lap===4?5:lap===5?1:(lap+1+h%5)%6;
 const path=mountainFolk[id][2][(visits[id]||0)%3][1];
 const side=lap===0?-1:lap===1||path[0]==='R'?1:-1;
 const pair=lap<2||h%4===1;
 const offers=lap>5&&h%7===0?[]:[{id,side}];
 if(offers.length&&pair)offers.push({id:lap===0?visitor(1,id):lap===1?3:(id+1+(h>>>5)%5)%6,side:-side});
 return plan.meet={lap,at,fork,offers,h}
}
function nearMeeting(d){
 const lap=Math.max(0,Math.floor(journeyStage(d)/6)),a=meeting(lap);
 if(d<=a.at)return a;
 return meeting(lap+1)
}
function trailJob(s,a,id){
 const [who,line,tasks]=mountainFolk[id],done=s.locals[id]||0;
 // Finished stories become new errands; skip an impossible secret
 // entrance on either of the two introductory mountains.
 const index=done<3?done:(done+(a.h>>>6))%3;
 const [name,path,skill,dest,base,message]=tasks[index];
 const route=path.split('').map((v,i)=>v==='S'&&a.lap+i<2?'L':v).join('');
 const prize=base+Math.min(60,s.deliveryChain*15);
 return {who,id,name,route,skill,dest,prize,line:message||line,lap:a.lap,index,step:0,fails:s.fails}
}
const jobLane=(q,i=q.step)=>q.route[i];
const jobOffset=code=>code==='R'?4.65:code==='S'?-6.6:-3.4;
const jobArrow=code=>({L:'林道',R:'右侧跳台',S:'最左秘径'})[code];
function routeHint(q){
 const code=jobLane(q),fork=routeDoor(q.lap+q.step);
 if(code==='S')return '↖ 最左秘径';
 const next=trailOptions(fork-1)[+(code==='R')];
 return (code==='R'?'→ ':fork>=4320?'中线 ':'← ')+itinerariesByName[next].name
}
function postText(s,pause=false){
 if(!s.locals||s.finished||!pause&&(s.fall||s.rescueReady||s.rescueUntil>s.t||s.hunt||s.rockD||quietSlope(s.d)))return '';
 const q=s.errand;
 if(q){
  const closing=q.step===q.route.length,at=closing?q.target:routeDoor(q.lap+q.step);
  if(!pause&&at-s.d>155&&s.t>s.mailUntil)return '';
  const dx=closing?q.x-s.x:0,dir=abs(dx)<2?'↑ ':dx>0?'→ ':'← ';
  const technique=q.skill==='slow'||q.skill==='speed'||q.skill==='tuck';
  const goal=closing?(at-s.d<64?dir+(technique?missionRules[q.skill]:q.dest):missionRules[q.skill]):routeHint(q);
  const title=!closing&&q.route.length>1?q.name+' '+(q.step+1)+'/2':q.name;
  return title+'　'+goal+'  '+Math.max(0,Math.ceil(at-s.d))+' m'
 }
 const a=nearMeeting(s.d),left=a.at-s.d;
 if(!a.offers.length||left>76||s.lastPost>=a.lap)return '';
 if(!a.lap&&left>38)return '滑过金信封接委托　·　直行略过';
 return a.offers.slice().sort((l,r)=>l.side-r.side).map(o=>{
  const j=trailJob(s,a,o.id);
  return (o.side<0?'← ':'')+j.name+(o.side>0?' →':'')
 }).join('　·　')+'　'+Math.ceil(left)+' m'
}
function closeJob(s,reason){
 s.errand=null;s.deliveryChain=0;
 if(!s.fall)note(s,reason,'委托未完成　·　下次再遇见',1.65)
}
function takeErrand(s,q){
 s.errand=q;s.mailUntil=s.t+3.3;
 s.chime++;note(s,q.who+'　·　'+q.name,q.line+'　+'+q.prize+' 雪币',2.35)
}
function courierStep(s,prev){
 if(s.d<=prev||s.finished||s.d<254)return;
 if(!s.locals){
  s.locals=mountainFolk.map((_,i)=>Math.max(0,villageHistory[i]|0))
 }
 const a=nearMeeting(prev);
 if(a.lap>s.lastPost&&prev<a.at&&s.d>=a.at){
  s.lastPost=a.lap;
  if(!s.errand&&!s.fall){
   const offer=a.offers.find(o=>abs(s.x-(centerAt(a.at)+o.side*5.1))<2.52);
   if(offer)takeErrand(s,trailJob(s,a,offer.id));
   else if(a.offers.length)s.missedPost=a.lap
  }
 }
 const q=s.errand;
 if(!q)return;
 if(q.skill==='clean'&&s.fails!==q.fails)return closeJob(s,'包裹受损');
 if(q.step<q.route.length){
  const lap=q.lap+q.step,fork=routeDoor(lap);
  if(s.d<fork)return;
  if(s.d>fork+1||routeCode[s.branch]!==jobLane(q))return closeJob(s,'错过约定的岔路');
  q.step++;s.mailUntil=s.t+2.85;
  if(q.step<q.route.length){
   note(s,'路线正确　1 / 2','下一处岔路　'+routeHint(q),2.5);return
  }
  q.target=fork+166;q.x=centerAt(q.target)+jobOffset(q.route[q.step-1]);q.landing=lap;
  q.gates=s.forestRuns;
  if(!s.fall)note(s,q.dest,missionRules[q.skill],1.92)
 }
 if(s.d<q.target)return;
 if(s.fall||abs(s.x-q.x)>3.04)return closeJob(s,'错过了'+q.dest);
 const ok={clean:s.fails===q.fails,speed:s.speed*3.6>=50,slow:s.speed*3.6<38,
  gates:s.forestRuns>q.gates,air:s.clearLap===q.landing,tuck:s.tuck>.48&&!s.air};
 if(ok[q.skill]===false)return closeJob(s,missionRules[q.skill]);
 s.deliveryChain++;s.deliveries++;s.deliveryCoins+=q.prize;
 s.locals[q.id]++;s.travelBonus+=q.prize;s.chime++;s.errand=null;
 s.friendBest=Math.max(s.friendBest,s.deliveryChain);
 const count=s.locals[q.id],reply=count===3?q.who+' 的故事已集齐':q.dest+'　·　雪币 +'+q.prize;
 const postal=s.trailMemory!=null&&q.id===0&&count===1;
 note(s,q.name+'　✓',postal?'小川的邮戳　·　雪币 +'+q.prize:reply,2.1);markMoment(s,8,q.name,'vista');
 // A later, unadvertised encounter. The same meeting cannot pay twice,
 // even if a rescue returns the skier to an earlier jump.
 const variant=[0,2,3,1,0,3][q.id];
 s.lastDrop=q.target;s.dropX=q.x;s.lastChest=q.skill==='chest';s.lastRecipient=q.id;
 s.reunion={at:replyAt(q.landing),variant,who:q.who,id:q.id}
}

// A clean passage earns one permanent stamp. The seed picks a permutation
// without replacement. Lane, entry side, interval and terrain follow the
// actual branch. A second visit introduces cross-discipline combinations.
const passageNames=['蓝冰峡门','雪松木廊','风电山口','悬索断桥','星轨天文台','热泉石谷','浮空船坞','雪港吊运场'];
const passageSkills=['穿冰隙','收身过梁','顶风走线','跨越断桥','捕捉星光','避开热泉','跃过光环','避让吊箱'];
const passageIcons=[13,1,5,0,15,17,19,9];
const passageMask=(1<<passageNames.length)-1;
const passageCount=bits=>(bits&passageMask).toString(2).split('1').length-1;
function passagePlan(stage,role,h){
 const lap=Math.floor(stage/6);
 if(lap<2)return null;
 const crossing=role===5&&lap%4!==1;
 // Retain regular railway, river and patrol appearances. On a second
 // tour of the story deck, alternate familiar stories and mixed passes.
 const extra=role===1&&lap>=14&&lap%2===0;
 if(!crossing&&!extra)return null;
 const before=lap-2-Math.floor((lap-2)/4)+Math.max(0,Math.floor((lap-13)/2));
 const serial=before+Number(lap>=14&&lap%2===0&&rolesFor(lap).indexOf(role===1?5:1)<stage%6);
 const epoch=Math.floor(serial/8),start=(snowHash(0,562)+3*(trailHistory[0]?.id||0))%8;
 const id=(start+2*epoch+serial*[1,3,5,7][snowHash(epoch,433)%4])%8;
 const len=legSpan(stage),bias=h&1?1:-1,rank=Number(lap>=5)+Number(lap>=8)+Number(lap>=12);
 const number=rank>=2&&len>=385?4:3;
 const first=92+(h>>>5)%15,end=Math.min(len-57,first+(number-1)*(66+(h>>>13)%18));
 const marks=[];
 for(let j=0;j<number;j++){
  const p=Math.round(mix(first,end,j/(number-1))),side=j%2?-bias:bias;
  const k=epoch&&j===number-2?(id+1+snowHash(stage,91)%7)%8:id;
  const x=side*(2.65+(h>>>(j+7))%10*.13);
  marks.push({p,k,x,side,j,r:4.6-rank*.33,phase:(h%349)*.02+j*2.23})
 }
 return {id,marks,rank,serial,bias,end,exit:end+36,span:len}
}
function activePass(d){
 return d>=4320?stretch(journeyStage(d)).pass:null
}
function passTide(m,t){return Math.sin(m.phase+t*(m.k===7?.83:1.1))}
function passTarget(m,t){
 return m.k===4?4.25*passTide(m,t):m.k===7?5.15*passTide(m,t):m.x
}
function passCue(s,touch){
 const a=activePass(s.d);
 if(!a)return '';
 const z=legAt(s.d),name=passageNames[a.id],m=a.marks.find(q=>q.p>=z);
 if(z<30)return name+(s.bellRelay?'　·　全中无伤再得 40 雪币':'　·　全中无伤得印记');
 if(!m||z>a.end)return '';
 const left=m.p-z,dx=passTarget(m,s.t+left/Math.max(6,s.speed))-s.x;
 const seek=abs(dx)<1.8?'↑':dx<0?'←':'→',avoid=abs(dx)>3.8?'↑':dx<0?'→':'←';
 const jump=touch?'跳':'空格',up=touch?'↑ 上推':'按 W';
 const actions=[seek+' 穿蓝冰门',up+' 收身过梁',seek+' 迎风穿旗',
  s.air?'对准落点':m.side<0?'右绕或跳过':'左绕或跳过',seek+' 追星光',avoid+' 避开热泉',
  s.air?'穿过金环':seek+' 按住'+jump+'上台',avoid+' 绕过吊箱'];
 if(m.k===3&&abs(s.x+m.side*5)>2.4&&!s.air){
  const release=clamp(s.speed*.38,3,9);
  if(left<=release)return '松开'+jump+'！';
  if(left<release+s.speed*.78)return '按住'+jump+'蓄力'
 }
 return actions[m.k]+'  '+Math.ceil(left)+' m　'+(s.passHits||0)+'/'+a.marks.length
}
function passStep(s,prev){
 const a=activePass(s.d);
 if(!a)return;
 const z=legAt(s.d),old=z-(s.d-prev),stage=journeyStage(s.d),bit=1<<a.id;
 if(s.passStage!==stage){
  s.passStage=stage;s.passHits=0;s.passFailed=false;s.passDone=false;
  s.passSeen|=bit
 }
 if(s.passDone)return;
 for(const m of a.marks){
  const {k,p,side,r}=m,dx=s.x-passTarget(m,s.t);
  if(k===2&&s.d>prev&&z>p-43&&z<p&&!s.air){
   // Crosswind blows away from the sheltered flags. Tucking reduces drift.
   s.x-=side*(s.d-prev)*.126*Math.sin((p-z)*PI/43)*(1-.74*s.tuck)
  }
  if(!(old<p&&z>=p))continue;
  let hit=false,why='',hint='';
  if(k===0){
   hit=abs(dx)<=r;
   if(!hit){why='擦到冰壁';hint='提前换刃，瞄准两盏蓝灯之间'}
  }else if(k===1){
   const bypass=side*s.x>4.25;
   hit=!s.air&&s.tuck>.48;
   if(!bypass&&!hit){why='撞到横梁';hint='上推收身，或从亮灯的高门绕过'}
  }else if(k===2){
   hit=abs(dx)<=r;
   if(abs(dx)>r+2.8){why='被横风吹离雪脊';hint='上推收身减小风阻，朝旗门修正方向'}
  }else if(k===3){
   hit=s.loft>.16;
   if(!hit&&side*s.x> -2.7){why='踩空断桥';hint='跳过断口，或走绿灯标记的完整桥面'}
  }else if(k===4)hit=abs(dx)<r-.36&&!s.air;
  else if(k===5){
   hit=abs(dx)>3.15||passTide(m,s.t)<-.28;
   if(!hit){why='撞上热泉';hint='从喷泉外侧绕行，或减速等喷发结束'}
  }else if(k===6)hit=s.air&&s.loft>.95&&abs(dx)<3.55;
  else{
   hit=abs(dx)>3.32;
   if(!hit){why='碰到吊箱';hint='观察吊索方向，绕到箱子身后'}
  }
  if(hit){s.passHits++;s.chime++;gain(s,8)}
  if(why){
   s.passFailed=true;crash(s,why,hint,sg(dx));return
  }
 }
 if(old<a.exit&&z>=a.exit){
  s.passDone=true;
  const clean=!s.passFailed&&s.passHits===a.marks.length;
  if(!clean){s.passStreak=0;note(s,passageNames[a.id],s.passHits+' / '+a.marks.length+'　下次试试全中无伤',1.32);return}
  s.passMarks|=bit;s.passWins++;s.passStreak++;
  s.passBest=Math.max(s.passBest,s.passStreak);
  const coins=35+Math.min(s.passStreak-1,4)*10;
  s.travelBonus+=coins;markMoment(s,9,passageNames[a.id],'vista');
  note(s,passageNames[a.id]+'　✓',s.passStreak+' 连胜　·　雪币 +'+coins,1.55)
 }
}

const supplyName={wing:'极光翼',eagle:'雪鹰',freeze:'冰封',rush:'闪电',spark:'雪星',aid:'急救包'};
// Keep the familiar opening and the weekly seed. Further out, kilometres are
// real metres: never scale take-off distances, trigger windows or gravity.
// Bounded boundary jitter permits O(1) seeking without building past terrain.
// One million kilometres is a seed interval, not a finish line. Derive
// each seed from the absolute location where that piece starts. A fork,
// a valley or an event straddling the boundary never changes underfoot.
const sector=360,worldSpan=1_000_000_000;
function worldMix(d){
 const region=Math.floor(d/worldSpan);
 return region>0?Math.imul(region,0x6d2b79f5):0
}
function legStart(i){
 return i<=12?i*sector:4320+(i-12)*436+snowHash(i,731)%113-56
}
function journeyStage(d){
 if(d<4320)return Math.floor(d/sector);
 const i=12+Math.floor((d-4320)/436);
 return d<legStart(i)?i-1:d>=legStart(i+1)?i+1:i
}
const legAt=d=>d-legStart(journeyStage(d));
const legSpan=i=>legStart(i+1)-legStart(i);
function trailSeam(d){
 const i=journeyStage(d),a=legStart(i),b=legStart(i+1);
 return d-a<b-d?a:b
}
// A ridge, a ravine, a pursuit, a travelling spectacle, a quiet valley
// and a crossing change order independently of the terrain underneath.
function rolesFor(lap){
 const row=[0,1,2,3,4,5];
 if(lap>=2){
  for(let i=5;i>0;i--){
   const j=snowHash(lap,i+110)% (i+1);
   [row[i],row[j]]=[row[j],row[i]]
  }
  // A forced stop must never occupy the exit of a chase.
  if(row[0]===3)[row[0],row[3]]=[row[3],row[0]];
  // The route taken on the previous mountain determines the order on this one.
  // Do not move the next fork or put a pursuit at the entrance.
  const road=routeAt(legStart(lap*6));
  if(road){
   const slots=[0,1,2,3,4,5].filter(i=>row[i]!==2&&row[i]!==3);
   const old=slots.map(i=>row[i]);
   slots.forEach((i,j)=>row[i]=old[(j+road.id+1)%4])
  }
 }
 return row
}
const itineraries=new Map(),wildWidths=[16,18,12,11,19,13],drops=[64,72,85,56,26,83];
function routePlan(block){
 if(itineraries.has(block))return itineraries.get(block);
 const order=[0,1,2,3,4,5],height=[0];
 if(block){
  let hash=(journeySeed^worldMix(legStart(block*6))^(routeAt(legStart(block*6))?.key||0)^Math.imul(block,2654435761))>>>0;
  for(let i=5;i>1;i--){
   hash=(Math.imul(hash,1664525)+1013904223)>>>0;
   const j=1+hash%i;
   [order[i],order[j]]=[order[j],order[i]]
  }
  // Keep the cliff at the fork. The other four biomes can trade places.
  const cliff=order.indexOf(2);[order[cliff],order[2]]=[order[2],2];
  if(order[1]===1)[order[1],order[5]]=[order[5],order[1]]
 }
 for(const k of order)height.push(height[height.length-1]+drops[k]);
 if(itineraries.size>=4)itineraries.delete(itineraries.keys().next().value);
 const roles=rolesFor(block);
 // Avoid a permanent cliff exactly one third of the way through every valley.
 if(block>=2){
  const c=roles.indexOf(2);[order[2],order[c]]=[order[c],order[2]];
  height.length=1;for(const k of order)height.push(height[height.length-1]+drops[k])
 }
 const plan={order,height,roles,layouts:order.map((_,i)=>wildLayout(block*6+i,roles))};itineraries.set(block,plan);return plan
}
function wildZone(d){
 const stage=journeyStage(Math.max(0,d));
 return routePlan(Math.floor(stage/6)).order[stage%6]
}
const wildPowder=d=>[1,7].includes(trailLand(d))&&legAt(d)>109||trailLand(d)===5&&legAt(d)>127;
function wildWidth(d){
 const k=wildZone(d),i=journeyStage(d),z=legAt(d),len=legSpan(i);
 const shape=stretch(journeyStage(d));
 const contour=shape.width*smooth(0,92,z)*smooth(len-45,len-116,z);
 // A short spruce alley before the first marked turns. Ease both banks
 // back out before the three gates. The collection line stays unobstructed.
 const woods=i===0?5.6*smooth(46,84,z)*smooth(151,109,z):0;
 const junction=routeAt(d),land=trailLand(d);
 const blend=junction?forkBlend(d,junction)*smooth(0,68,Math.min(z,len-z)):0;
 const shaped=(terrainWidths[land]-wildWidths[k]+(trailStories?.region(junction)?.width||0)+(land===9?1.25*Math.sin(z/16):0))*blend;
 const w=contour-woods+shaped+mix(wildWidths[k],wildWidths[wildZone(legStart(i+1))],smooth(len-45,len,z))-2.1*smooth(76,35,abs(z-212))-.8*smooth(400,3100,d)
 // Optional spurs always leave a safe downhill line to the left of the arch.
 if(shape.pass){
  const hw=[9.4,9.7,11,7.75,12.8,10.5,12,10.2][shape.pass.id];
  return mix(Math.max(w,8),hw+.52*Math.sin(z/29),smooth(0,65,Math.min(z,len-z)))
 }
 if(shape.role===2&&i>=12)return Math.max(9.8,mix(w,Math.max(14,w),smooth(0,38,z)*smooth(212,166,z)));
 if(shape.role===3&&i>=12)return Math.max(8,w-2.8*smooth(60,118,z)*smooth(247,177,z));
 // Keep the real clearance for guide poles, the secret chute and landings.
 const safeWidth=mix(w,Math.max(w,shape.place>=0?10.7:9.8),blend);
 return shape.place<0?safeWidth:mix(safeWidth,Math.max(10.6,safeWidth),smooth(0,52,z)*smooth(300,240,z))
}
const wildGrade=drops.map((drop,k)=>((k===4?2.8:7.49)*TWO-drop)/sector);
function wildElevation(d){
 const stage=journeyStage(Math.max(0,d)),block=Math.floor(stage/6),plan=routePlan(block);
 const k=plan.order[stage%6],z=d-legStart(stage),len=legSpan(stage),w=TWO*z/len;
 const undulation=k===4?2.8*Math.sin(w):2.2*Math.sin(2*w)+1.03*Math.sin(3*w);
 let y=-block*386-plan.height[stage%6]-drops[k]*z/len+undulation+trailRelief(d,z,len);
 // Roll the actual snow surface up to the lip, then away beneath the board.
 // Compact support preserves the height and grade at every terrain seam.
 // The physics, track, shadows and takeoff solver all sample this profile.
 if(stage===0){
  y+=.83*smooth(0,27,z)*smooth(82,36,z)
    +3.83*smooth(269,316,z)*smooth(346,316,z)
 }else if(stage===1){
  y+=1.52*smooth(86,136,z)*smooth(190,136,z)-1.24*smooth(188,235,z)*smooth(279,235,z)
 }else if(stage===2){
  y+=2.42*smooth(3,55,z)*smooth(92,55,z)
 }else if(stage>=6&&k!==4&&plan.roles[stage%6]===1&&plan.layouts[stage%6].place<0){
  // Later ravines can vary in length. Keep the rolls inside the same
  // fraction of the descent and leave the crossing and rest legs alone.
  const u=z/len;
  y+=1.57*smooth(.18,.33,u)*smooth(.53,.33,u)-1.2*smooth(.53,.68,u)*smooth(.84,.68,u)
 }
 // Match the tangent on both sides without changing the drop or distant jumps.
 const offset=z<len/2?z:z-len;
 if(abs(offset)<32&&d>offset){
  const other=wildZone(d-offset+(offset>=0?-1:0));
  y+=(wildGrade[other]*sector/legSpan(stage+(offset>=0?-1:1))-wildGrade[k]*sector/len)*.5*offset*(1-abs(offset)/32)**2
 }
 return y
}
// Crossings move with the valley beyond the two introductory loops.
// Offsets are measured from the start of the encounter (a 164 m corridor).
const events=['夜行列车','冰河破晓','山谷救援'];
// Huts, ground kits and air drops draw on the same expedition stock. A full-health bonus never
// spends it, and rescue only resets hearts, never the stock.
const medLimit=3;
const canHeal=s=>s.hearts>0&&s.hearts<3&&s.healed<medLimit;
function restoreHeart(s){
 if(!canHeal(s))return false;
 s.hearts++;s.healed++;s.heartAt=s.t;return true
}
const airKit={x:-3,p:35,r:3},forestKit={x:-3.8,p:655,r:2.45};
function kitCue(s,kit,p){
 const dx=kit.x-s.x;
 return (abs(dx)<=kit.r?'↑':dx<0?'↖':'↗')+' '+(kit===airKit?'空投':'急救包')+(canHeal(s)?' +1 ♥':s.healed>=medLimit?' +10 雪币':' · 满心 +10 雪币')+'　'+Math.ceil(kit.p-p)+' m'
}
// The case is collected on contact, independent of the timed patrol route.
// Keep the high-water mark through a rescue, even if a jump rewinds the run.
function takeKit(s,d,patrol=false){
 if(s.finished||s.fall||!s.hearts||s.lastKit>=d||s.rescueLedger?.at>=d)return;
 s.lastKit=d;s.supplies++;s.chime++;
 const heal=restoreHeart(s);
 if(!heal)s.travelBonus+=10;
 const stock=heal?'剩余补血 '+(medLimit-s.healed)+' 次':s.healed>=medLimit?'补血已用完':'生命已满';
 note(s,heal?'生命 +1':'雪币 +10',stock+(patrol?' · 追橙烟':heal?'':' · 补给奖励'),1.35)
}
const expeditionAt=lap=>lap<2?lap*2160+1738:legStart(lap*6+routePlan(lap).roles.indexOf(5))+53;
// The valley leads to the train, the ridge to the crossing on the ice.
const expeditionType=lap=>((trailHistory[0]?.id??journeySeed)%3+lap)%3;
const trainGaps=[57,96],iceGaps=[64,103],iceBeds=[[29,62],[66,101],[105,135]];
const trainShift=(p,t)=>clamp(p-22,0,130)*.19+1.4*Math.sin(t*.68);
const floeX=(i,t)=>[.8,3.8,.8][i]+1.6*Math.sin(i*2.4+t*1.26);
function forkMetre(d){
 if(d<4320)return d%2160;
 const i=journeyStage(d);
 return stretch(i).role===2?d-legStart(i)+611:-1
}
const forkChoice=680;
const forking=d=>forkMetre(d)>=forkChoice&&forkMetre(d)<816;
function expedition(d){
 const stage=journeyStage(d);
 if(stage>=12&&stretch(stage).pass)return null;
 const lap=Math.floor(stage/6),p=d-expeditionAt(lap);
 return p>=-28&&p<166?{p,lap,type:expeditionType(lap)}:null
}
function winEvent(s,i){
 markMoment(s,9,events[i]);discover(s,8+i);s.eventWins++;s.souvenirs|=1<<i;gain(s,40);s.boost=s.boostTotal=1.35;
 add(s,events[i],650,'纪念章　·　雪币 +25',1.45)
}
function eventStep(s,prev){
 const e=expedition(s.d);
 if(!e)return;
 const {lap,p,type}=e,old=p-(s.d-prev);
 if(s.eventLap!==lap){
  s.eventLap=lap;s.eventMiss=s.onTrain=s.beacon=0;s.crossed=0;s.rescueBy=0
 }
 if(type===2&&old<airKit.p&&p>=airKit.p){
  if(abs(s.x-airKit.x)<=airKit.r&&s.loft<2.6){
   if(!s.eventMiss){s.beacon=1;s.rescueBy=s.t+11.5}
   takeKit(s,expeditionAt(lap)+airKit.p,!s.eventMiss)
  }else if(!s.eventMiss){s.eventMiss=1;note(s,'错过空投','继续滑行')}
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
  }else note(s,'沿岸滑行','沿左岸继续下滑',.92)
 }
 if(type===0){
  const q=p-trainShift(p,s.t);
  if(!s.onTrain&&q>=14&&q<24&&abs(s.x-4)<2.2&&!s.air)s.onTrain=1;
  if(!s.onTrain){
   if(q>=24){s.eventMiss=1;s.x=Math.min(.55,s.x);note(s,'沿线滑行','沿左岸继续下滑',.92)}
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
  if(s.beacon&&s.t>s.rescueBy){s.eventMiss=1;note(s,'救援超时','巡逻队已接手');return}
  if(old<91&&p>=91&&s.beacon&&abs(s.x-4)<3.2){s.beacon=2;gain(s,25);note(s,'定位成功','左侧接应',1)}
  if(old<142&&p>=142){
   s.eventMiss=1;
   if(s.beacon===2&&abs(s.x+3)<3.8&&s.loft<1.5)winEvent(s,type);
   else note(s,'错过救援','下次跟紧橙烟')
  }
 }
}
// The safe line is always to the left. Acquiring the amber marker opens
// the right line. Models, hit tests and the guide share metre coordinates.
const fieldTasks=[
  ['雁阵同行','跟随雁阵，滑在金线内',32],['雪峰留影','金框内减速到 36 以下',30],
  ['点亮山灯','左右换刃点灯',36],['双跃彩带','连续跳过两条彩带',45],
  ['乘风俯冲','上推收身追风',30],['失落的围巾','取红围巾，送还给雪人',35],
  ['唤醒灯塔','在灯圈内刹停，再出发',40],['护送星火','控速护送雪灯',38]
 ];
const sightTasks=['接住吊索','超越飞机','避开矿车','追上浪脊','踩亮三拍','敲响古钟','接住温泉橘','越过热泉','跃上云环','飞越脚印','跟紧狐迹','穿过鹿群'];
const sightMarks=[96,151,206];
function sightLane(id,j,t){
 if(id===2||id===11)return 3.5+3.25*Math.sin(t*(id===2?1.2:.86)+j*2.4);
 if(id===3)return 1+4*Math.sin(t*.65);
 if(id===6)return 2+Math.sin(t*.96+j*PI)*3.6;
 return (j===1?-2.4:3.6)
}
function winSight(s,id){
 if(s.sight!==1)return;
 markMoment(s,8,wildPlaces[id]);s.sight=2;discover(s,11+id);s.sightWins++;s.travelBonus+=30;gain(s,30);
 s.burst=1.15;add(s,wildPlaces[id],520,'雪币 +30',1.2)
}
// The plane follows the same pace in the HUD and in the world. Deep
// powder costs speed even in a tuck, especially after fresh snowfall.
const jetTime=d=>stretch(journeyStage(d)).storm===4?12.4:wildZone(d)===1?11.3:10.2;
// The same metre and clock functions drive the world models, warning and collision.
const trailActs=['雪地牵引','恐龙出逃','压雪车飞台','全员入镜','热气球谷','雪狐救援','双板小队','飞越山屋','追逐冰裂','冰瀑长廊','雪松低头','风口雪桥'];
function markMoment(s,weight,label,shot='event'){
 // Do not replace a complete jump or a clean view with a tie at the finish.
 if(weight>(s.starValue||0)||shot==='event'&&weight===s.starValue&&s.t-s.starAt>9){
  s.starAt=s.t;s.starName=label;s.starValue=weight;s.starShot=shot
 }
}
// Sample on the recording clock only. A view must be visible and the rider
// moving cleanly. Score the light that is actually driving the sky shader.
function scenicMoment(s){
 if(s.starValue>=20||s.t<6||s.stop||s.fall||s.stumble>.12||s.delay>0||s.air||s.impact>0||s.hunt||s.warning||s.rockD||s.rideLift||s.onTrain)return;
 let value=0,label='';
 if(matchType==='adventure'){
  const a=skyWeather(s.d);
  if(a.mist>.14||a.flakes>.3||a.storm===3&&a.force>.2)return;
  if(a.dusk>.46){value=12+a.dusk;label='蓝调时刻'}
  else if(a.sunset>.64){value=10+a.sunset;label='雪山晚霞'}
 }else if(matchType==='free'||matchType==='race'||matchType==='career'){
  const sky=skiTheme(mapID);
  if(sky===0){value=12+(mapID===0&&s.d>852&&s.d<1170?.7:0);label='蓝调时刻'}
  else if(sky===6){value=11;label='极光雪脊'}
  else if(sky===4){value=10;label='玫瑰晨光'}
 }
 if(value)markMoment(s,value+.52*clamp(s.turnLoad||0)+.24*clamp(s.speed/24),label,'vista')
}
// Use the simulation clock so the class keeps crossing when a rider brakes.
// Replays retain the entry time and approach speed, including after a seek.
const classTravel=s=>(s.t-s.classAt)*s.classPace;
const classCount=5,classDelay=8.8;
function classPassing(s){
 if(s.classOrigin==null||s.d<s.classOrigin||s.d>=s.classOrigin+162)return false;
 // Resume as soon as the tail is safely left of our line.
 const q=classTravel(s)-48-(classCount-1)*classDelay;
 return q<122&&10-19*q/94>s.x-1.8
}
function episodePos(f,s,j=0){
 const short=f.origin===252,p=s.d-f.origin,t=s.t,h=f.act;
 const at=short?56:124;
 if(h===0||h===2){
  const lead=h===0?9:18,away=smooth(at-25,at+3,p);
  return [h===0?mix(1.15*Math.sin(p*.033),8.4,away):7.5-2.7*smooth(-45,15,p)+4*away,
   Math.max(12,Math.min(at-2+lead,p+lead))+23*away,0]
 }
 if(h===1){
  const z=short?42:112,drift=smooth(z-53,z+15,p);
  return [9.3-16.6*drift,z+.09*(clamp(p,-30,150)-40),8.4*smooth(z-27,z-63,p)+.4*abs(Math.sin(t*4))]
 }
 if(h===3){
  const dir=j<2?-1:1,rush=smooth(at-42,at-7,p);
  return [dir*(1.1+(j%2)*1.36+5.8*rush),at+7+2*(j%2)+rush*3,0]
 }
 if(h===6){
  const travel=s.classOrigin===f.origin?classTravel(s):p;
  const n=j*classDelay,q=Math.max(0,travel-48-n);
  return [10-19*q/94,76+.47*q+n*.64,0,q>=122]
 }
 if(h===9)return [j%2?-1.5:4,66+48*j,7*smooth(65+48*j,46+48*j,p)];
 return [1,at,0]
}
function activeStory(s){
 const i=journeyStage(s.d),a=stretch(i);
 if(i===0)return {act:snowHash(0,41)%6,origin:252};
 if(a.story>=0)return {act:a.story,origin:legStart(i)+32};
 return null
}
function taleCue(s,jump){
 const f=activeStory(s),stage=journeyStage(s.d),z=legAt(s.d);
 if(s.d>=4320&&stretch(stage).role===3&&z>=15&&z<61)return wolves(s.d)?'林中狼嚎　·　准备换刃':'雪脊开裂　·　准备换刃';
 if(s.d>=4320&&stretch(stage).role===3&&z>=232&&z<271)
  return wolves(s.d)?'冰河　·　靠左过桥':'倒木飞台　·　靠右借力';
 if(!f)return '';
 const p=s.d-f.origin,short=f.origin===252;
 if(p<(short?7:0)||p>(short?93:182))return '';
 if(f.act===6){
  if(p>=162||s.classOrigin===f.origin&&!classPassing(s))return '';
  return s.stop?'双板教学队　·　等待队尾通过':'双板教学队　·　减速或绕过队尾'
 }
 if(f.act===0&&s.towing)return '牵引中　·　'+jump+' 松绳';
 if(f.act===4&&s.thermal)return '左右穿云　·　'+jump+' 下降';
 return ['对准拖绳　·　借力起飞','恐龙滚过　·　轻转避让','循压雪痕上台','从中间穿过','向上气流　·　穿过金环','贴近右侧雪狐','','靠右上屋顶','加速甩开裂纹','绕开闪光冰柱','收身钻树枝','过雪桥　·　按住'+jump][f.act]
}
const swellHeight=(t,z)=>smooth(64,84,z)*smooth(224,202,z)*(1.36+.27*Math.sin(t*3.7));
// The wind deposits a new snow apron after a squall. Both the rendered
// fissure and the moving hit test derive their speed from the same seed.
function stormDebris(i){return i>0&&stretch(i-1).storm===1}
function fractureRate(i){return stormDebris(i)?12.45:11.6}
function soundMark(s,key){
 s.soundKey=key;s.soundAt=s.t
}
// The best distance on the flag, HUD and result is an integer. Crossing
// the flag ties it. The next full metre wins, even during a helicopter ride.
function personalBestStep(s){
 if(!s.previousBest||s.pbFlash||Math.floor(s.d)<=s.previousBest)return;
 s.pbFlash=s.t;markMoment(s,7,'刷新纪录');
 if(!quietSlope(s.d))soundMark(s,'summitbell')
}
const trainLead=73,vistaMark=90;
function trekStep(s,prev,u){
 const stage=journeyStage(s.d),a=stretch(stage),z=s.d-legStart(stage),dz=s.d-prev;
 const crossed=m=>z>=m&&z-dz<m;
 if(a.rest){
  if(crossed(legSpan(stage)*.57))s.sunsets++;
  // The railway belongs to the valley, independently of chase rewards.
  // A fall can carry the board across the marker without a normal tick.
  // Trigger on the first forward movement inside the approach, once.
  const bridge=legStart(stage)+viaductOffset(stage);
  if(s.d>prev&&s.d>=bridge-trainLead&&s.d<bridge&&s.hearts>0&&!s.finished&&s.trainPass?.bridge!==bridge){
   s.trainPass={bridge,at:s.t,speed:clamp(s.speed*2.65,29,49)}
  }
 }
 if(a.place>=0&&crossed(vistaMark))s.visited|=1<<a.place;
 if(a.place===6&&crossed(vistaMark))s.animals|=8;
 if(a.place===11&&crossed(92))s.animals|=16;
 personalBestStep(s);
 if(s.air){
  s.flying=(s.flying||0)+dz;
  s.longestFlight=Math.max(s.longestFlight,s.flying)
 }else s.flying=0;
 if(stage>=12&&a.role===3){
  if(crossed(269)&&wolves(s.d)&&s.x>1.6&&!s.air){crash(s,'冰河断裂','靠左上桥，或跳过缺口');return}
  if(!wolves(s.d)&&s.debris===stage&&z>253&&z<=273+dz&&abs(s.x-3)<3.5&&!s.air){
   s.lipLift=1.55*smooth(253,273,z);
   if(crossed(273)){startAir(s,s.charging,1.55);s.jumps++;markMoment(s,7,'雪崩飞台')}
  }
 }
 if(a.place===3&&s.sight===1&&z>64&&z<224&&!s.air){
  const delta=abs(s.x-sightLane(3,0,s.t+z*.007));
  s.lipLift=swellHeight(s.t,z)*smooth(6,.6,delta);
  if(delta<3.2){s.speed=Math.max(s.speed,17.8);s.waveTime=(s.waveTime||0)+dz}
 }
 if(a.place===6&&s.sightStage===stage&&s.sight>0&&s.sightCount&&z<239)s.monkey=true;else s.monkey=false;
 const f=activeStory(s);if(!f)return;
 const p=s.d-f.origin,short=stage===0,act=f.act,at=short?56:124;
 if(p< -1||p>at+(short?47:94))return;
 const pass=m=>p>=m&&p-dz<m;
 const win=()=>{
  if(s.lastStory===stage)return;
  s.lastStory=stage;s.tales|=1<<act;s.chime++;gain(s,14);
  if(!short)s.travelBonus+=18;
  markMoment(s,short?3:6,trailActs[act]);note(s,trailActs[act],short?'能量 +14':'雪币 +18',1.04)
 };
 if(act===0){
  if(pass(short?18:21)&&abs(s.x)<5.2&&!s.air&&!s.stop){s.towing=true;s.towStage=stage}
  if(s.towing){
   if(u.y>.55||u.jump&&!s.old.jump||p>=at-17){
    s.towing=false;if(u.y<=.55){s.burst=.94;win()}
   }else{
    s.speed=approach(s.speed,20,3.2,DT);
    s.yaw=approach(s.yaw,clamp((1-s.x)*.05,-.38,.38),4,DT)
   }
  }
 }else if(act===1||act===6){
  if(act===6&&s.classOrigin!==f.origin){
   s.classOrigin=f.origin;s.classPace=clamp(s.speed*.75+1,9.5,13.5);s.classAt=s.t-p/s.classPace
  }
  for(let j=0;j<(act===1?1:classCount);j++){
   const [x,d,h,out]=episodePos(f,s,j);
   if(out)continue;
   if(abs(p-d)<1.65&&abs(x-s.x)<(act===1?1.84:1.08)&&s.loft<1.45&&h<1.6){
    if(short){s.stumble=.24;gain(s,3);s.tales|=2;break}
    crash(s,act===1?'蹭到充气恐龙':'撞上双板队伍','刹车让行，或从队尾绕过');return
   }
  }
  if(pass(act===1?at+4:162))win()
 }else if(act===2||act===7||act===11){
  if(pass(at+4)&&s.loft>1.08){s.burst=1.2;win()}
  if(act===11&&pass(at+9)&&!s.air&&s.x>-.5)crash(s,'雪桥断裂','靠左绕行，或蓄力飞越雪桥')
 }else if(act===3){
  if(pass(at+6)&&abs(s.x)<4.7){win();s.shutter=s.t;soundMark(s,'shutter')}
 }else if(act===4){
  if(pass(at+2)&&s.air&&abs(s.x-1)<5){
   if(short){s.burst=.75;win()}
   else{s.thermal=3.25;s.air=s.airtime=3.25;s.rate=s.spin=0;s.yawSpin=s.stance*PI;s.somersault=0;s.airName='云海浮滑'}
  }
  if(s.thermal&&pass(at+41)&&abs(s.x+1.6)<4.8)win()
 }else if(act===5){
  if(pass(at-14)&&abs(s.x-2.25)<3.7){
   s.animals|=1;s.foxSaved=true;s.foxFriend=stage;win();note(s,'雪狐脱困','前方跟着爪印走',1.2)
  }
 }else if(act===8){
  if(pass(24)){s.fracture=s.t;soundMark(s,'fracture')}
  if(p>24&&p<137&&s.fracture&&p-24<(s.t-s.fracture)*fractureRate(stage)-16&&s.x>-5){
   s.fracture=0;crash(s,'裂纹追上了你','收身冲刺，或靠左上岸')
  }
  if(pass(137)&&s.fracture)win()
 }else if(act===9){
  for(let j=0;j<3;j++)if(pass(66+48*j)&&abs(s.x-episodePos(f,s,j)[0])<1.65){
   crash(s,'冰柱坠落','避开闪光的裂缝');return
  }
  if(pass(172))win()
 }else if(act===10){
  if(pass(87)||pass(145)){
   if(s.x>-4.5&&s.tuck<.5){crash(s,'碰到低枝','向前推杆收身，或靠左绕行');return}
   if(p>143)win()
  }
 }
}

function sightStep(s,prev){
 const stage=journeyStage(s.d),id=stretch(stage).place;
 if(id<0)return;
 const z=s.d-legStart(stage),passed=m=>z>=m&&prev<legStart(stage)+m;
 if(s.sightStage!==stage){
  s.sightStage=stage;s.waveTime=0;s.sight=0;s.sightCount=0;s.sightStart=0;s.releaseAt=0;s.releaseX=0
 }
 if(passed(58)){
  s.sight=abs(contact(s)-3.6)<3.25&&!s.air?1:-1;
  s.sightStart=s.t;
  if(s.sight===1&&id===0){
   s.rideLift=1;s.air=s.airtime=8;s.speed=20;s.tactic='直升机吊运';
   s.angle=s.yaw=s.edge=s.skiArc=s.slip=s.charging=s.spin=s.rate=s.pivot=s.plant=s.foot=s.somersault=s.grab=s.takeoff=s.turnLoad=0;
   s.yawSpin=s.spinStart=s.stance*PI;s.jumpLatch=true
  }
 }
 if(s.sight!==1||id===0)return;
 // A groomed run-in gives the jumps their designed take-off speed on flat lakes.
 if(!s.stop&&!s.air&&s.old.y<.55&&((id===8||id===9)&&z<115||id===7&&z<206||id===1&&z<224||id===10&&z<217))
  s.speed=Math.max(s.speed,Math.min(s.speed+DT*3.6,id===1?15.6:id===7?12:13.8));
 if(id===3){
  if(passed(216)){if((s.waveTime||0)>54)winSight(s,id);else s.sight=-1}
  return
 }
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
 const z=legAt(s.d);
 if(!s.releaseAt&&(z>=207||z>94&&u.jump&&!s.old.jump)){s.releaseAt=z;s.releaseX=s.x}
 s.yaw=approach(s.yaw,u.x*.41,6,dt);
 s.x=clamp(s.x+Math.sin(s.yaw)*20*dt,-7,7);
 s.d+=20*dt;s.snowTicks++;s.snowMeters+=20*dt;s.peak=Math.max(s.peak,20);
 personalBestStep(s);
 s.loft=8.2*smooth(58,91,z)*(s.releaseAt?smooth(24,0,z-s.releaseAt):1);
 s.air=Math.max(.01,s.air-dt);
 if(s.releaseAt&&z>=s.releaseAt+24){
  s.rideLift=s.loft=s.air=s.airtime=s.yaw=0;s.landing=1;s.speed=15;s.tactic='着陆';
  if(abs(s.x+2)<3.5&&abs(z-197)<13)winSight(s,0);
  else{s.sight=-1;note(s,'平稳着陆','继续滑行',.85)}
 }
 s.old={...u};return true
}
// The approaching engine is audible even on the bypass. It follows
// the pass, peels away on release, and is quiet on the next slope.
function rotorGain(s){
 if(s.rescueAge!=null&&s.rescueAge<3)return smooth(0,.48,s.rescueAge)*smooth(3,1.25,s.rescueAge);
 const i=journeyStage(s.d),id=stretch(i).place,z=legAt(s.d);
 if(id!==0&&id!==1)return 0;
 const on=s.sightStage===i&&s.sight>0;
 const end=on?id===1?224:s.releaseAt||207:58;
 return smooth(2,55,z)*smooth(end+44,end,z)*(id===1?.65:1)
}
function sightCue(s,jump){
 const stage=journeyStage(s.d),id=stretch(stage).place,z=legAt(s.d);
 if(id<0||z>236)return '';
 const side=trailStories?.resumeCue(s,jump,stage,z);
 if(side)return side;
 if(z<58)return '← 缓坡　/　'+sightTasks[id]+' →';
 if(s.sight!==1)return '';
 if(id===0)return s.releaseAt?'看准落点':z<160?'← 对准金色雪圈':jump+'　·　松索降落';
 if(id===3)return (s.x<sightLane(3,0,s.t+z*.007)?'追浪 →':'← 追浪')+'　'+Math.min(55,Math.floor(s.waveTime||0))+' / 55 m';
 if(id===1)return '收身轻摆　'+Math.max(0,jetTime(s.d)-(s.t-s.sightStart)).toFixed(1)+' s';
 if(id===8||id===9)return z<115?'对准跳台　·　按住'+jump:'稳住落地';
 if(id===10)return '';
 const i=sightMarks.findIndex(m=>m>=z);
 if(i===-1)return '';
 const dx=sightLane(id,i,s.t)-s.x,avoid=id===2||id===11;
 return sightTasks[id]+'　'+(avoid?(abs(dx)>2.4?'↑':dx>0?'←':'→'):abs(dx)>2?(dx>0?'→':'←'):id===7?jump:'↑')+'　'+Math.ceil(sightMarks[i]-z)+' m'
}

function forkStep(s,prev){
 const z=forkMetre(s.d);
 if(!forking(s.d))return;
 if(z-(s.d-prev)<forkChoice||!s.branch||routeAt(s.d+forkRun)?.at!==Math.round(s.d+forkChoice+forkRun-z)){
  s.branch=s.x>=3?'high':s.d>=4320&&s.x< -6?'secret':'low';s.branchClean=true;
  chooseTrail(s,z)
 }
 if(s.branch==='secret'&&z<802){
  if(z<731){s.x=mix(s.x,-8.6,.016);s.yaw*=.97}
  if(z>=731&&z<787&&(s.x> -5.1||s.x< -12.6)){
   if(!s.safe)crash(s,'擦到洞壁','跟紧紫色冰灯，向洞内收线');return
  }
  if(z>=791&&z-(s.d-prev)<791&&s.branchClean){
   s.caves++;s.travelBonus+=60;gain(s,65);s.burst=1.2;
   note(s,'紫晶秘径','雪币 +60',1.35);markMoment(s,8,'紫晶秘径')
  }
  return
 }
 // Stay on the selected surface until the split opens into a full-width valley.
 if(z>=forkChoice&&z<forkChoice+forkRun){
  if(s.branch==='low'&&s.d>=4320&&s.x< -5.35){s.x=-5.35;s.yaw=Math.max(0,s.yaw)}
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
  if(s.branch==='high'&&s.clearLap===Math.floor(journeyStage(s.d)/6)&&abs(s.x-6)<3.6){
   s.souvenirs|=8;collectSupply(s,'rush');gain(s,30);note(s,'峡谷飞越','补给到手')
  }else if(s.branch==='low'&&s.branchClean){discover(s,1);s.forestRuns++;gain(s,18);note(s,'穿过林场','能量 +18')}
 }
}

const farNames=['松林雪场','雾凇林界','冰川背脊','风暴峡口','极昼荒原','星海尽头'];
const depthOf=d=>d<990?0:d<3300?1:d<6000?2:d<9600?3:d<15400?4:5;
const journeyZone=d=>itinerariesByName[routeAt(d+forkRun)?.at>d?routeAt(d+forkRun).id:-1]?.name||passageNames[activePass(d)?.id]||trailStories?.district(d)?.name||itinerariesByName[routeAt(d)?.id]?.name||(d>=4320?farNames[depthOf(d)]:d<sector?'初雪缓坡':journeyNames[wildZone(d)]);
function distanceText(d){
 const m=Math.floor(d);
 if(m<1000000)return m.toLocaleString('en-US')+' m';
 const km=Math.floor(m/1000),rest=m%1000;
 return km.toLocaleString('en-US')+(rest?'.'+String(rest).padStart(3,'0'):'')+' km'
}
function bestText(s){
 const gap=(s.previousBest||0)-Math.floor(s.d);
 if(s.pbFlash&&s.t-s.pbFlash<2.2&&!quietSlope(s.d))return '新纪录  '+distanceText(s.d);
 if(s.previousBest&&gap<0)return (s.week!=null?'本周最佳':'历史最佳')+'  '+distanceText(s.d);
 if(s.previousBest&&gap>=0&&gap<100&&!quietSlope(s.d))return '距新纪录  '+distanceText(gap+1);
 return (s.week!=null?'本周最佳':'历史最佳')+'  '+(s.previousBest?distanceText(s.previousBest):'—')
}
const wolves=d=>d<4320?journeyStage(d)%2===Number(routeAt(d)?.lane==='high'):!!(snowHash(Math.floor(journeyStage(d)/6),53+(routeAt(legStart(journeyStage(d)))?.key||0))&1);
const rollerX=(f,t)=>f.x+f.side*f.swing*Math.sin(f.phase+t*f.rate);
let journeySeed=1,journeyNext=0,journeyFlag=0;
function plantFlag(){
 features.push({kind:'personal',x:centerAt(journeyFlag),d:journeyFlag,r:0});
 features.sort((a,b)=>a.d-b.d);journeyFlag=0
}
const middleBend=stage=>stage<2?212:[204,212,220][((journeySeed>>>4)+stage*7)%3];
const journeySign=stage=>((journeySeed>>>(stage%24))&1)?1:-1;
// Every choice is a function of the route seed and metres, including on replay.
// No per-frame randomness or elapsed-time difficulty. The week uses one seed.
function snowHash(i,salt=0){
 let h=journeySeed^Math.imul(i+37,0x9e3779b1)^Math.imul(salt+5,0x85ebca6b);
 // Math.imul uses only the low 32 bits. Keep distant metre and stage
 // addresses distinct after crossing the unsigned 32-bit boundary.
 if(i>=4294967296)h^=Math.imul(Math.floor(i/4294967296),0x27d4eb2d);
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
// Shuffle a fresh, reproducible set of twelve after each complete set.
// Keep the first and last draws in disjoint halves so that a boundary
// cannot serve the same event twice. Seeking and the weekly route are pure.
function expeditionDraw(index,kind){
 const deck=Math.floor(index/12),slot=index%12;
 const first=kind===0?snowHash(0,7)%12:(snowHash(0,45)+14)%12;
 const stride=kind===0?[1,5,7,11][snowHash(0,9)%4]:7;
 if(!deck)return (first+stride*slot)%12;
 const order=Array.from({length:12},(_,k)=>k);
 for(let k=11;k>0;k--){
  const j=snowHash(deck,kind*71+977+k)%(k+1);
  [order[k],order[j]]=[order[j],order[k]]
 }
 if(order[0]>=6){
  const pos=order.findIndex(i=>i<6);
  [order[0],order[pos]]=[order[pos],order[0]]
 }
 if(order[11]<6){
  const pos=order.findIndex(i=>i>=6);
  [order[11],order[pos]]=[order[pos],order[11]]
 }
 return (first+stride*order[slot])%12
}
function wildLayout(stage,roles=rolesFor(Math.floor(stage/6))){
 const base=legStart(stage),path=routeAt(base),h=snowHash(stage,(path?.key||0)^worldMix(base)),lap=Math.floor(stage/6),slot=stage%6;
 // A ridge lets go above an open valley. On alternate loops the ice
 // and wolves take this route instead. Vary the approach on every visit.
 const role=roles[slot],late=stage>=12;
 const stops=late?roles.map((r,i)=>r===0||r===4&&lap%2?i:-1).filter(n=>n>=0):[1,3];
 const visit=lap>0&&stops.includes(slot);
 const serial=lap-1+Math.floor(lap/2)+stops.indexOf(slot);
 const offset=trailHistory.length&&legStart(stage)>trailHistory[0].at?trailHistory[0].id*5:0;
 const place=visit?(expeditionDraw(serial,0)+offset)%12:-1;
 const rest=role===4&&lap%2===0;
 const n=visit||rest?0:slot===3?2:stage<6?3:2+(h&1);
 const end=slot===3?223:stage<6?260:248+(h>>>5)%15;
 const start=stage<6?164:157+(h>>>10)%13;
 const mid=stage<6?middleBend(stage):Math.round((start+end)/2)+(h>>>15)%9-4;
 let turns=stage===1?[123,164,212,260]:!n?[]:n===2?[start+5,end-5]:[start,mid,end];
 if(late&&!visit&&!rest){
  const shift=(h>>>12)%23;
  if(role===3)turns=[118+shift,168+shift,215+shift];
  else if(role===2||role===5)turns=legSpan(stage)>397?[258+shift,310+shift]:[];
  else turns=legSpan(stage)>430?[260+shift,310+shift]:[]
 }
 // The village has a gentler pair of linked turns than the ridge.
 if(path&&stage===3)turns=path.id===1?[135,180,222]:[158,218];
 const pass=passagePlan(stage,role,h);
 if(pass)turns=[];
 // The sheltered road favours longer, rounded arcs. Alpine roads need
 // earlier connected turns. Preserve the three teaching gates.
 if(path&&late&&role===3){
  const shift=(h>>>12)%13;
  turns=path.lane==='high'?[113+shift,157+shift,201+shift,246+shift]:
   path.lane==='secret'?[121+shift,184+shift,237+shift]:[122+shift,179+shift,236+shift]
 }
 const story=late&&!pass&&role===1?(expeditionDraw(lap-2,1)+offset)%12:-1;
 return {role,pass,story,place,rest,turns,swing:path&&stage===3?(path.id===1?7:5.5):stage<6?6.8:6+(h>>>20)%22*.1,
  width:stage<6?0:((h>>>12)%7-3)*.55,sign:path?(h&1?1:-1):journeySign(stage)*(stage===1?-1:1),
  storm:pass?([0,0,3,0,0,2,0,4][pass.id]):stage<5||rest?0:role===3?1:1+snowHash(stage,43+(path?.id||0))%5}
}
function stretch(stage){
 const i=Math.max(0,stage);
 return routePlan(Math.floor(i/6)).layouts[i%6]
}
// These are world positions, not timers. A player may slow down or
// stop for the view. The same light and train reappear in the replay.
const viaductOffset=i=>i<12?277:legSpan(i)-25;
const ridgePeriod=12*sector;
function sunsetMetre(d){
 if(d<4320)return d;
 const i=journeyStage(d),z=d-legStart(i);
 if(stretch(i).rest)return 1304+z*406/legSpan(i);
 if(i>12&&stretch(i-1).rest&&z<130)return 1710+z;
 return -1
}
const quietSlope=d=>{const p=sunsetMetre(d);return p>=1304&&p<1710};
const eveningLight=d=>{const p=sunsetMetre(d);return smooth(1285,1430,p)*smooth(1840,1655,p)};
function skyWeather(d){
 const i=journeyStage(d),a=stretch(i),z=d-legStart(i);
 const force=smooth(0,66,z)*smooth(legSpan(i)-18,Math.min(legSpan(i)-72,306),z);
 // Early sun catches the trees at the resort. Later the sky opens
 // naturally over the springs, cloud shelf and migration route.
 const day=d<1080?.96*smooth(1060,849,d):a.place===6||a.place===8||a.place===11?force:0;
 const sunset=a.place===7?.82*force:eveningLight(d);
 const dusk=(1-Math.cos(Math.max(0,d-1580)*TWO/6120))*.5*(1-sunset)*(1-day);
 const path=routeAt(d);
 const glow=path?smooth(0,112,d-path.at)*smooth(0,60,Math.min(z,legSpan(i)-z))*(1-sunset)*(1-day):0;
 const blue=path?.id===6?.95:[1,4,5].includes(path?.id)?.67:0;
 const storm=a.storm,wind=(storm===3?1:storm===1?.44:0)*force*a.sign;
 return {storm,wind,dusk:mix(dusk,Math.max(blue,dusk),glow),sunset,day,mist:(storm===2?.87:storm===1?.42:0)*force,
  flakes:(storm===1?1:storm===4?.62:storm===3?.2:0)*force,force}
}
function wildLine(d){
 if(d<=0)return 0;
 const {turns,swing,sign,rest}=stretch(journeyStage(d)),z=legAt(d);
 if(!turns.length){
  const path=routeAt(d),u=z/legSpan(journeyStage(d));
  if(rest)return sign*(path?.lane==='high'?6:4)*Math.sin(PI*u)**2;
  if(path&&journeyStage(d)===path.stage&&z>0){
   const t=(d-path.at)/(legStart(path.stage+1)-path.at);
   return forkLanes[path.lane]*(path.lane==='secret'?2.7:5.2)*Math.sin(PI*t)**2
  }
  return 0
 }
 const start=turns[0],end=turns[turns.length-1];
 const lead=start<130?40:50;
 if(z<start-lead||z>end+50)return 0;
 if(z<=start)return sign*swing*smooth(start-lead,start,z);
 if(z>=end)return sign*swing*(turns.length%2?1:-1)*smooth(end+50,end,z);
 let k=0;while(z>=turns[k+1])k++;
 return sign*swing*Math.cos(PI*(k+(z-turns[k])/(turns[k+1]-turns[k])))
}
function nextBend(d){
 const z=legAt(d);
 if(z<60||z>345)return;
 return features.find(f=>f.kind==='bend'&&f.d>d&&f.d-d<=f.span)
}
// A sealed gate still needs a held edge to follow the line to the exit.
const holdingBend=(s,f)=>s.carveSeal===f.d&&s.edge*f.side>.15;
function bendCue(s,f,touch){
 const left=f.side<0,dir=left?'左':'右';
 const action=holdingBend(s,f)?'✓ 稳住'+dir+'弯':touch?'向'+dir+'推杆':'按住 '+(left?'A':'D');
 return (left?'← ':'')+action+(left?'':' →')+'　'+Math.ceil(f.d-s.d)+' m'
}
// World-space directions stay the same with the left-handed control layout.
function padSignal(s){
 if(s.fall||s.finished||s.air||s.glide||s.foot||s.charging)return '';
 if(s.rescueReady)return 'up';
 if(s.rockD)return !s.stop?'down':s.wave?'':'up';
 if(s.stop)return classPassing(s)?'':'up';
 if(s.warning||s.impact||s.delay||quietSlope(s.d))return '';
 const bend=nextBend(s.d);
 if(!bend){
  const turn=guestTurn(s);
  return turn<0?'left':turn>0?'right':''
 }
 return (bend.side<0?'left':'right')+(holdingBend(s,bend)?'-held':'')
}
function bendGuide(s,f,steer,dt,manual){
 const left=f.d-s.d;
 if(s.arcLen>=1.6&&s.arcSide===f.side&&s.edge*f.side>.24&&abs(s.slip)<.14&&steer*f.side>.15){s.carveSeal=f.d;if(manual)s.manualSeal=f.d}
 // Dampen an oversteer only while holding the requested edge. Steering
 // against the marker or releasing the edge always hands the line back.
 if(s.edge*f.side<.1||steer*f.side<.15)return;
 const wanted=clamp(Math.atan2(f.x-s.x,Math.max(7,left)),-.8,.8);
 s.yaw=approach(s.yaw,wanted,8,dt)
}

// Leave a full landing corridor beyond each wing. Only pickups, rings and
// obstacles that can be cleared in the air may share the flight corridor.
function extendJourney(d){
 if(journeyFlag&&journeyFlag<=d+600)plantFlag();
 if(legStart(journeyNext)>d+780)return;
 journeyNext=Math.max(journeyNext,journeyStage(d)-2);
 features=features.filter(f=>f.d>d-540);
 while(legStart(journeyNext)<=d+780){
  const stage=journeyNext++,base=legStart(stage),zone=wildZone(base),shape=stretch(stage);
  const path=routeAt(base);
  let hash=((journeySeed^worldMix(base)^(path?.key||0))+Math.imul(stage,2654435761))>>>0;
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
  const guest=(at,role)=>{
   const r=guestRadii[role]||1.65;
   place(at,'guest',r,side*(role==='plough'?1.55:role==='log'?1.2:.65),{role})
  };
  function forkSign(){
   const at=forestKit.p-forkMetre(base);
   place(at,'fork',0);
   // The left sign is fixed in world space, not relative to the last bend.
   place(at,'item',forestKit.r,forestKit.x-centerAt(base+at),{type:'aid'})
  }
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
  // The first circuit teaches one new decision at a time. Keep the same
  // schedule on retries and weekly runs, including when seeking into a sector.
  if(stage===0){
   place(301,'parade',0,0,{act:snowHash(0,41)%6,origin:252});
   for(let i=0;i<3;i++)item(28+28*i,'spark',journeySign(0)*[0,-2.6,2.6][i])
   place(109,'fox',1.3,0,{animal:true,guide:true});
   place(308,'jump',5,0,{len:12,height:1.08,first:true})
  }else if(shape.place>=0){
   place(147,'vista',0,0,{id:shape.place});
   if(shape.place===9||shape.place===8)place(115,'jump',4.1,2,{len:14,height:2.12,big:true});
   if(shape.place===10)for(let i=0;i<3;i++)place(78+i*68,'paw',2.9,i===1?-2.5:3.6,{n:i})
  }else if(shape.rest){
   place(viaductOffset(stage),'viaduct',0);
  }else if(stage>=12){
   if(shape.pass){
    const a=shape.pass;
    for(const m of a.marks){
     place(m.p,'crossing',0,0,{m,id:a.id});
     if(m.k===6)place(m.p-10,'jump',3.9,m.x,{big:true,height:2.15,len:14})
    }
    continue
   }
   if(shape.role===5)place(130,'expedition',0,0,{typeID:expeditionType(Math.floor(stage/6))});
   if(shape.role===2){
    forkSign();place(138,'jump',3.2,6,{big:true,height:2.6,len:15,chasm:13,branch:true});
    place(159,'arch',0,6);place(106,'secret',0,-9);
   }
   if(shape.role===3){
    place(265,'wake',0,0,{wolf:wolves(base)});
   }
   if(shape.story>=0){
    const act=shape.story;
    place(129,'parade',0,0,{act,origin:base+32});
    if(act===0||act===2||act===4||act===7||act===11)
     place(156,'jump',4.1,act===7?4:1,{big:true,height:act===7?2.65:2.2,len:16});
    if(act===8)place(175,'lake',4,stormDebris(stage)?5.5:3,{side:1});
   }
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
  // The switchbacks and their guide signs use the same sampled centreline.
  for(const [i,at] of shape.turns.entries()){
   const span=i?at-shape.turns[i-1]:stage===1?40:48;
   const r=stage===0?7:Math.max(3.95,5.6-stage*.16);
   place(at,'bend',r,0,{side:shape.sign*(i%2?-1:1),span,warmup:stage===0})
  }
  if(stage>=12){
   const length=legSpan(stage),lap=Math.floor(stage/6);
   // Keep moving guests out of the lead-in, landing zone and quiet descent.
   if(shape.place>=0){
    const guests=['torpedo','spill','selfie','dash','board','duck'];
    const activity=guests[(snowHash(0,111)+lap+(shape.role===4?3:0))%guests.length];
    guest(length-39,shape.role===4?crossingDeck[(lap>>1)%4]:activity)
   }
   if(shape.role===3){
    if(draw()<.5)obstacle(24,'ice',-side);
    if(length>410)obstacle(length-62,['pad','tree','hare','wall','ball'][lap%5])
   }
   if(shape.role===5&&length>=416&&length<=458)guest(length-30,crossingDeck[(lap+(path?.key||0))%4]);
   if(shape.role===2&&length>395)item(length-40,lap%2?'freeze':'rush',-side*2.7,true);
   if(shape.role===5&&legSpan(stage)>458&&draw()<.7)place(legSpan(stage)-24,'rock',0,0,{duration:3.1+draw()});
   if(shape.role===1&&legSpan(stage)>460)wing(legSpan(stage)-100,side*3.8);
   continue
  }
  // Keep the first drop and the sunset clear. Distinct traffic starts
  // after the split, in the long exit of an already completed turn.
  if(path&&stage===6){guest(320,path.id===1?'sled':'herd');continue}
  if(stage===9){guest(320,'torpedo');continue}
  if(stage===0||stage%6===3||shape.rest||(shape.place>=0&&stage%6!==1))continue;
  if(stage===2||stage===6||stage===8){
   guest(320,stage===2?'spill':stage===8?'dash':'duck');continue
  }
  if(stage%6===4)continue;
  if(stage>6&&stage%6!==1&&draw()<.38){
   guest(320,['selfie','spill','dash','duck'][Math.floor(draw()*4)]);continue
  }
  if(stage%6===1){
   forkSign();place(320,'split',1.82,6);continue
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
  s.eagle=type==='eagle';if(s.eagle){s.animals|=4;discover(s,5);markMoment(s,6,'雪鹰带飞')}
  s.glide=4.4;s.flightLane=contact(s);s.flights++;s.ringRun=0;
  s.air=s.airtime=s.glide;s.somersault=s.spin=s.rate=s.angle=s.pivot=s.foot=s.autoTurn=s.charging=s.press=s.edge=s.slip=s.lipLift=s.rampPitch=s.takeoff=s.impact=0;
  s.spinStart=s.yawSpin=s.stance*PI;s.airName=supplyName[type];s.jumpLatch=true;s.delay=s.grab=s.pressT=s.chargeType=s.bank=s.rollOver=0;
  s.speed=20;s.flatRun=s.danger=0;s.hazard=s.warning='';return
 }
 if(type==='freeze')s.freeze=2.6;
 else{s.boost=Math.max(s.boost,2.35);s.boostTotal=2.35;s.boosts++}
 note(s,supplyName[type],type==='rush'?'自动加速':'暂停追击 2.6 秒',1.05)
}
// The falling rocks are downhill of the red stripe. A whole wave must pass
// after the board stops. One failed stop costs one life, never several hits.
function rockTick(s,u,dt){
 if(!s.rockD){
  const f=features.find(f=>f.kind==='rock'&&f.d>s.rockDone&&f.d-s.d<=52&&f.d>=s.d);
  if(!f)return false;
  s.rockD=f.d;s.wave=f.duration;s.tipT=0;s.hunt='';
 }
 if(!s.stop||s.air)return false;
 s.yaw=approach(s.yaw,0,7,dt);s.slip=approach(s.slip,1.35,8,dt);
 s.low=.42;s.speed=s.drive=s.edge=s.skiArc=s.turnLoad=s.foot=s.charging=s.pivot=0;
 s.old={...u};s.tactic='等待落石';
 if(s.wave>0){s.wave=Math.max(0,s.wave-dt);return true}
 s.tactic='可以通行';
 if(u.y>=-.3)return true;
 s.rockDone=s.rockD;s.rockD=0;s.stop=false;s.slip=0;s.speed=7;
 s.blocked=true;s.landing=.65;return false
}
function endHunt(s){
 s.retreat=s.hunt;s.exitAt=s.t;s.hunt='';discover(s,s.retreat==='wolf'?4:3);s.escapes++;
 if(s.retreat==='wolf')s.wolfEscapes++;else{s.slideEscapes++;s.debris=journeyStage(s.d)}
 markMoment(s,6,s.retreat==='wolf'?'甩开狼群':'逃离雪崩');
 note(s,s.retreat==='wolf'?'甩开狼群':'雪崩已停','安全脱险',.95)
}
const pursuitStart=stage=>stage>=12?(stretch(stage).role===3?65:Infinity):stage<3||stretch(stage).rest||stretch(stage).place>=0||stage===6||stage%6===5||stage%6===2||stage%6===1?Infinity:
 stage===3||stage===4?112:36+(stage*17)%60;
function pursuitTick(s,dt){
 const stage=journeyStage(s.d),z=legAt(s.d);
 const start=pursuitStart(stage);
 if(z>=start-46&&z<start&&s.howlStage!==stage&&wolves(s.d)){
  s.howlStage=stage;soundMark(s,'howl')
 }
 if(s.huntStage!==stage&&z>=start&&z<130){
  s.huntStage=stage;
  s.hunt=wolves(s.d)?'wolf':'slide';if(s.hunt==='wolf')s.animals|=2;s.gap=28;s.huntTime=10.5;
  note(s,s.hunt==='wolf'?'狼群出没':'雪崩来袭','穿弯门拉开距离',1.45)
 }
 if(!s.hunt)return;
 s.huntTime-=dt;
 if(s.gap>=36||s.huntTime<=0||z>=(stage>=12?245:stage%6===3?223:258)){endHunt(s);return}
 // The pack also loses footing on deep snow. Leave enough time to
 // reach the first turn from the slower approach across the lake.
 const pursuitSpeed=s.hunt==='wolf'?15.25+Math.min(2,stage*.075)-(s.powder?1.5:0):14.5+Math.min(5,stage*.45);
 if(s.freeze<=0)s.gap-=pursuitSpeed*dt;
 if(s.gap<=0&&!s.safe&&!s.glide){
  const wolf=s.hunt==='wolf';
  // Keep the pursuer visible through the hit without rewarding an escape.
  s.retreat=s.hunt;s.exitAt=s.t;s.hunt='';
  crash(s,wolf?'被狼群追上':'被雪崩卷入','压刃穿过弯门，攒满能量冲刺')
 }
}
function chaseTick(s,u,dt){
 if(s.trainPass&&s.d>s.trainPass.bridge+90)s.trainPass=null;
 if(rockTick(s,u,dt))return true;
 if(s.rideLift&&ropeStep(s,u,dt)){s.longestFlight=Math.max(s.longestFlight,legAt(s.d)-58);return true}
 if(s.thermal){
  if(u.jump&&!s.old.jump||u.y>.6)s.thermal=Math.min(.62,s.thermal);
  s.thermal=Math.max(0,s.thermal-dt);
  s.x=clamp(s.x+u.x*dt*6.2,-7,7);s.speed=19;s.yaw=0;
  s.air=s.thermal;s.airtime=3.25;s.loft=mix(1.8,8.8,smooth(3.25,2.22,s.thermal))*smooth(0,.88,s.thermal);
  s.d+=19*dt;s.snowMeters+=19*dt;s.snowTicks++;s.tactic='云海浮滑';
  trekStep(s,s.d-19*dt,u);
  if(!s.thermal){s.landing=1;s.loft=s.air=s.angle=0;s.speed=15;s.rampLands++;s.cleanAir=(s.cleanAir||0)+1}
  s.old={...u};return true
 }
 if(!s.rockD)pursuitTick(s,dt);
 if(s.fall||s.finished)return true;
 s.freeze=Math.max(0,s.freeze-dt);
 if(!s.glide)return false;
 // The wing follows the valley. Steering controls lateral drift, independent
 // of the track's heading, so a curve cannot push the rider into a wall.
 const prev=s.d,z=Math.min(dt,s.glide);
 s.d+=20*z;s.longestFlight=Math.max(s.longestFlight,(4.4-s.glide+z)*20);s.gap=Math.min(60,s.gap+20*z);s.glide=s.air=Math.max(0,s.glide-dt);
 s.snowTicks++;s.snowMeters+=20*z;s.peak=Math.max(s.peak,20);
 s.yaw=approach(s.yaw,u.x*.48,7,dt);s.flightLane=clamp(s.flightLane+Math.sin(s.yaw)*20*z,-8,8);
 s.x=centerAt(s.d)+s.flightLane;
 s.loft=8*smooth(4.4,3.05,s.glide)*smooth(0,1.35,s.glide);s.tactic=s.eagle?'雪鹰带飞':'极光滑翔';
 slopeEvents(s,u,prev);
 if(!s.glide){
  s.yaw=Math.atan((centerAt(s.d+14)-centerAt(s.d))/14)-s.flightLane*.035;
  s.landing=1;s.safe=Math.max(s.safe,.6);s.speed=16.5;s.airtime=0;s.old={...u};
  if(s.ringRun===3){discover(s,6);s.triples++;s.boost=s.boostTotal=1.8;add(s,'三环全中',500,'落地喷射')}
  else note(s,'滑翔落地','穿环 '+s.ringRun+' / 3',.85)
 }
 return true
}
// Capture the entry speed once. Braking lets moving guests pass, and a
// replay can reconstruct their positions without advancing a second clock.
const crossingDeck=['log','plough','herd','sled'];
const guestRadii={dash:1.12,spill:1.93,log:2.86,plough:2.64,herd:1.26,sled:1.49};
const guestCount=f=>f.role==='herd'?3:f.role==='dash'?2:1;
const guestLabels={
 log:['前方倒木','被倒木绊倒','按住跳蓄力，靠近树干时松手，也可以从两端绕过'],
 plough:['压雪车作业','碰到压雪铲','看清黄色警灯，从铲车外侧绕行'],
 herd:['鹿群穿行','避让鹿群不及','下拉刹车，等最后一只鹿走过'],
 sled:['雪橇横穿','撞上滑动的雪橇','看准滑行方向，从雪橇后方通过'],
 board:['雪板滑落','被滑落的雪板绊倒','提前绕开，或按住跳，在雪板前松手'],
 selfie:['前方自拍','撞上自拍滑手','留出自拍杆的距离，提前绕行'],
 spill:['新手失衡','撞上摔倒的滑手','看准横过来的雪板，从侧面绕行'],
 torpedo:['单板直冲','与单板滑手相撞','看准滑手直冲的方向，提早绕开'],
 dash:['双板直冲','与双板滑手相撞','让两人先过，从队尾绕行'],
 duck:['雪圈横穿','撞上鸭鸭雪圈','减速，等雪圈滑过再出发']
};
function guestPose(f,s,i=0){
 const v=s.visitor,p=v?.d===f.d?Math.max(0,(s.t-v.t)*v.pace):0;
 let x=f.x,d=f.d,fall=0,out=false;
 if(f.role==='board'){
  x+=f.side*(1.8*Math.sin(p*.048)-1.1);
  d+=clamp((p-47)*.18,-7,9)
 }else if(f.role==='torpedo'){
  // A tucked rider rushes in from the edge, then carries straight through.
  x+=f.side*(7.7-8.15*smooth(2,47,p)+11*smooth(64,111,p));
  d+=p*.53-28.5;out=p>111
 }else if(f.role==='dash'){
  const q=p-i*6;
  d+=q*.46-24;
  x+=f.side*(8.1-8.1*smooth(1,46,q)+(i?1.15:-1.15)+12*smooth(63,107,q));
  out=q>107
 }else if(f.role==='spill'){
  fall=smooth(13,26,p);
  x+=f.side*3.6*(1-smooth(4,32,p));
  d-=10*(1-smooth(-4,35,p))
 }else if(f.role==='herd'||f.role==='sled'){
  const deer=f.role==='herd',delay=deer?(i-1)*11:0;
  const t=p-54-delay;
  x-=f.side*t*(deer?.31:.36);
  d+=deer?(i-1)*2.15+1.36*Math.sin(t*.061):clamp(t*.21,-10,9);
  out=abs(x-centerAt(d))>halfAt(d)+1.4
 }else if(f.role==='duck'){
  x+=f.side*(54-p)*.33;d+=(p-54)*.15;
  out=abs(x-centerAt(d))>halfAt(d)+1
 }
 return {x,d,fall,out,p}
}
function guestStep(s,f){
 if(s.visitor?.d!==f.d)s.visitor={d:f.d,x:f.x,r:f.r,t:s.t,pace:clamp(s.speed,11,24),role:f.role,side:f.side};
 let clear=true;
 for(let i=0;i<guestCount(f);i++){
  const a=guestPose(f,s,i),dz=a.d-s.d;
  const reach=f.role==='plough'?2.97:f.role==='log'?.67:1.66;
  if(a.out&&a.p>54||dz< -reach-.74)continue;
  clear=false;
  if(a.out||abs(dz)>reach)continue;
  if(f.role==='board'&&s.loft>.16){
   if(abs(dz)<.24&&abs(s.x-a.x)<f.r&&!s.safe&&s.jumpedBoard!==f.d){
    s.jumpedBoard=f.d;markMoment(s,4,'飞越雪板')
   }
   continue
  }
  if(f.role==='log'&&s.loft>.52){
   if(abs(dz)<.24&&abs(s.x-a.x)<f.r&&!s.safe&&s.jumpedBoard!==f.d){
    s.jumpedBoard=f.d;markMoment(s,5,'飞越倒木')
   }
   continue
  }
  if(s.loft>(f.role==='plough'?3.2:f.role==='sled'?.85:f.role==='duck'?1.35:1.95-a.fall*.8))continue;
  if(f.role==='log'||f.role==='plough'?abs(a.x-s.x)<f.r:((a.x-s.x)/f.r)**2+(dz/reach)**2<1){
   const [,why,tip]=guestLabels[f.role];
   s.passedGuest=f.d;crash(s,why,tip,sg(s.x-a.x));return
  }
 }
 if(clear){
  s.passedGuest=f.d;
  if(!s.safe){
   const log=f.role==='log'&&s.jumpedBoard===f.d;
   gain(s,log?18:8);note(s,log?'飞越倒木':s.jumpedBoard===f.d?'飞越雪板':'安全避让',log?'能量 +18':'能量 +8',.82)
  }
 }
}
// Predict the crossing using the same sliding board as collision detection.
// A rider who already went around it need not jump. No automatic input.
function boardCue(s){
 if(!s.stop&&!s.fall&&!s.air&&s.speed>=5){
  const m=activePass(s.d)?.marks.find(a=>a.p>=legAt(s.d));
  if(m?.k===3&&s.x*m.side> -2.7){
   const left=m.p-legAt(s.d),jump=clamp(s.speed*.38,3,9);
   if(left<=jump)return 'release';
   if(left<=jump+s.speed*.78)return 'hold'
  }
 }
 const v=s.visitor;
 if(v?.role!=='board'||s.passedGuest===v.d||s.stop||s.fall||s.air||s.speed<5)return '';
 const board=guestPose(v,s),ahead=board.d-s.d;
 if(ahead<=0||ahead>s.speed*1.55)return '';
 const closing=s.speed*Math.cos(s.yaw)/Math.hypot(1,slopeAt(s.d))-(board.p<97?.18*v.pace:0);
 if(closing<4)return '';
 const seconds=ahead/closing;
 if(seconds>1.32)return '';
 const x=guestPose(v,{visitor:v,t:s.t+seconds}).x;
 if(abs(x-s.x)>v.r+.65)return '';
 if(s.charging>=.15&&seconds<=.48)return 'release';
 return s.charging||seconds>.39?'hold':''
}
// The passing lane is relative to the obstacle, not the centre of the world.
// Stop prompting once clear, allowing for the second skier on a double dash.
function guestTurn(s){
 const v=s.visitor;
 if(!v||v.d===s.passedGuest||s.d>v.d+36||['duck','board','herd','sled'].includes(v.role))return 0;
 const off=s.x-v.x,moving=v.role==='dash'||v.role==='torpedo';
 const dir=moving?-v.side:abs(off)>.9?sg(off):-v.side;
 return off*dir>=v.r+(v.role==='dash'?1.65:.8)?0:dir
}
function guestCue(s,touch=true){
 const v=s.visitor;
 if(!v||s.passedGuest===v.d||s.d>v.d+36)return '';
 const {role,d}=v,p=(s.t-v.t)*v.pace;
 if(role==='board'){
  if(s.air)return '';
  const cue=boardCue(s),button=touch?'「跳」':'空格';
  if(cue==='release')return '松开'+button+'　跃过雪板';
  if(cue==='hold')return '按住'+button+'　准备起跳';
  const left=guestPose(v,s).d-s.d;
  return left>0?'滑落雪板　'+Math.ceil(left)+' m　可绕行':''
 }
 if(role==='duck')return '雪圈横穿　·　减速让行';
 if(role==='herd')return '鹿群穿行　·　减速等队尾通过';
 if(role==='sled')return '雪橇横穿　·　'+(v.side>0?'从右后方绕行 →':'← 从左后方绕行');
 if(role==='log'&&!s.air&&abs(s.x-v.x)<v.r+.35&&d>s.d){
  const key=touch?'「跳」':'空格';
  return '倒木　'+Math.ceil(d-s.d)+' m　'+(s.charging>=.15&&d-s.d<s.speed*.48?'松开'+key:'按住'+key+' 或绕行')
 }
 const label=role==='spill'&&p>=20?'前方有人摔倒':guestLabels[role][0];
 const left=d-s.d+(role==='torpedo'?p*.53-28.5:role==='dash'?p*.46-24:role==='spill'?-10*(1-smooth(-4,35,p)):0);
 const dir=guestTurn(s);
 return label+'　'+Math.max(1,Math.ceil(left))+' m　'+(!dir?'保持路线':dir<0?'← 左绕':'右绕 →')
}
function slopeEvents(s,u,prev){
 s.lipLift=s.rampPitch=0;
 if(matchType==='adventure'){
  forkStep(s,prev);
  courierStep(s,prev);
  if(!s.fall)passStep(s,prev);
  if(!s.fall)eventStep(s,prev);
  if(!s.fall)sightStep(s,prev);
  if(!s.fall)trekStep(s,prev,u);
  trailStories?.step(s,prev);
  if(s.fall||s.finished)return;
 }
 for(const f of features){
  if(f.kind==='guest'){
   if(f.d-s.d<=54&&f.d-s.d>=-36&&s.passedGuest!==f.d)guestStep(s,f);
   if(s.fall)return;
   continue
  }
  if(f.d<prev-(f.chasm||8)||f.d>s.d+15)continue;
  if(s.rescueLedger&&f.d<=s.rescueLedger.at&&f.kind!=='jump')continue;
  const dx=s.x-f.x;
  if(f.kind==='rock'&&s.rockD===f.d&&s.d>=f.d-9){
   s.d=f.d-9;s.speed=0;s.stop=true;
   if(!(s.rescueUntil>s.t))s.safe=0;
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
   if(!f.n){s.foxRun=0;s.animals|=1}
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
  if(f.kind==='lake'&&s.d>=f.d&&s.d<f.d+7&&abs(dx)<f.r-.28&&s.loft<.16&&!s.safe){
   crash(s,'冰面塌陷',f.side>0?'看红色裂口，提前从左侧绕过':'看红色裂口，提前从右侧绕过',f.side);return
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
   if(prev<f.d&&s.d>=f.d&&abs(dx)<=f.r&&s.loft<2.6){
    if(f.type==='aid')takeKit(s,f.d);
    else collectSupply(s,f.type)
   }
   continue
  }
  if(f.park||f.kind==='tree'){
   terrainContact(s,f,prev,dx,u);if(s.fall)return;continue
  }
  if(f.branch&&(s.branch==='low'||s.branch==='secret'))continue;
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
   if(s.d>=f.d+f.chasm){s.clearLap=Math.floor(journeyStage(s.d)/6);discover(s,0);s.clears++;markMoment(s,5,'飞越断崖');gain(s,30);add(s,'飞越断崖',450,'能量 +30')}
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

// Two lines through the same timed gate. Choose bends where the direct chord
// between adjacent blue gates sits on the inside of the centreline curve.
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
// A short, straight training lane. The takeoff, flight and landing all use the race solver.
let bigLesson=false;
function setTrack(id){
 mapID=id;course=MAPS[id];TOTAL=course.len;starts=course.start;SECTIONS=course.sections;
 if(matchType==='adventure'){
  courseStyle='adventure';TOTAL=Infinity;starts=[0,Infinity,Infinity,Infinity];SECTIONS=['冒险'];
  villageHistory=typeof save!=='undefined'&&Array.isArray(save.expedition?.locals)?save.expedition.locals.slice(0,6):[];
  features=[];gates=[];journeyNext=journeyFlag=0;trailHistory.length=0;terrainDirtyFrom=Infinity;itineraries.clear();extendJourney(0);return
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
  // Alternate sides without leaving a straight corridor through the whole race.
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
// Physical thumb travel is continuous. Gate sideways drift more firmly during
// a tuck, and latch braking only until the thumb deliberately comes back up.
function steerPad(u,k,now=null){
 const a=abs(k.x),dead=.068+.073*smooth(.46,.92,abs(k.y));
 const travel=clamp((a-dead)/(1-dead));
 u.x=sg(k.x)*travel*(1+.155*(1-travel));
 let threshold=k.braking?.51:.60+.12*smooth(.48,.96,a);
 if(now!==null){
  // Let a diagonal sweep pass through the centre without latching the
  // brake. A deep pull still stops immediately, even in mid-transition.
  if(a>.52&&k.y>.36&&k.y<.81)k.brushUntil=now+.10;
  const sweep=now<k.brushUntil;
  threshold=k.braking?(a>.52?.76:.51):sweep?.82:.60+.24*smooth(.32,.81,a)
 }
 k.braking=k.y>=threshold;
 u.y=k.braking?Math.max(.6,k.y):Math.min(.59,k.y);
}
const blank=()=>({x:0,y:0,edge:false,jump:false,spin:0,invert:0,load:0,grab:false,trick:0});
function fresh(){return {
 ...(matchType==='adventure'?{lastPost:-1,deliveryCoins:0,deliveryChain:0,deliveries:0,friendBest:0,mailUntil:0,passSeen:0,passMarks:0,passStreak:0,passWins:0,passBest:0,passHits:0,seen:0,chime:0,finds:0,lastFind:-1,manualBends:0,manualSeal:-1,sightWins:0,sunsets:0,animals:0,visited:0,tales:0,caves:0,longestFlight:0,slideEscapes:0,wolfEscapes:0,flipChain:0,bestChain:0,rideLift:0,travelBonus:0,eventWins:0,souvenirs:0,forestRuns:0,hearts:3,healed:0,heartAt:-10,lastKit:-1,gap:28,foxRun:0,foxWins:0,goldPass:0,clears:0,bridge:0,hunt:'',huntTime:0,huntStage:-1,escapes:0,retreat:'',exitAt:-10,rockD:0,rockDone:0,wave:0,freeze:0,glide:0,rings:0,triples:0,ringRun:0,flights:0,bends:0,carveSeal:-1,sparks:0,supplies:0}:{}),
 styleTime:0,styleCap:0,styleCount:0,lastStyle:-100,flatRun:0,somersault:0,flipAt:0,inversions:0,autoTurn:0,pivotGoal:1,lastButter:-10,fromButter:false,woods:0,powder:false,powderLine:0,onBox:0,railBalance:0,boxes:0,rails:0,maxSpin:0,grabs:0,butterAir:0,
 chaseHits:0,chaseWindow:0,chaseLock:0,chases:0,pursuing:false,
 heat:0,yieldAt:-100,yieldSide:0,contacts:0,contactLock:0,impact:0,impactName:'',impactSide:1,savedHits:0,jumps:0,rampLands:0,lipLift:0,rampPitch:0,takeoff:0,jumpLatch:false,rollOver:0,turnLoad:0,
 windId:null,windTime:0,windYaw:0,windReady:0,windLock:0,passId:null,passTime:0,windPasses:0,linkTime:0,pumpTime:0,tuckTap:0,surge:0,surgeCap:0,
 boostTotal:2.35,slings:0,links:0,pumps:0,snowTicks:0,snowMeters:0,carveGates:0,lineBoost:0,t:0,x:0,d:0,energy:0,boost:0,boosts:0,burst:0,boostFX:0,streak:0,bestStreak:0,bonus:0,goldCount:0,flowRate:0,energyRemainder:0,releaseTime:0,cleanAt:-100,
 speed:8.7,yaw:0,slip:0,edge:0,skiArc:0,drive:0,stance:0,switchF:0,
    points:0,arc:0,turns:0,bestArc:0,arcSide:0,arcLen:0,arcHelp:0,turnGate:0,turnTime:-9,beats:0,beatAt:-9,rhythm:0,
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
  if(s.bellGate)s.bellGate=0;
  if(s.fieldActive)s.fieldActive=false;
  if(s.sight===1)s.sight=-1;
  if(activePass(s.d)&&!s.passDone)s.passFailed=true;
  if(s.errand?.skill==='clean'){s.errand=null;s.deliveryChain=0;advice='委托中断　·　'+advice}
  s.passStreak=0;
  s.branchClean=false;s.onTrain=0;s.advice=advice;
  if(expedition(s.d))s.eventMiss=1;
  // Lock the result immediately, but keep the fall pose and cause for the HUD.
  if(--s.hearts===0){s.finished=true;bank(s)}
  s.hunt='';s.thermal=0;s.towing=false;s.flipChain=0;s.freeze=s.glide=s.carveSeal=s.manualSeal=s.rideLift=0;
  if(!s.finished)advice='剩余 '+s.hearts+' 颗心　·　'+advice
 }
 s.boostEnd=null;resetSurges(s);s.styleTime=0;s.passTime=0;s.flowRate=s.boost=s.burst=s.lineBoost=s.streak=s.releaseTime=s.lastArc=0;s.cleanAt=-100;
 s.lastButter=-10;s.autoTurn=s.onBox=s.impact=s.lipLift=s.rampPitch=s.takeoff=s.turnLoad=0;s.fall=1.38;s.fallDir=sign||1;s.fallSide=sg(s.slip||s.yaw||s.edge||1);s.fails++;
 s.flatRun=0;s.why=why;s.rescue=advice;s.jolt=1;s.tipT=0;s.danger=0;s.warning='';s.hazard='';s.bank=0;s.delay=0;
 s.foot=0;s.plant=0;s.pivot=s.charging=s.air=0;s.grab=s.press=s.rebound=s.loft=s.rate=0;s.beats=s.pendingArc=0;s.arcLen=0;s.arcSide=0;s.blocked=true;s.stance=Math.round(s.yawSpin/PI);s.spinStart=s.yawSpin;
 s.chain=s.combo=s.ttl=0;
}
const rescueSeconds=5,rescueApproach=ramp=>ramp.d-ramp.len-18;
function rescueRamp(s){
 if(s.branch!=='high')return null;
 return features.find(f=>f.chasm&&s.d>=f.d-f.len&&s.d<=f.d+f.chasm)
}
// Rejoin the same world. Move sideways off an obstacle, never ahead of it.
// A failed gap is the one exception: leave enough space to charge another jump.
function rescueRider(s){
 const ramp=rescueRamp(s),center=centerAt(s.d);
 if(ramp){
  s.d=rescueApproach(ramp);s.x=ramp.x
 }else if(forking(s.d)){
  s.x=s.branch==='high'?6:s.branch==='secret'?-8.6:-2.5
 }else{
  const nearby=features.filter(f=>f.d>=s.d-8&&f.d<=s.d+5);
  const clear=x=>nearby.every(f=>{
   if(f.kind==='tree')return abs(closestTree(f,x)-x)>1.7;
   if(f.kind==='guest'){
    for(let i=0;i<guestCount(f);i++){
     const g=guestPose(f,s,i);
     if(!g.out&&abs(s.d-g.d)<3&&abs(g.x-x)<f.r+1)return false
    }
    return true
   }
   if(f.kind==='ball')return abs(rollerX(f,s.t)-x)>f.r+1;
   if(f.kind==='wall'||f.kind==='bend')return abs(x-f.x)<f.r;
   return f.kind!=='lake'||abs(f.x-x)>f.r+1
  });
  s.x=[0,-3,3,-6,6,-9,9,-12,12].map(dx=>center+dx).find(x=>abs(x-center)<halfAt(s.d)-1.5&&clear(x))??center
 }
 if(s.rockD&&s.d>=s.rockD-9){s.rockDone=s.rockD;s.rockD=s.wave=0}
 // Retain the seed, pursuit stage, earned energy, discoveries and run totals.
 // Never invoke endHunt here: a rescue does not count as escaping a chase.
 Object.assign(s,{
  finished:false,hearts:1,heartAt:-10,rescueReady:true,rescueAge:0,stop:true,starAt:0,old:blank(),
  hunt:'',huntTime:0,retreat:'',exitAt:-10,gap:28,fracture:0,towing:false,eagle:false,monkey:false,
  bridge:0,rejoin:0,fall:0,safe:0,jolt:0,err:0,stumble:0,wallLock:0,landing:0,blocked:false,
  speed:0,yaw:0,edge:0,skiArc:0,drive:0,slip:0,skid:0,low:0,tuck:0,stance:0,switchF:0,
  yawSpin:0,spinStart:0,spin:0,somersault:0,angle:0,airtime:0,jumpLatch:false,flipHold:false,
  pivotV:0,half:0,ice:false,prevIce:false,boostFX:0,tipT:0,tactic:'等待起滑',advice:'',why:'',rescue:''
 })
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
// Authoritative room physics and the predicted client both use rider positions.
// Test in the leader's frame so following a curved line still works. At 20 Hz
// project the last snapshot only over the room's short input jitter buffer.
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
// Uses the same snapshot time as drafting. The boost must be earned on snow.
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
 // A burst is an opportunity. Only award the pass after crossing the
 // drafted rider's longitudinal position, with a small margin for jitter.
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
// Count a clean press only once per stretch. A real lip can chain immediately.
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
// Count short arcs from the board's measured pressure/slip and travel.
// A direction flick, a long traverse, and the two halves of one arc are
// not three turns. No energy, career gates or race time are awarded here.
function readTurns(s,ground,hard,dt){
 const tilt=abs(s.edge),slip=abs(s.slip);
 // A full carve passes through the same angle briefly. Its continuing
 // pressure must not count as a shallow roll on the way to a deep edge.
 if(!ground||s.t-s.beatAt>1.05||tilt>.79)s.beats=0;
 const type=!ground?0:hard&&abs(s.drive)<.76&&tilt>.205&&tilt<.76&&slip<.105?1:
  !hard&&tilt<.16&&slip>.285&&slip<.95?2:0;
 const side=sg(type===1?s.edge:s.slip);
 if(!type||type!==s.pendingArc||side!==s.pendingSide){
  s.pendingArc=type;s.pendingSide=side;s.settledArc=0;s.arcTravel=0;s.countedArc=false
 }
 if(!type)return;
 s.settledArc+=dt;s.arcTravel+=s.speed*dt;
 if(s.settledArc<.115||s.arcTravel<.85||s.countedArc)return;
 s.countedArc=true;
 if(s.beats&&type===s.rhythm&&s.beatSide===side)return;
 s.beats=s.beats&&type===s.rhythm&&s.t-s.beatAt>=.235?s.beats+1:1;
 s.beatAt=s.t;s.rhythm=type;s.beatSide=side
}
// Count a complete burst and a short run-out in simulation time. Braking
// clears boost early, so it must not create a successful practice result.
const boostViewed=s=>s.boostEnd!=null&&!s.boost&&s.t-s.boostEnd>=.45;
function step(s,u,dt=DT,pack=null){
 if(s.visit)return;
 const racing=matchType==='race'||matchType==='lan';
 s.flowRate=0;
 if(s.finished)return;
 // Presentation only. Filter the skier's mass on the fixed clock so a
 // reversal is smooth at any frame rate, including when seeking a replay.
 if(alpineMode)s.skiArc=s.air||s.fall||s.onBox?0:approach(s.skiArc??s.edge,s.edge,17,dt);
 if(s.firstSlide?.lip){
  // Assist only the approach. Slow to a waiting point if the player is still
  // reading. The actual lip, flight, and landing use the normal park physics.
  if(s.stop){
   if(!(u.y<-.35))return;
   s.stop=false;s.speed=8
  }
  const gap=s.firstSlide.lip-s.d;
  u={...blank(),jump:u.jump&&!s.jumps};
  s.safe=.25;
  if(!s.jumps&&s.lipLift<.12&&!u.jump){
   s.charging=0;
   s.speed=Math.min(s.speed,Math.max(0,gap-10)*1.65);
   if(gap<10.1){s.speed=0;return}
  }else if(!s.jumps)s.speed=Math.max(s.speed,8)
 }else if(s.firstSlide){
  // A sheltered practice strip. Never run out of hill while reading a cue.
  const g=s.firstSlide;
  if(s.stop){
   if(!(u.y<-.35))return;
   s.stop=false;s.speed=4.6;g.idle=0
  }
  u={...blank(),x:u.x,y:u.y,edge:u.edge};
  // Once the thumb actually engages the edge, make a short drag sufficient
  // to hold it at practice speed. The full arc still has to be ridden.
  const turning=g.part<3&&u.edge&&abs(u.x)>.265&&g.side*u.x<=0;
  if(turning)u.x=sg(u.x)*Math.max(.58,abs(u.x));
  if(turning&&g.idle>3)s.speed=Math.max(3.6,s.speed);
  g.idle=turning||u.y>=.6?0:g.idle+dt;
  s.safe=.25;
  if(g.idle>3){
   s.speed=Math.max(0,s.speed-dt*7);
   if(!s.speed)return
  }
 }
 if(s.rescueAge!=null){
  s.rescueAge=Math.min(3,s.rescueAge+dt);
  if(s.rescueReady){
   // Only the flyby advances until the player deliberately pushes off.
   if(!(u.y<-.35))return;
   s.rescueReady=s.stop=false;s.speed=9;s.safe=rescueSeconds;s.rescueUntil=s.t+rescueSeconds
  }
 }
 if(matchType==='adventure'){
  extendJourney(s.d);
  if(typeof lodgeApproach==='function'&&lodgeApproach(s,u,dt))return
 }

 s.styleTime=Math.max(0,s.styleTime-dt);
 s.linkTime=Math.max(0,s.linkTime-dt);s.pumpTime=Math.max(0,s.pumpTime-dt);s.surge=Math.max(0,s.surge-dt);
 if(s.boost>0&&s.boost<=dt&&s.boosts)s.boostEnd=s.t+dt;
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
 // A sustained edge is safe to resume after getting up. Require a fresh
 // press only for held tricks, which would otherwise launch on recovery.
 if(s.blocked&&!(u.jump||u.load))s.blocked=false;
 if(!u.jump)s.jumpLatch=false;
 let x=clamp(u.x,-1,1),y=u.y,brake=y>=.6&&!s.air,ax=abs(x),edge=u.edge&&!s.blocked&&!brake,jump=u.jump&&!s.blocked&&!brake&&!s.jumpLatch,load=s.blocked||brake||jump?0:u.load;
 // A tap queues a full press and release. A second tap commits to the next half turn.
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
 // Buffer a deliberate tuck for the last 0.15 s before landing. Holding
 // straight through the whole jump cannot repeatedly trigger a pump.
 s.tuckTap=(y<-.62&&s.old.y>=-.62) ? .15 : Math.max(0,s.tuckTap-dt);
 s.ice=!s.air&&(icy(s.x,s.d)||onGlaze(s.x,s.d));
 s.powder=matchType==='adventure'?!s.air&&wildPowder(s.d):course.zone>0&&!s.air&&features.some(f=>f.kind==='powder'&&abs(s.d-f.d)<=36&&abs(contact(s)-f.off)<f.r);
 if(matchType==='adventure'&&s.d>=1440&&!quietSlope(s.d)){
  const {storm,wind,force}=skyWeather(s.d);
  if(s.air&&!s.glide)s.x+=wind*dt*1.65;
  if(force>.52&&!s.air){
   if(storm===4||stretch(journeyStage(s.d)).place===10)s.powder=true;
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
   s.energy=s.energyRemainder=0;s.boost=s.boostTotal=linked?2.8:2.35;s.boosts++;s.boostEnd=null;s.boostLinked=linked;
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
 // Unweight as soon as the rider pushes back. A change of edge should
 // not wait for both the input filter and the board to cross zero.
 const planted=!s.air&&!s.foot&&!s.charging&&!s.delay&&!load&&!jump;
 const counter=x*s.drive<-.001||x*s.edge<-.002;
 const steerRate=planted?(brake||ax<.055?17.6:(counter?22:12.2)*feel):(ax>.08?9.3*feel:12.2);
 s.drive=approach(s.drive,brake?0:x,steerRate,dt);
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
  // Match the remaining airtime, including a late input after an automatic takeoff.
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
   if(matchType==='adventure'&&(angle>15||u.grab))s.flipChain=0;
   if(angle>35){s.delay=.24;s.chain=s.combo=0}
   else{
    let imperfect=angle>15||u.grab,grab=s.grabTime>.23;
    if(imperfect){s.speed*=.78;s.stumble=.7;s.chain=Math.round(s.chain*.7)}
    add(s,s.airName+(n?' '+abs(n)*180+'°':'')+(grab?' · 抓板':''),Math.round((80+(s.somersault?420:0)+abs(n)*110+(grab?120:0)+(s.chargeType?50:0))*(imperfect?.7:1)),imperfect?'侧滑落地':'稳稳落地');s.tricks++;if(abs(n)>=1&&angle<=15&&!u.grab){s.cleanAt=s.d;if(racing&&!s.boost)s.pumpTime=.55}if(!imperfect){
     s.cleanAir=(s.cleanAir||0)+1;if(s.somersault)s.inversions++;
     // Only a landed large kicker counts. A glide, a flat pop and a missed
     // landing never displace the best take, even with a high spin count.
     if(s.takeoff>1.4){
      const skill=abs(n)+(s.somersault?4:0)+(grab?.8:0)+(s.fromButter?.45:0);
      const title=s.somersault?flipName(s.somersault):n?abs(n)*180+'°':grab?'抓板':'';
      markMoment(s,20+skill+.3*s.airtime,'大跳台'+(title?' '+title:''),'jump')
     }
     if(matchType==='adventure'){
      s.flipChain=s.somersault?s.flipChain+1:0;s.bestChain=Math.max(s.bestChain,s.flipChain);
      if(s.somersault||abs(n)>=2)markMoment(s,7,s.somersault?'空翻落稳':'转体落稳');
      if(s.takeoff>1.4){s.burst=.72;gain(s,8)}
     }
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
 // Edge assist follows deliberate input only. It cannot turn a straight board,
 // lift a rider over an obstacle or rescue a wrong-side approach.
 const bend=matchType==='adventure'&&engaged?nextBend(s.d):null;
 // A diagonal skid is an explicit request to shed speed, even at a bend.
 if(bend&&y>.25)s.tapEnd=0;
 const guideBend=bend&&!edge&&!brake&&!s.blocked&&!s.stop&&y<=.25;
 if(guideBend&&s.d<1090){
  if(x*bend.side>.22){s.tapGate=bend.d;s.tapEnd=s.t+.32}
  else if(ax>.1)s.tapEnd=0;
  else if(s.tapGate===bend.d&&s.t<s.tapEnd){x=bend.side*.64;go=x;ax=.64}
 }
 const assisted=guideBend&&x*bend.side>.16;
 if(assisted){edge=true;go=sg(x)*Math.max(.58,abs(go))}
 const hard=edge&&engaged&&ax>.075;
 const roll=hard&&s.edge*x<-.001;
 const desired=hard?(roll?mix(go,x,.47):go):0;
 if(roll&&abs(s.edge)>.075)s.rollOver=.26;
 s.turnLoad=approach(s.turnLoad,hard&&!roll?clamp(abs(s.edge)*s.speed/14):0,roll?15:6.8,dt);
 const speedRatio=clamp(s.speed/7.2);
 if(hard&&!assisted&&ax>(s.ice?.79:.45)&&s.speed>3.33&&s.slip*x<0&&abs(s.slip)>(s.ice?28:18)*rad)s.bank=sg(x);
 if(!hard||x*s.bank<.45)s.bank=0;
 if(s.bank)flag('catch','松刃 · 方向回中',.24,'换刃卡雪','先松开旧刃，收住横滑再反向压刃',s.bank);
 // Releasing a carve must not turn the residual steering into a skid.
 const feather=smooth(.02,.16,ax);
 // Feather the tail across the fall line without forcing the board to stop.
 // The board pivots more than the line of travel; release pressure to regrip.
 const skid=engaged&&!brake&&!hard&&!s.onBox?smooth(.25,.57,y)*smooth(.12,.61,ax):0;
 if(!s.bank)s.slip=approach(s.slip,!engaged?0:brake?(sg(s.slip||s.yaw||1)*1.23):hard?go*.026:go*(.61+.29*skid)*feather,brake?7.3:9+6*skid,dt);
 const edgeRate=roll?14.6:hard?10.65-1.3*s.turnLoad:12.8;
 s.edge=approach(s.edge,desired*speedRatio,edgeRate,dt);
 let gripSpeed=s.speed;
 {
  if(hard&&s.speed>16.8)s.speed=approach(s.speed,16.8,3.25*abs(s.edge),dt);
  gripSpeed=Math.min(17.6,s.speed);
 }
 // A short correction on ice should drift, not cost a heart. Reserve
 // the fall for sustained full steering at speed, with time to recover.
 const strain=hard?(gripSpeed/(s.ice?15.8:16.65))**2*abs(go)*(s.ice?1.17:1):0;
 if(strain>1){s.slip=approach(s.slip,(s.ice?.26:.38)*go,11,dt);s.stumble=.52}
 if(s.ice&&strain>1.15&&!brake&&!assisted){
  flag('grip','冰面打滑 · 松开方向或刹车',1.14,'冰面失抓','进蓝冰前先减速，轻推方向，别一直推到底',sg(s.edge))
 }else if(!s.ice&&strain>1.15)flag('grip','抓地不足 · 收小转向',.55,'高速失抓','入弯先控速，减小转向幅度',sg(s.edge));
 s.low=approach(s.low,brake?1:0,10,dt);
 s.tuck=approach(s.tuck,engaged&&!brake&&(y<-.62||s.boost>0)&&ax<.34?1:0,6,dt);
 let carving=hard&&abs(s.slip)<.14&&abs(s.edge)>.27&&strain<1.07,sign=sg(s.edge);
 // Time on edge is independent of gate positions and the render frame rate.
 const flowing=edge&&engaged&&!jump&&!s.boost&&!s.stop&&s.speed>1.8&&!s.bank&&strain<1.07&&abs(s.slip)<.18;
 if(flowing)edgeCharge(s,assisted?CHARGE.glide:carving?CHARGE.carve+(s.powder?10:0):CHARGE.glide,dt);
 readTurns(s,engaged&&!s.impact&&!s.onBox&&!s.stop&&!s.bank&&!brake&&!assisted&&strain<=1&&s.speed>1.8,hard,dt);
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
  const pushSpeed=s.speed;
  let turn=(hard?s.edge:go*(.25+.47*feather)*(1-.27*skid))*speedRatio;
  if(s.powder){
   turn*=.81;
   // The event corridor has been tracked out. Keep deeper drag in the open powder.
   if(!carving)s.speed*=Math.exp(-dt*(matchType==='adventure'&&s.sight===1&&s.sightStage===journeyStage(s.d)?.052:.19))
  }
  // Dissipate sideways momentum progressively while crossing the fall line.
  // Retain a longer tail on ice and the original radius on a sustained edge.
  const oppose=smooth(.002,.105,-s.yaw*x);
  const release=mix(1.39,s.ice?1.57:1.96,(1-feather)*smooth(8,13,s.speed));
  const damp=brake?2.25:mix(release,hard?.87:1.6,smooth(.04,.16,abs(turn)))+oppose*(s.ice?.36:.92)+.63*skid;
  if(ax>.05||brake||s.foot||s.charging)s.wallLock=0;
  let assist=s.wallLock>0?Math.atan((centerAt(s.d+12)-centerAt(s.d))/12)-sg(contact(s))*.43:0;
  // Ease the board back into a curving run after a trick. Only nudge a
  // neutral stick if the projected line is about to run out of snow.
  const learningBoost=s.boost&&(matchType==='school'||s.practiceIndex===1&&s.drillWon!==1);
  if((s.styleTime||learningBoost)&&ax<.05&&!brake&&!s.wallLock){
   const look=clamp(s.speed,14,25),ahead=s.d+look,dx=centerAt(ahead)-s.x;
   const margin=halfAt(ahead)-abs(dx);
   if(margin<7)assist=clamp(Math.atan2(dx,look)*smooth(7,1,margin)*1.35,-.68,.68)
  }
  s.wallLock=Math.max(0,s.wallLock-dt);
  s.yaw=clamp(s.yaw+dt*(turn*feel*(hard&&(matchType==='free'||matchType==='career')?(boardID===1?1.105:boardID===2?.91:1):1)*(hard?(s.ice?.89:1.11+.11*s.turnLoad):1.49)-(s.yaw-assist)*damp),-1.06,1.06);
  if(bend&&hard)bendGuide(s,bend,x,dt,!!u.edge)
  // The sheltered runout carries speed through a clean arc. Braking
  // still uses the normal friction and a stationary board stays put.
  const glideBlend=matchType==='adventure'&&!brake&&quietSlope(s.d)?eveningLight(s.d):0;
  const arcCarry=glideBlend?clamp(abs(s.edge)*4+abs(s.yaw)*7):0;
  const drag=(.01305-.0056*s.tuck)*(1-glideBlend*(.18+.32*arcCarry)*(1-.68*s.tuck));
  // Feather a brushed turn at low speed so it can be linked without a full stop.
  const scrub=4.85+skid*mix(-2.65,s.ice?.52:1.78,smooth(3.6,8.6,s.speed));
  s.speed=clamp(s.speed+dt*((2.67+(-slopeAt(s.d)-.125)*9.81)*Math.cos(s.yaw)-drag*s.speed*s.speed-(brake?(s.rockD?13.5:10.4)+Math.max(0,-slopeAt(s.d)-.32)*12:abs(s.slip)*scrub)-abs(s.edge)*.36),0,26);
  if((s.boost||s.burst||s.lineBoost||s.surge||s.styleTime)&&!brake){
   const target=Math.max(s.styleTime?s.styleCap:0,s.boost?24.3:0,s.surge?s.surgeCap:0,s.lineBoost?22.8:0,s.burst?20.9:0);
   const max=mix(target,Math.min(16.6,target),clamp(abs(s.edge)*1.18));
   let drag=Math.max(.28,1-abs(s.edge)*.7-abs(s.slip)*.6);
   if(s.speed<max)s.speed=approach(s.speed,max,(s.styleTime?2.4:s.boost?1.77:s.surge?1.9:1.49)*drag,dt)
  }
  // At walking pace the first push must overcome side-slip friction,
  // especially when steering away from a guest on a flat glacier.
  if(matchType==='adventure'&&!brake&&!s.rockD&&(!s.stop||y<-.3||ax>.12)&&s.speed<5)
   s.speed=Math.min(5,Math.max(s.speed,pushSpeed+dt*3.6));
  if(s.firstSlide)s.speed=Math.min(s.firstSlide.lip?12:7.5,s.speed);
  if(brake&&s.speed<.2){s.stop=true;s.speed=0}
  if(s.stop&&(s.rockD||!(y<-.3||ax>.12)))s.speed=0;else s.stop=false;
  s.tactic=s.onBox?'道具平衡':s.beats>=3&&s.t-s.beatAt<.76?(s.rhythm===1?'连续滚刃':'搓雪小回转'):s.powder&&carving?'粉雪浮滑':s.boost&&ax<.34?'收身冲刺':brake?'搓雪刹停':s.stop?'停稳':s.tuck>.4?'收身加速':carving?(abs(s.edge)>.73?'深弧刻滑':'走刃'):hard?'立刃':s.flowRate?'蓄能滑行':abs(go)>.14?'搓雪转弯':'顺坡直滑';
 }else{
  if(!s.air)s.yaw=approach(s.yaw,0,.8,dt);
  s.edge=approach(s.edge,0,10,dt);if(s.charging)s.tactic='蓄力起跳';
 }
 // A fast flat base chatters on steeps. Give time to release the tuck or set a shallow edge.
 const pitch=-slopeAt(s.d);
 const flat=matchType!=='school'&&(matchType!=='adventure'||s.d>=sector&&!quietSlope(s.d))&&engaged&&!s.safe&&!brake&&!s.onBox&&!s.lipLift&&ax<.105&&abs(s.edge)<.1&&s.speed>(s.ice?22:17.6)&&(pitch>.22||s.tuck>.6);
 s.flatRun=flat?Math.min(5,s.flatRun+dt*(.72+clamp(pitch)*1.4+clamp((s.speed-18)/10))):Math.max(0,s.flatRun-dt*(brake||ax>.14?6:2));
 if(flat&&s.flatRun>2.8){
  s.stumble=Math.max(s.stumble,.22+.18*Math.sin(31*s.t));
  flag('flat','高速直板 · 轻转或刹车',1.35,'直板失稳','高速时轻推方向带刃，入陡坡前先减速',sg(Math.sin(s.d)))
 }
 const prev=s.d,oldX=s.x;
 const cosYaw=Math.cos(s.yaw),run=s.speed*dt/Math.hypot(1,cosYaw*slopeAt(prev));
 s.x+=Math.sin(s.yaw)*run;s.d+=cosYaw*run;s.peak=Math.max(s.peak,s.speed);
 // Do not count recovery movement or correction after hitting a rail.
 // The approach to a retried jump has already earned distance and energy.
 const credited=Math.max(prev,s.rescueLedger?.at||0);
 if(s.speed>.2&&!s.stop){
  s.snowTicks++;
  const fraction=credited>prev?(s.d<=credited?0:(s.d-credited)/(s.d-prev)):Math.min(1,(TOTAL-prev)/(s.d-prev||1));
  s.snowMeters+=s.speed*dt*fraction;
 }
 if(matchType==='adventure'){
  s.gap=Math.min(60,s.gap+s.d-prev);
  // Spread the former 25 energy refill along the trail, without a checkpoint.
  const earned=Math.floor(s.d/14.4)-Math.floor(credited/14.4);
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
  // Deflect along the guardrail. A fixed world-space angle can pin a
  // slow rider to the outside of a narrowing hairpin on every tick.
  const rail=d=>centerAt(d)+sg(offset)*halfAt(d);
  s.yaw=clamp(Math.atan((rail(s.d+3)-rail(s.d))/3)-sg(offset)*.36,-1.04,1.04);s.wallLock=.9;s.speed*=.72;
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
