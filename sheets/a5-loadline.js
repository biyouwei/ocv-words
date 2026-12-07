SV.sheet({id:'loadline',title:'载重线标志与吃水标志',en:'Load line mark & draft marks',note:'右舷视图 · 间距示意',viewBox:'0 90 640 700',minWidth:440,side:true,
 intro:'载重线标志勘划在船中两舷（图为右舷，船首在右）。各线上缘是该区域、季节允许的最高水线；标志尺寸按《国际载重线公约》规定，图中各线垂向间距为示意。',
 svg:`<rect class="hf" x="20" y="150" width="600" height="340"/>
<path class="o" d="M20 150H620"/><path class="t" d="M20 490H620M20 150V490M620 150V490"/>
<rect class="ink" x="115" y="150" width="150" height="12.5"/>
<circle cx="190" cy="380" r="68.75" style="fill:none;stroke:var(--ink);stroke-width:12.5"/>
<rect class="ink" x="77.5" y="380" width="225" height="12.5"/>
<text class="lbl" x="88" y="370" text-anchor="middle" style="font-size:40px">C</text><text class="lbl" x="292" y="370" text-anchor="middle" style="font-size:40px">S</text>
<rect class="ink" x="453.75" y="272" width="12.5" height="200.5"/>
<rect class="ink" x="339" y="272" width="115" height="12.5"/><rect class="ink" x="339" y="322" width="115" height="12.5"/>
<rect class="ink" x="466" y="330" width="115" height="12.5"/><rect class="ink" x="466" y="380" width="115" height="12.5"/><rect class="ink" x="466" y="425" width="115" height="12.5"/><rect class="ink" x="466" y="460" width="115" height="12.5"/>
<path class="dim d" d="M115 150H36M77 380H36M302.5 380H453"/>
<path class="dim" marker-start="url(#mA)" marker-end="url(#mA)" d="M45 150V380"/>
<path class="dim" marker-start="url(#mA)" marker-end="url(#mA)" d="M396 322V380"/>
<text class="lbl" x="320" y="520" text-anchor="middle">LOAD LINE MARK (STARBOARD SIDE)</text><text x="600" y="520" text-anchor="end">FWD →</text>
<!-- draft marks -->
<rect class="hf" x="20" y="545" width="290" height="225"/><path class="t" d="M20 545H310V770H20Z"/>
<rect class="sea" x="20" y="662" width="290" height="108" style="opacity:.8"/>
<text class="lbl" style="font-size:30px" x="150" y="760">6</text><text class="lbl" style="font-size:30px" x="150" y="716">8</text><text class="lbl" style="font-size:30px" x="150" y="672">10M</text><text class="lbl" style="font-size:30px" x="150" y="628">2</text><text class="lbl" style="font-size:30px" x="150" y="584">4</text>
<path class="wl" d="M20 662H310"/>
<path class="dim d" d="M150 672H98M150 650H98M150 628H98"/>
<path class="dim" marker-start="url(#mA)" marker-end="url(#mA)" d="M106 650V672"/>
<path class="dim" marker-start="url(#mA)" marker-end="url(#mA)" d="M106 628V650"/>
<text class="lbl" x="165" y="786" text-anchor="middle">DRAFT MARKS (METRIC)</text>
<!-- positions -->
<rect class="sea" x="335" y="660" width="290" height="40"/>
<path class="hf o" d="M345 625L350 680Q352 690 365 690H585Q600 690 606 670L615 625Z"/><rect class="sf" x="355" y="598" width="42" height="27"/>
<path class="wl" d="M335 660H625"/>
<path class="k3 d" style="stroke-dasharray:3 3" d="M365 648V684M480 648V684M595 648V684"/>
<circle class="sf" cx="497" cy="660" r="6"/>
<text class="lbl" x="480" y="786" text-anchor="middle">LOCATION OF MARKS</text>`,
 terms:[
  ['Deck line','','甲板线','长 300 mm、宽 25 mm 的水平线，上缘与干舷甲板上表面向外延伸和船壳外表面的交线对齐。',[262,156,315,122]],
  ['Load line disc / Plimsoll disc','','载重线圈（普林索尔圈）','外径 300 mm、线宽 25 mm 的圆环，圆心位于船中。',[240,331,262,285]],
  ['Load line mark / Plimsoll mark','','载重线标志','圆环加一条长 450 mm 的水平线，水平线上缘通过圆心，对应夏季载重线。',[90,392,60,430]],
  ['Assigning authority letters','','勘定机构字母','圆环两侧的字母表示勘定载重线的船级社，如 CS（中国船级社）、LR、AB、NK、NV、BV。',[88,345,70,315]],
  ['Summer freeboard','','夏季干舷','甲板线上缘到载重线圈圆心（夏季载重线上缘）的垂直距离。',[45,265]],
  ['Load lines (grid)','','各载重线','在圆心前方 540 mm 处的一条竖线两侧，各线长 230 mm、宽 25 mm；海水线朝船首，淡水线朝船尾。',[460,272,460,235]],
  ['Tropical Fresh Water load line','TF','热带淡水载重线','在热带区域的淡水中允许的最高水线。',[320,278],'TF'],
  ['Fresh Water load line','F','夏季淡水载重线','在淡水中装载时的水线，比 S 高出一个淡水宽限量。',[320,328],'F'],
  ['Tropical load line','T','热带载重线','比 S 高 1/48 夏季吃水。',[600,336],'T'],
  ['Summer load line','S','夏季载重线','与圆环水平线同高，是确定其他各线的基准。',[600,386],'S'],
  ['Winter load line','W','冬季载重线','比 S 低 1/48 夏季吃水。',[600,431],'W'],
  ['Winter North Atlantic load line','WNA','北大西洋冬季载重线','比 W 低 50 mm，只对船长不超过 100 m 的船勘划。',[606,466],'WNA'],
  ['Fresh water allowance','FWA','淡水宽限量','船从海水进入淡水时平均吃水的增加量，FWA = Δ / (40·TPC)，单位 cm。',[396,351,425,355]],
  ['Draft marks / Draught marks','','吃水标志（水尺）','勘划在艏、艉和船中两舷，供读取实际吃水。',[172,616,250,596]],
  ['Metric draft numerals','','公制水尺数字','数字高 10 cm、间隔 10 cm，数字下缘即所标吃水：10M 下缘为 10.00 m，其上的 2 下缘为 10.20 m。',[106,661,60,640]],
  ['Draft reading','','吃水读数','水面相对数字的位置给出吃水；图示水线在 10M 字高的一半处，读数约 10.05 m。',[280,662]],
  ['Forward draft marks','','艏水尺','在艏垂线附近。',[595,684,595,740]],
  ['Midship draft marks','','船中水尺','与载重线标志相邻，用来判断中拱或中垂。',[480,684,480,740]],
  ['Aft draft marks','','艉水尺','在艉垂线附近。',[365,684,365,740]],
  ['Imperial draft marks','','英制水尺','用罗马数字或阿拉伯数字，字高 6 in、间隔 6 in，以英尺标注。',null],
  ['Draft survey','','水尺检量（水尺计重）','通过装卸前后六面吃水读数计算货物重量，散货常用。',null],
  ['Dock water allowance','DWA','港水宽限量（半淡水宽限量）','港水密度介于海水与淡水之间时按比例折算：DWA = FWA × (1025 − ρ) / 25。',null],
  ['Assigned freeboard','','勘定干舷（核定干舷）','主管机关或船级社按公约核定的最小干舷。',null],
  ['Load line zones and seasonal areas','','载重线区带和季节区域','公约把海域划分为夏季、热带、冬季区带及季节性区域，决定适用哪条载重线。',null],
  ['Timber load lines','LS / LW / LT / LWNA / LF / LTF','木材载重线','运木船甲板装木材时使用的另一组载重线，标在圆环后方，字母前加 L（lumber）。',null],
  ['International Load Line Certificate','ILLC','国际载重线证书','证明船舶已按公约勘划载重线的法定证书，有效期不超过 5 年。',null],
  ['International Convention on Load Lines, 1966','ICLL / LL 66','1966 年国际载重线公约','规定干舷计算和载重线标志的国际公约，常与其 1988 年议定书合称。',null],
  ['Type A / Type B ship','','A 型船 / B 型船','公约按货物性质把船分为两类计算干舷：A 型为专运散装液货的船，其余为 B 型。',null]
]});
