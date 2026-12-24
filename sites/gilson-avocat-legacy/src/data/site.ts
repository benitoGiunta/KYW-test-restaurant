// Données tirées de data/avocats/gilson-avocat/ (donnees.json, dossier.md, site-actuel/textes). Rien d'inventé.
export const racine = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const u = (p = '') => `${racine}${p}`;
export const tel = (n: string) => `tel:+32${n.replace(/\D/g, '').replace(/^0/, '')}`;

export const cabinet = {
  nom: 'Van de Laer, Gilson & Associés',
  forme: 'Van de Laer & Gilson, association d’avocats sans personnalité juridique (association de frais).',
  association: 'Van de Laer & Gilson',
  rue: 'Place d’Hastedon 4/1',
  cp: '5000',
  ville: 'Namur',
  nouveaux: '0471/22.42.65',
  acces: 'La Place d’Hastedon se trouve tout en bas de la chaussée de Waterloo, à la frontière entre Namur et Saint-Servais. Certains GPS ne la reconnaissent pas\u00a0: il s’agit bien de la Place d’Hastedon, et non du Plateau ni de la rue d’Hastedon.',
  itineraire: 'https://www.google.com/maps/search/?api=1&query=Place+d%27Hastedon+4%2F1%2C+5000+Namur',
};

export const nav = [
  { href: u('competences/'), label: 'Nos compétences', id: 'competences' },
  { href: u('avocats/'), label: 'Avocats', id: 'avocats' },
  { href: u('publications/'), label: 'Publications', id: 'publications' },
  { href: u('liens/'), label: 'Liens utiles', id: 'liens' },
  { href: u('contact/'), label: 'Contact', id: 'contact' },
];

export const valeurs = [
  { titre: 'Compétence', texte: 'Compte tenu de l’évolution et de la complexité croissante du droit, il n’est plus possible de prétendre en maîtriser toutes les branches. Le cabinet se concentre sur certaines d’entre elles.' },
  { titre: 'Accueil personnalisé et disponibilité', texte: 'Notre cabinet vous offre un accueil et un suivi du dossier directs et personnalisés.' },
  { titre: 'Accessibilité', texte: 'L’accès à la justice est une valeur fondamentale à laquelle nous croyons.' },
  { titre: 'Transparence', texte: 'Vous demeurez constamment informé du suivi de votre dossier. Vous disposez d’un mandat reprenant les frais et honoraires, calculés sur base horaire.' },
];

export interface Avocat {
  slug: string; prenom: string; nom: string; titre: string; matieres: string[]; formation: string[]; bio: string[];
  email: string; tel: string; inscription?: string; aide?: boolean; bce?: string; societe?: string; secondaires?: string[]; principal?: string; publications?: { label: string; href: string }[];
}

const pepin = 'Rue Pépin 40, 5000 Namur';

