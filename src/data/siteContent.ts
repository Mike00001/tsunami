import type { Locale } from '../utils/url';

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
  clubAddressEn: 'Rue du Molenblok, 55 — 1120 Brussels',
  poolNameFr: 'Piscine de Neder-Over-Heembeek',
  poolNameEn: 'Neder-Over-Heembeek Swimming Pool',
  poolAddressFr: 'Rue de Lombartzyde 120, 1120 Bruxelles',
  poolAddressEn: 'Rue de Lombartzyde 120, 1120 Brussels',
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

export const I18N = {
  fr: {
    brandSubtitle: 'Diving School • Bruxelles',
    ctaTryDive: 'Baptême gratuit',
    poolSchedule: 'Chaque mercredi de 20h15 précises à 21h15',
    poolShortSchedule: 'Mercredi 20h15',
    poolName: SITE_META.poolNameFr,
    poolAddress: SITE_META.poolAddressFr,
    clubAddress: SITE_META.clubAddress,
    nav: [
      { label: 'Accueil', href: '/' },
      { label: 'Le club', href: '/club/' },
      { label: "L'école", href: '/ecole/' },
      { label: 'Inscription', href: '/inscription/' },
      { label: 'Agenda', href: '/agenda/' },
      { label: 'Galerie', href: '/galerie/' },
      { label: 'Contact', href: '/contact/' },
    ],
    ui: {
      openMenu: 'Ouvrir le menu de navigation',
      mainNav: 'Navigation principale',
      mobileNav: 'Navigation mobile',
      poolTraining: 'Entraînement Piscine',
      switchLangLabel: 'Passer le site en anglais',
      footerAffiliation: 'A.S.B.L. • Affiliée LIFRAS / CMAS',
      footerTagline:
        'École et club de plongée sous-marine à Bruxelles. Faire de la belle et bonne plongée dans une ambiance conviviale et décontractée.',
      bxlSupport: 'Avec le soutien de la Ville de Bruxelles',
      bxlDept: 'Culture, Jeunesse, Sport',
      footerNavTitle: 'Navigation',
      footerContactTitle: 'Nous contacter & Baptême gratuit',
      footerContactDesc:
        'Éric, le président du club, est à votre disposition pour répondre à toutes vos questions et fixer un rendez-vous pour un baptême gratuit.',
      phoneLabel: 'Téléphone (Éric Le Teno)',
      poolBoxTitle: 'Piscine (Entraînements)',
      clubBoxTitle: 'Adresse du club',
      contactFormLink: 'Formulaire de contact',
      lightboxClose: 'Fermer la photo',
      lightboxPrev: 'Photo précédente',
      lightboxNext: 'Photo suivante',
      lightboxDefaultBadge: 'Galerie',
    },
    heroSlides: [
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
    ] as HeroSlide[],
    home: {
      metaTitle: 'TSUNAMI DIVING SCHOOL — École & Club de plongée sous-marine à Bruxelles',
      metaDesc:
        'TSUNAMI DIVING SCHOOL est une école et un club de plongée sous-marine à Bruxelles (A.S.B.L. affiliée LIFRAS, piscine de Neder-Over-Heembeek). Baptême gratuit.',
      discoverClub: 'Découvrir le club',
      badgeTitle: "Envie d'essayer sous l'eau ?",
      badgeSub: 'Prendre rendez-vous avec nos moniteurs →',
      diveCue: 'Plonger',
      welcomeEyebrow: 'École de plongée à Bruxelles',
      welcomeTitle: 'BIENVENUE SUR LE SITE DU TSUNAMI DIVING SCHOOL',
      valuesTitle: 'Nos valeurs',
      valuesIntro1:
        'Le Tsunami Diving School (TDS) est une école de plongée qui évolue autour d’un objectif premier : ',
      valuesIntroBold: 'faire de la belle et bonne plongée dans une ambiance décontractée.',
      valuesIntro2:
        ' Que vous soyez débutant ou déjà formé à la pratique de la plongée, le Tsunami vous propose un encadrement bénévole de qualité grâce à son équipe de moniteurs / instructeurs expérimentés.',
      findWithUs: 'Vous trouverez chez nous',
      values: [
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
      ],
      schoolCardBadge: 'LIFRAS • FEBRAS • CMAS',
      schoolCardTitle: 'Découvrir notre enseignement',
      schoolCardDesc:
        'Du baptême aux brevets plongeurs et moniteurs : consultez notre approche et les standards officiels.',
      schoolCardCta: "Explorer l'école",
      portalBadge: 'Initiation offerte en piscine',
      portalTitle:
        'Envie de nous essayer ? Nous vous offrons un baptême plongée avec des moniteurs expérimentés.',
      portalCtaPrimary: 'Fixer un rendez-vous',
      portalCtaSecondary: "Modalités d'inscription",
      faunaEyebrow: 'Exploration sous-marine',
      faunaTitle: 'Rencontres au fil de nos plongées',
      faunaAllPhotos: 'Voir les 54 photos de voyage',
      faunaCardTag: 'Vie marine',
      faunaLightboxBadge: 'Faune sous-marine',
    },
    marineSpecies: [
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
    ] as MarineSpecies[],
    club: {
      metaTitle: 'Le Club — TSUNAMI DIVING SCHOOL Bruxelles',
      metaDesc:
        "Découvrez l'histoire du club Tsunami Diving School à Bruxelles, son affiliation LIFRAS, ses entraînements à Neder-Over-Heembeek et son conseil d'administration.",
      eyebrow: 'Le Club • Tsunami Diving School',
      title: 'Qui sommes-nous',
      subtitle:
        'Camaraderie, encadrement bénévole LIFRAS et passion de la plongée sous-marine depuis le début des années 2000.',
      stats: [
        { value: '~30', label: 'Membres actifs' },
        { value: '6', label: 'Moniteurs & encadrants' },
        { value: 'LIFRAS', label: 'Fédération affiliée' },
        { value: 'Mercredi', label: 'Neder-Over-Heembeek' },
      ],
      historyTitle: 'Le Tsunami',
      historyParagraphs: [
        "L’idée Tsunami Diving School a été évoquée la première fois par un groupe d’amis plongeurs lors d’un voyage en Égypte, au tout début des années 2000. Chacun avait l’envie de se réunir autour d’une passion commune, le plaisir de la plongée, en mettant l'accent sur la camaraderie et la participation de chacun.",
        '15 ans plus tard, le Tsunami est toujours actif et se compose d’une trentaine de membres, animés par ses valeurs fondatrices.',
        "Le club est affilié à la Lifras (Ligue Francophone de Recherche et d'Activités Sous-Marines) et respecte donc ses règles pédagogiques. Notre encadrement est constitué d’un moniteur national, 3 moniteurs fédéraux, un moniteur club et un assistant moniteur.",
        'Hormis l’apprentissage piscine, nous explorons les différentes carrières belges et profitons régulièrement de Nemo33 comme outil pédagogique.',
        'Adeptes des eaux chaudes, nous organisons également des voyages, qui nous permettent de combiner des destinations régulières comme Estartit, la Côte d’Azur ou la Mer Rouge, avec des destinations uniques telles que les Maldives, la Malaisie ou le Mozambique, pour ne citer que les plus récentes.',
      ],
      poolTitle: 'La Piscine',
      poolParagraphs: [
        'Les entraînements pratiques ainsi que les cours théoriques se donnent le mercredi soir à la piscine de Neder-Over-Heembeek.',
        'Celle-ci offre la structure nécessaire à nos activités dans un encadrement convivial et familial.',
        'Chaque semaine, entouré de nos moniteurs, vous pourrez mettre en pratique les techniques acquises, obtenir un brevet ou encore actualiser les techniques de plongée aux nouvelles réglementations.',
      ],
      poolLink: "Consulter les horaires & l'agenda",
      dsmBadge: 'Partenaire équipement',
      dsmTitle: 'Avantages',
      dsmText:
        'Le Tsunami est club partenaire DSM, les membres bénéficient de prix avantageux notamment sur les achats et la location de matériel.',
      dsmCta: 'Visiter DSM (Diving Scuba Marine)',
      boardEyebrow: 'Une équipe bénévole engagée',
      boardTitle: "Le conseil d'administration",
      boardMembers: [
        { id: 'eric', name: 'Eric Le Teno', role: 'Président', photo: '/images/team/eric.webp' },
        { id: 'vincent', name: 'Vincent Lingier', role: 'Vice-président', photo: '/images/team/vincent.webp' },
        { id: 'jeanfrancois', name: 'Jean-François Berlemont', role: 'Trésorier', photo: '/images/team/jeanfrancois.webp' },
        { id: 'yves', name: 'Yves Hackray', role: 'Secrétaire', photo: '/images/team/yves.webp' },
        { id: 'fred', name: 'Fred Ballard', role: "Chef d'école", photo: '/images/team/fred.webp' },
        { id: 'sabrina', name: 'Sabrina Garcia Garrido', role: 'Communication', photo: '/images/team/sabrina.webp' },
        { id: 'alexia', name: 'Alexia Van Craenenbroeck', role: "Gestion d'événements", photo: '/images/team/alexia.webp' },
      ] as BoardMember[],
    },
    ecole: {
      metaTitle: "L'École & Formations LIFRAS — TSUNAMI DIVING SCHOOL Bruxelles",
      metaDesc:
        "Découvrez l'enseignement de la plongée sous-marine au Tsunami Diving School à Bruxelles : cursus et standards officiels LIFRAS du plongeur 1 étoile au moniteur.",
      eyebrow: "L'École • Formation & Standards LIFRAS",
      title: 'Notre enseignement',
      subtitle:
        'Une formation structurée, progressive et conviviale dans le respect des standards pédagogiques et du code d’éthique de la LIFRAS.',
      block1Title: 'Un cursus reconnu affilié à la LIFRAS',
      block1P1:
        "Affiliée à la LIFRAS (Ligue Francophone de Recherche et d'Activités Sous-Marines), et à travers elle à la FEBRAS ainsi qu'à la CMAS, la Tsunami Diving School garantit le respect des règles de l'enseignement et du code d’éthique fédéral.",
      block1P2:
        "Accessible dès l’âge de 14 ans (sous réserve d'un accord médical), notre école accueille aussi bien les débutants souhaitant découvrir la plongée lors d'un baptême gratuit que les plongeurs désireux d'évoluer et de se perfectionner dans leurs brevets, chacun à son rythme et selon ses capacités.",
      block2Title: 'De la piscine au milieu naturel',
      block2P1:
        'Les entraînements pratiques et les cours théoriques sont dispensés chaque mercredi soir à la piscine de Neder-Over-Heembeek par notre équipe bénévole expérimentée (1 moniteur national, 3 moniteurs fédéraux, 1 moniteur club et 1 assistant moniteur).',
      block2P2:
        'Pour accompagner votre progression technique en toute sécurité, l’apprentissage en piscine est régulièrement complété par des séances en fosse à Nemo 33, des sorties dans les carrières belges et en Zélande, ainsi que des voyages en mers chaudes.',
      diversEyebrow: 'Cursus Plongeurs',
      diversTitle: 'Brevets Plongeurs',
      diversCount: '4 standards PDF',
      instructorsEyebrow: 'Cursus Encadrement',
      instructorsTitle: 'Brevets Moniteurs',
      instructorsCount: '3 standards PDF',
      pdfSubtitle: 'Standard officiel LIFRAS (PDF)',
      diverDocs: [
        { title: 'Plongeur Première étoile', badge: '1★', file: '/doc/P1_Standards_Lifras_201301.pdf' },
        { title: 'Plongeur Deuxième étoile', badge: '2★', file: '/doc/P2_Standards_Lifras_201501.pdf' },
        { title: 'Plongeur Troisième étoile', badge: '3★', file: '/doc/P3_Standards_Lifras_201301.pdf' },
        { title: 'Plongeur Quatrième étoile', badge: '4★', file: '/doc/P4_Standards_Lifras_201301.pdf' },
      ] as LifrasDoc[],
      instructorDocs: [
        { title: 'Moniteur Club', badge: 'MC', file: '/doc/MC_Standards_LIFRAS_201301.pdf' },
        { title: 'Moniteur Fédéral', badge: 'MF', file: '/doc/MF_Standards_LIFRAS_201401.pdf' },
        { title: 'Moniteur National', badge: 'MN', file: '/doc/MN_Standards_201501.pdf' },
      ] as LifrasDoc[],
      ctaBoxTitle: 'Prêt à démarrer votre formation ?',
      ctaBoxSub: "Essayez gratuitement lors d'un baptême ou rejoignez le club (Chaque mercredi de 20h15 précises à 21h15).",
      ctaBoxBtn: "S'inscrire →",
    },
    inscription: {
      metaTitle: 'Inscription & Tarifs — TSUNAMI DIVING SCHOOL Bruxelles',
      metaDesc:
        "Informations générales et modalités pour s'inscrire au club et école de plongée sous-marine Tsunami Diving School à Bruxelles (dès 14 ans).",
      eyebrow: 'Rejoindre le Tsunami • Dès 14 ans',
      title: 'Faites le premier pas',
      subtitle:
        'Le Tsunami accueille et forme des plongeurs, dès l’âge de 14 ans, à la pratique de la plongée. Celle-ci est accessible à tous, sous réserve d’un accord médical.',
      mainBadge: 'Formule complète • Membre effectif',
      mainTitle: "Modalités d'inscription",
      perYear: '/ an',
      fromAge: 'Accessible dès 14 ans',
      includesHeading: 'L’inscription au club comprend :',
      includesLifrasBefore: "L'affiliation à la ",
      includesLifrasAfter:
        " — Ligue Francophone d'Activités Sous-Marines — et à travers elle à la FEBRAS (Fédération Belge) ainsi qu'à la CMAS.",
      includesRest: [
        'Une assurance individuelle « accidents » ainsi qu’une responsabilité civile, valables toutes deux dans le cadre de la plongée réglementée.',
        'Une revue trimestrielle éditée par la LIFRAS (L’Hippocampe).',
        'L’encadrement lors des cours pratiques, théoriques et des plongées.',
        'L’utilisation du matériel du club.',
        "L'entrée annuelle à la piscine de l'école lors de l'entraînement hebdomadaire (voir calendrier).",
        "Le droit à la participation ou à l'inscription à toutes les activités et voyages organisés par l'école.",
      ],
      ctaSteps: "S'inscrire en 3 étapes",
      ctaTryDive: 'Demander un baptême gratuit',
      otherEyebrow: 'Autres formules disponibles',
      otherTitle: 'Cotisations adaptées à votre profil',
      otherFormulas: [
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
      ] as PricingFormula[],
      stepsEyebrow: 'Démarche simple & rapide',
      stepsHeading:
        'Votre inscription sera validée lorsque vous aurez effectué les opérations suivantes :',
      step1Title: "Formulaire d'inscription",
      step1Desc: "Avoir complété et transmis le formulaire d'inscription en ligne du club.",
      step1Btn: 'Remplir le formulaire',
      step2Title: 'Certificat médical',
      step2Desc:
        'Avoir passé un examen médical de non contre-indication à la pratique de la plongée sous-marine. Faire remplir le formulaire ci-joint par un médecin compétent dans ce domaine.',
      step2Btn: 'Télécharger le certificat (PDF)',
      step3Title: 'Versement de la cotisation',
      step3DescBefore:
        'Avoir versé le montant de la cotisation sur le compte ci-dessous en mentionnant en communication le ',
      step3DescBold: 'nom et prénom',
      step3DescAfter: ' de la personne à inscrire.',
      ibanLabel: 'Compte IBAN Tsunami',
      copyBtn: 'Copier',
      copiedBtn: 'Copié ✓',
      equivTitle: 'Équivalence PADI-CMAS et les règles de validité',
      equivDesc:
        'Déjà breveté dans une autre fédération ? Consultez les passerelles officielles sur le portail de la LIFRAS.',
      equivBtn: 'Portail LIFRAS',
    },
    agenda: {
      metaTitle: 'Agenda & Activités — TSUNAMI DIVING SCHOOL Bruxelles',
      metaDesc:
        'Activités à Bruxelles du club et école de plongée Tsunami : entraînements piscine le mercredi à Neder-Over-Heembeek, sorties carrières, Zélande et voyages.',
      eyebrow: 'Agenda • Entraînements, Sorties & Voyages',
      title: 'Nos rendez-vous',
      subtitle:
        'Retrouvez le calendrier en direct de nos entraînements hebdomadaires en piscine, sorties club et événements.',
      badge: 'Calendrier activités',
      trainingTitle: 'Entraînements Piscine du Mercredi',
      trainingDesc:
        "Les entraînements ont lieu chaque mercredi, encadrés par nos moniteurs, à la piscine de Neder-Over-Heembeek. La session débute à 20h15 précise jusqu'à 21h15.",
      equipmentNote:
        'Équipement personnel requis : vous devez vous munir de vos palmes, masque et tuba.',
      scheduleLabel: 'Horaire',
      scheduleVal: 'Mercredi • 20h15 – 21h15',
      locationLabel: 'Lieu',
      calHeader: 'Agenda en direct — Tsunami Diving School',
      calViewAgenda: 'Vue Planning',
      calViewMonth: 'Vue Mois',
      calIframeTitle: 'Calendrier Google Tsunami Diving School',
      tripsTitle: 'Voyages',
      tripsDesc:
        'Les voyages du Tsunami sont organisés en fonction de la demande des membres. Nous privilégions des régions offrant une grande diversité marine, des plongées de qualité, un encadrement dédié et la convivialité. Nous évitons donc les grandes usines à plongeurs et les cadences infernales. Et dans la mesure du possible, nous en profitons pour visiter le pays d’accueil.',
      tripsBtn: 'Voir nos photos de voyage',
      outingsTitle: 'Sorties Club',
      outingsDesc:
        'Nous organisons régulièrement des plongées dans les carrières belges ainsi qu’en Zélande. Ces activités sont organisées à la demande.',
      outingsBtn: "Nous rejoindre lors d'une activité →",
    },
    galerie: {
      metaTitle: 'Galerie Voyages — TSUNAMI DIVING SCHOOL Bruxelles',
      metaDesc:
        'Découvrez les photos des voyages plongée du club Tsunami Diving School : Mozambique, Maldives, Bali et Égypte.',
      eyebrow: "Souvenirs d'exploration • 54 clichés",
      title: 'Nos photos de voyage',
      subtitle:
        'Plongez dans les albums souvenirs de nos voyages club en eaux chaudes : Mozambique, Maldives, Bali et Mer Rouge.',
      filterAria: 'Filtrer par destination de voyage',
      allDestinations: 'Toutes les destinations',
      photosUnit: 'photos',
      photoLabel: 'Photo',
      zoomAria: 'Agrandir',
      albums: [
        { id: 'mozambique', title: 'Mozambique', year: '2012', count: 12 },
        { id: 'maldives', title: 'Maldives', year: '2011', count: 12 },
        { id: 'bali', title: 'Bali', year: '2008', count: 18 },
        { id: 'egypte', title: 'Égypte', year: '2004', count: 12 },
      ] as GalleryAlbum[],
    },
    contact: {
      metaTitle: 'Contact & Baptême Gratuit — TSUNAMI DIVING SCHOOL Bruxelles',
      metaDesc:
        "Contactez le club Tsunami Diving School à Bruxelles pour toute demande d'information ou pour fixer un rendez-vous pour un baptême de plongée gratuit à Neder-Over-Heembeek.",
      eyebrow: 'Contact • Renseignements & Baptême Gratuit',
      title: 'Nous contacter',
      subtitle:
        'Éric, le président du club, est à votre disposition pour répondre à toutes vos questions et fixer un rendez-vous pour un baptême gratuit.',
      formBadge: "Formulaire d'information",
      formHeading: "Pour toute demande d'information, merci de compléter ce formulaire",
      quickSubjectLabel: 'Sujet rapide :',
      quickSubjects: [
        'Demande de baptême gratuit',
        'Inscription au club',
        "Demande d'information",
      ],
      defaultBaptismSubject: 'Demande de baptême gratuit',
      fieldName: 'Identité',
      fieldNamePlaceholder: 'Votre nom et prénom',
      fieldEmail: 'Email',
      fieldEmailPlaceholder: 'Votre adresse mail',
      fieldSubject: 'Objet du message',
      fieldSubjectPlaceholder: 'Objet',
      fieldMessage: 'Message',
      fieldMessagePlaceholder:
        'Votre question ou vos disponibilités pour un baptême un mercredi soir...',
      submitBtn: 'Envoi',
      demoSuccessTitle: 'Message validé (Version de démonstration)',
      demoSuccessTextBefore:
        'Dans la version en production, votre message sera transmis directement au secrétariat du Tsunami Diving School. Vous pouvez également joindre Éric par téléphone au ',
      poolTag: "Lieu d'entraînement",
      adminTag: 'Contact & Administration',
      adminTitle: 'Siège du club • Éric Le Teno',
      telPrefix: 'Tél. :',
      mapTitle: 'La piscine de Neder-Over-Heembeek',
      mapDirections: 'Itinéraire',
      mapIframeTitle: "Plan d'accès Piscine de Neder-Over-Heembeek",
    },
  },

  en: {
    brandSubtitle: 'Diving School • Brussels',
    ctaTryDive: 'Free Try Dive',
    poolSchedule: 'Every Wednesday from 8:15 PM sharp to 9:15 PM',
    poolShortSchedule: 'Wednesdays 8:15 PM',
    poolName: SITE_META.poolNameEn,
    poolAddress: SITE_META.poolAddressEn,
    clubAddress: SITE_META.clubAddressEn,
    nav: [
      { label: 'Home', href: '/' },
      { label: 'The Club', href: '/club/' },
      { label: 'The School', href: '/ecole/' },
      { label: 'Join Us', href: '/inscription/' },
      { label: 'Schedule', href: '/agenda/' },
      { label: 'Gallery', href: '/galerie/' },
      { label: 'Contact', href: '/contact/' },
    ],
    ui: {
      openMenu: 'Open navigation menu',
      mainNav: 'Main navigation',
      mobileNav: 'Mobile navigation',
      poolTraining: 'Pool Training',
      switchLangLabel: 'Basculer le site en français',
      footerAffiliation: 'Non-profit (A.S.B.L.) • LIFRAS / CMAS Affiliated',
      footerTagline:
        'Scuba diving school and club in Brussels. Enjoying great, safe diving in a friendly and relaxed atmosphere.',
      bxlSupport: 'With the support of the City of Brussels',
      bxlDept: 'Culture, Youth, Sports',
      footerNavTitle: 'Navigation',
      footerContactTitle: 'Contact Us & Free Try Dive',
      footerContactDesc:
        'Éric, the club president, is available to answer any questions and arrange an appointment for a free introductory try dive.',
      phoneLabel: 'Phone (Éric Le Teno)',
      poolBoxTitle: 'Swimming Pool (Training)',
      clubBoxTitle: 'Club Registered Office',
      contactFormLink: 'Contact form',
      lightboxClose: 'Close photo',
      lightboxPrev: 'Previous photo',
      lightboxNext: 'Next photo',
      lightboxDefaultBadge: 'Gallery',
    },
    heroSlides: [
      {
        id: 'slide-1',
        image: '/images/hero/test14.webp',
        imageMobile: '/images/hero/test14-sm.webp',
        eyebrow: 'Scuba Diving School & Club in Brussels',
        title: 'TSUNAMI DIVING SCHOOL',
        description:
          'Tsunami Diving School is a non-profit association (A.S.B.L.) teaching scuba diving at the Neder-Over-Heembeek swimming pool in Brussels.',
      },
      {
        id: 'slide-2',
        image: '/images/hero/test16.webp',
        imageMobile: '/images/hero/test16-sm.webp',
        eyebrow: 'Official Affiliation • LIFRAS • FEBRAS • CMAS',
        title: 'EXPERIENCED INSTRUCTORS',
        description:
          'We uphold the highest teaching standards and strictly follow the LIFRAS Code of Ethics.',
      },
      {
        id: 'slide-3',
        image: '/images/hero/test4.webp',
        imageMobile: '/images/hero/test4-sm.webp',
        eyebrow: 'Fun, Safe & Relaxed Diving',
        title: 'PURE SERENITY UNDERWATER',
        description:
          'A complete sport that brings physical benefits alongside deep calm and well-being for both body and mind.',
      },
    ] as HeroSlide[],
    home: {
      metaTitle: 'TSUNAMI DIVING SCHOOL — Scuba Diving School & Club in Brussels',
      metaDesc:
        'TSUNAMI DIVING SCHOOL is a scuba diving school and club in Brussels (non-profit affiliated with LIFRAS, Neder-Over-Heembeek pool). Free introductory try dive.',
      discoverClub: 'Discover the club',
      badgeTitle: 'Want to try breathing underwater?',
      badgeSub: 'Book a free try dive with our instructors →',
      diveCue: 'Dive in',
      welcomeEyebrow: 'Scuba Diving School in Brussels',
      welcomeTitle: 'WELCOME TO TSUNAMI DIVING SCHOOL',
      valuesTitle: 'Our Values',
      valuesIntro1:
        'Tsunami Diving School (TDS) is a diving school built around one primary goal: ',
      valuesIntroBold: 'enjoying great, safe scuba diving in a relaxed atmosphere.',
      valuesIntro2:
        ' Whether you are a complete beginner or an already certified diver, Tsunami offers high-quality volunteer coaching led by an experienced team of instructors.',
      findWithUs: 'What you will find with us',
      values: [
        {
          title: 'Fun & safe diving',
          text: 'A passionate team teaching and practicing recreational diving in complete safety',
        },
        {
          title: 'Training & certifications',
          text: 'The opportunity to train, progress and advance your diving certifications',
        },
        {
          title: 'At your own pace',
          text: 'A supportive environment where everyone progresses at their own pace and ability',
        },
        {
          title: 'Open-water outings & warm seas',
          text: 'Regular open-water dive outings and club trips to warm-water destinations',
        },
        {
          title: 'Friendly spirit',
          text: 'A warm, friendly and laid-back club atmosphere',
        },
      ],
      schoolCardBadge: 'LIFRAS • FEBRAS • CMAS',
      schoolCardTitle: 'Explore our training program',
      schoolCardDesc:
        'From your first free try dive to diver and instructor certifications: discover our teaching approach and official standards.',
      schoolCardCta: 'Explore the school',
      portalBadge: 'Complimentary pool session',
      portalTitle:
        'Want to give us a try? We offer a free introductory scuba dive with experienced instructors.',
      portalCtaPrimary: 'Book an appointment',
      portalCtaSecondary: 'Membership details',
      faunaEyebrow: 'Underwater Exploration',
      faunaTitle: 'Marine encounters on our dives',
      faunaAllPhotos: 'View all 54 travel photos',
      faunaCardTag: 'Marine life',
      faunaLightboxBadge: 'Marine Wildlife',
    },
    marineSpecies: [
      {
        slug: 'requin-baleine',
        name: 'Whale Shark',
        thumb: '/images/species/requin-baleine.webp',
        full: '/images/species/requin-baleine-lg.webp',
      },
      {
        slug: 'tortue',
        name: 'Sea Turtle',
        thumb: '/images/species/tortue.webp',
        full: '/images/species/tortue-lg.webp',
      },
      {
        slug: 'pterois',
        name: 'Lionfish (Pterois)',
        thumb: '/images/species/pterois.webp',
        full: '/images/species/pterois-lg.webp',
      },
      {
        slug: 'poisson-clown',
        name: 'Clownfish',
        thumb: '/images/species/poisson-clown.webp',
        full: '/images/species/poisson-clown-lg.webp',
      },
      {
        slug: 'anemones',
        name: 'Sea Anemones',
        thumb: '/images/species/anemones.webp',
        full: '/images/species/anemones-lg.webp',
      },
      {
        slug: 'nudibranche',
        name: 'Pyjama Nudibranch (Sea Slug)',
        thumb: '/images/species/nudibranche.webp',
        full: '/images/species/nudibranche-lg.webp',
      },
    ] as MarineSpecies[],
    club: {
      metaTitle: 'The Club — TSUNAMI DIVING SCHOOL Brussels',
      metaDesc:
        'Discover the story of Tsunami Diving School in Brussels, our LIFRAS affiliation, Wednesday pool training in Neder-Over-Heembeek and our Board of Directors.',
      eyebrow: 'The Club • Tsunami Diving School',
      title: 'About Us',
      subtitle:
        'Camaraderie, volunteer LIFRAS coaching and a shared passion for scuba diving since the early 2000s.',
      stats: [
        { value: '~30', label: 'Active members' },
        { value: '6', label: 'Instructors & staff' },
        { value: 'LIFRAS', label: 'Affiliated federation' },
        { value: 'Wednesday', label: 'Neder-Over-Heembeek' },
      ],
      historyTitle: 'The Tsunami Story',
      historyParagraphs: [
        'The idea of Tsunami Diving School first sparked among a group of diving friends during a trip to Egypt in the very early 2000s. Everyone shared the desire to gather around a common passion — the joy of diving — with an emphasis on camaraderie and active participation.',
        'Years later, Tsunami remains vibrant and brings together around thirty members driven by those founding values.',
        'The club is affiliated with LIFRAS (Ligue Francophone de Recherche et d’Activités Sous-Marines) and follows its educational standards. Our teaching team comprises 1 National Instructor, 3 Federal Instructors, 1 Club Instructor and 1 Assistant Instructor.',
        'Beyond weekly pool training, we explore Belgian quarries and regularly use Nemo 33 as a deep-pool training facility.',
        'As lovers of warm waters, we also organize dive trips combining regular getaways such as Estartit, the French Riviera or the Red Sea with unique destinations like the Maldives, Malaysia or Mozambique, to name just a few.',
      ],
      poolTitle: 'The Swimming Pool',
      poolParagraphs: [
        'Practical training sessions and theory classes take place every Wednesday evening at the Neder-Over-Heembeek swimming pool.',
        'The facility provides the ideal infrastructure for our activities in a warm, family-friendly setting.',
        'Every week, guided by our instructors, you can practice your underwater skills, work toward a certification or refresh your diving techniques in line with the latest standards.',
      ],
      poolLink: 'View training hours & schedule',
      dsmBadge: 'Equipment Partner',
      dsmTitle: 'Member Perks',
      dsmText:
        'Tsunami is a partner club of DSM: our members enjoy preferential rates on scuba gear purchases and equipment rental.',
      dsmCta: 'Visit DSM (Diving Scuba Marine)',
      boardEyebrow: 'A dedicated volunteer team',
      boardTitle: 'Board of Directors',
      boardMembers: [
        { id: 'eric', name: 'Eric Le Teno', role: 'President', photo: '/images/team/eric.webp' },
        { id: 'vincent', name: 'Vincent Lingier', role: 'Vice-President', photo: '/images/team/vincent.webp' },
        { id: 'jeanfrancois', name: 'Jean-François Berlemont', role: 'Treasurer', photo: '/images/team/jeanfrancois.webp' },
        { id: 'yves', name: 'Yves Hackray', role: 'Secretary', photo: '/images/team/yves.webp' },
        { id: 'fred', name: 'Fred Ballard', role: 'Head of School', photo: '/images/team/fred.webp' },
        { id: 'sabrina', name: 'Sabrina Garcia Garrido', role: 'Communications', photo: '/images/team/sabrina.webp' },
        { id: 'alexia', name: 'Alexia Van Craenenbroeck', role: 'Events Coordinator', photo: '/images/team/alexia.webp' },
      ] as BoardMember[],
    },
    ecole: {
      metaTitle: 'The School & LIFRAS Training — TSUNAMI DIVING SCHOOL Brussels',
      metaDesc:
        'Discover scuba diving education at Tsunami Diving School in Brussels: official LIFRAS/CMAS curriculum and standards from 1-Star Diver to Instructor.',
      eyebrow: 'The School • LIFRAS Training & Standards',
      title: 'Our Training Program',
      subtitle:
        'Structured, progressive and friendly scuba instruction compliant with official LIFRAS educational standards and Code of Ethics.',
      block1Title: 'Internationally Recognized LIFRAS / CMAS Curriculum',
      block1P1:
        'Affiliated with LIFRAS (Ligue Francophone de Recherche et d’Activités Sous-Marines), and through it with FEBRAS and CMAS, Tsunami Diving School guarantees compliance with official teaching standards and the federal Code of Ethics.',
      block1P2:
        'Open from age 14 (subject to medical clearance), our school welcomes complete beginners eager to try scuba diving during a free introductory session as well as certified divers looking to progress through star ratings at their own pace.',
      block2Title: 'From the Pool to Open Water',
      block2P1:
        'Practical exercises and theory lessons are held every Wednesday evening at the Neder-Over-Heembeek pool by our experienced volunteer staff (1 National Instructor, 3 Federal Instructors, 1 Club Instructor and 1 Assistant Instructor).',
      block2P2:
        'To build confidence and safe technique, pool sessions are regularly complemented by deep-pool practice at Nemo 33, open-water dives in Belgian quarries and Zeeland, and warm-water dive trips.',
      diversEyebrow: 'Diver Pathway',
      diversTitle: 'Diver Certifications',
      diversCount: '4 PDF standards',
      instructorsEyebrow: 'Leadership Pathway',
      instructorsTitle: 'Instructor Certifications',
      instructorsCount: '3 PDF standards',
      pdfSubtitle: 'Official LIFRAS Standard (PDF, FR)',
      diverDocs: [
        { title: '1-Star Diver (Plongeur 1★)', badge: '1★', file: '/doc/P1_Standards_Lifras_201301.pdf' },
        { title: '2-Star Diver (Plongeur 2★)', badge: '2★', file: '/doc/P2_Standards_Lifras_201501.pdf' },
        { title: '3-Star Diver (Plongeur 3★)', badge: '3★', file: '/doc/P3_Standards_Lifras_201301.pdf' },
        { title: '4-Star Diver (Plongeur 4★)', badge: '4★', file: '/doc/P4_Standards_Lifras_201301.pdf' },
      ] as LifrasDoc[],
      instructorDocs: [
        { title: 'Club Instructor (MC)', badge: 'MC', file: '/doc/MC_Standards_LIFRAS_201301.pdf' },
        { title: 'Federal Instructor (MF)', badge: 'MF', file: '/doc/MF_Standards_LIFRAS_201401.pdf' },
        { title: 'National Instructor (MN)', badge: 'MN', file: '/doc/MN_Standards_201501.pdf' },
      ] as LifrasDoc[],
      ctaBoxTitle: 'Ready to start your diving journey?',
      ctaBoxSub: 'Try scuba for free during an introductory session or join us on Wednesdays (8:15 PM – 9:15 PM).',
      ctaBoxBtn: 'Join Us →',
    },
    inscription: {
      metaTitle: 'Membership & Fees — TSUNAMI DIVING SCHOOL Brussels',
      metaDesc:
        'Membership details, annual fees and registration steps to join Tsunami Diving School in Brussels (open from age 14).',
      eyebrow: 'Join Tsunami • From Age 14',
      title: 'Take the First Step',
      subtitle:
        'Tsunami welcomes and trains divers from the age of 14. Scuba diving is open to everyone, subject to medical clearance.',
      mainBadge: 'All-Inclusive Plan • Full Member',
      mainTitle: 'Membership Details',
      perYear: '/ year',
      fromAge: 'Open from age 14',
      includesHeading: 'Annual club membership (€220) includes:',
      includesLifrasBefore: 'Affiliation with ',
      includesLifrasAfter:
        ' — Ligue Francophone d’Activités Sous-Marines — and through it with FEBRAS (Belgian Federation) and CMAS.',
      includesRest: [
        'Personal diving accident insurance as well as third-party liability coverage valid for regulated diving.',
        'Quarterly magazine published by LIFRAS (L’Hippocampe).',
        'Coaching and supervision during practical sessions, theory lessons and open-water dives.',
        'Use of club diving equipment.',
        'Annual swimming pool admission during weekly Wednesday training sessions (see schedule).',
        'Eligibility to take part in all club activities, outings and dive trips organized by the school.',
      ],
      ctaSteps: 'Register in 3 steps',
      ctaTryDive: 'Request a free try dive',
      otherEyebrow: 'Other membership options',
      otherTitle: 'Plans tailored to your profile',
      otherFormulas: [
        {
          name: 'Membership — Associate Member',
          price: '140 €',
          description:
            'Tailor-made for occasional divers who wish to remain insured through LIFRAS while supporting the Club.',
        },
        {
          name: 'Membership — Secondary Club',
          price: '130 €',
          description:
            'Ideal for divers already affiliated with another primary CMAS club who want to enjoy Tsunami’s training and activities.',
        },
        {
          name: "Membership — T'supporter",
          price: '50 €',
          description:
            'Designed for former divers or alumni members who want to support the club and stay connected with its social activities.',
        },
      ] as PricingFormula[],
      stepsEyebrow: 'Simple 3-step process',
      stepsHeading:
        'Your registration will be validated once you have completed the following steps:',
      step1Title: 'Online Registration Form',
      step1Desc: 'Complete and submit the club’s online registration form.',
      step1Btn: 'Fill out the form',
      step2Title: 'Medical Certificate',
      step2Desc:
        'Undergo a fitness-to-dive medical checkup showing no contraindication to scuba diving. Have the attached certificate signed by a qualified physician.',
      step2Btn: 'Download certificate (PDF)',
      step3Title: 'Membership Fee Transfer',
      step3DescBefore:
        'Transfer the annual membership fee to the bank account below, quoting the ',
      step3DescBold: 'first and last name',
      step3DescAfter: ' of the member in the payment reference.',
      ibanLabel: 'Tsunami IBAN Account',
      copyBtn: 'Copy',
      copiedBtn: 'Copied ✓',
      equivTitle: 'PADI–CMAS Equivalences & Validity Rules',
      equivDesc:
        'Already certified with another agency? Check official crossover equivalences on the LIFRAS portal.',
      equivBtn: 'LIFRAS Portal',
    },
    agenda: {
      metaTitle: 'Schedule & Activities — TSUNAMI DIVING SCHOOL Brussels',
      metaDesc:
        'Brussels activities of Tsunami Diving School: Wednesday evening pool training in Neder-Over-Heembeek, Belgian quarries, Zeeland outings and dive trips.',
      eyebrow: 'Schedule • Pool Training, Outings & Trips',
      title: 'Upcoming Events',
      subtitle:
        'Check our live schedule for weekly pool training sessions, club dive outings and events.',
      badge: 'Activity Calendar',
      trainingTitle: 'Wednesday Evening Pool Training',
      trainingDesc:
        'Training sessions take place every Wednesday, supervised by our instructors, at the Neder-Over-Heembeek swimming pool. Sessions run from 8:15 PM sharp until 9:15 PM.',
      equipmentNote:
        'Personal gear required: please bring your own fins, mask and snorkel.',
      scheduleLabel: 'Time',
      scheduleVal: 'Wednesdays • 8:15 – 9:15 PM',
      locationLabel: 'Venue',
      calHeader: 'Live Calendar — Tsunami Diving School',
      calViewAgenda: 'Agenda View',
      calViewMonth: 'Month View',
      calIframeTitle: 'Tsunami Diving School Google Calendar',
      tripsTitle: 'Dive Trips',
      tripsDesc:
        'Tsunami dive trips are organized based on member demand. We favor destinations offering rich marine biodiversity, high-quality diving, dedicated supervision and conviviality — steering clear of mass-market dive factories and hectic schedules. Whenever possible, we also take time to explore the host country.',
      tripsBtn: 'View our travel photos',
      outingsTitle: 'Club Outings',
      outingsDesc:
        'We regularly organize open-water dives in Belgian quarries as well as in Zeeland (Netherlands). Outings are scheduled on demand.',
      outingsBtn: 'Join us on an upcoming activity →',
    },
    galerie: {
      metaTitle: 'Travel Photo Gallery — TSUNAMI DIVING SCHOOL Brussels',
      metaDesc:
        'Browse travel photos from Tsunami Diving School dive expeditions: Mozambique, Maldives, Bali and Egypt.',
      eyebrow: 'Exploration Memories • 54 Photos',
      title: 'Our Travel Photos',
      subtitle:
        'Dive into photo albums from our warm-water club expeditions: Mozambique, Maldives, Bali and the Red Sea.',
      filterAria: 'Filter by travel destination',
      allDestinations: 'All destinations',
      photosUnit: 'photos',
      photoLabel: 'Photo',
      zoomAria: 'Enlarge',
      albums: [
        { id: 'mozambique', title: 'Mozambique', year: '2012', count: 12 },
        { id: 'maldives', title: 'Maldives', year: '2011', count: 12 },
        { id: 'bali', title: 'Bali', year: '2008', count: 18 },
        { id: 'egypte', title: 'Egypt', year: '2004', count: 12 },
      ] as GalleryAlbum[],
    },
    contact: {
      metaTitle: 'Contact & Free Try Dive — TSUNAMI DIVING SCHOOL Brussels',
      metaDesc:
        'Contact Tsunami Diving School in Brussels for enquiries or to schedule a free introductory scuba dive at the Neder-Over-Heembeek pool.',
      eyebrow: 'Contact • Enquiries & Free Try Dive',
      title: 'Contact Us',
      subtitle:
        'Éric, the club president, is happy to answer all your questions and schedule an appointment for a free try dive.',
      formBadge: 'Enquiry Form',
      formHeading: 'For any enquiry, please fill out this form',
      quickSubjectLabel: 'Quick topic:',
      quickSubjects: [
        'Free try dive request',
        'Club membership',
        'General enquiry',
      ],
      defaultBaptismSubject: 'Free try dive request',
      fieldName: 'Full Name',
      fieldNamePlaceholder: 'Your first and last name',
      fieldEmail: 'Email',
      fieldEmailPlaceholder: 'Your email address',
      fieldSubject: 'Subject',
      fieldSubjectPlaceholder: 'Subject',
      fieldMessage: 'Message',
      fieldMessagePlaceholder:
        'Your question or your availability for a Wednesday evening try dive...',
      submitBtn: 'Send',
      demoSuccessTitle: 'Message validated (Demo Version)',
      demoSuccessTextBefore:
        'In the production version, your message will be sent directly to Tsunami Diving School. You can also reach Éric directly by phone at ',
      poolTag: 'Training Venue',
      adminTag: 'Contact & Administration',
      adminTitle: 'Registered Office • Éric Le Teno',
      telPrefix: 'Phone:',
      mapTitle: 'Neder-Over-Heembeek Swimming Pool',
      mapDirections: 'Directions',
      mapIframeTitle: 'Map of Neder-Over-Heembeek Swimming Pool',
    },
  },
} as const;
