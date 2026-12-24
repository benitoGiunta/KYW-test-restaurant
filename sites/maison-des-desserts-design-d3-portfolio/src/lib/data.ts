// Faits : uniquement data/restaurants/maison-des-desserts/donnees.json (lecture seule).
import d from '../../../../data/restaurants/maison-des-desserts/donnees.json';

export const R = d;
const PRIX_INCERTAIN = /\(à confirmer\)/i;

export interface Plat { nom: string; detail: string | null; prix: string | null }

/** Nettoie un texte de la donnée : retire les tournures de méthode, sans rien ajouter. */
export function net(s: string | null | undefined): string | null {
  if (!s) return null;
  if (/illisible/i.test(s)) return null;
  return s.replace(/^Selon le site\s*:\s*/i, '').replace(/\s*\(à confirmer\)/gi, '').trim() || null;
}

function prix(p: string | null | undefined): string | null {
  if (!p || PRIX_INCERTAIN.test(p)) return null; // prix incertain : affiché « sur place »
  return p.replace(/(\d) €/g, '$1\u00a0€');
}

export function categorie(debut: string): Plat[] {
  const c = d.carte.find((x) => x.categorie.startsWith(debut));
  if (!c) throw new Error(`Catégorie absente : ${debut}`);
  return c.plats.map((p) => ({ nom: p.nom, detail: net(p.description), prix: prix(p.prix) }));
}

export const tel = d.telephone;
export const telHref = 'tel:+32' + d.telephone.replace(/\s/g, '').replace(/^0/, '');
export const email = d.email;
export const adresse = `${d.adresse.rue} ${d.adresse.numero}`;
export const ville = `${d.adresse.cp} ${d.adresse.commune}`;
export const boutique = 'https://shop.lamaisondesdesserts.be';
export const osm = `https://www.openstreetmap.org/?mlat=${d.geo.lat}&mlon=${d.geo.lon}#map=18/${d.geo.lat}/${d.geo.lon}`;
export const gmaps = `https://www.google.com/maps/search/?api=1&query=${d.geo.lat},${d.geo.lon}`;

const JOURS = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'] as const;
export const semaine = JOURS.map((j) => {
  const v = (d.horaires as Record<string, string>)[j];
  return { jour: j, texte: v === 'fermé' ? 'Fermé' : v.replace(/(\d\d):(\d\d)/g, (_, h, m) => `${+h}h${m}`).replace('-', '–') };
});
