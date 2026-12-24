// Faits repris de data/restaurants/le-brunchist/donnees.json (seule source). Rien d'autre.
export const R = {
  nom: 'Le Brunchist',
  type: 'Brunch et café de spécialité',
  positionnement: 'Café-brunch cosy du centre de Namur, cuisine locale et maison.',
  rue: "Place d'Armes 8",
  ville: '5000 Namur',
  tel: '+32 474 06 92 27',
  telAffiche: '0474 06 92 27',
  telHref: 'tel:+32474069227',
  instagram: 'https://www.instagram.com/lebrunchist/',
  facebook: 'https://www.facebook.com/Lebrunchist',
  itineraire: "https://www.google.com/maps/search/?api=1&query=Place+d'Armes+8%2C+5000+Namur",
  histoire: 'Ouvert en 2022 par un couple namurois, Mélisande et Arnaud.',
  valeurs: ['local', 'fait maison'],
};

export const horaires = [
  { jour: 'Lundi', h: null },
  { jour: 'Mardi', h: null },
  { jour: 'Mercredi', h: '09:30 – 15:30' },
  { jour: 'Jeudi', h: '09:30 – 15:30' },
  { jour: 'Vendredi', h: '09:30 – 15:30' },
  { jour: 'Samedi', h: '09:30 – 15:30' },
  { jour: 'Dimanche', h: '09:30 – 15:30' },
];

export type Picto = 'benedict' | 'avocat' | 'pancakes' | 'granola' | 'bowl' | 'jus' | 'cafe';

export const carte: { groupe: string; note: string; plats: { n: number; nom: string; picto: Picto }[] }[] = [
  {
    groupe: "Dans l'assiette",
    note: 'Salé, sucré, à partager ou pas.',
    plats: [
      { n: 1, nom: 'Eggs benedict', picto: 'benedict' },
      { n: 2, nom: "Toast à l'avocat", picto: 'avocat' },
      { n: 3, nom: 'Pancakes', picto: 'pancakes' },
    ],
  },
  {
    groupe: 'Dans le bol',
    note: 'Le granola est fait maison.',
    plats: [
      { n: 4, nom: 'Granola maison', picto: 'granola' },
      { n: 5, nom: 'Granola bowls', picto: 'bowl' },
    ],
  },
  {
    groupe: 'Dans le verre et la tasse',
    note: 'Pressé, infusé, extrait.',
    plats: [
      { n: 6, nom: 'Jus frais', picto: 'jus' },
      { n: 7, nom: 'Café de spécialité', picto: 'cafe' },
    ],
  },
];

export const presse = [
  { media: 'ELLE.be', titre: 'Les meilleurs brunchs à tester à Namur', date: '26 janvier 2025', iso: '2025-01-26', url: 'https://www.elle.be/fr/442321-les-meilleurs-brunchs-a-tester-a-namur.html' },
  { media: 'Namur.top', titre: 'Le Brunchist, le meilleur brunch de Namur', date: '19 mars 2023', iso: '2023-03-19', url: 'https://namur.top/le-brunchist-le-meilleur-brunch-de-namur/' },
];
