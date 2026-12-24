// Sources : data/avocats/citalex-avocat/{donnees.json,dossier.md,site-actuel/textes}. Rien d’inventé.
const NB = '\u00a0';
const nb = <T>(v: T): T => {
  if (typeof v === 'string') return (/^(https?:|tel:|\/)/.test(v) ? v : v.replace(/ ([:;!?€%])/g, NB + '$1').replace(/« /g, '«' + NB).replace(/ »/g, NB + '»')) as T;
  if (Array.isArray(v)) return v.map(nb) as T;
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, nb(x)])) as T;
  return v;
};

export const cabinet = nb({
  nom: 'CITALEX',
  accroche: 'Cabinet d’avocats à Namur',
  rue: 'Avenue Baron Louis Huart 29',
  ville: '5000 Namur',
  tel: '+32 81 23 01 07',
  telAffiche: '081 23 01 07',
  telLien: 'tel:+3281230107',
  bce: '0740.510.173',
  geo: { lat: 50.459278, lon: 4.865674 },
  carte: 'https://www.openstreetmap.org/?mlat=50.459278&mlon=4.865674#map=18/50.459278/4.865674',
  situation: 'En bord de Meuse, près du Parlement wallon et de la confluence.',
  vacances: 'Durant les vacances scolaires, le cabinet travaille à bureau fermé les après-midis.',
});

export const horaires = nb([
  { jour: 'Lundi', heures: '10:30 à 12:00, 14:00 à 17:00' },
  { jour: 'Mardi', heures: '10:30 à 12:00, 14:00 à 17:00' },
  { jour: 'Mercredi', heures: '10:30 à 12:00' },
  { jour: 'Jeudi', heures: '10:30 à 12:00, 14:00 à 17:00' },
  { jour: 'Vendredi', heures: '10:30 à 12:00' },
  { jour: 'Samedi', heures: 'Fermé' },
  { jour: 'Dimanche', heures: 'Fermé' },
]);

export const nav = [
  { href: 'citalex/', label: 'Le cabinet' },
  { href: 'avocates/', label: 'Avocates' },
  { href: 'equipe-administrative/', label: 'Équipe' },
  { href: 'matieres/', label: 'Matières' },
  { href: 'tarification/', label: 'Tarification' },
  { href: 'contact/', label: 'Contact' },
];

export const avocates = nb([
  { id: 'dancot', nom: 'Me Véronique Dancot', titre: 'Avocate associée au barreau de Namur', depuis: 'Au barreau de Namur depuis le 20 septembre 1994.', etudes: 'Diplômée de l’UCL en 1994.',
    matieres: ['Sociétés et personnes morales', 'Responsabilité civile', 'Droit des sociétés', 'Droit commercial', 'Droit de la famille'],
    fonctions: ['Membre de la commission des honoraires du Conseil de l’Ordre du barreau de Namur depuis 2014', 'Syndic des curateurs du Tribunal de l’entreprise de Liège, division de Namur', 'Membre de la Commission insolvabilité de l’OBFG'] },
  { id: 'ledoux', nom: 'Me Géraldine Ledoux', titre: 'Avocate associée au barreau de Namur', depuis: 'Au barreau de Namur depuis le 15 septembre 1998.', etudes: 'Diplômée de l’ULB en 1998.',
    matieres: ['Droit des biens', 'Responsabilité, assurances, circulation routière', 'Droit de la construction', 'Sociétés et personnes morales', 'Baux à loyer et baux commerciaux'],
    fonctions: ['Membre de la Commission « Mandataires de justice / Administrateurs de biens » de l’OBFG', 'Membre de la Commission « Médiation de dettes » de l’OBFG', 'Syndic des médiateurs de dettes du Tribunal du travail de Liège, division de Namur'] },
]);

export const personnel = nb([
  { id: 'hallin', nom: 'Madyson Hallin', role: 'Responsable du service Administrations de biens et de la personne', depuis: 'Au cabinet dans cette fonction depuis 2021.', formation: 'Bachelier en assistante de direction, 2017.' },
  { id: 'devaux', nom: 'Noémie Devaux', role: 'Responsable du secrétariat général et du service Règlements collectifs de dettes', depuis: 'Au cabinet dans cette fonction depuis 2018.', formation: 'Bachelier institutrice primaire en 2013, certification en secrétariat en 2016.' },
]);

export interface Matiere { slug: string; nom: string; resume: string; situations: string[]; mandat?: boolean }

