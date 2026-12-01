// Tout le contenu du site vit ici. Source : data/restaurants/la-chine-namur/{dossier.md,donnees.json,photos/index.json}.
// Carte : 104 plats numérotés du PDF 2026 (donnees.json), aucune ligne inventée ; descriptions de plats absentes (le PDF ne donne que les intitulés).
// Aucun avis, aucune presse, aucun réseau autre que Facebook : rien n'est affiché là où le dossier ne prouve rien.

export type Jour = 'lundi' | 'mardi' | 'mercredi' | 'jeudi' | 'vendredi' | 'samedi' | 'dimanche';
export type Service = 'midi' | 'soir';
export type Badge = 'végé' | 'maison' | 'local' | 'piquant';

export interface Creneau { ouverture: string; fermeture: string } // 'HH:MM'
export interface Horaire { jour: Jour; creneaux: Creneau[]; note?: string } // creneaux vide = fermé
export interface Plat {
  numero?: string; // numéro de la carte papier
  nom: string;
  description: string; // vide si le dossier ne donne que le nom
  prix: string | null; // null = compris dans le menu
  placeholder: boolean; // le plat lui-même est-il une invention ?
  badges?: Badge[];
  apercu?: string; // photo 4:5 dans public/photos (aperçu flottant / vignette mobile)
}
export interface Categorie {
  categorie: string;
  service: Service | 'tous';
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
  emporter: { remise: string; texte: string };
  horaires: Horaire[];
  reseaux: Reseau[];
  specialites: string[];
  nbPlats: number;
  carte: Categorie[];
  menus: Menu[];
  histoire: string[];
  equipe: Membre[];
  avis: Avis[];
  photos: Photo[];
  motsSalle: string[]; // mots géants empilés de la section salle (tous prouvés par le dossier)
  valeurs: string[];
}

const photo = (src: string, alt: string, largeur: number, hauteur: number, placeholder = false): Photo => ({ src, alt, largeur, hauteur, placeholder });

