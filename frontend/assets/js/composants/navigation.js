import { applyLanguage } from './traductions.js?v=1.0.10';

/**
 * Navigation - Composant Menu Mobile
 * Gère l'ouverture, la fermeture et l'accessibilité du menu de navigation.
 */

const MOBILE_NAV_MEDIA_QUERY = '(max-width: 1120px)';

// Drapeaux officiels (France, Royaume-Uni pour EN, Burundi pour le kirundi / code ISO rn),
// découpés en cercle via viewBox 48x48. Aucun texte ni code pays visible dans le menu.
const LANGUAGE_FLAG_SVGS = {
  fr: '<svg class="language-flag" viewBox="0 0 48 48" width="28" height="28" aria-hidden="true" focusable="false"><clipPath id="langFlagCircleFr"><circle cx="24" cy="24" r="24"/></clipPath><g clip-path="url(#langFlagCircleFr)"><rect width="48" height="48" fill="#002654"/><rect x="16" width="32" height="48" fill="#ffffff"/><rect x="32" width="16" height="48" fill="#CE1126"/></g><circle class="language-flag-rim" cx="24" cy="24" r="23.5" fill="none"/></svg>',
  en: '<svg class="language-flag" viewBox="0 0 48 48" width="28" height="28" aria-hidden="true" focusable="false"><defs><clipPath id="langFlagCircleEn"><circle cx="24" cy="24" r="24"/></clipPath><clipPath id="langFlagBoxEn"><path d="M0 0v30h60V0z"/></clipPath><clipPath id="langFlagDiagEn"><path d="M30 15h30v15zv15H0zH0V0zV0h30z"/></clipPath></defs><g clip-path="url(#langFlagCircleEn)"><g transform="translate(-24 0) scale(1.6)"><g clip-path="url(#langFlagBoxEn)"><path d="M0 0v30h60V0z" fill="#012169"/><path d="m0 0 60 30m0-30L0 30" stroke="#fff" stroke-width="6"/><path d="m0 0 60 30m0-30L0 30" clip-path="url(#langFlagDiagEn)" stroke="#C8102E" stroke-width="4"/><path d="M30 0v30M0 15h60" stroke="#fff" stroke-width="10"/><path d="M30 0v30M0 15h60" stroke="#C8102E" stroke-width="6"/></g></g></g><circle class="language-flag-rim" cx="24" cy="24" r="23.5" fill="none"/></svg>',
  rn: '<svg class="language-flag" viewBox="0 0 48 48" width="28" height="28" aria-hidden="true" focusable="false"><defs><clipPath id="langFlagCircleRn"><circle cx="24" cy="24" r="24"/></clipPath><clipPath id="langFlagBoxRn"><path d="M-50-30H50v60H-50z"/></clipPath></defs><g clip-path="url(#langFlagCircleRn)"><g transform="translate(24 24) scale(0.8)"><path d="M-50-30H50v60H-50z" fill="#c8102e"/><path fill="#43b02a" stroke="#fff" stroke-width="8" clip-path="url(#langFlagBoxRn)" d="M-55-33v66L55-33v66z"/><circle fill="#fff" r="17"/><g fill="#c8102e" stroke="#43b02a" stroke-width="0.36"><path d="m0-12.44 1.051 1.82h2.101L2.102-8.8l1.05 1.82H1.051L0-5.16l-1.051-1.82h-2.101l1.05-1.82-1.05-1.82h2.101z"/><path transform="rotate(120)" d="m0-12.44 1.051 1.82h2.101L2.102-8.8l1.05 1.82H1.051L0-5.16l-1.051-1.82h-2.101l1.05-1.82-1.05-1.82h2.101z"/><path transform="rotate(240)" d="m0-12.44 1.051 1.82h2.101L2.102-8.8l1.05 1.82H1.051L0-5.16l-1.051-1.82h-2.101l1.05-1.82-1.05-1.82h2.101z"/></g></g></g><circle class="language-flag-rim" cx="24" cy="24" r="23.5" fill="none"/></svg>',
};

function getMenuLabels() {
  const language = getCurrentLanguage();
  const labels = {
    fr: { open: 'Ouvrir le menu', close: 'Fermer le menu' },
    en: { open: 'Open menu', close: 'Close menu' },
    rn: { open: 'Fungura menu', close: 'Funga menu' },
  };
  return labels[language] || labels.fr;
}

