// Tout le contenu du site vit ici. Source : data/restaurants/sushi-world-namur/ (donnees.json, dossier.md, photos/index.json).
// La carte (286 articles) vient de carte.json, tiré de donnees.json. Les trous de données sont marqués `placeholder: true`.
import carteJson from './carte.json';

export type Jour = 'lundi' | 'mardi' | 'mercredi' | 'jeudi' | 'vendredi' | 'samedi' | 'dimanche';

export interface Creneau { ouverture: string; fermeture: string } // 'HH:MM'
export interface Horaire { jour: Jour; creneaux: Creneau[]; note?: string } // creneaux vide = fermé
export interface Plat { nom: string; description: string; prix: string | null; placeholder: boolean }
export interface Categorie { categorie: string; plats: Plat[] }
export interface Menu { nom: string; prix: string; description: string; placeholder: boolean }
export interface Photo { src: string; alt: string; largeur: number; hauteur: number; placeholder: boolean }
export interface Reseau { nom: string; url: string }
export type CouleurActivite = 'vert' | 'rose' | 'bleu';
/** Une activité du lieu (couleurs : rose = fuchsia, vert = wasabi, bleu = saumon, voir tokens.css). */
export interface Activite { id: string; nom: string; motItalique: string; couleur: CouleurActivite; accroche: string; reelle: boolean }
export interface Sticker { texte: string; placeholder: boolean }
export interface Chiffre { valeur: string; legende: string; source: string }

export interface Restaurant {
  slug: string;
  nom: string;
  baseline: string;
  description: string; // meta description par défaut (50 à 160 caractères)
  url: string; // site actuel du client
  typeCuisine: string;
  adresse: { rue: string; numero: string; cp: string; commune: string; pays: string };
  geo: { lat: number; lon: number } | null;
  telephone: string;
  email: { valeur: string; placeholder: boolean; note?: string };
  reservation: { outil: string; url: string; aConfirmer: boolean };
  livraison: { rayon: string; commande: string };
  horaires: Horaire[];
  reseaux: Reseau[];
  carte: Categorie[];
  menus: Menu[];
  histoire: string[];
  histoireLocale: { phrase: string; placeholder: boolean };
  photos: Photo[];
  valeurs: string[];
  activites: Activite[];
  stickers: Sticker[];
  chiffres: Chiffre[];
  specialites: string[];
  quartier: { phrase: string; placeholder: boolean };
  manifeste: { avant: string; italique: string; apres: string };
}

const photo = (src: string, alt: string, largeur: number, hauteur: number): Photo => ({ src, alt, largeur, hauteur, placeholder: false });
const jour = (j: Jour): Horaire => ({ jour: j, creneaux: [{ ouverture: '11:30', fermeture: '21:30' }] });
const nbArticles = (carteJson.carte as Categorie[]).reduce((n, c) => n + c.plats.length, 0);
const nbCategories = carteJson.carte.length;

/** Normalise « 1 pièces » → « 1 pièce » et « pce(s) » → « pièce(s) ». */
const nettoyerPieces = (t: string) => t.replace(/\b1 pi[eè]ces\b/g, '1 pièce').replace(/\b1 pces?\b/g, '1 pièce').replace(/\b(\d+) pces\b/g, '$1 pièces').replace(/\bpces\b/g, 'pièces');

