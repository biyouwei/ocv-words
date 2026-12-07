{
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const only=new URLSearchParams(location.search).get('only');
const items=SV.items.filter(o=>!only||o.id===only);
const by={};let figN=0,termN=0,html='',open=false;const parts=[],index=[];
const row=(k,label,t,hasPlace)=>{const [en,ab,zh,note]=t,ipa=SV.say?SV.say(en):'';const sayBtn=`<button type="button" class="say" data-say="${esc(en)}" aria-label="${esc('朗读 '+en)}" title="朗读"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/><path class="w" d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"/></svg></button>`;
  return `<div class="row${label==null?' np':''}" ${k?`data-k="${k}"`:''} data-s="${esc([en,ab,zh,note,label].join(' ').toLowerCase())}">`+
    (label==null?'':`<button class="k" ${k&&hasPlace?`data-k="${k}"`:'disabled'} aria-label="${esc('在图上定位 '+en)}">${esc(hasPlace?label:'—')}</button>`)+
    `<div><b lang="en">${esc(en)}</b> ${sayBtn}${ipa?` <span class="ipa" lang="en-fonipa">${esc(ipa)}</span>`:''}${ab?` <span class="ab">${esc(ab)}</span>`:''} <span class="zh">${esc(zh)}</span>${note?`<p>${esc(note)}</p>`:''}</div></div>`;};
for(const o of items){
  if(o.kind==='part'){if(open)html+='</div></section>';open=true;parts.push(o);
    html+=`<section class="band part" id="p-${o.id}"><div class="wrap"><h2>${esc(o.zh)} <span lang="en">${esc(o.en)}</span></h2>`;continue;}
  if(!open){open=true;html+='<section class="band part"><div class="wrap">';}
  if(o.kind==='block'){html+=`<article class="blk" id="s-${o.id}"><h3>${esc(o.title)} <span lang="en">${esc(o.en||'')}</span></h3>${o.intro?`<p class="lead">${esc(o.intro)}</p>`:''}${o.html}</article>`;index.push([o.id,o.title]);continue;}
  if(o.kind==='list'){termN+=o.terms.length;index.push([o.id,o.title]);
    html+=`<article class="lst" id="s-${o.id}"><h3>${esc(o.title)} <span lang="en">${esc(o.en||'')}</span></h3>${o.intro?`<p class="lead">${esc(o.intro)}</p>`:''}<div class="rows">${o.terms.map(t=>row('',null,t,false)).join('')}</div></article>`;continue;}
  // sheet
  figN++;let n=0,co='',rows='';index.push([o.id,'图 '+figN+' '+o.title]);
  o.terms.forEach((t,i)=>{termN++;const k=o.id+'-'+i,pl=t[4],code=t[5];let label='';
    if(pl){label=code||String(++n);by[k]={label,en:t[0],ab:t[1],zh:t[2],ipa:SV.say?SV.say(t[0]):''};
      const list=Array.isArray(pl[0])?pl:[pl];
      for(const p of list){const lead=p.length===4,lx=lead?p[2]:p[0],ly=lead?p[3]:p[1],w=Math.max(23,label.length*8+12);
        co+=`<g class="co" data-k="${k}" tabindex="0" role="button" aria-label="${esc(label+' '+t[0]+' '+t[2])}">`+(lead?`<line x1="${p[0]}" y1="${p[1]}" x2="${lx}" y2="${ly}"/><circle class="tg" cx="${p[0]}" cy="${p[1]}" r="2.5"/>`:'')+`<rect x="${lx-w/2}" y="${ly-11}" width="${w}" height="22" rx="11"/><text x="${lx}" y="${ly+.5}">${esc(label)}</text></g>`;}}
    rows+=row(k,label,t,!!pl);});
  html+=`<article class="sht${o.side?' side':''}" id="s-${o.id}"><header><h3><span class="fno">图 ${figN}</span>${esc(o.title)} <span lang="en">${esc(o.en||'')}</span></h3>${o.intro?`<p class="lead">${esc(o.intro)}</p>`:''}</header>`+
    `<figure><div class="sheet"><svg viewBox="${esc(o.viewBox)}" style="min-width:${o.minWidth||600}px" role="img" aria-label="${esc(o.title+' '+(o.en||''))}">${o.svg}<g class="cos">${co}</g></svg></div><figcaption><span>图 ${figN}</span><span>${esc(o.title)} <span lang="en">${esc(o.en||'')}</span></span><span class="sc">${esc(o.note||'示意，不按比例')}</span></figcaption><p class="hint">← 左右滑动看全图，点编号看英文 →</p></figure>`+
    `<div class="rows">${rows}</div></article>`;
}
if(open)html+='</div></section>';
document.getElementById('main').innerHTML=html;
document.getElementById('stat').textContent=`${figN} 张图纸 · ${termN} 个术语`;
document.getElementById('pnav').innerHTML=parts.map(p=>`<a href="#p-${p.id}">${esc(p.zh)}</a>`).join('');
document.getElementById('toc').innerHTML=index.map(x=>`<a href="#s-${x[0]}">${esc(x[1])}</a>`).join('');
// search
const q=document.getElementById('q'),cnt=document.getElementById('cnt');
const mark=(r,v)=>{if(!v&&!r.dataset.m)return;r.dataset.m=v?'1':'';
  r.querySelectorAll('b,.ab,.zh,p').forEach(el=>{const t=el.dataset.t??(el.dataset.t=el.textContent);if(!v){el.textContent=t;return;}
    const low=t.toLowerCase();let i=0,j,h='';while((j=low.indexOf(v,i))>=0){h+=esc(t.slice(i,j))+'<mark>'+esc(t.slice(j,j+v.length))+'</mark>';i=j+v.length;}
    el.innerHTML=h+esc(t.slice(i));});};
const filter=()=>{const v=q.value.trim().toLowerCase();let shown=0;
  document.querySelectorAll('.co.hit').forEach(e=>e.classList.remove('hit'));
  document.querySelectorAll('#main article').forEach(a=>{const rs=a.querySelectorAll('.row');if(!rs.length){a.hidden=!!v;return;}let any=0;
    rs.forEach(r=>{const ok=!v||r.dataset.s.includes(v);r.hidden=!ok;if(ok){any++;shown++;}mark(r,ok?v:'');if(ok&&v&&r.dataset.k)document.querySelectorAll(`.co[data-k="${r.dataset.k}"]`).forEach(e=>e.classList.add('hit'));});a.hidden=!any;});
  document.querySelectorAll('#main .part').forEach(p=>{p.hidden=!!v&&!p.querySelector('article:not([hidden])');});
  cnt.textContent=v?`找到 ${shown} 条`:'';};
q.addEventListener('input',filter);
{const q0=new URLSearchParams(location.search).get('q');if(q0){q.value=q0;filter();}}
// selection + tip
const tip=document.getElementById('tip');let cur=null,sy=0,lock=0;
const hideTip=()=>{tip.style.display='none';};
const showTip=(k,el)=>{const t=by[k];if(!t||!el)return;
  tip.innerHTML=`<b lang="en">${esc(t.label+' · '+t.en)}</b>${t.ab&&t.ab!==t.label?` <span>(${esc(t.ab)})</span>`:''}${t.ipa?`<span class="ipa" lang="en-fonipa">${esc(t.ipa)}</span>`:''}<span class="z">${esc(t.zh)}</span><span class="tb"><button type="button" data-say="${esc(t.en)}">朗读</button><button type="button" data-go="${k}">查看词条 ↓</button></span>`;
  sy=scrollY;tip.style.display='block';const r=el.getBoundingClientRect(),w=tip.offsetWidth,h=tip.offsetHeight;
  tip.style.left=Math.max(8,Math.min(r.left+r.width/2-w/2,innerWidth-w-8))+'px';
  tip.style.top=(r.top-h-10>8?r.top-h-10:r.bottom+10)+'px';};
const select=k=>{cur=k;document.querySelectorAll('.co.on,.row.on').forEach(e=>e.classList.remove('on'));
  document.querySelectorAll(`.co[data-k="${k}"],.row[data-k="${k}"]`).forEach(e=>e.classList.add('on'));};
// speech
const synth=window.speechSynthesis;let voice=null;
const pickVoice=()=>{const vs=synth.getVoices().filter(v=>/^en/i.test(v.lang));const gb=vs.filter(v=>/en[-_]GB/i.test(v.lang));
  voice=gb.find(v=>/Daniel|Google UK English Male|Serena|Kate|Sonia|Ryan|Libby/i.test(v.name))||gb[0]||vs.find(v=>/en[-_]US/i.test(v.lang))||vs[0]||null;};
if(synth){pickVoice();synth.addEventListener&&synth.addEventListener('voiceschanged',pickVoice);}else document.documentElement.classList.add('nosay');
const speak=(en,btn)=>{if(!synth)return;synth.cancel();const u=new SpeechSynthesisUtterance(SV.speakText?SV.speakText(en):en);
  if(!voice)pickVoice();if(voice)u.voice=voice;u.lang=voice?voice.lang:'en-GB';u.rate=.85;
  document.querySelectorAll('.say.on').forEach(b=>b.classList.remove('on'));
  if(btn){btn.classList.add('on');u.onend=u.onerror=()=>btn.classList.remove('on');}
  synth.speak(u);};
document.addEventListener('click',e=>{
  const sb=e.target.closest('[data-say]');
  if(sb){speak(sb.dataset.say,sb.classList.contains('say')?sb:null);return;}
  const go=e.target.closest('#tip [data-go]');
  if(go){const r=document.querySelector(`.row[data-k="${go.dataset.go}"]`);hideTip();if(r){if(r.hidden){q.value='';filter();}r.scrollIntoView({block:'center'});}return;}
  const co=e.target.closest('.co');
  if(co){select(co.dataset.k);showTip(co.dataset.k,co.querySelector('rect'));return;}
  const b=e.target.closest('button.k');
  if(b&&!b.disabled){const k=b.dataset.k;select(k);hideTip();const g=document.querySelector(`.co[data-k="${k}"]`);
    if(g){lock=Infinity;g.scrollIntoView({behavior:'auto',block:'center',inline:'center'});requestAnimationFrame(()=>requestAnimationFrame(()=>{lock=Date.now()+300;if(cur===k)showTip(k,g.querySelector('rect'));}));}return;}
  if(!e.target.closest('#tip'))hideTip();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){hideTip();return;}
  const co=e.target.closest&&e.target.closest('.co');if(co&&(e.key==='Enter'||e.key===' ')){e.preventDefault();select(co.dataset.k);showTip(co.dataset.k,co.querySelector('rect'));}});
addEventListener('scroll',()=>{if(Date.now()>lock&&Math.abs(scrollY-sy)>40)hideTip();},{passive:true});
document.querySelectorAll('.sheet').forEach(s=>s.addEventListener('scroll',()=>{if(Date.now()>lock)hideTip();},{passive:true}));
if(location.hash){const h=document.getElementById(location.hash.slice(1));if(h)h.scrollIntoView();}
}
