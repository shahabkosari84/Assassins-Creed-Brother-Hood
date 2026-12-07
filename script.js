// DINO WEB — Brotherhood experience
const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];

window.addEventListener('load', () => {
  setTimeout(() => $('#preloader')?.classList.add('hide'), 650);
});

// Mobile navigation
const menuToggle = $('#menuToggle');
const nav = $('#nav');
menuToggle?.addEventListener('click', () => {
  const opened = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(opened));
});
$$('#nav a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle?.setAttribute('aria-expanded', 'false');
}));

// Scroll effects, reveal animations and back-to-top
const topbar = $('.topbar');
const toTop = $('#toTop');
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
$$('.reveal, .timeline-item').forEach(el => revealObserver.observe(el));

function onScroll() {
  const y = window.scrollY;
  topbar?.classList.toggle('scrolled', y > 40);
  toTop?.classList.toggle('show', y > 650);
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();
toTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Floating embers
const emberHost = $('#embers');
for (let i=0; i<34; i++) {
  const ember = document.createElement('span');
  ember.className = 'ember';
  ember.style.left = `${Math.random()*100}%`;
  ember.style.animationDuration = `${8 + Math.random()*13}s`;
  ember.style.animationDelay = `${Math.random()*-18}s`;
  ember.style.setProperty('--drift', `${Math.round(Math.random()*150-75)}px`);
  ember.style.opacity = `${.25 + Math.random()*.6}`;
  emberHost?.appendChild(ember);
}

// Subtle cursor aura and desktop parallax
const glow = $('.cursor-glow');
window.addEventListener('pointermove', e => {
  if (glow) {
    glow.style.left = `${e.clientX}px`;
    glow.style.top = `${e.clientY}px`;
  }
  if (window.innerWidth > 900) {
    const hero = $('.hero-content');
    if (hero && e.clientY < window.innerHeight) {
      const dx = (e.clientX/window.innerWidth - .5) * 7;
      const dy = (e.clientY/window.innerHeight - .5) * 7;
      hero.style.transform = `translate3d(${dx}px,${dy}px,0)`;
    }
  }
}, { passive: true });

// Count-up numbers when the statistics enter the viewport
const countObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = Number(el.dataset.count || 0);
    const start = performance.now();
    const duration = 1500;
    function tick(now) {
      const progress = Math.min((now-start)/duration, 1);
      const eased = 1 - Math.pow(1-progress, 3);
      el.textContent = Math.round(target*eased).toLocaleString('fa-IR');
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
    countObserver.unobserve(el);
  });
}, { threshold: .6 });
$$('[data-count]').forEach(el => countObserver.observe(el));

// Gallery lightbox
const lightbox = $('#lightbox');
const lightboxImage = $('#lightboxImage');
function closeLightbox() {
  lightbox?.classList.remove('open');
  lightbox?.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('lock');
  setTimeout(() => { if (lightboxImage) lightboxImage.src = ''; }, 350);
}
$$('.gallery-item').forEach(item => item.addEventListener('click', () => {
  const src = item.dataset.image;
  if (!src || !lightbox || !lightboxImage) return;
  lightboxImage.src = src;
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.classList.add('lock');
}));
$('#lightboxClose')?.addEventListener('click', closeLightbox);
lightbox?.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
window.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

// Smooth anchor fallback for browsers with reduced support
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  const target = $(a.getAttribute('href'));
  if (!target) return;
  e.preventDefault();
  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
}));
