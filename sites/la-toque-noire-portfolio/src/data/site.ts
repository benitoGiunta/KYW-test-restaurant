// Tout le contenu du site vit ici. Source : data/restaurants/la-toque-noire/dossier.md, donnees.json (carte : carte.json,
// généré depuis donnees.json). Règle « une donnée, un drapeau » : tout champ non prouvé par le dossier est `null`
// (le composant ne rend rien) ou porte son propre `placeholder: true`. Photos : aucune photo du restaurant n'est
// récupérable, les 8 images sont des photos libres d'illustration (Unsplash), toutes `placeholder: true`.
// Rien de daté, rien de promis : aucune date en dur ; le compte à rebours se calcule depuis `horaires`.
import carteJson from './carte.json';

export type Jour = 'lundi' | 'mardi' | 'mercredi' | 'jeudi' | 'vendredi' | 'samedi' | 'dimanche';

export interface Creneau { ouverture: string; fermeture: string } // 'HH:MM'
export interface Horaire { jour: Jour; creneaux: Creneau[]; note?: string } // creneaux vide = fermé
export interface Plat { nom: string; description: string; prix: string | null; placeholder: boolean }
export interface Categorie { categorie: string; plats: Plat[] }
export interface Avis { texte: string; auteur: string; source: string; placeholder: boolean }
export interface Photo { src: string; alt: string; largeur: number; hauteur: number; placeholder: boolean; credit: { auteur: string; url: string } }
export interface Reseau { nom: string; url: string }
export interface MotLien { mot: string; href: string }
/** Phrase du manifeste : texte avec deux mots-liens soulignés (ordre : avant, lien1, milieu, lien2, apres). */
export interface Manifeste { avant: string; lien1: MotLien; milieu: string; lien2: MotLien; apres: string }
export interface GroupePates { categorie: string; noms: string[] }

export interface Restaurant {
  slug: string;
  nom: string;
  /** Nom en deux lignes pour les titres géants (le second sert de titre à la levée). */
  nomLignes: [string, string];
  baseline: string;
  description: string; // meta description par défaut (50 à 160 caractères)
  url: string; // site actuel du client
  typeCuisine: string; // schema.org servesCuisine
  adresse: { rue: string; numero: string; cp: string; commune: string; pays: string };
  geo: { lat: number; lon: number } | null;
  telephone: string; // format international
  email: { valeur: string; placeholder: boolean } | null;
  /** Réservation : le dossier atteste « par téléphone » ; commande en ligne par Takeaway.com (site actuel). */
  reservation: { outil: string };
  commande: { outil: string; url: string };
  horaires: Horaire[];
  /** Les horaires du midi viennent d'annuaires et le site Takeaway n'annonce que le soir : à confirmer. */
  horairesAConfirmer: boolean;
  reseaux: Reseau[];
  carte: Categorie[];
  histoire: string[];
  avis: Avis[];
  /** Note publique citée (annuaire), jamais recalculée. */
  reputation: { source: string; note: string; nombre: number }[];
  photos: Photo[];
  valeurs: string[];
  manifeste: Manifeste;
  /** Levée : photo qui grossit et noms qui défilent (les rubriques réelles de la carte). */
  levee: { photo: string; marquee: string[] };
  /** Catalogue des pâtes : groupes de noms de la carte réelle « Nos pâtes » (le prix et la description viennent de la carte). */
  pates: { titre: string; intro: string; groupes: GroupePates[] };
  /** Plats mis en avant à l'accueil (noms exacts de la carte). */
  vedettes: string[];
  vins: string[];
  mur: string[]; // photos du mur (chemins de `photos`)
}

const unsplash = (id: string, auteur: string, key: string) => ({ auteur, url: `https://unsplash.com/photos/${key}` });
const photo = (src: string, alt: string, largeur: number, hauteur: number, c: { auteur: string; url: string }): Photo => ({ src, alt, largeur, hauteur, placeholder: true, credit: c });

