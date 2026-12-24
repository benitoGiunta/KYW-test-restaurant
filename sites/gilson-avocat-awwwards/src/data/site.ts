// Source unique du contenu. Chaque valeur vient de data/avocats/gilson-avocat/ (donnees.json, dossier.md,
// site-actuel/textes/). Aucun placeholder : un fait absent n'apparaît pas.

export const cabinet = {
  nom: 'Van de Laer, Gilson & Associés', // logo et bannière du site du cabinet
  forme: 'Association de frais sans personnalité juridique', // fiches légales PDF
  rue: 'Place d’Hastedon 4/1', cp: '5000', commune: 'Namur', // site, BCE, annuaire
  tel: '0471/22.42.65', telHref: 'tel:+32471224265', // accueil : numéro des nouveaux clients
  langues: ['français'],
  plan: 'https://www.openstreetmap.org/search?query=Place%20d%27Hastedon%204%2C%205000%20Namur',
};

export interface Avocat {
  id: string; prenom: string; nom: string; titre: string;
  tel: string; telHref: string; email: string;
  matieres: string[]; formation: string[]; bio: string[];
  aideJuridique: boolean; bce?: string; photo: string;
}

// matieres : mots de la fiche de chaque avocat (site du cabinet et annuaire AVOCATS.BE).
// aideJuridique : mention « Accepte l'aide juridique » de l'annuaire.
export const avocats: Avocat[] = [
  {
    id: 'olivier-van-de-laer', prenom: 'Olivier', nom: 'Van de Laer', titre: 'Avocat associé',
    tel: '081/73.10.93', telHref: 'tel:+3281731093', email: 'o.vandelaer@me.com',
    matieres: ['Droit fiscal', 'Droit des affaires', 'Bail commercial et contrats commerciaux', 'Procédures de réorganisation judiciaire', 'Modes de règlement amiable des conflits (médiation, conciliation)', 'Droit du roulage', 'Droit des A.S.B.L.', 'Droit pénal'],
    formation: ['Licencié en droit (U.C.L.)', 'Maître en gestion fiscale (Solvay Business School of Economics & Management, U.L.B.)'],
    bio: ['Avocat au barreau depuis 1996. Il traite de façon préférentielle le droit fiscal, tant les impôts directs qu’indirects, mais également la fiscalité locale et particulièrement le contentieux fiscal.', 'Il a enseigné le droit des affaires au C.P.F.B de Louvain-la-Neuve. Il a été Bâtonnier de l’Ordre des avocats du barreau de Namur de 2020 à 2021.'],
    aideJuridique: false, bce: '0821.016.017', photo: '03-portrait-olivier-van-de-laer',
  },
  {
    id: 'steve-gilson', prenom: 'Steve', nom: 'Gilson', titre: 'Avocat associé',
    tel: '081/87.84.69', telHref: 'tel:+3281878469', email: 'steve@gilson-avocat.be',
    matieres: ['Droit du travail', 'Droit de la sécurité sociale'],
    formation: ['Licencié en droit (U.C.L.)', 'Diplôme d’études spécialisées en droit social (ULg)'],
    bio: ['Il traite, de manière préférentielle, le droit du travail (relations individuelles et collectives) et le droit de la sécurité sociale. Maître de conférences invité à l’UCL, il y enseigne le droit de la sécurité sociale ; chargé de cours à l’ICHEC, il enseigne le droit du travail.', 'Depuis 2013, il est juge suppléant au Tribunal du travail de Liège, division Namur. Il est membre des comités de rédaction des Chroniques de droit social et du Forum de l’assurance, et co-directeur de la collection «\u00a0Perspectives de droit social\u00a0» (Anthemis).'],
    aideJuridique: false, bce: '0816.345.466', photo: '04-portrait-steve-gilson',
  },
  {
    id: 'france-lambinet', prenom: 'France', nom: 'Lambinet', titre: 'Avocate associée',
    tel: '081/56.66.18', telHref: 'tel:+3281566618', email: 'france@lambinetavocat.be',
    matieres: ['Droit du travail', 'Droit de la sécurité sociale', 'Droit de la fonction publique'],
    formation: ['Baccalauréat en droit (Université de Namur)', 'Master en droit (UCLouvain)', 'Certificat de droit transnational (Université de Genève)'],
    bio: ['Au barreau depuis 2012, elle pratique le droit du travail (secteur privé et secteur public) et de la sécurité sociale (assujettissement, chômage, accidents du travail, maladies professionnelles, maladie-invalidité).', 'Assistante chargée d’exercices à l’ULB (Centre de droit public et social) depuis 2018. Membre depuis 2024 de la commission d’étude d’une codification du droit du travail auprès du SPF Emploi. Juge suppléante au Tribunal du travail du Brabant wallon depuis 2025.'],
    aideJuridique: false, bce: '0848.532.640', photo: '05-portrait-france-lambinet',
  },
  {
    id: 'tessa-lecrit', prenom: 'Tessa', nom: 'Lecrit', titre: 'Avocate',
    tel: '081/85.66.87', telHref: 'tel:+3281856687', email: 'tessa@lecrit-avocate.be',
    matieres: ['Droit du travail', 'Droit de la sécurité sociale'],
    formation: ['Bachelier en droit (ULB)', 'Master en droit à finalité économique et sociale (ULB)', 'Master of Laws in het sociaal recht (VUB)', 'Certificaat Nederlands als Vreemde Taal, niveau B2 (2020)'],
    bio: ['Elle a intégré le cabinet en juillet 2022 et y pratique essentiellement le droit du travail et de la sécurité sociale. Elle est commissaire au sein de la Conférence du Jeune Barreau de Namur.'],
    aideJuridique: true, bce: '0787.733.931', photo: '06-portrait-tessa-lecrit',
  },
  {
    id: 'rita-dortona', prenom: 'Rita', nom: 'D’Ortona', titre: 'Avocate',
    tel: '081/87.92.28', telHref: 'tel:+3281879228', email: 'rita.dortona@gilson-avocat.be',
    matieres: [], // aucune matière publiée
    formation: ['Master en droit (avec distinction)'],
    bio: ['Avocate au barreau, elle veille à porter une attention particulière à chaque dossier qu’elle traite.'],
    aideJuridique: true, photo: '07-portrait-rita-dortona',
  },
  {
    id: 'guillaume-van-de-laer', prenom: 'Guillaume', nom: 'Van de Laer', titre: 'Avocat',
    tel: '081/73.10.93', telHref: 'tel:+3281731093', email: 'guillaume.vandelaer@avocat.be',
    matieres: ['Droit pénal', 'Droit des contrats', 'Droit du bail'],
    formation: ['Bachelier en droit (UCLouvain, mineure en criminologie)', 'Master en droit (UCLouvain, finalité justice civile et pénale)'],
    bio: ['Il a rejoint le cabinet en 2024 et pratique principalement le droit pénal, le droit des contrats et le droit du bail. Son cabinet principal est situé rue Fernand Danhaive 6 à 5002 Saint-Servais, auprès de Maître Pierre Lothe.'],
    aideJuridique: true, photo: '08-portrait-guillaume-van-de-laer',
  },
  {
    id: 'clara-degueldre', prenom: 'Clara', nom: 'Degueldre', titre: 'Avocate',
    tel: '0460/95.98.38', telHref: 'tel:+32460959838', email: 'clara.degueldre@gilson-avocat.be',
    matieres: ['Droit du travail', 'Droit de la sécurité sociale'],
    formation: ['Bachelier en droit (Université de Namur, 2024)', 'Master en droit civil et pénal (UCLouvain, 2025)'],
    bio: ['Après un stage facultaire au sein du cabinet, elle a intégré l’équipe en août 2025 et pratique principalement le droit du travail et de la sécurité sociale.'],
    aideJuridique: true, photo: '09-portrait-clara-degueldre',
  },
];

