// Tout le contenu du gabarit « Velours » vit ici. Source : data/restaurants/de-vous-a-nous/dossier.md et donnees.json.
// Une donnée, un drapeau : `placeholder: true` ne vaut que pour le champ qu'il accompagne. Toute sous-donnée non prouvée
// par le dossier porte son propre drapeau et une marque visible là où elle s'affiche.

export type Jour = 'lundi' | 'mardi' | 'mercredi' | 'jeudi' | 'vendredi' | 'samedi' | 'dimanche';

export interface Creneau { ouverture: string; fermeture: string } // 'HH:MM'
export interface Horaire { jour: Jour; creneaux: Creneau[]; note?: string } // creneaux vide = fermé
export interface Plat { nom: string; description: string; prix: string | null; placeholder: boolean; descriptionPlaceholder?: boolean }
export interface Categorie { categorie: string; plats: Plat[] }
export interface Menu { nom: string; prix: string; description: string; placeholder: boolean; etiquette: string }
export interface Membre { nom: string; role: string; photo?: string; placeholder: boolean; rolePlaceholder?: boolean; bio?: string[]; bioPlaceholder?: boolean }
export interface Avis { texte: string; auteur: string; source: string; date: string; note?: number; placeholder: boolean; url?: string }
export interface Photo { src: string; alt: string; largeur: number; hauteur: number; placeholder: boolean }
export interface Reseau { nom: string; url: string }
/** Chiffre monumental d'un chapitre : seulement des nombres prouvés par le dossier (preuve citée). */
export interface Chiffre { valeur: number; libelle: string; sousLibelle?: string; preuve: string; placeholder: false }
export interface Distinction { nom: string; detail: string; url: string; placeholder: boolean }
export interface Offre { nom: string; texte: string; textePlaceholder: boolean; photo: string }

export interface Restaurant {
  slug: string;
  nom: string;
  baseline: string;
  baselinePlaceholder: boolean;
  description: string; // meta description par défaut (50 à 160 caractères)
  url: string; // site actuel du client
  typeCuisine: string; // schema.org servesCuisine
  adresse: { rue: string; numero: string; cp: string; commune: string; pays: string };
  geo: { lat: number; lon: number };
  telephone: string; // format international
  email: { valeur: string; placeholder: boolean };
  reservation: { outil: string; url: string | null; note: string; notePlaceholder: boolean };
  horaires: Horaire[];
  reseaux: Reseau[];
  carte: Categorie[];
  menus: Menu[];
  histoire: string[]; // un paragraphe par entrée
  equipe: Membre[];
  avis: Avis[];
  photos: Photo[];
  valeurs: string[];
  chiffres: { services: Chiffre; prix: Chiffre; chefs: Chiffre; ouverture: Chiffre }; // clés du gabarit : chefs = année d'installation, ouverture = groupes (carte de clôture)
  distinctions: Distinction[];
  citation: Avis;
  privatisation: { intro: string; offres: Offre[] };
  
}

const photo = (src: string, alt: string, largeur: number, hauteur: number, placeholder = false): Photo => ({ src, alt, largeur, hauteur, placeholder });
const plat = (nom: string, description: string, prix: string | null): Plat => ({ nom, description, prix, placeholder: false });

