/* BRiDGE — film, schémas au trait et liens internes (26/12/2026). Chargé après site-v2.js ; l'en-tête est animé par site-v2-pages.js. */
(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const R=$('#v-bridge');if(!R)return;const touch=matchMedia('(hover:none) and (pointer:coarse)').matches,reduced=matchMedia('(prefers-reduced-motion: reduce)').matches,hd=$('#hd'),mq=matchMedia('(max-width:760px)');
/* plein écran au double-tap (écrans tactiles) */
const fs=el=>{const d=document;if(d.fullscreenElement||d.webkitFullscreenElement){(d.exitFullscreen||d.webkitExitFullscreen).call(d);return}
  const v=el.tagName==='VIDEO'?el:null;if(el.requestFullscreen)el.requestFullscreen().catch(()=>{});else if(el.webkitRequestFullscreen)el.webkitRequestFullscreen();else if(v&&v.webkitEnterFullscreen)v.webkitEnterFullscreen()};
const dbl=(el,target)=>{let t=0;el.addEventListener('touchend',e=>{const n=Date.now();if(n-t<320){e.preventDefault();fs(target||el);t=0}else t=n},{passive:false});el.addEventListener('dblclick',()=>fs(target||el))};
/* film */
const D=$('#bm-film'),F=$('#bm-film video');let prior=null;
if(D&&F){$$('[data-bm-film]',R).forEach(b=>b.addEventListener('click',()=>{prior=b;if(D.showModal)D.showModal();else D.setAttribute('open','');document.documentElement.style.overflow='hidden';window.lenis&&window.lenis.stop();
    if(F.getAttribute('src')){F.play().catch(()=>{});return}
    if(!F._ld){F._ld=1;const n=+F.dataset.parts||0,box=D.querySelector('.bm-film-ld');box&&(box.hidden=false);
      const get=n?Promise.all(Array.from({length:n},(_,i)=>fetch(F.dataset.src.replace('{i}',i)).then(r=>{if(!r.ok)throw r.status;return r.arrayBuffer()}))).then(bs=>URL.createObjectURL(new Blob(bs,{type:'video/mp4'}))):Promise.resolve(F.dataset.src);
      get.then(u=>{F.src=u;F.load();box&&(box.hidden=true);if(D.open)F.play().catch(()=>{})}).catch(()=>{F._ld=0;box&&(box.textContent=box.dataset.err)})}}));
  $('.bm-film-x',D).addEventListener('click',()=>D.close());D.addEventListener('click',e=>{if(e.target===D)D.close()});
  D.addEventListener('close',()=>{F.pause();document.documentElement.style.overflow='';window.lenis&&window.lenis.start();prior&&prior.focus({preventScroll:true})});
  if(touch)dbl(F)}
/* cadrage des schémas : libellés verticaux sur téléphone */
const hx=$('.bxs',R),sp=$('.bqs-p',R),sc=$('.bqs-c',R),st=$('.bqs-t',R);
const fit=()=>{const m=mq.matches;hx.setAttribute('viewBox','30 160 1540 270');sp.setAttribute('viewBox',m?'60 40 1480 860':'0 40 1600 370');sc.setAttribute('viewBox',m?'60 0 1480 1060':'0 0 1600 580')};fit();mq.addEventListener('change',()=>setTimeout(fit,0));
/* liens internes */
const go=y=>{if(window.lenis&&window.lenis.scrollTo)window.lenis.scrollTo(y,{duration:1.1});else scrollTo({top:y,behavior:reduced?'auto':'smooth'})};
R.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const t=$(a.getAttribute('href'));if(!t)return;e.preventDefault();e.stopPropagation();
  if(a.dataset.case){const c=$$('.bpc-r',t)[+a.dataset.case];if(c&&!c.classList.contains('open'))$('.bpc-h',c).click()}
  const ty=t.getBoundingClientRect().top+scrollY;go(ty-(ty>scrollY+5||!hd?0:hd.offsetHeight)+1);history.replaceState(null,'',a.getAttribute('href'))},true);
