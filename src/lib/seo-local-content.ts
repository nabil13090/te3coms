/**
 * Contenu éditorial propre à chaque ville prioritaire.
 * Règle : uniquement des faits vérifiables (géographie, tissu économique) et des
 * références réelles du portfolio. Une ville sans entrée ici est mise en `noindex`
 * et retirée du sitemap (voir sitemap.ts et la page de ville).
 */

export type CityContent = {
  intro: string[]
  sectors: { name: string; text: string }[]
  proofs?: { title: string; text: string; href?: string }[]
  searches: string[]
  faq: { q: string; a: string }[]
}

export const CITY_CONTENT: Record<string, CityContent> = {
  marseille: {
    intro: [
      'Marseille compte plus de 800 000 habitants, 16 arrondissements et des quartiers qui fonctionnent comme autant de petites villes. Un électricien du 13e, un cabinet du 6e et un restaurateur du Vieux-Port ne parlent pas au même public : un texte générique « agence web Marseille » ne sert à rien. Ce qui compte, c’est d’apparaître quand un client tape son besoin suivi de son quartier.',
      'TE3COMS travaille depuis Marseille. Nous construisons des sites rapides, avec une page claire par prestation, une fiche Google Business Profile soignée et des preuves locales réelles (avis, réalisations, certifications), pour que le téléphone sonne depuis Google Maps comme depuis la recherche classique.',
    ],
    sectors: [
      { name: 'Artisans et BTP', text: 'Électriciens, plombistes, couvreurs, peintres : les recherches sont urgentes et très locales (« dépannage + arrondissement »). Nous créons une page par prestation, un bouton d’appel visible sur mobile et des pages de réalisations.' },
      { name: 'Santé et bien-être', text: 'Praticiens, centres de soins, cabinets : la prise de rendez-vous en ligne et la confiance passent avant tout. Photos, tarifs lisibles, avis Google mis en avant.' },
      { name: 'Restauration et commerces', text: 'Sur le Vieux-Port, au Panier, à Castellane ou à la Joliette, la concurrence est dense. La fiche Google (horaires, photos, menu, avis) pèse souvent plus que le site lui-même ; nous travaillons les deux ensemble.' },
      { name: 'Cabinets et conseil', text: 'Expertise-comptable, juridique, conseil : un site sobre qui rassure, des pages dédiées à chaque domaine d’expertise et des contenus utiles pour répondre aux questions que posent vos futurs clients.' },
    ],
    proofs: [
      { title: 'Electrotech 13', text: 'Site corporate d’un électricien marseillais installé de longue date : refonte orientée confiance, références grands comptes et pages SEO locales.', href: '/marketplace/electrotech-13' },
      { title: 'Cupping Room', text: 'Site vitrine et prise de rendez-vous pour un centre de soins et de bien-être à Marseille, avec une direction artistique soignée.' },
    ],
    searches: ['agence web Marseille', 'création site internet Marseille', 'refonte site web Marseille', 'référencement Google Business Profile Marseille'],
    faq: [
      { q: 'Faut-il une page par arrondissement à Marseille ?', a: 'Non, sauf si vous intervenez réellement différemment selon les quartiers. Une page locale solide, des pages services détaillées et une fiche Google qui liste vos zones desservies donnent de meilleurs résultats que seize pages quasi identiques.' },
      { q: 'En combien de temps apparaître sur Google à Marseille ?', a: 'La mise en ligne et l’indexation prennent quelques jours. Les premières positions locales arrivent généralement en 1 à 3 mois ; la concurrence marseillaise est forte sur les métiers du bâtiment et de la restauration, donc la régularité (avis, contenus) fait la différence.' },
      { q: 'Peut-on se rencontrer à Marseille ?', a: 'Oui. Selon le projet, le brief se fait sur place à Marseille ou en visioconférence. La livraison, elle, est entièrement digitale.' },
    ],
  },

  'aix-en-provence': {
    intro: [
      'Aix-en-Provence réunit environ 140 000 habitants, deux grandes universités, un centre historique très touristique et l’un des pôles d’activités les plus importants du département, autour des Milles. La clientèle y est exigeante : on attend un site soigné, cohérent avec une image haut de gamme, et des informations précises avant de prendre contact.',
      'Nous avons déjà réalisé plusieurs sites dans le pays d’Aix, du club sportif à l’entreprise du bâtiment. Notre approche : une identité visuelle propre à chaque client (jamais un modèle réutilisé), un parcours qui mène vite au devis ou à l’appel, et une présence locale travaillée sur Google.',
    ],
    sectors: [
      { name: 'Clubs, associations et sportifs', text: 'Calendrier, actualités, espace partenaires et recrutement : un site qui valorise le club et facilite la recherche de sponsors.' },
      { name: 'Artisans et rénovation haut de gamme', text: 'Charpente, couverture, rénovation : mise en avant des réalisations, des garanties et des urgences, avec SEO local sur Aix et les communes voisines.' },
      { name: 'Tourisme, événementiel et restauration', text: 'Une clientèle de passage qui cherche sur mobile, souvent en anglais : pages claires, photos de qualité, fiche Google complète.' },
      { name: 'PME et professions libérales', text: 'Entreprises des zones d’activités et cabinets du centre : sites corporate sobres, pages expertise et prise de contact directe.' },
    ],
    proofs: [
      { title: 'Football Club Aixois', text: 'Site officiel du club (District Provence) : actualités, calendrier des matchs, présentation du club, espace partenaires et recrutement.', href: '/marketplace/fc-aixois' },
      { title: 'Kays Yakhlef — F2A Aix', text: 'Site d’un champion de France de kickboxing, avec palmarès, galerie et dossier sponsors.', href: '/marketplace/kays-yakhlef' },
      { title: 'CouvreurPro PACA', text: 'Site d’une entreprise de couverture à Aix-en-Provence et en PACA : charpente, toiture, isolation, urgences et SEO local.', href: '/marketplace/couvreurpro' },
    ],
    searches: ['agence web Aix-en-Provence', 'site internet Aix', 'création site web Aix-en-Provence', 'SEO local Aix-en-Provence'],
    faq: [
      { q: 'Pourquoi choisir une agence web d’Aix ou de Marseille ?', a: 'Parce que le marché local a ses codes : saisonnalité touristique, clientèle étudiante, entreprises installées de longue date. Connaître le terrain aide à choisir les bons mots-clés et les bonnes preuves à montrer.' },
      { q: 'Vous créez aussi des sites pour des clubs et associations ?', a: 'Oui, c’est l’un de nos domaines d’expérience : site officiel, actualités, calendrier, espace sponsors. Voir les réalisations Football Club Aixois et Kays Yakhlef.' },
      { q: 'Mon entreprise est à côté d’Aix (Les Milles, Luynes, Venelles) : êtes-vous adaptés ?', a: 'Oui. Nous ciblons le bassin aixois dans son ensemble : le site et la fiche Google mentionnent les communes desservies, sans créer de pages artificielles pour chacune.' },
    ],
  },

  aubagne: {
    intro: [
      'Aubagne, d’un peu moins de 50 000 habitants, est la porte d’entrée de la vallée de l’Huveaune, entre Marseille et la Sainte-Baume. La ville vit de son centre-ville commerçant, de l’artisanat (elle est connue pour ses santons et son marché), de sa tradition militaire avec la Légion étrangère, et de zones d’activités comme celles des Paluds et de Napollon.',
      'La concurrence sur Google y est bien plus faible qu’à Marseille : une TPE aubagnaise qui soigne son site et sa fiche Google peut viser rapidement les premières places sur « métier + Aubagne ». C’est exactement le cas où un bon référencement local rapporte vite.',
    ],
    sectors: [
      { name: 'Artisans et TPE des zones d’activités', text: 'Sociétés du bâtiment, de la maintenance et des services, installées aux Paluds ou à Napollon : une vitrine claire, des pages services précises et un site qui rassure les donneurs d’ordre.' },
      { name: 'Commerces et artisanat de centre-ville', text: 'Boutiques, créateurs, métiers d’art : visibilité sur Google Maps, horaires à jour, photos des produits, éventuellement vente ou réservation en ligne.' },
      { name: 'Services aux particuliers', text: 'Dépannage, rénovation, coiffure, auto-écoles, aides à domicile : les clients cherchent près de chez eux ; nous travaillons les recherches du type « métier + Aubagne ».' },
      { name: 'Santé et professions libérales', text: 'Cabinets et praticiens du Pays d’Aubagne : informations pratiques, prise de rendez-vous, avis Google valorisés.' },
    ],
    searches: ['création site internet Aubagne', 'agence web Aubagne', 'SEO Aubagne', 'site vitrine Aubagne'],
    faq: [
      { q: 'Un site est-il utile pour une petite entreprise à Aubagne ?', a: 'Oui, d’autant plus que peu d’entreprises locales soignent leur présence en ligne. Un site rapide, une fiche Google complète et quelques pages services suffisent souvent à passer devant des concurrents établis.' },
      { q: 'Travaillez-vous avec des entreprises des zones d’activités ?', a: 'Oui : artisans, prestataires de maintenance, sociétés de services. Nous mettons en avant vos références, vos certifications et vos zones d’intervention.' },
      { q: 'Faut-il se déplacer ?', a: 'Pas nécessairement. Le brief se fait en visioconférence ou sur place selon le projet ; tout le reste (maquette, livraison, formation) se fait à distance.' },
    ],
  },

  'la-ciotat': {
    intro: [
      'La Ciotat, environ 36 000 habitants, est une ville portuaire dont l’identité est très forte : le Vieux-Port, l’ancien chantier naval devenu l’un des grands sites européens de réparation de yachts, l’Eden Théâtre (souvent présenté comme la plus ancienne salle de cinéma encore en activité) et la proximité des calanques. Sa population double ou presque en été.',
      'Cette saisonnalité change la façon de construire un site : il faut être visible en haute saison pour les visiteurs, et en hors saison pour les habitants et les professionnels. Nous adaptons les contenus et la fiche Google pour répondre aux deux publics.',
    ],
    sectors: [
      { name: 'Nautisme et métiers du port', text: 'Chantiers, prestataires de maintenance, services aux plaisanciers : un site clair, bilingue si besoin, qui présente vos compétences et vos références à une clientèle souvent internationale.' },
      { name: 'Restauration, hôtellerie et loisirs', text: 'Horaires saisonniers, photos, réservation, avis : l’essentiel se joue sur Google Maps et sur mobile, au moment où le visiteur décide.' },
      { name: 'Artisans du bâtiment', text: 'Rénovation de résidences secondaires, piscines, aménagements extérieurs : pages de réalisations et SEO local sur La Ciotat et les communes voisines.' },
      { name: 'Immobilier et services', text: 'Agences, conciergeries, gestion de locations saisonnières : sites avec annonces ou prise de contact rapide, et contenus qui répondent aux questions des propriétaires.' },
    ],
    searches: ['création site internet La Ciotat', 'agence web La Ciotat', 'SEO La Ciotat', 'site vitrine La Ciotat'],
    faq: [
      { q: 'Comment gérer la saisonnalité sur Google à La Ciotat ?', a: 'En mettant à jour la fiche Google (horaires d’été et d’hiver, photos, publications) et en prévoyant sur le site des contenus utiles toute l’année. Les recherches des visiteurs et celles des habitants ne tombent pas aux mêmes périodes.' },
      { q: 'Faut-il un site en plusieurs langues ?', a: 'Si vous avez une clientèle étrangère (plaisanciers, touristes), une version anglaise des pages essentielles est très utile. Nous le prévoyons dès la conception plutôt qu’en rustine.' },
      { q: 'Vous intervenez à distance ?', a: 'Oui, c’est notre mode de travail habituel : visioconférence pour le brief et les validations, livraison et formation à distance. Un rendez-vous sur place reste possible selon le projet.' },
    ],
  },

  martigues: {
    intro: [
      'Martigues, environ 50 000 habitants, est surnommée la « Venise provençale » pour ses canaux et le célèbre Miroir aux oiseaux. C’est aussi une ville industrielle, au bord de l’étang de Berre, à proximité des sites de Lavéra et de la zone de Fos : un tissu économique mêlant commerces de quartier, plaisance et sous-traitance industrielle.',
      'Deux clientèles très différentes y coexistent : les particuliers qui cherchent un commerçant ou un artisan à Jonquières, Ferrières ou L’Île, et les industriels qui cherchent un prestataire fiable. Nous construisons des sites distincts dans leur ton et leur parcours selon que vous vendez aux uns ou aux autres.',
    ],
    sectors: [
      { name: 'Sous-traitance et maintenance industrielle', text: 'Entreprises travaillant pour les sites de l’étang de Berre et de Fos : site corporate sobre, présentation des compétences, certifications et secteurs d’intervention, formulaire de demande de devis professionnel.' },
      { name: 'Commerces et restauration', text: 'Centre ancien, quais, marchés : fiche Google complète, photos, horaires et avis, pour être choisi au moment où l’on cherche « près de moi ».' },
      { name: 'Plaisance et tourisme', text: 'Locations, balades, hébergements : pages mobiles, réservation simple et contenus saisonniers.' },
      { name: 'Artisans et services', text: 'Bâtiment, dépannage, auto, services à domicile : pages par prestation et SEO local sur Martigues et les communes voisines (Port-de-Bouc, Châteauneuf-les-Martigues, Sausset-les-Pins).' },
    ],
    searches: ['site internet Martigues', 'agence web Martigues', 'SEO Martigues', 'création site vitrine Martigues'],
    faq: [
      { q: 'Faites-vous des sites pour des entreprises industrielles ?', a: 'Oui : site corporate, pages métiers, certifications, références et demande de devis dédiée. Le ton et la structure sont différents d’un site de commerce de proximité.' },
      { q: 'Peut-on viser aussi Port-de-Bouc, Fos ou Istres ?', a: 'Oui. Nous indiquons vos communes d’intervention sur le site et sur la fiche Google, sans multiplier les pages quasi identiques, ce que Google pénalise.' },
      { q: 'Quel budget prévoir ?', a: 'Une landing page démarre à 699 € HT ; un site vitrine de 5 à 8 pages se chiffre après un court brief. Le devis est fixe et détaillé.' },
    ],
  },

  toulon: {
    intro: [
      'Toulon, environ 175 000 habitants, est la préfecture du Var et la première base navale française. Entre le port militaire, le Vieux-Toulon, le Mourillon et le Mont Faron, la ville réunit une économie liée à la Défense, un fort secteur de santé et services, et une clientèle locale nombreuse qui cherche d’abord sur Google Maps.',
      'Sur un marché aussi grand, il faut se démarquer par la précision : pages services détaillées, quartiers desservis, avis récents. Nous construisons des sites qui rassurent à la première visite et qui facilitent la prise de contact, avec une fiche Google travaillée pour le pack local.',
    ],
    sectors: [
      { name: 'Entreprises liées à la Défense et à la marine', text: 'Sous-traitants, prestataires techniques, services aux équipages : site corporate sérieux, présentation claire des compétences et des habilitations, contact professionnel.' },
      { name: 'Santé et professions libérales', text: 'Cabinets médicaux et paramédicaux, avocats, experts-comptables : prise de rendez-vous, informations pratiques et avis valorisés.' },
      { name: 'Restauration, commerces et nautisme', text: 'Centre-ville, Mourillon, port : fiche Google complète, photos, horaires, et pages dédiées pour la plaisance et les services nautiques.' },
      { name: 'Artisans et services aux particuliers', text: 'Bâtiment, dépannage, rénovation : pages par prestation, zones d’intervention précises, bouton d’appel sur mobile.' },
    ],
    searches: ['agence web Toulon', 'création site internet Toulon', 'SEO Toulon', 'référencement Google Maps Toulon'],
    faq: [
      { q: 'Comment se démarquer sur Google à Toulon ?', a: 'Par la précision plutôt que le volume : pages détaillées par service, quartiers et communes desservis, fiche Google complète et avis réguliers. Les concurrents généralistes sont nombreux, les concurrents bien référencés beaucoup moins.' },
      { q: 'Travaillez-vous avec le Var à distance ?', a: 'Oui. Brief et validations en visioconférence, livraison et formation à distance. Un rendez-vous sur place est possible selon le projet.' },
      { q: 'Peut-on cibler aussi Hyères, La Seyne ou La Valette ?', a: 'Oui, en les citant comme zones d’intervention sur le site et la fiche Google. Nous évitons de créer une page par commune sans contenu propre.' },
    ],
  },
}

export function hasCityContent(slug: string) {
  return slug in CITY_CONTENT
}
