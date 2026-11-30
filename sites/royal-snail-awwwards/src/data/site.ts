// Contenu de The Royal Snail / La Table du Royal Snail (data/restaurants/royal-snail/, recherche du 30/11/2026).
// HYPOTHÈSES (voir RAPPORT.md) :
//  - adresse : Avenue de la Plante 23 (le site client affiche aussi le n° 22) ; l'adresse BCE (Avenue Albert 1er 97) n'est pas reprise ;
//  - téléphone et e-mail : ceux du site client (+32 81 57 00 23, info@theroyalsnail.com), pas ceux de restaurants.json ;
//  - horaires : Trouve Ton Resto ; le dimanche est « fermé (à confirmer) » ;
//  - aucun élément fictif : tout vient du dossier ; l'histoire reste volontairement courte (aucune date connue).
import { typo } from '../lib/format';

export const site = {
  nom: 'The Royal Snail',
  table: 'La Table du Royal Snail',
  chef: 'Carl Gillain',
  ancienNom: 'L’Agathopède',
  typeCuisine: 'Cuisine française contemporaine, bistronomique',
  description: 'La Table du Royal Snail, restaurant de l’hôtel The Royal Snail à Namur : cuisine française contemporaine du chef Carl Gillain, menu lunch à 30 €, menu 4 services à 62 €.',
  adresse: { rue: 'Avenue de la Plante', numero: '23', cp: '5000', commune: 'Namur', pays: 'BE' },
  geo: { lat: 50.4557666, lon: 4.8620807 },
  telephone: '+3281570023',
  telephoneHref: 'tel:+3281570023',
  telephoneLisible: '+32 81 57 00 23',
  email: 'info@theroyalsnail.com',
  reservationUrl: 'https://theroyalsnail.com/la-table-du-royal-snail/',
  siteClient: 'https://theroyalsnail.com',
  planUrl: 'https://www.google.com/maps/search/?api=1&query=50.4557666,4.8620807',
  facebook: 'https://www.facebook.com/theroyalsnail',
  instagram: 'https://www.instagram.com/theroyalsnail',
  credit: 'Photos : The Royal Snail',
  paiement: 'Espèces, cartes bancaires, Bancontact et Edenred',
  fromagerie: 'Kaas',
};

export const reseaux = [
  { nom: 'Instagram', url: site.instagram },
  { nom: 'Facebook', url: site.facebook },
];

/** Services (ouverture réelle, Trouve Ton Resto) ; sert aux listes et au JSON-LD. */
export const jours = [
  { jour: 'Lundi', schema: 'Monday', services: ['19:00-21:00'] },
  { jour: 'Mardi', schema: 'Tuesday', services: ['19:00-21:00'] },
  { jour: 'Mercredi', schema: 'Wednesday', services: ['12:00-14:00', '19:00-21:00'] },
  { jour: 'Jeudi', schema: 'Thursday', services: ['12:00-14:00', '19:00-21:00'] },
  { jour: 'Vendredi', schema: 'Friday', services: ['12:00-14:00', '19:00-21:00'] },
  { jour: 'Samedi', schema: 'Saturday', services: ['19:00-21:00'] },
  { jour: 'Dimanche', schema: 'Sunday', services: [] as string[] },
];
/** « 12:00-14:00 » -> « 12 h à 14 h ». */
export const heure = (s: string) => s.split('-').map((h) => h.replace(/^0/, '').replace(':00', ' h').replace(/:(\d\d)/, ' h $1')).join(' à ');

export const menus = [
  { nom: 'Menu lunch', prix: 30, quand: 'Mercredi, jeudi et vendredi midi', texte: 'Entrée et plat, ou plat et dessert. Servi en une heure si vous le souhaitez. Fromages Kaas à la place du dessert, supplément de 7,50 €.' },
  { nom: 'Menu 4 services', prix: 62, quand: 'Midi et soir, par table entière', texte: 'Carpaccio de Saint-Jacques, dos de saumon fondant, filet de biche rôti, L’Orange & le Safran. Fromages Kaas en supplément ou à la place du dessert, 7,50 €.' },
];

