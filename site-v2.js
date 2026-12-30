/* Nouveau design MyEOD — animations de la maquette « MyEOD — maquette animations » (16/12/2026). Commun à toutes les pages migrées, FR + EN. */
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const hasG=typeof gsap!=='undefined'&&typeof ScrollTrigger!=='undefined';
const root=$('main[data-view]')||document.body,VIEW=root.dataset.view||'';

/* ---------- Découpages de texte ---------- */
$$('[data-slide]').forEach(el=>{const t=el.textContent;el.innerHTML=`<span class="sl" aria-label="${t}"><span class="a" aria-hidden="true">${t}</span><span class="b" aria-hidden="true">${t}</span></span>`});
$$('[data-roll]').forEach(el=>{const t=el.textContent;el.innerHTML=`<span class="roll" aria-label="${t}">${[...t].map((c,i)=>`<span class="c" aria-hidden="true" style="--i:${i}">${c}</span>`).join('')}</span>`});
$$('.split').forEach(el=>{el.setAttribute('aria-label',el.textContent.replace(/\s+/g,' ').trim());let i=0;el.innerHTML=el.innerHTML.split(/<br\s*\/?>/i).map(l=>l.replace(/<[^>]+>/g,'').trim().split(/\s+/).map(w=>`<span class="w" aria-hidden="true"><span style="--i:${i++}">${w}</span></span>`).join(' ')).join('<br>')});

/* ---------- Chiffres clés : légende alignée ---------- */
function alignCaps(){$$('.stats:not(.vst) .sg').forEach(sg=>{const cap=sg.closest('div').querySelector('span');if(cap)cap.style.paddingLeft=(sg.offsetWidth+parseFloat(getComputedStyle(sg).marginRight))+'px'})}
/* bouton de l'appel final aligné sur une colonne du pied de page */
function alignAsk(){const sec=$('.ask');if(!sec)return;const b=sec.querySelector('.btns a');if(!b)return;b.style.marginLeft='0px';if(innerWidth<861)return;const bl=b.getBoundingClientRect().left;
  const r=document.createRange();r.selectNodeContents(sec.querySelector('h2'));const tr=Math.max(...[...r.getClientRects()].map(x=>x.right));
  const cols=$$('.fg>div').slice(1).map(c=>c.getBoundingClientRect().left);const t=cols.find(x=>x>=tr+32);b.style.marginLeft=((t!==undefined?t:tr+32)-bl)+'px'}
document.fonts.ready.then(()=>{alignCaps();alignAsk()});addEventListener('resize',()=>{alignCaps();alignAsk()});

/* ---------- Accordéons (FAQ et cas d'usage) ---------- */
document.addEventListener('click',e=>{let b=e.target.closest('.qa>button,.plist li>button');if(!b){const o=e.target.closest('.plist li.o');if(o)b=o.querySelector('button')}if(!b)return;const p=b.parentElement;
  if(p.closest('.plist')&&!p.classList.contains('o'))p.parentElement.querySelectorAll('li.o').forEach(x=>{x.classList.remove('o');x.querySelector('button').setAttribute('aria-expanded',false)});
  const o=p.classList.toggle('o');b.setAttribute('aria-expanded',o);setTimeout(()=>hasG&&ScrollTrigger.refresh(),650)});
/* cas d'usage : le fond noir reste le temps que l'accordéon se referme */
{const mo=new MutationObserver(ms=>ms.forEach(m=>{const li=m.target;if((m.oldValue||'').split(' ').includes('o')&&!li.classList.contains('o')){li.classList.add('vcl');clearTimeout(li._vt);li._vt=setTimeout(()=>li.classList.remove('vcl'),800)}}));$$('#vcas .plist>li').forEach(li=>mo.observe(li,{attributes:true,attributeFilter:['class'],attributeOldValue:true}))}

/* ---------- Déployer : le verbe survolé s'allume, son texte s'affiche ---------- */
{const B=$('.vdp');if(B){const ws=$$('.vdp-w span',B),ts=$$('.vdp-t p',B);let ka=-1;const setK=k=>{if(k===ka)return;ka=k;ws.forEach((w,i)=>w.classList.toggle('on',i===k));ts.forEach((t,i)=>t.classList.toggle('on',i===k))};setK(0);ws.forEach((w,i)=>{w.onmouseenter=()=>setK(i);w.onclick=()=>setK(i)})}}