export const site: Restaurant = {
  slug: 'sushi-world-namur',
  nom: 'Sushi World Namur',
  baseline: 'La folie des sushis. Croquez la vie à plein sushi !',
  description: 'Sushi World Namur, Rue de la Monnaie 12 : rolls créatifs, plateaux, poké et yakitori, sur place, à emporter ou livrés dans un rayon de 15 km.',
  url: 'https://www.sushiworld.be',
  typeCuisine: 'Sushis créatifs, cuisine japonaise',
  adresse: { rue: 'Rue de la Monnaie', numero: '12', cp: '5000', commune: 'Namur', pays: 'BE' },
  geo: null, // GPS inconnu (dossier) : aucune balise geo, aucun lien de carte à coordonnées
  telephone: '+32 81 61 41 32',
  email: { valeur: 'info@sushiworld.be', placeholder: false, note: "adresse générale de l'enseigne" },
  reservation: { outil: 'Zenchef', url: 'https://bookings.zenchef.com/results?rid=379530&pid=1001', aConfirmer: true },
  livraison: { rayon: '15 km', commande: 'https://www.sushiworld.be' },
  horaires: [jour('lundi'), jour('mardi'), jour('mercredi'), jour('jeudi'), jour('vendredi'), jour('samedi'),
    { jour: 'dimanche', creneaux: [], note: 'fermé (à confirmer)' }],
  reseaux: [{ nom: 'Instagram', url: 'https://www.instagram.com/sushiworldbe/' }],
  carte: (carteJson.carte as Categorie[]).map((c) => ({ ...c, plats: c.plats.map((p) => ({ ...p, description: nettoyerPieces(p.description) })) })),
  menus: carteJson.menus as Menu[],
  histoire: [
    'Sushi World est une enseigne belge de sushis créatifs, fondée en 2007 : rolls, amazing rolls, poké, burgers de sushi et yakitori.',
    'La marque compte huit restaurants affichés en Belgique, dont celui de Namur, Rue de la Monnaie 12. Elle revendique la folie des sushis et un slogan : croquez la vie à plein sushi.',
    "Le détail des ingrédients et des allergènes figure sur la carte en ligne de l'enseigne (sushiworld.be) ; en cas de doute, demandez au restaurant. On la savoure sur place, à emporter, ou on se la fait livrer.",
  ],
  histoireLocale: { phrase: "L'histoire propre au restaurant de Namur (ouverture, équipe, quartier) reste à raconter avec le gérant.", placeholder: true },
  photos: [
    photo('/photos/hero-plats.webp', 'Plats de rolls sur fond rose, vue de dessus', 1400, 768),
    photo('/photos/facade.webp', 'Terrasse et auvent rose Sushi World', 600, 800),
    photo('/photos/plats-rose.webp', 'Rolls sur assiettes en céramique, fond rose, mains aux baguettes', 1080, 1920),
    photo('/photos/roll-rose.webp', 'Roll tenu aux baguettes sur une assiette, fond rose', 964, 1300),
    photo('/photos/roll-piment.webp', 'Roll garni de fils de piment sur une assiette, fond rose', 964, 1300),
    photo('/photos/sushi-caviar.webp', 'Sushi au saumon surmonté de caviar noir, sur ardoise noire', 1100, 1375),
    photo('/photos/nigiri.webp', 'Nigiris au saumon alignés, premier plan flou', 1100, 1375),
    photo('/photos/roll-sauce.webp', 'Roll nappé de sauce sur une assiette blanche, feuillage', 1081, 1300),
    photo('/photos/maki-feuillage.webp', 'Maki tenu aux baguettes devant du feuillage', 867, 1300),
    photo('/photos/maki-bol.webp', "Maki tenu aux baguettes au-dessus d'un bol, feuillage", 793, 1200),
    photo('/photos/rolls-sesame.webp', 'Rolls au sésame sur une ardoise noire', 1000, 1253),
    photo('/photos/tour-sushi.webp', 'Tour de sushis sur un plateau en bois, feuillage', 800, 1200),
    photo('/photos/tour-riz.webp', 'Tour de riz croustillant pincée aux baguettes', 1100, 1375),
    photo('/photos/rolls-noir.webp', 'Rolls sur un plateau en bois, fond noir, baguettes', 1100, 1375),
    photo('/photos/bao.webp', 'Bao garni sur un plateau en bois', 1100, 1375),
    photo('/photos/mochis.webp', 'Mochis colorés sur un plateau en bois, fond rose', 1100, 1375),
    photo('/photos/ramune.webp', 'Bouteille de Ramune devant un néon rose', 867, 1300),
    photo('/photos/neon.webp', 'Néon « Enjoy your meal ! » devant un mur végétal', 846, 1300),
    photo('/photos/livreur.webp', 'Livreur à vélo avec un sac rose, dans la rue', 1100, 1258),
  ],
  valeurs: ['Rolls créatifs', 'Carte de 286 articles', 'Sur place, à emporter, livré'],
  manifeste: { avant: 'Croquez la vie à plein ', italique: 'sushi', apres: ' !' },
  activites: [
    { id: 'rolls', nom: 'Rolls', motItalique: 'plein sushi', couleur: 'rose', accroche: 'Croquez à', reelle: true },
    { id: 'plateaux', nom: 'Plateaux', motItalique: 'à partager', couleur: 'vert', accroche: 'Les plateaux,', reelle: true },
    { id: 'livraison', nom: 'Livraison', motItalique: 'chez vous', couleur: 'bleu', accroche: 'Les sushis arrivent', reelle: true },
  ],
  stickers: [
    { texte: 'Rolls créatifs', placeholder: false },
    { texte: 'Carte en ligne de l\'enseigne', placeholder: false },
    { texte: 'Livraison 15 km', placeholder: false },
  ],
  chiffres: [
    { valeur: String(nbArticles), legende: 'articles à la carte', source: 'carte de l\'enseigne' },
    { valeur: String(nbCategories), legende: 'catégories, des rolls aux desserts', source: 'carte de l\'enseigne' },
    { valeur: '8', legende: 'restaurants Sushi World affichés', source: 'site sushiworld.be' },
    { valeur: '2007', legende: "année de fondation de l'enseigne", source: 'site sushiworld.be' },
  ],
  specialites: ['Sushi rolls', 'Amazing rolls', 'Push-Pop', 'Poké, chirashi, tataki et sashimi', 'Burgers de sushi', 'Yakitori'],
  quartier: { phrase: 'Rue de la Monnaie 12, 5000 Namur.', placeholder: false },
};

export const activiteDe = (id: string): Activite => {
  const a = site.activites.find((x) => x.id === id);
  if (!a) throw new Error(`Activité inconnue : ${id}`);
  return a;
};
export const categorieDe = (nom: string): Categorie => {
  const c = site.carte.find((x) => x.categorie === nom);
  if (!c) throw new Error(`Catégorie inconnue : ${nom}`);
  return c;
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
