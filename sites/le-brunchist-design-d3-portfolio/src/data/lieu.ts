// Faits repris de data/restaurants/le-brunchist/donnees.json uniquement.
export const lieu = {
  nom: 'Le Brunchist',
  type: 'Brunch et café de spécialité',
  rue: "Place d'Armes 8",
  ville: '5000 Namur',
  ancienneAdresse: 'rue des Brasseurs 39',
  telAffiche: '+32 474 06 92 27',
  telHref: 'tel:+32474069227',
  instagram: 'https://www.instagram.com/lebrunchist/',
  facebook: 'https://www.facebook.com/Lebrunchist',
  itineraire: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent("Place d'Armes 8, 5000 Namur"),
  annee: '2022',
  fondateurs: 'Mélisande et Arnaud',
};

// Index JS : 0 = dimanche … 6 = samedi.
export const horaires = [
  { jour: 'Lundi', idx: 1, ouvert: false },
  { jour: 'Mardi', idx: 2, ouvert: false },
  { jour: 'Mercredi', idx: 3, ouvert: true },
  { jour: 'Jeudi', idx: 4, ouvert: true },
  { jour: 'Vendredi', idx: 5, ouvert: true },
  { jour: 'Samedi', idx: 6, ouvert: true },
  { jour: 'Dimanche', idx: 0, ouvert: true },
];
export const ouverture = '9:30';
export const fermeture = '15:30';

export const presse = [
  { media: 'ELLE.be', titre: 'Les meilleurs brunchs à tester à Namur', date: '2025-01-26', dateAff: '26 janvier 2025', url: 'https://www.elle.be/fr/442321-les-meilleurs-brunchs-a-tester-a-namur.html' },
  { media: 'Namur.top', titre: 'Le Brunchist, le meilleur brunch de Namur', date: '2023-03-19', dateAff: '19 mars 2023', url: 'https://namur.top/le-brunchist-le-meilleur-brunch-de-namur/' },
];

export const carte = [
  { groupe: 'Œufs et tartines', note: 'Le salé du matin.', plats: ['Eggs benedict', "Toast à l'avocat"] },
  { groupe: 'Douceurs', note: 'Pour commencer, ou finir, sur une note sucrée.', plats: ['Pancakes', 'Granola maison', 'Granola bowls'] },
  { groupe: 'À la tasse, au verre', note: 'De quoi accompagner l’assiette.', plats: ['Café de spécialité', 'Jus frais'] },
];
export const specialites = ['Eggs benedict', 'Granola maison', 'Jus frais', "Toast à l'avocat", 'Pancakes', 'Granola bowls'];
