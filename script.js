/* script.js — PowerSense ESP32 Showcase */

// ── Navbar scroll effect ──────────────────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// ── Hamburger menu ────────────────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');
  const open  = navLinks.classList.contains('open');
  spans[0].style.transform = open ? 'rotate(45deg) translate(5px,5px)' : '';
  spans[1].style.opacity   = open ? '0' : '1';
  spans[2].style.transform = open ? 'rotate(-45deg) translate(5px,-5px)' : '';
});

// Close menu on link click
navLinks.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => navLinks.classList.remove('open'))
);

// ── Scroll reveal ─────────────────────────────────────────────────
const revealEls = document.querySelectorAll(
  '.glass, .step-item, .arch-node, .future-card, .gallery-card, ' +
  '.about-card, .app-card, .summary-card, .phase-card, .feat-item'
);
revealEls.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach(el => observer.observe(el));

// ── Active nav link highlighting ──────────────────────────────────
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  navAnchors.forEach(a => {
    a.style.color = a.getAttribute('href') === '#' + current
      ? 'var(--accent)' : '';
  });
});

// ── Phase bar animation on scroll ────────────────────────────────
const phaseBars = document.querySelectorAll('.phase-bar');
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.animationPlayState = 'running';
      barObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });

phaseBars.forEach(bar => {
  bar.style.animationPlayState = 'paused';
  barObserver.observe(bar);
});

// ── OLED blink cursor ─────────────────────────────────────────────
const oledLines = document.querySelectorAll('.oled-line');
let lineIdx = 0;
function cycleOled() {
  oledLines.forEach(l => l.style.color = '');
  if (oledLines[lineIdx]) {
    oledLines[lineIdx].style.color = '#aaffaa';
  }
  lineIdx = (lineIdx + 1) % oledLines.length;
}
setInterval(cycleOled, 800);

// ── Animated stat counter on entry ───────────────────────────────
function animateCount(el, end, duration = 1200, suffix = '') {
  const start = 0;
  const step  = (end - start) / (duration / 16);
  let   cur   = start;
  const tick  = () => {
    cur += step;
    if (cur >= end) { el.textContent = end % 1 !== 0 ? end.toFixed(1) + suffix : end + suffix; return; }
    el.textContent = Math.floor(cur) + suffix;
    requestAnimationFrame(tick);
  };
  tick();
}

const summaryVals = document.querySelectorAll('.summary-val');
const summaryObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el   = e.target;
    const text = el.textContent.trim();
    if (text === '221.7 W') animateCount(el, 221.7, 1200, ' W');
    else if (text === '73.9 W') animateCount(el, 73.9, 1200, ' W');
    summaryObserver.unobserve(el);
  });
}, { threshold: 0.8 });

summaryVals.forEach(v => summaryObserver.observe(v));

// ── Subtle parallax on hero orbs ─────────────────────────────────
const orbs = document.querySelectorAll('.orb');
document.addEventListener('mousemove', (e) => {
  const cx = window.innerWidth  / 2;
  const cy = window.innerHeight / 2;
  const dx = (e.clientX - cx) / cx;
  const dy = (e.clientY - cy) / cy;
  orbs.forEach((orb, i) => {
    const factor = (i + 1) * 12;
    orb.style.transform = `translate(${dx * factor}px, ${dy * factor}px)`;
  });
});

// ── Smooth scroll for all anchor links ───────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

console.log('%c⚡ PowerSense ESP32 — Smart 3-Phase Power Monitor',
  'color:#00d4ff;font-size:14px;font-weight:bold;');
