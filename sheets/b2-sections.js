{
// ---------- double-hull tanker ----------
const dy=x=>{const t=(x-100)/480;return +(150-40*t*(1-t)).toFixed(1);};
let tk='';
for(let x=140;x<=540;x+=20){if([200,260,340,420,480].includes(x))continue;tk+=`M${x} 470v-7`;if(x>=180&&x<=500)tk+=`M${x} 430v7`;}
for(let y=170;y<=400;y+=20){if(y===220||y===320)continue;tk+=`M100 ${y}h7M580 ${y}h-7`;if(y<=380)tk+=`M140 ${y}h-7M540 ${y}h7`;}
for(let x=160;x<=520;x+=20){if([260,340,420].includes(x))continue;tk+=`M${x} ${dy(x)}v7`;}
SV.sheet({id:'tankersec',title:'双壳油船横剖面',en:'Midship section – double-hull tanker',note:'示意',viewBox:'0 0 680 550',minWidth:480,side:true,
 intro:'两道纵舱壁把货油舱分成中舱和左右边舱；双层底和双舷侧围成 L 形压载舱。灰色为强框架（横向环）。',
 svg:`<rect class="sea" x="0" y="250" width="680" height="240"/>
<path class="hf" d="M100 150Q340 130 580 150L580 440Q580 470 550 470L130 470Q100 470 100 440Z"/>
<path class="bf" fill-rule="evenodd" d="M100 150Q340 130 580 150L580 440Q580 470 550 470L130 470Q100 470 100 440ZM140 146.9L140 395L175 430L505 430L540 395L540 146.9Q340 133.06 140 146.9Z"/>
<path class="gf" d="M140 146.9L260 141.1V430H215L238 405V190Q238 172 222 172H170Q142 172 140 200Z"/>
<path class="gf" d="M260 141.1L340 140L420 141.1V430H385L398 405V190Q398 170 380 170H300Q282 170 282 190V405L295 430H260Z"/>
<path class="gf" d="M540 146.9L420 141.1V430H465L442 405V190Q442 172 458 172H510Q538 172 540 200Z"/>
<rect class="gf" x="282" y="284" width="116" height="12"/>
<path class="t" d="M140 200Q142 172 170 172H222Q238 172 238 190V405L215 430M295 430L282 405V190Q282 170 300 170H380Q398 170 398 190V405L385 430M540 200Q538 172 510 172H458Q442 172 442 190V405L465 430M282 284H398M282 296H398"/>
<path class="t" style="stroke-width:2" d="${tk}"/>
<path class="o" style="stroke-width:1.5" d="M340 430V470M260 430V470M420 430V470M200 430V470M480 430V470M100 220H140M100 320H140M540 220H580M540 320H580"/>
<path class="t" d="M110 270a10 16 0 1 0 20 0a10 16 0 1 0 -20 0M110 358a10 14 0 1 0 20 0a10 14 0 1 0 -20 0M550 270a10 16 0 1 0 20 0a10 16 0 1 0 -20 0M550 358a10 14 0 1 0 20 0a10 14 0 1 0 -20 0M218 450a12 8 0 1 0 24 0a12 8 0 1 0 -24 0M288 450a12 8 0 1 0 24 0a12 8 0 1 0 -24 0M368 450a12 8 0 1 0 24 0a12 8 0 1 0 -24 0M438 450a12 8 0 1 0 24 0a12 8 0 1 0 -24 0"/>
<path class="o" d="M100 150Q340 130 580 150L580 440Q580 470 550 470L130 470Q100 470 100 440ZM140 146.9V395L175 430H505L540 395V146.9M260 141.1V430M420 141.1V430"/>
<path class="k5" d="M100 150V180M580 150V180M100 150L140 147M580 150L540 147M310 470H370"/>
<path class="k3" d="M109 461L96 475M571 461L584 475"/>
<path class="t" d="M300 139.5H380M330 112V140M350 112V140M328 112V97H352V112"/>
<path class="k3" d="M324 112H356"/>
<circle class="sf" cx="306" cy="133" r="5"/><circle class="sf" cx="318" cy="133" r="5"/><circle class="sf" cx="362" cy="133" r="5"/><circle class="sf" cx="374" cy="133" r="5"/>
<path class="wl" d="M72 250H612"/>
<path class="dim dd" d="M340 72V94M340 476V504"/>
<text x="346" y="502">CL</text>
<text x="190" y="296" text-anchor="middle">WING</text><text x="190" y="312" text-anchor="middle">CARGO TANK</text>
<text x="490" y="296" text-anchor="middle">WING</text><text x="490" y="312" text-anchor="middle">CARGO TANK</text>
<text x="340" y="328" text-anchor="middle">CENTRE</text><text x="340" y="344" text-anchor="middle">CARGO TANK</text>
<path class="dim" marker-start="url(#mA)" marker-end="url(#mA)" d="M100 190H140"/>
<path class="dim d" d="M582 430H608M582 470H608"/>
<path class="dim" marker-start="url(#mA)" marker-end="url(#mA)" d="M600 430V470"/>`,
 terms:[
  ['Deck plating','','甲板板','上甲板（强力甲板）的板，参与总纵强度。',[165,146,130,60]],
  ['Deck longitudinal','','甲板纵骨','甲板下沿船长方向的骨材。',[200,155,185,60]],
  ['Camber','','梁拱','甲板中线高于舷边的拱度，便于排水。',[262,141,240,60]],
  ['Cargo piping','','货油管系','甲板上纵向敷设的货油管、扫舱管、惰气管等，通向集管（manifold）。',[306,128,296,60]],
  ['Catwalk / Fore-and-aft gangway','','步桥 / 纵向通道','架在甲板管系上方、连接艏艉的人行通道。',[346,97,352,60]],
  ['Deck transverse','','甲板强横梁','甲板下的强横向构件，是横向环的上边。',[480,172,470,60]],
  ['Stringer plate','','甲板边板','甲板最外侧与舷顶列板相接的一列板。',[118,149,45,115]],
  ['Sheer strake','','舷顶列板','舷侧最上一列外板，常用高强度钢或加厚。',[100,166,45,150]],
  ['Double side width','w','双舷侧宽度','MARPOL 对大型油船要求不小于 2.0 m。',[120,190,45,188],'w'],
  ['Side shell','','舷侧外板','外壳的舷侧部分。',[100,236,45,228]],
  ['Side longitudinal','','舷侧纵骨','外板和内壳上的纵向骨材。',[107,280,45,272]],
  ['Horizontal stringer','','水平桁','双舷侧内的水平平台板，兼作检验通道。',[120,320,45,312]],
  ['Wing ballast tank','WBT / SWBT','边压载舱','双舷侧内的压载舱，常与双层底连通成 L 形舱。',[124,340,45,356]],
  ['Inner hull / Inner side','','内壳 / 内舷板','货油舱的侧边界，即内层纵壁（inner hull longitudinal bulkhead）。',[140,385,45,398]],
  ['Bilge','','舭部','船底与舷侧的圆弧过渡，圆弧处的外板叫舭列板（bilge strake）。',[109,461,45,440]],
  ['Bilge keel','','舭龙骨','舭部外侧的减摇长条板。',[97,474,45,488]],
  ['Wing cargo tank','COT (P/S)','边货油舱','纵舱壁与内壳之间的货油舱，如 No.3 COT (P)。',[190,340]],
  ['Centre cargo tank','COT (C)','中货油舱','两道纵舱壁之间的货油舱。',[340,372]],
  ['Longitudinal bulkhead','L. BHD','纵舱壁','沿船长方向的油密舱壁，把货油区分成中舱和边舱。',[420,215,470,215]],
  ['Vertical web','','垂直桁 / 强肋骨','纵舱壁上的垂向强构件，是横向环的立边。',[409,240,368,240]],
  ['Cross tie','','横撑','横向环内连接两侧垂直桁的水平撑杆，可设在中舱或边舱。',[310,284,310,260]],
  ['Web frame / Transverse web','','强框架 / 横向强肋板','双舷侧内每隔数档设置的横向强板，开有人孔和减轻孔。',[565,200,640,185]],
  ['Access opening / Lightening hole','','通道开孔 / 减轻孔','强构件上供人员通行或减重的开孔。',[562,268,640,290]],
  ['Hopper plate / Hopper tank','','底边斜板 / 底边舱','内底与内壳之间的斜板；斜板折角（hopper knuckle）是疲劳重点部位。',[524,412,640,400]],
  ['Double bottom height','h','双层底高度','MARPOL 对大型油船要求不小于 2.0 m（或 B/15）。',[600,450,640,450],'h'],
  ['Bottom / Inner bottom longitudinal','','船底纵骨 / 内底纵骨','双层底上下两层板上的纵骨。',[160,464,144,527]],
  ['Side girder','','旁桁材','双层底内纵向竖板，位于纵舱壁下方及其间。',[200,452,200,527]],
  ['Floor','','肋板','双层底内的横向竖板，与舷侧强框架对齐。',[285,462,256,527]],
  ['Centre girder','','中桁材','双层底内中线处的纵向竖板。',[338,455,312,527]],
  ['Keel plate','','平板龙骨','船底中线处加厚的一列板。',[355,471,368,527]],
  ['Double bottom ballast tank','DBT','双层底压载舱','船底板与内底板之间的压载舱。',[465,456,424,527]],
  ['Inner bottom plating','','内底板','货油舱的底，也叫 tank top。',[480,431,480,527]],
  ['Bottom plating','','船底板','船底外板。',[520,471,536,527]],
  ['Transverse bulkhead','T. BHD','横舱壁','分隔前后货油舱的油密舱壁，平面式或槽形。',null],
  ['Swash bulkhead','','制荡舱壁','带大开孔的非水密舱壁，用于减小液体晃荡（sloshing）。',null],
  ['Slop tank','','污油水舱','收集洗舱水和含油污水的舱，位于货油区最后。',null],
  ['Pump room','P/R','泵舱','布置货油泵、压载泵的舱室，在货油区与机舱之间。',null],
  ['Cofferdam','C/D','隔离空舱','分隔油舱与其他处所的狭窄空舱。',null],
  ['Transverse ring','','横向环 / 强框架环','由甲板强横梁、垂直桁、肋板等在同一横剖面内组成的强框架。',null],
  ['Primary supporting member','PSM','主要支撑构件','桁材、强横梁、强肋骨、肋板等强构件的统称。',null],
  ['Permanent means of access','PMA','永久检验通道','SOLAS 要求在舱内设置的固定平台、梯子等检验通道。',null],
  ['Common Structural Rules','CSR / CSR-H','共同结构规范','IACS 对散货船和油船统一的结构规范。',null]
 ]});

// ---------- container ship ----------
let ct='',dk='',cg='',tw='',tk2='',rn='',tn='',lb='';
for(let i=0;i<10;i++)for(let j=0;j<6;j++)ct+=`<rect class="t ${(i+j)%2?'hf':'gf'}" x="${150+40*i}" y="${524-38*(j+1)}" width="40" height="38"/>`;
for(let i=0;i<=10;i++)cg+=`M${150+40*i} 284V524`;
for(let i=0;i<12;i++)for(let j=0;j<5;j++)dk+=`<rect class="sf" x="${110+40*i}" y="${268-38*(j+1)}" width="40" height="38"/>`;
for(const x of [150,190,230])for(const y of [230,192,154,116])tw+=`<rect class="ink" x="${x-3}" y="${y-2.5}" width="6" height="5"/>`;
for(let x=130;x<=570;x+=20){if([190,270,330,350,370,430,510].includes(x))continue;tk2+=`M${x} 560v-7`;if(x>=150&&x<=550)tk2+=`M${x} 524v7`;}
for(let y=360;y<=500;y+=20){if(y===400||y===460)continue;tk2+=`M100 ${y}h7M600 ${y}h-7M136 ${y}h-7M564 ${y}h7`;}
['12','10','08','06','04','02','01','03','05','07','09','11'].forEach((s,i)=>{rn+=`<text x="${130+40*i}" y="70" text-anchor="middle">${s}</text>`;});
['82','84','86','88','90'].forEach((s,j)=>{tn+=`<text x="606" y="${268-38*j-14.5}">${s}</text>`;});
for(let i=0;i<=12;i+=2)lb+=`M${110+40*i} 268V216`;
SV.sheet({id:'contsec',title:'集装箱船横剖面',en:'Midship section – container ship',note:'示意',viewBox:'0 0 700 640',minWidth:490,side:true,
 intro:'大开口船型：甲板只剩两舷窄条，靠抗扭箱和厚舱口围板承受总纵弯曲与扭转。箱位按 Bay-Row-Tier 编号。',
 svg:`<rect class="sea" x="0" y="400" width="700" height="182"/>
<path class="hf" d="M100 300L100 530Q100 560 130 560L570 560Q600 560 600 530L600 300Z"/>
<path class="bf" fill-rule="evenodd" d="M100 300L100 530Q100 560 130 560L570 560Q600 560 600 530L600 300ZM136 300V524H564V300Z"/>
<rect class="hf" x="335" y="524" width="30" height="36"/>
${ct}
<path class="k3" style="stroke-width:2.5" d="${cg}"/>
<path class="t" style="stroke-width:2" d="${tk2}"/>
<path class="o" style="stroke-width:1.5" d="M100 340H136M564 340H600M100 400H136M100 460H136M564 400H600M564 460H600M335 524V560M365 524V560M190 524V560M270 524V560M430 524V560M510 524V560"/>
<path class="t" d="M149 542a11 8 0 1 0 22 0a11 8 0 1 0 -22 0M219 542a11 8 0 1 0 22 0a11 8 0 1 0 -22 0M291 542a11 8 0 1 0 22 0a11 8 0 1 0 -22 0M387 542a11 8 0 1 0 22 0a11 8 0 1 0 -22 0M459 542a11 8 0 1 0 22 0a11 8 0 1 0 -22 0M529 542a11 8 0 1 0 22 0a11 8 0 1 0 -22 0"/>
<circle class="t" cx="343" cy="549" r="4.5"/><circle class="t" cx="357" cy="549" r="4.5"/><circle class="t" cx="350" cy="536" r="4.5"/>
<rect class="sf" style="stroke-width:3.5" x="100" y="300" width="36" height="40"/><rect class="sf" style="stroke-width:3.5" x="564" y="300" width="36" height="40"/>
<path class="o" d="M100 300L100 530Q100 560 130 560L570 560Q600 560 600 530L600 300M136 340V524H564V340"/>
<path class="k5" d="M140 300V279M560 300V279M100 300V345M600 300V345"/>
<path class="k3" d="M100 300H142M558 300H600M134 279H146M554 279H566M112 268V300M588 268V300M109 551L96 565M591 551L604 565"/>
<rect class="sf" x="134" y="268" width="432" height="11"/><path class="t" d="M278 268v11M422 268v11"/>
${dk}
<path class="t" d="M152 230L188 154M188 230L152 154M192 230L228 154M228 230L192 154"/>
${tw}
<path class="k3" d="M104 230H596${lb}"/><path class="t" d="M104 216H596"/>
${rn}${tn}
<text class="lbl" x="606" y="62">TIER</text><text class="lbl" x="104" y="62" text-anchor="end">ROW</text>
<path class="wl" d="M72 400H628"/>
<path class="dim dd" d="M350 40V60M350 566V592"/>
<text x="356" y="590">CL</text>`,
 terms:[
  ['Row','','列（排）','箱位横向编号：中线为 00，右舷单数 01、03…，左舷双数 02、04…。',[170,58,170,30]],
  ['Tier','','层','箱位垂向编号：舱内 02、04…，甲板上从 82 起。',[624,158,660,150]],
  ['Container on deck','','甲板箱','堆放在舱口盖上的集装箱，靠扭锁和绑扎固定。',[450,135]],
  ['Twistlock','','扭锁','插在上下箱角件之间的锁具；半自动（SATL）和全自动（FAT）两类常见。',[150,192,45,145]],
  ['Lashing rod','','绑扎杆','从绑扎桥或舱盖斜拉到箱角的拉杆，用花篮螺丝（turnbuckle）收紧。',[165,203,45,182]],
  ['Lashing bridge','','绑扎桥','箱堆之间横跨全宽的高架平台，把绑扎点抬高一至三层。',[104,230,45,222]],
  ['Container stanchion','','集装箱支柱','舷边支承最外一列甲板箱的立柱。',[112,286,45,256]],
  ['Hatch coaming','','舱口围板','沿货舱口纵向的厚板围板，大型船用到 EH40/EH47 钢，是总纵强度的关键构件。',[140,290,45,289]],
  ['Upper deck','U.DK','上甲板','大开口两侧仅剩的狭窄甲板条。',[120,300,45,322]],
  ['Torsion box','','抗扭箱','由上甲板、舷顶列板、第二甲板和内壳上段围成的闭合箱形梁，抵抗船体扭转。',[102,338,45,355]],
  ['Passageway / Under-deck passage','','舷侧通道','抗扭箱内贯通艏艉的人行通道，也敷设管路电缆。',[118,320]],
  ['Side shell','','舷侧外板','',[100,430,45,430]],
  ['Wing tank / Side tank','','边舱','双舷侧内的压载舱或燃油舱。',[118,442,45,470]],
  ['Bilge strake','','舭列板','舭部圆弧处的外板。',[104,545,45,515]],
  ['Bilge keel','','舭龙骨','',[98,563,45,562]],
  ['Hatch cover (pontoon type)','','舱口盖（吊装式）','由岸桥吊开的箱形舱盖，上面要承受甲板箱的堆重（stack load）。',[566,273,660,255]],
  ['Sheer strake','','舷顶列板','',[600,318,660,300]],
  ['Second deck','2nd DK','第二甲板','抗扭箱的底板，也是舷侧通道的地板。',[582,340,660,340]],
  ['Longitudinal bulkhead / Inner hull','','纵舱壁 / 内壳','货舱的侧边界。',[564,372,660,380]],
  ['Side stringer','','舷侧水平桁','双舷侧内的水平平台。',[582,460,660,440]],
  ['Side longitudinal','','舷侧纵骨','',[593,480,660,490]],
  ['Inner bottom','','内底板','货舱底，箱脚处设有箱座（container foundation）。',[540,524,660,535]],
  ['Cell guide','','箱格导轨','舱内竖向角钢导轨，集装箱沿导轨落位，无需绑扎。',[310,429,333,429]],
  ['Container in hold','','舱内箱','',[450,467]],
  ['Bottom plating','','船底板','',[160,560,150,612]],
  ['Floor','','肋板','',[212,535,215,612]],
  ['Side girder','','旁桁材','',[270,545,270,612]],
  ['Pipe duct / Duct keel','','管弄 / 箱形龙骨','双层底中线处的纵向通道，敷设压载、舱底水等管路。',[348,530,318,612]],
  ['Duct keel girder','','箱形龙骨侧桁材','管弄两侧的纵桁，代替单道中桁材。',[365,545,385,612]],
  ['Double bottom tank','DBT','双层底舱','',[452,535,440,612]],
  ['Bottom longitudinal','','船底纵骨','',[490,553,500,612]],
  ['Bay','','排位（贝位）','箱位纵向编号：20 英尺箱用单数 01、03…，40 英尺箱用双数 02、06…。',null],
  ['Cross deck strip','','横向甲板条','相邻货舱口之间的窄甲板，下方是横舱壁；本剖面切在货舱中部，图上看不到。',null],
  ['Hatch corner','','舱口角隅','舱口四角，应力集中，需圆角或加厚板。',null],
  ['Twenty-foot equivalent unit / Forty-foot equivalent unit','TEU / FEU','标准箱 / 40 英尺箱','1 FEU = 2 TEU；9 英尺 6 英寸高的叫高箱（high cube, HC）。',null],
  ['Reefer container / Reefer plug','','冷藏箱 / 冷藏箱插座','船上为冷藏箱供电的插座数量是船舶规格之一。',null],
  ['Stack weight','','堆重','一列箱堆允许的总重量。',null],
  ['Stacking cone / Bridge fitting','','堆锥 / 桥锁','舱内箱层间定位件；相邻箱堆顶部横向连接件。',null],
  ['Lashing eye / D-ring','','绑扎眼板 / D 形环','甲板或舱盖上的绑扎固定点。',null],
  ['Cargo Securing Manual','CSM','货物系固手册','经船级社批准的绑扎系固文件。',null],
  ['Hatchcoverless container ship / Open-top','','无舱盖集装箱船','货舱无舱口盖，导轨延伸到甲板以上。',null],
  ['Warping / Torsional stress','','翘曲 / 扭转应力','大开口船在斜浪中受扭产生，舱口角隅最为突出。',null]
 ]});
}
