(() => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const parallaxLayers = document.querySelectorAll('[data-parallax]');

  // Subtle pointer parallax for hero background typography and character layer
  if (!prefersReducedMotion && parallaxLayers.length > 0 && window.matchMedia('(pointer: fine)').matches) {
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = null;

    const animate = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;

      parallaxLayers.forEach((layer) => {
        const depth = parseFloat(layer.dataset.parallax) || 0.02;
        const moveX = currentX * depth * 100;
        const moveY = currentY * depth * 100;
        layer.style.transform = `translate3d(${moveX.toFixed(2)}px, ${moveY.toFixed(2)}px, 0)`;
      });

      if (Math.abs(targetX - currentX) > 0.001 || Math.abs(targetY - currentY) > 0.001) {
        rafId = requestAnimationFrame(animate);
      } else {
        rafId = null;
      }
    };

    window.addEventListener('pointermove', (event) => {
      targetX = (event.clientX / window.innerWidth - 0.5) * -12;
      targetY = (event.clientY / window.innerHeight - 0.5) * -12;
      if (!rafId) {
        rafId = requestAnimationFrame(animate);
      }
    });
  }

  // Full-resolution artwork lightbox for catalog items
  const lightbox = document.getElementById('artworkLightbox');
  const lightboxImg = document.getElementById('lightboxImage');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const closeBtn = document.getElementById('closeLightbox');
  const catalogItems = document.querySelectorAll('[data-artwork]');
  let lastTrigger = null;

  const openLightbox = (item) => {
    if (!lightbox || !lightboxImg || !lightboxTitle) return;
    lastTrigger = item;
    lightboxImg.src = item.dataset.artwork || '';
    lightboxImg.alt = item.dataset.title || '';
    lightboxTitle.textContent = item.dataset.title || '';

    lightbox.hidden = false;
    requestAnimationFrame(() => lightbox.classList.add('is-open'));
    closeBtn?.focus();
  };

  const closeLightbox = () => {
    if (!lightbox || lightbox.hidden) return;
    lightbox.classList.remove('is-open');
    window.setTimeout(() => {
      lightbox.hidden = true;
      lastTrigger?.focus();
    }, 220);
  };

  catalogItems.forEach((item) => {
    item.addEventListener('click', () => openLightbox(item));
  });

  closeBtn?.addEventListener('click', closeLightbox);

  lightbox?.addEventListener('click', (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeLightbox();
    }
  });
})();
