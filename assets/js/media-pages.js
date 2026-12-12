/* ==========================================================================
   Rajesh Kumar Nagar — Data-Driven WebP Gallery Renderer (media-pages.js)
   ========================================================================== */

(function () {
  'use strict';

  const grid = document.getElementById('mediaGrid');
  if (!grid || !window.RKN_MEDIA) return;

  const category = grid.getAttribute('data-category');
  const labelPrefix = grid.getAttribute('data-label') || 'Photo';
  const files = window.RKN_MEDIA[category] || [];
  const countEl = document.getElementById('mediaCount');
  const loadMoreBtn = document.getElementById('loadMoreBtn');
  const showAllBtn = document.getElementById('showAllBtn');

  const BATCH_SIZE = Number(grid.getAttribute('data-batch')) || 24;
  let renderedCount = 0;

  const fullItems = files.map((file, idx) => ({
    src: `assets/images/${category}/${file}`,
    caption: `${labelPrefix} #${idx + 1}`
  }));

  function updateControls() {
    if (countEl) {
      countEl.textContent = `Showing ${renderedCount} of ${fullItems.length} items`;
    }
    const remaining = fullItems.length - renderedCount;
    if (loadMoreBtn) {
      loadMoreBtn.style.display = remaining > 0 ? 'inline-flex' : 'none';
      loadMoreBtn.textContent = `Load More (${Math.min(BATCH_SIZE, remaining)} more)`;
    }
    if (showAllBtn) {
      showAllBtn.style.display = remaining > BATCH_SIZE ? 'inline-flex' : 'none';
    }
  }

  function appendItems(targetCount) {
    const end = Math.min(targetCount, fullItems.length);
    const fragment = document.createDocumentFragment();

    for (let i = renderedCount; i < end; i++) {
      const item = fullItems[i];
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'media-card';
      card.setAttribute('aria-label', `Open ${item.caption}`);

      const img = document.createElement('img');
      img.src = item.src;
      img.alt = item.caption;
      img.loading = i < 8 ? 'eager' : 'lazy';
      img.decoding = 'async';

      const cap = document.createElement('div');
      cap.className = 'media-card-cap';
      cap.innerHTML = `<span>${item.caption}</span><span>View</span>`;

      card.appendChild(img);
      card.appendChild(cap);

      const index = i;
      card.addEventListener('click', () => {
        if (window.RKNLightbox) {
          window.RKNLightbox.open(fullItems, index);
        }
      });

      fragment.appendChild(card);
    }

    grid.appendChild(fragment);
    renderedCount = end;
    updateControls();
  }

  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', () => appendItems(renderedCount + BATCH_SIZE));
  }

  if (showAllBtn) {
    showAllBtn.addEventListener('click', () => appendItems(fullItems.length));
  }

  appendItems(BATCH_SIZE);
})();
