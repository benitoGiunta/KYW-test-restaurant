// Tout le contenu du site vit ici. Source : data/restaurants/pizzeria-treviglio/dossier.md, donnees.json, photos/index.json.
// Règle « une donnée, un drapeau » : chaque champ non prouvé par le dossier porte son propre `placeholder: true`
// (ou `rolePlaceholder`, `descriptionPlaceholder`) et le gabarit le marque à l'endroit où il s'affiche.
// Règle « rien de daté, rien de promis » : aucune date en dur ; le compte à rebours se calcule depuis `horaires`.

export type Jour = 'lundi' | 'mardi' | 'mercredi' | 'jeudi' | 'vendredi' | 'samedi' | 'dimanche';

export interface Creneau { ouverture: string; fermeture: string } // 'HH:MM'
export interface Horaire { jour: Jour; creneaux: Creneau[]; note?: string } // creneaux vide = fermé
export interface Plat { nom: string; description: string; prix: string | null; tags?: string[]; placeholder: boolean; photo?: string; /** ligne du menu hors des services numérotés (mise en bouche, mignardise, supplément) */ horsService?: boolean }
export interface Categorie { categorie: string; plats: Plat[]; /** nombre de services annoncé (le compteur ne compte pas les lignes) */ services?: number }
export interface Menu { nom: string; prix: string; description: string; placeholder: boolean; /** n'est pas une formule de repas (bon cadeau) : hors du compteur */ horsFormule?: boolean }
export interface Membre { nom: string; role: string; rolePlaceholder: boolean; photo?: string; placeholder: boolean }
export interface Supplement { libelle: string; prix: string }
export interface Avis { texte: string; auteur: string; source: string; date?: string; note?: number; placeholder: boolean }
export interface Photo { src: string; alt: string; largeur: number; hauteur: number; placeholder: boolean }
export interface Reseau { nom: string; url: string }
export interface MotLien { mot: string; href: string }
/** Phrase du manifeste : texte avec deux mots-liens soulignés (ordre : avant, lien1, milieu, lien2, apres). */
export interface Manifeste { avant: string; lien1: MotLien; milieu: string; lien2: MotLien; apres: string; placeholder: boolean }
export interface Produit { nom: string; description: string; prix: string; etiquette?: string; placeholder: boolean }
export interface CategorieProduits { categorie: string; produits: Produit[] }
export interface Fournee { libelle: string; heure: string }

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
  geo: { lat: number; lon: number } | null; // non géocodé : le plan passe par une recherche d'adresse
  telephone: string; // format international
  telephoneMobile: string;
  email: { valeur: string; placeholder: boolean };
  reservation: { outil: string; url: string | null };
  horaires: Horaire[];
  reseaux: Reseau[];
  carte: Categorie[];
  menus: Menu[];
  histoire: string[]; // un paragraphe par entrée
  equipe: Membre[];
  avis: Avis[];
  photos: Photo[];
  valeurs: string[];
  manifeste: Manifeste;
  /** Levée : photo qui grossit et noms qui défilent (les services réels du menu). */
  levee: { photo: string; marquee: string[]; marqueePlaceholder: boolean };
  /** Pizze : catégories de la carte présentées sur la page dédiée, et suppléments. */
  pizze: { categories: string[]; supplements: Supplement[] };
  /** À emporter : faits du dossier, rien d'autre. */
  emporter: { intro: string; lignes: { libelle: string; valeur: string }[] };
  /** Ardoise : catégorie de la carte qui change au rythme du marché. */
  ardoise: string;
  fournil: string[]; // photos du mur « la maison » (chemins de `photos`)
}

import carteJson from './carte.json';

const photo = (src: string, alt: string, largeur: number, hauteur: number): Photo => ({ src, alt, largeur, hauteur, placeholder: false });

// Photos du site actuel (300 px d'origine), agrandies à 900 px : alt d'après le champ `sujet` de photos/index.json.
const VIGNETTES: Record<string, string> = {
  'Ragù': '/photos/pizza-ragu-carre.webp',
  'Gamberi alla griglia': '/photos/gambas-carre.webp',
};
const CARTE: Categorie[] = (carteJson as Categorie[]).map((c) => ({
  ...c,
  plats: c.plats.map((p) => (VIGNETTES[p.nom] ? { ...p, photo: VIGNETTES[p.nom] } : p)),
}));

