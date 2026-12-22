import doria from './data/doria.json';

export const data = doria;
export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const url = (p = '') => base + p.replace(/^\//, '');

export const prix = (n: number | null | undefined) => {
  if (n == null) return '';
  const s = Number.isInteger(n) ? String(n) : n.toFixed(2).replace('.', ',');
  return `${s} €`;
};

export const slug = (s: string) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export const tel = { affiche: '081 44 44 08', href: 'tel:+3281444408', intl: '+32 81 44 44 08' };
export const emporter = 'https://pizzy.be/pizzeria-doria';
export const facebook = 'https://www.facebook.com/pizzeriadoria/';
export const email = 'info@pizzeriadoria.be';
export const adresse = { rue: 'Rue Fond de Malonne 66', ville: '5020 Malonne (Namur)' };
export const carteOsm = 'https://www.openstreetmap.org/?mlat=50.44049&mlon=4.79503#map=17/50.44049/4.79503';
export const itineraire = 'https://www.google.com/maps/dir/?api=1&destination=50.44049,4.79503';

/** Horaires du site actuel. Jour 0 = dimanche. */
export const semaine: { jour: string; idx: number; plages: [string, string][] }[] = [
  { jour: 'Lundi', idx: 1, plages: [['12:00', '13:30'], ['18:00', '21:30']] },
  { jour: 'Mardi', idx: 2, plages: [] },
  { jour: 'Mercredi', idx: 3, plages: [] },
  { jour: 'Jeudi', idx: 4, plages: [['12:00', '13:30'], ['18:00', '21:30']] },
  { jour: 'Vendredi', idx: 5, plages: [['12:00', '13:30'], ['18:00', '22:00']] },
  { jour: 'Samedi', idx: 6, plages: [['12:00', '13:30'], ['18:00', '22:00']] },
  { jour: 'Dimanche', idx: 0, plages: [['18:00', '21:30']] },
];

export const fourchette = (cat: string) => {
  const c = data.carte.find((x) => x.categorie === cat);
  if (!c) return null;
  const p = c.plats.map((x) => x.prix).filter((x): x is number => typeof x === 'number');
  return { n: c.plats.length, min: Math.min(...p), max: Math.max(...p) };
};
