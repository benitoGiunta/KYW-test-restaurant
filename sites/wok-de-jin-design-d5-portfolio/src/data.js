// Faits tirés de data/restaurants/wok-de-jin/donnees.json uniquement (rien d'inventé).
export const resto = {
  nom: 'Wok de Jin',
  accroche: 'Buffet asiatique à volonté à Jambes',
  baseline: 'Toutes vos envies à la même table.',
  telAffiche: '081 30 68 88',
  telLien: 'tel:+3281306888',
  telIntl: '+32 81 30 68 88',
  adresse: {
    rue: 'Avenue du Bourgmestre Jean Materne 219',
    cp: '5100',
    commune: 'Jambes (Namur)',
  },
  itineraire: 'https://maps.app.goo.gl/Je47suHkwBY6jtC66',
  reveillonUrl: 'https://wokdejin.com/reveillon/reserver',
};

// Horaires : jours dans l'ordre de getDay() à partir de lundi. null = fermé.
export const horaires = [
  { jour: 'Lundi', court: 'Lun', js: 1, midi: '12 h à 14 h', soir: '18 h à 22 h 30' },
  { jour: 'Mardi', court: 'Mar', js: 2, midi: null, soir: null },
  { jour: 'Mercredi', court: 'Mer', js: 3, midi: '12 h à 14 h', soir: '18 h à 22 h 30' },
  { jour: 'Jeudi', court: 'Jeu', js: 4, midi: '12 h à 14 h', soir: '18 h à 22 h 30' },
  { jour: 'Vendredi', court: 'Ven', js: 5, midi: '12 h à 14 h', soir: '18 h à 22 h 30' },
  { jour: 'Samedi', court: 'Sam', js: 6, midi: '12 h à 14 h', soir: '18 h à 22 h 30' },
  { jour: 'Dimanche', court: 'Dim', js: 0, midi: '12 h à 14 h', soir: '18 h à 22 h 30' },
];
export const horairesLigne = 'Ouvert tous les jours sauf le mardi, de 12\u00a0h à 14\u00a0h et de 18\u00a0h à 22\u00a0h\u00a030';

export const tarifs = [
  { service: 'Midi', seul: '16,80 €', boissons: '28,00 €' },
  { service: 'Soir en semaine', seul: '23,80 €', boissons: '37,00 €' },
  { service: 'Week-end et jours fériés', seul: '27,80 €', boissons: '40,00 €' },
];
export const boissons =
  'bière au fût, Coca, Fanta, Sprite, Ice Tea, eau, jus d’orange, de lychees et d’ananas, vin en pichet, 1 café ou thé';

// Réveillon : deux états selon la date de build (R14).
export const reveillon = {
  titre: 'Réveillon du jeudi 31 décembre 2026',
  prix: '80 €',
  acompte: '20 €',
  enfants: '5 €',
  plats: ['Cochon de lait rôti', 'Dinde aux cranberries', 'Escargots'],
  debutISO: '2026-12-31T18:00:00+01:00',
  finVente: new Date('2027-01-01T00:00:00+01:00'),
};
export const reveillonActif = new Date() < reveillon.finVente;
