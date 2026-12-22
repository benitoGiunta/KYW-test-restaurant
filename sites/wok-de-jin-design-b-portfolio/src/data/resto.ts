// Données Wok de Jin, reprises de data/restaurants/wok-de-jin/donnees.json (aucun fait ajouté).
export const resto = {
  nom: 'Wok de Jin',
  baseline: 'Toutes vos envies à la même table.',
  adresse: { rue: 'Avenue du Bourgmestre Jean Materne 219', cp: '5100', commune: 'Jambes (Namur)' },
  tel: '081 30 68 88',
  telHref: 'tel:+3281306888',
  reserverReveillon: 'https://wokdejin.com/reveillon/reserver',
  maps: 'https://maps.app.goo.gl/Je47suHkwBY6jtC66',
  siteActuel: 'https://wokdejin.com',
};

// Horaires : index 0 = dimanche (Date.getDay()).
export const jours = [
  { nom: 'Lundi', d: 1, services: [['12:00', '14:00'], ['18:00', '22:30']] },
  { nom: 'Mardi', d: 2, services: [] },
  { nom: 'Mercredi', d: 3, services: [['12:00', '14:00'], ['18:00', '22:30']] },
  { nom: 'Jeudi', d: 4, services: [['12:00', '14:00'], ['18:00', '22:30']] },
  { nom: 'Vendredi', d: 5, services: [['12:00', '14:00'], ['18:00', '22:30']] },
  { nom: 'Samedi', d: 6, services: [['12:00', '14:00'], ['18:00', '22:30']] },
  { nom: 'Dimanche', d: 0, services: [['12:00', '14:00'], ['18:00', '22:30']] },
] as const;

// Tarifs par personne, relevés sur le site actuel le 19/11/2026.
export const services = [
  { id: 'midi', nom: 'Midi' },
  { id: 'soir', nom: 'Soir en semaine' },
  { id: 'we', nom: 'Week-end et jours fériés' },
] as const;

export const formules = [
  { nom: 'Buffet seul', note: 'hors boissons', prix: { midi: '16,80', soir: '23,80', we: '27,80' } },
  { nom: 'Buffet et boissons', note: 'boissons comprises', prix: { midi: '28,00', soir: '37,00', we: '40,00' } },
];

export const boissons = [
  'bière au fût', 'Coca, Fanta, Sprite, Ice Tea', 'eau', "jus d'orange, de lychees et d'ananas", 'vin en pichet', '1 café ou thé',
];
