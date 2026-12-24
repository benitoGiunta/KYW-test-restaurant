// Contenu = data/avocats/citalex-avocat/donnees.json et dossier.md (site du cabinet, annuaire AVOCATS.BE, BCE).
// Règle avocats v1 : aucun contenu illustratif ; un fait non trouvé n'apparaît pas.

export interface Horaire { jours: string; heures: string }
export interface Avocat {
  id: string; nom: string; inscription: string; diplome: string; fonctions: string[]; matieres_preferentielles: string[]; photo: string;
}
export interface Membre { nom: string; role: string; depuis: number; photo: string }
export interface Matiere {
  id: string; nom: string; groupe: 'matiere' | 'mandat'; resume: string; intitule: string; situations: string[]; avocats: string[];
}

export const site = {
  cabinet: {
    nom: 'CITALEX', titre: 'CITALEX, cabinet d’avocats', forme: 'SRL', barreau: 'Namur', bce: '0740.510.173', rpm: 'RPM Liège, division Namur',
    adresse: { rue: 'Avenue Baron Louis Huart 29', cp: '5000', commune: 'Namur' },
    telephone: '+32 (0)81 23 01 07',
    horaires: [
      { jours: 'Lundi et mardi', heures: '10h30 à 12h00, 14h00 à 17h00' },
      { jours: 'Mercredi', heures: '10h30 à 12h00' },
      { jours: 'Jeudi', heures: '10h30 à 12h00, 14h00 à 17h00' },
      { jours: 'Vendredi', heures: '10h30 à 12h00' },
      { jours: 'Samedi et dimanche', heures: 'Fermé' },
    ] as Horaire[],
    mention_horaires: 'Durant les vacances scolaires, le cabinet travaille à bureau fermé les après-midis.',
  },
  avocats: [
    {
      id: 'veronique-dancot', nom: 'Maître Véronique Dancot', inscription: '20 septembre 1994', diplome: 'Diplômée de l’UCL en 1994',
      fonctions: [
        'Membre de la commission des honoraires du Conseil de l’Ordre du barreau de Namur depuis 2014',
        'Syndic des curateurs du Tribunal de l’Entreprise de Liège, division de Namur',
        'Membre de la Commission insolvabilité de l’OBFG',
      ],
      matieres_preferentielles: ['Sociétés et personnes morales', 'Responsabilité civile', 'Droit des sociétés', 'Droit commercial', 'Droit de la famille'],
      photo: 'photos/portrait-dancot.webp',
    },
    {
      id: 'geraldine-ledoux', nom: 'Maître Géraldine Ledoux', inscription: '15 septembre 1998', diplome: 'Diplômée de l’ULB en 1998',
      fonctions: [
        'Membre de la Commission « Mandataires de Justice / Administrateurs de biens » de l’OBFG',
        'Membre de la Commission « Médiation de dettes » de l’OBFG',
        'Syndic des médiateurs de dettes du Tribunal du Travail de Liège, division de Namur',
      ],
      matieres_preferentielles: ['Droit des biens', 'Responsabilité, assurances, circulation routière', 'Droit de la construction', 'Sociétés et personnes morales', 'Baux à loyer et baux commerciaux'],
      photo: 'photos/portrait-ledoux.webp',
    },
  ] as Avocat[],
  equipe: [
    { nom: 'Madyson Hallin', role: 'Responsable du service Administrations de biens et/ou de la personne', depuis: 2021, photo: 'photos/portrait-hallin.webp' },
    { nom: 'Noémie Devaux', role: 'Responsable du secrétariat général et du service Règlements collectifs de dettes', depuis: 2018, photo: 'photos/portrait-devaux.webp' },
  ] as Membre[],
  matieres: [
    {
      id: 'droit-civil', nom: 'Droit civil', groupe: 'matiere', intitule: 'Questions traitées', avocats: ['veronique-dancot', 'geraldine-ledoux'],
      resume: 'Le droit civil régit la plupart de vos relations juridiques : contrats, responsabilité, dommages.',
      situations: ['Responsabilité civile (accidents, dommages)', 'Contrats entre particuliers', 'Dommages et intérêts', 'Troubles de voisinage', 'Protection des consommateurs', 'Médiation et résolution amiable'],
    },
    {
      id: 'droit-commercial-societes', nom: 'Droit commercial, des sociétés et contrats', groupe: 'matiere', intitule: 'Questions traitées', avocats: ['veronique-dancot', 'geraldine-ledoux'],
      resume: 'L’accompagnement juridique des relations d’affaires et de la vie des sociétés.',
      situations: ['Contrats commerciaux et conditions générales', 'Recouvrement de créances', 'Litiges avec fournisseurs et clients', 'Rupture de contrats et dommages-intérêts', 'Négociation et médiation commerciale', 'Création de sociétés (SRL, SA, SNC…)', 'Rédaction et modification des statuts', 'Assemblées générales et gouvernance', 'Cession de parts et transmission d’entreprise', 'Conflits entre associés', 'Dissolution et liquidation'],
    },
    {
      id: 'droit-des-biens', nom: 'Droit des biens', groupe: 'matiere', intitule: 'Questions traitées', avocats: ['geraldine-ledoux'],
      resume: 'Le droit des biens régit ce qui vous appartient : votre maison, votre terrain, vos investissements immobiliers.',
      situations: ['Vérification des titres de propriété et bornage', 'Servitudes et droits de passage', 'Troubles de voisinage et nuisances', 'Copropriété et syndics', 'Usufruit et nue-propriété', 'Saisies immobilières et expropriations'],
    },
    {
      id: 'droit-de-la-construction', nom: 'Droit de la construction', groupe: 'matiere', intitule: 'Questions traitées', avocats: ['geraldine-ledoux'],
      resume: 'Le droit de la construction encadre les projets immobiliers, de la rénovation à la construction neuve.',
      situations: ['Permis d’urbanisme et autorisations administratives', 'Contrats d’entreprise et devis', 'Réception des travaux et réserves', 'Garanties (biennale, décennale) et assurances', 'Vices cachés et malfaçons', 'Litiges avec entrepreneurs et architectes'],
    },
    {
      id: 'droit-familial', nom: 'Droit familial', groupe: 'matiere', intitule: 'Questions traitées', avocats: ['veronique-dancot'],
      resume: 'Le droit de la famille touche aux aspects les plus personnels de votre vie.',
      situations: ['Divorce (à l’amiable ou contentieux)', 'Garde d’enfants et droits de visite', 'Pension alimentaire', 'Séparation et cohabitation légale', 'Successions et héritages', 'Adoption et filiation'],
    },
    {
      id: 'droit-immobilier-bail', nom: 'Droit immobilier et du bail', groupe: 'matiere', intitule: 'Questions traitées', avocats: ['geraldine-ledoux'],
      resume: 'Achat, vente, investissement et location : le cadre juridique de vos projets immobiliers.',
      situations: ['Achat et vente de biens immobiliers', 'Compromis et actes notariés', 'Vices cachés et garanties', 'Servitudes et droits réels', 'Expertise et évaluation de dommages', 'Litiges avec agents immobiliers', 'Rédaction et révision de baux', 'Congés et résiliation de bail', 'Garantie locative et état des lieux', 'Loyers impayés et expulsion', 'Réparations et charges locatives', 'Baux commerciaux et professionnels'],
    },
    {
      id: 'droit-penal', nom: 'Droit pénal', groupe: 'matiere', intitule: 'Questions traitées', avocats: [],
      resume: 'Le droit pénal concerne les infractions et les poursuites judiciaires.',
      situations: ['Accidents de la circulation', 'Infractions routières (alcool, vitesse…)', 'Violences et coups et blessures', 'Vol et escroquerie', 'Diffamation et injures', 'Constitution de partie civile'],
    },
    {
      id: 'administrations-provisoires', nom: 'Administrations provisoires', groupe: 'mandat', intitule: 'La mission', avocats: [],
      resume: 'L’administration des biens et de la personne est une mission judiciaire qui vise à protéger les personnes qui ne peuvent plus gérer leurs affaires.',
      situations: ['Administration des biens : gestion du patrimoine, paiement des factures, ventes immobilières', 'Administration de la personne : décisions relatives aux soins médicaux, au lieu de résidence', 'Administration mixte : combinaison des deux selon les besoins', 'Gestion de sociétés en difficulté temporaire'],
    },
    {
      id: 'faillites', nom: 'Faillites', groupe: 'mandat', intitule: 'Les rôles', avocats: [],
      resume: 'Le cabinet intervient dans les faillites, qu’il soit désigné par le tribunal ou qu’il conseille le failli ou les créanciers.',
      situations: ['Curateur de faillite : liquidation des biens, répartition du produit', 'Conseil du failli : protection de ses droits personnels', 'Conseil de créanciers : défense de leurs intérêts', 'Vérification des créances déclarées', 'Contestation d’actes suspects antérieurs à la faillite', 'Clôture de la procédure'],
    },
    {
      id: 'reglement-collectif-de-dettes', nom: 'Règlements collectifs de dettes', groupe: 'mandat', intitule: 'Les étapes', avocats: [],
      resume: 'Le règlement collectif de dettes est une solution légale pour les personnes surendettées qui ne parviennent plus à faire face à leurs obligations financières.',
      situations: ['Analyse de la situation financière complète', 'Négociation avec tous les créanciers', 'Élaboration d’un plan de remboursement réaliste', 'Suivi du respect du plan sur plusieurs années', 'Révision en cas de changement de situation', 'Information et accompagnement du débiteur'],
    },
    {
      id: 'liquidation-de-societes', nom: 'Liquidation de sociétés', groupe: 'mandat', intitule: 'La mission', avocats: [],
      resume: 'La liquidation intervient lorsque les associés décident de mettre fin à leur activité ou que le tribunal l’ordonne. Le Tribunal de l’Entreprise de Liège, division de Namur, désigne régulièrement le cabinet comme liquidateur judiciaire.',
      situations: ['Clôture des contrats en cours', 'Recouvrement des créances clients', 'Paiement des dettes sociales et fiscales', 'Vente des actifs de la société', 'Répartition du boni entre associés', 'Formalités de radiation définitive', 'Relations avec l’administration fiscale'],
    },
  ] as Matiere[],
  honoraires: {
    taux: '150 €',
    methodes: [
      { titre: 'Tarif horaire', texte: '150 € par heure de travail presté.' },
      { titre: 'Pourcentage sur l’enjeu du litige', texte: 'Ce pourcentage est également fonction du résultat obtenu.' },
      { titre: 'Forfait', texte: 'Il est possible de déterminer un forfait.' },
    ],
    choix: 'Le choix est opéré à l’ouverture du dossier, en concertation entre l’avocat et le client.',
    couvrent: 'Les honoraires couvrent les prestations à accomplir et les coûts fixes du cabinet, y compris l’intervention des collaborateurs qui travaillent sous la responsabilité de l’avocat titulaire.',
    reserve: 'L’avocat agit avec diligence, au mieux des intérêts du client, sans toutefois pouvoir garantir le résultat espéré.',
    frais: [
      ['Ouverture du dossier (classement, archivage)', 'forfait de 50 € à 80 € selon l’importance du dossier'],
      ['Dactylographie', '12 € la page'],
      ['Correspondance', '11 € par courrier'],
      ['Forfait téléphone, fax, courriel', '10 % de la dactylographie, minimum 30,00 €'],
      ['Copies', '0,50 € la page'],
      ['Copies en couleur', '1,00 € la page'],
      ['Déplacement', '0,80 € par kilomètre parcouru'],
    ],
    procedure: 'Ces frais sont distincts des frais de procédure (citation, greffe, actes administratifs), qui ne dépendent pas de l’avocat.',
  },
  premier_rdv: 'La première consultation permet de faire connaissance, d’évaluer la situation et de proposer des solutions.',
  mentions: { ordre: 'Ordre des avocats du barreau de Namur\u00a0; Ordre des barreaux francophones et germanophone (AVOCATS.BE)', deontologie_url: 'https://avocats.be/sites/default/files/2026-09/30.04.2026-code-deontologie-version-francaise-en-vigueur-au-30.04.2026-4.pdf' },
};

