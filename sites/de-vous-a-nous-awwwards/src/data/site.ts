// Hypothèses (miroir de ETAT.md) :
// - Horaires : le dossier donne « fermé lundi, mardi, samedi midi, dimanche soir » (bloc Info du site actuel) et des
//   plages Restaurant Guru « à confirmer » (mer-ven 12-14 et 19-21, sam 19-21, dim 12-14). On les affiche telles quelles,
//   avec la mention « à confirmer par téléphone » : `horairesIllustratifs: true`.
// - Aucun avis, aucune note, aucune distinction (Michelin, Gault&Millau) : non prouvés par le site client, donc absents.
// - Réservation : aucun lien client (RestoBookings mentionné sans URL) : téléphone et e-mail seulement.
// - Baseline « Cuisine française de chef » : formulation neutre d'après `type_cuisine` ; `placeholder: true`.
// - Aucun plat fictif : carte et menu viennent de donnees.json (relevé du site actuel, prix « ± » à confirmer).
export const site = {
  nom: 'De Vous à Nous',
  baseline: 'Cuisine française de chef, dans une villa de Montigny-le-Tilleul',
  baselinePlaceholder: true,
  description: 'De Vous à Nous : cuisine française du chef François Duvivier, menu dégustation dès 45 €, villa et terrasse sous la vigne à Montigny-le-Tilleul.',
  typeCuisine: 'Française',
  adresse: { rue: 'Rue de Grand Bry', numero: '42', cp: '6110', commune: 'Montigny-le-Tilleul', pays: 'BE' },
  geo: { lat: 50.3646459, lon: 4.3645572 },
  telephoneLisible: '071 47 47 03',
  telephoneHref: 'tel:+3271474703',
  email: 'restaurantdevousanous@yahoo.fr',
  carteUrl: 'https://www.openstreetmap.org/?mlat=50.3646459&mlon=4.3645572#map=17/50.3646459/4.3645572',
  reservationUrl: null as string | null,
  reseaux: [{ nom: 'Facebook', url: 'https://www.facebook.com/pages/De-Vous-A-Nous/1677848235798758' }],
  paiement: 'Mastercard et Visa',
  groupes: 40,
  credit: 'Photos : De Vous à Nous',
  horairesIllustratifs: true,
} as const;

// Horaires affichés (jour, service). `ouvert: false` = fermé.
export const horaires = [
  { jour: 'Lundi', services: [] as string[] },
  { jour: 'Mardi', services: [] as string[] },
  { jour: 'Mercredi', services: ['12 h à 14 h', '19 h à 21 h'] },
  { jour: 'Jeudi', services: ['12 h à 14 h', '19 h à 21 h'] },
  { jour: 'Vendredi', services: ['12 h à 14 h', '19 h à 21 h'] },
  { jour: 'Samedi', services: ['19 h à 21 h'] },
  { jour: 'Dimanche', services: ['12 h à 14 h'] },
];
export const joursSchema = ['Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] as const;
export const servicesSchema = [
  { jours: ['Wednesday', 'Thursday', 'Friday'], opens: '12:00', closes: '14:00' },
  { jours: ['Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '19:00', closes: '21:00' },
  { jours: ['Sunday'], opens: '12:00', closes: '14:00' },
];

// Menu dégustation : quatre services, deux choix à chaque fois (donnees.json > menus).
export const menu = {
  nom: 'Menu dégustation',
  prix: [
    { label: 'Une entrée, un plat, un dessert', montant: 45 },
    { label: 'Deux entrées, un plat, un dessert', montant: 52 },
  ],
  vins: [
    { label: 'Accord vins avec une entrée', montant: 22 },
    { label: 'Accord vins avec deux entrées', montant: 27 },
  ],
  services: [
    { nom: 'Entrée', a: 'Foie gras de canard au torchon', b: 'Œuf parfait', supplement: null as string | null },
    { nom: 'Seconde entrée', a: 'Noix de Saint-Jacques', b: 'Ravioles de faisan', supplement: 'avec le menu à 52 €' },
    { nom: 'Plat', a: 'Filet de biche', b: 'Bar de ligne', supplement: 'biche : 4 € de supplément' },
    { nom: 'Dessert', a: 'Poire façon tiramisu', b: 'Fromages affinés', supplement: 'fromages : 12 € de supplément' },
  ],
  note: 'Le fromage peut remplacer le dessert : 12 € de supplément, 16 € avec la sélection de vins.',
};

export type Plat = { nom: string; description: string; prix: number; placeholder?: boolean };
export const suggestions: { titre: string; plats: Plat[] }[] = [
  {
    titre: 'Entrées',
    plats: [
      { nom: 'Foie gras de canard au torchon maison', description: 'Chutney ananas et mangue, tuile de pain d’épices, brioche', prix: 26 },
      { nom: 'L’œuf parfait', description: 'Topinambour crémeux et croustillant, jus de volaille corsé, noisettes torréfiées, guanciale frit', prix: 24 },
      { nom: 'Noix de Saint-Jacques rôties', description: 'Crudités de fenouil, gel d’orange, huile d’olive « Oro Siciliano »', prix: 29 },
      { nom: 'Ravioles ouvertes de faisan', description: 'Émulsion au vin jaune, mousseline de butternut, châtaignes', prix: 28 },
      { nom: 'Langoustines snackées', description: 'Baume de panais, courgettes, beurre mousseux', prix: 32 },
    ],
  },
  {
    titre: 'Plats',
    plats: [
      { nom: 'Filet de biche', description: 'Jus de gibier, mousseline de céleri-rave, cromesquis de pommes de terre', prix: 40 },
      { nom: 'Bar de ligne', description: 'Sommités de chou-fleur, crémeux de châtaignes, jus de coquillages', prix: 34 },
      { nom: 'Turbot', description: 'Tombée d’épinards et pommes de terre, composition végétale de saison, beurre noisette', prix: 34 },
      { nom: 'Filet pur de bœuf Holstein', description: 'Caviar d’aubergine, polenta aux tomates confites, jus réduit au porto', prix: 38 },
      { nom: 'Ris de veau', description: 'Écrasé de pommes de terre, artichauts, jus corsé', prix: 36 },
    ],
  },
];

export const chef = { nom: 'François Duvivier', role: 'Chef-patron' };
// Repères de l'histoire : uniquement ce que le site actuel affirme.
export const reperes = [
  { annee: '2000', texte: 'Diplôme de cuisine à l’Institut Notre-Dame de Fleurus.' },
  { annee: '2005', texte: 'Installation à Montigny-le-Tilleul, rue de Grand Bry.' },
];

export const prix = (n: number) => `${n} €`;
