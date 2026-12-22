// Faits attestés uniquement (data/restaurants/wok-de-jin/donnees.json, dossier.md).
export const resto = {
  nom: 'Wok de Jin',
  adresse1: 'Avenue du Bourgmestre Jean Materne 219',
  adresse2: '5100 Jambes (Namur)',
  tel: '081 30 68 88',
  telHref: 'tel:+3281306888',
  reveillonUrl: 'https://wokdejin.com/reveillon/reserver',
  mapsUrl: 'https://maps.app.goo.gl/Je47suHkwBY6jtC66',
};

// 0 = dimanche … 6 = samedi ; null = fermé
export const semaine = [
  { j: 'Lundi', d: 1, s: [['12:00', '14:00'], ['18:00', '22:30']] },
  { j: 'Mardi', d: 2, s: null },
  { j: 'Mercredi', d: 3, s: [['12:00', '14:00'], ['18:00', '22:30']] },
  { j: 'Jeudi', d: 4, s: [['12:00', '14:00'], ['18:00', '22:30']] },
  { j: 'Vendredi', d: 5, s: [['12:00', '14:00'], ['18:00', '22:30']] },
  { j: 'Samedi', d: 6, s: [['12:00', '14:00'], ['18:00', '22:30']] },
  { j: 'Dimanche', d: 0, s: [['12:00', '14:00'], ['18:00', '22:30']] },
];

export const tarifs = {
  colonnes: ['Midi', 'Soir en semaine', 'Week-end et jours fériés'],
  lignes: [
    { nom: 'Buffet seul', note: 'hors boissons', prix: ['16,80', '23,80', '27,80'] },
    { nom: 'Buffet et boissons', note: 'boissons à volonté, 1 café ou thé', prix: ['28,00', '37,00', '40,00'] },
  ],
};

export const boissons =
  'Bière au fût, Coca, Fanta, Sprite, Ice Tea, eau, jus d’orange, de lychees et d’ananas, vin en pichet, 1 café ou thé.';
