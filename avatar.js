(() => {
  const video = document.querySelector('#avatar-video');
  const screen = video?.closest('.avatar-screen');
  const canvas = screen?.querySelector('.avatar-video-canvas');
  const context = canvas?.getContext('2d', { alpha: false });
  if (!video || !screen || !canvas || !context) return;
  video.defaultMuted = true;
  video.muted = true;
  const paused = () => document.documentElement.hasAttribute('data-portrait-paused');
  video.loop = true;
  video.playsInline = true;

  let pending = false;
  let blocked = false;
  let visible = true;
  let reloads = 0;
  let generation = 0;
  let frameRequest = null;
  let painted = false;
  let lastTime = video.currentTime;
  let lastProgress = performance.now();
  const showPoster = () => { if (!painted) screen.classList.remove('has-video-frame'); };

  function paintFrame() {
    if (frameRequest !== null) return;
    const token = generation;
    const reveal = () => {
      if (token !== generation) return;
      frameRequest = null;
      if (!video.error && video.readyState >= 2 && video.videoWidth && video.videoHeight) {
        if (canvas.width !== video.videoWidth || canvas.height !== video.videoHeight) {
          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;
        }
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        painted = true;
        screen.dataset.videoFrames = String(Number(screen.dataset.videoFrames || 0) + 1);
        screen.classList.add('has-video-frame');
      }
      if (!video.paused && !video.ended && visible && !document.hidden) paintFrame();
    };
    frameRequest = typeof video.requestVideoFrameCallback === 'function'
      ? video.requestVideoFrameCallback(reveal)
      : requestAnimationFrame(reveal);
  }

  function start(userGesture = false) {
    if (userGesture) blocked = false;
    if (paused() || document.hidden || !visible || blocked || pending || video.error) return;
    if (!video.paused) { paintFrame(); return; }
    pending = true;
    const token = generation;
    try {
      Promise.resolve(video.play()).then(() => {
        if (paused() || !visible || document.hidden) video.pause();
        else if (token === generation) paintFrame();
      }).catch(error => {
        if (token !== generation) return;
        showPoster();
        if (error.name === 'NotAllowedError') blocked = true;
      }).finally(() => {
        if (token === generation) pending = false;
      });
    } catch {
      pending = false;
      showPoster();
    }
  }

  function recover() {
    showPoster();
    if (paused() || document.hidden || !visible || blocked || reloads >= 2) return;
    reloads++;
    generation++;
    pending = false;
    if (frameRequest !== null) {
      if (typeof video.cancelVideoFrameCallback === 'function') video.cancelVideoFrameCallback(frameRequest);
      else cancelAnimationFrame(frameRequest);
    }
    frameRequest = null;
    lastTime = 0;
    lastProgress = performance.now();
    video.load();
    start();
  }

  video.addEventListener('playing', () => { lastProgress = performance.now(); paintFrame(); });
  video.addEventListener('seeked', paintFrame);
  video.addEventListener('canplay', () => start());
  video.addEventListener('loadeddata', () => start());
  video.addEventListener('emptied', showPoster);
  video.addEventListener('error', recover);
  video.addEventListener('waiting', () => { if (video.readyState < 2) showPoster(); });
  video.addEventListener('timeupdate', () => {
    if (video.currentTime !== lastTime) {
      lastTime = video.currentTime;
      lastProgress = performance.now();
    }
  });
  new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting;
    resume();
  }).observe(video);
  function resume() {
    if (paused() || document.hidden || !visible) { video.pause(); return; }
    lastProgress = performance.now(); start(true);
  }
  document.addEventListener('visibilitychange', resume);
  window.addEventListener('pageshow', resume);
  window.addEventListener('portraitchange', resume);
  document.addEventListener('pointerdown', () => start(true), { passive: true });
  document.addEventListener('keydown', () => start(true));

  // A pending play promise must not permanently prevent recovery.
  setInterval(() => {
    if (paused() || document.hidden || !visible) return;
    if (video.currentTime !== lastTime) {
      lastTime = video.currentTime;
      lastProgress = performance.now();
    } else if (!blocked && performance.now() - lastProgress > 6500) {
      recover();
    }
    start();
  }, 1500);
  start();
})();
