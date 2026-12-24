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

const photo = (src: string, alt: string, largeur: number, hauteur: number): Photo => ({ src, alt, largeur, hauteur, placeholder: false });
export const site: Restaurant = {
  slug: 'cote-meuse',
  nom: 'Côté Meuse',
  baseline: 'Vous faire plaisir et prendre du plaisir, à bord du BelRive, au bord de la Meuse.',
  description:
    'Côté Meuse, restaurant sur le bateau BelRive à Namur : cuisine de saison, terrasse sur la Meuse, menu 3 services à 48 €, privatisation et traiteur.',
  url: 'https://www.cotemeuse.com',
  typeCuisine: 'Cuisine de saison, traditionnelle avec une touche de modernité',
  adresse: { rue: 'Quai des Chasseurs Ardennais', numero: '3', cp: '5000', commune: 'Namur', pays: 'BE' },
  // Coordonnées GPS absentes du dossier : point approximatif du quai, illustratif (voir `geoPlaceholder`).
  geo: { lat: 50.4651, lon: 4.8656 },
  telephone: '+32 81 61 57 95',
  email: { valeur: 'info@cotemeuse.com', placeholder: false },
  reservation: { outil: 'le module de réservation du restaurant', url: 'https://www.cotemeuse.com/reservations' },
  horaires: [
    { jour: 'lundi', creneaux: [], note: 'fermé' },
    { jour: 'mardi', creneaux: [], note: 'fermé' },
    { jour: 'mercredi', creneaux: [], note: 'fermé' },
    { jour: 'jeudi', creneaux: [{ ouverture: '19:00', fermeture: '22:00' }] },
    { jour: 'vendredi', creneaux: [{ ouverture: '19:00', fermeture: '22:00' }] },
    { jour: 'samedi', creneaux: [{ ouverture: '19:00', fermeture: '22:00' }] },
    { jour: 'dimanche', creneaux: [{ ouverture: '12:00', fermeture: '15:00' }] },
  ],
  reseaux: [
    { nom: 'Facebook', url: 'https://www.facebook.com/CoteMeuseduBelrive' },
    { nom: 'Instagram', url: 'https://www.instagram.com/cote_meuse_restaurant/' },
    { nom: 'LinkedIn', url: 'https://www.linkedin.com/company/93822725/' },
  ],
  carte: [
    {
      categorie: 'Entrées',
      plats: [
        { nom: 'Carpaccio de saumon mariné', description: 'Baies roses, oignons rouges pickles, crème aigrelette', prix: null, placeholder: false },
        { nom: 'Tartare de bœuf', description: 'Coulis de roquette, copeaux de foie gras', prix: null, placeholder: false },
      ],
    },
    {
      categorie: 'Plats',
      plats: [
        { nom: 'Rouget-barbet', description: 'Légumes du soleil, coulis de poivrons, beurre blanc aux herbelettes', prix: null, placeholder: false },
        { nom: 'Veau de lait', description: 'Légumes de saison, jus à la sauge, pomme de terre sarladaise', prix: null, placeholder: false },
      ],
    },
    {
      categorie: 'Desserts',
      plats: [
        { nom: 'Nage de melons', description: 'Sorbet citron vert et menthe fraîche', prix: null, placeholder: false },
        { nom: 'Vacherin glacé', description: 'Meringue et fruits rouges', prix: null, placeholder: false },
      ],
    },
  ],
  menus: [
    {
      nom: 'Menu 3 services',
      prix: '48 €',
      description: "Entrée, plat, dessert, à choisir dans la carte du moment. Le menu est servi à l'ensemble de la table à partir de 6 couverts. Prix TTC.",
      placeholder: false,
    },
    {
      nom: 'Menu de réveillon du 31 décembre 2026',
      prix: '68 € par personne',
      description:
        'Quatre services. Mises en bouche (bonbon de saumon fumé et chair de crabe, feuilleté aux crevettes grises, tartare de veau, avocat, citron confit et tomates séchées) ; terrine de foie gras, chutney de figues, pain brioché ; ravioles de homard, crémeux de céleri-rave ; volaille de nos Ardennes, mousseline de butternut, sauce aux morilles et vin jaune ; dôme exotique, vanille, fruit de la passion, chocolat. Sélection de vins, prosecco et champagne proposée.',
      placeholder: false,
    },
  ],
  histoire: [
    "Côté Meuse est installé sur le bateau BelRive depuis 2023, au pied de l'Enjambée, à Namur. Trois ponts : une salle de réunion en bas, le restaurant au milieu, la terrasse sur le pont supérieur.",
    "Le chef, Alexandre Reyns, que tout le monde appelle Chef Alex, a fait ses classes dans de grandes maisons namuroises et bruxelloises. Il cuisine des produits de saison et veille à ne pas les dénaturer.",
    "Côté Meuse reçoit aussi les groupes et les entreprises, et son traiteur prépare les repas de fêtes depuis la cuisine centrale de Sclayn, près d'Andenne.",
  ],
  equipe: [{ nom: 'Alexandre Reyns', role: 'Chef, « Chef Alex »', placeholder: false }],
  avis: [],
  photos: [
    photo('/photos/quai-meuse-bateaux.webp', 'Le quai de la Meuse à Namur, bateaux amarrés sous un ciel clair', 1800, 1010),
    photo('/photos/pont-superieur-terrasse.webp', 'Le pont supérieur : terrasse sous toile tendue, tables hautes blanches, Meuse et ville au fond', 1800, 962),
    photo('/photos/terrasse-vue-meuse.webp', 'Tables blanches du pont avec vue sur la Meuse et Namur', 1800, 962),
    photo('/photos/terrasse-parasols.webp', "La terrasse sous les parasols, clients attablés, passerelle de l'Enjambée au fond", 1080, 1283),
    photo('/photos/terrasse-parasols-clients.webp', "Terrasse animée sous les parasols, passerelle de l'Enjambée en arrière-plan", 1350, 1026),
    photo('/photos/terrasse-clients-sous-parasol.webp', 'Clients attablés sous un parasol, vue sur la Meuse', 1350, 1026),
    photo('/photos/table-dressee-terrasse.webp', 'Table dressée, verres et couverts, sur la terrasse', 1080, 649),
    photo('/photos/spritz-terrasse.webp', 'Deux cocktails de type spritz sur une table de terrasse, bord de Meuse flou', 1200, 855),
    photo('/photos/spritz-gros-plan.webp', 'Gros plan de deux cocktails sur une table de terrasse', 1350, 1026),
    photo('/photos/terrasse-cocktail.webp', 'Une cliente attablée avec un cocktail sur la terrasse du bateau', 1080, 1283),
    photo('/photos/vue-pont-cocktail.webp', 'Un cocktail tenu face au pont de Jambes et à la Meuse', 1080, 1283),
    photo('/photos/salle-restaurant.webp', 'La salle du restaurant, pont intermédiaire : tables et baies vitrées sur la Meuse', 1800, 962),
    photo('/photos/table-champagne-salle.webp', 'Table ronde dressée avec seau à champagne dans la salle du bateau', 1200, 855),
    photo('/photos/salle-reunion.webp', 'La salle du pont inférieur et sa longue table', 1800, 962),
    photo('/photos/salle-privatisation.webp', 'La salle de privatisation du pont inférieur, table dressée', 1800, 962),
    photo('/photos/ponton-nuit.webp', 'Le bateau BelRive de nuit sur la Meuse', 1800, 1013),
    photo('/photos/feux-artifice-namur.webp', "Feux d'artifice au-dessus de la Meuse, Namur de nuit", 1300, 1300),
  ],
  valeurs: [
    'Authenticité des produits',
    'Produits locaux et de saison',
    'Cuisine traditionnelle, touche de modernité',
    'Un bateau, trois ponts, la Meuse',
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

/** Horaires lisibles : service (midi, soir) ou la note ; les heures du dossier sont inconnues, on ne les affiche pas. */
export const horaireTexte = (h: Horaire) =>
  h.creneaux.length ? h.creneaux.map((c) => (c.ouverture < '16:00' ? 'midi' : 'soir')).join(', ') : h.note || 'fermé';

/** Téléphone pour href="tel:" (sans espaces). */
export const telHref = (r: Restaurant = site) => `tel:${r.telephone.replace(/\s+/g, '')}`;

/** Téléphone au format belge lisible (le dossier donne 081/61 57 95). */
export const telAffiche = '081 61 57 95';

/* ───────── Données propres au gabarit « Marée » (chaque donnée non prouvée par le dossier porte son drapeau) ───────── */

export interface PointPlan { numero: number; nom: string; detail: string; x: number; y: number; placeholder: boolean }
export interface Regle { texte: string; placeholder: boolean }
export interface Service { jour: Jour; debut: string; fin: string; nom: 'midi' | 'soir' }
export interface Pont { numero: number; nom: string; role: string; detail: string; photo: string }

/** Les jours (jeudi à samedi soir, dimanche midi) viennent du site actuel ; les heures sont inconnues : illustratives. */
export const horairesPlaceholder = true;
/** Coordonnées GPS absentes du dossier : point approximatif, illustratif. */
export const geoPlaceholder = true;

/** Trois univers sous le nom : tous trois dans le dossier (terrasse, bateau à trois ponts, traiteur). */
export const univers = [
  { mot: 'terrasse', placeholder: false },
  { mot: 'trois ponts', placeholder: false },
  { mot: 'traiteur', placeholder: false },
];

/** Le bateau, du pont inférieur au pont supérieur (site actuel). */
export const ponts: Pont[] = [
  { numero: 3, nom: 'Pont supérieur', role: 'La terrasse', detail: 'Sous toile tendue et parasols, face à la Meuse et à la passerelle de l’Enjambée.', photo: '/photos/pont-superieur-terrasse.webp' },
  { numero: 2, nom: 'Pont intermédiaire', role: 'Le restaurant', detail: 'La salle aux baies vitrées sur la Meuse : plus de 44 couverts à table.', photo: '/photos/salle-restaurant.webp' },
  { numero: 1, nom: 'Pont inférieur', role: 'La salle de réunion', detail: 'Jusqu’à 24 personnes, pour une réunion, un repas d’entreprise ou une privatisation.', photo: '/photos/salle-reunion.webp' },
];

/** Bon à savoir : tout vient du dossier (carte, site actuel). */
export const regles: Regle[] = [
  { texte: "Menu servi à toute la table dès 6 couverts", placeholder: false },
  { texte: 'Prix TTC', placeholder: false },
  { texte: 'Parking Interparking Confluence, 670 places', placeholder: false },
  { texte: 'Privatisation : 100 à 150 personnes au total', placeholder: false },
  { texte: 'Réveillon du 31 décembre : 4 services, 68 €', placeholder: false },
  { texte: 'Traiteur des fêtes', placeholder: false },
];

/** Plan schématique du quai : la Meuse, la passerelle de l'Enjambée et la Citadelle sont réelles, le tracé et les
 *  positions sont simplifiés (illustratifs). Coordonnées en % de la boîte du SVG. */
export const plan: PointPlan[] = [
  { numero: 1, nom: 'Côté Meuse, bateau BelRive', detail: 'Quai des Chasseurs Ardennais 3, 5000 Namur', x: 50, y: 56, placeholder: false },
  { numero: 2, nom: 'Interparking Confluence', detail: '670 places, sortie niveau -1 « sortir Meuse »', x: 30, y: 74, placeholder: false },
  { numero: 3, nom: "Passerelle de l'Enjambée", detail: 'le restaurant est à son pied', x: 62, y: 20, placeholder: false },
  { numero: 4, nom: 'Citadelle de Namur', detail: 'en surplomb du quai, visible depuis le pont', x: 14, y: 62, placeholder: false },
];

/** Services (jours réels, heures illustratives) : alimentent la ligne de temps 08h-23h. */
export const services: Service[] = site.horaires.flatMap((h) =>
  h.creneaux.map((c) => ({ jour: h.jour, debut: c.ouverture, fin: c.fermeture, nom: c.ouverture < '16:00' ? 'midi' : 'soir' }) as Service),
);

/** Presse : Paris Match Belgique, 31/07/2024 (citations du dossier). */
export const presse = {
  media: 'Paris Match Belgique',
  date: '31 juillet 2024',
  url: 'https://www.parismatch.be/lifestyle/food/2024/07/31/les-hotspots-de-lete-deux-restaurants-insolites-a-absolument-tester-dans-la-province-de-namur-MPRRGZDR2VDG5BRG6FVLOJLN6M/',
  citations: [
    'Que vous vous installiez sur la terrasse ou dans le restaurant intérieur, vous y ressentirez une ambiance unique.',
    'Des saveurs traditionnelles sublimées par une petite touche de modernité.',
  ],
};

/** Citation de la terrasse : extrait de Paris Match (réel, sourcé). */
export const citationTerrasse = { texte: presse.citations[0], placeholder: false };

/** Mot du chef, tel qu'affiché sur le site actuel. */
export const motDuChef = {
  texte: "Je suis passionné par l'authenticité des produits. Mes expériences dans de grandes maisons namuroises et bruxelloises me permettent de préserver la nature des aliments et de ne pas les dénaturer.",
  auteur: 'Alexandre Reyns, Chef Alex',
  source: 'site actuel de Côté Meuse',
};

/** Photos libres : aucune (toutes les photos viennent du restaurant). */
export interface PhotoLibre extends Photo { credit: string; source: string }
export const photosLibres: PhotoLibre[] = [];

/** Photo (client ou libre) par chemin. */
export function photoAny(src: string): Photo {
  return site.photos.find((x) => x.src === src) ?? photosLibres.find((x) => x.src === src) ?? (() => { throw new Error(`Photo inconnue : ${src}`); })();
}
