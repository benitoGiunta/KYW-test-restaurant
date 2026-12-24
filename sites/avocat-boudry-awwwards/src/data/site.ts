// Toutes les données viennent de data/avocats/avocat-boudry/ (donnees.json, dossier.md, site-actuel/textes/).
export const cabinet = {
  nom: 'Jean Boudry Avocats', // fiche légale, BCE
  forme: 'SRL', // fiche légale, BCE
  url: 'https://kyw-test-restaurant.vercel.app',
  rue: 'Rue Georges Attout 56', cp: '5004', commune: 'Namur', quartier: 'Bouge', // page contact, BCE
  geo: { lat: 50.4701062, lon: 4.8871746 }, // donnees.json (Nominatim)
  tel: '081 46 01 45', telHref: 'tel:+3281460145', // page contact
  gsm: '0474 34 29 40', gsmHref: 'tel:+32474342940', // page contact
  fax: '081 73 12 06', // page contact
  email: 'j.boudry@avocat.be', // fiche légale
  samedi: 'Sur rendez-vous, y compris le samedi', // accueil, page contact
  plan: 'https://www.openstreetmap.org/?mlat=50.4701062&mlon=4.8871746#map=17/50.47011/4.88717',
};

export const avocat = {
  nom: 'Jean Boudry', barreau: 'Namur', // page cabinet
  inscription: 'Inscrit au barreau de Liège depuis 2002 et au barreau de Namur depuis 2008', // page cabinet
  formation: ['D.E.S. en Science et Gestion de l’Environnement', 'Attestation de formation à la procédure de cassation en matière pénale'], // page cabinet
  fonctions: ['Professeur de droit au sein d’une formation en Gestion d’entreprise', 'Médiateur de dettes'], // page cabinet
};

export interface Matiere { id: string; court: string; nom: string; texte: string; situations: { titre: string; texte: string }[]; note?: string }
// Intitulés, textes et situations : pages « matières » du site du cabinet (donnees.json).
export const matieres: Matiere[] = [
  { id: 'immobilier', court: 'Urbanisme et immobilier', nom: 'Urbanisme, construction, immobilier, bail et litige locatif',
    texte: 'En droit immobilier, le cabinet intervient pour les particuliers, les entreprises, les autorités administratives et les institutions, par la négociation, la médiation, l’arbitrage ou la procédure judiciaire.',
    situations: [
      { titre: 'Baux et litiges locatifs', texte: 'Résidence principale, bail étudiant, colocation, bail glissant, bail commercial, bail à ferme, bail de bureau.' },
      { titre: 'Loyers et garanties', texte: 'Recouvrement des loyers et des charges, cautions, libération de la garantie locative, indexation, expulsion.' },
      { titre: 'Bail commercial', texte: 'Renouvellement du bail, cession du fonds de commerce.' },
      { titre: 'Achat et vente d’un bien', texte: 'Offre d’achat, compromis, acte authentique, vice caché, servitude, bornage, conflit avec l’agence immobilière, responsabilité du notaire.' },
      { titre: 'Construction', texte: 'Retard, inexécution, malfaçon ou non-conformité du chantier, réception provisoire, garantie décennale.' },
      { titre: 'Voisinage', texte: 'Servitudes, mitoyenneté, bornage, clôture, troubles de voisinage.' },
      { titre: 'Urbanisme', texte: 'Permis d’urbanisme, permis d’environnement, permis unique, recours devant le Gouvernement wallon, suspension et annulation devant le Conseil d’État.' },
      { titre: 'Infraction d’urbanisme', texte: 'Régularisation, amende transactionnelle, mesure de réparation, Tribunal correctionnel.' },
      { titre: 'Copropriété et taxes', texte: 'Copropriété et certaines taxes communales, dont les immeubles inoccupés.' },
    ] },
  { id: 'roulage', court: 'Roulage', nom: 'Roulage et circulation routière',
    texte: 'Le cabinet défend les intérêts de ses clients dans les situations de roulage et de circulation routière.',
    situations: [
      { titre: 'Citation', texte: 'Devant le Tribunal de police ou le Tribunal correctionnel.' },
      { titre: 'Infractions', texte: 'Non-respect des signaux, excès de vitesse, défaut d’assurance ou d’immatriculation, ceinture, téléphone au volant, priorités, imprégnation alcoolique et ivresse.' },
      { titre: 'Accident', texte: 'Indemnisation du dommage matériel ou moral et de l’incapacité de la victime.' },
      { titre: 'Responsabilité', texte: 'Responsabilité civile ou pénale du conducteur responsable d’un accident.' },
    ] },
  { id: 'famille', court: 'Famille', nom: 'Droit familial, divorce et hébergement des enfants',
    texte: 'Le cabinet assiste ses clients devant le Tribunal de la famille.',
    situations: [
      { titre: 'Séparation', texte: 'Divorce, mesures provisoires et urgentes, pension alimentaire après divorce, liquidation du régime matrimonial.' },
      { titre: 'Cohabitation légale', texte: 'Par exemple le sort du bail commun.' },
      { titre: 'Enfants', texte: 'Filiation, autorité parentale, hébergement principal, accessoire, alterné ou égalitaire, parts contributives, frais extraordinaires, allocations familiales, choix de l’école, droit aux relations personnelles.' },
      { titre: 'Successions', texte: 'Donations et avantages consentis du vivant.' },
      { titre: 'Familles recomposées', texte: 'Place du beau-parent, articulation des autorités parentales, obligations alimentaires croisées, patrimoine et succession.' },
    ] },
  { id: 'etrangers', court: 'Administratif et étrangers', nom: 'Droit administratif et droit des étrangers',
    texte: 'Me Jean Boudry accompagne chaque étape des démarches : demande initiale, renouvellement ou recours contre une décision administrative.',
    situations: [
      { titre: 'Séjour', texte: 'Études, raisons professionnelles (permis de travail, carte bleue européenne, travailleurs indépendants), humanitaire (9bis), médical (9ter), prolongation ou renouvellement.' },
      { titre: 'Famille', texte: 'Regroupement familial.' },
      { titre: 'Protection internationale', texte: 'Statut de réfugié ou protection subsidiaire auprès du CGRA (Commissariat général aux réfugiés et aux apatrides), recours devant le Conseil du Contentieux des Étrangers.' },
      { titre: 'Décisions à contester', texte: 'Refus de séjour, retrait de titre, ordre de quitter le territoire, interdiction d’entrée : recours devant le Conseil du Contentieux des Étrangers et le Conseil d’État.' },
      { titre: 'Nationalité', texte: 'Déclaration de nationalité belge et représentation devant le tribunal en cas de refus.' },
      { titre: 'Personnes LGBTQIA+', texte: 'Protection internationale, regroupement familial, état civil.' },
    ],
    note: 'En droit des étrangers, le cabinet traite des dossiers de clients établis dans toute la Belgique.' },
];

