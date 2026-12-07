SV.part('c','甲板舾装与货物设备','Deck outfitting & cargo gear');
SV.sheet({id:'forecastle',title:'艏楼锚泊与系泊布置',en:'Forecastle anchoring & mooring arrangement',note:'平面 · 纵剖 · 锚与锚链细部',viewBox:'0 0 1200 700',minWidth:880,
 intro:'上左为艏楼甲板平面（船首朝右，左右舷设备对称），上右为过锚链筒的纵剖面，下方是无杆锚和锚链的组成。',
 svg:`<text class="lbl" x="60" y="438">PLAN – FORECASTLE DECK</text>
<text class="lbl" x="812" y="438">ELEVATION – ANCHOR HANDLING</text>
<text class="lbl" x="60" y="690">STOCKLESS ANCHOR</text>
<text class="lbl" x="330" y="690">CHAIN CABLE</text>
<path class="dim" d="M40 450H1170"/>
<!-- plan -->
<path class="hf o" d="M60 70L420 70Q640 90 740 220Q640 350 420 370L60 370Z"/>
<path class="t" d="M60 78L420 78Q632 97 728 220Q632 343 420 362L60 362"/>
<path class="k3" style="stroke-linecap:round;stroke-dasharray:0 34" d="M67 96V350"/>
<path class="dim dd" d="M40 220H772"/><text x="42" y="213">CL</text>
<rect class="t d" x="385" y="160" width="65" height="120"/>
<rect class="t d" x="312" y="200" width="56" height="40"/><text x="340" y="225" text-anchor="middle">HPU</text>
<path class="k3" d="M215 110L180 220L215 330"/>
<path class="t" d="M206 140l13 4M193 182l13 4M193 258l13 -4M206 300l13 -4"/>
<rect class="sf" x="240" y="202" width="36" height="36"/><path class="t" d="M240 202L276 238"/>
<g id="forecastle-ps">
<circle class="sf" cx="120" cy="120" r="10"/><circle class="t" cx="120" cy="120" r="4"/>
<path class="sf" d="M138 63h24v13h-24z"/><path class="gf" d="M145 63h10v8h-10z"/>
<rect class="sf" x="286" y="92" width="28" height="12"/><circle class="sf" cx="293" cy="98" r="5"/><circle class="sf" cx="307" cy="98" r="5"/>
<rect class="sf" x="346" y="63" width="28" height="13"/><circle class="t" cx="352" cy="69.5" r="3"/><circle class="t" cx="360" cy="69.5" r="3"/><circle class="t" cx="368" cy="69.5" r="3"/>
<rect class="gf" x="446" y="108" width="52" height="100"/>
<path class="t" d="M470 96V206"/>
<rect class="sf" x="460" y="96" width="20" height="12"/>
<rect class="sf" x="455" y="112" width="30" height="38"/><path class="k3" d="M452 112h36M452 138h36M452 150h36"/>
<rect class="sf" x="462" y="152" width="16" height="8"/>
<rect class="sf" x="456" y="164" width="28" height="20"/><path class="t" d="M456 169h28M456 174h28M456 179h28"/>
<rect class="sf" x="452" y="188" width="40" height="18"/><rect class="sf" x="492" y="192" width="10" height="10"/>
<circle class="sf" cx="440" cy="174" r="6"/><circle class="ink" cx="440" cy="174" r="2"/>
<path class="k3 d" d="M446 174H456M484 174H600"/>
<rect class="sf" x="540" y="164" width="22" height="20"/><path class="k3" d="M546 162V186"/>
<g transform="rotate(-14 620 172)"><ellipse class="sf" cx="620" cy="172" rx="24" ry="10"/><ellipse class="gf" cx="622" cy="172" rx="15" ry="5.5"/></g>
<g transform="rotate(21 584 106)"><rect class="sf" x="570" y="99" width="28" height="14"/><path class="t" d="M576 99v14M592 99v14M576 103h16M576 109h16"/></g>
<g transform="rotate(44 707 183)"><rect class="sf" x="695" y="176" width="24" height="14" rx="7"/><ellipse class="gf" cx="707" cy="183" rx="7" ry="3.5"/></g>
</g>
<use href="#forecastle-ps" transform="translate(0 440) scale(1 -1)"/>
<rect class="sf" x="731" y="204" width="14" height="32" rx="7"/><ellipse class="gf" cx="738" cy="220" rx="3.5" ry="10"/>
<circle class="sf" cx="400" cy="112" r="7"/><circle class="ink" cx="400" cy="112" r="2.5"/>
<path class="sb" d="M455 130L405 107L362 74"/>
<circle class="sf" cx="500" cy="284" r="6"/><path class="t" d="M494 284h12M500 278v12M494 276L484 270"/>
<circle class="sf" cx="270" cy="300" r="7"/><path class="t" d="M265 295l10 10M275 295l-10 10"/>
<circle class="sf" cx="390" cy="330" r="4.5"/><circle class="ink" cx="390" cy="330" r="1.6"/>
<circle class="sf" cx="600" cy="220" r="9"/><path class="t" d="M594 214l12 12M606 214l-12 12"/>
<rect class="sf" x="633" y="212" width="24" height="16"/><path class="k3" d="M645 210V230"/>
<rect class="sf" x="683" y="213" width="14" height="14"/><circle class="ink" cx="690" cy="220" r="3"/>
<!-- elevation -->
<path class="hf" d="M812 110H1142L1082 400H812Z"/>
<path class="wl" d="M1094 372H1184"/>
<path class="gf" d="M991 110H1019L1109 271L1101 307Z"/>
<path class="gf" d="M1113 250L1101 256L1087 322L1097 330Z"/>
<rect class="gf" x="880" y="110" width="16" height="90"/>
<path class="t" d="M991 110L1101 307M1019 110L1109 271M880 110V200M896 110V200M1113 250L1101 256L1087 322L1097 330"/>
<rect class="o" style="stroke-width:1.5" x="835" y="200" width="120" height="165"/>
<path class="t d" d="M835 345H955"/>
<path class="sf" d="M884 110L896 76h28L936 110Z"/>
<circle class="sf" cx="910" cy="78" r="18"/><circle class="t" cx="910" cy="78" r="5"/>
<path class="k3 d" d="M1060 208L1006 113Q1000 100 986 99L960 97L922 59A22 22 0 0 0 888 78L888 300"/>
<path class="k3 d" d="M860 322q14 -16 28 0t28 0t28 0M848 336q14 -14 28 0t28 0t28 0M860 322L850 220"/>
<rect class="sf" x="842" y="205" width="16" height="14"/><path class="k3" d="M835 212h-10"/>
<rect class="sf" x="950" y="90" width="24" height="20"/><path class="k3" d="M956 86L968 100"/>
<path class="k5" d="M1060 208L1110 297"/>
<path class="sf" d="M1104 306L1120 299L1131 238L1122 240Z"/>
<circle class="sf" cx="1112" cy="300" r="5"/>
<path class="o" d="M812 110H1141M1146 92L1082 400M1060 110V91H1147"/>
<text x="952" y="162" text-anchor="middle">BOSUN STORE</text>
<!-- anchor -->
<circle class="o" cx="170" cy="478" r="10"/>
<rect class="sf" x="163" y="488" width="14" height="122"/>
<path class="sf" d="M130 608L112 520L156 608ZM210 608L228 520L184 608Z"/>
<path class="sf" d="M128 606h84l-8 26h-68z"/>
<rect class="sf" x="116" y="614" width="14" height="10"/><rect class="sf" x="210" y="614" width="14" height="10"/>
<circle class="t" cx="170" cy="617" r="4"/>
<!-- chain -->
<path class="o" d="M352 548h-14a12 12 0 0 0 0 24h14M352 544v32"/>
<path class="sf" d="M372 552h24l8 -4h20l8 4h12v16h-12l-8 4h-20l-8 -4h-24z"/><path class="t" d="M414 546v28"/>
<ellipse class="sf" cx="358" cy="560" rx="16" ry="6"/>
<ellipse class="o" cx="466" cy="560" rx="24" ry="15"/>
<defs><g id="forecastle-fl"><ellipse class="o" cx="0" cy="0" rx="20" ry="12"/><path class="k3" d="M0 -12V12"/></g>
<g id="forecastle-el"><rect class="sf" x="-20" y="-4" width="40" height="8" rx="4"/></g></defs>
<use href="#forecastle-el" x="492" y="560"/><use href="#forecastle-fl" x="510" y="560"/>
<use href="#forecastle-el" x="540" y="560"/><use href="#forecastle-fl" x="570" y="560"/>
<use href="#forecastle-el" x="600" y="560"/><use href="#forecastle-fl" x="630" y="560"/>
<use href="#forecastle-el" x="660" y="560"/>
<ellipse class="gf" cx="690" cy="560" rx="21" ry="13"/><ellipse class="o" cx="690" cy="560" rx="21" ry="13"/><path class="t" d="M678 549L702 571M690 547V573"/>
<use href="#forecastle-el" x="720" y="560"/><use href="#forecastle-fl" x="750" y="560"/>
<use href="#forecastle-el" x="780" y="560"/><use href="#forecastle-fl" x="810" y="560"/>
<path class="t" d="M838 540l8 13l-10 14l8 13M874 540l8 13l-10 14l8 13"/>
<use href="#forecastle-fl" x="900" y="560"/><use href="#forecastle-el" x="930" y="560"/>
<use href="#forecastle-fl" x="960" y="560"/><use href="#forecastle-el" x="990" y="560"/>
<ellipse class="gf" cx="1020" cy="560" rx="21" ry="13"/><ellipse class="o" cx="1020" cy="560" rx="21" ry="13"/><path class="t" d="M1008 549L1032 571M1020 547V573"/>
<use href="#forecastle-el" x="1050" y="560"/><use href="#forecastle-fl" x="1080" y="560"/><use href="#forecastle-el" x="1110" y="560"/>
<path class="dim d" d="M690 578V626M1020 578V626"/>
<path class="dim" marker-start="url(#mA)" marker-end="url(#mA)" d="M690 618H1020"/>
<text x="1036" y="622">27.5 m</text>`,
 terms:[
  ['Combined windlass / mooring winch','','锚机绞车组合机（锚绞机）','起锚机和系泊绞车共用一套驱动，左右舷各一台。',[492,197,522,207]],
  ['Cable lifter / Gypsy','','锚链轮','带链窝的轮，咬住链环收放锚链；亦称 wildcat。',[[484,168,514,146],[900,64,868,42]]],
  ['Warping head / Warping end','','绞缆筒（副卷筒）','轴端的光面卷筒，绕几圈缆绳用人力带住来绞缆。',[470,96,470,38]],
  ['Winch drum – storage part','','卷筒储绳部分','分隔式卷筒（split drum）上存放多余缆绳的一段。',[458,122,425,38]],
  ['Winch drum – tension part','','卷筒受力部分','只绕一层缆绳、承受缆绳拉力的一段。',[485,144,515,38]],
  ['Clutch','','离合器','使锚链轮或卷筒与主轴接合、脱开，通常为牙嵌式（dog clutch）。',[455,156,420,138]],
  ['Brake','','刹车（带式制动器）','抛锚时控制锚链速度，系泊时刹住卷筒；制动力（brake holding load）须定期测试。',[500,290,505,402]],
  ['Hydraulic power unit','HPU','液压泵站','向锚绞机液压马达供油，常设在艏楼甲板下的水手长物料间内。',[340,240,332,402]],
  ['Chain stopper','','制链器','锚机与锚链筒之间夹住锚链的装置，航行和锚泊时承受锚链拉力；有闸刀式（bar type）和滚轮闸刀式（roller type）。',[[551,163,560,38],[964,90,982,48]]],
  ['Hawse pipe','','锚链筒','锚链从甲板通向舷外的斜管，锚杆收存在筒内；管内有冲洗锚链的喷水口（anchor wash）。',[[626,162,652,76],[1048,172,1088,150]]],
  ['Anchor pocket / Anchor recess','','锚穴','船壳上容纳锚爪的凹穴，使锚收起后不突出舷外；筒口加厚的唇缘叫 bolster。',[1094,316,1048,344]],
  ['Bower anchor','','艏锚（主锚）','船首左右各一只；图中为收妥（housed）状态。',[1127,262,1166,246]],
  ['Spurling pipe','','锚链管','锚链从甲板通入锚链舱的垂直管。',[[436,178,412,198],[880,152,848,152]]],
  ['Chain locker','','锚链舱','存放锚链的舱，底部有格栅和污水井。',[[410,280,420,402],[925,258]]],
  ['Bitter end / Cable clench','','锚链末端（弃链器）','锚链末端固定在锚链舱内的装置，紧急时可在舱外脱开弃锚。',[850,212,822,238]],
  ['Chain cable / Anchor chain','','锚链','有档链环连成，按钢材强度分 Grade 1、2、3。',[522,266,548,246]],
  ['Bollard / Bitts','','带缆桩（双柱系缆桩）','成对立柱，缆绳绕 8 字挽牢。',[300,92,290,38]],
  ['Roller fairlead','','滚轮导缆器','带立式滚轮的导缆器，减小缆绳摩擦。',[360,63,340,38]],
  ['Pedestal roller / Old man','','导向滚轮（羊角滚轮）','甲板上独立的立式滚轮，改变缆绳走向引到卷筒。',[400,105,385,38]],
  ['Universal fairlead','','万向导缆器','四面都有滚轮的闭式导缆器，缆绳可向任意方向引出。',[584,104,605,38]],
  ['Closed chock','','闭式导缆孔','铸钢环形导缆孔，缆绳不会跳出。',[707,183,724,138]],
  ['Open chock','','开式导缆钳','上方开口的导缆器。',[150,63,150,38]],
  ['Panama chock','','巴拿马导缆孔','符合巴拿马运河要求的加强闭式导缆孔，艏艉中线处必设。',[742,216,768,186]],
  ['Emergency towing arrangement','ETA','应急拖带装置','油船等艏艉设置的强力点（strongpoint）和防擦链，失控时供拖船快速带缆。',[696,224,752,262]],
  ['Bow chain stopper','','艏部止链器（单点系泊止链器）','油船单点系泊（SPM）时固定防擦链；老式结构为 Smit bracket。',[645,230,668,318]],
  ['Bulwark','','舷墙','艏楼周边的挡浪围板。',[250,78,220,38]],
  ['Guard rail / Stanchion','','栏杆 / 栏杆柱','',[67,300,28,300]],
  ['Breakwater','','挡浪板','甲板上的 V 形挡板，把上浪导向两舷。',[203,290,190,402]],
  ['Bosun store hatch','','水手长物料间舱口','',[255,238,240,402]],
  ['Mushroom ventilator','','菌形通风筒','',[120,109,105,38]],
  ['Air pipe head','','空气管头','艏尖舱等液舱的透气管出口，带自闭浮球。',[270,307,285,402]],
  ['Sounding pipe','','测深管','',[390,335,376,402]],
  ['Foremast','','前桅','装前桅灯、锚灯和号钟。',[591,220,572,222]],
  ['Anchor shackle / Anchor ring','','锚卸扣（锚环）','连接锚杆与锚链的 D 形卸扣。',[180,478,222,470]],
  ['Shank','','锚杆（锚干）','',[177,545,225,545]],
  ['Fluke','','锚爪','抓入海底产生抓力的部分；无杆锚两爪可绕锚冠转动约 40°。',[124,565,84,548]],
  ['Bill / Pea','','锚爪尖','',[114,524,78,505]],
  ['Crown / Anchor head','','锚冠（锚头）','',[150,628,95,645]],
  ['Tripping palm','','助抓突角','拖锚时先触底，迫使锚爪向下翻转入土。',[217,624,250,645]],
  ['Swivel','','转环','防止锚链扭绞。',[414,546,414,505]],
  ['Enlarged link / End link','','加大链环 / 末端链环','过渡到卸扣的加大环，末端环无档。',[466,545,466,505]],
  ['Common link / Stud link','','普通链环（有档链环）','',[510,548,520,505]],
  ['Stud','','横档','链环中间的撑档，防止链环变形和绞缠。',[570,560,574,505]],
  ['Kenter shackle / Joining shackle','','肯特卸扣（连接链环）','可拆的连接链环，把各节锚链连起来。',[690,547,690,505]],
  ['Shackle (shot) of cable','','一节锚链','长度单位，1 节 = 27.5 m（15 拓）；抛锚时报“几节下水 / 几节甲板”。',[855,618]],
  ['Stockless anchor','','无杆锚','商船通用的锚型，如霍尔锚（Hall）、斯贝克锚（Spek）。',null],
  ['High holding power anchor','HHP','大抓力锚','抓力不低于同重量普通无杆锚的 2 倍，如 AC-14，锚重可减轻 25%。',null],
  ['Anchor lashing','','锚的绑扎（止链钢丝）','航行中用钢丝和松紧螺旋扣把锚链绑牢，防止锚意外落下。',null],
  ['Equipment number','EN','舾装数','按排水量和受风面积算出的数值，据此查表确定锚重、锚链长度和直径、系泊缆数量。',null],
  ['Let go anchor / Heave up anchor','','抛锚 / 起锚','相关口令：walk back（用锚机送链）、hold on（刹住）、anchor aweigh（锚离底）。',null]
 ]});