export const site: Restaurant = {
  slug: 'de-vous-a-nous',
  nom: 'De Vous à Nous',
  // Baseline inconnue (donnees.json : null) : formule déduite des faits du dossier, marquée illustrative.
  baseline: 'Cuisine française de saison, dans une villa entourée de verdure.',
  baselinePlaceholder: true,
  description:
    'De Vous à Nous, restaurant du chef François Duvivier à Montigny-le-Tilleul : cuisine française, Menu Dégustation dès 45 €, terrasse.',
  url: 'https://restaurantdevousanous.be',
  typeCuisine: 'Cuisine française',
  adresse: { rue: 'Rue de Grand Bry', numero: '42', cp: '6110', commune: 'Montigny-le-Tilleul', pays: 'BE' },
  geo: { lat: 50.3646459, lon: 4.3645572 },
  telephone: '+32 71 47 47 03',
  email: { valeur: 'restaurantdevousanous@yahoo.fr', placeholder: false }, // visible sur le site actuel
  reservation: {
    outil: 'RestoBookings',
    url: null, // le site actuel mentionne RestoBookings sans lien exploitable : réservation par téléphone
    note: 'Le plus simple : appelez le restaurant.',
    notePlaceholder: true,
  },
  // Site actuel : fermé lundi, mardi, samedi midi et dimanche soir. Créneaux horaires : Restaurant Guru, à confirmer.
  horaires: [
    { jour: 'lundi', creneaux: [], note: 'fermé' },
    { jour: 'mardi', creneaux: [], note: 'fermé' },
    { jour: 'mercredi', creneaux: [{ ouverture: '12:00', fermeture: '14:00' }, { ouverture: '19:00', fermeture: '21:00' }] },
    { jour: 'jeudi', creneaux: [{ ouverture: '12:00', fermeture: '14:00' }, { ouverture: '19:00', fermeture: '21:00' }] },
    { jour: 'vendredi', creneaux: [{ ouverture: '12:00', fermeture: '14:00' }, { ouverture: '19:00', fermeture: '21:00' }] },
    { jour: 'samedi', creneaux: [{ ouverture: '19:00', fermeture: '21:00' }], note: 'fermé le midi' },
    { jour: 'dimanche', creneaux: [{ ouverture: '12:00', fermeture: '14:00' }], note: 'fermé le soir' },
  ],
  reseaux: [{ nom: 'Facebook', url: 'https://www.facebook.com/pages/De-Vous-A-Nous/1677848235798758' }],
  carte: [
    {
      categorie: 'Menu Dégustation',
      plats: [
        plat('Entrée', 'Foie gras de canard au torchon, œuf parfait, Saint-Jacques ou ravioles de faisan. Une entrée à 45 €, deux à 52 €.', null),
        plat('Plat', 'Filet de biche (+4 €) ou bar de ligne.', null),
        plat('Dessert', 'Poire façon tiramisu ou fromages affinés.', null),
      ],
    },
    {
      categorie: 'Suppléments et vins',
      plats: [
        plat('Filet de biche', 'à la place du bar de ligne', '+4 €'),
        plat('Fromages à la place du dessert', 'à préciser en début de repas ; +16 € avec la sélection de vins', '+12 €'),
        plat('Sélection de vins, une entrée', '', '22 €'),
        plat('Sélection de vins, deux entrées', '', '27 €'),
      ],
    },
    {
      categorie: 'Entrées, suggestions',
      plats: [
        plat('Foie gras de canard au torchon maison', "Chutney ananas et mangue, tuile de pain d'épices, brioche", '26 €'),
        plat("L'œuf parfait", 'Topinambour crémeux et croustillant, jus de volaille corsé, noisettes torréfiées, guanciale frit', '24 €'),
        plat('Noix de Saint-Jacques rôties', "Crudités de fenouil, gel d'orange, huile d'olive « Oro Siciliano »", '29 €'),
        plat('Ravioles ouvertes de faisan', 'Émulsion au vin jaune, mousseline de butternut, châtaignes', '28 €'),
        plat('Langoustines snackées', 'Baume de panais, courgettes, beurre mousseux', '32 €'),
      ],
    },
    {
      categorie: 'Plats, suggestions',
      plats: [
        plat('Filet de biche', 'Jus de gibier, mousseline de céleri-rave, cromesquis de pommes de terre', '40 €'),
        plat('Bar de ligne', 'Sommités de chou-fleur, crémeux de châtaignes, jus de coquillages', '34 €'),
        plat('Turbot', 'Tombée d’épinards et pommes de terre, composition végétale de saison, beurre noisette', '34 €'),
        plat('Filet pur de bœuf Holstein', 'Caviar d’aubergine, polenta aux tomates confites, jus réduit au porto', '38 €'),
        plat('Ris de veau', 'Écrasé de pommes de terre, artichauts, jus corsé', '36 €'),
      ],
    },
  ],
  menus: [
    { nom: 'Menu Dégustation, une entrée', prix: '45 €', etiquette: '3 services, sans les vins', description: 'Une entrée, un plat et un dessert, à choisir dans la carte du menu.', placeholder: false },
    { nom: 'Menu Dégustation, deux entrées', prix: '52 €', etiquette: '4 services, sans les vins', description: 'Les mêmes choix, avec une seconde entrée.', placeholder: false },
    { nom: 'Sélection de vins', prix: '22 €', etiquette: "Accord vins, avec une entrée", description: 'Une sélection de vins accompagne le menu : 22 € avec une entrée, 27 € avec deux entrées.', placeholder: false },
  ],
  histoire: [
    "François Duvivier est installé à Montigny-le-Tilleul depuis 2005. Chef-patron, il a obtenu son diplôme de cuisine à l'Institut Notre-Dame de Fleurus en 2000.",
    'Sa cuisine est française et suit les marchandises : les produits frais arrivent de Rungis-Paris et la carte change selon leur disponibilité.',
    "Le restaurant occupe une villa entourée de verdure, rue de Grand Bry. À l'intérieur, une salle à la grande fresque florale et une autre aux murs sombres et au parquet ; dehors, une terrasse pavée sous parasols, avec vigne et olivier.",
  ],
  equipe: [{ nom: 'François Duvivier', role: 'Chef-patron', placeholder: false }],
  citation: {
    // Extrait Google relayé par Restaurant Guru (dossier.md), non confirmé à la source : marqué.
    texte: 'Merveilleux moments de découverte culinaire au restaurant De Vous à Nous.',
    auteur: 'Un client',
    source: 'Avis Google, relayé par Restaurant Guru',
    date: '',
    placeholder: true,
  },
  avis: [],
  chiffres: {
    services: { valeur: 3, libelle: 'services', sousLibelle: 'entrée, plat et dessert, à choisir dans la carte du Menu Dégustation', preuve: 'donnees.json, menus', placeholder: false },
    prix: { valeur: 45, libelle: 'euros', sousLibelle: 'le Menu Dégustation avec une entrée, 52 € avec deux', preuve: 'donnees.json, menus', placeholder: false },
    chefs: { valeur: 2005, libelle: "année d'installation", sousLibelle: 'François Duvivier, chef-patron, à Montigny-le-Tilleul', preuve: 'dossier.md, identité (site actuel)', placeholder: false },
    ouverture: { valeur: 40, libelle: 'personnes', sousLibelle: "La maison reçoit les groupes jusqu'à 40 personnes", preuve: 'dossier.md, pratique (site actuel)', placeholder: false },
  },
  distinctions: [
    { nom: 'Guide MICHELIN', detail: 'Bib Gourmand, édition belge 2024 (à confirmer)', url: 'https://guide.michelin.com/jp/en/hainaut/montigny-le-tilleul/restaurant/de-vous-a-nous', placeholder: true },
    { nom: 'Gault&Millau', detail: '13,5/20 (à confirmer)', url: 'https://be.gaultmillau.com/restaurants/de-vous-a-nous?locale=fr-BE', placeholder: true },
  ],
  privatisation: {
    intro: "La maison reçoit les groupes jusqu'à 40 personnes, en salle comme en terrasse.",
    offres: [
      { nom: 'La salle à la fresque', texte: 'La grande salle aux tables en bois, devant la fresque florale, pour un repas de famille ou d’entreprise.', textePlaceholder: true, photo: '/photos/off-salle.webp' },
      { nom: 'La salle au parquet', texte: 'Une salle plus feutrée, murs sombres et parquet, pour un groupe plus restreint.', textePlaceholder: true, photo: '/photos/off-veranda.webp' },
      { nom: 'La terrasse', texte: 'La terrasse pavée sous parasols, avec la vigne et l’olivier, aux beaux jours.', textePlaceholder: true, photo: '/photos/off-terrasse.webp' },
    ],
  },
  photos: [
    photo('/photos/hero-salle.webp', 'Salle du restaurant : grande fresque florale murale et tables en bois', 1320, 880),
    photo('/photos/hero-salle-960.webp', 'Salle du restaurant : grande fresque florale murale et tables en bois', 960, 640),
    photo('/photos/chap-foie-gras-1200.webp', 'Plat dressé : foie gras, sauce betterave et légumes', 1200, 1200),
    photo('/photos/chap-salle-1200.webp', 'Salle au parquet et aux murs sombres en lattes, tables dressées', 1200, 963),
    photo('/photos/chap-facade-1200.webp', 'Façade du restaurant, allée gravillonnée et haies sous un ciel bleu', 768, 768),
    photo('/photos/chef-main-nb.webp', 'Main d’un cuisinier qui dresse une assiette creuse, en noir et blanc', 1000, 1333),
    photo('/photos/chef-main-nb-700.webp', 'Main d’un cuisinier qui dresse une assiette creuse, en noir et blanc', 700, 933),
    photo('/photos/gal-foie-gras-nb.webp', 'Foie gras poêlé, oignon et fruits rouges, en noir et blanc', 900, 600),
    photo('/photos/gal-poitrine-nb.webp', 'Poitrine rôtie, radis et pousses, en noir et blanc', 900, 600),
    photo('/photos/gal-dessus-nb.webp', 'Plat vu du dessus sur une table en bois, en noir et blanc', 900, 600),
    photo('/photos/gal-fresque-nb.webp', 'Table et fauteuils devant la fresque florale, en noir et blanc', 900, 600),
    photo('/photos/gal-vigne-nb.webp', 'Terrasse ombragée, tables en bois sous la vigne, en noir et blanc', 900, 600),
    photo('/photos/tri-viande.webp', 'Plat dressé : tranches de viande, carottes, radis et herbes', 800, 1200),
    photo('/photos/tri-vert.webp', 'Plat dressé : sphère verte, riz, éléments noirs et radis', 800, 1200),
    photo('/photos/tri-gibier.webp', 'Plat dressé : viande rouge, gaufre et chou de Bruxelles', 667, 1000),
    photo('/photos/off-salle.webp', 'Table en bois et fauteuils devant la fresque florale', 1200, 800),
    photo('/photos/off-veranda.webp', 'Table ronde dressée près des stores, fauteuils bruns', 1200, 800),
    photo('/photos/off-terrasse.webp', 'Terrasse pavée, parasols, olivier et tables dressées', 1153, 768),
    photo('/photos/terrasse-fontaine.webp', 'Coin de terrasse : chaise en bois, bassin de pierre et vigne', 1151, 768),
  ],
  valeurs: ['Produits frais de Rungis-Paris', 'Une carte qui suit les marchandises', 'Cuisine française'],
};

