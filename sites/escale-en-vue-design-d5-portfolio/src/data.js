// Faits tirés de data/restaurants/escale-en-vue/donnees.json uniquement.
export const resto = {
  nom: 'Escale en Vue !',
  baseline: 'Terrasse et restaurant saisonniers, cuisine fraîcheur créative, familiale, locale',
  positionnement: 'Guinguette-terrasse saisonnière avec vue sur la vallée',
  rue: 'Rue de la Rêche-Terre 21',
  cp: '5100',
  commune: 'Dave (Namur)',
  telephone: '0493 46 79 71',
  telLien: 'tel:+32493467971',
  email: 'info@escale-en-vue.be',
  facebook: 'https://facebook.com/escale.en.vue/',
  instagram: 'https://www.instagram.com/escale_en_vue/',
  siteActuel: 'https://www.escale-en-vue.be',
  itineraire: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Rue de la Rêche-Terre 21, 5100 Dave'),
};

// Horaires de la saison 2026 (donnees.json), format fr-BE.
export const horaires = [
  { jour: 'Lundi', h: null },
  { jour: 'Mardi', h: null },
  { jour: 'Mercredi', h: null },
  { jour: 'Jeudi', h: ['17 h 30', '20 h 30'] },
  { jour: 'Vendredi', h: ['17 h 30', '21 h 30'] },
  { jour: 'Samedi', h: ['11 h 30', '21 h 30'] },
  { jour: 'Dimanche', h: ['11 h 30', '17 h'] },
];

// Saison : « Saison 2026 du 19 juin au 6 septembre ». Deux états selon la date de build (R14).
const debut = new Date('2026-06-19T00:00:00+02:00');
const fin = new Date('2026-09-06T23:59:59+02:00');
const maintenant = new Date();
export const saison = {
  annee: 2026,
  debutTexte: '19 juin',
  finTexte: '6 septembre',
  enCours: maintenant >= debut && maintenant <= fin,
  avant: maintenant < debut,
};
saison.resume = saison.enCours
  ? 'En saison jusqu’au 6 septembre, du jeudi soir au dimanche'
  : saison.avant
    ? 'Ouverture de la saison le 19 juin'
    : 'Saison 2026 terminée le 6 septembre';

// Offre (donnees.json > carte, specialites, valeurs). Aucun prix publié.
export const offres = {
  planchette: { nom: 'Apéro planchette', quand: 'du jeudi soir au dimanche midi' },
  platMaison: {
    nom: 'Plat du jour maison',
    quand: 'sur réservation',
    exemples: ['parmigiana', 'tagliatelles fraîches', 'filet de poulet mariné'],
  },
  bieres: { nom: 'Bières régionales et trappistes' },
  softs: { nom: 'Softs de qualité' },
};

export const valeurs = [
  { cle: 'Artisans', texte: 'Les produits viennent d’artisans locaux.' },
  { cle: 'Coopérative', texte: 'Paysans-Artisans fait partie des fournisseurs.' },
  { cle: 'Potager', texte: 'Le jardin potager donne tomates et aubergines pour la parmigiana, à leur saison.' },
  { cle: 'Cuisine', texte: 'Fraîcheur, familiale, et volontiers imparfaite.' },
  { cle: 'Végé', texte: 'Une alternative végétarienne accompagne chaque plat.' },
];
