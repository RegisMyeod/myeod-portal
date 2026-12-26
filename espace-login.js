/* Espaces clients et collaborateurs : habillage à la charte.
   Collaborateurs : charte avant la connexion, ancien affichage ensuite (feuilles « anc »).
   Clients (body data-charte) : charte avant et après la connexion (classe « co » sur html).
   Ne touche ni aux formulaires, ni à la session, ni aux droits. */
(()=>{'use strict';
const D=document,H=D.documentElement,$=i=>D.getElementById(i),tout=D.body.hasAttribute('data-charte');
const W=$('workspace'),L=$('login-area'),P=$('password-area'),old=[...D.querySelectorAll('.anc')],neuf=[...D.querySelectorAll('.nvc')];
const media=new Map(old.map(e=>[e,e.dataset.media||'all']));let etat=null;
const vis=(e,o)=>{e.hidden=!o;e.style.display=o?'':'none'};
const upd=()=>{const co=!W.hidden||(L.hidden&&P.hidden);if(co===etat)return;const avant=etat;etat=co;
 if(tout){H.classList.toggle('co',co);D.querySelectorAll('.nvl').forEach(e=>vis(e,!co));D.querySelectorAll('.nvk').forEach(e=>vis(e,co))}
 else{old.forEach(e=>{e.media=co?media.get(e):'not all'});neuf.forEach(e=>{e.media=co?'not all':'all'});D.querySelectorAll('.nv').forEach(e=>vis(e,!co))}
 if(avant!==null)scrollTo(0,0)};
new MutationObserver(upd).observe(D.querySelector('.cor'),{subtree:true,attributes:true,attributeFilter:['hidden']});
upd();
/* largeur du formulaire = largeur du titre */
const h=D.querySelector('.nvt .cxt'),fit=()=>{const r=D.createRange();r.selectNodeContents(h);const x=[...r.getClientRects()].map(c=>c.right);if(!x.length)return;const w=Math.max(...x)-h.getBoundingClientRect().left;if(w>0)H.style.setProperty('--tw',Math.max(H.lang==='en'?520:420,Math.round(w))+'px')};
fit();D.fonts&&D.fonts.ready.then(fit);addEventListener('resize',fit);
/* clients connectés : changer de langue sans quitter la page, pour garder la session ouverte */
if(tout){const T=window.MyEODShellTexts||[],lien=[...D.querySelectorAll('.nv a[hreflang]')];
 const trad=()=>{const en=H.lang==='en',m=new Map(T.map(([f,e])=>en?[f,e]:[e,f]));
  D.querySelectorAll('header.nv,#menu,footer.nv').forEach(z=>{const w=D.createTreeWalker(z,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){const k=n.data.trim();if(k&&m.has(k))n.data=n.data.replace(k,m.get(k))}
   z.querySelectorAll('a[href]:not([hreflang])').forEach(a=>{const v=a.getAttribute('href');if(/^https?:/.test(v))return;a.setAttribute('href',en?v.replace(/^((?!.*-en\.html)[\w-]+)\.html/,'$1-en.html').replace(/^my-agency\/$/,'my-agency/?lang=en'):v.replace('-en.html','.html').replace('my-agency/?lang=en','my-agency/'))})});
  lien.forEach(a=>{a.textContent=en?'FR':'EN';a.hreflang=a.lang=en?'fr':'en';a.setAttribute('href',en?'client-login.html':'client-login-en.html');a.setAttribute('aria-label',en?'Version française':'English version')});fit()};
 lien.forEach(a=>a.addEventListener('click',e=>{if(!etat||typeof window.myeodSwitchLanguage!=='function')return;e.preventDefault();e.stopPropagation();window.myeodSwitchLanguage()},true));
 let lg=H.lang;new MutationObserver(()=>{if(H.lang!==lg){lg=H.lang;trad()}}).observe(H,{attributes:true,attributeFilter:['lang']})}
})();
