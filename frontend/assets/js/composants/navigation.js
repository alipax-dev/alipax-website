import { applyLanguage } from './traductions.js?v=1.0.9';

/**
 * Navigation - Composant Menu Mobile
 * Gère l'ouverture, la fermeture et l'accessibilité du menu de navigation.
 */

export function initNavigation() {
  initSmoothWheelScroll();
  initColorTheme();
  initLanguageSwitcher();

  const header = document.querySelector('.header');
  const toggle = document.getElementById('menuToggle');
  const links = document.getElementById('navLinks');

  if (header && header.dataset.scrollInit !== 'true') {
    header.dataset.scrollInit = 'true';
    const syncHeader = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 24);
    };

    syncHeader();
    window.addEventListener('scroll', syncHeader, { passive: true });
  }

  if (!toggle || !links || toggle.dataset.navInit === 'true') {
    return;
  }
  toggle.dataset.navInit = 'true';

  // Gestionnaire d'ouverture / fermeture du menu mobile
  toggle.addEventListener('click', () => {
    const isOpen = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Fermer le menu' : 'Ouvrir le menu');
  });

  // Fermeture automatique du menu après sélection d'un lien
  const linkElements = links.querySelectorAll('a');
  linkElements.forEach((link) => {
    link.addEventListener('click', () => {
      if (links.classList.contains('open')) {
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Ouvrir le menu');
      }
    });
  });
}

function initLanguageSwitcher() {
  const nav = document.querySelector('.nav, .not-found-header');
  if (!nav || nav.querySelector('[data-language-switcher]')) return;

  const currentLanguage = getCurrentLanguage();
  const currentPath = window.location.pathname.endsWith('/404.html')
    ? '/'
    : getUnlocalizedPath(window.location.pathname);
  const languages = [
    { code: 'fr', label: 'Français', target: `${getLocalizedPath(currentPath, 'fr')}${window.location.search}${window.location.hash}` },
    { code: 'en', label: 'English', target: `${getLocalizedPath(currentPath, 'en')}${window.location.search}${window.location.hash}` },
    { code: 'rn', label: 'Ikirundi', target: `${getLocalizedPath(currentPath, 'rn')}${window.location.search}${window.location.hash}` },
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
    <div class="language-menu" id="language-menu" hidden>
      <span class="language-menu-label">Langue</span>
      ${languages.map(({ code, label, target }) => `
        <a class="language-option${code === currentLanguage ? ' is-current' : ''}" href="${target}" lang="${code}"${code === currentLanguage ? ' aria-current="page"' : ''}>
          <span>${label}</span><span class="language-code">${code.toUpperCase()}</span>
        </a>
      `).join('')}
    </div>
  `;

  const themeToggle = nav.querySelector('[data-theme-toggle]');
  if (themeToggle) nav.insertBefore(switcher, themeToggle);
  else nav.append(switcher);

  const toggle = switcher.querySelector('.language-toggle');
  const menu = switcher.querySelector('.language-menu');
  const setOpen = (open) => {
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

  applyLanguage(currentLanguage);
  const languageLabels = {
    fr: { choose: 'Choisir la langue', navigation: 'Navigation principale' },
    en: { choose: 'Choose language', navigation: 'Main navigation' },
    rn: { choose: 'Hitamwo ururimi', navigation: 'Ingendamigambi nyamukuru' },
  }[currentLanguage];
  toggle.setAttribute('aria-label', languageLabels.choose);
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
