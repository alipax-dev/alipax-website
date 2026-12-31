import FR_ARTICLES from './blog-articles-fr.js?v=1.0.0';
import EN_ARTICLES from './blog-articles-en.js?v=1.0.0';
import RN_ARTICLES from './blog-articles-rn.js?v=1.0.0';

/**
 * Métadonnées éditoriales du blog ALIPAX (ordre chronologique décroissant).
 * Toutes les images sont des visuels locaux existants du site.
 */
export const SITE_ORIGIN = 'https://alipax.dev';
export const BLOG_LANGUAGES = ['fr', 'en', 'rn'];

export const ARTICLE_ORDER = [
  'comment-structurer-base-de-donnees-perenne',
  'paiement-mobile-ecommerce-burundi-rdc',
  'seo-local-bujumbura-uvira-pme',
  'securite-application-web-bonnes-pratiques',
  'application-web-ou-mobile-choisir',
  'optimiser-vitesse-site-web-core-web-vitals'
];

export const ARTICLE_SLUGS = [...ARTICLE_ORDER];

export const BLOG_CATEGORIES = {
  all: {
    label: { fr: 'Tous les articles', en: 'All articles', rn: 'Inyandiko zose' }
  },
  web: {
    label: { fr: 'Développement Web', en: 'Web Development', rn: 'Iteramo ry’urubuga' }
  },
  data: {
    label: { fr: 'Bases de données', en: 'Databases', rn: 'Ububiko bw’amakuru' }
  },
  ecommerce: {
    label: { fr: 'E-commerce & Paiement', en: 'E-commerce & Payment', rn: 'E-commerce no kwishura' }
  },
  seo: {
    label: { fr: 'SEO & Visibilité', en: 'SEO & Visibility', rn: 'SEO n’ubumenyekane' }
  },
  security: {
    label: { fr: 'Sécurité & Protection', en: 'Security & Protection', rn: 'Umutekano' }
  }
};

export const BLOG_AUTHORS = {
  pacifique: {
    name: 'Pacifique Ruganyira',
    photo: '/assets/images/equipe/pacifique-studio.webp',
    url: `${SITE_ORIGIN}/equipe`,
    path: '/equipe',
    sameAs: [
      'https://github.com/ruganyirapacific-ui',
      'https://www.linkedin.com/in/pacifique-ruganyira-468b64383/'
    ],
    role: {
      fr: 'Cofondateur · Développeur fullstack',
      en: 'Co-founder · Fullstack developer',
      rn: 'Umushinganteye · Developpeur fullstack'
    },
    photoAlt: {
      fr: 'Portrait de Pacifique Ruganyira, cofondateur et développeur fullstack chez ALIPAX',
      en: 'Portrait of Pacifique Ruganyira, co-founder and fullstack developer at ALIPAX',
      rn: 'Ifoto ya Pacifique Ruganyira, umushinganteye wa ALIPAX'
    },
    bio: {
      fr: 'Cofondateur et développeur fullstack chez ALIPAX à Bujumbura. Il conçoit des applications web et des architectures de données adaptées aux besoins réels des entreprises au Burundi et en RDC.',
      en: 'Co-founder and fullstack developer at ALIPAX in Bujumbura. He builds web applications and data architectures tailored to the real needs of businesses in Burundi and the DRC.',
      rn: 'Umushinganteye kandi developpeur fullstack wa ALIPAX i Bujumbura. Akora porogaramu za web n’ububiko bw’amakuru bikwiye ibyo bigo na sosiyete mu Burundi no mu RDC bikenera.'
    }
  },
  alidi: {
    name: 'Alidi Hassani',
    photo: '/assets/images/equipe/alidi-studio.webp',
    url: `${SITE_ORIGIN}/equipe`,
    path: '/equipe',
    sameAs: [
      'https://github.com/alidi-hassani',
      'https://x.com/alidihassani'
    ],
    role: {
      fr: 'Cofondateur · Développeur fullstack · Bug hunter',
      en: 'Co-founder · Fullstack developer · Bug hunter',
      rn: 'Umushinganteye · Developpeur fullstack · Bug hunter'
    },
    photoAlt: {
      fr: "Portrait d'Alidi Hassani, cofondateur, développeur fullstack et bug hunter chez ALIPAX",
      en: 'Portrait of Alidi Hassani, co-founder, fullstack developer and bug hunter at ALIPAX',
      rn: 'Ifoto ya Alidi Hassani, umushinganteye wa ALIPAX'
    },
    bio: {
      fr: 'Cofondateur d’ALIPAX, développeur fullstack et bug hunter. Il travaille sur les applications métier, la sécurité applicative et la fiabilité des plateformes web au Burundi et en RDC.',
      en: 'Co-founder of ALIPAX, fullstack developer and bug hunter. He works on business applications, application security and the reliability of web platforms in Burundi and the DRC.',
      rn: 'Umushinganteye wa ALIPAX, developpeur fullstack kandi bug hunter. Akora porogaramu z’ibigo, umutekano wa porogaramu no kuzigama neza kw’urubuga rw’ikoranabuhanga mu Burundi no mu RDC.'
    }
  }
};

