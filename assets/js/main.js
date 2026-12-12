/* ==========================================================================
   Rajesh Kumar Nagar — Shared Site Interactions (main.js)
   ========================================================================== */

(function () {
  'use strict';

  // 1. Sticky Header Scroll Shadow & Back-to-Top
  const header = document.querySelector('.site-header');
  const backTopBtn = document.getElementById('backToTop');

  function handleScroll() {
    const y = window.scrollY || window.pageYOffset;
    if (header) {
      header.classList.toggle('scrolled', y > 16);
    }
    if (backTopBtn) {
      backTopBtn.classList.toggle('visible', y > 360);
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (backTopBtn) {
    backTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 2. Mobile Navigation Drawer
  const navToggle = document.getElementById('navToggle');
  const navClose = document.getElementById('navClose');
  const navLinks = document.getElementById('navLinks');

  const navBackdrop = document.createElement('div');
  navBackdrop.className = 'nav-backdrop';
  if (header) {
    header.appendChild(navBackdrop);
  } else {
    document.body.appendChild(navBackdrop);
  }

  function openMenu() {
    if (!navLinks) return;
    navLinks.classList.add('open');
    navBackdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
    if (navToggle) navToggle.setAttribute('aria-expanded', 'true');
  }

  function closeMenu() {
    if (!navLinks) return;
    navLinks.classList.remove('open');
    navBackdrop.classList.remove('open');
    document.body.style.overflow = '';
    if (navToggle) navToggle.setAttribute('aria-expanded', 'false');
  }

  if (navToggle) navToggle.addEventListener('click', openMenu);
  if (navClose) navClose.addEventListener('click', closeMenu);
  navBackdrop.addEventListener('click', closeMenu);

  if (navLinks) {
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });

  // 3. Experience Timeline Filter (Home Page)
  const filterButtons = document.querySelectorAll('[data-exp-filter]');
  const timelineItems = document.querySelectorAll('.timeline-item[data-category]');

  if (filterButtons.length && timelineItems.length) {
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-exp-filter');
        filterButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        timelineItems.forEach((item) => {
          const cats = (item.getAttribute('data-category') || '').split(/\s+/);
          const show = filter === 'all' || cats.includes(filter);
          item.style.display = show ? '' : 'none';
        });
      });
    });
  }

  // 4. Reusable Lightbox Modal
  const lightboxEl = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCap = document.getElementById('lightboxCaption');
  const lbClose = document.getElementById('lightboxClose');
  const lbPrev = document.getElementById('lightboxPrev');
  const lbNext = document.getElementById('lightboxNext');

  let lbItems = [];
  let lbIndex = 0;

  function renderLightbox() {
    if (!lbItems.length || !lightboxImg) return;
    const current = lbItems[lbIndex];
    lightboxImg.src = current.src;
    lightboxImg.alt = current.caption || 'Preview';
    if (lightboxCap) {
      lightboxCap.textContent = `${current.caption}  •  ${lbIndex + 1} / ${lbItems.length}`;
    }
  }

  window.RKNLightbox = {
    open(items, startIndex) {
      if (!lightboxEl || !items || !items.length) return;
      lbItems = items;
      lbIndex = Math.max(0, Math.min(startIndex || 0, items.length - 1));
      renderLightbox();
      lightboxEl.classList.add('open');
      lightboxEl.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    },
    close() {
      if (!lightboxEl) return;
      lightboxEl.classList.remove('open');
      lightboxEl.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
  };

  if (lbClose) lbClose.addEventListener('click', window.RKNLightbox.close);
  if (lbPrev) {
    lbPrev.addEventListener('click', () => {
      if (!lbItems.length) return;
      lbIndex = (lbIndex - 1 + lbItems.length) % lbItems.length;
      renderLightbox();
    });
  }
  if (lbNext) {
    lbNext.addEventListener('click', () => {
      if (!lbItems.length) return;
      lbIndex = (lbIndex + 1) % lbItems.length;
      renderLightbox();
    });
  }
  if (lightboxEl) {
    lightboxEl.addEventListener('click', (e) => {
      if (e.target === lightboxEl) window.RKNLightbox.close();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!lightboxEl || !lightboxEl.classList.contains('open')) return;
    if (e.key === 'Escape') window.RKNLightbox.close();
    if (e.key === 'ArrowLeft' && lbPrev) lbPrev.click();
    if (e.key === 'ArrowRight' && lbNext) lbNext.click();
  });

  // 5. Contact Form (Mailto / WhatsApp Composer)
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (document.getElementById('cfName')?.value || '').trim();
      const subject = (document.getElementById('cfSubject')?.value || 'Inquiry via RKN Portfolio').trim();
      const message = (document.getElementById('cfMessage')?.value || '').trim();
      const body = `Hello Rajesh Kumar Nagar Ji,\n\n${message}\n\nRegards,\n${name}`;
      const mailtoUrl = `mailto:rk.naagar@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailtoUrl;
    });

    const waBtn = document.getElementById('sendWhatsAppBtn');
    if (waBtn) {
      waBtn.addEventListener('click', () => {
        const name = (document.getElementById('cfName')?.value || '').trim();
        const subject = (document.getElementById('cfSubject')?.value || '').trim();
        const message = (document.getElementById('cfMessage')?.value || '').trim();
        const text = `Namaste Rajesh Ji${name ? ` (from ${name})` : ''}${subject ? ` — ${subject}` : ''}: ${message}`.trim();
        window.open(`https://api.whatsapp.com/send?phone=9419169090&text=${encodeURIComponent(text)}`, '_blank', 'noopener');
      });
    }
  }
})();
