import d from '../../../data/restaurants/epices-et-nous/donnees.json';
export const R = d;
export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const u = (p = '') => base + p;
export const tel = 'tel:' + d.telephone.replace(/\s+/g, '');
export const adresse1 = `${d.adresse.rue} ${d.adresse.numero}`;
export const adresse2 = `${d.adresse.cp} ${d.adresse.commune}`;
export const maps = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(`${adresse1}, ${d.adresse.cp} Erpent`);
export const prix = (p: string | null) => (p ? `${p} €` : '');
/** "12:00-13:45" → "12:00 – 13:45" */
export const plage = (s: string) => s.replace('-', ' – ');
export const jours = Object.entries(d.horaires).map(([j, v]) => {
  const parts = v === 'fermé' ? [] : v.split(',').map((x) => x.trim());
  const midi = parts.find((p) => p.startsWith('12')) ?? null;
  const soir = parts.find((p) => p.startsWith('19')) ?? null;
  return { jour: j[0].toUpperCase() + j.slice(1), midi, soir };
});
/** Résumé d'une ligne, tiré des horaires. */
export const resume = 'Midi du mardi au vendredi, soir du mardi au samedi.';
