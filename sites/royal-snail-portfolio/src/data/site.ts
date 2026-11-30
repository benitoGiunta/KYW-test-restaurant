// Tout le contenu du gabarit « Velours » vit ici. Source : data/restaurants/royal-snail/dossier.md et donnees.json (recherche du 30/11/2026).
// Une donnée, un drapeau : `placeholder: true` ne vaut que pour le champ qu'il accompagne. Toute sous-donnée non prouvée
// par le dossier porte son propre drapeau et une marque visible là où elle s'affiche.

export type Jour = 'lundi' | 'mardi' | 'mercredi' | 'jeudi' | 'vendredi' | 'samedi' | 'dimanche';

export interface Creneau { ouverture: string; fermeture: string } // 'HH:MM'
export interface Horaire { jour: Jour; creneaux: Creneau[]; note?: string } // creneaux vide = fermé
export interface Plat { nom: string; description: string; prix: string | null; placeholder: boolean; descriptionPlaceholder?: boolean }
export interface Categorie { categorie: string; plats: Plat[] }
export interface Menu { nom: string; prix: string; description: string; placeholder: boolean; services?: number; quand?: string }
export interface Membre { nom: string; role: string; photo?: string; placeholder: boolean; rolePlaceholder?: boolean; bio?: string[]; bioPlaceholder?: boolean }
export interface Avis { texte: string; auteur: string; source: string; date: string; note?: number; placeholder: boolean; url?: string }
export interface Photo { src: string; alt: string; largeur: number; hauteur: number; placeholder: boolean }
export interface Reseau { nom: string; url: string }
/** Chiffre monumental d'un chapitre : seulement des nombres prouvés par le dossier (preuve citée). */
export interface Chiffre { valeur: number; libelle: string; sousLibelle?: string; preuve: string; placeholder: false }
export interface Distinction { nom: string; detail: string; url: string; placeholder: boolean }
export interface Offre { nom: string; texte: string; textePlaceholder: boolean; photo: string }
import carteJson from './carte.json';

export interface Restaurant {
  slug: string;
  sigle: string; // lettres du logo cerclé
  nom: string;
  baseline: string;
  description: string; // meta description par défaut (50 à 160 caractères)
  url: string; // site actuel du client
  typeCuisine: string; // schema.org servesCuisine
  adresse: { rue: string; numero: string; cp: string; commune: string; pays: string };
  geo: { lat: number; lon: number };
  telephone: string; // format international
  email: { valeur: string; placeholder: boolean };
  reservation: { outil: string; url: string; note: string };
  horaires: Horaire[];
  reseaux: Reseau[];
  carte: Categorie[];
  menus: Menu[];
  histoire: string[]; // un paragraphe par entrée
  equipe: Membre[];
  avis: Avis[];
  photos: Photo[];
  valeurs: string[];
  chiffres: { services: Chiffre; prix: Chiffre; lunch: Chiffre; heure: Chiffre };
  distinctions: Distinction[];
  declaration: { source: string; texte: string; note: string; noteSource: string; noteUrl: string };
  hotel: { intro: string; offres: Offre[]; chambres: { nom: string; prix: string }[]; chambresNote: string };
}

const photo = (src: string, alt: string, largeur: number, hauteur: number, placeholder = false): Photo => ({ src, alt, largeur, hauteur, placeholder });