export const avocat = (id: string) => avocats.find((a) => a.id === id)!;

export interface Matiere {
  id: string; nom: string; court: string; texte?: string; situations: string[];
  avocats: { id: string; precision?: string }[];
}

const social = ['steve-gilson', 'france-lambinet', 'tessa-lecrit', 'clara-degueldre'].map((id) => ({ id }));

// Page « Nos compétences » (site du cabinet) pour les quatre premières ; fiches des avocats ensuite.
// Retirés : « concordat judiciaire » (remplacé), « pratiques du commerce » et « prépension » (termes anciens).
export const matieres: Matiere[] = [
  {
    id: 'droit-social', nom: 'Droit social', court: 'travail et sécurité sociale',
    texte: 'Droit du travail (relations individuelles et collectives du travail), droit de la sécurité sociale et droit pénal social : avis et procédures.',
    situations: ['Rédaction et relecture de contrats de travail', 'Élaboration de règlement de travail', 'Protection du travail et bien-être des travailleurs', 'Harcèlement moral ou sexuel sur les lieux de travail', 'Exécution et suspension du contrat de travail, maternité', 'Rupture du contrat de travail : préavis, indemnités compensatoires de préavis, licenciement abusif, négociations en fin de contrat', 'Conseils d’entreprise, comités pour la prévention et la protection au travail, délégations syndicales, grèves, travailleurs protégés', 'Assujettissement et cotisations ONSS et INASTI, notamment «\u00a0faux indépendants\u00a0» et «\u00a0faux salariés\u00a0»', 'Prestations dans les régimes des salariés et des indépendants', 'Chômage (sanctions ONEM)', 'Pension, revenu garanti aux personnes âgées', 'Allocations familiales', 'Accidents du travail et maladies professionnelles', 'Allocations aux personnes handicapées, aide sociale, recours en matière de sécurité sociale', 'Droit pénal social : amendes administratives, relations avec l’inspection sociale'],
    avocats: social,
  },
  {
    id: 'droit-fiscal', nom: 'Droit fiscal', court: 'impôts directs et indirects',
    texte: 'Impôts directs (personnes physiques, personnes morales) et impôts indirects (TVA, enregistrement, succession).',
    situations: ['Impôts des personnes physiques et des sociétés', 'TVA, droits d’enregistrement et de succession', 'Fiscalité locale (impôts communaux et régionaux)', 'Contentieux fiscal'],
    avocats: [{ id: 'olivier-van-de-laer' }],
  },
  {
    id: 'contrats-commercial', nom: 'Droit des contrats et droit commercial', court: 'contrats, bail, sociétés',
    texte: 'Droit commun des contrats et contrats spéciaux, droit commercial et droit des sociétés.',
    situations: ['Vente, entreprise, bail à loyer et bail commercial', 'Responsabilité civile et assurances', 'Contrats commerciaux', 'Droit des sociétés et des ASBL', 'Entreprises en difficulté : liquidation, faillite, réorganisation judiciaire', 'Droit pénal des affaires'],
    avocats: [
      { id: 'olivier-van-de-laer', precision: 'droit des affaires, bail commercial, contrats commerciaux, réorganisation judiciaire, A.S.B.L.' },
      { id: 'guillaume-van-de-laer', precision: 'droit des contrats, droit du bail' },
    ],
  },
  {
    id: 'droit-des-biens', nom: 'Droit des biens', court: 'propriété, usufruit, servitude',
    texte: 'Propriété et copropriété, usufruit, servitude.',
    situations: ['Propriété et copropriété', 'Usufruit', 'Servitude'],
    avocats: [], // aucun avocat nommé pour cette matière
  },
  {
    id: 'droit-penal', nom: 'Droit pénal', court: '',
    situations: [],
    avocats: [{ id: 'olivier-van-de-laer' }, { id: 'guillaume-van-de-laer' }],
  },
  {
    id: 'droit-du-roulage', nom: 'Droit du roulage', court: 'accidents et infractions',
    texte: 'Accidents de la route et infractions de roulage.',
    situations: [],
    avocats: [{ id: 'olivier-van-de-laer' }],
  },
  {
    id: 'fonction-publique', nom: 'Droit de la fonction publique', court: 'secteur public',
    situations: [],
    avocats: [{ id: 'france-lambinet' }],
  },
  {
    id: 'reglement-amiable', nom: 'Règlement amiable des conflits', court: 'médiation, conciliation',
    texte: 'Accompagnement dans les modes de règlement amiable des conflits (médiation, conciliation), en qualité d’avocat.',
    situations: [],
    avocats: [{ id: 'olivier-van-de-laer' }],
  },
];

