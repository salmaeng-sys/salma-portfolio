// 1) Mobile menu: show or hide the links
const menuBtn = document.querySelector('#menu-btn');
const menu = document.querySelector('#menu');
menuBtn.addEventListener('click', () => {
  const isOpen = menu.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', isOpen);
});

// 2) Dark mode: saved in localStorage so it stays on every page
const themeBtn = document.querySelector('#theme-btn');
function setTheme(dark) {
  document.body.classList.toggle('dark', dark);
  themeBtn.textContent = dark ? 'Light mode' : 'Dark mode';
}
setTheme(localStorage.getItem('theme') === 'dark');
themeBtn.addEventListener('click', () => {
  const dark = !document.body.classList.contains('dark');
  localStorage.setItem('theme', dark ? 'dark' : 'light');
  setTheme(dark);
});

// 3) Project filter (projects page)
const filterButtons = document.querySelectorAll('[data-filter]');
filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    filterButtons.forEach(b => b.setAttribute('aria-pressed', b === button));
    document.querySelectorAll('.project').forEach(card => {
      const show = button.dataset.filter === 'all' || card.dataset.category === button.dataset.filter;
      card.classList.toggle('hidden', !show);
    });
  });
});

// The FAQ accordion on the glove page uses the HTML <details> element.

// 4) Form validation (contact page)
const form = document.querySelector('#contact-form');
if (form) {
  form.addEventListener('submit', event => {
    event.preventDefault(); // stop the page from reloading
    const name = form.querySelector('#name').value.trim();
    const email = form.querySelector('#email').value.trim();
    const message = form.querySelector('#message').value.trim();
    const errors = {
      name: name ? '' : 'Please enter your name.',
      email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? '' : 'Please enter a valid email, like name@example.com.',
      message: message ? '' : 'Please write a message.'
    };
    for (const field in errors) {
      document.querySelector('#' + field + '-error').textContent = errors[field];
    }
    const valid = Object.values(errors).every(text => text === '');
    document.querySelector('#success').textContent = valid ? 'Thank you! Your message passed all checks.' : '';
    if (valid) form.reset();
  });
}
