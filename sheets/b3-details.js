{
let sl='';
for(const x of [90,170,250,330]){
  sl+=`<path class="sf" d="M${x-8} 290V248Q${x-8} 232 ${x+5} 232Q${x+18} 232 ${x+18} 248V290Z"/><path class="k3" d="M${x} 290V240"/><path class="ink" d="M${x-1.5} 238h10l3 4v5l-11.5 7z"/>`;
}
let butts='';
[[520,[150,460]],[560,[240,540]],[600,[120,430]],[640,[210,500]]].forEach(r=>r[1].forEach(x=>{butts+=`M${x} ${r[0]}v40`;}));
SV.sheet({id:'details',title:'结构节点与型材',en:'Structural details & sections',note:'示意',viewBox:'0 0 1240 720',minWidth:900,
 intro:'A 强构件腹板上的开孔与肘板；B 常用型材剖面；C 焊缝与外板排列；D 槽形横舱壁及其上下墩座。',
 svg:`<path class="dim d" d="M620 20V700M20 360H1220"/>
<text class="lbl" x="30" y="44">A  STIFFENED PANEL</text>
<text class="lbl" x="640" y="44">B  ROLLED &amp; BUILT-UP SECTIONS</text>
<text class="lbl" x="30" y="388">C  WELDS &amp; PLATING</text>
<text class="lbl" x="640" y="388">D  CORRUGATED BULKHEAD</text>
<!-- A: web with cut-outs -->
<rect class="gf" x="40" y="160" width="330" height="130"/>
<path class="t" d="M40 160V290M370 160V290"/>
<circle class="sf" cx="130" cy="198" r="20"/>
<rect class="sf" x="262" y="180" width="56" height="36" rx="18"/>
<rect class="sf" x="207" y="166" width="6" height="62"/>
<path class="sf" d="M243 160A7 7 0 0 0 257 160Z"/>
<rect class="sf" x="336" y="176" width="28" height="34"/><path class="t" d="M336 186l10-10M336 198l22-22M338 208l26-26M350 210l14-14"/><circle class="sf" cx="350" cy="193" r="6"/>
${sl}
<rect class="t gf" x="172" y="262" width="22" height="28"/>
<path class="sf" d="M122 290A8 8 0 0 1 138 290Z"/>
<path class="sf" d="M285 290A10 8 0 0 1 305 290Z"/>
<path class="k5" d="M40 160H370"/>
<path class="k3" d="M30 291.5H380"/>
<!-- A: section A-A with tripping bracket -->
<text x="436" y="146" text-anchor="middle">A–A</text>
<path class="t gf" d="M438 165H456L470 289H438Z"/>
<path class="k3" d="M400 291.5H480M436 291V160"/><path class="k5" d="M414 160H458"/>
<!-- A: bracket connection -->
<rect class="gf" x="565" y="110" width="43" height="25"/><rect class="gf" x="500" y="200" width="25" height="100"/>
<path class="t gf" d="M500 110H565V135L525 200H500Z"/>
<path class="k3" d="M500 110H608M500 110V300M565 135H608M525 200V300M565 135L525 200"/>
<!-- B: sections -->
<path class="k3" d="M650 283.5H1000"/>
<rect class="ink" x="686" y="180" width="8" height="102"/>
<rect class="ink" x="776.5" y="170" width="7" height="112"/><path class="ink" d="M783.5 170h9l4 4v8l-13 14z"/>
<rect class="ink" x="866.5" y="160" width="7" height="122"/><rect class="ink" x="866.5" y="160" width="34" height="8"/>
<rect class="ink" x="956.5" y="160" width="7" height="122"/><rect class="ink" x="934" y="160" width="52" height="9"/>
<rect class="ink" x="1048" y="160" width="8" height="122"/><rect class="ink" x="1048" y="160" width="36" height="9"/><rect class="ink" x="1048" y="273" width="36" height="9"/>
<rect class="ink" x="1136" y="160" width="48" height="9"/><rect class="ink" x="1136" y="273" width="48" height="9"/><rect class="ink" x="1156.5" y="160" width="7" height="122"/>
<text class="lbl" x="690" y="312" text-anchor="middle">FB</text><text class="lbl" x="784" y="312" text-anchor="middle">HP</text><text class="lbl" x="878" y="312" text-anchor="middle">L</text><text class="lbl" x="960" y="312" text-anchor="middle">T</text><text class="lbl" x="1064" y="312" text-anchor="middle">U</text><text class="lbl" x="1160" y="312" text-anchor="middle">I / H</text>
<!-- C: welds -->
<path class="t gf" d="M40 440H106L112 456H40ZM186 440H120L114 456H186Z"/>
<path class="ink" d="M106 440H120L114 456H112ZM104 440Q113 433 122 440ZM111 456Q113 459 115 456Z"/>
<rect class="t gf" x="236" y="456" width="100" height="14"/><rect class="t gf" x="280" y="386" width="12" height="70"/>
<path class="ink" d="M280 456H258L280 434ZM292 456H314L292 434Z"/>
<path d="M280 456L269 445" style="stroke:var(--bg);stroke-width:1.5"/>
<path class="dim d" d="M244 434H278M244 456H256"/>
<path class="dim" marker-start="url(#mA)" marker-end="url(#mA)" d="M250 434V456"/>
<rect class="t gf" x="370" y="456" width="100" height="14"/><path class="t gf" d="M414 386H426V446L420 456L414 446Z"/>
<path class="ink" d="M414 444L420 456H402ZM426 444L420 456H438Z"/>
<!-- C: shell plating -->
<text x="185" y="512" text-anchor="middle">BLOCK 101</text><text x="460" y="512" text-anchor="middle">BLOCK 102</text>
<rect class="t hf" x="40" y="520" width="550" height="160"/>
<path class="t" d="M40 560H590M40 600H590M40 640H590${butts}"/>
<path class="k3" d="M330 520V680"/>
<text x="52" y="545">D</text><text x="52" y="585">C</text><text x="52" y="625">B</text><text x="52" y="665">A</text>
<!-- D: corrugated bulkhead, side view -->
<rect class="bf" x="660" y="640" width="240" height="50"/>
<path class="t" d="M730 640V690M830 640V690"/>
<rect class="hf" x="760" y="450" width="40" height="135"/>
<path class="t gf" d="M745 410H815L800 450H760ZM730 640L760 585H800L830 640ZM760 560L800 585H760Z"/>
<path class="o" d="M760 450V585M800 450V585"/><path class="t d" d="M780 450V560"/>
<path class="k3" d="M660 410H900M660 640H900M660 690H900M744 500H756M804 500H816"/>
<text x="738" y="504" text-anchor="end">B</text><text x="822" y="504">B</text>
<!-- D: plan section of corrugation -->
<text x="1185" y="470" text-anchor="middle">B–B</text>
<path class="k3" style="stroke-linejoin:round" d="M960 540H990L1010 500H1050L1070 540H1110L1130 500H1170L1190 540H1215"/>
<path class="dim d" d="M938 500H1006M938 540H956"/>
<path class="dim" marker-start="url(#mA)" marker-end="url(#mA)" d="M945 500V540"/>`,
 terms:[
  ['Primary supporting member','PSM','主要支撑构件 / 强构件','桁材（girder）、强肋骨（web frame）、强横梁等，由腹板和面板组成。',[52,230,40,85]],
  ['Face plate / Flange','FP','面板','焊在腹板自由边上的板条，与腹板组成 T 形。',[100,160,88,85]],
  ['Lightening hole','L.H.','减轻孔','腹板上为减重开的圆孔或腰圆孔。',[130,180,136,85]],
  ['Web stiffener','','腹板加强筋','焊在腹板上防止腹板屈曲的扁钢。',[210,168,184,85]],
  ['Air hole','A.H.','透气孔','开在构件顶部，让舱内空气流通、避免气囊。',[250,164,232,85]],
  ['Manhole','M.H.','人孔','供人员通过的开孔，常见 600 × 400 mm。',[290,182,285,85]],
  ['Doubler / Doubling plate','DBL','复板 / 加强复板','贴焊在原板上的局部加强板；嵌入式的叫嵌板（insert plate）。',[352,178,340,85]],
  ['Tripping bracket','','防倾肘板','支撑强构件面板、防止其侧向失稳的肘板。',[458,205,474,92]],
  ['Bracket','BKT','肘板','连接两个相交构件端部的三角板。',[540,140,560,75]],
  ['Bracket toe','','肘板趾端','肘板的尖端，应力集中处，常做成软趾（soft toe）。',[527,200,566,226]],
  ['Flanged edge','','折边','肘板自由边的折边或面板，提高稳定性。',[550,160,590,182]],
  ['Plating','PL','板 / 板材','甲板板、外板、舱壁板等。',[50,291,46,330]],
  ['Stiffener','STIFF.','骨材 / 加强筋','焊在板上的次要构件；沿船长方向的叫纵骨（longitudinal）。',[90,272,92,330]],
  ['Scallop','','扇形孔 / 过焊孔','构件跨过焊缝处开的小半圆孔。',[130,287,138,330]],
  ['Collar plate / Lug','','补板 / 连接板','封堵贯穿孔、把骨材与腹板连接起来的小板。',[184,276,186,330]],
  ['Cut-out / Slot','','贯穿孔 / 切口','腹板上让纵骨穿过的开孔。',[266,250,238,330]],
  ['Drain hole','D.H.','流水孔','开在构件底部，让液体流向吸口。',[295,286,295,330]],
  ['Web / Web plate','','腹板','强构件或型材的竖直部分。',[360,250,350,330]],
  ['Flat bar','FB','扁钢','标注如 FB 150×12。',[690,178,690,125]],
  ['Bulb flat / Bulb plate','HP / BP','球扁钢','造船最常用的纵骨型材，标注如 HP 200×10。',[782,168,782,125]],
  ['Angle bar','L','角钢','等边或不等边（unequal angle），标注如 L 150×90×12。',[872,158,872,125]],
  ['T-bar / Built-up T','T','T 型材 / 组合 T 型材','由腹板和面板焊成，标注如 T 400×12 + 150×16。',[960,158,960,125]],
  ['Channel','U / [','槽钢','',[1054,158,1054,125]],
  ['I-section / H-section','I / H','工字钢 / H 型钢','多用于支柱和基座。',[1160,158,1160,125]],
  ['Butt weld','','对接焊缝','两块板端对端的焊缝，开坡口（bevel）后焊透。',[113,436,113,410]],
  ['Leg length','z','焊脚高度','角焊缝直角边的长度。',[226,445],'z'],
  ['Throat thickness','a','焊喉厚度','角焊缝根部到斜边的最短距离，a ≈ 0.7 z。',[271,447,243,412],'a'],
  ['Fillet weld','','角焊缝','T 形接头两侧的三角形焊缝，不开坡口。',[303,448,328,412]],
  ['Full penetration weld','F.P.','全焊透焊缝','坡口焊透整个板厚；部分焊透为 partial penetration（P.P.）。',[432,452,455,412]],
  ['Seam','','纵缝 / 边接缝','板列之间沿长边方向的焊缝。',[390,560,390,582]],
  ['Butt','','端接缝','同一列板内相邻钢板短边之间的焊缝。',[240,580,268,580]],
  ['Strake','STR.','列板','沿船长连续的一列外板，从龙骨起以字母 A、B、C… 编号。',[100,620]],
  ['Erection joint / Block joint','','合拢缝 / 大接缝','分段之间在船台或船坞合拢的焊缝。',[330,660,362,660]],
  ['Block','','分段','船体建造的单元，先在车间制作再吊装合拢。',[500,542]],
  ['Corrugated bulkhead','','槽形舱壁','压成梯形波纹的舱壁，本身不需扶强材，便于清舱。',[800,530,850,530]],
  ['Upper stool','','上墩座 / 顶凳','槽形舱壁上端与甲板之间的箱形过渡结构。',[808,430,858,436]],
  ['Lower stool','','下墩座 / 底凳','槽形舱壁下端坐落在内底上的箱形结构。',[820,622,868,606]],
  ['Shedder plate','','卸货斜板','封盖槽形根部凹槽的斜板，避免积货。',[775,570,705,556]],
  ['Stool top plate','','墩座顶板','下墩座顶部承托槽形舱壁的水平板。',[765,585,705,598]],
  ['Flange (of corrugation)','','槽形面板','槽形中与舱壁平面平行的部分。',[1030,500,1030,466]],
  ['Web (of corrugation)','','槽形腹板','槽形中倾斜的部分。',[1120,520,1142,584]],
  ['Depth of corrugation','d','槽深','两侧面板之间的距离。',[922,520],'d'],
  ['Scantlings','','构件尺寸','板厚、型材规格等结构尺寸的统称。',null],
  ['Thickness','t / THK','厚度','标注如 PL 12 或 t = 12。',null],
  ['Spacing / Span','s / l','间距 / 跨距','骨材之间的距离 / 骨材两支点之间的长度。',null],
  ['Section modulus','SM / Z','剖面模数','衡量构件抗弯能力的截面特性。',null],
  ['Mild steel / Higher tensile steel','MS / HT','普通钢 / 高强度钢','A、B、D、E 级为普通钢；AH32、AH36、DH36、EH36 等为高强度钢，数字为屈服强度（kgf/mm²）。',null],
  ['Corrosion addition','tc','腐蚀余量','规范要求在净厚度之上增加的厚度。',null],
  ['Moulded line','ML','型线 / 理论线','结构定位的基准线，板厚向哪一侧偏由理论线图规定。',null],
  ['Edge preparation / Bevel','','坡口加工 / 坡口','V 形、X 形、K 形等。',null],
  ['Non-destructive testing','NDT','无损检测','UT 超声、RT 射线、MT 磁粉、PT 渗透。',null],
  ['Fairing / Alignment','','火工矫正 / 对中','消除焊接变形；保证构件两侧对齐。',null],
  ['Buckling / Fatigue','','屈曲 / 疲劳','板格受压失稳；交变载荷下的裂纹。',null],
  ['Stress concentration','','应力集中','开孔角隅、趾端等处应力升高。',null],
  ['Pillar','','支柱','支撑甲板的立柱。',null],
  ['Deck beam / Deck girder','','甲板横梁 / 甲板纵桁','横骨架式甲板的横向骨材 / 支撑横梁的纵向强构件。',null],
  ['Carling / Half beam','','短纵梁 / 半梁','舱口等开口处的局部短梁。',null],
  ['Hatch end beam','','舱口端横梁','货舱口前后端的强横梁。',null],
  ['Stringer / Web frame','','舷侧纵桁 / 强肋骨','舷侧的纵向强构件 / 每隔数档的加强肋骨。',null],
  ['Plate floor / Bracket floor','','实肋板 / 组合肋板','整板式肋板 / 由肘板和骨材组成的肋板（open floor）。',null],
  ['Watertight floor','WT floor','水密肋板','作为双层底舱边界的肋板。',null],
  ['Margin plate','','内底边板','内底板最外侧与舭部相接的一列板。',null],
  ['Keel strake / Garboard strake','','平板龙骨 / 龙骨翼板','K 列板 / 紧邻龙骨的 A 列板。',null],
  ['Bilge strake','','舭列板','舭部圆弧处的列板。',null],
  ['Shell expansion plan','','外板展开图','把外板展平后表示板缝、板厚和开孔的图纸。',null]
 ]});
}
