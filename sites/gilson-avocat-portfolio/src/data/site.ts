// Contenu du cabinet : uniquement des faits de data/avocats/gilson-avocat/ (site du cabinet, annuaire AVOCATS.BE, BCE).

export interface Avocat {
  id: string; nom: string; titre: string; barreau: string; photo: string; bio: string;
  formation: string[]; autresMatieres?: string[]; tel: string; email: string; bce: string | null; aideJuridique: boolean;
}
export interface Matiere {
  id: string; court: string; nom: string; texte: string | null; situations: string[]; avocats: string[]; voir: string;
  /** Avocats rattachés à une partie seulement de la matière : hors affiche, cités avec la partie prouvée. */
  partiels?: { id: string; precision: string; libelles: string[] }[];
}

export const cabinet = {
  nom: 'Van de Laer, Gilson & Associés',
  forme: 'Association de frais sans personnalité juridique « Van de Laer & Gilson » ; chaque avocat exerce à titre personnel',
  ville: 'Namur',
  adresse: { rue: "Place d'Hastedon 4/1", cp: '5000', commune: 'Namur' },
  telephone: '0471/22.42.65',
  telHref: 'tel:+32471224265',
  barreau: 'Namur-Dinant',
  acces: "La Place d'Hastedon se trouve tout en bas de la chaussée de Waterloo, à la frontière entre Namur et Saint-Servais. Certains GPS ne la reconnaissent pas : il s'agit bien de la Place d'Hastedon, et non du Plateau ni de la Rue d'Hastedon.",
  presentation: 'Regroupant des compétences variées, notre cabinet gère des dossiers dans la plupart des domaines du droit, en particulier en droit social, en droit fiscal et en droit commercial.',
  appel: "En composant ce numéro, vous entrerez en contact avec un avocat qui vous orientera vers la personne la plus adéquate pour traiter votre dossier. Pendant les heures de bureau, vous aurez accès directement à un interlocuteur. En dehors de ces heures, vous pouvez laisser un message.",
  dossierOuvert: 'Votre dossier est déjà ouvert ? Contactez directement son gestionnaire sur sa ligne directe.',
  honoraires: 'Vous disposez d’un mandat reprenant les frais et honoraires, calculés sur base horaire.',
  valeurs: [
    { titre: 'Compétence', texte: "Compte tenu de l'évolution et de la complexité croissante du droit, il n'est plus possible de prétendre en maîtriser toutes les branches. Il est, par contre, nécessaire de se concentrer sur certaines d'entre elles." },
    { titre: 'Accueil personnalisé et disponibilité', texte: "Notre cabinet vous offre un accueil et un suivi du dossier directs et personnalisés." },
    { titre: 'Accessibilité', texte: "L'accès à la justice est une valeur fondamentale à laquelle nous croyons." },
    { titre: 'Transparence', texte: 'Vous demeurez constamment informé du suivi de votre dossier.' },
  ],
  autresAdresses: [
    { libelle: "Cabinet secondaire de Steve Gilson, France Lambinet, Tessa Lecrit, Rita D'Ortona et Clara Degueldre", adresse: 'Rue Pépin 40, 5000 Namur' },
    { libelle: 'Cabinet secondaire de Steve Gilson', adresse: 'Rue Alphonse Robert 61, 1315 Incourt' },
    { libelle: 'Cabinet principal de Guillaume Van de Laer', adresse: 'Rue Fernand Danhaive 6, 5002 Saint-Servais' },
  ],
};

export const adresseLigne = () => `${cabinet.adresse.rue}, ${cabinet.adresse.cp} ${cabinet.adresse.commune}`;
export const telHref = (t: string) => `tel:+32${t.replace(/\D/g, '').slice(1)}`;
export const description = `${cabinet.nom}, avocats à Namur : droit social, fiscal, commercial et des contrats. Consultations sur rendez-vous.`;
export const deontologie = 'https://avocats.be/deontologie';
export const aideJuridiqueUrl = 'https://avocats.be/aide-juridique';
export const tva = 'BE 0848.532.640';