/* ---------- Applicatifs : petits nuages de points animés ---------- */
{const cvs=[];
  $$('.vapp>div').forEach((d,i)=>{const c=document.createElement('canvas');c.className='vpc';c.setAttribute('aria-hidden','true');d.prepend(c);const o={c,k:i,P:null,hov:0,ht:0,tt:Math.random()*10,vis:false};cvs.push(o);d.addEventListener('mouseenter',()=>o.ht=1);d.addEventListener('mouseleave',()=>o.ht=0)});
  const R=Math.random;
  const box=(P,x0,x1,y0,y1,z0,z1,n)=>{for(let i=0;i<n;i++){const f=(R()*6)|0,u=R(),w=R();let x=x0+(x1-x0)*u,y=y0+(y1-y0)*w,z=z0+(z1-z0)*R();
    if(f===0)x=x0;else if(f===1)x=x1;else if(f===2){y=y0;z=z0+(z1-z0)*w}else if(f===3){y=y1;z=z0+(z1-z0)*w}else if(f===4)z=z0;else z=z1;P.push([x,y,z,0])}};
  const floor=(P,y,nx,nz)=>{for(let ix=0;ix<=nx;ix++)for(let iz=0;iz<=nz;iz++)P.push([-1+2*ix/nx,y,-1+2*iz/nz,0])};
  const person=(P,cx,cz,acc)=>{for(let i=0;i<160;i++){const a=R()*6.283,h=R();const r=h>.78?.09:.13;P.push([cx+Math.cos(a)*r,-.55+h*.75,cz+Math.sin(a)*r,acc])}};
  const gen=k=>{const P=[];
    if(k===0){const n=560;for(let i=0;i<n;i++){const y=1-2*(i+.5)/n,r=Math.sqrt(1-y*y),t=i*2.39996;P.push([Math.cos(t)*r*.66,y*.66,Math.sin(t)*r*.66,0])}}
    else if(k===1)box(P,-.5,.5,-.5,.5,-.5,.5,1100);
    else if(k===2){for(let ix=0;ix<=46;ix++)for(let iz=0;iz<=18;iz++){const x=-1+2*ix/46,z=-1+2*iz/18;P.push([x,.2*Math.sin(3*x+1)+.14*Math.cos(4*z)+.07*Math.sin(7*x+5*z)-.1,z,0])}}
    else if(k===3){for(let ix=0;ix<=60;ix++)for(let iy=0;iy<=12;iy++)P.push([-1+2*ix/60,-1+2*iy/12,0,0])}
    else if(k===4){for(let i=0;i<700;i++){const a=R()*6.283,x=-1+2*R();const dev=Math.abs(x-.3)<.18&&Math.abs(((a-1)+9.42)%6.283-3.14)<.7;const r=.32*(dev?1.16:1);P.push([x*.95,Math.cos(a)*r,Math.sin(a)*r,dev?1:0])}}
    else if(k===5){for(let ix=0;ix<=7;ix++)for(let iz=0;iz<=5;iz++)for(let iy=0;iy<=16;iy++)P.push([-.45+.9*ix/7,-.7+1.4*iy/16,-.35+.7*iz/5,0])}
    else if(k===6){for(let i=0;i<520;i++){const x=-1+2*R(),z=-1+2*R();P.push([x,-.3+.06*Math.sin(5*x)*Math.cos(4*z),z,0])}}
    else if(k===8){floor(P,-.55,22,12);person(P,0,0,1)}
    else if(k===9){for(let i=0;i<480;i++){const x=(R()+R()+R()-1.5)*.62,y=(R()+R()+R()-1.5)*.2;P.push([x,y,(R()-.5)*.5,0,Math.max(0,1-Math.abs(x)/.95)*Math.max(0,1-Math.abs(y)/.32)])}}
    return P};
  const draw=o=>{const c=o.c,W=c.clientWidth,H=c.clientHeight;if(!W||!H)return;const p=Math.min(2,devicePixelRatio||1);if(c.width!==Math.round(W*p)||c.height!==Math.round(H*p)){c.width=Math.round(W*p);c.height=Math.round(H*p)}
    const g=c.getContext('2d');g.setTransform(p,0,0,p,0,0);g.clearRect(0,0,W,H);if(!o.P)o.P=gen(o.k);
    o.hov+=(o.ht-o.hov)*.08;o.tt+=.016*(1+o.hov*2.5);const T=o.tt,S=Math.min(W*.5,H*.62),cx=W/2,cy=H/2;
    const proj=(x,y,z,ry,rx)=>{const cr=Math.cos(ry),sr=Math.sin(ry);const X=x*cr+z*sr;let Z=-x*sr+z*cr;const ca=Math.cos(rx),sa=Math.sin(rx);const Y=y*ca-Z*sa;Z=y*sa+Z*ca;const f=3/(3+Z);return [cx+X*S*f,cy-Y*S*f,Z]};
    const dot=(x,y,a,acc,s)=>{g.globalAlpha=a;g.fillStyle=acc?'#fb5a23':'#0a0a0a';const q=s||1.5;g.fillRect(x-q/2,y-q/2,q,q)};
    const cloud=(ry,rx,acc)=>{for(const q of o.P){const r=proj(q[0],q[1],q[2],ry,rx);dot(r[0],r[1],.22+.55*(1-(r[2]+1)/2),acc?acc(q):q[3])}};
    const k=o.k;
    if(k===0){cloud(T*.5,.25);dot(cx,cy,1,1,4)}
    else if(k===1)cloud(T*.4+.6,.35);
    else if(k===2){const sx=((T*.35)%2.4)-1.2;cloud(.5+Math.sin(T*.3)*.25,.55,q=>Math.abs(q[0]-sx)<.045)}
    else if(k===3){const s=Math.sin(T*.6)*.75,sl=cx+s*W*.42;for(const q of o.P){const x=cx+q[0]*W*.42;let y=cy+q[1]*H*.32;const B=q[0]>s;if(B)y-=Math.max(0,.55-Math.abs(q[0]-.35)*1.6)*H*.28*(q[1]<0?1:.4);dot(x,y,B?.75:.28,0)}
      g.globalAlpha=1;g.fillStyle='#fb5a23';g.fillRect(sl-.5,cy-H*.42,1,H*.84);g.fillRect(sl-4,cy-4,8,8)}
    else if(k===4)cloud(T*.35+.4,.3);
    else if(k===5){const h=(T*.22)%1.25;for(const q of o.P){const lv=(q[1]+.7)/1.4;if(lv>h)continue;const r=proj(q[0],q[1],q[2],.6+T*.1,.35);dot(r[0],r[1],.25+.5*(1-(r[2]+1)/2),h-lv<.07)}}
    else if(k===6){const ry=.5+T*.15,rx=.6;cloud(ry,rx);const pins=[[-.6,-.35],[.6,-.35],[0,.5]],pp=pins.map(q=>proj(q[0],.15,q[1],ry,rx));
      g.globalAlpha=.7;g.strokeStyle='#fb5a23';g.lineWidth=1;g.beginPath();pp.forEach((r,i)=>i?g.lineTo(r[0],r[1]):g.moveTo(r[0],r[1]));g.closePath();g.stroke();
      pp.forEach((r,i)=>{const b=proj(pins[i][0],-.3,pins[i][1],ry,rx);g.globalAlpha=1;g.beginPath();g.moveTo(b[0],b[1]);g.lineTo(r[0],r[1]);g.stroke();g.fillStyle='#fb5a23';g.fillRect(r[0]-3,r[1]-3,6,6);const ph=(T*.6+i*.25)%1;g.globalAlpha=1-ph;g.beginPath();g.ellipse(b[0],b[1],4+ph*16,(4+ph*16)*.45,0,0,6.283);g.stroke()})}
    else if(k===7){const M=Math.min(W*.48,H*.9);for(let j=0;j<6;j++){const rr=((T*.3+j/6)%1)*M,n=Math.max(8,Math.floor(6.283*rr/6));for(let i=0;i<n;i++){const a=i/n*6.283;dot(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr*.5,(1-rr/M)*.85,0)}}dot(cx,cy,1,1,5)}
    else if(k===8){const ry=.4,rx=.35,dx=Math.sin(T*.5)*.45;let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;
      for(const q of o.P){const m=q[3]===1;const r=proj(q[0]+(m?dx-.35:0),q[1],q[2],ry,rx);dot(r[0],r[1],m?.85:.3,0);if(m){x0=Math.min(x0,r[0]);x1=Math.max(x1,r[0]);y0=Math.min(y0,r[1]);y1=Math.max(y1,r[1])}}
      g.globalAlpha=1;g.strokeStyle='#fb5a23';g.lineWidth=1;g.strokeRect(x0-5,y0-5,x1-x0+10,y1-y0+10);g.fillStyle='#fb5a23';g.fillRect(x0-5,y0-16,22,6)}
    else if(k===9){const ry=.25+Math.sin(T*.25)*.1,rx=.08,fw=W*.22,fh=H*.66,fx=cx+Math.sin(T*.5)*W*.2-fw/2,fy=cy-fh/2;
      for(const q of o.P){const r=proj(q[0],q[1],q[2],ry,rx),inF=r[0]>fx&&r[0]<fx+fw&&r[1]>fy&&r[1]<fy+fh;const fe=q[4]==null?1:Math.min(1,q[4]*1.6);dot(r[0],r[1],(inF?.9:.22+.4*(1-(r[2]+1)/2))*fe,inF)}
      g.globalAlpha=1;g.strokeStyle='#0a0a0a';g.lineWidth=1.2;g.beginPath();if(g.roundRect)g.roundRect(fx,fy,fw,fh,8);else g.rect(fx,fy,fw,fh);g.stroke();g.fillStyle='#0a0a0a';g.fillRect(fx+fw/2-6,fy+5,12,2.5);
      const ax=fx+fw*.45,ay=fy+fh*.32;g.strokeStyle='#fb5a23';g.beginPath();g.moveTo(ax,ay);g.lineTo(ax+fw*.28,ay-14);g.stroke();g.fillStyle='#fb5a23';g.fillRect(ax+fw*.28,ay-17,16,6);g.fillRect(ax-2,ay-2,4,4)}
    g.globalAlpha=1};
  const io=new IntersectionObserver(es=>es.forEach(e=>{const o=cvs.find(o=>o.c===e.target);if(o)o.vis=e.isIntersecting}));cvs.forEach(o=>io.observe(o.c));
  let lt=0;const loop=now=>{requestAnimationFrame(loop);if(now-lt<33)return;lt=now;for(const o of cvs)if(o.vis)draw(o)};
  if(RM){cvs.forEach(o=>{o.vis=true;draw(o)})}else requestAnimationFrame(loop);
}