/* piliers : le pilier survolé passe en orange dans le schéma */
const PL=$$('.bqp>div',R),TG=$$('[data-k]',st),hot=k=>{PL.forEach((p,i)=>p.classList.toggle('on',i===k));TG.forEach(g=>g.classList.toggle('on',+g.dataset.k===k))};
[...PL,...TG].forEach(e=>{e.addEventListener('mouseenter',()=>hot(+e.dataset.k));e.addEventListener('mouseleave',()=>hot(-1));e.addEventListener('click',()=>hot(+e.dataset.k))});
const sq=$('.sq',sp),mk=$$('.mk',sp);
if(typeof gsap==='undefined'||typeof ScrollTrigger==='undefined'||reduced){sq.style.display='none';return}
/* en-tête : la promesse s'efface avec le pont */
gsap.matchMedia().add('(min-width:761px)',()=>{gsap.fromTo($('.bqh',R),{y:0},{y:-40,ease:'none',scrollTrigger:{trigger:$('.bxh',R),start:'top top',end:'bottom top',scrub:true}})});
/* photos : dévoilées de gauche à droite */
$$('.bqi-f',R).forEach(f=>gsap.fromTo(f,{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0% 0 0)',duration:1.2,ease:'power3.inOut',clearProps:'clipPath',scrollTrigger:{trigger:f,start:'top 85%'}}));
/* le constat : la connaissance s'affaiblit à chaque passage */
{const N=$$('.nd',sp),G=$$('.gv',sp),tl=gsap.timeline({paused:true}),L=mk.map(p=>p.getTotalLength());
 mk.forEach((p,i)=>gsap.set(p,{strokeDasharray:L[i]+1,strokeDashoffset:L[i]+1}));gsap.set(N,{scale:0,transformOrigin:'50% 50%'});gsap.set(G,{scaleX:0,transformOrigin:'0 50%'});gsap.set(sq,{opacity:0});
 tl.from($('.dk',sp),{scaleX:0,transformOrigin:'0 50%',duration:1,ease:'power3.inOut'},0).to(N[0],{scale:1,duration:.4,ease:'back.out(2)'},.8).to(G[0],{scaleX:1,duration:.6,ease:'power2.out'},.8).set(sq,{opacity:1},1.2);
 let t=1.2;mk.forEach((p,i)=>{const s={v:0},d=.75+i*.07;tl.to(s,{v:1,duration:d,ease:'sine.inOut',onUpdate:()=>{const q=p.getPointAtLength(L[i]*s.v),z=1-(i+s.v)*.13;p.style.strokeDashoffset=(L[i]+1)*(1-s.v);sq.setAttribute('transform',`translate(${q.x} ${q.y}) scale(${z})`)}},t);t+=d;
  tl.to(N[i+1],{scale:1,duration:.3,ease:'back.out(2)'},t-.05).to(G[i+1],{scaleX:1,duration:.5,ease:'power2.out'},t-.05)});
 tl.to(sq,{opacity:0,duration:.6},t);
 ScrollTrigger.create({trigger:sp,start:'top 78%',onEnter:()=>tl.restart(),onEnterBack:()=>tl.restart(),end:'bottom top'})}
/* trois piliers : les triangles se rejoignent, la qualité apparaît au centre */
{const P=$$('.tp',st),Q=$('.tq',st);gsap.timeline({scrollTrigger:{trigger:st,start:'top 72%'}})
 .from(P,{opacity:0,x:(i,e)=>+e.dataset.x*1.2,y:(i,e)=>+e.dataset.y*1.2,duration:1,ease:'power3.out',stagger:.18})
 .from(Q,{opacity:0,scale:.2,transformOrigin:'50% 34%',duration:.9,ease:'power3.out'},'-=.2');
 gsap.from(PL,{opacity:0,y:36,duration:1,ease:'power3.out',stagger:.12,scrollTrigger:{trigger:$('.bqp',R),start:'top 85%'}})}
/* mémoire commune : échanges dans les deux sens */
{const F=$$('.fl',sc),fx=$('.fx',sc),L=F.map(p=>p.getTotalLength()),A=[];let vis=false,ready=false;
 F.forEach((p,i)=>{for(let k=0;k<4;k++){const up=k%2===0,r=document.createElementNS('http://www.w3.org/2000/svg','rect');r.setAttribute('class',up?'up':'dn');fx.appendChild(r);A.push({r,i,up,o:(k*.25+i*.137)%1})}});gsap.set(fx,{opacity:0});
 F.forEach((p,i)=>gsap.set(p,{strokeDasharray:L[i]+1,strokeDashoffset:L[i]+1}));const w=$('.dk2',sc);
 gsap.timeline({scrollTrigger:{trigger:sc,start:'top 75%'},onComplete:()=>ready=true})
  .from([$('.dk',sc),w],{scaleX:0,transformOrigin:'0 50%',duration:1.3,ease:'power3.inOut',stagger:.15},0).from($('.tr',sc),{opacity:0,duration:.8},.9)
  .from($$('.nd',sc),{scale:0,transformOrigin:'50% 50%',duration:.4,ease:'back.out(2)',stagger:.07},.8)
  .to(F,{strokeDashoffset:0,duration:1.1,ease:'power2.inOut',stagger:.05},1.2).from($$('.tg path',sc),{opacity:0,scale:.85,transformOrigin:'50% 60%',duration:.8,ease:'power3.out',stagger:.2},1.9).to(fx,{opacity:1,duration:.6},2.4);
 new IntersectionObserver(es=>vis=es[0].isIntersecting).observe(sc);
 gsap.ticker.add(t=>{if(!vis)return;const z=mq.matches?16:8;for(const a of A){let v=(t*.16+a.o)%1;const e=Math.min(1,v*8,(1-v)*8);if(a.up)v=1-v;const q=F[a.i].getPointAtLength(L[a.i]*v);a.r.setAttribute('x',q.x-z/2);a.r.setAttribute('y',q.y-z/2);a.r.setAttribute('width',z);a.r.setAttribute('height',z);a.r.setAttribute('opacity',e)}})}
/* mémoire du projet : les deux filets avancent avec le défilement */
$$('.bqr i',R).forEach(i=>gsap.fromTo(i,{'--p':0},{'--p':1,ease:'none',scrollTrigger:{trigger:i,start:'top 88%',end:'top 40%',scrub:.6}}));
requestAnimationFrame(()=>ScrollTrigger.refresh());
})();
