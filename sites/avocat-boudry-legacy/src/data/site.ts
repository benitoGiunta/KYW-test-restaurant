// Données du cabinet : data/avocats/avocat-boudry/{donnees.json,dossier.md,site-actuel/textes}. Rien d’inventé.
export const cabinet = {
  nom: 'Jean BOUDRY Avocats',
  forme: 'SRL',
  rue: 'Rue Georges Attout 56',
  ville: '5004 Namur (Bouge)',
  tel: { label: '081 46 01 45', href: 'tel:+3281460145' },
  gsm: { label: '0474 34 29 40', href: 'tel:+32474342940' },
  fax: '081 73 12 06',
  email: 'j.boudry@avocat.be',
  bce: '0795.309.235',
  bcePersonne: '0821.017.007',
  tva: 'BE 0795.309.235',
  carte: 'https://www.openstreetmap.org/?mlat=50.4701062&mlon=4.8871746#map=17/50.4701062/4.8871746',
};

export const nav = [
  { href: '', label: 'Accueil' },
  { href: 'cabinet-d-avocats-a-namur/', label: 'Le cabinet' },
  { href: 'domaines-de-predilection/', label: 'Matières' },
  { href: 'conditions-generales-et-tarifs/', label: 'Conditions et tarifs' },
  { href: 'contactez-nous/', label: 'Contact' },
];

export type Bloc = { titre: string; texte?: string; liste?: string[] };
export type Matiere = { slug: string; nom: string; court: string; intro: string; blocs: Bloc[]; note?: string };

export const matieres: Matiere[] = [
  {
    slug: 'urbanisme-construction-immobilier',
    nom: 'Urbanisme, construction, immobilier, bail',
    court: 'Permis, recours, chantier, vente, bail et litiges locatifs.',
    intro: 'En droit immobilier, nous intervenons pour les particuliers, les entreprises, les autorités administratives et les institutions.',
    blocs: [
      { titre: 'Baux et litiges locatifs', texte: 'De la conclusion du bail à son échéance ou à son renouvellement.', liste: ['Bail de résidence principale, bail étudiant, bail de colocation, bail glissant', 'Bail commercial, bail à ferme, bail de bureau', 'Recouvrement de loyers et de charges, cautions, libération de la garantie locative', 'Indexation du loyer, expulsion', 'Renouvellement du bail commercial, cession du fonds de commerce'] },
      { titre: 'Achat et vente immobilière', liste: ['Offre d’achat, compromis de vente, acte authentique', 'Vice caché, servitude, bornage', 'Conflit avec l’agence immobilière, responsabilité du notaire'] },
      { titre: 'Construction et voisinage', texte: 'Pour les maîtres de l’ouvrage, architectes, entrepreneurs et sous-traitants.', liste: ['Retard, inexécution, malfaçon ou non-conformité du chantier', 'Réception provisoire, garantie décennale', 'Servitudes, mitoyenneté, clôture, troubles de voisinage'] },
      { titre: 'Urbanisme', liste: ['Permis d’urbanisme, permis d’environnement, permis unique', 'Recours devant le Gouvernement wallon ; suspension et annulation devant le Conseil d’État', 'Infraction d’urbanisme : régularisation, amende transactionnelle, mesure de réparation, Tribunal correctionnel'] },
      { titre: 'Copropriété et taxes', liste: ['Règlement, assemblée, parties communes, quotes-parts, syndic', 'Certaines taxes communales (immeubles inoccupés)'] },
    ],
    note: 'Selon le litige : négociation, médiation, arbitrage ou procédure judiciaire.',
  },
  {
    slug: 'roulage-circulation-routiere',
    nom: 'Roulage et circulation routière',
    court: 'Tribunal de police, infractions, accidents et indemnisation.',
    intro: 'Le cabinet défend vos intérêts dans les situations de roulage et de circulation routière.',
    blocs: [
      { titre: 'Code de la route', texte: 'Nous vous assistons ou vous représentons devant le Tribunal de police ou le Tribunal correctionnel.', liste: ['Non-respect des signaux, excès de vitesse, priorités', 'Défaut d’assurance, défaut d’immatriculation', 'Ceinture, téléphone au volant', 'Imprégnation alcoolique et ivresse'] },
      { titre: 'Accident de roulage : la victime', texte: 'Demande d’indemnisation du dommage matériel ou moral et de l’incapacité.' },
      { titre: 'Accident de roulage : le conducteur responsable', texte: 'La responsabilité peut être civile (réparer le dommage causé) ou pénale (une infraction a été commise).' },
    ],
  },
  {
    slug: 'familial-divorce-garde-d-enfants',
    nom: 'Droit de la famille, divorce, hébergement des enfants',
    court: 'Divorce, cohabitation légale, enfants, pension, succession.',
    intro: 'Nous assistons nos clients devant le Tribunal de la famille.',
    blocs: [
      { titre: 'Séparation et divorce', liste: ['Divorce', 'Mesures provisoires et urgentes', 'Pension alimentaire après divorce', 'Liquidation du régime matrimonial'] },
      { titre: 'Cohabitation légale', texte: 'Tout litige relatif à la cohabitation légale, par exemple le sort du bail commun.' },
      { titre: 'Les enfants', liste: ['Filiation, autorité parentale', 'Hébergement principal, accessoire, alterné ou égalitaire', 'Parts contributives, frais extraordinaires, allocations familiales', 'Choix de l’école, droit aux relations personnelles'] },
      { titre: 'Successions et familles recomposées', liste: ['Donations et avantages consentis du vivant', 'Place du beau-parent, enfants d’unions différentes'] },
    ],
  },
  {
    slug: 'droit-etranger',
    nom: 'Droit administratif et droit des étrangers',
    court: 'Séjour, regroupement familial, asile, recours, nationalité.',
    intro: 'Maître Jean Boudry vous accompagne dans vos démarches : demande initiale, renouvellement ou recours contre une décision administrative.',
    blocs: [
      { titre: 'Séjour et titre de séjour', liste: ['Études', 'Raisons professionnelles : permis de travail, carte bleue européenne, travailleurs indépendants', 'Séjour humanitaire (9bis) ou médical (9ter)', 'Prolongation ou renouvellement', 'Regroupement familial'] },
      { titre: 'Protection internationale', liste: ['Statut de réfugié ou protection subsidiaire auprès du CGRA (Commissariat général aux réfugiés et aux apatrides)', 'Recours devant le Conseil du Contentieux des Étrangers'] },
      { titre: 'Recours et contentieux', texte: 'Refus de séjour, retrait d’un titre, ordre de quitter le territoire, interdiction d’entrée : recours devant le Conseil du Contentieux des Étrangers et, le cas échéant, devant le Conseil d’État.' },
      { titre: 'Nationalité belge', texte: 'Déclaration de nationalité et représentation devant le tribunal en cas de refus.' },
      { titre: 'Dossiers LGBTQIA+', texte: 'Protection internationale, regroupement familial, état civil.' },
    ],
    note: 'En droit des étrangers, le cabinet traite des dossiers de clients établis dans toute la Belgique.',
  },
];

