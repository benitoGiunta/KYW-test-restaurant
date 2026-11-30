// Tout le contenu du site vit ici. Source : data/restaurants/oh-happy-food/ (donnees.json, dossier.md, photos/index.json).
// Oh Happy Food n'est PAS un restaurant : animatrice culinaire (ateliers, teambuilding, stages enfants, traiteur).
// Ni carte, ni salle, ni horaires d'ouverture, ni avis : aucun de ces éléments n'est inventé (le composant ne rend rien).
// Les rares éléments fictifs ou à confirmer sont marqués `placeholder: true` ou « à confirmer ».

export type Jour = 'lundi' | 'mardi' | 'mercredi' | 'jeudi' | 'vendredi' | 'samedi' | 'dimanche';

export interface Creneau { ouverture: string; fermeture: string }
export interface Horaire { jour: Jour; creneaux: Creneau[]; note?: string }
export interface Menu { nom: string; prix: string; description: string; placeholder: boolean }
export interface Membre { nom: string; role: string; photo?: string; placeholder: boolean }
export interface Photo { src: string; alt: string; largeur: number; hauteur: number; placeholder: boolean }
export interface Reseau { nom: string; url: string }

export interface Restaurant {
  slug: string;
  nom: string;
  baseline: string;
  description: string;
  url: string;
  typeCuisine: string;
  adresse: { rue: string; numero: string; cp: string; commune: string; pays: string };
  telephone: string;
  email: { valeur: string; placeholder: boolean };
  reservation: { outil: string; url: string };
  horaires: Horaire[];
  reseaux: Reseau[];
  menus: Menu[];
  histoire: string[];
  equipe: Membre[];
  photos: Photo[];
  valeurs: string[];
}

const photo = (src: string, alt: string, largeur: number, hauteur: number): Photo => ({ src, alt, largeur, hauteur, placeholder: false });

