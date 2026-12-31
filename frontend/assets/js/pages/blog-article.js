import {
  BLOG_UI,
  SITE_ORIGIN,
  formatDate,
  getArticleBySlug,
  getBlogLanguage,
  getRelatedArticles,
  localizedPath
} from '../data/blog-articles.js?v=1.0.0';

/**
 * Page article ALIPAX :
 * - laisse le HTML statique FR intact (idéal SEO et sans JS) ;
 * - en EN / RN, reconstruit le contenu, le sommaire et les métadonnées traduits
 *   via des nœuds DOM textContent (jamais d'innerHTML avec du contenu variable) ;
 * - gère le partage (copie du lien avec retour honnête, partage natif, LinkedIn, X).
 */

const ARIA_LABELS = {
  fr: { breadcrumb: 'Fil d’Ariane', toc: 'Sommaire de l’article' },
  en: { breadcrumb: 'Breadcrumb', toc: 'Table of contents' },
  rn: { breadcrumb: 'Inzira y’inyandiko', toc: 'Ingingo z’inyandiko' }
};

const OG_LOCALES = { fr: 'fr_FR', en: 'en_US', rn: 'rn_BI' };

function setMetaContent(selector, content) {
  const element = document.querySelector(selector);
  if (element) element.setAttribute('content', content);
}

function buildCodeBlock(block) {
  const figure = document.createElement('figure');
  figure.className = 'be-code-figure';
  if (block.label) {
    const caption = document.createElement('figcaption');
    caption.className = 'be-code-label';
    caption.textContent = block.label;
    figure.appendChild(caption);
  }
  const pre = document.createElement('pre');
  const code = document.createElement('code');
  code.textContent = block.code || '';
  pre.appendChild(code);
  figure.appendChild(pre);
  return figure;
}

function renderBlocks(container, blocks) {
  container.replaceChildren();
  blocks.forEach((block) => {
    if (block.type === 'p') {
      const p = document.createElement('p');
      p.textContent = block.text || '';
      container.appendChild(p);
    } else if (block.type === 'h2') {
      const h2 = document.createElement('h2');
      h2.id = block.id;
      h2.textContent = block.text || '';
      container.appendChild(h2);
    } else if (block.type === 'ul') {
      const ul = document.createElement('ul');
      (block.items || []).forEach((item) => {
        const li = document.createElement('li');
        li.textContent = item;
        ul.appendChild(li);
      });
      container.appendChild(ul);
    } else if (block.type === 'code') {
      container.appendChild(buildCodeBlock(block));
    } else if (block.type === 'callout') {
      const aside = document.createElement('aside');
      aside.className = 'be-callout';
      if (block.title) {
        const title = document.createElement('p');
        title.className = 'be-callout-title';
        title.textContent = block.title;
        aside.appendChild(title);
      }
      const p = document.createElement('p');
      p.textContent = block.text || '';
      aside.appendChild(p);
      container.appendChild(aside);
    }
  });
}

function renderToc(listElement, headings) {
  if (!listElement) return;
  listElement.replaceChildren();
  headings.forEach((heading) => {
    const li = document.createElement('li');
    const link = document.createElement('a');
    link.href = `#${heading.id}`;
    link.textContent = heading.text;
    li.appendChild(link);
    listElement.appendChild(li);
  });
}

function fillRelatedCard(container, article) {
  if (!container || !article) return;
  const fields = {
    category: article.categoryLabel,
    title: article.title,
    dateText: formatDate(article.datePublished, getBlogLanguage()),
    readTime: `${article.minutes} ${(BLOG_UI[getBlogLanguage()] || BLOG_UI.fr).minRead}`,
    readMore: (BLOG_UI[getBlogLanguage()] || BLOG_UI.fr).readMore
  };
  container.querySelectorAll('[data-card-field]').forEach((el) => {
    const field = el.dataset.cardField;
    if (Object.prototype.hasOwnProperty.call(fields, field)) el.textContent = fields[field];
  });
  const link = container.querySelector('[data-card-link]');
  if (link) link.setAttribute('href', localizedPath(article.path, getBlogLanguage()));
  const image = container.querySelector('[data-card-image]');
  if (image) image.setAttribute('alt', article.imageAlt);
  const avatar = container.querySelector('[data-card-avatar]');
  if (avatar) avatar.setAttribute('alt', article.authorName);
}

async function copyToClipboard(text) {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (_error) {
      // Bascule vers l'ancienne méthode si le presse-papiers moderne refuse.
    }
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-9999px';
    document.body.appendChild(area);
    area.select();
    area.setSelectionRange(0, area.value.length);
    const ok = document.execCommand('copy');
    area.remove();
    return ok === true;
  } catch (_error) {
    return false;
  }
}

