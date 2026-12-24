// Faits tirés de data/avocats/humblet-avocats/ (donnees.json, dossier.md, site-actuel/textes). Rien d'inventé.
export const u = (p = '') => `${import.meta.env.BASE_URL.replace(/\/?$/, '/')}${p}`;

export const cabinet = {
  nom: 'BH avocats',
  long: 'Cabinet d’avocats Humblet',
  legal: 'SRL Cabinet d’avocats HUMBLET',
  tel: '081/24.16.60',
  telHref: 'tel:+3281241660',
  fax: '081/24.16.62',
  mail: 'secretariat@humblet-avocats.be',
  facebook: 'https://www.facebook.com/BH-Avocats-130066997721679/',
  x: 'https://x.com/BH_avocats',
  credits: 'Olivier Gilgean et Sophie Lex',
};

export const adresses = [
  { titre: 'Cabinet à Saint-Servais', rue: 'Rue de Gembloux 136', ville: '5002 Saint-Servais (Namur)', agenda: 'https://rdv.meetlaw.fr/rdv/717-bn-nn-dicte-humblet', lieu: 'Saint-Servais' },
  { titre: 'Cabinet secondaire de Me Bénédicte Humblet', rue: 'Rue Fernand Louis 10', ville: '5170 Bois-de-Villers (Profondeville)', agenda: 'https://rdv.meetlaw.fr/rdv/741-bn-nn-dicte-humblet', lieu: 'Bois-de-Villers' },
];

export const horaires: { jour: string; heures: string[]; note?: string }[] = [
  { jour: 'Lundi', heures: ['8:30 à 12:30', '14:00 à 18:00'] },
  { jour: 'Mardi', heures: ['8:30 à 12:30', '14:00 à 17:30'] },
  { jour: 'Mercredi', heures: [], note: 'Nous travaillons à bureaux fermés' },
  { jour: 'Jeudi', heures: ['8:30 à 12:30', '14:00 à 16:30'] },
  { jour: 'Vendredi', heures: ['8:30 à 12:30', '14:00 à 16:00'] },
];

export const nav = [
  { href: 'cabinet/', label: 'Cabinet' },
  { href: 'equipe/', label: 'Équipe' },
  { href: 'matieres/', label: 'Matières' },
  { href: 'honoraires/', label: 'Honoraires' },
  { href: 'contact/', label: 'Contact' },
];

export const matieres: { id: string; nom: string; points: string[] }[] = [
  { id: 'surendettement', nom: 'Surendettement', points: ['Règlement collectif de dettes', 'Médiation de dettes', 'Saisies'] },
  { id: 'entreprise', nom: 'Droit de l’entreprise', points: ['Litiges entre client et fournisseur', 'Droit du consommateur', 'Récupération de créances', 'Droit des sociétés et des associations', 'Contrats commerciaux', 'Faillite', 'Entreprises en difficulté : réorganisation judiciaire, médiation', 'Hypothèque et privilèges', 'Liquidation', 'Cession d’entreprise'] },
  { id: 'penal', nom: 'Droit pénal', points: ['Infractions au code de la route, tribunal de police', 'Droit pénal général', 'Droit pénal économique et financier', 'Intérêts civils, victimes'] },
  { id: 'famille', nom: 'Droit de la famille', points: ['Divorce et séparation', 'Hébergement et aliments', 'Régimes matrimoniaux', 'Successions'] },
  { id: 'assurances', nom: 'Assurances et responsabilités', points: ['Accident', 'Réparation de dommage corporel', 'Réparation de dommage matériel', 'Protection juridique', 'Assurance RC automobile, omnium', 'Assurance RC familiale', 'Assurance RC incendie', 'Assurance RC exploitation'] },
  { id: 'contrats', nom: 'Contrats', points: ['Vente', 'Construction', 'Baux', 'Location', 'Crédits'] },
  { id: 'immobilier', nom: 'Immobilier', points: ['Bail à loyer et bail commercial', 'Privilège et hypothèque', 'Propriété'] },
  { id: 'mediation', nom: 'Médiation', points: ['Médiation civile', 'Médiation commerciale', 'Médiation familiale'] },
];

