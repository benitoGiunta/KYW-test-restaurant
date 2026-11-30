// Tout le contenu du site vit ici. Source : data/restaurants/terrasses-du-prince/{dossier.md,donnees.json}.
// Une donnée, un drapeau : `placeholder: true` ne vaut que pour le champ qu'il accompagne. La carte est la carte réelle
// du 26 novembre (carte.json, tiré de donnees.json) : aucune ligne d'exemple. Les chefs 2026 et l'année d'ouverture sont inconnus.
import carteJson from './carte.json';

export type Jour = 'lundi' | 'mardi' | 'mercredi' | 'jeudi' | 'vendredi' | 'samedi' | 'dimanche';
export type Service = 'midi' | 'soir';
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
  lunch: { nom: string; prix: string; note: string }[];
  fetes: { menus: Menu[]; zakouskis: Menu; patronales: string; retrait: string };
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

const photo = (src: string, alt: string, largeur: number, hauteur: number, placeholder = false): Photo => ({ src, alt, largeur, hauteur, placeholder });
const reel = (nom: string, apercu?: string): Plat => ({ nom, description: '', prix: null, placeholder: false, apercu });
const ex = (nom: string, description: string, prix: string, apercu?: string, badges?: Badge[]): Plat => ({ nom, description, prix, placeholder: true, apercu, badges });

const nb = (s: string) => s.replace(/ €/g, ' €');
const carteReelle: Categorie[] = (carteJson as { categorie: string; note: string | null; plats: { nom: string; description: string; prix: string | null; badges: string[] }[] }[]).map((c) => ({
  categorie: c.categorie,
  service: 'soir',
  exemple: false,
  note: c.note ?? undefined,
  plats: c.plats.map((p) => ({
    nom: p.nom,
    description: p.description,
    prix: p.prix,
    placeholder: false,
    badges: p.badges as Badge[],
    apercu: p.nom.startsWith('Rigatoni') ? '/photos/apercu-pates.webp' : p.nom === 'Cocktail Maison' ? '/photos/apercu-cocktail.webp' : undefined,
  })),
}));

const lunch = [
  { nom: 'Plat du jour', prix: nb('22 €'), note: 'En semaine, le midi' },
  { nom: 'Lunch, 2 services', prix: nb('29 €'), note: 'En semaine, le midi' },
  { nom: 'Lunch, 3 services', prix: nb('34 €'), note: 'En semaine, le midi' },
];

