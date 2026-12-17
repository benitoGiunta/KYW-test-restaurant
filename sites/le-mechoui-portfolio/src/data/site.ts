// Tout le contenu du site vit ici. Source : data/restaurants/le-mechoui/donnees.json et dossier.md (17/12/2026).
// Les trous des données réelles sont comblés par des données fictives marquées `placeholder: true` :
// un gabarit les affiche, la revue les signale, le client les remplace.

export type Jour = 'lundi' | 'mardi' | 'mercredi' | 'jeudi' | 'vendredi' | 'samedi' | 'dimanche';

export interface Creneau { ouverture: string; fermeture: string } // 'HH:MM'
export interface Horaire { jour: Jour; creneaux: Creneau[]; note?: string } // creneaux vide = fermé
export interface Plat { nom: string; description: string; prix: string | null; placeholder: boolean }
export interface Categorie { categorie: string; plats: Plat[] }
export interface CategorieN extends Categorie { note?: string }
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
  carte: CategorieN[];
  menus: Menu[];
  histoire: string[]; // un paragraphe par entrée
  equipe: Membre[];
  avis: Avis[];
  photos: Photo[];
  valeurs: string[];
}

import carteJson from './carte.json';

const ordre = ['Entrées', 'Couscous', 'Tajines', 'Grillades', 'Suppléments', 'Desserts', 'Boissons'];
const carte = (carteJson as CategorieN[]).slice().sort((a, b) => ordre.indexOf(a.categorie) - ordre.indexOf(b.categorie));

const aConfirmer = 'horaires : appelez le restaurant';

export const site: Restaurant = {
  slug: 'le-mechoui',
  nom: 'Le Méchoui',
  baseline: 'Cuisine marocaine 100 % halal à Namur : couscous, tajines et grillades.',
  description:
    'Le Méchoui à Namur : cuisine marocaine 100 % halal, couscous, tajines et grillades, avenue des Combattants. Commande et livraison en ligne.',
  url: 'https://www.le-mechoui.be',
  typeCuisine: 'Cuisine marocaine, halal, grillades',
  adresse: { rue: 'Avenue des Combattants', numero: '17-18', cp: '5000', commune: 'Namur', pays: 'BE' },
  geo: { lat: 50.4684191, lon: 4.8557664 },
  telephone: '+32 494 48 83 89',
  email: { valeur: '', placeholder: true }, // inconnu au dossier : jamais affiché
  reservation: { outil: 'Takeaway.com', url: 'https://www.le-mechoui.be' }, // pas de réservation de table : commande en ligne seulement
  // Horaires inconnus (le site de commande affiche « Fermé » 7 jours sur 7, Yelp suggère midi et soir sauf mardi, à confirmer).
  horaires: (['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'] as Jour[]).map((jour) => ({ jour, creneaux: [], note: aConfirmer })),
  reseaux: [],
  carte,
  menus: [],
  histoire: [], // inconnue au dossier : la page « La maison » ne raconte que des faits prouvés
  equipe: [],
  avis: [
    { texte: 'Très bon et généreusement servi. Viande d’agneau délicieuse, cuisson parfaite, belle portion. Idem pour les légumes. Je recommande vivement !', auteur: 'ROUYR', source: 'Takeaway.com', date: '2026-01-16', placeholder: false },
    { texte: 'Un délice, très bonnes brochettes, et merci pour l’entrecôte, bravo chef. Je recommande ce restaurant, que des très bonnes choses.', auteur: 'Vanmarsenille', source: 'Takeaway.com', date: '2026-03-23', placeholder: false },
    { texte: 'Livraison respectée, livreur respectueux, et la nourriture délicieuse. Merci.', auteur: 'NEISEN', source: 'Takeaway.com', date: '2026-02-07', placeholder: false },
    { texte: 'Excellent comme d’habitude.', auteur: 'Geneviève', source: 'Takeaway.com', date: '2026-02-14', placeholder: false },
  ],
  photos: [],
  valeurs: ['Cuisine marocaine', '100 % halal', 'Couscous, tajines et grillades', 'Vente à emporter et livraison via Takeaway.com'],
};

/** Adresse sur une ligne. */
export const adresseLigne = (r: Restaurant = site) => `${r.adresse.rue} ${r.adresse.numero}, ${r.adresse.cp} ${r.adresse.commune}`;

/** Horaires lisibles : '12:00 à 14:00, 19:00 à 21:00' ou la note. */
export const horaireTexte = (h: Horaire) =>
  h.creneaux.length ? h.creneaux.map((c) => `${c.ouverture} à ${c.fermeture}`).join(', ') : h.note || 'appelez le restaurant';

/** Téléphone pour href="tel:" (sans espaces). */
export const telHref = (r: Restaurant = site) => `tel:${r.telephone.replace(/\s+/g, '')}`;

/** Fixe relevé sur resto.be et Yelp (à confirmer) : affiché comme numéro secondaire. */
export const telFixe = { affiche: '081 73 96 06', href: 'tel:+3281739606' };

/** Notes publiques du dossier (17/12/2026). Google : inconnu. */
export const notes = {
  takeaway: { note: 5, nombre: 752, source: 'Takeaway.com, avis de clients ayant commandé' },
  tripadvisor: { note: 3.8, nombre: 46, source: 'Tripadvisor' },
};

