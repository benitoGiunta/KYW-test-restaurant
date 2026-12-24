// Contenu du cabinet : data/avocats/avocat-brion/ (donnees.json, dossier.md, site-actuel/textes/). Aucun contenu inventé.
// Adresse : unité d'établissement BCE depuis le 01/03/2025 (le site actuel publie encore une autre adresse).

export const cabinet = {
  nom: 'Yvon Brion',
  marque: 'BRION',
  titre: 'Avocat au barreau de Namur',
  barreau: 'Namur',
  commune: 'Namur',
  adresse: { rue: 'Chaussée de Charleroi 63/002', cp: '5000', commune: 'Namur' },
  telephone: '081/73.68.78',
  gsm: '0475/28.62.78',
  fax: '081/73.40.31',
  emails: ['info@avocat-brion.be', 'yb@avocat-brion.be'],
  email: 'info@avocat-brion.be',
  bce: '0818.343.765',
  accroche: 'Une relation basée sur l’écoute, la confiance et l’efficacité',
  inscription: 1971,
  formation: 'Docteur en droit, université de Leuven, 1971',
  langues: ['français'],
};

export interface Matiere {
  id: string; nom: string; court: string; prediction: boolean;
  /** Phrase de l'affiche : texte du cabinet (famille, divorce) ou information générale en droit belge. */
  affiche: string;
  /** Vide : pas de page de matière (dossier : pages détaillées pour famille et divorce seulement). */
  paragraphes: string[];
}

export const matieres: Matiere[] = [
  { id: 'famille', nom: 'Droit de la famille', court: 'Famille', prediction: true,
    affiche: 'La filiation, l’autorité parentale, l’hébergement des enfants et les obligations alimentaires.',
    paragraphes: ['En droit de la famille, la collaboration entre parents est recommandée, notamment par la médiation, de plus en plus préconisée par les juges de la famille pour tenter de résoudre les conflits.'] },
  { id: 'divorce', nom: 'Droit du divorce', court: 'Divorce', prediction: true,
    affiche: 'La décision d’introduire une procédure de divorce est toujours une démarche difficile à engager.',
    paragraphes: ['Que ce soit à l’amiable ou par voie contentieuse, le divorce est introduit devant le tribunal de la famille compétent.',
      'Le droit belge connaît deux voies : le divorce par consentement mutuel, lorsque les époux s’accordent sur le principe et sur les conséquences, et le divorce pour désunion irrémédiable.'] },
  { id: 'penal', nom: 'Droit pénal', court: 'Pénal', prediction: true,
    affiche: 'Les infractions, les peines et la procédure devant les juridictions pénales.',
    paragraphes: [] },
  { id: 'etrangers', nom: 'Droit des étrangers', court: 'Étrangers', prediction: false,
    affiche: 'L’accès au territoire, le séjour, l’établissement et l’éloignement des étrangers.',
    paragraphes: [] },
  { id: 'succession', nom: 'Droit des successions', court: 'Successions', prediction: false,
    affiche: 'La transmission du patrimoine d’une personne à son décès.',
    paragraphes: [] },
  { id: 'jeunesse', nom: 'Droit de la jeunesse', court: 'Jeunesse', prediction: false,
    affiche: 'La situation des mineurs et les mesures prises à leur égard.',
    paragraphes: [] },
  { id: 'roulage', nom: 'Droit du roulage', court: 'Roulage', prediction: false,
    affiche: 'Les règles de la circulation routière et les infractions à ces règles.',
    paragraphes: [] },
  { id: 'saisies', nom: 'Droit des saisies', court: 'Saisies', prediction: false,
    affiche: 'Les biens d’un débiteur placés sous main de justice, dans les formes prévues par la loi.',
    paragraphes: [] },
  { id: 'assurances', nom: 'Droit des assurances et responsabilités', court: 'Assurances', prediction: false,
    affiche: 'La réparation d’un dommage et la prise en charge par une assurance.',
    paragraphes: [] },
  { id: 'recouvrement', nom: 'Recouvrement de créances', court: 'Recouvrement', prediction: false,
    affiche: 'Obtenir le paiement d’une somme due, à l’amiable ou en justice.',
    paragraphes: [] },
];

/** La relation avec le client : page « Le cabinet » du site actuel. */
export const relation = [
  { titre: 'En concertation', texte: 'Les décisions se prennent en concertation avec vous.' },
  { titre: 'Avec votre accord', texte: 'Les actes de procédure sont accomplis après votre validation.' },
  { titre: 'Au courant', texte: 'Vous êtes tenu régulièrement au courant de l’état d’avancement de votre dossier.' },
  { titre: 'Protection juridique', texte: 'Avant toute démarche, Maître Brion examine avec vous l’intervention éventuelle de votre assurance protection juridique et se charge des mesures à prendre pour l’obtenir.' },
];

export const territoire = 'Le cabinet intervient devant les tribunaux en Belgique et peut également vous représenter en France et au Grand-Duché de Luxembourg.';

/** Page « Déontologie » du site actuel, résumée. */
export const principes = [
  { titre: 'Indépendance', texte: 'Votre avocat vous conseille et vous défend librement, sans se laisser guider par un autre souci que celui de votre intérêt légitime et de la justice.' },
  { titre: 'Loyauté', texte: 'La profession d’avocat est fondée sur la loyauté.' },
  { titre: 'Secret professionnel', texte: 'De par la loi, votre avocat est tenu au secret professionnel. Pour bien vous défendre, il doit être pleinement informé.' },
];

export const mentions = {
  ordre: 'Ordre des avocats du barreau de Namur, Ordre des barreaux francophones et germanophone (AVOCATS.BE)',
  deontologie: 'https://avocats.be/deontologie',
};

export const description = `${cabinet.nom}, avocat au barreau de Namur depuis ${cabinet.inscription} : famille, divorce, droit pénal et autres matières. Cabinet à Namur.`;
export const adresseLigne = () => `${cabinet.adresse.rue}, ${cabinet.adresse.cp} ${cabinet.adresse.commune}`;
export const telHref = (n: string = cabinet.telephone) => `tel:+32${n.replace(/\D/g, '').slice(1)}`;
