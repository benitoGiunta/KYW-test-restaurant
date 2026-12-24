// Faits : uniquement depuis data/restaurants/wok-de-jin/donnees.json (importé, jamais recopié à la main).
import d from '../../../../data/restaurants/wok-de-jin/donnees.json';

export const R = d;

export const adresseLigne = `${d.adresse.rue} ${d.adresse.numero}`;
export const adresseVille = `${d.adresse.cp} ${d.adresse.commune}`;
export const telHref = `tel:+32${d.telephone.replace(/\s/g, '').replace(/^0/, '')}`;
export const reservationUrl = d.reservation.url;
export const mapsUrl = 'https://' + (d.reseaux.autre.match(/maps\.app\.goo\.gl\/[\w]+/) || [''])[0];

const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
export const horaires = jours.map((j) => ({
  jour: j.charAt(0).toUpperCase() + j.slice(1),
  ferme: d.horaires[j] === 'fermé',
  plages: d.horaires[j] === 'fermé' ? [] : d.horaires[j].split(',').map((p) => p.trim().replace('-', '–')),
}));
// Résumé d'une ligne (pied de page) : calculé à partir des horaires.
const fermes = horaires.filter((h) => h.ferme).map((h) => h.jour.toLowerCase());
const ouverts = horaires.filter((h) => !h.ferme);
const memes = ouverts.every((h) => h.plages.join() === ouverts[0].plages.join());
export const horairesResume = memes
  ? { jours: `Tous les jours sauf le ${fermes.join(' et le ')}`, plages: ouverts[0].plages }
  : null;

const m = (nom) => d.menus.find((x) => x.nom === nom);
const creneaux = [
  ['Midi', 'midi'],
  ['Soir en semaine', 'soir en semaine'],
  ['Week-end et jours fériés', 'week-end et jours fériés'],
];
export const formules = {
  seul: creneaux.map(([label, k]) => ({ label, ...m(`Buffet seul · ${k}`) })),
  boissons: creneaux.map(([label, k]) => ({ label, ...m(`Buffet et boissons · ${k}`) })),
};
export const prixMidi = m('Buffet seul · midi').prix;
export const enfants = m('Enfants');
export const anniversaire = m('Anniversaire');
export const reveillon = d.menus.find((x) => x.nom.startsWith('Réveillon'));
export const buffet = d.carte[0];
// La description du buffet, découpée en ses quatre rubriques (texte de donnees.json).
export const rubriquesBuffet = buffet.plats[0].description.split(';').map((s) => s.trim());
