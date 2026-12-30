document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu toggle
  const navToggle = document.querySelector('.nav-toggle');
  const siteNav = document.querySelector('.site-nav');
  if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      siteNav.classList.toggle('is-open', !expanded);
    });
    siteNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navToggle.setAttribute('aria-expanded', 'false');
        siteNav.classList.remove('is-open');
      });
    });
  }

  // Copy email button
  const copyBtn = document.getElementById('copy-email-btn');
  const copyStatus = document.getElementById('copy-status');
  if (copyBtn && copyStatus) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.email || 'hoaianhnguyenthi2310@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        copyStatus.textContent = 'Đã sao chép email: ' + email;
      } catch {
        copyStatus.textContent = 'Email liên hệ: ' + email;
      }
    });
  }

  // Poster Lightbox using native <dialog>
  const dialog = document.getElementById('poster-lightbox');
  const posterBtns = Array.from(document.querySelectorAll('.poster-btn'));
  if (dialog && posterBtns.length > 0) {
    const lbImg = document.getElementById('lb-image');
    const lbTitle = document.getElementById('lb-title');
    const lbCat = document.getElementById('lb-cat');
    const lbCounter = document.getElementById('lb-counter');
    const lbPrev = document.getElementById('lb-prev');
    const lbNext = document.getElementById('lb-next');
    const lbClose = document.getElementById('lb-close');
    let currentIndex = 0;

    function showPoster(index) {
      currentIndex = (index + posterBtns.length) % posterBtns.length;
      const btn = posterBtns[currentIndex];
      lbImg.src = btn.dataset.full || '';
      lbImg.alt = btn.dataset.title || 'Poster minh họa';
      lbTitle.textContent = btn.dataset.title || '';
      lbCat.textContent = btn.dataset.category || '';
      lbCounter.textContent = `${currentIndex + 1} / ${posterBtns.length}`;
    }

    posterBtns.forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        showPoster(idx);
        dialog.showModal();
      });
    });

    lbPrev.addEventListener('click', () => showPoster(currentIndex - 1));
    lbNext.addEventListener('click', () => showPoster(currentIndex + 1));
    lbClose.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) dialog.close();
    });
    dialog.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') showPoster(currentIndex - 1);
      if (e.key === 'ArrowRight') showPoster(currentIndex + 1);
    });
  }

  // Respect prefers-reduced-motion before initializing GSAP / Lenis
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  // Smooth scrolling via Lenis (if loaded)
  if (typeof Lenis !== 'undefined') {
    const lenis = new Lenis({ duration: 1.05, smoothWheel: true });
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((time) => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);
    }
  }

  // GSAP + ScrollTrigger Scrollytelling
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    const isDesktop = window.innerWidth >= 768;

    // 1. Hero headline word reveal + floating bubbles
    gsap.from('.hero-word', {
      y: 18,
      opacity: 0,
      duration: 0.55,
      stagger: 0.08,
      ease: 'power2.out',
      clearProps: 'transform,opacity'
    });

    gsap.to('.stat-bubble', {
      y: -7,
      duration: 2.4,
      stagger: 0.35,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });

    // 2. Dark blue metrics band count-up
    document.querySelectorAll('.count-target').forEach((el) => {
      const target = Number(el.dataset.target || '0');
      const suffix = el.dataset.suffix || '';
      if (!target) return;
      const obj = { val: 0 };
      gsap.to(obj, {
        val: target,
        duration: 1.4,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '#so-lieu',
          start: 'top 82%',
          once: true
        },
        onUpdate: () => {
          el.textContent = Math.round(obj.val).toLocaleString('vi-VN') + suffix;
        }
      });
    });

    // 3. Parallax floating motifs (lighter on mobile)
    document.querySelectorAll('.motif-layer').forEach((layer) => {
      const motifs = layer.querySelectorAll('.motif');
      gsap.to(motifs, {
        y: isDesktop ? -34 : -14,
        ease: 'none',
        scrollTrigger: {
          trigger: layer.closest('.scene'),
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.8
        }
      });
    });

    // 4. QC checkmark stamps popping in sequentially
    gsap.from('.qc-stamp', {
      scale: 0.4,
      opacity: 0,
      duration: 0.38,
      stagger: 0.16,
      ease: 'back.out(1.8)',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: '.qc-strip',
        start: 'top 82%',
        once: true
      }
    });

    // 5. TikTok 9:16 phone clip cards sliding up
    gsap.from('.phone-clip-card', {
      y: 20,
      opacity: 0,
      duration: 0.45,
      stagger: 0.14,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: '.phone-frame',
        start: 'top 82%',
        once: true
      }
    });

    // 6. NovelToon floating letters
    gsap.to('.novel-letter', {
      y: -16,
      rotation: 6,
      duration: 2.2,
      stagger: 0.28,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });
  }
});
