import d from './donnees.json';

export const tel = '081 34 37 89';
export const telHref = 'tel:+3281343789';
export const shopUrl = 'https://www.yayami.be/shop/';
export const site = {
  adresse: 'Rue de Bruxelles 15, 5000 Namur',
  osm: 'https://www.openstreetmap.org/?mlat=50.4652249&mlon=4.8631295#map=18/50.4652249/4.8631295',
  itineraire: 'https://www.google.com/maps/dir/?api=1&destination=Rue+de+Bruxelles+15+5000+Namur',
  codesLivraison: ['5000', '5001', '5002', '5003', '5004', '5020', '5100'],
  paiement: d.offre_pratique.paiement,
};

export type Row = { n: number | null; nom: string; desc: string | null; prix: string };

/** « 4.50 € » → « 4,50 € » (espace insécable). */
export const prix = (p: string) => p.replace('.', ',').replace(/\s*€/, '\u00a0€');
const fixDesc = (s: string | null) => (s ? s.replace(/\bpieces\b/g, 'pièces') : null);

function row(nom: string, description: string | null, p: string): Row {
  const m = nom.match(/^(\d+)\.\s*(.+)$/);
  return { n: m ? Number(m[1]) : null, nom: m ? m[2] : nom, desc: fixDesc(description), prix: prix(p) };
}

export type Cat = { id: string; nom: string; jp: string; rows: Row[] };
const meta: Record<string, { id: string; jp: string }> = {
  Nigiri: { id: 'nigiri', jp: '握り' },
  Maki: { id: 'maki', jp: '巻き' },
  Temaki: { id: 'temaki', jp: '手巻き' },
  'Plats chauds': { id: 'plats-chauds', jp: '温かい料理' },
  Salades: { id: 'salades', jp: 'サラダ' },
  Bières: { id: 'bieres', jp: 'ビール' },
  Boissons: { id: 'boissons', jp: '飲み物' },
};

export const categories: Cat[] = d.carte.map((c) => ({
  id: meta[c.categorie].id,
  jp: meta[c.categorie].jp,
  nom: c.categorie,
  rows: c.plats.map((p) => row(p.nom, p.description, p.prix)).sort((a, b) => (a.n ?? 0) - (b.n ?? 0)),
}));

export const menus: Cat = {
  id: 'menus',
  nom: 'Menus & box',
  jp: 'セット',
  rows: d.menus.map((m) => row(m.nom.replace(/^Menu miyako$/, 'Menu Miyako'), m.description, m.prix)),
};

/** Ordre de la carte du site actuel : Nigiri, Maki, Temaki, Menu, Plats chauds, Salades, Bières, Boissons. */
export const carte: Cat[] = [...categories.slice(0, 3), menus, ...categories.slice(3)];

export const minPrix = (c: Cat) => {
  const v = Math.min(...c.rows.map((r) => Number(r.prix.replace(',', '.').replace(/[^\d.]/g, ''))));
  return prix(v.toFixed(2) + ' €');
};

/** Compositions des menus : la source les donne en un bloc ; on les découpe en items « n produit ». */
export const items = (desc: string | null) =>
  desc ? desc.split(/\s(?=\d+\s)/).map((s) => s.trim()).filter(Boolean) : [];
