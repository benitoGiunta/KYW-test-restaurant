// Tout le contenu du site vit ici. Source : data/restaurants/<slug>/donnees.json et photos/index.json.
// Les trous des données réelles sont comblés par des données fictives marquées `placeholder: true` :
// un gabarit les affiche, la revue les signale, le client les remplace.

export type Jour = 'lundi' | 'mardi' | 'mercredi' | 'jeudi' | 'vendredi' | 'samedi' | 'dimanche';

export interface Creneau { ouverture: string; fermeture: string } // 'HH:MM'
export interface Horaire { jour: Jour; creneaux: Creneau[]; note?: string } // creneaux vide = fermé
export interface Plat { nom: string; description: string; prix: string | null; placeholder: boolean }
export interface Categorie { categorie: string; plats: Plat[] }
export interface Menu { nom: string; prix: string; description: string; placeholder: boolean }
export interface Membre { nom: string; role: string; photo?: string; placeholder: boolean }
export interface Avis { texte: string; auteur: string; source: string; date: string; note?: number; placeholder: boolean }
export interface Photo { src: string; alt: string; largeur: number; hauteur: number; placeholder: boolean }
export interface Reseau { nom: string; url: string }

export interface Restaurant {
  slug: string;
  nom: string;
  baseline: string;
  description: string; // meta description par défaut (50 à 160 caractères)
  url: string; // site actuel du client
  typeCuisine: string; // schema.org servesCuisine
  adresse: { rue: string; numero: string; cp: string; commune: string; pays: string };
  geo?: { lat: number; lon: number }; // inconnu au dossier : optionnel
  telephone: string; // format international
  email: { valeur: string; placeholder: boolean };
  reservation: { outil: string; url: string };
  horaires: Horaire[];
  reseaux: Reseau[];
  carte: Categorie[];
  menus: Menu[];
  histoire: string[]; // un paragraphe par entrée
  equipe: Membre[];
  avis: Avis[];
  photos: Photo[];
  valeurs: string[];
}

import carteJson from './carte.json';

const photo = (src: string, alt: string, largeur: number, hauteur: number, placeholder = false): Photo => ({ src, alt, largeur, hauteur, placeholder });

/** Ancienneté annoncée par le site actuel du client (« depuis 12 ans »), en constante : à confirmer, jamais calculée. */
export const anciennete = 12;

export const site: Restaurant = {
  slug: 'pizzeria-de-boninne',
  nom: 'La Dolce Vita',
  baseline: 'Des pizzas artisanales cuites au feu de bois',
  description:
    'La Dolce Vita à Boninne (Namur) : pizzas artisanales cuites au feu de bois, pâtes, gratinés et viandes, sur place, à emporter ou en livraison.',
  url: 'http://www.pizzerialadolcevita.be',
  typeCuisine: 'Pizzeria italienne, pizzas au feu de bois',
  adresse: { rue: "Route d'Hannut", numero: '242', cp: '5021', commune: 'Boninne (Namur)', pays: 'BE' },
  telephone: '+32 81 21 11 13',
  email: { valeur: '', placeholder: true }, // inconnu au dossier : jamais affiché
  reservation: { outil: 'le formulaire du site actuel', url: 'http://www.pizzerialadolcevita.be/#contact' },
  horaires: [
    { jour: 'lundi', creneaux: [], note: 'fermé' },
    ...(['mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'] as const).map((jour) => ({
      jour,
      creneaux: [{ ouverture: '12:00', fermeture: '14:00' }, { ouverture: '18:00', fermeture: '22:00' }],
    })),
    { jour: 'dimanche', creneaux: [], note: 'fermé' },
  ],
  reseaux: [{ nom: 'Facebook', url: 'https://www.facebook.com/profile.php?id=100063496124351' }],
  carte: carteJson as Categorie[],
  menus: [],
  histoire: [
    `La Dolce Vita accueille les Boninnois depuis ${anciennete} ans, dans une ambiance familiale, chaleureuse et conviviale.`,
    'Un four à bois traditionnel, des ingrédients frais, des recettes authentiques : des pizzas artisanales, mais aussi des pâtes, des gratinés maison et des viandes.',
    'Envie de composer la vôtre ? « Crée ta pizza » : une base classique (tomate ou crème) ou spéciale (pesto, pistache ou truffe), puis vos ingrédients.',
    'On mange sur place, on emporte (une canette offerte) ou on se fait livrer.',
  ],
  equipe: [],
  avis: [],
  photos: [
    photo('/photos/pizza-four.webp', 'Pizza cuite au feu de bois posée sur une planche devant la bouche du four, flammes en arrière-plan', 800, 534, true),
    photo('/photos/logo.webp', 'Logo La Dolce Vita Boninne, noir et ornements dorés', 659, 517),
  ],
  valeurs: ['Four à bois traditionnel', 'Ingrédients frais', 'Recettes authentiques'],
};

