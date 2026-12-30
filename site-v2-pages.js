/* Nouveau design MyEOD — comportements propres aux pages Accueil, EXperts, BRiDGE et EX+ (maquette du 16/12/2026). Chargé avant site-v2.js. */
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const G=()=>typeof gsap!=='undefined';
const EN=document.documentElement.lang==='en';
/* ---------- Espaces insécables de la typographie française (maquette du 18/12) ---------- */
if(!EN){const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:n=>/^(SCRIPT|STYLE|TEXTAREA)$/.test(n.parentNode.nodeName)?2:1});let n;while(n=w.nextNode()){const t=n.nodeValue,u=t.replace(/ ([?!;:»])/g,'\u00a0$1').replace(/« /g,'«\u00a0');if(u!==t)n.nodeValue=u}}
/* ---------- EX+ : les trois groupes de profils en onglets ---------- */
{const u0=$("ul.plist[data-xp='x']"),sec=u0&&u0.closest('section');if(sec){const hs=$$('h3.xgh',sec);if(hs.length){
  const bar=document.createElement('div');bar.className='xtabs';bar.setAttribute('role','tablist');const descs=[];
  const pans=hs.map((h,i)=>{const pn=document.createElement('div');pn.className='xtp'+(i?'':' on');pn.setAttribute('role','tabpanel');const ns=[];let n=h.nextElementSibling;while(n&&!n.matches('h3.xgh,.xlinks')){ns.push(n);n=n.nextElementSibling}h.before(pn);const d=ns.find(x=>x.matches('p.bint'));descs.push(d?d.innerHTML:'');ns.forEach(x=>{if(x===d){x.remove();return}x.classList.remove('rv');pn.appendChild(x)});return pn});
  const bs=hs.map((h,i)=>{const b=document.createElement('button');b.type='button';b.className='xtab'+(i?'':' on');b.setAttribute('role','tab');b.setAttribute('aria-selected',i?'false':'true');b.innerHTML='<span class="xtt">'+h.textContent.trim()+'</span><span class="xtd">'+descs[i]+'</span>';bar.appendChild(b);h.remove();return b});
  pans[0].before(bar);
  bs.forEach((b,i)=>b.addEventListener('click',()=>{bs.forEach((x,j)=>{x.classList.toggle('on',j===i);x.setAttribute('aria-selected',j===i)});pans.forEach((p,j)=>p.classList.toggle('on',j===i));typeof ScrollTrigger!=='undefined'&&ScrollTrigger.refresh()}))}}}
/* ---------- BRiDGE : retours d'expérience en accordéon à deux colonnes ---------- */
{const ul=$$('ul.bproj').find(u=>u.querySelector('.bpvf img'));if(ul){const TT=EN?['Offshore oil & gas','Offshore wind']:['Oil & Gas offshore','Éolien offshore'],B=document.createElement('div');B.className='bpc';const MOB=matchMedia('(max-width:760px)').matches;
  [...ul.children].forEach((li,i)=>{const t=li.querySelector('button .t'),lb=t&&t.querySelector('.lbl');let st=t?[...t.childNodes].filter(n=>n!==lb).map(n=>n.textContent).join('').trim():'';if(st&&!/[.!?]$/.test(st))st+='.';
    const list=li.querySelector('ul.bul'),src=li.querySelector('.bpvf img').getAttribute('src');const op=!i&&!MOB;const R=document.createElement('div');R.className='bpc-r'+(op?' open':'');
    R.innerHTML=`<div class="bpc-h" role="button" tabindex="0" aria-expanded="${op}"><div class="bpc-n"><span>.${String(i+1).padStart(2,'0')}</span><span></span></div><h3></h3><span class="bpm" aria-hidden="true"></span></div><div class="bpc-c"><div><div class="bpc-b"><figure class="bpc-f" aria-hidden="true"><img src="${src}" alt="" loading="lazy"></figure><div class="bpc-l"></div></div></div></div>`;
    R.querySelector('.bpc-n span+span').textContent=TT[i]||'';R.querySelector('h3').textContent=st;if(list)R.querySelector('.bpc-l').appendChild(list);B.appendChild(R)});
  ul.before(B);ul.remove();const rs=[...B.children];
  const set=j=>{rs.forEach((r,i)=>{const o=i===j;r.classList.toggle('open',o);r.querySelector('.bpc-h').setAttribute('aria-expanded',o)});clearTimeout(set.t);set.t=setTimeout(()=>{if(typeof ScrollTrigger==='undefined')return;const y=scrollY;ScrollTrigger.refresh();if(Math.abs(scrollY-y)>1)scrollTo(0,y)},900)};
  rs.forEach((r,i)=>{const h=r.querySelector('.bpc-h'),tg=()=>set(r.classList.contains('open')?-1:i);h.addEventListener('click',tg);h.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();tg()}})});
  const al=()=>{const t=B.querySelector('.bpc-n span+span');if(t&&t.offsetWidth)B.closest('main').style.setProperty('--bpi',Math.round(t.getBoundingClientRect().left-B.getBoundingClientRect().left)+'px')};al();addEventListener('resize',al);document.fonts&&document.fonts.ready.then(al);
  const s=document.createElement('small');s.className='bano bano2';s.textContent=EN?'Information identifying stakeholders, vessels and documents has been anonymised.':'Les informations permettant d’identifier les parties prenantes, les navires et les documents ont été anonymisées.';B.after(s);
  const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){B.classList.add('bpc-in');io.disconnect()}},{threshold:.25});io.observe(B)}}

