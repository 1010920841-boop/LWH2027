// Reserve the full height on load. Only an explicit action changes a section.
(() => {
  const sections = [...document.querySelectorAll('main > section:has(.fold-panel)')];
  function expand(section, open) {
    section.classList.toggle('is-expanded', open);
    const panel = section.querySelector('.fold-panel');
    panel.inert = !open;
    panel.setAttribute('aria-hidden', String(!open));
    section.querySelector('.fold-toggle').setAttribute('aria-expanded', String(open));
    // The original honors toggle rotates its plus sign into a cross.
    if (section.id !== 'honors') section.querySelector('.fold-symbol').textContent = open ? '−' : '+';
  }
  sections.forEach(section => {
    section.classList.add('auto-fold');
    expand(section,true);
    section.querySelector('.fold-toggle').addEventListener('click', () =>
      expand(section, !section.classList.contains('is-expanded')));
  });
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', event => {
      const hash = link.getAttribute('href');
      const target = document.getElementById(hash.slice(1));
      if (!target) return;
      event.preventDefault();
      if (sections.includes(target)) expand(target,true);
      target.scrollIntoView({behavior:'instant',block:'start'});
      history.replaceState(null,'',hash);
    });
  });
})();
