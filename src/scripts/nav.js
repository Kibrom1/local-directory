// Mobile menu. Without JavaScript the nav list is simply visible.
const t = document.querySelector('.nav-toggle');
const l = document.getElementById('nav-list');
if (t && l) {
  const set = (open) => { l.classList.toggle('open', open); t.setAttribute('aria-expanded', String(open)); };
  t.addEventListener('click', () => set(!l.classList.contains('open')));
  // A link to a section of the current page does not reload it, so close the menu or it stays over the target.
  l.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && l.classList.contains('open')) { set(false); t.focus(); } });
}