const carte: Categorie[] = (carteJson as { categorie: string; plats: { nom: string; description: string; prix: string }[] }[]).map((c) => ({
  categorie: c.categorie,
  plats: c.plats.map((p) => ({ nom: p.nom, description: p.description, prix: p.prix, placeholder: false })),
}));

export const site: Restaurant = {
  slug: 'la-toque-noire',
  nom: 'La Toque Noire Ristorante',
  nomLignes: ['La Toque', 'Noire'],
  baseline: 'Cuisine italienne à Namur : pâtes fraîches, truffe, tagliata et vins d’Italie, des plats créés à la minute.',
  description:
    'La Toque Noire Ristorante, cuisine italienne à Namur (Temploux) : pâtes fraîches, truffe, tagliata, gambas et vins d’Italie. Carte complète et commande en ligne.',
  url: 'https://www.latoquenoireristorantenamur.be',
  typeCuisine: 'Cuisine italienne',
  adresse: { rue: 'Chaussée de Nivelles', numero: '338', cp: '5020', commune: 'Namur (Temploux)', pays: 'BE' },
  geo: null,
  telephone: '+32 81 30 87 05',
  email: null,
  reservation: { outil: 'téléphone' },
  commande: { outil: 'Takeaway.com', url: 'https://www.latoquenoireristorantenamur.be' },
  horaires: [
    { jour: 'lundi', creneaux: [{ ouverture: '12:00', fermeture: '14:30' }, { ouverture: '18:30', fermeture: '22:00' }] },
    { jour: 'mardi', creneaux: [{ ouverture: '12:00', fermeture: '14:30' }, { ouverture: '18:30', fermeture: '22:00' }] },
    { jour: 'mercredi', creneaux: [{ ouverture: '12:00', fermeture: '14:30' }, { ouverture: '18:30', fermeture: '22:00' }] },
    { jour: 'jeudi', creneaux: [{ ouverture: '12:00', fermeture: '14:30' }, { ouverture: '18:30', fermeture: '22:00' }] },
    { jour: 'vendredi', creneaux: [{ ouverture: '12:00', fermeture: '14:30' }, { ouverture: '18:30', fermeture: '22:00' }] },
    { jour: 'samedi', creneaux: [{ ouverture: '18:30', fermeture: '22:00' }] },
    { jour: 'dimanche', creneaux: [], note: 'fermé' },
  ],
  horairesAConfirmer: true,
  reseaux: [{ nom: 'Facebook', url: 'https://www.facebook.com/latoquenoireristorante/' }],
  carte,
  histoire: [
    'La Toque Noire Ristorante est née de l’amour pour la cuisine italienne traditionnelle et du respect des produits. La table se trouve Chaussée de Nivelles, à Temploux, dans la commune de Namur.',
    'La cuisine y est décrite comme authentique, soignée et généreuse. Les plats sont créés à la minute : pâtes fraîches, tagliata, scampis et gambas, avec la truffe comme fil rouge de la carte.',
    'La carte des bouteilles est entièrement italienne : Grillo bio de Sicile, Chianti superiore, Primitivo di Manduria, Barbera d’Alba, et du vin au verre ou en pichet.',
  ],
  avis: [
    { texte: 'Really nice restaurant we found by accident. Pasta’s were great!', auteur: 'Tuur S.', source: 'Google, via Wanderlog', placeholder: false },
    { texte: 'Un vrai restaurant sur Takeaway. Loin des fastfoods, une bonne cuisine italienne bien préparée. Je recommande, on s’est régalé.', auteur: 'Benoît', source: 'Takeaway.com', placeholder: false },
    { texte: 'Tagliata di manzo parmesan délicieux.', auteur: 'Angélique', source: 'Takeaway.com', placeholder: false },
  ],
  reputation: [
    { source: 'Google', note: '4,3', nombre: 297 },
    { source: 'Takeaway.com', note: '5', nombre: 54 },
  ],
  photos: [
    photo('/photos/hero-ombre-960.webp', 'Photo d’illustration : citrons, jonquilles et biscuits sur une table sombre', 960, 640, unsplash('835', 'Olenka Kotyk', 'eqsEZNCm4-c')),
    photo('/photos/produits-planche-960.webp', 'Photo d’illustration : légumes frais, persil et poivres sur une planche en bois', 960, 640, unsplash('292', 'Webvilla', 'hv1MrBzGGNY')),
    photo('/photos/produits-planche.webp', 'Photo d’illustration : légumes frais, persil et poivres sur une planche en bois', 1600, 1067, unsplash('292', 'Webvilla', 'hv1MrBzGGNY')),
    photo('/photos/raisins-960.webp', 'Photo d’illustration : deux mains tenant une grappe de raisins noirs', 960, 640, unsplash('674', 'Maja Petric', 'vGQ49l9I4EE')),
    photo('/photos/raisins.webp', 'Photo d’illustration : deux mains tenant une grappe de raisins noirs', 1600, 1067, unsplash('674', 'Maja Petric', 'vGQ49l9I4EE')),
    photo('/photos/raisins-carre.webp', 'Photo d’illustration : une grappe de raisins noirs', 520, 520, unsplash('674', 'Maja Petric', 'vGQ49l9I4EE')),
    photo('/photos/cafe-rouge.webp', 'Photo d’illustration : une tasse de café vue de dessus sur fond rouge', 1600, 1067, unsplash('63', 'Justin Leibow', 'ZJsseAxEcqM')),
    photo('/photos/fraises.webp', 'Photo d’illustration : fraises mûres en barquette', 1600, 1067, unsplash('1080', 'veeterzy', 'OJJIaFZOeX4')),
    photo('/photos/framboises.webp', 'Photo d’illustration : framboises dans une tasse blanche', 1600, 1067, unsplash('429', 'Glen Carrie', 'FjjUVn_KHLU')),
    photo('/photos/bol-legumes.webp', 'Photo d’illustration : un bol de légumes colorés sur une planche en bois', 1600, 1067, unsplash('488', 'Monstruo Estudio', 'lQy6mHZ7fYk')),
    photo('/photos/grains-cafe.webp', 'Photo d’illustration : grains de café torréfiés', 1600, 1067, unsplash('766', 'Padurariu Alexandru', 'mqyMjCTWJyQ')),
  ],
  valeurs: [
    'Des plats créés à la minute',
    'Des pâtes fraîches',
    'La truffe en fil rouge',
    'Des bouteilles toutes italiennes',
    'Le tiramisu et la mousse au chocolat faits maison',
  ],
  manifeste: {
    avant: 'Une cuisine italienne authentique, soignée et généreuse. Des ',
    lien1: { mot: 'pâtes fraîches', href: '/pates/' },
    milieu: ', de la truffe, des plats créés à la minute, et une ',
    lien2: { mot: 'bouteilles toutes italiennes', href: '/carte/#vins-rouges-italiens' },
    apres: '.',
  },
  levee: {
    photo: '/photos/produits-planche.webp',
    marquee: ['Entrées', 'Pâtes fraîches', 'Viandes', 'Côté mer', 'Vins d’Italie', 'Desserts', 'Digestifs'],
  },
  pates: {
    titre: 'Pâtes fraîches',
    intro: 'Les onze pâtes de la carte, regroupées par forme. Prix et descriptions de la carte du restaurant.',
    groupes: [
      { categorie: 'Longues', noms: ['Linguine carbonara (sans crème)', 'Pappardelle scampis et nduja', 'Pappardelle aux scampis crème de courgettes et provola', 'Linguine aux gambas e burrata'] },
      { categorie: 'Courtes', noms: ['Paccheri crème de parmesan et jambon cru', 'Paccheri carbonara lucana'] },
      { categorie: 'Farcies', noms: ['Tortellini ricotta truffée et gorgonzola', 'Tortellini ricotta et aubergine', 'Tortellini nduja, burrata et crusco', 'Suggestion ravioloni crème de truffe pulpe de tomate'] },
      { categorie: 'Pour les enfants', noms: ['Pâtes enfant (jambon crème ou pulpe de tomate parmesan)'] },
    ],
  },
  vedettes: [
    'Tortellini ricotta truffée et gorgonzola',
    'Paccheri crème de parmesan et jambon cru',
    'Linguine carbonara (sans crème)',
    'Pappardelle scampis et nduja',
    'Tagliata de filet mignon au gorgonzola et truffe',
    'Gambas alla plancia',
  ],
  vins: ['Grillo bio (sicile)', 'Chianti superiore', 'Primitivo di manduria', 'Barbera d’alba'],
  mur: ['/photos/bol-legumes.webp', '/photos/cafe-rouge.webp', '/photos/grains-cafe.webp'],
};

