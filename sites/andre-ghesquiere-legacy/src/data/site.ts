// Source : data/avocats/andre-ghesquiere/ (donnees.json, dossier.md). Rien d'inventé.
// Adresse : 343 boîte 4 (BCE et annuaire) ; agrément de médiation : matière familiale (annuaire). Voir ETAT.md.
export const u = (p = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${p.replace(/^\//, '')}`;

export const nom = 'Julie André et Blaise Ghesquiere';
export const fixe = { href: 'tel:+3281313913', txt: '081\u00a0313\u00a0913' };
export const email = 'info@andre-ghesquiere.be';
export const adresse = { rue: 'Chaussée de Dinant 343, boîte 4', ville: '5000 Namur' };
export const itineraire =
  'https://www.openstreetmap.org/search?query=Chauss%C3%A9e%20de%20Dinant%20343%2C%205000%20Namur';
export const barreau = 'barreau de Namur-Dinant';
export const code = 'https://avocats.be/deontologie';
export const aide = 'https://avocats.be/aide-juridique';

export const presentation =
  'Situé à Namur et fondé en 2003, notre cabinet a la vocation d’assurer la prise en charge personnalisée de votre défense juridique dans le respect, l’écoute et la transparence.';

export const horaires = [
  { jours: 'Du lundi au vendredi', heures: ['9\u00a0h à 12\u00a0h\u00a030', '14\u00a0h à 17\u00a0h'], ferme: false },
  { jours: 'Samedi et dimanche', heures: ['Fermé'], ferme: true },
];

export const avocats = [
  {
    id: 'julie-andre',
    nom: 'Julie André',
    qualite: 'Avocate au barreau de Namur-Dinant',
    tel: { href: 'tel:+32485740537', txt: '0485\u00a074\u00a005\u00a037' },
    joindre: 'La joindre directement',
    bce: '0817.612.901',
    langue: 'Français',
    bio: [
      'Licenciée en droit de l’U.C.L., Me\u00a0André est avocate à Namur depuis 2001.',
      'Ses matières de prédilection sont le droit de la jeunesse et de la famille, le droit patrimonial et le droit pénal.',
      'Elle est aussi avocate en droit collaboratif et médiateur agréé par la Commission Fédérale de Médiation en matière familiale.',
    ],
  },
  {
    id: 'blaise-ghesquiere',
    nom: 'Blaise Ghesquiere',
    qualite: 'Avocat au barreau de Namur-Dinant',
    tel: { href: 'tel:+32475965471', txt: '0475\u00a096\u00a054\u00a071' },
    joindre: 'Le joindre directement',
    bce: '0817.575.188',
    langue: 'Français',
    bio: [
      'Diplômé en histoire et en philosophie de l’U.C.L. et en droit de l’U.L.B., Me\u00a0Ghesquiere est avocat à Namur depuis 1997.',
      'Il s’intéresse particulièrement au droit de l’internement, au droit pénal et au droit de la jeunesse.',
    ],
  },
];

const deux = 'Julie André et Blaise Ghesquiere';
export const matieres = [
  { nom: 'Droit de la famille', qui: deux },
  { nom: 'Droit de la jeunesse', qui: deux },
  { nom: 'Droit pénal', qui: deux },
  { nom: 'Circulation routière', qui: deux },
  { nom: 'Droit patrimonial', qui: 'Julie André' },
  { nom: 'Droit de l’internement', qui: 'Blaise Ghesquiere' },
  { nom: 'Médiation', qui: 'Julie André, médiateur agréé en matière familiale' },
  { nom: 'Droit collaboratif', qui: 'Julie André' },
];
