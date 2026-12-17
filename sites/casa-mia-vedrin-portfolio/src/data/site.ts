// Tout le contenu du site vit ici. Source : data/restaurants/casa-mia-vedrin/ (donnees.json, dossier.md, photos/index.json) ; la carte vit dans carte.json (extraite de donnees.json).
import carteJson from './carte.json';
// Les trous des données réelles sont comblés par des données fictives marquées `placeholder: true` :
// un gabarit les affiche, la revue les signale, le client les remplace.

export type Jour = 'lundi' | 'mardi' | 'mercredi' | 'jeudi' | 'vendredi' | 'samedi' | 'dimanche';

export interface Creneau { ouverture: string; fermeture: string } // 'HH:MM'
export interface Horaire { jour: Jour; creneaux: Creneau[]; note?: string } // creneaux vide = fermé
export interface Plat { nom: string; description: string; prix: string | null; placeholder: boolean }
export interface Categorie { categorie: string; groupe?: string | null; note?: string | null; plats: Plat[] }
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
  geo: { lat: number; lon: number };
  telephone: string; // format international
  email: { valeur: string; placeholder: boolean };
  reservation: { outil: string; url: string | null };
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

const photo = (nom: string, alt: string, largeur: number, hauteur: number): Photo => ({ src: `/photos/${nom}.webp`, alt, largeur, hauteur, placeholder: false });

const carte: Categorie[] = (carteJson as any[]).map((c) => ({
  categorie: c.categorie,
  groupe: c.groupe,
  note: c.note,
  plats: c.plats.map((p: any) => ({ nom: p.nom, description: p.description || '', prix: p.prix, placeholder: false })),
}));

