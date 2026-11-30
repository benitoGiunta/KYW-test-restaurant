// Tout le contenu du site « Loco » (variante portfolio, gabarit « Affiche ») vit ici.
// Source : data/restaurants/loco-lunch/ (donnees.json, dossier.md, photos/index.json). Tout ce que le dossier ne prouve pas
// est marqué `placeholder: true` ou absent (null) : le composant ne rend rien dans ce cas.
//
// Hypothèses : aucune photo de plat fini au dossier, les couches du sandwich sont dessinées (SVG, recette du Club réelle) ;
// pas d'avis cités (notes publiques tierces seulement, « à confirmer ») ; année d'ouverture inconnue ; horaires jusqu'à 14 h
// (le Petit Futé indique 14 h 30, à confirmer) ; abonnés des réseaux inconnus.

export type Jour = 'lundi' | 'mardi' | 'mercredi' | 'jeudi' | 'vendredi' | 'samedi' | 'dimanche';

export interface Creneau { ouverture: string; fermeture: string } // 'HH:MM'
export interface Horaire { jour: Jour; creneaux: Creneau[]; note?: string } // creneaux vide = fermé
export type Badge = 'végé' | 'épicé' | 'signature';
export interface Plat { nom: string; description: string; prix: string | null; formats?: string; placeholder: boolean; badges?: Badge[] }
export interface Categorie { categorie: string; plats: Plat[] }
export interface Menu { nom: string; prix: string; description: string; placeholder: boolean }
export interface Membre { nom: string; role: string; photo?: string; placeholder: boolean }
export interface Photo { src: string; alt: string; largeur: number; hauteur: number; placeholder: boolean }
export interface Reseau { nom: string; url: string }
export interface Couche { numero: string; nom: string; detail: string }
export interface Etape { titre: string; texte: string }
export interface Note { source: string; valeur: string; sur: string; nombre: number; aConfirmer: boolean }

export interface Restaurant {
  slug: string;
  nom: string;
  nomLignes: [string, string]; // le nom sur deux registres (contour puis plein)
  baseline: string;
  description: string; // meta description par défaut (50 à 160 caractères)
  url: string; // site actuel du client
  typeCuisine: string; // schema.org servesCuisine
  adresse: { rue: string; numero: string; cp: string; commune: string; pays: string; repere: string };
  geo: { lat: number; lon: number };
  telephone: string; // format international
  email: { valeur: string; placeholder: boolean };
  reservation: { outil: string; url: string | null };
  horaires: Horaire[];
  horairesResume: string; // repli sans JavaScript de la pastille d'état
  reseaux: Reseau[];
  definition: { mot: string; prononciation: string; nature: string; sens: string[]; placeholder: boolean };
  signature: { nom: string; couches: Couche[]; prix: string; prixLabel: string; placeholder: boolean };
  carte: Categorie[];
  menus: Menu[];
  ardoise: { titre: string; lignes: string[]; note: string; placeholder: boolean };
  etapes: { commande: Etape[]; business: Etape[] };
  histoire: string[]; // un paragraphe par entrée
  equipe: Membre[];
  notes: Note[];
  photos: Photo[];
  galerie: string[]; // 8 chemins de photos, dans l'ordre de la bande
  motifs: { src: string; alt: string }[]; // les quatre aplats de la marque
  valeurs: string[];
  adieu: string; // mot d'adieu géant du pied de page
  colophon: string;
}

const photo = (src: string, alt: string, largeur: number, hauteur: number): Photo => ({ src, alt, largeur, hauteur, placeholder: false });
const F1 = 'wrap 5,50 € · salade 9,50 €';
const F2 = 'wrap 6,50 € · salade 10,50 €';
const F3 = 'wrap 7 € · salade 11 €';

