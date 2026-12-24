// Toutes les données viennent de data/avocats/avocat-lothe/{donnees.json,dossier.md} (site du cabinet, BCE).
// Textes du cabinet repris à la première personne, coquilles corrigées, sans le chiffre comparatif de 2017
// ni les formulations promettant un résultat (déontologie § 2).

export const cabinet = {
  nom: 'Pierre Lothe, avocat', // donnees.json nom
  societe: 'SRL « LOTHE Pierre, avocat »', // donnees.json forme
  rue: 'Rue Fernand Danhaive 6', // site + BCE
  cp: '5002',
  commune: 'Saint-Servais',
  ville: 'Namur',
  email: 'p.lothe@avocat.be', // site + BCE
  // Téléphone : conflit site / BCE (dossier.md), donc aucun numéro affiché.
  horaires: [{ jours: 'Du lundi au vendredi', heures: '9 h à 18 h' }], // contact.html
  plan: 'https://www.google.com/maps/search/?api=1&query=Rue+Fernand+Danhaive+6%2C+5002+Namur',
  bce: '0770.266.706',
  barreau: 'Namur',
  geo: { lat: 50.47205, lon: 4.85264 }, // carte intégrée à contact.html
};

export const mailto = `mailto:${cabinet.email}?subject=${encodeURIComponent('Demande de rendez-vous')}`;

export interface Matiere {
  id: string;
  nom: string;
  court: string; // nom court pour le rôle
  resume: string; // situations publiées, en une ligne
  texte: string[]; // texte du cabinet
  situations: string[];
  lieux: string[]; // juridictions et moments cités par le cabinet
}

