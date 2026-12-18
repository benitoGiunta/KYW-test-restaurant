// Tout le contenu du site vit ici. Source : data/restaurants/les-grignoux/ (donnees.json, dossier.md, photos/index.json).
// Hypothèse de production : la maquette porte sur la Brasserie Sauvenière (Liège), brasserie de l'ASBL Les Grignoux.
// Tout ce qui n'est pas prouvé par le dossier est `null`, absent, ou marqué `placeholder: true` / « illustratif ».
import carteJson from './carte.json';

export type Jour = 'lundi' | 'mardi' | 'mercredi' | 'jeudi' | 'vendredi' | 'samedi' | 'dimanche';

export interface Creneau { ouverture: string; fermeture: string } // 'HH:MM' ; '24:00' = minuit
export interface Horaire { jour: Jour; creneaux: Creneau[]; cuisine?: Creneau; note?: string } // creneaux = bar ; vide = fermé
export interface Plat { nom: string; description: string; prix: string | null; placeholder: boolean }
export interface Categorie { categorie: string; plats: Plat[] }
export interface Menu { nom: string; prix: string; description: string; placeholder: boolean }
export interface Photo { src: string; alt: string; largeur: number; hauteur: number; placeholder: boolean }
export interface Reseau { nom: string; url: string }
export interface Maison { nom: string; adresse: string; detail: string; logo?: string; logoLargeur?: number; logoHauteur?: number }

export interface Restaurant {
  slug: string;
  nom: string;
  groupe: string;
  baseline: string;
  description: string; // meta description par défaut (50 à 160 caractères)
  url: string; // site actuel du client
  typeCuisine: string; // schema.org servesCuisine
  adresse: { rue: string; numero: string; cp: string; commune: string; pays: string };
  geo: { lat: number; lon: number } | null; // inconnu au dossier
  telephone: string; // format international
  email: { valeur: string; placeholder: boolean };
  reservation: { outil: string; url: string } | null; // aucune réservation au dossier
  horaires: Horaire[];
  horairesNote: string;
  reseaux: Reseau[];
  carte: Categorie[];
  menus: Menu[];
  histoire: string[]; // un paragraphe par entrée
  avis: never[]; // aucun avis affiché par le client : jamais inventé
  photos: Photo[];
  valeurs: string[];
}

const photo = (src: string, alt: string, largeur: number, hauteur: number): Photo => ({ src, alt, largeur, hauteur, placeholder: false });
const j = (jour: Jour, bar: [string, string], cuisine: [string, string]): Horaire => ({
  jour,
  creneaux: [{ ouverture: bar[0], fermeture: bar[1] }],
  cuisine: { ouverture: cuisine[0], fermeture: cuisine[1] },
});

export const site: Restaurant = {
  slug: 'les-grignoux',
  nom: 'Brasserie Sauvenière',
  groupe: 'Les Grignoux',
  baseline: 'La brasserie des cinémas Les Grignoux, à Liège : plats faits maison, produits bio ou régionaux, service au comptoir.',
  description:
    'Brasserie Sauvenière à Liège, à côté du cinéma : plats faits maison, produits bio ou régionaux, terrasse ombragée et bière locale La Grignoux dorée.',
  url: 'http://www.grignoux.be',
  typeCuisine: 'Brasserie, cuisine maison, produits bio ou régionaux',
  adresse: { rue: 'Place Xavier Neujean', numero: '12', cp: '4000', commune: 'Liège', pays: 'BE' },
  geo: null,
  telephone: '+32 4 222 27 78',
  email: { valeur: 'contact@grignoux.be', placeholder: false },
  reservation: null,
  horaires: [
    j('lundi', ['11:00', '23:00'], ['12:00', '21:00']),
    j('mardi', ['11:00', '23:00'], ['12:00', '21:00']),
    j('mercredi', ['11:00', '23:00'], ['12:00', '21:00']),
    j('jeudi', ['11:00', '24:00'], ['12:00', '21:00']),
    j('vendredi', ['11:00', '24:00'], ['12:00', '22:00']),
    j('samedi', ['12:00', '24:00'], ['12:00', '22:00']),
    j('dimanche', ['12:00', '23:00'], ['12:00', '21:00']),
  ],
  horairesNote:
    "Horaires du site actuel, indiqués « du 1er avril au 31 décembre » (à confirmer pour le reste de l'année). Dernier verre 30 minutes avant la fermeture. Jours fériés : bar 12h à 23h, cuisine 12h à 21h.",
  reseaux: [{ nom: 'Facebook', url: 'https://www.facebook.com/Grignoux/' }],
  carte: carteJson as Categorie[],
  menus: [
    {
      nom: 'La suggestion du chef',
      prix: '15 €',
      description: 'Plat du jour, plat végétarien ou soupe du jour, avec un soft ou un café. Du lundi au vendredi, de 12h à 14h.',
      placeholder: false,
    },
    {
      nom: 'CinéMiam',
      prix: '30 €',
      description: 'Un repas à la brasserie, un café offert et un film au cinéma Sauvenière, au choix le jour même selon les places.',
      placeholder: false,
    },
  ],
  histoire: [
    "La Brasserie Sauvenière est la brasserie des cinémas Les Grignoux, à côté du cinéma Sauvenière, au cœur de Liège. Le cadre est architectural : un escalier tournant sombre, des banquettes vertes, des tables hautes et un comptoir.",
    "La carte fait la part belle aux produits bio ou régionaux, avec des suggestions végétariennes tous les jours. Tous les plats sont faits maison.",
    "On commande au comptoir, puis un « brailleux » prévient quand le plat est prêt. Le wifi est gratuit, et la maison accueille aussi des concerts, des expositions et des événements.",
  ],
  avis: [],
  photos: [
    photo('/photos/salle-brasserie.webp', 'Salle de la Brasserie Sauvenière : escalier tournant sombre, banquettes vertes, tables hautes et comptoir vert au fond', 1200, 675),
    photo('/photos/salle-cafeo.webp', 'Salle du Caféo à Namur : clients attablés devant des assiettes, plafond à rails de spots', 1200, 675),
  ],
  valeurs: [
    'Produits bio ou régionaux',
    'Plats faits maison',
    'Suggestions végétariennes',
    'La Grignoux dorée, bière bio et locale',
    "Label « C'est pas la mère à boire »",
    'Projet Duo2Change avec l’asbl INTERRA',
  ],
};

