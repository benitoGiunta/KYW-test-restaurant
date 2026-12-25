// Contenu : data/avocats/stubla/donnees.json (site stubla.law, annuaire AVOCATS.BE, BCE). Rien d'illustratif :
// un fait sans source n'a pas de champ. Les libellés de matières par personne sont ceux de sa fiche.

export const cabinet = {
  nom: 'Cabinet d’avocats STUBLA',
  nom_court: 'STUBLA',
  forme: 'SRL STUBLA',
  barreau: 'Barreau de Namur-Dinant',
  adresse: { rue: 'Avenue Reine Astrid 61, boîte 1A', cp: '5000', commune: 'Namur', geo: [50.462867, 4.850472] as [number, number] },
  telephone: '+32 81 85 62 32',
  email: 'fs@stubla.law',
  cheques: 'https://www.cheques-entreprises.be/profils/avocats-stubla/',
  presentation: 'Notre cabinet sis à Namur est composé uniquement d’avocats fiscalistes.',
  mission: 'Pour les entreprises, actionnaires, dirigeants d’entreprise, investisseurs, héritiers et légataires.',
  confidentialite: 'Nous traiterons votre demande avec diligence et confidentialité.',
};

export interface Avocat {
  id: string; prenomNom: string; titre: string; photo: string; email: string; linkedin: string; langues: string[];
  presentation: string[]; matieres: string[]; preferentielles: string[]; formation: string[]; agrement: string | null;
  aideJuridique: boolean; bce: string;
}

export const avocats: Avocat[] = [
  {
    id: 'fatmir-stubla',
    prenomNom: 'Fatmir Stubla',
    titre: 'Avocat fiscaliste, fondateur',
    photo: 'photos/fatmir-stubla.webp',
    email: 'fs@stubla.law',
    linkedin: 'https://www.linkedin.com/in/fatmir-stubla-58135aa8/',
    langues: ['Français'],
    presentation: ['Il intervient tant dans le conseil que dans le contentieux en toutes matières fiscales. Il intervient également en matière de restructuration et transmission d’entreprises.'],
    matieres: ['Conseil et contentieux en toutes matières fiscales', 'Restructuration et transmission d’entreprises', 'Responsabilité civile professionnelle en matière fiscale'],
    preferentielles: ['Droit fiscal', 'Droit patrimonial de la famille', 'Sociétés et personnes morales', 'Impôts directs', 'Impôts indirects'],
    formation: ['Executive master en gestion fiscale, Solvay Brussels School of Economics and Management, grande distinction (2015)', 'Master en droit, Université Catholique de Louvain-la-Neuve, distinction (2012)'],
    agrement: 'Reconnu comme expert agréé en matière de création et transmission d’entreprises par la Région wallonne et Wallonie Entreprendre.',
    aideJuridique: false,
    bce: '0790.777.652',
  },
  {
    id: 'florence-urbain',
    prenomNom: 'Florence Urbain',
    titre: 'Avocate fiscaliste',
    photo: 'photos/florence-urbain.webp',
    email: 'fu@stubla.law',
    linkedin: 'https://www.linkedin.com/in/florence-urbain-1516b7195/',
    langues: ['Français'],
    presentation: [
      'Elle intervient aux côtés de Maître Stubla tant dans le conseil que dans le contentieux en matières fiscales, en impôts directs et indirects.',
      'Elle a également développé une expérience en matière de restructuration, de transmission et de création d’entreprises. Elle accompagne par ailleurs les clients du cabinet en matières civiles et commerciales.',
    ],
    matieres: ['Conseil et contentieux en matières fiscales (impôts directs et indirects)', 'Restructuration, transmission et création d’entreprises', 'Matières civiles et commerciales'],
    preferentielles: [],
    formation: ['Executive master en gestion fiscale, Solvay Brussels School of Economics and Management, grande distinction (2024)', 'Master en droit, Université Libre de Bruxelles, grande distinction (2022)'],
    agrement: null,
    aideJuridique: true,
    bce: '0791.407.756',
  },
];