export const juridictions = [ // page d'accueil
  { ressort: 'Namur', lieux: 'Tribunal de première instance, divisions Namur et Dinant' },
  { ressort: 'Liège', lieux: 'Tribunal de première instance, divisions Liège, Huy et Verviers' },
  { ressort: 'Entreprises', lieux: 'Tribunal de l’entreprise de Liège, divisions Namur, Dinant, Huy, Marche-en-Famenne et Liège' },
  { ressort: 'Brabant wallon', lieux: 'Tribunal de première instance, Nivelles' },
  { ressort: 'Hainaut', lieux: 'Tribunal de première instance, Charleroi, Mons et Tournai' },
];

export const honoraires = { // conditions générales art. 1 à 8, fiche légale § 9
  premier: '150 € TVAC',
  taux: 'de 150 € à 250 € de l’heure, hors TVA',
  prestations: ['Consultation au cabinet, en entreprise ou chez des tiers', 'Entretiens téléphoniques', 'Étude du dossier, préparation, réunions', 'Recherches en doctrine et jurisprudence, consultations juridiques', 'Détermination de la stratégie', 'Examen et rédaction de courriers et de contrats', 'Actes de procédure : requêtes, citations, conclusions', 'Conseils écrits ou oraux', 'Entretiens et négociations avec les parties', 'Descente sur les lieux, expertises, assemblées de sociétés', 'Représentation et plaidoiries devant les juridictions'],
  reperes: [ // ordres de grandeur des honoraires de base, affaires non évaluables en argent
    ['Droit de la famille : mesures urgentes et provisoires, contribution alimentaire, droits vis-à-vis des enfants', '1.250 €'],
    ['Divorce simple', '1.250 €'], ['Liquidation partage', '2.500 €'], ['Recherche de maternité ou de paternité', '1.250 €'], ['Juge des saisies', '1.250 €'],
    ['Roulage, infractions simples', '500 €'], ['Roulage, infractions graves', '1.250 €'], ['Tribunal correctionnel', '2.000 €'],
    ['Cour d’assises, Conseil d’État, Cour constitutionnelle, Conseil du Contentieux des Étrangers', 'sur devis'],
  ],
  bareme: [ // art. 2 : taux par tranche, et totaux cumulés tels que publiés (voir REVISION-1.md)
    ['Jusqu’à 3.000 €', '300 €', '20 %'], ['Total cumulé à 3.000 €', '300 €', '600 €'],
    ['De 3.000 à 30.000 €', '5 %', '15 %'], ['Total cumulé à 30.000 €', '1.650 €', '4.050 €'],
    ['De 30.000 à 300.000 €', '3,75 %', '12 %'], ['Total cumulé à 300.000 €', '11.775 €', '36.450 €'],
    ['Au-delà de 300.000 €', '1,5 %', '3 %'],
  ],
  frais: [['Ouverture du dossier', '50 €'], ['Lettre : dactylographie et envoi', '10 €'], ['Dactylographie (citation, conclusions, etc.), la page', '10 €'], ['Déplacement, le kilomètre', '0,50 €'], ['Copie ou fax reçu, la page', '0,50 €'], ['Envoi recommandé', '5 €'], ['Téléphone vers un poste fixe, la minute', '0,50 €'], ['Téléphone vers un GSM, la minute', '1 €'], ['Opération financière', '2 €'], ['Prise d’une photo numérique', '1 €'], ['Impression d’une photo numérique', '2 €'], ['Hôtel, train, avion, communications internationales', 'suivant factures'], ['Archivage du dossier', 'non facturé']],
};

export const mentions = { // fiche légale, BCE, page contact, CG art. 9 et 11
  bceSociete: '0795.309.235', bcePersonne: '0821.017.007', tva: 'BE 0795.309.235',
  ordre: 'Ordre des avocats du barreau de Namur',
  assurance: 'Ethias, rue des Croisiers 24, 4000 Liège (police collective souscrite par l’Ordre). Couverture mondiale, sauf États-Unis et Canada.',
};