export const matieres: Matiere[] = [
  {
    id: 'penal', nom: 'Droit pénal', court: 'Pénal', // penal.html
    resume: 'Contraventions, délits et crimes, à tous les stades de la procédure.',
    texte: [
      'Le droit pénal est une matière éminemment sensible, où les enjeux sont particulièrement importants.',
      'J’assure votre défense si vous êtes cité à comparaître devant les juridictions pénales : Tribunal correctionnel, Tribunal de l’application des peines, Cour d’appel.',
      'Je traite également les phases d’information et d’instruction du dossier, notamment en vous assistant lors des interrogatoires devant les services de police et les juges d’instruction (procédure Salduz) et devant les juridictions d’instruction : chambre du conseil et chambre des mises en accusation.',
      'Je vous assiste également si vous souhaitez vous constituer partie civile, parce que vous estimez subir un dommage du fait d’une infraction (vol, violences, menaces), à tous les stades de la procédure.',
      'J’ai suivi la formation relative à la cassation en matière pénale et je dispose depuis le 22 janvier 2016 de l’attestation requise par l’article 425 du Code d’instruction criminelle. Elle permet de signer un pourvoi et d’assurer une défense devant la Cour de cassation, plus haute juridiction du pays.',
    ],
    situations: ['Citation à comparaître', 'Audition par la police ou le juge d’instruction', 'Constitution de partie civile', 'Pourvoi en cassation en matière pénale'],
    lieux: ['Services de police et juge d’instruction', 'Chambre du conseil', 'Chambre des mises en accusation', 'Tribunal correctionnel', 'Cour d’appel', 'Tribunal de l’application des peines', 'Cour de cassation'],
  },
  {
    id: 'famille', nom: 'Droit de la famille', court: 'Famille', // famille.html + accueil
    resume: 'Divorce, garde d’enfant, succession, jeunesse.',
    texte: [
      'Je pratique avec passion le droit de la famille et de la jeunesse.',
      'L’intervention de l’avocat en ces matières est bien souvent essentielle pour, selon les cas, dégager des accords profitables à tous, ou porter la voix d’un père, d’une mère ou de grands-parents face à une situation vécue comme injuste.',
      'J’interviens devant toutes les juridictions compétentes, ainsi que devant le Service de l’aide à la jeunesse (SAJ) et le Service de la protection de la jeunesse (SPJ).',
    ],
    situations: ['Divorce', 'Garde d’enfant', 'Succession', 'Famille et jeunesse'],
    lieux: ['Tribunal de la famille, chambre de règlement amiable', 'Tribunal de la famille, chambre contentieuse', 'Tribunal de la jeunesse, section protectionnelle', 'SAJ et SPJ'],
  },
  {
    id: 'civil', nom: 'Droit civil et droit des biens', court: 'Civil et biens', // civil.html
    resume: 'Voisinage, factures impayées, contrat de bail.',
    texte: [
      'Problème de voisinage, factures impayées, problème de contrat de bail : je vous assiste à tous les stades de la procédure, de la mise en demeure jusqu’au procès.',
      'J’interviens également à vos côtés lors des vues des lieux et peux me rendre sur place avant toute procédure, afin de vous conseiller sur l’opportunité d’introduire ou non une action.',
    ],
    situations: ['Problèmes de voisinage', 'Factures impayées', 'Contrat de bail', 'Contestation de facture'],
    lieux: ['Sur place, avant toute procédure', 'La mise en demeure', 'La vue des lieux', 'Le procès'],
  },
  {
    id: 'etrangers', nom: 'Droit des étrangers', court: 'Étrangers', // etranger.html + accueil
    resume: 'Régularisation, regroupement familial, mariage et divorce.',
    texte: [
      'Mon engagement aux côtés des personnes m’a amené à pratiquer très tôt le droit des étrangers au sens large.',
      'J’accompagne mes clients dans les procédures de régularisation, à l’exception des demandes d’asile, ainsi que dans des problématiques liées au mariage et au divorce.',
    ],
    situations: ['Régularisation (hors demandes d’asile)', 'Regroupement familial', 'Mariage et divorce'],
    lieux: ['La procédure de régularisation'],
  },
  {
    id: 'roulage', nom: 'Droit de la circulation routière', court: 'Roulage', // circulation.html
    resume: 'Excès de vitesse, ivresse, feu rouge, accident de la route.',
    texte: [
      'Vous êtes cité devant le Tribunal de police pour un excès de vitesse, pour avoir conduit en état d’ivresse, pour avoir grillé un feu rouge ?',
      'J’assure votre défense en prenant d’abord contact avec votre assurance : elle comprend souvent une protection juridique qui peut prendre en charge vos frais d’avocat.',
      'Vous êtes victime d’un accident de la route : je vous assiste dans la procédure d’indemnisation de votre dommage.',
    ],
    situations: ['Excès de vitesse', 'Conduite en état d’ivresse', 'Feu rouge', 'Victime d’un accident de la route'],
    lieux: ['Tribunal de police'],
  },
  {
    id: 'autres', nom: 'Autres matières, à titre occasionnel', court: 'Autres', // autres.html
    resume: 'Droit social et droit commercial.',
    texte: [
      'Je pratique de manière occasionnelle d’autres matières comme le droit social (recours contre une décision de remise au travail de la mutuelle, accident du travail) et le droit commercial (récupération de créances).',
    ],
    situations: ['Remise au travail par la mutuelle', 'Accident du travail', 'Récupération de créances'],
    lieux: ['Le recours contre la décision de la mutuelle'],
  },
];

/** Le rôle : devant qui, et dans quelle matière. Uniquement des lieux cités par le cabinet. */
export const role = [
  { lieu: 'Tribunal de police', art: 'devant le', m: 'roulage', objet: 'Excès de vitesse, ivresse, feu rouge' },
  { lieu: 'Tribunal de la famille', art: 'devant le', m: 'famille', objet: 'Chambre contentieuse, chambre de règlement amiable' },
  { lieu: 'Tribunal de la jeunesse', art: 'devant le', m: 'famille', objet: 'Section protectionnelle' },
  { lieu: 'SAJ', art: 'devant le', m: 'famille', objet: 'Service de l’aide à la jeunesse' },
  { lieu: 'SPJ', art: 'devant le', m: 'famille', objet: 'Service de la protection de la jeunesse' },
  { lieu: 'Juge d’instruction', art: 'devant le', m: 'penal', objet: 'Auditions, procédure Salduz' },
  { lieu: 'Chambre du conseil', art: 'devant la', m: 'penal', objet: 'Juridiction d’instruction' },
  { lieu: 'Chambre des mises en accusation', art: 'devant la', m: 'penal', objet: 'Juridiction d’instruction' },
  { lieu: 'Tribunal correctionnel', art: 'devant le', m: 'penal', objet: 'Délits et crimes, partie civile' },
  { lieu: 'Cour d’appel', art: 'devant la', m: 'penal', objet: 'Appel en matière pénale' },
  { lieu: 'Tribunal de l’application des peines', art: 'devant le', m: 'penal', objet: 'Exécution de la peine' },
  { lieu: 'Cour de cassation', art: 'devant la', m: 'penal', objet: 'Pourvoi pénal, attestation de l’article 425' },
];