function initShare(article, ui, lang) {
  const shareBar = document.querySelector('[data-share-bar]');
  if (!shareBar) return;

  const shareUrl = `${SITE_ORIGIN}${localizedPath(article.path, lang)}`;
  const linkedin = shareBar.querySelector('[data-share-linkedin]');
  const xLink = shareBar.querySelector('[data-share-x]');
  const nativeBtn = shareBar.querySelector('[data-share-native]');
  const copyBtn = shareBar.querySelector('[data-share-copy]');
  const feedback = shareBar.querySelector('[data-share-feedback]');
  const fallbackInput = shareBar.querySelector('[data-share-fallback]');

  if (linkedin) {
    linkedin.href = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`;
  }
  if (xLink) {
    xLink.href = `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(article.title)}`;
  }

  let feedbackTimer = null;
  const showFeedback = (message, isSuccess) => {
    if (!feedback) return;
    feedback.textContent = message;
    feedback.style.color = isSuccess ? '' : 'var(--be-muted)';
    if (feedbackTimer) window.clearTimeout(feedbackTimer);
    feedbackTimer = window.setTimeout(() => {
      feedback.textContent = '';
    }, 6000);
  };

  if (nativeBtn) {
    if (typeof navigator.share === 'function') {
      nativeBtn.hidden = false;
      nativeBtn.textContent = ui.shareNative;
      nativeBtn.addEventListener('click', () => {
        navigator
          .share({ title: article.title, text: article.excerpt, url: shareUrl })
          .catch(() => {
            // L'utilisateur peut fermer la feuille de partage : aucun message d'erreur forcé.
          });
      });
    } else {
      nativeBtn.hidden = true;
    }
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const copied = await copyToClipboard(shareUrl);
      if (copied) {
        if (fallbackInput) fallbackInput.hidden = true;
        showFeedback(ui.linkCopied, true);
      } else {
        if (fallbackInput) {
          fallbackInput.value = shareUrl;
          fallbackInput.hidden = false;
          fallbackInput.focus();
          fallbackInput.select();
        }
        showFeedback(ui.copyFailed, false);
      }
    });
  }
}

function initScrollSpy() {
  if (!('IntersectionObserver' in window)) return;
  const links = Array.from(document.querySelectorAll('.be-toc-list a[href^="#"]'));
  if (!links.length) return;

  const map = new Map();
  links.forEach((link) => {
    const id = decodeURIComponent(link.getAttribute('href').slice(1));
    const heading = document.getElementById(id);
    if (heading) map.set(heading, link);
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const link = map.get(entry.target);
        if (!link) return;
        if (entry.isIntersecting) {
          links.forEach((item) => item.classList.remove('is-current'));
          link.classList.add('is-current');
        }
      });
    },
    { rootMargin: '-90px 0px -68% 0px', threshold: 0 }
  );

  map.forEach((_link, heading) => observer.observe(heading));
}

function updateArticleJsonLd(article, ui, lang) {
  const script = document.querySelector('script[data-article-jsonld]');
  if (!script) return;
  try {
    const data = JSON.parse(script.textContent);
    const graph = Array.isArray(data['@graph']) ? data['@graph'] : [];
    const localizedUrl = `${SITE_ORIGIN}${localizedPath(article.path, lang)}`;

    graph.forEach((node) => {
      if (node['@type'] === 'BlogPosting') {
        node['@id'] = `${localizedUrl}#article`;
        node.headline = article.title;
        node.description = article.seoDescription;
        node.inLanguage = lang;
        node.articleSection = article.categoryLabel;
        node.keywords = article.tags.join(', ');
        node.url = localizedUrl;
        if (node.mainEntityOfPage && typeof node.mainEntityOfPage === 'object') {
          node.mainEntityOfPage['@id'] = localizedUrl;
        }
        if (node.author && typeof node.author === 'object') {
          node.author.jobTitle = article.authorRole;
        }
        if (Array.isArray(node.image) && node.image[0] && typeof node.image[0] === 'object') {
          node.image[0].caption = article.imageAlt;
        }
      }
      if (node['@type'] === 'BreadcrumbList' && Array.isArray(node.itemListElement)) {
        node.itemListElement.forEach((item) => {
          if (item.position === 1) item.name = ui.breadcrumbHome;
          if (item.position === 2) item.name = ui.breadcrumbBlog;
          if (item.position === 3) {
            item.name = article.title;
            item.item = localizedUrl;
          }
        });
      }
    });

    script.textContent = JSON.stringify(data);
  } catch (_error) {
    // Conserve le JSON-LD statique initial en cas d'anomalie.
  }
}