/** Photo par chemin (erreur explicite si le chemin n'existe pas : un gabarit ne doit pas pointer dans le vide). */
export function photoDe(src: string): Photo {
  const p = site.photos.find((x) => x.src === src);
  if (!p) throw new Error(`Photo inconnue dans site.ts : ${src}`);
  return p;
}

/** Plat de la carte par nom exact (erreur explicite sinon). */
export function platDe(nom: string): Plat {
  for (const c of site.carte) { const p = c.plats.find((x) => x.nom.toLowerCase() === nom.toLowerCase()); if (p) return p; }
  throw new Error(`Plat inconnu dans la carte : ${nom}`);
}

/** Identifiant d'ancre d'une catégorie : « Nos vins rouges italiens » devient « vins-rouges-italiens ». */
export const ancre = (categorie: string) =>
  categorie.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/^(nos|notre)\s+/, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** Photos d'illustration utilisées, sans doublon d'auteur, pour la mention de crédit. */
export function credits(): { auteur: string; url: string }[] {
  const vus = new Map<string, { auteur: string; url: string }>();
  for (const p of site.photos) vus.set(p.credit.auteur, p.credit);
  return [...vus.values()];
}

/** Adresse sur une ligne. */
export const adresseLigne = (r: Restaurant = site) => `${r.adresse.rue} ${r.adresse.numero}, ${r.adresse.cp} ${r.adresse.commune}`;

