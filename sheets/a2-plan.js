SV.sheet({id:'plan',title:'方位与方向',en:'Directions on board',note:'俯视 · 船首朝上',viewBox:'0 0 520 600',minWidth:400,side:true,
 intro:'红灯左舷、绿灯右舷；所有左右都以面向船首为准。',
 svg:`<path class="hf o" d="M198 500L198 270Q202 170 260 110Q318 170 322 270L322 500Q260 510 198 500Z"/>
<path class="sf" d="M222 190h76v40h-76zM222 238h76v40h-76zM222 286h76v40h-76zM222 334h76v40h-76zM222 382h76v40h-76z"/>
<rect class="sf" x="188" y="432" width="144" height="12"/>
<rect class="sf" x="212" y="444" width="96" height="46"/>
<rect class="sf" x="250" y="470" width="20" height="16" rx="6"/>
<circle class="red" cx="193" cy="438" r="4.5"/><circle class="grn" cx="327" cy="438" r="4.5"/>
<path class="dim dd" d="M260 120V505M176 308H344"/>
<circle cx="260" cy="308" r="7" class="hf" style="stroke:var(--ink);stroke-width:1.3"/><path class="t" d="M255 303L265 313M265 303L255 313"/>
<path class="arr" marker-end="url(#mA)" d="M260 100V16"/>
<path class="arr" marker-end="url(#mA)" d="M260 512V588"/>
<path class="arr" marker-end="url(#mA)" d="M346 308H470"/>
<path class="arr" marker-end="url(#mA)" d="M215 175L140 100"/>
<path class="arr" marker-end="url(#mA)" d="M305 175L380 100"/>
<path class="arr" marker-end="url(#mA)" d="M205 480L140 545"/>
<path class="arr" marker-end="url(#mA)" d="M315 480L380 545"/>
<path class="arr" marker-start="url(#mA)" marker-end="url(#mA)" d="M40 180V480"/>
<path class="arr" marker-start="url(#mA)" marker-end="url(#mA)" d="M222 168H298"/>
<text class="lbl" x="270" y="40">AHEAD</text>
<text class="lbl" x="270" y="576">ASTERN</text>
<text class="lbl" x="407" y="299" text-anchor="middle">ABEAM</text>
<text class="lbl" x="132" y="94" text-anchor="end">PORT BOW</text>
<text class="lbl" x="388" y="94">STBD BOW</text>
<text class="lbl" x="132" y="562" text-anchor="end">PORT QUARTER</text>
<text class="lbl" x="388" y="562">STBD QUARTER</text>
<text class="lbl" x="170" y="251" text-anchor="end">PORT</text>
<text class="lbl" x="350" y="251">STARBOARD</text>
<text class="lbl" x="172" y="300" text-anchor="end">AMIDSHIPS</text>
<text class="lbl" x="50" y="215">FORWARD</text>
<text class="lbl" x="50" y="441">AFT</text>`,
 terms:[
  ["Fore / Forward","FWD","前部 / 向船首","",[135,211]],
  ["Aft","","后部 / 向船尾","“move aft” 即向船尾方向移动。",[92,436]],
  ["Fore-and-aft","","纵向（首尾向）","沿船长方向，同义 longitudinal。",[40,502]],
  ["Amidships","⊗","船中","船长的中点，图纸上用 ⊗ 表示。",[140,326]],
  ["Port (side)","P / PS","左舷","面向船首时的左侧，舷灯为红色。",[115,246]],
  ["Starboard (side)","S / SB","右舷","面向船首时的右侧，舷灯为绿色。",[448,246]],
  ["Centreline","CL / ℄","中线 / 中心线","船宽方向的对称线。",[260,140]],
  ["Athwartships","","横向","横跨船宽方向，同义 transverse。",[298,168,340,190]],
  ["Ahead","","正前方","船首正前方向；也指进车（go ahead）。",[330,36]],
  ["Astern","","正后方","船尾正后方向；也指倒车（go astern）。",[345,571]],
  ["Abeam","","正横","与船首尾线成 90° 的方向。",[490,308]],
  ["Port bow","","左舷船首方向","船首左前方约 45°。",[40,90]],
  ["Starboard bow","","右舷船首方向","船首右前方约 45°。",[480,90]],
  ["Port quarter","","左舷船尾方向","quarter 指船尾两侧约 45° 方向。",[84,586]],
  ["Starboard quarter","","右舷船尾方向","",[436,586]],
  ["Inboard / Outboard","","舷内 / 舷外","靠近中线一侧 / 朝向舷外一侧。",null],
  ["Windward / Leeward","","上风舷 / 下风舷","受风的一舷 / 背风的一舷。",null],
  ["Longitudinal / Transverse / Vertical","L / T / V","纵向 / 横向 / 垂向","图纸上描述构件走向的三个方向。",null]
]});