function initArticlePage() {
  const main = document.querySelector('main[data-article-slug]');
  if (!main) return;

  const lang = getBlogLanguage();
  const slug = main.dataset.articleSlug;
  const article = getArticleBySlug(slug, lang);
  if (!article) return;

  const ui = BLOG_UI[lang] || BLOG_UI.fr;
  const aria = ARIA_LABELS[lang] || ARIA_LABELS.fr;

  if (lang !== 'fr') {
    document.querySelectorAll('[data-blog-ui]').forEach((el) => {
      const key = el.dataset.blogUi;
      if (Object.prototype.hasOwnProperty.call(ui, key)) el.textContent = ui[key];
    });
  }

  const breadcrumbNav = document.querySelector('[data-breadcrumb]');
  if (breadcrumbNav) breadcrumbNav.setAttribute('aria-label', aria.breadcrumb);
  const tocNav = document.querySelector('[data-toc]');
  if (tocNav) tocNav.setAttribute('aria-label', aria.toc);

  if (lang !== 'fr') {
    const breadcrumbCurrent = document.querySelector('[data-breadcrumb-current]');
    if (breadcrumbCurrent) breadcrumbCurrent.textContent = article.title;

    const categoryEl = document.querySelector('[data-article-category]');
    if (categoryEl) categoryEl.textContent = article.categoryLabel;

    const titleEl = document.querySelector('[data-article-title]');
    if (titleEl) titleEl.textContent = article.title;

    const leadEl = document.querySelector('[data-article-lead]');
    if (leadEl) leadEl.textContent = article.lead;

    const roleEl = document.querySelector('[data-author-role]');
    if (roleEl) roleEl.textContent = article.authorRole;

    const publishedTime = document.querySelector('[data-published-time]');
    if (publishedTime) {
      publishedTime.setAttribute('datetime', article.datePublished);
      publishedTime.textContent = `${ui.publishedLabel} ${formatDate(article.datePublished, lang)}`;
    }

    const modifiedTime = document.querySelector('[data-modified-time]');
    if (modifiedTime) {
      modifiedTime.setAttribute('datetime', article.dateModified);
      modifiedTime.textContent = `${ui.updatedLabel} ${formatDate(article.dateModified, lang)}`;
    }

    const readTimeEl = document.querySelector('[data-reading-time]');
    if (readTimeEl) readTimeEl.textContent = `${article.minutes} ${ui.minRead}`;

    document.querySelectorAll('[data-author-avatar]').forEach((img) => {
      img.setAttribute('src', article.authorPhoto);
      img.setAttribute('alt', article.authorPhotoAlt);
    });

    const heroImage = document.querySelector('[data-article-hero-image]');
    if (heroImage) heroImage.setAttribute('alt', article.imageAlt);

    const prose = document.querySelector('[data-article-prose]');
    if (prose) renderBlocks(prose, article.blocks);

    const headings = article.blocks.filter((block) => block.type === 'h2');
    renderToc(document.querySelector('[data-toc-list]'), headings);

    const tagsContainer = document.querySelector('[data-article-tags]');
    if (tagsContainer) {
      tagsContainer.replaceChildren();
      article.tags.forEach((tag) => {
        const span = document.createElement('span');
        span.className = 'be-tag';
        span.textContent = tag;
        tagsContainer.appendChild(span);
      });
    }

    const authorBio = document.querySelector('[data-author-bio]');
    if (authorBio) authorBio.textContent = article.authorBio;
    const authorBoxRole = document.querySelector('[data-author-box-role]');
    if (authorBoxRole) authorBoxRole.textContent = article.authorRole;
    const authorBoxName = document.querySelector('[data-author-box-name]');
    if (authorBoxName) authorBoxName.textContent = article.authorName;

    const related = getRelatedArticles(article, lang, 3);
    document.querySelectorAll('[data-related-slot]').forEach((slot) => {
      const index = Number(slot.dataset.relatedSlot);
      fillRelatedCard(slot, related[index]);
    });

    document.title = article.seoTitle;
    setMetaContent('meta[name="description"]', article.seoDescription);
    setMetaContent('meta[name="keywords"]', article.tags.join(', '));
    setMetaContent('meta[property="og:title"]', article.seoTitle);
    setMetaContent('meta[property="og:description"]', article.seoDescription);
    setMetaContent('meta[property="og:image:alt"]', article.imageAlt);
    setMetaContent('meta[property="og:locale"]', OG_LOCALES[lang] || 'fr_FR');
    setMetaContent('meta[property="article:section"]', article.categoryLabel);
    setMetaContent('meta[name="twitter:title"]', article.seoTitle);
    setMetaContent('meta[name="twitter:description"]', article.seoDescription);

    document.querySelectorAll('meta[property="article:tag"]').forEach((meta, index) => {
      if (article.tags[index]) meta.setAttribute('content', article.tags[index]);
    });

    updateArticleJsonLd(article, ui, lang);
  }

  initShare(article, ui, lang);
  initScrollSpy();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initArticlePage, { once: true });
} else {
  initArticlePage();
}