export const ARTICLE_META = {
  'comment-structurer-base-de-donnees-perenne': {
    category: 'data',
    authorId: 'pacifique',
    image: '/assets/images/portfolio/demo-finance.webp',
    datePublished: '2026-12-30',
    dateModified: '2026-12-31',
    minutes: 6,
    featured: true
  },
  'paiement-mobile-ecommerce-burundi-rdc': {
    category: 'ecommerce',
    authorId: 'alidi',
    image: '/assets/images/portfolio/demo-boutique.webp',
    datePublished: '2026-12-22',
    dateModified: '2026-12-22',
    minutes: 7,
    featured: false
  },
  'seo-local-bujumbura-uvira-pme': {
    category: 'seo',
    authorId: 'pacifique',
    image: '/assets/images/portfolio/demo-retail.webp',
    datePublished: '2026-12-15',
    dateModified: '2026-12-15',
    minutes: 6,
    featured: false
  },
  'securite-application-web-bonnes-pratiques': {
    category: 'security',
    authorId: 'alidi',
    image: '/assets/images/portfolio/demo-clinic.webp',
    datePublished: '2026-12-08',
    dateModified: '2026-12-08',
    minutes: 8,
    featured: false
  },
  'application-web-ou-mobile-choisir': {
    category: 'web',
    authorId: 'pacifique',
    image: '/assets/images/portfolio/demo-mobile.webp',
    datePublished: '2026-12-01',
    dateModified: '2026-12-01',
    minutes: 5,
    featured: false
  },
  'optimiser-vitesse-site-web-core-web-vitals': {
    category: 'web',
    authorId: 'alidi',
    image: '/assets/images/portfolio/demo-finance.webp',
    datePublished: '2026-11-24',
    dateModified: '2026-11-24',
    minutes: 6,
    featured: false
  }
};