export const matieres = site.matieres.filter((m) => m.groupe === 'matiere');
export const mandats = site.matieres.filter((m) => m.groupe === 'mandat');

export const dimensions: Record<string, { largeur: number; hauteur: number }> = {
  'photos/portrait-dancot.webp': { largeur: 400, hauteur: 400 },
  'photos/portrait-ledoux.webp': { largeur: 400, hauteur: 400 },
  'photos/portrait-hallin.webp': { largeur: 400, hauteur: 400 },
  'photos/portrait-devaux.webp': { largeur: 400, hauteur: 400 },
  'photos/avocates-muret.webp': { largeur: 1140, hauteur: 642 },
  'photos/dancot-bureau.webp': { largeur: 1140, hauteur: 642 },
  'photos/ledoux-bureau.webp': { largeur: 1140, hauteur: 642 },
};

export const dossier = {
  reference: 'Dossier CITALEX',
  sommaire: [
    { num: '1', titre: 'Qui tient le dossier', ancre: 's1' },
    { num: '2', titre: 'Matières', ancre: 's2' },
    { num: '3', titre: 'Honoraires', ancre: 's3' },
    { num: '4', titre: 'Mandats judiciaires', ancre: 's4' },
    { num: '5', titre: 'Premier rendez-vous', ancre: 's5' },
    { num: '6', titre: 'Préparer votre appel', ancre: 's6' },
    { num: '7', titre: 'Venir au cabinet', ancre: 's7' },
  ],
  note_taux: 'Hors frais de dossier et frais de procédure, détaillés au § 3.',
  secret: 'N’indiquez pas ici d’informations confidentielles : décrivez brièvement l’objet de votre demande, le cabinet vous recontacte.',
};

export const description = 'CITALEX, cabinet d’avocats à Namur : Maîtres Véronique Dancot et Géraldine Ledoux. Matières, honoraires publiés, horaires et rendez-vous.';
export const adresseLigne = () => `${site.cabinet.adresse.rue}, ${site.cabinet.adresse.cp} ${site.cabinet.adresse.commune}`;
export const telHref = () => 'tel:+3281230107';
