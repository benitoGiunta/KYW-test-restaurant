// Toutes les données viennent de data/restaurants/don-dino/donnees.json.
import donnees from '../../../data/restaurants/don-dino/donnees.json';
export const d = donnees as any;
export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const lien = (p = '') => base + p;
export const euro = (n: number) => n.toLocaleString('fr-BE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(/\u202f|\s/g, '\u00a0') + '\u00a0€';
export const heure = (h: string) => { const [a, b] = h.split(':'); return `${Number(a)}\u00a0h${b === '00' ? '' : '\u00a0' + b}`; };
export const plage = (p: string) => { const [o, c] = p.trim().split('-'); return `${heure(o)} – ${heure(c)}`; };
export const JOURS = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'] as const;
export const services = (j: string) => (d.horaires[j] as string).split(',').map((s) => s.trim());
export const adresse = `${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} Naninne (Namur)`;
export const telHref = 'tel:' + d.telephone.replace(/\s/g, '');
export const telAffiche = '081\u00a074\u00a015\u00a060';
export const reserver = d.reservation.url as string;
export const facebook = d.reseaux.facebook as string;
export const itineraire = `https://www.google.com/maps/dir/?api=1&destination=${d.geo.lat},${d.geo.lon}`;
export const horairesLigne = '7 jours sur 7 · midi 12\u00a0h – 14\u00a0h\u00a030 · soir 18\u00a0h – 22\u00a0h\u00a030 (23\u00a0h\u00a030 vendredi et samedi)';
export const slug = (s: string) => s.replace(/œ/g, 'oe').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
// Normalisation légère de la casse et de la ponctuation des descriptions (R11).
export const propre = (s: string | null) => s ? s.replace(/,(?=\S)/g, ', ').replace(/(c)arbonnara/gi, '$1arbonara').replace(/gorgonzala/gi, 'gorgonzola').replace(/Végétariene/g, 'Végétarienne').replace(/Parmiggiana/g, 'Parmigiana').replace(/\bpdt\b/g, 'pommes de terre').replace(/«\s*/g, '«\u00a0').replace(/\s*»/g, '\u00a0»') : null;
export const carte = (d.carte as any[]).map((r) => ({ ...r, id: slug(r.categorie), plats: r.plats.map((p: any) => ({ ...p, nom: propre(p.nom), description: propre(p.description) })) }));
export const plat = (nom: string) => { for (const r of carte) for (const p of r.plats) if (p.nom.startsWith(nom)) return p; throw new Error('plat absent : ' + nom); };
export const totalPlats = carte.reduce((s, r) => s + r.plats.length, 0);
export const GROUPES = [
  { titre: 'Pour commencer', ids: ['potages', 'entrees-froides', 'entrees-chaudes', 'salades'] },
  { titre: 'Pâtes et pizzas', ids: ['pates', 'gratines', 'pizzas'] },
  { titre: 'Poissons et viandes', ids: ['poissons', 'veau', 'boeuf', 'agneau', 'sauces'] },
];
