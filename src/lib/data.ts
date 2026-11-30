export const NAV_LINKS = [
  { href: '/realisations', label: 'Réalisations' },
  { href: '/services', label: 'Expertises Web' },
  { href: '/zones', label: 'SEO Local PACA' },
  { href: '/blog', label: 'Blog' },
  { href: '/faq', label: 'FAQ' },
  { href: '/workflow', label: 'Notre Méthode' },
  { href: '/agence', label: 'L’Agence' },
  { href: '/offre/landing-page', label: 'Offre Landing 699€' },
]

export const HERO_OFFER = {
  badge: 'Offre Clé en Main',
  title: 'Landing page haute conversion',
  price: '699',
  currency: '€',
  subtitle: 'Design sur mesure + développement Next.js + SEO & mise en ligne',
  cta: '/offre/landing-page',
}

export const SEO_OFFER = {
  badge: 'Acquisition & Visibilité Google',
  headline: 'Référencement naturel (SEO) & SEO local',
  intro:
    'Un beau site web ne sert à rien s\'il reste invisible. Nous positionnons votre entreprise en tête des recherches Google sur votre secteur et votre ville pour attirer un flux constant de prospects qualifiés.',
  description:
    'Audit technique complet, architecture sémantique, optimisation Google Business Profile et création de pages locales à forte intention d\'achat. Idéal lors d\'une création ou refonte de site web.',
  highlights: [
    'Audit SEO technique, vitesse & Core Web Vitals (95+ PageSpeed)',
    'Domination SEO local (Marseille, Aix, PACA & grandes villes)',
    'Architecture de pages services orientées mots-clés business',
    'Suivi des positions, trafic organique & conversions mensuelles',
  ],
  pillars: [
    {
      title: 'SEO technique & Vitesse',
      desc: 'Temps de chargement ultra-rapide, Core Web Vitals au vert, données structurées Schema.org et code propre pour plaire aux algorithmes Google.',
    },
    {
      title: 'SEO sémantique & Contenu',
      desc: 'Ciblage des mots-clés tapés par vos futurs clients, rédaction persuasive et maillage interne pensé pour maximiser la conversion.',
    },
    {
      title: 'SEO local & Google Maps',
      desc: 'Optimisation Google Business Profile, pages géolocalisées par ville/département et stratégie d\'avis pour capter la clientèle de proximité.',
    },
    {
      title: 'Pilotage & ROI',
      desc: 'Tableaux de bord clairs (Search Console, Analytics), suivi des demandes de devis générées et ajustements continus.',
    },
  ],
  stats: [
    { value: '+35%', label: 'Trafic organique qualifié moyen' },
    { value: '95+', label: 'Score Google PageSpeed visé' },
    { value: 'Top 3', label: 'Objectif requêtes locales clés' },
  ],
  includes: [
    'Audit SEO complet (technique + concurrence)',
    'Optimisation on-page (balises Title, Meta, Hn, alt images)',
    'Configuration Google Search Console & Analytics 4',
    'Stratégie de mots-clés par page service',
    'Optimisation SEO local & Schema.org métier',
    'Rapport de positionnement et suivi du ROI',
  ],
  forWho: [
    'PME, artisans & entreprises du BTP / Services',
    'Cabinets médicaux, libéraux & centres de formation',
    'Commerces, concessions auto & hôtellerie',
    'Entreprises dont le site actuel ne génère aucun contact',
  ],
}

export const CLIENT_LOGOS = [
  'Football Club Aixois',
  'Kays Yakhlef',
  'Electrotech 13',
  'Electrotech ENR',
  'Kadély Conseils',
  'Renova Papers',
  'CouvreurPro PACA',
]

/** Contact — WhatsApp & Formulaire pour devis & renseignements */
export const CONTACT = {
  email: 'contact@te3coms.fr',
  whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '33695800818').replace(/\D/g, ''),
  whatsappDisplay: 'WhatsApp Direct',
  city: 'Marseille · Aix-en-Provence · France entière',
  hours: 'Lun – Ven · 9h00 – 18h30',
}

