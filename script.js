/* ===== RUMO × BHARTI — interactions ===== */

// Year stamps
document.querySelectorAll('#yr').forEach(el => {
  el.textContent = new Date().getFullYear();
});

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.nav__links');
if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
  // close on link tap
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => navLinks.classList.remove('open'));
  });
}

// Reveal on scroll for elements that come into view later
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in-view');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.service-card, .how__step, .why-card, .dual-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity .8s cubic-bezier(.2,.7,.2,1), transform .8s cubic-bezier(.2,.7,.2,1)';
  io.observe(el);
});

// Add visible state via small style hook
const styleHook = document.createElement('style');
styleHook.textContent = `
  .service-card.in-view,
  .how__step.in-view,
  .why-card.in-view,
  .dual-card.in-view {
    opacity: 1 !important;
    transform: translateY(0) !important;
  }
`;
document.head.appendChild(styleHook);

// Contact form handling (mock submission — replace with real endpoint)
const contactForm = document.getElementById('contactForm');
const contactSuccess = document.getElementById('contactSuccess');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // light client-side validation
    const name = contactForm.querySelector('#cf-name').value.trim();
    const email = contactForm.querySelector('#cf-email').value.trim();
    const message = contactForm.querySelector('#cf-message').value.trim();
    const consent = contactForm.querySelector('#cf-consent').checked;

    if (!name || !email || !message || !consent) {
      // gentle inline feedback
      [...contactForm.querySelectorAll('input[required], textarea[required]')].forEach(f => {
        if (!f.value.trim()) {
          f.style.borderColor = '#c47750';
          f.addEventListener('input', () => f.style.borderColor = '', { once: true });
        }
      });
      return;
    }

    // simulate submission — swap out for real API/Formspree/Netlify Forms etc.
    contactForm.style.display = 'none';
    if (contactSuccess) {
      contactSuccess.hidden = false;
      contactSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });
}

// Smooth scroll for in-page anchors
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const href = a.getAttribute('href');
    if (href.length > 1) {
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  });
});

// Subtle parallax on hero portrait (desktop only, reduced-motion respected)
const portrait = document.querySelector('.portrait__frame');
if (portrait && !window.matchMedia('(prefers-reduced-motion: reduce)').matches && window.innerWidth > 820) {
  document.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 6;
    const y = (e.clientY / window.innerHeight - 0.5) * 6;
    portrait.style.transform = `rotate(-2deg) translate(${x}px, ${y}px)`;
  });
}
