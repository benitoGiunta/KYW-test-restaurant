// Source unique : data/restaurants/tariki/donnees.json (lecture seule).
import d from '../../../../data/restaurants/tariki/donnees.json';

export const R = d;

export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const lien = (p = '') => `${base}${p}`;

export const tel = d.telephone; // +32 492 92 18 39
export const telHref = 'tel:' + d.telephone.replace(/\s/g, '');
export const reservationUrl = d.reservation.url;
export const instagram = d.reseaux.instagram;
export const email = d.email;
export const adresse = `${d.adresse.rue} ${d.adresse.numero}`;
export const ville = `${d.adresse.cp} ${d.adresse.commune}`;
export const mapsUrl =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent(`${adresse}, ${ville}, Belgique`);

export const jours = [
  ['lundi', 'Lundi'],
  ['mardi', 'Mardi'],
  ['mercredi', 'Mercredi'],
  ['jeudi', 'Jeudi'],
  ['vendredi', 'Vendredi'],
  ['samedi', 'Samedi'],
  ['dimanche', 'Dimanche'],
] as const;

export const horaires = jours.map(([k, label], i) => {
  const v = (d.horaires as Record<string, string>)[k];
  const plages = v === 'fermé' ? [] : v.split(',').map((s) => s.trim().replace('-', '–'));
  return { k, label, idx: (i + 1) % 7, plages };
});

const soirCats = ['À grignoter', 'À partager', 'Au feu de bois', 'Accompagnements', 'Desserts'];
export const carteSoir = d.carte.filter((c) => soirCats.includes(c.categorie));
export const carteMidi = d.carte.find((c) => c.categorie.startsWith('Midi'))!;
export const formuleMidi = d.menus.find((m) => m.nom === 'Formule midi')!;
export const debutVoyage = d.menus.find((m) => m.nom.startsWith('Le début du voyage'))!;
export const feuDeBois = d.carte.find((c) => c.categorie === 'Au feu de bois')!;

export const prix = (n: number) => `${Number.isInteger(n) ? n : n.toFixed(2).replace('.', ',')}`;

// Le chemin : pays du récit (site du client), noms arabes usuels.
export const chemin = [
  { fr: 'Syrie', ar: 'سوريا' },
  { fr: 'Liban', ar: 'لبنان' },
  { fr: 'Turquie', ar: 'تركيا' },
  { fr: 'Grèce', ar: 'اليونان' },
  { fr: 'Belgique', ar: 'بلجيكا' },
];

export const presse = d.presse[0];