export const BLOG_UI = {
  fr: {
    heroBadge: 'Ingénierie logicielle · Burundi & RDC',
    heroTitle: 'Le blog de l’ingénierie logicielle au Burundi et en RDC.',
    heroLead: 'Guides pratiques, retours de terrain et décisions d’architecture expliqués par nos développeurs à Bujumbura et Uvira pour les entreprises du Burundi, de la RDC et d’ailleurs.',
    heroTopicsLabel: 'Thèmes explorés',
    featuredKicker: 'Article à la une',
    latestTitle: 'Tous les articles',
    latestSubtitle: 'Guides pratiques, retours d’expérience et décisions techniques expliquées pas à pas.',
    searchLabel: 'Rechercher un article',
    searchPlaceholder: 'Rechercher (SQL, mobile money, SEO…)',
    filterGroupLabel: 'Filtrer par thème',
    readMore: 'Lire l’article',
    minRead: 'min de lecture',
    publishedLabel: 'Publié le',
    updatedLabel: 'Mis à jour le',
    countZero: 'Aucun article',
    countOne: '{n} article',
    countMany: '{n} articles',
    emptyTitle: 'Aucun article ne correspond',
    emptyText: 'Essayez un autre mot-clé ou réinitialisez les filtres pour afficher tous nos articles.',
    resetFilters: 'Réinitialiser les filtres',
    exploreTitle: 'Explorer aussi',
    exploreText: 'Découvrez nos services, nos technologies et nos réalisations au Burundi et en RDC.',
    breadcrumbHome: 'Accueil',
    breadcrumbBlog: 'Blog',
    tocTitle: 'Sommaire',
    shareLabel: 'Partager cet article',
    shareNative: 'Partager',
    copyLink: 'Copier le lien',
    linkCopied: 'Lien copié !',
    copyFailed: 'Copie automatique impossible : sélectionnez le lien ci-dessous.',
    aboutAuthor: 'À propos de l’auteur',
    teamLink: 'Découvrir l’équipe ALIPAX',
    relatedTitle: 'À lire aussi',
    sidebarCtaKicker: 'Votre projet',
    sidebarCtaTitle: 'Un site web ou un logiciel à construire ?',
    sidebarCtaText: 'Notre équipe à Bujumbura et Uvira conçoit des solutions adaptées à votre réalité.',
    sidebarCtaButton: 'Démarrer un projet',
    sidebarReviewLink: 'Laisser un avis',
    exploreServices: 'Nos services',
    exploreTech: 'Nos technologies',
    explorePortfolio: 'Notre portfolio',
    exploreProjects: 'Réalisations',
    exploreCta: 'Démarrer un projet'
  },
  en: {
    heroBadge: 'Software engineering · Burundi & DRC',
    heroTitle: 'Software engineering blog in Burundi and the DRC.',
    heroLead: 'Practical guides, field lessons and architecture decisions explained by our developers in Bujumbura and Uvira for businesses in Burundi, the DRC and beyond.',
    heroTopicsLabel: 'Topics we cover',
    featuredKicker: 'Featured article',
    latestTitle: 'All articles',
    latestSubtitle: 'Practical guides, field experience and technical decisions explained step by step.',
    searchLabel: 'Search articles',
    searchPlaceholder: 'Search (SQL, mobile money, SEO…)',
    filterGroupLabel: 'Filter by topic',
    readMore: 'Read article',
    minRead: 'min read',
    publishedLabel: 'Published on',
    updatedLabel: 'Updated on',
    countZero: 'No articles',
    countOne: '{n} article',
    countMany: '{n} articles',
    emptyTitle: 'No matching articles',
    emptyText: 'Try another keyword or reset the filters to see all our articles.',
    resetFilters: 'Reset filters',
    exploreTitle: 'Explore more',
    exploreText: 'Discover our services, technologies and projects in Burundi and the DRC.',
    breadcrumbHome: 'Home',
    breadcrumbBlog: 'Blog',
    tocTitle: 'Table of contents',
    shareLabel: 'Share this article',
    shareNative: 'Share',
    copyLink: 'Copy link',
    linkCopied: 'Link copied!',
    copyFailed: 'Automatic copy unavailable: select the link below.',
    aboutAuthor: 'About the author',
    teamLink: 'Meet the ALIPAX team',
    relatedTitle: 'Keep reading',
    sidebarCtaKicker: 'Your project',
    sidebarCtaTitle: 'A website or custom software to build?',
    sidebarCtaText: 'Our team in Bujumbura and Uvira builds solutions tailored to your reality.',
    sidebarCtaButton: 'Start a project',
    sidebarReviewLink: 'Leave a review',
    exploreServices: 'Our services',
    exploreTech: 'Our technologies',
    explorePortfolio: 'Our portfolio',
    exploreProjects: 'Our projects',
    exploreCta: 'Start a project'
  },
  rn: {
    heroBadge: 'Ikoranabuhanga · Burundi na RDC',
    heroTitle: 'Blog y’ubuhanga bw’ikoranabuhanga mu Burundi no mu RDC.',
    heroLead: 'Amabwiriza y’ikoranabuhanga, uburambe n’inama z’iterambere zisobanurwa n’abakora porogaramu bacu i Bujumbura na Uvira.',
    heroTopicsLabel: 'Ivyomugambi',
    featuredKicker: 'Inyandiko ihitamwo',
    latestTitle: 'Inyandiko zose',
    latestSubtitle: 'Amabwiriza, uburambe n’ibisubizo by’ikoranabuhanga bisobanutse ku buryo bworoshye.',
    searchLabel: 'Shakisha inyandiko',
    searchPlaceholder: 'Shakisha (SQL, mobile money, SEO…)',
    filterGroupLabel: 'Hitamo icyiciro',
    readMore: 'Soma inyandiko',
    minRead: 'iminota yo gusoma',
    publishedLabel: 'Yashyizweho ku',
    updatedLabel: 'Yavuguruwe ku',
    countZero: 'Nta nyandiko',
    countOne: 'Inyandiko {n}',
    countMany: 'Inyandiko {n}',
    emptyTitle: 'Nta nyandiko ihuye',
    emptyText: 'Gerageza ijambo rindi cyangwa usubire inyandiko zose zacu.',
    resetFilters: 'Subiraho utuzamo',
    exploreTitle: 'Reba kandi',
    exploreText: 'Menya serivisi zacu, ikoranabuhanga n’imirimo yacu mu Burundi no mu RDC.',
    breadcrumbHome: 'Ahabanza',
    breadcrumbBlog: 'Blog',
    tocTitle: 'Ingingo',
    shareLabel: 'Sangiza iyi nyandiko',
    shareNative: 'Sangiza',
    copyLink: 'Kopa aderesi',
    linkCopied: 'Aderesi yakopiwe !',
    copyFailed: 'Kukopa automatik ntibishoboka : hitamo aderesi hano.',
    aboutAuthor: 'Ku mwanditsi',
    teamLink: 'Menya ikipe ya ALIPAX',
    relatedTitle: 'Soma kandi',
    sidebarCtaKicker: 'Umushinga wanyu',
    sidebarCtaTitle: 'Urubuga cyangwa logiciel ushaka gukora ?',
    sidebarCtaText: 'Ikipe yacu i Bujumbura na Uvira ikora ibisubizo bikwiye ibyo ukeneye.',
    sidebarCtaButton: 'Tangira umushinga',
    sidebarReviewLink: 'Tanga igitekerezo',
    exploreServices: 'Serivisi zacu',
    exploreTech: 'Ikoranabuhanga dufasha',
    explorePortfolio: 'Imirimo yacu',
    exploreProjects: 'Imirimo yakoze',
    exploreCta: 'Tangira umushinga'
  }
};

