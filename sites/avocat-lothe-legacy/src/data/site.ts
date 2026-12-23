// Toutes les données viennent de data/avocats/avocat-lothe/ (donnees.json, dossier.md).
// Aucun téléphone : le numéro du site d'origine et celui de la BCE se contredisent.
export const cabinet = {
  nom: 'Pierre Lothe, avocat',
  societe: 'SRL « LOTHE Pierre, avocat »',
  bce: '0770.266.706',
  tva: 'BE 0770.266.706',
  geo: { lat: 50.47205, lon: 4.85264 },
  rue: 'Rue Fernand Danhaive 6',
  ville: '5002 Saint-Servais (Namur)',
  email: 'p.lothe@avocat.be',
  horaires: { jours: 'Du lundi au vendredi', heures: 'de 9 h 00 à 18 h 00' },
  itineraire: 'https://www.google.com/maps/search/?api=1&query=Rue+Fernand+Danhaive+6%2C+5002+Namur',
};

export const nav = [
  { href: '', label: 'Accueil' },
  { href: 'a-propos/', label: 'À propos' },
  { href: 'matieres/', label: 'Matières' },
  { href: 'aide-juridique/', label: 'Aide juridique' },
  { href: 'honoraires/', label: 'Honoraires' },
  { href: 'contact/', label: 'Contact' },
];

export interface Matiere { slug: string; nom: string; resume: string; texte: string[]; liste?: string[] }

export const matieres: Matiere[] = [
  { slug: 'droit-penal', nom: 'Droit pénal', resume: 'Défense devant les juridictions pénales, auditions, partie civile, cassation pénale.',
    texte: [
      'Le droit pénal est une matière éminemment sensible, où les enjeux sont particulièrement importants.',
      'J’assure votre défense si vous êtes cité à comparaître devant les juridictions pénales : Tribunal correctionnel, Tribunal de l’application des peines, Cour d’appel.',
      'Je traite également les phases d’information et d’instruction du dossier, notamment en vous assistant lors des interrogatoires devant les services de police et les juges d’instruction (procédure Salduz) et devant les juridictions d’instruction (chambre du conseil et chambre des mises en accusation).',
      'Je vous assiste également si vous souhaitez vous constituer partie civile, car vous estimez subir un dommage du fait d’une infraction réprimée par la loi pénale (vol, violences, menaces), à tous les stades de la procédure.',
      'J’ai suivi la formation relative à la cassation en matière pénale et je dispose, depuis le 22 janvier 2016, de l’attestation requise par l’article 425 du Code d’instruction criminelle pour signer un pourvoi devant la Cour de cassation.',
    ] },
  { slug: 'droit-de-la-famille', nom: 'Droit de la famille', resume: 'Famille et jeunesse : divorce, garde d’enfant, succession.',
    texte: [
      'Je pratique avec passion le droit de la famille et de la jeunesse.',
      'L’intervention de l’avocat en ces matières est bien souvent essentielle pour, selon les cas, dégager des accords profitables à tous, ou porter la voix d’un père, d’une mère ou de grands-parents face à une situation vécue comme injuste.',
      'J’interviens devant les juridictions et services compétents :',
    ],
    liste: ['Tribunal de la famille, chambre contentieuse', 'Tribunal de la famille, chambre de règlement amiable', 'Tribunal de la jeunesse, section protectionnelle', 'Service de l’aide à la jeunesse (SAJ)', 'Service de la protection de la jeunesse (SPJ)'] },
  { slug: 'droit-civil-et-droit-des-biens', nom: 'Droit civil et droit des biens', resume: 'Voisinage, factures impayées, contrat de bail.',
    texte: [
      'Problème de voisinage, factures impayées, problème de contrat de bail.',
      'Je vous assiste à tous les stades de la procédure, de la mise en demeure jusqu’au procès.',
      'J’interviens également à vos côtés lors des vues des lieux et je peux me rendre sur place avant toute procédure afin de vous conseiller sur l’opportunité d’introduire ou non une action.',
    ] },
  { slug: 'droit-des-etrangers', nom: 'Droit des étrangers', resume: 'Régularisation (hors demandes d’asile), regroupement familial, mariage et divorce.',
    texte: [
      'Mon engagement aux côtés des personnes m’a amené à pratiquer très tôt le droit des étrangers au sens large.',
      'J’accompagne mes clients dans les procédures de régularisation, à l’exception des demandes d’asile, ainsi que dans des problématiques liées au mariage et au divorce.',
    ] },
  { slug: 'droit-de-la-circulation-routiere', nom: 'Droit de la circulation routière', resume: 'Tribunal de police, accident de la route.',
    texte: [
      'Vous êtes cité devant le Tribunal de police pour un excès de vitesse, pour avoir conduit en état d’ivresse, pour avoir grillé un feu rouge ?',
      'J’assure votre défense en prenant préalablement contact avec votre assurance, laquelle comprend souvent une protection juridique qui peut prendre en charge vos frais d’avocat.',
      'Vous êtes victime d’un accident de la route : je vous assiste dans la procédure relative à la réparation de votre dommage.',
    ] },
  { slug: 'autres-matieres', nom: 'Autres matières', resume: 'À titre occasionnel : droit social, droit commercial.',
    texte: ['Je pratique de manière occasionnelle d’autres matières :'],
    liste: ['Droit social : recours contre une décision de remise au travail de la mutuelle, accident du travail', 'Droit commercial : récupération de créances'] },
];

export const parcours: [string, string][] = [
  ['2009', 'Diplôme en droit de l’UCL et prestation de serment'],
  ['2010 à 2012', 'Délégué des stagiaires auprès de la Commission du stage'],
  ['2011 à 2013', 'Commissaire de la Conférence du Jeune Barreau de Namur'],
  ['2013 à 2015', 'Président de la Conférence du Jeune Barreau de Namur'],
  ['2016 à 2020', 'Conseiller de l’Ordre des avocats du barreau de Namur'],
  ['2020 à 2024', 'Vice-président du Bureau d’aide juridique'],
  ['2021 à 2025', 'Conseiller de l’Ordre des avocats du barreau de Namur'],
  ['2022 à 2024', 'Président de la Commission du stage'],
  ['2024 à 2026', 'Président du Bureau d’aide juridique'],
  ['2025', 'Orateur de rentrée'],
];
