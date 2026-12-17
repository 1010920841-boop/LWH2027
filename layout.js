(() => {
  const root = document.documentElement;
  function fit() {
    // The reading sections always use the original 1440px design width.
    // Only the hero may scale as one self-contained composition to fit height.
    const scale = window.innerWidth / 1440;
    root.style.setProperty('--page-scale', String(scale));
    root.style.setProperty('--page-offset-x', '0px');
    const header = document.querySelector('.site-header');
    const content = document.querySelector('.hero-content');
    const headerStyle = header ? getComputedStyle(header) : null;
    const headerHeight = header ? header.offsetHeight + (parseFloat(headerStyle.marginTop) || 0) + (parseFloat(headerStyle.marginBottom) || 0) : 98;
    // A subpixel guard keeps the next section below the viewport after zoom rounding.
    const available = Math.max(1, Math.ceil(window.innerHeight / scale - headerHeight) + .125);
    const naturalHeight = (content?.offsetHeight || 565) + 80;
    root.style.setProperty('--hero-canvas-height', `${available}px`);
    root.style.setProperty('--hero-fit', String(Math.min(1, available / naturalHeight)));
  }
  function observeLayout() {
    const observer = new ResizeObserver(fit);
    ['.site-header', '.hero-content'].forEach(selector => {
      const element = document.querySelector(selector);
      if (element) observer.observe(element);
    });
    document.fonts?.ready.then(fit);
    fit();
  }
  fit();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', observeLayout, {once:true});
  else observeLayout();
  window.addEventListener('resize', fit, {passive:true});
  window.addEventListener('pageshow', fit);
})();
