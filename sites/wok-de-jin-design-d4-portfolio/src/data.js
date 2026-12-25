// Faits tirés de data/restaurants/wok-de-jin/donnees.json uniquement.
export const R = {
  nom: 'Wok de Jin',
  baseline: 'Buffet à volonté asiatique. Toutes vos envies à la même table.',
  rue: 'Avenue du Bourgmestre Jean Materne 219',
  cp: '5100',
  commune: 'Jambes (Namur)',
  tel: '081 30 68 88',
  telHref: 'tel:+3281306888',
  reveillonUrl: 'https://wokdejin.com/reveillon/reserver',
  itineraire: 'https://maps.app.goo.gl/Je47suHkwBY6jtC66',
};

// Ordre lundi → dimanche ; index JS getDay() : 0 = dimanche.
export const HORAIRES = [
  { jour: 'Lundi', js: 1, midi: '12:00 à 14:00', soir: '18:00 à 22:30' },
  { jour: 'Mardi', js: 2, ferme: true },
  { jour: 'Mercredi', js: 3, midi: '12:00 à 14:00', soir: '18:00 à 22:30' },
  { jour: 'Jeudi', js: 4, midi: '12:00 à 14:00', soir: '18:00 à 22:30' },
  { jour: 'Vendredi', js: 5, midi: '12:00 à 14:00', soir: '18:00 à 22:30' },
  { jour: 'Samedi', js: 6, midi: '12:00 à 14:00', soir: '18:00 à 22:30' },
  { jour: 'Dimanche', js: 0, midi: '12:00 à 14:00', soir: '18:00 à 22:30' },
];

export const BOISSONS =
  "bière au fût, Coca, Fanta, Sprite, Ice Tea, eau, jus d'orange, de lychees et d'ananas, vin en pichet, 1 café ou thé";

export const TARIFS = {
  services: ['Midi', 'Soir en semaine', 'Week-end et jours fériés'],
  seul: ['16,80 €', '23,80 €', '27,80 €'],
  boissons: ['28,00 €', '37,00 €', '40,00 €'],
};
