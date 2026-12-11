(() => {
  const nav = document.getElementById('navlinks');
  const links = [...document.querySelectorAll('.navlinks a')];
  const progress = document.getElementById('readingProgress');
  const backTop = document.getElementById('backToTop');
  const sections = [...document.querySelectorAll('main section[id]')];

  // Close the mobile menu after choosing a section.
  links.forEach(link => link.addEventListener('click', () => nav?.classList.remove('open')));

  // Reading progress and back-to-top button.
  const updateScrollUI = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const percent = max > 0 ? (window.scrollY / max) * 100 : 0;
    if (progress) progress.style.width = `${percent}%`;
    backTop?.classList.toggle('visible', window.scrollY > 420);
  };
  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();
  backTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Reveal cards and sections as they enter the viewport.
  const revealTargets = document.querySelectorAll(
    '.section-head, .feature, .spec, .step, .audience-card, .app-point, .dashboard-shot, .faq details'
  );
  revealTargets.forEach((el, index) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${(index % 4) * 65}ms`;
  });
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach(el => observer.observe(el));
  } else {
    revealTargets.forEach(el => el.classList.add('is-visible'));
  }

  // Highlight the navigation link for the section currently in view.
  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          links.forEach(link => link.classList.toggle(
            'active', link.getAttribute('href') === `#${entry.target.id}`
          ));
        }
      });
    }, { rootMargin: '-25% 0px -65% 0px' });
    sections.forEach(section => sectionObserver.observe(section));
  }

  // Tap product/dashboard images to view them larger.
  const lightbox = document.createElement('div');
  lightbox.className = 'image-lightbox';
  lightbox.setAttribute('role', 'dialog');
  lightbox.setAttribute('aria-modal', 'true');
  lightbox.setAttribute('aria-label', 'Xem ảnh sản phẩm');
  lightbox.innerHTML = '<button class="lightbox-close" aria-label="Đóng">&times;</button><img alt="">';
  document.body.appendChild(lightbox);
  const lightboxImage = lightbox.querySelector('img');
  const closeLightbox = () => lightbox.classList.remove('open');
  document.querySelectorAll('.real-product img, .product-thumbs img, .dashboard-shot img').forEach(img => {
    img.addEventListener('click', () => {
      lightboxImage.src = img.currentSrc || img.src;
      lightboxImage.alt = img.alt || 'Ảnh CAREBAND';
      lightbox.classList.add('open');
    });
  });
  lightbox.addEventListener('click', event => {
    if (event.target === lightbox || event.target.closest('.lightbox-close')) closeLightbox();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeLightbox();
  });
})();
