/* Passe mobile et notes d'intégration d'Alizé (20/12/2026). Chargé après site-v2.js. */
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],EN=document.documentElement.lang==='en',mq=matchMedia('(max-width:760px)'),z=k=>'.'+String(k+1).padStart(2,'0');
/* année du copyright automatique */
$$('.cyear').forEach(e=>e.textContent=new Date().getFullYear());
/* « Fermer » à la place de « Menu » */
/* glisser au doigt */
const swipe=(el,next,prev)=>{if(!el)return;let x0=0,y0=0,on=false;el.addEventListener('touchstart',e=>{const t=e.touches[0];x0=t.clientX;y0=t.clientY;on=true},{passive:true});el.addEventListener('touchend',e=>{if(!on)return;on=false;const t=e.changedTouches[0],dx=t.clientX-x0,dy=t.clientY-y0;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.4)(dx<0?next:prev)()},{passive:true})};
/* Informations légales : rubrique en cours recentrée dans le sommaire horizontal */
{const n=$('#v-legal .lgn');if(n){let last=null;new MutationObserver(()=>{const a=n.querySelector('a.on');if(!a||a===last||!mq.matches)return;last=a;n.scrollTo({left:a.offsetLeft-n.clientWidth/2+a.offsetWidth/2,behavior:'smooth'})}).observe(n,{subtree:true,attributes:true,attributeFilter:['class']})}}
/* Contact : coordonnées après le formulaire sur téléphone */
{const C=$('#v-contact .cxco'),I=$('#v-contact .cxin');if(C&&I){const home=C.parentElement,nx=C.nextSibling;const pl=()=>{if(mq.matches)I.after(C);else home.insertBefore(C,nx)};mq.addEventListener('change',pl);pl()}}
/* filet de sécurité : un grand titre resté masqué 1,2 s après son arrivée à l'écran apparaît quand même */
if(window.IntersectionObserver){const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting||!mq.matches)return;const h=e.target;setTimeout(()=>{if(!h.offsetParent||(window.gsap&&$$('.w>span',h).some(x=>gsap.isTweening(x))))return;const r=h.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;const sp=$$('.w>span',h).filter(x=>{const t=getComputedStyle(x).transform;return t&&t!=='none'&&t!=='matrix(1, 0, 0, 1, 0, 0)'});if(sp.length&&window.gsap)gsap.to(sp,{x:0,y:0,xPercent:0,yPercent:0,duration:.9,stagger:.04,ease:'power3.out'})},h.closest('.hero,.xh,.mbh,.aphw')?7000:1200)}),{threshold:.3});$$('main .split').forEach(h=>io.observe(h))}
/* « Voir plus / Voir moins » */
const more=(A,V)=>{if(!A)return;const K=[...A.children];let open=false;const B=document.createElement('button');B.type='button';B.className='vmore';A.after(B);
  const upd=a=>{const m=mq.matches;K.forEach((e,i)=>e.classList.toggle('vhid',m&&!open&&i>=V));B.innerHTML=open?(EN?'See less':'Voir moins')+'<b>−</b>':(EN?'See more':'Voir plus')+'<b>+</b>';if(a&&open&&window.gsap)gsap.fromTo(K.slice(V),{opacity:0,y:20},{opacity:1,y:0,duration:.6,stagger:.05,ease:'power3.out'});if(window.ScrollTrigger)ScrollTrigger.refresh()};
  B.addEventListener('click',()=>{const t=B.getBoundingClientRect().top;open=!open;upd(1);if(!open)scrollBy(0,B.getBoundingClientRect().top-t)});mq.addEventListener('change',()=>upd());upd()};
