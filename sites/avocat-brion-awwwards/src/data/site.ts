// Sources : data/avocats/avocat-brion/{donnees.json,dossier.md,site-actuel/textes/}. Aucun contenu illustratif.
export const cabinet = {
  nom: 'Yvon Brion',
  marque: 'Yvon Brion, avocat à Namur',
  url: 'https://kyw-test-restaurant.vercel.app',
  barreau: 'Namur', // le-cabinet.txt
  // BCE, unité d'établissement depuis le 01/03/2025 (le site du cabinet donne encore l'ancienne adresse).
  rue: 'Chaussée de Charleroi 63/002', cp: '5000', commune: 'Namur',
  tel: '081/73.68.78', telHref: 'tel:+3281736878', // contact.txt
  gsm: '0475/28.62.78', gsmHref: 'tel:+32475286278', // contact.txt
  fax: '081/73.40.31', // contact.txt
  email: 'info@avocat-brion.be', emailPerso: 'yb@avocat-brion.be', // contact.txt
  bce: '0818.343.765', // BCE
  devise: 'Une relation basée sur l’écoute, la confiance et l’efficacité', // accueil.txt
  carte: 'https://www.google.com/maps/search/?api=1&query=Chauss%C3%A9e+de+Charleroi+63%2C+5000+Namur',
};

// le-cabinet.txt
export const avocat = {
  nom: 'Yvon Brion', initiales: 'YB',
  parcours: [
    { annee: '1971', fait: 'Docteur en droit, université de Leuven' },
    { annee: '1971', fait: 'Entrée au barreau de Namur' },
  ],
};

// Les trois engagements de conduite du dossier, repris de le-cabinet.txt.
export const fil = [
  { titre: 'Décider ensemble', texte: 'Les décisions se prennent en concertation avec vous.' },
  { titre: 'Valider avant d’agir', texte: 'Les actes de procédure sont accomplis après votre validation.' },
  { titre: 'Suivre le dossier', texte: 'Vous êtes tenu régulièrement au courant de son état d’avancement.' },
];

// Domaines de prédilection (le-cabinet.txt) ; textes de famille et divorce repris de accueil.txt.
export const predilection = [
  { id: 'famille', nom: 'Droit de la famille', texte: 'La collaboration entre parents est recommandée, notamment par la médiation, de plus en plus préconisée par les juges aux affaires familiales pour tenter de résoudre les conflits.', situations: [] as string[] },
  { id: 'divorce', nom: 'Droit du divorce', texte: 'Introduire une procédure de divorce est toujours une démarche difficile. À l’amiable ou par voie contentieuse, le divorce est introduit devant le Tribunal de la famille et de la jeunesse compétent.', situations: ['Divorce à l’amiable', 'Divorce par voie contentieuse'] },
  { id: 'penal', nom: 'Droit pénal', texte: null, situations: ['Vous avez reçu une citation à comparaître au tribunal'] },
];
export const autres = [
  { id: 'etrangers', nom: 'Droit des étrangers' },
  { id: 'successions', nom: 'Droit des successions' },
  { id: 'jeunesse', nom: 'Droit de la jeunesse' },
  { id: 'roulage', nom: 'Droit du roulage (circulation routière)' },
  { id: 'saisies', nom: 'Droit des saisies' },
  { id: 'assurances', nom: 'Assurances et responsabilités' },
  { id: 'recouvrement', nom: 'Recouvrement de créances' },
];

export const territoire = 'Le cabinet n’a pas de limite géographique. Il intervient devant les tribunaux en Belgique et peut aussi vous représenter en France et au Grand-Duché de Luxembourg.';
export const protection = 'Avant toute démarche, Me Brion examine avec vous la prise en charge éventuelle des frais par votre assurance protection juridique et se charge des mesures à prendre pour l’obtenir.';
export const miseEnGarde = 'N’indiquez pas ici d’informations confidentielles : décrivez brièvement l’objet de votre demande, le cabinet vous recontacte.';

// deontologie.txt (résumé fidèle)
export const principes = [
  { nom: 'L’indépendance', texte: 'Votre avocat vous conseille et vous défend librement, sans autre souci que votre intérêt légitime et la justice. Il lui est interdit d’intervenir en situation de conflit d’intérêts.' },
  { nom: 'La loyauté', texte: 'La profession repose sur la loyauté. Elle demande de respecter les devoirs de la justice et de la morale et de s’abstenir de tout comportement qui porterait atteinte à l’honneur de la profession.' },
  { nom: 'Le secret professionnel', texte: 'La loi oblige votre avocat au secret. La correspondance entre lui et vous est confidentielle et, sauf de rares exceptions, elle ne peut être produite en justice. Vous pouvez vous confier, car pour bien vous défendre, il doit être pleinement informé.' },
];

export const photo = { alt: 'La Meuse à Namur, le pont de Jambes, les façades du quai et la citadelle.', legende: 'Namur : la Meuse, le pont de Jambes et la citadelle.', credit: 'Source : site du cabinet, auteur non précisé.' };
