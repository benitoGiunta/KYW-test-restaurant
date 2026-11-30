// Données réelles : data/restaurants/kolanta/ (donnees.json, dossier.md, site-actuel/). Rien d'inventé.
import carte from './carte.json';

export { carte };
export const nbsp = ' ';

export const resto = {
  nom: 'Ko Lanta',
  baseline: 'Restaurant thaïlandais, asian fusion',
  rue: 'Chaussée de Dinant 717',
  ville: '5100 Wépion',
  repere: 'Derrière le centre médical, en face du club nautique, côté Meuse',
  tel: '081 13 88 53',
  telHref: 'tel:+3281138853',
  // Coordonnées lues dans l'iframe Google Maps du site d'origine (contact.php).
  carteUrl: 'https://www.google.com/maps/search/?api=1&query=50.4296096,4.8633565',
  facebook: 'https://www.facebook.com/profile.php?id=61562111467408',
  instagram: 'https://www.instagram.com/restaurant.kolantanamur/',
  tiktok: 'https://www.tiktok.com/@restaurantkolanta',
  tva: 'BE0476431534',
  cuisine: 'Thaïlandaise, asiatique, options végétariennes',
  services: 'Climatisation',
  paiement: 'Visa, Mastercard, Bancontact, espèces',
};

export const jours = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];
export const horaires = jours.map((j) => ({ jour: j, ferme: j === 'Mardi', midi: '12 h 00 à 14 h 30', soir: '18 h 30 à 22 h 30' }));

export const euro = (n: number) => `${n.toFixed(2).replace('.', ',')}${nbsp}€`;

// Photos du client (public/photos) : fichier sans suffixe, largeurs WebP, taille, alt = ce que montre la photo.
export const photos: Record<string, { f: string; l: number[]; w: number; h: number; alt: string; leg?: string }> = {
  canard: { f: '15-plat-canard-orange', l: [800, 1600], w: 1600, h: 1003, alt: 'Canard aux tranches d’orange, sauce servie dans un pot' },
  boeuf: { f: '14-plat-saute-boeuf', l: [720, 1440], w: 1440, h: 1800, alt: 'Sauté de viande et légumes, fleur comestible, thé glacé', leg: 'Sauté de viande et légumes, thé glacé.' },
  salle: { f: '03-salle-baie-vitree', l: [540, 1080], w: 1080, h: 1350, alt: 'La salle et sa grande baie vitrée donnant sur la verdure', leg: 'La salle, côté baie vitrée.' },
  salle1: { f: '01-salle-tables-statue', l: [720, 1440], w: 1440, h: 1800, alt: 'Tables en bois et fauteuils en cuir, une statue thaïlandaise au fond', leg: 'Tables en bois, fauteuils en cuir, statue au fond.' },
  banquette: { f: '02-salle-banquette', l: [540, 1080], w: 1080, h: 1350, alt: 'Rangée de tables le long de la banquette', leg: 'Les tables le long de la banquette.' },
  ronde: { f: '04-salle-table-ronde', l: [540, 1080], w: 1080, h: 1350, alt: 'Table ronde près de la baie vitrée', leg: 'Une table ronde près de la baie vitrée.' },
  facade: { f: '05-facade-entree', l: [500, 1000], w: 1000, h: 1333, alt: 'Entrée en pierre surmontée de l’enseigne Ko Lanta', leg: 'L’entrée, en pierre, sous l’enseigne.' },
  repere: { f: '06-enseigne-centre-paramedical', l: [500, 1000], w: 1000, h: 1333, alt: 'Panneaux de la rue : centre paramédical de Wépion et enseigne Ko Lanta', leg: 'Le panneau dans la rue, à côté du centre paramédical.' },
  enseigne: { f: '07-enseigne-ko-lanta', l: [540, 1080], w: 1080, h: 1350, alt: 'Enseigne dorée Ko Lanta, restaurant thaïlandais asian fusion', leg: 'L’enseigne Ko Lanta.' },
  rouleaux: { f: '08-plat-rouleaux', l: [500, 1000], w: 1000, h: 1333, alt: 'Rouleaux croustillants sur une assiette sombre', leg: 'Rouleaux croustillants.' },
  curry: { f: '09-plat-curry-jaune', l: [500, 1000], w: 1000, h: 1333, alt: 'Curry servi dans une assiette creuse', leg: 'Un curry, en assiette creuse.' },
  padthai: { f: '10-plat-pad-thai', l: [500, 1000], w: 1000, h: 1333, alt: 'Nouilles sautées aux crevettes, d’aspect pad thaï', leg: 'Nouilles sautées aux crevettes.' },
  riz: { f: '11-plat-riz-dessert', l: [500, 1000], w: 1000, h: 1333, alt: 'Plateau avec du riz et des fruits taillés en fleur', leg: 'Riz et fruits taillés en fleur.' },
  scampis: { f: '12-plat-scampis-legumes', l: [500, 1000], w: 1000, h: 1333, alt: 'Scampis sautés aux légumes et au basilic', leg: 'Scampis sautés aux légumes et au basilic.' },
  potage: { f: '13-plat-potage', l: [500, 1000], w: 1000, h: 1333, alt: 'Potage dans un bol, coriandre', leg: 'Un potage à la coriandre.' },
  soupe: { f: '16-plat-soupe-rouge', l: [800, 1600], w: 1600, h: 713, alt: 'Soupe rouge aux crevettes et au citron vert', leg: 'Soupe rouge aux crevettes et au citron vert.' },
};