export const DELIVERY_RANGES = [
  {
    type: 'Landing page conversion (1 page)',
    range: '10 à 15 jours ouvrés',
    detail: 'Offre packagée dès 699 € HT — brief, maquette UX/UI, dev Next.js, SEO et mise en ligne.',
  },
  {
    type: 'Site vitrine professionnel (5–8 pages)',
    range: '3 à 4 semaines',
    detail: 'Identité visuelle sur mesure, pages services, formulaire devis, SEO local et formation.',
  },
  {
    type: 'Site corporate & multi-services (10+ pages)',
    range: '4 à 6 semaines',
    detail: 'Architecture complète, maillage SEO local multi-villes, études de cas et haute performance.',
  },
  {
    type: 'Catalogue B2B / E-commerce / Auto',
    range: '5 à 8 semaines',
    detail: 'Fiches produits ou véhicules, filtres dynamiques AJAX, back-office de gestion simple.',
  },
  {
    type: 'Refonte complète de site existant',
    range: '4 à 8 semaines',
    detail: 'Audit de l\'existant, modernisation UX/UI, migration SEO sans perte de trafic (redirections 301).',
  },
  {
    type: 'Application Web, SaaS & CRM Métier',
    range: '8 à 14 semaines (MVP)',
    detail: 'Espace client, moteur de réservation, tableau de bord admin et automatisations sur mesure.',
  },
]

export const TECH_STACK_GROUPS = [
  {
    label: 'Front-end & Design',
    items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'HTML5 / CSS3', 'Framer Motion', 'Figma UX/UI'],
  },
  {
    label: 'CMS & Sites Administrables',
    items: ['WordPress Sur-Mesure', 'Headless CMS', 'Back-office personnalisé', 'WooCommerce / Catalogues'],
  },
  {
    label: 'Back-end & Outils Métier',
    items: ['Node.js', 'PHP', 'API REST', 'PostgreSQL', 'MySQL', 'Intégrations CRM & Paiement (Stripe)'],
  },
  {
    label: 'Performance & SEO',
    items: ['Core Web Vitals 95+', 'Schema.org', 'Google Search Console', 'Google Analytics 4', 'Vercel / Hébergement Pro'],
  },
]

export const LANDING_OFFER = {
  slug: 'landing-page',
  title: 'Landing page haute conversion',
  price: 699,
  tagline: 'Votre site one-page ou landing page sur mesure à 699 € HT',
  headline: 'Une page conçue pour transformer vos visiteurs en appels et demandes de devis.',
  description:
    'Idéal pour lancer une activité, tester une offre commerciale, capter des clients sur Google Ads / Meta ou remplacer un vieux site qui ne convertit pas. Design 100 % sur mesure, ultra-rapide et livré clé en main.',
  includes: [
    'Appel stratégique & cadrage de votre offre en visio (30 min)',
    'Direction artistique & maquette UX/UI adaptée à votre secteur',
    'Développement haute performance responsive (mobile, tablette, desktop)',
    'Formulaire de devis qualifié + bouton d\'appel & WhatsApp',
    'Optimisation vitesse (score 95+) & balises SEO local de base',
    'Mise en ligne sur votre nom de domaine + garantie 30 jours',
  ],
  idealFor: [
    'Artisans, entreprises du BTP, auto-écoles & services locaux',
    'Professions libérales, cabinets médicaux & bien-être',
    'Lancement d\'une nouvelle offre ou campagne publicitaire',
    'Remplacement rapide d\'un site Wix ou WordPress obsolète',
  ],
  deliveryDays: '10 à 15 jours ouvrés',
  options: [
    { name: 'Pages supplémentaires (Services, Réalisations…)', detail: 'À partir de 199 € / page' },
    { name: 'Rédaction persuasive & copywriting SEO', detail: 'À partir de 149 €' },
    { name: 'Pack SEO Local & Google Business Profile', detail: 'Sur devis' },
    { name: 'Hébergement, sécurité & maintenance mensuelle', detail: 'À partir de 49 € / mois' },
  ],
}

