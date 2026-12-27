// Faits : seulement data/restaurants/yayami/donnees.json (lecture, normalisation fr-BE).
import d from '../../../data/restaurants/yayami/donnees.json';

const nbsp = '\u00a0';
const corr = [
  [/\bBoeuf\b/g, 'Bœuf'], [/\bboeuf\b/g, 'bœuf'], [/\bpieces\b/g, 'pièces'],
  [/^Menu miyako$/, 'Menu Miyako'], [/^Kirin ichiban$/, 'Kirin Ichiban'],
];
const norm = (s) => { if (!s) return s; let t = s.trim(); for (const [a, b] of corr) t = t.replace(a, b); return t; };
export const prix = (p) => p.replace('€', '').trim().replace('.', ',') + nbsp + '€';
export const prixNum = (p) => parseFloat(p.replace('€', '').trim());
const numero = (n) => { const m = n.match(/^(\d+)\.\s*/); return m ? +m[1] : 999; };
const sansNumero = (n) => n.replace(/^\d+\.\s*/, '');
const slug = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const nom = d.nom;
export const baseline = d.baseline;
export const tel = d.telephone;
export const telHref = 'tel:+32' + d.telephone.replace(/\s/g, '').replace(/^0/, '');
export const adresse = d.adresse;
export const adresseLigne = `${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} ${d.adresse.commune}`;
export const geo = d.geo;
export const commande = d.reservation.url;
export const itineraire = `https://www.openstreetmap.org/?mlat=${d.geo.lat}&mlon=${d.geo.lon}#map=18/${d.geo.lat}/${d.geo.lon}`;
export const codesPostaux = d.offre_pratique.livraison.match(/\b\d{4}\b/g);
export const seuilLivraison = (d.offre_pratique.livraison.match(/(\d+)\s*€/) || [])[1];
export const remiseEmporter = (d.offre_pratique.emporter.match(/(\d+)\s*%/) || [])[1];
export const paiements = d.offre_pratique.paiement;

// Horaires : identiques chaque jour ? → une phrase (R15)
const h = Object.values(d.horaires);
export const horairesIdentiques = h.every((x) => x === h[0]);
const heure = (x) => { const [hh, mm] = x.split(':'); return `${+hh}${nbsp}h${mm !== '00' ? nbsp + mm : ''}`; };
export const plages = h[0].split(',').map((p) => p.trim().split('-').map(heure));
export const horairesPhrase = `Tous les jours, de ${plages.map(([a, b]) => `${a} à${nbsp}${b}`).join(' et de ')}.`;
export const horairesCourt = `7${nbsp}j/7, ${plages.map(([a, b]) => `${a} à${nbsp}${b}`).join(' et ')}`;
export const horairesSchema = h[0].split(',').map((p) => p.trim().split('-'));

export const rubriques = d.carte.map((c) => ({
  titre: c.categorie,
  id: slug(c.categorie),
  plats: [...c.plats].sort((a, b) => numero(a.nom) - numero(b.nom)).map((p) => ({
    nom: norm(sansNumero(p.nom)),
    description: norm(p.description),
    prix: prix(p.prix),
  })),
}));

const pieces = (desc) => (desc || '').split(/\s(?=\d+\s)/).map((s) => s.trim()).filter(Boolean);
export const menus = d.menus.map((m) => ({
  nom: norm(m.nom),
  id: slug(m.nom),
  elements: pieces(m.description),
  prix: prix(m.prix),
  valeur: prixNum(m.prix),
  nbPieces: pieces(m.description).reduce((t, e) => t + e.split('/').reduce((u, x) => u + (parseInt(x) || 0), 0), 0),
}));

export const nbPlats = rubriques.reduce((t, r) => t + r.plats.length, 0);
export const trouver = (nomPlat) => {
  for (const r of rubriques) for (const p of r.plats) if (p.nom === nomPlat) return p;
  for (const m of menus) if (m.nom === nomPlat) return m;
  throw new Error('Plat introuvable dans donnees.json : ' + nomPlat);
};
export const nombreEnLettres = (n) => ({ 47: 'Quarante-sept', 9: 'neuf', 56: 'cinquante-six' }[n] || String(n));
