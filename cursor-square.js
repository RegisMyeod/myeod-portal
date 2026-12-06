/* MyEOD — curseur carré orange (accueil, ordinateur uniquement)
   Carré orange de la charte (#FB5A23) qui suit la souris avec de l'inertie.
   Au survol d'un lien ou d'un bouton, il s'étire en cadre autour de l'élément.
   Désactivé : écrans tactiles, fenêtres < 1024 px, « réduire les animations ». */
(function () {
  'use strict';
  var ORANGE = '251,90,35';
  var mq = window.matchMedia;
  if (!mq || !mq('(hover:hover) and (pointer:fine)').matches ||
      !mq('(min-width:1024px)').matches ||
      mq('(prefers-reduced-motion:reduce)').matches) return;

  var SIZE = 10;                       /* taille du carré au repos (px) */
  var PAD = 8;                         /* marge du cadre autour d'un élément */
  var INTERACTIVE = 'a[href],button,[role="button"],summary,label[for],select,.btn';
  var NATIVE = 'input,textarea,[contenteditable="true"]';

  var css = document.createElement('style');
  css.textContent =
    'html.myeod-cursor,html.myeod-cursor *{cursor:none!important}' +
    'html.myeod-cursor input,html.myeod-cursor textarea,html.myeod-cursor [contenteditable="true"]{cursor:text!important}' +
    '.myeod-cursor-sq{position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;' +
    'box-sizing:border-box;border:1.5px solid rgb(' + ORANGE + ');opacity:0;' +
    'transition:opacity .25s ease;will-change:transform,width,height}' +
    '.myeod-cursor-sq.is-on{opacity:1}';
  document.head.appendChild(css);

  var sq = document.createElement('div');
  sq.className = 'myeod-cursor-sq';
  sq.setAttribute('aria-hidden', 'true');
  document.body.appendChild(sq);
  document.documentElement.classList.add('myeod-cursor');

  var mx = -100, my = -100;            /* position réelle de la souris */
  var x = -100, y = -100;              /* position affichée (centre) */
  var w = SIZE, h = SIZE, fill = 1;    /* taille et remplissage affichés */
  var target = null, pressed = false, seen = false, hideNative = false;

  function lerp(a, b, t) { return a + (b - a) * t; }

  function frame() {
    var tx = mx, ty = my, tw = SIZE, th = SIZE, tf = 1;
    if (target && document.contains(target)) {
      var r = target.getBoundingClientRect();
      if (r.width * r.height < innerWidth * innerHeight * 0.35 && r.width > 0) {
        tx = r.left + r.width / 2; ty = r.top + r.height / 2;
        tw = r.width + PAD * 2; th = r.height + PAD * 2; tf = 0;
      } else {                          /* grande zone cliquable : simple carré agrandi */
        tw = th = 28; tf = 0;
      }
    }
    if (pressed) { tw *= 0.6; th *= 0.6; }
    var k = target ? 0.22 : 0.2;
    x = lerp(x, tx, k); y = lerp(y, ty, k);
    w = lerp(w, tw, 0.25); h = lerp(h, th, 0.25); fill = lerp(fill, tf, 0.25);
    sq.style.width = w + 'px'; sq.style.height = h + 'px';
    sq.style.transform = 'translate3d(' + (x - w / 2) + 'px,' + (y - h / 2) + 'px,0)';
    sq.style.backgroundColor = 'rgba(' + ORANGE + ',' + fill.toFixed(3) + ')';
    requestAnimationFrame(frame);
  }

  document.addEventListener('mousemove', function (e) {
    mx = e.clientX; my = e.clientY;
    if (!seen) { seen = true; x = mx; y = my; sq.classList.add('is-on'); }
  }, { passive: true });
  document.addEventListener('mouseover', function (e) {
    var t = e.target;
    hideNative = !!(t.closest && t.closest(NATIVE));
    sq.classList.toggle('is-on', seen && !hideNative);
    target = (t.closest && !hideNative) ? t.closest(INTERACTIVE) : null;
  });
  document.addEventListener('mouseleave', function () { sq.classList.remove('is-on'); });
  document.addEventListener('mouseenter', function () { if (seen) sq.classList.add('is-on'); });
  document.addEventListener('mousedown', function () { pressed = true; });
  document.addEventListener('mouseup', function () { pressed = false; });

  requestAnimationFrame(frame);
})();
