export type LocalCity = {
  slug: string
  name: string
  populationHint: string
  pitch: string
  keywords: string[]
}

export type LocalDepartment = {
  slug: string
  code: string
  name: string
  region: string
  title: string
  metaDescription: string
  intro: string
  /** Paragraphes SEO supplémentaires pour la page département */
  bodyParagraphs?: string[]
  seoFocus: string[]
  cities: LocalCity[]
}

export const DEPARTMENTS: LocalDepartment[] = [
  {
    slug: 'bouches-du-rhone',
    code: '13',
    name: 'Bouches-du-Rhône',
    region: 'Provence-Alpes-Côte d’Azur',
    title: 'Agence web & SEO local dans les Bouches-du-Rhône (13)',
    metaDescription:
      'Création de site internet, refonte et référencement SEO local dans les Bouches-du-Rhône : Marseille, Aix-en-Provence, Aubagne, Martigues, Arles. TE3COMS.',
    intro:
      'Nous accompagnons les entreprises du 13 — artisans, BTP, cabinets, commerces et PME — pour créer des sites web qui convertissent et se positionnent sur Google dans leur ville et leur bassin de chalandise.',
    bodyParagraphs: [
      'Les Bouches-du-Rhône sont le premier marché de PACA : Marseille, Aix-en-Provence, Aubagne, Martigues, Arles, Salon-de-Provence, Istres, La Ciotat. La concurrence y est forte, d’où l’importance d’un SEO local précis, ville par ville et métier par métier.',
      'Nous créons des sites et des pages locales qui répondent aux requêtes réelles de vos clients, avec une vitesse mobile soignée, un balisage Schema.org et une fiche Google Business Profile cohérente avec votre site.',
      'Landing page à 699 € HT, site vitrine, refonte ou SEO local : demandez un devis, la réponse arrive sous 24 h avec périmètre, délai et prix fixes.',
    ],
    seoFocus: [
      'création site internet Marseille',
      'agence web Aix-en-Provence',
      'SEO local Bouches-du-Rhône',
      'refonte site web 13',
      'référencement Google Business Profile Marseille',
    ],
    cities: [
      {
        slug: 'marseille',
        name: 'Marseille',
        populationHint: 'Métropole · 16 arrondissements',
        pitch:
          'Sites vitrines et corporate pensés pour capter des prospects sur Marseille et les recherches « près de moi » (Google Maps + SEO local).',
        keywords: ['agence web Marseille', 'création site internet Marseille', 'SEO Marseille'],
      },
      {
        slug: 'aix-en-provence',
        name: 'Aix-en-Provence',
        populationHint: 'Métropole Aix-Marseille',
        pitch:
          'Identité visuelle premium et parcours de conversion pour les entreprises aixoises qui veulent se démarquer localement.',
        keywords: ['agence web Aix-en-Provence', 'site internet Aix', 'SEO Aix-en-Provence'],
      },
      {
        slug: 'aubagne',
        name: 'Aubagne',
        populationHint: 'Est de Marseille',
        pitch:
          'Sites rapides, mobile-first et optimisés pour les requêtes locales autour d’Aubagne et de la vallée de l’Huveaune.',
        keywords: ['création site Aubagne', 'SEO Aubagne', 'agence web Aubagne'],
      },
      {
        slug: 'martigues',
        name: 'Martigues',
        populationHint: 'Étang de Berre',
        pitch:
          'Vitrines digitales pour commerces, services et industries du pourtour de l’étang — visibilité Google Maps et pages services locales.',
        keywords: ['site internet Martigues', 'SEO Martigues', 'agence web Martigues'],
      },
      {
        slug: 'arles',
        name: 'Arles',
        populationHint: 'Ouest des Bouches-du-Rhône',
        pitch:
          'Sites corporate et tourisme/services locaux avec SEO géolocalisé Arles et communes alentours.',
        keywords: ['création site Arles', 'SEO Arles', 'agence web Arles'],
      },
      {
        slug: 'salon-de-provence',
        name: 'Salon-de-Provence',
        populationHint: 'Nord-Ouest 13',
        pitch:
          'Landing pages et sites multi-services pour capter devis et appels sur Salon et le pays salonais.',
        keywords: ['site web Salon-de-Provence', 'SEO Salon', 'agence web Salon-de-Provence'],
      },
      {
        slug: 'istres',
        name: 'Istres',
        populationHint: 'Ouest Étang de Berre',
        pitch:
          'Présence digitale claire pour PME et artisans d’Istres : vitesse, SEO local et formulaires de devis.',
        keywords: ['création site Istres', 'SEO Istres', 'agence web Istres'],
      },
      {
        slug: 'la-ciotat',
        name: 'La Ciotat',
        populationHint: 'Littoral Est',
        pitch:
          'Sites touristiques, services et BTP optimisés pour La Ciotat et les recherches mobiles en saison.',
        keywords: ['site internet La Ciotat', 'SEO La Ciotat', 'agence web La Ciotat'],
      },
    ],
  },
  {
    slug: 'var',
    code: '83',
    name: 'Var',
    region: 'Provence-Alpes-Côte d’Azur',
    title: 'Agence web & SEO local dans le Var (83)',
    metaDescription:
      'Création de site internet et SEO local dans le Var : Toulon, Hyères, Fréjus, Draguignan, Saint-Raphaël. Agence TE3COMS pour artisans et PME.',
    intro:
      'Du littoral varois à l’arrière-pays, nous concevons des sites web orientés conversion et un référencement local adapté à la saisonnalité et à la concurrence du 83.',
    bodyParagraphs: [
      'Le Var est un département où la demande de visibilité locale est forte : Toulon et sa métropole, Hyères, la Côte d’Azur varoise (Fréjus, Saint-Raphaël), mais aussi Draguignan, Brignoles et la Provence Verte. Les recherches comme « agence web Var », « agence SEO Var » ou « création site internet Var » montrent que les entreprises cherchent un partenaire proche, qui connaît le terrain.',
      'TE3COMS intervient dans tout le Var : création de site internet, refonte sans perte de référencement, SEO local et optimisation Google Business Profile. Chaque ville a ses propres requêtes, c’est pourquoi nous construisons des pages locales utiles plutôt que des textes dupliqués.',
      'Si vous cherchez un consultant en référencement dans le Var, voici notre méthode : un audit de départ, des priorités chiffrées, des corrections techniques, des contenus locaux rédigés pour vos clients et un suivi dans la Search Console. Devis fixe sous 24 h.',
    ],
    seoFocus: [
      'création site internet Toulon',
      'agence web Var',
      'SEO local Hyères',
      'refonte site Fréjus',
      'référencement Google Maps 83',
    ],
    cities: [
      {
        slug: 'toulon',
        name: 'Toulon',
        populationHint: 'Préfecture du Var',
        pitch:
          'Sites corporate et vitrines pour dominer les recherches locales à Toulon et dans la métropole TPM.',
        keywords: ['agence web Toulon', 'création site Toulon', 'SEO Toulon'],
      },
      {
        slug: 'hyeres',
        name: 'Hyères',
        populationHint: 'Littoral Est',
        pitch:
          'Vitrines et SEO local pour commerces, tourisme et services à Hyères et alentours.',
        keywords: ['site internet Hyères', 'SEO Hyères', 'agence web Hyères'],
      },
      {
        slug: 'frejus',
        name: 'Fréjus',
        populationHint: 'Est Var',
        pitch:
          'Sites haute performance et pages locales pour Fréjus, adaptés au trafic touristique et résidentiel.',
        keywords: ['création site Fréjus', 'SEO Fréjus', 'agence web Fréjus'],
      },
      {
        slug: 'saint-raphael',
        name: 'Saint-Raphaël',
        populationHint: 'Côte d’Azur varoise',
        pitch:
          'Identité digitale soignée pour entreprises et professions libérales de Saint-Raphaël.',
        keywords: ['site web Saint-Raphaël', 'SEO Saint-Raphaël', 'agence web Saint-Raphaël'],
      },
      {
        slug: 'draguignan',
        name: 'Draguignan',
        populationHint: 'Centre Var',
        pitch:
          'Sites vitrines et SEO local pour Draguignan et le moyen Var — artisans, BTP, services.',
        keywords: ['création site Draguignan', 'SEO Draguignan', 'agence web Draguignan'],
      },
      {
        slug: 'brignoles',
        name: 'Brignoles',
        populationHint: 'Centre-Est Var',
        pitch:
          'Présence Google locale renforcée pour les entreprises de Brignoles et du Val d’Issole.',
        keywords: ['site internet Brignoles', 'SEO Brignoles', 'agence web Brignoles'],
      },
    ],
  },
  {
    slug: 'vaucluse',
    code: '84',
    name: 'Vaucluse',
    region: 'Provence-Alpes-Côte d’Azur',
    title: 'Agence web & SEO local dans le Vaucluse (84)',
    metaDescription:
      'Création de site internet et référencement SEO dans le Vaucluse : Avignon, Orange, Carpentras, Cavaillon, Apt. TE3COMS agence web PACA.',
    intro:
      'Nous aidons les entreprises du 84 à se rendre visibles sur Google avec des sites clairs, rapides et des pages locales ciblant Avignon et les bassins du Vaucluse.',
    bodyParagraphs: [
      'Le Vaucluse réunit Avignon, Orange, Carpentras, Cavaillon et Apt : une économie mêlant tourisme, agriculture, commerces et services. Les entreprises y gagnent à être visibles à la fois sur les requêtes locales et sur celles des visiteurs.',
      'Nous accompagnons les créations de site et les refontes en protégeant l’existant : redirections 301, structure claire, balises soignées, Schema.org et Google Business Profile alignés.',
      'Chaque projet est mené avec un devis fixe, un planning précis et une livraison orientée prise de contact sur mobile.',
    ],
    seoFocus: [
      'création site internet Avignon',
      'agence web Vaucluse',
      'SEO local Orange',
      'refonte site Carpentras',
      'référencement Google Business 84',
    ],
    cities: [
      {
        slug: 'avignon',
        name: 'Avignon',
        populationHint: 'Préfecture du Vaucluse',
        pitch:
          'Sites web et SEO local pour rayonner sur Avignon, le Grand Avignon et les recherches mobiles.',
        keywords: ['agence web Avignon', 'création site Avignon', 'SEO Avignon'],
      },
      {
        slug: 'orange',
        name: 'Orange',
        populationHint: 'Nord Vaucluse',
        pitch:
          'Vitrines professionnelles et optimisation Maps pour les entreprises d’Orange.',
        keywords: ['site internet Orange 84', 'SEO Orange', 'agence web Orange'],
      },
      {
        slug: 'carpentras',
        name: 'Carpentras',
        populationHint: 'Comtat Venaissin',
        pitch:
          'Sites locaux performants pour artisans et commerces de Carpentras et du Comtat.',
        keywords: ['création site Carpentras', 'SEO Carpentras', 'agence web Carpentras'],
      },
      {
        slug: 'cavaillon',
        name: 'Cavaillon',
        populationHint: 'Sud Vaucluse',
        pitch:
          'Parcours de conversion et SEO local pour Cavaillon et le Luberon ouest.',
        keywords: ['site web Cavaillon', 'SEO Cavaillon', 'agence web Cavaillon'],
      },
      {
        slug: 'apt',
        name: 'Apt',
        populationHint: 'Luberon',
        pitch:
          'Présence digitale adaptée au Luberon : tourisme, services et entreprises locales à Apt.',
        keywords: ['création site Apt', 'SEO Apt', 'agence web Apt'],
      },
    ],
  },
  {
    slug: 'alpes-de-haute-provence',
    code: '04',
    name: 'Alpes-de-Haute-Provence',
    region: 'Provence-Alpes-Côte d’Azur',
    title: 'Agence web & SEO local dans les Alpes-de-Haute-Provence (04)',
    metaDescription:
      'Création de site internet et SEO local dans le 04 : Digne-les-Bains, Manosque, Sisteron. Agence web TE3COMS pour PME et artisans.',
    intro:
      'Dans le 04, la visibilité locale compte autant que l’image de marque. Nous livrons des sites sobres, rapides et optimisés pour Digne, Manosque, Sisteron et les vallées alentours.',
    bodyParagraphs: [
      'Dans les Alpes-de-Haute-Provence (Manosque, Digne-les-Bains, Sisteron), les volumes de recherche sont plus faibles, mais l’intention est élevée et la concurrence SEO plus abordable. Un site clair, une fiche Google complète et quelques contenus locaux bien ciblés suffisent souvent à prendre la première place.',
      'TE3COMS conçoit des sites rapides et des pages locales pour les artisans, commerçants, professions libérales et acteurs du tourisme du 04, avec un suivi simple de la visibilité dans la Search Console.',
      'Une agence web à Manosque, Digne ou Sisteron, c’est avant tout un partenaire joignable, qui livre vite et qui parle concret : périmètre, délai, prix.',
    ],
    seoFocus: [
      'création site internet Digne-les-Bains',
      'agence web Manosque',
      'SEO local 04',
      'site internet Sisteron',
      'référencement Google Maps Alpes-de-Haute-Provence',
    ],
    cities: [
      {
        slug: 'digne-les-bains',
        name: 'Digne-les-Bains',
        populationHint: 'Préfecture du 04',
        pitch:
          'Sites institutionnels et commerciaux pour Digne-les-Bains avec SEO local et fiche Google Business.',
        keywords: ['agence web Digne', 'création site Digne-les-Bains', 'SEO Digne'],
      },
      {
        slug: 'manosque',
        name: 'Manosque',
        populationHint: 'Sud 04 · Durance',
        pitch:
          'Vitrines digitales pour Manosque et le Val de Durance — conversion mobile et SEO local.',
        keywords: ['site internet Manosque', 'SEO Manosque', 'agence web Manosque'],
      },
      {
        slug: 'sisteron',
        name: 'Sisteron',
        populationHint: 'Nord 04',
        pitch:
          'Présence web claire pour les entreprises de Sisteron : tourisme, services, artisanat.',
        keywords: ['création site Sisteron', 'SEO Sisteron', 'agence web Sisteron'],
      },
    ],
  },
  {
    slug: 'hautes-alpes',
    code: '05',
    name: 'Hautes-Alpes',
    region: 'Provence-Alpes-Côte d’Azur',
    title: 'Agence web & SEO local dans les Hautes-Alpes (05)',
    metaDescription:
      'Création de site internet et SEO local dans les Hautes-Alpes : Gap, Briançon, Embrun. TE3COMS — sites web pour entreprises du 05.',
    intro:
      'Entre stations, vallées et bassin gapençais, nous créons des sites adaptés au 05 : performance, SEO local et prise de contact simple pour vos clients.',
    bodyParagraphs: [
      'Les Hautes-Alpes (Gap, Briançon, Embrun) combinent un marché local de commerces, d’artisans et de services avec une forte activité touristique saisonnière. Le référencement doit donc être à la fois local et réactif aux saisons.',
      'Nous créons des sites mobile-first, mettons à jour votre fiche Google Business Profile à chaque saison et publions des contenus utiles à vos clients, que ce soit pour une demande de devis ou une réservation.',
      'Un tarif fixe, un planning annoncé et une prise en main simple : c’est notre engagement pour les entreprises du 05.',
    ],
    seoFocus: [
      'création site internet Gap',
      'agence web Hautes-Alpes',
      'SEO local Briançon',
      'site web Embrun',
      'référencement Google Maps 05',
    ],
    cities: [
      {
        slug: 'gap',
        name: 'Gap',
        populationHint: 'Préfecture des Hautes-Alpes',
        pitch:
          'Sites corporate et vitrines pour Gap et le bassin gapençais, optimisés Google et mobile.',
        keywords: ['agence web Gap', 'création site Gap', 'SEO Gap'],
      },
      {
        slug: 'briancon',
        name: 'Briançon',
        populationHint: 'Briançonnais',
        pitch:
          'Présence digitale pour Briançon : tourisme, services et entreprises locales toute l’année.',
        keywords: ['site internet Briançon', 'SEO Briançon', 'agence web Briançon'],
      },
      {
        slug: 'embrun',
        name: 'Embrun',
        populationHint: 'Embrunais · Serre-Ponçon',
        pitch:
          'Sites web locaux pour Embrun et le lac de Serre-Ponçon — visibilité saisonnière et hors saison.',
        keywords: ['création site Embrun', 'SEO Embrun', 'agence web Embrun'],
      },
    ],
  },
]

