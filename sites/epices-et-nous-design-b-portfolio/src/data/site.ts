// Faits repris de data/restaurants/epices-et-nous/donnees.json et dossier.md (relevé du 20/11/2026).
// Rien n'est inventé : ce qui manque est omis ou marqué « à confirmer ».

export const resto = {
  nom: 'Épices & Nous',
  baseline: 'Là où la passion de la cuisine se mêle à l’art de recevoir',
  adresse: { rue: 'Chaussée de Marche 561', cp: '5101', commune: 'Erpent (Namur)' },
  telephone: '+32 81 31 32 24',
  telHref: 'tel:+3281313224',
  reservation: 'https://www.epicesetnous.com/reservations',
  facebook: 'https://www.facebook.com/epices.et.nous/',
  maps: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Épices & Nous, Chaussée de Marche 561, 5101 Erpent'),
};

export type Jour = { jour: string; court: string; midi: string | null; soir: string | null };
// index 0 = lundi (getDay() lundi = 1)
export const horaires: Jour[] = [
  { jour: 'Lundi', court: 'lun', midi: null, soir: null },
  { jour: 'Mardi', court: 'mar', midi: '12:00 – 13:45', soir: '19:00 – 20:30' },
  { jour: 'Mercredi', court: 'mer', midi: '12:00 – 13:45', soir: '19:00 – 20:30' },
  { jour: 'Jeudi', court: 'jeu', midi: '12:00 – 13:45', soir: '19:00 – 20:30' },
  { jour: 'Vendredi', court: 'ven', midi: '12:00 – 13:45', soir: '19:00 – 20:30' },
  { jour: 'Samedi', court: 'sam', midi: null, soir: '19:00 – 20:30' },
  { jour: 'Dimanche', court: 'dim', midi: null, soir: null },
];

export type Plat = { nom: string; description?: string | null; prix: string };
export const carte: { categorie: string; id: string; plats: Plat[] }[] = [
  { categorie: 'Entrées', id: 'entrees', plats: [
    { nom: 'Pomme de terre Macaire', description: 'Petits lardons, reblochon fermier et rosaces de contrefilet Holstein épicé, fumé, maturé', prix: '20,50' },
    { nom: 'Velouté de champignons des bois', description: 'Filet de plie poché, lamelles de truffes et petits croûtons bien dorés', prix: '22,50' },
    { nom: 'Saint-Jacques de Dieppe', description: 'Noix snackées, céleri, lard confit et bouillon de moules, châtaigne', prix: '25,50' },
    { nom: 'Lentilles vertes du Puy', description: 'Salade tiède, Morteau, escalope de foie gras de canard poêlée', prix: '25,50' },
  ]},
  { categorie: 'Plats', id: 'plats', plats: [
    { nom: 'Filet de biche du Pays', description: 'Rôti, légumes d’automne, airelles, sauce poivrade et mousseline de céleri rave', prix: '45,75' },
    { nom: 'Aloyau de bœuf', description: 'Bœuf du Pays cuit au sautoir, quelques légumes du moment, frites et sauce au choix', prix: '33,50' },
    { nom: 'Ris de veau', description: 'Croustillant de ris de veau, laquage miel, soja, gingembre confit, légumes racines et mousseline de céleri rave', prix: '45,75' },
    { nom: 'Coucou de Malines', description: 'Suprême en cuisson douce puis coloré vivement, chiconnette caramélisée, sauce fine Champagne et pomme Dauphine', prix: '33,50' },
    { nom: 'Daurade royale', description: 'Filet cuit sur peau, tombée d’épinards, scampis grillés, riz basmati et fumet de poissons légèrement crémé au curry rouge', prix: '33,50' },
  ]},
  { categorie: 'Desserts', id: 'desserts', plats: [
    { nom: 'Assiette de fromages', description: 'Fromages d’ici et d’ailleurs', prix: '17' },
    { nom: 'Gâteau de Mamy', description: 'Chocolat noir et petits beurre écrasés, crème anglaise à la vanille', prix: '13' },
    { nom: 'Marquise au chocolat', description: 'Crème anglaise liqueur Advocaat', prix: '13' },
    { nom: 'Nougatine glacée', description: 'Coulis de fruits rouges', prix: '13' },
    { nom: 'Macaron farci', description: 'Glace au caramel à la fleur de sel', prix: '14' },
    { nom: 'Dame blanche ou Brésilienne', prix: '13' },
    { nom: 'Café glacé', prix: '13' },
    { nom: 'Sorbets, à la boule', description: 'Citron vert, framboise, mangue, noix de coco, ananas, chocolat amer, clémentine Corse, citron vert-basilic, abricot-romarin', prix: '3' },
    { nom: 'Glaces, à la boule', description: 'Vanille de Madagascar, caramel à la fleur de sel, café, praliné, pistache, vanille-grué de cacao', prix: '3' },
  ]},
];

export const menu3 = {
  prix: '52',
  conditions: 'Sans les boissons, servi par table entière, sans changement possible.',
  services: [
    { titre: 'Entrées', court: 'Tartare de saumon ou lentilles du Puy', choix: [
      'Tartare de saumon aux éclats de grenade à l’huile d’olive d’Uzès, petite salade et grissini',
      'Salade tiède de lentilles vertes du Puy, Morteau, scampi grillé, foie gras poêlé, huile de noisette',
    ]},
    { titre: 'Plats', court: 'Daurade royale ou noisettes de biche', choix: [
      'Filet de daurade royale cuit sur peau, mousseline de butternut aux épices, châtaignes, Saint-Jacques de Dieppe crue marinée, beurre blanc au miso',
      'Noisettes de biche cuites au sautoir, garnitures automnales, poivrade adoucie au chocolat, mousseline de céleri rave',
    ]},
    { titre: 'Desserts', court: 'Tartelette chocolat ou pomme caramélisée', choix: [
      'Tartelette chocolat, châtaignes, glace vanille du Mexique',
      'Pomme caramélisée, sabayon au miel d’acacia, crumble',
      'Assiette de fromages : 9 € à la place du dessert, 17 € en plus',
    ]},
  ],
};
