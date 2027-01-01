/* Builds the page from content.js. No library, no loop: work happens only while the visitor scrolls. */
{
const $=i=>document.getElementById(i),C=window.CONTENT,esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const MAIL='h.ahmed.energy@gmail.com',LI='https://www.linkedin.com/in/hamzah-ahmed-100405112/',FILES=['Hamzah_Ahmed_CV_EN.pdf','Hamzah_Ahmed_Lebenslauf_DE.pdf'];
const SIZE={tool:[2400,1340],costing:[1800,664],kpi:[1800,911],microgrid:[1900,1026],supermarket:[1900,1049],ccpp:[1900,1052],orc:[1900,1039],heatpump:[1900,1039]},CALM=matchMedia('(prefers-reduced-motion:reduce)').matches;
let L=(navigator.language||'').toLowerCase().startsWith('de')?1:0,PICS=[],links=[],secs=[],cards=[],darks=[];
const T=a=>esc(a[L]),P=(a,i)=>esc(a[i+L]);
const shot=(n,t)=>{PICS.push([n,t]);return`<button class="shot s-${n}" data-pic="${PICS.length-1}" aria-label="${T(C.ui.open)}: ${t}"><img src="assets/${n}.webp" width="${SIZE[n][0]}" height="${SIZE[n][1]}" alt="${t}" loading="lazy" decoding="async"></button>`};
const chap=(a,b)=>`<p class="chap"><b>${T(a)}</b>${b?`<span>${T(b)}</span>`:''}</p>`;
const top=o=>`<div class="top">${chap(o.name,o.tag)}<h2>${T(o.h)}</h2>${o.p?`<p class="p">${T(o.p)}</p>`:''}</div>`;
const next=id=>`<a class="next" href="#${id}"><span>${T(C.next[id])}</span><i aria-hidden="true"></i></a>`;
const eye=CALM||!window.IntersectionObserver?null:new IntersectionObserver(onSeen,{rootMargin:'0px 0px -7% 0px'});
function render(){
  document.documentElement.lang=L?'de':'en';PICS=[];const h=C.hero,t=C.thesis,p=C.project,k=C.work,m=C.more,a=C.about;
  $('nav').innerHTML=`<b>Hamzah Ahmed</b><span class="bat" aria-hidden="true"><span><i></i></span></span>${C.nav.map(n=>`<a href="#${n[0]}">${P(n,1)}</a>`).join('')}<span class="lang" role="group" aria-label="Language"><button data-lang="0" aria-pressed="${!L}" aria-label="English">EN</button><button data-lang="1" aria-pressed="${!!L}" aria-label="Deutsch">DE</button></span><button class="btn" data-cv>${T(C.ui.cv)}</button>`;
  $('main').innerHTML=`<div class="sky" data-dark><section class="hero w"><div><h1>${T(h.h)}<span><mark>${T(h.sub)}</mark></span></h1><p class="who">${T(h.who)}</p></div><div class="me"><img src="assets/portrait.webp" width="1500" height="1554" alt="Hamzah Ahmed"></div><div class="intro glass"><dl class="facts">${h.facts.map(f=>`<div><dt>${P(f,0)}</dt><dd>${P(f,2)}</dd></div>`).join('')}</dl><p class="say">${C.say[L].split(' ').map((x,i)=>`<span style="--i:${i}">${esc(x)}</span>`).join(' ')}</p></div></section>${next('thesis')}</div>`
  +`<section class="sec dawn" id="thesis"><div class="w">${top(t)}<p class="lead">${T(t.lead)}</p><ul class="q">${t.q.map(q=>`<li><div><small>${P(q,2)}</small><h3>${P(q,0)}</h3></div><p>${P(q,4)}</p></li>`).join('')}</ul><p class="note">${T(t.end)}</p>${next('project')}</div></section>`
  +`<section class="dark sec" id="project" data-dark><div class="w">${top(p)}<div class="grow">${shot('tool',T(p.alt))}</div><p class="cap">${T(p.cap)}</p><div class="n">${p.n.map(n=>`<div><strong>${P(n,0)}</strong><p>${P(n,2)}</p></div>`).join('')}</div>${next('work')}</div></section>`
  +`<section class="sec w" id="work">${top(k)}<div class="big"><strong>${T(k.num)}</strong><div><span>${T(k.numt)}</span><ul class="names">${k.names.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div></div>${k.tools.map(s=>`<div class="tool"><div><h3>${P(s,1)}</h3><p class="p">${P(s,4)}</p></div><div class="grow">${shot(s[0],P(s,1))}</div><p class="cap">${esc(s[3])}. ${T(k.cap)}</p></div>`).join('')}${next('more')}</section>`
  +`<section class="stack sec" id="more"><div class="w">${top(m)}<ol>${m.items.map(s=>`<li class="card"><div><h3>${P(s,1)}<small>${P(s,3)}</small></h3><p>${P(s,5)}</p></div>${shot(s[0],P(s,1))}</li>`).join('')}</ol>${next('about')}</div></section>`
  +`<section class="sec w about" id="about"><div>${chap(a.h)}<ol class="rows">${a.rows.map(r=>`<li><time>${esc(r[0])}</time><b>${P(r,1)}</b><span>${P(r,3)}</span></li>`).join('')}</ol></div><div>${chap(a.kit)}<ul class="kit">${a.tools.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div></section>`
  +`<section class="end" id="contact">${next('talk')}<div class="w"><h2 id="talk">${T(C.end.h)}</h2><p class="p">${T(C.end.p)}</p><p class="acts"><a class="btn light" href="mailto:${MAIL}">${MAIL}</a><a class="btn line" href="${LI}" target="_blank" rel="noopener">LinkedIn</a></p></div></section>`;
  links=[...document.querySelectorAll('nav a')];secs=links.map(a=>$(a.hash.slice(1)));cards=[...document.querySelectorAll('.card')];darks=[...document.querySelectorAll('[data-dark],.end')];
  document.querySelectorAll('.top,.q li,.grow,.n>div,.big,.tool>div:first-child,.about>div').forEach(e=>{if(eye){e.classList.add('in');eye.observe(e)}});
  fit();
}
function onSeen(l){for(const x of l)if(x.isIntersecting){x.target.classList.add('on');eye.unobserve(x.target)}}
/* ---------- scrolling ---------- */
let H=innerHeight,wide=true,due=0;
function fit(){H=innerHeight;wide=innerWidth>860;cards.forEach(c=>c.style.setProperty('--top',Math.min(88,H-c.offsetHeight-20)+'px'));draw()}  // a tall panel scrolls to its end before the next one covers it
const cl=x=>Math.min(1,Math.max(0,x));
function draw(){due=0;
  const y=scrollY,max=document.documentElement.scrollHeight-H;$('nav').style.setProperty('--p',(.06+.94*cl(y/max)).toFixed(3));
  const at=45;document.body.classList.toggle('on-dark',darks.some(d=>{const r=d.getBoundingClientRect(),f=d.matches('.sky')?.87:1,s=d.matches('.end')?r.height*.42:0;return r.top+s<=at&&r.top+r.height*f>at}));
  const now=secs.findLastIndex(s=>s.getBoundingClientRect().top<H*.4),gone=$('contact').getBoundingClientRect().top<H*.4;links.forEach((a,i)=>i===now&&!gone?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));
  if(CALM)return;
  if(wide){const tp=cards.map(c=>c.getBoundingClientRect());cards.forEach((c,i)=>{const n=tp[i+1];if(n&&tp[i].top<H)c.style.setProperty('--k',(1-.03*cl((tp[i].bottom-n.top)/tp[i].height)).toFixed(4))})}
}
const ask=()=>{if(!due)due=requestAnimationFrame(draw)};
addEventListener('scroll',ask,{passive:true});addEventListener('resize',fit);document.addEventListener('load',fit,true);if(document.fonts)document.fonts.ready.then(fit);
/* ---------- language, CV, pictures ---------- */
const dlg=$('dlg');let cur=0;
const show=i=>{cur=(i+PICS.length)%PICS.length;const q=PICS[cur];dlg.className='view';dlg.innerHTML=`<button data-x aria-label="${T(C.ui.close)}"><img src="assets/${q[0]}.webp" alt="${q[1]}"></button><div><button data-go="-1" aria-label="${T(C.ui.prev)}">←</button><span>${q[1]}</span><button data-go="1" aria-label="${T(C.ui.next)}">→</button></div>`;if(!dlg.open)dlg.showModal()};
async function getCV(i){ // only for the preview inside Claude, the real website uses the PDF files directly
  if(!window.CVDATA)await new Promise((ok,no)=>{const s=document.createElement('script');s.src='cvdata.js';s.onload=ok;s.onerror=no;document.head.append(s)});
  const d=await window.claude.use('downloads');if(!d)throw 0;await d.save({filename:FILES[i],data:Uint8Array.from(atob(window.CVDATA[FILES[i]]),c=>c.charCodeAt(0))});dlg.close()}
