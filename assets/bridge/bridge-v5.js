/* BRiDGE — schémas au trait et liens internes (26/12/2026). Chargé après site-v2.js ; l'en-tête est animé par site-v2-pages.js. */
(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const R=$('#v-bridge');if(!R)return;const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches,hd=$('#hd'),mq=matchMedia('(max-width:760px)');
/* cadrage des schémas : libellés verticaux sur téléphone */
const hx=$('.bxs',R),sp=$('.bqs-p',R),sc=$('.bqs-c',R);
const fit=()=>{const m=mq.matches;hx.setAttribute('viewBox','30 160 1540 270');sp.setAttribute('viewBox',m?'60 40 1480 860':'0 40 1600 370');sc.setAttribute('viewBox',m?'60 -330 1480 1330':'0 0 1600 490');
 /* téléphone : plaques trois fois plus grandes, les traits partent toujours de leur bord */
 $$('.fl',sc).forEach((p,i)=>{const d=p.dataset.d||(p.dataset.d=p.getAttribute('d'));p.setAttribute('d',m?d.replace(/^M([\d.]+) ([\d.]+)C[\d.]+ /,(_,x,y)=>{const X=800+(x-800)*3;return `M${X} ${-60+(y-106)*3}C${X} `}):d)})};fit();mq.addEventListener('change',()=>setTimeout(fit,0));
/* liens internes */
const go=y=>{if(window.lenis&&window.lenis.scrollTo)window.lenis.scrollTo(y,{duration:1.1});else scrollTo({top:y,behavior:reduced?'auto':'smooth'})};
R.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const t=$(a.getAttribute('href'));if(!t)return;e.preventDefault();e.stopPropagation();
  const ty=t.getBoundingClientRect().top+scrollY;go(ty-(ty>scrollY+5||!hd?0:hd.offsetHeight)+1);history.replaceState(null,'',a.getAttribute('href'))},true);
const PL=$$('.bqp>div',R);
/* experts : volet de trois photos ; la photo visée s'élargit, les deux autres restent accessibles sur le côté ; au doigt, on touche */
if($('.vol',R)){const V=$('.vol',R),B=$$('button',V);let k=-1;const set=n=>{if(n===k)return;k=n;V.classList.toggle('ouv',n>=0);B.forEach((b,i)=>{b.classList.toggle('on',i===n);b.setAttribute('aria-pressed',i===n)})};
 V.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const b=e.target.closest('button');if(b)set(B.indexOf(b))});
 V.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')set(-1)});let pt='';V.addEventListener('pointerdown',e=>pt=e.pointerType);
 B.forEach((b,i)=>{b.addEventListener('click',()=>{if(pt==='mouse')return;set(k===i?-1:i);pt=''});b.addEventListener('blur',()=>{if(k===i&&!V.matches(':hover'))set(-1)})})}
/* un métier survolé s'allume */
{const S=$('.bqs-c'),F=$$('.fl',S),N=$$('.nd',S),L=$$('.lh',S),V=$$('.lv',S),NS='http://www.w3.org/2000/svg';
 const on=k=>{S.classList.toggle('hv',k>=0);[F,N,L,V].forEach(A=>A.forEach((e,i)=>e.classList.toggle('on',i%7===k)));$$('.fx rect',S).forEach((e,i)=>e.classList.toggle('on',Math.floor(i/4)===k))};
 for(let i=0;i<7;i++){const x=130+i*1340/6,r=document.createElementNS(NS,'rect');r.setAttribute('class','hz');r.setAttribute('x',x-111);r.setAttribute('y',270);r.setAttribute('width',222);r.setAttribute('height',700);S.appendChild(r);r.addEventListener('pointerenter',()=>on(i));r.addEventListener('click',()=>on(i))}
 S.addEventListener('pointerleave',()=>on(-1))}
/* les deux phrases s'allument mot à mot au défilement */
{const L=$('.lit');L.innerHTML=L.textContent.trim().split(/\s+/).map(w=>`<span>${w}</span>${/\.$/.test(w)?'<br>':' '}`).join('');const W=$$('span',L);
 const up=()=>{const r=L.getBoundingClientRect();if(!r.height)return;const p=reduced?1:(innerHeight*.86-r.top)/(innerHeight*.42);W.forEach((w,i)=>w.classList.toggle('on',p>(i+.5)/W.length))};addEventListener('scroll',up,{passive:true});up();}
/* cœur : animation d'origine, lancée quand le schéma est à l'écran */
{const T=$('.tro');
 new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(reduced)return;if(v)T.classList.add('go');T.classList.toggle('pause',!v)},{threshold:.18}).observe(T);
 const Q=$$('.bqp>div'),A=$$('[data-t]',T),hot=k=>{A.forEach(g=>g.classList.toggle('on',+g.dataset.t===k));Q.forEach((q,i)=>q.classList.toggle('on',i===k))};
 Q.forEach((q,i)=>{q.addEventListener('mouseenter',()=>hot(i));q.addEventListener('mouseleave',()=>hot(-1))});A.forEach(g=>{g.addEventListener('mouseenter',()=>hot(+g.dataset.t));g.addEventListener('mouseleave',()=>hot(-1))})}
