// Faits attestés uniquement (data/restaurants/wok-de-jin/donnees.json et dossier.md, relevés du 19/11/2026).
export const wok = {
  nom: 'Wok de Jin',
  baseline: 'Buffet à volonté asiatique. Toutes vos envies à la même table.',
  adresse: { rue: 'Avenue du Bourgmestre Jean Materne 219', cp: '5100', commune: 'Jambes (Namur)' },
  telephone: '081 30 68 88',
  tel: 'tel:+3281306888',
  reservation: 'https://wokdejin.com/reveillon/reserver',
  itineraire: 'https://maps.app.goo.gl/Je47suHkwBY6jtC66',
  // 0 = dimanche … 6 = samedi ; services [début, fin] en heures décimales
  horaires: [
    { jour: 'Lundi', idx: 1, services: ['12:00–14:00', '18:00–22:30'] },
    { jour: 'Mardi', idx: 2, services: [] },
    { jour: 'Mercredi', idx: 3, services: ['12:00–14:00', '18:00–22:30'] },
    { jour: 'Jeudi', idx: 4, services: ['12:00–14:00', '18:00–22:30'] },
    { jour: 'Vendredi', idx: 5, services: ['12:00–14:00', '18:00–22:30'] },
    { jour: 'Samedi', idx: 6, services: ['12:00–14:00', '18:00–22:30'] },
    { jour: 'Dimanche', idx: 0, services: ['12:00–14:00', '18:00–22:30'] },
  ],
  prix: {
    services: ['Midi', 'Soir en semaine', 'Week-end et jours fériés'],
    seul: ['16,80', '23,80', '27,80'],
    boissons: ['28,00', '37,00', '40,00'],
  },
  boissonsComprises:
    "bière au fût, Coca, Fanta, Sprite, Ice Tea, eau, jus d'orange, de lychees et d'ananas, vin en pichet, 1 café ou thé",
  enfants: "0 à 3 ans : gratuit. 4 à 11 ans : demi-tarif, sur présentation de la carte d'identité.",
  anniversaire: "−50 % sur le buffet hors boissons, sur présentation d'une pièce d'identité, à ± 3 jours de la date.",
  reveillon: {
    date: 'Jeudi 31 décembre 2026',
    heure: 'dès 18:00',
    prix: '80',
    inclus: 'boissons comprises',
    animation: 'DJ',
    buffet: ['Cochon de lait rôti', 'Dinde aux cranberries', 'Escargots', 'Wok et teppanyaki', 'Sushis', 'Fruits de mer', 'Pâtisseries'],
    acompte: "Acompte de 20 € par personne, non remboursable, déduit de l'addition.",
    enfants: "Enfants jusqu'à 4 ans : 5 €, à régler sur place.",
    limite: "Réservation en ligne jusqu'au 31 décembre à minuit.",
  },
};
