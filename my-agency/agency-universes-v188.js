/* Local photo sequences. Add future universes here and to the two language selectors. */
(() => {
  'use strict';
  const UNIVERSES = { boardsports: { base: 'assets/universes/boardsports/', images: [["glisse-001.jpg", 747], ["glisse-002.jpg", 373], ["glisse-003.jpg", 386], ["glisse-004.jpg", 747], ["glisse-005.jpg", 747], ["glisse-006.jpg", 420], ["glisse-007.jpg", 747], ["glisse-008.jpg", 747], ["glisse-009.jpg", 374], ["glisse-010.jpg", 373], ["glisse-011.jpg", 421], ["glisse-012.jpg", 841], ["glisse-013.jpg", 373], ["glisse-014.jpg", 373], ["glisse-015.jpg", 373], ["glisse-016.jpg", 878], ["glisse-017.jpg", 405], ["glisse-018.jpg", 747], ["glisse-019.jpg", 560], ["glisse-020.jpg", 750], ["glisse-021.jpg", 821], ["glisse-022.jpg", 1438], ["glisse-023.jpg", 560], ["glisse-024.jpg", 1259], ["glisse-025.jpg", 840], ["glisse-026.jpg", 840], ["glisse-027.jpg", 840], ["glisse-028.jpg", 840], ["glisse-029.jpg", 374], ["glisse-030.jpg", 840], ["glisse-031.jpg", 373], ["glisse-032.jpg", 840], ["glisse-033.jpg", 374], ["glisse-034.jpg", 374], ["glisse-035.jpg", 315], ["glisse-036.jpg", 995], ["glisse-037.jpg", 315], ["glisse-038.jpg", 995], ["glisse-039.jpg", 994], ["glisse-040.jpg", 994], ["glisse-041.jpg", 1244], ["glisse-042.jpg", 278], ["glisse-043.jpg", 996], ["glisse-044.jpg", 900], ["glisse-045.jpg", 1010], ["glisse-046.jpg", 427], ["glisse-047.jpg", 315], ["glisse-048.jpg", 995], ["glisse-049.jpg", 942], ["glisse-050.jpg", 559], ["glisse-051.jpg", 559], ["glisse-052.jpg", 563], ["glisse-053.jpg", 996], ["glisse-054.jpg", 995], ["glisse-055.jpg", 995], ["glisse-056.jpg", 648], ["glisse-057.jpg", 995], ["glisse-058.jpg", 995], ["glisse-059.jpg", 1064], ["glisse-060.jpg", 995], ["glisse-061.jpg", 840], ["glisse-062.jpg", 373], ["glisse-063.jpg", 374], ["glisse-064.jpg", 374], ["glisse-065.jpg", 1349], ["glisse-066.jpg", 1886], ["glisse-067.jpg", 374], ["glisse-068.jpg", 374], ["glisse-069.jpg", 1060], ["glisse-070.jpg", 575], ["glisse-071.jpg", 388], ["glisse-072.jpg", 561], ["glisse-073.jpg", 836], ["glisse-074.jpg", 996], ["glisse-075.jpg", 1153], ["glisse-076.jpg", 836], ["glisse-077.jpg", 560], ["glisse-078.jpg", 315]] } };
  for (const key of ['onshore','offshore','maritime','sailing','transport','cities','art','travel']) UNIVERSES[key]={base:'',images:[]};
  UNIVERSES.aviation = { base: 'assets/universes/aviation/', images: [["aviation-001.jpg", 315], ["aviation-002.jpg", 339], ["aviation-003.jpg", 1050], ["aviation-004.jpg", 995], ["aviation-005.jpg", 315], ["aviation-006.jpg", 995], ["aviation-007.jpg", 315], ["aviation-011.jpg", 315], ["aviation-012.jpg", 995], ["aviation-014.jpg", 293], ["aviation-018.jpg", 1152], ["aviation-019.jpg", 272], ["aviation-020.jpg", 1152], ["aviation-021.jpg", 747], ["aviation-022.jpg", 747], ["aviation-023.jpg", 840], ["aviation-024.jpg", 1004], ["aviation-025.jpg", 896], ["aviation-026.jpg", 1018], ["aviation-027.jpg", 544], ["aviation-028.jpg", 587], ["aviation-029.jpg", 1049], ["aviation-030.jpg", 373], ["aviation-031.jpg", 1064], ["aviation-032.jpg", 769], ["aviation-033.jpg", 575], ["aviation-034.jpg", 904], ["aviation-035.jpg", 330], ["aviation-036.jpg", 550], ["aviation-037.jpg", 642], ["aviation-038.jpg", 987], ["aviation-039.jpg", 469], ["aviation-040.jpg", 872], ["aviation-041.jpg", 705], ["aviation-042.jpg", 1237], ["aviation-043.jpg", 840], ["aviation-044.jpg", 902], ["aviation-045.jpg", 817], ["aviation-046.jpg", 953], ["aviation-047.jpg", 366], ["aviation-048.jpg", 403], ["aviation-049.jpg", 835], ["aviation-050.jpg", 1097], ["aviation-051.jpg", 955], ["aviation-052.jpg", 840]] };
  UNIVERSES.onshore = { base: 'assets/universes/onshore/', images: [["onshore-009.jpg", 996], ["onshore-016.jpg", 747], ["onshore-017.jpg", 578], ["onshore-014.jpg", 996], ["onshore-019.jpg", 747], ["onshore-010.jpg", 996], ["onshore-003.jpg", 996], ["onshore-022.jpg", 747], ["onshore-007.jpg", 996], ["onshore-015.jpg", 996], ["onshore-018.jpg", 747], ["onshore-012.jpg", 996], ["onshore-008.jpg", 996], ["onshore-013.jpg", 996], ["onshore-004.jpg", 996], ["onshore-011.jpg", 996], ["onshore-021.jpg", 747]] };
  UNIVERSES.offshore = { base: 'assets/universes/offshore/', images: [["offshore-028.jpg", 420], ["offshore-024.jpg", 420], ["offshore-050.jpg", 690], ["offshore-056.jpg", 996], ["offshore-022.jpg", 420], ["offshore-032.jpg", 747], ["offshore-011.jpg", 994], ["offshore-060.jpg", 1260], ["offshore-041.jpg", 287], ["offshore-057.jpg", 996], ["offshore-010.jpg", 996], ["offshore-044.jpg", 996], ["offshore-052.jpg", 996], ["offshore-027.jpg", 420], ["offshore-036.jpg", 840], ["offshore-054.jpg", 996], ["offshore-040.jpg", 420], ["offshore-029.jpg", 420], ["offshore-031.jpg", 747], ["offshore-042.jpg", 560], ["offshore-014.jpg", 996], ["offshore-034.jpg", 747], ["offshore-025.jpg", 420], ["offshore-015.jpg", 315], ["offshore-018.jpg", 996], ["offshore-019.jpg", 996], ["offshore-051.jpg", 996], ["offshore-038.jpg", 420], ["offshore-026.jpg", 187], ["offshore-005.jpg", 441], ["offshore-021.jpg", 996], ["offshore-049.jpg", 996], ["offshore-035.jpg", 747], ["offshore-039.jpg", 747], ["offshore-055.jpg", 996], ["offshore-002.jpg", 994], ["offshore-003.jpg", 871], ["offshore-006.jpg", 966], ["offshore-053.jpg", 996], ["offshore-020.jpg", 996], ["offshore-023.jpg", 420], ["offshore-059.jpg", 996], ["offshore-047.jpg", 996], ["offshore-045.jpg", 996], ["offshore-012.jpg", 315], ["offshore-009.jpg", 996], ["offshore-013.jpg", 994], ["offshore-043.jpg", 996], ["offshore-058.jpg", 994], ["offshore-008.jpg", 315], ["offshore-030.jpg", 747], ["offshore-004.jpg", 315], ["offshore-007.jpg", 994], ["offshore-048.jpg", 996], ["offshore-016.jpg", 1212], ["offshore-033.jpg", 420], ["offshore-046.jpg", 315]] };
  UNIVERSES.maritime = { base: 'assets/universes/maritime/', images: [["maritime-024.jpg", 315], ["maritime-003.jpg", 1038], ["maritime-007.jpg", 994], ["maritime-014.jpg", 996], ["maritime-026.jpg", 996], ["maritime-015.jpg", 994], ["maritime-012.jpg", 840], ["maritime-023.jpg", 315], ["maritime-004.jpg", 1212], ["maritime-021.jpg", 315], ["maritime-017.jpg", 1212], ["maritime-010.jpg", 996], ["maritime-013.jpg", 747], ["maritime-008.jpg", 880], ["maritime-028.jpg", 994], ["maritime-006.jpg", 994], ["maritime-016.jpg", 994], ["maritime-022.jpg", 996], ["maritime-018.jpg", 902], ["maritime-025.jpg", 315], ["maritime-019.jpg", 1099], ["maritime-001.jpg", 1212], ["maritime-020.jpg", 315], ["maritime-002.jpg", 1212]] };
  // One draw per page, shared by both languages; explicit preview choices stay deterministic.
  const openingDraw = Math.random();
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  /* touch-color:start */
  function bindTouchColor(track) {
    let contact = null;
    const moved = (e, start) => Math.hypot(e.clientX - start.x, e.clientY - start.y) > 12;
    track.addEventListener('pointerdown', e => {
      if (e.pointerType !== 'touch' && e.pointerType !== 'pen') return;
      if (e.isPrimary === false) { contact = null; return; }
      const image = e.target.closest('img');
      contact = image && track.contains(image) ? { image, id: e.pointerId, x: e.clientX, y: e.clientY, time: e.timeStamp, scroll: window.scrollY } : null;
    }, { passive: true });
    track.addEventListener('pointermove', e => {
      if (contact && e.pointerId === contact.id && moved(e, contact)) contact = null;
    }, { passive: true });
    track.addEventListener('pointercancel', () => { contact = null; }, { passive: true });
    track.addEventListener('pointerup', e => {
      if (!contact || e.pointerId !== contact.id) return;
      const start = contact; contact = null;
      if (moved(e, start) || e.timeStamp - start.time > 500 || Math.abs(window.scrollY - start.scroll) > 4) return;
      if (!track.contains(start.image) || e.target.closest('img') !== start.image) return;
      const wasColor = start.image.classList.contains('is-color');
      track.querySelectorAll('img.is-color').forEach(img => img.classList.remove('is-color'));
      if (!wasColor) start.image.classList.add('is-color');
    }, { passive: true });
  }
  /* touch-color:end */
  document.querySelectorAll('.agency-universes').forEach(section => {
    const box = section.querySelector('.agency-universes-strip');
    const track = section.querySelector('.agency-universes-track');
    bindTouchColor(track);
    const button = section.querySelector('.agency-universes-pause');
    const select = section.querySelector('select');
    const defaultUniverse = 'boardsports';
    if (!UNIVERSES[select.value]) select.value = defaultUniverse;
    const galleries = {...UNIVERSES};
    let manuallyChosen = false, initialChoiceDone = false;
    // The menu only offers the universes that have photographs.
    const options = Array.from(select.options);
    function listOptions(keep) {
      const shown = options.filter(o => o.value === keep || galleries[o.value]?.images.length > 0);
      if (shown.length === select.options.length && shown.every((o, i) => select.options[i] === o)) return;
      const value = select.value;
      select.replaceChildren(...shown);
      if (shown.some(o => o.value === value)) select.value = value;
    }
    listOptions();
    let universe = galleries[select.value];
    const empty = document.createElement('p');empty.className='agency-universes-empty';empty.setAttribute('role','status');empty.hidden=true;box.append(empty);
    let queue = [], last = null, x = 0, prev = null, raf = 0;
    let past = [], pending = 0, stepRaf = 0, stepPrev = null;
    let inView = false, paused = reduced.matches;
    const gap = 4;
    const scale = () => box.clientHeight / 560;
    function next() {
      if (!queue.length) {
        queue = universe.images.slice();
        for (let i = queue.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [queue[i], queue[j]] = [queue[j], queue[i]];
        }
        if (last && queue[queue.length - 1][0] === last) queue.unshift(queue.pop());
      }
      const item = queue.pop(); last = item[0]; return item;
    }
    const span = img => Number(img.dataset.width) * scale() + gap;
    function make([file, originalWidth]) {
      const img = new Image();
      // My agency hides section images without .ld; these local images have their own loader.
      img.className = 'ld';
      img.alt = ''; img.decoding = 'async'; img.draggable = false;
      img.width = originalWidth; img.height = 560; img.dataset.width = originalWidth; img.dataset.file = file;
      img.style.width = (originalWidth * scale()) + 'px';
      img.src = universe.base + file;
      return img;
    }
    const itemOf = img => [img.dataset.file, Number(img.dataset.width)];
    function fill() {
      if (!universe.images.length || !box.clientWidth || !box.clientHeight) return;
      let width = Array.from(track.children).reduce((sum, img) => sum + span(img), 0) + x;
      while (width < box.clientWidth * 2 && track.children.length < 32) {
        const img = make(next());
        track.appendChild(img); width += span(img);
      }
    }
    // Moves the strip by d pixels: d < 0 goes forward, d > 0 goes back.
    function shift(d) {
      if (!universe.images.length || !box.clientWidth) return;
      x += d;
      while (x > 0) {
        const img = make(past.pop() || next());
        track.prepend(img); x -= span(img);
      }
      let first = track.firstElementChild;
      while (first && -x >= span(first)) {
        x += span(first); past.push(itemOf(first)); if (past.length > 300) past.shift();
        first.remove(); first = track.firstElementChild;
      }
      let total = Array.from(track.children).reduce((sum, img) => sum + span(img), 0) + x;
      let end = track.lastElementChild;
      while (d > 0 && end && total - span(end) > box.clientWidth * 2) {
        total -= span(end); queue.push(itemOf(end)); end.remove(); end = track.lastElementChild;
      }
      fill(); track.style.transform = `translate3d(${x}px,0,0)`;
    }
    function glide(t) {
      const dt = stepPrev === null ? 16 : Math.min(t - stepPrev, 50); stepPrev = t;
      const d = Math.abs(pending) < 1 ? pending : pending * (1 - Math.exp(-dt / 110));
      pending -= d; shift(d);
      if (pending) stepRaf = requestAnimationFrame(glide);
      else { stepRaf = 0; stepPrev = null; }
    }
    function move(direction) {
      const distance = direction * Math.max(240, box.clientWidth * 0.75);
      if (reduced.matches) { shift(-distance); return; }
      pending -= distance;
      if (!stepRaf) stepRaf = requestAnimationFrame(glide);
    }
    const stage = document.createElement('div'); stage.className = 'agency-universes-stage';
    box.before(stage); stage.append(box);
    const arrows = [[-1, 'is-prev', 'M15 4 7 12l8 8', 'Photos précédentes', 'Previous photos'], [1, 'is-next', 'M9 4l8 8-8 8', 'Photos suivantes', 'Next photos']].map(([direction, side, path, fr, en]) => {
      const arrow = document.createElement('button');
      arrow.type = 'button'; arrow.className = 'agency-universes-arrow ' + side;
      arrow.setAttribute('aria-label', section.dataset.universeLang === 'en' ? en : fr);
      arrow.innerHTML = `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><path d="${path}"/></svg>`;
      arrow.addEventListener('click', () => move(direction));
      stage.append(arrow); return arrow;
    });
    function canPlay() { return universe.images.length > 0 && !paused && inView && !document.hidden && box.clientWidth > 0; }
    function frame(t) {
      raf = 0;
      if (!canPlay()) { prev = null; return; }
      if (prev !== null) shift(-(Math.min(t - prev, 100) / 1000 * Number(box.dataset.speed) * scale()));
      prev = t; raf = requestAnimationFrame(frame);
    }
    function sync() {
      // Display the default sequence even when paused or waiting for intersection.
      fill();
      empty.hidden=universe.images.length>0;button.disabled=!universe.images.length;
      for (const arrow of arrows) arrow.hidden=!universe.images.length;
      const label=select.selectedOptions[0]?.textContent||select.value;box.setAttribute('aria-label',label+' — My agency');box.dataset.universe=select.value;track.dataset.universe=select.value;
      empty.textContent=section.dataset.universeLang==='en'?'The '+label+' gallery is being prepared.':'Le bandeau '+label+' est en préparation.';
      button.textContent = paused ? button.dataset.resume : button.dataset.pause;
      if (canPlay()) { fill(); if (!raf) raf = requestAnimationFrame(frame); }
      else { if (raf) cancelAnimationFrame(raf); raf = 0; prev = null; }
    }
    button.addEventListener('click', () => { paused = !paused; sync(); });
    section.addEventListener('myeod-universe-gallery',event=>{
      const key=event.detail?.universe;if(!Object.hasOwn(galleries,key))return;
      const device=innerWidth<=639?'mobile':'desktop';
      const images=(event.detail?.photos||[]).map(p=>{
        const files=(p.variants?.find(v=>v.device===device)?.files||[]).filter(f=>f.format==='JPEG'&&f.url?.startsWith('https://kewhxzitwdrnpsnzlihn.supabase.co/storage/v1/object/sign/myeod-agency-library/')&&!f.url.includes('/originals/')).sort((a,b)=>a.width-b.width);
        const file=files.find(f=>f.width>=1120)||files.at(-1);return file?[file.url,Math.max(1,Math.round(file.width/file.height*560))]:null;
      }).filter(Boolean);
      galleries[key]=images.length?{base:'',images}:UNIVERSES[key];
      if(event.detail.preview){listOptions(key);select.value=key;}else listOptions(select.value);
      if(select.value!==key)return;
      track.dataset.agencyArea=event.detail.area;universe=galleries[key];queue=[];past=[];pending=0;last=null;x=0;prev=null;
      track.replaceChildren();track.style.transform='translate3d(0,0,0)';fill();sync();
    });
    section.addEventListener('myeod-universe-galleries-ready',()=>{
      if(initialChoiceDone)return;initialChoiceDone=true;
      if(manuallyChosen)return;
      const available=Object.keys(galleries).filter(key=>galleries[key].images.length>0);
      if(!available.length)return;
      select.value=available[Math.floor(openingDraw*available.length)];
      delete track.dataset.agencyArea;universe=galleries[select.value];queue=[];past=[];pending=0;last=null;x=0;prev=null;
      track.replaceChildren();track.style.transform='translate3d(0,0,0)';sync();
    });
    select.addEventListener('change', () => {
      manuallyChosen=true;
      if (!galleries[select.value]) return;
      delete track.dataset.agencyArea;universe = galleries[select.value]; queue = []; past = []; pending = 0; last = null; x = 0;
      paused = reduced.matches;
      track.replaceChildren(); track.style.transform = 'translate3d(0,0,0)'; fill(); sync();
    });
    new IntersectionObserver(entries => {
      inView = entries[0].isIntersecting;
      if (inView) fill(); sync();
    }, { rootMargin: '150px' }).observe(box);
    new ResizeObserver(() => {
      if (!box.clientWidth || !box.clientHeight) { sync(); return; }
      for (const img of track.children) img.style.width = (Number(img.dataset.width) * scale()) + 'px';
      x = 0; prev = null; track.style.transform = 'translate3d(0,0,0)';
      if (inView) fill(); sync();
    }).observe(box);
    document.addEventListener('visibilitychange', sync);
    reduced.addEventListener('change', () => { paused = reduced.matches; sync(); });
    sync();
  });
})();
