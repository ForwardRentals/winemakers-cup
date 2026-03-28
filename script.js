// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// Mobile menu toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Close mobile menu on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
  });
});

// Modals
function openBookingModal(type) {
  const labels = {
    day: 'Day Pass - Ski & Race - $95',
    full: 'Full Experience - $195',
    evening: 'Wine & Dine - $125'
  };
  document.getElementById('bookingType').textContent = labels[type] || '';
  document.getElementById('bookingForm').style.display = '';
  document.getElementById('bookingSuccess').style.display = 'none';
  document.getElementById('bookingModal').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function openSponsorModal() {
  document.getElementById('sponsorForm').style.display = '';
  document.getElementById('sponsorSuccess').style.display = 'none';
  document.getElementById('sponsorModal').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal(id) {
  document.getElementById(id).classList.remove('active');
  document.body.style.overflow = '';
}

// Close modal on overlay click
document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      overlay.classList.remove('active');
      document.body.style.overflow = '';
    }
  });
});

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.active').forEach(m => {
      m.classList.remove('active');
    });
    document.body.style.overflow = '';
  }
});

// Newsletter form
document.getElementById('newsletterForm').addEventListener('submit', (e) => {
  e.preventDefault();
  document.getElementById('newsletterForm').style.display = 'none';
  document.getElementById('newsletterSuccess').style.display = '';
});

// Booking form
document.getElementById('bookingForm').addEventListener('submit', (e) => {
  e.preventDefault();
  document.getElementById('bookingForm').style.display = 'none';
  document.getElementById('bookingSuccess').style.display = '';
});

// Sponsor form
document.getElementById('sponsorForm').addEventListener('submit', (e) => {
  e.preventDefault();
  document.getElementById('sponsorForm').style.display = 'none';
  document.getElementById('sponsorSuccess').style.display = '';
});

// Scroll reveal animation
const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

document.querySelectorAll('.schedule-card, .ticket-card, .sponsor').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});
