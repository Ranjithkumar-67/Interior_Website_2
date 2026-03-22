/* ============================================================
   CRAFTED NEST — Main JavaScript
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── PAGE LOADER ── */
  const loader = document.querySelector('.page-loader');
  if (loader) {
    setTimeout(() => loader.classList.add('done'), 1400);
  }

  /* ── CUSTOM CURSOR ── */
  const cur = document.querySelector('.cursor');
  const ring = document.querySelector('.cursor-ring');
  if (cur && ring) {
    let mx = 0, my = 0, rx = 0, ry = 0;
    document.addEventListener('mousemove', e => {
      mx = e.clientX; my = e.clientY;
      cur.style.left = mx + 'px';
      cur.style.top = my + 'px';
    });
    const animRing = () => {
      rx += (mx - rx) * 0.11;
      ry += (my - ry) * 0.11;
      ring.style.left = rx + 'px';
      ring.style.top = ry + 'px';
      requestAnimationFrame(animRing);
    };
    animRing();
    document.querySelectorAll('a, button, .card, .review-card, [data-hover]').forEach(el => {
      el.addEventListener('mouseenter', () => ring.classList.add('hover'));
      el.addEventListener('mouseleave', () => ring.classList.remove('hover'));
    });
    document.addEventListener('mouseleave', () => { cur.style.opacity = '0'; ring.style.opacity = '0'; });
    document.addEventListener('mouseenter', () => { cur.style.opacity = '1'; ring.style.opacity = '0.45'; });
  }

  /* ── STICKY NAVBAR ── */
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    const handleScroll = () => {
      navbar.classList.toggle('scrolled', window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
  }

  /* ── ACTIVE NAV LINK ── */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* ── MOBILE NAV ── */
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navMenu = document.querySelector('.nav-menu');
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      const open = navMenu.style.display === 'flex';
      navMenu.style.display = open ? 'none' : 'flex';
      navMenu.style.flexDirection = 'column';
      navMenu.style.position = 'absolute';
      navMenu.style.top = '72px';
      navMenu.style.left = '0';
      navMenu.style.right = '0';
      navMenu.style.background = '#fff';
      navMenu.style.padding = '24px 36px';
      navMenu.style.borderBottom = '1px solid #E8E3DA';
      navMenu.style.boxShadow = '0 8px 32px rgba(28,27,24,0.08)';
      navMenu.style.zIndex = '999';
    });
  }

  /* ── SCROLL REVEAL ── */
  const reveals = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add('up');
    });
  }, { threshold: 0.1 });
  reveals.forEach(el => revealObserver.observe(el));

  /* ── BACK TO TOP ── */
  const backTop = document.querySelector('.back-top');
  if (backTop) {
    window.addEventListener('scroll', () => {
      backTop.classList.toggle('show', window.scrollY > 400);
    }, { passive: true });
    backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ── COUNTER ANIMATION ── */
  const counters = document.querySelectorAll('[data-count]');
  const countObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting && !e.target.dataset.counted) {
        e.target.dataset.counted = true;
        const target = +e.target.dataset.count;
        const suffix = e.target.dataset.suffix || '';
        const duration = 1800;
        const step = target / (duration / 16);
        let current = 0;
        const timer = setInterval(() => {
          current += step;
          if (current >= target) { current = target; clearInterval(timer); }
          e.target.textContent = Math.floor(current) + suffix;
        }, 16);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(el => countObserver.observe(el));

  /* ── REVIEW CAROUSEL ── */
  const carousel = document.querySelector('.reviews-carousel');
  if (carousel) {
    const track = carousel.querySelector('.reviews-track');
    const cards = carousel.querySelectorAll('.review-card');
    const prevBtn = carousel.querySelector('.carousel-prev');
    const nextBtn = carousel.querySelector('.carousel-next');
    const dots = carousel.querySelectorAll('.carousel-dot');
    let current = 0;
    const perView = window.innerWidth < 768 ? 1 : window.innerWidth < 1100 ? 2 : 3;
    const maxIndex = Math.max(0, cards.length - perView);

    const goTo = (idx) => {
      current = Math.max(0, Math.min(idx, maxIndex));
      const cardW = cards[0].offsetWidth + 24;
      track.style.transform = `translateX(-${current * cardW}px)`;
      dots.forEach((d, i) => d.classList.toggle('active', i === current));
    };

    if (prevBtn) prevBtn.addEventListener('click', () => goTo(current - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => goTo(current + 1));
    dots.forEach((d, i) => d.addEventListener('click', () => goTo(i)));

    // Auto-advance
    let autoTimer = setInterval(() => goTo(current < maxIndex ? current + 1 : 0), 5000);
    carousel.addEventListener('mouseenter', () => clearInterval(autoTimer));
    carousel.addEventListener('mouseleave', () => {
      autoTimer = setInterval(() => goTo(current < maxIndex ? current + 1 : 0), 5000);
    });
  }

  /* ── SMOOTH HASH SCROLL ── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ── CONTACT FORM - GOOGLE FORMS ── */
  const contactForm = document.querySelector('#contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = contactForm.querySelector('[type="submit"]');
      const originalText = btn.textContent;
      btn.textContent = 'Sending…';
      btn.disabled = true;

      // Build Google Forms URL from fields
      const FORM_ACTION = contactForm.dataset.formAction;
      const formData = new FormData(contactForm);
      const params = new URLSearchParams();
      formData.forEach((value, key) => params.append(key, value));

      // Submit to Google Forms via hidden iframe
      const iframe = document.createElement('iframe');
      iframe.style.display = 'none';
      iframe.name = 'hidden_iframe';
      document.body.appendChild(iframe);
      contactForm.target = 'hidden_iframe';
      contactForm.method = 'POST';
      contactForm.action = FORM_ACTION;
      contactForm.submit();

      // Show success after delay
      setTimeout(() => {
        const formEl = document.querySelector('.contact-form-wrap');
        if (formEl) {
          formEl.innerHTML = `
            <div class="form-success">
              <div class="form-success-icon">✓</div>
              <h3>Thank You!</h3>
              <p>Your enquiry has been received. Our team will contact you within 24 hours.</p>
              <a href="index.html" class="btn btn-outline" style="margin-top:24px;">Back to Home</a>
            </div>`;
        }
        iframe.remove();
      }, 2000);
    });
  }

  /* ── LIGHTBOX FOR PORTFOLIO ── */
  const portfolioItems = document.querySelectorAll('.portfolio-item[data-src]');
  if (portfolioItems.length) {
    const lb = document.createElement('div');
    lb.id = 'lightbox';
    lb.innerHTML = `
      <div class="lb-overlay"></div>
      <div class="lb-content">
        <button class="lb-close">✕</button>
        <img class="lb-img" src="" alt="" />
        <div class="lb-caption"></div>
      </div>`;
    lb.style.cssText = `position:fixed;inset:0;z-index:9000;display:none;align-items:center;justify-content:center;`;
    document.body.appendChild(lb);

    const lbOverlay = lb.querySelector('.lb-overlay');
    const lbImg = lb.querySelector('.lb-img');
    const lbCaption = lb.querySelector('.lb-caption');
    const lbClose = lb.querySelector('.lb-close');
    lbOverlay.style.cssText = 'position:absolute;inset:0;background:rgba(17,17,16,0.92);';
    lb.querySelector('.lb-content').style.cssText = 'position:relative;z-index:1;text-align:center;max-width:90vw;';
    lbImg.style.cssText = 'max-height:80vh;max-width:90vw;object-fit:contain;';
    lbCaption.style.cssText = 'color:#fff;font-size:0.8rem;letter-spacing:0.15em;margin-top:14px;opacity:0.7;text-transform:uppercase;';
    lbClose.style.cssText = 'position:absolute;top:-40px;right:0;background:none;border:none;color:#fff;font-size:1.2rem;cursor:pointer;';

    portfolioItems.forEach(item => {
      item.addEventListener('click', () => {
        lbImg.src = item.dataset.src;
        lbCaption.textContent = item.dataset.caption || '';
        lb.style.display = 'flex';
        document.body.style.overflow = 'hidden';
      });
    });
    const closeLb = () => { lb.style.display = 'none'; document.body.style.overflow = ''; };
    lbOverlay.addEventListener('click', closeLb);
    lbClose.addEventListener('click', closeLb);
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLb(); });
  }

});

/* ── STYLE INJECTIONS FOR SUCCESS STATE ── */
const successStyle = document.createElement('style');
successStyle.textContent = `
  .form-success { text-align: center; padding: 60px 40px; }
  .form-success-icon { width: 64px; height: 64px; background: #f0e8d5; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.6rem; color: #B8922A; margin: 0 auto 24px; }
  .form-success h3 { font-family: 'Cormorant Garamond', serif; font-size: 2rem; color: #1C1B18; margin-bottom: 12px; }
  .form-success p { font-size: 0.9rem; color: #5A5750; line-height: 1.8; }
`;
document.head.appendChild(successStyle);
