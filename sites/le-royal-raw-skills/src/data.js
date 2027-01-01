// Seule source de faits : data/restaurants/le-royal/donnees.json (importé tel quel, normalisé ici).
import d from '../../../data/restaurants/le-royal/donnees.json';

export const nom = d.nom;
export const tel = d.telephone;
export const telHref = 'tel:+32' + d.telephone.replace(/\s/g, '').replace(/^0/, '');
export const email = d.email;
export const adresse = d.adresse;
export const adresseLigne = `${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} ${d.adresse.commune}`;
export const geo = d.geo;
export const reservation = d.reservation.url;
export const reseaux = d.reseaux;
export const avisGoogle = d.avis.google; // { note, nombre }

const nb = (n) => n.toLocaleString('fr-BE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
/** Prix au format fr-BE : 21,90 € ; « 3,80 / 4,80 » devient « 3,80 € / 4,80 € ». */
export const prix = (p) => {
  if (p == null) return '';
  if (typeof p === 'number') return `${nb(p)}\u00a0€`;
  return p.split('/').map((s) => `${s.trim()}\u00a0€`).join(' / ');
};

// Horaires : identiques tous les jours → une phrase (R15).
const h = Object.values(d.horaires);
const heure = (s) => s.replace(/^0/, '').replace(/:00$/, '\u00a0h').replace(':', '\u00a0h\u00a0');
const plage = (s) => s.split('-').map(heure).join('\u2013');
export const horairesIdentiques = h.every((x) => x === h[0]);
export const horairesPhrase = horairesIdentiques
  ? `Tous les jours, ${h[0].split(',').map((p) => plage(p.trim())).join(' et ')}`
  : null;
export const horairesTable = Object.entries(d.horaires).map(([jour, v]) => ({ jour, v: v ? v.split(',').map((p) => plage(p.trim())).join(' et ') : 'Fermé' }));

// Carte : libellés de famille nettoyés (aucune note de méthode visible, R14).
const libelle = (c) =>
  c.replace(/\s*\(suggestions[^)]*\)/i, ' (suggestions vues en photo)').replace(/\s*\(extraits\)/i, '').replace(/ et apéritifs/, ' et apéritifs');
const id = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const carte = d.carte.map((c) => ({
  id: id(c.categorie.replace(/\s*\([^)]*\)/g, '')),
  titre: libelle(c.categorie),
  extrait: /extraits/i.test(c.categorie),
  note: c.note || null,
  plats: c.plats.map((p) => ({ nom: p.nom, description: p.description, prix: prix(p.prix) })),
}));
export const lignesCarte = carte.reduce((t, c) => t + c.plats.length, 0);
export const trouverPlat = (n) => { for (const c of carte) for (const p of c.plats) if (p.nom === n) return p; return null; };
export const famille = (debut) => carte.find((c) => c.titre.startsWith(debut));

// Ardoise des moules (photo 04 et donnees.json/menus) : conditions exactes inconnues → « à l'ardoise ».
const ardoise = d.menus.find((m) => /mardi et du jeudi/.test(m.nom));
export const ardoiseMoules = ardoise ? { prix: prix(ardoise.prix) } : null;
export const positionnement = d.positionnement;
export const baseline = d.baseline;