export const site: Restaurant = {
  slug: 'casa-mia-vedrin',
  nom: 'Casa Mia',
  baseline: 'Pizzeria familiale au cœur de Vedrin : pizzas, pâtes et escalopes.',
  description: 'Casa Mia, pizzeria familiale à Vedrin (Namur) : une quarantaine de pizzas, des pâtes, des escalopes panées. Ouvert du mercredi au dimanche soir, et le vendredi midi.',
  url: 'https://casamiavedrin.be',
  typeCuisine: 'Pizzeria, cuisine italienne',
  adresse: { rue: 'Rue de la Sitrée', numero: '1', cp: '5020', commune: 'Vedrin', pays: 'BE' },
  geo: { lat: 50.5031, lon: 4.873 },
  telephone: '+32 81 21 50 22',
  email: { valeur: '', placeholder: true }, // l'adresse du dossier est celle de la société, à confirmer : jamais affichée
  reservation: { outil: 'téléphone', url: null }, // aucun outil en ligne au dossier
  horaires: [
    { jour: 'lundi', creneaux: [] },
    { jour: 'mardi', creneaux: [] },
    { jour: 'mercredi', creneaux: [{ ouverture: '18:00', fermeture: '22:00' }] },
    { jour: 'jeudi', creneaux: [{ ouverture: '18:00', fermeture: '22:00' }] },
    { jour: 'vendredi', creneaux: [{ ouverture: '12:00', fermeture: '13:30' }, { ouverture: '18:00', fermeture: '22:00' }] },
    { jour: 'samedi', creneaux: [{ ouverture: '18:00', fermeture: '22:00' }] },
    { jour: 'dimanche', creneaux: [{ ouverture: '18:00', fermeture: '22:00' }] },
  ],
  reseaux: [
    { nom: 'Facebook', url: 'https://www.facebook.com/1492433131067959' },
    { nom: 'Fiche Google', url: 'https://g.page/pizzeria-casa-mia-vedrin' },
  ],
  carte,
  menus: [], // menus du jour et formules : inconnus au dossier
  histoire: [
    'Casa Mia est une pizzeria familiale installée au cœur du village de Vedrin, en province de Namur, depuis plus de douze ans.',
    'La maison se dit celle de la simplicité, de la convivialité et de la générosité. La carte est variée : un grand nombre de pizzas, des pâtes et de succulentes escalopes.',
    'Les viandes viennent de la Boucherie Originelle, en circuit court : la carte invite à « manger local ».',
  ],
  equipe: [],
  avis: [],
  photos: [
    photo('salle', 'Salle à manger : tables noires, murs rouges et gris, cuisine ouverte au fond', 800, 564),
    photo('plateaux-antipasti', 'Deux plateaux de charcuteries et antipasti', 940, 705),
    photo('pizza-jambon-artichauts', 'Pizza au jambon et artichauts, base crème', 287, 287),
    photo('pizza-sortie-four', 'Pizza margherita sortant du four à bois', 450, 393),
    photo('four-a-bois', 'Intérieur du four à bois avec pizzas en cuisson', 350, 309),
    photo('planche-charcuterie', 'Planche de charcuteries italiennes sur plateau en bois', 450, 300),
    photo('melone-di-parma', 'Assiette de jambon cru et melon', 287, 287),
    photo('carpaccio', 'Carpaccio de bœuf, roquette, parmesan et tomates cerises', 600, 434),
    photo('tagliatelles-scampis', 'Tagliatelles aux scampis et roquette', 450, 600),
    photo('tagliatelles-sauce-rose', 'Assiette de tagliatelles à la sauce crémeuse', 450, 600),
    photo('salle-nappes-vichy', 'Salle aux nappes à carreaux rouges et blancs, comptoir pizza au fond', 580, 427),
    photo('salle-etageres-vins', 'Table dressée à carreaux rouges devant des étagères à bouteilles', 620, 349),
    photo('dessert-piadina-chocolat', 'Dessert sur base de pâte à pizza, chocolat, framboises et chantilly', 450, 600),
    photo('salade-burrata', 'Salade de pâtes à la roquette, tomates et burrata', 450, 600),
  ],
  valeurs: ['Simplicité', 'Convivialité', 'Générosité', 'Circuit court pour les viandes'],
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
// Contenu propre au gabarit « Guinguette ». Tout ce qui n'est pas prouvé par dossier.md porte un
// drapeau `placeholder: true` et une marque visible là où il s'affiche.
// ---------------------------------------------------------------------------------------------

export type ObjetId = 'pizza' | 'fourchette' | 'verre' | 'parasol' | 'bouteille' | 'citron';
export interface Objet { id: ObjetId; label: string; x: number; y: number; r: number; taille: number; mobile: boolean; mx?: number }
export interface Tirage { src: string; alt: string; cote: number; x: number; y: number; r: number; legende: string; placeholder: boolean }
export interface AvisExemple { texte: string; note: number; r: number; placeholder: true }
export interface Picto { categorie: string; picto: ObjetId }

/** Photo d'un tirage : alt = sujet du dossier, côté = carré recadré réellement généré (public/photos/s/). */
const tirage = (nom: string, legende: string, cote: number, x: number, y: number, r: number): Tirage => {
  const p = photoDe(`/photos/${nom}.webp`);
  return { src: p.src, alt: p.alt, cote, x, y, r, legende, placeholder: false };
};

/** Prix, nom et description d'un plat de la carte par nom exact (erreur explicite si absent). */
const plat = (cat: string, nom: string): Plat => {
  const p = site.carte.find((c) => c.categorie === cat)?.plats.find((x) => x.nom === nom);
  if (!p) throw new Error(`Plat inconnu : ${cat} / ${nom}`);
  return p;
};

export const guinguette = {
  /** Titre et slogan du hero. Le slogan reprend la revendication de la maison (la-carte.be). */
  heroTitre: ['La pizza,', 'en famille'],
  slogan: { texte: 'simplicité, convivialité et générosité', placeholder: false },
  /** Objets au trait du hero : position en % de la section, rotation en degrés. `mobile` = reste visible en 390 px. */
  objets: [
    { id: 'parasol', label: 'Parasol dessiné au trait', x: 6, y: 10, r: -12, taille: 150, mobile: true, mx: 4 },
    { id: 'verre', label: 'Verre à pied dessiné au trait', x: 84, y: 8, r: 10, taille: 110, mobile: false },
    { id: 'pizza', label: 'Pizza dessinée au trait', x: 10, y: 66, r: 8, taille: 140, mobile: true, mx: 40 },
    { id: 'fourchette', label: 'Fourchette dessinée au trait', x: 30, y: 78, r: -40, taille: 120, mobile: false },
    { id: 'bouteille', label: 'Bouteille dessinée au trait', x: 80, y: 60, r: 14, taille: 140, mobile: true, mx: 74 },
    { id: 'citron', label: 'Citron coupé dessiné au trait', x: 62, y: 82, r: -6, taille: 90, mobile: false },
  ] as Objet[],
  /** La table : 12 tirages à cadre blanc (photos du dossier, légendes d'après le champ `sujet`), positions en % et rotation. */
  tirages: [
    tirage('pizza-sortie-four', 'Sortie du four à bois', 393, 4, 6, -7),
    tirage('plateaux-antipasti', 'Plateaux d’antipasti', 640, 22, 2, 5),
    tirage('tagliatelles-scampis', 'Tagliatelles aux scampis', 450, 42, 4, -3),
    tirage('four-a-bois', 'Le four à bois', 309, 62, 3, 8),
    tirage('salle-nappes-vichy', 'Nappes à carreaux', 427, 80, 8, -5),
    tirage('carpaccio', 'Carpaccio de bœuf', 434, 2, 44, 6),
    tirage('dessert-piadina-chocolat', 'Dessert au chocolat', 450, 20, 52, -9),
    tirage('pizza-jambon-artichauts', 'Jambon et artichauts', 287, 40, 48, 4),
    tirage('salade-burrata', 'Salade de pâtes, burrata', 450, 58, 54, -6),
    tirage('planche-charcuterie', 'Charcuteries italiennes', 300, 78, 50, 7),
    tirage('salle-etageres-vins', 'Étagères à bouteilles', 349, 12, 26, 3),
    tirage('melone-di-parma', 'Jambon cru et melon', 287, 68, 28, -4),
  ] as Tirage[],
  /** Pictogramme au trait par catégorie de carte (préfixe du nom de catégorie). */
  pictos: [
    { categorie: 'Pizzas', picto: 'pizza' },
    { categorie: 'Pâtes', picto: 'fourchette' },
    { categorie: 'Viandes', picto: 'fourchette' },
    { categorie: 'Entrées', picto: 'citron' },
    { categorie: 'Salades', picto: 'citron' },
    { categorie: 'Desserts', picto: 'parasol' },
    { categorie: 'Apéritifs', picto: 'verre' },
    { categorie: 'Digestifs', picto: 'bouteille' },
    { categorie: 'Boissons chaudes', picto: 'verre' },
    { categorie: 'Softs', picto: 'bouteille' },
    { categorie: 'Bières', picto: 'bouteille' },
  ] as Picto[],
  /** Sélection de la page d'accueil : plats réels de la carte (octobre 2023), la carte complète est sur /carte/. */
  selection: [
    { categorie: 'Pizzas', plats: ['Margharita', 'Prosciutto', 'Quattro Stagioni', 'Quattro Formaggi', 'Casa Mia (Maison)', 'Rucola'].map((n) => plat('Pizzas', n)) },
    { categorie: 'Pâtes', plats: ['Spaghetti Bolognaise', 'Tagliatelle Carbonara', 'Tagliatelle Scampis', 'Macaroni Quattro formaggi', 'Lasagne (20 min.)'].map((n) => plat('Pâtes', n)) },
    { categorie: 'Viandes', plats: ['Escalope panée de veau', 'Escalope Casa Mia (panée)', 'Escalope Ardennaise'].map((n) => plat('Viandes', n)) },
    { categorie: 'Desserts', plats: ['Tiramisu maison classique', 'Dame blanche', 'Tartufo Nero'].map((n) => plat('Desserts', n)) },
  ] as Categorie[],
  /** Avis d'exemple : aucun avis réel au dossier ; sans nom ni source, étiquetés « Exemple d'avis » à l'écran. */
  avisExemples: [
    { texte: 'Une pizza généreuse, des pâtes comme on les aime : on repart rassasiés.', note: 5, r: -4, placeholder: true },
    { texte: 'On y va en famille, et chacun trouve son bonheur sur la carte.', note: 5, r: 3, placeholder: true },
    { texte: 'Le tiramisu maison pour finir : la table est d’accord.', note: 5, r: -2, placeholder: true },
    { texte: 'Simple, convivial, généreux : l’adresse de village qu’on garde pour les bons soirs.', note: 5, r: 5, placeholder: true },
  ] as AvisExemple[],
  /** Nombre de pizzas annoncé par le dossier (constante, jamais calculée). */
  pizzas: 'Une quarantaine de pizzas',
  /** Mentions de carte tirées du dossier. */
  bonASavoir: [
    'Tiramisu maison : du vendredi au dimanche.',
    'Viandes de la Boucherie Originelle, en circuit court.',
    'Pâtes : supplément tortellini 2 €.',
  ],
  /** Sur place : faits du dossier (suggestions la-carte.be). Places, jours et horaires de la terrasse : inconnus. */
  surPlace: {
    points: ['Terrasse', 'Wifi', 'Parking public', 'Plats enfants', 'Plats végétariens', 'Service traiteur'],
    paiements: ['Visa', 'MasterCard', 'Maestro', 'Bancontact'],
    terrasse: { connue: true, detailsPlaceholder: true },
  },
  /** Carte datée : la carte du dossier date d'octobre 2023. */
  carteDate: 'Carte du 10 octobre 2023 : prix et plats à confirmer avec le restaurant',
  manifeste: {
    titre: ['Simple, convivial', 'et généreux'],
    motItalique: 'généreux',
    texte: 'L’endroit de la simplicité, de la convivialité et de la générosité, au cœur du village de Vedrin depuis plus de douze ans.',
  },
  finale: 'À table !',
};

/** Vrai si l'heure donnée (HH:MM) est dans un créneau. */
export const estOuvert = (h: Horaire, hhmm: string) => h.creneaux.some((c) => c.ouverture <= hhmm && hhmm < c.fermeture);