export const WORKFLOW_STEPS = [
  {
    num: '01',
    title: 'Audit, Cadrage & Stratégie',
    duration: 'Étape 01',
    desc: 'Analyse de votre activité, de vos concurrents et de votre clientèle cible. Nous définissons l\'arborescence, les arguments commerciaux et le parcours de conversion idéal.',
    deliverables: ['Cahier des charges clair', 'Arborescence & parcours client', 'Planning de livraison garanti'],
  },
  {
    num: '02',
    title: 'Design UX/UI & Maquette sur mesure',
    duration: 'Étape 02',
    desc: 'Création d\'une identité visuelle forte et moderne (zéro template générique). Hiérarchie claire, preuves sociales et appels à l\'action pensés pour le mobile et le desktop.',
    deliverables: ['Maquette visuelle interactive', 'Design system & typographies', 'Validation avant développement'],
  },
  {
    num: '03',
    title: 'Développement Web Haute Performance',
    duration: 'Étape 03',
    desc: 'Intégration sur mesure (Next.js ou WordPress selon votre besoin d\'autonomie). Code propre, rapide, sécurisé, formulaires connectés et compatibilité tous téléphones.',
    deliverables: ['Site 100 % responsive', 'Formulaires & fonctionnalités métier', 'Environnement de prévisualisation'],
  },
  {
    num: '04',
    title: 'Optimisation SEO & Contenus',
    duration: 'Étape 04',
    desc: 'Optimisation pour Google : balisage sémantique Hn, métadonnées, données structurées Schema.org, compression des médias et score PageSpeed 95+.',
    deliverables: ['SEO on-page & local complet', 'Score Google PageSpeed 95+', 'Indexation Search Console'],
  },
  {
    num: '05',
    title: 'Mise en ligne, Formation & Suivi',
    duration: 'Étape 05',
    desc: 'Déploiement sur votre domaine avec certificat SSL, tests finaux et formation vidéo/visio pour gérer votre site en toute autonomie.',
    deliverables: ['Mise en production SSL', 'Formation prise en main', 'Garantie & support post-lancement'],
  },
]

export const CASE_STUDY = {
  client: 'Electrotech 13',
  sector: 'Bâtiment · Électricité & Grands Comptes',
  title: 'Un site corporate qui inspire confiance et génère +40 % de demandes de devis',
  metrics: [
    { value: '+40', suffix: '%', label: 'Demandes de devis' },
    { value: '5.0', suffix: ' ★', label: 'Note Google (142 avis)' },
    { value: '10', suffix: '', label: 'Pages SEO livrées' },
    { value: '5', suffix: ' sem.', label: 'Délai de livraison' },
  ],
  summary:
    'Refonte complète orientée crédibilité et acquisition : mise en valeur des 40 ans d\'expertise, certifications IRVE/RGE, références nationales (Carrefour, Auchan, La Poste) et double tunnel de conversion.',
  context:
    'Électricien marseillais reconnu depuis plus de 40 ans, travaillant aussi bien pour des enseignes nationales que pour des particuliers, mais pénalisé par un ancien site daté qui ne convertissait pas.',
  challenge:
    'Convaincre simultanément les particuliers (dépannage urgent, bornes IRVE, rénovation) et les donneurs d\'ordre tertiaires/industriels sur une même plateforme claire et rapide.',
  solution:
    'Architecture multi-cibles en 10 pages : hero avec preuve sociale immédiate (142 avis 5.0), bandeau grands comptes, pages dédiées par expertise, maillage SEO local Marseille/13 et prise de contact directe.',
  deliveryTime: '5 semaines',
  pages: [
    'Accueil', 'Nos services', 'Dépannage 24h', 'Rénovation électrique',
    'Bornes IRVE', 'Clients & références', 'Certifications', 'Recrutement', 'Devis gratuit', 'Contact',
  ],
  features: [
    'Hero haute conversion avec preuve sociale Google (142 avis)',
    'Mise en avant des grands comptes (Carrefour, Auchan, La Poste…)',
    'Pages services segmentées Particuliers & Professionnels',
    'Valorisation des qualifications IRVE & RGE',
    'Formulaire de devis rapide + Click-to-Call mobile persistant',
    'Maillage SEO local Marseille & Bouches-du-Rhône',
  ],
  techStack: {
    frontend: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'HTML5 / CSS3'],
    backend: ['Node.js', 'API Routes Next.js'],
    tools: ['Vercel', 'Google Search Console', 'Google Business Profile', 'Git'],
  },
  url: 'https://electrotech-sud.fr/',
  image: '/screenshots/electrotech13.png',
  mockupImage: '/mockups/electrotech-laptop.png',
  slug: 'electrotech-13',
}

