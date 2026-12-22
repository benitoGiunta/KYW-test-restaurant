// Faits issus de data/restaurants/le-brunchist/ (donnees.json, dossier.md). Rien d'inventé.
export const site = {
  nom: 'Le Brunchist',
  adresse: "Place d'Armes 8, 5000 Namur",
  adresseCourte: "Place d'Armes 8",
  tel: '+32 474 06 92 27',
  telHref: 'tel:+32474069227',
  facebook: 'https://www.facebook.com/Lebrunchist',
  instagram: 'https://www.instagram.com/lebrunchist/',
  carteUrl: 'https://www.openstreetmap.org/search?query=Place%20d%27Armes%208%2C%205000%20Namur',
  presse: [
    { media: 'ELLE.be', titre: 'Les meilleurs brunchs à tester à Namur', date: '26 janvier 2025', url: 'https://www.elle.be/fr/442321-les-meilleurs-brunchs-a-tester-a-namur.html' },
    { media: 'Namur.top', titre: 'Le Brunchist, le meilleur brunch de Namur', date: '19 mars 2023', url: 'https://namur.top/le-brunchist-le-meilleur-brunch-de-namur/' },
  ],
  // index JS getDay() : 0 = dimanche
  horaires: [
    { jour: 'Lundi', j: 1, h: null },
    { jour: 'Mardi', j: 2, h: null },
    { jour: 'Mercredi', j: 3, h: '9:30 – 15:30' },
    { jour: 'Jeudi', j: 4, h: '9:30 – 15:30' },
    { jour: 'Vendredi', j: 5, h: '9:30 – 15:30' },
    { jour: 'Samedi', j: 6, h: '9:30 – 15:30' },
    { jour: 'Dimanche', j: 0, h: '9:30 – 15:30' },
  ],
};

export const carte = [
  {
    id: 'sale',
    titre: 'Côté salé',
    intro: 'Les assiettes citées par la presse et les clients.',
    plats: [
      { nom: 'Eggs benedict' },
      { nom: "Toast à l'avocat" },
      { nom: 'Œufs brouillés', confirmer: true },
      { nom: 'Tartines' },
      { nom: 'Filet américain' },
    ],
  },
  {
    id: 'sucre',
    titre: 'Côté sucré',
    intro: 'Le granola est fait maison.',
    plats: [
      { nom: 'Granola maison' },
      { nom: 'Granola bowls', confirmer: true },
      { nom: 'Pancakes', confirmer: true },
    ],
  },
  {
    id: 'boire',
    titre: 'À boire',
    intro: 'Café de spécialité et jus pressés.',
    plats: [
      { nom: 'Café de spécialité' },
      { nom: 'Latte' },
      { nom: 'Matcha' },
      { nom: 'Jus frais' },
    ],
  },
];