/* cœur : illustrations en nuages de points 3D, comme les applicatifs de Visual Intelligence */
{const T=$('.tro'),D=[[360,206,47,.4],[207,476,63,.42],[513,471,49,.16]],P=[[],[],[]];
 for(let l=0;l<4;l++){const y=.69-l*.46;for(let i=0;i<=20;i++){const u=-.85+i*.085;P[0].push([u,y,-.85,l],[u,y,.85,l],[-.85,y,u,l],[.85,y,u,l])}for(let i=1;i<6;i++)for(let j=1;j<6;j++)P[0].push([-.85+i*.283,y,-.85+j*.283,l])}
 for(let i=0;i<=34;i++)for(let j=0;j<=13;j++){const x=-1+i/17,z=-.75+1.5*j/13;P[1].push([x,.2*Math.sin(3.4*x+1)+.13*Math.cos(4*z)+.06*Math.sin(7*x+5*z),z,0])}
 {const w=y=>.42+.2*(1-(y+.95)/1.9),c=[[-1,-1],[1,-1],[1,1],[-1,1]],seg=(a,b,n)=>{const L=Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]),m=Math.round(L/n);for(let i=0;i<m;i++)P[2].push([a[0]+(b[0]-a[0])*i/m,a[1]+(b[1]-a[1])*i/m,a[2]+(b[2]-a[2])*i/m,0])},at=(k,y)=>[c[k%4][0]*w(y),y,c[k%4][1]*w(y)],Y=[-.95,0,.95];
  for(let k=0;k<4;k++){seg(at(k,Y[0]),at(k,Y[2]),.055);for(let l=0;l<3;l++){seg(at(k,Y[l]),at(k+1,Y[l]),.075);P[2].push([...at(k,Y[l]),1]);if(l<Y.length-1)(l+k)%2?seg(at(k,Y[l]),at(k+1,Y[l+1]),.08):seg(at(k+1,Y[l]),at(k,Y[l+1]),.08)}}}
 P[3]=P[0];D.push([800,106,80,.4]);const K=$('.plq'),E=[...$$('.pts',T),K].map(g=>[$('.p0',g),$('.p1',g),$('.p2',g)]);let t=0,vis=false,vk=false,last=0;
 const draw=()=>{D.forEach(([cx,cy,S,rx],k)=>{if(k===3&&mq.matches){cy=-60;S*=3}if(t&&!(k===3?vk:vis&&!T.classList.contains('pause')))return;const o=['','',''],ry=k===1?.45+Math.sin(t*.5)*.3:t*.42+.6,cr=Math.cos(ry),sr=Math.sin(ry),ca=Math.cos(rx),sa=Math.sin(rx),lay=Math.floor(t*.9)%4,sx=((t*.45)%2.3)-1.15;
   for(const q of P[k]){const X=q[0]*cr+q[2]*sr;let Z=-q[0]*sr+q[2]*cr;Z=-q[1]*sa+Z*ca;const f=3.4/(3.4-Z*.8),hot=k%3===0?q[3]===lay:k===1?Math.abs(q[0]-sx)<.032:q[3]===1,z=(hot?(k===2?3.6:1.7):1.3)*(k===3?(mq.matches?5:1.45):mq.matches?1.35:1);
    o[hot?2:Z>0?1:0]+=`M${(cx+X*S*f-z/2).toFixed(1)} ${(cy-q[1]*ca*S*f+Z*0-(-q[0]*sr+q[2]*cr)*sa*-S*f-z/2).toFixed(1)}h${z}v${z}h-${z}z`}
   o.forEach((d,i)=>E[k][i].setAttribute('d',d))})};
 new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(T);new IntersectionObserver(e=>vk=e[0].isIntersecting).observe($('.bqs-c'));draw();
 const loop=n=>{requestAnimationFrame(loop);if(!(vis||vk)||n-last<33)return;t+=Math.min(.05,(n-last)/1000);last=n;draw()};if(!reduced)requestAnimationFrame(loop)}
/* en-tête : les mots s'allument un par un quand le carré avance */
{const h=$('.bqh h1'),q=$('.bsqr');$$('.r1,.r2',h).forEach(r=>r.innerHTML=r.textContent.trim().split(/\s+/).map(w=>`<span class="m">${w}</span>`).join(' '));const W=$$('.m',h);
 const lit=p=>W.forEach((w,i)=>w.classList.toggle('on',p>=(i+.35)/W.length||i===0)),at=()=>lit((+q.getAttribute('x')+9-230)/1140);
 if(reduced)lit(1);else{at();new MutationObserver(at).observe(q,{attributes:true,attributeFilter:['x']})}}
