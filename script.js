/* ===================================
   PINE – Dine, Coffee & More
   Ecocafe-style · script.js
   =================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ─── Language toggle ───
  const body = document.body;
  const langBtns = document.querySelectorAll('[data-lang]');

  function setLang(lang) {
    body.className = body.className.replace(/\bhu\b|\ben\b/g, '').trim();
    body.classList.add(lang);
    localStorage.setItem('pine-lang', lang);
    langBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });
  }

  const savedLang = localStorage.getItem('pine-lang') || 'hu';
  setLang(savedLang);

  langBtns.forEach(btn => {
    btn.addEventListener('click', () => setLang(btn.dataset.lang));
  });

  // ─── Navbar scroll ───
  const nav = document.querySelector('.nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  // ─── Hamburger / Mobile nav ───
  const hamburger = document.querySelector('.hamburger');
  const mobileNav  = document.querySelector('.mobile-nav');
  const overlay    = document.querySelector('.overlay');

  function openMenu()  { hamburger.classList.add('open'); mobileNav.classList.add('open'); overlay.classList.add('show'); document.body.style.overflow = 'hidden'; }
  function closeMenu() { hamburger.classList.remove('open'); mobileNav.classList.remove('open'); overlay.classList.remove('show'); document.body.style.overflow = ''; }

  hamburger?.addEventListener('click', () => mobileNav.classList.contains('open') ? closeMenu() : openMenu());
  overlay?.addEventListener('click', closeMenu);
  mobileNav?.querySelectorAll('a').forEach(l => l.addEventListener('click', closeMenu));

  // ─── Smooth scroll ───
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const t = document.querySelector(a.getAttribute('href'));
      if (t) { e.preventDefault(); window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 68, behavior: 'smooth' }); }
    });
  });

  // ─── Scroll reveal ───
  const revealObs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); revealObs.unobserve(e.target); } });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

  document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

});
