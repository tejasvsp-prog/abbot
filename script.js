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
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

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