more($('#v-apropos .aog'),3);more($('#v-vi .vapp'),4);
/* carrousels de textes (Visual Intelligence « Écouter… », À propos « Un siècle ») */
const carousel=V=>{if(!V)return;const Ws=$$('.vdp-w span',V),W=Ws.map(e=>e.textContent),P=$$('.vdp-t p',V).map(e=>e.innerHTML),n=W.length;
  const M=document.createElement('div');M.className='vdpm';M.innerHTML=`<div class="vdpm-v"><div class="vdpm-tr">${W.map((w,k)=>`<span${k?'':' class="on"'}>${w}</span>`).join('')}</div><button type="button" class="vdpm-p" aria-label="${EN?'Previous':'Précédent'}">←</button><button type="button" class="vdpm-n" aria-label="${EN?'Next':'Suivant'}">→</button></div><div class="vdpm-t">${P.map((t,k)=>`<p${k?'':' class="on"'}>${t}</p>`).join('')}</div><div class="pcnt"><b>.01</b><i></i><span>${z(n-1)}</span></div>`;
  ($('.vdp-s',V)||V).after(M);
  const AV=$('.vdp-s .avn',V),home=AV&&AV.parentElement,nb=AV&&AV.nextSibling;const place=()=>{if(!AV)return;if(mq.matches)$('.vdpm-v',M).after(AV);else if(AV.parentElement!==home)home.insertBefore(AV,nb)};place();mq.addEventListener('change',place);
  const tr=$('.vdpm-tr',M),S=[...tr.children],T=$$('.vdpm-t p',M),bp=$('.vdpm-p',M),bn=$('.vdpm-n',M),vw=$('.vdpm-v',M);let i=0;
  const go=k=>{i=Math.max(0,Math.min(n-1,k));const w=S[i];tr.style.transform=`translateX(${vw.offsetWidth/2-(w.offsetLeft+w.offsetWidth/2)}px)`;S.forEach((e,j)=>e.classList.toggle('on',j===i));T.forEach((e,j)=>e.classList.toggle('on',j===i));if(Ws[i]&&mq.matches)Ws[i].dispatchEvent(new MouseEvent('mouseenter'));$('.pcnt b',M).textContent=z(i);bp.disabled=i===0;bn.disabled=i===n-1};
  const th=()=>{$('.vdpm-t',M).style.height=Math.max(...T.map(e=>e.offsetHeight))+'px'};
  bp.addEventListener('click',()=>go(i-1));bn.addEventListener('click',()=>go(i+1));
  {let x0=0,y0=0,hz=0,b0=0;vw.addEventListener('touchstart',e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY;hz=0;b0=+((tr.style.transform.match(/-?[\d.]+/)||[0])[0]);tr.style.transition='none'},{passive:true});
   vw.addEventListener('touchmove',e=>{const dx=e.touches[0].clientX-x0,dy=e.touches[0].clientY-y0;if(!hz&&Math.abs(dx)>6)hz=Math.abs(dx)>Math.abs(dy)?1:-1;if(hz===1)tr.style.transform=`translateX(${b0+dx}px)`},{passive:true});
   const end=e=>{tr.style.transition='';if(hz!==1){go(i);return}const dx=e.changedTouches[0].clientX-x0,c=vw.offsetWidth/2-(b0+dx);let k=i,best=1e9;S.forEach((w,j)=>{const d=Math.abs(w.offsetLeft+w.offsetWidth/2-c);if(d<best){best=d;k=j}});if(k===i&&Math.abs(dx)>40)k=i+(dx<0?1:-1);go(k)};vw.addEventListener('touchend',end,{passive:true});vw.addEventListener('touchcancel',end,{passive:true})}
  if(window.ResizeObserver)new ResizeObserver(()=>{tr.style.transition='none';go(i);th();tr.offsetWidth;tr.style.transition=''}).observe(M);document.fonts&&document.fonts.ready.then(()=>{go(i);th()});go(0);th()};
carousel($('#v-vi .vdp'));carousel($('#v-apropos .vdp'));
/* EX+ : onglets un à la fois sur téléphone, flèches, compteur, glisser */
setTimeout(()=>{const X=$('#v-explus .xtabs');if(!X)return;const tb=$$('.xtab',X),n=tb.length;
  const N=document.createElement('div');N.className='xtn';N.innerHTML=`<div class="pcnt"><b>.01</b><i></i><span>${z(n-1)}</span></div><button type="button" class="xtp-p" aria-label="${EN?'Previous tab':'Onglet précédent'}">←</button><button type="button" class="xtp-n" aria-label="${EN?'Next tab':'Onglet suivant'}">→</button>`;X.before(N);
  const cur=()=>Math.max(0,tb.findIndex(t=>t.classList.contains('on'))),bp=$('.xtp-p',N),bn=$('.xtp-n',N);
  const sync=()=>{const i=cur();bp.disabled=i===0;bn.disabled=i===n-1;$('b',N).textContent=z(i)};
  const go=k=>{k=Math.max(0,Math.min(n-1,k));if(k!==cur())tb[k].click();setTimeout(sync,30);if(window.gsap&&mq.matches)gsap.fromTo(tb[k],{opacity:0,x:24},{opacity:1,x:0,duration:.5,ease:'power3.out'})};
  bp.addEventListener('click',()=>go(cur()-1));bn.addEventListener('click',()=>go(cur()+1));tb.forEach(t=>t.addEventListener('click',()=>setTimeout(sync,30)));swipe(X,()=>go(cur()+1),()=>go(cur()-1));sync()},0);
