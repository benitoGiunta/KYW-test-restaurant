import data from '../data/doria.json';

export const d = data;
export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const href = (p = '') => base + p.replace(/^\//, '');

export const prix = (n) =>
  n == null ? '' : n.toLocaleString('fr-BE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';

// « 12:00-13:30, 18:00-21:30 » → « 12 h – 13 h 30 · 18 h – 21 h 30 »
const h = (t) => { const [hh, mm] = t.split(':'); return `${+hh}\u00A0h${mm !== '00' ? '\u00A0' + mm : ''}`; };
export const plage = (s) =>
  s === 'fermé' ? 'Fermé' : s.split(',').map((p) => p.trim().split('-').map(h).join('\u00A0–\u00A0')).join(' · ');

export const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];

export const tel = { affiche: '081 44 44 08', href: 'tel:+3281444408' };
export const adresse = `${data.adresse.rue} ${data.adresse.numero}, ${data.adresse.cp} Malonne (Namur)`;
export const osm = `https://www.openstreetmap.org/?mlat=${data.geo.lat}&mlon=${data.geo.lon}#map=18/${data.geo.lat}/${data.geo.lon}`;
export const itineraire = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent('Rue Fond de Malonne 66, 5020 Malonne')}`;

export const categorie = (nom) => data.carte.find((c) => c.categorie === nom);
export const slug = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const num = (i) => String(i + 1).padStart(2, '0');

// Ordre d'affichage des « coffres » : la cuisine d'abord, les boissons ensuite (catégories et prix inchangés).
export const ordre = ['Salades & Antipasti', 'Pizzas', 'Pasta', 'Viandes', 'Glaces & Desserts', 'Apéritifs', 'Bières', 'Softs', 'Café', 'Digestifs', 'Vins (bouteilles 75 cl)', 'Vins au verre et pichets'];
export const coffres = ordre.map((nom, i) => ({ c: categorie(nom), n: num(i) }));
export const coffreNum = (nom) => num(ordre.indexOf(nom));