function prepareMobileMenuToggle(toggle) {
  if (toggle.querySelector('.menu-toggle-icon')) return;
  toggle.innerHTML = '<span class="menu-toggle-icon" aria-hidden="true"><i></i><i></i><i></i></span>';
}

function prepareMobileMenuCta(links) {
  if (links.querySelector('.nav-mobile-cta-item')) return;
  const header = links.closest('header') || document;
  const cta = header.querySelector('.nav-cta');
  if (!cta) return;

  const item = document.createElement('li');
  item.className = 'nav-mobile-cta-item';

  const link = document.createElement('a');
  link.className = 'nav-mobile-cta';
  link.setAttribute('href', cta.getAttribute('href') || '/demarrer-un-projet');

  const label = document.createElement('span');
  label.textContent = cta.textContent.trim();
  link.append(label);
  link.insertAdjacentHTML(
    'beforeend',
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
  );

  item.append(link);
  links.append(item);
}

export function initNavigation() {
  initSmoothWheelScroll();
  initColorTheme();

  const header = document.querySelector('.header');
  const toggle = document.getElementById('menuToggle');
  const links = document.getElementById('navLinks');
  let setMenuOpen = () => {};

  if (header && header.dataset.scrollInit !== 'true') {
    header.dataset.scrollInit = 'true';
    const syncHeader = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 24);
    };

    syncHeader();
    window.addEventListener('scroll', syncHeader, { passive: true });
  }

  if (toggle && links && toggle.dataset.navInit !== 'true') {
    toggle.dataset.navInit = 'true';
    prepareMobileMenuToggle(toggle);
    prepareMobileMenuCta(links);
    links.setAttribute('data-scroll-native', '');

    const mobileNavMedia = window.matchMedia(MOBILE_NAV_MEDIA_QUERY);

    setMenuOpen = (open, { focusToggle = false } = {}) => {
      const isOpen = Boolean(open) && mobileNavMedia.matches;
      links.classList.toggle('open', isOpen);
      header?.classList.toggle('menu-open', isOpen);
      toggle.setAttribute('aria-expanded', String(isOpen));
      const labels = getMenuLabels();
      toggle.setAttribute('aria-label', isOpen ? labels.close : labels.open);

      if (isOpen) {
        document.dispatchEvent(new CustomEvent('alipax:close-language-menu'));
      } else if (focusToggle) {
        toggle.focus();
      }
    };

    const labels = getMenuLabels();
    toggle.setAttribute('aria-label', labels.open);

    // Gestionnaire d'ouverture / fermeture du menu mobile
    toggle.addEventListener('click', () => {
      setMenuOpen(!links.classList.contains('open'));
    });

    // Fermeture automatique du menu après sélection d'un lien (y compris le CTA mobile)
    links.addEventListener('click', (event) => {
      if (event.target.closest('a') && links.classList.contains('open')) {
        setMenuOpen(false);
      }
    });

    // Fermeture au clavier (Échap) et au clic en dehors de l'en-tête
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && links.classList.contains('open')) {
        setMenuOpen(false, { focusToggle: true });
      }
    });

    document.addEventListener('click', (event) => {
      if (!links.classList.contains('open')) return;
      if (header && !header.contains(event.target)) setMenuOpen(false);
    });

    // Réinitialise l'état du menu lors du passage sur grand écran
    const handleViewportChange = (event) => {
      if (!event.matches) setMenuOpen(false);
    };
    if (mobileNavMedia.addEventListener) {
      mobileNavMedia.addEventListener('change', handleViewportChange);
    } else if (mobileNavMedia.addListener) {
      mobileNavMedia.addListener(handleViewportChange);
    }
  }

  initLanguageSwitcher({
    onOpen: () => setMenuOpen(false),
  });
}