export const site: Restaurant = {
  slug: 'oh-happy-food',
  nom: 'Oh Happy Food',
  baseline: 'Cuisine douce, saine et gourmande.',
  description:
    'Oh Happy Food, ateliers de cuisine, teambuilding culinaire, stages pour enfants et service traiteur à Wépion, près de Namur, avec Gwen.',
  url: 'https://oh-happy-food.odoo.com',
  typeCuisine: 'Cuisine saine de saison, index glycémique bas, sans gluten, sans lactose, végétarien et vegan',
  adresse: { rue: 'Chemin de la Sablonnière', numero: '8', cp: '5100', commune: 'Wépion', pays: 'BE' },
  telephone: '+32 498 57 73 21',
  // Le site actuel affiche gwen@ohhappyfood.be sur la page contact : divergence à confirmer avec Gwen.
  email: { valeur: 'gwen.evrard@gmail.com', placeholder: false },
  reservation: { outil: 'formulaire de contact', url: 'https://oh-happy-food.odoo.com/contactus' },
  // Aucun horaire d'ouverture : activité sur réservation (donnees.json). Aucun créneau n'est publié.
  horaires: (['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'] as Jour[]).map((jour) => ({ jour, creneaux: [] })),
  reseaux: [],
  menus: [
    { nom: 'Teambuilding culinaire', prix: 'à partir de 75 € HTVA par personne', description: 'Atelier cuisine en équipe, sur place ou chez le client.', placeholder: false },
  ],
  histoire: [
    'Gwen, Gwenaëlle Evrard, est namuroise et maman de deux enfants. Elle est formée et certifiée traiteur-restaurateur, et animatrice en centre de vacances.',
    'Oh Happy Food réunit ces deux métiers : cuisiner et transmettre. Ateliers pour les grands, stages pour les enfants, teambuilding et service traiteur.',
    'Sa philosophie tient en une phrase : parce que manger, c’est la santé ! Un repas est aussi une fête, un moment de partage, une façon de respecter soi, les autres et la planète.',
    'Sa cuisine est principalement à index glycémique bas, sans gluten et sans lactose de vache, avec des alternatives végétariennes et vegan. Elle cuisine de saison, avec des super-aliments, évite le gaspillage et favorise le local.',
  ],
  equipe: [{ nom: 'Gwen (Gwenaëlle Evrard)', role: 'fondatrice, animatrice culinaire et traiteur', placeholder: false }],
  photos: [
    photo('/photos/assiette-legumes.webp', 'Assiette de légumes, de fruits et de graines disposés en cercle sur un fond brun', 1280, 1920),
    photo('/photos/salade-composee.webp', 'Salade composée sur une table dressée', 1600, 1067),
    photo('/photos/bol-muesli.webp', 'Bol de muesli, kiwi et pomme', 1600, 1067),
    photo('/photos/salade-penne.webp', 'Salade de pennes aux épinards et aux artichauts', 1600, 1067),
    photo('/photos/tajine.webp', 'Tajine végétarien aux boulettes', 1600, 1600),
    photo('/photos/samoussas.webp', 'Samoussas dorés sur une assiette', 1600, 1600),
    photo('/photos/soupe-coco.webp', 'Verrines de soupe au lait de coco', 1600, 1600),
    photo('/photos/rouleaux.webp', 'Rouleaux de printemps', 1600, 1600),
    photo('/photos/cake-pop.webp', 'Cake pop tenu en main au-dessus d’une assiette bleue', 1600, 1600),
    photo('/photos/atelier-enfants.webp', 'Des enfants préparent des cake pops, on ne voit que leurs mains', 1600, 1600),
    photo('/photos/galette-coeur.webp', 'Galette en forme de cœur', 1600, 1600),
    photo('/photos/mini-muffins.webp', 'Mini-muffins aux pépites sur une grille', 1600, 1600),
    photo('/photos/croissants.webp', 'Croissants apéritifs et fiche recette dessinée à la main', 1600, 1251),
    photo('/photos/cake-pops-chocolat.webp', 'Cake pops au chocolat', 1600, 1600),
    photo('/photos/pancakes.webp', 'Pancakes dans un bocal sur une nappe vichy', 1600, 1600),
    photo('/photos/muffins-bocal.webp', 'Muffins au chocolat dans un bocal', 1600, 1600),
    photo('/photos/tartines-etoile.webp', 'Tartines à la banane découpées en forme d’étoile', 1600, 1600),
    photo('/photos/toasts-animaux.webp', 'Toasts découpés en forme d’animaux sur une assiette fleurie', 1600, 1600),
    photo('/photos/biscuits.webp', 'Cookies et biscuits en forme d’animaux', 1600, 1908),
    photo('/photos/rochers.webp', 'Rochers au chocolat dans un bocal', 1440, 1920),
    photo('/photos/biscuits-coeur.webp', 'Biscuits complets en forme de cœur', 1600, 1600),
    photo('/photos/bandeau-tartines.webp', 'Tartines à la banane sur une assiette fleurie', 1600, 647),
    photo('/photos/ustensiles.webp', 'Fouets, verres et couverts sur une table d’atelier', 1600, 1600),
  ],
  valeurs: [
    'De saison',
    'Anti-gaspillage',
    'Production locale et raisonnée',
    'Majoritairement sans gluten, sans lactose de vache, sans sucre raffiné',
    'Index glycémique bas',
  ],
};

/** Photo par chemin (erreur explicite si le chemin n'existe pas). */
export function photoDe(src: string): Photo {
  const p = site.photos.find((x) => x.src === src);
  if (!p) throw new Error(`Photo inconnue dans site.ts : ${src}`);
  return p;
}

export const adresseLigne = (r: Restaurant = site) => `${r.adresse.rue} ${r.adresse.numero}, ${r.adresse.cp} ${r.adresse.commune}`;
export const telHref = (r: Restaurant = site) => `tel:${r.telephone.replace(/\s+/g, '')}`;