const sq=$('.sq',sp),mk=$$('.mk',sp);
if(typeof gsap==='undefined'||typeof ScrollTrigger==='undefined'||reduced){sq.style.display='none';return}
/* en-tête : la promesse s'efface avec le pont */
gsap.matchMedia().add('(min-width:761px)',()=>{gsap.fromTo($('.bqh',R),{y:0},{y:-40,ease:'none',scrollTrigger:{trigger:$('.bxh',R),start:'top top',end:'bottom top',scrub:true}})});
/* photos : dévoilées de gauche à droite */
$$('.bqi-f,.cas figure',R).forEach(f=>gsap.fromTo(f,{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0% 0 0)',duration:1.2,ease:'power3.inOut',clearProps:'clipPath',scrollTrigger:{trigger:f,start:'top 85%'}}));
/* le constat : la connaissance s'affaiblit à chaque passage */
{const N=$$('.nd',sp),G=$$('.gv',sp),tl=gsap.timeline({paused:true}),L=mk.map(p=>p.getTotalLength());
 mk.forEach((p,i)=>gsap.set(p,{strokeDasharray:L[i]+1,strokeDashoffset:L[i]+1}));gsap.set(N,{scale:0,transformOrigin:'50% 50%'});gsap.set(G,{scaleX:0,transformOrigin:'0 50%'});gsap.set(sq,{opacity:0});
 tl.from($('.dk',sp),{scaleX:0,transformOrigin:'0 50%',duration:1,ease:'power3.inOut'},0).to(N[0],{scale:1,duration:.4,ease:'back.out(2)'},.8).to(G[0],{scaleX:1,duration:.6,ease:'power2.out'},.8).set(sq,{opacity:1},1.2);
 let t=1.2;mk.forEach((p,i)=>{const s={v:0},d=.75+i*.07;tl.to(s,{v:1,duration:d,ease:'sine.inOut',onUpdate:()=>{const q=p.getPointAtLength(L[i]*s.v),z=1-(i+s.v)*.13;p.style.strokeDashoffset=(L[i]+1)*(1-s.v);sq.setAttribute('transform',`translate(${q.x} ${q.y}) scale(${z})`)}},t);t+=d;
  tl.to(N[i+1],{scale:1,duration:.3,ease:'back.out(2)'},t-.05).to(G[i+1],{scaleX:1,duration:.5,ease:'power2.out'},t-.05)});
 tl.to(sq,{opacity:0,duration:.6},t);
 ScrollTrigger.create({trigger:sp,start:'top 78%',onEnter:()=>tl.restart(),onEnterBack:()=>tl.restart(),end:'bottom top'})}
/* piliers */
{ gsap.from(PL,{opacity:0,y:36,duration:1,ease:'power3.out',stagger:.12,scrollTrigger:{trigger:$('.bqp',R),start:'top 85%'}})}
/* mémoire commune : échanges dans les deux sens */
{const F=$$('.fl',sc),fx=$('.fx',sc),L=F.map(p=>p.getTotalLength()),A=[];let vis=false,ready=false;
 F.forEach((p,i)=>{for(let k=0;k<4;k++){const up=k%2===0,r=document.createElementNS('http://www.w3.org/2000/svg','rect');r.setAttribute('class',up?'up':'dn');fx.appendChild(r);A.push({r,i,up,o:(k*.25+i*.137)%1})}});gsap.set(fx,{opacity:0});
 F.forEach((p,i)=>gsap.set(p,{strokeDasharray:L[i]+1,strokeDashoffset:L[i]+1}));const w=$('.dk2',sc);
 gsap.timeline({scrollTrigger:{trigger:sc,start:'top 75%'},onComplete:()=>ready=true})
  .from(w,{scaleX:0,transformOrigin:'0 50%',duration:1.3,ease:'power3.inOut',stagger:.15},0)
  .from($$('.nd',sc),{scale:0,transformOrigin:'50% 50%',duration:.4,ease:'back.out(2)',stagger:.07},.8)
  .to(F,{strokeDashoffset:0,duration:1.1,ease:'power2.inOut',stagger:.05},1.2).from($('.plq',sc),{opacity:0,duration:1},1.7).to(fx,{opacity:1,duration:.6},2.4);
 mq.addEventListener('change',()=>setTimeout(()=>F.forEach((p,i)=>{L[i]=p.getTotalLength();if(ready)p.style.strokeDasharray='none'}),50));
 new IntersectionObserver(es=>vis=es[0].isIntersecting).observe(sc);
 gsap.ticker.add(t=>{if(!vis)return;const z=mq.matches?16:8;for(const a of A){let v=(t*.16+a.o)%1;const e=Math.min(1,v*8,(1-v)*8);if(a.up)v=1-v;const q=F[a.i].getPointAtLength(L[a.i]*v);a.r.setAttribute('x',q.x-z/2);a.r.setAttribute('y',q.y-z/2);a.r.setAttribute('width',z);a.r.setAttribute('height',z);a.r.setAttribute('opacity',e)}})}
requestAnimationFrame(()=>ScrollTrigger.refresh());
})();
