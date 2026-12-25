// Données : data/avocats/stubla/donnees.json (et site-actuel/textes/). Aucune valeur inventée.
export const cabinet = {
  nom: 'STUBLA', // donnees.nom
  nomPublic: 'Cabinet d’avocats STUBLA', // donnees.nom_public
  rue: 'Avenue Reine Astrid 61, boîte\u00a01A', // donnees.adresses
  ville: '5000 Namur',
  telAff: '081\u00a085\u00a062\u00a032', // donnees.telephones
  telHref: 'tel:+3281856232',
  email: 'fs@stubla.law', // contact principal (donnees.emails_note)
  // lien externe, sans iframe ; geo de la carte de la page contact
  plan: 'https://www.openstreetmap.org/?mlat=50.462867&mlon=4.850472#map=18/50.462867/4.850472',
  // donnees.presentation
  presentation: 'Notre cabinet sis à Namur est composé uniquement d’avocats fiscalistes.',
  mission: 'Notre mission\u00a0: offrir des solutions juridiques personnalisées dans les domaines du droit fiscal et du droit patrimonial, pour les entreprises, actionnaires, dirigeants d’entreprise, investisseurs, héritiers et légataires.',
  chequesEntreprises: 'https://www.cheques-entreprises.be/profils/avocats-stubla/', // donnees.reseaux
};

export const avocats = [
  {
    id: 'fatmir-stubla', nom: 'Fatmir Stubla', court: 'Me Stubla', titre: 'Avocat fiscaliste, fondateur', // /equipe/
    barreau: 'Barreau de Namur-Dinant', email: 'fs@stubla.law', langues: 'Français', // annuaire
    // /equipe/ (bio)
    textes: [
      'Il intervient tant dans le conseil que dans le contentieux en toutes matières fiscales.',
      'Il intervient également en matière de restructuration et transmission d’entreprises.',
    ],
    matieres: ['Conseil et contentieux en toutes matières fiscales', 'Restructuration et transmission d’entreprises', 'Responsabilité civile professionnelle en matière fiscale'],
    preferentielles: ['Droit fiscal', 'Droit patrimonial de la famille', 'Sociétés et personnes morales', 'Impôts directs', 'Impôts indirects'], // annuaire : « matières préférentielles »
    // /equipe/, mots exacts du cabinet (donnees.a_verifier)
    agrement: 'Reconnu comme expert agréé en matière de création et transmission d’entreprises par la Région wallonne et Wallonie Entreprendre.',
    formation: [
      'Executive master en gestion fiscale, Solvay Brussels School of Economics and Management, grande distinction (2015)',
      'Master en droit, Université Catholique de Louvain-la-Neuve, distinction (2012)',
    ],
    linkedin: 'https://www.linkedin.com/in/fatmir-stubla-58135aa8/',
    aideJuridique: false,
  },
  {
    id: 'florence-urbain', nom: 'Florence Urbain', court: 'Me Urbain', titre: 'Avocate fiscaliste', // /equipe/
    barreau: 'Barreau de Namur-Dinant', email: 'fu@stubla.law', langues: 'Français',
    textes: [
      'Elle intervient aux côtés de Maître Stubla tant dans le conseil que dans le contentieux en matières fiscales, en impôts directs et indirects.',
      'Elle a également développé une expérience en matière de restructuration, de transmission et de création d’entreprises.',
      'Elle accompagne par ailleurs les clients du cabinet en matières civiles et commerciales.',
    ],
    matieres: ['Conseil et contentieux en matières fiscales (impôts directs et indirects)', 'Restructuration, transmission et création d’entreprises', 'Matières civiles et commerciales'],
    preferentielles: [],
    agrement: null,
    formation: [
      'Executive master en gestion fiscale, Solvay Brussels School of Economics and Management, grande distinction, major de promotion (2024)',
      'Master en droit, Université Libre de Bruxelles, grande distinction (2022)',
    ],
    linkedin: 'https://www.linkedin.com/in/florence-urbain-1516b7195/',
    aideJuridique: true, // annuaire AVOCATS.BE
  },
];

