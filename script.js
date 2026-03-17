/* ═══════════════════════════════════════════════════════════
   ALEX MERCER PORTFOLIO — FORMULA 1 STYLE
   script.js
   ═══════════════════════════════════════════════════════════ */

'use strict';

/* ──────────────────────────────────────────────
   1. LOADER
   ────────────────────────────────────────────── */
(function initLoader() {
  const loader = document.getElementById('loader');
  const countEl = loader.querySelector('.loader-count');
  const barFill = loader.querySelector('.loader-bar::after') || null;
  let count = 0;

  // Color the count number as it progresses
  function updateColor(c) {
    if (c < 40) countEl.style.color = 'var(--text-secondary)';
    else if (c < 80) countEl.style.color = 'var(--accent-orange)';
    else countEl.style.color = 'var(--accent-cyan)';
  }

  const interval = setInterval(() => {
    const jump = count < 60
      ? Math.floor(Math.random() * 6) + 2
      : Math.floor(Math.random() * 3) + 1;
    count += jump;
    if (count >= 100) {
      count = 100;
      clearInterval(interval);
      countEl.textContent = '100%';
      countEl.style.color = 'var(--accent-cyan)';
      setTimeout(() => {
        loader.classList.add('done');
        document.querySelectorAll('#hero .reveal-up, #hero .reveal-right').forEach(el => {
          el.classList.add('visible');
        });
        startHeroCounters();
      }, 500);
      return;
    }
    countEl.textContent = count + '%';
    updateColor(count);
  }, 38);
})();


/* ──────────────────────────────────────────────
   2. CUSTOM CURSOR
   ────────────────────────────────────────────── */
(function initCursor() {
  const dot  = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  let mouseX = 0, mouseY = 0;
  let ringX  = 0, ringY  = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top  = mouseY + 'px';
  });

  // Smooth ring follow
  function animateRing() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    ring.style.left = ringX + 'px';
    ring.style.top  = ringY + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  // Hover state on interactive elements
  const hoverEls = document.querySelectorAll('a, button, .gallery-item, .project-card, .social-card, .stat-card');
  hoverEls.forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });
})();


/* ──────────────────────────────────────────────
   3. NAVBAR — scroll + hamburger
   ────────────────────────────────────────────── */
(function initNavbar() {
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');

  // Scroll handler
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    navbar.classList.toggle('scrolled', scrollY > 40);
    lastScroll = scrollY;
  }, { passive: true });

  // Hamburger toggle
  hamburger.addEventListener('click', () => {
    mobileNav.classList.toggle('open');
    hamburger.classList.toggle('active');
  });

  // Close mobile nav on link click
  document.querySelectorAll('.mob-link').forEach(link => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      hamburger.classList.remove('active');
    });
  });

  // Smooth scroll for all anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
})();


/* ──────────────────────────────────────────────
   4. SPEED LINES (Hero)
   ────────────────────────────────────────────── */
(function initSpeedLines() {
  const container = document.getElementById('speedLines');
  if (!container) return;

  for (let i = 0; i < 12; i++) {
    const line = document.createElement('div');
    line.classList.add('speed-line');
    line.style.top = `${5 + i * 8}%`;
    line.style.animationDelay = `${(i * 0.4)}s`;
    line.style.animationDuration = `${2.5 + Math.random() * 2}s`;
    line.style.opacity = `${0.1 + Math.random() * 0.3}`;
    container.appendChild(line);
  }
})();


/* ──────────────────────────────────────────────
   5. TYPEWRITER TAGLINE
   ────────────────────────────────────────────── */
