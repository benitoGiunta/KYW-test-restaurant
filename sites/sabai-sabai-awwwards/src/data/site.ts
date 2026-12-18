// Thaï Café Forest (exploité par Thai Café Forest SRL, groupe Sabai Sabai SA). Données : data/restaurants/sabai-sabai/.
// HYPOTHÈSES (voir RAPPORT.md) : (1) le restaurant maquetté est Thaï Café Forest, nom d'enseigne « Thaï Café » ;
// (2) le numéro 02/888.80.80 est le numéro central de la chaîne (à confirmer pour Forest) ; (3) aucune photo de salle,
// de façade ni de personne : seules les photos de la carte en ligne sont utilisées ; (4) pas de GPS : le plan est un lien
// de recherche par adresse ; (5) aucun avis, aucune note : le dossier n'en prouve pas ; (6) boissons non reprises.
import carteBrute from './carte.json';

export const site = {
  nom: 'Thaï Café Forest',
  nomCourt: 'Thaï Café',
  groupe: 'Sabai Sabai',
  typeCuisine: 'Cuisine thaïlandaise',
  description: 'Thaï Café Forest : cuisine thaïlandaise, currys, woks, dim sum du chef Wong et lunch à 20 € tous les jours, à Forest. Sur place, à emporter, en livraison.',
  adresse: { rue: 'Rue Marguerite Bervoets', numero: '59', cp: '1190', commune: 'Forest', pays: 'BE' },
  telephoneLisible: '02 888 80 80',
  telephoneHref: 'tel:+3228888080',
  telephoneNote: 'numéro central de l’enseigne',
  email: 'info@sabaisabai.be',
  reservationUrl: 'https://thai.cafe/fr/reserver',
  carteEnLigneUrl: 'https://menu.thai.cafe/fr/forest',
  siteEnseigne: 'https://thai.cafe',
  planUrl: 'https://www.google.com/maps/search/?api=1&query=Rue+Marguerite+Bervoets+59+1190+Forest',
  facebook: 'https://www.facebook.com/thaicafe.be',
  instagram: 'https://www.instagram.com/thaicafe.be',
  tiktok: 'https://www.tiktok.com/@thaicafe_officiel',
  credit: 'Photos : Thaï Café',
  langues: 'français, néerlandais et anglais',
} as const;

/** Horaires : 12:00 à 22:30, tous les jours (thai.cafe/en/restaurants). */
export const horaires = { ouvre: '12 h', ferme: '22 h 30', o: '12:00', c: '22:30', jours: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] as string[] };
export const joursFr = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];

export const lunch = { prix: 20, texte: 'une entrée et un plat au choix', jusqua: '15 h 30' };

export type Plat = { nom: string; description: string; prix: number; photo?: string; placeholder?: boolean };
export type Categorie = { service: string; categorie: string; plats: Plat[] };
export const carte = carteBrute as Categorie[];
export const services = ['Entrées', 'Plats', 'Desserts'];
export const nombrePlats = carte.reduce((n, c) => n + c.plats.length, 0);

export const prix = (p: number) => p.toFixed(2).replace('.', ',') + '\u00a0€';
export const slug = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** Signatures citées sur la carte : chef Wong (dim sum) et Yves Mattagne (trois plats). */
export const signatures = {
  wong: { nom: 'Assortiment Dim Sum Wong', prix: 24.8, detail: 'tous les dim sum du chef Wong, 8 pièces' },
  mattagne: ['Popia Koong', 'Look Chin Daeng', 'Buu Daeng'],
};

export const histoire = [
  'Sabai Sabai SA est la société mère des groupes Thaï Café et Tenshi. Thaï Café se présente comme la première chaîne de restaurants thaïlandais de Belgique.',
  'La presse (La Libre, mai 2025) situe le premier restaurant à Ixelles en 2003, ouvert par Michel De Bloos, rejoint en 2005 par Angel Zheng. À confirmer.',
  'À Forest, la maison est au 59 de la rue Marguerite Bervoets. La carte réunit currys, woks, soupes de la rue, dim sum du chef Wong et trois plats signés Yves Mattagne.',
];
export const valeurs = [
  { titre: 'Circuit court', texte: 'Le groupe s’approvisionne par l’épicerie De Croock, qu’il présente comme son partenaire depuis vingt ans.' },
  { titre: 'KioBox', texte: 'Un emballage réutilisable : le groupe annonce plus de 5 millions de boîtes à usage unique évitées.' },
];
export const pratique = [
  { titre: 'Sur place, à emporter, en livraison', texte: 'La maison sert à table, prépare vos commandes à emporter et livre.' },
  { titre: 'Langues', texte: `On vous répond en ${'français, néerlandais ou anglais'}.` },
  { titre: 'Bons cadeaux et allergènes', texte: 'Les bons cadeaux et les informations sur les allergènes sont proposés par l’enseigne : voir thai.cafe.' },
];
