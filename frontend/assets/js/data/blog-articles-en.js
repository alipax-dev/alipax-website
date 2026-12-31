/**
 * ALIPAX blog editorial content — English.
 * Mirrors the French source structure, slugs and heading anchors.
 */
export default {
  'comment-structurer-base-de-donnees-perenne': {
    title: 'How to structure a lasting, reliable database for your business',
    seoTitle: 'How to structure a lasting database (PostgreSQL) | ALIPAX',
    seoDescription: 'Modeling, normalization, indexes and transactional integrity: practical PostgreSQL best practices for reliable, scalable business databases by ALIPAX.',
    excerpt: 'Keys, constraints, indexes and transactions: the concrete foundations that keep your data reliable as your business grows.',
    lead: 'A fast, reliable application starts long before the user interface: it starts in its database schema. Here are the modeling rules we apply to business projects in Bujumbura and Uvira.',
    imageAlt: 'Web application concept for viewing financial accounts and transactions — ALIPAX data architecture illustration',
    tags: ['PostgreSQL', 'Database', 'Architecture', 'SQL'],
    blocks: [
      { type: 'p', text: 'In business software, a miscounted stock unit, a duplicate payment or an accidentally deleted row is not a minor display bug: it is lost money and lost customer trust. Your database is the last line of defense against these problems. That is why we design it from day one as a core part of the system, not as a casual collection of tables.' },
      { type: 'h2', id: 'normaliser-avant-optimiser', text: '1. Normalize before optimizing' },
      { type: 'p', text: 'The golden rule of relational modeling is to avoid duplicating information. Keeping customers, products, orders and order lines in separate tables prevents the same address or price from being stored in ten different places. When a value changes, it is updated in one place only: that is the essence of Third Normal Form (3NF).' },
      { type: 'p', text: 'There are sensible exceptions — for example, storing the unit price at the time of purchase on the order line so historical invoices never change when a catalog price changes. But denormalization must be an explicit, documented decision, never an oversight during design.' },
      { type: 'h2', id: 'contraintes-et-types', text: '2. Protect integrity with types and constraints' },
      { type: 'p', text: 'Never rely solely on browser-side validation: forms can be bypassed and APIs called directly. The database itself must reject inconsistent data using PostgreSQL’s built-in safeguards:' },
      { type: 'ul', items: [
        'NOT NULL and UNIQUE on fields that truly require them (customer identifier, unique order reference).',
        'FOREIGN KEY constraints so an order line always points to an existing order and an existing product.',
        'CHECK constraints to forbid negative stock or zero amounts (for example CHECK (amount > 0)).',
        'Exact NUMERIC / DECIMAL types for monetary values — never FLOAT, which introduces binary rounding errors.',
        'TIMESTAMPTZ timestamps with time zone to trace operations unambiguously between Bujumbura, Uvira and international partners.'
      ] },
      { type: 'h2', id: 'index-avec-mesure', text: '3. Index deliberately, not blindly' },
      { type: 'p', text: 'Indexes speed up reads but slow down every insert and update while consuming disk space. Instead of indexing every column out of habit, start from the queries your application actually runs: looking up a customer by phone number, listing orders for a date range, filtering unpaid invoices.' },
      { type: 'code', label: 'SQL — Analyze a slow query', code: "EXPLAIN ANALYZE\nSELECT id, reference, total\nFROM commandes\nWHERE client_id = 42\n  AND statut = 'validee'\nORDER BY created_at DESC\nLIMIT 20;" },
      { type: 'p', text: 'EXPLAIN ANALYZE shows the real execution plan and the time spent at each step. It is your best ally before adding a composite index that matches your filters and sort order.' },
      { type: 'h2', id: 'transactions-acid', text: '4. Use transactions for critical operations' },
      { type: 'p', text: 'Whenever a business action touches multiple rows — debiting one account and crediting another, reducing stock and recording a sale — those writes must form a single atomic transaction. Either everything succeeds or nothing changes: PostgreSQL’s ACID guarantees prevent half-finished operations when a network connection drops or application code throws an error.' },
      { type: 'p', text: 'For payments and external confirmations, add an idempotency key (such as a unique transaction reference enforced by a UNIQUE constraint). If the network drops and the request is retried, the database refuses the duplicate instead of crediting twice.' },
      { type: 'h2', id: 'migrations-et-sauvegardes', text: '5. Version migrations and test backups' },
      { type: 'p', text: 'Schemas evolve as requirements grow: new columns, new tables, new indexes. Every change should go through a versioned, reviewed, reversible SQL migration applied consistently across development, staging and production. Avoid ad-hoc manual edits directly on production servers, which are a classic source of environment drift.' },
      { type: 'p', text: 'Finally, a backup is only valuable if its restore has been tested. Schedule regular automated backups, store them on separate infrastructure from your primary server, and run restore drills on an isolated database.' },
      { type: 'callout', title: 'Key takeaway', text: 'A lasting database rests on four pillars: an explicit normalized schema, strict integrity constraints, indexes driven by real queries, and atomic transactions for every sensitive operation.' }
    ]
  },

  'paiement-mobile-ecommerce-burundi-rdc': {
    title: 'E-commerce and mobile payments in Burundi and DRC: building a store people trust',
    seoTitle: 'E-commerce & mobile payments in Burundi & DRC | ALIPAX',
    seoDescription: 'Build an online store suited to Burundi and South Kivu: mobile-first UX, server-verified mobile money payments, customer trust and clear delivery.',
    excerpt: 'Mobile money, unstable connections, customer trust: how to design an online checkout that genuinely works in Bujumbura and Uvira.',
    lead: 'Launching an online store in Bujumbura, Uvira or the Great Lakes region is not about copying a European template. Mobile payment habits and connectivity constraints demand very specific UX and architecture choices.',
    imageAlt: 'E-commerce website concept for a fashion and handicraft store in East Africa',
    tags: ['E-commerce', 'Mobile money', 'Customer experience', 'Burundi'],
    blocks: [
      { type: 'p', text: 'Consumers and shop owners across the region use smartphones as their primary screen. Yet many online stores fail at the final step: confusing carts, hidden delivery fees, unconfirmed payments, or lost orders caused by a dropped connection. Building durable e-commerce means designing for these local realities first.' },
      { type: 'h2', id: 'mobile-dabord-simple', text: '1. Design mobile-first, lightweight and fast' },
      { type: 'p', text: 'A product page must load quickly even on an unstable mobile connection: modern compressed images (WebP), dimensions reserved ahead of time to prevent layout jumps, concise copy and large tap targets that are easy to press with a thumb.' },
      { type: 'p', text: 'Limit the number of steps before purchase. Every extra screen drives away part of your audience. A clear three-step checkout — cart, delivery details, payment method — with an always-visible summary converts far better than an endless form.' },
      { type: 'h2', id: 'mobile-money-verifie-serveur', text: '2. Verify every payment server-side, never in the browser' },
      { type: 'p', text: 'This is the most critical security point. A customer landing on a "thank you" page or showing a screenshot never proves that a payment succeeded. Confirmation must rely exclusively on server-side verification through the official mechanisms of the payment provider you use.' },
      { type: 'ul', items: [
        'Authenticate payment webhooks according to the provider’s official signature verification mechanism.',
        'Query the provider’s status API whenever a notification is missing, timed out or doubtful.',
        'Prevent double crediting with a unique transaction identifier and idempotent processing.',
        'Keep a timestamped audit trail of every status change (pending, confirmed, failed, refunded).',
        'Never expose a secret or private API key in browser-side JavaScript.'
      ] },
      { type: 'h2', id: 'prix-transport-confiance', text: '3. Be transparent about prices, delivery and timing' },
      { type: 'p', text: 'Transparency is a decisive commercial lever. Clearly display the currency used (BIF/FBu, USD or CDF depending on the target market), delivery fees before final confirmation, service areas — for instance Bujumbura Mairie, surrounding communes or Uvira — and estimated delivery windows.' },
      { type: 'p', text: 'Also offer a direct, visible contact channel (WhatsApp, phone call) for order follow-up. In our region, being able to message or call a real person builds far more trust than an anonymous form.' },
      { type: 'h2', id: 'gerer-pics-et-ruptures', text: '4. Keep stock accurate and handle errors honestly' },
      { type: 'p', text: 'Nothing damages a store’s reputation like selling out-of-stock items or charging a customer twice after a double tap on the "Pay" button. Technically, the submit button should lock while a request is in flight, stock must be checked or reserved transactionally, and failures must show honest messages telling the customer exactly what to do next.' },
      { type: 'h2', id: 'accompagner-dans-la-duree', text: '5. Prepare what comes next: billing, stock and customer care' },
      { type: 'p', text: 'An online store does not live in isolation: it must connect with your daily operations (inventory tracking, order exports, invoicing adapted to your local obligations). We favor modular architectures that can evolve step by step — a solid storefront first, then a management dashboard or dedicated mobile app once your volume justifies it.' },
      { type: 'callout', title: 'Key takeaway', text: 'Successful e-commerce in Burundi and DRC combines lightweight mobile pages, clear local-currency pricing, strict server-side payment verification and an always-reachable human contact.' }
    ]
  },

  'seo-local-bujumbura-uvira-pme': {
    title: 'Local SEO in Bujumbura and Uvira: how to get your business found on Google',
    seoTitle: 'Local SEO in Bujumbura & Uvira: SME guide | ALIPAX',
    seoDescription: 'Improve Google visibility for your business in Bujumbura, Uvira and South Kivu: Google Business Profile, local keywords, mobile speed and structured data.',
    excerpt: 'Business listings, mobile searches, consistent contact details: practical steps to get discovered locally.',
    lead: 'When a customer searches "web developer Bujumbura", "clinic Uvira" or "food delivery Buhomba", local buying starts on a phone. Here is how to prepare your online presence for those searches.',
    imageAlt: 'Point-of-sale and inventory software concept for retail and distribution',
    tags: ['Local SEO', 'Google', 'Visibility', 'SME'],
    blocks: [
      { type: 'p', text: 'Ranking on Google is not about magic tricks or buying fake backlinks. Search engines aim to surface the most helpful, credible and relevant answer to what a user typed. For a business in Burundi or South Kivu, that requires consistency across your website, your business listings and the real quality of your content.' },
      { type: 'h2', id: 'fiche-google-business-profile', text: '1. Optimize your Google Business Profile listing' },
      { type: 'p', text: 'Your Google Business Profile is often a customer’s very first contact with you — before they even visit your website. It displays your Maps location, opening hours, phone numbers and photos. Make sure it is claimed, complete and accurate, clearly stating your neighborhood and commune (for example Maramvya in Bujumbura, or Kibondwe in Uvira).' },
      { type: 'ul', items: [
        'The exact same business name, address and phone number on Google, your website and your social profiles.',
        'An accurate primary category describing your real trade, plus a few specific services.',
        'Real opening hours, updated for public holidays.',
        'Authentic photos of your team, premises or work — never stolen stock photos.'
      ] },
      { type: 'h2', id: 'pages-locales-utiles', text: '2. Publish pages that answer real local questions' },
      { type: 'p', text: 'A single generic homepage cannot rank for every service you offer. Create dedicated, focused pages for your flagship services, explaining clearly what you do, for whom, in which areas (Bujumbura, Uvira, South Kivu, Burundi, DRC...) and how to reach you.' },
      { type: 'p', text: 'Write in your customers’ vocabulary rather than internal jargon. Publishing practical articles that answer real questions — like we do on this blog — attracts qualified visitors and demonstrates your expertise before the first call.' },
      { type: 'h2', id: 'vitesse-et-mobile-seo', text: '3. Care about mobile speed and user experience' },
      { type: 'p', text: 'A website that takes fifteen seconds to load on a 3G phone loses most of its visitors and is penalized in mobile search. Compress images, keep scripts lean, and make sure text stays readable without pinch-zooming on a 360-pixel-wide screen.' },
      { type: 'p', text: 'On the technical side, pay attention to invisible but essential elements: a unique descriptive title tag (around 50–60 characters), a meta description that earns the click, clean canonical URLs, an up-to-date sitemap.xml and a properly configured robots.txt.' },
      { type: 'h2', id: 'donnees-structurees-confiance', text: '4. Use honest structured data' },
      { type: 'p', text: 'Structured data (JSON-LD following schema.org) helps Google understand who you are: business name, addresses, phone numbers, hours and service area. For blog articles, BlogPosting markup identifies the author, publication date and primary image.' },
      { type: 'p', text: 'Golden rule: never declare in structured data what is not visible on the real page. Fake reviews, invented ratings or fictitious addresses ultimately damage credibility and risk penalties from Google.' },
      { type: 'h2', id: 'mesurer-et-persister', text: '5. Measure results and stay consistent' },
      { type: 'p', text: 'Organic search is a medium-term investment: solid gains usually appear after several weeks of steady publishing and trust signals. Regularly review which search queries bring visitors through analytics tools, then improve pages that show promise instead of multiplying thin, empty pages.' },
      { type: 'callout', title: 'Key takeaway', text: 'Lasting local SEO comes down to three simple demands: accurate, consistent information everywhere, a fast mobile-friendly site, and useful content answering real questions from customers in Bujumbura, Uvira and beyond.' }
    ]
  },

  'securite-application-web-bonnes-pratiques': {
    title: 'Web application security: 7 habits to protect your business and your customers',
    seoTitle: 'Web app security: 7 essential practices | ALIPAX',
    seoDescription: 'SQL injection, access control, exposed secrets, HTTPS: 7 concrete practices to secure business web applications, by a full-stack developer and bug hunter.',
    excerpt: 'SQL injection, unauthorized access, secrets in source code: the non-negotiable protections to put in place from line one.',
    lead: 'Security vulnerabilities do not only target multinational corporations. A small business tool, client portal or online store is scanned from the day it goes live. Here are the habits we apply as developers and vulnerability researchers (bug hunters).',
    imageAlt: 'Business application interface concept for a healthcare facility or organization',
    tags: ['Cybersecurity', 'Bug hunting', 'Best practices', 'Backend'],
    blocks: [
      { type: 'p', text: 'Security is not something you bolt on at the end with an SSL certificate. It is built layer by layer: in the database, in the API, in server configuration and in daily engineering habits. Here are seven concrete checks for any professional web application.' },
      { type: 'h2', id: 'requetes-parametrees', text: '1. Always use parameterized SQL queries' },
      { type: 'p', text: 'SQL injection happens when an attacker submits malicious SQL instructions through a form field or URL parameter. If your code concatenates raw user input into a query string, an attacker can read, modify or delete your tables.' },
      { type: 'p', text: 'The defense is simple and non-negotiable: always separate query structure from parameters using prepared statements provided by database drivers (placeholders $1, $2 or ? depending on your stack). Never build SQL by concatenating strings typed by users.' },
      { type: 'h2', id: 'controle-acces-serveur', text: '2. Enforce authorization on the server for every request' },
      { type: 'p', text: 'Hiding an "Admin" button in the interface does not protect the underlying route. Anyone can call an API endpoint directly with a tool like curl. Every sensitive endpoint must verify two things on the server: is the user authenticated, and are they actually authorized to access this specific resource — not another customer’s record by changing a number in the URL?' },
      { type: 'h2', id: 'secrets-hors-frontend', text: '3. Keep all secrets out of client-side code' },
      { type: 'p', text: 'Private payment keys, database passwords, secret API tokens: none of these belong in JavaScript shipped to the browser or in a public Git repository. They belong exclusively in server-side environment variables, read when the backend starts.' },
      { type: 'p', text: 'On the client side, only keys explicitly designed to be public (publishable or anonymous keys protected by server-side security policies) should ever appear. When in doubt, assume anything sent to the browser is public.' },
      { type: 'h2', id: 'validation-et-echappement', text: '4. Validate input and escape output' },
      { type: 'p', text: 'Check the type, length and format of every piece of data on the server (email, phone number, amount, date), and reject anything outside sensible bounds. For rendering, use APIs that treat content as text — such as textContent in JavaScript instead of innerHTML — to prevent cross-site scripting (XSS) payloads from executing in pages viewed by other users.' },
      { type: 'h2', id: 'https-et-en-tetes', text: '5. Enforce HTTPS and security headers' },
      { type: 'p', text: 'HTTPS must be mandatory everywhere, even on seemingly harmless pages. Complement it with a few HTTP headers that block whole classes of attacks: X-Content-Type-Options: nosniff, X-Frame-Options: DENY (or an appropriate frame-ancestors directive), a strict Referrer-Policy and a Content-Security-Policy (CSP) tailored to your actual domains.' },
      { type: 'h2', id: 'mots-de-passe-et-sessions', text: '6. Protect passwords and sessions properly' },
      { type: 'p', text: 'Passwords must never be stored in plain text or hashed with a fast general-purpose hash. Use a dedicated password-hashing function such as Argon2id, bcrypt or scrypt with a unique salt per user. Rate-limit login attempts to slow brute-force attacks, and mark session cookies HttpOnly and Secure.' },
      { type: 'h2', id: 'dependances-et-sauvegardes', text: '7. Keep dependencies patched and back up data' },
      { type: 'p', text: 'Many breaches exploit vulnerabilities that were patched months earlier. Track security advisories for your dependencies, apply critical fixes promptly, and maintain regular backups whose restoration you have actually tested. Security is a continuous process, not a state reached once and for all.' },
      { type: 'callout', title: 'Key takeaway', text: 'Never trust browser input, parameterize every SQL query, check every permission on the server and keep secrets out of frontend code: these four rules eliminate most common web vulnerabilities.' }
    ]
  },

  'application-web-ou-mobile-choisir': {
    title: 'Web app or mobile app: how to choose the right platform for your project',
    seoTitle: 'Web app vs mobile app: how to choose for your SME | ALIPAX',
    seoDescription: 'Responsive web, native or hybrid mobile app: concrete criteria on cost, timeline, maintenance and offline use to make the right product decision.',
    excerpt: 'Budget, maintenance, app stores, offline usage: an honest comparison of your options before you invest.',
    lead: 'This is one of the questions our clients ask most often in Bujumbura and Uvira. Between a browser-based web app, a store-distributed mobile app or a hybrid approach, the right choice depends on real users — not trends.',
    imageAlt: 'Mobile financial management app concept showing account and expense tracking screens',
    tags: ['Web app', 'Mobile', 'Product strategy', 'Development'],
    blocks: [
      { type: 'p', text: 'Choosing between web and native mobile commits your development budget, your multi-year maintenance costs and the way customers actually experience your service. A clear decision must start from your field reality, not a technology preference.' },
      { type: 'h2', id: 'application-web-accessibilite', text: '1. The web application: accessible everywhere, no download' },
      { type: 'p', text: 'A well-built web application opens directly in the browser of an Android phone, an iPhone or a laptop. Users do not need to visit an app store or download a heavy update — a major advantage when phone storage is tight.' },
      { type: 'ul', items: [
        'A single codebase to develop and maintain across all devices.',
        'Instant server-side releases: every user immediately gets the latest version.',
        'Search engine visibility for the public pages of your service.',
        'Generally lower initial build cost and maintenance cost than separate iOS and Android apps.'
      ] },
      { type: 'h2', id: 'application-mobile-natif', text: '2. The native mobile app: when hardware or offline needs come first' },
      { type: 'p', text: 'A native app built for Android or iOS takes the lead when your business requires deep device capabilities: reliable background push notifications, advanced camera or sensor access, continuous geolocation, or extended offline work with deferred synchronization.' },
      { type: 'p', text: 'The trade-off is maintaining multiple platforms (or a carefully chosen cross-platform framework), app store review cycles, and users who do not always update their installed apps promptly.' },
      { type: 'h2', id: 'realite-terrain-connectivite', text: '3. Design for real network and device conditions' },
      { type: 'p', text: 'In both Bujumbura and Uvira, connection quality varies by neighborhood and time of day. An interface that assumes permanent fiber connectivity will fail in the field. Whatever platform you choose, plan from day one for: a very light initial payload, clear messages when connectivity drops, the ability to retry an action without starting over, and effective image compression.' },
      { type: 'h2', id: 'approche-progressive', text: '4. A progressive path: start with web, expand later' },
      { type: 'p', text: 'For most SME, NGO or early-stage service projects, we recommend a phased strategy. Validate your business workflows first with a solid, fast, mobile-friendly web app (often a PWA when installable and network-resilient). Once you have daily active users and well-understood needs, add a dedicated mobile app on top of the same backend API.' },
      { type: 'p', text: 'This avoids spending a large share of your budget on an expensive mobile app before proving that customers will actually use it.' },
      { type: 'h2', id: 'questions-avant-decider', text: '5. Five questions to ask before deciding' },
      { type: 'ul', items: [
        'Do my users really want to install an app on their phone, or prefer instant access via a link?',
        'Does my service need to work for hours without an internet connection?',
        'Do I genuinely need real-time push notifications, or are SMS/WhatsApp alerts enough?',
        'What annual budget can I commit to maintenance and updates?',
        'How will future customers discover the service: Google search, shared links or app stores?'
      ] },
      { type: 'callout', title: 'Key takeaway', text: 'For most business tools, a modern mobile-first web app offers the best cost-to-impact ratio at launch. Native mobile makes sense when specific needs — long offline periods, sensors, critical push alerts — demand it.' }
    ]
  },

  'optimiser-vitesse-site-web-core-web-vitals': {
    title: 'Website speed: how to improve your Core Web Vitals and convert more visitors',
    seoTitle: 'Core Web Vitals: speed up your website | ALIPAX',
    seoDescription: 'LCP, INP and CLS explained simply: optimize loading speed, interactivity and visual stability of your website, especially on mobile networks.',
    excerpt: 'LCP, INP, CLS without unnecessary jargon: what these Google metrics really measure and how to improve them concretely.',
    lead: 'Website speed is not a vanity benchmark: it is user time and user patience, especially on smartphones. A practical look at Core Web Vitals and the optimizations that make a measurable difference.',
    imageAlt: 'Modern web interface concept for viewing data and performance metrics',
    tags: ['Web performance', 'Core Web Vitals', 'Technical SEO', 'Optimization'],
    blocks: [
      { type: 'p', text: 'When someone taps your link from Google or WhatsApp and stares at a blank screen for several seconds, trust erodes immediately. Google measures this real-world experience through three core metrics collectively known as Core Web Vitals: LCP, INP and CLS.' },
      { type: 'h2', id: 'comprendre-lcp-inp-cls', text: '1. Understand LCP, INP and CLS in plain language' },
      { type: 'ul', items: [
        'LCP (Largest Contentful Paint) measures how long it takes to render the main visible content — usually the hero image or headline. Google’s recommended threshold: 2.5 seconds or less.',
        'INP (Interaction to Next Paint) measures how quickly the page responds when someone clicks a button, opens a menu or types in a field. Target: 200 milliseconds or less.',
        'CLS (Cumulative Layout Shift) measures unexpected layout jumps while loading — like a button moving right before you tap it. Target: 0.1 or less.'
      ] },
      { type: 'h2', id: 'images-poids-et-format', text: '2. Start with image weight and sizing' },
      { type: 'p', text: 'On most websites, uncompressed images account for the bulk of downloaded bytes. Converting multi-megabyte raw photos into properly sized WebP files often cuts weight by 5x to 10x with no visible quality loss on screen.' },
      { type: 'code', label: 'HTML — Responsive, optimized image', code: '<img\n  src="/assets/images/exemple.webp"\n  alt="Accurate description of the image content"\n  width="1400" height="876"\n  loading="lazy"\n  decoding="async"\n/>' },
      { type: 'p', text: 'Two crucial details: loading="lazy" belongs on below-the-fold images only — never on the main hero image, which must render immediately (and can even use fetchpriority="high"). Always declaring width and height lets the browser reserve exact space, which is the primary fix for layout shifts (CLS).' },
      { type: 'h2', id: 'scripts-js-et-fonts', text: '3. Lighten JavaScript bundles and web fonts' },
      { type: 'p', text: 'Heavy scripts block or delay the browser’s main thread, directly hurting INP. Load your scripts as deferred modules (type="module") or with defer, avoid stacking multiple libraries that do the same job, and remove unused code before deployment.' },
      { type: 'p', text: 'For typography, limit the number of downloaded font weights, use font-display: swap so readable fallback text renders immediately, and restrict preconnect hints to domains genuinely used during initial page load.' },
      { type: 'h2', id: 'mise-en-cache-et-cdn', text: '4. Leverage caching and content delivery networks' },
      { type: 'p', text: 'Serving static assets through a fast content delivery network (CDN) brings files closer to your visitors geographically and reduces latency. Configure appropriate cache headers: long lifetimes for fingerprinted versioned assets, and revalidation on HTML pages so returning visitors always get fresh content.' },
      { type: 'p', text: 'Brotli or gzip compression on HTML, CSS, JavaScript and JSON responses cuts transfer sizes even further on mobile data plans.' },
      { type: 'h2', id: 'mesurer-en-conditions-reelles', text: '5. Measure on real devices and networks' },
      { type: 'p', text: 'A site tested only on a fiber-connected desktop workstation is not "fast" in the way your customers experience it. Use PageSpeed Insights to get both lab diagnostics (Lighthouse) and real-user Chrome field data (CrUX) when available, then test your key journeys manually on a mid-range Android phone.' },
      { type: 'callout', title: 'Key takeaway', text: 'To improve Core Web Vitals quickly: compress and dimension WebP images (always set width/height, never lazy-load the hero image), reduce heavy JavaScript, and measure on a real mobile device.' }
    ]
  }
};