/* ---------- Bandeau des références : défilement continu, glisser à la souris ---------- */
{const mq=$('#mq');if(mq){const u=mq.firstElementChild;mq.appendChild(Object.assign(u.cloneNode(true),{}));mq.lastElementChild.setAttribute('aria-hidden','true');
  let x=0,vel=0,drag=false,hover=false,lx=0,lt=0;const base=RM?0:-.55;$$('img',mq).forEach(i=>i.draggable=false);
  const W=()=>mq.firstElementChild.offsetWidth;
  const frame=()=>{const w=W();if(!drag){vel+=((hover?0:base)-vel)*.06;x+=vel}if(w)x=((x%w)-w)%w;for(const c of mq.children)c.style.transform=`translateX(${x}px)`;requestAnimationFrame(frame)};requestAnimationFrame(frame);
  mq.addEventListener('pointerenter',()=>hover=true);mq.addEventListener('pointerleave',()=>hover=false);
  mq.addEventListener('pointerdown',e=>{drag=true;lx=e.clientX;lt=performance.now();vel=0;mq.setPointerCapture(e.pointerId);mq.classList.add('drag')});
  mq.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-lx,now=performance.now();x+=dx;vel=dx/Math.max(1,(now-lt)/16.7);lx=e.clientX;lt=now});
  const up=()=>{if(!drag)return;drag=false;mq.classList.remove('drag')};mq.addEventListener('pointerup',up);mq.addEventListener('pointercancel',up);
  mq.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){e.preventDefault();x-=e.deltaX}},{passive:false})}}

/* ---------- Sliders du cycle de vie (Accueil) et des modules (BRiDGE) ---------- */
function lifeSlider(S){const tr=$('.track',S),lc=$('.lclip',S),phs=$$('.ph',S),sq=$$('.lsqi img',S),pg=$('.prog',S),bar=$('.prog i',S),cnt=$$('.lcnt b',S),pv=$('.lprev',S),nx=$('.lnext',S),n=phs.length;if(!tr||!n)return;
  let x=0,tx=0,drag=false,lx=0,vx=0,idle=null,sel=0,bk=-1,sx=0,s0=0,last=0,zt=2,bv=1,bt=0;
  const pts=()=>{const o=phs[0].offsetLeft;return phs.map(e=>e.offsetLeft-o)},hi=()=>pts()[n-1],cl=t=>Math.min(hi(),Math.max(0,t));
  const near=()=>{const P=pts();let k=0;P.forEach((p,i)=>{if(Math.abs(p-tx)<Math.abs(P[k]-tx))k=i});return k},snap=()=>{sel=near();tx=pts()[sel]};
  const big=()=>true; /* slider aussi sur téléphone */
  const tick=now=>{requestAnimationFrame(tick);if(!big()){tr.style.transform='';return}
    x+=(tx-x)*.12;if(Math.abs(tx-x)<.1)x=tx;tr.style.transform=`translateX(${-x}px)`;const P=pts();let f=0;for(let i=0;i<n-1;i++){if(P[i+1]>P[i]&&x>=P[i])f=i+Math.min(1,(x-P[i])/(P[i+1]-P[i]))}if(x>=P[n-1]-1)f=Math.max(f,sel);const k=Math.round(f);
    if(k!==bk){bk=k;bt=now}bv=Math.min(1,(now-bt)/700);bv=1-Math.pow(1-bv,3);
    const pr=pg.getBoundingClientRect(),r=phs[k].getBoundingClientRect(),l=Math.max(0,r.left-pr.left),w=Math.max(0,Math.min(pr.width,r.right-pr.left-24)-l);bar.style.width=w+'px';bar.style.transform=`translateX(${l}px) scaleX(${bv})`;
    phs.forEach((e,i)=>e.classList.toggle('on',i<=k));
    if(k!==last&&sq.length){last=k;const im=sq[k];im.style.zIndex=++zt;if(G()){sq.forEach(q=>gsap.killTweensOf(q));gsap.fromTo(im,{clipPath:'inset(0 0 0 100%)',scale:1.12},{clipPath:'inset(0 0 0 0%)',scale:1,duration:.55,ease:'power3.out'})}else{sq.forEach(q=>q.classList.remove('on'));im.classList.add('on')}}
    cnt.forEach(c=>c.textContent='.'+String(k+1).padStart(2,'0'));if(pv){pv.disabled=sel<=0;nx.disabled=sel>=n-1}};
  requestAnimationFrame(tick);
  lc.addEventListener('pointerdown',e=>{if(!big())return;drag=true;lx=sx=e.clientX;vx=0;s0=sel;lc.setPointerCapture(e.pointerId);lc.classList.add('drag')});
  lc.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-lx;lx=e.clientX;vx=dx;tx=cl(tx-dx*1.2);sel=near()});
  const up=()=>{if(!drag)return;drag=false;lc.classList.remove('drag');tx=cl(tx-vx*12);snap();const t=lx-sx;if(Math.abs(t)>40&&sel===s0){sel=Math.max(0,Math.min(n-1,s0+(t<0?1:-1)));tx=pts()[sel]}};
  lc.addEventListener('pointerup',up);lc.addEventListener('pointercancel',up);lc.addEventListener('dragstart',e=>e.preventDefault());
  lc.addEventListener('wheel',e=>{if(!big()||Math.abs(e.deltaX)<=Math.abs(e.deltaY))return;e.preventDefault();tx=cl(tx+e.deltaX);sel=near();clearTimeout(idle);idle=setTimeout(snap,180)},{passive:false});
  const stepTo=d=>{sel=Math.max(0,Math.min(n-1,sel+d));tx=pts()[sel]};if(pv){pv.addEventListener('click',()=>stepTo(-1));nx.addEventListener('click',()=>stepTo(1))}
  addEventListener('resize',()=>{tx=pts()[sel];x=tx})}
$$('.life').forEach(lifeSlider);

