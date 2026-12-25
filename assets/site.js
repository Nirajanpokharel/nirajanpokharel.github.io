{
  const m = document.querySelector('.menu');
  if (m) {
    m.addEventListener('click', e => { if (e.target.closest('a')) m.open = false; });
    document.addEventListener('click', e => { if (m.open && !m.contains(e.target)) m.open = false; });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') m.open = false; });
  }
}
