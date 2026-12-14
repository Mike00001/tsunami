export interface HeroSlide {
  id: string;
  image: string;
  imageMobile: string;
  eyebrow: string;
  title: string;
  description: string;
}

export interface MarineSpecies {
  slug: string;
  name: string;
  thumb: string;
  full: string;
}

export interface BoardMember {
  id: string;
  name: string;
  role: string;
  photo: string;
}

export interface LifrasDoc {
  title: string;
  badge: string;
  file: string;
}

export interface PricingFormula {
  name: string;
  price: string;
  description: string;
  featured?: boolean;
}

export interface GalleryAlbum {
  id: string;
  title: string;
  year: string;
  count: number;
}

export const SITE_META = {
  name: 'Tsunami Diving School',
  shortName: 'TDS',
  legalForm: 'A.S.B.L.',
  phoneDisplay: '0494/53 59 47',
  phoneHref: 'tel:+32494535947',
  presidentName: 'Éric Le Teno',
  clubAddress: 'Rue du Molenblok, 55 — 1120 Bruxelles',
  poolName: 'Piscine de Neder-Over-Heembeek',
  poolAddress: 'Rue de Lombartzyde 120, 1120 Bruxelles',
  poolSchedule: 'Chaque mercredi de 20h15 précises à 21h15',
  ibanDisplay: 'BE65 9799 4854 3096',
  googleFormUrl:
    'https://docs.google.com/forms/d/e/1FAIpQLSfIm1blGA6PhI2gUO4Yb7GfmrGvktCnvlKnxtdEhHA9OmewEw/viewform',
  googleMapsEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2516.666643976441!2d4.37695350000001!3d50.89287990000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47c3c2fcbeca7bf9%3A0xd5f98a3316a352a0!2sRue+de+Lombartzyde+120%2C+1120+Bruxelles!5e0!3m2!1sfr!2sbe!4v1423324323120',
  googleMapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Rue+de+Lombartzyde+120,+1120+Bruxelles',
  googleCalendarMonthUrl:
    'https://calendar.google.com/calendar/embed?height=640&wkst=2&bgcolor=%23ffffff&ctz=Europe%2FBrussels&src=c2VjcmV0YXJpYXQudHN1bmFtaUBnbWFpbC5jb20&color=%230B3B66&showTitle=0&showNav=1&showPrint=0&showCalendars=0&mode=MONTH',
  googleCalendarAgendaUrl:
    'https://calendar.google.com/calendar/embed?height=560&wkst=2&bgcolor=%23ffffff&ctz=Europe%2FBrussels&src=c2VjcmV0YXJpYXQudHN1bmFtaUBnbWFpbC5jb20&color=%230B3B66&showTitle=0&showNav=1&showPrint=0&showCalendars=0&mode=AGENDA',
  lifrasUrl: 'https://www.lifras.be',
  dsmUrl: 'https://www.diving-scuba-marine.com/fr/',
};

export const NAV_LINKS = [
  { label: 'Accueil', href: '/' },
  { label: 'Le club', href: '/club/' },
  { label: "L'école", href: '/ecole/' },
  { label: 'Inscription', href: '/inscription/' },
  { label: 'Agenda', href: '/agenda/' },
  { label: 'Galerie', href: '/galerie/' },
  { label: 'Contact', href: '/contact/' },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    image: '/images/hero/test14.webp',
    imageMobile: '/images/hero/test14-sm.webp',
    eyebrow: 'École & Club de plongée à Bruxelles',
    title: 'TSUNAMI DIVING SCHOOL',
    description:
      'La Tsunami Diving School est une A.S.B.L. qui enseigne la pratique de la plongée sous-marine à la piscine de Neder-Over-Heembeek.',
  },
  {
    id: 'slide-2',
    image: '/images/hero/test16.webp',
    imageMobile: '/images/hero/test16-sm.webp',
    eyebrow: 'Affiliation officielle LIFRAS • FEBRAS • CMAS',
    title: 'DES FORMATEURS EXPÉRIMENTÉS',
    description:
      "Nous sommes garants du respect des règles de l'enseignement et du code d’Éthique de la Lifras.",
  },
  {
    id: 'slide-3',
    image: '/images/hero/test4.webp',
    imageMobile: '/images/hero/test4-sm.webp',
    eyebrow: 'Plongée plaisir & convivialité',
    title: "LA ZÉNITUDE SOUS L'EAU",
    description:
      "Un sport complet qui apporte des bienfaits au niveau physique mais également un grand apaisement et un bien-être du corps et de l'esprit.",
  },
];

export const HOME_VALUES = [
  {
    title: 'Plongée plaisir & sécurité',
    text: 'Une équipe de passionnés qui enseigne et pratique la plongée plaisir en toute sécurité',
  },
  {
    title: 'Progression & brevets',
    text: 'La possibilité de vous former, d’évoluer et de vous perfectionner dans vos brevets',
  },
  {
    title: 'À votre rythme',
    text: 'Un cadre sportif où chacun peut évoluer à son rythme et ses capacités',
  },
  {
    title: 'Sorties & mers chaudes',
    text: 'Des sorties en milieux naturels et des voyages en mers chaudes',
  },
  {
    title: 'Esprit convivial',
    text: 'Une ambiance conviviale et décontractée',
  },
];

