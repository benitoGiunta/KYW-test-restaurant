// Tout le contenu du site Phở Bo vit ici. Source : data/restaurants/pho-bo/ (donnees.json, dossier.md, photos/index.json).
// La carte (40 articles) vient de donnees.json via src/data/carte.json. Rien n'est inventé pour l'équipe, les avis, les
// réseaux ni les prix : ce qui manque est retiré du site ou marqué `placeholder: true`.
// Hypothèse (placeholder) : le texte de présentation « la maison ». Le reste est réel (site actuel du 01/12/2026,
// BCE : activité depuis le 16 avril 2024). Adresse e-mail : absente (celle du site est personnelle).

import carteJson from './carte.json';

export type Jour = 'lundi' | 'mardi' | 'mercredi' | 'jeudi' | 'vendredi' | 'samedi' | 'dimanche';

export interface Creneau { ouverture: string; fermeture: string } // 'HH:MM'
export interface Horaire { jour: Jour; creneaux: Creneau[]; note?: string } // creneaux vide = fermé
export interface Plat { code?: string; photo?: string; nom: string; description: string; prix: string | null; placeholder: boolean; badges?: ('végé' | 'épicé' | 'signature')[] }
export interface Categorie { categorie: string; plats: Plat[] }
export interface Menu { nom: string; prix: string; description: string; placeholder: boolean }
export interface Membre { nom: string; role: string; photo?: string; placeholder: boolean }
export interface Avis { texte: string; auteur: string; source: string; date: string; note?: number; placeholder: boolean }
export interface Photo { src: string; alt: string; largeur: number; hauteur: number; placeholder: boolean }
export interface Reseau { nom: string; url: string }
export interface Couche { numero: string; nom: string; detail: string }
export interface Etape { titre: string; texte: string }

export interface Restaurant {
  slug: string;
  nom: string;
  nomLignes: [string, string];
  baseline: string;
  description: string;
  url: string;
  typeCuisine: string;
  adresse: { rue: string; numero: string; cp: string; commune: string; pays: string; repere: string };
  geo: { lat: number; lon: number };
  telephone: string;
  email: { valeur: string; placeholder: boolean } | null;
  reservation: { outil: string; url: string };
  horaires: Horaire[];
  horairesResume: string;
  paiements: string[];
  reseaux: Reseau[];
  definition: { mot: string; prononciation: string; nature: string; sens: string[]; placeholder: boolean };
  signature: { nom: string; couches: (Couche & { photo: string })[]; prix: string; prixLabel: string; placeholder: boolean };
  carte: Categorie[];
  etapes: { aEmporter: Etape[] };
  emporter: Plat[];
  histoire: string[];
  histoirePlaceholder: boolean;
  photos: Photo[];
  galerie: string[];
  valeurs: string[];
  adieu: string;
  colophon: string;
}

const NB = '\u00a0';
const photo = (n: string, alt: string, l = 600, h = 600): Photo => ({ src: `/photos/${n}.webp`, alt, largeur: l, hauteur: h, placeholder: false });
const carte = carteJson as unknown as Categorie[];
const tous = carte.flatMap((c) => c.plats);
const parCode = (code: string): Plat => {
  const p = tous.find((x) => x.code === code);
  if (!p) throw new Error(`Plat inconnu : ${code}`);
  return p;
};

