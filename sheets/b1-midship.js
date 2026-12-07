SV.part('b','船体结构','Hull structure');
SV.sheet({id:'midship',title:'散货船船中横剖面',en:'Midship section – bulk carrier',note:'示意',viewBox:'0 0 640 500',minWidth:470,side:true,
 intro:'单舷侧散货船典型横剖面：顶边舱、底边舱和双层底围成货舱。',
 svg:`<defs><clipPath id="h2"><path d="M100 150L100 390Q100 430 140 430L500 430Q540 430 540 390L540 150Z"/></clipPath>
</defs>
<rect class="sea" x="0" y="234" width="640" height="212"/>
<path class="hf" d="M100 150L100 390Q100 430 140 430L500 430Q540 430 540 390L540 150Z"/>
<rect class="rf" clip-path="url(#h2)" x="0" y="234" width="640" height="210"/>
<path class="o" style="stroke-width:1.5" d="M100 215L200 150M540 215L440 150M100 330L185 390M540 330L455 390M185 390H455"/>
<path class="t" d="M320 390V430"/><path class="t d" d="M250 390V430M390 390V430"/>
<path class="k3" d="M152 430v-7M152 390v7M176 430v-7M176 390v7M200 430v-7M200 390v7M224 430v-7M224 390v7M248 430v-7M248 390v7M272 430v-7M272 390v7M296 430v-7M296 390v7M344 430v-7M344 390v7M368 430v-7M368 390v7M392 430v-7M392 390v7M416 430v-7M416 390v7M440 430v-7M440 390v7M464 430v-7M464 390v7M488 430v-7M488 390v7M100 160h7M540 160h-7M100 180h7M540 180h-7M100 200h7M540 200h-7"/>
<path class="k3" d="M107 222V322M533 222V322"/>
<path class="o" d="M100 150L100 390Q100 430 140 430L500 430Q540 430 540 390L540 150M100 150H210M430 150H540M210 150V118M430 150V118"/>
<path class="sf" d="M198 120V112L320 104L442 112V120Z"/>
<path class="k5" style="stroke-width:6" d="M288 431H352M100 150V180M540 150V180"/>
<path class="k3" d="M112 418L98 432M528 418L542 432"/>
<path class="wl" d="M50 234H628"/>
<path class="dim" d="M50 430H628"/>
<path class="dim dd" d="M320 96V470"/>
<text x="328" y="92">CL</text>
<text x="320" y="304" text-anchor="middle">CARGO HOLD</text>
<path class="dim d" d="M100 150V52M540 150V52M540 150H625"/>
<path class="dim" marker-start="url(#mA)" marker-end="url(#mA)" d="M100 60H540"/>
<path class="dim" marker-start="url(#mA)" marker-end="url(#mA)" d="M585 150V430"/>
<path class="dim" marker-start="url(#mA)" marker-end="url(#mA)" d="M615 150V234"/>
<path class="dim" marker-start="url(#mA)" marker-end="url(#mA)" d="M615 234V430"/>`,
 terms:[
  ["Keel","","龙骨","沿船底中线纵向贯通的主要构件；剖面上为平板龙骨（flat plate keel）。",[300,431,290,478]],
  ["Main deck / Upper deck","","主甲板 / 上甲板","贯通全船的最上层连续甲板，型深 D 量到这里。",[150,150,45,128]],
  ["Cargo hold","","货舱","装货的舱室，从船首往后编号 No.1、No.2……",[392,300]],
  ["Double bottom","DB","双层底","船底板与内底板之间的空间，分隔成压载舱、燃油舱等。",[215,410]],
  ["Inner bottom / Tank top","","内底板 / 舱底板","双层底的顶板，也就是货舱的底。",[250,390,250,368]],
  ["Topside tank","TST","顶边舱","货舱上角的斜边压载舱，散货船特有。",[133,172]],
  ["Hopper tank","","底边舱","货舱下角的斜边舱，让散货自动滑向舱中。",[126,372]],
  ["Side shell","","舷侧外板","船体两舷的外板。",[100,285,45,285]],
  ["Sheer strake","","舷顶列板","舷侧最上一列外板，与甲板边板相接，受力最大。",[100,165,45,168]],
  ["Bottom plating","","船底板","船底的外板。",[470,430,470,478]],
  ["Frame","FR","肋骨","横向加强构件；图纸上用肋位号 FR.0、FR.100 标示位置。",[107,262,140,262]],
  ["Floor","","肋板","双层底内的横向竖板。",[420,410]],
  ["Centre girder","","中桁材","双层底内沿中线的纵向竖板；两侧的叫旁桁材（side girder）。",[320,414,350,478]],
  ["Longitudinal","LONG.","纵骨","沿船长方向布置的加强骨材（纵骨架式结构）。",[410,425,410,478]],
  ["Bilge","","舭部","船底与舷侧之间的圆弧过渡段；也指舱底积水处。",[112,417,45,398]],
  ["Bilge keel","","舭龙骨","装在舭部外侧的纵向长条板，用来减摇。",[99,431,45,445]],
  ["Hatch coaming","","舱口围板","舱口四周竖起的围板，舱口盖坐在上面。",[210,135,175,95]],
  ["Breadth (moulded) / Beam","B","型宽","船体最宽处两舷外板内表面之间的距离；口语多说 beam。",[320,60],"B"],
  ["Depth (moulded)","D","型深","船中处，从基线量到主甲板舷边的垂直距离。",[585,290],"D"],
  ["Draft / Draught","T / d","吃水","从基线（龙骨）到水线的垂直距离。",[615,332],"T"],
  ["Freeboard","F / FB","干舷","水线到主甲板舷边的垂直距离，约等于 D − T。",[615,192],"F"],
  ["Waterline","WL / DWL","水线","船体与水面的交线；DWL 指设计水线。",[62,234],"WL"],
  ["Hatch cover","","舱口盖","封闭货舱口的钢盖，须风雨密。",[262,112,250,82]]
]});
