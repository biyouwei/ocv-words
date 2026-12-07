SV.part('d','轮机与电气','Machinery & electrical');
SV.sheet({id:'engineroom',title:'机舱布置（纵剖视）',en:'Engine room arrangement – elevation',note:'艉机型货船 · 示意',viewBox:'0 0 1240 650',minWidth:900,
 intro:'船尾在左。机舱从内底到上甲板分成花钢板层和两层平台甲板，主机居中贯穿各层；排气经机舱棚进入烟囱。',
 svg:`<path class="hf o" d="M30 260H1222V595H265Q215 590 200 548L196 528V512L190 500L165 412Q80 400 30 340Z"/>
<text x="1140" y="495" text-anchor="middle">CARGO HOLD</text>
<text x="210" y="462" text-anchor="middle">APT</text>
<!-- decks, bulkheads, double bottom -->
<path class="o" style="stroke-width:1.5" d="M230 260V592M1060 260V595M230 565H1222"/>
<path class="t" d="M30 335H230M230 350H460M820 350H1060M230 440H460M820 440H1060"/>
<path class="t d" d="M230 538H480M800 538H985"/>
<path class="t m" d="M300 565V595M370 565V595M440 565V595M800 565V595M860 565V595M990 565V595M1120 565V595M1180 565V595"/>
<rect class="bf t" x="520" y="570" width="240" height="22"/>
<rect class="bf t" x="236" y="565" width="26" height="14"/>
<rect class="bf t" x="1030" y="565" width="26" height="14"/>
<rect class="bf t" x="880" y="567" width="50" height="28"/>
<path class="k3 d" d="M884 595H926"/>
<!-- stern: rudder, propeller, steering gear -->
<path class="t" d="M130 335V428"/>
<path class="sf" d="M108 428H150L148 588L112 584Z"/>
<rect class="sf" x="105" y="312" width="50" height="23"/>
<ellipse class="sf" cx="175" cy="520" rx="6" ry="44"/>
<path class="sf" d="M175 513H196V527H175ZM175 513L165 520L175 527Z"/>
<!-- shafting -->
<rect class="sf" x="196" y="515" width="270" height="10"/>
<rect class="gf t" x="196" y="511" width="34" height="18"/>
<path class="sf" d="M403 508H427V530H435V538H395V530H403Z"/>
<!-- aft lower: STP, OWS -->
<rect class="sf" x="245" y="480" width="55" height="58" rx="4"/>
<rect class="sf" x="320" y="495" width="40" height="43" rx="12"/>
<!-- 3rd deck aft: diesel generator, air receivers, compressor -->
<path class="sf" d="M245 410H307V440H245ZM251 410v-8h8v8M265 410v-8h8v8M279 410v-8h8v8M293 410v-8h8v8"/>
<rect class="gf t" x="307" y="414" width="40" height="26" rx="4"/>
<rect class="sf" x="362" y="378" width="18" height="62" rx="9"/>
<rect class="sf" x="386" y="378" width="18" height="62" rx="9"/>
<rect class="sf" x="410" y="414" width="26" height="26"/><circle class="t" cx="423" cy="427" r="7"/>
<!-- 2nd deck aft: workshop, incinerator, boiler -->
<path class="t" d="M312 260V350M245 338H296M252 338V326H272V338"/>
<path class="t" d="M340 300V262"/>
<rect class="sf" x="325" y="300" width="30" height="50"/>
<rect class="sf" x="380" y="268" width="58" height="82" rx="10"/>
<path class="t" d="M392 350V332A17 17 0 0 1 426 332V350"/>
<!-- escape trunk -->
<rect class="t d" x="442" y="260" width="18" height="278"/>
<path class="win" style="stroke-width:10;stroke-dasharray:2 14;opacity:.8" d="M451 268V534"/>
<!-- emergency generator room -->
<rect class="sf" x="250" y="205" width="90" height="55"/>
<path class="t" d="M266 250H324M270 250V236H300V250M300 240H318V250"/>
<!-- casing, funnel, uptakes -->
<path class="o" d="M400 260V150H800V260M520 150L540 45H750L760 150"/>
<rect class="sf" x="440" y="141" width="50" height="9"/><path class="t" d="M440 141L474 126"/>
<path class="sf" d="M405 268H415V217L565 167V36H555V160L405 210Z"/>
<rect class="sf" x="633" y="240" width="14" height="84"/>
<rect class="sf" x="633" y="36" width="14" height="140"/>
<rect class="gf t" x="610" y="175" width="60" height="65"/>
<path class="t m" d="M616 188H664M616 201H628M652 201H664M616 214H628M652 214H664M616 227H664"/>
<rect class="sf" x="620" y="98" width="40" height="52" rx="8"/>
<path class="sf" d="M670 203L700 213V227L670 217Z"/>
<rect class="sf" x="716" y="36" width="13" height="96"/>
<rect class="gf t" x="700" y="130" width="45" height="110" rx="6"/>
<!-- engine room crane -->
<path class="k3" d="M480 275H800"/>
<rect class="ink" x="700" y="275" width="30" height="9"/>
<path class="t" d="M715 284V300a4 4 0 1 1 -4 4"/>
<!-- main engine -->
<rect class="gf t" x="466" y="478" width="14" height="84"/>
<rect class="sf" x="480" y="500" width="320" height="65"/>
<rect class="sf" x="490" y="420" width="300" height="80"/>
<rect class="sf" x="490" y="345" width="300" height="75"/>
<path class="sf" d="M497 330h36v15h-36zM547 330h36v15h-36zM597 330h36v15h-36zM647 330h36v15h-36zM697 330h36v15h-36zM747 330h36v15h-36z"/>
<path class="sf" d="M508 314h14v16h-14zM558 314h14v16h-14zM608 314h14v16h-14zM658 314h14v16h-14zM708 314h14v16h-14zM758 314h14v16h-14z"/>
<path class="t" d="M499 432h32v56h-32zM549 432h32v56h-32zM599 432h32v56h-32zM649 432h32v56h-32zM699 432h32v56h-32zM749 432h32v56h-32z"/>
<path class="t m" d="M490 520H790M500 565v-8M560 565v-8M620 565v-8M680 565v-8M740 565v-8M790 565v-8"/>
<rect class="gf t" x="500" y="356" width="280" height="22" rx="11"/>
<rect class="sf" x="633" y="322" width="14" height="36"/>
<circle class="sf" cx="640" cy="340" r="17"/><circle class="t" cx="640" cy="340" r="7"/>
<!-- 2nd deck fwd: MDO tank, ECR, MSB -->
<rect class="bf t" x="825" y="285" width="60" height="65"/>
<path class="t" d="M900 350V285H1060"/>
<path class="sf" d="M915 350V330L925 322H951V350Z"/>
<rect class="sf" x="970" y="300" width="76" height="50"/>
<path class="t m" d="M989 300V350M1008 300V350M1027 300V350"/>
<!-- 3rd deck fwd: FWG, purifier room -->
<path class="sf" d="M840 440V402A20 14 0 0 1 880 402V440Z"/>
<path class="t" d="M840 412H880"/>
<path class="t" d="M950 440V380H1060"/>
<path class="sf" d="M962 415h26v25h-26zM996 415h26v25h-26z"/>
<ellipse class="sf" cx="975" cy="408" rx="11" ry="9"/><ellipse class="sf" cx="1009" cy="408" rx="11" ry="9"/>
<!-- HFO settling and service tanks -->
<rect class="rf t" x="985" y="440" width="37" height="98"/>
<rect class="rf t" x="1022" y="440" width="38" height="98"/>
<!-- floor fwd: pumps, cooler, sea water crossover, sea chest -->
<path class="t" d="M820 533V548M855 533V548M890 533V548M925 533V548M905 556V567"/>
<path class="sf" d="M813 480h14v30h-14zM848 480h14v30h-14zM883 480h14v30h-14zM918 480h14v30h-14z"/>
<circle class="sf" cx="820" cy="522" r="11"/><circle class="sf" cx="855" cy="522" r="11"/><circle class="sf" cx="890" cy="522" r="11"/><circle class="sf" cx="925" cy="522" r="11"/>
<rect class="sf" x="950" y="470" width="28" height="68"/>
<path class="t m" d="M957 474V534M964 474V534M971 474V534"/>
<rect class="bf t" x="812" y="548" width="170" height="8"/>
<path class="ink" d="M899 557L911 566V557L899 566Z"/>`,
 terms:[
  ['Funnel','','烟囱','外壳内布置各排气管和消音器；顶部以上的排气管口叫 funnel top。',[535,95,470,60]],
  ['Engine casing','','机舱棚','机舱向上穿过上层建筑直到烟囱的围壁，排气管、通风和起吊通道都在其中。',[402,230,360,170]],
  ['Skylight','','机舱天窗','机舱棚顶部可开启的采光通风盖，也作吊运大件的通道。',[465,141,430,100]],
  ['Emergency generator room','EGR / E/G room','应急发电机室','位于上甲板以上、机舱之外，应急发电机和应急配电板设在其中。',[295,205,295,165]],
  ['Steering gear room','S/G room','舵机舱','舵机所在的舱室，在艉尖舱上方。',[70,300,70,225]],
  ['Silencer','','消音器','装在排气管上降低排气噪声，常带火星熄灭器（spark arrester）。',[640,124]],
  ['Exhaust gas economiser','EGE','废气经济器','利用主机排气余热产生蒸汽；与燃油锅炉合为一体的叫组合锅炉（composite boiler）。',[640,208]],
  ['Scrubber','EGCS','脱硫塔','废气清洗系统（exhaust gas cleaning system），用水洗去排气中的硫氧化物。',[722,185]],
  ['Exhaust gas pipe / Uptake','','排气管 / 烟道','从增压器出口通到烟囱顶的排气管路。',[640,290,930,180]],
  ['Engine room crane','E/R crane','机舱行车','主机上方的桥式起重机（overhead travelling crane），吊缸检修用。',[715,280,870,225]],
  ['Auxiliary boiler','Aux. boiler','辅锅炉','燃油锅炉，为燃油加热和生活杂用供蒸汽。',[409,310]],
  ['Incinerator','','焚烧炉','焚烧油泥和垃圾。',[340,280]],
  ['Workshop','W/S','机修间','设车床（lathe）、钻床、电焊等；旁边一般是备件间（store）。',[272,300]],
  ['Diesel generator','D/G, A/E','柴油发电机组','副机（auxiliary engine）带发电机（alternator）；一般三台。',[297,380]],
  ['Air receiver','','主空气瓶','储存 30 bar 起动空气，也叫 starting air bottle。',[372,432,372,465]],
  ['Air compressor','','空气压缩机','给主空气瓶充气。',[423,436,423,465]],
  ['Emergency escape trunk','','应急逃生通道','从机舱底层直通上甲板的围蔽竖井，内设直梯。',[451,275,360,225]],
  ['Sewage treatment plant','STP','生活污水处理装置','',[272,508]],
  ['Oily water separator','OWS','油水分离器','处理舱底水，排出水含油量不超过 15 ppm。',[340,516]],
  ['Floor plate / Lower platform','','花钢板 / 底层平台','机舱最下层的走道平面，铺花纹钢板（chequered plate），下面是管路和舱底。',[308,538,316,470]],
  ['Upper deck','U.DK','上甲板','机舱的顶。',[1120,260,1150,240]],
  ['2nd deck','2nd DK','二甲板（上平台）','机舱内的平台甲板（platform deck），布置集控室、机修间等。',[1058,350,1140,335]],
  ['3rd deck','3rd DK','三甲板（下平台）','布置发电机、分油机等。',[1058,440,1140,425]],
  ['Tank top','T.T.','内底板','双层底的顶板，主机座和设备基座落在上面。',[1110,565,1140,545]],
  ['HFO settling tank','HFO sett. TK','重油沉淀柜','燃油在此加热静置，沉淀水分和杂质后送分油机。',[1003,490]],
  ['HFO service tank','HFO serv. TK','重油日用柜','存放净化后的燃油，直接供主机使用。',[1041,490]],
  ['MDO / MGO service tank','','柴油日用柜','',[855,318]],
  ['Engine control room','ECR','集控室','集中监控主机、电站和辅机的隔音空调房间。',[935,302]],
  ['Main switchboard','MSB','主配电板','',[1008,324]],
  ['Purifier room','','分油机间','布置燃油、滑油分油机（FO / LO purifier）的围蔽处所，设独立通风和灭火。',[1041,398]],
  ['Fresh water generator','FWG','造水机','',[860,370]],
  ['Central cooler','','中央冷却器','',[964,455]],
  ['Main sea water cooling pump','MSW pump','主海水冷却泵','',[820,462]],
  ['Ballast pump','','压载泵','',[855,462]],
  ['Fire and general service pump','Fire & GS pump','消防总用泵','',[890,462]],
  ['Bilge pump','','舱底泵','',[925,462]],
  ['Sea water crossover main','','海水总管','连接左右舷海水箱的横贯管，各海水泵从这里吸水。',[835,552,830,628]],
  ['Sea chest','S.C.','海水箱（海底门）','船底或舷侧的进水箱，外口有格栅（grating）；分高位和低位海水箱。',[895,588,885,628]],
  ['Sea suction valve','','海水吸入阀（通海阀）','海水箱上的截止阀，也叫 sea valve。',[911,562,945,628]],
  ['LO sump tank','','主机滑油循环柜','在主机下方的双层底内，主机回油靠重力流入。',[640,582,640,628]],
  ['Bilge well','B.W.','污水井','舱底水汇集处，设吸口和高位报警。',[[249,574,255,628],[1043,574,1043,628]]],
  ['Stern tube','S/T','艉轴管','螺旋桨轴穿出船体处的管，内有轴承和首尾密封。',[213,522,190,628]],
  ['Intermediate shaft','','中间轴','连接主机推力轴和螺旋桨轴。',[380,520,385,628]],
  ['Plummer block','','中间轴承','支承中间轴的轴承，也叫 intermediate shaft bearing。',[415,530,440,628]],
  ['Flywheel','','飞轮','主机输出端的大齿圈，盘车机（turning gear）与它啮合。',[473,550,495,628]],
  ['Main engine','M/E','主机','',[700,400]],
  ['Turbocharger','T/C','涡轮增压器','排气驱动涡轮，带动压气机向气缸增压供气。',[625,335,555,300]],
  ['Unattended machinery space','UMS','无人机舱','夜间机舱无人值班的自动化等级。',null],
  ['Bilge holding tank','BHT','舱底水储存柜','暂存待处理的舱底水。',null],
  ['Sludge tank','','油泥柜','存放分油机排渣和油水分离器分出的废油。',null],
  ['Hot well / Cascade tank','','热井 / 凝水观察柜','收集蒸汽凝水并供给锅炉给水泵。',null],
  ['Boiler feed water pump','','锅炉给水泵','',null],
  ['Hydrophore unit','','压力水柜','向全船供生活淡水。',null],
  ['Calorifier','','热水柜','',null],
  ['Expansion tank','','膨胀水箱','淡水冷却系统的高位补水箱。',null],
  ['Ballast water management system','BWMS / BWTS','压载水处理系统','',null],
  ['Selective catalytic reduction','SCR','选择性催化还原装置','降低氮氧化物排放。',null],
  ['Exhaust gas recirculation','EGR','废气再循环','',null],
  ['Shore connection / Cold ironing','AMP','岸电连接','靠港时接岸电，停用发电机。',null]
 ]});
