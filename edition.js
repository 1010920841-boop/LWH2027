// Local interaction preferences; no network, tracking or persistent storage.
(() => {
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const toggle = document.querySelector('.motion-switch');
  function pause(value) {
    root.toggleAttribute('data-portrait-paused',value);
    toggle.dataset.paused = String(value);
    toggle.title = (value ? '播放' : '暂停') + '人物和圆环动画';
    toggle.setAttribute('aria-label',toggle.title);
    window.dispatchEvent(new Event('portraitchange'));
  }
  pause(reduced.matches);
  toggle.onclick = () => pause(!root.hasAttribute('data-portrait-paused'));
  reduced.addEventListener('change', () => pause(reduced.matches));
  window.addEventListener('keydown',()=>root.setAttribute('data-keyboard',''),true);
  window.addEventListener('pointerdown',()=>root.removeAttribute('data-keyboard'),true);
  window.addEventListener('pointermove',()=>{
    if(root.hasAttribute('data-keyboard')) root.removeAttribute('data-keyboard');
  },{passive:true});
  const topMenu=document.querySelector('.quick-nav');
  function showNav(){
    const away=window.scrollY > window.innerHeight*.62;
    if(away !== topMenu.classList.contains('is-away')){
      topMenu.classList.toggle('is-away',away);
      topMenu.inert=!away;
      if (!away) {
        topMenu.classList.remove('is-open');
        topMenu.querySelector('a.back-to-top').setAttribute('aria-expanded','false');
        const links=topMenu.querySelector('.quick-links');
        links.inert=true;
        links.setAttribute('aria-hidden','true');
      }
    }
  }
  topMenu.inert=true;
  addEventListener('scroll',showNav,{passive:true});
  addEventListener('resize',showNav);
  showNav();
})();

// The cover drawings echo architectural linework: orbit, route, layers, frequency, surface.
(() => {
  const repeat=(n,make)=>Array.from({length:n},(_,i)=>make(i)).join('');
  const marks=[
    repeat(10,i=>'<ellipse cx="120" cy="120" rx="100" ry="43" transform="rotate('+i*18+' 120 120)"/>'),
    repeat(9,i=>'<rect x="'+(18+i*9)+'" y="'+(18+i*9)+'" width="'+(202-18*i)+'" height="'+(202-18*i)+'" rx="'+(64-i*6)+'" transform="rotate(-30 120 120)"/>'),
    repeat(9,i=>'<path transform="translate(0 '+(i*13)+')" d="M12 65 120 13 228 65 120 117Z"/>'),
    repeat(13,i=>'<path transform="translate(0 '+(i*8)+')" d="M0 110C70 110 55 -32 126 55S190 110 245 30"/>'),
    repeat(12,i=>'<rect x="47" y="47" width="146" height="146" transform="rotate('+i*7.5+' 120 120)"/>')
  ];
  document.querySelectorAll('.project-visual').forEach((node,i)=>{
    if (marks[i]) node.insertAdjacentHTML('beforeend','<svg class="cover-mark" aria-hidden="true" viewBox="0 0 240 240" stroke="currentColor" stroke-width="1" fill="none">'+marks[i]+'</svg>');
  });
})();