/* ------------------------------------------------------------------------------------------------
   Données propres au concept « Cahier de recettes ».
   ------------------------------------------------------------------------------------------------ */

export interface LigneSommaire { nom: string; prix: string | null; origine?: string; originePlaceholder?: boolean; placeholder: boolean }
export interface CategorieSommaire { categorie: string; note?: string; lignes: LigneSommaire[] }
export interface Partenaire { nom: string; precision: string }

const l = (nom: string, prix: string | null, origine?: string): LigneSommaire => ({ nom, prix, origine, originePlaceholder: false, placeholder: false });

export const cahier = {
  saison: 'saison 2026',
  /** « Au programme » : trois lignes tracées à la main (signature du gabarit). Tout vient de l'agenda du site actuel. */
  programme: {
    tamponDefaut: 'stage 21 et 22 décembre',
    lignes: [
      { service: 'Les mardis', texte: 'Ateliers enfants après l’école' },
      { service: 'Décembre', texte: 'Stage cuisine de fêtes, 6 à 12 ans' },
      { service: 'En équipe', texte: 'Teambuilding dès 8 personnes' },
    ],
    prix: [{ libelle: 'teambuilding', prix: 'dès 75 € HTVA par personne' }],
  },
  /** Sommaire des offres (page « Ateliers »). Aucune donnée inventée : tout vient de /ateliers, /teambuilding, /agenda, /our-services. */
  sommaire: [
    {
      categorie: 'Ateliers culinaires pour adultes',
      note: 'En groupe privé dès 8 personnes. Tablier et matériel fournis.',
      lignes: [
        l('Collations saines', null),
        l('Zéro déchet', null),
        l('Petit déjeuner équilibré', null),
        l('Menu 3 services avec vins ou eaux', null),
      ],
    },
    {
      categorie: 'Teambuilding culinaire',
      note: 'Cuisiner ensemble pour souder une équipe.',
      lignes: [
        l('Atelier chez vous, sur le lieu du client', 'dès 75 €', 'HTVA, par personne'),
        l('Atelier à Wépion ou à La Plante', 'dès 75 €', 'HTVA, par personne'),
      ],
    },
    {
      categorie: 'Pour les enfants de 6 à 12 ans',
      lignes: [
        l('Ateliers extrascolaires, les mardis après l’école', null, 'pour l’asbl Les Epicurieux'),
        l('Stage « Cuisine de fêtes et de partage »', null, 'les 21 et 22 décembre 2026'),
      ],
    },
    {
      categorie: 'Service traiteur',
      lignes: [l('Formules famille', null), l('Lunchs d’entreprise', null)],
    },
  ] as CategorieSommaire[],
  /** Noms lus sur les logos affichés par le site actuel (aucune précision sur la nature du partenariat). */
  partenaires: [
    { nom: 'Paysans Artisans', precision: 'logo affiché sur le site actuel, nom à confirmer' },
    { nom: 'Notre-Dame au Bois', precision: 'fraises de Wépion, nom lu sur un logo, à confirmer' },
    { nom: 'Jardin animé', precision: 'logo affiché sur le site actuel, nom à confirmer' },
  ] as Partenaire[],
  postale: {
    titre: 'Un mot de Gwen',
    signataire: 'Gwen',
    lignes: [
      'Parce que manger, c’est la santé !',
      'Un repas est une fête, un moment de partage.',
      'On cuisine de saison, on évite le gaspillage, et on respecte soi, les autres et la planète.',
    ],
  },
  /** Page « Traiteur » : seulement ce que le site actuel annonce. Aucun prix de plat ni procédure inventée. */
  traiteur: [
    { nom: 'Formules famille', prix: 'prix à demander', description: 'Service traiteur pour les repas de famille.' },
    { nom: 'Lunchs d’entreprise', prix: 'prix à demander', description: 'Service traiteur pour les équipes en entreprise.' },
  ],
};