export interface Matiere {
  id: string; nom: string; resume: string; situations: string[]; note?: string;
  /** Avocats que la source nomme pour cette matière, avec les mots de leur fiche. */
  avocats: { id: string; mots: string }[];
}

export const matieres: Matiere[] = [
  { id: 'planification-patrimoniale', nom: 'Planification patrimoniale et successorale', avocats: [],
    resume: 'Toute planification patrimoniale et successorale, pour la protection, la structuration et la transmission de votre patrimoine tant privé que professionnel.',
    situations: ['Protection du patrimoine', 'Structuration du patrimoine', 'Transmission du patrimoine privé et professionnel'] },
  { id: 'fiscalite-immobiliere', nom: 'Fiscalité immobilière', avocats: [],
    resume: 'Nous vous assistons sur toute question en fiscalité immobilière.',
    situations: ['Transaction immobilière', 'Structuration de projets immobiliers', 'Restructuration de sociétés immobilières', 'Litiges relatifs à la fiscalité immobilière'] },
  { id: 'tva', nom: 'TVA', avocats: [],
    resume: 'Notre cabinet intervient en matière de TVA pour vos activités, projets et opérations (notamment immobilières), tant en consultation qu’au cours de litiges avec l’autorité fiscale.',
    situations: ['Consultation', 'Litiges avec l’autorité fiscale'] },
  { id: 'controles-contentieux', nom: 'Contrôles et contentieux fiscaux',
    avocats: [{ id: 'fatmir-stubla', mots: 'contentieux en toutes matières fiscales' }, { id: 'florence-urbain', mots: 'contentieux en matières fiscales' }],
    resume: 'Pendant toute la procédure administrative et, à défaut d’accord, judiciaire, nous vous conseillons, vous assistons et vous défendons, et nous négocions, lors de tout litige ou contrôle vous opposant à l’autorité fiscale.',
    situations: ['Contrôle fiscal', 'Procédure administrative', 'Procédure judiciaire'] },
  { id: 'fiscalite-internationale', nom: 'Fiscalité internationale, double imposition', avocats: [],
    resume: 'Nous vous accompagnons dans les questions de fiscalité internationale, notamment l’interprétation des conventions fiscales et leur application incorrecte par les autorités fiscales belges ou étrangères.',
    situations: ['Interprétation des conventions fiscales', 'Procédure amiable', 'Procédure juridictionnelle pour éliminer une double imposition subie illégalement'] },
  { id: 'regularisation-fiscale', nom: 'Régularisation fiscale et rapatriement de fonds de l’étranger', avocats: [],
    resume: 'Régularisation fiscale de capitaux (mobiliers, immobiliers) étrangers : audit de la demande et instruction du dossier, réponses aux services compliance des établissements bancaires, à l’autorité fiscale, voire à l’autorité judiciaire.',
    situations: ['Régularisation de capitaux étrangers', 'Rapatriement licite de capitaux', 'Régularisation de fonds déjà rapatriés', 'Services compliance des banques'] },
  { id: 'restructuration', nom: 'Restructuration d’entreprises',
    avocats: [{ id: 'fatmir-stubla', mots: 'restructuration et transmission d’entreprises' }, { id: 'florence-urbain', mots: 'restructuration, transmission et création d’entreprises' }],
    resume: 'Nous vous assistons dans la restructuration de votre entreprise, notamment par l’audit juridique et fiscal de l’opération projetée et, au besoin, par l’établissement, la négociation et l’obtention d’une décision anticipée (ruling) auprès du Service des Décisions Anticipées.',
    situations: ['Fusion', 'Scission', 'Scission partielle', 'Apport de branche d’activité', 'Décision anticipée (ruling)'] },
  { id: 'transmission', nom: 'Transmission d’entreprises',
    avocats: [{ id: 'fatmir-stubla', mots: 'restructuration et transmission d’entreprises' }, { id: 'florence-urbain', mots: 'restructuration, transmission et création d’entreprises' }],
    resume: 'Cession, reprise et transmission d’entreprises, pour les entreprises, les actionnaires et les dirigeants.',
    situations: ['Cession', 'Reprise', 'Transmission'],
    note: 'Vous pouvez bénéficier de chèques-entreprises pour l’assistance apportée par Maître Stubla dans le cadre d’un projet de création, d’acquisition ou de cession d’entreprise(s).' },
  { id: 'civil-commercial', nom: 'Matières civiles et commerciales',
    avocats: [{ id: 'florence-urbain', mots: 'matières civiles et commerciales' }],
    resume: 'Maître Urbain accompagne les clients du cabinet en matières civiles et commerciales.',
    situations: [] },
];

