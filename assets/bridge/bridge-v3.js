/* BRiDGE — comportements de la page reprise de la maquette (26/12/2026) : film, animations vidéo,
   triangles, navigation de page. Détection de l'appareil et double-tap = plein écran sur les vidéos tactiles. */
(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const R=$('#v-bridge');if(!R)return;const EN=document.documentElement.lang==='en';
const T=EN?{play:'Play the animation',pause:'Pause the animation',tplay:'Play the triangle animation',tpause:'Pause the triangle animation'}
          :{play:'Lire l’animation',pause:'Mettre en pause l’animation',tplay:'Lire l’animation des triangles',tpause:'Mettre en pause l’animation des triangles'};
/* appareil */
const touch=matchMedia('(hover:none) and (pointer:coarse)').matches,w=Math.min(screen.width,screen.height);
const dev=touch?(w<600?'phone':'tablet'):'desktop';document.documentElement.classList.add('bm-'+dev);
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* hauteur de l'en-tête du site : ouverture et navigation collante */
const hd=$('#hd'),nav=$('.bm-snav',R);
const place=()=>{if(!hd)return;const h=hd.offsetHeight;R.style.setProperty('--bm-hd',h+'px');R.style.setProperty('--bm-nav-top',(hd.classList.contains('mn')?0:h)+'px')};
place();addEventListener('resize',place);hd&&new MutationObserver(place).observe(hd,{attributes:true,attributeFilter:['class']});
/* promesse */
const pr=$('.bm-promise',R);if(pr&&!reduced&&'IntersectionObserver' in window){pr.classList.add('bm-rv');const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){pr.classList.add('bm-in');io.disconnect()}}),{threshold:.12});io.observe(pr)}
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
/* animations vidéo */
const V=$$('.bm-scene',R);
const load=v=>{if(!v.getAttribute('src')){v.src=v.dataset.src;v.load()}},play=v=>{load(v);v.play().catch(()=>{})};
V.forEach(v=>{const b=$('.bm-ctl',v.closest('figure'));
  v.addEventListener('play',()=>{b.classList.add('on');b.setAttribute('aria-label',T.pause)});
  v.addEventListener('pause',()=>{b.classList.remove('on');b.setAttribute('aria-label',T.play)});
  b.addEventListener('click',()=>{if(v.paused){v.dataset.up='0';play(v)}else{v.dataset.up='1';v.pause()}});if(touch)dbl(v)});
if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting&&e.intersectionRatio>=.38){if(!reduced&&v.dataset.up!=='1')play(v)}else v.pause()}),{threshold:[0,.38]});V.forEach(v=>io.observe(v))}
/* triangles */
const TF=$('.bm-tri',R);if(TF){const c=$('.bm-ctl',TF);let up=false;
  const on=m=>{if(m)TF.classList.add('asked');TF.classList.add('run');TF.classList.remove('pause');c.classList.add('on');c.setAttribute('aria-label',T.tpause)};
  const off=()=>{TF.classList.add('pause');c.classList.remove('on');c.setAttribute('aria-label',T.tplay)};
  c.addEventListener('click',()=>{if(c.classList.contains('on')){up=true;off()}else{up=false;on(true)}});
  if('IntersectionObserver' in window)new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&e.intersectionRatio>=.18){if(!up&&(!reduced||TF.classList.contains('asked')))on()}else if(TF.classList.contains('run'))off()}),{threshold:[0,.18]}).observe(TF);else if(!reduced)on()}
/* navigation de page */
if(nav){const L=$$('a',nav),S=L.map(a=>$(a.getAttribute('href'))).filter(Boolean);
  const off=()=>(parseFloat(getComputedStyle(R).getPropertyValue('--bm-nav-top'))||0)+nav.offsetHeight+8;
  const upd=()=>{let k=-1;S.forEach((s,i)=>{if(s.getBoundingClientRect().top<=off()+60)k=i});L.forEach((a,i)=>{const o=i===k;a.classList.toggle('on',o);o?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current');if(o&&nav.firstElementChild.scrollWidth>nav.firstElementChild.clientWidth){const p=nav.firstElementChild;p.scrollLeft+=(a.offsetLeft-p.scrollLeft)-(p.clientWidth-a.offsetWidth)/2}})};
  addEventListener('scroll',upd,{passive:true});upd()}
/* défilement fluide des liens internes (avec ou sans barre de page) */
R.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const t=$(a.getAttribute('href'));if(!t)return;e.preventDefault();e.stopPropagation();
    const ty=t.getBoundingClientRect().top+scrollY,down=ty>scrollY+5,y=ty-(nav?nav.offsetHeight:0)-(down||!hd?0:hd.offsetHeight)+1;
    if(window.lenis&&window.lenis.scrollTo)window.lenis.scrollTo(y,{duration:1.1});else scrollTo({top:y,behavior:reduced?'auto':'smooth'});history.replaceState(null,'',a.getAttribute('href'))},true);
})();
