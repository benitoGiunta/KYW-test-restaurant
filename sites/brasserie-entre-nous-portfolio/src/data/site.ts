// Tout le contenu du site vit ici. Source : data/restaurants/<slug>/donnees.json et photos/index.json.
// Les trous des données réelles sont comblés par des données fictives marquées `placeholder: true` :
// un gabarit les affiche, la revue les signale, le client les remplace.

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
  description: string; // meta description par défaut (50 à 160 caractères)
  url: string; // site actuel du client
  typeCuisine: string; // schema.org servesCuisine
  adresse: { rue: string; numero: string; cp: string; commune: string; pays: string };
  geo: { lat: number; lon: number };
  telephone: string; // format international
  email: { valeur: string; placeholder: boolean };
  reservation: { outil: string; url: string };
  horaires: Horaire[];
  reseaux: Reseau[];
  carte: Categorie[];
  menus: Menu[];
  histoire: string[]; // un paragraphe par entrée
  equipe: Membre[];
  avis: Avis[];
  photos: Photo[];
  valeurs: string[];
}

import { carteReelle } from './carte';

const ph = (src: string, alt: string, largeur: number, hauteur: number): Photo => ({ src, alt, largeur, hauteur, placeholder: true });

export const site: Restaurant = {
  slug: 'brasserie-entre-nous',
  nom: 'Brasserie Entre Nous',
  baseline: 'Brasserie belge au centre de Namur : tartares, viandes du boucher, scampis et pâtes.',
  description:
    'Brasserie Entre Nous à Namur, Rue des Carmes : tartares, coin du boucher, scampis, salades et pâtes, terrasse, plats à emporter. Ouvert du lundi au samedi.',
  url: 'https://brasserieentrenous.metro.rest',
  typeCuisine: 'Brasserie belge traditionnelle',
  adresse: { rue: 'Rue des Carmes', numero: '83', cp: '5000', commune: 'Namur', pays: 'BE' },
  geo: { lat: 50.4676719, lon: 4.8633518 }, // Rankeat, à confirmer
  telephone: '+32 81 22 16 31',
  email: { valeur: 'brasserie.entrenous@outlook.fr', placeholder: false },
  reservation: { outil: 'téléphone', url: 'tel:+3281221631' },
  horaires: [
    { jour: 'lundi', creneaux: [{ ouverture: '09:00', fermeture: '15:30' }] },
    { jour: 'mardi', creneaux: [{ ouverture: '09:00', fermeture: '15:30' }] },
    { jour: 'mercredi', creneaux: [{ ouverture: '09:00', fermeture: '15:30' }] },
    { jour: 'jeudi', creneaux: [{ ouverture: '09:00', fermeture: '16:30' }] },
    { jour: 'vendredi', creneaux: [{ ouverture: '09:00', fermeture: '21:00' }] },
    { jour: 'samedi', creneaux: [{ ouverture: '09:00', fermeture: '21:00' }] },
    { jour: 'dimanche', creneaux: [], note: 'fermé' },
  ],
  reseaux: [
    { nom: 'Facebook', url: 'https://www.facebook.com/Brasserie-Entre-nous-1411828805747762/' },
    { nom: 'Instagram', url: 'https://www.instagram.com/brasserie_entre_nous/' },
  ],
  carte: carteReelle,
  menus: [],
  histoire: [
    'La Brasserie Entre Nous est une brasserie de Namur, Rue des Carmes, ouverte du lundi au samedi. Une carte de brasserie belge, lisible et généreuse : entrées à partager, salades, plats de brasserie, pâtes et poissons.',
    'Au coin du boucher, le pavé de bœuf belge, l’entrecôte irlandaise, le filet pur Forêt-Noire et les brochettes. Les viandes sont accompagnées de frites, croquettes, pommes au four, pâtes ou gratin dauphinois, avec des sauces maison à 3 €.',
    'Les tartares se déclinent à l’italienne, Tartufatta, aux trois saveurs, à la française, ou à préparer soi-même. Les scampis se servent à l’ail ou façon thaï, en entrée comme en plat.',
  ],
  equipe: [],
  avis: [],
  photos: [
    ph('/photos/viande-grillee.webp', 'Pièce de viande grillée, poivre et romarin (photo d’illustration du site actuel)', 1800, 1200),
    ph('/photos/viande-detail.webp', 'Détail d’une viande grillée, poivre et romarin (photo d’illustration)', 1000, 800),
    ph('/photos/legumes-planche.webp', 'Légumes frais et épices sur une planche de cuisine (photo libre)', 1600, 1067),
    ph('/photos/salade-bol.webp', 'Salade colorée dans un bol, vue de dessus (photo libre)', 1600, 1067),
    ph('/photos/salle-table-bois.webp', 'Longue table en bois dans une salle claire (photo libre)', 1600, 1067),
    ph('/photos/terrasse-cafe.webp', 'Tables et chaises de café parmi les plantes (photo libre)', 1600, 1067),
    ph('/photos/terrasse-rue.webp', 'Façade en briques et terrasses de restaurant dans une rue (photo libre)', 1600, 1067),
    ph('/photos/rue-guirlandes.webp', 'Ruelle éclairée de guirlandes le soir (photo libre)', 1600, 1067),
    ph('/photos/cafe-latte.webp', 'Café et petits papiers sur une table en bois (photo libre)', 1600, 1067),
    ph('/photos/dessert-fraises.webp', 'Bol de yaourt, fraises et céréales (photo libre)', 1600, 1067),
    ph('/photos/biscuits.webp', 'Biscuits, citrons verts et fleurs sur fond sombre (photo libre)', 1600, 1067),
    ph('/photos/framboises.webp', 'Tasse de framboises sur sa soucoupe (photo libre)', 1600, 1067),
  ],
  valeurs: [],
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
/** « 09:00 » devient « 9 h », « 15:30 » devient « 15 h 30 » (espaces insécables). */
export const heureFr = (t: string) => { const [hh, mm] = t.split(':'); return mm === '00' ? `${Number(hh)}\u00a0h` : `${Number(hh)}\u00a0h\u00a0${mm}`; };
export const horaireTexte = (h: Horaire) =>
  h.creneaux.length ? h.creneaux.map((c) => `${heureFr(c.ouverture)} à ${heureFr(c.fermeture)}`).join(', ') : h.note || 'fermé';

/** Téléphone pour href="tel:" (sans espaces). */
export const telHref = (r: Restaurant = site) => `tel:${r.telephone.replace(/\s+/g, '')}`;

// ---------------------------------------------------------------------------------------------
// Contenu propre au gabarit « Guinguette ». Tout ce qui n'est pas prouvé par dossier.md porte `placeholder: true`.
// ---------------------------------------------------------------------------------------------

export type ObjetId = 'frites' | 'fourchette' | 'verre' | 'parasol' | 'bouteille' | 'citron' | 'chope';
export interface Objet { id: ObjetId; label: string; x: number; y: number; r: number; taille: number; mobile: boolean; mx?: number }
export interface Tirage { src: string; alt: string; x: number; y: number; r: number; legende: string; placeholder: boolean }
export interface AvisExemple { texte: string; note: number; r: number; placeholder: true }
export interface Picto { categorie: string; picto: ObjetId }

export const guinguette = {
  /** Titre et slogan du hero. Le slogan est une proposition de copy (fictif, marqué). */
  heroTitre: ['À table,', 'entre nous'],
  slogan: { texte: 'la brasserie du centre de Namur, sans chichi', placeholder: true },
  /** Objets au trait du hero : position en % de la section, rotation en degrés. `mobile` = reste visible en 390 px. */
  objets: [
    { id: 'parasol', label: 'Parasol dessiné au trait', x: 6, y: 10, r: -12, taille: 150, mobile: true, mx: 4 },
    { id: 'verre', label: 'Verre à pied dessiné au trait', x: 84, y: 8, r: 10, taille: 110, mobile: false },
    { id: 'frites', label: 'Cornet de frites dessiné au trait', x: 10, y: 66, r: 8, taille: 130, mobile: true, mx: 40 },
    { id: 'fourchette', label: 'Fourchette dessinée au trait', x: 30, y: 78, r: -40, taille: 120, mobile: false },
    { id: 'bouteille', label: 'Bouteille dessinée au trait', x: 80, y: 60, r: 14, taille: 140, mobile: true, mx: 74 },
    { id: 'chope', label: 'Chope de bière dessinée au trait', x: 62, y: 80, r: -6, taille: 110, mobile: false },
  ] as Objet[],
  /** La table : 12 tirages à cadre blanc. Photos libres ou d'illustration : toutes `placeholder`, légendes neutres. */
  tirages: [
    { src: '/photos/viande-grillee.webp', alt: 'Pièce de viande grillée, poivre et romarin', x: 1, y: 3, r: -7, legende: 'Le grillé', placeholder: true },
    { src: '/photos/terrasse-cafe.webp', alt: 'Tables et chaises de café parmi les plantes', x: 17.5, y: 1, r: 5, legende: 'En terrasse', placeholder: true },
    { src: '/photos/legumes-planche.webp', alt: 'Légumes frais et épices sur une planche', x: 34, y: 4, r: -3, legende: 'Le marché', placeholder: true },
    { src: '/photos/rue-guirlandes.webp', alt: 'Ruelle éclairée de guirlandes le soir', x: 50.5, y: 2, r: 8, legende: 'Le soir', placeholder: true },
    { src: '/photos/salle-table-bois.webp', alt: 'Longue table en bois dans une salle claire', x: 67, y: 4, r: -5, legende: 'La grande table', placeholder: true },
    { src: '/photos/cafe-latte.webp', alt: 'Café et petits papiers sur une table en bois', x: 83, y: 1, r: 6, legende: 'Le café', placeholder: true },
    { src: '/photos/dessert-fraises.webp', alt: 'Bol de yaourt, fraises et céréales', x: 1, y: 66, r: -9, legende: 'Le dessert', placeholder: true },
    { src: '/photos/viande-detail.webp', alt: 'Détail d’une viande grillée au poivre', x: 17.5, y: 68, r: 4, legende: 'Au poivre', placeholder: true },
    { src: '/photos/salade-bol.webp', alt: 'Salade colorée dans un bol, vue de dessus', x: 34, y: 65, r: -6, legende: 'La salade', placeholder: true },
    { src: '/photos/terrasse-rue.webp', alt: 'Façade en briques et terrasses de restaurant dans une rue', x: 50.5, y: 67, r: 7, legende: 'Dans la rue', placeholder: true },
    { src: '/photos/biscuits.webp', alt: 'Biscuits, citrons verts et fleurs sur fond sombre', x: 67, y: 65, r: 3, legende: 'Une douceur', placeholder: true },
    { src: '/photos/framboises.webp', alt: 'Tasse de framboises sur sa soucoupe', x: 83, y: 68, r: -4, legende: 'Framboises', placeholder: true },
  ] as Tirage[],
  /** Pictogramme au trait par catégorie de carte. */
  pictos: [
    { categorie: 'Les entrées', picto: 'citron' },
    { categorie: 'Les salades', picto: 'citron' },
    { categorie: 'Les plats brasserie', picto: 'frites' },
    { categorie: 'Le coin du boucher', picto: 'fourchette' },
    { categorie: 'Les poissons', picto: 'verre' },
    { categorie: 'Les pâtes', picto: 'fourchette' },
  ] as Picto[],
  /** Avis : le dossier ne cite aucun avis. Seule la note Google (Rankeat) est un fait ; les cartes sont des exemples. */
  noteGoogle: { note: '4,4', nombre: 301, source: 'Google, d’après Rankeat' },
  avisExemples: [
    { texte: 'Une terrasse agréable, un service attentif et des plats bien préparés.', note: 5, r: -4, placeholder: true },
    { texte: 'Un tartare à notre goût et des frites croustillantes. On reviendra entre amis.', note: 5, r: 3, placeholder: true },
    { texte: 'Le pavé de bœuf était parfaitement saisi, les sauces maison font la différence.', note: 5, r: -2, placeholder: true },
  ] as AvisExemple[],
  /** Services du site actuel (réels). */
  services: ['Terrasse', 'Climatisation', 'Coin fumeurs', 'À emporter', 'Événements privés', 'Animaux autorisés'],
  paiements: ['Espèces', 'Sans contact', 'MasterCard', 'VISA', 'Carte de débit', 'Maestro', 'Ticket Restaurant'],
  accompagnements: 'frites, croquettes, pommes au four, pâtes ou gratin dauphinois',
  /** Terrasse : réelle (site actuel), places et jours inconnus. */
  terrasse: { connue: true, placeholder: false },
  emporter: { connu: true, placeholder: false },
  /** Manifeste : phrases tirées du dossier (matière à site). */
  manifeste: {
    titre: ['Généreux, belge', 'et entre nous'],
    motItalique: 'entre nous',
    texte: 'Une carte de brasserie belge : tartares, viandes du boucher, scampis, salades et pâtes maison, avec des sauces maison. On vient pour le plat, on reste pour la terrasse.',
  },
  finale: 'À table !',
};

/** Vrai si l'heure donnée (HH:MM) est dans un créneau. */
export const estOuvert = (h: Horaire, hhmm: string) => h.creneaux.some((c) => c.ouverture <= hhmm && hhmm < c.fermeture);
