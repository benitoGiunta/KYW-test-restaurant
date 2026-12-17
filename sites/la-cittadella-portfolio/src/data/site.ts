// Tout le contenu du site vit ici. Source : data/restaurants/la-cittadella/ (donnees.json, dossier.md, photos/index.json).
// Les trous des données réelles sont marqués `placeholder: true` ; un champ inconnu reste vide (rien n'est rendu).
import carteJson from './carte.json';

export type Jour = 'lundi' | 'mardi' | 'mercredi' | 'jeudi' | 'vendredi' | 'samedi' | 'dimanche';

export interface Creneau { ouverture: string; fermeture: string } // 'HH:MM'
export interface Horaire { jour: Jour; creneaux: Creneau[]; note?: string } // creneaux vide = fermé
export interface Plat { nom: string; description: string; prix: string | null; valeur: number; placeholder: boolean }
export interface Categorie { categorie: string; plats: Plat[] }
export interface Photo { src: string; alt: string; largeur: number; hauteur: number; placeholder: boolean }
export interface Reseau { nom: string; url: string }
export interface Zone { zone: string; minimum: number; frais: number }

export interface Restaurant {
  slug: string;
  nom: string;
  baseline: string;
  description: string; // meta description par défaut (50 à 160 caractères)
  url: string;
  typeCuisine: string;
  adresse: { rue: string; numero: string; cp: string; commune: string; pays: string };
  geo: { lat: number; lon: number };
  telephone: string;
  email: { valeur: string; placeholder: boolean };
  reservation: { outil: string; url: string };
  commande: { outil: string; url: string };
  horaires: Horaire[];
  reseaux: Reseau[];
  carte: Categorie[];
  histoire: string[];
  photos: Photo[];
  valeurs: string[];
  zones: Zone[];
  promo: { code: string; texte: string };
}

const ph = (src: string, alt: string, largeur: number, hauteur: number, placeholder = false): Photo => ({ src, alt, largeur, hauteur, placeholder });
const midi = { ouverture: '10:30', fermeture: '14:15' };
const soir = { ouverture: '17:00', fermeture: '22:45' };

export const site: Restaurant = {
  slug: 'la-cittadella',
  nom: 'La Cittadella Pizzeria',
  baseline: 'Toute la saveur des pizzas à Namur, sur place, à emporter ou livrées.',
  description: 'La Cittadella Pizzeria, avenue des Combattants à Namur : pizzas, pâtes, lasagne maison et salades, sur place, à emporter ou livrées. Commande en ligne.',
  url: 'https://www.cittadellapizzeria-srl.be',
  typeCuisine: 'Pizzeria italienne, plats à emporter et livraison',
  adresse: { rue: 'Avenue des Combattants', numero: '2', cp: '5000', commune: 'Namur', pays: 'BE' },
  geo: { lat: 50.468138, lon: 4.85688 },
  telephone: '+32 81 51 27 04',
  email: { valeur: '', placeholder: true }, // inconnu au dossier : jamais affiché
  reservation: { outil: 'GloriaFood', url: 'https://www.cittadellapizzeria-srl.be/reservations-de-tables' },
  commande: { outil: 'GloriaFood', url: 'https://www.cittadellapizzeria-srl.be/menu' },
  // Source : page /contact du site actuel ; deux autres sources donnent d'autres heures (à confirmer, voir ETAT.md).
  horaires: [
    { jour: 'lundi', creneaux: [midi, soir] },
    { jour: 'mardi', creneaux: [midi, soir] },
    { jour: 'mercredi', creneaux: [], note: 'fermé' },
    { jour: 'jeudi', creneaux: [midi, soir] },
    { jour: 'vendredi', creneaux: [midi, soir] },
    { jour: 'samedi', creneaux: [soir], note: 'le soir seulement' },
    { jour: 'dimanche', creneaux: [midi, soir] },
  ],
  reseaux: [{ nom: 'Facebook', url: 'https://www.facebook.com/LaCittadellaPizzeria' }],
  carte: carteJson as Categorie[],
  histoire: [
    "Après dix ans de carrière en Italie, notre pizzaïolo a réalisé son rêve : vous ramener de véritables pizzas italiennes, avenue des Combattants à Namur.",
    "Un goût unique, grâce à un savoir-faire unique et à des produits frais d'origine italienne.",
    'Pizzas, pâtes, lasagne maison, salades et desserts : on les mange sur place, on les emporte ou on se les fait livrer.',
  ],
  photos: [
    ph('/photos/pizza-viande.webp', 'Pizza à la viande et au poivron vert, servie dans une assiette blanche', 1600, 700),
    ph('/photos/boite-ouverte.webp', 'Pizza jambon et olives dans sa boîte ouverte, posée sur une table en bois (visuel de mise en scène)', 1160, 880, true),
    ph('/photos/boite-fermee.webp', 'Boîte à pizza fermée aux couleurs de La Cittadella, avec un coupe-pizza (visuel de mise en scène)', 1160, 880, true),
    ph('/photos/boite-entrouverte.webp', 'Boîte à pizza entrouverte, pizza garnie visible dessous (visuel de mise en scène)', 1160, 880, true),
    ph('/photos/boite-garnie.webp', 'Pizza garnie dans sa boîte La Cittadella (visuel de mise en scène)', 810, 475, true),
  ],
  valeurs: ["produits frais d'origine italienne"],
  zones: [
    { zone: '1re zone', minimum: 14, frais: 0 },
    { zone: '2e zone', minimum: 22, frais: 3 },
    { zone: '3e zone', minimum: 40, frais: 5 },
  ],
  promo: { code: 'ECO-10', texte: '10 % de réduction' },
};

