// ==========================================
// Mobile menu toggle
// ==========================================
const navToggle = document.getElementById('navToggle');
const mobileMenu = document.getElementById('mobileMenu');
let menuOpen = false;

navToggle.addEventListener('click', () => {
  menuOpen = !menuOpen;
  mobileMenu.classList.toggle('open', menuOpen);
  navToggle.innerHTML = menuOpen
    ? '<i class="fa-solid fa-xmark"></i>'
    : '<i class="fa-solid fa-bars"></i>';
  navToggle.setAttribute('aria-label', menuOpen ? 'Close menu' : 'Open menu');
  document.body.style.overflow = menuOpen ? 'hidden' : '';
});

// Close mobile menu on link click
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    menuOpen = false;
    mobileMenu.classList.remove('open');
    navToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
    navToggle.setAttribute('aria-label', 'Open menu');
    document.body.style.overflow = '';
  });
});

// ==========================================
// Navbar scroll effect
// ==========================================
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

// ==========================================
// Sticky bottom bar show/hide
// ==========================================
const stickyBar = document.getElementById('stickyBar');
const heroSection = document.getElementById('hero');

const stickyObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    stickyBar.classList.toggle('visible', !entry.isIntersecting);
  });
}, { threshold: 0 });

stickyObserver.observe(heroSection);

// ==========================================
// FAQ accordion
// ==========================================
document.querySelectorAll('.faq-question').forEach(button => {
  button.addEventListener('click', () => {
    const item = button.parentElement;
    const isOpen = item.classList.contains('open');

    // Close all other items
    document.querySelectorAll('.faq-item.open').forEach(openItem => {
      if (openItem !== item) {
        openItem.classList.remove('open');
        openItem.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      }
    });

    // Toggle current
    item.classList.toggle('open', !isOpen);
    button.setAttribute('aria-expanded', !isOpen);
  });
});

// ==========================================
// Scroll reveal (IntersectionObserver)
// ==========================================
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.08,
  rootMargin: '0px 0px -30px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));

// ==========================================
// Show mobile "Call" button in navbar on scroll
// ==========================================
const mobileCallBtn = document.querySelector('.nav-cta .btn-call');
window.addEventListener('scroll', () => {
  if (window.innerWidth < 768) {
    mobileCallBtn.style.display = window.scrollY > 400 ? 'inline-flex' : 'none';
  }
}, { passive: true });

window.addEventListener('resize', () => {
  if (window.innerWidth >= 768) {
    mobileCallBtn.style.display = 'none';
  }
});