function initLanguageSwitcher({ onOpen } = {}) {
  const nav = document.querySelector('.nav, .not-found-header');
  if (!nav || nav.querySelector('[data-language-switcher]')) return;

  const currentLanguage = getCurrentLanguage();
  const currentPath = window.location.pathname.endsWith('/404.html')
    ? '/'
    : getUnlocalizedPath(window.location.pathname);
  const languages = [
    { code: 'fr', label: 'Français', flag: LANGUAGE_FLAG_SVGS.fr, target: `${getLocalizedPath(currentPath, 'fr')}${window.location.search}${window.location.hash}` },
    { code: 'en', label: 'English', flag: LANGUAGE_FLAG_SVGS.en, target: `${getLocalizedPath(currentPath, 'en')}${window.location.search}${window.location.hash}` },
    { code: 'rn', label: 'Ikirundi', flag: LANGUAGE_FLAG_SVGS.rn, target: `${getLocalizedPath(currentPath, 'rn')}${window.location.search}${window.location.hash}` },
  ];
  const switcher = document.createElement('div');
  switcher.className = 'language-switcher';
  switcher.dataset.languageSwitcher = '';
  switcher.innerHTML = `
    <button class="language-toggle" type="button" aria-label="Choisir la langue" aria-haspopup="true" aria-controls="language-menu" aria-expanded="false">
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
        <path d="M5 8L10 13M4 14L10 8L12 5M2 5H14M7 2H8M12.913 17H20.087M12.913 17L11 21M12.913 17L15.7783 11.009C16.0092 10.5263 16.1246 10.2849 16.2826 10.2086C16.4199 10.1423 16.5801 10.1423 16.7174 10.2086C16.8754 10.2849 16.9908 10.5263 17.2217 11.009L20.087 17M20.087 17L22 21" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      <span>${currentLanguage.toUpperCase()}</span>
      <svg class="language-chevron" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false"><path d="m4 6 4 4 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </button>
    <div class="language-menu" id="language-menu" role="group" aria-label="Choisir la langue" hidden>
      ${languages.map(({ code, label, flag, target }) => `
        <a class="language-option${code === currentLanguage ? ' is-current' : ''}" href="${target}" lang="${code}" hreflang="${code}" aria-label="${label}" title="${label}"${code === currentLanguage ? ' aria-current="page"' : ''}>${flag}</a>
      `).join('')}
    </div>
  `;

  const themeToggle = nav.querySelector('[data-theme-toggle]');
  if (themeToggle) nav.insertBefore(switcher, themeToggle);
  else nav.append(switcher);

  const toggle = switcher.querySelector('.language-toggle');
  const menu = switcher.querySelector('.language-menu');
  const setOpen = (open) => {
    if (open && typeof onOpen === 'function') onOpen();
    menu.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    switcher.classList.toggle('is-open', open);
  };

  toggle.addEventListener('click', () => setOpen(menu.hidden));
  switcher.querySelectorAll('.language-option').forEach((option) => {
    option.addEventListener('click', () => setOpen(false));
  });
  switcher.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      setOpen(false);
      toggle.focus();
    }
  });
  document.addEventListener('click', (event) => {
    if (!switcher.contains(event.target)) setOpen(false);
  });
  document.addEventListener('alipax:close-language-menu', () => {
    if (!menu.hidden) setOpen(false);
  });

  applyLanguage(currentLanguage);
  const languageLabels = {
    fr: { choose: 'Choisir la langue', navigation: 'Navigation principale' },
    en: { choose: 'Choose language', navigation: 'Main navigation' },
    rn: { choose: 'Hitamwo ururimi', navigation: 'Ingendamigambi nyamukuru' },
  }[currentLanguage];
  toggle.setAttribute('aria-label', languageLabels.choose);
  menu.setAttribute('aria-label', languageLabels.choose);
  // Chaque langue est nommée dans sa langue native (cohérent avec lang/hreflang),
  // sans être réécrite par le dictionnaire de l'interface courante.
  menu.querySelectorAll('.language-option').forEach((option, index) => {
    option.setAttribute('aria-label', languages[index].label);
    option.setAttribute('title', languages[index].label);
  });
  if (nav.tagName === 'NAV') nav.setAttribute('aria-label', languageLabels.navigation);
  localizeInternalLinks(currentLanguage);
  document.documentElement.lang = currentLanguage;
}

function getCurrentLanguage() {
  const match = window.location.pathname.match(/^\/(fr|en|rn)(?:\/|$)/);
  return match ? match[1] : 'fr';
}

function getUnlocalizedPath(pathname) {
  return pathname.replace(/^\/(?:fr|en|rn)(?=\/|$)/, '') || '/';
}

function getLocalizedPath(pathname, language) {
  const path = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return `/${language}${path === '/' ? '/' : path}`;
}

function localizeInternalLinks(language) {
  document.querySelectorAll('a[href^="/"]').forEach((link) => {
    if (link.closest('[data-language-switcher]')) return;
    const url = new URL(link.href, window.location.origin);
    if (url.origin !== window.location.origin || /^\/(?:assets|admin|api|pages)(?:\/|$)/.test(url.pathname)) return;
    url.pathname = getLocalizedPath(getUnlocalizedPath(url.pathname), language);
    link.href = `${url.pathname}${url.search}${url.hash}`;
  });
}

