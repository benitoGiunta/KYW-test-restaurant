// Toutes les données viennent de data/restaurants/atelier-de-bossime/donnees.json (normalisées fr-BE).
// Rien n’est inventé : un champ inconnu est omis (voir ETAT.md, « Décisions »).
export const nom = "L’Atelier de Bossimé";
export const tel = '+32 478 13 71 25';
export const telHref = 'tel:+32478137125';
export const email = 'info@bossime.be';
export const adresse = { rue: 'Rue Bossimé', numero: '2B', cp: '5101', commune: 'Loyers', ville: 'Namur' };
export const geo = { lat: 50.4548436, lon: 4.9317527 };
export const reservationUrl =
  'https://www.atelier-de-bossime.be/page/reservation-table-restaurant-gastronomique-durable-atelier-bossime-namur.html';
export const reseaux = { facebook: 'https://www.facebook.com/atelierdebossime/' };
export const devises = ['Remettre la ferme au milieu du village', "L’exigence de la cuisine, la simplicité de la nature"];

// Horaires : donnees.json donne les plages ; l’heure de fin n’est pas sûre (champ « manques »),
// on n’affiche donc que l’heure d’ouverture de chaque service.
export const horaires = [
  { jour: 'Lundi', midi: '12 h', soir: '19 h' },
  { jour: 'Mardi', midi: '12 h', soir: '19 h' },
  { jour: 'Mercredi', midi: '12 h', soir: '19 h' },
  { jour: 'Jeudi', midi: '12 h', soir: '19 h' },
  { jour: 'Vendredi', midi: '12 h', soir: '19 h' },
  { jour: 'Samedi', midi: null, soir: '19 h' },
  { jour: 'Dimanche', midi: null, soir: null },
];
export const horairesLigne = 'Midi du lundi au vendredi dès 12 h · soir du lundi au samedi dès 19 h · fermé le dimanche';

// Carte : 14 lignes (R11 : moins de 15 lignes, une seule composition).
// moments = nombre d’accents du compteur (composant R1).
export const menus = [
  { nom: 'Menu 3 Moments', moments: 3, prix: '68 €', note: 'Au choix sur le livret ou carte blanche' },
  { nom: 'Menu 4 Moments', moments: 4, prix: '80 €', note: 'Au choix sur le livret ou carte blanche' },
  { nom: 'Menu 5 Moments', moments: 5, prix: '92 €', note: 'Au choix sur le livret ou carte blanche' },
  { nom: 'Menu 7 Moments', moments: 7, prix: '130 €', note: 'Sur réservation, deux jours avant' },
];
export const lunch = {
  titre: 'Lunch',
  quand: 'Du lundi au vendredi, à midi',
  lignes: [
    { nom: 'Lunch 2 services', moments: 2, prix: '42 €', note: 'Accueil, puis plats à la carte ou surprise' },
    { nom: 'Lunch 3 services', moments: 3, prix: '52 €', note: 'Accueil, puis plats à la carte ou surprise' },
  ],
  service: 'Servi en 60 minutes sur demande',
  options: [
    { nom: 'Verre de vin', prix: '12 €', note: 'Option sans alcool : 10 €' },
    { nom: 'Chariot de fromages affinés belges', prix: '16 €', note: 'Confits, fruits secs, pain maison' },
  ],
};
export const boissons = [
  { nom: 'Apéritif au verre', prix: '16 €' },
  { nom: 'Vin au verre', prix: '12 €' },
  { nom: 'Bière artisanale', prix: '6 €' },
  { nom: 'Eau', prix: '12 €' },
  { nom: 'Café ou thé', prix: '4 €' },
  { nom: 'Carte des vins', prix: 'de 44 € à 160 €' },
];

// Chiffres réels (histoire + spécialités de donnees.json).
export const chiffres = [
  { n: '8', l: 'tables au tout début, dans un coin de l’exploitation familiale' },
  { n: '45', l: 'variétés de légumes environ au potager, en bio sur sol vivant' },
  { n: '100', l: 'hectares environ pour tout le projet Bossimé' },
  { n: '40', l: 'personnes environ y travaillent à l’année' },
];
export const distinctions = ['Étoile verte Michelin', 'Jeune chef de l’année Gault&Millau'];
export const valeurs = [
  'Circuit court',
  'Agriculture biologique, variétés anciennes',
  'Zéro déchet, contenants réutilisables',
  'Emploi de qualité et talents',
];
export const avis = [
  { texte: 'Merveilleux endroit, on se laisse porter par un menu créatif et inattendu.', qui: '@herverose06, sur Mapstr' },
  { texte: 'Excellent ! Et j’adore la démarche intégrée avec les maraîchers.', qui: '@fredcote, sur Mapstr' },
];
export const presse = {
  media: 'L’Avenir',
  titre: 'Bossimé : Ludovic Vanackere, le chef devenu patron aux champs et à la ville',
  date: '22 janvier 2024',
  url: 'https://www.lavenir.net/regions/namur/2024/01/22/bossime-ludovic-vanackere-le-chef-devenu-patron-aux-champs-et-a-la-ville-E7ICSCYQXFEXLHQ4CYB5Y52PLU/',
};
