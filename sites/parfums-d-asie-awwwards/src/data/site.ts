// Contenu de Parfums d'Asie. Sources : data/restaurants/parfums-d-asie/ (donnees.json, dossier.md, photos/).
// Hypothèses : aucune histoire, équipe, avis ni baseline connus -> aucun n'est affiché (rien d'inventé).
// Parking, accessibilité, nombre de couverts : inconnus, signalés comme « à confirmer ».
// Aucune commande en ligne ni formulaire : réservation par téléphone ou e-mail (liens tel: et mailto:).
export { carte } from './plats';
export type { Plat, Categorie } from './plats';

export const restaurant = {
  nom: 'Parfums d’Asie',
  cuisine: 'Cuisine chinoise et thaïlandaise',
  description: 'Restaurant chinois et thaïlandais rue Patenier, à Namur-Salzinnes : canard laqué pékinois, plats thaïs et 116 plats numérotés.',
  rue: 'Rue Patenier 11',
  cp: '5000',
  commune: 'Namur (Salzinnes)',
  tel: '081 73 88 22',
  telHref: 'tel:+3281738822',
  email: 'parfums.dasie.namur@gmail.com',
  facebook: 'https://www.facebook.com/ParfumDAsieNamur',
  geo: { lat: 50.46412, lon: 4.845711 },
  plan: 'https://www.openstreetmap.org/?mlat=50.46412&mlon=4.845711#map=18/50.46412/4.845711',
  nbPlats: 116,
};

export const horaires = [
  { jours: 'Lundi', midi: '11 h 30 à 14 h 30', soir: '17 h 30 à 23 h' },
  { jours: 'Mardi', midi: 'Fermé (sauf jour férié)', soir: '17 h 30 à 23 h' },
  { jours: 'Mercredi', midi: '11 h 30 à 14 h 30', soir: '17 h 30 à 23 h' },
  { jours: 'Jeudi', midi: '11 h 30 à 14 h 30', soir: '17 h 30 à 23 h' },
  { jours: 'Vendredi', midi: '11 h 30 à 14 h 30', soir: '17 h 30 à 23 h' },
  { jours: 'Samedi', midi: '11 h 30 à 14 h 30', soir: '17 h 30 à 23 h' },
  { jours: 'Dimanche', midi: '11 h 30 à 14 h 30', soir: '17 h 30 à 23 h' },
];

export const menus = [
  { id: 'a', nom: 'Menu A', prix: 14.8, court: 'Par personne', detail: 'Potage piquant ou croquettes de soja au poulet, puis un plat au choix : poulet au curry (31), poulet à l’ananas (34), dés de porc sauce aigre-douce (52) ou chop suey au poulet (100).' },
  { id: 'b', nom: 'Menu B', prix: 16.8, court: 'Par personne', detail: 'Potage maïs et crabe, brochette de porc et loempia, puis un plat au choix : poulet sauce Gon-Bao (32), boulettes de porc façon du chef (54), bœuf aux oignons (55) ou chop suey au bœuf (102).' },
  { id: 'thai', nom: 'Menu thaïlandais', prix: 22, court: 'Par personne', detail: 'Potage piquant aux scampis et à la citronnelle, rouleaux de printemps thaï, puis un plat au choix : canard laqué au curry et noix de coco (45), scampis aux 5 parfums (72A) ou émincé de bœuf aux légumes (59).' },
  { id: 'd', nom: 'Menu D', prix: 40, court: 'Pour deux, minimum deux personnes', detail: 'Potage de raviolis chinois, hors-d’œuvre variés quatre couleurs, puis cinq spécialités à partager : dés de poulet aigre-doux, bœuf sauté sauce pimentée, scampis aux noix de cajou, canard aux champignons parfumés et pousses de bambou, riz sauté cantonnais.' },
];

export const lunch = {
  surPlace: 9,
  emporter: 8,
  plats: ['28', '30', '31', '33', '50', '51', '53', '56', '58', '62', '90', '91', '95', '96', '98'],
  detail: 'Du lundi au vendredi, midi seulement (sauf jours fériés) : un plat au choix parmi quinze numéros.',
};

// Numéros mis en avant à l'accueil (tous réels, tirés de la carte).
export const numerosVedettes = ['31', '55', '45', '100'];

export const photos = {
  hero: { file: '00-hero-salle.jpg', alt: 'La salle vue depuis la vitrine : lanternes rouges ajourées, vases bleus et blancs, banquettes de cuir brun et tables dressées.' },
  table: { file: '01-table-dressee.jpg', alt: 'Table dressée avec verres et serviettes fuchsia, chaises à coussins fuchsia, lanternes suspendues.' },
  banquettes: { file: '02-salle-banquettes.jpg', alt: 'Salle en longueur, banquettes brun foncé le long du mur, plafond à bandeau de LED bleue.' },
  comptoir: { file: '03-salle-comptoir.jpg', alt: 'Salle et comptoir éclairé de bleu, chaises à coussins fuchsia.' },
  vitrine: { file: '05-tables-vitrine.jpg', alt: 'Tables dressées avec serviettes orange, banquettes de cuir et vitrine sur la rue.' },
  bar: { file: '06-bar.jpg', alt: 'Comptoir-bar éclairé en bleu, étagères de verres et de bouteilles.' },
  banquette: { file: '07-salle-banquette.jpg', alt: 'Longue banquette murale et tables dressées, appliques orange sur mur gris.' },
} as const;
export type PhotoId = keyof typeof photos;
export const creditPhotos = 'Photos : Parfums d’Asie';

export function eur(n: number): string {
  return n.toLocaleString('fr-BE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(/\s/g, ' ') + ' €';
}
