// Contenu tiré de data/avocats/stubla/ (donnees.json, site-actuel/textes/). Rien d'inventé.
/** Typographie française : insécable avant : ; ! ? € % et dans les guillemets. */
export const t = (s: string) =>
  s.replace(/ ([:;!?€%])/g, '\u00a0$1').replace(/« /g, '«\u00a0').replace(/ »/g, '\u00a0»');
/** Titres légaux publiés en capitales : casse de phrase. */
export const phrase = (s: string) =>
  s.toLowerCase().replace(/^([\d.]*\s*)(\p{L})/u, (_, n, c) => n + c.toUpperCase()).replace(/rgpd/gi, 'RGPD').replace(/dac 6/g, 'DAC 6').replace('transfere-t-il', 'transfère-t-il').replace('les donnees', 'les données').replace('juridiction competente', 'juridiction compétente').replace('union europeenne', 'Union européenne').replace('belgique', 'Belgique');
export const u = (p = '') => `${import.meta.env.BASE_URL.replace(/\/?$/, '/')}${p}`;

export const cabinet = 'Cabinet d’avocats STUBLA';
export const adresse = { rue: 'Avenue Reine Astrid 61, boîte\u00a01A', cp: '5000', ville: 'Namur' };
export const tel = { txt: '+32\u00a081\u00a085\u00a062\u00a032', href: 'tel:+3281856232' };
export const email = 'fs@stubla.law';
export const itineraire = 'https://www.google.com/maps/search/?api=1&query=Avenue+Reine+Astrid+61%2C+5000+Namur';
export const cheques = 'https://www.cheques-entreprises.be/profils/avocats-stubla/';
export const liens = {
  deonto: 'https://avocats.be/deontologie',
  aide: 'https://avocats.be/aide-juridique',
  annuaire: 'https://avocats.be/trouver-une-avocate',
};
export const nav = [
  ['expertises-en-droit-fiscal-et-droit-patrimonial/', 'Matières'],
  ['equipe/', 'Équipe'],
  ['actualites/', 'Actualités'],
  ['carriere-avocat-fiscaliste-namur/', 'Carrière'],
  ['contact/', 'Contact'],
] as const;

export const presentation =
  'Notre cabinet sis à Namur, composé uniquement d’avocats fiscalistes, intervient dans les domaines du droit fiscal et du droit patrimonial.';
export const publics = ['Entreprises', 'Actionnaires', 'Dirigeants d’entreprise', 'Investisseurs', 'Héritiers', 'Légataires'];

