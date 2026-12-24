// Données réelles uniquement : data/avocats/citalex-avocat/ (dossier.md, donnees.json, site-actuel/textes/). Collecte du 24/12/2026.
const SITE_ACTUEL = 'https://www.citalex-avocat.be';

export const cabinet = {
  nom: 'CITALEX', // citalex.txt
  forme: 'SRL', // BCE
  bce: '0740.510.173', // BCE ; la TVA affichée sur le site est erronée, non reprise
  rpm: 'RPM Liège, division Namur', // BCE
  rue: 'Avenue Baron Louis Huart 29', // site, BCE, annuaire
  cp: '5000',
  ville: 'Namur',
  tel: '081\u00a023\u00a001\u00a007', // contactez-nous.txt
  telHref: 'tel:+3281230107',
  formulaire: `${SITE_ACTUEL}/page/contactez-nous.html`,
  siteActuel: SITE_ACTUEL,
  plan: 'https://www.openstreetmap.org/search?query=Avenue%20Baron%20Louis%20Huart%2029%2C%205000%20Namur',
  annuaire: 'https://avocats.be/trouver-une-avocate',
};

// /page/contactez-nous.html
export const horaires: { jour: string; heures: string }[] = [
  { jour: 'Lundi', heures: '10\u00a0h\u00a030 à 12\u00a0h et 14\u00a0h à 17\u00a0h' },
  { jour: 'Mardi', heures: '10\u00a0h\u00a030 à 12\u00a0h et 14\u00a0h à 17\u00a0h' },
  { jour: 'Mercredi', heures: '10\u00a0h\u00a030 à 12\u00a0h' },
  { jour: 'Jeudi', heures: '10\u00a0h\u00a030 à 12\u00a0h et 14\u00a0h à 17\u00a0h' },
  { jour: 'Vendredi', heures: '10\u00a0h\u00a030 à 12\u00a0h' },
  { jour: 'Samedi et dimanche', heures: 'Fermé' },
];
export const noteVacances = 'Durant les vacances scolaires, le cabinet travaille à bureau fermé les après-midis.';

// maitre-*-associee.txt ; matières préférentielles et langue : annuaire AVOCATS.BE
export const avocates = [
  {
    id: 'veronique-dancot',
    nom: 'Véronique Dancot',
    photo: 'portrait-dancot',
    bureau: 'bureau-dancot',
    diplome: 'Diplômée de l’UCL en 1994',
    barreau: 'Avocate au barreau de Namur depuis le 20 septembre 1994',
    fonctions: [
      'Membre de la commission des honoraires du Conseil de l’Ordre du barreau de Namur depuis 2014',
      'Syndic des curateurs du Tribunal de l’Entreprise de Liège, division de Namur',
      'Membre de la Commission insolvabilité de l’OBFG',
    ],
    preferences: ['Sociétés et personnes morales', 'Responsabilité civile', 'Droit des sociétés', 'Droit commercial', 'Droit de la famille'],
    langue: 'Français',
  },
  {
    id: 'geraldine-ledoux',
    nom: 'Géraldine Ledoux',
    photo: 'portrait-ledoux',
    bureau: 'bureau-ledoux',
    diplome: 'Diplômée de l’ULB en 1998',
    barreau: 'Avocate au barreau de Namur depuis le 15 septembre 1998',
    fonctions: [
      'Membre de la Commission « Mandataires de Justice / Administrateurs de biens » de l’OBFG',
      'Membre de la Commission « Médiation de dettes » de l’OBFG',
      'Syndic des médiateurs de dettes du Tribunal du Travail de Liège, division de Namur',
    ],
    preferences: ['Droit des biens', 'Responsabilité, assurances, circulation routière', 'Droit de la construction', 'Sociétés et personnes morales', 'Baux à loyer et baux commerciaux'],
    langue: 'Français',
  },
];

// madyson-hallin.txt, l-equipe-administrative.txt, dossier.md
export const equipe = [
  { nom: 'Madyson Hallin', role: 'Responsable du service Administrations de biens et/ou de la personne', depuis: 'Au cabinet depuis 2021' },
  { nom: 'Noémie Devaux', role: 'Responsable du secrétariat général et du service Règlements collectifs de dettes', depuis: 'Au cabinet depuis 2018' },
];

