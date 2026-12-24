// Cabinet d'avocats Humblet : uniquement des faits du dossier (data/avocats/humblet-avocats/), sources citées
// dans dossier.md et donnees.json. Aucun contenu illustratif.

export const cabinet = {
  nom: 'Cabinet d’avocats Humblet',
  marque: 'BH avocats',
  nom_legal: 'SRL Cabinet d’avocats HUMBLET',
  forme: 'SRL',
  barreau: 'Namur',
  bce: '0899.643.425',
  email: 'secretariat@humblet-avocats.be',
  telephone: '081/24.16.60',
  fax: '081/24.16.62',
  geo: [50.4736136, 4.8488274] as [number, number],
  adresse: { rue: 'Rue de Gembloux 136', cp: '5002', commune: 'Saint-Servais (Namur)' },
  adresse2: { rue: 'Rue Fernand Louis 10', cp: '5170', commune: 'Bois-de-Villers (Profondeville)' },
  horaires: [
    { jours: 'Lundi', heures: '8 h 30 à 12 h 30, 14 h à 18 h' },
    { jours: 'Mardi', heures: '8 h 30 à 12 h 30, 14 h à 17 h 30' },
    { jours: 'Mercredi', heures: 'à bureaux fermés' },
    { jours: 'Jeudi', heures: '8 h 30 à 12 h 30, 14 h à 16 h 30' },
    { jours: 'Vendredi', heures: '8 h 30 à 12 h 30, 14 h à 16 h' },
  ],
  stationnement: 'La rue de Gembloux est en zone bleue. Un parking gratuit se trouve à 500 mètres, à l’arrière du Hall Octave Henry, au n° 224 de la rue de Gembloux.',
  reseaux: [
    { nom: 'Facebook', url: 'https://www.facebook.com/BH-Avocats-130066997721679/' },
    { nom: 'X', url: 'https://x.com/BH_avocats' },
  ],
};

export const presentation = [
  'Vous cherchez un avocat dans la région de Namur ? Nous sommes à votre service pour vous conseiller et vous assister.',
  'Nous privilégions une approche personnalisée et humaine, basée sur le dialogue, la confiance et l’écoute. Nous abordons votre problème en toute franchise.',
  'En cas de litige, nous assurons votre défense avec conviction ; nous favorisons aussi la négociation.',
];

export const rendezVous = {
  principe: 'Les rendez-vous sont en principe organisés en présentiel. En cas d’impossibilité de déplacement, de maladie ou d’urgence, un rendez-vous peut cependant être organisé en visioconférence.',
  fixation: 'Les avocats reçoivent sur rendez-vous, fixé avec le secrétariat, par e-mail ou en ligne.',
  agendas: [
    { lieu: 'Saint-Servais (Namur)', url: 'https://rdv.meetlaw.fr/rdv/717-bn-nn-dicte-humblet' },
    { lieu: 'Bois-de-Villers (Profondeville)', url: 'https://rdv.meetlaw.fr/rdv/741-bn-nn-dicte-humblet' },
  ],
};

// Page « Honoraires » du cabinet, reprise en entier (déontologie § 2.7 et § 5). Prix hors TVA.
export const honoraires = {
  taux: '120 à 150 €',
  methodes: [
    { titre: 'Tarif horaire', texte: 'Le nombre d’heures prestées multiplié par un taux horaire fixé pour chaque dossier selon sa complexité et sa spécificité. Le taux horaire de base se situe entre 120 et 150 €, hors TVA.' },
    { titre: 'Success fee', texte: 'Une « prime de réussite », qui peut s’ajouter au tarif horaire selon le type de litige. Le Code judiciaire interdit aux avocats tout pacte sur les honoraires exclusivement lié au résultat de la contestation.' },
    { titre: 'Forfait', texte: 'Une méthode au forfait, selon le type d’intervention.' },
  ],
  usage: 'Le cabinet pratique le plus généralement le tarif horaire, le cas échéant, selon le type de litige, additionné d’un success fee.',
  methode: 'La méthode de calcul est établie avec vous en toute franchise lors du premier entretien. Une convention d’honoraires peut être étudiée et mise au point, au cas par cas.',
  frais: [
    ['Ouverture et gestion numérique du dossier', '40 €'],
    ['Correspondances et courriels', '12 € par envoi'],
    ['Dactylographie d’actes de procédure', '12 € la page'],
    ['Envoi recommandé', 'tarif postal en vigueur'],
    ['Déplacement hors de l’arrondissement de Namur', '0,60 € le kilomètre'],
    ['Copie en noir et blanc', '0,40 €'],
    ['Photocopie couleur', '0,60 €'],
    ['Débours : actes administratifs, droits de greffe, frais d’huissier, de justice, d’expert', 'au prix coûtant'],
    ['Clôture et archivage papier et numérique du dossier', '40 €'],
  ],
  provision: 'Les frais et honoraires se règlent par provisions ou états intermédiaires : vous mesurez ainsi le coût de l’intervention et vous étalez vos paiements dans le temps.',
  tva: 'Les prix s’entendent hors TVA. Depuis le 1er janvier 2014, les frais et honoraires d’avocat sont soumis à la TVA au taux de 21 %.',
  protection: 'Si vous avez une assurance protection juridique, elle peut, selon le contrat, prendre en charge tout ou partie des frais et honoraires.',
};