export const SERVICES = [
  {
    slug: 'site-web',
    num: '01',
    title: 'Création de Sites Web & Vitrines',
    shortDesc: 'Sites vitrines, corporate et landing pages conçus pour convertir vos visiteurs en clients.',
    desc: 'Nous créons des sites web modernes, ultra-rapides et pensés pour la vente. Fini les sites brochures passifs : chaque page est structurée pour asseoir votre crédibilité et générer des appels ou demandes de devis.',
    longDesc:
      'Votre site web est votre meilleur commercial 24h/24. Nous concevons une identité visuelle sur mesure, rédigeons des arguments qui rassurent vos prospects (preuves sociales, réalisations, garanties) et développons sur WordPress (autonomie totale) ou Next.js (vitesse maximale).',
    deliveryRange: '2 à 5 semaines — selon le nombre de pages',
    tags: ['Site Vitrine', 'Site Corporate', 'Next.js', 'WordPress', 'Mobile-First'],
    techStack: {
      frontend: ['Next.js', 'React', 'Tailwind CSS', 'HTML5', 'CSS3', 'TypeScript'],
      backend: ['Node.js', 'PHP', 'WordPress'],
      cms: ['WordPress sur-mesure', 'Back-office simplifié', 'Headless CMS'],
      tools: ['Vercel', 'Hostinger Pro', 'Google Analytics 4', 'Search Console'],
    },
    scope: ['Direction artistique & maquette UX/UI', 'Pages services & réalisations détaillées', 'Formulaires de devis & Click-to-Call', 'Optimisation mobile & vitesse 95+', 'SEO on-page & local inclus', 'Mise en ligne & formation équipe'],
    highlights: ['Design 100 % sur mesure', 'Parcours pensé pour la prise de contact', 'Chargement instantané sur mobile', 'Formation à l\'administration incluse'],
    benefits: ['Image haut de gamme qui rassure immédiatement', 'Hausse directe des demandes de devis et appels', 'Positionnement fort face à vos concurrents locaux'],
    forWho: 'PME, entreprises du BTP, cabinets médicaux/libéraux, auto-écoles, conciergeries, commerces',
  },
  {
    slug: 'refonte-site',
    num: '02',
    title: 'Refonte de Site & Modernisation',
    shortDesc: 'Transformez un site vieillissant en une machine à prospects, sans perdre votre SEO.',
    desc: 'Votre site actuel fait daté, charge lentement sur mobile ou ne reflète plus la qualité réelle de votre entreprise ? Nous reprenons tout de zéro : nouvelle image, nouveau parcours client et migration SEO sécurisée.',
    longDesc:
      'Une refonte réussie double souvent le taux de prise de contact à trafic égal. Nous auditons votre site actuel, conservons vos positions Google acquises grâce à un plan de redirections 301 strict, et déployons une nouvelle plateforme moderne qui inspire immédiatement confiance.',
    deliveryRange: '3 à 6 semaines — selon la taille du site existant',
    tags: ['Refonte UX/UI', 'Migration SEO 301', 'Modernisation', 'CRO Conversion', 'Performance'],
    techStack: {
      frontend: ['Next.js', 'React', 'Tailwind CSS', 'HTML5 / CSS3'],
      backend: ['Node.js', 'PHP', 'WordPress'],
      cms: ['Refonte WordPress', 'Migration vers Next.js'],
      tools: ['Audit SEO', 'Plan de redirections 301', 'Google Search Console', 'PageSpeed'],
    },
    scope: ['Audit complet de l\'ancien site', 'Nouvelle direction artistique & UX', 'Restructuration des pages services', 'Migration des contenus & URLs (zéro perte SEO)', 'Accélération du temps de chargement', 'Suivi post-bascule 30 jours'],
    highlights: ['Diagnostic avant/après chiffré', 'Saut qualitatif immédiat d\'image de marque', 'Préservation et boost du référencement Google', 'Parcours mobile entièrement repensé'],
    benefits: ['Taux de conversion multiplié', 'Crédibilité retrouvée auprès des gros clients', 'Temps de chargement divisé par 3'],
    forWho: 'Entreprises avec un site de plus de 3 ans, sites Wix/WordPress lents ou non adaptés au mobile',
  },
  {
    slug: 'referencement-seo',
    num: '03',
    title: 'Référencement SEO & Visibilité Locale',
    shortDesc: 'Dominez Google sur votre métier et votre zone géographique pour capter des clients.',
    desc: 'Être en première page de Google quand un client cherche votre service dans votre ville : c\'est le levier le plus rentable à long terme. Nous optimisons votre technique, vos contenus et votre fiche Google Business.',
    longDesc:
      'Nous construisons une véritable stratégie d\'acquisition organique : structure technique irréprochable, pages ciblées par service et par ville (Marseille, Aix, PACA ou national), données structurées Schema.org et optimisation de votre présence locale sur Google Maps.',
    deliveryRange: 'Fondations en 1 à 2 semaines — suivi mensuel continu',
    tags: ['SEO Local', 'Google Business', 'Première Page', 'Contenu SEO', 'Core Web Vitals'],
    techStack: {
      frontend: ['HTML5 sémantique', 'Schema.org JSON-LD', 'Core Web Vitals 95+'],
      backend: ['Sitemap XML dynamique', 'Robots.txt', 'Architecture en silos'],
      tools: ['Google Search Console', 'Google Business Profile', 'Semrush / Ahrefs', 'PageSpeed Insights'],
    },
    scope: ['Audit SEO technique & concurrentiel', 'Optimisation des balises & du maillage interne', 'Création de pages locales à forte conversion', 'Optimisation fiche Google Business Profile', 'Stratégie de contenus & mots-clés', 'Reporting mensuel des positions'],
    highlights: ['Ciblage des mots-clés à intention d\'achat', 'Expertise forte en SEO local & régional', 'Optimisation technique PageSpeed 95+', 'Résultats durables sans dépendre de la pub'],
    benefits: ['Flux régulier de prospects gratuits via Google', 'Visibilité maximale sur Google Maps et mobile', 'Rentabilité supérieure à la publicité payante'],
    forWho: 'Artisans, BTP, garages, cliniques/cabinets, auto-écoles, PME régionales et nationales',
  },
  {
    slug: 'creation-saas',
    num: '04',
    title: 'Catalogues B2B, Marketplaces & SaaS',
    shortDesc: 'Plateformes catalogue, moteurs de réservation et applications web sur mesure.',
    desc: 'Besoin de plus qu\'un site vitrine ? Nous développons des catalogues véhicules/produits avec filtres avancés, des sites avec moteur de réservation (hôtels, location, auto-écoles) et des plateformes SaaS complètes.',
    longDesc:
      'De la marketplace B2B poids lourds (Attal P.L.) au moteur de réservation hôtelière connecté PMS (HôtelOS 360) en passant par la gestion locative de flotte (Keryaloc), nous concevons des plateformes web robustes qui automatisent votre activité et facilitent l\'achat ou la réservation en ligne.',
    deliveryRange: '5 à 12 semaines — selon les modules fonctionnels',
    tags: ['Catalogue B2B', 'Réservation en ligne', 'SaaS Métier', 'Espace Client', 'Next.js / Node.js'],
    techStack: {
      frontend: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
      backend: ['Node.js', 'PHP / WordPress Custom', 'PostgreSQL', 'MySQL', 'API REST'],
      tools: ['Stripe', 'Filtres AJAX', 'Webhooks', 'Vercel / VPS'],
    },
    scope: ['Catalogue dynamique avec filtres multicritères', 'Moteur de réservation ou demande de cotation', 'Espace client / Espace élève sécurisé', 'Back-office simple pour gérer votre stock/planning', 'Paiement en ligne ou génération de devis', 'Documentation & formation complète'],
    highlights: ['Expérience utilisateur fluide même sur gros catalogue', 'Back-office ultra-simple pour vos équipes', 'Architecture évolutive et sécurisée', 'Connexion possible à vos outils existants'],
    benefits: ['Automatisation des réservations et demandes B2B', 'Gain de temps quotidien sur la gestion du stock', 'Expérience client digne des grands portails'],
    forWho: 'Concessions & négociants auto/PL, loueurs, hôtels, centres de formation, startups SaaS',
  },
  {
    slug: 'crm-sur-mesure',
    num: '05',
    title: 'Outils Métier, Intranets & CRM',
    shortDesc: 'Digitalisez votre suivi commercial, vos chantiers et votre gestion interne.',
    desc: 'Remplacez vos fichiers Excel dispersés par un outil web taillé exactement pour votre façon de travailler : suivi des demandes de devis, portail client chantier, gestion de flotte ou pipeline commercial.',
    longDesc:
      'Les logiciels standards du marché sont souvent trop complexes ou mal adaptés à votre métier. Nous développons votre propre outil interne accessible sur ordinateur et mobile : uniquement les écrans, automatisations et tableaux de bord dont votre équipe a réellement besoin.',
    deliveryRange: '6 à 12 semaines — développement agile par étapes',
    tags: ['CRM Métier', 'Portail Client', 'Suivi Chantier / Flotte', 'Automatisation', 'Dashboard'],
    techStack: {
      frontend: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
      backend: ['Node.js', 'API REST', 'PostgreSQL', 'Automatisations'],
      tools: ['Notifications Email/SMS', 'Génération PDF', 'Git', 'Cloud sécurisé'],
    },
    scope: ['Centralisation des prospects et devis du site web', 'Portail client (suivi de dossier, factures, documents)', 'Tableaux de bord et statistiques en temps réel', 'Relances et notifications automatisées', 'Gestion des accès par rôle (direction, commercial, terrain)', 'Déploiement sécurisé & formation'],
    highlights: ['100 % adapté à votre vocabulaire et vos process', 'Zéro abonnement par utilisateur hors de prix', 'Connecté directement à votre site web', 'Prise en main immédiate par vos équipes'],
    benefits: ['Aucune demande client oubliée', 'Heures d\'administration économisées chaque semaine', 'Vision claire de votre chiffre d\'affaires'],
    forWho: 'PME en croissance, entreprises BTP, agences de services, gestionnaires de parc',
  },
  {
    slug: 'application-pwa',
    num: '06',
    title: 'Applications Web & Mobiles (PWA)',
    shortDesc: 'Applications installables sur smartphone pour vos clients ou vos équipes terrain.',
    desc: 'Offrez une expérience mobile native installable directement sur l\'écran d\'accueil iPhone et Android — réservation rapide, espace élève/patient, suivi d\'intervention ou application métier terrain.',
    longDesc:
      'Grâce à la technologie PWA (Progressive Web App), vous disposez d\'une application mobile rapide, dotée de notifications et d\'un accès instantané, sans subir les délais de validation ni les commissions de 30 % des stores Apple et Google.',
    deliveryRange: '5 à 10 semaines — selon fonctionnalités mobiles',
    tags: ['Application Mobile', 'PWA', 'iOS & Android', 'Notifications', 'Terrain'],
    techStack: {
      frontend: ['React', 'Next.js', 'TypeScript', 'PWA Service Workers'],
      backend: ['Node.js', 'API REST', 'Synchronisation temps réel', 'PostgreSQL'],
      tools: ['Push Notifications', 'Mode hors-ligne', 'Vercel'],
    },
    scope: ['Application installable en 1 clic sur mobile', 'Interface tactile fluide type app native', 'Espace personnel connecté (client, élève, technicien)', 'Notifications et alertes en temps réel', 'Mode hors-connexion pour le terrain', 'Mises à jour instantanées'],
    highlights: ['Compatible iOS, Android et Desktop avec un seul code', 'Pas de commission App Store / Google Play', 'Idéal pour fidéliser vos clients ou équiper vos équipes', 'Maintenance centralisée ultra-rapide'],
    benefits: ['Accessibilité immédiate dans la poche de vos clients', 'Coût divisé par 2 face au développement natif double', 'Image technologique moderne et innovante'],
    forWho: 'Services à domicile, auto-écoles, conciergeries, hôtellerie, équipes techniques terrain',
  },
]

