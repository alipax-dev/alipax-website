import {
  BLOG_ARTICLES,
  BLOG_CATEGORIES,
  BLOG_SEO,
  BLOG_UI,
  formatDate,
  getBlogLanguage
} from '../data/blog-articles.js?v=1.0.0';

/**
 * Page Blog ALIPAX : filtres par catégorie, recherche insensible aux accents,
 * compteur de résultats accessible et traductions EN/RN des contenus du blog.
 * Ne touche ni au sélecteur de langue ni au sélecteur de thème (gérés par navigation.js).
 */

const CLEAR_LABELS = {
  fr: 'Effacer la recherche',
  en: 'Clear search',
  rn: 'Siba ibishakishwa'
};

const OG_LOCALES = { fr: 'fr_FR', en: 'en_US', rn: 'rn_BI' };

function normalizeText(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’'`]/g, ' ')
    .toLowerCase()
    .trim();
}

function setMetaContent(selector, content) {
  const element = document.querySelector(selector);
  if (element) element.setAttribute('content', content);
}

function applyCardContent(container, article, ui, lang) {
  const fields = {
    category: article.categoryLabel,
    title: article.title,
    excerpt: article.excerpt,
    authorName: article.authorName,
    dateText: formatDate(article.datePublished, lang),
    readTime: `${article.minutes} ${ui.minRead}`,
    readMore: ui.readMore
  };

  container.querySelectorAll('[data-card-field]').forEach((el) => {
    const field = el.dataset.cardField;
    if (Object.prototype.hasOwnProperty.call(fields, field)) {
      el.textContent = fields[field];
    }
  });

  const image = container.querySelector('[data-card-image]');
  if (image) image.setAttribute('alt', article.imageAlt);

  const avatar = container.querySelector('[data-card-avatar]');
  if (avatar) avatar.setAttribute('alt', article.authorName);
}