export const site: Restaurant = {
  slug: 'la-chine-namur',
  nom: 'La Chine',
  nomLignes: ['La', 'Chine'],
  baseline: 'Cuisine traditionnelle chinoise à Namur, par la famille Chen. En salle, au jardin ou à emporter.',
  description: "La Chine, restaurant chinois familial à Namur, Chaussée de Louvain 165 : canard laqué, plats spécial Sichuan, dim sum à la vapeur. Midi et soir, fermé le mercredi.",
  url: 'https://www.lachinenamur.be',
  typeCuisine: 'Cuisine chinoise traditionnelle',
  adresse: { rue: 'Chaussée de Louvain', numero: '165', cp: '5000', commune: 'Namur', pays: 'BE' },
  acces: [],
  geo: { lat: 50.474788, lon: 4.8734607 },
  telephone: '+32 81 41 47 88',
  email: { valeur: 'info@lachinenamur.be', placeholder: false },
  reservation: { outil: 'téléphone', url: 'tel:+3281414788', note: 'La réservation se fait par téléphone.' },
  emporter: { remise: '-10 %', texte: 'sur tous les plats à emporter, hors menus, sur commande par téléphone.' },
  horaires: [
    ...(['lundi', 'mardi'] as Jour[]).map((jour) => ({ jour, creneaux: [{ ouverture: '12:00', fermeture: '14:30' }, { ouverture: '18:00', fermeture: '22:30' }] })),
    { jour: 'mercredi', creneaux: [], note: 'fermé, sauf jour férié' },
    { jour: 'jeudi', creneaux: [{ ouverture: '12:00', fermeture: '14:30' }, { ouverture: '18:00', fermeture: '22:30' }] },
    ...(['vendredi', 'samedi'] as Jour[]).map((jour) => ({ jour, creneaux: [{ ouverture: '12:00', fermeture: '14:30' }, { ouverture: '18:00', fermeture: '23:30' }] })),
    { jour: 'dimanche', creneaux: [{ ouverture: '12:00', fermeture: '14:30' }, { ouverture: '18:00', fermeture: '22:30' }] },
  ],
  reseaux: [{ nom: 'Facebook', url: "https://www.facebook.com/Restaurant.La.Chine.Namur/" }],
  specialites: [
    'Canard laqué, six préparations',
    'Cuisses de grenouilles à l’ail, spécialité maison',
    'Cuisine du Sichuan, marmites et plats « spécial Sichuan »',
    'Nid croquant garni, cinq variétés maison',
    'Dim sum et spécialités cuites à la vapeur',
  ],
  nbPlats: 104,
  carte: [
    {
      categorie: 'Les menus',
      service: 'tous',
      exemple: false,
      note: 'Menus hors remise à emporter.',
      plats: [
        { nom: 'Menu', description: 'Potage, entrée et plat au choix.', prix: "26,50 €", placeholder: false },
        { nom: 'Menu, dès 2 couverts, par personne', description: 'Potage, hors-d’œuvre cinq spécialités, plateau composé.', prix: "31,00 €", placeholder: false },
      ],
    },
    {
      categorie: "Potages",
      service: 'tous',
      exemple: false,
      plats: [
        { numero: "1", nom: "Potage au poulet, champignons et bambou", description: '', prix: "5,50 €", placeholder: false },
        { numero: "2", nom: "Potage nid d’hirondelle", description: '', prix: "5,50 €", placeholder: false },
        { numero: "3", nom: "Potage tomate", description: '', prix: "5,50 €", placeholder: false },
        { numero: "4", nom: "Potage piquant", description: '', prix: "5,50 €", placeholder: false, badges: ['piquant'] },
        { numero: "5", nom: "Potage aux raviolis chinois (won ton)", description: '', prix: "6,50 €", placeholder: false },
        { numero: "6", nom: "Potage aux raviolis de scampis", description: '', prix: "8,00 €", placeholder: false },
        { numero: "7", nom: "Potage au surimi et asperges", description: '', prix: "6,50 €", placeholder: false },
      ],
    },
    {
      categorie: "Entrées",
      service: 'tous',
      exemple: false,
      plats: [
        { numero: "11", nom: "Salade de soja et surimi, poulet ou canard", description: '', prix: "11,00 €", placeholder: false },
        { numero: "12", nom: "Petits rouleaux de printemps (4 pièces)", description: '', prix: "6,50 €", placeholder: false },
        { numero: "13", nom: "Rouleaux de printemps (2 pièces)", description: '', prix: "6,50 €", placeholder: false },
        { numero: "14", nom: "Nems (4 pièces)", description: '', prix: "6,50 €", placeholder: false },
        { numero: "15", nom: "Triangle au curry", description: '', prix: "6,50 €", placeholder: false },
        { numero: "16", nom: "Hors-d’œuvre variés chinois", description: '', prix: "9,00 €", placeholder: false },
        { numero: "17", nom: "Saté de porc", description: '', prix: "7,50 €", placeholder: false },
        { numero: "18", nom: "Saté de poulet", description: '', prix: "7,50 €", placeholder: false },
        { numero: "19", nom: "Brochettes de scampis", description: '', prix: "9,00 €", placeholder: false },
        { numero: "20", nom: "Assortiment de brochettes (porc, poulet et scampis)", description: '', prix: "10,50 €", placeholder: false },
        { numero: "21", nom: "Beignets de scampis (5 pièces)", description: '', prix: "9,00 €", placeholder: false },
        { numero: "22", nom: "Beignets de calamars", description: '', prix: "8,50 €", placeholder: false },
        { numero: "23", nom: "Hors-d’œuvre : 5 spécialités", description: '', prix: "15,00 €", placeholder: false, apercu: "/photos/apercu-assortiment.webp" },
        { numero: "24", nom: "Les 3 dim sum cuits à la vapeur", description: '', prix: "10,00 €", placeholder: false },
        { numero: "25", nom: "Petits fours chinois cuits à la vapeur", description: '', prix: "8,00 €", placeholder: false },
        { numero: "26", nom: "Raviolis chinois aux langoustines cuits à la vapeur", description: '', prix: "8,50 €", placeholder: false },
        { numero: "27", nom: "Shao Mai (bouchées vapeur à la viande et aux scampis)", description: '', prix: "8,50 €", placeholder: false },
        { numero: "28", nom: "Les 5 spécialités cuites à la vapeur", description: '', prix: "16,00 €", placeholder: false },
        { numero: "29", nom: "Coquilles Saint-Jacques cuites à la vapeur", description: '', prix: "13,00 €", placeholder: false },
        { numero: "30", nom: "Cuisses de grenouilles à l’ail", description: '', prix: "10,50 €", placeholder: false, badges: ['maison'] },
        { numero: "31", nom: "Gambas aux 5 épices", description: '', prix: "10,50 €", placeholder: false },
        { numero: "32", nom: "Scampis à l’ail", description: '', prix: "10,50 €", placeholder: false },
      ],
    },
    {
      categorie: "Poulet",
      service: 'tous',
      exemple: false,
      plats: [
        { numero: "41", nom: "Beignets de poulet, sauce aigre-douce", description: '', prix: "14,00 €", placeholder: false },
        { numero: "42", nom: "Poulet aux légumes piquants", description: '', prix: "14,00 €", placeholder: false, badges: ['piquant'] },
        { numero: "43", nom: "Blanc de poulet sauté aux légumes", description: '', prix: "14,00 €", placeholder: false },
        { numero: "44", nom: "Poulet sauce curry", description: '', prix: "14,00 €", placeholder: false },
        { numero: "45", nom: "Poulet sauté au chou chinois", description: '', prix: "14,00 €", placeholder: false },
        { numero: "46", nom: "Poulet aux ananas frais", description: '', prix: "15,00 €", placeholder: false },
        { numero: "47", nom: "Poulet à la sauce tomate", description: '', prix: "14,00 €", placeholder: false },
        { numero: "48", nom: "Dés de poulet aux noix de cajou", description: '', prix: "15,00 €", placeholder: false },
      ],
    },
    {
      categorie: "Porc",
      service: 'tous',
      exemple: false,
      plats: [
        { numero: "51", nom: "Dés de porc en beignet, sauce aigre-douce", description: '', prix: "14,00 €", placeholder: false },
        { numero: "52", nom: "Porc sauté aux légumes piquants Tsai Tsai", description: '', prix: "14,00 €", placeholder: false, badges: ['piquant'] },
        { numero: "53", nom: "Porc sauté aux légumes", description: '', prix: "14,00 €", placeholder: false },
        { numero: "54", nom: "Porc sauce curry", description: '', prix: "14,00 €", placeholder: false },
        { numero: "55", nom: "Porc sauté au chou chinois", description: '', prix: "14,00 €", placeholder: false },
      ],
    },
    {
      categorie: "Bœuf",
      service: 'tous',
      exemple: false,
      plats: [
        { numero: "61", nom: "Bœuf sauté aux oignons", description: '', prix: "16,00 €", placeholder: false },
        { numero: "62", nom: "Filaments de bœuf aux poivrons", description: '', prix: "16,00 €", placeholder: false },
        { numero: "63", nom: "Bœuf sauté aux légumes", description: '', prix: "16,00 €", placeholder: false },
        { numero: "64", nom: "Bœuf sauce curry", description: '', prix: "16,00 €", placeholder: false },
        { numero: "65", nom: "Bœuf sauté au chou chinois", description: '', prix: "16,00 €", placeholder: false },
      ],
    },
    {
      categorie: "Canard",
      service: 'tous',
      exemple: false,
      plats: [
        { numero: "71", nom: "Canard laqué, sauce aigre-douce", description: '', prix: "18,00 €", placeholder: false, apercu: "/photos/apercu-canard.webp" },
        { numero: "72", nom: "Canard laqué aux 8 délices", description: '', prix: "19,00 €", placeholder: false, apercu: "/photos/apercu-canard.webp" },
        { numero: "73", nom: "Canard laqué aux légumes", description: '', prix: "18,00 €", placeholder: false, apercu: "/photos/apercu-canard.webp" },
        { numero: "74", nom: "Canard laqué à l’orange", description: '', prix: "18,00 €", placeholder: false, apercu: "/photos/apercu-canard.webp" },
        { numero: "75", nom: "Canard laqué spécial de Pékin", description: '', prix: "19,00 €", placeholder: false, apercu: "/photos/apercu-canard.webp" },
        { numero: "76", nom: "Canard laqué aux ananas frais", description: '', prix: "18,00 €", placeholder: false, apercu: "/photos/apercu-canard.webp" },
      ],
    },
    {
      categorie: "Scampis",
      service: 'tous',
      exemple: false,
      plats: [
        { numero: "81", nom: "Beignets de scampis, sauce aigre-douce", description: '', prix: "17,00 €", placeholder: false },
        { numero: "82", nom: "Scampis sauce tomate piquante", description: '', prix: "17,00 €", placeholder: false, badges: ['piquant'] },
        { numero: "83", nom: "Scampis aux légumes", description: '', prix: "17,00 €", placeholder: false },
        { numero: "84", nom: "Scampis sautés au curry", description: '', prix: "17,00 €", placeholder: false },
        { numero: "85", nom: "Scampis aux noix de cajou", description: '', prix: "18,00 €", placeholder: false },
        { numero: "86", nom: "Scampis sautés aux ananas frais", description: '', prix: "18,00 €", placeholder: false },
      ],
    },
    {
      categorie: "Poissons et fruits de mer",
      service: 'tous',
      exemple: false,
      plats: [
        { numero: "91", nom: "Gambas grillées aux 5 épices", description: '', prix: "20,00 €", placeholder: false },
        { numero: "92", nom: "Coquilles Saint-Jacques frites aux 5 épices", description: '', prix: "25,00 €", placeholder: false },
        { numero: "93", nom: "Nid croquant garni aux coquilles Saint-Jacques", description: '', prix: "25,00 €", placeholder: false },
        { numero: "94", nom: "Calamars frits aux 5 épices", description: '', prix: "17,00 €", placeholder: false },
        { numero: "95", nom: "Calamars à la mode de Hang Zhou", description: '', prix: "17,00 €", placeholder: false },
        { numero: "96", nom: "Cuisses de grenouilles, sauce piquante", description: '', prix: "20,00 €", placeholder: false, badges: ['piquant'] },
        { numero: "97", nom: "Poisson sauce impériale", description: '', prix: "17,00 €", placeholder: false },
        { numero: "98", nom: "Poisson sauce aigre-douce", description: '', prix: "17,00 €", placeholder: false },
      ],
    },
    {
      categorie: "Spécialités chinoises",
      service: 'tous',
      exemple: false,
      plats: [
        { numero: "100", nom: "Marmite de Sichuan garnie aux fruits de mer", description: '', prix: "20,00 €", placeholder: false, badges: ['piquant'] },
        { numero: "101", nom: "Marmite aux fruits de mer", description: '', prix: "20,00 €", placeholder: false },
        { numero: "102", nom: "Plat garni en marmite de terre", description: '', prix: "17,50 €", placeholder: false },
        { numero: "103", nom: "Plat de la famille chinoise", description: '', prix: "16,50 €", placeholder: false },
        { numero: "104", nom: "Plat spécial 8 délices", description: '', prix: "16,50 €", placeholder: false },
        { numero: "105", nom: "Nid croquant garni (5 variétés maison)", description: '', prix: "17,50 €", placeholder: false },
        { numero: "106", nom: "Agneau aux échalotes vertes", description: '', prix: "18,00 €", placeholder: false },
        { numero: "107", nom: "Poulet farci croustillant, sauce aigre-douce", description: '', prix: "16,50 €", placeholder: false },
        { numero: "108", nom: "Plat végétarien", description: '', prix: "13,00 €", placeholder: false, badges: ['végé'] },
        { numero: "110", nom: "Poulet spécial Sichuan", description: '', prix: "15,00 €", placeholder: false, badges: ['piquant'] },
        { numero: "111", nom: "Bœuf spécial Sichuan", description: '', prix: "17,00 €", placeholder: false, badges: ['piquant'] },
        { numero: "112", nom: "Scampis spécial Sichuan", description: '', prix: "18,00 €", placeholder: false, badges: ['piquant'] },
        { numero: "113", nom: "Calamars spécial Sichuan", description: '', prix: "18,00 €", placeholder: false, badges: ['piquant'] },
        { numero: "114", nom: "Poisson spécial Sichuan", description: '', prix: "18,00 €", placeholder: false, badges: ['piquant'] },
        { numero: "115", nom: "Scampis à l’ail", description: '', prix: "18,00 €", placeholder: false },
        { numero: "116", nom: "Bœuf à la mode de Hang Zhou", description: '', prix: "17,00 €", placeholder: false },
        { numero: "117", nom: "Bœuf Ti Pan au poivre noir", description: '', prix: "17,00 €", placeholder: false },
        { numero: "118", nom: "Cuisses de grenouilles à l’ail", description: '', prix: "21,00 €", placeholder: false },
        { numero: "119", nom: "Canard laqué spécial Sichuan", description: '', prix: "19,50 €", placeholder: false, badges: ['piquant'] },
        { numero: "120", nom: "Agneau Ti Pan", description: '', prix: "19,00 €", placeholder: false },
      ],
    },
    {
      categorie: "Riz sauté",
      service: 'tous',
      exemple: false,
      plats: [
        { numero: "121", nom: "Riz sauté au poulet", description: '', prix: "13,50 €", placeholder: false },
        { numero: "122", nom: "Riz sauté au porc", description: '', prix: "13,50 €", placeholder: false },
        { numero: "123", nom: "Riz sauté au bœuf", description: '', prix: "14,50 €", placeholder: false },
        { numero: "124", nom: "Riz sauté aux scampis", description: '', prix: "15,50 €", placeholder: false },
        { numero: "125", nom: "Riz sauté Yang Chou", description: '', prix: "15,50 €", placeholder: false },
        { numero: "126", nom: "Riz sauté aux légumes", description: '', prix: "12,00 €", placeholder: false },
      ],
    },
    {
      categorie: "Nouilles sautées",
      service: 'tous',
      exemple: false,
      plats: [
        { numero: "131", nom: "Nouilles sautées au poulet", description: '', prix: "13,50 €", placeholder: false },
        { numero: "132", nom: "Nouilles sautées au porc", description: '', prix: "13,50 €", placeholder: false },
        { numero: "133", nom: "Nouilles sautées au bœuf", description: '', prix: "14,50 €", placeholder: false },
        { numero: "134", nom: "Nouilles sautées aux scampis", description: '', prix: "15,50 €", placeholder: false },
        { numero: "135", nom: "Nouilles sautées Yang Chou", description: '', prix: "15,50 €", placeholder: false },
        { numero: "136", nom: "Nouilles sautées aux légumes", description: '', prix: "12,00 €", placeholder: false },
      ],
    },
    {
      categorie: "Vermicelles de riz",
      service: 'tous',
      exemple: false,
      plats: [
        { numero: "141", nom: "Vermicelles de riz sautés au poulet", description: '', prix: "14,50 €", placeholder: false },
        { numero: "142", nom: "Vermicelles de riz sautés au porc", description: '', prix: "14,50 €", placeholder: false },
        { numero: "143", nom: "Vermicelles de riz sautés au bœuf", description: '', prix: "15,50 €", placeholder: false },
        { numero: "144", nom: "Vermicelles de riz sautés aux scampis", description: '', prix: "16,50 €", placeholder: false },
        { numero: "145", nom: "Vermicelles de riz sautés Yang Chou", description: '', prix: "16,50 €", placeholder: false },
      ],
    },
  ],
  menus: [
    { nom: 'Le menu', prix: "26,50 €", quand: 'Par personne', description: "Potage (n° 1 à 5) et entrée (n° 12 à 15) au choix ; plat au choix : beignets de poulet ou de porc sauce aigre-douce, poulet sauté aux légumes, bœuf sauté aux légumes, riz sauté au poulet ou au bœuf, nouilles sautées au poulet ou au bœuf, ou plat végétarien.", placeholder: false },
    { nom: 'Le menu, dès 2 couverts', prix: "31,00 €", quand: 'Par personne, dès 2 couverts', description: "Potage (n° 1 à 5) ; hors-d’œuvre cinq spécialités accompagné de salade de soja ; plateau composé : bœuf sauté aux poivrons et aux épices de saté, canard laqué aux champignons et bambou, scampis sautés aux légumes, beignets de poulet sauce aigre-douce.", placeholder: false },
  ],
  histoire: [
    'La Chine est une entreprise familiale, gérée depuis plusieurs générations par la famille Chen.',
    'Le restaurant de Namur a ouvert en 2000, après le succès de La Chine à Jemappes, fondé dans les années 80.',
    'Aujourd’hui, la famille Chen vous accueille comme toujours, Chaussée de Louvain, midi et soir, en salle comme à emporter.',
    'La carte réunit les classiques de la cuisine chinoise traditionnelle et des plats « spécial Sichuan », du canard laqué aux dim sum cuits à la vapeur, sans oublier les cuisses de grenouilles à l’ail, spécialité maison.',
  ],
  equipe: [{ nom: 'La famille Chen', role: 'Propriétaires et accueil', rolePlaceholder: false, placeholder: false }],
  avis: [],
  photos: [
    photo('/photos/facade.webp', "Façade du restaurant : maison blanche à toit d'ardoise, enseigne « Restaurant La Chine » et caractères chinois", 1536, 1024),
    photo('/photos/salle-soir.webp', 'Salle du restaurant le soir : lanternes rouges, tables dressées, statue au fond', 1448, 1086),
    photo('/photos/jardin.webp', 'Jardin avec étang, ponton en bambou et pavillon chinois rouge', 1448, 1086),
    photo('/photos/plat-assortiment.webp', 'Assiette compartimentée garnie de plats chinois variés, fleur de radis au centre', 1200, 900),
    photo('/photos/plat-canard.webp', 'Canard laqué, crêpes et sauce, dans une assiette bleue et blanche', 1200, 900),
  ],
  motsSalle: ['Salle', 'Jardin', 'Terrasse'],
  valeurs: ['Entreprise familiale'],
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
export const servicesTexte = () => {
  const midi = site.horaires.filter((h) => creneauService(h, 'midi')).map((h) => h.jour);
  const soir = site.horaires.filter((h) => creneauService(h, 'soir')).map((h) => h.jour);
  const fermes = site.horaires.filter((h) => !h.creneaux.length).map((h) => h.jour);
  if (midi.length === soir.length && fermes.length) return `Midi et soir, fermé le ${fermes.join(' et le ')}`;
  return `Le soir ${soir.join(', ')} ; le midi ${midi.join(', ')}`;
};
/** Ancre d'une catégorie de carte. */
export const slug = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