export const site: Restaurant = {
  slug: 'loco-lunch',
  nom: 'Loco',
  nomLignes: ['Loco', 'lunch'],
  baseline: 'Sandwichs, wraps et salades faits maison, à emporter. Rue de Bruxelles, Namur.',
  description: 'Loco, lunch à emporter à Namur : sandwichs, wraps et salades faits maison, quinze recettes originales, du lundi au vendredi de 11 h à 14 h.',
  url: 'https://www.loco-lunch.be',
  typeCuisine: 'Sandwicherie, salades, lunch à emporter',
  adresse: { rue: 'Rue de Bruxelles', numero: '80', cp: '5000', commune: 'Namur', pays: 'BE', repere: 'à emporter, retrait au comptoir' },
  geo: { lat: 50.4667453, lon: 4.8600365 },
  telephone: '+32 81 24 10 21',
  email: { valeur: 'info@loco-lunch.be', placeholder: false },
  reservation: { outil: 'téléphone', url: null },
  horaires: [
    { jour: 'lundi', creneaux: [{ ouverture: '11:00', fermeture: '14:00' }] },
    { jour: 'mardi', creneaux: [{ ouverture: '11:00', fermeture: '14:00' }] },
    { jour: 'mercredi', creneaux: [{ ouverture: '11:00', fermeture: '14:00' }] },
    { jour: 'jeudi', creneaux: [{ ouverture: '11:00', fermeture: '14:00' }] },
    { jour: 'vendredi', creneaux: [{ ouverture: '11:00', fermeture: '14:00' }] },
    { jour: 'samedi', creneaux: [], note: 'fermé' },
    { jour: 'dimanche', creneaux: [], note: 'fermé' },
  ],
  horairesResume: 'Du lundi au vendredi, de 11 h à 14 h',
  reseaux: [
    { nom: 'Facebook', url: 'https://www.facebook.com/loconamur' },
    { nom: 'Instagram', url: 'https://www.instagram.com/loco_lunch' },
  ],
  definition: {
    mot: 'loco',
    prononciation: '[ˈlo.ko]',
    nature: 'adj. (espagnol)',
    sens: [
      'Fou. Chez nous, la folie se mange : un wrap, un sandwich ou une salade aux noms décalés, Bollywood, Rokt Laks, Pouli Crousty, Dalocobert.',
      'Par extension : un projet de trois amis qui ont changé de trajectoire pour se lancer dans l’Horeca, et qui préparent tout « made in Loco » : local, œuf, convivial, original.',
    ],
    placeholder: false,
  },
  signature: {
    nom: 'Le Club',
    couches: [
      { numero: '01', nom: 'Le pain', detail: 'wrap, sandwich ou salade' },
      { numero: '02', nom: 'Jambon blanc et gouda', detail: 'la base du Club' },
      { numero: '03', nom: 'Sauce tartare, cornichons', detail: 'le piquant' },
      { numero: '04', nom: 'L’œuf', detail: 'la petite folie maison' },
      { numero: '05', nom: 'Crudités de saison, salade', detail: 'la fraîcheur du jour' },
    ],
    prix: '6,50 €',
    prixLabel: 'le Club en sandwich · wrap 5,50 € · salade 9,50 €',
    placeholder: false,
  },
  carte: [
    {
      categorie: '5,50 € le wrap',
      plats: [
        { nom: 'Club', description: 'Jambon blanc, gouda, sauce tartare, cornichons, œuf, crudités de saison, salade', prix: '6,50 €', formats: F1, placeholder: false, badges: ['signature'] },
        { nom: 'Bollywood', description: 'Houmous de pois chiche, huile pimentée, pois chiches soufflés au zaatar, crudités de saison, salade', prix: '6,50 €', formats: F1, placeholder: false, badges: ['végé', 'épicé'] },
        { nom: 'Eataly', description: 'Mozzarella, parmesan, émulsion de roquette, tomates séchées, olives noires, spaghettis croquants, roquette', prix: '6,50 €', formats: F1, placeholder: false, badges: ['végé'] },
        { nom: 'Tonton', description: 'Thon, mayonnaise aux herbes, œuf, crudités de saison, salade', prix: '6,50 €', formats: F1, placeholder: false },
        { nom: 'Pain de viande maison', description: 'Pain de viande maison, sauce tartare, crudités de saison, salade', prix: '6,50 €', formats: F1, placeholder: false },
      ],
    },
    {
      categorie: '6,50 € le wrap',
      plats: [
        { nom: 'Caesar', description: 'Poulet grillé, parmesan, sauce yogourt, oignon rouge, tomate (été), chou blanc (hiver), crumble de bacon, iceberg', prix: '7,50 €', formats: F2, placeholder: false },
        { nom: 'Campagnard', description: 'Pain de viande maison, sauce moutarde, granola, pomme, miel, roquette', prix: '7,50 €', formats: F2, placeholder: false },
        { nom: 'T’chin T’chin', description: 'Poulet grillé, sauce curry rouge, pickles carotte et chou blanc, crumble thaï, noix de cajou, iceberg', prix: '7,50 €', formats: F2, placeholder: false, badges: ['épicé'] },
        { nom: 'Dalocobert', description: 'Pain de viande maison, gouda, sauce tartare, crudités de saison, salade', prix: '7,50 €', formats: F2, placeholder: false },
        { nom: 'Pince-moi', description: 'Crabe aux œufs mimosas, feuilles de citrus, oignons frits, crudités de saison, salade', prix: '7,50 €', formats: F2, placeholder: false },
      ],
    },
    {
      categorie: '7 € le wrap',
      plats: [
        { nom: 'New-yorkais', description: 'Chips de parme, cheddar, sauce poivre noir, oignon rouge, tomate (été), chou blanc (hiver), oignons frits, iceberg', prix: '8 €', formats: F3, placeholder: false },
        { nom: 'Rokt Laks', description: 'Saumon fumé, cream cheese safrané, pomme, aneth, salade', prix: '8 €', formats: F3, placeholder: false },
        { nom: 'El Magnifico', description: 'Poulet grillé, cheddar, guacamole, pimiento, oignon rouge, tacos, iceberg', prix: '8 €', formats: F3, placeholder: false },
        { nom: 'Pouli Crousty', description: 'Poulet pané, sauce tartare, crudités de saison, salade', prix: '8 €', formats: F3, placeholder: false },
        { nom: 'Patati Patata', description: 'Chèvre frais, patate douce, granola, miel, salade', prix: '8 €', formats: F3, placeholder: false, badges: ['végé'] },
      ],
    },
  ],
  menus: [
    { nom: 'Les classiques', prix: '6,50 €', description: 'Club, Bollywood, Eataly, Tonton, pain de viande maison. Le sandwich à 6,50 €, le wrap à 5,50 €, la salade à 9,50 €.', placeholder: false },
    { nom: 'Les gourmands', prix: '7,50 €', description: 'Caesar, Campagnard, T’chin T’chin, Dalocobert, Pince-moi. Le sandwich à 7,50 €, le wrap à 6,50 €, la salade à 10,50 €.', placeholder: false },
    { nom: 'Les fous', prix: '8 €', description: 'New-yorkais, Rokt Laks, El Magnifico, Pouli Crousty, Patati Patata. Le sandwich à 8 €, le wrap à 7 €, la salade à 11 €.', placeholder: false },
  ],
  ardoise: {
    titre: 'L’ardoise de saison',
    lignes: ['Gorgo cuillère', 'Pulled pork'],
    note: 'Suggestions annoncées pour l’hiver sur le site actuel ; l’ardoise change avec les saisons.',
    placeholder: false,
  },
  etapes: {
    commande: [
      { titre: 'Choisissez', texte: 'Quinze recettes, chacune en wrap, en sandwich ou en salade. Une ardoise de saison complète la carte.' },
      { titre: 'Réservez par téléphone', texte: 'Avant 11 h, au 081 24 10 21, pour retirer votre lunch sans faire la file.' },
      { titre: 'Retirez au comptoir', texte: 'Rue de Bruxelles 80, du lundi au vendredi, de 11 h à 14 h.' },
    ],
    business: [
      { titre: 'Composez', texte: 'Assortiments de sandwichs, wraps et desserts pour réunions, colloques et événements, à partir de 5 personnes.' },
      { titre: 'Commandez par e-mail', texte: 'À info@loco-lunch.be, au plus tard la veille à 14 h.' },
      { titre: 'Retirez ou faites-vous livrer', texte: 'Livraison possible, à convenir avec Loco.' },
    ],
  },
  histoire: [
    'Loco, c’est d’abord un projet de trois amis. Ils changent de trajectoire professionnelle, en pleine période de mesures anti-COVID, pour se lancer dans l’Horeca.',
    'Le nom dit tout : en espagnol, « loco » veut dire fou. La folie se mange, entre un houmous pimenté, un pain de viande maison et un wrap au crabe aux œufs mimosas.',
    'Tout est préparé « made in Loco » par Antoine et Clément, rue de Bruxelles. Loco reprend aussi le flambeau des recettes d’Ursule et Petula, l’ancienne enseigne de la même adresse.',
  ],
  equipe: [
    { nom: 'Antoine', role: 'Prépare les plats, made in Loco', placeholder: false },
    { nom: 'Clément', role: 'Prépare les plats, made in Loco', placeholder: false },
  ],
  notes: [
    { source: 'Restaurant Guru', valeur: '4,8', sur: '5', nombre: 56, aConfirmer: true },
    { source: 'Nonoresto', valeur: '9,4', sur: '10', nombre: 67, aConfirmer: true },
  ],
  photos: [
    photo('/photos/01-preparation-chou-rouge.webp', 'Préparation de chou rouge en cuisine', 1080, 720),
    photo('/photos/02-trancheuse-pain.webp', 'Trancheuse et bacs de garnitures en cuisine', 1080, 720),
    photo('/photos/03-comptoir.webp', 'Comptoir et lampes chauffantes de la salle', 1800, 1200),
    photo('/photos/04-patates-douces-poires.webp', 'Bacs de patates douces et poires épluchées', 720, 1080),
    photo('/photos/05-equipe-cuisine.webp', 'Équipe au travail en cuisine', 720, 1080),
    photo('/photos/06-facade-interieur.webp', 'Intérieur vu de la vitrine, comptoir et boiseries', 1800, 1200),
    photo('/photos/07-couteaux.webp', 'Couteaux et poignées colorées au mur de la cuisine', 1080, 720),
    photo('/photos/08-eplucher-poire.webp', 'Mains épluchant une poire au-dessus de l’évier', 1080, 720),
    photo('/photos/09-cuisine-duo.webp', 'Deux cuisiniers en cuisine', 1080, 720),
    photo('/photos/10-cuisinier-portrait.webp', 'Cuisinier en tablier devant une écumoire', 1080, 720),
    photo('/photos/11-cuisine-large.webp', 'Deux cuisiniers en cuisine, plan large', 1080, 505),
    photo('/photos/12-ardoise-suggestions.webp', 'Ardoise des suggestions de saison', 1800, 1200),
  ],
  galerie: [
    '/photos/06-facade-interieur.webp',
    '/photos/03-comptoir.webp',
    '/photos/01-preparation-chou-rouge.webp',
    '/photos/02-trancheuse-pain.webp',
    '/photos/12-ardoise-suggestions.webp',
    '/photos/07-couteaux.webp',
    '/photos/09-cuisine-duo.webp',
    '/photos/08-eplucher-poire.webp',
  ],
  motifs: [
    { src: '/photos/17-lettre-l-rose-vert.webp', alt: 'La lettre L de la marque, en rose sur fond vert' },
    { src: '/photos/15-lettre-o-vert-orange.webp', alt: 'La lettre O de la marque, en vert sur fond orange' },
    { src: '/photos/14-lettre-c-rose-brique.webp', alt: 'La lettre C de la marque, en rose sur fond brique' },
    { src: '/photos/16-motif-fleur-bleu-jaune.webp', alt: 'Le second O de la marque, motif en fleur bleu et jaune' },
  ],
  valeurs: ['Local : les produits les plus près possible', 'Fait maison, « made in Loco »', 'Convivial', 'Original : des recettes aux noms décalés', 'Un peu fou'],
  adieu: 'À table !',
  colophon: 'Caractère Archivo (Google Fonts, licence OFL). Photos et motifs : Loco. Couches du sandwich dessinées par KYW.',
};

