// Tout le contenu du site « Yangguofu Malatang Namur » vit ici. Source : data/restaurants/yang-guo-fu/ (donnees.json,
// dossier.md, photos/index.json). Règle : rien n'est inventé. Ce que le dossier ne prouve pas est `null` (le composant
// ne rend rien) ou marqué `placeholder: true` (mention « exemple » / « illustratif »).
//
// Hypothèses : (1) dimanche : le site actuel ne dit rien, renvoi au téléphone ; (2) aucune réservation de table :
// le bouton « Commande en ligne » du site actuel est repris tel quel ; (3) pas d'histoire, d'équipe, d'avis ni de
// réseaux dans le dossier : sections retirées ; (4) pas de coordonnées GPS : bloc geo absent ; (5) les prix des
// ingrédients, boissons et suppléments sont inconnus : seul le tarif au poids est affiché.

export type Jour = 'lundi' | 'mardi' | 'mercredi' | 'jeudi' | 'vendredi' | 'samedi' | 'dimanche';

export interface Creneau { ouverture: string; fermeture: string } // 'HH:MM'
export interface Horaire { jour: Jour; creneaux: Creneau[]; note?: string } // creneaux vide = fermé ou inconnu
export interface Plat { nom: string; zh?: string; description: string; prix: string | null; etiquette?: string; placeholder: boolean; badges?: ('vegan' | 'épicé' | 'signature')[] }
export interface Categorie { categorie: string; plats: Plat[] }
export interface Menu { nom: string; prix: string; description: string; placeholder: boolean }
export interface Photo { src: string; alt: string; largeur: number; hauteur: number; placeholder: boolean }
export interface Couche { numero: string; nom: string; detail: string }
export interface Etape { titre: string; texte: string }

export interface Restaurant {
  slug: string;
  nom: string;
  nomLignes: [string, string]; // le nom sur deux registres (contour puis plein)
  baseline: string;
  description: string; // meta description par défaut (50 à 160 caractères)
  url: string; // site actuel du client
  typeCuisine: string; // schema.org servesCuisine
  adresse: { rue: string; numero: string; cp: string; commune: string; pays: string; repere: string | null };
  geo: { lat: number; lon: number } | null;
  telephone: string; // format international
  email: { valeur: string; placeholder: boolean } | null;
  commande: { libelle: string; url: string };
  horaires: Horaire[];
  horairesResume: string; // repli sans JavaScript de la pastille d'état
  definition: { mot: string; zh: string; prononciation: string; nature: string; sens: string[]; placeholder: boolean };
  signature: { nom: string; couches: Couche[]; prix: string; prixLabel: string; placeholder: boolean };
  carte: Categorie[];
  menus: Menu[];
  etapes: Etape[];
  histoire: string[]; // un paragraphe par entrée (page « Le malatang »)
  valeurs: string[];
  pratique: { titre: string; texte: string }[];
  photos: Photo[];
  galerie: string[]; // chemins de photos, dans l'ordre de la bande
  adieu: string; // mot d'adieu géant du pied de page
  colophon: string;
}

const photo = (src: string, alt: string, largeur: number, hauteur: number): Photo => ({ src, alt, largeur, hauteur, placeholder: false });
const mid = [{ ouverture: '12:00', fermeture: '15:00' }, { ouverture: '18:00', fermeture: '22:00' }];

