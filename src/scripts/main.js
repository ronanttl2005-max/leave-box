const header = document.getElementById('header');
const hero = document.getElementById('hero');
const nav = document.getElementById('nav');
const navToggle = document.getElementById('navToggle');

function updateHeader() {
  if (!header) return;
  const y = window.scrollY;
  header.classList.toggle('scrolled', y > 12);
  if (document.body.classList.contains('theme-steel')) {
    header.classList.remove('on-light');
    return;
  }
  const hb = hero ? hero.offsetHeight : 0;
  const footer = document.querySelector('.footer');
  const ft = footer ? footer.offsetTop - 80 : Infinity;
  const onDark = (hero && y < hb - 80) || y >= ft;
  header.classList.toggle('on-light', !onDark);
}

window.addEventListener('scroll', () => requestAnimationFrame(updateHeader), { passive: true });
updateHeader();

navToggle?.addEventListener('click', () => {
  nav?.classList.toggle('is-open');
  navToggle.textContent = nav?.classList.contains('is-open') ? 'Close' : 'Menu';
});

const animObs = new IntersectionObserver((entries) => {
  entries.forEach((i) => { if (i.isIntersecting) i.target.classList.add('visible'); });
}, { threshold: 0.12 });
document.querySelectorAll('[data-anim]').forEach((el) => animObs.observe(el));