export const avocats: Avocat[] = [
  {
    id: 'olivier-van-de-laer', nom: 'Olivier Van de Laer', titre: 'Avocat associé', barreau: 'Namur-Dinant',
    photo: 'photos/olivier-van-de-laer.webp', tel: '081/73.10.93', email: 'o.vandelaer@me.com', bce: '0821.016.017', aideJuridique: false,
    bio: "Avocat au barreau depuis 1996. Il traite de façon préférentielle le droit fiscal, tant les impôts directs qu'indirects, mais également la fiscalité locale et particulièrement le contentieux fiscal. Il a enseigné le droit des affaires au C.P.F.B. de Louvain-la-Neuve. Il a été Bâtonnier de l'Ordre des avocats du barreau de Namur de 2020 à 2021.",
    formation: ['Licencié en droit (U.C.L.)', 'Maître en gestion fiscale (Solvay Business School of Economics & Management, U.L.B.)'],
  },
  {
    id: 'steve-gilson', nom: 'Steve Gilson', titre: 'Avocat associé', barreau: 'Namur-Dinant',
    photo: 'photos/steve-gilson.webp', tel: '081/87.84.69', email: 'steve@gilson-avocat.be', bce: '0816.345.466', aideJuridique: false,
    bio: "Il traite, de manière préférentielle, le droit du travail (relations individuelles et collectives) et le droit de la sécurité sociale. Maître de conférences invité à l'UCL, il y enseigne le droit de la sécurité sociale ; chargé de cours à l'ICHEC, il enseigne le droit du travail. Depuis 2013, il est juge suppléant au Tribunal du travail de Liège, division Namur. Il est membre des comités de rédaction des Chroniques de droit social et du Forum de l'assurance, et co-directeur de la collection « Perspectives de droit social » (Anthemis).",
    formation: ['Licencié en droit (U.C.L.)', "Diplôme d'études spécialisées en droit social (ULg)"],
  },
  {
    id: 'france-lambinet', nom: 'France Lambinet', titre: 'Avocate associée', barreau: 'Namur-Dinant',
    photo: 'photos/france-lambinet.webp', tel: '081/56.66.18', email: 'france@lambinetavocat.be', bce: '0848.532.640', aideJuridique: false,
    bio: "Au barreau depuis 2012, elle pratique le droit du travail (secteur privé et secteur public) et de la sécurité sociale (assujettissement, chômage, accidents du travail, maladies professionnelles, maladie-invalidité). Assistante chargée d'exercices à l'ULB (Centre de droit public et social) depuis 2018. Membre depuis 2024 de la commission chargée d'étudier la faisabilité d'une codification du droit du travail auprès du SPF Emploi. Juge suppléante au Tribunal du travail du Brabant wallon depuis 2025.",
    autresMatieres: ['Droit de la fonction publique'],
    formation: ['Baccalauréat en droit (Université de Namur)', 'Master en droit (UCLouvain)', 'Certificat de droit transnational (Université de Genève)'],
  },
  {
    id: 'tessa-lecrit', nom: 'Tessa Lecrit', titre: 'Avocate', barreau: 'Namur-Dinant',
    photo: 'photos/tessa-lecrit.webp', tel: '081/85.66.87', email: 'tessa@lecrit-avocate.be', bce: '0787.733.931', aideJuridique: true,
    bio: 'Elle a intégré le cabinet en juillet 2022 et y pratique essentiellement le droit du travail et de la sécurité sociale. Elle est commissaire au sein de la Conférence du Jeune Barreau de Namur.',
    formation: ['Bachelier en droit (ULB)', 'Master en droit à finalité économique et sociale (ULB)', 'Master of Laws in het sociaal recht (VUB)', 'Certificaat Nederlands als Vreemde Taal, niveau B2 (2020)'],
  },
  {
    id: 'rita-dortona', nom: "Rita D'Ortona", titre: 'Avocate', barreau: 'Namur-Dinant',
    photo: 'photos/rita-dortona.webp', tel: '081/87.92.28', email: 'rita.dortona@gilson-avocat.be', bce: null, aideJuridique: true,
    bio: "Avocate au barreau, elle veille à porter une attention particulière à chaque dossier qu'elle traite.",
    formation: ['Master en droit (avec distinction)'],
  },
  {
    id: 'guillaume-van-de-laer', nom: 'Guillaume Van de Laer', titre: 'Avocat', barreau: 'Namur-Dinant',
    photo: 'photos/guillaume-van-de-laer.webp', tel: '081/73.10.93', email: 'guillaume.vandelaer@avocat.be', bce: null, aideJuridique: true,
    bio: 'Il a rejoint le cabinet en 2024 et pratique principalement le droit pénal, le droit des contrats et le droit du bail. Son cabinet principal est situé rue Fernand Danhaive 6 à 5002 Saint-Servais, auprès de Maître Pierre Lothe.',
    formation: ['Bachelier en droit (UCLouvain, mineure en criminologie)', 'Master en droit (UCLouvain, finalité justice civile et pénale)'],
  },
  {
    id: 'clara-degueldre', nom: 'Clara Degueldre', titre: 'Avocate', barreau: 'Namur-Dinant',
    photo: 'photos/clara-degueldre.webp', tel: '0460/95.98.38', email: 'clara.degueldre@gilson-avocat.be', bce: null, aideJuridique: true,
    bio: "Après un stage facultaire au sein du cabinet, elle a intégré l'équipe en août 2025 et pratique principalement le droit du travail et de la sécurité sociale.",
    formation: ['Bachelier en droit (Université de Namur, 2024)', 'Master en droit civil et pénal (UCLouvain, 2025)'],
  },
];