/** Photo par chemin (erreur explicite si le chemin n'existe pas : un gabarit ne doit pas pointer dans le vide). */
export function photoDe(src: string): Photo {
  const p = site.photos.find((x) => x.src === src);
  if (!p) throw new Error(`Photo inconnue dans site.ts : ${src}`);
  return p;
}

/** Adresse sur une ligne. */
export const adresseLigne = (r: Restaurant = site) => `${r.adresse.rue} ${r.adresse.numero}, ${r.adresse.cp} ${r.adresse.commune}`;

const hm = (t: string) => (t === '24:00' ? '00:00' : t);
/** Horaires lisibles : « 11:00 à 23:00 » (bar), cuisine à part. */
export const horaireTexte = (h: Horaire) =>
  h.creneaux.length ? h.creneaux.map((c) => `${c.ouverture} à ${hm(c.fermeture)}`).join(', ') : h.note || 'fermé';
export const cuisineTexte = (h: Horaire) => (h.cuisine ? `${h.cuisine.ouverture} à ${hm(h.cuisine.fermeture)}` : '');
export const heureAffichee = hm;

/** Téléphone pour href="tel:" (sans espaces). */
export const telHref = (r: Restaurant = site) => `tel:${r.telephone.replace(/\s+/g, '')}`;

/** Plan : coordonnées inconnues, recherche par adresse. */
export const planHref = (r: Restaurant = site) =>
  r.geo
    ? `https://www.openstreetmap.org/?mlat=${r.geo.lat}&mlon=${r.geo.lon}#map=18/${r.geo.lat}/${r.geo.lon}`
    : `https://www.openstreetmap.org/search?query=${encodeURIComponent(adresseLigne(r))}`;

// ---------------------------------------------------------------------------------------------
// Contenu propre au gabarit « Guinguette », adapté.
// ---------------------------------------------------------------------------------------------

export type ObjetId = 'frites' | 'fourchette' | 'verre' | 'parasol' | 'bouteille' | 'citron';
export interface Objet { id: ObjetId; label: string; x: number; y: number; r: number; taille: number; mobile: boolean; mx?: number }
export interface Tirage { src: string; alt: string; x: number; y: number; r: number; legende: string; placeholder: boolean }
export interface Picto { categorie: string; picto: ObjetId }