export const EXPERTISE_PILLARS = [
  {
    icon: '◆',
    title: 'Design qui inspire confiance',
    desc: 'En 3 secondes, un visiteur juge le sérieux de votre entreprise. Nos sites projettent une image solide, moderne et supérieure à vos concurrents.',
  },
  {
    icon: '◇',
    title: 'Obsession de la conversion',
    desc: 'Un beau site doit surtout rapporter des clients : parcours clair, preuves sociales, appels à l\'action visibles et formulaires sans friction.',
  },
  {
    icon: '○',
    title: 'Clé en main & Transparent',
    desc: 'Pas de jargon incompréhensible : délais annoncés dès le départ, prix clairs, démonstrations régulières et accompagnement même après la mise en ligne.',
  },
]

export const RESULTS = [
  { value: 40, suffix: '%', label: 'Demandes de devis', note: 'Hausse moyenne constatée après refonte complète & optimisation des parcours' },
  { value: 95, suffix: '/100', label: 'Score Google PageSpeed', note: 'Sites ultra-rapides sur mobile et desktop pour maximiser le SEO et la conversion' },
  { value: 35, suffix: '%', label: 'Visibilité Google Locale', note: 'Progression organique sur les requêtes métiers et géolocalisées en quelques mois' },
  { value: 100, suffix: '%', label: 'Propriété & Autonomie', note: 'Code propre, accès complets et formation pour gérer vos contenus librement' },
]

