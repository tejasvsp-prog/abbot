// Mobile menu
const toggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('.menu');
if (toggle) toggle.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});

// Fade sections in as they scroll into view
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: 0.12 });
const reveals = [...document.querySelectorAll('.reveal')];
reveals.forEach(el => io.observe(el));
// Fallback: never leave a section hidden once it's on or above the screen
const sweep = () => reveals.forEach(el => { if (el.getBoundingClientRect().top < innerHeight) el.classList.add('in'); });
addEventListener('scroll', () => requestAnimationFrame(sweep), { passive: true });
addEventListener('load', sweep); sweep();

// Projects page: highlight the category pill for the section on screen
const pills = document.querySelectorAll('.subnav a');
if (pills.length) {
  const so = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) pills.forEach(p => p.classList.toggle('active', p.hash === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('.category').forEach(s => so.observe(s));
}

// Year in footer
document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());

// Contact form -> opens the visitor's email app, pre-filled.
// TODO: replace with the real address (also update contact.html).
const CONTACT_EMAIL = 'info@example.com';
const form = document.getElementById('contact-form');
if (form) form.addEventListener('submit', e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(form));
  const subject = `Website inquiry${d.type ? ' – ' + d.type : ''} from ${d.name}`;
  const body = `${d.message}\n\n— ${d.name}\n${d.email}${d.org ? '\n' + d.org : ''}`;
  location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

// Header shadow once the page scrolls
const header = document.querySelector('.site-header');
const onScroll = () => header && header.classList.toggle('scrolled', scrollY > 10);
addEventListener('scroll', onScroll, { passive: true }); onScroll();

// Close the mobile menu after tapping a link
document.querySelectorAll('.menu a').forEach(a => a.addEventListener('click', () => {
  menu && menu.classList.remove('open'); toggle && toggle.setAttribute('aria-expanded', 'false');
}));

// Lightbox for photo galleries
document.querySelectorAll('[data-lightbox]').forEach(link => link.addEventListener('click', e => {
  e.preventDefault();
  const box = document.createElement('div');
  box.className = 'lightbox'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true');
  const alt = link.querySelector('img')?.alt || '';
  box.innerHTML = `<button aria-label="Close">&times;</button><img src="${link.href}" alt="${alt}">`;
  const close = () => { box.remove(); document.removeEventListener('keydown', esc); link.focus(); };
  const esc = ev => ev.key === 'Escape' && close();
  box.addEventListener('click', close); document.addEventListener('keydown', esc);
  document.body.appendChild(box); box.querySelector('button').focus();
}));
