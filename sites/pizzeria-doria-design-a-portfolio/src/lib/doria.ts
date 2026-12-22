import data from '../data/doria.json';

export const d = data;
export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const href = (p = '') => base + p.replace(/^\//, '');

export const prix = (n: number | null | undefined) =>
  n == null ? 'à confirmer' : n.toFixed(2).replace('.', ',') + ' €';

const slugify = (s: string) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/&/g, 'et').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Ordre de la carte : on met la cuisine avant les boissons (l'ordre du PDF commence par les apéritifs).
const ordre = ['Salades & Antipasti', 'Pizzas', 'Pasta', 'Viandes', 'Glaces & Desserts', 'Apéritifs', 'Bières', 'Softs', 'Vins au verre et pichets', 'Vins (bouteilles 75 cl)', 'Café', 'Digestifs'];
const courts: Record<string, string> = {
  'Salades & Antipasti': 'Antipasti',
  'Glaces & Desserts': 'Desserts',
  'Vins au verre et pichets': 'Vins au verre',
  'Vins (bouteilles 75 cl)': 'Vins, bouteilles',
};

export const coffres = ordre
  .map((c) => d.carte.find((x) => x.categorie === c)!)
  .filter(Boolean)
  .map((c, i) => {
    const p = c.plats.map((x) => x.prix).filter((x): x is number => typeof x === 'number');
    return {
      n: String(i + 1).padStart(2, '0'),
      id: slugify(c.categorie),
      titre: c.categorie,
      court: courts[c.categorie] ?? c.categorie,
      plats: c.plats,
      min: Math.min(...p),
      max: Math.max(...p),
    };
  });

export const tel = d.telephone; // +32 81 44 44 08
export const telHref = 'tel:+3281444408';
export const telLocal = '081 44 44 08';

export const jours = [
  ['Lundi', d.horaires.lundi],
  ['Mardi', d.horaires.mardi],
  ['Mercredi', d.horaires.mercredi],
  ['Jeudi', d.horaires.jeudi],
  ['Vendredi', d.horaires.vendredi],
  ['Samedi', d.horaires.samedi],
  ['Dimanche', d.horaires.dimanche],
] as const;

export const fmtH = (s: string) => s === 'fermé' ? 'Fermé' : s.split(', ').map((r) => r.replace('-', ' – ')).join('  ·  ');
