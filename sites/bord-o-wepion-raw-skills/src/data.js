// Toutes les données viennent de data/restaurants/bord-o-wepion/donnees.json (normalisées dans data.json).
import d from './data.json';

export const nom = d.nom; // Bord’O
export const baseline = d.baseline;
export const adresse = d.adresse;
export const tel = d.tel; // 081/812 229
export const telHref = 'tel:+3281812229';
export const telAffiche = '081 81 22 29';
export const email = d.email;
export const reservation = d.reservation;
export const carte = d.carte;
export const boissons = d.boissons;
export const accompagnements = d.accompagnements;
export const sauces = d.sauces;
export const adresseLigne = `${adresse.rue} ${adresse.numero}, ${adresse.cp} Wépion`;
export const osm = `https://www.openstreetmap.org/search?query=${encodeURIComponent(`${adresse.rue} ${adresse.numero}, ${adresse.cp} Wépion`)}`;

// Horaires (donnees.json : horaires + horaires_note). Cuisine lun-sam 12:00-14:30 et 18:30-22:30,
// dimanche et jours fériés 12:00-22:30 en continu ; la brasserie reste ouverte de 12:00 à 22:30.
const semaine = [{ debut: 12, fin: 14.5 }, { debut: 18.5, fin: 22.5 }];
export const horaires = [
  { jour: 'Lundi', court: 'Lu', services: semaine },
  { jour: 'Mardi', court: 'Ma', services: semaine },
  { jour: 'Mercredi', court: 'Me', services: semaine },
  { jour: 'Jeudi', court: 'Je', services: semaine },
  { jour: 'Vendredi', court: 'Ve', services: semaine },
  { jour: 'Samedi', court: 'Sa', services: semaine },
  { jour: 'Dimanche et jours fériés', court: 'Di', services: [{ debut: 12, fin: 22.5 }] },
];
export const heure = (h) => { const e = Math.floor(h); const m = Math.round((h - e) * 60); return m ? `${e}\u00a0h\u00a0${String(m).padStart(2, '0')}` : `${e}\u00a0h`; };
export const horairesLigne = 'Cuisine 7 jours sur 7 : 12\u00a0h – 14\u00a0h\u00a030 et 18\u00a0h\u00a030 – 22\u00a0h\u00a030, en continu le dimanche';

// Spécialités nommées (donnees.json > specialites), prix relus dans la carte.
const trouve = (n) => carte.flatMap((f) => f.plats).find((p) => p.nom.toLowerCase().includes(n.toLowerCase()));
export const signatures = [
  ['Tartare Signature', 'brioche dorée, crème truffée'],
  ['Os à moelle', 'pleurotes poêlés, pain toasté'],
  ['Ris de veau', null],
  ['Côte à l’os', null],
  ['Pithiviers', null],
  ['Bouillabaisse', null],
].map(([n, note]) => { const p = trouve(n); return p ? { nom: p.nom, note: note || p.desc, prix: p.prix } : null; }).filter(Boolean);

// Offres datées (R14) : affichées selon la date du build, sinon absentes.
const maintenant = new Date();
const m = maintenant.getMonth() + 1, j = maintenant.getDate();
const an = maintenant.getFullYear();
const anFetes = m === 1 ? an - 1 : an; // la période des fêtes chevauche deux années
const ecailler = d.menus.find((x) => x.nom.startsWith('Le Comptoir'));
const valentin = d.menus.find((x) => x.nom.includes('Saint-Valentin'));
export const offres = [
  ((m === 12 && j >= 5) || (m === 1 && j <= 1)) && ecailler && {
    titre: 'Le Comptoir de l’Écailler', debut: `${anFetes}-12-05`, fin: `${anFetes + 1}-01-01`, periode: 'du 5 décembre au 1er janvier', prix: '35 €, 62 € et 85 € (pour deux)',
    texte: 'Plateaux de fruits de mer : L’Écailler, Le Royal et Le Prestige. Huîtres à la pièce, coquillages et crustacés à la carte. Plateaux à emporter les 24, 25 et 31 décembre et le 1er janvier.',
  },
  ((m === 1 && j >= 20) || (m === 2 && j <= 14)) && valentin && {
    titre: 'Menu de la Saint-Valentin', debut: `${an}-01-20`, fin: `${an}-02-14`, periode: 'pour la Saint-Valentin', prix: '75 € par personne',
    texte: 'Trois mises en bouche, deux entrées, deux plats et trois desserts au choix, dont le carré d’agneau à la croûte de pistache et le dos de skrei au vin blanc.',
  },
].filter(Boolean);