export const site: Restaurant = {
  slug: 'royal-snail',
  sigle: 'RS',
  nom: 'The Royal Snail',
  baseline: "La table de l'hôtel The Royal Snail, à Namur. Cuisine française contemporaine signée Carl Gillain.",
  description:
    'La Table du Royal Snail, restaurant de l’hôtel The Royal Snail à Namur : cuisine française contemporaine de Carl Gillain, menu 4 services à 62 €, lunch à 30 €.',
  url: 'https://theroyalsnail.com',
  typeCuisine: 'Cuisine française contemporaine, bistronomie',
  // Dossier : Avenue de la Plante 23 (site, Trouve Ton Resto, Yelp) ; le site affiche aussi le 22. Le siège BCE (Avenue Albert 1er 97) n'est pas repris.
  adresse: { rue: 'Avenue de la Plante', numero: '23', cp: '5000', commune: 'Namur', pays: 'BE' },
  geo: { lat: 50.4557666, lon: 4.8620807 },
  telephone: '+32 81 57 00 23',
  email: { valeur: 'info@theroyalsnail.com', placeholder: false }, // adresse affichée par le site client
  reservation: {
    outil: "le site de l'hôtel",
    url: 'https://theroyalsnail.com/la-table-du-royal-snail/',
    note: 'Le menu 4 services est servi pour la table entière.',
  },
  horaires: [
    { jour: 'lundi', creneaux: [{ ouverture: '19:00', fermeture: '21:00' }] },
    { jour: 'mardi', creneaux: [{ ouverture: '19:00', fermeture: '21:00' }] },
    { jour: 'mercredi', creneaux: [{ ouverture: '12:00', fermeture: '14:00' }, { ouverture: '19:00', fermeture: '21:00' }] },
    { jour: 'jeudi', creneaux: [{ ouverture: '12:00', fermeture: '14:00' }, { ouverture: '19:00', fermeture: '21:00' }] },
    { jour: 'vendredi', creneaux: [{ ouverture: '12:00', fermeture: '14:00' }, { ouverture: '19:00', fermeture: '21:00' }] },
    { jour: 'samedi', creneaux: [{ ouverture: '19:00', fermeture: '21:00' }] },
    { jour: 'dimanche', creneaux: [], note: 'fermé (à confirmer)' }, // sources divergentes sur le dimanche midi
  ],
  reseaux: [
    { nom: 'Facebook', url: 'https://www.facebook.com/theroyalsnail' },
    { nom: 'Instagram', url: 'https://www.instagram.com/theroyalsnail' },
  ],
  carte: carteJson as Categorie[],
  menus: [
    {
      nom: 'Menu 4 services',
      prix: '62 €',
      services: 4, // nombre annoncé par le site client (constante)
      quand: 'servi pour la table entière',
      description: "Carpaccio de Saint-Jacques, dos de saumon fondant, filet de biche rôti, L'Orange & le Safran. Fromages Kaas en supplément ou à la place du dessert : +7,50 €.",
      placeholder: false,
    },
    {
      nom: 'Menu lunch',
      prix: '30 €',
      services: 2,
      quand: 'mercredi, jeudi et vendredi midi',
      description: 'Entrée et plat, ou plat et dessert. Service possible en une heure. Fromages Kaas à la place du dessert : +7,50 €.',
      placeholder: false,
    },
  ],
  histoire: [
    "La Table du Royal Snail est le restaurant de l'hôtel The Royal Snail, avenue de la Plante, à Namur. La carte est signée Carl Gillain.",
    "La table a porté le nom de L'Agathopède avant de devenir La Table du Royal Snail.",
    "La cuisine est française et contemporaine : Mont d'Or gratiné, tartare de bœuf, filet de biche rôti, homard Bellevue ou sole meunière. Les fromages viennent de la fromagerie Kaas, et une sélection de vins au verre complète une carte de vins étendue.",
    "La terrasse en bois donne sur la piscine de l'hôtel, qui compte aussi un wellness et une salle de séminaire.",
  ],
  equipe: [
    { nom: 'Carl Gillain', role: 'Chef, auteur de la carte', placeholder: false }, // mention « By Carl Gillain » sur la page restaurant du site client
  ],
  avis: [],
  chiffres: {
    services: { valeur: 4, libelle: 'services', sousLibelle: 'un menu pour la table entière', preuve: 'dossier.md, carte du site client (menu 4 services)', placeholder: false },
    prix: { valeur: 62, libelle: 'euros', sousLibelle: 'le prix du menu 4 services, par personne', preuve: 'dossier.md, carte du site client', placeholder: false },
    lunch: { valeur: 30, libelle: 'euros', sousLibelle: 'le menu lunch, du mercredi au vendredi', preuve: 'dossier.md, carte du site client', placeholder: false },
    heure: { valeur: 1, libelle: 'heure', sousLibelle: 'le temps possible pour un lunch complet', preuve: 'dossier.md : « service possible en 1 h »', placeholder: false },
  },
  distinctions: [
    { nom: 'Guide MICHELIN', detail: 'Fiche du restaurant', url: 'https://guide.michelin.com/us/en/namur/namur/restaurant/la-table-du-royal-snail', placeholder: false }, // fiche listée, distinction inconnue : jamais présentée comme une récompense
    { nom: 'Visit Namur', detail: 'Fiche du restaurant', url: 'https://www.namurtourisme.be/en/ou-manger-sortir/restaurants/lagathopede/', placeholder: false },
  ],
  // Aucune citation d'avis n'est récupérable (dossier) : un énoncé tiré de la carte remplace la citation, jamais un témoignage inventé.
  declaration: {
    source: 'La carte',
    texte: "Mont d'Or gratiné, tartare de bœuf, filet de biche rôti : une cuisine française contemporaine, pensée pour être partagée.",
    note: '4,4 sur 5, 16 avis',
    noteSource: 'Trouve Ton Resto', // 4,375 / 16 avis (dossier) ; « plats à partager » : thème d'avis paraphrasé par le dossier
    noteUrl: 'https://theroyalsnail.com/la-table-du-royal-snail/',
  },
  hotel: {
    intro: "Le restaurant occupe une page d'un hôtel 4 étoiles : chambres, wellness et salle de séminaire sont à quelques pas de la table.",
    offres: [
      { nom: 'Chambres', texte: "Sept catégories de chambre, de la Single à la Royal Package, avec vue sur la piscine, la rivière ou le jardin.", textePlaceholder: false, photo: '/photos/hotel-chambre.webp' },
      { nom: 'Wellness', texte: "Un jacuzzi et un sauna pour prolonger la soirée. Forfaits sur demande.", textePlaceholder: false, photo: '/photos/hotel-wellness.webp' },
      { nom: 'Séminaire', texte: "Une salle de séminaire équipée de sièges blancs. Forfaits sur demande, avec la table de l'hôtel pour les repas.", textePlaceholder: true, photo: '/photos/hotel-seminaire.webp' },
    ],
    chambres: [
      { nom: 'Single', prix: '120 €' },
      { nom: 'Standard Pool ou River Side', prix: '125 €' },
      { nom: 'Deluxe River Side', prix: '135 €' },
      { nom: 'Deluxe Pool Side', prix: '165 €' },
      { nom: 'Superior Garden', prix: '180 €' },
      { nom: 'Junior Suite', prix: '215 €' },
      { nom: 'Royal Package', prix: '239 €' },
    ],
    chambresNote: 'Prix « à partir de », par nuit, tels qu’affichés par l’hôtel ; à confirmer à la réservation.',
  },
  photos: [
    photo('/photos/hero-terrasse.webp', 'Terrasse en bois avec tables rondes et escalier, piscine à l’arrière-plan', 1800, 1202),
    photo('/photos/hero-terrasse-960.webp', 'Terrasse en bois avec tables rondes et escalier, piscine à l’arrière-plan', 960, 720),
    photo('/photos/chap-table.webp', 'Longue table dressée vue à travers une ouverture ronde, murs végétaux', 1200, 1200),
    photo('/photos/chap-verres.webp', 'Verres et assiette sur une table sombre', 800, 532),
    photo('/photos/chap-terrasse.webp', 'Terrasse en bois et piscine de l’hôtel', 1200, 1200),
    photo('/photos/facade-piscine.webp', 'Façade de l’hôtel vue d’en haut, piscine et terrasse', 1200, 1799),
    photo('/photos/brigade-nb.webp', 'Deux personnes en tenue de cuisine devant une trancheuse, noir et blanc', 1000, 1144),
    photo('/photos/brigade-nb-700.webp', 'Deux personnes en tenue de cuisine devant une trancheuse, noir et blanc', 700, 933),
    photo('/photos/gal-bar-nb.webp', 'Le bar et ses tabourets, bouteilles en fond', 900, 338),
    photo('/photos/gal-jacuzzi-nb.webp', 'Jacuzzi devant un mur de pierre', 800, 534),
    photo('/photos/gal-sauna-nb.webp', 'Le sauna de l’hôtel', 800, 534),
    photo('/photos/gal-vegetal-nb.webp', 'Mur végétal', 900, 338),
    photo('/photos/gal-table-nb.webp', 'Longue table dressée à travers une ouverture ronde', 900, 600),
    photo('/photos/hotel-chambre.webp', 'Chambre aux murs sombres, lit double et coussins rouges', 1140, 642),
    photo('/photos/hotel-wellness.webp', 'Jacuzzi devant un mur de pierre, bougies', 800, 450),
    photo('/photos/hotel-seminaire.webp', 'Salle de séminaire, sièges blancs et moquette violette', 1140, 642),
    photo('/photos/menu-bar.webp', 'Bar illuminé avec tabourets, bouteilles en fond', 900, 338),
    photo('/photos/hotel-chambre-claire.webp', 'Chambre claire avec terrasse, bureau en bois et fauteuil bleu', 1140, 642),
  ],
  valeurs: ['Cuisine française contemporaine', 'Fromages de la fromagerie Kaas', 'Vins au verre'],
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

/** Les 3 lignes d'horaires de la carte de clôture : soirs, midis, week-end (calculées, jamais écrites en dur). */
export function horairesResume(r: Restaurant = site): { libelle: string; valeur: string }[] {
  const soirs = r.horaires.filter((h) => h.creneaux.some((c) => c.ouverture >= '17:00'));
  const midis = r.horaires.filter((h) => h.creneaux.some((c) => c.ouverture < '15:00'));
  const fermes = r.horaires.filter((h) => !h.creneaux.length);
  const plage = (hs: Horaire[]) => (hs.length > 2 ? `du ${hs[0].jour} au ${hs[hs.length - 1].jour}` : hs.map((h) => h.jour).join(' et '));
  const heure = (hs: Horaire[], soir: boolean) => { const c = hs[0].creneaux.find((x) => (x.ouverture >= '17:00') === soir)!; return `${c.ouverture} à ${c.fermeture}`; };
  return [
    { libelle: 'Le soir', valeur: `${plage(soirs)}, ${heure(soirs, true)}` },
    { libelle: 'Le midi', valeur: `${plage(midis)}, ${heure(midis, false)}` },
    { libelle: plage(fermes), valeur: fermes[0]?.note || 'fermé' },
  ];
}

/** Téléphone pour href="tel:" (sans espaces). */
export const telHref = (r: Restaurant = site) => `tel:${r.telephone.replace(/\s+/g, '')}`;

/** Les 4 services du menu (site client, dossier.md) : 4 lignes, 4 services, aucune mise en bouche hors numéro n'est annoncée. */
export const menuServices: { nom: string; description: string }[] = [
  { nom: 'Carpaccio de Saint-Jacques', description: '' },
  { nom: 'Dos de saumon fondant', description: '' },
  { nom: 'Filet de biche rôti', description: '' },
  { nom: "L'Orange & le Safran", description: '' },
];
/** Suppléments et options du menu (site client). */
export const menuOptions: { nom: string; prix: string | null }[] = [
  { nom: 'Fromages Kaas en supplément du dessert', prix: '+7,50 €' },
  { nom: 'Fromages Kaas à la place du dessert', prix: '+7,50 €' },
];