export const site: Restaurant = {
  slug: 'terrasses-du-prince',
  nom: 'Les Terrasses du Prince',
  nomLignes: ['Les Terrasses', 'du Prince'],
  baseline: 'Plaisirs raffinés et convivialité. Brasserie moderne et contemporaine, à l’entrée de Gembloux.',
  description:
    'Les Terrasses du Prince, brasserie moderne à Gembloux : la carte complète, le lunch en semaine à 22, 29 ou 34 €, les menus de fêtes à emporter, les horaires et la réservation en ligne.',
  url: 'https://www.lesterrassesduprince.be',
  typeCuisine: 'Brasserie moderne et contemporaine',
  adresse: { rue: 'Avenue des Combattants', numero: '95', cp: '5030', commune: 'Gembloux', pays: 'BE' },
  acces: [
    { texte: 'À l’entrée de la ville de Gembloux, avenue des Combattants.', placeholder: false },
  ],
  geo: { lat: 50.5565702, lon: 4.7031057 },
  telephone: '081 877 008',
  email: { valeur: 'resto@lesterrassesduprince.be', placeholder: true },
  reservation: { outil: 'Tablebooker', url: 'https://embed.tablebooker.be/01253920/fr/light', note: 'Réservation en ligne ou par téléphone.' },
  lunch,
  fetes: {
    menus: [
      { nom: 'Deux services, plat et dessert', prix: nb('37 €'), description: '', quand: 'À emporter', placeholder: false },
      { nom: 'Deux services, entrée et plat', prix: nb('44 €'), description: '', quand: 'À emporter', placeholder: false },
      { nom: 'Trois services, entrée, plat, dessert', prix: nb('53 €'), description: '', quand: 'À emporter', placeholder: false },
      { nom: 'Trois services, deux entrées et plat', prix: nb('59 €'), description: '', quand: 'À emporter', placeholder: false },
      { nom: 'Quatre services, deux entrées, plat, dessert', prix: nb('69 €'), description: 'Entrées : foie gras de canard au torchon, ravioles de homard, kadaïf au chèvre (végétarien). Plats : saumon laqué au miel, tarte de polenta (végétarien), biche rôtie. Desserts : entremets façon Forêt-Noire, moelleux au chocolat blanc.', quand: 'À emporter', placeholder: false },
    ],
    zakouskis: { nom: 'Assortiment de trois zakouskis', prix: nb('10 € / pers.'), description: 'Cromesquis de canard confit, brioche aux scampis, verrine de saumon fumé.', quand: 'À emporter', placeholder: false },
    patronales: 'Des menus de fêtes patronales sont proposés aux entreprises, sur réservation.',
    retrait: 'Retrait les 24 et 31 décembre, de 10h à 15h (millésime à confirmer).',
  },
  privatisation: { texte: 'Des menus de fêtes patronales sont proposés aux entreprises, sur réservation.', placeholder: false },
  horaires: [
    { jour: 'lundi', creneaux: [{ ouverture: '12:00', fermeture: '14:30' }, { ouverture: '18:30', fermeture: '22:00' }] },
    { jour: 'mardi', creneaux: [{ ouverture: '12:00', fermeture: '14:30' }, { ouverture: '18:30', fermeture: '22:00' }] },
    { jour: 'mercredi', creneaux: [{ ouverture: '12:00', fermeture: '14:30' }, { ouverture: '18:30', fermeture: '22:00' }] },
    { jour: 'jeudi', creneaux: [{ ouverture: '12:00', fermeture: '14:30' }, { ouverture: '18:30', fermeture: '22:00' }] },
    { jour: 'vendredi', creneaux: [{ ouverture: '12:00', fermeture: '14:30' }, { ouverture: '18:30', fermeture: '22:00' }] },
    { jour: 'samedi', creneaux: [{ ouverture: '18:30', fermeture: '22:00' }], note: 'soir seulement' },
    { jour: 'dimanche', creneaux: [{ ouverture: '12:00', fermeture: '14:30' }, { ouverture: '18:30', fermeture: '22:00' }] },
  ],
  reseaux: [
    { nom: 'Facebook', url: 'https://www.facebook.com/LesTerrassesduPrince/' },
    { nom: 'Instagram', url: 'https://www.instagram.com/lesterrassesduprince/' },
  ],
  // Spécialités de la carte (réelles, prix de la carte) : le fil de la barre « suggestion » de l'accueil.
  suggestions: [
    { jour: 'lundi', texte: 'Tartare de bœuf du Prince, frites fraîches', prix: nb('25 €'), placeholder: false },
    { jour: 'mardi', texte: 'Boulets à la liégeoise à la Bertinchamps brune', prix: nb('24 €'), placeholder: false },
    { jour: 'mercredi', texte: 'La bouchée à la reine des Terrasses, ris de veau et morilles', prix: nb('28 €'), placeholder: false },
    { jour: 'jeudi', texte: 'Burger de bœuf « En direct de mon élevage »', prix: nb('25 €'), placeholder: false },
    { jour: 'vendredi', texte: 'Les solettes meunière, purée du Prince', prix: nb('35 €'), placeholder: false },
    { jour: 'samedi', texte: 'Foie gras de canard « maison », confit de figues', prix: nb('22 €'), placeholder: false },
    { jour: 'dimanche', texte: 'Craquelin perdu flambé, caramel au rhum', prix: nb('12 €'), placeholder: false },
  ],
  carte: [
    { categorie: 'Lunch en semaine', service: 'midi', exemple: false, note: 'Du lundi au vendredi, le midi.', plats: lunch.map((l) => ({ nom: l.nom, description: '', prix: l.prix, placeholder: false })) },
    ...carteReelle,
  ],
  menus: lunch.map((l) => ({ nom: l.nom, prix: l.prix, description: '', quand: l.note, placeholder: false })),
  histoire: [
    'Les Terrasses du Prince sont une brasserie moderne et contemporaine, à l’entrée de Gembloux. Leur promesse tient en deux mots : plaisirs raffinés et convivialité.',
    'La maison a rouvert à l’été 2021, après travaux. Elle est portée par Jean-François Beguin et Olivier Libois, à l’origine aussi des Terrasses de l’Écluse, à Jambes (presse, 2022).',
    'À la carte, la presse de 2022 cite Pierre Résimont, chef doublement étoilé de L’Eau Vive, et Jonas Tasseroul en cuisine. Cette équipe est à confirmer pour aujourd’hui.',
    'Le décor joue la couleur : papier peint floral sombre, banquettes et tables en bois, cave à vins à la vue de tous, cuisine semi-ouverte, et une terrasse verdoyante dès les beaux jours.',
  ],
  equipe: [
    { nom: 'Jean-François Beguin', role: 'Co-propriétaire', rolePlaceholder: false, placeholder: false },
    { nom: 'Olivier Libois', role: 'Co-propriétaire', rolePlaceholder: false, placeholder: false },
    { nom: 'Pierre Résimont', role: 'Chef, signe la carte (2022, à confirmer)', rolePlaceholder: true, placeholder: false },
    { nom: 'Jonas Tasseroul', role: 'Chef de cuisine (2022, à confirmer)', rolePlaceholder: true, placeholder: false },
  ],
  avis: [
    { texte: 'Le personnel très aimable, les plats succulents, très beau cadre ! Dommage que le temps ne permettait pas de profiter de la belle terrasse.', auteur: 'Un convive', source: 'resto.be', date: '30/07/2025', placeholder: false },
    { texte: 'Le service est agréable, dans la bonne humeur. On mange toujours très bien et j’adore l’apéro maison.', auteur: 'Un convive', source: 'resto.be', date: '04/08/2025', placeholder: false },
    { texte: 'Accueil parfait, service impeccable et repas excellent. Nous y retournerons avec grand plaisir.', auteur: 'Un convive', source: 'resto.be', date: '04/08/2025', placeholder: false },
    { texte: 'Une magnifique adresse avec des produits de qualité.', auteur: 'Un convive', source: 'resto.be', date: '06/08/2025', placeholder: false },
  ],
  photos: [
    photo('/photos/salle-longue.webp', 'La salle en enfilade : tables en bois, fauteuils verts, plafond lumineux et papier peint floral sombre au fond', 900, 1600),
    photo('/photos/salle-longue-large.webp', 'La salle en enfilade : tables en bois, fauteuils verts, plafond lumineux et papier peint floral sombre au fond', 1350, 760),
    photo('/photos/salle-banquettes.webp', 'Banquettes en velours, tables en bois et papier peint floral sombre', 900, 1600),
    photo('/photos/salle-banquettes-large.webp', 'Banquettes en velours, tables en bois et papier peint floral sombre', 1350, 760),
    photo('/photos/salle-fenetre.webp', 'Coin de salle près d’une fenêtre : banquette en velours, tables et chaises', 900, 1600),
    photo('/photos/cave-vins.webp', 'Casier à bouteilles de vin', 900, 1600),
    photo('/photos/plat-pates.webp', 'Un plat de pâtes à la burrata sur une table en bois, du vin rouge versé dans un verre', 900, 1600),
    photo('/photos/cuisine-dressage.webp', 'Un cuisinier en tenue noire dresse des assiettes en cuisine', 900, 1600),
    photo('/photos/service-salle.webp', 'Un membre de l’équipe souriant en salle, une tablette à la main, devant le papier peint floral', 900, 1600),
    photo('/photos/cocktail.webp', 'Un cocktail orangé et une assiette de nachos sur une table en bois', 900, 1600),
    photo('/photos/table-fleurs.webp', 'Une table dressée devant le papier peint floral, chaises jaunes', 1000, 625),
    photo('/photos/salle-site.webp', 'Vue d’ensemble de la salle, claire, avec ses tables en bois et sa cuisine au fond', 853, 569),
    photo('/photos/salle-sombre.webp', 'La salle vue à travers une ouverture, papier peint floral et lumière douce', 1800, 1169),
    photo('/photos/tables-plats.webp', 'Plusieurs assiettes dressées sur une table en bois, vues de dessus', 1400, 1294),
  ],
  motsSalle: ['Salle', 'Cave', 'Cuisine'],
  valeurs: ['Desserts faits maison', 'Bœuf « en direct de mon élevage »', 'Produits locaux cités sur la carte'],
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
export const servicesTexte = () => 'Midi et soir, sauf le samedi midi';
