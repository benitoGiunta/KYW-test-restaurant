// Toutes les données factuelles viennent de data/restaurants/cote-meuse/donnees.json.
// Ce fichier ne fait que les mettre en forme (fr-BE) ; il n'ajoute aucun fait.
import d from '../../../data/restaurants/cote-meuse/donnees.json';

export const nom = d.nom;
export const adresse = d.adresse;
export const adresseLigne = `${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} ${d.adresse.commune}`;
export const geo = d.geo;
export const tel = d.telephone; // « 081/61 57 95 »
export const telAffiche = d.telephone.replace('/', ' ');
export const telHref = 'tel:+32' + d.telephone.replace(/^0/, '').replace(/\D/g, '');
export const email = d.email;
export const reservation = d.reservation.url;
export const reseaux = { facebook: d.reseaux.facebook, instagram: d.reseaux.instagram };
export const chef = d.equipe[0]; // Alexandre Reyns, chef
export const presse = d.presse[0];

// Carte : rubriques et plats (prix à l'unité inconnus : servis dans le menu 3 services).
const norm = (s) => s.replace(/\boeuf\b/g, 'œuf').replace(/\bboeuf\b/gi, 'bœuf');
export const carte = d.carte.map((r) => ({ categorie: r.categorie, plats: r.plats.map((p) => ({ nom: norm(p.nom), description: p.description })) }));
export const menu3 = d.menus.find((m) => m.nom === 'Menu 3 services'); // 48 €
export const prixMenu3 = menu3.prix.replace(' €', '\u00a0€');

// Menu de fête : exemple tiré du dernier réveillon, sans date (donnees.json > alerte_dates :
// dist/ est servi sans rebuild, une offre datée resterait en ligne après le 31/12/2026).
const rev = d.menus.find((m) => m.nom.startsWith('Menu Réveillon'));
const parties = rev.description.split(' : ').slice(1).join(' : ').replace(/\. Sélection.*$/, '');
export const reveillon = {
  prix: rev.prix.replace(' €', '\u00a0€'),
  // Séparer les services aux « ; » hors parenthèses (les mises en bouche forment un seul service).
  services: parties.split(/ ; (?![^(]*\))/).map((s) => s.trim().replaceAll(' ; ', ', ')),
  vins: 'Sélection de vins, prosecco et champagne proposée.',
};

// Horaires : services connus, heures inconnues (aucune heure affichée).
export const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
export const horaires = jours.map((j) => {
  const v = d.horaires[j];
  return { jour: j, midi: v.startsWith('midi'), soir: v.startsWith('soir'), ferme: v === 'fermé' };
});
export const horairesLigne = 'Du jeudi au samedi le soir, le dimanche midi';

// Le bateau : trois ponts (privatisation), du bas vers le haut.
export const ponts = [
  { cle: 'superieur', nom: 'Pont supérieur', usage: 'La terrasse', capacite: null },
  { cle: 'intermediaire', nom: 'Pont intermédiaire', usage: 'Le restaurant', capacite: 'Plus de 44 couverts à table' },
  { cle: 'inferieur', nom: 'Pont inférieur', usage: 'La salle de réunion', capacite: 'Jusqu\u2019à 24 personnes' },
];
export const capaciteEvenement = 'De 100 à 150 personnes en événement, sur tout le bateau';
export const carteSaison = 'Carte de l\u2019été 2026 (dernier menu publié)';
export const acces = {
  repere: 'Au pied de l\u2019Enjambée',
  parking: 'Parking Interparking Confluence (670 places), sortie niveau -1 «\u00a0sortir Meuse\u00a0»',
};
// Seule la première lettre passe en minuscule (« l’Enjambée » garde sa majuscule).
export const repereEnPhrase = acces.repere.charAt(0).toLowerCase() + acces.repere.slice(1);
export const depuis = 2023;
export const traiteur = `Le Traiteur Côté Meuse a sa cuisine centrale à ${d.adresse_traiteur_siege.commune.replace(' (Andenne)', '')}.`;
export const conditions = ['Menu servi à l\u2019ensemble de la table à partir de 6 couverts.', 'Nos prix s\u2019entendent TTC.', 'Option bio proposée.'];