/* ---------- En-tête : fond clair après le visuel, masqué en descendant ---------- */
const hd=$('#hd'),esp=$('#esp');let lastY=0;
const lg=$('#hd .logo'),linv=document.createElement('span');linv.className='linv';linv.setAttribute('aria-hidden','true');linv.innerHTML=lg.querySelector('svg').outerHTML;lg.appendChild(linv);
function maskLogo(){if(!hd.classList.contains('mn')){linv.style.clipPath='inset(100% 0 0 0)';return}
  const L=lg.getBoundingClientRect();let a=Infinity,b=-Infinity;
  $$('main .dark,main .xh.dk,main .hero,footer').forEach(el=>{const r=el.getBoundingClientRect(),sp=el.parentElement,nx=sp&&sp.classList.contains('pin-spacer')?sp.nextElementSibling:null,rb=nx?Math.min(r.bottom,nx.getBoundingClientRect().top):r.bottom;if(rb>L.top&&r.top<L.bottom&&r.height){a=Math.min(a,Math.max(r.top,L.top));b=Math.max(b,Math.min(rb,L.bottom))}});
  linv.style.clipPath=a<b?`inset(${a-L.top}px 0 ${L.bottom-b}px 0)`:'inset(100% 0 0 0)'}
function hdState(){const y=scrollY,xh=$('.hero,.xh',root),heroH=xh?(xh.closest('.pin-spacer')||xh).offsetHeight-70:-1;
  hd.classList.toggle('ln',VIEW!=='accueil');hd.classList.toggle('lt',y>heroH);hd.classList.toggle('sm',y>40);
  if(Math.abs(y-lastY)>4){const dn=y>lastY&&y>160&&!hd.matches(':hover');hd.classList.toggle('mn',dn);if(dn)esp&&esp.classList.remove('o')}
  maskLogo();lastY=y}
