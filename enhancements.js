(() => {
  const navLinks = [...document.querySelectorAll('.main-nav a')];
  const byHash = new Map(navLinks.map(link => [link.hash, link]));
  let frame = 0;

  function select(link) {
    navLinks.forEach(item => {
      const current = item === link;
      item.classList.toggle('is-nav-current', current);
      if (current) item.setAttribute('aria-current', 'location');
      else item.removeAttribute('aria-current');
    });
  }

  function syncSection() {
    frame = 0;
    const marker = Math.min(window.innerHeight * .38, 340);
    const section = navLinks
      .map(link => document.querySelector(link.hash))
      .filter(Boolean)
      .find(node => {
        const rect = node.getBoundingClientRect();
        return rect.top <= marker && rect.bottom > marker;
      });
    if (section) select(byHash.get(`#${section.id}`));
    else if (window.scrollY < 8) select(null);
  }

  navLinks.forEach(link => link.addEventListener('click', () => select(link)));
  window.addEventListener('scroll', () => {
    if (!frame) frame = requestAnimationFrame(syncSection);
  }, {passive:true});
  window.addEventListener('resize', () => {
    if (!frame) frame = requestAnimationFrame(syncSection);
  }, {passive:true});
  document.fonts?.ready.then(syncSection);
  syncSection();
})();

(() => {
  const nav = document.querySelector('.quick-nav');
  const hub = nav.querySelector('.back-to-top');
  const links = nav.querySelector('.quick-links');
  let leaveTimer;
  function openMenu(open) {
    clearTimeout(leaveTimer);
    nav.classList.toggle('is-open', open);
    hub.setAttribute('aria-expanded', String(open));
    links.inert = !open;
    links.setAttribute('aria-hidden', String(!open));
  }
  nav.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse' && matchMedia('(hover:hover) and (pointer:fine)').matches) openMenu(true); });
  nav.addEventListener('pointerleave', e => { if(e.pointerType==='mouse') leaveTimer = setTimeout(() => {if(!links.contains(document.activeElement)) openMenu(false);},150); });
  nav.addEventListener('focusin', () => openMenu(true));
  nav.addEventListener('keydown',e=>{if (e.target===hub && e.key==='ArrowUp'){e.preventDefault();openMenu(true);links.querySelector('a').focus();}});
  nav.addEventListener('focusout', event => { if (!nav.contains(event.relatedTarget)) openMenu(false); });
  let touchWasOpen = false;
  hub.addEventListener('pointerdown', event => { if (event.pointerType === 'touch') touchWasOpen = nav.classList.contains('is-open'); });
  hub.addEventListener('click', event => {
    if (event.detail!==0 && matchMedia('(hover: none)').matches && !touchWasOpen) {
      event.preventDefault(); event.stopImmediatePropagation(); openMenu(true);
    }
  }, true);
  links.addEventListener('click', event => { if (event.target.closest('a')) openMenu(false); });
  document.addEventListener('pointerdown', event => { if (!nav.contains(event.target)) openMenu(false); });
  nav.addEventListener('keydown', event => {
    if (event.key === 'Escape') { hub.focus(); openMenu(false); }
  });

})();

// Restore the original type-in/type-out rhythm without showing partial copy offscreen.
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  function typewriter(node, words, firstLength) {
    if (!node) return;
    let index = 0;
    let length = firstLength;
    let deleting = true;
    let visible = false;
    let timer;
    function tick() {
      if (document.hidden || reduced.matches || !visible) return;
      if (deleting) {
        length--;
        node.textContent = words[index].slice(0, Math.max(0, length));
        if (length <= 0) {
          deleting = false;
          index = (index + 1) % words.length;
          timer = setTimeout(tick, 330);
        } else timer = setTimeout(tick, 75);
      } else {
        length++;
        node.textContent = words[index].slice(0, length);
        if (length >= words[index].length) {
          deleting = true;
          timer = setTimeout(tick, 1800);
        } else timer = setTimeout(tick, 120);
      }
    }
    function restart() {
      clearTimeout(timer);
      if (reduced.matches) {
        index = 0;
        length = words[0].length;
        deleting = true;
        node.textContent = words[0];
      } else if (!document.hidden && visible) timer = setTimeout(tick, 1500);
    }
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      restart();
    }).observe(node);
    document.addEventListener('visibilitychange', restart);
    reduced.addEventListener('change', restart);
  }
  typewriter(document.getElementById('changing-word'),
    ['great', 'new', 'intelligent', 'interesting', 'unique'], 5);
  typewriter(document.getElementById('about-changing-word'),
    ['可用', '好用', '适用'], 2);
})();