export const STATS = [
  { value: 25, suffix: '+', label: 'Sites & plateformes livrés' },
  { value: 100, suffix: '%', label: 'Clients satisfaits' },
  { value: 95, suffix: '+', label: 'Score PageSpeed moyen' },
  { value: 24, suffix: 'h', label: 'Réactivité & support' },
]

export const PROCESS = [
  { num: '01', title: 'Audit & Stratégie', desc: 'Analyse de votre positionnement, de vos concurrents et définition d\'une structure de site orientée prise de contact.' },
  { num: '02', title: 'Direction Artistique UX/UI', desc: 'Maquettes sur mesure qui valorisent votre savoir-faire et rassurent immédiatement vos futurs clients.' },
  { num: '03', title: 'Développement & SEO', desc: 'Intégration haute performance (Next.js ou WordPress), optimisation mobile et référencement Google.' },
  { num: '04', title: 'Mise en ligne & Croissance', desc: 'Déploiement sécurisé, formation à la prise en main et suivi des performances de conversion.' },
]

export const TESTIMONIALS = [
  {
    quote: 'Notre nouveau site corporate reflète enfin nos 40 ans d\'expertise et nos références grands comptes. Nous recevons de nouvelles demandes de devis qualifiées chaque semaine.',
    author: 'Direction Electrotech 13',
    role: 'Entreprise d\'électricité & IRVE — Marseille',
    type: 'Site Corporate & SEO Local',
    rating: 5,
  },
  {
    quote: 'Une direction artistique au-dessus de tout ce qu\'on voyait dans notre secteur. Les patients nous disent régulièrement que c\'est la qualité et la clarté du site qui les ont décidés à réserver.',
    author: 'Fondateur — Cupping Room',
    role: 'Centre de soins & bien-être — Marseille',
    type: 'Site Vitrine & Réservation',
    rating: 5,
  },
  {
    quote: 'Équipe ultra-réactive qui a su structurer notre catalogue véhicules et nos prestations atelier sur une seule plateforme claire. Les prises de rendez-vous en ligne ont décollé.',
    author: 'Gérant — Secteur Automobile',
    role: 'Garage, Carrosserie & Négoce PACA',
    type: 'Site Multi-Services & Catalogue',
    rating: 5,
  },
]