/** Photo par chemin (erreur explicite si le chemin n'existe pas : un gabarit ne doit pas pointer dans le vide). */
export function photoDe(src: string): Photo {
  const p = site.photos.find((x) => x.src === src);
  if (!p) throw new Error(`Photo inconnue dans site.ts : ${src}`);
  return p;
}

/** Adresse sur une ligne. */
export const adresseLigne = (r: Restaurant = site) => `${r.adresse.rue} ${r.adresse.numero}, ${r.adresse.cp} ${r.adresse.commune}`;

/** Horaires lisibles : '11:00 à 14:00' ou la note. */
export const horaireTexte = (h: Horaire) =>
  h.creneaux.length ? h.creneaux.map((c) => `${c.ouverture} à ${c.fermeture}`).join(', ') : h.note || 'fermé';

/** Téléphone pour href="tel:" (sans espaces). */
export const telHref = (r: Restaurant = site) => `tel:${r.telephone.replace(/\s+/g, '')}`;

/** Jour abrégé en 3 lettres pour les cartes d'horaires. */
export const jourCourt = (j: Jour) => ({ lundi: 'Lun', mardi: 'Mar', mercredi: 'Mer', jeudi: 'Jeu', vendredi: 'Ven', samedi: 'Sam', dimanche: 'Dim' })[j];

/** Les plats du bento de l'accueil : six recettes choisies, dans l'ordre. */
export const bentoAccueil = (): Plat[] => {
  const tous = site.carte.flatMap((c) => c.plats);
  return ['Club', 'Pain de viande maison', 'Bollywood', 'Rokt Laks', 'T’chin T’chin', 'Patati Patata'].map((n) => {
    const p = tous.find((x) => x.nom === n);
    if (!p) throw new Error(`Plat inconnu : ${n}`);
    return p;
  });
};
