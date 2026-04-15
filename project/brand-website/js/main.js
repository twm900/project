/* ============================================================
   PETHROOM V2 — Main JavaScript
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ── AOS Init ──────────────────────────────────────────────
  AOS.init({
    duration: 600,
    easing: 'ease-out-cubic',
    once: true,
    offset: 60,
  });


  // ── Event Banner Close ────────────────────────────────────
  const eventBar   = document.getElementById('eventBar');
  const closeBtn   = document.getElementById('eventBarClose');
  const siteHeader = document.getElementById('siteHeader');

  if (closeBtn && eventBar) {
    closeBtn.addEventListener('click', () => {
      eventBar.classList.add('is-hidden');
    });
  }


  // ── Header: sticky transparent → scrolled ────────────────
  // Uses IntersectionObserver on the hero section.
  // Falls back to scroll listener if hero isn't present.
  const heroSection = document.querySelector('.hero-swiper');

  if (heroSection && siteHeader) {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          siteHeader.classList.remove('scrolled');
        } else {
          siteHeader.classList.add('scrolled');
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(heroSection);
  }


  // ── Hero Swiper ───────────────────────────────────────────
  const heroSwiper = new Swiper('#heroSwiper', {
    loop: true,
    speed: 800,
    autoplay: {
      delay: 4500,
      disableOnInteraction: false,
    },
    pagination: {
      el: '.hero-swiper .swiper-pagination',
      clickable: true,
    },
    navigation: {
      prevEl: '#heroPrev',
      nextEl: '#heroNext',
    },
    effect: 'fade',
    fadeEffect: { crossFade: true },
  });


  // ── Most Loved Swiper ─────────────────────────────────────
  const mostLovedSwiper = new Swiper('#mostLovedSwiper', {
    slidesPerView: 1.2,
    spaceBetween: 16,
    navigation: {
      prevEl: '#mostLovedPrev',
      nextEl: '#mostLovedNext',
    },
    breakpoints: {
      480: { slidesPerView: 2,   spaceBetween: 16 },
      768: { slidesPerView: 3,   spaceBetween: 20 },
      1024:{ slidesPerView: 4,   spaceBetween: 24 },
    },
  });


  // ── New Arrival Swiper ────────────────────────────────────
  const newArrivalSwiper = new Swiper('#newArrivalSwiper', {
    slidesPerView: 1.2,
    spaceBetween: 16,
    navigation: {
      prevEl: '#newArrivalPrev',
      nextEl: '#newArrivalNext',
    },
    breakpoints: {
      480: { slidesPerView: 2,   spaceBetween: 16 },
      768: { slidesPerView: 3,   spaceBetween: 20 },
      1024:{ slidesPerView: 4,   spaceBetween: 24 },
    },
  });


  // ── Reviews Swiper ────────────────────────────────────────
  const reviewsSwiper = new Swiper('#reviewsSwiper', {
    slidesPerView: 1.1,
    spaceBetween: 16,
    breakpoints: {
      480: { slidesPerView: 1.5, spaceBetween: 16 },
      768: { slidesPerView: 2.5, spaceBetween: 20 },
      1024:{ slidesPerView: 3.5, spaceBetween: 24 },
      1280:{ slidesPerView: 4,   spaceBetween: 24 },
    },
    freeMode: true,
    grabCursor: true,
  });


  // ── GNB Active State ──────────────────────────────────────
  // Highlights the first GNB item by default (already set in HTML).
  // Clicking any item updates the active class.
  const gnbLinks = document.querySelectorAll('.gnb-item__link');
  gnbLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      gnbLinks.forEach(l => l.closest('.gnb-item').classList.remove('is-active'));
      link.closest('.gnb-item').classList.add('is-active');
    });
  });


  // ── Mobile Hamburger (basic toggle) ───────────────────────
  const hamburger = document.getElementById('hamburger');
  const headerGnb = document.querySelector('.header-gnb');

  if (hamburger && headerGnb) {
    hamburger.addEventListener('click', () => {
      const isOpen = headerGnb.style.display === 'block';
      headerGnb.style.display = isOpen ? '' : 'block';
      hamburger.setAttribute('aria-expanded', String(!isOpen));
    });
  }


  // ── Add to Cart button feedback ───────────────────────────
  document.querySelectorAll('.product-card__cart').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const original = btn.innerHTML;
      btn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18">
        <polyline points="20 6 9 17 4 12"/>
      </svg>`;
      btn.style.background = 'var(--main-b)';
      btn.style.color = '#fff';
      setTimeout(() => {
        btn.innerHTML = original;
        btn.style.background = '';
        btn.style.color = '';
      }, 1200);
    });
  });

});