(function initTypewriter() {
  const el = document.getElementById('taglineRotating');
  if (!el) return;

  const phrases = [
    'build impactful tech solutions',
    'lead communities that innovate',
    'ideate, build & win nationally',
    'explore emerging technologies',
    'bridge tech & entrepreneurship',
    'push limits, break boundaries',
  ];

  let phraseIdx = 0;
  let charIdx = 0;
  let deleting = false;
  let pauseTimer = null;

  function type() {
    const current = phrases[phraseIdx];

    if (!deleting) {
      el.textContent = current.slice(0, charIdx + 1);
      charIdx++;
      if (charIdx === current.length) {
        deleting = true;
        clearTimeout(pauseTimer);
        pauseTimer = setTimeout(type, 1800);
        return;
      }
    } else {
      el.textContent = current.slice(0, charIdx - 1);
      charIdx--;
      if (charIdx === 0) {
        deleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
      }
    }

    const speed = deleting ? 40 : 70;
    setTimeout(type, speed);
  }

  setTimeout(type, 1200);
})();


/* ──────────────────────────────────────────────
   6. SCROLL REVEAL (Intersection Observer)
   ────────────────────────────────────────────── */
(function initScrollReveal() {
  const revealEls = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

  // Exclude hero elements (revealed by loader)
  const observeEls = Array.from(revealEls).filter(el => !el.closest('#hero'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  observeEls.forEach(el => observer.observe(el));
})();


/* ──────────────────────────────────────────────
   7. COUNTERS (About & Hero stats)
   ────────────────────────────────────────────── */
function animateCounter(el, target, duration = 1800) {
  let start = null;
  const startVal = 0;

  function step(timestamp) {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // ease out cubic
    el.textContent = Math.floor(eased * (target - startVal) + startVal);
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target;
  }
  requestAnimationFrame(step);
}

function startHeroCounters() {
  document.querySelectorAll('.hstat-num[data-target]').forEach(el => {
    animateCounter(el, parseInt(el.dataset.target));
  });
}

// About section counters — triggered on scroll
(function initAboutCounters() {
  const counters = document.querySelectorAll('.counter[data-target]');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target, parseInt(entry.target.dataset.target));
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
})();


/* ──────────────────────────────────────────────
   8. SKILL BARS
   ────────────────────────────────────────────── */
(function initSkillBars() {
  const fills = document.querySelectorAll('.skill-fill[data-width]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.width = entry.target.dataset.width + '%';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  fills.forEach(f => observer.observe(f));
})();


/* ──────────────────────────────────────────────
   9. ROTATING IMAGE SHOWCASE
   ────────────────────────────────────────────── */
(function initShowcase() {
  const slides = document.querySelectorAll('.showcase-slide');
  const dotsContainer = document.getElementById('showcaseDots');
  const prevBtn = document.getElementById('showPrev');
  const nextBtn = document.getElementById('showNext');

  if (!slides.length) return;

  let current = 0;
  let autoTimer = null;

  // Create dots
  slides.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.classList.add('sdot');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goTo(i));
    dotsContainer.appendChild(dot);
  });

  function goTo(index) {
    slides[current].classList.remove('active');
    dotsContainer.children[current].classList.remove('active');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('active');
    dotsContainer.children[current].classList.add('active');
    resetAuto();
  }

  function resetAuto() {
    clearInterval(autoTimer);
    autoTimer = setInterval(() => goTo(current + 1), 4000);
  }

  prevBtn.addEventListener('click', () => goTo(current - 1));
  nextBtn.addEventListener('click', () => goTo(current + 1));

  // Touch/swipe support
  let touchStartX = 0;
  const track = document.getElementById('showcaseTrack');
  track.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) goTo(diff > 0 ? current + 1 : current - 1);
  });

  resetAuto();
})();


/* ──────────────────────────────────────────────
   10. CUBE MOUSE-TILT INTERACTION
   ────────────────────────────────────────────── */
(function initCubeTilt() {
  const cube = document.getElementById('mediaCube');
  if (!cube) return;

  const scene = cube.closest('.cube-scene');
  if (!scene) return;

  let isHovered = false;
  let baseRotX = -10, baseRotY = 0;
  let animFrame;

  scene.addEventListener('mouseenter', () => { isHovered = true; cube.style.animationPlayState = 'paused'; });
  scene.addEventListener('mouseleave', () => {
    isHovered = false;
    cube.style.animationPlayState = 'running';
  });

  scene.addEventListener('mousemove', e => {
    if (!isHovered) return;
    const rect = scene.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);

    cancelAnimationFrame(animFrame);
    animFrame = requestAnimationFrame(() => {
      cube.style.transform = `rotateX(${-dy * 25 + baseRotX}deg) rotateY(${dx * 35}deg)`;
    });
  });
})();