export const MARINE_SPECIES: MarineSpecies[] = [
  {
    slug: 'requin-baleine',
    name: 'Requin baleine',
    thumb: '/images/species/requin-baleine.webp',
    full: '/images/species/requin-baleine-lg.webp',
  },
  {
    slug: 'tortue',
    name: 'Tortue',
    thumb: '/images/species/tortue.webp',
    full: '/images/species/tortue-lg.webp',
  },
  {
    slug: 'pterois',
    name: 'Ptéroïs ou Rascasse volante',
    thumb: '/images/species/pterois.webp',
    full: '/images/species/pterois-lg.webp',
  },
  {
    slug: 'poisson-clown',
    name: 'Poisson clown',
    thumb: '/images/species/poisson-clown.webp',
    full: '/images/species/poisson-clown-lg.webp',
  },
  {
    slug: 'anemones',
    name: 'Anémones',
    thumb: '/images/species/anemones.webp',
    full: '/images/species/anemones-lg.webp',
  },
  {
    slug: 'nudibranche',
    name: 'Nudibranche ou Limace de mer pyjamas',
    thumb: '/images/species/nudibranche.webp',
    full: '/images/species/nudibranche-lg.webp',
  },
];

export const BOARD_MEMBERS: BoardMember[] = [
  {
    id: 'eric',
    name: 'Eric Le Teno',
    role: 'Président',
    photo: '/images/team/eric.webp',
  },
  {
    id: 'vincent',
    name: 'Vincent Lingier',
    role: 'Vice-président',
    photo: '/images/team/vincent.webp',
  },
  {
    id: 'jeanfrancois',
    name: 'Jean-François Berlemont',
    role: 'Trésorier',
    photo: '/images/team/jeanfrancois.webp',
  },
  {
    id: 'yves',
    name: 'Yves Hackray',
    role: 'Secrétaire',
    photo: '/images/team/yves.webp',
  },
  {
    id: 'fred',
    name: 'Fred Ballard',
    role: "Chef d'école",
    photo: '/images/team/fred.webp',
  },
  {
    id: 'sabrina',
    name: 'Sabrina Garcia Garrido',
    role: 'Communication',
    photo: '/images/team/sabrina.webp',
  },
  {
    id: 'alexia',
    name: 'Alexia Van Craenenbroeck',
    role: "Gestion d'événements",
    photo: '/images/team/alexia.webp',
  },
];

export const LIFRAS_DIVER_DOCS: LifrasDoc[] = [
  {
    title: 'Plongeur Première étoile',
    badge: '1★',
    file: '/doc/P1_Standards_Lifras_201301.pdf',
  },
  {
    title: 'Plongeur Deuxième étoile',
    badge: '2★',
    file: '/doc/P2_Standards_Lifras_201501.pdf',
  },
  {
    title: 'Plongeur Troisième étoile',
    badge: '3★',
    file: '/doc/P3_Standards_Lifras_201301.pdf',
  },
  {
    title: 'Plongeur Quatrième étoile',
    badge: '4★',
    file: '/doc/P4_Standards_Lifras_201301.pdf',
  },
];

export const LIFRAS_INSTRUCTOR_DOCS: LifrasDoc[] = [
  {
    title: 'Moniteur Club',
    badge: 'MC',
    file: '/doc/MC_Standards_LIFRAS_201301.pdf',
  },
  {
    title: 'Moniteur Fédéral',
    badge: 'MF',
    file: '/doc/MF_Standards_LIFRAS_201401.pdf',
  },
  {
    title: 'Moniteur National',
    badge: 'MN',
    file: '/doc/MN_Standards_201501.pdf',
  },
];

export const MAIN_SUBSCRIPTION_INCLUDES = [
  "L'affiliation à la LIFRAS — Ligue Francophone d'Activités Sous-Marines — et à travers elle à la FEBRAS (Fédération Belge) ainsi qu'à la CMAS.",
  'Une assurance individuelle « accidents » ainsi qu’une responsabilité civile, valables toutes deux dans le cadre de la plongée réglementée.',
  'Une revue trimestrielle éditée par la LIFRAS (L’Hippocampe).',
  'L’encadrement lors des cours pratiques, théoriques et des plongées.',
  'L’utilisation du matériel du club.',
  "L'entrée annuelle à la piscine de l'école lors de l'entraînement hebdomadaire (voir calendrier).",
  "Le droit à la participation ou à l'inscription à toutes les activités et voyages organisés par l'école.",
];

export const OTHER_FORMULAS: PricingFormula[] = [
  {
    name: 'Cotisation — Membre Adhérent',
    price: '140 €',
    description:
      'Taillée sur mesure pour les plongeurs occasionnels qui souhaitent à la fois être assurés par la Lifras et soutenir le Club.',
  },
  {
    name: 'Cotisation — Deuxième appartenance',
    price: '130 €',
    description:
      "Idéale pour ceux qui sont tentés par l'offre du Tsunami en complément à leur club de base affilié à la CMAS.",
  },
  {
    name: "Cotisation — T'supporter",
    price: '50 €',
    description:
      'Réservée aux anciens plongeurs ou anciens membres qui souhaitent soutenir le club dans lequel ils ont évolué un temps et rester en contact avec ses activités.',
  },
];

export const GALLERY_ALBUMS: GalleryAlbum[] = [
  { id: 'mozambique', title: 'Mozambique', year: '2012', count: 12 },
  { id: 'maldives', title: 'Maldives', year: '2011', count: 12 },
  { id: 'bali', title: 'Bali', year: '2008', count: 18 },
  { id: 'egypte', title: 'Égypte', year: '2004', count: 12 },
];
