// Contenu du Bord’O (Wépion, Namur). Sources : data/restaurants/bord-o-wepion/{donnees.json,dossier.md}, relevé du 17/12/2026.
// Hypothèses (voir RAPPORT.md) :
//  - adresse : n° 29 (site du client) ; restaurants.json porte le n° 27. Non corrigé, signalé.
//  - téléphone : 081/812 229 (site du client) ; restaurants.json porte +32 483 16 36 71. Non corrigé, signalé.
//  - réservation : lien du site client (aurorarestaurant.pro), « à confirmer » dans le dossier.
//  - la page Facebook connue est celle de l’ancienne enseigne : non reprise. Instagram : inconnu.
//  - aucune équipe, aucun avis, aucune distinction : rien d’inventé. Le jeu de mots « bord d’eau » est une lecture du nom.
const NB = '\u00a0';

export const site = {
  nom: 'Bord’O',
  baseline: 'Une brasserie nouvelle génération',
  description: 'Bord’O, brasserie nouvelle génération sur les quais de Wépion, à Namur : cuisine française aux influences du monde, terrasse et vue sur la Meuse. Ouvert 7 jours sur 7.',
  adresse: { rue: 'Rue Adrien de Prémorel', numero: '29', cp: '5100', commune: 'Wépion (Namur)', pays: 'BE' },
  telephoneLisible: `081${NB}/${NB}812${NB}229`,
  telephoneHref: 'tel:+3281812229',
  telephoneIntl: '+32 81 81 22 29',
  email: 'brasserie@bord-o.be',
  reservationUrl: 'https://aurorarestaurant.pro/r/bord-o-1w00',
  siteClient: 'https://www.bord-o.be',
  planUrl: 'https://www.openstreetmap.org/search?query=Rue%20Adrien%20de%20Pr%C3%A9morel%2029%2C%205100%20Namur',
  credit: 'Photos : Bord’O',
} as const;

/** Horaires affichés : la cuisine, du lundi au samedi puis le dimanche. */
export const horaires = [
  { jours: 'Du lundi au samedi', heures: [`12${NB}h à 14${NB}h${NB}30`, `18${NB}h${NB}30 à 22${NB}h${NB}30`] },
  { jours: 'Dimanche et jours fériés', heures: [`12${NB}h à 22${NB}h${NB}30, cuisine en continu`] },
] as const;
export const horaireNote = 'La brasserie reste ouverte toute la journée pour un verre ou un dessert.';

/** schema.org : 0 = dimanche. */
export const ouvertureJsonLd = [
  { dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '12:00', closes: '14:30' },
  { dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '18:30', closes: '22:30' },
  { dayOfWeek: ['Sunday'], opens: '12:00', closes: '22:30' },
];

export const signatures = [
  { nom: 'Tartare Signature', desc: 'Bœuf relevé, brioche dorée, crème truffée, pickles d’oignon, cheveux d’ange.', prix: 8, note: 'la pièce', photo: 'tartine' },
  { nom: 'Os à moelle', desc: 'Pleurotes poêlés et pain toasté.', prix: 21, photo: 'apero' },
  { nom: 'Ris de veau', desc: 'Purée de butternut fumée, légumes du moment, pickles.', prix: 39, photo: 'sombre' },
  { nom: 'Côte à l’os limousine', desc: 'Pomme de terre rissolée et os à moelle, pour deux.', prix: 85, note: 'pour 2 personnes', photo: 'fourchette' },
  { nom: 'La Bouillabaisse', desc: 'Pêche du jour, jus façon bouillabaisse, pain toasté.', prix: 32, photo: 'riz' },
] as const;

export const plateaux = [
  { nom: 'L’Écailler', prix: 35, desc: 'Six huîtres Cancale Céline n°3, deux plates de Zélande, crevettes royales, bulots, bigorneaux.' },
  { nom: 'Le Royal', prix: 62, desc: 'L’Écailler, plus deux Gillardeau n°4 et un tourteau entier.' },
  { nom: 'Le Prestige', prix: 85, desc: 'Le Royal, plus un homard entier, un demi-tourteau et davantage de crevettes.' },
] as const;
export const ecaillerPeriode = 'du 5 décembre au 1er janvier';

export const menuEnfants = [
  { nom: 'Hamburger frites', prix: 13 },
  { nom: 'Steak frites', prix: 14 },
  { nom: 'Coquillettes jambon crème', prix: 12 },
  { nom: 'Boulettes sauce tomate', prix: 12 },
] as const;

export const services = [
  'Terrasse sur les quais',
  'Ponton privé : on peut venir par la Meuse',
  'Parking public',
  'Plain-pied, toilettes PMR',
  'WIFI',
  'Plats végétariens, menu enfants',
  'Visa, MasterCard, Maestro, Bancontact',
] as const;

/** Histoire : 60 à 120 mots, faits du site du client uniquement. */
export const histoire = {
  titre: 'Un lieu au bord de l’eau, tenu par Semih.',
  paragraphes: [
    'Derrière Bord’O, il y a Semih, un passionné de cuisine et d’accueil qui a fait le pari d’un lieu chaleureux et raffiné sur les quais de Wépion.',
    'La salle est lumineuse, l’architecture moderne ; depuis les tables on voit la Meuse et, plus loin, le château de Dave. La carte mêle classiques de brasserie et influences méditerranéennes, asiatiques ou orientales, avec des produits frais et des plats faits maison.',
    'La cuisine tourne sept jours sur sept, et la maison reste ouverte toute la journée pour un verre ou un dessert.',
  ],
} as const;

export const equipe = [
  { nom: 'Semih', role: 'Patron, porteur du projet', placeholder: false },
] as const;
