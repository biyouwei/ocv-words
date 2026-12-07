SV.part('e','驾驶台、导航与通信','Bridge, navigation & communication');
SV.sheet({id:'bridge',title:'驾驶台布置',en:'Wheelhouse (navigation bridge) layout',note:'俯视 · 船首朝上 · 示意',viewBox:'0 0 1200 580',minWidth:860,
 intro:'典型货船驾驶室平面：前部为驾驶操纵台，后部为海图区和 GMDSS 无线电台，两侧通桥翼。虚线设备位于上方的罗经甲板。',
 svg:`<path class="arr" marker-end="url(#mI)" d="M70 100V40"/><text class="lbl" x="82" y="56">FWD</text>
<path class="hf" d="M250 150H50V300H250ZM950 150H1150V300H950Z"/>
<path class="o" d="M250 150H50V300H250M950 150H1150V300H950"/>
<path class="hf o" d="M250 110H950V480H250Z"/>
<path class="win" style="stroke-width:6;stroke-dasharray:38 6;opacity:.75" d="M262 110H938"/>
<circle class="sf" cx="420" cy="110" r="10"/><circle class="t" cx="420" cy="110" r="3"/>
<path class="t" d="M780 110L768 96M780 110L794 98"/>
<text x="62" y="290">PORT WING</text><text x="1138" y="290" text-anchor="end">STBD WING</text>
<!-- doors -->
<rect class="sf" x="246" y="215" width="8" height="50"/><path class="t d" d="M250 215A50 50 0 0 0 200 265"/>
<rect class="sf" x="946" y="215" width="8" height="50"/><path class="t d" d="M950 215A50 50 0 0 1 1000 265"/>
<!-- overhead indicator panel -->
<path class="sf" d="M500 124h40v18h-40zM540 124h40v18h-40zM580 124h40v18h-40zM620 124h40v18h-40zM660 124h40v18h-40z"/>
<path class="t" d="M520 138V128M552 138A8 8 0 0 1 568 138M560 138L564 130M592 138A8 8 0 0 1 608 138M600 138L596 131M632 138A8 8 0 0 1 648 138M640 138V130M674 133H686M680 128V138"/>
<!-- front consoles -->
<rect class="sf" x="270" y="160" width="60" height="45"/>
<path class="sf" d="M340 160H860V205H340Z"/>
<path class="t" d="M410 160V205M480 160V205M550 160V205M650 160V205M720 160V205M790 160V205"/>
<circle class="t" cx="375" cy="182" r="15"/><path class="t" d="M375 182L385 171"/>
<circle class="t" cx="445" cy="182" r="15"/><path class="t" d="M445 182L435 171"/>
<rect class="t" x="492" y="168" width="46" height="28"/><path class="t d" d="M498 190L512 176L522 184L532 172"/>
<rect class="t" x="562" y="168" width="46" height="28"/><path class="t" d="M585 168V196M562 182H608"/>
<circle class="ink" cx="630" cy="172" r="4"/>
<rect class="t" x="672" y="168" width="26" height="30" rx="4"/><path class="k3" d="M685 190V172"/><circle class="ink" cx="685" cy="172" r="4"/>
<rect class="t" x="738" y="174" width="34" height="18" rx="9"/><path class="k3" d="M755 183H766"/>
<rect class="t" x="802" y="170" width="26" height="22"/><path class="t" d="M806 176H824M806 182H824"/>
<path class="k3" d="M842 174V196"/><path class="t" d="M842 174Q852 185 842 196"/>
<rect class="t" x="277" y="170" width="16" height="16"/><circle class="t" cx="315" cy="184" r="8"/>
<!-- chairs, steering stand -->
<circle class="sf" cx="500" cy="285" r="16"/><path class="o" d="M486 296Q500 308 514 296"/>
<circle class="sf" cx="700" cy="285" r="16"/><path class="o" d="M686 296Q700 308 714 296"/>
<rect class="sf" x="572" y="290" width="56" height="46"/><path class="t" d="M572 308H628"/>
<circle class="t" cx="600" cy="322" r="11"/><path class="t" d="M589 322H611M600 311V333"/>
<rect class="t" x="606" y="294" width="16" height="10"/>
<!-- compass deck items (above) -->
<circle class="t d" cx="600" cy="376" r="13"/><path class="t d" d="M600 363V336"/>
<rect class="t d" x="700" y="345" width="34" height="20" rx="6"/>
<text x="742" y="382">(ABOVE)</text>
<!-- port wall shelf -->
<path class="sf" d="M254 300h20v25h-20zM254 330h20v25h-20zM254 360h20v25h-20zM254 390h20v25h-20z"/>
<!-- stbd wall panels -->
<path class="sf" d="M926 305h20v25h-20zM926 335h20v25h-20zM926 365h20v25h-20z"/>
<!-- aft row -->
<rect class="sf" x="285" y="400" width="160" height="65"/><text x="365" y="437" text-anchor="middle">CHART TABLE</text>
<rect class="sf" x="455" y="440" width="80" height="38"/><path class="t" d="M475 440V478M495 440V478M515 440V478"/>
<rect class="sf" x="550" y="410" width="100" height="68"/><path class="t" d="M550 424H650M550 438H650M550 452H650M550 466H650"/><path class="arr" marker-end="url(#mI)" d="M600 472V418"/>
<rect class="sf" x="660" y="410" width="80" height="68"/><text x="700" y="440" text-anchor="middle">WC</text>
<rect class="sf" x="760" y="400" width="170" height="65"/><path class="t" d="M770 408h50v32h-50zM825 408h50v32h-50zM880 408h45v32h-45z"/><text x="877" y="458" text-anchor="middle">GMDSS</text>
<!-- wings -->
<rect class="sf" x="70" y="185" width="50" height="50"/><path class="t" d="M80 195H110M80 205H110"/><circle class="t" cx="95" cy="222" r="6"/>
<rect class="sf" x="1080" y="185" width="50" height="50"/><path class="t" d="M1090 195H1120M1090 205H1120"/><circle class="t" cx="1105" cy="222" r="6"/>
<circle class="sf" cx="160" cy="168" r="9"/><path class="t" d="M151 168H169M160 159V177"/>
<circle class="sf" cx="1040" cy="168" r="9"/><path class="t" d="M1031 168H1049M1040 159V177"/>
<path class="sf" d="M1102 150L1106 138H1118L1122 150Z"/>
<path class="sf" d="M928 172h14v12h-14z"/><path class="t" d="M935 184V192"/>`,
 terms:[
  ["Wheelhouse front window","","驾驶室前窗","前倾安装以减少反光；SOLAS 对驾驶室视域（bridge visibility）有要求。",[330,110,330,62]],
  ["Clear-view screen","","旋转视窗","高速旋转的圆形玻璃，雨雪浪花中保持视线清晰。",[420,101,400,62]],
  ["Window wiper","","雨刮器","配淡水冲洗（window washing）和加热除霜。",[780,104,800,62]],
  ["Gyro compass repeater","","电罗经复示器","显示电罗经（gyro compass）航向；主罗经一般装在下层设备间。",[520,128,480,62]],
  ["Rudder angle indicator","","舵角指示器","显示实际舵角，驾驶室内和两翼都能看到。",[560,128,540,62]],
  ["RPM indicator","","主机转速表","显示主机 / 螺旋桨转速及转向；可调桨船另有螺距指示器（pitch indicator）。",[600,128,600,62]],
  ["Rate-of-turn indicator","ROTI","转向速率指示器","显示船首每分钟转过的角度，大船必备。",[640,128,660,62]],
  ["Anemometer display","","风速风向仪显示器","显示相对 / 真风速和风向。",[680,128,720,62]],
  ["BNWAS","","驾驶台航行值班报警系统","Bridge Navigational Watch Alarm System；值班驾驶员须定时复位，否则逐级报警。",[285,178,285,228]],
  ["Public address / Talk-back","PA","广播 / 对讲系统","PA 用于全船广播，talk-back 用于与艏艉系泊站、机舱等对讲。",[315,184,320,228]],
  ["S-band radar","10 cm","S 波段雷达","3 GHz，抗雨雪和海浪杂波能力强，适合远距离探测。",[375,197,375,228]],
  ["X-band radar","3 cm","X 波段雷达","9 GHz，分辨率高，可触发 SART；多带 ARPA 自动标绘。",[445,197,445,228]],
  ["ECDIS","","电子海图显示与信息系统","Electronic Chart Display and Information System；使用官方 ENC 时可替代纸质海图。",[515,196,515,228]],
  ["Conning display","","操船信息显示器","集中显示航向、航速、舵角、转速、风、水深等操船数据。",[585,196,585,228]],
  ["Whistle push button","","号笛按钮","手动鸣放号笛（ship's whistle）；自动雾号由号笛控制器发出。",[630,176,625,228]],
  ["Engine telegraph / Manoeuvring handle","","车钟 / 主机操纵手柄","向机舱发车令；驾驶台遥控（bridge control）时直接控制主机。",[685,198,685,228]],
  ["Bow thruster control","","艏侧推控制器","控制艏侧推器的推力方向和大小。",[755,192,755,228]],
  ["VHF radiotelephone with DSC","VHF","甚高频无线电话（带 DSC）","近距离船对船、船对岸通信；70 频道 DSC 值守，16 频道遇险与呼叫。",[815,192,815,228]],
  ["Sound-powered telephone","","声力电话","无需电源，用于驾驶台与机舱、舵机舱的应急通信。",[842,196,870,228]],
  ["Conning position","","指挥位置","船长 / 引航员指挥操船时所站的位置，要求视野最好。",[600,262]],
  ["Pilot chair","","引航员椅 / 驾驶椅","",[484,285,452,285]],
  ["Steering wheel / Helm","","舵轮","手操舵（hand steering）时由舵工操作；另有随动（follow-up）和应急非随动（NFU）操舵方式。",[590,328,548,352]],
  ["Autopilot","","自动舵","Heading control system；按设定航向自动操舵，装在操舵台（steering stand）上。",[616,300,655,352]],
  ["Magnetic compass (binnacle)","","磁罗经（罗经柜）","标准罗经装在罗经甲板上，经潜望镜（periscope）在操舵位置读数。",[588,380,540,390]],
  ["VDR capsule","","航行数据记录仪保护舱","Voyage Data Recorder（“船舶黑匣子”）的数据保护舱，装在罗经甲板上，有固定式和自浮式。",[734,354,772,340]],
  ["Chart table","","海图桌","进行海图作业、存放纸质海图和航海出版物（nautical publications）。",[360,465,360,530]],
  ["Flag locker","","旗箱","分格存放国际信号旗（signal flags）和国旗。",[495,476,495,530]],
  ["Stairway","","楼梯","通往下层甲板的内部楼梯。",[600,476,600,530]],
  ["Toilet","WC","卫生间","",[700,476,700,530]],
  ["MF/HF radio","","中频 / 高频无线电台","GMDSS 远距离通信设备，带 DSC 和窄带直接印字电报（NBDP）。",[795,440,795,530]],
  ["Inmarsat-C terminal","Sat-C","Inmarsat-C 船站","卫星数据通信终端，可收发遇险报警并接收 EGC 海上安全信息。",[850,440,850,530]],
  ["NAVTEX receiver","","航行警告电传接收机","自动接收 518 kHz 播发的航行警告和气象信息。",[902,440,905,530]],
  ["GMDSS station","","GMDSS 无线电台","全球海上遇险与安全系统的通信设备集中布置处。",[930,455,1000,432]],
  ["GPS / GNSS receiver","","卫星定位接收机","提供船位、对地航向（COG）和对地航速（SOG）。",[254,312,200,318]],
  ["AIS","","船舶自动识别系统","Automatic Identification System；在 VHF 上自动交换船名、船位、航向、航速等信息。",[254,342,200,348]],
  ["Echo sounder","","回声测深仪","测量龙骨下水深，换能器（transducer）装在船底。",[254,372,200,378]],
  ["Speed log","","计程仪","测量对水航速（STW）和航程；多普勒计程仪还可测对地速度。",[254,402,200,408]],
  ["Navigation light control panel","","航行灯控制板","控制并监视各号灯，灯泡失效时报警。",[946,317,1000,317]],
  ["Fire alarm panel","","火灾报警控制板","显示火警探测器（fire detector）报警的位置。",[946,347,1000,347]],
  ["General alarm","","通用报警","七短一长声，召集全体人员到集合站（muster station）。",[946,377,1000,377]],
  ["Wing console","","桥翼操纵台","靠离泊时在翼台上操纵主机、舵和侧推。",[95,235,95,335]],
  ["Pelorus / Bearing repeater","","方位复示器（方位仪）","罗经复示器上加方位圈（azimuth circle），用于观测物标方位。",[160,177,150,335]],
  ["Wheelhouse door","","驾驶室门","通往桥翼的风雨密门，多为移门。",[246,228,205,185]],
  ["Bridge wing","","桥翼","驾驶台两侧延伸到舷边的平台，分开敞式和全封闭式。",[1035,260]],
  ["Searchlight","","探照灯","夜间搜索和照明；过苏伊士运河另需专用运河探照灯（Suez Canal searchlight）。",[1112,142,1112,95]],
  ["Daylight signalling lamp","Aldis lamp","白昼信号灯","手提式莫尔斯信号灯。",[938,174,1000,118]],
  ["Officer of the watch","OOW","值班驾驶员","航行值班时代表船长负责船舶安全航行的驾驶员。",null],
  ["Helmsman","","舵工","按舵令操舵的水手，也叫 quartermaster。",null],
  ["Lookout","","瞭望（人员）","用视觉、听觉及一切有效手段保持正规瞭望。",null],
  ["Pilot","","引航员","熟悉当地水域、登船协助船长引领船舶的专业人员。",null],
  ["Master's standing orders","","船长常规命令","船长对驾驶台值班的书面常规要求；夜间另有夜航命令（night orders）。",null],
  ["Passage plan","","航行计划","从泊位到泊位的航线计划，分评估、计划、执行、监控四步。",null],
  ["Integrated bridge system / Integrated navigation system","IBS / INS","综合驾驶台系统 / 综合导航系统","把雷达、ECDIS、操舵、报警等集成到统一工作站。",null],
  ["Bridge resource management","BRM","驾驶台资源管理","驾驶台团队协作和沟通的管理方法。",null]
]});
