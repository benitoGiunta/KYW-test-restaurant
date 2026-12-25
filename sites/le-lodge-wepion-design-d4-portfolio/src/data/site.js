// Faits tirés de donnees.json uniquement (copie locale du dossier client).
import d from './donnees.json';

export const NOM = d.nom; // « Le Lodge Wépion »
export const TEL_RESA = { affiche: '0496 92 55 13', lien: 'tel:+32496925513' }; // accueil actuel (Wine & More)
export const TEL_WEPION = { affiche: '+32 81 40 08 91', lien: 'tel:' + d.telephone.replace(/\s/g, '') };
export const RESA_URL = d.reservation.url;
export const EMAIL = d.email;
export const FACEBOOK = d.reseaux.facebook;
export const INSTAGRAM = d.reseaux.instagram;
export const ADRESSE_WEPION = `${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} Wépion`;
export const MAPS_WEPION = `https://www.google.com/maps/search/?api=1&query=${d.geo.lat},${d.geo.lon}`;
export const ADRESSE_ACTUELLE = 'Chaussée de Marche 496, Erpent';
export const MAPS_ACTUELLE = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Wine & More, Chaussée de Marche 496, Erpent');

export const JOURS = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
export const horaire = (j) => d.horaires[j].replace('-', ' – ').replace(/:/g, ' h ');

export const prix = (n) => (Number.isInteger(n) ? `${n}` : n.toFixed(2).replace('.', ',')) + '\u00a0€';

const court = {
  'À partager': 'À partager',
  'Les entrées': 'Entrées',
  'Les salades': 'Salades',
  'Les viandes': 'Viandes',
  'Les tartares': 'Tartares',
  'Les burgers': 'Burgers',
  'Les poissons': 'Poissons',
  "Les pâtes artisanales (Mil'pat)": 'Pâtes',
  'Les suggestions du moment': 'Suggestions',
  'Pour les bambins': 'Bambins',
  'Accompagnements en supplément': 'Suppléments',
  'Nos glaces (Pagotini)': 'Glaces',
  'Desserts': 'Desserts',
  'Crêpes et gaufres': 'Crêpes et gaufres',
};
const slug = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const rubriques = d.carte.map((c) => {
  const boissons = c.categorie.startsWith('Boissons');
  const titre = boissons ? 'Boissons' : c.categorie;
  return {
    titre,
    court: boissons ? 'Boissons' : court[c.categorie] || titre,
    id: slug(boissons ? 'boissons' : court[c.categorie] || titre),
    note: boissons ? 'Extraits. La carte complète compte aussi eaux, softs, cafés Delahaut, bières, apéritifs, cocktails, mocktails, gins, whiskies et vins.' : null,
    plats: c.plats,
  };
});

const parTitre = Object.fromEntries(rubriques.map((r) => [r.titre, r]));
export const familles = [
  { id: 'commencer', titre: 'À partager sur la table, ou en entrée', photo: 'bol', rubriques: ['À partager', 'Les entrées', 'Les salades'] },
  { id: 'plats', titre: 'Ce qu\u2019on commande en plat, tartare compris', photo: 'panee', rubriques: ['Les viandes', 'Les tartares', 'Les burgers', 'Les poissons', "Les pâtes artisanales (Mil'pat)", 'Les suggestions du moment', 'Pour les bambins', 'Accompagnements en supplément'] },
  { id: 'sucre', titre: 'Le sucré, servi aussi l\u2019après-midi au tea-room', photo: 'meringue', rubriques: ['Nos glaces (Pagotini)', 'Desserts', 'Crêpes et gaufres'] },
  { id: 'boire', titre: 'À boire, de la pression au crémant', photo: null, rubriques: ['Boissons'] },
].map((f) => ({ ...f, rubriques: f.rubriques.map((t) => parTitre[t]) }));

const trouve = (cat, nom) => d.carte.find((c) => c.categorie.startsWith(cat)).plats.find((p) => p.nom === nom);
export const platsMaison = [
  trouve('Les viandes', 'Les boulettes maison'),
  trouve('Les viandes', 'Le vol-au-vent maison'),
  trouve('Les entrées', 'Croquettes de crevettes grises'),
  { ...trouve('Les tartares', "L'Italien"), nom: "Le tartare L'Italien" },
  { ...trouve('Les pâtes', 'La réginette aux scampis'), description: "Pâtes artisanales Mil'pat" },
];
export const douceurs = [
  { ...trouve('Crêpes et gaufres', 'Wépion'), nom: 'Crêpe ou gaufre Wépion' },
  trouve('Desserts', 'La coupe de fraises de Wépion'),
  trouve('Nos glaces', 'Dame blanche ou dame noire'),
  trouve('Desserts', 'Pain perdu brioché pur beurre'),
];
export const AVIS = d.extraits_avis;
