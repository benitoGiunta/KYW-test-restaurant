// Tout le contenu du site vit ici. Source : data/restaurants/<slug>/donnees.json et photos/index.json.
// Les trous des données réelles sont comblés par des données fictives marquées `placeholder: true` :
// un gabarit les affiche, la revue les signale, le client les remplace.

export type Jour = 'lundi' | 'mardi' | 'mercredi' | 'jeudi' | 'vendredi' | 'samedi' | 'dimanche';

export interface Creneau { ouverture: string; fermeture: string } // 'HH:MM'
export interface Horaire { jour: Jour; creneaux: Creneau[]; note?: string } // creneaux vide = fermé
export interface Plat { nom: string; description: string; prix: string | null; prix2?: string; nouveaute?: boolean; placeholder: boolean }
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
  geo: { lat: number; lon: number } | null; // inconnu au dossier : null (pas de GeoCoordinates, itinéraire par adresse)
  telephone: string; // format international
  email: { valeur: string; placeholder: boolean };
  reservation: { libelle: string; url: string }; // aucun outil en ligne : formulaire de contact du site actuel + téléphone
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

export const site: Restaurant = {
  slug: 'pizzeria-roma',
  nom: 'Pizzeria Roma',
  baseline: 'Pizzeria dans le centre de Namur',
  description:
    'Pizzeria Roma, pizzeria au centre de Namur : pizzas 33 cm et maxi 50 cm, pâtes fraîches, sur place, à emporter ou livré gratuitement dès deux plats.',
  url: 'https://www.pizzeriaroma.be',
  typeCuisine: 'Pizzeria italienne, pâtes, salades',
  adresse: { rue: 'Rue Général Michel', numero: '23', cp: '5000', commune: 'Namur', pays: 'BE' },
  geo: null,
  telephone: '+32 81 73 49 38',
  email: { valeur: '', placeholder: true }, // le dossier cite pizzeriaroma@skynet.be sans l'avoir vu affiché : jamais affiché
  reservation: { libelle: 'formulaire de contact', url: 'https://www.pizzeriaroma.be/page/contactez-nous.html' },
  horaires: [
    { jour: 'lundi', creneaux: [{ ouverture: '11:30', fermeture: '14:00' }, { ouverture: '18:00', fermeture: '22:00' }] },
    { jour: 'mardi', creneaux: [{ ouverture: '11:30', fermeture: '14:00' }, { ouverture: '18:00', fermeture: '22:00' }] },
    { jour: 'mercredi', creneaux: [{ ouverture: '11:30', fermeture: '14:00' }, { ouverture: '18:00', fermeture: '22:00' }] },
    { jour: 'jeudi', creneaux: [{ ouverture: '11:30', fermeture: '14:00' }, { ouverture: '18:00', fermeture: '22:00' }] },
    { jour: 'vendredi', creneaux: [{ ouverture: '11:30', fermeture: '14:00' }, { ouverture: '18:00', fermeture: '22:00' }] },
    { jour: 'samedi', creneaux: [{ ouverture: '18:00', fermeture: '22:00' }] },
    { jour: 'dimanche', creneaux: [], note: 'fermé' },
  ],
  reseaux: [
    { nom: 'Facebook', url: 'https://www.facebook.com/pizzeriaromanamur' },
    { nom: 'Instagram', url: 'https://www.instagram.com/pizzeriaromanamur/' },
  ],
  carte: carteJson as Categorie[],
  menus: [], // aucune formule ni menu du jour trouvé au dossier
  histoire: [
    'La Pizzeria Roma est née début 2003, au centre de Namur. Elle a commencé par la livraison et la vente à emporter ; la salle est venue ensuite, à la demande des clients, avant une pause pendant la crise du Covid.',
    'Le nom est un hommage à Rome, la Ville éternelle, et le logo porte le Colisée. La maison est présente dans le namurois depuis plus de vingt ans, dans un quartier complètement rénové.',
    "Les pizzas se commandent en 33 cm ou en maxi 50 cm. L'art des pizzaïolos napolitains est inscrit à l'UNESCO depuis 2017 ; la maison vise un juste équilibre entre professionnalisme et prix compétitifs.",
    'À côté des pizzas, la carte propose des pâtes fraîches farcies, des salades, un ossobuco de veau braisé au vin blanc et des desserts à 5 €. Deux nouveautés ont rejoint la carte : la Mortadella à la burrata et au pesto de pistache, et la Salsiccia.',
  ],
  equipe: [], // fondateurs, chef, équipe : inconnus au dossier, aucune section équipe
  avis: [], // aucun avis verbatim au dossier (notes tierces à confirmer, non affichées)
  photos: [
    photo('/photos/pizza-granit.webp', 'Une pizza sur un plan en granit, un flyer Roma en arrière-plan', 768, 1024),
    photo('/photos/camionnettes.webp', 'Trois camionnettes blanches de livraison Roma alignées dans une rue', 1800, 600),
    photo('/photos/carpaccio.webp', 'Assiette de carpaccio de bœuf, roquette et copeaux de parmesan, verres sur la table', 1536, 2048),
    photo('/photos/comptoir-pizzas.webp', 'Pizzas garnies alignées sur le plan de travail avant cuisson', 1140, 642),
    photo('/photos/pates-farcies.webp', 'Assiette creuse de pâtes fraîches farcies, roquette, jambon cru et copeaux', 1140, 642),
    photo('/photos/salle-entree.webp', 'Un coin de salle : tables, chaises en cuir, cadres au mur', 1140, 642),
    photo('/photos/tagliere.webp', 'Planche en bois de charcuteries, fromage, légumes grillés et gressins', 1140, 642),
    photo('/photos/plat-viande.webp', 'Plat de viande en sauce sur une assiette rectangulaire avec des tagliatelles', 1800, 1014),
    photo('/photos/pizza-garnie.webp', 'Pizza garnie de jambon, champignons, artichaut, œuf, olives et poivron, dans son carton', 640, 361),
    photo('/photos/salle-mosaique.webp', 'Mosaïque de cinq vues de la salle : tables dressées, scooter décoratif, cadres, tête de taureau', 1125, 969),
  ],
  valeurs: ['Produits frais et de qualité', 'Préparation maison', 'Livraison à domicile gratuite', "Plus de 20 ans d'expérience"],
};