export const avocat = {
  prenom: 'Pierre', nom: 'Lothe', titre: 'Avocat au barreau de Namur', // apropos.html
  serment: '16 octobre 2009', tableau: '16 octobre 2012',
  formation: ['Master en droit, UCLouvain (2009)', 'Formation à la cassation en matière pénale ; attestation de l’article 425 du Code d’instruction criminelle depuis le 22 janvier 2016'],
  parcours: [
    ['2009', 'Diplôme de l’UCL et prestation de serment'],
    ['2010 à 2012', 'Délégué des stagiaires auprès de la Commission du stage'],
    ['2011 à 2013', 'Commissaire de la Conférence du Jeune Barreau de Namur'],
    ['2013 à 2015', 'Président de la Conférence du Jeune Barreau de Namur'],
    ['2016 à 2020', 'Conseiller de l’Ordre des avocats du barreau de Namur'],
    ['2020 à 2024', 'Vice-président du Bureau d’aide juridique'],
    ['2021 à 2025', 'Conseiller de l’Ordre des avocats du barreau de Namur'],
    ['2022 à 2024', 'Président de la Commission du stage'],
    ['2024 à 2026', 'Président du Bureau d’aide juridique'],
    ['2025', 'Orateur de rentrée'],
  ],
};
// Master : « Titulaire d’un master en droit de l’UCL » (apropos.html).
avocat.formation[0] = 'Master en droit, UCL (2009)';

export const honoraires = { // honoraire.html (référence « art. 459 » erronée non reprise)
  principe: 'L’avocat fixe librement le montant de ses honoraires et a le devoir de le faire avec une juste modération.',
  couvre: 'Ils rémunèrent les prestations et devoirs accomplis : consultations, entretiens téléphoniques, réunions, expertises, étude du dossier, recherches, préparation des notes d’audience, requêtes, citations, conclusions et autres actes de procédure, comparution aux audiences, plaidoiries, démarches habituelles, rédaction de courriers.',
  definition: 'Les frais et honoraires sont définis avec le client à chaque ouverture de dossier.',
  taux: 'Le tarif horaire médian est de 110 € par heure de travail ; il est adapté en fonction de la matière, en tenant compte de la situation financière du client.',
  convention: 'Une convention de frais et honoraires est présentée à la signature après le premier entretien. Elle constitue le contrat qui régit les relations entre l’avocat et son client.',
  assurance: 'Dans certaines matières, comme la circulation routière, le client bénéficie souvent d’une assurance protection juridique qui peut prendre en charge les frais et honoraires de l’avocat.',
  tva: 'Depuis le 1er janvier 2014, les frais et honoraires d’avocat sont soumis à la TVA au taux de 21 %.',
};

export const aide = { // aide.html (seuils de 2017 non repris)
  citation: 'J’accepte les dossiers sous le couvert de l’aide juridique, le pro deo. Je considère en effet qu’il est de l’honneur du Barreau que de défendre toutes les catégories de population.',
  documents: ['Une composition de ménage de moins de 2 mois', 'La preuve des revenus des trois derniers mois de toutes les personnes majeures figurant sur la composition de ménage', 'Les derniers avertissements-extraits de rôle de toutes les personnes majeures figurant sur la composition de ménage', 'En cas d’absence de revenu, une attestation du CPAS et de l’ONEM précisant que la personne ne bénéficie pas du revenu d’intégration sociale ou d’allocations de chômage'],
};

export const paroles = {
  ecoute: 'Je mets l’écoute au centre de ma pratique professionnelle.',
  suite: 'Il m’apparaît essentiel de prendre le temps de discuter et de comprendre les enjeux de chaque dossier, les demandes et les envies du client, le tout en respectant le principe cardinal de l’indépendance de l’avocat.',
};