/* ──────────────────────────────────────────────
   11. PARALLAX ORBS ON MOUSEMOVE
   ────────────────────────────────────────────── */
(function initParallax() {
  const hero = document.getElementById('hero');
  const orb1 = document.querySelector('.orb-1');
  const orb2 = document.querySelector('.orb-2');
  const orb3 = document.querySelector('.orb-3');

  if (!hero || !orb1) return;

  hero.addEventListener('mousemove', e => {
    const rect = hero.getBoundingClientRect();
    const x = (e.clientX - rect.width / 2) / rect.width;
    const y = (e.clientY - rect.height / 2) / rect.height;

    requestAnimationFrame(() => {
      orb1.style.transform = `translate(${x * -30}px, ${y * -20}px)`;
      orb2.style.transform = `translate(${x * 20}px, ${y * 30}px)`;
      if (orb3) orb3.style.transform = `translate(${x * -15}px, ${y * -15}px)`;
    });
  });
})();


/* ──────────────────────────────────────────────
   12. HERO NAME 3D TILT
   ────────────────────────────────────────────── */
(function initNameTilt() {
  const nameEl = document.getElementById('heroName');
  if (!nameEl) return;

  nameEl.addEventListener('mousemove', e => {
    const rect = nameEl.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const rx = (e.clientY - cy) / 8;
    const ry = (e.clientX - cx) / 8;

    nameEl.style.transform = `perspective(600px) rotateX(${-rx}deg) rotateY(${ry}deg)`;
    nameEl.style.textShadow = `
      ${ry * 0.5}px ${rx * 0.5}px 20px rgba(255,107,0,0.3),
      ${ry}px ${rx}px 60px rgba(255,107,0,0.15)
    `;
  });

  nameEl.addEventListener('mouseleave', () => {
    nameEl.style.transform = '';
    nameEl.style.textShadow = '';
  });
})();


/* ──────────────────────────────────────────────
   13. SOCIAL CARD CURSOR GLOW FOLLOW
   ────────────────────────────────────────────── */
(function initSocialGlow() {
  document.querySelectorAll('.social-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const glow = card.querySelector('.social-glow');
      if (glow) {
        glow.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(255,107,0,0.08), transparent 60%)`;
      }
    });
  });
})();


/* ──────────────────────────────────────────────
   14. PROJECT CARD TILT
   ────────────────────────────────────────────── */
(function initProjectTilt() {
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `translateY(-6px) perspective(800px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
})();


/* ──────────────────────────────────────────────
   15. SECTION ACTIVE HIGHLIGHT IN NAVBAR
   ────────────────────────────────────────────── */
(function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          link.style.color = link.getAttribute('href') === `#${id}`
            ? 'var(--text-primary)'
            : '';
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => observer.observe(s));
})();


/* ──────────────────────────────────────────────
   16. GALLERY ITEM GLOW ON HOVER
   ────────────────────────────────────────────── */
(function initGalleryGlow() {
  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('mouseenter', () => {
      item.style.boxShadow = '0 0 40px rgba(255,107,0,0.15), 0 0 0 1px rgba(255,107,0,0.2)';
    });
    item.addEventListener('mouseleave', () => {
      item.style.boxShadow = '';
    });
  });
})();


/* ──────────────────────────────────────────────
   17. FOOTER: ANIMATED BOTTOM BAR
   ────────────────────────────────────────────── */