export const FAQ = [
  {
    category: 'Création de site',
    question: 'Combien de temps faut-il pour créer ou refondre mon site web ?',
    answer: 'Tout dépend de l\'envergure : comptez 10 à 15 jours ouvrés pour une Landing Page (offre 699 €), 3 à 4 semaines pour un site vitrine complet (5 à 8 pages), et 4 à 6 semaines pour un site corporate multi-services ou un catalogue avec filtres. Un planning précis vous est remis dès le premier rendez-vous.',
  },
  {
    category: 'Référencement SEO',
    question: 'Mon site sera-t-il bien référencé sur Google ?',
    answer: 'Oui. Chaque site que nous livrons intègre nativement les meilleures pratiques SEO : temps de chargement ultra-rapide (95+ sur Google PageSpeed), balisage sémantique Hn, données structurées Schema.org et optimisation pour les recherches locales (ex. votre métier + votre ville). Nous proposons également un accompagnement SEO mensuel pour dominer votre marché.',
  },
  {
    category: 'Technologies',
    question: 'Utilisez-vous WordPress ou du développement sur mesure (Next.js) ?',
    answer: 'Nous maîtrisons les deux et choisissons la technologie la plus rentable pour vous : Next.js / React pour une vitesse foudroyante, une sécurité totale et un design sans aucune limite ; ou WordPress sur-mesure lorsque vous avez besoin de publier quotidiennement des annonces, des articles ou un catalogue produits.',
  },
  {
    category: 'Offre 699 €',
    question: 'Que comprend exactement l\'offre Landing Page à 699 € HT ?',
    answer: 'C\'est une offre clé en main idéale pour démarrer vite ou lancer une campagne : brief stratégique, design sur mesure (pas de thème préfabriqué), développement responsive mobile/desktop, formulaire de devis et bouton WhatsApp/Appel, optimisation SEO de base, mise en ligne sur votre domaine et 30 jours de support.',
  },
  {
    category: 'Autonomie',
    question: 'Le site m\'appartient-il à 100 % après la livraison ?',
    answer: 'Totalement. Contrairement aux agences qui vous enferment dans des contrats de location mensuels sur 48 mois, vous êtes propriétaire à 100 % de votre site, de votre nom de domaine et de vos contenus dès la livraison.',
  },
  {
    category: 'Accompagnement',
    question: 'Vous occupez-vous aussi des textes, des photos et de l\'hébergement ?',
    answer: 'Oui ! Nous vous accompagnons sur la structure commerciale de vos textes (copywriting orienté conversion), la sélection ou la mise en valeur de vos visuels/chantiers, ainsi que la configuration complète de votre nom de domaine et de votre hébergement haute performance.',
  },
  {
    category: 'Contact & Devis',
    question: 'Comment démarrer ou obtenir un chiffrage précis ?',
    answer: 'Contactez-nous via le formulaire ou directement sur WhatsApp. En 15 minutes d\'échange, nous comprenons votre besoin et vous envoyons une proposition détaillée avec tarifs fixes, livrables et délais garantis sous 24h.',
  },
]

