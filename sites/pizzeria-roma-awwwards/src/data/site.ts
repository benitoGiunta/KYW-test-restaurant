// Données de Pizzeria Roma. Source : data/restaurants/pizzeria-roma/ (donnees.json, dossier.md), site pizzeriaroma.be.
// Hypothèses : aucun contenu fictif (aucun avis, aucune équipe, aucun e-mail, aucune citation).
// L'e-mail du restaurant est inconnu : pas de mailto. La carte vient de src/data/carte.json (générée depuis donnees.json).
// Les 16 quartiers et les seuils (2 plats / 3 plats) viennent de la page Livraison du site actuel.
export const site = {
  name: 'Pizzeria Roma',
  short: 'Roma',
  baseline: 'Pizzeria dans le centre de Namur',
  url: 'https://kyw-test-restaurant.vercel.app/pizzeria-roma/awwwards/',
  description: 'Pizzeria Roma, Rue Général Michel 23 à Namur : pizzas 33 et 50 cm, pâtes fraîches, livraison gratuite dans seize quartiers dès 2 ou 3 plats.',
  telephone: '081 73 49 38',
  telephoneHref: '+3281734938',
  facebook: 'https://www.facebook.com/pizzeriaromanamur',
  instagram: 'https://www.instagram.com/pizzeriaromanamur/',
  reservationUrl: 'https://www.pizzeriaroma.be/page/contactez-nous.html',
  planUrl: 'https://www.google.com/maps/search/?api=1&query=Rue+G%C3%A9n%C3%A9ral+Michel+23+5000+Namur',
  credit: 'Photos : Pizzeria Roma',
  depuis: 2003,
} as const;

export const adresse = { rue: 'Rue Général Michel', numero: '23', cp: '5000', commune: 'Namur' } as const;

// Horaires (site actuel). Format JSON-LD : jours anglais, heures 24 h.
export const horaires = [
  { jours: 'Lundi à vendredi', midi: '11 h 30 à 14 h', soir: '18 h à 22 h' },
  { jours: 'Samedi', midi: null, soir: '18 h à 22 h' },
  { jours: 'Dimanche', midi: null, soir: null },
] as const;
export const horairesLd = [
  { dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '11:30', closes: '14:00' },
  { dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '18:00', closes: '22:00' },
];

// Livraison gratuite : 12 quartiers dès 2 plats, 4 dès 3 plats.
export const quartiers2 = ['Salzinnes', 'Jambes', 'Erpent', 'La Plante', 'Bouge', 'Vedrin', 'Champion', 'Beez', 'Saint-Servais', 'Belgrade', 'Flawinne', 'Boninne'];
export const quartiers3 = ['Naninne', 'Dave', 'Wépion Loyers', 'Émines'];

export const histoire = [
  { quand: 'Début 2003', texte: 'Pizzeria Roma ouvre dans le centre de Namur. Elle livre et vend à emporter.' },
  { quand: 'Ensuite', texte: 'À la demande des clients, la salle ouvre : on mange aussi sur place.' },
  { quand: 'Covid', texte: 'Le service sur place est interrompu pendant la crise sanitaire.' },
] as const;

export const chiffres = [
  { n: '2003', t: 'début de l’activité' },
  { n: '16', t: 'quartiers livrés' },
  { n: '45', t: 'pizzas à la carte' },
  { n: '2', t: 'diamètres : 33 cm et maxi 50 cm' },
] as const;

export const valeurs = ['Produits frais et de qualité', 'Préparation maison', 'Livraison à domicile gratuite', 'Plus de 20 ans d’expérience'] as const;

export const eur = (n: number) => `${n.toFixed(2).replace('.', ',')} €`;
