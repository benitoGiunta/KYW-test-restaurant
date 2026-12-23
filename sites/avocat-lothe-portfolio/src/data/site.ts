// Données de Pierre Lothe, avocat. Tout vient de data/avocats/avocat-lothe/ (donnees.json, dossier.md, site-actuel/).
// Téléphone en conflit (site / BCE) : volontairement absent. Aucun contenu illustratif.
const SITE = 'https://www.avocat-lothe.be';

export const cabinet = {
  nom: 'Pierre Lothe, avocat',
  avocat: 'Pierre Lothe',
  forme: 'SRL « LOTHE Pierre, avocat »',
  barreau: 'Namur',
  bce: '0770.266.706',
  tva: 'BE 0770.266.706',
  email: 'p.lothe@avocat.be',
  adresse: { rue: 'Rue Fernand Danhaive 6', cp: '5002', commune: 'Saint-Servais', ville: 'Namur', geo: [50.47205, 4.85264] },
  horaires: [{ jours: 'Du lundi au vendredi', heures: '9h à 18h' }],
  site: SITE,
};

export const accroche = 'À la recherche d’un avocat à Namur ?';
export const presentation = 'Avocat depuis 2009, je vous accompagne et assure la défense de vos intérêts devant toutes les juridictions francophones de Belgique.';
export const ecoute = 'Je mets l’écoute au centre de ma pratique professionnelle. Il m’apparaît essentiel de prendre le temps de discuter et de comprendre les enjeux de chaque dossier, les demandes et les envies du client, le tout en respectant le principe cardinal de l’indépendance de l’avocat.';
export const generaliste = 'Je me définis comme un avocat généraliste, avec plusieurs matières préférentielles : droit pénal, droit de la famille, droit des étrangers.';

export interface Matiere { id: string; court: string; nom: string; situation: string; texte: string[]; situations: string[]; source: string }

