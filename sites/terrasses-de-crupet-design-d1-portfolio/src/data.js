// Faits : uniquement data/restaurants/terrasses-de-crupet/donnees.json (lecture seule).
import d from '../../../data/restaurants/terrasses-de-crupet/donnees.json';

export const R = d;
export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const href = (p = '') => base + p.replace(/^\//, '');

export const telHref = 'tel:+32' + d.telephone.replace(/\s/g, '').replace(/^0/, '');
export const adresseLigne = `${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} ${d.adresse.commune}`;
export const mapsHref =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent(`${d.nom}, ${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} Crupet`);

// « 12:00-14:00 » -> « 12 h – 14 h »
const h = (s) => s.trim().replace(/^0/, '').replace(/:00$/, ' h').replace(/:(\d\d)$/, ' h $1');
export const plage = (s) => s.split('-').map(h).join(' – ');
export const plages = (txt) => txt.split(',').map(plage);

export const jours = Object.entries(d.horaires); // [["lundi","12:00-14:00, 18:00-22:00"], …]
const tousIdentiques = jours.every(([, v]) => v === jours[0][1]);
export const resumeHoraires = tousIdentiques
  ? `Tous les jours, ${plages(jours[0][1]).join(' et ')}`
  : null;

export const categorie = (nom) => d.carte.find((c) => c.categorie === nom);
export const plat = (nom) => d.carte.flatMap((c) => c.plats).find((p) => p.nom.startsWith(nom));
export const slug = (s) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
