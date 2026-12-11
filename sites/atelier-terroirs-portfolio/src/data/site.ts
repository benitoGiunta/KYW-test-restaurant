// Tout le contenu du site vit ici. Source : data/restaurants/atelier-terroirs/donnees.json, dossier.md, photos/index.json,
// site-actuel/pages/*.html. Tout ce qui n'est pas prouvé par ces fichiers est `placeholder: true` ou absent.
import carteJson from './carte.json';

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
  description: string;
  url: string;
  typeCuisine: string;
  adresse: { rue: string; numero: string; cp: string; commune: string; pays: string };
  geo: { lat: number; lon: number };
  telephone: string;
  email: { valeur: string; placeholder: boolean };
  reservation: { outil: string; url: string };
  horaires: Horaire[];
  reseaux: Reseau[];
  carte: Categorie[];
  menus: Menu[];
  histoire: string[];
  equipe: Membre[];
  avis: Avis[];
  photos: Photo[];
  valeurs: string[];
}

const photo = (src: string, alt: string, largeur: number, hauteur: number): Photo => ({ src, alt, largeur, hauteur, placeholder: false });
const nb = (s: string) => s.replace(/ €/g, ' €');
const c = (a: string, b: string): Creneau => ({ ouverture: a, fermeture: b });

const plats = (cle: string): Plat[] =>
  ((carteJson as Record<string, { nom: string; description: string | null; prix: string | null }[]>)[cle] ?? []).map((p) => ({
    nom: p.nom, description: p.description ?? '', prix: p.prix, placeholder: false,
  }));