/* VI : outils 3 par 3 sur téléphone */
{const T=$('#v-vi .vtools');if(T){const K=[...T.children],P=3,n=Math.ceil(K.length/P);let g=0;const N=document.createElement('div');N.className='vpg';N.innerHTML=`<span class="plk">${EN?'More tools':'Plus d’outils'}</span><button type="button" class="vup" aria-label="${EN?'Previous tools':'Outils précédents'}">↑</button><button type="button" class="vdn" aria-label="${EN?'Next tools':'Outils suivants'}">↓</button><div class="pcnt"><b>.01</b><i></i><span>${z(n-1)}</span></div>`;T.after(N);
  const up=$('.vup',N),dn=$('.vdn',N);const upd=(a,d)=>{if(!mq.matches){K.forEach(e=>{e.style.display='';if(window.gsap)gsap.set(e,{clearProps:'opacity,transform'})});return}g=Math.max(0,Math.min(n-1,g));K.forEach((e,i)=>e.style.display=Math.floor(i/P)===g?'':'none');up.disabled=g===0;dn.disabled=g===n-1;$('b',N).textContent=z(g);if(a&&window.gsap)gsap.fromTo(K.slice(g*P,g*P+P),{opacity:0,y:d*14},{opacity:1,y:0,duration:.7,stagger:.09,ease:'power2.out'});if(window.ScrollTrigger)ScrollTrigger.refresh()};
  up.addEventListener('click',()=>{g--;upd(1,-1)});dn.addEventListener('click',()=>{g++;upd(1,1)});mq.addEventListener('change',()=>upd());upd()}}
