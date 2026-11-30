// Tout le contenu du site vit ici. Source : data/restaurants/parfums-d-asie/{dossier.md,donnees.json}.
// Une donnée, un drapeau : `placeholder: true` ne vaut que pour le champ qu'il accompagne. Toute sous-donnée non
// prouvée par le dossier a son propre drapeau et une marque visible là où elle s'affiche (« exemple », « illustratif »).
// La carte réelle (116 plats numérotés, 8 catégories) vient de src/data/carte.json, tiré de donnees.json par script.
// Aucun plat n'est inventé : les descriptions sont vides (le dossier n'en donne aucune) et rien n'est rendu à leur place.

export type Jour = 'lundi' | 'mardi' | 'mercredi' | 'jeudi' | 'vendredi' | 'samedi' | 'dimanche';
export type Service = 'midi' | 'soir';
export type Badge = 'végé' | 'maison' | 'local' | 'thaï';
export type Groupe = 'entrees' | 'plats' | 'accomp';

export interface Creneau { ouverture: string; fermeture: string } // 'HH:MM'
export interface Horaire { jour: Jour; creneaux: Creneau[]; note?: string } // creneaux vide = fermé
export interface Plat {
  nom: string;
  description: string; // vide si le dossier ne donne que le nom
  numero?: string; // numéro de la carte (« 40 », « 72C »)
  prix: string | null; // null = compris dans le menu
  placeholder: boolean; // le plat lui-même est-il une invention ?
  badges?: Badge[];
  apercu?: string; // photo 4:5 dans public/photos (aperçu flottant / vignette mobile)
}
export interface Categorie {
  categorie: string;
  service: Service | 'tous';
  groupe: Groupe; // onglet de l'ardoise
  exemple: boolean; // catégorie entière composée de lignes d'exemple
  note?: string; // affichée sous le titre de catégorie
  prix?: string; // prix du menu quand les plats n'en ont pas
  plats: Plat[];
}
export interface Menu { nom: string; prix: string; description: string; quand: string; placeholder: boolean }
export interface Membre { nom: string; role: string; rolePlaceholder: boolean; photo?: string; placeholder: boolean }
export interface Avis { texte: string; auteur: string; source: string; date: string; note?: number; placeholder: boolean }
export interface Photo { src: string; alt: string; largeur: number; hauteur: number; placeholder: boolean }
export interface Reseau { nom: string; url: string }
export interface Suggestion { jour: Jour; texte: string; prix: string | null; placeholder: boolean }

export interface Restaurant {
  slug: string;
  nom: string;
  nomLignes: [string, string]; // le nom en deux lignes sur l'ardoise
  baseline: string;
  description: string;
  url: string;
  typeCuisine: string;
  adresse: { rue: string; numero: string; cp: string; commune: string; pays: string };
  acces: { texte: string; placeholder: boolean }[];
  geo: { lat: number; lon: number };
  telephone: string;
  email: { valeur: string; placeholder: boolean };
  reservation: { outil: string; url: string; note: string };
  cadeau: { montants: string; note: string; url: string };
  privatisation: { texte: string; placeholder: boolean };
  horaires: Horaire[];
  reseaux: Reseau[];
  suggestions: Suggestion[];
  carte: Categorie[];
  menus: Menu[];
  histoire: string[];
  equipe: Membre[];
  avis: Avis[];
  photos: Photo[];
  motsSalle: string[]; // mots géants empilés de la section salle (tous prouvés par le dossier)
  valeurs: string[];
}

import carteJson from './carte.json';

const photo = (src: string, alt: string, largeur: number, hauteur: number, placeholder = false): Photo => ({ src, alt, largeur, hauteur, placeholder });
const reel = (nom: string, apercu?: string): Plat => ({ nom, description: '', prix: null, placeholder: false, apercu });
const ex = (nom: string, description: string, prix: string, apercu?: string, badges?: Badge[]): Plat => ({ nom, description, prix, placeholder: true, apercu, badges });

const M: Creneau = { ouverture: '11:30', fermeture: '14:30' };
const S: Creneau = { ouverture: '17:30', fermeture: '23:00' };
const carte: Categorie[] = carteJson.map((c) => ({
  categorie: c.categorie,
  service: 'tous',
  groupe: c.groupe as Groupe,
  exemple: false,
  plats: c.plats.map((p) => ({ numero: p.numero, nom: p.nom, description: '', prix: p.prix, placeholder: false, badges: p.thai ? (['thaï'] as Badge[]) : undefined })),
}));

