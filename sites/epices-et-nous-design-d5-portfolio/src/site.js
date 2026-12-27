// Seule source de faits : data/restaurants/epices-et-nous/donnees.json (lecture seule).
import d from '../../../data/restaurants/epices-et-nous/donnees.json';

export const donnees = d;
export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const lien = (p = '') => base + p.replace(/^\//, '');

// « 20,50 » → « 20,50 € » ; « 17 » → « 17 € »
export const prix = (p) => (p ? `${p} €` : null);

// « 12:00-13:45 » → « 12 h – 13 h 45 »
const heure = (h) => {
  const [hh, mm] = h.split(':');
  return `${Number(hh)} h${mm === '00' ? '' : ' ' + mm}`;
};
export const plage = (s) => s.split('-').map(heure).join(' – ');

export const JOURS = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
export const horaires = JOURS.map((j) => {
  const v = d.horaires[j];
  const ferme = !v || v === 'fermé';
  const plages = ferme ? [] : v.split(',').map((x) => x.trim());
  return {
    jour: j,
    court: j.slice(0, 3),
    ferme,
    plages: plages.map(plage),
    midi: plages.find((p) => Number(p.slice(0, 2)) < 16) ? plage(plages.find((p) => Number(p.slice(0, 2)) < 16)) : null,
    soir: plages.find((p) => Number(p.slice(0, 2)) >= 16) ? plage(plages.find((p) => Number(p.slice(0, 2)) >= 16)) : null,
  };
});

export const adresse = `${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} Erpent`;
export const telHref = 'tel:' + d.telephone.replace(/\s/g, '');
// Format belge national : 081 31 32 24
export const telAffiche = '0' + d.telephone.replace('+32 ', '');
export const reserver = d.reservation.url;
export const facebook = d.reseaux.facebook;
export const itineraire =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent(`${d.nom}, ${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} ${d.adresse.commune}`);

export const carte = d.carte;
export const menu = d.menus.find((m) => m.prix);
export const plat = (nom) => d.carte.flatMap((c) => c.plats).find((p) => p.nom === nom);
export const presse = d.presse;

// Résumé des horaires en une ligne (pied de page)
export const horairesLigne = 'Mardi au vendredi midi et soir, samedi soir. Fermé le dimanche et le lundi.';
