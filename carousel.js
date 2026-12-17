(() => {
  const track = document.querySelector('#project-track');
  const originals = [...track.children];
  const count = document.querySelector('#project-count');
  const play = document.querySelector('#projects-play');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const size = originals.length;
  const pad = n => String(n).padStart(2, '0');

  // Repeated runs on both sides make the conveyor continuous in either direction.
  const cloneCard = card => {
    const clone = card.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    clone.querySelectorAll('button, a').forEach(control => { control.tabIndex = -1; });
    return clone;
  };
  const leading = originals.map(cloneCard).reverse();
  leading.forEach(clone => track.prepend(clone));
  for (let run = 0; run < 2; run++) originals.forEach(card => track.append(cloneCard(card)));

  const cycleWidth = () => track.children[size].offsetLeft - track.children[0].offsetLeft;
  const cardPitch = () => track.children[1].offsetLeft - track.children[0].offsetLeft;
  const wrap = () => {
    const width = cycleWidth();
    if (!width) return;
    if (position <= 0) position += width;
    else if (position >= width * 2) position -= width;
    track.scrollLeft = position;
  };
  function updateCount() {
    const pitch = cardPitch() || 1;
    // Count the nearest three cards, ignoring a sliver of the previous run.
    const first = ((Math.round(track.scrollLeft / pitch) % size) + size) % size;
    const last = (first + Math.min(3, size) - 1) % size;
    const range = last < first
      ? [0, 1, 2].map(i => pad((first + i) % size + 1)).join(' · ')
      : pad(first + 1) + ' – ' + pad(last + 1);
    const label = range + ' / ' + pad(size);
    if (count.textContent !== label) count.textContent = label;
  }
  let playing = !reduced.matches;
  let visible = false;
  let hovered = false;
  let dragging = false;
  let manualUntil = 0;
  let lastFrame = 0;
  let positioned = false;
  let position = 0;
  const focusPaused = () => track.contains(document.activeElement) &&
    document.activeElement.matches(':focus-visible');
  const paused = now => !playing || reduced.matches || hovered || dragging ||
    focusPaused() || !visible || document.hidden || now < manualUntil ||
    Boolean(document.querySelector('dialog[open]'));

  function updateButton() {
    play.setAttribute('aria-pressed', String(playing));
    play.title = playing ? '暂停项目自动滚动' : '继续项目自动滚动';
    play.setAttribute('aria-label', play.title);
  }
  function nudge(direction) {
    const pitch = cardPitch();
    if (!pitch) return;
    manualUntil = performance.now() + 900;
    position = track.scrollLeft + direction * pitch;
    track.scrollTo({left:position,
      behavior:reduced.matches ? 'instant' : 'smooth'});
  }
  play.addEventListener('click', () => {
    playing = !playing;
    manualUntil = 0;
    lastFrame = performance.now();
    updateButton();
  });
  document.getElementById('projects-prev').addEventListener('click', () => nudge(-1));
  document.getElementById('projects-next').addEventListener('click', () => nudge(1));
  track.addEventListener('keydown', event => {
    if (event.target !== track || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    nudge(event.key === 'ArrowLeft' ? -1 : 1);
  });
  track.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse') hovered = true;
  });
  track.addEventListener('pointerleave', event => {
    if (event.pointerType !== 'touch') {
      hovered = false;
      lastFrame = performance.now();
    }
  });
  track.addEventListener('wheel', () => {
    manualUntil = performance.now() + 900;
    setTimeout(() => { position = track.scrollLeft; }, 90);
  }, {passive:true});
  track.addEventListener('touchstart', () => {
    dragging = true;
    position = track.scrollLeft;
  }, {passive:true});
  const finishTouch = () => {
    dragging = false;
    manualUntil = performance.now() + 700;
    position = track.scrollLeft;
    lastFrame = performance.now();
  };
  track.addEventListener('touchend', finishTouch, {passive:true});
  track.addEventListener('touchcancel', finishTouch, {passive:true});
  track.addEventListener('scroll', updateCount, {passive:true});

  // Only deliberate mouse drags are captured; touch, trackpads and the scrollbar stay native.
  let drag = null;
  let suppressClick = false;
  track.addEventListener('pointerdown', event => {
    suppressClick = false;
    if (event.pointerType !== 'mouse' || event.button !== 0 || !event.isPrimary ||
        !event.target.closest('.project-card')) return;
    position = track.scrollLeft;
    drag = {
      id:event.pointerId, x:event.clientX, left:track.scrollLeft,
      zoom:track.getBoundingClientRect().width / track.offsetWidth
    };
  });
  window.addEventListener('pointermove', event => {
    if (!drag || drag.id !== event.pointerId || !event.buttons) return;
    const delta = (event.clientX - drag.x) / drag.zoom;
    if (!suppressClick && Math.abs(delta) < 5) return;
    if (!suppressClick) {
      track.setPointerCapture(event.pointerId);
      track.classList.add('dragging');
      suppressClick = true;
    }
    dragging = true;
    position = drag.left - delta;
    track.scrollLeft = position;
    wrap();
    position = track.scrollLeft;
  });
  function release(event) {
    if (!drag || (event.pointerId != null && drag.id !== event.pointerId)) return;
    drag = null;
    dragging = false;
    if (suppressClick) {
      track.classList.remove('dragging');
      setTimeout(() => { suppressClick = false; }, 0);
    }
    wrap();
    manualUntil = performance.now() + 700;
    lastFrame = performance.now();
  }
  ['pointerup', 'pointercancel', 'lostpointercapture', 'blur']
    .forEach(type => window.addEventListener(type, release));
  track.addEventListener('click', event => {
    if (suppressClick) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }, true);

  function placeAtMiddleRun() {
    const width = cycleWidth();
    if (!width) return;
    if (!positioned) {
      position = track.scrollLeft = width;
      positioned = true;
    }
    updateCount();
  }
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) placeAtMiddleRun();
  }, {threshold:.1}).observe(track);
  new ResizeObserver(placeAtMiddleRun).observe(track);
  document.addEventListener('visibilitychange', () => { lastFrame = performance.now(); });
  reduced.addEventListener('change', () => {
    if (reduced.matches) playing = false;
    updateButton();
  });

  updateButton();
  function frame(now) {
    const delta = lastFrame ? Math.min(now - lastFrame, 50) : 0;
    lastFrame = now;
    if (paused(now)) position = track.scrollLeft;
    else {
      // Advance the viewport so cards enter from the right and move left.
      position += delta * .0286;
      wrap();
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