// /expertises…/ ; « avocats » : mots de la fiche de chaque personne (donnees.matieres[].avocats_partiels)
export const matieres = [
  {
    id: 'fiscalite-immobiliere', groupe: 'fiscal', nom: 'Fiscalité immobilière',
    texte: 'Nous vous assistons sur toute question en fiscalité immobilière.',
    situations: ['Transaction immobilière', 'Structuration de projets immobiliers', 'Restructuration de sociétés immobilières', 'Litiges relatifs à la fiscalité immobilière'],
    avocats: [] as [string, string][],
  },
  {
    id: 'planification-patrimoniale', groupe: 'fiscal', nom: 'Planification patrimoniale et successorale',
    texte: 'Notre cabinet vous accompagne dans le cadre de toute planification patrimoniale et successorale, pour la protection, la structuration et la transmission de votre patrimoine tant privé que professionnel.',
    situations: ['Protection du patrimoine', 'Structuration du patrimoine', 'Transmission du patrimoine privé et professionnel'],
    avocats: [] as [string, string][],
  },
  {
    id: 'tva', groupe: 'fiscal', nom: 'TVA',
    texte: 'La TVA au service de vos activités, projets et opérations (notamment immobilières), tant en consultation qu’au cours de litiges avec l’autorité fiscale.',
    situations: ['Consultation', 'Litiges avec l’autorité fiscale'],
    avocats: [] as [string, string][],
  },
  {
    id: 'controles-contentieux', groupe: 'fiscal', nom: 'Contrôles et contentieux fiscaux',
    texte: 'Durant toute la durée de la procédure administrative et, à défaut d’accord, judiciaire, nous vous conseillons, assistons, négocions et défendons durant tout litige ou contrôle vous opposant à l’autorité fiscale.',
    situations: ['Contrôle fiscal', 'Procédure administrative', 'Procédure judiciaire'],
    avocats: [['fatmir-stubla', 'Contentieux en toutes matières fiscales'], ['florence-urbain', 'Contentieux en matières fiscales']] as [string, string][],
  },
  {
    id: 'fiscalite-internationale', groupe: 'fiscal', nom: 'Fiscalité internationale et double imposition',
    texte: 'Nous vous accompagnons dans les questions de fiscalité internationale, notamment l’interprétation des conventions fiscales et leur application incorrecte par les autorités fiscales belges ou étrangères.',
    situations: ['Interprétation des conventions fiscales', 'Procédure amiable', 'Procédure juridictionnelle pour éliminer une double imposition subie illégalement'],
    avocats: [] as [string, string][],
  },
  {
    id: 'regularisation', groupe: 'fiscal', nom: 'Régularisation fiscale et rapatriement de fonds de l’étranger',
    texte: 'Régularisation fiscale de capitaux (mobiliers, immobiliers) étrangers\u00a0: audit de la demande et instruction du dossier, réponses aux services compliance des établissements bancaires, à l’autorité fiscale, voire à l’autorité judiciaire.',
    situations: ['Régularisation de capitaux étrangers', 'Rapatriement licite de capitaux', 'Régularisation de fonds déjà rapatriés', 'Services compliance des banques'],
    avocats: [] as [string, string][],
  },
  {
    id: 'rc-fiscale', groupe: 'fiscal', nom: 'Responsabilité civile professionnelle en matière fiscale', // /equipe/, fiche de Fatmir Stubla seulement
    texte: '',
    situations: [],
    avocats: [['fatmir-stubla', 'Responsabilité civile professionnelle en matière fiscale']] as [string, string][],
  },
  {
    id: 'restructuration', groupe: 'entreprises', nom: 'Restructuration d’entreprises',
    texte: 'Nous vous assistons dans la restructuration de votre entreprise, notamment par l’audit juridique et fiscal de l’opération projetée et, au besoin, par l’établissement, la négociation et l’obtention d’une décision anticipée (ruling) auprès du Service des Décisions Anticipées.',
    situations: ['Fusion', 'Scission', 'Scission partielle', 'Apport de branche d’activité', 'Décision anticipée (ruling)'],
    avocats: [['fatmir-stubla', 'Restructuration et transmission d’entreprises'], ['florence-urbain', 'Restructuration, transmission et création d’entreprises']] as [string, string][],
  },
  {
    id: 'transmission', groupe: 'entreprises', nom: 'Transmission d’entreprises',
    texte: 'Un accompagnement personnalisé pour toute cession, reprise et transmission d’entreprises, pour les entreprises, les actionnaires et les dirigeants.',
    situations: ['Cession', 'Reprise', 'Transmission', 'Chèques-entreprises pour un projet d’acquisition ou de cession'],
    avocats: [['fatmir-stubla', 'Restructuration et transmission d’entreprises'], ['florence-urbain', 'Restructuration, transmission et création d’entreprises']] as [string, string][],
  },
  {
    id: 'civil-commercial', groupe: 'civil', nom: 'Matières civiles et commerciales', // fiche de Florence Urbain seulement
    texte: 'Maître Urbain accompagne les clients du cabinet en matières civiles et commerciales.',
    situations: [],
    avocats: [['florence-urbain', 'Matières civiles et commerciales']] as [string, string][],
  },
];