addEventListener('click',e=>{
  if(e.target===dlg)return dlg.close();const b=e.target.closest('button,a');if(!b)return;const d=b.dataset;
  if(d.lang){const secs=()=>[...$('main').children],i=Math.max(0,secs().findLastIndex(s=>s.getBoundingClientRect().top<H/2)),r=secs()[i].getBoundingClientRect(),k=r.top/r.height;L=+d.lang;render();const q=secs()[i].getBoundingClientRect();scrollTo({top:scrollY+q.top-k*q.height,behavior:'instant'});document.querySelector(`[data-lang="${L}"]`).focus({preventScroll:true})}
  else if('cv' in d){dlg.className='box';dlg.innerHTML=`<h2>${T(C.ui.pick)}</h2><a class="btn" data-f="0" href="${FILES[0]}" download>${T(C.ui.en)}</a><a class="btn" data-f="1" href="${FILES[1]}" download>${T(C.ui.de)}</a><p role="status"></p><button class="x" data-x>${T(C.ui.close)}</button>`;dlg.showModal()}
  else if(d.f){if(window.claude&&window.claude.use){e.preventDefault();getCV(+d.f).catch(()=>{const p=dlg.querySelector('[role=status]');if(p)p.textContent=T(C.ui.failed)})}else setTimeout(()=>dlg.close(),300)}
  else if(d.pic)show(+d.pic);else if(d.go){show(cur+ +d.go);dlg.querySelector(`[data-go="${d.go}"]`).focus()}else if('x' in d)dlg.close()});
addEventListener('keydown',e=>{if(dlg.open&&dlg.className==='view'&&e.key.startsWith('Arrow'))show(cur+(/Right|Down/.test(e.key)?1:-1))});
render();
}
