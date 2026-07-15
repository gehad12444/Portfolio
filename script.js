// ============================================
// THEME TOGGLE (Dark / Light)
// ============================================
const root = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');

function applyTheme(theme) {
  root.setAttribute('data-theme', theme);
  themeIcon.textContent = theme === 'dark' ? '🌙' : '☀️';
  localStorage.setItem('portfolio-theme', theme);
}

const savedTheme = localStorage.getItem('portfolio-theme') ||
  (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
applyTheme(savedTheme);

themeToggle.addEventListener('click', () => {
  const current = root.getAttribute('data-theme');
  applyTheme(current === 'dark' ? 'light' : 'dark');
});

// ============================================
// MOBILE MENU
// ============================================
const burger = document.getElementById('burger');
const nav = document.querySelector('.nav');
const navLinks = document.getElementById('navLinks');

burger.addEventListener('click', () => nav.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => nav.classList.remove('open'));
});

// ============================================
// TYPED ROLE ANIMATION
// ============================================
const roles = ['Front-End Developer_ />', 'React Developer />'];
const typedEl = document.getElementById('typedRole');
let roleIndex = 0, charIndex = 0, isDeleting = false;

function typeLoop() {
  const full = roles[roleIndex];
  if (!isDeleting) {
    charIndex++;
    typedEl.textContent = full.slice(0, charIndex);
    if (charIndex === full.length) {
      isDeleting = true;
      setTimeout(typeLoop, 1600);
      return;
    }
  } else {
    charIndex--;
    typedEl.textContent = full.slice(0, charIndex);
    if (charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }
  setTimeout(typeLoop, isDeleting ? 40 : 80);
}
typeLoop();

// ============================================
// PROJECT FILTERS
// ============================================
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');
const emptyState = document.getElementById('emptyState');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    let visibleCount = 0;

    projectCards.forEach(card => {
      const match = filter === 'all' || card.dataset.cat === filter;
      card.classList.toggle('hidden', !match);
      if (match) visibleCount++;
    });

    emptyState.classList.toggle('show', visibleCount === 0);
  });
});

// ============================================
// CONTACT FORM (mailto handoff)
// ============================================
const contactForm = document.getElementById('contactForm');
const toast = document.getElementById('toast');

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3200);
}

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  const subject = encodeURIComponent(`Portfolio contact from ${name}`);
  const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
  window.location.href = `mailto:gehad9864@gmail.com?subject=${subject}&body=${body}`;

  showToast('Opening your email app to send the message ✓');
  contactForm.reset();
});

// ============================================
// SCROLL REVEAL
// ============================================
const revealTargets = document.querySelectorAll(
  '.about-text, .about-visual, .skills-group, .project-card, .contact-info, .contact-form'
);
revealTargets.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealTargets.forEach(el => observer.observe(el));

// ============================================
// NAV BACKGROUND ON SCROLL
// ============================================
const navHeader = document.querySelector('.nav');
window.addEventListener('scroll', () => {
  navHeader.style.boxShadow = window.scrollY > 20
    ? '0 8px 24px -12px rgba(0,0,0,0.35)'
    : 'none';
});