export interface Conference { titre: string; date: string; url?: string }
export const conferences: Conference[] = [
  { date: '2025-11-21', titre: 'Regards croisés de l’avocat fiscaliste et du réviseur d’entreprises sur des questions d’actualité en transmission d’entreprises' },
  { date: '2025-07-14', titre: 'Intervention de Maître Stubla au JT de 13h00 sur des questions d’actualités en droit fiscal', url: 'https://www.rtl.be/page-videos/rtl-info-13h/integrale/rtl-info-13h-du-14-juillet-2025-en-integralite/2025-07-14/video/756479' },
  { date: '2025-04-07', titre: 'Wallonie Entreprendre : speedcoaching en transmission d’entreprises' },
  { date: '2024-11-22', titre: 'Webinaire (Wallonie Entreprendre) : opportunités et risques fiscaux en matière de transmission d’entreprises' },
  { date: '2022-11-08', titre: 'Conférencier invité, Université de Liège, HEC Liège' },
  { date: '2022-09-28', titre: 'Webinaire (Larcier) : opportunités et risques fiscaux en matière de transmission d’entreprises', url: 'https://www.larcier.com/fr/webinaire-opportunites-et-risques-fiscaux-en-matiere-de-transmission-d-entreprises-2022-9781101079416.html' },
  { date: '2022-06-14', titre: 'Webinaire (Larcier) : les dangers fiscaux de la location via Airbnb ou des plateformes similaires', url: 'https://www.larcier.com/fr/webinaire-les-dangers-fiscaux-de-la-location-via-airbnb-ou-des-plateformes-similaires-2022-9781101071250.html' },
  { date: '2022-02-14', titre: 'Séminaire sur les risques fiscaux en matière d’investissement immobilier privé, à destination des comptables, experts-comptables et conseillers fiscaux' },
  { date: '2021-11-18', titre: 'Semaine de la transmission d’entreprise en Wallonie : sécuriser juridiquement et fiscalement la transmission de votre entreprise familiale' },
  { date: '2021-09-21', titre: 'Formation (Larcier) : les risques fiscaux en matière d’investissement immobilier privé, le point sur la gestion normale d’un patrimoine privé' },
  { date: '2020-04-22', titre: 'Séminaire (Université de Liège, HEC Liège) : le point sur la gestion normale d’un patrimoine privé' },
  { date: '2020-03-24', titre: 'Webinaire : mesures et adaptations des entreprises face à la pandémie du coronavirus' },
  { date: '2019-09-24', titre: 'Séminaire sur la réforme du droit des sociétés et des associations' },
  { date: '2018-03-28', titre: 'Séminaire (Université de Liège, HEC Liège) : la fiscalité des produits de placement appliquée à la construction d’un portefeuille' },
  { date: '2015-10-22', titre: 'Conférence sur la réserve de liquidation, constitution et distribution' },
];
export const dateLongue = (iso: string) => new Intl.DateTimeFormat('fr-BE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${iso}T12:00:00Z`));

export const liens = {
  deontologie: 'https://avocats.be/deontologie',
  aide: 'https://avocats.be/aide-juridique',
};

export const dimensions: Record<string, { largeur: number; hauteur: number }> = {
  'photos/fatmir-stubla.webp': { largeur: 640, hauteur: 639 },
  'photos/florence-urbain.webp': { largeur: 640, hauteur: 639 },
  'photos/bureau.webp': { largeur: 1800, hauteur: 1013 },
  'photos/table-de-travail.webp': { largeur: 1800, hauteur: 1200 },
  'photos/logo-stubla.webp': { largeur: 700, hauteur: 173 },
};

export const description = `${cabinet.nom} à ${cabinet.adresse.commune} : avocats fiscalistes, droit fiscal et droit patrimonial, contact et honoraires.`;
export const adresseLigne = () => `${cabinet.adresse.rue}, ${cabinet.adresse.cp} ${cabinet.adresse.commune}`;
export const telHref = () => `tel:${cabinet.telephone.replace(/[^+\d]/g, '')}`;
export const itineraire = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${cabinet.adresse.rue}, ${cabinet.adresse.cp} ${cabinet.adresse.commune}`)}`;

// Les deux portes : le site du cabinet nomme ses publics (entreprises, actionnaires, dirigeants d'entreprise,
// investisseurs, héritiers et légataires). Le classement des matières par porte est une navigation.
export type Public = 'patrimoine' | 'entreprise';
export const publics: Public[] = ['patrimoine', 'entreprise'];
export const portes: Record<Public, { slug: string; libelle: string; titre: [string, string]; cote: string; intro: string; apercu: string[]; matieres: string[] }> = {
  patrimoine: {
    slug: 'patrimoine', libelle: 'Patrimoine', titre: ['Votre', 'patrimoine'], cote: 'côté patrimoine',
    intro: 'Investisseurs, héritiers et légataires : droit fiscal et droit patrimonial, en conseil et en contentieux.',
    apercu: ['Planification patrimoniale et successorale', 'Fiscalité immobilière', 'Régularisation fiscale'],
    matieres: ['planification-patrimoniale', 'fiscalite-immobiliere', 'regularisation-fiscale', 'controles-contentieux', 'fiscalite-internationale', 'tva', 'civil-commercial'],
  },
  entreprise: {
    slug: 'entreprise', libelle: 'Entreprise', titre: ['Votre', 'entreprise'], cote: 'côté entreprise',
    intro: 'Entreprises, actionnaires et dirigeants d’entreprise : droit fiscal, restructuration et transmission.',
    apercu: ['Restructuration d’entreprises', 'Transmission d’entreprises', 'TVA'],
    matieres: ['restructuration', 'transmission', 'tva', 'controles-contentieux', 'fiscalite-immobiliere', 'fiscalite-internationale', 'planification-patrimoniale', 'civil-commercial'],
  },
};
export const matiere = (id: string) => matieres.find((m) => m.id === id)!;
export const avocat = (id: string) => avocats.find((a) => a.id === id)!;

/** La couture : matières communes aux deux portes, une situation (mots du cabinet) par côté. */
export const couture: { id: string; etiquette: string; depart: Public | null; textes: Record<Public, string> }[] = [
  { id: 'planification-patrimoniale', etiquette: 'Planification', depart: 'patrimoine', textes: { patrimoine: 'Protection du patrimoine', entreprise: 'Transmission du patrimoine privé et professionnel' } },
  { id: 'fiscalite-immobiliere', etiquette: 'Immobilier', depart: null, textes: { patrimoine: 'Transaction immobilière', entreprise: 'Restructuration de sociétés immobilières' } },
  { id: 'tva', etiquette: 'TVA', depart: 'entreprise', textes: { patrimoine: 'Consultation', entreprise: 'Litiges avec l’autorité fiscale' } },
  { id: 'controles-contentieux', etiquette: 'Contrôles fiscaux', depart: null, textes: { patrimoine: 'Contrôle fiscal', entreprise: 'Procédure administrative' } },
  { id: 'fiscalite-internationale', etiquette: 'International', depart: null, textes: { patrimoine: 'Procédure amiable', entreprise: 'Interprétation des conventions fiscales' } },
];

export const pageFormulaire = '/exposer-votre-situation/';