/* ---------- EXperts : profils par groupes de 4, ouverture au survol ---------- */
{const box=$('#profiles');if(box){const L=$$(':scope>li',box),N=4;let w=0;const up=$('.pup'),dn=$('.pdn');
  const st=()=>{up.disabled=w<=0;dn.disabled=w+N>=L.length;$('#pcur').textContent='.'+String(Math.floor(w/N)+1).padStart(2,'0');$('#ptot').textContent='.'+String(Math.ceil(L.length/N)).padStart(2,'0')};
  const show=nw=>{const O=L.slice(w,w+N),Nw=L.slice(nw,nw+N);w=nw;st();O.forEach(li=>{li.classList.remove('o');li.classList.add('hx')});Nw.forEach(li=>li.classList.remove('hx'));
    if(G()&&!RM)gsap.fromTo(Nw.map(li=>li.querySelector('button').children),{clipPath:'inset(100% 0% 0% 0%)',y:18},{clipPath:'inset(0% 0% 0% 0%)',y:0,duration:.45,ease:'power2.inOut',stagger:.06,clearProps:'clipPath,transform',onComplete:()=>typeof ScrollTrigger!=='undefined'&&ScrollTrigger.refresh()})};
  L.forEach((li,i)=>{if(i>=N)li.classList.add('hx')});
  if(matchMedia('(hover:hover)').matches)L.forEach(li=>{const b=li.querySelector('button');li.addEventListener('mouseenter',()=>{L.forEach(x=>{if(x!==li){x.classList.remove('o');x.querySelector('button').setAttribute('aria-expanded',false)}});li.classList.add('o');b.setAttribute('aria-expanded',true)});li.addEventListener('mouseleave',()=>{li.classList.remove('o');b.setAttribute('aria-expanded',false)})});
  dn.addEventListener('click',()=>{if(w+N<L.length)show(w+N)});up.addEventListener('click',()=>{if(w>0)show(Math.max(0,w-N))});st()}}

/* ---------- BRiDGE : modules spéciaux, survol = module actif + photo ---------- */
{const L=$$('.bsxl>div'),I=$$('.bsxf img');let a=0;L.forEach((el,k)=>{const on=()=>{if(k===a)return;L[a].classList.remove('on');el.classList.add('on');const im=I[k];I.forEach(x=>{x.style.zIndex=x===im?2:1});if(G()){I.forEach(x=>gsap.killTweensOf(x));gsap.fromTo(im,{clipPath:'inset(0 0 0 100%)',scale:1.08},{clipPath:'inset(0 0 0 0%)',scale:1,duration:.7,ease:'power3.out'})}else{I.forEach(x=>x.classList.remove('on'));im.classList.add('on')}a=k};el.addEventListener('mouseenter',on);el.addEventListener('click',on)})}

/* ---------- Animations GSAP par page (appelées par site-v2.js) ---------- */
/* ================= Pages À propos, Marque blanche, Informations légales (maquette du 18/12) ================= */
const goY=y=>{window.lenis?window.lenis.scrollTo(y,{duration:1.2}):scrollTo({top:y,behavior:RM?'auto':'smooth'})};
/* frise épinglée : rideau noir, puis cinq étapes au défilement */
{const W=$('.aphw'),S=W&&$('.aphy',W);if(S){const ims=$$('.ayi',S),ts=$$('.ayt',S),cols=$$('.ayc>span',S),POS=[[0,1,1,1,1],[0,1,1,1,1],[0,1,2,3,3],[0,1,1,2,3]],v=$('.aphv',S),kb=$('.ayk b',S),up=$('.ayup',S),dn=$('.aydn',S),N=ts.length,C0=.12;let k=-1;
  const vq=v.cloneNode(true);
  /* carré orange : calque à part, au-dessus du titre découpé, pour rester orange plein */
  vq.classList.add('aphvq');v.after(vq);
  /* arrivée : le panneau noir et son titre descendent un peu avant de se poser (valeur en % de la hauteur) */
  const off=S._off={v:0};
  /* années et texte masqués derrière le titre découpé, sinon on les voit à travers les lettres */
  const hid=$$('.ayd,.ayts,.aynv',S);
  const geo=()=>{const r=W.getBoundingClientRect(),top=r.top+scrollY,len=W.offsetHeight-innerHeight;return[top,len]};
  const setK=j=>{if(j===k)return;const o=k;k=j;ims.forEach((im,i)=>{im.classList.toggle('was',i===o&&o>=0);im.classList.toggle('on',i===j)});if(o>=0)setTimeout(()=>ims[o]&&ims[o].classList.remove('was'),1100);ims[j].style.zIndex=2;ims.forEach((im,i)=>{if(i!==j)im.style.zIndex=i===o?1:0});
    ts.forEach((t,i)=>t.classList.toggle('on',i===j));cols.forEach((c,ci)=>c.style.transform=`translateY(${-POS[ci][j]}em)`);kb.textContent='.'+String(j+1).padStart(2,'0');up.disabled=j===0;dn.disabled=j===N-1};
  const upd=()=>{const[top,len]=geo(),p=Math.min(1,Math.max(0,(scrollY-top)/Math.max(1,len)));vq.style.transform=v.style.transform=`translateY(${-Math.min(1,p/C0)*100-off.v}%)`;const oc=String(Math.max(0,Math.min(1,(p/C0-.12)/.2)));hid.forEach(e=>e.style.opacity=oc);setK(Math.min(N-1,Math.max(0,Math.floor((p-C0)/((1-C0)/N)))))};
  const yOf=j=>{const[top,len]=geo();return top+len*(C0+(1-C0)/N*(j+.5))};
  up.addEventListener('click',()=>goY(yOf(Math.max(0,k-1))));dn.addEventListener('click',()=>goY(yOf(Math.min(N-1,k+1))));
  $('.ayx',S).addEventListener('click',()=>{const[top,len]=geo();goY(top+len+innerHeight)});
  addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);setK(0);upd();S._upd=upd}}