const H = (jour: Jour, soir: string): Horaire => ({ jour, creneaux: [{ ouverture: '12:00', fermeture: '15:00' }, { ouverture: '17:30', fermeture: soir }] });

export const site: Restaurant = {
  slug: 'pizzeria-treviglio',
  nom: 'Pizzeria Treviglio',
  nomLignes: ['Pizzeria', 'Treviglio'],
  baseline: "Pizza vera, sapore d'Italia ! Pizzas au four à bois et cuisine italienne à Flawinne.",
  description:
    "Pizzeria Treviglio à Flawinne (Namur) : pizzas artisanales cuites au four à bois, antipasti, pasta et secondi italiens, sur place, à emporter ou en livraison.",
  url: 'https://pizzeriatreviglio.be',
  typeCuisine: 'Cuisine italienne, pizzeria',
  adresse: { rue: 'Rue Georges Emmanuel', numero: '3', cp: '5020', commune: 'Flawinne (Namur)', pays: 'BE' },
  geo: { lat: 50.4605329, lon: 4.7977141 },
  telephone: '+32 81 57 07 90',
  telephoneMobile: '+32 493 76 29 27',
  email: { valeur: 'info@pizzeriatreviglio.be', placeholder: false },
  reservation: { outil: 'formulaire de contact du site actuel et téléphone', url: 'https://pizzeriatreviglio.be/contact' },
  horaires: [
    { jour: 'lundi', creneaux: [], note: 'fermé' },
    H('mardi', '22:00'), H('mercredi', '22:00'), H('jeudi', '22:00'), H('vendredi', '23:00'), H('samedi', '23:00'), H('dimanche', '22:00'),
  ],
  reseaux: [
    { nom: 'Facebook', url: 'https://www.facebook.com/profile.php?id=100088617854588' },
    { nom: 'Instagram', url: 'https://www.instagram.com/trevigliopizzeria/' },
  ],
  carte: CARTE,
  menus: [],
  histoire: [
    "Pizzeria Treviglio est un restaurant et une pizzeria italienne installé rue Georges Emmanuel, à Flawinne, aux portes de Namur. La devise inscrite sous son logo dit l'essentiel : « Pizza vera, sapore d'Italia ! ».",
    "Au cœur de la salle, un four à bois cuit les pizzas. La pâte repose longtemps avant d'être façonnée à la main ; les produits sont frais, locaux ou importés d'Italie.",
    "La carte suit la table italienne : salades, antipasti, primi piatti et secondi (ossobuco, tagliata, scaloppine), puis vingt-cinq pizzas, de la Margherita à la Treviglio, la pizza de la maison.",
    "Le cadre est chaleureux et élégant : on y vient en famille, entre amis ou pour un dîner romantique. En cuisine, un chef expérimenté.",
  ],
  equipe: [],
  avis: [
    { texte: "Première visite hier, et franchement, une superbe découverte ! Les pizzas sont tout simplement excellentes, les meilleures que j'ai mangées dans la région.", auteur: 'Un client', source: 'avis affiché sur le site de la pizzeria', placeholder: false },
    { texte: "Pizza très bonne, osso bucco incroyable, les calamars frits une tuerie. Le personnel super aimable, venez sans hésiter c'est une valeur sûre !", auteur: 'Un client', source: 'avis affiché sur le site de la pizzeria', placeholder: false },
    { texte: "Très bon accueil. Le patron met les clients à l'aise. Plats copieux, produits de qualité. Pizza savoureuse. Avons passé un agréable moment.", auteur: 'Un client', source: 'avis affiché sur le site de la pizzeria', placeholder: false },
    { texte: "Magnifique ! On a très bien mangé. Les hôtes sont très accueillants et vraiment sympathiques. Dépaysement assuré !", auteur: 'Un client', source: 'avis affiché sur le site de la pizzeria', placeholder: false },
    { texte: "Super restaurant à l'ambiance familiale. Service aux petits oignons. Plats authentiques et parfaitement exécutés ! On recommande :)", auteur: 'Un client', source: 'avis affiché sur le site de la pizzeria', placeholder: false },
    { texte: "Très belle découverte. Jamais je n'avais mangé pareille escalope. Et que dire de la pâte à pizza et la garniture... parfait !", auteur: 'Un client', source: 'avis affiché sur le site de la pizzeria', placeholder: false },
  ],
  photos: [
    photo('/photos/pizzas-four.webp', 'Pizzas crues dans le four à bois en briques', 900, 900),
    photo('/photos/pizza-ragu.webp', 'Pizza garnie de ragù et mozzarella, basilic', 900, 900),
    photo('/photos/four-plats.webp', 'Flamme du four à bois et plats gratinés en terre cuite', 900, 900),
    photo('/photos/salle-bar.webp', 'Salle et comptoir, verres suspendus au premier plan', 900, 900),
    photo('/photos/table-rouge.webp', 'Table dressée : verres, serviettes rouges, huile et vinaigre', 900, 900),
    photo('/photos/gambas.webp', 'Gambas grillées sur roquette, citron', 900, 900),
    photo('/photos/gambas-carre.webp', 'Gambas grillées sur roquette, citron', 300, 300),
    photo('/photos/pizza-ragu-carre.webp', 'Pizza garnie de ragù et mozzarella, basilic', 300, 300),
    photo('/photos/salade-saint-jacques.webp', 'Salade de roquette, copeaux de parmesan, noix de Saint-Jacques et fraises', 900, 900),
    photo('/photos/viande-ravioli.webp', 'Viande grillée avec parmesan et baies roses sur roquette, ravioli en sauce', 900, 900),
  ],
  valeurs: ['Pâte à pizza au long repos, façonnée à la main', 'Pizzas cuites au four à bois', 'Produits frais, locaux ou importés d’Italie'],
  manifeste: {
    avant: 'À Flawinne, des ',
    lien1: { mot: 'pizzas au four à bois', href: '/pizzas/' },
    milieu: ' et une cuisine italienne, sur place, ',
    lien2: { mot: 'à emporter', href: '/a-emporter/' },
    apres: ' ou en livraison.',
    placeholder: false,
  },
  levee: {
    photo: '/photos/pizza-ragu.webp',
    marquee: ['Pizzas', 'Antipasti', 'Salades', 'Primi', 'Secondi', 'Scaloppine'],
    marqueePlaceholder: false,
  },
  pizze: { categories: ['Pizzas cuites au four à bois'], supplements: [] },
  emporter: {
    intro: 'La maison propose ses pizzas et ses plats sur place, à emporter et en livraison. Conditions, délais et zone de livraison : à confirmer auprès du restaurant.',
    lignes: [
      { libelle: 'Téléphone fixe', valeur: '+32 81 57 07 90' },
      { libelle: 'Mobile', valeur: '+32 493 76 29 27' },
    ],
  },
  ardoise: '',
  fournil: ['/photos/four-plats.webp', '/photos/salle-bar.webp', '/photos/table-rouge.webp', '/photos/pizzas-four.webp', '/photos/viande-ravioli.webp'],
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
export const telHref = (num: string = site.telephone) => `tel:${num.replace(/\s+/g, '')}`;

/** Horaires compacts par service : « lundi au vendredi 19:00 à 21:00 », calculés (pas de texte en dur). */
export function servicesTexte(r: Restaurant = site): { libelle: string; jours: string; heures: string }[] {
  const abr: Record<Jour, string> = { lundi: 'lun.', mardi: 'mar.', mercredi: 'mer.', jeudi: 'jeu.', vendredi: 'ven.', samedi: 'sam.', dimanche: 'dim.' };
  const groupes = new Map<string, Jour[]>();
  for (const h of r.horaires) for (const c of h.creneaux) {
    const k = `${c.ouverture} à ${c.fermeture}`;
    groupes.set(k, [...(groupes.get(k) || []), h.jour]);
  }
  return [...groupes.entries()].map(([heures, jours]) => ({
    libelle: parseInt(heures) < 17 ? 'Midi' : 'Soir',
    jours: jours.map((j) => abr[j]).join(', '),
    heures,
  }));
}

/** Numéros des disques : seuls les services comptent (01 à 04) ; mises en bouche, mignardise et suppléments n'ont pas de numéro. */
export function numerosServices(plats: Plat[]): string[] {
  let n = 0;
  return plats.map((p) => (p.horsService ? '' : String(++n).padStart(2, '0')));
}
/** Compteur d'une catégorie : le nombre de services annoncé, sinon le nombre de lignes. */
export function compteCategorie(c: Categorie): string {
  return String(c.services ?? c.plats.length).padStart(2, '0');
}