addEventListener('scroll',hdState,{passive:true});hdState();
const setHdh=()=>{const s=document.documentElement.style;if(hd.classList.contains('sm')&&s.getPropertyValue('--hdh'))return;s.setProperty('--hdh',Math.ceil(hd.getBoundingClientRect().height)+'px')};new ResizeObserver(setHdh).observe(hd);setHdh();
if(esp){esp.querySelector('button').addEventListener('click',e=>{const o=esp.classList.toggle('o');e.currentTarget.setAttribute('aria-expanded',o)});
  document.addEventListener('click',e=>{if(!esp.contains(e.target)){esp.classList.remove('o');esp.querySelector('button').setAttribute('aria-expanded','false')}});
  addEventListener('keydown',e=>{if(e.key==='Escape')esp.classList.remove('o')})}

/* ---------- Services complémentaires : slider ---------- */
function slider(){const W=$('.cwrap'),T=$('.comp'),CP=$('.cnav .larr button:first-child'),CN=$('.cnav .larr button:last-child');if(!W||!T)return;const cards=$$('a',T);let i=0,dn=false,x0=0,dx=0,moved=false;
  const step=()=>cards[1].offsetLeft-cards[0].offsetLeft,lim=()=>{const l=cards[cards.length-1];return Math.max(0,l.offsetLeft+l.offsetWidth+parseFloat(getComputedStyle(T).paddingRight)-W.clientWidth)},max=()=>Math.ceil(lim()/step()-.01),off=()=>Math.min(i*step(),lim());
  const set=()=>{i=Math.max(0,Math.min(max(),i));T.style.transition='';T.style.transform=`translateX(${-off()}px)`;CP.disabled=i<=0;CN.disabled=i>=max()};
  CP.addEventListener('click',()=>{i--;set()});CN.addEventListener('click',()=>{i++;set()});
  W.addEventListener('pointerdown',e=>{dn=true;moved=false;x0=e.clientX;dx=0;W.classList.add('drag');T.style.transition='none'});
  addEventListener('pointermove',e=>{if(!dn)return;dx=e.clientX-x0;if(Math.abs(dx)>5)moved=true;T.style.transform=`translateX(${-off()+dx}px)`});
  addEventListener('pointerup',()=>{if(!dn)return;dn=false;W.classList.remove('drag');if(Math.abs(dx)>50)i+=dx<0?1:-1;set()});
  W.addEventListener('click',e=>{if(moved){e.preventDefault();moved=false}},true);W.addEventListener('dragstart',e=>e.preventDefault());addEventListener('resize',set);set()}
