import { MarketplaceProject } from '@/types/marketplace'

export const MARKETPLACE_PROJECTS: MarketplaceProject[] = [
  {
    id: 1,
    slug: 'fc-aixois',
    name: 'Football Club Aixois',
    category: 'Sport & Athlètes',
    projectType: 'Site Officiel Club & Médias',
    status: 'live',
    featured: true,
    highlightMetric: 'Site officiel du FC Aixois',
    shortDesc: 'Site officiel du Football Club Aixois (District Provence) — actualités, calendrier des matchs, présentation du club, espace partenaires et recrutement.',
    fullDesc:
      'Conception du site officiel du Football Club Aixois, la fierté d\'Aix-en-Provence. Une plateforme moderne et immersive aux couleurs du club (rouge & noir) réunissant toute la vie sportive, les résultats, les médias et l\'écosystème partenaires.',
    context:
      'Le Football Club Aixois souhaitait une vitrine officielle moderne pour fédérer ses licenciés, ses supporters et ses sponsors locaux autour du projet sportif du club.',
    challenge:
      'Structurer de nombreux contenus (équipes, saison, calendrier, partenaires, actualités, galerie médias) dans une interface percutante, ultra-lisible sur mobile les jours de match.',
    solution:
      'Hero plein écran immersif sur le terrain, navigation claire par rubriques (Actualité, Club, Projet, Saison, Partenariat, Médias), bouton d\'engagement rapide « Rejoindre le club » et fiches partenaires.',
    deliveryTime: '4 semaines',
    pages: [
      'Accueil', 'Actualités', 'Le Club & Histoire', 'Projet Sportif',
      'Saison & Calendrier', 'Partenariat & Sponsors', 'Galerie Médias', 'Rejoindre le club', 'Contact',
    ],
    features: [
      'Identité visuelle forte aux couleurs du FC Aixois',
      'Calendrier de la saison & suivi des rencontres',
      'Espace dédié aux sponsors et partenaires du club',
      'Actualités & galerie photos/vidéos des équipes',
      'Parcours d\'inscription « Rejoindre le club »',
      'Design 100 % responsive pensé pour les smartphones',
    ],
    stack: ['Next.js', 'React', 'Tailwind CSS', 'Site Officiel', 'SEO Local'],
    techStack: {
      frontend: ['HTML5', 'CSS3', 'React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
      backend: ['Node.js', 'CMS Administrable'],
      tools: ['Vercel', 'Google Search Console', 'Google Analytics', 'Git'],
    },
    results: [
      { value: 'Officiel', label: 'Portail du FC Aixois' },
      { value: '9', label: 'Sections & modules' },
      { value: '4 sem.', label: 'Délai de livraison' },
      { value: '98/100', label: 'Performance mobile' },
    ],
    demoUrl: 'https://fc-aixois.fr/',
    isExternalLive: true,
    accentColor: '#E11D48',
    screenshot: '/screenshots/fc-aixois.jpg',
  },
  {
    id: 2,
    slug: 'kays-yakhlef',
    name: 'Kays Yakhlef',
    category: 'Sport & Athlètes',
    projectType: 'Site Athlète & Dossier Sponsors',
    status: 'live',
    featured: true,
    highlightMetric: 'Champion d’Europe WAKO · Équipe de France',
    shortDesc: 'Site officiel de Kays Yakhlef, champion français de kickboxing et membre de l\'Équipe de France (F2A Aix) — palmarès, galerie et espace sponsors.',
    fullDesc:
      'Direction artistique éditoriale et immersive pour Kays Yakhlef, jeune champion d\'Europe WAKO de kickboxing formé à la Fighting Arts Academy (F2A) d\'Aix-en-Provence et sélectionné en Équipe de France FFKMDA.',
    context:
      'Athlète de haut niveau ayant besoin d\'une plateforme professionnelle pour valoriser son parcours, ses titres européens/nationaux et attirer des sponsors et partenaires.',
    challenge:
      'Créer un impact visuel immédiat digne des plus grands athlètes : mettre en scène les combats, les médailles et l\'engagement quotidien tout en offrant un point de contact direct pour les sponsors.',
    solution:
      'Mise en page spectaculaire en colonnes verticales interactives (Carrière, Champion d\'Europe, Équipe de France, Fighting Arts Academy), galerie média haute définition, palmarès détaillé et page Sponsors.',
    deliveryTime: '3 semaines',
    pages: [
      'Accueil', 'Boxe Aix (F2A)', 'Palmarès & Titres', 'Galerie Médias',
      'Parcours & Carrière', 'Espace Sponsors', 'Contact & Instagram',
    ],
    features: [
      'Hero éditorial en 4 panneaux verticaux interactifs',
      'Mise en valeur du titre de Champion d\'Europe WAKO & Équipe de France',
      'Galerie photos de compétition et d\'entraînement',
      'Dossier et prise de contact dédiés aux sponsors',
      'Connexion directe avec la communauté Instagram',
    ],
    stack: ['Next.js', 'React', 'Direction Artistique', 'Tailwind CSS', 'Branding'],
    techStack: {
      frontend: ['HTML5', 'CSS3', 'React', 'Next.js', 'Tailwind CSS'],
      backend: ['Node.js'],
      tools: ['Vercel', 'SEO Athlète', 'Git'],
    },
    results: [
      { value: '3 sem.', label: 'Délai de livraison' },
      { value: '7', label: 'Sections sur mesure' },
      { value: '100%', label: 'Direction artistique' },
      { value: 'Sponsors', label: 'Parcours dédié' },
    ],
    demoUrl: 'https://kays-yakhlef.fr/',
    isExternalLive: true,
    accentColor: '#EF4444',
    screenshot: '/screenshots/kays-yakhlef.jpg',
  },
  {
    id: 3,
    slug: 'electrotech-13',
    name: 'Electrotech 13',
    category: 'Bâtiment & Énergie',
    projectType: 'Site Corporate & SEO Local',
    status: 'live',
    featured: true,
    highlightMetric: '+40% de demandes de devis',
    shortDesc: 'Site corporate multi-services pour un électricien historique (40+ ans) — références grands comptes, certifications IRVE et génération de devis.',
    fullDesc:
      'Refonte corporate complète pour un électricien marseillais historique. Mise en avant des 40 ans d\'expérience, références grands comptes (Carrefour, Auchan, La Poste), certifications IRVE et parcours devis/appel optimisé.',
    context:
      'Entreprise BTP reconnue localement mais avec un site daté qui ne reflétait pas son niveau d\'expertise ni ses références nationales.',
    challenge:
      'Rassurer à la fois les particuliers (dépannage, rénovation) et les donneurs d\'ordre (chantiers, maintenance). Afficher la crédibilité sans surcharger.',
    solution:
      'Hero percutant avec preuve sociale (142 avis Google), pages services structurées, bandeau logos clients, timeline 40 ans et double CTA (devis gratuit / appel immédiat).',
    deliveryTime: '5 semaines',
    pages: [
      'Accueil', 'Nos services', 'Dépannage 24h', 'Rénovation électrique',
      'Bornes IRVE', 'Clients & références', 'Certifications', 'Recrutement', 'Devis gratuit', 'Contact',
    ],
    features: [
      'Hero avec preuve sociale (142 avis Google 5.0)',
      'Logos grands comptes (Carrefour, Auchan, La Poste)',
      'Pages services dédiées par typologie B2B / B2C',
      'Certifications IRVE / RGE mises en valeur',
      'Formulaire devis rapide + click-to-call mobile',
      'Architecture SEO local Marseille & PACA',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'SEO Local'],
    techStack: {
      frontend: ['HTML5', 'CSS3', 'React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
      backend: ['Node.js', 'API Routes Next.js'],
      tools: ['Vercel', 'Google Analytics', 'Google Business', 'Git'],
    },
    results: [
      { value: '+40%', label: 'Demandes de devis' },
      { value: '5.0 ★', label: 'Note Google (142 avis)' },
      { value: '10', label: 'Pages livrées' },
      { value: '5 sem.', label: 'Délai de livraison' },
    ],
    demoUrl: 'https://electrotech-sud.fr/',
    isExternalLive: true,
    accentColor: '#0EA5E9',
    screenshot: '/screenshots/electrotech13.png',
    mockupImage: '/mockups/electrotech-laptop.png',
  },
  {
    id: 4,
    slug: 'electrotech-enr',
    name: 'Electrotech ENR',
    category: 'Bâtiment & Énergie',
    projectType: 'Site Vitrine & Acquisition Leads',
    status: 'live',
    featured: true,
    highlightMetric: '+50% de demandes d’étude solaire',
    shortDesc: 'Site dédié aux énergies renouvelables (panneaux solaires & bornes IRVE) — certifications RGE, réalisations et génération de leads qualifiés.',
    fullDesc:
      'Site orienté ENR (énergies renouvelables) pour un installateur spécialisé panneaux solaires et bornes IRVE. Argumentaire technique accessible, certifications mises en avant et parcours devis gratuit.',
    context:
      'Extension de l\'activité Electrotech vers le solaire photovoltaïque, avec un positionnement distinct de l\'électricité générale classique.',
    challenge:
      'Expliquer des offres techniques (photovoltaïque, autoconsommation, IRVE) de façon claire pour un particulier ou une PME tout en rassurant sur les certifications RGE.',
    solution:
      'Pages pédagogiques par solution (solaire, borne, rénovation énergétique), formulaire de qualification rapide, logos certifications RGE/QualiPV et cas clients chiffrés.',
    deliveryTime: '4 semaines',
    pages: ['Accueil', 'Panneaux solaires', 'Bornes de recharge IRVE', 'Autoconsommation', 'Certifications RGE', 'Nos chantiers', 'Étude & Devis gratuit', 'Contact'],
    features: [
      'Pages solutions ENR orientées conversion',
      'Mise en avant des certifications RGE / QualiPV / IRVE',
      'Galerie de chantiers solaires réalisés en PACA',
      'Formulaire d\'étude solaire multi-étapes',
      'SEO local « installateur panneaux solaires Marseille »',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'SEO Local', 'Leadgen'],
    techStack: {
      frontend: ['HTML5', 'CSS3', 'React', 'Next.js', 'Tailwind CSS', 'TypeScript'],
      backend: ['Node.js', 'API Routes'],
      tools: ['Vercel', 'Google Search Console', 'Google Business', 'Git'],
    },
    results: [
      { value: '+50%', label: 'Demandes d\'étude ENR' },
      { value: '4 sem.', label: 'Délai de livraison' },
      { value: '8', label: 'Pages livrées' },
      { value: '96/100', label: 'Score PageSpeed' },
    ],
    demoUrl: 'https://electrotechenr.fr/',
    isExternalLive: true,
    accentColor: '#16A34A',
    screenshot: '/screenshots/electrotechenr.png',
  },
  {
    id: 5,
    slug: 'kadely-conseils',
    name: 'Kadély Conseils',
    category: 'Corporate & Conseil',
    projectType: 'Site Cabinet de Gestion & Pilotage',
    status: 'live',
    featured: true,
    highlightMetric: '98% de satisfaction clients',
    shortDesc: 'Site corporate élégant pour Kadély Conseils — externalisation administrative, suivi des dépenses/recettes, planification et prise de RDV.',
    fullDesc:
      'Conception du site web de Kadély Conseils, cabinet spécialisé dans la gestion administrative, la planification et le pilotage d\'activité sur mesure pour les entreprises et dirigeants.',
    context:
      'Cabinet de conseil et d\'accompagnement administratif qui souhaitait une image haut de gamme (bleu marine profond & or sablé) pour inspirer immédiatement confiance aux dirigeants de PME.',
    challenge:
      'Clarifier les 4 piliers de l\'offre (Dépenses, Recettes, Planification, Pilotage) et faciliter la prise de rendez-vous ou la demande de devis rapide via WhatsApp.',
    solution:
      'Design éditorial lumineux et statutaire, cartes de services synthétiques, présentation des formules sur mesure, bloc d\'engagement fort (+98% de satisfaction) et widget de demande WhatsApp / Devis.',
    deliveryTime: '3 semaines',
    pages: [
      'Accueil', 'Nos Services (Dépenses, Recettes, Planification, Pilotage)',
      'Nos Formules', 'À propos', 'Actualités', 'Prendre RDV & Contact',
    ],
    features: [
      'Identité visuelle statutaire (Marine & Or) adaptée au conseil B2B',
      'Présentation structurée des 4 pôles de gestion',
      'Parcours de prise de rendez-vous en ligne',
      'Widget de contact direct WhatsApp / Devis',
      'Architecture responsive optimisée pour les dirigeants',
    ],
    stack: ['Next.js', 'React', 'Tailwind CSS', 'Site Corporate B2B', 'SEO'],
    techStack: {
      frontend: ['HTML5', 'CSS3', 'React', 'Next.js', 'Tailwind CSS'],
      backend: ['Node.js'],
      tools: ['Hostinger', 'Google Analytics', 'Git'],
    },
    results: [
      { value: '+98%', label: 'Satisfaction client' },
      { value: '3 sem.', label: 'Délai de livraison' },
      { value: '6', label: 'Pages & modules' },
      { value: 'B2B', label: 'Positionnement conseil' },
    ],
    demoUrl: 'https://olive-quetzal-411043.hostingersite.com/',
    isExternalLive: true,
    accentColor: '#D4AF37',
    screenshot: '/screenshots/kadely-conseils.jpg',
  },
  {
    id: 6,
    slug: 'renova-papers',
    name: 'Renova Papers',
    category: 'Industrie & Marques',
    projectType: 'Site Marque Industrielle & Catalogue Export',
    status: 'live',
    featured: true,
    highlightMetric: '14 références · B2C & Gamme HoReCa',
    shortDesc: 'Vitrine internationale multilingue pour Renova Papers (Dolce & Rinovex) — catalogue produits 100% pure cellulose, normes ISO & export.',
    fullDesc:
      'Création du site vitrine et catalogue produits de Renova Papers, fabricant de produits d\'hygiène en ouate de pure cellulose (gammes Dolce, Rinovex, Fluffy, Absorba) destinés aux familles et aux professionnels HoReCa.',
    context:
      'Industriel disposant de 14 références phares qui souhaitait valoriser la qualité de sa fabrication, ses normes ISO et développer ses partenariats de distribution et d\'export.',
    challenge:
      'Mettre en scène les packagings produits de manière ultra-propre et lumineuse, tout en s\'adressant à la fois aux consommateurs et aux acheteurs B2B / Export en plusieurs langues (FR / AR).',
    solution:
      'Hero visuel mettant en valeur toute la gamme de produits, filtres par collection (Dolce, Rinovex), page dédiée Export & ISO, sélecteur multilingue et bouton de contact direct WhatsApp commercial.',
    deliveryTime: '5 semaines',
    pages: [
      'Accueil', 'Catalogue Produits (14 références)', 'Gammes Dolce & Rinovex',
      'Galerie & Unité de production', 'Conseils', 'Export & Certifications ISO', 'À propos', 'Contact',
    ],
    features: [
      'Mise en scène 3D/HD des gammes produits (Fluffy, Absorba, Dolce, Rinovex)',
      'Segmentation Famille (B2C) & Professionnels HoReCa (B2B)',
      'Section Export & conformité ISO pour les distributeurs internationaux',
      'Interface multilingue Français / Arabe',
      'Contact commercial instantané via WhatsApp',
    ],
    stack: ['Next.js', 'React', 'Multilingue FR/AR', 'Catalogue Produits', 'B2B Export'],
    techStack: {
      frontend: ['HTML5', 'CSS3', 'React', 'Next.js', 'Tailwind CSS'],
      backend: ['Node.js', 'PHP'],
      tools: ['Hostinger', 'SEO International', 'Git'],
    },
    results: [
      { value: '14', label: 'Références en catalogue' },
      { value: 'FR / AR', label: 'Site multilingue' },
      { value: '5 sem.', label: 'Délai de livraison' },
      { value: 'ISO', label: 'Page Export & Qualité' },
    ],
    demoUrl: 'https://lightskyblue-wren-708303.hostingersite.com/',
    isExternalLive: true,
    accentColor: '#DB2777',
    screenshot: '/screenshots/renova-papers.jpg',
  },
  {
    id: 7,
    slug: 'couvreurpro',
    name: 'CouvreurPro PACA',
    category: 'Bâtiment & Énergie',
    projectType: 'Site Artisan BTP & SEO Local',
    status: 'live',
    featured: true,
    highlightMetric: 'Couverture SEO sur 5 départements PACA',
    shortDesc: 'Site complet pour une entreprise de couverture à Aix-en-Provence & PACA — charpente, rénovation toiture, isolation, garantie décennale et urgences.',
    fullDesc:
      'Site corporate complet pour une entreprise de couverture en région PACA : couverture neuve, rénovation de toiture, isolation thermique, zinguerie et dépannage urgence 24/7.',
    context:
      'Entreprise de couverture implantée à Aix-en-Provence qui avait besoin d\'une vitrine solide pour capter particuliers et syndics sur les départements 13, 83, 84, 04 et 05.',
    challenge:
      'Rassurer immédiatement sur les garanties (RGE, Décennale, Qualibat), détailler chaque type de matériau (tuiles canal, zinc, ardoise) et convertir les urgences toiture sur mobile.',
    solution:
      'Architecture 12 pages optimisée pour le référencement local : hero chantier réel avec badges de garantie, comparatif des matériaux, galerie de toitures rénovées, zones d\'intervention et double CTA Devis / Urgence.',
    deliveryTime: '4 semaines',
    pages: [
      'Accueil', 'Nos réalisations', 'Galerie chantiers', 'Guide des matériaux', 'Couverture neuve', 'Rénovation toiture',
      'Isolation thermique', 'Zinguerie & gouttières', 'FAQ Toiture', 'Conseils & actualités', 'Devis gratuit', 'Contact & urgences',
    ],
    features: [
      'Mise en avant des garanties Décennale & RGE Qualibat',
      'Catalogue interactif des matériaux de couverture',
      'Galerie avant / après des chantiers en PACA',
      'Bandeau d\'appel d\'urgence fuite toiture sur mobile',
      'Maillage SEO local sur 5 départements (13, 83, 84, 04, 05)',
    ],
    stack: ['Next.js', 'React', 'Tailwind CSS', 'SEO Local BTP', 'Leadgen'],
    techStack: {
      frontend: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Next.js', 'Tailwind CSS'],
      backend: ['Node.js', 'API Routes'],
      tools: ['Hostinger', 'Google Business', 'Google Analytics', 'Git'],
    },
    results: [
      { value: '12', label: 'Pages SEO livrées' },
      { value: '4 sem.', label: 'Délai de livraison' },
      { value: '5 dép.', label: 'Zone PACA couverte' },
      { value: '94/100', label: 'Score PageSpeed' },
    ],
    demoUrl: 'https://darkcyan-kudu-431247.hostingersite.com/',
    isExternalLive: true,
    accentColor: '#EA580C',
    screenshot: '/screenshots/couvreurpro.png',
  },
]

export const MARKETPLACE_CATEGORIES = [
  'Toutes',
  'Sport & Athlètes',
  'Bâtiment & Énergie',
  'Corporate & Conseil',
  'Industrie & Marques',
] as const