function updateBlogSeo(lang, ui) {
  if (lang === 'fr') return;
  const seo = BLOG_SEO[lang] || BLOG_SEO.fr;

  document.title = seo.title;
  setMetaContent('meta[name="description"]', seo.description);
  setMetaContent('meta[property="og:title"]', seo.ogTitle);
  setMetaContent('meta[property="og:description"]', seo.ogDescription);
  setMetaContent('meta[property="og:locale"]', OG_LOCALES[lang] || 'fr_FR');
  setMetaContent('meta[name="twitter:title"]', seo.ogTitle);
  setMetaContent('meta[name="twitter:description"]', seo.ogDescription);

  const jsonLd = document.querySelector('script[data-blog-jsonld]');
  if (!jsonLd) return;
  try {
    const data = JSON.parse(jsonLd.textContent);
    const graph = Array.isArray(data['@graph']) ? data['@graph'] : [];
    const articles = BLOG_ARTICLES[lang] || BLOG_ARTICLES.fr;
    graph.forEach((node) => {
      if (node['@type'] === 'Blog') {
        node.inLanguage = lang;
        node.name = seo.blogName;
        node.description = seo.description;
        if (Array.isArray(node.blogPost)) {
          node.blogPost.forEach((post) => {
            const slugMatch = String(post.url || post.mainEntityOfPage || '').match(/\/blog\/([^"#/?]+)/);
            const slug = slugMatch ? slugMatch[1] : '';
            const article = articles.find((item) => item.slug === slug);
            if (article) {
              post.headline = article.title;
              post.description = article.seoDescription;
              post.articleSection = article.categoryLabel;
            }
          });
        }
      }
      if (node['@type'] === 'BreadcrumbList' && Array.isArray(node.itemListElement)) {
        node.itemListElement.forEach((item) => {
          if (item.position === 1) item.name = ui.breadcrumbHome;
          if (item.position === 2) item.name = ui.breadcrumbBlog;
        });
      }
    });
    jsonLd.textContent = JSON.stringify(data);
  } catch (_error) {
    // Le JSON-LD statique reste valide si une personnalisation échoue.
  }
}

function initBlogPage() {
  const grid = document.querySelector('[data-blog-grid]');
  if (!grid) return;

  const lang = getBlogLanguage();
  const ui = BLOG_UI[lang] || BLOG_UI.fr;
  const articles = BLOG_ARTICLES[lang] || BLOG_ARTICLES.fr;
  const articleMap = Object.fromEntries(articles.map((article) => [article.slug, article]));

  if (lang !== 'fr') {
    document.querySelectorAll('[data-blog-ui]').forEach((el) => {
      const key = el.dataset.blogUi;
      if (Object.prototype.hasOwnProperty.call(ui, key)) el.textContent = ui[key];
    });
  }

  document.querySelectorAll('[data-filter-label]').forEach((el) => {
    const category = BLOG_CATEGORIES[el.dataset.filterLabel];
    if (category) el.textContent = category.label[lang];
  });

  const searchInput = document.querySelector('[data-blog-search]');
  const clearButton = document.querySelector('[data-blog-search-clear]');
  if (searchInput) {
    searchInput.setAttribute('placeholder', ui.searchPlaceholder);
    searchInput.setAttribute('aria-label', ui.searchLabel);
  }
  if (clearButton) clearButton.setAttribute('aria-label', CLEAR_LABELS[lang] || CLEAR_LABELS.fr);

  document.querySelectorAll('[data-article-ref]').forEach((container) => {
    const article = articleMap[container.dataset.articleRef];
    if (article) applyCardContent(container, article, ui, lang);
  });

  updateBlogSeo(lang, ui);

  if (!searchInput) return;

  const filterButtons = Array.from(document.querySelectorAll('[data-blog-filter]'));
  const cards = Array.from(grid.querySelectorAll('[data-blog-card]'));
  const countElement = document.querySelector('[data-blog-count]');
  const emptyState = document.querySelector('[data-blog-empty]');
  const spotlightSection = document.querySelector('[data-spotlight-section]');
  const resetButtons = document.querySelectorAll('[data-blog-reset]');

  let activeFilter = 'all';
  let query = '';

  const searchIndex = new Map(
    articles.map((article) => [
      article.slug,
      normalizeText(
        [article.title, article.excerpt, article.lead, article.categoryLabel, article.tags.join(' ')].join(' ')
      )
    ])
  );

  function renderCount(visibleCount) {
    if (!countElement) return;
    let template = ui.countMany;
    if (visibleCount === 0) template = ui.countZero;
    else if (visibleCount === 1) template = ui.countOne;
    countElement.textContent = template.replace('{n}', String(visibleCount));
  }

  function applyFilters() {
    const tokens = normalizeText(query).split(/\s+/).filter(Boolean);
    let visibleCount = 0;

    cards.forEach((card) => {
      const categoryMatches = activeFilter === 'all' || card.dataset.category === activeFilter;
      const haystack = searchIndex.get(card.dataset.blogCard) || '';
      const queryMatches = tokens.every((token) => haystack.includes(token));
      const isVisible = categoryMatches && queryMatches;
      card.hidden = !isVisible;
      if (isVisible) visibleCount += 1;
    });

    filterButtons.forEach((button) => {
      const isActive = button.dataset.blogFilter === activeFilter;
      button.classList.toggle('is-active', isActive);
      button.setAttribute('aria-pressed', String(isActive));
    });

    renderCount(visibleCount);
    if (emptyState) emptyState.hidden = visibleCount !== 0;
    if (spotlightSection) spotlightSection.hidden = !(activeFilter === 'all' && !query.trim());
    if (clearButton) clearButton.hidden = query.length === 0;
  }

  searchInput.addEventListener('input', () => {
    query = searchInput.value;
    applyFilters();
  });

  if (clearButton) {
    clearButton.addEventListener('click', () => {
      searchInput.value = '';
      query = '';
      applyFilters();
      searchInput.focus();
    });
  }

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      activeFilter = button.dataset.blogFilter || 'all';
      applyFilters();
    });
  });

  resetButtons.forEach((button) => {
    button.addEventListener('click', () => {
      activeFilter = 'all';
      query = '';
      searchInput.value = '';
      applyFilters();
      searchInput.focus();
    });
  });

  applyFilters();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initBlogPage, { once: true });
} else {
  initBlogPage();
}
