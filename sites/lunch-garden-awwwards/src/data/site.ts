// Données du site Lunch Garden Jambes, issues de data/restaurants/lunch-garden/donnees.json et dossier.md (recherche du 18/12/2026).
// HYPOTHÈSES (voir RAPPORT.md) :
// 1. L'adresse BCE de restaurants.json est le siège de Zaventem ; la maquette est centrée sur le restaurant de Jambes (Namur), seul établissement namurois listé par le site de la marque.
// 2. Le téléphone est celui du site (0490/47.59.25) ; un annuaire tiers donne le 081 30 97 72 (à confirmer, non affiché).
// 3. Aucun prix n'est inventé : les plats sans prix connu affichent « prix en restaurant ». Aucun champ `placeholder: true` n'est utilisé ici,
//    sauf mention contraire dans le champ lui-même.
// 4. Les photos viennent du site de la marque (CDN Sanity), pas du restaurant de Jambes : crédit « photos : Lunch Garden », jamais présentées comme l'équipe de Jambes.

export const site = {
  name: 'Lunch Garden',
  baseline: 'Daar vinden we elkaar.',
  baselineFr: 'Là où l’on se retrouve.',
  ville: 'Jambes (Namur)',
  url: 'https://kyw-test-restaurant.vercel.app',
  description: 'Lunch Garden à Jambes : brasserie familiale belge, ouverte tous les jours de 8 h 30 à 21 h 30. Classiques belges, buffets, menu enfants, parking gratuit.',
  telephone: '0490 47 59 25',
  telephoneHref: '+32490475925',
  email: 'info@lunchgarden.be',
  siteClient: 'https://www.lunchgarden.be',
  groupesUrl: 'https://www.lunchgarden.be/nl/groepen',
  facebook: 'https://www.facebook.com/lunchgarden.be',
  instagram: 'https://www.instagram.com/lunch.garden/',
  plan: 'https://www.google.com/maps/search/?api=1&query=Avenue+Prince+de+Li%C3%A8ge+57+5100+Jambes',
  nombreRestaurants: 42,
} as const;

export const adresse = { rue: 'Avenue Prince de Liège', numero: '57', cp: '5100', commune: 'Jambes (Namur)', geo: { lat: 50.4633, lon: 4.88917 } } as const;

export const horaires = {
  ouverture: 8.5,
  fermeture: 21.5,
  texte: '8 h 30 à 21 h 30',
  jours: ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'],
  feries: [
    { jour: '24 décembre', plage: '8 h 30 à 15 h 30' },
    { jour: '25 décembre', plage: 'Fermé' },
    { jour: '31 décembre', plage: '8 h 30 à 15 h 30' },
    { jour: '1er janvier', plage: '11 h à 20 h' },
  ],
} as const;

/** Horaires exceptionnels (mois, jour) : heures décimales, ou null si fermé. Source : donnees.json, horaires_feestdagen. */
const EXCEPTIONS: Record<string, [number, number] | null> = {
  '12-24': [8.5, 15.5], '12-25': null, '12-31': [8.5, 15.5], '1-1': [11, 20],
};
/** Plage d'ouverture d'un jour civil (mois 1-12), null si fermé. */
export function plageDuJour(mois: number, jour: number): [number, number] | null {
  const k = `${mois}-${jour}`;
  return k in EXCEPTIONS ? EXCEPTIONS[k] : [horaires.ouverture, horaires.fermeture];
}

export const equipements = [
  'Parking gratuit',
  'Accès PMR',
  'Wifi',
  'Aire de jeux pour les enfants',
  'Vente à emporter',
  'Adapté aux familles',
] as const;

export type Plat = { nom: string; description: string; prix?: string; note?: string };
export type Categorie = { id: string; titre: string; origine: string; quand: string; intro: string; plats: Plat[] };

const enRestaurant = 'prix en restaurant';