export const avocats: Avocat[] = [
  {
    slug: 'olivier-van-de-laer', prenom: 'Olivier', nom: 'Van de Laer', titre: 'Avocat associé', inscription: '1996', bce: '0821.016.017', societe: 'SRL « Avocat Olivier Van de Laer »',
    email: 'o.vandelaer@me.com', tel: '081/73.10.93',
    matieres: ['Droit fiscal', 'Droit des affaires', 'Bail commercial et contrats commerciaux', 'Procédures de réorganisation judiciaire', 'Médiation et conciliation', 'Droit du roulage', 'Droit des ASBL', 'Droit pénal'],
    formation: ['Licencié en droit (UCL)', 'Maître en gestion fiscale (Solvay Business School of Economics & Management, ULB)'],
    bio: [
      'Il traite de façon préférentielle le droit fiscal, tant les impôts directs qu’indirects, ainsi que la fiscalité locale et particulièrement le contentieux fiscal.',
      'Il a enseigné le droit des affaires au CPFB de Louvain-la-Neuve. Il a été Bâtonnier de l’Ordre des avocats du barreau de Namur de 2020 à 2021.',
    ],
  },
  {
    slug: 'steve-gilson', prenom: 'Steve', nom: 'Gilson', titre: 'Avocat associé', bce: '0816.345.466',
    email: 'steve@gilson-avocat.be', tel: '081/87.84.69',
    matieres: ['Droit du travail', 'Droit de la sécurité sociale'],
    formation: ['Licencié en droit (UCL)', 'Diplôme d’études spécialisées en droit social (ULiège)'],
    bio: [
      'Il traite, de manière préférentielle, le droit du travail (relations individuelles et collectives) et le droit de la sécurité sociale.',
      'Maître de conférences invité à l’UCL, il y enseigne le droit de la sécurité sociale\u00a0; chargé de cours à l’ICHEC, il enseigne le droit du travail. Depuis 2013, il est juge suppléant au tribunal du travail de Liège, division Namur.',
      'Il est membre des comités de rédaction des Chroniques de droit social et du Forum de l’assurance, et codirecteur de la collection «\u00a0Perspectives de droit social\u00a0» (Anthemis).',
    ],
    secondaires: ['Rue Alphonse Robert 61, 1315 Incourt', pepin],
    publications: [
      { label: 'Publications de Steve Gilson', href: u('publications/publications-steve-gilson/') },
      { label: 'Conférences de Steve Gilson', href: u('publications/conferences-steve-gilson/') },
    ],
  },
  {
    slug: 'france-lambinet', prenom: 'France', nom: 'Lambinet', titre: 'Avocate associée', inscription: '2012', bce: '0848.532.640',
    email: 'france@lambinetavocat.be', tel: '081/56.66.18',
    matieres: ['Droit du travail', 'Droit de la sécurité sociale', 'Droit de la fonction publique'],
    formation: ['Baccalauréat en droit (Université de Namur)', 'Master en droit (UCLouvain)', 'Certificat de droit transnational (Université de Genève)'],
    bio: [
      'Elle pratique le droit du travail (secteur privé et secteur public) et le droit de la sécurité sociale\u00a0: assujettissement, chômage, accidents du travail, maladies professionnelles, maladie-invalidité.',
      'Assistante chargée d’exercices à l’ULB (Centre de droit public et social) depuis 2018. Membre depuis 2024 de la commission d’étude d’une codification du droit du travail auprès du SPF Emploi. Juge suppléante au tribunal du travail du Brabant wallon depuis 2025.',
    ],
    secondaires: [pepin],
    publications: [{ label: 'Conférences de France Lambinet', href: u('publications/conferences-france-lambinet/') }],
  },
  {
    slug: 'tessa-lecrit', prenom: 'Tessa', nom: 'Lecrit', titre: 'Avocate', bce: '0787.733.931', aide: true,
    email: 'tessa@lecrit-avocate.be', tel: '081/85.66.87',
    matieres: ['Droit du travail', 'Droit de la sécurité sociale'],
    formation: ['Bachelier en droit (ULB)', 'Master en droit à finalité économique et sociale (ULB)', 'Master of Laws in het sociaal recht (VUB)', 'Certificaat Nederlands als Vreemde Taal, niveau B2 (2020)'],
    bio: ['Elle a intégré le cabinet en juillet 2022 et y pratique essentiellement le droit du travail et de la sécurité sociale.', 'Elle est commissaire au sein de la Conférence du Jeune Barreau de Namur.'],
    secondaires: [pepin],
  },
  {
    slug: 'rita-dortona', prenom: 'Rita', nom: 'D’Ortona', titre: 'Avocate', aide: true,
    email: 'rita.dortona@gilson-avocat.be', tel: '081/87.92.28',
    matieres: [],
    formation: ['Master en droit (avec distinction)'],
    bio: ['Elle veille à porter une attention particulière à chaque dossier qu’elle traite.'],
    secondaires: [pepin],
  },
  {
    slug: 'guillaume-van-de-laer', prenom: 'Guillaume', nom: 'Van de Laer', titre: 'Avocat', aide: true,
    email: 'guillaume.vandelaer@avocat.be', tel: '081/73.10.93',
    matieres: ['Droit pénal', 'Droit des contrats', 'Droit du bail'],
    formation: ['Bachelier en droit (UCLouvain, mineure en criminologie)', 'Master en droit (UCLouvain, finalité justice civile et pénale)'],
    bio: ['Il a rejoint le cabinet en 2024 et pratique principalement le droit pénal, le droit des contrats et le droit du bail.', 'Son cabinet principal est situé rue Fernand Danhaive 6 à Saint-Servais, auprès de Maître Pierre Lothe.'],
    principal: 'Rue Fernand Danhaive 6, 5002 Saint-Servais',
  },
  {
    slug: 'clara-degueldre', prenom: 'Clara', nom: 'Degueldre', titre: 'Avocate', aide: true,
    email: 'clara.degueldre@gilson-avocat.be', tel: '0460/95.98.38',
    matieres: ['Droit du travail', 'Droit de la sécurité sociale'],
    formation: ['Bachelier en droit (Université de Namur, 2024)', 'Master en droit civil et pénal (UCLouvain, 2025)'],
    bio: ['Après un stage facultaire au sein du cabinet, elle a intégré l’équipe en août 2025 et pratique principalement le droit du travail et de la sécurité sociale.'],
    secondaires: [pepin],
  },
];

export const nomComplet = (a: Avocat) => `${a.prenom} ${a.nom}`;

