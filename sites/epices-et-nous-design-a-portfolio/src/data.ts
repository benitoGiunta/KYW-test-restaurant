// Faits repris de data/restaurants/epices-et-nous/donnees.json et dossier.md (relevé du 20/11/2026).
export const resto = {
  nom: 'Épices & Nous',
  telephone: '+32 81 31 32 24',
  telLien: 'tel:+3281313224',
  reservation: 'https://www.epicesetnous.com/reservations',
  facebook: 'https://www.facebook.com/epices.et.nous/',
  adresse: { rue: 'Chaussée de Marche 561', cp: '5101', commune: 'Erpent (Namur)' },
  carteUrl: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Épices & Nous, Chaussée de Marche 561, 5101 Erpent'),
};

// Index 0 = dimanche (Date.getDay()).
export const semaine: { jour: string; services: [string, string][] }[] = [
  { jour: 'dimanche', services: [] },
  { jour: 'lundi', services: [] },
  { jour: 'mardi', services: [['12:00', '13:45'], ['19:00', '20:30']] },
  { jour: 'mercredi', services: [['12:00', '13:45'], ['19:00', '20:30']] },
  { jour: 'jeudi', services: [['12:00', '13:45'], ['19:00', '20:30']] },
  { jour: 'vendredi', services: [['12:00', '13:45'], ['19:00', '20:30']] },
  { jour: 'samedi', services: [['19:00', '20:30']] },
];
// Ordre d'affichage lundi → dimanche.
export const semaineAffichage = [1, 2, 3, 4, 5, 6, 0].map((i) => ({ i, ...semaine[i] }));

export type Plat = { nom: string; description?: string; prix: string };
export const carte: { id: string; titre: string; plats: Plat[] }[] = [
  {
    id: 'entrees',
    titre: 'entrées',
    plats: [
      { nom: 'Pomme de terre Macaire', description: 'Aux petits lardons, reblochon fermier et rosaces de contrefilet Holstein épicé, fumé, maturé', prix: '20,50' },
      { nom: 'Velouté de champignons des bois', description: 'Filet de plie poché, lamelles de truffes et petits croûtons bien dorés', prix: '22,50' },
      { nom: 'Saint-Jacques de Dieppe', description: 'Noix de Saint-Jacques de Dieppe snackées, céleri, lard confit et bouillon de moules, châtaigne', prix: '25,50' },
      { nom: 'Lentilles vertes du Puy', description: 'Salade tiède de lentilles vertes du Puy, Morteau, escalope de foie gras de canard poêlée', prix: '25,50' },
    ],
  },
  {
    id: 'plats',
    titre: 'plats',
    plats: [
      { nom: 'Filet de biche du Pays', description: 'Filet de biche rôti, légumes d’automne, airelles, sauce poivrade et mousseline de céleri rave', prix: '45,75' },
      { nom: 'Aloyau de bœuf', description: 'Aloyau de bœuf du Pays cuit au sautoir, quelques légumes du moment, frites et sauce au choix', prix: '33,50' },
      { nom: 'Ris de veau', description: 'Croustillant de ris de veau, laquage miel, soja, gingembre confit, légumes racines et mousseline de céleri rave', prix: '45,75' },
      { nom: 'Coucou de Malines', description: 'Suprême de coucou de Malines cuisson douce puis coloré vivement, chiconnette caramélisée, sauce fine Champagne et pomme Dauphine', prix: '33,50' },
      { nom: 'Daurade royale', description: 'Filet de daurade royale cuit sur peau, tombée d’épinards, scampis grillés, riz basmati et fumet de poissons légèrement crémé au curry rouge', prix: '33,50' },
    ],
  },
  {
    id: 'desserts',
    titre: 'desserts',
    plats: [
      { nom: 'Assiette de fromages', description: 'Fromages d’ici et d’ailleurs', prix: '17' },
      { nom: 'Gâteau de Mamy', description: 'Chocolat noir et petits beurre écrasés, crème anglaise à la vanille', prix: '13' },
      { nom: 'Marquise au chocolat', description: 'Crème anglaise liqueur Advocaat', prix: '13' },
      { nom: 'Nougatine glacée', description: 'Coulis de fruits rouges', prix: '13' },
      { nom: 'Macaron farci', description: 'Glace au caramel à la fleur de sel', prix: '14' },
      { nom: 'Dame blanche ou Brésilienne', prix: '13' },
      { nom: 'Café glacé', prix: '13' },
      { nom: 'Sorbets, à la boule', description: 'Citron vert, framboise, mangue, noix de coco, ananas, chocolat amer, clémentine Corse, citron vert-basilic, abricot-romarin', prix: '3' },
      { nom: 'Glaces, à la boule', description: 'Vanille de Madagascar, caramel à la fleur de sel, café, praliné, pistache, vanille-grué de cacao', prix: '3' },
    ],
  },
];

export const menu = {
  prix: '52',
  conditions: 'Sans les boissons, servi par table entière, sans changement possible.',
  services: [
    { titre: 'entrée', choix: [
      'Tartare de saumon aux éclats de grenade à l’huile d’olive d’Uzès, petite salade et grissini',
      'Salade tiède de lentilles vertes du Puy, Morteau, scampi grillé, foie gras poêlé, huile de noisette',
    ] },
    { titre: 'plat', choix: [
      'Filet de daurade royale cuit sur peau, mousseline de butternut aux épices, châtaignes, Saint-Jacques de Dieppe crue marinée, beurre blanc au miso',
      'Noisettes de biche cuites au sautoir, garnitures automnales, poivrade adoucie au chocolat, mousseline de céleri rave',
    ] },
    { titre: 'dessert', choix: [
      'Tartelette chocolat, châtaignes, glace vanille du Mexique',
      'Pomme caramélisée, sabayon au miel d’acacia, crumble',
    ] },
  ],
  fromage: 'Assiette de fromages : 9 € à la place du dessert, 17 € en plus.',
};