export const site: Restaurant = {
  slug: 'pho-bo',
  nom: 'Phở Bo',
  nomLignes: ['Phở', 'Bo'],
  baseline: 'Vietnamese streetfood & drinks, à emporter. Rue du Président, Namur.',
  description: 'Phở Bo, street food vietnamienne à emporter à Namur : phở, bobun, rice paper rolls et spécialités thaïes. Commande en ligne, retrait rue du Président.',
  url: 'https://www.phobo.be',
  typeCuisine: 'Cuisine vietnamienne et thaïe, street food',
  adresse: { rue: 'Rue du Président', numero: '9', cp: '5000', commune: 'Namur', pays: 'BE', repere: 'à emporter, commande en ligne' },
  geo: { lat: 50.46346, lon: 4.86397 },
  telephone: '+32 81 40 06 28',
  email: null,
  reservation: { outil: 'commande en ligne', url: 'https://www.phobo.be/shop/' },
  horaires: [
    { jour: 'lundi', creneaux: [{ ouverture: '11:00', fermeture: '15:30' }] },
    { jour: 'mardi', creneaux: [{ ouverture: '11:00', fermeture: '16:00' }] },
    { jour: 'mercredi', creneaux: [{ ouverture: '11:00', fermeture: '16:00' }] },
    { jour: 'jeudi', creneaux: [{ ouverture: '11:00', fermeture: '16:00' }] },
    { jour: 'vendredi', creneaux: [{ ouverture: '11:00', fermeture: '18:00' }] },
    { jour: 'samedi', creneaux: [{ ouverture: '11:00', fermeture: '16:00' }] },
    { jour: 'dimanche', creneaux: [], note: 'fermé' },
  ],
  horairesResume: 'Du lundi au samedi dès 11 h, le vendredi jusqu’à 18 h',
  paiements: ['Espèces', 'Bancontact', 'Maestro', 'MasterCard', 'Visa'],
  reseaux: [],
  definition: {
    mot: 'phở',
    prononciation: '[fə̌]',
    nature: 'n. m.',
    sens: [
      'Soupe vietnamienne de pâtes de riz dans un bouillon parfumé, servie avec de fines tranches de bœuf et des herbes fraîches.',
      'Chez Phở Bo : le phở spécial, émincés de bœuf cru, bœuf mijoté et boulette de bœuf, en petite ou en grande portion. Voir aussi : bobun, rice paper rolls, loc-lac.',
    ],
    placeholder: false,
  },
  signature: {
    nom: 'Le phở spécial et sa tablée',
    couches: [
      { numero: '01', nom: 'Phở spécial', detail: 'bœuf cru, mijoté, boulette', photo: '/photos/categorie-pho.webp' },
      { numero: '02', nom: 'Bobun', detail: 'vermicelles froids, citronnelle', photo: '/photos/bobun-boeuf.webp' },
      { numero: '03', nom: 'Loc-lac', detail: `riz, crudités, bœuf`, photo: '/photos/loc-lac-riz-oeuf.webp' },
      { numero: '04', nom: 'Curry rouge', detail: 'légumes thaï', photo: '/photos/plat-curry-riz.webp' },
      { numero: '05', nom: 'Rice paper rolls', detail: 'frais, à tremper', photo: '/photos/categorie-rice-paper-roll.webp' },
    ],
    prix: `16,50${NB}€`,
    prixLabel: `le phở spécial en petite portion, 18,50${NB}€ en grande`,
    placeholder: false,
  },
  carte,
  etapes: {
    aEmporter: [
      { titre: 'Commandez', texte: 'En ligne sur phobo.be, avec le panier du site. Pas de réservation de table.' },
      { titre: 'Retirez', texte: 'Sur place, rue du Président 9. La livraison à domicile n’existe pas encore.' },
      { titre: 'Payez', texte: 'En espèces, Bancontact, Maestro, MasterCard ou Visa.' },
    ],
  },
  emporter: [
    { ...parCode('S1') },
    { ...parCode('M1') },
    { ...parCode('N1') },
    { ...parCode('T4') },
    { ...parCode('R3') },
    { ...parCode('E4') },
  ],
  histoire: [
    'Phở Bo est une adresse de street food vietnamienne, à emporter, au 9 de la rue du Président, à Namur. L’activité est enregistrée à la BCE depuis le 16 avril 2024.',
    'La carte tient en huit rubriques : le phở, le loc-lac, les rice paper rolls, le bobun, les pâtes de riz sautées, les spécialités thaïes, les extras et les boissons. Presque chaque rubrique propose une version végétarienne.',
    'Ce texte de présentation est illustratif : le restaurant n’a pas encore raconté son histoire (fondation, cuisiniers, recettes de famille). À écrire avec lui.',
  ],
  histoirePlaceholder: true,
  photos: [
    photo('categorie-pho', 'Bol de phở au bœuf', 1080, 1080),
    photo('bobun-boeuf', 'Bobun au bœuf, assiette'),
    photo('loc-lac-riz-oeuf', 'Bœuf loc-lac, riz, œuf et crudités'),
    photo('plat-curry-riz', 'Curry rouge avec riz'),
    photo('plat-basilic-riz', 'Sauté de bœuf au basilic thaï avec riz'),
    photo('categorie-rice-paper-roll', 'Rice paper rolls aux crevettes', 1200, 1200),
    photo('categorie-bobun', 'Bobun, visuel de catégorie', 1080, 1080),
    photo('categorie-pate-riz', 'Pâtes de riz sautées aux crevettes', 1080, 1080),
    photo('pate-riz-scampis', 'Pâtes de riz sautées aux scampis'),
    photo('categorie-thai', 'Plat thaï au curry avec riz', 1080, 1080),
    photo('categorie-loc-lac', 'Loc-lac avec riz et œuf', 1080, 1080),
    photo('categorie-extra', 'Tempura de crevettes en panier', 1080, 1080),
    photo('tempura-crevettes', 'Tempura de crevettes et sauce dans un panier'),
    photo('raviolis-crispy', 'Raviolis sautés sur papier'),
    photo('nems-rouleaux', 'Nems avec sauce'),
    photo('dimsum-bol-bambou', 'Dim sum dans un panier vapeur'),
    photo('dimsum-bol-bambou-2', 'Dim sum dans un panier vapeur'),
    photo('curry-riz-2', 'Sauté aux poivrons avec riz'),
    photo('bobun-crevettes', 'Bobun aux crevettes, assiette'),
    photo('rouleaux-emporter', 'Rice paper rolls et sauces en boîte à emporter'),
  ],
  galerie: ['categorie-pho', 'categorie-bobun', 'rouleaux-emporter', 'categorie-thai', 'categorie-loc-lac', 'categorie-pate-riz', 'dimsum-bol-bambou', 'categorie-extra'].map((n) => `/photos/${n}.webp`),
  valeurs: ['Street food vietnamienne', 'Spécialités thaïes', 'Des versions végétariennes presque partout', 'À emporter, commande en ligne'],
  adieu: 'Bon appétit !',
  colophon: 'Caractère Archivo (Google Fonts, licence OFL). Photos des plats : Phở Bo, détourées. Aucune photo de salle : le restaurant est à emporter.',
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

/** Jour abrégé en 3 lettres pour les cartes d'horaires. */
export const jourCourt = (j: Jour) => ({ lundi: 'Lun', mardi: 'Mar', mercredi: 'Mer', jeudi: 'Jeu', vendredi: 'Ven', samedi: 'Sam', dimanche: 'Dim' })[j];

/** Les plats du bento de l'accueil : six incontournables. */
export const bentoAccueil = (): Plat[] => site.emporter;
