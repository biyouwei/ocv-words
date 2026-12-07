SV.sheet({id:'lights',title:'号灯与号型',en:'Navigation lights & shapes',note:'依据 COLREGs · 示意',viewBox:'0 0 1200 660',minWidth:860,
 intro:'在航机动船的号灯水平光弧 (a)、垂向位置 (b) 和常见号型 (c)。红色为左舷灯，绿色为右舷灯，黑线代表白灯。',
 svg:`<text class="lbl" x="40" y="40">(a) ARCS OF VISIBILITY</text>
<text class="lbl" x="660" y="40">(b) VERTICAL POSITIONS</text>
<text class="lbl" x="40" y="470">(c) DAY SHAPES</text>
<!-- (a) plan -->
<path class="dim d" d="M330 300V92M330 300L519.4 378.4M330 300L140.6 378.4"/>
<path class="k3" d="M154.5 372.7A190 190 0 1 1 505.5 372.7"/>
<path class="sr" style="stroke-width:4" d="M330 150A150 150 0 0 0 191.4 357.4"/>
<path class="sg" style="stroke-width:4" d="M330 150A150 150 0 0 1 468.6 357.4"/>
<path class="o" style="stroke-dasharray:9 5;stroke-width:3" d="M468.6 357.4A150 150 0 0 1 191.4 357.4"/>
<path class="hf o" d="M302 396V262Q304 226 330 200Q356 226 358 262V396Q330 404 302 396Z"/>
<rect class="sf" x="310" y="340" width="40" height="34"/>
<circle class="sf" cx="330" cy="236" r="5"/><circle class="sf" cx="330" cy="330" r="5"/><circle class="sf" cx="330" cy="398" r="5"/>
<circle class="red" cx="304" cy="345" r="5"/><circle class="grn" cx="356" cy="345" r="5"/>
<text x="330" y="84" text-anchor="middle">225°</text>
<text x="250" y="162" text-anchor="middle">112.5°</text>
<text x="410" y="162" text-anchor="middle">112.5°</text>
<text x="330" y="476" text-anchor="middle">135°</text>
<circle class="t" cx="560" cy="130" r="34"/><circle class="sf" cx="560" cy="130" r="5"/><text x="560" y="182" text-anchor="middle">360°</text>
<!-- (b) elevation -->
<rect class="sea" x="650" y="360" width="530" height="34"/>
<path class="hf o" d="M690 330H1120L1136 322L1118 386H712Q694 382 690 330Z"/>
<path class="wl" d="M650 360H1180"/>
<rect class="sf" x="720" y="270" width="80" height="60"/><rect class="sf" x="714" y="250" width="96" height="20"/>
<path class="win" d="M728 290H792M728 310H792"/>
<path class="sf" d="M860 322h60v8h-60zM940 322h60v8h-60z"/>
<path class="o" d="M765 250V155M1070 330V220M705 330V308M1105 322V302"/>
<circle class="sf" cx="765" cy="150" r="6"/><circle class="sf" cx="1070" cy="215" r="6"/>
<circle class="grn" cx="806" cy="258" r="5.5"/>
<circle class="sf" cx="692" cy="324" r="5"/>
<circle class="sf" cx="705" cy="304" r="5"/><circle class="sf" cx="1105" cy="298" r="5"/>
<path class="dim d" d="M775 150H935M1060 215H905"/>
<path class="dim" marker-start="url(#mA)" marker-end="url(#mA)" d="M920 150V215"/>
<!-- (c) day shapes -->
<path class="t" d="M120 495V625M280 495V625M440 495V625M600 495V625M760 495V625M920 495V625M1080 495V625"/>
<circle class="ink" cx="120" cy="560" r="15"/>
<circle class="ink" cx="280" cy="538" r="15"/><circle class="ink" cx="280" cy="584" r="15"/>
<circle class="ink" cx="440" cy="517" r="14"/><path class="ink" d="M440 542L456 560L440 578L424 560Z"/><circle class="ink" cx="440" cy="603" r="14"/>
<rect class="ink" x="587" y="536" width="26" height="48"/>
<circle class="ink" cx="760" cy="517" r="14"/><circle class="ink" cx="760" cy="560" r="14"/><circle class="ink" cx="760" cy="603" r="14"/>
<path class="ink" d="M904 545H936L920 577Z"/>
<path class="ink" d="M1064 534H1096L1080 560L1096 586H1064L1080 560Z"/>`,
 terms:[
  ["Masthead light","","桅灯","装在首尾中心线上的白灯，从正前方到每舷正横后 22.5°，水平光弧 225°。",[452,154.5,500,96]],
  ["Sidelight (port, red)","","左舷灯（红）","从正前方到左舷正横后 22.5°，水平光弧 112.5°。",[215,204,262,236]],
  ["Sidelight (starboard, green)","","右舷灯（绿）","从正前方到右舷正横后 22.5°，水平光弧 112.5°。",[445,204,398,236]],
  ["Sternlight","","艉灯","装在船尾的白灯，从正后方向每舷各 67.5°，水平光弧 135°。",[372,447,385,418]],
  ["22.5° abaft the beam","","正横后 22.5°","舷灯、桅灯与艉灯光弧的分界线。",[505,372.7,560,345]],
  ["All-round light","","环照灯","水平光弧 360° 不间断的号灯，锚灯和失控、操限等信号灯均属此类。",[584,106,618,82]],
  ["Aft (second) masthead light","","后桅灯","船长 50 m 及以上必须设置，位于前桅灯之后并高于前桅灯。",[760,148,705,125]],
  ["Forward masthead light","","前桅灯","船长 20 m 及以上时，距船体高度不小于 6 m。",[1075,212,1125,180]],
  ["Vertical separation of masthead lights","","前后桅灯垂向间距","后桅灯至少比前桅灯高 4.5 m，使两灯在各种纵倾下都能分清。",[955,182],"≥4.5 m"],
  ["Sidelight (in elevation)","","舷灯（侧视）","装在驾驶台两侧的遮光灯箱（screen）内，高度不超过前桅灯高度的四分之三。",[810,255,850,230]],
  ["Sternlight (in elevation)","","艉灯（侧视）","尽可能装在船尾。",[691,327,662,348]],
  ["Anchor light (aft)","","后锚灯","船长 50 m 及以上锚泊时，在船尾附近加设的白色环照灯，低于前锚灯。",[702,301,668,272]],
  ["Anchor light (forward)","","前锚灯","锚泊时在船首显示的白色环照灯。",[1109,296,1150,275]],
  ["One ball: vessel at anchor","","一个球体：锚泊船","白天在船首部悬挂；球体（ball）直径不小于 0.6 m。",[135,560,170,560]],
  ["Two balls: not under command","NUC","两个球体：失去控制的船舶","垂直悬挂；夜间为两盏红色环照灯。",[295,560,330,560]],
  ["Ball–diamond–ball: restricted in her ability to manoeuvre","RAM","球–菱形体–球：操纵能力受限的船舶","夜间为红–白–红三盏环照灯；菱形体为 diamond。",[456,560,492,560]],
  ["Cylinder: constrained by her draught","CBD","圆柱体：限于吃水的船舶","夜间为垂直三盏红色环照灯；圆柱体为 cylinder。",[613,560,650,560]],
  ["Three balls: aground","","三个球体：搁浅船","夜间为锚灯加垂直两盏红色环照灯。",[774,560,810,560]],
  ["Cone, apex downwards: motor-sailing","","尖端向下的圆锥体：机帆并用","驶帆同时用机器推进的船舶在前部显示；圆锥体为 cone。",[932,560,970,560]],
  ["Two cones, apexes together: engaged in fishing","","两个尖端相对的圆锥体：从事捕鱼的船舶","拖网渔船和非拖网渔船白天的号型相同。",[1093,560,1130,560]],
  ["Towing light","","拖带灯","黄色，光弧与艉灯相同（135°），装在艉灯上方。",null],
  ["Flashing light","","闪光灯","每分钟闪 120 次或以上的号灯，如气垫船的黄色闪光灯。",null],
  ["Visibility of lights","","号灯能见距离","船长 50 m 及以上：桅灯 6 海里，舷灯、艉灯、拖带灯和环照灯各 3 海里。",null],
  ["COLREGs","","国际海上避碰规则","Convention on the International Regulations for Preventing Collisions at Sea, 1972。",null],
  ["Power-driven vessel","PDV","机动船","用机器推进的任何船舶。",null],
  ["Underway","","在航","不在锚泊、系岸或搁浅状态。",null],
  ["Making way","","对水移动","在航且对水有速度；在航不一定对水移动。",null],
  ["At anchor","","锚泊","",null],
  ["Not under command","NUC","失去控制","因异常情况不能按规则要求操纵，因而不能给他船让路。",null],
  ["Restricted in her ability to manoeuvre","RAM","操纵能力受到限制","因作业性质（敷缆、疏浚、补给等）而不能让路。",null],
  ["Constrained by her draught","CBD","限于吃水","因吃水与可航水域水深和宽度的关系，偏离航向的能力严重受限的机动船。",null],
  ["Give-way vessel","","让路船","应及早采取大幅度行动宽裕地让清他船。",null],
  ["Stand-on vessel","","直航船","应保持航向和航速。",null],
  ["Head-on situation","","对遇局面","两机动船在相反或接近相反的航向上相遇，各自向右转向。",null],
  ["Crossing situation","","交叉相遇局面","有他船在本船右舷的船舶为让路船。",null],
  ["Overtaking","","追越","从他船正横后大于 22.5° 的方向赶上他船；追越船让路。",null],
  ["Safe speed","","安全航速","能采取适当有效的避碰行动，并能在适合当时环境的距离内把船停住的速度。",null],
  ["Risk of collision","","碰撞危险","来船罗经方位无明显变化时，应认为存在碰撞危险。",null],
  ["Short blast","","短声","历时约 1 秒的笛声。",null],
  ["Prolonged blast","","长声","历时 4～6 秒的笛声。",null],
  ["Whistle","","号笛","能发出规定短声和长声的声响信号器具。",null],
  ["Bell / Gong","","号钟 / 号锣","锚泊或搁浅船在能见度不良时使用；船长 100 m 及以上另在船尾配号锣。",null],
  ["Restricted visibility","","能见度不良","因雾、霾、雪、暴雨、沙暴等使能见度受到限制。",null],
  ["Traffic separation scheme","TSS","分道通航制","用分隔带和通航分道把相反方向的船舶交通流分开。",null],
  ["Vessel traffic service","VTS","船舶交通服务","岸基主管机关提供的交通监控、信息和组织服务。",null]
]});