export const site: Restaurant = {
  slug: 'yang-guo-fu',
  nom: 'Yang Guo Fu',
  nomLignes: ['Yangguofu', 'Malatang'],
  baseline: 'Malatang à composer soi-même, au poids : 3,49 € les 100 g. Rue Saint-Jacques, Namur.',
  description: 'Yangguofu Malatang à Namur : composez votre bol de malatang au poids (3,49 € les 100 g), choisissez un bouillon et une sauce. Du lundi au samedi.',
  url: 'https://yangguofubelgium.be',
  typeCuisine: 'Malatang, cuisine de rue sichuanaise',
  adresse: { rue: 'Rue Saint-Jacques', numero: '30', cp: '5000', commune: 'Namur', pays: 'BE', repere: null },
  geo: null,
  telephone: '+32 81 60 08 89',
  email: null,
  commande: { libelle: 'Commande en ligne', url: 'https://yangguofubelgium.be/online_order/' },
  horaires: [
    { jour: 'lundi', creneaux: mid },
    { jour: 'mardi', creneaux: mid },
    { jour: 'mercredi', creneaux: mid },
    { jour: 'jeudi', creneaux: mid },
    { jour: 'vendredi', creneaux: mid },
    { jour: 'samedi', creneaux: mid },
    { jour: 'dimanche', creneaux: [], note: 'par téléphone' },
  ],
  horairesResume: 'Lundi au samedi · midi et soir',
  definition: {
    mot: 'malatang',
    zh: '麻辣烫',
    prononciation: '[má là tàng]',
    nature: 'n. m.',
    sens: [
      'Plat de rue chinois, originaire du Sichuan : on y choisit soi-même ses ingrédients, cuits dans un bouillon épicé et parfumé.',
      'Chez Yangguofu : un bol à composer en quatre gestes, vendu au poids, 3,49 € les 100 g à partir de 400 g.',
    ],
    placeholder: false,
  },
  signature: {
    nom: 'Le bol de malatang à composer',
    couches: [
      { numero: '01', nom: 'Le bol', detail: 'et une pince, à vous de jouer' },
      { numero: '02', nom: 'Les ingrédients', detail: 'à piocher soi-même' },
      { numero: '03', nom: 'La saveur', detail: 'un des quatre bouillons' },
      { numero: '04', nom: 'La sauce', detail: 'à préparer, six compositions' },
      { numero: '05', nom: 'Le piment', detail: 'léger, moyen ou extra (bouillon d’os de bœuf)' },
    ],
    prix: '3,49 €',
    prixLabel: 'les 100 g, bol de 400 g minimum',
    placeholder: false,
  },
  carte: [
    {
      categorie: 'Les bouillons',
      plats: [
        { nom: 'Os de bœuf aux herbes', zh: '经典草本骨汤', description: 'Le classique, légèrement, moyennement ou extra épicé', prix: null, etiquette: '01', placeholder: false, badges: ['épicé'] },
        { nom: 'Tomates aigre-doux', zh: '酸甜番茄汤', description: 'Aigre-doux, sans produit animal', prix: null, etiquette: '02', placeholder: false, badges: ['vegan'] },
        { nom: 'Mélange pimenté au beurre de cacahuète', zh: '石磨醇香麻辣拌', description: 'Légèrement épicé, sans produit animal', prix: null, etiquette: '03', placeholder: false, badges: ['vegan', 'épicé'] },
        { nom: 'Tom yum épicé et acidulé', zh: '酸辣冬阴功', description: 'Légèrement épicé', prix: null, etiquette: '04', placeholder: false, badges: ['épicé'] },
      ],
    },
    {
      categorie: 'Les sauces',
      plats: [
        { nom: 'Sauce classique', zh: '国福力荐百搭招牌味碟', description: 'Petits piments, sauce cacahuète et sésame, huile de piment, coriandre, sucre. Se marie avec tous les bouillons', prix: null, etiquette: '01', placeholder: false },
        { nom: 'Aigre et épicé', zh: '秘制酸辣风味碟', description: 'Sauce cacahuète et sésame, huile de piment, petits piments', prix: null, etiquette: '02', placeholder: false, badges: ['épicé'] },
        { nom: 'Saveur du Sichuan', zh: '吃嘛嘛香味碟', description: 'Sauce cacahuète et sésame, coriandre, huile de sésame, huile de piment, oignons verts, petits piments', prix: null, etiquette: '03', placeholder: false },
        { nom: 'Pour le bouillon de tomates', zh: '番茄风味碟', description: 'Ail, coriandre, huile de piment, huile de sésame', prix: null, etiquette: '04', placeholder: false },
        { nom: 'Pour le bouillon d’os de bœuf', zh: '骨汤搭档味碟', description: 'Sauce cacahuète et sésame, sauce huître, oignons verts, petits piments, huile de piment', prix: null, etiquette: '05', placeholder: false },
        { nom: 'Sauce spéciale maison', zh: '拌你左右味碟', description: 'Sauce cacahuète et sésame, huile de piment', prix: null, etiquette: '06', placeholder: false },
      ],
    },
  ],
  menus: [
    { nom: 'Le bol au poids', prix: '3,49 €', description: 'Les 100 g, commande minimum 400 g. Vous remplissez le bol, il est pesé. Pour le prix des boissons et des suppléments, renseignez-vous sur place.', placeholder: false },
  ],
  etapes: [
    { titre: 'Un bol, une pince', texte: 'Prenez un bol et une pince.' },
    { titre: 'Vos ingrédients', texte: 'Choisissez ingrédients et boissons.' },
    { titre: 'Votre saveur', texte: 'Choisissez un bouillon parmi quatre.' },
    { titre: 'Votre sauce', texte: 'Préparez votre sauce, six compositions sont proposées.' },
  ],
  histoire: [
    'Le malatang est un plat de rue chinois, originaire du Sichuan. On y choisit soi-même ses ingrédients, cuits dans un bouillon épicé et parfumé.',
    'Chez Yangguofu Namur, on compose son bol : un bol, une pince, des ingrédients de son choix, puis une saveur. Le bol est pesé : 3,49 € les 100 g, à partir de 400 g.',
    'Quatre bouillons sont proposés, dont deux sans produit animal : tomates aigre-doux, et mélange pimenté au beurre de cacahuète. Le bouillon d’os de bœuf aux herbes se commande léger, moyen ou extra épicé.',
    'Six sauces complètent le bol, de la sauce classique, qui se marie avec tous les bouillons, à la saveur du Sichuan.',
  ],
  valeurs: ['Vegan friendly', 'Niveau d’épices au choix', 'Bol composé par vous', 'Quatre bouillons, six sauces'],
  pratique: [
    { titre: 'Paiement', texte: 'Visa, Mastercard, espèces, sans contact.' },
    { titre: 'Wifi', texte: 'Wifi disponible sur place.' },
    { titre: 'Dimanche', texte: 'Pour les horaires du dimanche, appelez le restaurant avant de venir.' },
  ],
  photos: [
    photo('/photos/hero-bol-bouillon.webp', 'Bol de malatang dans un bouillon ambré, condiments en ramequins, sur fond d’ardoise sombre', 1800, 1200),
    photo('/photos/bol-crevettes-mais.webp', 'Bol de malatang garni de crevettes, tomates, maïs, champignons et nouilles', 1000, 1058),
    photo('/photos/bol-fond-clair.webp', 'Bol noir de malatang garni de crevettes, tomates, maïs et viandes, avec des baguettes', 1800, 971),
    photo('/photos/affiche-orange.webp', 'Affiche orange avec le logo Yangguofu et un bol en éclaboussure', 992, 996),
    photo('/photos/bouillon-os-boeuf.webp', 'Bol de bouillon clair garni de crevettes, brocoli et viandes', 645, 645),
    photo('/photos/bouillon-tomate.webp', 'Bol de bouillon de tomates, tomates fraîches et os', 645, 645),
    photo('/photos/nouilles-sauce.webp', 'Bol de nouilles et légumes en sauce épicée sur fond rouge', 645, 645),
    photo('/photos/bouillon-tom-yum.webp', 'Bol de bouillon rouge garni de fruits de mer et de légumes, sur un napperon tressé', 645, 645),
  ],
  galerie: [
    '/photos/bol-crevettes-mais.webp',
    '/photos/bouillon-os-boeuf.webp',
    '/photos/bouillon-tomate.webp',
    '/photos/nouilles-sauce.webp',
    '/photos/bouillon-tom-yum.webp',
    '/photos/bol-fond-clair.webp',
    '/photos/affiche-orange.webp',
    '/photos/hero-bol-bouillon.webp',
  ],
  adieu: 'À table !',
  colophon: 'Caractère Archivo (Google Fonts, licence OFL). Visuels : Yangguofu, issus du site actuel. Bol dessiné par KYW. Aucune photo du local namurois à ce jour.',
};

