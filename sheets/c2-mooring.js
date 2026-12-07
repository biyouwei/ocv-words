SV.sheet({id:'mooring',title:'靠泊系缆布置',en:'Mooring pattern alongside',note:'平面 · 右舷靠泊',viewBox:'0 80 1200 440',minWidth:860,
 intro:'船舶右舷靠码头（starboard side alongside）的典型带缆方式：艏艉缆和横缆限制横移，倒缆限制前后移动。',
 svg:`<rect class="sea" x="20" y="96" width="1160" height="359"/>
<rect class="gf" x="40" y="362" width="1000" height="78"/>
<path class="o" d="M40 362H1040V440"/>
<text class="lbl" x="60" y="428">QUAY</text>
<text class="lbl" x="330" y="222">STARBOARD SIDE ALONGSIDE</text>
<path class="t" d="M1040 381H1092M1040 389H1092"/>
<circle class="gf" cx="1110" cy="385" r="20"/><circle class="o" cx="1110" cy="385" r="20"/>
<path class="ink" d="M280 350h30v12h-30zM450 350h30v12h-30zM600 350h30v12h-30zM740 350h30v12h-30z"/>
<path class="hf o" d="M184 240Q174 295 184 350H860Q965 345 1012 295Q965 245 860 240Z"/>
<rect class="sf" x="215" y="255" width="85" height="80"/><rect class="sf" x="232" y="282" width="26" height="26" rx="8"/>
<path class="sf" d="M330 262h90v66h-90zM434 262h90v66h-90zM538 262h90v66h-90zM642 262h90v66h-90zM746 262h90v66h-90z"/>
<path class="sf" d="M194 275h18v12h-18zM194 303h18v12h-18zM892 276h18v12h-18zM892 302h18v12h-18z"/>
<path class="t d" d="M940 258V332"/>
<path class="arr" marker-end="url(#mI)" d="M940 262V247"/><path class="arr" marker-end="url(#mI)" d="M940 328V343"/>
<path class="sb" d="M183 338L75 392M232 350L215 392M380 350L500 392M800 350L650 392M909 345L915 392M985 317L1110 385"/>
<circle class="ink" cx="75" cy="392" r="6"/><circle class="ink" cx="215" cy="392" r="6"/><circle class="ink" cx="500" cy="392" r="6"/><circle class="ink" cx="650" cy="392" r="6"/><circle class="ink" cx="915" cy="392" r="6"/><circle class="ink" cx="1110" cy="385" r="6"/>
<path class="sf" d="M312 346H326L352 372H338Z"/><path class="t" d="M319 350h10M324 355h10M329 360h10M334 365h10"/>
<rect class="sf" x="592" y="220" width="16" height="20"/><path class="t" d="M592 225h16M592 230h16M592 235h16"/>
<path class="hf o" d="M876 172V140Q876 118 900 108Q924 118 924 140V172Z"/><rect class="sf" x="888" y="128" width="24" height="20"/>
<path class="sb" d="M900 172L923 248"/>
<path class="t d" d="M950 334L985 372"/><circle class="ink" cx="985" cy="372" r="3.5"/>`,
 terms:[
  ['Head line','','艏缆（头缆）','从船首向前引出的缆，限制船向后移动并拉住船首。',[1046,350,1082,322]],
  ['Forward breast line','','艏横缆','与船身近似垂直的缆，把船压向码头、限制横移。',[912,372,880,478]],
  ['Forward spring / Back spring','','艏倒缆','从船首部向后引出的缆，限制船向前移动。',[720,371,720,478]],
  ['Aft spring','','艉倒缆','从船尾部向前引出的缆，限制船向后移动。',[440,371,440,478]],
  ['Aft breast line','','艉横缆','',[224,370,225,478]],
  ['Stern line','','艉缆','从船尾向后引出的缆。',[131,364,120,478]],
  ['Fender','','护舷（碰垫）','船与码头之间的缓冲物；充气式大型护舷称 Yokohama fender。',[615,356,590,478]],
  ['Quay / Wharf / Jetty','','码头','quay、wharf 为顺岸码头，jetty、pier 为伸入水中的突堤码头。',[1004,418]],
  ['Shore bollard','','码头系船柱','岸上挂缆的桩；快速脱缆钩为 quick release hook（QRH）。',[500,392,510,478]],
  ['Mooring dolphin','','系缆墩','独立于码头的系缆桩台；承受靠泊撞击的叫靠船墩（breasting dolphin）。',[1110,405,1130,478]],
  ['Catwalk','','人行栈桥','连接码头与各墩的窄桥。',[1066,385,1062,478]],
  ['Gangway / Accommodation ladder','','跳板 / 舷梯','船岸之间的人员通道。',[338,362,310,478]],
  ['Pilot ladder','','引航员软梯','设在背风舷（lee side），船中附近平直舷侧处。',[600,222,600,185]],
  ['Tug','','拖船','图中拖船在外档带缆（made fast），协助控制船首。',[924,140,965,115]],
  ['Towline / Tug line','','拖缆','',[912,212,955,205]],
  ['Heaving line','','撇缆','带撇缆头（monkey\'s fist）的细绳，先抛上岸，再把系泊缆拉过去。',[968,354,960,478]],
  ['Mooring winch','','系泊绞车','',[204,281,145,222]],
  ['Bow thruster','BT','艏侧推器','靠离泊时产生横向推力。',[944,296,968,296]],
  ['Bow','','船首','',[1012,295,1062,266]],
  ['Stern','','船尾','',[180,295,130,272]],
  ['Messenger line','','引缆','接在撇缆和系泊缆之间的过渡绳，用于拉送粗重的缆。',null],
  ['Mooring line / Hawser','','系泊缆','材料有高强聚乙烯（HMPE）、聚酯（polyester）、尼龙（nylon / polyamide）、丙纶（polypropylene）和钢丝绳（wire rope）。',null],
  ['Minimum breaking load','MBL','最小破断负荷','新缆出厂保证的破断力；OCIMF MEG4 另用船舶设计最小破断负荷（Ship Design MBL）作为设计基准。',null],
  ['Safe working load','SWL','安全工作负荷','系泊属具上标示的允许负荷。',null],
  ['Mooring tail / Pennant','','缓冲尾索','接在钢丝缆或 HMPE 缆外端的一段弹性化纤绳，吸收冲击负荷。',null],
  ['Eye splice','','眼环插接','缆绳端部插接成的琵琶头，用来套桩。',null],
  ['Bight','','绳弯（绳圈）','缆绳弯成的环；站在绳圈内非常危险。',null],
  ['Snap-back zone','','缆绳回弹区','缆绳崩断时回抽扫过的危险区域。',null],
  ['Make fast','','挽牢（带好）','口令：把缆绳在桩上系牢。',null],
  ['Let go','','解缆（放掉）','口令：let go fore and aft 即前后全部解掉。',null],
  ['Heave in / Heave away','','绞（收缆）','用绞车收紧缆绳。',null],
  ['Slack away','','松（放缆）','把缆绳放松。',null],
  ['Hold on / Avast heaving','','刹住 / 停绞','',null],
  ['Single up','','单绑','离泊前只留艏艉各一缆一倒缆，其余解掉。',null],
  ['Berth','','泊位','船舶停靠的位置；动词 berth / unberth 为靠泊 / 离泊。',null],
  ['Alongside','','靠泊（靠拢）','port side to / starboard side to 指左舷靠 / 右舷靠。',null],
  ['Anchorage','','锚地','',null],
  ['Pilot station / Pilot boarding ground','','引航站（引航员登船点）','',null],
  ['Ship-to-ship transfer','STS','船对船过驳','两船并靠，用充气护舷隔开进行货物过驳。',null],
  ['Mediterranean mooring','Med-moor','地中海式系泊（艉靠）','抛艏锚后船尾靠码头带缆。',null],
  ['Single point mooring / Single buoy mooring','SPM / SBM','单点系泊','油船以船首系在浮筒上，可随风流回转。',null],
  ['Conventional buoy mooring','CBM','多点浮筒系泊','用艏锚和多个浮筒把船固定在固定方向。',null]
 ]});