/* BRiDGE : compteur des modules sous le slider, à droite */
{const S=$('#v-bridge .life');if(S){const c=$('.lnav .lcnt',S),cl=$('.lclip',S);if(c&&cl){const w=document.createElement('div');w.className='bmcnt';cl.after(w);w.appendChild(c)}}}
/* BRiDGE : en-tête allongé sur téléphone */
{const sv=$('.bxs');if(sv){const N=$$('.nb',sv),T=$$('.wd',sv),vb=sv.getAttribute('viewBox'),ny=N.map(e=>e.getAttribute('y')),tt=T.map(e=>e.getAttribute('transform'));const f=()=>{const m=mq.matches;sv.setAttribute('viewBox',m?'110 160 1380 880':vb);N.forEach((e,k)=>e.setAttribute('y',m?'500':ny[k]));T.forEach((e,k)=>e.setAttribute('transform',m?tt[k].replace(/translate\((\d+) 486\)/,'translate($1 540)'):tt[k]))};f();mq.addEventListener('change',f)}}
/* BRiDGE : modules spéciaux sans survol sur téléphone */
{const X=$('#v-bridge .bsx');if(X){const im=$$('.bsxf img',X),L=$('.bsxl',X),M=$$(':scope>div',L),h=$('.bsxs',L);const W=document.createElement('div');W.className='bsxm';W.innerHTML=(h?`<h3 class="sur bsxs">${h.innerHTML}</h3>`:'')+M.map((m,k)=>`<div class="bsxm-i">${m.innerHTML}</div>`+(im[k]?`<figure><img src="${im[k].getAttribute('src')}" alt="" loading="lazy"></figure>`:'')).join('');X.after(W)}}
/* EXperts : « Partout où vous en avez besoin » en carrousel sur téléphone */
{const X=$('#v-experts .spx');if(X){const T=$$('.spx-row span',X).map(e=>e.textContent),D=$$('.spx-d p',X).map(e=>e.innerHTML),I=$$('.spx-col img',X),n=T.length,h=$('.spx-h',X);
  const S=document.createElement('section');S.className='spm';S.setAttribute('aria-hidden','true');
  S.innerHTML=`<p class="spm-h">${h?(EN?h.innerHTML:h.innerHTML.replace(/<br\s*\/?>/,' ')):''}</p><div class="spm-v"><div class="spm-tr">${I.map(im=>`<figure><img src="${im.getAttribute('src')}" alt="" style="${im.getAttribute('style')||''}" loading="lazy"></figure>`).join('')}</div><button type="button" class="spm-p" aria-label="${EN?'Previous':'Précédent'}">←</button><button type="button" class="spm-n" aria-label="${EN?'Next':'Suivant'}">→</button></div><div class="spm-t">${T.map((t,k)=>`<div class="spm-i${k?'':' on'}"><h4>${t}</h4><p>${D[k]||''}</p></div>`).join('')}</div><div class="spm-cap"><div class="pcnt"><b>.01</b><i></i><span>${z(n-1)}</span></div></div>`;
  X.after(S);const tr=$('.spm-tr',S),F=[...tr.children],it=$$('.spm-i',S),B=$('.spm-cap b',S),P=$('.spm-p',S),N=$('.spm-n',S);let i=0;
  const go=k=>{i=Math.max(0,Math.min(n-1,k));const W=F[0].offsetWidth,G=parseFloat(getComputedStyle(tr).columnGap)||0;tr.style.transform=`translateX(${(innerWidth-W)/2-i*(W+G)}px)`;F.forEach((f,j)=>f.classList.toggle('on',j===i));it.forEach((e,j)=>e.classList.toggle('on',j===i));B.textContent=z(i);P.disabled=i===0;N.disabled=i===n-1};
  P.addEventListener('click',()=>go(i-1));N.addEventListener('click',()=>go(i+1));addEventListener('resize',()=>go(i));swipe($('.spm-v',S),()=>go(i+1),()=>go(i-1));go(0);
  const th=()=>{$('.spm-t',S).style.height=Math.max(...it.map(e=>e.offsetHeight))+'px'};th();if(window.ResizeObserver)new ResizeObserver(()=>{th();go(i)}).observe(S);document.fonts&&document.fonts.ready.then(th)}}
/* EXperts : expertises couvertes 3 à la fois sur téléphone */
{const D=$('#domains'),N=$('.dnav');if(D&&N){const P=3,up=$('.dup',N),dn=$('.ddn',N);let g=0;
  const upd=(a,d)=>{const k=[...D.children],n=Math.ceil(k.length/P);if(!mq.matches){k.forEach(e=>e.style.display='');return}g=Math.max(0,Math.min(n-1,g));k.forEach((e,i)=>e.style.display=Math.floor(i/P)===g?'':'none');up.disabled=g===0;dn.disabled=g===n-1;$('.dcur',N).textContent=z(g);$('.dtot',N).textContent=z(n-1);if(a&&window.gsap)gsap.fromTo(k.slice(g*P,g*P+P),{opacity:0,y:d*24},{opacity:1,y:0,duration:.6,stagger:.07,ease:'power3.out'});if(window.ScrollTrigger)ScrollTrigger.refresh()};
  up.addEventListener('click',()=>{g--;upd(1,-1)});dn.addEventListener('click',()=>{g++;upd(1,1)});mq.addEventListener('change',()=>upd());upd()}}
/* BRiDGE (téléphone) : le carré de l'en-tête suit le doigt sur le pont */
{const sv=$('.bxs'),S=sv&&sv.closest('.bxh');if(S){let on=false;const mv=e=>{const c=e.touches[0];sv.dispatchEvent(new MouseEvent('mousemove',{clientX:c.clientX,clientY:c.clientY}))};
  /* zone de prise plus haute que le pont, pour attraper le carré au doigt */
  S.addEventListener('touchstart',e=>{const r=sv.getBoundingClientRect(),y=e.touches[0].clientY;on=y>r.top-50&&y<r.bottom+40;if(on)mv(e)},{passive:true});S.addEventListener('touchmove',e=>{if(on)mv(e)},{passive:true});S.addEventListener('touchend',()=>on=false,{passive:true})}}
if(window.ScrollTrigger)setTimeout(()=>ScrollTrigger.refresh(),400);
})();