function initColorTheme() {
  const root = document.documentElement;
  let savedTheme = 'dark';
  try {
    savedTheme = window.localStorage.getItem('alipax-theme') || 'dark';
  } catch {
    // Le thème sombre reste le thème par défaut si le stockage est indisponible.
  }
  root.dataset.theme = savedTheme === 'light' ? 'light' : 'dark';

  const nav = document.querySelector('.nav, .not-found-header');
  if (!nav) return;

  let button = nav.querySelector('[data-theme-toggle]');
  if (!button) {
    button = document.createElement('button');
    button.className = 'theme-toggle';
    button.type = 'button';
    button.dataset.themeToggle = '';
    button.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));
    const cta = nav.querySelector('.nav-cta');
    const wordmark = nav.querySelector('.wordmark');
    if (cta) nav.insertBefore(button, cta.nextSibling);
    else if (wordmark) nav.insertBefore(button, wordmark.nextSibling);
    else nav.append(button);
  }

  const syncButton = () => {
    const isDark = root.dataset.theme !== 'light';
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.content = isDark ? '#17191d' : '#ffffff';
    button.setAttribute('aria-pressed', String(isDark));
    button.setAttribute('aria-label', isDark ? 'Passer en mode clair' : 'Passer en mode sombre');
    button.title = isDark ? 'Passer en mode clair' : 'Passer en mode sombre';
    button.innerHTML = isDark
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.9 13A8.5 8.5 0 0 1 11 3.1 8.5 8.5 0 1 0 20.9 13Z"/></svg>';
  };

  syncButton();
  if (button.dataset.themeInit === 'true') return;
  button.dataset.themeInit = 'true';
  button.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    try {
      window.localStorage.setItem('alipax-theme', root.dataset.theme);
    } catch {
      // Le thème reste actif pour la page courante même sans stockage.
    }
    syncButton();
  });
}

function initSmoothWheelScroll() {
  const root = document.documentElement;
  if (root.dataset.smoothWheelInit === 'true' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }
  root.dataset.smoothWheelInit = 'true';

  let targetY = window.scrollY;
  let currentY = targetY;
  let frame = 0;
  let originalScrollBehavior = '';

  const canScrollInsideTarget = (target, deltaY) => {
    if (!(target instanceof Element)) return false;
    if (target.closest('textarea, select, [contenteditable="true"], [role="dialog"], [data-scroll-native], [data-lenis-prevent]')) {
      return true;
    }

    for (let element = target; element && element !== document.body; element = element.parentElement) {
      const { overflowY } = window.getComputedStyle(element);
      const scrollable = /(auto|scroll|overlay)/.test(overflowY) && element.scrollHeight > element.clientHeight;
      if (scrollable && (deltaY < 0 ? element.scrollTop > 0 : element.scrollTop + element.clientHeight < element.scrollHeight)) {
        return true;
      }
    }
    return false;
  };

  const animate = () => {
    currentY += (targetY - currentY) * 0.075;
    if (Math.abs(targetY - currentY) < 0.6) {
      currentY = targetY;
      window.scrollTo(0, currentY);
      frame = 0;
      root.style.scrollBehavior = originalScrollBehavior;
      return;
    }
    window.scrollTo(0, currentY);
    frame = window.requestAnimationFrame(animate);
  };

  window.addEventListener('wheel', (event) => {
    if (event.ctrlKey || event.metaKey || Math.abs(event.deltaX) > Math.abs(event.deltaY) || canScrollInsideTarget(event.target, event.deltaY)) {
      return;
    }

    const unit = event.deltaMode === WheelEvent.DOM_DELTA_LINE
      ? 16
      : event.deltaMode === WheelEvent.DOM_DELTA_PAGE
        ? window.innerHeight
        : 1;
    const delta = event.deltaY * unit;
    if (!delta) return;

    event.preventDefault();
    const maxY = Math.max(0, root.scrollHeight - window.innerHeight);
    targetY = Math.min(maxY, Math.max(0, (frame ? targetY : window.scrollY) + delta * 0.64));

    if (!frame) {
      currentY = window.scrollY;
      originalScrollBehavior = root.style.scrollBehavior;
      root.style.scrollBehavior = 'auto';
      frame = window.requestAnimationFrame(animate);
    }
  }, { passive: false });
}

// Auto-initialisation sécurisée
if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initNavigation);
  } else {
    initNavigation();
  }
}
