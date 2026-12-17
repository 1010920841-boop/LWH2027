(() => {
  const stage = document.querySelector('.avatar-stage');
  const svg = stage?.querySelector('.hero-orbits');
  const card = stage?.querySelector('.avatar-card');
  if (!stage || !svg || !card) return;

  const orbitRadiusX = 270;
  const orbitRadiusY = 220;
  const rotations = [-34, 34].map(value => value * Math.PI / 180);
  const paths = [0, 1].map(index => svg.querySelector(`[data-hero-ring="${index}-front"]`));
  svg.querySelector('.hero-orbit-back')?.setAttribute('display', 'none');

  function position() {
    // Both orbit paths share the exact center and fixed size of the current portrait.
    stage.style.setProperty('--hero-orbit-x', `${card.offsetLeft + card.offsetWidth / 2}px`);
    stage.style.setProperty('--hero-orbit-y', `${card.offsetTop + card.offsetHeight / 2}px`);
  }
  function draw() {
    paths.forEach((path, index) => {
      const rotation = rotations[index];
      const cos = Math.cos(rotation), sin = Math.sin(rotation);
      let d = '';
      for (let step = 0; step <= 192; step++) {
        const angle = step / 192 * Math.PI * 2;
        const x = orbitRadiusX * Math.cos(angle);
        const y = orbitRadiusY * Math.sin(angle);
        const px = 300 + cos * x - sin * y;
        const py = 300 + sin * x + cos * y;
        d += (step === 0 ? 'M' : 'L') + px.toFixed(2) + ',' + py.toFixed(2);
      }
      path.setAttribute('d', d + 'Z');
    });
  }
  function syncMotion() {
    const paused = document.hidden ||
      document.documentElement.hasAttribute('data-portrait-paused') ||
      !stageIsVisible;
    svg.toggleAttribute('data-paused', paused);
  }
  let stageIsVisible = false;
  new ResizeObserver(position).observe(card);
  new ResizeObserver(position).observe(stage);
  new IntersectionObserver(([entry]) => {
    stageIsVisible = entry.isIntersecting;
    syncMotion();
  }).observe(stage);
  window.addEventListener('portraitchange', syncMotion);
  document.addEventListener('visibilitychange', syncMotion);
  position();
  draw();
  syncMotion();
})();