/** Photo par chemin (erreur explicite si le chemin n'existe pas : un gabarit ne doit pas pointer dans le vide). */
export function photoDe(src: string): Photo {
  const p = site.photos.find((x) => x.src === src);
  if (!p) throw new Error(`Photo inconnue dans site.ts : ${src}`);
  return p;
}

/** Adresse sur une ligne. */
export const adresseLigne = (r: Restaurant = site) => `${r.adresse.rue} ${r.adresse.numero}, ${r.adresse.cp} ${r.adresse.commune}`;

/** Horaires lisibles : '11:30 à 14:00, 18:00 à 22:00' ou la note. */
const hfr = (t: string) => { const [h, m] = t.split(':'); return m === '00' ? `${+h}\u00A0h` : `${+h}\u00A0h\u00A0${m}`; };
export const horaireTexte = (h: Horaire) =>
  h.creneaux.length ? h.creneaux.map((c) => `${hfr(c.ouverture)}\u00A0à\u00A0${hfr(c.fermeture)}`).join(', ') : h.note || 'fermé';

/** Téléphone pour href="tel:" (sans espaces). */
export const telHref = (r: Restaurant = site) => `tel:${r.telephone.replace(/\s+/g, '')}`;

/** Itinéraire par adresse (pas de coordonnées au dossier). */
export const itineraireHref = () => `https://www.openstreetmap.org/search?query=${encodeURIComponent(adresseLigne())}`;

// ---------------------------------------------------------------------------------------------
// Contenu propre au gabarit « Guinguette », adapté en table de pizzeria. Tout ce qui n'est pas prouvé par dossier.md
// porte un drapeau `placeholder: true` et une marque visible là où il s'affiche.
// ---------------------------------------------------------------------------------------------

export type ObjetId = 'part' | 'fourchette' | 'verre' | 'colisee' | 'bouteille' | 'basilic';
export interface Objet { id: ObjetId; label: string; x: number; y: number; r: number; taille: number; mobile: boolean; mx?: number }
export interface Tirage { src: string; alt: string; x: number; y: number; r: number; legende: string; placeholder: boolean }
export interface Picto { categorie: string; picto: ObjetId }
export interface CarteLivraison { etiquette: string; titre: string; texte: string; liste?: string[]; r: number }