slider();

/* ---------- Sans GSAP ou mouvement réduit : page statique ---------- */
const pre=document.documentElement.classList.contains('vu')?null:$('#pre');
if(!hasG||RM){if(pre)pre.style.display='none';if(window.MYEOD_STATIC)window.MYEOD_STATIC({root,VIEW,$,$$});return}

/* ---------- Animations (GSAP) ---------- */
gsap.registerPlugin(ScrollTrigger);ScrollTrigger.config({ignoreMobileResize:true});
const E='cubic-bezier(.62,.05,.01,.99)';
let lenis=null,mx=0,my=0;
if(typeof Lenis!=='undefined'){lenis=new Lenis({lerp:.09});window.lenis=lenis;lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0)}
gsap.ticker.add(()=>{if(hd.classList.contains('mn'))maskLogo()});
addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});

/* Menu plein écran (petits écrans) */
const menu=$('#menu'),mb=$('#mbtn');
if(menu&&mb){const mIn=gsap.timeline({paused:true}).set(menu,{visibility:'visible',pointerEvents:'auto'})
  .to(menu,{clipPath:'polygon(0 0,100% 0,100% 100%,0 100%)',duration:.8,ease:E})
  .from('#mnav .t',{yPercent:110,duration:.8,ease:'circ.out',stagger:.06},.4)
  .from('#mnav small',{opacity:0,duration:.6,stagger:.06},.5).to('#menu .fade',{opacity:1,duration:.8},.55);
  /* « Fermer » exactement à la place de « Menu », même si l'en-tête est réduit */
  const mc=$('#mclose'),place=()=>{const r=mb.getBoundingClientRect();if(r.height)mc.style.top=(r.top+(r.height-mc.offsetHeight)/2)+'px'};
  let mOut=null;
  const openM=()=>{if(mOut){mOut.kill();mOut=null}place();menu.classList.add('on');mb.setAttribute('aria-expanded','true');lenis&&lenis.stop();mIn.restart();setTimeout(()=>$('#mclose').focus(),400)};
  /* fermeture : les titres continuent de monter, dans le même sens qu'à l'ouverture, puis le noir remonte */
  const closeM=()=>{if(mOut)return;mb.setAttribute('aria-expanded','false');mIn.pause();
    const m=getComputedStyle(menu).clipPath.match(/100% ([\d.]+)%/g),c={v:m?Math.max(...m.map(x=>parseFloat(x.slice(5)))):100};
    mOut=gsap.timeline({onComplete:()=>{mOut=null;mIn.pause(0);menu.classList.remove('on');gsap.set(menu,{pointerEvents:'none'});menu.style.visibility='';lenis&&lenis.start()}})
      .to('#mnav .t',{yPercent:-110,duration:.55,ease:'power2.in',stagger:.05},0)
      .to('#mnav small',{opacity:0,duration:.4,stagger:.05},0).to('#menu .fade',{opacity:0,duration:.4},.1)
      .to(c,{v:0,duration:.8,ease:E,onUpdate:()=>{menu.style.clipPath=`polygon(0% 0%,100% 0%,100% ${c.v}%,0% ${c.v}%)`}},.4)};
  mb.addEventListener('click',openM);$('#mclose').addEventListener('click',closeM);addEventListener('resize',()=>{if(menu.classList.contains('on'))place()});addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('on'))closeM()})}