export const MARQUEE_ITEMS = [
  'Sites Vitrines & Corporate',
  'Refonte UX/UI',
  'Référencement SEO Local',
  'Next.js & React',
  'WordPress Sur-Mesure',
  'Catalogues B2B & Auto',
  'Moteurs de Réservation',
  'Landing Page Conversion',
  'Score PageSpeed 95+',
  'Applications & SaaS Métier',
]

export const AGENCY = {
  title: 'L\'agence web qui transforme votre présence en ligne en levier commercial',
  description:
    'Basée à Marseille et intervenant dans toute la France, TE3COMS conçoit des sites web à forte identité visuelle, des refontes orientées conversion et des plateformes métier sur mesure. Plus de 25 réalisations livrées dans le BTP, la santé, l\'automobile, l\'hôtellerie et les services.',
  values: [
    { title: 'Excellence Visuelle & UX', desc: 'Chaque site est conçu sur mesure pour valoriser votre image de marque et vous démarquer nettement de vos concurrents.' },
    { title: 'Performance & SEO', desc: 'Vitesse de chargement maximale, structure pensée pour Google et parcours optimisés pour générer des appels et des devis.' },
    { title: 'Proximité & Réactivité', desc: 'Un interlocuteur dédié, des délais respectés et un accompagnement durable après la mise en ligne.' },
  ],
}
