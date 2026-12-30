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
      if (e.target === dialog) {
        dialog.close();
      }
    });

    dialog.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') showPoster(currentIndex - 1);
      if (e.key === 'ArrowRight') showPoster(currentIndex + 1);
    });
  }
});
