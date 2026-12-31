/**
 * Page d'accueil — Interactions et comportements
 * Orchestre les composants et animations spécifiques à la landing page ALIPAX.
 */

import { initNavigation } from '../composants/navigation.js?v=1.3.10';

/**
 * Met à jour dynamiquement l'année dans le copyright du footer.
 */
function updateFooterYear() {
  const yearElement = document.getElementById('year');

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
}

/**
 * Initialise les animations d'apparition progressive au défilement.
 */
function initRevealAnimations() {
  const reveals = document.querySelectorAll('.reveal');

  if (!reveals.length) return;

  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  if ('IntersectionObserver' in window && !prefersReducedMotion) {

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {

        if (entry.isIntersecting) {
          entry.target.classList.add('show');
          obs.unobserve(entry.target);
        }

      });
    }, {
      threshold: 0.12
    });

    reveals.forEach((element) => observer.observe(element));

  } else {

    reveals.forEach((element) => {
      element.classList.add('show');
    });

  }
}

/**
 * Initialise le carrousel du Socle Technique.
 * Duplique automatiquement le groupe pour assurer
 * un défilement horizontal continu.
 */
function initTechCarousel() {

  const tracks = document.querySelectorAll('.tech-track');

  tracks.forEach((track) => {

    // Éviter une duplication multiple.
    if (track.dataset.initialized === 'true') return;

    const originalGroup = track.querySelector('.tech-group');

    if (!originalGroup) return;

    // Créer une copie du groupe original.
    const duplicateGroup = originalGroup.cloneNode(true);

    // Masquer la copie aux lecteurs d'écran.
    duplicateGroup.setAttribute('aria-hidden', 'true');

    duplicateGroup.querySelectorAll('img').forEach((img) => {
      img.alt = '';
      img.loading = 'eager';
      img.decoding = 'async';
    });

    // Ajouter la copie à la piste.
    track.appendChild(duplicateGroup);

    // Confirmer l'initialisation.
    track.dataset.initialized = 'true';

  });

}

/**
 * Filtre les concepts de démonstration du portfolio d'accueil.
 */
function initPortfolioFilters() {
  const filters = document.querySelectorAll('[data-portfolio-filter]');
  const cards = document.querySelectorAll('[data-portfolio-category]');
  const loadMoreButton = document.getElementById('portfolio-load-more');
  const portfolioStatus = document.getElementById('portfolio-status');
  const visibleCount = document.getElementById('portfolio-visible-count');

  if (!filters.length || !cards.length) return;

  const applyPortfolioFilter = (selectedCategory) => {
    cards.forEach((card) => {
      const isLoaded = card.dataset.portfolioLoaded !== 'false';
      const matchesCategory = selectedCategory === 'all' || card.dataset.portfolioCategory === selectedCategory;
      card.hidden = !isLoaded || !matchesCategory;
    });

    if (visibleCount) {
      const count = [...cards].filter((card) => !card.hidden).length;
      visibleCount.textContent = String(count).padStart(2, '0');
    }
  };

  filters.forEach((filter) => {
    const countElement = filter.querySelector('.portfolio-filter-count');
    if (!countElement) return;

    const matchingCards = [...cards].filter((card) =>
      filter.dataset.portfolioFilter === 'all' || card.dataset.portfolioCategory === filter.dataset.portfolioFilter
    );
    countElement.textContent = String(matchingCards.length).padStart(2, '0');
  });

  applyPortfolioFilter('all');

  filters.forEach((filter) => {
    filter.addEventListener('click', () => {
      const selectedCategory = filter.dataset.portfolioFilter;

      filters.forEach((button) => {
        const isActive = button === filter;
        button.classList.toggle('active', isActive);
        button.setAttribute('aria-pressed', String(isActive));
      });

      applyPortfolioFilter(selectedCategory);
    });
  });

  if (loadMoreButton) {
    loadMoreButton.addEventListener('click', () => {
      const extraCards = document.querySelectorAll('[data-portfolio-extra][data-portfolio-loaded="false"]');

      if (!extraCards.length) {
        if (portfolioStatus) portfolioStatus.textContent = 'Tous les projets disponibles sont déjà affichés.';
        loadMoreButton.disabled = true;
        return;
      }

      extraCards.forEach((card) => {
        card.dataset.portfolioLoaded = 'true';
      });

      const activeFilter = document.querySelector('[data-portfolio-filter].active');
      applyPortfolioFilter(activeFilter?.dataset.portfolioFilter || 'all');

      if (portfolioStatus) portfolioStatus.textContent = 'Tous les projets disponibles sont affichés.';
      loadMoreButton.disabled = true;
    });
  }
}

