// Faits : uniquement data/restaurants/terrasses-de-crupet/donnees.json (lecture seule).
import d from '../../../../data/restaurants/terrasses-de-crupet/donnees.json';

export const R = d;
export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const lien = (p = '') => base + p.replace(/^\//, '');

export const telHref = 'tel:+32' + d.telephone.replace(/\s/g, '').replace(/^0/, '');
export const adresseLigne = `${d.adresse.rue} ${d.adresse.numero}`;
export const communeLigne = `${d.adresse.cp} ${d.adresse.commune}`;
export const itineraire =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent(`${d.nom}, ${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} Crupet`);

const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'] as const;
export const horaires = jours.map((j) => ({
  jour: j[0].toUpperCase() + j.slice(1),
  plages: (d.horaires as Record<string, string>)[j].split(',').map((s) => s.trim().replace('-', '–')),
}));
export const memesHoraires = new Set(jours.map((j) => (d.horaires as Record<string, string>)[j])).size === 1;
export const plagesCommunes = horaires[0].plages;

/** Prix d'un plat de la carte par son nom exact (null si absent). */
export function prix(nom: string): string | null {
  for (const c of d.carte) for (const p of c.plats) if (p.nom === nom) return p.prix;
  return null;
}
export const ancre = (s: string) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
