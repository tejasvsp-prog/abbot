// Mobile menu
const toggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('.menu');
if (toggle) {
  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    menu.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }));
}

// Projects page: underline the category currently on screen
const links = document.querySelectorAll('.subnav a');
if (links.length) {
  const watch = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) links.forEach(l => l.classList.toggle('active', l.hash === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('.category').forEach(s => watch.observe(s));
}

// Contact form: opens the visitor's email program with the message filled in.
// Replace this with the real address (also in contact.html).
const CONTACT_EMAIL = 'info@example.com';
const form = document.getElementById('contact-form');
if (form) form.addEventListener('submit', e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(form));
  const subject = 'Website inquiry' + (d.type ? ': ' + d.type : '') + ' from ' + d.name;
  const body = d.message + '\n\n' + d.name + '\n' + d.email + (d.org ? '\n' + d.org : '');
  location.href = 'mailto:' + CONTACT_EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
});

// Fade content in as it scrolls into view
const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const seen = new IntersectionObserver(entries => {
    let n = 0; // items arriving together appear one after another
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.style.transitionDelay = Math.min(n++, 5) * 90 + 'ms';
      e.target.classList.add('in');
      seen.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  reveals.forEach(el => seen.observe(el));
} else reveals.forEach(el => el.classList.add('in'));

// Current year in the footer
document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });
