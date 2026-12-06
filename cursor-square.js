/* MyEOD — curseur carré orange (accueil, ordinateur uniquement)
   Carré orange de la charte (#FB5A23) qui suit la souris avec de l'inertie.
   Il laisse une traînée qui s'efface en quelques instants. Au survol d'un lien ou
   d'un bouton, il s'étire en cadre autour de l'élément.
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

  /* Traînée : fine ligne orange qui s'estompe en ~0,7 s (canvas plein écran) */
  var LIFE = 700, MAXPTS = 240;
  var cv = document.createElement('canvas');
  cv.setAttribute('aria-hidden', 'true');
  cv.style.cssText = 'position:fixed;left:0;top:0;width:100vw;height:100vh;pointer-events:none;z-index:2147482999';
  document.body.appendChild(cv);
  var cx = cv.getContext('2d'), dpr = Math.min(window.devicePixelRatio || 1, 2);
  var trail = [], lastX = null, lastY = null, drawn = false, paused = true;
  function fit() {
    cv.width = Math.round(innerWidth * dpr); cv.height = Math.round(innerHeight * dpr);
    cx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  fit(); window.addEventListener('resize', fit);

  var mx = -100, my = -100;            /* position réelle de la souris */
  var x = -100, y = -100;              /* position affichée (centre) */
  var w = SIZE, h = SIZE, fill = 1;    /* taille et remplissage affichés */
  var target = null, pressed = false, seen = false, hideNative = false;

  function lerp(a, b, t) { return a + (b - a) * t; }

  function drawTrail(now) {
    if (!(seen && !target && !hideNative)) { paused = true; }
    else {
      var dx = x - (lastX === null ? x : lastX), dy = y - (lastY === null ? y : lastY);
      var dist = Math.sqrt(dx * dx + dy * dy);
      if (dist > 0.5) {                 /* points intermédiaires : trait continu même à grande vitesse */
        var n = Math.min(Math.ceil(dist / 4), 30);
        for (var i = 1; i <= n; i++) {
          trail.push({ x: (lastX === null ? x : lastX) + dx * i / n,
                       y: (lastY === null ? y : lastY) + dy * i / n, t: now, b: paused && i === 1 });
        }
        paused = false;
        if (trail.length > MAXPTS) trail.splice(0, trail.length - MAXPTS);
      }
    }
    lastX = x; lastY = y;
    if (!trail.length) { if (drawn) { cx.clearRect(0, 0, innerWidth, innerHeight); drawn = false; } return; }
    cx.clearRect(0, 0, innerWidth, innerHeight);
    var keep = [], prev = null;
    cx.lineCap = 'round';
    for (var j = 0; j < trail.length; j++) {
      var p = trail[j], age = (now - p.t) / LIFE;
      if (age >= 1) { prev = null; continue; }
      if (prev && !p.b) {               /* segment fin, de plus en plus pâle et mince */
        cx.strokeStyle = 'rgba(' + ORANGE + ',' + (Math.pow(1 - age, 1.5) * 0.9).toFixed(3) + ')';
        cx.lineWidth = 3 * (1 - age * 0.6);
        cx.beginPath(); cx.moveTo(prev.x, prev.y); cx.lineTo(p.x, p.y); cx.stroke();
      }
      prev = p; keep.push(p);
    }
    trail = keep; drawn = true;
  }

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
    drawTrail(performance.now());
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
