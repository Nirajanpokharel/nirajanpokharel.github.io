/* Shared behaviour: menu, entrances, header state. */
{
  const m = document.querySelector('.menu');
  if (m) {
    m.addEventListener('click', e => { if (e.target.closest('a')) m.open = false; });
    document.addEventListener('click', e => { if (m.open && !m.contains(e.target)) m.open = false; });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && m.open) { m.open = false; m.querySelector('summary').focus(); } });
  }

  const drop = document.querySelector('.navdrop');
  if (drop) {
    const trigger = drop.querySelector(':scope > a');
    const setOpen = open => {
      drop.classList.toggle('open', open);
      if (trigger) trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
    };
    drop.addEventListener('mouseenter', () => setOpen(true));
    drop.addEventListener('mouseleave', () => setOpen(false));
    drop.addEventListener('focusin', () => setOpen(true));
    drop.addEventListener('focusout', e => { if (!drop.contains(e.relatedTarget)) setOpen(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
  }

  document.querySelectorAll('.band .h2, .band .grid3 > *, .band .steps > li, .band .cta > *, .band .pk > *').forEach(el => {
    if (el.closest('.hero, .phero, #builder')) return;
    el.classList.add('rv');
    if (!el.matches('.h2')) el.style.setProperty('--d', [...el.parentNode.children].indexOf(el) % 4 * 0.08 + 's');
  });
  const all = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    all.forEach(e => io.observe(e));
  } else all.forEach(e => e.classList.add('in'));
}

// Links such as packages/#goal-ai choose an option in the plan builder. Take the visitor straight to it.
addEventListener('load', () => {
  const b = document.getElementById('builder');
  if (b && /^#(goal|pkg)-/.test(location.hash)) requestAnimationFrame(() => b.scrollIntoView({ behavior: 'instant' }));
});
