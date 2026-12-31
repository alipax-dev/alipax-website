import { getArticleBySlug, getBlogLanguage } from '../data/blog-articles.js?v=1.0.0';

/**
 * ALIPAX — Avis, témoignages et partenaires (sans backend de publication).
 * Honnêteté stricte : aucun avis n'est publié ni enregistré sur un serveur.
 * Le formulaire prépare un message que l'utilisateur envoie lui-même
 * via WhatsApp (Burundi ou RDC) ou par e-mail, ou copie manuellement.
 */

const DRAFT_KEY = 'alipax-review-draft-v1';
const WA_BI = 'https://wa.me/25766559584';
const WA_RDC = 'https://wa.me/243829465643';
const EMAIL_TO = 'contact@alipax.dev';
const MAX_MESSAGE = 1500;

const REVIEW_UI = {
  fr: {
    sectionKicker: 'Votre retour compte',
    sectionTitle: 'Laisser un avis',
    sectionLead: 'Vous avez travaillé avec ALIPAX ou lu nos articles ? Partagez votre retour directement avec notre équipe.',
    visualAlt: 'Illustration d’un projet e-commerce conçu par ALIPAX',
    visualChip: 'Bujumbura · Uvira',
    visualTitle: 'Votre expérience compte.',
    visualText: 'Chez ALIPAX, chaque projet se construit dans la durée. Un retour honnête — positif ou constructif — nous aide à améliorer nos logiciels et notre accompagnement.',
    point1: 'Échange direct par WhatsApp ou e-mail',
    point2: 'Aucune inscription requise',
    point3: 'Votre avis n’est envoyé qu’avec votre accord',
    foundersCaption: 'Les cofondateurs d’ALIPAX lisent chaque retour reçu.',
    contextArticlePrefix: 'Article concerné : ',
    ratingLabel: 'Votre note',
    ratingUnset: 'Sélectionnez une note',
    starLabels: ['1 étoile sur 5', '2 étoiles sur 5', '3 étoiles sur 5', '4 étoiles sur 5', '5 étoiles sur 5'],
    nameLabel: 'Votre nom',
    namePlaceholder: 'Votre nom ou celui de votre organisation',
    messageLabel: 'Votre avis',
    messagePlaceholder: 'Racontez votre expérience avec ALIPAX ou votre retour sur cet article…',
    messageHint: '20 caractères minimum',
    consentLabel: 'Je confirme que cet avis reflète mon opinion et j’accepte de l’envoyer à l’équipe ALIPAX.',
    submitBtn: 'Préparer mon avis',
    submitNote: 'Rien n’est publié automatiquement : vous choisissez l’envoi par WhatsApp ou e-mail à l’étape suivante.',
    resultBadge: 'Prêt à envoyer',
    resultTitle: 'Votre avis est prêt à être envoyé',
    resultIntro: 'Choisissez le canal de votre choix pour envoyer ce message directement à l’équipe ALIPAX. Aucun message n’a encore été envoyé.',
    whatsappBi: 'WhatsApp Burundi',
    whatsappRdc: 'WhatsApp RDC',
    emailBtn: 'Envoyer par e-mail',
    copyBtn: 'Copier mon avis',
    editBtn: 'Modifier mon avis',
    copied: 'Avis copié dans le presse-papiers.',
    copyManual: 'Copie automatique impossible : le texte complet est sélectionné ci-dessus, copiez-le manuellement (Ctrl+C ou Cmd+C).',
    mailSubject: 'Avis client ALIPAX',
    viewAllTestimonials: 'Voir la page des témoignages',
    testimonialsNote: 'Témoignages recueillis auprès de structures accompagnées par ALIPAX. Vous avez travaillé avec nous ? Partagez votre retour ci-dessous.',
    tHeroKicker: 'Avis & retours d’expérience',
    tHeroTitle: 'Ce que nos partenaires disent d’ALIPAX.',
    tHeroLead: 'La confiance se construit projet après projet. Découvrez les retours de structures accompagnées par ALIPAX et partagez votre propre expérience.',
    leaveReviewBtn: 'Laisser un avis',
    readReviewsBtn: 'Lire les témoignages',
    ctaKicker: 'Parlons de votre projet',
    ctaTitle: 'Une idée de logiciel ou de site web ?',
    ctaText: 'Parlez-nous simplement de votre besoin : notre équipe à Bujumbura et Uvira vous répond franchement sur la faisabilité et les étapes.',
    ctaBtn: 'Nous contacter'
  },
  en: {
    sectionKicker: 'Your feedback matters',
    sectionTitle: 'Leave a review',
    sectionLead: 'Worked with ALIPAX or read our articles? Share your feedback directly with our team.',
    visualAlt: 'Illustration of an e-commerce project designed by ALIPAX',
    visualChip: 'Bujumbura · Uvira',
    visualTitle: 'Your experience matters.',
    visualText: 'At ALIPAX, every project is built for the long term. Honest feedback — positive or constructive — helps us improve our software and our support.',
    point1: 'Direct exchange via WhatsApp or email',
    point2: 'No sign-up required',
    point3: 'Your review is only sent with your consent',
    foundersCaption: 'ALIPAX co-founders read every piece of feedback we receive.',
    contextArticlePrefix: 'Reviewing article: ',
    ratingLabel: 'Your rating',
    ratingUnset: 'Select a rating',
    starLabels: ['1 star out of 5', '2 stars out of 5', '3 stars out of 5', '4 stars out of 5', '5 stars out of 5'],
    nameLabel: 'Your name',
    namePlaceholder: 'Your name or your organization’s name',
    messageLabel: 'Your review',
    messagePlaceholder: 'Tell us about your experience with ALIPAX or share your thoughts on this article…',
    messageHint: 'Minimum 20 characters',
    consentLabel: 'I confirm this review reflects my own opinion and I agree to send it to the ALIPAX team.',
    submitBtn: 'Prepare my review',
    submitNote: 'Nothing is published automatically: you choose WhatsApp or email delivery in the next step.',
    resultBadge: 'Ready to send',
    resultTitle: 'Your review is ready to be sent',
    resultIntro: 'Choose your preferred channel to send this message directly to the ALIPAX team. Nothing has been sent yet.',
    whatsappBi: 'WhatsApp Burundi',
    whatsappRdc: 'WhatsApp DRC',
    emailBtn: 'Send by email',
    copyBtn: 'Copy my review',
    editBtn: 'Edit my review',
    copied: 'Review copied to clipboard.',
    copyManual: 'Automatic copy unavailable: the full text is selected above, please copy it manually (Ctrl+C or Cmd+C).',
    mailSubject: 'ALIPAX client review',
    viewAllTestimonials: 'See the testimonials page',
    testimonialsNote: 'Testimonials collected from organizations supported by ALIPAX. Have you worked with us? Share your feedback below.',
    tHeroKicker: 'Testimonials & feedback',
    tHeroTitle: 'What our partners say about ALIPAX.',
    tHeroLead: 'Trust is built project after project. Discover feedback from organizations supported by ALIPAX and share your own experience.',
    leaveReviewBtn: 'Leave a review',
    readReviewsBtn: 'Read testimonials',
    ctaKicker: 'Let’s talk about your project',
    ctaTitle: 'An idea for software or a website?',
    ctaText: 'Tell us simply what you need: our team in Bujumbura and Uvira will give you an honest answer on feasibility and next steps.',
    ctaBtn: 'Contact us'
  },
  rn: {
    sectionKicker: 'Igitekerezo vyanyu',
    sectionTitle: 'Tanga igitekerezo',
    sectionLead: 'Wakoze umugambi na ALIPAX cyangwa wasomye inyandiko zacu ? Sangiza ikipe yacu igitekerezo vyanyu.',
    visualAlt: 'Igishushanyo c’umushinga wa e-commerce wubatswe na ALIPAX',
    visualChip: 'Bujumbura · Uvira',
    visualTitle: 'Uburambe bwanyu burafise agaciro.',
    visualText: 'I ALIPAX, twubaka imikorere ihamye igihe. Igitekerezo cy’ukuri — niba ari icyishimo canke inama — gidufasha kugwira porogaramu zacu no gutanga ubufasha bwiza.',
    point1: 'Kuvugana buruhukira kuri WhatsApp cyangwa email',
    point2: 'Nta kwiyandikisha bisabwa',
    point3: 'Igitekerezo cyanyu gitumwa gusa wemereye',
    foundersCaption: 'Abashinze ALIPAX basoma igitekerezo cose dufata.',
    contextArticlePrefix: 'Inyandiko : ',
    ratingLabel: 'Imanota yanyu',
    ratingUnset: 'Hitamo imanota',
    starLabels: ['Imanota 1 kuri 5', 'Imanota 2 kuri 5', 'Imanota 3 kuri 5', 'Imanota 4 kuri 5', 'Imanota 5 kuri 5'],
    nameLabel: 'Izina ryanyu',
    namePlaceholder: 'Izina ryanyu canke iryo rw’umuryango wanyu',
    messageLabel: 'Igitekerezo vyanyu',
    messagePlaceholder: 'Sobanura uburambe bwanyu na ALIPAX canke igitekerezo ku nyandiko…',
    messageHint: 'Nibura inyandiko 20',
    consentLabel: 'Ndemeza ko igitekerezo ari ikindi kinjye kandi nemera ko gitumwa kuri ALIPAX.',
    submitBtn: 'Tegura igitekerezo',
    submitNote: 'Nta cyo gitumwa automatikement : inyuma uhitemo gutuma kuri WhatsApp canke kuri email.',
    resultBadge: 'Biteguye gutumwa',
    resultTitle: 'Igitekerezo vyanyu biteguye gutumwa',
    resultIntro: 'Hitamo uburyo bwo gutumwa iyi nyandiko kuri ALIPAX. Nta cyo gitumwye kose.',
    whatsappBi: 'WhatsApp Burundi',
    whatsappRdc: 'WhatsApp RDC',
    emailBtn: 'Tuma kuri email',
    copyBtn: 'Kopa igitekerezo',
    editBtn: 'Hindura igitekerezo',
    copied: 'Igitekerezo cyakopiwe.',
    copyManual: 'Kukopa automatik ntibishoboka : nyandiko yose yatoranijwe hejuru, uyikope ubwawe.',
    mailSubject: 'Igitekerezo cy’umukiriya ALIPAX',
    viewAllTestimonials: 'Reba ibitekerezo vyose',
    testimonialsNote: 'Ibitekerezo vyakomotse ku mirimo ALIPAX yari yihagarikiye. Ushaka kuvugana natwe ? Tanga igitekerezo vyanyu hano munsi.',
    tHeroKicker: 'Ibitekerezo n’uburambe',
    tHeroTitle: 'Ibi abafatanyabikorwa bacu bavuga ku ALIPAX.',
    tHeroLead: 'Icyizere gikomeza gutungwa umugambi nyuma y’umugambi. Soma ibitekerezo vy’abo ALIPAX yihagarikiye kandi uvuge na wanyu.',
    leaveReviewBtn: 'Tanga igitekerezo',
    readReviewsBtn: 'Soma ibitekerezo',
    ctaKicker: 'Duhurire ku mushinga wanyu',
    ctaTitle: 'Idea y’umushinga wa porogaramu canke urubuga ?',
    ctaText: 'Tubwire ibyo ukeneye : ikipe yacu i Bujumbura na Uvira igusubiza vuba kandi mu nyeshi.',
    ctaBtn: 'Twandikire'
  }
};