/* « Un siècle d'expérience » : le chiffre roule au survol des mots */
{const A=$('.avd');if(A){const box=$('.avn-n',A),ws=$$('.vdp-w span',A),SY=[' ','0','1','2','3','4','5','6','7','8','9','+'];let ds=[];
  const mk=n=>{while(ds.length<n){const d=document.createElement('span');d.className='avn-d';d.innerHTML='<span>'+SY.map(c=>`<i${c==='+'?' class="pl"':''}>${c}</i>`).join('')+'</span>';box.appendChild(d);ds.push(d)}};
  const show=str=>{mk(Math.max(ds.length,str.length));const pad=ds.length-str.length;ds.forEach((d,i)=>{const c=i<pad?' ':str[i-pad];let idx=SY.indexOf(c);if(idx<0)idx=0;d.style.display=i<pad?'none':'';d.firstElementChild.style.transform=`translateY(${-idx}em)`})};
  ws.forEach(w=>{const f=()=>show(w.dataset.n||'');w.addEventListener('mouseenter',f);w.addEventListener('click',f)});show(ws[0].dataset.n)}}
/* fondateurs : « Parcours » ouvre le panneau, un seul à la fois */
{const as=$$('.afd article');as.forEach(a=>{const b=$('.afm',a);b.addEventListener('click',()=>{const o=!a.classList.contains('o');as.forEach(x=>{x.classList.remove('o');$('.afm',x).setAttribute('aria-expanded','false')});a.classList.toggle('o',o);b.setAttribute('aria-expanded',o)})})}
/* offres : filets tracés à l'arrivée à l'écran */
{const as=$$('.aog article');if(as.length){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('ln');io.unobserve(e.target)}}),{threshold:.3});as.forEach((a,i)=>{a.style.transitionDelay='0s';a.style.setProperty('--d',i);io.observe(a)})}}
/* Missions mondiales : les deux mots s'écartent du centre vers les bords, puis l'étoile de pays s'ouvre et tourne (maquette du 21/12) */
{const W=$('.aww');if(W){const e1=$('.aww-w1',W),e2=$('.aww-w2',W),st=$('.aww-st',W),g=$('.aww-g',W);
  /* liste provisoire : à remplacer par la liste réelle */
  const CC=EN?['France','Norway','United Kingdom','Netherlands','Angola','Nigeria','Gabon','Brazil','Guyana','Mexico','Qatar','Saudi Arabia','Malaysia','Indonesia','Australia','Egypt']:['France','Norvège','Royaume-Uni','Pays-Bas','Angola','Nigeria','Gabon','Brésil','Guyana','Mexique','Qatar','Arabie saoudite','Malaisie','Indonésie','Australie','Égypte'];
  const n=CC.length,NS='http://www.w3.org/2000/svg',P=CC.map((c,i)=>{const y=1-2*(i+.5)/n,r=Math.sqrt(1-y*y),th=i*2.39996,L=document.createElement('span'),l=document.createElementNS(NS,'line');L.className='aww-l';L.textContent=c;st.appendChild(L);l.setAttribute('x1',0);l.setAttribute('y1',0);g.appendChild(l);return{x:Math.cos(th)*r,y:y*.85,z:Math.sin(th)*r,L,l}});
  const tilt=-.32,ct=Math.cos(tilt),sn=Math.sin(tilt),cl=v=>Math.min(1,Math.max(0,v)),io=v=>v<.5?2*v*v:1-Math.pow(-2*v+2,2)/2,out=v=>1-(1-v)*(1-v),big=()=>innerWidth>760;
  let vis=false,seen=false,a=0,lt=0,q=null,rm=0;
  new IntersectionObserver(es=>{vis=es[0].isIntersecting;lt=0}).observe(W);
  new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){W.classList.add('in');o.disconnect()}},{rootMargin:'0px 0px -30% 0px'}).observe(W);
  new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){seen=true;o.disconnect()}},{rootMargin:'0px 0px -20% 0px'}).observe(st);
  const draw=(ang,r)=>{const w=st.clientWidth,h=w/2,side=(W.clientWidth-w)/2,ca=Math.cos(ang),sa=Math.sin(ang);
    P.forEach(p=>{const X=p.x*ca+p.z*sa,z=-p.x*sa+p.z*ca,Y=p.y*ct-z*sn,Z=p.y*sn+z*ct,d=(Z+1)/2,vx=X*r*.92,vy=Y*r*.92*.78,op=r*(.18+.82*d);
      p.l.setAttribute('x2',(vx*100).toFixed(2));p.l.setAttribute('y2',(vy*100).toFixed(2));p.l.style.opacity=(op*.55).toFixed(3);
      p.L.style.opacity=op.toFixed(3);p.L.style.transformOrigin=X<0?'right center':'left center';const s=.8+.45*d,lw=(p.w||(p.w=p.L.offsetWidth))*s;let lx=h+vx*h+(X<0?-6:6);lx=X<0?Math.max(lx,lw+10-side):Math.min(lx,w+side-10-lw);p.L.style.transform=`translate(${lx.toFixed(1)}px,${(h+vy*h-7).toFixed(1)}px) translateX(${X<0?'-100%':'0'}) scale(${s.toFixed(3)})`})};
  const loop=now=>{if(!RM)requestAnimationFrame(loop);if(!vis&&!RM)return;const dt=lt?Math.min(50,now-lt):16;lt=now;a+=dt*Math.PI*2/60000;
    if(RM){e1.style.transform=e2.style.transform='';draw(.4,1);return}
    if(!big()){e1.style.transform=e2.style.transform='';if(seen)rm=Math.min(1,rm+dt/1400);draw(a,out(rm));return}
    const p=cl(-W.getBoundingClientRect().top/Math.max(1,W.offsetHeight-innerHeight));q=q===null?p:q+(p-q)*(1-Math.exp(-dt/160));
    const k=1-io(cl(q/.45)),c=W.clientWidth/2,gap=W.clientWidth*.012;
    e1.style.transform=`translate(${((c-gap-e1.offsetLeft-e1.offsetWidth)*k).toFixed(1)}px,-50%)`;e2.style.transform=`translate(${((c+gap-e2.offsetLeft)*k).toFixed(1)}px,-50%)`;
    draw(a+q*Math.PI*.9,out(cl((q-.3)/.4)))};
  requestAnimationFrame(loop);if(RM)addEventListener('resize',()=>draw(.4,1))}}
