
function runWhiteArc(initialRig){
'use strict';
const controlsSkin=document.createElement('link');controlsSkin.rel='stylesheet';controlsSkin.fetchPriority='low';controlsSkin.href="static/controls.css?v=290f7c8a5b3744";controlsSkin.onerror=()=>{controlsSkin.onerror=null;controlsSkin.href+='&retry=1'};document.head.appendChild(controlsSkin);
const netSkin=document.createElement('link');netSkin.rel='stylesheet';netSkin.fetchPriority='low';netSkin.href="static/net.css?v=8e5e923c3b8055";netSkin.onerror=()=>{netSkin.onerror=null;netSkin.href+='&retry=1'};document.head.appendChild(netSkin);
const menusSkin=document.createElement('link');menusSkin.rel='stylesheet';menusSkin.fetchPriority='low';menusSkin.href="static/menus.css?v=0ba947cbc94fe0";menusSkin.onerror=()=>{menusSkin.onerror=null;menusSkin.href+='&retry=1'};document.head.appendChild(menusSkin);
const shopSkin=document.createElement('link');shopSkin.rel='stylesheet';shopSkin.fetchPriority='low';shopSkin.href="static/shop.css?v=961faceb406e59";shopSkin.onerror=()=>{shopSkin.onerror=null;shopSkin.href+='&retry=1'};document.head.appendChild(shopSkin);
const sportsSkin=document.createElement('link');sportsSkin.rel='stylesheet';sportsSkin.fetchPriority='low';sportsSkin.href="static/sports.css?v=34f59e1a882211";sportsSkin.onerror=()=>{sportsSkin.onerror=null;sportsSkin.href+='&retry=1'};document.head.appendChild(sportsSkin);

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
let alpineMode=false;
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
const itinerariesByName=[
{name:'白桦灯谷',land:[9,6,4,10,3,0],next:[2,3]},
{name:'蓝冰天脊',land:[8,11,5,7,2,1],next:[4,5]},
{name:'渔火冰港',land:[10,4,6,9,0,3],next:[0,3]},
{name:'雾杉深谷',land:[3,9,0,6,4,10],next:[2,0]},
{name:'风蚀雪丘',land:[7,1,2,8,11,5],next:[1,5]},
{name:'云海悬道',land:[11,5,8,1,7,2],next:[4,1]},
{name:'极光秘境',land:[0,2,9,10,8,7],next:[2,5]}
];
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
function scenerySeam(d){
const seam=trailSeam(d),lip=routeAt(d+110)?.at;
return lip!=null&&abs(lip-d)<abs(seam-d)?lip:seam
}
const forkRun=124, forkSpan=38, forkLanes={low:-1,high:1,secret:-2};
function forkFan(z){
return forkSpan*smooth(0,forkRun,z-forkChoice)
}
function mountainX(d){
const path=routeAt(d+forkRun);
if(!path)return 0;
return path.origin+forkLanes[path.lane]*forkFan(d-path.at+forkChoice+forkRun)
}
function routeDrop(path,d){
const run=Math.max(0,d-path.at);
return path.base+path.drop*smooth(0,300,run)+path.grade*(run>70?run-35:run*run/140)
}
function trailOptions(d){
const prior=routeAt(d);
if(!prior)return [0,1];
if(d<4320)return itinerariesByName[prior.id].next;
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
terrainDirtyFrom=Math.min(terrainDirtyFrom,Math.floor(at/80)*80);
const resume=legStart(stage+1);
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
return Math.min(legStart(6*lap+6)-19,start+495+snowHash(lap,191)%212)
}
function meeting(lap){
const plan=routePlan(lap);
if(plan.meet)return plan.meet;
const fork=routeDoor(lap),road=routeAt(legStart(lap*6)),h=snowHash(lap,(road?.key||0)^7149);
let at=lap<2?354+lap*2160:fork-44-(h>>>11)%19;
if(lap>=2&&h%3!==1){
for(let j=plan.roles.indexOf(2)-1;j>=0;j--){
const stage=lap*6+j;
if(plan.layouts[j].place<0||legSpan(stage)<436)continue;
at=legStart(stage+1)-145-(h>>>15)%18;break
}
}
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
const variant=[0,2,3,1,0,3][q.id];
s.lastDrop=q.target;s.dropX=q.x;s.lastChest=q.skill==='chest';s.lastRecipient=q.id;
s.reunion={at:replyAt(q.landing),variant,who:q.who,id:q.id}
}

const passageNames=['蓝冰峡门','雪松木廊','风电山口','悬索断桥','星轨天文台','热泉石谷','浮空船坞','雪港吊运场'];
const passageSkills=['穿冰隙','收身过梁','顶风走线','跨越断桥','捕捉星光','避开热泉','跃过光环','避让吊箱'];
const passageIcons=[13,1,5,0,15,17,19,9];
const passageMask=(1<<passageNames.length)-1;
const passageCount=bits=>(bits&passageMask).toString(2).split('1').length-1;
function passagePlan(stage,role,h){
const lap=Math.floor(stage/6);
if(lap<2)return null;
const crossing=role===5&&lap%4!==1;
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
function rolesFor(lap){
const row=[0,1,2,3,4,5];
if(lap>=2){
for(let i=5;i>0;i--){
const j=snowHash(lap,i+110)% (i+1);
[row[i],row[j]]=[row[j],row[i]]
}
if(row[0]===3)[row[0],row[3]]=[row[3],row[0]];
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
const cliff=order.indexOf(2);[order[cliff],order[2]]=[order[2],2];
if(order[1]===1)[order[1],order[5]]=[order[5],order[1]]
}
for(const k of order)height.push(height[height.length-1]+drops[k]);
if(itineraries.size>=4)itineraries.delete(itineraries.keys().next().value);
const roles=rolesFor(block);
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
const woods=i===0?5.6*smooth(46,84,z)*smooth(151,109,z):0;
const junction=routeAt(d),land=trailLand(d);
const blend=junction?forkBlend(d,junction)*smooth(0,68,Math.min(z,len-z)):0;
const shaped=(terrainWidths[land]-wildWidths[k]+(trailStories?.region(junction)?.width||0)+(land===9?1.25*Math.sin(z/16):0))*blend;
const w=contour-woods+shaped+mix(wildWidths[k],wildWidths[wildZone(legStart(i+1))],smooth(len-45,len,z))-2.1*smooth(76,35,abs(z-212))-.8*smooth(400,3100,d)
if(shape.pass){
const hw=[9.4,9.7,11,7.75,12.8,10.5,12,10.2][shape.pass.id];
return mix(Math.max(w,8),hw+.52*Math.sin(z/29),smooth(0,65,Math.min(z,len-z)))
}
if(shape.role===2&&i>=12)return Math.max(9.8,mix(w,Math.max(14,w),smooth(0,38,z)*smooth(212,166,z)));
if(shape.role===3&&i>=12)return Math.max(8,w-2.8*smooth(60,118,z)*smooth(247,177,z));
const safeWidth=mix(w,Math.max(w,shape.place>=0?10.7:9.8),blend);
return shape.place<0?safeWidth:mix(safeWidth,Math.max(10.6,safeWidth),smooth(0,52,z)*smooth(300,240,z))
}
const wildGrade=drops.map((drop,k)=>((k===4?2.8:7.49)*TWO-drop)/sector);
function wildElevation(d){
const stage=journeyStage(Math.max(0,d)),block=Math.floor(stage/6),plan=routePlan(block);
const k=plan.order[stage%6],z=d-legStart(stage),len=legSpan(stage),w=TWO*z/len;
const undulation=k===4?2.8*Math.sin(w):2.2*Math.sin(2*w)+1.03*Math.sin(3*w);
let y=-block*386-plan.height[stage%6]-drops[k]*z/len+undulation+trailRelief(d,z,len);
if(stage===0){
y+=.83*smooth(0,27,z)*smooth(82,36,z)
+3.83*smooth(269,316,z)*smooth(346,316,z)
}else if(stage===1){
y+=1.52*smooth(86,136,z)*smooth(190,136,z)-1.24*smooth(188,235,z)*smooth(279,235,z)
}else if(stage===2){
y+=2.42*smooth(3,55,z)*smooth(92,55,z)
}else if(stage>=6&&k!==4&&plan.roles[stage%6]===1&&plan.layouts[stage%6].place<0){
const u=z/len;
y+=1.57*smooth(.18,.33,u)*smooth(.53,.33,u)-1.2*smooth(.53,.68,u)*smooth(.84,.68,u)
}
const offset=z<len/2?z:z-len;
if(abs(offset)<32&&d>offset){
const other=wildZone(d-offset+(offset>=0?-1:0));
y+=(wildGrade[other]*sector/legSpan(stage+(offset>=0?-1:1))-wildGrade[k]*sector/len)*.5*offset*(1-abs(offset)/32)**2
}
return y
}
const events=['夜行列车','冰河破晓','山谷救援'];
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
function takeKit(s,d,patrol=false){
if(s.finished||s.fall||!s.hearts||s.lastKit>=d||s.rescueLedger?.at>=d)return;
s.lastKit=d;s.supplies++;s.chime++;
const heal=restoreHeart(s);
if(!heal)s.travelBonus+=10;
const stock=heal?'剩余补血 '+(medLimit-s.healed)+' 次':s.healed>=medLimit?'补血已用完':'生命已满';
note(s,heal?'生命 +1':'雪币 +10',stock+(patrol?' · 追橙烟':heal?'':' · 补给奖励'),1.35)
}
const expeditionAt=lap=>lap<2?lap*2160+1738:legStart(lap*6+routePlan(lap).roles.indexOf(5))+53;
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
const jetTime=d=>stretch(journeyStage(d)).storm===4?12.4:wildZone(d)===1?11.3:10.2;
const trailActs=['雪地牵引','恐龙出逃','压雪车飞台','全员入镜','热气球谷','雪狐救援','双板小队','飞越山屋','追逐冰裂','冰瀑长廊','雪松低头','风口雪桥'];
function markMoment(s,weight,label,shot='event'){
if(weight>(s.starValue||0)||shot==='event'&&weight===s.starValue&&s.t-s.starAt>9){
s.starAt=s.t;s.starName=label;s.starValue=weight;s.starShot=shot
}
}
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
const classTravel=s=>(s.t-s.classAt)*s.classPace;
const classCount=5,classDelay=8.8;
function classPassing(s){
if(s.classOrigin==null||s.d<s.classOrigin||s.d>=s.classOrigin+162)return false;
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
function stormDebris(i){return i>0&&stretch(i-1).storm===1}
function fractureRate(i){return stormDebris(i)?12.45:11.6}
function soundMark(s,key){
s.soundKey=key;s.soundAt=s.t
}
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
function snowHash(i,salt=0){
let h=journeySeed^Math.imul(i+37,0x9e3779b1)^Math.imul(salt+5,0x85ebca6b);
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
if(path&&stage===3)turns=path.id===1?[135,180,222]:[158,218];
const pass=passagePlan(stage,role,h);
if(pass)turns=[];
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
const holdingBend=(s,f)=>s.carveSeal===f.d&&s.edge*f.side>.15;
function bendCue(s,f,touch){
const left=f.side<0,dir=left?'左':'右';
const action=holdingBend(s,f)?'✓ 稳住'+dir+'弯':touch?'向'+dir+'推杆':'按住 '+(left?'A':'D');
return (left?'← ':'')+action+(left?'':' →')+'　'+Math.ceil(f.d-s.d)+' m'
}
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
if(s.edge*f.side<.1||steer*f.side<.15)return;
const wanted=clamp(Math.atan2(f.x-s.x,Math.max(7,left)),-.8,.8);
s.yaw=approach(s.yaw,wanted,8,dt)
}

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
for(const [i,at] of shape.turns.entries()){
const span=i?at-shape.turns[i-1]:stage===1?40:48;
const r=stage===0?7:Math.max(3.95,5.6-stage*.16);
place(at,'bend',r,0,{side:shape.sign*(i%2?-1:1),span,warmup:stage===0})
}
if(stage>=12){
const length=legSpan(stage),lap=Math.floor(stage/6);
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
const pursuitSpeed=s.hunt==='wolf'?15.25+Math.min(2,stage*.075)-(s.powder?1.5:0):14.5+Math.min(5,stage*.45);
if(s.freeze<=0)s.gap-=pursuitSpeed*dt;
if(s.gap<=0&&!s.safe&&!s.glide){
const wolf=s.hunt==='wolf';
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
function steerPad(u,k,now=null){
const a=abs(k.x),dead=.068+.073*smooth(.46,.92,abs(k.y));
const travel=clamp((a-dead)/(1-dead));
u.x=sg(k.x)*travel*(1+.155*(1-travel));
let threshold=k.braking?.51:.60+.12*smooth(.48,.96,a);
if(now!==null){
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
function readTurns(s,ground,hard,dt){
const tilt=abs(s.edge),slip=abs(s.slip);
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
const boostViewed=s=>s.boostEnd!=null&&!s.boost&&s.t-s.boostEnd>=.45;
function step(s,u,dt=DT,pack=null){
if(s.visit)return;
const racing=matchType==='race'||matchType==='lan';
s.flowRate=0;
if(s.finished)return;
if(alpineMode)s.skiArc=s.air||s.fall||s.onBox?0:approach(s.skiArc??s.edge,s.edge,17,dt);
if(s.firstSlide?.lip){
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
const g=s.firstSlide;
if(s.stop){
if(!(u.y<-.35))return;
s.stop=false;s.speed=4.6;g.idle=0
}
u={...blank(),x:u.x,y:u.y,edge:u.edge};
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
const bend=matchType==='adventure'&&engaged?nextBend(s.d):null;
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
const feather=smooth(.02,.16,ax);
const skid=engaged&&!brake&&!hard&&!s.onBox?smooth(.25,.57,y)*smooth(.12,.61,ax):0;
if(!s.bank)s.slip=approach(s.slip,!engaged?0:brake?(sg(s.slip||s.yaw||1)*1.23):hard?go*.026:go*(.61+.29*skid)*feather,brake?7.3:9+6*skid,dt);
const edgeRate=roll?14.6:hard?10.65-1.3*s.turnLoad:12.8;
s.edge=approach(s.edge,desired*speedRatio,edgeRate,dt);
let gripSpeed=s.speed;
{
if(hard&&s.speed>16.8)s.speed=approach(s.speed,16.8,3.25*abs(s.edge),dt);
gripSpeed=Math.min(17.6,s.speed);
}
const strain=hard?(gripSpeed/(s.ice?15.8:16.65))**2*abs(go)*(s.ice?1.17:1):0;
if(strain>1){s.slip=approach(s.slip,(s.ice?.26:.38)*go,11,dt);s.stumble=.52}
if(s.ice&&strain>1.15&&!brake&&!assisted){
flag('grip','冰面打滑 · 松开方向或刹车',1.14,'冰面失抓','进蓝冰前先减速，轻推方向，别一直推到底',sg(s.edge))
}else if(!s.ice&&strain>1.15)flag('grip','抓地不足 · 收小转向',.55,'高速失抓','入弯先控速，减小转向幅度',sg(s.edge));
s.low=approach(s.low,brake?1:0,10,dt);
s.tuck=approach(s.tuck,engaged&&!brake&&(y<-.62||s.boost>0)&&ax<.34?1:0,6,dt);
let carving=hard&&abs(s.slip)<.14&&abs(s.edge)>.27&&strain<1.07,sign=sg(s.edge);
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
if(!carving)s.speed*=Math.exp(-dt*(matchType==='adventure'&&s.sight===1&&s.sightStage===journeyStage(s.d)?.052:.19))
}
const oppose=smooth(.002,.105,-s.yaw*x);
const release=mix(1.39,s.ice?1.57:1.96,(1-feather)*smooth(8,13,s.speed));
const damp=brake?2.25:mix(release,hard?.87:1.6,smooth(.04,.16,abs(turn)))+oppose*(s.ice?.36:.92)+.63*skid;
if(ax>.05||brake||s.foot||s.charging)s.wallLock=0;
let assist=s.wallLock>0?Math.atan((centerAt(s.d+12)-centerAt(s.d))/12)-sg(contact(s))*.43:0;
const learningBoost=s.boost&&(matchType==='school'||s.practiceIndex===1&&s.drillWon!==1);
if((s.styleTime||learningBoost)&&ax<.05&&!brake&&!s.wallLock){
const look=clamp(s.speed,14,25),ahead=s.d+look,dx=centerAt(ahead)-s.x;
const margin=halfAt(ahead)-abs(dx);
if(margin<7)assist=clamp(Math.atan2(dx,look)*smooth(7,1,margin)*1.35,-.68,.68)
}
s.wallLock=Math.max(0,s.wallLock-dt);
s.yaw=clamp(s.yaw+dt*(turn*feel*(hard&&(matchType==='free'||matchType==='career')?(boardID===1?1.105:boardID===2?.91:1):1)*(hard?(s.ice?.89:1.11+.11*s.turnLoad):1.49)-(s.yaw-assist)*damp),-1.06,1.06);
if(bend&&hard)bendGuide(s,bend,x,dt,!!u.edge)
const glideBlend=matchType==='adventure'&&!brake&&quietSlope(s.d)?eveningLight(s.d):0;
const arcCarry=glideBlend?clamp(abs(s.edge)*4+abs(s.yaw)*7):0;
const drag=(.01305-.0056*s.tuck)*(1-glideBlend*(.18+.32*arcCarry)*(1-.68*s.tuck));
const scrub=4.85+skid*mix(-2.65,s.ice?.52:1.78,smooth(3.6,8.6,s.speed));
s.speed=clamp(s.speed+dt*((2.67+(-slopeAt(s.d)-.125)*9.81)*Math.cos(s.yaw)-drag*s.speed*s.speed-(brake?(s.rockD?13.5:10.4)+Math.max(0,-slopeAt(s.d)-.32)*12:abs(s.slip)*scrub)-abs(s.edge)*.36),0,26);
if((s.boost||s.burst||s.lineBoost||s.surge||s.styleTime)&&!brake){
const target=Math.max(s.styleTime?s.styleCap:0,s.boost?24.3:0,s.surge?s.surgeCap:0,s.lineBoost?22.8:0,s.burst?20.9:0);
const max=mix(target,Math.min(16.6,target),clamp(abs(s.edge)*1.18));
let drag=Math.max(.28,1-abs(s.edge)*.7-abs(s.slip)*.6);
if(s.speed<max)s.speed=approach(s.speed,max,(s.styleTime?2.4:s.boost?1.77:s.surge?1.9:1.49)*drag,dt)
}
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
const credited=Math.max(prev,s.rescueLedger?.at||0);
if(s.speed>.2&&!s.stop){
s.snowTicks++;
const fraction=credited>prev?(s.d<=credited?0:(s.d-credited)/(s.d-prev)):Math.min(1,(TOTAL-prev)/(s.d-prev||1));
s.snowMeters+=s.speed*dt*fraction;
}
if(matchType==='adventure'){
s.gap=Math.min(60,s.gap+s.d-prev);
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

let lodgeSite,lodgeLane,lodgePorch,waysidePrompt,lodgeApproach,visitAction,visitChoice,settleAtRoadside,roadDirection,hutMenu;
function installStops(){
({lodgeSite,lodgeLane,lodgePorch,waysidePrompt,lodgeApproach,visitAction,visitChoice,settleAtRoadside,roadDirection,hutMenu}=whiteArcWayside({inAdventure:()=>matchType==='adventure',trailStories,
mountainFolk,meeting,trailJob,takeErrand,snowHash,journeyStage,quietSlope,stretch,legStart,legSpan,
centerAt,halfAt,slopeAt,clamp,abs,smooth,approach,mix,resetSurges,bank,note,blank,
courierStep,trekStep,canHeal,restoreHeart,gain,savedLodge,profile:()=>save,
store:()=>{commit();return stored},
journey:()=>({seed:journeySeed,residents:villageHistory,roads:trailHistory,xp:Math.max(0,save.xp-runStartXP)})}))
}
function savedLodge(){
const p=save.hutStay,s=p?.ride,q=s?.errand;
const count=n=>Number.isSafeInteger(n)&&n>=0;
if(p?.version!==1||p.sport!==save.sport||!s||s.week!=null||s.finished||s.hearts<1||s.hearts>3||
!Number.isInteger(s.hearts)||!count(p.seed)||p.seed>=4294967296||!count(s.d)||s.d<1600||
s.speed!==0||s.stop!==true||s.lastLodge!==s.d||!count(s.healed)||s.healed>medLimit||
!Number.isFinite(s.energy)||s.energy<0||s.energy>100||
!Number.isFinite(p.xp)||!Number.isFinite(s.t)||!Number.isFinite(s.x)||s.visit?.kind!=='hut'||
s.visit.at!==s.d||!count(s.visit.stage)||typeof s.visit.name!=='string'||!s.visit.name||
!Array.isArray(p.residents)||!p.residents.every(count)||!Array.isArray(s.locals)||s.locals.length!==6||!s.locals.every(count)||
q&&(!count(q.id)||q.id>=6||!count(q.lap)||!count(q.step)||typeof q.route!=='string'||!/^[LRS]+$/.test(q.route)||q.step>q.route.length)||
!Array.isArray(p.roads)||!p.roads.every((r,i)=>r&&Number.isFinite(r.at)&&r.at<s.d&&
(!i||r.at>p.roads[i-1].at)&&itinerariesByName[r.id]&&Array.isArray(r.land)&&r.land.length===6&&
['low','high','secret'].includes(r.lane)&&r.land.every(n=>count(n)&&n<12)&&
[r.stage,r.key,r.grade,r.base,r.origin,r.drop].every(Number.isFinite)))return null;
return p
}
function restoreBreak(p,fromSolo){
const s=JSON.parse(JSON.stringify(p.ride));
villageHistory=p.residents.slice();
trailHistory.length=0;for(const r of p.roads)rememberRoad(r);
itineraries.clear();journeyNext=Math.max(0,journeyStage(s.d)-1);features=[];
s.previousBest=Math.max(s.previousBest||0,save.bestAdventure||0);
journeyFlag=s.previousBest>s.d?s.previousBest:0;
extendJourney(s.d);
s.fromSolo=!!fromSolo;s.visit.returning=true;s.old=blank();
runStartXP=save.xp-p.xp;
return s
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
function openingTexture(url,trees){
const texture=new T.CanvasTexture(null),image=new Image();
let preview,retried=false;
function fallback(){
clearTimeout(timer);
if(texture.image)return;
const c=document.createElement('canvas');
c.width=512;c.height=128;
const p=c.getContext('2d');
if(trees){
let n=771;
const noise=()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296);
for(let j=0;j<4;j++){
const x=64+128*j;
p.fillStyle='#21384c';p.fillRect(x-2,5,4,123);
for(let y=105;y>0;y-=2){
const side=noise()<.5?-1:1,w=side*(3+Math.pow(y/105,.8)*(33+j*6))*(.5+.5*noise());
for(let k=0;k<24;k++){
const a=k/24,X=x+w*a,Y=y+(3+noise()*4+10*a)*a;
p.fillStyle=k%3?'#20374a':'#375568';
p.fillRect(X-2,Y,5,3+noise()*6);
p.fillStyle=noise()<.35?'#b6cedf':'#6e8fab';
p.fillRect(X-2,Y-1,4,1+noise()*3)
}
}
}
}else{
const sky=p.createLinearGradient(0,0,0,95);
sky.addColorStop(0,'#031333');sky.addColorStop(.75,'#6c82a3');sky.addColorStop(1,'#facaaa');
p.fillStyle=sky;p.fillRect(0,0,c.width,c.height);
p.fillStyle='#304869';
for(let x=0;x<512;x++)p.fillRect(x,69+9*Math.sin(x*PI/32)+4*Math.cos(x*PI/8),1,80);
c.src=c.toDataURL()
}
preview=c;texture.image=c;texture.needsUpdate=true
}
const timer=setTimeout(fallback,1800);
image.onerror=()=>{
fallback();
if(retried||url.startsWith('data:'))return;
retried=true;
setTimeout(()=>{if(texture.image===preview)image.src=url+'&retry=1'},1200)
};
image.onload=()=>{
clearTimeout(timer);
if(texture.image&&texture.image!==preview)return;
if(preview)texture.dispose();
preview=null;texture.image=image;texture.needsUpdate=true
};
image.src=url;
return texture
}
const skyImg=openingTexture('static/quick-sky.webp?v=bb73189d268ac4',false);
const pineImg=openingTexture('static/quick-pine.webp?v=e96344907abed2',true);
skyImg.wrapS=T.RepeatWrapping;skyImg.anisotropy=2;pineImg.anisotropy=4;
let seed=1141;function rand(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
const col=c=>[(c>>16&255)/255,(c>>8&255)/255,(c&255)/255],dim=(a,v)=>a.map(f=>f*v);
function attr(geo,key,a,n){geo.setAttribute(key,new T.Float32BufferAttribute(a,n))}
const uniforms=values=>Object.fromEntries(Object.entries(values).map(([k,v])=>[k,{value:v}]));
const mountainAir=new Float32Array(4);
const mountainFlow=new Float32Array(2);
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
uniform vec4 arcAir;uniform vec2 drift;uniform sampler2D grain,previousVista;uniform float vistaMix,dayMix,dayNext,sunYaw;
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
float fleece=0.;
if(arcAir.x+arcAir.w>.001){
vec2 uv=vec2(dir.x+.42*dir.z,dir.y*3.8+.28*dir.x-.16*dir.z);
uv.x-=drift.x*.0049;
float vapor=texture2D(grain,uv*.0041).r;
uv.y+=vapor*.077;
float wisps=texture2D(grain,uv*.014).r+.54*texture2D(grain,uv*.041).r;
fleece=smoothstep(.65,1.32,vapor*.79+wisps*.62)*smoothstep(.055,.26,alt);
}
if(arcAir.x>.001){
float h=alt-.167;
vec2 delta=vec2(yaw-sunYaw,h);
float r=length(delta);
vec3 burn=mix(vec3(1.,.622,.368),vec3(.326,.37,.648),smoothstep(.0,.43,h+.13));
burn=mix(burn,vec3(.076,.148,.367),smoothstep(.29,.82,alt));
burn=mix(burn,vec3(1.,.66,.465),fleece*.76*exp(-abs(h-.105)*3.));
burn+=vec3(.24,.081,.023)*exp(-abs(h)*9.);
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
vec3 blue=mix(vec3(.994,.852,.668),vec3(.109,.348,.623),smoothstep(.086,.506,alt));
blue=mix(blue,vec3(.095,.194,.362),smoothstep(.47,.88,alt));
float sun=length(vec2(yaw+sunYaw,alt-.243));
blue=mix(blue,vec3(.995,.913,.847),fleece*.65);
blue=mix(blue,vec3(1.,.762,.462),.52*exp(-sun*4.8));
blue+=vec3(1.,.894,.729)*(.39*exp(-sun*14.)+.068*exp(-sun*3.3)+1.-smoothstep(.019,.022,sun));
co=mix(co,blue,arcAir.w*smoothstep(-.14,.09,alt));
}
co=mix(co,vec3(.651,.768,.871),arcAir.z*.75*low);
gl_FragColor=vec4(co,1.);}`,{drift:mountainFlow,pano:skyImg,vista:skyImg,previousVista:skyImg,vistaMix:1,horizon:0,resort:0,dayMix:0,dayNext:0,sunYaw:.285,canyon:0},{depthWrite:false,side:T.BackSide}));
sky.renderOrder=-100;scene.add(sky);
let noiseBytes=new Uint8Array(1024*1024);for(let i=0;i<noiseBytes.length;i++)noiseBytes[i]=rand()*255;
const dust=new T.DataTexture(noiseBytes,1024,1024,T.RedFormat);dust.wrapS=dust.wrapT=T.RepeatWrapping;dust.magFilter=T.LinearFilter;dust.minFilter=T.LinearMipMapLinearFilter;dust.generateMipmaps=true;dust.needsUpdate=true;dust.anisotropy=4;
sky.material.uniforms.grain={value:dust};
function makeRange(){
const grid=new T.BufferGeometry(),v=[],attrs=[],idx=[];
const columns=smallDevice?320:544,rows=smallDevice?10:16;
for(let layer=0;layer<2;layer++){
const offset=v.length/3;
for(let i=0;i<=columns;i++){
const theta=i*TWO/columns,a=smallDevice?theta-.213*Math.sin(theta):theta,w=a+layer*.73;
const crag=(k,phase)=>1-abs(Math.sin(w*k+phase));
const pass=Math.max(0,Math.cos(a-.288))**36;
const sun=Math.max(0,Math.cos(a+.285))**68;
const spine=.083+.101*crag(2,.18)+.064*crag(5,.36)+.031*crag(15,1.22)+.028*crag(28,.44)+.013*crag(58,.6);
const gap=Math.max(0,Math.cos(a+2.36))**16;
const horn=crag(9,1.3)*.081+crag(25,.51)*.029+crag(65,2.17)*.019;
const h=.75*spine+horn-.024+.011*Math.sin(86*w)+.007*Math.cos(151*w)
-.128*pass-.137*sun-.143*gap-layer*.143;
for(let j=0;j<=rows;j++){
const t=j/rows,q=t*(.45+.55*t),flare=Math.sin(q*PI);
const fork=w+.036*Math.sin(12*w+2*q)*q+.009*Math.cos(24*w+q*13);
const flute=Math.sin(23*fork+3*q)+.52*Math.cos(51*fork-5*q)+.22*Math.sin(93*fork+4*q);
const spur=flute*flare;
const r=327-layer*87-q*126+5*Math.cos(8*w)+3*Math.sin(19*w)-spur*9;
const y=h*(1-q)-q*.51-1.28*smooth(.79,1,q)+flare*.042*Math.sin(11*w+2*q)+spur*.042;
const sweep=.076*q*Math.sin(7*w)+.021*flare*Math.sin(13*w+3*q);
v.push(r*Math.sin(a+sweep),y*r,-r*Math.cos(a+sweep));
attrs.push(q,layer,.5+.29*flute);
if(i&&j){const k=offset+i*(rows+1)+j;idx.push(k-rows-2,k-rows-1,k,k-rows-2,k,k-1)}
}
}
}
attr(grid,'position',v,3);attr(grid,'terrain',attrs,3);grid.setIndex(idx);grid.computeVertexNormals();
const mat=shader(`
attribute vec3 terrain;varying vec3 u,local,rockN;
void main(){u=terrain;local=position;rockN=normal*sign(dot(normal,-position));gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,`
varying vec3 u,local,rockN;uniform sampler2D grain;uniform vec4 arcAir;uniform vec2 drift;
void main(){
vec3 plane=normalize(cross(dFdx(local),dFdy(local)));
vec3 n=normalize(mix(plane,rockN,.63));
float az=atan(local.x,-local.z),elev=local.y/length(local.xz);
vec2 p=vec2(az*272.+23.*u.y,elev*252.);
p.y+=.23*p.x+1.42*sin(p.x*.47+p.y*.26)+.72*sin(p.y*.81-.73*p.x);
float shoulder=texture2D(grain,p*.00034).r-.5;
p.x+=local.y*.18+shoulder*1.62;
p.y+=shoulder*2.2;
float bed=texture2D(grain,p*vec2(.00072,.0021)).r-.5;
float crags=texture2D(grain,p*vec2(.0024,.00085)).r-.5;
float flint=texture2D(grain,p*.007).r-.5;
float slope=.73*abs(n.y)+.235*shoulder+.25*bed+.33*crags+.165*flint;
float snow=smoothstep(.322,.516,slope+.157*(1.-u.z)-.067*u.x+.112*(1.-smoothstep(.02,.23,u.x)));
float sun=dot(n,normalize(vec3(-.92,.52,.08)))+.32*bed+.18*crags;
float key=smoothstep(-.235,.71,sun);
float rim=1.-smoothstep(.015,.42,u.x);
vec3 stone=mix(vec3(.036,.079,.154),vec3(.193,.282,.37),key);
vec3 coat=mix(vec3(.248,.403,.612),vec3(.62,.765,.925),key);
vec3 daylight=mix(vec3(.267,.385,.566),vec3(1.045,.922,.806),key);
coat=mix(coat,daylight,arcAir.w);
stone=mix(stone,mix(vec3(.081,.126,.206),vec3(.439,.354,.318),key),arcAir.w);
vec3 face=mix(stone,coat,snow)*(.83+.21*u.z+.29*flint+.16*bed);
float fire=smoothstep(-.12,.39,sun-.58+.59*rim);
vec3 alpine=mix(vec3(.181,.165,.292),vec3(.71,.343,.187),fire);
alpine+=mix(vec3(.305,.273,.334),vec3(.492,.425,.332),fire)*snow;
face=mix(face,alpine*(.74+.31*u.z+.16*bed+.13*flint),arcAir.x);
vec3 haze=mix(vec3(.203,.341,.54),vec3(.98,.593,.455),arcAir.x);
haze=mix(haze,vec3(.745,.848,.961),arcAir.w);
vec2 uv=vec2((az-drift.x*.008)*.013,elev*.029);
float wisp=texture2D(grain,uv).r+.37*texture2D(grain,uv*3.57).r;
float shelf=elev+.036*sin(az*6.4)+.018*cos(az*13.)-.039*wisp;
float bank=(1.-smoothstep(-.17,.022,shelf))*(1.-.76*u.y);
float foggy=clamp(.258-.157*u.y+.116*arcAir.w+.665*smoothstep(.082,.56,u.x)+arcAir.z*.51+.14*bank,0.,1.);
float glimmer=exp(-length(vec2(az+.285,elev-.127))*4.5)*arcAir.w;
haze=mix(haze,vec3(1.,.81,.635),glimmer);
face+=vec3(.53,.317,.14)*glimmer*(.75+.33*key);
vec3 lit=mix(face,haze,foggy)*(1.-.24*arcAir.y);
vec3 vapor=mix(vec3(.38,.525,.72),vec3(.93,.96,1.),arcAir.w);
vapor=mix(vapor,vec3(1.,.82,.719),arcAir.x);
vapor=mix(vapor,vec3(1.,.849,.725),glimmer);
gl_FragColor=vec4(mix(lit,vapor,mix(bank*(.19+.33*wisp+.12*arcAir.z),.87,smoothstep(.37,.95,-elev))),1.);
}`,{grain:dust,drift:mountainFlow},{depthWrite:false});
const peaks=new T.Mesh(grid,mat);peaks.renderOrder=-98;sky.add(peaks);return peaks
}
const farPeaks=makeRange();
const groundVS=`
attribute vec3 snowLight;attribute vec4 specs;varying vec3 wp,albedo;varying vec4 road;varying float dist;
void main(){wp=position;road=specs;wp.x+=modelMatrix[3].x;road.x+=modelMatrix[3].x;albedo=snowLight;vec4 p=modelViewMatrix*vec4(position,1.);wp.y=abs(dot(p.xyz,viewMatrix[1].xyz))/max(.001,length(p.xyz));dist=-p.z;gl_Position=projectionMatrix*p;}`;
const groundFS=`
varying vec3 wp,albedo;varying vec4 road;varying float dist;
uniform vec2 drift;uniform vec4 arcAir,contactShade;uniform float gallery,backcountry;uniform vec3 frostA,frostB;uniform float theme,palette;uniform sampler2D grain;uniform vec3 rider;uniform vec3 shadowAxis,headlamp;
float noise2(vec2 p){return texture2D(grain,p/1024.).r-.5;}
void main(){
float x=wp.x,d=-wp.z,dx=x-road.x,ex=abs(dx)-road.y;
float localZ=wp.z+(backcountry>.99?4480.*floor(.5+(rider.z-wp.z)/4480.):0.);
float near=1.-smoothstep(7.,54.,dist);
float left=abs(mod(d+14.,28.)-14.);
float off=mix(left,14.-left,smoothstep(-6.,6.,dx));
float pool=exp(-.0039*(off*off+pow(abs(ex+3.),2.)))+.29*exp(-.0014*(off*off+ex*ex));
float f=sin(.047*d)+.25*sin(.61*x+d*.18);
vec3 c=vec3(.493,.64,.817)+vec3(.228,.185,.115)*pool+f*vec3(.015,.014,.009);
c+=.039*exp(-abs(dx)*.15);
float vv=dx+.011*sin(d*.74)+.026*sin(.3*d);
float h=noise2(vec2(vv*2.7,d*.72))*.042+noise2(vec2(vv*8.3+d*.37,d*2.8))*.053;
float n1=noise2(vec2(vv*42.5,d*7.)),n2=noise2(vec2(x*117.,d*57.));
float rake=vv*15.2;
float tooth=fract(rake);
float comb=(.038*sin(6.283185*tooth)-.008*cos(12.56637*tooth))*(1.-smoothstep(.23,.62,fwidth(rake)));
float lane=abs(fract((dx+.18*sin(d*.075))*.203)-.5);
comb+=.018*exp(-lane*67.)-.022*exp(-abs(lane-.019)*79.);
float relief=noise2(vec2(x*.64+d*.29,d*.41))+.45*noise2(vec2(x*1.8,d*.67));
h+=.041*relief;
float drifted=clamp(backcountry+max(road.w,0.)*.1,0.,1.);
float facets=0.;
if(drifted>.0&&near>.0){
vec2 grainUV=vec2(x+.24*d,d*.81-.43*x);
float fold=noise2(grainUV*vec2(1.32,3.8)+relief*.67);
float crust=noise2(grainUV*vec2(1.74,6.9)+fold*.97);
float rim=smoothstep(.024,.29,fold+.49*crust+.21*relief);
facets=(fold*.123+crust*.082+(rim-.34)*.067+n2*.049)*drifted;
}
float marks=0.;
for(int i=0;i<3;i++){float k=float(i);float v=x+2.4*sin(d*(.037+k*.018)+k*44.)+(k-1.)*d*.14+1.9*k;
float t=abs(fract(v*.16)-.5)*6.25;
float spread=max(.007,.53*fwidth(v));
float bite=(1.-smoothstep(.018,.145,spread))*(.53+.47*sin(k*5.+d*.094));
marks+=bite*(.095*exp(-abs(t-.071)/(.01+spread))-.116*exp(-abs(t-.032)/(.013+spread)));}
c+=(h+(n1*.089+n2*.078+(1.-drifted)*comb+marks*(1.-.65*drifted))*near)*(1.-smoothstep(40.,105.,dist));
if(road.w>.0){
float softEdge=abs(dx-road.z)+.33*sin(d*1.2)+h*12.;
float drift=1.-smoothstep(road.w-1.1,road.w+.4,softEdge);
float ridge=sin(d*1.36+x*.62+sin(x*.53)*2.+h*6.);
vec3 powder=vec3(.65,.744,.905)+.114*pool+ridge*.034+h*1.42+.04*n1;
powder+=vec3(.16,.13,.105)*smoothstep(.27,.69,relief+.12*ridge);
c=mix(c,powder,drift);
}
float ice=(1.-step(.5,theme))*smoothstep(869.5,870.5,d)*(1.-smoothstep(1169.5,1170.5,d))*(1.-smoothstep(4.68,5.02,abs(dx)+h*1.9));
vec2 band=vec2(abs(-localZ-frostA.x),abs(-localZ-frostB.x));
vec2 edgeIce=abs(dx-vec2(frostA.y,frostB.y))+.081*sin(d*.91)+h*1.8;
vec2 coat=(1.-smoothstep(vec2(17.68),vec2(18.32),band))*(1.-smoothstep(vec2(4.01),vec2(4.39),edgeIce));
float bank=road.z< -4.99?smoothstep(-5.22,-4.78,dx+h*1.9):1.-smoothstep(-.22,.22,abs(dx)-road.y*${iceShoulder}+h*2.);
ice=max(max(ice,-road.w*bank),max(coat.x,coat.y));
if(ice>.0){
vec2 iceP=vec2(x,d);
float ripple=noise2(iceP*.77)+.17*noise2(iceP*2.4);
float cloud=noise2(iceP*1.23+.6*ripple);
float grazing=1.-clamp(wp.y+h*.31,.0,1.);
float vein=abs(ripple+.39*cloud-.078);
float fissure=1.-smoothstep(.004,.014+min(.03,fwidth(vein)),vein);
float fine=1.-smoothstep(.003,.016,abs(cloud+.085*ripple));
float glint=exp(-abs(dx-1.92*sin(d*.063)+.21*cloud)*1.67)*(.52+.43*grazing);
vec3 ic=mix(vec3(.025,.241,.395),vec3(.085,.657,.751),.54+.39*ripple+.17*cloud);
ic+=vec3(.14,.17,.21)*grazing+vec3(.41,.42,.39)*glint;
ic+=vec3(.27,.33,.34)*(fissure+.31*fine)*near+.037*n2;
c=mix(c,ic,ice);
c+=vec3(.41,.64,.63)*4.*ice*(1.-ice);
}
float windrow=ex+.47*sin(.81*d)+.28*sin(.47*x+.26*d)+1.23*relief;
float piled=smoothstep(-2.65,.64,windrow);
vec3 bankLight=vec3(.57,.69,.846)+.132*pool+relief*.094+h*1.15;
c=mix(c,bankLight,piled);
c+=.055*exp(-abs(windrow+1.15)*3.6)*near;
c*=1.-.27*smoothstep(.6,13.,ex);
vec2 rel=vec2(wp.x,localZ)-rider.xz;float proj=dot(rel,shadowAxis.xy);vec2 vv2=vec2(proj,dot(rel,vec2(-shadowAxis.y,shadowAxis.x)));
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
float dark=1.-clamp(arcAir.x+arcAir.w+.35*arcAir.z,0.,1.);
if(dark>.001){
float along=dot(rel,headlamp.xy);
float across=dot(rel,vec2(-headlamp.y,headlamp.x));
float axis=across/max(1.5,1.18+.29*along);
float beam=exp(-axis*axis)*smoothstep(-.35,4.,along)*(1.-smoothstep(8.,31.,along))*headlamp.z;
snow*=1.-dark*vec3(.11,.088,.045)*(1.-.68*pool);
snow*=mix(vec3(1.),vec3(.71,.78,.89),arcAir.y);
snow+=dark*vec3(.135,.147,.146)*beam*(.74+.85*arcAir.y+crystals*.58);
}
if(arcAir.w>.001){
float penumbra=smoothstep(.025,.35,noise2(vec2(.032*x+.027*d,.019*d))+.1*relief);
float lee=smoothstep(-8.,.48,ex+1.19*relief+.63*sin(.28*d));
penumbra=max(penumbra,.78*lee);
vec3 light=snow*vec3(.916,.889,.843)+vec3(.183,.158,.156);
light+=vec3(.055,.053,.051)*relief*near;
light-=vec3(.155,.093,.021)*penumbra;
light+=vec3(.152,.091,.022)*exp(-abs(rel.x+.29*dist)/max(2.,.21*dist))*(.38+crystals);
light=mix(light,vec3(.702,.812,.953),smoothstep(31.,190.,dist)*.5);
snow=mix(snow,light,arcAir.w);
}
snow=mix(snow,vec3(.658,.785,.89),arcAir.z*smoothstep(21.,122.,dist));
if(gallery>0.){
float m=-localZ-gallery;
float roof=smoothstep(71.,88.,m)*(1.-smoothstep(212.,231.,m))*smoothstep(-4.,-2.,x);
float well=pow(abs(cos((m-96.)*.05712)),12.);
snow*=mix(vec3(1.),vec3(.39,.58,.78)+well*vec3(.18,.22,.2),roof);
}
if(contactShade.z>0.){
vec2 q=(vec2(wp.x,localZ)-contactShade.xy)*vec2(1.,1.62)/contactShade.z;
snow*=1.-contactShade.w*exp(-dot(q,q));
}
float openSky=arcAir.w+.58*arcAir.x;
float drifts=drifted*(1.-ice);
snow+=facets*(1.-ice)*near*(.88+openSky*.66);
if(openSky>.001){
vec2 sunward=vec2(x+.313*d-drift.y,d-.313*x);
float valley=noise2(vec2(sunward.x*.068,sunward.y*.028)+.26*relief);
float cloud=smoothstep(.017,.32,valley+.128*relief);
float gleam=exp(-abs(rel.x+.285*dist)/max(1.9,.245*dist));
float slopeLight=(1.-cloud)*openSky;
vec3 blueShade=vec3(.247,.163,.079);
snow-=blueShade*cloud*openSky*(.38+.51*drifts);
snow+=vec3(.214,.107,.015)*slopeLight*(.12+.74*gleam)*arcAir.w;
snow+=vec3(.905,.801,.585)*crystals*near*slopeLight*(.21+.65*gleam);
snow+=vec3(.065,.031,.007)*smoothstep(.054,.129,facets+relief*.07)*slopeLight*near;
}
vec3 shoulder=max(snow-vec3(.728),vec3(0.));
snow+=shoulder/(1.+3.26*shoulder)-shoulder;
gl_FragColor=vec4(snow,1.);
}`;
const snowMat=shader(groundVS,groundFS,{drift:mountainFlow,backcountry:0,theme:0,palette:0,contactShade:new Float32Array(4),gallery:0,frostA:new V(),frostB:new V(),grain:dust,rider:new V(),shadowAxis:new V(),headlamp:new V()});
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
if(tc.x< -8.5){
vec2 local=vec2(cliff.x+.61*cliff.z,cliff.y+.18*cliff.x);
float nap=texture2D(grain,local*vec2(.19,.043)).r;
float thread=texture2D(grain,local*vec2(.054,.22)).r;
vec3 normal=normalize(cross(dFdx(cliff),dFdy(cliff)));
float key=clamp(dot(normal,vec3(-.39,.76,.37)),0.,1.);
albedo*=.85+.25*key+(.125*(nap-.5)+.087*(thread-.5))*(1.-smoothstep(6.,25.,dist));
albedo+=vec3(.039,.061,.072)*pow(1.-abs(normal.z),3.);
}else if(tc.x< -7.5){
vec2 ice=vec2(cliff.z+.27*cliff.x,cliff.y+.124*cliff.z);
float swell=texture2D(grain,ice*.00035).r;
ice.y+=1.64*swell+.31*sin(ice.x*.47);
float rift=texture2D(grain,ice*vec2(.0034,.00091)).r;
float stratum=texture2D(grain,ice*vec2(.00091,.0068)).r;
float frost=texture2D(grain,ice*.012).r;
float line=abs(rift+.152*frost-.58);
vec3 n=normalize(cross(dFdx(cliff),dFdy(cliff)));
float rim=pow(1.-abs(n.z),3.);
albedo*=.51+.28*swell+.37*rift+.19*stratum+.13*frost;
albedo+=vec3(.082,.133,.151)*rim+.064*(1.-smoothstep(.009,.055,line));
albedo=mix(albedo,vec3(.77,.885,.971),.55*smoothstep(.61,.89,.6*stratum+.4*frost));
}else if(tc.x< -6.5){
float line=smoothstep(.33,.4,tc.y+.045*sin(cliff.x*9.+cliff.z*.69));
albedo=mix(vec3(.05,.108,.176),c*(.55+.57*tc.y),line);
albedo+=.15*smoothstep(.83,.98,tc.y);
}else if(tc.x< -5.5){
vec2 p=vec2(cliff.x+cliff.z,cliff.y)*vec2(1.23,3.04);
p.x+=.39*floor(p.y);
float grit=texture2D(grain,p*.0049).r;
vec2 edge=abs(fract(p)-.5);
albedo*=.76+.21*grit+.18*texture2D(grain,(floor(p)+.5)/1024.).r;
albedo*=1.-.41*smoothstep(.388,.49,max(edge.x,edge.y))*(1.-smoothstep(12.,48.,dist));
}else if(tc.x< -4.5){
float curl=texture2D(grain,cliff.xz*vec2(.0008,.0021)).r;
albedo*=.93+.121*curl;
}else if(tc.x< -3.5){
vec2 pane=vec2((tc.x+4.4)*1.25,tc.y);
vec2 bar=abs(pane-.5);
float brace=min(bar.x,abs(pane.y-.65));
float frame=max(.92*smoothstep(.405,.487,max(bar.x,bar.y)),.77*(1.-smoothstep(.015,.046,brace)));
vec3 glass=c*(.74+.38*pane.y+.17*sin(10.*pane.x+2.*pane.y));
glass+=vec3(.32,.209,.058)*smoothstep(.08,.42,pane.y)*step(.8,c.r);
albedo=mix(glass,vec3(.12,.099,.115),frame*(1.-smoothstep(18.,66.,dist)));
}else if(tc.x< -2.5){
vec2 p=vec2(cliff.x+.81*cliff.z,cliff.y);
float planks=p.y*4.1;
float grainLine=texture2D(grain,p*vec2(.0013,.016)).r;
float bark=texture2D(grain,vec2(floor(p.x*.3),floor(planks))/1024.).r;
float joint=smoothstep(.41,.492,abs(fract(planks)-.5));
albedo*=.786+.24*grainLine+.18*bark;
albedo*=1.-.46*joint*(1.-smoothstep(16.,47.,dist));
}else if(tc.x< -1.5){
vec2 line=cliff.xz*vec2(.57,.21);
float curl=texture2D(grain,line*.00117).r;
float flake=texture2D(grain,cliff.xz*.0036).r;
vec3 n=normalize(cross(dFdx(cliff),dFdy(cliff)));
float slope=clamp(.71*n.y-.52*n.x+.15*n.z,0.,1.);
albedo*=.85+.18*slope+.12*arcAir.w;
albedo+=.134*(curl-.5)+.057*(flake-.5)+.035*sin(cliff.z*.31+curl*4.);
albedo+=vec3(.102,.079,.049)*arcAir.w*slope;
}else if(tc.x<0.){
vec2 p=vec2(cliff.z+.38*cliff.x,cliff.y+.24*cliff.x-.14*cliff.z);
float vein=texture2D(grain,p*.00054).r;
p+=vec2(1.7*vein+.14*p.y,vein+.31*sin(p.x*.93+.27*p.y));
float seam=texture2D(grain,p*vec2(.0011,.0037)).r;
float grit=texture2D(grain,p*.014).r;
float schist=texture2D(grain,(p+seam*.26)*vec2(.003,.0084)).r;
float dark=smoothstep(.33,.66,.53*vein+.32*seam+.15*schist);
albedo*=.46+.17*seam+.48*dark+.23*schist+.18*(grit-.5);
vec3 normal=normalize(cross(dFdx(cliff),dFdy(cliff)));
float ledge=max(0.,normal.y);
float fissure=(seam-.5)*.46+(vein-.5)*.74+(schist-.5)*.27+(grit-.5)*.16;
float frost=smoothstep(.44,.73,ledge+fissure+.13*dark);
albedo*=.76+.41*abs(dot(normal,vec3(.53,.69,-.48)));
vec3 coat=mix(vec3(.426,.568,.734),vec3(.749,.824,.945),ledge);
vec3 shadow=vec3(.119,.174,.269);
float key=clamp(dot(normal,vec3(-.84,.56,-.23))+.21*vein,0.,1.);
vec3 granite=mix(shadow,vec3(.531,.457,.417),key)*(.62+.61*dark+.25*grit);
granite*=.75+.38*seam+.23*schist;
coat+=arcAir.w*vec3(.29,.193,.068)*key;
albedo=mix(mix(albedo,granite,arcAir.w*.82),coat+.087*fissure,frost);
}
gl_FragColor=vec4(mist(albedo,dist),1.);
}`,{grain:dust});
function surface(tex,tree=false){
return shader(sceneryVS,`varying vec3 c;varying float dist;varying vec2 tc;uniform sampler2D pic;`+fog+`
void main(){vec4 tt=texture2D(pic,tc);if(tt.a<`+(tree?'.31':'.5')+`)discard;
vec3 tint=c*tt.rgb;`+(tree?`
float side=fract(tc.x*4.)-.5;
float cap=smoothstep(.255,.54,tt.g+.095*(c.b-.7)+.049*tc.y);
float sideLight=smoothstep(-.33,.37,-side);
float top=smoothstep(.012,.79,tc.y);
float rim=smoothstep(.11,.47,abs(side))*smoothstep(.05,.6,tc.y+.26);
vec3 needles=mix(vec3(.017,.048,.063),vec3(.133,.293,.26),smoothstep(.074,.4,tt.g));
vec3 frost=mix(vec3(.32,.466,.61),vec3(.931,.969,.976),sideLight*.56+.44*top);
vec3 spruce=mix(needles*(.56+.49*sideLight),frost,cap);
tint=mix(tint,spruce*(.61+.43*c.b),arcAir.w+.37*arcAir.x);
tint*=.57+.47*top+.18*cap;
tint+=mix(vec3(.03,.063,.107),vec3(.45,.201,.057),arcAir.x)*rim*(.4+.6*cap)*(1.-1.36*side);
tint+=vec3(1.,.823,.526)*arcAir.w*sideLight*rim*(.16+.27*cap);
tint+=vec3(.195,.098,.022)*arcAir.w*sideLight*cap*top;
tint*=1.-.11*(1.-sideLight)*arcAir.w;

`:'')+`
gl_FragColor=vec4(mist(tint,dist),1.);}`,{pic:tex})
}
const pineMat=surface(pineImg,true);
const boughMat=shader(sceneryVS,`
varying float dist;varying vec2 tc;uniform vec4 arcAir;uniform sampler2D pic;
void main(){
float light=.067+.255*arcAir.w+.179*arcAir.x;
float a=texture2D(pic,tc).a*light*(1.-smoothstep(23.,83.,dist))*(1.-.63*arcAir.z);
gl_FragColor=vec4(.107,.212,.4,a);
}`,{pic:pineImg},{transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});
function pineShadows(trees,group,wild){
const shade=new Batch(),v=trees.pos;
let last=-Infinity;
for(let i=0;i<v.length;i+=12){
const x=(v[i]+v[i+3])*.5,d=-(v[i+2]+v[i+5])*.5,h=v[i+7]-v[i+1];
const shift=wild?mountainX(d):0;
if(wild&&fanOf(d))continue;
const start=shift+centerAt(d)-halfAt(d),end=x+Math.min(32,h*1.71);
if(x>start+1||end<start+1||abs(d-last)<4.5||abs(v[i+1]-heightAt(d))>2.2)continue;
if(wild&&features.some(f=>f.chasm&&d>f.d-6&&d<f.d+f.chasm+6))continue;
last=d;
const u=trees.uv[i/12*8],r=Math.min(5,h*.22);
const span=j=>{
const a=Math.max(x,shift+centerAt(j)-halfAt(j)),b=Math.min(end,shift+centerAt(j)+halfAt(j));
return [a,Math.max(a,b),heightAt(j),-j,clamp((j-d+r)/(2*r))*.246+u]
};
let a=span(Math.floor(d-r));
for(let j=Math.floor(d-r)+1;j<=Math.ceil(d+r);j++){
const b=span(j),k=shade.uv.length;
shade.q([a[0],a[2],a[3]],[b[0],b[2],b[3]],[b[1],b[2],b[3]],[a[1],a[2],a[3]],white,a[4],b[4]);
shade.uv[k+1]=(a[0]-x)/(end-x);shade.uv[k+3]=(b[0]-x)/(end-x);
shade.uv[k+5]=(b[1]-x)/(end-x);shade.uv[k+7]=(a[1]-x)/(end-x);
a=b
}
}
shade.build(boughMat,group)
}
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
const depthBase=d=>d>=8960?(Math.floor(d/4480)-1)*4480:0;
class Batch{
static anchor(node,points,road){
if(points[2]<-4096&&road!==false){
const x=Math.trunc(points[0]/128)*128,y=Math.trunc(points[1]/128)*128;
const z=road?-depthBase(-points[2]):Math.trunc(points[2]/128)*128;
for(let i=0;i<points.length;i+=3){
points[i]-=x;points[i+1]-=y;points[i+2]-=z;
if(road)road[i/3*4]-=x
}
node.position.set(x,y,z)
}
attr(node.geometry,'position',points,3);return node
}
constructor(){this.pos=[];this.rgb=[];this.uv=[];this.idx=[]}
q(a,b,c,d,t,u=0,k=1,bottom=0,top=1){
let off=this.pos.length/3;this.pos.push(...a,...b,...c,...d);this.uv.push(u,bottom,k,bottom,k,top,u,top);this.rgb.push(...t,...t,...t,...t);
this.idx.push(off,off+1,off+2,off,off+2,off+3);
}
box(x,y,z,w,h,b,c,material=0){
const l=x-w/2,r=x+w/2,n=z+b/2,f=z-b/2,t=y+h;
let a=[l,y,n],j=[r,y,n],k=[r,t,n],m=[l,t,n],a2=[l,y,f],j2=[r,y,f],k2=[r,t,f],m2=[l,t,f];
this.q(a,j,k,m,c);this.q(j,j2,k2,k,dim(c,.77));this.q(a,a2,m2,m,dim(c,.85));this.q(m,k,k2,m2,dim(c,1.21));this.q(a2,j2,k2,m2,c);this.q(a,j,j2,a2,dim(c,.64));
if(material)for(let i=this.uv.length-48;i<this.uv.length;i+=2)this.uv[i]=material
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
let g=new T.BufferGeometry();attr(g,'tint',this.rgb,3);attr(g,'uv',this.uv,2);g.setIndex(this.idx);
let mesh=Batch.anchor(new T.Mesh(g,mat),this.pos);group.add(mesh);return mesh;
}
}
const chunks=[],snowWhite=col(0xd5e9ff),white=[1,1,1],navy=col(0x0b2437),steel=col(0x33516c),amber=col(0xffaf60);let mint=col(0x68faff);
function treeLine(b,trees,x,y,d,side,key){
const tag=Math.imul(key+101,0x45d9f3b)>>>0;
const lean=((tag>>>7)%23-11)*.008,variant=tag>>>30;
if((tag&7)<5){
const count=1+((tag>>>26)%3);
for(let j=0;j<count;j++){
const h=1.24+((tag>>>(3*j))%25)*.181,r=h*(.28+.027*j);
const X=x+.86*side*j,z=-d+(j===1?-1.34:j*1.15),Y=y-.29+.14*j;
const u=((j+variant)%4)*.25;
for(let n=0;n<2;n++){
const a=.21*key+n*1.57,l=r*Math.cos(a),v=r*Math.sin(a);
trees.q([X-l,Y,z+v],[X+l,Y,z-v],[X+l+lean*h,Y+h,z-v],[X-l+lean*h,Y+h,z+v],
n?[.75,.927,.96]:[.65,.776,.84],u+.002,u+.248)
}
}
}
if(tag%3===0||variant===2){
const r=.68+(tag%18)*.063,H=r*(.63+variant*.12),stone=col(0x344960);
const point=(i,f,v)=>{
const a=i*TWO/6+.037*key,h=1+.16*Math.cos(2*a+key);
return [x+side*(.57+f*h*r*Math.sin(a)),y+H*(v+.11*Math.sin(a*3+key)),-d+1.63+f*r*Math.cos(a)]
};
for(let i=0;i<6;i++){
const a=point(i,.71,.57),m=point(i+1,.71,.57);
b.q(point(i,1,-.73),point(i+1,1,-.73),m,a,stone,-1,-1);
b.q(a,m,point(i+1,.41,.93),point(i,.41,.93),dim(snowWhite,.85+.07*Math.sin(i)),-2,-2)
}
b.q(point(0,.41,.93),point(1,.41,.93),point(2,.41,.93),point(3,.41,.93),snowWhite,-2,-2);
b.q(point(3,.41,.93),point(4,.41,.93),point(5,.41,.93),point(0,.41,.93),snowWhite,-2,-2)
}else if(variant!==3){
for(let i=-2;i<=2;i++){
const t=i*.21+.04*variant,X=x+side*.25,Z=-d+t*.4;
const mid=[X+t,y+.33+.09*variant,Z+t],tip=[X+t*1.43,y+.62+.126*variant-.24*abs(i),Z+1.21*t];
b.tube([X,y-.23,Z],mid,.046,steel,true);
b.tube(mid,tip,.026,col(0x674948));
b.tube(mid,[X+t+.22,mid[1]+.11,Z+t],.028,snowWhite)
}
}
}
function chalet(main,emit,x,y,z,w,side,h,lit){
const half=w*.5,top=y+h,peak=top+1.47+.1*w,door=x-side*w*.366;
const wood=col(0x643d30),timber=col(0x352836),trim=col(0x915942),stone=col(0x46536a);
const cap=col(0xe4efff),under=col(0x29374c);
const frame=(a,b,width=.13,c=timber)=>main.tube(a,b,width,c,true);
const beam=(off,lift,deep)=>[x+off,y+lift,z+deep];
main.box(x,y-2.45,z,w+.19,3.06,7.15,stone,-6);
main.box(x,y+.57,z,w,h-.58,7,wood,-3);
main.box(x,y+2.43,z,w+.12,.15,7.14,timber);
main.box(x,top-.3,z,w+.48,.27,7.63,under);
const chim=x+side*w*.295;
main.box(chim,top+.2,z-1.7,.72,peak-top+1.06,.69,stone,-6);
main.box(chim,peak+1.16,z-1.7,.92,.14,.94,under);
main.box(chim,peak+1.3,z-1.7,.88,.13,.88,cap);
for(const s of [-1,1]){
const edge=x+s*(half+1),front=z+4.5,back=z-4.5;
const roof=(dy,co,tx=0)=>main.q([edge,top-.17+dy,front],[edge,top-.17+dy,back],[x,peak+dy,back],[x,peak+dy,front],co,tx,tx);
roof(-.22,timber);roof(.12,dim(cap,s>0?.77:.98),-5);
main.box(edge,top-.39,z,.13,.24,9.03,trim);
main.box(edge,top-.16,z,.18,.135,9.05,snowWhite);
for(const j of [-1,1]){
const depth=z+j*3.51;
main.q([x+s*half,top-.19,depth],[x,peak-.23,depth],[x,top-.27,depth],[x+s*half,top-.27,depth],wood,-3,-3);
frame([edge,top-.31,z+j*4.5],[x,peak-.11,z+j*4.5],.28,trim);
frame([edge,top-.08,z+j*4.51],[x,peak+.11,z+j*4.51],.19,snowWhite);
main.box(x+s*(half-.09),y+.48,z+j*3.55,.19,h-.45,.29,timber);
}
const loft=z+3.54;
main.q([x+s*w*.234,top+.06,loft],[x+s*.1,top+.06,loft],[x+s*.1,peak-.63,loft],[x+s*w*.234,top+.29,loft],col(0xffb353),-4.4,-3.6);
frame([x+s*half,top-.25,z+3.59],[x,peak-.25,z+3.59],.155,timber);
frame(beam(s*half,h-1.31,3.66),beam(s*(half+.82),h-.26,3.66),.15,trim);
}
for(let floor=0;floor<2;floor++)for(let i=-2;i<=2;i++){
const on=lit[floor*5+i+2],g=on?col(i%2?0xffc174:0xffdb8f):col(0x527194);
const xx=x+w*.183*i,yy=y+.79+floor*1.99,ww=w*.063,zh=z+1.29*i,X=x-side*(half+.025);
const high=yy+1.24;
if(floor||i!==-side*2){
main.q([xx-ww,yy,z+3.53],[xx+ww,yy,z+3.53],[xx+ww,high,z+3.53],[xx-ww,high,z+3.53],g,-4.4,-3.6);
main.q([xx-ww-.07,yy-.055,z+3.51],[xx+ww+.07,yy-.055,z+3.51],[xx+ww+.07,yy-.044,z+3.74],[xx-ww-.07,yy-.044,z+3.74],snowWhite)
}
main.q([X,yy,zh-.47],[X,yy,zh+.47],[X,high,zh+.47],[X,high,zh-.47],dim(g,.93),-4.4,-3.6);
if(on){
emit(xx,yy+.57,z+3.6,2.58,[.56,.22,.059]);
if(i%2===0)emit(X-side*.05,yy+.59,zh,2.12,[.55,.224,.056])
}
}
main.box(door,y+.08,z+3.56,1.32,2.25,.145,timber);
main.box(door,y+.1,z+3.65,1.08,2.08,.08,trim,-3);
main.q([door-.41,y+.95,z+3.71],[door+.41,y+.95,z+3.71],[door+.41,y+2.1,z+3.71],[door-.41,y+2.1,z+3.71],amber,-4.4,-3.6);
main.box(door+.41,y+.77,z+3.73,.078,.22,.095,amber);
main.box(door,y-.45,z+4.07,1.89,.61,1.3,timber);
main.box(door,y+.12,z+4.07,1.89,.087,1.3,snowWhite);
for(const j of [-1,1]){
const xx=door+j*.87;
frame([xx,y-.22,z+4.54],[xx,y+1.14,z+4.54],.09,trim);
frame([xx,y+1.14,z+4.54],[xx,y+.27,z+6.41],.089,timber)
}
for(let i=0;i<5;i++){
const zz=z+4.81+i*.376;
main.box(door,y-1.56,zz,1.82,1.55-.201*i,.4,timber);
main.box(door,y-.055-.201*i,zz,1.88,.086,.415,cap)
}
for(const run of [false,true]){
const len=run?8:w+.52,axis=run?half+1.15:4.64;
const point=(t,up,extra=0)=>run?[x-side*(axis+extra),y+up,z+t]:[x+t,y+up,z+axis+extra];
const r=len*.5;
frame(point(-r,2.42,-.55),point(r,2.42,-.55),.12,trim);
main.q(point(-r,2.48),point(r,2.48),point(r,2.48,-1.18),point(-r,2.48,-1.18),wood,-3,-3);
for(const up of [2.43,2.77,3.27,3.34])frame(point(-r,up),point(r,up),up===2.43?.2:.067,up===3.34?cap:timber);
for(let j=0;j<=8;j++)frame(point(-r+j*len/8,j%4?2.46:-1.35),point(-r+j*len/8,3.32),j%4?.062:.149,trim);
}
}
function harbourLight(b,emit,x,y,z){
const n=14,paint=col(0xc93926),rail=col(0x25354a);
const at=(r,v,i)=>[x+r*Math.sin(TWO*i/n),y+v,z+r*Math.cos(TWO*i/n)];
const ring=(lo,hi,r1,r2,c,tex=0)=>{
for(let i=0;i<n;i++){
const light=.69+.32*Math.cos(TWO*(i+.5)/n+.83);
b.q(at(r1,lo,i),at(r1,lo,i+1),at(r2,hi,i+1),at(r2,hi,i),dim(c,tex===-4.4?1:light),tex,tex===-4.4?-3.6:tex)
}
};
ring(-2,1,2.94,2.56,steel,-6);
for(let j=0;j<5;j++)ring(1+j*2.6,3.6+j*2.6,2.51-j*.211,2.30-j*.211,j%2?paint:snowWhite);
ring(13.5,14,1.43,2.14,rail);ring(14,14.16,2.19,2.19,snowWhite);
ring(14.16,14.58,1.34,1.31,rail);
ring(14.58,16.6,1.29,1.29,col(0xffcf69),-4.4);
for(let i=0;i<n;i++){
b.tube(at(2.07,14.16,i),at(2.07,15.17,i),.072,rail,true);
b.tube(at(2.07,15.17,i),at(2.07,15.17,i+1),.086,rail,true);
b.tube(at(1.32,14.44,i),at(1.32,16.71,i),.098,rail,true)
}
ring(16.59,16.81,1.67,1.67,rail);
ring(16.8,17.93,1.77,.16,paint);ring(17.64,18.03,.61,.12,snowWhite);
b.tube(at(0,17.92,0),at(0,18.88,0),.116,rail,true);
for(let i=0;i<4;i++){
const r=2.38-i*.426,a=2+i*2.63;
b.q([x-.28,y+a,z+r],[x+.28,y+a,z+r],[x+.28,y+a+1.1,z+r-.056],[x-.28,y+a+1.1,z+r-.056],rail)
}
emit(x,y+15.51,z+1.46,12,[1,.75,.26])
}
function cableCar(b,x,y,z){
const claret=col(0xbb303a),rim=col(0x152437),glass=col(0x6a94a6);
const hull=[[-.94,1],[.94,1],[1.38,.58],[1.38,-.58],[.94,-1],[-.94,-1],[-1.38,-.58],[-1.38,.58]];
const p=(i,h,k=1)=>[x+hull[i%8][0]*k,y+h,z+hull[i%8][1]*k];
for(let i=0;i<8;i++){
const shell=(a,k,c,r,t,tx=0)=>b.q(p(i,a,k),p(i+1,a,k),p(i+1,c,r),p(i,c,r),dim(t,.82+.16*Math.cos(i*.78)),tx,tx);
shell(-3.38,.8,-3.26,.96,rim);shell(-3.26,.96,-2.77,1,claret);
shell(-2.77,1,-2.71,1,snowWhite);shell(-2.71,1,-1.34,.91,glass,-7);
shell(-1.34,.91,-1.19,.93,claret);shell(-1.19,.93,-1.07,.84,snowWhite);
b.tube(p(i,-2.8,1.007),p(i,-1.32,.92),.079,rim,true);
if(i%2===0){
const x1=p(i,-2.71),x2=p(i+1,-2.71);
b.tube([(x1[0]+x2[0])*.5,y-2.71,(x1[2]+x2[2])*.5],[x+(x1[0]+x2[0]-2*x)*.455,y-1.32,z+(x1[2]+x2[2]-2*z)*.455],.041,rim,true)
}
b.q(p(i,-3.38,.8),p(i+1,-3.38,.8),[x,y-3.38,z],[x,y-3.38,z],rim);
b.q(p(i,-1.07,.84),p(i+1,-1.07,.84),[x,y-1.07,z],[x,y-1.07,z],snowWhite);
}
b.box(x,y-1.15,z,.126,1.15,.13,steel);
b.box(x,y-.14,z,.24,.31,1.03,rim)
}

function snowSpur(b,from,to,side,wild){
const stone=col(0x48566b),cap=col(0xb6cce2),shade=col(0x293d54);
const profile=d=>{
const edge=centerAt(d)+side*halfAt(d),y=heightAt(d);
const arc=(mid,w)=>smooth(w,.14*w,abs(d-mid));
const seam=wild?smooth(0,33,abs(d-trailSeam(d))):1;
const phase=d+side*21+(wild?0:mapID*43);
let lift=wild?(side<0?7*arc(62,29)+13*arc(168,47)+17*arc(259,46):
12*arc(110,42)+9*arc(192,34)+17*arc(278,42)):0;
if(!wild||d>360){
const spur=soft(.16+.71*Math.sin(phase*.046)+.27*Math.sin(phase*.103));
lift=(wild?14:10)*spur*seam;
if(wild&&lift){
const i=journeyStage(d),p=d-expeditionAt(Math.floor(i/6));
const q=sunsetMetre(d);
lift*=smooth(6,42,abs(d-trailSeam(d)))*smooth(117,153,abs(p-69))*smooth(223,258,abs(q-1507))
}
}
if(lift<=.03)return null;
const r=Math.sin(phase*.68)+.61*Math.sin(phase*1.83)+.28*Math.cos(phase*3.43);
const f=Math.sin(phase*.24)+.59*Math.cos(phase*.56);
const e=smooth(0,5,lift),out=1.3+.55*r+.45*f;
const top=lift*(.89+.15*f)+1.05*e*r;
const at=(x,h)=>[edge+side*x,y-1.2+h,-d];
return [at(.41,-.21),at(2.8+.74*out,.87+.21*lift+.24*r),
at(3.6+.67*out,.51*top),at(5.48+1.12*out,.60*top+.27*e),
at(5.21+1.03*out,.88*top),at(6.17+1.2*out,top+.77*e),
at(9.4+.96*f,top+e*(1.25+.33*r)),at(17+f,.14*lift-1)]
};
let a=profile(from);
for(let d=from+2;d<=to;d+=2){
const c=profile(d);
if(!a||!c){a=c;continue}
for(let j=1;j<c.length;j++){
const covered=j===1||j===3||j>=6;
const tint=covered?cap:j===4?shade:stone;
const light=.86+.114*Math.sin(d*.182+j*.87)+.057*Math.sin(d*1.59+side);
b.q(a[j-1],a[j],c[j],c[j-1],dim(tint,light),covered?-2:-1,covered?-2:-1)
}
a=c
}
}
const basinOpening=d=>smooth(267,305,d)*smooth(431,357,d);
function rockFace(b,trees,from,to,edge,side,open,emit){
const rock=col(0x314968),ice=col(0xa4c9e9),dusk=col(0x233b5b);
const profile=d=>{
const x=edge(d),y=heightAt(d),v=1.7*Math.sin(.21*d)+.9*Math.cos(.39*d),h=18+6*Math.sin(d/18)+v;
const blend=courseStyle==='adventure'?smooth(0,54,abs(d-trailSeam(d))):1;
const pt=(off,lift)=>[x+side*off,y+lift*blend,-d];
if(!open){
const fiss=.57*Math.sin(.63*d)+.45*Math.sin(.86*d+side),drift=Math.sin(d*.082+3*side);
const shelf=4+1.24*v+fiss+1.64*drift;
return [pt(-.05,-.04),pt(2.7+.58*fiss,2+.61*fiss),pt(3.23+.4*v+.32*fiss,Math.max(2.5,shelf)),
pt(4.75+.57*v,.63*h+1.06*fiss),pt(6.3+.66*fiss,.63*h+.58+fiss),
pt(7.59+.84*v+.7*fiss,h+fiss),pt(10.6+drift,h+2.38+fiss),pt(24,28)]
}
const az=side*(109+11*Math.sin(.032*d)),top=y-8+28*Math.sin(.017*d)+11*Math.sin(.052*d)+v;
return [pt(-.03,-.02),pt(6+v,-32),pt(21,-78),pt(52,-106),[az-side*12,top-17+v,-d],[az,top,-d],[az+side*58,top-36,-d]]
};
let a=profile(from);
const interval=open?4:2;
for(let d=from+interval;d<=to;d+=interval){
const c=profile(d);
for(let i=1;i<c.length;i++){
const snow=open?i===5||i===6:i===1||i===7;
const tone=snow?ice:open?dusk:rock;
const w=(open||d%4===0&&i<=5)?.82+.18*rand():.86+.08*Math.sin(i*31+d*1.7);
b.q(a[i-1],a[i],c[i],c[i-1],dim(tone,w),-1,-1)
}
if(open){
const x=edge(d)+side*(37+8*Math.sin(d/38));
if(rand()<.78)emit(x,heightAt(d)-77,-d,3,[1,.58,.26])
}else if(d%8===0){
const [x,y,z]=c[6],k=Math.floor(rand()*4),h=5+rand()*9,r=h*.24;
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
harbourLight(b,emit,p,y,z)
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
const wildSky=[6,5,7,4,3,0,1,5,0,3,7,4],wildLight=[[.984,1.,1.028],[1.06,1.06,1.04],[.97,.9,1.08],[1.1,.98,1.02],[.94,1.09,1.04],[1,1,1],[1.11,1.03,.97],[1.04,1.06,1.09],[.82,1.04,1.18],[1.02,1.06,1.08],[.87,1.04,1.14],[.94,.97,1.13]];
function trailSky(d){
const air=skyWeather(d);
farPeaks.rotation.y=.055*Math.sin(d*.00067);
mountainAir[0]=air.sunset;mountainAir[1]=air.dusk;mountainAir[2]=air.mist;mountainAir[3]=air.day;
const u=sky.material.uniforms,seam=scenerySeam(d);

const a=trailLand(seam-1),b=trailLand(seam),t=smooth(-106,92,d-seam);
u.resort.value=wildSky[t>=1?b:a];u.dayNext.value=wildSky[b];
u.dayMix.value=t>=1||a===b?0:t;
if(vistaSince==null)return;
const first=u.previousVista.value===skyImg;
const fade=smooth(0,first?.75:4.2,clockT-vistaSince);
if(first)u.horizon.value=.88*fade;else u.vistaMix.value=fade;
if(fade>=1)settleVista(u)
}
function fanOf(d){
const z=forkMetre(d);
return z>forkChoice&&z<=forkChoice+forkRun?z:0
}
function mountainGroup(parent,d){
const shift=matchType==='adventure'?mountainX(d):0;
if(!shift)return parent;
const node=new T.Group();node.position.x=shift;parent.add(node);return node
}
function makeSection(from,to){
let group=new T.Group(),main=new Batch(),trees=new Batch(),net=new Batch(),brand=new Batch(),ends=new Batch(),shops=new Batch();
let lights=[],radiance=[],scl=[];const emit=(x,y,z,w,co)=>{lights.push(x,y,z);radiance.push(...co);scl.push(w)};
let grid=new T.BufferGeometry(),pos=[],spec=[],tints=[],idx=[];
const wild=courseStyle==='adventure';
const edges=(wild||course.ridge)?[-1,0,1]:[-110,-57,-26,-13,-6,-3,-1,0,1,3,6,13,26,57,110];
for(let j=from;j<=to;j++){
let ctr=centerAt(j),hw=halfAt(j),base=heightAt(j);
const shift=wild?mountainX(j):0;
const ravine=wild&&features.find(f=>f.chasm&&j>f.d&&j<=f.d+f.chasm);
const event=wild&&expedition(j),river=event?.type===1&&event.p>=29&&event.p<=135;
const drift=features.find(f=>f.kind==='powder'&&abs(f.d-j)<=36);
const seam=wild?scenerySeam(j):0,t=smooth(-88,76,j-seam);
const fromLight=wild?wildLight[trailLand(seam-1)]:wildLight[5],toLight=wild?wildLight[trailLand(seam)]:fromLight;
const red=mix(fromLight[0],toLight[0],t),green=mix(fromLight[1],toLight[1],t),blue=mix(fromLight[2],toLight[2],t);
const z=wild?legAt(j):j%sector,biome=wild?trailLand(j):0;
const weather=wild?stretch(journeyStage(j)).storm:0;
const glaze=wild?naturalIce(j):0;
const freshSnow=weather===4||wild&&stretch(journeyStage(j)).place===10;
const frozenLake=glaze===2;
const cover=glaze?-1:
freshSnow?hw*smooth(0,55,z)*smooth(340,268,z):
wild&&wildPowder(j)?hw*smooth(0,18,z-(biome===1||biome===7?109:127))*smooth(23,0,legStart(journeyStage(j)+1)-j):drift?drift.r*smooth(36,33,abs(drift.d-j)):0;
for(let k=0;k<edges.length;k++){
tints.push(red,green,blue);
let u=edges[k],x=ctr+(Math.abs(u)>=1?sg(u)*(hw+(abs(u)-1)):0),y=base+smooth(1,6,abs(u))*(.86+.28*Math.sin(j*.19))+.037*Math.max(0,abs(u)-5);
if(wild&&!u)x=river?-4.5:forking(j)?2:x;
const voidBelow=ravine&&(!ravine.branch||k===2)||river&&event.p>29&&k===2;
let a=pos.length/3,b=a-edges.length;
pos.push(x+shift,y,-j);spec.push(ctr+shift,hw,frozenLake?-5:drift?.off||0,cover);
if(k&&j>from&&!voidBelow&&!(wild&&fanOf(j)))idx.push(b-1,a-1,a,b-1,a,b)
}
}
if(wild)splitSnow(from,to,pos,spec,tints,idx);
const sheetMesh=Batch.anchor(new T.Mesh(grid,snowMat),pos,wild?spec:false);attr(grid,'specs',spec,4);attr(grid,'snowLight',tints,3);grid.setIndex(idx);group.add(sheetMesh);
if(wild){
wildBanks(main,trees,from,to,emit,group);
if(from===0){
const d=42,x=centerAt(d)+halfAt(d)+7.1,y=heightAt(d)+1.46;
chalet(main,emit,x,y,-d,9.22,1,5.4,[true,true,false,true,false,false,true,true,true,true]);
const p=x-5.82;
main.box(p,y-.8,-d+6,.135,4.16,.135,steel);
main.box(p,y+2.64,-d+6,.39,.65,.39,amber);
main.box(p,y+3.29,-d+6,.57,.19,.57,navy);
emit(p,y+2.95,-d+6,4.25,[1,.57,.18])
}
}
else buildResort();
function buildResort(){
const region=sectorOf(mapID),backcountry=course.zone===2;
districtArt(main,from,to,emit);
for(let side of [-1,1]){
const edgeX=d=>centerAt(d)+side*halfAt(d);
const cliff=course.ridge?.side===side;
if(course.ridge)rockFace(main,trees,from,to,edgeX,side,cliff,emit);
else if(backcountry)snowSpur(main,from,to,side,false);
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
if(!course.ridge&&![3,6,9,12,15].includes(region)){
for(let j=from+9;j<to;j+=16){
const d=j+4*Math.sin(j*.93+side),u=3.76+.83*Math.cos(j*.65);
if(!region&&side>0&&d>course.len*.55||region===7&&side<0)continue;
const y=heightAt(d)+smooth(0,5,u)*(.86+.28*Math.sin(d*.19));
treeLine(main,trees,edgeX(d)+side*u,y,d,side,j*side+mapID)
}
}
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
const height=4.82+rand()*1.24,lit=Array.from({length:10},()=>rand()>.24);
chalet(main,emit,x,y,z,w,side,height,lit)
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
cableCar(main,a,b,c);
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
if(wild){
projectSlope(main.pos,from,to);projectSlope(trees.pos,from,to);projectSlope(lights,from,to,3);
divideMountain(main,trees,from,to,emit)
}
pineShadows(trees,group,wild);
main.build(geoMat,group);trees.build(pineMat,group);net.build(netMat,group);brand.build(logoMat,group);ends.build(endMat,group);shops.build(midMat,group);
let gl=new T.BufferGeometry();attr(gl,'tint',radiance,3);attr(gl,'scale',scl,1);
group.add(Batch.anchor(new T.Points(gl,glowMat),lights));scene.add(group);chunks.push({from,to:wild?to+103:to,group})
}

let sectionSeed=0,sectionStart=0,sectionMap=-1;
function buildThrough(distance){
if(sectionMap!==mapID||sectionStart>=distance||sectionStart>=TOTAL+140)return;
const fxSeed=seed;
seed=sectionSeed;
try{
while(sectionStart<distance&&sectionStart<TOTAL+140){
if(courseStyle==='adventure')seed=snowHash(sectionStart,534);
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
if(Number.isFinite(terrainDirtyFrom)){
const cut=terrainDirtyFrom;
while(chunks.length&&chunks[chunks.length-1].from>=cut)releaseSection(chunks.pop());
for(let i=wildlife.length-1;i>=0;i--)if(wildlife[i].f.d>=cut)wildlife.splice(i,1);
sectionStart=Math.min(cut,sectionStart);terrainDirtyFrom=Infinity
}
trailSky(d);
const oldest=clip.length?atPose(0).d:d;
const keepFrom=Math.min(d-430,oldest-25);
while(chunks[0]?.to<keepFrom)releaseSection(chunks.shift());
while(wildlife[0]?.f.d<d-540)wildlife.shift();
let i=0;
for(const f of features)if(f.kind==='ice'&&f.d>d-23){
snowMat.uniforms[i?'frostB':'frostA'].value.set(f.d-depthBase(d),f.off,0);if(++i===2)break
}
if(i<2)snowMat.uniforms.frostB.value.set(-500,0,0);
if(!i)snowMat.uniforms.frostA.value.set(-500,0,0)
}
const far=d+(lowQuality?(scouting?160:155):225);
buildThrough(far+(scouting||d>0?80:0));
const origin=courseStyle==='adventure'?mountainX(d):0;
for(const ch of chunks){
ch.group.visible=ch.from<far&&ch.to>d-(scouting?50:44);
if(ch.group.visible&&courseStyle==='adventure')ch.group.position.x=-origin
}
}
function rebuild(whole=false,opening=false,resumeAt){
terrainDirtyFrom=Infinity;
mountainAir.fill(0);
farPeaks.position.y=courseStyle==='adventure'?0:-64*smooth(.11,.44,course.drop/course.len);
farPeaks.rotation.y=courseStyle==='adventure'?0:(mapID-1)*2.4;
for(const ch of chunks)releaseSection(ch)
wildlife.length=0;const bands=features.filter(f=>f.kind==='ice');
for(const [i,key] of ['frostA','frostB'].entries())snowMat.uniforms[key].value.set(bands[i]?.d??-500,bands[i]?.off??0,0);
sky.material.uniforms.dayMix.value=0;
sky.material.uniforms.canyon.value=course.ridge?1:0;
snowMat.uniforms.backcountry.value=courseStyle==='adventure'?1:course.zone===2?.94:course.zone===1?.34:0;
chunks.length=0;sectionMap=mapID;sectionStart=-80;sectionSeed=11191+mapID*17;mint=col(course.tint||[0x68faff,0xffdc8a,0xff9729][mapID]);
sky.material.uniforms.resort.value=snowMat.uniforms.palette.value=courseStyle==='adventure'?0:skiTheme(mapID);snowMat.uniforms.theme.value=mapID;
if(resumeAt!=null)sectionStart=Math.max(-80,Math.floor(resumeAt/80)*80-80);
else if(courseStyle==='adventure'&&features.length)sectionStart=Math.max(-80,Math.floor(features[0].d/80)*80-80);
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
function profileMesh(b,axis,rows,tone,N=12,material=-9){
let last=-1;
for(const [x,y,z,u,v,colour=tone] of rows){
const first=b.pos.length/3;
for(let i=0;i<N;i++){
const a=i*TWO/N,c=Math.cos(a),s=Math.sin(a);
if(axis===0)b.pos.push(x,y+u*c,z+v*s);
else if(axis===1)b.pos.push(x+u*c,y,z+v*s);
else b.pos.push(x+u*c,y+v*s,z);
const light=axis===0?.78+.29*c-.09*s:axis===1?.83-.145*c-.087*s:.84+.22*s-.12*c;
const colr=axis===0&&c<-.4?dim(colour,.84):colour;
b.rgb.push(colr[0]*light,colr[1]*light,colr[2]*light);b.uv.push(material,i/N);
const j=(i+1)%N;
if(last>=0)b.idx.push(last+i,last+j,first+j,last+i,first+j,first+i)
}
last=first
}
}
function joint(b,a,e,r0,r1,tone,n=8,crease=false){
const [x,y,z]=e.map((q,i)=>q-a[i]),length=Math.hypot(x,y,z)||1;
const perp=Math.hypot(x,y),u=perp<.0001?1:y/perp,v=perp<.0001?0:-x/perp;
const tx=-v*z/length,ty=u*z/length,tz=(v*x-u*y)/length;
const row=crease?[[-.06,.41],[.04,.94],[.26,1.04],[.58,.97],[.63,.91],[.68,1.04],[.91,1],[1,.91],[1.03,.4]]:
[[-.035,.26],[.03,.95],[.36,1.02],[.95,.94],[1.02,.24]];
let last=-1;
for(const [t,scale] of row){
const first=b.pos.length/3;
for(let i=0;i<n;i++){
const angle=TWO*i/n,c=Math.cos(angle),s=Math.sin(angle),radius=mix(r0,r1,t)*scale;
const nx=c*u+s*tx,ny=c*v+s*ty;
b.pos.push(a[0]+t*x+nx*radius,a[1]+t*y+ny*radius,a[2]+t*z+s*tz*radius);
const l=(.81+.24*ny-.12*nx)*(.51+.48*scale);
b.rgb.push(tone[0]*l,tone[1]*l,tone[2]*l);b.uv.push(-9,t);
const j=(i+1)%n;
if(last>=0)b.idx.push(last+i,last+j,first+j,last+i,first+j,first+i)
}
last=first
}
}
const groundedMat=shader('varying vec2 local;void main(){local=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
'varying vec2 local;void main(){float q=clamp(1.-dot(local,local),0.,1.);gl_FragColor=vec4(.031,.09,.19,.49*q*q);}',
{},{transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-3});
function contactPatch(group,w,l){
const b=new Batch();
b.q([-1,0,-1],[1,0,-1],[1,0,1],[-1,0,1],white);
const o=b.build(groundedMat,group);o.scale.set(w,1,l);o.position.y=.042;return o
}
function animalRig(group,species,tint=1){
const root=new T.Group(),body=new Batch(),tail=new Batch(),legs=[];
group.add(root);
const deer=species==='herd',wolf=species==='wolf',fox=species==='fox',hare=species==='hare';
const fur=dim(col(deer?0xa5714a:wolf?0x677386:fox?0xc86128:0xd5dee5),tint);
const cream=col(wolf?0xc9d4d6:hare?0xfbfaf5:0xf1debf),dark=col(wolf?0x273344:0x312526),boot=hare?col(0x93a3b5):dark;
const spine=deer?1.05:wolf?.78:fox?.51:.31;
const L=deer?.7:wolf?.64:fox?.4:.255,H=deer?.332:wolf?.29:fox?.165:.164;
const mark=dim(fur,.71),u=deer?1.13:wolf?1:fox?.66:.51;
const back=(a,b,h,w,c=fur)=>[a*L,spine+H*b,0,h*H,w*H,c];
profileMesh(body,0,[back(-1.07,.1,.1,.13),back(-.88,.04,.81,.71),back(-.57,.06,.97,.78),back(-.24,.12,.82,.71),
back(.2,.02,.94,.85),back(.58,0,1.08,.81),back(.84,.14,.9,.64),back(1,.39,.51,.44)],fur);
profileMesh(body,0,[back(-.9,.65,.07,.08),back(-.6,.84,.21,.41),back(.03,.89,.132,.35),back(.55,.91,.23,.48),back(.91,.79,.1,.18)],hare?cream:mark,9);
const X=deer?.88:wolf?.92:fox?.58:.275,Y=deer?1.79:wolf?1.146:fox?.75:.52;
const head=(a,b,h,w,c=fur)=>[X+a*u,Y+b*u,0,h*u,w*u,c];
const chest=[L*.63,spine+.16*H,0];
joint(body,chest,[X-.04*u,Y,0],H*.87,.144*u,fur,11);
joint(body,[L*.82,spine-.42*H,0],[X+.012*u,Y-.04*u,0],H*.47,.112*u,deer?dim(fur,1.18):cream,10);
profileMesh(body,0,[head(-.26,.06,.05,.041),head(-.16,.025,.19,.172),head(-.04,0,.216,.175),
head(.11,-.02,.178,.146),head(.2,-.066,.117,.106),head(hare?.243:.368,-.121,.062,.064)],fur,12);
const snout=hare?.236:.357;
profileMesh(body,0,[head(.05,-.098,.073,.138),head(.21,-.143,.063,.106),head(snout,-.16,.034,.059)],cream,10);
profileMesh(body,0,[head(snout-.027,-.094,.048,.061),head(snout+.019,-.091,.046,.056),head(snout+.038,-.1,.021,.024)],boot,8);
for(const s of [-1,1]){
const eye=[X+.115*u,Y+.023*u,s*.142*u];
oval(body,...eye,.034*u,.023*u,.018*u,.21,navy);
oval(body,eye[0]+.012*u,eye[1]+.007*u,eye[2]+s*.014*u,.009*u,.008*u,.008*u,0,white);
const ear=hare?.69:deer?.273:.245;
const pt=(t,x,w)=>[X+u*(-.062+x-.14*t),Y+u*(.109+t*ear),s*u*(.097+w+t*(deer?.186:.082))];
profileMesh(body,1,[[...pt(0,0,0),.103*u,.074*u],[...pt(.33,0,0),.091*u,.06*u],
[...pt(.82,0,0),.04*u,.03*u,hare?mark:dark],[...pt(1,0,0),.003,.002,dark]],hare?fur:mark,8);
body.q(pt(.17,.073,-.038),pt(.22,.072,.048),pt(.93,.018,0),pt(.17,.073,-.038),hare?col(0xd7a6a2):dim(dark,1.3));
if(deer&&tint>.84){
let antler=[X-.06,Y+.17,s*.09];
for(let j=0;j<4;j++){
const tip=[X-.12-j*.065,Y+.36+j*.108,s*(.14+j*.09)];
joint(body,antler,tip,.033-.005*j,.029-.005*j,dark,6);
if(j)joint(body,antler,[tip[0]+.152,tip[1]+.09,tip[2]-.05*s],.019,.004,dark,5);
antler=tip
}
}
for(const front of [-1,1]){
const piece=new Batch(),hip=spine-H*.19;
const knee=[(front>0?-.028:.13)*u,-hip*.44,0],ankle=[(front>0?-.01:-.125)*u,-hip*.74,0],toe=[0,-hip+.044*u,0];
joint(piece,[0,0,0],knee,H*(front===1?.42:.59),H*(deer?.17:.31),fur);
joint(piece,knee,ankle,H*(front===1?.19:.29),.043*u,deer?mark:fox?dark:fur);
joint(piece,ankle,toe,.043*u,.034*u,deer?dark:fox?dark:cream);
oval(piece,.032*u,-hip+.058*u,0,(deer?.068:hare?.145:.096)*u,.056*u,.056*u,.015,boot);
const paw=piece.build(geoMat,root);paw.position.set(L*(front>0?.64:-.659),hip,H*.45*s);legs.push({paw,k:s,front})
}
}
profileMesh(tail,0,deer||hare?[[.05,.06,0,.045,.047],[-.07,.028,0,.09,.076],[-.18,-.1,0,.025,.035]]:
[[0,0,0,.08*u,.08*u],[-.33*u,-.09*u,0,.147*u,.113*u],[-.54*u,-.14*u,0,.178*u,.144*u],[-.81*u,-.201*u,0,.135*u,.11*u],[-.89*u,-.216*u,0,.121*u,.094*u,fox?cream:dark],[-1.11*u,-.199*u,0,.003,.003,fox?cream:dark]],deer||hare?cream:fur,10);
const plume=tail.build(geoMat,root);plume.position.set(-.94*L,spine+.53*H,0);
body.build(geoMat,root);
return {root,legs,plume}
}
function runningRig(rig,gait,gain){
const {plume,legs}=rig;
plume.rotation.z=.22*Math.sin(gait+.55);plume.rotation.y=.19*Math.cos(gait);
for(const {paw,k,front} of legs)paw.rotation.z=gain*front*Math.cos(gait+.38*k)+.081*front
}
const wildlife=[];
function iceMark(b,emit,d,x,side){
const y=heightAt(d),z=-d;
const cyan=col(0x32ebff),ink=col(0x063a58);
b.box(x,y-.28,z,.075,1.41,.067,steel);
const p=(a,h,v=0)=>[x+a,y+1.09+h,z+v];
const diamond=(r,v,c)=>b.q(p(-r,0,v),p(0,r,v),p(r,0,v),p(0,-r,v),c);
diamond(.57,0,cyan);diamond(.51,.024,ink);
for(let j=0;j<6;j++){
const co=Math.cos(PI*j/3),si=Math.sin(PI*j/3);
const tip=(r,u=0)=>p(co*r-si*u,si*r+co*u,.051);
b.tube(tip(0),tip(.34),.051,white,true);
for(const s of [-1,1])b.tube(tip(.185),tip(.258,.079*s),.035,white,true)
}
emit(x,y+.33,z,2.2,[.025,.8,1]);
for(let i=0;i<2;i++){
const a=side*(.6+i*.58),pos=(u,m)=>[x+u,heightAt(m)+.055,-m];
for(const t of [-1,1])b.tube(pos(a,d+t*.5),pos(a+side*.43,d),.149,cyan,true)
}
}
function buildCourseArt(b,section,from,to,emit,trees){
if(matchType==='adventure')buildMeetings(section,from,to);
const cyan=col(0x29edfa),ink=col(0x103356),gold=col(0xffcc42),orange=col(0xff601c);
if(matchType==='adventure'||mapID===0){
for(let m=from;m<to;m++){
const k=mapID===0&&matchType!=='adventure'?+(m>=870&&m<1170)*3:naturalIce(m);
if(!k)continue;
const start=k===3?m===870:naturalIce(m-1)!==k;
if(!start&&m%9!==0)continue;
for(const side of [-1,1]){
if(k===2&&side>0)continue;
const x=centerAt(m)+side*(k===3?4.85:k===2?5:halfAt(m)*iceShoulder),y=heightAt(m);
if(start)iceMark(b,emit,m,x,side);
else{
b.box(x,y-.04,-m,.065,.32,.07,navy);b.box(x,y+.24,-m,.086,.14,.09,cyan);
emit(x,y+.39,-m,1.26,[.065,.76,.92])
}
}
}
}
for(const f of features){
const {x,d,r,kind}=f;
if(d<from||d>=to)continue;
const y=heightAt(d),z=-d,group=mountainGroup(section,d);
if(kind==='crossing'){crossingArt(b,group,f,emit);continue}
if(kind==='parade'||kind==='secret'||kind==='wake'){buildEpisode(b,group,f,emit);continue}
if(kind==='viaduct'){railBridge(b,group,f,emit);continue}
if(kind==='vista'){alpineVista(b,group,f,emit);continue}
if(kind==='guest'){buildGuest(group,f);continue}
if(kind==='expedition'){expeditionArt(b,group,f,emit);continue}
if(kind==='personal')buildEpisode(b,group,f,emit);
if(['personal','fork','arch'].includes(kind)){passArt(b,trees,f,emit);continue}
if(['bend','wall','ring','rock','ball','paw','lake','split'].includes(kind)){wildArt(b,group,f,emit,trees)}else if(kind==='item'){
if(f.type==='aid'){
for(const gold of [false,true]){
const root=aidCase(gold).build(geoMat,group);
root.position.set(x,y+1.25,z);wildlife.push({f,root,pickup:true,gold})
}
continue
}
if(f.drop||f.type==='eagle')airDelivery(group,f);
const spark=f.type==='spark',tint=spark?gold:f.type==='eagle'?gold:f.type==='wing'?cyan:f.type==='rush'?gold:col(0xaf92ff);
const marker=new Batch(),vertex=([u,v],front=0)=>[u,v,front];
const diamond=[[0,1.19],[-1.04,0],[0,-1.19],[1.04,0]];
if(!spark){
marker.q(...diamond.map(a=>vertex(a)),tint);
marker.q(...diamond.map(([u,v])=>vertex([u*.81,v*.81],.04)),ink)
}
const shapes={
spark:[[0,.72],[-.17,.18],[-.62,0],[-.17,-.18],[0,-.72],[.17,-.18],[.62,0],[.17,.18]],
wing:[[-.74,.43],[-.25,.31],[0,.04],[.25,.31],[.74,.43],[.48,.02],[.25,-.09],[.39,-.11],[0,-.52],[-.39,-.11],[-.25,-.09],[-.48,.02]],
freeze:[[0,.69],[.44,.1],[.28,-.39],[0,-.62],[-.28,-.39],[-.44,.1]],
rush:[[-.36,-.07],[.03,.62],[.35,.62],[.12,.14],[.4,.14],[-.23,-.62],[-.06,-.07]]
};
const glyph=shapes[f.type==='eagle'?'wing':f.type];
const tip=[0,0,spark?.23:.08],rim=spark?0:.08;
glyph.forEach((pt,i)=>{
const a=vertex(pt,rim),b=vertex(glyph[(i+1)%glyph.length],rim);
marker.q(tip,a,b,tip,spark?col([0xfff8da,0xffb725,0xd27115,0xffe16a][i%4]):tint);
if(spark)marker.q(a,[a[0]*1.08,a[1]*1.08,-.06],[b[0]*1.08,b[1]*1.08,-.06],b,col(0xab5717))
});
const root=marker.build(geoMat,group),glow=new T.BufferGeometry();
attr(glow,'position',spark?[0,.47,0,0,-.47,0]:[-.98,0,0,.98,0,0],3);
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
const hue=k>r?dim(snowWhite,.78):k>r-.21?cyan:k>r-.35?ink:j===f.len*2-1?gold:dim(snowWhite,.785+.076*j/(2*f.len));
const snow=k>r||k<=r-.35&&j<f.len*2-1;
b.q(pt(a,n),pt(c,n),pt(c,m),pt(a,m),hue,snow?-2:0,snow?-2:1)
}
b.q(pt(a,d),pt(c,d),[x+c,y,z],[x+a,y,z],dim(snowWhite,.72),-2,-2)
}
for(const side of [-1,1]){
for(const l of [d-2,d-4.1,d-6.2]){
b.q(pt(0,l,.005),pt(side*1.39,l-1,.005),pt(side*1.39,l-1.45,.005),pt(0,l-.45,.005),ink)
}
const ex=x+side*(r+.6);
b.box(ex,y,z,.095,2.04,.095,ink);
b.box(ex,y+1.48,z,.13,.61,.13,gold);
b.q([ex,y+1.93,z],[ex+side*.78,y+1.75,z],[ex+side*.78,y+1.45,z],[ex,y+1.31,z],gold);
emit(ex,y+2,z,2.9,[1,.82,.24]);
for(let i=0;i<4;i++){
const m=d+Math.max(7,(f.chasm||0)+.65)+i*2.6;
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
for(const side of [-1,1])iceMark(b,emit,d-18,centerAt(d-18)+f.off+side*r,side);
for(let l=d-18;l<=d+18;l+=6)for(let side of [-1,1]){
const m=centerAt(l)+f.off+side*r,h=heightAt(l);
b.box(m,h,-l,.096,.47,.096,ink);
b.box(m,h+.3,-l,.115,.18,.115,cyan);
emit(m,h+.48,-l,1.38,[.17,.77,1])
}
}else if(f.animal){
const rig=animalRig(group,kind),shade=contactPatch(group,kind==='fox'?.96:.62,.365);
wildlife.push({...rig,shade,f});
rig.root.position.set(crossingX(f,0),y,z);shade.position.copy(rig.root.position);
shade.position.y+=.047;shade.rotation.x=Math.atan(slopeAt(d));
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
const {f,root,shade}=entry;
if(entry.lodge){entry.root.visible=s.week==null;continue}
if(entry.post||entry.thanks||entry.story){moveMeeting(entry,s);continue}
if(entry.passage){moveCrossing(entry,s);continue}
if(entry.trailGuest){moveTrailGuest(entry,s);continue}
if(entry.rotor){root.rotation.z=f.d*.41+s.t*.54;continue}
if(entry.pickup){
const ahead=f.d-s.d;
root.visible=ahead>0&&ahead<134&&(f.type!=='aid'||entry.gold===(s.healed>=medLimit));
if(root.visible){
root.scale.setScalar(.24+.76*smooth(0,5,ahead));
if(f.type==='aid')root.position.y=heightAt(f.d)+1.25+.09*Math.sin(s.t*3);
if(f.type==='spark'){
const phase=s.t*3+f.d;
root.rotation.y=.48*Math.sin(phase);root.rotation.z=.1*Math.cos(phase);
root.position.y=heightAt(f.d)+1.29+.1*Math.sin(phase)
}
}
continue
}
if(entry.episode){moveEpisode(entry,s);continue}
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
root.position.set(x,heightAt(f.d)+lift*(f.kind==='fox'?.086:.174)+.021,-f.d);
root.rotation.z=.082*Math.cos(gait);root.scale.x=v<0?-1:1;
runningRig(entry,gait,.65);shade.position.x=x;shade.scale.z=.365-lift*.069
}
}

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
const lastHitSeconds=1.08;
function lastHitPose(s,elapsed){
const phase=Math.min(elapsed,.52);
const barrier=features.some(f=>abs(f.d-s.d)<.5&&(f.kind==='bend'||f.kind==='wall'||f.kind==='tree'));
const d=barrier?s.d-1.65*smooth(0,.42,phase):s.d;
return {...s,d,t:s.t+elapsed,fall:1.38-phase*.72,speed:s.speed*Math.exp(-6*phase),
jolt:Math.max(0,1-5*phase),boostFX:0}
}
function animateEscape(s,ready){
if(updateEscape)updateEscape(s,!ready&&matchType==='adventure'&&s.gap!=null&&mode!=='help'&&mode!=='finish')
}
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

rebuild(false,true);
bootProgress(96,'正在装配滑手');
let riderPanels,count,idxN,gearBytes,hairLimit,keyframes,riderGeo,xyz,clrs,vertBuf,colorBuf,regionID;
let headBegin,headEnd;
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
const regions=gearBytes.slice();
riderPanels=suitPanels(count);
for(let i=riderPanels[2];i<riderPanels[6];i++)if(gear[i]===1)regions[i]=10;
for(let i=gear.indexOf(4);i<=gear.lastIndexOf(8);i++)if(regions[i]===0)regions[i]=9;
regionID=new T.BufferAttribute(regions,1);
riderGeo.setAttribute('position',vertBuf);riderGeo.setAttribute('shade',colorBuf);riderGeo.setAttribute('regionID',regionID);
riderGeo.setAttribute('restPose',new T.BufferAttribute(keyframes[4].original,3));
headBegin=gear.indexOf(4)*3;headEnd=(gear.lastIndexOf(8)+1)*3;
hairLimit=riderGeo.index.array.findIndex(i=>gearBytes[i]===6);
if(hairLimit<0)hairLimit=idxN;
riderGeo.setDrawRange(0,hairLimit)
}
installRider(initialRig);
let rideMat=shader(`attribute vec3 shade;varying vec3 c;varying vec3 vpos;uniform float lumi;
void main(){vec4 p=modelViewMatrix*vec4(position,1.);vpos=p.xyz*mat3(viewMatrix);
c=(shade*vec3(.96,.998,1.05))*lumi;
gl_Position=projectionMatrix*p;}`,`
uniform vec4 arcAir;varying vec3 c;varying vec3 vpos;
void main(){vec3 n=normalize(cross(dFdx(vpos),dFdy(vpos)));vec3 e=normalize(-vpos);
float rim=pow(max(0.,1.-abs(dot(n,e))),2.4);
vec3 z=c+vec3(.049,.091,.12)*rim*max(0.,dot(n,vec3(.31,.78,-.49)));
float key=clamp(dot(n,vec3(.50,.65,-.57)),0.,1.);
z*=vec3(.98,.993,1.)+.085*key;
z+=rim*(.34+.66*key)*mix(vec3(.078,.145,.19),vec3(.66,.31,.106),arcAir.x);
z+=z*vec3(.21,.054,-.069)*arcAir.x*key;
z*=1.-arcAir.y*.076;
float sunlit=max(0.,dot(n,vec3(-.52,.63,-.57)));
z+=arcAir.w*(z*vec3(.235,.186,.113)*sunlit+rim*sunlit*vec3(.34,.296,.21));
z+=vec3(.061,.089,.142)*max(0.,-n.y)*(.43+.57*arcAir.w);
z+=vec3(.264,.132,.046)*arcAir.x*rim*key;
vec3 shoulder=max(z-.814,vec3(0.));
z+=shoulder/(1.+3.45*shoulder)-shoulder;
gl_FragColor=vec4(z,1.);}`,{lumi:1});
const mount=new T.Group(),actor=new T.Mesh(riderGeo,rideMat);
actor.rotation.order='YXZ';actor.frustumCulled=false;mount.add(actor);scene.add(mount);
const shTarget=new T.WebGLRenderTarget(smallDevice?192:320,smallDevice?192:320,{depthBuffer:false}),shScene=new T.Scene(),shCam=new T.Camera();
const shActor=new T.Mesh(riderGeo,shader(`uniform vec4 arcAir;void main(){vec3 d=(modelMatrix*vec4(position,1.)).xyz;
gl_Position=vec4((d.xz+mix(vec2(.89,.52),vec2(-1.2,.96),arcAir.x)*d.y)*.38,0.,1.);}`,`
void main(){gl_FragColor=vec4(1.);}`,{},{depthTest:false,depthWrite:false}));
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
let pivotX=0,pivotZ=0,fallPos=0;
function blendRiderPose(s,ready,xyz,clrs){
let direction=abs(s.stance%2)?-1:1,effEdge=s.edge*leadSign,crouch=s.tuck,fl=s.fall?1.658-s.fall:0;
let falling=s.fall?smooth(0,.44,fl)*(1-smooth(.78,1.38,fl)):0;
let e=ready?-.025:effEdge;
let weight=clamp(4-e*4*direction,0,8),a=Math.floor(weight),b=Math.min(8,a+1),k=weight-a;
let c=0,amt=0;
if(s.fall){c=s.fallDir*direction<0?16:17;amt=clamp(falling*1.38+.24*(1-fl/1.38))}
else if(s.air){
const p=clamp(1-s.air/Math.max(.001,s.airtime));
const gather=smooth(.055,.29,p),open=smooth(.67,.94,p);
a=11;b=12;c=10;
k=gather*Math.max(smooth(.03,.91,s.grab),s.somersault?.74*(1-open):0);
amt=.72*(1-smooth(0,.16,p))+.23*open*(1-k)+.14*gather*(1-open)*(1-k)
}
else if(s.onBox){
c=10;amt=.51+.07*Math.sin(s.d*1.4)
}
else if(abs(s.press)>.033){c=s.press>0?13:14;amt=clamp(abs(s.press))*(1-.12*Math.sin(abs(s.pivot)))}
else if(s.charging||s.landing>.03||s.low>.15||s.lipLift){
const absorb=smooth(.02,.76,s.landing)*(1-.77*smooth(.78,1,s.landing));
c=10;amt=clamp(Math.max(smooth(0,.60,s.charging),absorb,s.low*.87,s.lipLift*.48))
}
else if(s.impact||s.stumble>.11||s.danger>.06){c=15;amt=clamp(Math.max(s.stumble,s.danger,s.impact/HIT_WINDOW))}
else if(crouch>.07){c=9;amt=crouch}
else{
const flat=1-smooth(.08,.95,abs(e));
c=10;amt=ready?.035+.022*Math.sin(clockT*1.76):
flat*(.083+.103*s.turnLoad+.24*Math.sin(PI*s.rollOver/.26)*smooth(.06,.63,abs(s.drive))+.018*Math.sin(s.d*.57)
+.33*smooth(.12,.72,abs(s.slip)))
}
let alt=clamp(s.switchF);
if(s.foot||s.air)alt=abs(Math.round(s.spinStart/PI)%2);
let set=alt>.5?18:0,other=18-set,tip=Math.min(alt,1-alt);
let ka=keyframes[set+a],kb=keyframes[set+b],kc=keyframes[set+c],kd=keyframes[other+(amt>.55?c:a)];
let w0=(1-amt)*(1-k)*(1-tip),w1=(1-amt)*k*(1-tip),w2=amt*(1-tip),w3=tip;
for(let j=0;j<xyz.length;j++){
xyz[j]=(ka.p[j]*w0+kb.p[j]*w1+kc.p[j]*w2+kd.p[j]*w3)/14000;
clrs[j]=ka.c[j]*w0+kb.c[j]*w1+kc.c[j]*w2+kd.c[j]*w3;
}
}
function separateTurns(s,v){
if(s.fall||s.air||s.foot||s.onBox||s.low>.5||abs(s.slip)<.045)return;
const a=-leadSign*s.slip*.56*smooth(.045,.36,abs(s.slip))*(1-smooth(.12,.5,s.low));
const co=Math.cos(a)-1,si=Math.sin(a);
for(let i=0;i<v.length;i+=3){
const k=smooth(.55,1.09,v[i+1]);if(!k)continue;
const x=v[i],z=v[i+2];
v[i]+=k*(co*x-si*z);v[i+2]+=k*(si*x+co*z)
}
}
function leadGaze(s,ready,v){
if(headBegin<0||headEnd<=headBegin)return;
if(s.switchF>.01&&s.switchF<.99&&!s.foot&&!s.air)steadyHead(v);
if(s.fall)return;
const angle=ready?.082*Math.sin(clockT*.91)+.025*Math.sin(clockT*1.71):
leadSign*(s.stance%2?-1:1)*(.13*s.drive-.069*s.edge);
if(!(abs(angle)>.001))return;
const x=v[headBegin],z=v[headBegin+2],co=Math.cos(angle),si=Math.sin(angle);
for(let i=headBegin;i<headEnd;i+=3){
const a=v[i]-x,b=v[i+2]-z;
v[i]=x+co*a-si*b;v[i+2]=z+si*a+co*b
}
}
function recapPose(){
const frames=focusReel?.frames||clip;
let pose=null,best=-Infinity;
for(const f of frames){
if(!f||f.fall||f.impact||f.danger>.4||f.stumble>.25||f.speed<1)continue;
const away=focusReel?abs(f.t-focusReel.at):0;
if(away>2.5)continue;
const air=f.air&&f.airtime?Math.sin(PI*f.air/f.airtime):0;
const score=air>0?1.8+2*air+f.grab*.72+(f.somersault?.3:0):
Math.max(abs(f.edge),abs(f.press)*1.25,f.tuck*.7)+f.turnLoad*.12;
const rank=score-.15*away+Math.min(25,f.speed)*.004;
if(rank>best){best=rank;pose=f}
}
return pose
}
function posePortrait(hero,camera,pose){
const {position,shade}=hero.geometry.attributes;
if(alpineMode)fitSkis(hero,poseSkier(pose,false,position.array,shade.array),save.board);
else{fitSkis(hero,null);blendRiderPose(pose,false,position.array,shade.array);leadGaze(pose,false,position.array)}
position.needsUpdate=shade.needsUpdate=true;
hero.scale.x=leadSign;
hero.position.set(0,0,0);
hero.rotation.set(pose.air?.13*Math.sin(TWO*pose.air/pose.airtime):Math.atan(pose.rampPitch),0,0);
invertBody(hero,flipAngle(pose),0);
dressExtras(hero,save,position.array,1,pose.speed);
const angle=leadSign===1?-2.34:-1.23;
camera.position.set(leadSign*Math.sin(angle)*2.6,pose.air?-.44:.48,Math.cos(angle)*2.6);
camera.lookAt(0,.75,0);camera.rotateZ(pose.air?.47:.22+.12*pose.edge);
camera.zoom=1;camera.updateProjectionMatrix();camera.updateMatrixWorld();hero.updateMatrixWorld();
const matrix=new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse).multiply(hero.matrixWorld);
const v=new V(),min=new V(Infinity,Infinity,Infinity),max=new V(-Infinity,-Infinity,-Infinity);
for(let i=0;i<position.count;i++){
if(gearBytes[i]===6&&riderGeo.drawRange.count===hairLimit)continue;
v.fromBufferAttribute(position,i).applyMatrix4(matrix);min.min(v);max.max(v)
}
if(alpineMode)for(const child of skiMounts.get(hero)||[]){
const pos=child.geometry.attributes.position,m=matrix.clone().multiply(child.matrix);
for(let i=0;i<pos.count;i++){
v.fromBufferAttribute(pos,i).applyMatrix4(m);min.min(v);max.max(v)
}
}
camera.zoom=1.56/Math.max(max.x-min.x,max.y-min.y);
camera.updateProjectionMatrix();
camera.projectionMatrix.elements[8]=(min.x+max.x)*.5*camera.zoom;
camera.projectionMatrix.elements[9]=(min.y+max.y)*.5*camera.zoom
}
function animatePlayer(s,dt,ready){
animateCrossings(s);animateEscape(s,ready);
if(s.rescueReady&&s.rescueAge<.9)s={...s,fall:.99*smooth(.9,.22,s.rescueAge)};
const direction=abs(s.stance%2)?-1:1,fl=s.fall?1.658-s.fall:0;
let prone=s.fall?smooth(.05,.38,fl)*(1-smooth(.72,1.29,fl)):0;
let home=ready&&screenMode==='home';
const look=screenMode==='fit'&&preview?preview:save;
if(alpineMode){
const limbs=poseSkier(s,ready,xyz,clrs);
fitSkis(actor,limbs,look.board);fitSkis(shActor,limbs,look.board,true)
}else{
fitSkis(actor,null);fitSkis(shActor,null);
blendRiderPose(s,ready,xyz,clrs);if(!ready)separateTurns(s,xyz);leadGaze(s,ready,xyz)
}
vertBuf.needsUpdate=colorBuf.needsUpdate=true;
if(ready&&screenMode==='shop')return;
dressExtras(actor,look,xyz,1,s.speed);
const sweep=s.foot?-.094*Math.sin(2*s.pivot):0;
actor.scale.x=leadSign;
let yaw=ready?-((home?2.41:2.29)*leadSign+spinPreview):s.yaw+s.slip+s.yawSpin+sweep+prone*.96*s.fallSide;
if(alpineMode){
if(ready)yaw=-2.68-spinPreview;
else yaw-=s.slip*skiWedge(s)
}
const slope=slopeAt(s.d);
const tilt=s.air?.13*Math.sin(2*PI*s.air/s.airtime)+s.takeoff*.15*(s.air/s.airtime)**4:
Math.atan(slope+s.rampPitch)-Math.atan(slope);
let roll=prone*(1.548+.068*Math.sin((fl-.37)*12)*Math.exp(-4.7*Math.max(0,fl-.37)))*s.fallDir*direction;
if(s.onBox)roll+=s.railBalance*.18;
actor.rotation.set(tilt,-yaw,roll,'YXZ');
let pivot=s.foot?s.foot*.51*clamp(abs(s.press)):0;
let px=pivot*(Math.sin(s.yaw)-Math.sin(s.yaw+s.pivot+sweep)),pz=pivot*(Math.cos(s.yaw+s.pivot+sweep)-Math.cos(s.yaw));
pivotX=approach(pivotX,px,s.foot?30:8,dt);pivotZ=approach(pivotZ,pz,s.foot?30:8,dt);
const lift=s.loft+s.lipLift;
actor.position.set(pivotX,.002+.015*smooth(0,.035,s.lipLift)+prone*.114,pivotZ);
if(s.air&&s.airtime&&!s.glide&&!s.thermal){
const phase=1-s.air/s.airtime;
actor.position.y+=(.08+.16*s.grab)*smooth(.035,.30,phase)*(1-smooth(.69,.98,phase))
}
invertBody(actor,flipAngle(s),s.yaw);
if(prone>0){let min=0;
let m=new T.Matrix4().makeRotationFromEuler(actor.rotation).elements;
for(let i=0;i<xyz.length;i+=3)min=Math.min(min,xyz[i]*m[1]+xyz[i+1]*m[5]+xyz[i+2]*m[9]);
actor.position.y=Math.max(.002,-min+.007);
}
mount.rotation.x=Math.atan(slope);mount.position.set(s.x,heightAt(s.d)+lift,-s.d);
mount.updateMatrixWorld(true);
if(ready&&screenMode==='fit'&&kitTab&&rack?.zoom&&rack.face)framePortrait(portrait?0:.54);
rideMat.uniforms.lumi.value=1.05+.051*Math.sin(s.d*.224+s.x*.06)+.015*Math.sin(.67*s.d);
shActor.matrix.copy(actor.matrixWorld);
const shPose=shActor.matrix.elements;
shPose[12]-=mount.position.x;shPose[13]-=mount.position.y;shPose[14]-=mount.position.z;
shActor.matrixWorldNeedsUpdate=true;
renderer.setRenderTarget(shTarget);renderer.setClearColor(0);renderer.render(shScene,shCam);renderer.setRenderTarget(null);
snowMat.uniforms.rider.value.set(s.x+pivotX,Math.exp(-s.loft*5),-s.d+pivotZ+(matchType==='adventure'?depthBase(s.d):0));snowMat.uniforms.shadowAxis.value.set(Math.cos(yaw),Math.sin(yaw),0);
snowMat.uniforms.headlamp.value.set(Math.sin(s.yaw),-Math.cos(s.yaw),ready||s.fall?0:Math.exp(-s.loft*.25));
}
const snowN=990,particleGeo=new T.BufferGeometry(),snowPts=new Float32Array(snowN*3),snowVers=new Float32Array(snowN*3),life=new Float32Array(snowN),sSize=new Float32Array(snowN);
let pIndex=0,emitAcc=0;
const snowSh=shader(`attribute float age;attribute float diam;uniform float pixel;varying float opacity,haze;
void main(){
vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;
haze=smoothstep(.037,.105,diam);
float stretch=1.+haze*(1.-smoothstep(.0,.65,age))*.83;
gl_PointSize=clamp(pixel*diam*stretch/max(.28,-p.z),1.,88.);
opacity=smoothstep(.0,.26,age)*mix(.84,.17,haze)*smoothstep(.24,1.4,-p.z);
}`,`
uniform vec4 arcAir;varying float opacity,haze;
void main(){
vec2 xy=gl_PointCoord-.5;float q=dot(xy,xy);
vec3 flake=mix(vec3(.907,.967,1.),vec3(1.,.873,.742),arcAir.x);
flake-=haze*vec3(.086,.059,.017);
gl_FragColor=vec4(flake,opacity*(1.-smoothstep(.008,.246,q)));
}`,{pixel:pxh},{transparent:true,depthWrite:false});
particleGeo.setAttribute('position',new T.BufferAttribute(snowPts,3));particleGeo.setAttribute('age',new T.BufferAttribute(life,1));particleGeo.setAttribute('diam',new T.BufferAttribute(sSize,1));
const powder=new T.Points(particleGeo,snowSh);powder.frustumCulled=false;scene.add(powder);
const streakGeom=new T.BufferGeometry(),ns=420,ribbon=new Float32Array(3*4*ns),indices=[];
for(let j=0;j<ns;j++){let i=4*j;indices.push(i,i+1,i+2,i+2,i+1,i+3)}
streakGeom.setIndex(indices);streakGeom.setAttribute('position',new T.BufferAttribute(ribbon,3));
const trackProfile=new Float32Array(8*ns).fill(-1);
streakGeom.setAttribute('imprint',new T.BufferAttribute(trackProfile,2).setUsage(T.DynamicDrawUsage));
const furrow=new Float32Array(4*ns);
for(let i=0;i<ns;i++)furrow.set([-1,1,-1,1],i*4);
streakGeom.setAttribute('lip',new T.BufferAttribute(furrow,1));
let markMat=shader(`attribute float lip;attribute vec2 imprint;varying vec3 world,profile;
void main(){profile=vec3(lip,imprint);vec4 p=modelViewMatrix*vec4(position,1.);world=vec3(position.x,p.z,position.z);gl_Position=projectionMatrix*p;}`,`
uniform sampler2D grain;uniform vec4 arcAir;varying vec3 world,profile;
void main(){
float edge=profile.x,rub=profile.y,pressure=profile.z;
float ridge=texture2D(grain,world.xz*.012).r-.5;
float q=abs(edge);
float fade=1.-smoothstep(6.,26.,abs(world.y));
if(rub>=0.){
float depth=abs(pressure),bite=smoothstep(.025,.21,depth)*(1.-rub);
float bed=1.-smoothstep(.18,1.,abs(edge+ridge*(.13+.28*rub)));
float e=-sign(pressure)*edge+ridge*(.07+.08*depth);
float aa=min(.28,.42*fwidth(edge));
float trough=1.-smoothstep(.0,.74+aa,abs(e+.15));
float cut=1.-smoothstep(.02,.24+aa,abs(e+.055));
float crest=1.-smoothstep(.03,.48+aa,abs(e-.42+ridge*.16));
float shade=mix((.05+.103*rub)*bed,(.084+.13*depth)*trough+(.078+.124*depth)*cut,bite);
float light=bite*crest*(.11+.36*depth)*(.92+.52*ridge);
vec3 shadow=mix(vec3(.099,.201,.332),vec3(.224,.179,.31),arcAir.x);
vec3 snow=vec3(.985,.995,1.)-arcAir.x*vec3(0.,.062,.14);
float alpha=shade+light;
vec3 ink=mix(shadow,snow,light/max(alpha,.0001));
gl_FragColor=vec4(ink,fade*alpha*(1.-smoothstep(.76,1.,q)));
return;
}
float lip=smoothstep(.23,.72,q+ridge*.55);
vec3 c=mix(vec3(.052,.192,.349),vec3(.94,.977,1.),lip);
gl_FragColor=vec4(c,fade*(.295+.22*lip)*(1.-smoothstep(.72,1.,q)));
}`,{grain:dust},{transparent:true,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1,depthWrite:false});
let track=new T.Mesh(streakGeom,markMat);track.frustumCulled=false;scene.add(track);let oldTrack=null,trackN=0;
function makeSnowFan(){
const capacity=48,geometry=new T.BufferGeometry(),uv=[],tri=[];
const xyz=new Float32Array(capacity*12),shape=new Float32Array(capacity*16);
const slots=Array.from({length:capacity},()=>({age:1}));
for(let i=0;i<capacity;i++){
const j=4*i;tri.push(j,j+1,j+2,j+2,j+1,j+3);uv.push(-1,-1,1,-1,-1,1,1,1)
}
geometry.setIndex(tri);attr(geometry,'uv',uv,2);
const centers=new T.BufferAttribute(xyz,3).setUsage(T.DynamicDrawUsage);
const sizes=new T.BufferAttribute(shape,4).setUsage(T.DynamicDrawUsage);
geometry.setAttribute('position',centers);geometry.setAttribute('plume',sizes);
const mat=shader(`
attribute vec4 plume;varying vec2 q,grainAt;varying float strength;
void main(){
vec4 p=modelViewMatrix*vec4(position,1.);
q=uv;grainAt=vec2(plume.w,plume.w*.41)+uv*(.0025+.002*plume.x);
strength=plume.y*smoothstep(.76,2.54,-p.z);
p.xy+=vec2(uv.x+uv.y*plume.z,uv.y*.84)*plume.x;
gl_Position=projectionMatrix*p;
}`,`
uniform sampler2D grain;uniform vec4 arcAir;
varying vec2 q,grainAt;varying float strength;
void main(){
float n=texture2D(grain,grainAt).r+.46*texture2D(grain,grainAt*3.7).r;
float loft=clamp(.46+.52*q.y+.36*(n-.68),0.,1.);
float cloud=1.-smoothstep(.025,.98,dot(q,q)+.52*(n-.68));
vec3 cold=mix(vec3(.434,.582,.778),vec3(.963,.984,1.),loft);
vec3 warm=mix(vec3(.61,.626,.808),vec3(1.,.953,.846),loft);
vec3 c=mix(cold,warm,arcAir.x)+(.11+.12*arcAir.w)*loft;
gl_FragColor=vec4(c,cloud*strength*(.79+.32*n));
}`,{grain:dust},{transparent:true,depthWrite:false});
const mesh=new T.Mesh(geometry,mat);mesh.frustumCulled=false;mesh.visible=false;scene.add(mesh);
let head=0,carry=0,priorX=0,priorD=0,linked=false;
function reset(){
mesh.visible=linked=false;head=carry=0;
for(const v of slots)v.age=1
}
function update(s,dt,x,d,dir,side,contact,load,origin=0,base={x:0,y:0,z:0}){
mesh.position.set(base.x-origin,base.y,base.z);
if(dt<=0)return;
const length=linked?Math.hypot(x-priorX,d-priorD):0;
if(!contact||length>3.8||d<priorD-.25)carry=0;
else if(length>0&&load>.055){
const stride=lowQuality?.31:.235;
for(let l=stride-carry;l<=length;l+=stride){
const t=l/length,at=mix(priorD,d,t),p=mix(priorX,x,t);
const burst=s.landing>.45||s.fall;
for(let i=0;i<(burst?2:1);i++){
const v=slots[head++%capacity],sign=i?-side:side;
const salt=(Math.sin(at*7.19+sign)+1)*.5;
v.age=(1-t)*dt;v.load=load;v.side=sign;v.salt=salt;
v.x=p+sign*(alpineMode?.20:.075);v.y=heightAt(at)+.042;v.d=at;
const out=sign*(.83+load*(2.14+salt*2.61));
v.dx=out*Math.cos(dir)+.45+.26*Math.cos(.28*(s.t||0));v.dz=out*Math.sin(dir)-s.speed*.069;
v.up=(.76+load*(2.47+.98*salt));v.span=.29+.25*load
}
}
carry=(carry+length)%stride
}
priorX=x;priorD=d;linked=contact;
let n=0;
for(const v of slots){
if(v.age>=1||v.age>=v.span)continue;
const a=v.age,t=a/v.span;
v.age+=dt;
const r=(.115+(1.42+.65*v.salt)*a)*(.62+.92*v.load);
const alpha=(.17+.49*v.load)*(1-smooth(.11,1,t))*smooth(0,.072,t);
const px=v.x+a*v.dx,py=v.y+a*(v.up-4.95*a),pz=-v.d+a*v.dz;
for(let j=4*n;j<4*n+4;j++){
xyz[3*j]=px-base.x;xyz[3*j+1]=py-base.y;xyz[3*j+2]=pz-base.z;
shape[4*j]=r;shape[4*j+1]=alpha;shape[4*j+2]=v.side*.41;shape[4*j+3]=v.salt
}
n++
}
mesh.visible=n>0;geometry.setDrawRange(0,n*6);
if(n)centers.needsUpdate=sizes.needsUpdate=true
}
return {reset,update}
}
const snowFan=makeSnowFan(),sprayBase={x:0,y:0,z:0};
function pinSpray(d,origin){
const z=d>4096?-Math.floor(d/256)*256:0;
if(z===sprayBase.z)return;
const x=z?Math.trunc(origin/128)*128:0,y=z?Math.trunc(heightAt(d)/128)*128:0;
for(const a of [ribbon,snowPts])for(let i=0;i<a.length;i+=3){
a[i]+=sprayBase.x-x;a[i+1]+=sprayBase.y-y;a[i+2]+=sprayBase.z-z
}
Object.assign(sprayBase,{x,y,z});streakGeom.attributes.position.needsUpdate=true
}
function deposit(points,i){
for(let j=0;j<points.length;j+=3){
points[j]-=sprayBase.x;points[j+1]-=sprayBase.y;points[j+2]-=sprayBase.z
}
ribbon.set(points,i)
}
function clearParticles(){
sprayBase.x=sprayBase.y=sprayBase.z=0;
snowFan.reset();ribbon.fill(0);trackProfile.fill(-1);life.fill(0);
oldTrack=null;emitAcc=trackN=pIndex=0;pivotX=pivotZ=0;
streakGeom.attributes.imprint.needsUpdate=streakGeom.attributes.position.needsUpdate=true
}
function snowFX(s,dt,ready){
const bite=abs(s.edge)*(.26+.35*(s.turnLoad||0));
const unload=.19*Math.sin(PI*s.rollOver/.26);
let factor=s.fall?1.65:clamp((s.powder?.49:0)+abs(s.slip)*1.67+bite+unload+.47*s.landing+.22*abs(s.press),0,1.2);
const side=-sg((abs(s.slip)>.15?s.slip:s.edge)||s.slip||s.yaw||1);
const dir=s.yaw+s.slip,sinDir=Math.sin(dir),cosDir=Math.cos(dir);
const offset=alpineMode?.1*Math.tanh(4*s.edge):.13*Math.tanh(3.2*s.edge)*Math.cos(1.1*s.edge);
const origin=matchType==='adventure'?mountainX(s.d):0;
pinSpray(s.d,origin);
track.position.set(sprayBase.x-origin,sprayBase.y,sprayBase.z);powder.position.copy(track.position);
const x=s.x+origin-.46*sinDir+offset*(alpineMode?1:cosDir);
const d=s.d-.46*cosDir-(alpineMode?0:offset*sinDir);
const contact=!s.air&&!s.lipLift&&!s.onBox&&!ready&&s.speed>1.2;
const soft=s.powder&&!s.ice,load=clamp((factor+.13*bite+.44*s.landing)*(soft?1.12:s.ice?.16:1))*smooth(2,15,s.speed);
snowFan.update(s,dt,x,d,dir,side,contact,load,origin,sprayBase);
if(contact){
if(s.fall)oldTrack=null;
if(!oldTrack||Math.hypot(x-oldTrack[0],d-oldTrack[1])>.055){
const rub=alpineMode?-1:smooth(.065,1.06,abs(s.slip));
const pressure=alpineMode?0:s.edge*(.64+.36*clamp(s.turnLoad||0))*(s.ice?.68:1)*(1-rub);
const depth=abs(pressure);
const width=alpineMode?(.029+.058*abs(s.edge)+.178*abs(s.slip)+s.boostFX*.038)*(soft?1.61:s.ice?.66:1)*.66:
(mix(.106,.024+.042*depth,smooth(0,.17,depth))+.103*rub)*(soft?1.28:s.ice?.8:1);
const heading=alpineMode?dir:s.yaw;
const ex=width*Math.cos(heading),ez=width*Math.sin(heading);
const left=heightAt(d+ez)+.014,right=heightAt(d-ez)+.014;
if(oldTrack&&Math.hypot(x-oldTrack[0],d-oldTrack[1])<2.5){
const [xx,dd,wx,wz,yl,yr]=oldTrack;
if(alpineMode){
const spacing=.16+.038*abs(s.edge)+.103*clamp(s.old?.y||0)*(1-smooth(4,10,s.speed));
for(const side of [-1,1]){
const dx=side*spacing*cosDir,dz=side*spacing*sinDir,dy=-dz*slopeAt(d);
deposit([xx-wx+dx,yl+dy,-dd-wz+dz,xx+wx+dx,yr+dy,-dd+wz+dz,x-ex+dx,left+dy,-d-ez+dz,x+ex+dx,right+dy,-d+ez+dz],(trackN++%ns)*12)
}
}else{
const i=trackN++%ns,j=i*8;
deposit([xx-wx,yl,-dd-wz,xx+wx,yr,-dd+wz,x-ex,left,-d-ez,x+ex,right,-d+ez],i*12);
trackProfile[j]=trackProfile[j+2]=oldTrack[6];
trackProfile[j+1]=trackProfile[j+3]=oldTrack[7];
trackProfile[j+4]=trackProfile[j+6]=rub;
trackProfile[j+5]=trackProfile[j+7]=pressure;
streakGeom.attributes.imprint.needsUpdate=true
}
streakGeom.attributes.position.needsUpdate=true;
}
oldTrack=[x,d,ex,ez,left,right,rub,pressure]
}
const plume=clamp(factor*(s.powder?1.19:s.ice?.59:1)+.32*s.landing);
emitAcc+=dt*(lowQuality?.64:1)*(27+1220*plume+410*s.boostFX)*clamp(s.speed/8);
while(emitAcc>=1){
emitAcc--;let i=(pIndex++%snowN),j=i*3;
snowPts[j]=x-sprayBase.x+(rand()-.5)*.16;snowPts[j+1]=-sprayBase.y+heightAt(d)+.025;snowPts[j+2]=-sprayBase.z-d+rand()*.18;
if(alpineMode){
const track=(i%2?1:-1)*(.16+.038*bite);
snowPts[j]+=track*cosDir;snowPts[j+2]+=track*sinDir
}
const mist=rand()<(s.powder?.34:s.ice?.044:.17+.093*bite);
const bank=s.landing>.16&&i%2?-side:side;
const kick=bank*(.23+plume*(rand()*4.5+.63)+load*.88)+(rand()-.5)*1.22;
snowVers[j]=kick*cosDir;
snowVers[j+1]=rand()*(.86+3.34*plume+load*1.29)*(mist?.76:1);
snowVers[j+2]=kick*sinDir+rand()*1.27-.76;
life[i]=.26+rand()*.41;sSize[i]=mist?.056+rand()*(.091+.104*plume):.003+rand()*.019
}
}else oldTrack=null;
if(!ready&&dt>0&&(matchType==='adventure'||mountainAir[2]>.24)){
const {flakes,wind}=matchType==='adventure'?skyWeather(s.d):{flakes:mountainAir[2]*.68,wind:.22*Math.sin(s.d/58)};
const n=flakes*dt*(lowQuality?82:174);
for(let k=0;k<n&&k+rand()<n;k++){
const i=pIndex++%snowN,j=i*3,p=s.d+rand()*23;
snowPts[j]=s.x+origin-sprayBase.x+(rand()-.5)*19;snowPts[j+1]=-sprayBase.y+heightAt(p)+2.4+rand()*7;snowPts[j+2]=-sprayBase.z-p;
snowVers[j]=wind*7+rand()-.5;snowVers[j+1]=-rand()*.9;snowVers[j+2]=rand();
sSize[i]=.012+rand()*.035;life[i]=.55+rand()*.43
}
}
if(s.hunt==='slide'&&!ready&&dt>0){
for(let k=0;k<dt*(lowQuality?380:710);k++){
const i=pIndex++%snowN,j=i*3,sign=rand()<.5?-1:1;
snowPts[j]=s.x+origin-sprayBase.x+sign*(.88+rand()*3);snowPts[j+1]=-sprayBase.y+heightAt(s.d)+rand()*2.7;snowPts[j+2]=-sprayBase.z-s.d+rand()*3;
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
function adventureVista(d){
const ahead=d+54,e=expedition(ahead);
return e?[1,5,10][e.type]:[11,8,2,7,5,10,0,9,12,4,13,14][trailLand(ahead)]
}
function cameraFollow(s,dt,mode,instant){
let ready=mode==='ready',end=mode==='finish',y=heightAt(s.d),p=slopeAt(s.d),air=s.loft+s.lipLift,far=lens===1,low=lens===2;
let f=instant?1:1-Math.exp(-dt*5.4);
const upper=ready&&screenMode==='fit'&&kitTab&&rack?.zoom;
let heading=ready&&screenMode==='home'?(portrait?.114:0)+.021*Math.sin(clockT*.29):ready?.008+.055*Math.sin(clockT*.29):end&&canRescue(s)?.39:end?.83+clockT*.085:clamp(s.yaw*.48+s.edge*.085,-.67,.67);
if(!ready&&!end&&course.ridge)heading+=.37*Math.atan((centerAt(s.d+21)-s.x)/21);
const review=mode==='review',arc=review?Math.sin(PI*cursor/Math.max(1,clip.length-1)):0;
const shot=review&&tailReel?focusReel:null;
const panorama=shot?.shot==='vista'?.55+.45*arc:0;
const kicker=shot?.shot==='jump'?smooth(4,.85,abs(s.t-shot.at+.72)):0;
if(review){
heading=heading*(1-.5*panorama)+(course.ridge?(.16+.17*arc)*course.ridge.side:.2+.51*arc+.38*kicker)*(1-.92*panorama);
low=true;far=false
}
const flow=!ready&&!end&&!low&&!far?smooth(10,25,s.speed):0;
const liftView=s.rideLift&&!ready&&!end?clamp(s.loft/8.2):0;
heading+=.73*liftView;
const tracking=!ready&&!end&&!review&&mode!=='help';
const follow=tracking&&!low&&!far&&matchType!=='school'&&matchType!=='clinic';
const runIn=follow?smooth(5,18,s.speed)*(portrait?.57:1):0;
const descent=runIn*(matchType==='adventure'?1:.73);
const flight=s.air&&!s.glide&&!s.thermal&&!s.rideLift&&s.airtime?
smooth(0,.26,1-s.air/s.airtime)*smooth(0,.30,s.air/s.airtime)*smooth(.35,2.8,s.loft):0;
const compress=s.landing?smooth(.12,.81,s.landing)*smooth(1,.8,s.landing):0;
if(matchType==='adventure'&&!ready&&!end){
const yaw=Math.atan((mountainX(s.d+7)-mountainX(s.d-6))/13);
heading+=yaw*.85
}
const catchUp=tracking?5.25+1.9*smooth(.08,.46,abs(heading-followHeading)):4.4;
followHeading=mix(followHeading,heading,instant?1:1-Math.exp(-dt*catchUp));
let l=(ready?(screenMode==='fit'?(portrait?(kitTab?5.05:3.9):4.08):3.64):far?6.5:low?3.91:4.55)+s.speed*.026+.41*air+(portrait?1.1:0);
const flyby=s.rescueAge<3?smooth(0,.55,s.rescueAge)*smooth(2.8,1.65,s.rescueAge):0;
l+=flyby*2.45+.17*flow+(review?.47*(1.-arc):0);
let height=ready?1.19:low?.98:far?2.68:course.ridge?2.04:1.61;
const vistaView=panorama||(!ready&&!end&&!low&&!far&&matchType==='adventure'?eveningLight(s.d):0);
let lookout=0;
if(matchType==='adventure'&&!ready&&!end&&!low&&!far){
for(const f of features){
if(f.d>s.d+60)break;
if(f.kind!=='guest'||f.d<s.d-31)continue;
lookout+=smooth(60,29,f.d-s.d)*smooth(-31,0,f.d-s.d)
}
lookout=clamp(lookout)
}
l+=.94*vistaView+10.7*liftView+.52*lookout;
height+=.29*vistaView+5.7*liftView+1.16*lookout;
height+=(review?.29*(1-arc):.115*flow)+.64*panorama+.26*kicker;
l+=.84*panorama+.41*kicker;
const freeView=descent*(1-lookout)*(1-vistaView)*(1-liftView)*(1-flyby);
const bank=freeView*smooth(.12,.93,abs(s.edge))*(.45+.55*(s.turnLoad||0));
const skim=freeView*(1-smooth(0,1.55,air));
const reveal=freeView?freeView*smooth(.035,.19,p-(heightAt(s.d+24)-y)/24):0;
l-=.82*skim+.19*bank+.77*flight*descent;
height-=skim*(.32+.08*abs(s.edge))+.12*reveal;
height+=flight*((1.09+.37*Math.min(6,s.loft))*descent+(review?.74:0))
-.18*compress*(descent+(review?.66:0));
const lean=tracking?s.edge*(.42+.58*abs(s.edge)):s.edge;
let targetX=s.x+.41*lean+(upper?-.07:.13*Math.sin(clockT*.39)*(ready?1:0));
targetX+=.24*bank*lean;
const junction=tracking&&matchType==='adventure'&&!low?features.find(q=>q.kind==='fork'&&q.d-s.d<99&&q.d-s.d> -62):null;
const forkView=junction?smooth(99,50,junction.d-s.d)*smooth(-62,-25,junction.d-s.d):0;
l+=3.15*forkView;height+=1.46*forkView;
let cx=s.x-Math.sin(followHeading)*l,cz=-s.d+Math.cos(followHeading)*l;
const ground=tracking?mix(y-p*l*.94,heightAt(Math.max(0,-cz)),.7):y-p*l*.94;
let cy=ground+height-(tracking?.16:.25)*abs(lean)+(s.glide?1.02:.54)*air;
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
let aimY=y+(upper?1.30:ready?.92:far?.95:low?.835:.90)+(s.glide?.94:.74)*air-(tracking?.11:.17)*abs(lean)-.11*(s.fall?1:0);
if(!ready&&!end&&!low&&matchType!=='adventure')aimY+=.83*smooth(.12,.47,course.drop/course.len);
aimY+=1.11*forkView;
aimY+=.49*vistaView+5.21*liftView+.76*lookout;
aimY+=.16*flow-.09*skim+.097*reveal-.082*compress*(descent+(review?.66:0));
aimY+=.33*flight*(descent+(review?.47:0));
aimY+=flyby*(far?1.52:low?.86:1.08);
if(s.rockD&&s.stop)aimY+=.86;
aim.lerp(spot.set(targetX,aimY,-s.d-.31),instant?1:1-Math.exp(-dt*16));
const fitFov=kitTab?(preview?.cover?43:40):35;
cam.fov=mix(cam.fov,(upper?(portrait?32:24):portrait?58:ready&&screenMode==='fit'?fitFov:ready||low?43:46)+clamp(s.speed/17)*3.8+flow*2.48+s.boostFX*5.8+descent*(2.1+2.45*flight)-.97*compress*descent,f);cam.updateProjectionMatrix();
if(ready&&screenMode==='fit'){
if(innerWidth<=840&&innerHeight>=innerWidth){cam.projectionMatrix.elements[9]=kitTab?-.61:-.473}
else cam.projectionMatrix.elements[8]=upper&&innerHeight>600?.49:kitTab?.54:.39;
}
cam.lookAt(aim);
if(end&&canRescue(s)){
cam.projectionMatrix.elements[8]=portrait?-.32:.34;
cam.projectionMatrix.elements[9]=portrait?-.62:-.4
}
if(ready&&screenMode==='home'){
const box=$('plazaStage').getBoundingClientRect();
const scale=Math.min(box.width/1.73,box.height/(save.cover?2.14:1.98));
cam.fov=2*Math.atan(innerHeight/(2*l*scale))/rad;
cam.updateProjectionMatrix();cam.updateMatrixWorld();
const contact=spot.set(s.x,y,-s.d).project(cam);
cam.projectionMatrix.elements[8]=contact.x+1-(box.left+box.right)/innerWidth;
cam.projectionMatrix.elements[9]=contact.y-1+2*box.bottom/innerHeight
}
viewRoll=mix(viewRoll,-(.046+.027*bank)*s.edge,instant?1:f);cam.rotateZ(viewRoll);sky.position.copy(cam.position);
mountainFlow[0]=(s.t||0)%10000;
mountainFlow[1]=1.18*mountainFlow[0]+1.6*Math.sin(mountainFlow[0]*.28);
if(matchType==='adventure')changeHorizon(adventureVista(s.d),true);
showTerrain(s.d);
}

function suitPanels(n){
switch(n){
case 3549:return [719,1250,1955,2126,2296,2467,2637];
case 6040:return [1309,2057,3167,3393,3621,3847,4075];
case 20092:return [4351,7378,11127,12135,13092,14100,15057];
default:throw Error('无法匹配滑手骨架')
}
}
const skiBind=[[[0.0,0.02597,0.275],[-0.98331,-0.0,0.18191],[0.03147,0.13797,0.26918],[-0.05163,0.53035,0.18908],[0.121,0.9,0.07],[0.0,0.02597,-0.275],[-0.94238,0.0,-0.33454],[0.03016,0.13797,-0.26429],[-0.05645,0.53763,-0.2715],[0.121,0.9,-0.138],[-0.02771,1.40276,0.12531],[-0.05043,1.102,0.19265],[-0.09234,0.82418,0.23445],[0.10461,1.40443,-0.24367],[0.18223,1.12283,-0.34448],[0.01158,0.90679,-0.4142],[0.115,0.9,-0.034],[0.33755,0.00424,-0.9413],[-0.15009,0.98744,-0.04937],[-0.028,1.64079,-0.08486],[0.90843,0.01665,-0.4177],[-0.03831,0.99832,-0.04354]],[[0.0,0.02597,0.275],[-0.98331,-0.0,0.18191],[0.03147,0.13797,0.26918],[-0.05984,0.5147,0.19326],[0.121,0.867,0.076],[0.0,0.02597,-0.275],[-0.94238,0.0,-0.33454],[0.03016,0.13797,-0.26429],[-0.06216,0.5218,-0.27763],[0.121,0.867,-0.144],[-0.01417,1.3452,0.09925],[-0.01384,1.06188,0.17393],[-0.06976,0.79909,0.18717],[0.09858,1.34662,-0.21514],[0.17455,1.07807,-0.30435],[0.00534,0.87678,-0.36101],[0.115,0.867,-0.034],[0.33755,0.00424,-0.9413],[-0.15009,0.98744,-0.04937],[-0.02229,1.57027,-0.08298],[0.90843,0.01665,-0.4177],[-0.03831,0.99832,-0.04354]]].map(body=>body.map(v=>new V(...v)));
const skiBasis=(x,y)=>new T.Matrix4().makeBasis(x,y,new V().crossVectors(x,y));
const skiRotate=(v,m)=>v.clone().applyMatrix4(m);
const skiOffset=(origin,axis,d)=>origin.clone().addScaledVector(axis,d);
function skiBend(a,b,pole,l,r){
const dir=b.clone().sub(a),dist=Math.max(.001,dir.length());dir.multiplyScalar(1/dist);
const along=clamp((l*l-r*r+dist*dist)/(2*dist),0,dist);
const out=pole.addScaledVector(dir,-dir.dot(pole)).normalize();
return skiOffset(a,dir,along).addScaledVector(out,Math.sqrt(Math.max(.001,l*l-along*along)))
}
function skiWedge(s){
if(s.air||s.fall||s.stance%2)return 0;
return clamp((s.old?.y||0)*1.25)*(1-smooth(4,10,s.speed))
}
function poseSkier(s,ready,out,colors,female=keyframes[4].p===keyframes[4].alternate){
const rest=keyframes[4],p=female?rest.alternate:rest.original;
colors.set(rest.c);
const b=skiBind[+female],panels=riderPanels,boot=gearBytes.indexOf(0),shin=gearBytes.indexOf(2);
const boot2=gearBytes.indexOf(0,shin),shin2=gearBytes.indexOf(2,boot2),jacket=gearBytes.indexOf(1,shin2);
const [thigh,thigh2,sleeve,cuff,sleeve2,cuff2,neck]=panels;
out.fill(0,0,boot*3);
const X=new V(1,0,0),Y=new V(0,1,0);
function bind(from,to,origin,target,matrix){
const e=matrix.elements,tx=target.x,ty=target.y,tz=target.z;
for(let i=3*from;i<3*to;i+=3){
const x=p[i]/14000-origin.x,y=p[i+1]/14000-origin.y,z=p[i+2]/14000-origin.z;
out[i]=tx+x*e[0]+y*e[4]+z*e[8];
out[i+1]=ty+x*e[1]+y*e[5]+z*e[9];
out[i+2]=tz+x*e[2]+y*e[6]+z*e[10]
}
}
function bone(from,to,a,c,u,v){
const d=c.clone().sub(a),f=v.clone().sub(u),k=f.length()/d.length();
d.normalize();f.normalize();
const m=new T.Matrix4().makeRotationFromQuaternion(new T.Quaternion().setFromUnitVectors(d,f));
const e=m.elements;
for(let j=0;j<3;j++)for(let i=0;i<3;i++)e[i+4*j]+=(k-1)*f.getComponent(i)*d.getComponent(j);
bind(from,to,a,u,m)
}
const fall=!!s.fall,flight=!ready&&s.air>0,phase=flight?clamp(1-s.air/s.airtime):0;
const fold=smooth(0,.32,phase)*(1-smooth(.64,.98,phase)),grab=fold*clamp(s.grab||0);
const sw=s.stance%2?-1:1;
const t=ready?clockT:s.t,breath=Math.sin(t*1.9);
const edge=ready||flight||fall?0:clamp(s.edge*sw,-1,1);
const e=ready||flight||fall?0:clamp((s.skiArc??s.edge)*sw,-1,1);
const bite=abs(e),brake=ready||flight||fall?0:clamp((s.old?.y||0)*1.25);
const wedge=ready?0:skiWedge(s);
const tuck=ready||flight?0:clamp(s.tuck||0);
const press=ready?0:clamp(s.press||0,-1,1);
const load=ready?0:clamp(Math.max((s.charging||0)/.6,s.landing||0,brake*.76,tuck*.93,fold,fall?.67:0));
const travel=ready||flight||fall?0:smooth(1,8,s.speed)*(1-wedge);
const pressure=ready||flight||fall?0:clamp(s.turnLoad??bite);
const release=travel*(1-smooth(.06,.94,bite))*clamp(1.62*pressure+
smooth(0,.13,s.rollOver||0)*smooth(.08,.72,abs((s.drive||0)-e*sw)));
const carve=bite*(.64+.24*travel+.12*smooth(.12,.82,pressure));
const side=sg(e),incline=carve*63*rad,ankleRoll=-edge*63*rad;
const cant=Math.sin(abs(ankleRoll)),rise=.062*cant-.024*(1-Math.cos(ankleRoll));
const reach=(female?.828:.863)-.196*load-.104*grab+.009*breath-
travel*.085*(1-.7*load)-.166*release+.112*carve;
const lean=ready?.027*breath:side*(reach*Math.sin(incline)-.10*carve);
const cy=.037+rise+reach*Math.cos(incline)-.042*carve;
const hips=new V(lean,cy,.046+.123*load-.208*press+.055*travel+.048*carve+.060*release);
const roll=-side*carve*(.57-.13*carve);
const tilt=-.16-.27*load-.30*tuck-.40*grab-travel*.17*(1-.7*load)-.19*release-.18*carve;
const yaw=ready?.10+.049*breath:(s.slip||0)*(1-wedge)*.63+e*.19;
const body=new T.Matrix4().makeRotationFromEuler(new actor.rotation.constructor(tilt,yaw,roll,'YZX'));
const core=body.clone().multiply(skiBasis(b[17],b[18]).transpose());
bind(jacket,sleeve,b[16],hips,core);
const joint=j=>skiRotate(b[j].clone().sub(b[16]),core).add(hips);
const head=joint(19),look=ready?-.08+.045*breath:-(s.drive||0)*.22+e*.18+(sw<0&&!flight?.99:0);
const gaze=new T.Matrix4().makeRotationFromEuler(new actor.rotation.constructor(-.055-.18*tuck,look,roll*.45,'YXZ'));
bind(neck,count,b[19],head,gaze.multiply(skiBasis(b[20],b[21]).transpose()));
const parts=[];
for(let i=0;i<2;i++){
const k=2*i-1,h=i*5,a=10+3*i;
const inner=Math.max(0,e*k),spread=.164+.038*bite+.103*wedge+.022*load;
const tip=k*(.246*wedge+.47*grab-.063*fold);
const pitch=.21*fold+.25*grab*k-.27*press;
const rotation=new T.Matrix4().makeRotationFromEuler(new actor.rotation.constructor(pitch,tip,ankleRoll,'YXZ'));
const foot=new V(k*spread,.037+rise+.77*abs(Math.sin(.27*press))+.12*grab*(1+k),-.139*inner+.047*k*fold);
const ank=skiRotate(new V(0,.112,.032),rotation).add(foot);
const hip=skiRotate(new V(k*(female?.11:.104),0,0),body).add(hips);
if(carve<.36)hip.lerp(joint(h+4),1-smooth(0,.36,carve));
const knee=skiBend(ank,hip,new V(.07*e+.05*k*(1-bite),.06,-1),female?.395:.409,female?.413:.425);
const shoe=rotation.clone().multiply(skiBasis(new V().crossVectors(b[h+1],Y),Y).transpose());
bind(i?boot2:boot,i?shin2:shin,b[h],foot,shoe);
bone(i?shin2:shin,i?thigh2:thigh,b[h+2],b[h+3],ank,knee);
bone(i?thigh2:thigh,i?jacket:boot2,b[h+3],b[h+4],knee,hip);
const shoulder=joint(a);
const short=s.rhythm===2&&s.beats&&s.beatSide===k?1-smooth(.04,.32,s.t-s.beatAt):0;
const plant=ready||flight?0:Math.max(short,clamp((s.rollOver||0)/.24)*Math.max(0,k*(s.drive||0)));
const push=ready||s.stop||flight?0:clamp(1-s.d/4);
const outside=bite-inner;
const wrist=shoulder.clone().add(new V(k*(.188+.208*outside+.034*inner+.22*fold-.27*tuck),
-.326+.17*tuck+.115*fold-.129*inner+.098*outside,-.31-.12*tuck+.59*push-.074*plant+.095*inner));
if(!i&&grab)wrist.lerp(new V(-.095,foot.y+.09,-.26),grab);
const elbow=skiBend(shoulder,wrist,new V(k*.73,-.83,.67),female?.293:.309,female?.269:.284);
const upper=i?sleeve2:sleeve,lower=i?cuff2:cuff;
bone(upper,lower,b[a],b[a+1],shoulder,elbow);
bone(lower,i?neck:sleeve2,b[a+1],b[a+2],elbow,wrist);
const hand=wrist.clone().lerp(elbow,-.24);
const len=female?1.104:1.17;
const sweep=outside*travel*(1-plant);
const down=Math.min(.99,Math.max(.08,(hand.y-.012)/len))*(1-.43*tuck-.41*fold-.11*bite-.38*sweep);
const lateral=k*(.146+.15*inner+.07*fold+.46*sweep),trail=Math.sqrt(Math.max(0,1-down*down-lateral*lateral));
const pole=new V(lateral,-down,trail*(1-.93*plant)).normalize();
if(!flight&&-pole.y*len>hand.y){pole.y=-(hand.y-.008)/len;pole.z=Math.sqrt(Math.max(0,1-pole.y*pole.y-lateral*lateral))}
parts.push({foot,rotation,hand,pole,len})
}
return parts
}
const skiCache=new Map(),skiMounts=new WeakMap();
function skiHardware(id,pole){
const key=id*2+Number(pole);
if(skiCache.has(key))return skiCache.get(key);
const g=skiBoards.get(id)||skiBoards.get(0),shape=skiShape(id);
const coat=gearRGB(g.color),flash=gearRGB(g.accent),steel=[.62,.75,.84],boot=[.048,.077,.104],ice=[.86,.96,1];
const points=[],paint=[];
function quad(a,b,c,d,color){
for(const v of [a,b,c,c,d,a]){points.push(...v);paint.push(...color)}
}
function connect(a,b,color){
for(let j=0;j<a.length;j++){const n=(j+1)%a.length;quad(a[j],a[n],b[n],b[j],color)}
}
function block(x,y,z,w,h,d,color){
const ring=v=>[[x-w,v,z-d],[x+w,v,z-d],[x+w,v,z+d],[x-w,v,z+d]];
const a=ring(y-h),b=ring(y+h);connect(a,b,color);quad(...a,color);quad(...b,color)
}
if(pole){
function shaft(y,h,r,q,color){
const ring=(t,r)=>Array.from({length:8},(_,j)=>[r*Math.cos(j*PI/4),t,r*Math.sin(j*PI/4)]);
connect(ring(y,r),ring(h,q),color)
}
shaft(.069,-.101,.02,.017,boot);shaft(.078,.063,.024,.024,flash);
shaft(-.10,-.51,.012,.011,flash);shaft(-.51,-.9,.011,.009,boot);
shaft(-.9,-1,.009,.006,boot);shaft(-.924,-.936,.046,.046,boot);
shaft(-.916,-.924,.006,.046,flash);shaft(-.936,-.942,.046,.006,boot)
}else{
const length=[.899,.862,.85,.943][shape],waist=[.046,.039,.047,.061][shape];
let previous;
for(const t of [-1,-.988,-.97,-.94,-.89,-.82,-.73,-.65,-.61,-.57,-.52,-.48,-.44,-.34,-.18,0,.19,.37,.56,.64,.70,.75,.87,.92,.97,.99,1]){
const a=abs(t),tip=smooth(.78,1,a),wide=waist+(.022*a*a);
const w=wide*(1-.76*smooth(.955,1,a)),z=length*t-.034;
const y=-.024+tip*(t<0?(shape===3?.127:.09):shape===2?.092:.038);
const next=[[-w,y,z],[w,y,z],[w,y+.017,z],[-w,y+.017,z]];
if(previous){
const c=a>.97?ice:t<-.89||t>0&&a>.7&&a<=.75||t<-.46&&t>-.63?flash:a>.645||a<.25?coat:boot;
quad(previous[0],next[0],next[1],previous[1],a>.78?flash:coat);
quad(previous[3],next[3],next[2],previous[2],c);
for(const j of [0,1])quad(previous[j],previous[3-j],next[3-j],next[j],steel)
}else quad(...next,steel);
previous=next
}
quad(...previous,steel);
block(0,-.004,0,.048,.009,.203,boot);
for(const k of [-1,1]){
block(0,.018,k*.168,.052,.02,.03,steel);
block(0,.045,k*.164,.047,.013,.027,coat);
block(0,.06,k*.162,.031,.006,.018,flash);
for(let j=0;j<3;j++)block(k*.066,.098+.029*j,.012,.009,.009,.047,j===2?flash:steel)
}
}
const geo=new T.BufferGeometry();
geo.setAttribute('position',new T.BufferAttribute(Float32Array.from(points),3));
geo.setAttribute('pigment',new T.BufferAttribute(Float32Array.from(paint),3));
skiCache.set(key,geo);return geo
}
let skiMaterial;
function fitSkis(mesh,parts,board,shadow=false){
let rig=skiMounts.get(mesh);
if(!parts&&!rig)return;
if(!rig){
skiMaterial??=shader('attribute vec3 pigment;varying vec3 color;void main(){color=pigment;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
'varying vec3 color;void main(){gl_FragColor=vec4(color,1.);}');
rig=Array.from({length:4},(_,i)=>{
const m=new T.Mesh(skiHardware(board,i>=2),shadow?shActor.material:skiMaterial);
m.frustumCulled=false;mesh.add(m);return m
});
skiMounts.set(mesh,rig)
}
for(let i=0;i<4;i++){
const m=rig[i];m.visible=!!parts;if(!parts)continue;
const {foot,rotation,hand,pole,len}=parts[i%2];
m.geometry=skiHardware(board,i>=2);
if(i<2){m.position.copy(foot);m.quaternion.setFromRotationMatrix(rotation)}
else{m.position.copy(hand);m.quaternion.setFromUnitVectors(new V(0,-1,0),pole);m.scale.y=len}
}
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
for(const [id,spec] of [
[30,[['雪崩幸存者','#ff592d'],,['特技雪板','#553bcd'],,['飞行员雪镜','#ffa433']]],
[31,[['探险家','#159b88'],['极地远征','#193a53'],['极夜航线','#10bfd3'],['极地星光','#f9ba3c'],['日落冰川','#f97350']]]
]){
gearSets[id]=spec.map(([name,color],col)=>({...gearSets[0][col],id,set:id,name,color,
series:'远征',accent:id===31?'#ffcb58':'#5ef4e7',trophy:true}))
}
const outfitCatalog=[...gearOrder.flatMap(i=>gearSets[i]),...gearSets.slice(collections.length).flat()];
const jacketNames=gearSets.map(set=>set[0].name);
const baseBoard=id=>id%3;

function normalizeGear(look){
gearFields.forEach((key,col)=>{
if(!Number.isInteger(look[key])||!gearSets[look[key]]?.[col])look[key]=0
});
if(look.pad===6){look.pack=look.pack||6;look.pad=0}
for(const key of extras)if(!Number.isInteger(look[key])||!byCode.has(key+'-'+look[key]))look[key]=0;
return look
}
function gearRGB(color){return color.slice(1).match(/../g).map(hex=>parseInt(hex,16)/255)}
const jacketCuts=['经典连帽','拼肩机能壳','半拉链套头衫','高领硬壳','长款收腰壳','多袋工装','横绗羽绒服','撞色滑雪衫','轻量风壳','复古速降服','长款风雪衣','斜襟套头衫'];
const jacketDesigns=[
[0,'#c9dfec'],[1,'#47323c'],[3,'#1968a4'],[7,'#5d39a1'],[4,'#822f50'],
[2,'#1b304a'],[3,'#096978'],[4,'#f0d4cb'],[5,'#6a584c'],[6,'#151f35'],
[7,'#ff682e'],[8,'#133f41'],[1,'#3b265d'],[2,'#e73850'],[6,'#be8a37'],
...extraTops.map(([,,,cut,trim])=>[cut,trim]),[11,'#273955'],[8,'#ffd063']
];
const extras=['pad','ribbon','cover','pack'],slotKeys=[...gearFields,...extras];
const addOns=[
[['小绿龟','#56cd8a','#ffdc82'],['蜜桃龟','#ff9cae','#ffe4bd'],['冰川龟','#55ccf7','#baf6ff'],['紫芋龟','#b995ff','#ffdbac'],['小企鹅','#294268','#f6fafb']],
[['流萤','#beff52','#54ffc7'],['晚霞','#ff616d','#ffca77'],['冰河','#72eaff','#4a8cff'],['樱吹雪','#ff8cca','#fff4eb'],['霓虹','#a787ff','#ff60ea']],
[['雪熊','#f9eedc','#835a4a'],['垂耳兔','#fff2f6','#f4a4bc'],['黑猫','#384462','#feb2c7'],['熊猫','#f3f9ff','#1b2538'],['小恐龙','#6adc9c','#ffd964']]
].flatMap((rows,i)=>rows.map(([name,color,accent],j)=>({
id:j+1,col:i+5,key:extras[i],type:['护臀','飘带','头盔套'][i],name,color,accent
})));
addOns.push(
{key:'ribbon',col:6,id:6,name:'羽翼',color:'#ffffff',accent:'#64d4ed',type:'飘带',trophy:true},
{key:'cover',col:7,id:6,name:'狼耳',color:'#8192ae',accent:'#f2ebe4',type:'头盔套',trophy:true},
{key:'cover',col:7,id:7,name:'雪线相机',color:'#283952',accent:'#48e5fb',type:'头饰',level:1},
{key:'cover',col:7,id:8,name:'极光头灯',color:'#f88436',accent:'#ffedad',type:'头饰',level:4}
);
const packs=[
['山脊','#32455c','#ff7825',{level:1}],
['冰川轻行','#d6edf2','#0bcad3',{level:3}],
['夜航','#22293d','#d1fa36',{price:280}],
['落日邮差','#eb4939','#ffd79b',{price:340}],
['松林露营','#346456','#e8b868',{level:8}],
['远征背包','#fb7524','#243752',{trophy:true}],
['雪山邮袋','#af3022','#fce2a7',{trophy:true}],
['群峰之约','#16746c','#ffe596',{trophy:true}],
['星航背包','#172c55','#ffbd29',{trophy:true}]
];
packs.forEach(([name,color,accent,gate],i)=>addOns.push({key:'pack',col:8,id:i+1,type:'背包',name,color,accent,...gate}));
const gearCatalog=[...outfitCatalog,...addOns],byCode=new Map();
const unlockLevels={2:2,3:5,5:3,6:4,9:7,11:9,13:12,14:15,15:2,18:4,19:6,22:8,24:10,28:14};
for(const g of gearCatalog){
g.code=g.key+'-'+g.id;byCode.set(g.code,g);
g.sport=g.key==='board'?'snowboard':'shared';
if(g.trophy||g.level||g.price)continue;
if(g.col<5){
if(g.id<2||g.key==='board'&&g.id===2)g.level=1;
else if(unlockLevels[g.id])g.level=unlockLevels[g.id];
else g.price=[250,180,300,150,100][g.col]+(g.id%4)*50;
}else{
const unlock=[[1,4,0,0,9],[2,0,5,0,0],[3,0,0,7,0]][g.col-5][g.id-1];
if(unlock)g.level=unlock;else g.price=[180,100,220][g.col-5]+(g.id-2)*40
}
}
const skiShape=id=>id===6||id===9||id===12?3:baseBoard(id);
const skiTypes=['全山板','雪道板','公园双翘','粉雪板'];
const skiBoards=new Map(gearCatalog.filter(g=>g.key==='board').map(g=>[g.id,
{...g,sport:'ski',type:'双板',code:'ski-'+g.id,name:g.id<=2?skiTypes[g.id]:g.id===6?'碧浪粉雪':g.name}]));
let rackSport='snowboard';
function selectRack(sport){
rackSport=sport==='ski'?'ski':'snowboard';
gearTypes[2]=rackSport==='ski'?'双板':'单板'
}
const localItem=g=>g?.key==='board'&&rackSport==='ski'?skiBoards.get(g.id):g;
const getPiece=(key,id)=>key==='ski'?skiBoards.get(+id):localItem(byCode.get(key+'-'+id));
const hasGear=g=>!!g&&((g.level!=null&&(g.sport==='shared'?Math.max(level(),level(save.reserve?.xp||0)):level())>=g.level)||save.owned.includes(g.code));
const lockedParts=look=>slotKeys.map(key=>getPiece(key,look[key])).filter(g=>g&&!hasGear(g));
function categoryItems(category){
return gearCatalog.map(localItem).filter(g=>(!g.trophy||hasGear(g))&&
(category<0||(category===6?g.col===6||g.col===7:category===7?g.key==='pack':g.col===category)))
}
const rackContents=category=>categoryItems(category).filter(hasGear);
const shopContents=(category,rewards)=>categoryItems(category).filter(g=>!hasGear(g)&&(rewards?!!g.level:!!g.price));
function ownedSet(g){
if(!g||g.col>=5||g.set===30)return null;
const matching=gearSets[g.set].map((part,i)=>i===0&&g.col===0?g:localItem(part));
return matching.every(hasGear)?matching:null
}
function initInventory(){
selectRack(save.sport);
for(const career of [save,save.reserve]){
if(!career||typeof career!=='object')continue;
normalizeGear(career);
for(const look of Object.values(career.looks||{}))if(look&&typeof look==='object')normalizeGear(look)
}
if(Array.isArray(save.owned)&&save.owned.includes('pad-6')){
save.owned=[...new Set(save.owned.map(c=>c==='pad-6'?'pack-6':c))]
}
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
if(!item?.price||item.key==='board'&&item.sport!==save.sport||!save.joined||hasGear(item)||save.coins<item.price)return false;
save.coins-=item.price;save.owned.push(item.code);
commit();
if(!stored){save.coins+=item.price;save.owned.pop();return false}
return true
}

function packAngle(){return (alpineMode?-Math.PI-.04:-Math.PI+.05)*leadSign}
function backFrame(coords,scale,indices){
readPins(coords,scale,indices);
pinY.subVectors(pinB,pinA).normalize();
pinZ.crossVectors(pinX.subVectors(pinD,pinC),pinY).normalize();
pinX.crossVectors(pinY,pinZ);
return pinBasis.makeBasis(pinX,pinY,pinZ).setPosition(pinA)
}
function mountPack(pack,coords,scale,look){
const anchors=bodyPins(),ref=keyframes[4];
const fitted=look.avatar==='woman';
if(!anchors.back){
const r=new V(.33755,.00424,-.9413),u=new V(-.15009,.98744,-.04937),z=new V().crossVectors(r,u);
const bind=new T.Matrix4().makeBasis(r,u,z).setPosition(.115,.9,-.034);
const point=(x,y,d)=>{
const q=new V(x,y,d).applyMatrix4(bind);
return anchors.pick(1,q.x,q.y,q.z)
};
anchors.back=[point(0,.152,.183),point(0,.372,.187),point(-.146,.31,.124),point(.146,.31,.124)];
anchors.fit=[false,true].map(female=>{
const frame=female&&ref.alternate||ref.original;
const rest=bind.clone().setPosition(.115,female?.867:.9,-.034);
if(female)rest.scale(new V(.891,.951,.869));
return backFrame(frame,1/14000,anchors.back).clone().invert().multiply(rest)
})
}
pack.matrixAutoUpdate=false;
pack.matrix.copy(backFrame(coords,scale,anchors.back)).multiply(anchors.fit[+fitted]);
pack.matrixWorldNeedsUpdate=true
}

let alpineFabric;
function kitMesh(item){
const pos=[],dye=[],idx=[];
function vert(v,c){
pos.push(v.x,v.y,v.z);dye.push(...c)
}
function join(first,n){
for(let i=0;i<n;i++){
const a=first+i,b=first+(i+1)%n;
idx.push(a,a+n,b,b,a+n,b+n)
}
}
function loft(rows,c,power=.54,n=16){
const f=v=>Math.sign(v)*Math.pow(Math.abs(v),power);
let j=0;
for(const [y,w,d,z,x=0] of rows){
const start=pos.length/3;
for(let i=0;i<n;i++){
const a=i*2*Math.PI/n;
vert(new V(x+w*f(Math.cos(a)),y,z+d*f(Math.sin(a))),c)
}
if(j++)join(start-n,n);
if(j===1||j===rows.length)for(let i=1;i<n-1;i++){
if(j===1)idx.push(start,start+i,start+i+1);
else idx.push(start,start+i+1,start+i)
}
}
}
function pocket(x,y,z,w,h,d,c,b=.22,n=12){
loft([[-1,.76],[-1+b,.99],[.18,1],[1-b,.98],[1,.76]].map(([v,s])=>[y+h*v,w*s,d*s,z,x]),c,.44,n)
}
function rail(path,w,c,t=w,face=[0,0,1]){
const n=t===w?7:8,guide=new V(...face),a=path.map(q=>new V(...q));
for(let j=0;j<a.length;j++){
const up=new V().subVectors(a[Math.min(j+1,a.length-1)],a[Math.max(0,j-1)]).normalize();
const side=new V().crossVectors(up,guide);
if(side.lengthSq()<.0001)side.crossVectors(up,new V(0,1,0));
side.normalize();
const dep=new V().crossVectors(side,up);
const start=pos.length/3;
for(let i=0;i<n;i++){
const f=(i+.5)*Math.PI*2/n;
const round=v=>t===w?v:Math.sign(v)*Math.pow(Math.abs(v),.285);
vert(a[j].clone().addScaledVector(side,w*round(Math.cos(f))).addScaledVector(dep,t*round(Math.sin(f))),c)
}
if(j)join(start-n,n);
if(!j||j===a.length-1)for(let i=1;i<n-1;i++){
if(!j)idx.push(start,start+i,start+i+1);
else idx.push(start,start+i+1,start+i)
}
}
}
const color=(hex,k=.07)=>[...gearRGB(hex),k],ink=color('#101b29'),rubber=color('#202d40'),slate=color('#445870'),
alloy=color('#91aabb',.85),silver=color('#e1f3f7',.72),ice=color('#54f1df',.5),amber=color('#ff9b38',.45),
main=color(item.color),trim=color(item.accent,.26),id=item.id;
if(item.key==='cover'){
if(id===7){
pocket(-.026,.172,0,.056,.014,.051,ink);
pocket(-.026,.186,0,.034,.009,.037,slate);
pocket(-.028,.201,0,.014,.017,.026,rubber);
rail([[-.029,.199,-.034],[-.029,.199,.034]],.008,alloy,.008,[0,1,0]);
pocket(-.031,.245,0,.027,.038,.052,ink);
pocket(-.032,.247,0,.028,.034,.049,main);
pocket(-.059,.247,-.021,.004,.019,.021,rubber);
for(const [x,r,c] of [[-.062,.024,ink],[-.069,.020,alloy],[-.073,.017,ink],[-.076,.013,trim],[-.078,.01,color('#11537f',.83)]])
rail([[x+.004,.252,.02],[x-.004,.252,.02]],r,c);
pocket(-.085,.257,.015,.002,.004,.004,silver);
pocket(-.002,.246,0,.003,.026,.041,ink);
pocket(.002,.246,0,.002,.021,.035,color('#21667c',.6));
pocket(.005,.257,.023,.002,.005,.006,color('#ff4839',.9));
pocket(-.033,.284,.025,.009,.003,.01,trim)
}else{
const band=[];
for(let i=0;i<=32;i++){
const t=i*Math.PI/16;
band.push([.008+.136*Math.cos(t),.102-.004*Math.cos(t),.118*Math.sin(t)])
}
rail(band,.005,ink,.014,[0,1,0]);
rail(band,.006,main,.004,[0,1,0]);
pocket(-.125,.115,0,.016,.031,.064,rubber);
pocket(-.14,.115,0,.015,.028,.058,main);
for(const side of [-1,1])for(const [x,r,c] of [[-.154,.021,ink],[-.16,.016,alloy],[-.167,.013,trim],[-.171,.009,silver]])
rail([[x+.004,.115,.027*side],[x-.004,.115,.027*side]],r,c)
}
}else{
const light=id===2,night=id===3,post=id===4,camp=id===5,high=id===6;
const h=light?.392:camp||high?.482:post?.412:.446;
const w=light?.14:post?.185:.167,d=light?.067:high||camp?.109:.088,z=.159+d;
const front=z+d,edge=high?amber:trim;
pocket(0,.247,.176,w*.94,.191,.043,ink);
loft([[.048,w*.72,d*.69,z],[.072,w*.95,d*.93,z],[.114,w,d,z],
[.23,w*.98,d,z+.006],[h-.068,w,.95*d,z+.007],[h-.022,w*.88,d*.83,z],[h,w*.65,d*.56,z]],main);
loft([[.035,w*.69,d*.63,z],[.05,w*.91,d*.92,z],[.084,w*1.015,d*1.03,z],[.096,w*1.01,d*1.04,z]],ink);
rail([[-.046,h-.024,z-.026],[-.045,h+.016,z-.028],[-.029,h+.035,z-.032],[.028,h+.035,z-.032],[.045,h+.016,z-.028],[.046,h-.024,z-.026]],.012,rubber,.006);
for(const s of [-1,1]){
rail([[s*.107,h-.1,.236],[s*.113,.453,.19],[s*.124,.532,.121],[s*.136,.572,.045],[s*.125,.567,-.059],[s*.113,.519,-.117],[s*.105,.471,-.16]],.012,ink,.031,[1,0,0]);
const x=w*s;
rail([[x*.64,.089,front-.007],[x*.7,.24,front],[x*.74,h-.085,front-.012],[x*.51,h-.022,front-.032],[x*.33,h-.009,z+.027]],.006,ink);
rail([[x*.65,.105,front-.004],[x*.7,.236,front+.003],[x*.75,h-.086,front-.008]],.0029,trim);
if(!light&&!post){
if(s===1){
loft([[.154,.032,.037,z,x],[.29,.032,.036,z,x],[.307,.022,.026,z,x],[.319,.021,.021,z,x]],slate,1,12);
rail([[x,.306,z],[x,.337,z]],.023,edge);
rail([[x,.334,z],[x,.342,z]],.019,ink)
}
pocket(x*.922,.165,z,.045,.08,.066,rubber);
pocket(x*.929,.233,z,.046,.01,.067,ink)
}
for(const y of [.131,h-.111]){
const outer=w+(!light&&!post?(y<.2?.035:.008):.003);
rail([[s*w*.77,y,.165],[s*outer,y,z-.034],[s*outer,y,z+.032],[x*.9,y,front-.022],[x*.57,y-.016,front+.012]],.012,ink,.004,[0,1,0]);
pocket(x*.74,y-.01,front-.004,.018,.016,.009,slate);
pocket(x*.74,y-.01,front+.005,.009,.011,.004,edge)
}
}
if(post||camp){
const t=h-.05;
pocket(0,t-.01,front-.016,w*.97,.065,.033,post?trim:main);
rail([[-w-.008,h-.005,z+.036],[w+.008,h-.005,z+.036]],.034,post?main:ink);
if(camp){
rail([[-.219,h+.021,z],[.219,h+.021,z]],.058,trim);
for(const s of [-1,1]){
rail([[s*.119,h+.021,z],[s*.15,h+.021,z]],.061,ink);
for(const [k,r,c] of [[.221,.048,rubber],[.223,.036,trim],[.225,.023,ink]])rail([[s*.218,h+.021,z],[s*k,h+.021,z]],r,c)
}
}
pocket(0,.167,front+.012,w*.8,.071,.027,post?main:rubber);
for(const s of [-1,1]){
const x=s*.094;
rail([[x,.193,front+.042],[x,t-.08,front+.034],[x,t,front+.028],[x,h+.015,z+.068]],.016,ink,.005);
pocket(x,t-.066,front+.036,.022,.024,.009,slate);pocket(x,t-.063,front+.046,.014,.011,.003,silver)
}
}else{
const face=front+.041;
loft([[.085,.085,.013,front-.005],[.117,w*.72,.027,front+.004],[.218,w*.75,.037,front+.005],
[h-.128,w*.708,.034,front+.005],[h-.09,w*.56,.013,front]],night?slate:main);
rail([[-w*.72,.155,front+.01],[-w*.66,h-.126,front+.022],[0,h-.088,front+.026],[w*.66,h-.126,front+.022],[w*.72,.15,front+.011]],.006,ink);
pocket(0,h-.052,front-.021,w*.76,.04,.022,light?trim:rubber);
if(id>=7){
const at=(x,y)=>[x,.226+y,face+.015];
if(id===7){
pocket(0,.23,face,.091,.057,.009,trim);
rail([at(-.089,.056),at(0,-.007),at(.089,.056)],.008,ink);
pocket(0,.225,face+.014,.018,.018,.008,main)
}else if(id===8){
for(let j=-1;j<=1;j++)rail([at(j*.057-.051,-.036),at(j*.057,.047-.027*Math.abs(j)),at(j*.057+.051,-.036)],.008,trim);
rail([at(-.102,-.048),at(.102,-.048)],.006,trim)
}else{
const star=Array.from({length:9},(_,i)=>at(Math.cos(i*Math.PI/4)*(i%2?.023:.088),Math.sin(i*Math.PI/4)*(i%2?.023:.088)));
rail(star,.009,trim);pocket(0,.226,face+.013,.013,.013,.007,silver)
}
}else if(light||night){
for(const s of [-1,1]){
rail([[s*.012,.117,face-.012],[s*.074,.221,face],[s*.084,h-.126,face-.006]],.013,trim,.004);
rail([[s*.018,.148,face],[s*.044,.224,face+.003]],.004,silver)
}
rail([[0,.114,face-.007],[0,.224,face+.006],[0,h-.119,face]],.006,ink)
}else{
for(const s of [-1,1]){
const cord=[[s*.084,.145,face-.006],[-s*.085,.211,face+.006],[s*.09,.27,face+.002]];
rail(cord,.006,ink);
for(const [x,y,z] of cord)pocket(x,y,z,.009,.014,.008,edge)
}
pocket(0,.209,face+.008,.018,.019,.008,ink);
pocket(0,.209,face+.016,.01,.006,.003,silver);
rail([[-.064,.121,face-.012],[.064,.121,face-.012]],.007,slate)
}
}
const y=h-.052,f=front+(post||camp?.02:.002);
pocket(0,y,f,.044,.031,.006,ink);
rail([[.024,y+.021,f+.008],[-.006,y+.017,f+.008],[-.017,y+.009,f+.008],[-.009,y+.003,f+.008],[.002,y,f+.008]],.005,silver,.002);
rail([[-.023,y-.021,f+.008],[.009,y-.016,f+.008],[.018,y-.009,f+.008],[.009,y-.002,f+.008],[-.002,y+.001,f+.008]],.005,ice,.002);
if(night||high){
const x=-w-.017;
rail([[x,.076,z+.046],[x,.417,z+.054],[x+.013,.481,z+.04]],.011,alloy);
rail([[x,.1,z+.047],[x,.211,z+.049]],.014,edge);
rail([[x-.051,.45,z+.04],[x,.48,z+.04],[x+.073,.478,z+.04]],.013,slate,.009);
for(const y of [.13,.329])pocket(x,y,z+.054,.018,.013,.018,ink)
}
if(high){
for(const v of [.185,.394])rail([[.037,v,front+.027],[.059,v,front+.071],[.152,v,front+.071],[.158,v,front]],.014,ink,.005);
}
if(high)for(let i=0;i<3;i++){
const cord=[];
for(let j=0;j<=22;j++){
const angle=j*2*Math.PI/22;
cord.push([.09+.052*Math.cos(angle)+i*.009,.29+.132*Math.sin(angle),front+.044+i*.003])
}
rail(cord,.007,amber)
}
}
const geo=new T.BufferGeometry();
geo.setAttribute('position',new T.BufferAttribute(new Float32Array(pos),3));
geo.setAttribute('clothDye',new T.BufferAttribute(new Float32Array(dye),4));
geo.setIndex(idx);geo.computeVertexNormals();
if(!alpineFabric)alpineFabric=shader(`
attribute vec4 clothDye;varying vec4 fabric;varying vec3 face;varying vec3 grain;
void main(){fabric=clothDye;face=normalMatrix*normal;grain=position;
gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,`
varying vec4 fabric;varying vec3 face;varying vec3 grain;uniform vec4 arcAir;
void main(){
vec3 n=normalize(face);float rim=pow(1.-abs(n.z),3.);
vec3 sun=normalize(vec3(-.54,.77,.41));float light=max(0.,dot(n,sun));
float glint=pow(max(0.,dot(n,normalize(sun+vec3(0.,0.,1.)))),16.);
vec3 key=mix(vec3(.26,.35,.47),vec3(.74,.38,.15),arcAir.x);
vec3 c=fabric.rgb*(.71+.24*n.y+.19*n.z+light*key);
float fade=1.-smoothstep(.002,.009,length(fwidth(grain)));
c*=1.+fade*.048*sin(1260.*grain.x)*cos(1060.*(grain.y+grain.z));
c+=rim*(.22+.27*fabric.a)*key+glint*fabric.a*vec3(.7,.84,.99);
gl_FragColor=vec4(c*(1.-arcAir.y*.09),1.);
}`,{});
return new T.Mesh(geo,alpineFabric)
}

const riderHeads=[],headInstances=new WeakMap();
function sculptHead(female,guest=null){
const raised=!!guest?.raised;
const pos=[],index=[],zone=[],f=Number(female);
function patch(part,m,n,point,reverse=false){
const start=pos.length/3;
for(let j=0;j<=n;j++)for(let i=0;i<=m;i++){
const u=i/m,v=j/n,[x,y,z,s=u,t=v]=point(u,v);
pos.push(-z*.001,y*.001,x*.001);zone.push(s,t,part);
if(!i||!j)continue;
const a=start+(j-1)*(m+1)+i-1,b=a+m+1;
if(reverse)index.push(a,b,a+1,a+1,b,b+1);
else index.push(a,a+1,b,b,a+1,b+1)
}
}
const bell=x=>Math.exp(-x*x);
const cuts=female?[
...(raised?[[-69,84,109],[-40,84,122]]:[]),
[-18,82,122],[27,82,124],[48,82,125],[64,79,124],[80,74,126],
[94,68,125],[105,62,121],[116,53,121],[126,42,119],[132,33,115],
[136,24,107],[138,16,95],[139,4,69]
]:[
[-18,90,128],[27,90,128],[48,89,129],[64,88,129],[79,85,131],
[95,82,131],[106,79,127],[116,73,127],[125,64,127],[133,52,124],
[138,39,119],[141,27,108],[143,17,91],[144,5,59]
];
function profile(y,k){
const i=Math.max(1,cuts.findIndex(c=>c[0]>=y)),a=cuts[i-1],b=cuts[i],l=cuts[i-2]||a,r=cuts[i+1]||b;
const h=b[0]-a[0],t=clamp((y-a[0])/h),p=(b[k]-l[k])/(b[0]-l[0]),q=(r[k]-a[k])/(r[0]-a[0]);
return mix(a[k],b[k],t*t*(3-2*t))+h*t*(1-t)*((1-t)*p-t*q)
}
patch(52,50,raised?60:48,(u,v)=>{
const t=u*2-1,a=t*(.89+1.12*t*t),y=mix(female?139:144,raised?-64:-13,.42*v+.58*v*v);
const x=profile(y,1)*Math.sin(a),w=Math.abs(x),ca=Math.cos(a),fore=smooth(.01,.86,ca);
const surface=profile(y,2);
const nose=(26-5*f)*bell(x/(13-2*f))*bell((y-31)/26)+(20-3*f)*bell(x/(13-f))*bell((y-54+2*f)/10)
+(11-2*f)*bell((w-15+2*f)/7)*bell((y-60+f)/7)-3.8*bell((w-10+f)/4.4)*bell((y-63+f)/3.8);
const cheek=(6.6+2.6*f)*bell((w-46)/22)*bell((y-55-4*f)/(21+5*f))-(5-3*f)*bell((w-56)/18)*bell((y-85)/19);
const mouth=87-2*f-(1.96+1.84*f)*(x/(30-4*f))**2-.68*x/30+(.8+.65*f)*bell(x/5);
const ridge=(3.7+1.4*f)*bell((y-mouth+3.1)/3.8)+(4.9+1.1*f)*bell((y-mouth-4.3)/4.4);
const lip=ridge*bell((w/(26-3*f))**2)-2.6*bell((y-102+2*f)/5.7)*bell(x/20)
+1.5*bell((w-4)/2.6)*bell((y-73)/7)-1.8*bell(x/3.1)*bell((y-72)/7);
const chin=(6-1.7*f)*bell(x/(30-8*f))*bell((y-121+3*f)/12);
const jaw=(1-f)*(9*bell((w-59)/20)*bell((y-108)/21)-1.5*bell(x/4.5)*bell((y-122)/6));
const orbit=raised?bell((w-34)/21)*(-5*bell((y-10)/14)+4.6*bell((y-11)/7)+3*bell((y+6)/8)):0;
const z=20+(surface-20)*ca+fore*((guest ? .79 : 1)*nose+cheek+lip+chin+jaw+orbit);
return [guest?x*(1-.072*smooth(63,123,y)):x,-y*(1-.031*f)+(1-ca)*smooth(88,138,y)*(6+4*f),z,x,y]
});
function visor(u,v,frame){
const q=2*u-1,b=2*v-1;
const a=q*(1.248+.035*frame-.089*Math.pow(Math.abs(b),6));
const lower=-43+24*bell(q/.202)+15*q*q-4*frame;
const upper=68-14*q*q+5*frame;
const arc=frame?-.8:4.2*(1-b*b);
const y=mix(lower,upper,v);
if(raised)return [(144+frame*3)*Math.sin(a),81+.81*y,(148+arc-.17*y)*Math.cos(a)+10-6*frame,u,v];
return [(145+frame*3)*Math.sin(a),y,(153+arc)*Math.cos(a)+10-6*frame,u,v]
}
patch(54,34,8,(u,v)=>visor(u,v,1));
patch(55,40,12,(u,v)=>visor(u,v,0));
for(const s of [0,1])patch(54,8,2,(u,v)=>{
const [x,y,z]=visor(s,u,1);return [x*(1-.19*v),y,z-47*v]
},!!s);
function helmet(u,v,bead){
const a=(2*u-1)*Math.PI,c=Math.cos(a);
const rim=-53+(114-11*Math.sin(a)**2)*smooth(-.48,.27,c);
const angle=(1-v)*Math.acos((rim-32)/143);
const r=Math.sin(angle)*(1+bead);
return [r*135*Math.sin(a),32+143*Math.cos(angle),r*157*c-8,a,v]
}
patch(53,52,18,(u,v)=>helmet(u,v,0));
patch(54,52,2,(u,v)=>helmet(u,v*.027,.012));
patch(56,42,3,(u,v)=>{
const a=1.155+u*(2*Math.PI-2.31);
if(raised)return [(134-8*v)*Math.sin(a),53+40*v,(156-9*v)*Math.cos(a)-8,u,v];
return [139*Math.sin(a),6+44*v,161*Math.cos(a)-8,u,v]
});
for(const s of [-1,1]){
patch(57,18,11,(u,v)=>{
const a=u*2*Math.PI,t=Math.PI*(v-.5),r=Math.cos(t);
return [s*(108+26*r*Math.sin(a)),-42+81*Math.sin(t),-10+66*r*Math.cos(a)]
},s<0);
patch(58,22,7,(u,v)=>{
const a=u*2*Math.PI,r=.001+v;
return [s*(136.5-6*r*r),-48+34*r*Math.sin(a),-15+36*r*Math.cos(a),v,u]
},s>0);
patch(54,2,8,(u,v)=>{
const k=1-v;
return [s*(104-46*k*k),-50-81*k,27+4*k+(u-.5)*17]
},s>0)
}
if(guest)guest.trim(patch);
const geo=new T.BufferGeometry();
geo.setAttribute('position',new T.BufferAttribute(new Float32Array(pos),3));
geo.setAttribute('zone',new T.BufferAttribute(new Float32Array(zone),3));
geo.setIndex(index);geo.computeVertexNormals();
const mat=shader(`
attribute vec3 zone;
varying vec3 feature;varying vec3 eyeN;varying vec3 sight;varying vec3 local;
uniform float effort;
${guest?'uniform vec3 expression;':''}
void main(){
feature=zone;local=position;
vec3 p=position;
if(zone.z<52.5){
float chin=smoothstep(86.,96.,zone.y)*(1.-smoothstep(105.,138.,zone.y));
p.y-=.003*effort*chin;
${guest?`
float corner=abs(zone.x);
float grin=smoothstep(1.,32.,corner)*(1.-smoothstep(32.,58.,corner));
p.y+=grin*(.00084+.0031*expression.x)*exp(-pow(abs((zone.y-79.)/19.),2.));
p.y+=.0015*expression.x*exp(-pow(abs((zone.y-54.)/19.),2.))*grin;
`:''}
}
vec4 h=modelViewMatrix*vec4(p,1.);
sight=-h.xyz;eyeN=normalMatrix*normal;
gl_Position=projectionMatrix*h;
}`,`
varying vec3 feature;varying vec3 eyeN;varying vec3 sight;varying vec3 local;
uniform float effort,fit,shellOn,visorOn;
uniform vec3 helmetTone,visorTone;uniform vec4 arcAir;
`+portraitGlass+`
float bell(float d){return exp(-d*d);}
float spot(vec2 d){return exp(-dot(d,d));}
float grain(vec2 st){vec3 t=fract(st.xyx*vec3(.1031,.103,.0973));t+=dot(t,t.yzx+33.33);return fract((t.x+t.y)*t.z);}
${guest?.surface||''}
vec3 skin(vec2 uv,vec3 n,vec3 e){
float x=uv.x,y=uv.y,w=abs(x);
float aa=clamp(.46*fwidth(x),.45,4.);
float cheek=spot(vec2((w-46.)/22.,(y-59.)/18.));
float bridge=spot(vec2(x/16.,(y-51.)/13.));
float flush=clamp((.31+.15*fit)*cheek+.22*bridge+.15*effort,0.,1.);
vec3 tone=mix(vec3(.874,.625,.505),vec3(.969,.718,.608),fit);
tone=mix(tone,vec3(.987,.449,.384),flush);
vec3 l=normalize(vec3(-.52,.63,.57));
float wrap=clamp((dot(l,n)+.39)/1.39,0.,1.);
float mask=${raised? '1.-smoothstep(-56.,-12.,y)' : '1.-smoothstep(39.,67.,y+22.*bell(x/19.))'};
vec3 c=tone*(vec3(.592,.576,.611)+vec3(.504,.478,.441)*wrap);
c+=vec3(.036,.064,.086)*max(0.,-n.y);
c*=1.-.51*mask-.24*smoothstep(54.,86.,w)-.26*smoothstep(117.,140.,y);
${guest?`
c*=1.-.14*spot(vec2(x/17.,(y-65.)/5.))-.095*spot(vec2((w-17.)/4.,(y-58.)/5.5));
c*=1.-.53*spot(vec2((w-9.)/3.72,(y-62.+.17*(w-9.))/1.54));
c+=vec3(.037,.019,.008)*spot(vec2(x/21.,(y-54.)/13.));
`:`
c*=1.-.29*spot(vec2(x/18.,(y-65.+fit)/4.))-.14*spot(vec2((w-20.)/3.6,(y-59.)/5.5));
c*=1.-.68*spot(vec2((w-10.+fit)/4.1,(y-62.6+fit+.18*(w-10.))/2.1));
`}
c+=.062*spot(vec2(x/8.,(y-50.)/4.));
c*=1.-.13*spot(vec2(x/2.9,(y-71.)/6.))-.14*spot(vec2(x/14.,(y-100.)/4.7));
float span=30.-${guest?"1.":"4."}*fit-2.*effort,t=min(1.,w/span),k=1.-t*t;
float seam=87.-2.*fit+.9*effort-(1.96+1.84*fit-2.*effort)*t*t-.68*x/30.+(.8+.65*fit)*bell(x/5.);
${guest?'seam=85.55-3.3*t*t-.26*x/30.+.64*bell(x/6.);':''}
float d=y-seam,part=(.73+1.85*effort)*k;
float upper=(4.3+1.6*fit+1.6*bell((w-6.)/4.))*k;
float lower=(6.1+1.75*fit)*k;
${guest?'upper+=.44*k;lower+=1.12*k;part*=.75;':''}
float coverage=(1.-smoothstep(span-aa,span+aa,w))*(1.-smoothstep(-aa-1.1,aa+1.1,max(d-lower,-d-upper)));
vec3 lip=mix(vec3(.49,.235,.215),vec3(.806,.429,.397),smoothstep(-2.,3.,d));
lip+=vec3(.059,-.073,-.016)*fit;
lip*=.91+.19*wrap;
c=mix(c,lip,.875*coverage);
c=mix(c,vec3(.18,.061,.061),k*(1.-smoothstep(max(0.,part-aa),part+aa,abs(d))));
c+=vec3(.124,.103,.089)*(.71+.49*fit)*spot(vec2(x/13.,(d-3.7)/1.65));
c*=1.-.26*spot(vec2((w-span)/2.8,d/2.6));
${guest?`
c+=vec3(.076,.039,.037)*spot(vec2((x+5.)/12.,(d-4.)/2.2));
c*=1.-.082*expression.x*spot(vec2((w-33.)/4.,(d-1.)/4.));
`:''}
float detail=1.-smoothstep(1.,3.8,fwidth(y));
float pore=grain(floor(uv*1.83));
float jaw=smoothstep(91.,111.,y+.27*w+9.*smoothstep(36.,65.,w));
float shadow=spot(vec2((w-13.)/14.,(y-76.+.055*w)/4.7));
float beard=(1.-fit)*max(jaw,.46*shadow)*(1.-coverage);
c*=1.-beard*vec3(.158,.116,.081)+detail*(.037*(pore-.5)-.137*beard*step(.826,pore));
c*=1.-.087*(1.-fit)*spot(vec2((w-54.)/15.,(y-84.)/16.));
float gloss=pow(max(0.,dot(n,normalize(l+e))),23.);
c+=vec3(.083,.069,.061)*gloss*(1.-mask);
return c+vec3(.082,.029,.019)*arcAir.x*wrap;
}
void main(){
vec3 e=normalize(sight),n=normalize(eyeN);
if(dot(n,e)<0.)n=-n;
vec2 uv=feature.xy;
float part=floor(feature.z+.5);
float edge=1.-max(0.,dot(n,e)),rim=edge*edge;
vec3 light=normalize(vec3(-.48,.79,.45));
float diffuse=clamp(dot(n,light),0.,1.);
vec3 tint=mix(vec3(.32,.52,.69),vec3(.85,.48,.24),arcAir.x);
float spec=pow(max(0.,dot(n,normalize(light+e))),26.);
vec3 c=vec3(.048,.069,.096);
if(part==52.){
c=skin(uv,n,e);
${raised?'c=eyes(c,uv);':''}
}${guest?'else if(part>=59.){c=trimColour(part,uv,n,e,diffuse,rim,spec);}':''}
else if(part==53.){
vec3 shell=shellOn>.5?helmetTone:vec3(.086,.123,.178);
float a=abs(uv.x),v=uv.y;
float vent=abs(a-.46-.2*v);
float slots=min(vent,abs(vent-.256));
float opening=(1.-smoothstep(.032,.068,slots))*smoothstep(.26,.30,v)*(1.-smoothstep(.455,.50,v));
float seam=abs(v-.217-.033*cos(3.*a));
float join=1.-smoothstep(.003,.013,seam);
c=shell*(.60+.31*diffuse+.12*n.y);
c+=tint*(.22*rim+.26*spec);
c*=1.-.35*join-.74*opening;
if(a>2.99&&v>.41&&v<.47)c=mix(c,vec3(.75,.89,.96),.7);
}else if(part==55.){
c=snowGlass(uv,e,arcAir.x);
c+=tint*(.23*rim+.38*pow(spec,3.));
c+=.18*bell((uv.y-.87+.09*cos(4.*uv.x))/.016);
}else if(part==56.){
c=vec3(.084,.123,.164)*(.55+.63*diffuse);
c+=vec3(.18,.25,.30)*smoothstep(.364,.412,abs(uv.y-.5));
if(abs(uv.x-.5)<.039&&abs(uv.y-.5)<.47)c*=.31;
if(abs(uv.x-.5)<.021&&abs(uv.y-.47)<.18)c=vec3(.43,.86,.86);
if(abs(uv.x-.5)>.415&&fract(uv.x*44.-uv.y*.55)<.38)c+=vec3(.42,.56,.63);
}else{
c*=.72+.55*diffuse;
c+=tint*(.089*rim+.084*spec);
if(part==58.){
c*=1.62;
c+=vec3(.18,.25,.29)*bell((uv.x-.87)/.052);
if(uv.x<.15)c=vec3(.5,.83,.83);
}
}
${guest?'c=mix(c,vec3(.47,.62,.79),.56*smoothstep(12.,113.,length(sight)));':''}
gl_FragColor=vec4(c*(1.-arcAir.y*.073),1.);
}`,{fit:f,effort:0,helmetTone:new V(),visorTone:new V(),shellOn:0,visorOn:0});
return new T.Mesh(geo,mat)
}
function framePortrait(offset){
const face=headInstances.get(actor);
if(!face)return;
spot.setFromMatrixPosition(face.matrixWorld);
spot.y-=preview.cover?.026:.074;
cam.position.copy(spot);cam.position.z+=2.1;cam.position.y+=.036;cam.lookAt(spot);
const span=(preview.cover?1.02:.82)*(offset?Math.max(1,1.52/cam.aspect):2.36);
cam.fov=2*Math.atan(span/4.2)/rad;cam.updateProjectionMatrix();
cam.projectionMatrix.elements[8]=offset;
cam.projectionMatrix.elements[9]=offset?0:-.605;
sky.position.copy(cam.position)
}
function fitPortrait(body,look,speed){
const shape=Number(look.avatar==='woman');
let face=headInstances.get(body);
if(!face||face.userData.shape!==shape){
if(face)body.remove(face);
const source=riderHeads[shape]??=sculptHead(!!shape);
face=source.clone();face.userData.shape=shape;face.matrixAutoUpdate=false;
headInstances.set(body,face);body.add(face)
}
const u=face.material.uniforms,m=body.material.uniforms;
u.helmetTone.value.copy(m.helmetTone.value);u.visorTone.value.copy(m.visorTone.value);
u.shellOn.value=m.shellOn.value;u.visorOn.value=m.visorOn.value;
const shade=body.geometry.attributes.shade.array;
u.effort.value=Math.max(shade[bodyPins().cheek]/255,smooth(10,27,speed||0)*.58);
face.matrix.copy(pinBasis);face.matrixWorldNeedsUpdate=true
}

let pins=null;
function bodyPins(){
if(pins?.gear===gearBytes)return pins;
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
const lens=keyframes[4].c,head=[];
for(let i=0;i<count;i++){
if(gearBytes[i]!==8)continue;
const j=i*3,u=lens[j],v=lens[j+1];
if(Math.abs(u-127)<=3&&(!v||v>=252))head[v?0:1]=j;
if(v>=252&&(!u||u>=252))head[u?3:2]=j
}
pins={gear:gearBytes,pick,head,cheek:gearBytes.indexOf(7)*3+2,hip:[pick(1,.33,.84,.042),pick(1,.24,1.20,.04),pick(1,.25,.88,-.19),pick(1,.24,.88,.19)]};
return pins
}
const charmBall=new T.SphereGeometry(1,14,10),charmPeak=new T.ConeGeometry(1,2,12),charmCache=new Map(),clothMats=new Map();
let hoodShell;
function helmetCover(){
if(hoodShell)return hoodShell;
const positions=[],triangles=[],sides=48;
const rows=[[0,1],[.13,1],[.25,1],[.37,1],[.49,1],[.61,1],[.73,1],[.85,1],
[.91,1],[.93,.994],[.95,1.014],[.98,1.014],[1,1],[1,.94],[.98,.916]];
for(const [row,[t,r]] of rows.entries())for(let i=0;i<sides;i++){
const az=i*2*Math.PI/sides,front=Math.cos(az),side=Math.sin(az);
const rim=-.055+(.143-.017*side*side)*smooth(-.46,.1,front);
const polar=t*Math.acos((rim-.033)/.161),radius=r*Math.sin(polar);
positions.push(.008-.174*radius*front,.033+.161*r*Math.cos(polar),.151*radius*side);
if(row){
const a=(row-1)*sides+i,b=(row-1)*sides+(i+1)%sides;
if(row>1)triangles.push(a,a+sides,b);
triangles.push(b,a+sides,b+sides)
}
}
hoodShell=new T.BufferGeometry();
hoodShell.setAttribute('position',new T.BufferAttribute(new Float32Array(positions),3));
hoodShell.setIndex(triangles);hoodShell.computeVertexNormals();
return hoodShell
}
function sewCover(root){
const pos=[],norm=[],index=[],dye=[];
for(const piece of root.children){
piece.updateMatrix();
const geo=piece.geometry.clone().applyMatrix4(piece.matrix),offset=pos.length/3;
const rgb=piece.material.uniforms.dye.value;
const {position,normal}=geo.attributes;
pos.push(...position.array);norm.push(...normal.array);
for(const i of geo.index.array)index.push(offset+i);
for(let i=0;i<position.count;i++)dye.push(rgb.x,rgb.y,rgb.z)
}
const geo=new T.BufferGeometry();
for(const [name,values] of [['position',pos],['normal',norm],['cloth',dye]])
geo.setAttribute(name,new T.BufferAttribute(new Float32Array(values),3));
geo.setIndex(index);
root.clear();root.add(new T.Mesh(geo,plushMat(null)))
}
function plushMat(color){
if(!clothMats.has(color))clothMats.set(color,shader(`
varying vec3 n;varying vec3 pigment;${color?'uniform vec3 dye;':'attribute vec3 cloth;'}
void main(){pigment=${color?'dye':'cloth'};n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
`varying vec3 n;varying vec3 pigment;
void main(){vec3 a=normalize(n);float l=.73+.32*dot(a,vec3(-.48,.76,.4));
gl_FragColor=vec4(pigment*l+vec3(.09,.12,.17)*pow(1.-abs(a.z),3.),1.);}`,color?{dye:new V(...gearRGB(color))}:{}));
return clothMats.get(color)
}
function charm(g){
if(charmCache.has(g.code))return charmCache.get(g.code).clone();
const root=new T.Group(),c=g.color,a=g.accent,ink='#192a43';
function part(color,x,y,z,w,h,d,tilt=0,geo=charmBall){
const m=new T.Mesh(geo,plushMat(color));
m.position.set(x,y,z);m.scale.set(w,h,d);m.rotation.x=tilt;root.add(m);return m
}
if(g.key==='pack'||g.key==='cover'&&g.id>=7){
root.add(kitMesh(g))
}else if(g.key==='pad'){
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
part(c,0,0,0,1,1,1,0,helmetCover());
if(g.id===5){
for(let i=0;i<4;i++){
const angle=-.48+i*.49;
part(a,.008+.174*Math.sin(angle),.033+.167*Math.cos(angle),0,.038,.052,.033,0,charmPeak).rotation.z=-angle
}
}else for(const side of [-1,1]){
const rabbit=g.id===2,cat=g.id===3||g.id===6,ear=g.id===4?a:c;
const h=rabbit?.104:g.id===6?.065:cat?.053:.045,tilt=side*(rabbit?.34:cat?.19:.26);
const y=rabbit?.214:cat?.191:.166,z=side*(cat?.087:.1),geo=cat?charmPeak:charmBall;
part(ear,-.009,y,z,.04,h,cat?.06:.049,tilt,geo);
if(g.id!==4)part(a,cat?-.034:-.044,y-.004,z,.01,h*.7,cat?.036:.027,tilt,geo).rotation.z=cat?-.28:0
}
for(const side of [-1,1]){
const panda=g.id===4;
if(panda)part(ink,-.124,.12,side*.045,.017,.03,.033,side*.46).rotation.z=-.44;
if(g.id===6)part(a,-.141,.106,side*.021,.01,.014,.029,side*.32).rotation.z=-.28;
part(panda?'#0b1527':ink,panda?-.14:-.13,.126,side*.045,.009,.013,.01);
part('#ffffff',panda?-.148:-.138,.13,side*.045,.0035,.0035,.0035)
}
part(g.id===3?a:ink,-.151,.106,0,.009,.008,.014);
sewCover(root)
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
const headFit=new V(.936,.942,.936),attachments=new WeakMap();
function readPins(coords,scale,indices){
pinA.fromArray(coords,indices[0]).multiplyScalar(scale);pinB.fromArray(coords,indices[1]).multiplyScalar(scale);
pinC.fromArray(coords,indices[2]).multiplyScalar(scale);pinD.fromArray(coords,indices[3]).multiplyScalar(scale)
}
function headFrame(coords,scale){
readPins(coords,scale,bodyPins().head);
pinY.subVectors(pinA,pinB).multiplyScalar(1/.095);
pinZ.subVectors(pinC,pinD).multiplyScalar(1/(.29*Math.sin(1.19)));
pinX.addVectors(pinC,pinD).multiplyScalar(.5).sub(pinA).addScaledVector(pinY,.016)
.multiplyScalar(1/(.15*(1-Math.cos(1.19))));
pinA.addScaledVector(pinX,.161).addScaledVector(pinY,-.073);
pinBasis.makeBasis(pinX,pinY,pinZ).setPosition(pinA)
}
const headTransform=new T.Matrix4(),headPoint=new V();
function steadyHead(v){
const rest=keyframes[4],size=rest.p===rest.alternate?.92:.953;
headFrame(v,1);
pinY.normalize();pinZ.crossVectors(pinX,pinY).normalize();pinX.crossVectors(pinY,pinZ);
headTransform.makeBasis(pinX.multiplyScalar(size),pinY.multiplyScalar(size),pinZ.multiplyScalar(size)).setPosition(pinA);
headFrame(rest.p,1/14000);
headTransform.multiply(pinBasis.invert());
for(let j=headBegin;j<headEnd;j+=3)headPoint.fromArray(rest.p,j).multiplyScalar(1/14000).applyMatrix4(headTransform).toArray(v,j)
}
function dressExtras(body,look,coords,scale,speed){
const last=attachments.get(body);
const band=body.material?.uniforms?.webbing;
if(band){
headFrame(coords,scale);
pinBasis.scale(headFit);
fitPortrait(body,look,speed);
const pack=look.pack&&getPiece('pack',look.pack);
if(pack){
if(!pack.webbing)pack.webbing=new V(...gearRGB(pack.accent));
band.value.copy(pack.webbing)
}else band.value.set(0,0,0)
}
if(!last&&!look.pad&&!look.ribbon&&!look.cover&&!look.pack)return;
const ids=(look.pad|0)|((look.ribbon|0)<<4)|((look.cover|0)<<8)|((look.pack|0)<<12);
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
if(parts.pack)mountPack(parts.pack,coords,scale,look);
if(parts.pad){
readPins(coords,scale,bodyPins().hip);pinY.subVectors(pinB,pinA).normalize();pinZ.subVectors(pinD,pinC).normalize();
pinX.crossVectors(pinY,pinZ).normalize();pinZ.crossVectors(pinX,pinY);
parts.pad.position.copy(pinA);if(parts.pack)parts.pad.position.addScaledVector(pinY,-.052).addScaledVector(pinX,.025);
parts.pad.quaternion.setFromRotationMatrix(pinBasis.makeBasis(pinX,pinY,pinZ))
}
if(parts.cover||parts.ribbon){
headFrame(coords,scale);if(band)pinBasis.scale(headFit);
for(const k of ['cover','ribbon'])if(parts[k]){
parts[k].matrixAutoUpdate=false;parts[k].matrix.copy(pinBasis);parts[k].matrixWorldNeedsUpdate=true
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
if(key==='pack'){
const roll=id===4||id===5,thin=id===2||id===3;
const box=(x,y,w,h,r,f)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'"/>';
const stroke=(d,f,w)=>'<path d="'+d+'" fill="none" stroke="'+f+'" stroke-width="'+w+'" stroke-linejoin="round"/>';
art=stroke('M42 16V7H58V16M30 26H21V55H28M70 26H79V55H72','#7996ac',4)
+box(23,11,54,63,13,ink)+box(25,10,50,60,13,c)+box(24,38,52,29,8,'#061d343d')
+box(30,25,40,40,9,c)+stroke('M27 25L30 60M73 25L70 60','#0c223a',3)
+stroke('M34 33L50 27L66 33M37 60H63',ink,2);
if(roll)art+=box(24,12,52,21,5,id===4?a:c)+box(20,8,60,10,5,id===5?a:c)+stroke('M34 7V49M66 7V49',ink,5)+stroke('M30 37H38M62 37H70','#f8faf7',4);
else if(thin)art+=stroke('M34 31L44 53L50 60L56 53L66 31',a,6)+stroke('M50 28V58',ink,2);
else art+=stroke('M36 34L64 45L36 56M64 34L36 45L64 56',ink,2.6)+stroke('M33 33H39M61 33H67M33 56H39M61 56H67',id===6?'#ffdf76':a,4);
if(id===6)art+=stroke('M58 48Q47 25 59 24Q71 25 62 48Z','#ffd671',4);
art+=box(41,14,18,11,2,ink)+stroke('M55 16L46 18L54 21L45 23','#abfff3',1.9)
}else if(key==='cover'&&id>=7){
art=ellipse(50,50,31,21,ink)+ellipse(50,46,31,20,'#66839e')+ellipse(50,53,32,14,ink)+ellipse(50,52,28,9,'#32b9d5');
if(id===7)art+='<path d="M40 32V22H60V32Z" fill="'+ink+'"/><rect x="27" y="3" width="46" height="25" rx="5" fill="'+c+'" stroke="#8aa7bb" stroke-width="2"/>'+ellipse(59,15,9,9,ink)+ellipse(59,15,6,6,a)+ellipse(59,15,3,3,ink)+ellipse(35,10,2,2,'#fe6f4e');
else art+='<rect x="28" y="18" width="44" height="23" rx="5" fill="'+c+'"/>'+[40,60].map(x=>ellipse(x,29,9,9,ink)+ellipse(x,29,6,6,a)).join('')
}else if(key==='pad'){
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
if(id===3||id===6)art+='<path d="M'+(x-11)+' 29l9 -24 14 22Z" fill="'+c+'" stroke="'+a+'" stroke-width="2"/>';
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
if(regionID==7.)return vec3(.71,.445,.338);
if(regionID==8.)return mix(vec3(.047,.154,.24),visorOn>.5?visorTone:vec3(.065,.72,.90),z.g);
if((regionID==1.||regionID==10.) && outerDye>.5){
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
uniform vec3 webbing;
float stitch(float d){return 1.-smoothstep(.003,.003+max(.002,fwidth(d)),abs(d));}
vec3 seams(vec3 c){
vec3 p=cloth.xyz;
if(abs(cloth.w-2.)<.01){
float rail=abs(p.z+.03)-.257;
float line=stitch(rail+.18*(p.y-.42));
return c*(1.-.29*line-.18*stitch(p.y-.248-.052*p.x));
}
if(abs(cloth.w-10.)<.01){
float zone=p.y+.18*p.x;
float band=zone-1.074;
float joinLine=zone-1.133+.21*abs(p.z+.038);
if(cut<.5)c*=mix(vec3(1.),vec3(.58,.69,.77),smoothstep(-.02,.012,joinLine));
c*=1.-.19*stitch(joinLine+.007);
c*=1.-.24*stitch(zone-.771);
float armBadge=1.-smoothstep(.018,.024,abs(band));
if(p.z>.19&&armBadge>0.){
c=mix(c,vec3(.043,.072,.092),.74*armBadge);
c+=vec3(.22,.57,.61)*stitch(band+.009);
}
return c*(1.-.19*stitch(band+.024));
}
if(abs(cloth.w-1.)>.01)return c;
vec3 r=p-vec3(.115,.75,-.034);
float across=dot(r,vec3(.329,.099,-.939));
float front=dot(r,vec3(-.933,-.126,-.34));
float high=dot(r,vec3(-.15,.987,-.049));
float side=abs(across);
vec3 thread=vec3(.048,.092,.126);
float yoke=high-.347-.45*side;
if(cut<.5){
c*=mix(vec3(1.),vec3(.47,.60,.685),smoothstep(-.004,.006,yoke));
c*=1.-.42*stitch(yoke+.009);
c*=mix(vec3(1.),vec3(.62,.74,.81),smoothstep(.137,.203,side)*(1.-smoothstep(.246,.286,side)));
}
if(high>-.085&&high<.35&&side<.205&&front>.095){
float pocket=side-.117+.34*(high-.117);
if(high>.055&&high<.221)c=mix(c,thread,.79*stitch(pocket));
if(across>.0&&high>.219&&high<.338)c=mix(c,thread,.89*stitch(across-.098));
if(high>.306&&high<.331&&abs(across-.098)<.009)c=vec3(.34,.93,.83);
}
if(front<-.103&&side<.197){
c*=1.-.24*stitch(high-.02+.24*side)-.31*stitch(side-.171+.042*high);
float t=(high-.248)/.087;
if(abs(t)<1.){
float path=.041*sin(3.5*t)-.065*t;
float stroke=.023*(1.-t*t);
c=mix(c,t<0.?vec3(.014,.685,.635):thread,1.-smoothstep(stroke,stroke+.005,abs(across-path)));
}
if(high>.084&&high<.103&&side<.048)c=mix(c,thread,.74*step(.28,fract((across-.35*high)*90.)));
}
if(side>.245&&high>.225&&high<.34&&across<0.){
float seam=high+.2*front-.295;
c=mix(c,thread,.77*stitch(seam));
if(abs(seam)<.009&&abs(front-.082)<.026)c=vec3(.72,.97,.18);
}
if(webbing.x>0.&&side<.227&&high>.025){
float belt=abs(high-.108+.038*front);
float strap=abs(side-(.087+.24*abs(high-.37)+.016*smoothstep(.43,.56,high)));
float bridge=abs(high-.327+.036*side);
float w=.026+.009*smoothstep(.21,.48,high);
float pad=1.-smoothstep(.0,.005,strap-w);
float hem=1.-smoothstep(.031,.037,belt);
float link=(1.-smoothstep(.012,.016,bridge))*step(side,.093);
float frontPanel=smoothstep(.035,.079,front)*smoothstep(.125,.23,high);
float mask=max(hem,max(link,pad)*frontPanel);
c*=1.-.34*(max(1.-smoothstep(.029,.05,belt),frontPanel*(1.-smoothstep(w,w+.014,strap))));
vec3 band=vec3(.059,.096,.143)+vec3(.059,.076,.087)*smoothstep(.0,w,strap);
band+=.072*stitch(strap-w+.008)*frontPanel;
if(high>.347&&high<.425&&strap<.006)band=webbing;
if(belt<.024)band=thread*.8;
if(link>.5)band=thread;
if(front>.12&&((belt<.035&&side<.05)||(bridge<.019&&side<.032))){
mask=1.;band=vec3(.21,.27,.32);
if((side<.035&&belt<.021)||(side<.021&&bridge<.011))band=thread;
if(side<.012&&min(belt,bridge)<.009)band=webbing;
}
c=mix(c,band,mask);
}
if(cut<.5)return c;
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
const portraitGlass=`
vec3 snowGlass(vec2 uv,vec3 eye,float sunset){
vec2 q=uv*2.-1.;
float a=q.x+.19*eye.x-.13*eye.z;
float h=q.y+.25*eye.y-.19*q.x*q.x;
float peak=-.07+.16*abs(a)+.18*max(0.,1.-3.6*abs(a+.33))+.058*sin(7.*a);
peak+=.019*sin(27.*a)+.025*abs(sin(52.*a))+.011*sin(108.*a);
float az=abs(h-peak);
vec3 sky=mix(vec3(.012,.594,.81),vec3(.022,.07,.18),smoothstep(-.05,.97,h));
sky+=vec3(.27,.12,.045)*sunset;
vec3 snow=mix(vec3(.023,.065,.12),vec3(.051,.454,.61),smoothstep(-1.,-.18,h));
float ridge=smoothstep(peak-.022,peak+.008,h);
vec3 lens=mix(snow*(1.-.63*smoothstep(-.30,-.01,h-peak)),sky,ridge);
lens+=vec3(.16,.29,.30)*exp(-az*48.)+vec3(.13,.32,.358)*exp(-abs(h-.22)*6.);
float lamps=pow(max(0.,cos(20.*a)),40.)*exp(-abs(h-.23-.085*sin(a*6.))*16.);
float path=abs(abs(a+.17)-.36*abs(h+.13));
lens+=vec3(.083,.18,.19)*exp(-path*29.)*(1.-ridge);
lens*=1.-.25*(1.-smoothstep(.005,.021,abs(h+.07+.06*abs(a))))*(1.-ridge);
lens+=lamps*vec3(.61,.82,1.)+.285*exp(-abs(a-.52)*42.)*smoothstep(.04,.29,h);
if(visorOn>.5)lens=visorTone*(.091+.92*lens.g)+vec3(.22,.14,.28)*lens.b+.29*lamps;
float seal=max(abs(q.x),abs(q.y));
lens*=1.-.64*smoothstep(.87,1.,seal);
return lens+.34*smoothstep(.93,.985,seal)+.14*pow(abs(q.x),4.);
}

`;
rideMat.uniforms.webbing={value:new V()};
rideMat.vertexShader=colorsGL+'varying vec4 cloth;'+rideMat.vertexShader
.replace('vec4(position,','vec4(tailored(position),')
.replace('vpos=p.xyz*mat3(viewMatrix);','vpos=p.xyz*mat3(viewMatrix);cloth=vec4(restPose/14000.-vec3(0.,.15,0.),regionID);')
.replace('gl_Position=projectionMatrix*p;', 'gl_Position=(regionID==4.||regionID==5.||(regionID>=7.&&regionID<9.5))?vec4(0.,0.,2.,1.):projectionMatrix*p;');
rideMat.fragmentShader=panelGL+dyeGL+rideMat.fragmentShader
.replace('vec3 z=c+','vec3 z=seams(recolor(c,cloth.xyz,floor(cloth.w+.5)))+');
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
if(op.sport==='ski'||body.userData.skier){
body.userData.skier=op.sport==='ski';
fitSkis(body,body.userData.skier?body.geometry.userData.skiParts:null,op.board)
}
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
const female=op.avatar==='woman',ski=op.sport==='ski',id=index+'-'+female+'-'+op.hair+'-'+ski;
if(!remoteGeos.has(id)){
const frame=keyframes[ski?4:index],g=new T.BufferGeometry();
let vertices=female?frame.alternate:frame.original;
if(ski){
const points=new Float32Array(count*3);
const sample={t:0,d:10,stance:0,edge:index===2?.68:index===6?-.68:0,air:index===11?.5:0,airtime:1,
fall:index===16,tuck:index===9?1:0,press:index===13?1:index===14?-1:0,speed:14};
g.userData.skiParts=poseSkier(sample,false,points,new Uint8Array(count*3),female);
vertices=Int16Array.from(points,v=>Math.round(v*14000))
}
g.setAttribute('position',new T.BufferAttribute(vertices,3));
g.setAttribute('shade',new T.BufferAttribute(frame.c,3,true));g.setAttribute('regionID',regionID).setAttribute('restPose',riderGeo.attributes.restPose);
g.setIndex(riderGeo.index);g.setDrawRange(0,op.hair?idxN:hairLimit);
remoteGeos.set(id,g)
}
return remoteGeos.get(id)
}

const sportKeys=('sport checkpoint schoolDone firstSlide firstRight lead board looks worn legs helm lensID hair pad ribbon cover pack xp remainder runs stars snowTicks legacyTracks total skill times records splits priorTimes priorRecords priorSplits raceDone latestRace rankedLog rankedWins rankedRaces summit meterRound bestAdventure snowWeek stamps discoveries expedition hutStay').split(' ');
const rideSnapshot=data=>Object.fromEntries(sportKeys.filter(k=>Object.prototype.hasOwnProperty.call(data,k)).map(k=>[k,data[k]]));
const STORE='whitearc-save-1:'+location.pathname.replace(/index\.html$/,'');
let save={splits:{},checkpoint:0,schoolVersion:0,schoolDone:false,pad:0,ribbon:0,cover:0,pack:0,avatar:null,looks:{},helm:0,lensID:0,hair:0,joined:false,lead:'right',legs:0,nick:'初雪滑手',items:[],xp:0,runs:0,stars:MAPS.map(()=>0),snowTicks:0,legacyTracks:false,surfaceVersion:1,records:{},worn:0,board:0,times:{},total:0,skill:[0,0,0,0,0],audio:true,feel:1,detail:'auto',swap:false,buttons:1,manualEdge:false};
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
const firstMoves=['起滑','转弯','换刃','刹停','跳台'];
const lessons=[...firstMoves,'平花','起跳','冲刺'];
if(!Number.isInteger(save.checkpoint)||save.checkpoint<0||save.checkpoint>=lessons.length-(save.schoolVersion===2?0:1))save.checkpoint=0;
if(save.schoolVersion!==2&&save.checkpoint>=4)save.checkpoint++;
save.schoolVersion=2;
if(save.checkpoint)save.firstSlide=save.checkpoint<firstMoves.length;
if(!['man','woman'].includes(save.avatar))save.joined=false;
save.sport=save.sport==='ski'?'ski':'snowboard';
const sportName=code=>code==='ski'?'双板':'单板';
function inactiveRide(){
const p=save.reserve;
return p&&p.sport===(save.sport==='ski'?'snowboard':'ski')&&Array.isArray(p.stars)&&p.stars.length>=3?rideSnapshot(p):null
}
function lessonNames(){
const ski=save.sport==='ski';
firstMoves.splice(0,5,...(ski?['蹬杖','平行弯','换外板','制动','跳台']:['起滑','转弯','换刃','刹停','跳台']));
lessons.splice(0,8,...firstMoves,ski?'压转':'平花','起跳','冲刺')
}
lessonNames();
function changeDiscipline(next){
if(!save.joined||!['snowboard','ski'].includes(next)||next===save.sport)return false;
const prior=rideSnapshot(save),reserve=inactiveRide(),ticks=unflushedTicks;
const fresh={sport:next,xp:0,total:0,snowTicks:0,runs:0,checkpoint:0,schoolDone:false,firstSlide:true,
lead:'left',board:0,stars:MAPS.map(()=>0),times:{},records:{},splits:{},skill:[0,0,0,0,0],legacyTracks:false,
rankedLog:[],rankedWins:0,rankedRaces:0,summit:0,looks:{}};
for(const k of ['worn','legs','helm','lensID','hair','pad','ribbon','cover','pack'])fresh[k]=save[k];
const incoming={...fresh,...reserve};
incoming.stars=MAPS.map((_,i)=>(incoming.stars[i]||0)&7);
if(!Array.isArray(incoming.skill))incoming.skill=fresh.skill;
if(!Number.isInteger(incoming.checkpoint)||incoming.checkpoint<0||incoming.checkpoint>=lessons.length)incoming.checkpoint=0;
if(!Number.isSafeInteger(incoming.xp)||incoming.xp<0)incoming.xp=0;
normalizeGear(incoming);
function install(current,other){
for(const k of sportKeys)delete save[k];
Object.assign(save,current);if(other)save.reserve=other;else delete save.reserve
}
install(incoming,prior);
commit();
if(!stored){install(prior,reserve);unflushedTicks=ticks;return false}
runStartXP=save.xp;lessonNames();selectRack(save.sport);
return true
}
if(save.joined&&(typeof save.nick!=='string'||!save.nick.trim()))save.nick='初雪滑手';
function createIdentity(identity){
if(save.joined||!identity||!['snowboard','ski'].includes(identity.sport)||!['man','woman'].includes(identity.avatar))return false;
const nick=typeof identity.nick==='string'?identity.nick.trim():'';
if(!nick||nick.length>12)return false;
Object.assign(save,{joined:true,nick,avatar:identity.avatar,sport:identity.sport});
lessonNames();selectRack(save.sport);
save.firstSlide=!save.checkpoint&&!save.schoolDone;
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
function runDestination(s=state){
if(matchType==='adventure'&&!s?.fromSolo)return 'home';
return matchType==='free'&&s?.practiceIndex!=null?'clinic':matchType
}
const returnLabels={home:'返回主大厅',free:'返回雪道图',career:'返回生涯',race:'返回单人模式',adventure:'返回单人模式',clinic:'返回教学',school:'返回主大厅'};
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
[d,bends,air].every(n=>Number.isSafeInteger(n)&&n>=0)&&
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
const expeditionGoal=10000;
const expeditionKit=[
['飞越峡谷','飞行员雪镜',['lensID-30'],0],
['甩开狼群','狼耳头盔套',['cover-6'],4],
['雪鹰带飞','羽翼飘带',['ribbon-6'],5],
['逃离雪崩','幸存者雪服',['worn-30'],3],
['连续空翻','特技雪板',['board-30'],23],
['单局里程','远征背包',['pack-6'],1],
['集齐图鉴','探险家套装',['worn-31','legs-31','board-31','helm-31','lensID-31'],7]
];
function rewardCode(c){return save.sport==='ski'?c.replace(/^board-/,'ski-'):c}
function recordMountain(s,p,earned){
trailStories?.settle(s,p);
p.passSeen=(p.passSeen|s.passSeen)&passageMask;
p.passMarks=(p.passMarks|s.passMarks)&passageMask;
p.bestSeries=Math.max(p.bestSeries||0,s.passBest||0);
p.bestDelivery=Math.max(p.bestDelivery||0,s.friendBest||0);
p.locals=mountainFolk.map((_,i)=>Math.max(0,p.locals?.[i]|0,s.locals?.[i]|0));
const episodes=contactCount(p.locals);
for(const [ok,code] of [[episodes>=3,'pack-7'],[episodes>=18,'pack-8'],[p.passMarks===passageMask,'pack-9']]){
if(!ok||save.owned.includes(code))continue;
save.owned.push(code);earned.push(code)
}
}
function valleyBook(p){
const list=p.locals||[],total=contactCount(list);
const cards=mountainFolk.map(([name,,tasks],i)=>{
const n=list[i]||0,detail=n>=3?'知己  ×'+n:tasks[n][0];
return {id:passageIcons[i],name:name+' '+Math.min(n,3)+'/3',detail,own:n>=3}
});
cards.push({id:2,name:'雪山邮袋',detail:'完成 3 篇',kit:'pack-7',own:total>=3},
{id:7,name:'群峰之约',detail:'完成 18 篇',kit:'pack-8',own:total>=18});
return {title:'雪山故人',total,goal:18,cards,prize:total>=18?'故人仍会托你捎信　·　连续履约有额外雪币':'点「停下聊聊」或滑过金信封接委托　·　直行可略过'}
}
function passBook(p){
const found=p.passMarks||0,total=passageCount(found);
const cards=passageNames.map((name,i)=>{
const own=!!(found&(1<<i));
return {id:passageIcons[i],name,own,detail:own?'已盖章':passageSkills[i]}
});
return {title:'远征印记',goal:8,total,cards,prize:total===8?'星航背包已入箱　·　最长连胜 '+(p.bestSeries||0):'全中无伤得印记　·　跨局集齐 8 枚解锁星航背包'}
}
function canBankRide(s){
return matchType==='adventure'&&!s.finished&&s.d>=300&&s.hearts>0&&!settled
}
function bankAdventure(s){
if(!canBankRide(s))return false;
s.retired=true;s.why='';s.advice='';s.fall=0;s.finished=true;
bank(s);settle(s);return true
}
function valleyRecap(s){
const memory=trailStories?.memory(s);
if(memory)return memory;
return (s.deliveries?'委托 '+s.deliveries+' 件　·　+'+s.deliveryCoins+' 雪币':'')+
(s.passWins?(s.deliveries?'　/　':'')+'远征印记 '+passageCount(s.passMarks)+' 枚':'')
}

function stampPass(s,earned){
const p=save.expedition??={};
recordMountain(s,p,earned);
p.tales=(p.tales|s.tales)&4095;
p.visited=(p.visited|s.visited)&4095;p.animals=(p.animals|s.animals)&31;
const paid=s.rescueLedger;
p.sunsets=Math.max(p.sunsets||0,s.sunsets||0);
if(!paid)p.runs=(p.runs||0)+1;
p.bends=(p.bends||0)+(s.manualBends||0)-(paid?.manualBends||0);
p.rescues=(p.rescues||0)+Number(!!s.foxSaved&&!paid?.foxSaved);
p.tour=(p.tour||0)+Math.max(0,Math.floor(s.d)-(paid?.score||0));
p.slides=(p.slides||0)+(s.slideEscapes||0)-(paid?.slideEscapes||0);
p.wolves=(p.wolves||0)+(s.wolfEscapes||0)-(paid?.wolfEscapes||0);
p.caves=(p.caves||0)+(s.caves||0)-(paid?.caves||0);
p.flight=Math.max(p.flight||0,Math.floor(s.longestFlight||0));
p.chain=Math.max(p.chain||0,s.bestChain||0);
p.distance=Math.max(p.distance||0,save.bestAdventure||0,Math.floor(s.d));
const mask=fieldMask(),gates=[mask&1,mask&16,mask&32,p.slides>=10,p.chain>=3,p.distance>=expeditionGoal,mask===0xffffff];
for(const [i,[,,codes]] of expeditionKit.entries()){
if(!gates[i])continue;
for(const reward of codes){const code=rewardCode(reward);if(save.owned.includes(code))continue;
save.owned.push(code);earned.push(code)
}
}
}
const bookPages=10;
function trailAlbum(index){
const p=save.expedition||{};
if(index===6){
const count=n=>((n||0)>>>0).toString(2).split('1').length-1;
const items=[
[22,'相遇动物',count(p.animals),'/ 5'],[11,'走过的秘境',count(p.visited),'/ 12'],
[2,'救出雪狐',p.rescues,'次'],[15,'单局日落',p.sunsets,'次'],
[23,'连续空翻',p.chain,'次'],[1,'手动换刃',p.bends,'次'],
[0,'最远抵达',p.distance||save.bestAdventure,'m'],[7,'累计冒险',p.tour,'m']
];
const cards=items.map(([id,name,value,unit])=>({id,name,own:!!value,detail:unit==='m'?distanceText(value||0):(value||0)+' '+unit}));
return {title:'远征足迹',total:p.runs||0,goal:0,cards,prize:trailStories?.journal(p)||'每次完滑，留下一段雪迹'}
}
if(index===5){
const progress=['飞越峡谷','甩开狼群','雪鹰带飞',(p.slides||0)+'/10 雪崩',(p.chain||0)+'/3 空翻',
(Math.floor((p.distance||save.bestAdventure||0)/100)/10).toFixed(1)+'/10 km','集齐图鉴'];
const cards=expeditionKit.map(([,name,codes,id],i)=>({id,name,kit:codes[0],own:codes.every(code=>save.owned?.includes(rewardCode(code))),detail:progress[i]}));
const total=cards.filter(q=>q.own).length;
cards.push({name:'远征纪念',detail:total+' / 7',own:total===7,id:6});
return {title:'远征装备',total,goal:7,cards,prize:total===7?'全部入箱':'达成后自动放入装备箱'}
}
const cards=trailActs.map((name,j)=>({name,id:[2,22,0,23,5,2,1,8,9,12,15,7][j],own:!!(p.tales&1<<j)}));
const total=cards.filter(q=>q.own).length;
for(const [id,name,n,unit] of [[3,'逃离雪崩',p.slides,'次'],[4,'甩开狼群',p.wolves,'次'],[12,'穿越密洞',p.caves,'次'],[5,'最长飞行',p.flight,'m']]){
cards.push({id,name,own:!!n,detail:(n||0)+' '+unit})
}
return {title:'雪场奇遇',total,goal:12,cards:cards.slice((index-3)*8,(index-2)*8),prize:'下一次转弯，还会遇见谁？'}
}
function fieldBook(index=0){
if(index===9){
const badges=save.expedition?.fieldBadges||0;
const cards=fieldTasks.map(([name],i)=>({id:[5,11,15,23,1,7,12,0][i],name,own:!!(badges&1<<i)}));
const total=cards.filter(c=>c.own).length;
return {title:'山野印记',total,goal:8,cards,prize:total===8?'八枚印记全部点亮':'靠左穿过金色菱旗，完成沿途挑战'}
}
if(index===7)return passBook(save.expedition||{});
if(index===8)return valleyBook(save.expedition||{});
if(index>=3)return trailAlbum(index);
const bits=fieldMask(),entries=logOrder.map(id=>({id,name:logLabels[id],own:!!(bits&surveyBit(id))}));
const total=entries.filter(a=>a.own).length,next=trailPrizes.find(([n])=>total<n);
const grant=next?getPiece(...next[1].split('-')):null;
return {title:'冒险图鉴',goal:logLabels.length,total,cards:entries.slice(index*8,index*8+8),prize:next?'再发现 '+(next[0]-total)+' 处　·　'+grant.name+grant.type:'全图鉴收集完成'}
}
function saveDiscoveries(s){
save.owned??=[];
const old=fieldMask(),bits=old|s.seen;
save.discoveries=bits;
const additions=logOrder.filter(i=>((bits^old)&surveyBit(i)));
const number=logOrder.filter(i=>bits&surveyBit(i)).length;
const earned=[];
for(const [n,code] of trailPrizes.map(([n,c])=>[n,rewardCode(c)])){
if(number>=n&&!save.owned.includes(code)){save.owned.push(code);earned.push(code)}
}
return {additions,earned}
}
function adventureReport(s,result){
const ride=[['到达',journeyZone(s.d)],['滑行时间',strtime(s.t)],['最高时速',(s.peak*3.6).toFixed(1)+' km/h'],
['摔倒次数',s.fails],['等级进度',xpText()]];
const skill=[['弧门 / 落稳',s.bends+' / '+(s.cleanAir||0)],['干净换刃',s.turns]];
if(s.bestArc>.05)skill.push(['最长刻滑',s.bestArc.toFixed(1)+' m']);
if(s.jumps)skill.push(['跳台落稳',s.rampLands+' / '+s.jumps]);
const finds=[['收集雪星',s.sparks],['成功脱险',s.escapes]];
const memory=trailStories?.memory(s);
if(memory)finds.unshift([memory,'✓']);
if(s.bellWins)finds.unshift(['风铃 / 回响',s.bellWins+' / '+s.relayWins]);
if(Number.isFinite(s.rescueLedger?.at))ride.push(['雪山救援',distanceText(s.rescueLedger.at)]);
const add=(rows,pairs)=>{for(const pair of pairs)if(pair[1]>0)rows.push(pair)};
add(ride,[['完成委托',s.deliveries],['委托雪币',s.deliveryCoins],['补血次数',s.healed],['冲刺次数',s.boosts],['出弯回弹',s.bonus]]);
add(skill,[['远征印记',passageCount(s.passMarks)],['最佳连胜',s.passBest],['手动压刃',s.manualBends],['花式完成',s.tricks],['飞行穿环',s.rings]]);
add(finds,[['雪狐领跑',s.foxWins],['飞越断崖',s.clears],['黄金捷径',s.goldPass],['山谷奇遇',s.eventWins+s.sightWins],['穿过林场',s.forestRuns]]);
return [
['滑行距离',distanceText(result.score),ride],
['技巧得分',(s.points+s.chain).toLocaleString('en-US'),skill],
['新增图鉴',result.additions.length+' 项',finds]
]
}
function resultChase(result){
const gap=result.score-result.old;
if(!result.old)return '首次留下雪迹';
if(gap===0)return '追平纪录　再滑 1 m 刷新';
if(gap<0&&gap>=-100)return '差 '+distanceText(-gap)+' 追平　'+distanceText(1-gap)+' 刷新';
return gap>0?'新纪录　+'+distanceText(gap):'再滑 '+distanceText(1-gap)+' 破纪录'
}
function canRescue(s){
return matchType==='adventure'&&s.week==null&&s.finished&&s.hearts===0&&s.d>=300&&!s.rescueLedger
}
function rescueGoal(s,result){
const ramp=rescueRamp(s),here=Math.floor(s.d),protect='起滑保护 '+rescueSeconds+' 秒';
const gap=result.old+1-here;
const cleared=s.why==='被雪崩卷入'?'本轮雪崩已停':s.why==='被狼群追上'?'狼群已撤离':
s.why==='闯入落石区'?'落石已清除':'';
function goal(kind,prefix,accent,suffix,detail,progress){
return {kind,prefix,accent,suffix,detail,progress}
}
function ahead(kind,target,title,context){
return goal(kind,'再滑 ',distanceText(target-here),title,(cleared||context)+'  ·  '+protect,here/target)
}
if(ramp)return goal('jump','回到','跳台前',' 再跳一次',
distanceText(rescueApproach(ramp))+' 重新出发  ·  '+protect);
if(result.old&&result.score<=result.old&&gap>0&&gap<=400)
return ahead('record',result.old+1,' 刷新纪录','目标 '+distanceText(result.old+1));
const q=s.errand;
if(q?.target>here&&q.target<=here+300)return ahead('vista',q.target,' 抵达'+q.dest,q.name);
if(here>=expeditionGoal-500&&result.score<expeditionGoal&&!save.owned.includes('pack-6'))
return ahead('kit',expeditionGoal,' 解锁远征背包','单局 '+distanceText(expeditionGoal));
const fork=features.find(f=>f.kind==='fork'&&f.d+forkChoice-forestKit.p>s.d);
const split=fork?fork.d+forkChoice-forestKit.p:Infinity;
const stage=journeyStage(s.d);
for(let i=stage;i<=stage+2;i++){
const a=stretch(i);
if(a.pass&&!((save.expedition?.passMarks||0)&(1<<a.pass.id))){
const target=legStart(i)+a.pass.marks[0].p;
if(target>here&&target<split&&target<=here+500)return ahead('vista',target,' 挑战'+passageNames[a.pass.id],'全中无伤得印记')
}
if(!a.rest&&(a.place<0||(save.expedition?.visited||0)&(1<<a.place)))continue;
const bridge=legStart(i)+viaductOffset(i);
const target=a.rest?bridge-trainLead:legStart(i)+vistaMark;
if(target<=s.d||target>=split||target>s.d+500||a.rest&&s.trainPass?.bridge===bridge)continue;
if(a.rest){
const sound=save.audio&&(save.snowVolume??save.snow);
return ahead('train',target,sound?' 听山谷汽笛':' 看列车进谷','前方是铁路桥')
}
return ahead('vista',target,' 抵达'+wildPlaces[a.place],'未到访的雪境')
}
if(split-s.d<=200){
const [left,right]=trailOptions(s.d).map(id=>itinerariesByName[id].name);
return goal('fork','前方 ',distanceText(split-here),' 选路线',
split>=4320?'左侧藏着紫晶秘径  ·  '+protect:'左  '+left+'    /    右  '+right,here/split)
}
if(cleared||s.why==='冰面失抓')return goal('safe','',cleared||'轻推方向过冰面','',
distanceText(here)+' 重新出发  ·  '+protect);
const mask=fieldMask(),count=logOrder.filter(i=>mask&surveyBit(i)).length;
const prize=trailPrizes.find(([n])=>n===count+1);
if(prize){
const piece=getPiece(...rewardCode(prize[1]).split('-'));
if(piece&&!hasGear(piece))return goal('kit','再集 ','1 项',' 解锁'+piece.name+piece.type,
'冒险图鉴 '+count+' / '+prize[0]+' 项  ·  '+protect,count/prize[0])
}
const target=(Math.floor(result.score/500)+1)*500;
return ahead('summit',target,' 抵达 '+distanceText(target),'从 '+distanceText(here)+' 继续')
}
function requestRescue(grant){grant()}
function resumeAdventure(s){
if(!canRescue(s)||!settled)return false;
const {manualBends,foxSaved,slideEscapes,wolfEscapes,caves}=s;
s.rescueLedger={...settled,at:s.d,manualBends,foxSaved,slideEscapes,wolfEscapes,caves};
settled=null;rescueRider(s);return true
}
function discoveryText(result){
const {earned,additions}=result;
const prize=earned[0]||prizeCodes.find((_,i)=>result.won&(1<<i));
if(earned.includes('worn-31'))return '获得　探险家套装';
if(prize)return '获得　'+getPiece(...prize.split('-')).name+(earned.length>1?' 等 '+earned.length+' 件':'');
if(!additions.length)return '';
return '新发现　'+logLabels[additions[0]]+(additions.length>1?' 等 '+additions.length+' 项':'')
}
function awardJourney(s){
const won=s.souvenirs&~(save.stamps||0);
save.stamps=(save.stamps||0)|s.souvenirs;
save.owned??=[];
prizeCodes.forEach((reward,i)=>{const code=rewardCode(reward);if(won&(1<<i)&&!save.owned.includes(code))save.owned.push(code)});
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
function rewindSchool(){
if(matchType!=='school')return;
save.checkpoint=0;save.firstSlide=true;delete save.firstRight;commit()
}
function schoolJump(s){
const d=s.firstSlide.lip=s.d+34;
const margin=halfAt(d)-5;
s.x=clamp(s.x,centerAt(d)-margin,centerAt(d)+margin);
s.yaw=s.edge=s.skiArc=s.drive=s.slip=0;
gates=[];features=[{kind:'jump',x:s.x,d,side:1,len:9,r:4,height:.95}];
if(typeof rebuild==='function')rebuild()
}
function prepareSchool(s){
s.advanced=lesson>=firstMoves.length;
if(!s.advanced){
save.firstSlide=true;
s.firstSlide={part:lesson,side:lesson>=2?(save.firstRight?1:-1):0,idle:0};
s.speed=0;s.stop=true;
if(lesson===4)schoolJump(s)
}
if(lesson===lessons.length-1)gain(s,82)
}
function firstSlideStep(s){
const g=s.firstSlide;
if(s.rampLands&&!g.landed)g.landed=s.t;
const done=lesson===0?!s.stop&&s.d>=2:lesson===1?s.arc>0:
lesson===2?s.lastArc===-g.side:lesson===3?s.stop&&s.old.y>=.6:
g.landed&&s.t-g.landed>=.85;
if(!done||s.finished)return;
if(lesson===1){g.side=s.lastArc;save.firstRight=g.side>0}
lesson++;g.part=lesson;g.idle=0;lessonEnd=s.t;
save.checkpoint=lesson;s.lessonsWon=(s.lessonsWon||0)+1;
if(lesson===4)schoolJump(s);
if(lesson===firstMoves.length){
delete save.firstSlide;delete save.firstRight;
s.finished=true;bank(s)
}
commit();pulse(550+90*lesson,.17,.05,980+100*lesson)
}
function trainingStep(s){
if(matchType!=='school'||s.finished)return;
if(s.firstSlide){firstSlideStep(s);return}
const phase=lesson-firstMoves.length;
const done=phase===0?s.flips>lessonPhase:phase===1?s.cleanAir>lessonPhase:boostViewed(s);
if(!done||s.fall)return;
const name=lessons[lesson++];
lessonEnd=s.t;lessonPhase=s.cleanAir||0;
s.lessonsWon=(s.lessonsWon||0)+1;
save.checkpoint=lesson%lessons.length;
if(!save.checkpoint&&!save.schoolDone){save.schoolDone=true;s.firstLessonClear=true}
if(lesson===lessons.length-1){
delete s.boostEnd;
if(s.energy<82)gain(s,82-s.energy)
}
commit();note(s,name+'通过',save.checkpoint?'下一项 · '+lessons[lesson]:'准备出发 · 雪道冒险',1.25);
pulse(720,.16,.05,1020);if(!save.checkpoint){s.finished=true;bank(s)}
}
function settle(s,official=null){
if(settled)return settled;
if(matchType==='adventure'){
const paid=s.rescueLedger,score=Math.max(paid?.score||0,Math.floor(s.d));
const old=s.previousBest??paid?.old??(save.bestAdventure||0);
const coins=Math.floor(score/100)*8+s.bends*2+s.triples*12+s.foxWins*15+s.clears*15+s.goldPass*12+s.eventWins*25+(s.travelBonus||0);
if(s.week!=null)weeklyEntry(s.week,{name:save.nick,d:score,bends:s.bends,air:s.cleanAir||0},true);
else save.bestAdventure=Math.max(save.bestAdventure||0,old,score);
const discoveries=saveDiscoveries(s),won=awardJourney(s);
stampPass(s,discoveries.earned);
save.coins+=coins-(paid?.coins||0);
if(!paid)save.runs++;
else{
discoveries.additions.unshift(...paid.additions);
discoveries.earned.unshift(...paid.earned)
}
commit();return settled={score,old,coins,won:won|(paid?.won||0),...discoveries,xp:save.xp-runStartXP}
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

function makeWebStats(){
const endpoint=document.querySelector('meta[name="whitearc-collector"]')?.content||'';
const trustedPage=location.hostname==='xulilong.github.io'&&/^\/white_arc\/(?:index\.html)?$/.test(location.pathname);
const selfHosted=location.origin===endpoint&&/^\/(?:index\.html)?$/.test(location.pathname);
const available=location.protocol==='https:'&&(trustedPage||selfHosted)&&/^https:\/\/[a-z0-9.-]+$/.test(endpoint)&&
navigator.doNotTrack!=='1'&&!navigator.globalPrivacyControl;
const launchTag=()=>{
const source=new URLSearchParams(location.search).get('wa_src');
return ['wechat','xhs','qrcode','friend','douyin','bilibili','ad'].includes(source)?source:''
};
const key=STORE+':events-2',consent=key+':consent';
const read=k=>{try{return localStorage.getItem(k)}catch{return null}};
const write=(k,v)=>{try{if(v)localStorage.setItem(k,v);else localStorage.removeItem(k)}catch{}};
const channel=makeStatsTransport({url:endpoint,platform:'html',read:()=>read(key),write:v=>write(key,v),
post(url,payload,done){
fetch(url,{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',keepalive:true,
headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)}).then(r=>done(r.status),()=>done(0))
}});
function enabled(){return available&&care.canRecord&&channel.active()}
function stopSharing(){write(consent,'');channel.disable()}
function begin(){
if(!available||!care.canRecord)return;
channel.enable();write(consent,endpoint);
}
if(available&&care.canRecord&&(read(consent)===endpoint||document.getElementById('rideAgree')?.checked))begin();
const flush=()=>{if(enabled())channel.flush()};
window.addEventListener('pagehide',flush);
window.addEventListener('online',flush);
document.addEventListener('visibilitychange',()=>{if(document.hidden)flush()});
window.addEventListener('storage',e=>{
if((e.key===consent||e.key===null)&&read(consent)!==endpoint)channel.disable()
});
return {available,enabled,begin,stopSharing,seen:channel.seen,send(name,data){if(enabled())channel.send(name,name==='wa_open'?{...data,detail:launchTag()}:data)}}
}
const webStats=makeWebStats(),rideStats=makeRideMetrics(webStats);
function ridePrivacy(){
const on=webStats.enabled();
panel('体验改进','<p>自愿向《白弧》开发者分享入口来源、玩法、用时、里程、掉心和救援记录，用随机标识统计回访。不会附带昵称、房间或录像。</p>'+
'<p>关闭后停止发送并清除本机待发送记录，不影响滑行和存档。</p>'+
'<div class="settingsActions"><button id="statsBack">返回设置</button><button id="statsChange" class="go">'+(on?'关闭分享':'同意分享')+'</button></div>','setupPage');
$('statsBack').onclick=settings;
$('statsChange').onclick=()=>{
if(on){webStats.stopSharing();rideStats.reset()}
else{webStats.begin();rideStats.open()}
settings()
}
}

function paintRescueGoal(ctx,plan,x,y,width){
const {kind,prefix,accent,suffix,detail,progress}=plan;
const cyan='#79fff0',white='#f4fbff',bright=kind==='kit'?'#ffdb77':'#dfff46';
const tint=kind==='kit'?'#ffdb77':cyan;
ctx.save();
ctx.translate(x,y);ctx.scale(width/420,width/420);
ctx.lineJoin='round';ctx.lineCap='round';
function stroke(points,color=tint,weight=2.5,fill=false){
ctx.beginPath();ctx.moveTo(points[0],points[1]);
for(let i=2;i<points.length;i+=2)ctx.lineTo(points[i],points[i+1]);
if(fill){ctx.closePath();ctx.fillStyle=color;ctx.fill()}
else{ctx.strokeStyle=color;ctx.lineWidth=weight;ctx.stroke()}
}
function shape(points,color){stroke(points,color,0,true)}
const band=ctx.createLinearGradient(0,0,420,0);
band.addColorStop(0,'rgba(7,44,69,.05)');band.addColorStop(.18,'rgba(5,36,60,.94)');
band.addColorStop(.65,'rgba(4,25,49,.94)');band.addColorStop(1,'rgba(4,20,43,.52)');
shape([14,0,420,0,406,76,0,76],band);
shape([16,5,77,5,64,68,3,68],'rgba(34,125,147,.45)');
shape([12,5,16,5,3,68,-1,68],tint);
shape([18,5,42,5,35,7,17,7],white);
ctx.save();ctx.translate(40,36);ctx.transform(1,0,-.09,1,0,0);
if(kind==='record'){
stroke([-10,17,-10,-16],white,3);
shape([-8,-15,15,-15,10,-7,15,1,-8,1],bright);
stroke([-17,17,-4,17],white)
}else if(kind==='jump'){
stroke([-19,13,-10,11,0,6,6,0,6,13,-19,13],white);
stroke([-16,2,-6,-2,2,-9,8,-12,17,-12],tint,3);
stroke([11,-18,17,-12,11,-6],bright,3)
}else if(kind==='train'){
stroke([-12,6,-12,-10,-9,-14,9,-14,12,-10,12,6,9,9,-9,9,-12,6],white);
shape([-8,-9,8,-9,8,-2,-8,-2],tint);
stroke([-8,4,-6,4],bright,3);stroke([6,4,8,4],bright,3);
stroke([-8,10,-14,17]);stroke([8,10,14,17]);stroke([-10,14,10,14])
}else if(kind==='fork'){
stroke([0,16,0,3,-13,-10],white,3);stroke([-13,0,-13,-10,-3,-10],white,3);
stroke([0,3,14,-11],bright,3);stroke([3,-11,14,-11,14,0],bright,3)
}else if(kind==='kit'){
stroke([-6,-10,-6,-15,6,-15,6,-10]);
stroke([-13,14,-13,-5,-9,-10,9,-10,13,-5,13,14,-13,14],white);
stroke([-8,10,-8,2,8,2,8,10]);stroke([-4,-4,4,-4],tint,3)
}else if(kind==='safe'){
stroke([0,-17,15,-11,13,4,9,11,0,17,-9,11,-13,4,-15,-11,0,-17],tint);
stroke([-7,0,-1,6,8,-5],white,3.5)
}else{
stroke([-19,13,-5,-11,1,-1,7,-7,20,13,-19,13],white);
stroke([-10,-2,-5,1,-1,-3]);stroke([-16,-9,-12,-9],bright,3);
stroke([9,-15,15,-15],bright,2);stroke([12,-18,12,-12],bright,2)
}
ctx.restore();
function row(parts,y,max){
ctx.save();ctx.translate(87,y);ctx.transform(1,0,-.12,1,0,0);
ctx.textAlign='left';ctx.textBaseline='middle';
const widths=parts.map(([str,size])=>{ctx.font='bold '+size+'px sans-serif';return ctx.measureText(str).width});
const scale=Math.min(1,max/(widths.reduce((a,b)=>a+b,0)||1));
ctx.scale(scale,1);
parts.forEach(([str,size,color],i)=>{
ctx.font='bold '+size+'px sans-serif';ctx.fillStyle=color;ctx.fillText(str,0,0);
if(size>=22&&ctx.strokeText){ctx.strokeStyle=color;ctx.lineWidth=.65;ctx.strokeText(str,0,0)}
ctx.translate(widths[i],0)
});
ctx.restore()
}
row([[prefix,23,white],[accent,28,bright],[suffix,23,white]],22,309);
row([[detail,16,'#bde9fa']],51,305);
if(progress!=null){
const end=390,at=85+(end-85)*Math.min(1,Math.max(0,progress));
stroke([85,69,end,69],'#42657f',3);
stroke([85,69,at,69],tint,3);
shape([at-5,69,at+1,64,at+5,69,at-1,74],bright);
}else stroke([85,69,130,69],tint,2.5);
ctx.restore()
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
function finishStats(s,unlock){
if(matchType==='adventure'){
const report=adventureReport(s,settled);
if(unlock)report[2][2].push(['升级奖励',unlock]);
return '<div class="rideReport">'+report.map(([title,value,rows])=>
'<section><h3>'+title+'</h3><strong>'+safeName(value)+'</strong>'+
rows.map(([label,n])=>'<div>'+label+'<b>'+safeName(n)+'</b></div>').join('')+'</section>'
).join('')+'</div>'
}
const values=[['技巧与旗门',(s.points+s.chain).toLocaleString('en-US')],['通过旗门',s.pass+' / '+(gates.length-gateOffset)],['最高连门','×'+s.bestStreak],
['干净换刃',s.turns],['最长刻滑',s.bestArc.toFixed(1)+' m'],s.carveGates?['紫门提速',s.carveGates]:['出弯回弹',s.bonus],
['花式完成',s.tricks],['花式金门',s.goldCount],['冲刺次数',s.boosts],
['最高时速',(s.peak*3.6).toFixed(1)+' km/h'],['摔倒次数',s.fails],['滑行距离',Math.round(s.snowMeters)+' m']];
if(s.chases)values.push(['连门追击',s.chases]);
if(s.jumps)values.push(['跳台落稳',s.rampLands+' / '+s.jumps]);
if(s.contacts||s.savedHits)values.push(['滑手接触',s.contacts],['碰撞救回',s.savedHits]);
if(matchType==='race'||matchType==='lan')values.push(['回弹连冲',s.links],['借风超越',s.windPasses+' / '+s.slings],['落地加速',s.pumps],['花式提速',s.styleCount]);
return '<div class="finishMetrics">'+values.map(([n,v])=>'<div>'+n+'<b>'+safeName(v)+'</b></div>').join('')+'</div>'
}
let hitElapsed=0;
function showLastHit(s){
hitElapsed=0;
ui('hitStatus',canRescue(s)?'♡ ♡ ♡　可呼叫救援':'♡ ♡ ♡　冒险结束');
if(canRescue(s)&&audio&&save.audio&&save.snowVolume)loadTheme('rotor');
ui('hitReason',s.why);
ui('hitAdvice',s.advice);
clearKeys();mode='lastHit';heads()
}
function finishSolo(s){
const story=matchType==='career',school=matchType==='school',z=settled;
if(matchType==='adventure'){
const weekly=s.week!=null,pb=z.score>z.old;
const photo=new URL(atlasPhotos[adventureVista(s.d)],document.baseURI).href;
$('finishScreen').style.setProperty('--recapPhoto','url("'+photo+'")');
ui('finishCourse',journeyZone(s.d));ui('resultLabel','返回成绩');ui('finishMode',weekly?'每周挑战':'雪道冒险');
ui('finishTitle',s.retired?'顺利收板':s.why||'本次冒险');
const [digits,unit]=distanceText(z.score).split(' ');
$('finishTime').innerHTML=digits+' <small>'+unit+'</small>';
$('finishTime').style.setProperty('--digits',Math.max(5,digits.length));
const best=pb?(z.old?(weekly?'本周新纪录':'个人新纪录')+'　+'+distanceText(z.score-z.old):'首次纪录'):(weekly?'本周最佳 ':'历史最佳 ')+distanceText(z.old);
$('finishDelta').classList.toggle('record',pb);
$('finishDelta').innerHTML='<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M8 4h16v9a8 8 0 0 1-16 0ZM8 7H2q0 10 7 10M24 7h6q0 10-7 10M16 21v7m-7 0h14"/></svg>'+best;
ui('finishAdvice',s.advice||'');
const goal=canRescue(s)?rescueGoal(s,z):null;
ui('finishLine',s.retired?(valleyRecap(s)||'雪迹已记录'):pb||goal?'':resultChase(z));
if(goal){
const marker=$('finishObjective');
marker.setAttribute('aria-label',goal.prefix+goal.accent+goal.suffix+'，'+goal.detail);
const ctx=marker.getContext('2d');
ctx.clearRect(0,0,marker.width,marker.height);
paintRescueGoal(ctx,goal,0,0,marker.width)
}
$('finishPlace').innerHTML='';$('resultView').innerHTML='';
return
}
const first=!!s.firstSlide&&lesson===firstMoves.length;
const title=story?'生涯挑战':s.advanced?'进阶练习':school?'新手课程':'自由滑行';
let items,headline,delta;
if(story){
headline='挑战完成';delta=z.earned?'新获 '+z.earned+' 颗星':'本站 '+starCount(save.stars[mapID])+' / 3 星';
items=z.goals.map(g=>[g.name,g.done?'★ 已达成':'☆ 未达成',g.done])
}else if(first){
headline='首滑完成';delta='基础动作已掌握';
items=[[firstMoves[0],'✓ 已掌握',true],[firstMoves.slice(1,3).join(' · '),'✓ 已掌握',true],[firstMoves.slice(3).join(' · '),'✓ 已掌握',true]]
}else if(school){
const offset=s.advanced?firstMoves.length:0;
headline=lesson===lessons.length?(s.advanced?'进阶完成':'课程通过'):'继续练习';delta=(lesson-offset)+' / '+(lessons.length-offset)+' 项';
items=[['已学动作',(lesson-offset)+' 项'],['下一步',lessons[lesson]||(s.advanced?'雪道冒险':'首场竞速')],['技巧得分',z.score]]
}else{
if(!startID)s.transfer=transferFrom(mapID,contact(s)>0);
headline='顺利抵达';delta=z.old&&z.score>z.old?'个人新高':SECTIONS[3];
items=[['技巧与旗门',z.score.toLocaleString('en-US')+' 分',true],s.transfer!=null?['换乘 · '+ranges[sectorOf(s.transfer)],MAPS[s.transfer].name]:['本项最高',Math.max(z.score,z.old).toLocaleString('en-US')+' 分'],['最快用时',strtime(Math.min(z.actual,z.bestT))]]
}
ui('resultLabel',story?'章节目标':school?'训练进度':'滑行成绩');
ui('finishMode',title);ui('finishTitle',headline);ui('finishTime',first?'4 / 4':strtime(s.t));ui('finishDelta',delta);
ui('finishLine',first?'进阶练习　·　'+lessons[5]+'、起跳和冲刺':school?(s.firstLessonClear?'首次通关　共获 200 雪币':lesson===lessons.length?'已掌握全部基础动作':'已学动作将从下一项继续'):'通过 '+s.pass+' 道旗门　·　干净换刃 '+s.turns+' 次');
$('finishPlace').innerHTML='<span class="finishWord">'+(school?'SKILL':story?'STORY':'FREE')+'<br>'+(school?'LAB':story?'RUN':'RIDE')+'</span>';
$('resultView').innerHTML='<div class="finishGoals">'+items.map(([n,v,ok])=>'<div'+(ok?' class="met"':'')+'><span>'+n+'</span><b>'+v+'</b></div>').join('')+'</div>'
}
function selectFinishTab(details){
const moveFocus=matchType==='adventure'&&document.activeElement===$(details?'detailTab':'resultTab');
$('finishScreen').classList.toggle('showStats',details);
$('resultTab').setAttribute('aria-pressed',String(!details));$('detailTab').setAttribute('aria-pressed',String(details));
vis('resultView',!details);vis('detailView',details);
if(moveFocus)$(details?'resultTab':'detailTab').focus({preventScroll:true})
}
function showFinish(s,room=null,updating=false){
const race=(room||matchType==='race')?finishRace(s,room):null;
const complete=!race||race.complete,awarded=complete&&(!race||race.done);
const screen=$('finishScreen'),rescue=!room&&canRescue(s),wild=!room&&matchType==='adventure';
screen.classList.toggle('wildRecap',wild);
screen.classList.toggle('rescuable',rescue);
vis('finishObjective',rescue);vis('finishRescue',rescue);if(rescue){drawNow=true;rideStats.offer(s)}
$('finishRescue').onclick=rescue?()=>requestRescue(()=>{
if(mode!=='finish'||s!==state||!resumeAdventure(s))return;
rideStats.rescue(s);clearKeys();clearParticles();clip=[];clipHead=0;
mode='run';drawNow=true;acc=0;prior=performance.now();heads();initAudio()
}):null;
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
const xp=awarded?settled.xp:0,progress=level()===50?100:xpPercent();
const previousLevel=level(save.xp-xp);
const opened=stations.filter(i=>canRide(i)&&MAPS[i].unlock>previousLevel&&!(i<3&&save.legacyTracks));
if(!room&&matchType==='race'&&s.introRace&&opened.length)s.nextTrack=opened[0];
const unlock=opened.length?'解锁 '+MAPS[opened[0]].name+(opened.length>1?' 等 '+opened.length+' 条':''):level()>previousLevel?'升级':'';
$('detailView').innerHTML=finishStats(s,unlock);
if(wild){
$('detailView').scrollTop=0;
const reward=discoveryText(settled);
$('finishProgress').innerHTML='<div class="wildXP"><b>Lv.'+level()+'</b><strong>+'+xp+' XP</strong><div class="finishTrack"><i style="width:'+progress+'%"></i></div></div>'+
'<strong class="wildCoins" aria-label="雪币增加'+settled.coins+'">+'+settled.coins+'</strong><b class="wildLoot"></b>';
$('finishProgress').querySelector('.wildLoot').textContent=stored?(reward||unlock):'进度未保存';
}else $('finishProgress').innerHTML=awarded?
'<div class="xpLabel"><strong>LV.'+level()+'</strong> '+grade()+'<b>'+(unlock?unlock+' · ':'')+'+'+xp+' XP　+'+(settled.coins||0)+' 雪币</b></div>'+
'<div class="finishTrack"><i style="width:'+progress+'%"></i></div><span>'+(stored?(level()===50?'MAX':xpText()):'未能保存进度')+'</span>':
'<div class="finishWait">'+(complete?'本局未获得经验':'等待其余滑手冲线')+'</div>';
const next=$('finishNext'),back=$('finishBack');
back.querySelector('span').textContent=room?'退出房间':returnLabels[runDestination(s)];
back.onclick=room?()=>exitRoom():()=>leaveRun();
const first=!!s.firstSlide&&lesson===firstMoves.length;
vis('finishReplay',!first&&!room&&clip.length>6);
vis('finishLearn',first);$('finishLearn').onclick=()=>play(true);
const moment=wild&&focusReel;
vis('finishMoment',!!moment);
if(moment)ui('finishMoment',moment.title+' · '+distanceText(moment.d));
$('finishReplay').onclick=watch;
next.disabled=!!room&&(!complete||!room.ranked&&!isHost(room));
next.querySelector('span').textContent=matchType==='adventure'?'再来一局':room?(!complete?'等待结算':room.ranked?'返回联机竞技':isHost(room)?'回到房间':'等待房主返回'):matchType==='career'?(nextChapter()===null?'再战本关':'下一站'):matchType==='school'?(lesson===lessons.length?'首场竞速':'继续练习'):s.nextTrack!=null?'挑战新道':s.transfer!=null?'跨区接滑':'再滑一趟';
if(first||s.advanced&&lesson===lessons.length)next.querySelector('span').textContent='雪道冒险';
next.onclick=room?room.ranked?()=>exitRoom():()=>roomAction('again'):resume;
$('resultTab').onclick=()=>selectFinishTab(false);$('detailTab').onclick=()=>selectFinishTab(true)
}

let finishOutfit='',finishPose=null;
function drawFinishArt(){
const wild=matchType==='adventure'||alpineMode;
const outfit=JSON.stringify([wild,save.sport,save.avatar,save.lead,...Object.values(savedLook(save))]);
const pose=wild?recapPose()||fresh():null;
if(finishOutfit===outfit&&pose===finishPose)return;
const art=$('finishRider'),size=smallDevice?740:1080;
const frame=keyframes[12],geo=new T.BufferGeometry();
const portraitStage=new T.Scene(),camera=new T.PerspectiveCamera(42,1,.04,8);
const mat=rideMat.clone();
const rt=new T.WebGLRenderTarget(size,size,{samples:smallDevice?0:4});
const old=renderer.getRenderTarget(),color=renderer.getClearColor(new T.Color()),alpha=renderer.getClearAlpha();
try{
geo.setAttribute('position',new T.BufferAttribute(wild?new Float32Array(xyz.length):Float32Array.from(frame.p,x=>x/14000),3));
geo.setAttribute('shade',new T.BufferAttribute(wild?new Uint8Array(clrs.length):frame.c,3,true));
geo.setAttribute('regionID',regionID);
geo.setAttribute('restPose',new T.BufferAttribute(keyframes[4].original,3));
geo.setIndex(new T.BufferAttribute(riderGeo.index.array,1));geo.setDrawRange(0,riderGeo.drawRange.count);
mat.uniforms.lumi.value=1.13;
mat.fragmentShader=mat.fragmentShader.replace('gl_FragColor=vec4(z,1.);',`
z=mix(z,z*vec3(.88,.97,1.07),.58);
z+=vec3(.15,.36,.54)*pow(rim,.7)*(.46+.54*abs(n.y));
gl_FragColor=vec4(z,1.);`);
const hero=new T.Mesh(geo,mat);hero.scale.x=leadSign;portraitStage.add(hero);
if(wild)posePortrait(hero,camera,pose);
else{
dressExtras(hero,save,frame.p,1/14000,12);
const angle=leadSign===1?-2.34:-1.23;
camera.position.set(leadSign*Math.sin(angle)*2.47,.05,Math.cos(angle)*2.47);
camera.lookAt(0,.65,0);camera.rotateZ(.47)
}
renderer.setRenderTarget(rt);renderer.setClearColor(0,0);renderer.render(portraitStage,camera);
renderer.setRenderTarget(old);
const pixels=new Uint8Array(size*size*4);
renderer.readRenderTargetPixels(rt,0,0,size,size,pixels);
art.width=art.height=size;
art.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(pixels.buffer),size,size),0,0);
finishOutfit=outfit;finishPose=pose;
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
{tab:'冲刺',title:'蓄能冲刺',end:5.35,
icon:'M18 3 7 18h9l-3 11 13-17h-9zM3 9h5M2 13h3m18 8h5m-8 4h5',
steps:[[0,'charge'],[0.88,'right'],[2,'boost']],
input:t=>({edge:t<1.91,x:t<.88?-.63:t<1.91?.76:0,boost:t>=2&&t<2.05})},
{tab:'控速',title:'搓雪刹停',end:4.25,
icon:'M3 20l24 4c1 0 2-1 2-2M5 16l22 4M4 8l9 5M14 5l5 8m5-5-1 6M2 25h8',
steps:[[0,'skidL'],[0.93,'brake'],[2.94,'start']],
input:t=>({x:t<.93?-.9:0,y:t<.93?.52:t<2.94?1:-1})},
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
input:t=>({x:t<.82?-.9:t<1.63?0:1,y:t<.82?.52:0,edge:t>=1.63})},
{tab:'镜头',title:'切换视角',end:5.4,
icon:'M3 10h6l3-5h8l3 5h6v16H3ZM21 17a5 5 0 1 1-10 0 5 5 0 1 1 10 0',
steps:[[0,'follow'],[1.8,'camera'],[3.6,'againCam']],
input:t=>({x:Math.sin(t*2.5)*.78,edge:true})},
{tab:'跳台',title:'跳台转体 360°',end:5.35,
icon:'M2 24h6q9 0 13-13v13z M11 13Q17 1 28 9m-1-5 1 5-5 1',
steps:[[0,'aim'],[1.15,'kicker'],[2.69,'releaseJump']],
input:t=>({jump:t>=1.15&&t<2.69,spin:t>=1.15&&t<2.69?spinTarget:0})},
{tab:'空翻',title:'大跳台后空翻',end:5.05,
icon:'M26 12a11 11 0 1 0 0 8m0-15v8h-8 M9 19l8-9m-4 10 6-3-2-5m4-5 2 1',
steps:[[0,'aim'],[1.1,'flip'],[2.78,'releaseJump']],
input:t=>({jump:t>=1.1&&t<2.78,invert:t>=1.1&&t<2.78?1:0})},
{tab:'滚刃',title:'连续滚刃',icon:'M6 28C28 20 5 19 15 12S31 6 21 3M12 29C34 21 11 20 21 13',end:2.36,
steps:[[0,'rollL'],[.65,'rollR'],[1.3,'rollBack']],
input:t=>({x:t<.65?-.46:t<1.3?.46:t<1.95?-.46:0,edge:t<1.95})},
{tab:'短弯',title:'搓雪小回转',icon:'M6 29L22 21 9 12 25 3M5 23l7-3M18 11l7-3M6 18l7-3',end:2.36,
steps:[[0,'brushL'],[.65,'brushR'],[1.3,'brushBack']],
input:t=>({x:t<.65?-.86:t<1.3?.86:t<1.95?-.86:0,y:t<1.95?.54:0})}
];
const rampDrill=index=>index===8||index===9;
const dedicatedDrill=index=>index===1||rampDrill(index);
let spinTarget=1;
const bigDrill=i=>i===9||i===8&&spinTarget>1.5;
const nextSpin=n=>n>=2?3:n+.5;
const spinKeys=n=>({.5:'空格 E',1:'空格 C',1.5:'空格 Shift E',2:'空格 Shift C',3:'空格 Shift C E'})[n].split(' ');
const skiTopics=[
['平行弯','平行转弯'],['冲刺','压弯蓄能冲刺'],['制动','横滑与犁式制动'],
['压转','双板板头压转'],['起跳','双板弹跳'],['转体','转体 360° · 交叉抓板'],
['防摔','回正再入弯'],['镜头','切换视角'],['跳台','跳台转体'],['空翻','大跳台后空翻'],
['换刃','平行换刃'],['短弯','点杖小回转']
];
const drillTab=i=>alpineMode?skiTopics[i][0]:drills[i].tab;
const drillName=i=>i===8?'跳台转体 '+spinTarget*360+'°':alpineMode?skiTopics[i][1]:drills[i].title;
const nextGoal=s=>s.practiceIndex===8&&s.practiceTurns<3?'挑战 '+nextSpin(s.practiceTurns)*360+'°':s.practiceIndex===drills.length-1?'回到首招':'下一招';
function placeDrill(s,index){
s.d=5;s.x=centerAt(5)+(index===0?4:index===1?-4:0);
if(rampDrill(index)){s.d=s.x=0;s.speed=14}
if(index===1)s.energy=82
}
function prepareDrill(s,index){
placeDrill(s,index);s.practiceIndex=index;s.practiceTurns=index===8?spinTarget:0;
practiceDrill={index,lens,waiting:true}
}
function holdDrill(s,u){
if(s.drillWon!=null)return s.t-s.wonAt>=.8;
if(s.drillMiss)return true;
const p=practiceDrill;
if(!p?.waiting)return false;
const i=p.index;
if(rampDrill(i)&&s.d<14&&!u.jump)return false;
const go=i===7?lens!==p.lens:i===3?u.load||u.trick:i===4?u.load||u.jump:
i===5||rampDrill(i)?u.jump:abs(u.x)>.1||abs(u.y)>.1||u.edge||u.boost;
if(go)p.waiting=false;
return p.waiting
}
function practicePart(s,cue){
if(!cue||s.drillMiss)return 2;
const id=cue.id,i=s.practiceIndex;
if(id==='glide'||id==='land'||i===4&&id==='fire')return 2;
if(id==='switchL'||id==='waitButter'||i===4&&id==='hold')return 1;
if(i===6&&id==='left')return 2;
if(i===0&&id==='right')return 0;
return Math.max(0,drills[i].steps.findIndex(([,name])=>name===id))
}
function landingTip(s,u,i){
const angle=Math.round(abs(s.yawSpin-s.spinStart)/PI)*180;
if(u.grab)return '落地前先松开抓板';
if(i===4)return '先压板尾，再蓄力起跳';
if(i===9)return s.takeoff<=1.4?'大台中央起跳，飞出后再松手':s.airtime<1.08?'滞空不足 1.08 秒，直滑蓄满':touchUI?'按住跳向下拖，飞出再松':'按住空格和 O，飞出再松';
const target=i===8?spinTarget*360:360;
if(i===8&&s.takeoff<=.05)return '起跳太早，按住跳直到飞出台沿';
if(i===8&&angle<target&&spinLimit(s.takeoff,s.airtime)*360<target)
return s.takeoff<=1.4?'从大台中央飞出，别提前松跳':'只转了 '+angle+'° · 滞空 '+(Math.floor(s.airtime*100)/100)+' 秒，直滑蓄满再离台';
if(angle!==target&&!touchUI)return '转了 '+angle+'°，一起按住 '+spinKeys(target/360).join('+');
if(angle!==target)return '转了 '+angle+'°，'+(angle<target?'多拖一点':'往回收一点')+'到 '+target+'°';
return '方向回中，松开抓板再落地'
}
function flightTips(touch){
return [
['先选角度',touch?'按住「跳」横拖，白点进黄圈就停住。手指留在原处，看到「现在松手」再抬手。':'按住空格，E 半圈，C 一圈。加 Shift 多转一圈，Shift + C + E 转三圈。'],
['选对跳台','平地蓄满就松，最多 360°。跳台飞出再松，小台最多 540°，720° 以上用大台。'],
['多转一圈','直滑保速，蓄力 0.6 秒，飞出再松。台沿高于 1.4 米且滞空至少 1.48 秒才能转满三圈。'],
['后空翻',(touch?'按住跳向下拖':'按住空格和 O')+'，从大台飞出。起翻时至少还要腾空 1.08 秒。落地前松手回中。']
]
}
function drillResult(s){
return '✓  '+(s.practiceIndex===8?s.maxSpin+'° 落稳 · 滞空 '+s.airtime.toFixed(2)+' 秒':s.practiceIndex===9?'后空翻落稳 · 滞空 '+s.airtime.toFixed(2)+' 秒':'动作完成')
}
function sameDrill(s,i){
return s&&i===s.practiceIndex&&(i!==8||spinTarget===s.practiceTurns)&&s.drillWon==null&&!s.drillMiss
}
function parkDrill(s){
if(practiceDrill&&!s.air&&!s.boost&&s.boostEnd==null&&!s.releaseTime&&!s.half&&!s.autoTurn&&!s.fall)
practiceDrill.waiting=true
}
function demoClip(index,inward=false){
const drill=drills[index],s=fresh(),samples=[];
placeDrill(s,index);
for(let frame=0;frame<Math.round(drill.end/DT);frame++){
const u={...blank(),...drill.input(frame*DT)};
if((index===5||index===8)&&inward)u.spin*=-1;
step(s,u);
if(frame%2===0)samples.push({...s})
}
return samples
}

let practiceDrill=null;
function checkPractice(s,u){
if(s.drillMiss)return;
const p=practiceDrill;
if(rampDrill(p.index)&&(s.fall||!s.air&&s.airs===(p.airs||0)&&(s.d>37||s.t>12))){
s.drillMiss=s.fall?'落地前方向回中，松开抓板':'瞄准跳台中线，按住跳飞出';return
}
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
case 1:passed=boostViewed(s);break;
case 2:if(s.stop&&p.skidded)p.stopped=true;passed=p.stopped&&!s.stop&&u.y<-.3;break;
case 3:passed=s.flips>(p.flips||0);p.flips=s.flips;break;
case 4:passed=landed&&s.chargeType<0;break;
case 5:passed=landed&&s.d-s.cleanAt<.3&&abs(s.yawSpin-s.spinStart)>1.5*PI;break;
case 6:passed=p.neutral*s.edge<-.57&&abs(s.slip)<.14;break;
case 7:passed=lens!==p.lens;break;
case 8:passed=landed&&s.takeoff>.05&&Math.round(abs(s.yawSpin-s.spinStart)/PI)===spinTarget*2;break;
case 10:case 11:passed=s.rhythm===p.index-9&&s.beats>=3;break;
case 9:passed=landed&&s.takeoff>1.4&&s.somersault>0;break
}
if(!passed&&[4,5,8,9].includes(p.index)&&s.airs>(p.airs||0)){
p.retry=landingTip(s,u,p.index);
if(rampDrill(p.index))s.drillMiss=p.retry;
p.retryUntil=s.t+1.15
}
p.airs=s.airs;
if(passed){
s.drillWon=p.index;s.wonAt=s.t;practiceDrill=null;pulse(720,.16,.05,1020)
}
}

const stickCues={
left:['←','向左横推约 1 秒'],right:['→','向右横推，稳住板刃'],
switchR:['→','越过中心，压向右侧'],switchL:['←','越过中心，压向左侧'],
release:['摇杆','松手回中，出弯提速'],charge:['←','横推摇杆，刻滑蓄能'],
skidL:['↙','斜向左后，横板搓雪'],
rollL:['←','轻压半杆，稳住左刃'],rollR:['→','过中线，轻压右侧'],rollBack:['←','同节奏换回左侧'],
brushL:['↙','斜向左后，甩出板尾'],brushR:['↘','移向右后，保持搓雪'],brushBack:['↙','再转左后，控制速度']
};
const cues={
rollL:['刃 ←','按刃轻推左侧','Shift X A','小幅左压，约半秒'],
rollR:['刃 →','按刃轻推右侧','Shift X D','轻压换到右侧'],
rollBack:['刃 ←','保持节奏，换回左侧','Shift X A','换回左侧，保持节奏'],
brushL:['←','松刃左推，横板搓雪','A','松开 Shift，短按 A'],
brushR:['→','松刃右推，扫向另一侧','D','短按 D 搓雪控速'],
brushBack:['←','换回左侧，连续搓雪','A','再短按 A，保持节奏'],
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
nose:['花式','上滑压板头，保持 0.4 秒','V','压板头，保持 0.4 秒'],
pivot:['花式','不松手，向右拖住','V D','保持 V，再按住 D'],
letGo:['花式','转满 180° 后松手','V D','转满 180° 后全松'],
butter:['花式','轻点或左右滑转 180°','K','按一次转 180°'],
waitButter:['花式','等转完再做下一步','K'],
tail:['花式','下滑压板尾，保持 0.4 秒','B','压板尾，保持 0.4 秒'],
ollie:['跳','松开花式，立即按跳','空格','按住空格，再松 B'],
hold:['跳','按住蓄力 0.6 秒','空格'],
pop:['跳','松开起跳，方向回中','空格','松开起跳，松方向键'],
spin:['跳','横拖到黄圈，蓄满松手','空格 C','按住 0.6 秒后全松'],
grab:['花式','起跳后按住抓板','G','松开空格和 C，按 G'],
ungrab:['花式','落地前松手','G','落地前松开 G'],
follow:['相机','跟随视角','Tab'],
camera:['相机','点一下切远景','Tab','按一下切远景'],
againCam:['相机','再点切低机位','Tab','再按切低机位'],
aim:['摇杆','回中，对准跳台','','松开方向键，对准跳台'],
kicker:['跳','按住横拖至 360°，离台再松','空格 C','同时按住直到离台'],
flip:['跳','按住下拖，保持到离台','空格 O','同时按住直到离台'],
releaseJump:['跳','飞出台沿再松手','空格','离台后全松，落稳'],
fire:['跳','现在松手起跳','空格','现在松开起跳'],
glide:['','稳住方向，感受加速',''],
land:['','方向回中，准备落地','','松开方向键，准备落地'],
recover:['','松开按键，等滑手站稳',''],
retry:['','这次没转够，准备再试','']
};
const parallelCues={
left:'左推 1 秒，右腿承重',right:'向右推，左腿承重',
switchR:'推过中线，换左腿压弯',switchL:'推过中线，换右腿压弯',
release:'松手回中，双板平行',charge:'横推压弯，积攒能量',
rollL:'左推半杆，右腿承重',rollR:'过中线，换左腿承重',rollBack:'左推半杆，换回右腿',
skidL:'左下拉，双板横向搓雪',brushL:'左下拉，点杖带短弯',brushR:'右下拉，换边搓雪',brushBack:'再向左下，保持节奏'
};
const skiCues={
start:['上推摇杆，蹬杖出发','按住 W，蹬杖出发'],brake:['下拉到底，犁式刹停','按住 S，犁式刹停'],
center:['回中，等双板顺坡','松开方向键，双板回正'],
nose:['上滑压双板头 0.4 秒','压双板头 0.4 秒'],letGo:['转到倒滑时松手','转到倒滑时全松'],
land:['回中，并板落地','松方向键，并板落地'],grab:['空中按住，交叉抓板','松开起跳键，按 G 抓板'],
ungrab:['落地前松开，双板回正','落地前松 G，双板回正']
};
function describeCue(id,touch=touchUI,index){
if(index===8&&id==='kicker'){
const buttons=touch?['跳']:spinKeys(spinTarget);
return {id,buttons,label:touch?'拖到 '+spinTarget*360+'° 黄圈，按住':spinTarget>1?'一起按住':'一起按住直到离台'}
}
if(index===8&&id==='releaseJump')return {id,buttons:touch?['跳']:[],label:touch?'看到「现在松手」再抬手':'飞出台沿，松开所有键'};
if(id==='aim'&&rampDrill(index)){
const label=index===9?'大台直滑 · 起翻还需 1.08 秒':spinTarget===3?'大台保速 · 滞空至少 1.48 秒':(bigDrill(index)?'大跳台':'小跳台')+' · 直滑入台，别刹车';
return {id,buttons:[],label}
}
const [pad,gesture,keys,action]=cues[id];
if(touch&&!save.manualEdge&&stickCues[id]){
const [button,label]=stickCues[id];
return {id,buttons:[button],label:alpineMode?parallelCues[id]||label:label}
}
const buttons=(touch?pad:keys).split(' ').filter(Boolean);
if(!touch&&id==='fire'&&index===5)buttons.push('C');
return {id,buttons,label:alpineMode&&skiCues[id]?skiCues[id][touch?0:1]:touch?gesture:action||gesture}
}
function liveCoach(s){
const school=matchType==='school',p=practiceDrill;
if(!school&&!p)return null;
const show=(id,progress=0,label='')=>{
const cue=describeCue(id,touchUI,p?.index);
cue.progress=clamp(progress);if(label)cue.label=label;
return cue
};
if(s.drillMiss)return show('retry',0,s.drillMiss);
if(s.fall||s.blocked)return show('recover');
const g=s.firstSlide;
if(g){
if(g.part>=firstMoves.length)return null;
if(g.lip){
if(s.stop)return show('start',0,touchUI?'上推摇杆，滑向跳台':'按 W，滑向跳台');
if(g.landed)return show('land',1,'落地成功，稳稳滑出');
if(s.air)return s.airtime-s.air<.36?show('fire',.75,'飞出跳台 · 现在松手'):show('land',.9,alpineMode?'双板平行，准备落地':'方向回中，准备落地');
return show('hold',s.charging/.6*.5,s.charging?'按住别松，等雪板飞出台沿':'按住蓄力，滑上跳台')
}
if(s.stop||!g.part)return show('start',s.stop?0:s.d/2,
g.part||alpineMode?'':touchUI?'上推摇杆，开始滑行':'按住 W 键，开始滑行');
if(g.part===3)return show('brake',1-s.speed/7.5);
const dir=g.side?-g.side:s.arcSide||-1;
const id=g.side?dir<0?'switchL':'switchR':dir<0?'left':'right';
return show(id,s.arcSide===dir?s.arcLen/4.4:0)
}
if((school&&lesson===lessons.length-1||p?.index===1)&&(s.boost||s.boostEnd!=null))
return show('glide',1-s.boost/s.boostTotal,s.boost?'冲刺中　'+Math.round(s.speed*3.6)+' km/h':'冲刺完成，保持滑行');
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
const charge=()=>s.energy>=100?show('boost',1):show('charge',s.energy/100,(touchUI&&!save.manualEdge?'横推蓄能  ':'按住蓄能  ')+s.energy+' / 100');
const turn=(id,ready)=>{
if(!s.charging)return show(id);
const amount=abs(s.spin)*360,down=id==='flip',target=p.index===8?spinTarget*360:360;
if(touchUI&&!down&&s.old.invert)return show(id,0,'手指回到和起点一样高');
if(touchUI&&!down&&ready&&p.index===8)return show(id,s.charging/.6,target+'° 已选 · 离台再松');
if(!ready)return show(id,0,down?(touchUI?'向下拖过半个键，别松手':'保持空格，加按 O'):
(touchUI?(amount>target?'往回收一点':'继续横拖')+'  '+amount+'° / '+target+'°':'同时按住，转到 '+target+'°'));
return show(id,s.charging/.6,(down?'后空翻':target+'°')+' · '+(p.index===5?'蓄满再松':Math.round(s.speed*3.6)+' km/h · 离台再松'))
};
const jump=()=>s.air?show('land'):s.charging>=.599?show('fire',1):show('hold',s.charging/.6);
if(school){
switch(lesson-firstMoves.length){
case 0:return s.autoTurn?show('waitButter',s.pivotT/s.pivotGoal):show('butter');
case 1:return jump();
case 2:return charge();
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
if(s.charging>=.599&&abs(s.spin)===1&&!s.old.invert)return show('fire',1,touchUI?'松开跳键，转体起跳':'松开空格和 C 起跳');
return turn('spin',abs(s.spin)===1);
case 6:return p.neutral?show(p.neutral<0?'right':'left',abs(s.edge)/.57):p.skid?show('center',1-abs(s.slip)/.4):show('skidL',abs(s.slip)/.33);
case 7:return show('camera',0,touchUI?'点右上角相机切换视角':'按一下切换视角');
case 10:case 11:{
const roll=p.index===10,count=s.rhythm===p.index-9?s.beats:0;
const side=count?-s.beatSide:-1;
const id=(roll?'roll':'brush')+(side>0?'R':count===2?'Back':'L');
const text=roll?(touchUI?(abs(s.drive)>.78?'收小到半杆':'轻推半杆'):'按住 Shift 和 X'):(touchUI&&!save.manualEdge?'斜后搓雪':'松刃搓雪');
return show(id,count/3,(s.rhythm&&s.beats&&!count?(roll?(touchUI?'少搓雪，横推半杆':'按住 Shift 和 X'):(touchUI&&!save.manualEdge?'斜后带板尾':'松刃搓雪')):text)+'  '+count+' / 3')
}
case 8:case 9:{
const ramp=features.find(f=>f.kind==='jump');
if(s.air){
const elapsed=s.airtime-s.air;
if(elapsed<.30&&s.takeoff>.05){
if(p.index===8&&!s.spinLock)return show('kicker',0,touchUI?'马上横拖补转':'立即按组合键补转');
if(p.index===9&&!s.somersault)return show('flip',0,touchUI?'向下拖，完成后空翻':'马上按 O 后空翻')
}
return show('releaseJump',1-s.air/s.airtime,s.old.jump?'已飞出 · 现在松手！':'方向回中 · 滞空 '+s.airtime.toFixed(2)+' 秒')
}
if(!ramp||s.d>ramp.d)return show('retry');
const gap=ramp.d-s.d;
if(gap>22&&!s.charging)return show('aim',1-gap/ramp.d);
const flip=p.index===9;
return turn(flip?'flip':'kicker',flip?s.old.invert>0:abs(s.spin)===spinTarget)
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
if(coach.origin==='ready'||coach.live||dedicatedDrill(index)||['adventure','clinic','school'].includes(coach.saved?.matchType??matchType)){
coach.saved??={mapID,course,TOTAL,starts,SECTIONS,gates,features,matchType,courseStyle,bigLesson};
matchType=rampDrill(index)?'clinic':'free';bigLesson=bigDrill(index);setTrack(1);rebuild()
}else restoreLessonTrack();
const d=drills[index];
coach.index=index;coach.angle=0;coach.time=0;coach.step=-1;coach.clip=demoClip(index,coach.touch&&!save.swap);
clearParticles();coach.dirty=true;
ui('coachNumber',String(index+1).padStart(2,'0')+' / '+String(drills.length).padStart(2,'0'));ui('coachTitle',index===8?'跳台':drillName(index));
vis('spinPick',index===8);vis('coachNumber',index!==8);
all('#spinPick button',(b,j)=>b.setAttribute('aria-pressed',String(spinTurns[j+1]===spinTarget)));
vis('airHelp',[4,5,8,9].includes(index));
ui('coachAction',coach.live&&sameDrill(state,index)?'接着练':coach.live||coach.origin==='ready'?'跟着练':'继续滑行');
for(const [i,b] of Array.from($('coachTabs').children).entries()){b.setAttribute('aria-pressed',String(i===index));b.lastChild.textContent=drillTab(i)}
setGuideDevice(coach.touch);
setDemoPlaying(!matchMedia('(prefers-reduced-motion: reduce)').matches);
if(!coach.playing)coach.time=d.steps[1][0]*.72
}
const isRelease=id=>['release','center','letGo','pop','fire','ungrab','releaseJump','aim'].includes(id);
const keycaps=buttons=>buttons.map(k=>'<kbd>'+k+'</kbd>').join('<em>+</em>');
function edgeHelp(){return save.manualEdge?'按住刃刻滑 · 松刃搓雪 · 上滑接冲刺':'横推刻滑 · 回中松刃 · 斜后搓雪'}
function showHands(touch){
document.body.classList.toggle('arcStick',!save.manualEdge);
vis('edge',save.manualEdge);
$('arcSide').setAttribute('aria-pressed',String(!save.manualEdge));
$('arcKey').setAttribute('aria-pressed',String(save.manualEdge));
ui('arcTip',edgeHelp());
document.body.classList.toggle('touch',touch);
vis('touch',touch);vis('charge',mode!=='help'||touch)
}
const handTargets={'刃':'edge','花式':'butter','冲':'charge','跳':'jump','相机':'view','摇杆':'pad','↑':'pad','↓':'pad','←':'pad','→':'pad','↙':'pad','↘':'pad'};
function pointHands(cue){
const id=cue?.id||'',signature=mode+id+save.manualEdge+save.swap+spinTarget;
if(coach.pointing===signature)return;
coach.pointing=signature;
$('pad').classList.toggle('halfRoll',id.startsWith('roll'));
for(const el of document.querySelectorAll('[data-gesture]'))delete el.dataset.gesture;
if(!cue||id==='follow'||id==='waitButter')return;
for(const b of cue.buttons){
const key=handTargets[b];
const el=$(key==='view'&&mode==='help'?'coachCam':key);
el.dataset.gesture=isRelease(id)?'松':key==='pad'?b:id==='spin'||id==='kicker'?'':id==='pivot'?'→':id==='nose'?'↑':id==='flip'||id==='tail'?'↓':''
}
}
function setGuideDevice(touch){
if((coach.index===5||coach.index===8)&&coach.touch!==touch)coach.clip=demoClip(coach.index,touch&&!save.swap);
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
coach.live=mode==='run'&&state.practiceIndex!=null;
if(coach.live){parkDrill(state);if(state.practiceTurns)spinTarget=state.practiceTurns}
else if(mode==='run')clearHeldTricks();
let index=coach.index;
if(mode!=='ready')index=matchType==='school'?([2,0,0,2,8,3,4,1][lesson]??0):state.practiceIndex??index;
clearKeys();hideOpponents();mode='help';heads();
const back=coach.live||coach.origin==='ready'?'返回大厅':coach.origin==='pause'?'返回暂停':'返回滑行';
$('coachBack').lastChild.textContent=back;
showChapter(index);$('coachTitle').focus({preventScroll:true})
}
function leaveGuide(practice=false){
const origin=coach.origin;
const freshRun=practice&&(origin==='ready'||coach.live&&!sameDrill(state,coach.index));
if(freshRun)coach.saved=null;else restoreLessonTrack();
mode=origin;coach.clip=[];clearParticles();clearKeys();drawNow=true;prior=performance.now();
followers.forEach((op,i)=>op.root.visible=coach.opponents[i]);
if(practice&&(origin==='ready'||coach.live)){
touchUI=coach.touch;
if(freshRun){
if(coach.live)rideStats.leave();
setMap(1);play(false,false,coach.index);return
}
}
if(state.practiceTurns)spinTarget=state.practiceTurns;
if(practice&&origin==='pause'){resume();return}
heads();
if(coach.focus?.isConnected)coach.focus.focus({preventScroll:true})
}
function advanceDrill(){
const i=state.practiceIndex;
openGuide();
if(i===8&&state.practiceTurns<3){spinTarget=nextSpin(state.practiceTurns);showChapter(i)}
else nextDrill(1)
}
function nextDrill(delta){showChapter((coach.index+drills.length+delta)%drills.length)}
function guideKey(e){
if(e.metaKey||e.ctrlKey||e.altKey||$('coachLibrary').open||$('flightCard').open)return;
if(e.code.startsWith('Shift'))coach.shift=e.code;
if(e.target===$('coachSeek')&&e.code.startsWith('Arrow'))return;
if(e.code==='Enter'&&e.target.tagName==='BUTTON')return;
const keys=drills[coach.index].steps.flatMap(([,id])=>describeCue(id,false,coach.index).buttons);
const jump=e.code==='Space'&&keys.includes('空格')&&!e.target.closest('.coachTimeline');
const move=e.code.startsWith('Key')&&(keys.includes(e.code.slice(3))||coach.index===3&&['KeyK','KeyL','KeyB'].includes(e.code));
if(!e.repeat&&(coach.origin==='ready'||coach.live)&&(jump||move||coach.index===1&&e.code.startsWith('Shift'))){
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
$('spinPick').innerHTML=spinTurns.slice(1).map(n=>'<button>'+n*360+'°</button>').join('');
$('jump').insertAdjacentHTML('beforeend','<i id="turnTrack" hidden><i></i></i>');
$('touch').insertAdjacentHTML('beforeend','<div id="turnCard" hidden><b id="turnMsg"></b><div>'+spinTurns.slice(1).map(n=>'<i>'+n*360+'°</i>').join('')+'</div></div>');
$('watchMove').onclick=openGuide;$('repeatMove').onclick=restartRun;
$('drillGo').onclick=()=>state.drillMiss?restartRun():advanceDrill();
all('#spinPick button',(b,j)=>b.onclick=()=>{spinTarget=spinTurns[j+1];showChapter(8)});
const card=$('flightCard');
$('airHelp').onclick=()=>{
coach.wasPlaying=coach.playing;setDemoPlaying(false);
card.firstElementChild.innerHTML=flightTips(coach.touch).map(([head,line])=>'<p><b>'+head+'</b>'+line+'</p>').join('');
card.showModal()
};
card.onclose=()=>setDemoPlaying(coach.wasPlaying);
$('airClose').onclick=()=>card.close();
const menu=$('coachLibrary');
$('coachTabs').innerHTML=drills.map((d,i)=>'<button><svg aria-hidden="true" viewBox="0 0 32 32"><path d="'+d.icon+'"/></svg>'+drillTab(i)+'</button>').join('');
Array.from($('coachTabs').children).forEach((b,i)=>b.onclick=()=>{menu.close();showChapter(i)});
$('coachList').onclick=()=>{menu.showModal();$('coachTabs').children[coach.index].focus()};
$('coachClose').onclick=()=>menu.close();
$('coachPrev').onclick=()=>nextDrill(-1);$('coachNext').onclick=()=>nextDrill(1);
$('coachBack').onclick=()=>{leaveGuide();if(coach.live)leaveRun('home')};$('coachPractice').onclick=()=>leaveGuide(true);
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
if(mode==='help'&&(coach.origin==='ready'||coach.live)&&coach.touch&&e.button===0&&e.target.closest('#pad,.action,#charge'))leaveGuide(true)
},true)
}
function guideReadout(s,index){
const deg=n=>Math.round(Math.abs(n))+'°';
switch(index){
case 0:
if(alpineMode)return [deg(s.edge*63),abs(s.edge)<.05?'双板回平':s.edge<0?'右外板承重':'左外板承重'];
return s.burst?['回弹','出弯加速']:[deg(s.edge*63),'立刃角度'];
case 1:return s.boosts?[Math.round(s.speed*3.6)+' km/h',s.boost?'冲刺中':'滑出速度']:[s.energy+' / 100','冲刺能量'];
case 2:return [Math.round(s.speed*3.6),'KM/H'];
case 3:return [deg(s.yawSpin/rad),drillName(3)];
case 4:return s.t<1.4?[Math.round(s.charging/.6*100)+'%','起跳蓄力']:[s.loft.toFixed(2)+' m','腾空高度'];
case 5:return [deg(s.yawSpin/rad),'空中转体'];
case 6:return [deg(s.slip/rad),'横滑角度'];
case 10:case 11:return [s.beats+' / 3',index===10?'滚刃':'搓雪短弯'];
case 8:return [deg(s.yawSpin/rad),s.airtime?'滞空 '+s.airtime.toFixed(2)+' 秒':Math.round(s.speed*3.6)+' km/h'];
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
const cruising=index===1&&s.boosts&&time>2.25;
if(part!==coach.step||coach.cruising!==cruising){
coach.step=part;coach.cruising=cruising;
const cue=describeCue(cruising?'glide':d.steps[part][1],coach.touch,index);
pointHands(coach.touch?cue:null);
$('coachChord').innerHTML=keycaps(cue.buttons);
$('coachChord').classList.toggle('lift',isRelease(cue.id));
ui('coachHint',cruising?'稳住方向':isRelease(cue.id)?'松开':cue.id==='follow'?'跟随视角':['camera','againCam','boost'].includes(cue.id)?'轻按':'按住');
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
const distance=(wideShot?6.4:rampDrill(index)?5.75:index===7?3.9:index===4||index===5?4.05:3.84)*(tall?2:Math.max(1,1.65/cam.aspect));
const heading=angle===2?-.8:wideShot||index===7?s.yaw*.48:((index===0?-.5:index===3?.88:.62)*leadSign+s.yaw*.65);
const floor=heightAt(s.d),dy=floor-slopeAt(s.d)*distance*Math.cos(heading);
cam.position.set(s.x-Math.sin(heading)*distance,dy+(lowShot?.72:wideShot?2.55:rampDrill(index)?1.7:1.11)+s.loft*.46,-s.d+Math.cos(heading)*distance);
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
const key=k=>+pressed.has(k),strtime=t=>{
const cs=Math.round(t*100+1e-8);
if(cs<360000)return String(Math.floor(cs/6000)).padStart(2,'0')+':'+((cs%6000)/100).toFixed(2).padStart(5,'0');
const h=Math.floor(cs/360000),days=Math.floor(h/24);
return (days?days+' 天 ':'')+[h%24,Math.floor(cs/6000)%60,Math.floor(cs/100)%60].map(n=>String(n).padStart(2,'0')).join(':')
};
const ui=(id,text)=>{let el=$(id);if(el.textContent!==String(text))el.textContent=text};
const vis=(id,show)=>{if($(id).hidden===!!show)$(id).hidden=!show};
$('run').insertAdjacentHTML('beforeend','<button id="roadStop" type="button" hidden><canvas id="roadSign" width="408" height="126"></canvas></button>');
document.body.insertAdjacentHTML('beforeend',`<div id="visitScene" tabindex="-1" role="dialog" aria-modal="true" hidden>
<canvas id="visitPlate" aria-hidden="true"></canvas><div id="visitTargets"></div>
</div>`);
let roadOffer='',lastRoadInk='';
function promptVisit(s){
const p=waysidePrompt(s),el=$('roadStop');
vis('roadStop',!!p);roadOffer=p?.[0]||'';
if(!p)return '';
const id=p.join('|')+touchUI;
if(lastRoadInk!==id){
const canvas=$('roadSign'),c=canvas.getContext('2d');
c.setTransform(2,0,0,2,0,0);c.clearRect(0,0,204,63);paintRoadSign(c,p,touchUI);
el.setAttribute('aria-label',p[1]+' '+p[2]+(p[3]>0?' '+p[3]+' 米':'')+(touchUI?'':'，回车键'));
lastRoadInk=id
}
return roadDirection(p)
}
function roadTap(){
if(mode!=='run'||!roadOffer||!visitAction(state,roadOffer))return;
if(state.visit)openVisit();
else{clearKeys();state.charging=0;promptVisit(state)}
}
$('roadStop').onclick=roadTap;
function openVisit(){
if(!state.visit)return;
flushSnow();previous='run';clearKeys();clearHeldTricks();
mode='pause';acc=0;drawNow=true;heads();drawVisitPanel()
}
function visitSelect(key){
if(mode!=='pause'||!state.visit)return;
const action=visitChoice(state,key);
if(action==='ride'){resume();return}
if(action==='home'){leaveRun('home');return}
if(action==='fresh'){rideStats.leave();startAdventure({fresh:true,fromSolo:state.fromSolo});return}
drawNow=true;drawVisitPanel()
}
function drawVisitPanel(){
const el=$('visitScene'),cv=$('visitPlate'),w=innerWidth,h=innerHeight,r=Math.min(devicePixelRatio||1,2);
cv.width=Math.round(w*r);cv.height=Math.round(h*r);
const g=cv.getContext('2d');g.scale(r,r);
const safe=getComputedStyle(el),controls=$('visitTargets'),focus=document.activeElement?.id;
controls.replaceChildren();
const details=visitDetails(state);
el.setAttribute('aria-label',[details.title,details.line,details.goal,details.route,details.prize].filter(Boolean).join('，'));
paintVisitMenu(g,state,w,h,{left:Math.max(12,parseFloat(safe.paddingLeft)),top:Math.max(9,parseFloat(safe.paddingTop)),bottom:Math.max(11,parseFloat(safe.paddingBottom))},(key,label,x,y,width,height)=>{
const btn=document.createElement('button');
btn.type='button';btn.id='visit-'+key;btn.setAttribute('aria-label',label);
btn.style.cssText='left:'+x+'px;top:'+y+'px;width:'+width+'px;height:'+height+'px';
btn.onclick=()=>visitSelect(key);controls.append(btn)
});
if(focus?.startsWith('visit-')&&$(focus))$(focus).focus({preventScroll:true});
else el.focus({preventScroll:true})
}
function visitKeys(e){
if(e.metaKey||e.ctrlKey||e.altKey)return;
const k=e.code,v=state.visit;
if(k==='Tab'){
e.preventDefault();const a=[...$('visitTargets').children],i=a.indexOf(document.activeElement);
a[i<0?0:(i+a.length+(e.shiftKey?-1:1))%a.length]?.focus();return
}
if((k==='Enter'||k==='Space')&&$('visitTargets').contains(e.target)&&!e.repeat)return;
e.preventDefault();if(e.repeat)return;
if(k==='Escape'||k==='KeyP')visitSelect(v.kind==='talk'?'skip':v.returning?'save':'depart');
if(k==='Enter')visitSelect(v.kind==='talk'?'accept':v.kind==='door'?'enter':'depart');
if(k==='ArrowLeft'||k==='ArrowRight')visitSelect(k==='ArrowLeft'?'person0':'person1')
}
let tapBalance=null,trickTap=0;
const pressKeys=new Map();
function clearKeys(){
rushTap=false;trickTap=0;pressed.clear();hands.clear();pressKeys.clear();tapBalance=popTap=null;holdSpin=null
}
function steerThumb(u,k,s){
steerPad(u,k,save.manualEdge?null:s.t);
if(save.manualEdge)return;
const side=sg(u.x),a=abs(u.x);
k.skid=k.y>(k.skid?.25:.36+.07*a);
k.side=!k.braking&&!k.skid&&a>(k.side===side?.135:.265)?side:0;
if(s.air&&!s.glide){
if(k.approachX && (u.x*k.approachX<=0||a<.12||abs(u.x-k.approachX)>.25))k.approachX=0;
if(k.approachX)u.x=0;
}else k.approachX=a>.14?u.x:0;
if(k.side&&!s.air&&!s.foot&&!s.onBox&&!s.delay&&!s.impact&&!s.fall&&!s.blocked&&!s.stop&&!s.autoTurn)u.edge=true
}
const spinStops=[.22,.73,1.19,1.62,2.28],spinTurns=[0,.5,1,1.5,2,3];
function turnPath(s,k,i,demo){
if((i!==8&&i!==5)||s.drillMiss||s.drillWon!=null||s.fall)return;
const ramp=i===8,goal=ramp?spinTarget:1;
const j=spinTurns.indexOf(goal),a=spinStops[j-1],reach=(a+(spinStops[j]??a+.42))*.5;
const direction=k&&abs(k.x)>.1?sg(k.x):save.swap?1:-1;
const age=s.airtime-s.air,off=s.air>0;
if(off&&(!ramp||!s.spinLock||(!demo&&!k)||demo&&age>.8))return;
if(!off&&(ramp&&(s.airs||!s.charging&&s.d<14&&!demo)||!ramp&&s.airs&&!s.charging))return;
const t=s.t-(ramp?1.15:0);
const dist=demo?reach*smooth(0,ramp?.64:.36,t):k?abs(k.x):0;
const picked=off?spinTurns.indexOf(abs(s.spin)):demo?spinStops.filter(v=>dist>=v).length:k?.notch||0;
const ready=picked===j&&!k?.flip;
const release=off||(!ramp&&ready&&s.charging>=.599);
const msg=release?'现在松手！':k?.flip?'保持水平横拖':ready?(ramp?'停在这里 · 别松手':'停住 · 等蓄满'):
picked>j?'拖过了 · 往回收':(direction<0?'← ':'→ ')+(picked?'继续横拖':'按住跳，拖到黄圈');
return {reach,direction,dist,picked,ready,release,msg,j}
}
function aimJump(k){
const a=abs(k.x);
let i=k.notch||0;
while(i<5&&a>=spinStops[i])i++;
while(i&&a<spinStops[i-1]-.07)i--;
k.notch=i;k.spin=spinTurns[i]*sg(k.x);
k.flip=abs(k.y)>(k.flip?.55:.68)?sg(k.y):0
}
let popTap=null;
function releaseJump(k){
if(state.air||state.fall||state.stop||state.blocked||state.jumpLatch||state.impact||state.onBox||state.delay||state.speed<=1.7)return;
popTap=k
}
function readJump(u,s){
if(!popTap)return;
if(u.jump||u.load||u.y>=.6||s.fall||s.air||s.stop||s.blocked||s.impact||s.jumpLatch||s.onBox||s.delay||s.speed<=1.7){
popTap=null;return
}
u.spin=popTap.spin;u.invert=popTap.flip;
u.jump=s.charging<.15||s.spin!==u.spin
}
function edgeCaption(s){
const label=alpineMode?(s.edge<0?'右外板 ':'左外板 '):(s.edge*leadSign*(s.stance%2?-1:1)<0?'前刃 ':'后刃 ');
return label+Math.round(abs(s.edge)*63)+'°'
}
function ridingCue(s,u){
if(s.air||s.foot||s.charging||s.fall||s.impact||s.onBox||s.stop||s.glide)return '';
if(u.y>=.6)return alpineMode&&skiWedge(s)>.5?'犁式制动':'刹停';
if(s.beats>=3&&s.t-s.beatAt<.79)return (s.rhythm===1?'滚刃':'搓雪小回转')+' ×'+s.beats;
if(u.edge&&abs(s.edge)>.12)return edgeCaption(s);
return !u.edge&&abs(s.slip)>.27?'搓雪':''
}
function jumpReadout(s,u){
if((s.bellGate||s.fieldActive)&&s.charging&&!s.air){
const cue=trailStories?.jumpCue(s);
if(cue)return cue
}
if(s.air){
if(s.takeoff>.05&&s.spinLock&&u.jump&&s.air>.4)return '已飞出 · 现在松手';
const miss=abs(s.angle);
if(miss>15)return (s.angle>0?'← 左修 ':'右修 → ')+Math.round(miss)+'°';
if(u.grab)return s.air<=.32?'松开抓板':s.grabTime>.23?'抓板完成':'抓板中';
if(s.air<.29)return '对准落点';
const target=Math.round(abs(s.yawSpin+s.rate*s.air-s.spinStart)/PI)*180;
return (s.somersault?flipName(s.somersault)+' ':'')+(target?target+'°':s.somersault?'':'按住花式抓板')
}
const spin=abs(u.spin),dir=u.spin<0?'←':'→';
const type=u.invert?flipName(u.invert):'';
const turn=spin?dir+spin*360+'°':'';
if(!type){
if(matchType==='adventure'&&boardCue(s)==='release')return '现在松手跳过';
const ramp=features.find(f=>f.kind==='jump'&&f.d>=s.d&&f.d-s.d<Math.max(22,s.speed*1.8)&&abs(f.x-s.x)<f.r);
if(ramp||s.lipLift||s.firstSlide?.lip)return (turn?turn+' · ':'')+(spin>1.5&&ramp?.height<=1.4?'小台最多 540°':'按住到飞出');
if(spin&&spin<=1)return turn+(s.charging>=.599?' · 现在松手':' · 蓄满再松')
}
if(type||turn)return type+turn+((type||spin>1.5)&&s.lipLift<=1.4?' · 大跳台':spin>1&&!s.lipLift?' · 跳台':'');
return s.charging>=.599?'蓄满 · 松手跳':'蓄力 '+Math.round(s.charging/.6*100)+'%'
}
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
function startStyle(k){
tapBalance=null;k.began=state.t;k.aerial=state.air>0
}
function steerStyle(k){
if(k.turn||k.dir||k.grab||state.fall)return;
const x=abs(k.x),y=abs(k.y);
if(Math.max(x,y)<.17)return;
if(x>y){
k.turn=sg(k.x);trickTap=k.turn
}else if(k.aerial||state.air)k.grab=true;
else Object.assign(k,beginBalance(k.y<0?1:-1))
}
function styleGrab(k){
return state.air>0&&!k.turn&&!k.dir&&(k.grab||k.aerial&&state.t-k.began>=.12)
}
function finishStyle(k){
if(k.dir){endBalance(k);return}
if(k.turn||k.grab||mode!=='run'||state.fall||!!state.air!==k.aerial)return;
if(state.t-k.began<(k.aerial?.12:.42))trickTap=sg([...hands.values()].find(h=>h.id==='pad')?.x||1)
}
function styleLabel(s,held){
const turn=held?.turn||s.autoTurn;
if(turn)return turn<0?'左转':'右转';
if(s.air)return '抓板';
const foot=held?.dir||s.foot;
return foot>0?'板头':foot<0?'板尾':'花式'
}
function trickCap(held,demo,jump){
let x=0,y=0;
if(held){x=held.x;y=held.y}
else if(demo){
if(jump&&demo.jump){x=demo.spin;y=demo.invert}
if(!jump&&demo.load){x=demo.x;y=x?0:-demo.load}
}
const reach=.4/Math.max(jump?.74:.43,Math.hypot(x,y));
return {x:x*reach,y:y*reach}
}
function jumpLabel(s,down,cue){
if(cue==='release')return '松手';
if(!s.air&&(down||cue==='hold'))return s.charging>=.599?'蓄满':'蓄力';
return '跳'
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
if(k.id==='pad')steerThumb(u,k,state);
if(k.id==='edge')u.edge=!(rushTap&&k.boostSent&&state.releaseTime>0);
if(k.id==='butter'){
if(styleGrab(k))u.grab=true;
else if(k.dir&&!k.warning){u.load=k.dir*.72;if(abs(k.x)>.42)swipe=sg(k.x)}
}
if(k.id==='jump'){u.jump=true;u.spin=k.spin||0;u.invert=k.flip||0}
}
if(swipe&&!u.x)u.x=swipe;
if(tapBalance){
if(state.t>=tapBalance.until||u.load||u.jump||u.boost||pressUnavailable(state,u))tapBalance=null;
else{u.load=tapBalance.dir*.72;u.balanceOnly=true}
}
readJump(u,state);
if(u.jump||u.load||u.trick||u.grab||u.y>=.6)u.edge=false;
return u;
}
function finger(e){
let id=e.currentTarget.id;if(mode!=='run'||e.button>0)return;
e.preventDefault();if([...hands.values()].some(k=>k.id===id))return;
if(id==='edge')tapBalance=null;
const b=e.currentTarget.getBoundingClientRect();
const r=b.width*(id==='pad'?.38:id==='jump'?(save.manualEdge?.655:.553):id==='butter'?.76:.85);
let k={id,x0:id==='pad'?b.x+b.width/2:e.clientX,y0:id==='pad'?b.y+b.height/2:e.clientY,r,x:0,y:0};
if(id==='jump')k.start=(k.x0-b.x)/b.width-.5;
if(id==='butter')startStyle(k);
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
if(k.id==='jump')aimJump(k);
if(k.id==='butter')steerStyle(k)
}
function release(e){
if(e.type==='lostpointercapture'&&e.target!==e.currentTarget)return;
let k=hands.get(e.pointerId);if(!k)return;
if(e.type==='pointercancel'||e.type==='lostpointercapture'){
if(k.id==='jump'){state.charging=0;popTap=null}
if(k.id==='butter'){tapBalance=null;if(k.turn)trickTap=0;state.foot=0;state.plant=0;state.pivot=0;state.flipHold=false}
}else{
drag(e);
if(k.id==='jump')releaseJump(k);
if(k.id==='butter')finishStyle(k)
}
hands.delete(e.pointerId)
}
for(let id of ['pad','edge','jump','butter']){let e=$(id);e.onpointerdown=finger;e.onpointermove=drag;e.onpointerup=release;e.onpointercancel=release;e.onlostpointercapture=release;e.oncontextmenu=()=>false}
function balanceDown(code){pressKeys.set(code,beginBalance(code==='KeyV'?1:-1))}
function balanceUp(code){const k=pressKeys.get(code);if(k){pressKeys.delete(code);endBalance(k)}pressed.delete(code)}
function heads(){
vis('visitScene',mode==='pause'&&!!state.visit);
if(mode!=='run'||matchType!=='adventure'){roadOffer='';vis('roadStop',false)}
document.body.classList.toggle('hunting',mode==='run'&&matchType==='adventure');vis('netNames',mode==='run'&&isRace());
const ready=mode==='ready',preview=mode==='help';
document.body.classList.toggle('practicing',mode==='run'&&state.practiceIndex!=null);
vis('drillGo',false);
const first=mode==='run'&&!!state.firstSlide;
document.body.classList.toggle('firstRide',first);document.body.classList.toggle('firstJump',first&&!!state.firstSlide.lip);vis('skipFirst',first);
if(ready)touchUI=smallDevice||innerWidth<=670;
document.body.classList.toggle('teaching',preview);
document.body.classList.remove('coaching');
pointHands(null);vis('coachLive',false);showHands(preview?coach.touch:touchUI);
if(ready)useHD();
vis('hub',ready&&screenMode==='home');vis('boutique',ready&&screenMode==='shop');vis('fitting',ready&&screenMode==='fit');
vis('prefs',ready&&screenMode!=='fit');vis('phone',ready&&canScan());vis('run',mode==='run'||preview);vis('race',mode==='run');vis('veil',mode==='pause'&&!state.visit);vis('academy',mode==='help');
vis('finishScreen',mode==='finish'||mode==='netwait');
vis('lastHit',mode==='lastHit');
document.body.classList.toggle('racing',mode==='run'&&isRace());vis('help',!(online()&&mode==='run'));vis('pause',mode==='run');$('pause').setAttribute('aria-label',online()?'退出比赛':'暂停');vis('view',mode==='run');vis('hud',mode==='run'||preview||(ready&&screenMode!=='shop'));syncAudio();
}
let clip=[],clipHead=0,replayMode='pause',cursor=0,rolling=false,repaint=false,reviewRate=1;
const clipCapacity=Math.round(20/DT)+1;
const poseKeys='t d x yaw yawSpin slip edge skiArc drive speed jolt boostFX grab loft lipLift rampPitch low danger railBalance switchF tuck turnLoad rollOver press pivot stumble angle landing'.split(' ');
const poseFlags='trailMemory starVisit foxVisit branch bellStage bellGate bellPaid fieldStage fieldActive fieldHits fieldPaid postFlight reunion week air airtime spinStart takeoff stance fall fallDir fallSide charging foot onBox impact heat yieldAt yieldSide powder ice warning tactic why somersault flipAt gap hunt retreat exitAt glide eagle freeze rockD rockDone stop wave onTrain visitor classOrigin classAt classPace rideLift releaseAt releaseX trainPass sightStage sightStart sight chime towing thermal foxSaved debris fracture monkey pbFlash shutter waveTime soundKey soundAt howlStage previousBest'.split(' ');
let focusReel=null,tailReel=null;
function pinHighlight(){
const shot=focusReel;
if(!shot||shot.frames)return;
shot.frames=Array.from({length:clip.length},(_,i)=>atPose(i));
for(const pose of shot.frames)pose.protectedAt=shot.at;
shot.terrain=features.slice()
}
function keepHighlight(s){
if(s.starAt!==focusReel?.at){
focusReel={at:s.starAt,d:s.d,title:s.starName,shot:s.starShot,until:s.starAt+(s.starShot==='jump'?11:8)}
}
if(s.finished||clip.length===clipCapacity&&s.t+DT*.5>=focusReel.until)pinHighlight()
}
function preferHighlight(){
const n=focusReel?.frames?.length;
return !!focusReel&&(!n||(n-1)*DT>=15||n>=clip.length)
}
function chooseHighlight(enabled){
if(enabled&&!tailReel&&focusReel){
pinHighlight();
tailReel={clip,head:clipHead,terrain:features};
clip=focusReel.frames;clipHead=0;features=focusReel.terrain;
}else if(!enabled&&tailReel){
clip=tailReel.clip;clipHead=tailReel.head;features=tailReel.terrain;tailReel=null
}else return;
cursor=0;rolling=true;reviewRate=1;clearParticles();rebuild()
}
function remember(s){
if(online())return;
if(s.rescueReady||s.firstSlide&&(!s.t||clip[(clipHead+clipCapacity-1)%clipCapacity]?.t===s.t))return;
if(!clip.length&&!s.rescueLedger)focusReel=tailReel=null;
if(focusReel&&clip[clipHead]?.protectedAt===focusReel.at)clip[clipHead]=null;
const f=clip[clipHead]??(clip[clipHead]={});
for(const k of poseKeys)f[k]=s[k];
for(const k of poseFlags)f[k]=s[k];
f.carryingMail=!!s.errand;
clipHead=(clipHead+1)%clipCapacity;
if(s.speed>7&&clipHead%30===0)scenicMoment(s);
if(s.starAt)keepHighlight(s)
}
const atPose=i=>clip[(clipHead+i)%clip.length];
function replayPose(pos){
const i=Math.floor(pos),a=atPose(i),b=atPose(Math.min(i+1,clip.length-1)),f=pos-i;
const s={...(f<.5?a:b)};
for(const k of poseKeys)s[k]=mix(a[k],b[k],f);
if(b.rollOver>a.rollOver)s.rollOver=a.rollOver;
if(a.air&&b.air)s.air=mix(a.air,b.air,f);
if(a.fall&&b.fall)s.fall=mix(a.fall,b.fall,f);
return s
}
function watch(){
if(!clip.length)return;
replayMode=mode;mode='review';hideOpponents();cursor=0;rolling=true;repaint=true;clearParticles();heads();vis('review',true);
const highlights=!!focusReel&&(replayMode==='finish'||!!focusReel.frames&&preferHighlight());
vis('bestMoment',highlights);vis('lastPart',highlights);vis('ordinaryReview',!highlights);
if(highlights)selectClip(preferHighlight());
ui('revStatus','');
vis('saveClip',!!(renderer.domElement?.captureStream&&globalThis.MediaRecorder));
prior=0;reviewRate=1;ui('reviewRate','1×');ui('playback','暂停');
}
function selectClip(star){
if(webVideo)return;
chooseHighlight(star);repaint=true;prior=0;
$('bestMoment').classList.toggle('current',star);$('lastPart').classList.toggle('current',!star);
ui('bestMoment','★ '+focusReel.title);ui('playback','暂停');ui('reviewRate','1×');syncAudio()
}
$('bestMoment').onclick=()=>selectClip(true);
$('lastPart').onclick=()=>selectClip(false);
function leaveReview(){
finishVideo(true);chooseHighlight(false);
vis('review',false);mode=replayMode;heads();drawNow=true;clearParticles()
}
$('live').onclick=leaveReview;$('reviewBtn').onclick=watch;
$('reviewRate').onclick=()=>{if(webVideo)return;reviewRate=reviewRate===.25?1:reviewRate/2;ui('reviewRate',reviewRate+'×')};
$('playback').onclick=()=>{if(webVideo)return;if(cursor>=clip.length-1){cursor=0;repaint=true;clearParticles()}rolling=!rolling;ui('playback',rolling?'暂停':'播放');syncAudio()};
$('rewind').onclick=()=>{if(webVideo)return;cursor=0;rolling=true;repaint=true;clearParticles();ui('playback','暂停');syncAudio()};
$('scrub').oninput=e=>{if(webVideo)return;cursor=+e.target.value/1000*(clip.length-1);rolling=false;repaint=true;ui('playback','播放');clearParticles();syncAudio()};
let webVideo=null;
function finishVideo(cancel){
const r=webVideo;if(!r)return;
r.cancel=r.cancel||cancel;
if(r.stopping)return;
r.stopping=true;
if(r.recorder?.state==='recording'){try{r.recorder.stop()}catch{r.error=true;r.release()}}
else r.release()
}
$('saveClip').onclick=()=>{
if(webVideo){finishVideo(true);return}
if((clip.length-1)*DT<1){ui('revStatus','片段不足 1 秒');return}
const r=webVideo={pieces:[],label:tailReel?focusReel.title:'动作回看'};
r.release=()=>{
if(r.released)return;
r.released=true;clearTimeout(r.deadline);
if(r.dest){
audio.output.disconnect(r.dest);
for(const track of r.dest.stream.getTracks())track.stop()
}
for(const track of r.stream?.getTracks()||[])track.stop();
if(webVideo!==r)return;
webVideo=null;ui('saveClip','保存视频');$('review').classList.remove('recording');
ui('revStatus',r.error?'录制未完成':r.cancel?'已取消':'已生成 · 查看浏览器下载')
};
try{
const fmt=['video/mp4;codecs=avc1.42E01E,mp4a.40.2','video/mp4','video/webm;codecs=vp8,opus','video/webm'].find(t=>MediaRecorder.isTypeSupported(t));
r.stream=renderer.domElement.captureStream(30);
if(save.audio&&audio?.output&&audio.c.createMediaStreamDestination){
r.dest=audio.c.createMediaStreamDestination();audio.output.connect(r.dest);
r.stream.addTrack(r.dest.stream.getAudioTracks()[0])
}
const rec=r.recorder=new MediaRecorder(r.stream,{...(fmt?{mimeType:fmt}:{}),videoBitsPerSecond:6000000});
rec.ondataavailable=e=>{if(e.data.size)r.pieces.push(e.data)};
rec.onerror=()=>{r.error=true;finishVideo(true)};
rec.onstop=()=>{
if(!r.cancel&&!r.error&&r.pieces.length){
const type=rec.mimeType||fmt||'video/webm',link=document.createElement('a');
link.download='白弧-'+r.label+'-'+Date.now()+(type.includes('mp4')?'.mp4':'.webm');
link.href=URL.createObjectURL(new Blob(r.pieces,{type}));link.click();
setTimeout(()=>URL.revokeObjectURL(link.href),30000)
}else if(!r.cancel)r.error=true;
r.release()
};
reviewRate=1;cursor=0;rolling=repaint=true;prior=0;clearParticles();syncAudio();
ui('saveClip','取消录制');ui('revStatus','录制中');ui('reviewRate','1×');ui('playback','暂停');
$('review').classList.add('recording');rec.start();
r.deadline=setTimeout(()=>{r.error=true;finishVideo(true)},45000)
}catch{r.error=true;r.release()}
};
function adaptQuality(dt){
if(save.detail!=='auto'||resolution<=.64)return;
slowTime=Math.max(0,slowTime+(dt>.029?dt:-dt*.72));
if(slowTime>1.12){slowTime=0;resolution=Math.max(.63,resolution-.125);resize()}
}
function drawReview(dt){
if(!rolling&&!repaint)return;
if(rolling&&!repaint&&!webVideo)adaptQuality(dt);
const last=clip.length-1,elapsed=rolling&&!repaint?dt*reviewRate:0;
cursor=Math.min(last,cursor+elapsed/DT);
const s=replayPose(cursor);
if(cursor>=last){rolling=false;ui('playback','播放');syncAudio()}else if(rolling)updateAudio(s);
$('scrub').value=1000*cursor/(last||1);
$('scrub').style.setProperty('--played',100*cursor/(last||1)+'%');
ui('revTime',(cursor*DT).toFixed(1)+' / '+(last*DT).toFixed(1)+' s');
if(webVideo)ui('revStatus','录制中 · '+Math.ceil((last-cursor)*DT)+' s');
if(!webVideo)ui('revStatus',s.fall?s.why:s.impact?'松刃回中 · 救回平衡':s.warning||s.tactic);
clockT+=elapsed;
cameraFollow(s,elapsed,'review',repaint);animatePlayer(s,repaint?.28:elapsed,false);snowFX(s,elapsed,false);
renderer.render(scene,cam);repaint=false;
if(webVideo&&cursor>=last)finishVideo(false)
}
function play(computer=false,introRace=false,drillIndex=null){
if(!online()&&!canRide(mapID))return;
flushSnow();
if(matchType==='race'&&computer!==true){menuSolo();return}
if(online()&&!multi.room)return;
if(waitForMoves(()=>play(computer,introRace,drillIndex)))return;
let stay=null;
if(matchType==='adventure'){
const choice=adventureChoice;
if(choice.resumeBreak&&!choice.weekly)stay=savedLodge();
choice.resumeBreak=false;
choice.week=choice.weekly?snowWeek():null;
choice.best=choice.weekly?weeklyResults(choice.week).best?.d||0:save.bestAdventure||0;
journeySeed=stay?stay.seed:choice.weekly?weekSeed(choice.week):Math.floor(Math.random()*4294967296);
setTrack(1);
journeyFlag=choice.best;
if(journeyFlag&&journeyFlag<=600)plantFlag();
if(!stay)rebuild();refreshCourseHUD()
}
practiceDrill=null;settled=null;runStartXP=save.xp;lesson=matchType==='school'?save.checkpoint:0;lessonEnd=0;lessonPhase=0;gatePenalty=0;ranking=1;rivals=[];hideOpponents();
if(matchType==='race')makeRivals(++raceHeat,introRace);vis('charge',true);vis('gateCue',isRace());vis('rushFX',false);
if(matchType==='school'&&features.length&&lesson!==4){setTrack(1);rebuild()}
clip=[];clipHead=0;initAudio();clearKeys();state=setupCourse();
if(matchType==='adventure'){
const {week,best}=adventureChoice;
Object.assign(state,{week,previousBest:best,fromSolo:!!adventureChoice.fromSolo});
if(stay){state=restoreBreak(stay,adventureChoice.fromSolo);rebuild(false,false,state.d)}
else trailStories?.begin(state,save.expedition);
ui('runBest',bestText(state))
}

if(matchType==='clinic'||(matchType==='free'&&drillIndex!=null)){
prepareDrill(state,drillIndex??(bigLesson?9:8));
}
if(matchType==='school')prepareSchool(state);
if(matchType==='race'){state.heat=raceHeat;state.introRace=introRace;state.splits=[]}
if(matchType!=='adventure')changeHorizon(sectorOf(mapID));
rideStats.start(state,matchType,mapID);
clearParticles();drawNow=true;mode='run';acc=0;prior=performance.now();lastGate=0;navTo('slope');if(stay)openVisit();else pulse(450,.18,.056)}
function leaveRun(target=runDestination(),id=mapID){
if(online())return;
rideStats.leave();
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
if(state.firstSlide&&lesson===firstMoves.length||state.advanced&&lesson===lessons.length){startAdventure();return}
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
$('skipFirst').onclick=()=>leaveRun('home');
$('sound').onclick=toggleAudio;$('pause').onclick=()=>overlay('pause');$('help').onclick=$('pauseGuide').onclick=openGuide;$('view').onclick=changeView;
$('continue').onclick=resume;$('back').onclick=()=>leaveRun();$('pauseHome').onclick=()=>leaveRun('home');
const keysValid='Space Enter KeyJ KeyK KeyL KeyI KeyO ShiftLeft ShiftRight KeyA KeyD KeyW KeyS ArrowUp ArrowDown ArrowLeft ArrowRight KeyE KeyQ KeyC KeyZ KeyV KeyB KeyX KeyF KeyG KeyP KeyM KeyH KeyR Escape Tab'.split(' ');
window.addEventListener('keydown',e=>{
let k=e.code;
if(!$('boot').hidden)return;
if(e.target===$('skipFirst')&&(k==='Space'||k==='Enter'))return;
if(k==='KeyM'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.target.matches?.('input:not([type="range"]),textarea,[contenteditable="true"]')){
e.preventDefault();if(!e.repeat)toggleAudio();return
}
if($('trailMap').open||$('journeyDesk').open)return;
if(online()&&!$('netExit').hidden){if(k==='Escape'||k==='KeyP')netQuit(false);return}
if(screenMode==='shop'&&mode==='ready'){shopKey(e);return}
if(screenMode==='fit'&&mode==='ready'){if(k==='Escape'&&identityReview)openStep(0);else if(k==='Escape'&&save.joined)$('cancelFit').click();else if(kitTab)rackKey(e);return}
if(panelOpen){if(k==='Escape')backPanel();else if(multi.view==='solo')soloKey(e);else if(multi.view==='rules'||multi.view==='soloRules')briefKey(e);return}
if(mode==='help'&&!guideKey(e))return;
if(mode==='pause'){if(state.visit)visitKeys(e);else pauseKeys(e);return}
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
e.preventDefault();if(!e.repeat)$('hubAdventure').click();return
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
if(mode==='run'&&k==='Enter'&&roadOffer){roadTap();return}
if(mode==='run'&&k==='Enter'&&!$('drillGo').hidden){$('drillGo').click();return}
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
document.addEventListener('visibilitychange',()=>{if(document.hidden&&webVideo)finishVideo(true);if(document.hidden)flushSnow();if(document.hidden&&mode==='run'){if(online())clearKeys();else overlay('pause')}});
host.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true;if(mode==='run')overlay('pause');$('boot').classList.remove('fade');vis('boot',true);bootInterrupted();syncAudio()});
host.addEventListener('webglcontextrestored',()=>{lost=false;bootRestored(launchDone);syncAudio();drawNow=true});
function coachHUD(s){
const cue=liveCoach(s),won=s.drillWon!=null;
const active=!!cue||won;
if(document.body.classList.contains('coaching')!==active)document.body.classList.toggle('coaching',active);
vis('coachLive',active);
pointHands(touchUI?cue:null);
if(!active)return;
vis('guideMeter',false);vis('hint',false);vis('call',false);
const box=$('coachLive');
if(matchType==='school'){
const moves=s.firstSlide?firstMoves:lessons;
const offset=s.advanced?firstMoves.length:0;
const stamp=s.lessonsWon&&s.t-lessonEnd<1?'✓ '+moves[lesson-1]+'　›　':s.firstSlide?'首滑　':s.advanced?'进阶练习　':'新手课　';
ui('liveTitle',stamp+(lesson+1-offset)+' / '+(moves.length-offset)+'　'+moves[lesson]);
if(s.firstSlide&&box.dataset.part!==String(lesson)){
box.dataset.part=lesson;document.body.classList.toggle('firstJump',!!s.firstSlide.lip)
}
}else{
const done=won||!!s.drillMiss,part=practicePart(s,cue);
ui('liveTitle',drillName(s.practiceIndex)+'　'+(won?'已掌握':s.drillMiss?'再试试':(s.drillHeld?'轮到你 ':'跟练 ')+(part+1)+' / 3'));
box.style.setProperty('--stage',part);
vis('drillGo',done);
if(done)ui('drillGo',s.drillMiss?'再练一次　›':nextGoal(s)+'　›')
}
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
ui('liveHint',won?drillResult(s):cue.label);
box.style.setProperty('--part',won?1:cue.progress)
}
function escapeCue(s){
if(s.rockD){
if(!s.stop)return '落石　'+Math.max(0,Math.ceil(s.rockD-s.d-9))+' m　'+(touchUI?'↓ 下拉刹停':'按住 S 刹停');
if(s.wave)return '落石通过中　'+s.wave.toFixed(1)+' s';
return '可以通行　'+(touchUI?'↑ 上推起滑':'按 W 起滑')
}
if(s.stop&&classPassing(s))return '双板教学队　·　等待队尾通过';
if(s.stop)return touchUI?'↑ 上推摇杆起滑':'按 W 起滑';
const crack=features.find(f=>f.kind==='lake'&&f.d>=s.d-7&&f.d<s.d+clamp(s.speed*2.8,36,74));
if(crack&&!s.air)return iceAdvice(s,touchUI);
const crossing=passCue(s,touchUI);if(crossing)return crossing;
const placeCue=sightCue(s,touchUI?'跳':'空格');
if(placeCue)return placeCue;
if(s.d>285&&s.d<304&&!s.towing)return '对准雪坡　·　自动起跳';
const bend=nextBend(s.d);
if(bend)return bendCue(s,bend,touchUI);
const guest=guestCue(s,touchUI);
if(guest)return guest;
const tale=taleCue(s,touchUI?'跳':'空格');if(tale)return tale;
if(s.d<23)return touchUI?'左右推杆　·　3 颗雪星蓄满冲刺':'A / D　·　3 颗雪星蓄满冲刺';
if(s.d<116&&s.sparks===3&&s.energy===100&&!boostBlock(s,s.old))return touchUI?'点「冲」加速':'按 J 冲刺';
if(s.d>=98&&s.d<116&&!s.boost)return '前三道弯门　·　漏门不扣心';
if(s.d>=451&&s.d<476)return '顺箭头转弯　·　漏门扣心';
const z=forkMetre(s.d),e=expedition(s.d);
const direction=forkCue(s,z);if(direction)return direction;
if(e&&(!s.eventMiss||s.eventLap!==e.lap)){
const {type,p}=e,button=touchUI?'跳':'空格';
if(type===2){
if(p<airKit.p)return kitCue(s,airKit,p);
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
$('huntLife').classList.toggle('healing',s.t-s.heartAt<1.3&&!s.fall);
const post=roadOffer==='talk'?'':postText(s);
bar.classList.toggle('posting',!!post);
ui('wildName',post|| (s.rescueReady?'救援成功':s.rescueUntil>s.t?'保护 '+Math.ceil(s.rescueUntil-s.t)+' s':s.rockD?(s.wave?'落石封路':'道路已开'):s.freeze?'冰封 '+s.freeze.toFixed(1)+' s':s.hunt?(s.hunt==='wolf'?'狼群追击 ':'雪崩来袭 ')+Math.ceil(s.gap)+' m':''));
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
const iceTip=iceAdvice(s,touchUI);
if(iceTip)return iceTip;
if(course.ridge&&s.d<TOTAL-80){
const width=Math.round(2*halfAt(s.d+24)),pitch=Math.round(Math.atan(-slopeAt(s.d+24))/rad);
const dx=centerAt(s.d+24)-s.x-24*Math.tan(s.yaw);
if(width<16||pitch>24)return (abs(dx)<3?'↑':dx<0?'↖':'↗')+'  '+(width<16?'窄道 '+width+' m':'陡坡 '+pitch+'°')+'　提前控速'
}
if(s.onBox)return '平衡　'+(s.railBalance>.34?'← 左修':s.railBalance<-.34?'右修 →':'◆　回中');
if(s.powder&&matchType!=='adventure')return '粉雪　·　走刃蓄能';
if(s.air&&s.takeoff>.05&&!s.spinLock&&s.airtime-s.air<.32)return touchUI?'点花式转体':'Q / E　空中转体';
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
if(f.kind==='ice')continue;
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
ui('edgeRead',s.fall?'失衡':s.air?'腾空':s.ice?'冰面':abs(s.edge)<.12?(s.stance%2?alpineMode?'倒滑':'反脚':alpineMode?'平行':'平板'):edgeCaption(s));ui('move',s.fall?'恢复中':s.beats>=3&&s.t-s.beatAt<.76?ridingCue(s,u)||s.tactic:s.tactic);
let danger=s.fall||s.impact||s.warning||s.delay||(s.air&&abs(s.angle)>35);
$('run').classList.toggle('quietGlide',!!(adventure&&quietSlope(s.d)&&!danger&&!s.stop&&!s.air));
vis('panic',danger&&(!s.air||s.impact||s.warning));vis('call',s.tipT>0&&!danger&&!s.air&&!(adventure&&(quietSlope(s.d)||s.rockD||s.rescueReady)));
if(danger){
const warning=adventure&&s.hazard==='flat'?(touchUI?'直板不稳 · 轻转或下拉刹车':'直板不稳 · 轻转或按 S 刹车'):s.warning;
ui('risk',s.fall?s.why:s.impact?'松刃回中 · 救回平衡':warning||(s.delay?'松刃回中':s.angle>0?'向左修角':'向右修角'));
ui('avoid',s.fall?s.rescue:s.impact?s.impactName:s.air?'落地偏差 '+Math.round(abs(s.angle))+'°':'');
$('riskbar').style.width=100*(s.fall?s.fall/1.38:s.impact?s.impact/HIT_WINDOW:s.delay?s.delay/.24:s.air?abs(s.angle)/90:s.danger)+'%';
}
if(s.tipT>0){ui('award',s.tip);ui('reason',s.tipDesc);$('call').style.opacity=clamp(s.tipT*4)}
let gauge=s.air||s.charging||s.foot;
vis('guideMeter',gauge&&!s.fall);if(gauge){
let width=s.air?abs(s.angle)/90:s.charging?s.charging/.6:s.flipHold?abs(s.pivot)/PI:clamp(s.pressT/.72);
ui('gText',(touchUI||s.bellGate||s.fieldActive)&&(s.air||s.charging)?jumpReadout(s,u):s.air&&s.somersault?s.airName+(s.spin?' · '+Math.round(abs(s.spin)*360)+'°':''):(s.charging&&u.invert?flipName(u.invert)+' · 大跳台':s.air&&s.takeoff>.05&&!s.spinLock&&s.airtime-s.air<.32?trailCue(s):s.air?(abs(s.angle)>15?(s.angle>0?'← 向左修角 ':'向右修角 → '):s.grab>.5?'松抓板 ':'落点稳定 ')+Math.round(abs(s.angle))+'°':s.charging?'蓄力 '+Math.round(width*100)+'%　'+Math.round(s.lipLift||abs(s.spin)>1?abs(s.spin)*360:abs(s.spin)*500*(.36+.6*s.charging))+'°':(s.foot>0?'板头':'板尾')+(s.flipHold?'压转 '+Math.round(width*180)+'°'+(s.half?(s.autoTurn?' · 接跳':' · 松手'):''):u.balanceOnly?'平衡':s.pressT<.30?' · 保持压板':' · 横推转体')));
$('gLength').style.width=(clamp(width/(s.flipHold?s.pivotGoal:1))*100)+'%';$('gLength').style.background=s.air&&abs(s.angle)>35?'#ffae72':'#80ffea'
}
let txt='';
if(!danger&&!gauge){
if(mapID===0&&startID===2&&s.t<6)txt=touchUI?'轻推方向杆，避免冰面满舵':'按住 X 再转弯，冰面别满舵';
else if(s.stop)txt=touchUI?'上推方向杆重新起滑':'按 W 重新起滑';
else if(s.t<6&&s.turns<1)txt=touchUI?(save.manualEdge?'按住「刃」，左右推杆连弯':'横推刻滑 · 回中松刃 · 斜后搓雪'):'按住 Shift，A / D 交替刻滑';
else if(s.t>7&&s.t<13&&!s.tricks)txt=touchUI?'花式左右滑转半圈，连点转一圈':'K / L 压转，连按两次转一圈';
else if(s.t>16&&s.t<21&&!s.airs)txt=touchUI?'「跳」蓄满后横拖，松手转体':'空格蓄满，按住 E 再松空格转 180°';
else if(s.t>24&&s.t<28)txt=touchUI?'点右上角相机切换视角':'Tab 切换镜头　·　H 查看操作';
}
const flowHint=raceHUD(s,danger,gauge,u);
if(flowHint&&(s.releaseTime>0||s.energy===100||isRace()))txt=flowHint;
const duel=isRace(),story=matchType==='career';vis('objective',duel||story||adventure);
const roadside=adventure?promptVisit(s):'';
if(adventure){
escapeHUD(s);txt=s.stop&&!s.rockD?(touchUI?'上推起滑':'按 W 起滑'):s.powder&&!gauge&&!danger?'粉雪　·　走刃蓄能':'';
if(!s.glide&&s.charging&&!s.air&&!u.spin&&!u.invert&&escapeCue(s))ui('gText',escapeCue(s))
}
if(duel){ui('objective',liveRaceText());drawPlaces();txt=flowHint}
if(story)ui('objective',objectives(s).map((a,i)=>a.done?'★ '+['旗门','换刃',challengeLabels[goalType(mapID)]][i]:i===2&&goalType(mapID)==='time'?'剩余 '+Math.max(0,Math.ceil(a.req-a.value))+'s':['门','换刃',challengeLabels[goalType(mapID)]][i]+' '+a.value+'/'+a.req).join('　'));
const cue=s.rescueReady?(touchUI?'↑ 上推摇杆起滑':'↑ 或 W 起滑')+'　·　保护 5 秒':trailCue(s);
const accent=adventure?!!cue&&!s.fall&&(!(danger||gauge)||!!s.rockD):!!cue&&!danger&&!gauge&&!practiceDrill&&!s.windReady&&!s.pumpTime&&!s.chaseWindow;
if(adventure&&s.rockD)vis('guideMeter',false);
$('hint').classList.toggle('routeAlert',accent);
const meter=$('arcLine');
vis('arcLine',!s.fall&&!gauge&&!!(s.releaseTime>0||abs(s.edge)>.18));
if(!meter.hidden){
meter.classList.toggle('release',s.releaseTime>0);
meter.style.setProperty('--arc',clamp(s.releaseTime>0?s.releaseTime/1.18:s.arcLen/4.4))
}
if(accent)txt=cue;
if(adventure&&!s.rockD&&(danger||quietSlope(s.d)&&!s.stop))txt='';
if(roadside&&!danger&&!gauge&&(!cue||s.parking))txt=roadside;
vis('hint',!!txt);if(txt)ui('hint',txt);
const chaseHint=s.chaseWindow>0&&!danger&&!gauge&&!(s.linkTime>0&&s.energy===100);
$('hint').classList.toggle('chasing',chaseHint);
if(chaseHint)$('hint').style.setProperty('--chase',100*s.chaseWindow/2.6+'%');
if(touchUI)drawHands(s,u);
if(s.practiceIndex!=null||matchType==='school')coachHUD(s)
}
function moveTrickCap(id,cap){
const el=$(id);
const position=cap.x||cap.y?'translate('+(cap.x*50/.56)+'%, '+(cap.y*50/.56)+'%)':'';
if(el.style.transform!==position)el.style.transform=position
}
function paintTurn(s,k,demo){
const v=turnPath(s,k,demo?coach.index:s.practiceIndex,demo);
const track=$('turnTrack'),card=$('turnCard');
vis('turnCard',!!v);vis('turnTrack',!!v&&!v.release);
if(!v)return;
const {direction,dist,reach,j,picked,ready,release,msg}=v;
const dial=card.lastElementChild;
dial.classList.toggle('towardLeft',direction<0);
ui('turnMsg',msg);
card.classList.toggle('letGo',release);
for(let n=1;n<spinTurns.length;n++){
const b=dial.children[n-1];
b.classList.toggle('aim',n===j);b.classList.toggle('picked',n===picked)
}
if(release)return;
const unit=save.manualEdge?.655:.553;
const width=reach*unit*100;
track.style.left=50+(k?.start||0)*100+'%';
track.style.width=width+'%';
track.style.transform='scaleX('+direction+')';
track.classList.toggle('ready',ready);
track.firstElementChild.style.left=100*(ready?1:Math.min(dist/reach,1+.48/reach))+'%'
}
function drawHands(s,u,swipe=false){
const pad=$('pad'),signal=matchType==='adventure'?padSignal(s):s.firstSlide&&s.stop?'up':'';
if(pad.dataset.signal!==signal){pad.dataset.signal=signal;ui('padLift',signal==='up'?'起滑':'收身')}
const jump=$('jump'),cue=matchType==='adventure'&&!s.warning?boardCue(s):'';
pad.classList.toggle('engaged',!!u.edge);
pad.classList.toggle('scrub',!u.edge&&!s.air&&!s.fall&&(u.y>=.6||abs(s.slip)>.20));
if(jump.dataset.cue!==cue)jump.dataset.cue=cue;
let knob,style,leap;
const demo=mode==='help'?u:null;
if(!demo)for(const k of hands.values()){
if(k.id==='pad')knob=k;
if(k.id==='butter')style=k;
if(k.id==='jump')leap=k
}
if(!knob)knob=u.load?{x:0,y:0}:u;
const reach=82/Math.max(1,Math.hypot(knob.x,knob.y));
$('knob').style.transform='translate('+(-50+(swipe?0:knob.x*reach))+'%,'+(-50+knob.y*reach)+'%)';
$('edge').classList.toggle('on',u.edge);
$('butter').classList.toggle('on',!!(style||u.load||u.grab||s.autoTurn));
jump.classList.toggle('on',!!leap||u.jump);
ui('styleName',styleLabel(s,style));
ui('jumpTip',jumpLabel(s,!!leap||u.jump,cue));
const fill=$('jumpFill'),charge=Math.round(clamp(s.charging/.6)*100)+' 101';
if(fill.getAttribute('stroke-dasharray')!==charge)fill.setAttribute('stroke-dasharray',charge);
moveTrickCap('styleName',trickCap(style,demo,false));
moveTrickCap('jumpTip',trickCap(leap,demo,true));
paintTurn(s,leap,!!demo)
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
if(!lost&&mode==='pause'){
if(drawNow&&state.visit){drawVisitPanel();renderWayside(state,()=>renderer.render(scene,cam),{showTerrain,changeHorizon,adventureVista,animateCrossings,mount,powder,sky});drawNow=false}
else if(drawNow)drawPause(pausedPose||state);
requestAnimationFrame(frame);return
}
if(!lost&&mode==='help'){renderGuide(dt);requestAnimationFrame(frame);return}
if(!lost&&mode==='review'){drawReview(dt);requestAnimationFrame(frame);return}
if(!lost&&mode==='lastHit'&&!document.hidden){
hitElapsed+=dt;
if(hitElapsed>=lastHitSeconds)overlay('finish')
}
if(!lost&&(mode==='ready'||mode==='run'||mode==='lastHit'||drawNow)){
clockT+=dt;let u=input(),s=mode==='lastHit'||mode==='finish'&&canRescue(state)?lastHitPose(state,hitElapsed):state;
if(mode==='run'){
if(online())acc=netDelta(now,s);else acc+=dt;let falls=s.fails,wasImpact=s.impact,saves=s.savedHits,oldRush=s.boosts,lastEnergy=s.energy,oldMoves=s.slings+s.links+s.pumps+s.chases,comb=s.combo,passed=s.pass;
const hunt=s.hunt,rings=s.rings,rock=s.rockD,wave=s.wave,sparks=s.sparks;
const beforeTicks=s.snowTicks,beforeMeters=s.snowMeters;
while(acc>=DT&&!s.finished){
if(s.practiceIndex!=null&&(s.drillHeld=holdDrill(s,u))){acc=0;break}
if(online())queueInput(s,u);
stepRace(s,u);
if(practiceDrill)checkPractice(s,u);
if(!u.jump)popTap=null;
rushTap=false;u.boost=false;trickTap=u.trick=0;
trainingStep(s);remember(s);acc-=DT;
if(acc>=DT&&(hands.size||popTap))u=input()
}
if(!online()&&matchType!=='clinic')logSnow(s.snowTicks-beforeTicks,s.snowMeters-beforeMeters);
if(s.fails!==falls)pulse(137,.41,.21,39);else if(s.impact&&!wasImpact)pulse(198,.19,.12,62);else if(s.savedHits>saves)pulse(386,.13,.05,710);else if(s.pass>passed)pulse(900,.19,.056,1340);else if(s.combo>comb&&!(matchType==='adventure'&&quietSlope(s.d)))pulse(610,.12,.035,844);
if(s.slings+s.links+s.pumps+s.chases>oldMoves){pulse(292,.27,.077,1170);pulse(112,.43,.083,432)}
else if(s.boosts>oldRush)pulse(126,.55,.105,820);else if(s.energy===100&&lastEnergy<100)pulse(670,.22,.053,1350);
if(matchType==='adventure'){
rideStats.sample(s);
if(!hunt&&s.hunt){if(s.hunt==='wolf'){pulse(352,1.32,.051,640);pulse(378,1.1,.033,601)}else pulse(114,2.6,.17,39)}
if(sparks<s.sparks)pulse(560+s.sparks*162,.17,.044,810+s.sparks*180);
if(rings<s.rings)pulse(520+s.ringRun*144,.33,.065,1650);
if(!rock&&s.rockD)pulse(274,.55,.14,96);
if(wave&&!s.wave)pulse(615,.36,.09,1220);
if(s.wave&&Math.floor(s.t*4)!==Math.floor((s.t-dt)*4))pulse(92,.26,.12,31)
}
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
if(matchType==='adventure'&&settleAtRoadside(s)){openVisit();requestAnimationFrame(frame);return}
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
settle(s);rideStats.finish(s);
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
if(reason==='蓄能')note(state,'能量 '+state.energy+' / 100',(touchUI?(save.manualEdge?'按住「刃」，刻滑蓄能更快':'左右换刃，刻滑蓄能更快'):'按住 Shift，刻滑蓄能更快'),.95);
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
const mobile=touchUI||mode==='help'&&coach.touch;
ui('spark',s.boost?s.boost.toFixed(1):link?'连冲':can?'冲':mobile?'冲刺':s.energy);
ui('boostName',s.boost?(s.boostLinked?'连冲中':'冲刺中'):link?'+0.45 s':can?(mobile?'点击':'J 冲刺'):mobile&&reason==='蓄能'?s.energy+'%':s.flowRate?'+'+s.flowRate+'/秒':reason==='蓄能'?'冲刺蓄能':reason);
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
if(s.releaseTime>0&&!s.boost&&can)return touchUI?(save.manualEdge?'回中  »  刃上滑连冲':'回中提速  »  点冲'):'松刃回中  »  接冲刺';
if(s.stop)return touchUI?'上推方向杆重新起滑':'按 W 重新起滑';
if(s.introRace&&s.pass<3&&next&&!can&&!s.boost){
return '首战　'+arrow(next.x)+'　穿过蓝门　'+Math.min(s.pass,3)+' / 3'
}
if(outer&&d<65)return d>21?'蓝门抄近道　紫门刻滑提速':(next.inward<0?'紫门 ← 向左刻滑':'紫门 → 向右刻滑');
if(hasGold&&d>10)return next.d-s.cleanAt<=28?'金门已点亮':(touchUI?'点花式':'K / L')+'  »  180° 点亮金门';
if(isRace()&&!s.air&&!s.boost&&s.d-s.lastStyle>=85&&d>20&&abs(s.edge)<.28&&s.speed>9)
return (touchUI?'点花式':'K / L')+'  »  平花提速';
if(can)return touchUI?(u.edge?(save.manualEdge?'向上滑到「冲」即可加速':'点「冲」即可加速'):'能量已满，点「冲」加速'):'能量已满，按 J 冲刺';
if(s.releaseTime>0&&!s.boost)return '松刃回中，出弯提速';

if(s.surge||s.boost)return '';
if(s.chaseHits&&!s.boost)return '再过一门　›　追击加速';
if(s.pbUntil>s.t)return '个人最佳　'+(s.gapPB<=0?'快 ':'慢 ')+abs(s.gapPB).toFixed(2)+' s';
if(isRace()&&s.t<4)return touchUI?(save.manualEdge?'按住刃  ›  换刃  ›  冲':'横推  ›  回中  ›  点冲'):'Shift  ›  换刃  ›  J';
if(isRace()&&s.t>=4&&s.t<7&&ranking>1&&!s.boost)return '跟住前方滑手  ›  变线超车';
return ''
}

const musicTracks={"summit": "static/summit.mp3?v=1169dc7c0e0e67", "descent": "static/descent.mp3?v=c9d25c0f06cf48", "valley": "static/valley.mp3?v=c0f7c94648ce87", "whistle": "static/whistle.mp3?v=c436e738e03144", "spindrift": "static/spindrift.mp3?v=eddbb3ae6af2c9", "rotor": "static/rotor.mp3?v=987bd0187fb073", "bronze": "static/bronze.mp3?v=4e7918d7274013", "howl": "static/howl.mp3?v=15c12719c2a19f", "fracture": "static/fracture.mp3?v=e59a0c1c59390e", "shutter": "static/shutter.mp3?v=d7551c45c1a115", "summitbell": "static/summitbell.mp3?v=2434d7a3dbfb69", "blueice": "static/blueice.mp3?v=8534ff05d3f813", "pawsteps": "static/pawsteps.mp3?v=514487e4d0084d", "rockfall": "static/rockfall.mp3?v=28d05ebc99c55e"};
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
if(a.choice===name&&!audioPaused())startTheme()
}catch{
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
const load=edge*clamp(s.turnLoad||0),touch=fall?0:(s.landing||0)**4;
const set=(param,value,rate=.065)=>param.setTargetAtTime(value,t,rate);
const contactRate=s.air?.012:touch>.1?.017:.046;
const airborne=!!s.air;
if(riding&&a.wasAir&&!airborne&&touch&&board&&s.t>a.lastPose&&s.t-a.lastPose<.22){
pulse(104,.18,board*(.074+.058*clamp(s.airtime||0)),43)
}
a.lastPose=s.t;a.wasAir=riding&&airborne;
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
function soundGesture(e){
if(!launchDone||e.target.closest?.('#sound')||e.code==='KeyM')return;
if(!audio||audio.c.state!=='running')initAudio()
}
for(const ev of ['pointerdown','pointerup','keydown','click'])window.addEventListener(ev,soundGesture,true);
document.addEventListener('visibilitychange',syncAudio);
window.addEventListener('pagehide',()=>{pageAway=true;syncAudio()});
window.addEventListener('pageshow',()=>{pageAway=false;syncAudio()});

let pausedPose=null;
function setEdgeChoice(manual){
save.manualEdge=manual;commit();showHands(touchUI);
}
$('arcSide').onclick=()=>setEdgeChoice(false);
$('arcKey').onclick=()=>setEdgeChoice(true);
const rideActions=document.createElement('div');
rideActions.className='rideActions';
$('pauseRestart').before(rideActions);
rideActions.append($('pauseRestart'));
rideActions.insertAdjacentHTML('beforeend','<button id="bankRun" hidden><svg viewBox="0 0 24 24"><path d="M5 21V4m0 1q4-3 8 0t7 0v9q-4 3-7 0t-8 0"/></svg><b id="bankLabel">收板结算</b></button>');
function showPause(s){
vis('bankRun',canBankRide(s));
$('bankRun').classList.remove('confirm');ui('bankLabel','收板结算');
const adventure=matchType==='adventure',clinic=matchType==='clinic';
ui('backLabel',returnLabels[runDestination(s)]);vis('pauseHome',matchType!=='school'&&runDestination(s)!=='home');
vis('reviewBtn',clip.length>6);
ui('restartLabel',s.practiceIndex!=null?'重新跟练':matchType==='school'?'从头练习':'重新出发');
ui('pauseMode',({adventure:'雪道冒险',clinic:'动作练习',race:'电脑竞速',school:'新手课',free:'自由滑',career:'生涯赛'})[matchType]+'　/　'+strtime(s.t));
ui('pauseMap',s.practiceIndex!=null?drillName(s.practiceIndex):adventure?journeyZone(s.d):course.name);ui('pauseSegment',adventure?bestText(s):SECTIONS[s.section]);
$('pauseFill').parentElement.hidden=adventure;
if(!adventure){
$('pauseFill').style.width=(clinic?Math.min(100,s.d/96*100):mileage(s.d)/survey().length*100)+'%';
all('.pauseTrack i',(b,i)=>b.style.left=(clinic?(i+1)*25:mileage(starts[i+1])/survey().length*100)+'%')
}
const extra=matchType==='race'?'第 '+ranking+' / '+(rivals.length+1)+' 名　·　罚时 +'+gatePenalty.toFixed(1)+' s':
matchType==='school'?(s.firstSlide?'首滑 '+(lesson+1)+' / '+firstMoves.length:'进阶练习 '+(lesson+1-firstMoves.length)+' / '+(lessons.length-firstMoves.length)):'已滑 '+Math.round(s.snowMeters)+' m';
ui('intro',adventure?(postText(s,true)||'已滑 '+distanceText(s.d)+'　·　剩余 '+s.hearts+' 颗心')+'　·　已补血 '+s.healed+'/'+medLimit:clinic?'看示范或重练本次起跳':extra+'　·　剩余 '+remainingMetres(s.d)+' m');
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
$('bankRun').onclick=()=>{
if(mode!=='pause'||!canBankRide(state))return;
if(!$('bankRun').classList.contains('confirm')){
$('bankRun').classList.add('confirm');ui('bankLabel','确认收板');return
}
if(bankAdventure(state)){rideStats.finish(state);pulse(540,.5,.12,1080);overlay('finish')}
};
$('pauseRestart').onclick=()=>{rewindSchool();restartRun()};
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
const begin=()=>startAdventure(choice);
if(waitForMoves(begin)||waitForTrail(begin))return;
adventureChoice={...choice,resumeBreak:!choice.weekly&&!choice.fresh};closePanel();matchType='adventure';startID=0;play()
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
const marks=book.cards.map(({id,name,own,detail,kit},j)=>{
const badge=artSVG('0 0 24 24','<path d="M'+trailSeals[id]+'"/>');
return '<div class="imprint'+(own?' found':'')+(kit?' award':'')+'"><small>'+(own?'✓':'◇')+'　'+(detail?'':('0'+(8*(index%3)+j+1)).slice(-2))+'</small>'+(kit?kitArt(localItem(byCode.get(kit)),'medal'):'')+(detail?'<em>'+detail+'</em>':badge)+'<b>'+name+'</b></div>'
});
dlg.innerHTML='<section class="snowBook"><button id="trekBack">‹　冒险模式</button>'+
'<div class="trailBook"><div class="bookTitle"><h2>'+book.title+'</h2><em>'+book.total+(book.goal?' / '+book.goal:' 次完滑')+'</em></div>'+
'<div class="stampField">'+marks.join('')+'</div>'+
'<div class="bookFoot"><span>'+book.prize+'</span><button id="leafLeft" aria-label="上一页">‹</button><i>'+(index+1)+' / '+bookPages+'</i><button id="leafRight" aria-label="下一页">›</button></div></div></section>';
dlg.firstElementChild.style.backgroundImage='linear-gradient(#03132ccb,#05183093,#041127eb),url("'+atlasPhotos[[1,6,11,3,9,5,8,11,3,6][index]]+'")';
if(!dlg.open)dlg.showModal();
$('trekBack').onclick=()=>dlg.close();
$('leafLeft').onclick=()=>openBook((index+bookPages-1)%bookPages);
$('leafRight').onclick=()=>openBook((index+1)%bookPages)
}
function openWeekly(){
const dlg=$('journeyDesk'),w=snowWeek(),board=weeklyResults(w);
const visitor=readChallenge(location.hash,w),canAdd=visitor&&!board.guests.some(g=>g.name===visitor.name&&byAdventure(g,visitor)<=0);
const ranks=[...(board.best?[{...board.best,me:true}]:[]),...board.guests].sort(byAdventure);
const date=new Date(w*604800000+4*86400000),period=(date.getUTCMonth()+1)+'月'+date.getUTCDate()+'日 起';
dlg.innerHTML='<button id="trekBack" aria-label="返回冒险模式">‹　冒险模式</button>'+
'<div id="weekTrack"><div><em>WEEK　'+period+'</em><h2>本周同线</h2><p>周一更新　·　距离 / 弧门 / 落稳</p>'+
(canAdd?'<button id="acceptRival">加入好友　'+safeName(visitor.name)+'　'+visitor.d+' m</button>':'')+
'<button id="weekPlay">开始挑战　»</button></div><div><h3>好友榜　<small>本机 · 分享链接比成绩</small></h3>'+
'<div class="weekRanks">'+(ranks.map((v,i)=>'<p class="'+(v.me?'own':'')+'"><i>'+(i+1)+'</i><b>'+safeName(v.name)+(v.me?' · 我':'')+'</b><strong>'+v.d+' m</strong><span>'+v.bends+' / '+v.air+'</span></p>').join('')||'<p>完成本周首滑，留下成绩</p>')+'</div>'+
(board.best?'<button id="shareBest">复制我的挑战链接　↗</button>':'')+'</div></div>';
if(!dlg.open)dlg.showModal();
$('trekBack').onclick=()=>dlg.close();
$('weekPlay').onclick=()=>{dlg.close();startAdventure({weekly:true,fromSolo:true})};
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
['soloAdventure','冒险模式','ENDLESS','peaks',best?'历史最佳　'+distanceText(best):'3 颗心　/　无限雪道','开始冒险',()=>startAdventure({fromSolo:true})]
];
const images=soloArt.map(layers=>layers.map(src=>'url('+src+')').join(','));
const arrow=menuArrow;
panel('单人模式',
'<div id="soloScene">'+options.map((o,i)=>'<div class="sceneFrame" style="background-image:'+images[i]+'"></div>').join('')+
'<div class="sceneShade"></div><div class="snowDust"></div>'+
'<button id="soloBack" aria-label="返回主大厅">'+arrow+'单人模式</button>'+
'<div id="journeyLinks"><button id="fields" aria-label="雪道图，进入自由滑">雪道图</button>'+raceEntry('soloRules')+
'<button id="trekBook">冒险图鉴</button><button id="trekWeek">每周挑战'+(readChallenge(location.hash,snowWeek())?' •':'')+'</button></div>'+
'<div id="soloFocus" aria-live="polite" aria-atomic="true"></div>'+
'<div id="soloStrip" role="group" aria-label="选择单人玩法">'+options.map(([id,name,en,icon],i)=>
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
(soloIndex===2?'<div class="supplyKey"><b>♥</b> 驿站和沿途共补血 '+medLimit+' 次　<b>◆</b> 穿环　<b>ϟ</b> 加速　满 300 m 可救援一次</div>':'');
$('soloGo').firstElementChild.textContent=action;
$('soloGo').onclick=launch;vis('soloRules',!soloIndex);vis('fields',soloIndex!==2);
vis('trekBook',soloIndex===2);vis('trekWeek',soloIndex===2)
}
$('fields').onclick=()=>openTrails('free',canRide(mapID)?mapID:1);
$('trekBook').onclick=()=>openBook(8);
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
panel('滑手档案','<div class="riderCard">'+helmetArt(save.worn,save.lensID)+'<div><b>'+safeName(save.nick)+'</b><small>'+(save.avatar==='woman'?'女滑手':'男滑手')+' · '+sportName(save.sport)+'　LV. '+level()+'　'+(max?'MAX':xpText())+'</small>'+
'<div class="meter"><em style="width:'+(max?100:xpPercent())+'%"></em></div></div><strong>'+grade()+'<small>雪峰分 '+save.summit+' · '+save.rankedWins+' 胜</small></strong></div>'+
'<div class="rankTrail">'+track+'</div><div class="passStats">'+
[['累计雪时',snowTime()],['累计里程',odometer()],['完赛',save.runs],...['刻滑','换刃','压转','落地','旗门'].map((n,i)=>[n,save.skill[i]])].map(([n,v])=>'<div>'+n+'<b>'+v+'</b></div>').join('')+'</div>'+
'<div class="recordTitle">生涯 '+stars+' ★　/　竞速最佳成绩</div><div class="records">'+records+'</div>'+
'<small class="localHint">'+(stored?'单双板成绩分开记录，雪币共用 · 存于当前浏览器':'本机存储不可用，关闭后进度将丢失')+'</small>','profilePage')
}
function applySettings(){
showSound();
document.body.classList.toggle('flip',save.swap);document.body.classList.toggle('large',save.buttons>1);
lowQuality=save.detail==='low'||(smallDevice&&save.detail==='auto');
resolution=save.detail==='low'?.69:save.detail==='high'?1:smallDevice?.88:1;resize();drawNow=true;
feel=save.feel;all('[data-feel]',b=>b.classList.toggle('sel',+b.dataset.feel===feel))
}
function settings(){
let data=[['画面','detail',['流畅','自动','精细'],['low','auto','high']],['转向响应','feel',['柔和','标准','灵敏'],[.77,1,1.22]],['方向杆位置','swap',['左手','右手'],[false,true]],['触控尺寸','buttons',['标准','放大'],[1,1.15]],['触屏控刃','manualEdge',['摇杆立刃','经典按键'],[false,true]]];
const icons=['M3 5h18v12H3zm5 15h8M12 17v3','M3 14q2-9 9-9t9 9M12 14l5-6M10 18h4','M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4','M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6M9 9h6v6H9z','M3 20Q22 16 11 12T21 4M6 21Q25 17 14 13T22 6'];
panel('滑行设置',data.map(([t,id,names],j)=>'<div class="options"><b>'+artSVG('0 0 24 24','<path d="'+icons[j]+'"/>')+t+'</b>'+names.map((n,i)=>'<button data-opt="'+j+'" data-value="'+i+'">'+n+'</button>').join('')+'</div>').join('')+'<div id="lobbyMix" class="mixControls"></div><p id="settingHint" role="status"></p><div class="settingsActions"><button id="careOpen"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l9 4v6q0 6-9 10-9-4-9-10V6zM8 12l3 3 5-6"/></svg>健康与安全<b>›</b></button>'+(webStats.available&&!care.guarded?'<button id="statsOpen">体验改进 · '+(webStats.enabled()?'开':'关')+'</button>':'')+'<button class="go" id="settingsDone">完成　✓</button></div>','setupPage');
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
save.buttons>1?'手机动作键已放大，便于双手操作。':'使用标准尺寸，留出更多雪道视野。',edgeHelp()
][last])
}
$('careOpen').onclick=()=>{
if(webStats.available)$('snowCare').addEventListener('close',settings,{once:true});
care.settings()
};
if($('statsOpen'))$('statsOpen').onclick=ridePrivacy;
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
['butter','平花','压转提速','BUTTER','turn',(touch?'左右滑「花式」':'按 K 或 L')+' 转 <b>180°</b>，连按两次转 <b>360°</b>','每 <b>85 米</b> 可提速一次，转一圈加速更久'],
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
const back=solo?'单人模式':'竞速大厅';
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
const firstLook=code=>({worn:0,legs:0,board:0,helm:0,lensID:0,pack:1,hair:code==='woman'?1:0});
const deckNames=['全能板','刻滑板','平花板'];
function applyKit(data){
alpineMode=data.sport==='ski';selectRack(data.sport);
boardID=baseBoard(data.board);leadSign=!alpineMode&&data.lead==='left'?-1:1;switchBody(data.avatar,data.hair);changeSuit(data.worn,data.legs,data.board,data.helm,data.lensID);drawNow=true
}
function navTo(dest){
screenMode=dest;spinPreview=0;spinPointer=null;drawNow=true;
document.body.classList.toggle('fitting',dest==='fit');document.body.classList.toggle('inHub',dest==='home');
if(dest==='home'){
gameLook();
all('[data-ride]',b=>{
const on=b.dataset.ride===save.sport;
b.setAttribute('aria-pressed',String(on));
b.querySelector('small').textContent=on?'Lv.'+level():save.reserve?'Lv.'+level(save.reserve.xp||0):'首滑';
b.title=on?'当前项目':'切换至'+sportName(b.dataset.ride)+' · 等级和成绩独立'
});
$('classroom').classList.toggle('recommended',!save.schoolDone&&(!save.runs||save.checkpoint>0));
ui('classroomName',save.checkpoint?(save.firstSlide?'继续首滑':'继续练习'):'新手课');
ui('hubCoins',save.coins.toLocaleString('zh-CN'));ui('nickname',save.nick);ui('plazaGrade',grade()+' · '+save.summit+' 分');ui('medal','Lv.'+level());ui('experience',level()===50?'MAX':xpText());
ui('hubRecord','雪时 '+snowTime()+'　·　'+odometer());
$('levelProgress').style.width=(level()===50?100:xpPercent())+'%';
$('locker').title=(save.avatar==='woman'?'女滑手':'男滑手')+' · '+(alpineMode?'双板 · '+skiTypes[skiShape(save.board)]:(leadSign===1?'右脚':'左脚')+'在前 · '+deckNames[baseBoard(save.board)]);
}
heads()
}
let identityReview=null;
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
kitTab=n;
const checking=!!identityReview,locked=save.joined||checking;
$('fitting').classList.toggle('browsing',n>0);
$('fitting').classList.toggle('checking',checking);
vis('rack',n>0);vis('gearTools',n>0);vis('wornSlots',n>0);
vis('editRider',save.joined);vis('toRack',save.joined&&!n);
vis('fitTabs',!checking);vis('quickFit',!save.joined&&!n&&!checking);
vis('riderIdentity',locked);vis('riderChoices',!locked);vis('riderOptions',!checking);
$('alias').disabled=locked;
all('[data-avatar],[data-sport]',b=>b.disabled=locked);
if(locked){
const identity=identityReview||save;
ui('idName',identity.nick);
ui('idGender',identity.avatar==='woman'?'女滑手':'男滑手');
ui('idSport',sportName(preview.sport));
ui('idLead',preview.sport==='ski'?'平行站姿':preview.lead==='left'?'左脚在前':'右脚在前');
vis('idLead',checking)
}
ui('lockNote',save.joined?'返回大厅可切换单双板，等级和成绩分开记录':'昵称、性别创建后固定，可在大厅切换单双板');
ui('priorTab',checking?'返回修改':'上一步');
$('fitTabs').firstElementChild.textContent=save.joined?'资料':'角色';
if(n>0)chooseCategory(n===2?7:-1);
ui('fitTitle',checking?'确认滑手':save.joined?(n?'装备箱':'滑手资料'):['创建滑手','选择穿搭','选择装饰'][n]);
all('[data-group]',g=>g.hidden=+g.dataset.group!==n);
all('[data-tab]',b=>{b.classList.toggle('selected',+b.dataset.tab===n);b.setAttribute('aria-pressed',String(+b.dataset.tab===n))});
vis('priorTab',checking||!save.joined&&kitTab>0);
spinPreview=n===2&&preview.pack?packAngle():0;
showKit();$('settingsBody').scrollTop=0
}
function startSchool(){
if(waitForMoves(startSchool))return;
matchType='school';setMap(1);play()
}
function missingRiderField(){
if(!$('alias').value.trim())return '请输入昵称';
if(!preview.avatar)return '请选择性别';
if(preview.sport==='ski')return '';
return preview.lead?'':'请选择站姿'
}
function kitActions(){
const locked=lockedParts(preview).length;
const missing=save.joined||identityReview?'':missingRiderField();
all('[data-tab]',b=>b.disabled=!save.joined&&+b.dataset.tab>(missing?0:kitTab+1));
$('apply').disabled=!!missing||!!locked;$('quickFit').disabled=$('apply').disabled;
const action=save.joined?(kitTab?'保存装备　→':'保存调整　→'):identityReview?'确认并开始首滑　»':['选择穿搭　→','选择装饰　→','核对资料　→'][kitTab];
ui('apply',locked?'有 '+locked+' 件未解锁':missing||action)
}
function showKit(){
function check(b,v){b.classList.toggle('chosen',v);b.setAttribute('aria-pressed',String(v))}
const ski=preview.sport==='ski';selectRack(preview.sport);
vis('stanceHead',!ski);vis('stance',!ski);vis('skiStarter',ski);
ui('editRider',ski?'滑手资料':'资料与站姿');
all('[data-sport]',b=>check(b,preview.sport===b.dataset.sport));
all('[data-avatar]',b=>check(b,preview.avatar===b.dataset.avatar));
all('[data-foot]',b=>check(b,preview.lead===b.dataset.foot));
ui('stanceNote',!preview.lead?'哪只脚在前？':preview.lead==='left'?'左转 · 后刃左手　右转 · 前刃右手':'左转 · 前刃左手　右转 · 后刃右手');
kitActions();
ui('fitType',identityReview?'WHITE ARC　/　RIDER ID':save.joined?sportName(save.sport)+'　/　'+allStars()+' ★':'WHITE ARC　/　0'+(kitTab+1)+' OF 03');
if(kitTab)renderRack();
applyKit(preview)
}
function saveOutfit(draft){
const look=savedLook(draft);
Object.assign(save,look,{looks:{...save.looks,[save.avatar]:look},lead:draft.lead||'left'});
commit()
}
function initPlayer(){
initInventory();initRack();initShop();
all('[data-sport]',b=>b.onclick=()=>{
if(save.joined||identityReview||!preview||kitTab||b.dataset.sport===preview.sport)return;
preview.sport=b.dataset.sport;preview.board=0;spinPreview=0;showKit()
});
all('[data-ride]',b=>b.onclick=()=>{
if(screenMode!=='home'||mode!=='ready'||panelOpen||multi.room||b.dataset.ride===save.sport)return;
const first=!inactiveRide();flushSnow();
if(!changeDiscipline(b.dataset.ride)){panel('切换未保存','存储空间不足，已保留当前项目。');return}
matchType='free';practiceDrill=pausedPose=null;coach.index=0;clip=[];clipHead=0;settled=null;
setMap(1);applyKit(save);navTo('home');
if(first)startSchool()
});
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
openStep(0,true)
};
$('build').onsubmit=e=>{
e.preventDefault();
if(screenMode!=='fit'||!preview||preview.sport!=='ski'&&!preview.lead||!preview.avatar||lockedParts(preview).length)return;
const first=!save.joined;
if(first){
if(!identityReview){openStep(kitTab===2?0:kitTab+1,kitTab===2);return}
if(!createIdentity(identityReview))return;
}
saveOutfit(preview);applyKit(save);preview=null;identityReview=null;navTo(first?'home':originView);checkInvitation();
if(first&&!panelOpen)startSchool()
};
window.addEventListener('storage',e=>{
if(e.key!==STORE||save.joined||!e.newValue)return;
let profile;try{profile=JSON.parse(e.newValue)}catch{return}
if(profile?.joined)location.reload()
});
$('cancelFit').onclick=()=>{if(save.joined){preview=null;applyKit(save);navTo(originView)}};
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
const {col,id,color,accent}=item,uid=(slot==='medal'?'medal':slot==='shop'?'goods':slot?'slot':'tile')+col+'x'+id;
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
}else if(item.sport==='ski'){
const pair=[-10,10].map(d=>'<g transform="translate(0 '+d+')">'+path('M4 34Q46 37 91 33Q104 34 96 45L89 46Q50 43 4 46Q0 41 4 34Z',color,'stroke="#d9f8ff" stroke-width="1.6"')+path('M8 35L27 36L21 44H8ZM69 35L83 34L75 45H61Z',accent)+path('M36 34H43V46H36ZM51 34H58V46H51Z',ink)+line('M36 40H59',white,2)+'</g>').join('');
return artSVG('0 0 100 80','<g transform="rotate(-32 50 40)">'+pair+'</g>','kitArt')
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
if(col===7)spinPreview=packAngle();
else if(col!==rack.category)spinPreview=0;
rack.category=col;
if(col===1||col===2||col===5)rack.zoom=false;
const key=col===7?'pack':slotKeys[Math.max(0,col)],items=rackContents(col);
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
return g.col===0?jacketCuts[jacketDesigns[g.id][0]]:g.sport==='ski'?skiTypes[skiShape(g.id)]:g.col===2?deckNames[baseBoard(g.id)]:g.type
}
function renderRack(){
const {category,page,focus}=rack;
const items=rackContents(category),pages=Math.ceil(items.length/rackSize);
ui('fitTitle',save.joined?'装备箱':kitTab===1?'选择穿搭':'选择装饰');
$('rackTabs').querySelector('[data-col="2"]').textContent=gearTypes[2];
ui('fitType',preview.sport==='ski'?'双板　/　LV.'+level()+'　/　平行站姿':'单板　/　LV.'+level()+'　/　'+(preview.lead==='left'?'左脚':'右脚')+'在前');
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
if(b.dataset.id!==rackSport+preview[key]){
b.innerHTML=g&&hasGear(g)?kitArt(g,true):['护具','飘带','头饰','背包'][col-5]||'';
b.dataset.id=rackSport+preview[key];
b.setAttribute('aria-label',g?g.type+' · '+g.name:b.textContent)
}
b.setAttribute('aria-pressed',String(focus?.col===col))
});
rack.face=[3,4,7].includes(focus?.col)||category===3||category===4;
ui('gearZoom',rack.zoom?'看全身':rack.face?'看面部':'看上身');
$('gearZoom').setAttribute('aria-pressed',String(rack.zoom));
ui('hairSwitch',preview.hair?'发型 · 编发':'发型 · 束发');
$('hairSwitch').setAttribute('aria-pressed',String(!!preview.hair));
$('restoreKit').disabled=Object.entries(originalLook(preview.avatar)).every(([key,value])=>preview[key]===value);
if(!focus){
ui('gearName',category===7?'背包':category===6?'饰品':'护具');ui('gearNote','尚未获得');
vis('trySet',false);return
}
const wearing=preview[focus.key]===focus.id;
ui('gearName',focus.name===pieceType(focus)?focus.name:focus.name+'　'+pieceType(focus));
const state=!wearing?'已拥有':originalLook(preview.avatar)[focus.key]===focus.id?'已装备':'待保存';
ui('gearNote',focus.sport==='ski'?'含固定器、雪靴和雪杖 · 同档同速':focus.col===2?['均衡回弹','转向更快','滞空更久'][baseBoard(focus.id)]+' · 竞速统一性能':
focus.col>=5?state+' · 仅改变外观':focus.series+'系列　/　'+state);
vis('trySet',!wearing||focus.col>=5||!!ownedSet(focus));
ui('trySet',!wearing?'穿戴':focus.col<5?'穿戴整套':'卸下')
}
function turnToPiece(g){
if(g.key==='pack')return packAngle()*leadSign;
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
$('rackTabs').innerHTML=tab('全部',-1)+[...gearTypes,'护具','饰品','背包'].map(tab).join('');
$('wornSlots').innerHTML=[...gearTypes,'护具','飘带','头饰','背包'].map(tab).join('');
all('#rackTabs button',b=>b.onclick=()=>chooseCategory(+b.dataset.col));
all('#wornSlots button',b=>b.onclick=()=>{
const col=+b.dataset.col,k=slotKeys[col];
chooseCategory(col===8?7:Math.min(6,col),getPiece(k,preview[k]))
});
$('swapShop').onclick=()=>openShop(rack.category);
$('gearZoom').onclick=()=>{
rack.zoom=!rack.zoom;
if(rack.zoom&&rack.face)spinPreview=alpineMode?.46:.34*leadSign;
drawNow=true;renderRack()
};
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
const shopSections=['全部',...gearTypes,'护具','饰品','背包'];
const shopIcons=[
'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
'M8 5l2-2h4l2 2 4 2 2 10-4 1-2-6v9H8v-9l-2 6-4-1L4 7zM8 5l4 3 4-3m-4 3v13',
'M6 3h12l2 18h-6l-2-12-2 12H4zM6 6h12M5 12h4m6 0h4',
'M4 14 14 4C19-1 25 5 20 10L10 20C5 25-1 19 4 14ZM8 12l4 4m0-8 4 4',
'M3 14C1 2 19-2 21 11h-8v7l-4 3-6-4zM5 15h4m11-4v4h-7',
'M2 7q10-3 20 0l-1 8q-1 4-6 2l-3-3-3 3q-5 2-6-2zM6 10l3-1',
'M12 2 3 5v6q0 7 9 11 9-4 9-11V5zM8 12l3 3 5-6',
'M11 3q1 8 9 9-8 1-9 9-1-8-9-9 8-1 9-9ZM19 2v5m-2.5-2.5h5',
'M9 5V2h6v3M5 10Q5 5 10 5h4q5 0 5 5v11H5zM5 13h14M9 13v3m6-3v3M2 13v5m20-5v5'
];
const featureOrder=['worn-10','pack-3','cover-2','board-7','pad-3','worn-16','ribbon-2','lensID-12','helm-8','legs-4','worn-21'];
const coinMark='<i class="snowCoin"></i>';
function openShop(category=-1){
if(!save.joined||screenMode==='shop')return;
shopSections[3]=gearTypes[2];
const tab=$('shopCats').querySelector('[data-shop-col="2"]');
tab.lastChild.textContent=gearTypes[2];
tab.querySelector('path').setAttribute('d',alpineMode?'M2 16 16 2l2 2L4 18Zm5 4L21 6l2 2L9 22Z':shopIcons[3]);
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
chooseCategory(wear.col===8?7:Math.min(6,wear.col),wear);wearPiece(wear)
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
if(g.key==='pack')return ['双扣压缩带，背负水壶与交叉弹力绳。','轻量窄背板，冰蓝反光条。','夜光织带和侧挂冰镐。','卷口翻盖，配双排快扣。','顶绑防潮垫，配松绿双层袋。','冰镐和攀登绳随行。','完成三篇雪山委托的信使邮袋。','六位故人共同缝制的群峰纪念包。','集齐八枚远征印记的星芒纪念包。'][g.id-1];
if(g.key==='cover'&&g.id>=7)return g.id===7?'头盔顶置运动相机，仅改变外观。':'琥珀色双灯，固定在雪镜上方。';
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
const b=e.target.closest('[data-code]');if(b)tryGoods(storefront.items.find(g=>g.code===b.dataset.code))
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
const focus=[1.29,.54,.08,1.64,1.61,.92,1.4,1.64,1.19][col];
const factor=s.zoom?[1.78,1.55,1.26,2.55,2.65,1.95,1.86,2.32,2.05][col]:1;
const aim=s.zoom?focus:.91,ppm=Math.min(unit*factor,col===2?rect.width/1.67:Infinity);
camera.position.set(0,aim+(s.zoom&&col===2?4.4:.74),5);camera.lookAt(0,aim,0);
camera.left=-x/ppm;camera.right=(w-x)/ppm;camera.top=y/ppm;camera.bottom=-(h-y)/ppm;camera.updateProjectionMatrix();
body.geometry=riderGeo;body.scale.x=leadSign;body.rotation.y=(alpineMode?2.68:2.29*leadSign)+spinPreview;
fitSkis(body,alpineMode?poseSkier(state,true,xyz,clrs):null,s.look.board);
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
$('wildMark').innerHTML=symbolArt('peaks');
const stay=savedLodge();
$('hubAdventure').querySelector('.launchTag').textContent=stay?'续滑':'开滑';
ui('wildBest',stay?stay.ride.visit.name+'  '+distanceText(stay.ride.d):save.bestAdventure?'历史最佳  '+distanceText(save.bestAdventure):'无限雪道');
$('hubAdventure').onclick=()=>startAdventure();
$('hubRace').innerHTML=symbolArt('flag');
$('hubQuickRace').onclick=menuRaces;
$('hubGuide').onclick=openGuide;
$('hubSolo').onclick=()=>{soloIndex=0;menuSolo()};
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
const netProfile=()=>({sport:save.sport,riderLevel:level(),legacyTracks:save.legacyTracks,nick:save.nick,worn:save.worn,legs:save.legs,board:save.board,helm:save.helm,lensID:save.lensID,lead:save.lead,avatar:save.avatar,hair:save.hair,pad:save.pad,ribbon:save.ribbon,cover:save.cover,pack:save.pack,feel:save.feel});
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
sheetNet('raceMenu','竞速大厅',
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
$('roomList').innerHTML='<div class="peerHint">青少年守护已开启。请返回大厅选择单人模式。</div>';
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

function whiteArcEncounters({snowHash,legStart,legSpan,stretch,routeAt,journeyStage,centerAt,halfAt,
sightTasks,fieldTasks,markMoment,note,passageNames}){
const LETTER=1,LENS=2,LIT=4,FOX=8,FAMILY=16,STARS=32;
const tunes=[
['溪谷风铃',[-5.85,-2.12,-5.85],[0,0,0]],
['檐下灯火',[-2.6,-5.55,-5.55],[0,0,1]],
['摘一颗星',[-3,-4.9,-4.9],[0,0,2]],
['跃过晚风',[-2.9,-5.18,-5.18],[0,1,2]],
['弯月回廊',[-2.5,-6,-2.5],[1,0,1]],
['星落林梢',[-5.3,-5.3,-5.3],[2,0,1]],
['双星掠影',[-5.4,-3.08,-3.08],[2,1,2]],
['夜渡冰河',[-5.9,-2.22,-5.9],[1,0,2]]
];
const lines=new Map();
const releaseDistance=s=>Math.max(2.4,Math.min(12.5,s.speed*.5));
function sideSlot(stage,v){
const cycle=Math.floor((Math.floor(stage/6)-1)/8);
const slot=((v.place===11?8:v.place)*2+snowHash(0,761)%9+3*cycle)%9;
return slot>=6?-1:(slot+6*cycle+snowHash(0,672)%8)%8
}
function candidate(stage){
const v=stretch(stage);
if(stage<7||v.place<0||[8,9,10].includes(v.place)||v.pass||v.rest||v.turns.length||legSpan(stage)<345)return null;
const base=legStart(stage),path=routeAt(base),h=snowHash(stage,0x4668^(path?.key||0));
if(sideSlot(stage,v)>=0||stage===9&&candidate(7))return null;
return {stage,base,h}
}
function clearing(stage){
const path=routeAt(legStart(stage))||stretch(stage),known=lines.get(stage);
if(known?.path===path)return known.line;
if(lines.size>=12)lines.delete(lines.keys().next().value);
const a=candidate(stage),entry={path,line:null};
lines.set(stage,entry);
if(!a)return null;
const {base}=a;
const choices=({base,h})=>{
const pool=base<8000?3:base<18000?6:8,first=(h>>>9)%pool;
return [first,(first+1+((h>>>17)%(pool-1)))%pool]
};
const recent=[choices(a)];
for(let i=stage-1;i>=Math.max(7,stage-64);i--){
const prev=candidate(i);
if(!prev)continue;
const pair=choices(prev);
if(!pair.includes(recent[recent.length-1][0]))break;
recent.push(pair)
}
let mode=-1;
while(recent.length){
const [first,other]=recent.pop();
mode=mode===first?other:first
}
const [name,lanes,actions]=tunes[mode];
const gates=(stage===7?[58,104,150,196]:[58,108,161,214]).map((p,j)=>{
const d=base+p,x=centerAt(d)+(j?lanes[j-1]:-4.4);
const r=!j?2.45:mode===0||mode===4||mode===7?1.6:2.16;
return {d,x,r,action:j?actions[j-1]:0}
});
if(gates.some(m=>Math.abs(m.x-centerAt(m.d))+m.r>halfAt(m.d)-.5))return null;
const line={stage,base,mode,gates,name};
entry.line=line;return line
}
const ranges=[
['丹枫溪谷',1.7,.62],['灯笼山町',-.55,-.58],['白桦湿地',2.1,.46],['水轮磨坊',.9,-.84],
['玄武岩林',-1.2,1.04],['云间索道',.75,-1.12],['星野天文台',1.15,.86],['赤壁天桥',-1.1,-.94],
['蓝晶穹洞',-.85,.7],['星瀑冰窟',-.4,-.73],['月轮遗迹',.64,.97],['地热裂谷',-.65,-1.05]
].map(([name,width,lift],id)=>({id,name,width,lift}));
const provinces=new WeakMap();
function region(road){
if(!road)return null;
let known=provinces.get(road);
if(known)return known;
const family=road.lane==='low'?0:road.lane==='high'?1:2;
const lap=Math.floor(road.stage/6),pair=(lap+snowHash(family,515))%2;
const slot=(Math.floor(lap/2)+snowHash(Math.floor(lap/4),312+family*2+pair))%2;
known=ranges[4*family+pair+2*slot];
provinces.set(road,known);return known
}
function district(d){
const road=routeAt(d);
if(!road||d<road.at+22)return null;
const v=stretch(journeyStage(d));
return v.rest||v.pass||v.place>=0&&d-legStart(journeyStage(d))<268?null:region(road)
}

const trips=new WeakMap();
function outing(stage){
const site=stretch(stage);
if(stage<7||site.place<0||[8,9,10].includes(site.place)||site.pass||site.rest||site.turns.length||legSpan(stage)<325)return null;
if(trips.has(site))return trips.get(site);
if(clearing(stage)){trips.set(site,null);return null}
const base=legStart(stage),road=routeAt(base);
const h=snowHash(stage,(road?.key||0)^3041);
const slot=sideSlot(stage,site),id=slot>=0?slot:(h>>>10)%8;
const [name,hint,coins]=fieldTasks[id],end=stage===7?193:211;
const remote=base>=20000,shift=remote?(h>>>13)%19-9:0;
const a={stage,base,id,name,hint,coins:coins+(remote?10:0),end,sign:h&1?1:-1,
tempo:remote?.82+((h>>>19)%38)/100:1,target:(id===7?80:65)+(remote?10:0)};
a.marks=({1:[[122,-5]],2:[[87,-6.7],[135,-2.4],[182,-6.7]],
3:[[97,-4.8],[166,-4.8]],5:[[96,-6.7],[168,-2.4]],6:[[130,-5]]})[id]||[];
if(remote)for(const [j,m] of a.marks.entries()){
if(id!==6)m[0]+=(j%2?-1:1)*shift;
if((id===2||id===5)&&a.sign===1)m[1]=-9.1-m[1]
}
trips.set(site,a);return a
}
function lineX(a,z){
const t=(z-58)/(a.end-58)*a.tempo;
return a.id===0?-4.7+a.sign*2.14*Math.sin(8.4*t):
a.id===4?-4.7+a.sign*1.62*Math.sin(5.7*t):
a.id===7?-4.7+a.sign*1.85*Math.sin(4.7*t):-4.8
}
const inField=(s,a)=>a&&s.fieldStage===a.stage&&s.fieldActive;
function fieldCue(s,a,z,jump){
if(!a||s.fieldPaid>=a.stage||s.rescueLedger?.at>=a.base+58||s.errand||s.carryingMail)return '';
if(z<58&&!s.air)return '← '+a.name+'　/　'+sightTasks[stretch(a.stage).place]+' →';
if(!inField(s,a))return '';
const mark=a.marks[s.fieldHits];
const dx=(mark?mark[1]:lineX(a,z))-s.x+centerAt(s.d),gap=mark?Math.ceil(mark[0]-z):0;
const dir=Math.abs(dx)>1.55?(dx<0?'← ':'→ '):'';
const metres='　'+Math.max(0,gap)+' m';
switch(a.id){
case 1:return dir+(gap>32?'前方金框，减速':'低于 36 km/h')+metres;
case 2:return dir+'穿过灯柱'+metres+'　'+s.fieldHits+'/3';
case 3:return dir+(s.air?'稳住落地':gap>releaseDistance(s)?'按住'+jump:'松开'+jump+'！')+metres+'　'+s.fieldHits+'/2';
case 5:return dir+(s.fieldHits?'送还雪人':'捡起红围巾')+metres;
case 6:{
if(s.fieldHits)return '灯塔已亮　·　上推出发';
const brake=Math.ceil(gap-s.speed*s.speed/15-2);
return dir+(brake>0?'再滑 '+brake+' m 刹停':jump==='跳'?'↓ 下拉刹停':'按住 S 刹停')
}
default:{
const target=a.target;
const action=a.id===0?'跟紧雁阵':a.id===4?(jump==='跳'?'↑ 上推收身':'按 W 收身'):'灯带内低于 60 km/h';
return dir+action+'　'+Math.min(target,Math.floor(s.fieldMetres))+'/'+target+' m'
}
}
}
function follow(s,prev,stage){
const a=outing(stage);
if(!a||s.fieldPaid>=stage||s.rescueLedger?.at>=a.base+58)return;
const z=s.d-a.base,x=s.x-centerAt(s.d);
if(prev<a.base+58&&z>=58&&!s.air&&!s.errand&&!s.carryingMail&&s.sight!==1&&Math.abs(x+4.8)<=2.35){
s.fieldStage=stage;s.fieldActive=true;s.fieldHits=s.fieldMetres=0;s.chime++;
note(s,a.name,a.hint,1.32)
}
if(!inField(s,a))return;
function miss(){
s.fieldActive=false;
note(s,'错过了　·　'+a.name,a.hint+'，下次再试',1.36)
}
function win(){
s.fieldActive=false;s.fieldPaid=stage;s.fieldBadges|=1<<a.id;
s.travelBonus+=a.coins;s.chime++;s.keepsake=a.name;
markMoment(s,8,a.name,'vista');note(s,a.name+'　✓','山野印记　·　雪币 +'+a.coins,1.8)
}
const mark=a.marks[s.fieldHits];
if(!a.marks.length){
const onLine=Math.abs(x-lineX(a,z))<=1.93;
if(onLine&&!s.air&&(a.id===0||a.id===4&&s.tuck>=.48||a.id===7&&s.speed<60/3.6))
s.fieldMetres+=Math.max(0,Math.min(z,a.end)-Math.max(58,prev-a.base));
if(s.fieldMetres>=a.target)return win()
}else if(!mark){
if(!s.air&&(a.id!==6||z>150&&s.speed>3))return win()
}else{
const [p,lane]=mark,window=a.id===6?15:a.id===1?9:0;
if(z>p+window&&(window||prev>=a.base+p))return miss();
if(z>=p-window&&Math.abs(x-lane)<=(a.id===3?2.42:2.1)&&
(a.id===3?s.loft>.2:!s.air&&(a.id===6?s.stop:a.id!==1||s.speed<10))){
s.chime++;s.fieldHits++;
if(s.fieldHits===a.marks.length&&a.id!==3&&a.id!==6)return win()
}
}
if(z>=a.end)return miss()
}

function begin(s,p){
if(s.week!=null)return;
s.trailMemory=((p?.trailMemory|0)&63)|(p?.locals?.[0]>0?LETTER:0)|(p?.rescues?FOX:0)|((p?.passMarks&1)?LENS:0);
s.fieldBadges=(p?.fieldBadges|0)&255;s.fieldActive=false;s.fieldStage=s.fieldPaid=-1;
s.memoryStart=s.trailMemory;s.keepsake='';
s.bellReceipt='';s.tunes=0;s.bellWins=0;s.bellStage=-1;s.bellGate=0;s.bellPaid=-1;
s.postFlight=null;s.starVisit=-1;s.foxVisit=-1;s.bellRelay=0;s.relayWins=0
}
function settle(s,p){
if(s.week!=null||s.trailMemory==null)return;
p.trailMemory=(p.trailMemory|s.trailMemory)&63;
p.tunes=(p.tunes|s.tunes)&255;
p.fieldBadges=(p.fieldBadges|s.fieldBadges)&255
}
function stamp(s,flag,name){
if(s.trailMemory&flag)return;
s.trailMemory|=flag;s.keepsake=name
}
function jumpCue(s){
if(s.fieldActive&&!s.air&&s.fieldStage===journeyStage(s.d)){
const a=outing(s.fieldStage),mark=a?.marks[s.fieldHits];
if(a?.id===3&&mark){
const hold=Math.ceil(a.base+mark[0]-s.d-releaseDistance(s));
return hold>0?'按住跳　·　再滑 '+hold+' m 松手':'现在松手！'
}
}
if(!s.bellGate||s.air||s.bellStage!==journeyStage(s.d))return '';
const g=clearing(s.bellStage)?.gates[s.bellGate];
if(g?.action!==2||g.d<s.d)return '';
const hold=Math.ceil(g.d-s.d-releaseDistance(s));
return hold>0?'按住跳　·　再滑 '+hold+' m 松手':'现在松手！'
}
function resumeCue(s,jump,stage,z){
if(s.trailMemory==null||s.week!=null||s.fall||s.rockD||s.hunt||s.rescueReady||s.rescueUntil>s.t)return '';
const line=clearing(stage);
if(!line)return fieldCue(s,outing(stage),z,jump);
if(s.bellPaid>=stage)return '';
if(z<58&&!s.errand&&!s.air)return '← '+line.name+(stage<=9?'　直行略过　':'　/　')+sightTasks[stretch(stage).place]+' →';
if(s.bellStage!==stage||!s.bellGate)return '';
const m=line.gates[s.bellGate],gap=Math.ceil(m.d-s.d),dx=m.x-s.x;
if(gap<=0)return '';
const aim=Math.abs(dx)>m.r*.77?(dx<0?'← ':'→ '):'';
const step=m.action===1?(jump==='跳'?'↑ 上推收身':'按 W 收身'):m.action===2?
(s.air?'接住星光':m.d-s.d>releaseDistance(s)?'按住'+jump+'蓄力':'松开'+jump+'！'):'穿风铃';
return aim+step+'　'+gap+' m　'+(s.bellGate-1)+'/3'
}
function playLine(s,prev,stage){
const a=clearing(stage);
if(!a||s.bellPaid>=stage)return;
if(s.bellStage!==stage){
const m=a.gates[0];
if(prev>=m.d||s.d<m.d||s.air||s.errand||s.sight===1||Math.abs(s.x-m.x)>m.r)return;
s.bellStage=stage;s.bellGate=1;s.chime++
}
const g=a.gates[s.bellGate];
if(!s.bellGate||s.d<g.d)return;
if(prev>=g.d){s.bellGate=0;return}
if(Math.abs(s.x-g.x)>g.r||g.action===1&&(s.tuck<.48||s.air)||g.action===2&&s.loft<.22){
s.bellGate=0;
note(s,'风铃渐远',Math.abs(s.x-g.x)>g.r?'对准两根青色标杆之间':g.action===2?'跳起来接住星光':g.action===1?'上推收身穿过矮门':'从铃穗中间滑过',1.4);
return
}
s.chime++;
if(++s.bellGate<=3)return;
s.bellGate=0;s.bellPaid=stage;s.bellWins++;s.travelBonus+=25;
s.bellRelay=stage;s.keepsake=a.name;s.tunes|=1<<a.mode;
markMoment(s,7,a.name,'vista');
if(s.air)s.bellReceipt=a.name;
else note(s,a.name+'　✓','雪币 +25　·　带着铃音继续滑',1.7)
}
function step(s,prev){
if(s.week!=null||s.trailMemory==null||s.d<prev)return;
if(s.d===prev&&!(s.fieldActive&&s.stop))return;
if(s.fall||s.finished||s.hunt||s.rockD||s.rescueReady||s.rescueUntil>s.t){
s.bellReceipt='';s.bellGate=0;s.fieldActive=false;return
}
if(s.bellReceipt&&!s.air){
note(s,s.bellReceipt+'　✓','稳稳落地　·　雪币 +25',1.7);
s.bellReceipt=''
}
const stage=journeyStage(s.d),v=stretch(stage);
if(s.locals?.[0])stamp(s,LETTER,'小川的邮戳');
if(s.foxSaved||s.foxWins)stamp(s,FOX,'白尾认得你了');
const path=routeAt(s.d);
if(path?.lane==='high'&&s.d>=path.at+2&&prev<path.at+2&&!(s.trailMemory&LENS)&&s.clearLap===Math.floor(stage/6)&&Math.abs(s.x-6)<3.6){
stamp(s,LENS,'蓝冰透镜');note(s,'峡谷飞越','捡到蓝冰透镜　·　补给到手',1.65)
}
if(s.passMarks&1)stamp(s,LENS,'蓝冰透镜');
if((s.trailMemory&(LETTER|LENS))===(LETTER|LENS)&&!s.postFlight&&s.trainPass&&s.d>=s.trainPass.bridge-35&&prev<s.trainPass.bridge-35){
const {bridge,at,speed}=s.trainPass,x=-112+(s.t-at)*speed;
if(x>=-76&&x<=106&&(!(s.memoryStart&LIT)||snowHash(stage,187)%4===0)){
s.postFlight={bridge,x};stamp(s,LIT,'第三扇窗亮了');
markMoment(s,8,'车窗飞来一封信','vista')
}
}
if(s.fieldActive&&s.fieldStage!==stage)s.fieldActive=false;
if(v.place>=0){
if(clearing(stage))playLine(s,prev,stage);
else follow(s,prev,stage)
}
if(s.bellRelay&&stage>s.bellRelay&&s.passStage===stage&&s.passDone&&!s.passFailed&&s.passHits===v.pass?.marks.length){
s.bellRelay=0;s.relayWins++;s.travelBonus+=40;
s.keepsake='风铃回响 · '+passageNames[v.pass.id];
note(s,passageNames[v.pass.id]+'　✓','风铃回响　·　额外 +40 雪币',1.65)
}
if(v.rest){
const base=legStart(stage),at=base+35;
if(prev>=at||s.d<at||Math.abs((s.reunion?.at??-999)-at)<=145)return;
if(s.foxVisit<0&&(s.trailMemory&FOX)&&snowHash(stage,793)%5<3){
s.foxVisit=stage;
if(s.memoryStart&FOX)stamp(s,FAMILY,'白尾带来了幼狐');
markMoment(s,8,s.trailMemory&FAMILY?'林间一家':'白尾同行','vista')
}else if(s.starVisit<0&&(s.relayWins||(s.trailMemory&STARS)&&snowHash(stage,818)%5===0)){
s.starVisit=stage;stamp(s,STARS,'风铃化成了星光');markMoment(s,8,'风铃星雨','vista')
}
}
}
function memory(s){
if(s.trailMemory==null||s.week!=null)return '';
if((s.trailMemory&LIT)&&!(s.memoryStart&LIT))return '第三扇窗亮了';
if(s.keepsake)return s.keepsake;
return ''
}
function journal(p){
const m=p?.trailMemory||0,parts=[];
if(m&LIT)parts.push('车窗回信');
else if((m&(LETTER|LENS))===(LETTER|LENS))parts.push('邮戳和透镜');
else if(m&LETTER)parts.push('山口邮戳');
else if(m&LENS)parts.push('蓝冰透镜');
if(m&FAMILY)parts.push('白尾一家');
else if(m&FOX)parts.push('白尾同行');
if(p?.tunes)parts.push((m&STARS?'星雨':'风铃')+' '+p.tunes.toString(2).replace(/0/g,'').length+'/8');
return parts.join(' · ')
}
const lookout=i=>stretch(i).rest?legStart(i)+107:null;
return {region,district,outing,lineX,lookout,begin,step,settle,clearing,releaseDistance,jumpCue,resumeCue,memory,journal,marks:{LETTER,LENS,LIT,FOX,FAMILY,STARS}}
}

function whiteArcWayside({inAdventure,trailStories,mountainFolk,meeting,trailJob,takeErrand,snowHash,journeyStage,quietSlope,stretch,legStart,legSpan,
centerAt,halfAt,slopeAt,clamp,abs,smooth,approach,mix,resetSurges,bank,note,blank,
courierStep,trekStep,canHeal,restoreHeart,gain,savedLodge,profile,store,journey}){
function roadsideClear(s){
return inAdventure()&&!s.finished&&s.hearts>0&&!s.fall&&!s.air&&!s.onBox&&
!s.hunt&&!s.rockD&&!s.glide&&!s.rideLift&&!s.impact&&!s.freeze&&!s.rescueReady&&!(s.rescueUntil>s.t)
}
function availablePost(s){
if(!s.locals||s.errand||s.parking||s.visit||!roadsideClear(s)||quietSlope(s.d))return null;
const a=meeting(Math.floor(journeyStage(s.d)/6)),gap=a.at-s.d;
if(!a.offers.length||gap>100||gap< -32||s.d>a.fork-35||s.rescueLedger?.at>=a.at)return null;
return (gap>=0&&s.lastPost<a.lap||gap<=0&&s.missedPost===a.lap)?a:null
}
function talkToPost(s,a=availablePost(s)){
if(!a||a!==availablePost(s))return false;
const choices=a.offers.slice().sort((l,r)=>l.side-r.side).map(o=>({...o,job:trailJob(s,a,o.id)}));
const preferred=s.x>centerAt(s.d)+1?1:-1;
s.visit={kind:'talk',at:a.at,choices,pick:Math.max(0,choices.findIndex(o=>o.side===preferred))};
return true
}
function closePost(s,accept){
const v=s.visit;
if(v?.kind!=='talk')return false;
const j=v.choices[v.pick].job;
s.visit=null;s.lastPost=j.lap;s.missedPost=null;
if(accept)takeErrand(s,j);
else note(s,'下次见','顺坡继续滑行',1.1);
s.old=blank();s.stop=false;
return true
}
const lodgeNames=['松灯驿站','雾松木屋','云海驿站','听雪小屋','星火驿站','北风木屋'];
const hutPlaces='晚照 逐星 雪铃 听松 照夜 松岚 云杉 晨雾 月白 霜华 长风 鹿鸣 银枝 初晴 青松 云帆 晴川 飞羽 望月 萤火 望舒 新雪 落霞 追光'.split(' ');
const hutTypes='驿站 木屋 山舍 小屋 客栈 暖阁 旅舍 小筑'.split(' ');
function lodgeName(index){
if(index<lodgeNames.length)return lodgeNames[index];
const n=index-lodgeNames.length,group=Math.floor(n/24),key=snowHash(group,9121);
const stride=[5,7,11,13,17,19][key%6];
const place=((n%24)*stride+2*((key>>>8)%12))%24;
return hutPlaces[place]+hutTypes[(group+snowHash(place,9591))%8]
}
function lodgeSite(stage){
if(stage<0||!stretch(stage).rest)return null;
const span=legSpan(stage),at=legStart(stage)+(stage===4?160:Math.min(span-142,Math.round(span*.54)));
return {stage,at,name:lodgeName(Math.floor(stage/12))}
}
function lodgeLane(d){return centerAt(d)+halfAt(d)-2.85}
function lodgePorch(d){
let bank=-Infinity;
for(let i=0;i<=15;i+=3)bank=Math.max(bank,centerAt(d+i)+halfAt(d+i));
return bank+2.4
}
function nearLodge(s){
if(s.week!=null||s.visit||s.d<1380||s.finished||!inAdventure())return null;
const stage=journeyStage(s.d);
const site=lodgeSite(stage)||lodgeSite(stage+1);
if(!site||!quietSlope(s.d)||site.at<=s.lastLodge||site.at<=s.rescueLedger?.at)return null;
const left=site.at-s.d;
return left>210||left<Math.max(6,s.speed*s.speed/18,Math.abs(s.x-lodgeLane(s.d))*2.1)?null:site
}
function pullOver(s,site=nearLodge(s)){
if(!site||!roadsideClear(s)||s.parking||site.at!==nearLodge(s)?.at)return false;
s.parking={...site};return true
}
function leaveLane(s){
if(!s.parking)return;
s.lastLodge=s.parking.at;s.parking=null;s.stop=false;s.old=blank();
note(s,'继续滑行','已离开驿站引道',1.05)
}
function lodgeApproach(s,u,dt){
if(s.visit)return true;
if(s.week!=null||s.d<1380)return false;
let p=s.parking;
if(!p){
if(u.x<.32&&u.y<.6)return false;
const a=nearLodge(s);
if(!a||a.at-s.d>77||a.at-s.d<8||abs(s.x-lodgeLane(s.d))>1.78||!pullOver(s,a))return false;
p=s.parking
}
if(!roadsideClear(s)||s.d>p.at){s.parking=null;return false}
if(u.x<-.55){leaveLane(s);return false}
const left=p.at-s.d;

if(p.start==null){
p.start=s.d;p.offset=s.x-centerAt(s.d);
p.cruise=clamp(s.speed,15,21);
p.brake=Math.max(4.35,s.speed*s.speed/(2*left));
p.merge=Math.min(left,Math.max(54,Math.min(109,.59*left)));
s.charging=s.foot=s.boost=s.lineBoost=s.burst=s.tuck=s.flatRun=s.danger=s.stumble=s.autoTurn=s.press=s.pivot=0;
s.hazard=s.warning='';s.stop=false;resetSurges(s);bank(s)
}
const prev=s.d,x=s.x,v=s.speed;
const fraction=clamp((s.d-p.start)/p.merge);
const pace=Math.min(p.cruise,Math.sqrt(2*p.brake*left));
s.speed=v<pace?Math.min(pace,v+dt*4.3):Math.max(pace,v-dt*Math.max(p.brake,v*v/Math.max(.1,2*left)));
const advance=Math.min(left,dt*(s.speed+v)*.5/Math.hypot(1,slopeAt(s.d)));
s.d+=advance;
const lane=lodgeLane(s.d),offset=lane-centerAt(s.d);
const k=smooth(0,.94,(s.d-p.start)/p.merge);
s.x=centerAt(s.d)+clamp(mix(p.offset,offset,k),-halfAt(s.d)+1,halfAt(s.d)-1);
s.yaw=approach(s.yaw,Math.atan2(s.x-x,Math.max(.001,advance)),10,dt);
s.edge=approach(s.edge,(1-fraction)*.24,7,dt);
s.low=approach(s.low,left<27?.85:.22,7,dt);
s.slip=approach(s.slip,1.12*smooth(31,0,left),6,dt);
s.tactic=left>50?'靠右进站':'靠站减速';s.old=blank();s.t+=dt;s.tipT-=dt;s.safe=Math.max(0,s.safe-dt);
s.snowTicks++;s.snowMeters+=advance;s.gap=Math.min(60,s.gap+advance);
if(s.d>prev){courierStep(s,prev);trekStep(s,prev,u);trailStories?.step(s,prev)}
if(p.at-s.d<.018){
s.snowMeters+=p.at-s.d;s.d=p.at;s.x=lodgeLane(p.at);s.speed=s.yaw=s.drive=s.rollOver=s.low=s.edge=s.boostFX=0;
s.stop=true;s.slip=1.28;s.tactic='停稳';s.parking=null;s.lastLodge=p.at;
s.visit={kind:'door',at:p.at,name:p.name,stage:p.stage,tea:false,bread:false}
}
return true
}
function waysidePrompt(s){
if(s.parking)return ['cancel','取消靠站',s.parking.at-s.d>50?'沿引道进站':'正在减速',Math.ceil(s.parking.at-s.d)];
const site=nearLodge(s);
if(site&&roadsideClear(s)){
const left=Math.ceil(site.at-s.d);
return ['dock','靠右进站',site.name,left]
}
const a=availablePost(s);
if(!a)return null;
return ['talk','停下聊聊',a.offers.map(o=>mountainFolk[o.id][0].slice(-2)).join(' · '),Math.ceil(a.at-s.d)]
}
function visitAction(s,key){
if(key==='talk')return talkToPost(s);
if(key==='dock')return pullOver(s);
if(key==='cancel'){leaveLane(s);return true}
return false
}
function settleAtRoadside(s){
if(s.visit)return true;
if(!s.stop)return false;
const a=availablePost(s);
return a&&abs(s.d-a.at)<=24&&talkToPost(s,a)
}
function hutMenu(s){
const v=s.visit;
return {water:v.tea?'喝过了':'喝热水',food:v.bread?'吃过了':'吃面包',
waterNote:v.tea?'热乎起来了':s.energy<100?'冲刺能量 +30':'冲刺能量已满',
foodNote:v.bread?'每站一份':canHeal(s)?'恢复 1 颗心':s.energy<100?'冲刺能量 +40':'体力已满'}
}
function haveSnack(s,food){
const v=s.visit;
if(v?.kind!=='hut'||!['tea','bread'].includes(food)||v[food])return;
v[food]=true;v.confirm=false;
if(food==='bread'&&restoreHeart(s)){
v.message='刚出炉的面包，恢复了 1 颗心'
}else{
const old=s.energy;
gain(s,food==='tea'?30:40);
v.message=(food==='tea'?'喝了杯热水':'吃了块面包')+(old===s.energy?'，歇一会儿吧':'　·　冲刺能量 +'+(s.energy-old))
}
}

function saveBreak(s){
const v=s.visit;
if(v?.kind!=='hut'||s.finished||s.week!=null||s.hearts<=0)return false;
const replacing=!!savedLodge()&&!v.returning;
if(replacing&&!v.confirm){
v.confirm=true;v.message='已有另一趟存档，再点一次替换';return false
}
const save=profile(),prev=save.hutStay;
const ride={...s,old:blank(),visit:{kind:'hut',stage:v.stage,at:v.at,name:v.name,tea:v.tea,bread:v.bread}};
try{
save.hutStay=JSON.parse(JSON.stringify({version:1,sport:save.sport,...journey(),ride}));
if(savedLodge()&&store())return true
}catch{/* A corrupt snapshot must not destroy an earlier break. */}
if(prev)save.hutStay=prev;else delete save.hutStay;
v.message='保存失败，请检查本机空间后重试';v.confirm=false;return false
}
function departLodge(s){
const v=s.visit;
if(!v||v.kind==='talk')return false;
if(v.returning){
const save=profile(),previous=save.hutStay;
delete save.hutStay;
if(!store()){
save.hutStay=previous;v.message='无法写入存档，请检查空间后重试';return false
}
}
s.visit=null;s.stop=false;s.speed=6;s.slip=0;s.yaw=-.13;s.old=blank();s.safe=Math.max(s.safe,1.1);
note(s,'重新出发',s.errand?'继续委托　·　'+s.errand.name:'向左汇入主道',1.5);
return true
}
function visitChoice(s,key){
const v=s.visit;
if(!v)return;
if(v.kind==='talk'){
if(key==='accept'||key==='skip'){closePost(s,key==='accept');return 'ride'}
if(key==='person0'||key==='person1'&&v.choices.length>1)v.pick=Number(key.slice(-1));
}else if(key==='enter'&&v.kind==='door')v.kind='hut';
else if(key==='depart'){if(departLodge(s))return 'ride'}
else if(v.kind==='hut'){
if(key==='save'){if(saveBreak(s))return 'home'}
else if(key==='fresh'&&v.returning)return 'fresh';
else haveSnack(s,key)
}
return 'redraw'
}
function roadDirection(p){
if(!p)return '';
if(p[0]==='talk')return p[3]<=0?'刚刚路过　·　还可以聊聊':'滑过金信封也能接单　·　直行略过';
if(p[0]==='cancel')return '自动靠站中　·　向左推杆取消';
return p[3]>110?'前方驿站　·　休息 / 补给 / 存档':'滑入右侧蓝道　·　直行通过'
}
return {lodgeSite,lodgeLane,lodgePorch,waysidePrompt,lodgeApproach,visitAction,visitChoice,settleAtRoadside,roadDirection,hutMenu}
}

function whiteArcTrailArt({T,Batch,geoMat,sculptHead,oval,joint,profileMesh,contactPatch,animalRig,runningRig,
col,dim,snowWhite,white,navy,steel,amber,PI,TWO,mix,smooth,sg,abs,clamp,wildlife,
snowHash,centerAt,heightAt,halfAt,slopeAt,legAt,chalet,crossingDeck,guestCount,guestPose,attr,sightMarks,sightLane,vapourMat,snowMat,swellHeight,journeyStage,jetTime,episodePos,fractureRate,classCount,quietSlope,appearance,
scene,shader,cam,dust,smallDevice,depthBase,pursuitStart,trailStories,mountainGroup,mountainX,meeting,lodgeSite,lodgeLane,lodgePorch,distanceText,missionRules,routeHint,hutMenu,replyAt,passTarget,passTide,forkFan,fanOf,forkChoice,forkSpan,forkRun,forestKit,trainShift,floeX,iceBeds,airKit,medLimit,aidCase,
activePass,basinOpening,expedition,rand,rockFace,rollerX,scenerySeam,snowSpur,sunsetMetre,trailLand,trailSeam,treeLine,localFeatures}){
function selfieTrim(patch){
function lock(x,y,z,r,n=14,m=7){
patch(59,m,n,(u,t)=>{
const a=u*TWO,w=r(t);
return [x(t)+w*Math.sin(a),y(t),z(t)+w*.81*Math.cos(a),u,t]
})
}
lock(()=>0,t=>71-188*t,t=>-18-19*t,t=>101-29*t**5,10,24);
lock(()=>0,t=>79-49*t,t=>-7+4*t,t=>120-t*21,6,24);
patch(59,32,3,(u,v)=>{
const a=u*TWO,r=1-.29*v;
return [131*r*Math.sin(a),66-22*v-4*Math.sin(a)**2,154*r*Math.cos(a)-8,u,v]
});
for(let i=0;i<5;i++){
const phase=i*1.26;
lock(t=>64+99*smooth(.04,.63,t)+13*Math.sin(t*11+phase*.28)+10*Math.cos(phase),
t=>-39-t*(371+24*Math.cos(phase)),
t=>2+77*smooth(.02,.48,t)+18*smooth(.52,.8,t)+9*Math.cos(10*t+phase)+8*Math.sin(phase),
t=>(i===0?23:17)*(1-t**3),19,7)
}
for(let i=0;i<6;i++){
const a=i*TWO/6;
lock(t=>19+30*t+22*Math.sin(a+1.3*t)+t*19*Math.sin(t*6+a),
t=>-44-t*(345+34*Math.sin(a)),
t=>-66-110*smooth(0,.53,t)+18*Math.cos(a+1.4*t)+19*Math.sin(t*5),
t=>(23+8*Math.cos(6*t+a))*(1-t**3),18,8)
}
for(const s of [-1,1]){
lock(t=>s*(62+18*Math.sin(PI*t*.82)),t=>66-199*t,
t=>83-74*t,t=>26-9*t-17*t**5,13,10);
for(let i=0;i<4;i++){
const offset=4*i+(s<0?2:0);
lock(t=>s*(37+39*Math.sin(2.94*t)+21*t-5*t*t+offset),
t=>64-(211-i*20+7*s)*t,
t=>118-44*Math.sin(2.98*t)-offset*.74,
t=>(i===0?8:i===1?5:2.6)*(1-t*t),18,6)
}
patch(60,20,17,(u,t)=>{
const a=u*TWO,fold=s>0?smooth(.38,1,t):0;
const w=Math.sqrt(1-t*t)*(29+19*Math.sin(t*2.86));
return [s*(51+47*t+34*fold)+w*Math.sin(a),142+207*t-39*fold,
-20-18*Math.sin(t*3.7)+37*fold+w*.68*Math.cos(a),Math.cos(a),t]
});
patch(61,12,8,(u,t)=>{
const a=u*TWO,r=7*Math.sin(t*PI);
return [s*102+r*Math.cos(a),-93-17*t,44+r*Math.sin(a)]
})
}
}
const selfieSurface=`
uniform vec3 expression;
vec3 trimColour(float part,vec2 uv,vec3 n,vec3 e,float diffuse,float rim,float spec){
if(part==59.){
float f=uv.x*6.283185;
float fine=1.-smoothstep(.013,.09,fwidth(uv.x));
float fibre=.63+.19*sin(26.*f+uv.y*5.)+.18*sin(47.*f-uv.y*8.);
float sheen=pow(clamp(dot(n,normalize(vec3(-.31,.65,.68))),0.,1.),6.);
vec3 espresso=vec3(.156,.082,.084)*(.61+.73*diffuse);
espresso+=vec3(.17,.091,.056)*sheen+vec3(.081,.095,.115)*rim;
return espresso*(1.+.42*fine*(fibre-.43))+.105*spec;
}
if(part==60.){
float velvet=smoothstep(.625,.74,uv.x)*smoothstep(.14,.23,uv.y)*(1.-smoothstep(.89,.965,uv.y));
vec3 felt=mix(vec3(1.,.935,.956),vec3(1.,.27,.52),velvet);
return felt*(.72+.31*diffuse-.12*velvet)+.11*rim+.05*spec;
}
return vec3(1.,.81,.76)*(.43+.52*diffuse+.38*rim)+1.2*spec;
}
vec3 eyes(vec3 skin,vec2 uv){
float x=abs(uv.x),y=uv.y,side=sign(uv.x);
float aa=clamp(.5*fwidth(y),.32,3.5);
float wink=max(expression.y,expression.z*step(0.,uv.x));
float a=(x-33.)/18.8,b=y-11.5+1.55*a;
float k=max(0.,1.-a*a),outer=1.-smoothstep(.85,1.08,abs(a));
float upper=-7.36*pow(k,.74),lower=(5.57-.96*expression.x)*pow(k,.82);
float crease=1.6-4.3*k;
lower=mix(lower,crease,wink);upper=mix(upper,crease,wink);
float lid=(1.-smoothstep(-aa,aa,max(upper-b,b-lower)))*outer*(1.-wink);
vec3 ink=vec3(.125,.056,.079);
float shadow=spot(vec2((x-36.)/20.,(b+4.)/10.));
vec3 c=skin*mix(vec3(1.),vec3(.886,.647,.627),shadow);
float line=bell((b-lower-.66)/(aa+.87));
c*=1.-outer*(.22*line+.14*bell((b-lower-4.7)/1.9));
c+=vec3(.108,.062,.056)*spot(vec2((x-32.)/14.,(b-lower-2.6)/2.4));
float browT=(x-34.)/24.,brow=y+10.4-3.9*browT*browT+1.7*browT+1.9*expression.x;
float width=(.98+1.4*bell((browT+.26)/.72))*(1.-smoothstep(.49,1.07,browT));
float arch=(1.-smoothstep(width-aa,width+aa,abs(brow)))*smoothstep(-1.1,-.59,browT)*(1.-smoothstep(.82,1.06,browT));
c=mix(c,vec3(.20,.092,.08),.89*arch);
vec2 eye=vec2(x-31.9,y-10.67);
float radius=length(eye);
vec3 white=vec3(.903,.824,.805)*(.69+.31*smoothstep(-6.,3.,b));
vec3 iris=mix(vec3(.087,.032,.054),vec3(.44,.224,.132),smoothstep(-3.,5.,b));
iris*=1.-.69*smoothstep(5.0,7.35,radius);
iris=mix(iris,vec3(.049,.022,.037),1.-smoothstep(3.,4.3,radius));
vec3 ball=mix(iris,white,smoothstep(7.36-aa,7.36+aa,radius));
ball+=.97*spot((eye+vec2(2.4*side,2.25))/1.68)+.61*spot((eye-vec2(3.9*side,1.7))/.88);
c=mix(c,ball,lid);
c*=1.-.21*outer*bell((b-upper+3.5)/1.14);
float lash=b-upper+.38+max(a-.84,0.)*14.;
float stroke=mix(.51,1.27,smoothstep(-.95,.54,a))*(1.-smoothstep(.87,1.26,a));
c=mix(c,ink,(1.-smoothstep(stroke-aa,stroke+aa,abs(lash)))*smoothstep(-1.03,-.69,a)*(1.-smoothstep(1.1,1.27,a)));
float lashes=0.;
for(int i=0;i<3;i++){
float j=float(i);
float t=(a-.51-.133*j)/.155;
float browEdge=lash-.68-2.3*t;
lashes+=smoothstep(-.25,.26,t)*(1.-smoothstep(.61,1.,t))*bell(browEdge/(.48+aa));
}
c=mix(c,ink,.63*min(lashes,1.)*(1.-smoothstep(.5,2.,aa)));
return c;
}
`;
const selfieHeads=[];
function portraitHead(pivot,raised){
const i=Number(raised);
if(!selfieHeads[i]){
const model=selfieHeads[i]=sculptHead(true,{raised,trim:selfieTrim,surface:selfieSurface});
const u=model.material.uniforms;
u.expression={value:new T.Vector3()};
u.helmetTone.value.set(.994,.848,.912);u.shellOn.value=1;
u.visorTone.value.set(1.,.238,.43);u.visorOn.value=1
}
const model=selfieHeads[i],head=new T.Mesh(model.geometry.clone(),model.material);
const look=new T.Group();pivot.add(look);look.position.y=1.54;
head.position.set(0,.102,-.014);head.rotation.y=-PI*.5;
look.userData.expression=new T.Vector3();
head.onBeforeRender=()=>{
head.material.uniforms.expression.value.copy(look.userData.expression);head.material.uniformsNeedUpdate=true
};
look.add(head);
return look
}
function portraitArm(b,shoulder,elbow,hand,skin){
const a=new T.Vector3(...shoulder),e=new T.Vector3(...elbow);
const first=e.clone().sub(a),next=new T.Vector3(...hand).sub(e);
const u=first.clone().normalize(),v=next.clone().normalize();
const side=new T.Vector3().crossVectors(u,v).normalize();
const normal=new T.Vector3(),n=16;
let prev=-1;
function ring(origin,tangent,r){
const across=new T.Vector3().crossVectors(tangent,side);
const start=b.pos.length/3;
for(let j=0;j<n;j++){
const angle=TWO*j/n;
normal.copy(side).multiplyScalar(Math.cos(angle)).addScaledVector(across,Math.sin(angle));
b.pos.push(origin.x+r*normal.x,origin.y+r*normal.y,origin.z+r*normal.z);
const l=.845+.167*normal.y+.087*normal.x-.076*normal.z;
b.rgb.push(skin[0]*l,skin[1]*l,skin[2]*l);b.uv.push(0,0);
const k=(j+1)%n;
if(prev>=0)b.idx.push(prev+j,prev+k,start+k,prev+j,start+k,start+j)
}
prev=start
}
for(const [t,r] of [[-.23,.008],[-.19,.041],[-.11,.059],[0,.068],[.13,.065],
[.31,.055],[.54,.052],[.73,.047],[.84,.044]])ring(a.clone().addScaledVector(first,t),u,r);
for(const t of [.18,.39,.61,.82]){
const o=e.clone().addScaledVector(u,-.043*(1-t)**2).addScaledVector(v,.043*t*t);
ring(o,u.clone().lerp(v,t).normalize(),.045)
}
for(const [t,r] of [[.17,.044],[.29,.045],[.47,.041],[.62,.035],[.83,.031]])ring(e.clone().addScaledVector(next,t),v,r)
}
function portraitRider(b,f,pivot,rose){
const ink=col(0x291f33),shell=col(0xffeff5),blush=col(0xffaccc),plum=col(0x89375f);
const skin=col(0xffbda4),shadow=col(0xcb806d),chrome=col(0xeabca0);
const ring=(rows,tone,n=16)=>profileMesh(b,1,rows,tone,n);
const line=(pts,w,c)=>{for(let i=1;i<pts.length;i++)b.tube(pts[i-1],pts[i],w,c,true)};
const snowPants=f.side>0?col(0xf8c5d5):col(0xf58cb2);
const band=dim(rose,.71),phoneArm=new Batch(),wave=f.side>0;
const armOrigin=[.161,1.402,-.012];
for(const a of [-1,1]){
const x=a*.244,k=a>0?.186:-.197,z=a>0?-.056:-.181;
const rows=[[x,.278,0,.104,.124,band],[x,.332,-.002,.104,.117],[x,.36,-.006,.111,.123],
[x-.005,.401,z*.31,.095,.104],[mix(x,k,.68),.536,z*.81,.085,.099],
[k,.597,z,.082,.098],[k,.629,z,.084,.101],[k,.649,z+.002,.083,.096],
[mix(k,a*.109+.039,.49),.791,z*.45,.097,.12],[a*.105+.039,.917,.008,.109,.141],
[a*.098+.039,.967,.008,.105,.127],[a*.096+.039,1.01,.008,.085,.099]];
ring(rows,snowPants);
const welt=rows.map(([u,v,w,h,r])=>[u+a*h*.92,v,w-r*.41]);
line(welt,.019,shell);line(welt.map(([u,v,w])=>[u-a*.009,v,w-.015]),.009,band);
line([[x-.067,.369,-.108],[x+.056,.357,-.109]],.009,dim(snowPants,.68));
}
ring([[.039,.868,.006,.11,.11],[.039,.917,.008,.205,.142],[.039,.966,.008,.211,.144],
[.038,1.022,.008,.184,.134],[.033,1.081,.008,.153,.112]],snowPants,20);
ring([[.035,1.036,.008,.181,.134],[.032,1.066,.008,.168,.123],[.032,1.079,.008,.163,.119,shell]],plum,20);
b.box(.032,1.041,-.125,.06,.034,.014,chrome);
b.box(.032,1.049,-.133,.036,.017,.008,ink);
for(const a of [-1,1])line([[.032+a*.094,1.02,-.108],[.036+a*.173,.948,-.079]],.011,band);
const top=[[.032,1.064,.008,.16,.118],[.028,1.116,.007,.145,.109],[.023,1.16,.003,.143,.108],
[.015,1.219,-.008,.155,.114],[.009,1.27,-.015,.172,.13],[.004,1.319,-.024,.182,.144],
[.002,1.352,-.021,.181,.14],[0,1.39,-.018,.166,.118],[0,1.44,-.01,.157,.098],[0,1.465,-.009,.096,.085]];
ring(top,rose,24);
ring([[.03,1.078,.008,.16,.119],[.029,1.097,.007,.154,.116]],blush,20);
profileMesh(b,1,[[0,1.446,.007,.071,.073],[0,1.49,.009,.053,.056,dim(skin,.89)],
[0,1.516,.009,.048,.053,dim(skin,.68)],[0,1.565,.01,.052,.055,dim(shadow,.65)]],skin,20,0);
ring([[0,1.441,-.006,.10,.091],[0,1.464,-.006,.084,.081],[0,1.477,-.006,.082,.08,shell]],plum);
line(top.map(([x,y,z,u,v])=>[x,y,z-v-.003]),.006,blush);
b.box(.001,1.405,-.138,.01,.025,.009,chrome);
for(const a of [-1,1]){
const panel=top.slice(0,-1).map(([x,y,z,u,v],i)=>{
const t=.57+.018*i+.087*Math.cos(.87*i);
return [x+a*u*t,y,z-v*Math.sqrt(1-t*t)-.002]
});
line(panel,.021,plum);line(panel.map(([x,y,z])=>[x-a*.012,y,z-.01]),.008,shell);
const limb=a>0?phoneArm:b;
const shoulder=a>0?armOrigin:[-.161,1.402,-.012];
const elbow=a>0?[.369,1.247,-.199]:wave?[-.382,1.295,-.134]:[-.341,1.2,.016];
const hand=a>0?[.495,1.386,-.464]:wave?[-.273,1.505,-.241]:[-.159,1.058,-.103];
const arm=t=>hand.map((v,k)=>mix(elbow[k],v,t));
portraitArm(limb,shoulder,elbow,hand,skin);
joint(limb,arm(.72),arm(.91),.046,.043,plum,10);
joint(limb,arm(.77),arm(.81),.047,.044,shell,10);
joint(limb,arm(.88),arm(1.19),.04,.043,ink,12);
joint(limb,arm(.98),[hand[0]-a*.038,hand[1]+.019,hand[2]-.042],.02,.016,ink,9);
if(a<0&&wave){
const tip=arm(1.14);
for(let j=0;j<2;j++){
const x=tip[0]-.033+j*.021;
joint(b,[x,tip[1]+.004,tip[2]],[x+.005,tip[1]-.005,tip[2]-.049],.014,.011,ink,9)
}
for(const sign of [-1,1]){
const u=[tip[0]+.014*sign+.013,tip[1],tip[2]];
joint(b,u,[u[0]+sign*.026+.006,u[1]+.085+sign*.004,u[2]-.012],.013,.011,ink,7)
}
}
line([[a*.158,1.374,-.093],[a*.13,1.425,-.082],[a*.12,1.455,-.058]],.015,shell)
}
const look=portraitHead(pivot,!wave);
const phone=[.926,1.717,-1.092];
phoneArm.tube([.451,1.349,-.405],phone,.018,ink,true);
joint(phoneArm,[.46,1.36,-.421],[.60,1.468,-.622],.018,.014,plum);
const p=(x,y,z)=>[phone[0]+.75*x-.66*z,phone[1]+y,phone[2]+.66*x+.75*z];
const screen=(w,h,z,tone)=>phoneArm.q(p(-w,-h,z),p(w,-h,z),p(w,h,z),p(-w,h,z),tone);
screen(.06,.111,0,plum);screen(.055,.105,-.004,blush);screen(.054,.101,.004,ink);
for(let j=0;j<2;j++)oval(phoneArm,...p(.032,.08-.033*j,-.008),.013,.013,.013,0,ink);
const reach=new T.Group();pivot.add(reach);reach.position.set(...armOrigin);
const raised=phoneArm.build(geoMat,reach);raised.position.set(...armOrigin.map(x=>-x));
const light=new Batch();
for(let j=0;j<4;j++){
const a=j*PI/4,x=Math.cos(a)*.102,y=Math.sin(a)*.102;
light.tube([-x,-y,.004],[x,y,.004],.014,white,true)
}
const flash=light.build(geoMat,raised);flash.position.set(...p(-.024,.077,-.015));
return {flash,reach,look}
}

function dressGuest(base,body,pivot,root,f,i){
const photo=f.role==='selfie',single=f.role==='torpedo',dash=f.role==='dash',board=photo||single;
const ivory=col(0xe2e0d9),black=col(0x141b27),rubber=col(0x273141),silver=col(0xb9c6c7);
const coat=photo?col(f.side>0?0xf13483:0xff549c):single?col(0x575081):dash?col(i?0x1984a9:0xca4228):col(0xe09826);
const trousers=single?col(0x223844):col(0x36405a);
const trim=col(0xffb046),pants=board||dash?body:new Batch();
const zip=ivory;
let flash,reach,look,spray,legs;
for(const side of [-1,1]){
const x=side*(board?.244:.196);
if(!board){
base.box(x,.037,0,.12,.048,1.67,black);
base.box(x,.078,0,.116,.018,1.67,coat);
base.tube([x,.08,-.825],[x,.162,-.997],.126,coat,true)
}
const toe=[x,.147,-.103];
base.box(x,.094,-.025,.183,.068,.374,black);
base.box(x,.167,-.027,.17,.026,.35,silver);
profileMesh(pants,1,[[x,.16,-.04,.079,.175],[x,.2,-.04,.086,.176],[x,.239,-.028,.089,.143],[x,.36,.004,.085,.111]],rubber,11);
for(let b=0;b<2;b++)pants.box(x,.226+b*.046,-.117+b*.023,.172,.021,.036,b?silver:black);
if(board){
base.box(x,.141,.15,.175,.198,.032,black);
base.tube(toe,[x,.27,.14],.029,black,true)
}
if(photo)continue;
const knee=[x+side*.022,.596,-.165],hip=[side*.126,.926,.025];
joint(pants,[x,.271,0],knee,.115,.105,trousers,11,true);
joint(pants,knee,hip,.116,.14,trousers,11,true);
joint(pants,[x,.283,0],[x,.347,-.029],.119,.116,dim(trousers,.76),10);
joint(pants,[x+side*.101,.724,-.086],[x+side*.048,.84,-.025],.02,.017,dim(trousers,.66),7);
const shoulder=[side*.189,1.361,-.011],elbow=[side*.357,1.11,.041];
const hand=single?[side*.307,.903,-.21]:[side*(dash?.453:.568),dash?1.013:1.29,-.196];
joint(body,shoulder,elbow,.107,.094,coat,11,true);joint(body,elbow,hand,.096,.07,coat,11,true);
const between=t=>hand.map((v,j)=>mix(elbow[j],v,t));
joint(body,between(.71),between(.78),.086,.082,trim,10);
joint(body,between(.93),between(1.03),.081,.078,black,10);
joint(body,between(.994),between(1.38),.069,.062,rubber,9);
joint(body,between(1.073),[hand[0]-side*.058,hand[1]+.017,hand[2]-.043],.038,.033,black,7);
if(!board){
const tip=[side*.793,.14,.918];
body.tube(hand,tip,.022,black,true);oval(body,...tip,.064,.015,.063,0,coat)
}
}
if(photo)({flash,reach,look}=portraitRider(body,f,pivot,coat));
else{
if(pants!==body)legs=pants.build(geoMat,root);
profileMesh(body,1,[[0,.817,.025,.213,.149],[0,.875,.041,.248,.188],[0,.921,.045,.245,.192],
[0,.946,.036,.242,.183],[0,1.012,.031,.235,.197],[0,1.072,.023,.219,.165],[0,1.119,.016,.216,.168],
[0,1.268,-.018,.237,.181],[0,1.34,-.016,.245,.183],[0,1.39,-.016,.234,.167],[0,1.44,-.02,.153,.143],[0,1.456,-.02,.087,.12]],coat,17);
profileMesh(body,1,[[0,.845,.04,.24,.179],[0,.874,.04,.252,.19],[0,.882,.04,.251,.193,black]],dim(coat,.7),16);
profileMesh(body,1,[[0,1.309,.028,.206,.143],[0,1.386,.055,.256,.21],[0,1.444,.071,.212,.19],[0,1.472,.093,.173,.156]],dim(coat,.8),14);
profileMesh(body,1,[[0,1.383,-.025,.139,.14],[0,1.452,-.045,.162,.158],[0,1.492,-.042,.142,.141]],rubber,14);
const seam=[[0,.86,-.151],[0,1.01,-.17],[0,1.072,-.147],[0,1.27,-.203],[0,1.45,-.211]];
for(let j=1;j<seam.length;j++)body.tube(seam[j-1],seam[j],.017,zip,true);
for(const side of [-1,1]){
body.tube([side*.137,.923,-.131],[side*.092,1.068,-.141],.014,rubber,true);
body.tube([side*.106,1.218,-.177],[side*.143,1.351,-.169],.009,zip,true)
}
const hat=black;
profileMesh(body,1,[[0,1.468,-.057,.081,.09],[0,1.508,-.066,.109,.124],[0,1.61,-.065,.135,.149],[0,1.719,-.05,.125,.125],[0,1.762,-.04,.04,.063]],black,16);
profileMesh(body,1,[[0,1.579,-.025,.152,.165],[0,1.636,-.027,.16,.178],[0,1.679,-.03,.162,.196],
[0,1.722,-.035,.151,.177],[0,1.772,-.036,.122,.146],[0,1.8,-.038,.086,.104],[0,1.818,-.039,.003,.004]],hat,18);
profileMesh(body,1,[[0,1.609,-.03,.16,.189],[0,1.655,-.03,.165,.188]],ivory,16);
for(const side of [-1,1]){
oval(body,side*.136,1.563,-.027,.033,.084,.066,0,black);
body.tube([side*.061,1.779,-.15],[side*.101,1.755,-.133],.017,rubber,true)
}
const lens=(j,t,offset=0)=>{
const a=j/8-1;
return [.154*a,1.627+.06*t-.017*a*a+.025*Math.exp(-a*a*21)*(1-t)*.5,-.239+.088*a*a+.018*t*t-offset]
};
for(let j=0;j<16;j++)for(let k=0;k<6;k++){
const u=k/3-1,v=(k+1)/3-1;
const tone=col([0x101b28,0x134e6d,0x1fa0bf,0x73daf0,0x3077a5,0x141f32][k]);
body.q(lens(j,u),lens(j+1,u),lens(j+1,v),lens(j,v),dim(tone,.8+.26*Math.cos(j*.43)))
}
body.tube(lens(4,.16,.005),lens(7,.18,.005),.009,white,true);
}
if(board){
base.box(0,.042,0,1.5,.052,.297,black);base.box(0,.092,0,1.505,.015,.296,coat);
for(const k of [-1,1]){
for(let i=0;i<5;i++){
const p=(j,s)=>[k*(.747+j*.028),.097+j*j*.0036,s*.148*Math.sqrt(1-(j/5)**2)];
base.q(p(i,-1),p(i,1),p(i+1,1),p(i+1,-1),i===4?black:coat)
}
base.box(k*.57,.104,0,.086,.009,.298,ivory)
}
}
if(!photo){
const dust=new Batch();
for(let k=0;k<17;k++){
const x=Math.sin(k*67)*.51,v=k*.069,t=k%4*.029+.055;
dust.q([x-.029,.027,v],[x+.032,.038,v],[x+.018,t,v+.072],[x,t+.014,v+.084],k%2?snowWhite:col(0xb9d1e3),-2,-2)
}
spray=dust.build(geoMat,root)
}
return {flash,reach,look,spray,legs}
}
function trailGuest(group,f){
const orange=col(0xcf431e),ink=col(0x162432),grey=col(0x617383),gold=col(0xffb93a);
const {role}=f;
for(let i=0;i<guestCount(f);i++){
const root=new T.Group(),b=new Batch();
group.add(root);root.visible=false;
const entry={root,i,f,trailGuest:true};
wildlife.push(entry);
if(role==='herd'){
entry.animal=animalRig(root,role,i===1?1:.82);
entry.animal.root.scale.setScalar(i===1?1:.845);
contactPatch(root,1.42,.64);continue
}
if(role==='log'){
const bark=col(0x5b4230),wood=col(0xe1ac71);
profileMesh(b,0,[[-2.82,.29,.042,.22,.233],[-2.25,.26,0,.23,.251],[-1,.26,.04,.237,.278],
[.32,.254,.018,.226,.228],[1.72,.279,-.04,.196,.193],[2.62,.27,.037,.139,.152]],bark,12,-3);
for(const [x,r] of [[-2.82,.221],[2.62,.133]]){
profileMesh(b,0,[[x,.28,.04,r,r],[x+sg(x)*.007,.28,.04,.002,.002]],wood,14);
for(let j=1;j<=3;j++)for(let k=0;k<13;k++){
const end=t=>[x+sg(x)*.01,.28+.249*j*r*Math.cos(t*TWO/13),.04+.249*j*r*Math.sin(t*TWO/13)];
b.tube(end(k),end(k+1),.007,bark)
}
}
profileMesh(b,0,[[-2.79,.46,.021,.018,.123],[-1.92,.474,0,.091,.157],[-1.5,.479,0,.08,.14],[.13,.468,0,.059,.201],[2.59,.393,.017,.022,.074]],snowWhite,10,-2);
for(const side of [-1,1]){
const p=[side*1.71,.67,side*.33];
joint(b,[side*1.47,.31,0],p,.067,.035,bark);
joint(b,p,[side*2.02,.73,side*.48],.034,.006,bark);
joint(b,p,[side*1.62,.82,side*.46],.028,.004,bark)
}
contactPatch(root,3.47,.61)
}else if(role==='plough'){
for(const s of [-1,1]){
const x=1.37*s;
b.box(x,.143,0,1.08,.859,4.23,ink);b.box(x,.07,0,1.24,.091,4.32,grey);
for(let j=0;j<5;j++)b.box(x,.159+.18*j,2.17,1.11,.063,.085,grey);
for(let j=0;j<19;j++)b.box(x,.973,j*.225-2,1.13,.106,.088,grey);
for(let i=0;i<6;i++)oval(b,1.842*s,.56,-1.74+i*.697,.123,.348,.358,0,col(0x303c46));
b.box(s*.916,1.37,1.62,.82,.26,.26,ink);
b.box(s*.916,1.408,1.76,.67,.18,.048,col(0xfff1b8));
joint(b,[s*.842,.79,.64],[s*1.46,.48,2.36],.094,.111,grey);
b.box(s*2.38,.17,2.53,.141,1.19,.58,orange)
}
b.box(0,.77,0,2.56,.84,3.44,orange);
b.box(0,1.42,.4,2.37,1.52,2.17,ink);b.box(0,1.71,.46,2.43,1.09,2.19,col(0x4a7291),-7);
b.box(0,2.83,.43,2.73,.206,2.49,orange);b.box(0,3.023,.37,2.45,.117,2.31,snowWhite,-2);
for(let j=-1;j<=1;j++)b.box(1.174*j,1.67,1.576,.103,1.194,.092,ink);
b.box(0,1.04,-1.321,2.18,.53,1.63,ink);
b.tube([-.83,1.27,-1.17],[-.83,2.72,-1.17],.166,grey,true);
b.box(0,.124,2.49,4.83,1.069,.16,col(0x677b8b),-5);
for(let k=0;k<9;k++)b.box(-2.32+k*.58,.173,2.588,.031,.8,.048,dim(grey,1.31));
for(const k of [-1,1]){
b.tube([k*.86,1.739,1.63],[k*.03,2.38,1.63],.037,ink,true);
b.box(k*1.48,2.22,.92,.304,.62,.227,ink);
b.tube([k*1.47,2.73,.87],[k*1.18,2.86,.84],.063,grey,true)
}
for(let j=0;j<17;j++)b.box(-2.26+j*.283,1.004,2.59,.285,.22,.04,j%2?ink:gold);
b.box(0,.113,2.66,4.91,.138,.29,col(0xc0cbd6));
const warn=new Batch();
b.box(.79,3.07,.51,.323,.17,.31,ink);warn.box(.79,3.23,.51,.221,.26,.221,gold);
entry.beacon=warn.build(geoMat,root);contactPatch(root,3.11,3.71)
}else{
for(const s of [-1,1]){
b.box(0,.061,s*.37,2.42,.115,.09,steel);
b.tube([1.19,.106,s*.37],[1.42,.312,s*.341],.087,grey,true);
for(const k of [-1,1])b.box(k*.81,.125,s*.355,.11,.211,.084,grey);
b.tube([-1.12,.447,s*.46],[1.17,.447,s*.46],.068,ink,true)
}
profileMesh(b,0,[[-1.26,.39,0,.128,.38],[-1.07,.334,0,.157,.504],[.94,.333,0,.16,.52],[1.43,.463,0,.094,.291]],orange,10);
b.box(0,.431,0,1.71,.25,.78,col(0xb8322f));
for(const x of [-.62,.62])b.box(x,.424,0,.112,.286,.795,ink);
b.box(0,.681,0,.493,.016,.138,white);b.box(0,.683,0,.137,.015,.51,white);
for(const s of [-1,1]){
b.box(0,.467,s*.398,.37,.075,.019,white);b.box(0,.405,s*.398,.08,.216,.019,white)
}
contactPatch(root,2.02,.839)
}
b.build(geoMat,root)
}
}
function moveTrailGuest(entry,s){
const {f,i,root,animal,beacon}=entry;
const {d,x,out}=guestPose(f,s,i);
root.visible=!out&&d>s.d-8&&d<s.d+132;
if(!root.visible)return;
root.position.set(x,heightAt(d)+.016,-d);root.rotation.x=Math.atan(slopeAt(d));
if(animal){
const gait=s.t*11.6+2.32*i;
animal.root.rotation.y=f.side>0?PI-.19:.19;
animal.root.position.y=.105*Math.max(0,Math.sin(gait));
runningRig(animal,gait,.51)
}else if(beacon)beacon.visible=Math.cos(s.t*11)>.03;
else if(f.role==='sled')root.rotation.y=f.side>0?PI-.484:.484
}
function buildGuest(group,f){
if(crossingDeck.includes(f.role))return trailGuest(group,f);
const single=f.role==='torpedo',photo=f.role==='selfie',dash=f.role==='dash',duck=f.role==='duck';
const lemon=col(0xffdf31),orange=col(0xff5925);
for(let i=0;i<(dash?2:1);i++){
const root=new T.Group(),pivot=new T.Group(),body=new Batch(),base=new Batch();
group.add(root);root.add(pivot);root.visible=false;
const shadow=col(0x6381a1);
let flash,reach,look,spray,legs;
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
({legs,flash,reach,look,spray}=dressGuest(base,body,pivot,root,f,i))
}
contactPatch(root,duck?1.52:photo||single?1.32:.76,photo||single?.531:1.48);
base.build(geoMat,root);body.build(geoMat,pivot);
wildlife.push({f,i,root,pivot,flash,reach,look,spray,legs})
}
}
function moveGuest({f,i,root,pivot,flash,reach,look,spray,legs},s){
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
}else if(f.role==='torpedo'){
root.rotation.y=1.51+f.side*(.52*smooth(45,9,p)-.42*smooth(64,86,p));
pivot.scale.y=.87+.022*wobble;
pivot.rotation.x=-.064;pivot.rotation.z=.052;
spray.rotation.y=-1.52;spray.scale.z=.83+.17*wobble
}else if(flash){
root.rotation.y=3.09;
pivot.rotation.z=.008*Math.sin(s.t*2.9);pivot.rotation.y=.045*Math.sin(s.t*1.93);
const ready=smooth(3,24,p),relax=smooth(57,74,p);
reach.rotation.x=-.27*(1-ready)-.19*relax+.014*Math.sin(s.t*2.7);
reach.rotation.y=.052*Math.sin(s.t*1.8);
const pose=smooth(17,30,p)*(1-smooth(44,61,p));
const blink=smooth(11,12.4,p)*(1-smooth(12.6,14.2,p));
const wink=smooth(27,32,p)*(1-smooth(36,40,p));
look.userData.expression.set(pose,blink,wink);
look.rotation.set(-.01+.74*reach.rotation.x-.013*pose,
-.669+reach.rotation.y+.035*(1-ready),f.side*(.047+.089*pose),'YXZ');
flash.visible=left>4&&p>=33&&p<35
}else{
const dash=f.role==='dash';
root.rotation.y=f.side*(dash?.47*smooth(48,13,p)-.57*smooth(63,88,p):.24+fall*1.09);
pivot.rotation.z=(dash?.095:.24)*wobble*(1-fall);
if(legs){
legs.rotation.x=fall*1.3;legs.position.y=.086*fall;
const tilt=fall*(1.3-1.03*smooth(25,42,p));
pivot.rotation.x=tilt;
pivot.position.set(0,.086*fall+.87*(Math.cos(legs.rotation.x)-Math.cos(tilt)),.87*(Math.sin(legs.rotation.x)-Math.sin(tilt)))
}else pivot.rotation.x=-.124;
spray.visible=dash||fall>0&&fall<1;
spray.scale.setScalar(dash?.58+.14*wobble:Math.sin(PI*fall)*1.4)
}
}
function wayside(b,group,n,k,emit){
const d=n+10,h=heightAt(d),z=-d,hash=snowHash(n,59);
const at=(s,v,u=d)=>centerAt(u)+s*(halfAt(u)+v);
const lamp=col(0xffc078),rust=col(0xb73f27),dark=col(0x263749),wood=col(0x6d4937);
const side=hash&1?1:-1;
const post=(x,y,z,H)=>{
b.box(x,y-.5,z,.16,H+.5,.17,dark);
b.box(x,y+H,z,.34,.52,.34,lamp);
b.box(x,y+H+.52,z,.51,.13,.51,dark);
emit(x,y+H+.19,z,3.1,[1,.49,.18])
};
if(k===9){
for(const s of [-1,1]){
for(let j=0;j<5;j++){
const seed=snowHash(n+j,s+58),u=n+j*4+.018*(seed%150),v=1.3+(seed>>>15)%57*.13;
const H=8.3+(seed>>>9)%80*.092,x=at(s,v,u),y=heightAt(u)+.15*v-.76;
const pt=(a,w=0,zz=0)=>[x+w+s*a*(.47+.79*Math.sin(j+u)),y+H*a,-u+zz];
const r=.29+H*.010;
b.tube(pt(0),pt(1),r,col(0xe1e5e0),true);
b.tube(pt(0,s*.083),pt(.89,s*.083),r*.8,col(0x8095a9),true);
for(let i=0;i<9;i++){
const a=.08*i+.036*Math.cos(13*i+j),t=(i%2?1:-1);
b.tube(pt(a,t*.11,.084),pt(a+.008,t*.11,.206),r*.57,dark);
if(i<4)continue;
const w=(1.9+Math.sin(i*23+u))*t,zz=1.7*Math.cos(i+j*2);
const fork=pt(a+.089,w*.68,zz*.69),tip=pt(a+.28,w,zz);
b.tube(pt(a),fork,.154,col(0x798797),true);b.tube(fork,tip,.075,dark,true);
b.tube(pt(a+.01),pt(a+.101,w*.68,zz*.69),.133,snowWhite,true);
b.tube(fork,pt(a+.2,w*1.55,zz-.7),.059,col(0xb8c8cd),true)
}
}
if((n/20+s)%3===0)post(at(s,.71),h,z,2.35)
}
}else if(k===6){
const s=n%40?1:-1,X=at(s,9),y=h+1.18;
chalet(b,emit,X,y,z,8.6+(hash%5),s,5+.65*(hash%3),Array.from({length:16},(_,i)=>(hash>>>i)%4!==0));
for(const dir of [-1,1])post(at(dir,1),h,z,3.25);
const cable=u=>[at(1,3,u),heightAt(u)+17,-u];
const a=cable(n),c=cable(n+20);
b.tube(a,c,.123,dark,true);
if(n%60===0){
b.box(a[0]+1.86,a[1]-18,-n,.53,18,.65,steel);
b.box(a[0]+1,a[1],-n,4.5,.49,.6,dark)
}else if(n%60===20){
const x=(a[0]+c[0])*.5,Y=(a[1]+c[1])*.5;
b.tube([x,Y,z],[x,Y-2,z],.148,dark,true);
b.box(x,Y-4.71,z,3.18,2.77,2.77,rust);b.box(x,Y-3.97,z,3.27,1.46,2.85,col(0x45819b),-7);
b.box(x,Y-2.08,z,3.4,.26,2.94,snowWhite);
for(const dir of [-1,1])b.box(x+dir*1.43,Y-4,z+1.43,.19,1.62,.12,dark)
}
}else if(k===7){
const X=at(side,1.07);
b.box(X,h-.51,z,.103,3.98,.1,steel);
const p=(i,a)=>[X+.82*i,h+3.43-.22*i+.28*Math.sin(i*1.7+d)-a*(.83-.14*i),z+.27*i];
for(let i=0;i<5;i++)b.q(p(i,0),p(i+1,0),p(i+1,1),p(i,1),i%2?snowWhite:rust);
if(n%60!==0)return;
const x=at(side,21),Y=h+22;
b.tube([x,h-5,z],[x,Y,z],1.46,snowWhite,true);
b.box(x-.3,Y-1,z,1.87,2,3.5,white);
const rotor=new Batch();
for(let i=0;i<3;i++){
const a=i*TWO/3,p=(u,v)=>[u*Math.cos(a)-v*Math.sin(a),u*Math.sin(a)+v*Math.cos(a),0];
rotor.q(p(0,.34),p(2.76,.73),p(11.64,-.226),p(0,-.32),white);
rotor.q(p(10,-.018),p(11.64,-.226),p(11.64,-.286),p(10,-.31),rust)
}
oval(rotor,0,0,0,.96,.96,.76,0,col(0xc8d9e3));
const root=rotor.build(geoMat,group);root.position.set(x,Y,z+1.85);
wildlife.push({root,f:{d},rotor:true})
}else if(k===8){
for(const dir of [-1,1]){
const point=(u,i)=>{
const a=Math.sin(.54*u+dir*3+i*.75),v=Math.cos(.16*u-i);
const depth=[.12,1.4,1.62,2.04,1.51,4.96][i]+.37*a+.32*v;
const height=[-.12,2.18,5.74,6.05,13.58,18.7][i]*(1+.128*a+.12*v+.23*Math.sin(.098*u+dir)+.14*Math.sin(.35*u+dir));
return [at(dir,Math.max(.04,depth),u),heightAt(u)+height,-u]
};
for(let j=n;j<n+20;j+=2){
for(let i=0;i<5;i++){
const colour=[0x97bdd4,0x377596,0x75b9d9,0x396f95,0x91bcda][i];
const a=point(j,i),b1=point(j+2,i),c=point(j+2,i+1),e=point(j,i+1);
const t=.82+.18*Math.sin(4.71*j+i+dir);
b.q(a,b1,c,a,dim(col(colour),t),-8,-8);b.q(a,c,e,e,dim(col(colour),t+.12),-8,-8)
}
if((j%6)===0)b.tube(point(j,4),point(j+2,1),.061,col(0xc2fdff),true)
}
}
if(n%160===0){
const a=at(-1,3.2),c=at(1,3.2);
b.box((a+c)/2,h+15.7,z,c-a,4.8,6.2,col(0x7bb3ce),-2);
b.box((a+c)/2,h+20.32,z,c-a,.73,6.64,snowWhite,-2);
for(let j=0;j<22;j++){
const x=mix(a,c,j/22),t=h+15.88;
b.q([x,t,z+2.8],[x+.79,t,z+2.8],[x+.38,t-.25-2.33*Math.sin(1.48*j+.37*n)**4,z+2.7],[x,t,z+2.8],col(0x97dfed))
}
}
}else if(k===10){
const s=n%40?1:-1,x=at(s,5);
b.box(x,h+.16,z,10.1,.51,3.25,wood,-3);b.box(x,h+.67,z,10.2,.163,3.36,snowWhite,-2);
for(const dir of [-1,1]){
post(x+dir*4.4,h,z+1.32,2.32);
b.box(x+dir*4.4,h-3,z-1,.44,4.63,.43,wood,-3)
}
if(legAt(d)>=120&&legAt(d)<140){
const X=at(-s,15);
for(let i=0;i<6;i++){
const r=5.12-i*.39;
b.box(X,h-1+i*2.66,z,r,2.71,r,i%2?rust:snowWhite)
}
b.box(X,h+14.9,z,5.2,.36,5.2,dark);b.box(X,h+15.26,z,3.23,2.89,3.23,lamp);
b.box(X,h+18.12,z,4.6,.54,4.6,rust);b.box(X,h+18.65,z,4.31,.29,4.31,white);
for(const a of [-1,1])b.box(X+a*1.56,h+15,z+1.63,.18,3.13,.15,dark);
emit(X,h+16.8,z+1.8,12,[1,.64,.21])
}else{
const x=at(s,8.5,d+6),y=heightAt(d+6);
b.box(x,y-.42,z-5.97,3.22,1.55,5.82,dim(rust,.88));
b.box(x,y+1.09,z-6,3.44,.21,6,snowWhite);
for(const dir of [-1,1]){
b.q([x+dir*1.62,y-.24,z-3.08],[x+dir*1.62,y+1.21,z-3.08],[x,y+1.42,z-.84],[x,y+.13,z-1.31],rust)
}
b.box(x,y+1.23,z-6,2.38,1.56,2.01,white);b.box(x,y+1.81,z-6,2.42,.85,2.06,steel,-7);
b.box(x,y+2.78,z-6,2.81,.22,2.47,navy);b.tube([x,y+2,z-6],[x,y+6.1,z-6],.11,steel,true)
}
}else if(k===11){
for(const s of [-1,1]){
const pt=(u,t,v=.45)=>[at(s,v,u),heightAt(u)+t,-u];
const cable=u=>pt(u,4.3+9.4*Math.pow(Math.cos(PI*u/60),2));
if(n%60===0){
const [x,y]=pt(n,0);
b.box(x,y-11,-n,1.06,25,1.58,rust);b.box(x,y+13.4,-n,1.44,.73,1.75,white);
b.box(x,y+14.17,-n,.35,.76,.37,lamp);emit(x,y+14.94,-n,5,[1,.31,.065])
}
for(let j=n;j<n+20;j+=4){
b.tube(cable(j),cable(j+4),.233,dark,true);
b.tube(cable(j),pt(j,.7),.108,steel,true);
b.tube(pt(j,-.16),pt(j+4,-.16),.66,rust,true);
b.tube(pt(j,.98),pt(j+4,.98),.137,col(0xffb645),true);
b.tube(pt(j+2,-4.4),pt(j,-.03),.32,rust,true);b.tube(pt(j+2,-4.4),pt(j+4,-.03),.32,rust,true)
}
}
}
}
function fieldArt(group,a){
if(!a)return null;
const {id,base,end}=a,gold=col(0xffbc36),glow=col(0xffef92),red=col(0xf64629),ink=col(0x19263b),teal=col(0x007879);
const world=new T.Group();group.add(world);world.visible=false;
function marker(p,lane){
const root=new T.Group(),d=base+p;
world.add(root);root.position.set(centerAt(d)+lane,heightAt(d),-d);
return root
}
const entrance=marker(58,-4.8),gate=new Batch();
for(const k of [-1,1]){
const x=k*2.35;
gate.tube([x,-.12,0],[x,3.95,0],.11,ink,true);
gate.box(x,1.5,0,.16,2.6,.17,gold);
gate.box(x+k*.48,2.18,0,1,1.74,.1,teal);
for(const j of [-1,1])gate.tube([x+k*.48,3.66,.08],[x+k*.48+j*.37,3.1,.08],.15,gold,true);
for(const j of [-1,1])gate.tube([x+k*.48,2.54,.08],[x+k*.48+j*.37,3.1,.08],.15,glow,true);
for(let j=1;j<4;j++){
const p=-2.65*j;
gate.tube([k*1.7,heightAt(base+58+p)-heightAt(base+58)+.07,-p],
[k*.88,heightAt(base+59.5+p)-heightAt(base+58)+.07,-p-1.5],.22,gold,true)
}
}
gate.build(geoMat,entrance);
const course=new T.Group();world.add(course);
const road=new Batch(),mobile=new Batch(),wings=[],targets=[];
const P=(p,l,h=.085)=>[centerAt(base+p)+l,heightAt(base+p)+h,-base-p];
function stripe(l,r,p,q,c){
for(let t=p;t<q;t++)road.q(P(t,l),P(t,r),P(t+1,r),P(t+1,l),c)
}
for(const [j,[p,lane]] of a.marks.entries()){
const root=marker(p,lane),prop=new Batch();
targets.push(root);
const pad=id===6?15:id===1?9:2;
for(const m of [-1,1]){
stripe(lane+m*2.1-.1,lane+m*2.1+.1,p-pad,p+pad,gold);
if(id===1||id===6){
stripe(lane-2.15,lane+2.15,p+m*pad,p+m*pad+1,glow);
for(let k=-pad;k<=pad;k+=3){
const u=lane+m*2.33;
road.tube(P(p+k,u,0),P(p+k,u,.7),.12,ink,true);
road.tube(P(p+k,u,.66),P(p+k,u,1.06),.18,gold,true)
}
}
}
if(id===1){
for(const m of [-1,1]){
prop.box(m*2.8,-.2,0,.14,4.66,.14,ink);
for(const h of [.46,4.41]){
prop.box(m*2.21,h,0,1.31,.16,.22,gold);
prop.box(m*2.79,h===.46?h:h-1,0,.18,1.13,.22,gold)
}
prop.tube([-3.63+m*.71,0,0],[-3.63,2,0],.13,ink,true)
}
prop.box(-3.63,1.88,0,1.43,.92,.63,ink);
prop.box(-3.42,2.78,0,.61,.23,.34,steel);
oval(prop,-3.63,2.31,.42,.44,.44,.27,0,gold);
oval(prop,-3.63,2.31,.59,.31,.31,.21,0,teal)
}else if(id===2||id===3){
for(const m of [-1,1]){
const x=m*(id===2?2.1:2.42);
prop.box(x,-.18,0,.16,2.88,.15,ink);
prop.box(x,1.94,0,.24,.89,.18,gold);
if(id===2){
prop.box(x,2.31,0,.74,.96,.74,red);
prop.box(x,2.55,0,.78,.54,.78,glow);
prop.box(x,3.28,0,.94,.16,.94,ink)
}else{
prop.tube([x*.38,.96,.06],[0,1.68,.06],.25,glow,true);
for(let k=0;k<5;k++)prop.box(m*(k+.5)*.482,.47+.012*k*k,0,.484,.41,.085,k%2?red:gold)
}
}
}else if(id===5){
if(!j){
prop.box(0,-.18,0,.16,2.84,.17,ink);
for(let k=0;k<10;k++){
const scarf=(t,h)=>[t*.28-.3,2.4-.08*t+.24*Math.sin(.8*t)+h,.28*Math.cos(.73*t)];
prop.q(scarf(k,0),scarf(k,.64),scarf(k+1,.64),scarf(k+1,0),k===1||k===8?white:red)
}
prop.box(0,1.95,.03,.42,.65,.34,red)
}else{
const u=-2.55;
oval(prop,u,.93,0,1.14,1.15,1.1,0,snowWhite);oval(prop,u,2.45,0,.85,.81,.84,0,white);
for(const m of [-1,1]){
oval(prop,u+.28*m,2.58,.77,.083,.083,.11,0,ink);
prop.tube([u+m*.62,1.32,0],[u+m*1.72,2.04,0],.11,ink,true)
}
prop.tube([u,2.39,.72],[u-.23,2.2,1.47],.24,gold,true);
prop.box(u,3.04,0,1.85,.16,1.85,ink);prop.box(u,3.17,0,1.16,.8,1.16,teal);
for(let i=0;i<3;i++)oval(prop,u,.75+.37*i,1.05,.082,.082,.12,0,ink)
}
}else if(id===6){
const u=-4.5;
prop.box(u,-.54,0,2.34,8.9,2.34,white,-6);
for(const h of [1,4,7])prop.box(u,h,0,2.39,1.29,2.39,red);
prop.box(u,8.29,0,3.59,.47,3.59,ink);
prop.box(u,8.76,0,2.28,1.97,2.28,gold);
prop.box(u,10.74,0,3.45,.32,3.45,ink);
for(const m of [-1,1])prop.box(u+m,8.74,1.17,.14,2,.14,ink);
mobile.box(u,9.08,1.22,1.86,1.23,.18,glow);
for(const m of [-1,1])mobile.tube([u,9.6,1.39],[u+m*6.8,11.93,1.29],.35,glow,true)
}
prop.build(geoMat,root)
}
if(!a.marks.length){
for(let p=59;p<end;p+=2){
const l=trailStories.lineX(a,p),r=trailStories.lineX(a,p+2);
for(const m of [-1,1]){
const x=l+m*1.95,u=r+m*1.95;
road.q(P(p,x),P(p,x+.14),P(p+2,u+.14),P(p+2,u),p%10===1?white:gold);
if(p%14===3){
road.tube(P(p,x),P(p,x,1.19),.077,ink,true);
road.tube(P(p,x,.8),P(p,x,1.32),.15,gold,true);
if(id===4)for(let i=0;i<5;i++){
const sock=(t,h)=>P(p+t*.55,x+.28*Math.sin(t),1.2+h*(1-.105*t));
road.q(sock(i,0),sock(i,.56),sock(i+1,.56),sock(i+1,0),i%2?white:red)
}
}
}
}
if(id===0){
for(let j=-2;j<=2;j++){
const x=1.8*j,y=Math.abs(j)*.41,z=Math.abs(j)*1.26;
oval(mobile,x,y,z,.23,.21,.68,0,ink);
mobile.tube([x,y,z-.44],[x,y+.36,z-1.04],.15,white,true);
for(const sign of [-1,1]){
const wing=new Batch();
wing.q([0,0,-.41],[.68*sign,.18,-.41],[1.32*sign,0,.36],[0,0,.36],white);
wing.q([1.32*sign,0,.36],[.68*sign,.18,-.41],[1.62*sign,.2,.19],[1.76*sign,.02,.58],ink);
wings.push({wing,sign,x,y,z})
}
}
}else if(id===7){
mobile.box(0,-.48,0,.85,.99,.85,gold);
mobile.box(0,-.23,0,.89,.52,.89,glow);
for(const k of [-1,1])mobile.box(0,k*.52,0,1,.13,1,ink)
}
}
road.build(geoMat,course);
const actor=new T.Group();course.add(actor);
mobile.build(geoMat,actor);
for(const w of wings){
w.mesh=w.wing.build(geoMat,actor);w.mesh.position.set(w.x,w.y,w.z)
}
return {world,entrance,course,actor,targets,wings,a}
}
function moveField({world,entrance,course,actor,targets,wings,a},s){
const z=s.d-a.base,chosen=s.fieldStage===a.stage&&(s.fieldActive||s.fieldPaid===a.stage);
world.visible=s.week==null&&s.trailMemory!=null&&!s.errand&&!s.carryingMail&&z> -44&&z<a.end+18;
if(!world.visible)return;
entrance.visible=z<65&&(chosen||z<58&&!s.air&&!(s.fieldPaid>=a.stage));
course.visible=!!chosen;
for(let j=0;j<targets.length;j++)targets[j].visible=!!chosen&&!(a.id===5&&!j&&s.fieldHits>0);
if(!chosen)return;
if(a.id===6){
const d=a.base+130;actor.visible=!!s.fieldHits;actor.position.set(centerAt(d)-5,heightAt(d),-d)
}else if(a.id===0||a.id===7){
const p=z+(a.id===0?15:7),d=a.base+p,t=s.t;
actor.position.set(centerAt(d)+trailStories.lineX(a,p),heightAt(d)+(a.id===0?4.1:1.89)+.21*Math.sin(t*3),-d);
for(const {mesh,x,sign} of wings)mesh.rotation.z=sign*.4*Math.sin(6.5*t+x);
if(a.id===7){actor.rotation.z=.12*Math.sin(3*t);actor.rotation.y=t}
}
}

function installBells(group,a){
if(!a)return null;
const copper=col(0xa45323),brass=col(0xffc550),jade=col(0x037871),mint=col(0x62ffdc);
return a.gates.map(({x,d,r,action},i)=>{
const root=new T.Group();root.position.set(x,heightAt(d),-d);root.visible=false;group.add(root);
const wood=new Batch(),metal=new Batch(),level=i===0?3.45:action===1?2.05:action===2?3.66:3.14;
for(const k of [-1,1]){
const u=k*r,foot=[u,0,0],top=[u*.91,level+.16,.05];
wood.tube([u,-.23,0],top,.094,navy,true);
wood.tube(foot,[u*.972,.73,.02],.123,jade,true);
wood.tube([u*.94,level-.55,.03],top,.115,mint,true);
wood.box(u*.91,level+.16,.05,.25,.17,.25,white);
const up=action===1?-1:1,sx=u*.92+k*.43,sy=level-.2;
wood.box(sx,sy-.58,.03,.94,1.18,.075,action===2?copper:jade);
wood.box(sx,sy-.54,.09,.93,.12,.075,brass);
for(const q of [-1,1])wood.tube([sx+q*.32,sy-up*.09,.1],[sx,sy+up*.21,.1],.128,action?white:mint,true);
if(action===1)wood.box(u*.94,level+.58,.03,.12,1,.12,brass);
const y=level-.16;
wood.q([u*.92,y,0],[u*.92,y-.46,0],[u*.82,y-.52,-.94],[u*.72,y-.06,-.71],jade);
wood.q([u*.92,y-.16,.01],[u*.92,y-.28,.01],[u*.82,y-.34,-.94],[u*.72,y-.22,-.71],mint);
for(let j=0;j<3;j++){
const xs=k*(1.1+j*.32),f=d-3.5-j*2.5,lo=heightAt(f)-heightAt(d)+.07;
wood.tube([xs,lo,d-f],[xs-k*.54,heightAt(f+1.08)-heightAt(d)+.07,d-f-1.08],.093,jade,true)
}
}
for(let j=-6;j<6;j++){
const rope=k=>[r*.91*k/6,level+.145*(k/6)**2,.04];
wood.tube(rope(j),rope(j+1),.039,copper,true)
}
if(action===2){
for(let j=0;j<10;j++){
const tip=n=>{const t=n*PI/5,w=n%2?.25:.6;return [Math.sin(t)*w,Math.cos(t)*w-.51,.13]};
metal.q([0,-.51,0],tip(j),tip(j+1),[0,-.51,0],j%2?brass:col(0xfff7ac))
}
}else for(const k of [-1,0,1]){
const scale=k?.8:1,x=k*r*.62,y=k?.04:0;
metal.tube([x,0,0],[x,y-.18,0],.04,copper,true);
const ring=(n,r,h)=>[x+scale*r*Math.sin(n*PI/6),y-h*scale,scale*r*Math.cos(n*PI/6)];
for(let j=0;j<12;j++){
metal.q(ring(j,.08,.12),ring(j+1,.08,.12),ring(j+1,.19,.21),ring(j,.19,.21),brass);
metal.q(ring(j,.19,.21),ring(j+1,.19,.21),ring(j+1,.29,.49),ring(j,.29,.49),j%3?brass:copper);
metal.q(ring(j,.29,.49),ring(j+1,.29,.49),ring(j+1,.285,.54),ring(j,.285,.54),col(0xffec92))
}
oval(metal,x,y-.56*scale,0,.069*scale,.083*scale,.069*scale,0,copper)
}
wood.build(geoMat,root);
const bell=metal.build(geoMat,root);bell.position.y=level;
return {root,bell,d,i}
})
}
function moveBells(a,s){
for(const {root,bell,d,i} of a){
const ahead=d-s.d,chosen=s.bellStage===journeyStage(d);
root.visible=s.trailMemory!=null&&s.week==null&&ahead<96&&ahead> -12&&
(i===0?!s.errand&&!s.carryingMail&&!(s.air&&ahead>0)&&s.bellPaid<journeyStage(d):chosen&&(s.bellGate>0||s.bellPaid===s.bellStage));
if(!root.visible)continue;
const swing=chosen&&ahead<0?Math.max(0,1+ahead/14):0;
bell.rotation.z=.089*Math.sin(s.t*2.45+i)+swing*.87*Math.sin(-ahead*.86)
}
}
function hillside(group,f){
const base=f.d-legAt(f.d),stage=journeyStage(f.d);
const sky=new Batch();
for(let j=0;j<17;j++){
const x=39*Math.sin(5.137*j),h=6.5+10*Math.sin(j*.91),dz=-22-j*1.76;
const p=(t,w)=>[x+t*6,h+t*3.6+w,dz+t];
sky.q(p(0,-.24),p(0,.24),p(1,.012),p(1,-.012),j%3?col(0xfff4bd):col(0x84fff1));
oval(sky,x,h,dz,.34,.34,.26,0,white)
}
const root=sky.build(geoMat,group);root.visible=false;
wildlife.push({f,root,story:true,sky:true,stage,base});
foxTracks(group,f)
}
function foxTracks(group,f){
const base=f.d-legAt(f.d),stage=journeyStage(f.d);
if(snowHash(stage,793)%5>=3)return;
const root=new T.Group();root.visible=false;group.add(root);
const family=[];
for(let i=0;i<3;i++){
const fox=animalRig(root,'fox',i===2?1.23:1.06);
fox.root.scale.setScalar(!i?1.24:i===1?.82:.71);
const shade=contactPatch(root,!i?.94:.58,.32);
const bands=new Batch();
for(const u of [.345,.458])oval(bands,-u,-.09,0,.043,.123,.106,0,snowWhite);
bands.build(geoMat,fox.plume);
family.push({fox,shade})
}
wildlife.push({story:true,f,root,family,stage,base})
}
function moveFamily(o,s){
const z=s.d-o.base;
if(o.sky){
o.root.visible=s.starVisit===o.stage&&z>35&&z<171;
if(o.root.visible){
const t=(z-35)/136;
o.root.position.set(68-t*138,heightAt(o.base+151)+32-14*t,-o.base-181)
}
return
}
o.root.visible=s.foxVisit===o.stage&&z>=35&&z<184;
if(!o.root.visible)return;
const side=snowHash(o.stage,166)&1?1:-1;
o.family.forEach(({fox,shade},i)=>{
fox.root.visible=shade.visible=!i||!!(s.trailMemory&trailStories.marks.FAMILY);
if(!fox.root.visible)return;
const stride=s.t*(i?13.4:10.1)-i*2.17;
const p=Math.min(1,Math.max(0,(z-35-i*4)/142));
const d=o.base+57+(z-35)*.86-i*2.5;
const x=centerAt(d)+side*(5.5+i*.83+1.2*Math.sin(6*p+i*.58)+13*(1-smooth(0,.24,p))+16*smooth(.69,1,p));
const y=heightAt(d);
fox.root.position.set(x,y+.045+.069*Math.abs(Math.sin(stride)),-d);
fox.root.rotation.y=PI/2+side*((1-smooth(0,.22,p))*.78-.16*Math.cos(6*p)-smooth(.75,1,p));
fox.root.rotation.z=Math.atan(slopeAt(d));
runningRig(fox,stride,.57);
shade.position.set(x,y+.045,-d);shade.rotation.x=Math.atan(slopeAt(d))
})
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
for(const x of [-4.8,-4,-3.2])b.tube(point(x,50,.09),point(x-.84,52,.09),.25,appearance.mint,true);
band(3.6,58,3.25,1,gold);
if(id===0||id===1){
const hull=new Batch(),blades=new Batch();
oval(hull,0,0,0,id?1.12:1.66,1.22,id?4.52:2.35,0,red);
oval(hull,0,.23,-.18,id?1.1:1.68,.99,1.92,0,navy);
for(const k of [-1,1]){
hull.tube([k*.35,-.6,1.72],[k*(id?1.11:1.68),-.21,0],.22,white,true);
oval(hull,k*(id?.8:1.25),.34,.17,.47,.55,1.27,0,col(0x193951));
hull.box(k*(id?5.94:1.68),.03,0,.19,.18,.3,k<0?appearance.mint:gold)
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
const bank=(x,y)=>point(3.5+(k<0?-1.87:1)*x,z,y);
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
const side=k<0?-10.3:10.35;
b.box(...point(side,p,-1),1.1,7.65,1.42,col(0x527d99));
b.tube(point(side,p,4.2),point(side-2.25*k,p,6.5),.67,blue,true);
b.tube(point(-2.7,p+k*.63,.095),point(9.6,p+k*.63,.095),.094,steel,true)
}
b.box(...point(0,p,6.4),21.5,.88,1.98,steel);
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
if(j)return;
const geo=new T.BufferGeometry(),pos=[],tint=[],uv=[],idx=[];
const slices=appearance.lowQuality?40:80,columns=17;
for(let i=0;i<=slices;i++){
const m=64+i*160/slices;
for(let n=0;n<columns;n++){
const off=(n-8)*.75,k=i*columns+n;
pos.push(off,heightAt(base+m),-base-m);uv.push(-1,-1);
const lip=abs(off)<1.2+.45*Math.cos(m*1.7),rim=abs(off)>4.3;
const c=lip||rim?snowWhite:abs(off)<2.7?col(0x75ddec):col(0x479bcc);
tint.push(...dim(c,.91+.083*Math.sin(n*11+m*3.9)));
if(i&&n)idx.push(k-columns-1,k-columns,k,k-columns-1,k,k-1)
}
}
attr(geo,'tint',tint,3);attr(geo,'uv',uv,2);geo.setIndex(idx);
const root=Batch.anchor(new T.Mesh(geo,geoMat),pos);root.frustumCulled=false;group.add(root);
parts.push({root,kind:'swell',j:pos});
for(let m=68;m<=224;m+=4){
const x=sightLane(3,0,m*.007);
if(m%16===4)for(const k of [-1,1])emit(...point(k*8.1,m,.56),3.5,appearance.mint);
plume(x,m,.94,.41)
}
return
}else if(id===4||id===5){
const hue=id===5?gold:[pink,appearance.mint,gold][j];
for(const k of [-1,1]){
const h=id===4?4:8,post=j===1&&k<0?-9.6:x+3.26*k;
b.box(...point(post,p),.76,h,.84,navy);
for(let i=0;i<6;i++)b.box(...point(post,p,.25+i*.58),.63,.41,.9,hue);
emit(...point(post,p,3.38),4.25,hue)
}
if(id===4){
band(x,p,3,2,hue);
for(let i=-2;i<=2;i++)a.box(i,0,0,.42,1+Math.cos(i)*.62,.13,hue);
prop(a,'equalizer',j)
}else{
if(j===1)b.tube(point(-9.6,p,6.3),point(x-3.26,p,6.3),.8,steel,true);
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
if(id===6){
const a=new Batch(),fur=col(0x915440),face=col(0xffb4a0);
oval(a,0,.04,0,.17,.216,.138,0,fur);
for(const k of [-1,1]){
oval(a,.152*k,.258,0,.063,.063,.052,0,face);
oval(a,k*.131,-.096,.068,.075,.095,.092,0,fur);
a.tube([k*.125,.156,0],[k*.21,.082,-.15],.077,fur,true)
}
oval(a,0,.266,0,.165,.16,.15,0,fur);oval(a,0,.242,.068,.144,.128,.107,0,face);
for(const k of [-1,1])oval(a,k*.052,.263,.17,.016,.019,.017,0,navy);
oval(a,0,.202,.179,.027,.011,.009,0,navy);
oval(a,0,.433,0,.086,.071,.078,0,amber);
prop(a,'hitchhiker')
}
if(radii.length){
const g=new T.BufferGeometry();
attr(g,'radius',radii,1);
group.add(Batch.anchor(new T.Points(g,vapourMat),steam))
}
const bells=installBells(group,trailStories?.clearing(journeyStage(f.d)));
const field=fieldArt(group,trailStories?.outing(journeyStage(f.d)));
wildlife.push({f,base,parts,bells,field,scenic:true})
}
function thermalJet(a,red,gold){
for(let k=-3;k<=3;k++)a.box(k*.81,0,0,.075,.4+.32*Math.cos(k),.076,k%2?red:gold)
}
function moveVista({f,parts,base,bells,field,car,root,mid},s){
if(field)moveField(field,s);
if(car){
root.position.x=mid+car*((s.t*4.85+f.d*.47+car*32)%128-64);
root.rotation.z=.028*Math.sin(s.t*1.33);
root.scale.setScalar(smooth(64,48,abs(root.position.x-mid)));
return
}
if(bells)moveBells(bells,s);
const p=s.d-base,id=f.id,t=s.t;
if(id===2&&p> -98&&p<270)snowMat.uniforms.gallery.value=base-depthBase(s.d);
const shade=snowMat.uniforms.contactShade.value;
vapourMat.uniforms.seconds.value=t%1000;vapourMat.uniforms.pixel.value=appearance.pxh;
for(const {root,kind,j} of parts){
root.visible=p> -98&&p<270;
if(!root.visible)continue;
if(kind==='swell'){
const attr=root.geometry.attributes.position,v=attr.array;
for(let i=0;i<v.length;i+=51){
const z=-j[i+2]-base-root.position.z,track=sightLane(3,0,t+z*.007);
const x=p>=58&&s.sightStage===journeyStage(base)&&s.sight!==1?5.41+.27*track:track;
const amplitude=swellHeight(t,z);
for(let n=i;n<i+51;n+=3){
const distance=abs(j[n]),crest=smooth(6,.6,distance);
v[n]=x+j[n];v[n+1]=j[n+1]+amplitude*crest+.032-.065*smooth(5,6,distance)
}
}
attr.needsUpdate=true
}else if(kind==='hitchhiker'){
root.visible=!!s.monkey;
if(root.visible){
root.position.set(s.x+.24,heightAt(s.d)+s.loft+.89+.028*Math.cos(t*6),-s.d+.25);
root.rotation.y=.35*Math.sin(t*2);root.rotation.z=-.2-.23*s.edge
}
}else if(kind==='aircraft'||kind==='rope'||kind==='rotor'){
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
shade[0]=x+1.15;shade[1]=depthBase(s.d)-d;shade[2]=id?3.8:2.7;shade[3]=.18
}
if(kind==='rope')root.rotation.y=attached?-s.yaw:0;
if(rotor){if(id)root.rotation.z=t*36;else root.rotation.y=t*32}
}else if(kind==='yeti'){
root.position.set(-8,heightAt(base+133)+.15*Math.sin(t*2),-base-133);root.rotation.z=.06*Math.sin(t*1.8)
}else{
const m=sightMarks[j],x=sightLane(id,j,t+(id===3?m*.007:0));
root.position.set(x,heightAt(base+m)+(id===6?1.23+.61*Math.sin(t*3+j):id===4?4.28:id===11?.11*abs(Math.sin(t*5+j)):.04),-base-m);
if(kind==='target'&&(id===11||id===2||id===6)&&m-p> -14&&m-p<41){
shade[0]=x;shade[1]=depthBase(s.d)-base-m;shade[2]=id===6?.61:id===2?1.73:1.13;shade[3]=.39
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

function buildEpisode(b,group,f,emit){
const parts=[],h=f.act,base=f.kind==='personal'?f.d:f.kind==='secret'?f.d-106:f.kind==='wake'?f.d-265:f.origin;
const short=base===252,at=short?56:124;
const violet=col(0xbc79ff),fire=col(0xff5d32),gold=col(0xffcf43),ice=col(0x5ccaff),wood=col(0x90503c);
const pt=(x,p,y=0)=>[x,heightAt(base+p)+y,-base-p];
const prop=(a,k,j=0)=>parts.push({root:a.build(geoMat,group),k,j});
const sides=[-1,1];
function track(x,w,start,end,c){
for(let z=start;z<end;z+=2)b.q(pt(x-w,z,.067),pt(x+w,z,.067),pt(x+w,z+2,.067),pt(x-w,z+2,.067),c)
}
function fox(){
const a=new Batch();
oval(a,0,.42,0,.47,.26,.23,0,fire);
oval(a,.38,.69,0,.29,.26,.27,-.19,fire);
oval(a,.58,.6,0,.23,.14,.15,0,white);
oval(a,.77,.63,0,.06,.05,.068,0,navy);
oval(a,-.6,.5,0,.43,.16,.16,-.28,fire);oval(a,-.92,.6,0,.21,.13,.14,-.28,white);
for(const k of sides){
oval(a,.52,.72,.185*k,.043,.053,.048,0,navy);
oval(a,.29,.9,.17*k,.096,.2,.085,.25,wood);
for(const l of sides)oval(a,k*.25,.2,l*.13,.07,.23,.07,k*.17,wood)
}
prop(a,'fox')
}
function crystal(a,x,y,z,r,H,c,down=1){
const v=(k,t)=>[x+r*(t===2?.02:1)*Math.cos(k*PI/3),y+[0,.62,1][t]*H*down,z+r*(t===2?.02:1)*Math.sin(k*PI/3)];
for(let k=0;k<6;k++)for(let t=0;t<2;t++)a.q(v(k,t),v(k+1,t),v(k+1,t+1),v(k,t+1),dim(c,.65+.33*t+.21*Math.cos(k*2.1)), -1,-1)
}
function hoop(x,p,y,r){
const at=i=>pt(x+r*Math.cos(i*PI/20),p,y+r*Math.sin(i*PI/20));
for(let i=0;i<40;i++){
b.tube(at(i),at(i+1),.23,i%10<2?white:gold,true);
if(i%5===0)emit(...at(i),3.4,gold)
}
}
if(f.kind==='personal'){
for(const side of sides){
const spray=new Batch();
for(let n=0;n<44;n++){
const x=side*(.34+Math.sin(n*13.5)*2.67),y=1.23+Math.sin(n*8.6)*1.74+n*.081,z=2.1*Math.cos(n*14.63);
spray.tube([x,y,z],[x+.124*Math.cos(n),y+.18,z+.077],.09,n%3?side<0?appearance.mint:gold:white,true)
}
prop(spray,'confetti',side)
}
}else if(f.kind==='secret'){
for(let n=0;n<25;n++){
const z=71+n*4;
for(let i=0;i<8;i++){
const v=(k,m)=>{
const a=k*PI/8,r=4.3+.39*Math.sin(k*18+m*4.8);
return pt(-9+r*Math.cos(a),71+4*m,1.4*r*Math.sin(a)-.38)
};
if(n%6!==2||i<3||i>4)b.q(v(i,n),v(i,n+1),v(i+1,n+1),v(i+1,n),dim(i===3||i===4?ice:violet,.39+.14*Math.cos(n*17+i*6)), -1,-1)
}
const side=n%2?1:-1;
crystal(b,...pt(-9+side*3.66,z,-.22),.43,1.22+Math.cos(n*4)*.52,n%3?violet:ice);
if(n%3===0)emit(...pt(-9+side*3.57,z,1.03),5.4,violet)
}
for(let n=0;n<42;n++){
const x=-8.8+.31*Math.sin(n*1.19),z=43+3.4*n;
b.box(...pt(x,z,.1),.31,.043,.52,n%3?violet:white)
}
hoop(-9,70,3,3.5);fox()
}else if(f.kind==='wake'){
if(f.wolf){
track(7,5.37,266,274,navy);
for(let n=0;n<15;n++){
b.box(...pt(-2,262+n,-.03),6.55,.15,.92,dim(wood,n%2?1:.76));
for(const k of sides)b.box(...pt(-2+k*3.15,262+n,.12),.13,.12,1,gold)
}
for(let n=0;n<8;n++)crystal(b,...pt(2+n*1.54,274,-.25),.81,.9+.62*Math.sin(n*4),ice)
}else{
const a=new Batch();
const bed=(x,n)=>[x,1.55*smooth(20,0,n)-.32*smooth(2.92,4.16,abs(x))+.026,n];
for(let n=0;n<20;n++){
for(const x of [-4,-3,-2,-1,0,1,2,3])
a.q(bed(x,n+1),bed(x+1,n+1),bed(x+1,n),bed(x,n),dim(snowWhite,.94+.035*Math.sin(n*5+x)));
if(n%3===0)for(const k of sides){
const q=bed(k*3.42,n);
oval(a,q[0],q[1]-.052,n,.63,.37,1.9,.1*k,snowWhite)
}
}
for(const k of sides){
a.tube(bed(k*3.65,0),bed(k*3.86,19),.49,wood,true);
for(let n=2;n<17;n+=5)a.tube(bed(k*3.69,n),bed(k*4.27,n+1),.17,wood,true);
for(const n of [4,10,16]){
const q=bed(k*.93,n+1);
a.tube(q,bed(0,n),.16,col(0x2e8ea9),true)
}
}
a.q(bed(-4,0),bed(4,0),[4,-.35,0],[-4,-.35,0],col(0xaed5ec));
prop(a,'drift')
}
}else if(h===0||h===2){
const a=new Batch(),cat=h===2,r=cat?1.8:.73;
const paint=cat?fire:gold;
for(const k of sides){
const x=k*r*.76;
track(x,cat?.21:.096,9,at-9,col(0xb1cde1));
if(cat)for(let n=9;n<at-9;n+=.81)b.tube(pt(x-.35,n,.069),pt(x+.35,n+.07,.069),.078,col(0x86a4bd),true);
a.box(x,.06,0,.51*r,.49*r,2.66*r,navy);
for(let n=-6;n<=6;n++)a.box(x,.093,r*n*.204,.54*r,.26*r,.083*r,steel);
a.box(x,.58*r,.55*r,.5*r,.17*r,1.78*r,paint);
if(!cat){
a.box(x,.046,-1.34,.18,.081,1.2,navy);a.tube([x,.08,-1.92],[x,.23,-2.16],.184,paint,true)
}
}
a.box(0,.34*r,0,1.31*r,.47*r,2.21*r,paint);
a.box(0,.69*r,-.2*r,1.08*r,.73*r,1.29*r,col(0x32628a));
a.box(0,1.39*r,-.21*r,1.24*r,.088*r,1.42*r,paint);
for(let i=0;i<3;i++)a.box((i-1)*r*.54,.81*r,.462*r,.068*r,.61*r,.074*r,navy);
for(const k of sides)a.box(k*.46*r,.56*r,1.12*r,.21*r,.15*r,.03,fire);
if(cat){
a.box(0,.08,2.55,4.9,.58,.42,steel);
for(let i=-7;i<=7;i++)a.box(.31*i,.12,2.78,.26,.36,.07,i%2?gold:navy);
for(const k of sides)oval(a,k*.79,2.81,-.41,.17,.22,.17,0,gold)
}else{
oval(a,0,1.07,.16,.37,.44,.32,0,fire);oval(a,0,1.58,.17,.28,.27,.26,0,navy);
a.box(0,1.59,.41,.51,.087,.05,white);
const line=new Batch();line.box(0,0,.5,.058,.058,1,gold);line.box(0,0,.94,.85,.075,.08,fire);prop(line,'tow')
}
prop(a,'vehicle')
}else if(h===1){
const a=new Batch(),lime=col(0x6fdf57);
oval(a,0,0,0,1.45,1.48,1.04,0,lime);
oval(a,-.21,-.26,.45,1.14,1.23,.74,0,col(0xffe792));
oval(a,-.61,1.44,0,1.12,.99,.93,.2,lime);
oval(a,-1.44,1.21,.02,.91,.54,.9,0,lime);
for(let i=0;i<6;i++)oval(a,1.21*Math.cos(i*.38),.18+2.01*Math.sin(i*.38),-.31,.33,.48,.27,-i*.23,fire);
for(const k of sides){
oval(a,-1,1.87,.68*k,.26,.32,.17,0,white);
oval(a,-1.09,1.9,.82*k,.12,.19,.074,0,navy);
oval(a,-1.81,1.58,.49*k,.107,.081,.11,0,navy);
oval(a,-.99,.1,.89*k,.66,.24,.23,.32,lime);
oval(a,.05,-1.18,.69*k,.62,.44,.42,.2,lime)
}
oval(a,1.45,-.46,0,1.29,.47,.51,.11,lime);prop(a,'dino')
}else if(h===3||h===6){
for(let j=0;j<(h===6?classCount:4);j++){
const a=new Batch(),c=[fire,gold,violet,appearance.mint,col(0x64fa9c)][j];
for(const k of sides){
a.box(k*.205,.037,0,.139,.067,1.79,c);
a.tube([k*.21,.13,0],[k*.14,.95,.04],.22,navy,true);
const hand=[k*.57,h===6?1.03:1.6+.33*Math.sin(j+2*k),.14];
a.tube([k*.18,1.31,0],hand,.164,c,true);oval(a,...hand,.11,.11,.13,0,steel);
if(h===6)a.tube(hand,[k*.72,.07,.76],.036,steel,true);
else if(k===1)a.box(hand[0],hand[1],.14,.16,.28,.069,navy)
}
oval(a,0,1.13,0,.37,.48,.31,0,c);oval(a,0,1.76,0,.277,.306,.272,0,navy);
oval(a,0,1.96,0,.29,.18,.28,0,c);oval(a,0,1.76,.18,.258,.111,.13,0,appearance.mint);
if(h===6&&j===0){
a.tube([0,1.18,.31],[0,2.88,.39],.034,steel,true);
for(const dir of sides)a.q([0,2.88,.39],[0,2.67+dir*.21,.39],[.11,2.59,1.31],[0,2.67-dir*.21,.39],fire)
}
prop(a,'crowd',j)
}
}else if(h===4){
for(let j=0;j<3;j++){
const a=new Batch(),c=[fire,violet,ice][j];
const skin=(i,k)=>{
const t=k*.28-1.25,v=i*PI/16,r=4.82*Math.cos(t)*(1+.19*Math.sin(t))*(i%2?.98:1);
return [r*Math.cos(v),9.51+6.33*Math.sin(t),r*Math.sin(v)]
};
for(let n=0;n<10;n++)for(let i=0;i<32;i++)a.q(skin(i,n),skin(i+1,n),skin(i+1,n+1),skin(i,n+1),
dim(n===3||n===7?white:i%8<4?c:gold,.81+.17*Math.cos(i*.196)+.11*(i%2)), -1,-1);
for(const k of sides)for(const l of sides)a.tube([k*.69,1,l*.58],[k*1.26,3.68,l*1.26],.052,steel,true);
a.box(0,0,0,1.49,1.1,1.33,wood);a.box(0,1,0,1.61,.16,1.43,amber);
oval(a,0,2.77,0,.31,.99,.31,0,gold);prop(a,'balloon',j)
}
hoop(short?1:-1.6,at+(short?6:41),short?2.44:8.8,short?3.21:4.43)
}else if(h===5){
fox();
for(let i=0;i<12;i++){
const r=i*PI/6;
oval(b,...pt(2.25+1.45*Math.sin(r),at-14+Math.cos(r),.03),.57,.38,.43,0,snowWhite);
}
emit(...pt(2.25,at-14,1.3),4.4,gold)
}else if(h===7){
for(let n=0;n<14;n++){
const x=9.8+n*.53;
b.box(...pt(x,at-6,-2),.54,6.48-abs(n-7)*.35,13,wood);
b.box(...pt(x,at-6,4.45-abs(n-7)*.35),.57,.47,14.3,white);
if(n%3===1){
b.box(...pt(x,at-12.52,.69),1.16,1.12,.056,gold);
b.box(...pt(x,at-12.57,.69),.1,1.12,.046,wood);
emit(...pt(x,at-12.8,1.33),3.5,amber)
}
}
b.box(...pt(15.43,at-7,3),.79,3.12,.81,steel);
for(const k of sides)b.tube(pt(4+k*4.11,at-16,.17),pt(4+k*4.11,at,2.74),.22,fire,true);
hoop(4,at+12,4,3.84)
}else if(h===8){
for(let j=0;j<28;j++){
const x=-3.8+14.4*(.5+.5*Math.sin(49*j)),z=31+j*3.92;
const v=i=>pt(x+.94*Math.sin(j*3+i*.91)+i*.19,z+.98*i,.064);
for(let n=0;n<5;n++)b.tube(v(n),v(n+1),n===0?.061:.034,n%3?white:ice,true);
b.tube(v(2),pt(x-1.96,z+3.75,.064),.04,white,true);
if(j%2)oval(b,...pt(-5.51+.32*Math.sin(j),z,-.17),.81,.35,4.4,.02,snowWhite)
}
const a=new Batch();
for(let n=0;n<24;n++){
const v=i=>[i*.66-5,.024,.56*Math.sin(i*54)];
a.tube(v(n),v(n+1),.19,navy,true);
if(n%3===0)a.tube(v(n),[n*.66-4.32,.06,-1.57],.11,white,true)
}
prop(a,'crack')
}else if(h===9){
for(let j=0;j<3;j++){
const a=new Batch(),x=j%2?-1.5:4,z=66+48*j;
for(const k of sides){
crystal(b,...pt(k*10,z,-.7),3.7,14,ice);
for(let n=2;n<=6;n++)crystal(b,...pt(x+k*n*1.21,z,10.6),.58,1.25+Math.cos(3*n)*.81,appearance.mint,-1)
}
b.box(...pt(0,z,10.07),20,1.95,3.1,ice);
crystal(a,0,4.57,0,1.23,4.75,appearance.mint,-1);prop(a,'shard',j);
track(x,1.65,z-2,z+2,fire);
emit(...pt(x,z,1.12),4.6,amber)
}
}else if(h===10){
const pine=col(0x124f4a);
for(const z of [87,145]){
b.tube(pt(9,z,-.47),pt(8.21,z,10),.83,wood,true);
b.tube(pt(-4.52,z,1.73),pt(9,z,1.89),.42,wood,true);
for(let n=0;n<18;n++){
const x=8.71-.75*n;
oval(b,...pt(x,z,2.18),.96,.53,.81,.06,pine);
oval(b,...pt(x,z,2.56),.88,.4,.77,.09,white)
}
for(const k of sides)b.tube(pt(k*.85,z-1,4.68),pt(0,z-1,3.9),.24,gold,true);
emit(...pt(0,z-1,4.02),3.3,gold)
}
}else if(h===11){
track(5.35,5.84,at+6,at+14,navy);
for(let i=0;i<14;i++){
const x=i*.81-.23;
crystal(b,...pt(x,at+14,-.11),.58,.7+.27*Math.cos(i*18),ice);
b.box(...pt(x,at+6,.04),.64,.095,.48,fire)
}
hoop(1,at+11,3.9,3.5)
}
if(parts.length)wildlife.push({episode:true,f,base,parts})
}
function moveEpisode({f,base,parts},s){
const p=s.d-base,t=s.t,short=base===252,at=short?56:124;
for(const {root,k,j} of parts){
root.visible=p> -145&&p<(f.kind==='wake'?294:at+101);
if(!root.visible)continue;
const pos=(x,z,y=0)=>{
root.position.set(x,heightAt(base+z)+y,-base-z);
root.rotation.x=Math.atan(slopeAt(base+z))
};
if(k==='confetti'){
const age=t-s.pbFlash;
root.visible=!!s.pbFlash&&age>=0&&age<1.55&&!quietSlope(s.d);
if(root.visible){
const spread=1-Math.exp(-age*6),rise=4.8*age-3.8*age*age;
root.position.set(f.x+j*(4.15+1.7*age),heightAt(s.d)+rise,-s.d-6+age*4);
root.rotation.y=j*age*2.5;root.scale.setScalar(spread*smooth(1.55,1.1,age))
}
}else if(k==='drift'){
root.visible=s.debris===journeyStage(base)||s.hunt==='slide'&&p>191;
pos(3,273);root.scale.y=smooth(191,247,p)
}else if(k==='crack'){
const z=s.fracture?clamp(8+(t-s.fracture)*fractureRate(journeyStage(base)),8,137):8;
root.visible=p>=24&&p<145;pos(0,z,.129)
}else if(k==='fox'){
const guide=f.kind==='secret',passed=s.foxSaved&&p>at-14;
root.visible=guide?!!s.foxSaved&&p<175:p<at+35;
const z=guide?clamp(p+10,60,179):passed?Math.max(at-14,p+1):at-14;
pos(guide?-8.7+.76*Math.cos(z*.13):2.25+(passed?7*smooth(at-14,at+18,p):0),z,.22*abs(Math.sin(8*t)));
root.rotation.y=guide?1.55:passed?.44:-1.16;root.rotation.z=.1*Math.sin(t*9)
}else if(k==='balloon'){
pos([11,-18,24][j]+1.7*Math.sin(t*.43+j),at+8+j*29,[8,14,21][j]+.8*Math.sin(t*1.12+j));
root.rotation.set(0,t*.15,.036*Math.sin(t+j))
}else{
const [x,z,y,out]=episodePos(f,s,j);
if(out||f.act===6&&x<centerAt(base+z)-halfAt(base+z)-1){root.visible=false;continue}
if(k==='tow'){
root.visible=p<at-15;
pos(x,z-1,.52);
if(s.towing){
const v=root.position,dx=s.x-v.x,dz=z-p-1,dy=heightAt(s.d)+1.21-v.y;
root.scale.z=Math.hypot(dx,dy,dz);root.rotation.set(-Math.atan2(dy,dz),Math.atan2(dx,dz),0)
}else root.scale.z=6.6
}else{
pos(x,z,y);
if(k==='dino'){
root.position.y+=1.52;root.rotation.z=.16*Math.sin(t*5)+smooth(14,59,p)*TWO;
root.rotation.y=.4;root.scale.y=1-.09*abs(Math.cos(t*4))
}else if(k==='crowd'){
root.rotation.y=f.act===3?(j<2?-.36:.36):1.14;
if(f.act===6)root.scale.setScalar(smooth(-14.65,-12.3,x))
root.rotation.z=.12*Math.sin(t*4+j)
}else if(k==='vehicle'){
const depart=smooth(at,at+27,p);
root.position.x+=depart*(halfAt(base+z)+4-x);
root.rotation.y=-.46*smooth(at-25,at,p)-.38*depart;
root.visible=p<at+33
}
else if(k==='shard')root.rotation.z=.055*Math.sin(11*t+j)
}
}
}
}

const guestPortraits=[],hosts=new Map();
function meetHost(id,side){
const key=id*2+Number(side===1);
if(!hosts.has(key)){
const host=new T.Group(),wave=resident(host,id,side,true);
wave.rotation.z=-side*.24;hosts.set(key,host)
}
return hosts.get(key)
}
function resident(group,id,side,close=false){
const body=new Batch(),hand=new Batch(),coat=col([0xdb5039,0x398ad9,0xe09122,0x318c6e,0xe62e40,0x663ba4][id]);
const boot=col(0x142435),face=col(0xb57253),lens=col(0x2fcede);
for(const j of [-1,1]){
const foot=[.21*j,.13,.02];
body.box(foot[0],0,.055,.21,.18,.43,boot);
joint(body,foot,[.14*j,.96,0],.134,.16,steel,8,true)
}
profileMesh(body,1,[[0,.78,0,.28,.19],[0,.96,0,.31,.21],[0,1.21,0,.26,.2],
[0,1.47,0,.352,.221],[0,1.59,0,.22,.178]],coat);
body.box(0,.88,.205,.56,.057,.022,snowWhite);
body.box(0,.91,.208,.022,.59,.018,navy);
body.box(-side*.17,1.28,.212,.18,.099,.025,amber);
oval(body,0,1.57,0,.284,.136,.244,0,boot);
if(close){
const shape=Number([1,3,5].includes(id));
const base=guestPortraits[shape]??=sculptHead(!!shape);
const head=new T.Mesh(base.geometry,base.material.clone());
const u=head.material.uniforms;
u.helmetTone.value.set(...coat);u.shellOn.value=1;
u.visorTone.value.set(.11,.75,.91);u.visorOn.value=1;
head.position.set(0,1.849,.042);head.scale.setScalar(1.46);head.rotation.y=PI*.5;
group.add(head);
const trim=dim(coat,.56);
for(const k of [-1,1]){
body.tube([.245*k,1.494,.146],[.053*k,1.44,.225],.018,snowWhite,true);
body.tube([.244*k,1.11,.144],[.131*k,.958,.208],.028,trim,true);
body.box(.211*k,.058,.271,.202,.035,.015,steel);
body.box(.207*k,.192,.147,.17,.037,.045,boot);
body.box(.207*k,.206,.175,.078,.017,.024,snowWhite)
}
body.box(-side*.17,1.307,.229,.12,.015,.012,navy);
body.box(-side*.20,1.333,.229,.058,.013,.012,navy);
body.box(side*.176,1.254,.197,.093,.132,.045,navy);
body.box(side*.176,1.326,.225,.063,.039,.017,lens);
body.tube([side*.196,1.367,.209],[side*.231,1.515,.147],.022,navy,true);
body.box(0,1.447,.224,.039,.055,.029,snowWhite)
}else{
oval(body,0,1.806,0,.218,.256,.22,0,face);
oval(body,0,1.938,-.015,.252,.215,.235,0,coat);
oval(body,0,2.121,-.016,.085,.086,.085,0,snowWhite);
oval(body,0,1.827,.141,.257,.119,.126,0,boot);
oval(body,0,1.83,.154,.225,.081,.126,0,lens);
body.box(-.068,1.863,.274,.133,.014,.016,white);
}
for(const k of [-1,1]){
const arm=k===side?body:hand,a=k===side?[k*.29,1.423,0]:[0,0,0];
const to=(x,y,z)=>[a[0]+k*x,a[1]+y,a[2]+z];
const mid=to(.179,k===side?-.33:.19,.023),end=to(.22,k===side?-.54:.46,.18);
joint(arm,a,mid,.136,.116,coat,8,true);joint(arm,mid,end,.106,.085,coat);
oval(arm,...end,.107,.13,.105,.07,boot);
if(close){
oval(arm,end[0]-k*.078,end[1]-.012,end[2]+.067,.052,.077,.05,.29*k,boot);
joint(arm,end,end.map((v,i)=>v*.68+mid[i]*.32),.089,.103,boot,10)
}
}
body.build(geoMat,group);const wave=hand.build(geoMat,group);wave.position.set(-side*.292,1.423,0);return wave
}
function trailPost(section,d,a,offer){
const group=mountainGroup(section,d),root=new T.Group(),side=offer?.side||1;
group.add(root);root.position.set(0,heightAt(d),-d);root.visible=false;
const gold=col(0xffbf29),ivory=col(0xffefb5),wood=col(0x644638),mint=col(0x5affc8);
const hut=new Batch(),local=new T.Group(),marker=new Batch(),parcel=new Batch();
const x=centerAt(d)+side*5.1,c=side*3.96;
root.add(local);local.position.set(side*2.86,0,.13);local.rotation.y=-side*.45;
const wave=resident(local,offer?.id??0,side);
const post=new Batch();
if(!offer||offer.id===0){
post.box(0,-.2,0,.21,1.37,.24,wood);
post.box(0,.81,0,.82,.77,.56,col(0xbf3126),-3);
post.box(0,1.53,0,.95,.13,.69,snowWhite);
post.box(0,1.28,.296,.51,.078,.055,navy);
post.box(0,1.03,.296,.26,.13,.055,ivory)
}
const letter=post.build(geoMat,root);
if(letter)letter.position.set(side*3.72,0,.55);
const calf=!offer&&animalRig(root,'herd',1.1);
if(calf)calf.root.scale.setScalar(.77);
let wind;
if(offer){
if(offer.id===1||offer.id===5){
const h=c+side*1.26;
for(const s of [-1,1]){
hut.tube([h+s*1.53,-.3,-1.2],[h,3.85,-1.2],.132,steel,true);
hut.tube([h,2.95,-1.2],[h+s*1.21,1.03,-1.2],.075,white,true)
}
hut.box(h,-.31,-1.2,.18,6.8,.18,steel);
for(let i=0;i<6;i++)hut.box(h,3.4+i*.46,-1.2,.205,.225,.206,i%2?white:col(0xf26736));
hut.box(h,6.5,-1.2,.23,.25,.22,gold);
const cone=new Batch();
for(let j=0;j<5;j++){
const v=j=>[side*j*.63,-j*.082,.04*j*j];
joint(cone,v(j),v(j+1),.54-j*.066,.474-j*.066,j%2?white:col(0xff5328),12,true)
}
wind=cone.build(geoMat,root);wind.position.set(h,5.77,-1.2);
for(let j=0;j<3;j++){
const x=h+side*(2.1+j*.82);
hut.box(x,-.2,-1,.11,2.14,.11,steel);
for(let row=0;row<4;row++){
const panel=(l,r)=>[x+l,1.38+.27*r,-.61-.28*r];
hut.q(panel(-.388,row),panel(.388,row),panel(.388,row+.92),panel(-.388,row+.92),col(0x235791))
}
}
}else if(a.lap<2||a.h%3===0){
const h=c+side*2.31;
hut.box(h,-1.5,-1.6,4.2,4.41,3.4,wood,-3);
hut.box(h+1.3,2.97,-1.69,.56,1.63,.56,steel);
hut.box(h+1.3,4.56,-1.69,.72,.13,.72,snowWhite);
for(let j=0;j<6;j++){
const x=h-1.77+j*.707,y=2.51+.063*(j-2.5)**2;
hut.box(x,y,.31,.059,.44,.054,wood);
hut.box(x,y-.08,.31,.124,.158,.12,j%2?gold:ivory)
}
for(let j=0;j<3;j++){
hut.box(h+1.25*(j-1),1.36,.13,1.1,1.03,.12,navy);
hut.box(h+1.25*(j-1),1.46,.2,.95,.85,.04,ivory);
hut.box(h+1.25*(j-1),1.44,.24,.063,.91,.06,wood)
}
for(const k of [-1,1]){
hut.q([h,4.02,.65],[h+k*2.65,2.81,.65],[h+k*2.65,2.81,-3.8],[h,4.02,-3.8],white,-2,-2);
hut.tube([h,3.99,.65],[h+k*2.65,2.75,.65],.2,wood,true);
hut.box(h+k*2,0,.28,.19,2.95,.22,wood)
}
hut.q([h-2.21,2.86,.12],[h+2.21,2.86,.12],[h,3.98,.12],[h,3.98,.12],wood,-3,-3)
}else{
hut.box(c,0,-.6,.14,4.43,.14,steel);
hut.q([c,4.29,-.6],[c+side*2.34,3.91,-.51],[c+side*1.61,3.6,-.52],[c,3.03,-.6],gold)
}
hut.box(side*2.85,2.52,0,.13,.63,.12,gold);
hut.box(side*2.85,2.26,0,.14,.14,.14,gold)
}
hut.build(geoMat,root);
const tone=offer?gold:mint;
for(const k of [-1,1]){
const u=k*(offer?2.52:3.04);
marker.box(u,0,0,.12,1.19,.12,navy);marker.box(u,.72,0,.18,.52,.18,tone);
marker.tube([k*.02,2.56,0],[k*.75,3.24,0],.193,tone,true);
marker.tube([k*.02,3.09,0],[k*.75,3.77,0],.131,ivory,true)
}
const flag=marker.build(geoMat,root);
if(offer){
parcel.box(0,-.42,0,1.3,.86,.15,ivory);
for(const k of [-1,1])parcel.tube([0,-.114,.098],[.615*k,.39,.098],.087,wood);
parcel.box(0,-.22,.104,.24,.24,.087,col(0xf04324))
}else{
parcel.box(0,0,0,1.65,.85,1.07,wood,-3);parcel.box(0,.64,0,1.79,.5,1.21,gold);
for(const k of [-1,1])parcel.box(k*.59,0,0,.114,1.15,1.23,navy);
parcel.box(0,.42,.622,.28,.34,.066,ivory)
}
const gift=parcel.build(geoMat,root);
root.position.x=x;
wildlife.push({f:{d},root,post:true,a,offer,local,flag,gift,wave,letter,calf,wind})
}
function iceLens(group,d){
const b=new Batch();
const ring=(i,r,y=0)=>[Math.cos(i*PI/10)*r,Math.sin(i*PI/10)*r,y];
for(let i=0;i<20;i++){
b.q(ring(i,.82),ring(i+1,.82),ring(i+1,.69),ring(i,.69),i%2?col(0xffc161):white);
b.q(ring(i,.69),ring(i+1,.69),[0,0,.19],[0,0,.19],i<6?col(0x9ffaff):i%4?col(0x1593db):col(0x0d73be))
}
b.tube([-.44,.09,.2],[-.1,.51,.2],.084,white,true);
const root=b.build(geoMat,group);root.visible=false;
wildlife.push({story:true,lens:true,f:{d},root})
}
function buildLodge(section,site,from,to){
const {at}=site;
if(at<from||at-176>=to)return;
const b=new Batch(),blue=col(0x095596),cyan=col(0x20eef4),gold=col(0xffc458);
const variant=site.stage<72?0:snowHash(site.stage,7819);
const wood=col([0x64392c,0x753830,0x334953,0x885734][variant%4]),pine=col(0x132538);
function sign(d,x,lift,r,exit){
const y=heightAt(d)+lift,z=-d;
b.box(x,y-4,z,.15,4.2,.15,pine);
b.box(x,y,z,3.6*r,1.85*r,.19,white);
b.box(x,y+.085*r,z+.104,3.44*r,1.68*r,.045,blue);
const point=(u,h)=>[x+u*r,y+h*r,z+.15];
const stroke=(u,v,i,j,w=.1)=>b.tube(point(u,v),point(i,j),w*r,white);
b.q(point(-1.34,1.03),point(-.27,1.03),point(-.41,.51),point(-1.19,.51),white);
stroke(-1.43,.35,-.19,.35,.09);
stroke(-.32,.96,-.07,.92);stroke(-.07,.92,-.11,.72);stroke(-.11,.72,-.42,.66);
for(const u of [-1,-.66]){stroke(u,1.15,u+.075,1.34,.067);stroke(u+.075,1.34,u,1.53,.065)}
const tip=exit?1.35:.96;
stroke(.41,.49,tip,1.34,.15);stroke(tip-.67,1.31,tip+.075,1.31,.15);
stroke(tip,1.38,tip,.64,.15);
b.box(x,y+1.85*r,z,3.7*r,.105,.31,snowWhite)
}
for(const off of [176,86,32]){
const d=at-off;
if(d>=from&&d<to)sign(d,lodgeLane(d)+2.36,1.15,off===176?1.1:.83,true)
}
for(let j=0;j<=108;j+=3){
const d=at-j;
if(d<from||d>=to)continue;
const x=lodgeLane(d),z=-d,y=heightAt(d);
const stripe=(a,h=.062)=>[lodgeLane(a)-1.94,heightAt(a)+h,-a];
const p=stripe(d),q=stripe(d+2.97);
if(j>0)b.q(p,q,[q[0]+.29,q[1],q[2]],[p[0]+.29,p[1],p[2]],blue);
if(j>0&&j%12===0){
b.box(x+2.13,y-.23,z,.15,1.18,.15,blue);
b.box(x+2.13,y+.87,z,.195,.41,.195,cyan);
b.box(x+2.13,y+1.27,z,.24,.07,.22,snowWhite)
}
if(j%12===6){
for(const k of [-1,1])b.tube([x+k*1.16,y+.1,z+.57],[x,heightAt(d+1.1)+.1,z-1.1],.28,cyan,true)
}
}
if(at>=from&&at<to){
const x=lodgePorch(at),y=heightAt(at),z=-at;
const lamps=Array.from({length:16},(_,i)=>i%3===0||!(variant&(1<<(i+5))));
chalet(b,()=>{},x+4.15,y-.21,z-9,9.25,1,4.91+(variant>>>2)%4*.51,lamps);
for(let j=0;j<4;j++)b.box(x+.76,y-.33+j*.118,z-4.94+j*.39,3,.45,.52,wood,-3);
for(const k of [-1,1]){
b.box(x+.76+k*1.55,y-.4,z-3.76,.19,2.94,.19,wood);
b.box(x+.76+k*1.55,y+1.6,z-3.6,.29,.45,.28,gold);
b.box(x+.76+k*1.55,y+2,z-3.6,.38,.095,.35,pine)
}
b.box(x+.76,y+2.51,z-4,4.04,.32,2.43,wood,-3);
b.box(x+.76,y+2.83,z-4,4.13,.18,2.52,snowWhite);
for(let i=0;i<3;i++){
const u=x+3.65+.37*i;
b.tube([u,y,z-3.1],[u+.26,y+2.24-i*.12,z-3.5],.22,[cyan,gold,col(0xc63029)][i],true)
}
for(let i=0;i<16;i++){
b.box(x+2.5+i*.52,y+2.83-.44*Math.sin(i*PI/15),z-5.12,.123,.2,.12,i%3===0?cyan:gold)
}
}
if(b.pos.length){
const root=b.build(geoMat,mountainGroup(section,at));
wildlife.push({f:{d:from},root,lodge:true})
}
}
function buildMeetings(section,from,to){
for(let i=journeyStage(Math.max(0,from));i<=journeyStage(to+176);i++){
const site=lodgeSite(i);
if(site)buildLodge(section,site,from,to)
}
for(let i=journeyStage(Math.max(0,from));i<=journeyStage(to);i++){
const d=trailStories.lookout(i);
if(d!=null&&d>=from&&d<to)hillside(mountainGroup(section,d),{d})
}
for(let lap=Math.max(0,Math.floor(journeyStage(from)/6));lap<=Math.floor(journeyStage(to)/6);lap++){
const a=meeting(lap);
if(a.at>=from&&a.at<to)for(const o of a.offers)trailPost(section,a.at,a,o);
const lip=a.fork+forkRun+2;
if(lip>=from&&lip<to)iceLens(mountainGroup(section,lip),lip);
const d=a.fork+166;
if(d>=from&&d<to)trailPost(section,d,a,null);
const n=replyAt(lap);
if(n>=from&&n<to)thankYou(section,n,a)
}
}
function thankYou(section,n,a){
const group=mountainGroup(section,n),root=new T.Group();group.add(root);root.visible=false;
root.position.set(centerAt(n),heightAt(n),-n);
const b=new Batch(),glow=col(0xffd784),fire=col(0xf26a2c);
for(let j=0;j<17;j++){
const x=(j%2?1:-1)*(5+Math.sin(j*1.47)*4+j*.68),y=j*.76,z=-j*1.84;
b.box(x,y,z,.79,1.13,.79,fire);b.box(x,y+.12,z,.82,.78,.82,glow);
b.box(x,y-.17,z,.51,.18,.51,navy)
}
const lights=b.build(geoMat,root);
const pet=animalRig(root,'herd');
const wing=new Batch();
for(let j=0;j<6;j++){
const x=j*3.23-9.4,y=1.9*Math.sin(.93*j),z=-j*1.4;
for(const k of [-1,1]){
const v=(u,w)=>[x+k*u,y+.32*Math.sin(PI*u/1.7),z-u*.33-w];
wing.q(v(0,0),v(1.45,0),v(1.98,.45),v(0,.72),j%2?glow:white)
}
oval(wing,x,y,z-.26,.22,.196,.72,0,steel)
}
const birds=wing.build(geoMat,root);
const visitor=new T.Group();root.add(visitor);
const wave=resident(visitor,0,1),young=animalRig(root,'herd',1.15);young.root.scale.setScalar(.64);
const shower=new Batch();
for(let j=0;j<8;j++){
const x=8.5*j-36,y=Math.sin(j*7.417)*7,z=-4.7*j;
const p=(t,k=0)=>[x+t*11,y+t*3.9+k,z-2*t];
shower.q(p(0,-.094),p(0,.094),p(1,.012),p(1,-.012),j%2?glow:white);
oval(shower,x,y,z,.19,.18,.19,0,white)
}
const stars=shower.build(geoMat,root);
wildlife.push({root,f:{d:n},thanks:true,pet,lights,birds,young,stars,visitor,wave,seed:a.h})
}
function moveMeeting(o,s){
if(o.lens){
const d=o.f.d,gap=d-s.d;
o.root.visible=gap>0&&gap<81&&s.trailMemory!=null&&!(s.trailMemory&trailStories.marks.LENS)&&s.branch==='high';
if(o.root.visible){
o.root.position.set(6,heightAt(d)+1.34+.13*Math.sin(s.t*3),-d);
o.root.rotation.y=.58*Math.sin(s.t*2.1)
}
return
}
if(o.story)return moveFamily(o,s);
const {root,f}=o,delta=f.d-s.d;
if(o.thanks){
const r=s.reunion;
const reply=r?.at===f.d;
const variant=reply?r.variant:o.seed%11===3&&s.locals?.[0]?0:o.seed%9===4&&s.locals?.[3]?1:o.seed%13===2?3:-1;
root.visible=variant>=0&&delta<99&&delta> -42;
if(!root.visible)return;
o.lights.visible=variant===0;o.pet.root.visible=o.young.root.visible=variant===1;
o.birds.visible=variant===2;o.stars.visible=variant===3;
o.visitor.visible=variant===0;
const t=smooth(90,-31,delta),w=Math.min(8.1,halfAt(f.d)-1.6);
if(variant===0){
o.lights.position.set(Math.sin(s.t*.66)*1.1,1.37+t*7.4,0);
o.visitor.position.set(w,0,.2);o.visitor.rotation.y=-.64;
o.wave.rotation.z=.61*Math.sin(s.t*6)
}else if(variant===1){
for(const [j,deer] of [o.pet,o.young].entries()){
const v=clamp(31-delta*.59-j*3.1,0,50);
deer.root.position.set(w-1.61*j+.47*Math.sin(v*.25),heightAt(f.d+v)-heightAt(f.d)+.1+.069*Math.sin(s.t*10+j),-v);
deer.root.rotation.y=PI*.5;runningRig(deer,s.t*10+j,.48)
}
}else if(variant===2)o.birds.position.set(25-52*t,7+1.7*Math.sin(s.t*1.8),-8+t*8);
else o.stars.position.set(41-t*106,19-11*t,-23)
return
}
const q=s.errand;
root.visible=delta<113&&delta> -18&&(o.offer?(!q||q.lap===o.a.lap):q?.target===f.d||s.lastDrop===f.d);
if(!root.visible)return;
const box=!o.offer&&(q?.skill==='chest'||s.lastDrop===f.d&&s.lastChest);
if(!o.offer)root.position.x=q?.target===f.d?q.x:s.dropX;
const receiver=q?.target===f.d?q.id:s.lastRecipient;
const deer=!o.offer&&!box&&receiver===3;
if(o.wind){o.wind.rotation.y=.24*Math.sin(2.15*s.t);o.wind.rotation.z=.07*Math.sin(4.7*s.t)}
if(o.letter){
o.letter.visible=!!o.offer||receiver===0;
o.letter.position.x=Math.sign(root.position.x)*3.72
}
if(o.calf){
o.calf.root.visible=deer;
o.calf.root.position.set(-2.99,.032,0);o.calf.root.rotation.y=-.65
}
o.local.visible=!box&&!deer;o.gift.visible=delta>0&&(!!o.offer||box);
o.gift.position.y=o.offer?1.28+.14*Math.sin(3*s.t):0;
o.gift.rotation.y=.21*Math.sin(2*s.t);
o.flag.position.y=.05*Math.sin(4*s.t);o.wave.rotation.z=.48*Math.sin(6*s.t);
if(!o.offer){
const side=Math.sign(root.position.x);
o.local.position.x=side*2.91;o.local.rotation.y=-side*.45
}
}

function crossingArt(b,group,f,emit){
const {d,m}=f,{k,x,side,r}=m,y=heightAt(d),z=-d,w=halfAt(d);
const fire=col(0xff5f25),gold=col(0xffce37),teal=col(0x24ffd2),ice=col(0x4edaff),pine=col(0x8c4c28);
const point=(a,t,h=.064)=>[a,heightAt(d+t)+h,z-t];
function post(a,h,c){
b.box(a,y-.42,z,.19,h+.42,.18,navy);b.box(a,y+.13,z+.1,.16,h-.16,.075,c);
emit(a,y+h,z,3.3,c)
}
function arc(mesh,a,v,t,radius,width,c){
const pt=j=>[a+radius*Math.cos(j*PI/16),v+radius*Math.sin(j*PI/16),t];
for(let i=0;i<32;i++)mesh.tube(pt(i),pt(i+1),width,i%8===0?white:c,true)
}
function moving(mesh,a,h,t=0){
const root=mesh.build(geoMat,group);root.position.set(a,y+h,z+t);
wildlife.push({f,root,passage:true})
}
function paint(a,l,c){
for(let i=1;i<=4;i++)for(const sign of [-1,1]){
b.tube(point(a,-3.7*i),point(a+l*sign,-3.7*i-1.24),.29,c,true)
}
}
if(k===0){
for(const s of [-1,1]){
const inner=x+s*r,outer=s*(w+5);
post(inner,3.8,teal);
for(let j=0;j<5;j++){
const q=(j+.56)/5,a=mix(inner,outer,q),h=(.8+q*1.16)*(5.3+2.25*Math.sin(5*j+m.phase));
const crystal=(i,u)=>[a+Math.cos(i*PI/3)*abs(outer-inner)*(.146-.05*u)+s*u*.48,
y-.6+u*(h+.96*Math.cos(i*PI/3)),z-2.14+Math.sin(i*PI/3)*(2.7-u*.63)];
for(let i=0;i<6;i++){
const tip=[a+.22*s,y+h+1.3,z-2.5];
b.q(crystal(i,0),crystal(i+1,0),crystal(i+1,1),crystal(i,1),dim(col(0x3b92ba),.76+.31*Math.cos(i*2.4+j)),-4,-4);
b.q(crystal(i,1),crystal(i+1,1),tip,tip,snowWhite,-2,-2)
}
}
}
paint(x,1.12,teal)
}else if(k===1){
const l=-side*(w+.26),a=4.25*side,top=5.9;
for(const u of [l,a,side*(w+.26)]){
b.box(u,y-.46,z,.56,top+.4,.73,pine,-3);
for(const n of [.18,4.1])b.box(u,y+n,z,.64,.42,.79,steel);
b.tube([u,y+3.7,z],[u-side*1.9,y+top,z],.26,pine,true)
}
for(let n=0;n<2;n++)b.box(0,y+top+n*.34,z,2*w+2,.39,2.6,n?snowWhite:pine,n?-2:-3);
b.box((l+a)/2,y+1.43,z,abs(a-l),.62,.81,pine,-3);
for(let n=0;n<=5;n++){
const u=mix(l,a,n/5);
b.tube([u,y+2,z],[u,y+top,z],.095,steel,true);
b.box(u,y+1.5,z+.436,.46,.31,.03,gold)
}
for(let j=0;j<3;j++){
const c=(l+a)/2+(j-1)*2.06;
for(const s of [-1,1])b.tube([c,y+2.5,z],[c+.73*s,y+3.28,z],.27,gold,true)
}
post(a+.35*side,4,teal);paint(side*(w+4.25)/2,.9,teal)
}else if(k===2){
for(const dir of [-1,1]){
const a=x+dir*r;post(a,4.5,teal);
for(let i=0;i<4;i++){
const v=(j,u)=>[a-side*j*.91,y+4.51-.14*j+.23*Math.sin(j*2)-u*(1-j*.15),z-.31*j];
b.q(v(i,0),v(i+1,0),v(i+1,1),v(i,1),i%2?white:fire)
}
}
const a=side*(w+8),h=18.6;
joint(b,[a,y-2,z],[a,y+h,z],1,.36,white,9);
const rotor=new Batch();
oval(rotor,0,0,0,.96,.96,1.01,0,fire);
for(let i=0;i<3;i++){
const p=i*TWO/3,v=(u,l)=>[u*Math.cos(p)-l*Math.sin(p),u*Math.sin(p)+l*Math.cos(p),u*.061];
rotor.q(v(.42,-.3),v(2.2,-.77),v(10,-.093),v(10,.17),snowWhite);
rotor.q(v(8.61,-.22),v(9.5,-.15),v(9.5,.18),v(8.61,.23),fire)
}
moving(rotor,a,h,1.1);paint(x,.95,ice)
}else if(k===3){
const a=-side*2.7;
b.q(point(a,-1.32),point(w*side,-1.32),point(w*side,1.45),point(a,1.45),navy);
for(const s of [-1,1]){
const t=s*w;
b.box(t,y-9,z,.72,21,.93,steel);b.box(t,y+11,z,.79,.85,1,fire);
for(let j=0;j<6;j++){
const cable=n=>point(t,n*5,11.7-1.47*n+.12*n*n);
b.tube(cable(j),cable(j+1),.18,steel,true);
b.tube(cable(j),point(t,j*5),.072,navy,true);
b.tube([t,y+10.82,z],[t*.62,y+12,z],.28,steel,true)
}
for(let j=0;j<12;j++){
const k=n=>point(mix(a,w*side,n/12),s*1.38,.092);
b.tube(k(j),k(j+1),.31,j%2?navy:fire,true)
}
emit(t,y+11.7,z,3,fire)
}
b.box(0,y+11.9,z,2*w,.73,.83,steel);post(a,.88,teal);
paint(-side*(w+2.7)/2,1.19,teal)
}else if(k===4){
const a=(w+7)*side;
b.box(a,y-3,z,4,9,4,steel,-6);
const dish=(j,u)=>[a+Math.cos(j*PI/12)*u*8+side*u*u*1.35,
y+6.3+u*u*3-side*2.2*u*Math.cos(j*PI/12),z+Math.sin(j*PI/12)*u*7.6];
for(let i=0;i<24;i++){
for(let j=0;j<3;j++)b.q(dish(i,j/3),dish(i+1,j/3),dish(i+1,(j+1)/3),dish(i,(j+1)/3),i%2?white:snowWhite);
b.tube(dish(i,1),dish(i+1,1),.31,steel,true);
if(i%6===0)b.tube(dish(i,1),[a+2*side,y+15,z],.2,steel,true)
}
emit(a+2*side,y+15,z,4,ice);
const halo=new Batch();arc(halo,0,r-.47,0,r-.36,.23,gold);
for(let j=0;j<8;j++){
const v=n=>[Math.cos(n*PI/4)*(n%2?.36:1.49),2.21+Math.sin(n*PI/4)*(n%2?.36:1.49),.12];
halo.q([0,2.21,.12],v(j),v(j+1),[0,2.21,.12],gold)
}
moving(halo,0,0)
}else if(k===5){
const jet=new Batch();
for(let j=0;j<18;j++){
const rim=i=>point(x+3.15*Math.cos(i*PI/9),2.2*Math.sin(i*PI/9),.09);
b.q(point(x,0),rim(j),rim(j+1),point(x,0),col(0x1469a3));b.tube(rim(j),rim(j+1),.25,ice,true);
const p=PI*j/9,u=Math.cos(p),v=Math.sin(p),h=3.4+2*Math.sin(3.28*j+m.phase);
const spout=(i,l)=>[u*(.48+i*i*1.69)+v*l,h*i*(1.74-i*.85),v*(.46+i*i*1.4)-u*l];
for(let i=0;i<3;i++)jet.q(spout(i/3,-.23),spout((i+1)/3,-.18),spout((i+1)/3,.23),spout(i/3,.26),i===2?white:j%2?ice:col(0x228ee4));
const [px,py,pz]=spout(1.17,0);jet.box(px,py,pz,.101,.31,.11,snowWhite)
}
for(let j=0;j<6;j++){
const v=side*(w+.68+j*1.7),h=2.9+1.26*Math.cos(j*1.62);
joint(b,[v,y-2,z],[v+.43,y+h,z],1.89,1.58,steel,6)
}
moving(jet,x,.11);emit(x,y+.35,z,5,ice)
}else if(k===6){
arc(b,x,y+3.32,z,3.55,.33,gold);
for(const dir of [-1,1])emit(x+dir*3.55,y+3.32,z,3,gold);
const a=-side*(w+4.6);
oval(b,a,y+15,z,10,3.9,4,.09,fire);oval(b,a,y+15,z,4.3,4.01,4.13,.09,white);
b.box(a,y+9.4,z,4.1,1.53,1.93,navy);
for(const j of [-1,0,1])b.box(a+j*1.28,y+10.11,z+1,.97,.53,.06,ice);
for(const j of [-1,1])b.tube([a+2*j,y+10,z],[a+3.6*j,y+12,z],.19,steel,true);
paint(x,1.1,gold)
}else{
for(const s of [-1,1]){
const u=(w+1)*s;
b.box(u,y-1,z,.85,14.1,1,fire);b.box(u,y+2,z,1.14,.46,1.1,navy);
b.tube([u,y+7,z],[u*.64,y+12,z],.41,fire,true);emit(u,y+13,z,3,fire)
}
for(let j=0;j<2;j++)b.box(0,y+11.86+j*1.25,z,2*w+5,.46,1.27,fire);
for(let j=0;j<14;j++){
const pt=i=>[mix(-w-2,w+2,i/14),y+12.01+1.26*(i%2),z];
b.tube(pt(j),pt(j+1),.24,amber,true)
}
const box=new Batch();box.box(0,.14,0,6.46,3.16,2.48,fire,-6);
for(let j=-7;j<=7;j++)box.box(j*.416,.29,1.25,.124,2.85,.126,dim(fire,.69));
for(const j of [-1,1]){
box.tube([j*2.98,3.25,0],[j*1.02,11.94,0],.094,navy,true);
box.box(j*3.12,.14,1.26,.23,3.12,.16,gold)
}
box.box(0,11.48,0,2.46,.63,1.56,steel);
moving(box,0,0)
}
}
function moveCrossing({root,f},s){
const m=f.m,t=s.t;
if(m.k===2)root.rotation.z=m.side*t*1.12+m.phase;
else if(m.k===5)root.scale.y=.028+.972*smooth(-.32,.28,passTide(m,t));
else root.position.x=passTarget(m,t)
}

function projectSlope(points,from,to,stride=12){
if(!localFeatures().some(f=>f.kind==='fork'&&f.d+25<to+96&&f.d+25+forkRun>from-90)){
const delta=mountainX(from);
if(delta)for(let i=0;i<points.length;i+=3)points[i]+=delta;
return
}
if(points.length%stride)stride=3;
for(let i=0;i<points.length;i+=stride){
const d=-points[i+2],z=fanOf(d);
let lane=0;
if(z||stride>3&&fanOf(-points[i+5])){
const x=stride===3?points[i]:(points[i]+points[i+3]+points[i+6]+points[i+9])*.25;
lane=x>2?1:d>=4320&&x< -6?-2:-1
}
for(let j=i;j<i+stride;j+=3){
const u=-points[j+2],v=fanOf(u);
points[j]+=v?mountainX(u-v+forkChoice-1)+(lane||-1)*forkFan(v):mountainX(u)
}
}
}
function splitSnow(from,to,pos,spec,tints,idx){
const features=localFeatures();
for(let d=from+1;d<=to;d++){
const z=fanOf(d);
if(!z)continue;
const origin=mountainX(d-z+forkChoice-1),secret=d>=4320;
const chasm=features.some(f=>f.chasm&&d>f.d&&d<=f.d+f.chasm);
for(const lane of secret?[-2,-1,1]:[-1,1]){
if(lane===1&&chasm)continue;
const a=pos.length/3;
for(const j of [d-1,d]){
const u=z+j-d,shift=origin+lane*forkFan(u),w=halfAt(j),c=centerAt(j);
const release=smooth(779,804,u);
const l=mix(lane===1?2:lane===-1&&secret?-6:c-w,c-w,release);
const r=mix(lane===-2?-6:lane===-1?2:c+w,c+w,release);
for(const x of [l,r]){
pos.push(x+shift,heightAt(j),-j);spec.push(shift+(l+r)*.5,(r-l)*.5,0,0);
if(lane===1)tints.push(.86,1.02,1.16);
else if(lane===-2)tints.push(.98,.91,1.17);
else tints.push(1.08,1.04,.96)
}
}
idx.push(a,a+2,a+3,a,a+3,a+1)
}
}
}
function divideMountain(b,trees,from,to,emit){
for(const f of localFeatures()){
if(f.kind!=='fork')continue;
const start=f.d+forkChoice-forestKit.p;
if(start>to+40||start+forkRun+36<from)continue;
const origin=mountainX(start-1);
const pos=(k,n,x,h=0)=>[origin+x+k*forkFan(forkChoice+n),heightAt(start+n)+h,-start-n];
if(start>=from&&start<to)for(const k of start>=4320?[-2,-1,1]:[-1,1]){
const tint=k===1?col(0xffa446):k===-2?col(0xe4a1ff):col(0x43fbd1);
for(let j=0;j<5;j++){
const n=-19+7*j,x=k===1?6:k===-2?-9:-2.4;
for(const side of [-1,1])b.tube(pos(k,n,x+.57*k,.061),pos(k,n-1.6,x+side*1.19-.49*k,.061),.33,tint,true)
}
}
for(let n=0;n<forkRun;n+=2){
if(start+n<from||start+n>=to)continue;
if(start>=4320){
const crystal=(v,side,u)=>{
const d=start+v,fan=forkFan(forkChoice+v),release=smooth(99,124,v);
const edge=origin-6+(side<0?-2:-1)*fan+(centerAt(d)+6-side*halfAt(d))*release;
const spine=origin-6-1.5*fan;
const scale=smooth(0,24,v),h=(10.8+Math.sin(v*.61)+.85*Math.cos(v*.29))*scale;
return [mix(edge,spine,u)+.37*scale*Math.sin(v*.62+2*u)*Math.sin(PI*u),heightAt(d)-.15+u*h,-d]
};
for(const side of [-1,1])for(const [l,r] of [[0,.27],[.27,.71],[.71,.9],[.9,1]]){
const c=l>=.9?snowWhite:col(side<0?l<.27?0x9271c5:0x694795:0x567695);
b.q(crystal(n,side,l),crystal(n+2,side,l),crystal(n+2,side,r),crystal(n,side,r),dim(c,.94+.14*Math.sin(.61*n+r)),l>=.9?-2:-1,l>=.9?-2:-1)
}
}
const pt=(v,s,u)=>{
const fan=forkFan(forkChoice+v);
const profile=smooth(2,40,v),end=smooth(75,118,v);
const edge=2+s*(fan-end*17);
const peak=1.6*Math.sin(v*.26)*profile;
const h=profile*(16.7+2.9*Math.sin(.19*v)+1.15*Math.cos(.52*v))*(1-.3*end);
const x=mix(edge,2+peak,u)+s*.4*Math.sin(v*.49+u*13)*profile*Math.sin(PI*u);
return [origin+x,heightAt(start+v)-.17+(u*h),-start-v]
};
for(const side of [-1,1]){
for(const [l,r] of [[0,.15],[.15,.51],[.51,.82],[.82,1]]){
const c=l>=.82?snowWhite:l===0?col(0x92aac3):side>0?col(0x4f7e99):col(0x344359);
b.q(pt(n,side,l),pt(n+2,side,l),pt(n+2,side,r),pt(n,side,r),dim(c,.92+.14*Math.sin(.8*n)),l>=.82?-2:-1,l>=.82?-2:-1)
}
if(n>8&&n<109&&n%6===0){
const p=pos(side,n,2-side*.38,.06),t=side<0?col(0x4fffc8):col(0xff9328);
b.box(...p,.17,1.35,.17,navy);b.box(p[0],p[1]+1,p[2],.22,.44,.22,t);
emit(p[0],p[1]+1.4,p[2],2.36,t)
}
}
if(n>=22&&n<108&&n%4===0){
const [x,y,z]=pt(n,-1,.14),h=6+3*Math.sin(n*.72),v=(n%3)*.25;
for(const k of [-1,1])trees.q([x-2,y-.8,z-k],[x+2,y-.8,z+k],[x+2,y+h,z+k],[x-2,y+h,z-k],snowWhite,v+.001,v+.249)
}
}
if(start+forkRun>=from&&start+forkRun<to){
const end=start+forkRun;
for(const lane of start>=4320?[-2,-1,1]:[-1,1]){
if(mountainX(end)===origin+lane*forkSpan)continue;
const pavement=(j,k)=>[origin+lane*forkSpan+lane*.43*j+k*halfAt(end),heightAt(end)-j*.22,-end-j];
for(let j=0;j<74;j+=4){
b.q(pavement(j,-1),pavement(j,1),pavement(j+4,1),pavement(j+4,-1),snowWhite,-2,-2);
for(const side of [-1,1]){
const [x,y,z]=pavement(j,side);
b.box(x,y-.1,z,.17,1.3,.17,navy);
if(j%12===0)emit(x,y+1.15,z,1.7,appearance.mint)
}
}
}
}
}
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
for(const side of [-1,1]){
const px=x+side*4.43;
b.tube([px,h,-d],[px,h+5.66,-d],.137,navy,true);
for(let j=0;j<3;j++){
const point=(i,y)=>[px+side*i*.48,h+5.58-y-.11*i,-d-.18*i+.13*Math.sin(i*2)];
b.q(point(j,0),point(j+1,0),point(j+1,.87-.16*j),point(j,1.03-.16*j),j===1?white:fire)
}
b.box(px,h+.11,-d,.22,1.5,.22,leaf);emit(px,h+1.65,-d,3,leaf)
}
return
}
for(const k of [-1,1]){
const c=k<0?forestKit.x:6,y=h+4.5,t=k<0?leaf:fire;
b.box(c+k*2.8,h,-d,.26,6.8,.28,steel);b.box(c,y,-d,6.2,3.32,.42,navy);b.box(c,y,-d+.23,6.2,.19,.08,t);
const v=(u,l)=>[c+u,y+l,-d+.28];
for(const dir of [-1,1])b.tube(v(k*2.5,1.63),v(k*.98,1.63+dir*.99),.39,t);
if(k<0)for(let i=0;i<2;i++)b.q(v(-.25,.7+i*.89),v(1.94,.7+i*.89),v(.86,2.19+i*.8),v(.86,2.19+i*.8),t);
else for(const dir of [-1,1])b.tube(v(-1.18,2.49),v(-1.18+dir*1.17,.72),.39,t);
emit(c+k*2.5,y+1.61,-d+.35,3,t)
}
for(const [n,c] of [[d+68,-2.1],[d+119,-3.6]]){
arch(n,c,3.85,4.8,leaf);
for(const k of [-1,1]){
const a=c+4.45*k,y=heightAt(n);
trees.q([a-2,y,-n],[a+2,y,-n],[a+2,y+11,-n],[a-2,y+11,-n],white,.002,.248)
}
}
}
function ravine(b,f,emit){
const start=f.d,end=start+f.chasm;
for(const d of [start,end]){
const y=heightAt(d),side=d===end?-1:1;
const left=f.branch?2:centerAt(d)-halfAt(d),right=centerAt(d)+halfAt(d);
const n=Math.ceil((right-left)/.77);
const profile=i=>{
const x=mix(left,right,i/n),k=.5+.28*Math.sin(x*.92+d)+.22*Math.cos(4.6*x-.51*d);
const bed=2.81+.39*Math.cos(.61*x+d)+.27*Math.sin(x+1.56*d)+.25*k;
const shelf=.6+.67*k+.32*Math.cos(4.64*x);
const at=(h,u)=>[x,y-h,-d-side*u];
return [at(-.016,0),at(.18+.18*k,.068),at(shelf,-.18),
at(bed,.53*k),at(bed+.08+.31*k,.12+.76*k),at(7.2+k*3,-.8),at(35,.7)]
};
let prior=profile(0);
const snow=col(0xa8c5dc),ice=col(0x6993ae);
for(let i=1;i<=n;i++){
const row=profile(i);
for(let j=1;j<row.length;j++){
const cap=j===1||j===4&&Math.sin(i*.4+d)>.28;
const c=j===1?snow:cap||j===2?ice:steel;
b.q(prior[j-1],row[j-1],row[j],prior[j],dim(c,.89+.11*Math.sin(i*8+j)),cap?-2:-1,cap?-2:-1)
}
if(i%4===2){
const x=(prior[0][0]+row[0][0])*.5;
b.box(x,y+.012,-d+side*.21,.69,.016,.23,d===end?appearance.mint:amber);
if(d===end)emit(x,y,-d,1.7,appearance.mint)
}
prior=row
}
}
if(f.branch){
for(let d=start;d<end;d++){
const at=(k,h)=>[2+.13*Math.sin(2.3*k)*smooth(0,2,h),heightAt(k)-h,-k];
for(const [a,c] of [[0,.24],[.24,4],[4,34]]){
const t=a?-1:-2;
b.q(at(d,a),at(d+1,a),at(d+1,c),at(d,c),a?steel:snowWhite,t,t)
}
}
}
b.box(0,heightAt(end)-30,-(start+end)/2,40,1,f.chasm,navy)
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
const heli=new Batch(),rotor=new Batch();
oval(heli,0,0,0,1.78,1.45,2.2,0,fire);oval(heli,0,.18,.55,1.67,1.2,1.92,0,navy);
heli.tube([0,0,-1],[5.6,1,-2.9],.62,fire,true);heli.box(5.3,.9,-2.9,.55,1.61,.25,white);
heli.box(0,1.24,0,.2,.72,.2,steel);rotor.box(0,0,0,12,.11,.32,navy);rotor.box(0,0,0,.32,.11,12,navy);
for(const k of [-1,1]){
heli.box(k,-1.73,0,.15,.12,4,steel);heli.box(k,-1.7,0,.11,.84,.11,steel)
}
build(heli,{heli:true});build(rotor,{rotor:true});for(const gold of [false,true])build(aidCase(gold),{pod:true,gold});
for(const [x,p] of [[airKit.x,airKit.p],[4,91],[-3,142]]){
const [a,y,z]=ground(x,p);
for(const k of [-1,1]){b.box(x+k*3,y,z,.18,3.4,.18,fire);emit(x+k*3,y+3.4,z,4,fire)}
if(p>airKit.p)for(let i=0;i<9;i++)emit(x+Math.sin(i*.5)*i*.27,y+1+i*.84,z,4+i*.64,[1,.18,.01]);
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
for(const {root,id,mid,a,z,heli,rotor,pod,gold} of parts){
if(f.typeID===0){
const l=base+trainShift(p,t),d=l+mid;
root.position.set(4,(heightAt(l+a)+heightAt(l+z))/2,-d);
root.rotation.x=Math.atan((heightAt(l+z)-heightAt(l+a))/(z-a));
root.scale.z=1/Math.cos(root.rotation.x)
}else if(f.typeID===1)root.position.x=floeX(id,t);
else{
const d=base+airKit.p,q=smooth(-15,20,p),y=heightAt(d);
if(pod){
root.visible=p<airKit.p&&gold===(s.healed>=medLimit);root.scale.setScalar(.32+.68*smooth(0,3,airKit.p-p));
root.position.set(airKit.x,y+1.25+6.5*(1-q),-d)
}
if(heli||rotor){
root.position.set(airKit.x+22*smooth(6,61,p),y+8.7+1.96*Number(!!rotor)+.45*Math.sin(3*t),-d);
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
root.visible=false;root.position.set(-112,y+.07,z);
const panes=[];
for(let k=0;k<3;k++){
const pane=new Batch(),x=(k-1)*1.28;
pane.box(x,1.33,1.82,1.02,1.06,.051,col(0xffed95));
pane.box(x,1.69,1.86,.98,.25,.04,col(0xffae47));
pane.box(x,1.28,1.88,.75,.48,.033,white);
for(const dir of [-1,1])pane.tube([x+dir*.38,1.51,1.91],[x,1.24,1.91],.05,rust,true);
panes.push(pane.build(geoMat,root))
}
const fold=new Batch(),seal=col(0xee4227);
for(const side of [-1,1]){
const nose=[0,0,1.32],wing=[side*1.06,.13,-.79],tail=[side*.18,0,-.46],spine=[0,-.38,-.64];
fold.q(nose,wing,tail,nose,snowWhite);
fold.q(nose,tail,spine,nose,side===1?red:rust);
fold.q([side*.31,.09,.77],[side*.44,.11,.53],[side*.2,.056,-.45],[side*.15,.05,-.36],seal)
}
const letter=fold.build(geoMat,group);letter.visible=false;
wildlife.push({f,root,bridge:true,panes,letter})
}
function moveBridge({f,root,panes,letter},s){
const gap=f.d-s.d,mem=trailStories.marks;
for(let k=0;k<3;k++){
panes[k].visible=gap<64-k*14&&!!(s.trailMemory&[mem.LETTER,mem.LENS,mem.LIT][k])
}
const flight=s.postFlight;
letter.visible=flight?.bridge===f.d&&gap<35&&gap> -61;
if(letter.visible){
const p=(35-gap)/96,u=smooth(0,.42,p),v=smooth(.65,1,p);
const bank=Math.sin(p*PI*3.4);
const depth=mix(f.d-2,s.d+7+v*15,u);
letter.position.set(mix(flight.x,3.15+bank*1.65-22*v,u),
mix(heightAt(f.d)+11.2,heightAt(depth)+1.95+bank*.45+6*v,u)+Math.sin(p*PI*2)*1.24*(1-u),-depth);
letter.rotation.set(-.31+.23*bank,PI*u*.84+v*.78,.59*bank+.16)
}
const pass=s.trainPass;
if(!pass||pass.bridge!==f.d){root.visible=false;return}
const lead=-112+(s.t-pass.at)*pass.speed;
root.visible=lead>=-112&&lead<184&&s.d<f.d+13;
if(root.visible)root.position.x=lead
}

function wildArt(b,group,f,emit,trees){
if(f.kind==='paw'||f.kind==='lake')return wildTrack(b,group,f,emit);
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
const point=(j,i)=>{
const t=i*PI/11,a=j*TWO/23,co=Math.cos(a),si=Math.sin(a);
const scale=r*(1+.052*Math.sin(6*a+3*t)*Math.sin(t)+.048*Math.sin(7*t+co*2));
return [co*Math.sin(t)*scale,Math.cos(t)*scale,si*Math.sin(t)*scale]
};
for(let j=0;j<23;j++)for(let i=0;i<11;i++){
const tone=dim(snowWhite,.833+.095*Math.cos(i*2.4)+.076*Math.cos(i*.9+j*1.48));
ball.q(point(j,i),point(j+1,i),point(j+1,i+1),point(j,i+1),tone,-2,-2)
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
rock.q(a,c,q,v,dim(steel,.89+.24*Math.cos(j*3)),-1,-1);
rock.q(v,q,[.2,1,.06],v,j%3===2?snowWhite:dim(steel,1.08+j*.09),-1,-1);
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

function shoreWeight(d,zone){
const seam=scenerySeam(d);
const match=k=>+(k===zone||zone===3&&k===9||zone===4&&k===10);
return mix(match(trailLand(seam-1)),match(trailLand(seam)),smooth(-52,52,d-seam))
}
function provinceAt(n){
const d=n+10;
return !fanOf(d)&&!quietSlope(d)&&!expedition(d)&&!activePass(d)&&trailStories?.district(d)
}
function provinceBank(b,trees,emit,group,n,edge,side,area,joins){
const {id}=area,d=n+10,z=-d,key=snowHash(n,side*53+id),cycle=Math.floor(n/20);
const high=heightAt(d),x=edge(d),at=r=>x+side*r;
const wood=col(0x61392b),stone=col(0x34455d),gold=col(0xffbc54),scarlet=col(0xd13822),aqua=col(0x75f5ff);
const cliff=id>=4&&id<=7&&side===(id===4?-1:1);
const creek=id===0&&side===-1||id===2||id===3&&side===1||id===11;
function land(p,r){
const w=(joins[0]?1:smooth(0,16,p-n))*(joins[1]?1:smooth(20,4,p-n));
const sway=Math.sin(.113*p+side)*.38+Math.sin(.187*p)*.32;
const level=cliff?-Math.min(44,Math.max(0,r-1.2)*1.4):
creek&&r>=4&&r<=12?-.64:Math.min(14,r*.16)+sway;
return [edge(p)+side*r,heightAt(p)-.003+smooth(0,2,r)*mix(.21*r,level,w),-p]
}
const ice=id===11?col(0xcb4824):id===2?col(0x497c99):col(0x2f99b2);
const distances=[0,2,4,12,16,36,96];
for(let k=1;k<distances.length;k++){
const l=distances[k-1],r=distances[k],channel=creek&&l===4;
const texture=channel?(id===11?-5:-8):cliff&&l>=2?-1:-2;
const tint=channel?ice:cliff&&l>=2?stone:snowWhite;
for(let p=n;p<n+20;p+=k===1?1:4){
const end=p+(k===1?1:4);
b.q(land(p,l),land(end,l),land(end,r),land(p,r),dim(tint,.86+.08*Math.sin(.28*p)),texture,texture);
if(channel){
for(const off of [4.2,10+.63*Math.sin(p)]){
const glint=v=>{const a=land(v,off);a[1]+=.092;return a};
b.tube(glint(p),glint(end),off<5?.21:.081,id===11?gold:col(0x9ae3ef),true)
}
}
}
}
if(cliff){
for(let p=n;p<n+20;p+=5){
const post=k=>[edge(k)+side*.65,heightAt(k)+.94,-k];
const [u,h,v]=post(p);
b.box(u,h-1.1,v,.17,1.23,.17,navy);
b.box(u,h,v,.2,.2,.2,gold);
b.tube(post(p),post(p+5),.078,amber,true)
}
}
function pin(u,y,v,c,k=2.7){
b.box(u-.12,y,v-.11,.24,.36,.22,c);emit(u,y+.17,v,k,c)
}
function pine(p,off,h){
const [u,y,v]=land(p,off),w=h*.32;
for(const r of [-1,1])trees.q([u-w,y-.69,v-r*w*.59],[u+w,y-.69,v+r*w*.59],
[u+w,y+h,v+r*w*.59],[u-w,y+h,v-r*w*.59],dim(snowWhite,.85),.003,.248)
}
if(!cliff&&id<8)for(let j=0;j<6;j++)pine(n+1+j*3.32,18+snowHash(n+j,side)%23,7+snowHash(n+j,51)%13);
function rock(u,v,y,r,h,c,point=0){
const N=point?5:7;
const ring=(j,t)=>[u+Math.cos(TWO*j/N)*r*(1-.14*t)+side*point*t*.25,y+t*h,v+Math.sin(TWO*j/N)*r*(1-.14*t)];
for(let j=0;j<N;j++){
const a=ring(j,1),e=ring(j+1,1),tip=[u+side*point*.33,y+h+(point||.24),v];
const tex=point?-8:-1;
b.q(ring(j,0),ring(j+1,0),e,a,dim(c,.77+.22*Math.sin(j*1.83)),tex,tex);
b.q(a,e,tip,tip,point?dim(aqua,.71+.22*Math.cos(j)):snowWhite,tex,tex)
}
}
function hoop(part,u,y,v,r,w,c,N=16){
const dot=(j,l)=>[u+l*Math.cos(TWO*j/N),y+l*Math.sin(TWO*j/N),v];
for(let j=0;j<N;j++)part.q(dot(j,r),dot(j+1,r),dot(j+1,r-w),dot(j,r-w),dim(c,.84+.16*Math.sin(j*TWO/N)))
}
function wheel(u,y,v){
const rotor=new Batch();
for(const a of [-.7,.7])hoop(rotor,0,0,a,3.3,.33,wood,24);
for(let i=0;i<12;i++){
const t=i*PI/6,l=3.08*Math.cos(t),h=3.08*Math.sin(t);
rotor.tube([0,0,0],[l,h,0],.19,wood,true);rotor.box(l-.3,h-.17,0,.6,.34,1.76,i%3?wood:snowWhite)
}
rotor.box(0,-.39,0,.78,.78,2.5,stone);
const root=rotor.build(geoMat,mountainGroup(group,d));root.position.set(u,y,v);
wildlife.push({f:{d},root,rotor:true})
}
if(id===0||id===2){
const birch=id===2;
for(let j=0;j<3;j++){
const p=n+3+j*6+(key>>>(3*j))%3,[u,y,v]=land(p,j===1?14:2.5),h=5+((key>>>(j*5))%6);
const trunk=birch?col(0xe0d9cc):wood,lean=.18*side*(j-1);
b.tube([u,y-.66,v],[u+lean,y+h,v],.34,trunk,true);
for(let i=0;i<7;i++){
const a=i*2.4+j,l=u+lean*i/7,h0=y+h*(.32+i*.088),u1=l+Math.cos(a)*(2.7-.21*i),v1=v+2.4*Math.sin(a);
const tip=[u1,h0+1.7,v1];
b.tube([l,h0,v],tip,.13,trunk,true);
b.tube(tip,[u1+.63*Math.sin(a),h0+2.94,v1-.42],.058,trunk,true);
if(birch)b.tube([l-.16,h0-.39,v+.12],[l+.19,h0-.33,v+.12],.09,navy,true);
else{
const colour=[0x9d241b,0xcd421f,0xe8822a,0xc83828][(j+key)%4];
for(let m=0;m<9;m++){
const q=m*2.39+i*.71,r=.31+1.1*(m%4)/3;
const l=u1+r*Math.cos(q),v2=v1+r*Math.sin(q),h1=h0+1.53+.32*Math.sin(7*q)+.39*Math.cos(i);
const w=.64+.26*Math.sin(q*5),t=.49*Math.cos(q*3);
const c=dim(col(colour),.76+.21*Math.sin(m+i*.5));
b.q([l-w,h1-.14,v2-t],[l-.18,h1-.51,v2+.39],[l+w,h1+.17,v2+t],[l+.08,h1+.49,v2-.26],c,-3,-3);
if(m%3===0)b.tube([l-.51,h1+.29,v2],[l+.24,h1+.42,v2+.36],.124,snowWhite,true)
}
}
}
}
if(birch)for(let i=0;i<36;i++){
const [l,h,v]=land(n+i*.55,2.8+.63*Math.sin(i*.6));
b.tube([l,h-.52,v],[l+.36*Math.cos(i),h+.84+.32*Math.sin(i),v-.3],.077,col(0xba9056),true)
}
}
if(id===1||id===3){
if((cycle+side+1)%3!==1&&(id===1||creek||key%3===1)){
const mill=id===3&&creek,u=at(mill?16:8+key%4),h=high+1;
chalet(b,emit,u,h,z,9,side,4.8+key%3,true);
if(mill)wheel(at(8),high+2.24,z);
if(id===1){
for(const y of [h+3.1,h+6.05]){
const pt=(a,v)=>[u+5.75*a,y+Math.abs(a)**3*.76,v];
for(let j=-2;j<2;j++){
const a=pt(j/2,z+4.55),e=pt((j+1)/2,z+4.55);
b.q(a,e,[e[0],y+.68,z+2.6],[a[0],y+.68,z+2.6],snowWhite,-2,-2);
b.tube(a,e,.23,scarlet,true)
}
}
}
}
if(id===1||side<0){
const pole=k=>[edge(k)+side*2.12,heightAt(k)+5.4,-k];
const [l,h,v]=pole(n);b.box(l,h-5.67,v,.21,5.94,.21,wood);
for(let j=0;j<4;j++){
const point=i=>[mix(l,pole(n+20)[0],i/4),mix(h,pole(n+20)[1],i/4)-1.06*Math.sin(i*PI/4),v-i*5];
const p=point(j);b.tube(p,point(j+1),.064,navy,true);
const pointOnLamp=(i,r,h)=>[p[0]+r*Math.sin(i*PI/4),p[1]-h,p[2]+r*Math.cos(i*PI/4)];
for(let k=0;k<8;k++)for(const [a,c,l0,l1] of [[.17,.43,.08,.36],[.43,.43,.36,.78],[.43,.19,.78,1.03]])
b.q(pointOnLamp(k,a,l0),pointOnLamp(k+1,a,l0),pointOnLamp(k+1,c,l1),pointOnLamp(k,c,l1),dim(l0===.36?col(0xff7028):scarlet,.84+.16*Math.cos(.78*k)));
b.tube(pointOnLamp(0,0,1.02),pointOnLamp(0,0,1.43),.095,gold,true);
emit(p[0],p[1]-.46,p[2],4,[1,.42,.09])
}
}
}
if(id===4||id===7||id===11){
const red=id===7;
for(let k=0;k<8;k++){
const p=n+2+2.32*k,off=cliff?32+(k%3)*5:creek?15+k%3:5+k%3*3.2;
const h=cliff?-49:-3,r=red?3.88:2.3;
rock(edge(p)+side*off,-p,heightAt(p)+h,r,cliff?33+key%19:9+snowHash(n+k,side)%17,red?col(0xa84e35):id===11?col(0x312636):col(0x3e526d))
}
if(id===11){
const hot=col(0xff6521);
for(let k=0;k<4;k++){
const p=d-6+k*4,u=edge(p)+side*(12.6+Math.sin(k)),v=-p,y=heightAt(p);
const point=(i,w)=>[u+side*(.71*i-.9*Math.cos(i*1.9+k)),y-.7+2.5*i,v+.47*Math.sin(i+k)+w];
for(let t=0;t<4;t++){
const r=.34+.16*Math.sin(t*2.74+k);
b.q(point(t,-r),point(t+1,-r),point(t+1,r),point(t,r),hot,-5,-5);
b.tube(point(t,0),point(t+1,0),.21,gold,true)
}
emit(u,y+2.75,v,7.6,[1,.28,.06])
}
const steam=new T.BufferGeometry(),points=[],sizes=[];
for(let k=0;k<10;k++){
const p=d+Math.sin(k*4.1)*3.6;
points.push(edge(p)+side*(4.7+(k%3)*.6),heightAt(p)+.2,-p);sizes.push(.8+.7*Math.cos(k))
}
attr(steam,'radius',sizes,1);
mountainGroup(group,d).add(Batch.anchor(new T.Points(steam,vapourMat),points))
}
if(red&&side===-1&&cycle%4===1){
const mid=centerAt(d),r=halfAt(d)+4;
for(const sign of [-1,1])rock(mid+sign*r,z,high-9,3.78,21,col(0x983d29));
function arch(j,top,front){
const t=PI*j/18,h=Math.sin(t);
return [mid+(r+top*1.9)*Math.cos(t),high+6.5+7.6*h+top*3.54+.42*Math.cos(j*2.6),
z+front*(3.1+.41*Math.sin(j*1.9))+.32*Math.sin(j)]
}
for(let j=0;j<18;j++){
for(const k of [-1,1])b.q(arch(j,0,k),arch(j+1,0,k),arch(j+1,1,k),arch(j,1,k),dim(col(0xb85a35),.86+.11*Math.sin(j)), -1,-1);
for(const top of [0,1])b.q(arch(j,top,-1),arch(j+1,top,-1),arch(j+1,top,1),arch(j,top,1),top?snowWhite:col(0x814034),top?-2:-1,top?-2:-1)
}
}
}
if(id===5&&side<0&&cycle%2===0){
const mid=centerAt(d),reach=halfAt(d)+5;
for(const m of [-1,1]){
const u=mid+m*reach;
for(const a of [-1,1])b.tube([u+1.92*a,high-10,z],[u+.66*a,high+14,z],.38,steel,true);
for(let k=0;k<6;k++)b.tube([u-1.4,high+2*k,z],[u+1.4,high+2*k+2,z],.18,stone,true);
b.box(u,high+13.9,z,2,.57,7.6,stone);pin(u,high+14.5,z,scarlet);
b.tube([mid-83,high+14.26,z+m*3],[mid+83,high+14.26,z+m*3],.13,navy,true);
const cab=new Batch();
cab.box(0,0,0,3.22,2.8,2.32,scarlet);cab.box(0,.79,0,3.31,1.6,2.4,navy);
cab.box(0,2.72,0,3.43,.23,2.51,snowWhite);
for(const j of [-1,0,1])cab.box(j*1.41,.75,1.22,.11,1.65,.12,steel);
cab.tube([0,2.91,0],[0,4.26,0],.22,navy,true);
const root=cab.build(geoMat,mountainGroup(group,d));root.position.set(mid,high+10,z+m*3);
wildlife.push({f:{d},car:m,root,mid,scenic:true})
}
}
if(id===6&&!cliff&&cycle%3!==1){
const u=at(13),r=5+key%4;
b.box(u,high-2,z,2*r,7,2*r,stone,-6);
for(let k=-3;k<=3;k++)b.box(u+1.3*k,high+2.7,z+r+.1,.87,1.3,.13,k%3?aqua:gold);
for(let j=0;j<16;j++){
const point=(k,h)=>[u+r*Math.cos(k*PI/8)*Math.cos(h),high+5+r*Math.sin(h),z+r*Math.sin(k*PI/8)*Math.cos(h)];
for(let t=0;t<5;t++){
const a=t*PI/10,e=(t+1)*PI/10;
b.q(point(j,a),point(j+1,a),point(j+1,e),point(j,e),j===3?navy:dim(snowWhite,.74+.14*Math.sin(j*.39)+t*.042))
}
}
const end=[u+r*.71,high+r+7,z+4];
b.tube([u,high+6,z],end,1.43,navy,true);pin(end[0],end[1],end[2],aqua,4.4)
}
if(id===8||id===9){
const frost=id===9;
for(let j=0;j<8;j++){
const p=n+j*2.5,scale=snowHash(p*2,side)%7;
rock(edge(p)+side*(frost?6:4.7+j%3),-p,heightAt(p)-1.3,2.34,(frost?10:2)+scale,frost?col(0x497ebb):col(0x1994bd),frost?1.5:3.5);
if(j%3===1)pin(edge(p)+side*2.75,heightAt(p)+2+scale*.6,-p,aqua,4)
}
if(!frost||cycle%3===1){
const pt=(p,k)=>[mix(edge(p)+side*5,centerAt(p),k),heightAt(p)+12+8*k+Math.sin(.32*p+side),-p];
for(let j=n;j<n+20;j+=4){
b.q(pt(j,0),pt(j+4,0),pt(j+4,1),pt(j,1),frost?col(0x75accb):col(0x245f9b),-8,-8);
const [u,y,v]=pt(j,.62+.23*Math.cos(j));
rock(u,v,y,.83,-2-(j%3),aqua,-1.3)
}
}
}
if(id===10){
const u=at(4.9);
b.box(u,high-2,z,3.5,11,3.5,stone,-6);
for(const i of [0,4.2,8.35])b.box(u,high+i,z,4,.42,4,dim(steel,1.8),-6);
b.box(u,high+9,z,4.2,.41,4.1,white);pin(u,high+9.4,z,gold);
if(side<0&&cycle%3===0){
const mid=centerAt(d),r=halfAt(d)+5;
b.box(mid,high+8.6,z,r*2,1.61,3.16,stone,-6);
b.box(mid,high+10.2,z,r*2,.34,3.43,white);
hoop(b,mid,high+13.4,z,4.43,.71,gold,32);hoop(b,mid,high+13.4,z,3.37,.14,aqua,32);
pin(mid,high+13.4,z,gold,7)
}
}
}

function wildBanks(b,trees,from,to,emit,group){
const mint=appearance.mint;
for(let n=from;n<to;n+=20){
const zone=trailLand(n+10),forest=shoreWeight(n+10,3),lake=shoreWeight(n+10,4);
const crossing=activePass(n+10),bridge=crossing?.id===3;
const hut=quietSlope(n)&&lodgeSite(journeyStage(n+10));
const area=provinceAt(n),joins=area&&[provinceAt(n-20)===area,provinceAt(n+20)===area];
if(!area&&!crossing&&zone>=6&&!quietSlope(n)&&!expedition(n+10))wayside(b,mountainGroup(group,n+10),n,zone,emit);
for(const side of [-1,1]){
const edge=d=>centerAt(d)+side*halfAt(d);
if(area){provinceBank(b,trees,emit,group,n,edge,side,area,joins);continue}
const porch=hut&&side>0&&n<hut.at+31&&n+20>hut.at-16;
if(bridge||!crossing&&(zone===2||zone===5||zone===8||zone===11)&&!quietSlope(n)&&!expedition(n+10)){
const open=bridge||zone===11||side===(zone===2?1:zone===5?-1:0);
rockFace(b,trees,n,n+20,edge,side,open,emit);
if(open){
for(let k=n;k<n+20;k+=5){
const pt=d=>[edge(d),heightAt(d)+.83,-d];
b.box(edge(k),heightAt(k),-k,.16,1,.16,navy);
b.tube(pt(k),pt(k+5),.067,amber,true)
}
}
}else{
if((zone===0||zone===1||zone===3)&&!quietSlope(n)&&!expedition(n+10))snowSpur(b,n,n+20,side,true);
const pt=(k,h)=>{
const shore=shoreWeight(k,4),u=Math.min(1,h/10);
const drift=u*(.92*Math.sin(.16*k+side)+.46*Math.cos(.115*k+.76*h))
+smooth(0,3,h)*(.38+.31*Math.sin(.71*k+side)+.16*Math.cos(.82*k-.51*h));
const hill=(h*.23+drift)*smooth(0,35,abs(k-trailSeam(k)));
const roll=u*shore*(.54+.36*Math.sin(.086*k+side)+.19*Math.cos(.196*k+.45*h))*smooth(46,10,h);
const basin=basinOpening(k)*smooth(0,25,h);
const base=heightAt(k)+(1-shore)*hill-.052-.19*shore*u+roll-basin*(16+h*.24);
if(porch){
const apron=smooth(0,3,h)*smooth(27,14,h)*smooth(21,9,abs(k-hut.at-6));
return [edge(k)+h,mix(base,heightAt(hut.at)-.12,apron),-k]
}
const shelf=side>0&&k>25&&k<55?smooth(0,3,h)*smooth(20,12,h)*smooth(25,35,k)*smooth(55,46,k):0;
return [edge(k)+side*h,shelf?mix(base,heightAt(42)+.88,shelf):base,-k]
};
for(let j=n;j<n+20;j++){
const near=pt(j,0),next=pt(j+1,0);
near[1]+=.051;next[1]+=.051;
const tone=dim(col(0xa8c6e3),.94+.046*Math.sin(.18*j+side));
const k=n+4*Math.floor((j-n)/4),a=pt(k,3),c=pt(k+4,3);
const at=d=>[mix(a[0],c[0],(d-k)/4),mix(a[1],c[1],(d-k)/4),-d];
b.q(near,next,at(j+1),at(j),tone,-2,-2)
}
for(let j=n;j<n+20;j+=4){
const tint=.92;
for(const [a,c] of [[3,11],[11,27],[27,95]]){
const water=shoreWeight(j,4)*smooth(2,21,a);
const ice=col(0x658da9),land=col(0x96b0ce);
b.q(pt(j,a),pt(j+4,a),pt(j+4,c),pt(j,c),land.map((v,i)=>mix(v*tint,ice[i],water)),-2,-2)
}
}
if(zone<6&&lake<.34&&!quietSlope(n)&&!(n>=20&&n<=40&&side>0)){
for(let j=0;j<2;j++){
const d=n+5+j*10+3.35*Math.sin(n+j*16.16+side),u=2.42+1.11*Math.cos(.82*d);
const [x,y]=pt(d,u);
treeLine(b,trees,x,y,d,side,(n+7*j)*side)
}
}
for(let i=0;i<(zone===6?3:zone===7?1:zone===9?5:zone===10?2:Math.round(9+8*forest-6*lake));i++){
const d=n+20*rand(),u=rand(),clearing=side>0&&d>28&&d<51;
const away=38*lake+(zone===6||zone===7?17:zone===9?8:clearing?16:1.1)+u**1.88*30;
const [x,ground]=pt(d,porch?away+18:away),y=ground-.82;
const scale=rand(),h=(4.1+scale*14.8+5*forest)*(.74+.26*smooth(1,11,away))*(1-.76*basinOpening(d));
const k=Math.floor(rand()*4),w=h*(.225+.051*Math.sin(d*.91+k));
const slant=.024*h*Math.sin(.31*d),az=d*.45+k;
for(const v of [0,1]){
const a=az+v*PI/2,r=w*Math.cos(a),t=w*Math.sin(a);
const tint=dim(snowWhite,.71+.32*rand());
trees.q([x-r,y,-d-t],[x+r,y,-d+t],[x+r+slant,y+h,-d+t],[x-r+slant,y+h,-d-t],tint,k*.25+.002,k*.25+.248)
}
}
}
if(quietSlope(n)){
const a=snowHash(n,side+81);
if(!porch&&lake>.63&&a%5<2&&abs(sunsetMetre(n)-1717)>45){
for(let i=0;i<3;i++){
const d=n+3+i*5,x=edge(d)+side*(8+(a>>>(6*i))%17),y=heightAt(d)-.41;
const h=4.6+((a>>>(5*i))%9)*.88,w=h*.216;
for(const v of [-1,1])trees.q([x-w,y,-d+w*v*.62],[x+w,y,-d-w*v*.62],[x+w,y+h,-d-w*v*.62],[x-w,y+h,-d+w*v*.62],dim(snowWhite,.88+.045*i),i*.25+.002,i*.25+.248)
}
}
if(!porch&&n%40===0){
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
function wildTrack(b,group,f,emit){
const {x,d,r}=f;
if(f.kind==='paw'){
const a=new Batch();
const pad=(u,v,w)=>oval(b,x+u,heightAt(d+v)+.1,-d-v,w,.052,w*.91,0,col(0xffb222));
pad(0,-.53,1.16);for(let i=-1.5;i<=1.5;i++)pad(i*.76,1.32-.36*abs(i),.36);
if(!f.n){
wildlife.push({f,...animalRig(group,'fox')})
}
return
}
const ice=new Batch(),pt=(u,v,h=.063)=>[x+u,heightAt(d+v)+h,-d-v];
const red=col(0xff4327),water=col(0x092236);
for(let j=0;j<7;j++)b.q(pt(-r,j),pt(r,j),pt(r,j+1),pt(-r,j+1),water);
const count=Math.ceil(r*2.3);
for(let j=0;j<count;j++){
const a=mix(-r,r,j/count),c=mix(-r,r,(j+1)/count);
const serrated=.54+.32*Math.sin(j*3.4);
const slab=[pt(a,0),pt(c,.16),pt(c-.02,serrated+2),pt(a+.09,2.24+.39*Math.cos(j))];
ice.q(...slab,dim(col(0x6097ac),.85+.21*Math.sin(j*6.9)));
ice.q(pt(a+.098,2.47),pt(c,2.41+serrated),pt(c,6.76),pt(a,7),dim(col(0x406d89),.84+.19*Math.sin(j*2.9)));
for(let k=0;k<6;k++){
const point=i=>pt(a+.26*Math.sin(i*7+j),i+.07,.108);
ice.tube(point(k),point(k+1),.061,white,true)
}
for(const v of [0,7])b.q(pt(a,v-.41,.09),pt(c,v-.41,.09),pt(c+.2,v,.09),pt(a+.2,v,.09),j%2?red:white)
}
for(const s of [-1,1]){
const X=x+s*r;
for(const v of [0,7]){
const y=heightAt(d+v),z=-d-v;
b.box(X,y-.08,z,.121,1.72,.121,red);
for(let j=0;j<3;j++)b.box(X,y+.21+j*.39,z,.129,.19,.129,white);
b.q([X,y+1.58,z],[X-s*.88,y+1.38,z-.21],[X,y+.93,z],[X,y+.93,z],red);
emit(X,y+1.62,z,3.21,[1,.087,.018])
}
for(let j=0;j<7;j++)b.tube(pt(s*r,j,.13),pt(s*r,j+1,.13),.125,j%2?white:red,true)
}
const sign=sg(centerAt(d)-x)||-f.side,safe=x+sign*(r+1.83);
for(let j=0;j<3;j++)for(const s of [-1,1]){
const v=-13+j*4;
b.tube(pt(safe-x+s*.84,v,.073),pt(safe-x,v+1.07,.073),.235,col(0x1ce4b4),true)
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
function moveEncounter(entry,s){
const {f,root,chute}=entry;
const left=f.d-s.d;
if(f.kind==='paw'){
const p=clamp((17-left)/64),x=f.x*(1-2*p);
root.visible=left> -69&&left<53;
root.position.set(x,heightAt(f.d+64*p)+.25*abs(Math.sin(12*s.t)),-f.d-64*p);
root.rotation.set(0,PI/2+.36*f.side,.08*Math.sin(12*s.t));root.scale.setScalar(1.35);runningRig(entry,12*s.t,.67);return
}
if(f.kind==='lake'){
root.visible=left>11;root.position.y=.04+.034*clamp(1-left/32)*Math.sin(17*s.t);return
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
root.scale.y=.96+.25*Math.sin(s.t*6);root.scale.x=appearance.portrait?.55:.86
}


function makeLodgeRoom(){
const room=new T.Group(),b=new Batch(),timber=col(0x693c25),coal=col(0x18202a),rim=col(0xad6436),sun=col(0xffcc75),birch=col(0xf4cc8f);
const box=(...a)=>b.box(...a);
for(let i=0;i<16;i++)box(0,-.06,i*.42-2.85,16,.06,.407,dim(timber,.88+(i%4)*.08),-3);
const glass=new Batch();
for(let i=0;i<3;i++)glass.box(0,.25*i,-1.91,15,.255,.36,timber,-3);
for(let w=-4;w<=4;w++){
const x=w*1.97;
glass.box(x,.5,-1.93,.16,2.9,.26,timber,-3);
glass.box(x,.5,-1.78,.13,2.9,.09,rim,-3);
glass.box(x+.98,2.24,-1.96,1.9,.058,.07,coal);
glass.box(x+.98,2.92,-1.92,1.93,.66,.24,timber,-3);
glass.box(x+.98,.71,-1.78,2,.095,.58,rim,-3)
}
glass.box(0,3.19,-1.82,16,.33,.57,timber,-3);
glass.box(0,3.44,0,16,.15,7,timber,-3);
glass.build(geoMat,room);
for(let i=0;i<6;i++)box(.2,.72,.65+.31*i,7,.14,.304,dim(rim,.87+.072*(i%3)),-3);
box(0,.45,-1.1,8,.17,.48,timber,-3);
for(let i=-6;i<=6;i++){
const x=i*.45,h=2.75-.18*Math.cos(x*1.9);
if(i<6)b.tube([x,h,-1.34],[x+.45,2.75-.18*Math.cos((x+.45)*1.9),-1.34],.019,coal,true);
b.tube([x,h,-1.34],[x,h-.1,-1.34],.028,coal,true);
oval(b,x,h-.15,-1.34,.055,.078,.055,0,sun)
}
box(1.34,0,-.52,1.04,.19,.79,coal);box(1.34,.16,-.52,.95,1.04,.63,coal);
box(1.34,.34,-.186,.79,.65,.063,rim);box(1.34,.38,-.14,.71,.57,.06,col(0x6b2218));
for(let i=0;i<12;i++){
const x=1.04+i*.054,y=.68+.23*Math.sin(2.72*i);
b.tube([x,.43,-.091],[x+.04,y,-.091],.087,col(0xf45014));
b.tube([x,.43,-.077],[x-.02,.77*y,-.077],.057,sun)
}
box(1.34,1.17,-.52,1.06,.09,.78,coal);box(1.34,1.26,-.52,.235,2.23,.24,coal);
for(const h of [1.43,2.78])box(1.34,h,-.52,.27,.07,.27,rim);
for(let i=0;i<5;i++){
const x=2.03+.202*(i%3)+(i>2?.1:0),y=.1+.18*(i>2);
joint(b,[x,y,-.99],[x,y,-.17],.098,.105,timber,9);oval(b,x,y,-.169,.088,.09,.014,0,birch)
}
const tea=new Batch(),loaf=new Batch();
box(-.29,.866,1.33,1.22,.012,.79,col(0x994137));
for(let i=0;i<4;i++)box(-.8+i*.31,.878,1.33,.018,.009,.77,birch);
joint(b,[-.38,.88,1.37],[-.38,1.245,1.37],.149,.189,col(0x166e72),22);
for(const [h,r,c] of [[1.234,.192,birch],[1.24,.163,col(0x352123)],[.908,.157,coal]]){
oval(b,-.38,h,1.37,r,.013,r,0,c)
}
for(let i=0;i<12;i++){
const pt=j=>[-.54-.137*Math.sin(j*PI/12),1.069+.108*Math.cos(j*PI/12),1.37];
joint(b,pt(i),pt(i+1),.022,.022,col(0x219e98),6)
}
oval(tea,-.38,1.25,1.37,.159,.01,.159,0,col(0x89cade));
const peak=(x,y)=>[-.38+x,1.04+y,1.546-.05*Math.abs(x)];
for(const [x,h,u,a] of [[-.091,0,-.024,.093],[-.024,.093,.048,0],[.008,.04,.049,.079],[.049,.079,.103,0],[-.085,-.025,.084,-.025]]){
b.tube(peak(x,h),peak(u,a),.016,birch,true)
}
box(.41,.867,1.48,.97,.057,.58,birch,-3);
for(let i=0;i<13;i++){
const z=1.28+.37*(.5+.5*Math.sin(i*17));
oval(b,.072+.058*i,.929,z,.013,.009,.014,0,rim)
}
for(let i=0;i<6;i++){
const x=.115+.119*i,h=.092+.056*Math.sin(PI*i/5);
oval(loaf,x,.961,1.45,.109,h,.173,0,i%2?col(0xb45318):col(0xdb8021));
loaf.tube([x-.034,.954+h,1.42],[x+.031,.932+h,1.55],.023,sun,true)
}
room.userData.loaf=loaf.build(geoMat,room);room.userData.tea=tea.build(geoMat,room);
b.build(geoMat,room);room.visible=false;return room
}
function visitDetails(s){
const v=s.visit;
if(v.kind==='talk'){
const q=v.choices[v.pick].job,first=routeHint(q);
const line=[
['顺路的话，能帮我把这封信捎给小川吗？','小川回信了！能帮忙送到山顶报亭吗？','灯塔那儿，有人在等这两封家书。'],
['风正好！帮我去前面的塔测个风速吧。','想把昨夜的霜，留在山下的冰芯箱里。','风停之前，帮我穿过两道绿门吧。'],
['地图上只有两道弯。你能找到宝箱吗？','慢些滑，冰壁下还藏着半张图。','两张图合起来，指向了旧矿道。'],
['小鹿跟丢了鹿群，帮我找找它吧。','那只小鹿还记得你，给它捎点草料吧。','带它回家吧，别惊动林子里的鹿群。'],
['巡逻站还等着这箱药，路上别摔了。','断崖那边的救援队还缺绷带。','天黑前，帮我点亮最后一盏灯吧。'],
['前面有颗星落进林子了，想去找找吗？','把这点星光带去照亮下一座信标吧。','穿过绿门，帮我把底片带回暗房。']
][q.id][q.index];
const next=q.route[1],later=next==='S'?'最左秘径':next==='R'?'右线跳台':q.lap>=1?'中线':'左侧林道';
return {title:q.name,line,route:first+(next?'　›　'+later:''),goal:missionRules[q.skill],prize:'雪币 +'+q.prize}
}
return {title:v.name,line:(v.returning?'上次停在这里':'靠站休息')+'　/　'+distanceText(s.d),goal:v.message||(s.errand?'带着委托　·　'+s.errand.name:v.returning?'出发后，本次存档将清除。':'保存后，下次从这间木屋继续。')}
}

function roadPaint(g){
function shape(ps,c){
g.beginPath();g.moveTo(ps[0],ps[1]);for(let i=2;i<ps.length;i+=2)g.lineTo(ps[i],ps[i+1]);
g.closePath();g.fillStyle=c;g.fill()
}
function slant(x,y,w,h,c,d=8){shape([x+d,y,x+w,y,x+w-d,y+h,x,y+h],c)}
function line(ps,c,size=2){
g.lineWidth=size;g.lineCap=g.lineJoin='round';g.beginPath();g.moveTo(ps[0],ps[1]);
for(let i=2;i<ps.length;i+=2)g.lineTo(ps[i],ps[i+1]);
g.strokeStyle=c;g.stroke()
}
function word(t,x,y,size,c,max=400,align='left',slant=.1){
g.save();g.translate(x,y);g.transform(1,0,-slant,1,0,0);
g.font='bold '+size+'px sans-serif';g.fillStyle=c;g.textAlign=align;g.textBaseline='middle';
const width=g.measureText(t).width;if(width>max)g.scale(max/width,1);
if(size>20&&g.strokeText){g.strokeStyle=c;g.lineWidth=size*.022;g.strokeText(t,0,0)}
g.fillText(t,0,0);g.restore()
}
function icon(type,x,y,c,k=1){
g.save();g.translate(x,y);g.scale(k,k);
if(type==='bread'){
line([-15,6,-14,-1,-9,-7,0,-9,9,-7,14,-1,15,6,10,9,-10,9,-15,6],c,2.4);
for(const d of [-6,0,6])line([d-1,-5,d+1,0],c,2.1)
}else if(type==='talk'){
line([-13,-9,13,-9,13,9,-13,9,-13,-9,0,1,13,-9],c,2.5)
}else if(type==='save'){
line([-12,-12,7,-12,12,-7,12,12,-12,12,-12,-12,-6,-12,-6,-4,5,-4,5,-12],c,2.3);
line([-6,11,-6,3,6,3,6,11],c,2.3)
}else{
line([-12,-4,8,-4,7,4,4,8,-7,8,-11,4,-12,-4],c,2.4);line([9,-3,14,-2,14,2,8,4],c,2.2);
line([-13,12,11,12],c,2.5);
for(const dx of [-6,1])line([dx,-8,dx+1,-11,dx,-14],c,2)
}
g.restore()
}
return {shape,slant,line,word,icon}
}
function paintRoadSign(g,p,touch){
const {slant,word,icon,line}=roadPaint(g);
const [kind,title,place,left]=p,talk=kind==='talk',cancel=kind==='cancel';
const c=talk?'#ffdc77':cancel?'#e7f6ff':'#74fff0';
slant(0,0,204,63,'rgba(3,19,40,.96)',11);
slant(0,0,10,63,c,11);slant(12,60,180,3,c,1);
icon(kind,33,30,c,.94);
word(title,55,20,21,c,101);
word(place+(left<=0?'　刚路过':'　'+left+' m'),55,43,14,'#fff',130);
if(!touch)word('↵',177,19,20,c,24,'center');
else if(cancel)word('×',177,19,25,c,24,'center');
else if(talk)line([171,14,178,21,171,28],c,3);
else{line([169,26,181,14],c,3);line([170,14,181,14,181,25],c,3)}
}
function paintVisitMenu(g,s,w,h,bounds,add){
const v=s.visit,info=visitDetails(s),talk=v.kind==='talk',hut=v.kind==='hut',tall=w<h*1.1;
const {slant,line,word,icon,shape}=roadPaint(g);
const lime='#dcff39',aqua='#78ffef',gold='#ffda78',white='#f5fbff',navy='#061e37',ice='#cce3f7',glass='rgba(25,61,98,.94)';
const {left,top,bottom}=bounds;
const scale=Math.min((w-(left*2))/(tall?456:808),(h-top-bottom)/(tall?694:418));
const x=tall?(w-424*scale)/2:Math.max(left,w*.058),y=tall?h-bottom-387*scale:top+(h-top-bottom-383*scale)*.5;
const grad=tall?g.createLinearGradient(0,h,0,0):g.createLinearGradient(0,0,w,0);
grad.addColorStop(0,'rgba(3,15,37,.99)');grad.addColorStop(tall?.45:.29,'rgba(4,23,49,.91)');
grad.addColorStop(tall?.7:.64,'rgba(4,24,48,0)');
g.fillStyle=grad;g.fillRect(0,0,w,h);g.save();g.translate(x,y);g.scale(scale,scale);
function hit(key,label,a,b,c,d){add(key,label,x+a*scale,y+b*scale,c*scale,d*scale)}
function action(key,label,a,b,width,primary=false){
const h=63,c=primary?navy:white;
slant(a,b+4,width,h,primary?'#8ca826':'#102840',12);
slant(a,b,width,h,primary?lime:glass,12);
if(primary){
shape([a-5,b+7,a+32,b-2,a+width*.67,b-3,a+width*.56,b+5],lime);
for(const n of [0,10])line([a+width-50+n,b+22,a+width-41+n,b+31,a+width-50+n,b+40],c,4)
}
if(key==='save')icon('save',a+29,b+31,aqua,.83);
const dx=primary?-11:key==='save'?14:0;
word(label,a+width/2+dx,b+32,primary?25:20,c,width-(primary?75:key==='save'?63:26),'center',.16);
hit(key,label,a,b,width,h)
}
slant(4,7,18,13,lime,5);slant(24,7,8,13,aqua,5);
word(talk?'雪山故人    /    沿途委托':hut?(v.returning?'驿站续滑':'山间小憩')+'    /    '+distanceText(s.d):'已停稳    /    '+distanceText(s.d),44,13,16,aqua,348);
if(talk){
v.choices.forEach(({job},i)=>{
const a=i*186,on=i===v.pick;
slant(a,44,181,48,on?aqua:glass);
word(job.who,a+90,68,20,on?navy:ice,157,'center');
if(v.choices.length>1)hit('person'+i,job.who,a,44,181,48)
});
word(info.title,0,136,44,white,396);
word('“'+info.line+'”',3,188,18,white,416,'left',0);
slant(2,219,5,65,aqua,0);
word(info.route,21,235,21,aqua,385);
word(info.goal,21,269,18,ice,235);word(info.prize,410,269,19,gold,139,'right');
action('skip','继续滑行',0,316,168);action('accept','接下委托',175,316,246,true)
}else{
word(info.title,1,69,47,white,404,'left',.16);
slant(2,106,129,4,aqua,3);
if(!hut){
word('雪板就放在门口，进来暖暖吧。',2,163,24,white,415);
word('热水　/　面包　/　保存进度',3,211,19,gold,413);
word('进屋保存，下次从这里出发。',3,263,17,ice,418);
action('depart','继续滑行',0,316,164);action('enter','进入驿站',171,316,251,true)
}else{
const items=hutMenu(s);
word('♥ '.repeat(s.hearts)+'♡ '.repeat(3-s.hearts),1,136,23,'#ff8891',97);
word('冲刺 '+s.energy+'%',109,137,17,aqua,105);
word(s.healed>=medLimit?'本局补血已用完':'补血共享 · 余 '+(medLimit-s.healed)+' 次',235,137,16,ice,168);
for(const i of [0,1]){
const key=i?'bread':'tea',a=i*215,used=v[key],c=used?ice:gold;
const label=i?items.food:items.water;
slant(a,165,206,68,used?'rgba(25,54,79,.75)':glass,11);
icon(key,a+33,198,c);
word(label,a+62,186,21,c,134);
word(i?items.foodNote:items.waterNote,a+62,213,15,ice,127);
if(!used)hit(key,label,a,165,206,68)
}
word(info.goal,2,259,17,v.message?gold:ice,414);
if(v.returning){
word('另开一局，保留存档  ›',3,291,15,aqua,198);
hit('fresh','另开一局，保留存档',0,271,210,40)
}
action('save',v.confirm?'确认替换':'保存回大厅',0,316,197);
action('depart','继续滑行',204,316,218,true)
}
}
g.restore()
}

function makeSlide({shader,scene,dust,smallDevice}){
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
float depth=front-.895+.36*nearby+1.32*hit;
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
const rims=new T.BufferGeometry(),verts=[];
for(const side of [-1,1])for(let i=1;i<=4;i++)
for(const [x,y] of [[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])verts.push(x,y,side*i);
attr(rims,'position',verts,3);
const rolls=shader(`
uniform float tm,nearby,width;
varying vec2 uvRim;varying vec3 motion;varying vec2 viewX;
void main(){
float id=abs(position.z),side=sign(position.z);
float life=fract(.41*tm+.25*id+.07*side);
float range=life*(6.+nearby*3.)+.34;
float surge=.5+.5*sin(tm*1.63+id*.71+side*1.57);
float radius=(1.42+life*1.69+nearby*.9)*(.91+.53*surge);
float offset=(3.74+range*.65-nearby-.34*surge)*width;
vec3 centre=vec3(side*offset,.21+radius*.16,-range);
vec4 v=modelViewMatrix*vec4(centre,1.);
v.xy+=position.xy*radius*vec2(1.32*width,1.);
gl_Position=projectionMatrix*v;
uvRim=position.xy;
motion=vec3(position.z*9.63,life,sin(life*3.14159));
viewX=gl_Position.xw;
}`,`
uniform float tm,nearby,opacity;uniform sampler2D grain;
varying vec2 uvRim;varying vec3 motion;varying vec2 viewX;
float drift(vec2 q){return texture2D(grain,q/1024.).r-.5;}
void main(){
float x=abs(viewX.x/max(viewX.y,.01));
float r=dot(uvRim,uvRim);
if(x<.24||r>1.05)discard;
vec2 p=uvRim*3.6+vec2(motion.x,-motion.y*4.);
float n=drift(p)+.5*drift(p*2.53+.67*tm);
n+=.27*drift(p*6.8+n)+.16*drift(p*15.7-tm);
float a=1.-smoothstep(.13,1.,r+.41*n);
a*=smoothstep(.25,.69,x)*motion.z*opacity*(.76+.2*nearby);
float light=clamp(.54+.31*uvRim.y+.52*n+.19*r,0.,1.);
gl_FragColor=vec4(mix(vec3(.40,.56,.74),vec3(.99,1.,1.),light),a);
}`,{grain:dust},{transparent:true,depthWrite:false});
for(const k of ['tm','nearby','width','opacity'])rolls.uniforms[k]=sheet.uniforms[k];
const bank=new T.Mesh(rims,rolls);bank.frustumCulled=false;bank.renderOrder=2;snow.add(bank);
scene.add(snow);return snow
}
function makeEscape({scene,shader,dust,smallDevice}){
const pack=[],wings=new T.Group(),snow=makeSlide({shader,scene,dust,smallDevice});
scene.add(wings);
for(const side of [-1,1]){
const {root:group,plume,legs}=animalRig(scene,'wolf',side>0?1:.78),wing=new Batch();
pack.push({group,plume,legs,side,shadow:contactPatch(scene,.61,1.43)});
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
function makeRescueFlight(scene){
const group=new T.Group(),hull=new Batch(),blades=new Batch(),tail=new Batch();
const fire=col(0xff4721),lemon=col(0xffcd45),glass=col(0x163859);
oval(hull,0,0,0,2.34,1.18,1.13,0,fire);
oval(hull,1.06,.18,0,1.36,.89,1.06,-.16,glass);
oval(hull,-.38,.97,0,1.01,.4,.7,0,white);
hull.box(0,1.18,0,.2,.52,.2,steel);
hull.tube([-1,0,0],[-6.1,.86,0],.56,fire,true);
hull.tube([-5.86,.68,0],[-6.29,2.08,0],.58,lemon,true);
hull.box(-5.37,.78,0,.56,.1,2.76,white);
for(const sign of [-1,1]){
const side=sign*1.14;
hull.box(-.98,-.52,side,1.08,1.12,.05,fire);
hull.box(-.98,-.09,side*1.03,.9,.28,.04,white);
hull.box(-.98,-.4,side*1.03,.28,.9,.04,white);
hull.box(.19,.05,side,.7,.64,.06,glass);
hull.box(.19,.58,side*1.01,.66,.09,.04,steel);
hull.tube([-1.8,-1.57,side],[1.69,-1.57,side],.115,navy,true);
hull.tube([1.69,-1.57,side],[2,-1.34,side],.115,navy,true);
for(const x of [-.98,.98])hull.tube([x,-.8,side*.63],[x,-1.57,side],.12,steel,true);
for(const [dx,dz] of [[sign,0],[0,sign]]){
blades.tube([0,0,0],[dx*5.45,0,dz*5.45],.22,navy,true);
blades.tube([dx*5.45,0,dz*5.45],[dx*5.84,0,dz*5.84],.22,lemon,true)
}
}
tail.box(0,-.84,0,.1,1.68,.08,navy);tail.box(0,-.05,0,1.68,.1,.08,navy);
hull.build(geoMat,group);
const main=blades.build(geoMat,group),fin=tail.build(geoMat,group);
main.position.y=1.72;fin.position.set(-6.09,1.28,.23);scene.add(group);
return {group,main,fin}
}
let escapeRig;
function rescueFlyby(s,active){
const t=s.rescueAge,visible=active&&t>=0&&t<3;
if(visible&&!escapeRig.flight)escapeRig.flight=makeRescueFlight(scene);
if(!escapeRig.flight)return;
const {group,main,fin}=escapeRig.flight;
group.visible=visible;if(!visible)return;
const p=t-1.35,lift=p*p,d=s.d+14+4*lift;
group.position.set(s.x+12*p+8*p*lift,heightAt(d)+5.6+3.2*lift,-d);
group.rotation.set(.08,-.39*p,-.06+.12*p);
main.rotation.y=t*32;fin.rotation.z=-t*46
}
function updateEscape(s,active){
const {pxh,portrait}=appearance;
if(!escapeRig){if(!active)return;escapeRig=makeEscape({scene,shader,dust,smallDevice})}
const {pack,wings,snow}=escapeRig,fade=clamp((s.t-s.exitAt)/1.15);
const hunt=active&&(s.hunt||(fade<1?s.retreat:'')),exit=s.hunt?0:fade;
rescueFlyby(s,active);
const wash=active&&s.rescueAge<1.55;
wings.visible=!!(active&&s.glide&&!s.eagle);snow.visible=hunt==='slide'||wash;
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
if(wash){
u.tm.value=s.rescueAge;u.nearby.value=.82;
u.hit.value=.59*smooth(.94,0,s.rescueAge);
u.opacity.value=.78*smooth(1.55,.2,s.rescueAge)
}
snow.children[0].material.uniforms.pixels.value=pxh
}
const incoming=active&&!hunt&&s.howlStage===journeyStage(s.d)?pursuitStart(s.howlStage)-legAt(s.d):Infinity;
const approach=incoming>0&&incoming<43;
for(const {group,legs,plume,side,shadow} of pack){
shadow.visible=group.visible=hunt==='wolf'||approach;if(!group.visible)continue;
const gait=(s.t+(s.freeze||0))*15+side,close=1-clamp(s.gap/36);
const closing=approach?smooth(0,43,incoming):0;
const x=s.x+side*(closing*10+(portrait?1.28:2.55)*(1.12-.43*close)+exit*exit*9);
const d=s.d+closing*19-1.06+close*1.43+side*.42-exit*2.4+.28*Math.cos(gait*.18);
shadow.position.set(x,heightAt(d)+.048,-d);shadow.rotation.set(Math.atan(slopeAt(d)),side*.29,0);
group.scale.setScalar(.87*(approach?smooth(43,32,incoming):1));
group.position.set(x,heightAt(d)+.038+.155*(1+Math.cos(gait)), -d);
group.rotation.order='YXZ';group.rotation.set(0,PI/2+side*(.32-exit),-.11+.125*Math.sin(gait));
plume.rotation.z=.23*Math.sin(gait+.55);plume.rotation.y=.22*Math.cos(gait);
for(const {paw,k,front} of legs)paw.rotation.z=.83*front*Math.cos(gait+.37*k)+.14*front
}
}

let lodgeRoom;
function renderWayside(s,render,{showTerrain,changeHorizon,adventureVista,animateCrossings,mount,powder,sky}){
const v=s.visit,tall=cam.aspect<1.1;
showTerrain(s.d);changeHorizon(adventureVista(s.d),true);
animateCrossings(s);
const hidden=[];
const hide=o=>{if(o?.visible){hidden.push(o);o.visible=false}};
hide(mount);hide(powder);
let focus,host,x,y,z;
if(v.kind==='talk'){
const {id,side}=v.choices[v.pick],d=v.at;
focus=wildlife.find(o=>o.offer?.id===id&&o.f.d===d);
if(focus){
moveMeeting(focus,{...s,d:d-.1});
hide(focus.flag);hide(focus.gift);hide(focus.local);
host=meetHost(id,side);
host.position.copy(focus.local.position);host.rotation.copy(focus.local.rotation);
focus.root.add(host)
}
x=centerAt(d)+side*7.96+mountainX(d)-mountainX(s.d);y=heightAt(d);z=-d;
cam.position.set(x-side*1.43,y+1.69,z+3.07);cam.lookAt(x,y+1.19,z);
cam.fov=tall?67:43
}else if(v.kind==='door'){
x=lodgePorch(v.at);y=heightAt(v.at);z=-v.at;
cam.position.set(x-5.55,y+2.19,z+4.91);
cam.lookAt(x+1.7,y+2.08,z-6.1);cam.fov=tall?77:41
}else{
if(!lodgeRoom){lodgeRoom=makeLodgeRoom();scene.add(lodgeRoom)}
for(const n of wildlife)if(n.lodge)hide(n.root);
lodgeRoom.userData.loaf.visible=!v.bread;lodgeRoom.userData.tea.visible=!v.tea;
x=s.x-6.7;y=heightAt(s.d)+3.15;z=-s.d+5;
lodgeRoom.position.set(x,y,z);lodgeRoom.visible=true;
const shift=tall?0:clamp((1.96-cam.aspect)*.43,0,.19);
cam.position.set(x+.16-shift,y+1.69,z+3.35);cam.lookAt(x+.22-shift,y+1.39,z+1.4);cam.fov=tall?76:48
}
cam.updateProjectionMatrix();
cam.projectionMatrix.elements[8]=tall?0:-.445;
if(tall)cam.projectionMatrix.elements[9]=-.45;
sky.position.copy(cam.position);
try{render()}finally{
if(host)focus.root.remove(host);
if(lodgeRoom)lodgeRoom.visible=false;
for(const o of hidden)o.visible=true
}
}

return {projectSlope,updateEscape,renderWayside,paintVisitMenu,paintRoadSign,visitDetails,wayside,buildGuest,moveGuest,moveTrailGuest,alpineVista,moveVista,buildEpisode,moveEpisode,buildMeetings,moveMeeting,crossingArt,moveCrossing,splitSnow,divideMountain,passArt,ravine,expeditionArt,moveExpedition,railBridge,moveBridge,wildArt,wildBanks,moveWild,airDelivery}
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

function waitForTrail(action){
if(typeof wayside==='function')return false;
if(waitPanel.open)return true;
try{
installTrailArt(whiteArcTrailArt);
if(typeof wayside!=='function')throw Error('Missing wayside renderer');
return false
}catch(error){
wayside=null;
console.error('Adventure setup failed',error);
afterMoves=action;
$('moveStatus').textContent='雪道初始化失败，请重试';
$('moveMeter').parentElement.hidden=true;
const retry=$('retryMoves');
retry.hidden=false;
retry.onclick=()=>{
const next=afterMoves;afterMoves=null;
waitPanel.close();
if(next)next()
};
waitPanel.showModal();
return true
}
}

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
care.watch(()=>({paused:mode==='pause',defer:trailMap.open||mode==='run'&&isRace()}),webStats.stopSharing);
rideStats.open();
requestAnimationFrame(frame)
}
