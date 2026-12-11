// Tout le contenu du site vit ici. Source : data/restaurants/<slug>/donnees.json et photos/index.json.
// Les trous des données réelles sont comblés par des données fictives marquées `placeholder: true` :
// un gabarit les affiche, la revue les signale, le client les remplace.

export type Jour = 'lundi' | 'mardi' | 'mercredi' | 'jeudi' | 'vendredi' | 'samedi' | 'dimanche';

export interface Creneau { ouverture: string; fermeture: string } // 'HH:MM'
export interface Horaire { jour: Jour; creneaux: Creneau[]; note?: string } // creneaux vide = fermé
export interface Plat { nom: string; description: string; prix: string | null; placeholder: boolean }
export interface Categorie { categorie: string; note?: string; plats: Plat[] }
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

import carteJson from './carte.json';

const photo = (src: string, alt: string, largeur: number, hauteur: number): Photo => ({ src, alt, largeur, hauteur, placeholder: false });
const ouvert = (jour: Jour, fermeture: string): Horaire => ({ jour, creneaux: [{ ouverture: '09:00', fermeture }] });

export const site: Restaurant = {
  slug: 'brasserie-le-bovesse',
  nom: 'Brasserie Le Bovesse',
  baseline: 'Brasserie et restaurant à Namur, grande terrasse et véranda.',
  description:
    'Brasserie Le Bovesse à Jambes, Namur : carte de brasserie belge et française, moules Jumbo en saison, mix grill, grande terrasse et véranda, ouvert dès 9 h.',
  url: 'https://www.lebovesse.be',
  typeCuisine: 'Brasserie traditionnelle belge et française',
  adresse: { rue: 'Avenue Gouverneur Bovesse', numero: '4F', cp: '5100', commune: 'Jambes (Namur)', pays: 'BE' },
  geo: { lat: 50.4601, lon: 4.8761 }, // milieu de rue (Nominatim), à confirmer
  telephone: '+32 81 30 76 65',
  email: { valeur: 'info@lebovesse.be', placeholder: false },
  reservation: { outil: 'Zenchef', url: 'https://bookings.zenchef.com/results?rid=379188&pid=1001' },
  // Horaires du site officiel (Schlouk Map : 9h-23h30 ; Cirkwi : 8h-24h : à confirmer). Fermeture à minuit = '24:00'.
  horaires: [
    ouvert('lundi', '23:00'), ouvert('mardi', '23:00'), ouvert('mercredi', '23:00'), ouvert('jeudi', '23:00'),
    ouvert('vendredi', '24:00'), ouvert('samedi', '24:00'), ouvert('dimanche', '23:00'),
  ],
  reseaux: [
    { nom: 'Facebook', url: 'https://facebook.com/share/fCbo5gZumvKbTyEx/' },
    { nom: 'Instagram', url: 'https://www.instagram.com/brasserie_le_bovesse' },
  ],
  carte: carteJson as Categorie[],
  menus: [
    {
      nom: 'Menu de Noël',
      prix: '55,00 €',
      description: "Kir ou apéritif maison ; terrine de marcassin, confiture d'oignons et toasts grillés ; brochettes de biche sauce poivre vert, légumes et gratin dauphinois ; bûche de Noël ; café ou thé offert par la maison.",
      placeholder: false,
    },
  ],
  histoire: [
    "Brasserie et restaurant au cœur du quartier administratif de Jambes, à Namur, la maison réunit une salle, une véranda couverte et une grande terrasse : cent couverts au total.",
    "Elle ouvre dès 9 h tous les jours et ferme à 23 h, à minuit le vendredi et le samedi.",
    "La carte est celle d'une brasserie traditionnelle : viandes, poissons, moules Jumbo en saison, salades, pâtes et desserts. Le mix grill spécial Bovesse se partage à deux ou à quatre.",
    "La bolognaise, les boulettes sauce tomate, le tiramisu, la mousse au chocolat et les crêpes sont faits maison. Une suggestion du mois complète la carte.",
  ],
  equipe: [], // aucune équipe connue au dossier : pas de section équipe
  avis: [], // aucun avis consultable : seuls des exemples marqués s'affichent
  photos: [
    photo('/photos/salle-comptoir.webp', "Intérieur de la salle : le comptoir et l'équipe en service, vue d'ensemble", 1600, 900),
    photo('/photos/veranda-convives.webp', 'Véranda avec un arbre en fleurs artificiel, tables occupées', 1600, 900),
    photo('/photos/veranda-service.webp', 'Véranda, service en salle', 1600, 900),
    photo('/photos/veranda-arbre.webp', 'Véranda, arbre fleuri et clients attablés', 1600, 900),
    photo('/photos/terrasse-facade.webp', 'Terrasse en plein air devant la façade vitrée', 1600, 900),
    photo('/photos/terrasse-bieres.webp', 'Terrasse, clients et bières, façade au fond', 1600, 900),
    photo('/photos/serveur-plateau.webp', 'Serveur souriant portant un plateau de bières et de jus, en terrasse', 1600, 900),
    photo('/photos/terrasse-marche.webp', 'Terrasse animée un jour de marché', 1600, 900),
    photo('/photos/terrasse-vue-large.webp', 'Terrasse et véranda vues depuis la place, parasols fermés', 1600, 900),
    photo('/photos/plat-salade-grecque.webp', 'Salade grecque : feta, olives, oignon rouge', 1600, 900),
    photo('/photos/plat-salade-penne.webp', 'Salade de penne, haricots verts et thon', 1600, 900),
    photo('/photos/plat-americain.webp', 'Américain préparé, salade, cornichons et œuf dur', 1600, 900),
    photo('/photos/plat-grillades.webp', 'Viande grillée sur légumes, sauce en saucière', 1600, 900),
    photo('/photos/plat-escalope-champignons.webp', 'Escalope panée sauce aux champignons, saucière et salade', 1600, 900),
    photo('/photos/menu-noel.webp', 'Affiche du menu de Noël à 55 €', 1000, 1434),
  ],
  valeurs: [
    'Plats préparés maison : bolognaise, boulettes, tiramisu, mousse au chocolat, crêpes',
    'Viande belge : aloyau Bleu Blanc Belge',
  ],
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
  h.creneaux.length ? h.creneaux.map((c) => `${c.ouverture} à ${c.fermeture === '24:00' ? 'minuit' : c.fermeture}`).join(', ') : h.note || 'fermé';

/** Téléphone pour href="tel:" (sans espaces). */
export const telHref = (r: Restaurant = site) => `tel:${r.telephone.replace(/\s+/g, '')}`;

// ---------------------------------------------------------------------------------------------
// Contenu propre au gabarit « Guinguette », adapté à la Brasserie Le Bovesse. Tout ce qui n'est pas prouvé par
// dossier.md porte `placeholder: true` et une marque visible là où il s'affiche.
// ---------------------------------------------------------------------------------------------

export type ObjetId = 'frites' | 'fourchette' | 'verre' | 'parasol' | 'bouteille' | 'citron';
export interface Objet { id: ObjetId; label: string; x: number; y: number; r: number; taille: number; mobile: boolean; mx?: number }
export interface Tirage { src: string; alt: string; x: number; y: number; r: number; legende: string; placeholder: boolean }
export interface AvisExemple { texte: string; note: number; r: number; placeholder: true }
export interface Picto { categorie: string; picto: ObjetId }

export const guinguette = {
  /** Titre et slogan du hero (slogan tiré des faits du dossier : terrasse, véranda, 9 h à 23 h). */
  heroTitre: ['À table,', 'à Jambes'],
  slogan: { texte: 'terrasse, véranda et carte de brasserie, dès 9 h', placeholder: false },
  /** Objets au trait du hero : position en % de la section, rotation en degrés. `mobile` = reste visible en 390 px. */
  objets: [
    { id: 'parasol', label: 'Parasol dessiné au trait', x: 6, y: 10, r: -12, taille: 150, mobile: true, mx: 4 },
    { id: 'verre', label: 'Verre à pied dessiné au trait', x: 84, y: 8, r: 10, taille: 110, mobile: false },
    { id: 'frites', label: 'Cornet de frites dessiné au trait', x: 10, y: 66, r: 8, taille: 130, mobile: true, mx: 40 },
    { id: 'fourchette', label: 'Fourchette dessinée au trait', x: 30, y: 78, r: -40, taille: 120, mobile: false },
    { id: 'bouteille', label: 'Bouteille dessinée au trait', x: 80, y: 60, r: 14, taille: 140, mobile: true, mx: 74 },
    { id: 'citron', label: 'Citron coupé dessiné au trait', x: 62, y: 82, r: -6, taille: 90, mobile: false },
  ] as Objet[],
  /** La table : 12 tirages à cadre blanc (photos réelles du restaurant, légendes factuelles), positions en % et rotation. */
  tirages: [
    { src: '/photos/terrasse-facade.webp', alt: 'Terrasse en plein air devant la façade vitrée', x: 4, y: 6, r: -7, legende: 'La terrasse', placeholder: false },
    { src: '/photos/plat-escalope-champignons.webp', alt: 'Escalope panée sauce aux champignons, saucière et salade', x: 22, y: 2, r: 5, legende: 'Escalope maison', placeholder: false },
    { src: '/photos/veranda-convives.webp', alt: 'Véranda avec un arbre en fleurs artificiel, tables occupées', x: 42, y: 4, r: -3, legende: 'La véranda', placeholder: false },
    { src: '/photos/serveur-plateau.webp', alt: 'Serveur souriant portant un plateau de bières et de jus, en terrasse', x: 62, y: 3, r: 8, legende: 'Au service', placeholder: false },
    { src: '/photos/plat-americain.webp', alt: 'Américain préparé, salade, cornichons et œuf dur', x: 80, y: 8, r: -5, legende: 'Américain préparé', placeholder: false },
    { src: '/photos/terrasse-bieres.webp', alt: 'Terrasse, clients et bières, façade au fond', x: 2, y: 44, r: 6, legende: 'Bières en terrasse', placeholder: false },
    { src: '/photos/plat-grillades.webp', alt: 'Viande grillée sur légumes, sauce en saucière', x: 20, y: 52, r: -9, legende: 'Grillades', placeholder: false },
    { src: '/photos/salle-comptoir.webp', alt: "Intérieur de la salle : le comptoir et l'équipe en service", x: 40, y: 48, r: 4, legende: 'La salle et le comptoir', placeholder: false },
    { src: '/photos/plat-salade-grecque.webp', alt: 'Salade grecque : feta, olives, oignon rouge', x: 58, y: 54, r: -6, legende: 'Salade grecque', placeholder: false },
    { src: '/photos/terrasse-marche.webp', alt: 'Terrasse animée un jour de marché', x: 78, y: 50, r: 7, legende: 'Un jour de marché', placeholder: false },
    { src: '/photos/veranda-arbre.webp', alt: 'Véranda, arbre fleuri et clients attablés', x: 12, y: 26, r: 3, legende: "L'arbre de la véranda", placeholder: false },
    { src: '/photos/plat-salade-penne.webp', alt: 'Salade de penne, haricots verts et thon', x: 68, y: 28, r: -4, legende: 'Salade de penne', placeholder: false },
  ] as Tirage[],
  /** Pictogramme au trait par catégorie de carte (correspondance par début de nom). */
  pictos: [
    { categorie: 'Suggestion', picto: 'citron' },
    { categorie: 'Nos préférées', picto: 'frites' },
    { categorie: 'Entrées', picto: 'fourchette' },
    { categorie: 'Viandes', picto: 'frites' },
    { categorie: 'Sauces', picto: 'citron' },
    { categorie: 'Petite restauration', picto: 'fourchette' },
    { categorie: 'Salades', picto: 'citron' },
    { categorie: 'Junior', picto: 'parasol' },
    { categorie: 'Poissons', picto: 'citron' },
    { categorie: 'Moules', picto: 'bouteille' },
    { categorie: 'Desserts', picto: 'parasol' },
    { categorie: 'Boissons', picto: 'verre' },
  ] as Picto[],
  /** Catégories montrées sur l'accueil (la carte complète est sur /carte/). */
  accueilCategories: ['Suggestion du mois', 'Nos préférées', 'Moules Jumbo, en saison', 'Desserts'],
  /** Avis d'exemple : sans nom ni source, étiquetés « Exemple d'avis » à l'écran (aucun avis réel consultable). */
  avisExemples: [
    { texte: 'Une grande terrasse, des plats généreux et un service souriant : on y revient.', note: 5, r: -4, placeholder: true },
    { texte: 'Les moules Jumbo étaient copieuses, et les enfants ont adoré le menu junior.', note: 5, r: 3, placeholder: true },
    { texte: "On s'est installés en véranda quand la pluie est arrivée : toujours de la place, toujours de la bonne humeur.", note: 5, r: -2, placeholder: true },
    { texte: 'Une vraie brasserie de quartier, une carte longue et des desserts maison.', note: 5, r: 5, placeholder: true },
  ] as AvisExemple[],
  /** Capacité : 100 couverts au total (site actuel). Groupes : au-delà de 18 personnes, téléphone ou e-mail (site actuel). */
  couverts: 100,
  groupeMax: 18,
  /** Terrasse et véranda : connues (site actuel). */
  terrasse: {
    connue: true,
    placeholder: false,
    texte: "Une grande terrasse et une véranda couverte prolongent la salle : cent couverts au total, de quoi s'installer à plusieurs, dehors ou à l'abri.",
    points: ['Grande terrasse', 'Véranda couverte', '100 couverts au total', 'Ouvert dès 9 h'],
  },
  /** Vente à emporter : mentionnée sur le site actuel, modalités inconnues. */
  emporter: { connu: false, placeholder: true },
  /** Manifeste : phrases tirées des valeurs réelles du dossier. */
  manifeste: {
    titre: ['Une carte', 'généreuse et maison'],
    motItalique: 'maison',
    texte: 'Viande belge, bolognaise, boulettes, tiramisu, mousse au chocolat et crêpes faits maison, moules Jumbo en saison et une suggestion de gibier à la carte du mois.',
  },
  finale: 'À table !',
};

/** Vrai si l'heure donnée (HH:MM) est dans un créneau. */
export const estOuvert = (h: Horaire, hhmm: string) => h.creneaux.some((c) => c.ouverture <= hhmm && hhmm < c.fermeture);
