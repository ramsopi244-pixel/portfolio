// Portfolio interactions: navigation, theme, reveal animations and utility buttons.
document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;
  const themeButton = document.querySelector('.theme-toggle');
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  const backTop = document.querySelector('.back-top');

  // Restore the visitor's theme preference.
  try {
    if (localStorage.getItem('rr-theme') === 'light') body.classList.add('light');
  } catch (_) { /* Storage may be unavailable in private browsing. */ }

  themeButton?.addEventListener('click', () => {
    body.classList.toggle('light');
    try {
      localStorage.setItem('rr-theme', body.classList.contains('light') ? 'light' : 'dark');
    } catch (_) {}
  });

  // Accessible mobile navigation.
  menuButton?.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.textContent = isOpen ? '✕' : '☰';
  });
  nav?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton?.setAttribute('aria-expanded', 'false');
      if (menuButton) menuButton.textContent = '☰';
    });
  });

  // Reveal content as it enters the viewport.
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('visible'));
  }

  // Back-to-top visibility and action.
  const updateBackTop = () => backTop?.classList.toggle('visible', window.scrollY > 500);
  window.addEventListener('scroll', updateBackTop, { passive: true });
  updateBackTop();
  backTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();
});
