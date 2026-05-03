/* ===================================
   CONSTRUCTION VALUE — script.js
=================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ===== NAVBAR SCROLL =====
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  // ===== HAMBURGER MENU =====
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
    const spans = hamburger.querySelectorAll('span');
    const isOpen = mobileMenu.classList.contains('open');
    spans[0].style.transform = isOpen ? 'rotate(45deg) translate(5px, 5px)' : '';
    spans[1].style.opacity = isOpen ? '0' : '1';
    spans[2].style.transform = isOpen ? 'rotate(-45deg) translate(5px, -5px)' : '';
  });
  mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    const spans = hamburger.querySelectorAll('span');
    spans[0].style.transform = '';
    spans[1].style.opacity = '1';
    spans[2].style.transform = '';
  }));

  // ===== SCROLL REVEAL =====
  const revealElements = document.querySelectorAll(
    '.service-card, .exc-card, .exp-card, .value-card, .why-card, .vmv-card, .vision-list li, .about-text, .about-images, .vision-text, .vision-image, .contact-info, .contact-form-wrap, .section-header-center, .values-header, .stat-item'
  );
  revealElements.forEach(el => el.classList.add('reveal'));

  document.querySelectorAll('.about-text').forEach(el => {
    el.classList.remove('reveal');
    el.classList.add('reveal-left');
  });
  document.querySelectorAll('.vision-image').forEach(el => {
    el.classList.remove('reveal');
    el.classList.add('reveal-right');
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const delay = el.dataset.index ? parseInt(el.dataset.index) * 80 : 0;
        setTimeout(() => {
          el.classList.add('visible');
        }, delay);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => observer.observe(el));

  // ===== COUNTER ANIMATION =====
  const counters = document.querySelectorAll('.stat-num');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target);
        let current = 0;
        const increment = target / 50;
        const timer = setInterval(() => {
          current = Math.min(current + increment, target);
          el.textContent = Math.floor(current);
          if (current >= target) clearInterval(timer);
        }, 40);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => counterObserver.observe(c));

  // ===== SMOOTH ACTIVE NAV =====
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY + 100;
    sections.forEach(section => {
      if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
        navLinks.forEach(a => {
          a.classList.remove('active-link');
          if (a.getAttribute('href') === `#${section.id}`) a.classList.add('active-link');
        });
      }
    });
  }, { passive: true });

  // ===== CONTACT FORM =====
  const form = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      btn.textContent = 'جارٍ الإرسال...';
      btn.disabled = true;
      setTimeout(() => {
        success.classList.add('show');
        btn.textContent = 'تم الإرسال ✓';
        btn.style.background = '#2ecc71';
        btn.style.borderColor = '#2ecc71';
      }, 1200);
    });
  }

  // ===== ACTIVE NAV LINK STYLE =====
  const style = document.createElement('style');
  style.textContent = `.nav-links a.active-link { color: var(--gold) !important; }`;
  document.head.appendChild(style);

});
