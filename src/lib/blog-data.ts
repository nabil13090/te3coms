export type BlogPost = {
  slug: string
  title: string
  excerpt: string
  date: string
  readingTime: string
  category: string
  coverLabel: string
  keywords: string[]
  relatedDepts?: string[]
  content: { type: 'p' | 'h2' | 'ul'; text?: string; items?: string[] }[]
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'creer-site-internet-marseille',
    title: 'Créer un site internet à Marseille : le guide 2026 pour les PME',
    excerpt:
      'Budget, délais, SEO local et erreurs à éviter pour lancer un site qui génère des devis dans les Bouches-du-Rhône.',
    date: '2026-01-15',
    readingTime: '8 min',
    category: 'Création de site',
    coverLabel: 'Marseille · 13',
    keywords: ['création site internet Marseille', 'agence web Marseille', 'site PME Marseille'],
    relatedDepts: ['bouches-du-rhone'],
    content: [
      {
        type: 'p',
        text: 'À Marseille, la concurrence locale est forte : artisans, BTP, cabinets et commerces se disputent les premières positions Google. Un beau site ne suffit plus : il doit charger vite, rassurer en 3 secondes et convertir sur mobile.',
      },
      { type: 'h2', text: '1. Clarifier l’offre avant le design' },
      {
        type: 'p',
        text: 'Listez vos 3 à 5 services prioritaires, votre zone (arrondissements, Aix, Aubagne…) et la preuve sociale (avis Google, références). C’est la base d’une architecture SEO locale efficace.',
      },
      { type: 'h2', text: '2. Mobile-first et vitesse' },
      {
        type: 'p',
        text: 'Plus de la moitié des recherches locales partent du téléphone. Visez un score PageSpeed 90+ et des boutons d’appel / WhatsApp visibles sans scroll.',
      },
      { type: 'h2', text: '3. SEO local dès la création' },
      {
        type: 'ul',
        items: [
          'Balises Title et Meta avec métier + Marseille',
          'Pages services claires (pas de texte générique)',
          'Schema.org LocalBusiness / ProfessionalService',
          'Fiche Google Business Profile alignée sur le site',
        ],
      },
      { type: 'h2', text: '4. Budget et délais réalistes' },
      {
        type: 'p',
        text: 'Une landing page peut démarrer à 699 € HT. Un site vitrine 5–8 pages se livre en 3 à 4 semaines. Demandez toujours un devis fixe avec livrables et planning.',
      },
    ],
  },
  {
    slug: 'seo-local-bouches-du-rhone',
    title: 'SEO local dans les Bouches-du-Rhône : comment apparaître sur Google Maps',
    excerpt:
      'Pack local, avis, pages villes et technique : la méthode pour être visible à Marseille, Aix et dans tout le 13.',
    date: '2026-01-22',
    readingTime: '9 min',
    category: 'SEO Local',
    coverLabel: 'SEO · 13',
    keywords: ['SEO local Bouches-du-Rhône', 'Google Maps Marseille', 'référencement local 13'],
    relatedDepts: ['bouches-du-rhone'],
    content: [
      {
        type: 'p',
        text: 'Le SEO local décide qui apparaît dans le pack Maps quand un prospect cherche un prestataire près de chez lui. Dans le 13, la proximité, les avis et la pertinence de votre fiche Google pèsent lourd.',
      },
      { type: 'h2', text: 'Les 3 piliers du pack local' },
      {
        type: 'ul',
        items: [
          'Pertinence : catégories GBP + contenus site alignés',
          'Distance : zone desservie cohérente avec la réalité',
          'Notoriété : avis, citations NAP, liens locaux',
        ],
      },
      { type: 'h2', text: 'Pages locales utiles (sans duplicate)' },
      {
        type: 'p',
        text: 'Une page « électricien Marseille » et une page « électricien Aix » doivent avoir des preuves, photos et argumentaires différents. Google pénalise le copier-coller multi-villes.',
      },
      { type: 'h2', text: 'Technique qui compte' },
      {
        type: 'p',
        text: 'Core Web Vitals, HTTPS, données structurées et sitemap à jour accélèrent l’indexation et renforcent la confiance algorithmique.',
      },
    ],
  },
  {
    slug: 'agence-web-var-toulon',
    title: 'Agence web dans le Var : pourquoi un site local bat encore les réseaux sociaux',
    excerpt:
      'Toulon, Hyères, Fréjus : ce que les entreprises du 83 gagnent avec un site propriétaire et un SEO durable.',
    date: '2026-02-03',
    readingTime: '7 min',
    category: 'Stratégie',
    coverLabel: 'Var · 83',
    keywords: ['agence web Var', 'création site Toulon', 'SEO Var'],
    relatedDepts: ['var'],
    content: [
      {
        type: 'p',
        text: 'Instagram et Facebook amènent de la notoriété, mais le trafic se loue. Un site bien référencé dans le Var travaille pour vous 24h/24, surtout hors saison touristique.',
      },
      { type: 'h2', text: 'Saisonnalité varoise' },
      {
        type: 'p',
        text: 'Anticipez les pics (été, week-ends prolongés) avec des pages services, des CTA clairs et une fiche Google à jour (horaires, photos, posts).',
      },
      { type: 'h2', text: 'Ce qu’un bon site Var doit contenir' },
      {
        type: 'ul',
        items: [
          'Preuves locales (chantiers, clients, zones)',
          'Formulaire devis + clic-to-call',
          'Pages métiers indexables',
          'Vitesse mobile irréprochable',
        ],
      },
    ],
  },
  {
    slug: 'refonte-site-avignon-vaucluse',
    title: 'Refonte de site à Avignon : moderniser sans perdre son SEO',
    excerpt:
      'Migration 301, UX et performance : comment réussir une refonte dans le Vaucluse.',
    date: '2026-02-12',
    readingTime: '8 min',
    category: 'Refonte',
    coverLabel: 'Vaucluse · 84',
    keywords: ['refonte site Avignon', 'SEO Vaucluse', 'agence web Avignon'],
    relatedDepts: ['vaucluse'],
    content: [
      {
        type: 'p',
        text: 'Beaucoup d’entreprises avignonnaises ont un site daté qui “existe” mais ne convertit plus. La refonte est l’occasion de gagner en image et en trafic — si le SEO est migré correctement.',
      },
      { type: 'h2', text: 'Audit avant bascule' },
      {
        type: 'ul',
        items: [
          'Inventaire des URLs qui rankent',
          'Plan de redirections 301',
          'Contenus à conserver / fusionner',
          'Objectifs de conversion (devis, appel, RDV)',
        ],
      },
      { type: 'h2', text: 'Après mise en ligne' },
      {
        type: 'p',
        text: 'Surveillez Search Console 30 jours : erreurs 404, couverture, positions. Corrigez vite pour sécuriser le capital SEO du 84.',
      },
    ],
  },
  {
    slug: 'seo-local-alpes-04-05',
    title: 'SEO local dans les Alpes (04 & 05) : Digne, Manosque, Gap, Briançon',
    excerpt:
      'Moins de volume de recherches, plus d’intention : comment capter les clients locaux en montagne et en vallée.',
    date: '2026-02-20',
    readingTime: '7 min',
    category: 'SEO Local',
    coverLabel: '04 · 05',
    keywords: ['SEO Digne', 'agence web Gap', 'SEO Manosque', 'site internet Briançon'],
    relatedDepts: ['alpes-de-haute-provence', 'hautes-alpes'],
    content: [
      {
        type: 'p',
        text: 'Dans les Alpes-de-Haute-Provence et les Hautes-Alpes, les volumes sont plus faibles qu’à Marseille, mais l’intention d’achat est souvent plus nette. Un site clair + une fiche Google soignée peut suffire à dominer une ville.',
      },
      { type: 'h2', text: 'Priorités pour le 04 et le 05' },
      {
        type: 'ul',
        items: [
          'Fiche Google Business complète et active',
          'Pages services lisibles sur mobile (réseau parfois faible)',
          'Preuves locales (photos terrain, zones desservies)',
          'Temps de chargement ultra-court',
        ],
      },
      { type: 'h2', text: 'Tourisme vs services B2B' },
      {
        type: 'p',
        text: 'Adaptez le message : saisonnalité pour le tourisme, crédibilité et délais pour les artisans / BTP / cabinets. Un seul site peut servir les deux avec des tunnels séparés.',
      },
    ],
  },
  {
    slug: 'landing-page-conversion-paca',
    title: 'Landing page à 699 € : pour qui, pour quels résultats en PACA ?',
    excerpt:
      'Idéale pour lancer une offre, une campagne Ads ou remplacer un vieux site. Ce qu’il faut attendre concrètement.',
    date: '2026-03-01',
    readingTime: '6 min',
    category: 'Offres',
    coverLabel: 'PACA',
    keywords: ['landing page Marseille', 'landing page conversion', 'site one page PACA'],
    relatedDepts: ['bouches-du-rhone', 'var', 'vaucluse'],
    content: [
      {
        type: 'p',
        text: 'La landing page TE3COMS à 699 € HT est conçue pour une offre claire : un message, une preuve, un CTA. Parfaite pour artisans, libéraux et lancements d’offre en PACA.',
      },
      { type: 'h2', text: 'Inclus typiquement' },
      {
        type: 'ul',
        items: [
          'Design sur mesure (pas de template générique)',
          'Formulaire devis + WhatsApp / appel',
          'SEO de base et mise en ligne',
          'Livraison en 10 à 15 jours ouvrés',
        ],
      },
      { type: 'h2', text: 'Quand passer à un site multi-pages' },
      {
        type: 'p',
        text: 'Dès que vous avez 4+ services distincts, plusieurs villes cibles ou besoin d’un blog / catalogue, un site vitrine complet devient plus rentable.',
      },
    ],
  },
  {
    slug: 'google-business-profile-paca',
    title: 'Google Business Profile en PACA : checklist pour artisans et PME',
    excerpt:
      'Catégories, photos, avis, posts : la checklist concrète pour renforcer votre visibilité Maps.',
    date: '2026-03-08',
    readingTime: '5 min',
    category: 'SEO Local',
    coverLabel: 'GBP · Maps',
    keywords: ['Google Business Profile', 'avis Google Marseille', 'fiche Google entreprise'],
    relatedDepts: ['bouches-du-rhone', 'var', 'vaucluse', 'alpes-de-haute-provence', 'hautes-alpes'],
    content: [
      {
        type: 'p',
        text: 'Votre fiche Google est souvent le premier contact avec un client local. Une fiche incomplète ou inactive freine le pack Maps, même avec un bon site.',
      },
      { type: 'h2', text: 'Checklist express' },
      {
        type: 'ul',
        items: [
          'Catégorie principale exacte + secondaires pertinentes',
          'Description orientée bénéfices + mots-clés naturels',
          'Photos récentes (équipe, réalisations, locaux)',
          'Services et zones desservies à jour',
          'Réponses systématiques aux avis',
          'Posts mensuels (offres, actualités)',
        ],
      },
    ],
  },
  {
    slug: 'combien-coute-site-web-paca',
    title: 'Combien coûte un site web en PACA en 2026 ?',
    excerpt:
      'Fourchettes réalistes : landing, vitrine, corporate, catalogue. Transparence pour décideurs du 13 au 05.',
    date: '2026-03-15',
    readingTime: '6 min',
    category: 'Budget',
    coverLabel: 'Tarifs',
    keywords: ['prix site internet Marseille', 'coût création site PACA', 'tarif agence web'],
    relatedDepts: ['bouches-du-rhone', 'var', 'vaucluse', 'alpes-de-haute-provence', 'hautes-alpes'],
    content: [
      {
        type: 'p',
        text: 'Les tarifs varient selon le volume de pages, le design et les fonctionnalités. Méfiez-vous des offres “à 200 €” : elles cachent souvent des templates non différenciants et un SEO absent.',
      },
      { type: 'h2', text: 'Ordres de grandeur TE3COMS' },
      {
        type: 'ul',
        items: [
          'Landing page conversion : dès 699 € HT',
          'Site vitrine 5–8 pages : sur devis (souvent quelques k€)',
          'Corporate multi-services : 4 à 6 semaines de prod',
          'Catalogue / SaaS : budget et délais dédiés',
        ],
      },
      { type: 'h2', text: 'Ce qui fait monter le prix' },
      {
        type: 'p',
        text: 'Rédaction SEO, multilingue, espace client, filtres catalogue, intégrations CRM/paiement. Tout est chiffré clairement avant démarrage.',
      },
    ],
  },
  {
    slug: 'referencement-google-marseille-guide',
    title: 'Référencement Google à Marseille : par où commencer en 2026',
    excerpt:
      'Les étapes concrètes pour apparaître sur Google à Marseille : technique, pages locales, fiche Google Business Profile et avis.',
    date: '2026-12-09',
    readingTime: '7 min',
    category: 'SEO Local',
    coverLabel: 'Marseille · SEO',
    keywords: ['référencement google marseille', 'référencement local Marseille', 'SEO Marseille'],
    relatedDepts: ['bouches-du-rhone'],
    content: [
      {
        type: 'p',
        text: 'Se positionner sur Google à Marseille demande de la méthode : la concurrence est dense et les recherches se font souvent sur mobile, avec une intention locale (« électricien Marseille 8e », « avocat Marseille »). Voici l’ordre dans lequel agir pour obtenir des résultats durables.',
      },
      { type: 'h2', text: '1. Vérifier les bases techniques' },
      {
        type: 'p',
        text: 'Un site lent, mal indexé ou dont les pages se concurrencent entre elles perd des positions avant même d’avoir travaillé le contenu. Contrôlez dans la Search Console que vos pages principales sont indexées, que chaque page possède sa propre balise canonical, et que votre plan du site est à jour.',
      },
      { type: 'h2', text: '2. Une page par service et par zone' },
      {
        type: 'p',
        text: 'Google positionne des pages, pas des sites. Une page « création de site internet Marseille », une page « refonte de site », une page « SEO local » valent mieux qu’une page unique qui dit tout. Rédigez-les pour vos clients : prestation, zone, preuves, tarifs indicatifs, appel à l’action.',
      },
      { type: 'h2', text: '3. Soigner la fiche Google Business Profile' },
      {
        type: 'ul',
        items: [
          'Catégorie principale exacte, catégories secondaires pertinentes',
          'Nom, adresse et téléphone identiques à ceux de votre site',
          'Photos réelles et récentes, services et horaires à jour',
          'Réponse à chaque avis, avec le métier et la ville de façon naturelle',
        ],
      },
      { type: 'h2', text: '4. Collecter des avis régulièrement' },
      {
        type: 'p',
        text: 'Les avis récents et nombreux rassurent les clients et renforcent votre présence dans le pack local. Demandez un avis à la fin de chaque chantier ou prestation, avec un lien direct.',
      },
      { type: 'h2', text: '5. Mesurer et ajuster' },
      {
        type: 'p',
        text: 'Suivez dans la Search Console les requêtes qui génèrent des impressions mais peu de clics : leur titre ou leur description est souvent à retravailler. C’est le levier le plus rapide pour gagner du trafic sans publier de nouvelle page.',
      },
      {
        type: 'p',
        text: 'Besoin d’un diagnostic de votre visibilité à Marseille ? Demandez un devis : nous vous répondons sous 24 h avec un plan d’actions chiffré.',
      },
    ],
  },
  {
    slug: 'agence-seo-var-referencement-local',
    title: 'Agence SEO dans le Var : ce qu’un référencement local doit vraiment couvrir',
    excerpt:
      'Toulon, Hyères, Fréjus, Draguignan : les chantiers qui comptent pour progresser sur Google dans le Var, sans promesse irréaliste.',
    date: '2026-12-10',
    readingTime: '7 min',
    category: 'SEO Local',
    coverLabel: 'Var · 83',
    keywords: ['agence SEO Var', 'agence web Var', 'consultant référencement Var', 'création site internet Var'],
    relatedDepts: ['var'],
    content: [
      {
        type: 'p',
        text: 'Dans le Var, de nombreuses entreprises cherchent une agence SEO ou un consultant en référencement. Avant de choisir, il est utile de savoir ce qu’un référencement local sérieux inclut, et ce qu’il ne peut pas garantir : personne ne peut promettre la première place sur Google.',
      },
      { type: 'h2', text: 'Un audit de départ' },
      {
        type: 'p',
        text: 'Le travail commence par un état des lieux : indexation, vitesse, balises, structure des pages, fiche Google Business Profile et requêtes déjà visibles dans la Search Console. Cet audit donne des priorités chiffrées, pas une liste générique.',
      },
      { type: 'h2', text: 'Des pages locales utiles' },
      {
        type: 'p',
        text: 'Toulon, Hyères, Fréjus, Saint-Raphaël, Draguignan, Brignoles : chaque ville a ses habitudes de recherche. Les pages locales doivent parler de vos prestations dans la ville, avec des informations réelles, et non répéter le même texte en changeant le nom.',
      },
      { type: 'h2', text: 'Ce qu’un consultant référencement doit livrer' },
      {
        type: 'ul',
        items: [
          'Correction des erreurs techniques (canonical, plan du site, vitesse)',
          'Titres et descriptions rédigés pour le clic',
          'Pages services et pages villes rédigées pour vos clients',
          'Optimisation de la fiche Google et stratégie d’avis',
          'Un suivi mensuel simple dans la Search Console',
        ],
      },
      { type: 'h2', text: 'Un calendrier réaliste' },
      {
        type: 'p',
        text: 'Les corrections techniques produisent des effets en quelques semaines, les positions locales se construisent en général sur plusieurs mois selon la concurrence de votre ville et votre secteur. Méfiez-vous des engagements de résultats garantis.',
      },
      {
        type: 'p',
        text: 'Vous êtes dans le Var et voulez un plan d’actions pour votre site ? Contactez-nous : devis fixe sous 24 h.',
      },
    ],
  },
  {
    slug: 'agence-web-manosque-alpes-haute-provence',
    title: 'Agence web à Manosque : un site qui apporte des clients dans le 04',
    excerpt:
      'Pourquoi un site local clair et une fiche Google soignée suffisent à se démarquer à Manosque, Digne et Sisteron.',
    date: '2026-12-11',
    readingTime: '6 min',
    category: 'Création de site',
    coverLabel: 'Manosque · 04',
    keywords: ['agence web Manosque', 'création site Manosque', 'SEO local Alpes-de-Haute-Provence'],
    relatedDepts: ['alpes-de-haute-provence'],
    content: [
      {
        type: 'p',
        text: 'À Manosque comme dans le reste des Alpes-de-Haute-Provence, les volumes de recherche sont plus modestes qu’à Marseille. Mais les internautes qui tapent « plombier Manosque » ou « agence web Manosque » sont prêts à appeler : bien positionné, un site local rapporte des contacts qualifiés.',
      },
      { type: 'h2', text: 'Cibler précisément vos services' },
      {
        type: 'p',
        text: 'Listez vos trois à cinq prestations principales et créez une page par prestation. Mentionnez vos communes d’intervention (Manosque, Gréoux-les-Bains, Valensole, Oraison, Sainte-Tulle) dans des contenus utiles, pas dans une liste de mots-clés.',
      },
      { type: 'h2', text: 'Une fiche Google complète' },
      {
        type: 'ul',
        items: [
          'Catégories exactes et description claire',
          'Zone de service renseignée',
          'Photos réelles de vos réalisations',
          'Avis récents, avec réponses',
        ],
      },
      { type: 'h2', text: 'Rapidité et mobile' },
      {
        type: 'p',
        text: 'La majorité des recherches locales viennent du téléphone. Un site léger, des boutons d’appel et de WhatsApp visibles immédiatement et un formulaire court font la différence.',
      },
      { type: 'h2', text: 'Budget' },
      {
        type: 'p',
        text: 'Une landing page claire démarre à 699 € HT, un site vitrine se chiffre sur devis. Dans les deux cas, le prix et le délai sont annoncés avant de démarrer.',
      },
      {
        type: 'p',
        text: 'Vous êtes à Manosque, Digne ou Sisteron ? Écrivez-nous pour une étude gratuite de votre projet.',
      },
    ],
  },
  {
    slug: 'consultant-referencement-var-que-fait-il',
    title: 'Consultant en référencement dans le Var : que fait-il concrètement ?',
    excerpt:
      'Missions, livrables et questions à poser avant de confier le référencement de votre site à un consultant ou une agence dans le Var.',
    date: '2026-12-12',
    readingTime: '6 min',
    category: 'Stratégie',
    coverLabel: 'Var · SEO',
    keywords: ['consultant référencement Var', 'agence référencement Var', 'référencement naturel Var'],
    relatedDepts: ['var', 'bouches-du-rhone'],
    content: [
      {
        type: 'p',
        text: 'Un consultant en référencement ne « fait pas remonter un site par magie ». Son rôle est d’identifier ce qui empêche votre site d’apparaître, de le corriger dans le bon ordre, puis de mesurer l’effet. Voici ce que vous devez attendre dans le Var.',
      },
      { type: 'h2', text: 'Diagnostic' },
      {
        type: 'p',
        text: 'Indexation, canonical, vitesse, structure des pages, balises, données structurées, contenus, fiche Google : tout est passé en revue et priorisé selon l’impact attendu.',
      },
      { type: 'h2', text: 'Corrections et contenus' },
      {
        type: 'p',
        text: 'Les erreurs techniques sont corrigées d’abord, puis les pages principales sont retravaillées : titres, descriptions, contenus, maillage interne. Les pages locales sont ensuite développées pour les villes qui comptent pour votre activité.',
      },
      { type: 'h2', text: 'Questions à poser avant de signer' },
      {
        type: 'ul',
        items: [
          'Quelles actions précises sont comprises dans le devis ?',
          'Comment les résultats seront-ils mesurés (Search Console) ?',
          'Qui rédige les contenus, et sont-ils propres à mon activité ?',
          'Que se passe-t-il à la fin de la mission : suis-je propriétaire de tout ?',
        ],
      },
      { type: 'h2', text: 'Ce qu’aucun consultant sérieux ne promet' },
      {
        type: 'p',
        text: 'Une position garantie sur Google. Les moteurs évoluent, la concurrence aussi. Un bon consultant s’engage sur une méthode, un calendrier et un suivi transparent.',
      },
      {
        type: 'p',
        text: 'Pour un audit de votre site dans le Var ou les Bouches-du-Rhône, demandez un devis : réponse sous 24 h.',
      },
    ],
  },
]

export function getPost(slug: string) {
  return BLOG_POSTS.find((p) => p.slug === slug)
}