export const personnes = [
  {
    slug: 'benedicte-humblet',
    prenom: 'Bénédicte',
    nom: 'Humblet',
    appel: 'Me Bénédicte Humblet',
    titre: 'Avocat associé au barreau de Namur',
    serment: { iso: '1998-09-15', texte: '15 septembre 1998' },
    portrait: '06-portrait-benedicte-humblet.webp',
    bureau: { src: '09-bureau-benedicte-humblet.webp', alt: 'Me Bénédicte Humblet à son bureau, sous une lampe allumée, avec des dossiers', w: 650, h: 434 },
    matieres: ['Droit de la famille', 'Contrats', 'Assurances', 'Droit des biens', 'Droit des sociétés', 'Droit fiscal', 'Droit pénal', 'Médiation', 'Personnes et entreprises en difficultés financières'],
    parcours: [
      'Profondevilloise de naissance, elle a entamé son stage auprès de Maître Pierre Dellieu à Bois-de-Villers, où elle a désormais ouvert un bureau secondaire.',
      'Namuroise d’adoption, elle a installé son bureau principal à Saint-Servais en 2002.',
      'Elle s’est formée dans un cabinet pluraliste et dans un cabinet fiscaliste. Elle a abordé en droit privé la famille, les contrats, les assurances, les biens et les sociétés, et en droit public le droit fiscal ou encore le droit pénal.',
      'Depuis 2005, elle est curateur, médiateur de dettes et administrateur de biens. Elle est attentive aux aspects financiers et économiques des contentieux.',
      'Elle s’intéresse au développement durable et à l’implication de la profession d’avocat à cet égard.',
    ],
    formation: [
      'Licence en droit, Université catholique de Louvain, 1998',
      'Fin d’études orientée vers le droit public et administratif',
      'Médiatrice en matière civile et commerciale depuis le 19 novembre 2018',
      'Médiatrice en matière familiale depuis le 5 février 2019',
      'Formation en droit collaboratif, décembre 2023',
    ],
    activites: [
      'Assistante à l’Université catholique de Louvain, département de droit public et administratif, 1998 à 1999',
      'Commissaire à la Conférence du Jeune Barreau de Namur, 1999 à 2000',
      'Administrateur au sein d’un pouvoir organisateur de l’enseignement, 2002 à 2006',
      'Oratrice de la Rentrée solennelle de la Conférence du Jeune Barreau de Namur, 2012',
      'Formatrice en droit de la prescription et en règlement collectif de dettes (Centre d’appui aux services de médiation de dettes, Observatoire du crédit)',
      'Syndic des médiateurs de dettes namurois, juin 2012 à juin 2015',
      'Commissaire au Syndic des curateurs du barreau de Namur',
      'Commissaire au Syndic des médiateurs de dettes du barreau de Namur depuis septembre 2022',
      'Membre de la Commission des honoraires du barreau de Namur depuis septembre 2021',
      'Membre des commissions Avocats.be relatives aux praticiens de l’insolvabilité et au développement durable depuis septembre 2021',
    ],
    publications: [
      '« La prescription extinctive en droit civil », avec Me Raphaël Davin, dans Les prescriptions et les délais, Éditions du Jeune Barreau de Liège, 2007, p. 7 à 64',
      '« Propositions de modifications légales destinées à augmenter l’efficacité des acteurs du règlement collectif de dettes », dans Le règlement collectif de dettes, CUP vol. 140, Larcier, 2013, p. 363 à 367',
    ],
  },
  {
    slug: 'gaylord-gabrielli',
    prenom: 'Gaylord',
    nom: 'Gabrielli',
    appel: 'Me Gaylord Gabrielli',
    titre: 'Avocat collaborateur au barreau de Namur',
    serment: { iso: '2019-09-29', texte: '29 septembre 2019' },
    portrait: '07-portrait-gaylord-gabrielli.webp',
    bureau: { src: '10-bureau-gaylord-gabrielli.webp', alt: 'Me Gaylord Gabrielli à son bureau, devant son écran', w: 650, h: 434 },
    matieres: ['Droit privé', 'Droit de la famille', 'Droit de la responsabilité', 'Droit des biens', 'Droit de l’entreprise et de l’insolvabilité', 'Droit pénal'],
    parcours: [
      'Gaylord Gabrielli a étudié le droit à l’HENALLUX puis à l’Université catholique de Louvain, avec pour objectif d’entrer au barreau.',
      'Durant sa formation, il a fait un stage facultaire auprès d’un juge d’instruction au tribunal de première instance du Hainaut, division Charleroi, et a choisi en fin de parcours la finalité justice civile et pénale.',
      'En octobre 2019, il a entamé son stage au barreau de Namur auprès de Maître Bénédicte Humblet.',
      'Il conseille dans les matières du droit privé, avec une préférence pour la famille, la responsabilité et les biens, ainsi qu’en droit de l’entreprise et de l’insolvabilité et en droit pénal.',
    ],
    formation: ['Master en droit, Université catholique de Louvain, 2018', 'Certificat d’aptitude à la profession d’avocat, 2 mars 2020'],
    activites: [] as string[],
    publications: [] as string[],
  },
];

export const juriste = {
  slug: 'noemie-mura',
  appel: 'Noémie Mura',
  titre: 'Juriste et secrétaire, au cabinet depuis juin 2022',
  portrait: '08-portrait-noemie-mura.webp',
  parcours: [
    'Après un baccalauréat en droit, doublé d’un baccalauréat en sciences administratives, elle a travaillé dans les secteurs bancaire et commercial, à des fonctions en ressources humaines et en finances.',
    'Intéressée par le secteur de la santé, elle a ensuite décroché le certificat de chef d’entreprise, directeur de maison de repos, et a travaillé dans ce secteur avant de rejoindre le cabinet en juin 2022.',
    'Elle y est secrétaire et juriste. Elle vous accueille au bureau et au téléphone, gère vos demandes administratives et assure le suivi des questions juridiques vers et avec les avocats.',
  ],
};