/** Horaires lisibles : '12:00 à 14:30, 18:30 à 22:00' ou la note. */
export const horaireTexte = (h: Horaire) =>
  h.creneaux.length ? h.creneaux.map((c) => `${c.ouverture} à ${c.fermeture}`).join(', ') : h.note || 'fermé';

/** Téléphone pour href="tel:" (sans espaces). */
export const telHref = (r: Restaurant = site) => `tel:${r.telephone.replace(/\s+/g, '')}`;

/** Horaires compacts par service : « lun., mar. 18:30 à 22:00 », calculés (pas de texte en dur). */
export function servicesTexte(r: Restaurant = site): { libelle: string; jours: string; heures: string }[] {
  const abr: Record<Jour, string> = { lundi: 'lun.', mardi: 'mar.', mercredi: 'mer.', jeudi: 'jeu.', vendredi: 'ven.', samedi: 'sam.', dimanche: 'dim.' };
  const groupes = new Map<string, Jour[]>();
  for (const h of r.horaires) for (const c of h.creneaux) {
    const k = `${c.ouverture} à ${c.fermeture}`;
    groupes.set(k, [...(groupes.get(k) || []), h.jour]);
  }
  return [...groupes.entries()].map(([heures, jours]) => ({
    libelle: parseInt(heures) < 17 ? 'Midi' : 'Soir',
    jours: jours.length === 5 && jours[0] === 'lundi' && jours[4] === 'vendredi' ? 'lun. à ven.' : jours.length === 6 && jours[5] === 'samedi' ? 'lun. à sam.' : jours.map((j) => abr[j]).join(', '),
    heures,
  }));
}