export const groupes = [
  { id: 'fiscal', nom: 'Droit fiscal et droit patrimonial' },
  { id: 'entreprises', nom: 'Restructuration et transmission d’entreprises' },
  { id: 'civil', nom: 'Matières civiles et commerciales' },
];

// /actualites/ (titres et dates)
export const conferences: [string, string][] = [
  ['2025-11-21', 'Regards croisés de l’avocat fiscaliste et du réviseur d’entreprises sur des questions d’actualité en transmission d’entreprises'],
  ['2025-07-14', 'Intervention de Maître Stubla au JT de 13 h sur des questions d’actualité en droit fiscal'],
  ['2025-04-07', 'Wallonie Entreprendre\u00a0: speedcoaching en transmission d’entreprises'],
  ['2024-11-22', 'Webinaire (Wallonie Entreprendre)\u00a0: opportunités et risques fiscaux en matière de transmission d’entreprises'],
  ['2022-11-08', 'Conférencier invité, Université de Liège, HEC Liège'],
  ['2022-09-28', 'Webinaire (Larcier)\u00a0: opportunités et risques fiscaux en matière de transmission d’entreprises'],
  ['2022-06-14', 'Webinaire (Larcier)\u00a0: les dangers fiscaux de la location via Airbnb ou des plateformes similaires'],
  ['2022-02-14', 'Séminaire sur les risques fiscaux en matière d’investissement immobilier privé, à destination des comptables, experts-comptables et conseillers fiscaux'],
  ['2021-11-18', 'Semaine de la transmission d’entreprise en Wallonie\u00a0: sécuriser juridiquement et fiscalement la transmission de votre entreprise familiale'],
  ['2021-09-21', 'Formation (Larcier)\u00a0: les risques fiscaux en matière d’investissement immobilier privé, le point sur la gestion normale d’un patrimoine privé'],
  ['2020-04-22', 'Séminaire (Université de Liège, HEC Liège)\u00a0: le point sur la gestion normale d’un patrimoine privé'],
  ['2020-03-24', 'Webinaire\u00a0: mesures et adaptations des entreprises face à la pandémie du coronavirus'],
  ['2019-09-24', 'Séminaire sur la réforme du droit des sociétés et des associations'],
  ['2018-03-28', 'Séminaire (Université de Liège, HEC Liège)\u00a0: la fiscalité des produits de placement appliquée à la construction d’un portefeuille'],
  ['2015-10-22', 'Conférence sur la réserve de liquidation, constitution et distribution'],
];

export const dateFr = (iso: string) =>
  new Intl.DateTimeFormat('fr-BE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(iso));
