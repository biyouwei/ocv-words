SV.part('f','船型','Ship types');
{
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const H=(a,b,dk)=>`<path class="s-red" d="M${a+4} 62H${b-8}L${b-14} 72H${a+14}Q${a+6} 70 ${a+4} 62Z"/><path class="s-top" d="M${a} ${dk}H${b}L${b+3} ${dk-4}L${b-8} 62H${a+4}Z"/>`;
const rects=(arr,cls)=>arr.map(r=>`<rect class="${cls}" x="${r[0]}" y="${r[1]}" width="${r[2]}" height="${r[3]}"/>`).join('');
const TYPES=[
['Bulk carrier','BC / Bulker','散货船','运煤、矿砂、粮食等干散货；有吊的叫 geared，无吊的叫 gearless。',()=>H(14,222,48)+rects([[22,24,26,24]],'s-w')+rects([[16,18,8,10]],'s-red')+rects([0,1,2,3,4,5].map(i=>[60+i*26,43,18,5]),'s-w')],
['Container ship','Boxship','集装箱船','运力以 TEU（20 英尺标准箱）计；大型船驾驶楼前移，称双岛式（twin-island）。',()=>H(12,224,50)+rects([[30,18,18,32]],'s-w')+rects([[18,28,8,22]],'s-top')+[0,1,2,3,4,5,6,7].map(i=>{const h=[16,22,22,18,22,20,14,10][i];return `<rect class="${['s-red','c2','c3'][i%3]}" x="${56+i*20}" y="${50-h}" width="18" height="${h}"/>`;}).join('')],
['Oil tanker','Crude / Product','油船','原油船 crude oil tanker、成品油船 product tanker；甲板上有货油管线和集管（manifold）。',()=>H(14,222,54)+rects([[22,28,26,26]],'s-w')+rects([[16,22,8,10]],'s-red')+'<path d="M55 50.5H212" style="stroke:var(--sup);stroke-width:2.5"/>'+rects([[128,44,10,6]],'s-w')],
['Chemical tanker','IMO Type 1/2/3','化学品船','货舱多、管系独立，常用不锈钢舱或特涂；甲板上密布管线和深井泵。',()=>H(14,222,53)+rects([[22,27,26,26]],'s-w')+rects([[16,21,8,10]],'s-red')+'<path d="M55 49.5H212M55 45H200" style="stroke:var(--sup);stroke-width:2"/>'+[70,95,120,145,170,195].map(x=>`<rect class="s-w" x="${x}" y="40" width="4" height="13"/>`).join('')],
['LNG carrier','LNGC','液化天然气船','货物围护系统分球罐型（Moss）和薄膜型（membrane，如 GTT Mark III、NO96）；舱容以 m³ 计。',()=>H(14,222,50)+rects([[22,22,24,28]],'s-w')+[0,1,2,3].map(i=>{const c=80+i*38;return `<path class="s-w" d="M${c-17} 50A17 17 0 0 1 ${c+17} 50Z"/>`;}).join('')],
['LPG carrier','LPGC / VLGC','液化石油气船','全压式、半冷半压式、全冷式；大型的叫 VLGC，甲板上可见货罐气室（tank dome）。',()=>H(14,222,51)+rects([[22,24,24,27]],'s-w')+[0,1,2].map(i=>`<rect class="s-w" x="${62+i*52}" y="38" width="44" height="13" rx="6.5"/><rect class="s-w" x="${80+i*52}" y="32" width="8" height="6"/>`).join('')],
['Ro-Ro / Car carrier','PCC / PCTC','滚装船 / 汽车运输船','车辆经艉跳板（stern ramp）或舷侧跳板开上开下；运力以 CEU 或车道米（lane metre）计。',()=>H(14,222,58)+'<path class="s-w" d="M16 58V22H200Q220 24 222 42V58Z"/><path class="win" d="M190 28H214"/>'],
['Ferry / Ro-Pax','','客滚船 / 渡船','同时载客和车辆；艏艉常设门和跳板（bow visor / stern door）。',()=>H(14,222,54)+rects([[20,40,196,14],[30,30,170,10],[150,20,44,10]],'s-w')+rects([[60,16,12,14]],'s-red')+'<path class="win" style="stroke-width:3;stroke-dasharray:3 3" d="M36 35H194"/>'],
['Cruise ship / Passenger ship','','邮轮 / 客船','规模以总吨 GT 和载客数（pax）衡量。',()=>H(12,224,50)+rects([[24,38,190,12],[34,28,165,10],[48,20,130,8]],'s-w')+rects([[150,9,14,11]],'s-red')+'<path class="win" style="stroke-width:3;stroke-dasharray:3 3" d="M30 44H208M40 33H192"/>'],
['General cargo / Multi-purpose','GC / MPP','杂货船 / 多用途船','自带吊杆（derrick）或甲板起重机（deck crane），装件杂货、钢材、项目货。',()=>H(14,222,52)+rects([[22,28,24,24]],'s-w')+[72,122,172].map(x=>`<path d="M${x} 52V24M${x} 30L${x+30} 46" class="k3" style="stroke-width:2.5"/>`).join('')],
['Offshore supply vessel','OSV / PSV / AHTS','海工供应船','PSV 平台供应船、AHTS 三用工作船（起锚、拖带、供应）；驾驶室在前，艉部为开敞甲板。',()=>H(28,212,52)+rects([[150,26,48,26],[156,14,36,12]],'s-w')],
['Tug','Harbour / Ocean tug','拖船','协助大船靠离泊；能力以系柱拖力 bollard pull（吨）衡量，常用全回转推进（ASD）。',()=>H(60,176,50)+rects([[92,32,34,18],[98,20,24,12]],'s-w')+'<path class="k3" style="stroke-width:2" d="M110 20V8"/>']];
SV.block({id:'types',title:'常见船型轮廓',en:'Ship type silhouettes',intro:'按同一水线绘制：水线以下红色为防污漆。',
 html:'<div class="types">'+TYPES.map(t=>`<div><svg viewBox="0 0 240 84" role="img" aria-label="${esc(t[2]+'轮廓')}"><path d="M0 62H240" class="wl" style="stroke-width:1"/>${t[4]()}</svg><h4><span lang="en">${esc(t[0])}</span> <span class="ab">${esc(t[1])}</span><br>${esc(t[2])}</h4><p>${esc(t[3])}</p></div>`).join('')+'</div>'});
}
