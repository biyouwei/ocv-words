SV.sheet({id:'hatch',title:'舱口盖与甲板起重机',en:'Hatch covers & deck crane',note:'侧视 · 围板剖面',viewBox:'0 70 1240 550',minWidth:900,
 intro:'左为钢丝变幅式甲板起重机，中为液压折叠式舱口盖（左侧一对半开、右侧一对关闭），右为舱口围板顶部的密封剖面。',
 svg:`<text class="lbl" x="60" y="600">DECK CRANE</text>
<text class="lbl" x="540" y="600">FOLDING HATCH COVER</text>
<text class="lbl" x="955" y="600">COAMING SECTION</text>
<!-- crane -->
<path class="dim dd" d="M175 150V520"/>
<path class="o" d="M40 500H900"/>
<rect class="sf" x="150" y="330" width="50" height="170"/>
<rect class="ink" x="142" y="322" width="66" height="8"/>
<path class="sf" d="M150 240L175 170L200 240Z"/>
<rect class="sf" x="135" y="240" width="90" height="82"/><rect class="gf" x="200" y="255" width="22" height="26"/><rect class="t" x="200" y="255" width="22" height="26"/>
<path class="t" d="M178 167L436 144M182 181L438 157M440 158V322"/>
<path class="sf" d="M220 305L228 318L444 156L436 146Z"/>
<text class="lbl" transform="rotate(-36.6 322 240)" x="322" y="244" text-anchor="middle">SWL 30 t</text>
<circle class="sf" cx="178" cy="174" r="7"/><circle class="sf" cx="440" cy="151" r="7"/>
<rect class="sf" x="432" y="322" width="16" height="18"/>
<path class="o" d="M440 340v9q0 9 -9 9"/>
<path class="t" d="M440 358L424 380M440 358L456 380"/>
<path class="sf" d="M418 392L424 380H456L462 392L460 428L440 436L420 428Z"/><path class="t" d="M440 380V436"/>
<path class="arr" marker-start="url(#mI)" marker-end="url(#mI)" d="M118 348A60 13 0 0 0 232 348"/>
<path class="arr" marker-start="url(#mI)" marker-end="url(#mI)" d="M480 178A292 292 0 0 0 425 105"/>
<path class="arr" marker-start="url(#mI)" marker-end="url(#mI)" d="M462 262V312"/>
<path class="dim d" d="M440 445V553"/>
<path class="dim" marker-start="url(#mA)" marker-end="url(#mA)" d="M175 545H440"/>
<!-- folding hatch cover -->
<rect class="sf" x="540" y="455" width="340" height="45"/>
<path class="t" d="M580 455v45M620 455v45M660 455v45M700 455v45M740 455v45M780 455v45M820 455v45M860 455v45"/>
<path class="sf" d="M880 462L900 500H880Z"/>
<rect class="sf" x="522" y="466" width="16" height="34"/>
<path class="k5" d="M532 468L560 424"/><path class="k3" d="M560 424L592 376"/>
<path class="sf" d="M543.9 446.5L556.1 453.5L636.1 313.5L623.9 306.5Z"/>
<path class="sf" d="M636.1 306.5L623.9 313.5L703.9 453.5L716.1 446.5Z"/>
<circle class="sf" cx="550" cy="451" r="5"/><circle class="sf" cx="630" cy="308" r="5"/><circle class="sf" cx="711" cy="449" r="6"/><circle class="ink" cx="592" cy="376" r="3"/>
<rect class="sf" x="722" y="441" width="76" height="14"/><rect class="sf" x="800" y="441" width="78" height="14"/>
<circle class="sf" cx="799" cy="441" r="4"/>
<path class="ink" d="M803 439h14l-14 -7z"/>
<path class="k3" d="M745 453v14M775 453v14M825 453v14M855 453v14"/>
<rect class="ink" x="881" y="443" width="7" height="12"/>
<!-- coaming section -->
<text x="1000" y="190" text-anchor="middle">HATCH COVER</text>
<text x="1000" y="484" text-anchor="middle">HATCHWAY</text>
<text x="1165" y="520" text-anchor="middle">DECK</text>
<path class="gf" d="M1063 345L1118 498H1063Z"/><path class="t" d="M1063 345L1118 498"/>
<path class="k3" d="M1060 500H1205M1060 500V300M1035 300H1096M1050 300V284"/>
<path class="t" d="M1035 300V288M1042 300V440L1086 455"/>
<circle class="sf" cx="1091" cy="457" r="5"/><circle class="ink" cx="1091" cy="457" r="1.8"/>
<path class="k3" d="M955 200H1075V290"/>
<path class="t" d="M955 262H1040V284M1040 262H1060V284M1060 262H1075"/>
<path class="t" d="M957 196l6 12l-8 14l8 14l-8 14l6 14"/>
<rect class="org" x="1043" y="266" width="14" height="18"/>
<rect class="ink" x="1066" y="290" width="22" height="10"/>
<rect class="sf" x="1075" y="246" width="30" height="8"/>
<path class="k3" d="M1100 254V322M1100 328L1124 340"/>
<rect class="sf" x="1092" y="300" width="16" height="8"/>
<rect class="ink" x="1094" y="320" width="12" height="7"/>`,
 terms:[
  ['Deck crane','','甲板起重机（克令吊）','船上自带的回转式起重机；带吊的船称 geared vessel。',null],
  ['Pedestal / Crane post','','起重机基座（筒体）','与船体结构连接的圆筒形支柱。',[150,420,95,420]],
  ['Slewing ring / Slewing bearing','','回转支承','大直径轴承，使上部结构能 360° 回转。',[142,326,95,345]],
  ['Crane housing','','起重机机房（塔身）','内装起升、变幅、回转绞车和液压泵站。',[136,275,95,270]],
  ['Operator\'s cab','','司机室','',[215,275,262,340]],
  ['Jib / Boom','','吊臂','',[262,274,250,228]],
  ['Safe working load','SWL','安全工作负荷','刻在吊臂上的额定起重量，不同幅度可有不同数值。',[332,243,352,292]],
  ['Luffing wire','','变幅钢丝绳','改变吊臂仰角的钢丝绳；液压缸变幅的叫 cylinder-luffing crane。',[300,156,285,120]],
  ['Hoisting wire / Cargo runner','','起升钢丝绳（吊货索）','',[440,225,405,220]],
  ['Sheave','','滑轮','',[436,146,408,112]],
  ['Hook block','','吊钩滑车','',[440,331,478,340]],
  ['Cargo hook','','吊钩','',[435,357,400,350]],
  ['Grab','','抓斗','装卸散货用；图中为双瓣抓斗（clamshell grab）。',[420,410,385,415]],
  ['Slewing','','回转','起重机绕垂直轴旋转。',[232,352,272,385]],
  ['Luffing','','变幅','吊臂俯仰以改变作业半径；luff up / luff down。',[459,142,500,96]],
  ['Hoisting / Lowering','','起升 / 下降','',[462,287,496,287]],
  ['Outreach / Working radius','','舷外跨距 / 工作幅度','回转中心到吊钩的水平距离。',[308,545]],
  ['Hatch cover panel','','舱口盖板','箱形钢结构盖板，折叠式每对两块。',[671,382,706,335]],
  ['End hinge','','端铰链','盖板与舱口端围板之间的铰链。',[548,455,512,432]],
  ['Intermediate hinge','','中间铰链','同一对两块盖板之间的铰链。',[630,303,630,268]],
  ['Hydraulic cylinder','','液压油缸','顶升盖板使其折起。',[576,400,548,365]],
  ['Wheel / Roller','','滚轮','从动盖板的端部滚轮，沿围板顶上的轨道滚动。',[713,446,740,418]],
  ['Hatchway / Hatch opening','','舱口','甲板上装卸货的开口。',[630,415]],
  ['Cross joint','','横向接缝','相邻盖板之间的接缝，设有密封和排水槽。',[799,447,782,392]],
  ['Wedge','','楔块（压紧楔）','压紧横向接缝密封的楔形件（cross-joint wedge）。',[809,437,828,404]],
  ['Stopper','','止动块（限位块）','承受盖板的纵向和横向力，防止移位。',[885,446,908,420]],
  ['Hatch end coaming','','舱口端围板','舱口前后端的横向围板；两侧的为 hatch side coaming。',[880,475,915,470]],
  ['Hatch coaming','','舱口围板','舱口四周高出甲板的竖板，高度由载重线公约规定。',[[620,480,620,540],[1060,425,990,432]]],
  ['Coaming stay','','围板肘板（撑柱）','支撑围板、防止其侧倾的肘板。',[[892,492,915,540],[1085,440,1180,400]]],
  ['Cleat / Quick-acting cleat','','压紧器（快速压紧装置）','把盖板压在围板上、防止被浪掀起的装置。',[[775,463,775,540],[1100,275,1180,250]]],
  ['Rubber gasket / Packing','','橡胶密封条','嵌在盖板槽内，压在压紧条上形成风雨密。',[1045,272,985,232]],
  ['Compression bar','','压紧条','围板顶上的扁钢条，顶入橡胶密封条。',[1048,292,985,300]],
  ['Drain channel','','排水槽','密封条内侧的沟槽，收集渗过密封的水。',[1040,297,1000,348]],
  ['Non-return drain valve','','止回泄水阀','排水槽的出口阀，水只出不进，同时阻止 CO₂ 外泄。',[1091,457,1180,442]],
  ['Bearing pad','','承压垫块','把盖板重量传给围板，并限定密封条的压缩量。',[1080,295,1180,300]],
  ['Folding hatch cover','','折叠式舱口盖','盖板成对铰接，由油缸顶起折向舱口端部。',null],
  ['Side-rolling hatch cover','','侧移式舱口盖','两块盖板沿横向轨道滚向两舷，大型散货船常用。',null],
  ['Pontoon / Lift-away hatch cover','','吊离式舱口盖（箱形盖）','无自身开闭机构，由起重机吊开，集装箱船常用。',null],
  ['Single-pull hatch cover','','单拉式（滚翻式）舱口盖','多块盖板用链条相连，拉向舱口一端竖立收存；即老式 MacGregor 型。',null],
  ['Piggy-back hatch cover','','背载式舱口盖','一块盖板顶起，另一块滚到其下方背走。',null],
  ['Weathertight','WT','风雨密','在任何海况下水不会进入船内；舱口盖按此要求。',null],
  ['Watertight','WT','水密','在设计水压下两个方向都不透水，要求高于风雨密。',null],
  ['Hose test / Ultrasonic test','UT','冲水试验 / 超声波密性试验','检查舱口盖密性的两种方法。',null],
  ['Hold ladder / Australian ladder','','货舱梯 / 澳大利亚梯','符合澳大利亚码头工人规定的带平台斜梯。',null],
  ['Grain loading hatch','','谷物装载孔','舱口盖或甲板上供装粮溜管伸入的小孔。',null],
  ['Hold ventilator','','货舱通风筒','',null],
  ['Derrick','','吊杆','老式起货设备，由吊杆、桅柱和索具组成。',null],
  ['Topping lift','','千斤索（俯仰索）','调节吊杆仰角的索具。',null],
  ['Guy','','稳索（牵索）','控制吊杆左右摆动的索具。',null],
  ['Heavy lift','HL','重吊 / 重件','重型吊杆或大件货物。',null],
  ['Spreader','','吊具（吊梁）','吊集装箱或长大件时分散受力的框架。',null]
 ]});