/* En-tête de page : cercles de mots autour du titre */
function spiral(d){const S=$('.xph',root);if(!S)return;const cv=$('.xpc',S),g=cv.getContext('2d'),ti=$('.xpn',S);
  const VKW=(S.dataset.words||'').split('|').filter(Boolean),MK=ti.getAttribute('aria-label')||'Visual Intelligence';
  const FF=getComputedStyle(document.body).fontFamily,TXT=[MK,...VKW].join('   ·   ')+'   ·   ',TL=TXT.length;
  const WI=new Int32Array(TL);{let w=0;for(let i=0;i<TL;i++){if(TXT[i]===' ')w++;WI[i]=w}}
  const hs=(a,b)=>{let h=Math.imul(a|0,374761393)^Math.imul(b|0,668265263);h=Math.imul(h^(h>>>13),1274126177);return ((h^(h>>>16))>>>0)/4294967296};
  const WC={},WR=c=>{if(WC[c]===undefined){g.font='300 100px '+FF;WC[c]=g.measureText(c).width/100}return WC[c]};
  const st={a:0,arr:0,W:0,H:0,dpr:1,t:performance.now(),cx:0,cy:0,mpx:null,mpy:0};
  const size=()=>{st.dpr=Math.min(2,devicePixelRatio||1);st.W=S.clientWidth;st.H=S.clientHeight;cv.width=Math.round(st.W*st.dpr);cv.height=Math.round(st.H*st.dpr);RC.key=''};
  const RC={key:''};
  const build=()=>{for(const c of new Set(TXT))WR(c);const r0=S.getBoundingClientRect(),tr=ti.getBoundingClientRect(),W=st.W,H=st.H,ox=tr.left-r0.left+tr.width/2,oy=tr.top-r0.top+tr.height/2,R0=Math.max(tr.width,tr.height)*.5*Math.max(44,Math.min(88,W*.05))/parseFloat(getComputedStyle(ti).fontSize)+40/* cercles inchangés quand le titre rétrécit */,Rm=Math.hypot(Math.max(ox,W-ox),Math.max(oy,H-oy))+80,RE=Math.max(oy,H-oy),F0=Math.max(14,Math.min(24,Math.round(R0*.078))),G=F0*2.2;
    Object.assign(RC,{key:'ok',ox,oy,F0,RE,R0,Rm,rings:[]});let kk=0;
    /* version validée du 17/12 : plus de nuage de points derrière les mots ; un cercle sur deux en petits points, tracés de points entre les termes */
    for(let j=-1;j<80;j++){const r=R0+F0*.8+j*G;if(r>Rm)break;const al=j<0?.16:(.3+.7*Math.min(1,r/(Rm*.55)))*(1-.85*Math.max(0,Math.min(1,(r-RE+260)/220)));const A=[],C=[],K=[];let th=0;const dot=a=>{A.push(a);C.push('·');K.push(-1)};
      if(j%2===1){const n=Math.round(6.2832*r/(F0*.6));for(let q=0;q<n;q++)dot(q*6.2832/n)}else while(true){const ki=((kk%TL)+TL)%TL,ch=TXT[ki],wk=Math.floor(kk/TL)*997+WI[ki],big=ch!==' '&&TXT[(ki+1)%TL]===' '&&hs(wk,11)<.14,ex=big?F0*3/r:0,dw=F0*(WR(ch)+.05)/r;if(th+dw+ex>6.2832)break;const thc=th+dw/2;th+=dw+ex;kk++;if(ex>0){const g0=th-ex,n=Math.max(2,Math.round(ex*r/(F0*.6)));for(let q=1;q<n;q++)dot(-Math.PI/2+g0+ex*q/n)}if(ch===' '){if(TXT[(ki-1+TL)%TL]===' '&&TXT[(ki+1)%TL]===' ')dot(-Math.PI/2+thc);continue}if(ch==='·'){dot(-Math.PI/2+thc);continue}A.push(-Math.PI/2+thc);C.push(ch);K.push(wk)}
      RC.rings.push({r,al,A,C,K,ph:j*1.7})}};
  const draw=()=>{const now=performance.now();if(now-(st.lt||0)<32)return;st.t=now;st.lt=now;
    if(scrollY>4&&RC.key)return;if(!RC.key)build();const W=st.W,H=st.H,p=st.dpr;g.setTransform(p,0,0,p,0,0);g.clearRect(0,0,W,H);if(st.a<=0)return;
    st.cx+=(mx-st.cx)*.08;st.cy+=(my-st.cy)*.08;
    const {ox,oy,F0,RE}=RC,m=st.mpx!=null;let nh=null;const Rr=RC.R0+st.arr*(RC.Rm-RC.R0+200);
    g.font='300 '+F0+'px '+FF;g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';
    for(const R of RC.rings){if(R.al<=.02)continue;const rot=R.ph,fr=Math.max(0,Math.min(1,(Rr-R.r)/140)),r=R.r*(.9+.1*fr),cx=ox-st.cx*70*r/RE,cy=oy-st.cy*50*r/RE,mr=m?Math.hypot(st.mpx-cx,st.mpy-cy):-1,ma=m?Math.atan2(st.mpy-cy,st.mpx-cx):0,hov=m&&Math.abs(mr-r)<F0*.8;if(fr<=0)continue;g.globalAlpha=st.a*R.al*fr;let bd=1e9;
      for(let i=0;i<R.A.length;i++){const a=R.A[i]+rot,ca=Math.cos(a),sa=Math.sin(a),x=cx+ca*r,y=cy+sa*r;
        if(hov){const dd=Math.abs(((ma-a)%6.2832+9.4248)%6.2832-3.1416);if(dd<bd){bd=dd;if(dd*r<F0*.8&&R.K[i]>=0)nh={R,wk:R.K[i],rot,cx,cy}}}
        if(x<-F0||x>W+F0||y<-F0||y>H+F0)continue;g.setTransform(-p*sa,p*ca,-p*ca,-p*sa,p*x,p*y);if(R.K[i]<0)g.fillRect(-.5,-.5,1,1);else g.fillText(R.C[i],0,0)}}
    if(nh){g.globalAlpha=1;g.strokeStyle='#0a0a0a';g.lineWidth=3;g.fillStyle='#fb5a23';const R=nh.R;
      for(let i=0;i<R.A.length;i++){if(R.K[i]!==nh.wk)continue;const a=R.A[i]+nh.rot,ca=Math.cos(a),sa=Math.sin(a);g.setTransform(-p*sa,p*ca,-p*ca,-p*sa,p*(nh.cx+ca*R.r),p*(nh.cy+sa*R.r));g.strokeText(R.C[i],0,0);g.fillText(R.C[i],0,0)}}
    g.globalAlpha=1};
  size();addEventListener('resize',()=>{clearTimeout(S._rz);S._rz=setTimeout(size,200)});
  document.fonts.ready.then(()=>{RC.key=''});
  gsap.ticker.add(draw);
  S.onpointermove=e=>{const b=S.getBoundingClientRect();st.mpx=e.clientX-b.left;st.mpy=e.clientY-b.top};S.onpointerleave=()=>{st.mpx=null};
  gsap.timeline({delay:d}).from($$('.xpn>span',S),{yPercent:110,duration:1.1,ease:'power3.out'},0)
    .fromTo(st,{a:0},{a:1,duration:.8,ease:'power2.out'},.1).fromTo(st,{arr:0},{arr:1,duration:2.6,ease:'power3.out'},.1)}