/** Photo par chemin (erreur explicite si le chemin n'existe pas : un gabarit ne doit pas pointer dans le vide). */
export function photoDe(src: string): Photo {
  const p = site.photos.find((x) => x.src === src);
  if (!p) throw new Error(`Photo inconnue dans site.ts : ${src}`);
  return p;
}

/** Adresse sur une ligne. */
export const adresseLigne = (r: Restaurant = site) => `${r.adresse.rue} ${r.adresse.numero}, ${r.adresse.cp} ${r.adresse.commune}`;

/** '12:00' -> '12 h', '19:30' -> '19 h 30' (typographie française). */
export const heureFr = (t: string) => { const [h, m] = t.split(':'); return m === '00' ? `${Number(h)} h` : `${Number(h)} h ${m}`; };

/** Horaires lisibles : '12:00 à 14:00, 19:00 à 21:00' ou la note. */
export const horaireTexte = (h: Horaire) =>
  h.creneaux.length ? h.creneaux.map((c) => `${heureFr(c.ouverture)} à ${heureFr(c.fermeture)}`).join(', ') : h.note || 'fermé';

/** Les 3 lignes d'horaires de la carte de clôture : midis, soirs, fermetures (calculées, jamais écrites en dur). */
export function horairesResume(r: Restaurant = site): { libelle: string; valeur: string }[] {
  const liste = (xs: string[]) => (xs.length > 1 ? `${xs.slice(0, -1).join(', ')} et ${xs[xs.length - 1]}` : xs[0] ?? '');
  const a = (h: Horaire, soir: boolean) => h.creneaux.find((c) => (c.ouverture >= '17:00') === soir);
  const midis = r.horaires.filter((h) => a(h, false));
  const soirs = r.horaires.filter((h) => a(h, true));
  const fermes = r.horaires.filter((h) => !h.creneaux.length).map((h) => h.jour);
  const partiels = [
    ...r.horaires.filter((h) => h.creneaux.length && !a(h, false)).map((h) => `${h.jour} midi`),
    ...r.horaires.filter((h) => h.creneaux.length && !a(h, true)).map((h) => `${h.jour} soir`),
  ];
  const plage = (h?: Creneau) => (h ? `${heureFr(h.ouverture)} à ${heureFr(h.fermeture)}` : '');
  return [
    { libelle: 'Le midi', valeur: `${liste(midis.map((h) => h.jour))}, ${plage(a(midis[0], false))}` },
    { libelle: 'Le soir', valeur: `${liste(soirs.map((h) => h.jour))}, ${plage(a(soirs[0], true))}` },
    { libelle: 'Fermé', valeur: liste([...fermes, ...partiels]) },
  ];
}

/** Téléphone pour href="tel:" (sans espaces). */
export const telHref = (r: Restaurant = site) => `tel:${r.telephone.replace(/\s+/g, '')}`;

/** Phase 2 : horaires sérialisés pour l'indicateur « ouvert maintenant » (calculé dans le navigateur, heure de Bruxelles).
 *  Même source que l'affichage (site.horaires, à confirmer) : rien d'écrit en dur côté script. */
export const horairesJson = (r: Restaurant = site) =>
  JSON.stringify(r.horaires.map((h) => ({ jour: h.jour, creneaux: h.creneaux.map((c) => [c.ouverture, c.fermeture]) })));