(() => {
  let closeOther;
  function disclosure(container, trigger, panel) {
    let closeTimer;
    panel.hidden=false;
    const setOpen=value=>{
      clearTimeout(closeTimer);
      if (value) { if(closeOther && closeOther!==setOpen) closeOther(false); closeOther=setOpen; }
      container.classList.toggle('is-open',value);
      trigger.setAttribute('aria-expanded',String(value));
      panel.inert=!value;
    };
    setOpen(false);
    container.addEventListener('pointerenter',event=>{
      if(event.pointerType==='mouse' && matchMedia('(hover:hover) and (pointer:fine)').matches) setOpen(true);
    });
    container.addEventListener('pointerleave',event=>{
      if(event.pointerType==='touch') return;
      closeTimer=setTimeout(()=>{if(!panel.contains(document.activeElement))setOpen(false);},150);
    });
    trigger.addEventListener('click',e=>setOpen((e.detail>0 && matchMedia('(hover:hover) and (pointer:fine)').matches)||trigger.getAttribute('aria-expanded')!=='true'));
    container.addEventListener('focusout',e=>{if(!container.contains(e.relatedTarget)) setOpen(false);});
    container.addEventListener('keydown',e=>{if(e.key==='Escape'){trigger.focus();setOpen(false);}});
    document.addEventListener('pointerdown',e=>{if(!container.contains(e.target))setOpen(false);});
  }
  const download=document.querySelector('.header-download');
  disclosure(download,download.querySelector('button'),download.querySelector('.download-panel'));
  const container=document.querySelector('.header-contact');
  const panel=container.querySelector('.header-contact-panel');
  const status=container.querySelector('.contact-copy-status');
  disclosure(container,container.querySelector('.header-cta'),panel);
  async function copy(text) {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch { /* Use a local-file-compatible fallback below. */ }
    const focused = document.activeElement;
    const field = document.createElement('textarea');
    field.value = text;
    field.setAttribute('readonly', '');
    field.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0';
    panel.append(field);
    field.select();
    let success = false;
    try { success = document.execCommand('copy'); }
    catch { success = false; }
    finally { field.remove(); focused?.focus({ preventScroll: true }); }
    return success;
  }
  panel.querySelectorAll('[data-copy]').forEach(button => {
    let resetTimer;
    button.addEventListener('click', async () => {
      const success = await copy(button.dataset.copy);
      clearTimeout(resetTimer);
      button.textContent = success ? '已复制' : '重试';
      status.textContent = success ? '已复制到剪贴板' : '复制未成功，请选中左侧文字手动复制。';
      resetTimer = setTimeout(() => { button.textContent = '复制'; status.textContent = ''; }, 2200);
    });
  });
})();

// Slide image masks rather than resizing grid columns or stretching the images.
(() => {
  const gallery=document.querySelector('#gallery');
  const cards=[...gallery.children];
  const fine=matchMedia('(hover:hover) and (pointer:fine)');
  let current=-1;
  gallery.classList.add('art-strip');
  function arrange(active,force=false) {
    if(!force && current===active) return;
    current=active;
    const gap=parseFloat(getComputedStyle(gallery).columnGap);
    const unit=(gallery.clientWidth-3*gap)/4;
    let x=0;
    cards.forEach((card,i)=>{
      const narrow=active!==-1 && i!==active;
      const width=active===-1?unit:narrow?unit/3:unit*3;
      const offset=(3*unit-width)/2;
      card.style.width=3*unit+'px';
      const cover=card.querySelector('img');
      cover.style.transform=active===i?'none':('translateX('+(i===2 ? unit*.285 : 0)+'px) scale(.54)');
      card.style.transform='translateX('+(x-offset)+'px)';
      card.style.clipPath='inset(0 '+offset+'px round 12px)';
      card.classList.toggle('compact',narrow);
      card.classList.toggle('chosen',active===i);
      card.querySelectorAll(':scope > :not(img)').forEach(n=>n.style.transform='translateX('+offset+'px)');
      x+=width+gap;
    });
  }
  cards.forEach((card,i)=>{
    card.removeAttribute('aria-expanded');
    card.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse' && fine.matches) arrange(i);});
    card.addEventListener('focus',()=>{
      if(card.matches(':focus-visible') && document.documentElement.hasAttribute('data-keyboard')) arrange(i);
    });
    const dialog=document.getElementById(card.getAttribute('aria-controls'));
    dialog.addEventListener('close',()=>{
      if (!document.documentElement.hasAttribute('data-keyboard') && !gallery.matches(':hover')) arrange(-1);
    });
    card.addEventListener('keydown',e=>{if(e.key==='Escape')arrange(-1);});
  });
  gallery.addEventListener('pointerleave',()=>arrange(-1));
  document.addEventListener('pointermove',e=>{
    if(current===-1 || e.pointerType!=='mouse' || gallery.contains(e.target)) return;
    const bounds=gallery.getBoundingClientRect();
    if(e.clientX<bounds.left || e.clientX>bounds.right || e.clientY<bounds.top || e.clientY>bounds.bottom) arrange(-1);
  },{passive:true});
  gallery.addEventListener('focusout',e=>{if(!gallery.contains(e.relatedTarget))arrange(-1);});
  new ResizeObserver(()=>arrange(current,true)).observe(gallery);
  arrange(-1,true);
  requestAnimationFrame(()=>requestAnimationFrame(()=>gallery.classList.add('art-ready')));
})();
