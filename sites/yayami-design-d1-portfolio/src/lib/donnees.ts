// Seule source des faits : data/restaurants/yayami/donnees.json (lecture seule).
import d from '../../../../data/restaurants/yayami/donnees.json';

export const donnees = d;

/** « 4.50 € » → « 4,50 € » (espace insécable). */
export const prix = (p: string | null) => (p ? p.replace('.', ',').replace(/\s*€/, '\u00a0€') : '');

/** « 16. Nouilles udon au poulet » → numéro + nom sans numéro. */
export const sansNumero = (nom: string) => nom.replace(/^\d+\.\s*/, '');
const numero = (nom: string) => Number((nom.match(/^(\d+)\./) || [])[1] ?? 999);

/** « 2 pieces » → « 2 pièces » ; compositions de menus séparées par des virgules. */
export const description = (t: string | null) => {
  if (!t) return '';
  let s = t.replace(/pieces/g, 'pièces');
  s = s.replace(/\s+(?=\d+\s)/g, ', ');
  return s.charAt(0).toUpperCase() + s.slice(1);
};

export const slug = (t: string) =>
  t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export type Plat = { nom: string; description: string | null; prix: string };
export type Rubrique = { titre: string; id: string; plats: Plat[] };

/** Rubriques de la carte dans l'ordre de donnees.json ; « Menus et box » placé après les sushi (Temaki). */
export function rubriques(): Rubrique[] {
  const r: Rubrique[] = d.carte.map((c) => ({
    titre: c.categorie,
    id: slug(c.categorie),
    plats: [...c.plats].sort((a, b) => numero(a.nom) - numero(b.nom)).map((p) => ({ nom: sansNumero(p.nom), description: p.description, prix: p.prix })),
  }));
  const menus: Rubrique = { titre: 'Menus et box', id: 'menus', plats: d.menus.map((m) => ({ nom: m.nom, description: m.description, prix: m.prix })) };
  const i = r.findIndex((x) => x.id === 'temaki');
  r.splice(i + 1, 0, menus);
  return r;
}

export const adresse = `${d.adresse.numero} ${d.adresse.rue.replace(/^Rue/, 'rue')}, ${d.adresse.cp} ${d.adresse.commune}`;
export const tel = d.telephone;
export const telHref = 'tel:+32' + d.telephone.replace(/\s/g, '').replace(/^0/, '');
export const commande = d.reservation.url;
export const itineraire = `https://www.openstreetmap.org/?mlat=${d.geo.lat}&mlon=${d.geo.lon}#map=18/${d.geo.lat}/${d.geo.lon}`;

/** « 12:00-14:00, 18:00-22:00 » → ['12:00–14:00', '18:00–22:00'] */
export const plages = (h: string) => h.split(',').map((s) => s.trim().replace('-', '–'));
export const tousLesJoursIdentiques = new Set(Object.values(d.horaires)).size === 1;