const PARTNERS_UI = {
  fr: {
    kicker: 'Écosystème ALIPAX',
    title: 'Nos partenaires',
    lead: 'Nos sièges au Burundi et en RDC, ainsi que notre réseau de partenaires à Kindu, Bunia et Dhaka, nous permettent de travailler au plus près des réalités locales.',
    hq1Badge: 'Siège Burundi',
    hq1Detail: 'Bujumbura, Maramvya, quartier Buhomba · Burundi',
    hq2Badge: 'Siège RDC — Sud-Kivu',
    hq2Detail: 'Uvira, quartier Kibondwe, Av. Kabego N°30',
    p1Badge: 'Présence & partenaires',
    p1Detail: 'Kindu · Maniema, RDC',
    p2Badge: 'Présence & partenaires',
    p2Detail: 'Bunia · Ituri, RDC',
    p3Badge: 'Présence & partenaires',
    p3Detail: 'Dhaka · Bangladesh',
    footText: 'Un projet à mener au Burundi, en RDC ou à l’international ? Parlons-en directement avec notre équipe.',
    footContactBtn: 'Devenir partenaire / Nous contacter'
  },
  en: {
    kicker: 'ALIPAX ecosystem',
    title: 'Our partners',
    lead: 'Our offices in Burundi and the DRC, together with our network of partners in Kindu, Bunia and Dhaka, keep us close to local realities.',
    hq1Badge: 'Burundi HQ',
    hq1Detail: 'Bujumbura, Maramvya, Buhomba district · Burundi',
    hq2Badge: 'DRC HQ — South Kivu',
    hq2Detail: 'Uvira, Kibondwe district, Kabego Ave. No. 30',
    p1Badge: 'Presence & partners',
    p1Detail: 'Kindu · Maniema, DRC',
    p2Badge: 'Presence & partners',
    p2Detail: 'Bunia · Ituri, DRC',
    p3Badge: 'Presence & partners',
    p3Detail: 'Dhaka · Bangladesh',
    footText: 'A project to deliver in Burundi, the DRC or internationally? Let’s talk directly with our team.',
    footContactBtn: 'Become a partner / Contact us'
  },
  rn: {
    kicker: 'Ubucuti n’imikorere',
    title: 'Abafatanyabikorwa bacu',
    lead: 'Biro zacu nkuru mu Burundi no mu RDC, hamwe n’abafatanyabikorwa bacu i Kindu, Bunia na Dhaka, bidufasha kugerera abakiriya bacu.',
    hq1Badge: 'Biro nkuru · Burundi',
    hq1Detail: 'Bujumbura, Maramvya, kagari ka Buhomba · Burundi',
    hq2Badge: 'Biro nkuru · RDC Sud-Kivu',
    hq2Detail: 'Uvira, kagari ka Kibondwe, Av. Kabego N°30',
    p1Badge: 'Turi ho & abafatanyabikorwa',
    p1Detail: 'Kindu · Maniema, RDC',
    p2Badge: 'Turi ho & abafatanyabikorwa',
    p2Detail: 'Bunia · Ituri, RDC',
    p3Badge: 'Turi ho & abafatanyabikorwa',
    p3Detail: 'Dhaka · Bangladesh',
    footText: 'Umugambi wo gukora mu Burundi, mu RDC canke mu mahanga ? Twandikire tuvugane.',
    footContactBtn: 'Kuba umufatanyabikorwa / Twandikire'
  }
};