/** Onglets de l'ardoise : la carte est la même midi et soir, on la lit par temps du repas. */
export const groupes: { id: Groupe; label: string; sous: string }[] = [
  { id: 'entrees', label: 'Pour commencer', sous: 'Potages, hors-d\u2019œuvres, vapeur' },
  { id: 'plats', label: 'Les plats', sous: 'Volailles, viandes, fruits de mer' },
  { id: 'accomp', label: 'Nouilles, riz, légumes', sous: 'Sautés et chop suey' },
];

/** Numéros des spécialités citées par le site du restaurant (canard laqué pékinois, bœuf teppan, vapeur, plats thaïs). */
export const specialitesNumeros = ['40', '62A', '22', '15'];

export const site: Restaurant = {
  slug: 'parfums-d-asie',
  nom: "Parfums d'Asie",
  nomLignes: ['Parfums', "d'Asie"],
  baseline: 'Cuisine traditionnelle chinoise et thaïlandaise, rue Patenier à Namur.',
  description:
    "Parfums d'Asie, restaurant chinois et thaïlandais à Namur-Salzinnes : la carte de 116 plats, les menus, le lunch à 9 €, les horaires et la réservation, lus en un coup d'œil.",
  url: 'https://www.parfums-dasie.be',
  typeCuisine: 'Cuisine chinoise et thaïlandaise',
  adresse: { rue: 'Rue Patenier', numero: '11', cp: '5000', commune: 'Namur', pays: 'BE' },
  acces: [
    { texte: 'Namur-Salzinnes, rue Patenier 11.', placeholder: false },
  ],
  geo: { lat: 50.46412, lon: 4.845711 },
  telephone: '+32 81 73 88 22',
  email: { valeur: 'parfums.dasie.namur@gmail.com', placeholder: false },
  reservation: { outil: 'Téléphone ou e-mail', url: 'mailto:parfums.dasie.namur@gmail.com', note: 'Réservation par téléphone au 081 73 88 22 ou par message à la maison.' },
  cadeau: { montants: '', note: '', url: '' },
  privatisation: { texte: "Anniversaire, dîner d'affaires : la salle accueille vos tablées.", placeholder: false },
  horaires: [
    { jour: 'lundi', creneaux: [M, S] },
    { jour: 'mardi', creneaux: [S], note: 'soir seulement, fermé le midi sauf jour férié' },
    { jour: 'mercredi', creneaux: [M, S] },
    { jour: 'jeudi', creneaux: [M, S] },
    { jour: 'vendredi', creneaux: [M, S] },
    { jour: 'samedi', creneaux: [M, S] },
    { jour: 'dimanche', creneaux: [M, S] },
  ],
  reseaux: [{ nom: 'Facebook', url: 'https://www.facebook.com/ParfumDAsieNamur' }],
  suggestions: [],
  carte,
  menus: [
    { nom: 'Menu A', prix: '14,80\u00a0€', quand: 'Par personne', description: "Potage piquant ou croquettes de soja au poulet, puis un plat au choix : poulet au curry (31), poulet à l'ananas (34), dés de porc sauce aigre-douce (52) ou chop suey au poulet (100).", placeholder: false },
    { nom: 'Menu B', prix: '16,80\u00a0€', quand: 'Par personne', description: "Potage maïs et crabe, brochette de porc et loempia, puis un plat au choix : poulet sauce Gon-Bao (32), boulettes de porc façon du chef (54), bœuf aux oignons (55) ou chop suey au bœuf (102).", placeholder: false },
    { nom: 'Menu D', prix: '40\u00a0€', quand: 'Pour deux personnes, minimum deux', description: "Potage de raviolis chinois, hors-d'œuvre variés 4 couleurs, puis cinq spécialités à partager : dés de poulet aigre-doux, bœuf sauté sauce pimentée, scampis aux noix de cajou, canard aux champignons parfumés et pousses de bambou, riz sauté cantonnais.", placeholder: false },
    { nom: 'Menu thaïlandais', prix: '22\u00a0€', quand: 'Par personne', description: "Potage piquant aux scampis et à la citronnelle, rouleaux de printemps thaïs, puis un plat au choix : canard laqué au curry et noix de coco (45), scampis aux 5 parfums (72A) ou émincé de bœuf aux légumes, thaï (59).", placeholder: false },
    { nom: 'Lunch', prix: '9\u00a0€', quand: 'Du lundi au vendredi, midi seulement, sauf jours fériés', description: "Un plat au choix parmi quinze (28, 30, 31, 33, 50, 51, 53, 56, 58, 62, 90, 91, 95, 96, 98). À emporter : 8\u00a0€.", placeholder: false },
  ],
  histoire: [
    "Parfums d'Asie est un restaurant de quartier à Namur-Salzinnes, rue Patenier. La cuisine y est traditionnelle, chinoise et thaïlandaise.",
    "Sur la carte, 116 plats numérotés, des potages aux légumes sautés. Le site de la maison met en avant le canard laqué pékinois et le bœuf sauté à la sauce teppan, les spécialités à la vapeur et quelques plats thaïs.",
    "La salle sert pour un anniversaire comme pour un dîner d'affaires. On s'y installe à midi ou le soir, tous les jours de la semaine, et la carte se prend aussi à emporter.",
  ],
  equipe: [],
  avis: [],
  photos: [
    photo('/photos/hero-salle.webp', 'La salle vue depuis la vitrine : lanternes rouges, vases bleus et blancs', 1800, 1200),
    photo('/photos/hero-salle-960.webp', 'La salle vue depuis la vitrine : lanternes rouges, vases bleus et blancs', 960, 640),
    photo('/photos/table-dressee.webp', 'Table dressée : verres, serviettes fuchsia, lanternes', 720, 960),
    photo('/photos/salle-banquettes.webp', 'Salle en longueur, banquettes brun foncé, plafond à LED bleue', 750, 1000),
    photo('/photos/salle-comptoir.webp', 'Salle et comptoir, chaises à coussins fuchsia', 750, 563),
    photo('/photos/salle-mur.webp', 'Salle au mur gris, banquette et chaises fuchsia', 750, 563),
    photo('/photos/tables-vitrine.webp', 'Tables dressées aux serviettes orange, vitrine et orchidée', 750, 1000),
    photo('/photos/bar.webp', 'Comptoir-bar éclairé en bleu, étagères de verres', 750, 750),
    photo('/photos/salle-banquette.webp', 'Longue banquette murale et tables dressées', 750, 750),
  ],
  motsSalle: ['Salle', 'Bar', 'Banquettes'],
  valeurs: ['Cuisine traditionnelle', 'Chinois et thaïlandais', 'Ouvert tous les jours'],
};