export const BLOG_SEO = {
  fr: {
    title: 'Blog Tech & Développement Web au Burundi et en RDC | ALIPAX',
    blogName: 'Blog Tech & Développement Web — ALIPAX',
    description: 'Guides pratiques et conseils d’ingénierie logicielle par ALIPAX à Bujumbura et Uvira : développement web, bases de données, paiement mobile, SEO local et sécurité.',
    ogTitle: 'Blog Tech & Développement Web au Burundi et en RDC | ALIPAX',
    ogDescription: 'Conseils techniques, retours d’expérience et tendances numériques au Burundi et en RDC par ALIPAX.'
  },
  en: {
    title: 'Tech & Web Development Blog in Burundi and DRC | ALIPAX',
    blogName: 'ALIPAX Tech & Web Development Blog',
    description: 'Practical guides and software engineering insights by ALIPAX in Bujumbura and Uvira: web development, databases, mobile payments, local SEO and security.',
    ogTitle: 'ALIPAX Tech Blog — Web, Software & SEO in Burundi and DRC',
    ogDescription: 'Practical articles on web development, databases, mobile payments, SEO and security by our engineering team.'
  },
  rn: {
    title: 'Blog y’Ikoranabuhanga no Gukora Urubuga mu Burundi no mu RDC | ALIPAX',
    blogName: 'Blog y’Ikoranabuhanga ya ALIPAX',
    description: 'Amabwiriza y’ikoranabuhanga n’ubumenyi bwa ALIPAX i Bujumbura na Uvira : gukora urubuga, ububiko bw’amakuru, kwishura kuri telefoni, SEO n’umutekano.',
    ogTitle: 'Blog ya ALIPAX — Web, Logiciels na SEO mu Burundi no mu RDC',
    ogDescription: 'Inyandiko z’ikoranabuhanga, ububiko bw’amakuru, kwishura, SEO n’umutekano zanditswe n’ikipe ya ALIPAX.'
  }
};

