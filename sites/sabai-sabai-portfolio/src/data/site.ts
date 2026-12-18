// Tout le contenu du site vit ici. Source : data/restaurants/sabai-sabai/{dossier.md,donnees.json,photos/index.json}.
// La carte (≈ 100 lignes, prix de la carte en ligne de l'enseigne pour Forest) vient de carte.json, tiré de donnees.json par script.
// Une donnée, un drapeau : `placeholder: true` ne vaut que pour le champ qu'il accompagne. Toute sous-donnée non
// prouvée par le dossier a son propre drapeau et une marque visible là où elle s'affiche (« exemple », « illustratif »).
// La carte d'automne 2026 est réelle et complète (68 lignes) : aucune catégorie d'exemple. Les photos libres
// (Unsplash via Picsum) sont des illustrations marquées `placeholder: true`, jamais présentées comme le restaurant.

import carteJson from './carte.json';

export type Jour = 'lundi' | 'mardi' | 'mercredi' | 'jeudi' | 'vendredi' | 'samedi' | 'dimanche';
export type Service = 'midi' | 'soir';
/** Onglets de l'ardoise : la carte (midi et soir, identique), les suggestions du midi, le bar. */
export type Onglet = 'entrees' | 'plats' | 'desserts';
export type Badge = 'végé' | 'maison' | 'local';

export interface Creneau { ouverture: string; fermeture: string } // 'HH:MM'
export interface Horaire { jour: Jour; creneaux: Creneau[]; note?: string } // creneaux vide = fermé
export interface Plat {
  nom: string;
  description: string; // vide si le dossier ne donne que le nom
  prix: string | null; // null = compris dans le menu
  placeholder: boolean; // le plat lui-même est-il une invention ?
  badges?: Badge[];
  apercu?: string; // photo 4:5 dans public/photos (aperçu flottant / vignette mobile)
}
export interface Categorie {
  categorie: string;
  service: Onglet;
  exemple: boolean; // catégorie entière composée de lignes d'exemple
  note?: string; // affichée sous le titre de catégorie
  prix?: string; // prix du menu quand les plats n'en ont pas
  plats: Plat[];
}
export interface Menu { nom: string; prix: string; description: string; quand: string; placeholder: boolean }
export interface Membre { nom: string; role: string; rolePlaceholder: boolean; photo?: string; placeholder: boolean }
export interface Presse { media: string; titre: string; date: string; url: string }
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
  geo: { lat: number; lon: number } | null; // inconnu au dossier : null, rien n'est rendu
  telephone: string;
  email: { valeur: string; placeholder: boolean };
  telephoneNote: string; // le numéro est celui de la chaîne, pas d'une ligne propre à Forest
  reservation: { outil: string; url: string; note: string };
  capacite: { texte: string; placeholder: boolean };
  horaires: Horaire[];
  horairesNote: string;
  reseaux: Reseau[];
  suggestions: Suggestion[];
  carte: Categorie[];
  menus: Menu[];
  histoire: string[];
  equipe: Membre[];
  presse: Presse[];
  photos: Photo[];
  motsSalle: string[]; // mots géants empilés de la section salle (tous prouvés par le dossier)
  valeurs: string[];
}

const photo = (src: string, alt: string, largeur: number, hauteur: number, placeholder = false): Photo => ({ src, alt, largeur, hauteur, placeholder });
const tous: Jour[] = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];

