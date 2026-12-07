{
// (a) heeled section: ship coordinates along the centreline from K, rotated by the heel angle about the WL/CL intersection
const th=22*Math.PI/180,sn=Math.sin(th),cs=Math.cos(th),O=[300,330],r=n=>Math.round(n*10)/10;
const pt=(s,d=0)=>{const x=-d,y=120-s;return [r(O[0]+x*cs-y*sn),r(O[1]+x*sn+y*cs)];}; // s: height above keel on CL, d: offset to port (left)
const K=pt(0),B=pt(60),G=pt(75),M=pt(155),B1=[M[0],r(O[1]+58)],Z=[M[0],G[1]];
const seg=(a,b)=>`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`;
const dimL=(s1,s2,d)=>`<path class="dim" marker-start="url(#mA)" marker-end="url(#mA)" d="${seg(pt(s1,d),pt(s2,d))}"/>`;
const mid=(s1,s2,d)=>pt((s1+s2)/2,d);
const dot=p=>`<circle class="ink" cx="${p[0]}" cy="${p[1]}" r="3.2"/>`;
const hull='M150 210V425Q150 450 175 450H425Q450 450 450 425V210Z';
const arcA=[r(M[0]-40*sn),r(M[1]+40*cs)],arcB=[M[0],M[1]+40];
const wlA=[r(O[0]-178*cs),r(O[1]-178*sn)],wlB=[r(O[0]+178*cs),r(O[1]+178*sn)];
const svg=`<defs><clipPath id="stability-c1"><path transform="rotate(22 300 330)" d="${hull}"/></clipPath>
<clipPath id="stability-c2"><path transform="rotate(-7.125 960 390)" d="M705 240H1215L1195 380Q1192 390 1180 390H745Q722 390 715 365L705 330Z"/></clipPath></defs>
<rect class="sea" x="40" y="330" width="570" height="200"/>
<path class="hf" transform="rotate(22 300 330)" d="${hull}"/>
<rect class="rf" clip-path="url(#stability-c1)" x="40" y="330" width="570" height="200"/>
<path class="rf" style="opacity:.55" d="M${O[0]} ${O[1]}L${r(O[0]+150*cs)} ${r(O[1]+150*sn)}L${r(O[0]+150*cs)} 330Z"/>
<path class="dim d" d="${seg(K,pt(0,130))}${seg(B,pt(60,105))}${seg(G,pt(75,75))}${seg(M,pt(155,130))}"/>
${dimL(0,60,45)}${dimL(75,155,45)}${dimL(0,75,75)}${dimL(60,155,105)}${dimL(0,155,130)}
<g transform="rotate(22 300 330)"><path class="o" d="${hull}"/><path class="dim dd" d="M300 150V470"/></g>
<path class="t d" d="${seg(wlA,wlB)}"/>
<path class="wl" d="M40 330H575"/>
<path class="t" d="${seg(G,Z)}"/>
<path class="t" d="M${arcA[0]} ${arcA[1]}A40 40 0 0 0 ${arcB[0]} ${arcB[1]}"/>
<path class="sb" marker-end="url(#mI)" d="M${B1[0]} ${B1[1]}V232"/>
<path class="sr" marker-end="url(#mI)" d="M${G[0]} ${G[1]}V540"/>
${dot(K)}${dot(B)}${dot(G)}${dot(M)}${dot(B1)}${dot(Z)}
<text class="lbl" x="300" y="585" text-anchor="middle">(a) TRANSVERSE STABILITY – HEELED</text>
<!-- (b) trim -->
<rect class="sea" x="670" y="300" width="590" height="150"/>
<g transform="rotate(-7.125 960 390)"><path class="hf" d="M705 240H1215L1195 380Q1192 390 1180 390H745Q722 390 715 365L705 330Z"/><rect class="sf" x="728" y="192" width="64" height="48"/><rect class="sf" x="742" y="170" width="18" height="22"/></g>
<rect class="rf" clip-path="url(#stability-c2)" x="670" y="300" width="590" height="150"/>
<g transform="rotate(-7.125 960 390)"><path class="o" d="M705 240H1215L1195 380Q1192 390 1180 390H745Q722 390 715 365L705 330Z"/></g>
<path class="wl" d="M670 300H1260"/>
<path class="dim dd" d="M722 150V530M1198 150V455M960 190V440"/>
<path class="dim d" d="M690 390H1225M678 420H1245M1198 360H1245M915 330V500M935 300V527"/>
<path class="dim" marker-start="url(#mA)" marker-end="url(#mA)" d="M686 300V420"/>
<path class="dim" marker-start="url(#mA)" marker-end="url(#mA)" d="M960 300V390"/>
<path class="dim" marker-start="url(#mA)" marker-end="url(#mA)" d="M1222 300V360"/>
<path class="dim" marker-start="url(#mA)" marker-end="url(#mA)" d="M1240 360V420"/>
<path class="dim" marker-start="url(#mA)" marker-end="url(#mA)" d="M722 470H915"/>
<path class="dim" marker-start="url(#mA)" marker-end="url(#mA)" d="M722 497H915"/>
<path class="dim" marker-start="url(#mA)" marker-end="url(#mA)" d="M722 524H935"/>
<circle class="ink" cx="915" cy="330" r="3.2"/><circle class="ink" cx="915" cy="358" r="3.2"/><circle class="ink" cx="935" cy="300" r="3.2"/>
<text class="lbl" x="902" y="334" text-anchor="end">G</text><text class="lbl" x="902" y="363" text-anchor="end">B</text><text class="lbl" x="941" y="292">F</text>
<text class="lbl" x="722" y="142" text-anchor="middle">AP</text><text class="lbl" x="1198" y="142" text-anchor="middle">FP</text>
<circle cx="960" cy="180" r="7" class="hf" style="stroke:var(--ink);stroke-width:1.3"/><path class="t" d="M955 175L965 185M965 175L955 185"/>
<text class="lbl" x="960" y="585" text-anchor="middle">(b) TRIM BY THE STERN</text>`;
const mKB=mid(0,60,45),mGM=mid(75,155,45),mKG=mid(0,75,75),mBM=mid(60,155,105),mKM=mid(0,155,130);
SV.sheet({id:'stability',title:'稳性与浮态',en:'Stability, trim & list',note:'原理示意，倾角夸大',viewBox:'0 120 1280 480',minWidth:900,
 intro:'(a) 船横倾 θ 角后，浮心由 B 移到 B₁，浮力作用线与中线交于稳心 M，重力与浮力形成复原力臂 GZ。(b) 艉倾状态下的首、尾、平均吃水和三个纵向中心。',
 svg,
 terms:[
  ['Keel (reference point)','K','基点（龙骨基线点）','各垂向高度的量取起点，位于中线与基线交点。',[r(K[0]-12),r(K[1]+26)],'K'],
  ['Centre of buoyancy','B','浮心','水下排水体积的形心，浮力的作用点。',[B[0],B[1],540,485],'B'],
  ['Centre of buoyancy (heeled)','B₁','横倾后的浮心','横倾后水下体积形状改变，浮心移向低舷一侧。',[B1[0],B1[1],540,455],'B1'],
  ['Centre of gravity','G / CG','重心','全船重量的合力作用点；货物配载决定它的高度。',[r(G[0]-23*cs),r(G[1]-23*sn)],'G'],
  ['Metacentre (transverse)','M','横稳心','小倾角时，倾斜后浮力作用线与中线面的交点。',[M[0],M[1],540,268],'M'],
  ['Foot of righting lever','Z','复原力臂垂足','自 G 向倾斜后浮力作用线所作垂线的垂足。',[Z[0],Z[1],540,395],'Z'],
  ['Height of centre of buoyancy','KB','浮心高度','基线到浮心的垂向距离。',mKB,'KB'],
  ['Height of centre of gravity','KG / VCG','重心高度','基线到重心的垂向距离，也写作 VCG。',mKG,'KG'],
  ['Metacentric radius','BM','稳心半径','浮心到稳心的距离，BM = I / ∇（水线面横向惯性矩除以排水体积）。',mBM,'BM'],
  ['Height of metacentre','KM','稳心高度（距基线）','KM = KB + BM，可从静水力表查得。',mKM,'KM'],
  ['Metacentric height','GM','初稳性高度','GM = KM − KG；为正时船舶具有初稳性，是最常用的稳性指标。',mGM,'GM'],
  ['Righting lever / Righting arm','GZ','复原力臂','重力与浮力作用线之间的水平距离；小倾角时 GZ ≈ GM·sin θ。',[r((G[0]+Z[0])/2),G[1],540,425],'GZ'],
  ['Angle of heel','θ','横倾角','船舶绕纵轴倾斜的角度。',[r(M[0]-8),r(M[1]+39),540,300],'θ'],
  ['Buoyancy force','','浮力','竖直向上通过浮心，大小等于排水量 Δ。',[B1[0],250,350,238]],
  ['Weight / Displacement','W / Δ','重力（排水量）','竖直向下通过重心。',[G[0],520,245,538]],
  ['Upright waterline','WL','正浮水线','横倾前的水线。',[r(wlA[0]+4),r(wlA[1]+2),112,250]],
  ['Inclined waterline','W₁L₁','倾斜水线','横倾后的实际水面。',[592,330]],
  ['Immersed wedge','','入水楔形','横倾时低舷一侧新浸入水中的楔形体积。',[430,348]],
  ['Emerged wedge','','出水楔形','横倾时高舷一侧露出水面的楔形体积，与入水楔形体积相等。',[177,298,100,300]],
  ['Draught aft','TA / dA','艉吃水','艉垂线处的吃水。',[686,360],'TA'],
  ['Draught forward','TF / dF','艏吃水','艏垂线处的吃水。',[1222,330],'TF'],
  ['Mean draught','TM / dM','平均吃水','艏、艉吃水的平均值，即船中处吃水（不计中拱中垂变形时）。',[960,345],'TM'],
  ['Trim','t','纵倾（吃水差）','艉吃水与艏吃水之差；图示为艉倾（trim by the stern）。',[1240,390]],
  ['Even keel','','平浮（无纵倾）','艏艉吃水相等的状态；虚线为同一平均吃水下的平浮龙骨线。',[1100,390,1110,440]],
  ['Longitudinal centre of gravity','LCG','重心纵向位置','重心距艉垂线（或船中）的纵向距离。',[818,470],'LCG'],
  ['Longitudinal centre of buoyancy','LCB','浮心纵向位置','浮心的纵向位置；平衡时与重心在同一铅垂线上。',[818,497],'LCB'],
  ['Longitudinal centre of flotation','LCF','漂心纵向位置','水线面形心 F 的纵向位置，船绕通过它的横轴纵倾。',[828,524],'LCF'],
  ['Trim by the head / by the bow','','艏倾','艏吃水大于艉吃水。',null],
  ['Heel','','横倾（外力引起）','由风、浪、转向等外力引起的横向倾斜。',null],
  ['List','','横倾（重量不对称引起）','由货物、压载等重量左右不对称引起的固定横倾。',null],
  ['Angle of loll','','负初稳性横倾角','GM 为负时船舶停留在某一倾角上的状态，可向任一舷倾倒，十分危险。',null],
  ['Free surface effect','FSE','自由液面影响','未装满液舱内液体随船倾斜流动，相当于重心升高、GM 减小。',null],
  ['GZ curve / Curve of statical stability','','静稳性曲线（复原力臂曲线）','复原力臂随横倾角变化的曲线，用来校核稳性衡准。',null],
  ['Angle of vanishing stability','AVS','稳性消失角','GZ 曲线回到零时的横倾角。',null],
  ['Intact stability','','完整稳性','船体未破损时的稳性，按 IMO《完整稳性规则》（IS Code）校核。',null],
  ['Damage stability','','破舱稳性','舱室破损进水后的浮态和稳性。',null],
  ['Inclining experiment / Inclining test','','倾斜试验','完工时移动已知重量测横倾角，求出空船重量和重心高度。',null],
  ['Lightship / Lightweight','LWT','空船重量','船体、机器、舾装的重量，不含货物、燃油、淡水、压载和船员物料。',null],
  ['Deadweight','DWT','载重量','排水量减去空船重量，即可装载的全部重量。',null],
  ['Displacement','Δ','排水量','船舶排开水的重量，等于空船重量加载重量；排水体积记作 ∇。',null],
  ['Tonnes per centimetre immersion','TPC','每厘米吃水吨数','平均吃水改变 1 cm 所需增减的重量。',null],
  ['Moment to change trim one centimetre','MTC / MCT1cm','每厘米纵倾力矩','使吃水差改变 1 cm 所需的纵倾力矩。',null],
  ['Hydrostatic table / curves','','静水力表 / 静水力曲线','按吃水列出排水量、KB、KM、LCB、LCF、TPC、MTC 等数值。',null],
  ['Hogging','','中拱','船中上拱、首尾下垂的总纵弯曲，甲板受拉。',null],
  ['Sagging','','中垂','船中下垂、首尾上翘的总纵弯曲，甲板受压。',null],
  ['Still water bending moment','SWBM','静水弯矩','静水中重量与浮力沿船长分布不一致产生的弯矩。',null],
  ['Shear force','SF / SWSF','剪力','船体梁各横剖面上的竖向剪切力。',null],
  ['Loading computer / Loading instrument','','装载计算机（装载仪）','计算各装载状态下的吃水、稳性、弯矩和剪力。',null],
  ['Stability booklet','','稳性手册（稳性报告书）','经主管机关或船级社批准，供船长校核稳性的资料。',null],
  ['Ballast condition','','压载状态','不载货、靠压载水保持吃水和稳性的状态。',null],
  ['Laden condition / Loaded condition','','满载状态','装载货物后的状态。',null],
  ['Reserve buoyancy','','储备浮力','水线以上水密船体的体积所能提供的浮力，由干舷保证。',null],
  ['Freeboard deck','','干舷甲板','用来量取干舷的甲板，通常是最上层露天全通甲板。',null],
  ['Margin line','','限界线','舱壁甲板边线以下 76 mm 的线，传统破舱计算中进水后水线不得超过它。',null],
  ['Floodable length','','可浸长度','某处进水后船舶下沉不超过限界线所允许的最大舱长。',null],
  ['Permeability','μ','渗透率','舱室可被水占据的体积与舱容之比，如机舱取 0.85。',null]
]});
}