const LOCALES = { fr: FR_ARTICLES, en: EN_ARTICLES, rn: RN_ARTICLES };

function buildArticles(lang) {
  return ARTICLE_ORDER.map((slug) => {
    const meta = ARTICLE_META[slug];
    const author = BLOG_AUTHORS[meta.authorId];
    const locale = LOCALES[lang][slug];
    return {
      slug,
      ...meta,
      categoryLabel: BLOG_CATEGORIES[meta.category].label[lang],
      authorId: meta.authorId,
      authorName: author.name,
      authorRole: author.role[lang],
      authorBio: author.bio[lang],
      authorPhoto: author.photo,
      authorPhotoAlt: author.photoAlt[lang],
      authorPath: author.path,
      authorUrl: author.url,
      authorSameAs: author.sameAs,
      path: `/blog/${slug}`,
      url: `${SITE_ORIGIN}/blog/${slug}`,
      ...locale
    };
  });
}

export const BLOG_ARTICLES = {
  fr: buildArticles('fr'),
  en: buildArticles('en'),
  rn: buildArticles('rn')
};

export function getArticleBySlug(slug, lang = getBlogLanguage()) {
  const safeLang = BLOG_LANGUAGES.includes(lang) ? lang : 'fr';
  return BLOG_ARTICLES[safeLang].find((article) => article.slug === slug) || null;
}

export function getRelatedArticles(article, lang = getBlogLanguage(), limit = 3) {
  const all = BLOG_ARTICLES[BLOG_LANGUAGES.includes(lang) ? lang : 'fr'];
  const others = all.filter((item) => item.slug !== article.slug);
  const sameCategory = others.filter((item) => item.category === article.category);
  const rest = others.filter((item) => item.category !== article.category);
  return [...sameCategory, ...rest].slice(0, limit);
}

export function getBlogLanguage() {
  if (typeof window === 'undefined') return 'fr';
  const match = window.location.pathname.match(/^\/(en|rn)(?=\/|$)/);
  if (match) return match[1];
  return 'fr';
}

/**
 * Produit un chemin interne préfixé exactement comme localizeInternalLinks()
 * de navigation.js (/fr/..., /en/..., /rn/...), en conservant query et hash.
 */
export function localizedPath(path, lang = getBlogLanguage()) {
  const safeLang = BLOG_LANGUAGES.includes(lang) ? lang : 'fr';
  if (typeof path !== 'string' || !path.startsWith('/')) return path;
  const match = path.match(/^([^?#]*)([?#].*)?$/);
  const rawPath = match ? match[1] : path;
  const suffix = match && match[2] ? match[2] : '';
  if (/^\/(?:assets|admin|api|pages)(?:\/|$)/.test(rawPath)) return path;
  const base = rawPath.replace(/^\/(?:fr|en|rn)(?=\/|$)/, '') || '/';
  return `/${safeLang}${base === '/' ? '/' : base}${suffix}`;
}

export function formatDate(isoDate, lang = 'fr') {
  const date = new Date(`${isoDate}T00:00:00Z`);
  const locale = lang === 'en' ? 'en-GB' : 'fr-BI';
  return new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC'
  }).format(date);
}
