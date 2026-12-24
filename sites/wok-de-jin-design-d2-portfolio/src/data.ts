// Faits repris tels quels de data/restaurants/wok-de-jin/donnees.json (aucun ajout).
export const resto = {
  nom: 'Wok de Jin',
  baseline: 'Buffet à volonté asiatique. Toutes vos envies à la même table.',
  telephone: '081 30 68 88',
  telHref: 'tel:+3281306888',
  adresse: { rue: 'Avenue du Bourgmestre Jean Materne', numero: '219', cp: '5100', commune: 'Jambes (Namur)' },
  itineraire: 'https://maps.app.goo.gl/Je47suHkwBY6jtC66',
  reservationReveillon: 'https://wokdejin.com/reveillon/reserver',
};

// Ordre lundi → dimanche ; null = fermé.
export const jours = [
  { court: 'Lun', long: 'Lundi', midi: '12:00 – 14:00', soir: '18:00 – 22:30' },
  { court: 'Mar', long: 'Mardi', midi: null, soir: null },
  { court: 'Mer', long: 'Mercredi', midi: '12:00 – 14:00', soir: '18:00 – 22:30' },
  { court: 'Jeu', long: 'Jeudi', midi: '12:00 – 14:00', soir: '18:00 – 22:30' },
  { court: 'Ven', long: 'Vendredi', midi: '12:00 – 14:00', soir: '18:00 – 22:30' },
  { court: 'Sam', long: 'Samedi', midi: '12:00 – 14:00', soir: '18:00 – 22:30' },
  { court: 'Dim', long: 'Dimanche', midi: '12:00 – 14:00', soir: '18:00 – 22:30' },
];

export const tarifs = {
  colonnes: ['Midi', 'Soir en semaine', 'Week-end et jours fériés'],
  lignes: [
    { nom: 'Buffet seul', note: 'par personne, hors boissons', prix: ['16,80 €', '23,80 €', '27,80 €'] },
    { nom: 'Buffet et boissons', note: 'boissons comprises, voir la liste', prix: ['28,00 €', '37,00 €', '40,00 €'] },
  ],
  boissons: "bière au fût, Coca, Fanta, Sprite, Ice Tea, eau, jus d'orange, de lychees et d'ananas, vin en pichet, 1 café ou thé",
};

export const conditions = [
  { nom: 'Enfants', texte: "0-3 ans gratuit, 4-11 ans demi-tarif, sur présentation de la carte d'identité." },
  { nom: 'Anniversaire', texte: "-50 % sur le buffet hors boissons, sur présentation d'identité, à ± 3 jours." },
];

export const reveillon = {
  titre: 'Réveillon du jeudi 31 décembre 2026',
  prix: '80 €',
  details: [
    'Dès 18:00, avec DJ',
    'Buffet de fête : cochon de lait rôti, dinde aux cranberries, escargots',
    'Boissons comprises',
    "Acompte de 20 € par personne, non remboursable, déduit de l'addition",
    "Enfants jusqu'à 4 ans : 5 € sur place",
    "Réservation en ligne jusqu'au 31 décembre à minuit",
  ],
};

export const buffet =
  "Nigiris, makis et créations de la maison ; poissons et fruits de mer ; wok et teppanyaki avec ingrédients au choix cuisinés devant le client ; desserts (macarons, pâtisseries).";
