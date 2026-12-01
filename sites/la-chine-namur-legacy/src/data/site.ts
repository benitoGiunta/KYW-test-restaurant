import d from './donnees.json';

const nbsp = ' ';
export const prix = (n: number) => (Number.isInteger(n) ? `${n}${nbsp}€` : `${n.toFixed(2).replace('.', ',')}${nbsp}€`);
const slugify = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const site = {
  nom: 'La Chine',
  nomLong: 'Restaurant La Chine',
  tel: '081 41 47 88',
  telHref: 'tel:+3281414788',
  email: d.email,
  adresse: { rue: 'Chaussée de Louvain 165', ville: '5000 Namur' },
  // lien d'itinéraire repris du site actuel (wiring conservé)
  itineraire: 'https://www.google.com/maps/dir/?api=1&destination=Restaurant+La+Chine+Chauss%C3%A9e+de+Louvain+165+Namur',
  facebook: d.reseaux.facebook as string,
  pdf: 'carte-2026.pdf',
};

const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'] as const;
export const horaires = jours.map((j) => {
  const v = (d.horaires as Record<string, string>)[j];
  const ferme = v.startsWith('fermé');
  const plages = ferme ? [] : v.split(', ').map((p) => p.split('-') as [string, string]);
  return { jour: j, ferme, plages, note: ferme ? 'Fermé, sauf jour férié' : '' };
});

export const categories = d.carte.map((c) => {
  const nums = c.plats.map((p) => Number(p.numero));
  const prixs = c.plats.map((p) => p.prix as number);
  return { nom: c.categorie, slug: slugify(c.categorie), plats: c.plats, n: c.plats.length, de: Math.min(...nums), a: Math.max(...nums), min: Math.min(...prixs) };
});
export const totalPlats = categories.reduce((s, c) => s + c.n, 0);

export const menus = [
  { nom: 'Menu', note: 'Potage et entrée au choix, puis un plat au choix', prix: d.menus[0].prix as number, texte: d.menus[0].description as string },
  { nom: 'Menu dès deux couverts', note: 'Prix par personne, minimum 2 couverts', prix: d.menus[1].prix as number, texte: d.menus[1].description as string },
];

export const specialites = [
  'Canard laqué, en six préparations dont le spécial de Pékin',
  'Cuisses de grenouilles à l’ail, la spécialité maison',
  'Cuisine du Sichuan, marmites et plats « spécial Sichuan »',
  'Dim sum et spécialités cuites à la vapeur',
];