export const matieres: Matiere[] = [
  {
    id: 'droit-social', voir: 'Voir le droit social', court: 'Social', nom: 'Droit social',
    texte: 'Droit du travail (relations individuelles et collectives du travail), droit de la sécurité sociale et droit pénal social : avis et procédures.',
    situations: [
      'Rédaction et relecture de contrats de travail', 'Élaboration de règlement de travail', 'Protection du travail et bien-être des travailleurs',
      'Harcèlement moral ou sexuel sur les lieux de travail', 'Exécution et suspension du contrat de travail, maternité',
      'Rupture du contrat de travail : préavis, indemnités compensatoires de préavis, licenciement abusif, négociations en fin de contrat',
      "Conseils d'entreprise, comités pour la prévention et la protection au travail, délégations syndicales, grèves, travailleurs protégés",
      'Assujettissement et cotisations ONSS et INASTI, notamment « faux indépendants » et « faux salariés »',
      'Prestations dans les régimes des salariés et des indépendants', 'Chômage (sanctions ONEM)',
      'Pension, revenu garanti aux personnes âgées', 'Allocations familiales', 'Accidents du travail et maladies professionnelles',
      'Allocations aux personnes handicapées, aide sociale, recours en matière de sécurité sociale',
      "Droit pénal social : amendes administratives, relations avec l'inspection sociale",
    ],
    avocats: ['steve-gilson', 'france-lambinet', 'tessa-lecrit', 'clara-degueldre'],
  },
  {
    id: 'droit-fiscal', voir: 'Voir le droit fiscal', court: 'Fiscal', nom: 'Droit fiscal',
    texte: 'Impôts directs (personnes physiques, personnes morales) et impôts indirects (TVA, enregistrement, succession).',
    situations: ['Impôts des personnes physiques et des sociétés', "TVA, droits d'enregistrement et de succession", 'Fiscalité locale (impôts communaux et régionaux)', 'Contentieux fiscal'],
    avocats: ['olivier-van-de-laer'],
  },
  {
    id: 'contrats-droit-commercial', voir: 'Voir les contrats et le commerce', court: 'Contrats', nom: 'Droit des contrats et droit commercial',
    texte: 'Droit commun des contrats et contrats spéciaux, droit commercial et droit des sociétés.',
    situations: ['Vente, entreprise, bail à loyer et bail commercial', 'Responsabilité civile et assurances', 'Contrats commerciaux', 'Pratiques du commerce', 'Droit des sociétés et des ASBL', 'Entreprises en difficulté : liquidation, faillite, réorganisation judiciaire', 'Droit pénal des affaires'],
    avocats: ['olivier-van-de-laer'],
    partiels: [{ id: 'guillaume-van-de-laer', precision: 'droit des contrats et du bail', libelles: ['Droit des contrats', 'Droit du bail'] }],
  },
  {
    id: 'droit-des-biens', voir: 'Voir le droit des biens', court: 'Biens', nom: 'Droit des biens',
    texte: 'Propriété et copropriété, usufruit, servitude.',
    situations: ['Propriété et copropriété', 'Usufruit', 'Servitude'],
    avocats: [],
  },
  {
    id: 'droit-penal', voir: 'Voir le droit pénal', court: 'Pénal', nom: 'Droit pénal',
    texte: null,
    situations: [],
    avocats: ['olivier-van-de-laer', 'guillaume-van-de-laer'],
  },
  {
    id: 'roulage', voir: 'Voir le droit du roulage', court: 'Roulage', nom: 'Droit du roulage',
    texte: 'Accidents de la route et infractions de roulage.',
    situations: ['Accidents de la route', 'Infractions de roulage'],
    avocats: ['olivier-van-de-laer'],
  },
  {
    id: 'reglement-amiable', voir: 'Voir le règlement amiable', court: 'Amiable', nom: 'Règlement amiable des conflits',
    texte: 'Accompagnement dans les modes de règlement amiable des conflits (médiation, conciliation), en qualité d’avocat.',
    situations: ['Médiation', 'Conciliation'],
    avocats: ['olivier-van-de-laer'],
  },
];

const siteCabinet = 'https://gilson-avocat.be';
export const publications = {
  ouvrages: [
    { titre: "F. Lambinet (coord.), Les 30 ans de la Charte de l'assuré social, Anthemis", annee: '2025' },
    { titre: 'S. Gilson et F. Lambinet, Découvrir le droit du travail, 4e éd., Anthemis', annee: '2024' },
    { titre: "F. Lambinet et S. Gilson (coord.), L'incapacité de travail, Anthemis", annee: '2024' },
  ],
  listes: [
    { titre: 'Publications de Steve Gilson', url: `${siteCabinet}/publications_detailff31.html?id=3&art=14` },
    { titre: 'Conférences de Steve Gilson', url: `${siteCabinet}/publications_detail05a1.html?id=3&art=17` },
    { titre: 'Conférences de France Lambinet', url: `${siteCabinet}/publications_detail6f44.html?id=9&art=29` },
  ],
};

export const dimensions: Record<string, { largeur: number; hauteur: number }> = Object.fromEntries(
  ([['olivier-van-de-laer', 788], ['steve-gilson', 779], ['france-lambinet', 706], ['tessa-lecrit', 753], ['rita-dortona', 788], ['guillaume-van-de-laer', 710], ['clara-degueldre', 744]] as const)
    .map(([n, t]) => [`photos/${n}.webp`, { largeur: t, hauteur: t }]),
);