export type Matiere = { id: string; nom: string; court?: string; texte?: string; situations: string[]; avocats: string[] };
const deux = ['Me Fatmir Stubla', 'Me Florence Urbain'];
export const groupes: { nom: string; matieres: Matiere[] }[] = [
  {
    nom: 'Droit fiscal et droit patrimonial',
    matieres: [
      { id: 'fiscalite-immobiliere', nom: 'Fiscalité immobilière', court: 'Toute question en fiscalité immobilière.', texte: 'Nous vous assistons sur toute question en fiscalité immobilière.', situations: ['Transaction immobilière', 'Structuration de projets immobiliers', 'Restructuration de sociétés immobilières', 'Litiges relatifs à la fiscalité immobilière'], avocats: [] },
      { id: 'planification-patrimoniale', nom: 'Planification patrimoniale et successorale', court: 'Protection, structuration et transmission du patrimoine privé et professionnel.', texte: 'Notre cabinet vous accompagne dans toute planification patrimoniale et successorale, pour la protection, la structuration et la transmission de votre patrimoine tant privé que professionnel.', situations: ['Protection du patrimoine', 'Structuration du patrimoine', 'Transmission du patrimoine privé et professionnel'], avocats: [] },
      { id: 'tva', nom: 'TVA', court: 'En consultation et lors de litiges avec l’autorité fiscale.', texte: 'La TVA de vos activités, projets et opérations (notamment immobilières), tant en consultation qu’au cours de litiges avec l’autorité fiscale.', situations: ['Consultation', 'Litiges avec l’autorité fiscale'], avocats: [] },
      { id: 'controles-contentieux', nom: 'Contrôles et contentieux fiscaux', court: 'Procédure administrative puis, à défaut d’accord, judiciaire.', texte: 'Durant la procédure administrative et, à défaut d’accord, judiciaire, nous vous conseillons, vous assistons, négocions et vous défendons dans tout litige ou contrôle vous opposant à l’autorité fiscale.', situations: ['Contrôle fiscal', 'Procédure administrative', 'Procédure judiciaire'], avocats: [] },
      { id: 'fiscalite-internationale', nom: 'Fiscalité internationale, double imposition', court: 'Conventions fiscales et double imposition.', texte: 'Nous vous accompagnons dans les questions de fiscalité internationale, notamment l’interprétation des conventions fiscales et leur application incorrecte par les autorités fiscales belges ou étrangères.', situations: ['Interprétation des conventions fiscales', 'Procédure amiable', 'Procédure juridictionnelle pour éliminer une double imposition subie illégalement'], avocats: [] },
      { id: 'regularisation-fiscale', nom: 'Régularisation fiscale et rapatriement de fonds de l’étranger', court: 'Capitaux étrangers : audit de la demande et instruction du dossier.', texte: 'Régularisation fiscale de capitaux (mobiliers, immobiliers) étrangers : audit de la demande et instruction du dossier, réponses aux services compliance des établissements bancaires, à l’autorité fiscale, voire à l’autorité judiciaire.', situations: ['Régularisation de capitaux étrangers', 'Rapatriement licite de capitaux', 'Régularisation de fonds déjà rapatriés', 'Services compliance des banques'], avocats: [] },
    ],
  },
  {
    nom: 'Restructuration et transmission d’entreprises',
    matieres: [
      { id: 'restructuration', nom: 'Restructuration d’entreprises', court: 'Audit juridique et fiscal de l’opération et, au besoin, décision anticipée.', texte: 'Nous vous assistons dans la restructuration de votre entreprise, notamment par l’audit juridique et fiscal de l’opération projetée et, au besoin, par l’établissement, la négociation et l’obtention d’une décision anticipée (ruling) auprès du Service des Décisions Anticipées.', situations: ['Fusion', 'Scission', 'Scission partielle', 'Apport de branche d’activité', 'Décision anticipée (ruling)'], avocats: deux },
      { id: 'transmission', nom: 'Transmission d’entreprises', court: 'Toute cession, reprise et transmission d’entreprise.', texte: 'Toute cession, reprise et transmission d’entreprises, pour les entreprises, les actionnaires et les dirigeants.', situations: ['Cession', 'Reprise', 'Transmission'], avocats: deux },
    ],
  },
  {
    nom: 'Autres matières',
    matieres: [
      { id: 'civil-commercial', nom: 'Matières civiles et commerciales', court: 'Maître Urbain accompagne les clients du cabinet en ces matières.', texte: 'Maître Urbain accompagne les clients du cabinet en matières civiles et commerciales.', situations: [], avocats: ['Me Florence Urbain'] },
      { id: 'responsabilite-fiscale', nom: 'Responsabilité civile professionnelle en matière fiscale', situations: [], avocats: ['Me Fatmir Stubla'] },
    ],
  },
];

export const avocats = [
  {
    id: 'fatmir-stubla', nom: 'Fatmir Stubla', titre: 'Avocat fiscaliste, fondateur', barreau: 'Barreau de Namur-Dinant', email: 'fs@stubla.law',
    linkedin: 'https://www.linkedin.com/in/fatmir-stubla-58135aa8/',
    bio: ['Fatmir Stubla est avocat fiscaliste. Il intervient tant dans le conseil que dans le contentieux en toutes matières fiscales.', 'Il est reconnu comme expert agréé en matière de création et transmission d’entreprises par la Région wallonne et Wallonie Entreprendre.'],
    matieres: ['Conseil et contentieux en toutes matières fiscales', 'Restructuration et transmission d’entreprises', 'Responsabilité civile professionnelle en matière fiscale'],
    preferentielles: ['Droit fiscal', 'Droit patrimonial de la famille', 'Sociétés et personnes morales', 'Impôts directs', 'Impôts indirects'],
    formation: ['Executive master en gestion fiscale, Solvay Brussels School of Economics and Management, grande distinction (2015)', 'Master en droit, Université Catholique de Louvain-la-Neuve, distinction (2012)'],
    aide: false,
  },
  {
    id: 'florence-urbain', nom: 'Florence Urbain', titre: 'Avocate fiscaliste', barreau: 'Barreau de Namur-Dinant', email: 'fu@stubla.law',
    linkedin: 'https://www.linkedin.com/in/florence-urbain-1516b7195/',
    bio: ['Florence Urbain est avocate fiscaliste. Elle intervient aux côtés de Maître Stubla tant dans le conseil que dans le contentieux en matières fiscales, en impôts directs et indirects.', 'Elle a également développé une expérience en matière de restructuration, de transmission et de création d’entreprises. Elle accompagne par ailleurs les clients du cabinet en matières civiles et commerciales.'],
    matieres: ['Conseil et contentieux en matières fiscales (impôts directs et indirects)', 'Restructuration, transmission et création d’entreprises', 'Matières civiles et commerciales'],
    preferentielles: [] as string[],
    formation: ['Executive master en gestion fiscale, Solvay Brussels School of Economics and Management, grande distinction, major de promotion (2024)', 'Master en droit, Université Libre de Bruxelles, grande distinction (2022)'],
    aide: true,
  },
];

export const publications: { date: string; titre: string; url?: string }[] = [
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
export const jour = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString('fr-BE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