export const LOCAL_FAQ = [
  {
    category: 'Zones d’intervention',
    question: 'Intervenez-vous dans tout le 13, 83, 84, 04 et 05 ?',
    answer:
      'Oui. TE3COMS accompagne les entreprises des Bouches-du-Rhône, du Var, du Vaucluse, des Alpes-de-Haute-Provence et des Hautes-Alpes. Les échanges se font en visioconférence ou sur site selon le projet, et la livraison est 100 % digitale (domaine, hébergement, formation).',
  },
  {
    category: 'SEO local',
    question: 'Comment fonctionne le référencement SEO local en PACA ?',
    answer:
      'Nous optimisons votre site pour les recherches « métier + ville » (ex. électricien Marseille, avocat Avignon) : technique (vitesse, balises, Schema.org), contenus géolocalisés, maillage interne et optimisation de votre fiche Google Business Profile pour apparaître dans le pack Maps.',
  },
  {
    category: 'SEO local',
    question: 'Faut-il une page par ville pour bien se positionner ?',
    answer:
      'Pas toujours. Pour une zone ciblée, des pages services + une page locale forte suffisent. Pour un rayon multi-villes (ex. Marseille, Aix, Aubagne), nous créons des pages locales utiles, sans contenu dupliqué, chacune avec une intention et des preuves locales réelles.',
  },
  {
    category: 'Création de site',
    question: 'Combien coûte un site web à Marseille ou dans le Var ?',
    answer:
      'Une landing page clé en main démarre à 699 € HT. Un site vitrine 5–8 pages se situe généralement entre quelques milliers d’euros selon le design, le volume de contenus et les fonctionnalités (devis, catalogue, réservation). Devis fixe après un brief de 15–20 minutes.',
  },
  {
    category: 'Création de site',
    question: 'Proposez-vous aussi la refonte de mon site existant ?',
    answer:
      'Oui. Nous auditons l’existant, modernisons l’UX/UI, accélérons le chargement et migrons le SEO avec des redirections 301 pour ne pas perdre vos positions Google acquises dans le 13, 83, 84, 04 ou 05.',
  },
  {
    category: 'Google Business',
    question: 'Optimisez-vous aussi ma fiche Google Business Profile ?',
    answer:
      'Oui : catégories, description, photos, services, zones desservies, posts et stratégie d’avis. Une fiche bien gérée renforce fortement le positionnement local Maps à Marseille, Toulon, Avignon, Gap, Digne, etc.',
  },
  {
    category: 'Délais',
    question: 'Quel délai pour un site vitrine en Bouches-du-Rhône ?',
    answer:
      'Comptez 10 à 15 jours ouvrés pour une landing page, 3 à 4 semaines pour un site vitrine classique, et 4 à 6 semaines pour un site corporate multi-services. Un planning précis est remis dès la validation du brief.',
  },
  {
    category: 'Technique',
    question: 'WordPress ou Next.js : que choisissez-vous pour le SEO local ?',
    answer:
      'Les deux peuvent exceller en SEO. Next.js offre souvent des scores PageSpeed plus élevés ; WordPress reste idéal si vous publiez souvent. Nous choisissons selon votre autonomie, votre budget et vos objectifs de trafic local.',
  },
  {
    category: 'Résultats',
    question: 'Quand verrai-je des résultats SEO dans mon département ?',
    answer:
      'Les fondations techniques et on-page sont visibles rapidement (indexation, vitesse). Les positions locales se construisent en général sur 1 à 3 mois selon la concurrence de votre ville et la régularité des actions (contenus, avis, citations).',
  },
  {
    category: 'Contact',
    question: 'Comment obtenir un devis pour mon secteur (13, 83, 84, 04, 05) ?',
    answer:
      'Utilisez le formulaire contact ou WhatsApp : indiquez votre ville, votre métier et votre besoin (création, refonte, SEO). Nous répondons sous 24h avec une proposition claire : périmètre, délai et tarif fixe.',
  },
]

export function getDepartment(slug: string) {
  return DEPARTMENTS.find((d) => d.slug === slug)
}

export function getCity(deptSlug: string, citySlug: string) {
  const dept = getDepartment(deptSlug)
  if (!dept) return null
  const city = dept.cities.find((c) => c.slug === citySlug)
  if (!city) return null
  return { dept, city }
}

export function allCityPaths() {
  return DEPARTMENTS.flatMap((dept) =>
    dept.cities.map((city) => ({
      dept: dept.slug,
      ville: city.slug,
    })),
  )
}
