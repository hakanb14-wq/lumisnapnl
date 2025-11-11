// Simple interactions: mobile menu, year, scroll-to-top
const navToggle = document.querySelector('.nav-toggle');
const menu = document.querySelector('#menu');
if (navToggle) {
  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true' || false;
    navToggle.setAttribute('aria-expanded', !expanded);
    menu.style.display = expanded ? 'none' : 'flex';
  });
}

const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

const toTop = document.querySelector('.to-top');
window.addEventListener('scroll', () => {
  if (window.scrollY > 400) { toTop.style.display = 'inline-flex'; }
  else { toTop.style.display = 'none'; }
});
toTop?.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));
