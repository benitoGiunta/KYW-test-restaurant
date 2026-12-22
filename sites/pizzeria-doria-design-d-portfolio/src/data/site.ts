// Données de la maquette : uniquement des faits du dossier (data/restaurants/pizzeria-doria, 19/11/2026).
import doria from './doria.json';

export type Plat = { nom: string; description: string | null; prix: number; sans_lactose_sur_demande?: boolean };
export type Categorie = { categorie: string; plats: Plat[] };

export const carte = doria.carte as Categorie[];
export const menus = doria.menus;

export const info = {
  nom: 'Pizzeria Doria',
  rue: 'Rue Fond de Malonne 66',
  cp: '5020 Malonne (Namur)',
  tel: '+32 81 44 44 08',
  telAffiche: '081 44 44 08',
  telHref: 'tel:+3281444408',
  email: 'info@pizzeriadoria.be',
  emporter: 'https://pizzy.be/pizzeria-doria',
  facebook: 'https://www.facebook.com/pizzeriadoria/',
  osm: 'https://www.openstreetmap.org/?mlat=50.44049&mlon=4.79503#map=18/50.44049/4.79503',
  gmaps: 'https://www.google.com/maps/search/?api=1&query=Rue%20Fond%20de%20Malonne%2066%2C%205020%20Malonne',
};

/** 9.5 → « 9,50 € » ; 4 → « 4 € » */
export const prix = (n: number) =>
  (Number.isInteger(n) ? String(n) : n.toFixed(2).replace('.', ',')) + ' €';

/** Numéro de casier « 05.04 » */
export const casier = (cat: number, i: number) =>
  `${String(cat).padStart(2, '0')}.${String(i + 1).padStart(2, '0')}`;

export const slug = (s: string) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/&/g, 'et').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Horaires (site du restaurant, concordants avec le PDF). Jour ISO : 1 = lundi … 7 = dimanche.
const brut = doria.horaires as Record<string, string>;
export const jours = [
  ['lundi', 1], ['mardi', 2], ['mercredi', 3], ['jeudi', 4], ['vendredi', 5], ['samedi', 6], ['dimanche', 7],
].map(([nom, iso]) => {
  const v = brut[nom as string];
  const plages = v === 'fermé' ? [] : v.split(',').map((p) => p.trim().split('-') as [string, string]);
  return { nom: nom as string, iso: iso as number, plages };
});
export const horairesFeries = brut.jours_feries;
export const noteCuisine = brut.note;

/** Pour le script de statut : { iso: [[début, fin] en minutes] } */
export const planning = Object.fromEntries(
  jours.map((j) => [j.iso, j.plages.map(([a, b]) => [a, b].map((h) => { const [H, M] = h.split(':').map(Number); return H * 60 + M; }))]),
);

export const nav = [
  { href: '', label: 'Accueil', id: 'accueil' },
  { href: 'carte/', label: 'La carte', id: 'carte' },
  { href: 'maison/', label: 'La maison', id: 'maison' },
  { href: 'infos/', label: 'Infos & réservation', id: 'infos' },
];

// Ordre d'affichage de la carte (cuisine d'abord, boissons ensuite) : il fixe les numéros de coffre.
export const cuisine = ['Salades & Antipasti', 'Pizzas', 'Pasta', 'Viandes', 'Glaces & Desserts'];
export const ordre = [...cuisine.map((c) => carte.find((x) => x.categorie === c)!), ...carte.filter((c) => !cuisine.includes(c.categorie))];
export const coffre = (cat: string) => ordre.findIndex((c) => c.categorie === cat) + 1;