SV.sheet({id:'lashing',title:'集装箱绑扎',en:'Container securing',note:'端视 · 示意',viewBox:'0 0 640 760',minWidth:460,side:true,
 intro:'甲板上三列四层集装箱的端视图。左列示意从舱盖绑扎，右列示意从绑扎桥绑扎；舱内集装箱靠导轨定位，不需绑扎。',
 svg:`<defs><g id="lashing-ct"><rect class="hf" width="96" height="100"/><path class="dim" style="opacity:.55" d="M18 12v76M33 12v76M48 12v76M63 12v76M78 12v76"/><rect class="t" width="96" height="100"/><path class="sf" d="M0 0h10v8h-10zM86 0h10v8h-10zM0 92h10v8h-10zM86 92h10v8h-10z"/></g></defs>
<path class="o" d="M20 590H120M520 590H620"/>
<path class="t" d="M128 590V760M512 590V760"/>
<use href="#lashing-ct" x="140" y="600"/><use href="#lashing-ct" x="250" y="600"/><use href="#lashing-ct" x="360" y="600"/>
<use href="#lashing-ct" x="140" y="700"/><use href="#lashing-ct" x="250" y="700"/><use href="#lashing-ct" x="360" y="700"/>
<path class="k3" d="M138 592V760M243 592V760M353 592V760M458 592V760"/>
<path class="ink" d="M141 697h8v6h-8zM227 697h8v6h-8zM251 697h8v6h-8zM337 697h8v6h-8zM361 697h8v6h-8zM447 697h8v6h-8z"/>
<rect class="sf" x="120" y="560" width="15" height="30"/><rect class="sf" x="505" y="560" width="15" height="30"/>
<rect class="sf" x="116" y="540" width="408" height="20"/>
<rect class="sf" x="96" y="436" width="12" height="154"/><rect class="sf" x="532" y="436" width="12" height="154"/>
<use href="#lashing-ct" x="140" y="140"/><use href="#lashing-ct" x="250" y="140"/><use href="#lashing-ct" x="360" y="140"/>
<use href="#lashing-ct" x="140" y="240"/><use href="#lashing-ct" x="250" y="240"/><use href="#lashing-ct" x="360" y="240"/>
<use href="#lashing-ct" x="140" y="340"/><use href="#lashing-ct" x="250" y="340"/><use href="#lashing-ct" x="360" y="340"/>
<use href="#lashing-ct" x="140" y="440"/><use href="#lashing-ct" x="250" y="440"/><use href="#lashing-ct" x="360" y="440"/>
<rect class="hf" x="261" y="449" width="74" height="82"/>
<path class="t" d="M298 449V531M272 449V531M288 449V531M308 449V531M324 449V531"/>
<path class="k3" d="M268 492h8M284 496h8M304 496h8M320 492h8"/>
<path class="ink" d="M141 237h8v6h-8zM227 237h8v6h-8zM251 237h8v6h-8zM337 237h8v6h-8zM361 237h8v6h-8zM447 237h8v6h-8zM141 337h8v6h-8zM227 337h8v6h-8zM251 337h8v6h-8zM337 337h8v6h-8zM361 337h8v6h-8zM447 337h8v6h-8zM141 437h8v6h-8zM227 437h8v6h-8zM251 437h8v6h-8zM337 437h8v6h-8zM361 437h8v6h-8zM447 437h8v6h-8z"/>
<path class="ink" d="M139 540h12v5h-12zM225 540h12v5h-12zM249 540h12v5h-12zM335 540h12v5h-12zM359 540h12v5h-12zM445 540h12v5h-12z"/>
<path class="k3" d="M231 137H255M341 137H365"/>
<path class="o" d="M163 538L229 446M213 538L147 446M383 432L449 346M433 432L367 346"/>
<path class="k5" d="M163 538L180 514M213 538L196 514M383 432L398 411M433 432L418 411"/>
<circle class="sf" cx="163" cy="540" r="3.5"/><circle class="sf" cx="213" cy="540" r="3.5"/>
<path class="t d" d="M138 432H458"/>
<rect class="sf" x="84" y="428" width="54" height="8"/><rect class="sf" x="458" y="428" width="98" height="8"/>
<path class="t" d="M88 428V394H104M552 428V394H536"/>
<path class="arr" marker-end="url(#mI)" d="M408 104V134"/>
<path class="hf" d="M158 184h60v20h-60zM268 198h60v20h-60zM378 184h60v20h-60z"/>
<text class="lbl" x="188" y="198" text-anchor="middle">ROW 02</text>
<text class="lbl" x="298" y="212" text-anchor="middle">ROW 00</text>
<text class="lbl" x="408" y="198" text-anchor="middle">ROW 01</text>
<text x="566" y="194">TIER 88</text><text x="566" y="294">TIER 86</text><text x="566" y="394">TIER 84</text><text x="566" y="494">TIER 82</text>`,
 terms:[
  ['Corner casting / Corner fitting','','角件','集装箱八个角上的铸钢件，带标准孔，供锁具、吊具和绑扎件连接。',[145,144,30,150]],
  ['Corner post','','角柱','箱体四角的立柱，承受堆码重量。',[140,190,30,195]],
  ['Twistlock','','扭锁','上下层集装箱之间的锁具；半自动（semi-automatic，SATL）和全自动（fully automatic，FAT）最常用。',[145,240,30,240]],
  ['Lashing rod','','绑扎杆','上端钩入角件孔，下端接花篮螺丝；按长度分 short / long lashing rod。',[160,465,30,470]],
  ['Turnbuckle / Bottle screw','','花篮螺丝（松紧螺旋扣）','连接绑扎杆和绑扎眼板，旋转以收紧。',[170,528,30,515]],
  ['Base socket / Deck foundation','','底座（箱脚座）','舱盖或甲板上安放底层扭锁的座；凸起式为 raised socket，埋入式为 flush socket。',[142,543,30,560]],
  ['Lashing eye / D-ring','','绑扎眼板 / D 形环','舱盖或绑扎桥上系固花篮螺丝的眼板。',[163,543,185,575]],
  ['Bridge fitting','','桥锁','在顶层把相邻两列集装箱的角件横向拉在一起。',[243,137,243,100]],
  ['Stack weight','','堆重','一列集装箱的总重量，不得超过舱盖或舱底该箱位的许用堆重。',[408,90]],
  ['Row','','列','横向位置：中线为 00，右舷单号 01、03…，左舷双号 02、04…',[298,182]],
  ['Tier','','层','垂向位置：舱内从 02 起，甲板上从 82 起，每层加 2。',[590,168]],
  ['ISO container','','国际标准集装箱','标准箱宽 8 ft，高 8 ft 6 in。',[408,290]],
  ['Lashing bridge','','绑扎桥','箱位之间横跨全宽的钢架，使绑扎点升高一至三层，提高甲板堆重。',[544,512,590,548]],
  ['Container door end','','集装箱门端','两扇门、四根锁杆（locking bar）；另一端为前端（front end）。',[320,535,298,575]],
  ['Hatch cover','','舱口盖','集装箱船多为吊离式（pontoon）舱盖，甲板集装箱堆在其上。',[522,552,598,628]],
  ['Cell guide','','箱格导轨','货舱内的竖向角钢导轨，集装箱沿导轨落位。',[458,650,562,668]],
  ['Stacking cone','','堆锥（定位锥）','只定位不锁紧的锥形件，用于舱内上下层集装箱之间。',[255,700,30,700]],
  ['Bay','','排（贝）','纵向位置：20 ft 箱位用单号，40 ft 箱位用相邻两个单号之间的双号。',null],
  ['Bay plan / Stowage plan','','积载图（贝位图）','标明每个箱位装载情况的图。',null],
  ['Cargo Securing Manual','CSM','货物系固手册','船旗国批准的文件，规定本船绑扎属具和绑扎方式。',null],
  ['Racking force','','横向错动力（扭变力）','船舶横摇使箱体端框架产生平行四边形变形的力，是决定绑扎方式的主要因素。',null],
  ['Lashing software / Lashing computer','','绑扎计算软件','按实际重量和航区核算绑扎力和堆重。',null],
  ['Twenty-foot equivalent unit','TEU','标准箱（20 英尺当量）','40 ft 箱为 1 FEU = 2 TEU。',null],
  ['High cube container','HC / HQ','高箱','高 9 ft 6 in；另有 45 ft 长箱。',null],
  ['Reefer container','RF','冷藏集装箱','自带制冷机组，需船上供电（reefer plug / socket）。',null],
  ['Flat rack / Open top','FR / OT','框架箱 / 开顶箱','装超限货用的特种箱。',null],
  ['Tank container','','罐式集装箱','',null],
  ['Out of gauge','OOG','超限货','尺寸超出标准箱外廓的货物。',null],
  ['Dangerous goods','DG','危险货物','按《国际海运危险货物规则》（IMDG Code）分类、隔离和积载。',null],
  ['Verified gross mass','VGM','核实的集装箱总重','SOLAS 要求托运人在装船前提供。',null]
 ]});
