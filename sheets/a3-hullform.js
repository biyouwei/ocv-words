SV.sheet({id:'hullform',title:'船体形状与型线',en:'Hull form & lines',note:'型线示意，尺度夸大',viewBox:'0 160 1280 400',minWidth:900,
 intro:'左为侧面（纵剖线图 sheer plan），右为横剖线图（body plan）：右半画前体各站，左半画后体各站。舷弧、梁拱、底升等量值都画得比实船夸张。',
 svg:`<defs><clipPath id="hullform-c"><path d="M90 228Q450 285 800 222L745 395Q742 400 728 400H210Q170 400 160 370L150 345L96 318Z"/></clipPath></defs>
<path class="hf" d="M90 228Q450 285 800 222L745 395Q742 400 728 400H210Q170 400 160 370L150 345L96 318Z"/>
<rect class="rf" clip-path="url(#hullform-c)" x="60" y="330" width="780" height="80"/>
<path class="dim" d="M130 215V410M193.6 215V410M257.2 215V410M320.8 215V410M384.4 215V410M448 215V410M511.6 215V410M575.2 215V410M638.8 215V410M702.4 215V410M766 215V410"/>
<path class="dim" d="M62 295H835M62 365H835M62 400H835"/>
<path class="wl" d="M62 330H835"/>
<path class="dim d" d="M62 255H835M90 228H62M800 222H832"/>
<path class="sb" style="stroke-width:1.3;stroke-dasharray:7 4" d="M150 262Q165 375 290 386H640Q730 384 772 250"/>
<path class="o" d="M90 228Q450 285 800 222L745 395Q742 400 728 400H210Q170 400 160 370L150 345L96 318Z"/>
<rect class="sf" x="122" y="346" width="18" height="52"/><ellipse class="sf" cx="147" cy="372" rx="3" ry="16"/>
<path class="dim" marker-start="url(#mA)" marker-end="url(#mA)" d="M70 228V255"/>
<path class="dim" marker-start="url(#mA)" marker-end="url(#mA)" d="M825 222V255"/>
<path class="t" d="M766 285A45 45 0 0 1 779.6 287.1"/>
<g text-anchor="middle"><text x="130" y="428">0</text><text x="193.6" y="428">1</text><text x="257.2" y="428">2</text><text x="320.8" y="428">3</text><text x="384.4" y="428">4</text><text x="448" y="428">5</text><text x="511.6" y="428">6</text><text x="575.2" y="428">7</text><text x="638.8" y="428">8</text><text x="702.4" y="428">9</text><text x="766" y="428">10</text></g>
<path class="dim d" d="M130 432V512M300 400V478M600 400V478M448 432V512M766 432V512"/>
<path class="dim" marker-start="url(#mA)" marker-end="url(#mA)" d="M130 470H300"/>
<path class="dim" marker-start="url(#mA)" marker-end="url(#mA)" d="M300 470H600"/>
<path class="dim" marker-start="url(#mA)" marker-end="url(#mA)" d="M600 470H766"/>
<path class="dim" marker-start="url(#mA)" marker-end="url(#mA)" d="M130 505H448"/>
<path class="dim" marker-start="url(#mA)" marker-end="url(#mA)" d="M448 505H766"/>
<text class="lbl" x="448" y="545" text-anchor="middle">PROFILE (SHEER PLAN)</text>
<!-- body plan -->
<path class="hf" d="M934 262L920 300V352Q920 377 945 380L1055 400H1085L1195 380Q1220 377 1220 352V300L1206 262Q1070 238 934 262Z"/>
<path class="dim" d="M970 225V410M1020 225V410M1120 225V410M1170 225V410M908 295H1232M908 365H1232M908 400H1244"/>
<path class="wl" d="M908 330H1232"/>
<path class="dim dd" d="M1070 228V415"/>
<path class="dim d" d="M934 262H1206M920 300V248M1220 300V177M1070 228V177M1195 380L1236 372.5"/>
<path class="t" d="M1070 350Q1040 338 1000 332Q948 322 938 250M1068 400Q1060 372 1015 362Q950 348 930 270"/>
<path class="t" d="M1085 400Q1150 396 1172 350Q1188 300 1212 240M1072 400Q1080 345 1105 310Q1135 275 1178 255L1196 226"/>
<path class="o" d="M934 262L920 300V352Q920 377 945 380L1055 400H1085L1195 380Q1220 377 1220 352V300L1206 262M934 262Q1070 238 1206 262"/>
<path class="dim" marker-start="url(#mA)" marker-end="url(#mA)" d="M1070 185H1220"/>
<path class="dim" marker-start="url(#mA)" marker-end="url(#mA)" d="M1234 373V400"/>
<text class="lbl" x="995" y="440" text-anchor="middle">AFT</text><text class="lbl" x="1165" y="440" text-anchor="middle">FWD</text>
<text class="lbl" x="1070" y="545" text-anchor="middle">BODY PLAN</text>`,
 terms:[
  ['Sheer','','舷弧','甲板边线沿船长方向的上翘，首尾高、船中低；首舷弧（sheer forward）通常大于尾舷弧（sheer aft）。',[[850,240],[40,242]]],
  ['Deck line at side','','甲板边线','甲板型表面与舷侧型表面的交线，舷弧就是这条线的形状。',[640,244,640,195]],
  ['Camber / Round of beam','','梁拱','甲板横向中间高、两舷低的拱度，便于排水；常取船宽的 1/50。',[1066,251,1010,215]],
  ['Rise of floor / Deadrise','','舭部升高（底升）','船底自龙骨向两舷的升高量，在半宽处量取。',[1234,388,1255,430]],
  ['Bilge radius','','舭部半径','船底与舷侧之间圆弧过渡段的半径。',[1213,371,1255,335]],
  ['Tumblehome','','内倾','舷侧上部向船中线内收的量。',[926,281,892,240]],
  ['Flare','','外飘','舷侧向上向外张开，多见于船首，可减少甲板上浪。',[1198,275,1255,275]],
  ['Knuckle','','折角线','型表面上曲率突变形成的折线。',[1178,255,1135,222]],
  ['Rake of stem','','艏柱倾斜','艏柱相对艏垂线向前的倾斜。',[773,285,850,300]],
  ['Stern overhang / Counter','','艉悬伸部（艉突出体）','艉垂线之后伸出的船体部分。',[112,326,45,365]],
  ['Cut-up','','艉部龙骨上翘（切斜）处','龙骨线在艉部离开基线向上翘起的位置。',[178,393,225,446]],
  ['Parallel middle body','PMB','平行中体','船中部横剖面形状不变的一段，肥大型船较长。',[450,470]],
  ['Entrance','','进流段','平行中体之前、向船首逐渐收瘦的一段。',[683,470]],
  ['Run','','去流段','平行中体之后、向船尾逐渐收瘦的一段。',[215,470]],
  ['Afterbody','','后体','船中以后的船体部分。',[289,505]],
  ['Forebody','','前体','船中以前的船体部分。',[607,505]],
  ['Station / Ordinate','STA','站（站线）','把垂线间长等分（常分 10 或 20 站）得到的横向位置，0 站在艉垂线。',[575.2,215,575,190]],
  ['Midship section','⊗','中横剖面（中站面）','垂线间长中点处的横剖面，此图为第 5 站。',[448,215,448,190]],
  ['Aft perpendicular','AP','艉垂线','0 站。',[130,195],'AP'],
  ['Forward perpendicular','FP','艏垂线','10 站，过艏柱与设计水线的交点。',[766,195],'FP'],
  ['Waterline (lines plan)','WL','水线','平行于基面的水平面与船体型表面的交线，按高度编号（如 2 WL、4 WL）。',[[40,295],[892,295]]],
  ['Design waterline','DWL','设计水线','设计吃水处的水线。',[40,330],'DWL'],
  ['Baseline','BL','基线','通过龙骨板上缘的水平基准线。',[40,400],'BL'],
  ['Buttock line','BTK','纵剖线','平行于中线面的纵向竖直面与型表面的交线；在横剖线图上是竖直线。',[[292,386,300,355],[1120,410,1120,432]]],
  ['Centreline','CL / ℄','中线','中线面在各视图上的投影。',[1070,215],'CL'],
  ['Half-breadth','','半宽','型表面上一点到中线面的水平距离。',[1145,185]],
  ['Moulded line','','型线','船体型表面的轮廓线，即外板内表面（骨架外缘）。',[920,335,895,335]],
  ['Section line','','横剖线','各站横剖面与型表面的交线，横剖线图由它们叠画而成。',[1000,332,980,312]],
  ['Flat of bottom','','平底（船底平坦部分）','船底在基面上的平坦区域，进坞摆墩要用到它的范围。',[543,401,543,446]],
  ['Flat of side','','平舷（舷侧平直部分）','舷侧竖直平面的区域，靠泊和拖船顶推的部位。',[400,312]],
  ['Lines plan','','型线图','由横剖线图、纵剖线图、半宽水线图三个视图组成，表达船体型表面形状。',null],
  ['Body plan','','横剖线图','各站横剖线的叠合图。',null],
  ['Sheer plan / Profile','','纵剖线图（侧面图）','显示甲板边线、龙骨线、艏艉轮廓和各纵剖线。',null],
  ['Half-breadth plan','','半宽水线图','各水线的俯视半边图。',null],
  ['Table of offsets','','型值表','各站在各水线、纵剖线处的半宽和高度数值表。',null],
  ['Fairing','','型线光顺','使三个视图中的曲线光滑且互相吻合的过程。',null],
  ['Block coefficient','Cb','方形系数','排水体积与 L×B×T 之比，表示船体肥瘦；散货船约 0.80–0.87，集装箱船约 0.60–0.70。',null],
  ['Prismatic coefficient','Cp','棱形系数','排水体积与“中横剖面面积 × 船长”之比，反映排水量沿船长的分布。',null],
  ['Midship section coefficient','Cm','中横剖面系数','中横剖面浸水面积与 B×T 之比。',null],
  ['Waterplane coefficient','Cw / Cwp','水线面系数','水线面面积与 L×B 之比。',null],
  ['Length–breadth ratio','L/B','长宽比','影响阻力和操纵性。',null],
  ['Breadth–draught ratio','B/T','宽度吃水比','影响稳性和阻力。',null],
  ['Wetted surface','S / WSA','湿表面积','水线以下船体表面积，决定摩擦阻力和涂装面积。',null],
  ['Appendages','','附体','型表面以外的突出物，如舵、舭龙骨、轴支架、侧推隧道。',null],
  ['Moulded dimensions','MLD','型尺度','量到外板内表面（型表面）的尺度，如型宽、型深。',null],
  ['Extreme dimensions','EXT','最大尺度','包括外板厚度和固定突出物在内的尺度，如最大宽度（extreme breadth）。',null]
]});