/* Animations au défilement */
function setup(d){
  $$('.split',root).filter(h=>!h.closest('.faq')&&!h.closest('.hero')).forEach(h=>gsap.from($$('.w>span',h),{yPercent:115,duration:1.1,ease:'power3.out',stagger:.045,scrollTrigger:{trigger:h,start:'top 88%'}}));
  $$('.faq h2.split',root).forEach(h=>{const ws=$$('.w',h),tops=[...new Set(ws.map(w=>w.offsetTop))].sort((x,y)=>x-y);gsap.from(ws.map(w=>w.firstElementChild),{yPercent:115,duration:1.1,ease:'power3.out',delay:i=>tops.indexOf(ws[i].offsetTop)*.28,scrollTrigger:{trigger:h,start:'top 88%'}})});
  gsap.utils.toArray($$('.rv',root)).forEach(el=>gsap.fromTo(el,{opacity:0,y:40,clipPath:'inset(0 0 100% 0)'},{opacity:1,y:0,clipPath:'inset(0 0 0% 0)',duration:1.1,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 90%'},clearProps:'clipPath'}));
  $$('[data-count]',root).forEach(b=>{const o={v:0},n=+b.dataset.count,t=b.querySelector('.num');t.textContent=0;gsap.to(o,{v:n,duration:2,ease:'power2.out',scrollTrigger:{trigger:b,start:'top 88%'},onUpdate:()=>t.textContent=Math.round(o.v)})});
  gsap.matchMedia().add('all',()=>{const H=$('.hero,.xh',root);if(H&&VIEW!=='bridge'&&VIEW!=='apropos')ScrollTrigger.create({trigger:H,start:'top top',end:'bottom top',pin:true,pinSpacing:false})});
  $$('.steps',root).forEach(g=>{g.classList.add('lmask');ScrollTrigger.create({trigger:g,start:'top 85%',once:true,onEnter:()=>g.classList.add('lin')})});
  $$('.steps',root).forEach(s=>gsap.fromTo($$('.n',s),{clipPath:'inset(0 0 0 100%)'},{clipPath:'inset(0 0 0 0%)',duration:1.1,ease:E,stagger:.14,delay:.15,scrollTrigger:{trigger:s,start:'top 82%'}}));
  /* outils de Visual Intelligence : les cartes arrivent l'une après l'autre, d'un bloc, texte compris */
  $$('.vtools',root).forEach(c=>gsap.from($$('article',c),{opacity:0,y:30,duration:.8,ease:'power2.out',stagger:.09,scrollTrigger:{trigger:c,start:'top 88%'}}));
  $$('.cols3:not(.vtools)',root).forEach(c=>gsap.timeline({scrollTrigger:{trigger:c,start:'top 82%'}})
    .from($$('article',c),{opacity:0,y:40,duration:.9,ease:'power3.out',stagger:.15})
    .from($$('h3',c),{opacity:0,y:12,duration:.6,ease:'power2.out',stagger:.1},'-=.6')
    .from($$('article p',c),{opacity:0,y:10,duration:.6,ease:'power2.out',stagger:.1},'-=.45'));
  $$('.bfacts',root).forEach(b=>gsap.fromTo($$(':scope>div',b),{opacity:0,y:36,clipPath:'inset(0 0 100% 0)'},{opacity:1,y:0,clipPath:'inset(0 0 0% 0)',duration:1,ease:'power3.out',stagger:.12,clearProps:'clipPath',scrollTrigger:{trigger:b,start:'top 88%'}}));
  $$('.bkw',root).forEach(W=>{const D=$$(':scope>div',W);gsap.from(D,{opacity:0,y:24,duration:.9,ease:'power3.out',stagger:.1,scrollTrigger:{trigger:W,start:'top 85%'}});
    const li=$('.bkl i',W);if(li)gsap.fromTo(li,{scaleX:0},{scaleX:1,ease:'none',scrollTrigger:{trigger:W,start:'top 80%',end:'bottom 45%',scrub:true,onUpdate:s=>D.forEach((x,i)=>x.classList.toggle('on',s.progress>=i/(D.length-1)-.02))}})});
  $$('.bproj',root).filter(u=>!u.closest('.xtp')).forEach(u=>gsap.from($$(':scope>li',u),{x:-40,opacity:0,duration:.9,ease:'power3.out',stagger:.08,scrollTrigger:{trigger:u,start:'top 85%'}}));
  if($('.cwrap',root)){const cs=$$('.comp a',root),ord=cs.map((c,k)=>k).sort(()=>Math.random()-.5);gsap.fromTo(cs,{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0 0 0% 0)',duration:.9,ease:E,clearProps:'clipPath',delay:k=>ord.indexOf(k)*.18,scrollTrigger:{trigger:$('.cwrap',root),start:'top 85%'}})}
  $$('.ask .btns',root).forEach(b=>gsap.from(b,{opacity:0,y:24,duration:1,ease:'power3.out',delay:.25,scrollTrigger:{trigger:b,start:'top 90%'}}));
  spiral(d);
  if(window.MYEOD_PAGE)window.MYEOD_PAGE({gsap,ScrollTrigger,E,d,root,VIEW,$,$$,mouse:()=>[mx,my],lenis});
  requestAnimationFrame(()=>{alignCaps();alignAsk();ScrollTrigger.sort();ScrollTrigger.refresh()})}

/* Préchargement */
if(lenis)lenis.stop();
const pc={v:0};
if(pre){pre.style.animation='none';gsap.timeline({onComplete:()=>{lenis&&lenis.start()}})
  .to(pc,{v:100,duration:1.6,ease:'power2.inOut',onUpdate:()=>{$('#pct').textContent=Math.round(pc.v)+'%';$('#bar').style.width=pc.v+'%'}})
  .to(pre,{clipPath:'polygon(0 0,100% 0,100% 0,0 0)',duration:.9,ease:E})
  .set(pre,{display:'none'});setup(1.9)}
else{lenis&&lenis.start();setup(.3)}
})();