/**
 * Ouvre un aperçu détaillé des concepts du portfolio sans quitter la page.
 */
function initPortfolioPreview() {
  const dialog = document.getElementById('portfolio-preview-dialog');
  const previewImage = document.getElementById('portfolio-preview-image');
  const previewCategory = document.getElementById('portfolio-preview-category');
  const previewTitle = document.getElementById('portfolio-preview-title');
  const previewDescription = document.getElementById('portfolio-preview-description');
  const closeButton = document.querySelector('[data-close-project-preview]');

  if (!dialog || !previewImage || !previewCategory || !previewTitle || !previewDescription) return;

  document.querySelectorAll('[data-project-preview]').forEach((button) => {
    button.addEventListener('click', () => {
      const card = button.closest('.portfolio-card');
      const image = card?.querySelector('.portfolio-image-wrap img');
      const category = card?.querySelector('.portfolio-category');
      const title = card?.querySelector('h3');
      const description = card?.querySelector('.portfolio-card-body > p');

      if (!image || !category || !title || !description) return;

      previewImage.src = image.currentSrc || image.src;
      previewImage.alt = image.alt;
      previewCategory.textContent = category.textContent.trim();
      previewTitle.textContent = title.textContent.trim();
      previewDescription.textContent = description.textContent.trim();
      dialog.showModal();
    });
  });

  closeButton?.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
}

/**
 * Initialise le sélecteur segmenté de la section comparaison sur mobile.
 * Sans JavaScript (ou la classe .is-switchable), les deux panneaux restent empilés et visibles.
 */
function initCompareSwitch() {
  const stage = document.querySelector('[data-compare-stage]');
  if (!stage) return;

  const buttons = Array.from(stage.querySelectorAll('[data-compare-target]'));
  const panels = Array.from(stage.querySelectorAll('[data-compare-panel]'));
  if (!buttons.length || !panels.length) return;

  const validTargets = new Set(buttons.map((button) => button.dataset.compareTarget));
  const initialTarget = validTargets.has(stage.dataset.activePanel) ? stage.dataset.activePanel : 'with';

  const setActivePanel = (target, { focus = false } = {}) => {
    if (!validTargets.has(target)) return;

    stage.dataset.activePanel = target;
    buttons.forEach((button) => {
      const isActive = button.dataset.compareTarget === target;
      button.classList.toggle('is-active', isActive);
      button.setAttribute('aria-pressed', String(isActive));
      if (isActive && focus) button.focus();
    });
  };

  setActivePanel(initialTarget);
  stage.classList.add('is-switchable');

  buttons.forEach((button, index) => {
    button.addEventListener('click', () => {
      setActivePanel(button.dataset.compareTarget);
    });

    button.addEventListener('keydown', (event) => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      const direction = event.key === 'ArrowRight' ? 1 : -1;
      const nextIndex = (index + direction + buttons.length) % buttons.length;
      setActivePanel(buttons[nextIndex].dataset.compareTarget, { focus: true });
    });
  });
}

/**
 * Initialisation principale de la page d'accueil.
 */
export function initAccueil() {

  initNavigation();

  updateFooterYear();

  initRevealAnimations();

  initTechCarousel();

  initPortfolioFilters();

  initPortfolioPreview();

  initCompareSwitch();

}

/**
 * Exécution sécurisée lorsque le DOM est disponible.
 */
if (typeof document !== 'undefined') {

  if (document.readyState === 'loading') {

    document.addEventListener('DOMContentLoaded', initAccueil, {
      once: true
    });

  } else {

    initAccueil();

  }

}
