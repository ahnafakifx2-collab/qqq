// ── NAVBAR SCROLL ─────────────────────────────────────────────
const navbar = document.getElementById('navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  });
  // Force scrolled on inner pages
  if (!document.querySelector('.hero')) {
    navbar.classList.add('scrolled');
  }
}

// ── HAMBURGER ──────────────────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
if (hamburger && navLinks) {
  hamburger.addEventListener('click', function() {
    navLinks.classList.toggle('open');
    this.classList.toggle('active');
  });
  // Close on link click
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.classList.remove('active');
    });
  });
}

// ── GSAP SCROLL ANIMATIONS ────────────────────────────────────
if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);

  // Hero entrance
  if (document.querySelector('.hero-title')) {
    gsap.from('.hero-badge',  { opacity:0, y:20, duration:.7, delay:.2 });
    gsap.from('.hero-title',  { opacity:0, y:50, duration:1,  delay:.4, ease:'power3.out' });
    gsap.from('.hero-sub',    { opacity:0, y:30, duration:.8, delay:.8 });
    gsap.from('.hero-actions',{ opacity:0, y:30, duration:.8, delay:1 });
    gsap.from('.hero-trust',  { opacity:0, y:20, duration:.8, delay:1.2 });
    gsap.from('.hero-visual', { opacity:0, x:60, duration:1.2, delay:.6, ease:'power3.out' });
    gsap.from('.card-f1',     { opacity:0, x:-30, duration:.8, delay:1.5 });
    gsap.from('.card-f2',     { opacity:0, x:30,  duration:.8, delay:1.7 });
  }

  // Page hero
  if (document.querySelector('.page-title')) {
    gsap.from('.ph-content .section-tag', { opacity:0, y:20, duration:.6, delay:.3 });
    gsap.from('.page-title',  { opacity:0, y:50, duration:.9, delay:.5, ease:'power3.out' });
    gsap.from('.page-desc',   { opacity:0, y:30, duration:.7, delay:.8 });
  }

  // Generic scroll reveals
  document.querySelectorAll('.reveal-up').forEach(el => {
    const delay = parseFloat(el.dataset.delay || 0) / 1000;
    gsap.fromTo(el,
      { opacity:0, y:40 },
      { opacity:1, y:0, duration:.85, delay,
        ease:'power2.out',
        scrollTrigger:{ trigger:el, start:'top 90%' }
      }
    );
  });
  document.querySelectorAll('.reveal-left').forEach(el => {
    gsap.fromTo(el, { opacity:0, x:-60 }, { opacity:1, x:0, duration:1, ease:'power2.out', scrollTrigger:{ trigger:el, start:'top 88%' } });
  });
  document.querySelectorAll('.reveal-right').forEach(el => {
    gsap.fromTo(el, { opacity:0, x:60 }, { opacity:1, x:0, duration:1, ease:'power2.out', scrollTrigger:{ trigger:el, start:'top 88%' } });
  });

  // 3D card tilt
  document.querySelectorAll('.service-card,.doctor-card,.testi-card,.val-item,.facility-item').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width  - 0.5;
      const y = (e.clientY - r.top)  / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${-y*5}deg) rotateY(${x*5}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });

  // Parallax hero
  if (document.querySelector('.hero-content')) {
    gsap.to('.hero-content', {
      scrollTrigger:{ trigger:'.hero', scrub:true },
      y: -60
    });
  }
}