export const matieres: Matiere[] = [
  {
    id: 'droit-penal', court: 'Pénal', nom: 'Droit pénal', source: `${SITE}/penal.html`,
    situation: 'Vous êtes cité à comparaître devant les juridictions pénales, ou vous voulez vous constituer partie civile.',
    texte: [
      'Le droit pénal est une matière éminemment sensible, où les enjeux sont particulièrement importants.',
      'J’assure votre défense si vous êtes cité à comparaître devant les juridictions pénales (Tribunal correctionnel, Tribunal de l’application des peines, Cour d’appel).',
      'Je traite également les phases d’information et d’instruction du dossier, notamment en vous assistant lors des interrogatoires devant les services de police et les juges d’instruction (procédure Salduz) et devant les juridictions d’instruction (chambre du conseil et chambre des mises en accusation).',
      'Je vous assiste également si vous souhaitez vous constituer partie civile, parce que vous estimez subir un dommage du fait d’une infraction réprimée par la loi pénale (vol, violences, menaces), à tous les stades de la procédure.',
      'J’ai suivi la formation relative à la technique particulière de la cassation pénale et dispose, depuis le 22 janvier 2016, de l’attestation requise par l’article 425 du Code d’instruction criminelle.',
    ],
    situations: ['Tribunal correctionnel, Tribunal de l’application des peines, Cour d’appel', 'Information et instruction, auditions (procédure Salduz)', 'Chambre du conseil et chambre des mises en accusation', 'Constitution de partie civile', 'Pourvoi en cassation en matière pénale'],
  },
  {
    id: 'droit-famille', court: 'Famille', nom: 'Droit de la famille', source: `${SITE}/famille.html`,
    situation: 'Divorce, garde d’enfant, succession : porter la voix d’un père, d’une mère ou de grands-parents.',
    texte: [
      'Je pratique avec passion le droit de la famille et de la jeunesse.',
      'L’intervention de l’avocat en ces matières est bien souvent essentielle pour, selon les cas, dégager des accords profitables à tous, ou porter la voix d’un père, d’une mère ou de grands-parents face à une situation vécue comme injuste.',
      'J’interviens devant toutes les juridictions compétentes.',
    ],
    situations: ['Divorce, garde d’enfant, succession', 'Tribunal de la famille, chambre contentieuse', 'Tribunal de la famille, chambre de règlement amiable', 'Tribunal de la jeunesse, section protectionnelle', 'SAJ (service d’aide à la jeunesse)', 'SPJ (service de protection de la jeunesse)'],
  },
  {
    id: 'circulation-routiere', court: 'Circulation', nom: 'Droit de la circulation routière', source: `${SITE}/circulation.html`,
    situation: 'Vous êtes cité devant le Tribunal de police, ou vous êtes victime d’un accident de la route.',
    texte: [
      'Vous êtes cité devant le Tribunal de police pour un excès de vitesse, pour avoir conduit en état d’ivresse, pour avoir grillé un feu rouge ?',
      'J’assure votre défense en prenant préalablement contact avec votre assurance, laquelle comprend souvent une protection juridique qui peut prendre en charge vos frais d’avocat.',
      'Vous êtes victime d’un accident de la route : je vous assiste dans la procédure d’indemnisation de votre dommage.',
    ],
    situations: ['Excès de vitesse', 'Conduite en état d’ivresse', 'Feu rouge', 'Victime d’un accident de la route'],
  },
  {
    id: 'droit-etrangers', court: 'Étrangers', nom: 'Droit des étrangers', source: `${SITE}/etranger.html`,
    situation: 'Régularisation, mariage, divorce, regroupement familial.',
    texte: [
      'Mon engagement au côté des personnes m’a amené à pratiquer très tôt le droit des étrangers au sens large.',
      'J’accompagne mes clients dans les procédures de régularisation, à l’exception des demandes d’asile, ainsi que dans des problématiques liées au mariage et au divorce.',
    ],
    situations: ['Régularisation (à l’exception des demandes d’asile)', 'Mariage et divorce', 'Regroupement familial'],
  },
  {
    id: 'droit-civil-biens', court: 'Civil et biens', nom: 'Droit civil et droit des biens', source: `${SITE}/civil.html`,
    situation: 'Problème de voisinage, factures impayées, contrat de bail.',
    texte: [
      'Je vous assiste à tous les stades de la procédure, de la mise en demeure jusqu’au procès.',
      'J’interviens également à vos côtés lors des vues des lieux et peux me rendre sur place préalablement à toute procédure afin de vous conseiller sur l’opportunité d’introduire ou non une action.',
    ],
    situations: ['Problèmes de voisinage', 'Factures impayées', 'Contrat de bail', 'De la mise en demeure au procès', 'Vues des lieux'],
  },
  {
    id: 'autres-matieres', court: 'Autres', nom: 'Autres matières', source: `${SITE}/autres.html`,
    situation: 'À titre occasionnel : droit social et droit commercial.',
    texte: ['Je pratique de manière occasionnelle d’autres matières comme le droit social (recours contre une décision de remise au travail de la mutuelle, accident du travail) et le droit commercial (récupération de créances).'],
    situations: ['Recours contre une remise au travail par la mutuelle', 'Accident du travail', 'Récupération de créances'],
  },
];

export const parcours: [string, string][] = [
  ['2009', 'Master en droit (UCL) ; serment d’avocat le 16 octobre'],
  ['2010 à 2012', 'Délégué des stagiaires auprès de la Commission du stage'],
  ['2011 à 2013', 'Commissaire de la Conférence du Jeune Barreau de Namur'],
  ['2013 à 2015', 'Président de la Conférence du Jeune Barreau de Namur'],
  ['2014', 'Installation du cabinet rue Fernand Danhaive'],
  ['2016', 'Attestation de cassation en matière pénale (art. 425 C.i.cr.)'],
  ['2016 à 2020', 'Conseiller de l’Ordre des avocats du barreau de Namur'],
  ['2020 à 2024', 'Vice-président du Bureau d’aide juridique'],
  ['2021 à 2025', 'Conseiller de l’Ordre des avocats du barreau de Namur'],
  ['2022 à 2024', 'Président de la Commission du stage'],
  ['2024 à 2026', 'Président du Bureau d’aide juridique'],
  ['2025', 'Orateur de rentrée'],
];
export const portraits = ['photos/portrait-pierre-lothe.webp', 'photos/portrait-pierre-lothe-audience.webp'];