export interface Matiere { id: string; nom: string; points: string[]; texte?: string }

// Page « Expertises » du cabinet ; la médiation reprend la fiche de Me Humblet.
export const matieres: Matiere[] = [
  { id: 'famille', nom: 'Droit de la famille', points: ['Divorce et séparation', 'Hébergement et aliments', 'Régimes matrimoniaux', 'Successions'] },
  { id: 'entreprise', nom: 'Droit de l’entreprise', points: ['Litiges entre client et fournisseur', 'Droit du consommateur', 'Récupération de créances', 'Droit des sociétés et des associations', 'Contrats commerciaux', 'Faillite', 'Entreprises en difficulté : réorganisation judiciaire, médiation', 'Hypothèques et privilèges', 'Liquidation', 'Cession d’entreprise'] },
  { id: 'penal', nom: 'Droit pénal', points: ['Infractions au code de la route, tribunal de police', 'Droit pénal général', 'Droit pénal économique et financier', 'Intérêts civils, victimes'] },
  { id: 'assurances', nom: 'Assurances et responsabilités', points: ['Accident', 'Réparation du dommage corporel', 'Réparation du dommage matériel', 'Protection juridique', 'Assurance RC automobile et omnium', 'Assurance RC familiale', 'Assurance incendie', 'Assurance RC exploitation'] },
  { id: 'contrats', nom: 'Contrats', points: ['Vente', 'Construction', 'Baux', 'Location', 'Crédits'] },
  { id: 'immobilier', nom: 'Immobilier', points: ['Bail à loyer et bail commercial', 'Privilèges et hypothèques', 'Propriété'] },
  { id: 'surendettement', nom: 'Surendettement', points: ['Règlement collectif de dettes', 'Médiation de dettes', 'Saisies'] },
  { id: 'mediation', nom: 'Médiation', points: ['Médiation civile', 'Médiation commerciale', 'Médiation familiale'], texte: 'La médiation est un mode amiable de résolution des conflits. Me Bénédicte Humblet est médiatrice en matières civile et commerciale depuis le 19 novembre 2018, et en matière familiale depuis le 5 février 2019. Elle a suivi une formation en droit collaboratif en décembre 2023.' },
];

export interface Avocat {
  id: string; nom: string; role: string; serment: string; photo: string; bureau: string; bureau_alt: string;
  matieres: string[]; presentation: string; formation: string[]; activites: string[]; publications: string[];
}