type Plat = { nom: string; desc?: string; prix: number; phare?: boolean; placeholder?: boolean };
const brut: { categorie: string; plats: Plat[] }[] = [
  { categorie: 'Mises en bouche', plats: [
    { nom: 'Assiette de jambon cru, grissini', prix: 14 },
    { nom: 'Mont d\'Or gratiné', desc: 'guanciale croustillant et oignons confits, mouillettes dorées', prix: 18, phare: true },
    { nom: 'Nems croustillants de crevettes sauvages d\'Argentine', desc: 'kimchi et mayonnaise au sésame', prix: 16 },
  ] },
  { categorie: 'Entrées', plats: [
    { nom: 'Poireau grillé', desc: 'stracciatella, mortadelle italienne et pignons torréfiés', prix: 19 },
    { nom: 'Croquettes de crevettes grises', desc: 'guacamole et mayonnaise épicée', prix: 24 },
    { nom: 'Dos de saumon fondant', desc: 'lentilles aux petits légumes et saucisse de Morteau, écume au ras el hanout', prix: 24 },
    { nom: 'Carpaccio de Saint-Jacques', desc: 'chou-fleur, noix, céleri et verveine', prix: 26, phare: true },
    { nom: 'Tartare de bœuf classique', desc: 'jaune d\'œuf en pommade, pommes paille', prix: 24 },
    { nom: 'Terrine de foie gras compressé', desc: 'garniture de saison', prix: 28 },
  ] },
  { categorie: 'Plats', plats: [
    { nom: 'Spaghetti alla chitarra', desc: 'crémeux de parmesan au thym et brisures de truffe d\'hiver', prix: 28 },
    { nom: 'Homard Bellevue', desc: 'salade croquante, légumes pickles et mayonnaise maison', prix: 44, phare: true },
    { nom: 'Sole meunière', desc: 'beurre citronné aux échalotes, mousseline de pommes de terre et sucrine', prix: 44, phare: true },
    { nom: 'Civet de biche mijoté en cocotte', desc: 'garnitures automnales', prix: 29 },
    { nom: 'Filet de biche rôti', desc: 'céleri-rave fumé, coing à l\'hibiscus, pommes dauphines et jus au genièvre', prix: 36, phare: true },
    { nom: 'Filet pur de bœuf', desc: 'sauce béarnaise maison, pommes frites et salade', prix: 42 },
  ] },
  { categorie: 'Desserts', plats: [
    { nom: 'Sélection de cinq fromages affinés', desc: 'fruits secs et sirop de Liège', prix: 17 },
    { nom: 'L\'Orange & le Safran', prix: 12 },
    { nom: 'Sabayon au mousseux', desc: 'préparé à la minute', prix: 12 },
    { nom: 'Dame blanche', desc: 'glace vanille maison, chocolat chaud et chantilly', prix: 14 },
  ] },
];
export const carte = brut.map((c) => ({ ...c, plats: c.plats.map((p) => ({ ...p, nom: typo(p.nom), desc: p.desc && typo(p.desc), placeholder: p.placeholder ?? false })) }));
export const phares = carte.flatMap((c) => c.plats.filter((p) => p.phare).map((p) => ({ ...p, categorie: c.categorie })));

/** Histoire : seulement ce que le dossier prouve (aucune date, aucune citation). */
export const histoire = [
  'La Table du Royal Snail est le restaurant de l’hôtel The Royal Snail, avenue de la Plante, à Namur. Avant ce nom, la table s’appelait L’Agathopède.',
  'En cuisine, le chef Carl Gillain signe une carte française qui suit la saison : biche et truffe d’hiver à l’automne, poissons et crustacés, fromages affinés de la fromagerie Kaas.',
  'La maison abrite aussi un wellness et une salle de séminaire. La terrasse en bois ouvre sur la piscine.',
];
export const equipe = [{ nom: 'Carl Gillain', role: 'Chef de cuisine', placeholder: false }];

export const acces = [
  { titre: 'Adresse', texte: 'Avenue de la Plante 23, 5000 Namur, dans l’hôtel The Royal Snail.' },
  { titre: 'Règlement', texte: 'Espèces, cartes bancaires, Bancontact et Edenred.' },
  { titre: 'Menu 4 services', texte: 'Servi pour toute la table : prévenez-nous de vos convives en réservant.' },
  { titre: 'Menu lunch', texte: 'Du mercredi au vendredi midi, possible en une heure.' },
];