/** Photo par chemin (erreur explicite si le chemin n'existe pas). */
export function photoDe(src: string): Photo {
  const p = site.photos.find((x) => x.src === src);
  if (!p) throw new Error(`Photo inconnue dans site.ts : ${src}`);
  return p;
}

/** Adresse sur une ligne. */
export const adresseLigne = (r: Restaurant = site) => `${r.adresse.rue} ${r.adresse.numero}, ${r.adresse.cp} ${r.adresse.commune}`;

/** Horaires lisibles : '12:00 à 15:00, 18:00 à 22:00' ou la note. */
export const horaireTexte = (h: Horaire) =>
  h.creneaux.length ? h.creneaux.map((c) => `${c.ouverture} à ${c.fermeture}`).join(', ') : h.note || 'fermé';

/** Téléphone pour href="tel:" (sans espaces). */
export const telHref = (r: Restaurant = site) => `tel:${r.telephone.replace(/\s+/g, '')}`;

/** Jour abrégé en 3 lettres pour les cartes d'horaires. */
export const jourCourt = (j: Jour) => ({ lundi: 'Lun', mardi: 'Mar', mercredi: 'Mer', jeudi: 'Jeu', vendredi: 'Ven', samedi: 'Sam', dimanche: 'Dim' })[j];

/** Les plats du bento de l'accueil : les quatre bouillons puis deux sauces. */
export const bentoAccueil = (): Plat[] => [...site.carte[0].plats, ...site.carte[1].plats.slice(0, 2)];
