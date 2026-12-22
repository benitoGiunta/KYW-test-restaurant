// Faits issus de data/restaurants/wok-de-jin/donnees.json et dossier.md (relevés le 19/11/2026).
// Rien n'est inventé : ce qui manque est omis ou marqué « à confirmer ».

export const resto = {
  nom: 'Wok de Jin',
  baseline: 'Toutes vos envies à la même table.',
  adresse: {
    rue: 'Avenue du Bourgmestre Jean Materne 219',
    ville: '5100 Jambes (Namur)',
  },
  telAffiche: '081 30 68 88',
  telHref: 'tel:+3281306888',
  reveillonUrl: 'https://wokdejin.com/reveillon/reserver',
  mapsUrl: 'https://maps.app.goo.gl/Je47suHkwBY6jtC66',
};

export const services = [
  { id: 'midi', label: 'Midi', note: '' },
  { id: 'soir', label: 'Soir en semaine', note: '' },
  { id: 'we', label: 'Week-end et jours fériés', note: '' },
] as const;

export const formules = [
  {
    nom: 'Buffet seul',
    detail: 'Par personne, hors boissons.',
    prix: ['16,80', '23,80', '27,80'],
  },
  {
    nom: 'Buffet et boissons',
    detail:
      "Bière au fût, Coca, Fanta, Sprite, Ice Tea, eau, jus d'orange, de lychees et d'ananas, vin en pichet, et 1 café ou thé.",
    prix: ['28,00', '37,00', '40,00'],
  },
];

export const conditions = [
  { titre: 'Enfants de 0 à 3 ans', texte: 'Gratuit.' },
  { titre: 'Enfants de 4 à 11 ans', texte: "Demi-tarif, sur présentation de la carte d'identité." },
  {
    titre: 'Anniversaire',
    texte: "−50 % sur le buffet hors boissons, sur présentation d'identité, à ± 3 jours de la date.",
  },
];

export const horaires = [
  { jour: 'Lundi', h: ['12:00–14:00', '18:00–22:30'] },
  { jour: 'Mardi', h: [] as string[] },
  { jour: 'Mercredi', h: ['12:00–14:00', '18:00–22:30'] },
  { jour: 'Jeudi', h: ['12:00–14:00', '18:00–22:30'] },
  { jour: 'Vendredi', h: ['12:00–14:00', '18:00–22:30'] },
  { jour: 'Samedi', h: ['12:00–14:00', '18:00–22:30'] },
  { jour: 'Dimanche', h: ['12:00–14:00', '18:00–22:30'] },
];

export const reveillon = {
  date: 'Jeudi 31 décembre 2026',
  heure: 'dès 18:00',
  prix: '80',
  inclus: 'Boissons comprises, DJ.',
  buffet: [
    'Cochon de lait rôti',
    'Dinde aux cranberries',
    'Escargots',
    'Wok et teppanyaki',
    'Sushis et fruits de mer',
    'Pâtisseries',
  ],
  conditions: [
    'Acompte de 20 € par personne, non remboursable, déduit de l’addition.',
    'Enfants jusqu’à 4 ans : 5 €, à régler sur place.',
    'Réservation en ligne jusqu’au 31 décembre à minuit.',
  ],
};
