/* ── STICKY NAV ─────────────────────────────────────────────────────────── */
const header = document.getElementById('site-header');

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

/* ── HAMBURGER ──────────────────────────────────────────────────────────── */
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobile-nav');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileNav.classList.toggle('open');
});

document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileNav.classList.remove('open');
  });
});

/* ── SCROLL REVEAL ───────────────────────────────────────────────────────── */
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => revealObserver.observe(el));

/* ── RISK MATRIX ─────────────────────────────────────────────────────────── */
(function buildMatrix() {
  const matrix = document.getElementById('risk-matrix');
  if (!matrix) return;

  // Colour grid: rows = high→low likelihood, cols = low→high impact
  const palette = [
    ['#1A3A2A', '#1F4A2C', '#245233', '#2A5C38', '#2E663B'],
    ['#1F4A2C', '#3D5C20', '#5C6B1A', '#7A6A15', '#8A6010'],
    ['#245233', '#5C6B1A', '#8A7010', '#B06010', '#C85A10'],
    ['#2A5C38', '#7A6A15', '#B06010', '#D04518', '#E03018'],
    ['#2E663B', '#8A6010', '#C85A10', '#E03018', '#F02010'],
  ];

  const labels = ['Negligible', 'Minor', 'Moderate', 'Major', 'Critical'];

  for (let r = 4; r >= 0; r--) {
    for (let c = 0; c < 5; c++) {
      const cell = document.createElement('div');
      cell.className = 'matrix-cell';
      cell.style.background = palette[r][c];
      cell.title = `Impact: ${labels[c]} / Likelihood: ${labels[4 - r]}`;
      matrix.appendChild(cell);
    }
  }

  // Axis labels
  const xLabel = document.createElement('div');
  xLabel.className = 'matrix-label x';
  xLabel.textContent = 'Impact →';

  const yLabel = document.createElement('div');
  yLabel.className = 'matrix-label y';
  yLabel.textContent = '← Likelihood';

  matrix.style.position = 'relative';
  matrix.parentElement.style.position = 'relative';
  matrix.parentElement.appendChild(xLabel);
  matrix.parentElement.appendChild(yLabel);
})();

/* ── CONTACT FORM ────────────────────────────────────────────────────────── */
document.getElementById('contact-form').addEventListener('submit', function (e) {
  e.preventDefault();

  const btn = this.querySelector('button[type="submit"]');
  const msg = document.getElementById('success-msg');

  btn.disabled = true;
  btn.textContent = 'Sending…';

  setTimeout(() => {
    btn.style.display = 'none';
    msg.classList.add('visible');
    this.reset();
  }, 900);
});

/* ── ACTIVE NAV HIGHLIGHT ────────────────────────────────────────────────── */
const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(a => {
        a.style.color = a.getAttribute('href') === `#${entry.target.id}`
          ? 'var(--white)'
          : '';
      });
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => sectionObserver.observe(s));