export const juridictions = [
  { lieu: 'Namur et Dinant', detail: 'Tribunal de première instance de Namur, divisions Namur et Dinant' },
  { lieu: 'Liège, Huy, Verviers', detail: 'Tribunal de première instance de Liège' },
  { lieu: 'Entreprises', detail: 'Tribunal de l’entreprise de Liège, divisions Namur, Dinant, Huy, Marche-en-Famenne et Liège' },
  { lieu: 'Brabant wallon et Hainaut', detail: 'Tribunal de première instance de Nivelles, Charleroi, Mons et Tournai' },
];

export const honorairesBase = [
  ['Droit de la famille : mesures urgentes et provisoires, contribution alimentaire et droits vis-à-vis des enfants', '1.250,00 €'],
  ['Procédure en divorce simple', '1.250,00 €'],
  ['Liquidation-partage', '2.500,00 €'],
  ['Recherche de la maternité ou de la paternité', '1.250,00 €'],
  ['Juge des saisies', '1.250,00 €'],
  ['Roulage : infractions simples', '500,00 €'],
  ['Roulage : infractions graves', '1.250,00 €'],
  ['Tribunal correctionnel', '2.000,00 €'],
  ['Cour d’assises, Conseil d’État, Cour constitutionnelle, Conseil du Contentieux des Étrangers', 'Sur devis'],
];

export const frais = [
  ['Ouverture du dossier', '50 €'],
  ['Lettre', '10 €'],
  ['Page dactylographiée', '10 €'],
  ['Déplacement, par kilomètre', '0,50 €'],
  ['Copie ou fax reçu, par page', '0,50 €'],
  ['Recommandé', '5 €'],
  ['Téléphone, par minute (fixe)', '0,50 €'],
  ['Téléphone, par minute (GSM)', '1 €'],
  ['Opération financière', '2 €'],
  ['Photo : prise, impression', '1 €, 2 €'],
  ['Frais fixes (loyer, assurances, matériel)', '5\u00a0% de l’ensemble des frais'],
  ['Hôtel, train, avion, communications internationales', 'Sur factures'],
  ['Archivage', 'Non facturé'],
];

// Barème de l’article 2 des conditions générales : taux par tranche et totaux cumulés publiés.
export const bareme = [
  ['Jusqu’à 3.000,00\u00a0€', '300,00\u00a0€', '20\u00a0%'],
  ['Total cumulé à 3.000,00\u00a0€', '300,00\u00a0€', '600,00\u00a0€'],
  ['De 3.000,00 à 30.000,00\u00a0€', '5\u00a0%', '15\u00a0%'],
  ['Total cumulé à 30.000,00\u00a0€', '1.650,00\u00a0€', '4.050,00\u00a0€'],
  ['De 30.000 à 300.000,00\u00a0€', '3,75\u00a0%', '12\u00a0%'],
  ['Total cumulé à 300.000,00\u00a0€', '11.775,00\u00a0€', '36.450,00\u00a0€'],
  ['Au-delà de 300.000,00\u00a0€', '1,5\u00a0%', '3\u00a0%'],
];