export const avocats: Avocat[] = [
  {
    id: 'benedicte-humblet', nom: 'Bénédicte Humblet', role: 'Avocat associé', serment: '15 septembre 1998',
    photo: 'photos/portrait-benedicte-humblet.webp', bureau: 'photos/bureau-benedicte-humblet.webp', bureau_alt: 'Me Humblet à son bureau',
    matieres: ['Droit de la famille', 'Contrats', 'Assurances', 'Droit des biens', 'Droit des sociétés', 'Droit fiscal', 'Droit pénal', 'Médiation', 'Personnes et entreprises en difficultés financières : curatelle, médiation de dettes, administration de biens'],
    presentation: 'Elle a commencé son stage auprès de Maître Pierre Dellieu à Bois-de-Villers, où elle a désormais ouvert un bureau secondaire. Son bureau principal est installé à Saint-Servais depuis 2002. Curatrice, médiatrice de dettes et administratrice de biens depuis 2005, elle est attentive aux aspects financiers et économiques des contentieux.',
    formation: ['Licence en droit, Université catholique de Louvain, 1998, avec une orientation de fin d’études en droit public et administratif', 'Médiatrice en matières civile et commerciale depuis le 19 novembre 2018, et en matière familiale depuis le 5 février 2019 (formation suivie de mars 2018 à février 2019)', 'Formation en droit collaboratif, décembre 2023'],
    activites: ['Assistante à l’Université catholique de Louvain, département de droit public et administratif, 1998-1999', 'Commissaire à la Conférence du Jeune Barreau de Namur, 1999-2000', 'Administratrice au sein d’un pouvoir organisateur de l’enseignement, 2002-2006', 'Oratrice de la Rentrée solennelle de la Conférence du Jeune Barreau de Namur, 2012', 'Formatrice au Centre d’appui aux services de médiation de dettes et à l’Observatoire du crédit', 'Syndic des médiateurs de dettes namurois, de juin 2012 à juin 2015', 'Commissaire au Syndic des curateurs du Barreau de Namur', 'Commissaire au Syndic des médiateurs de dettes du Barreau de Namur, depuis septembre 2022', 'Membre de la Commission des honoraires du Barreau de Namur, depuis septembre 2021', 'Membre des commissions d’AVOCATS.BE relatives aux praticiens de l’insolvabilité et au développement durable, depuis septembre 2021'],
    publications: ['« La prescription extinctive en droit civil », avec Me Raphaël Davin, dans Les prescriptions et les délais, Éditions du Jeune Barreau de Liège, 2007, p. 7 à 64', '« Propositions de modifications légales destinées à augmenter l’efficacité des acteurs du règlement collectif de dettes », dans Le règlement collectif de dettes, CUP vol. 140, Larcier, 2013, p. 363 à 367'],
  },
  {
    id: 'gaylord-gabrielli', nom: 'Gaylord Gabrielli', role: 'Avocat collaborateur', serment: '29 septembre 2019',
    photo: 'photos/portrait-gaylord-gabrielli.webp', bureau: 'photos/bureau-gaylord-gabrielli.webp', bureau_alt: 'Me Gabrielli à son bureau, devant son écran',
    matieres: ['Droit privé', 'Droit de la famille', 'Droit de la responsabilité', 'Droit des biens', 'Droit de l’entreprise et de l’insolvabilité', 'Droit pénal'],
    presentation: 'Au cours de ses études, il a réalisé un stage auprès d’un juge d’instruction au Tribunal de première instance du Hainaut, division Charleroi. Il a commencé son stage d’avocat au Barreau de Namur en octobre 2019, auprès de Maître Bénédicte Humblet.',
    formation: ['Études de droit à l’HENALLUX puis à l’Université catholique de Louvain', 'Master en droit, Université catholique de Louvain, 2018', 'Certificat d’aptitude à la profession d’avocat, 2 mars 2020'],
    activites: [], publications: [],
  },
];

export const juriste = {
  nom: 'Noémie Mura', role: 'Juriste et secrétaire (non avocate), au cabinet depuis juin 2022', photo: 'photos/portrait-noemie-mura.webp',
  texte: 'Elle vous accueille au bureau et par téléphone, gère vos demandes administratives et assure le suivi des questions juridiques vers et avec les avocats.',
};

export const mentions = {
  entreprises: [
    { nom: 'SRL Cabinet d’avocats HUMBLET (inscrite à la BCE sous le nom Cabinet d’avocats Bénédicte Humblet)', bce: '0899.643.425' },
    { nom: 'Gaylord Gabrielli, entreprise en personne physique', bce: '0735.527.046' },
  ],
  directrice: 'Bénédicte Humblet',
  photos: 'Olivier Gilgean et Sophie Lex',
};

export const dimensions: Record<string, { largeur: number; hauteur: number }> = {"photos/equipe.webp":{"largeur":1800,"hauteur":700},"photos/reunion.webp":{"largeur":458,"hauteur":364},"photos/portrait-benedicte-humblet.webp":{"largeur":417,"hauteur":417},"photos/portrait-gaylord-gabrielli.webp":{"largeur":417,"hauteur":417},"photos/portrait-noemie-mura.webp":{"largeur":417,"hauteur":417},"photos/bureau-benedicte-humblet.webp":{"largeur":650,"hauteur":434},"photos/bureau-gaylord-gabrielli.webp":{"largeur":650,"hauteur":434},"photos/porte.webp":{"largeur":1800,"hauteur":700}};

export const dossier = {
  reference: 'Dossier Humblet',
  secret: 'N’indiquez pas ici d’informations confidentielles : décrivez brièvement l’objet de votre demande, le cabinet vous recontacte.',
  sommaire: [
    { num: '1', titre: 'Qui tient le dossier', ancre: 's1' },
    { num: '2', titre: 'Matières', ancre: 's2' },
    { num: '3', titre: 'Honoraires', ancre: 's3' },
    { num: '4', titre: 'Négocier, plaider', ancre: 's4' },
    { num: '5', titre: 'Rendez-vous', ancre: 's5' },
    { num: '6', titre: 'Votre demande', ancre: 's6' },
    { num: '7', titre: 'Mentions', ancre: 's7' },
  ],
};

export const description = 'Cabinet d’avocats Humblet à Saint-Servais (Namur) : matières, avocats, honoraires et prise de rendez-vous.';
export const adresseLigne = (a = cabinet.adresse) => `${a.rue}, ${a.cp} ${a.commune}`;
export const telHref = () => `tel:+32${cabinet.telephone.replace(/\D/g, '').replace(/^0/, '')}`;