const TESTIMONIALS_I18N = {
  en: [
    {
      text: '“ALIPAX designed a management software perfectly suited to our operations in Bujumbura. Their responsiveness and attentiveness made all the difference.”',
      role: 'General Manager',
      org: 'Distribution company, Bujumbura'
    },
    {
      text: '“Our new web portal is fast, clear and modern. Our members easily find their information and we receive a lot of positive feedback.”',
      role: 'Communications Officer',
      org: 'Non-Governmental Organization'
    },
    {
      text: '“A truly professional team of developers in Burundi. No unrealistic promises: clean code, a respected schedule and quality support.”',
      role: 'Founder & Entrepreneur',
      org: 'FinTech Start-up'
    }
  ],
  rn: [
    {
      text: '« ALIPAX yaduhaye porogaramu yo gucunga imikorere yacu ikwiye ibyo dukenera i Bujumbura. Kubyihuta kwabo no kwitonda vyatwanze ishoti. »',
      role: 'Umuyobozi mukuru',
      org: 'Sosiyete y’ibicuruzwa, Bujumbura'
    },
    {
      text: '« Urubuga rwacu rushya rw’internet rukora vuba, ruramye kandi rurangwa neza. Abanyamuryango bacu barabona amakuru yabo byoroshye kandi dufata ibitekerezo vyinshi vyiza. »',
      role: 'Ushinzwe itangazamakuru',
      org: 'Umuryango wa ONG'
    },
    {
      text: '« Ikipe nyayo y’abakora porogaramu b’inzobere mu Burundi. Nta bisekezo bidashoboka : code nziza, igihe twagenyekiye gikurikizwa no gutanga ubufasha neza. »',
      role: 'Uwashinze umushinga',
      org: 'Start-up ya FinTech'
    }
  ]
};