// Liens avocat ↔ matière : uniquement ce que la fiche ou la page des matières nomme ; « pratique » précise la partie prouvée.
export const matieres: { id: string; nom: string; texte?: string; points: string[]; avocats: { slug: string; pratique?: string }[] }[] = [
  {
    id: 'droit-social', nom: 'Droit social',
    texte: 'Droit du travail (relations individuelles et collectives), droit de la sécurité sociale et droit pénal social\u00a0: avis et procédures.',
    points: ['Rédaction et relecture de contrats de travail', 'Élaboration de règlement de travail', 'Protection du travail et bien-être des travailleurs', 'Harcèlement moral ou sexuel sur les lieux de travail', 'Exécution et suspension du contrat de travail, maternité', 'Rupture du contrat de travail\u00a0: préavis, indemnités compensatoires de préavis, licenciement abusif, négociations en fin de contrat', 'Conseils d’entreprise, comités pour la prévention et la protection au travail, délégations syndicales, grèves, travailleurs protégés', 'Assujettissement et cotisations ONSS et INASTI, notamment «\u00a0faux indépendants\u00a0» et «\u00a0faux salariés\u00a0»', 'Prestations dans les régimes des salariés et des indépendants', 'Chômage (sanctions ONEM)', 'Pensions, chômage avec complément d’entreprise, GRAPA (garantie de revenus aux personnes âgées)', 'Allocations familiales', 'Accidents du travail et maladies professionnelles', 'Allocations aux personnes handicapées, aide sociale, recours en matière de sécurité sociale', 'Droit pénal social\u00a0: amendes administratives, relations avec l’inspection sociale'],
    avocats: [{ slug: 'steve-gilson' }, { slug: 'france-lambinet' }, { slug: 'tessa-lecrit' }, { slug: 'clara-degueldre' }],
  },
  {
    id: 'droit-fiscal', nom: 'Droit fiscal',
    texte: 'Impôts directs (personnes physiques, personnes morales) et impôts indirects (TVA, enregistrement, succession).',
    points: ['Impôts des personnes physiques et des sociétés', 'TVA, droits d’enregistrement et de succession', 'Fiscalité locale (impôts communaux et régionaux)', 'Contentieux fiscal'],
    avocats: [{ slug: 'olivier-van-de-laer' }],
  },
  {
    id: 'contrats-commerce', nom: 'Contrats et droit commercial',
    texte: 'Droit commun des contrats et contrats spéciaux, droit commercial et droit des sociétés.',
    points: ['Vente, entreprise, bail à loyer et bail commercial', 'Responsabilité civile et assurances', 'Contrats commerciaux', 'Pratiques du marché', 'Droit des sociétés et des ASBL', 'Entreprises en difficulté\u00a0: liquidation, faillite, réorganisation judiciaire', 'Droit pénal des affaires'],
    avocats: [{ slug: 'olivier-van-de-laer', pratique: 'affaires, bail commercial, contrats commerciaux, réorganisation judiciaire, ASBL' }, { slug: 'guillaume-van-de-laer', pratique: 'contrats, bail' }],
  },
  {
    id: 'droit-des-biens', nom: 'Droit des biens',
    points: ['Propriété et copropriété', 'Usufruit', 'Servitude'],
    avocats: [],
  },
  {
    id: 'droit-penal', nom: 'Droit pénal', points: [],
    avocats: [{ slug: 'olivier-van-de-laer' }, { slug: 'guillaume-van-de-laer' }],
  },
  {
    id: 'roulage', nom: 'Droit du roulage',
    points: ['Accidents de la route', 'Infractions de roulage'],
    avocats: [{ slug: 'olivier-van-de-laer' }],
  },
  {
    id: 'reglement-amiable', nom: 'Règlement amiable des conflits',
    texte: 'Accompagnement dans les modes de règlement amiable des conflits, en qualité d’avocat.',
    points: ['Médiation', 'Conciliation'],
    avocats: [{ slug: 'olivier-van-de-laer' }],
  },
];

export const ouvrages = [
  { qui: 'F. Lambinet (coord.)', titre: 'Les 30 ans de la Charte de l’assuré social', ref: 'Anthemis, 2025' },
  { qui: 'S. Gilson et F. Lambinet', titre: 'Découvrir le droit du travail, 4e édition', ref: 'Anthemis, 2024' },
  { qui: 'F. Lambinet et S. Gilson (coord.)', titre: 'L’incapacité de travail', ref: 'Anthemis, 2024' },
];

export const liens: { groupe: string; items: { label: string; href: string; detail?: string }[] }[] = [
  { groupe: 'Le rôle de l’avocat et ses règles', items: [
    { label: 'Annuaire des avocats', href: 'https://avocats.be/trouver-une-avocate', detail: 'AVOCATS.BE' },
    { label: 'AVOCATS.BE', href: 'https://www.avocats.be/', detail: 'Ordre des barreaux francophones et germanophone' },
    { label: 'Code de déontologie de l’avocat', href: 'https://avocats.be/deontologie' },
  ] },
  { groupe: 'Où nous enseignons', items: [
    { label: 'Université catholique de Louvain', href: 'https://uclouvain.be/' },
    { label: 'Centre de droit public et social', href: 'https://cdps.ulb.be/', detail: 'Université libre de Bruxelles' },
    { label: 'ICHEC', href: 'https://www.ichec.be/' },
  ] },
];