export const matieres: Matiere[] = nb([
  { slug: 'droit-civil', nom: 'Droit civil', resume: 'Contrats, responsabilité, dommages : les relations juridiques de la vie courante.',
    situations: ['Responsabilité civile (accidents, dommages)', 'Contrats entre particuliers', 'Dommages et intérêts', 'Troubles de voisinage', 'Protection des consommateurs', 'Médiation et résolution amiable'] },
  { slug: 'droit-commercial-des-societes-et-contrats', nom: 'Droit commercial, des sociétés et contrats', resume: 'Les relations d’affaires, la vie d’une société et ses contrats.',
    situations: ['Contrats commerciaux et conditions générales', 'Recouvrement de créances', 'Litiges avec fournisseurs et clients', 'Rupture de contrats et dommages-intérêts', 'Négociation et médiation commerciale', 'Création de sociétés (SRL, SA, SNC…)', 'Rédaction et modification des statuts', 'Assemblées générales et gouvernance', 'Cession de parts et transmission d’entreprise', 'Conflits entre associés', 'Dissolution et liquidation'] },
  { slug: 'droit-des-biens', nom: 'Droit des biens', resume: 'La propriété et les droits réels sur une maison ou un terrain.',
    situations: ['Vérification des titres de propriété et bornage', 'Servitudes et droits de passage', 'Troubles de voisinage et nuisances', 'Copropriété et syndics', 'Usufruit et nue-propriété', 'Saisies immobilières et expropriations'] },
  { slug: 'droit-de-la-construction', nom: 'Droit de la construction', resume: 'De la rénovation à la construction neuve.',
    situations: ['Permis d’urbanisme et autorisations administratives', 'Contrats d’entreprise et devis', 'Réception des travaux et réserves', 'Garanties (biennale, décennale) et assurances', 'Vices cachés et malfaçons', 'Litiges avec entrepreneurs et architectes'] },
  { slug: 'droit-familial', nom: 'Droit familial', resume: 'Couple, enfants, successions.',
    situations: ['Divorce (à l’amiable ou contentieux)', 'Garde d’enfants et droits de visite', 'Pension alimentaire', 'Séparation et cohabitation légale', 'Successions et héritages', 'Adoption et filiation'] },
  { slug: 'droit-immobilier-et-du-bail', nom: 'Droit immobilier et du bail', resume: 'Acheter, vendre, louer.',
    situations: ['Achat et vente de biens immobiliers', 'Compromis et actes notariés', 'Vices cachés et garanties', 'Servitudes et droits réels', 'Expertise et évaluation de dommages', 'Litiges avec agents immobiliers', 'Rédaction et révision de baux', 'Congés et résiliation de bail', 'Garantie locative et état des lieux', 'Loyers impayés et expulsion', 'Réparations et charges locatives', 'Baux commerciaux et professionnels'] },
  { slug: 'droit-penal', nom: 'Droit pénal', resume: 'Les infractions, les poursuites et la constitution de partie civile.',
    situations: ['Accidents de la circulation', 'Infractions routières (alcool, vitesse…)', 'Violences et coups et blessures', 'Vol et escroquerie', 'Diffamation et injures', 'Constitution de partie civile'] },
  { slug: 'administration-provisoire', nom: 'Administrations provisoires', mandat: true, resume: 'Une mission confiée par la justice pour protéger une personne qui ne peut plus gérer ses affaires ou une société en difficulté.',
    situations: ['Administration des biens : gestion du patrimoine, paiement des factures, ventes immobilières', 'Administration de la personne : décisions relatives aux soins médicaux, au lieu de résidence', 'Administration mixte : combinaison des deux selon les besoins', 'Gestion de sociétés en difficulté temporaire'] },
  { slug: 'faillite', nom: 'Faillites', mandat: true, resume: 'Le cabinet intervient comme curateur désigné par le tribunal ou comme conseil.',
    situations: ['Curateur de faillite : liquidation des biens, répartition du produit', 'Conseil du failli : protection de ses droits personnels', 'Conseil de créanciers : défense de leurs intérêts', 'Vérification des créances déclarées', 'Contestation d’actes suspects antérieurs à la faillite', 'Clôture de la procédure'] },
  { slug: 'reglement-collectif-de-dettes', nom: 'Règlements collectifs de dettes', mandat: true, resume: 'Une procédure devant le tribunal du travail pour apurer des dettes selon un plan.',
    situations: ['Analyse de la situation financière complète', 'Négociation avec tous les créanciers', 'Élaboration d’un plan de remboursement réaliste', 'Suivi du respect du plan sur plusieurs années', 'Révision en cas de changement de situation', 'Information et accompagnement du débiteur'] },
  { slug: 'liquidation-de-societes', nom: 'Liquidation de sociétés', mandat: true, resume: 'La liquidation intervient lorsque les associés décident de mettre fin à l’activité ou lorsque le tribunal l’ordonne. Le cabinet assume aussi des mandats de liquidateur judiciaire.',
    situations: ['Clôture des contrats en cours', 'Recouvrement des créances clients', 'Paiement des dettes sociales et fiscales', 'Vente des actifs de la société', 'Répartition du boni entre associés', 'Formalités de radiation définitive', 'Relations avec l’administration fiscale'] },
]);

export const frais = nb([
  { poste: 'Ouverture de dossier', montant: 'Forfait entre 50 € et 80 €', detail: 'selon l’importance du dossier (ouverture, classement, archivage)' },
  { poste: 'Dactylographie', montant: '12 € la page', detail: '' },
  { poste: 'Correspondance', montant: '11 € par courrier', detail: '' },
  { poste: 'Téléphone, fax, courriel', montant: 'Forfait de 10 % de la dactylographie', detail: 'avec un minimum de 30,00 €' },
  { poste: 'Copies', montant: '0,50 € par page', detail: '' },
  { poste: 'Copies couleur', montant: '1,00 € par page', detail: '' },
  { poste: 'Déplacements', montant: '0,80 € par kilomètre parcouru', detail: '' },
]);
