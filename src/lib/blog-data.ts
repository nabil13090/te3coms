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
]

export function getPost(slug: string) {
  return BLOG_POSTS.find((p) => p.slug === slug)
}