/** Photo par chemin (erreur explicite si le chemin n'existe pas). */
export function photoDe(src: string): Photo {
  const p = site.photos.find((x) => x.src === src);
  if (!p) throw new Error(`Photo inconnue dans site.ts : ${src}`);
  return p;
}

export const adresseLigne = (r: Restaurant = site) => `${r.adresse.rue} ${r.adresse.numero}, ${r.adresse.cp} ${r.adresse.commune}`;
export const horaireTexte = (h: Horaire) => (h.creneaux.length ? h.creneaux.map((c) => `${c.ouverture} à ${c.fermeture}`).join(', ') : h.note || 'fermé');
export const telHref = (r: Restaurant = site) => `tel:${r.telephone.replace(/\s+/g, '')}`;
export const carteDe = (service: Service) => site.carte.filter((c) => c.service === service || c.service === 'tous');
/** Créneau d'un service pour un jour : 'midi' = ouverture avant 15:00. */
export const creneauService = (h: Horaire, s: Service) => h.creneaux.find((c) => (s === 'midi' ? c.ouverture < '15:00' : c.ouverture >= '15:00')) || null;
/** Libellé statique des services (repli sans JS de la barre d'état). */
export const servicesTexte = () => 'Tous les jours, midi et soir. Fermé le mardi midi sauf jour férié';

/** Plat de la carte par numéro. */
export const platDe = (numero: string) => site.carte.flatMap((c) => c.plats).find((p) => p.numero === numero);
