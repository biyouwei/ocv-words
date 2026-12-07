{
const HULL='M90 120H1260V560H440Q396 555 392 520L388 468L372 462V418L388 412V400Q385 330 360 318L250 305L90 285Z';
SV.sheet({id:'stern',title:'艉部、轴系与舵桨',en:'Stern, shafting, propeller & rudder',note:'中纵剖面 · 示意',viewBox:'0 0 1280 640',minWidth:920,
 intro:'从主机飞轮到螺旋桨的轴系，以及半悬挂舵和舵机。蓝色为艉尖舱和双层底。',
 svg:`<rect class="sea" x="0" y="275" width="1280" height="312"/>
<path class="hf" d="${HULL}"/>
<path class="bf" d="M90 240H560V560H440Q396 555 392 520L388 468L372 462V418L388 412V400Q385 330 360 318L250 305L90 285Z"/>
<rect class="bf" x="560" y="510" width="700" height="50"/>
<path class="t" d="M620 510V560M680 510V560M740 510V560M800 510V560M860 510V560M920 510V560M980 510V560M1040 510V560M1100 510V560M1160 510V560M1220 510V560"/>
<rect class="hf" x="170" y="241" width="20" height="56"/>
<path class="t" d="M170 295V240M190 297V240"/>
<path class="t d" d="M560 240H760"/>
<path class="o" d="M90 240H560V560M560 510H1260"/>
<text x="430" y="165" text-anchor="middle">STEERING GEAR ROOM</text>
<text x="478" y="298" text-anchor="middle">AFT PEAK TANK</text>
<text x="740" y="190" text-anchor="middle">ENGINE ROOM</text>
<!-- stern tube -->
<path class="t" d="M388 426H560M388 454H560"/>
<rect class="t gf" x="394" y="428" width="56" height="24"/><rect class="t gf" x="528" y="428" width="28" height="24"/>
<rect class="sf" x="374" y="429" width="12" height="22"/><rect class="sf" x="560" y="427" width="12" height="26"/>
<!-- rudder -->
<path class="sf" style="stroke-width:2" d="M140 335L200 328L216 428H272L278 548H145Z"/>
<path class="t gf" d="M205 299L262 306L252 420H222Z"/>
<rect class="ink" x="231" y="414" width="10" height="24"/>
<rect class="sf" x="176" y="216" width="8" height="113"/><path class="t d" d="M176 329V350M184 329V350"/>
<rect class="ink" x="150" y="478" width="16" height="6"/><rect class="ink" x="150" y="512" width="16" height="6"/><rect class="ink" x="246" y="478" width="16" height="6"/><rect class="ink" x="246" y="512" width="16" height="6"/><rect class="ink" x="470" y="556" width="20" height="5"/>
<!-- steering gear -->
<rect class="sf" x="112" y="215" width="54" height="10"/><rect class="sf" x="194" y="215" width="48" height="10"/>
<rect class="sf" x="166" y="212" width="28" height="16"/><rect class="sf" x="162" y="228" width="36" height="12"/>
<rect class="sf" x="258" y="210" width="38" height="30"/><circle class="t" cx="277" cy="224" r="7"/>
<!-- propeller -->
<path class="sf" d="M342 418Q322 378 350 340Q376 378 360 418ZM342 462Q322 502 350 540Q376 502 360 462Z"/>
<path class="sf" d="M330 420Q347 414 364 420V460Q347 466 330 460ZM330 422L300 436V444L330 458Z"/>
<rect class="t gf" x="364" y="422" width="8" height="36"/>
<!-- hull outline -->
<path class="o" d="${HULL}"/>
<!-- engine -->
<rect class="t gf" x="900" y="455" width="350" height="55"/>
<rect class="sf" x="900" y="330" width="350" height="125"/>
<rect class="sf" x="960" y="268" width="290" height="62"/>
<path class="sf" d="M990 246h60v22h-60zM1075 246h60v22h-60zM1160 246h60v22h-60zM1010 226h20v20h-20zM1095 226h20v20h-20zM1180 226h20v20h-20z"/>
<path class="t" d="M1055 268V330M1140 268V330M1225 268V330"/>
<circle class="t d" cx="1020" cy="440" r="36"/><circle class="t d" cx="1105" cy="440" r="36"/><circle class="t d" cx="1190" cy="440" r="36"/>
<rect class="sf" style="stroke-width:2" x="905" y="405" width="62" height="70"/>
<!-- shaft line -->
<rect class="sf" x="364" y="434" width="234" height="12"/>
<rect class="sf" x="608" y="432" width="264" height="16"/>
<rect class="sf" x="898" y="432" width="352" height="16"/>
<rect class="sf" x="596" y="424" width="12" height="32"/><rect class="sf" x="872" y="424" width="12" height="32"/>
<path class="t gf" d="M716 458H764L772 510H708Z"/><rect class="sf" x="722" y="422" width="36" height="36"/><path class="t" d="M722 440H758"/>
<rect class="sf" x="795" y="424" width="10" height="8"/><path class="t" d="M800 424V408"/>
<rect class="t gf" style="stroke-width:2" x="884" y="378" width="14" height="124"/>
<rect class="sf" x="846" y="370" width="36" height="20"/><rect class="ink" x="876" y="376" width="8" height="10"/>
<rect class="ink" x="930" y="410" width="10" height="60"/><rect class="t gf" x="920" y="414" width="8" height="52"/><rect class="t gf" x="942" y="414" width="8" height="52"/>
<path class="wl" d="M16 275H90"/>`,
 terms:[
  ['Steering gear room','S/G RM','舵机舱','舵机平台以上、布置舵机的舱室。',[430,190]],
  ['Hydraulic power unit','HPU','液压泵站','向舵机油缸供油的泵组，按规范设两套互为备用。',[277,210,290,60]],
  ['Ram / Hydraulic cylinder','','撞杆 / 液压油缸','推动舵柄的柱塞；柱塞式舵机叫 ram type，另一类为转叶式（rotary vane）。',[130,215,115,60]],
  ['Tiller','','舵柄','套在舵杆顶端、把油缸推力变成转舵扭矩的臂。',[176,212,170,60]],
  ['Rudder carrier','','舵承','承受舵和舵杆重量并定位的上轴承。',[197,232,228,60]],
  ['Steering gear flat','','舵机平台','舵机舱的地板，下面是艉尖舱。',[520,240,520,205]],
  ['Transom','','艉封板','',[90,200,45,200]],
  ['Rudder trunk','','舵杆围阱','舵杆穿过船体处的水密套筒。',[171,268,45,292]],
  ['Rudder stock','','舵杆','把舵机扭矩传给舵叶的立轴。',[178,312,45,335]],
  ['Rudder blade','','舵叶','流线型空心钢结构；图中为半悬挂舵（semi-spade rudder）。',[141,400,45,400]],
  ['Sacrificial anode','','牺牲阳极','锌块或铝块，保护舵和艉部钢结构不被电化学腐蚀；另一种方式是外加电流阴极保护（ICCP）。',[151,481,45,460]],
  ['Pintle','','舵销','舵叶与挂舵臂之间的铰接销轴，装在舵钮（gudgeon）内。',[236,432,200,612]],
  ['Rudder horn','','挂舵臂','从船体向下伸出、支承半悬挂舵的臂。',[243,405,240,612]],
  ['Propeller cap / Boss cap','','桨帽 / 毂帽','螺旋桨毂后端的整流帽，带鳍的叫 PBCF。',[310,446,280,612]],
  ['Propeller boss / Hub','','桨毂','安装桨叶、套在艉轴锥部的中心体。',[340,458,318,612]],
  ['Leading edge','LE','导边','桨叶旋转时先入水的一边。',[334,502,352,612]],
  ['Blade tip','','叶梢','桨叶最外端。',[351,540,386,612]],
  ['Trailing edge','TE','随边','桨叶后出水的一边。',[365,502,420,612]],
  ['Blade root','','叶根','桨叶与桨毂连接处。',[356,466,455,612]],
  ['Skeg','','艉鳍 / 呆木','艉部龙骨处向后延伸的鳍状结构。',[455,540,500,612]],
  ['Rope guard','','防绳罩','罩住桨毂与艉柱之间间隙，防止缆绳渔网缠入。',[368,422,392,285]],
  ['Stern frame / Propeller post','','艉柱 / 推进器柱','艉部的铸钢或焊接构架，轴毂（boss）供艉轴穿出。',[387,370,432,335]],
  ['Aft peak tank','APT','艉尖舱','',[478,322]],
  ['Aft stern tube seal','','艉管后密封','防止海水进入、滑油泄出的唇形密封（lip seal）。',[380,431,425,392]],
  ['Stern tube','S/T','艉管','艉轴穿出船体的套管，内装轴承，油润滑或水润滑。',[490,426,490,385]],
  ['Aft stern tube bearing','','艉管后轴承','白合金（white metal）或高分子材料衬套。',[425,451,432,495]],
  ['Forward stern tube bearing','','艉管前轴承','',[542,451,540,495]],
  ['Aft peak bulkhead','APB','艉尖舱舱壁','船尾最后一道水密横舱壁。',[560,335,597,335]],
  ['Forward stern tube seal','','艉管前密封','',[567,428,606,394]],
  ['Propeller shaft / Tail shaft','','螺旋桨轴 / 艉轴','最后一段轴，后端锥部装螺旋桨。',[584,440,584,490]],
  ['Shaft coupling flange','','轴法兰','各段轴之间用法兰和铰制螺栓（fitted bolt）连接。',[602,424,650,378]],
  ['Intermediate shaft','','中间轴','连接主机与艉轴的轴段。',[680,440,680,490]],
  ['Intermediate bearing / Plummer block','','中间轴承','支承中间轴的滑动轴承。',[740,422,740,378]],
  ['Shaft earthing device','','轴接地装置','用电刷把轴系与船体短接，防止轴承电蚀。',[800,410,812,372]],
  ['Turning gear','','盘车机','检修时用电机经齿轮慢速盘动主机。',[862,370,842,330]],
  ['Flywheel','','飞轮','装在主机输出端，外缘齿圈与盘车机啮合。',[891,498,893,612]],
  ['Thrust bearing / Thrust block','','推力轴承','把螺旋桨推力传给船体；低速机内置于机座艉端，推力环两侧为推力块（thrust pad）。',[935,468,945,612]],
  ['Crankshaft','','曲轴','',[1020,444,1020,612]],
  ['Bedplate','','机座','主机底座，用底脚螺栓和环氧垫块（chock）固定在基座上。',[1170,495,1170,612]],
  ['Tank top','T.T.','内底板（机舱）','机舱双层底顶板，主机基座（engine seating）焊在其上。',[700,510,700,612]],
  ['Main engine','M/E','主机','',[1105,300]],
  ['Blade face / Blade back','','叶面 / 叶背','叶面是朝船尾的压力面，叶背是朝船首的吸力面。',null],
  ['Fixed pitch propeller / Controllable pitch propeller','FPP / CPP','定距桨 / 可调距桨','CPP 靠转动桨叶改变螺距，主机不必换向。',null],
  ['Pitch / Diameter','P / D','螺距 / 直径','螺距是桨叶转一圈理论上前进的距离；P/D 为螺距比。',null],
  ['Skew / Rake','','侧斜 / 纵倾','桨叶沿旋转方向后掠 / 沿轴向前后倾斜。',null],
  ['Cavitation','','空泡','叶面低压区水汽化，引起剥蚀、振动和噪声。',null],
  ['Slip','','滑失','理论进程与实际航程之差。',null],
  ['Propeller clearance','','螺旋桨间隙','叶梢与船体、舵之间的最小距离。',null],
  ['Shaft generator','S/G · PTO / PTI','轴带发电机','由主机轴系驱动发电（PTO）；反过来作电动机助推为 PTI。',null],
  ['Shaft alignment','','轴系校中','调整各轴承高度使轴承负荷合理。',null],
  ['Stern thruster / Azimuth thruster','','艉侧推 / 全回转推进器','',null],
  ['Podded propulsor','POD','吊舱推进器','电动机装在水下吊舱内直接驱动螺旋桨。',null],
  ['Spade rudder / Balanced rudder','','悬挂舵 / 平衡舵','无下支承的舵 / 舵杆轴线前有部分舵面积的舵。',null],
  ['Flap rudder','','襟翼舵','舵叶后缘带可动襟翼，如 Becker 舵；Schilling 舵为另一种高升力舵。',null],
  ['Sole piece','','舵托 / 底骨','艉柱底部向后伸出、支承普通舵下舵销的构件。',null],
  ['Energy saving device','ESD','节能装置','前置预旋导轮（pre-swirl stator）、导管（duct）、消涡鳍（PBCF）、舵球（rudder bulb）等。',null],
  ['Maximum continuous rating / Normal continuous rating','MCR / NCR','最大持续功率 / 常用持续功率','NCR 也叫 CSR，一般为 MCR 的 85–90%。',null],
  ['Revolutions per minute','RPM','转速','',null],
  ['Specific fuel oil consumption','SFOC','燃油消耗率','单位 g/kWh。',null]
 ]});
}
