// © 2026 RNV-TECH LLC. All rights reserved. Unauthorized copying or distribution prohibited.

// ── CONFIG: replace with your Formspree form IDs from formspree.io ──
const FORMSPREE_CONTACT = 'xeedkoyl';

// Navbar scroll effect
const navbar = document.getElementById('navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  });
}

// Mobile menu toggle
function toggleMenu() {
  const menu      = document.getElementById('mobile-menu');
  const hamburger = document.getElementById('hamburger');
  if (!menu || !hamburger) return;
  const isOpen    = menu.classList.contains('is-open');
  menu.classList.toggle('is-open', !isOpen);
  hamburger.classList.toggle('is-open', !isOpen);
  hamburger.setAttribute('aria-expanded', String(!isOpen));
  hamburger.setAttribute('aria-label', isOpen ? 'Open menu' : 'Close menu');
  menu.style.display = isOpen ? '' : 'flex';
}

const hamburger = document.getElementById('hamburger');
if (hamburger) {
  hamburger.setAttribute('aria-expanded', 'false');
  hamburger.setAttribute('aria-controls', 'mobile-menu');
  hamburger.addEventListener('click', toggleMenu);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && hamburger.getAttribute('aria-expanded') === 'true') {
      toggleMenu();
      hamburger.focus();
    }
  });
  document.querySelectorAll('#mobile-menu a').forEach(link => {
    link.addEventListener('click', toggleMenu);
  });
}

// Reset mobile menu on resize to desktop
window.addEventListener('resize', () => {
  if (window.innerWidth > 1100) {
    const menu      = document.getElementById('mobile-menu');
    const hamburger = document.getElementById('hamburger');
    if (menu)      { menu.classList.remove('is-open'); menu.style.display = ''; }
    if (hamburger) { hamburger.classList.remove('is-open'); hamburger.setAttribute('aria-expanded', 'false'); hamburger.setAttribute('aria-label', 'Open menu'); }
  }
});

// Scroll reveal
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } });
  }, { threshold: 0.1 });
  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
} else {
  document.querySelectorAll('.fade-in').forEach(el => el.classList.add('visible'));
}

// Generic Formspree submit
async function submitToFormspree(formId, formData, btn, successText, onSuccess) {
  const orig  = btn.dataset.origText;
  const form = btn.closest('form');
  let status = form?.querySelector('[data-form-status]');
  if (!status && form) { status = document.createElement('p'); status.dataset.formStatus = ''; status.setAttribute('role', 'status'); status.setAttribute('aria-live', 'polite'); form.append(status); }
  const announce = (message) => { if (status) status.textContent = message; };
  const reset = () => { btn.textContent = orig; btn.style.background = ''; btn.disabled = false; };

  btn.disabled = true;
  btn.textContent = 'Sending…';
  announce('Sending your message.');
  btn.style.background = '';

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);
  try {
    const res = await fetch('https://formspree.io/f/' + formId, {
      method: 'POST', body: formData, signal: controller.signal,
      headers: { 'Accept': 'application/json' }
    });
    if (res.ok) {
      btn.textContent = successText;
      announce('Your message was accepted by the form service.');
      btn.style.background = 'linear-gradient(135deg, #2a7a3a, #3aa34a)';
      if (onSuccess) onSuccess();
      setTimeout(reset, 4000);
    } else {
      let msg = 'Error — please try again';
      try { const body = await res.json(); if (body.errors?.length) msg = body.errors[0].message; } catch (_) {}
      btn.textContent = msg;
      announce('Your message could not be sent. Please try again or email support.');
      btn.style.background = 'linear-gradient(135deg, #7a2a2a, #a33a3a)';
      setTimeout(reset, 4000);
    }
  } catch (_) {
    btn.textContent = 'Network error — try again';
    announce('Network error. Please try again or email support.');
    btn.style.background = 'linear-gradient(135deg, #7a2a2a, #a33a3a)';
    setTimeout(reset, 4000);
  } finally {
    clearTimeout(timeout);
  }
}

// Contact form
function handleContact(e) {
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"]');
  if (!btn || btn.disabled) return;
  if (!btn.dataset.origText) btn.dataset.origText = btn.textContent;
  submitToFormspree(FORMSPREE_CONTACT, new FormData(e.target), btn, 'Message Sent! ✓', () => e.target.reset());
}

// ── Home loading screen (see #rnv-loader in index.html) ──
(function () {
  const root = document.documentElement;
  const loader = document.getElementById('rnv-loader');
  if (!root.classList.contains('rnv-load')) { if (loader) loader.remove(); return; }
  if (!loader) { root.classList.remove('rnv-load'); return; }

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { root.classList.remove('rnv-load'); loader.remove(); return; }
  const TOTAL = 5400; // full sequence + overlay fade
  let timer = setTimeout(finish, TOTAL);

  function finish() {
    clearTimeout(timer);
    root.classList.remove('rnv-load');
    loader.remove();
  }
  function skip() {
    if (loader.classList.contains('rnvl-skip-out')) return;
    clearTimeout(timer);
    loader.classList.add('rnvl-skip-out');
    setTimeout(finish, 700);
  }
  document.getElementById('rnvl-skip')?.addEventListener('click', skip);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') skip(); });
})();
