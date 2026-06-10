/* ============================================
   YAZHINI GROUP OF HOSTELS — MAIN JS
   js/main.js
   ============================================ */

'use strict';

/* ===== PRELOADER ===== */
window.addEventListener('load', () => {
  setTimeout(() => {
    const preloader = document.getElementById('preloader');
    if (preloader) {
      preloader.classList.add('hidden');
      setTimeout(() => preloader.remove(), 600);
    }
  }, 1800);
});

/* ===== AOS INIT ===== */
document.addEventListener('DOMContentLoaded', () => {
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 700,
      easing: 'ease-out-cubic',
      once: true,
      offset: 60,
    });
  }

  initNavbar();
  initScrollTop();
  initCounters();
  initBranchFilter();
  initContactForm();
  initSmoothScroll();
  initActiveNavLink();
  initNavOverlay();
});

/* ===== NAVBAR ===== */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.classList.toggle('active', isOpen);
      const overlay = document.querySelector('.nav-overlay');
      if (overlay) overlay.classList.toggle('show', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Create overlay
    const overlay = document.createElement('div');
    overlay.className = 'nav-overlay';
    document.body.appendChild(overlay);
    overlay.addEventListener('click', closeNav);
  }

  // Close nav on link click
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', closeNav);
  });

  function closeNav() {
    navLinks.classList.remove('open');
    navToggle.classList.remove('active');
    const overlay = document.querySelector('.nav-overlay');
    if (overlay) overlay.classList.remove('show');
    document.body.style.overflow = '';
  }
}

/* ===== SCROLL TO TOP ===== */
function initScrollTop() {
  const btn = document.getElementById('scrollTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ===== COUNTER ANIMATION ===== */
function initCounters() {
  const counters = document.querySelectorAll('.stat-num[data-target]');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => observer.observe(counter));
}

function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;

  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = Math.floor(current).toLocaleString();
    if (current >= target) clearInterval(timer);
  }, 16);
}

/* ===== BRANCH FILTER ===== */
function initBranchFilter() {
  const btns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.branch-card');

  if (!btns.length) return;

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      cards.forEach(card => {
        if (filter === 'all' || card.dataset.type === filter) {
          card.classList.remove('hidden');
          card.style.animation = 'fadeInUp 0.4s ease forwards';
        } else {
          card.classList.add('hidden');
        }
      });

      // Refresh AOS
      if (typeof AOS !== 'undefined') AOS.refresh();
    });
  });
}

/* ===== CONTACT FORM — SEND VIA WHATSAPP ===== */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const email = document.getElementById('email').value.trim();
    const branchPref = document.getElementById('branch-pref').value;
    const type = document.getElementById('type').value;
    const message = document.getElementById('message').value.trim();

    if (!name || !phone) {
      showFormMessage('Please fill in your name and phone number.', 'error');
      return;
    }

    let waText = `Hi Yazhini Group of Hostels! 👋\n\n`;
    waText += `*Name:* ${name}\n`;
    waText += `*Phone:* ${phone}\n`;
    if (email) waText += `*Email:* ${email}\n`;
    waText += `*I am a:* ${type}\n`;
    if (branchPref) waText += `*Preferred Area:* ${branchPref}\n`;
    if (message) waText += `*Message:* ${message}\n`;
    waText += `\nPlease let me know the availability and details. Thank you!`;

    const encoded = encodeURIComponent(waText);
    window.open(`https://wa.me/919942582888?text=${encoded}`, '_blank');
    showFormMessage('Redirecting to WhatsApp... ✅', 'success');
    form.reset();
  });
}

function showFormMessage(msg, type) {
  const existing = document.querySelector('.form-message');
  if (existing) existing.remove();

  const el = document.createElement('p');
  el.className = 'form-message';
  el.textContent = msg;
  el.style.cssText = `
    text-align: center;
    font-size: 13px;
    font-weight: 600;
    padding: 10px 16px;
    border-radius: 8px;
    margin-top: 12px;
    background: ${type === 'success' ? '#E8F5E9' : '#FFEBEE'};
    color: ${type === 'success' ? '#2E7D32' : '#C62828'};
  `;
  document.getElementById('contactForm').appendChild(el);
  setTimeout(() => el.remove(), 4000);
}

/* ===== SMOOTH SCROLL ===== */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

/* ===== ACTIVE NAV LINK ON SCROLL ===== */
function initActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const top = section.offsetTop - 120;
      if (window.scrollY >= top) current = section.id;
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  }, { passive: true });
}

/* ===== NAV OVERLAY (mobile) ===== */
function initNavOverlay() {
  // handled in initNavbar
}
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    navToggle.classList.toggle("active");
});