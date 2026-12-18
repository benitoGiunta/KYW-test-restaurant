// Tout le contenu du gabarit « Velours » vit ici. Source : data/restaurants/eau-vive-profondeville/dossier.md et donnees.json.
// Une donnée, un drapeau : `placeholder: true` ne vaut que pour le champ qu'il accompagne. Toute sous-donnée non prouvée
// par le dossier porte son propre drapeau et une marque visible là où elle s'affiche.

export type Jour = 'lundi' | 'mardi' | 'mercredi' | 'jeudi' | 'vendredi' | 'samedi' | 'dimanche';

export interface Creneau { ouverture: string; fermeture: string } // 'HH:MM'
export interface Horaire { jour: Jour; creneaux: Creneau[]; note?: string } // creneaux vide = fermé
export interface Plat { nom: string; description: string; prix: string | null; placeholder: boolean; descriptionPlaceholder?: boolean }
export interface Categorie { categorie: string; plats: Plat[] }
export interface Menu { nom: string; prix: string; description: string; placeholder: boolean; services?: number; quand?: string }
export interface Membre { nom: string; role: string; photo?: string; placeholder: boolean; rolePlaceholder?: boolean; bio?: string[]; bioPlaceholder?: boolean }
export interface Avis { texte: string; auteur: string; source: string; date: string; note?: number; placeholder: boolean; url?: string }
export interface Photo { src: string; alt: string; largeur: number; hauteur: number; placeholder: boolean }
export interface Reseau { nom: string; url: string }
/** Chiffre monumental d'un chapitre : seulement des nombres prouvés par le dossier (preuve citée). */
export interface Chiffre { valeur: number; libelle: string; sousLibelle?: string; preuve: string; placeholder: false }
export interface Distinction { nom: string; detail: string; url: string; placeholder: boolean }
export interface Offre { nom: string; texte: string; textePlaceholder: boolean; photo: string; detail?: string }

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
  reservation: { outil: string; url: string; note: string };
  horaires: Horaire[];
  reseaux: Reseau[];
  carte: Categorie[];
  menus: Menu[];
  histoire: string[]; // un paragraphe par entrée
  equipe: Membre[];
  avis: Avis[];
  photos: Photo[];
  valeurs: string[];
  chiffres: { etoiles: Chiffre; prix: Chiffre; maison: Chiffre; anciennete: Chiffre };
  distinctions: Distinction[];
  citation: Avis;
  privatisation: { intro: string; offres: Offre[] };
  fermetureAnnuelle: string;
  bonCadeau: { montants: string; texte: string; placeholder: boolean; url: string };
}

const photo = (src: string, alt: string, largeur: number, hauteur: number, placeholder = false): Photo => ({ src, alt, largeur, hauteur, placeholder });

const SRC_MICHELIN = 'https://guide.michelin.com/fr/fr/namur/arbre/restaurant/l-eau-vive';
const SRC_AVENIR = 'https://www.lavenir.net/regions/namur/profondeville/2021/11/22/leau-vive-fete-ses-30-ans-je-nai-jamais-couru-apres-les-etoiles-YOLYHK2EQJE6LNVKATSWGUDJH4/';