// Pages matières du site : première phrase du cabinet (superlatifs retirés) et listes reprises telles quelles.
export const matieres = [
  { id: 'civil', nom: 'Droit civil', texte: 'Le droit civil régit la plupart de vos relations juridiques : contrats, responsabilité, dommages.', points: ['Responsabilité civile (accidents, dommages)', 'Contrats entre particuliers', 'Dommages et intérêts', 'Troubles de voisinage', 'Protection des consommateurs', 'Médiation et résolution amiable'] },
  { id: 'commercial', nom: 'Droit commercial, des sociétés et contrats', texte: 'Le droit commercial régit les relations d’affaires et les transactions commerciales.', points: ['Contrats commerciaux et conditions générales', 'Recouvrement de créances', 'Litiges avec fournisseurs et clients', 'Rupture de contrats et dommages-intérêts', 'Négociation et médiation commerciale', 'Création de sociétés (SRL, SA, SNC…)', 'Rédaction et modification des statuts', 'Assemblées générales et gouvernance', 'Cession de parts et transmission d’entreprise', 'Conflits entre associés', 'Dissolution et liquidation'] },
  { id: 'biens', nom: 'Droit des biens', texte: 'Le droit des biens régit ce qui vous appartient : votre maison, votre terrain, vos investissements immobiliers.', points: ['Vérification des titres de propriété et bornage', 'Servitudes et droits de passage', 'Troubles de voisinage et nuisances', 'Copropriété et syndics', 'Usufruit et nue-propriété', 'Saisies immobilières et expropriations'] },
  { id: 'construction', nom: 'Droit de la construction', texte: 'Le droit de la construction encadre les projets immobiliers, de la simple rénovation à la construction neuve.', points: ['Permis d’urbanisme et autorisations administratives', 'Contrats d’entreprise et devis', 'Réception des travaux et réserves', 'Garanties (biennale, décennale) et assurances', 'Vices cachés et malfaçons', 'Litiges avec entrepreneurs et architectes'] },
  { id: 'familial', nom: 'Droit familial', texte: 'Le droit de la famille touche aux aspects les plus personnels de votre vie.', points: ['Divorce (à l’amiable ou contentieux)', 'Garde d’enfants et droits de visite', 'Pension alimentaire', 'Séparation et cohabitation légale', 'Successions et héritages', 'Adoption et filiation'] },
  { id: 'immobilier', nom: 'Droit immobilier et du bail', texte: 'Le droit immobilier accompagne les projets d’achat, de vente et d’investissement.', points: ['Achat et vente de biens immobiliers', 'Compromis et actes notariés', 'Vices cachés et garanties', 'Servitudes et droits réels', 'Expertise et évaluation de dommages', 'Litiges avec agents immobiliers', 'Rédaction et révision de baux', 'Congés et résiliation de bail', 'Garantie locative et état des lieux', 'Loyers impayés et expulsion', 'Réparations et charges locatives', 'Baux commerciaux et professionnels'] },
  { id: 'penal', nom: 'Droit pénal', texte: 'Le droit pénal concerne les infractions et les poursuites judiciaires.', points: ['Accidents de la circulation', 'Infractions routières (alcool, vitesse…)', 'Violences et coups et blessures', 'Vol et escroquerie', 'Diffamation et injures', 'Constitution de partie civile'] },
];

export const mandats = [
  { id: 'administrations', nom: 'Administrations provisoires', texte: 'L’administration des biens et de la personne est une mission judiciaire qui vise à protéger les personnes qui ne peuvent plus gérer leurs affaires.', points: ['Administration des biens : gestion du patrimoine, paiement des factures, ventes immobilières', 'Administration de la personne : décisions relatives aux soins médicaux, au lieu de résidence', 'Administration mixte : combinaison des deux selon les besoins', 'Gestion de sociétés en difficulté temporaire'] },
  { id: 'faillites', nom: 'Faillites', texte: 'Le cabinet intervient dans les procédures de faillite, sur désignation du tribunal ou comme conseil.', points: ['Curateur de faillite : liquidation des biens, répartition du produit', 'Conseil du failli : protection de ses droits personnels', 'Conseil de créanciers : défense de leurs intérêts', 'Vérification des créances déclarées', 'Contestation d’actes suspects antérieurs à la faillite', 'Clôture de la procédure'] },
  { id: 'dettes', nom: 'Règlements collectifs de dettes', texte: 'Le règlement collectif de dettes est une solution légale pour les personnes surendettées qui ne parviennent plus à faire face à leurs obligations financières.', points: ['Analyse de la situation financière complète', 'Négociation avec tous les créanciers', 'Élaboration d’un plan de remboursement réaliste', 'Suivi du respect du plan sur plusieurs années', 'Révision en cas de changement de situation', 'Information et accompagnement du débiteur'] },
  { id: 'liquidations', nom: 'Liquidation de sociétés', texte: 'La liquidation organise la clôture d’une société.', points: ['Clôture des contrats en cours', 'Recouvrement des créances clients', 'Paiement des dettes sociales et fiscales', 'Vente des actifs de la société', 'Répartition du boni entre associés', 'Formalités de radiation définitive', 'Relations avec l’administration fiscale'] },
];

// /page/tarification.html. TVA non précisée : ni HTVA ni TVAC. Le pourcentage lié au résultat n'est pas repris (art. 446ter C. jud.).
export const honoraires = {
  horaire: '150\u00a0€ par heure de travail presté',
  frais: [
    ['Ouverture de dossier (classement, archivage)', 'forfait entre 50\u00a0€ et 80\u00a0€ selon l’importance du dossier'],
    ['Dactylographie', '12\u00a0€ la page'],
    ['Correspondance', '11\u00a0€ par courrier'],
    ['Forfait téléphone, fax, courriel', '10\u00a0% de la dactylographie, minimum 30,00\u00a0€'],
    ['Copies', '0,50\u00a0€ la page'],
    ['Copies couleur', '1,00\u00a0€ la page'],
    ['Déplacement', '0,80\u00a0€ par kilomètre parcouru'],
  ],
};

export const premiereConsultation = 'La première consultation est l’occasion de faire connaissance, d’évaluer ensemble votre situation et de vous proposer des solutions.';