export const honoraires: [string, string][] = [
  ['Fixation', 'L’avocat fixe librement le montant de ses honoraires et a le devoir de le faire avec une juste modération. Les frais et honoraires sont définis avec le client à chaque ouverture de dossier.'],
  ['Ce que les honoraires rémunèrent', 'Les prestations et devoirs accomplis par l’avocat : consultations, entretiens téléphoniques, réunions, expertises, étude du dossier, recherches, préparation des notes d’audience, requêtes, citations, conclusions et autres actes de procédure, comparution aux audiences pour remise, plaidoiries, démarches habituelles, rédaction de courriers.'],
  ['Tarif horaire', 'Le tarif horaire médian est de 110 euros par heure de travail ; il est adapté en fonction de la matière tout en tenant compte de la situation financière du client.'],
  ['Convention', 'Une convention de frais et honoraires est présentée à la signature après le premier entretien. Elle constitue le contrat qui régit les relations entre l’avocat et son client.'],
  ['Protection juridique', 'Dans certaines matières, comme le droit de la circulation routière, le client bénéficie souvent d’une assurance protection juridique qui peut prendre en charge les frais et honoraires de l’avocat.'],
  ['TVA', 'Depuis le 1er janvier 2014, les frais et honoraires d’avocat sont soumis à la TVA au taux de 21 %.'],
];

export const aide = {
  cabinet: ['J’accepte les dossiers sous le couvert de l’aide juridique, le pro deo.', 'Je considère en effet qu’il est de l’honneur du Barreau que de défendre toutes les catégories de population.'],
  lignes: [
    ['Première ligne', 'De premiers conseils juridiques, gratuits.'],
    ['Deuxième ligne', 'Un avocat désigné par le Bureau d’aide juridique (BAJ) de Namur, gratuit ou partiellement gratuit selon les revenus.'],
  ],
  documents: ['Une composition de ménage de moins de 2 mois', 'La preuve des revenus des trois derniers mois de toutes les personnes majeures figurant sur la composition de ménage', 'Les derniers avertissements-extraits de rôle de toutes les personnes majeures figurant sur la composition de ménage', 'En cas d’absence de revenu, une attestation du CPAS et de l’ONEM précisant que la personne ne bénéficie pas du revenu d’intégration sociale ou d’allocations de chômage'],
  lien: 'https://avocats.be',
};

export const mentions = {
  assurance: 'Responsabilité civile professionnelle : Ethias, rue des Croisiers 24, 4000 Liège. Couverture dans le monde entier, sauf aux États-Unis et au Canada.',
  ordre: 'Ordre des avocats du barreau de Namur. Règles de l’Ordre des barreaux francophones et germanophone (AVOCATS.BE).',
  deontologie: 'https://avocats.be/sites/default/files/2026-09/30.04.2026-code-deontologie-version-francaise-en-vigueur-au-30.04.2026-4.pdf',
};

export const dimensions: Record<string, { largeur: number; hauteur: number }> = {
  'photos/portrait-pierre-lothe.webp': { largeur: 255, hauteur: 236 },
  'photos/portrait-pierre-lothe-audience.webp': { largeur: 255, hauteur: 236 },
  'photos/namur-vue-aerienne.webp': { largeur: 1800, hauteur: 571 },
};

export const description = `Pierre Lothe, avocat au barreau de Namur, à Saint-Servais : matières, aide juridique, honoraires et prise de rendez-vous.`;
export const adresseLigne = () => `${cabinet.adresse.rue}, ${cabinet.adresse.cp} ${cabinet.adresse.commune} (${cabinet.adresse.ville})`;
export const mailHref = () => `mailto:${cabinet.email}`;
