// Faits uniquement issus de data/restaurants/le-brunchist/donnees.json et dossier.md.
export const resto = {
  nom: 'Le Brunchist',
  adresse: "Place d'Armes 8",
  cp: '5000 Namur',
  tel: '+32 474 06 92 27',
  telHref: 'tel:+32474069227',
  facebook: 'https://www.facebook.com/Lebrunchist',
  instagram: 'https://www.instagram.com/lebrunchist/',
  itineraire: "https://www.openstreetmap.org/search?query=Place%20d%27Armes%208%2C%205000%20Namur",
};

// index JS : 0 = dimanche … 6 = samedi
export const horaires = [
  { jour: 'Lundi', idx: 1, h: null },
  { jour: 'Mardi', idx: 2, h: null },
  { jour: 'Mercredi', idx: 3, h: '9:30 – 15:30' },
  { jour: 'Jeudi', idx: 4, h: '9:30 – 15:30' },
  { jour: 'Vendredi', idx: 5, h: '9:30 – 15:30' },
  { jour: 'Samedi', idx: 6, h: '9:30 – 15:30' },
  { jour: 'Dimanche', idx: 0, h: '9:30 – 15:30' },
];

export const presse = [
  { media: 'ELLE.be', titre: 'Les meilleurs brunchs à tester à Namur', date: '26 janvier 2025', url: 'https://www.elle.be/fr/442321-les-meilleurs-brunchs-a-tester-a-namur.html' },
  { media: 'Namur.top', titre: 'Le Brunchist, le meilleur brunch de Namur', date: '19 mars 2023', url: 'https://namur.top/le-brunchist-le-meilleur-brunch-de-namur/' },
];

type Plat = { nom: string; source: string; aConfirmer?: boolean };
export const carte: { titre: string; id: string; plats: Plat[] }[] = [
  {
    titre: 'Assiettes', id: 'assiettes',
    plats: [
      { nom: 'Eggs benedict', source: 'Quefaireanamur' },
      { nom: 'Toast à l’avocat', source: 'avis clients (Restaurant Guru)' },
      { nom: 'Œufs brouillés', source: 'recherche tierce', aConfirmer: true },
      { nom: 'Pancakes', source: 'recherche tierce', aConfirmer: true },
      { nom: 'Tartines', source: 'avis clients (Restaurant Guru)' },
      { nom: 'Filet américain', source: 'avis clients (Restaurant Guru)' },
    ],
  },
  {
    titre: 'Bols', id: 'bols',
    plats: [
      { nom: 'Granola maison', source: 'Quefaireanamur' },
      { nom: 'Granola bowls', source: 'recherche tierce', aConfirmer: true },
    ],
  },
  {
    titre: 'À boire', id: 'boire',
    plats: [
      { nom: 'Cafés de spécialité', source: 'Namur.top, 2023' },
      { nom: 'Latte', source: 'avis clients (Restaurant Guru)' },
      { nom: 'Matcha', source: 'avis clients (Restaurant Guru)' },
      { nom: 'Jus frais', source: 'Quefaireanamur' },
    ],
  },
];