export const site: Restaurant = {
  slug: 'eau-vive-profondeville',
  nom: "L'Eau Vive",
  baseline: 'Entre confort et géométrie contemporaine.',
  description:
    "L'Eau Vive, restaurant deux étoiles Michelin à Arbre (Profondeville) : un ancien moulin du XVIIe siècle au bord de la rivière, la cuisine de Pierre Résimont, menus en trois, quatre ou six services.",
  url: 'https://www.eau-vive.be',
  typeCuisine: 'Cuisine française moderne, gastronomique',
  adresse: { rue: 'Route de Floreffe', numero: '37', cp: '5170', commune: 'Profondeville', pays: 'BE' },
  geo: { lat: 50.3635246, lon: 4.8466839 },
  telephone: '+32 81 41 11 51',
  email: { valeur: 'resto@eau-vive.be', placeholder: false }, // dossier : page contact du site client
  reservation: {
    outil: 'le site de la maison',
    url: 'https://www.eau-vive.be',
    note: "L'outil de réservation exact n'est pas connu : le site actuel propose un bouton « Réserver », le téléphone et l'e-mail.",
  },
  // Rangé du jeudi au mercredi (premier jour d'ouverture de la semaine) : sert à écrire « du jeudi au lundi ».
  horaires: [
    { jour: 'jeudi', creneaux: [{ ouverture: '12:00', fermeture: '14:00' }, { ouverture: '19:00', fermeture: '21:00' }] },
    { jour: 'vendredi', creneaux: [{ ouverture: '12:00', fermeture: '14:00' }, { ouverture: '19:00', fermeture: '21:00' }] },
    { jour: 'samedi', creneaux: [{ ouverture: '19:00', fermeture: '21:00' }], note: 'le soir seulement' },
    { jour: 'dimanche', creneaux: [{ ouverture: '12:00', fermeture: '14:00' }, { ouverture: '19:00', fermeture: '21:00' }] },
    { jour: 'lundi', creneaux: [{ ouverture: '12:00', fermeture: '14:00' }, { ouverture: '19:00', fermeture: '21:00' }] },
    { jour: 'mardi', creneaux: [], note: 'fermé' },
    { jour: 'mercredi', creneaux: [], note: 'fermé' },
  ],
  fermetureAnnuelle: 'Fermeture annuelle de fin août à début septembre.',
  reseaux: [
    { nom: 'Facebook', url: 'https://www.facebook.com/eau.vive.arbre/' },
    { nom: 'Instagram', url: 'https://www.instagram.com/restaurantleauvive/' },
  ],
  carte: [
    {
      categorie: 'Entrées',
      plats: [
        { nom: 'Saint-Jacques poêlée', description: 'Cèpes du pays, jus de bœuf, écume de vin jaune, truffe blanche', prix: '90 €', placeholder: false },
        { nom: 'Rouget de roche', description: 'Caponata, anchois, basilic et olives', prix: '85 €', placeholder: false },
        { nom: 'Foie gras poêlé', description: 'Figue au vieux vinaigre, pain d’épices, citron', prix: '75 €', placeholder: false },
        { nom: 'Homard breton', description: 'Chou-fleur, sauce corail, poivre timut', prix: '90 €', placeholder: false },
      ],
    },
    {
      categorie: 'Plats',
      plats: [
        { nom: 'Filet de turbot', description: 'Ceviche de coquillages, yuzu, sarrasin soufflé', prix: '85 €', placeholder: false },
        { nom: 'Langoustine grillée au feu de bois', description: 'Gingembre, citron, pignons de pin', prix: '85 €', placeholder: false },
        // Le PDF mélange les colonnes de ce bloc : composition à confirmer, marquée.
        { nom: 'Filet pur Black Angus', description: 'Tartare, pomme soufflée, caviar Osciètre impérial', prix: '90 €', placeholder: false, descriptionPlaceholder: true },
        { nom: 'Filet de lièvre', description: 'Céleris, coing, lièvre à la royale', prix: '90 €', placeholder: false },
        { nom: 'Selle de chevreuil', description: 'Potimarron grillé, sauce poivrade, sparassis, airelles', prix: '90 €', placeholder: false },
      ],
    },
    { categorie: 'Fromages', plats: [{ nom: 'Chariot de fromages', description: 'Choix de fromages de nos artisans et producteurs', prix: '30 €', placeholder: false }] },
    {
      categorie: 'Desserts',
      plats: [
        { nom: 'Soufflé noisettes', description: 'Glace praliné, insert chocolat lacté', prix: '30 €', placeholder: false },
        { nom: 'Chocolat automnal', description: 'Glace chocolat, gelée de citron, biscuit cèpes', prix: '30 €', placeholder: false },
        { nom: 'Pomme Golden', description: 'Praliné, crumble pistaches, glace vanille Bourbon', prix: '30 €', placeholder: false },
        { nom: 'La crêpe normande', description: '', prix: '30 €', placeholder: false },
        { nom: 'La véritable dame blanche', description: '', prix: '30 €', placeholder: false },
      ],
    },
  ],
  menus: [
    { nom: 'Lunch', prix: '100 €', services: 3, quand: 'le midi en semaine', description: 'Trois services, uniquement le midi en semaine.', placeholder: false },
    { nom: 'Menu quatre services', prix: '150 €', services: 4, quand: 'midi et soir', description: 'Sélection de vins : 65 €.', placeholder: false },
    { nom: 'Menu six services', prix: '200 €', services: 6, quand: 'midi et soir', description: 'Sélection de vins : 85 €, ou sélection Prestige : 120 €.', placeholder: false },
  ],
  bonCadeau: { montants: '', texte: 'Les bons cadeaux se commandent en ligne sur eau-vive.bonkdo.com.', placeholder: false, url: 'https://eau-vive.bonkdo.com' },
  histoire: [
    "L'Eau Vive occupe un ancien moulin du XVIIe siècle, à Arbre, sur la commune de Profondeville. La terrasse donne sur la rivière et sa petite chute d'eau.",
    "Pierre Résimont est aux fourneaux ; Anne Résimont dirige la salle. Depuis plus de 35 ans, ils incarnent l'âme de la maison. En novembre 2021, L'Avenir racontait les trente ans de service du chef, devenu, selon le journal, le plus jeune chef étoilé de Belgique.",
    "Leur ligne tient en peu de mots : des produits simplement, le goût, le goût et encore le goût. Dans chaque assiette, une composition, une association, une sauce.",
    "La maison se prolonge au-delà du dîner : un salon privatisable, une table d'hôtes au cœur de la cuisine, la maison d'hôtes Medissey et le Cube pour dormir sur place, et Le Comptoir, le bistro de la maison à Erpent.",
  ],
  equipe: [
    { nom: 'Pierre Résimont', role: 'Chef', placeholder: false },
    { nom: 'Anne Résimont', role: 'Cheffe de salle', placeholder: false },
    { nom: 'Anouck', role: 'Gérante du Comptoir, passionnée de vin', placeholder: false },
  ],
  citation: {
    texte: "Je n'ai jamais couru après les étoiles.",
    auteur: 'Pierre Résimont',
    source: "L'Avenir, 22 novembre 2021",
    url: SRC_AVENIR,
    date: '2021-11-22',
    placeholder: false,
  },
  avis: [
    { texte: 'Un grand moment de cuisine !', auteur: 'Jérôme D.', source: 'Trouve Ton Resto (extrait paraphrasé)', date: '', placeholder: false },
    { texte: 'Tout simplement splendide.', auteur: 'Ludivine D.', source: 'Trouve Ton Resto (titre d’avis)', date: '', placeholder: false },
  ],
  chiffres: {
    etoiles: { valeur: 2, libelle: 'étoiles', sousLibelle: 'Michelin, millésime 2025', preuve: 'guide.michelin.com ; L’Avenir 28/04/2025', placeholder: false },
    prix: { valeur: 150, libelle: 'euros', sousLibelle: 'le menu en quatre services, vins en sus', preuve: 'eau-vive.be, page restaurant', placeholder: false },
    maison: { valeur: 17, libelle: 'siècle', sousLibelle: 'Un ancien moulin du XVIIe siècle, au bord de la rivière', preuve: 'guide.michelin.com : ancien moulin du XVIIe siècle', placeholder: false },
    anciennete: { valeur: 35, libelle: 'ans et plus', sousLibelle: 'Anne et Pierre Résimont incarnent l’âme de la maison', preuve: 'eau-vive.be : « depuis plus de 35 ans »', placeholder: false },
  },
  distinctions: [
    { nom: 'Guide MICHELIN', detail: 'Deux étoiles, millésime 2025', url: SRC_MICHELIN, placeholder: false },
    { nom: 'Les Grandes Tables du Monde', detail: 'Membre (logo du site de la maison)', url: 'https://www.eau-vive.be', placeholder: false },
  ],
  privatisation: {
    intro: 'Le salon se privatise, la table d’hôtes ouvre sur la cuisine, et la maison d’hôtes prolonge la soirée.',
    offres: [
      { nom: 'Le salon', detail: "Jusqu'à 12 personnes", texte: "Le salon se privatise jusqu'à douze personnes, pour un anniversaire ou une fête de famille.", textePlaceholder: false, photo: '/photos/onglet-salon.webp' },
      { nom: "La table d'hôtes", detail: 'Huit convives au plus', texte: "Au cœur de la cuisine, la table d'hôtes accueille huit convives au plus, face à la table d'envoi.", textePlaceholder: false, photo: '/photos/onglet-hotes.webp' },
      { nom: 'Dormir sur place', detail: 'Medissey et Le Cube', texte: "La maison d'hôtes Medissey et le gîte Le Cube, une maison de deux à six personnes dans le jardin, permettent de prolonger la soirée par une nuit sur place.", textePlaceholder: false, photo: '/photos/onglet-dormir.webp' },
    ],
  },
  photos: [
    photo('/photos/hero-salle-1600.webp', 'Salle en soirée : banquette, tables nappées et suspensions devant de grandes baies voilées', 1600, 900),
    photo('/photos/hero-salle-960.webp', 'Salle en soirée : banquette, tables nappées et suspensions devant de grandes baies voilées', 960, 540),
    photo('/photos/chap-etoiles-1200.webp', 'Noix de Saint-Jacques, tuile dentelle et copeaux de truffe', 1200, 1200),
    photo('/photos/chap-prix-1200.webp', 'Table dressée avec lampe cuivrée, verres et couverts, lumière rose', 1200, 1200),
    photo('/photos/chap-maison-1200.webp', 'Bâtisse en pierre au bord de la rivière, terrasse en bois', 1200, 1200),
    photo('/photos/onglet-salon.webp', 'Salon avec carafes en verre et tables dressées', 1140, 642),
    photo('/photos/onglet-hotes.webp', 'Dressage d’une assiette au passe, en cuisine', 1140, 642),
    photo('/photos/onglet-dormir.webp', 'Bâtisse en pierre au bord de la rivière, terrasse en bois', 1140, 642),
    photo('/photos/gal-aerienne-nb.webp', 'Vue aérienne de la bâtisse, de la terrasse sous voile et de la rivière, en noir et blanc', 900, 600),
    photo('/photos/gal-cascade-nb.webp', 'Petite chute d’eau de la rivière dans le jardin, en noir et blanc', 900, 507),
    photo('/photos/gal-cave-nb.webp', 'Salle avec cave à vin vitrée et comptoir, en noir et blanc', 900, 600),
    photo('/photos/gal-dressage-nb.webp', 'Dressage d’une assiette vu du dessus, en noir et blanc', 800, 800),
    photo('/photos/gal-plat-nb.webp', 'Plat de cinq pièces aux herbes vu du dessus, en noir et blanc', 800, 800),
    photo('/photos/equipe-nb.webp', 'L’équipe en salle, portrait de groupe en noir et blanc', 1400, 933),
    photo('/photos/equipe-jardin-nb.webp', 'L’équipe au complet dans le jardin, bras levés, en noir et blanc', 1400, 783),
    photo('/photos/equipe-jardin-nb-700.webp', 'L’équipe au complet dans le jardin, bras levés, en noir et blanc', 700, 391),
    photo('/photos/plat-viande.webp', 'Pièce de viande en assiette, vue du dessus sur fond blanc', 550, 825),
    photo('/photos/dessert-fleurs.webp', 'Dessert aux pétales de fleurs, crème versée', 550, 825),
    photo('/photos/dessert-chocolat.webp', 'Dessert au chocolat et fruits rouges sur assiette blanche', 550, 825),
  ],
  valeurs: ['Les produits simplement', 'Le goût, le goût et encore le goût', 'Entre confort et géométrie contemporaine'],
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

/** Les 3 lignes d'horaires de la carte de clôture : soirs, midis, jours fermés (calculées depuis `horaires`, jamais écrites en dur).
 *  `horaires` est rangé du jeudi au mercredi : une plage de jours consécutifs s'écrit « du jeudi au lundi ». */
export function horairesResume(r: Restaurant = site): { libelle: string; valeur: string }[] {
  const idx = (hs: Horaire[]) => hs.map((h) => r.horaires.indexOf(h));
  const plage = (hs: Horaire[]) => {
    const i = idx(hs);
    const suite = i.every((v, k) => k === 0 || v === i[k - 1] + 1);
    if (hs.length > 2 && suite) return `du ${hs[0].jour} au ${hs[hs.length - 1].jour}`;
    const noms = hs.map((h) => h.jour);
    return noms.length > 1 ? `${noms.slice(0, -1).join(', ')} et ${noms[noms.length - 1]}` : noms[0];
  };
  const soirs = r.horaires.filter((h) => h.creneaux.some((c) => c.ouverture >= '17:00'));
  const midis = r.horaires.filter((h) => h.creneaux.some((c) => c.ouverture < '15:00'));
  const fermes = r.horaires.filter((h) => !h.creneaux.length);
  const heure = (hs: Horaire[], soir: boolean) => { const c = hs[0].creneaux.find((x) => (x.ouverture >= '17:00') === soir)!; return `${c.ouverture} à ${c.fermeture}`; };
  return [
    { libelle: 'Le soir', valeur: `${plage(soirs)}, ${heure(soirs, true)}` },
    { libelle: 'Le midi', valeur: `${plage(midis)}, ${heure(midis, false)}` },
    { libelle: `Fermé ${plage(fermes)}`, valeur: r.fermetureAnnuelle },
  ];
}

/** Téléphone pour href="tel:" (sans espaces). */
export const telHref = (r: Restaurant = site) => `tel:${r.telephone.replace(/\s+/g, '')}`;
