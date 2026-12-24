// Contenu tiré de data/avocats/boplaw/ (site boplaw.be, annuaire AVOCATS.BE, BCE). Rien d'inventé.
export const site = {
  nom: 'Boplaw Avocats',
  entite: 'SNC SION,ETIENNE,LAMBERT & DASSONVILLE',
  bce: '0449.052.689',
  tva: 'BE0449052689',
  rue: 'Rue Rogier 28',
  ville: '5000 Namur',
  tel: '+32 81 23 05 02',
  telHref: 'tel:+3281230502',
  email: 'info@boplaw.be',
  carte: 'https://www.openstreetmap.org/?mlat=50.467646&mlon=4.866593#map=18/50.467646/4.866593',
  code: 'https://avocats.be/deontologie',
  aide: 'https://avocats.be/aide-juridique',
  annuaire: 'https://avocats.be/trouver-une-avocate',
};

export const routes = {
  cabinet: 'le-cabinet-davocats-boplaw-namur',
  avocats: 'les-membres-du-cabinet-davocats-boplaw-namur',
  competences: 'les-competences-du-cabinet-davocats-boplaw-namur',
  honoraires: 'les-honoraires-du-cabinet-davocats-boplaw-namur',
  contact: 'contact',
  cookies: 'cookies',
  vieprivee: 'politique-de-confidentialite',
  mentions: 'mentions-legales',
};

export const nav = [
  { nom: 'Le cabinet', route: routes.cabinet },
  { nom: 'Les avocats', route: routes.avocats },
  { nom: 'Compétences', route: routes.competences },
  { nom: 'Honoraires', route: routes.honoraires },
  { nom: 'Contact', route: routes.contact },
];

export interface Avocat {
  slug: string; nom: string; prenom: string; photo: string; w: number; h: number;
  email: string; inscription: string; dateTexte: string; bio: string[]; matieres: string[]; aide: boolean;
}

export const avocats: Avocat[] = [
  {
    slug: 'maitre-francois-sion', prenom: 'François', nom: 'Sion', photo: 'sion', w: 900, h: 872,
    email: 'sion@boplaw.be', inscription: '1997-09-16', dateTexte: '16 septembre 1997', aide: false,
    bio: ['Avocat depuis le 16 septembre 1997, Maître François Sion a débuté sa carrière au cabinet, dont il est devenu associé en 2005.',
      'Ancien membre de la Conférence du Jeune Barreau, il est membre de différentes ASBL.'],
    matieres: ['Circulation routière et préjudice corporel', 'Droit des assurances', 'Droit du bail, civil et commercial', 'Droit des sociétés et conflits d’actionnaires', 'Récupération de créances'],
  },
  {
    slug: 'maitre-francois-etienne', prenom: 'François', nom: 'Étienne', photo: 'etienne', w: 900, h: 938,
    email: 'etienne@boplaw.be', inscription: '1997-09-16', dateTexte: '16 septembre 1997', aide: true,
    bio: ['Avocat depuis le 16 septembre 1997, Maître François Étienne a rejoint le cabinet le 1er septembre 2000 et en est associé depuis 2005.',
      'Il est curateur de faillites, administrateur provisoire (civil et commercial) et conférencier en matière immobilière (droit de la copropriété).'],
    matieres: ['Droit de la construction : litiges entre entrepreneurs, architectes et maîtres de l’ouvrage', 'Droit immobilier', 'Droit du bail et de la copropriété', 'Droit commercial, faillites', 'Panneaux photovoltaïques', 'Crédit à la consommation'],
  },
  {
    slug: 'maitre-olivier-lambert', prenom: 'Olivier', nom: 'Lambert', photo: 'lambert', w: 900, h: 940,
    email: 'lambert@boplaw.be', inscription: '2000-02-01', dateTexte: '1er février 2000', aide: false,
    bio: ['Avocat depuis le 1er février 2000, Maître Olivier Lambert a débuté sa carrière au cabinet et en est associé depuis 2005.',
      'Il a en charge le département de droit social : droit du travail (licenciement, accident du travail) et sécurité sociale (chômage, CPAS, mutuelle). Il traite aussi des dossiers de responsabilité professionnelle.',
      'Médiateur de dettes auprès du Tribunal du travail de Namur, il dispense des formations en droit des contrats et en droit commercial.'],
    matieres: ['Droit du travail', 'Droit de la sécurité sociale', 'Responsabilité civile et responsabilité professionnelle', 'Droit des biens : servitudes, copropriété', 'Entreprises en difficulté : réorganisations judiciaires', 'Règlement collectif de dettes'],
  },
  {
    slug: 'maitre-jean-francois-dassonville', prenom: 'Jean-François', nom: 'Dassonville', photo: 'dassonville', w: 900, h: 775,
    email: 'dassonville@boplaw.be', inscription: '1992-01-14', dateTexte: '14 janvier 1992', aide: false,
    bio: ['Avocat depuis le 14 janvier 1992, Maître Jean-François Dassonville a rejoint le cabinet le 1er juillet 2003 et en est l’un des associés depuis 2005.',
      'Il a en charge le département du droit de la famille et des personnes.'],
    matieres: ['Droit de la famille et des personnes', 'Droit du divorce et de la jeunesse', 'Droit des successions', 'Responsabilité et circulation routière', 'Réparation du dommage corporel', 'Droit des biens'],
  },
];

export const nomComplet = (a: Avocat) => `${a.prenom} ${a.nom}`;

export interface Matiere { slug: string; nom: string; court: string; texte: string | null; points: string[]; avocats: string[]; }

