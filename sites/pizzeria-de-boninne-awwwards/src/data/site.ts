// Contenu de La Dolce Vita (Boninne). Sources : data/restaurants/pizzeria-de-boninne/{donnees.json,dossier.md}.
// HYPOTHÈSES (aucune question posée, tout est noté dans ETAT.md) :
// - Nom public « La Dolce Vita » ; raison sociale BCE « La Pizzeria de Boninne ». Aucun fondateur, chef ni équipe connus : pas de section équipe.
// - « Depuis 12 ans » vient du site actuel (consulté le 30/11/2026) : nombre en constante, aucune année en dur.
// - Pas d'e-mail (celui de restaurants.json est personnel) : réservation par téléphone ou par le formulaire du site actuel.
// - Une seule photo exploitable (histoire.jpg, probablement du stock) : crédit « illustrative », recadrée en trois cadrages.
// - Aucun avis, note, distinction ou citation : les valeurs de réputation du dossier ne sont pas affichées.
export const ANNEES = 12;
export const MAQUETTE = 'Maquette KYW, certaines données sont illustratives';

export const restaurant = {
  nom: 'La Dolce Vita',
  ville: 'Boninne',
  raisonSociale: 'La Pizzeria de Boninne',
  baseline: 'Des pizzas artisanales cuites au feu de bois',
  cuisine: 'Pizzeria italienne',
  adresse: { rue: 'Route d’Hannut 242', cp: '5021', commune: 'Boninne (Namur)' },
  tel: '081 21 11 13',
  telHref: 'tel:+3281211113',
  reservationUrl: 'http://www.pizzerialadolcevita.be/#contact',
  siteActuel: 'http://www.pizzerialadolcevita.be',
  facebook: 'https://www.facebook.com/profile.php?id=100063496124351',
  planUrl: 'https://www.google.com/maps/search/?api=1&query=Route+d%27Hannut+242+5021+Boninne',
  jours: ['mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'],
  fermes: ['lundi', 'dimanche'],
  services: [
    { nom: 'Midi', debut: 12, fin: 14 },
    { nom: 'Soir', debut: 18, fin: 22 },
  ],
  joursFeries: 'Les jours fériés, la maison est fermée le midi.',
  description:
    'Pizzeria de Boninne, près de Namur : pizzas cuites au four à bois, pâtes, gratinés maison et viandes. Ouvert du mardi au samedi, midi et soir.',
};

export const valeurs = ['Four à bois traditionnel', 'Ingrédients frais', 'Recettes authentiques'];

export const photos = {
  four: {
    alt: 'Pizza cuite au feu de bois posée sur une planche, devant la bouche du four où brûle le feu',
    credit: 'Photo illustrative, origine à confirmer',
  },
};

export const formules = [
  { titre: 'Sur place', texte: 'Pizzas, pâtes, gratinés et viandes, servis du mardi au samedi, midi et soir.' },
  { titre: 'À emporter', texte: 'Une canette offerte pour tout plat emporté. Supplément emballage : 1,50 €.' },
  { titre: 'En livraison', texte: 'Le restaurant livre ; la carte de livraison est un PDF sur son site actuel.' },
  { titre: 'Événement privé', texte: 'Le formulaire du restaurant propose le sujet « Événement privé » : c’est la voie pour en parler.' },
];

export const JOURS_LONG = 'du mardi au samedi';