export const guinguette = {
  /** Titre et slogan du hero (copie dérivée du dossier : CinéMiam, faits maison, bière locale). */
  heroTitre: ['Un plat, un verre,', 'un film'],
  slogan: { texte: 'la brasserie à côté du cinéma', placeholder: false },
  objets: [
    { id: 'parasol', label: 'Parasol dessiné au trait', x: 2, y: 1, r: -12, taille: 140, mobile: true, mx: 4 },
    { id: 'verre', label: 'Verre à pied dessiné au trait', x: 84, y: 8, r: 10, taille: 110, mobile: false },
    { id: 'frites', label: 'Cornet de frites dessiné au trait', x: 10, y: 66, r: 8, taille: 130, mobile: true, mx: 40 },
    { id: 'fourchette', label: 'Fourchette dessinée au trait', x: 30, y: 78, r: -40, taille: 120, mobile: false },
    { id: 'bouteille', label: 'Bouteille dessinée au trait', x: 80, y: 60, r: 14, taille: 140, mobile: true, mx: 74 },
    { id: 'citron', label: 'Citron coupé dessiné au trait', x: 62, y: 82, r: -6, taille: 90, mobile: false },
  ] as Objet[],
  /** La table : 8 tirages découpés dans les deux photos du dossier (les trois derniers viennent du Caféo, à Namur). */
  tirages: [
    { src: '/photos/s/escalier.webp', alt: "L'escalier tournant sombre de la Brasserie Sauvenière et sa rampe", x: 5, y: 4, r: -7, legende: "L'escalier", placeholder: false },
    { src: '/photos/s/banquettes.webp', alt: 'Banquettes vertes au premier plan, tables hautes et tabourets derrière', x: 27, y: 2, r: 5, legende: 'Les banquettes vertes', placeholder: false },
    { src: '/photos/s/bar-vert.webp', alt: 'Le comptoir vert de la brasserie, tabourets et table haute devant', x: 49, y: 4, r: -3, legende: 'Le comptoir', placeholder: false },
    { src: '/photos/s/plante.webp', alt: 'Grande plante verte près de la baie vitrée, tables hautes et tabourets', x: 71, y: 2, r: 6, legende: 'Près de la baie', placeholder: false },
    { src: '/photos/s/projecteurs.webp', alt: 'Rails de projecteurs noirs au plafond, comme dans une salle de cinéma', x: 69, y: 64, r: -5, legende: 'Des projecteurs, comme au cinéma', placeholder: false },
    { src: '/photos/s/cafeo-tablee.webp', alt: 'Clients attablés devant des assiettes au Caféo, à Namur', x: 8, y: 62, r: 6, legende: 'Caféo, à Namur', placeholder: false },
    { src: '/photos/s/cafeo-comptoir.webp', alt: 'Entrée du service au comptoir du Caféo, à Namur', x: 31, y: 64, r: -7, legende: 'Au comptoir, Caféo', placeholder: false },
    { src: '/photos/s/cafeo-salle.webp', alt: 'La salle du Caféo, tables en bois et spots au plafond', x: 54, y: 62, r: 4, legende: 'La salle du Caféo', placeholder: false },
  ] as Tirage[],
  /** Pictogramme au trait par catégorie de carte. */
  pictos: [
    { categorie: 'Plats brasserie', picto: 'fourchette' },
    { categorie: 'Plats végétariens', picto: 'citron' },
    { categorie: 'À grignoter', picto: 'frites' },
    { categorie: 'Bières', picto: 'bouteille' },
    { categorie: 'Boissons chaudes', picto: 'verre' },
    { categorie: 'Softs', picto: 'citron' },
  ] as Picto[],
  /** Service : repris du dossier. */
  service: { cuisine: '12h à 21h (22h le vendredi et le samedi)', comptoir: true },
  /** Terrasse et lieu de vie : faits du dossier uniquement. */
  terrasse: {
    texte: "Une vaste terrasse ombragée, isolée des bruits de la ville.",
    points: ['vaste terrasse ombragée', 'isolée des bruits de la ville', 'wifi gratuit', 'concerts, expositions et événements'],
  },
  /** Autres maisons du groupe (dossier). */
  maisons: [
    { nom: 'Café Le Parc', adresse: 'Rue Paul-Joseph Carpay 39, 4020 Liège (Droixhe)', detail: 'Ouvert du mercredi au dimanche, du 1er octobre au 31 mars.', logo: '/photos/logo-le-parc.png', logoLargeur: 360, logoHauteur: 130 },
    { nom: 'Caféo', adresse: 'Rue des Carmes 49, 5000 Namur', detail: 'Autre brasserie du groupe, à Namur.', logo: '/photos/logo-cafeo.png', logoLargeur: 235, logoHauteur: 99 },
    { nom: "Ciné P'tit Dej", adresse: 'Liège et Namur', detail: 'Petit-déjeuner buffet à 9h, puis séance à 11h, le dimanche.' },
  ] as Maison[],
  manifeste: {
    titre: ['Bon, local', 'et accueillant'],
    motItalique: 'accueillant',
    texte: "Des plats faits maison, des produits bio ou régionaux, des suggestions végétariennes chaque jour : la cuisine de la brasserie accompagne vos séances.",
  },
  finale: 'À table !',
};

/** Vrai si l'heure donnée (HH:MM) est dans un créneau. */
export const estOuvert = (h: Horaire, hhmm: string) => h.creneaux.some((c) => c.ouverture <= hhmm && hhmm < c.fermeture);
