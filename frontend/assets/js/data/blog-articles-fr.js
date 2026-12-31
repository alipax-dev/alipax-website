/**
 * Contenus éditoriaux du blog ALIPAX — Français (langue source).
 * Conseils d'ingénierie rédigés par l'équipe ALIPAX (Bujumbura · Uvira).
 */
export default {
  'comment-structurer-base-de-donnees-perenne': {
    title: 'Comment structurer une base de données pérenne pour votre entreprise',
    seoTitle: 'Structurer une base de données pérenne (PostgreSQL) | ALIPAX',
    seoDescription: "Modélisation, normalisation, index et intégrité transactionnelle : les bonnes pratiques PostgreSQL pour une base de données fiable et évolutive par ALIPAX.",
    excerpt: "Clés, contraintes, index et transactions : les fondations concrètes pour que vos données restent fiables quand l'activité grandit.",
    lead: "Une application rapide et fiable commence bien avant l'interface : tout se joue dans la structure de sa base de données. Voici les règles de modélisation que nous appliquons sur nos projets métier à Bujumbura et Uvira.",
    imageAlt: "Concept d'application web de gestion financière et de consultation de comptes — illustration d'architecture de données ALIPAX",
    tags: ['PostgreSQL', 'Base de données', 'Architecture', 'SQL'],
    blocks: [
      { type: 'p', text: "Dans un logiciel de gestion, un stock mal décompté, un double paiement ou une ligne supprimée par erreur ne sont pas de simples bugs d'affichage : ce sont des pertes financières et une perte de confiance des clients. La base de données est le dernier rempart contre ces anomalies. C'est pourquoi nous la concevons dès le premier jour comme une pièce maîtresse du système, et non comme un simple dépôt de tables." },
      { type: 'h2', id: 'normaliser-avant-optimiser', text: "1. Normaliser avant d'optimiser" },
      { type: 'p', text: "La règle d'or du relationnel reste de ne pas dupliquer l'information. Séparer clairement les clients, les produits, les commandes et les lignes de commande évite qu'une même adresse ou qu'un même prix soit stocké à dix endroits différents. Lorsqu'une donnée change, elle ne se met à jour qu'à un seul endroit : c'est le principe de la troisième forme normale (3FN)." },
      { type: 'p', text: "Il existe des exceptions raisonnées, par exemple conserver le prix unitaire au moment de l'achat dans la ligne de commande historique. Mais cette dénormalisation doit être un choix explicite, documenté et maîtrisé — jamais le résultat d'un oubli au moment du cadrage." },
      { type: 'h2', id: 'contraintes-et-types', text: "2. Protéger l'intégrité avec les types et les contraintes" },
      { type: 'p', text: "Ne faites jamais confiance à la seule validation du navigateur : un formulaire peut être contourné, une API appelée directement. C'est la base de données elle-même qui doit refuser les données incohérentes grâce aux bons outils de PostgreSQL :" },
      { type: 'ul', items: [
        "NOT NULL et UNIQUE sur les champs qui l'exigent réellement (identifiant client, référence de commande unique).",
        "FOREIGN KEY pour garantir qu'une ligne de commande pointe toujours vers une commande et un produit existants.",
        "CHECK pour interdire un stock négatif ou un montant nul (par exemple CHECK (montant > 0)).",
        "Types numériques exacts NUMERIC / DECIMAL pour les montants financiers — jamais FLOAT, qui introduit des erreurs d'arrondi binaires.",
        "Types horaires avec fuseau (TIMESTAMPTZ) pour tracer sans ambiguïté les opérations entre Bujumbura, Uvira et l'international."
      ] },
      { type: 'h2', id: 'index-avec-mesure', text: "3. Indexer avec mesure, pas à l'aveugle" },
      { type: 'p', text: "Un index accélère les lectures mais ralentit chaque insertion et chaque mise à jour, tout en consommant de l'espace disque. Plutôt que d'indexer toutes les colonnes par réflexe, partez des requêtes réellement exécutées par votre application : recherche d'un client par téléphone, liste des commandes d'une période donnée, filtrage des factures impayées." },
      { type: 'code', label: 'SQL — Analyser une requête lente', code: "EXPLAIN ANALYZE\nSELECT id, reference, total\nFROM commandes\nWHERE client_id = 42\n  AND statut = 'validee'\nORDER BY created_at DESC\nLIMIT 20;" },
      { type: 'p', text: "La commande EXPLAIN ANALYZE montre le plan réel d'exécution et le temps passé à chaque étape. C'est votre meilleur allié avant d'ajouter un index composite adapté à l'ordre de tri et aux filtres utilisés." },
      { type: 'h2', id: 'transactions-acid', text: "4. Utiliser les transactions pour les opérations critiques" },
      { type: 'p', text: "Dès qu'une action métier touche à plusieurs lignes — débiter un compte et créditer un autre, diminuer le stock et enregistrer la vente — ces écritures doivent former une seule transaction atomique. Soit tout réussit, soit rien n'est modifié : c'est la garantie ACID de PostgreSQL qui empêche les demi-mesures en cas de coupure réseau ou d'erreur applicative." },
      { type: 'p', text: "Pour les paiements et les confirmations externes, ajoutez une clé d'idempotence (par exemple une référence de transaction unique protégée par une contrainte UNIQUE). Si le réseau coupe et que la requête est renvoyée, la base refuse silencieusement le doublon au lieu de créditer deux fois." },
      { type: 'h2', id: 'migrations-et-sauvegardes', text: "5. Versionner les migrations et tester les sauvegardes" },
      { type: 'p', text: "Le schéma évolue au fil des besoins : nouvelles colonnes, nouvelles tables, nouveaux index. Chaque changement doit passer par une migration SQL versionnée, relue et réversible, appliquée de façon identique en développement, en test et en production. Évitez les modifications manuelles à la main directement sur le serveur, sources classiques de divergence entre environnements." },
      { type: 'p', text: "Enfin, une sauvegarde n'a de valeur que si sa restauration a été testée. Planifiez des sauvegardes automatiques régulières, conservez-les sur un espace distinct du serveur principal et réalisez des essais de restauration sur une base isolée." },
      { type: 'callout', title: 'À retenir', text: "Une base de données pérenne repose sur quatre piliers : un schéma normalisé et explicite, des contraintes d'intégrité strictes, des index guidés par les requêtes réelles et des transactions atomiques pour chaque opération sensible." }
    ]
  },

  'paiement-mobile-ecommerce-burundi-rdc': {
    title: "E-commerce et paiement mobile au Burundi et en RDC : les clés d'une boutique fiable",
    seoTitle: 'E-commerce & paiement mobile Burundi, RDC : guide | ALIPAX',
    seoDescription: "Créer une boutique en ligne adaptée au Burundi et au Sud-Kivu : expérience mobile, paiement mobile money vérifié côté serveur, confiance client et logistique.",
    excerpt: "Mobile money, connexion limitée, confiance client : comment concevoir un parcours d'achat en ligne qui fonctionne vraiment à Bujumbura et Uvira.",
    lead: "Lancer une boutique en ligne à Bujumbura, Uvira ou dans la région des Grands Lacs ne se résume pas à copier un modèle européen. Les habitudes de paiement mobile et les conditions de connexion imposent des choix d'ergonomie et d'architecture bien précis.",
    imageAlt: "Concept de site e-commerce pour une boutique de mode et d'artisanat d'Afrique de l'Est",
    tags: ['E-commerce', 'Mobile money', 'Expérience client', 'Burundi'],
    blocks: [
      { type: 'p', text: "Les consommateurs et les commerçants de la région utilisent massivement leur smartphone comme premier écran. Pourtant, de nombreuses boutiques en ligne échouent au dernier moment : panier confus, frais de livraison cachés, paiement non confirmé ou commande perdue à cause d'une coupure de connexion. Construire un e-commerce durable, c'est concevoir d'abord pour ces réalités locales." },
      { type: 'h2', id: 'mobile-dabord-simple', text: "1. Concevoir « mobile d'abord », sobre et rapide" },
      { type: 'p', text: "Une fiche produit doit s'ouvrir vite même sur une connexion mobile instable : images compressées au format moderne (WebP), dimensions réservées à l'avance pour éviter les sauts de page, textes courts et boutons d'action larges faciles à toucher au pouce." },
      { type: 'p', text: "Limitez le nombre d'étapes avant l'achat. À chaque écran supplémentaire, une partie des visiteurs abandonne. Un tunnel clair en trois temps — panier, coordonnées de livraison, mode de paiement — avec un récapitulatif toujours visible convertit nettement mieux qu'un formulaire interminable." },
      { type: 'h2', id: 'mobile-money-verifie-serveur', text: "2. Vérifier chaque paiement côté serveur, jamais dans le navigateur" },
      { type: 'p', text: "C'est le point de sécurité le plus critique. Le fait qu'un client revienne sur une « page de remerciement » ou affiche une capture d'écran ne prouve jamais qu'un paiement a réussi. La confirmation doit reposer exclusivement sur une vérification côté serveur, via les mécanismes officiels du prestataire de paiement utilisé." },
      { type: 'ul', items: [
        "Valider les notifications de paiement (webhooks) selon le mécanisme d'authenticité officiel du prestataire.",
        "Interroger l'API de statut du prestataire en cas de doute, de timeout réseau ou de notification manquante.",
        "Empêcher tout double crédit grâce à un identifiant de transaction unique et des opérations idempotentes.",
        "Conserver une trace horodatée et traçable de chaque changement de statut (en attente, confirmé, échoué, remboursé).",
        "Ne jamais exposer une clé secrète ou une clé privée dans le JavaScript du navigateur."
      ] },
      { type: 'h2', id: 'prix-transport-confiance', text: "3. Clarifier les prix, le transport et les délais" },
      { type: 'p', text: "La transparence est un levier commercial décisif. Affichez clairement la devise utilisée (FBu, USD, CDF selon le marché visé), les frais de livraison avant validation finale, les zones desservies — par exemple Bujumbura Mairie, les communes environnantes, ou Uvira — et le délai estimé de remise." },
      { type: 'p', text: "Proposez aussi un contact direct et visible (WhatsApp, appel téléphonique) pour le suivi de commande. Dans notre région, la possibilité d'écrire ou d'appeler un interlocuteur réel rassure davantage qu'un formulaire anonyme." },
      { type: 'h2', id: 'gerer-pics-et-ruptures', text: "4. Fiabiliser le stock et la gestion des erreurs" },
      { type: 'p', text: "Rien ne décrédibilise une boutique comme vendre un article épuisé ou débiter deux fois un client après un double clic sur le bouton « Payer ». Côté technique, le bouton de commande doit se verrouiller pendant l'envoi, le stock doit être réservé ou vérifié de façon transactionnelle, et chaque échec doit afficher un message honnête indiquant au client ce qu'il doit faire ensuite." },
      { type: 'h2', id: 'accompagner-dans-la-duree', text: "5. Préparer la suite : facturation, stock et relation client" },
      { type: 'p', text: "Un site marchand ne vit pas isolément : il doit dialoguer avec votre gestion quotidienne (suivi des stocks, export des commandes, facturation adaptée à vos obligations locales). C'est pourquoi nous privilégions des architectures modulaires qui peuvent évoluer progressivement — d'abord une boutique solide, puis un tableau de bord de gestion ou une application mobile dédiée lorsque votre volume le justifie." },
      { type: 'callout', title: 'À retenir', text: "Un e-commerce réussi à Bujumbura et en RDC combine légèreté mobile, clarté des prix en devise locale, vérification stricte des paiements côté serveur et un contact humain toujours accessible." }
    ]
  },

  'seo-local-bujumbura-uvira-pme': {
    title: 'SEO local à Bujumbura et Uvira : comment faire trouver votre entreprise sur Google',
    seoTitle: 'SEO local Bujumbura & Uvira : guide pratique PME | ALIPAX',
    seoDescription: "Améliorer la visibilité Google de votre entreprise à Bujumbura, Uvira et au Sud-Kivu : fiche Google Business Profile, mots-clés locaux, vitesse mobile et données structurées.",
    excerpt: "Fiche d'établissement, recherches mobiles, cohérence adresse/téléphone : les actions concrètes pour être trouvé localement.",
    lead: "Qu'un client cherche « développeur web Bujumbura », « clinique Uvira » ou « livraison repas Buhomba » : la plupart des achats locaux commencent par une recherche sur un téléphone. Voici comment préparer votre présence en ligne pour ces recherches.",
    imageAlt: "Concept de logiciel de caisse et de gestion de stock pour le commerce et la distribution",
    tags: ['SEO local', 'Google', 'Visibilité', 'PME'],
    blocks: [
      { type: 'p', text: "Se positionner sur Google ne dépend pas d'une astuce magique ni de l'achat de faux liens. Les moteurs de recherche cherchent à proposer la réponse la plus utile, la plus crédible et la plus proche du besoin de l'utilisateur. Pour une entreprise du Burundi ou du Sud-Kivu, cela passe par la cohérence entre votre site, vos informations d'entreprise et la qualité réelle de votre contenu." },
      { type: 'h2', id: 'fiche-google-business-profile', text: "1. Soigner sa fiche d'établissement (Google Business Profile)" },
      { type: 'p', text: "La fiche Google de votre établissement est souvent le premier contact avec un client, avant même votre site web. Elle affiche votre position sur Maps, vos horaires, vos numéros et vos photos. Assurez-vous qu'elle soit revendiquée, complète et à jour, notamment en indiquant clairement votre quartier et votre commune (par exemple Maramvya à Bujumbura, ou Kibondwe à Uvira)." },
      { type: 'ul', items: [
        "Même nom commercial, même adresse et même numéro de téléphone sur Google, votre site et vos réseaux sociaux.",
        "Catégorie principale exacte qui décrit votre métier réel, complétée par quelques services précis.",
        "Horaires d'ouverture réels et mis à jour lors des jours fériés.",
        "Photos authentiques de votre équipe, de vos locaux ou de vos réalisations — jamais des images génériques volées."
      ] },
      { type: 'h2', id: 'pages-locales-utiles', text: "2. Publier des pages qui répondent aux vraies questions locales" },
      { type: 'p', text: "Une seule page d'accueil générique ne suffit pas à se positionner sur toutes vos prestations. Créez des pages dédiées et claires pour vos services phares, en expliquant ce que vous faites concrètement, pour qui, dans quelles zones (Bujumbura, Uvira, Sud-Kivu, Burundi, RDC...) et comment vous joindre." },
      { type: 'p', text: "Écrivez avec le vocabulaire de vos clients plutôt qu'avec du jargon interne. Publier un article pratique qui répond à une vraie question — comme nous le faisons sur ce blog — attire des visiteurs qualifiés et montre votre compétence avant même le premier appel." },
      { type: 'h2', id: 'vitesse-et-mobile-seo', text: "3. Soigner la vitesse et l'expérience mobile" },
      { type: 'p', text: "Un site qui met quinze secondes à charger sur un téléphone en 3G perd la majorité de ses visiteurs et est pénalisé dans les résultats mobiles. Compressez vos images, limitez les scripts inutiles, servez des fichiers légers et assurez-vous que les textes restent lisibles sans zoom sur un écran de 360 pixels de large." },
      { type: 'p', text: "Sur le plan technique, soignez aussi les balises invisibles mais essentielles : une balise title unique et descriptive par page (environ 50 à 60 caractères), une meta description qui donne envie de cliquer, des liens canoniques propres, un sitemap.xml à jour et un fichier robots.txt correctement configuré." },
      { type: 'h2', id: 'donnees-structurees-confiance', text: "4. Utiliser des données structurées honnêtes" },
      { type: 'p', text: "Les données structurées (format JSON-LD conforme à schema.org) aident Google à comprendre qui vous êtes : nom de l'entreprise, adresses, numéros de téléphone, horaires, zone desservie, type d'organisation. Pour les articles de blog, le type BlogPosting permet de préciser l'auteur, la date de publication et l'image principale." },
      { type: 'p', text: "Règle d'or : ne déclarez jamais dans vos données structurées ce qui n'existe pas sur la page réelle. Faux avis, fausses notes moyennes ou fausses adresses finissent par nuire gravement à votre crédibilité et exposent à des sanctions de Google." },
      { type: 'h2', id: 'mesurer-et-persister', text: "5. Mesurer les résultats sans s'arrêter au premier mois" },
      { type: 'p', text: "Le référencement naturel est un investissement de moyen terme : les premières progressions solides apparaissent généralement après plusieurs semaines de contenu régulier et de signaux de confiance. Suivez régulièrement les requêtes qui amènent des visiteurs via les outils de mesure d'audience, puis améliorez les pages qui ont du potentiel au lieu de multiplier les pages vides." },
      { type: 'callout', title: 'À retenir', text: "Le SEO local durable tient en trois exigences simples : des informations exactes et cohérentes partout, un site rapide et mobile, et un contenu utile qui répond précisément aux questions de vos futurs clients à Bujumbura, Uvira et au-delà." }
    ]
  },

  'securite-application-web-bonnes-pratiques': {
    title: "Sécurité des applications web : 7 réflexes pour protéger votre entreprise et vos clients",
    seoTitle: 'Sécurité application web : 7 réflexes essentiels | ALIPAX',
    seoDescription: "SQL injection, contrôle d'accès, secrets exposés, HTTPS : 7 bonnes pratiques concrètes pour sécuriser une application web métier par un développeur et bug hunter.",
    excerpt: "Injections SQL, accès non autorisés, secrets dans le code : les protections techniques indispensables dès la première ligne de code.",
    lead: "Une faille de sécurité ne touche pas seulement les grandes multinationales. Une petite application métier, un portail client ou une boutique en ligne sont des cibles dès leur mise en ligne. Voici les réflexes que nous appliquons comme développeurs et chercheurs de vulnérabilités (bug hunters).",
    imageAlt: "Concept d'application métier de gestion pour une structure de santé ou une organisation",
    tags: ['Cybersécurité', 'Bug hunting', 'Bonnes pratiques', 'Backend'],
    blocks: [
      { type: 'p', text: "La sécurité ne s'ajoute pas à la fin d'un projet avec un simple certificat SSL. Elle se construit couche par couche : dans la base de données, dans l'API, dans la configuration du serveur et dans les habitudes quotidiennes de l'équipe qui développe. Voici sept réflexes concrets à vérifier sur toute application professionnelle." },
      { type: 'h2', id: 'requetes-parametrees', text: "1. Utiliser exclusivement des requêtes SQL paramétrées" },
      { type: 'p', text: "L'injection SQL consiste à insérer des instructions SQL malveillantes dans un champ de formulaire ou une URL. Si le code concatène directement la saisie de l'utilisateur dans la requête, un attaquant peut lire, modifier ou effacer vos tables." },
      { type: 'p', text: "La parade est simple et non négociable : séparer toujours la structure de la requête de ses paramètres grâce aux requêtes préparées offertes par les pilotes de base de données (placeholders $1, $2 ou ? selon la technologie). Ne reconstruisez jamais une requête SQL en collant des chaînes saisies par l'utilisateur." },
      { type: 'h2', id: 'controle-acces-serveur', text: "2. Contrôler les droits côté serveur à chaque requête" },
      { type: 'p', text: "Masquer un bouton « Admin » dans l'interface ne protège pas la route correspondante. N'importe qui peut appeler l'URL d'une API directement avec un outil comme curl. Chaque point d'entrée sensible doit vérifier deux choses côté serveur : l'utilisateur est-il authentifié, et possède-t-il bien le droit d'accéder à cette ressource précise (et non à celle d'un autre client simplement en changeant un numéro dans l'URL)." },
      { type: 'h2', id: 'secrets-hors-frontend', text: "3. Garder tous les secrets hors du code visible" },
      { type: 'p', text: "Clés privées de paiement, mots de passe de base de données, jetons d'API secrètes : ces informations n'ont rien à faire dans un fichier JavaScript envoyé au navigateur, ni dans un dépôt Git public. Elles vivent exclusivement dans les variables d'environnement du serveur, lues au démarrage de l'application." },
      { type: 'p', text: "Côté navigateur, seules les clés explicitement conçues pour être publiques (clés publiques « anon » ou « publishable » assorties de règles de sécurité côté serveur) ont leur place. En cas de doute, considérez que tout ce qui part au navigateur est public." },
      { type: 'h2', id: 'validation-et-echappement', text: "4. Valider les entrées et échapper les sorties" },
      { type: 'p', text: "Contrôlez côté serveur le type, la longueur et le format de chaque donnée reçue (e-mail, numéro de téléphone, montant, date), et refusez ce qui dépasse des bornes raisonnées. Pour l'affichage, utilisez des mécanismes qui traitent le texte comme du texte — par exemple textContent en JavaScript plutôt qu'innerHTML — afin d'empêcher l'injection de scripts malveillants (XSS) dans les pages vues par d'autres utilisateurs." },
      { type: 'h2', id: 'https-et-en-tetes', text: "5. Imposer HTTPS et configurer les en-têtes de sécurité" },
      { type: 'p', text: "Le protocole HTTPS doit être obligatoire partout, y compris sur les pages apparemment inoffensives. Complétez-le avec quelques en-têtes HTTP essentiels qui bloquent des classes entières d'attaques : X-Content-Type-Options: nosniff, X-Frame-Options: DENY (ou une directive frame-ancestors appropriée), Referrer-Policy restrictif et une Content-Security-Policy (CSP) adaptée à vos domaines réels." },
      { type: 'h2', id: 'mots-de-passe-et-sessions', text: "6. Protéger les mots de passe et les sessions" },
      { type: 'p', text: "Un mot de passe ne se stocke jamais en clair ni avec un simple hachage rapide. Utilisez une fonction de dérivation dédiée et résistante (Argon2id, bcrypt ou scrypt) avec un sel unique par utilisateur. Limitez aussi le nombre de tentatives de connexion pour ralentir les attaques par force brute, et utilisez des cookies de session marqués HttpOnly et Secure." },
      { type: 'h2', id: 'dependances-et-sauvegardes', text: "7. Maintenir les dépendances à jour et sauvegarder" },
      { type: 'p', text: "De nombreuses compromissions exploitent des failles déjà corrigées dans une mise à jour de bibliothèque. Surveillez les alertes de sécurité de vos dépendances, appliquez les correctifs critiques rapidement et conservez des sauvegardes régulières dont vous avez vérifié qu'elles sont restaurables. La sécurité est un processus continu, pas un état qu'on atteint une fois pour toutes." },
      { type: 'callout', title: 'À retenir', text: "Ne jamais faire confiance aux données du navigateur, paramétrer toutes les requêtes SQL, vérifier chaque droit côté serveur et garder les secrets hors du frontend : ces quatre principes éliminent l'essentiel des failles les plus courantes." }
    ]
  },

  'application-web-ou-mobile-choisir': {
    title: "Application web ou application mobile : comment choisir pour votre projet ?",
    seoTitle: 'Application web ou mobile : quel choix pour une PME ? | ALIPAX',
    seoDescription: "Web responsive, application mobile native ou hybride : critères concrets de coût, délai, maintenance et usage hors-ligne pour choisir la bonne solution.",
    excerpt: "Budget, maintenance, stores, usage hors-ligne : comparons objectivement les options avant de vous lancer.",
    lead: "C'est l'une des questions que nos clients posent le plus souvent à Bujumbura et à Uvira. Entre un site web applicatif accessible par lien, une application installable depuis les stores ou une approche hybride, le bon choix dépend de vos utilisateurs réels, pas des modes du moment.",
    imageAlt: "Concept d'application mobile de gestion financière affichant des écrans de compte et de suivi des dépenses",
    tags: ['Application web', 'Mobile', 'Stratégie produit', 'Développement'],
    blocks: [
      { type: 'p', text: "Choisir entre le web et le mobile natif engage votre budget de développement, vos coûts de maintenance sur plusieurs années et la façon dont vos clients utiliseront réellement votre service. Une comparaison lucide doit partir de votre terrain et non d'une préférence technologique." },
      { type: 'h2', id: 'application-web-accessibilite', text: "1. L'application web : accessible partout, sans téléchargement" },
      { type: 'p', text: "Une application web bien conçue s'ouvre directement dans le navigateur d'un smartphone Android, d'un iPhone ou d'un ordinateur. L'utilisateur n'a pas à passer par un store ni à télécharger une lourde mise à jour, ce qui est un avantage considérable lorsque la capacité de stockage du téléphone est limitée." },
      { type: 'ul', items: [
        "Un seul code à développer et à maintenir pour tous les types d'appareils.",
        "Mises à jour instantanées côté serveur : tous les utilisateurs bénéficient immédiatement de la dernière version.",
        "Découvrabilité par les moteurs de recherche pour les parties publiques de votre service.",
        "Coût initial et coût de maintenance généralement plus maîtrisés qu'un développement double iOS/Android."
      ] },
      { type: 'h2', id: 'application-mobile-natif', text: "2. L'application mobile native : quand le matériel ou le hors-ligne prime" },
      { type: 'p', text: "Une application native compilée pour Android ou iOS prend le dessus lorsque votre métier exige des fonctions profondes du téléphone : notifications push fiables en arrière-plan, accès avancé à la caméra ou aux capteurs, géolocalisation continue, ou fonctionnement prolongé hors ligne avec synchronisation différée." },
      { type: 'p', text: "En contrepartie, prévoyez deux environnements à maintenir (ou un framework cross-platform bien choisi), la publication et les validations des stores, et un délai de mise à jour chez vos utilisateurs qui ne mettent pas toujours leur application à jour." },
      { type: 'h2', id: 'realite-terrain-connectivite', text: "3. Penser à la réalité des connexions et des appareils" },
      { type: 'p', text: "À Bujumbura comme à Uvira, la qualité de connexion varie selon les quartiers et les moments de la journée. Une interface qui suppose une fibre permanente échouera sur le terrain. Quel que soit le support choisi, prévoyez dès la conception : un chargement initial très léger, des messages clairs en cas de coupure réseau, la possibilité de réessayer une action sans tout recommencer, et une compression efficace des images." },
      { type: 'h2', id: 'approche-progressive', text: "4. L'approche progressive : commencer par le web, étendre ensuite" },
      { type: 'p', text: "Dans la majorité des projets de PME, d'ONG ou de services en démarrage, nous recommandons une stratégie par étapes. Commencez par valider vos processus métiers avec une application web solide, rapide et adaptée au mobile (souvent qualifiée de PWA lorsqu'elle est installable et gère mieux le réseau). Une fois vos utilisateurs quotidiennement actifs et vos besoins bien identifiés, vous pourrez ajouter une application mobile dédiée en vous appuyant sur la même API serveur." },
      { type: 'p', text: "Cette approche évite de dépenser une grosse partie de votre budget dans une application mobile coûteuse avant d'avoir validé que vos clients l'utiliseront vraiment." },
      { type: 'h2', id: 'questions-avant-decider', text: "5. Cinq questions à vous poser avant de trancher" },
      { type: 'ul', items: [
        "Mes utilisateurs ont-ils intérêt à installer une application sur leur téléphone, ou veulent-ils un accès immédiat par lien ?",
        "Mon service doit-il fonctionner plusieurs heures sans internet ?",
        "Ai-je besoin de notifications push en temps réel ou des alertes SMS/WhatsApp suffisent-elles ?",
        "Quel budget puis-je consacrer à la maintenance et aux mises à jour chaque année ?",
        "Comment mes futurs clients vont-ils découvrir le service : recherche Google, partage de lien ou store ?"
      ] },
      { type: 'callout', title: 'À retenir', text: "Pour la plupart des projets métier, une application web moderne et mobile-first offre le meilleur rapport coût/impact au démarrage. L'application mobile native se justifie lorsque des besoins précis — hors-ligne prolongé, capteurs, notifications critiques — le demandent." }
    ]
  },

  'optimiser-vitesse-site-web-core-web-vitals': {
    title: "Vitesse d'un site web : comment améliorer vos Core Web Vitals et convertir plus de visiteurs",
    seoTitle: 'Core Web Vitals : améliorer la vitesse de votre site | ALIPAX',
    seoDescription: "LCP, INP, CLS expliqués simplement : optimisez le chargement, la réactivité et la stabilité visuelle de votre site web, surtout sur mobile.",
    excerpt: "LCP, INP, CLS sans jargon inutile : ce que mesurent vraiment ces indicateurs Google et comment améliorer concrètement la vitesse.",
    lead: "La vitesse d'un site n'est pas une affaire de vainqueur de test technique : c'est du temps et de la patience d'utilisateur, surtout sur un smartphone. Décryptage des indicateurs Core Web Vitals et des optimisations qui ont un impact mesurable.",
    imageAlt: "Concept d'interface web moderne de consultation de données et d'indicateurs",
    tags: ['Performance web', 'Core Web Vitals', 'SEO technique', 'Optimisation'],
    blocks: [
      { type: 'p', text: "Lorsqu'un visiteur clique sur votre lien depuis Google ou WhatsApp et attend plusieurs secondes devant un écran blanc, la confiance s'érode immédiatement. Google mesure aujourd'hui cette expérience concrète à travers trois indicateurs principaux regroupés sous le nom de Core Web Vitals : LCP, INP et CLS." },
      { type: 'h2', id: 'comprendre-lcp-inp-cls', text: "1. Comprendre LCP, INP et CLS en langage simple" },
      { type: 'ul', items: [
        "LCP (Largest Contentful Paint) mesure le temps nécessaire pour afficher le contenu principal visible — généralement l'image principale ou le grand titre. Objectif recommandé par Google : 2,5 secondes ou moins.",
        "INP (Interaction to Next Paint) mesure la réactivité du site lorsqu'on clique sur un bouton, ouvre un menu ou tape dans un champ. Objectif : 200 millisecondes ou moins.",
        "CLS (Cumulative Layout Shift) mesure les sauts inattendus de la page pendant le chargement, comme un bouton qui se déplace juste avant qu'on clique dessus. Objectif : 0,1 ou moins."
      ] },
      { type: 'h2', id: 'images-poids-et-format', text: "2. Traiter en priorité le poids des images" },
      { type: 'p', text: "Sur la majorité des sites, les images non compressées représentent l'essentiel du poids téléchargé. Passer des photos brutes de plusieurs mégaoctets à des fichiers WebP bien dimensionnés réduit souvent le poids par un facteur de 5 à 10, sans différence visible à l'œil sur un écran." },
      { type: 'code', label: 'HTML — Image responsable et optimisée', code: '<img\n  src="/assets/images/exemple.webp"\n  alt="Description précise du contenu de l\'image"\n  width="1400" height="876"\n  loading="lazy"\n  decoding="async"\n/>' },
      { type: 'p', text: "Deux précisions importantes : l'attribut loading=\"lazy\" s'applique aux images situées plus bas dans la page, jamais à l'image principale en haut de l'écran qui doit s'afficher immédiatement (elle peut même bénéficier de fetchpriority=\"high\"). Et renseigner toujours width et height permet au navigateur de réserver l'espace exact : c'est le premier remède contre les sauts de mise en page (CLS)." },
      { type: 'h2', id: 'scripts-js-et-fonts', text: "3. Alléger les scripts JavaScript et les polices" },
      { type: 'p', text: "Chaque script lourd bloque ou retarde l'exécution du fil principal du navigateur, ce qui dégrade directement l'indicateur INP. Chargez vos scripts en modules différés (type=\"module\") ou avec defer, évitez d'empiler plusieurs bibliothèques qui font la même chose et supprimez le code mort avant la mise en production." },
      { type: 'p', text: "Pour les polices typographiques, limitez le nombre de graisses téléchargées, utilisez font-display: swap pour afficher immédiatement un texte de secours lisible et profitez des preconnect uniquement pour les domaines réellement sollicités dès l'ouverture de page." },
      { type: 'h2', id: 'mise-en-cache-et-cdn', text: "4. Tirer parti du cache et du réseau de diffusion" },
      { type: 'p', text: "Servir vos fichiers statiques depuis un réseau de diffusion de contenu (CDN) rapproche les données géographiquement de vos visiteurs et réduit la latence. Côté serveur ou hébergeur, configurez des en-têtes de cache adaptés (par exemple une durée longue pour les fichiers versionnés, et une revalidation systématique pour les pages HTML afin que les visiteurs reçoivent toujours le contenu frais)." },
      { type: 'p', text: "La compression Brotli ou gzip des fichiers HTML, CSS, JavaScript et JSON réduit encore sensiblement la quantité de données transmises sur un forfait mobile." },
      { type: 'h2', id: 'mesurer-en-conditions-reelles', text: "5. Mesurer sur des appareils et réseaux réels" },
      { type: 'p', text: "Un site testé uniquement sur un ordinateur de bureau relié à la fibre n'a rien de « rapide » au sens où vos clients le vivent. Utilisez PageSpeed Insights pour obtenir à la fois des diagnostics de laboratoire (Lighthouse) et les données de terrain réelles des utilisateurs de Chrome lorsqu'elles existent (CrUX), puis testez manuellement votre parcours sur un smartphone Android courant." },
      { type: 'callout', title: 'À retenir', text: "Pour progresser vite sur les Core Web Vitals : compressez et dimensionnez vos images WebP (width/height toujours renseignés, pas de lazy-loading sur l'image principale), réduisez les JavaScript lourds et mesurez sur un vrai mobile." }
    ]
  }
};
