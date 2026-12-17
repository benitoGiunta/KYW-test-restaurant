// Contenu de La Cittadella Pizzeria. Source : data/restaurants/la-cittadella/ (donnees.json, dossier.md).
// HYPOTHESES (phase 1) :
// - téléphone principal = celui du site client (+32 81 51 27 04) ; le mobile de restaurants.json est repris comme second numéro.
// - e-mail : aucun (celui de restaurants.json est personnel, non repris) : pas de mailto.
// - horaires = page /contact du site client (3 sources divergentes, voir RAPPORT.md).
// - aucun nom de pizzaïolo, aucune équipe, aucun avis : rien d'inventé ; compléments fictifs = `placeholder: true`.
import carte from './carte.json';

export const site = {
  nom: 'La Cittadella Pizzeria',
  court: 'La Cittadella',
  description: 'Pizzeria à Namur, avenue des Combattants : pizzas, pâtes, lasagne maison et salades, à emporter ou en livraison dans trois zones autour de la Citadelle.',
  typeCuisine: ['Pizzeria', 'Cuisine italienne'],
  adresse: { rue: 'Avenue des Combattants', numero: '2', cp: '5000', commune: 'Namur', pays: 'BE' },
  geo: { lat: 50.468138, lon: 4.85688 },
  telephone: '+32 81 51 27 04',
  telephoneAffiche: '081 51 27 04',
  mobile: '+32 487 38 66 75',
  mobileAffiche: '0487 38 66 75',
  reservationUrl: 'https://www.cittadellapizzeria-srl.be/reservations-de-tables',
  commandeUrl: 'https://www.cittadellapizzeria-srl.be/menu',
  siteClient: 'https://www.cittadellapizzeria-srl.be',
  planUrl: 'https://www.google.com/maps/search/?api=1&query=Avenue+des+Combattants+2+5000+Namur',
  reseaux: [{ nom: 'Facebook', url: 'https://www.facebook.com/LaCittadellaPizzeria' }],
  codePromo: { code: 'ECO-10', libelle: '10 % de réduction' },
  creeLe: '3 septembre 2020',
  credit: 'photos : La Cittadella Pizzeria',
} as const;

/** Horaires du site client. `services` : créneaux ; `fermes` : jours sans service. */
export const jours = [
  { jour: 'Lundi', schema: 'Monday', midi: ['10:30', '14:15'], soir: ['17:00', '22:45'] },
  { jour: 'Mardi', schema: 'Tuesday', midi: ['10:30', '14:15'], soir: ['17:00', '22:45'] },
  { jour: 'Mercredi', schema: 'Wednesday', midi: null, soir: null },
  { jour: 'Jeudi', schema: 'Thursday', midi: ['10:30', '14:15'], soir: ['17:00', '22:45'] },
  { jour: 'Vendredi', schema: 'Friday', midi: ['10:30', '14:15'], soir: ['17:00', '22:45'] },
  { jour: 'Samedi', schema: 'Saturday', midi: null, soir: ['17:00', '22:45'] },
  { jour: 'Dimanche', schema: 'Sunday', midi: ['10:30', '14:15'], soir: ['17:00', '22:45'] },
] as const;

/** « 10:30 » → « 10 h 30 » (espace insécable). */
export const heure = (h: string) => h.replace(':', '\u00a0h\u00a0').replace(/\u00a0h\u00a000$/, '\u00a0h');

/** Les trois zones de livraison (donnees.json > livraison). */
export const zones = [
  { n: 1, nom: 'Première zone', minimum: 14, frais: 0 },
  { n: 2, nom: 'Deuxième zone', minimum: 22, frais: 3 },
  { n: 3, nom: 'Troisième zone', minimum: 40, frais: 5 },
] as const;
// Quartiers desservis cités par le site client (pages « livraison pizza Namur <quartier> »), sans attribution à une zone.
export const quartiers = ['Jambes', 'Saint-Marc', 'Vedrin', 'Bouge', 'Dave', 'Champion', 'Erpent', 'Belgrade', 'Flawinne', 'Wierde'];

export type Plat = { nom: string; description: string | null; prix: number; des: boolean; placeholder?: boolean };
export type Categorie = { id: string; nom: string; plats: Plat[] };
const slugify = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const categories: Categorie[] = (carte as any[]).map((c) => ({
  id: slugify(c.categorie),
  nom: (c.categorie as string).charAt(0) + (c.categorie as string).slice(1).toLowerCase(),
  plats: c.plats.map((p: any): Plat => ({
    nom: p.nom === 'Client' ? 'Votre composition' : p.nom, // donnees.json : « Client » (libellé du widget de commande)
    description: p.description,
    prix: parseFloat(String(p.prix)),
    des: /partir/.test(String(p.prix)),
    placeholder: p.placeholder || undefined,
  })),
}));
export const nbPizzas = categories.filter((c) => /^pizza-/.test(c.id)).reduce((n, c) => n + c.plats.length, 0);
export const nbLignes = categories.reduce((n, c) => n + c.plats.length, 0);
export const prix = (p: Plat) => `${p.prix.toLocaleString('fr-BE', { minimumFractionDigits: 0 })}\u00a0€`;
export const prixMin = (c: Categorie) => Math.min(...c.plats.map((p) => p.prix));

export const histoire = [
  'Le pizzaïolo de La Cittadella annonce dix ans de carrière en Italie avant d’avoir ouvert à Namur. C’est ce qu’il écrit lui-même : son nom, lui, n’est pas donné.',
  'La maison est installée avenue des Combattants, au numéro 2. La société a été créée le 3 septembre 2020. Les produits frais, dit le site, viennent d’Italie.',
  'À la carte : une cinquantaine de pizzas, des pâtes, la lasagne maison et le cannelloni gratiné, des salades et trois desserts. Et une pizza du pays, la Namuroise, aux moules, à la crème, à l’ail et au persil.',
];