/** Photo par chemin (erreur explicite si le chemin n'existe pas : un gabarit ne doit pas pointer dans le vide). */
export function photoDe(src: string): Photo {
  const p = site.photos.find((x) => x.src === src);
  if (!p) throw new Error(`Photo inconnue dans site.ts : ${src}`);
  return p;
}

/** Adresse sur une ligne. */
export const adresseLigne = (r: Restaurant = site) => `${r.adresse.rue} ${r.adresse.numero}, ${r.adresse.cp} ${r.adresse.commune}`;

/** Horaires lisibles : '12:00 à 14:00, 19:00 à 21:00' ou la note. */
export const horaireTexte = (h: Horaire) =>
  h.creneaux.length ? h.creneaux.map((c) => `${c.ouverture} à ${c.fermeture}`).join(', ') : h.note || 'fermé';

/** Téléphone pour href="tel:" (sans espaces). */
export const telHref = (r: Restaurant = site) => `tel:${r.telephone.replace(/\s+/g, '')}`;

// ---------------------------------------------------------------------------------------------
// Contenu propre au gabarit « Guinguette », adapté à une pizzeria. Tout ce qui n'est pas prouvé par
// dossier.md porte un drapeau `placeholder: true` et une marque visible là où il s'affiche.
// ---------------------------------------------------------------------------------------------

export type ObjetId = 'pizza' | 'fourchette' | 'verre' | 'parasol' | 'bouteille' | 'tomate';
export interface Objet { id: ObjetId; label: string; x: number; y: number; r: number; taille: number; mobile: boolean; mx?: number }
export interface Tirage { src: string; alt: string; x: number; y: number; r: number; legende: string; placeholder: boolean }
export interface AvisExemple { texte: string; note: number; r: number; placeholder: true }
export interface Picto { categorie: string; picto: ObjetId }