export const roma = {
  /** Titre et slogan du hero. Slogan = fait du dossier (début 2003, centre de Namur). */
  heroTitre: ['Buon', 'appetito !'],
  slogan: { texte: 'au centre de Namur depuis 2003', placeholder: false },
  /** Objets au trait du hero : position en % de la section, rotation en degrés. `mobile` = reste visible en 390 px. */
  objets: [
    { id: 'colisee', label: 'Colisée dessiné au trait', x: 6, y: 10, r: -8, taille: 150, mobile: true, mx: 4 },
    { id: 'verre', label: 'Verre à pied dessiné au trait', x: 84, y: 8, r: 10, taille: 110, mobile: false },
    { id: 'part', label: 'Part de pizza dessinée au trait', x: 10, y: 66, r: 8, taille: 130, mobile: true, mx: 40 },
    { id: 'fourchette', label: 'Fourchette dessinée au trait', x: 30, y: 78, r: -40, taille: 120, mobile: false },
    { id: 'bouteille', label: 'Bouteille dessinée au trait', x: 80, y: 60, r: 14, taille: 140, mobile: true, mx: 74 },
    { id: 'basilic', label: 'Feuille de basilic dessinée au trait', x: 62, y: 82, r: -6, taille: 90, mobile: false },
  ] as Objet[],
  /** La table : 10 tirages à cadre blanc (photos réelles du dossier), légendes d'après le champ `sujet` des photos. */
  tirages: [
    { src: '/photos/pizza-granit.webp', alt: 'Une pizza sur un plan en granit, un flyer Roma en arrière-plan', x: 4, y: 6, r: -7, legende: 'Une pizza sur le granit', placeholder: false },
    { src: '/photos/camionnettes.webp', alt: 'Trois camionnettes blanches de livraison Roma alignées dans une rue', x: 22, y: 2, r: 5, legende: 'Les camionnettes Roma', placeholder: false },
    { src: '/photos/carpaccio.webp', alt: 'Assiette de carpaccio de bœuf, roquette et copeaux de parmesan, verres sur la table', x: 42, y: 4, r: -3, legende: 'Carpaccio de bœuf', placeholder: false },
    { src: '/photos/comptoir-pizzas.webp', alt: 'Pizzas garnies alignées sur le plan de travail avant cuisson', x: 62, y: 3, r: 8, legende: 'Avant le four', placeholder: false },
    { src: '/photos/pates-farcies.webp', alt: 'Assiette creuse de pâtes fraîches farcies, roquette, jambon cru et copeaux', x: 80, y: 8, r: -5, legende: 'Pâtes fraîches farcies', placeholder: false },
    { src: '/photos/salle-entree.webp', alt: 'Un coin de salle : tables, chaises en cuir, cadres au mur', x: 2, y: 44, r: 6, legende: 'Un coin de salle', placeholder: false },
    { src: '/photos/tagliere.webp', alt: 'Planche en bois de charcuteries, fromage, légumes grillés et gressins', x: 20, y: 52, r: -9, legende: 'La planche de charcuteries', placeholder: false },
    { src: '/photos/plat-viande.webp', alt: 'Plat de viande en sauce sur une assiette rectangulaire avec des tagliatelles', x: 40, y: 48, r: 4, legende: 'Viande en sauce', placeholder: false },
    { src: '/photos/pizza-garnie.webp', alt: 'Pizza garnie de jambon, champignons, artichaut, œuf, olives et poivron, dans son carton', x: 58, y: 54, r: -6, legende: 'Pizza garnie, à emporter', placeholder: false },
    { src: '/photos/salle-mosaique.webp', alt: 'Mosaïque de cinq vues de la salle : tables dressées, scooter décoratif, cadres, tête de taureau', x: 78, y: 50, r: 7, legende: 'La salle en cinq vues', placeholder: false },
  ] as Tirage[],
  /** Pictogramme au trait par catégorie de la carte réelle. */
  pictos: [
    { categorie: 'Pizzas', picto: 'part' },
    { categorie: 'Pâtes', picto: 'fourchette' },
    { categorie: 'Pains', picto: 'basilic' },
    { categorie: 'Salades', picto: 'basilic' },
    { categorie: 'Viande', picto: 'fourchette' },
    { categorie: 'Desserts', picto: 'colisee' },
    { categorie: 'Boissons', picto: 'bouteille' },
  ] as Picto[],
  /** Légende des deux colonnes de prix des pizzas. */
  tailles: ['33 cm', 'maxi 50 cm'],
  /** Livraison : zones et seuils du site actuel (page Livraison). */
  livraison: {
    des2: ['Salzinnes', 'Jambes', 'Erpent', 'La Plante', 'Bouge', 'Vedrin', 'Champion', 'Beez', 'Saint-Servais', 'Belgrade', 'Flawinne', 'Boninne'],
    des3: ['Naninne', 'Dave', 'Wépion Loyers', 'Émines'],
  },
  /** Cartes inclinées de la section « Livré » (remplace les avis : aucun avis verbatim au dossier). */
  cartesLivraison: [
    { etiquette: 'Livraison gratuite', titre: 'Dès 2 plats', texte: 'Quartiers desservis :', liste: ['Salzinnes', 'Jambes', 'Erpent', 'La Plante', 'Bouge', 'Vedrin', 'Champion', 'Beez', 'Saint-Servais', 'Belgrade', 'Flawinne', 'Boninne'], r: -3 },
    { etiquette: 'Livraison gratuite', titre: 'Dès 3 plats', texte: 'Un peu plus loin :', liste: ['Naninne', 'Dave', 'Wépion Loyers', 'Émines'], r: 3 },
    { etiquette: 'À emporter', titre: 'Prêt à l’arrivée', texte: 'Les plats à emporter sont prêts quand vous arrivez.', r: -2 },
  ] as CarteLivraison[],
  /** Nouveautés du moment (dossier : Mortadella et Salsiccia). */
  nouveautes: ['Mortadella', 'Salsiccia'],
  /** Manifeste : les quatre valeurs du site actuel. */
  manifeste: {
    titre: ['Du frais, du fait maison', 'et livré chez vous'],
    motItalique: 'chez vous',
    texte: 'Pizzas, pâtes fraîches farcies, salades et desserts : sur place, à emporter ou livrés chez vous.',
  },
  finale: 'Buon appetito !',
};
export const guinguette = roma;

/** Vrai si l'heure donnée (HH:MM) est dans un créneau. */
export const estOuvert = (h: Horaire, hhmm: string) => h.creneaux.some((c) => c.ouverture <= hhmm && hhmm < c.fermeture);