const REVIEW_SEO = {
  en: {
    title: 'Testimonials & Reviews — ALIPAX in Burundi and DRC',
    description: 'Read feedback from organizations supported by ALIPAX in Bujumbura and Uvira, and leave your own review for our team.',
    ogTitle: 'Testimonials & Reviews — ALIPAX',
    ogDescription: 'Feedback from organizations working with ALIPAX in Burundi and the DRC.'
  },
  rn: {
    title: 'Ibitekerezo — ALIPAX mu Burundi no mu RDC',
    description: 'Soma ibitekerezo vy’abo ALIPAX yari yihagarikiye i Bujumbura na Uvira, kandi tanga nawe igitekerezo vyanyu.',
    ogTitle: 'Ibitekerezo — ALIPAX',
    ogDescription: 'Ibitekerezo vy’abo bakoranye na ALIPAX mu Burundi no mu RDC.'
  }
};

async function copyToClipboard(text) {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (_error) {
      // Repli ci-dessous si l'API moderne est refusée (permissions, contexte non sécurisé).
    }
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-9999px';
    area.style.opacity = '0';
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

function selectPreviewText(preview) {
  if (!preview || typeof window.getSelection !== 'function') return;
  try {
    const range = document.createRange();
    range.selectNodeContents(preview);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
  } catch (_error) {
    // La sélection manuelle reste possible à la souris ou au tactile.
  }
}

function readDraftStore() {
  try {
    const raw = window.localStorage.getItem(DRAFT_KEY);
    if (!raw) return { nom: '', note: 0, consentement: false, contexts: {} };
    const parsed = JSON.parse(raw);
    return {
      nom: typeof parsed?.nom === 'string' ? parsed.nom : '',
      note: Number.isInteger(parsed?.note) && parsed.note >= 1 && parsed.note <= 5 ? parsed.note : 0,
      consentement: parsed?.consentement === true,
      contexts: parsed?.contexts && typeof parsed.contexts === 'object' ? parsed.contexts : {}
    };
  } catch (_error) {
    return { nom: '', note: 0, consentement: false, contexts: {} };
  }
}

function writeDraftStore(store) {
  try {
    window.localStorage.setItem(DRAFT_KEY, JSON.stringify(store));
  } catch (_error) {
    // Le brouillon est facultatif : aucune erreur ne doit bloquer l'utilisateur.
  }
}

function setMetaContent(selector, content) {
  const element = document.querySelector(selector);
  if (element) element.setAttribute('content', content);
}

function getContextTitle(section, lang) {
  if (!section) return '';
  const slug = section.dataset.reviewContextSlug || '';
  if (slug) {
    const article = getArticleBySlug(slug, lang);
    if (article) return article.title;
  }
  return section.dataset.reviewContext || '';
}

function applyReviewTranslations(lang, ui) {
  const section = document.querySelector('[data-review-section]');
  const pill = section?.querySelector('[data-review-context-pill]');
  if (pill) {
    const contextTitle = getContextTitle(section, lang);
    pill.textContent = contextTitle ? `${ui.contextArticlePrefix}${contextTitle}` : '';
  }

  if (lang === 'fr') return;

  document.querySelectorAll('[data-review-ui]').forEach((el) => {
    const key = el.dataset.reviewUi;
    if (Object.prototype.hasOwnProperty.call(ui, key)) el.textContent = ui[key];
  });

  const partnersUi = PARTNERS_UI[lang] || PARTNERS_UI.fr;
  document.querySelectorAll('[data-partners-ui]').forEach((el) => {
    const key = el.dataset.partnersUi;
    if (Object.prototype.hasOwnProperty.call(partnersUi, key)) el.textContent = partnersUi[key];
  });

  document.querySelectorAll('[data-review-placeholder]').forEach((el) => {
    const key = el.dataset.reviewPlaceholder;
    if (Object.prototype.hasOwnProperty.call(ui, key)) el.setAttribute('placeholder', ui[key]);
  });

  document.querySelectorAll('[data-review-alt]').forEach((el) => {
    const key = el.dataset.reviewAlt;
    if (Object.prototype.hasOwnProperty.call(ui, key)) el.setAttribute('alt', ui[key]);
  });

  const testimonials = TESTIMONIALS_I18N[lang];
  if (testimonials) {
    document.querySelectorAll('[data-testimonial-index]').forEach((card) => {
      const item = testimonials[Number(card.dataset.testimonialIndex)];
      if (!item) return;
      const textEl = card.querySelector('[data-t-field="text"]');
      const roleEl = card.querySelector('[data-t-field="role"]');
      const orgEl = card.querySelector('[data-t-field="org"]');
      if (textEl) textEl.textContent = item.text;
      if (roleEl) roleEl.textContent = item.role;
      if (orgEl) orgEl.textContent = item.org;
    });
  }

  if (document.querySelector('[data-testimonials-page]')) {
    const seo = REVIEW_SEO[lang];
    if (seo) {
      document.title = seo.title;
      setMetaContent('meta[name="description"]', seo.description);
      setMetaContent('meta[property="og:title"]', seo.ogTitle);
      setMetaContent('meta[property="og:description"]', seo.ogDescription);
      setMetaContent('meta[name="twitter:title"]', seo.ogTitle);
      setMetaContent('meta[name="twitter:description"]', seo.ogDescription);
      setMetaContent('meta[property="og:locale"]', lang === 'en' ? 'en_US' : 'rn_BI');

      const jsonLd = document.querySelector('script[data-testimonials-jsonld]');
      if (jsonLd) {
        try {
          const data = JSON.parse(jsonLd.textContent);
          const graph = Array.isArray(data['@graph']) ? data['@graph'] : [];
          graph.forEach((node) => {
            if (node['@type'] === 'CollectionPage') {
              node.inLanguage = lang;
              node.name = seo.ogTitle;
              node.description = seo.description;
            }
            if (node['@type'] === 'BreadcrumbList' && Array.isArray(node.itemListElement)) {
              node.itemListElement.forEach((item) => {
                if (item.position === 1) item.name = lang === 'en' ? 'Home' : 'Ahabanza';
                if (item.position === 2) item.name = lang === 'en' ? 'Testimonials' : 'Ibitekerezo';
              });
            }
          });
          jsonLd.textContent = JSON.stringify(data);
        } catch (_error) {
          // Le JSON-LD statique FR demeure valide.
        }
      }
    }
  }
}

function initReviewWidget(lang, ui) {
  const form = document.querySelector('[data-review-form]');
  if (!form || form.dataset.reviewInit === 'true') return;
  form.dataset.reviewInit = 'true';

  const section = form.closest('[data-review-section]') || document;
  const contextKey = section.dataset.reviewContextSlug
    || section.dataset.reviewContextKey
    || 'general';
  const contextTitle = getContextTitle(section, lang);

  const starsWrap = form.querySelector('[data-rating-stars]');
  const starLabels = Array.from(form.querySelectorAll('.be-star-label')).sort((a, b) => {
    const va = Number(a.querySelector('input[type="radio"]')?.value || 0);
    const vb = Number(b.querySelector('input[type="radio"]')?.value || 0);
    return va - vb;
  });
  const radios = starLabels
    .map((label) => label.querySelector('input[type="radio"]'))
    .filter(Boolean);
  const ratingText = form.querySelector('[data-rating-text]');
  const nameInput = form.querySelector('#avis-nom');
  const hpInput = form.querySelector('#avis-entreprise');
  const messageInput = form.querySelector('#avis-message');
  const consentInput = form.querySelector('#avis-consentement');
  const charCount = form.querySelector('[data-char-count]');

  const resultPanel = section.querySelector('[data-review-result]');
  const preview = resultPanel?.querySelector('[data-review-preview]');
  const waBiLink = resultPanel?.querySelector('[data-send-wa-bi]');
  const waRdcLink = resultPanel?.querySelector('[data-send-wa-rdc]');
  const emailLink = resultPanel?.querySelector('[data-send-email]');
  const copyBtn = resultPanel?.querySelector('[data-review-copy]');
  const editBtn = resultPanel?.querySelector('[data-review-edit]');
  const feedback = resultPanel?.querySelector('[data-review-feedback]');

  let currentText = '';

  const selectedNote = () => {
    const checked = radios.find((radio) => radio.checked);
    return checked ? Number(checked.value) : 0;
  };

  const paintStars = (count) => {
    starLabels.forEach((label, index) => {
      label.classList.toggle('is-lit', index < count);
    });
  };

  const refreshRatingUI = () => {
    const note = selectedNote();
    paintStars(note);
    if (ratingText) ratingText.textContent = note > 0 ? `${note}/5` : ui.ratingUnset;
    starLabels.forEach((label, index) => {
      const sr = label.querySelector('span.be-sr-only');
      if (sr && ui.starLabels[index]) sr.textContent = ui.starLabels[index];
    });
  };

  const refreshCounter = () => {
    if (charCount && messageInput) {
      charCount.textContent = `${messageInput.value.length} / ${MAX_MESSAGE}`;
    }
  };

  const saveDraft = () => {
    const previous = readDraftStore();
    const contexts = { ...previous.contexts };
    if (messageInput) contexts[contextKey] = messageInput.value.slice(0, MAX_MESSAGE);
    writeDraftStore({
      nom: nameInput ? nameInput.value.slice(0, 80) : '',
      note: selectedNote(),
      consentement: Boolean(consentInput?.checked),
      contexts
    });
  };

  // Restauration du brouillon (jamais le honeypot).
  const draft = readDraftStore();
  if (nameInput && !nameInput.value && draft.nom) nameInput.value = draft.nom;
  if (draft.note) {
    const matching = radios.find((radio) => Number(radio.value) === draft.note);
    if (matching) matching.checked = true;
  }
  if (consentInput) consentInput.checked = Boolean(draft.consentement);
  if (messageInput && typeof draft.contexts[contextKey] === 'string') {
    messageInput.value = draft.contexts[contextKey].slice(0, MAX_MESSAGE);
  }
  refreshRatingUI();
  refreshCounter();

  radios.forEach((radio) => {
    radio.addEventListener('change', () => {
      refreshRatingUI();
      saveDraft();
    });
  });

  starLabels.forEach((label, index) => {
    label.addEventListener('mouseenter', () => paintStars(index + 1));
  });
  if (starsWrap) {
    starsWrap.addEventListener('mouseleave', () => paintStars(selectedNote()));
  }

  if (messageInput) {
    messageInput.addEventListener('input', () => {
      refreshCounter();
      saveDraft();
    });
  }
  if (nameInput) nameInput.addEventListener('input', saveDraft);
  if (consentInput) consentInput.addEventListener('change', saveDraft);

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    // Honeypot anti-spam : abandon silencieux, aucun faux panneau de succès.
    if (hpInput && hpInput.value.trim() !== '') return;

    if (typeof form.checkValidity === 'function' && !form.checkValidity()) {
      if (typeof form.reportValidity === 'function') form.reportValidity();
      return;
    }

    const note = selectedNote();
    const nom = (nameInput?.value || '').trim();
    const message = (messageInput?.value || '').trim();
    if (!note || nom.length < 2 || message.length < 20 || !consentInput?.checked) {
      if (typeof form.reportValidity === 'function') form.reportValidity();
      return;
    }

    saveDraft();

    const lines = [
      'Avis ALIPAX',
      contextTitle ? `Article : ${contextTitle}` : null,
      `Nom : ${nom}`,
      `Note : ${note}/5 ${'★'.repeat(note)}${'☆'.repeat(5 - note)}`,
      '',
      'Message :',
      message
    ].filter((line) => line !== null);

    currentText = lines.join('\n');
    if (preview) preview.textContent = currentText;
    if (waBiLink) waBiLink.href = `${WA_BI}?text=${encodeURIComponent(currentText)}`;
    if (waRdcLink) waRdcLink.href = `${WA_RDC}?text=${encodeURIComponent(currentText)}`;
    if (emailLink) {
      emailLink.href = `mailto:${EMAIL_TO}?subject=${encodeURIComponent(ui.mailSubject)}&body=${encodeURIComponent(currentText)}`;
    }

    form.hidden = true;
    if (resultPanel) {
      resultPanel.hidden = false;
      resultPanel.focus();
    }
  });

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const text = currentText || preview?.textContent || '';
      const ok = await copyToClipboard(text);
      if (feedback) feedback.textContent = ok ? ui.copied : ui.copyManual;
      if (!ok) {
        selectPreviewText(preview);
        if (preview && typeof preview.focus === 'function') preview.focus();
      }
    });
  }

  if (editBtn) {
    editBtn.addEventListener('click', () => {
      if (resultPanel) resultPanel.hidden = true;
      form.hidden = false;
      if (feedback) feedback.textContent = '';
      if (nameInput) nameInput.focus();
    });
  }
}

function init() {
  const lang = getBlogLanguage();
  const ui = REVIEW_UI[lang] || REVIEW_UI.fr;
  applyReviewTranslations(lang, ui);
  initReviewWidget(lang, ui);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init, { once: true });
} else {
  init();
}