export const site: Restaurant = {
  slug: 'atelier-terroirs',
  nom: 'L’Atelier Terroirs',
  baseline: 'Cuisine de terroir, bar et café de spécialité, plats à emporter et vins de vignerons.',
  description:
    'L’Atelier Terroirs à Floreffe : cuisine de terroir belge, vitoulets et sauce Sambre & Meuse, café de spécialité, plats à emporter, salles de réunion et vins de vignerons.',
  url: 'https://www.atelierterroirs.be',
  typeCuisine: 'Cuisine de terroir belge',
  adresse: { rue: 'Rue des Hayettes', numero: '3', cp: '5150', commune: 'Floreffe', pays: 'BE' },
  geo: { lat: 50.4226228, lon: 4.7537811 },
  telephone: '+32 81 840 625',
  email: { valeur: 'info@atelierterroirs.be', placeholder: false },
  reservation: { outil: 'le module de réservation du site', url: 'https://www.atelierterroirs.be/reservation' },
  horaires: [
    { jour: 'lundi', creneaux: [c('10:00', '16:00')] },
    { jour: 'mardi', creneaux: [c('10:00', '16:00')] },
    { jour: 'mercredi', creneaux: [c('10:00', '16:00')] },
    { jour: 'jeudi', creneaux: [c('10:00', '23:00')] },
    { jour: 'vendredi', creneaux: [c('10:00', '23:00')] },
    { jour: 'samedi', creneaux: [c('18:00', '23:00')] },
    { jour: 'dimanche', creneaux: [], note: 'fermé' },
  ],
  reseaux: [
    { nom: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61586873099791' },
    { nom: 'Instagram', url: 'https://www.instagram.com/atelierterroirs' },
  ],
  carte: [
    { categorie: 'Menu du moment', plats: plats('Menu de L\'Atelier (07/12 au 20/12/2026)') },
    { categorie: 'Suggestions du moment', plats: plats('Suggestions du moment') },
    { categorie: 'À partager', plats: plats('À partager (ou pas)') },
    { categorie: 'Entrées', plats: plats('Entrées') },
    { categorie: 'Plats', plats: plats('Plats') },
    { categorie: 'Plats enfants', plats: plats('Plats enfants') },
    { categorie: 'Desserts', plats: plats('Desserts') },
  ],
  menus: [
    { nom: 'Menu du moment, 2 services', prix: nb('24 €'), description: 'Entrée et plat, ou plat et dessert, du 7 au 20 décembre 2026.', placeholder: false },
    { nom: 'Menu du moment, 3 services', prix: nb('29 €'), description: 'Entrée, plat et dessert, du 7 au 20 décembre 2026.', placeholder: false },
    { nom: 'Menu des Fêtes, 3 services', prix: nb('46 € par personne'), description: 'Une entrée, un plat et une bûche Pierret à composer ; suppléments : demi-homard +4 €, Saint-Jacques +4 €, waterzooï de homard +8 €.', placeholder: false },
  ],
  histoire: [],
  equipe: [],
  avis: [],
  photos: [
    photo('/photos/bar-salle.webp', 'Le comptoir du bar et la salle : carrelage vert, tireuses et suspensions', 1200, 630),
    photo('/photos/terrasse.webp', 'La terrasse, une table dressée sous un parasol', 1800, 1013),
    photo('/photos/table-dressee.webp', 'Une table dressée sur une banquette rose : assiette et verres', 1357, 1920),
    photo('/photos/planche.webp', 'Une planche en bois avec feuilletés, salade, jus d’orange et bière', 1086, 1448),
    photo('/photos/cocktail.webp', 'Un cocktail à la tranche d’orange séchée sur une table en chêne', 1089, 1444),
    photo('/photos/cafe.webp', 'Un expresso vu du dessus, sur une soucoupe blanche', 399, 501),
    photo('/photos/salle-u.webp', 'Une salle de réunion, tables disposées en U et écran', 1204, 1600),
    photo('/photos/salle-theatre.webp', 'Une salle de réunion, chaises en rangées', 1204, 1600),
    photo('/photos/salle-grande.webp', 'La grande salle de réunion, tables en U et chaises noires', 1446, 1920),
    photo('/photos/emporter-barquettes.webp', 'Des barquettes de plats à emporter', 1440, 1920),
    photo('/photos/emporter-detail.webp', 'Une barquette de plat à emporter, étiquette de l’Atelier', 1440, 1920),
    photo('/photos/emporter-frigo.webp', 'Le réfrigérateur des plats à emporter et des boissons', 1440, 1920),
    photo('/photos/vin-alsace.webp', 'Une caisse de bouteilles de riesling d’Alsace', 556, 554),
    photo('/photos/vin-bordeaux.webp', 'Des bouteilles de vin de Bordeaux', 1024, 680),
    photo('/photos/vins-passot.webp', 'Des bouteilles du Domaine Passot', 1358, 712),
    photo('/photos/mascotte-chef.webp', 'La mascotte, un moulin à poivre en toque de chef', 596, 843),
    photo('/photos/mascotte-vin.webp', 'La mascotte, un moulin à poivre qui verse du vin', 596, 843),
    photo('/photos/mascotte-cafe.webp', 'La mascotte, un moulin à poivre avec un café et un croissant', 596, 843),
    photo('/photos/logo.webp', 'Logo de L’Atelier Terroirs', 1771, 1026),
  ],
  valeurs: [
    'Produits locaux nommés sur la carte',
    'Plats faits maison',
    'Quatre vignerons partenaires',
    'Cafés de spécialité Maison Delahaut',
    'Bières locales, dont la Blanche de Namur',
  ],
};

/** Photo par chemin (erreur explicite si le chemin n'existe pas). */
export function photoDe(src: string): Photo {
  const p = site.photos.find((x) => x.src === src);
  if (!p) throw new Error(`Photo inconnue dans site.ts : ${src}`);
  return p;
}

/** Adresse sur une ligne. */
export const adresseLigne = (r: Restaurant = site) => `${r.adresse.rue} ${r.adresse.numero}, ${r.adresse.cp} ${r.adresse.commune}`;

/** Heure à la française : '19:00' → '19 h', '12:30' → '12 h 30'. */
export const heureFr = (hm: string) => { const [h, m] = hm.split(':'); return `${Number(h)} h${m && m !== '00' ? ` ${m}` : ''}`; };

/** Horaires lisibles : '10 h à 16 h' ou la note. */
export const horaireTexte = (h: Horaire) =>
  h.creneaux.length ? h.creneaux.map((x) => `${heureFr(x.ouverture)} à ${heureFr(x.fermeture)}`).join(', ') : h.note || 'fermé';

/** Téléphone pour href="tel:" (sans espaces). */
export const telHref = (r: Restaurant = site) => `tel:${r.telephone.replace(/\s+/g, '')}`;

/* ------------------------------------------------------------------------------------------------
   Données propres au gabarit « Cahier ».
   ------------------------------------------------------------------------------------------------ */

export interface LigneSommaire { nom: string; prix: string | null; origine?: string; originePlaceholder?: boolean; placeholder: boolean }
export interface CategorieSommaire { categorie: string; note?: string; lignes: LigneSommaire[] }
export interface Origine { produit: string; lieu: string; plat: string; photo?: string }
export interface Vigneron { nom: string; lieu: string; texte: string; photo: string }
export interface Salle { nom: string; capacite: string; demi: string; jour: string }

/** Annotations d'origine : uniquement ce que le site du restaurant écrit dans le nom ou la description du plat. */
const origines: Record<string, string> = {
  'Éclair farci à la mousse de truite fumée du jardin d’Annevoie': 'truite du jardin d’Annevoie',
  'Bouchées de petits-gris de Warnant à l’ail': 'petits-gris de Warnant',
  'Escalopes de foie gras poêlées d’Upigny': 'foie gras d’Upigny',
  'Notre Avisance': 'avec la moutarde Bister',
  'Os à moelle à l’ail persillé': 'prévoir 15 minutes de cuisson',
  'Vitoulets de L’Atelier': 'la spécialité de la maison',
  'Joue de veau à la Bertinchamps': 'sauce Bertinchamps brune',
  'Vitoulets de L’Atelier sauce Sambre & Meuse': 'la sauce de la région',
  'Cassolette de scampis, sauce Sambre & Meuse': 'la sauce de la région',
};

const cat = (cle: string, titre: string, note?: string): CategorieSommaire => {
  const bloc = site.carte.find((x) => x.categorie === cle)!;
  return {
    categorie: titre,
    note,
    lignes: bloc.plats.map((p) => ({
      nom: p.nom, prix: p.prix, origine: origines[p.nom], originePlaceholder: false, placeholder: false,
    })),
  };
};

/** Menu du moment : les lignes de la formule, sans prix individuel (inclus dans 24 ou 29 €). */
const menuMoment: CategorieSommaire = {
  categorie: 'Le menu du moment',
  note: `Du 7 au 20 décembre 2026 : 2 services ${nb('24 €')}, 3 services ${nb('29 €')}.`,
  lignes: [
    { nom: 'Soupe à l’oignon, fromage et croûtons', prix: null, placeholder: false },
    { nom: 'Calamars à la Romana, sauce tartare', prix: null, placeholder: false },
    { nom: 'Hachis Parmentier', prix: null, placeholder: false },
    { nom: 'Dos de colin, sauce blanche de Namur, petits légumes et gaufre de pomme de terre', prix: null, origine: 'sauce blanche de Namur', originePlaceholder: false, placeholder: false },
    { nom: 'Soufflé glacé au café', prix: null, placeholder: false },
    { nom: 'Bûche rocher vanille', prix: null, placeholder: false },
  ],
};

export const cahier = {
  /** Numéro du cahier : décor (l'activité a commencé en 2026, premier cahier). */
  numero: 1,
  saison: 'hiver 2026',
  /** Trois lignes tracées à la main : le premier choix de chaque service du menu du moment (données réelles). */
  menuDuMoment: {
    periode: 'du 7 au 20 décembre',
    lignes: [
      { service: 'Entrée', texte: 'Soupe à l’oignon, fromage, croûtons' },
      { service: 'Plat', texte: 'Hachis Parmentier' },
      { service: 'Dessert', texte: 'Soufflé glacé au café' },
    ],
    autres: 'Au choix aussi : calamars à la Romana, dos de colin sauce blanche de Namur, bûche rocher vanille.',
    prix: [
      { libelle: '2 services', prix: nb('24 €') },
      { libelle: '3 services', prix: nb('29 €') },
    ],
  },
  /** Sommaire : accueil = menu du moment ; carte = tout. */
  sommaire: [
    menuMoment,
    cat('Suggestions du moment', 'Suggestions du moment'),
    cat('À partager', 'À partager (ou pas)'),
    cat('Entrées', 'Entrées'),
    cat('Plats', 'Plats'),
    cat('Plats enfants', 'Plats enfants'),
    cat('Desserts', 'Desserts'),
  ] as CategorieSommaire[],
  /** Produits dont le nom figure sur la carte ou le site du restaurant (aucun producteur inventé). */
  origines: [
    { produit: 'Truite fumée', lieu: 'jardin d’Annevoie', plat: 'dans l’éclair à la mousse de truite fumée' },
    { produit: 'Petits-gris', lieu: 'Warnant', plat: 'les bouchées à l’ail, six pièces' },
    { produit: 'Foie gras', lieu: 'Upigny', plat: 'les escalopes poêlées, chutney chaud et toasts brioche' },
    { produit: 'Moutarde Bister', lieu: 'moutarde locale', plat: 'l’avisance et le d’jot, saucisses' },
    { produit: 'Café de spécialité', lieu: 'Maison Delahaut', plat: 'trois cafés signés, au bar' },
    { produit: 'Blanche de Namur', lieu: 'bière locale', plat: 'à la pression, au bar' },
  ] as Origine[],
  vignerons: [
    { nom: 'La Bastide Saint-Dominique', lieu: 'Vallée du Rhône', texte: 'Domaine familial en viticulture biologique ; la famille Bonnet y élabore des cuvées depuis plus de 40 ans.', photo: '/photos/mascotte-vin.webp' },
    { nom: 'Meyer Jean-Luc & Bruno', lieu: 'Alsace', texte: 'Savoir-faire familial depuis plusieurs générations, en agriculture biologique : vins et crémants.', photo: '/photos/vin-alsace.webp' },
    { nom: 'Château La Prise', lieu: 'Donnezac, Bordelais', texte: 'Domaine familial ; la famille Chassin y fait du vin depuis 1982.', photo: '/photos/vin-bordeaux.webp' },
    { nom: 'Domaine Passot', lieu: 'Chiroubles, Beaujolais', texte: 'Domaine familial certifié Haute Valeur Environnementale, avec gîte.', photo: '/photos/vins-passot.webp' },
  ] as Vigneron[],
  vinsContact: { nom: 'Etienne Dricot', tel: '0479/50.96.03', email: 'etienne@ater.be' },
  emporter: {
    horaire: 'de 10 h à 16 h, au comptoir',
    semaine: 'la semaine du 11 décembre 2026',
    plats: plats('Plats à emporter (semaine du 11/12/2026, comptoir de 10h à 16h)'),
  },
  salles: [
    { nom: 'Sel&Poivre', capacite: '40 à 45 personnes', demi: nb('350 €'), jour: nb('500 €') },
    { nom: 'Sel', capacite: '20 à 25 personnes', demi: nb('180 €'), jour: nb('300 €') },
    { nom: 'Poivre', capacite: '20 à 25 personnes', demi: nb('180 €'), jour: nb('300 €') },
  ] as Salle[],
  sallesEquipement: ['Télévision et câble HDMI', 'Wifi', 'Tables et chaises', 'Tableau blanc', 'Bornes de recharge'],
  sallesExtras: ['Café', 'Petit déjeuner', 'Lunch', 'Forfait boissons'],
};
