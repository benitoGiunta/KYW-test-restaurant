// Toutes les données viennent de data/restaurants/partage/donnees.json (normalisées : œ, apostrophes, fr-BE).
// Heures de service : non publiées par le site officiel, affichées « à confirmer » (donnees.horaires).
// Omis volontairement (R14) : menus 49 € et 67 € (non confirmés), second numéro de téléphone, e-mail (absent).
import carte from './carte.json';

export const nom = 'Partage';
export const accroche = 'L’expérience se vit dans le partage';
export const chef = 'Charles Jeandrain';
export const adresse = { rue: 'Rue des Fossés Fleuris', numero: '18', cp: '5000', commune: 'Namur' };
export const adresseLigne = 'Rue des Fossés Fleuris 18, 5000 Namur';
export const geo = { lat: 50.4626798, lon: 4.8651014 };
export const telephone = '+32 81 81 00 98';
export const telLocal = '081 81 00 98';
export const telHref = 'tel:+3281810098';
export const reservation = 'https://bookings.zenchef.com/results?rid=371394&pid=1001&fullscreen=1';
export const bonCadeau = 'https://restaurantpartage.be/bon-cadeau/';
export const instagram = 'https://www.instagram.com/restaurant_partage_namur/';
export const facebook = 'https://www.facebook.com/profile.php?id=61566994066332';
export const avisGoogle = { note: '4,7', nombre: 50 };
export const michelin = 'https://guide.michelin.com/be/fr/namur/namur/restaurant/partage-1217616';

// Fermetures officielles (site) : dimanche, lundi et mardi midi. Heures à confirmer (sources tierces).
export const heures = { midi: ['12:00', '14:00'], soir: ['19:00', '21:00'] };
export type Service = 'ouvert' | 'ferme';
export const semaine: { jour: string; court: string; midi: Service; soir: Service }[] = [
  { jour: 'Lundi', court: 'Lun', midi: 'ferme', soir: 'ferme' },
  { jour: 'Mardi', court: 'Mar', midi: 'ferme', soir: 'ouvert' },
  { jour: 'Mercredi', court: 'Mer', midi: 'ouvert', soir: 'ouvert' },
  { jour: 'Jeudi', court: 'Jeu', midi: 'ouvert', soir: 'ouvert' },
  { jour: 'Vendredi', court: 'Ven', midi: 'ouvert', soir: 'ouvert' },
  { jour: 'Samedi', court: 'Sam', midi: 'ouvert', soir: 'ouvert' },
  { jour: 'Dimanche', court: 'Dim', midi: 'ferme', soir: 'ferme' },
];
export const horairesLigne = 'Fermé le dimanche, le lundi et le mardi midi';

export const lunch = {
  nom: 'Le lunch',
  prix: '38\u00a0€',
  quand: 'Uniquement le midi, pour toute la table',
  services: ['Entrée', 'Plat', 'Dessert'],
  fromages: 'Fromages en supplément 16\u00a0€, ou à la place du dessert 9\u00a0€',
};

// Plats nommés sur l'accueil (R13), tous présents sur la carte 2026.
export const signatures = [
  { nom: 'Croquettes de jambon ibérique', precision: 'six pièces', prix: '16\u00a0€' },
  { nom: 'Saint-Jacques snackées', precision: 'fondue de poireaux, beurre blanc à l’huile d’herbes', prix: '23\u00a0€' },
  { nom: 'Poulpe rôti', precision: 'niçoise de légumes, chorizo, mayonnaise aux poivrons', prix: '34\u00a0€' },
  { nom: 'Filet pur de bœuf Holstein', precision: 'béarnaise, pommes allumettes, salade verte', prix: '45\u00a0€' },
  { nom: 'Dame blanche', precision: 'glace vanille, sauce chocolat, crème chantilly', prix: '13\u00a0€' },
];

export const histoire = {
  ouverture: '12 novembre 2024',
  lieu: 'dans le piétonnier de Namur, place Maurice Servais',
  couverts: 'une trentaine de couverts',
  citation: 'J’avais toujours dit que j’ouvrirais un bistro dans le centre de Namur.',
  citationAuteur: 'Charles Jeandrain, dans La Libre, le 31 mai 2025',
  citation2: 'On fait ici ce qu’on faisait il y a dix ans chez Attablez-vous.',
};
export const equipe = [
  { nom: 'Charles Jeandrain', role: 'Chef et fondateur, aussi chef d’Attablez-vous' },
  { nom: 'Luca Recloux', role: 'Chef de cuisine' },
  { nom: 'Loïc Goumet', role: 'Salle, neuf ans chez Attablez-vous' },
  { nom: 'Antoine', role: 'Cuisine' },
];
export const valeurs = [
  'Des produits locaux, une cuisine sincère et gourmande',
  'Des plats à partager au lieu de plats individuels',
  'La formation de jeunes cuisiniers',
];
export const frise = [
  { date: '12 novembre 2024', titre: 'Ouverture', texte: 'Charles Jeandrain ouvre son bistro rue des Fossés Fleuris.' },
  { date: '19 novembre 2024', titre: 'La DH', texte: '« Une cuisine chaleureuse, moins guindée que celle d’Attablez-vous »', url: 'https://www.dhnet.be/regions/namur/2024/11/19/le-chef-etoile-namurois-charles-jeandrain-ouvre-un-nouveau-restaurant-a-namur-une-cuisine-chaleureuse-moins-guindee-que-celle-dattablez-vous-TBUNVXXBUJBLXDLXOA2RDENOW4/' },
  { date: '31 mai 2025', titre: 'La Libre', texte: '« On a testé Partage : bistro namurois à la cuisine gourmande, avec des touches raffinées ou voyageuses »', url: 'https://www.lalibre.be/lifestyle/magazine/2025/05/31/on-a-teste-partage-bistro-namurois-a-la-cuisine-gourmande-avec-des-touches-raffinees-ou-voyageuses-EQA32RRU65DRRCNS5PC3TU72OM/' },
];
export const presse = [
  { media: 'Le Vif Weekend', titre: 'Le resto de la semaine : Partage à Namur', url: 'https://weekend.levif.be/culinaire/restaurants/adresses/le-resto-de-la-semaine-partage-a-namur-ou-la-sharing-food-retrouve-ses-lettres-de-noblesse/' },
  { media: 'Le Fooding', titre: 'Restaurant Partage', url: 'https://lefooding.com/en/restaurants/partage' },
  { media: 'Guide Michelin', titre: 'Partage, cuisine moderne', url: michelin },
];
export const acces = [
  { nom: 'Parking Beffroi', temps: '1 min à pied' },
  { nom: 'Parking La Confluence', temps: '2 min à pied' },
];
export const privatisation = 'Groupes de 20 à 30 personnes';

export const cuisine = carte.cuisine as Famille[];
export const bar = carte.bar as Famille[];
export interface Plat { nom: string; desc: string | null; prix: string; bouteille?: string }
export interface Famille { id: string; nom: string; plats: Plat[] }