export const carte: Categorie[] = [
  {
    id: 'ontbijt', titre: 'Petit-déjeuner', origine: 'Ontbijt', quand: 'Dès 8 h 30',
    intro: 'Le « Goedemorgen » de la maison : un petit-déjeuner pour emporter, ou le temps de s’asseoir.',
    plats: [
      { nom: 'Express Deal', description: 'Ontbijtkoek et boisson chaude.', note: enRestaurant },
      { nom: 'Breakfast Deal', description: 'Ontbijtkoek, boisson chaude, petit pain, beurre et une garniture au choix.', note: enRestaurant },
      { nom: 'Breakfast Combo', description: 'Ontbijtkoek, boisson chaude, petit pain, beurre, deux garnitures, jus de fruit et yaourt.', note: enRestaurant },
      { nom: 'Verwenontbijt', description: 'Le dimanche : buffet de petit-déjeuner à volonté, viennoiseries, pancakes, œufs, lard, salades, bulles. Disponibilité à confirmer par restaurant.', prix: '18,99 €', note: 'enfants jusqu’à 12 ans : 6,99 €' },
    ],
  },
  {
    id: 'lunch', titre: 'Lunch et dîner', origine: 'Lunch & Diner', quand: 'Midi et soir',
    intro: 'Des plats frais du jour, du grill aux salades, des pâtes au wok. Le menu avantage transforme tout plat en formule : +3 € avec le salad bar ou le dessert, +6 € avec les deux.',
    plats: [
      { nom: 'Rumsteak belge blanc-bleu', description: 'Sauce au choix.', note: enRestaurant },
      { nom: 'Filet de poulet', description: 'Sauce au choix.', note: enRestaurant },
      { nom: 'Steak haché', description: 'Sauce au choix.', note: enRestaurant },
      { nom: 'Salad bar', description: 'Selon disponibilité du restaurant.', note: enRestaurant },
      { nom: 'Salade de chèvre et pommes', description: 'Végétarien.', note: enRestaurant },
      { nom: 'Spaghetti bolognaise', description: 'Pâtes.', note: enRestaurant },
      { nom: 'Wok de scampis', description: 'Wok, selon l’offre locale.', note: enRestaurant },
      { nom: 'Wok de tofu', description: 'Végétarien, selon l’offre locale.', note: enRestaurant },
    ],
  },
  {
    id: 'classiques', titre: 'Classiques belges', origine: 'Belgische klassiekers', quand: 'Midi et soir',
    intro: 'Les plats que l’on reconnaît à la première bouchée.',
    plats: [
      { nom: 'Hamrolletjes met witloof', description: 'Rouleaux de jambon et chicons.', note: enRestaurant },
      { nom: 'Vol-au-vent', description: 'Le grand classique.', note: enRestaurant },
      { nom: 'Balletjes in tomatensaus', description: 'Boulettes sauce tomate, avec des frites.', note: enRestaurant },
      { nom: 'Zeesteak, sauce tartare', description: 'Poisson de mer, sauce tartare.', note: enRestaurant },
      { nom: 'Moules', description: 'En saison.', note: enRestaurant },
    ],
  },
  {
    id: 'teatime', titre: 'Tea time', origine: 'Tea Time', quand: '14 h 30 à 17 h',
    intro: 'Pannenkoeken faites maison, buffet de desserts, café.',
    plats: [
      { nom: 'Pannenkoeken', description: 'Crêpe fraîche maison : sucre, miel, chocolat, confiture, pâte de spéculoos, chantilly, ou fraises belges en saison.', note: enRestaurant },
      { nom: 'Buffet de desserts', description: 'Mousses maison, pâtisseries du jour.', note: enRestaurant },
    ],
  },
  {
    id: 'kids', titre: 'Kids', origine: 'Kids', quand: 'Toute la journée',
    intro: 'Le menu enfant jusqu’à 12 ans : un plat, des légumes, un accompagnement à volonté et un dessert.',
    plats: [
      { nom: 'Kids Menu', description: 'Boulettes, vol-au-vent, spaghetti, filet de poulet, hamburger, bâtonnets de poisson ou nuggets.', prix: '6,99 €' },
    ],
  },
];

export type Deal = { nom: string; quand: string; prix: string; precision: string };
export const deals: Deal[] = [
  { nom: 'Dinsdag Deal', quand: 'Chaque mardi dès 17 h', prix: '9,99 €', precision: 'Scampi diabolique.' },
  { nom: 'Student Deal', quand: 'Tous les jours', prix: '9,99 €', precision: 'Un plat et une boisson, pour les moins de 28 ans, sur présentation de la carte étudiant.' },
  { nom: 'Kids Avonden', quand: 'Mercredi et dimanche dès 17 h', prix: '3,50 €', precision: 'Au lieu de 6,99 €, par tranche d’achat de 15 €.' },
];

/** La journée, du premier café au dernier plateau : les faits datés du site, rien d’autre. */
export const journee = [
  { heure: '8 h 30', titre: 'Ontbijt', texte: 'Express Deal, Breakfast Deal, Breakfast Combo. Le dimanche, buffet de petit-déjeuner à volonté à 18,99 €, 6,99 € pour les enfants.' },
  { heure: 'Midi et soir', titre: 'Lunch et dîner', texte: 'Grill, salades, pâtes et wok, et les classiques belges : vol-au-vent, boulettes sauce tomate, hamrolletjes met witloof.' },
  { heure: '14 h 30', titre: 'Tea time', texte: 'Pannenkoeken maison jusqu’à 17 h, buffet de desserts, café.' },
  { heure: '17 h', titre: 'Les soirs de deal', texte: 'Le mardi, scampi diabolique à 9,99 €. Le mercredi et le dimanche, le menu enfant à 3,50 € au lieu de 6,99 €.' },
] as const;

export const histoire = [
  { annee: '1966', texte: 'La chaîne naît sous le nom « Resto GB », dans le groupe GIB.' },
  { annee: '1993', texte: 'Elle prend le nom de Lunch Garden.' },
  { annee: '2025', texte: 'Après un dépôt de bilan en janvier, une reprise partielle par CIM Capital (à confirmer).' },
] as const;

export const valeurs = ['Respect', 'Esprit d’entreprise', 'Esprit d’équipe', 'Engagement', 'Évolution', 'Qualité'] as const;
