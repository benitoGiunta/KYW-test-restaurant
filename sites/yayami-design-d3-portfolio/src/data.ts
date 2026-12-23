// Faits : uniquement data/restaurants/yayami/donnees.json (lecture seule).
import d from '../../../data/restaurants/yayami/donnees.json';

export const nom = d.nom;
export const baseline = d.baseline;
export const adresse = d.adresse;
export const adresseLigne = `${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} ${d.adresse.commune}`;
export const tel = d.telephone;
export const telHref = 'tel:+32' + d.telephone.replace(/\s/g, '').replace(/^0/, '');
export const commande = d.reservation.url;
export const geo = d.geo;
export const itineraire = `https://www.openstreetmap.org/?mlat=${d.geo.lat}&mlon=${d.geo.lon}#map=18/${d.geo.lat}/${d.geo.lon}`;
export const offre = d.offre_pratique;
export const horaires = d.horaires as Record<string, string>;

export type Plat = { num: string | null; nom: string; meta: string | null; prix: string };

const pieces = (s: string | null) => (s ? s.replace(/pieces/i, 'pièces') : null);
// « 1,50 € » à la belge
export const prix = (s: string) => s.replace('.', ',').replace(/\s*€/, '\u202f€');

function plat(p: { nom: string; description: string | null; prix: string }): Plat {
  const m = p.nom.match(/^(\d+)\.\s*(.*)$/);
  return { num: m ? m[1] : null, nom: m ? m[2] : p.nom, meta: pieces(p.description), prix: prix(p.prix) };
}

const cat = (n: string) => {
  const c = d.carte.find((c) => c.categorie === n);
  if (!c) throw new Error('catégorie absente : ' + n);
  return c.plats.map(plat).sort((a, b) => Number(a.num ?? 0) - Number(b.num ?? 0));
};

export const nigiri = cat('Nigiri');
export const maki = cat('Maki');
export const temaki = cat('Temaki');
export const chauds = cat('Plats chauds');
export const salades = cat('Salades');
export const bieres = d.carte.find((c) => c.categorie === 'Bières')!.plats.map(plat);
export const boissons = d.carte.find((c) => c.categorie === 'Boissons')!.plats.map(plat);

export type Menu = { nom: string; compo: string[]; prix: string };
export const menus: Menu[] = d.menus.map((m) => ({
  nom: m.nom.replace(/^Menu miyako$/, 'Menu Miyako'),
  compo: m.description ? m.description.split(/\s(?=\d)/).map((s) => s.trim()) : [],
  prix: prix(m.prix),
}));

const num = (p: string) => Number(p.replace(/[^\d,]/g, '').replace(',', '.'));
export function fourchette(list: { prix: string }[]) {
  const v = list.map((x) => num(x.prix));
  const lo = Math.min(...v), hi = Math.max(...v);
  const f = (n: number) => n.toFixed(2).replace('.', ',') + '\u202f€';
  return lo === hi ? f(lo) : `${f(lo)} à ${f(hi)}`;
}

export const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
export function creneaux(s: string) {
  return s.split(',').map((x) => {
    const [a, b] = x.trim().split('-');
    const h = (t: string) => { const [H, M] = t.split(':').map(Number); return H + M / 60; };
    return { de: a, a: b, h0: h(a), h1: h(b) };
  });
}