// Accueil : « Si vous êtes un nouveau client… » (site du cabinet).
export const accueil = {
  oriente: 'En composant ce numéro, vous entrerez en contact avec un avocat qui vous orientera vers la personne la plus adéquate pour traiter votre dossier.',
  heures: 'Pendant les heures de bureau, vous aurez accès directement à un interlocuteur. En dehors de ces heures, vous pouvez laisser un message ; nous en prendrons connaissance dans les meilleurs délais.',
  message: 'Laissez alors vos coordonnées, avec un numéro de GSM et une adresse e-mail auxquels nous pourrons vous joindre.',
  dossierOuvert: 'Votre dossier est déjà ouvert\u00a0: composez la ligne directe de son gestionnaire. Le numéro des nouveaux clients ne permet pas de l’atteindre.',
};

export const valeurs = [
  { titre: 'Compétence', texte: 'Compte tenu de l’évolution et de la complexité croissante du droit, il n’est plus possible de prétendre en maîtriser toutes les branches.' },
  { titre: 'Accueil personnalisé et disponibilité', texte: 'Votre dossier n’est pas un numéro traité par un collaborateur de l’avocat que vous avez choisi. Notre cabinet vous offre un accueil et un suivi du dossier directs et personnalisés.' },
  { titre: 'Accessibilité', texte: 'L’accès à la justice est une valeur fondamentale à laquelle nous croyons.' },
  { titre: 'Transparence', texte: 'Vous demeurez constamment informé du suivi de votre dossier.' },
];

// Site du cabinet, accueil (valeur « Transparence »).
export const honoraires = 'Vous disposez d’un mandat reprenant les frais et honoraires, calculés sur base horaire.';

// Publications listées par le site du cabinet.
export const publications = [
  { annee: '2025', titre: 'Les 30 ans de la Charte de l’assuré social', auteurs: 'F. Lambinet (coord.), Anthemis' },
  { annee: '2024', titre: 'Découvrir le droit du travail, 4e éd.', auteurs: 'S. Gilson et F. Lambinet, Anthemis' },
  { annee: '2024', titre: 'L’incapacité de travail', auteurs: 'F. Lambinet et S. Gilson (coord.), Anthemis' },
];

export const acces = {
  gps: 'Certains GPS ne reconnaissent pas la Place d’Hastedon. Il s’agit bien de la Place d’Hastedon, et non du Plateau d’Hastedon ni de la Rue d’Hastedon.',
  situation: 'La Place d’Hastedon se trouve tout en bas de la chaussée de Waterloo, à la frontière entre Namur et Saint-Servais.',
  porte: 'Le n° 4 se trouve sur une petite place en triangle, le long de la voie ferrée, à l’emplacement d’un ancien passage à niveau. À pied, un passage sous la voie ferrée permet d’y accéder.',
};
