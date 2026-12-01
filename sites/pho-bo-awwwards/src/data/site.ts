// Données de Phở Bo (data/restaurants/pho-bo/donnees.json, dossier.md du 01/12/2026). Carte : src/data/carte.json (coquilles corrigées, voir RAPPORT.md).
// HYPOTHÈSES : aucune année d'ouverture affichée comme fait propre (BCE : avril 2024, citée « d'après la BCE ») ; pas d'e-mail, pas de réseaux,
// pas d'avis, pas d'équipe nommée (donnée absente : le composant ne rend rien). Aucun contenu fictif dans cette phase (aucun `placeholder`).
import carte from './carte.json';

export const site = {
  nom: 'Phở Bo',
  nomSEO: 'Phở Bo (Phobo)',
  baseline: 'Vietnamese Streetfood & Drinks',
  description: 'Phở Bo, street food vietnamienne et thaïe à emporter à Namur, Rue du Président 9. Phở, bobun, rice paper rolls, dim sum : dites le numéro, commandez en ligne ou par téléphone.',
  typeCuisine: ['Vietnamienne', 'Thaïe', 'Street food'],
  adresse: { rue: 'Rue du Président', numero: '9', cp: '5000', commune: 'Namur', pays: 'BE' },
  geo: { lat: 50.46346, lon: 4.8639716 },
  telephone: '+3281400628',
  telephoneLisible: '081 400 628',
  telephoneHref: 'tel:+3281400628',
  commandeUrl: 'https://www.phobo.be/shop/',
  siteActuelUrl: 'https://www.phobo.be',
  planUrl: 'https://www.openstreetmap.org/?mlat=50.46346&mlon=4.8639716#map=18/50.46346/4.8639716',
  paiements: ['espèces', 'Bancontact', 'Maestro', 'Mastercard', 'Visa'],
};

const NB = ' ';
export const horaires = [
  { jour: 'Lundi', ouvre: '11:00', ferme: '15:30', lisible: `11${NB}h à 15${NB}h${NB}30`, schema: 'Monday' },
  { jour: 'Mardi', ouvre: '11:00', ferme: '16:00', lisible: `11${NB}h à 16${NB}h`, schema: 'Tuesday' },
  { jour: 'Mercredi', ouvre: '11:00', ferme: '16:00', lisible: `11${NB}h à 16${NB}h`, schema: 'Wednesday' },
  { jour: 'Jeudi', ouvre: '11:00', ferme: '16:00', lisible: `11${NB}h à 16${NB}h`, schema: 'Thursday' },
  { jour: 'Vendredi', ouvre: '11:00', ferme: '18:00', lisible: `11${NB}h à 18${NB}h`, schema: 'Friday' },
  { jour: 'Samedi', ouvre: '11:00', ferme: '16:00', lisible: `11${NB}h à 16${NB}h`, schema: 'Saturday' },
  { jour: 'Dimanche', ouvre: null, ferme: null, lisible: 'Fermé', schema: 'Sunday' },
] as const;

export type Plat = { code: string | null; nom: string; description: string | null; prix: number; veggie: boolean };
export type Categorie = { categorie: string; plats: Plat[] };
export const categories = carte as Categorie[];

/** Familles de codes : la lettre est celle de la carte du restaurant (S, M, R, N, P, T, E). */
export const familles = [
  { lettre: 'S', cat: 'Soupe phở', titre: 'Phở', photo: 'pho', ancre: 'pho', ligne: 'La soupe de bœuf, petite ou grande.' },
  { lettre: 'M', cat: 'Spécialités maison', titre: 'Loc-lac', photo: 'locLac', ancre: 'loc-lac', ligne: 'Bœuf, riz et crudités.' },
  { lettre: 'R', cat: 'Rice paper rolls', titre: 'Rice paper rolls', photo: 'rolls', ancre: 'rolls', ligne: 'Six rouleaux frais, sauces au choix de la maison.' },
  { lettre: 'N', cat: 'Bobun vermicelle', titre: 'Bobun', photo: 'bobun', ancre: 'bobun', ligne: 'Vermicelles froids, herbes fraîches, nem.' },
  { lettre: 'P', cat: 'Pâtes de riz', titre: 'Pâtes de riz', photo: 'pateRiz', ancre: 'pates', ligne: 'Sautées au bœuf, poulet, scampis ou légumes.' },
  { lettre: 'T', cat: 'Spécialités thaï', titre: 'Thaï', photo: 'thai', ancre: 'thai', ligne: 'Basilic thaï ou curry rouge.' },
  { lettre: 'E', cat: 'Extras', titre: 'Extras', photo: 'extra', ancre: 'extras', ligne: 'Nems, dim sum, tempura, galettes, brioche.' },
] as const;

export const boissons = categories.find((c) => c.categorie === 'Boissons')!;
export const categorie = (nom: string) => categories.find((c) => c.categorie === nom)!;
export const plats = categories.flatMap((c) => c.plats);
export const nbArticles = plats.length;
export const veggies = plats.filter((p) => p.veggie);
export const prixMin = Math.min(...plats.map((p) => p.prix));
export const prixMax = Math.max(...plats.map((p) => p.prix));
export const prix = (n: number) => n.toLocaleString('fr-BE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(/ /g, NB) + NB + '€';
export const platParCode = (c: string) => plats.find((p) => p.code === c)!;

export const photos = [
  { cle: 'pho', alt: 'Bol de phở au bœuf : émincés de bœuf, pâtes de riz, coriandre, citron vert et piment', credit: 'photos : Phở Bo' },
  { cle: 'locLac', alt: 'Assiette de bœuf loc-lac avec riz, œuf et crudités', credit: 'photos : Phở Bo' },
  { cle: 'rolls', alt: 'Rice paper rolls aux crevettes', credit: 'photos : Phở Bo' },
  { cle: 'bobun', alt: 'Bol de bobun : vermicelles de riz, légumes et herbes fraîches', credit: 'photos : Phở Bo' },
  { cle: 'pateRiz', alt: 'Assiette de pâtes de riz sautées aux crevettes', credit: 'photos : Phở Bo' },
  { cle: 'thai', alt: 'Assiette thaïe au curry avec du riz', credit: 'photos : Phở Bo' },
  { cle: 'extra', alt: 'Tempura de crevettes dans un panier', credit: 'photos : Phở Bo' },
  { cle: 'emporter', alt: 'Rice paper rolls et sauces dans une boîte à emporter', credit: 'photos : Phở Bo' },
  { cle: 'dimsum', alt: 'Dim sum dans un panier vapeur', credit: 'photos : Phở Bo' },
  { cle: 'nems', alt: 'Nems frits servis avec une sauce', credit: 'photos : Phở Bo' },
  { cle: 'bobunBoeuf', alt: 'Assiette de bobun au bœuf', credit: 'photos : Phở Bo' },
] as const;

export const histoire = [
  'Phở Bo sert de la street food vietnamienne à la Rue du Président, à Namur. La carte tourne autour du phở, ce bouillon de bœuf aux pâtes de riz, du bobun, des rice paper rolls et des dim sum.',
  'À côté du Vietnam, la maison propose des plats thaïs au basilic et au curry rouge. Tout se prend à emporter : il n’y a pas de service de livraison à domicile, et pas de réservation de table.',
  'Plusieurs plats existent en version végétarienne, signalée sur la carte par une feuille. On commande par numéro, au comptoir ou en ligne, et on règle en espèces ou par carte (Bancontact, Maestro, Mastercard, Visa).',
];
export const origine = 'D’après la Banque-Carrefour des Entreprises, l’activité a débuté en avril 2024.';