// ---------------------------------------------------------------------------------------------
// Contenu propre au gabarit « Guinguette » adapté. Tout ce qui n'est pas prouvé par le dossier
// porte `placeholder: true` ou n'est pas affiché.
// ---------------------------------------------------------------------------------------------

export type ObjetId = 'tajine' | 'brochette' | 'the' | 'theiere' | 'lanterne' | 'citron';
export interface Objet { id: ObjetId; label: string; x: number; y: number; r: number; taille: number; mobile: boolean; mx?: number }
export interface Tirage { id: ObjetId; plat: string; prix: string; x: number; y: number; r: number; teinte: 'corail' | 'canard' | 'paille' | 'blanc' }
export interface Picto { categorie: string; picto: ObjetId }

export const guinguette = {
  heroTitre: ['Couscous, tajines', 'et grillades'],
  slogan: { texte: 'cuisine marocaine, 100 % halal', placeholder: false },
  objets: [
    { id: 'theiere', label: 'Théière dessinée au trait', x: 1, y: 2, r: -10, taille: 140, mobile: true, mx: 4 },
    { id: 'the', label: 'Verre à thé dessiné au trait', x: 84, y: 8, r: 10, taille: 110, mobile: false },
    { id: 'tajine', label: 'Tajine dessiné au trait', x: 10, y: 66, r: 6, taille: 140, mobile: true, mx: 40 },
    { id: 'brochette', label: 'Brochette dessinée au trait', x: 20, y: 80, r: -10, taille: 130, mobile: false },
    { id: 'lanterne', label: 'Lanterne dessinée au trait', x: 80, y: 58, r: 8, taille: 140, mobile: true, mx: 74 },
    { id: 'citron', label: 'Citron confit dessiné au trait', x: 68, y: 84, r: -6, taille: 90, mobile: false },
  ] as Objet[],
  /** La table : 12 cartes de plats (noms et prix de la carte réelle), sans photo : le restaurant n'en a pas fourni. */
  tirages: [
    { id: 'tajine', plat: 'Agneau aux pruneaux et amandes', prix: '18 €', x: 4, y: 3, r: -7, teinte: 'blanc' },
    { id: 'brochette', plat: 'Couscous trio de brochettes', prix: '20 €', x: 22, y: 5, r: 5, teinte: 'corail' },
    { id: 'theiere', plat: 'Couscous royal', prix: '21 €', x: 41, y: 2, r: -3, teinte: 'paille' },
    { id: 'citron', plat: 'Poulet au citron confit', prix: '16 €', x: 60, y: 5, r: 8, teinte: 'blanc' },
    { id: 'lanterne', plat: 'Mixed grill', prix: '25 €', x: 79, y: 3, r: -5, teinte: 'corail' },
    { id: 'the', plat: 'Doigts de la mariée', prix: '7 €', x: 3, y: 66, r: 6, teinte: 'paille' },
    { id: 'tajine', plat: 'Tajine kèfta', prix: '16 €', x: 21, y: 69, r: -9, teinte: 'canard' },
    { id: 'brochette', plat: 'Entrecôte de bœuf', prix: '21 €', x: 40, y: 66, r: 4, teinte: 'blanc' },
    { id: 'theiere', plat: 'Baklawa', prix: '4 €', x: 59, y: 69, r: -6, teinte: 'paille' },
    { id: 'citron', plat: 'Chakchouka merguez', prix: '8 €', x: 78, y: 66, r: 7, teinte: 'corail' },
    { id: 'lanterne', plat: 'Dattes farcies', prix: '5 €', x: 2, y: 35, r: 3, teinte: 'blanc' },
    { id: 'the', plat: 'Couscous méchoui de gigot', prix: '16 €', x: 82, y: 35, r: -4, teinte: 'canard' },
  ] as Tirage[],
  pictos: [
    { categorie: 'Entrées', picto: 'citron' },
    { categorie: 'Couscous', picto: 'theiere' },
    { categorie: 'Tajines', picto: 'tajine' },
    { categorie: 'Grillades', picto: 'brochette' },
    { categorie: 'Suppléments', picto: 'lanterne' },
    { categorie: 'Desserts', picto: 'the' },
    { categorie: 'Boissons', picto: 'the' },
  ] as Picto[],
  /** Faits du dossier mis en chiffres (comptés dans la carte, jamais saisis à la main). */
  chiffres: {
    couscous: carte.find((c) => c.categorie === 'Couscous')?.plats.length ?? 0,
    tajines: carte.find((c) => c.categorie === 'Tajines')?.plats.length ?? 0,
    plats: carte.reduce((n, c) => n + c.plats.length, 0),
  },
  manifeste: {
    titre: ['Généreux, halal', 'et bien grillé'],
    motItalique: 'grillé',
    texte: 'Des couscous aux tajines, des brochettes au mixed grill : la cuisine marocaine du Méchoui est 100 % halal, avec une carte complète et des portions que les clients disent généreuses.',
  },
  finale: 'Bon appétit !',
};

/** Vrai si l'heure donnée (HH:MM) est dans un créneau. */
export const estOuvert = (h: Horaire, hhmm: string) => h.creneaux.some((c) => c.ouverture <= hhmm && hhmm < c.fermeture);