(function initFooterBar() {
  const bar = document.querySelector('.footer-bottom-bar');
  if (!bar) return;

  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      bar.style.transition = 'transform 1.2s ease';
      bar.style.transformOrigin = 'left';
      bar.style.transform = 'scaleX(1)';
    }
  }, { threshold: 0.5 });

  bar.style.transform = 'scaleX(0)';
  bar.style.transformOrigin = 'left';
  observer.observe(bar);
})();


/* ──────────────────────────────────────────────
   18. KEYBOARD ACCESSIBILITY
   ────────────────────────────────────────────── */
(function initKeyboard() {
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      const mobileNav = document.getElementById('mobileNav');
      const hamburger = document.getElementById('hamburger');
      if (mobileNav.classList.contains('open')) {
        mobileNav.classList.remove('open');
        hamburger.classList.remove('active');
      }
    }
  });
})();


/* ──────────────────────────────────────────────
   19. 3D TILT CARD
   ────────────────────────────────────────────── */
(function initTiltCard() {
  const wrap    = document.getElementById('tiltCardWrap');
  const card    = document.getElementById('tiltCard');
  const shimmer = document.getElementById('tiltShimmer');
  const glow    = document.getElementById('tiltGlow');
  if (!card) return;

  const MAX_TILT = 18;
  let animFrame;

  card.addEventListener('mousemove', e => {
    cancelAnimationFrame(animFrame);
    animFrame = requestAnimationFrame(() => {
      const rect  = card.getBoundingClientRect();
      const cx    = rect.left + rect.width / 2;
      const cy    = rect.top  + rect.height / 2;
      const dx    = (e.clientX - cx) / (rect.width  / 2);
      const dy    = (e.clientY - cy) / (rect.height / 2);
      const rotX  = -dy * MAX_TILT;
      const rotY  =  dx * MAX_TILT;

      card.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1.03,1.03,1.03)`;

      // Shimmer position
      const px = ((e.clientX - rect.left) / rect.width)  * 100;
      const py = ((e.clientY - rect.top)  / rect.height) * 100;
      shimmer.style.background = `radial-gradient(circle at ${px}% ${py}%, rgba(255,255,255,0.10), transparent 60%)`;

      // Glow border
      glow.style.background = `radial-gradient(circle at ${px}% ${py}%, rgba(255,107,0,0.25), transparent 55%)`;
    });
  });

  card.addEventListener('mouseleave', () => {
    cancelAnimationFrame(animFrame);
    card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)';
    shimmer.style.background = '';
    glow.style.background = '';
  });
})();


/* ──────────────────────────────────────────────
   20. RADAR CANVAS
   ────────────────────────────────────────────── */
(function initRadar() {
  const canvas = document.getElementById('radarCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  const cx = W / 2, cy = H / 2;
  const R  = 62;
  const labels = ['UI/UX', 'Frontend', 'Backend', 'DevOps', 'Mobile', 'AI/ML'];
  const values = [0.92, 0.95, 0.88, 0.72, 0.78, 0.65];
  const N = labels.length;
  const angleStep = (Math.PI * 2) / N;

  let animProgress = 0;

  function drawRadar(t) {
    ctx.clearRect(0, 0, W, H);

    // Grid
    for (let r = 1; r <= 4; r++) {
      ctx.beginPath();
      for (let i = 0; i < N; i++) {
        const ang = i * angleStep - Math.PI / 2;
        const rr  = (R / 4) * r;
        const x   = cx + rr * Math.cos(ang);
        const y   = cy + rr * Math.sin(ang);
        i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.strokeStyle = 'rgba(255,255,255,0.06)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Spokes
    for (let i = 0; i < N; i++) {
      const ang = i * angleStep - Math.PI / 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + R * Math.cos(ang), cy + R * Math.sin(ang));
      ctx.strokeStyle = 'rgba(255,255,255,0.06)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Data fill
    ctx.beginPath();
    for (let i = 0; i < N; i++) {
      const ang = i * angleStep - Math.PI / 2;
      const r   = R * values[i] * t;
      const x   = cx + r * Math.cos(ang);
      const y   = cy + r * Math.sin(ang);
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fillStyle = 'rgba(255,107,0,0.15)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,107,0,0.7)';
    ctx.lineWidth = 1.5;
    ctx.shadowColor = 'rgba(255,107,0,0.5)';
    ctx.shadowBlur = 6;
    ctx.stroke();
    ctx.shadowBlur = 0;

    // Dots
    for (let i = 0; i < N; i++) {
      const ang = i * angleStep - Math.PI / 2;
      const r   = R * values[i] * t;
      ctx.beginPath();
      ctx.arc(cx + r * Math.cos(ang), cy + r * Math.sin(ang), 3, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,107,0,0.9)';
      ctx.fill();
    }
  }

  function animate(ts) {
    animProgress = Math.min(animProgress + 0.025, 1);
    drawRadar(animProgress);
    if (animProgress < 1) requestAnimationFrame(animate);
  }

  // Trigger on scroll into view
  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      animProgress = 0;
      requestAnimationFrame(animate);
      observer.unobserve(canvas);
    }
  }, { threshold: 0.5 });
  observer.observe(canvas);
})();


/* ──────────────────────────────────────────────
   21. COMMIT GRID
   ────────────────────────────────────────────── */
(function initCommitGrid() {
  const grid = document.getElementById('commitGrid');
  if (!grid) return;

  const levels = [0,1,2,3,4];
  const weights = [0.3, 0.25, 0.2, 0.15, 0.1]; // probability weights

  function pick() {
    const r = Math.random();
    let acc = 0;
    for (let i = 0; i < weights.length; i++) {
      acc += weights[i];
      if (r < acc) return levels[i];
    }
    return 0;
  }

  for (let i = 0; i < 98; i++) {
    const cell = document.createElement('div');
    const lvl  = pick();
    cell.classList.add('commit-cell', `cc-l${lvl}`);
    cell.title = `${Math.floor(Math.random()*8)} contributions`;
    // Animate in with delay
    cell.style.opacity = '0';
    cell.style.transform = 'scale(0)';
    cell.style.transition = `opacity 0.3s ease ${i * 8}ms, transform 0.3s ease ${i * 8}ms`;
    grid.appendChild(cell);
  }

  // Trigger animation on scroll
  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      grid.querySelectorAll('.commit-cell').forEach(c => {
        c.style.opacity = '1';
        c.style.transform = 'scale(1)';
      });
      observer.unobserve(grid);
    }
  }, { threshold: 0.4 });
  observer.observe(grid);
})();


/* ──────────────────────────────────────────────
   22. ROTATING QUOTES
   ────────────────────────────────────────────── */
(function initQuotes() {
  const quotes = [
    { text: "Code is like a race car — it's not about speed alone, it's about precision.", author: "— Alex Mercer" },
    { text: "The best UI is the one the user never has to think about.", author: "— Alex Mercer" },
    { text: "Ship fast. Learn faster. Build something that lasts.", author: "— Alex Mercer" },
  ];
  const textEl  = document.getElementById('quoteText');
  const dotsEl  = document.getElementById('quoteDots');
  if (!textEl || !dotsEl) return;

  let current = 0;

  function goTo(i) {
    textEl.style.opacity = '0';
    setTimeout(() => {
      current = (i + quotes.length) % quotes.length;
      textEl.textContent = quotes[current].text;
      textEl.style.opacity = '1';
      [...dotsEl.children].forEach((d, idx) => d.classList.toggle('active', idx === current));
    }, 300);
  }

  [...dotsEl.children].forEach((d, i) => d.addEventListener('click', () => goTo(i)));

  setInterval(() => goTo(current + 1), 4500);
})();


/* ──────────────────────────────────────────────
   23. INFO CARD CURSOR-TRACK GLOW
   ────────────────────────────────────────────── */
(function initInfoCardGlow() {
  document.querySelectorAll('.info-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(255,107,0,0.05) 0%, var(--bg-card) 60%)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.background = '';
    });
  });
})();
