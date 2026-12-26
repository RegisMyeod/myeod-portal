/* Espace collaborateurs : bascule entre la page de connexion à la charte et l'espace connecté, inchangé.
   Ne touche ni aux formulaires, ni à la session, ni aux droits. */
(()=>{'use strict';
const D=document,H=D.documentElement,$=i=>D.getElementById(i);
const W=$('workspace'),L=$('login-area'),P=$('password-area'),old=[...D.querySelectorAll('.anc')],neuf=[...D.querySelectorAll('.nvc')];
const media=new Map(old.map(e=>[e,e.dataset.media||'all']));let etat=null;
const upd=()=>{const co=!W.hidden||(L.hidden&&P.hidden);if(co===etat)return;const avant=etat;etat=co;
 old.forEach(e=>{e.media=co?media.get(e):'not all'});neuf.forEach(e=>{e.media=co?'not all':'all'});
 D.querySelectorAll('.nv').forEach(e=>{e.hidden=co;e.style.display=co?'none':''});
 if(avant!==null)scrollTo(0,0)};
new MutationObserver(upd).observe(D.querySelector('.cor'),{subtree:true,attributes:true,attributeFilter:['hidden']});
upd();
/* largeur du formulaire = largeur du titre */
const h=D.querySelector('.nvt .cxt'),fit=()=>{const r=D.createRange();r.selectNodeContents(h);const x=[...r.getClientRects()].map(c=>c.right);if(!x.length)return;const w=Math.max(...x)-h.getBoundingClientRect().left;if(w>0)H.style.setProperty('--tw',Math.max(H.lang==='en'?520:420,Math.round(w))+'px')};
fit();D.fonts&&D.fonts.ready.then(fit);addEventListener('resize',fit);
})();
