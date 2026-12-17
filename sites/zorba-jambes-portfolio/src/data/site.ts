// Tout le contenu du site vit ici. Source : data/restaurants/<slug>/donnees.json et photos/index.json.
// Les trous des données réelles sont comblés par des données fictives marquées `placeholder: true` :
// un gabarit les affiche, la revue les signale, le client les remplace.

export type Jour = 'lundi' | 'mardi' | 'mercredi' | 'jeudi' | 'vendredi' | 'samedi' | 'dimanche';

export interface Creneau { ouverture: string; fermeture: string } // 'HH:MM'
export interface Horaire { jour: Jour; creneaux: Creneau[]; note?: string } // creneaux vide = fermé
export interface Plat { nom: string; description: string; prix: string | null; placeholder: boolean }
export interface Categorie { categorie: string; note?: string | null; plats: Plat[] }
export interface Menu { nom: string; prix: string | null; description: string; placeholder: boolean }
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

import carteJson from './carte.json';

const photo = (src: string, alt: string, largeur: number, hauteur: number): Photo => ({ src, alt, largeur, hauteur, placeholder: false });
const creneaux = [{ ouverture: '11:30', fermeture: '14:00' }, { ouverture: '18:00', fermeture: '22:00' }];

export const site: Restaurant = {
  slug: 'zorba-jambes',
  nom: 'Le Zorba',
  baseline: 'Cuisine grecque et grillades au feu de bois à Jambes, depuis 1972.',
  description:
    'Le Zorba, restaurant grec à Jambes (Namur) : brochettes à la grecque, grillades au feu de bois, mezze et pâtisseries grecques, une maison familiale depuis 1972.',
  url: 'http://www.zorbajambes.be/',
  typeCuisine: 'Cuisine grecque',
  adresse: { rue: 'Avenue du Bourgmestre Jean Materne', numero: '179', cp: '5100', commune: 'Jambes', pays: 'BE' },
  geo: { lat: 50.45555, lon: 4.87495 },
  telephone: '+32 81 30 31 98',
  email: { valeur: 'info@zorbajambes.be', placeholder: false },
  reservation: { outil: 'téléphone', url: null },
  horaires: [
    { jour: 'lundi', creneaux },
    { jour: 'mardi', creneaux: [], note: 'fermé' },
    { jour: 'mercredi', creneaux },
    { jour: 'jeudi', creneaux },
    { jour: 'vendredi', creneaux },
    { jour: 'samedi', creneaux },
    { jour: 'dimanche', creneaux },
  ],
  reseaux: [{ nom: 'Facebook', url: 'https://www.facebook.com/LeZorbaJambes/' }],
  carte: carteJson as Categorie[],
  menus: [
    { nom: 'Menu événement', prix: null, description: 'Le samedi soir, pour fêter un événement : dix personnes au maximum, menu adapté sur demande.', placeholder: false },
  ],
  histoire: [
    'Le Zorba est une maison de Jambes qui existe depuis 1972.',
    'Depuis 1982, Monsieur et Madame Sopa Ekrem et leurs fils vous y souhaitent la bienvenue : une entreprise familiale.',
    'La cuisine est grecque et traditionnelle. La spécialité de la maison, ce sont les brochettes à la grecque, et les grillades cuisent au feu de bois.',
    'Chaque plat est servi avec une salade mixte et un accompagnement au choix : pâtes grecques, frites maison ou pomme de terre au four beurre à l’ail.',
    'Au dessert, on choisit parmi des pâtisseries grecques, baklava et kadaïfi, et le café grec se commande sketos ou metrios.',
  ],
  equipe: [{ nom: 'Famille Sopa Ekrem et fils', role: 'Propriétaires et exploitants depuis 1982', placeholder: false }],
  avis: [],
  photos: [
    photo('/photos/facade-soir.webp', 'Façade du restaurant de soir, enseigne néon « Le Zorba » et terrasse avec parasols', 1800, 1078),
    photo('/photos/salle.webp', 'Salle du restaurant, tables dressées avec nappes rouges et bar en fond', 1800, 1082),
    photo('/photos/grillades.webp', 'Assiette de grillades, côtelettes et brochette, avec salade, feta et pâtes grecques à la sauce tomate', 1800, 1202),
    photo('/photos/scampis.webp', 'Scampis grillés alignés sur une assiette, avec salade et sauce', 1800, 1202),
    photo('/photos/poisson.webp', 'Filets de poisson poêlés avec salade, feta et pâtes grecques', 1800, 1202),
    photo('/photos/grillade-gros-plan.webp', 'Gros plan de viande grillée, chou rouge et carottes râpées', 1800, 1202),
    photo('/photos/salade-assiette.webp', 'Salade mixte en assiette : tomate, olive, oignon, feta, chou rouge et carotte râpée', 1800, 1202),
    photo('/photos/salade-feta.webp', 'Salade composée sur assiette carrée : feta, olive, piment doux, chou et carotte râpée', 1800, 1202),
    photo('/photos/salade-bol.webp', 'Salade grecque dans un bol : tomate, olives, feta, piments et oignon, avec du pain', 1800, 1202),
    photo('/photos/grillades-detail.webp', 'Détail de l’assiette de grillades : viande grillée et salade', 640, 640),
    photo('/photos/scampis-detail.webp', 'Détail des scampis grillés sur salade', 640, 640),
    photo('/photos/poisson-detail.webp', 'Détail des filets de poisson poêlés', 640, 640),
  ],
  valeurs: ['Cuisine grecque traditionnelle', 'Entreprise familiale', 'Grillades au feu de bois'],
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

export type ObjetId = 'frites' | 'fourchette' | 'verre' | 'parasol' | 'bouteille' | 'citron' | 'brochette';
export interface Objet { id: ObjetId; label: string; x: number; y: number; r: number; taille: number; mobile: boolean; mx?: number }
export interface Tirage { src: string; alt: string; x: number; y: number; r: number; legende: string; placeholder: boolean }
export interface AvisExemple { texte: string; note: number; r: number; placeholder: true }
export interface Picto { categorie: string; picto: ObjetId }

const t = (src: string, x: number, y: number, r: number, legende: string): Tirage => ({ src, alt: photoDe(src).alt, x, y, r, legende, placeholder: false });

export const guinguette = {
  /** Titre et slogan du hero : le slogan reprend la spécialité et l'année du dossier (faits, pas d'invention). */
  heroTitre: ['À table,', 'à la grecque'],
  slogan: { texte: 'brochettes et grillades au feu de bois, depuis 1972', placeholder: false },
  objets: [
    { id: 'parasol', label: 'Parasol dessiné au trait', x: 6, y: 10, r: -12, taille: 150, mobile: true, mx: 4 },
    { id: 'verre', label: 'Verre à pied dessiné au trait', x: 84, y: 8, r: 10, taille: 110, mobile: false },
    { id: 'brochette', label: 'Brochette dessinée au trait', x: 10, y: 62, r: 8, taille: 140, mobile: true, mx: 40 },
    { id: 'fourchette', label: 'Fourchette dessinée au trait', x: 30, y: 78, r: -40, taille: 120, mobile: false },
    { id: 'bouteille', label: 'Bouteille dessinée au trait', x: 80, y: 60, r: 14, taille: 140, mobile: true, mx: 74 },
    { id: 'citron', label: 'Citron coupé dessiné au trait', x: 62, y: 82, r: -6, taille: 90, mobile: false },
  ] as Objet[],
  /** La table : 12 tirages (9 photos du site client, dont 3 en détail recadré). */
  tirages: [
    t('/photos/grillades.webp', 3, 4, -7, 'Les grillades'),
    t('/photos/facade-soir.webp', 22, 2, 5, 'La façade, le soir'),
    t('/photos/scampis.webp', 41, 5, -3, 'Les scampis'),
    t('/photos/salade-bol.webp', 60, 3, 8, 'Salade grecque'),
    t('/photos/salle.webp', 79, 6, -5, 'La salle'),
    t('/photos/poisson.webp', 8, 64, 6, 'Le poisson poêlé'),
    t('/photos/grillade-gros-plan.webp', 27, 67, -9, 'Au feu de bois'),
    t('/photos/salade-feta.webp', 46, 64, 4, 'Feta et piment doux'),
    t('/photos/grillades-detail.webp', 65, 67, -6, 'De près'),
    t('/photos/scampis-detail.webp', 83, 63, 7, 'Scampis, en détail'),
    t('/photos/salade-assiette.webp', 3, 34, 3, 'Salade mixte'),
    t('/photos/poisson-detail.webp', 84, 33, -4, 'Poisson poêlé'),
  ] as Tirage[],
  pictos: [
    { categorie: 'Entrées froides', picto: 'citron' },
    { categorie: 'Entrées chaudes', picto: 'fourchette' },
    { categorie: 'Plats', picto: 'frites' },
    { categorie: 'Pour les juniors', picto: 'parasol' },
    { categorie: 'Grillades', picto: 'brochette' },
    { categorie: 'Desserts', picto: 'parasol' },
    { categorie: 'Thés', picto: 'verre' },
    { categorie: 'Boissons', picto: 'bouteille' },
  ] as Picto[],
  /** Avis : aucun extrait citable au dossier. Les notes tierces sont affichées avec leur source, les cartes d'exemple sont marquées. */
  notes: [
    { source: 'Restaurant Guru', valeur: '4,2 sur 5', detail: '1085 avis', },
    { source: 'La Carte', valeur: '4,0 sur 5', detail: '402 avis' },
  ],
  avisExemples: [] as AvisExemple[],
  _avisExemplesRetires: [
    { texte: 'Un accueil aimable, une salle familiale, et des portions généreuses.', note: 5, r: -4, placeholder: true },
    { texte: 'Les brochettes à la grecque arrivent avec la salade et les frites maison. On repart rassasié.', note: 5, r: 3, placeholder: true },
    { texte: 'Le baklava pour finir, un café grec, et on ne regarde plus l’heure.', note: 5, r: -2, placeholder: true },
  ] as AvisExemple[],
  /** Menu événement du samedi soir : sans prix au dossier. */
  evenement: { max: 10, jour: 'samedi soir' },
  terrasse: {
    connue: false,
    placeholder: true,
    texte: 'La photo de la façade montre une terrasse avec parasols. Sa capacité et ses jours d’ouverture ne sont pas précisés ici : à demander au restaurant.',
  },
  emporter: { connu: true, placeholder: false },
  manifeste: {
    titre: ['Une table grecque,', 'tenue en famille'],
    motItalique: 'en famille',
    texte: 'Brochettes à la grecque, grillades au feu de bois, mezze et pâtisseries grecques : la cuisine de la famille Sopa Ekrem, à Jambes, depuis 1982.',
  },
  finale: 'Kali orexi !',
};

/** Vrai si l'heure donnée (HH:MM) est dans un créneau. */
export const estOuvert = (h: Horaire, hhmm: string) => h.creneaux.some((c) => c.ouverture <= hhmm && hhmm < c.fermeture);
