import d from './donnees.json';

export const resto = d;
export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const url = (p = '') => `${base}${p.replace(/^\//, '')}`;

/** "4.50 €" → "4,50 €" (format belge) */
export const prix = (p: string | null) => (p ? p.replace('.', ',').replace(/\s*€/, '\u00a0€') : '');
export const prixNum = (p: string) => parseFloat(p.replace(',', '.'));

/** "12. Croustillante" → { n: "12", nom: "Croustillante" } */
export const splitNom = (s: string) => {
  const m = s.match(/^(\d+)\.\s*(.+)$/);
  return m ? { n: m[1], nom: m[2] } : { n: null as string | null, nom: s };
};

/** "pieces" → "pièces" ; null → '' */
export const desc = (s: string | null) => (s ? s.replace(/pieces/g, 'pièces') : '');

/** Composition d'un menu : "3 sushi saumon 3 sushi thon" → ["3 sushi saumon", "3 sushi thon"] */
export const compo = (s: string | null) =>
  s ? s.split(/\s(?=\d+\s)/).map((x) => x.trim()).filter(Boolean) : [];

export const slug = (s: string) =>
  s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const tel = '081\u00a034\u00a037\u00a089';
export const telHref = 'tel:+3281343789';
export const commande = 'https://www.yayami.be/shop/';
export const adresse = 'Rue de Bruxelles 15, 5000 Namur';
export const carteOSM = `https://www.openstreetmap.org/?mlat=${d.geo.lat}&mlon=${d.geo.lon}#map=18/${d.geo.lat}/${d.geo.lon}`;

export const pages = [
  { href: '', label: 'Accueil' },
  { href: 'carte/', label: 'La carte' },
  { href: 'menus/', label: 'Menus & box' },
  { href: 'esprit/', label: 'L’esprit' },
  { href: 'infos/', label: 'Infos pratiques' },
];

/** Prix le plus bas d'une catégorie */
export const desPrix = (cat: string) => {
  const c = d.carte.find((x) => x.categorie === cat);
  if (!c) return '';
  const min = Math.min(...c.plats.map((p) => prixNum(p.prix)));
  return prix(min.toFixed(2) + ' €');
};