/* Marque blanche : « MyEOD » se brouille et devient « Votre marque », puis revient */
{const t=$('.mbt');if(t){const A=t.dataset.a,B=t.dataset.b,CH='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';let cur=A;
  const scr=(to,done)=>{const from=cur,len=Math.max(from.length,to.length),t0=performance.now(),D=900;const f=now=>{const p=Math.min(1,(now-t0)/D);let s='';for(let i=0;i<len;i++){const th=i/len*.6+.3;s+=p>=th?(to[i]||''):(i<from.length||i<to.length)?(to[i]===' '?' ':CH[(Math.random()*CH.length)|0]):''}t.textContent=s;if(p<1)requestAnimationFrame(f);else{t.textContent=to;cur=to;done&&done()}};requestAnimationFrame(f)};
  if(!RM){const cyc=()=>setTimeout(()=>scr(B,()=>setTimeout(()=>scr(A,cyc),2200)),1800);cyc()}}}
/* Informations légales : rubrique active dans le sommaire */
{const ls=$$('.lgn a');if(ls.length){const ss=ls.map(a=>$(a.getAttribute('href')));const upd=()=>{let k=0;ss.forEach((s,i)=>{if(s&&s.getBoundingClientRect().top<innerHeight*.35)k=i});ls.forEach((a,i)=>a.classList.toggle('on',i===k))};addEventListener('scroll',upd,{passive:true});upd()}}
window.MYEOD_PAGE=({gsap,ScrollTrigger,E,d,root,VIEW,mouse})=>{
  /* communs */
  $$('.cmp',root).forEach(c=>gsap.timeline({scrollTrigger:{trigger:c,start:'top 80%'}})
    .from($$(':scope>div',c),{opacity:0,y:36,duration:.9,ease:'power3.out',stagger:.18})
    .from($$(':scope>div>span,:scope h3',c),{opacity:0,y:10,duration:.6,ease:'power2.out',stagger:.08},'-=.5')
    .from($$('li',c),{opacity:0,x:-14,duration:.55,ease:'power2.out',stagger:.06},'-=.35'));
  $$('.cols3 .lk a',root).forEach(a=>gsap.from(a,{opacity:0,x:-10,duration:.5,ease:'power2.out',scrollTrigger:{trigger:a,start:'top 92%'}}));
  $$('.scrub',root).forEach(p=>{p.innerHTML=p.textContent.trim().split(/\s+/).map(w=>`<span class="sw">${w}</span>`).join(' ');gsap.fromTo($$('.sw',p),{opacity:.16},{opacity:1,stagger:.08,ease:'none',scrollTrigger:{trigger:p,start:'top 80%',end:'bottom 45%',scrub:true}})});
  $$('.kh.kt',root).forEach(k=>gsap.timeline({scrollTrigger:{trigger:k,start:'top 85%'}}).from($('.kb',k),{scaleY:0,duration:.8,ease:E}).from($('.kp',k),{opacity:0,x:-14,duration:.9,ease:'power3.out'},'-=.45'));

  if(VIEW==='apropos'&&scrollY<innerHeight/2){const S=$('.aphy',root);if(S&&S._off){gsap.fromTo(S._off,{v:17},{v:0,duration:1.6,ease:'power3.inOut',delay:d,onUpdate:S._upd});S._upd();gsap.fromTo($$('.apht',S),{opacity:0},{opacity:1,duration:1.5,ease:'power1.inOut',delay:d+.1})}}
  if(VIEW==='accueil'){
    const hero=$('.hero',root);
    gsap.fromTo('.hero .hph',{clipPath:'inset(100% 0 0 0)'},{clipPath:'inset(0% 0 0 0)',duration:1.4,ease:E,delay:d-.45});
    gsap.fromTo('#heroImg',{scale:1.25},{scale:1.04,duration:3.2,ease:'power3.out',delay:d-.45});
    gsap.from('.hero h1 .w>span',{yPercent:115,duration:1.1,ease:'power3.out',stagger:.05,delay:d,overwrite:true});
    gsap.from('.hero .ex',{opacity:0,duration:1,delay:d+.5});
    gsap.to('.hero .hph',{yPercent:18,ease:'none',scrollTrigger:{trigger:hero,start:'top top',end:'bottom top',scrub:true}});
    gsap.to('.hero .in',{yPercent:-40,opacity:0,ease:'none',scrollTrigger:{trigger:hero,start:'center center',end:'bottom top',scrub:true}});
    const st=$('.stamp',root);if(st){const co=$$('.co',st),tx=$('.tx',st);gsap.timeline({scrollTrigger:{trigger:st,start:'top 85%'}})
      .from(co,{scale:1.6,opacity:0,transformOrigin:'50% 50%',duration:.35,ease:'power2.out',stagger:.04})
      .from(co,{x:i=>[-5,5,5,-5][i],y:i=>[-5,-5,5,5][i],duration:.55,ease:E},'-=.25')
      .from(tx,{opacity:0,y:4,duration:.6,ease:'power2.out'},'-=.3')}
    gsap.from($$('#svcList li',root),{y:60,opacity:0,duration:1,ease:'power3.out',stagger:.08,scrollTrigger:{trigger:'#svcList',start:'top 85%'}});
    const fl=$('#flow');if(fl){const dots=$$(':scope>div',fl);gsap.to('#flow .ln i',{scaleX:1,scaleY:1,ease:'none',scrollTrigger:{trigger:fl,start:'top 75%',end:'bottom 45%',scrub:true,onUpdate:s=>dots.forEach((x,i)=>x.classList.toggle('on',s.progress>=i/(dots.length-1)-.02))}})}
  }

  if(VIEW==='experts'){
    /* nuage de compétences */
    const cloud=$('#cloud');if(cloud){const KW=[...new Set($$('#domains .tags span').map(s=>s.textContent.trim()))];let els=[];
      const build=()=>{const n=innerWidth<700?28:Math.min(52,KW.length);cloud.innerHTML=KW.slice(0,n).map(k=>`<span>${k}</span>`).join('');const hh=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--hdh'))||92,av=(innerHeight-hh)/2-60;
        els=$$('span',cloud).map((el,i)=>{const a=i/n*Math.PI*2*3.1+Math.random()*.4,rx=innerWidth*(.2+Math.random()*.26),ry=av*(.45+Math.random()*.55),z=Math.random();el.style.fontSize=((10+z*11)*(innerWidth<761?.8:1))+'px';const op=+(.25+z*.75).toFixed(2);el.style.opacity=op;return{el,x:Math.cos(a)*rx,y:Math.sin(a)*ry,z,op,p:0,dx:0,dy:0,s:.3,mx:innerWidth*(innerWidth<761?.455:.47),my:av+10}});
        els.forEach(k=>{k.w=k.el.offsetWidth/2+10;k.h=k.el.offsetHeight/2+4});
        const CW=Math.min(200,innerWidth*.34);for(let it=0;it<120;it++){let moved=false;for(let i=0;i<els.length;i++)for(let j=i+1;j<els.length;j++){const A=els[i],B=els[j],ox=A.w+B.w-Math.abs(A.x-B.x),oy=A.h+B.h-Math.abs(A.y-B.y);if(ox>0&&oy>0){moved=true;if(oy<ox){const q=(oy/2+.5)*Math.sign(A.y-B.y||1);A.y+=q;B.y-=q}else{const q=(ox/2+.5)*Math.sign(A.x-B.x||1);A.x+=q;B.x-=q}}}
          for(const k of els){k.x=Math.max(-k.mx+k.w,Math.min(k.mx-k.w,k.x));k.y=Math.max(-k.my,Math.min(k.my,k.y));if(Math.abs(k.x)<CW+k.w&&Math.abs(k.y)<95+k.h){const sx=(CW+k.w-Math.abs(k.x)),sy=(95+k.h-Math.abs(k.y));if(sy<sx||Math.abs(k.x)+sx>k.mx-k.w)k.y+=sy*Math.sign(k.y||1);else k.x+=sx*Math.sign(k.x||1)}}if(!moved)break}
        els.forEach(k=>{k.x=Math.max(-k.mx+k.w,Math.min(k.mx-k.w,k.x))});els.forEach((k,i)=>{gsap.fromTo(k.el,{opacity:0},{opacity:k.op,duration:1.4,ease:'expo.out',delay:d+.15+i*.012});gsap.to(k,{p:1,s:1,duration:1.8,ease:'expo.out',delay:d+.15+i*.012});gsap.to(k,{dx:(Math.random()-.5)*(innerWidth<761?14:40),dy:(Math.random()-.5)*(innerWidth<761?14:30),duration:4+Math.random()*4,yoyo:true,repeat:-1,ease:'sine.inOut',delay:d+1.8})})};
      document.fonts.ready.then(build);let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{d=0;build()},300)});
      gsap.ticker.add(()=>{const [mx,my]=mouse();for(const k of els){const x=(k.x+k.dx-mx*80*k.z)*k.p,y=(k.y+k.dy-my*60*k.z)*k.p;k.el.style.transform=`translate(calc(${x}px - 50%),calc(${y}px - 50%)) scale(${k.s})`}});
      gsap.from('.core',{scale:0,duration:1.2,ease:E,delay:d});
      gsap.to('#cloud',{scale:1.35,opacity:0,ease:'none',scrollTrigger:{trigger:'.xh',start:'top top',end:'bottom top',scrub:true}});
      gsap.to('.core',{yPercent:-30,ease:'none',scrollTrigger:{trigger:'.xh',start:'top top',end:'bottom top',scrub:true}})}
    /* « Partout où vous en avez besoin » : titres qui défilent, visuel qui change */
    gsap.matchMedia().add('(min-width:761px)',()=>{const S=$('.spx',root);if(!S)return;const T=$$('.spx-tr',S),sp=$$('span',T[0]),im=$$('img',S),ds=$$('.spx-d p',S),nb=$('.spx-n>b',S),n=sp.length;let cur=0;
      const pos=()=>{const cx=$('.spx-win',S).getBoundingClientRect().left-S.getBoundingClientRect().left;return{cx,xs:sp.map(e=>cx-e.offsetLeft)}};let Gp=pos();
      const draw=p=>{const f=p*(n-1),i=Math.min(n-2,Math.floor(f)),t=f-i,x=Gp.xs[i]+(Gp.xs[i+1]-Gp.xs[i])*t;gsap.set(T[0],{x});gsap.set(T[1],{x:x-Gp.cx});
        im.forEach((m,k)=>{if(!k)return;const r=Math.max(0,Math.min(1,f-(k-1)));gsap.set(m,{clipPath:`inset(0 0 0 ${(1-r)*100}%)`,scale:1.12-.12*r})});
        const a=Math.round(f);if(a!==cur){cur=a;ds.forEach((q,k)=>q.classList.toggle('on',k===a));nb.textContent='.'+String(a+1).padStart(2,'0')}const pp=$('.spp',S),pn=$('.spn',S);pp.disabled=a<=0;pn.disabled=a>=n-1};
      draw(0);
      const ST=ScrollTrigger.create({trigger:S,start:'top top',end:()=>'+='+innerHeight*.75*(n-1),pin:true,scrub:true,onRefresh(){Gp=pos()},onUpdate:s=>draw(s.progress)});
      const goK=q=>{const k=Math.max(0,Math.min(n-1,cur+q)),y=ST.start+(ST.end-ST.start)*k/(n-1)+1;scrollTo({top:y,behavior:'smooth'})};
      $('.spp',S).onclick=()=>goK(-1);$('.spn',S).onclick=()=>goK(1);
      gsap.from([$('.spx-h',S),$('.spx-d',S)],{opacity:0,y:24,duration:.9,ease:'power3.out',stagger:.1,scrollTrigger:{trigger:S,start:'top 70%'}});
      gsap.fromTo($('.spx-col',S),{clipPath:'inset(100% 0 0 0)'},{clipPath:'inset(0% 0 0 0)',duration:1.1,ease:E,scrollTrigger:{trigger:S,start:'top 60%'}})});
    gsap.from($$('#domains>div',root),{opacity:0,y:24,duration:.9,ease:'power3.out',stagger:.07,scrollTrigger:{trigger:'#domains',start:'top 80%'}});
    gsap.from($$('#profiles>li:not(.hx)',root),{x:-40,opacity:0,duration:.9,ease:'power3.out',stagger:.07,scrollTrigger:{trigger:'#profiles',start:'top 85%'}});
  }

  if(VIEW==='bridge'){
    const S=$('.bxh',root),sv=$('.bxs',S);if(sv){const Gs=$$('.st',sv),A=$$('.ar',sv),sq=$('.bsqr',sv),od=$('.odk',sv),PX=[230,420,610,800,990,1180,1370];
      const ay=x=>{const t=(x-40)/1520;return (1-t)*(1-t)*420+2*(1-t)*t*(-44)+t*t*420};
      $$('.dr',sv).forEach(p=>{const L=p.getTotalLength();gsap.set(p,{strokeDasharray:L,strokeDashoffset:L})});
      const bs={p:0};let bk=-1;
      A.forEach(a=>{const c=a.cloneNode();c.setAttribute('class','oar');sv.insertBefore(c,sq)});
      const OA=$$('.oar',sv);OA.forEach(e=>{e._L=e.getTotalLength();gsap.set(e,{strokeDasharray:e._L,strokeDashoffset:e._L})});
      let litK=-1;const lit=k=>{if(k===litK)return;const pv=litK;litK=k;if(pv>0)gsap.to(OA[pv-1],{strokeDashoffset:OA[pv-1]._L,duration:.3,ease:'power2.in',overwrite:true});if(k>0)gsap.to(OA[k-1],{strokeDashoffset:0,duration:.45,ease:'power2.inOut',overwrite:true})};
      const bdraw=()=>{const x=PX[0]+bs.p*(PX[6]-PX[0]);sq.setAttribute('x',x-9);sq.setAttribute('y',ay(x)-9);od.setAttribute('x2',x);const k=Math.round(bs.p*6);if(k!==bk){bk=k;Gs.forEach((g,i)=>g.classList.toggle('on',i===k))}if(sv.classList.contains('run'))lit(k===0&&bs.p*6>.12?1:k)};
      bdraw();
      gsap.timeline({delay:d})
        .from($$('.bxn>span',S),{yPercent:110,duration:1.1,ease:'power3.out'},0)
        .from($('.bxd',S),{opacity:0,y:10,duration:.8},.5)
        .to($('.dck',sv),{strokeDashoffset:0,duration:1,ease:E},.2)
        .to($('.mn',sv),{strokeDashoffset:0,duration:1.6,ease:E},.6)
        .from($$('.pi',sv),{scaleY:0,transformOrigin:'50% 100%',duration:.6,ease:'power3.out',stagger:.07},1.2)
        .to($$('.ar',sv),{strokeDashoffset:0,duration:.5,ease:'power2.out',stagger:.08},1.5)
        .from($$('.tk,.nb',sv),{opacity:0,duration:.4,stagger:.04},1.8)
        .from($$('.wd',sv),{opacity:0,duration:.6,stagger:.09},1.9)
        .add(()=>{sv.classList.add('run');lit(bk)},'+=.3')
        .fromTo(sq,{opacity:0,scale:0,transformOrigin:'50% 50%'},{opacity:1,scale:1,duration:.5,ease:'back.out(2)'});
      gsap.matchMedia().add('all',()=>{ScrollTrigger.create({trigger:S,start:'top top',end:'bottom top',pin:true,pinSpacing:false});
        gsap.to([$('.bxt',S),sv],{y:-40,scale:.96,opacity:.35,ease:'none',scrollTrigger:{trigger:S,start:'top top',end:'bottom top',scrub:true}})});
      const qp0=gsap.quickTo(bs,'p',{duration:.55,ease:'power3.out',onUpdate:bdraw});
      /* téléphone : le carré traverse le pont une fois tout seul, puis il suit le doigt */
      let auto=null;const qp=v=>{if(auto){auto.kill();auto=null;qp0(v,bs.p)}else qp0(v)};
      if(matchMedia('(hover:none)').matches)new MutationObserver((_,o)=>{if(!sv.classList.contains('run'))return;o.disconnect();auto=gsap.to(bs,{p:1,duration:1.4,delay:.1,ease:'power1.inOut',onUpdate:bdraw})}).observe(sv,{attributes:true,attributeFilter:['class']});
      sv.addEventListener('mousemove',e=>{if(!sv.classList.contains('run'))return;const m=sv.getScreenCTM();if(!m)return;const x=(e.clientX-m.e)/m.a;qp(Math.max(0,Math.min(1,(x-PX[0])/(PX[6]-PX[0]))))});
      sv.addEventListener('mouseleave',()=>{if(sv.classList.contains('run'))qp(Math.round(bs.p*6)/6)})}
    if($('.bsx',root))gsap.from($('.bsx',root).children,{opacity:0,y:30,duration:.9,ease:'power3.out',stagger:.15,scrollTrigger:{trigger:$('.bsx',root),start:'top 85%'}});
  }

  if(VIEW==='explus'){
    const S=$('.xpx',root);if(S){const cv=$('canvas',S),g=cv.getContext('2d'),tl=$('.xpx-t',S),FF=getComputedStyle(document.body).fontFamily,KW=(S.dataset.words||'').split('|').filter(Boolean);
      const NM=JSON.parse(S.dataset.names||'{"v":"Visual Intelligence","b":"BRiDGE","e":"EXperts"}');
      const st={t0:performance.now()+d*1000,mx:-1,my:-1,W:0,H:0,p:1,done:false,E:null,key:''};let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;const sm=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
      const build=()=>{const W=st.W,H=st.H,hdh=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--hdh'))||92,cx=W/2,cy=hdh+(H-hdh)/2;
        const mob=W<761,T=Math.round(Math.min(W,H-hdh)*(mob?.26:.17)),A=Math.min(W*(mob?.46:.3),(H-hdh)*.42),tw=tl.offsetWidth||130,hx=Math.max(T*.5,tw/2+18),hy=T*.5,s=9;sd=7;
        const inP=(x,y)=>{const dx=Math.abs(x-cx),dy=Math.abs(y-cy);return((dx<=A&&dy<=T/2)||(dx<=T/2&&dy<=A))&&!(dx<hx&&dy<hy)};
        const slots=new Map();for(let y=cy-A;y<=cy+A;y+=s)for(let x=cx-A;x<=cx+A;x+=s)if(inP(x,y))slots.set(Math.round((x-cx)/s)+','+Math.round((y-cy)/s),[x,y]);
        const Es=[],take=(i0,i1,j)=>{for(let i=i0;i<=i1;i++)if(!slots.has(i+','+j))return false;for(let i=i0;i<=i1;i++)slots.delete(i+','+j);return true};
        const keys=[...slots.keys()];g.font='400 11px '+FF;
        KW.slice(0,14).forEach(w=>{const n=Math.ceil((g.measureText(w).width+8)/s);for(let k=0;k<60;k++){const q=keys[Math.floor(rnd()*keys.length)].split(',').map(Number);if(take(q[0],q[0]+n-1,q[1])){Es.push({k:'e',w,x:cx+(q[0]+(n-1)/2)*s,y:cy+q[1]*s});break}}});
        for(let c=0;c<46;c++)for(let k=0;k<30;k++){const q=keys[Math.floor(rnd()*keys.length)].split(',').map(Number),n=2+Math.floor(rnd()*3);if(take(q[0],q[0]+n-1,q[1])){Es.push({k:'b',x:cx+q[0]*s,y:cy+q[1]*s,l:(n-1)*s+3});break}}
        for(const [,q] of slots)Es.push({k:'v',x:q[0]+(rnd()-.5)*2,y:q[1]+(rnd()-.5)*2,r:.7+rnd()*.6});
        Es.forEach(e=>{const an=rnd()*6.283,dd=Math.max(W,H)*(.35+rnd()*.4);e.x0=cx+Math.cos(an)*dd;e.y0=cy+Math.sin(an)*dd;e.dl=rnd()*.9;e.ph=rnd()*6.283;e.ox=0;e.oy=0});st.E=Es;st.key=W+'x'+H};
      const sz=()=>{st.p=Math.min(2,devicePixelRatio||1);st.W=S.clientWidth;st.H=S.clientHeight;cv.width=Math.round(st.W*st.p);cv.height=Math.round(st.H*st.p)};sz();addEventListener('resize',sz);
      S.addEventListener('pointermove',e=>{const b=S.getBoundingClientRect();st.mx=e.clientX-b.left;st.my=e.clientY-b.top});S.addEventListener('pointerleave',()=>{st.mx=-1});
      const draw=()=>{if(scrollY>4&&st.done)return;const W=st.W,H=st.H,p=st.p,t=(performance.now()-st.t0)/1000;g.setTransform(p,0,0,p,0,0);g.clearRect(0,0,W,H);if(t<0)return;
        if(st.key!==W+'x'+H)build();const Es=st.E,z=sm((t-2.6)/.8);if(z>=1)st.done=true;
        let hk=null;if(st.mx>=0&&st.done){let bd=16;for(const e of Es){const dd=e.k==='b'?Math.hypot(Math.max(e.x,Math.min(e.x+e.l,st.mx))-st.mx,e.y-st.my)-8:Math.hypot(e.x-st.mx,e.y-st.my)-(e.k==='e'?18:0);if(dd<bd){bd=dd;hk=e.k}}}
        {const nw=performance.now();if(hk){st.hk=hk;st.ht=nw}else if(st.mx>=0&&st.hk&&nw-st.ht<300)hk=st.hk}
        g.textAlign='center';g.textBaseline='middle';g.font='400 11px '+FF;
        for(const e of Es){const m=sm((t-.3-e.dl)/1.6);if(m<=0)continue;let x=e.x0+(e.x-e.x0)*m,y=e.y0+(e.y-e.y0)*m;
          if(m>=1){y+=Math.sin(t*1.1+e.ph+e.x*.012)*1.2;let tx=0,ty=0;if(st.mx>=0){const dx=x-st.mx,dy=y-st.my,dd=Math.hypot(dx,dy);if(dd<70&&dd>0){const f=(1-dd/70)*10;tx=dx/dd*f;ty=dy/dd*f}}e.ox+=(tx-e.ox)*.15;e.oy+=(ty-e.oy)*.15;x+=e.ox;y+=e.oy}
          const on=hk===e.k,c=on?'#fb5a23':'#fff';g.globalAlpha=Math.min(1,m*1.5)*(hk&&!on?.35:e.k==='v'?.75:.95);
          if(e.k==='v'){g.fillStyle=c;g.fillRect(x-e.r/2,y-e.r/2,e.r+(on?.6:0),e.r+(on?.6:0))}else if(e.k==='b'){g.strokeStyle=c;g.lineWidth=1.2;g.beginPath();g.moveTo(x,y);g.lineTo(x+e.l,y);g.stroke()}else{g.fillStyle=c;g.fillText(e.w,x,y)}}
        if(hk){g.globalAlpha=1;g.fillStyle='#fb5a23';g.font='600 12px '+FF;g.textAlign='left';g.fillText(NM[hk],st.mx+18,st.my-16)}
        tl.style.opacity=z;tl.style.transform='translate(-50%,-50%) scale('+(.92+.08*z)+')';g.globalAlpha=1};
      gsap.ticker.add(draw)}
  }
};
/* sans animation : titre EX+ visible */
window.MYEOD_STATIC=({root})=>{const t=$('.xpx-t',root);if(t)t.style.opacity=1};
})();
