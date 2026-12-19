// Global behaviour: sticky header state, mobile menu, scroll reveals, sub-nav highlighting.
const header = document.querySelector<HTMLElement>('[data-header]');
const onScroll = () => header?.classList.toggle('is-scrolled', window.scrollY > 12);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// Mobile menu
const burger = document.querySelector<HTMLButtonElement>('[data-burger]');
const menu = document.querySelector<HTMLElement>('[data-mobile-menu]');
const setMenu = (open: boolean) => {
  if (!burger || !menu) return;
  burger.setAttribute('aria-expanded', String(open));
  burger.setAttribute('aria-label', (open ? burger.dataset.closeLabel : burger.dataset.openLabel) ?? '');
  menu.hidden = !open;
  header?.classList.toggle('is-open', open);
  document.body.style.overflow = open ? 'hidden' : '';
};
burger?.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('keydown', (e) => e.key === 'Escape' && setMenu(false));
window.matchMedia('(min-width: 1081px)').addEventListener('change', (e) => e.matches && setMenu(false));

// Reveal on scroll
const revealEls = document.querySelectorAll<HTMLElement>('[data-reveal]');
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver(
    (entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } }),
    { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
  );
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('is-in'));
}

// Sub-navigation: highlight the section in view
const subLinks = [...document.querySelectorAll<HTMLAnchorElement>('[data-subnav] a[href^="#"]')];
if (subLinks.length) {
  const map = new Map(subLinks.map((a) => [a.hash.slice(1), a]));
  const so = new IntersectionObserver(
    (entries) => entries.forEach((en) => {
      if (en.isIntersecting) { subLinks.forEach((l) => l.classList.remove('is-active')); map.get(en.target.id)?.classList.add('is-active'); }
    }),
    { rootMargin: '-45% 0px -50% 0px' },
  );
  map.forEach((_, id) => { const el = document.getElementById(id); if (el) so.observe(el); });
}