export const site: Restaurant = {
  slug: 'sabai-sabai',
  nom: 'Sabai Sabai',
  nomLignes: ['Sabai', 'Sabai'],
  baseline: 'Thaï Café à Forest : currys, woks, dim sum du chef Wong et le Pad Thai préféré des Belges, sur place, à emporter ou en livraison.',
  description:
    "Sabai Sabai, Thaï Café à Forest (Bruxelles) : carte complète de cuisine thaïlandaise, lunch à 20 € jusqu'à 15h30, ouvert 7 jours sur 7 de 12h00 à 22h30.",
  url: 'https://thai.cafe',
  typeCuisine: 'Cuisine thaïlandaise',
  adresse: { rue: 'Rue Marguerite Bervoets', numero: '59', cp: '1190', commune: 'Forest', pays: 'BE' },
  acces: [
    { texte: 'Rue Marguerite Bervoets 59, à Forest (Bruxelles).', placeholder: false },
  ],
  geo: null,
  telephone: '02 888 80 80',
  telephoneNote: "Numéro central de la chaîne Thaï Café ; Forest n'a pas de ligne propre connue.",
  email: { valeur: 'info@sabaisabai.be', placeholder: false },
  reservation: { outil: 'Réservation en ligne Thaï Café', url: 'https://thai.cafe/fr/reserver', note: 'Réservation en ligne sur le site de l\u2019enseigne, par restaurant.' },
  capacite: { texte: 'Sur place, à emporter ou en livraison.', placeholder: false },
  horaires: tous.map((jour) => ({ jour, creneaux: [{ ouverture: '12:00', fermeture: '22:30' }] })),
  horairesNote: 'Cuisine ouverte en continu, tous les jours.',
  reseaux: [
    { nom: 'Facebook', url: 'https://www.facebook.com/thaicafe.be' },
    { nom: 'Instagram', url: 'https://www.instagram.com/thaicafe.be' },
    { nom: 'TikTok', url: 'https://www.tiktok.com/@thaicafe_officiel' },
  ],
  // Le lunch est le même tous les jours : le widget « jour par jour » de l'ardoise affiche la même ligne réelle sept fois.
  suggestions: tous.map((jour) => ({ jour, texte: 'Lunch, entrée et plat au choix, jusqu’à 15h30', prix: '20\u00a0€', placeholder: false })),
  carte: (carteJson as { categorie: string; service: Onglet; plats: { nom: string; description: string; prix: string; apercu?: string }[] }[]).map((c) => ({
    categorie: c.categorie,
    service: c.service,
    exemple: false,
    plats: c.plats.map((p) => ({ nom: p.nom, description: p.description, prix: p.prix, placeholder: false, apercu: p.apercu })),
  })),
  menus: [
    { nom: 'Lunch', prix: '20\u00a0€', quand: 'Tous les jours jusqu’à 15h30', description: 'Entrée et plat au choix.', placeholder: false },
    { nom: 'Curry Découverte', prix: '39,60\u00a0€', quand: 'Midi et soir', description: 'Les quatre currys (Kang Karee, Masaman, Panang, Kio Wan) en assortiment, conseillé pour deux personnes.', placeholder: false },
    { nom: 'Jusqu’à 12 ans', prix: 'dès 9,80\u00a0€', quand: 'Midi et soir', description: 'Une carte pour les enfants : bouchées, satay, Pad Thai et riz au jasmin.', placeholder: false },
  ],
  histoire: [
    'Sabai Sabai est la société mère des groupes Thaï Café et Tenshi. Thaï Café se présente comme la première chaîne de restaurants thaïlandais de Belgique.',
    'À Forest, le restaurant se trouve au 59 de la rue Marguerite Bervoets, ouvert tous les jours de 12h00 à 22h30, sur place, à emporter ou en livraison.',
    'Selon la presse (La Libre, mai 2025), le premier Thaï Café a ouvert à Ixelles en 2003 sous l\u2019impulsion de Michel De Bloos, rejoint en 2005 par Angel Zheng.',
    'À la carte : le Pad Thai « préféré des Belges », quatre currys à partager en Curry Découverte, des dim sum signés du chef Wong et trois plats signés Yves Mattagne (Popia Koong, Look Chin Daeng et Buu Daeng).',
    'Le groupe met en avant les circuits courts avec l\u2019épicerie De Croock et KioBox, un emballage réutilisable qui a évité plus de cinq millions de boîtes à usage unique.',
  ],
  equipe: [
    { nom: 'Wong', role: 'Chef des dim sum', rolePlaceholder: false, placeholder: false },
    { nom: 'Yves Mattagne', role: 'Signe trois plats de la carte : Popia Koong, Look Chin Daeng, Buu Daeng', rolePlaceholder: false, placeholder: false },
  ],
  presse: [
    { media: 'La Libre', titre: 'Thaï Café veut lever 2,5 millions d\u2019euros pour ouvrir des nouveaux restaurants en Belgique', date: '2025-05-22', url: 'https://www.lalibre.be/economie/entreprises-startup/2025/05/22/thai-cafe-veut-lever-25-millions-deuros-pour-ouvrir-des-nouveaux-restaurants-en-belgique' },
  ],
  // Aucune photo de la salle ni de la façade de Forest au dossier : la galerie ne montre que des plats (photos de l'enseigne).
  photos: [
    photo('/photos/pad-thai.webp', 'Pad Thai, nouilles sautées au tamarin, sur fond ardoise (photo de l\u2019enseigne Thaï Café)', 1200, 800),
    photo('/photos/panang.webp', 'Curry Panang (photo de l\u2019enseigne Thaï Café)', 1200, 800),
    photo('/photos/assortiment-dim-sum.webp', 'Assortiment de dim sum vapeur (photo de l\u2019enseigne Thaï Café)', 1200, 800),
    photo('/photos/quatuor-du-chef.webp', 'Quatuor du chef, dim sum aux quatre parfums (photo de l\u2019enseigne Thaï Café)', 1200, 800),
    photo('/photos/tom-kha-kai-l.webp', 'Soupe Tom Kha Kai au lait de coco (photo de l\u2019enseigne Thaï Café)', 1200, 800),
    photo('/photos/kai-satay.webp', 'Brochettes de poulet Kai Satay (photo de l\u2019enseigne Thaï Café)', 1200, 800),
    photo('/photos/popia-koong.webp', 'Popia Koong, croustillants de crevettes (photo de l\u2019enseigne Thaï Café)', 1200, 800),
    photo('/photos/masaman.webp', 'Curry Masaman (photo de l\u2019enseigne Thaï Café)', 1200, 800),
    photo('/photos/kang-karee.webp', 'Curry Kang Karee (photo de l\u2019enseigne Thaï Café)', 1200, 800),
    photo('/photos/kio-wan.webp', 'Curry Kio Wan (photo de l\u2019enseigne Thaï Café)', 1200, 800),
    photo('/photos/pad-see-yu.webp', 'Pad See Yu, nouilles sautées (photo de l\u2019enseigne Thaï Café)', 1200, 800),
    photo('/photos/tom-yam-koong-l.webp', 'Soupe Tom Yam Koong (photo de l\u2019enseigne Thaï Café)', 1200, 800),
    photo('/photos/mango-spring-rolls.webp', 'Mango Spring Rolls (photo de l\u2019enseigne Thaï Café)', 1200, 800),
    photo('/photos/souffl-mango-coco.webp', 'Soufflé mangue coco (photo de l\u2019enseigne Thaï Café)', 1200, 800),
    photo('/photos/kanom-jasmin.webp', 'Kanom Jasmin, tarte tiède au jasmin (photo de l\u2019enseigne Thaï Café)', 1200, 800),
    photo('/photos/luam-mit.webp', 'Luam Mit (photo de l\u2019enseigne Thaï Café)', 1200, 800),
    photo('/photos/thai-basil-smash.webp', 'Cocktail Thai Basil Smash (photo de l\u2019enseigne Thaï Café)', 1200, 800),
    photo('/photos/mai-thai.webp', 'Cocktail Mai Thai (photo de l\u2019enseigne Thaï Café)', 1200, 800),
  ],
  motsSalle: ['Currys', 'Woks', 'Dim sum'],
  valeurs: ['Circuit court', 'Emballage réutilisable KioBox', 'Allergènes indiqués', 'Français, néerlandais, anglais'],
};

/** Photos du restaurant : aucune crédit tiers, les photos viennent du site de l'enseigne. */
export const credits: { auteur: string; url: string; usage: string }[] = [];

/** Photo par chemin (erreur explicite si le chemin n'existe pas). */
export function photoDe(src: string): Photo {
  const p = site.photos.find((x) => x.src === src);
  if (!p) throw new Error(`Photo inconnue dans site.ts : ${src}`);
  return p;
}

export const adresseLigne = (r: Restaurant = site) => `${r.adresse.rue} ${r.adresse.numero}, ${r.adresse.cp} ${r.adresse.commune}`;
export const horaireTexte = (h: Horaire) => (h.creneaux.length ? h.creneaux.map((c) => `${c.ouverture} à ${c.fermeture}`).join(', ') : h.note || 'fermé');
export const telHref = (r: Restaurant = site) => `tel:${r.telephone.replace(/\s+/g, '')}`;
export const carteDe = (onglet: Onglet) => site.carte.filter((c) => c.service === onglet);
/** Libellé statique des services (repli sans JS de la barre d'état). */
export const servicesTexte = () => 'Ouvert 7 jours sur 7 : 12h00 à 22h30, lunch à 20 € jusqu\u2019à 15h30';
