// script.js
// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('#nav-menu');

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    navMenu.classList.toggle('open');
  });

  // Close on link click (mobile)
  navMenu.addEventListener('click', (e) => {
    if (e.target.matches('.nav-link')) {
      navMenu.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });
}

// Sticky header shadow on scroll
const nav = document.querySelector('.nav');
let lastY = 0;
window.addEventListener('scroll', () => {
  const y = window.scrollY || window.pageYOffset;
  if (!nav) return;
  if (y > 8 && lastY <= 8) nav.style.boxShadow = '0 6px 16px rgba(0,0,0,.08)';
  if (y <= 8 && lastY > 8) nav.style.boxShadow = 'none';
  lastY = y;
});

// Smooth scroll for in-page links (enhanced)
document.addEventListener('click', (e) => {
  const link = e.target.closest('a[href^="#"]');
  if (!link) return;
  const id = link.getAttribute('href');
  if (id.length > 1 && document.querySelector(id)) {
    e.preventDefault();
    document.querySelector(id).scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
});

// Menu filter
const filterBar = document.querySelector('.filters');
const items = document.querySelectorAll('.menu-item');

function applyFilter(type) {
  items.forEach((item) => {
    const tags = (item.getAttribute('data-tags') || '').split(',');
    const show = type === 'all' || tags.map(t => t.trim()).includes(type);
    item.style.display = show ? '' : 'none';
  });
}

if (filterBar) {
  filterBar.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    filterBar.querySelectorAll('.filter-btn').forEach(b => {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');
    applyFilter(btn.dataset.filter);
  });
}

// Contact form validation + fake submission
const form = document.getElementById('contact-form');
const statusEl = document.getElementById('form-status');

function setError(id, msg = '') {
  const el = document.getElementById(`error-${id}`);
  if (el) el.textContent = msg;
}

function validEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).toLowerCase());
}

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    let ok = true;

    // Reset errors
    ['name','email','message'].forEach(id => setError(id,''));
    statusEl.textContent = '';

    if (!data.name || data.name.trim().length < 2) {
      setError('name', 'Please enter your name.');
      ok = false;
    }
    if (!data.email || !validEmail(data.email)) {
      setError('email', 'Please enter a valid email.');
      ok = false;
    }
    if (!data.message || data.message.trim().length < 5) {
      setError('message', 'Please enter a message (min 5 characters).');
      ok = false;
    }

    if (!ok) return;

    // Simulate sending
    statusEl.textContent = 'Sending...';
    form.querySelector('button[type="submit"]').disabled = true;

    setTimeout(() => {
      try {
        // Store locally for demo purposes
        const submissions = JSON.parse(localStorage.getItem('bp_submissions') || '[]');
        submissions.push({
          ...data,
          date: new Date().toISOString()
        });
        localStorage.setItem('bp_submissions', JSON.stringify(submissions));
      } catch(e){ /* ignore storage errors */ }

      statusEl.textContent = 'Grazie! Your message has been sent. We will contact you shortly.';
      form.reset();
      form.querySelector('button[type="submit"]').disabled = false;
    }, 900);
  });
}

// Dynamic year
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}