/** Photo par chemin (erreur explicite si le chemin n'existe pas). */
export function photoDe(src: string): Photo {
  const p = site.photos.find((x) => x.src === src);
  if (!p) throw new Error(`Photo inconnue dans site.ts : ${src}`);
  return p;
}

export const adresseLigne = (r: Restaurant = site) => `${r.adresse.rue} ${r.adresse.numero}, ${r.adresse.cp} ${r.adresse.commune}`;
export const horaireTexte = (h: Horaire) =>
  h.creneaux.length ? h.creneaux.map((c) => `${c.ouverture.replace(':', 'h')}\u00a0à\u00a0${c.fermeture.replace(':', 'h')}`).join(', ') : h.note || 'fermé';
export const telHref = (r: Restaurant = site) => `tel:${r.telephone.replace(/\s+/g, '')}`;
export const euros = (n: number) => `${n % 1 ? n.toFixed(2).replace('.', ',') : n} €`;

// ---------------------------------------------------------------------------------------------
// Contenu propre au gabarit « Guinguette », adapté à une pizzeria de quartier.
// ---------------------------------------------------------------------------------------------

export type ObjetId = 'pizza' | 'boite' | 'verre' | 'coupe' | 'bouteille' | 'basilic';
export interface Objet { id: ObjetId; label: string; x: number; y: number; r: number; taille: number; mobile: boolean; mx?: number }
export interface Tirage { src: string; alt: string; x: number; y: number; r: number; legende: string; placeholder: boolean }
export interface Picto { categorie: string; picto: ObjetId }

export const guinguette = {
  heroTitre: ['La Cittadella,', 'pizza à Namur'],
  slogan: { texte: 'de vraies pizzas italiennes, sur place, à emporter ou livrées', placeholder: false },
  objets: [
    { id: 'pizza', label: 'Pizza dessinée au trait', x: 6, y: 10, r: -12, taille: 150, mobile: true, mx: 4 },
    { id: 'verre', label: 'Verre dessiné au trait', x: 84, y: 8, r: 10, taille: 110, mobile: false },
    { id: 'boite', label: 'Boîte à pizza dessinée au trait', x: 10, y: 66, r: 8, taille: 130, mobile: true, mx: 40 },
    { id: 'coupe', label: 'Roulette à pizza dessinée au trait', x: 30, y: 78, r: -40, taille: 120, mobile: false },
    { id: 'bouteille', label: 'Bouteille dessinée au trait', x: 80, y: 60, r: 14, taille: 140, mobile: true, mx: 74 },
    { id: 'basilic', label: 'Feuille de basilic dessinée au trait', x: 62, y: 82, r: -6, taille: 90, mobile: false },
  ] as Objet[],
  /** La table : 6 tirages, tous issus des visuels du site actuel (les 5 derniers sont des mises en scène : marqués). */
  tirages: [
    { src: '/photos/pizza-viande.webp', alt: 'Pizza à la viande et au poivron vert dans une assiette blanche', x: 5, y: 6, r: -6, legende: 'Pizza viande', placeholder: false },
    { src: '/photos/pizza-detail.webp', alt: 'Détail de la garniture : viande, poivron vert et tomate', x: 29, y: 8, r: 5, legende: 'La garniture', placeholder: false },
    { src: '/photos/boite-ouverte.webp', alt: 'Pizza jambon et olives dans sa boîte ouverte, mise en scène', x: 55, y: 6, r: -4, legende: 'À emporter', placeholder: true },
    { src: '/photos/boite-fermee.webp', alt: 'Boîte à pizza fermée La Cittadella avec un coupe-pizza, mise en scène', x: 79, y: 6, r: 7, legende: 'La boîte', placeholder: true },
    { src: '/photos/boite-entrouverte.webp', alt: 'Boîte à pizza entrouverte, mise en scène', x: 12, y: 64, r: 4, legende: 'Encore chaude', placeholder: true },
    { src: '/photos/boite-garnie.webp', alt: 'Pizza garnie dans sa boîte, mise en scène', x: 66, y: 63, r: -7, legende: 'Bien garnie', placeholder: true },
  ] as Tirage[],
  pictos: [
    { categorie: 'Composez', picto: 'basilic' },
    { categorie: 'Pizza', picto: 'pizza' },
    { categorie: 'Originals', picto: 'boite' },
    { categorie: 'Pain', picto: 'coupe' },
    { categorie: 'Pâtes', picto: 'coupe' },
    { categorie: 'Salades', picto: 'basilic' },
    { categorie: 'Desserts', picto: 'verre' },
    { categorie: 'Boissons', picto: 'bouteille' },
  ] as Picto[],
  manifeste: {
    titre: ['Des produits frais', "d'origine italienne"],
    motItalique: 'italienne',
    texte: "Un pizzaïolo passionné, dix ans de métier en Italie, et une idée simple : des pizzas comme là-bas, à Namur.",
  },
  finale: 'Buon appetito !',
};

/** Vrai si l'heure donnée (HH:MM) est dans un créneau. */
export const estOuvert = (h: Horaire, hhmm: string) => h.creneaux.some((c) => c.ouverture <= hhmm && hhmm < c.fermeture);