export const matieres: Matiere[] = [
  { slug: 'avocat-en-droit-de-la-famille-namur', nom: 'Droit de la famille', court: 'Adoption, autorité parentale, divorce, contrat de mariage.',
    texte: 'Le droit de la famille est une branche du droit civil qui traite des relations entre les membres d’une même famille. On distingue deux types de liens familiaux : les liens de parenté et les liens d’alliance.',
    points: ['L’adoption', 'L’autorité parentale', 'La garde des enfants', 'Le divorce', 'Le contrat de mariage'], avocats: ['Dassonville'] },
  { slug: 'avocat-en-droit-des-biens-namur', nom: 'Droit des biens', court: 'Propriété, servitudes, copropriété, sûretés, baux.',
    texte: 'Le droit des biens est l’une des branches du droit civil qui a pour objet les relations entre les personnes et les biens, matériels ou immatériels, meubles ou immeubles.',
    points: ['La propriété', 'La servitude', 'Le droit réel', 'Le droit des sûretés', 'La copropriété', 'Les baux à loyer et baux commerciaux'], avocats: ['Lambert', 'Dassonville'] },
  { slug: 'avocat-en-responsabilite-assurances-et-circulation-routiere-namur', nom: 'Responsabilité, assurances et circulation routière', court: 'Responsabilité civile, assurance, réparation de dommages.',
    texte: 'Le cabinet traite les domaines liés aux assurances et aux responsabilités qui peuvent survenir, y compris en circulation routière.',
    points: ['La responsabilité civile', 'L’assurance', 'La réparation de dommages', 'La circulation routière', 'La responsabilité professionnelle', 'La responsabilité notariale', 'La responsabilité médicale'], avocats: ['Sion', 'Lambert', 'Dassonville'] },
  { slug: 'avocat-en-droit-de-la-construction-namur', nom: 'Droit de la construction', court: 'Entrepreneurs, architectes, maîtres de l’ouvrage.',
    texte: 'Le droit de la construction fixe les règles relatives aux obligations des différentes parties : les concepteurs d’ouvrages immobiliers, les maîtres d’œuvre et la personne pour qui l’ouvrage est réalisé.',
    points: ['La responsabilité des entrepreneurs et architectes', 'La défense des intérêts du maître de l’ouvrage : vice de construction, délais non respectés'], avocats: ['Étienne'] },
  { slug: 'avocat-en-droit-des-societes-conflit-dactionnaire-namur', nom: 'Droit des sociétés', court: 'Création, fusion, conflits d’actionnaires.',
    texte: 'Le droit des sociétés régit les règles nécessaires à la création d’une société, à son fonctionnement et à sa liquidation, ainsi que les relations entre actionnaires, dirigeants et administrateurs.',
    points: ['La création', 'La fusion', 'Le droit des entreprises en difficulté', 'La réorganisation judiciaire', 'La défense des intérêts des administrateurs et gérants', 'Les conflits d’actionnaires'], avocats: ['Sion'] },
  { slug: 'avocat-en-droit-commercial-namur', nom: 'Droit commercial', court: 'Contrats, distribution, droit bancaire, créances.',
    texte: null,
    points: ['Le droit des contrats et de la distribution (franchises, concessions)', 'Les pratiques du commerce', 'Le droit bancaire', 'La récupération de créances'], avocats: ['Étienne'] },
  { slug: 'avocat-en-droit-social-namur', nom: 'Droit social', court: 'Droit du travail et de la sécurité sociale.',
    texte: 'Le droit social traite de l’ensemble des règles qui régissent les relations individuelles et collectives de travail.',
    points: ['Le droit du travail', 'Le droit de la sécurité sociale'], avocats: ['Lambert'] },
  { slug: 'avocat-en-droit-penal-namur', nom: 'Droit pénal', court: 'Pénal des affaires, pénal social, tribunal de police.',
    texte: 'Le droit pénal définit et classe les infractions selon leur gravité et détermine les sanctions applicables.',
    points: ['Le droit pénal des affaires', 'Le droit pénal social', 'La défense devant le tribunal de police (infractions de roulage)'], avocats: ['Dassonville'] },
  { slug: 'avocat-en-droit-de-roulage-namur', nom: 'Droit de roulage', court: 'Excès de vitesse, alcool au volant, délit de fuite.',
    texte: 'Aussi appelé droit de la circulation routière, le droit de roulage traite des règles en matière de non-respect du Code de la route.',
    points: ['Excès de vitesse', 'Alcool au volant', 'Délit de fuite'], avocats: ['Sion'] },
  { slug: 'avocat-en-droit-de-bail-namur', nom: 'Droit de bail', court: 'Baux privés et commerciaux, litiges entre bailleur et locataire.',
    texte: 'Le droit de bail régit les contrats de bail et les accords conclus entre le propriétaire et le locataire, privés ou commerciaux.',
    points: ['Le contrat de bail', 'Le litige entre bailleur et locataire', 'Le contentieux de la propriété'], avocats: ['Sion', 'Étienne'] },
];

export const maitre = (a: Avocat) => `Maître\u00a0${nomComplet(a)}`;
export const avocatsDe = (m: Matiere) => avocats.filter((a) => m.avocats.includes(a.nom));
export const matieresDe = (a: Avocat) => matieres.filter((m) => m.avocats.includes(a.nom));

export const engagements = [
  { titre: 'Une approche pragmatique des dossiers', texte: 'Les dossiers sont affectés à l’intérieur du cabinet en fonction des compétences.' },
  { titre: 'Un mandat clair', texte: 'Le mandat que vous confiez au cabinet fait l’objet d’une acceptation claire et précise.' },
  { titre: 'Des dossiers suivis', texte: 'Le suivi est régulier et assorti de contrôles. Les délais sont gérés par un échéancier administratif et un échéancier judiciaire.' },
  { titre: 'Vos pièces vous reviennent', texte: 'Les pièces que vous confiez au cabinet vous sont restituées.' },
];