export const guinguette = {
  /** Titre du hero (nom réel + commune) et slogan (baseline réelle du site actuel). */
  heroTitre: ['La Dolce Vita,', 'à Boninne'],
  slogan: { texte: 'des pizzas artisanales cuites au feu de bois', placeholder: false },
  objets: [
    { id: 'parasol', label: 'Parasol dessiné au trait', x: 6, y: 10, r: -12, taille: 150, mobile: true, mx: 4 },
    { id: 'verre', label: 'Verre à pied dessiné au trait', x: 84, y: 8, r: 10, taille: 110, mobile: false },
    { id: 'pizza', label: 'Pizza dessinée au trait', x: 10, y: 66, r: 8, taille: 130, mobile: true, mx: 40 },
    { id: 'fourchette', label: 'Fourchette dessinée au trait', x: 30, y: 78, r: -40, taille: 120, mobile: false },
    { id: 'bouteille', label: "Bouteille d'huile dessinée au trait", x: 80, y: 60, r: 14, taille: 140, mobile: true, mx: 74 },
    { id: 'tomate', label: 'Tomate dessinée au trait', x: 62, y: 82, r: -6, taille: 90, mobile: false },
  ] as Objet[],
  /** La table : cinq tirages recadrés dans l'unique photo du client (illustrative, probablement de stock) et le logo. */
  tirages: [
    { src: '/photos/s/pizza-gauche.webp', alt: 'Pizza cuite au feu de bois, bord gonflé et brûlé par endroits, posée sur une planche', x: 5, y: 8, r: -7, legende: 'Sortie du four', placeholder: true },
    { src: '/photos/s/feu-four.webp', alt: 'Flammes dans la bouche du four à bois, au fond', x: 28, y: 4, r: 5, legende: 'Le feu de bois', placeholder: true },
    { src: '/photos/s/pizza-centre.webp', alt: 'Pizza tomate, mozzarella et basilic sur une planche en bois brut', x: 52, y: 8, r: -3, legende: 'Tomate, mozzarella', placeholder: true },
    { src: '/photos/s/logo-noir.webp', alt: 'Logo La Dolce Vita, noir et ornements dorés', x: 76, y: 6, r: 8, legende: 'La Dolce Vita', placeholder: false },
    { src: '/photos/s/croute-bois.webp', alt: 'Bord de pizza alvéolé sur une planche à écorce', x: 10, y: 52, r: 6, legende: 'La croûte', placeholder: true },
    { src: '/photos/s/pizza-droite.webp', alt: 'Pizza, détail de la garniture et du bord, planche de bois', x: 60, y: 54, r: -6, legende: 'À partager', placeholder: true },
  ] as Tirage[],
  /** Pictogramme au trait par catégorie de carte (le plus spécifique d'abord). */
  pictos: [
    { categorie: 'Pizzas spéciales', picto: 'pizza' },
    { categorie: 'Pizzas', picto: 'pizza' },
    { categorie: 'Pâtes', picto: 'fourchette' },
    { categorie: 'Les gratinés', picto: 'tomate' },
    { categorie: 'Viandes', picto: 'fourchette' },
    { categorie: 'Salades', picto: 'tomate' },
    { categorie: 'Enfants', picto: 'parasol' },
    { categorie: 'Softs', picto: 'verre' },
    { categorie: 'Bières', picto: 'bouteille' },
  ] as Picto[],
  /** Avis d'exemple : paraphrases de la tonalité des avis web du dossier, sans nom ni source, étiquetés « Exemple d'avis ». */
  avisExemples: [
    { texte: 'Une pizza goûteuse, pâte bien cuite, garniture généreuse.', note: 5, r: -4, placeholder: true },
    { texte: 'Service correct et aimable, on y vient en famille.', note: 5, r: 3, placeholder: true },
    { texte: 'Une belle terrasse quand il fait beau, des prix corrects.', note: 4, r: -2, placeholder: true },
    { texte: 'Les pâtes maison et les gratinés nous ont conquis.', note: 5, r: 5, placeholder: true },
  ] as AvisExemple[],
  /** Aperçu de la carte sur l'accueil : [index de catégorie, nombre de plats]. La carte complète est sur /carte/. */
  apercu: [[0, 8], [1, 7], [3, 3]] as [number, number][],
  /** Terrasse : une source tierce la mentionne (à confirmer) : page entièrement illustrative. */
  terrasse: {
    connue: false,
    placeholder: true,
    exemple: {
      texte: 'Une large terrasse est mentionnée par une source tierce : places, jours et horaires sont à confirmer avec le restaurant.',
      points: ['terrasse large (source tierce)*', 'nombre de places*', 'jours et horaires*', 'animaux acceptés ?*'],
    },
  },
  emporter: {
    connu: true,
    faits: [
      { titre: 'Une canette offerte', texte: 'pour tout plat emporté.' },
      { titre: 'Emballage 1,50 €', texte: 'supplément emballage à emporter, selon la carte sur place.' },
      { titre: 'Livraison', texte: 'proposée par la maison (zone et frais : à confirmer).' },
    ],
    pdf: 'http://www.pizzerialadolcevita.be/#menu',
  },
  /** Jours fériés (dossier) : fermé le midi uniquement. */
  joursFeries: 'jours fériés : fermé le midi',
  manifeste: {
    titre: ['Au feu de bois,', 'en famille'],
    motItalique: 'famille',
    texte: 'Un four à bois traditionnel, des ingrédients frais, des recettes authentiques, et une ambiance familiale, chaleureuse et conviviale.',
  },
  finale: 'Buon appetito !',
};

/** Vrai si l'heure donnée (HH:MM) est dans un créneau. */
export const estOuvert = (h: Horaire, hhmm: string) => h.creneaux.some((c) => c.ouverture <= hhmm && hhmm < c.fermeture);
