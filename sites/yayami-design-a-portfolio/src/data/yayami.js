// Données Yayami Sushi : extraites de data/restaurants/yayami/donnees.json (site yayami.be, relevé du 19/11/2026).
// Aucune donnée ajoutée. Les noms sont nettoyés (numéro séparé), « pieces » devient « pièces ».
import raw from '../../../../data/restaurants/yayami/donnees.json';

const prix = (p) => p.replace(' €', '').replace('.', ',');
const pieces = (d) => (d ? d.replace(/pieces?/i, 'pièces') : null);

const split = (nom) => {
  const m = nom.match(/^(\d+)\.\s*(.+)$/);
  return m ? { num: Number(m[1]), nom: m[2] } : { num: null, nom };
};
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

export const tel = raw.telephone; // 081 34 37 89
export const telHref = 'tel:+3281343789';
export const commande = 'https://www.yayami.be/shop/';
export const adresse = `${raw.adresse.rue} ${raw.adresse.numero}, ${raw.adresse.cp} ${raw.adresse.commune}`;
export const geo = raw.geo;
export const osm = `https://www.openstreetmap.org/?mlat=${raw.geo.lat}&mlon=${raw.geo.lon}#map=18/${raw.geo.lat}/${raw.geo.lon}`;
export const itineraire = `https://www.google.com/maps/dir/?api=1&destination=${raw.geo.lat},${raw.geo.lon}`;
export const horaires = raw.horaires;
export const zones = ['5000', '5001', '5002', '5003', '5004', '5020', '5100'];
export const paiement = raw.offre_pratique.paiement;

const slugs = {
  Nigiri: 'nigiri', Maki: 'maki', Temaki: 'temaki', 'Plats chauds': 'plats-chauds',
  Salades: 'salades', 'Bières': 'bieres', Boissons: 'boissons',
};

// Définitions courtes reprises du site actuel (yayami.be, section « Faites votre choix »).
export const definitions = {
  nigiri: "Petite boule de riz vinaigrée, recouverte d'une tranche de poisson.",
  maki: "Un rouleau d'algue nori séchée, entouré de riz.",
  temaki: "Un cône formé d'une feuille d'algue séchée, rempli de riz et d'autres ingrédients.",
  menus: 'Plusieurs variétés réunies dans une même boîte.',
  'plats-chauds': 'Riz et nouilles sautés, raviolis grillés, brochettes et fritures.',
  salades: 'Fraîches, à prendre en entrée ou à côté des sushi.',
  bieres: 'Blondes et légères, trois bières japonaises.',
  boissons: 'La limonade ramune, en quatre parfums.',
};

export const categories = raw.carte.map((c) => {
  const plats = c.plats
    .map((p) => ({ ...split(p.nom), detail: pieces(p.description), prix: prix(p.prix) }))
    .map((p) => ({ ...p, nom: cap(p.nom), detail: p.detail ? cap(p.detail) : null }))
    .sort((a, b) => (a.num ?? 0) - (b.num ?? 0));
  const nums = plats.map((p) => p.num).filter((n) => n != null);
  const valeurs = plats.map((p) => Number(p.prix.replace(',', '.')));
  return {
    nom: c.categorie,
    slug: slugs[c.categorie],
    plats,
    de: nums.length ? Math.min(...nums) : null,
    a: nums.length ? Math.max(...nums) : null,
    min: Math.min(...valeurs),
    max: Math.max(...valeurs),
  };
});

// Compositions : « 3 sushi saumon 3 sushi thon » → [[3,'sushi saumon'],[3,'sushi thon']]
const compo = (d) => {
  if (!d) return [];
  const parts = d.split(/\s(?=\d+\s)|\/(?=\d+\s)/);
  return parts.map((s) => {
    const m = s.trim().match(/^(\d+)\s+(.+)$/);
    return m ? [m[1], m[2]] : ['', s.trim()];
  });
};

export const menus = raw.menus.map((m) => ({
  nom: cap(m.nom),
  prix: prix(m.prix),
  compo: compo(m.description),
}));

export const euros = (n) => n.toFixed(2).replace('.', ',');

// Suites de numéros contiguës : [1,2,3,8] → « 1–3 · 8 »
export const runs = (plats) => {
  const n = [...new Set(plats.map((p) => p.num).filter((x) => x != null))].sort((a, b) => a - b);
  const out = [];
  for (let i = 0; i < n.length; i++) {
    let j = i;
    while (j + 1 < n.length && n[j + 1] === n[j] + 1) j++;
    out.push(i === j ? `${n[i]}` : `${n[i]}–${n[j]}`);
    i = j;
  }
  return out;
};
export const pad = (x) => String(x).padStart(2, '0');
